/* Master EEE Course Dataset - Batch 3 (EE2051, EE2061, EE2071, EE3011) */
window.EEE_DATA_BATCH3 = {
  "EE2051": [
    {
      "id": "EE2051_L01",
      "lectureNum": 1,
      "unit": "Module 1: 3-Phase Induction Motors",
      "title": "Introduction to AC Rotating Machines & Constructional Overview",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Introduction to AC Rotating Machines & Constructional Overview.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Introduction to AC Rotating Machines & Constructional Overview.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Introduction to AC Rotating Machines & Constructional Overview.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Introduction to AC Rotating Machines & Constructional Overview. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Introduction to AC Rotating Machines & Constructional Overview:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Introduction to AC Rotating Machines & Constructional Overview with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Introduction to AC Rotating Machines & Constructional Overview.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Introduction to AC Rotating Machines & Constructional Overview\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Introduction to AC Rotating Machines & Constructional Overview: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Introduction to AC Rotating Machines & Constructional Overview. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L02",
      "lectureNum": 2,
      "unit": "Module 1: 3-Phase Induction Motors",
      "title": "Production of Rotating Magnetic Field (RMF) & Mathematical Proof",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Production of Rotating Magnetic Field (RMF) & Mathematical Proof.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Production of Rotating Magnetic Field (RMF) & Mathematical Proof.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Production of Rotating Magnetic Field (RMF) & Mathematical Proof.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Production of Rotating Magnetic Field (RMF) & Mathematical Proof. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Production of Rotating Magnetic Field (RMF) & Mathematical Proof:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Production of Rotating Magnetic Field (RMF) & Mathematical Proof with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Production of Rotating Magnetic Field (RMF) & Mathematical Proof.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Production of Rotating Magnetic Field (RMF) & Mathematical Proof\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Production of Rotating Magnetic Field (RMF) & Mathematical Proof: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Production of Rotating Magnetic Field (RMF) & Mathematical Proof. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L03",
      "lectureNum": 3,
      "unit": "Module 1: 3-Phase Induction Motors",
      "title": "Slip Concept, Rotor Frequency, Rotor EMF & Impedance",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Slip Concept, Rotor Frequency, Rotor EMF & Impedance.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Slip Concept, Rotor Frequency, Rotor EMF & Impedance.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Slip Concept, Rotor Frequency, Rotor EMF & Impedance.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Slip Concept, Rotor Frequency, Rotor EMF & Impedance. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Slip Concept, Rotor Frequency, Rotor EMF & Impedance:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Slip Concept, Rotor Frequency, Rotor EMF & Impedance with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Slip Concept, Rotor Frequency, Rotor EMF & Impedance.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Slip Concept, Rotor Frequency, Rotor EMF & Impedance\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Slip Concept, Rotor Frequency, Rotor EMF & Impedance: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Slip Concept, Rotor Frequency, Rotor EMF & Impedance. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L04",
      "lectureNum": 4,
      "unit": "Module 1: 3-Phase Induction Motors",
      "title": "Stator-Referred Equivalent Circuit of 3-Phase Induction Motor",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Stator-Referred Equivalent Circuit of 3-Phase Induction Motor.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Stator-Referred Equivalent Circuit of 3-Phase Induction Motor.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Stator-Referred Equivalent Circuit of 3-Phase Induction Motor.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Stator-Referred Equivalent Circuit of 3-Phase Induction Motor. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Stator-Referred Equivalent Circuit of 3-Phase Induction Motor:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Stator-Referred Equivalent Circuit of 3-Phase Induction Motor with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Stator-Referred Equivalent Circuit of 3-Phase Induction Motor.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Stator-Referred Equivalent Circuit of 3-Phase Induction Motor\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Stator-Referred Equivalent Circuit of 3-Phase Induction Motor: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Stator-Referred Equivalent Circuit of 3-Phase Induction Motor. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L05",
      "lectureNum": 5,
      "unit": "Module 1: 3-Phase Induction Motors",
      "title": "Power Flow Diagram & Power Ratios in 3-Phase Induction Motor",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Power Flow Diagram & Power Ratios in 3-Phase Induction Motor.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Power Flow Diagram & Power Ratios in 3-Phase Induction Motor.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Power Flow Diagram & Power Ratios in 3-Phase Induction Motor.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Power Flow Diagram & Power Ratios in 3-Phase Induction Motor. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Power Flow Diagram & Power Ratios in 3-Phase Induction Motor:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Power Flow Diagram & Power Ratios in 3-Phase Induction Motor with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Power Flow Diagram & Power Ratios in 3-Phase Induction Motor.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Power Flow Diagram & Power Ratios in 3-Phase Induction Motor\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Power Flow Diagram & Power Ratios in 3-Phase Induction Motor: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Power Flow Diagram & Power Ratios in 3-Phase Induction Motor. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L06",
      "lectureNum": 6,
      "unit": "Module 1: 3-Phase Induction Motors",
      "title": "Derivation of Torque-Slip Equation & Torque-Speed Characteristics",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Derivation of Torque-Slip Equation & Torque-Speed Characteristics.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Derivation of Torque-Slip Equation & Torque-Speed Characteristics.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Derivation of Torque-Slip Equation & Torque-Speed Characteristics.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Derivation of Torque-Slip Equation & Torque-Speed Characteristics. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Derivation of Torque-Slip Equation & Torque-Speed Characteristics:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Derivation of Torque-Slip Equation & Torque-Speed Characteristics with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Derivation of Torque-Slip Equation & Torque-Speed Characteristics.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Derivation of Torque-Slip Equation & Torque-Speed Characteristics\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Derivation of Torque-Slip Equation & Torque-Speed Characteristics: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Derivation of Torque-Slip Equation & Torque-Speed Characteristics. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L07",
      "lectureNum": 7,
      "unit": "Module 1: 3-Phase Induction Motors",
      "title": "Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Maximum Torque (T_max) & Breakdown Slip (s_mT) Derivation. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L08",
      "lectureNum": 8,
      "unit": "Module 1: 3-Phase Induction Motors",
      "title": "No-Load & Blocked-Rotor Tests for Parameter Extraction",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to No-Load & Blocked-Rotor Tests for Parameter Extraction.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for No-Load & Blocked-Rotor Tests for Parameter Extraction.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under No-Load & Blocked-Rotor Tests for Parameter Extraction.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of No-Load & Blocked-Rotor Tests for Parameter Extraction. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for No-Load & Blocked-Rotor Tests for Parameter Extraction:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to No-Load & Blocked-Rotor Tests for Parameter Extraction with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing No-Load & Blocked-Rotor Tests for Parameter Extraction.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for No-Load & Blocked-Rotor Tests for Parameter Extraction\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in No-Load & Blocked-Rotor Tests for Parameter Extraction: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of No-Load & Blocked-Rotor Tests for Parameter Extraction. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L09",
      "lectureNum": 9,
      "unit": "Module 2: IM Performance & Control",
      "title": "Circle Diagram Construction & Performance Estimation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Circle Diagram Construction & Performance Estimation.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Circle Diagram Construction & Performance Estimation.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Circle Diagram Construction & Performance Estimation.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Circle Diagram Construction & Performance Estimation. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Circle Diagram Construction & Performance Estimation:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Circle Diagram Construction & Performance Estimation with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Circle Diagram Construction & Performance Estimation.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Circle Diagram Construction & Performance Estimation\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Circle Diagram Construction & Performance Estimation: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Circle Diagram Construction & Performance Estimation. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L10",
      "lectureNum": 10,
      "unit": "Module 2: IM Performance & Control",
      "title": "Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer).",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer).",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer).",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer). Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer):\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer) with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer).",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer)\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer): Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Starting Methods for 3-Phase IM (DOL, Star-Delta, Auto-transformer). Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L11",
      "lectureNum": 11,
      "unit": "Module 2: IM Performance & Control",
      "title": "Speed Control Methods: V/f Control & Slip Power Recovery",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Speed Control Methods: V/f Control & Slip Power Recovery.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Speed Control Methods: V/f Control & Slip Power Recovery.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Speed Control Methods: V/f Control & Slip Power Recovery.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Speed Control Methods: V/f Control & Slip Power Recovery. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Speed Control Methods: V/f Control & Slip Power Recovery:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Speed Control Methods: V/f Control & Slip Power Recovery with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Speed Control Methods: V/f Control & Slip Power Recovery.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Speed Control Methods: V/f Control & Slip Power Recovery\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Speed Control Methods: V/f Control & Slip Power Recovery: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Speed Control Methods: V/f Control & Slip Power Recovery. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L12",
      "lectureNum": 12,
      "unit": "Module 2: IM Performance & Control",
      "title": "Electric Braking Techniques: Plugging, Dynamic, Regenerative",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Electric Braking Techniques: Plugging, Dynamic, Regenerative.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Electric Braking Techniques: Plugging, Dynamic, Regenerative.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Electric Braking Techniques: Plugging, Dynamic, Regenerative.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Electric Braking Techniques: Plugging, Dynamic, Regenerative. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Electric Braking Techniques: Plugging, Dynamic, Regenerative:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Electric Braking Techniques: Plugging, Dynamic, Regenerative with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Electric Braking Techniques: Plugging, Dynamic, Regenerative.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Electric Braking Techniques: Plugging, Dynamic, Regenerative\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Electric Braking Techniques: Plugging, Dynamic, Regenerative: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Electric Braking Techniques: Plugging, Dynamic, Regenerative. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L13",
      "lectureNum": 13,
      "unit": "Module 3: Synchronous Generators",
      "title": "Synchronous Generator Construction & Winding Factors (Kp, Kd)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Synchronous Generator Construction & Winding Factors (Kp, Kd).",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Synchronous Generator Construction & Winding Factors (Kp, Kd).",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Synchronous Generator Construction & Winding Factors (Kp, Kd).",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Synchronous Generator Construction & Winding Factors (Kp, Kd). Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Synchronous Generator Construction & Winding Factors (Kp, Kd):\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Synchronous Generator Construction & Winding Factors (Kp, Kd) with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Synchronous Generator Construction & Winding Factors (Kp, Kd).",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Synchronous Generator Construction & Winding Factors (Kp, Kd)\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Synchronous Generator Construction & Winding Factors (Kp, Kd): Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Synchronous Generator Construction & Winding Factors (Kp, Kd). Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L14",
      "lectureNum": 14,
      "unit": "Module 3: Synchronous Generators",
      "title": "EMF Equation & Armature Reaction in Alternators",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to EMF Equation & Armature Reaction in Alternators.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for EMF Equation & Armature Reaction in Alternators.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under EMF Equation & Armature Reaction in Alternators.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of EMF Equation & Armature Reaction in Alternators. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for EMF Equation & Armature Reaction in Alternators:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to EMF Equation & Armature Reaction in Alternators with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing EMF Equation & Armature Reaction in Alternators.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for EMF Equation & Armature Reaction in Alternators\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in EMF Equation & Armature Reaction in Alternators: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of EMF Equation & Armature Reaction in Alternators. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L15",
      "lectureNum": 15,
      "unit": "Module 3: Synchronous Generators",
      "title": "Voltage Regulation by Synchronous Impedance (EMF) Method",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Voltage Regulation by Synchronous Impedance (EMF) Method.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Voltage Regulation by Synchronous Impedance (EMF) Method.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Voltage Regulation by Synchronous Impedance (EMF) Method.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Voltage Regulation by Synchronous Impedance (EMF) Method. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Voltage Regulation by Synchronous Impedance (EMF) Method:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Voltage Regulation by Synchronous Impedance (EMF) Method with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Voltage Regulation by Synchronous Impedance (EMF) Method.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Voltage Regulation by Synchronous Impedance (EMF) Method\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Voltage Regulation by Synchronous Impedance (EMF) Method: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Voltage Regulation by Synchronous Impedance (EMF) Method. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L16",
      "lectureNum": 16,
      "unit": "Module 3: Synchronous Generators",
      "title": "MMF Method & Potier Triangle (ZPF) Method for Regulation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to MMF Method & Potier Triangle (ZPF) Method for Regulation.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for MMF Method & Potier Triangle (ZPF) Method for Regulation.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under MMF Method & Potier Triangle (ZPF) Method for Regulation.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of MMF Method & Potier Triangle (ZPF) Method for Regulation. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for MMF Method & Potier Triangle (ZPF) Method for Regulation:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to MMF Method & Potier Triangle (ZPF) Method for Regulation with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing MMF Method & Potier Triangle (ZPF) Method for Regulation.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for MMF Method & Potier Triangle (ZPF) Method for Regulation\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in MMF Method & Potier Triangle (ZPF) Method for Regulation: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of MMF Method & Potier Triangle (ZPF) Method for Regulation. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L17",
      "lectureNum": 17,
      "unit": "Module 3: Synchronous Generators",
      "title": "Short Circuit Ratio (SCR) & Machine Dimensioning/Stability",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Short Circuit Ratio (SCR) & Machine Dimensioning/Stability.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Short Circuit Ratio (SCR) & Machine Dimensioning/Stability.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Short Circuit Ratio (SCR) & Machine Dimensioning/Stability.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Short Circuit Ratio (SCR) & Machine Dimensioning/Stability. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Short Circuit Ratio (SCR) & Machine Dimensioning/Stability:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Short Circuit Ratio (SCR) & Machine Dimensioning/Stability with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Short Circuit Ratio (SCR) & Machine Dimensioning/Stability.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Short Circuit Ratio (SCR) & Machine Dimensioning/Stability\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Short Circuit Ratio (SCR) & Machine Dimensioning/Stability: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Short Circuit Ratio (SCR) & Machine Dimensioning/Stability. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L18",
      "lectureNum": 18,
      "unit": "Module 3: Synchronous Generators",
      "title": "Parallel Operation of Alternators & Synchronization Procedures",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Parallel Operation of Alternators & Synchronization Procedures.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Parallel Operation of Alternators & Synchronization Procedures.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Parallel Operation of Alternators & Synchronization Procedures.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Parallel Operation of Alternators & Synchronization Procedures. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Parallel Operation of Alternators & Synchronization Procedures:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Parallel Operation of Alternators & Synchronization Procedures with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Parallel Operation of Alternators & Synchronization Procedures.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Parallel Operation of Alternators & Synchronization Procedures\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Parallel Operation of Alternators & Synchronization Procedures: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Parallel Operation of Alternators & Synchronization Procedures. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L19",
      "lectureNum": 19,
      "unit": "Module 4: Salient Pole Machines",
      "title": "Two-Reaction Theory for Salient Pole Alternators (Xd, Xq)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Two-Reaction Theory for Salient Pole Alternators (Xd, Xq).",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Two-Reaction Theory for Salient Pole Alternators (Xd, Xq).",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Two-Reaction Theory for Salient Pole Alternators (Xd, Xq).",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Two-Reaction Theory for Salient Pole Alternators (Xd, Xq). Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Two-Reaction Theory for Salient Pole Alternators (Xd, Xq):\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Two-Reaction Theory for Salient Pole Alternators (Xd, Xq) with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Two-Reaction Theory for Salient Pole Alternators (Xd, Xq).",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Two-Reaction Theory for Salient Pole Alternators (Xd, Xq)\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Two-Reaction Theory for Salient Pole Alternators (Xd, Xq): Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Two-Reaction Theory for Salient Pole Alternators (Xd, Xq). Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L20",
      "lectureNum": 20,
      "unit": "Module 4: Salient Pole Machines",
      "title": "Slip Test for Determination of Direct & Quadrature Reactances",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Slip Test for Determination of Direct & Quadrature Reactances.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Slip Test for Determination of Direct & Quadrature Reactances.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Slip Test for Determination of Direct & Quadrature Reactances.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Slip Test for Determination of Direct & Quadrature Reactances. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Slip Test for Determination of Direct & Quadrature Reactances:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Slip Test for Determination of Direct & Quadrature Reactances with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Slip Test for Determination of Direct & Quadrature Reactances.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Slip Test for Determination of Direct & Quadrature Reactances\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Slip Test for Determination of Direct & Quadrature Reactances: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Slip Test for Determination of Direct & Quadrature Reactances. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L21",
      "lectureNum": 21,
      "unit": "Module 4: Salient Pole Machines",
      "title": "Power-Angle Equation & Reluctance Torque Derivation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Power-Angle Equation & Reluctance Torque Derivation.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Power-Angle Equation & Reluctance Torque Derivation.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Power-Angle Equation & Reluctance Torque Derivation.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Power-Angle Equation & Reluctance Torque Derivation. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Power-Angle Equation & Reluctance Torque Derivation:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Power-Angle Equation & Reluctance Torque Derivation with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Power-Angle Equation & Reluctance Torque Derivation.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Power-Angle Equation & Reluctance Torque Derivation\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Power-Angle Equation & Reluctance Torque Derivation: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Power-Angle Equation & Reluctance Torque Derivation. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L22",
      "lectureNum": 22,
      "unit": "Module 5: Synchronous Motors",
      "title": "Synchronous Motor Operating Principle & Damper Windings",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Synchronous Motor Operating Principle & Damper Windings.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Synchronous Motor Operating Principle & Damper Windings.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Synchronous Motor Operating Principle & Damper Windings.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Synchronous Motor Operating Principle & Damper Windings. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Synchronous Motor Operating Principle & Damper Windings:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Synchronous Motor Operating Principle & Damper Windings with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Synchronous Motor Operating Principle & Damper Windings.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Synchronous Motor Operating Principle & Damper Windings\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Synchronous Motor Operating Principle & Damper Windings: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Synchronous Motor Operating Principle & Damper Windings. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L23",
      "lectureNum": 23,
      "unit": "Module 5: Synchronous Motors",
      "title": "Synchronous Motor Phasor Diagrams & Excitation Control",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Synchronous Motor Phasor Diagrams & Excitation Control.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Synchronous Motor Phasor Diagrams & Excitation Control.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Synchronous Motor Phasor Diagrams & Excitation Control.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Synchronous Motor Phasor Diagrams & Excitation Control. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Synchronous Motor Phasor Diagrams & Excitation Control:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Synchronous Motor Phasor Diagrams & Excitation Control with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Synchronous Motor Phasor Diagrams & Excitation Control.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Synchronous Motor Phasor Diagrams & Excitation Control\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Synchronous Motor Phasor Diagrams & Excitation Control: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Synchronous Motor Phasor Diagrams & Excitation Control. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L24",
      "lectureNum": 24,
      "unit": "Module 5: Synchronous Motors",
      "title": "V-Curves and Inverted V-Curves of Synchronous Motor",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to V-Curves and Inverted V-Curves of Synchronous Motor.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for V-Curves and Inverted V-Curves of Synchronous Motor.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under V-Curves and Inverted V-Curves of Synchronous Motor.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of V-Curves and Inverted V-Curves of Synchronous Motor. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for V-Curves and Inverted V-Curves of Synchronous Motor:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to V-Curves and Inverted V-Curves of Synchronous Motor with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing V-Curves and Inverted V-Curves of Synchronous Motor.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for V-Curves and Inverted V-Curves of Synchronous Motor\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in V-Curves and Inverted V-Curves of Synchronous Motor: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of V-Curves and Inverted V-Curves of Synchronous Motor. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L25",
      "lectureNum": 25,
      "unit": "Module 5: Synchronous Motors",
      "title": "Synchronous Condenser & Power Factor Correction",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Synchronous Condenser & Power Factor Correction.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Synchronous Condenser & Power Factor Correction.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Synchronous Condenser & Power Factor Correction.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Synchronous Condenser & Power Factor Correction. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Synchronous Condenser & Power Factor Correction:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Synchronous Condenser & Power Factor Correction with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Synchronous Condenser & Power Factor Correction.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Synchronous Condenser & Power Factor Correction\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Synchronous Condenser & Power Factor Correction: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Synchronous Condenser & Power Factor Correction. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L26",
      "lectureNum": 26,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "Single-Phase Induction Motors & Double Revolving Field Theory",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Single-Phase Induction Motors & Double Revolving Field Theory.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Single-Phase Induction Motors & Double Revolving Field Theory.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Single-Phase Induction Motors & Double Revolving Field Theory.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Single-Phase Induction Motors & Double Revolving Field Theory. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Single-Phase Induction Motors & Double Revolving Field Theory:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Single-Phase Induction Motors & Double Revolving Field Theory with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Single-Phase Induction Motors & Double Revolving Field Theory.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Single-Phase Induction Motors & Double Revolving Field Theory\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Single-Phase Induction Motors & Double Revolving Field Theory: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Single-Phase Induction Motors & Double Revolving Field Theory. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L27",
      "lectureNum": 27,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "Equivalent Circuit of 1-Phase IM based on Double Revolving Field",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Equivalent Circuit of 1-Phase IM based on Double Revolving Field.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Equivalent Circuit of 1-Phase IM based on Double Revolving Field.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Equivalent Circuit of 1-Phase IM based on Double Revolving Field.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Equivalent Circuit of 1-Phase IM based on Double Revolving Field. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Equivalent Circuit of 1-Phase IM based on Double Revolving Field:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Equivalent Circuit of 1-Phase IM based on Double Revolving Field with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Equivalent Circuit of 1-Phase IM based on Double Revolving Field.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Equivalent Circuit of 1-Phase IM based on Double Revolving Field\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Equivalent Circuit of 1-Phase IM based on Double Revolving Field: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Equivalent Circuit of 1-Phase IM based on Double Revolving Field. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L28",
      "lectureNum": 28,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "No-Load & Blocked Rotor Tests of 1-Phase Induction Motor",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to No-Load & Blocked Rotor Tests of 1-Phase Induction Motor.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for No-Load & Blocked Rotor Tests of 1-Phase Induction Motor.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under No-Load & Blocked Rotor Tests of 1-Phase Induction Motor.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of No-Load & Blocked Rotor Tests of 1-Phase Induction Motor. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for No-Load & Blocked Rotor Tests of 1-Phase Induction Motor:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to No-Load & Blocked Rotor Tests of 1-Phase Induction Motor with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing No-Load & Blocked Rotor Tests of 1-Phase Induction Motor.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for No-Load & Blocked Rotor Tests of 1-Phase Induction Motor\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in No-Load & Blocked Rotor Tests of 1-Phase Induction Motor: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of No-Load & Blocked Rotor Tests of 1-Phase Induction Motor. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L29",
      "lectureNum": 29,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start).",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start).",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start).",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start). Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start):\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start) with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start).",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start)\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start): Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Starting Methods for Single-Phase IM (Split-Phase, Capacitor-Start). Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L30",
      "lectureNum": 30,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "Universal Motor & Reluctance Motor Mechanics",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Universal Motor & Reluctance Motor Mechanics.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Universal Motor & Reluctance Motor Mechanics.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Universal Motor & Reluctance Motor Mechanics.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Universal Motor & Reluctance Motor Mechanics. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Universal Motor & Reluctance Motor Mechanics:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Universal Motor & Reluctance Motor Mechanics with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Universal Motor & Reluctance Motor Mechanics.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Universal Motor & Reluctance Motor Mechanics\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Universal Motor & Reluctance Motor Mechanics: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Universal Motor & Reluctance Motor Mechanics. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L31",
      "lectureNum": 31,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "Permanent Magnet Synchronous Motor (PMSM) Principles",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Permanent Magnet Synchronous Motor (PMSM) Principles.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Permanent Magnet Synchronous Motor (PMSM) Principles.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Permanent Magnet Synchronous Motor (PMSM) Principles.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Permanent Magnet Synchronous Motor (PMSM) Principles. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Permanent Magnet Synchronous Motor (PMSM) Principles:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Permanent Magnet Synchronous Motor (PMSM) Principles with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Permanent Magnet Synchronous Motor (PMSM) Principles.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Permanent Magnet Synchronous Motor (PMSM) Principles\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Permanent Magnet Synchronous Motor (PMSM) Principles: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Permanent Magnet Synchronous Motor (PMSM) Principles. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L32",
      "lectureNum": 32,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "Brushless DC (BLDC) Motor Construction & Trapezoidal Drive",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Brushless DC (BLDC) Motor Construction & Trapezoidal Drive.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Brushless DC (BLDC) Motor Construction & Trapezoidal Drive.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Brushless DC (BLDC) Motor Construction & Trapezoidal Drive.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Brushless DC (BLDC) Motor Construction & Trapezoidal Drive. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Brushless DC (BLDC) Motor Construction & Trapezoidal Drive:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Brushless DC (BLDC) Motor Construction & Trapezoidal Drive with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Brushless DC (BLDC) Motor Construction & Trapezoidal Drive.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Brushless DC (BLDC) Motor Construction & Trapezoidal Drive\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Brushless DC (BLDC) Motor Construction & Trapezoidal Drive: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Brushless DC (BLDC) Motor Construction & Trapezoidal Drive. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L33",
      "lectureNum": 33,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "Stepper Motors: Variable Reluctance, PM & Hybrid Types",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Stepper Motors: Variable Reluctance, PM & Hybrid Types.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Stepper Motors: Variable Reluctance, PM & Hybrid Types.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Stepper Motors: Variable Reluctance, PM & Hybrid Types.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Stepper Motors: Variable Reluctance, PM & Hybrid Types. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Stepper Motors: Variable Reluctance, PM & Hybrid Types:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Stepper Motors: Variable Reluctance, PM & Hybrid Types with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Stepper Motors: Variable Reluctance, PM & Hybrid Types.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Stepper Motors: Variable Reluctance, PM & Hybrid Types\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Stepper Motors: Variable Reluctance, PM & Hybrid Types: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Stepper Motors: Variable Reluctance, PM & Hybrid Types. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L34",
      "lectureNum": 34,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "AC Servomotors & Two-Phase Control Dynamics",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to AC Servomotors & Two-Phase Control Dynamics.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for AC Servomotors & Two-Phase Control Dynamics.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under AC Servomotors & Two-Phase Control Dynamics.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of AC Servomotors & Two-Phase Control Dynamics. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for AC Servomotors & Two-Phase Control Dynamics:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to AC Servomotors & Two-Phase Control Dynamics with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing AC Servomotors & Two-Phase Control Dynamics.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for AC Servomotors & Two-Phase Control Dynamics\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in AC Servomotors & Two-Phase Control Dynamics: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of AC Servomotors & Two-Phase Control Dynamics. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L35",
      "lectureNum": 35,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "Linear Induction Motors (LIM) & Levitation Principles",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Linear Induction Motors (LIM) & Levitation Principles.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Linear Induction Motors (LIM) & Levitation Principles.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Linear Induction Motors (LIM) & Levitation Principles.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Linear Induction Motors (LIM) & Levitation Principles. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Linear Induction Motors (LIM) & Levitation Principles:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Linear Induction Motors (LIM) & Levitation Principles with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Linear Induction Motors (LIM) & Levitation Principles.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Linear Induction Motors (LIM) & Levitation Principles\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Linear Induction Motors (LIM) & Levitation Principles: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Linear Induction Motors (LIM) & Levitation Principles. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    },
    {
      "id": "EE2051_L36",
      "lectureNum": 36,
      "unit": "Module 6: Single-Phase & Special AC Motors",
      "title": "Harmonics in AC Rotating Machines & Comprehensive Summary",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of preceding AC machinery principles relevant to Harmonics in AC Rotating Machines & Comprehensive Summary.",
        "theory": "10-30 min: Analytical derivation of electromagnetic fields, MMF equations, and performance relations for Harmonics in AC Rotating Machines & Comprehensive Summary.",
        "numerical": "30-40 min: Quantitative problem solving for machine parameters, losses, torque, and efficiency under Harmonics in AC Rotating Machines & Comprehensive Summary.",
        "discussion": "40-50 min: Interactive Canvas visualization of machine vectors/phasors & Q&A session."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Harmonics in AC Rotating Machines & Comprehensive Summary. Understanding electromagnetic torque development, spatial flux density distributions, equivalent circuit parameter dependencies, and operational limits in AC rotating machinery.",
        "equations": [
          "\\Phi_{net}(t) = 1.5 \\Phi_m \\angle (\\omega t - \\theta_{spatial})",
          "n_s = \\frac{120 f}{P}, \\quad s = \\frac{n_s - n}{n_s}",
          "T_e = \\frac{3}{\\omega_s} \\cdot \\frac{V_1^2 \\cdot (R_2'/s)}{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}"
        ],
        "derivation": "First-Principles Derivation for Harmonics in AC Rotating Machines & Comprehensive Summary:\n1. Formulate stator and rotor MMF equations in spatial coordinates.\n2. Express air-gap flux density waveform B(theta, t).\n3. Apply Faraday's Law and Lorentz force density calculation to compute developed electromagnetic torque Te.\n4. Simplify using referred equivalent parameters to obtain the final operational characteristic equations.",
        "solvedProblem": {
          "statement": "A 4-pole, 50 Hz, 3-phase induction machine operates under conditions related to Harmonics in AC Rotating Machines & Comprehensive Summary with terminal voltage V = 415 V (line-to-line) and slip s = 0.04. Calculate the rotor induced frequency fr, mechanical speed N, and developed electromagnetic torque Te assuming R2' = 0.25 ohm and Xeq = 1.2 ohm.",
          "solution": "Step 1: Synchronous speed Ns = (120 * 50) / 4 = 1500 rpm.\nStep 2: Rotor speed N = Ns * (1 - s) = 1500 * (1 - 0.04) = 1440 rpm.\nStep 3: Rotor frequency fr = s * f = 0.04 * 50 = 2.0 Hz.\nStep 4: Per-phase voltage V1 = 415 / sqrt(3) = 239.6 V.\nStep 5: Developed torque Te = (3 / (2 * pi * 1500 / 60)) * [239.6^2 * (0.25 / 0.04) / ((0.25 / 0.04)^2 + 1.2^2)] = 142.8 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the core principles governing Harmonics in AC Rotating Machines & Comprehensive Summary.",
          "Derive mathematical expressions for torque, voltage, and equivalent circuit parameters.",
          "Solve multi-step engineering numerical problems for AC machines."
        ],
        "whiteboardPlan": "[Left Board]: MMF & Flux Diagrams for Harmonics in AC Rotating Machines & Comprehensive Summary\n[Center Board]: Mathematical Derivations & Phasor Representations\n[Right Board]: Solved Numerical & Key Parameter Matrix",
        "misconceptions": "Common Misconception in Harmonics in AC Rotating Machines & Comprehensive Summary: Students often confuse synchronous speed Ns with rotor mechanical speed N, or assume rotor resistance R2 affects maximum breakdown torque Tmax magnitude rather than slip smT.",
        "textbookRef": "Dr. P.S. Bimbhra (Electrical Machinery) Ch 8 & 5; Chapman Ch 7; Fitzgerald & Kingsley Ch 5.",
        "assessmentQuestion": "Explain the physical significance of Harmonics in AC Rotating Machines & Comprehensive Summary. Derive the relevant governing equation and calculate system response for a 5% variation in supply frequency."
      }
    }
  ],
  "EE2061": [
    {
      "id": "EE2061_L01",
      "lectureNum": 1,
      "unit": "Module 1: Mathematical Modeling",
      "title": "Introduction to Control Systems, Open-Loop vs Closed-Loop",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Introduction to Control Systems, Open-Loop vs Closed-Loop.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Introduction to Control Systems, Open-Loop vs Closed-Loop.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Introduction to Control Systems, Open-Loop vs Closed-Loop.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Introduction to Control Systems, Open-Loop vs Closed-Loop. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Introduction to Control Systems, Open-Loop vs Closed-Loop:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Introduction to Control Systems, Open-Loop vs Closed-Loop has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Introduction to Control Systems, Open-Loop vs Closed-Loop.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Introduction to Control Systems, Open-Loop vs Closed-Loop\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Introduction to Control Systems, Open-Loop vs Closed-Loop: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Introduction to Control Systems, Open-Loop vs Closed-Loop', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L02",
      "lectureNum": 2,
      "unit": "Module 1: Mathematical Modeling",
      "title": "Mathematical Modeling of Translational Mechanical Systems",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Mathematical Modeling of Translational Mechanical Systems.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Mathematical Modeling of Translational Mechanical Systems.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Mathematical Modeling of Translational Mechanical Systems.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Mathematical Modeling of Translational Mechanical Systems. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Mathematical Modeling of Translational Mechanical Systems:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Mathematical Modeling of Translational Mechanical Systems has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Mathematical Modeling of Translational Mechanical Systems.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Mathematical Modeling of Translational Mechanical Systems\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Mathematical Modeling of Translational Mechanical Systems: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Mathematical Modeling of Translational Mechanical Systems', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L03",
      "lectureNum": 3,
      "unit": "Module 1: Mathematical Modeling",
      "title": "Modeling of Rotational Mechanical & Electrical Systems",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Modeling of Rotational Mechanical & Electrical Systems.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Modeling of Rotational Mechanical & Electrical Systems.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Modeling of Rotational Mechanical & Electrical Systems.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Modeling of Rotational Mechanical & Electrical Systems. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Modeling of Rotational Mechanical & Electrical Systems:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Modeling of Rotational Mechanical & Electrical Systems has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Modeling of Rotational Mechanical & Electrical Systems.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Modeling of Rotational Mechanical & Electrical Systems\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Modeling of Rotational Mechanical & Electrical Systems: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Modeling of Rotational Mechanical & Electrical Systems', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L04",
      "lectureNum": 4,
      "unit": "Module 1: Mathematical Modeling",
      "title": "Modeling of Armature-Controlled & Field-Controlled DC Servomotors",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Modeling of Armature-Controlled & Field-Controlled DC Servomotors.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Modeling of Armature-Controlled & Field-Controlled DC Servomotors.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Modeling of Armature-Controlled & Field-Controlled DC Servomotors.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Modeling of Armature-Controlled & Field-Controlled DC Servomotors. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Modeling of Armature-Controlled & Field-Controlled DC Servomotors:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Modeling of Armature-Controlled & Field-Controlled DC Servomotors has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Modeling of Armature-Controlled & Field-Controlled DC Servomotors.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Modeling of Armature-Controlled & Field-Controlled DC Servomotors\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Modeling of Armature-Controlled & Field-Controlled DC Servomotors: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Modeling of Armature-Controlled & Field-Controlled DC Servomotors', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L05",
      "lectureNum": 5,
      "unit": "Module 1: Mathematical Modeling",
      "title": "Modeling of AC Servomotors & Synchro Transmitter-Receiver",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Modeling of AC Servomotors & Synchro Transmitter-Receiver.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Modeling of AC Servomotors & Synchro Transmitter-Receiver.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Modeling of AC Servomotors & Synchro Transmitter-Receiver.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Modeling of AC Servomotors & Synchro Transmitter-Receiver. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Modeling of AC Servomotors & Synchro Transmitter-Receiver:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Modeling of AC Servomotors & Synchro Transmitter-Receiver has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Modeling of AC Servomotors & Synchro Transmitter-Receiver.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Modeling of AC Servomotors & Synchro Transmitter-Receiver\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Modeling of AC Servomotors & Synchro Transmitter-Receiver: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Modeling of AC Servomotors & Synchro Transmitter-Receiver', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L06",
      "lectureNum": 6,
      "unit": "Module 1: Mathematical Modeling",
      "title": "Block Diagram Representation & Reduction Rules",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Block Diagram Representation & Reduction Rules.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Block Diagram Representation & Reduction Rules.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Block Diagram Representation & Reduction Rules.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Block Diagram Representation & Reduction Rules. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Block Diagram Representation & Reduction Rules:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Block Diagram Representation & Reduction Rules has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Block Diagram Representation & Reduction Rules.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Block Diagram Representation & Reduction Rules\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Block Diagram Representation & Reduction Rules: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Block Diagram Representation & Reduction Rules', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L07",
      "lectureNum": 7,
      "unit": "Module 1: Mathematical Modeling",
      "title": "Signal Flow Graphs (SFG) & Mason's Gain Formula",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Signal Flow Graphs (SFG) & Mason's Gain Formula.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Signal Flow Graphs (SFG) & Mason's Gain Formula.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Signal Flow Graphs (SFG) & Mason's Gain Formula.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Signal Flow Graphs (SFG) & Mason's Gain Formula. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Signal Flow Graphs (SFG) & Mason's Gain Formula:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Signal Flow Graphs (SFG) & Mason's Gain Formula has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Signal Flow Graphs (SFG) & Mason's Gain Formula.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Signal Flow Graphs (SFG) & Mason's Gain Formula\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Signal Flow Graphs (SFG) & Mason's Gain Formula: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Signal Flow Graphs (SFG) & Mason's Gain Formula', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L08",
      "lectureNum": 8,
      "unit": "Module 2: Time Response Analysis",
      "title": "Standard Test Signals & Time Response Analysis Concepts",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Standard Test Signals & Time Response Analysis Concepts.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Standard Test Signals & Time Response Analysis Concepts.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Standard Test Signals & Time Response Analysis Concepts.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Standard Test Signals & Time Response Analysis Concepts. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Standard Test Signals & Time Response Analysis Concepts:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Standard Test Signals & Time Response Analysis Concepts has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Standard Test Signals & Time Response Analysis Concepts.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Standard Test Signals & Time Response Analysis Concepts\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Standard Test Signals & Time Response Analysis Concepts: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Standard Test Signals & Time Response Analysis Concepts', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L09",
      "lectureNum": 9,
      "unit": "Module 2: Time Response Analysis",
      "title": "Time Response of First-Order Systems to Step & Impulse Inputs",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Time Response of First-Order Systems to Step & Impulse Inputs.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Time Response of First-Order Systems to Step & Impulse Inputs.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Time Response of First-Order Systems to Step & Impulse Inputs.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Time Response of First-Order Systems to Step & Impulse Inputs. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Time Response of First-Order Systems to Step & Impulse Inputs:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Time Response of First-Order Systems to Step & Impulse Inputs has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Time Response of First-Order Systems to Step & Impulse Inputs.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Time Response of First-Order Systems to Step & Impulse Inputs\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Time Response of First-Order Systems to Step & Impulse Inputs: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Time Response of First-Order Systems to Step & Impulse Inputs', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L10",
      "lectureNum": 10,
      "unit": "Module 2: Time Response Analysis",
      "title": "Time Response of Second-Order Underdamped Systems to Step Input",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Time Response of Second-Order Underdamped Systems to Step Input.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Time Response of Second-Order Underdamped Systems to Step Input.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Time Response of Second-Order Underdamped Systems to Step Input.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Time Response of Second-Order Underdamped Systems to Step Input. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Time Response of Second-Order Underdamped Systems to Step Input:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Time Response of Second-Order Underdamped Systems to Step Input has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Time Response of Second-Order Underdamped Systems to Step Input.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Time Response of Second-Order Underdamped Systems to Step Input\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Time Response of Second-Order Underdamped Systems to Step Input: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Time Response of Second-Order Underdamped Systems to Step Input', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L11",
      "lectureNum": 11,
      "unit": "Module 2: Time Response Analysis",
      "title": "Transient Response Specifications (td, tr, tp, Mp, ts)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Transient Response Specifications (td, tr, tp, Mp, ts).",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Transient Response Specifications (td, tr, tp, Mp, ts).",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Transient Response Specifications (td, tr, tp, Mp, ts).",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Transient Response Specifications (td, tr, tp, Mp, ts). Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Transient Response Specifications (td, tr, tp, Mp, ts):\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Transient Response Specifications (td, tr, tp, Mp, ts) has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Transient Response Specifications (td, tr, tp, Mp, ts).",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Transient Response Specifications (td, tr, tp, Mp, ts)\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Transient Response Specifications (td, tr, tp, Mp, ts): Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Transient Response Specifications (td, tr, tp, Mp, ts)', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L12",
      "lectureNum": 12,
      "unit": "Module 2: Time Response Analysis",
      "title": "Steady-State Errors & Static Error Constants (Kp, Kv, Ka)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Steady-State Errors & Static Error Constants (Kp, Kv, Ka).",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Steady-State Errors & Static Error Constants (Kp, Kv, Ka).",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Steady-State Errors & Static Error Constants (Kp, Kv, Ka).",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Steady-State Errors & Static Error Constants (Kp, Kv, Ka). Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Steady-State Errors & Static Error Constants (Kp, Kv, Ka):\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Steady-State Errors & Static Error Constants (Kp, Kv, Ka) has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Steady-State Errors & Static Error Constants (Kp, Kv, Ka).",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Steady-State Errors & Static Error Constants (Kp, Kv, Ka)\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Steady-State Errors & Static Error Constants (Kp, Kv, Ka): Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Steady-State Errors & Static Error Constants (Kp, Kv, Ka)', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L13",
      "lectureNum": 13,
      "unit": "Module 2: Time Response Analysis",
      "title": "Generalized Error Series & Dynamic Error Coefficients",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Generalized Error Series & Dynamic Error Coefficients.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Generalized Error Series & Dynamic Error Coefficients.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Generalized Error Series & Dynamic Error Coefficients.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Generalized Error Series & Dynamic Error Coefficients. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Generalized Error Series & Dynamic Error Coefficients:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Generalized Error Series & Dynamic Error Coefficients has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Generalized Error Series & Dynamic Error Coefficients.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Generalized Error Series & Dynamic Error Coefficients\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Generalized Error Series & Dynamic Error Coefficients: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Generalized Error Series & Dynamic Error Coefficients', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L14",
      "lectureNum": 14,
      "unit": "Module 2: Time Response Analysis",
      "title": "Effects of P, PI, PD, and PID Controllers on System Response",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Effects of P, PI, PD, and PID Controllers on System Response.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Effects of P, PI, PD, and PID Controllers on System Response.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Effects of P, PI, PD, and PID Controllers on System Response.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Effects of P, PI, PD, and PID Controllers on System Response. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Effects of P, PI, PD, and PID Controllers on System Response:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Effects of P, PI, PD, and PID Controllers on System Response has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Effects of P, PI, PD, and PID Controllers on System Response.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Effects of P, PI, PD, and PID Controllers on System Response\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Effects of P, PI, PD, and PID Controllers on System Response: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Effects of P, PI, PD, and PID Controllers on System Response', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L15",
      "lectureNum": 15,
      "unit": "Module 3: Stability & Root Locus",
      "title": "Concept of BIBO Stability & Characteristic Equation Analysis",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Concept of BIBO Stability & Characteristic Equation Analysis.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Concept of BIBO Stability & Characteristic Equation Analysis.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Concept of BIBO Stability & Characteristic Equation Analysis.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Concept of BIBO Stability & Characteristic Equation Analysis. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Concept of BIBO Stability & Characteristic Equation Analysis:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Concept of BIBO Stability & Characteristic Equation Analysis has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Concept of BIBO Stability & Characteristic Equation Analysis.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Concept of BIBO Stability & Characteristic Equation Analysis\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Concept of BIBO Stability & Characteristic Equation Analysis: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Concept of BIBO Stability & Characteristic Equation Analysis', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L16",
      "lectureNum": 16,
      "unit": "Module 3: Stability & Root Locus",
      "title": "Routh-Hurwitz Stability Criterion & Special Cases Handling",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Routh-Hurwitz Stability Criterion & Special Cases Handling.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Routh-Hurwitz Stability Criterion & Special Cases Handling.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Routh-Hurwitz Stability Criterion & Special Cases Handling.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Routh-Hurwitz Stability Criterion & Special Cases Handling. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Routh-Hurwitz Stability Criterion & Special Cases Handling:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Routh-Hurwitz Stability Criterion & Special Cases Handling has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Routh-Hurwitz Stability Criterion & Special Cases Handling.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Routh-Hurwitz Stability Criterion & Special Cases Handling\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Routh-Hurwitz Stability Criterion & Special Cases Handling: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Routh-Hurwitz Stability Criterion & Special Cases Handling', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L17",
      "lectureNum": 17,
      "unit": "Module 3: Stability & Root Locus",
      "title": "Introduction to Root Locus Technique & Basic Construction Rules",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Introduction to Root Locus Technique & Basic Construction Rules.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Introduction to Root Locus Technique & Basic Construction Rules.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Introduction to Root Locus Technique & Basic Construction Rules.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Introduction to Root Locus Technique & Basic Construction Rules. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Introduction to Root Locus Technique & Basic Construction Rules:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Introduction to Root Locus Technique & Basic Construction Rules has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Introduction to Root Locus Technique & Basic Construction Rules.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Introduction to Root Locus Technique & Basic Construction Rules\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Introduction to Root Locus Technique & Basic Construction Rules: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Introduction to Root Locus Technique & Basic Construction Rules', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L18",
      "lectureNum": 18,
      "unit": "Module 3: Stability & Root Locus",
      "title": "Advanced Root Locus Rules: Breakaway Points & Departure Angles",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Advanced Root Locus Rules: Breakaway Points & Departure Angles.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Advanced Root Locus Rules: Breakaway Points & Departure Angles.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Advanced Root Locus Rules: Breakaway Points & Departure Angles.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Advanced Root Locus Rules: Breakaway Points & Departure Angles. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Advanced Root Locus Rules: Breakaway Points & Departure Angles:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Advanced Root Locus Rules: Breakaway Points & Departure Angles has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Advanced Root Locus Rules: Breakaway Points & Departure Angles.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Advanced Root Locus Rules: Breakaway Points & Departure Angles\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Advanced Root Locus Rules: Breakaway Points & Departure Angles: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Advanced Root Locus Rules: Breakaway Points & Departure Angles', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L19",
      "lectureNum": 19,
      "unit": "Module 3: Stability & Root Locus",
      "title": "System Stability Analysis & Parameter Tuning via Root Locus",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for System Stability Analysis & Parameter Tuning via Root Locus.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for System Stability Analysis & Parameter Tuning via Root Locus.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for System Stability Analysis & Parameter Tuning via Root Locus.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of System Stability Analysis & Parameter Tuning via Root Locus. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for System Stability Analysis & Parameter Tuning via Root Locus:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to System Stability Analysis & Parameter Tuning via Root Locus has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for System Stability Analysis & Parameter Tuning via Root Locus.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for System Stability Analysis & Parameter Tuning via Root Locus\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in System Stability Analysis & Parameter Tuning via Root Locus: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'System Stability Analysis & Parameter Tuning via Root Locus', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L20",
      "lectureNum": 20,
      "unit": "Module 3: Stability & Root Locus",
      "title": "Design of Lag Compensator using Root Locus Technique",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Design of Lag Compensator using Root Locus Technique.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Design of Lag Compensator using Root Locus Technique.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Design of Lag Compensator using Root Locus Technique.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Design of Lag Compensator using Root Locus Technique. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Design of Lag Compensator using Root Locus Technique:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Design of Lag Compensator using Root Locus Technique has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Design of Lag Compensator using Root Locus Technique.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Design of Lag Compensator using Root Locus Technique\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Design of Lag Compensator using Root Locus Technique: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Design of Lag Compensator using Root Locus Technique', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L21",
      "lectureNum": 21,
      "unit": "Module 3: Stability & Root Locus",
      "title": "Design of Lead Compensator using Root Locus Technique",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Design of Lead Compensator using Root Locus Technique.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Design of Lead Compensator using Root Locus Technique.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Design of Lead Compensator using Root Locus Technique.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Design of Lead Compensator using Root Locus Technique. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Design of Lead Compensator using Root Locus Technique:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Design of Lead Compensator using Root Locus Technique has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Design of Lead Compensator using Root Locus Technique.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Design of Lead Compensator using Root Locus Technique\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Design of Lead Compensator using Root Locus Technique: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Design of Lead Compensator using Root Locus Technique', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L22",
      "lectureNum": 22,
      "unit": "Module 4: Frequency Response Analysis",
      "title": "Frequency Domain Analysis & Frequency Response Specifications",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Frequency Domain Analysis & Frequency Response Specifications.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Frequency Domain Analysis & Frequency Response Specifications.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Frequency Domain Analysis & Frequency Response Specifications.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Frequency Domain Analysis & Frequency Response Specifications. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Frequency Domain Analysis & Frequency Response Specifications:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Frequency Domain Analysis & Frequency Response Specifications has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Frequency Domain Analysis & Frequency Response Specifications.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Frequency Domain Analysis & Frequency Response Specifications\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Frequency Domain Analysis & Frequency Response Specifications: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Frequency Domain Analysis & Frequency Response Specifications', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L23",
      "lectureNum": 23,
      "unit": "Module 4: Frequency Response Analysis",
      "title": "Construction of Bode Plots: Magnitude and Phase Diagrams",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Construction of Bode Plots: Magnitude and Phase Diagrams.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Construction of Bode Plots: Magnitude and Phase Diagrams.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Construction of Bode Plots: Magnitude and Phase Diagrams.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Construction of Bode Plots: Magnitude and Phase Diagrams. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Construction of Bode Plots: Magnitude and Phase Diagrams:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Construction of Bode Plots: Magnitude and Phase Diagrams has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Construction of Bode Plots: Magnitude and Phase Diagrams.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Construction of Bode Plots: Magnitude and Phase Diagrams\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Construction of Bode Plots: Magnitude and Phase Diagrams: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Construction of Bode Plots: Magnitude and Phase Diagrams', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L24",
      "lectureNum": 24,
      "unit": "Module 4: Frequency Response Analysis",
      "title": "Determination of Gain Margin & Phase Margin from Bode Plots",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Determination of Gain Margin & Phase Margin from Bode Plots.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Determination of Gain Margin & Phase Margin from Bode Plots.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Determination of Gain Margin & Phase Margin from Bode Plots.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Determination of Gain Margin & Phase Margin from Bode Plots. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Determination of Gain Margin & Phase Margin from Bode Plots:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Determination of Gain Margin & Phase Margin from Bode Plots has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Determination of Gain Margin & Phase Margin from Bode Plots.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Determination of Gain Margin & Phase Margin from Bode Plots\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Determination of Gain Margin & Phase Margin from Bode Plots: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Determination of Gain Margin & Phase Margin from Bode Plots', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L25",
      "lectureNum": 25,
      "unit": "Module 4: Frequency Response Analysis",
      "title": "Polar Plots & Frequency Response Characteristics",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Polar Plots & Frequency Response Characteristics.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Polar Plots & Frequency Response Characteristics.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Polar Plots & Frequency Response Characteristics.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Polar Plots & Frequency Response Characteristics. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Polar Plots & Frequency Response Characteristics:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Polar Plots & Frequency Response Characteristics has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Polar Plots & Frequency Response Characteristics.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Polar Plots & Frequency Response Characteristics\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Polar Plots & Frequency Response Characteristics: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Polar Plots & Frequency Response Characteristics', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L26",
      "lectureNum": 26,
      "unit": "Module 4: Frequency Response Analysis",
      "title": "Nyquist Stability Criterion & Mapping Principle",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Nyquist Stability Criterion & Mapping Principle.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Nyquist Stability Criterion & Mapping Principle.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Nyquist Stability Criterion & Mapping Principle.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Nyquist Stability Criterion & Mapping Principle. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Nyquist Stability Criterion & Mapping Principle:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Nyquist Stability Criterion & Mapping Principle has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Nyquist Stability Criterion & Mapping Principle.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Nyquist Stability Criterion & Mapping Principle\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Nyquist Stability Criterion & Mapping Principle: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Nyquist Stability Criterion & Mapping Principle', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L27",
      "lectureNum": 27,
      "unit": "Module 4: Frequency Response Analysis",
      "title": "Relative Stability Analysis using Nyquist Plots & M-N Circles",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Relative Stability Analysis using Nyquist Plots & M-N Circles.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Relative Stability Analysis using Nyquist Plots & M-N Circles.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Relative Stability Analysis using Nyquist Plots & M-N Circles.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Relative Stability Analysis using Nyquist Plots & M-N Circles. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Relative Stability Analysis using Nyquist Plots & M-N Circles:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Relative Stability Analysis using Nyquist Plots & M-N Circles has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Relative Stability Analysis using Nyquist Plots & M-N Circles.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Relative Stability Analysis using Nyquist Plots & M-N Circles\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Relative Stability Analysis using Nyquist Plots & M-N Circles: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Relative Stability Analysis using Nyquist Plots & M-N Circles', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L28",
      "lectureNum": 28,
      "unit": "Module 4: Frequency Response Analysis",
      "title": "Minimum Phase, Non-Minimum Phase & All-Pass Systems",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Minimum Phase, Non-Minimum Phase & All-Pass Systems.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Minimum Phase, Non-Minimum Phase & All-Pass Systems.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Minimum Phase, Non-Minimum Phase & All-Pass Systems.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Minimum Phase, Non-Minimum Phase & All-Pass Systems. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Minimum Phase, Non-Minimum Phase & All-Pass Systems:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Minimum Phase, Non-Minimum Phase & All-Pass Systems has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Minimum Phase, Non-Minimum Phase & All-Pass Systems.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Minimum Phase, Non-Minimum Phase & All-Pass Systems\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Minimum Phase, Non-Minimum Phase & All-Pass Systems: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Minimum Phase, Non-Minimum Phase & All-Pass Systems', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L29",
      "lectureNum": 29,
      "unit": "Module 5: State Space Analysis",
      "title": "Introduction to State Space Representation & State Variables",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Introduction to State Space Representation & State Variables.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Introduction to State Space Representation & State Variables.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Introduction to State Space Representation & State Variables.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Introduction to State Space Representation & State Variables. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Introduction to State Space Representation & State Variables:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Introduction to State Space Representation & State Variables has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Introduction to State Space Representation & State Variables.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Introduction to State Space Representation & State Variables\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Introduction to State Space Representation & State Variables: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Introduction to State Space Representation & State Variables', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L30",
      "lectureNum": 30,
      "unit": "Module 5: State Space Analysis",
      "title": "Conversion of Transfer Functions to State Space Canonical Forms",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Conversion of Transfer Functions to State Space Canonical Forms.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Conversion of Transfer Functions to State Space Canonical Forms.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Conversion of Transfer Functions to State Space Canonical Forms.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Conversion of Transfer Functions to State Space Canonical Forms. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Conversion of Transfer Functions to State Space Canonical Forms:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Conversion of Transfer Functions to State Space Canonical Forms has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Conversion of Transfer Functions to State Space Canonical Forms.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Conversion of Transfer Functions to State Space Canonical Forms\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Conversion of Transfer Functions to State Space Canonical Forms: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Conversion of Transfer Functions to State Space Canonical Forms', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L31",
      "lectureNum": 31,
      "unit": "Module 5: State Space Analysis",
      "title": "Solution of State Equations & State Transition Matrix Computation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Solution of State Equations & State Transition Matrix Computation.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Solution of State Equations & State Transition Matrix Computation.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Solution of State Equations & State Transition Matrix Computation.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Solution of State Equations & State Transition Matrix Computation. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Solution of State Equations & State Transition Matrix Computation:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Solution of State Equations & State Transition Matrix Computation has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Solution of State Equations & State Transition Matrix Computation.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Solution of State Equations & State Transition Matrix Computation\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Solution of State Equations & State Transition Matrix Computation: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Solution of State Equations & State Transition Matrix Computation', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L32",
      "lectureNum": 32,
      "unit": "Module 5: State Space Analysis",
      "title": "Properties & Computation of State Transition Matrix via Cayley-Hamilton",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Properties & Computation of State Transition Matrix via Cayley-Hamilton.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Properties & Computation of State Transition Matrix via Cayley-Hamilton.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Properties & Computation of State Transition Matrix via Cayley-Hamilton.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Properties & Computation of State Transition Matrix via Cayley-Hamilton. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Properties & Computation of State Transition Matrix via Cayley-Hamilton:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Properties & Computation of State Transition Matrix via Cayley-Hamilton has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Properties & Computation of State Transition Matrix via Cayley-Hamilton.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Properties & Computation of State Transition Matrix via Cayley-Hamilton\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Properties & Computation of State Transition Matrix via Cayley-Hamilton: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Properties & Computation of State Transition Matrix via Cayley-Hamilton', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L33",
      "lectureNum": 33,
      "unit": "Module 5: State Space Analysis",
      "title": "Concept & Test Criteria for State Controllability",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Concept & Test Criteria for State Controllability.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Concept & Test Criteria for State Controllability.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Concept & Test Criteria for State Controllability.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Concept & Test Criteria for State Controllability. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Concept & Test Criteria for State Controllability:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Concept & Test Criteria for State Controllability has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Concept & Test Criteria for State Controllability.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Concept & Test Criteria for State Controllability\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Concept & Test Criteria for State Controllability: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Concept & Test Criteria for State Controllability', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L34",
      "lectureNum": 34,
      "unit": "Module 5: State Space Analysis",
      "title": "Concept & Test Criteria for State Observability",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Concept & Test Criteria for State Observability.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Concept & Test Criteria for State Observability.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Concept & Test Criteria for State Observability.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Concept & Test Criteria for State Observability. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Concept & Test Criteria for State Observability:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Concept & Test Criteria for State Observability has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Concept & Test Criteria for State Observability.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Concept & Test Criteria for State Observability\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Concept & Test Criteria for State Observability: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Concept & Test Criteria for State Observability', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L35",
      "lectureNum": 35,
      "unit": "Module 5: State Space Analysis",
      "title": "State Feedback Control Design & Pole Placement via Ackermann's Formula",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for State Feedback Control Design & Pole Placement via Ackermann's Formula.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for State Feedback Control Design & Pole Placement via Ackermann's Formula.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for State Feedback Control Design & Pole Placement via Ackermann's Formula.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of State Feedback Control Design & Pole Placement via Ackermann's Formula. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for State Feedback Control Design & Pole Placement via Ackermann's Formula:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to State Feedback Control Design & Pole Placement via Ackermann's Formula has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for State Feedback Control Design & Pole Placement via Ackermann's Formula.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for State Feedback Control Design & Pole Placement via Ackermann's Formula\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in State Feedback Control Design & Pole Placement via Ackermann's Formula: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'State Feedback Control Design & Pole Placement via Ackermann's Formula', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    },
    {
      "id": "EE2061_L36",
      "lectureNum": 36,
      "unit": "Module 5: State Space Analysis",
      "title": "Full-Order State Observer Design & Course Summary",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of feedback control principles & prerequisites for Full-Order State Observer Design & Course Summary.",
        "theory": "10-30 min: Derivation of transfer functions, characteristic equations, and stability criteria for Full-Order State Observer Design & Course Summary.",
        "numerical": "30-40 min: Worked numerical example computing time/frequency domain specifications or state variables for Full-Order State Observer Design & Course Summary.",
        "discussion": "40-50 min: Interactive Bode/Root-Locus/State-Space Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Full-Order State Observer Design & Course Summary. Mathematical modeling of dynamic systems, feedback loop performance, transient vs steady-state response metrics, and controller/compensator design.",
        "equations": [
          "G(s) = \\frac{C(s)}{R(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}",
          "M_p = e^{-\\frac{\\zeta \\pi}{\\sqrt{1 - \\zeta^2}}} \\times 100\\%, \\quad t_s(2\\%) = \\frac{4}{\\zeta \\omega_n}",
          "\\mathbf{\\dot{x}}(t) = \\mathbf{A}\\mathbf{x}(t) + \\mathbf{B}\\mathbf{u}(t), \\quad \\mathbf{y}(t) = \\mathbf{C}\\mathbf{x}(t) + \\mathbf{D}\\mathbf{u}(t)"
        ],
        "derivation": "First-Principles Derivation for Full-Order State Observer Design & Course Summary:\n1. Formulate dynamic differential equations of the system.\n2. Take Laplace transform under zero initial conditions to obtain G(s).\n3. Analyze roots of characteristic polynomial 1 + G(s)H(s) = 0.\n4. Determine transient specifications (peak overshoot Mp, settling time ts) or stability margins (Gain Margin, Phase Margin).",
        "solvedProblem": {
          "statement": "A second-order feedback control system related to Full-Order State Observer Design & Course Summary has forward transfer function G(s) = 25 / [s(s + 6)] with unity feedback. Determine the natural frequency wn, damping ratio zeta, peak time tp, peak overshoot Mp, and settling time ts for 2% tolerance.",
          "solution": "Step 1: Characteristic equation 1 + G(s) = 0 => s^2 + 6s + 25 = 0.\nStep 2: Compare with s^2 + 2*zeta*wn*s + wn^2 = 0 => wn^2 = 25 => wn = 5.0 rad/s.\nStep 3: 2*zeta*wn = 6 => zeta = 6 / (2 * 5) = 0.6.\nStep 4: Damped frequency wd = wn * sqrt(1 - zeta^2) = 5.0 * sqrt(1 - 0.36) = 4.0 rad/s.\nStep 5: Peak time tp = pi / wd = 3.14159 / 4.0 = 0.785 s.\nStep 6: Mp = exp(-0.6 * pi / 0.8) * 100% = exp(-2.356) * 100% = 9.48%.\nStep 7: Settling time ts = 4 / (zeta * wn) = 4 / (0.6 * 5) = 1.33 s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate mathematical models and transfer functions for Full-Order State Observer Design & Course Summary.",
          "Analyze system stability, transient performance, and frequency response.",
          "Design feedback controllers and compensators to achieve desired specs."
        ],
        "whiteboardPlan": "[Left Board]: System Diagram & Differential Equations for Full-Order State Observer Design & Course Summary\n[Center Board]: Laplace Analysis & Root/Bode Derivations\n[Right Board]: Solved Numerical & Performance Metrics Table",
        "misconceptions": "Common Misconception in Full-Order State Observer Design & Course Summary: Students often mistake open-loop poles for closed-loop poles, or confuse phase margin definition with gain margin frequency.",
        "textbookRef": "I.J. Nagrath & M. Gopal (Control Systems Engineering) Ch 2-8; Katsuhiko Ogata Ch 3-7; Norman S. Nise Ch 4-10.",
        "assessmentQuestion": "For the system topic 'Full-Order State Observer Design & Course Summary', derive the closed-loop transfer function and evaluate absolute stability when loop gain K is doubled."
      }
    }
  ],
  "EE2071": [
    {
      "id": "EE2071_L01",
      "lectureNum": 1,
      "unit": "Module 1: Components & Per-Unit System",
      "title": "Overview of Modern Power Systems & Single-Line Diagrams (SLD)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Overview of Modern Power Systems & Single-Line Diagrams (SLD).",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Overview of Modern Power Systems & Single-Line Diagrams (SLD).",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Overview of Modern Power Systems & Single-Line Diagrams (SLD).",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Overview of Modern Power Systems & Single-Line Diagrams (SLD). Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Overview of Modern Power Systems & Single-Line Diagrams (SLD):\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Overview of Modern Power Systems & Single-Line Diagrams (SLD) has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Overview of Modern Power Systems & Single-Line Diagrams (SLD).",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Overview of Modern Power Systems & Single-Line Diagrams (SLD)\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Overview of Modern Power Systems & Single-Line Diagrams (SLD): Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Overview of Modern Power Systems & Single-Line Diagrams (SLD)' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L02",
      "lectureNum": 2,
      "unit": "Module 1: Components & Per-Unit System",
      "title": "Per-Unit (PU) System Foundations & Base Quantities Calculation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Per-Unit (PU) System Foundations & Base Quantities Calculation.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Per-Unit (PU) System Foundations & Base Quantities Calculation.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Per-Unit (PU) System Foundations & Base Quantities Calculation.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Per-Unit (PU) System Foundations & Base Quantities Calculation. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Per-Unit (PU) System Foundations & Base Quantities Calculation:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Per-Unit (PU) System Foundations & Base Quantities Calculation has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Per-Unit (PU) System Foundations & Base Quantities Calculation.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Per-Unit (PU) System Foundations & Base Quantities Calculation\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Per-Unit (PU) System Foundations & Base Quantities Calculation: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Per-Unit (PU) System Foundations & Base Quantities Calculation' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L03",
      "lectureNum": 3,
      "unit": "Module 1: Components & Per-Unit System",
      "title": "Per-Unit Impedance Transformation & Complex Power Modeling",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Per-Unit Impedance Transformation & Complex Power Modeling.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Per-Unit Impedance Transformation & Complex Power Modeling.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Per-Unit Impedance Transformation & Complex Power Modeling.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Per-Unit Impedance Transformation & Complex Power Modeling. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Per-Unit Impedance Transformation & Complex Power Modeling:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Per-Unit Impedance Transformation & Complex Power Modeling has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Per-Unit Impedance Transformation & Complex Power Modeling.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Per-Unit Impedance Transformation & Complex Power Modeling\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Per-Unit Impedance Transformation & Complex Power Modeling: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Per-Unit Impedance Transformation & Complex Power Modeling' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L04",
      "lectureNum": 4,
      "unit": "Module 1: Components & Per-Unit System",
      "title": "Synchronous Machine & Transformer Per-Unit Modeling",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Synchronous Machine & Transformer Per-Unit Modeling.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Synchronous Machine & Transformer Per-Unit Modeling.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Synchronous Machine & Transformer Per-Unit Modeling.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Synchronous Machine & Transformer Per-Unit Modeling. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Synchronous Machine & Transformer Per-Unit Modeling:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Synchronous Machine & Transformer Per-Unit Modeling has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Synchronous Machine & Transformer Per-Unit Modeling.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Synchronous Machine & Transformer Per-Unit Modeling\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Synchronous Machine & Transformer Per-Unit Modeling: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Synchronous Machine & Transformer Per-Unit Modeling' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L05",
      "lectureNum": 5,
      "unit": "Module 1: Components & Per-Unit System",
      "title": "Bus Admittance Matrix (Ybus) Formation by Inspection Method",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Bus Admittance Matrix (Ybus) Formation by Inspection Method.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Bus Admittance Matrix (Ybus) Formation by Inspection Method.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Bus Admittance Matrix (Ybus) Formation by Inspection Method.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Bus Admittance Matrix (Ybus) Formation by Inspection Method. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Bus Admittance Matrix (Ybus) Formation by Inspection Method:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Bus Admittance Matrix (Ybus) Formation by Inspection Method has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Bus Admittance Matrix (Ybus) Formation by Inspection Method.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Bus Admittance Matrix (Ybus) Formation by Inspection Method\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Bus Admittance Matrix (Ybus) Formation by Inspection Method: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Bus Admittance Matrix (Ybus) Formation by Inspection Method' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L06",
      "lectureNum": 6,
      "unit": "Module 1: Components & Per-Unit System",
      "title": "Bus Impedance Matrix (Zbus) Building Algorithm",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Bus Impedance Matrix (Zbus) Building Algorithm.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Bus Impedance Matrix (Zbus) Building Algorithm.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Bus Impedance Matrix (Zbus) Building Algorithm.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Bus Impedance Matrix (Zbus) Building Algorithm. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Bus Impedance Matrix (Zbus) Building Algorithm:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Bus Impedance Matrix (Zbus) Building Algorithm has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Bus Impedance Matrix (Zbus) Building Algorithm.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Bus Impedance Matrix (Zbus) Building Algorithm\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Bus Impedance Matrix (Zbus) Building Algorithm: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Bus Impedance Matrix (Zbus) Building Algorithm' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L07",
      "lectureNum": 7,
      "unit": "Module 1: Components & Per-Unit System",
      "title": "Modification of Ybus & Zbus for Line Outages and Changes",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Modification of Ybus & Zbus for Line Outages and Changes.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Modification of Ybus & Zbus for Line Outages and Changes.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Modification of Ybus & Zbus for Line Outages and Changes.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Modification of Ybus & Zbus for Line Outages and Changes. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Modification of Ybus & Zbus for Line Outages and Changes:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Modification of Ybus & Zbus for Line Outages and Changes has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Modification of Ybus & Zbus for Line Outages and Changes.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Modification of Ybus & Zbus for Line Outages and Changes\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Modification of Ybus & Zbus for Line Outages and Changes: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Modification of Ybus & Zbus for Line Outages and Changes' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L08",
      "lectureNum": 8,
      "unit": "Module 2: Load Flow Studies",
      "title": "Power Flow Problem Formulation & Bus Classification",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Power Flow Problem Formulation & Bus Classification.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Power Flow Problem Formulation & Bus Classification.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Power Flow Problem Formulation & Bus Classification.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Power Flow Problem Formulation & Bus Classification. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Power Flow Problem Formulation & Bus Classification:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Power Flow Problem Formulation & Bus Classification has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Power Flow Problem Formulation & Bus Classification.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Power Flow Problem Formulation & Bus Classification\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Power Flow Problem Formulation & Bus Classification: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Power Flow Problem Formulation & Bus Classification' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L09",
      "lectureNum": 9,
      "unit": "Module 2: Load Flow Studies",
      "title": "Gauss-Seidel Load Flow Method & Acceleration Factors",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Gauss-Seidel Load Flow Method & Acceleration Factors.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Gauss-Seidel Load Flow Method & Acceleration Factors.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Gauss-Seidel Load Flow Method & Acceleration Factors.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Gauss-Seidel Load Flow Method & Acceleration Factors. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Gauss-Seidel Load Flow Method & Acceleration Factors:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Gauss-Seidel Load Flow Method & Acceleration Factors has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Gauss-Seidel Load Flow Method & Acceleration Factors.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Gauss-Seidel Load Flow Method & Acceleration Factors\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Gauss-Seidel Load Flow Method & Acceleration Factors: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Gauss-Seidel Load Flow Method & Acceleration Factors' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L10",
      "lectureNum": 10,
      "unit": "Module 2: Load Flow Studies",
      "title": "Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Newton-Raphson Load Flow in Polar Coordinates & Jacobian Matrix' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L11",
      "lectureNum": 11,
      "unit": "Module 2: Load Flow Studies",
      "title": "Newton-Raphson Iterative Solution Algorithm & PV Bus Limits",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Newton-Raphson Iterative Solution Algorithm & PV Bus Limits.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Newton-Raphson Iterative Solution Algorithm & PV Bus Limits.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Newton-Raphson Iterative Solution Algorithm & PV Bus Limits.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Newton-Raphson Iterative Solution Algorithm & PV Bus Limits. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Newton-Raphson Iterative Solution Algorithm & PV Bus Limits:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Newton-Raphson Iterative Solution Algorithm & PV Bus Limits has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Newton-Raphson Iterative Solution Algorithm & PV Bus Limits.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Newton-Raphson Iterative Solution Algorithm & PV Bus Limits\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Newton-Raphson Iterative Solution Algorithm & PV Bus Limits: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Newton-Raphson Iterative Solution Algorithm & PV Bus Limits' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L12",
      "lectureNum": 12,
      "unit": "Module 2: Load Flow Studies",
      "title": "Fast Decoupled Load Flow (FDLF) Method & Approximations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Fast Decoupled Load Flow (FDLF) Method & Approximations.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Fast Decoupled Load Flow (FDLF) Method & Approximations.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Fast Decoupled Load Flow (FDLF) Method & Approximations.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Fast Decoupled Load Flow (FDLF) Method & Approximations. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Fast Decoupled Load Flow (FDLF) Method & Approximations:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Fast Decoupled Load Flow (FDLF) Method & Approximations has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Fast Decoupled Load Flow (FDLF) Method & Approximations.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Fast Decoupled Load Flow (FDLF) Method & Approximations\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Fast Decoupled Load Flow (FDLF) Method & Approximations: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Fast Decoupled Load Flow (FDLF) Method & Approximations' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L13",
      "lectureNum": 13,
      "unit": "Module 2: Load Flow Studies",
      "title": "DC Load Flow Formulation & Linearized Power Flow",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for DC Load Flow Formulation & Linearized Power Flow.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for DC Load Flow Formulation & Linearized Power Flow.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under DC Load Flow Formulation & Linearized Power Flow.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of DC Load Flow Formulation & Linearized Power Flow. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for DC Load Flow Formulation & Linearized Power Flow:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to DC Load Flow Formulation & Linearized Power Flow has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for DC Load Flow Formulation & Linearized Power Flow.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for DC Load Flow Formulation & Linearized Power Flow\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in DC Load Flow Formulation & Linearized Power Flow: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'DC Load Flow Formulation & Linearized Power Flow' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L14",
      "lectureNum": 14,
      "unit": "Module 2: Load Flow Studies",
      "title": "Backward/Forward Sweep Load Flow for Radial Distribution",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Backward/Forward Sweep Load Flow for Radial Distribution.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Backward/Forward Sweep Load Flow for Radial Distribution.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Backward/Forward Sweep Load Flow for Radial Distribution.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Backward/Forward Sweep Load Flow for Radial Distribution. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Backward/Forward Sweep Load Flow for Radial Distribution:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Backward/Forward Sweep Load Flow for Radial Distribution has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Backward/Forward Sweep Load Flow for Radial Distribution.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Backward/Forward Sweep Load Flow for Radial Distribution\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Backward/Forward Sweep Load Flow for Radial Distribution: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Backward/Forward Sweep Load Flow for Radial Distribution' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L15",
      "lectureNum": 15,
      "unit": "Module 2: Load Flow Studies",
      "title": "Comparison of Load Flow Methods & Sparsity Techniques",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Comparison of Load Flow Methods & Sparsity Techniques.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Comparison of Load Flow Methods & Sparsity Techniques.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Comparison of Load Flow Methods & Sparsity Techniques.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Comparison of Load Flow Methods & Sparsity Techniques. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Comparison of Load Flow Methods & Sparsity Techniques:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Comparison of Load Flow Methods & Sparsity Techniques has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Comparison of Load Flow Methods & Sparsity Techniques.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Comparison of Load Flow Methods & Sparsity Techniques\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Comparison of Load Flow Methods & Sparsity Techniques: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Comparison of Load Flow Methods & Sparsity Techniques' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L16",
      "lectureNum": 16,
      "unit": "Module 3: Symmetrical Fault Analysis",
      "title": "Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Symmetrical 3-Phase Faults: RL Circuit Dynamics & Transients' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L17",
      "lectureNum": 17,
      "unit": "Module 3: Symmetrical Fault Analysis",
      "title": "Symmetrical Fault Dynamics of Loaded Synchronous Generators",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Symmetrical Fault Dynamics of Loaded Synchronous Generators.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Symmetrical Fault Dynamics of Loaded Synchronous Generators.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Symmetrical Fault Dynamics of Loaded Synchronous Generators.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Symmetrical Fault Dynamics of Loaded Synchronous Generators. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Symmetrical Fault Dynamics of Loaded Synchronous Generators:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Symmetrical Fault Dynamics of Loaded Synchronous Generators has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Symmetrical Fault Dynamics of Loaded Synchronous Generators.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Symmetrical Fault Dynamics of Loaded Synchronous Generators\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Symmetrical Fault Dynamics of Loaded Synchronous Generators: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Symmetrical Fault Dynamics of Loaded Synchronous Generators' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L18",
      "lectureNum": 18,
      "unit": "Module 3: Symmetrical Fault Analysis",
      "title": "Internal Voltages under Transient & Subtransient Conditions",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Internal Voltages under Transient & Subtransient Conditions.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Internal Voltages under Transient & Subtransient Conditions.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Internal Voltages under Transient & Subtransient Conditions.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Internal Voltages under Transient & Subtransient Conditions. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Internal Voltages under Transient & Subtransient Conditions:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Internal Voltages under Transient & Subtransient Conditions has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Internal Voltages under Transient & Subtransient Conditions.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Internal Voltages under Transient & Subtransient Conditions\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Internal Voltages under Transient & Subtransient Conditions: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Internal Voltages under Transient & Subtransient Conditions' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L19",
      "lectureNum": 19,
      "unit": "Module 3: Symmetrical Fault Analysis",
      "title": "Symmetrical Fault Calculations using Thevenin Equivalent",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Symmetrical Fault Calculations using Thevenin Equivalent.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Symmetrical Fault Calculations using Thevenin Equivalent.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Symmetrical Fault Calculations using Thevenin Equivalent.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Symmetrical Fault Calculations using Thevenin Equivalent. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Symmetrical Fault Calculations using Thevenin Equivalent:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Symmetrical Fault Calculations using Thevenin Equivalent has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Symmetrical Fault Calculations using Thevenin Equivalent.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Symmetrical Fault Calculations using Thevenin Equivalent\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Symmetrical Fault Calculations using Thevenin Equivalent: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Symmetrical Fault Calculations using Thevenin Equivalent' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L20",
      "lectureNum": 20,
      "unit": "Module 3: Symmetrical Fault Analysis",
      "title": "Symmetrical Fault Calculations using Bus Impedance Matrix Zbus",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Symmetrical Fault Calculations using Bus Impedance Matrix Zbus.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Symmetrical Fault Calculations using Bus Impedance Matrix Zbus.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Symmetrical Fault Calculations using Bus Impedance Matrix Zbus.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Symmetrical Fault Calculations using Bus Impedance Matrix Zbus. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Symmetrical Fault Calculations using Bus Impedance Matrix Zbus:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Symmetrical Fault Calculations using Bus Impedance Matrix Zbus has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Symmetrical Fault Calculations using Bus Impedance Matrix Zbus.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Symmetrical Fault Calculations using Bus Impedance Matrix Zbus\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Symmetrical Fault Calculations using Bus Impedance Matrix Zbus: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Symmetrical Fault Calculations using Bus Impedance Matrix Zbus' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L21",
      "lectureNum": 21,
      "unit": "Module 3: Symmetrical Fault Analysis",
      "title": "Selection & Rating Specifications of Circuit Breakers",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Selection & Rating Specifications of Circuit Breakers.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Selection & Rating Specifications of Circuit Breakers.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Selection & Rating Specifications of Circuit Breakers.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Selection & Rating Specifications of Circuit Breakers. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Selection & Rating Specifications of Circuit Breakers:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Selection & Rating Specifications of Circuit Breakers has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Selection & Rating Specifications of Circuit Breakers.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Selection & Rating Specifications of Circuit Breakers\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Selection & Rating Specifications of Circuit Breakers: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Selection & Rating Specifications of Circuit Breakers' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L22",
      "lectureNum": 22,
      "unit": "Module 4: Symmetrical Components & Faults",
      "title": "Fundamentals of Symmetrical Components & Fortescue Transformation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Fundamentals of Symmetrical Components & Fortescue Transformation.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Fundamentals of Symmetrical Components & Fortescue Transformation.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Fundamentals of Symmetrical Components & Fortescue Transformation.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Fundamentals of Symmetrical Components & Fortescue Transformation. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Fundamentals of Symmetrical Components & Fortescue Transformation:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Fundamentals of Symmetrical Components & Fortescue Transformation has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Fundamentals of Symmetrical Components & Fortescue Transformation.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Fundamentals of Symmetrical Components & Fortescue Transformation\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Fundamentals of Symmetrical Components & Fortescue Transformation: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Fundamentals of Symmetrical Components & Fortescue Transformation' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L23",
      "lectureNum": 23,
      "unit": "Module 4: Symmetrical Components & Faults",
      "title": "Sequence Impedances & Networks of Synchronous Generators",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Sequence Impedances & Networks of Synchronous Generators.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Sequence Impedances & Networks of Synchronous Generators.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Sequence Impedances & Networks of Synchronous Generators.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Sequence Impedances & Networks of Synchronous Generators. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Sequence Impedances & Networks of Synchronous Generators:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Sequence Impedances & Networks of Synchronous Generators has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Sequence Impedances & Networks of Synchronous Generators.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Sequence Impedances & Networks of Synchronous Generators\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Sequence Impedances & Networks of Synchronous Generators: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Sequence Impedances & Networks of Synchronous Generators' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L24",
      "lectureNum": 24,
      "unit": "Module 4: Symmetrical Components & Faults",
      "title": "Sequence Impedances & Networks of Transformers & Grounding",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Sequence Impedances & Networks of Transformers & Grounding.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Sequence Impedances & Networks of Transformers & Grounding.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Sequence Impedances & Networks of Transformers & Grounding.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Sequence Impedances & Networks of Transformers & Grounding. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Sequence Impedances & Networks of Transformers & Grounding:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Sequence Impedances & Networks of Transformers & Grounding has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Sequence Impedances & Networks of Transformers & Grounding.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Sequence Impedances & Networks of Transformers & Grounding\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Sequence Impedances & Networks of Transformers & Grounding: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Sequence Impedances & Networks of Transformers & Grounding' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L25",
      "lectureNum": 25,
      "unit": "Module 4: Symmetrical Components & Faults",
      "title": "Sequence Networks of Transmission Lines & Static Loads",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Sequence Networks of Transmission Lines & Static Loads.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Sequence Networks of Transmission Lines & Static Loads.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Sequence Networks of Transmission Lines & Static Loads.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Sequence Networks of Transmission Lines & Static Loads. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Sequence Networks of Transmission Lines & Static Loads:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Sequence Networks of Transmission Lines & Static Loads has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Sequence Networks of Transmission Lines & Static Loads.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Sequence Networks of Transmission Lines & Static Loads\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Sequence Networks of Transmission Lines & Static Loads: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Sequence Networks of Transmission Lines & Static Loads' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L26",
      "lectureNum": 26,
      "unit": "Module 4: Symmetrical Components & Faults",
      "title": "Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Single Line-to-Ground (SLG) Fault Analysis & Sequence Network Interconnection' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L27",
      "lectureNum": 27,
      "unit": "Module 4: Symmetrical Components & Faults",
      "title": "Line-to-Line (LL) Fault Analysis & Sequence Interconnection",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Line-to-Line (LL) Fault Analysis & Sequence Interconnection.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Line-to-Line (LL) Fault Analysis & Sequence Interconnection.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Line-to-Line (LL) Fault Analysis & Sequence Interconnection.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Line-to-Line (LL) Fault Analysis & Sequence Interconnection. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Line-to-Line (LL) Fault Analysis & Sequence Interconnection:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Line-to-Line (LL) Fault Analysis & Sequence Interconnection has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Line-to-Line (LL) Fault Analysis & Sequence Interconnection.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Line-to-Line (LL) Fault Analysis & Sequence Interconnection\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Line-to-Line (LL) Fault Analysis & Sequence Interconnection: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Line-to-Line (LL) Fault Analysis & Sequence Interconnection' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L28",
      "lectureNum": 28,
      "unit": "Module 4: Symmetrical Components & Faults",
      "title": "Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Double Line-to-Ground (DLG) Fault Analysis & Sequence Interconnection' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L29",
      "lectureNum": 29,
      "unit": "Module 4: Symmetrical Components & Faults",
      "title": "Unsymmetrical Fault Analysis using Zbus Matrix",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Unsymmetrical Fault Analysis using Zbus Matrix.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Unsymmetrical Fault Analysis using Zbus Matrix.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Unsymmetrical Fault Analysis using Zbus Matrix.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Unsymmetrical Fault Analysis using Zbus Matrix. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Unsymmetrical Fault Analysis using Zbus Matrix:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Unsymmetrical Fault Analysis using Zbus Matrix has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Unsymmetrical Fault Analysis using Zbus Matrix.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Unsymmetrical Fault Analysis using Zbus Matrix\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Unsymmetrical Fault Analysis using Zbus Matrix: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Unsymmetrical Fault Analysis using Zbus Matrix' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L30",
      "lectureNum": 30,
      "unit": "Module 5: Power System Stability",
      "title": "Introduction to Power System Stability & Rotor Dynamics",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Introduction to Power System Stability & Rotor Dynamics.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Introduction to Power System Stability & Rotor Dynamics.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Introduction to Power System Stability & Rotor Dynamics.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Introduction to Power System Stability & Rotor Dynamics. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Introduction to Power System Stability & Rotor Dynamics:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Introduction to Power System Stability & Rotor Dynamics has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Introduction to Power System Stability & Rotor Dynamics.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Introduction to Power System Stability & Rotor Dynamics\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Introduction to Power System Stability & Rotor Dynamics: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Introduction to Power System Stability & Rotor Dynamics' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L31",
      "lectureNum": 31,
      "unit": "Module 5: Power System Stability",
      "title": "Derivation of Swing Equation & Power-Angle Curve",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Derivation of Swing Equation & Power-Angle Curve.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Derivation of Swing Equation & Power-Angle Curve.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Derivation of Swing Equation & Power-Angle Curve.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Derivation of Swing Equation & Power-Angle Curve. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Derivation of Swing Equation & Power-Angle Curve:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Derivation of Swing Equation & Power-Angle Curve has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Derivation of Swing Equation & Power-Angle Curve.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Derivation of Swing Equation & Power-Angle Curve\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Derivation of Swing Equation & Power-Angle Curve: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Derivation of Swing Equation & Power-Angle Curve' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L32",
      "lectureNum": 32,
      "unit": "Module 5: Power System Stability",
      "title": "Equal Area Criterion (EAC) for Sudden Power Application",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Equal Area Criterion (EAC) for Sudden Power Application.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Equal Area Criterion (EAC) for Sudden Power Application.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Equal Area Criterion (EAC) for Sudden Power Application.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Equal Area Criterion (EAC) for Sudden Power Application. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Equal Area Criterion (EAC) for Sudden Power Application:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Equal Area Criterion (EAC) for Sudden Power Application has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Equal Area Criterion (EAC) for Sudden Power Application.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Equal Area Criterion (EAC) for Sudden Power Application\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Equal Area Criterion (EAC) for Sudden Power Application: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Equal Area Criterion (EAC) for Sudden Power Application' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L33",
      "lectureNum": 33,
      "unit": "Module 5: Power System Stability",
      "title": "Equal Area Criterion for Faulted System & Critical Clearing Angle",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Equal Area Criterion for Faulted System & Critical Clearing Angle.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Equal Area Criterion for Faulted System & Critical Clearing Angle.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Equal Area Criterion for Faulted System & Critical Clearing Angle.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Equal Area Criterion for Faulted System & Critical Clearing Angle. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Equal Area Criterion for Faulted System & Critical Clearing Angle:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Equal Area Criterion for Faulted System & Critical Clearing Angle has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Equal Area Criterion for Faulted System & Critical Clearing Angle.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Equal Area Criterion for Faulted System & Critical Clearing Angle\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Equal Area Criterion for Faulted System & Critical Clearing Angle: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Equal Area Criterion for Faulted System & Critical Clearing Angle' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L34",
      "lectureNum": 34,
      "unit": "Module 5: Power System Stability",
      "title": "Numerical Solution of Swing Equation via Point-by-Point Method",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Numerical Solution of Swing Equation via Point-by-Point Method.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Numerical Solution of Swing Equation via Point-by-Point Method.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Numerical Solution of Swing Equation via Point-by-Point Method.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Numerical Solution of Swing Equation via Point-by-Point Method. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Numerical Solution of Swing Equation via Point-by-Point Method:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Numerical Solution of Swing Equation via Point-by-Point Method has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Numerical Solution of Swing Equation via Point-by-Point Method.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Numerical Solution of Swing Equation via Point-by-Point Method\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Numerical Solution of Swing Equation via Point-by-Point Method: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Numerical Solution of Swing Equation via Point-by-Point Method' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L35",
      "lectureNum": 35,
      "unit": "Module 5: Power System Stability",
      "title": "Small Signal Stability & Voltage Stability (P-V/Q-V Curves)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Small Signal Stability & Voltage Stability (P-V/Q-V Curves).",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Small Signal Stability & Voltage Stability (P-V/Q-V Curves).",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Small Signal Stability & Voltage Stability (P-V/Q-V Curves).",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Small Signal Stability & Voltage Stability (P-V/Q-V Curves). Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Small Signal Stability & Voltage Stability (P-V/Q-V Curves):\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Small Signal Stability & Voltage Stability (P-V/Q-V Curves) has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Small Signal Stability & Voltage Stability (P-V/Q-V Curves).",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Small Signal Stability & Voltage Stability (P-V/Q-V Curves)\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Small Signal Stability & Voltage Stability (P-V/Q-V Curves): Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Small Signal Stability & Voltage Stability (P-V/Q-V Curves)' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    },
    {
      "id": "EE2071_L36",
      "lectureNum": 36,
      "unit": "Module 5: Power System Stability",
      "title": "Power System Stability Enhancement Techniques & Course Summary",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power system modeling & single-line diagram foundations for Power System Stability Enhancement Techniques & Course Summary.",
        "theory": "10-30 min: Analytical derivation of network matrices, load flow equations, fault currents, or swing equations for Power System Stability Enhancement Techniques & Course Summary.",
        "numerical": "30-40 min: Quantitative problem solving for per-unit values, bus voltages, fault MVA, or critical clearing time under Power System Stability Enhancement Techniques & Course Summary.",
        "discussion": "40-50 min: Interactive Power System Analysis Suite Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Power System Stability Enhancement Techniques & Course Summary. Network per-unit conversions, Ybus and Zbus matrix building, non-linear load flow algorithms, symmetrical component transformations, fault current calculations, and transient stability analysis.",
        "equations": [
          "Z_{pu}^{new} = Z_{pu}^{old} \\times \\left(\\frac{V_{base}^{old}}{V_{base}^{new}}\\right)^2 \\times \\left(\\frac{S_{base}^{new}}{S_{base}^{old}}\\right)",
          "I_f = \\frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad P_i = \\sum_{j=1}^N |V_i||V_j||Y_{ij}| \\cos(\\theta_{ij} - \\delta_i + \\delta_j)",
          "M \\frac{d^2 \\delta}{dt^2} = P_m - P_e = P_m - P_{max} \\sin \\delta"
        ],
        "derivation": "First-Principles Derivation for Power System Stability Enhancement Techniques & Course Summary:\n1. Formulate admittance/impedance matrix relations Ybus * V = I or Zbus * I = V.\n2. Apply symmetrical component transformation matrix A to decouple unbalanced 3-phase networks.\n3. Formulate sequence networks (Positive, Negative, Zero) and connect at fault point based on boundary conditions.\n4. Apply Swing Equation and Equal Area Criterion to compute critical clearing angle delta_cc.",
        "solvedProblem": {
          "statement": "A 3-phase transmission grid operating under conditions related to Power System Stability Enhancement Techniques & Course Summary has a 100 MVA, 11 kV synchronous generator with subtransient reactance Xd'' = 0.15 pu connected to a transformer rated 100 MVA, 11/132 kV with leakage reactance X_T = 0.10 pu. Calculate the fault current and short-circuit MVA for a solid 3-phase fault at the 132 kV transformer secondary bus.",
          "solution": "Step 1: Total per-unit impedance to fault Z_total = Xd'' + X_T = j0.15 + j0.10 = j0.25 pu.\nStep 2: Subtransient fault current in pu I_f,pu = V_f / Z_total = 1.0 / j0.25 = -j4.0 pu.\nStep 3: Base current on 132 kV side I_base = S_base / (sqrt(3) * V_base) = 100 MVA / (sqrt(3) * 132 kV) = 437.4 A.\nStep 4: Actual fault current I_f = 4.0 * 437.4 A = 1749.5 A.\nStep 5: Short Circuit MVA = S_base / |Z_total| = 100 MVA / 0.25 = 400 MVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate power network matrices and analytical equations for Power System Stability Enhancement Techniques & Course Summary.",
          "Execute load flow iterations, symmetrical component calculations, and fault analysis.",
          "Assess transient stability and voltage stability of interconnected grid systems."
        ],
        "whiteboardPlan": "[Left Board]: SLD & Sequence Network Diagrams for Power System Stability Enhancement Techniques & Course Summary\n[Center Board]: Matrix Formulations & Mathematical Derivations\n[Right Board]: Solved Grid Numerical & Sequence Table",
        "misconceptions": "Common Misconception in Power System Stability Enhancement Techniques & Course Summary: Students often forget to include transformer neutral grounding impedance (3*Zn) in the zero-sequence network, or confuse bus voltage magnitude constraints at PV buses during load flow iterations.",
        "textbookRef": "Hadi Saadat (Power System Analysis) Ch 6-11; Grainger & Stevenson Ch 9-13; C.L. Wadhwa Ch 8-12.",
        "assessmentQuestion": "Construct the sequence network topology for 'Power System Stability Enhancement Techniques & Course Summary' under a single line-to-ground fault. Calculate the fault current when ground impedance Zf = j0.05 pu."
      }
    }
  ],
  "EE3011": [
    {
      "id": "EE3011_L01",
      "lectureNum": 1,
      "unit": "Module 1: Semiconductor Devices",
      "title": "Introduction to Power Electronics & Power Switch Losses",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Introduction to Power Electronics & Power Switch Losses.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Introduction to Power Electronics & Power Switch Losses.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Introduction to Power Electronics & Power Switch Losses.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Introduction to Power Electronics & Power Switch Losses. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Introduction to Power Electronics & Power Switch Losses:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Introduction to Power Electronics & Power Switch Losses has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Introduction to Power Electronics & Power Switch Losses.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Introduction to Power Electronics & Power Switch Losses: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Introduction to Power Electronics & Power Switch Losses', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L02",
      "lectureNum": 2,
      "unit": "Module 1: Semiconductor Devices",
      "title": "Physics, Layer Structure & Two-Transistor Analogy of SCR",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Physics, Layer Structure & Two-Transistor Analogy of SCR.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Physics, Layer Structure & Two-Transistor Analogy of SCR.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Physics, Layer Structure & Two-Transistor Analogy of SCR.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Physics, Layer Structure & Two-Transistor Analogy of SCR. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Physics, Layer Structure & Two-Transistor Analogy of SCR:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Physics, Layer Structure & Two-Transistor Analogy of SCR has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Physics, Layer Structure & Two-Transistor Analogy of SCR.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Physics, Layer Structure & Two-Transistor Analogy of SCR: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Physics, Layer Structure & Two-Transistor Analogy of SCR', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L03",
      "lectureNum": 3,
      "unit": "Module 1: Semiconductor Devices",
      "title": "Static V-I Characteristics of SCR, Latching & Holding Current",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Static V-I Characteristics of SCR, Latching & Holding Current.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Static V-I Characteristics of SCR, Latching & Holding Current.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Static V-I Characteristics of SCR, Latching & Holding Current.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Static V-I Characteristics of SCR, Latching & Holding Current. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Static V-I Characteristics of SCR, Latching & Holding Current:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Static V-I Characteristics of SCR, Latching & Holding Current has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Static V-I Characteristics of SCR, Latching & Holding Current.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Static V-I Characteristics of SCR, Latching & Holding Current: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Static V-I Characteristics of SCR, Latching & Holding Current', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L04",
      "lectureNum": 4,
      "unit": "Module 1: Semiconductor Devices",
      "title": "Power MOSFET & IGBT Physics, Structures & Characteristics",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Power MOSFET & IGBT Physics, Structures & Characteristics.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Power MOSFET & IGBT Physics, Structures & Characteristics.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Power MOSFET & IGBT Physics, Structures & Characteristics.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Power MOSFET & IGBT Physics, Structures & Characteristics. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Power MOSFET & IGBT Physics, Structures & Characteristics:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Power MOSFET & IGBT Physics, Structures & Characteristics has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Power MOSFET & IGBT Physics, Structures & Characteristics.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Power MOSFET & IGBT Physics, Structures & Characteristics: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Power MOSFET & IGBT Physics, Structures & Characteristics', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L05",
      "lectureNum": 5,
      "unit": "Module 1: Semiconductor Devices",
      "title": "GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN).",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN).",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN).",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN). Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN):\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN) has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN).",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN): Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'GTO, TRIAC, MCT & Wide Bandgap Devices (SiC & GaN)', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L06",
      "lectureNum": 6,
      "unit": "Module 1: Semiconductor Devices",
      "title": "Natural & Forced Commutation Techniques (Classes A, B, C)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Natural & Forced Commutation Techniques (Classes A, B, C).",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Natural & Forced Commutation Techniques (Classes A, B, C).",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Natural & Forced Commutation Techniques (Classes A, B, C).",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Natural & Forced Commutation Techniques (Classes A, B, C). Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Natural & Forced Commutation Techniques (Classes A, B, C):\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Natural & Forced Commutation Techniques (Classes A, B, C) has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Natural & Forced Commutation Techniques (Classes A, B, C).",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Natural & Forced Commutation Techniques (Classes A, B, C): Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Natural & Forced Commutation Techniques (Classes A, B, C)', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L07",
      "lectureNum": 7,
      "unit": "Module 1: Semiconductor Devices",
      "title": "Forced Commutation Techniques (Classes D, E, F) & Turn-off Time",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Forced Commutation Techniques (Classes D, E, F) & Turn-off Time.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Forced Commutation Techniques (Classes D, E, F) & Turn-off Time.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Forced Commutation Techniques (Classes D, E, F) & Turn-off Time.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Forced Commutation Techniques (Classes D, E, F) & Turn-off Time. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Forced Commutation Techniques (Classes D, E, F) & Turn-off Time:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Forced Commutation Techniques (Classes D, E, F) & Turn-off Time has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Forced Commutation Techniques (Classes D, E, F) & Turn-off Time.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Forced Commutation Techniques (Classes D, E, F) & Turn-off Time: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Forced Commutation Techniques (Classes D, E, F) & Turn-off Time', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L08",
      "lectureNum": 8,
      "unit": "Module 1: Semiconductor Devices",
      "title": "Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L09",
      "lectureNum": 9,
      "unit": "Module 1: Semiconductor Devices",
      "title": "Protection of Power Devices: dv/dt Snubbers & di/dt Inductors",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Protection of Power Devices: dv/dt Snubbers & di/dt Inductors.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Protection of Power Devices: dv/dt Snubbers & di/dt Inductors.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Protection of Power Devices: dv/dt Snubbers & di/dt Inductors.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Protection of Power Devices: dv/dt Snubbers & di/dt Inductors. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Protection of Power Devices: dv/dt Snubbers & di/dt Inductors:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Protection of Power Devices: dv/dt Snubbers & di/dt Inductors has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Protection of Power Devices: dv/dt Snubbers & di/dt Inductors.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Protection of Power Devices: dv/dt Snubbers & di/dt Inductors: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Protection of Power Devices: dv/dt Snubbers & di/dt Inductors', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L10",
      "lectureNum": 10,
      "unit": "Module 1: Semiconductor Devices",
      "title": "Heat Sink Design, Thermal Resistance Networks & Loss Analysis",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Heat Sink Design, Thermal Resistance Networks & Loss Analysis.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Heat Sink Design, Thermal Resistance Networks & Loss Analysis.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Heat Sink Design, Thermal Resistance Networks & Loss Analysis.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Heat Sink Design, Thermal Resistance Networks & Loss Analysis. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Heat Sink Design, Thermal Resistance Networks & Loss Analysis:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Heat Sink Design, Thermal Resistance Networks & Loss Analysis has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Heat Sink Design, Thermal Resistance Networks & Loss Analysis.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Heat Sink Design, Thermal Resistance Networks & Loss Analysis: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Heat Sink Design, Thermal Resistance Networks & Loss Analysis', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L11",
      "lectureNum": 11,
      "unit": "Module 2: AC-DC Controlled Converters",
      "title": "1-Phase Half-Wave Controlled Rectifier (R & RL Loads)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for 1-Phase Half-Wave Controlled Rectifier (R & RL Loads).",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for 1-Phase Half-Wave Controlled Rectifier (R & RL Loads).",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under 1-Phase Half-Wave Controlled Rectifier (R & RL Loads).",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of 1-Phase Half-Wave Controlled Rectifier (R & RL Loads). Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for 1-Phase Half-Wave Controlled Rectifier (R & RL Loads):\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to 1-Phase Half-Wave Controlled Rectifier (R & RL Loads) has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for 1-Phase Half-Wave Controlled Rectifier (R & RL Loads).",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in 1-Phase Half-Wave Controlled Rectifier (R & RL Loads): Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in '1-Phase Half-Wave Controlled Rectifier (R & RL Loads)', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L12",
      "lectureNum": 12,
      "unit": "Module 2: AC-DC Controlled Converters",
      "title": "1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for 1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for 1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under 1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of 1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for 1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to 1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for 1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in 1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in '1-Phase Controlled Rectifier with Freewheeling Diode & RLE Load', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L13",
      "lectureNum": 13,
      "unit": "Module 2: AC-DC Controlled Converters",
      "title": "1-Phase Full-Wave Fully-Controlled Bridge Converter",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for 1-Phase Full-Wave Fully-Controlled Bridge Converter.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for 1-Phase Full-Wave Fully-Controlled Bridge Converter.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under 1-Phase Full-Wave Fully-Controlled Bridge Converter.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of 1-Phase Full-Wave Fully-Controlled Bridge Converter. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for 1-Phase Full-Wave Fully-Controlled Bridge Converter:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to 1-Phase Full-Wave Fully-Controlled Bridge Converter has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for 1-Phase Full-Wave Fully-Controlled Bridge Converter.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in 1-Phase Full-Wave Fully-Controlled Bridge Converter: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in '1-Phase Full-Wave Fully-Controlled Bridge Converter', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L14",
      "lectureNum": 14,
      "unit": "Module 2: AC-DC Controlled Converters",
      "title": "1-Phase Half-Controlled Bridge Converter (Semi-Converter)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for 1-Phase Half-Controlled Bridge Converter (Semi-Converter).",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for 1-Phase Half-Controlled Bridge Converter (Semi-Converter).",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under 1-Phase Half-Controlled Bridge Converter (Semi-Converter).",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of 1-Phase Half-Controlled Bridge Converter (Semi-Converter). Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for 1-Phase Half-Controlled Bridge Converter (Semi-Converter):\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to 1-Phase Half-Controlled Bridge Converter (Semi-Converter) has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for 1-Phase Half-Controlled Bridge Converter (Semi-Converter).",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in 1-Phase Half-Controlled Bridge Converter (Semi-Converter): Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in '1-Phase Half-Controlled Bridge Converter (Semi-Converter)', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L15",
      "lectureNum": 15,
      "unit": "Module 2: AC-DC Controlled Converters",
      "title": "3-Phase Fully-Controlled 6-Pulse Bridge Converter",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for 3-Phase Fully-Controlled 6-Pulse Bridge Converter.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for 3-Phase Fully-Controlled 6-Pulse Bridge Converter.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under 3-Phase Fully-Controlled 6-Pulse Bridge Converter.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of 3-Phase Fully-Controlled 6-Pulse Bridge Converter. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for 3-Phase Fully-Controlled 6-Pulse Bridge Converter:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to 3-Phase Fully-Controlled 6-Pulse Bridge Converter has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for 3-Phase Fully-Controlled 6-Pulse Bridge Converter.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in 3-Phase Fully-Controlled 6-Pulse Bridge Converter: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in '3-Phase Fully-Controlled 6-Pulse Bridge Converter', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L16",
      "lectureNum": 16,
      "unit": "Module 2: AC-DC Controlled Converters",
      "title": "Effect of Source Inductance (Ls) & Overlap Angle (gamma)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Effect of Source Inductance (Ls) & Overlap Angle (gamma).",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Effect of Source Inductance (Ls) & Overlap Angle (gamma).",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Effect of Source Inductance (Ls) & Overlap Angle (gamma).",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Effect of Source Inductance (Ls) & Overlap Angle (gamma). Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Effect of Source Inductance (Ls) & Overlap Angle (gamma):\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Effect of Source Inductance (Ls) & Overlap Angle (gamma) has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Effect of Source Inductance (Ls) & Overlap Angle (gamma).",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Effect of Source Inductance (Ls) & Overlap Angle (gamma): Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Effect of Source Inductance (Ls) & Overlap Angle (gamma)', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L17",
      "lectureNum": 17,
      "unit": "Module 2: AC-DC Controlled Converters",
      "title": "Dual Converters: Circulating & Non-Circulating Modes",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Dual Converters: Circulating & Non-Circulating Modes.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Dual Converters: Circulating & Non-Circulating Modes.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Dual Converters: Circulating & Non-Circulating Modes.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Dual Converters: Circulating & Non-Circulating Modes. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Dual Converters: Circulating & Non-Circulating Modes:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Dual Converters: Circulating & Non-Circulating Modes has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Dual Converters: Circulating & Non-Circulating Modes.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Dual Converters: Circulating & Non-Circulating Modes: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Dual Converters: Circulating & Non-Circulating Modes', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L18",
      "lectureNum": 18,
      "unit": "Module 3: Inverters (DC-AC Converters)",
      "title": "Introduction to Inverters: 1-Phase Half & Full Bridge VSI",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Introduction to Inverters: 1-Phase Half & Full Bridge VSI.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Introduction to Inverters: 1-Phase Half & Full Bridge VSI.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Introduction to Inverters: 1-Phase Half & Full Bridge VSI.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Introduction to Inverters: 1-Phase Half & Full Bridge VSI. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Introduction to Inverters: 1-Phase Half & Full Bridge VSI:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Introduction to Inverters: 1-Phase Half & Full Bridge VSI has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Introduction to Inverters: 1-Phase Half & Full Bridge VSI.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Introduction to Inverters: 1-Phase Half & Full Bridge VSI: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Introduction to Inverters: 1-Phase Half & Full Bridge VSI', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L19",
      "lectureNum": 19,
      "unit": "Module 3: Inverters (DC-AC Converters)",
      "title": "Fourier Analysis of Inverter Output Voltages & THD Calculation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Fourier Analysis of Inverter Output Voltages & THD Calculation.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Fourier Analysis of Inverter Output Voltages & THD Calculation.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Fourier Analysis of Inverter Output Voltages & THD Calculation.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Fourier Analysis of Inverter Output Voltages & THD Calculation. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Fourier Analysis of Inverter Output Voltages & THD Calculation:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Fourier Analysis of Inverter Output Voltages & THD Calculation has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Fourier Analysis of Inverter Output Voltages & THD Calculation.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Fourier Analysis of Inverter Output Voltages & THD Calculation: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Fourier Analysis of Inverter Output Voltages & THD Calculation', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L20",
      "lectureNum": 20,
      "unit": "Module 3: Inverters (DC-AC Converters)",
      "title": "3-Phase VSI: 180-Degree Conduction Mode Analysis",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for 3-Phase VSI: 180-Degree Conduction Mode Analysis.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for 3-Phase VSI: 180-Degree Conduction Mode Analysis.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under 3-Phase VSI: 180-Degree Conduction Mode Analysis.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of 3-Phase VSI: 180-Degree Conduction Mode Analysis. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for 3-Phase VSI: 180-Degree Conduction Mode Analysis:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to 3-Phase VSI: 180-Degree Conduction Mode Analysis has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for 3-Phase VSI: 180-Degree Conduction Mode Analysis.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in 3-Phase VSI: 180-Degree Conduction Mode Analysis: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in '3-Phase VSI: 180-Degree Conduction Mode Analysis', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L21",
      "lectureNum": 21,
      "unit": "Module 3: Inverters (DC-AC Converters)",
      "title": "3-Phase VSI: 120-Degree Conduction Mode Analysis",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for 3-Phase VSI: 120-Degree Conduction Mode Analysis.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for 3-Phase VSI: 120-Degree Conduction Mode Analysis.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under 3-Phase VSI: 120-Degree Conduction Mode Analysis.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of 3-Phase VSI: 120-Degree Conduction Mode Analysis. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for 3-Phase VSI: 120-Degree Conduction Mode Analysis:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to 3-Phase VSI: 120-Degree Conduction Mode Analysis has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for 3-Phase VSI: 120-Degree Conduction Mode Analysis.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in 3-Phase VSI: 120-Degree Conduction Mode Analysis: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in '3-Phase VSI: 120-Degree Conduction Mode Analysis', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L22",
      "lectureNum": 22,
      "unit": "Module 3: Inverters (DC-AC Converters)",
      "title": "Voltage Control in Inverters: Single & Multiple PWM",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Voltage Control in Inverters: Single & Multiple PWM.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Voltage Control in Inverters: Single & Multiple PWM.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Voltage Control in Inverters: Single & Multiple PWM.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Voltage Control in Inverters: Single & Multiple PWM. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Voltage Control in Inverters: Single & Multiple PWM:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Voltage Control in Inverters: Single & Multiple PWM has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Voltage Control in Inverters: Single & Multiple PWM.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Voltage Control in Inverters: Single & Multiple PWM: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Voltage Control in Inverters: Single & Multiple PWM', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L23",
      "lectureNum": 23,
      "unit": "Module 3: Inverters (DC-AC Converters)",
      "title": "Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Sinusoidal Pulse Width Modulation (SPWM): ma and mf Indices', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L24",
      "lectureNum": 24,
      "unit": "Module 3: Inverters (DC-AC Converters)",
      "title": "Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Advanced PWM: Unipolar PWM, Bipolar PWM & SHE PWM', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L25",
      "lectureNum": 25,
      "unit": "Module 3: Inverters (DC-AC Converters)",
      "title": "Current Source Inverters (CSI): Topologies & Operation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Current Source Inverters (CSI): Topologies & Operation.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Current Source Inverters (CSI): Topologies & Operation.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Current Source Inverters (CSI): Topologies & Operation.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Current Source Inverters (CSI): Topologies & Operation. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Current Source Inverters (CSI): Topologies & Operation:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Current Source Inverters (CSI): Topologies & Operation has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Current Source Inverters (CSI): Topologies & Operation.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Current Source Inverters (CSI): Topologies & Operation: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Current Source Inverters (CSI): Topologies & Operation', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L26",
      "lectureNum": 26,
      "unit": "Module 4: DC-DC Converters (Choppers)",
      "title": "Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Fundamentals of DC-DC Converters: Volt-Sec & Charge-Sec Balance', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L27",
      "lectureNum": 27,
      "unit": "Module 4: DC-DC Converters (Choppers)",
      "title": "Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Buck Converter (Step-Down): Operating Modes & CCM Voltage Gain', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L28",
      "lectureNum": 28,
      "unit": "Module 4: DC-DC Converters (Choppers)",
      "title": "Buck Converter Design: Component Sizing & Critical Inductance",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Buck Converter Design: Component Sizing & Critical Inductance.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Buck Converter Design: Component Sizing & Critical Inductance.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Buck Converter Design: Component Sizing & Critical Inductance.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Buck Converter Design: Component Sizing & Critical Inductance. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Buck Converter Design: Component Sizing & Critical Inductance:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Buck Converter Design: Component Sizing & Critical Inductance has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Buck Converter Design: Component Sizing & Critical Inductance.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Buck Converter Design: Component Sizing & Critical Inductance: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Buck Converter Design: Component Sizing & Critical Inductance', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L29",
      "lectureNum": 29,
      "unit": "Module 4: DC-DC Converters (Choppers)",
      "title": "Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Boost Converter (Step-Up): Operating Modes & CCM Voltage Gain', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L30",
      "lectureNum": 30,
      "unit": "Module 4: DC-DC Converters (Choppers)",
      "title": "Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Buck-Boost Converter (Inverting): Circuit & CCM Voltage Gain', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L31",
      "lectureNum": 31,
      "unit": "Module 4: DC-DC Converters (Choppers)",
      "title": "Advanced DC-DC Converters: Cuk Converter & SEPIC Converter",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Advanced DC-DC Converters: Cuk Converter & SEPIC Converter.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Advanced DC-DC Converters: Cuk Converter & SEPIC Converter.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Advanced DC-DC Converters: Cuk Converter & SEPIC Converter.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Advanced DC-DC Converters: Cuk Converter & SEPIC Converter. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Advanced DC-DC Converters: Cuk Converter & SEPIC Converter:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Advanced DC-DC Converters: Cuk Converter & SEPIC Converter has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Advanced DC-DC Converters: Cuk Converter & SEPIC Converter.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Advanced DC-DC Converters: Cuk Converter & SEPIC Converter: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Advanced DC-DC Converters: Cuk Converter & SEPIC Converter', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L32",
      "lectureNum": 32,
      "unit": "Module 5: AC Controllers & SMPS",
      "title": "AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'AC Voltage Controllers: 1-Phase Phase Control with R & RL Loads', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L33",
      "lectureNum": 33,
      "unit": "Module 5: AC Controllers & SMPS",
      "title": "Cycloconverters: 1-Phase Step-Down Topology & Operation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Cycloconverters: 1-Phase Step-Down Topology & Operation.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Cycloconverters: 1-Phase Step-Down Topology & Operation.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Cycloconverters: 1-Phase Step-Down Topology & Operation.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Cycloconverters: 1-Phase Step-Down Topology & Operation. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Cycloconverters: 1-Phase Step-Down Topology & Operation:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Cycloconverters: 1-Phase Step-Down Topology & Operation has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Cycloconverters: 1-Phase Step-Down Topology & Operation.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Cycloconverters: 1-Phase Step-Down Topology & Operation: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Cycloconverters: 1-Phase Step-Down Topology & Operation', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L34",
      "lectureNum": 34,
      "unit": "Module 5: AC Controllers & SMPS",
      "title": "Switched-Mode Power Supplies: Isolated Flyback Converter",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Switched-Mode Power Supplies: Isolated Flyback Converter.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Switched-Mode Power Supplies: Isolated Flyback Converter.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Switched-Mode Power Supplies: Isolated Flyback Converter.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Switched-Mode Power Supplies: Isolated Flyback Converter. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Switched-Mode Power Supplies: Isolated Flyback Converter:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Switched-Mode Power Supplies: Isolated Flyback Converter has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Switched-Mode Power Supplies: Isolated Flyback Converter.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Switched-Mode Power Supplies: Isolated Flyback Converter: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Switched-Mode Power Supplies: Isolated Flyback Converter', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L35",
      "lectureNum": 35,
      "unit": "Module 5: AC Controllers & SMPS",
      "title": "Switched-Mode Power Supplies: Isolated Forward Converter",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Switched-Mode Power Supplies: Isolated Forward Converter.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Switched-Mode Power Supplies: Isolated Forward Converter.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Switched-Mode Power Supplies: Isolated Forward Converter.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Switched-Mode Power Supplies: Isolated Forward Converter. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Switched-Mode Power Supplies: Isolated Forward Converter:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Switched-Mode Power Supplies: Isolated Forward Converter has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Switched-Mode Power Supplies: Isolated Forward Converter.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Switched-Mode Power Supplies: Isolated Forward Converter: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Switched-Mode Power Supplies: Isolated Forward Converter', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    },
    {
      "id": "EE3011_L36",
      "lectureNum": 36,
      "unit": "Module 5: AC Controllers & SMPS",
      "title": "Resonant DC-DC Converters (ZVS & ZCS) & Course Summary",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of power semiconductor switching physics & background for Resonant DC-DC Converters (ZVS & ZCS) & Course Summary.",
        "theory": "10-30 min: Analytical derivation of output voltage waveforms, switching losses, and control transfer functions for Resonant DC-DC Converters (ZVS & ZCS) & Course Summary.",
        "numerical": "30-40 min: Quantitative problem solving for RMS/DC voltages, ripple currents, efficiency, and component ratings under Resonant DC-DC Converters (ZVS & ZCS) & Course Summary.",
        "discussion": "40-50 min: Interactive Power Electronics Workbench Canvas visual simulation & student Q&A."
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive study of Resonant DC-DC Converters (ZVS & ZCS) & Course Summary. Operation of power semiconductor switches (SCR, MOSFET, IGBT), phase-controlled rectifiers, DC-DC choppers, voltage/current source inverters, and PWM modulation strategies.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\cos \\alpha, \\quad V_o = D V_{in} \\quad (\\text{Buck}), \\quad V_o = \\frac{V_{in}}{1 - D} \\quad (\\text{Boost})",
          "v_o(t) = \\sum_{n=1,3,5...}^\\infty \\frac{4 V_{dc}}{n \\pi} \\sin(n \\omega t), \\quad THD = \\frac{\\sqrt{V_{rms}^2 - V_1^2}}{V_1}",
          "\\Delta I_L = \\frac{V_{in} D}{f_s L}, \\quad P_{loss} = I_{rms}^2 R_{on} + V_{ds} I_d f_s (t_r + t_f)"
        ],
        "derivation": "First-Principles Derivation for Resonant DC-DC Converters (ZVS & ZCS) & Course Summary:\n1. Draw circuit schematic and define semiconductor switching states over a full switching period T_s.\n2. Apply Volt-Second balance on inductors (integral vL dt = 0) and Charge-Second balance on capacitors (integral iC dt = 0).\n3. Integrate output voltage waveform v_o(t) over conduction angle alpha or duty cycle D to find average V_dc and RMS V_rms.\n4. Perform Fourier series breakdown to calculate total harmonic distortion THD and fundamental component magnitude.",
        "solvedProblem": {
          "statement": "A DC-DC Buck converter operating under conditions related to Resonant DC-DC Converters (ZVS & ZCS) & Course Summary has input voltage Vin = 48 V, switching frequency fs = 100 kHz, output voltage Vo = 12 V, and supplies a load current Io = 5 A. Assuming ideal components, calculate the required duty ratio D, minimum inductance L for maximum inductor current ripple delta_IL = 20% of Io, and output filter capacitance C for output voltage ripple delta_Vo = 1% of Vo.",
          "solution": "Step 1: Duty ratio D = Vo / Vin = 12 / 48 = 0.25 (25%).\nStep 2: Allowable inductor ripple delta_IL = 0.20 * 5 A = 1.0 A.\nStep 3: Inductance L = (Vin - Vo) * D / (fs * delta_IL) = (48 - 12) * 0.25 / (100,000 * 1.0) = 36 * 0.25 / 100,000 = 90 uH.\nStep 4: Allowable voltage ripple delta_Vo = 0.01 * 12 V = 0.12 V.\nStep 5: Output capacitance C = delta_IL / (8 * fs * delta_Vo) = 1.0 / (8 * 100,000 * 0.12) = 1.0 / 96,000 = 10.42 uF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze the switching topologies and operational modes for Resonant DC-DC Converters (ZVS & ZCS) & Course Summary.",
          "Derive mathematical expressions for average/RMS voltages, ripple components, and THD.",
          "Design power converter circuits including L-C filter components and gate drivers."
        ],
        "whiteboardPlan": "[Left Board]: Converter Topology Schematic & Switching States\n[Center Board]: Voltage/Current Waveforms & Mathematical Derivations\n[Right Board]: Worked Converter Design Numerical & Component Specs",
        "misconceptions": "Common Misconception in Resonant DC-DC Converters (ZVS & ZCS) & Course Summary: Students often forget that inductor current cannot change instantaneously, leading to incorrect switching state transitions, or miscalculate Fourier fundamental component for PWM waveforms.",
        "textbookRef": "Dr. P.S. Bimbhra (Power Electronics) Ch 4-8; Ned Mohan, Undeland & Robbins Ch 5-8; Muhammad H. Rashid Ch 3-7.",
        "assessmentQuestion": "For the converter configuration in 'Resonant DC-DC Converters (ZVS & ZCS) & Course Summary', derive the voltage transfer ratio V_o/V_in in Continuous Conduction Mode (CCM). Calculate the critical inductance L_crit required to maintain CCM at 10% load."
      }
    }
  ]
};
