/**
 * TB Care Connect — Bilingual Translation Engine (TH | EN)
 *
 * Separates displayed translations from internal application values.
 * Persists selected language in localStorage under "tb_care_language".
 * Default language for first-time visitors: Thai ("th").
 */

(function (globalScope) {
  "use strict";

  var LANGUAGE_STORAGE_KEY = "tb_care_language";
  var DEFAULT_LANGUAGE = "th";
  var SUPPORTED_LANGUAGES = ["th", "en"];

  var TRANSLATIONS = {
    th: {
      // Page Titles
      "title.home": "TB Care Connect — หน้าหลัก",
      "title.patient": "TB Care Connect — พอร์ทัลผู้ป่วย",
      "title.clinic": "TB Care Connect — แดชบอร์ดคลินิก",
      "title.staff_login": "TB Care Connect — เข้าสู่ระบบบุคลากร (จำลอง)",

      // Shared Navigation & Footer
      "nav.brand": "TB Care Connect",
      "nav.home": "หน้าหลัก",
      "nav.patient": "พอร์ทัลผู้ป่วย",
      "nav.clinic": "แดชบอร์ดคลินิก",
      "nav.lang_aria": "ตัวเลือกภาษา",
      "common.read_more": "อ่านเพิ่มเติม (รายละเอียดความปลอดภัย)",
      "footer.text": "TB Care Connect · ต้นแบบเพื่อการศึกษาของนักศึกษาเภสัชศาสตร์ · ข้อมูลจำลองเท่านั้น",

      // Home Page
      "home.eyebrow": "ดูแลผู้ป่วยวัณโรค · สูตรยา 2HRZE / 4HR",
      "home.h1": "บันทึกอาการประจำวัน ง่าย สบายใจ และปลอดภัย",
      "home.lead":
        "พื้นที่ช่วยให้ผู้ป่วยบอกเล่าอาการระหว่างทานยาวัณโรคได้ง่ายขึ้น และช่วยให้ทีมแพทย์-เภสัชกรทบทวนข้อมูลได้สะดวก",
      "home.notice_title": "ต้นแบบเพื่อการศึกษาเท่านั้น (ข้อมูลจำลอง)",
      "home.notice_short":
        "ระบบนี้ใช้ข้อมูลจำลองเพื่อการเรียนรู้ ไม่ใช่วินิจฉัยโรค และไม่แนะนำให้หยุดยาเอง",
      "home.notice_body":
        "แอปพลิเคชันนี้ใช้ <strong>ข้อมูลผู้ป่วยจำลองเท่านั้น</strong> เพื่อการศึกษาด้านเภสัชกรรมและการสาธิตการทำงานของ AI Agent ไม่ใช่ระบบช่วยตัดสินใจทางคลินิก ไม่ทำการวินิจฉัยอาการไม่พึงประสงค์จากยา (ADRs) และไม่แนะนำให้ผู้ป่วยหยุดหรือปรับเปลี่ยนยาวัณโรค",
      "home.patient_tag": "สำหรับผู้ป่วย (ข้อมูลจำลอง)",
      "home.patient_title": "พอร์ทัลผู้ป่วย",
      "home.patient_desc":
        "แจ้งอาการที่พบได้ง่าย ๆ ทีละขั้นตอน ด้วยภาษาที่เข้าใจง่ายและเป็นมิตร",
      "home.patient_b1": "เลือกอาการจากไอคอนที่เข้าใจง่าย",
      "home.patient_b2": "ระบุเวลาเริ่มเป็นและระดับความรุนแรง",
      "home.patient_b3": "บันทึกข้อมูลจำลองในเครื่องของคุณเท่านั้น",
      "home.patient_btn": "เริ่มบันทึกอาการ",
      "home.clinic_tag": "สำหรับบุคลากรทางการแพทย์",
      "home.clinic_title": "แดชบอร์ดคลินิก",
      "home.clinic_desc":
        "ทบทวนอาการผู้ป่วย ผลตรวจเกณฑ์ความปลอดภัย และสรุปข้อมูลอย่างเป็นระบบ",
      "home.clinic_b1": "แยกข้อมูลผู้ป่วยและสรุป AI ออกจากกันชัดเจน",
      "home.clinic_b2": "เน้นสถานะความปลอดภัยและการทบทวนโดยแพทย์",
      "home.clinic_b3": "มี Agent Inspector แบบอ่านอย่างเดียว",
      "home.clinic_btn": "เข้าสู่แดชบอร์ดคลินิก",
      "home.workflow_title": "ขั้นตอนการดูแลติดตามอาการ",
      "home.step1_num": "ขั้นตอน 01",
      "home.step1_title": "บันทึกอาการ",
      "home.step1_desc": "เลือกอาการ เวลาเริ่มเป็น และความรุนแรง",
      "home.step2_num": "ขั้นตอน 02",
      "home.step2_title": "เก็บประวัติ",
      "home.step2_desc": "บันทึกรายงานพร้อมเวลาในเครื่อง",
      "home.step3_num": "ขั้นตอน 03",
      "home.step3_title": "ตรวจเกณฑ์ความปลอดภัย",
      "home.step3_desc": "เทียบตามเกณฑ์ที่ผ่านการทบทวนแล้ว",
      "home.step4_num": "ขั้นตอน 04",
      "home.step4_title": "ทบทวนโดยคลินิก",
      "home.step4_desc": "แพทย์และเภสัชกรประเมินผลอย่างเป็นระบบ",

      // Patient Portal
      "patient.eyebrow": "พอร์ทัลผู้ป่วย · ข้อมูลจำลอง",
      "patient.h1": "เช็กอาการประจำวัน (Daily Check-in)",
      "patient.lead":
        "บันทึกอาการระหว่างทานยาวัณโรค (2HRZE/4HR) ได้ทุกวันด้วยรหัสผู้ป่วยจำลองเดิม",
      "patient.notice_title": "ข้อควรทราบ (ระบบจำลองเพื่อการศึกษา)",
      "patient.notice_short":
        "ข้อมูลจะเก็บไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น ไม่ได้ส่งไปคลินิกจริง และห้ามหยุดยาเองนะคะ",
      "patient.notice_body":
        "<strong>ต้นแบบเพื่อการศึกษาเท่านั้น:</strong> หน้านี้ใช้ข้อมูลจำลองเพื่อสาธิตโครงงานนักศึกษา ข้อมูลจะถูกบันทึกไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น (<code>localStorage</code>) และ<strong>ไม่มีการส่งข้อมูลไปยังคลินิกจริง</strong> ไม่สามารถใช้แทนคำแนะนำทางการแพทย์ ไม่วินิจฉัยอาการไม่พึงประสงค์จากยา (ADRs) และจะไม่แนะนำให้คุณหยุดหรือเปลี่ยนยาวัณโรคด้วยตนเอง",
      "patient.step1_legend": "ขั้นตอนที่ 1 · ข้อมูลผู้ป่วยและยาที่ทาน",
      "patient.step1_hint": "เลือกรหัสผู้ป่วยจำลองและระยะการรักษาปัจจุบันของคุณ",
      "patient.patient_id_label": "รหัสผู้ป่วยจำลอง",
      "patient.pt_1": "DEMO-PT-001 (ผู้ป่วยจำลองผู้ใหญ่ รายที่ 1)",
      "patient.pt_2": "DEMO-PT-002 (ผู้ป่วยจำลองผู้ใหญ่ รายที่ 2)",
      "patient.pt_3": "DEMO-PT-003 (ผู้ป่วยจำลองผู้ใหญ่ รายที่ 3)",
      "patient.patient_id_help": "เพื่อความปลอดภัยทางการศึกษา ระบบนี้ใช้เฉพาะรหัสจำลองเท่านั้น",
      "patient.phase_label": "ระยะการรักษาวัณโรค (สูตร 2HRZE / 4HR)",
      "patient.phase_placeholder": "-- กรุณาเลือกระยะการรักษา --",
      "patient.phase_2hrze": "ระยะเข้มข้น (Intensive Phase) — 2HRZE (2 เดือนแรก)",
      "patient.phase_4hr": "ระยะต่อเนื่อง (Continuation Phase) — 4HR (เดือนที่ 3 ถึง 6)",
      "patient.step2_legend": "ขั้นตอนที่ 2 · วันนี้มีอาการอะไรบ้าง?",
      "patient.step2_hint": "แตะเลือกอาการทั้งหมดที่คุณรู้สึกได้ในตอนนี้ (เลือกได้มากกว่า 1 ข้อ)",
      "patient.sym_nausea": "คลื่นไส้ หรืออาเจียน",
      "patient.sym_appetite": "เบื่ออาหาร ทานได้น้อย",
      "patient.sym_jaundice": "ตาเหลือง หรือตัวเหลือง",
      "patient.sym_urine": "ปัสสาวะสีเข้ม",
      "patient.sym_rash": "ผื่นขึ้น หรือคันตามตัว",
      "patient.sym_vision": "ตามัว หรือมองแยกสีลำบาก",
      "patient.sym_tingling": "ชา หรือซ่าที่มือและเท้า",
      "patient.sym_joint": "ปวดข้อ หรือเมื่อยตามข้อ",
      "patient.sym_fatigue": "อ่อนเพลีย ไม่มีแรง",
      "patient.sym_other": "อาการอื่น ๆ (ระบุเพิ่มด้านล่าง)",
      "patient.step3_legend": "ขั้นตอนที่ 3 · ช่วงเวลาที่เริ่มมีอาการ ระดับความรุนแรง และรายละเอียดเพิ่มเติม",
      "patient.step3_hint": "บอกเราว่าอาการเริ่มขึ้นเมื่อใด และรบกวนชีวิตประจำวันมากน้อยแค่ไหน",
      "patient.onset_label": "ระยะเวลาที่เริ่มมีอาการ (Symptom Onset)",
      "patient.onset_placeholder": "-- เลือกช่วงเวลาที่เริ่มมีอาการ --",
      "patient.onset_today": "เริ่มมีอาการวันนี้",
      "patient.onset_1_2": "1 ถึง 2 วันที่ผ่านมา",
      "patient.onset_3_7": "3 ถึง 7 วันที่ผ่านมา",
      "patient.onset_over_1w": "มากกว่า 1 สัปดาห์ที่ผ่านมา",
      "patient.severity_label": "ระดับความรุนแรงของอาการ (Severity)",
      "patient.severity_placeholder": "-- เลือกระดับความรุนแรง --",
      "patient.severity_mild": "เล็กน้อย (รู้สึกได้ แต่ยังทำกิจวัตรประจำวันได้ปกติ)",
      "patient.severity_moderate": "ปานกลาง (ไม่สบายตัว และรบกวนกิจวัตรบางอย่าง)",
      "patient.severity_severe": "รุนแรง (รบกวนการใช้ชีวิตประจำวันอย่างมาก)",
      "patient.details_label": "รายละเอียดเพิ่มเติม (ไม่บังคับ — เล่าด้วยภาษาของคุณเอง)",
      "patient.details_placeholder": "ตัวอย่าง: มักคลื่นไส้หลังรับประทานยาตอนเช้าประมาณ 1 ชั่วโมง หรืออาการเริ่มไม่พร้อมกัน...",
      "patient.details_help": "หากเลือกมากกว่า 1 อาการ สามารถระบุเพิ่มเติมได้ว่าแต่ละอาการเริ่มวันใดบ้าง",
      "patient.submit_btn": "ส่งรายงานอาการ",

      // Dynamic Patient Portal Messages
      "msg.tool_missing_title": "ข้อผิดพลาด: ไม่สามารถบันทึกรายงานได้",
      "msg.tool_missing_detail": "ไม่พบสคริปต์ของเครื่องมือ save_symptom_report ในหน้านี้",
      "msg.save_success_title": "บันทึกรายงานอาการเรียบร้อยแล้ว (ข้อมูลจำลองเท่านั้น)",
      "msg.save_success_detail":
        "รหัสรายงาน: {reportId} | รหัสผู้ป่วย: {patientId} | บันทึกเมื่อ: {timestamp} · ข้อมูลบันทึกในเบราว์เซอร์เครื่องนี้เท่านั้นและไม่ได้ส่งไปยังคลินิกจริง ต้นแบบเพื่อการศึกษานี้ไม่ทำการวินิจฉัยหรือให้คำแนะนำการปรับยา",
      "msg.save_success_history_count": "(จำนวนรายงานที่บันทึกไว้ในเบราว์เซอร์สำหรับ {patientId}: {count} ครั้ง)",
      "msg.save_error_title": "ไม่สามารถบันทึกรายงานอาการได้",
      "msg.save_error_fallback": "กรุณาตรวจสอบข้อมูลที่จำเป็นให้ครบถ้วนแล้วลองใหม่อีกครั้ง",
      "err.INVALID_INPUT": "ข้อมูลรายงานอาการไม่ถูกต้อง",
      "err.MISSING_PATIENT_ID": "กรุณาเลือกรหัสผู้ป่วยจำลอง",
      "err.INVALID_PHASE": "กรุณาเลือกระยะการรักษาวัณโรคที่ถูกต้อง (2HRZE หรือ 4HR)",
      "err.MISSING_SYMPTOMS": "กรุณาเลือกอาการอย่างน้อย 1 อาการก่อนกดส่งรายงาน",
      "err.INVALID_SYMPTOM_ITEM": "รายการอาการที่เลือกต้องเป็นข้อความที่ถูกต้อง",
      "err.MISSING_ONSET": "กรุณาเลือกช่วงเวลาที่เริ่มมีอาการ",
      "err.MISSING_SEVERITY": "กรุณาเลือกระดับความรุนแรงของอาการ",
      "err.INVALID_DETAILS": "รายละเอียดเพิ่มเติมต้องเป็นข้อความ",
      "err.INVALID_FOLLOW_UP": "รูปแบบข้อมูลคำถามติดตามอาการ (follow_up_answers) ไม่ถูกต้อง",
      "err.STORAGE_UNAVAILABLE": "เบราว์เซอร์ไม่สามารถใช้งาน localStorage ได้ในขณะนี้",
      "err.STORAGE_CORRUPTED": "รูปแบบข้อมูลเดิมใน localStorage ไม่ถูกต้อง ระบบจึงหยุดบันทึกเพื่อป้องกันการเขียนทับข้อมูลเดิม",
      "err.STORAGE_READ_ERROR": "ไม่สามารถอ่านข้อมูลเดิมจาก localStorage ได้",
      "err.STORAGE_WRITE_ERROR": "ไม่สามารถบันทึกรายงานลงใน localStorage ได้",

      // Clinic Dashboard
      "clinic.eyebrow": "คลินิกวัณโรค · สูตรยา 2HRZE / 4HR",
      "clinic.h1": "แดชบอร์ดคลินิก (Clinic Dashboard)",
      "clinic.lead":
        "ดูผลตรวจความปลอดภัย อาการที่ผู้ป่วยรายงาน และสรุปข้อมูลเบื้องต้นได้ในที่เดียว",
      "clinic.notice_title": "ต้นแบบเพื่อการศึกษาเท่านั้น (ข้อมูลจำลอง)",
      "clinic.notice_short":
        "แสดงเฉพาะข้อมูลจำลองจาก localStorage ไม่ใช่เครื่องมือวินิจฉัยโรค และไม่แนะนำให้หยุดยาเอง",
      "clinic.notice_body":
        "<strong>ต้นแบบเพื่อการศึกษาเท่านั้น:</strong> แดชบอร์ดนี้แสดงเฉพาะข้อมูลจำลอง ไม่ใช่เครื่องมือตัดสินใจทางคลินิก ไม่วินิจฉัยอาการไม่พึงประสงค์จากยา (ADRs) และไม่แนะนำให้หยุดหรือปรับเปลี่ยนยาวัณโรค ข้อมูลที่ผู้ป่วยรายงานถูกแยกออกจากการประเมินทางคลินิกอย่างเด็ดขาด",
      "clinic.case_select_label": "1. เลือกรายงานอาการจากผู้ป่วยจำลอง (จาก localStorage)",
      "clinic.case_none": "-- ยังไม่มีรายงานอาการที่บันทึกไว้ --",
      "clinic.case_1": "DEMO-PT-001 — ระยะเข้มข้น (2HRZE) [ตัวอย่าง]",
      "clinic.case_2": "DEMO-PT-002 — ระยะต่อเนื่อง (4HR) [ตัวอย่าง]",
      "clinic.preview_pill": "เชื่อมต่อ localStorage (tb_care_symptom_reports)",
      "clinic.report_count": "พบ {count} รายงาน",
      "clinic.select_prompt": "-- กรุณาเลือกรายงานเพื่อดูรายละเอียด ({count} รายงาน) --",
      "clinic.select_empty": "-- ยังไม่มีรายงานอาการที่บันทึกไว้ --",
      "clinic.empty_title": "ยังไม่มีรายงานอาการที่บันทึกไว้ในเบราว์เซอร์นี้",
      "clinic.empty_body": "รายงานที่ส่งจากพอร์ทัลผู้ป่วย (patient.html) ในเบราว์เซอร์และอุปกรณ์เดียวกันจะแสดงที่นี่โดยอัตโนมัติ",
      "clinic.storage_err_title": "ไม่สามารถอ่านข้อมูลรายงานจากเบราว์เซอร์ได้",
      "clinic.col_report_id": "รหัสรายงาน",
      "clinic.col_patient_id": "รหัสผู้ป่วย",
      "clinic.col_phase": "ระยะรักษา",
      "clinic.col_symptoms": "อาการที่รายงาน",
      "clinic.col_severity": "ความรุนแรง",
      "clinic.col_submitted": "วันเวลาที่ส่ง (เวลาท้องถิ่น)",
      "clinic.col_action": "ดูรายละเอียด",
      "clinic.view_btn": "เปิดดู",
      "clinic.viewing_btn": "กำลังดู",
      "clinic.sec2_title": "ข้อมูลที่ผู้ป่วยรายงาน (Patient-Reported Information)",
      "clinic.sec2_badge": "แหล่งข้อมูล: ผู้ป่วย",
      "clinic.sec2_sub": "ข้อมูลดิบจากพอร์ทัลผู้ป่วยโดยไม่ดัดแปลง",
      "clinic.sub_patient_info": "ข้อมูลผู้ป่วยและรายงาน (Patient Information)",
      "clinic.sub_reported_symptoms": "อาการที่รายงาน (Reported Symptoms)",
      "clinic.dt_report_id": "รหัสรายงาน (Report ID)",
      "clinic.dt_submitted_at": "วันเวลาที่ส่งรายงาน (เวลาท้องถิ่น)",
      "clinic.dt_patient_id": "รหัสผู้ป่วย (ข้อมูลจำลอง)",
      "clinic.dd_patient_id": "กรุณาเลือกรายงานจากรายการด้านบนเพื่อดูข้อมูลที่ผู้ป่วยรายงาน",
      "clinic.dt_phase": "ระยะการรักษาวัณโรค",
      "clinic.dd_phase": "กรุณาเลือกรายงานจากรายการด้านบนเพื่อดูข้อมูลที่ผู้ป่วยรายงาน",
      "clinic.dt_symptoms": "อาการที่ผู้ป่วยรายงาน",
      "clinic.dd_symptoms": "กรุณาเลือกรายงานจากรายการด้านบนเพื่อดูข้อมูลที่ผู้ป่วยรายงาน",
      "clinic.dt_onset_sev": "ระยะเวลาเริ่มเป็นและความรุนแรง",
      "clinic.dd_onset_sev": "กรุณาเลือกรายงานจากรายการด้านบนเพื่อดูข้อมูลที่ผู้ป่วยรายงาน",
      "clinic.dt_details": "รายละเอียดเพิ่มเติมจากผู้ป่วย",
      "clinic.dd_details": "กรุณาเลือกรายงานจากรายการด้านบนเพื่อดูข้อมูลที่ผู้ป่วยรายงาน",
      "clinic.dt_follow_up": "คำตอบจากคำถามติดตามอาการ (Follow-up Answers)",
      "clinic.no_selection_placeholder": "กรุณาเลือกรายงานจากรายการด้านบนเพื่อดูข้อมูลที่ผู้ป่วยรายงาน",
      "clinic.multi_symptom_note": "หมายเหตุ: รายงานนี้มีหลายอาการที่ใช้ช่วงเวลาเริ่มเป็นและระดับความรุนแรงชุดเดียวกันจากแบบฟอร์ม",
      "clinic.sec3_title": "3. การตรวจความปลอดภัยตามเกณฑ์ที่กำหนด (Safety Check)",
      "clinic.sec3_badge": "ยังไม่ได้ดำเนินการ",
      "clinic.sec3_sub":
        "ประเมินอย่างเคร่งครัดตามเกณฑ์ความปลอดภัยที่ผ่านการทบทวนทางคลินิกแล้วเท่านั้น (AI ไม่ได้สร้างเกณฑ์ขึ้นเอง)",
      "clinic.safety_status_label": "สถานะความปลอดภัย:",
      "clinic.safety_status_pill": "ยังไม่ได้ดำเนินการ (Not yet performed)",
      "clinic.safety_rule_html":
        "<strong>สถานะการตรวจความปลอดภัย:</strong> ยังไม่ได้ดำเนินการตรวจสอบกฎความปลอดภัยสำหรับรายงานนี้ในขั้นตอนปัจจุบัน (Stage B) ระบบยังไม่แสดงผลว่าปลอดภัยหรือไม่ปลอดภัย จนกว่าจะเชื่อมต่อเครื่องมือ <code>check_safety_rules</code>",
      "clinic.sec4_title": "4. สรุปข้อมูลเบื้องต้นโดย AI (Briefing Summary)",
      "clinic.sec4_badge": "ยังไม่ได้ดำเนินการ",
      "clinic.sec4_sub":
        "จัดทำโดยขั้นตอนการทำงาน <code>clinical-summary</code> เพื่อช่วยให้ทบทวนข้อมูลได้รวดเร็ว ไม่วินิจฉัย ADRs และไม่แนะนำการปรับเปลี่ยนยา",
      "clinic.ai_summary_placeholder":
        "ยังไม่ได้ดำเนินการสร้างสรุปข้อมูลทางคลินิกโดย AI สำหรับรายงานนี้ (กรุณาเลือกรายงานด้านบน) ข้อมูลที่ผู้ป่วยรายงานด้านซ้ายยังคงแสดงตามจริงโดยไม่ดัดแปลง",
      "clinic.safety_status.matched_rule": "พบเกณฑ์ความปลอดภัยที่ต้องทบทวน",
      "clinic.safety_status.no_matched_rule": "ไม่พบกฎที่ตรงกับข้อมูลที่รายงาน",
      "clinic.safety_status.insufficient_information": "ข้อมูลไม่เพียงพอสำหรับการประเมิน",
      "clinic.safety_status_sub.matched_rule": "MATCHED RULE",
      "clinic.safety_status_sub.no_matched_rule": "NO MATCHED RULE",
      "clinic.safety_status_sub.insufficient_information": "INSUFFICIENT INFORMATION",
      "clinic.safety_matched_rule_label": "รหัสเกณฑ์ที่ตรง:",
      "clinic.safety_reason_label": "เหตุผลตามเกณฑ์:",
      "clinic.safety_items_label": "รายการที่ต้องให้บุคลากรทางการแพทย์ดำเนินการ / ทบทวน:",
      "clinic.safety_review_req_label": "การทบทวนโดยบุคลากรทางการแพทย์:",
      "clinic.safety_review_req_yes": "จำเป็นต้องได้รับการทบทวนจากบุคลากรทางการแพทย์ (Healthcare Professional Review Required)",
      "clinic.safety_nomatch_caution": "ไม่พบกฎที่ตรงกันไม่ได้หมายความว่าปลอดภัย — บุคลากรทางการแพทย์ยังต้องทบทวนรายงานนี้",
      "clinic.summary_badge_ready": "สรุปโดย AI · รอทบทวน",
      "clinic.summary_heading": "สรุปข้อมูลเบื้องต้นสำหรับคลินิก (Clinical Summary)",
      "clinic.summary_ai_notice": "สร้างโดย AI เพื่อช่วยอ่านข้อมูล (ไม่ใช่การวินิจฉัย และแยกจากข้อมูลดิบของผู้ป่วย)",
      "clinic.summary_card_patient": "ข้อมูลผู้ป่วย (Patient Information)",
      "clinic.summary_card_symptoms": "อาการที่รายงาน (Reported Symptoms)",
      "clinic.summary_card_safety": "ผลการตรวจความปลอดภัย (Safety Findings)",
      "clinic.summary_card_missing": "ข้อมูลที่ขาดหรือไม่ชัดเจน (Missing Information)",
      "clinic.summary_review_status_label": "สถานะการทบทวน:",
      "clinic.summary_missing_label": "ข้อมูลที่ขาดหรือไม่ชัดเจน:",
      "clinic.summary_missing_none": "ไม่มีรายการข้อมูลขาดเพิ่มเติม",
      "clinic.summary_text_label": "รายละเอียดสรุป (ไม่ใช่การวินิจฉัย):",
      "clinic.timeline_title": "ติดตามอาการต่อเนื่องตามรายผู้ป่วย (Patient Symptom Timeline)",
      "clinic.timeline_badge": "ประวัติที่ผู้ป่วยรายงาน",
      "clinic.timeline_sub":
        "แสดงประวัติการรายงานอาการตามลำดับเวลาแยกตามรหัสผู้ป่วยจำลอง การเลือกดูรายงานแต่ละครั้งจะแสดงผลการตรวจความปลอดภัยของรายงานนั้นโดยไม่นำมารวมหรือเขียนทับกัน",
      "clinic.timeline_patient_label": "เลือกรหัสผู้ป่วยจำลอง",
      "clinic.timeline_meta_count": "จำนวนรายงาน: {count} ครั้ง",
      "clinic.timeline_meta_latest": "รายงานล่าสุด: {latest}",
      "clinic.timeline_newest_badge": "ล่าสุด",
      "clinic.timeline_selected_badge": "กำลังดูรายงานนี้",
      "clinic.timeline_inspect_btn": "เลือกดูรายงาน",
      "clinic.timeline_inspecting_btn": "กำลังแสดงผล",
      "clinic.timeline_onset_label": "เริ่มมีอาการ:",
      "clinic.timeline_severity_label": "ความรุนแรง:",
      "clinic.timeline_details_label": "รายละเอียดเพิ่มเติม:",
      "clinic.trend_title": "แนวโน้มอาการจากประวัติที่ผู้ป่วยรายงาน (Patient-Reported History)",
      "clinic.trend_note": "ข้อมูลสรุปความถี่และระดับความรุนแรงจากรายงานของผู้ป่วยเท่านั้น ไม่ใช่การวินิจฉัยหรือการประเมินการเปลี่ยนแปลงทางคลินิกโดยอัตโนมัติ",
      "clinic.trend_freq_label": "ความถี่ของอาการที่รายงาน:",
      "clinic.trend_sev_label": "ประวัติระดับความรุนแรงที่ผู้ป่วยรายงาน:",
      "clinic.trend_sev_insufficient": "ยังไม่มีข้อมูลระดับความรุนแรงที่เปรียบเทียบได้เพียงพอ (ต้องมีอย่างน้อย 2 รายงาน)",
      "clinic.trend_sev_sequence": "ลำดับความรุนแรงตามเวลา: {sequence}",
      "clinic.trend_sev_higher": "รายงานล่าสุดมีระดับความรุนแรงที่ผู้ป่วยระบุสูงกว่ารายงานก่อนหน้า ({prev} → {curr})",
      "clinic.trend_sev_lower": "รายงานล่าสุดมีระดับความรุนแรงที่ผู้ป่วยระบุต่ำกว่ารายงานก่อนหน้า ({prev} → {curr})",
      "clinic.trend_sev_same": "รายงานล่าสุดมีระดับความรุนแรงที่ผู้ป่วยระบุเท่ากับรายงานก่อนหน้า ({curr})",
      "val.not_provided": "ไม่ได้ระบุ",
      "val.follow_up_none": "ไม่มีคำถามติดตามอาการเพิ่มเติม",
      "val.phase.2HRZE": "ระยะเข้มข้น — 2HRZE (2 เดือนแรก)",
      "val.phase.4HR": "ระยะต่อเนื่อง — 4HR (เดือนที่ 3 ถึง 6)",
      "val.sym.nausea_or_vomiting": "คลื่นไส้ หรืออาเจียน",
      "val.sym.loss_of_appetite": "เบื่ออาหาร หรือทานอาหารได้น้อยลง",
      "val.sym.yellow_eyes_or_skin": "ตาเหลือง หรือตัวเหลือง",
      "val.sym.dark_urine": "ปัสสาวะสีเข้ม",
      "val.sym.skin_rash_or_itching": "ผื่นขึ้น หรือคันตามผิวหนัง",
      "val.sym.vision_changes": "ตามัว หรือมองแยกสีได้ลำบาก",
      "val.sym.tingling_hands_or_feet": "ชา หรือรู้สึกซ่าที่มือหรือเท้า",
      "val.sym.joint_pain": "ปวดข้อ หรือปวดเมื่อยตามข้อ",
      "val.sym.fatigue": "อ่อนเพลีย หรือไม่มีแรง",
      "val.sym.other": "อาการอื่น ๆ",
      "val.onset.today": "เริ่มมีอาการวันนี้",
      "val.onset.1_2_days": "1 ถึง 2 วันที่ผ่านมา",
      "val.onset.3_7_days": "3 ถึง 7 วันที่ผ่านมา",
      "val.onset.over_1_week": "มากกว่า 1 สัปดาห์ที่ผ่านมา",
      "val.severity.mild": "เล็กน้อย (Mild)",
      "val.severity.moderate": "ปานกลาง (Moderate)",
      "val.severity.severe": "รุนแรง (Severe)",
      "clinic.sec5_title": "5. การประเมินทางคลินิก (Clinical Assessment)",
      "clinic.sec5_badge": "สำหรับบุคลากรทางการแพทย์เท่านั้น",
      "clinic.sec5_sub":
        "แยกส่วนออกจากข้อมูลผู้ป่วยและสรุปจาก AI โดยเด็ดขาด มีเพียงบุคลากรทางการแพทย์ที่มีคุณวุฒิเท่านั้นที่บันทึกดุลยพินิจทางคลินิกในส่วนนี้",
      "clinic.review_status_label": "สถานะการทบทวน",
      "clinic.review_pending": "รอการทบทวนโดยบุคลากรทางการแพทย์ (Pending Clinician Review)",
      "clinic.review_reviewed": "ทบทวนโดยบุคลากรทางการแพทย์แล้ว (Reviewed by Clinician)",
      "clinic.review_followup": "นัดหมายติดตามอาการเพิ่มเติม (Follow-up Scheduled)",
      "clinic.notes_label": "บันทึกการประเมินทางคลินิก (Clinician Assessment Notes)",
      "clinic.notes_placeholder": "บันทึกผลการประเมินของบุคลากรทางการแพทย์ (แยกจากสรุปของ AI)...",
      "clinic.save_assessment_btn": "บันทึกการประเมิน (เปิดใช้งานในขั้นตอนถัดไป)",

      // Agent Inspector
      "inspector.title": "Agent Inspector (แผงสาธิตแบบอ่านอย่างเดียว)",
      "inspector.badge": "อ่านอย่างเดียว (Read-Only)",
      "inspector.sub":
        "ตรวจสอบโครงสร้างเบื้องหลังของ AI Agent ที่ออกแบบไว้เพื่อประกอบการเรียนรู้",
      "inspector.prompt_sum": "1. Prompt — คำสั่งและข้อกำหนดความปลอดภัยที่มอบให้ AI Agent",
      "inspector.prompt_pre":
        "คำสั่งหลักและข้อจำกัดความปลอดภัยที่กำหนดใน agent/AGENTS.md (ใช้ข้อมูลจำลองเท่านั้น, ห้ามวินิจฉัย ADRs, ห้ามแนะนำให้หยุดยา 2HRZE/4HR, ห้ามสร้างเกณฑ์ความปลอดภัยเอง) จะแสดงที่นี่",
      "inspector.context_sum": "2. Context — ข้อมูลบริบทที่ส่งให้ AI Agent",
      "inspector.context_pre":
        "รหัสผู้ป่วยจำลอง ระยะการรักษา (2HRZE/4HR) ข้อมูลรายงานอาการของผู้ป่วย และเอกสารอ้างอิงที่อนุมัติจาก Knowledge Base จะแสดงที่นี่",
      "inspector.skills_sum": "3. Skills — ทักษะการทำงานที่ AI Agent สามารถทำได้",
      "inspector.skills_pre":
        "ทักษะ (Skills) ที่ออกแบบไว้:\n- agent/skills/symptom-intake/SKILL.md (ซักประวัติอาการ)\n- agent/skills/safety-check/SKILL.md (ตรวจเกณฑ์ความปลอดภัย)\n- agent/skills/clinical-summary/SKILL.md (สรุปข้อมูลสำหรับคลินิก)",
      "inspector.tools_sum": "4. Tools — เครื่องมือที่ AI Agent เรียกใช้ได้",
      "inspector.tools_pre":
        "เครื่องมือ (Tools) ที่พัฒนาแล้ว:\n- save_symptom_report (js/save-symptom-report.js)\n- check_safety_rules (js/check-safety-rules.js)\n- generate_clinical_summary (js/generate-clinical-summary.js)",
      "inspector.workflow_sum": "5. Agent Workflow — ขั้นตอนการซักประวัติอาการและสรุปผลทางคลินิก",
      "inspector.workflow_pre":
        "ซักประวัติอาการ (Symptom Intake) -> บันทึกรายงาน (Save Symptom Report) -> ตรวจความปลอดภัย (Safety Check) -> สรุปข้อมูลทางคลินิก (Generate Clinical Summary) -> รอการทบทวนโดยบุคลากรทางการแพทย์ (Healthcare Professional Review)",

      // Staff Login & Session Bar
      "auth.eyebrow": "สำหรับบุคลากรคลินิก · โหมดสาธิต",
      "auth.h1": "เข้าสู่ระบบบุคลากร (จำลอง)",
      "auth.lead":
        "เลือกบัญชีสาธิตสำหรับเภสัชกรหรือแพทย์ เพื่อเข้าดูแดชบอร์ดคลินิก",
      "auth.notice_title": "ระบบสาธิตเพื่อการศึกษาเท่านั้น",
      "auth.notice_short":
        "ใช้บัญชีจำลองด้านล่างเพื่อเข้าดูแดชบอร์ด (ห้ามกรอกรหัสผ่านจริงนะคะ)",
      "auth.notice_body":
        "<strong>ไม่ใช่ระบบยืนยันตัวตนที่มีความปลอดภัยจริง:</strong> หน้านี้ใช้บัญชีสาธิตจำลองและเก็บสถานะไว้ชั่วคราวใน <code>sessionStorage</code> ของเบราว์เซอร์เพื่อการศึกษาเท่านั้น ห้ามกรอกชื่อหรือรหัสผ่านจริง และพอร์ทัลผู้ป่วยยังเปิดใช้งานได้โดยไม่ต้องเข้าสู่ระบบ",
      "auth.form_title": "เข้าสู่ระบบแดชบอร์ดคลินิก",
      "auth.form_sub": "เลือกบทบาทและกรอกชื่อผู้ใช้กับรหัสผ่านสำหรับบัญชีจำลอง",
      "auth.role_label": "บทบาทบุคลากร (Staff Role)",
      "auth.role_pharmacist": "เภสัชกร (Pharmacist)",
      "auth.role_doctor": "แพทย์ (Doctor)",
      "auth.username_label": "ชื่อผู้ใช้จำลอง (Demo Username)",
      "auth.username_placeholder": "เช่น pharmacist หรือ doctor",
      "auth.password_label": "รหัสผ่านจำลอง (Demo Password)",
      "auth.password_placeholder": "กรอกรหัสผ่านสาธิต",
      "auth.login_btn": "เข้าสู่ระบบแดชบอร์ดคลินิก",
      "auth.demo_title": "บัญชีสาธิตจำลอง (Synthetic Demo Accounts)",
      "auth.demo_sub": "ใช้ข้อมูลจำลองด้านล่างเพื่อทดสอบการเข้าสู่ระบบในฐานะเภสัชกรหรือแพทย์",
      "auth.demo_pharm_title": "บัญชีจำลอง: เภสัชกร (Pharmacist)",
      "auth.demo_doc_title": "บัญชีจำลอง: แพทย์ (Doctor)",
      "auth.demo_user_label": "ชื่อผู้ใช้:",
      "auth.demo_pass_label": "รหัสผ่าน:",
      "auth.demo_fill_pharm": "กรอกข้อมูลเภสัชกรจำลอง",
      "auth.demo_fill_doc": "กรอกข้อมูลแพทย์จำลอง",
      "auth.session_label": "ผู้ใช้งานปัจจุบัน (จำลอง):",
      "auth.logout_btn": "ออกจากระบบ",
      "auth.login_error_title": "ไม่สามารถเข้าสู่ระบบได้",
      "auth.login_success_title": "เข้าสู่ระบบจำลองสำเร็จ",
      "auth.login_success_detail": "ลงชื่อเข้าใช้ในชื่อ {name} กำลังเปิดแดชบอร์ดคลินิก...",
      "auth.err.AUTH_INVALID_ROLE": "กรุณาเลือกบทบาทที่ถูกต้อง (เภสัชกร หรือ แพทย์)",
      "auth.err.AUTH_MISSING_USERNAME": "กรุณากรอกชื่อผู้ใช้จำลอง",
      "auth.err.AUTH_MISSING_PASSWORD": "กรุณากรอกรหัสผ่านจำลอง",
      "auth.err.AUTH_ROLE_MISMATCH": "บทบาทที่เลือกไม่ตรงกับบัญชีผู้ใช้จำลองที่กรอก",
      "auth.err.AUTH_INVALID_CREDENTIALS": "ชื่อผู้ใช้หรือรหัสผ่านจำลองไม่ถูกต้อง กรุณาตรวจสอบบัญชีสาธิตด้านล่าง",
      "auth.err.AUTH_STORAGE_UNAVAILABLE": "เบราว์เซอร์ไม่สามารถใช้งาน sessionStorage ได้ในขณะนี้",
      "auth.err.AUTH_STORAGE_WRITE_ERROR": "ไม่สามารถบันทึกข้อมูลการเข้าสู่ระบบจำลองลงใน sessionStorage ได้"
    },
    en: {
      // Page Titles
      "title.home": "TB Care Connect — Home",
      "title.patient": "TB Care Connect — Patient Portal",
      "title.clinic": "TB Care Connect — Clinic Dashboard",
      "title.staff_login": "TB Care Connect — Demo Staff Login",

      // Shared Navigation & Footer
      "nav.brand": "TB Care Connect",
      "nav.home": "Home",
      "nav.patient": "Patient Portal",
      "nav.clinic": "Clinic Dashboard",
      "nav.lang_aria": "Language switcher",
      "common.read_more": "View Details (Safety Information)",
      "footer.text": "TB Care Connect · Pharmacy Student Educational Prototype · Synthetic Data Only",

      // Home Page
      "home.eyebrow": "Adult Drug-Susceptible TB · 2HRZE / 4HR",
      "home.h1": "Calm, clear symptom monitoring between clinic visits.",
      "home.lead":
        "TB Care Connect is an educational prototype designed to help adults receiving first-line tuberculosis treatment share how they are feeling in plain language, while helping healthcare professionals review structured updates with clarity.",
      "home.notice_title": "Educational Prototype Notice",
      "home.notice_short":
        "Uses synthetic demo data only. Does not diagnose ADRs or advise stopping TB medication.",
      "home.notice_body":
        "This application uses <strong>synthetic patient data only</strong> for pharmacy education and AI Agent demonstration. It is not a clinical decision-making system, does not diagnose adverse drug reactions, and never advises patients to stop or change TB medication.",
      "home.patient_tag": "For Patients (Synthetic Demo)",
      "home.patient_title": "Patient Portal",
      "home.patient_desc":
        "A simple, guided space to report symptoms, describe when they started, and share details in your own words.",
      "home.patient_b1": "Step-by-step symptom reporting form",
      "home.patient_b2": "Plain-language choices with no medical jargon",
      "home.patient_b3": "Saves synthetic demo reports locally in your browser",
      "home.patient_btn": "Open Patient Portal",
      "home.clinic_tag": "For Healthcare Professionals",
      "home.clinic_title": "Clinic Dashboard",
      "home.clinic_desc":
        "A structured review workspace separating patient-reported symptoms, rule-based safety checks, summaries, and clinician notes.",
      "home.clinic_b1": "Clear separation of patient report and clinical judgment",
      "home.clinic_b2": "Predefined rule-check and non-diagnostic summary layout",
      "home.clinic_b3": "Read-only Agent Inspector showing prompts, skills, and tools",
      "home.clinic_btn": "Open Clinic Dashboard (Demo Staff Login)",
      "home.workflow_title": "How the Monitoring Workflow Is Organized",
      "home.step1_num": "Step 01",
      "home.step1_title": "Symptom Intake",
      "home.step1_desc": "Patients select symptoms, onset, severity, and notes in plain words.",
      "home.step2_num": "Step 02",
      "home.step2_title": "Save Report",
      "home.step2_desc": "Validated synthetic reports are saved locally with a timestamp.",
      "home.step3_num": "Step 03",
      "home.step3_title": "Safety Check",
      "home.step3_desc": "Planned comparison strictly against predefined, approved rules.",
      "home.step4_num": "Step 04",
      "home.step4_title": "Clinical Review",
      "home.step4_desc": "Neutral briefing prepared for healthcare professional assessment.",

      // Patient Portal
      "patient.eyebrow": "Patient Portal · Synthetic Demo",
      "patient.h1": "Daily Symptom Check-in",
      "patient.lead":
        "Submit symptom updates repeatedly over multiple days using the same synthetic Patient ID to record new or persistent symptoms during DS-TB treatment (2HRZE/4HR).",
      "patient.notice_title": "Important Notice",
      "patient.notice_short":
        "Stored locally in this browser only. Not sent to a real clinic; never stop TB medication on your own.",
      "patient.notice_body":
        "<strong>Educational Prototype Only:</strong> This page uses synthetic data only. Reports are stored locally in this browser (<code>localStorage</code>) and are <strong>not transmitted to a real clinic</strong>. It does not diagnose adverse drug reactions or advise you to stop or change your TB medication.",
      "patient.step1_legend": "Step 1 · Demo Profile & Treatment Phase",
      "patient.step1_hint": "Choose a synthetic demo ID and the treatment phase you are currently in.",
      "patient.patient_id_label": "Patient ID (Synthetic / Demo Only)",
      "patient.pt_1": "DEMO-PT-001 (Synthetic Adult Patient 1)",
      "patient.pt_2": "DEMO-PT-002 (Synthetic Adult Patient 2)",
      "patient.pt_3": "DEMO-PT-003 (Synthetic Adult Patient 3)",
      "patient.patient_id_help": "For educational safety, only demo IDs are used.",
      "patient.phase_label": "Current TB Treatment Phase (2HRZE / 4HR)",
      "patient.phase_placeholder": "-- Select treatment phase --",
      "patient.phase_2hrze": "Intensive Phase — 2HRZE (First 2 months)",
      "patient.phase_4hr": "Continuation Phase — 4HR (Months 3 to 6)",
      "patient.step2_legend": "Step 2 · Symptoms You Are Experiencing",
      "patient.step2_hint": "Tap or click every symptom that applies to you right now.",
      "patient.sym_nausea": "Nausea or vomiting",
      "patient.sym_appetite": "Loss of appetite",
      "patient.sym_jaundice": "Yellowing of eyes or skin",
      "patient.sym_urine": "Dark urine",
      "patient.sym_rash": "Skin rash or itching",
      "patient.sym_vision": "Blurred vision or trouble telling colors apart",
      "patient.sym_tingling": "Numbness or tingling in hands or feet",
      "patient.sym_joint": "Joint pain or aches",
      "patient.sym_fatigue": "Fatigue or weakness",
      "patient.sym_other": "Other symptom (describe below)",
      "patient.step3_legend": "Step 3 · Timing, Severity & Your Notes",
      "patient.step3_hint": "Tell us when the symptom started and how much it affects your day.",
      "patient.onset_label": "Symptom Onset (When did it start?)",
      "patient.onset_placeholder": "-- Select when it started --",
      "patient.onset_today": "Started today",
      "patient.onset_1_2": "1 to 2 days ago",
      "patient.onset_3_7": "3 to 7 days ago",
      "patient.onset_over_1w": "More than 1 week ago",
      "patient.severity_label": "Symptom Severity",
      "patient.severity_placeholder": "-- Select severity --",
      "patient.severity_mild": "Mild (noticeable, does not stop daily activities)",
      "patient.severity_moderate": "Moderate (uncomfortable, affects some daily activities)",
      "patient.severity_severe": "Severe (strongly affects daily activities)",
      "patient.details_label": "Additional Details (Optional, in your own words)",
      "patient.details_placeholder": "Example: Happens about 1 hour after morning tablets, or started after a specific symptom...",
      "patient.details_help": "If you selected more than one symptom, you can note here if they started on different days.",
      "patient.submit_btn": "Submit Symptom Report",

      // Dynamic Patient Portal Messages
      "msg.tool_missing_title": "Error: Unable to save report.",
      "msg.tool_missing_detail": "The save_symptom_report tool script is not loaded.",
      "msg.save_success_title": "Symptom report saved (synthetic demo data only).",
      "msg.save_success_detail":
        "Report ID: {reportId} | Patient ID: {patientId} | Saved at: {timestamp}. Stored locally in this browser only and not transmitted to a real clinic. This educational prototype does not provide a diagnosis or medication advice.",
      "msg.save_success_history_count": "(Total reports saved locally for {patientId}: {count})",
      "msg.save_error_title": "Could not save symptom report.",
      "msg.save_error_fallback": "Please check all required fields and try again.",
      "err.INVALID_INPUT": "Symptom report input must be an object.",
      "err.MISSING_PATIENT_ID": "Please select a synthetic Patient ID.",
      "err.INVALID_PHASE": "Please select a valid TB treatment phase (2HRZE or 4HR).",
      "err.MISSING_SYMPTOMS": "Please select at least one symptom before submitting.",
      "err.INVALID_SYMPTOM_ITEM": "Each selected symptom must be a non-empty string.",
      "err.MISSING_ONSET": "Please select when the symptoms started (onset).",
      "err.MISSING_SEVERITY": "Please select the symptom severity.",
      "err.INVALID_DETAILS": "Additional details must be text.",
      "err.INVALID_FOLLOW_UP": "follow_up_answers must be an array of { question_id, question, answer } objects.",
      "err.STORAGE_UNAVAILABLE": "Browser localStorage is not available in this environment.",
      "err.STORAGE_CORRUPTED": "Saved symptom report storage format is invalid; aborting to avoid overwriting existing data.",
      "err.STORAGE_READ_ERROR": "Could not read saved symptom reports from localStorage.",
      "err.STORAGE_WRITE_ERROR": "Failed to save symptom report to localStorage.",

      // Clinic Dashboard
      "clinic.eyebrow": "Clinic Workspace · Adult DS-TB (2HRZE / 4HR)",
      "clinic.h1": "Clinic Dashboard",
      "clinic.lead":
        "Review synthetic patient-reported symptom records, predefined safety checks, and non-diagnostic summaries—with clinical judgment kept clearly separate.",
      "clinic.notice_title": "Important Notice",
      "clinic.notice_short":
        "Displays synthetic localStorage data only. Not a diagnostic tool and never advises stopping TB medication.",
      "clinic.notice_body":
        "<strong>Educational Prototype Only:</strong> This dashboard displays synthetic data only. It is not a clinical decision-making tool, does not diagnose adverse drug reactions, and never advises stopping or changing TB medication. Patient-reported symptoms are kept strictly separate from clinical assessment.",
      "clinic.case_select_label": "1. Select a Synthetic Patient Report (from localStorage)",
      "clinic.case_none": "-- No saved symptom reports yet --",
      "clinic.case_1": "DEMO-PT-001 — Intensive Phase (2HRZE) [Preview]",
      "clinic.case_2": "DEMO-PT-002 — Continuation Phase (4HR) [Preview]",
      "clinic.preview_pill": "Connected to localStorage (tb_care_symptom_reports)",
      "clinic.report_count": "{count} report(s) saved",
      "clinic.select_prompt": "-- Select a report to view ({count} saved) --",
      "clinic.select_empty": "-- No saved symptom reports yet --",
      "clinic.empty_title": "No symptom reports are saved in this browser yet.",
      "clinic.empty_body": "Reports submitted from the Patient Portal (patient.html) in this same browser will appear here automatically.",
      "clinic.storage_err_title": "Unable to read saved symptom reports from localStorage.",
      "clinic.col_report_id": "Report ID",
      "clinic.col_patient_id": "Patient ID",
      "clinic.col_phase": "Phase",
      "clinic.col_symptoms": "Reported Symptoms",
      "clinic.col_severity": "Severity",
      "clinic.col_submitted": "Submitted (Local Time)",
      "clinic.col_action": "Action",
      "clinic.view_btn": "View",
      "clinic.viewing_btn": "Viewing",
      "clinic.sec2_title": "Patient-Reported Information",
      "clinic.sec2_badge": "Source: Patient",
      "clinic.sec2_sub": "Unmodified raw data from the Patient Portal.",
      "clinic.sub_patient_info": "Patient Information",
      "clinic.sub_reported_symptoms": "Reported Symptoms",
      "clinic.dt_report_id": "Report ID",
      "clinic.dt_submitted_at": "Submitted At (Local Time)",
      "clinic.dt_patient_id": "Patient ID (Synthetic)",
      "clinic.dd_patient_id": "Select a report from the list above to inspect patient-reported details.",
      "clinic.dt_phase": "TB Treatment Phase",
      "clinic.dd_phase": "Select a report from the list above to inspect patient-reported details.",
      "clinic.dt_symptoms": "Reported Symptoms",
      "clinic.dd_symptoms": "Select a report from the list above to inspect patient-reported details.",
      "clinic.dt_onset_sev": "Onset & Severity",
      "clinic.dd_onset_sev": "Select a report from the list above to inspect patient-reported details.",
      "clinic.dt_details": "Patient's Additional Details",
      "clinic.dd_details": "Select a report from the list above to inspect patient-reported details.",
      "clinic.dt_follow_up": "Follow-up Answers",
      "clinic.no_selection_placeholder": "Select a report from the list above to inspect patient-reported details.",
      "clinic.multi_symptom_note": "Note: Multiple symptoms in this report share one reported onset and severity from the form.",
      "clinic.sec3_title": "3. Predefined Safety Check",
      "clinic.sec3_badge": "Not yet performed",
      "clinic.sec3_sub":
        "Evaluated strictly using predefined, clinically reviewed rules (never invented by AI).",
      "clinic.safety_status_label": "Safety Status:",
      "clinic.safety_status_pill": "Not yet performed",
      "clinic.safety_rule_html":
        "<strong>Safety Check Status:</strong> Safety rule checking has <strong>not yet been performed</strong> in Stage B. No rule match or safety reassurance is shown until <code>check_safety_rules</code> is connected.",
      "clinic.sec4_title": "4. AI-Generated Briefing Summary",
      "clinic.sec4_badge": "Not yet performed",
      "clinic.sec4_sub":
        "Drafted by the <code>clinical-summary</code> workflow for quick review. Never diagnoses adverse drug reactions or recommends medication changes.",
      "clinic.ai_summary_placeholder":
        "AI clinical summarization has not yet been performed for this report (select a report above). Patient-reported details remain shown separately without interpretation.",
      "clinic.safety_status.matched_rule": "Matched Safety Rule",
      "clinic.safety_status.no_matched_rule": "No Matched Rule",
      "clinic.safety_status.insufficient_information": "Insufficient Information",
      "clinic.safety_status_sub.matched_rule": "MATCHED RULE · พบเกณฑ์ความปลอดภัยที่ต้องทบทวน",
      "clinic.safety_status_sub.no_matched_rule": "NO MATCHED RULE · ไม่พบกฎที่ตรงกับข้อมูลที่รายงาน",
      "clinic.safety_status_sub.insufficient_information": "INSUFFICIENT INFORMATION · ข้อมูลไม่เพียงพอสำหรับการประเมิน",
      "clinic.safety_matched_rule_label": "Matched Rule ID:",
      "clinic.safety_reason_label": "Rule Rationale:",
      "clinic.safety_items_label": "Required Healthcare Professional Actions / Review Items:",
      "clinic.safety_review_req_label": "Healthcare Professional Review:",
      "clinic.safety_review_req_yes": "Healthcare Professional Review Required",
      "clinic.safety_nomatch_caution": "No matched rule does NOT mean safe — healthcare professional review is still required.",
      "clinic.summary_badge_ready": "AI Summary · Pending Review",
      "clinic.summary_heading": "Clinical Briefing Summary",
      "clinic.summary_ai_notice": "AI-generated briefing for quick review (non-diagnostic; separate from raw patient-reported data).",
      "clinic.summary_card_patient": "Patient Information",
      "clinic.summary_card_symptoms": "Reported Symptoms",
      "clinic.summary_card_safety": "Safety Findings",
      "clinic.summary_card_missing": "Missing Information",
      "clinic.summary_review_status_label": "Review Status:",
      "clinic.summary_missing_label": "Missing or Unclear Information:",
      "clinic.summary_missing_none": "None identified",
      "clinic.summary_text_label": "Summary (Non-diagnostic):",
      "clinic.timeline_title": "Patient Symptom Timeline",
      "clinic.timeline_badge": "Patient-Reported History",
      "clinic.timeline_sub":
        "Chronological symptom check-ins grouped by synthetic Patient ID. Selecting any report displays its own Safety Check and Clinical Summary without merging or overwriting other reports.",
      "clinic.timeline_patient_label": "Filter by Synthetic Patient ID",
      "clinic.timeline_meta_count": "Total reports: {count}",
      "clinic.timeline_meta_latest": "Latest report: {latest}",
      "clinic.timeline_newest_badge": "Newest",
      "clinic.timeline_selected_badge": "Selected",
      "clinic.timeline_inspect_btn": "Inspect Report",
      "clinic.timeline_inspecting_btn": "Inspecting",
      "clinic.timeline_onset_label": "Onset:",
      "clinic.timeline_severity_label": "Severity:",
      "clinic.timeline_details_label": "Additional details:",
      "clinic.trend_title": "Symptom Trend (Patient-Reported History)",
      "clinic.trend_note": "Summary of reported symptom frequency and severity only. Does not indicate clinical improvement, deterioration, or diagnosis.",
      "clinic.trend_freq_label": "Symptom frequency across reports:",
      "clinic.trend_sev_label": "Reported severity history:",
      "clinic.trend_sev_insufficient": "Not enough comparable severity data yet (requires at least 2 reports with severity).",
      "clinic.trend_sev_sequence": "Chronological severity: {sequence}",
      "clinic.trend_sev_higher": "Latest reported severity is higher than the previous report ({prev} → {curr})",
      "clinic.trend_sev_lower": "Latest reported severity is lower than the previous report ({prev} → {curr})",
      "clinic.trend_sev_same": "Latest reported severity is unchanged from the previous report ({curr})",
      "val.not_provided": "Not provided",
      "val.follow_up_none": "No follow-up questions recorded",
      "val.phase.2HRZE": "Intensive Phase — 2HRZE (First 2 months)",
      "val.phase.4HR": "Continuation Phase — 4HR (Months 3 to 6)",
      "val.sym.nausea_or_vomiting": "Nausea or vomiting",
      "val.sym.loss_of_appetite": "Loss of appetite",
      "val.sym.yellow_eyes_or_skin": "Yellowing of eyes or skin",
      "val.sym.dark_urine": "Dark urine",
      "val.sym.skin_rash_or_itching": "Skin rash or itching",
      "val.sym.vision_changes": "Blurred vision or trouble telling colors apart",
      "val.sym.tingling_hands_or_feet": "Numbness or tingling in hands or feet",
      "val.sym.joint_pain": "Joint pain or aches",
      "val.sym.fatigue": "Fatigue or weakness",
      "val.sym.other": "Other symptom",
      "val.onset.today": "Started today",
      "val.onset.1_2_days": "1 to 2 days ago",
      "val.onset.3_7_days": "3 to 7 days ago",
      "val.onset.over_1_week": "More than 1 week ago",
      "val.severity.mild": "Mild",
      "val.severity.moderate": "Moderate",
      "val.severity.severe": "Severe",
      "clinic.sec5_title": "5. Clinical Assessment",
      "clinic.sec5_badge": "Healthcare Professional Only",
      "clinic.sec5_sub":
        "Kept separate from patient-reported data and AI summaries. Only a qualified healthcare professional records clinical judgment here.",
      "clinic.review_status_label": "Review Status",
      "clinic.review_pending": "Pending Clinician Review",
      "clinic.review_reviewed": "Reviewed by Clinician",
      "clinic.review_followup": "Follow-up Scheduled",
      "clinic.notes_label": "Clinician Assessment Notes",
      "clinic.notes_placeholder": "Healthcare professional assessment notes (separate from AI summary)...",
      "clinic.save_assessment_btn": "Save Assessment (Enabled in later stage)",

      // Agent Inspector
      "inspector.title": "Agent Inspector (Read-Only Demonstration Panel)",
      "inspector.badge": "Read-Only",
      "inspector.sub":
        "Inspect how the AI Agent architecture is organized behind the scenes for educational demonstration.",
      "inspector.prompt_sum": "1. Prompt — Instructions given to the AI Agent",
      "inspector.prompt_pre":
        "System instructions and safety guardrails defined in agent/AGENTS.md (synthetic data only, never diagnose ADRs, never advise stopping 2HRZE/4HR, never invent thresholds) will be displayed here.",
      "inspector.context_sum": "2. Context — Information provided to the AI Agent",
      "inspector.context_pre":
        "Synthetic patient ID, treatment phase (2HRZE/4HR), patient-reported symptom record, and approved Knowledge Base references will be displayed here.",
      "inspector.skills_sum": "3. Skills — Tasks the AI Agent can perform",
      "inspector.skills_pre":
        "Designed Agent skills:\n- agent/skills/symptom-intake/SKILL.md\n- agent/skills/safety-check/SKILL.md\n- agent/skills/clinical-summary/SKILL.md",
      "inspector.tools_sum": "4. Tools — Tools available to the AI Agent",
      "inspector.tools_pre":
        "Implemented tools:\n- save_symptom_report (js/save-symptom-report.js)\n- check_safety_rules (js/check-safety-rules.js)\n- generate_clinical_summary (js/generate-clinical-summary.js)",
      "inspector.workflow_sum": "5. Agent Workflow — Steps followed during symptom interviewing and clinical summarization",
      "inspector.workflow_pre":
        "Symptom Intake -> Save Symptom Report -> Safety Check -> Generate Clinical Summary -> Healthcare Professional Review",

      // Staff Login & Session Bar
      "auth.eyebrow": "Clinical Staff Access · Demo Only",
      "auth.h1": "Demo Staff Login",
      "auth.lead":
        "Sign in with a synthetic Pharmacist or Doctor demo account to open the Clinic Dashboard workspace.",
      "auth.notice_title": "Educational Prototype Notice",
      "auth.notice_short":
        "Use the synthetic demo accounts below to sign in (do not enter real credentials).",
      "auth.notice_body":
        "<strong>Not a real secure authentication system:</strong> This page uses synthetic demo accounts and temporary browser <code>sessionStorage</code> for educational demonstration only. Do not enter real personal credentials. The Patient Portal remains accessible without staff login.",
      "auth.form_title": "Sign In to Clinic Dashboard",
      "auth.form_sub": "Choose a demo role and enter the synthetic username and password.",
      "auth.role_label": "Staff Role",
      "auth.role_pharmacist": "Pharmacist",
      "auth.role_doctor": "Doctor",
      "auth.username_label": "Demo Username",
      "auth.username_placeholder": "e.g., pharmacist or doctor",
      "auth.password_label": "Demo Password",
      "auth.password_placeholder": "Enter demo password",
      "auth.login_btn": "Sign In to Clinic Dashboard",
      "auth.demo_title": "Synthetic Demo Accounts",
      "auth.demo_sub": "Use either synthetic account below to test Pharmacist or Doctor access.",
      "auth.demo_pharm_title": "Demo Account: Pharmacist",
      "auth.demo_doc_title": "Demo Account: Doctor",
      "auth.demo_user_label": "Username:",
      "auth.demo_pass_label": "Password:",
      "auth.demo_fill_pharm": "Use Pharmacist Demo",
      "auth.demo_fill_doc": "Use Doctor Demo",
      "auth.session_label": "Signed In (Demo):",
      "auth.logout_btn": "Log Out",
      "auth.login_error_title": "Sign-in unsuccessful.",
      "auth.login_success_title": "Demo session started.",
      "auth.login_success_detail": "Signed in as {name}. Opening Clinic Dashboard...",
      "auth.err.AUTH_INVALID_ROLE": "Please select a valid demo staff role (Pharmacist or Doctor).",
      "auth.err.AUTH_MISSING_USERNAME": "Please enter a synthetic demo username.",
      "auth.err.AUTH_MISSING_PASSWORD": "Please enter the synthetic demo password.",
      "auth.err.AUTH_ROLE_MISMATCH": "The selected role does not match the entered demo username.",
      "auth.err.AUTH_INVALID_CREDENTIALS": "Invalid synthetic demo credentials. Please check the demo accounts listed below.",
      "auth.err.AUTH_STORAGE_UNAVAILABLE": "Browser sessionStorage is not available in this environment.",
      "auth.err.AUTH_STORAGE_WRITE_ERROR": "Unable to save the demo staff session to sessionStorage."
    }
  };

  var currentLanguage = DEFAULT_LANGUAGE;

  function isSupportedLanguage(lang) {
    return SUPPORTED_LANGUAGES.indexOf(lang) !== -1;
  }

  function readSavedLanguage() {
    try {
      if (typeof globalScope.localStorage !== "undefined") {
        var stored = globalScope.localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (isSupportedLanguage(stored)) {
          return stored;
        }
      }
    } catch (_err) {
      // Ignore storage access errors and use default Thai language.
    }
    return DEFAULT_LANGUAGE;
  }

  function saveLanguagePreference(lang) {
    try {
      if (typeof globalScope.localStorage !== "undefined") {
        globalScope.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      }
    } catch (_err) {
      // Ignore storage write errors in restricted browsing modes.
    }
  }

  function translate(key, replacements) {
    var dict = TRANSLATIONS[currentLanguage] || TRANSLATIONS[DEFAULT_LANGUAGE];
    var fallbackDict = TRANSLATIONS.en;
    var text = dict[key];

    if (text === undefined) {
      text = fallbackDict[key];
    }
    if (text === undefined) {
      return key;
    }

    if (replacements && typeof replacements === "object") {
      Object.keys(replacements).forEach(function (token) {
        text = text.split("{" + token + "}").join(String(replacements[token]));
      });
    }

    return text;
  }

  function updateSwitcherButtons(lang) {
    if (typeof document === "undefined") {
      return;
    }

    var buttons = document.querySelectorAll("[data-lang-switch]");
    for (var i = 0; i < buttons.length; i += 1) {
      var btn = buttons[i];
      var btnLang = btn.getAttribute("data-lang-switch");
      var isActive = btnLang === lang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      if (isActive) {
        btn.classList.add("lang-btn--active");
      } else {
        btn.classList.remove("lang-btn--active");
      }
    }

    var switcherGroup = document.querySelector(".lang-switcher");
    if (switcherGroup) {
      switcherGroup.setAttribute("aria-label", translate("nav.lang_aria"));
    }
  }

  function applyTranslationsToDocument() {
    if (typeof document === "undefined") {
      return;
    }

    document.documentElement.lang = currentLanguage;

    var titleKey = document.body ? document.body.getAttribute("data-page-title-key") : null;
    if (titleKey) {
      document.title = translate(titleKey);
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i += 1) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      el.textContent = translate(key);
    }

    var htmlNodes = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmlNodes.length; j += 1) {
      var htmlEl = htmlNodes[j];
      var htmlKey = htmlEl.getAttribute("data-i18n-html");
      htmlEl.innerHTML = translate(htmlKey);
    }

    var placeholderNodes = document.querySelectorAll("[data-i18n-placeholder]");
    for (var k = 0; k < placeholderNodes.length; k += 1) {
      var inputEl = placeholderNodes[k];
      var phKey = inputEl.getAttribute("data-i18n-placeholder");
      inputEl.setAttribute("placeholder", translate(phKey));
    }

    updateSwitcherButtons(currentLanguage);
  }

  function setLanguage(lang) {
    if (!isSupportedLanguage(lang)) {
      return;
    }

    currentLanguage = lang;
    saveLanguagePreference(lang);
    applyTranslationsToDocument();

    if (typeof document !== "undefined" && typeof CustomEvent === "function") {
      document.dispatchEvent(
        new CustomEvent("tbcare:languagechange", { detail: { language: lang } })
      );
    }
  }

  function initLanguageSwitcher() {
    currentLanguage = readSavedLanguage();
    applyTranslationsToDocument();

    if (typeof document !== "undefined") {
      var buttons = document.querySelectorAll("[data-lang-switch]");
      for (var i = 0; i < buttons.length; i += 1) {
        buttons[i].addEventListener("click", function (event) {
          var chosenLang = event.currentTarget.getAttribute("data-lang-switch");
          setLanguage(chosenLang);
        });
      }
    }
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", initLanguageSwitcher);
  }

  globalScope.TBCareI18n = {
    LANGUAGE_STORAGE_KEY: LANGUAGE_STORAGE_KEY,
    DEFAULT_LANGUAGE: DEFAULT_LANGUAGE,
    getLanguage: function () {
      return currentLanguage;
    },
    setLanguage: setLanguage,
    t: translate,
    init: initLanguageSwitcher
  };
})(typeof window !== "undefined" ? window : globalThis);
