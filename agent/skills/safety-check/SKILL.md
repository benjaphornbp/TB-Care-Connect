# Skill: Safety Check

## Description

Review saved structured symptom reports from patients receiving drug-susceptible TB treatment (`2HRZE/4HR`) and identify whether the report matches any approved safety rules.

## Tool Used

* **`check_safety_rules`** (`agent/tools/check-safety-rules.md`) — called to compare the saved symptom report deterministically against approved rules in `agent/knowledge_base/safety_rules/`.

## Required Input

* `patient_id` (Synthetic Patient ID)
* `symptom_report_id` (from `save_symptom_report`)
* `treatment_phase` (`2HRZE` or `4HR`)
* `symptoms`
* `symptom_onset`
* `symptom_severity`
* `additional_details`
* `follow_up_answers` — array of `{ question_id, question, answer }` objects (or `[]` when no follow-up questions were needed)
* Approved safety rules from `agent/knowledge_base/safety_rules/`

## Step-by-step Instructions

1. Receive the saved structured symptom report (including `symptom_report_id`) from the **Save Symptom Report** step.
2. Review the reported `symptoms`, `treatment_phase`, `symptom_onset`, `symptom_severity`, `additional_details`, and `follow_up_answers`.
3. Call the **`check_safety_rules`** tool to compare the report deterministically against available, approved safety rules in `agent/knowledge_base/safety_rules/`.
4. Record `safety_check_status` (`matched_rule`, `no_matched_rule`, or `insufficient_information`), `matched_rule_id` (if any), and `safety_check_reason`.
5. If no approved rule is available, the rule file is empty, or the information is insufficient/ambiguous (including when multiple symptoms share one onset or severity), record `items_requiring_review` and set `healthcare_professional_review_required` to `true`.
6. Pass the safety-check result and the original patient-reported information to the **Generate Clinical Summary** workflow.

## Required Resources

* Approved safety rules in `agent/knowledge_base/safety_rules/`.
* Saved structured symptom report from `save_symptom_report`.
* `check_safety_rules` tool (`agent/tools/check-safety-rules.md`).

## Expected Output

A safety-check result containing:

* `patient_id`
* `symptom_report_id`
* `treatment_phase`
* `symptoms`
* `safety_check_status`: `matched_rule` | `no_matched_rule` | `insufficient_information`
* `matched_rule_id`
* `safety_check_reason`
* `items_requiring_review`
* `healthcare_professional_review_required`

## Quality Criteria

* Use only approved safety rules.
* Never invent clinical thresholds or red-flag criteria.
* Do not diagnose adverse drug reactions.
* Do not recommend stopping, changing, or adjusting TB medication.
* Do not treat `no_matched_rule` as proof that the patient is safe.
* Refer uncertain, incomplete, or flagged cases for healthcare professional review.
* Keep patient-reported information separate from the safety-check result.
* Use synthetic patient data only.
