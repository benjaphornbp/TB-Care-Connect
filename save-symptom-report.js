/**
 * TB Care Connect — save_symptom_report Tool
 *
 * Implements the tool design in agent/tools/save-symptom-report.md.
 * Uses synthetic patient data only and stores reports in browser localStorage.
 */

(function (globalScope) {
  "use strict";

  var STORAGE_KEY = "tb_care_symptom_reports";
  var ALLOWED_TREATMENT_PHASES = ["2HRZE", "4HR"];

  /**
   * Checks whether a value is a non-empty string after trimming spaces.
   */
  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  /**
   * Builds a standardized failure output matching save-symptom-report.md.
   */
  function createErrorResult(message, errorCode) {
    return {
      status: "error",
      symptom_report_id: null,
      saved_report_data: null,
      error_message: message,
      error_code: errorCode || "VALIDATION_OR_STORAGE_ERROR"
    };
  }

  /**
   * Generates a unique synthetic symptom report ID (e.g., REP-1733763000000-A1B2).
   */
  function generateSymptomReportId() {
    var timestampPart = Date.now();
    var randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
    return "REP-" + timestampPart + "-" + randomPart;
  }

  /**
   * Validates follow_up_answers as an array of { question_id, question, answer } objects.
   */
  function validateFollowUpAnswers(followUpAnswers) {
    if (followUpAnswers === undefined || followUpAnswers === null) {
      return { valid: true, value: [] };
    }

    if (!Array.isArray(followUpAnswers)) {
      return {
        valid: false,
        errorCode: "INVALID_FOLLOW_UP",
        error: "follow_up_answers must be an array of question/answer objects."
      };
    }

    var normalized = [];
    for (var i = 0; i < followUpAnswers.length; i += 1) {
      var item = followUpAnswers[i];
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        return {
          valid: false,
          errorCode: "INVALID_FOLLOW_UP",
          error: "Each item in follow_up_answers must be an object."
        };
      }

      if (!isNonEmptyString(item.question_id)) {
        return {
          valid: false,
          errorCode: "INVALID_FOLLOW_UP",
          error: "Each follow_up_answers item must include a non-empty question_id."
        };
      }

      if (!isNonEmptyString(item.question)) {
        return {
          valid: false,
          errorCode: "INVALID_FOLLOW_UP",
          error: "Each follow_up_answers item must include a non-empty question."
        };
      }

      if (typeof item.answer !== "string") {
        return {
          valid: false,
          errorCode: "INVALID_FOLLOW_UP",
          error: "Each follow_up_answers item must include a string answer."
        };
      }

      normalized.push({
        question_id: item.question_id.trim(),
        question: item.question.trim(),
        answer: item.answer.trim()
      });
    }

    return { valid: true, value: normalized };
  }

  /**
   * Validates the incoming report fields according to agent/tools/save-symptom-report.md.
   */
  function validateReportInput(reportInput) {
    if (!reportInput || typeof reportInput !== "object" || Array.isArray(reportInput)) {
      return { valid: false, errorCode: "INVALID_INPUT", error: "Symptom report input must be an object." };
    }

    if (!isNonEmptyString(reportInput.patient_id)) {
      return { valid: false, errorCode: "MISSING_PATIENT_ID", error: "Please select a synthetic Patient ID." };
    }

    if (ALLOWED_TREATMENT_PHASES.indexOf(reportInput.treatment_phase) === -1) {
      return {
        valid: false,
        errorCode: "INVALID_PHASE",
        error: "Please select a valid TB treatment phase (2HRZE or 4HR)."
      };
    }

    if (!Array.isArray(reportInput.symptoms) || reportInput.symptoms.length === 0) {
      return {
        valid: false,
        errorCode: "MISSING_SYMPTOMS",
        error: "Please select at least one symptom before submitting."
      };
    }

    var cleanSymptoms = [];
    for (var i = 0; i < reportInput.symptoms.length; i += 1) {
      if (!isNonEmptyString(reportInput.symptoms[i])) {
        return {
          valid: false,
          errorCode: "INVALID_SYMPTOM_ITEM",
          error: "Each selected symptom must be a non-empty string."
        };
      }
      cleanSymptoms.push(reportInput.symptoms[i].trim());
    }

    if (!isNonEmptyString(reportInput.symptom_onset)) {
      return { valid: false, errorCode: "MISSING_ONSET", error: "Please select when the symptoms started (onset)." };
    }

    if (!isNonEmptyString(reportInput.symptom_severity)) {
      return { valid: false, errorCode: "MISSING_SEVERITY", error: "Please select the symptom severity." };
    }

    var details = "";
    if (reportInput.additional_details !== undefined && reportInput.additional_details !== null) {
      if (typeof reportInput.additional_details !== "string") {
        return { valid: false, errorCode: "INVALID_DETAILS", error: "Additional details must be text." };
      }
      details = reportInput.additional_details.trim();
    }

    var followUpCheck = validateFollowUpAnswers(reportInput.follow_up_answers);
    if (!followUpCheck.valid) {
      return { valid: false, errorCode: followUpCheck.errorCode, error: followUpCheck.error };
    }

    return {
      valid: true,
      normalizedInput: {
        patient_id: reportInput.patient_id.trim(),
        treatment_phase: reportInput.treatment_phase,
        symptoms: cleanSymptoms,
        symptom_onset: reportInput.symptom_onset.trim(),
        symptom_severity: reportInput.symptom_severity.trim(),
        additional_details: details,
        follow_up_answers: followUpCheck.value
      }
    };
  }

  /**
   * Reads existing symptom reports safely from localStorage.
   */
  function readReportsFromStorage(storage) {
    if (!storage || typeof storage.getItem !== "function" || typeof storage.setItem !== "function") {
      return {
        ok: false,
        errorCode: "STORAGE_UNAVAILABLE",
        error: "Browser localStorage is not available in this environment."
      };
    }

    try {
      var raw = storage.getItem(STORAGE_KEY);
      if (raw === null || raw === "") {
        return { ok: true, reports: [] };
      }

      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return {
          ok: false,
          errorCode: "STORAGE_CORRUPTED",
          error: "Saved symptom report storage format is invalid; aborting to avoid overwriting existing data."
        };
      }

      return { ok: true, reports: parsed };
    } catch (err) {
      return {
        ok: false,
        errorCode: "STORAGE_READ_ERROR",
        error: "Could not read saved symptom reports from localStorage: " + err.message
      };
    }
  }

  /**
   * Validates and saves a synthetic symptom report to browser localStorage.
   *
   * @param {Object} reportInput - Patient-reported symptom fields.
   * @param {Storage} [storageOverride] - Optional storage object (defaults to window.localStorage).
   * @returns {Object} Structured success or error response.
   */
  function save_symptom_report(reportInput, storageOverride) {
    var validation = validateReportInput(reportInput);
    if (!validation.valid) {
      return createErrorResult(validation.error, validation.errorCode);
    }

    var storage = storageOverride;
    if (!storage && typeof globalScope.localStorage !== "undefined") {
      storage = globalScope.localStorage;
    }

    var existingRead = readReportsFromStorage(storage);
    if (!existingRead.ok) {
      return createErrorResult(existingRead.error, existingRead.errorCode);
    }

    var symptomReportId = generateSymptomReportId();
    var reportTimestamp = new Date().toISOString();

    var savedReportData = {
      symptom_report_id: symptomReportId,
      patient_id: validation.normalizedInput.patient_id,
      treatment_phase: validation.normalizedInput.treatment_phase,
      symptoms: validation.normalizedInput.symptoms,
      symptom_onset: validation.normalizedInput.symptom_onset,
      symptom_severity: validation.normalizedInput.symptom_severity,
      additional_details: validation.normalizedInput.additional_details,
      follow_up_answers: validation.normalizedInput.follow_up_answers,
      report_timestamp: reportTimestamp
    };

    var updatedReports = existingRead.reports.slice();
    updatedReports.push(savedReportData);

    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(updatedReports));
    } catch (err) {
      return createErrorResult(
        "Failed to save symptom report to localStorage: " + err.message,
        "STORAGE_WRITE_ERROR"
      );
    }

    return {
      status: "success",
      symptom_report_id: symptomReportId,
      saved_report_data: savedReportData,
      error_message: null
    };
  }

  /**
   * Helper to retrieve all saved synthetic symptom reports from localStorage.
   */
  function getSavedSymptomReports(storageOverride) {
    var storage = storageOverride;
    if (!storage && typeof globalScope.localStorage !== "undefined") {
      storage = globalScope.localStorage;
    }
    return readReportsFromStorage(storage);
  }

  globalScope.save_symptom_report = save_symptom_report;
  globalScope.TB_CARE_STORAGE_KEY = STORAGE_KEY;
  globalScope.getSavedSymptomReports = getSavedSymptomReports;
})(typeof window !== "undefined" ? window : globalThis);
