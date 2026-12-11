(function (globalScope) {
  "use strict";

  var REVIEW_STATUS_PENDING = "Pending healthcare professional review";

  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function resolveLang(options) {
    if (options && (options.lang === "th" || options.lang === "en")) {
      return options.lang;
    }
    if (globalScope.TBCareI18n && typeof globalScope.TBCareI18n.getLanguage === "function") {
      return globalScope.TBCareI18n.getLanguage() === "en" ? "en" : "th";
    }
    return "en";
  }

  function tMsg(lang, thText, enText) {
    return lang === "th" ? thText : enText;
  }

  function generateClinicalSummary(report, safetyResult, options) {
    var lang = resolveLang(options);
    var src = report && typeof report === "object" ? report : {};

    var patientId = isNonEmptyString(src.patient_id) ? src.patient_id.trim() : null;
    var reportId = isNonEmptyString(src.symptom_report_id) ? src.symptom_report_id.trim() : null;
    var phase = isNonEmptyString(src.treatment_phase) ? src.treatment_phase.trim() : null;
    var symptoms = Array.isArray(src.symptoms) ? src.symptoms.slice() : [];
    var onset = isNonEmptyString(src.symptom_onset) ? src.symptom_onset.trim() : null;
    var severity = isNonEmptyString(src.symptom_severity) ? src.symptom_severity.trim() : null;
    var additionalDetails = isNonEmptyString(src.additional_details) ? src.additional_details.trim() : "";
    var followUpAnswers = Array.isArray(src.follow_up_answers) ? src.follow_up_answers.slice() : [];

    var safety = safetyResult && typeof safetyResult === "object" ? safetyResult : null;
    if (!safety && typeof globalScope.check_safety_rules === "function") {
      safety = globalScope.check_safety_rules(src, { lang: lang });
    }
    if (!safety) {
      safety = {
        safety_check_status: "insufficient_information",
        matched_rule_id: null,
        matched_rules: [],
        safety_check_reason: tMsg(
          lang,
          "ยังไม่มีผลตรวจความปลอดภัยตามเกณฑ์ที่กำหนด",
          "Safety check result not available."
        ),
        items_requiring_review: [],
        healthcare_professional_review_required: true
      };
    }

    var missingOrUnclear = [];
    if (!phase) {
      missingOrUnclear.push(tMsg(lang, "ไม่ระบุระยะการรักษา", "Missing treatment_phase"));
    }
    if (symptoms.length === 0) {
      missingOrUnclear.push(tMsg(lang, "ไม่ระบุอาการที่รายงาน", "No reported symptoms"));
    }
    if (!onset) {
      missingOrUnclear.push(tMsg(lang, "ไม่ระบุเวลาเริ่มมีอาการ", "Missing symptom_onset"));
    }
    if (!severity) {
      missingOrUnclear.push(tMsg(lang, "ไม่ระบุระดับความรุนแรง", "Missing symptom_severity"));
    }
    if (symptoms.length > 1 && followUpAnswers.length === 0) {
      missingOrUnclear.push(
        tMsg(
          lang,
          "รายงานหลายอาการพร้อมกันโดยใช้ระยะเวลาและความรุนแรงชุดเดียวกัน (ยังไม่มีข้อมูลแยกแต่ละอาการ)",
          "Multiple symptoms share a single onset and severity without per-symptom follow-up clarification"
        )
      );
    }
    if (symptoms.indexOf("other") >= 0 && !additionalDetails) {
      missingOrUnclear.push(
        tMsg(
          lang,
          "เลือก 'อาการอื่นๆ' แต่ไม่ได้ระบุรายละเอียดเพิ่มเติม",
          "'other' symptom selected without additional_details"
        )
      );
    }
    if (!additionalDetails) {
      missingOrUnclear.push(
        tMsg(lang, "ผู้ป่วยไม่ได้ระบุรายละเอียดเพิ่มเติม", "No additional free-text details provided")
      );
    }
    if (followUpAnswers.length === 0) {
      missingOrUnclear.push(
        tMsg(lang, "ยังไม่มีบันทึกคำตอบการซักถามเพิ่มเติม", "No follow-up answers recorded")
      );
    }

    var patientReportedInfo = {
      treatment_phase: phase,
      symptoms: symptoms,
      symptom_onset: onset,
      symptom_severity: severity,
      additional_details: additionalDetails || null,
      follow_up_answers: followUpAnswers
    };

    var safetyCheckResults = {
      safety_check_status: safety.safety_check_status || "insufficient_information",
      matched_rule_id: safety.matched_rule_id || null,
      matched_rules: Array.isArray(safety.matched_rules) ? safety.matched_rules.slice() : [],
      safety_check_reason: safety.safety_check_reason || "",
      items_requiring_review: Array.isArray(safety.items_requiring_review)
        ? safety.items_requiring_review.slice()
        : [],
      healthcare_professional_review_required: safety.healthcare_professional_review_required !== false
    };

    var statusLabel =
      safetyCheckResults.safety_check_status === "matched_rule"
        ? tMsg(lang, "เข้าเกณฑ์ความปลอดภัยที่ต้องทบทวน", "Matched Safety Rule")
        : safetyCheckResults.safety_check_status === "no_matched_rule"
          ? tMsg(lang, "ไม่เข้าเกณฑ์เฉพาะ (ต้องทบทวนโดยแพทย์/พยาบาล)", "No Matched Rule (Review Required)")
          : tMsg(lang, "ข้อมูลไม่เพียงพอ (ต้องทบทวนโดยแพทย์/พยาบาล)", "Insufficient Information (Review Required)");

    var lines = [];
    if (lang === "th") {
      lines.push(
        "สรุปข้อมูลเบื้องต้น (ไม่ใช่การวินิจฉัย): รายงานอาการรหัส " +
          (reportId || "-") +
          " ของผู้ป่วย " +
          (patientId || "-") +
          " (ระยะ " +
          (phase || "ไม่ระบุ") +
          ")"
      );
      lines.push(
        "อาการที่รายงาน: " +
          (symptoms.length > 0 ? symptoms.join(", ") : "ไม่ระบุ") +
          " | เริ่มมีอาการ: " +
          (onset || "ไม่ระบุ") +
          " | ความรุนแรง: " +
          (severity || "ไม่ระบุ")
      );
      if (additionalDetails) {
        lines.push("รายละเอียดเพิ่มเติมจากผู้ป่วย: " + additionalDetails);
      }
      lines.push(
        "ผลการตรวจความปลอดภัยตามเกณฑ์: " +
          statusLabel +
          (safetyCheckResults.matched_rule_id ? " [" + safetyCheckResults.matched_rule_id + "]" : "")
      );
      if (safetyCheckResults.safety_check_reason) {
        lines.push("เหตุผลตามเกณฑ์: " + safetyCheckResults.safety_check_reason);
      }
      lines.push("สถานะการทบทวน: รอการทบทวนโดยบุคลากรทางการแพทย์ (ห้ามแนะนำให้ผู้ป่วยหยุดหรือปรับยาเอง)");
    } else {
      lines.push(
        "Pre-review Briefing Summary (Non-diagnostic): Report " +
          (reportId || "-") +
          " for patient " +
          (patientId || "-") +
          " (phase: " +
          (phase || "unspecified") +
          ")."
      );
      lines.push(
        "Reported symptoms: " +
          (symptoms.length > 0 ? symptoms.join(", ") : "none") +
          " | Onset: " +
          (onset || "unspecified") +
          " | Severity: " +
          (severity || "unspecified") +
          "."
      );
      if (additionalDetails) {
        lines.push("Additional patient details: " + additionalDetails);
      }
      lines.push(
        "Safety check outcome: " +
          statusLabel +
          (safetyCheckResults.matched_rule_id ? " [" + safetyCheckResults.matched_rule_id + "]" : "") +
          "."
      );
      if (safetyCheckResults.safety_check_reason) {
        lines.push("Rule rationale: " + safetyCheckResults.safety_check_reason);
      }
      lines.push(
        "Review status: " +
          REVIEW_STATUS_PENDING +
          " (do not advise patient to stop or change TB medication)."
      );
    }

    return {
      patient_id: patientId,
      symptom_report_id: reportId,
      patient_reported_information: patientReportedInfo,
      safety_check_results: safetyCheckResults,
      missing_or_unclear_information: missingOrUnclear,
      review_status: REVIEW_STATUS_PENDING,
      generated_summary: lines.join("\n")
    };
  }

  globalScope.generate_clinical_summary = generateClinicalSummary;
})(typeof window !== "undefined" ? window : globalThis);
