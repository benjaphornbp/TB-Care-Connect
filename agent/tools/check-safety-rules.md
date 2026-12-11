# Tool Design: Check Safety Rules

## 1. Tool Name

`check_safety_rules`

## 2. Description

Compare saved structured patient symptom reports against approved TB safety rules during the **Safety Check** workflow step.

## 3. Input Parameters

* `patient_id`
* `symptom_report_id`
* `treatment_phase` (`"2HRZE"` or `"4HR"`)
* `symptoms` (list of one or more patient-reported symptoms)
* `symptom_onset`
* `symptom_severity`
* `additional_details`
* `follow_up_answers` — array of `{ question_id, question, answer }` objects (or `[]` when no follow-up questions were needed)

## 4. Operation

1. Receive the saved structured symptom report (with `symptom_report_id`) from **Save Symptom Report**.
2. Load approved safety rules from `agent/knowledge_base/safety_rules/`.
3. Check that required report fields and approved rules are available.
4. Compare `treatment_phase`, `symptoms`, `symptom_onset`, `symptom_severity`, `additional_details`, and `follow_up_answers` deterministically against available approved rules.
5. Set `safety_check_status` to one of:
   * `matched_rule` — report matches one or more approved safety rules
   * `no_matched_rule` — approved rules were evaluated and none matched (does **not** prove the patient is safe)
   * `insufficient_information` — report is incomplete, ambiguous (e.g., multiple symptoms with unclear per-symptom onset/severity), or approved rules are unavailable/empty
6. Record `matched_rule_id` (if any), `safety_check_reason`, `items_requiring_review`, and `healthcare_professional_review_required`.
7. Pass the result and original patient-reported data to **Generate Clinical Summary**.

## 5. Data Source and Technology

* Approved safety rules only (located in `agent/knowledge_base/safety_rules/`).
* Deterministic rule-based logic (never AI-generated or invented criteria).
* Synthetic patient data only; do not connect to a real patient database or external healthcare system.

## 6. Output Specification

* `patient_id`
* `symptom_report_id`
* `treatment_phase`
* `symptoms`
* `safety_check_status`: `"matched_rule"` | `"no_matched_rule"` | `"insufficient_information"`
* `matched_rule_id` (string ID or `null`)
* `safety_check_reason`
* `items_requiring_review`
* `healthcare_professional_review_required` (boolean)

## 7. Safety Restrictions & Error Handling

* Handle missing reports or missing `symptom_report_id` by returning `safety_check_status: "insufficient_information"` and `healthcare_professional_review_required: true`.
* Handle unavailable rules or empty rule files by returning `safety_check_status: "insufficient_information"` and `healthcare_professional_review_required: true`.
* Handle incomplete or ambiguous information (including multi-symptom onset/severity ambiguity) by flagging `items_requiring_review` and setting `healthcare_professional_review_required: true`.
* Never invent safety rules or clinical thresholds.
* Never interpret `no_matched_rule` as proof of safety.
* Never diagnose adverse drug reactions or recommend stopping or changing TB medication.
