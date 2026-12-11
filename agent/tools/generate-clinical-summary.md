# Tool Design: Generate Clinical Summary

## 1. Tool Name

`generate_clinical_summary`

## 2. Description

Generate a clear and neutral clinical summary from saved patient-reported symptom information and safety-check results during the **Generate Clinical Summary** workflow step for **Healthcare Professional Review**.

## 3. Input Parameters

* `patient_id`
* `symptom_report_id`
* `treatment_phase` (`"2HRZE"` or `"4HR"`)
* `symptoms` (list of one or more patient-reported symptoms)
* `symptom_onset`
* `symptom_severity`
* `additional_details`
* `follow_up_answers` — array of `{ question_id, question, answer }` objects (or `[]` when no follow-up questions were needed)
* `safety_check_status` (`"matched_rule"` | `"no_matched_rule"` | `"insufficient_information"`)
* `matched_rule_id`
* `safety_check_reason`
* `items_requiring_review`
* `healthcare_professional_review_required`

## 4. Operation

1. Receive the saved structured symptom report and the **Safety Check** result.
2. Organize and preserve `patient_reported_information` (`treatment_phase`, `symptoms`, `symptom_onset`, `symptom_severity`, `additional_details`, `follow_up_answers`).
3. Organize `safety_check_results` (`safety_check_status`, `matched_rule_id`, `safety_check_reason`, `items_requiring_review`, `healthcare_professional_review_required`).
4. Identify `missing_or_unclear_information` (including if multiple `symptoms` were reported under one shared `symptom_onset` and `symptom_severity`).
5. Clearly separate `patient_reported_information` from system-generated `safety_check_results` and pending clinical assessment.
6. Generate a concise, neutral `generated_summary` for the Clinic Dashboard.
7. Set `review_status` to `"Pending healthcare professional review"` and pass forward to **Healthcare Professional Review**.

## 5. Data Source and Technology

* Use outputs from **Symptom Intake** / `save_symptom_report` and **Safety Check** (`check_safety_rules`).
* Use approved clinical references in `agent/knowledge_base/`, when available.
* Use synthetic patient data only.
* Do not connect to real patient databases or external healthcare systems.

## 6. Output Specification

Return:

* `patient_id`
* `symptom_report_id`
* `patient_reported_information`:
  * `treatment_phase`
  * `symptoms`
  * `symptom_onset`
  * `symptom_severity`
  * `additional_details`
  * `follow_up_answers` (array of `{ question_id, question, answer }` objects, or `[]`)
* `safety_check_results`:
  * `safety_check_status` (`"matched_rule"` | `"no_matched_rule"` | `"insufficient_information"`)
  * `matched_rule_id`
  * `safety_check_reason`
  * `items_requiring_review`
  * `healthcare_professional_review_required`
* `missing_or_unclear_information`
* `review_status`: `"Pending healthcare professional review"`
* `generated_summary`

## 7. Error Handling

* Handle missing symptom reports or missing `symptom_report_id`.
* Handle missing safety-check results.
* Identify incomplete or ambiguous information explicitly in `missing_or_unclear_information`.
* Never invent missing patient information.
* Never diagnose adverse drug reactions.
* Never recommend stopping or changing TB medication.
* Never treat `no_matched_rule` as proof of safety.
* Require healthcare professional review (`review_status`: `"Pending healthcare professional review"`).
