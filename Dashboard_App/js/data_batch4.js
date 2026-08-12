// Electrical Engineering Courseware Dataset - Batch 4
// Subjects Included: EE3021, EE3031, EE3041 (36 Lectures Each)
// Generated for NIT AP R24 Master Curriculum Dashboard

window.EEE_DATA_BATCH4 = {
  "EE3021": [
    {
      "id": "EE3021_L01",
      "lectureNum": 1,
      "unit": 1,
      "title": "Philosophy & Essential Qualities of Protective Relaying",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to philosophy & essential qualities of protective relaying, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for philosophy & essential qualities of protective relaying.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on philosophy & essential qualities of protective relaying calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing philosophy & essential qualities of protective relaying in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Philosophy & Essential Qualities of Protective Relaying: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of philosophy & essential qualities of protective relaying.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L02",
      "lectureNum": 2,
      "unit": 1,
      "title": "Zones of Protection, Primary vs. Backup Protection & Overlapping Schemes",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to zones of protection, primary vs. backup protection & overlapping schemes, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for zones of protection, primary vs. backup protection & overlapping schemes.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on zones of protection, primary vs. backup protection & overlapping schemes calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing zones of protection, primary vs. backup protection & overlapping schemes in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Zones of Protection, Primary vs. Backup Protection & Overlapping Schemes: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of zones of protection, primary vs. backup protection & overlapping schemes.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L03",
      "lectureNum": 3,
      "unit": 1,
      "title": "Current Transformers (CT) - Equivalent Circuit, Magnetizing Branch & Saturation",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to current transformers (ct) - equivalent circuit, magnetizing branch & saturation, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for current transformers (ct) - equivalent circuit, magnetizing branch & saturation.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on current transformers (ct) - equivalent circuit, magnetizing branch & saturation calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing current transformers (ct) - equivalent circuit, magnetizing branch & saturation in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Current Transformers (CT) - Equivalent Circuit, Magnetizing Branch & Saturation: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of current transformers (ct) - equivalent circuit, magnetizing branch & saturation.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L04",
      "lectureNum": 4,
      "unit": 1,
      "title": "Voltage Transformers (PT/CVT) - Construction, Transient Response & Errors",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to voltage transformers (pt/cvt) - construction, transient response & errors, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for voltage transformers (pt/cvt) - construction, transient response & errors.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on voltage transformers (pt/cvt) - construction, transient response & errors calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing voltage transformers (pt/cvt) - construction, transient response & errors in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Voltage Transformers (PT/CVT) - Construction, Transient Response & Errors: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of voltage transformers (pt/cvt) - construction, transient response & errors.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L05",
      "lectureNum": 5,
      "unit": 1,
      "title": "Circuit Interruption Phenomena & Physics of Electric Arc",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to circuit interruption phenomena & physics of electric arc, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for circuit interruption phenomena & physics of electric arc.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on circuit interruption phenomena & physics of electric arc calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing circuit interruption phenomena & physics of electric arc in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Circuit Interruption Phenomena & Physics of Electric Arc: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of circuit interruption phenomena & physics of electric arc.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L06",
      "lectureNum": 6,
      "unit": 1,
      "title": "Arc Extinction Theories (Cassie & Mayr Models) & Restriking Voltage Dynamics",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to arc extinction theories (cassie & mayr models) & restriking voltage dynamics, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for arc extinction theories (cassie & mayr models) & restriking voltage dynamics.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on arc extinction theories (cassie & mayr models) & restriking voltage dynamics calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing arc extinction theories (cassie & mayr models) & restriking voltage dynamics in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Arc Extinction Theories (Cassie & Mayr Models) & Restriking Voltage Dynamics: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of arc extinction theories (cassie & mayr models) & restriking voltage dynamics.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L07",
      "lectureNum": 7,
      "unit": 1,
      "title": "RRRV (Rate of Rise of Restriking Voltage) & Resistance Switching",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to rrrv (rate of rise of restriking voltage) & resistance switching, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for rrrv (rate of rise of restriking voltage) & resistance switching.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on rrrv (rate of rise of restriking voltage) & resistance switching calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing rrrv (rate of rise of restriking voltage) & resistance switching in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for RRRV (Rate of Rise of Restriking Voltage) & Resistance Switching: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of rrrv (rate of rise of restriking voltage) & resistance switching.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L08",
      "lectureNum": 8,
      "unit": 2,
      "title": "Circuit Breaker Technologies: Air-Blast, SF6, and Vacuum Breakers",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to circuit breaker technologies: air-blast, sf6, and vacuum breakers, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for circuit breaker technologies: air-blast, sf6, and vacuum breakers.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on circuit breaker technologies: air-blast, sf6, and vacuum breakers calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing circuit breaker technologies: air-blast, sf6, and vacuum breakers in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Circuit Breaker Technologies: Air-Blast, SF6, and Vacuum Breakers: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of circuit breaker technologies: air-blast, sf6, and vacuum breakers.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L09",
      "lectureNum": 9,
      "unit": 2,
      "title": "Electromagnetic Relays: Induction Disc & Cup Type Principles",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to electromagnetic relays: induction disc & cup type principles, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for electromagnetic relays: induction disc & cup type principles.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on electromagnetic relays: induction disc & cup type principles calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing electromagnetic relays: induction disc & cup type principles in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Electromagnetic Relays: Induction Disc & Cup Type Principles: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of electromagnetic relays: induction disc & cup type principles.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L10",
      "lectureNum": 10,
      "unit": 2,
      "title": "Overcurrent Relays - Instantaneous, DMT, and IDMT Characteristics",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to overcurrent relays - instantaneous, dmt, and idmt characteristics, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for overcurrent relays - instantaneous, dmt, and idmt characteristics.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on overcurrent relays - instantaneous, dmt, and idmt characteristics calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing overcurrent relays - instantaneous, dmt, and idmt characteristics in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Overcurrent Relays - Instantaneous, DMT, and IDMT Characteristics: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of overcurrent relays - instantaneous, dmt, and idmt characteristics.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L11",
      "lectureNum": 11,
      "unit": 2,
      "title": "Relay Co-ordination & Plug/Time Setting Multiplier (PSM/TSM) Calculations",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to relay co-ordination & plug/time setting multiplier (psm/tsm) calculations, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for relay co-ordination & plug/time setting multiplier (psm/tsm) calculations.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on relay co-ordination & plug/time setting multiplier (psm/tsm) calculations calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing relay co-ordination & plug/time setting multiplier (psm/tsm) calculations in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Relay Co-ordination & Plug/Time Setting Multiplier (PSM/TSM) Calculations: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of relay co-ordination & plug/time setting multiplier (psm/tsm) calculations.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L12",
      "lectureNum": 12,
      "unit": 2,
      "title": "Directional Overcurrent Relays & Maximum Torque Angle (MTA)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to directional overcurrent relays & maximum torque angle (mta), historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for directional overcurrent relays & maximum torque angle (mta).",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on directional overcurrent relays & maximum torque angle (mta) calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing directional overcurrent relays & maximum torque angle (mta) in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Directional Overcurrent Relays & Maximum Torque Angle (MTA): Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of directional overcurrent relays & maximum torque angle (mta).",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L13",
      "lectureNum": 13,
      "unit": 2,
      "title": "Differential Protection Principle & Operating/Restraining Characteristics",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to differential protection principle & operating/restraining characteristics, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for differential protection principle & operating/restraining characteristics.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on differential protection principle & operating/restraining characteristics calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing differential protection principle & operating/restraining characteristics in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Differential Protection Principle & Operating/Restraining Characteristics: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of differential protection principle & operating/restraining characteristics.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L14",
      "lectureNum": 14,
      "unit": 2,
      "title": "Percentage Differential Relays & Inrush Current Filtering",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to percentage differential relays & inrush current filtering, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for percentage differential relays & inrush current filtering.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on percentage differential relays & inrush current filtering calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing percentage differential relays & inrush current filtering in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Percentage Differential Relays & Inrush Current Filtering: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of percentage differential relays & inrush current filtering.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L15",
      "lectureNum": 15,
      "unit": 3,
      "title": "Distance Protection Fundamentals: Impedance Relay Characteristics on R-X Plane",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to distance protection fundamentals: impedance relay characteristics on r-x plane, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for distance protection fundamentals: impedance relay characteristics on r-x plane.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on distance protection fundamentals: impedance relay characteristics on r-x plane calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing distance protection fundamentals: impedance relay characteristics on r-x plane in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Distance Protection Fundamentals: Impedance Relay Characteristics on R-X Plane: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of distance protection fundamentals: impedance relay characteristics on r-x plane.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L16",
      "lectureNum": 16,
      "unit": 3,
      "title": "Reactance Relay Characteristics, Directional Features & Blind Spots",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to reactance relay characteristics, directional features & blind spots, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for reactance relay characteristics, directional features & blind spots.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on reactance relay characteristics, directional features & blind spots calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing reactance relay characteristics, directional features & blind spots in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Reactance Relay Characteristics, Directional Features & Blind Spots: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of reactance relay characteristics, directional features & blind spots.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L17",
      "lectureNum": 17,
      "unit": 3,
      "title": "Mho Relay & Quadrilateral Relay Characteristics for Transmission Line Protection",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to mho relay & quadrilateral relay characteristics for transmission line protection, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for mho relay & quadrilateral relay characteristics for transmission line protection.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on mho relay & quadrilateral relay characteristics for transmission line protection calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing mho relay & quadrilateral relay characteristics for transmission line protection in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Mho Relay & Quadrilateral Relay Characteristics for Transmission Line Protection: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of mho relay & quadrilateral relay characteristics for transmission line protection.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L18",
      "lectureNum": 18,
      "unit": 3,
      "title": "Three-Zone Distance Protection Scheme & Time-Stepped Coordination",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to three-zone distance protection scheme & time-stepped coordination, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for three-zone distance protection scheme & time-stepped coordination.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on three-zone distance protection scheme & time-stepped coordination calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing three-zone distance protection scheme & time-stepped coordination in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Three-Zone Distance Protection Scheme & Time-Stepped Coordination: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of three-zone distance protection scheme & time-stepped coordination.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L19",
      "lectureNum": 19,
      "unit": 3,
      "title": "Carrier-Aided Distance Protection & Carrier Acceleration/Blocking Schemes",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to carrier-aided distance protection & carrier acceleration/blocking schemes, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for carrier-aided distance protection & carrier acceleration/blocking schemes.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on carrier-aided distance protection & carrier acceleration/blocking schemes calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing carrier-aided distance protection & carrier acceleration/blocking schemes in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Carrier-Aided Distance Protection & Carrier Acceleration/Blocking Schemes: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of carrier-aided distance protection & carrier acceleration/blocking schemes.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L20",
      "lectureNum": 20,
      "unit": 3,
      "title": "Numerical/Digital Relay Architecture: Sampling, Anti-Aliasing & DSP Algorithms",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to numerical/digital relay architecture: sampling, anti-aliasing & dsp algorithms, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for numerical/digital relay architecture: sampling, anti-aliasing & dsp algorithms.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on numerical/digital relay architecture: sampling, anti-aliasing & dsp algorithms calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing numerical/digital relay architecture: sampling, anti-aliasing & dsp algorithms in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Numerical/Digital Relay Architecture: Sampling, Anti-Aliasing & DSP Algorithms: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of numerical/digital relay architecture: sampling, anti-aliasing & dsp algorithms.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L21",
      "lectureNum": 21,
      "unit": 3,
      "title": "Discrete Fourier Transform (DFT) & Phasor Estimation in Numerical Relays",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to discrete fourier transform (dft) & phasor estimation in numerical relays, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for discrete fourier transform (dft) & phasor estimation in numerical relays.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on discrete fourier transform (dft) & phasor estimation in numerical relays calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing discrete fourier transform (dft) & phasor estimation in numerical relays in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Discrete Fourier Transform (DFT) & Phasor Estimation in Numerical Relays: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of discrete fourier transform (dft) & phasor estimation in numerical relays.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L22",
      "lectureNum": 22,
      "unit": 4,
      "title": "Generator Stator Protection: Inter-turn, Phase-to-Phase & Stator Earth Faults",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to generator stator protection: inter-turn, phase-to-phase & stator earth faults, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for generator stator protection: inter-turn, phase-to-phase & stator earth faults.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on generator stator protection: inter-turn, phase-to-phase & stator earth faults calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing generator stator protection: inter-turn, phase-to-phase & stator earth faults in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Generator Stator Protection: Inter-turn, Phase-to-Phase & Stator Earth Faults: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of generator stator protection: inter-turn, phase-to-phase & stator earth faults.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L23",
      "lectureNum": 23,
      "unit": 4,
      "title": "Generator Rotor Protection: Loss of Field, Loss of Prime Mover & Unbalanced Loading",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to generator rotor protection: loss of field, loss of prime mover & unbalanced loading, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for generator rotor protection: loss of field, loss of prime mover & unbalanced loading.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on generator rotor protection: loss of field, loss of prime mover & unbalanced loading calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing generator rotor protection: loss of field, loss of prime mover & unbalanced loading in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Generator Rotor Protection: Loss of Field, Loss of Prime Mover & Unbalanced Loading: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of generator rotor protection: loss of field, loss of prime mover & unbalanced loading.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L24",
      "lectureNum": 24,
      "unit": 4,
      "title": "Transformer Protection: Magnetizing Inrush vs Fault Current Differentiation",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to transformer protection: magnetizing inrush vs fault current differentiation, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for transformer protection: magnetizing inrush vs fault current differentiation.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on transformer protection: magnetizing inrush vs fault current differentiation calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing transformer protection: magnetizing inrush vs fault current differentiation in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Transformer Protection: Magnetizing Inrush vs Fault Current Differentiation: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of transformer protection: magnetizing inrush vs fault current differentiation.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L25",
      "lectureNum": 25,
      "unit": 4,
      "title": "Transformer Protection: Harmonic Restraint Differential Relays & Buchholz Relay",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to transformer protection: harmonic restraint differential relays & buchholz relay, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for transformer protection: harmonic restraint differential relays & buchholz relay.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on transformer protection: harmonic restraint differential relays & buchholz relay calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing transformer protection: harmonic restraint differential relays & buchholz relay in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Transformer Protection: Harmonic Restraint Differential Relays & Buchholz Relay: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of transformer protection: harmonic restraint differential relays & buchholz relay.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L26",
      "lectureNum": 26,
      "unit": 4,
      "title": "Busbar Protection Schemes: High-Impedance & Low-Impedance Differential Schemes",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to busbar protection schemes: high-impedance & low-impedance differential schemes, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for busbar protection schemes: high-impedance & low-impedance differential schemes.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on busbar protection schemes: high-impedance & low-impedance differential schemes calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing busbar protection schemes: high-impedance & low-impedance differential schemes in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Busbar Protection Schemes: High-Impedance & Low-Impedance Differential Schemes: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of busbar protection schemes: high-impedance & low-impedance differential schemes.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L27",
      "lectureNum": 27,
      "unit": 4,
      "title": "Transmission Line Protection: Pilot Wire & Line Differential Schemes",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to transmission line protection: pilot wire & line differential schemes, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for transmission line protection: pilot wire & line differential schemes.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on transmission line protection: pilot wire & line differential schemes calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing transmission line protection: pilot wire & line differential schemes in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Transmission Line Protection: Pilot Wire & Line Differential Schemes: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of transmission line protection: pilot wire & line differential schemes.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L28",
      "lectureNum": 28,
      "unit": 4,
      "title": "Auto-reclosing & Transient Fault Clearance in EHV/UHV Networks",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to auto-reclosing & transient fault clearance in ehv/uhv networks, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for auto-reclosing & transient fault clearance in ehv/uhv networks.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on auto-reclosing & transient fault clearance in ehv/uhv networks calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing auto-reclosing & transient fault clearance in ehv/uhv networks in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Auto-reclosing & Transient Fault Clearance in EHV/UHV Networks: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of auto-reclosing & transient fault clearance in ehv/uhv networks.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L29",
      "lectureNum": 29,
      "unit": 5,
      "title": "Power System Control Overview: P-f and Q-V Control Loops Dynamics",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to power system control overview: p-f and q-v control loops dynamics, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for power system control overview: p-f and q-v control loops dynamics.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on power system control overview: p-f and q-v control loops dynamics calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing power system control overview: p-f and q-v control loops dynamics in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Power System Control Overview: P-f and Q-V Control Loops Dynamics: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of power system control overview: p-f and q-v control loops dynamics.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L30",
      "lectureNum": 30,
      "unit": 5,
      "title": "Automatic Generation Control (AGC): Speed Governing System Modeling",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to automatic generation control (agc): speed governing system modeling, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for automatic generation control (agc): speed governing system modeling.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on automatic generation control (agc): speed governing system modeling calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing automatic generation control (agc): speed governing system modeling in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Automatic Generation Control (AGC): Speed Governing System Modeling: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of automatic generation control (agc): speed governing system modeling.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L31",
      "lectureNum": 31,
      "unit": 5,
      "title": "Single-Area Load Frequency Control (LFC): Transfer Function & Dynamic Response",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to single-area load frequency control (lfc): transfer function & dynamic response, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for single-area load frequency control (lfc): transfer function & dynamic response.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on single-area load frequency control (lfc): transfer function & dynamic response calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing single-area load frequency control (lfc): transfer function & dynamic response in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Single-Area Load Frequency Control (LFC): Transfer Function & Dynamic Response: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of single-area load frequency control (lfc): transfer function & dynamic response.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L32",
      "lectureNum": 32,
      "unit": 5,
      "title": "Two-Area Load Frequency Control: Tie-Line Bias Control & Area Control Error (ACE)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to two-area load frequency control: tie-line bias control & area control error (ace), historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for two-area load frequency control: tie-line bias control & area control error (ace).",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on two-area load frequency control: tie-line bias control & area control error (ace) calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing two-area load frequency control: tie-line bias control & area control error (ace) in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Two-Area Load Frequency Control: Tie-Line Bias Control & Area Control Error (ACE): Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of two-area load frequency control: tie-line bias control & area control error (ace).",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L33",
      "lectureNum": 33,
      "unit": 5,
      "title": "Automatic Voltage Regulator (AVR): Generator Excitation Control System Modeling",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to automatic voltage regulator (avr): generator excitation control system modeling, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for automatic voltage regulator (avr): generator excitation control system modeling.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on automatic voltage regulator (avr): generator excitation control system modeling calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing automatic voltage regulator (avr): generator excitation control system modeling in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Automatic Voltage Regulator (AVR): Generator Excitation Control System Modeling: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of automatic voltage regulator (avr): generator excitation control system modeling.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L34",
      "lectureNum": 34,
      "unit": 5,
      "title": "Reactive Power & Voltage Control Methods: STATCOM, SVC, Capacitor Banks & TAP-Changing",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to reactive power & voltage control methods: statcom, svc, capacitor banks & tap-changing, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for reactive power & voltage control methods: statcom, svc, capacitor banks & tap-changing.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on reactive power & voltage control methods: statcom, svc, capacitor banks & tap-changing calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing reactive power & voltage control methods: statcom, svc, capacitor banks & tap-changing in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Reactive Power & Voltage Control Methods: STATCOM, SVC, Capacitor Banks & TAP-Changing: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of reactive power & voltage control methods: statcom, svc, capacitor banks & tap-changing.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L35",
      "lectureNum": 35,
      "unit": 5,
      "title": "Economic Dispatch: Formulation, Equal Incremental Cost Rule & Penalty Factors",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to economic dispatch: formulation, equal incremental cost rule & penalty factors, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for economic dispatch: formulation, equal incremental cost rule & penalty factors.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on economic dispatch: formulation, equal incremental cost rule & penalty factors calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing economic dispatch: formulation, equal incremental cost rule & penalty factors in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Economic Dispatch: Formulation, Equal Incremental Cost Rule & Penalty Factors: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of economic dispatch: formulation, equal incremental cost rule & penalty factors.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    },
    {
      "id": "EE3021_L36",
      "lectureNum": 36,
      "unit": 5,
      "title": "Unit Commitment, Hydro-Thermal Coordination & Smart Grid Protection Trends",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to unit commitment, hydro-thermal coordination & smart grid protection trends, historical context, key parameters, and practical scope in power system protection.",
        "theory": "10-30m: Rigorous analytical derivation of protective equations, physical operating principles, phasor analysis, and circuit diagrams for unit commitment, hydro-thermal coordination & smart grid protection trends.",
        "numerical": "30-40m: Comprehensive step-by-step solved engineering problem on unit commitment, hydro-thermal coordination & smart grid protection trends calculating relay operating times, pickup thresholds, or system response.",
        "interactiveSim": "40-50m: Dynamic simulation demonstration using protection visualizer tool, relay curve plotting, breaker trip waveform analysis, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Fundamental operational principles governing unit commitment, hydro-thermal coordination & smart grid protection trends in high voltage substations.",
          "Selectivity, sensitivity, and speed requirements for reliable power system isolation.",
          "Interaction between CT/PT sensing secondary signals and relay actuation mechanisms.",
          "Standards and engineering guidelines according to IEEE C37 and IEC 60255 norms."
        ],
        "equations": [
          "I_{pickup} = \\text{Plug Setting (PS)} \\times I_{CT,secondary}",
          "PSM = \\frac{I_{fault,secondary}}{I_{pickup}} = \\frac{I_{fault,primary}}{\\text{CT Ratio} \\times I_{pickup}}",
          "t_{operating} = \\frac{0.14 \\times TSM}{(PSM)^{0.02} - 1} \\quad (\\text{Standard Inverse IDMT Characteristic})",
          "e_{restriking}(t) = V_m \\left( 1 - \\cos(\\omega_n t) \\right), \\quad \\omega_n = \\frac{1}{\\sqrt{L C}}"
        ],
        "detailedDerivations": "Deep mathematical analysis for Unit Commitment, Hydro-Thermal Coordination & Smart Grid Protection Trends: Beginning with the governing differential equations of the fault current and arc dynamics, we derive the restriking voltage expression e_r(t) = V_m(1 - cos(w_n t)) where natural frequency w_n = 1/sqrt(LC). The maximum rate of rise of restriking voltage (RRRV) occurs when sin(w_n t) = 1, giving RRRV_max = V_m * w_n = V_m / sqrt(LC). For relay operation, the torque equation T = k1 * I1^2 - k2 * I2^2 - K_restraint balances operating force against restraining spring force, establishing the exact threshold for pickup discrimination.",
        "solvedNumericals": [
          {
            "problem": "A 3-phase 11kV, 50Hz transmission line feeder is protected by an IDMT overcurrent relay having a Plug Setting of 125% and Time Setting Multiplier (TSM) of 0.6. The CT ratio is 400/5 A. A 3-phase fault occurs at the load terminal producing a short-circuit fault current of 4000 A. Calculate: (a) Pick-up current, (b) Plug Setting Multiplier (PSM), and (c) Relay operating time (Given standard inverse curve: t = 0.14 / (PSM^0.02 - 1) for TSM = 1.0).",
            "solution": "Step 1: Calculate relay pickup current:\nI_pickup = CT Secondary Rating (5A) * Plug Setting (1.25) = 6.25 A.\n\nStep 2: Calculate fault current referred to CT secondary side:\nI_fault_sec = I_fault_prim / CT_ratio = 4000 A / (400 / 5) = 4000 / 80 = 50 A.\n\nStep 3: Calculate Plug Setting Multiplier (PSM):\nPSM = I_fault_sec / I_pickup = 50 A / 6.25 A = 8.0.\n\nStep 4: Calculate operating time for TSM = 1.0:\nt_base = 0.14 / (8.0^0.02 - 1) = 0.14 / (1.0426 - 1) = 0.14 / 0.0426 = 3.286 seconds.\n\nStep 5: Calculate actual operating time for TSM = 0.6:\nt_actual = t_base * TSM = 3.286 s * 0.6 = 1.972 seconds.\n\nConclusion: The relay closes its contacts and sends a trip signal to the circuit breaker in 1.972 seconds."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master theoretical principles and mathematical models of unit commitment, hydro-thermal coordination & smart grid protection trends.",
          "Formulate relay settings, calculate fault currents, and design backup protection coordination.",
          "Analyze real-world oscilloscope waveforms and breaker interruption oscillograms."
        ],
        "whiteboardPlan": [
          "0-10m: Draw single-line diagram (SLD) of substation layout highlighting CT/PT and breaker locations.",
          "10-30m: Write fundamental equations on whiteboard; derive PSM, TSM, and restriking voltage equations step-by-step.",
          "30-40m: Solve the numerical problem interactively, asking students to compute PSM and time multiplier values.",
          "40-50m: Launch Interactive Protection Relay Simulator and demonstrate trip delay vs PSM parameter variations."
        ],
        "misconceptions": [
          "Students often confuse CT ratio with relay plug setting, leading to errors in secondary fault current conversion.",
          "Assuming circuit breakers interrupt fault current instantly at peak voltage rather than at natural zero current crossings."
        ],
        "textbookReferences": [
          "Badri Ram & D.N. Vishwakarma, 'Power System Protection and Switchgear', McGraw-Hill Education.",
          "C.L. Wadhwa, 'Electrical Power Systems', New Age International Publishers.",
          "Y.G. Paithankar & S.R. Bhide, 'Fundamentals of Power System Protection', PHI Learning."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Overlapping Zones of protection are necessary across circuit breakers.",
            "answer": "Overlapping zones ensure that no portion of the power system remains unmonitored (no blind spots). If a fault occurs between the CT and the circuit breaker, both adjacent protection schemes detect the fault, guaranteeing that the faulted section is isolated."
          }
        ]
      }
    }
  ],
  "EE3031": [
    {
      "id": "EE3031_L01",
      "lectureNum": 1,
      "unit": 1,
      "title": "Microprocessor vs. Microcontroller Architecture & Design Trade-offs",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to microprocessor vs. microcontroller architecture & design trade-offs, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for microprocessor vs. microcontroller architecture & design trade-offs.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for microprocessor vs. microcontroller architecture & design trade-offs.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Microprocessor vs. Microcontroller Architecture & Design Trade-offs: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for microprocessor vs. microcontroller architecture & design trade-offs.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L02",
      "lectureNum": 2,
      "unit": 1,
      "title": "Von Neumann vs. Harvard Architecture & Multi-bus Fabrics",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to von neumann vs. harvard architecture & multi-bus fabrics, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for von neumann vs. harvard architecture & multi-bus fabrics.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for von neumann vs. harvard architecture & multi-bus fabrics.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Von Neumann vs. Harvard Architecture & Multi-bus Fabrics: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for von neumann vs. harvard architecture & multi-bus fabrics.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L03",
      "lectureNum": 3,
      "unit": 1,
      "title": "Embedded System Design Metrics: NRE Cost, Unit Cost & Power Dissipation",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to embedded system design metrics: nre cost, unit cost & power dissipation, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for embedded system design metrics: nre cost, unit cost & power dissipation.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for embedded system design metrics: nre cost, unit cost & power dissipation.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Embedded System Design Metrics: NRE Cost, Unit Cost & Power Dissipation: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for embedded system design metrics: nre cost, unit cost & power dissipation.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L04",
      "lectureNum": 4,
      "unit": 1,
      "title": "Software Lifecycle Models: Waterfall, V-Model & Spiral Model in Embedded Systems",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to software lifecycle models: waterfall, v-model & spiral model in embedded systems, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for software lifecycle models: waterfall, v-model & spiral model in embedded systems.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for software lifecycle models: waterfall, v-model & spiral model in embedded systems.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Software Lifecycle Models: Waterfall, V-Model & Spiral Model in Embedded Systems: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for software lifecycle models: waterfall, v-model & spiral model in embedded systems.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L05",
      "lectureNum": 5,
      "unit": 1,
      "title": "Hardware-Software Co-Design & System-on-Chip (SoC) Integration",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to hardware-software co-design & system-on-chip (soc) integration, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for hardware-software co-design & system-on-chip (soc) integration.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for hardware-software co-design & system-on-chip (soc) integration.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Hardware-Software Co-Design & System-on-Chip (SoC) Integration: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for hardware-software co-design & system-on-chip (soc) integration.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L06",
      "lectureNum": 6,
      "unit": 1,
      "title": "ARM Cortex-M Architecture Overview: Registers, Memory Map & Reset Sequence",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to arm cortex-m architecture overview: registers, memory map & reset sequence, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for arm cortex-m architecture overview: registers, memory map & reset sequence.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for arm cortex-m architecture overview: registers, memory map & reset sequence.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for ARM Cortex-M Architecture Overview: Registers, Memory Map & Reset Sequence: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for arm cortex-m architecture overview: registers, memory map & reset sequence.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L07",
      "lectureNum": 7,
      "unit": 1,
      "title": "ARM Cortex-M Instruction Set Architecture (ISA): Thumb-2 & Pipeline Stages",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to arm cortex-m instruction set architecture (isa): thumb-2 & pipeline stages, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for arm cortex-m instruction set architecture (isa): thumb-2 & pipeline stages.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for arm cortex-m instruction set architecture (isa): thumb-2 & pipeline stages.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for ARM Cortex-M Instruction Set Architecture (ISA): Thumb-2 & Pipeline Stages: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for arm cortex-m instruction set architecture (isa): thumb-2 & pipeline stages.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L08",
      "lectureNum": 8,
      "unit": 2,
      "title": "ARM Assembly Language Programming: Data Movement & Arithmetic Operations",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to arm assembly language programming: data movement & arithmetic operations, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for arm assembly language programming: data movement & arithmetic operations.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for arm assembly language programming: data movement & arithmetic operations.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for ARM Assembly Language Programming: Data Movement & Arithmetic Operations: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for arm assembly language programming: data movement & arithmetic operations.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L09",
      "lectureNum": 9,
      "unit": 2,
      "title": "C Programming for Microcontrollers: Bitwise Operations & Register Mapping",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to c programming for microcontrollers: bitwise operations & register mapping, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for c programming for microcontrollers: bitwise operations & register mapping.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for c programming for microcontrollers: bitwise operations & register mapping.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for C Programming for Microcontrollers: Bitwise Operations & Register Mapping: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for c programming for microcontrollers: bitwise operations & register mapping.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L10",
      "lectureNum": 10,
      "unit": 2,
      "title": "GPIO Configuration: Push-Pull, Open-Drain, Pull-Up/Pull-Down & Alternate Functions",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to gpio configuration: push-pull, open-drain, pull-up/pull-down & alternate functions, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for gpio configuration: push-pull, open-drain, pull-up/pull-down & alternate functions.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for gpio configuration: push-pull, open-drain, pull-up/pull-down & alternate functions.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for GPIO Configuration: Push-Pull, Open-Drain, Pull-Up/Pull-Down & Alternate Functions: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for gpio configuration: push-pull, open-drain, pull-up/pull-down & alternate functions.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L11",
      "lectureNum": 11,
      "unit": 2,
      "title": "Memory Management: Flash Memory, SRAM, Stack & Heap Allocation",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to memory management: flash memory, sram, stack & heap allocation, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for memory management: flash memory, sram, stack & heap allocation.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for memory management: flash memory, sram, stack & heap allocation.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Memory Management: Flash Memory, SRAM, Stack & Heap Allocation: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for memory management: flash memory, sram, stack & heap allocation.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L12",
      "lectureNum": 12,
      "unit": 2,
      "title": "Embedded C Memory Modifiers: volatile, const, static, and inline Keywords",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to embedded c memory modifiers: volatile, const, static, and inline keywords, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for embedded c memory modifiers: volatile, const, static, and inline keywords.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for embedded c memory modifiers: volatile, const, static, and inline keywords.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Embedded C Memory Modifiers: volatile, const, static, and inline Keywords: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for embedded c memory modifiers: volatile, const, static, and inline keywords.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L13",
      "lectureNum": 13,
      "unit": 2,
      "title": "Linker Scripts, Memory Map Files & Executable Image Generation (.elf, .hex, .bin)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to linker scripts, memory map files & executable image generation (.elf, .hex, .bin), embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for linker scripts, memory map files & executable image generation (.elf, .hex, .bin).",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for linker scripts, memory map files & executable image generation (.elf, .hex, .bin).",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Linker Scripts, Memory Map Files & Executable Image Generation (.elf, .hex, .bin): In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for linker scripts, memory map files & executable image generation (.elf, .hex, .bin).",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L14",
      "lectureNum": 14,
      "unit": 2,
      "title": "Software Optimization & Code Size vs Performance Trade-offs",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to software optimization & code size vs performance trade-offs, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for software optimization & code size vs performance trade-offs.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for software optimization & code size vs performance trade-offs.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Software Optimization & Code Size vs Performance Trade-offs: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for software optimization & code size vs performance trade-offs.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L15",
      "lectureNum": 15,
      "unit": 3,
      "title": "Interrupt Concepts: Polling vs. Interrupts, Vector Tables & Interrupt Latency",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to interrupt concepts: polling vs. interrupts, vector tables & interrupt latency, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for interrupt concepts: polling vs. interrupts, vector tables & interrupt latency.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for interrupt concepts: polling vs. interrupts, vector tables & interrupt latency.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Interrupt Concepts: Polling vs. Interrupts, Vector Tables & Interrupt Latency: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for interrupt concepts: polling vs. interrupts, vector tables & interrupt latency.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L16",
      "lectureNum": 16,
      "unit": 3,
      "title": "Nested Vectored Interrupt Controller (NVIC): Priorities, Tail-Chaining & Pending Bits",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to nested vectored interrupt controller (nvic): priorities, tail-chaining & pending bits, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for nested vectored interrupt controller (nvic): priorities, tail-chaining & pending bits.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for nested vectored interrupt controller (nvic): priorities, tail-chaining & pending bits.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Nested Vectored Interrupt Controller (NVIC): Priorities, Tail-Chaining & Pending Bits: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for nested vectored interrupt controller (nvic): priorities, tail-chaining & pending bits.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L17",
      "lectureNum": 17,
      "unit": 3,
      "title": "Timer Peripherals: Counter/Timer Architecture, Prescalers & Auto-Reload Registers",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to timer peripherals: counter/timer architecture, prescalers & auto-reload registers, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for timer peripherals: counter/timer architecture, prescalers & auto-reload registers.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for timer peripherals: counter/timer architecture, prescalers & auto-reload registers.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Timer Peripherals: Counter/Timer Architecture, Prescalers & Auto-Reload Registers: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for timer peripherals: counter/timer architecture, prescalers & auto-reload registers.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L18",
      "lectureNum": 18,
      "unit": 3,
      "title": "Pulse Width Modulation (PWM): Generation, Duty Cycle Control & Motor Control Applications",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to pulse width modulation (pwm): generation, duty cycle control & motor control applications, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for pulse width modulation (pwm): generation, duty cycle control & motor control applications.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for pulse width modulation (pwm): generation, duty cycle control & motor control applications.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Pulse Width Modulation (PWM): Generation, Duty Cycle Control & Motor Control Applications: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for pulse width modulation (pwm): generation, duty cycle control & motor control applications.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L19",
      "lectureNum": 19,
      "unit": 3,
      "title": "Analog-to-Digital Converter (ADC): SAR ADC Architecture, Sampling Rate & Quantization Error",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to analog-to-digital converter (adc): sar adc architecture, sampling rate & quantization error, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for analog-to-digital converter (adc): sar adc architecture, sampling rate & quantization error.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for analog-to-digital converter (adc): sar adc architecture, sampling rate & quantization error.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Analog-to-Digital Converter (ADC): SAR ADC Architecture, Sampling Rate & Quantization Error: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for analog-to-digital converter (adc): sar adc architecture, sampling rate & quantization error.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L20",
      "lectureNum": 20,
      "unit": 3,
      "title": "ADC Interfacing: Single-ended vs Differential, DMA Transfers & Channel Scanning",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to adc interfacing: single-ended vs differential, dma transfers & channel scanning, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for adc interfacing: single-ended vs differential, dma transfers & channel scanning.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for adc interfacing: single-ended vs differential, dma transfers & channel scanning.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for ADC Interfacing: Single-ended vs Differential, DMA Transfers & Channel Scanning: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for adc interfacing: single-ended vs differential, dma transfers & channel scanning.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L21",
      "lectureNum": 21,
      "unit": 3,
      "title": "Digital-to-Analog Converter (DAC) & Sensor Signal Conditioning",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to digital-to-analog converter (dac) & sensor signal conditioning, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for digital-to-analog converter (dac) & sensor signal conditioning.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for digital-to-analog converter (dac) & sensor signal conditioning.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Digital-to-Analog Converter (DAC) & Sensor Signal Conditioning: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for digital-to-analog converter (dac) & sensor signal conditioning.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L22",
      "lectureNum": 22,
      "unit": 4,
      "title": "Serial Protocols Overview: Synchronous vs Asynchronous Communication",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to serial protocols overview: synchronous vs asynchronous communication, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for serial protocols overview: synchronous vs asynchronous communication.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for serial protocols overview: synchronous vs asynchronous communication.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Serial Protocols Overview: Synchronous vs Asynchronous Communication: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for serial protocols overview: synchronous vs asynchronous communication.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L23",
      "lectureNum": 23,
      "unit": 4,
      "title": "UART Protocol: Frame Format, Baud Rate Generation & Framing Error Handling",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to uart protocol: frame format, baud rate generation & framing error handling, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for uart protocol: frame format, baud rate generation & framing error handling.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for uart protocol: frame format, baud rate generation & framing error handling.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for UART Protocol: Frame Format, Baud Rate Generation & Framing Error Handling: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for uart protocol: frame format, baud rate generation & framing error handling.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L24",
      "lectureNum": 24,
      "unit": 4,
      "title": "SPI Protocol: Master-Slave Architecture, Clock Polarity (CPOL) & Phase (CPHA)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to spi protocol: master-slave architecture, clock polarity (cpol) & phase (cpha), embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for spi protocol: master-slave architecture, clock polarity (cpol) & phase (cpha).",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for spi protocol: master-slave architecture, clock polarity (cpol) & phase (cpha).",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for SPI Protocol: Master-Slave Architecture, Clock Polarity (CPOL) & Phase (CPHA): In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for spi protocol: master-slave architecture, clock polarity (cpol) & phase (cpha).",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L25",
      "lectureNum": 25,
      "unit": 4,
      "title": "I2C Protocol: Open-Drain Bus, Start/Stop Conditions, Addressing & ACK/NACK",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to i2c protocol: open-drain bus, start/stop conditions, addressing & ack/nack, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for i2c protocol: open-drain bus, start/stop conditions, addressing & ack/nack.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for i2c protocol: open-drain bus, start/stop conditions, addressing & ack/nack.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for I2C Protocol: Open-Drain Bus, Start/Stop Conditions, Addressing & ACK/NACK: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for i2c protocol: open-drain bus, start/stop conditions, addressing & ack/nack.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L26",
      "lectureNum": 26,
      "unit": 4,
      "title": "CAN (Controller Area Network) Bus: Frame Architecture & Arbitration Mechanics",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to can (controller area network) bus: frame architecture & arbitration mechanics, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for can (controller area network) bus: frame architecture & arbitration mechanics.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for can (controller area network) bus: frame architecture & arbitration mechanics.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for CAN (Controller Area Network) Bus: Frame Architecture & Arbitration Mechanics: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for can (controller area network) bus: frame architecture & arbitration mechanics.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L27",
      "lectureNum": 27,
      "unit": 4,
      "title": "Direct Memory Access (DMA): Memory-to-Peripheral & Peripheral-to-Memory Transfers",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to direct memory access (dma): memory-to-peripheral & peripheral-to-memory transfers, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for direct memory access (dma): memory-to-peripheral & peripheral-to-memory transfers.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for direct memory access (dma): memory-to-peripheral & peripheral-to-memory transfers.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Direct Memory Access (DMA): Memory-to-Peripheral & Peripheral-to-Memory Transfers: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for direct memory access (dma): memory-to-peripheral & peripheral-to-memory transfers.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L28",
      "lectureNum": 28,
      "unit": 4,
      "title": "Hardware Debugging Interfaces: JTAG & SWD (Serial Wire Debug) Protocols",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to hardware debugging interfaces: jtag & swd (serial wire debug) protocols, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for hardware debugging interfaces: jtag & swd (serial wire debug) protocols.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for hardware debugging interfaces: jtag & swd (serial wire debug) protocols.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Hardware Debugging Interfaces: JTAG & SWD (Serial Wire Debug) Protocols: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for hardware debugging interfaces: jtag & swd (serial wire debug) protocols.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L29",
      "lectureNum": 29,
      "unit": 5,
      "title": "Real-Time Concepts: Hard vs Soft Real-Time Systems & Task States",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to real-time concepts: hard vs soft real-time systems & task states, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for real-time concepts: hard vs soft real-time systems & task states.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for real-time concepts: hard vs soft real-time systems & task states.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Real-Time Concepts: Hard vs Soft Real-Time Systems & Task States: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for real-time concepts: hard vs soft real-time systems & task states.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L30",
      "lectureNum": 30,
      "unit": 5,
      "title": "RTOS Architecture: Monolithic vs Microkernel & Task Control Blocks (TCB)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to rtos architecture: monolithic vs microkernel & task control blocks (tcb), embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for rtos architecture: monolithic vs microkernel & task control blocks (tcb).",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for rtos architecture: monolithic vs microkernel & task control blocks (tcb).",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for RTOS Architecture: Monolithic vs Microkernel & Task Control Blocks (TCB): In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for rtos architecture: monolithic vs microkernel & task control blocks (tcb).",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L31",
      "lectureNum": 31,
      "unit": 5,
      "title": "Task Scheduling Algorithms: Rate Monotonic (RMS) & Earliest Deadline First (EDF)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to task scheduling algorithms: rate monotonic (rms) & earliest deadline first (edf), embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for task scheduling algorithms: rate monotonic (rms) & earliest deadline first (edf).",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for task scheduling algorithms: rate monotonic (rms) & earliest deadline first (edf).",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Task Scheduling Algorithms: Rate Monotonic (RMS) & Earliest Deadline First (EDF): In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for task scheduling algorithms: rate monotonic (rms) & earliest deadline first (edf).",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L32",
      "lectureNum": 32,
      "unit": 5,
      "title": "Task Synchronization: Mutexes, Counting Semaphores & Priority Inversion Problem",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to task synchronization: mutexes, counting semaphores & priority inversion problem, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for task synchronization: mutexes, counting semaphores & priority inversion problem.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for task synchronization: mutexes, counting semaphores & priority inversion problem.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Task Synchronization: Mutexes, Counting Semaphores & Priority Inversion Problem: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for task synchronization: mutexes, counting semaphores & priority inversion problem.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L33",
      "lectureNum": 33,
      "unit": 5,
      "title": "Inter-Task Communication: Message Queues, Event Flags & Mailboxes",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to inter-task communication: message queues, event flags & mailboxes, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for inter-task communication: message queues, event flags & mailboxes.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for inter-task communication: message queues, event flags & mailboxes.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Inter-Task Communication: Message Queues, Event Flags & Mailboxes: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for inter-task communication: message queues, event flags & mailboxes.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L34",
      "lectureNum": 34,
      "unit": 5,
      "title": "Memory Management in RTOS: Fixed-Block Allocation vs Dynamic Heaps",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to memory management in rtos: fixed-block allocation vs dynamic heaps, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for memory management in rtos: fixed-block allocation vs dynamic heaps.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for memory management in rtos: fixed-block allocation vs dynamic heaps.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Memory Management in RTOS: Fixed-Block Allocation vs Dynamic Heaps: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for memory management in rtos: fixed-block allocation vs dynamic heaps.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L35",
      "lectureNum": 35,
      "unit": 5,
      "title": "Low Power Optimization Modes: Sleep, Stop, Standby & Clock Gating",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to low power optimization modes: sleep, stop, standby & clock gating, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for low power optimization modes: sleep, stop, standby & clock gating.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for low power optimization modes: sleep, stop, standby & clock gating.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Low Power Optimization Modes: Sleep, Stop, Standby & Clock Gating: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for low power optimization modes: sleep, stop, standby & clock gating.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    },
    {
      "id": "EE3031_L36",
      "lectureNum": 36,
      "unit": 5,
      "title": "Embedded Internet of Things (IoT) Node Case Study: Sensor-to-Cloud Interfacing",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to embedded internet of things (iot) node case study: sensor-to-cloud interfacing, embedded design constraints, architecture selection, and industrial use cases.",
        "theory": "10-30m: In-depth technical breakdown of hardware registers, assembly/C implementation, bus timing diagrams, and system state transitions for embedded internet of things (iot) node case study: sensor-to-cloud interfacing.",
        "numerical": "30-40m: Hands-on code computation, clock prescaler calculation, baud rate division, or timing budget analysis.",
        "interactiveSim": "40-50m: Embedded Studio workbench simulation, logic analyzer trace inspection, register memory viewer demo, and interactive Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Hardware architectural principles and register-level programming for embedded internet of things (iot) node case study: sensor-to-cloud interfacing.",
          "Memory-mapped I/O structure, interrupt vectoring, and real-time execution bounds.",
          "Trade-offs between power consumption, execution throughput, and deterministic latency.",
          "Embedded C safety standards (MISRA-C) and low-level peripheral configuration."
        ],
        "equations": [
          "f_{baud} = \\frac{f_{PCLK}}{16 \\times \\text{USARTDIV}}",
          "T_{interrupt\\_latency} = T_{stacking} + T_{fetch} + T_{context\\_switch}",
          "P_{dynamic} = \\alpha \\cdot C_L \\cdot V_{DD}^2 \\cdot f_{clk}",
          "U_{RMS} = \\sum_{i=1}^{n} \\frac{C_i}{T_i} \\le n \\left( 2^{1/n} - 1 \\right) \\quad (\\text{Liu & Layland RMS Bound})"
        ],
        "detailedDerivations": "Detailed architectural derivation for Embedded Internet of Things (IoT) Node Case Study: Sensor-to-Cloud Interfacing: In ARM Cortex-M microcontrollers, peripheral registers are mapped to specific 32-bit address spaces. Memory-mapped I/O accesses are performed via standard LDR/STR instructions over the AHB-Lite bus fabric. For baud rate calculation in USART peripherals with 16x oversampling: USARTDIV = f_PCLK / (16 * BaudRate). To achieve a target baud rate of 115200 bps with f_PCLK = 84 MHz: USARTDIV = 84,000,000 / (16 * 115200) = 45.5729. The mantissa is 45 (0x2D) and the fraction component is 0.5729 * 16 = 9.166 -> 9 (0x9), yielding a USART_BRR register value of 0x2D9.",
        "solvedNumericals": [
          {
            "problem": "An ARM Cortex-M4 microcontroller running at a core clock frequency f_CPU = 72 MHz needs to configure a 16-bit general-purpose timer (TIM2) to generate a precise 1 kHz periodic interrupt for periodic ADC sampling. Calculate the required Prescaler (PSC) and Auto-Reload Register (ARR) values assuming PSC + 1 = 72.",
            "solution": "Step 1: Timer clock frequency after Prescaler division:\nf_timer = f_CPU / (PSC + 1).\nGiven (PSC + 1) = 72, PSC = 71 (0x47).\nf_timer = 72 MHz / 72 = 1,000,000 Hz = 1 MHz.\n\nStep 2: Desired timer interrupt period T_target = 1 ms (frequency f_target = 1 kHz).\nTimer counter tick period t_tick = 1 / f_timer = 1 / 1 MHz = 1 microsecond.\n\nStep 3: Calculate Auto-Reload Value (ARR):\nTotal ticks required for 1 ms = T_target / t_tick = 1 ms / 1 us = 1000 ticks.\nSince timer counts from 0 to ARR: ARR = 1000 - 1 = 999 (0x03E7).\n\nStep 4: Verify timing:\nf_interrupt = f_CPU / [ (PSC + 1) * (ARR + 1) ] = 72,000,000 / [ 72 * 1000 ] = 1000 Hz = 1 kHz.\n\nConclusion: Load TIM2->PSC = 71 and TIM2->ARR = 999 to produce exact 1.000 ms periodic interrupts."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Master register-level memory mapping and peripheral programming for embedded internet of things (iot) node case study: sensor-to-cloud interfacing.",
          "Calculate hardware timing parameters, prescalers, baud rates, and RTOS task schedulability.",
          "Debug embedded systems using logic analyzers, JTAG/SWD, and memory viewer tools."
        ],
        "whiteboardPlan": [
          "0-10m: Diagram ARM Cortex-M bus matrix connecting CPU core, Flash, SRAM, and APB peripherals.",
          "10-30m: Write C register definitions and peripheral initialization function line-by-line on whiteboard.",
          "30-40m: Step through timer prescaler / baud rate numerical calculation on whiteboard.",
          "40-50m: Open Embedded Systems Studio, compile C code, run logic analyzer simulation, and verify waveform timings."
        ],
        "misconceptions": [
          "Confusing physical pin numbers on IC packages with GPIO port bit positions (e.g. Pin 45 vs PA5).",
          "Forgetting the 'volatile' keyword when declaring variables modified inside Interrupt Service Routines (ISRs)."
        ],
        "textbookReferences": [
          "Joseph Yiu, 'The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors', Newnes.",
          "Shibu K.V., 'Introduction to Embedded Systems', McGraw-Hill Education.",
          "Jonathan W. Valvano, 'Embedded Systems: Real-Time Interfacing to ARM Cortex-M Microcontrollers'."
        ],
        "assessmentQuestions": [
          {
            "question": "Why must variables shared between an ISR and main background loop be declared as 'volatile' in C?",
            "answer": "The 'volatile' qualifier prevents the C compiler from optimizing away memory reads by caching variable values in CPU registers. It forces the CPU to re-read the variable directly from SRAM every time it is accessed, ensuring visibility of ISR updates."
          }
        ]
      }
    }
  ],
  "EE3041": [
    {
      "id": "EE3041_L01",
      "lectureNum": 1,
      "unit": 1,
      "title": "Introduction to Electric Drives: Core Components, Topologies & Classification",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to introduction to electric drives: core components, topologies & classification, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for introduction to electric drives: core components, topologies & classification.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for introduction to electric drives: core components, topologies & classification.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Introduction to Electric Drives: Core Components, Topologies & Classification: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for introduction to electric drives: core components, topologies & classification.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L02",
      "lectureNum": 2,
      "unit": 1,
      "title": "Fundamental Torque Equation: Motor-Load Dynamics & Polar Moment of Inertia",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to fundamental torque equation: motor-load dynamics & polar moment of inertia, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for fundamental torque equation: motor-load dynamics & polar moment of inertia.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for fundamental torque equation: motor-load dynamics & polar moment of inertia.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Fundamental Torque Equation: Motor-Load Dynamics & Polar Moment of Inertia: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for fundamental torque equation: motor-load dynamics & polar moment of inertia.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L03",
      "lectureNum": 3,
      "unit": 1,
      "title": "Multi-Quadrant Operation of Drives: Four-Quadrant Speed-Torque Characteristics",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to multi-quadrant operation of drives: four-quadrant speed-torque characteristics, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for multi-quadrant operation of drives: four-quadrant speed-torque characteristics.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for multi-quadrant operation of drives: four-quadrant speed-torque characteristics.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Multi-Quadrant Operation of Drives: Four-Quadrant Speed-Torque Characteristics: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for multi-quadrant operation of drives: four-quadrant speed-torque characteristics.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L04",
      "lectureNum": 4,
      "unit": 1,
      "title": "Load Torque Characteristics: Constant, Fan/Pump, Hoist & Friction Torques",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to load torque characteristics: constant, fan/pump, hoist & friction torques, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for load torque characteristics: constant, fan/pump, hoist & friction torques.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for load torque characteristics: constant, fan/pump, hoist & friction torques.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Load Torque Characteristics: Constant, Fan/Pump, Hoist & Friction Torques: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for load torque characteristics: constant, fan/pump, hoist & friction torques.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L05",
      "lectureNum": 5,
      "unit": 1,
      "title": "Steady-State Stability of Motor-Load Combination: Slope Criteria (dT_L/dω > dT/dω)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to steady-state stability of motor-load combination: slope criteria (dt_l/dω > dt/dω), industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for steady-state stability of motor-load combination: slope criteria (dt_l/dω > dt/dω).",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for steady-state stability of motor-load combination: slope criteria (dt_l/dω > dt/dω).",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Steady-State Stability of Motor-Load Combination: Slope Criteria (dT_L/dω > dT/dω): Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for steady-state stability of motor-load combination: slope criteria (dt_l/dω > dt/dω).",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L06",
      "lectureNum": 6,
      "unit": 1,
      "title": "Equivalent Inertia and Friction Calculations referred to Motor Shaft",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to equivalent inertia and friction calculations referred to motor shaft, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for equivalent inertia and friction calculations referred to motor shaft.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for equivalent inertia and friction calculations referred to motor shaft.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Equivalent Inertia and Friction Calculations referred to Motor Shaft: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for equivalent inertia and friction calculations referred to motor shaft.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L07",
      "lectureNum": 7,
      "unit": 1,
      "title": "Thermal Rating & Duty Cycles: Continuous, Intermittent, and Periodic Duty Load Sizing",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to thermal rating & duty cycles: continuous, intermittent, and periodic duty load sizing, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for thermal rating & duty cycles: continuous, intermittent, and periodic duty load sizing.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for thermal rating & duty cycles: continuous, intermittent, and periodic duty load sizing.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Thermal Rating & Duty Cycles: Continuous, Intermittent, and Periodic Duty Load Sizing: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for thermal rating & duty cycles: continuous, intermittent, and periodic duty load sizing.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L08",
      "lectureNum": 8,
      "unit": 2,
      "title": "DC Motor Speed Control Principles: Armature Voltage Control & Field Flux Control",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to dc motor speed control principles: armature voltage control & field flux control, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for dc motor speed control principles: armature voltage control & field flux control.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for dc motor speed control principles: armature voltage control & field flux control.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for DC Motor Speed Control Principles: Armature Voltage Control & Field Flux Control: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for dc motor speed control principles: armature voltage control & field flux control.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L09",
      "lectureNum": 9,
      "unit": 2,
      "title": "Single-Phase Phase-Controlled Rectifier Fed DC Drives: Continuous & Discontinuous Conduction",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to single-phase phase-controlled rectifier fed dc drives: continuous & discontinuous conduction, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for single-phase phase-controlled rectifier fed dc drives: continuous & discontinuous conduction.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for single-phase phase-controlled rectifier fed dc drives: continuous & discontinuous conduction.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Single-Phase Phase-Controlled Rectifier Fed DC Drives: Continuous & Discontinuous Conduction: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for single-phase phase-controlled rectifier fed dc drives: continuous & discontinuous conduction.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L10",
      "lectureNum": 10,
      "unit": 2,
      "title": "Three-Phase Phase-Controlled Rectifier Fed DC Drives: Speed-Torque Characteristics",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to three-phase phase-controlled rectifier fed dc drives: speed-torque characteristics, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for three-phase phase-controlled rectifier fed dc drives: speed-torque characteristics.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for three-phase phase-controlled rectifier fed dc drives: speed-torque characteristics.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Three-Phase Phase-Controlled Rectifier Fed DC Drives: Speed-Torque Characteristics: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for three-phase phase-controlled rectifier fed dc drives: speed-torque characteristics.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L11",
      "lectureNum": 11,
      "unit": 2,
      "title": "Dual Converter Fed DC Drives: Four-Quadrant Operation & Reversible Drives",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to dual converter fed dc drives: four-quadrant operation & reversible drives, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for dual converter fed dc drives: four-quadrant operation & reversible drives.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for dual converter fed dc drives: four-quadrant operation & reversible drives.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Dual Converter Fed DC Drives: Four-Quadrant Operation & Reversible Drives: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for dual converter fed dc drives: four-quadrant operation & reversible drives.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L12",
      "lectureNum": 12,
      "unit": 2,
      "title": "Chopper-Fed DC Drives: Buck, Boost, and Four-Quadrant H-Bridge Converter Drives",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to chopper-fed dc drives: buck, boost, and four-quadrant h-bridge converter drives, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for chopper-fed dc drives: buck, boost, and four-quadrant h-bridge converter drives.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for chopper-fed dc drives: buck, boost, and four-quadrant h-bridge converter drives.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Chopper-Fed DC Drives: Buck, Boost, and Four-Quadrant H-Bridge Converter Drives: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for chopper-fed dc drives: buck, boost, and four-quadrant h-bridge converter drives.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L13",
      "lectureNum": 13,
      "unit": 2,
      "title": "Closed-Loop Speed & Current Control of DC Motor Drives: Inner Current Loop Design",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to closed-loop speed & current control of dc motor drives: inner current loop design, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for closed-loop speed & current control of dc motor drives: inner current loop design.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for closed-loop speed & current control of dc motor drives: inner current loop design.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Closed-Loop Speed & Current Control of DC Motor Drives: Inner Current Loop Design: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for closed-loop speed & current control of dc motor drives: inner current loop design.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L14",
      "lectureNum": 14,
      "unit": 2,
      "title": "Dynamic & Regenerative Braking of Separately Excited DC Motors",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to dynamic & regenerative braking of separately excited dc motors, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for dynamic & regenerative braking of separately excited dc motors.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for dynamic & regenerative braking of separately excited dc motors.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Dynamic & Regenerative Braking of Separately Excited DC Motors: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for dynamic & regenerative braking of separately excited dc motors.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L15",
      "lectureNum": 15,
      "unit": 3,
      "title": "Induction Motor Equivalent Circuit & Speed-Torque Characteristics Overview",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to induction motor equivalent circuit & speed-torque characteristics overview, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for induction motor equivalent circuit & speed-torque characteristics overview.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for induction motor equivalent circuit & speed-torque characteristics overview.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Induction Motor Equivalent Circuit & Speed-Torque Characteristics Overview: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for induction motor equivalent circuit & speed-torque characteristics overview.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L16",
      "lectureNum": 16,
      "unit": 3,
      "title": "Stator Voltage Control of Induction Motors: AC Voltage Controllers & Fan Drives",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to stator voltage control of induction motors: ac voltage controllers & fan drives, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for stator voltage control of induction motors: ac voltage controllers & fan drives.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for stator voltage control of induction motors: ac voltage controllers & fan drives.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Stator Voltage Control of Induction Motors: AC Voltage Controllers & Fan Drives: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for stator voltage control of induction motors: ac voltage controllers & fan drives.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L17",
      "lectureNum": 17,
      "unit": 3,
      "title": "Variable Frequency Control (V/f Control) Fundamentals & Airgap Flux Maintenance",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to variable frequency control (v/f control) fundamentals & airgap flux maintenance, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for variable frequency control (v/f control) fundamentals & airgap flux maintenance.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for variable frequency control (v/f control) fundamentals & airgap flux maintenance.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Variable Frequency Control (V/f Control) Fundamentals & Airgap Flux Maintenance: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for variable frequency control (v/f control) fundamentals & airgap flux maintenance.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L18",
      "lectureNum": 18,
      "unit": 3,
      "title": "Open-Loop V/f Control: Voltage Boost at Low Frequency & Slip Compensation",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to open-loop v/f control: voltage boost at low frequency & slip compensation, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for open-loop v/f control: voltage boost at low frequency & slip compensation.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for open-loop v/f control: voltage boost at low frequency & slip compensation.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Open-Loop V/f Control: Voltage Boost at Low Frequency & Slip Compensation: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for open-loop v/f control: voltage boost at low frequency & slip compensation.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L19",
      "lectureNum": 19,
      "unit": 3,
      "title": "Closed-Loop Speed Control of Inverter-Fed Induction Motor Drives",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to closed-loop speed control of inverter-fed induction motor drives, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for closed-loop speed control of inverter-fed induction motor drives.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for closed-loop speed control of inverter-fed induction motor drives.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Closed-Loop Speed Control of Inverter-Fed Induction Motor Drives: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for closed-loop speed control of inverter-fed induction motor drives.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L20",
      "lectureNum": 20,
      "unit": 3,
      "title": "Rotor Resistance Control of Wound Rotor Induction Motors: Chopper Control",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to rotor resistance control of wound rotor induction motors: chopper control, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for rotor resistance control of wound rotor induction motors: chopper control.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for rotor resistance control of wound rotor induction motors: chopper control.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Rotor Resistance Control of Wound Rotor Induction Motors: Chopper Control: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for rotor resistance control of wound rotor induction motors: chopper control.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L21",
      "lectureNum": 21,
      "unit": 3,
      "title": "Slip Energy Recovery Schemes: Static Kramer Drive & Static Scherbius Drive",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to slip energy recovery schemes: static kramer drive & static scherbius drive, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for slip energy recovery schemes: static kramer drive & static scherbius drive.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for slip energy recovery schemes: static kramer drive & static scherbius drive.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Slip Energy Recovery Schemes: Static Kramer Drive & Static Scherbius Drive: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for slip energy recovery schemes: static kramer drive & static scherbius drive.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L22",
      "lectureNum": 22,
      "unit": 4,
      "title": "Vector Control (Field Oriented Control - FOC) Concepts: d-q Axis Transformations (Clarke & Park)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to vector control (field oriented control - foc) concepts: d-q axis transformations (clarke & park), industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for vector control (field oriented control - foc) concepts: d-q axis transformations (clarke & park).",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for vector control (field oriented control - foc) concepts: d-q axis transformations (clarke & park).",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Vector Control (Field Oriented Control - FOC) Concepts: d-q Axis Transformations (Clarke & Park): Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for vector control (field oriented control - foc) concepts: d-q axis transformations (clarke & park).",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L23",
      "lectureNum": 23,
      "unit": 4,
      "title": "Direct Field Oriented Control (DFOC) vs Indirect Field Oriented Control (IFOC)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to direct field oriented control (dfoc) vs indirect field oriented control (ifoc), industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for direct field oriented control (dfoc) vs indirect field oriented control (ifoc).",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for direct field oriented control (dfoc) vs indirect field oriented control (ifoc).",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Direct Field Oriented Control (DFOC) vs Indirect Field Oriented Control (IFOC): Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for direct field oriented control (dfoc) vs indirect field oriented control (ifoc).",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L24",
      "lectureNum": 24,
      "unit": 4,
      "title": "Direct Torque Control (DTC) of Induction Motors: Torque and Flux Hysteresis Control",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to direct torque control (dtc) of induction motors: torque and flux hysteresis control, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for direct torque control (dtc) of induction motors: torque and flux hysteresis control.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for direct torque control (dtc) of induction motors: torque and flux hysteresis control.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Direct Torque Control (DTC) of Induction Motors: Torque and Flux Hysteresis Control: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for direct torque control (dtc) of induction motors: torque and flux hysteresis control.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L25",
      "lectureNum": 25,
      "unit": 4,
      "title": "Synchronous Motor Drives: Speed-Torque Characteristics & V-Curves",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to synchronous motor drives: speed-torque characteristics & v-curves, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for synchronous motor drives: speed-torque characteristics & v-curves.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for synchronous motor drives: speed-torque characteristics & v-curves.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Synchronous Motor Drives: Speed-Torque Characteristics & V-Curves: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for synchronous motor drives: speed-torque characteristics & v-curves.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L26",
      "lectureNum": 26,
      "unit": 4,
      "title": "V/f Control & Self-Controlled Synchronous Motor Drives (Load Commutated Inverter - LCI)",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to v/f control & self-controlled synchronous motor drives (load commutated inverter - lci), industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for v/f control & self-controlled synchronous motor drives (load commutated inverter - lci).",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for v/f control & self-controlled synchronous motor drives (load commutated inverter - lci).",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for V/f Control & Self-Controlled Synchronous Motor Drives (Load Commutated Inverter - LCI): Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for v/f control & self-controlled synchronous motor drives (load commutated inverter - lci).",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L27",
      "lectureNum": 27,
      "unit": 4,
      "title": "Permanent Magnet Synchronous Motor (PMSM) Drives: Surface vs Interior Magnet Topologies",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to permanent magnet synchronous motor (pmsm) drives: surface vs interior magnet topologies, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for permanent magnet synchronous motor (pmsm) drives: surface vs interior magnet topologies.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for permanent magnet synchronous motor (pmsm) drives: surface vs interior magnet topologies.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Permanent Magnet Synchronous Motor (PMSM) Drives: Surface vs Interior Magnet Topologies: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for permanent magnet synchronous motor (pmsm) drives: surface vs interior magnet topologies.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L28",
      "lectureNum": 28,
      "unit": 4,
      "title": "Brushless DC (BLDC) Motor Drives: Trapezoidal Back-EMF & Electronic Commutation",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to brushless dc (bldc) motor drives: trapezoidal back-emf & electronic commutation, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for brushless dc (bldc) motor drives: trapezoidal back-emf & electronic commutation.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for brushless dc (bldc) motor drives: trapezoidal back-emf & electronic commutation.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Brushless DC (BLDC) Motor Drives: Trapezoidal Back-EMF & Electronic Commutation: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for brushless dc (bldc) motor drives: trapezoidal back-emf & electronic commutation.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L29",
      "lectureNum": 29,
      "unit": 5,
      "title": "Switched Reluctance Motor (SRM) Drives: Operating Principle & Converter Topologies",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to switched reluctance motor (srm) drives: operating principle & converter topologies, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for switched reluctance motor (srm) drives: operating principle & converter topologies.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for switched reluctance motor (srm) drives: operating principle & converter topologies.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Switched Reluctance Motor (SRM) Drives: Operating Principle & Converter Topologies: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for switched reluctance motor (srm) drives: operating principle & converter topologies.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L30",
      "lectureNum": 30,
      "unit": 5,
      "title": "Stepper Motor Drives: Variable Reluctance, Permanent Magnet & Hybrid Stepper Motors",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to stepper motor drives: variable reluctance, permanent magnet & hybrid stepper motors, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for stepper motor drives: variable reluctance, permanent magnet & hybrid stepper motors.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for stepper motor drives: variable reluctance, permanent magnet & hybrid stepper motors.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Stepper Motor Drives: Variable Reluctance, Permanent Magnet & Hybrid Stepper Motors: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for stepper motor drives: variable reluctance, permanent magnet & hybrid stepper motors.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L31",
      "lectureNum": 31,
      "unit": 5,
      "title": "Solar Photovoltaic Powered Water Pumping Drives: MPPT Tracking Integration",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to solar photovoltaic powered water pumping drives: mppt tracking integration, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for solar photovoltaic powered water pumping drives: mppt tracking integration.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for solar photovoltaic powered water pumping drives: mppt tracking integration.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Solar Photovoltaic Powered Water Pumping Drives: MPPT Tracking Integration: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for solar photovoltaic powered water pumping drives: mppt tracking integration.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L32",
      "lectureNum": 32,
      "unit": 5,
      "title": "Electric Vehicle (EV) Powertrain Drives: Drive Cycles, Regenerative Braking & Energy Recovery",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to electric vehicle (ev) powertrain drives: drive cycles, regenerative braking & energy recovery, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for electric vehicle (ev) powertrain drives: drive cycles, regenerative braking & energy recovery.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for electric vehicle (ev) powertrain drives: drive cycles, regenerative braking & energy recovery.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Electric Vehicle (EV) Powertrain Drives: Drive Cycles, Regenerative Braking & Energy Recovery: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for electric vehicle (ev) powertrain drives: drive cycles, regenerative braking & energy recovery.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L33",
      "lectureNum": 33,
      "unit": 5,
      "title": "Industrial Drive Control Architecture: DSP/FPGA Control Platform & Sensor Interfacing",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to industrial drive control architecture: dsp/fpga control platform & sensor interfacing, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for industrial drive control architecture: dsp/fpga control platform & sensor interfacing.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for industrial drive control architecture: dsp/fpga control platform & sensor interfacing.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Industrial Drive Control Architecture: DSP/FPGA Control Platform & Sensor Interfacing: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for industrial drive control architecture: dsp/fpga control platform & sensor interfacing.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L34",
      "lectureNum": 34,
      "unit": 5,
      "title": "Drive Protection & Fault Diagnosis: Overcurrent, Overvoltage, Thermal & Phase Loss Protection",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to drive protection & fault diagnosis: overcurrent, overvoltage, thermal & phase loss protection, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for drive protection & fault diagnosis: overcurrent, overvoltage, thermal & phase loss protection.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for drive protection & fault diagnosis: overcurrent, overvoltage, thermal & phase loss protection.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Drive Protection & Fault Diagnosis: Overcurrent, Overvoltage, Thermal & Phase Loss Protection: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for drive protection & fault diagnosis: overcurrent, overvoltage, thermal & phase loss protection.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L35",
      "lectureNum": 35,
      "unit": 5,
      "title": "Energy Efficiency & Power Quality in Industrial Electric Drives: Harmonics & Active Filters",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to energy efficiency & power quality in industrial electric drives: harmonics & active filters, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for energy efficiency & power quality in industrial electric drives: harmonics & active filters.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for energy efficiency & power quality in industrial electric drives: harmonics & active filters.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Energy Efficiency & Power Quality in Industrial Electric Drives: Harmonics & Active Filters: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for energy efficiency & power quality in industrial electric drives: harmonics & active filters.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    },
    {
      "id": "EE3041_L36",
      "lectureNum": 36,
      "unit": 5,
      "title": "Industrial Drive Case Study: Rolling Mill, Elevator, and Textile Mill Drive Selection",
      "duration": "50 mins",
      "timeBreakdown": {
        "intro": "0-10m: Introduction to industrial drive case study: rolling mill, elevator, and textile mill drive selection, industrial motor drive requirements, power converter topologies, and motion control objectives.",
        "theory": "10-30m: Analytical modeling of torque-speed curves, converter firing angle equations, vector transformations, and steady-state/dynamic stability analysis for industrial drive case study: rolling mill, elevator, and textile mill drive selection.",
        "numerical": "30-40m: Solved design problem calculating motor torque, speed, firing angle alpha, inverter frequency, or braking resistor value.",
        "interactiveSim": "40-50m: Interactive Electric Drives Studio demo, dynamic torque response oscilloscope visualization, 4-quadrant speed profile tracking, and Q&A."
      },
      "studentNotes": {
        "keyConcepts": [
          "Electromechanical energy conversion dynamics and converter-motor control principles for industrial drive case study: rolling mill, elevator, and textile mill drive selection.",
          "Four-quadrant speed-torque characteristics, regenerative braking, and power flow direction.",
          "Field-oriented vector control (FOC) vs scalar V/f control for AC motors.",
          "Harmonic distortion, switching losses, and thermal limits in high-power industrial drives."
        ],
        "equations": [
          "T - T_L = J \\frac{d\\omega_m}{dt}",
          "V_a = \\frac{3\\sqrt{3} V_m}{\\pi} \\cos\\alpha = V_a0 \\cos\\alpha \\quad (\\text{3-Phase Fully Controlled Rectifier})",
          "E_b = K \\Phi \\omega_m, \\quad T_e = K \\Phi I_a",
          "T_e = 3 \\left(\\frac{p}{2}\\right) \\frac{L_m}{L_r} \\psi_r i_{qs} \\quad (\\text{Field Oriented Induction Motor Torque Equation})"
        ],
        "detailedDerivations": "Comprehensive mathematical analysis of electric drive dynamics for Industrial Drive Case Study: Rolling Mill, Elevator, and Textile Mill Drive Selection: Starting with Newton's second law for rotation: T - T_L = J * d(w_m)/dt. For steady-state operating point (w_m0, T_0), linearizing around small perturbations yields delta_T - delta_T_L = J * d(delta_w_m)/dt. Expressing changes in torque as functions of speed: (dT/dw_m - dT_L/dw_m) * delta_w_m = J * d(delta_w_m)/dt. The solution is delta_w_m(t) = delta_w_m(0) * exp(-t / tau), where time constant tau = J / (dT_L/dw_m - dT/dw_m). For stable operation, tau > 0, which yields the fundamental stability criterion: (dT_L / dw_m) > (dT / dw_m).",
        "solvedNumericals": [
          {
            "problem": "A 220 V, 1500 rpm, 50 A separately excited DC motor has an armature resistance R_a = 0.5 ohm. It is fed from a 3-phase fully-controlled 6-pulse bridge rectifier connected to a 400 V (line-to-line), 50 Hz AC supply. Motor field current is kept at rated value. Calculate the rectifier firing angle alpha required to operate the motor at rated torque at 1000 rpm under continuous conduction mode.",
            "solution": "Step 1: Calculate rated back-EMF E_b_rated at rated speed (1500 rpm):\nE_b_rated = V_a_rated - I_a_rated * R_a = 220 V - (50 A * 0.5 ohm) = 220 - 25 = 195 V.\n\nStep 2: Calculate speed K_e constant:\nK_e = E_b_rated / N_rated = 195 V / 1500 rpm = 0.13 V/rpm.\n\nStep 3: Calculate back-EMF E_b at target speed N = 1000 rpm:\nE_b = K_e * N = 0.13 V/rpm * 1000 rpm = 130 V.\n\nStep 4: Calculate required armature voltage V_a for rated torque (I_a = 50 A):\nV_a = E_b + I_a * R_a = 130 V + (50 A * 0.5 ohm) = 130 + 25 = 155 V.\n\nStep 5: Rectifier output voltage equation for 3-phase fully-controlled bridge:\nV_a = (3 * sqrt(2) * V_line / pi) * cos(alpha).\nV_line = 400 V.\nV_a0 = (3 * sqrt(2) * 400) / pi = 540.19 V.\n\nStep 6: Solve for firing angle alpha:\n155 V = 540.19 * cos(alpha) => cos(alpha) = 155 / 540.19 = 0.2869.\nalpha = arccos(0.2869) = 73.33 degrees.\n\nConclusion: Set rectifier firing angle alpha = 73.33° to drive motor at 1000 rpm under rated torque."
          }
        ]
      },
      "teacherGuide": {
        "objectives": [
          "Understand power electronic converter topologies used in variable speed drives for industrial drive case study: rolling mill, elevator, and textile mill drive selection.",
          "Formulate steady-state torque-speed relationships, converter firing angle equations, and braking power limits.",
          "Analyze vector control transformations (d-q axis) and sensorless speed estimation techniques."
        ],
        "whiteboardPlan": [
          "0-10m: Draw drive block diagram showing AC source, power modulator, motor, load, and feedback sensors.",
          "10-30m: Write motor differential equations on whiteboard; sketch torque-speed curves for various firing angles / frequencies.",
          "30-40m: Walk students through 3-phase converter fed DC/AC motor numerical calculation step-by-step.",
          "40-50m: Launch Electric Power Drives Studio, run 4-quadrant speed profile visualizer, and record transient torque recovery."
        ],
        "misconceptions": [
          "Assuming V/f ratio can be kept constant all the way down to 0 Hz without low-frequency stator resistance (IR) voltage drop compensation.",
          "Confusing field flux weakening region (constant power, decreasing torque) with constant torque region below base speed."
        ],
        "textbookReferences": [
          "G.K. Dubey, 'Fundamentals of Electrical Drives', Narosa Publishing House.",
          "Bimal K. Bose, 'Modern Power Electronics and AC Drives', Prentice Hall PTR.",
          "R. Krishnan, 'Electric Motor Drives: Modeling, Analysis, and Control', Prentice Hall."
        ],
        "assessmentQuestions": [
          {
            "question": "Explain why Voltage Boost (IR drop compensation) is required in V/f controlled induction motor drives at low operating frequencies.",
            "answer": "At low frequencies, the stator capacitive/inductive reactance drops, making the stator winding resistance R1 dominant. The stator voltage drop (I*R1) consumes a large fraction of applied voltage, reducing airgap flux and severely diminishing starting torque unless additional voltage boost is applied."
          }
        ]
      }
    }
  ]
};
