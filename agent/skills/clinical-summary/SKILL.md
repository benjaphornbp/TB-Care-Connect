# Skill: Clinical Summary

## Description

Prepare a clear and neutral summary of saved patient-reported symptoms and safety-check results for healthcare professionals to review on the Clinic Dashboard.

## Tool Used

* **`generate_clinical_summary`** (`agent/tools/generate-clinical-summary.md`) — called to compile the separated patient-reported information, safety-check results, missing/unclear points, and pending review status into a structured summary.

## Required Input

* `patient_id` (Synthetic Patient ID)
* `symptom_report_id`
* `treatment_phase` (`2HRZE` or `4HR`)
* `symptoms`
* `symptom_onset`
* `symptom_severity`
* `additional_details`
* `follow_up_answers` — array of `{ question_id, question, answer }` objects (or `[]` when no follow-up questions were needed)
* `safety_check_status` (`matched_rule` | `no_matched_rule` | `insufficient_information`)
* `matched_rule_id`
* `safety_check_reason`
* `items_requiring_review`
* `healthcare_professional_review_required`

## Step-by-step Instructions

1. Receive the saved symptom report (from **Symptom Intake** / **Save Symptom Report**) and the safety-check result (from **Safety Check**).
2. Call the **`generate_clinical_summary`** tool with all required inputs.
3. Organize and preserve the patient's reported `treatment_phase`, `symptoms`, `symptom_onset`, `symptom_severity`, `additional_details`, and `follow_up_answers`.
4. Include `safety_check_status`, `matched_rule_id` (if any), `safety_check_reason`, `items_requiring_review`, and `healthcare_professional_review_required`.
5. Highlight missing or unclear information (including any ambiguity when multiple symptoms share a single onset or severity).
6. Clearly separate `patient_reported_information` from `safety_check_results` and pending clinical assessment.
7. Do not make a diagnosis or claim that a medicine caused any symptom.
8. Set `review_status` to `Pending healthcare professional review` and prepare the summary for the **Healthcare Professional Review** step on the Clinic Dashboard.

## Required Resources

* Saved Symptom Intake output (`save_symptom_report`).
* Safety Check output (`check_safety_rules`).
* Approved clinical reference information in `agent/knowledge_base/`, when available.
* `generate_clinical_summary` tool (`agent/tools/generate-clinical-summary.md`).

## Expected Output

A clinical summary containing:

* `patient_id`
* `symptom_report_id`
* `patient_reported_information` (`treatment_phase`, `symptoms`, `symptom_onset`, `symptom_severity`, `additional_details`, `follow_up_answers` as an array of `{ question_id, question, answer }` objects or `[]`)
* `safety_check_results` (`safety_check_status`, `matched_rule_id`, `safety_check_reason`, `items_requiring_review`, `healthcare_professional_review_required`)
* `missing_or_unclear_information`
* `review_status`: `Pending healthcare professional review`
* `generated_summary`

## Quality Criteria

* Use clear, concise, neutral language.
* Preserve the patient’s original reported information.
* Do not invent missing information.
* Do not diagnose adverse drug reactions.
* Do not recommend stopping or changing TB medication.
* Do not replace the clinical judgment of healthcare professionals.
* Use synthetic patient data only.
