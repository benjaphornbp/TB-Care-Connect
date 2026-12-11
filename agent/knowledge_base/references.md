# Knowledge Base References

All clinical rules, drug information, and safety check logic in TB Care Connect are grounded strictly in the following two guideline documents located in `agent/knowledge_base/guidelines/`:

## 1. WHO Operational Handbook on Tuberculosis (Module 4: Treatment and care, 2025)
- **File:** `agent/knowledge_base/guidelines/WHO_TB_Operational_Handbook_Module_4_2025.pdf`
- **6-month DS-TB Regimen (`2HRZE/4HR`):** Chapter 1, Section 3 (*Regimen for drug-susceptible TB*), document pp. 11–15 (PDF pp. 27–31).
- **Hepatotoxicity & Drug Reintroduction (`H`, `R`, `Z`):** Chapter 1, Section 8.5, document pp. 39–40 (PDF pp. 55–56). Stop hepatotoxic drugs if ALT/AST >= 5x ULN, or >= 3x ULN with symptoms/jaundice.
- **First-line Drug Information Sheets (Annex 1):**
  - **Ethambutol (`E`):** document pp. 263–264 (PDF pp. 279–280) — optic neuritis / retrobulbar neuritis (decreased visual acuity, red-green colour blindness, eye pain, trouble seeing; stop `E` if optic neuritis occurs).
  - **Isoniazid (`H`):** document pp. 270–272 (PDF pp. 286–288) — peripheral neuropathy (numbness/tingling/burning of fingers/toes), GI upset, hepatitis/abnormal LFTs (loss of appetite, tiredness, weakness, yellow skin/eyes, dark urine), hypersensitivity/spreading or blistering rash.
  - **Pyrazinamide (`Z`):** document pp. 291–293 (PDF pp. 307–309) — arthralgia/joint pain, GI effects (nausea, vomiting, anorexia), hepatotoxicity (yellowing of skin/eyes, dark urine, unusual tiredness, loss of appetite), skin rash/severe itching/hives.
  - **Rifampicin (`R`):** document pp. 294–296 (PDF pp. 310–312) — harmless orange-red discoloration of urine/tears/saliva/sweat, GI intolerance, hepatotoxicity (contraindicated in jaundice), influenza-like symptoms, thrombocytopenia, systemic hypersensitivity / severe cutaneous adverse reactions.

## 2. National Tuberculosis Control Programme Guideline, Thailand 2021 (แนวทางการควบคุมวัณโรค ประเทศไทย พ.ศ. 2564)
- **File:** `agent/knowledge_base/guidelines/Thailand_National_TB_Guideline_2021.pdf`
- **Adult DS-TB Regimen (`2HRZE/4HR`) & Dosing:** Chapter 5, Section 5.2.2 and Table 5.1, document pp. 59–60 (PDF pp. 74–75).
- **Adverse Drug Reactions of First-Line TB Drugs:** Chapter 5, Section 5.2.2, Table 5.2 (*อาการไม่พึงประสงค์จากยารักษาวัณโรคแนวที่หนึ่ง และการรักษา*), document pp. 60–61 (PDF pp. 75–76):
  - **Serious ADRs (urgent clinician evaluation / drug withdrawal consideration):** skin rash/itching (`H`, `R`, `Z`), jaundice/hepatitis (`H`, `Z`, `R`), visual impairment (`E`), shock/purpura/acute renal failure (`R` / TB drugs), confusion with hepatitis, severe/worsening vomiting (projectile vomiting or bleeding).
  - **Non-serious / manageable ADRs:** anorexia/nausea/abdominal pain (`Z`, `R`, `H`), joint pain (`Z`), drowsiness (`H`), burning/numbness/tingling in hands and feet (`H`), orange-red urine (`R`), mild flu-like symptoms (`R`).
- **Cutaneous Reactions, Hepatotoxicity LFT Thresholds & Ethambutol Monitoring:** Chapter 5, document pp. 61–62 (PDF pp. 76–77) — check LFTs in patients with nausea/vomiting (`AST/ALT > 3x ULN` -> stop `H`, `R`, `Z`), monitor `E` visual ADRs especially in elderly or renal impairment.
