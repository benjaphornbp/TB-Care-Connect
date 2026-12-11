# Skill: Symptom Intake

## Description

Help patients report symptoms they experience during adult drug-susceptible TB treatment (`2HRZE/4HR`), organize the answers into a structured report, and save the report before Safety Check.

## Tool Used

* **`save_symptom_report`** (`agent/tools/save-symptom-report.md`) — called after gathering and organizing the patient's answers to validate and save the structured symptom report and obtain `symptom_report_id` and `report_timestamp`.

## Required Input

* `patient_id` (Synthetic Patient ID)
* `treatment_phase` (Current treatment phase: `2HRZE` or `4HR`)
* `symptoms` (One or more patient-reported symptoms)
* `symptom_onset`
* `symptom_severity`
* `additional_details` (Optional)

## Step-by-step Instructions

1. Greet the patient.
2. Ask the patient about their current `treatment_phase` (`2HRZE` or `4HR`) if it is not already available.
3. Ask what `symptoms` they are experiencing (one or more symptoms may be reported).
4. Ask when the symptoms started (`symptom_onset`). If multiple symptoms are reported, ask follow-up questions if needed to clarify whether onset differs across symptoms.
5. Ask how severe the symptoms are (`symptom_severity`). If multiple symptoms are reported, ask follow-up questions if needed to clarify whether severity differs across symptoms.
6. Ask relevant follow-up questions, one at a time, and record each question and patient response in `follow_up_answers` as an object with `question_id`, `question`, and `answer` (or leave `follow_up_answers` as an empty array `[]` if no follow-up questions are needed).
7. Organize the answers into a structured symptom report, preserving `additional_details` and separating patient-reported information from clinical interpretation.
8. Save the structured symptom report using the **`save_symptom_report`** tool (which generates `symptom_report_id` and `report_timestamp` automatically).
9. Pass the saved report (including `symptom_report_id`) to the **Safety Check** workflow.

## Required Resources

* Approved TB medication information from `agent/knowledge_base/drug_information/`.
* Approved symptom categories, when available.
* `save_symptom_report` tool (`agent/tools/save-symptom-report.md`).

## Expected Output

A saved structured symptom report returned by `save_symptom_report` containing:

* `symptom_report_id`
* `patient_id`
* `treatment_phase`
* `symptoms`
* `symptom_onset`
* `symptom_severity`
* `additional_details`
* `follow_up_answers` — array of objects (empty array `[]` when no follow-up questions were needed), where each object contains:
  * `question_id` — unique identifier for the follow-up question
  * `question` — the question asked to the patient
  * `answer` — the patient's response
* `report_timestamp`

Example `follow_up_answers` format:

```json
[
  {
    "question_id": "Q1",
    "question": "When did the symptom start?",
    "answer": "2 days ago"
  }
]
```

## Data Structure Note (Multiple Symptoms)

The current `patient.html` form allows selecting multiple `symptoms` with one shared `symptom_onset` and one shared `symptom_severity`. Do not guess per-symptom onset or severity when multiple symptoms are reported; use `follow_up_answers` or `additional_details` to capture clarifications, or note any ambiguity for clinical review.

## Quality Criteria

* Use simple language.
* Ask one question at a time.
* Do not diagnose adverse drug reactions.
* Never advise patients to stop or change their TB medication.
* Do not invent clinical thresholds or safety rules.
* Ask for missing information instead of guessing.
* Use synthetic patient data only.
