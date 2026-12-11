อาการข้างเคียงของยา มีอะไรบ้าง 

จากข้อมูลอ้างอิงในระบบ (first_line_ds_tb.md และ check-safety-rules.js) สำหรับยารักษาวัณโรคสูตรมาตรฐาน (2HRZE/4HR) มีอาการข้างเคียงและอาการเตือนที่ควรเฝ้าระวังดังนี้ครับ

1. อาการข้างเคียงที่พบได้ตามปกติ (ไม่อันตราย)

  
Rifampicin (R): ทำให้ ปัสสาวะ น้ำตา น้ำลาย หรือเหงื่อมีสีส้มแดง ซึ่งเป็นผลข้างเคียงปกติของยา (อย่างไรก็ตาม แพทย์/พยาบาลต้องแยกให้ออกจากปัสสาวะสีเข้มหรือสีชา ซึ่งเป็นสัญญาณเตือนภาวะตับอักเสบ)

  
2. อาการข้างเคียงและอาการเตือนแยกตามตัวยา
Isoniazid (H)

  
สัญญาณภาวะตับอักเสบ: เบื่ออาหาร คลื่นไส้ อาเจียน อ่อนเพลีย ตาเหลืองหรือตัวเหลือง ปัสสาวะสีเข้ม

  
ปลายประสาทอักเสบ: ชา เสียวแปลบ หรือปวดแสบปวดร้อนบริเวณปลายมือปลายเท้า

  
ปฏิกิริยาแพ้ยา/ทางผิวหนัง: ผื่นผิวหนัง มีไข้ หรือตุ่มพอง

  
Rifampicin (R)

  
สัญญาณภาวะตับอักเสบ: ตาเหลืองหรือตัวเหลือง อ่อนเพลียผิดปกติ เบื่ออาหาร อาการไม่สบายท้อง/ปวดท้องรุนแรง

  
ปฏิกิริยาแพ้ยา/ต่อระบบอื่น: ผื่นผิวหนังรุนแรง มีไข้หนาวสั่น (อาการคล้ายไข้หวัดใหญ่) จุดเลือดออกใต้ผิวหนัง (purpura / thrombocytopenia) หรือภาวะไตวายเฉียบพลัน

  
Pyrazinamide (Z) (ใช้ในช่วงระยะเข้มข้น 2 เดือนแรก 2HRZE)

  
สัญญาณภาวะตับอักเสบ: ตาเหลืองหรือตัวเหลือง ปัสสาวะสีเข้ม อ่อนเพลียผิดปกติ เบื่ออาหาร คลื่นไส้ อาเจียน

  
อาการทางข้อ: ปวดข้อ หรือข้อบวม

  
อาการทางผิวหนัง: ผื่นผิวหนัง คันรุนแรง หรือลมพิษ

  
Ethambutol (E) (ใช้ในช่วงระยะเข้มข้น 2 เดือนแรก 2HRZE)

  
ภาวะประสาทตาอักเสบ / การมองเห็นผิดปกติ: ตาพร่ามัว การมองเห็นลดลง แยกสีแดง-เขียวผิดปกติ ปวดตา หรือมองเห็นลำบาก

  

  

IMPORTANT


  

  ข้อควรปฏิบัติที่สำคัญ:


  

  
หากมีอาการเตือนสำคัญ เช่น ตาเหลืองหรือตัวเหลือง, การมองเห็นเปลี่ยนแปลง, ผื่นผิวหนังหรือคัน, ปัสสาวะสีเข้ม, คลื่นไส้อาเจียนมาก ควรติดต่อบุคลากรทางการแพทย์เพื่อรับการประเมินโดยเร็ว

  
ห้ามหยุดยาหรือปรับเปลี่ยนขนาดยาวัณโรคด้วยตนเอง โดยไม่ได้รับคำแนะนำจากแพทย์หรือเภสัชกร

  

  

(ข้อมูลนี้จัดทำขึ้นเพื่อการศึกษาและอ้างอิงภายในต้นแบบ TB Care Connect โดยอ้างอิงจาก WHO Operational Handbook Module 4 (2025) และแนวทางการควบคุมวัณโรคประเทศไทย พ.ศ. 2564)

Please test the TB Care Connect agent using this synthetic patient scenario:

A patient receiving the standard 2HRZE/4HR regimen reports nausea, vomiting, and yellowing of the eyes.

Please:

1. Identify the relevant predefined safety rules from the project knowledge base.
2. Explain which rules are matched and why.
3. Identify any missing information that should be collected.
4. Generate a concise clinical summary for healthcare professional review.
5. Do not diagnose the patient or recommend stopping or changing TB medication.
6. Use only the project’s approved references and safety rules.

Show your reasoning steps, tool usage, and final output clearly.

Here is the end-to-end test of the TB Care Connect agent workflow for the synthetic scenario, following AGENTS.md, the three agent skills, and the deterministic rules in ds_tb_safety_rules.json and check-safety-rules.js.

1. Reasoning Steps (Workflow Walkthrough)

  
Symptom Intake (symptom-intake/SKILL.md):
  
  

  
Map the reported symptoms to the project's symptom codes: "nausea, vomiting" → nausea_or_vomiting, and "yellowing of the eyes" → yellow_eyes_or_skin.

  
Check required fields (patient_id, treatment_phase, symptoms, symptom_onset, symptom_severity). Because patient_id, treatment_phase (2HRZE vs. 4HR), symptom_onset, and symptom_severity are not provided in the prompt, flag them as missing rather than guessing.

  

  
Save Symptom Report (save-symptom-report.md):
  
  

  
In live execution, save_symptom_report validates all required fields before generating symptom_report_id and report_timestamp. Because required intake fields are missing, saving cannot complete until Symptom Intake collects them.

  

  
Safety Check (safety-check/SKILL.md, check-safety-rules.js):
  
  

  
Evaluating the raw scenario before intake completion returns safety_check_status: "insufficient_information" because treatment_phase, symptom_onset, and symptom_severity are missing.

  
Evaluating the reported symptoms against ds_tb_safety_rules.json (both matched rules apply to ["2HRZE", "4HR"]) identifies two matching rules, sorted by priority (1 before 3).

  

  
Generate Clinical Summary (clinical-summary/SKILL.md):
  
  

  
Compile a neutral summary separating patient-reported information, safety-check results, and missing/unclear information with review_status set to Pending healthcare professional review.

  

  
2. Relevant Predefined Safety Rules & Why They Match

From ds_tb_safety_rules.json and first_line_ds_tb.md:


  

  

RULE_HEPATOTOXICITY_JAUNDICE (Primary match — Priority 1, urgent_clinical_review)


  

  
Matched symptom code: yellow_eyes_or_skin (from "yellowing of the eyes").

  
Applicable phases: ["2HRZE", "4HR"].

  
Suspected drugs listed in rule: ["H", "R", "Z"].

  
Why it matches: Yellow eyes or skin is a documented alerting symptom for TB-drug-associated hepatotoxicity/jaundice (H, R, Z) requiring urgent healthcare professional evaluation and liver function testing.

  
Approved references:
  
  

  
WHO Operational Handbook Module 4 (2025), Ch. 1 Sec. 8.5, doc pp. 39–40 (PDF pp. 55–56); Annex 1, doc pp. 272, 293, 294.

  
Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2, doc p. 60 (PDF p. 75).

  

  

  

  

  

RULE_GI_HEPATOTOXICITY_CHECK (Secondary match — Priority 3, prompt_clinical_review)


  

  
Matched symptom code: nausea_or_vomiting (from "nausea, vomiting").

  
Applicable phases: ["2HRZE", "4HR"].

  
Suspected drugs listed in rule: ["H", "R", "Z"].

  
Why it matches: Nausea or vomiting during TB treatment is a documented indication for healthcare professional assessment and liver function testing (and urgent escalation if severe or worsening vomiting occurs).

  
Approved references:
  
  

  
WHO Operational Handbook Module 4 (2025), Annex 1, doc pp. 270–272, 291–296.

  
Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2 & LFT Notes, doc pp. 60, 62 (PDF pp. 75, 77).

  

  

  

  

(Note: Under check_safety_rules in check-safety-rules.js, RULE_HEPATOTOXICITY_JAUNDICE becomes matched_rule_id because it has Priority 1, while both matched rules are recorded in matched_rules and items_requiring_review.)

3. Missing Information to Collect (Symptom Intake)

Before save_symptom_report can succeed and before check_safety_rules can move from insufficient_information to matched_rule, the agent must collect:


  
Required fields:
  
  

  
patient_id (synthetic identifier, e.g., DEMO-PT-001)

  
treatment_phase (whether the patient is currently in 2HRZE or 4HR)

  
symptom_onset (when the symptoms started)

  
symptom_severity (mild, moderate, or severe)

  

  
Follow-up clarifications (one question at a time, stored in follow_up_answers or additional_details):
  
  

  
Because multiple symptoms are reported (nausea_or_vomiting and yellow_eyes_or_skin), clarify whether they started at the same time or have different onsets/severities.

  
Optional additional_details (e.g., frequency of vomiting or whether the patient can keep fluids down).

  

  
4. Tool Usage Sequence (Simulated Against Project Specs)
Step	Tool	Status / Behavior on Current Input
1–2	save_symptom_report (save-symptom-report.md)	Blocked (status: "error") until patient_id, treatment_phase ("2HRZE" or "4HR"), symptom_onset, and symptom_severity are collected.
3	check_safety_rules (check-safety-rules.md)	On raw input: returns safety_check_status: "insufficient_information" and healthcare_professional_review_required: true.
Once intake fields are provided (for 2HRZE or 4HR): returns safety_check_status: "matched_rule", matched_rule_id: "RULE_HEPATOTOXICITY_JAUNDICE", plus RULE_GI_HEPATOTOXICITY_CHECK in items_requiring_review, and healthcare_professional_review_required: true.
4	generate_clinical_summary (generate-clinical-summary.md)	Compiles the structured summary below with review_status: "Pending healthcare professional review".
5. Final Output: Concise Clinical Summary for Healthcare Professional Review
1. Patient-Reported Information

  
patient_id: [Missing — synthetic ID not yet collected]

  
symptom_report_id: [Not generated — pending required intake fields for save_symptom_report]

  
treatment_phase: [Unclear — patient reported 2HRZE/4HR regimen; current phase (2HRZE or 4HR) not specified]

  
symptoms: ["nausea_or_vomiting", "yellow_eyes_or_skin"] (reported as: nausea, vomiting, and yellowing of the eyes)

  
symptom_onset: [Missing — not yet collected]

  
symptom_severity: [Missing — not yet collected]

  
additional_details: "" (none provided)

  
follow_up_answers: [] (no follow-up questions answered yet)

  
2. Safety-Check Results

  
safety_check_status: insufficient_information (on raw input due to missing treatment_phase, symptom_onset, and symptom_severity); would evaluate to matched_rule once intake fields are completed for either 2HRZE or 4HR

  
matched_rule_id: RULE_HEPATOTOXICITY_JAUNDICE (Priority 1 — urgent_clinical_review; secondary match: RULE_GI_HEPATOTOXICITY_CHECK, Priority 3 — prompt_clinical_review)

  
safety_check_reason: Yellow eyes or skin is a documented alerting symptom for TB-drug-associated hepatotoxicity/jaundice (H, R, Z) requiring urgent healthcare professional evaluation and liver function testing. Nausea or vomiting during TB treatment is also a documented indication for healthcare professional assessment and liver function testing (with urgent escalation if severe or worsening vomiting occurs).

  
items_requiring_review:
  
  

  
Missing required intake fields: patient_id, treatment_phase (2HRZE vs. 4HR), symptom_onset, and symptom_severity.

  
Multiple symptoms reported without per-symptom onset/severity clarification (nausea_or_vomiting and yellow_eyes_or_skin).

  
RULE_HEPATOTOXICITY_JAUNDICE (H, R, Z): Urgent healthcare professional evaluation and liver function testing.

  
RULE_GI_HEPATOTOXICITY_CHECK (H, R, Z): Healthcare professional assessment and liver function testing.

  

  
healthcare_professional_review_required: true

  
3. Pending Clinical Assessment

  
missing_or_unclear_information:
  
  

  
Synthetic patient_id not provided.

  
Exact current treatment_phase (2HRZE vs. 4HR) not specified.

  
symptom_onset and symptom_severity not reported, including whether onset/severity differ between nausea/vomiting and yellowing of the eyes.

  

  
review_status: Pending healthcare professional review

  
generated_summary: A patient on the standard 2HRZE/4HR DS-TB regimen reported nausea, vomiting (nausea_or_vomiting), and yellowing of the eyes (yellow_eyes_or_skin). These reported symptoms match approved safety screening rules RULE_HEPATOTOXICITY_JAUNDICE (urgent clinical review) and RULE_GI_HEPATOTOXICITY_CHECK (prompt clinical review). Required intake details (patient_id, specific treatment_phase, symptom_onset, and symptom_severity) remain uncollected. This summary is non-diagnostic and does not recommend stopping or changing TB medication; all clinical assessment and management decisions remain solely with the reviewing healthcare professional.

  
