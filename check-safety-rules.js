(function (globalScope) {
  "use strict";

  var VALID_PHASES = { "2HRZE": true, "4HR": true };

  // Synchronized with agent/knowledge_base/safety_rules/ds_tb_safety_rules.json
  var APPROVED_SAFETY_RULES = [
    {
      rule_id: "RULE_HEPATOTOXICITY_JAUNDICE",
      symptom_code: "yellow_eyes_or_skin",
      applicable_phases: ["2HRZE", "4HR"],
      suspected_drugs: ["H", "R", "Z"],
      priority: 1,
      review_urgency: "urgent_clinical_review",
      reason_en:
        "Yellow eyes or skin is a documented alerting symptom for TB-drug-associated hepatotoxicity/jaundice (H, R, Z) requiring urgent healthcare professional evaluation and liver function testing.",
      reason_th:
        "อาการตาเหลืองหรือตัวเหลืองเป็นอาการเตือนสำคัญของภาวะตับอักเสบ/ดีซ่านที่อาจสัมพันธ์กับยาวัณโรค (H, R, Z) ต้องให้บุคลากรทางการแพทย์ประเมินเร่งด่วนและตรวจการทำงานของตับ",
      evidence_references: [
        "WHO Operational Handbook Module 4 (2025), Ch. 1 Sec. 8.5, doc pp. 39–40 (PDF pp. 55–56); Annex 1, doc pp. 272, 293, 294",
        "Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2, doc p. 60 (PDF p. 75)"
      ]
    },
    {
      rule_id: "RULE_OPTIC_NEURITIS_SCREEN",
      symptom_code: "vision_changes",
      applicable_phases: ["2HRZE", "4HR"],
      suspected_drugs: ["E"],
      priority: 1,
      review_urgency: "urgent_clinical_review",
      reason_en:
        "Vision changes (blurred vision, reduced acuity, or red-green colour vision changes) are a documented alerting symptom for ethambutol-associated optic neuritis requiring prompt healthcare professional evaluation.",
      reason_th:
        "อาการมองเห็นเปลี่ยนแปลง (ตาพร่ามัว การมองเห็นลดลง หรือแยกสีผิดปกติ) เป็นอาการเตือนของภาวะประสาทตาอักเสบจากยา Ethambutol ต้องให้บุคลากรทางการแพทย์ประเมินโดยเร็ว",
      evidence_references: [
        "WHO Operational Handbook Module 4 (2025), Annex 1 (Ethambutol), doc pp. 263–264 (PDF pp. 279–280)",
        "Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2 & Monitoring Notes, doc pp. 60, 62 (PDF pp. 75, 77)"
      ]
    },
    {
      rule_id: "RULE_HYPERSENSITIVITY_RASH",
      symptom_code: "skin_rash_or_itching",
      applicable_phases: ["2HRZE", "4HR"],
      suspected_drugs: ["H", "R", "Z"],
      priority: 2,
      review_urgency: "urgent_clinical_review",
      reason_en:
        "Skin rash or itching is a documented alerting symptom for TB-drug cutaneous hypersensitivity (H, R, Z) requiring healthcare professional assessment for rash extent and systemic/mucosal involvement.",
      reason_th:
        "อาการผื่นผิวหนังหรือคันเป็นอาการเตือนของปฏิกิริยาแพ้ยาทางผิวหนังจากยาวัณโรค (H, R, Z) ต้องให้บุคลากรทางการแพทย์ประเมินลักษณะ ความรุนแรง และอาการร่วมของระบบอื่น",
      evidence_references: [
        "WHO Operational Handbook Module 4 (2025), Annex 1, doc pp. 272, 293, 296",
        "Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2 & Cutaneous Reaction Notes, doc pp. 60–61 (PDF pp. 75–76)"
      ]
    },
    {
      rule_id: "RULE_DARK_URINE_REVIEW",
      symptom_code: "dark_urine",
      applicable_phases: ["2HRZE", "4HR"],
      suspected_drugs: ["H", "R", "Z"],
      priority: 2,
      review_urgency: "prompt_clinical_review",
      reason_en:
        "Dark urine is a documented alerting symptom for hepatotoxicity (H, R, Z) and must be distinguished by a healthcare professional from harmless rifampicin-induced orange-red urine discoloration.",
      reason_th:
        "อาการปัสสาวะสีเข้มเป็นอาการเตือนที่ต้องแยกจากปัสสาวะสีส้มแดงตามปกติของยา Rifampicin เพื่อเฝ้าระวังภาวะตับอักเสบ (H, R, Z) โดยบุคลากรทางการแพทย์",
      evidence_references: [
        "WHO Operational Handbook Module 4 (2025), Annex 1, doc pp. 272, 293, 294",
        "Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2, doc p. 61 (PDF p. 76)"
      ]
    },
    {
      rule_id: "RULE_GI_HEPATOTOXICITY_CHECK",
      symptom_code: "nausea_or_vomiting",
      applicable_phases: ["2HRZE", "4HR"],
      suspected_drugs: ["H", "R", "Z"],
      priority: 3,
      review_urgency: "prompt_clinical_review",
      reason_en:
        "Nausea or vomiting during TB treatment is a documented indication for healthcare professional assessment and liver function testing (and urgent escalation if severe/worsening vomiting occurs).",
      reason_th:
        "อาการคลื่นไส้หรืออาเจียนระหว่างรักษาวัณโรคควรได้รับการประเมินและตรวจเลือดดูการทำงานของตับโดยบุคลากรทางการแพทย์ (และประเมินเร่งด่วนหากอาการรุนแรงหรืออาเจียนมาก)",
      evidence_references: [
        "WHO Operational Handbook Module 4 (2025), Annex 1, doc pp. 270–272, 291–296",
        "Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2 & LFT Notes, doc pp. 60, 62 (PDF pp. 75, 77)"
      ]
    },
    {
      rule_id: "RULE_APPETITE_LOSS_HEPATOTOXICITY_CHECK",
      symptom_code: "loss_of_appetite",
      applicable_phases: ["2HRZE", "4HR"],
      suspected_drugs: ["H", "R", "Z"],
      priority: 4,
      review_urgency: "clinical_review",
      reason_en:
        "Loss of appetite is a documented alerting symptom that may represent mild GI intolerance or an early sign of TB-drug hepatotoxicity requiring healthcare professional review.",
      reason_th:
        "อาการเบื่ออาหารเป็นอาการเตือนที่อาจเป็นผลข้างเคียงทางเดินอาหารไม่รุนแรงหรืออาการเริ่มต้นของภาวะตับอักเสบจากยาวัณโรค ควรให้บุคลากรทางการแพทย์ประเมิน",
      evidence_references: [
        "WHO Operational Handbook Module 4 (2025), Annex 1, doc pp. 272, 293, 296",
        "Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2, doc p. 60 (PDF p. 75)"
      ]
    },
    {
      rule_id: "RULE_PERIPHERAL_NEUROPATHY_REVIEW",
      symptom_code: "tingling_hands_or_feet",
      applicable_phases: ["2HRZE", "4HR"],
      suspected_drugs: ["H"],
      priority: 4,
      review_urgency: "clinical_review",
      reason_en:
        "Numbness, tingling, or burning in hands or feet is a documented alerting symptom for isoniazid-associated peripheral neuropathy requiring healthcare professional review (e.g., pyridoxine assessment).",
      reason_th:
        "อาการชาหรือเสียวแปลบปลายมือปลายเท้าเป็นอาการเตือนของปลายประสาทอักเสบจากยา Isoniazid ควรให้บุคลากรทางการแพทย์ประเมิน (เช่น การพิจารณาให้วิตามินบี 6)",
      evidence_references: [
        "WHO Operational Handbook Module 4 (2025), Annex 1 (Isoniazid), doc pp. 270–272 (PDF pp. 286–288)",
        "Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2, doc p. 61 (PDF p. 76)"
      ]
    },
    {
      rule_id: "RULE_PYRAZINAMIDE_ARTHRALGIA_REVIEW",
      symptom_code: "joint_pain",
      applicable_phases: ["2HRZE"],
      suspected_drugs: ["Z"],
      priority: 5,
      review_urgency: "clinical_review",
      reason_en:
        "Joint pain during the 2HRZE intensive phase is a documented adverse effect associated with pyrazinamide (Z) requiring healthcare professional review for supportive management.",
      reason_th:
        "อาการปวดข้อในช่วงระยะเข้มข้น (2HRZE) เป็นอาการไม่พึงประสงค์ที่พบได้จากยา Pyrazinamide (Z) ควรให้บุคลากรทางการแพทย์ประเมินและดูแลตามอาการ",
      evidence_references: [
        "WHO Operational Handbook Module 4 (2025), Annex 1 (Pyrazinamide), doc pp. 291–293 (PDF pp. 307–309)",
        "Thailand National TB Guideline (2021), Ch. 5 Sec. 5.2.2 Table 5.2, doc p. 61 (PDF p. 76)"
      ]
    }
  ];

  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function resolveLang(options) {
    if (options && (options.lang === "th" || options.lang === "en")) {
      return options.lang;
    }
    if (globalScope.TBCareI18n && typeof globalScope.TBCareI18n.getLanguage === "function") {
      return globalScope.TBCareI18n.getLanguage() === "en" ? "en" : "th";
    }
    return "en";
  }

  function tMsg(lang, thText, enText) {
    return lang === "th" ? thText : enText;
  }

  function normalizeSymptoms(rawSymptoms) {
    if (!Array.isArray(rawSymptoms)) {
      return [];
    }
    var seen = {};
    var out = [];
    for (var i = 0; i < rawSymptoms.length; i++) {
      var code = typeof rawSymptoms[i] === "string" ? rawSymptoms[i].trim() : "";
      if (code && !seen[code]) {
        seen[code] = true;
        out.push(code);
      }
    }
    return out;
  }

  function checkSafetyRules(report, options) {
    var lang = resolveLang(options);
    var src = report && typeof report === "object" ? report : {};

    var patientId = isNonEmptyString(src.patient_id) ? src.patient_id.trim() : null;
    var reportId = isNonEmptyString(src.symptom_report_id) ? src.symptom_report_id.trim() : null;
    var phase = isNonEmptyString(src.treatment_phase) ? src.treatment_phase.trim() : "";
    var symptoms = normalizeSymptoms(src.symptoms);
    var onset = isNonEmptyString(src.symptom_onset) ? src.symptom_onset.trim() : "";
    var severity = isNonEmptyString(src.symptom_severity) ? src.symptom_severity.trim() : "";
    var additionalDetails = isNonEmptyString(src.additional_details) ? src.additional_details.trim() : "";
    var followUpAnswers = Array.isArray(src.follow_up_answers) ? src.follow_up_answers : [];

    var missingItems = [];
    if (!VALID_PHASES[phase]) {
      missingItems.push(
        tMsg(
          lang,
          "ไม่พบข้อมูลระยะการรักษาที่รองรับ (ต้องเป็น 2HRZE หรือ 4HR)",
          "Missing or unsupported treatment_phase (expected 2HRZE or 4HR)."
        )
      );
    }
    if (symptoms.length === 0) {
      missingItems.push(
        tMsg(lang, "ไม่พบรายการอาการที่ผู้ป่วยรายงาน", "No reported symptoms provided.")
      );
    }
    if (!onset) {
      missingItems.push(
        tMsg(lang, "ไม่พบข้อมูลระยะเวลาที่เริ่มมีอาการ (symptom_onset)", "Missing symptom_onset.")
      );
    }
    if (!severity) {
      missingItems.push(
        tMsg(lang, "ไม่พบข้อมูลระดับความรุนแรงของอาการ (symptom_severity)", "Missing symptom_severity.")
      );
    }

    var onlyOther = symptoms.length === 1 && symptoms[0] === "other";
    var hasOtherWithoutDetails = symptoms.indexOf("other") >= 0 && !additionalDetails;

    if (hasOtherWithoutDetails) {
      missingItems.push(
        tMsg(
          lang,
          "ผู้ป่วยเลือก 'อาการอื่นๆ' แต่ไม่ได้ระบุรายละเอียดเพิ่มเติม",
          "Symptom 'other' was selected without additional_details."
        )
      );
    } else if (onlyOther) {
      missingItems.push(
        tMsg(
          lang,
          "อาการที่รายงานมีเฉพาะ 'อาการอื่นๆ' แบบข้อความอิสระ ซึ่งต้องให้บุคลากรทางการแพทย์ประเมินโดยตรง",
          "Only free-text 'other' symptom was reported; deterministic rule matching requires clinician review."
        )
      );
    }

    if (missingItems.length > 0) {
      return {
        patient_id: patientId,
        symptom_report_id: reportId,
        treatment_phase: phase || null,
        symptoms: symptoms,
        safety_check_status: "insufficient_information",
        matched_rule_id: null,
        matched_rules: [],
        safety_check_reason: tMsg(
          lang,
          "ข้อมูลไม่เพียงพอสำหรับการประเมินตามเกณฑ์ความปลอดภัยอัตโนมัติ ต้องส่งต่อให้บุคลากรทางการแพทย์ทบทวน",
          "Insufficient or unmapped information for deterministic safety rule evaluation; healthcare professional review is required."
        ),
        items_requiring_review: missingItems,
        healthcare_professional_review_required: true
      };
    }

    var matchedRules = [];
    for (var r = 0; r < APPROVED_SAFETY_RULES.length; r++) {
      var rule = APPROVED_SAFETY_RULES[r];
      if (
        symptoms.indexOf(rule.symptom_code) >= 0 &&
        rule.applicable_phases.indexOf(phase) >= 0
      ) {
        matchedRules.push(rule);
      }
    }

    matchedRules.sort(function (a, b) {
      return a.priority - b.priority;
    });

    var itemsRequiringReview = [];
    if (severity === "severe") {
      itemsRequiringReview.push(
        tMsg(
          lang,
          "ผู้ป่วยประเมินความรุนแรงของอาการในระดับ 'รุนแรง' — ควรประเมินอาการทางคลินิกโดยเร็ว",
          "Patient reported 'severe' symptom_severity — prioritize prompt clinical evaluation."
        )
      );
    }
    if (symptoms.length > 1 && followUpAnswers.length === 0) {
      itemsRequiringReview.push(
        tMsg(
          lang,
          "มีการรายงานหลายอาการพร้อมกัน แต่ยังไม่มีคำตอบติดตามแยกวันเริ่มอาการและความรุนแรงของแต่ละอาการ",
          "Multiple symptoms reported with a single shared onset/severity; clarify per-symptom timeline during review."
        )
      );
    }
    if (symptoms.indexOf("other") >= 0) {
      itemsRequiringReview.push(
        tMsg(
          lang,
          "มีรายการ 'อาการอื่นๆ' ที่ผู้ป่วยระบุเพิ่มเติม: " + additionalDetails,
          "Additional free-text 'other' symptom reported: " + additionalDetails
        )
      );
    }
    if (phase === "4HR" && symptoms.indexOf("vision_changes") >= 0) {
      itemsRequiringReview.push(
        tMsg(
          lang,
          "รายงานอาการมองเห็นเปลี่ยนแปลงในระยะ 4HR — ควรทบทวนประวัติการใช้ยา Ethambutol และประเมินสายตา",
          "Vision changes reported during 4HR continuation phase — verify ethambutol exposure history and assess vision."
        )
      );
    }
    if (phase === "4HR" && symptoms.indexOf("joint_pain") >= 0) {
      itemsRequiringReview.push(
        tMsg(
          lang,
          "รายงานอาการปวดข้อในระยะ 4HR (ซึ่งตามเกณฑ์ปกติไม่มียา Pyrazinamide) — ควรทบทวนรายการยาและสาเหตุร่วม",
          "Joint pain reported during 4HR phase (outside standard Z-containing 2HRZE phase) — review current regimen and differential causes."
        )
      );
    }

    if (matchedRules.length > 0) {
      var primaryRule = matchedRules[0];
      for (var m = 0; m < matchedRules.length; m++) {
        var mr = matchedRules[m];
        itemsRequiringReview.push(
          mr.rule_id +
            " (" +
            mr.suspected_drugs.join(", ") +
            "): " +
            (lang === "th" ? mr.reason_th : mr.reason_en)
        );
      }

      return {
        patient_id: patientId,
        symptom_report_id: reportId,
        treatment_phase: phase,
        symptoms: symptoms,
        safety_check_status: "matched_rule",
        matched_rule_id: primaryRule.rule_id,
        matched_rules: matchedRules,
        safety_check_reason: lang === "th" ? primaryRule.reason_th : primaryRule.reason_en,
        items_requiring_review: itemsRequiringReview,
        healthcare_professional_review_required: true
      };
    }

    itemsRequiringReview.push(
      tMsg(
        lang,
        "ไม่พบเกณฑ์เตือนเฉพาะสำหรับอาการที่รายงาน แต่การไม่เข้าเกณฑ์ไม่ได้ยืนยันว่าปลอดภัย ต้องให้บุคลากรทางการแพทย์ประเมินอาการผู้ป่วย",
        "No pre-approved safety rule matched the reported symptom(s). Note: no_matched_rule does not confirm clinical safety; healthcare professional review is required."
      )
    );

    return {
      patient_id: patientId,
      symptom_report_id: reportId,
      treatment_phase: phase,
      symptoms: symptoms,
      safety_check_status: "no_matched_rule",
      matched_rule_id: null,
      matched_rules: [],
      safety_check_reason: tMsg(
        lang,
        "ไม่พบเกณฑ์ความปลอดภัยที่ผ่านการทบทวนที่ตรงกับอาการและระยะการรักษานี้ (ไม่ถือเป็นการยืนยันว่าปลอดภัย ต้องรอการทบทวนจากบุคลากรทางการแพทย์)",
        "No pre-approved safety rule matched for this symptom and treatment phase (does not establish safety; healthcare professional review remains required)."
      ),
      items_requiring_review: itemsRequiringReview,
      healthcare_professional_review_required: true
    };
  }

  globalScope.TB_SAFETY_RULES = APPROVED_SAFETY_RULES;
  globalScope.check_safety_rules = checkSafetyRules;
})(typeof window !== "undefined" ? window : globalThis);
