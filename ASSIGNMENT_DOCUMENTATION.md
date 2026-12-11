# TB Care Connect — Assignment Documentation (Questions 1–9 & Submission Checklist)

Educational prototype using **synthetic data only** for adult drug-susceptible tuberculosis (`2HRZE/4HR`). Non-diagnostic: never diagnoses ADRs or advises patients to stop or change TB medication.

---

## Questions 1–9 (Concise Reference)

1. **System Goal & Scope:**
   TB Care Connect is an educational clinic intake and pre-review briefing prototype for adult DS-TB (`2HRZE/4HR`) patients. It separates raw patient symptom reporting (`patient.html`), deterministic rule-based safety screening (`check_safety_rules`), non-diagnostic briefing summarization (`generate_clinical_summary`), and clinician assessment (`clinic-dashboard.html`).

2. **Target Users & Access Control:**
   - **Patient Portal (`patient.html`):** Patients (synthetic IDs such as `SYNTH-TB-001`) submit treatment phase (`2HRZE` or `4HR`), symptom checkboxes, onset, severity, and optional details.
   - **Clinic Staff (`staff-login.html` -> `clinic-dashboard.html`):** Demo staff authentication (`js/staff-auth.js`) guards access to saved reports, deterministic safety checks, AI briefing summary, and clinician assessment.

3. **Clinical Evidence Grounding (`agent/knowledge_base/references.md`):**
   - **WHO Operational Handbook on Tuberculosis, Module 4 (2025)** (`WHO_TB_Operational_Handbook_Module_4_2025.pdf`): `2HRZE/4HR` regimen (Ch. 1 Sec. 3, doc pp. 11–15 / PDF pp. 27–31); hepatotoxicity & withdrawal thresholds (`ALT/AST >= 5x ULN` or `>= 3x ULN` with symptoms/jaundice, Ch. 1 Sec. 8.5, doc pp. 39–40 / PDF pp. 55–56); Annex 1 drug sheets for Ethambutol (doc pp. 263–264 / PDF pp. 279–280), Isoniazid (doc pp. 270–272 / PDF pp. 286–288), Pyrazinamide (doc pp. 291–293 / PDF pp. 307–309), and Rifampicin (doc pp. 294–296 / PDF pp. 310–312).
   - **Thailand National TB Control Programme Guideline (2021)** (`Thailand_National_TB_Guideline_2021.pdf`): Adult `2HRZE/4HR` regimen & dosing (Ch. 5 Sec. 5.2.2 & Table 5.1, doc pp. 59–60 / PDF pp. 74–75); ADR classification & management (Table 5.2, doc pp. 60–61 / PDF pp. 75–76); LFT checks for nausea/vomiting & Ethambutol visual monitoring (doc pp. 61–62 / PDF pp. 76–77).

4. **Agent Architecture (`agent/AGENTS.md`):**
   Five-step workflow: `Symptom Intake` (`agent/skills/symptom-intake/SKILL.md`) -> `Save Symptom Report` (`agent/tools/save-symptom-report.md`) -> `Safety Check` (`agent/skills/safety-check/SKILL.md`, `agent/tools/check-safety-rules.md`) -> `Generate Clinical Summary` (`agent/skills/clinical-summary/SKILL.md`, `agent/tools/generate-clinical-summary.md`) -> `Healthcare Professional Review`.

5. **Deterministic Safety Check (`js/check-safety-rules.js` & `agent/knowledge_base/safety_rules/ds_tb_safety_rules.json`):**
   Evaluates pre-approved rules without AI rule invention. Outputs one of three statuses:
   - `matched_rule` (e.g., `RULE_HEPATOTOXICITY_JAUNDICE`, `RULE_OPTIC_NEURITIS_SCREEN`, `RULE_HYPERSENSITIVITY_RASH`, `RULE_DARK_URINE_REVIEW`, `RULE_GI_HEPATOTOXICITY_CHECK`, `RULE_APPETITE_LOSS_HEPATOTOXICITY_CHECK`, `RULE_PERIPHERAL_NEUROPATHY_REVIEW`, `RULE_PYRAZINAMIDE_ARTHRALGIA_REVIEW`).
   - `no_matched_rule` (e.g., `fatigue` alone, or `joint_pain` in `4HR`) — explicitly **never** treated as proof of safety; `healthcare_professional_review_required` remains `true`.
   - `insufficient_information` (missing required fields or unmapped free-text `"other"`).

6. **Clinical Summary (`js/generate-clinical-summary.js`):**
   Combines `patient_reported_information`, `safety_check_results`, and `missing_or_unclear_information` (such as multi-symptom shared onset/severity or missing follow-up answers), always setting `review_status: "Pending healthcare professional review"`.

7. **Dashboard Integration & Separation of Concerns (`clinic-dashboard.html`, `js/clinic-dashboard.js`):**
   Section 2 displays unmodified patient-reported data; Section 3 displays `check_safety_rules` output; Section 4 displays `generate_clinical_summary` output; Section 5 remains strictly reserved for healthcare professional assessment. All dynamic DOM output uses `textContent` / `createElement` (no `innerHTML` on user data).

8. **Bilingual Support & Guardrails (`js/i18n.js`):**
   Full Thai (`th`) and English (`en`) switching across Patient Portal, Staff Login, Clinic Dashboard (Sections 1–5), Agent Inspector, Safety Check rationale, and Clinical Summary.

9. **Verification & Limitations:**
   - Verified via JavaScriptCore (`jsc`) unit tests: 24/24 assertions passed (`save_symptom_report`, `check_safety_rules`, `generate_clinical_summary`, `TBCareI18n`), plus syntax check of `js/staff-auth.js` and `js/patient-portal.js`.
   - Limitation: Browser UI interaction and `localStorage` persistence across pages were not executed in a live browser during automated testing and must be verified manually before submission.

---

## Screenshots Needed for Submission

1. **Home / Landing Page (`index.html`):** Showing project overview and navigation to Patient Portal and Clinic Dashboard (TH or EN).
2. **Patient Portal (`patient.html`):** Filled synthetic report (e.g., `SYNTH-TB-001`, `2HRZE`, `yellow_eyes_or_skin` + `nausea_or_vomiting`) and confirmation banner after submission.
3. **Staff Login (`staff-login.html`):** Demo clinical staff login screen.
4. **Clinic Dashboard — Matched Rule (`clinic-dashboard.html`):** Section 2 (patient-reported data), Section 3 (`matched_rule` with `RULE_HEPATOTOXICITY_JAUNDICE`), and Section 4 (`Pending healthcare professional review` summary).
5. **Clinic Dashboard — No Matched Rule or Insufficient Info:** Showing `no_matched_rule` (e.g., `fatigue` alone) or `insufficient_information` (`other` only) still requiring healthcare professional review.
6. **Bilingual Toggle (TH/EN) & Agent Inspector:** Clinic Dashboard switched to English (or Thai) with the Agent Inspector panel expanded showing the 3 implemented tools.
