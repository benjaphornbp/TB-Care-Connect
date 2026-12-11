# Tool Design: Save Symptom Report

## 1. Tool Name

`save_symptom_report`

## 2. Description

Validate and save a structured symptom report submitted through the Patient Portal (or collected during Symptom Intake) during the **Save Symptom Report** workflow step, generating `symptom_report_id` and `report_timestamp` automatically.

## 3. Input Parameters

### Required Parameters

* `patient_id` — Synthetic patient identifier (non-empty string, e.g., `DEMO-PT-001`).
* `treatment_phase` — Current adult DS-TB regimen phase; allowed values: `"2HRZE"` or `"4HR"`.
* `symptoms` — Non-empty list of one or more patient-reported symptoms (consistent with the multi-select checkboxes in `patient.html`).
* `symptom_onset` — Reported onset value (non-empty string, e.g., `today`, `1_2_days`, `3_7_days`, `over_1_week`).
* `symptom_severity` — Reported severity value (non-empty string, e.g., `mild`, `moderate`, `severe`).

### Optional Parameters

* `additional_details` — Free-text description in the patient's own words (defaults to `""` if omitted).
* `follow_up_answers` — Array of objects (defaults to an empty array `[]` if omitted or when no follow-up questions were needed). Each object contains:
  * `question_id`: unique identifier for the follow-up question
  * `question`: the question asked to the patient
  * `answer`: the patient's response

Example `follow_up_answers` structure:

```json
[
  {
    "question_id": "Q1",
    "question": "When did the symptom start?",
    "answer": "2 days ago"
  }
]
```

### System-Generated Fields (Not Entered by the Patient)

* `symptom_report_id` — Unique identifier generated automatically when saving.
* `report_timestamp` — ISO 8601 timestamp generated automatically during saving.

## 4. Operation

1. Receive the structured symptom report from **Symptom Intake** (or the Patient Portal form).
2. Validate that all required fields (`patient_id`, `treatment_phase`, `symptoms`, `symptom_onset`, `symptom_severity`) are present and non-empty.
3. Validate that `treatment_phase` is strictly `"2HRZE"` or `"4HR"`.
4. Generate `symptom_report_id` and `report_timestamp` automatically.
5. Preserve all patient-reported information without alteration or clinical interpretation.
6. Save the complete record to temporary browser `localStorage`.
7. Return a structured success or error response, ready to pass to **Safety Check**.

## 5. Data Source and Technology

* For this educational prototype, use synthetic patient data only.
* Plan to use browser `localStorage` for temporary local storage.
* Do not connect to a real patient database or external healthcare system.

## 6. Output Specification

### On Success

* `status`: `"success"`
* `symptom_report_id`: generated report ID string
* `saved_report_data`: saved object containing `symptom_report_id`, `patient_id`, `treatment_phase`, `symptoms`, `symptom_onset`, `symptom_severity`, `additional_details`, `follow_up_answers` (array of `{ question_id, question, answer }` objects or `[]`), and `report_timestamp`
* `error_message`: `null`

### On Failure

* `status`: `"error"`
* `symptom_report_id`: `null`
* `saved_report_data`: `null`
* `error_message`: clear description of the validation or storage error

## 7. Multiple-Symptom Data Model Limitation

* `patient.html` allows selecting multiple `symptoms` alongside one shared `symptom_onset` and one shared `symptom_severity` for the whole submission.
* `save_symptom_report` preserves `symptoms` as a list alongside the shared `symptom_onset` and `symptom_severity` so it matches the current form without discarding data.
* **Limitation & Recommendation:** A single `symptom_onset` and `symptom_severity` cannot distinguish differences when multiple symptoms started at different times or have different severities. As a future UI/schema enhancement, each symptom can be stored as an object (`{ symptom, onset, severity }`), while using `follow_up_answers` or `additional_details` to capture clarifications in the current version.

## 8. Error Handling

* Reject reports with missing required fields (`patient_id`, `treatment_phase`, empty `symptoms`, `symptom_onset`, `symptom_severity`).
* Reject invalid `treatment_phase` values (anything other than `"2HRZE"` or `"4HR"`).
* Handle `localStorage` read/write/quota errors cleanly and return `status: "error"` with a clear `error_message`.
* Never silently discard patient-reported information.
