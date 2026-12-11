/**
 * TB Care Connect — Clinic Dashboard Controller (Stage B)
 *
 * Reads synthetic patient symptom reports from localStorage ("tb_care_symptom_reports")
 * via getSavedSymptomReports() for authenticated demo staff.
 *
 * Safety & Security Rules:
 * - Only runs when a valid demo staff session exists (TBCareAuth.getStaffSession()).
 * - Never mutates patient-reported data in localStorage.
 * - Never invents safety rules, clinical assessments, or AI summaries.
 * - Uses textContent / createElement exclusively for patient-provided data (no innerHTML).
 */

(function (globalScope) {
  "use strict";

  var selectedReportId = null;
  var selectedTimelinePatientId = null;
  var currentReports = [];
  var currentStorageError = null;

  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function getCurrentLanguage() {
    if (
      globalScope.TBCareI18n &&
      typeof globalScope.TBCareI18n.getLanguage === "function"
    ) {
      return globalScope.TBCareI18n.getLanguage();
    }
    return "th";
  }

  function t(key, replacements, fallback) {
    if (
      globalScope.TBCareI18n &&
      typeof globalScope.TBCareI18n.t === "function"
    ) {
      var translated = globalScope.TBCareI18n.t(key, replacements);
      if (translated !== key) {
        return translated;
      }
    }
    return fallback !== undefined ? fallback : key;
  }

  function notProvidedText() {
    return t("val.not_provided", null, "Not provided");
  }

  function formatMappedCode(prefix, rawCode) {
    if (!isNonEmptyString(rawCode)) {
      return notProvidedText();
    }
    var trimmed = rawCode.trim();
    var key = prefix + trimmed;
    if (
      globalScope.TBCareI18n &&
      typeof globalScope.TBCareI18n.t === "function"
    ) {
      var translated = globalScope.TBCareI18n.t(key);
      if (translated !== key) {
        return translated;
      }
    }
    return trimmed;
  }

  function formatSymptomsText(symptoms) {
    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      return notProvidedText();
    }
    var labels = [];
    for (var i = 0; i < symptoms.length; i += 1) {
      if (isNonEmptyString(symptoms[i])) {
        labels.push(formatMappedCode("val.sym.", symptoms[i]));
      }
    }
    return labels.length > 0 ? labels.join(", ") : notProvidedText();
  }

  function createSvgIcon(kind) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "22");
    svg.setAttribute("height", "22");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "ui-icon");

    function addPath(d) {
      var path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    }

    function addCircle(cx, cy, r) {
      var circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", String(cx));
      circle.setAttribute("cy", String(cy));
      circle.setAttribute("r", String(r));
      svg.appendChild(circle);
    }

    if (kind === "alert") {
      addPath("M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z");
      addPath("M12 9v4");
      addPath("M12 17h.01");
    } else if (kind === "info") {
      addCircle(12, 12, 10);
      addPath("M12 16v-4");
      addPath("M12 8h.01");
    } else if (kind === "question") {
      addCircle(12, 12, 10);
      addPath("M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3");
      addPath("M12 17h.01");
    } else if (kind === "stethoscope") {
      addPath("M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3");
      addPath("M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4");
      addCircle(20, 10, 2);
    }

    return svg;
  }

  function createSeverityBadge(rawSeverity) {
    var span = document.createElement("span");
    var code = isNonEmptyString(rawSeverity) ? rawSeverity.trim().toLowerCase() : "";
    var mod =
      code === "severe"
        ? "severity-badge--severe"
        : code === "moderate"
          ? "severity-badge--moderate"
          : code === "mild"
            ? "severity-badge--mild"
            : "severity-badge--unknown";
    span.className = "severity-badge " + mod;
    span.textContent = formatMappedCode("val.severity.", rawSeverity);
    return span;
  }

  function renderSymptomPills(container, symptoms) {
    container.textContent = "";
    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      container.textContent = notProvidedText();
      return;
    }
    var valid = [];
    for (var i = 0; i < symptoms.length; i += 1) {
      if (isNonEmptyString(symptoms[i])) {
        valid.push(symptoms[i].trim());
      }
    }
    if (valid.length === 0) {
      container.textContent = notProvidedText();
      return;
    }
    var wrap = document.createElement("div");
    wrap.className = "symptom-pill-list";
    for (var j = 0; j < valid.length; j += 1) {
      var pill = document.createElement("span");
      pill.className = "symptom-pill";
      pill.textContent = formatMappedCode("val.sym.", valid[j]);
      wrap.appendChild(pill);
    }
    container.appendChild(wrap);
  }

  function formatLocalTimestamp(isoString) {
    if (!isNonEmptyString(isoString)) {
      return notProvidedText();
    }
    var parsedDate = new Date(isoString);
    if (isNaN(parsedDate.getTime())) {
      return notProvidedText();
    }

    var locale = getCurrentLanguage() === "th" ? "th-TH" : "en-US";
    try {
      if (typeof Intl !== "undefined" && typeof Intl.DateTimeFormat === "function") {
        return new Intl.DateTimeFormat(locale, {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        }).format(parsedDate);
      }
    } catch (_err) {
      // Fallback below if dateStyle/locale options are unsupported.
    }

    try {
      return parsedDate.toLocaleString(locale);
    } catch (_err2) {
      return parsedDate.toLocaleString();
    }
  }

  function sortReportsNewestFirst(reports) {
    return reports
      .map(function (item, index) {
        var timeMs =
          item && isNonEmptyString(item.report_timestamp)
            ? Date.parse(item.report_timestamp)
            : NaN;
        return {
          report: item,
          index: index,
          timeMs: isNaN(timeMs) ? -1 : timeMs
        };
      })
      .sort(function (a, b) {
        if (b.timeMs !== a.timeMs) {
          return b.timeMs - a.timeMs;
        }
        return b.index - a.index;
      })
      .map(function (entry) {
        return entry.report;
      });
  }

  function findReportById(reports, reportId) {
    if (!isNonEmptyString(reportId)) {
      return null;
    }
    for (var i = 0; i < reports.length; i += 1) {
      if (reports[i] && reports[i].symptom_report_id === reportId) {
        return reports[i];
      }
    }
    return null;
  }

  function renderCaseSelect(reports) {
    var selectEl = document.getElementById("case-select");
    if (!selectEl) {
      return;
    }

    selectEl.textContent = "";

    var defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent =
      reports.length > 0
        ? t("clinic.select_prompt", { count: reports.length }, "-- Select a report (" + reports.length + " saved) --")
        : t("clinic.select_empty", null, "-- No saved symptom reports yet --");
    selectEl.appendChild(defaultOption);

    for (var i = 0; i < reports.length; i += 1) {
      var report = reports[i];
      if (!report || typeof report !== "object") {
        continue;
      }
      var opt = document.createElement("option");
      var repId = isNonEmptyString(report.symptom_report_id)
        ? report.symptom_report_id.trim()
        : "";
      var ptId = isNonEmptyString(report.patient_id)
        ? report.patient_id.trim()
        : notProvidedText();
      var phase = isNonEmptyString(report.treatment_phase)
        ? report.treatment_phase.trim()
        : notProvidedText();
      var sev = formatMappedCode("val.severity.", report.symptom_severity);
      var timeText = formatLocalTimestamp(report.report_timestamp);

      opt.value = repId;
      opt.textContent =
        (repId || notProvidedText()) +
        " — " +
        ptId +
        " (" +
        phase +
        " · " +
        sev +
        " · " +
        timeText +
        ")";
      selectEl.appendChild(opt);
    }

    selectEl.value = selectedReportId || "";
  }

  function renderReportsFeedback(reports, storageError) {
    var feedbackEl = document.getElementById("reports-feedback");
    var countEl = document.getElementById("reports-count-pill");

    if (countEl) {
      countEl.textContent = t(
        "clinic.report_count",
        { count: reports.length },
        reports.length + " report(s) saved"
      );
    }

    if (!feedbackEl) {
      return;
    }

    feedbackEl.textContent = "";
    feedbackEl.removeAttribute("data-state");

    if (storageError) {
      feedbackEl.setAttribute("data-state", "error");
      var errTitle = document.createElement("p");
      var errStrong = document.createElement("strong");
      errStrong.textContent = t(
        "clinic.storage_err_title",
        null,
        "Unable to read saved symptom reports from localStorage."
      );
      errTitle.appendChild(errStrong);
      feedbackEl.appendChild(errTitle);

      var errDetail = document.createElement("p");
      errDetail.textContent = t(
        "err." + (storageError.errorCode || "STORAGE_READ_ERROR"),
        null,
        storageError.error || "Storage error."
      );
      feedbackEl.appendChild(errDetail);
      return;
    }

    if (reports.length === 0) {
      feedbackEl.setAttribute("data-state", "empty");
      var emptyTitle = document.createElement("p");
      var emptyStrong = document.createElement("strong");
      emptyStrong.textContent = t(
        "clinic.empty_title",
        null,
        "No symptom reports are saved in this browser yet."
      );
      emptyTitle.appendChild(emptyStrong);
      feedbackEl.appendChild(emptyTitle);

      var emptyBody = document.createElement("p");
      emptyBody.textContent = t(
        "clinic.empty_body",
        null,
        "Reports submitted from the Patient Portal (patient.html) in this same browser will appear here automatically."
      );
      feedbackEl.appendChild(emptyBody);
    }
  }

  function renderReportsTable(reports) {
    var listContainer = document.getElementById("saved-reports-list");
    if (!listContainer) {
      return;
    }

    listContainer.textContent = "";
    if (reports.length === 0) {
      return;
    }

    var tableWrap = document.createElement("div");
    tableWrap.className = "reports-table-wrap";

    var table = document.createElement("table");
    table.className = "reports-table";

    var thead = document.createElement("thead");
    var headRow = document.createElement("tr");
    var headers = [
      t("clinic.col_report_id", null, "Report ID"),
      t("clinic.col_patient_id", null, "Patient ID"),
      t("clinic.col_phase", null, "Phase"),
      t("clinic.col_symptoms", null, "Reported Symptoms"),
      t("clinic.col_severity", null, "Severity"),
      t("clinic.col_submitted", null, "Submitted (Local Time)"),
      t("clinic.col_action", null, "Action")
    ];

    for (var h = 0; h < headers.length; h += 1) {
      var th = document.createElement("th");
      th.setAttribute("scope", "col");
      th.textContent = headers[h];
      headRow.appendChild(th);
    }
    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = document.createElement("tbody");

    for (var i = 0; i < reports.length; i += 1) {
      var report = reports[i];
      if (!report || typeof report !== "object") {
        continue;
      }

      var repId = isNonEmptyString(report.symptom_report_id)
        ? report.symptom_report_id.trim()
        : "";
      var isSelected = repId !== "" && repId === selectedReportId;

      var row = document.createElement("tr");
      if (isSelected) {
        row.className = "reports-table__row--active";
      }

      var tdId = document.createElement("td");
      tdId.className = "mono-cell";
      tdId.textContent = repId || notProvidedText();
      row.appendChild(tdId);

      var tdPt = document.createElement("td");
      tdPt.textContent = isNonEmptyString(report.patient_id)
        ? report.patient_id.trim()
        : notProvidedText();
      row.appendChild(tdPt);

      var tdPhase = document.createElement("td");
      tdPhase.textContent = isNonEmptyString(report.treatment_phase)
        ? report.treatment_phase.trim()
        : notProvidedText();
      row.appendChild(tdPhase);

      var tdSym = document.createElement("td");
      tdSym.textContent = formatSymptomsText(report.symptoms);
      row.appendChild(tdSym);

      var tdSev = document.createElement("td");
      tdSev.appendChild(createSeverityBadge(report.symptom_severity));
      row.appendChild(tdSev);

      var tdTime = document.createElement("td");
      tdTime.textContent = formatLocalTimestamp(report.report_timestamp);
      row.appendChild(tdTime);

      var tdAction = document.createElement("td");
      var viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = isSelected
        ? "btn btn--primary btn--sm"
        : "btn btn--secondary btn--sm";
      viewBtn.textContent = isSelected
        ? t("clinic.viewing_btn", null, "Viewing")
        : t("clinic.view_btn", null, "View");
      viewBtn.setAttribute("data-select-report", repId);
      viewBtn.addEventListener("click", (function (targetId) {
        return function () {
          selectReport(targetId);
        };
      })(repId));
      tdAction.appendChild(viewBtn);
      row.appendChild(tdAction);

      tbody.appendChild(row);
    }

    table.appendChild(tbody);
    tableWrap.appendChild(table);
    listContainer.appendChild(tableWrap);
  }

  function renderFollowUpElement(container, followUpAnswers) {
    if (!container) {
      return;
    }

    container.textContent = "";

    if (!Array.isArray(followUpAnswers)) {
      container.textContent = notProvidedText();
      return;
    }

    if (followUpAnswers.length === 0) {
      container.textContent = t(
        "val.follow_up_none",
        null,
        "No follow-up questions recorded"
      );
      return;
    }

    var list = document.createElement("ul");
    list.className = "follow-up-list";

    for (var i = 0; i < followUpAnswers.length; i += 1) {
      var item = followUpAnswers[i];
      var li = document.createElement("li");
      if (!item || typeof item !== "object") {
        li.textContent = notProvidedText();
      } else {
        var qId = isNonEmptyString(item.question_id)
          ? item.question_id.trim()
          : notProvidedText();
        var qText = isNonEmptyString(item.question)
          ? item.question.trim()
          : notProvidedText();
        var aText = isNonEmptyString(item.answer)
          ? item.answer.trim()
          : notProvidedText();

        var strongQ = document.createElement("strong");
        strongQ.textContent = qId + ": " + qText + " ";
        li.appendChild(strongQ);

        var spanA = document.createElement("span");
        spanA.textContent = aText;
        li.appendChild(spanA);
      }
      list.appendChild(li);
    }

    container.appendChild(list);
  }

  function renderSelectedReportDetails(report) {
    var reportIdEl = document.getElementById("view-report-id");
    var timestampEl = document.getElementById("view-report-timestamp");
    var patientIdEl = document.getElementById("view-patient-id");
    var phaseEl = document.getElementById("view-treatment-phase");
    var symptomsEl = document.getElementById("view-symptoms");
    var onsetSeverityEl = document.getElementById("view-onset-severity");
    var detailsEl = document.getElementById("view-details");
    var followUpEl = document.getElementById("view-follow-up");
    var multiNoteEl = document.getElementById("view-multi-symptom-note");

    if (!report || typeof report !== "object") {
      var emptyMsg = t(
        "clinic.no_selection_placeholder",
        null,
        "Select a report from the list above to inspect patient-reported details."
      );
      if (reportIdEl) reportIdEl.textContent = emptyMsg;
      if (timestampEl) timestampEl.textContent = emptyMsg;
      if (patientIdEl) patientIdEl.textContent = emptyMsg;
      if (phaseEl) phaseEl.textContent = emptyMsg;
      if (symptomsEl) symptomsEl.textContent = emptyMsg;
      if (onsetSeverityEl) onsetSeverityEl.textContent = emptyMsg;
      if (detailsEl) detailsEl.textContent = emptyMsg;
      if (followUpEl) followUpEl.textContent = emptyMsg;
      if (multiNoteEl) multiNoteEl.hidden = true;
      return;
    }

    if (reportIdEl) {
      reportIdEl.textContent = isNonEmptyString(report.symptom_report_id)
        ? report.symptom_report_id.trim()
        : notProvidedText();
    }

    if (timestampEl) {
      timestampEl.textContent = formatLocalTimestamp(report.report_timestamp);
    }

    if (patientIdEl) {
      patientIdEl.textContent = isNonEmptyString(report.patient_id)
        ? report.patient_id.trim()
        : notProvidedText();
    }

    if (phaseEl) {
      phaseEl.textContent = formatMappedCode("val.phase.", report.treatment_phase);
    }

    if (symptomsEl) {
      renderSymptomPills(symptomsEl, report.symptoms);
    }

    if (onsetSeverityEl) {
      onsetSeverityEl.textContent = "";
      var onsetWrap = document.createElement("span");
      onsetWrap.className = "onset-severity-inline";
      var onsetSpan = document.createElement("span");
      onsetSpan.textContent = formatMappedCode("val.onset.", report.symptom_onset);
      onsetWrap.appendChild(onsetSpan);
      onsetWrap.appendChild(createSeverityBadge(report.symptom_severity));
      onsetSeverityEl.appendChild(onsetWrap);
    }

    if (detailsEl) {
      detailsEl.textContent = isNonEmptyString(report.additional_details)
        ? report.additional_details.trim()
        : notProvidedText();
    }

    renderFollowUpElement(followUpEl, report.follow_up_answers);

    if (multiNoteEl) {
      var hasMultipleSymptoms =
        Array.isArray(report.symptoms) && report.symptoms.length > 1;
      multiNoteEl.hidden = !hasMultipleSymptoms;
    }
  }

  function renderSafetyAndSummary(report) {
    var safetyContainer = document.getElementById("view-safety-result");
    var summaryContainer = document.getElementById("view-ai-summary");
    var sec3Badge = document.getElementById("sec3-badge");
    var sec4Badge = document.getElementById("sec4-badge");
    var lang = getCurrentLanguage() === "en" ? "en" : "th";

    if (!report) {
      if (sec3Badge) {
        sec3Badge.textContent = t("clinic.sec3_badge", null, "Not yet performed");
      }
      if (sec4Badge) {
        sec4Badge.textContent = t("clinic.sec4_badge", null, "Not yet performed");
      }
      if (safetyContainer) {
        safetyContainer.textContent = "";
        var emptySafetyP = document.createElement("p");
        emptySafetyP.textContent = t(
          "clinic.no_selection_placeholder",
          null,
          "Select a report from the list above to inspect patient-reported details."
        );
        safetyContainer.appendChild(emptySafetyP);
      }
      if (summaryContainer) {
        summaryContainer.textContent = "";
        var emptySummaryP = document.createElement("p");
        emptySummaryP.textContent = t(
          "clinic.ai_summary_placeholder",
          null,
          "Select a report above to generate a non-diagnostic briefing summary."
        );
        summaryContainer.appendChild(emptySummaryP);
      }
      return;
    }

    var safetyResult = null;
    if (typeof globalScope.check_safety_rules === "function") {
      safetyResult = globalScope.check_safety_rules(report, { lang: lang });
    }

    if (safetyContainer && safetyResult) {
      safetyContainer.textContent = "";

      var statusCode = safetyResult.safety_check_status || "insufficient_information";
      var statusText = t(
        "clinic.safety_status." + statusCode,
        null,
        statusCode
      );
      var statusSubText = t(
        "clinic.safety_status_sub." + statusCode,
        null,
        statusCode.toUpperCase().replace(/_/g, " ")
      );
      if (sec3Badge) {
        sec3Badge.textContent = statusText;
      }

      var heroMod =
        statusCode === "matched_rule"
          ? "safety-result-hero--matched"
          : statusCode === "no_matched_rule"
            ? "safety-result-hero--nomatch"
            : "safety-result-hero--insufficient";

      var iconKind =
        statusCode === "matched_rule"
          ? "alert"
          : statusCode === "no_matched_rule"
            ? "info"
            : "question";

      var heroDiv = document.createElement("div");
      heroDiv.className = "safety-result-hero " + heroMod;

      var heroTop = document.createElement("div");
      heroTop.className = "safety-hero-top";

      var iconWrap = document.createElement("div");
      iconWrap.className = "safety-hero-icon";
      iconWrap.appendChild(createSvgIcon(iconKind));
      heroTop.appendChild(iconWrap);

      var titleWrap = document.createElement("div");
      titleWrap.className = "safety-hero-titles";

      var statusHeading = document.createElement("h3");
      statusHeading.className = "safety-status-heading";
      statusHeading.textContent = statusText;
      titleWrap.appendChild(statusHeading);

      var statusSub = document.createElement("p");
      statusSub.className = "safety-status-sub";
      statusSub.textContent = statusSubText;
      titleWrap.appendChild(statusSub);

      heroTop.appendChild(titleWrap);

      if (safetyResult.matched_rule_id) {
        var rulePill = document.createElement("div");
        rulePill.className = "safety-rule-pill";
        var ruleLabel = document.createElement("span");
        ruleLabel.className = "safety-rule-label";
        ruleLabel.textContent = t("clinic.safety_matched_rule_label", null, "Matched Rule ID:");
        var ruleCode = document.createElement("code");
        ruleCode.className = "safety-rule-code";
        ruleCode.textContent = safetyResult.matched_rule_id;
        rulePill.appendChild(ruleLabel);
        rulePill.appendChild(ruleCode);
        heroTop.appendChild(rulePill);
      }

      heroDiv.appendChild(heroTop);

      if (statusCode === "no_matched_rule") {
        var noMatchCaution = document.createElement("p");
        noMatchCaution.className = "safety-nomatch-caution";
        noMatchCaution.textContent = t(
          "clinic.safety_nomatch_caution",
          null,
          "No matched rule does NOT mean safe — healthcare professional review is still required."
        );
        heroDiv.appendChild(noMatchCaution);
      }

      safetyContainer.appendChild(heroDiv);

      var revCallout = document.createElement("div");
      revCallout.className = "safety-review-callout";
      var revIcon = document.createElement("span");
      revIcon.className = "safety-review-icon";
      revIcon.appendChild(createSvgIcon("stethoscope"));
      revCallout.appendChild(revIcon);

      var revTextWrap = document.createElement("div");
      revTextWrap.className = "safety-review-text";
      var revValue = document.createElement("span");
      revValue.className = "safety-review-value";
      revValue.textContent = t(
        "clinic.safety_review_req_yes",
        null,
        "Healthcare Professional Review Required"
      );
      revTextWrap.appendChild(revValue);
      revCallout.appendChild(revTextWrap);
      safetyContainer.appendChild(revCallout);

      var detailsGrid = document.createElement("div");
      detailsGrid.className = "safety-details-grid";

      var reasonBlock = document.createElement("div");
      reasonBlock.className = "safety-section-block";
      var reasonTitle = document.createElement("h4");
      reasonTitle.className = "safety-section-label";
      reasonTitle.textContent = t("clinic.safety_reason_label", null, "Rule Rationale:");
      var reasonBody = document.createElement("p");
      reasonBody.className = "safety-section-body";
      reasonBody.textContent = safetyResult.safety_check_reason || "";
      reasonBlock.appendChild(reasonTitle);
      reasonBlock.appendChild(reasonBody);
      detailsGrid.appendChild(reasonBlock);

      if (
        Array.isArray(safetyResult.items_requiring_review) &&
        safetyResult.items_requiring_review.length > 0
      ) {
        var itemsBlock = document.createElement("div");
        itemsBlock.className = "safety-section-block";
        var itemsTitle = document.createElement("h4");
        itemsTitle.className = "safety-section-label";
        itemsTitle.textContent = t(
          "clinic.safety_items_label",
          null,
          "Required Healthcare Professional Actions / Review Items:"
        );
        itemsBlock.appendChild(itemsTitle);

        var itemsUl = document.createElement("ul");
        itemsUl.className = "safety-items-list";
        for (var i = 0; i < safetyResult.items_requiring_review.length; i++) {
          var li = document.createElement("li");
          li.textContent = safetyResult.items_requiring_review[i];
          itemsUl.appendChild(li);
        }
        itemsBlock.appendChild(itemsUl);
        detailsGrid.appendChild(itemsBlock);
      }

      safetyContainer.appendChild(detailsGrid);
    }

    var summaryResult = null;
    if (typeof globalScope.generate_clinical_summary === "function") {
      summaryResult = globalScope.generate_clinical_summary(report, safetyResult, { lang: lang });
    }

    if (summaryContainer && summaryResult) {
      summaryContainer.textContent = "";
      if (sec4Badge) {
        sec4Badge.textContent = t("clinic.summary_badge_ready", null, "AI Summary · Pending Review");
      }

      var aiNotice = document.createElement("div");
      aiNotice.className = "summary-ai-notice";
      aiNotice.appendChild(createSvgIcon("info"));
      var aiNoticeText = document.createElement("span");
      aiNoticeText.textContent = t(
        "clinic.summary_ai_notice",
        null,
        "AI-generated briefing for quick review (non-diagnostic; separate from raw patient-reported data)."
      );
      aiNotice.appendChild(aiNoticeText);
      summaryContainer.appendChild(aiNotice);

      var summaryHeader = document.createElement("div");
      summaryHeader.className = "summary-header-block";

      var revStatusRow = document.createElement("div");
      revStatusRow.className = "summary-status-row";
      var revStatusLabel = document.createElement("span");
      revStatusLabel.className = "summary-status-label";
      revStatusLabel.textContent = t(
        "clinic.summary_review_status_label",
        null,
        "Review Status:"
      );
      var revStatusPill = document.createElement("span");
      revStatusPill.className = "status-pill";
      revStatusPill.textContent = summaryResult.review_status;
      revStatusRow.appendChild(revStatusLabel);
      revStatusRow.appendChild(revStatusPill);
      summaryHeader.appendChild(revStatusRow);
      summaryContainer.appendChild(summaryHeader);

      function addSummarySubCard(titleText, bullets) {
        var block = document.createElement("div");
        block.className = "summary-section-block";
        var titleEl = document.createElement("h4");
        titleEl.className = "summary-section-label";
        titleEl.textContent = titleText;
        block.appendChild(titleEl);

        if (Array.isArray(bullets) && bullets.length > 0) {
          var ul = document.createElement("ul");
          ul.className = "summary-bullet-list";
          for (var b = 0; b < bullets.length; b += 1) {
            var bLi = document.createElement("li");
            bLi.textContent = bullets[b];
            ul.appendChild(bLi);
          }
          block.appendChild(ul);
        } else {
          var noneEl = document.createElement("p");
          noneEl.className = "summary-missing-none";
          noneEl.textContent = t("clinic.summary_missing_none", null, "None identified");
          block.appendChild(noneEl);
        }
        summaryContainer.appendChild(block);
      }

      var ptInfo = summaryResult.patient_reported_information || {};
      var safetyInfo = summaryResult.safety_check_results || {};

      // Card 1: Patient Information
      var ptBullets = [
        t("clinic.dt_patient_id", null, "Patient ID") + ": " + (summaryResult.patient_id || notProvidedText()),
        t("clinic.dt_report_id", null, "Report ID") + ": " + (summaryResult.symptom_report_id || notProvidedText()),
        t("clinic.dt_phase", null, "Treatment Phase") + ": " + formatMappedCode("val.phase.", ptInfo.treatment_phase)
      ];
      addSummarySubCard(
        t("clinic.summary_card_patient", null, "Patient Information"),
        ptBullets
      );

      // Card 2: Reported Symptoms
      var symBullets = [
        t("clinic.dt_symptoms", null, "Reported Symptoms") + ": " + formatSymptomsText(ptInfo.symptoms),
        t("clinic.timeline_onset_label", null, "Onset:") + " " + formatMappedCode("val.onset.", ptInfo.symptom_onset),
        t("clinic.timeline_severity_label", null, "Severity:") + " " + formatMappedCode("val.severity.", ptInfo.symptom_severity)
      ];
      if (isNonEmptyString(ptInfo.additional_details)) {
        symBullets.push(
          t("clinic.dt_details", null, "Additional Details") + ": " + ptInfo.additional_details.trim()
        );
      }
      addSummarySubCard(
        t("clinic.summary_card_symptoms", null, "Reported Symptoms"),
        symBullets
      );

      // Card 3: Safety Findings
      var safetyStatusText = t(
        "clinic.safety_status." + (safetyInfo.safety_check_status || "insufficient_information"),
        null,
        safetyInfo.safety_check_status || "insufficient_information"
      );
      var safetyBullets = [
        safetyStatusText + (safetyInfo.matched_rule_id ? " [" + safetyInfo.matched_rule_id + "]" : "")
      ];
      if (isNonEmptyString(safetyInfo.safety_check_reason)) {
        safetyBullets.push(safetyInfo.safety_check_reason.trim());
      }
      addSummarySubCard(
        t("clinic.summary_card_safety", null, "Safety Findings"),
        safetyBullets
      );

      // Card 4: Missing Information
      addSummarySubCard(
        t("clinic.summary_card_missing", null, "Missing Information"),
        summaryResult.missing_or_unclear_information
      );
    }
  }

  var SEVERITY_RANK = {
    mild: 1,
    moderate: 2,
    severe: 3
  };

  function parseTimestampMs(rawTimestamp) {
    if (!isNonEmptyString(rawTimestamp)) {
      return 0;
    }
    var ms = Date.parse(rawTimestamp);
    return isNaN(ms) ? 0 : ms;
  }

  function groupReportsByPatient(reports) {
    var byPatient = {};
    var patientIds = [];

    if (!Array.isArray(reports)) {
      return { patientIds: patientIds, byPatient: byPatient };
    }

    for (var i = 0; i < reports.length; i += 1) {
      var rep = reports[i];
      if (!rep || typeof rep !== "object") {
        continue;
      }
      var ptId = isNonEmptyString(rep.patient_id)
        ? rep.patient_id.trim()
        : "UNSPECIFIED";
      if (!Object.prototype.hasOwnProperty.call(byPatient, ptId)) {
        byPatient[ptId] = [];
        patientIds.push(ptId);
      }
      byPatient[ptId].push(rep);
    }

    patientIds.sort();

    var resultByPatient = {};
    for (var p = 0; p < patientIds.length; p += 1) {
      var id = patientIds[p];
      var list = byPatient[id].slice().sort(function (a, b) {
        return parseTimestampMs(a.report_timestamp) - parseTimestampMs(b.report_timestamp);
      });
      var newestReport = list.length > 0 ? list[list.length - 1] : null;
      resultByPatient[id] = {
        patientId: id,
        reports: list,
        reportCount: list.length,
        latestTimestamp: newestReport ? newestReport.report_timestamp : null,
        newestReportId:
          newestReport && isNonEmptyString(newestReport.symptom_report_id)
            ? newestReport.symptom_report_id.trim()
            : ""
      };
    }

    return {
      patientIds: patientIds,
      byPatient: resultByPatient
    };
  }

  function computePatientSymptomTrend(patientReports) {
    var countsMap = {};
    var severitySequence = [];

    if (Array.isArray(patientReports)) {
      for (var i = 0; i < patientReports.length; i += 1) {
        var rep = patientReports[i];
        if (!rep || typeof rep !== "object") {
          continue;
        }
        if (Array.isArray(rep.symptoms)) {
          for (var s = 0; s < rep.symptoms.length; s += 1) {
            var code = typeof rep.symptoms[s] === "string" ? rep.symptoms[s].trim() : "";
            if (code) {
              countsMap[code] = (countsMap[code] || 0) + 1;
            }
          }
        }
        var sev = isNonEmptyString(rep.symptom_severity)
          ? rep.symptom_severity.trim()
          : "";
        if (Object.prototype.hasOwnProperty.call(SEVERITY_RANK, sev)) {
          severitySequence.push(sev);
        }
      }
    }

    var symptomCounts = Object.keys(countsMap)
      .map(function (code) {
        return { code: code, count: countsMap[code] };
      })
      .sort(function (a, b) {
        if (b.count !== a.count) {
          return b.count - a.count;
        }
        return a.code < b.code ? -1 : a.code > b.code ? 1 : 0;
      });

    var comparable = severitySequence.length >= 2;
    var direction = null;
    var prev = null;
    var curr = null;

    if (comparable) {
      prev = severitySequence[severitySequence.length - 2];
      curr = severitySequence[severitySequence.length - 1];
      if (SEVERITY_RANK[curr] > SEVERITY_RANK[prev]) {
        direction = "higher";
      } else if (SEVERITY_RANK[curr] < SEVERITY_RANK[prev]) {
        direction = "lower";
      } else {
        direction = "same";
      }
    }

    return {
      symptomCounts: symptomCounts,
      severityHistory: {
        comparable: comparable,
        sequence: severitySequence,
        direction: direction,
        prev: prev,
        curr: curr
      }
    };
  }

  function renderPatientTimeline(reports, activeReport) {
    var sectionEl = document.getElementById("patient-timeline-section");
    if (!sectionEl) {
      return;
    }

    if (!Array.isArray(reports) || reports.length === 0) {
      sectionEl.hidden = true;
      return;
    }

    var grouped = groupReportsByPatient(reports);
    if (grouped.patientIds.length === 0) {
      sectionEl.hidden = true;
      return;
    }

    sectionEl.hidden = false;

    if (
      !selectedTimelinePatientId ||
      !Object.prototype.hasOwnProperty.call(grouped.byPatient, selectedTimelinePatientId)
    ) {
      if (activeReport && isNonEmptyString(activeReport.patient_id)) {
        selectedTimelinePatientId = activeReport.patient_id.trim();
      } else {
        selectedTimelinePatientId = grouped.patientIds[0];
      }
    }

    var patientSelectEl = document.getElementById("timeline-patient-select");
    if (patientSelectEl) {
      patientSelectEl.textContent = "";
      for (var p = 0; p < grouped.patientIds.length; p += 1) {
        var pid = grouped.patientIds[p];
        var grp = grouped.byPatient[pid];
        var opt = document.createElement("option");
        opt.value = pid;
        opt.textContent = pid + " (" + grp.reportCount + ")";
        patientSelectEl.appendChild(opt);
      }
      patientSelectEl.value = selectedTimelinePatientId;
    }

    var activeGroup = grouped.byPatient[selectedTimelinePatientId];
    var metaEl = document.getElementById("timeline-patient-meta");
    if (metaEl && activeGroup) {
      metaEl.textContent = "";

      var countPill = document.createElement("span");
      countPill.className = "status-pill";
      countPill.textContent = t(
        "clinic.timeline_meta_count",
        { count: activeGroup.reportCount },
        "Total reports: " + activeGroup.reportCount
      );
      metaEl.appendChild(countPill);

      var latestPill = document.createElement("span");
      latestPill.className = "timeline-meta-latest";
      latestPill.textContent = t(
        "clinic.timeline_meta_latest",
        { latest: formatLocalTimestamp(activeGroup.latestTimestamp) },
        "Latest report: " + formatLocalTimestamp(activeGroup.latestTimestamp)
      );
      metaEl.appendChild(latestPill);
    }

    var trendPanel = document.getElementById("patient-trend-panel");
    if (trendPanel && activeGroup) {
      trendPanel.textContent = "";
      var trend = computePatientSymptomTrend(activeGroup.reports);

      var trendHeader = document.createElement("div");
      trendHeader.className = "trend-panel__header";

      var trendTitle = document.createElement("h3");
      trendTitle.className = "trend-panel__title";
      trendTitle.textContent = t(
        "clinic.trend_title",
        null,
        "Symptom Trend (Patient-Reported History)"
      );
      trendHeader.appendChild(trendTitle);

      var trendNote = document.createElement("p");
      trendNote.className = "trend-panel__note";
      trendNote.textContent = t(
        "clinic.trend_note",
        null,
        "Summary of reported symptom frequency and severity only. Does not indicate clinical improvement, deterioration, or diagnosis."
      );
      trendHeader.appendChild(trendNote);
      trendPanel.appendChild(trendHeader);

      var trendGrid = document.createElement("div");
      trendGrid.className = "trend-grid";

      // 1. Visual Symptom Frequency Bar Chart
      var freqCard = document.createElement("div");
      freqCard.className = "trend-card";
      var freqLabel = document.createElement("span");
      freqLabel.className = "trend-row__label";
      freqLabel.textContent = t(
        "clinic.trend_freq_label",
        null,
        "Symptom frequency across reports:"
      );
      freqCard.appendChild(freqLabel);

      var maxCount = 1;
      for (var mc = 0; mc < trend.symptomCounts.length; mc += 1) {
        if (trend.symptomCounts[mc].count > maxCount) {
          maxCount = trend.symptomCounts[mc].count;
        }
      }

      var barsWrap = document.createElement("div");
      barsWrap.className = "trend-bars";
      for (var c = 0; c < trend.symptomCounts.length; c += 1) {
        var item = trend.symptomCounts[c];
        var barRow = document.createElement("div");
        barRow.className = "trend-bar-row";

        var barName = document.createElement("span");
        barName.className = "trend-bar-name";
        barName.textContent = formatMappedCode("val.sym.", item.code);
        barRow.appendChild(barName);

        var barTrack = document.createElement("div");
        barTrack.className = "trend-bar-track";
        var barFill = document.createElement("div");
        barFill.className = "trend-bar-fill";
        var pct = Math.max(12, Math.round((item.count / maxCount) * 100));
        barFill.style.width = pct + "%";
        barTrack.appendChild(barFill);
        barRow.appendChild(barTrack);

        var barCount = document.createElement("span");
        barCount.className = "trend-bar-count";
        barCount.textContent = "× " + item.count;
        barRow.appendChild(barCount);

        barsWrap.appendChild(barRow);
      }
      freqCard.appendChild(barsWrap);
      trendGrid.appendChild(freqCard);

      // 2. Visual Reported Severity History Track
      var sevCard = document.createElement("div");
      sevCard.className = "trend-card";
      var sevLabel = document.createElement("span");
      sevLabel.className = "trend-row__label";
      sevLabel.textContent = t(
        "clinic.trend_sev_label",
        null,
        "Reported severity history:"
      );
      sevCard.appendChild(sevLabel);

      if (trend.severityHistory.sequence.length > 0) {
        var sevTrack = document.createElement("div");
        sevTrack.className = "trend-sev-track";
        for (var sv = 0; sv < trend.severityHistory.sequence.length; sv += 1) {
          var sCode = trend.severityHistory.sequence[sv];
          var stepEl = document.createElement("div");
          stepEl.className = "trend-sev-step";

          var barCol = document.createElement("div");
          barCol.className = "trend-sev-bar trend-sev-bar--" + sCode;
          stepEl.appendChild(barCol);

          var stepBadge = createSeverityBadge(sCode);
          stepBadge.className += " trend-sev-step-badge";
          stepEl.appendChild(stepBadge);

          sevTrack.appendChild(stepEl);
        }
        sevCard.appendChild(sevTrack);
      }

      var sevTextEl = document.createElement("p");
      sevTextEl.className = "trend-sev-text";
      if (!trend.severityHistory.comparable) {
        sevTextEl.textContent = t(
          "clinic.trend_sev_insufficient",
          null,
          "Not enough comparable severity data yet (requires at least 2 reports with severity)."
        );
      } else {
        var localizedSeq = trend.severityHistory.sequence
          .map(function (sCode) {
            return formatMappedCode("val.severity.", sCode);
          })
          .join(" → ");
        sevTextEl.textContent = t(
          "clinic.trend_sev_sequence",
          { sequence: localizedSeq },
          "Chronological severity: " + localizedSeq
        );
      }
      sevCard.appendChild(sevTextEl);
      trendGrid.appendChild(sevCard);

      trendPanel.appendChild(trendGrid);
    }

    var listEl = document.getElementById("patient-timeline-list");
    if (listEl && activeGroup) {
      listEl.textContent = "";
      for (var r = 0; r < activeGroup.reports.length; r += 1) {
        var rep = activeGroup.reports[r];
        var repId = isNonEmptyString(rep.symptom_report_id)
          ? rep.symptom_report_id.trim()
          : "";
        var isNewest = repId !== "" && repId === activeGroup.newestReportId;
        var isSelected = repId !== "" && repId === selectedReportId;

        var li = document.createElement("li");
        li.className = "timeline-item";
        if (isNewest) {
          li.className += " timeline-item--newest";
        }
        if (isSelected) {
          li.className += " timeline-item--selected";
        }

        var marker = document.createElement("span");
        marker.className = "timeline-item__marker";
        marker.setAttribute("aria-hidden", "true");
        li.appendChild(marker);

        var topRow = document.createElement("div");
        topRow.className = "timeline-item__top";

        var timeGroup = document.createElement("div");
        timeGroup.className = "timeline-item__time-group";
        var timeEl = document.createElement("span");
        timeEl.className = "timeline-item__time";
        timeEl.textContent = formatLocalTimestamp(rep.report_timestamp);
        timeGroup.appendChild(timeEl);

        var idCode = document.createElement("code");
        idCode.className = "timeline-item__id";
        idCode.textContent = repId || notProvidedText();
        timeGroup.appendChild(idCode);

        var phaseSpan = document.createElement("span");
        phaseSpan.className = "timeline-item__phase";
        phaseSpan.textContent = isNonEmptyString(rep.treatment_phase)
          ? rep.treatment_phase.trim()
          : notProvidedText();
        timeGroup.appendChild(phaseSpan);

        if (isNewest) {
          var newestBadge = document.createElement("span");
          newestBadge.className = "timeline-badge timeline-badge--newest";
          newestBadge.textContent = t("clinic.timeline_newest_badge", null, "Newest");
          timeGroup.appendChild(newestBadge);
        }

        if (isSelected) {
          var selBadge = document.createElement("span");
          selBadge.className = "timeline-badge timeline-badge--selected";
          selBadge.textContent = t("clinic.timeline_selected_badge", null, "Selected");
          timeGroup.appendChild(selBadge);
        }

        topRow.appendChild(timeGroup);

        var inspectBtn = document.createElement("button");
        inspectBtn.type = "button";
        inspectBtn.className = isSelected
          ? "btn btn--primary btn--sm timeline-inspect-btn"
          : "btn btn--secondary btn--sm timeline-inspect-btn";
        inspectBtn.textContent = isSelected
          ? t("clinic.timeline_inspecting_btn", null, "Inspecting")
          : t("clinic.timeline_inspect_btn", null, "Inspect Report");
        inspectBtn.addEventListener("click", (function (targetId) {
          return function () {
            selectReport(targetId);
          };
        })(repId));
        topRow.appendChild(inspectBtn);

        li.appendChild(topRow);

        var bodyDiv = document.createElement("div");
        bodyDiv.className = "timeline-item__body";

        var symWrap = document.createElement("div");
        symWrap.className = "timeline-item__symptoms-wrap";
        renderSymptomPills(symWrap, rep.symptoms);
        bodyDiv.appendChild(symWrap);

        var metaLine = document.createElement("div");
        metaLine.className = "timeline-item__meta";
        var onsetSpan = document.createElement("span");
        onsetSpan.textContent =
          t("clinic.timeline_onset_label", null, "Onset:") +
          " " +
          formatMappedCode("val.onset.", rep.symptom_onset);
        metaLine.appendChild(onsetSpan);
        metaLine.appendChild(createSeverityBadge(rep.symptom_severity));
        bodyDiv.appendChild(metaLine);

        if (isNonEmptyString(rep.additional_details)) {
          var detP = document.createElement("p");
          detP.className = "timeline-item__details";
          detP.textContent =
            t("clinic.timeline_details_label", null, "Additional details:") +
            " " +
            rep.additional_details.trim();
          bodyDiv.appendChild(detP);
        }

        li.appendChild(bodyDiv);
        listEl.appendChild(li);
      }
    }
  }

  function renderAll() {
    var activeReport = findReportById(currentReports, selectedReportId);
    if (!activeReport && currentReports.length > 0 && selectedReportId === null) {
      activeReport = currentReports[0];
      selectedReportId = isNonEmptyString(activeReport.symptom_report_id)
        ? activeReport.symptom_report_id
        : null;
    } else if (!activeReport) {
      selectedReportId = null;
    }

    renderReportsFeedback(currentReports, currentStorageError);
    renderCaseSelect(currentReports);
    renderReportsTable(currentReports);
    renderPatientTimeline(currentReports, activeReport);
    renderSelectedReportDetails(activeReport);
    renderSafetyAndSummary(activeReport);
  }

  function selectReport(reportId) {
    selectedReportId = isNonEmptyString(reportId) ? reportId : "";
    var activeReport = findReportById(currentReports, selectedReportId);
    if (activeReport && isNonEmptyString(activeReport.patient_id)) {
      selectedTimelinePatientId = activeReport.patient_id.trim();
    }

    var selectEl = document.getElementById("case-select");
    if (selectEl) {
      selectEl.value = activeReport ? selectedReportId : "";
    }

    renderReportsTable(currentReports);
    renderPatientTimeline(currentReports, activeReport);
    renderSelectedReportDetails(activeReport);
    renderSafetyAndSummary(activeReport);
  }

  function loadAndRenderReports(storageOverride) {
    // Keep authentication guard active: never read or render reports without a valid session.
    if (
      !globalScope.TBCareAuth ||
      typeof globalScope.TBCareAuth.getStaffSession !== "function" ||
      !globalScope.TBCareAuth.getStaffSession()
    ) {
      return { ok: false, reason: "NO_STAFF_SESSION" };
    }

    if (typeof globalScope.getSavedSymptomReports !== "function") {
      currentReports = [];
      currentStorageError = {
        errorCode: "STORAGE_UNAVAILABLE",
        error: "getSavedSymptomReports() helper is not loaded."
      };
      selectedReportId = null;
      renderAll();
      return { ok: false, reason: "HELPER_MISSING" };
    }

    var readResult = globalScope.getSavedSymptomReports(storageOverride);
    if (!readResult.ok) {
      currentReports = [];
      currentStorageError = {
        errorCode: readResult.errorCode || "STORAGE_READ_ERROR",
        error: readResult.error
      };
      selectedReportId = null;
      renderAll();
      return { ok: false, reason: "STORAGE_ERROR" };
    }

    currentStorageError = null;
    currentReports = sortReportsNewestFirst(readResult.reports);

    if (currentReports.length > 0) {
      var existingSelected = findReportById(currentReports, selectedReportId);
      if (!existingSelected) {
        selectedReportId = isNonEmptyString(currentReports[0].symptom_report_id)
          ? currentReports[0].symptom_report_id
          : null;
      }
    } else {
      selectedReportId = null;
    }

    renderAll();
    return { ok: true, count: currentReports.length };
  }

  function initClinicDashboard() {
    if (
      !globalScope.TBCareAuth ||
      typeof globalScope.TBCareAuth.getStaffSession !== "function" ||
      !globalScope.TBCareAuth.getStaffSession()
    ) {
      return;
    }

    var selectEl = document.getElementById("case-select");
    if (selectEl) {
      selectEl.addEventListener("change", function (event) {
        selectReport(event.currentTarget.value);
      });
    }

    var timelinePatientSelectEl = document.getElementById("timeline-patient-select");
    if (timelinePatientSelectEl) {
      timelinePatientSelectEl.addEventListener("change", function (event) {
        selectedTimelinePatientId = event.currentTarget.value || null;
        var activeReport = findReportById(currentReports, selectedReportId);
        renderPatientTimeline(currentReports, activeReport);
      });
    }

    if (typeof document !== "undefined") {
      document.addEventListener("tbcare:languagechange", function () {
        renderAll();
      });
    }

    loadAndRenderReports();
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", initClinicDashboard);
  }

  globalScope.TBCareDashboard = {
    loadAndRenderReports: loadAndRenderReports,
    selectReport: selectReport,
    initClinicDashboard: initClinicDashboard,
    formatLocalTimestamp: formatLocalTimestamp,
    groupReportsByPatient: groupReportsByPatient,
    computePatientSymptomTrend: computePatientSymptomTrend,
    getSelectedReportId: function () {
      return selectedReportId;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
