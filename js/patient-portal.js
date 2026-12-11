/**
 * TB Care Connect — Patient Portal Form Controller
 *
 * Connects the #symptom-form in patient.html to the save_symptom_report tool.
 * Supports bilingual status messages via TBCareI18n without altering stored data.
 */

(function () {
  "use strict";

  var lastStatusState = null;

  function translateText(key, replacements, fallbackText) {
    if (window.TBCareI18n && typeof window.TBCareI18n.t === "function") {
      return window.TBCareI18n.t(key, replacements);
    }
    return fallbackText || key;
  }

  function showStatusMessage(statusElement, isSuccess, title, details) {
    if (!statusElement) {
      return;
    }

    statusElement.textContent = "";

    var heading = document.createElement("p");
    var strong = document.createElement("strong");
    strong.textContent = title;
    heading.appendChild(strong);
    statusElement.appendChild(heading);

    if (details) {
      var detailParagraph = document.createElement("p");
      detailParagraph.textContent = details;
      statusElement.appendChild(detailParagraph);
    }

    statusElement.setAttribute("data-status", isSuccess ? "success" : "error");
  }

  function renderStatusFromState(statusElement, state) {
    if (!statusElement || !state) {
      return;
    }

    if (state.type === "tool_missing") {
      showStatusMessage(
        statusElement,
        false,
        translateText("msg.tool_missing_title", null, "Error: Unable to save report."),
        translateText("msg.tool_missing_detail", null, "The save_symptom_report tool script is not loaded.")
      );
      return;
    }

    if (state.type === "success") {
      var countSuffix =
        typeof state.patientReportCount === "number" && state.patientReportCount > 0
          ? " " +
            translateText(
              "msg.save_success_history_count",
              { patientId: state.patientId, count: state.patientReportCount },
              "(Total reports saved locally for " + state.patientId + ": " + state.patientReportCount + ")"
            )
          : "";
      showStatusMessage(
        statusElement,
        true,
        translateText("msg.save_success_title", null, "Symptom report saved (synthetic demo data only)."),
        translateText(
          "msg.save_success_detail",
          {
            reportId: state.reportId,
            patientId: state.patientId,
            timestamp: state.timestamp
          },
          "Report ID: " +
            state.reportId +
            " | Patient ID: " +
            state.patientId +
            " | Saved at: " +
            state.timestamp +
            ". Stored locally in this browser only and not transmitted to a real clinic."
        ) + countSuffix
      );
      return;
    }

    if (state.type === "error") {
      var errorDetail = state.errorCode
        ? translateText("err." + state.errorCode, null, state.errorMessage)
        : translateText("msg.save_error_fallback", null, state.errorMessage);

      showStatusMessage(
        statusElement,
        false,
        translateText("msg.save_error_title", null, "Could not save symptom report."),
        errorDetail || translateText("msg.save_error_fallback", null, "Please check all required fields and try again.")
      );
    }
  }

  function getSelectedSymptoms(formElement) {
    var checkedBoxes = formElement.querySelectorAll('input[name="symptoms"]:checked');
    var selected = [];
    for (var i = 0; i < checkedBoxes.length; i += 1) {
      selected.push(checkedBoxes[i].value);
    }
    return selected;
  }

  function handleSymptomFormSubmit(event) {
    event.preventDefault();

    var formElement = event.currentTarget;
    var statusElement = document.getElementById("form-status");

    if (typeof window.save_symptom_report !== "function") {
      lastStatusState = { type: "tool_missing" };
      renderStatusFromState(statusElement, lastStatusState);
      return;
    }

    var patientId = document.getElementById("patient-id").value;
    var treatmentPhase = document.getElementById("treatment-phase").value;
    var selectedSymptoms = getSelectedSymptoms(formElement);
    var symptomOnset = document.getElementById("symptom-onset").value;
    var symptomSeverity = document.getElementById("symptom-severity").value;
    var additionalDetails = document.getElementById("additional-details").value;

    // Use follow_up_answers if provided by a future intake step; otherwise [].
    var followUpAnswers = Array.isArray(window.pendingFollowUpAnswers)
      ? window.pendingFollowUpAnswers
      : [];

    var result = window.save_symptom_report({
      patient_id: patientId,
      treatment_phase: treatmentPhase,
      symptoms: selectedSymptoms,
      symptom_onset: symptomOnset,
      symptom_severity: symptomSeverity,
      additional_details: additionalDetails,
      follow_up_answers: followUpAnswers
    });

    if (result.status === "success") {
      var savedPatientId = result.saved_report_data.patient_id;
      var patientReportCount = null;
      if (typeof window.getSavedSymptomReports === "function") {
        var readRes = window.getSavedSymptomReports();
        if (readRes && readRes.ok && Array.isArray(readRes.reports)) {
          patientReportCount = 0;
          for (var c = 0; c < readRes.reports.length; c += 1) {
            if (readRes.reports[c] && readRes.reports[c].patient_id === savedPatientId) {
              patientReportCount += 1;
            }
          }
        }
      }

      lastStatusState = {
        type: "success",
        reportId: result.symptom_report_id,
        patientId: savedPatientId,
        timestamp: result.saved_report_data.report_timestamp,
        patientReportCount: patientReportCount
      };
      renderStatusFromState(statusElement, lastStatusState);
      formElement.reset();
      var patientSelect = document.getElementById("patient-id");
      if (patientSelect && savedPatientId) {
        patientSelect.value = savedPatientId;
      }
    } else {
      lastStatusState = {
        type: "error",
        errorCode: result.error_code || null,
        errorMessage: result.error_message || "Please check all required fields and try again."
      };
      renderStatusFromState(statusElement, lastStatusState);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var formElement = document.getElementById("symptom-form");
    if (formElement) {
      formElement.addEventListener("submit", handleSymptomFormSubmit);
    }

    document.addEventListener("tbcare:languagechange", function () {
      if (lastStatusState) {
        var statusElement = document.getElementById("form-status");
        renderStatusFromState(statusElement, lastStatusState);
      }
    });
  });
})();
