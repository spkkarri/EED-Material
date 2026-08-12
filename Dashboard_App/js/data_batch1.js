window.EEE_DATA_BATCH1 = {
  "EE1011": [
    {
      "id": "EE1011_L01",
      "lectureNum": 1,
      "unit": "Unit 1: Basic Circuit Elements & Laws",
      "title": "Introduction to Circuit Elements & Fundamental Conservation Laws",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Introduction to Circuit Elements & Fundamental Conservation Laws",
        "theory": "10-30 min: Derivation and mathematical formulation of Introduction to Circuit Elements & Fundamental Conservation Laws",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Charge, current, voltage, power, and energy relations; conservation of charge and energy.",
        "equations": [
          "i(t) = \\frac{dq(t)}{dt}",
          "v(t) = \\frac{dw(t)}{dq}",
          "p(t) = v(t)i(t) = \\frac{dw(t)}{dt}",
          "w(t) = \\int_{-\\infty}^{t} p(\\tau) d\\tau"
        ],
        "derivation": "Derivation of KCL from principle of charge conservation in a closed Gaussian surface enclosing a circuit node (\\oint \\mathbf{J} \\cdot d\\mathbf{A} + \\frac{\\partial Q}{\\partial t} = 0) and KVL from electrostatic conservative field property (\\oint \\mathbf{E} \\cdot d\\mathbf{l} = 0).",
        "solvedProblem": {
          "statement": "A device passes a current i(t) = 5\\cos(100\\pi t) A when a voltage v(t) = 12\\sin(100\\pi t) V is applied. Calculate instantaneous power at t = 2.5 ms and total energy delivered in 10 ms.",
          "solution": "At t = 2.5 ms, 100\\pi t = 0.25\\pi rad (45 deg). i(2.5ms) = 5\\cos(45) = 3.535 A, v(2.5ms) = 12\\sin(45) = 8.485 V. p(2.5ms) = 3.535 * 8.485 = 30.0 W. Energy W = \\int_0^{0.01} 60\\sin(200\\pi t) dt = [-60/(200\\pi) \\cos(200\\pi t)]_0^{0.01} = \\frac{60}{200\\pi}(1 - 1) = 0 J (pure reactive power cycle)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Understand fundamental circuit variables q, i, v, p, w",
          "Derive KCL and KVL from EM field theory"
        ],
        "whiteboardPlan": "Left: Charge & Energy Definitions | Center: KCL/KVL Derivations | Right: Solved Power Calculation",
        "misconceptions": "Students often confuse power absorbed vs power supplied based on passive sign convention.",
        "textbookRef": "Hayt & Kemmerly Ch. 2, Sadiku Ch. 1",
        "assessmentQuestion": "A 12V battery delivers 2A for 5 hours. Calculate total charge passed in Coulombs and energy in Joules."
      }
    },
    {
      "id": "EE1011_L02",
      "lectureNum": 2,
      "unit": "Unit 1: Basic Circuit Elements & Laws",
      "title": "Independent & Dependent Voltage/Current Sources & Source Transformations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Independent & Dependent Voltage/Current Sources & Source Transformations",
        "theory": "10-30 min: Derivation and mathematical formulation of Independent & Dependent Voltage/Current Sources & Source Transformations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Ideal vs practical sources, VCVS, VCCS, CCVS, CCCS, and source equivalence conditions.",
        "equations": [
          "V_s = I_s \\cdot R_{eq}",
          "R_{series} = R_{parallel} = R_s"
        ],
        "derivation": "Equivalence proof between Voltage source V_s with series resistance R_s and Current source I_s = V_s/R_s with parallel resistance R_s by matching terminal I-V characteristics: V_L = V_s - I_L R_s vs V_L = (I_s - I_L) R_s.",
        "solvedProblem": {
          "statement": "Transform a 20V source in series with 4 ohms into a parallel current source. Then find the current delivered to a load resistor R_L = 6 ohms.",
          "solution": "I_s = V_s / R_s = 20V / 4 ohms = 5A in parallel with 4 ohms. Using current divider for R_L = 6 ohms: I_L = 5 * (4 / (4 + 6)) = 5 * (0.4) = 2.0 A. Verification via original circuit: I_L = 20 / (4 + 6) = 2.0 A. Matches exactly."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Distinguish between independent and 4 types of dependent sources",
          "Perform source transformations"
        ],
        "whiteboardPlan": "Left: 4 Dependent Source Types | Center: Source Transformation Equivalence | Right: Load Current Problem",
        "misconceptions": "Thinking dependent sources can be deactivated like independent sources during superposition.",
        "textbookRef": "Hayt & Kemmerly Ch. 3, Alexander & Sadiku Ch. 2",
        "assessmentQuestion": "Convert a 3A current source in parallel with 10 ohms into an equivalent voltage source."
      }
    },
    {
      "id": "EE1011_L03",
      "lectureNum": 3,
      "unit": "Unit 1: Basic Circuit Elements & Laws",
      "title": "Kirchhoff's Current Law (KCL) & Nodal Analysis with Dependent Sources",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Kirchhoff's Current Law (KCL) & Nodal Analysis with Dependent Sources",
        "theory": "10-30 min: Derivation and mathematical formulation of Kirchhoff's Current Law (KCL) & Nodal Analysis with Dependent Sources",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Systematic nodal analysis, reference node selection, constraint equations for supernodes.",
        "equations": [
          "\\sum_{k=1}^N I_k = 0",
          "\\frac{V_i - V_j}{R_{ij}} + \\dots = 0"
        ],
        "derivation": "Systematic derivation of node voltage equations matrix [Y][V] = [I] for an N-node network with controlled sources by applying KCL at non-reference nodes and incorporating auxiliary constraint equations for dependent controlling variables.",
        "solvedProblem": {
          "statement": "In a 3-node circuit, Node 1 has V1, Node 2 has V2. Node 1 KCL: (V1-10)/2 + V1/4 + (V1-V2)/2 = 0. Node 2 KCL: (V2-V1)/2 + V2/8 - 2*Ix = 0 where Ix = V1/4. Solve for V1 and V2.",
          "solution": "Node 1: V1(1/2 + 1/4 + 1/2) - V2/2 = 5 => 1.25 V1 - 0.5 V2 = 5. Node 2: -V1/2 + 0.125 V2 - 2(0.25 V1) = 0 => -1.0 V1 + 0.125 V2 = 0 => V2 = 8 V1. Substitute into Node 1: 1.25 V1 - 4 V1 = 5 => -2.75 V1 = 5 => V1 = -1.818 V, V2 = -14.545 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate systematic nodal equations",
          "Handle supernodes created by floating voltage sources"
        ],
        "whiteboardPlan": "Left: KCL Matrix Formulation | Center: Supernode Concept | Right: Solved Dependent Source Nodal Problem",
        "misconceptions": "Forgetting the constraint equation when writing supernode KCL.",
        "textbookRef": "Sadiku Ch. 3, Hayt Ch. 4",
        "assessmentQuestion": "Write the node voltage equation for a node connected to 12V source, 4 ohm resistor to ground, and 2 ohm to adjacent node."
      }
    },
    {
      "id": "EE1011_L04",
      "lectureNum": 4,
      "unit": "Unit 1: Basic Circuit Elements & Laws",
      "title": "Kirchhoff's Voltage Law (KVL) & Mesh Analysis with Supermesh",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Kirchhoff's Voltage Law (KVL) & Mesh Analysis with Supermesh",
        "theory": "10-30 min: Derivation and mathematical formulation of Kirchhoff's Voltage Law (KVL) & Mesh Analysis with Supermesh",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Planar networks, mesh currents, KVL matrix formulation, supermesh technique.",
        "equations": [
          "\\sum_{k=1}^M V_k = 0",
          "[Z_{mesh}][I_{mesh}] = [V_{source}]"
        ],
        "derivation": "Derivation of mesh impedance matrix equations for planar graphs using KVL loop integration and constraint equations for meshes containing independent/dependent current sources.",
        "solvedProblem": {
          "statement": "Mesh 1 has loop current i1, Mesh 2 has i2. A current source of 3A is shared between Mesh 1 and Mesh 2 such that i2 - i1 = 3A. The supermesh outer loop equation is 4*i1 + 6*i2 = 24V. Solve for i1 and i2.",
          "solution": "Constraint equation: i2 = i1 + 3. Supermesh loop KVL: 4*i1 + 6*(i1 + 3) = 24 => 10*i1 + 18 = 24 => 10*i1 = 6 => i1 = 0.6 A. Then i2 = 0.6 + 3 = 3.6 A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Identify planar networks and mesh loops",
          "Apply supermesh analysis when current sources are shared"
        ],
        "whiteboardPlan": "Left: Mesh Current Definitions | Center: Supermesh KVL Formulation | Right: Solved 2-Mesh Example",
        "misconceptions": "Assigning branch currents instead of independent mesh loop currents.",
        "textbookRef": "Alexander & Sadiku Ch. 3",
        "assessmentQuestion": "Define supermesh and write the supermesh KVL equation for two loops sharing a 5A current source."
      }
    },
    {
      "id": "EE1011_L05",
      "lectureNum": 5,
      "unit": "Unit 1: Basic Circuit Elements & Laws",
      "title": "Network Topology: Graph Theory, Trees, Cut-Sets, and Tie-Sets",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Network Topology",
        "theory": "10-30 min: Derivation and mathematical formulation of Network Topology: Graph Theory, Trees, Cut-Sets, and Tie-Sets",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Graph theory applied to circuits, incidence matrix, tree, co-tree, fundamental cut-sets, fundamental tie-sets.",
        "equations": [
          "v = e - n + 1",
          "[A][I_b] = 0",
          "[B][V_b] = 0"
        ],
        "derivation": "Rigorous proof that number of independent KVL equations equals number of fundamental loops L = e - n + 1 and independent KCL equations equals n - 1 using graph incidence matrix tree-cotree decomposition.",
        "solvedProblem": {
          "statement": "For a circuit graph with n = 4 nodes and e = 6 branches, determine the number of tree branches (twigs), links (chord count), and write the fundamental tie-set matrix dimension.",
          "solution": "Number of nodes n = 4, branches e = 6. Twigs = n - 1 = 3. Links L = e - n + 1 = 6 - 4 + 1 = 3. The fundamental tie-set matrix B has dimension L x e = 3 x 6. Fundamental cut-set matrix Q has dimension (n-1) x e = 3 x 6."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Construct graph, tree, co-tree for any network",
          "Determine fundamental loops and cut-sets"
        ],
        "whiteboardPlan": "Left: Graph, Tree & Co-Tree definitions | Center: Incidence Matrix | Right: Tie-set & Cut-set Matrix Formations",
        "misconceptions": "Confusing twigs (tree branches) with links (co-tree branches).",
        "textbookRef": "Van Valkenburg Ch. 2, Hayt Ch. 15",
        "assessmentQuestion": "Calculate the number of links in a network graph with 5 nodes and 8 branches."
      }
    },
    {
      "id": "EE1011_L06",
      "lectureNum": 6,
      "unit": "Unit 1: Basic Circuit Elements & Laws",
      "title": "Delta-Wye (\\Delta-Y) and Wye-Delta (Y-\\Delta) Transformations & Applications",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Delta-Wye (\\Delta-Y) and Wye-Delta (Y-\\Delta) Transformations & Applications",
        "theory": "10-30 min: Derivation and mathematical formulation of Delta-Wye (\\Delta-Y) and Wye-Delta (Y-\\Delta) Transformations & Applications",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Resistive delta-star equivalence, formulas, symmetry, bridge simplification applications.",
        "equations": [
          "R_A = \\frac{R_1 R_2 + R_2 R_3 + R_3 R_1}{R_1}",
          "R_1 = \\frac{R_b R_c}{R_a + R_b + R_c}"
        ],
        "derivation": "Mathematical equivalence derivation of 3-terminal delta and wye resistive networks by equating pairwise input resistances between terminals A-B, B-C, C-A under open-circuit conditions.",
        "solvedProblem": {
          "statement": "Convert a balanced Delta network with R_delta = 30 ohms into its equivalent Wye network. Then find equivalent resistance across terminals when connected to a bridge circuit.",
          "solution": "For a balanced Delta (R_a = R_b = R_c = 30 ohms): R_Y = R_delta / 3 = 30 / 3 = 10 ohms. Each leg of the Star network is 10 ohms. Verification: Resistance between two terminals in Delta with third open = 30 || (30+30) = 30 || 60 = 20 ohms. In Wye: 10 + 10 = 20 ohms. Perfect match."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Delta to Star transformation equations",
          "Apply Y-Delta conversions to simplify non-series-parallel bridge networks"
        ],
        "whiteboardPlan": "Left: Delta & Wye Schematics | Center: Derivation Equations | Right: Bridge Circuit Simplification Step-by-Step",
        "misconceptions": "Using Star-to-Delta formula when Delta-to-Star is required.",
        "textbookRef": "Sadiku Ch. 2, Hayt Ch. 2",
        "assessmentQuestion": "Convert three 15 ohm resistors in Wye connection to their Delta equivalent values."
      }
    },
    {
      "id": "EE1011_L07",
      "lectureNum": 7,
      "unit": "Unit 2: Single-Phase AC Circuits & Phasor Analysis",
      "title": "Sinusoidal Waveforms, Average Value, RMS Value, and Form Factor",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Sinusoidal Waveforms, Average Value, RMS Value, and Form Factor",
        "theory": "10-30 min: Derivation and mathematical formulation of Sinusoidal Waveforms, Average Value, RMS Value, and Form Factor",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Sinusoidal voltage and current parameters, RMS effective value concept, form factor and peak factor definitions.",
        "equations": [
          "V_{rms} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707 V_m",
          "V_{avg} = \\frac{2 V_m}{\\pi} \\approx 0.637 V_m",
          "K_f = \\frac{V_{rms}}{V_{avg}} = 1.11"
        ],
        "derivation": "Derivation of RMS value by integrating effective power dissipated in a resistor R: P = \\frac{1}{T} \\int_0^T \\frac{v(t)^2}{R} dt = \\frac{V_{rms}^2}{R}. For v(t) = V_m \\sin(\\omega t), \\int_0^{2\\pi} \\sin^2(\\theta) d\\theta = \\pi, giving V_{rms} = V_m / \\sqrt{2}.",
        "solvedProblem": {
          "statement": "Find the RMS value, Average value, and Form Factor of a half-wave rectified sinusoidal voltage v(t) = 100 \\sin(100\\pi t) for 0 <= t <= T/2 and 0 for T/2 <= t <= T.",
          "solution": "V_{rms}^2 = \\frac{1}{T} \\int_0^{T/2} (100\\sin(\\omega t))^2 dt = \\frac{100^2}{2T} \\cdot \\frac{T}{2} = \\frac{100^2}{4} => V_{rms} = 50 V. V_{avg} = \\frac{1}{T} \\int_0^{T/2} 100\\sin(\\omega t) dt = \\frac{100}{\\pi}. Form Factor K_f = 50 / (100/\\pi) = \\pi / 2 \\approx 1.57."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Calculate RMS and Average values for arbitrary periodic waveforms",
          "Understand physical meaning of RMS as equivalent heating effect"
        ],
        "whiteboardPlan": "Left: Sinusoid Waveform Parameters | Center: RMS Integral Derivation | Right: Solved Rectified Waveform Problem",
        "misconceptions": "Assuming RMS is always V_m/sqrt(2) even for non-sinusoidal waveforms.",
        "textbookRef": "Hayt & Kemmerly Ch. 10, Sadiku Ch. 9",
        "assessmentQuestion": "Calculate the form factor of a symmetrical square wave of amplitude 10V."
      }
    },
    {
      "id": "EE1011_L08",
      "lectureNum": 8,
      "unit": "Unit 2: Single-Phase AC Circuits & Phasor Analysis",
      "title": "Peak Factor, Crest Factor, and Periodic Non-Sinusoidal Waveforms",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Peak Factor, Crest Factor, and Periodic Non-Sinusoidal Waveforms",
        "theory": "10-30 min: Derivation and mathematical formulation of Peak Factor, Crest Factor, and Periodic Non-Sinusoidal Waveforms",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Crest factor definitions, Fourier series expansion of non-sinusoids, effective value of multi-frequency waveforms.",
        "equations": [
          "K_p = \\frac{V_m}{V_{rms}} = 1.414",
          "V_{rms,total} = \\sqrt{V_0^2 + V_{1,rms}^2 + V_{2,rms}^2 + \\dots}"
        ],
        "derivation": "Derivation of effective RMS value for a composite wave containing a DC component and multiple AC harmonics v(t) = V_0 + \\sum_{n=1}^\\infty V_{n,m} \\sin(n\\omega t + \\phi_n) using orthogonality of sinusoidal functions.",
        "solvedProblem": {
          "statement": "A voltage v(t) = 10 + 14.14\\sin(100\\pi t) + 7.07\\cos(300\\pi t) V is applied to a 5 ohm resistor. Calculate total RMS voltage, total RMS current, and average power dissipated.",
          "solution": "V_0 = 10V, V_{1,rms} = 14.14 / \\sqrt{2} = 10V, V_{3,rms} = 7.07 / \\sqrt{2} = 5V. V_{rms,total} = \\sqrt{10^2 + 10^2 + 5^2} = \\sqrt{100 + 100 + 25} = \\sqrt{225} = 15 V. Total RMS current I_{rms} = 15 / 5 = 3 A. Average Power P = I_{rms}^2 * R = 3^2 * 5 = 45 W."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Determine crest factor for various signal profiles",
          "Apply orthogonality to solve harmonic power superposition"
        ],
        "whiteboardPlan": "Left: Crest Factor Ratios | Center: Harmonic Orthogonality Proof | Right: Solved Harmonic Power Problem",
        "misconceptions": "Adding harmonic RMS voltages linearly instead of root-sum-square.",
        "textbookRef": "Sadiku Ch. 9, Alexander Ch. 17",
        "assessmentQuestion": "A signal has DC component 5V and fundamental RMS 12V. Find total RMS voltage."
      }
    },
    {
      "id": "EE1011_L09",
      "lectureNum": 9,
      "unit": "Unit 2: Single-Phase AC Circuits & Phasor Analysis",
      "title": "Concept of Phasors, Complex Numbers, and Frequency-Domain Impedance",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Concept of Phasors, Complex Numbers, and Frequency-Domain Impedance",
        "theory": "10-30 min: Derivation and mathematical formulation of Concept of Phasors, Complex Numbers, and Frequency-Domain Impedance",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Euler's formula, phasor domain transformation, complex impedance Z = R + jX and admittance Y = G + jB.",
        "equations": [
          "e^{j\\theta} = \\cos\\theta + j\\sin\\theta",
          "\\mathbf{V} = V_{rms} \\angle \\phi",
          "\\mathbf{Z} = R + jX"
        ],
        "derivation": "Rigorous transform proof converting time-domain differential equations L \\frac{di}{dt} + Ri + \\frac{1}{C} \\int i dt = v(t) into algebraic complex equations (j\\omega L + R + \\frac{1}{j\\omega C}) \\mathbf{I} = \\mathbf{V} using phasor operator d/dt -> j\\omega.",
        "solvedProblem": {
          "statement": "An R-L series circuit with R = 6 ohms and L = 25.46 mH is connected to a 230V, 50Hz supply. Convert supply to phasor domain and find complex impedance and current phasor.",
          "solution": "f = 50 Hz => \\omega = 2\\pi(50) = 314.16 rad/s. X_L = \\omega L = 314.16 * 0.02546 = 8.0 ohms. Complex Impedance \\mathbf{Z} = 6 + j8 = 10 \\angle 53.13^\\circ ohms. Phasor voltage \\mathbf{V} = 230 \\angle 0^\\circ V. Phasor current \\mathbf{I} = \\mathbf{V}/\\mathbf{Z} = (230 \\angle 0^\\circ) / (10 \\angle 53.13^\\circ) = 23 \\angle -53.13^\\circ A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Transform time-domain sinusoids to complex phasors",
          "Construct impedance triangle in complex plane"
        ],
        "whiteboardPlan": "Left: Euler's Formula & Rotation | Center: Differential to Phasor Transform | Right: Solved RL Phasor Problem",
        "misconceptions": "Mixing peak amplitude phasors with RMS phasors without explicitly defining convention.",
        "textbookRef": "Hayt & Kemmerly Ch. 9, Sadiku Ch. 9",
        "assessmentQuestion": "Convert i(t) = 10 cos(314t - 30 deg) A into phasor domain."
      }
    },
    {
      "id": "EE1011_L10",
      "lectureNum": 10,
      "unit": "Unit 2: Single-Phase AC Circuits & Phasor Analysis",
      "title": "AC Circuit Response of Pure R, L, C Elements & Phase Relationships",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for AC Circuit Response of Pure R, L, C Elements & Phase Relationships",
        "theory": "10-30 min: Derivation and mathematical formulation of AC Circuit Response of Pure R, L, C Elements & Phase Relationships",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Voltage-current relationships in pure resistance, pure inductance, and pure capacitance; phase quadrature.",
        "equations": [
          "v_R = i R",
          "v_L = L \\frac{di}{dt} \\implies \\mathbf{V}_L = j\\omega L \\mathbf{I}",
          "i_C = C \\frac{dv}{dt} \\implies \\mathbf{I}_C = j\\omega C \\mathbf{V}"
        ],
        "derivation": "Derivation showing current in a pure inductor lags voltage by 90 degrees (\\pi/2 rad) and current in a pure capacitor leads voltage by 90 degrees using derivative relations for sinusoidal driving functions.",
        "solvedProblem": {
          "statement": "A 100 \\mu F capacitor is connected to a 110V, 60Hz AC source. Calculate capacitive reactance X_C, phasor current \\mathbf{I}, and instantaneous current expression if v(t) = 110\\sqrt{2} \\sin(377t).",
          "solution": "\\omega = 2\\pi(60) = 377 rad/s. X_C = 1 / (\\omega C) = 1 / (377 * 100\\times 10^{-6}) = 26.53 ohms. I_{rms} = 110 / 26.53 = 4.146 A. Phasor current \\mathbf{I} = 4.146 \\angle +90^\\circ A. Instantaneous current i(t) = 4.146\\sqrt{2} \\sin(377t + 90^\\circ) = 5.863 \\cos(377t) A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Draw phasor diagrams for pure R, L, C elements",
          "Explain physical cause of phase shifts in reactive elements"
        ],
        "whiteboardPlan": "Left: R, L, C Schematics | Center: Derivative & Integral Proofs | Right: Pure C Solved Numerical",
        "misconceptions": "Believing inductive reactance decreases with frequency.",
        "textbookRef": "Sadiku Ch. 9, Hayt Ch. 9",
        "assessmentQuestion": "Calculate inductive reactance of a 50mH inductor at 100 Hz."
      }
    },
    {
      "id": "EE1011_L11",
      "lectureNum": 11,
      "unit": "Unit 2: Single-Phase AC Circuits & Phasor Analysis",
      "title": "Series R-L, R-C, and R-L-C AC Circuit Derivations & Impedance Triangles",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Series R-L, R-C, and R-L-C AC Circuit Derivations & Impedance Triangles",
        "theory": "10-30 min: Derivation and mathematical formulation of Series R-L, R-C, and R-L-C AC Circuit Derivations & Impedance Triangles",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Series RLC circuit analysis, impedance Z = \\sqrt{R^2 + (X_L - X_C)^2}, phase angle \\phi = \\tan^{-1}((X_L-X_C)/R).",
        "equations": [
          "\\mathbf{Z} = R + j(X_L - X_C)",
          "|Z| = \\sqrt{R^2 + (X_L - X_C)^2}",
          "\\phi = \\arctan\\left(\\frac{X_L - X_C}{R}\\right)"
        ],
        "derivation": "Derivation of series RLC complete solution using complex phasors, showing net reactance condition (inductive if X_L > X_C, capacitive if X_C > X_L) and constructing voltage and impedance triangles.",
        "solvedProblem": {
          "statement": "A series RLC circuit has R = 12 ohms, L = 0.15 H, and C = 100 \\mu F connected to a 230V, 50Hz supply. Calculate total impedance |Z|, current I, power factor cos(\\phi), and voltage drops V_R, V_L, V_C.",
          "solution": "\\omega = 314.16. X_L = 314.16 * 0.15 = 47.12 ohms. X_C = 1 / (314.16 * 100\\times 10^{-6}) = 31.83 ohms. X_{net} = 47.12 - 31.83 = 15.29 ohms (inductive). |Z| = \\sqrt{12^2 + 15.29^2} = \\sqrt{144 + 233.78} = 19.44 ohms. I = 230 / 19.44 = 11.83 A. Power factor = cos(\\tan^{-1}(15.29/12)) = 12 / 19.44 = 0.617 lagging. V_R = 141.96V, V_L = 557.43V, V_C = 376.55V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Construct complete phasor diagram for series RLC",
          "Calculate voltage drops across individual elements"
        ],
        "whiteboardPlan": "Left: RLC Circuit Diagram | Center: Impedance & Voltage Triangles | Right: Solved Series RLC Problem",
        "misconceptions": "Adding scalar magnitudes of V_R, V_L, V_C to find supply voltage instead of vector addition.",
        "textbookRef": "Hayt & Kemmerly Ch. 10, Sadiku Ch. 9",
        "assessmentQuestion": "Find the net reactance of a circuit with X_L = 50 ohms and X_C = 20 ohms."
      }
    },
    {
      "id": "EE1011_L12",
      "lectureNum": 12,
      "unit": "Unit 2: Single-Phase AC Circuits & Phasor Analysis",
      "title": "Parallel AC Circuits, Admittance, Susceptance, and Conductance Concepts",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Parallel AC Circuits, Admittance, Susceptance, and Conductance Concepts",
        "theory": "10-30 min: Derivation and mathematical formulation of Parallel AC Circuits, Admittance, Susceptance, and Conductance Concepts",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Parallel AC branch analysis, admittance Y = G + jB, conductive and susceptive components, admittance triangle.",
        "equations": [
          "\\mathbf{Y} = \\frac{1}{\\mathbf{Z}} = G + jB",
          "G = \\frac{R}{R^2 + X^2}",
          "B = \\frac{-X}{R^2 + X^2}"
        ],
        "derivation": "Derivation of admittance components G and B from complex impedance Z = R + jX by multiplying numerator and denominator by complex conjugate (R - jX).",
        "solvedProblem": {
          "statement": "A parallel circuit has Branch 1 with R1 = 6 ohms, X_L = 8 ohms and Branch 2 with R2 = 8 ohms, X_C = 6 ohms across 200V supply. Calculate total admittance Y, total current I, and overall power factor.",
          "solution": "Y1 = 1 / (6 + j8) = (6 - j8) / 100 = 0.06 - j0.08 S. Y2 = 1 / (8 - j6) = (8 + j6) / 100 = 0.08 + j0.06 S. Y_total = Y1 + Y2 = (0.06 + 0.08) + j(-0.08 + 0.06) = 0.14 - j0.02 S. |Y| = \\sqrt{0.14^2 + 0.02^2} = 0.1414 S. Total current I = V * |Y| = 200 * 0.1414 = 28.28 A. Power factor cos(\\phi) = G / |Y| = 0.14 / 0.1414 = 0.99 lagging."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate admittance equations for parallel branches",
          "Construct admittance triangles in complex plane"
        ],
        "whiteboardPlan": "Left: Parallel Branch Schematics | Center: Admittance Conjugate Proof | Right: Solved 2-Branch Admittance Problem",
        "misconceptions": "Assuming inductive susceptance B_L is positive (it is negative: B_L = -X_L/|Z|^2).",
        "textbookRef": "Sadiku Ch. 9, Alexander Ch. 9",
        "assessmentQuestion": "Calculate conductance G and susceptance B for Z = 3 + j4 ohms."
      }
    },
    {
      "id": "EE1011_L13",
      "lectureNum": 13,
      "unit": "Unit 2: Single-Phase AC Circuits & Phasor Analysis",
      "title": "Instantaneous, Active (P), Reactive (Q), and Apparent (S) Power & Power Factor",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Instantaneous, Active (P), Reactive (Q), and Apparent (S) Power & Power Factor",
        "theory": "10-30 min: Derivation and mathematical formulation of Instantaneous, Active (P), Reactive (Q), and Apparent (S) Power & Power Factor",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Complex power S = P + jQ = V I*, power factor cos(theta), active power P = VI cos(theta), reactive power Q = VI sin(theta).",
        "equations": [
          "\\mathbf{S} = \\mathbf{V} \\mathbf{I}^* = P + jQ",
          "P = V_{rms} I_{rms} \\cos\\theta",
          "Q = V_{rms} I_{rms} \\sin\\theta",
          "S = |\\mathbf{S}| = V_{rms} I_{rms}"
        ],
        "derivation": "Derivation of instantaneous power p(t) = v(t)i(t) for v(t) = V_m \\cos(\\omega t + \\theta_v) and i(t) = I_m \\cos(\\omega t + \\theta_i), decomposing it into constant average power P and pulsating double-frequency reactive power component Q \\sin(2\\omega t).",
        "solvedProblem": {
          "statement": "A load draws 10 kW at a power factor of 0.6 lagging from a 230V, 50Hz supply. Calculate apparent power S, reactive power Q, current I, and capacitance C needed to improve pf to 0.95 lagging.",
          "solution": "P = 10 kW. cos(phi1) = 0.6 => tan(phi1) = 1.333. S1 = 10 / 0.6 = 16.67 kVA. Q1 = 10 * 1.333 = 13.33 kVAR. For pf2 = 0.95: phi2 = 18.19 deg => tan(phi2) = 0.3287. Q2 = 10 * 0.3287 = 3.287 kVAR. Required Q_C = Q1 - Q2 = 13.33 - 3.287 = 10.04 kVAR. I_C = Q_C / V = 10040 / 230 = 43.65 A. X_C = 230 / 43.65 = 5.27 ohms => C = 1 / (314.16 * 5.27) = 604 \\mu F."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Construct power triangle (P, Q, S)",
          "Design power factor correction capacitor bank"
        ],
        "whiteboardPlan": "Left: Instantaneous Power Deconstruction | Center: Power Triangle & Conjugate Formula | Right: Solved PF Correction Problem",
        "misconceptions": "Using S = V I without taking complex conjugate I* for phasor power calculation.",
        "textbookRef": "Hayt & Kemmerly Ch. 11, Sadiku Ch. 11",
        "assessmentQuestion": "Calculate apparent power S for P = 8 kW and Q = 6 kVAR."
      }
    },
    {
      "id": "EE1011_L14",
      "lectureNum": 14,
      "unit": "Unit 3: Resonance & Magnetic Circuits",
      "title": "Series Resonance: Resonant Frequency, Bandwidth, and Quality Factor (Q)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Series Resonance",
        "theory": "10-30 min: Derivation and mathematical formulation of Series Resonance: Resonant Frequency, Bandwidth, and Quality Factor (Q)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Condition for series resonance, f_r = 1/(2\\pi\\sqrt{LC}), zero net reactance, minimum impedance, maximum current.",
        "equations": [
          "\\omega_0 = \\frac{1}{\\sqrt{LC}}",
          "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
          "Q = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 C R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}"
        ],
        "derivation": "Derivation of series resonant frequency by setting imaginary part of Z(j\\omega) = R + j(\\omega L - 1/(\\omega C)) to zero, and deriving quality factor Q as ratio of reactive voltage to active voltage at resonance.",
        "solvedProblem": {
          "statement": "A series RLC circuit has R = 10 ohms, L = 100 mH, C = 10 \\mu F connected to a 100V variable frequency source. Calculate resonant frequency f_0, Quality Factor Q, Bandwidth BW, and current at resonance.",
          "solution": "\\omega_0 = 1 / \\sqrt{0.1 * 10^{-5}} = 1 / \\sqrt{10^{-6}} = 1000 rad/s. f_0 = 1000 / (2\\pi) = 159.15 Hz. Quality Factor Q = (1000 * 0.1) / 10 = 10. Bandwidth BW = f_0 / Q = 159.15 / 10 = 15.915 Hz. At resonance, Z = R = 10 ohms. Current I_0 = 100 / 10 = 10 A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive series resonance conditions and f_0 formula",
          "Calculate Quality factor Q and Bandwidth BW"
        ],
        "whiteboardPlan": "Left: Series RLC Impedance Curve | Center: Resonance & Q Derivations | Right: Solved Series Resonance Problem",
        "misconceptions": "Thinking impedance is maximum at series resonance (it is minimum, equal to R).",
        "textbookRef": "Hayt & Kemmerly Ch. 13, Sadiku Ch. 14",
        "assessmentQuestion": "Find resonant frequency of R=5, L=20mH, C=5uF."
      }
    },
    {
      "id": "EE1011_L15",
      "lectureNum": 15,
      "unit": "Unit 3: Resonance & Magnetic Circuits",
      "title": "Parallel Resonance: Anti-Resonance, Dynamic Impedance, and Q-Factor",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Parallel Resonance",
        "theory": "10-30 min: Derivation and mathematical formulation of Parallel Resonance: Anti-Resonance, Dynamic Impedance, and Q-Factor",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Parallel resonant circuits, anti-resonance condition, unity power factor frequency, dynamic resistance Z_D = L/(C R).",
        "equations": [
          "\\omega_r = \\sqrt{\\frac{1}{LC} - \\frac{R^2}{L^2}}",
          "Z_D = \\frac{L}{C R}"
        ],
        "derivation": "Derivation of parallel anti-resonant frequency for a real coil (R in series with L) in parallel with capacitor C by setting total input admittance imag part Im(Y) = 0.",
        "solvedProblem": {
          "statement": "A coil of R = 5 ohms and L = 10 mH is in parallel with a 1 \\mu F capacitor. Calculate unity pf resonant frequency f_r, dynamic impedance Z_D, and current drawn from 100V supply at resonance.",
          "solution": "1/(LC) = 1 / (0.01 * 10^{-6}) = 10^8. (R/L)^2 = (5 / 0.01)^2 = 500^2 = 250,000. \\omega_r = \\sqrt{10^8 - 250,000} = \\sqrt{99,750,000} = 9987.49 rad/s => f_r = 1589.5 Hz. Dynamic Impedance Z_D = L / (C R) = 0.01 / (10^{-6} * 5) = 2000 ohms. Current I = 100 / 2000 = 0.05 A (50 mA)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive parallel resonant frequency for practical coil",
          "Calculate dynamic impedance Z_D"
        ],
        "whiteboardPlan": "Left: Parallel RLC Circuit & Admittance | Center: Im(Y)=0 Derivation | Right: Solved Parallel Resonance Problem",
        "misconceptions": "Confusing dynamic impedance of parallel resonance with zero impedance of series resonance.",
        "textbookRef": "Sadiku Ch. 14, Hayt Ch. 13",
        "assessmentQuestion": "Calculate dynamic resistance Z_D for L=1mH, C=10nF, R=10 ohms."
      }
    },
    {
      "id": "EE1011_L16",
      "lectureNum": 16,
      "unit": "Unit 3: Resonance & Magnetic Circuits",
      "title": "Selectivity, Half-Power Frequencies, and Frequency Response Curves",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Selectivity, Half-Power Frequencies, and Frequency Response Curves",
        "theory": "10-30 min: Derivation and mathematical formulation of Selectivity, Half-Power Frequencies, and Frequency Response Curves",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Half-power frequencies f1 and f2, bandwidth BW = f2 - f1 = f0/Q, frequency selectivity concept.",
        "equations": [
          "\\omega_1, \\omega_2 = \\omega_0 \\sqrt{1 + \\left(\\frac{1}{2Q}\\right)^2} \\mp \\frac{\\omega_0}{2Q}",
          "BW = \\omega_2 - \\omega_1 = \\frac{\\omega_0}{Q}"
        ],
        "derivation": "Derivation of upper and lower half-power frequencies \\omega_1, \\omega_2 by equating circuit current magnitude to I_0/\\sqrt{2} and deriving geometric mean property \\omega_0 = \\sqrt{\\omega_1 \\omega_2}.",
        "solvedProblem": {
          "statement": "A tuned receiver circuit has f0 = 1 MHz and Q = 100. Calculate half-power frequencies f1 and f2, bandwidth, and power delivered at f1 if peak power at f0 is 50 mW.",
          "solution": "BW = f0 / Q = 1,000,000 / 100 = 10,000 Hz = 10 kHz. f1 = f0 - BW/2 = 1,000,000 - 5000 = 995 kHz. f2 = f0 + BW/2 = 1,000,000 + 5000 = 1005 kHz. Power at half-power frequencies f1 and f2 is P_peak / 2 = 50 mW / 2 = 25 mW."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Calculate half-power cutoff frequencies f1 and f2",
          "Analyze frequency selectivity of RLC filter networks"
        ],
        "whiteboardPlan": "Left: Frequency Response Curve & 3dB Points | Center: Cutoff Frequency Derivations | Right: Solved Radio Tuner Problem",
        "misconceptions": "Assuming f0 is arithmetic mean (f1+f2)/2 for low Q circuits (it is geometric mean sqrt(f1*f2)).",
        "textbookRef": "Alexander & Sadiku Ch. 14",
        "assessmentQuestion": "Calculate bandwidth of a circuit with f0 = 500 kHz and Q = 50."
      }
    },
    {
      "id": "EE1011_L17",
      "lectureNum": 17,
      "unit": "Unit 3: Resonance & Magnetic Circuits",
      "title": "Magnetic Circuits: MMF, Reluctance, Flux, Magnetic Field Intensity, and B-H Curve",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Magnetic Circuits",
        "theory": "10-30 min: Derivation and mathematical formulation of Magnetic Circuits: MMF, Reluctance, Flux, Magnetic Field Intensity, and B-H Curve",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Magnetomotive force (MMF = N I), reluctance S = l/(mu A), magnetic flux phi = MMF/S, B-H curve and hysteresis.",
        "equations": [
          "\\mathcal{F} = N I",
          "\\mathcal{R} = \\frac{l}{\\mu A} = \\frac{l}{\\mu_0 \\mu_r A}",
          "\\Phi = \\frac{\\mathcal{F}}{\\mathcal{R}}",
          "B = \\mu H"
        ],
        "derivation": "Analogy derivation between electric circuits (EMF, R, I, sigma) and magnetic circuits (MMF, S, Phi, mu), incorporating non-linear B-H saturation curve characteristics.",
        "solvedProblem": {
          "statement": "An iron ring with mean circumference 0.5m and cross-sectional area 5 cm^2 is wound with 500 turns. If relative permeability mu_r = 1000, calculate reluctance and current to produce flux of 0.5 mWb.",
          "solution": "Area A = 5 \\times 10^{-4} m^2. Reluctance S = l / (\\mu_0 \\mu_r A) = 0.5 / (4\\pi \\times 10^{-7} * 1000 * 5 \\times 10^{-4}) = 0.5 / (2\\pi \\times 10^{-7}) = 0.5 / (6.283 \\times 10^{-7}) = 795,774.7 A-t/Wb. MMF = \\Phi * S = 0.5 \\times 10^{-3} * 795774.7 = 397.89 A-t. Current I = MMF / N = 397.89 / 500 = 0.796 A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Draw electric vs magnetic circuit analogy table",
          "Solve composite magnetic circuits with air gaps"
        ],
        "whiteboardPlan": "Left: Magnetic Core Schematic & Analogy Table | Center: Reluctance Formula & B-H Curve | Right: Solved Magnetic Ring Problem",
        "misconceptions": "Ignoring air gap fringing effect in precision magnetic circuits.",
        "textbookRef": "Nagrath & Kothari Ch. 2, Sadiku Ch. 13",
        "assessmentQuestion": "Calculate reluctance of an iron path with length 0.2m, A=2 cm^2, mu_r=2000."
      }
    },
    {
      "id": "EE1011_L18",
      "lectureNum": 18,
      "unit": "Unit 3: Resonance & Magnetic Circuits",
      "title": "Faraday\u2019s Laws, Self & Mutual Inductance, Coefficient of Coupling (k)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Faraday\u2019s Laws, Self & Mutual Inductance, Coefficient of Coupling (k)",
        "theory": "10-30 min: Derivation and mathematical formulation of Faraday\u2019s Laws, Self & Mutual Inductance, Coefficient of Coupling (k)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Induced EMF e = -N dphi/dt, self-inductance L = N^2/S, mutual inductance M = k sqrt(L1 L2), coupling factor k.",
        "equations": [
          "e = -N \\frac{d\\Phi}{dt}",
          "L = \\frac{N^2}{\\mathcal{R}} = \\frac{\\mu_0 \\mu_r N^2 A}{l}",
          "M = k \\sqrt{L_1 L_2}"
        ],
        "derivation": "Derivation of mutual inductance M between two magnetically coupled coils from magnetic flux linkages and proof that maximum coupling coefficient k <= 1.",
        "solvedProblem": {
          "statement": "Two coupled coils have self-inductances L1 = 100 mH and L2 = 400 mH. If coupling coefficient k = 0.8, calculate mutual inductance M and induced voltage in coil 2 when current in coil 1 changes at 50 A/s.",
          "solution": "M = k \\sqrt{L1 * L2} = 0.8 * \\sqrt{0.1 * 0.4} = 0.8 * \\sqrt{0.04} = 0.8 * 0.2 = 0.16 H = 160 mH. Induced EMF in coil 2: e2 = M * (di1/dt) = 0.16 * 50 = 8.0 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive self and mutual inductance expressions",
          "Calculate coupling coefficient k and induced EMFs"
        ],
        "whiteboardPlan": "Left: Coupled Coils Schematic | Center: M = k sqrt(L1 L2) Derivation | Right: Solved Coupling Problem",
        "misconceptions": "Assuming k can be greater than 1.0.",
        "textbookRef": "Hayt & Kemmerly Ch. 13, Sadiku Ch. 13",
        "assessmentQuestion": "Find mutual inductance for L1=50mH, L2=200mH, k=0.5."
      }
    },
    {
      "id": "EE1011_L19",
      "lectureNum": 19,
      "unit": "Unit 3: Resonance & Magnetic Circuits",
      "title": "Dot Convention & Coupled Inductors in Series and Parallel Configurations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Dot Convention & Coupled Inductors in Series and Parallel Configurations",
        "theory": "10-30 min: Derivation and mathematical formulation of Dot Convention & Coupled Inductors in Series and Parallel Configurations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Dot convention rules, series aiding vs series opposing equivalent inductance L_eq = L1 + L2 +/- 2M.",
        "equations": [
          "L_{aiding} = L_1 + L_2 + 2M",
          "L_{opposing} = L_1 + L_2 - 2M",
          "M = \\frac{L_{aiding} - L_{opposing}}{4}"
        ],
        "derivation": "Derivation of equivalent inductance for two magnetically coupled inductors connected in series aiding and series opposing configurations using KVL and dot convention polarity rules.",
        "solvedProblem": {
          "statement": "Two inductors connected in series give total inductance of 1.2 H in aiding connection and 0.4 H in opposing connection. If L1 = 0.5 H, calculate mutual inductance M, L2, and coupling coefficient k.",
          "solution": "L_aiding = L1 + L2 + 2M = 1.2. L_opposing = L1 + L2 - 2M = 0.4. Subtracting equations: 4M = 1.2 - 0.4 = 0.8 => M = 0.2 H. Adding equations: 2(L1 + L2) = 1.6 => L1 + L2 = 0.8. Since L1 = 0.5 H => L2 = 0.3 H. Coupling coefficient k = M / \\sqrt{L1 * L2} = 0.2 / \\sqrt{0.5 * 0.3} = 0.2 / \\sqrt{0.15} = 0.2 / 0.3873 = 0.516."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply dot convention to write KVL loop equations",
          "Determine mutual inductance experimentally via series aiding/opposing measurements"
        ],
        "whiteboardPlan": "Left: Dot Convention Schematic | Center: Series Aiding/Opposing Derivations | Right: Solved Coupling Experiment Problem",
        "misconceptions": "Incorrectly applying dot convention signs when current enters undotted terminal.",
        "textbookRef": "Sadiku Ch. 13, Hayt Ch. 13",
        "assessmentQuestion": "Calculate L_eq for L1=4mH, L2=9mH, M=2mH connected in series aiding."
      }
    },
    {
      "id": "EE1011_L20",
      "lectureNum": 20,
      "unit": "Unit 4: Three-Phase AC Circuits",
      "title": "Generation of 3-Phase Voltages, Phase Sequence, and Vector Representation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Generation of 3-Phase Voltages, Phase Sequence, and Vector Representation",
        "theory": "10-30 min: Derivation and mathematical formulation of Generation of 3-Phase Voltages, Phase Sequence, and Vector Representation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Balanced 3-phase system generation, 120-degree phase displacement, RYB phase sequence, vector sum equal to zero.",
        "equations": [
          "v_R(t) = V_m \\sin(\\omega t)",
          "v_Y(t) = V_m \\sin(\\omega t - 120^\\circ)",
          "v_B(t) = V_m \\sin(\\omega t - 240^\\circ)",
          "v_R + v_Y + v_B = 0"
        ],
        "derivation": "Mathematical proof that the sum of balanced 3-phase instantaneous voltages v_R + v_Y + v_B is identically zero at all instants of time t using trigonometric identities.",
        "solvedProblem": {
          "statement": "A 3-phase 415V (line-to-line RMS) RYB system supplies a load. Express line-to-neutral phasor voltages V_RN, V_YN, V_BN in polar form.",
          "solution": "Line-to-neutral voltage magnitude V_{ph} = V_{line} / \\sqrt{3} = 415 / \\sqrt{3} = 239.6 V. Taking V_RN as reference phasor: \\mathbf{V}_{RN} = 239.6 \\angle 0^\\circ V. For RYB positive sequence: \\mathbf{V}_{YN} = 239.6 \\angle -120^\\circ V. \\mathbf{V}_{BN} = 239.6 \\angle -240^\\circ V = 239.6 \\angle +120^\\circ V. Vector sum = 239.6(1 + (-0.5 - j0.866) + (-0.5 + j0.866)) = 0 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Draw 3-phase voltage waveform and phasor diagram",
          "Prove neutral voltage is zero in balanced 3-phase system"
        ],
        "whiteboardPlan": "Left: 3-Phase Alternator Schematic | Center: Trigonometric Vector Sum Proof | Right: Solved Phase Voltage Problem",
        "misconceptions": "Confusing phase sequence RYB (positive) with RBY (negative).",
        "textbookRef": "Nagrath & Kothari Ch. 5, Hayt Ch. 12",
        "assessmentQuestion": "Calculate phase voltage for a 400V line-to-line 3-phase system."
      }
    },
    {
      "id": "EE1011_L21",
      "lectureNum": 21,
      "unit": "Unit 4: Three-Phase AC Circuits",
      "title": "Balanced Star (Y) Connected Systems: Line vs Phase Voltage/Current Relations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Balanced Star (Y) Connected Systems",
        "theory": "10-30 min: Derivation and mathematical formulation of Balanced Star (Y) Connected Systems: Line vs Phase Voltage/Current Relations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Star connection relations: V_L = \\sqrt{3} V_{ph} leading by 30 deg, I_L = I_{ph}, 4-wire neutral connection.",
        "equations": [
          "V_L = \\sqrt{3} V_{ph}",
          "I_L = I_{ph}",
          "\\mathbf{V}_{RY} = \\mathbf{V}_{RN} - \\mathbf{V}_{YN}"
        ],
        "derivation": "Derivation of line voltage V_L = \\sqrt{3} V_{ph} and 30-degree phase lead in balanced Star connection using phasor subtraction \\mathbf{V}_{RY} = \\mathbf{V}_{RN} - \\mathbf{V}_{YN}.",
        "solvedProblem": {
          "statement": "A balanced Star-connected load of Z_ph = 15 + j20 ohms per phase is connected to a 3-phase 415V, 50Hz supply. Calculate phase current, line current, total active power, and total reactive power.",
          "solution": "V_{ph} = 415 / \\sqrt{3} = 239.6 V. |Z_{ph}| = \\sqrt{15^2 + 20^2} = 25 ohms. \\phi = \\tan^{-1}(20/15) = 53.13^\\circ. Phase current I_{ph} = 239.6 / 25 = 9.584 A. Line current I_L = I_{ph} = 9.584 A. Total Active Power P = \\sqrt{3} V_L I_L \\cos\\phi = \\sqrt{3} * 415 * 9.584 * 0.6 = 4130 W = 4.13 kW. Total Reactive Power Q = \\sqrt{3} V_L I_L \\sin\\phi = \\sqrt{3} * 415 * 9.584 * 0.8 = 5507 VAR = 5.51 kVAR."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive V_L = sqrt(3) V_ph relation for Star connection",
          "Calculate 3-phase active and reactive power"
        ],
        "whiteboardPlan": "Left: Star Connection Diagram | Center: Line-to-Phase Voltage Phasor Proof | Right: Solved Star Load Problem",
        "misconceptions": "Applying V_L = sqrt(3) V_ph to current instead of voltage in Star connection.",
        "textbookRef": "Sadiku Ch. 12, Alexander Ch. 12",
        "assessmentQuestion": "Calculate line current for 10 kW load at 400V star pf=0.8."
      }
    },
    {
      "id": "EE1011_L22",
      "lectureNum": 22,
      "unit": "Unit 4: Three-Phase AC Circuits",
      "title": "Balanced Delta (\\Delta) Connected Systems: Line vs Phase Voltage/Current Relations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Balanced Delta (\\Delta) Connected Systems",
        "theory": "10-30 min: Derivation and mathematical formulation of Balanced Delta (\\Delta) Connected Systems: Line vs Phase Voltage/Current Relations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Delta connection relations: V_L = V_{ph}, I_L = \\sqrt{3} I_{ph} lagging phase current by 30 deg.",
        "equations": [
          "V_L = V_{ph}",
          "I_L = \\sqrt{3} I_{ph}",
          "\\mathbf{I}_R = \\mathbf{I}_{RY} - \\mathbf{I}_{BR}"
        ],
        "derivation": "Derivation of line current I_L = \\sqrt{3} I_{ph} and 30-degree phase shift in balanced Delta connection using KCL phasor subtraction at Delta mesh vertices.",
        "solvedProblem": {
          "statement": "A balanced Delta-connected load with Z_ph = 24 + j18 ohms per phase is connected to a 3-phase 400V supply. Calculate phase current, line current, power factor, and total kVA.",
          "solution": "In Delta: V_{ph} = V_L = 400 V. |Z_{ph}| = \\sqrt{24^2 + 18^2} = 30 ohms. Phase current I_{ph} = 400 / 30 = 13.33 A. Line current I_L = \\sqrt{3} * I_{ph} = 1.732 * 13.33 = 23.09 A. Power factor cos\\phi = 24 / 30 = 0.8 lagging. Total Apparent Power S = \\sqrt{3} V_L I_L = \\sqrt{3} * 400 * 23.09 = 16.0 kVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive I_L = sqrt(3) I_ph relation for Delta connection",
          "Compare Star vs Delta power for identical impedance branches"
        ],
        "whiteboardPlan": "Left: Delta Connection Schematic | Center: KCL Node Current Phasor Proof | Right: Solved Delta Load Problem",
        "misconceptions": "Confusing phase current with line current in Delta loads.",
        "textbookRef": "Hayt & Kemmerly Ch. 12, Sadiku Ch. 12",
        "assessmentQuestion": "Find line current for Delta load with phase current 10A."
      }
    },
    {
      "id": "EE1011_L23",
      "lectureNum": 23,
      "unit": "Unit 4: Three-Phase AC Circuits",
      "title": "Power Measurement in 3-Phase Circuits: Two-Wattmeter Method Analysis",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Power Measurement in 3-Phase Circuits",
        "theory": "10-30 min: Derivation and mathematical formulation of Power Measurement in 3-Phase Circuits: Two-Wattmeter Method Analysis",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Two-wattmeter method principles, connection diagram, equations W1 = V_L I_L cos(30-phi) and W2 = V_L I_L cos(30+phi).",
        "equations": [
          "W_1 = V_L I_L \\cos(30^\\circ - \\phi)",
          "W_2 = V_L I_L \\cos(30^\\circ + \\phi)",
          "P_{total} = W_1 + W_2 = \\sqrt{3} V_L I_L \\cos\\phi"
        ],
        "derivation": "Derivation proving that the sum of two wattmeter readings W1 + W2 equals total 3-phase active power regardless of load balance or neutral availability.",
        "solvedProblem": {
          "statement": "In a 3-phase balanced system, two wattmeters connected measure W1 = 5 kW and W2 = 2 kW. Calculate total active power P and power factor angle \\phi and pf.",
          "solution": "Total active power P = W1 + W2 = 5 + 2 = 7 kW. \\tan\\phi = \\sqrt{3} \\frac{W1 - W2}{W1 + W2} = \\sqrt{3} \\frac{5 - 2}{5 + 2} = 1.732 * \\frac{3}{7} = 0.7423. \\phi = \\tan^{-1}(0.7423) = 36.59^\\circ. Power factor cos\\phi = \\cos(36.59^\\circ) = 0.803 lagging."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive W1 and W2 expressions from phasor diagram",
          "Calculate 3-phase power and power factor from wattmeter readings"
        ],
        "whiteboardPlan": "Left: Two-Wattmeter Circuit Connections | Center: Phasor Angles & Trigonometric Proof | Right: Solved Two-Wattmeter Calculation",
        "misconceptions": "Subtracting wattmeter readings instead of adding to find total active power.",
        "textbookRef": "Nagrath & Kothari Ch. 5, Sadiku Ch. 12",
        "assessmentQuestion": "Calculate total power if W1 = 4kW and W2 = 1kW."
      }
    },
    {
      "id": "EE1011_L24",
      "lectureNum": 24,
      "unit": "Unit 4: Three-Phase AC Circuits",
      "title": "Two-Wattmeter Method at Various Power Factors (cos\\phi = 1, 0.5, 0) & Reverse Deflection",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Two-Wattmeter Method at Various Power Factors (cos\\phi = 1, 0.5, 0) & Reverse Deflection",
        "theory": "10-30 min: Derivation and mathematical formulation of Two-Wattmeter Method at Various Power Factors (cos\\phi = 1, 0.5, 0) & Reverse Deflection",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Wattmeter behavior at unity pf (W1=W2), 0.5 pf (W2=0), zero pf (W1=-W2), and handling reverse pointer deflection.",
        "equations": [
          "\\tan\\phi = \\sqrt{3} \\frac{W_1 - W_2}{W_1 + W_2}",
          "\\text{If } \\cos\\phi < 0.5 \\implies W_2 < 0"
        ],
        "derivation": "Analysis of wattmeter individual readings W1 and W2 across power factor range 0 <= cos\\phi <= 1, proving W2 becomes negative when power factor falls below 0.5 lagging.",
        "solvedProblem": {
          "statement": "Two wattmeters connected to measure power in a 3-phase circuit read 8 kW and -2 kW (after reversing potential coil connection). Calculate total active power, reactive power, and power factor.",
          "solution": "W1 = 8 kW, W2 = -2 kW. Total Active Power P = W1 + W2 = 8 + (-2) = 6 kW. \\tan\\phi = \\sqrt{3} \\frac{8 - (-2)}{8 + (-2)} = \\sqrt{3} \\frac{10}{6} = 2.8867. \\phi = \\tan^{-1}(2.8867) = 70.89^\\circ. Power factor cos\\phi = 0.327 lagging. Total Reactive Power Q = \\sqrt{3} (W1 - W2) = 1.732 * (8 - (-2)) = 17.32 kVAR."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Analyze wattmeter readings for pf = 1, 0.5, 0",
          "Explain procedures for correcting reverse pointer deflection"
        ],
        "whiteboardPlan": "Left: Wattmeter Behavior vs PF Table | Center: Derivation of W2 Sign Change | Right: Solved Negative W2 Problem",
        "misconceptions": "Discarding negative wattmeter reading instead of treating it as negative value.",
        "textbookRef": "Sadiku Ch. 12, Alexander Ch. 12",
        "assessmentQuestion": "What is pf when W1 = W2? What is pf when W2 = 0?"
      }
    },
    {
      "id": "EE1011_L25",
      "lectureNum": 25,
      "unit": "Unit 4: Three-Phase AC Circuits",
      "title": "Unbalanced 3-Phase Systems: Star-Delta Loads & Neutral Current Calculation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Unbalanced 3-Phase Systems",
        "theory": "10-30 min: Derivation and mathematical formulation of Unbalanced 3-Phase Systems: Star-Delta Loads & Neutral Current Calculation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Unbalanced 3-phase loads, 4-wire star with neutral current I_N = I_R + I_Y + I_B, Millman's theorem for neutral shift.",
        "equations": [
          "\\mathbf{I}_N = \\mathbf{I}_R + \\mathbf{I}_Y + \\mathbf{I}_B",
          "\\mathbf{V}_{nN} = \\frac{\\mathbf{V}_{RN} Y_R + \\mathbf{V}_{YN} Y_Y + \\mathbf{V}_{BN} Y_B}{Y_R + Y_Y + Y_B}"
        ],
        "derivation": "Derivation of neutral displacement voltage V_nN for an isolated neutral unbalanced star load using Millman's star-mesh theorem.",
        "solvedProblem": {
          "statement": "An unbalanced Star load with Z_R = 10 ohms, Z_Y = j10 ohms, Z_B = -j10 ohms is connected to a 400V 4-wire 3-phase supply. Calculate phase currents and neutral wire current I_N.",
          "solution": "V_{ph} = 400/\\sqrt{3} = 230.9 V. \\mathbf{V}_{RN} = 230.9 \\angle 0^\\circ, \\mathbf{V}_{YN} = 230.9 \\angle -120^\\circ, \\mathbf{V}_{BN} = 230.9 \\angle +120^\\circ. \\mathbf{I}_R = 230.9 / 10 = 23.09 \\angle 0^\\circ A. \\mathbf{I}_Y = 230.9 \\angle -120^\\circ / (10 \\angle 90^\\circ) = 23.09 \\angle -210^\\circ A. \\mathbf{I}_B = 230.9 \\angle 120^\\circ / (10 \\angle -90^\\circ) = 23.09 \\angle 210^\\circ A. Neutral Current \\mathbf{I}_N = \\mathbf{I}_R + \\mathbf{I}_Y + \\mathbf{I}_B = 23.09 + 23.09(-0.866 + j0.5) + 23.09(-0.866 - j0.5) = 23.09 - 39.99 = -16.9 A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Calculate neutral wire current in unbalanced 4-wire star",
          "Apply Millman's theorem to find star point voltage in 3-wire system"
        ],
        "whiteboardPlan": "Left: Unbalanced 4-Wire Star Diagram | Center: Neutral Shift Derivation | Right: Solved Unbalanced Load Problem",
        "misconceptions": "Assuming neutral current is zero in unbalanced 3-phase systems.",
        "textbookRef": "Hayt & Kemmerly Ch. 12, Sadiku Ch. 12",
        "assessmentQuestion": "Calculate neutral current when I_R = 10A, I_Y = 10 A angle -120, I_B = 10 A angle 120."
      }
    },
    {
      "id": "EE1011_L26",
      "lectureNum": 26,
      "unit": "Unit 5: Basic Electrical Safety, Wiring & Protection",
      "title": "Electrical Wiring Systems: Radial, Ring Main, and Industrial Distribution",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Electrical Wiring Systems",
        "theory": "10-30 min: Derivation and mathematical formulation of Electrical Wiring Systems: Radial, Ring Main, and Industrial Distribution",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Distribution wiring layouts: Cleat, Casing-Capping, Conduit (Surface/Concealed), Radial vs Ring Main systems.",
        "equations": [
          "V_{drop} = 2 I R_L",
          "I_{ring} = \\frac{I_{load}}{2}"
        ],
        "derivation": "Comparative analysis of voltage drop, current distribution, reliability, and fault isolation in radial vs ring main distribution networks.",
        "solvedProblem": {
          "statement": "A 230V radial feeder supplies two loads: 20A at 100m and 30A at 200m from supply. Conductor resistance is 0.5 ohm/km (go and return). Calculate total voltage drop and terminal load voltage.",
          "solution": "Resistance per meter = 0.5 / 1000 = 0.0005 ohm/m. Section 1 (0 to 100m) carries I1 = 20 + 30 = 50A. R1 = 100 * 0.0005 = 0.05 ohm. V_{drop1} = 50 * 0.05 = 2.5 V. Section 2 (100 to 200m) carries I2 = 30A. R2 = 100 * 0.0005 = 0.05 ohm. V_{drop2} = 30 * 0.05 = 1.5 V. Total Voltage Drop = 2.5 + 1.5 = 4.0 V. Voltage at end load = 230 - 4.0 = 226.0 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Compare domestic radial and ring main wiring topologies",
          "Calculate feeder conductor voltage drop"
        ],
        "whiteboardPlan": "Left: Radial vs Ring Main Wiring | Center: Feeder Voltage Drop Equations | Right: Solved Radial Distribution Problem",
        "misconceptions": "Neglecting return path resistance when calculating total loop voltage drop.",
        "textbookRef": "Wadhwa Ch. 1, Uppal Ch. 3",
        "assessmentQuestion": "Calculate loop resistance of 50m cable with 0.2 ohm/km per core."
      }
    },
    {
      "id": "EE1011_L27",
      "lectureNum": 27,
      "unit": "Unit 5: Basic Electrical Safety, Wiring & Protection",
      "title": "Earthing Systems: Pipe Earthing, Plate Earthing, and Earth Resistance Measurement",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Earthing Systems",
        "theory": "10-30 min: Derivation and mathematical formulation of Earthing Systems: Pipe Earthing, Plate Earthing, and Earth Resistance Measurement",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Purpose of grounding, pipe earthing, plate earthing, earth electrode resistance, Fall-of-Potential measurement method.",
        "equations": [
          "R_e = \\frac{\\rho}{2\\pi L} \\ln\\left(\\frac{4L}{d}\\right)",
          "R_e < 5\\, \\Omega"
        ],
        "derivation": "Derivation of earth electrode hemispherical resistance formula from soil resistivity \\rho and electric potential field distribution around buried electrode.",
        "solvedProblem": {
          "statement": "A pipe earth electrode of length 2.5m and diameter 5cm is buried in soil with resistivity \\rho = 100 ohm-meter. Calculate theoretical earth resistance R_e.",
          "solution": "L = 2.5 m, d = 0.05 m. R_e = (\\rho / (2\\pi L)) * \\ln(4L / d) = (100 / (2\\pi * 2.5)) * \\ln(4 * 2.5 / 0.05) = (100 / 15.708) * \\ln(10 / 0.05) = 6.366 * \\ln(200) = 6.366 * 5.298 = 33.73 ohms."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Design pipe and plate earthing systems according to IS 3043",
          "Describe 3-point fall of potential earth megger measurement"
        ],
        "whiteboardPlan": "Left: Pipe & Plate Earthing Construction | Center: Potential Field Integration | Right: Solved Earth Resistance Calculation",
        "misconceptions": "Confusing neutral grounding with safety equipment body earthing.",
        "textbookRef": "Wadhwa Ch. 12, IS 3043 Standard",
        "assessmentQuestion": "What is the maximum permissible earth resistance for a large substation?"
      }
    },
    {
      "id": "EE1011_L28",
      "lectureNum": 28,
      "unit": "Unit 5: Basic Electrical Safety, Wiring & Protection",
      "title": "Electrical Fuses, Miniature Circuit Breakers (MCB), and Moulded Case Circuit Breakers (MCCB)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Electrical Fuses, Miniature Circuit Breakers (MCB), and Moulded Case Circuit Breakers (MCCB)",
        "theory": "10-30 min: Derivation and mathematical formulation of Electrical Fuses, Miniature Circuit Breakers (MCB), and Moulded Case Circuit Breakers (MCCB)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Overcurrent protection devices: Rewireable fuses, HRC fuses, MCB thermal-magnetic trip operating mechanisms, MCCB.",
        "equations": [
          "I_{fusing} = k d^{1.5}",
          "\\text{Fusing Factor} = \\frac{\\text{Minimum Fusing Current}}{\\text{Current Rating}} > 1"
        ],
        "derivation": "Preece's law derivation I = k d^{1.5} for fusing current based on thermal equilibrium between I^2 R heat generation and surface area heat dissipation.",
        "solvedProblem": {
          "statement": "A copper fuse wire of diameter 0.2 mm fuses at 5A. Calculate the fusing current for a copper fuse wire of diameter 0.4 mm in the same environment.",
          "solution": "By Preece's Law: I \\propto d^{1.5}. I2 / I1 = (d2 / d1)^{1.5} => I2 = 5 * (0.4 / 0.2)^{1.5} = 5 * (2)^{1.5} = 5 * 2.8284 = 14.14 A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Preece's law for fuse wire diameter",
          "Explain MCB B, C, D trip characteristic curves"
        ],
        "whiteboardPlan": "Left: HRC Fuse & MCB Cross-Section | Center: Preece's Law Heat Balance Derivation | Right: Solved Fuse Rating Problem",
        "misconceptions": "Assuming fusing factor can be less than 1.0 (it is always > 1.1).",
        "textbookRef": "Wadhwa Ch. 14, Mehta Ch. 18",
        "assessmentQuestion": "Calculate fusing current for d=0.6mm copper wire if 0.2mm fuses at 4A."
      }
    },
    {
      "id": "EE1011_L29",
      "lectureNum": 29,
      "unit": "Unit 5: Basic Electrical Safety, Wiring & Protection",
      "title": "Residual Current Circuit Breakers (RCCB/ELCB) and Shock Protection Physics",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Residual Current Circuit Breakers (RCCB/ELCB) and Shock Protection Physics",
        "theory": "10-30 min: Derivation and mathematical formulation of Residual Current Circuit Breakers (RCCB/ELCB) and Shock Protection Physics",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Earth leakage protection, core-balance current transformer (CBCT) working principle, RCCB sensitivity ratings (30mA).",
        "equations": [
          "I_{leak} = I_{Phase} - I_{Neutral} > I_{\\Delta n}",
          "t_{trip} < 40 \\text{ ms at } 5 I_{\\Delta n}"
        ],
        "derivation": "Operating principle analysis of RCCB using vector flux summation in toroidal CBCT core under healthy vs earth fault conditions.",
        "solvedProblem": {
          "statement": "A 230V appliance develops an insulation fault creating a 500 ohm earth leakage path. Calculate leakage current and determine if a 30mA RCCB will trip.",
          "solution": "Leakage current I_{leak} = V / R_{fault} = 230 / 500 = 0.46 A = 460 mA. Since 460 mA >> 30 mA threshold rating, the RCCB CBCT core experiences net flux balance disruption and trips the circuit breaker within < 30 ms."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain core balance transformer operation inside RCCB",
          "Select appropriate RCCB sensitivities for personal safety (30mA) vs fire protection (300mA)"
        ],
        "whiteboardPlan": "Left: RCCB Toroidal Core Schematic | Center: Net Flux Cancellation Equation | Right: Solved Earth Leakage Problem",
        "misconceptions": "Thinking RCCB protects against line-to-neutral overloads (MCB protects against overload, RCCB protects against earth leakage).",
        "textbookRef": "Wadhwa Ch. 14, IEC 61008 Standard",
        "assessmentQuestion": "What RCCB sensitivity rating is mandatory for human life protection?"
      }
    },
    {
      "id": "EE1011_L30",
      "lectureNum": 30,
      "unit": "Unit 5: Basic Electrical Safety, Wiring & Protection",
      "title": "Electric Shock Hazards, Body Resistance Models, and Safety Standards (IS/IEEE)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Electric Shock Hazards, Body Resistance Models, and Safety Standards (IS/IEEE)",
        "theory": "10-30 min: Derivation and mathematical formulation of Electric Shock Hazards, Body Resistance Models, and Safety Standards (IS/IEEE)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Physiological effects of electric current on human body, body resistance (1000 ohms), Dalziel's ventricular fibrillation formula.",
        "equations": [
          "I_{threshold} = \\frac{k}{\\sqrt{t}}",
          "E_{step} = I_g (R_{f1} - R_{f2})",
          "E_{touch} = Z_{body} I_{body}"
        ],
        "derivation": "Derivation of IEEE 80 / Dalziel energy threshold equation for tolerable shock current I_{k} = 0.116 / \\sqrt{t} for 50 kg body weight based on cardiac fibrillation thresholds.",
        "solvedProblem": {
          "statement": "Calculate the maximum allowable body current and touch voltage for a exposure duration of t = 0.2 seconds assuming standard body resistance of 1000 ohms.",
          "solution": "Allowable shock current I_{body} = 0.116 / \\sqrt{0.2} = 0.116 / 0.4472 = 0.2594 A = 259.4 mA. Maximum tolerable touch voltage V_{touch} = I_{body} * R_{body} = 0.2594 * 1000 = 259.4 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain physiological thresholds: perception (1mA), let-go (10mA), fibrillation (100mA)",
          "Apply IEEE 80 touch and step voltage limits"
        ],
        "whiteboardPlan": "Left: Body Impedance Model | Center: Dalziel Fibrillation Curve Derivation | Right: Solved Touch Voltage Calculation",
        "misconceptions": "Believing voltage kills human body (it is current density through heart muscle that causes fibrillation).",
        "textbookRef": "IEEE Std 80, IS 3043, Wadhwa Ch. 12",
        "assessmentQuestion": "Calculate tolerable body current for t = 0.5s exposure duration."
      }
    },
    {
      "id": "EE1011_L31",
      "lectureNum": 31,
      "unit": "Unit 6: Introduction to Electrical Machinery & Batteries",
      "title": "Overview of Energy Conversion Principles & Electro-mechanical Energy Devices",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Overview of Energy Conversion Principles & Electro-mechanical Energy Devices",
        "theory": "10-30 min: Derivation and mathematical formulation of Overview of Energy Conversion Principles & Electro-mechanical Energy Devices",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Electromechanical energy conversion principles, field energy, co-energy, magnetic force and torque derivations.",
        "equations": [
          "W_{field} = \\int \\lambda di",
          "F_m = -\\frac{\\partial W_{field}(\\lambda, x)}{\\partial x} = \\frac{\\partial W'_{field}(i, x)}{\\partial x}"
        ],
        "derivation": "Derivation of magnetic field energy density w_f = \\frac{1}{2} \\mu H^2 and electromagnetic force F_m = \\frac{1}{2} i^2 \\frac{dL}{dx} in singly-excited linear magnetic systems.",
        "solvedProblem": {
          "statement": "A relay coil has inductance L(x) = 0.02 / (1 + 100x) H, where x is air gap in meters. Calculate electromagnetic force developed on armature when coil carries 2A at x = 2 mm.",
          "solution": "dL/dx = d/dx [0.02(1 + 100x)^{-1}] = 0.02 * (-1) * 100 * (1 + 100x)^{-2} = -2.0 / (1 + 100x)^2. At x = 0.002 m: 1 + 100(0.002) = 1.2. dL/dx = -2.0 / (1.2^2) = -2.0 / 1.44 = -1.389 H/m. Force F_m = 0.5 * I^2 * (dL/dx) = 0.5 * (2^2) * (-1.389) = -2.778 N (attraction force closing gap)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive magnetic force equation from co-energy",
          "Explain energy flow in electromechanical systems"
        ],
        "whiteboardPlan": "Left: Singly-Excited Magnetic Relay Diagram | Center: Field & Co-Energy Derivations | Right: Solved Relay Force Calculation",
        "misconceptions": "Confusing field energy W_field with co-energy W'_field for non-linear magnetic media.",
        "textbookRef": "Fitzgerald & Kingsley Ch. 3, Nagrath & Kothari Ch. 1",
        "assessmentQuestion": "Calculate magnetic field energy density for B = 1.2T in air."
      }
    },
    {
      "id": "EE1011_L32",
      "lectureNum": 32,
      "unit": "Unit 6: Introduction to Electrical Machinery & Batteries",
      "title": "Single-Phase Transformer Operating Principles, EMF Equation, and Ideal Transformer",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Single-Phase Transformer Operating Principles, EMF Equation, and Ideal Transformer",
        "theory": "10-30 min: Derivation and mathematical formulation of Single-Phase Transformer Operating Principles, EMF Equation, and Ideal Transformer",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Transformer operation, mutual induction, EMF equation E = 4.44 f N phi_m, voltage & current transformation ratio K.",
        "equations": [
          "E_1 = 4.44 f N_1 \\Phi_m",
          "E_2 = 4.44 f N_2 \\Phi_m",
          "\\frac{V_2}{V_1} = \\frac{N_2}{N_1} = K = \\frac{I_1}{I_2}"
        ],
        "derivation": "Derivation of transformer primary and secondary induced EMF equations E = 4.44 f N \\Phi_m from Faraday's law for sinusoidal flux \\Phi(t) = \\Phi_m \\sin(\\omega t).",
        "solvedProblem": {
          "statement": "A 2300V / 230V, 50Hz single-phase transformer has a core area of 100 cm^2 and maximum flux density B_m = 1.2 T. Calculate primary turns N1, secondary turns N2, and transformation ratio K.",
          "solution": "\\Phi_m = B_m * Area = 1.2 * (100 \\times 10^{-4} m^2) = 0.012 Wb. Primary EMF E1 = 4.44 * f * N1 * \\Phi_m => 2300 = 4.44 * 50 * N1 * 0.012 = 2.664 * N1 => N1 = 2300 / 2.664 = 863.36 -> 864 turns. Secondary turns N2 = N1 * (230 / 2300) = 864 / 10 = 86.4 -> 86 turns. K = 230 / 2300 = 0.1."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive 4.44 f N phi_m transformer EMF equation",
          "Apply voltage and current transformation ratios"
        ],
        "whiteboardPlan": "Left: Ideal Transformer Core Schematic | Center: Sinusoidal Flux Integration Proof | Right: Solved Transformer Turns Problem",
        "misconceptions": "Using peak flux density B_m instead of total peak flux phi_m directly in EMF equation without multiplying core area.",
        "textbookRef": "Nagrath & Kothari Ch. 3, Fitzgerald Ch. 2",
        "assessmentQuestion": "Calculate primary turns for 400V, 50Hz transformer with phi_m = 0.01 Wb."
      }
    },
    {
      "id": "EE1011_L33",
      "lectureNum": 33,
      "unit": "Unit 6: Introduction to Electrical Machinery & Batteries",
      "title": "Practical Transformer Equivalent Circuit, Losses, and Efficiency Derivations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Practical Transformer Equivalent Circuit, Losses, and Efficiency Derivations",
        "theory": "10-30 min: Derivation and mathematical formulation of Practical Transformer Equivalent Circuit, Losses, and Efficiency Derivations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Practical transformer non-idealities: winding resistance, leakage reactance, core losses (hysteresis + eddy current), equivalent circuit referred to primary/secondary, efficiency eta.",
        "equations": [
          "\\eta = \\frac{x \\cdot S_{kVA} \\cdot \\cos\\phi}{x \\cdot S_{kVA} \\cdot \\cos\\phi + P_{cu} \\cdot x^2 + P_i}",
          "x_{\\max \\eta} = \\sqrt{\\frac{P_i}{P_{cu,fl}}}"
        ],
        "derivation": "Derivation of load fraction x for maximum efficiency (variable copper loss equals constant iron loss x^2 P_{cu,fl} = P_i) from differentiation d(eta)/dx = 0.",
        "solvedProblem": {
          "statement": "A 50 kVA transformer has iron loss P_i = 500 W and full-load copper loss P_cu = 800 W. Calculate efficiency at full load pf = 0.8 lagging, and load kVA at which maximum efficiency occurs.",
          "solution": "Full-load efficiency at pf = 0.8: Output = 50 * 0.8 = 40 kW = 40,000 W. Total Losses = P_i + P_cu = 500 + 800 = 1300 W. \\eta_{fl} = 40000 / (40000 + 1300) = 40000 / 41300 = 0.9685 = 96.85%. Load fraction for max efficiency: x = \\sqrt{P_i / P_{cu}} = \\sqrt{500 / 800} = \\sqrt{0.625} = 0.7906. kVA at max efficiency = 0.7906 * 50 kVA = 39.53 kVA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Construct T-equivalent circuit of practical transformer referred to primary",
          "Derive maximum efficiency condition P_{cu} = P_i"
        ],
        "whiteboardPlan": "Left: Transformer T-Equivalent Circuit | Center: Max Efficiency Calculus Proof | Right: Solved Transformer Losses Problem",
        "misconceptions": "Assuming maximum efficiency occurs at full load (it occurs when load copper loss equals core loss).",
        "textbookRef": "Nagrath & Kothari Ch. 3, Fitzgerald Ch. 2",
        "assessmentQuestion": "Calculate kVA at max efficiency for 100 kVA transformer with P_i=1kW, P_cu=2kW."
      }
    },
    {
      "id": "EE1011_L34",
      "lectureNum": 34,
      "unit": "Unit 6: Introduction to Electrical Machinery & Batteries",
      "title": "DC Machine Construction, EMF Equation, and Motor Torque Derivations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for DC Machine Construction, EMF Equation, and Motor Torque Derivations",
        "theory": "10-30 min: Derivation and mathematical formulation of DC Machine Construction, EMF Equation, and Motor Torque Derivations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "DC machine construction: Yoke, armature core, commutator, brushes; generated EMF E_a = (P phi N Z) / (60 A); motor electromagnetic torque T_e = (P phi Z I_a) / (2 pi A).",
        "equations": [
          "E_a = \\frac{P \\Phi N Z}{60 A}",
          "T_e = \\frac{P \\Phi Z I_a}{2\\pi A} = 0.159 \\frac{P \\Phi Z I_a}{A}"
        ],
        "derivation": "Derivation of DC motor torque expression T_e = E_a I_a / \\omega_m by equating developed mechanical power P_m = T_e \\omega_m to developed electromagnetic power E_a I_a.",
        "solvedProblem": {
          "statement": "A 4-pole lap-wound DC shunt motor has Z = 480 conductors, flux per pole \\Phi = 0.02 Wb. When connected to 230V supply, armature current I_a = 50 A. Armature resistance R_a = 0.2 ohm. Calculate back EMF E_b, speed N in rpm, and developed torque T_e.",
          "solution": "For lap winding: parallel paths A = P = 4. Back EMF E_b = V - I_a R_a = 230 - (50 * 0.2) = 230 - 10 = 220 V. E_b = (P \\Phi N Z) / (60 A) => 220 = (4 * 0.02 * N * 480) / (60 * 4) = 0.16 * N => N = 220 / 0.16 = 1375 rpm. \\omega_m = 2\\pi(1375)/60 = 143.99 rad/s. Developed torque T_e = E_b I_a / \\omega_m = (220 * 50) / 143.99 = 11000 / 143.99 = 76.39 N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive DC machine EMF and Torque equations from first principles",
          "Distinguish wave winding (A=2) vs lap winding (A=P)"
        ],
        "whiteboardPlan": "Left: DC Machine Stator & Armature Cross-Section | Center: E_a and T_e Derivations | Right: Solved DC Motor Problem",
        "misconceptions": "Confusing wave winding (A=2) with lap winding (A=P) when calculating parallel paths.",
        "textbookRef": "Nagrath & Kothari Ch. 4, Fitzgerald Ch. 4",
        "assessmentQuestion": "Calculate back EMF for 230V DC motor with Ia=30A, Ra=0.5 ohm."
      }
    },
    {
      "id": "EE1011_L35",
      "lectureNum": 35,
      "unit": "Unit 6: Introduction to Electrical Machinery & Batteries",
      "title": "3-Phase Induction Motor Fundamental Working Principle & Rotating Magnetic Field",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for 3-Phase Induction Motor Fundamental Working Principle & Rotating Magnetic Field",
        "theory": "10-30 min: Derivation and mathematical formulation of 3-Phase Induction Motor Fundamental Working Principle & Rotating Magnetic Field",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Production of rotating magnetic field (RMF) of constant magnitude 1.5 F_m rotating at synchronous speed N_s = 120 f / P, slip s = (N_s - N)/N_s.",
        "equations": [
          "N_s = \\frac{120 f}{P}",
          "s = \\frac{N_s - N}{N_s}",
          "f_r = s \\cdot f"
        ],
        "derivation": "Mathematical proof that three spatially displaced (120 deg) windings carrying 3-phase currents produce a constant magnitude rotating magnetic flux vector F_{resultant} = 1.5 F_m at angular velocity \\omega_s = 2\\pi f / (P/2).",
        "solvedProblem": {
          "statement": "A 6-pole 3-phase induction motor is energized from a 50Hz supply. If rotor speed at full load is 960 rpm, calculate synchronous speed N_s, slip s, and rotor frequency f_r.",
          "solution": "Synchronous speed N_s = 120 * f / P = 120 * 50 / 6 = 1000 rpm. Slip s = (N_s - N) / N_s = (1000 - 960) / 1000 = 40 / 1000 = 0.04 = 4.0%. Rotor frequency f_r = s * f = 0.04 * 50 = 2.0 Hz."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Prove RMF constant amplitude equal to 1.5 F_m",
          "Calculate synchronous speed, rotor speed, slip, and rotor frequency"
        ],
        "whiteboardPlan": "Left: 3-Phase Stator Winding & RMF Vectors | Center: Resultant Flux Trigonometric Proof | Right: Solved Induction Motor Slip Problem",
        "misconceptions": "Believing induction motor rotor can run at exact synchronous speed (at N=Ns, rotor current and torque become zero).",
        "textbookRef": "Nagrath & Kothari Ch. 6, Fitzgerald Ch. 5",
        "assessmentQuestion": "Calculate synchronous speed for a 4-pole motor operating at 60Hz."
      }
    },
    {
      "id": "EE1011_L36",
      "lectureNum": 36,
      "unit": "Unit 6: Introduction to Electrical Machinery & Batteries",
      "title": "Electrochemical Energy Storage: Lead-Acid & Lithium-Ion Batteries, Ah/Wh Capacity Rating",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Electrochemical Energy Storage",
        "theory": "10-30 min: Derivation and mathematical formulation of Electrochemical Energy Storage: Lead-Acid & Lithium-Ion Batteries, Ah/Wh Capacity Rating",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Electrochemical battery parameters: Nominal voltage, Ah capacity, C-rating, Depth of Discharge (DoD), State of Charge (SoC), energy density.",
        "equations": [
          "E_{Wh} = V_{nominal} \\times C_{Ah}",
          "I_{discharge} = C_{rating} \\times C_{Ah}",
          "SoC = 1 - DoD"
        ],
        "derivation": "Derivation of battery energy storage capacity Wh and C-rate discharge characteristics based on Peukert's law t = H (C/I)^k.",
        "solvedProblem": {
          "statement": "A 48V, 100 Ah Lithium-ion battery bank operates at 80% Depth of Discharge (DoD). Calculate total Wh capacity, usable Wh energy, and run time when supplying a 1.2 kW load.",
          "solution": "Total Energy Capacity = 48 V * 100 Ah = 4800 Wh = 4.8 kWh. Usable Energy (at 80% DoD) = 4.8 kWh * 0.80 = 3.84 kWh = 3840 Wh. Load Power = 1.2 kW = 1200 W. Run time t = Usable Energy / Load Power = 3840 Wh / 1200 W = 3.2 hours (3 hours 12 minutes)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Compare Lead-Acid vs Lithium-Ion (LiFePO4/NMC) energy density and cycle life",
          "Calculate battery backup sizing for industrial UPS applications"
        ],
        "whiteboardPlan": "Left: Battery Electrochemical Cell Schematic | Center: Peukert's Law & C-Rate Equations | Right: Solved Battery Sizing Problem",
        "misconceptions": "Confusing Ampere-hour (Ah, electric charge) with Watt-hour (Wh, energy).",
        "textbookRef": "Linden's Handbook of Batteries, Wadhwa Ch. 15",
        "assessmentQuestion": "Calculate energy capacity in Wh for a 12V 200Ah battery."
      }
    }
  ],
  "EE1021": [
    {
      "id": "EE1021_L01",
      "lectureNum": 1,
      "unit": "Unit 1: Diode Circuits & Rectifiers",
      "title": "PN Junction Diode Physics, I-V Characteristics, and Temperature Dependence",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for PN Junction Diode Physics, I-V Characteristics, and Temperature Dependence",
        "theory": "10-30 min: Derivation and mathematical formulation of PN Junction Diode Physics, I-V Characteristics, and Temperature Dependence",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "PN junction barrier potential, depletion layer physics, Shockley diode equation, reverse saturation current I_s, temperature coefficient.",
        "equations": [
          "I = I_s \\left( e^{\\frac{V}{\\eta V_T}} - 1 \\right)",
          "V_T = \\frac{k T}{q} \\approx 26 \\text{ mV at } 300\\text{ K}",
          "I_s(T_2) = I_s(T_1) \\cdot 2^{\\frac{T_2 - T_1}{10}}"
        ],
        "derivation": "Derivation of thermal voltage V_T = kT/q from Maxwell-Boltzmann statistical distribution and temperature dependence showing reverse saturation current I_s doubles for every 10 degree C rise in junction temperature.",
        "solvedProblem": {
          "statement": "A silicon PN junction diode has reverse saturation current I_s = 10 nA at 300K. Calculate diode current I for forward bias voltage V = 0.65V assuming emission coefficient eta = 1. Also calculate I_s at 330K.",
          "solution": "At 300K: V_T = 26 mV. Forward Current I = 10\\times 10^{-9} * (exp(0.65 / 0.026) - 1) = 10\\times 10^{-9} * exp(25) = 10\\times 10^{-9} * 7.2005\\times 10^{10} = 0.720 A = 720 mA. At T2 = 330K: Delta T = 30 deg C. I_s(330K) = 10 nA * 2^(30/10) = 10 nA * 8 = 80 nA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain PN junction barrier potential formation",
          "Apply Shockley diode equation across temperatures"
        ],
        "whiteboardPlan": "Left: PN Junction Depletion Region | Center: Shockley Equation Derivation | Right: Temperature Effect Problem",
        "misconceptions": "Assuming barrier potential V_gamma increases with temperature (it decreases by -2.2 mV/deg C).",
        "textbookRef": "Millman & Halkias Ch. 2, Boylestad Ch. 1",
        "assessmentQuestion": "Calculate thermal voltage V_T at 350 K."
      }
    },
    {
      "id": "EE1021_L02",
      "lectureNum": 2,
      "unit": "Unit 1: Diode Circuits & Rectifiers",
      "title": "Diode Resistance (Static vs Dynamic) & Equivalent Models (Piecewise Linear)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Diode Resistance (Static vs Dynamic) & Equivalent Models (Piecewise Linear)",
        "theory": "10-30 min: Derivation and mathematical formulation of Diode Resistance (Static vs Dynamic) & Equivalent Models (Piecewise Linear)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Static DC resistance R_D = V/I, dynamic AC resistance r_d = eta V_T / I, piecewise linear model.",
        "equations": [
          "R_D = \\frac{V}{I}",
          "r_d = \\frac{d V}{d I} = \\frac{\\eta V_T}{I}",
          "v_D = V_{\\gamma} + i_D r_d"
        ],
        "derivation": "Derivation of dynamic AC resistance r_d by differentiating the Shockley diode equation dI/dV = I / (eta V_T) => r_d = eta V_T / I.",
        "solvedProblem": {
          "statement": "A diode operates at forward DC current I_D = 5 mA with emission coefficient eta = 1. Calculate dynamic resistance r_d at room temperature (300K). If AC voltage delta_V = 10 mV peak is applied, find AC current peak.",
          "solution": "At 300K: V_T = 26 mV. Dynamic resistance r_d = (1 * 26 mV) / 5 mA = 5.2 ohms. Peak AC current i_ac = delta_V / r_d = 10 mV / 5.2 ohms = 1.923 mA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Differentiate static DC resistance from dynamic AC resistance",
          "Construct piecewise linear diode model"
        ],
        "whiteboardPlan": "Left: I-V Tangent Slope r_d | Center: Differentiation Proof | Right: Solved AC Signal Problem",
        "misconceptions": "Confusing static resistance V/I with dynamic slope dV/dI.",
        "textbookRef": "Boylestad & Nashelsky Ch. 1, Sedra & Smith Ch. 4",
        "assessmentQuestion": "Calculate r_d for a diode operating at I_D = 2 mA."
      }
    },
    {
      "id": "EE1021_L03",
      "lectureNum": 3,
      "unit": "Unit 1: Diode Circuits & Rectifiers",
      "title": "Half-Wave Rectifier: Output Analysis, Efficiency (\\eta = 40.6\\%), and Ripple Factor Derivation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Half-Wave Rectifier",
        "theory": "10-30 min: Derivation and mathematical formulation of Half-Wave Rectifier: Output Analysis, Efficiency (\\eta = 40.6\\%), and Ripple Factor Derivation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Half-wave rectifier circuit, average DC voltage V_dc = V_m/pi, RMS voltage V_rms = V_m/2, ripple factor gamma = 1.21, efficiency eta = 40.6%.",
        "equations": [
          "V_{dc} = \\frac{V_m}{\\pi} \\approx 0.318 V_m",
          "V_{rms} = \\frac{V_m}{2} = 0.5 V_m",
          "\\gamma = \\sqrt{\\left(\\frac{V_{rms}}{V_{dc}}\\right)^2 - 1} = 1.21",
          "\\eta = \\frac{P_{dc}}{P_{ac}} = \\frac{40.6\\%}{1 + r_f/R_L}"
        ],
        "derivation": "Derivation of ripple factor gamma = 1.21 and maximum theoretical conversion efficiency eta = 40.6% by integrating half-sinusoidal output v_o(t).",
        "solvedProblem": {
          "statement": "A half-wave rectifier is fed from a 230V to 12V RMS step-down transformer. Neglecting diode resistance, calculate DC output voltage V_dc, RMS voltage V_rms, ripple voltage V_ac, and PIV rating of diode.",
          "solution": "Transformer secondary V_{sec,rms} = 12 V => V_m = 12 * \\sqrt{2} = 16.97 V. V_{dc} = V_m / \\pi = 16.97 / 3.1416 = 5.40 V. V_{rms} = V_m / 2 = 16.97 / 2 = 8.485 V. Ripple voltage V_{ac} = \\sqrt{V_{rms}^2 - V_{dc}^2} = \\sqrt{8.485^2 - 5.40^2} = \\sqrt{72.0 - 29.16} = \\sqrt{42.84} = 6.545 V. PIV = V_m = 16.97 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive half-wave rectifier V_dc, V_rms, ripple factor gamma",
          "Calculate PIV rating for single diode rectifier"
        ],
        "whiteboardPlan": "Left: Half-Wave Rectifier Waveforms | Center: Integration Derivations | Right: Solved Rectifier Problem",
        "misconceptions": "Using secondary RMS voltage directly as peak voltage V_m without multiplying by sqrt(2).",
        "textbookRef": "Millman & Halkias Ch. 3, Boylestad Ch. 2",
        "assessmentQuestion": "Calculate V_dc for half-wave rectifier with secondary peak 20V."
      }
    },
    {
      "id": "EE1021_L04",
      "lectureNum": 4,
      "unit": "Unit 1: Diode Circuits & Rectifiers",
      "title": "Full-Wave Rectifiers (Center-Tapped & Bridge): Efficiency (\\eta = 81.2\\%) & PIV Ratings",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Full-Wave Rectifiers (Center-Tapped & Bridge)",
        "theory": "10-30 min: Derivation and mathematical formulation of Full-Wave Rectifiers (Center-Tapped & Bridge): Efficiency (\\eta = 81.2\\%) & PIV Ratings",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Center-tapped and bridge full-wave rectifiers, V_dc = 2 V_m / pi, V_rms = V_m / sqrt(2), ripple factor gamma = 0.482, efficiency eta = 81.2%, PIV comparison.",
        "equations": [
          "V_{dc} = \\frac{2 V_m}{\\pi} \\approx 0.636 V_m",
          "V_{rms} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707 V_m",
          "\\gamma = \\sqrt{\\left(\\frac{0.707}{0.636}\\right)^2 - 1} = 0.482",
          "\\text{PIV}_{bridge} = V_m, \\quad \\text{PIV}_{center-tap} = 2 V_m"
        ],
        "derivation": "Derivation proving full-wave rectifier double frequency ripple (2 f) yields higher efficiency eta = 81.2% and lower ripple factor gamma = 0.482 compared to half-wave.",
        "solvedProblem": {
          "statement": "A full-wave bridge rectifier delivers 10A DC to a load R_L = 10 ohms. Calculate required transformer secondary peak voltage V_m, DC power P_dc, ripple power P_ac, and PIV of each diode.",
          "solution": "V_{dc} = I_{dc} * R_L = 10A * 10 ohms = 100 V. V_{dc} = 2 V_m / \\pi => V_m = (100 * \\pi) / 2 = 157.08 V. P_{dc} = V_{dc} * I_{dc} = 100 * 10 = 1000 W (1 kW). Ripple factor gamma = 0.482 => P_{ac,ripple} = \\gamma^2 * P_{dc} = 0.482^2 * 1000 = 232.3 W. PIV per diode in Bridge = V_m = 157.08 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Compare Center-Tapped vs Bridge FWR topologes",
          "Derive FWR efficiency 81.2% and ripple factor 0.482"
        ],
        "whiteboardPlan": "Left: Bridge & Center-Tap Schematics | Center: FWR Derivation Proofs | Right: Solved Bridge Rectifier Problem",
        "misconceptions": "Confusing PIV of Bridge (V_m) with Center-Tap (2 V_m).",
        "textbookRef": "Boylestad Ch. 2, Sedra & Smith Ch. 4",
        "assessmentQuestion": "Calculate PIV rating for center-tapped FWR with V_m = 30V."
      }
    },
    {
      "id": "EE1021_L05",
      "lectureNum": 5,
      "unit": "Unit 1: Diode Circuits & Rectifiers",
      "title": "Power Supply Filters: Inductor, Capacitor, L-Section (LC), and \\pi-Filters",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Power Supply Filters",
        "theory": "10-30 min: Derivation and mathematical formulation of Power Supply Filters: Inductor, Capacitor, L-Section (LC), and \\pi-Filters",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Smoothing filters: C-filter ripple gamma = 1 / (4 sqrt(3) f C R_L), L-filter, LC section, pi-filter ripple factor.",
        "equations": [
          "\\gamma_{C-filter} = \\frac{1}{4 \\sqrt{3} f C R_L}",
          "\\gamma_{LC} = \\frac{\\sqrt{2}}{3} \\frac{X_C}{X_L} = \\frac{1}{6 \\sqrt{2} \\omega^2 L C}",
          "\\gamma_{\\pi} = \\frac{\\sqrt{2} X_{C1} X_{C2}}{R_L X_L}"
        ],
        "derivation": "Derivation of capacitor filter ripple factor gamma = 1 / (4 sqrt(3) f C R_L) from linear approximation of capacitor discharge curve V_r(p-p) = I_dc / (2 f C).",
        "solvedProblem": {
          "statement": "A full-wave rectifier operating at 50Hz (ripple freq 100Hz) feeds a load R_L = 500 ohms through a filter capacitor C = 100 \\mu F. If peak secondary voltage V_m = 30V, calculate DC output voltage V_dc and ripple factor.",
          "solution": "V_{dc} = V_m - \\frac{I_{dc}}{4 f C} = V_m - \\frac{V_{dc}}{4 f C R_L} => V_{dc} (1 + \\frac{1}{4 * 50 * 100\\times 10^{-6} * 500}) = 30 => V_{dc} (1 + 0.10) = 30 => V_{dc} = 27.27 V. Ripple factor gamma = 1 / (4 \\sqrt{3} * 50 * 100\\times 10^{-6} * 500) = 1 / (0.3464 * 10) = 0.0289 (2.89%)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive ripple factor formulas for C and LC filters",
          "Design smoothing filter for regulated DC power supply"
        ],
        "whiteboardPlan": "Left: Filter Topologies (C, LC, pi) | Center: Capacitor Discharge Derivation | Right: Solved C-Filter Problem",
        "misconceptions": "Using fundamental frequency f instead of ripple frequency 2f for full-wave filter calculations.",
        "textbookRef": "Millman & Halkias Ch. 3, Boylestad Ch. 2",
        "assessmentQuestion": "Calculate ripple factor for C=470uF, R_L=100 ohms, f=50Hz FWR."
      }
    },
    {
      "id": "EE1021_L06",
      "lectureNum": 6,
      "unit": "Unit 1: Diode Circuits & Rectifiers",
      "title": "Zener Diode Characteristics, Breakdown Mechanisms (Zener vs Avalanche), and Voltage Regulator Design",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Zener Diode Characteristics, Breakdown Mechanisms (Zener vs Avalanche), and Voltage Regulator Design",
        "theory": "10-30 min: Derivation and mathematical formulation of Zener Diode Characteristics, Breakdown Mechanisms (Zener vs Avalanche), and Voltage Regulator Design",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Zener breakdown (narrow junction, field emission) vs Avalanche breakdown (wide junction, impact ionization), Zener shunt regulator design.",
        "equations": [
          "V_Z = \\text{Constant}",
          "I_S = \\frac{V_{in} - V_Z}{R_S}",
          "I_S = I_Z + I_L",
          "R_{S,\\max} = \\frac{V_{in,\\min} - V_Z}{I_{L,\\max} + I_{Z,\\min}}"
        ],
        "derivation": "Mathematical derivation of Zener shunt regulator limits (R_S,max and R_S,min) for variable line voltage V_in and variable load current I_L to ensure Zener remains in breakdown region.",
        "solvedProblem": {
          "statement": "Design a Zener voltage regulator to provide V_o = 10V to a load drawing I_L = 0 to 50 mA. Supply voltage V_in varies from 15V to 20V. Minimum Zener current I_Z,min = 5 mA and max Zener power rating P_Z,max = 2 W. Find suitable series resistor R_S.",
          "solution": "Max Zener current I_Z,max = P_Z,max / V_Z = 2W / 10V = 200 mA. R_S,max occurs at V_in,min (15V) and I_L,max (50mA): R_S,max = (15 - 10) / (50mA + 5mA) = 5 / 0.055 = 90.9 ohms. R_S,min occurs at V_in,max (20V) and I_L,min (0mA): R_S,min = (20 - 10) / (200mA + 0) = 10 / 0.20 = 50 ohms. Choose standard resistor R_S = 68 ohms (within 50 to 90.9 ohms)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Distinguish Zener breakdown from Avalanche breakdown mechanisms",
          "Design Zener shunt voltage regulator for line and load variations"
        ],
        "whiteboardPlan": "Left: Zener I-V Curve & Regulator Schematic | Center: R_S Range Derivations | Right: Solved Zener Design Problem",
        "misconceptions": "Selecting R_S outside valid range resulting in Zener exiting breakdown or exceeding power rating.",
        "textbookRef": "Boylestad Ch. 2, Sedra & Smith Ch. 4",
        "assessmentQuestion": "Calculate maximum Zener power dissipation for V_Z = 12V and I_Z,max = 100 mA."
      }
    },
    {
      "id": "EE1021_L07",
      "lectureNum": 7,
      "unit": "Unit 2: Transistor Biasing & DC Thermal Stability",
      "title": "BJT Operating Modes, Input/Output Characteristics in CE, CB, and CC Configurations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for BJT Operating Modes, Input/Output Characteristics in CE, CB, and CC Configurations",
        "theory": "10-30 min: Derivation and mathematical formulation of BJT Operating Modes, Input/Output Characteristics in CE, CB, and CC Configurations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "BJT structure (NPN, PNP), Active, Cutoff, Saturation modes, Common Emitter (CE), Common Base (CB), Common Collector (CC) curves.",
        "equations": [
          "I_E = I_B + I_C",
          "I_C = \\alpha I_E + I_{CBO}",
          "I_C = \\beta I_B + I_{CEO}",
          "\\beta = \\frac{\\alpha}{1 - \\alpha}"
        ],
        "derivation": "Derivation of relationship between current amplification factors alpha and beta: beta = alpha / (1 - alpha) and collector current expression including leakage currents.",
        "solvedProblem": {
          "statement": "A BJT has alpha = 0.99 and base current I_B = 20 \\mu A. If collector leakage current I_{CBO} = 0.5 \\mu A, calculate beta, total collector current I_C, and emitter current I_E.",
          "solution": "beta = alpha / (1 - alpha) = 0.99 / (1 - 0.99) = 0.99 / 0.01 = 99. I_{CEO} = (1 + beta) * I_{CBO} = (1 + 99) * 0.5 \\mu A = 100 * 0.5 \\mu A = 50 \\mu A = 0.05 mA. I_C = beta * I_B + I_{CEO} = 99 * (20 \\times 10^{-3} mA) + 0.05 mA = 1.98 mA + 0.05 mA = 2.03 mA. I_E = I_C + I_B = 2.03 mA + 0.02 mA = 2.05 mA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Compare CE, CB, CC configuration characteristics (gain, impedance)",
          "Derive beta = alpha / (1 - alpha) relation"
        ],
        "whiteboardPlan": "Left: CE, CB, CC Schematics | Center: Current Factor Derivations | Right: Solved Leakage Current Problem",
        "misconceptions": "Assuming alpha can be greater than 1.0 (alpha is always < 1.0, typically 0.95 to 0.995).",
        "textbookRef": "Boylestad Ch. 3, Millman & Halkias Ch. 5",
        "assessmentQuestion": "Calculate beta for alpha = 0.98."
      }
    },
    {
      "id": "EE1021_L08",
      "lectureNum": 8,
      "unit": "Unit 2: Transistor Biasing & DC Thermal Stability",
      "title": "Transistor Biasing & Q-Point Construction on DC/AC Load Lines",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Transistor Biasing & Q-Point Construction on DC/AC Load Lines",
        "theory": "10-30 min: Derivation and mathematical formulation of Transistor Biasing & Q-Point Construction on DC/AC Load Lines",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Quiescent operating point (Q-point), DC load line equation V_CE = V_CC - I_C R_C, AC load line slope, selection for maximum symmetrical swing.",
        "equations": [
          "V_{CE} = V_{CC} - I_C (R_C + R_E)",
          "I_{C,sat} = \\frac{V_{CC}}{R_C + R_E}",
          "V_{CE,cutoff} = V_{CC}"
        ],
        "derivation": "Derivation of DC load line equation from KVL around collector-emitter loop and determination of optimal Q-point at midpoint for maximum unclipped AC signal swing.",
        "solvedProblem": {
          "statement": "A CE amplifier has V_CC = 12V, R_C = 2.2 k\\Omega, R_E = 1.0 k\\Omega. Draw the DC load line. If Q-point current I_CQ = 2 mA, calculate V_CEQ and maximum peak-to-peak unclipped output voltage swing.",
          "solution": "Saturation current I_{C,sat} = V_{CC} / (R_C + R_E) = 12 / (2200 + 1000) = 12 / 3200 = 3.75 mA. Cutoff voltage V_{CE,cutoff} = 12 V. At I_CQ = 2 mA: V_CEQ = V_{CC} - I_CQ (R_C + R_E) = 12 - 2 mA * 3.2 k\\Omega = 12 - 6.4 = 5.6 V. Max symmetrical swing = 2 * min(V_CEQ - V_{CE,sat}, V_{CC} - V_CEQ) = 2 * min(5.6 - 0.2, 12 - 5.6) = 2 * min(5.4, 6.4) = 10.8 V peak-to-peak."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Construct DC load line on output characteristics",
          "Determine Q-point for maximum symmetrical AC voltage swing"
        ],
        "whiteboardPlan": "Left: Output Characteristics & DC Load Line | Center: Load Line KVL Derivation | Right: Solved Q-Point Swing Problem",
        "misconceptions": "Confusing DC load line slope -1/(R_C+R_E) with AC load line slope -1/(R_C || R_L).",
        "textbookRef": "Boylestad Ch. 4, Sedra & Smith Ch. 5",
        "assessmentQuestion": "Find V_CEQ for V_CC=15V, I_CQ=3mA, R_C=3k\\Omega, R_E=1k\\Omega."
      }
    },
    {
      "id": "EE1021_L09",
      "lectureNum": 9,
      "unit": "Unit 2: Transistor Biasing & DC Thermal Stability",
      "title": "Stability Factors (S, S', S'') Derivation & Fixed Bias Circuit Analysis",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Stability Factors (S, S', S'') Derivation & Fixed Bias Circuit Analysis",
        "theory": "10-30 min: Derivation and mathematical formulation of Stability Factors (S, S', S'') Derivation & Fixed Bias Circuit Analysis",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Thermal stability definitions: S = dI_C/dI_CO, S' = dI_C/dV_BE, S'' = dI_C/dbeta, Fixed bias circuit stability analysis.",
        "equations": [
          "S = \\frac{1 + \\beta}{1 - \\beta \\frac{d I_B}{d I_C}}",
          "S_{\\text{fixed bias}} = 1 + \\beta"
        ],
        "derivation": "General derivation of stability factor S = (1 + beta) / (1 - beta (dI_B/dI_C)) and proof that fixed bias circuit has poorest stability S = 1 + beta.",
        "solvedProblem": {
          "statement": "A fixed bias circuit has V_CC = 10V, R_B = 470 k\\Omega, R_C = 2.2 k\\Omega, and transistor beta = 100. Calculate Q-point (I_CQ, V_CEQ) and stability factor S. If beta increases to 150 due to temperature, find new I_CQ.",
          "solution": "I_BQ = (V_CC - V_BE) / R_B = (10 - 0.7) / 470 k\\Omega = 9.3V / 470 k\\Omega = 19.79 \\mu A. I_CQ = beta * I_BQ = 100 * 19.79 \\mu A = 1.979 mA. V_CEQ = 10 - 1.979 mA * 2.2 k\\Omega = 10 - 4.35 = 5.65 V. Stability factor S = 1 + beta = 101. If beta increases to 150: new I_CQ = 150 * 19.79 \\mu A = 2.968 mA (50% shift in Q-point!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive general formula for stability factor S",
          "Analyze fixed bias instability under temperature variations"
        ],
        "whiteboardPlan": "Left: Fixed Bias Circuit Schematic | Center: Stability Factor S Derivation | Right: Solved Temperature Drift Problem",
        "misconceptions": "Assuming fixed bias is suitable for precision amplifiers (it is thermally unstable).",
        "textbookRef": "Boylestad Ch. 4, Millman & Halkias Ch. 5",
        "assessmentQuestion": "Calculate stability factor S for fixed bias with beta = 200."
      }
    },
    {
      "id": "EE1021_L10",
      "lectureNum": 10,
      "unit": "Unit 2: Transistor Biasing & DC Thermal Stability",
      "title": "Collector-to-Base Bias & Emitter Feedback Bias Circuit Stability Analysis",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Collector-to-Base Bias & Emitter Feedback Bias Circuit Stability Analysis",
        "theory": "10-30 min: Derivation and mathematical formulation of Collector-to-Base Bias & Emitter Feedback Bias Circuit Stability Analysis",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Collector-to-base feedback bias, emitter resistor feedback bias, mathematical expressions for improved stability factor S.",
        "equations": [
          "S_{\\text{collector bias}} = \\frac{1 + \\beta}{1 + \\beta \\frac{R_C}{R_B + R_C}}",
          "S_{\\text{emitter bias}} = \\frac{1 + \\beta}{1 + \\beta \\frac{R_E}{R_B + R_E}}"
        ],
        "derivation": "Derivation of negative feedback mechanism in collector-to-base bias circuit reducing Q-point shift: as I_C increases, V_C drops, lowering I_B = (V_C - V_BE)/R_B, stabilizing I_C.",
        "solvedProblem": {
          "statement": "In a collector-to-base bias circuit, V_CC = 15V, R_C = 3.3 k\\Omega, R_B = 330 k\\Omega, beta = 100. Calculate Q-point (I_CQ, V_CEQ) and stability factor S.",
          "solution": "Base loop KVL: V_CC - (I_C + I_B) R_C - I_B R_B - V_BE = 0. Since I_C = beta I_B: 15 - 0.7 = I_B (R_B + (1+beta) R_C) => 14.3 = I_B (330k + 101 * 3.3k) = I_B (330k + 333.3k) = I_B (663.3 k\\Omega). I_BQ = 14.3 / 663.3k = 21.56 \\mu A. I_CQ = 100 * 21.56 \\mu A = 2.156 mA. V_CEQ = 15 - 2.156mA * 3.3k = 15 - 7.11 = 7.89 V. Stability Factor S = (1 + 100) / (1 + 100 * (3.3k / (330k + 3.3k))) = 101 / (1 + 100 * (3.3 / 333.3)) = 101 / (1 + 0.99) = 101 / 1.99 = 50.75 (much better than 101)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain negative feedback stabilization mechanism",
          "Derive stability factor S for collector feedback bias"
        ],
        "whiteboardPlan": "Left: Collector Feedback Circuit | Center: Negative Feedback KVL Proof | Right: Solved Collector Bias Problem",
        "misconceptions": "Forgetting to include (1+beta) multiplier on R_C when calculating base current.",
        "textbookRef": "Boylestad Ch. 4, Sedra & Smith Ch. 5",
        "assessmentQuestion": "Calculate stability factor S for R_B=200k, R_C=2k, beta=100."
      }
    },
    {
      "id": "EE1021_L11",
      "lectureNum": 11,
      "unit": "Unit 2: Transistor Biasing & DC Thermal Stability",
      "title": "Voltage Divider Bias (Self-Bias Circuit) & Exact Stability Factor S Derivation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Voltage Divider Bias (Self-Bias Circuit) & Exact Stability Factor S Derivation",
        "theory": "10-30 min: Derivation and mathematical formulation of Voltage Divider Bias (Self-Bias Circuit) & Exact Stability Factor S Derivation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Voltage divider (self-bias) circuit, Thevenin equivalent V_th and R_th, exact stability factor S derivation, design rule R_th <= 0.1 beta R_E.",
        "equations": [
          "V_{th} = V_{CC} \\frac{R_2}{R_1 + R_2}",
          "R_{th} = R_1 \\parallel R_2",
          "S = (1 + \\beta) \\frac{1 + \\frac{R_{th}}{R_E}}{1 + \\beta + \\frac{R_{th}}{R_E}} \\approx 1 + \\frac{R_{th}}{R_E}"
        ],
        "derivation": "Rigorous proof that voltage divider bias achieves near-ideal thermal stability S -> 1 when R_th << beta R_E, making Q-point independent of transistor beta.",
        "solvedProblem": {
          "statement": "Design a Voltage Divider Bias circuit for V_CC = 12V, Q-point I_CQ = 2 mA, V_CEQ = 6V using NPN transistor with beta = 100, V_BE = 0.7V. Assume V_RE = 0.1 V_CC and design rule R_th = 0.1 beta R_E.",
          "solution": "V_E = 0.1 * 12V = 1.2V => R_E = V_E / I_EQ \\approx 1.2V / 2mA = 600 ohms. V_C = V_CE + V_E = 6 + 1.2 = 7.2V => R_C = (12 - 7.2) / 2mA = 4.8V / 2mA = 2.4 k\\Omega. R_th = 0.1 * beta * R_E = 0.1 * 100 * 600 = 6 k\\Omega. V_th = V_BE + V_E + I_BQ R_th = 0.7 + 1.2 + (0.02mA * 6k) = 1.9 + 0.12 = 2.02 V. V_th = V_CC * R2 / (R1 + R2) => R2 / (R1 + R2) = 2.02 / 12 = 0.1683. Since R_th = R1 * R2 / (R1 + R2) = 6k => R1 * 0.1683 = 6k => R1 = 35.65 k\\Omega. R2 = 6k / (1 - 0.1683) = 7.21 k\\Omega. Stability factor S = (1+100)*(1 + 6k/600) / (1 + 100 + 6k/600) = 101 * 11 / (101 + 10) = 1111 / 111 = 10.01 (excellent stability!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply Thevenin theorem to base circuit of self-bias configuration",
          "Derive exact stability factor S and design rule R_th <= 0.1 beta R_E"
        ],
        "whiteboardPlan": "Left: Self-Bias Circuit & Thevenin Equivalent | Center: Stability Factor S Limits Proof | Right: Solved Complete Design Problem",
        "misconceptions": "Choosing R1 and R2 too large violating R_th <= 0.1 beta R_E condition.",
        "textbookRef": "Boylestad Ch. 4, Millman & Halkias Ch. 5",
        "assessmentQuestion": "Calculate stability factor S for R_th = 5 k\\Omega, R_E = 1 k\\Omega, beta = 100."
      }
    },
    {
      "id": "EE1021_L12",
      "lectureNum": 12,
      "unit": "Unit 2: Transistor Biasing & DC Thermal Stability",
      "title": "Thermal Runaway Physics, Heat Sinks, Thermal Resistance, and Stability Criterion",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Thermal Runaway Physics, Heat Sinks, Thermal Resistance, and Stability Criterion",
        "theory": "10-30 min: Derivation and mathematical formulation of Thermal Runaway Physics, Heat Sinks, Thermal Resistance, and Stability Criterion",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Thermal runaway mechanism, thermal resistance theta_JA, junction temp T_J = T_A + P_D theta_JA, condition to prevent thermal runaway dP_D/dT_J < 1/theta_JA.",
        "equations": [
          "T_J = T_A + P_D (\\theta_{JC} + \\theta_{CS} + \\theta_{SA})",
          "\\frac{d P_D}{d T_J} < \\frac{1}{\\theta_{JA}}",
          "V_{CE} < \\frac{V_{CC}}{2} \\quad \\text{(thermal stability criterion)}"
        ],
        "derivation": "Derivation of thermal stability criterion dP_D/dT_J < 1/theta_JA showing that maintaining V_CE < V_CC / 2 guarantees thermal stability against thermal runaway.",
        "solvedProblem": {
          "statement": "A power transistor dissipates P_D = 10 W. Thermal resistances are theta_JC = 1.5 deg C/W, theta_CS = 0.5 deg C/W, theta_SA = 3.0 deg C/W. If ambient temperature T_A = 35 deg C, calculate junction temperature T_J and verify if it exceeds T_J,max = 150 deg C.",
          "solution": "Total thermal resistance theta_JA = theta_JC + theta_CS + theta_SA = 1.5 + 0.5 + 3.0 = 5.0 deg C/W. Junction temperature T_J = T_A + P_D * theta_JA = 35 + (10 * 5.0) = 35 + 50 = 85 deg C. Since 85 deg C < 150 deg C, the transistor operates safely within thermal limits."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain thermal runaway physical process in BJTs",
          "Calculate heat sink thermal resistance theta_SA"
        ],
        "whiteboardPlan": "Left: Thermal Equivalent Circuit (Electric-Thermal Analogy) | Center: Thermal Runaway Differential Criterion | Right: Solved Heat Sink Sizing Problem",
        "misconceptions": "Confusing junction-to-case thermal resistance with case-to-sink thermal resistance.",
        "textbookRef": "Millman & Halkias Ch. 5, Sedra & Smith Ch. 5",
        "assessmentQuestion": "Calculate maximum allowable power dissipation for T_J,max=150C, T_A=30C, theta_JA=10 C/W."
      }
    },
    {
      "id": "EE1021_L13",
      "lectureNum": 13,
      "unit": "Unit 3: Small-Signal Low-Frequency BJT & FET Amplifiers",
      "title": "Transistor Hybrid (h) Parameter Model & Conversion to Physical Quantities",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Transistor Hybrid (h) Parameter Model & Conversion to Physical Quantities",
        "theory": "10-30 min: Derivation and mathematical formulation of Transistor Hybrid (h) Parameter Model & Conversion to Physical Quantities",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "h-parameter model of BJT (h_ie, h_re, h_fe, h_oe), conversion to r_e model parameters.",
        "equations": [
          "V_1 = h_i I_1 + h_r V_2",
          "I_2 = h_f I_1 + h_o V_2",
          "r_e = \\frac{V_T}{I_E}"
        ],
        "derivation": "Derivation of h-parameter two-port equations and relationship with physical r_e model: h_ie = (1+beta) r_e, h_fe = beta.",
        "solvedProblem": {
          "statement": "A BJT has h_ie = 1.1 k\\Omega, h_fe = 100, h_re = 2.5 x 10^-4, h_oe = 25 \\mu S. Calculate equivalent r_e and beta.",
          "solution": "r_e = h_ie / (1 + h_fe) = 1100 / 101 = 10.89 ohms. beta = h_fe = 100. Verification: I_E = V_T / r_e = 26mV / 10.89 = 2.387 mA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Understand 2-port h-parameter representation",
          "Convert between h-parameter and r_e parameters"
        ],
        "whiteboardPlan": "Left: BJT h-Parameter Equivalent Circuit | Center: Two-Port Derivations | Right: Solved Conversion Problem",
        "misconceptions": "Mixing up hybrid input resistance h_ie with emitter dynamic resistance r_e.",
        "textbookRef": "Boylestad Ch. 5, Millman & Halkias Ch. 8",
        "assessmentQuestion": "Find r_e for h_ie = 2.2 k\\Omega and h_fe = 200."
      }
    },
    {
      "id": "EE1021_L14",
      "lectureNum": 14,
      "unit": "Unit 3: Small-Signal Low-Frequency BJT & FET Amplifiers",
      "title": "Common Emitter (CE) Amplifier Analysis: Voltage Gain (A_v), Current Gain (A_i), R_{in}, R_{out}",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Common Emitter (CE) Amplifier Analysis",
        "theory": "10-30 min: Derivation and mathematical formulation of Common Emitter (CE) Amplifier Analysis: Voltage Gain (A_v), Current Gain (A_i), R_{in}, R_{out}",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "CE amplifier AC equivalent model, voltage gain A_v = -g_m (R_C || R_L), input impedance R_in = R_1 || R_2 || h_ie, output impedance R_out.",
        "equations": [
          "A_v = -\\frac{h_{fe} (R_C \\parallel R_L)}{h_{ie}}",
          "A_i = -h_{fe} \\frac{R_B}{R_B + Z_i}",
          "Z_{in} = R_1 \\parallel R_2 \\parallel h_{ie}"
        ],
        "derivation": "Derivation of small-signal voltage gain A_v showing 180-degree phase inversion between input and output in CE amplifier.",
        "solvedProblem": {
          "statement": "A CE amplifier has R1 = 47k, R2 = 10k, R_C = 2.2k, R_L = 4.7k, r_e = 10 ohms, beta = 100. Calculate input impedance R_in, voltage gain A_v, and overall gain A_vs.",
          "solution": "R_B = R1 || R2 = 47k || 10k = 8.246 k\\Omega. Z_i = beta * r_e = 100 * 10 = 1.0 k\\Omega. R_in = R_B || Z_i = 8.246k || 1.0k = 892 ohms. Load R_L' = R_C || R_L = 2.2k || 4.7k = 1.498 k\\Omega. Voltage gain A_v = -R_L' / r_e = -1498 / 10 = -149.8."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive voltage gain and input/output impedances for CE amplifier",
          "Explain 180-degree phase shift in CE stage"
        ],
        "whiteboardPlan": "Left: CE AC Equivalent Circuit | Center: Small-Signal KVL Derivations | Right: Solved CE Gain Problem",
        "misconceptions": "Forgetting parallel combination of R_C and load R_L when computing AC voltage gain.",
        "textbookRef": "Boylestad Ch. 5, Sedra & Smith Ch. 5",
        "assessmentQuestion": "Calculate A_v for r_e = 15 ohms and R_L' = 3 k\\Omega."
      }
    },
    {
      "id": "EE1021_L15",
      "lectureNum": 15,
      "unit": "Unit 3: Small-Signal Low-Frequency BJT & FET Amplifiers",
      "title": "Common Collector (Emitter Follower) & Common Base Amplifier Derivations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Common Collector (Emitter Follower) & Common Base Amplifier Derivations",
        "theory": "10-30 min: Derivation and mathematical formulation of Common Collector (Emitter Follower) & Common Base Amplifier Derivations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Common collector (emitter follower) unity voltage gain A_v approx 1, high R_in, low R_out; Common base high frequency response, high A_v, unity A_i.",
        "equations": [
          "A_{v,CC} \\approx 1",
          "Z_{in,CC} \\approx R_B \\parallel [\\beta (r_e + R_E)]",
          "Z_{out,CC} \\approx r_e + \\frac{R_B \\parallel R_s}{\\beta}"
        ],
        "derivation": "Derivation of emitter follower low output impedance Z_out showing buffer impedance transformation capability.",
        "solvedProblem": {
          "statement": "An Emitter Follower has beta = 100, R_E = 1 k\\Omega, r_e = 12 ohms, R_B = 10 k\\Omega, driven by source with R_s = 600 ohms. Calculate voltage gain A_v and output impedance Z_out.",
          "solution": "A_v = R_E / (r_e + R_E) = 1000 / (12 + 1000) = 1000 / 1012 = 0.988 (unity gain). Output impedance Z_out = r_e + (R_B || R_s) / beta = 12 + (10000 || 600) / 100 = 12 + 566 / 100 = 12 + 5.66 = 17.66 ohms (very low!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Emitter Follower impedance transformation capability",
          "Compare CE, CC, CB amplifier applications"
        ],
        "whiteboardPlan": "Left: Emitter Follower Schematic | Center: Z_out Derivation Proof | Right: Solved Buffer Problem",
        "misconceptions": "Expecting high voltage gain from an emitter follower (its voltage gain is slightly less than 1.0).",
        "textbookRef": "Boylestad Ch. 5, Sedra & Smith Ch. 5",
        "assessmentQuestion": "Calculate Z_out for r_e = 10 ohms, R_B || R_s = 1 k\\Omega, beta = 100."
      }
    },
    {
      "id": "EE1021_L16",
      "lectureNum": 16,
      "unit": "Unit 3: Small-Signal Low-Frequency BJT & FET Amplifiers",
      "title": "JFET Construction, Shockley's Equation, Transfer/Drain Characteristics, and Transconductance (g_m)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for JFET Construction, Shockley's Equation, Transfer/Drain Characteristics, and Transconductance (g_m)",
        "theory": "10-30 min: Derivation and mathematical formulation of JFET Construction, Shockley's Equation, Transfer/Drain Characteristics, and Transconductance (g_m)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "JFET construction (N-channel, P-channel), Pinch-off voltage V_P, Shockley's equation, transconductance g_m = dI_D/dV_GS.",
        "equations": [
          "I_D = I_{DSS} \\left( 1 - \\frac{V_{GS}}{V_P} \\right)^2",
          "g_m = g_{m0} \\left( 1 - \\frac{V_{GS}}{V_P} \\right)",
          "g_{m0} = \\frac{2 I_{DSS}}{|V_P|}"
        ],
        "derivation": "Derivation of transconductance formula g_m = dI_D/dV_GS by differentiating Shockley's quadratic equation.",
        "solvedProblem": {
          "statement": "A JFET has I_DSS = 10 mA and V_P = -4V. Calculate drain current I_D and transconductance g_m at V_GS = -1.5V.",
          "solution": "g_{m0} = 2 * I_DSS / |V_P| = (2 * 10 mA) / 4V = 5.0 mS. I_D = 10 mA * (1 - (-1.5 / -4))^2 = 10 mA * (1 - 0.375)^2 = 10 mA * 0.625^2 = 10 mA * 0.3906 = 3.91 mA. g_m = 5.0 mS * (1 - 0.375) = 5.0 * 0.625 = 3.125 mS."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive transconductance g_m from Shockley equation",
          "Plot JFET drain and transfer characteristics"
        ],
        "whiteboardPlan": "Left: JFET Cross-Section & I-V Curves | Center: g_m Derivative Derivation | Right: Solved JFET Bias Problem",
        "misconceptions": "Applying positive V_GS to N-channel JFET (gate-channel junction must remain reverse biased).",
        "textbookRef": "Boylestad Ch. 6, Sedra & Smith Ch. 6",
        "assessmentQuestion": "Calculate g_{m0} for I_DSS = 12 mA and V_P = -3V."
      }
    },
    {
      "id": "EE1021_L17",
      "lectureNum": 17,
      "unit": "Unit 3: Small-Signal Low-Frequency BJT & FET Amplifiers",
      "title": "MOSFET Construction (Depletion & Enhancement Type) & Threshold Voltage Physics",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for MOSFET Construction (Depletion & Enhancement Type) & Threshold Voltage Physics",
        "theory": "10-30 min: Derivation and mathematical formulation of MOSFET Construction (Depletion & Enhancement Type) & Threshold Voltage Physics",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "D-MOSFET and E-MOSFET physics, inversion layer formation, threshold voltage V_th, square-law saturation equation.",
        "equations": [
          "I_D = k_n' \\frac{W}{L} \\left( (V_{GS} - V_{th}) V_{DS} - \\frac{1}{2} V_{DS}^2 \\right)",
          "I_D = K (V_{GS} - V_{th})^2 \\quad \\text{in saturation}",
          "K = \\frac{1}{2} \\mu_n C_{ox} \\frac{W}{L}"
        ],
        "derivation": "Derivation of MOSFET saturation condition V_DS >= V_GS - V_th and quadratic drain current equation from channel charge accumulation.",
        "solvedProblem": {
          "statement": "An enhancement N-channel MOSFET has V_th = 1.5V and K = 0.5 mA/V^2. Calculate I_D for V_GS = 3.5V and V_DS = 5V. Verify if transistor is in saturation region.",
          "solution": "V_GS - V_th = 3.5 - 1.5 = 2.0 V. Since V_DS = 5V > (V_GS - V_th = 2.0V), MOSFET is in Saturation. I_D = K * (V_GS - V_th)^2 = 0.5 mA/V^2 * (2.0)^2 = 0.5 * 4 = 2.0 mA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain channel inversion physics and threshold voltage V_th",
          "Identify Triode vs Saturation operating regions"
        ],
        "whiteboardPlan": "Left: MOSFET Structure & Inversion Layer | Center: Square-Law Derivation | Right: Solved MOSFET Saturation Problem",
        "misconceptions": "Using triode equation when MOSFET is operating in saturation region.",
        "textbookRef": "Sedra & Smith Ch. 6, Boylestad Ch. 6",
        "assessmentQuestion": "Calculate I_D in saturation for K=1 mA/V^2, V_GS=4V, V_th=1V."
      }
    },
    {
      "id": "EE1021_L18",
      "lectureNum": 18,
      "unit": "Unit 3: Small-Signal Low-Frequency BJT & FET Amplifiers",
      "title": "FET Small-Signal Models & Common Source (CS) / Common Drain (CD) Amplifier Derivations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for FET Small-Signal Models & Common Source (CS) / Common Drain (CD) Amplifier Derivations",
        "theory": "10-30 min: Derivation and mathematical formulation of FET Small-Signal Models & Common Source (CS) / Common Drain (CD) Amplifier Derivations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "FET small-signal equivalent circuit, voltage gain A_v = -g_m (r_d || R_D || R_L), input resistance R_in = R_G.",
        "equations": [
          "A_v = -g_m (R_D \\parallel R_L)",
          "Z_{in} = R_G",
          "Z_{out} = R_D \\parallel r_d"
        ],
        "derivation": "Derivation of Common Source (CS) amplifier voltage gain A_v and infinite input impedance advantage over BJT.",
        "solvedProblem": {
          "statement": "A CS FET amplifier has g_m = 2.5 mS, r_d = 40 k\\Omega, R_D = 4.7 k\\Omega, R_L = 10 k\\Omega, R_G = 1 M\\Omega. Calculate input impedance Z_in, output impedance Z_out, and voltage gain A_v.",
          "solution": "Z_in = R_G = 1.0 M\\Omega. Load AC resistance R_L' = r_d || R_D || R_L = 40k || 4.7k || 10k = 3.01 k\\Omega. Voltage gain A_v = -g_m * R_L' = -2.5 mS * 3.01 k\\Omega = -7.53."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive CS FET amplifier voltage gain A_v",
          "Explain advantages of FET extremely high input impedance"
        ],
        "whiteboardPlan": "Left: CS FET AC Equivalent Circuit | Center: Small-Signal Model Equations | Right: Solved CS Amplifier Problem",
        "misconceptions": "Neglecting FET internal drain resistance r_d in precision gain calculations.",
        "textbookRef": "Boylestad Ch. 7, Sedra & Smith Ch. 6",
        "assessmentQuestion": "Calculate A_v for g_m = 4 mS and R_D || R_L = 2.5 k\\Omega."
      }
    },
    {
      "id": "EE1021_L19",
      "lectureNum": 19,
      "unit": "Unit 3: Small-Signal Low-Frequency BJT & FET Amplifiers",
      "title": "High-Frequency BJT Response: Hybrid-\\pi Model, Miller\u2019s Theorem, and Upper Cut-off Frequency",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for High-Frequency BJT Response",
        "theory": "10-30 min: Derivation and mathematical formulation of High-Frequency BJT Response: Hybrid-\\pi Model, Miller\u2019s Theorem, and Upper Cut-off Frequency",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "High frequency BJT hybrid-pi model (r_b'e, C_b'e, C_b'c), Miller effect capacitance C_M = C_b'c (1 - A_v), upper 3dB cutoff frequency f_H.",
        "equations": [
          "C_M = C_{b'c} (1 - A_v)",
          "C_{in} = C_{b'e} + C_M",
          "f_H = \\frac{1}{2\\pi R_{th} C_{in}}"
        ],
        "derivation": "Derivation of Miller's theorem converting bridging capacitance C_b'c into equivalent input Miller capacitance C_M = C_b'c (1 - A_v).",
        "solvedProblem": {
          "statement": "A CE stage has A_v = -100, C_b'e = 50 pF, C_b'c = 4 pF, and effective source resistance R_th = 1 k\\Omega. Calculate input Miller capacitance C_M, total input capacitance C_in, and upper cut-off frequency f_H.",
          "solution": "Miller Capacitance C_M = C_b'c * (1 - A_v) = 4 pF * (1 - (-100)) = 4 pF * 101 = 404 pF. Total input capacitance C_in = C_b'e + C_M = 50 pF + 404 pF = 454 pF. Upper cut-off frequency f_H = 1 / (2\\pi * R_th * C_in) = 1 / (2\\pi * 1000 * 454\\times 10^{-12}) = 1 / (2.852\\times 10^{-6}) = 350.5 kHz."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Miller effect formula for feedback capacitance",
          "Calculate upper 3dB cutoff frequency f_H"
        ],
        "whiteboardPlan": "Left: Hybrid-pi Model & Miller Equivalent | Center: Miller Effect Derivation Proof | Right: Solved High-Frequency Problem",
        "misconceptions": "Ignoring Miller amplification of feedback capacitance in high gain inverting amplifiers.",
        "textbookRef": "Sedra & Smith Ch. 9, Boylestad Ch. 9",
        "assessmentQuestion": "Calculate C_M for C_b'c = 2 pF and A_v = -200."
      }
    },
    {
      "id": "EE1021_L20",
      "lectureNum": 20,
      "unit": "Unit 4: Multistage & Power Amplifiers",
      "title": "Multistage Amplifiers: Cascade Connection, Frequency Response, and Bandwidth Shrinkage",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Multistage Amplifiers",
        "theory": "10-30 min: Derivation and mathematical formulation of Multistage Amplifiers: Cascade Connection, Frequency Response, and Bandwidth Shrinkage",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Cascade amplifier stages, total voltage gain A_v = A_v1 * A_v2 * ..., bandwidth shrinkage effect f_H,n = f_H sqrt(2^(1/n) - 1).",
        "equations": [
          "A_{v,\\text{total}} = A_{v1} \\cdot A_{v2} \\dots A_{vn}",
          "f_{H,n} = f_H \\sqrt{2^{1/n} - 1}",
          "f_{L,n} = \\frac{f_L}{\\sqrt{2^{1/n} - 1}}"
        ],
        "derivation": "Derivation of bandwidth shrinkage factor \\sqrt{2^{1/n} - 1} for n identical cascaded amplifier stages.",
        "solvedProblem": {
          "statement": "A single stage amplifier has lower cutoff f_L = 20 Hz and upper cutoff f_H = 100 kHz. Calculate overall bandwidth when 3 identical stages are cascaded.",
          "solution": "For n = 3: \\sqrt{2^{1/3} - 1} = \\sqrt{1.2599 - 1} = \\sqrt{0.2599} = 0.5098. New upper cutoff f_{H,3} = 100 kHz * 0.5098 = 50.98 kHz. New lower cutoff f_{L,3} = 20 Hz / 0.5098 = 39.23 Hz. Cascaded Bandwidth BW_3 = 50.98 kHz - 39.23 Hz \\approx 50.94 kHz (bandwidth shrunk by ~50%)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Calculate total gain in dB for cascaded stages",
          "Derive bandwidth shrinkage formula"
        ],
        "whiteboardPlan": "Left: Cascade Amplifier Block Diagram | Center: Bandwidth Shrinkage Proof | Right: Solved Multistage Problem",
        "misconceptions": "Assuming bandwidth increases when cascading identical amplifier stages.",
        "textbookRef": "Boylestad Ch. 8, Sedra & Smith Ch. 9",
        "assessmentQuestion": "Calculate f_{H,2} for f_H = 200 kHz and n = 2."
      }
    },
    {
      "id": "EE1021_L21",
      "lectureNum": 21,
      "unit": "Unit 4: Multistage & Power Amplifiers",
      "title": "Coupling Schemes: RC Coupled, Direct Coupled, and Transformer Coupled Amplifiers",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Coupling Schemes",
        "theory": "10-30 min: Derivation and mathematical formulation of Coupling Schemes: RC Coupled, Direct Coupled, and Transformer Coupled Amplifiers",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Comparison of RC coupling, direct coupling, and transformer coupling regarding frequency response, impedance matching, and DC isolation.",
        "equations": [
          "A_v = A_{v1} \\cdot A_{v2}",
          "N_1 I_1 = N_2 I_2",
          "R_L' = \\left(\\frac{N_1}{N_2}\\right)^2 R_L"
        ],
        "derivation": "Derivation of impedance reflection ratio R_L' = (N1/N2)^2 R_L in transformer coupled power amplifiers for maximum power transfer matching.",
        "solvedProblem": {
          "statement": "A transformer coupled power amplifier requires load matching to R_L = 8 ohms speaker from transistor output impedance R_out = 800 ohms. Calculate required transformer turns ratio N1/N2.",
          "solution": "R_L' = (N1 / N2)^2 * R_L => 800 = (N1 / N2)^2 * 8 => (N1 / N2)^2 = 100 => Turns Ratio N1 / N2 = \\sqrt{100} = 10 : 1."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Compare frequency response and efficiency of RC, Direct, and Transformer coupling",
          "Design matching transformer turns ratio"
        ],
        "whiteboardPlan": "Left: 3 Coupling Topologies Schematics | Center: Impedance Transformation Derivation | Right: Solved Matching Transformer Problem",
        "misconceptions": "Using direct coupling for high power stages without drift compensation.",
        "textbookRef": "Boylestad Ch. 8, Millman & Halkias Ch. 9",
        "assessmentQuestion": "Calculate turns ratio to match 16 ohm load to 1600 ohm output."
      }
    },
    {
      "id": "EE1021_L22",
      "lectureNum": 22,
      "unit": "Unit 4: Multistage & Power Amplifiers",
      "title": "Large-Signal Class A Power Amplifiers: Direct-Coupled vs Transformer-Coupled Efficiency (\\eta_{max} = 50\\%)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Large-Signal Class A Power Amplifiers",
        "theory": "10-30 min: Derivation and mathematical formulation of Large-Signal Class A Power Amplifiers: Direct-Coupled vs Transformer-Coupled Efficiency (\\eta_{max} = 50\\%)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Class A operation (Q-point in middle of load line), direct-coupled max efficiency 25%, transformer-coupled max efficiency 50%.",
        "equations": [
          "\\eta_{\\text{direct}} = 25\\% \\frac{V_{p-p} I_{p-p}}{V_{CC} I_{CQ}}",
          "\\eta_{\\text{transformer}} = 50\\% \\frac{V_m I_m}{V_{CC} I_{CQ}}"
        ],
        "derivation": "Derivation of maximum theoretical efficiency \\eta_max = 50% for transformer-coupled Class A power amplifier operating with maximum symmetrical AC voltage swing V_m = V_CC.",
        "solvedProblem": {
          "statement": "A transformer-coupled Class A power amplifier operates from V_CC = 12V with Q-point current I_CQ = 0.5 A. Calculate maximum AC signal output power P_ac, DC input power P_dc, and max efficiency.",
          "solution": "P_dc = V_CC * I_CQ = 12V * 0.5A = 6.0 W. Max AC power output P_ac = (V_m * I_m) / 2. For max swing: V_m = V_CC = 12V, I_m = I_CQ = 0.5A => P_ac = (12 * 0.5) / 2 = 3.0 W. Maximum Collector Efficiency \\eta = P_ac / P_dc = 3.0 / 6.0 = 0.50 = 50%."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Class A maximum collector efficiencies (25% and 50%)",
          "Calculate power dissipation in power transistor"
        ],
        "whiteboardPlan": "Left: Class A Load Line & Waveforms | Center: Efficiency Calculus Derivation | Right: Solved Class A Power Problem",
        "misconceptions": "Confusing direct-coupled efficiency (25%) with transformer-coupled efficiency (50%).",
        "textbookRef": "Boylestad Ch. 12, Sedra & Smith Ch. 11",
        "assessmentQuestion": "Calculate P_dc for V_CC=15V, I_CQ=0.4A in Class A."
      }
    },
    {
      "id": "EE1021_L23",
      "lectureNum": 23,
      "unit": "Unit 4: Multistage & Power Amplifiers",
      "title": "Class B Push-Pull Amplifiers: Derivation of Collector Efficiency (\\eta_{max} = 78.5\\%)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Class B Push-Pull Amplifiers",
        "theory": "10-30 min: Derivation and mathematical formulation of Class B Push-Pull Amplifiers: Derivation of Collector Efficiency (\\eta_{max} = 78.5\\%)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Class B operation (biased at cutoff, 180-deg conduction), push-pull complementary symmetry pair, maximum collector efficiency eta = pi/4 = 78.5%.",
        "equations": [
          "P_{dc} = \\frac{2}{\\pi} V_{CC} I_m",
          "P_{ac} = \\frac{1}{2} V_m I_m = \\frac{V_m^2}{2 R_L}",
          "\\eta = \\frac{\\pi}{4} \\frac{V_m}{V_{CC}} \\le 78.5\\%"
        ],
        "derivation": "Mathematical derivation of Class B maximum collector efficiency \\eta = \\frac{\\pi}{4} = 78.5% by integrating half-wave rectified supply current I_dc = 2 I_m / \\pi.",
        "solvedProblem": {
          "statement": "A Class B push-pull amplifier operates from V_CC = +/- 15V driving a load R_L = 8 ohms. For maximum unclipped output signal swing V_m = V_CC = 15V, calculate P_ac, P_dc, power lost in transistors, and efficiency.",
          "solution": "Peak current I_m = V_m / R_L = 15 / 8 = 1.875 A. Output AC power P_ac = V_m^2 / (2 R_L) = 15^2 / 16 = 225 / 16 = 14.06 W. DC input power P_dc = (2 / \\pi) * V_CC * I_m = (2 / 3.1416) * 15 * 1.875 = 17.90 W. Power dissipated in both transistors P_D = P_dc - P_ac = 17.90 - 14.06 = 3.84 W (1.92 W per transistor). Efficiency \\eta = 14.06 / 17.90 = 78.5%."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Class B collector efficiency eta_max = 78.5%",
          "Calculate maximum transistor power dissipation point"
        ],
        "whiteboardPlan": "Left: Push-Pull Complementary Circuit | Center: FWR DC Current Integration Proof | Right: Solved Class B Efficiency Problem",
        "misconceptions": "Assuming Class B transistors dissipate maximum power at maximum signal swing (max dissipation occurs at V_m = 2/pi V_CC).",
        "textbookRef": "Boylestad Ch. 12, Sedra & Smith Ch. 11",
        "assessmentQuestion": "Calculate P_ac for V_CC=12V, R_L=4 ohms in Class B."
      }
    },
    {
      "id": "EE1021_L24",
      "lectureNum": 24,
      "unit": "Unit 4: Multistage & Power Amplifiers",
      "title": "Crossover Distortion Physics & Class AB Push-Pull Amplifier Design",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Crossover Distortion Physics & Class AB Push-Pull Amplifier Design",
        "theory": "10-30 min: Derivation and mathematical formulation of Crossover Distortion Physics & Class AB Push-Pull Amplifier Design",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Crossover distortion at zero-crossing due to V_BE barrier potential (0.7V), Class AB small diode biasing solution.",
        "equations": [
          "V_{bias} = 2 V_{D} \\approx 2 V_{BE} = 1.4 \\text{ V}",
          "\\eta_{\\text{Class AB}} \\approx 70\\% - 75\\%"
        ],
        "derivation": "Analysis of crossover distortion mechanism in complementary symmetry push-pull stage and diode biasing solution creating small quiescent current I_Q.",
        "solvedProblem": {
          "statement": "A Class AB power amplifier operates from +/- 20V supply feeding an 8 ohm speaker. If diode biasing maintains quiescent current I_Q = 20 mA, calculate standby power dissipation.",
          "solution": "Standby power dissipation P_{standby} = 2 * V_CC * I_Q = 2 * 20V * 20mA = 800 mW = 0.8 W."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain crossover distortion causes and solutions",
          "Design diode-biased Class AB output stage"
        ],
        "whiteboardPlan": "Left: Crossover Distortion Waveform & Class AB Diode Biasing | Center: Biasing KVL Derivation | Right: Solved Standby Power Problem",
        "misconceptions": "Using un-biased Class B push-pull for high fidelity audio (causes noticeable crossover distortion at low signal levels).",
        "textbookRef": "Sedra & Smith Ch. 11, Boylestad Ch. 12",
        "assessmentQuestion": "Calculate standby power for +/-15V supply and I_Q = 10 mA."
      }
    },
    {
      "id": "EE1021_L25",
      "lectureNum": 25,
      "unit": "Unit 4: Multistage & Power Amplifiers",
      "title": "Class C Power Amplifiers: Tuned Tank Circuit Analysis & High-Efficiency Operation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Class C Power Amplifiers",
        "theory": "10-30 min: Derivation and mathematical formulation of Class C Power Amplifiers: Tuned Tank Circuit Analysis & High-Efficiency Operation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Class C operation (conduction angle theta < 180 deg, typically 120-150 deg), tuned LC tank circuit restoring sinusoid, efficiency > 85%.",
        "equations": [
          "\\eta_{Class C} = \\frac{\\theta - \\sin\\theta}{\\pi(1 - \\cos(\\theta/2))} \\to 90\\% - 95\\%",
          "f_0 = \\frac{1}{2\\pi\\sqrt{L C}}"
        ],
        "derivation": "Derivation of Class C collector efficiency approaching 90-95% as conduction angle theta decreases toward zero.",
        "solvedProblem": {
          "statement": "A Class C power amplifier uses a LC tank circuit with L = 100 \\mu H and C = 100 pF. Calculate output RF frequency f_0 and efficiency for conduction angle theta = 120 deg.",
          "solution": "Resonant frequency f_0 = 1 / (2\\pi \\sqrt{100\\times 10^{-6} * 100\\times 10^{-12}}) = 1 / (2\\pi \\sqrt{10^{-14}}) = 1 / (2\\pi * 10^{-7}) = 1.5915 MHz. Conduction angle theta = 120 deg (2.094 rad). Efficiency \\eta = (2.094 - \\sin(120^\\circ)) / (\\pi * (1 - \\cos(60^\\circ))) = (2.094 - 0.866) / (3.1416 * 0.5) = 1.228 / 1.5708 = 78.2%."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive conduction angle vs efficiency relationship",
          "Analyze LC tank flywheel energy storage"
        ],
        "whiteboardPlan": "Left: Class C Tuned Tank Schematic | Center: Conduction Angle Integration Proof | Right: Solved Class C RF Problem",
        "misconceptions": "Attempting to use Class C for linear audio amplification (Class C is non-linear, used only for RF tuned power amplification).",
        "textbookRef": "Boylestad Ch. 12, Sedra & Smith Ch. 11",
        "assessmentQuestion": "Calculate resonant frequency for L = 10 uH and C = 100 pF."
      }
    },
    {
      "id": "EE1021_L26",
      "lectureNum": 26,
      "unit": "Unit 5: Feedback Amplifiers & Oscillators",
      "title": "Feedback Topology Fundamentals: Positive vs Negative Feedback, General Feedback Equation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Feedback Topology Fundamentals",
        "theory": "10-30 min: Derivation and mathematical formulation of Feedback Topology Fundamentals: Positive vs Negative Feedback, General Feedback Equation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Feedback system block diagram, open-loop gain A, feedback factor beta, closed-loop gain A_f = A / (1 + A beta), desensitivity factor (1 + A beta).",
        "equations": [
          "A_f = \\frac{A}{1 + A \\beta}",
          "D = 1 + A \\beta",
          "\\frac{d A_f}{A_f} = \\frac{1}{1 + A \\beta} \\frac{d A}{A}"
        ],
        "derivation": "Derivation of general feedback equation A_f = A / (1 + A beta) and gain desensitization proof showing fractional gain variation is reduced by factor (1 + A beta).",
        "solvedProblem": {
          "statement": "An amplifier has open-loop gain A = 1000 which varies by +/- 10% due to component tolerances. Design a negative feedback network with factor beta so closed-loop gain A_f = 100. Calculate actual variation in A_f.",
          "solution": "A_f = A / (1 + A beta) => 100 = 1000 / (1 + 1000 beta) => 1 + 1000 beta = 10 => 1000 beta = 9 => beta = 0.009 (0.9%). Desensitivity factor D = 1 + A beta = 10. Fractional change in A_f = (dA / A) / D = 10% / 10 = +/- 1.0% (10x stability improvement!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive closed-loop gain equation A_f = A / (1 + A beta)",
          "Calculate gain desensitization under parameter variation"
        ],
        "whiteboardPlan": "Left: General Feedback Block Diagram | Center: Gain Desensitization Proof | Right: Solved Feedback Design Problem",
        "misconceptions": "Confusing feedback factor beta with BJT current gain beta.",
        "textbookRef": "Sedra & Smith Ch. 10, Boylestad Ch. 14",
        "assessmentQuestion": "Calculate A_f for A = 500 and beta = 0.02."
      }
    },
    {
      "id": "EE1021_L27",
      "lectureNum": 27,
      "unit": "Unit 5: Feedback Amplifiers & Oscillators",
      "title": "Four Feedback Topologies: Voltage-Series, Voltage-Shunt, Current-Series, Current-Shunt Impact on Z_{in}, Z_{out}",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Four Feedback Topologies",
        "theory": "10-30 min: Derivation and mathematical formulation of Four Feedback Topologies: Voltage-Series, Voltage-Shunt, Current-Series, Current-Shunt Impact on Z_{in}, Z_{out}",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "4 feedback topologies: Voltage-Series (increase Z_in, decrease Z_out), Voltage-Shunt (decrease Z_in, decrease Z_out), Current-Series, Current-Shunt.",
        "equations": [
          "Z_{in,series} = Z_{in} (1 + A \\beta)",
          "Z_{in,shunt} = \\frac{Z_{in}}{1 + A \\beta}",
          "Z_{out,voltage} = \\frac{Z_{out}}{1 + A \\beta}",
          "Z_{out,current} = Z_{out} (1 + A \\beta)"
        ],
        "derivation": "Derivation proving series input feedback increases input impedance Z_in,f = Z_in (1 + A beta) and voltage sampling decreases output impedance Z_out,f = Z_out / (1 + A beta).",
        "solvedProblem": {
          "statement": "An amplifier with Z_in = 2 k\\Omega, Z_out = 40 k\\Omega, and open-loop gain A = 500 uses Voltage-Series negative feedback with beta = 0.01. Calculate closed-loop Z_in,f, Z_out,f, and A_f.",
          "solution": "Amount of feedback D = 1 + A beta = 1 + (500 * 0.01) = 1 + 5 = 6. Closed-loop gain A_f = A / D = 500 / 6 = 83.33. Input impedance Z_in,f = Z_in * D = 2 k\\Omega * 6 = 12 k\\Omega. Output impedance Z_out,f = Z_out / D = 40 k\\Omega / 6 = 6.67 k\\Omega."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Identify four feedback topologies from circuit diagrams",
          "Derive input/output impedance changes under feedback"
        ],
        "whiteboardPlan": "Left: 4 Feedback Topologies Schematics | Center: Impedance Transformation Proofs | Right: Solved Voltage-Series Problem",
        "misconceptions": "Confusing current sampling (series output) with voltage sampling (parallel output).",
        "textbookRef": "Sedra & Smith Ch. 10, Millman & Halkias Ch. 12",
        "assessmentQuestion": "Calculate Z_in,f for Z_in = 1k, A=200, beta=0.05 in Voltage-Series."
      }
    },
    {
      "id": "EE1021_L28",
      "lectureNum": 28,
      "unit": "Unit 5: Feedback Amplifiers & Oscillators",
      "title": "Barkhausen Criterion for Sustained Oscillations & Sinusoidal Oscillator Principles",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Barkhausen Criterion for Sustained Oscillations & Sinusoidal Oscillator Principles",
        "theory": "10-30 min: Derivation and mathematical formulation of Barkhausen Criterion for Sustained Oscillations & Sinusoidal Oscillator Principles",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Barkhausen criterion: Loop gain magnitude |A beta| = 1 and loop phase shift angle arg(A beta) = 0 or 360 deg, positive feedback mechanism.",
        "equations": [
          "|A \\beta| = 1",
          "\\angle (A \\beta) = 0^\\circ \\text{ or } 360^\\circ"
        ],
        "derivation": "Derivation of Barkhausen oscillation criterion from closed-loop equation A_f = A / (1 - A beta) showing denominator becomes zero at A beta = 1, generating output without external input.",
        "solvedProblem": {
          "statement": "An amplifier has open-loop phase shift of 180 deg. Calculate the required phase shift of feedback network to produce sustained oscillations, and determine initial loop gain required to ensure startup.",
          "solution": "For Barkhausen criterion: total loop phase shift = 360 deg (0 deg). Since amplifier introduces 180 deg phase shift, the feedback network MUST introduce an additional 180 deg phase shift. To ensure reliable oscillation startup despite temperature/aging, initial loop gain |A beta| is set slightly greater than 1.0 (e.g. 1.05 to 1.1), which stabilizes to exactly 1.0 via non-linear gain limiting."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "State Barkhausen criterion for sustained oscillations",
          "Explain oscillation startup dynamics from thermal noise"
        ],
        "whiteboardPlan": "Left: Oscillator Loop Block Diagram | Center: Barkhausen Calculus Proof | Right: Solved Phase Requirement Problem",
        "misconceptions": "Thinking oscillators violate energy conservation (they convert DC power supply energy into AC signal energy).",
        "textbookRef": "Boylestad Ch. 14, Sedra & Smith Ch. 10",
        "assessmentQuestion": "What is total loop phase shift required for sustained oscillations?"
      }
    },
    {
      "id": "EE1021_L29",
      "lectureNum": 29,
      "unit": "Unit 5: Feedback Amplifiers & Oscillators",
      "title": "RC Oscillators: RC Phase Shift Oscillator & Wien Bridge Oscillator Derivation of Frequency",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for RC Oscillators",
        "theory": "10-30 min: Derivation and mathematical formulation of RC Oscillators: RC Phase Shift Oscillator & Wien Bridge Oscillator Derivation of Frequency",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "RC Phase-shift oscillator f_0 = 1/(2 pi R C sqrt(6)) with amplifier gain |A| >= 29; Wien bridge oscillator f_0 = 1/(2 pi R C) with |A| >= 3.",
        "equations": [
          "f_{0,RC} = \\frac{1}{2\\pi R C \\sqrt{6}}",
          "A_{min,RC} = 29",
          "f_{0,Wien} = \\frac{1}{2\\pi R C}",
          "A_{min,Wien} = 3"
        ],
        "derivation": "Mathematical derivation of RC phase shift oscillator frequency f_0 by setting imaginary part of 3-stage RC ladder transfer function to zero, proving required gain |A| >= 29.",
        "solvedProblem": {
          "statement": "Design an RC phase-shift oscillator using Op-Amp for frequency f_0 = 1 kHz using C = 10 nF. Calculate required resistance R and feedback resistor R_f.",
          "solution": "f_0 = 1 / (2\\pi R C \\sqrt{6}) => R = 1 / (2\\pi f_0 C \\sqrt{6}) = 1 / (2\\pi * 1000 * 10\\times 10^{-9} * 2.4495) = 1 / (1.539\\times 10^{-4}) = 6497 ohms = 6.5 k\\Omega. For sustained oscillations, inverting amplifier gain |A_v| = R_f / R >= 29 => R_f = 29 * 6497 = 188.4 k\\Omega."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive RC phase shift oscillator frequency and gain 29 requirement",
          "Derive Wien bridge oscillator frequency and gain 3 requirement"
        ],
        "whiteboardPlan": "Left: RC Phase Shift & Wien Bridge Schematics | Center: 3-Stage Ladder Transfer Function Proof | Right: Solved RC Oscillator Design",
        "misconceptions": "Confusing RC phase shift minimum gain requirement (29) with Wien bridge requirement (3).",
        "textbookRef": "Boylestad Ch. 14, Sedra & Smith Ch. 10",
        "assessmentQuestion": "Calculate f_0 for Wien bridge with R=10k, C=10nF."
      }
    },
    {
      "id": "EE1021_L30",
      "lectureNum": 30,
      "unit": "Unit 5: Feedback Amplifiers & Oscillators",
      "title": "LC Oscillators: Hartley, Colpitts, and Crystal Oscillators Frequency Derivations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for LC Oscillators",
        "theory": "10-30 min: Derivation and mathematical formulation of LC Oscillators: Hartley, Colpitts, and Crystal Oscillators Frequency Derivations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Hartley oscillator f_0 = 1/(2 pi sqrt((L1+L2) C)), Colpitts oscillator f_0 = 1/(2 pi sqrt(L C_eq)), quartz crystal piezoelectric resonance.",
        "equations": [
          "f_{0,Hartley} = \\frac{1}{2\\pi \\sqrt{(L_1 + L_2) C}}",
          "f_{0,Colpitts} = \\frac{1}{2\\pi \\sqrt{L C_{eq}}}",
          "C_{eq} = \\frac{C_1 C_2}{C_1 + C_2}"
        ],
        "derivation": "Derivation of Colpitts oscillator frequency f_0 by analyzing tank circuit voltage division ratio beta = C1 / C2.",
        "solvedProblem": {
          "statement": "A Colpitts oscillator has C1 = 100 nF, C2 = 10 nF, and L = 10 mH. Calculate equivalent tank capacitance C_eq, resonant frequency f_0, and minimum gain A required.",
          "solution": "C_eq = (C1 * C2) / (C1 + C2) = (100n * 10n) / (110n) = 9.09 nF. Resonant frequency f_0 = 1 / (2\\pi \\sqrt{10\\times 10^{-3} * 9.09\\times 10^{-9}}) = 1 / (2\\pi \\sqrt{9.09\\times 10^{-11}}) = 1 / (2\\pi * 9.534\\times 10^{-6}) = 16.69 kHz. Minimum gain requirement A_{min} = C1 / C2 = 100n / 10n = 10."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive resonant frequencies for Hartley and Colpitts oscillators",
          "Explain quartz crystal series vs parallel resonance"
        ],
        "whiteboardPlan": "Left: Hartley & Colpitts Tank Schematics | Center: Colpitts Resonant Frequency Derivation | Right: Solved Colpitts Problem",
        "misconceptions": "Confusing Hartley (2 inductors, 1 capacitor) with Colpitts (2 capacitors, 1 inductor).",
        "textbookRef": "Boylestad Ch. 14, Sedra & Smith Ch. 10",
        "assessmentQuestion": "Calculate f_0 for Hartley with L1=1mH, L2=4mH, C=10nF."
      }
    },
    {
      "id": "EE1021_L31",
      "lectureNum": 31,
      "unit": "Unit 6: Operational Amplifiers & Special Function ICs",
      "title": "Ideal vs Practical Op-Amp Characteristics: Open-Loop Gain, CMRR, Slew Rate, Input Bias Current",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Ideal vs Practical Op-Amp Characteristics",
        "theory": "10-30 min: Derivation and mathematical formulation of Ideal vs Practical Op-Amp Characteristics: Open-Loop Gain, CMRR, Slew Rate, Input Bias Current",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Ideal Op-Amp parameters (A_vd=infinity, R_in=infinity, R_out=0, BW=infinity, CMRR=infinity, Slew Rate=infinity), practical LM741 specifications.",
        "equations": [
          "V_o = A_d V_d + A_{cm} V_{cm}",
          "\\text{CMRR} = 20 \\log_{10}\\left|\\frac{A_d}{A_{cm}}\\right|",
          "\\text{SR} = \\left. \\frac{d V_o}{d t} \\right|_{\\max}"
        ],
        "derivation": "Derivation of maximum undistorted frequency f_max = SR / (2 pi V_p) from slew rate limit dV_o/dt.",
        "solvedProblem": {
          "statement": "An Op-Amp has a slew rate SR = 0.5 V/\\mu s. Calculate maximum peak output voltage amplitude V_p for a undistorted 50 kHz sine wave. If V_p = 10V, find maximum usable frequency.",
          "solution": "SR = 0.5 V/\\mu s = 500,000 V/s. f = 50 kHz = 50,000 Hz. Max peak voltage V_p = SR / (2\\pi f) = 500,000 / (2\\pi * 50,000) = 500,000 / 314,159 = 1.59 V. If V_p = 10V: max frequency f_max = SR / (2\\pi V_p) = 500,000 / (2\\pi * 10) = 500,000 / 62.83 = 7958 Hz = 7.96 kHz."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Compare ideal vs practical Op-Amp parameters (LM741)",
          "Calculate slew rate limiting frequency"
        ],
        "whiteboardPlan": "Left: Ideal vs Practical Op-Amp Parameter Table | Center: Slew Rate Calculus Derivation | Right: Solved Slew Rate Distortion Problem",
        "misconceptions": "Assuming small-signal bandwidth limits apply to large-signal outputs without checking slew rate.",
        "textbookRef": "Sedra & Smith Ch. 2, Coughlin & Driscoll Ch. 1",
        "assessmentQuestion": "Calculate CMRR in dB for A_d = 100,000 and A_cm = 10."
      }
    },
    {
      "id": "EE1021_L32",
      "lectureNum": 32,
      "unit": "Unit 6: Operational Amplifiers & Special Function ICs",
      "title": "Op-Amp Inverting & Non-Inverting Amplifiers, Voltage Follower, and Summing Amplifier",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Op-Amp Inverting & Non-Inverting Amplifiers, Voltage Follower, and Summing Amplifier",
        "theory": "10-30 min: Derivation and mathematical formulation of Op-Amp Inverting & Non-Inverting Amplifiers, Voltage Follower, and Summing Amplifier",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Virtual ground concept, Inverting gain A_v = -R_f/R_in, Non-inverting gain A_v = 1 + R_f/R_in, Unity follower, Summing amplifier.",
        "equations": [
          "A_{v,\\text{inv}} = -\\frac{R_f}{R_1}",
          "A_{v,\\text{non-inv}} = 1 + \\frac{R_f}{R_1}",
          "V_o = -R_f \\left( \\frac{V_1}{R_1} + \\frac{V_2}{R_2} + \\dots \\right)"
        ],
        "derivation": "Derivation of inverting and non-inverting amplifier closed-loop gain using KCL at virtual ground node.",
        "solvedProblem": {
          "statement": "Design a 3-input summing amplifier to compute V_o = -(2 V1 + 5 V2 + 0.5 V3). Given feedback resistor R_f = 10 k\\Omega, calculate input resistors R1, R2, R3.",
          "solution": "V_o = -R_f (V1/R1 + V2/R2 + V3/R3). Matching coefficients: R_f / R1 = 2 => R1 = 10k / 2 = 5.0 k\\Omega. R_f / R2 = 5 => R2 = 10k / 5 = 2.0 k\\Omega. R_f / R3 = 0.5 => R3 = 10k / 0.5 = 20.0 k\\Omega."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply virtual ground concept to derive Op-Amp gains",
          "Design inverting, non-inverting, and summing circuits"
        ],
        "whiteboardPlan": "Left: Inverting & Non-Inverting Schematics | Center: Virtual Ground KCL Proof | Right: Solved Summing Design Problem",
        "misconceptions": "Assuming virtual ground exists at non-inverting input terminal without feedback.",
        "textbookRef": "Sedra & Smith Ch. 2, Gayakwad Ch. 3",
        "assessmentQuestion": "Calculate V_o for non-inverting amp with R_f = 50k, R1 = 10k, V_in = 0.5V."
      }
    },
    {
      "id": "EE1021_L33",
      "lectureNum": 33,
      "unit": "Unit 6: Operational Amplifiers & Special Function ICs",
      "title": "Op-Amp Integrator & Differentiator Circuits: Frequency Response & Practical Limitations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Op-Amp Integrator & Differentiator Circuits",
        "theory": "10-30 min: Derivation and mathematical formulation of Op-Amp Integrator & Differentiator Circuits: Frequency Response & Practical Limitations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Op-Amp integrator V_o = -1/(R C) integral V_in dt, differentiator V_o = -R C dV_in/dt, practical stability resistor R_f and C_in.",
        "equations": [
          "V_{o,\\text{integrator}} = -\\frac{1}{R_1 C_f} \\int_0^t V_{in}(\\tau) d\\tau",
          "V_{o,\\text{differentiator}} = -R_f C_1 \\frac{d V_{in}}{d t}",
          "f_a = \\frac{1}{2\\pi R_1 C_f}"
        ],
        "derivation": "Derivation of Op-Amp integrator frequency domain transfer function H(s) = -1 / (s R1 Cf) showing -20 dB/dec magnitude slope.",
        "solvedProblem": {
          "statement": "An ideal Op-Amp integrator has R1 = 10 k\\Omega and Cf = 0.1 \\mu F. If a step input V_in = 2V is applied at t = 0 (with initial V_o(0) = 0V), calculate output voltage V_o at t = 5 ms.",
          "solution": "Integration constant 1 / (R1 Cf) = 1 / (10000 * 0.1\\times 10^{-6}) = 1 / 10^{-3} = 1000 s^-1. V_o(t) = -1000 * \\int_0^{0.005} 2 dt = -1000 * [2 t]_0^{0.005} = -1000 * 0.010 = -10.0 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive integrator and differentiator time-domain differential equations",
          "Explain practical stabilization using feedback resistor R_f in parallel with C_f"
        ],
        "whiteboardPlan": "Left: Practical Integrator & Differentiator Circuits | Center: Frequency Transfer Function Derivation | Right: Solved Step Integration Problem",
        "misconceptions": "Omitting parallel feedback resistor R_f in practical integrators (causes DC saturation due to input offset voltage).",
        "textbookRef": "Gayakwad Ch. 4, Sedra & Smith Ch. 2",
        "assessmentQuestion": "Calculate output rate of change dV_o/dt for V_in = 1V step in integrator with RC = 1ms."
      }
    },
    {
      "id": "EE1021_L34",
      "lectureNum": 34,
      "unit": "Unit 6: Operational Amplifiers & Special Function ICs",
      "title": "Precision Rectifiers, Peak Detectors, and Sample-and-Hold Circuits",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Precision Rectifiers, Peak Detectors, and Sample-and-Hold Circuits",
        "theory": "10-30 min: Derivation and mathematical formulation of Precision Rectifiers, Peak Detectors, and Sample-and-Hold Circuits",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Precision half-wave rectifier (super-diode) overcoming 0.7V diode drop, precision full-wave rectifier, peak detector, sample-and-hold (S/H).",
        "equations": [
          "V_o = V_{in} \\quad \\text{for } V_{in} > 0",
          "V_o = 0 \\quad \\text{for } V_{in} < 0",
          "\\text{Effective Diode Drop} = \\frac{V_{\\gamma}}{A_{ol}} \\approx 0.007 \\text{ mV}"
        ],
        "derivation": "Derivation showing feedback loop encloses diode, reducing diode threshold drop by open-loop gain A_ol (V_gamma / A_ol approx 0.007 mV).",
        "solvedProblem": {
          "statement": "A precision super-diode circuit uses an Op-Amp with A_ol = 100,000 and silicon diode V_gamma = 0.7V. Calculate the input voltage at which output begins to turn ON.",
          "solution": "Input turn-on threshold V_{in,min} = V_gamma / A_ol = 0.7 V / 100,000 = 7.0 \\mu V (allows rectifying microvolt signals!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain how feedback eliminates diode barrier potential in precision rectifiers",
          "Describe sample-and-hold circuit operation for ADC conversion"
        ],
        "whiteboardPlan": "Left: Super-Diode Circuit Schematic | Center: Open-Loop Reduction Proof | Right: Solved Precision Rectifier Problem",
        "misconceptions": "Using standard diode rectifiers for small signals (< 0.7V) which produces zero output.",
        "textbookRef": "Gayakwad Ch. 7, Coughlin & Driscoll Ch. 7",
        "assessmentQuestion": "Calculate effective diode threshold for Op-Amp with gain 200,000."
      }
    },
    {
      "id": "EE1021_L35",
      "lectureNum": 35,
      "unit": "Unit 6: Operational Amplifiers & Special Function ICs",
      "title": "Op-Amp Comparators, Schmitt Trigger with Hysteresis Band Derivation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Op-Amp Comparators, Schmitt Trigger with Hysteresis Band Derivation",
        "theory": "10-30 min: Derivation and mathematical formulation of Op-Amp Comparators, Schmitt Trigger with Hysteresis Band Derivation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Open-loop comparator, Schmitt trigger positive feedback, Upper Threshold Voltage V_UT, Lower Threshold Voltage V_LT, Hysteresis V_H = V_UT - V_LT.",
        "equations": [
          "V_{UT} = V_{ref} + \\frac{R_1}{R_1 + R_2} (V_{sat}^+ - V_{ref})",
          "V_{LT} = V_{ref} + \\frac{R_1}{R_1 + R_2} (V_{sat}^- - V_{ref})",
          "V_H = V_{UT} - V_{LT}"
        ],
        "derivation": "Derivation of Schmitt trigger threshold voltages V_UT and V_LT using positive feedback potential divider KVL at non-inverting node.",
        "solvedProblem": {
          "statement": "An inverting Schmitt trigger uses Op-Amp with V_sat = +/- 12V, R1 = 1 k\\Omega, R2 = 10 k\\Omega, V_ref = 0V. Calculate upper threshold V_UT, lower threshold V_LT, and hysteresis width V_H.",
          "solution": "V_UT = (R1 / (R1 + R2)) * V_sat^+ = (1k / 11k) * (+12V) = +1.091 V. V_LT = (R1 / (R1 + R2)) * V_sat^- = (1k / 11k) * (-12V) = -1.091 V. Hysteresis width V_H = V_UT - V_LT = 1.091 - (-1.091) = 2.182 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Schmitt trigger hysteresis band V_H = V_UT - V_LT",
          "Explain noise immunity benefits of Schmitt trigger"
        ],
        "whiteboardPlan": "Left: Schmitt Trigger Circuit & Hysteresis Loop | Center: Positive Feedback KVL Derivations | Right: Solved Threshold Problem",
        "misconceptions": "Confusing negative feedback (amplifiers) with positive feedback (Schmitt trigger bistable comparators).",
        "textbookRef": "Gayakwad Ch. 5, Sedra & Smith Ch. 13",
        "assessmentQuestion": "Calculate hysteresis V_H for R1=2k, R2=20k, V_sat=+/-15V."
      }
    },
    {
      "id": "EE1021_L36",
      "lectureNum": 36,
      "unit": "Unit 6: Operational Amplifiers & Special Function ICs",
      "title": "555 Timer IC Internal Architecture, Astable & Monostable Multivibrator Frequency Calculations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for 555 Timer IC Internal Architecture, Astable & Monostable Multivibrator Frequency Calculations",
        "theory": "10-30 min: Derivation and mathematical formulation of 555 Timer IC Internal Architecture, Astable & Monostable Multivibrator Frequency Calculations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "555 timer functional block diagram (2 comparators, SR flip-flop, discharge transistor), Astable frequency f = 1.44 / ((R_A + 2 R_B) C), duty cycle, Monostable pulse width T = 1.1 R C.",
        "equations": [
          "T_{high} = 0.693 (R_A + R_B) C",
          "T_{low} = 0.693 R_B C",
          "f = \\frac{1.44}{(R_A + 2 R_B) C}",
          "T_{\\text{monostable}} = 1.1 R C"
        ],
        "derivation": "Derivation of 555 astable frequency formula f = 1.44 / ((R_A + 2 R_B) C) from exponential capacitor charging between (1/3) V_CC and (2/3) V_CC.",
        "solvedProblem": {
          "statement": "Design a 555 Astable multivibrator to operate at f = 10 kHz with 60% duty cycle using C = 10 nF. Calculate resistances R_A and R_B.",
          "solution": "Total period T = 1 / 10,000 = 100 \\mu s. Duty cycle = 60% => T_high = 60 \\mu s, T_low = 40 \\mu s. T_low = 0.693 * R_B * C => 40 \\mu s = 0.693 * R_B * 10 nF => R_B = 40\\times 10^{-6} / (0.693 * 10^{-8}) = 5.772 k\\Omega. T_high = 0.693 * (R_A + R_B) * C => 60 \\mu s = 0.693 * (R_A + 5.772k) * 10 nF => R_A + R_B = 8.658 k\\Omega => R_A = 8.658k - 5.772k = 2.886 k\\Omega."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain 555 timer internal block operation",
          "Derive charging/discharging time equations for Astable and Monostable modes"
        ],
        "whiteboardPlan": "Left: 555 Timer Internal Block Diagram | Center: Exponential Charging Calculus Proof | Right: Solved 555 Design Problem",
        "misconceptions": "Attempting to achieve duty cycle < 50% without adding a diode in parallel with R_B.",
        "textbookRef": "Gayakwad Ch. 8, Coughlin & Driscoll Ch. 8",
        "assessmentQuestion": "Calculate monostable pulse width for R = 100 k\\Omega and C = 10 \\mu F."
      }
    }
  ],
  "EE1031": [
    {
      "id": "EE1031_L01",
      "lectureNum": 1,
      "unit": "Unit 1: Advanced Network Theorems & Dual Networks",
      "title": "Superposition Theorem: Statement, Proof via Nodal Analysis, and Non-Linearity of Power",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Superposition Theorem",
        "theory": "10-30 min: Derivation and mathematical formulation of Superposition Theorem: Statement, Proof via Nodal Analysis, and Non-Linearity of Power",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Linear system response, superposition principle, matrix proof via nodal analysis [Y][V] = [I], non-linearity of power P directly proportional to I^2.",
        "equations": [
          "V_{total} = \\sum_{k=1}^N V_k",
          "I_{total} = \\sum_{k=1}^N I_k",
          "P_{total} \\neq \\sum P_k"
        ],
        "derivation": "Mathematical proof showing linear operator dynamic response L(a x_1 + b x_2) = a L(x_1) + b L(x_2) holds for linear network voltages and currents but fails for power P = I^2 R.",
        "solvedProblem": {
          "statement": "A circuit has two independent sources: 20V voltage source and 4A current source. Source 1 alone produces I1 = 3A through a 5 ohm resistor. Source 2 alone produces I2 = 2A in the same direction. Calculate total current I and actual power P dissipated. Compare with P1 + P2.",
          "solution": "Total current I = I1 + I2 = 3 + 2 = 5 A. Actual power dissipated P = I^2 * R = 5^2 * 5 = 25 * 5 = 125 W. Individual powers: P1 = I1^2 * R = 3^2 * 5 = 45 W. P2 = I2^2 * R = 2^2 * 5 = 20 W. P1 + P2 = 45 + 20 = 65 W != 125 W (superposition CANNOT be directly applied to power!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply Superposition theorem to linear networks",
          "Prove non-linearity of power superposition"
        ],
        "whiteboardPlan": "Left: Dual Source Circuit | Center: Linear Operator Proof | Right: Solved Non-Linear Power Counter-Example",
        "misconceptions": "Deactivating current sources by short-circuiting instead of open-circuiting.",
        "textbookRef": "Hayt & Kemmerly Ch. 5, Alexander & Sadiku Ch. 4",
        "assessmentQuestion": "Calculate power in 4 ohm resistor when I1=2A and I2=3A flow simultaneously."
      }
    },
    {
      "id": "EE1031_L02",
      "lectureNum": 2,
      "unit": "Unit 1: Advanced Network Theorems & Dual Networks",
      "title": "Reciprocity Theorem: Statement, Matrix Proof using Mesh Impedance Matrix, and Limitations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Reciprocity Theorem",
        "theory": "10-30 min: Derivation and mathematical formulation of Reciprocity Theorem: Statement, Matrix Proof using Mesh Impedance Matrix, and Limitations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Reciprocity theorem statement (V1/I2 = V2/I1), applicability to bilateral passive linear networks, symmetric mesh impedance matrix [Z] = [Z]^T.",
        "equations": [
          "\\frac{V_1}{I_2} = \\frac{V_2}{I_1} = Z_{transfer}",
          "[Z_{mesh}] = [Z_{mesh}]^T"
        ],
        "derivation": "Matrix proof of Reciprocity theorem using symmetric mesh impedance matrix [Z] where Z_{ij} = Z_{ji} under source interchange.",
        "solvedProblem": {
          "statement": "In a 2-port bilateral network, a 50V voltage source at Port 1 produces short-circuit current I2 = 2.5A at Port 2. If the 50V source is moved to Port 2, calculate short-circuit current I1 at Port 1.",
          "solution": "Transfer impedance Z_{12} = V1 / I2 = 50V / 2.5A = 20 ohms. By Reciprocity Theorem: Z_{21} = Z_{12} = 20 ohms. When 50V source is placed at Port 2, current at Port 1 is I1 = V2 / Z_{21} = 50V / 20 ohms = 2.5 A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Verify Reciprocity theorem using symmetric mesh impedance matrix",
          "State conditions where reciprocity fails (dependent sources, active elements)"
        ],
        "whiteboardPlan": "Left: Reciprocity 2-Port Interchange | Center: Mesh Matrix Symmetry Proof | Right: Solved Reciprocity Problem",
        "misconceptions": "Attempting to apply reciprocity to networks containing dependent sources.",
        "textbookRef": "Van Valkenburg Ch. 6, Hayt Ch. 5",
        "assessmentQuestion": "Find transfer impedance for V1=100V and I2=4A."
      }
    },
    {
      "id": "EE1031_L03",
      "lectureNum": 3,
      "unit": "Unit 1: Advanced Network Theorems & Dual Networks",
      "title": "Th\u00e9venin's and Norton's Theorems: Proof, Source Duality, and Handling Dependent Sources",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Th\u00e9venin's and Norton's Theorems",
        "theory": "10-30 min: Derivation and mathematical formulation of Th\u00e9venin's and Norton's Theorems: Proof, Source Duality, and Handling Dependent Sources",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Th\u00e9venin open-circuit voltage V_th, Norton short-circuit current I_N, internal impedance Z_th = V_th / I_N, test source method for dependent sources.",
        "equations": [
          "V_{th} = V_{oc}",
          "I_N = I_{sc}",
          "R_{th} = \\frac{V_{oc}}{I_{sc}} = \\frac{V_{test}}{I_{test}}"
        ],
        "derivation": "Derivation of Th\u00e9venin and Norton equivalent circuits using superposition and source transformation duality.",
        "solvedProblem": {
          "statement": "Find Th\u00e9venin equivalent circuit across terminals A-B for a network with dependent source: V1 = 20V, R1 = 4 ohms, and a VCCS generating current 2 Ix connected across AB, where Ix is current through R1. Load R_L = 6 ohms.",
          "solution": "Open-Circuit Voltage V_th: Ix = (20 - V_th) / 4. Node equation at terminal A: (V_th - 20)/4 + 2 Ix = 0 => (V_th - 20)/4 + 2(20 - V_th)/4 = 0 => 20 - V_th = 0 => V_th = 20 V. Test Source Method for R_th: Deactivate independent source (20V->0). Connect V_test at AB. Ix = -V_test / 4. Node KCL: I_test = V_test/4 - 2 Ix = V_test/4 - 2(-V_test/4) = 3 V_test / 4. R_th = V_test / I_test = 4 / 3 = 1.333 ohms. Load Current I_L = 20 / (1.333 + 6) = 2.727 A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Th\u00e9venin and Norton equivalents",
          "Apply test source method (1V/1A) to find R_th with dependent sources"
        ],
        "whiteboardPlan": "Left: Th\u00e9venin & Norton Equivalent Schematics | Center: Test Source Derivation | Right: Solved Dependent Source Problem",
        "misconceptions": "Deactivating dependent sources when finding R_th.",
        "textbookRef": "Alexander & Sadiku Ch. 4, Hayt Ch. 5",
        "assessmentQuestion": "Calculate R_th for V_oc = 12V and I_sc = 3A."
      }
    },
    {
      "id": "EE1031_L04",
      "lectureNum": 4,
      "unit": "Unit 1: Advanced Network Theorems & Dual Networks",
      "title": "Maximum Power Transfer Theorem: Proof for Resistive DC and Complex Impedance AC Circuits",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Maximum Power Transfer Theorem",
        "theory": "10-30 min: Derivation and mathematical formulation of Maximum Power Transfer Theorem: Proof for Resistive DC and Complex Impedance AC Circuits",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "MPT theorem for DC (R_L = R_th, efficiency 50%) and AC complex impedance (Z_L = Z_th^*, complex conjugate matching).",
        "equations": [
          "R_L = R_{th} \\implies P_{\\max} = \\frac{V_{th}^2}{4 R_{th}}",
          "\\mathbf{Z}_L = \\mathbf{Z}_{th}^* = R_{th} - j X_{th}",
          "\\eta_{\\text{MPT}} = 50\\%"
        ],
        "derivation": "Derivation of Maximum Power Transfer condition by setting dP_L / dR_L = 0 for DC and dP_L / dR_L = 0, dP_L / dX_L = 0 for AC complex impedance networks.",
        "solvedProblem": {
          "statement": "An AC source has Th\u00e9venin impedance Z_th = 10 + j15 ohms and V_th = 100V RMS. Determine load impedance Z_L for maximum power transfer and calculate maximum power P_max delivered.",
          "solution": "For maximum power transfer: Z_L = Z_th^* = 10 - j15 ohms. Net circuit impedance Z_total = Z_th + Z_L = (10 + j15) + (10 - j15) = 20 + j0 = 20 ohms (purely resistive!). RMS load current I_L = V_th / Z_total = 100 / 20 = 5 A. Maximum power delivered P_max = I_L^2 * R_L = 5^2 * 10 = 250 W. Efficiency eta = 50%."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive MPT condition for resistive and complex impedance loads",
          "Calculate maximum power P_max and 50% efficiency limit"
        ],
        "whiteboardPlan": "Left: Complex Impedance Matching Circuit | Center: Calculus Derivative Proof | Right: Solved Complex MPT Problem",
        "misconceptions": "Assuming maximum power transfer corresponds to maximum efficiency (efficiency is only 50% at MPT).",
        "textbookRef": "Hayt & Kemmerly Ch. 11, Sadiku Ch. 11",
        "assessmentQuestion": "Find Z_L for max power if Z_th = 5 - j8 ohms."
      }
    },
    {
      "id": "EE1031_L05",
      "lectureNum": 5,
      "unit": "Unit 1: Advanced Network Theorems & Dual Networks",
      "title": "Millman's Theorem, Substitution Theorem, and Compensation Theorem Applications",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Millman's Theorem, Substitution Theorem, and Compensation Theorem Applications",
        "theory": "10-30 min: Derivation and mathematical formulation of Millman's Theorem, Substitution Theorem, and Compensation Theorem Applications",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Millman's theorem for parallel voltage sources V_eq = sum(V_k Y_k)/sum(Y_k), Substitution theorem, Compensation theorem delta_V = I delta_R.",
        "equations": [
          "V_{eq} = \\frac{\\sum_{k=1}^N V_k Y_k}{\\sum_{k=1}^N Y_k}",
          "Z_{eq} = \\frac{1}{\\sum_{k=1}^N Y_k}",
          "\\Delta V = I \\cdot \\Delta R"
        ],
        "derivation": "Derivation of Millman's theorem formula converting multiple parallel voltage-resistor branches into a single equivalent Th\u00e9venin generator.",
        "solvedProblem": {
          "statement": "Three parallel branches are connected across load terminals: Branch 1: 10V in series with 2 ohms; Branch 2: 20V in series with 5 ohms; Branch 3: 30V in series with 10 ohms. Calculate Millman's equivalent voltage V_eq and resistance R_eq.",
          "solution": "Y1 = 1/2 = 0.5 S, Y2 = 1/5 = 0.2 S, Y3 = 1/10 = 0.1 S. Sum Y_k = 0.5 + 0.2 + 0.1 = 0.8 S. Sum V_k Y_k = 10(0.5) + 20(0.2) + 30(0.1) = 5 + 4 + 3 = 12 A. Millman's equivalent voltage V_eq = 12 / 0.8 = 15.0 V. Millman's equivalent resistance R_eq = 1 / 0.8 = 1.25 ohms."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply Millman's theorem to reduce parallel voltage source branches",
          "Use Compensation theorem to calculate current changes due to impedance variations"
        ],
        "whiteboardPlan": "Left: Parallel Branch Schematics | Center: Millman Formulation Derivation | Right: Solved Millman Problem",
        "misconceptions": "Using Millman's theorem when branches are in series instead of parallel.",
        "textbookRef": "Van Valkenburg Ch. 6, Hayt Ch. 5",
        "assessmentQuestion": "Calculate Millman's V_eq for two parallel branches: 12V with 3 ohms and 24V with 6 ohms."
      }
    },
    {
      "id": "EE1031_L06",
      "lectureNum": 6,
      "unit": "Unit 1: Advanced Network Theorems & Dual Networks",
      "title": "Tellegen's Theorem Proof (\\sum V_k I_k = 0) & Principle of Duality in Electrical Networks",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Tellegen's Theorem Proof (\\sum V_k I_k = 0) & Principle of Duality in Electrical Networks",
        "theory": "10-30 min: Derivation and mathematical formulation of Tellegen's Theorem Proof (\\sum V_k I_k = 0) & Principle of Duality in Electrical Networks",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Tellegen's theorem statement sum(v_k i_k) = 0 for any lumped network, topology invariance, principle of duality (KCL <-> KVL, node <-> mesh, L <-> C, R <-> G).",
        "equations": [
          "\\sum_{k=1}^e v_k(t_1) i_k(t_2) = 0",
          "\\text{Dual Pairs: } (V, I), (R, G), (L, C), (\\text{Node}, \\text{Mesh})"
        ],
        "derivation": "Rigorous mathematical proof of Tellegen's theorem using incidence matrix orthogonality A B^T = 0, demonstrating conservation of energy independent of element linearity or time-invariance.",
        "solvedProblem": {
          "statement": "In a 4-branch network, measured voltages are V1 = 10V, V2 = 4V, V3 = 6V, V4 = 10V. Measured currents are I1 = 2A, I2 = 2A, I3 = -2A, I4 = -2A. Verify Tellegen's theorem.",
          "solution": "Sum of branch powers P = V1 I1 + V2 I2 + V3 I3 + V4 I4 = (10 * 2) + (4 * 2) + (6 * -2) + (10 * -2) = 20 + 8 - 12 - 20 = 0 W. Tellegen's theorem is verified (sum of absorbed powers equals zero)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Prove Tellegen's theorem using graph incidence matrix",
          "Construct dual network for any planar graph"
        ],
        "whiteboardPlan": "Left: Arbitrary Network Graph | Center: Incidence Matrix Orthogonality Proof | Right: Solved Tellegen Verification Problem",
        "misconceptions": "Assuming Tellegen's theorem requires linear elements (it holds for non-linear, time-varying, active elements).",
        "textbookRef": "Van Valkenburg Ch. 6, Hayt Ch. 15",
        "assessmentQuestion": "What is the dual of a 5 mH inductor in series with a 10 ohm resistor?"
      }
    },
    {
      "id": "EE1031_L07",
      "lectureNum": 7,
      "unit": "Unit 2: Transient Analysis of DC Circuits",
      "title": "First-Order Circuit Fundamentals: Continuity Conditions of Inductor Current & Capacitor Voltage",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for First-Order Circuit Fundamentals",
        "theory": "10-30 min: Derivation and mathematical formulation of First-Order Circuit Fundamentals: Continuity Conditions of Inductor Current & Capacitor Voltage",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Switching transients, initial conditions i_L(0+) = i_L(0-) and v_C(0+) = v_C(0-), singular functions (impulse delta, step u(t)).",
        "equations": [
          "i_L(0^+) = i_L(0^-)",
          "v_C(0^+) = v_C(0^-)",
          "\\frac{d v_C(0^+)}{d t} = \\frac{i_C(0^+)}{C}",
          "\\frac{d i_L(0^+)}{d t} = \\frac{v_L(0^+)}{L}"
        ],
        "derivation": "Derivation of continuity conditions from finite energy storage in magnetic field (1/2 L i^2) and electric field (1/2 C v^2), showing infinite voltage/current required to cause step jump.",
        "solvedProblem": {
          "statement": "In an RL-RC circuit, switch opens at t = 0. Prior to t=0, i_L(0-) = 4A and v_C(0-) = 12V. At t = 0+, if R = 5 ohms, L = 0.1 H, C = 20 \\mu F, find v_L(0+) and i_C(0+).",
          "solution": "By continuity: i_L(0+) = i_L(0-) = 4 A, v_C(0+) = v_C(0-) = 12 V. If inductor is connected in series with 5 ohm resistor: v_L(0+) = -i_L(0+) * R = -4 * 5 = -20 V. Derivative di_L/dt(0+) = v_L(0+) / L = -20 / 0.1 = -200 A/s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply inductor current and capacitor voltage continuity equations",
          "Determine circuit initial conditions at t = 0+"
        ],
        "whiteboardPlan": "Left: Switching Circuit Schematic | Center: Energy Derivative Continuity Proof | Right: Solved Initial Condition Problem",
        "misconceptions": "Assuming inductor voltage or capacitor current must be continuous across t=0 (only i_L and v_C are continuous).",
        "textbookRef": "Hayt & Kemmerly Ch. 7, Sadiku Ch. 7",
        "assessmentQuestion": "Calculate di_L/dt(0+) for v_L(0+) = 10V and L = 0.2H."
      }
    },
    {
      "id": "EE1031_L08",
      "lectureNum": 8,
      "unit": "Unit 2: Transient Analysis of DC Circuits",
      "title": "Source-Free & Step Response of First-Order RL Circuits: Time Constant (\\tau = L/R)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Source-Free & Step Response of First-Order RL Circuits",
        "theory": "10-30 min: Derivation and mathematical formulation of Source-Free & Step Response of First-Order RL Circuits: Time Constant (\\tau = L/R)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "First-order RL transient differential equation L di/dt + R i = V_s, time constant tau = L/R, exponential charging and discharging curves.",
        "equations": [
          "i(t) = i(\\infty) + [i(0^+) - i(\\infty)] e^{-t / \\tau}",
          "\\tau = \\frac{L}{R}",
          "v_L(t) = V_s e^{-t / \\tau}"
        ],
        "derivation": "Derivation of complete step response of RL circuit using separation of variables solving L di/dt + R i = V_s.",
        "solvedProblem": {
          "statement": "An RL circuit with R = 10 ohms and L = 0.5 H is connected to a 50V DC source at t = 0. Calculate time constant tau, current expression i(t), current at t = 50 ms, and time to reach 90% of steady-state value.",
          "solution": "Time constant tau = L / R = 0.5 / 10 = 0.05 s = 50 ms. Steady-state current i(infinity) = 50 / 10 = 5 A. i(0+) = 0 A. i(t) = 5 (1 - e^{-t / 0.05}) A. At t = 50 ms (t = tau): i(50ms) = 5 (1 - e^-1) = 5 (1 - 0.3679) = 3.16 A. For 90% steady state (4.5A): 4.5 = 5 (1 - e^{-t/tau}) => e^{-t/tau} = 0.1 => t = tau * ln(10) = 0.05 * 2.3026 = 0.115 s (115 ms)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive first-order RL differential equation solution",
          "Calculate time constant tau = L/R and transient values at specified times"
        ],
        "whiteboardPlan": "Left: RL Step Response Circuit & Exponential Curve | Center: Separation of Variables Proof | Right: Solved RL Transient Problem",
        "misconceptions": "Calculating time constant using source resistance without finding Th\u00e9venin resistance seen by inductor.",
        "textbookRef": "Hayt & Kemmerly Ch. 7, Sadiku Ch. 7",
        "assessmentQuestion": "Calculate time constant tau for L = 2H and R = 50 ohms."
      }
    },
    {
      "id": "EE1031_L09",
      "lectureNum": 9,
      "unit": "Unit 2: Transient Analysis of DC Circuits",
      "title": "Source-Free & Step Response of First-Order RC Circuits: Time Constant (\\tau = RC)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Source-Free & Step Response of First-Order RC Circuits",
        "theory": "10-30 min: Derivation and mathematical formulation of Source-Free & Step Response of First-Order RC Circuits: Time Constant (\\tau = RC)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "First-order RC transient differential equation R C dv/dt + v = V_s, time constant tau = RC, charging and discharging voltage expressions.",
        "equations": [
          "v_C(t) = v_C(\\infty) + [v_C(0^+) - v_C(\\infty)] e^{-t / \\tau}",
          "\\tau = R C",
          "i_C(t) = C \\frac{d v_C}{d t} = \\frac{V_s - v_C(0^+)}{R} e^{-t / \\tau}"
        ],
        "derivation": "Derivation of RC step response differential equation solution showing capacitor voltage reaches 63.2% of final value in 1 time constant tau.",
        "solvedProblem": {
          "statement": "An RC circuit with R = 100 k\\Omega and C = 10 \\mu F is charged to V_s = 100V DC at t = 0. Calculate time constant tau, capacitor voltage at t = 1s, and energy stored at t = 2s.",
          "solution": "Time constant tau = R * C = 100,000 * 10\\times 10^{-6} = 1.0 s. v_C(t) = 100 (1 - e^{-t / 1.0}) V. At t = 1s: v_C(1s) = 100 (1 - e^-1) = 63.21 V. At t = 2s: v_C(2s) = 100 (1 - e^-2) = 100 (1 - 0.1353) = 86.47 V. Stored energy W_C(2s) = 0.5 * C * v_C(2s)^2 = 0.5 * 10\\times 10^{-6} * 86.47^2 = 5\\times 10^{-6} * 7477 = 0.0374 J (37.4 mJ)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive RC transient differential equation solution",
          "Calculate RC time constant tau and energy storage dynamics"
        ],
        "whiteboardPlan": "Left: RC Charging & Discharging Curves | Center: Calculus Differential Integration Proof | Right: Solved RC Charging Problem",
        "misconceptions": "Confusing charging formula v = V(1-e^{-t/tau}) with discharging formula v = V e^{-t/tau}.",
        "textbookRef": "Hayt & Kemmerly Ch. 7, Sadiku Ch. 7",
        "assessmentQuestion": "Calculate time constant tau for R = 220 k\\Omega and C = 4.7 \\mu F."
      }
    },
    {
      "id": "EE1031_L10",
      "lectureNum": 10,
      "unit": "Unit 2: Transient Analysis of DC Circuits",
      "title": "Second-Order Series RLC Circuit Transient Response: Differential Equation & Characteristic Roots",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Second-Order Series RLC Circuit Transient Response",
        "theory": "10-30 min: Derivation and mathematical formulation of Second-Order Series RLC Circuit Transient Response: Differential Equation & Characteristic Roots",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Second-order series RLC differential equation L d^2i/dt^2 + R di/dt + i/C = 0, characteristic equation s^2 + (R/L) s + 1/(LC) = 0, damping factor alpha, resonant frequency omega_0.",
        "equations": [
          "s^2 + 2\\alpha s + \\omega_0^2 = 0",
          "\\alpha = \\frac{R}{2 L}",
          "\\omega_0 = \\frac{1}{\\sqrt{L C}}",
          "s_{1,2} = -\\alpha \\pm \\sqrt{\\alpha^2 - \\omega_0^2}"
        ],
        "derivation": "Derivation of second-order series RLC characteristic equation and roots s1, s2 from second derivative KVL loop formulation.",
        "solvedProblem": {
          "statement": "A series RLC circuit has L = 0.1 H, C = 10 \\mu F, and variable resistance R. Calculate attenuation alpha and undamped resonant frequency omega_0. Determine critical resistance R_c for critical damping.",
          "solution": "Undamped natural frequency \\omega_0 = 1 / \\sqrt{L C} = 1 / \\sqrt{0.1 * 10^{-5}} = 1 / \\sqrt{10^{-6}} = 1000 rad/s. Attenuation \\alpha = R / (2L) = R / (2 * 0.1) = 5 R. For critical damping: \\alpha = \\omega_0 => 5 R_c = 1000 => R_c = 200 ohms."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive second-order series RLC characteristic equation",
          "Calculate attenuation alpha, natural frequency omega_0, and critical resistance R_c"
        ],
        "whiteboardPlan": "Left: Series RLC Differential Circuit | Center: Characteristic Roots Derivation | Right: Solved Critical Resistance Problem",
        "misconceptions": "Confusing series RLC attenuation alpha = R/(2L) with parallel RLC attenuation alpha = 1/(2RC).",
        "textbookRef": "Hayt & Kemmerly Ch. 8, Sadiku Ch. 8",
        "assessmentQuestion": "Calculate critical resistance R_c for L = 0.5H and C = 20uF."
      }
    },
    {
      "id": "EE1031_L11",
      "lectureNum": 11,
      "unit": "Unit 2: Transient Analysis of DC Circuits",
      "title": "Over-damped (\\zeta > 1), Critically Damped (\\zeta = 1), and Under-damped (\\zeta < 1) RLC Responses",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Over-damped (\\zeta > 1), Critically Damped (\\zeta = 1), and Under-damped (\\zeta < 1) RLC Responses",
        "theory": "10-30 min: Derivation and mathematical formulation of Over-damped (\\zeta > 1), Critically Damped (\\zeta = 1), and Under-damped (\\zeta < 1) RLC Responses",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Classification of transient responses based on damping ratio zeta = alpha / omega_0: Overdamped (real distinct roots), Critically damped (real repeated roots), Underdamped (complex conjugate roots).",
        "equations": [
          "i_{over}(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}",
          "i_{crit}(t) = (A_1 + A_2 t) e^{-\\alpha t}",
          "i_{under}(t) = e^{-\\alpha t} [A_1 \\cos(\\omega_d t) + A_2 \\sin(\\omega_d t)]",
          "\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}"
        ],
        "derivation": "Mathematical derivation of underdamped oscillatory frequency \\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2} and complete time domain response.",
        "solvedProblem": {
          "statement": "A series RLC circuit with R = 20 ohms, L = 0.1 H, C = 10 \\mu F is subjected to step voltage V_s = 100V. Determine response classification, damped natural frequency omega_d, and write full i(t) expression given i(0+)=0.",
          "solution": "\\omega_0 = 1000 rad/s. Attenuation \\alpha = R / (2L) = 20 / (2 * 0.1) = 100 rad/s. Since \\alpha (100) < \\omega_0 (1000), response is UNDERDAMPED. Damped frequency \\omega_d = \\sqrt{1000^2 - 100^2} = \\sqrt{1,000,000 - 10,000} = \\sqrt{990,000} = 994.98 rad/s. Initial di/dt(0+) = V_s / L = 100 / 0.1 = 1000 A/s. i(t) = e^{-100 t} [B1 \\cos(995t) + B2 \\sin(995t)]. At t=0: B1 = 0. di/dt(0) = B2 * 995 = 1000 => B2 = 1.005. Complete response i(t) = 1.005 e^{-100 t} \\sin(995 t) A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Classify second-order transient responses via damping ratio zeta",
          "Calculate damped natural frequency omega_d and complete transient response"
        ],
        "whiteboardPlan": "Left: 3 Damping Curves (Over, Critical, Under) | Center: Damped Sinusoid Derivation | Right: Solved Underdamped Problem",
        "misconceptions": "Using undamped frequency omega_0 instead of damped frequency omega_d in underdamped sinusoid solution.",
        "textbookRef": "Hayt & Kemmerly Ch. 8, Sadiku Ch. 8",
        "assessmentQuestion": "Calculate omega_d for alpha = 300 rad/s and omega_0 = 500 rad/s."
      }
    },
    {
      "id": "EE1031_L12",
      "lectureNum": 12,
      "unit": "Unit 2: Transient Analysis of DC Circuits",
      "title": "Second-Order Parallel RLC Circuit Transient Analysis & Damping Ratio Calculations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Second-Order Parallel RLC Circuit Transient Analysis & Damping Ratio Calculations",
        "theory": "10-30 min: Derivation and mathematical formulation of Second-Order Parallel RLC Circuit Transient Analysis & Damping Ratio Calculations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Parallel RLC differential equation C d^2v/dt^2 + (1/R) dv/dt + v/L = 0, damping factor alpha = 1/(2RC), resonant frequency omega_0 = 1/sqrt(LC).",
        "equations": [
          "s^2 + \\frac{1}{R C} s + \\frac{1}{L C} = 0",
          "\\alpha_{parallel} = \\frac{1}{2 R C}",
          "\\omega_0 = \\frac{1}{\\sqrt{L C}}"
        ],
        "derivation": "Derivation of parallel RLC characteristic equation from KCL node formulation showing alpha = 1/(2RC) is inversely proportional to resistance R.",
        "solvedProblem": {
          "statement": "A parallel RLC circuit has R = 1 k\\Omega, L = 10 mH, C = 1 \\mu F. Calculate attenuation alpha, natural frequency omega_0, and determine response classification.",
          "solution": "\\omega_0 = 1 / \\sqrt{10\\times 10^{-3} * 10^{-6}} = 1 / \\sqrt{10^{-8}} = 10^4 = 10,000 rad/s. Attenuation \\alpha = 1 / (2 R C) = 1 / (2 * 1000 * 10^{-6}) = 1 / 0.002 = 500 rad/s. Since \\alpha (500) < \\omega_0 (10000), system is UNDERDAMPED. Damped frequency \\omega_d = \\sqrt{10000^2 - 500^2} = \\sqrt{99,750,000} = 9987.5 rad/s."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive parallel RLC characteristic equation",
          "Compare attenuation formulas for series vs parallel RLC networks"
        ],
        "whiteboardPlan": "Left: Parallel RLC Circuit Schematic | Center: Node Differential KCL Proof | Right: Solved Parallel Transient Problem",
        "misconceptions": "Using series attenuation alpha = R/(2L) for a parallel RLC circuit.",
        "textbookRef": "Hayt & Kemmerly Ch. 8, Sadiku Ch. 8",
        "assessmentQuestion": "Calculate alpha for parallel RLC with R = 500 ohms, C = 2 \\mu F."
      }
    },
    {
      "id": "EE1031_L13",
      "lectureNum": 13,
      "unit": "Unit 3: Transient Analysis using Laplace Transforms",
      "title": "Definition of Laplace Transform, Properties, and Transform of Standard Signal Functions",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Definition of Laplace Transform, Properties, and Transform of Standard Signal Functions",
        "theory": "10-30 min: Derivation and mathematical formulation of Definition of Laplace Transform, Properties, and Transform of Standard Signal Functions",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Unilateral Laplace transform, linearity, s-shift, time-shift, differentiation, integration properties, transforms of delta(t), u(t), t, e^{-at}, sin(wt), cos(wt).",
        "equations": [
          "\\mathcal{L}\\{f(t)\\} = F(s) = \\int_0^\\infty f(t) e^{-st} dt",
          "\\mathcal{L}\\left\\{\\frac{df}{dt}\\right\\} = s F(s) - f(0^-)",
          "\\mathcal{L}\\{e^{-at}\\sin(\\omega t)\\} = \\frac{\\omega}{(s+a)^2 + \\omega^2}"
        ],
        "derivation": "Derivation of derivative property L{df/dt} = s F(s) - f(0-) using integration by parts, highlighting explicit inclusion of initial conditions.",
        "solvedProblem": {
          "statement": "Find the Laplace transform of signal f(t) = 5 e^{-2t} \\cos(4t) u(t) + 3 \\delta(t). Determine poles of F(s).",
          "solution": "L{e^{-2t} cos(4t)} = (s+2) / ((s+2)^2 + 16). L{\\delta(t)} = 1. F(s) = 5 * (s+2) / (s^2 + 4s + 20) + 3 = [5s + 10 + 3(s^2 + 4s + 20)] / (s^2 + 4s + 20) = (3s^2 + 17s + 70) / (s^2 + 4s + 20). Complex conjugate poles at s = -2 +/- j4."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply unilateral Laplace transform definition and properties",
          "Incorporate initial conditions into derivative transforms"
        ],
        "whiteboardPlan": "Left: Transform Table & Properties | Center: Derivative Property Integration Proof | Right: Solved Laplace Transform Problem",
        "misconceptions": "Forgetting subtractive initial condition -f(0-) in derivative transform L{df/dt}.",
        "textbookRef": "Van Valkenburg Ch. 7, Hayt Ch. 14",
        "assessmentQuestion": "Find Laplace transform of f(t) = t e^{-3t} u(t)."
      }
    },
    {
      "id": "EE1031_L14",
      "lectureNum": 14,
      "unit": "Unit 3: Transient Analysis using Laplace Transforms",
      "title": "Inverse Laplace Transform Techniques: Partial Fraction Expansion & Convolution Integral",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Inverse Laplace Transform Techniques",
        "theory": "10-30 min: Derivation and mathematical formulation of Inverse Laplace Transform Techniques: Partial Fraction Expansion & Convolution Integral",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Inverse Laplace transform, simple real poles, repeated poles, complex conjugate poles, Partial Fraction Expansion (PFE), Convolution Integral.",
        "equations": [
          "f(t) = \\mathcal{L}^{-1}\\{F(s)\\}",
          "F(s) = \\frac{A}{s - p_1} + \\frac{B}{s - p_2}",
          "(f * g)(t) = \\int_0^t f(\\tau) g(t-\\tau) d\\tau"
        ],
        "derivation": "Derivation of partial fraction expansion coefficient extraction method using Heaviside residue formula A_k = [(s - p_k) F(s)]_{s = p_k}.",
        "solvedProblem": {
          "statement": "Find inverse Laplace transform of F(s) = (2s + 5) / (s^2 + 5s + 6).",
          "solution": "Factor denominator: s^2 + 5s + 6 = (s + 2)(s + 3). Partial fractions: F(s) = A / (s + 2) + B / (s + 3). Residue A = [(2s + 5)/(s + 3)]_{s = -2} = (-4 + 5) / (-2 + 3) = 1 / 1 = 1. Residue B = [(2s + 5)/(s + 2)]_{s = -3} = (-6 + 5) / (-3 + 2) = -1 / -1 = 1. F(s) = 1/(s + 2) + 1/(s + 3). Taking inverse: f(t) = (e^{-2t} + e^{-3t}) u(t)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply Heaviside residue formula for partial fraction expansion",
          "Compute inverse Laplace transforms for real and complex poles"
        ],
        "whiteboardPlan": "Left: Partial Fraction Expansion Forms | Center: Heaviside Residue Derivation | Right: Solved Inverse Laplace Problem",
        "misconceptions": "Incorrectly applying simple pole residue formula to repeated denominator poles.",
        "textbookRef": "Van Valkenburg Ch. 7, Hayt Ch. 14",
        "assessmentQuestion": "Find inverse Laplace of F(s) = 6 / ((s+1)(s+4))."
      }
    },
    {
      "id": "EE1031_L15",
      "lectureNum": 15,
      "unit": "Unit 3: Transient Analysis using Laplace Transforms",
      "title": "s-Domain Equivalent Circuits for R, L, and C Elements with Initial Conditions (I_0^- & V_0^-)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for s-Domain Equivalent Circuits for R, L, and C Elements with Initial Conditions (I_0^- & V_0^-)",
        "theory": "10-30 min: Derivation and mathematical formulation of s-Domain Equivalent Circuits for R, L, and C Elements with Initial Conditions (I_0^- & V_0^-)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "s-domain impedance models: Resistor R, Inductor Z_L(s) = sL with series voltage source L i(0-) or parallel current source i(0-)/s, Capacitor Z_C(s) = 1/(sC) with series voltage source v(0-)/s.",
        "equations": [
          "Z_R(s) = R",
          "V_L(s) = s L I_L(s) - L i_L(0^-)",
          "V_C(s) = \\frac{1}{s C} I_C(s) + \\frac{v_C(0^-)}{s}"
        ],
        "derivation": "Derivation of s-domain equivalent generators for inductor and capacitor elements from time-domain V-I differential equations.",
        "solvedProblem": {
          "statement": "An inductor L = 0.5H carries initial current i(0-) = 2A. A capacitor C = 100 \\mu F has initial voltage v(0-) = 10V. Draw s-domain equivalent series models and write mesh voltage equations for s-domain.",
          "solution": "Inductor s-domain model: Series impedance Z_L(s) = 0.5s ohms in series with opposing voltage source L i(0-) = 0.5 * 2 = 1.0 V. Capacitor s-domain model: Series impedance Z_C(s) = 1 / (100\\times 10^{-6} s) = 10000 / s ohms in series with aiding voltage source v_C(0-)/s = 10 / s V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Construct s-domain equivalent models for R, L, C elements with initial conditions",
          "Formulate s-domain nodal and mesh algebraic equations"
        ],
        "whiteboardPlan": "Left: s-Domain Equivalent Schematics | Center: Initial Condition Generator Derivations | Right: Solved s-Domain Circuit Problem",
        "misconceptions": "Confusing polarity of initial voltage generator for inductor (L i(0-)) and capacitor (v(0-)/s).",
        "textbookRef": "Van Valkenburg Ch. 8, Hayt Ch. 14",
        "assessmentQuestion": "Write s-domain model for C = 10uF with initial voltage 5V."
      }
    },
    {
      "id": "EE1031_L16",
      "lectureNum": 16,
      "unit": "Unit 3: Transient Analysis using Laplace Transforms",
      "title": "Transient Analysis of RL and RC Circuits subjected to Impulse, Step, and Ramp Inputs using s-Domain",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Transient Analysis of RL and RC Circuits subjected to Impulse, Step, and Ramp Inputs using s-Domain",
        "theory": "10-30 min: Derivation and mathematical formulation of Transient Analysis of RL and RC Circuits subjected to Impulse, Step, and Ramp Inputs using s-Domain",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "s-domain transient analysis for non-sinusoidal driving functions: Impulse delta(t), Step u(t), Ramp r(t) = t u(t).",
        "equations": [
          "I(s) = \\frac{V(s)}{Z(s)}",
          "h(t) = \\mathcal{L}^{-1}\\{H(s)\\}"
        ],
        "derivation": "Derivation of impulse response h(t) and relation to step response s(t): h(t) = ds(t)/dt in s-domain.",
        "solvedProblem": {
          "statement": "A series RL circuit (R = 10 ohms, L = 2H) is driven by impulse voltage v(t) = 20 \\delta(t) V. Assuming zero initial conditions, calculate current response i(t) in time domain.",
          "solution": "V(s) = L{20 \\delta(t)} = 20 V. Circuit impedance Z(s) = R + sL = 10 + 2s = 2 (s + 5) ohms. s-Domain current I(s) = V(s) / Z(s) = 20 / [2(s + 5)] = 10 / (s + 5). Taking inverse Laplace transform: i(t) = 10 e^{-5t} u(t) A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Compute impulse, step, and ramp transient responses using s-domain algebra",
          "Relate impulse response h(t) to step response via differentiation"
        ],
        "whiteboardPlan": "Left: Impulse, Step, Ramp Waveforms | Center: s-Domain Division Derivation | Right: Solved Impulse Response Problem",
        "misconceptions": "Confusing Laplace transform of unit step 1/s with unit impulse 1.",
        "textbookRef": "Van Valkenburg Ch. 8, Hayt Ch. 14",
        "assessmentQuestion": "Find s-domain response for R=5, C=2uF driven by step 10V."
      }
    },
    {
      "id": "EE1031_L17",
      "lectureNum": 17,
      "unit": "Unit 3: Transient Analysis using Laplace Transforms",
      "title": "Transient Analysis of Series and Parallel RLC Circuits subjected to Step Inputs using s-Domain",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Transient Analysis of Series and Parallel RLC Circuits subjected to Step Inputs using s-Domain",
        "theory": "10-30 min: Derivation and mathematical formulation of Transient Analysis of Series and Parallel RLC Circuits subjected to Step Inputs using s-Domain",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "s-domain second-order analysis, transfer function H(s) = 1 / (s^2 + 2 alpha s + omega_0^2), complete transient and steady-state solution.",
        "equations": [
          "I(s) = \\frac{V_s}{s (s L + R + \\frac{1}{s C})}",
          "H(s) = \\frac{\\omega_0^2}{s^2 + 2\\alpha s + \\omega_0^2}"
        ],
        "derivation": "Complete s-domain derivation of series RLC step response using partial fractions, demonstrating seamless handling of initial conditions.",
        "solvedProblem": {
          "statement": "A series RLC circuit (R = 6 ohms, L = 1H, C = 0.04F) with zero initial conditions is connected to step voltage 12 u(t) V at t = 0. Find current i(t).",
          "solution": "V(s) = 12 / s. Z(s) = s + 6 + 25/s = (s^2 + 6s + 25) / s. I(s) = V(s) / Z(s) = (12 / s) / [(s^2 + 6s + 25)/s] = 12 / (s^2 + 6s + 25). Denominator roots: s = -3 +/- j4. I(s) = 12 / [(s + 3)^2 + 16] = 3 * 4 / [(s + 3)^2 + 16]. Inverse Laplace transform: i(t) = 3 e^{-3t} \\sin(4t) u(t) A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate second-order s-domain transfer functions",
          "Solve second-order step response using partial fraction expansion"
        ],
        "whiteboardPlan": "Left: Series RLC s-Domain Schematic | Center: Partial Fraction Algebra Proof | Right: Solved Step Response Problem",
        "misconceptions": "Forgetting to multiply numerator and denominator by s when simplifying s-domain fractions.",
        "textbookRef": "Hayt & Kemmerly Ch. 14, Sadiku Ch. 14",
        "assessmentQuestion": "Find poles of I(s) for R=4, L=1H, C=0.2F."
      }
    },
    {
      "id": "EE1031_L18",
      "lectureNum": 18,
      "unit": "Unit 3: Transient Analysis using Laplace Transforms",
      "title": "Network Functions: Driving Point Impedance/Admittance & Transfer Functions, Poles and Zeros Stability",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Network Functions",
        "theory": "10-30 min: Derivation and mathematical formulation of Network Functions: Driving Point Impedance/Admittance & Transfer Functions, Poles and Zeros Stability",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Network functions H(s) = N(s)/D(s), driving point impedance Z(s), transfer functions H(s), poles (roots of D(s)), zeros (roots of N(s)), BIBO stability criterion (poles in LHP).",
        "equations": [
          "H(s) = K \\frac{(s - z_1)(s - z_2)\\dots}{(s - p_1)(s - p_2)\\dots}",
          "\\text{Stability Condition: } Re(p_k) < 0"
        ],
        "derivation": "Derivation proving bounded-input bounded-output (BIBO) stability requires all poles of H(s) to lie strictly in the left half of the s-plane (LHP).",
        "solvedProblem": {
          "statement": "A network has driving point admittance Y(s) = (s^2 + 4s + 3) / (s^3 + 6s^2 + 11s + 6). Determine zeros and poles of Y(s) and analyze network stability.",
          "solution": "Zeros (numerator roots): s^2 + 4s + 3 = 0 => (s + 1)(s + 3) = 0 => z1 = -1, z2 = -3. Poles (denominator roots): s^3 + 6s^2 + 11s + 6 = (s + 1)(s + 2)(s + 3) = 0 => p1 = -1, p2 = -2, p3 = -3. Pole-zero cancellation at s = -1 and s = -3 leaves Y(s) = 1 / (s + 2). Single effective pole at s = -2 (LHP). Network is BIBO STABLE."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Identify poles and zeros of network functions",
          "Apply BIBO stability criterion to s-plane pole locations"
        ],
        "whiteboardPlan": "Left: s-Plane Pole-Zero Map | Center: BIBO Stability Integration Proof | Right: Solved Pole-Zero Stability Problem",
        "misconceptions": "Assuming zeros affect network stability (only POLES determine stability).",
        "textbookRef": "Van Valkenburg Ch. 9, Hayt Ch. 15",
        "assessmentQuestion": "Determine poles for H(s) = (s+5)/(s^2 + 3s + 2)."
      }
    },
    {
      "id": "EE1031_L19",
      "lectureNum": 19,
      "unit": "Unit 4: Two-Port Networks",
      "title": "Introduction to Two-Port Networks & Impedance (Z) Parameters Derivation and Reciprocity/Symmetry",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Introduction to Two-Port Networks & Impedance (Z) Parameters Derivation and Reciprocity/Symmetry",
        "theory": "10-30 min: Derivation and mathematical formulation of Introduction to Two-Port Networks & Impedance (Z) Parameters Derivation and Reciprocity/Symmetry",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Two-port network definitions, Z-parameters (open-circuit impedance parameters), Z11, Z12, Z21, Z22, reciprocity condition Z12 = Z21, symmetry condition Z11 = Z22.",
        "equations": [
          "V_1 = Z_{11} I_1 + Z_{12} I_2",
          "V_2 = Z_{21} I_1 + Z_{22} I_2",
          "Z_{11} = \\left. \\frac{V_1}{I_1} \\right|_{I_2=0}, \\quad Z_{12} = \\left. \\frac{V_1}{I_2} \\right|_{I_1=0}"
        ],
        "derivation": "Derivation of Z-parameters from open-circuit measurement tests (I2=0 and I1=0) and T-equivalent network transformation.",
        "solvedProblem": {
          "statement": "A T-network has Z_a = 10 ohms (port 1 arm), Z_b = 20 ohms (port 2 arm), Z_c = 30 ohms (shunt arm). Determine Z-parameter matrix [Z] and test for reciprocity and symmetry.",
          "solution": "Z11 = Z_a + Z_c = 10 + 30 = 40 ohms. Z22 = Z_b + Z_c = 20 + 30 = 50 ohms. Z12 = Z21 = Z_c = 30 ohms. Matrix [Z] = [[40, 30], [30, 50]] ohms. Reciprocity: Z12 = Z21 = 30 (Reciprocal!). Symmetry: Z11 (40) != Z22 (50) (Not symmetrical)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate Z-parameter equations for two-port networks",
          "Check reciprocity (Z12=Z21) and symmetry (Z11=Z22) conditions"
        ],
        "whiteboardPlan": "Left: Two-Port Open-Circuit Tests & T-Network | Center: Z-Parameter Matrix Derivation | Right: Solved T-Network Z-Parameters",
        "misconceptions": "Measuring Z-parameters with terminals short-circuited instead of open-circuited.",
        "textbookRef": "Hayt & Kemmerly Ch. 17, Alexander & Sadiku Ch. 19",
        "assessmentQuestion": "Find Z11 and Z12 for T-network with Z_a=5, Z_b=5, Z_c=10."
      }
    },
    {
      "id": "EE1031_L20",
      "lectureNum": 20,
      "unit": "Unit 4: Two-Port Networks",
      "title": "Admittance (Y) Parameters Derivation, Matrix Inversion ([Y] = [Z]^{-1}), and Conditions",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Admittance (Y) Parameters Derivation, Matrix Inversion ([Y] = [Z]^{-1}), and Conditions",
        "theory": "10-30 min: Derivation and mathematical formulation of Admittance (Y) Parameters Derivation, Matrix Inversion ([Y] = [Z]^{-1}), and Conditions",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Y-parameters (short-circuit admittance parameters), Y11, Y12, Y21, Y22, relation to Z-parameters [Y] = [Z]^-1, Pi-equivalent network.",
        "equations": [
          "I_1 = Y_{11} V_1 + Y_{12} V_2",
          "I_2 = Y_{21} V_1 + Y_{22} V_2",
          "[Y] = [Z]^{-1} = \\frac{1}{\\Delta_Z} \\begin{bmatrix} Z_{22} & -Z_{12} \\\\ -Z_{21} & Z_{11} \\end{bmatrix}"
        ],
        "derivation": "Derivation of Y-parameters using matrix inversion of Z-parameter equations [Y] = [Z]^-1.",
        "solvedProblem": {
          "statement": "A two-port network has Z-parameter matrix [Z] = [[4, 2], [2, 5]] ohms. Calculate Y-parameter matrix [Y].",
          "solution": "Determinant Delta_Z = (4 * 5) - (2 * 2) = 20 - 4 = 16 ohm^2. Y11 = Z22 / Delta_Z = 5 / 16 = 0.3125 S. Y12 = Y21 = -Z12 / Delta_Z = -2 / 16 = -0.125 S. Y22 = Z11 / Delta_Z = 4 / 16 = 0.25 S. Matrix [Y] = [[0.3125, -0.125], [-0.125, 0.25]] Siemens."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Y-parameters from short-circuit measurement tests",
          "Convert between Z and Y parameters using matrix inversion"
        ],
        "whiteboardPlan": "Left: Pi-Equivalent Network & Y-Tests | Center: Matrix Inversion Derivation | Right: Solved Z-to-Y Conversion Problem",
        "misconceptions": "Measuring Y-parameters with terminals open-circuited.",
        "textbookRef": "Hayt & Kemmerly Ch. 17, Sadiku Ch. 19",
        "assessmentQuestion": "Calculate Delta_Z for [Z] = [[10, 4], [4, 8]]."
      }
    },
    {
      "id": "EE1031_L21",
      "lectureNum": 21,
      "unit": "Unit 4: Two-Port Networks",
      "title": "Hybrid (h) Parameters & Inverse Hybrid (g) Parameters Equations and Physical Interpretation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Hybrid (h) Parameters & Inverse Hybrid (g) Parameters Equations and Physical Interpretation",
        "theory": "10-30 min: Derivation and mathematical formulation of Hybrid (h) Parameters & Inverse Hybrid (g) Parameters Equations and Physical Interpretation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Hybrid h-parameters (h11=input impedance, h12=reverse voltage gain, h21=forward current gain, h22=output admittance), g-parameters.",
        "equations": [
          "V_1 = h_{11} I_1 + h_{12} V_2",
          "I_2 = h_{21} I_1 + h_{22} V_2",
          "h_{11} = \\left. \\frac{V_1}{I_1} \\right|_{V_2=0}, \\quad h_{21} = \\left. \\frac{I_2}{I_1} \\right|_{V_2=0}"
        ],
        "derivation": "Derivation of hybrid h-parameters mixing voltage V1 and current I2 as dependent variables, tailored for transistor modeling.",
        "solvedProblem": {
          "statement": "A two-port network has h-parameter matrix [h] = [[1000 \\Omega, 2.5\\times 10^{-4}], [50, 25 \\mu S]]. Calculate V1 and I2 when I1 = 1 mA and V2 = 10 V.",
          "solution": "V1 = h11 I1 + h12 V2 = 1000 * (1\\times 10^{-3}) + 2.5\\times 10^{-4} * 10 = 1.0 + 0.0025 = 1.0025 V. I2 = h21 I1 + h22 V2 = 50 * (1\\times 10^{-3}) + 25\\times 10^{-6} * 10 = 50 mA + 0.25 mA = 50.25 mA."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate hybrid h-parameter equations",
          "Explain physical dimensions of h11 (ohm), h12 (dimensionless), h21 (dimensionless), h22 (siemens)"
        ],
        "whiteboardPlan": "Left: Hybrid Two-Port Representation | Center: Mixed Variable Derivations | Right: Solved Transistor h-Parameter Problem",
        "misconceptions": "Assuming all 4 h-parameters have the same physical units (they have different units: ohm, unitless, unitless, siemens).",
        "textbookRef": "Hayt & Kemmerly Ch. 17, Sadiku Ch. 19",
        "assessmentQuestion": "Find h11 for V1=2V, I1=1mA at V2=0."
      }
    },
    {
      "id": "EE1031_L22",
      "lectureNum": 22,
      "unit": "Unit 4: Two-Port Networks",
      "title": "Transmission / ABCD Parameters & Inverse Transmission (A'B'C'D') Parameters Derivation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Transmission / ABCD Parameters & Inverse Transmission (A'B'C'D') Parameters Derivation",
        "theory": "10-30 min: Derivation and mathematical formulation of Transmission / ABCD Parameters & Inverse Transmission (A'B'C'D') Parameters Derivation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "ABCD transmission parameters, A=voltage ratio, B=transfer impedance, C=transfer admittance, D=current ratio, reciprocity AD - BC = 1, symmetry A = D.",
        "equations": [
          "V_1 = A V_2 - B I_2",
          "I_1 = C V_2 - D I_2",
          "\\det[T] = A D - B C = 1 \\quad (\\text{Reciprocal})"
        ],
        "derivation": "Derivation of ABCD parameters for cascaded transmission line analysis, highlighting minus sign convention on I2 (current leaving port 2).",
        "solvedProblem": {
          "statement": "A symmetrical T-network has Z_a = Z_b = 10 ohms and Z_c = 20 ohms. Calculate ABCD transmission parameters and verify AD - BC = 1.",
          "solution": "A = 1 + Z_a / Z_c = 1 + 10 / 20 = 1.5. B = Z_a + Z_b + (Z_a Z_b / Z_c) = 10 + 10 + (100 / 20) = 20 + 5 = 25 ohms. C = 1 / Z_c = 1 / 20 = 0.05 S. D = 1 + Z_b / Z_c = 1 + 10 / 20 = 1.5. Check AD - BC = (1.5 * 1.5) - (25 * 0.05) = 2.25 - 1.25 = 1.00 (Verified!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive ABCD transmission parameters for T and Pi networks",
          "Verify reciprocity condition AD - BC = 1"
        ],
        "whiteboardPlan": "Left: Transmission Line ABCD Representation | Center: Minus Sign Convention Derivation | Right: Solved ABCD T-Network Problem",
        "misconceptions": "Forgetting the negative sign on I2 in ABCD parameter equations (I2 flows OUT of port 2 into load).",
        "textbookRef": "Hayt & Kemmerly Ch. 17, Alexander & Sadiku Ch. 19",
        "assessmentQuestion": "Calculate A and B for T-network with Z_a=Z_b=5, Z_c=10."
      }
    },
    {
      "id": "EE1031_L23",
      "lectureNum": 23,
      "unit": "Unit 4: Two-Port Networks",
      "title": "Inter-relationship Transformations between Z, Y, h, and ABCD Parameters",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Inter-relationship Transformations between Z, Y, h, and ABCD Parameters",
        "theory": "10-30 min: Derivation and mathematical formulation of Inter-relationship Transformations between Z, Y, h, and ABCD Parameters",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Comprehensive parameter conversion matrix formulas converting between Z, Y, h, and ABCD parameters.",
        "equations": [
          "A = \\frac{Z_{11}}{Z_{21}}, \\quad B = \\frac{\\Delta_Z}{Z_{21}}, \\quad C = \\frac{1}{Z_{21}}, \\quad D = \\frac{Z_{22}}{Z_{21}}",
          "Z_{11} = \\frac{A}{C}, \\quad Z_{12} = \\frac{\\Delta_T}{C}, \\quad Z_{21} = \\frac{1}{C}, \\quad Z_{22} = \\frac{D}{C}"
        ],
        "derivation": "Mathematical conversion derivations proving A = Z11/Z21, B = Delta_Z/Z21, C = 1/Z21, D = Z22/Z21.",
        "solvedProblem": {
          "statement": "A two-port network has ABCD parameters: A = 2, B = 15 ohms, C = 0.1 S, D = 1. Modeled as a reciprocal network (AD - BC = 0.2 - 1.5 = -1.3 ... check: AD-BC = 2*1 - 15*0.1 = 2 - 1.5 = 0.5). Find Z-parameters Z11, Z12, Z21, Z22.",
          "solution": "Z11 = A / C = 2 / 0.1 = 20 ohms. Z21 = 1 / C = 1 / 0.1 = 10 ohms. Z22 = D / C = 1 / 0.1 = 10 ohms. Delta_T = AD - BC = 2(1) - 15(0.1) = 2 - 1.5 = 0.5. Z12 = Delta_T / C = 0.5 / 0.1 = 5 ohms. Matrix [Z] = [[20, 5], [10, 10]] ohms."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Convert between any two-port parameter sets (Z, Y, h, ABCD)",
          "Use conversion tables for network synthesis"
        ],
        "whiteboardPlan": "Left: 2-Port Parameter Conversion Matrix | Center: ABCD-to-Z Algebraic Proof | Right: Solved Parameter Conversion Problem",
        "misconceptions": "Dividing by zero when converting parameter sets if transfer parameter (e.g. Z21 or C) is zero.",
        "textbookRef": "Hayt & Kemmerly Ch. 17, Sadiku Ch. 19",
        "assessmentQuestion": "Calculate Z11 and Z21 for A = 3, B = 20, C = 0.2, D = 1."
      }
    },
    {
      "id": "EE1031_L24",
      "lectureNum": 24,
      "unit": "Unit 4: Two-Port Networks",
      "title": "Interconnection of Two-Port Networks: Series, Parallel, and Cascade Connections & Brune's Test",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Interconnection of Two-Port Networks",
        "theory": "10-30 min: Derivation and mathematical formulation of Interconnection of Two-Port Networks: Series, Parallel, and Cascade Connections & Brune's Test",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Interconnection rules: Series [Z]=[Z1]+[Z2], Parallel [Y]=[Y1]+[Y2], Cascade [T]=[T1]*[T2], Brune's test for valid interconnection.",
        "equations": [
          "[Z]_{\\text{series}} = [Z_A] + [Z_B]",
          "[Y]_{\\text{parallel}} = [Y_A] + [Y_B]",
          "[T]_{\\text{cascade}} = [T_A] \\cdot [T_B]"
        ],
        "derivation": "Derivation of cascade matrix multiplication [T] = [T_A] * [T_B] and Brune's test validity condition preventing circulating loop currents.",
        "solvedProblem": {
          "statement": "Two identical stages with ABCD matrix [T1] = [[2, 10], [0.1, 1]] are connected in cascade. Calculate overall transmission matrix [T_total] and overall A_total.",
          "solution": "[T_total] = [T1] * [T1] = [[2, 10], [0.1, 1]] * [[2, 10], [0.1, 1]]. Row 1 Col 1: A_total = (2*2) + (10*0.1) = 4 + 1 = 5. Row 1 Col 2: B_total = (2*10) + (10*1) = 20 + 10 = 30 ohms. Row 2 Col 1: C_total = (0.1*2) + (1*0.1) = 0.2 + 0.1 = 0.3 S. Row 2 Col 2: D_total = (0.1*10) + (1*1) = 1 + 1 = 2. Overall matrix [T_total] = [[5, 30], [0.3, 2]]."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate combined two-port parameters for series, parallel, and cascade connections",
          "Apply Brune's test to verify interconnection validity"
        ],
        "whiteboardPlan": "Left: Series, Parallel & Cascade Interconnections | Center: Matrix Multiplication Derivation | Right: Solved Cascaded ABCD Problem",
        "misconceptions": "Adding ABCD matrices in cascade instead of multiplying them.",
        "textbookRef": "Hayt & Kemmerly Ch. 17, Sadiku Ch. 19",
        "assessmentQuestion": "Calculate A_total for cascade of two stages with A1=2, B1=5, C1=0.1, D1=1 and A2=3, B2=10, C2=0.2, D2=1."
      }
    },
    {
      "id": "EE1031_L25",
      "lectureNum": 25,
      "unit": "Unit 5: Graph Theory Applied to Network Analysis",
      "title": "Basic Graph Theory Concepts: Directed Graphs, Subgraphs, Tree, Co-Tree, Twigs, and Links",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Basic Graph Theory Concepts",
        "theory": "10-30 min: Derivation and mathematical formulation of Basic Graph Theory Concepts: Directed Graphs, Subgraphs, Tree, Co-Tree, Twigs, and Links",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Graph theory definitions: Nodes n, Branches e, Subgraph, Tree (connected subgraph containing all nodes without closed loops), Co-tree, Twigs = n - 1, Links = e - n + 1.",
        "equations": [
          "\\text{Twigs (Tree branches)} = n - 1",
          "\\text{Links (Co-tree chords)} = L = e - n + 1",
          "e = \\text{Twigs} + \\text{Links}"
        ],
        "derivation": "Mathematical proof that tree of connected graph with n nodes contains exactly n-1 branches and no closed loops.",
        "solvedProblem": {
          "statement": "For a circuit with n = 5 nodes and e = 9 branches, determine the number of tree branches (twigs), links (chords), and maximum possible trees for a complete graph.",
          "solution": "Twigs = n - 1 = 5 - 1 = 4. Links L = e - n + 1 = 9 - 5 + 1 = 5. Total branches = 4 + 5 = 9. For a complete graph with 5 nodes, number of trees = n^{(n-2)} = 5^3 = 125 trees."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Identify tree, co-tree, twigs, and links for any network graph",
          "Calculate number of independent mesh loops L = e - n + 1"
        ],
        "whiteboardPlan": "Left: Directed Graph, Tree & Co-tree | Center: Tree Branch Euler Proof | Right: Solved Network Graph Topology",
        "misconceptions": "Including closed loops in a tree subgraph (trees MUST NOT contain closed loops).",
        "textbookRef": "Van Valkenburg Ch. 2, Hayt Ch. 15",
        "assessmentQuestion": "Calculate twigs and links for n = 6 nodes and e = 10 branches."
      }
    },
    {
      "id": "EE1031_L26",
      "lectureNum": 26,
      "unit": "Unit 5: Graph Theory Applied to Network Analysis",
      "title": "Incidence Matrix (A) & Reduced Incidence Matrix (A_a) Construction and Properties",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Incidence Matrix (A) & Reduced Incidence Matrix (A_a) Construction and Properties",
        "theory": "10-30 min: Derivation and mathematical formulation of Incidence Matrix (A) & Reduced Incidence Matrix (A_a) Construction and Properties",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Complete incidence matrix A_a (dimension n x e), reduced incidence matrix A (dimension (n-1) x e), property sum of column elements = 0.",
        "equations": [
          "[A_a]_{n \\times e} \\implies \\sum_{i=1}^n a_{ij} = 0",
          "[A]_{(n-1) \\times e} \\implies [A] [I_b] = 0"
        ],
        "derivation": "Derivation of KCL node matrix equation [A] [I_b] = 0 using reduced incidence matrix A.",
        "solvedProblem": {
          "statement": "Construct complete incidence matrix A_a for a 3-node, 4-branch graph: Branch 1 (node 1 to 2), Branch 2 (node 2 to 3), Branch 3 (node 3 to 1), Branch 4 (node 1 to 3). Determine reduced incidence matrix A with node 3 as reference.",
          "solution": "Matrix A_a (3x4): Row 1 (node 1): [+1, 0, -1, +1]. Row 2 (node 2): [-1, +1, 0, 0]. Row 3 (node 3): [0, -1, +1, -1]. Column sums = [0, 0, 0, 0]. Reduced matrix A (delete node 3 row): Row 1: [+1, 0, -1, +1], Row 2: [-1, +1, 0, 0]. Matrix A dimension is 2x4."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Construct complete and reduced incidence matrices",
          "Formulate KCL equations in matrix form [A][I_b] = 0"
        ],
        "whiteboardPlan": "Left: Directed Graph Diagram | Center: KCL Node Matrix Derivation | Right: Solved Incidence Matrix Construction",
        "misconceptions": "Forgetting to verify that every column of complete incidence matrix sums to zero.",
        "textbookRef": "Van Valkenburg Ch. 2, Hayt Ch. 15",
        "assessmentQuestion": "What is the rank of reduced incidence matrix A for n = 4 nodes?"
      }
    },
    {
      "id": "EE1031_L27",
      "lectureNum": 27,
      "unit": "Unit 5: Graph Theory Applied to Network Analysis",
      "title": "Fundamental Tie-Set Matrix (B) Construction and Loop Current Formulation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Fundamental Tie-Set Matrix (B) Construction and Loop Current Formulation",
        "theory": "10-30 min: Derivation and mathematical formulation of Fundamental Tie-Set Matrix (B) Construction and Loop Current Formulation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Fundamental tie-set matrix B (dimension L x e), fundamental loops formed by adding one link to tree, property [B] [V_b] = 0.",
        "equations": [
          "[B]_{L \\times e} \\implies [B] [V_b] = 0",
          "V_b = [A]^T V_n",
          "I_b = [B]^T I_L"
        ],
        "derivation": "Derivation of KVL matrix equation [B] [V_b] = 0 using fundamental tie-set matrix and proof of orthogonality A B^T = 0.",
        "solvedProblem": {
          "statement": "For a graph with tree branches (1,2,3) and links (4,5), construct fundamental tie-set matrix B given link 4 forms loop with twigs 1, 2 and link 5 forms loop with twigs 2, 3.",
          "solution": "Number of links L = 2, branches e = 5. Fundamental tie-set matrix B (dimension 2x5): Loop 1 (link 4): twig1=+1, twig2=+1, twig3=0, link4=+1, link5=0. Loop 2 (link 5): twig1=0, twig2=+1, twig3=+1, link4=0, link5=+1. Matrix B = [[1, 1, 0, 1, 0], [0, 1, 1, 0, 1]]."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Construct fundamental tie-set matrix B for chosen tree",
          "Formulate KVL loop equations [B][V_b] = 0"
        ],
        "whiteboardPlan": "Left: Fundamental Tie-Set Loops | Center: Orthogonality Proof A B^T = 0 | Right: Solved Tie-Set Matrix Problem",
        "misconceptions": "Including more than one link in a single fundamental tie-set loop.",
        "textbookRef": "Van Valkenburg Ch. 2, Hayt Ch. 15",
        "assessmentQuestion": "What is the dimension of tie-set matrix B for e = 8 and n = 5?"
      }
    },
    {
      "id": "EE1031_L28",
      "lectureNum": 28,
      "unit": "Unit 5: Graph Theory Applied to Network Analysis",
      "title": "Fundamental Cut-Set Matrix (Q) Construction and Node-Pair Voltage Formulation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Fundamental Cut-Set Matrix (Q) Construction and Node-Pair Voltage Formulation",
        "theory": "10-30 min: Derivation and mathematical formulation of Fundamental Cut-Set Matrix (Q) Construction and Node-Pair Voltage Formulation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Fundamental cut-set matrix Q (dimension (n-1) x e), fundamental cut-sets formed by cutting one twig and links, property [Q] [I_b] = 0.",
        "equations": [
          "[Q]_{(n-1) \\times e} \\implies [Q] [I_b] = 0",
          "[Q] = [I_{n-1} \\vdots Q_L]"
        ],
        "derivation": "Derivation of KCL node-pair voltage equation [Q] [I_b] = 0 using fundamental cut-set matrix and relation [Q] = [A] [C]^-1.",
        "solvedProblem": {
          "statement": "For a graph with twigs (1, 2, 3) and links (4, 5), twig 1 cut-set contains link 4 (+1), twig 2 cut-set contains link 4 (-1) and link 5 (+1), twig 3 cut-set contains link 5 (-1). Construct fundamental cut-set matrix Q.",
          "solution": "Cut-set matrix Q has dimension (n-1) x e = 3 x 5. Cut-set 1 (twig 1): [1, 0, 0, 1, 0]. Cut-set 2 (twig 2): [0, 1, 0, -1, 1]. Cut-set 3 (twig 3): [0, 0, 1, 0, -1]. Submatrix Q_t is identity matrix I_3."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Construct fundamental cut-set matrix Q",
          "Formulate node-pair KCL equations using cut-set matrices"
        ],
        "whiteboardPlan": "Left: Fundamental Cut-Set Diagrams | Center: Matrix Partitioning Derivation | Right: Solved Cut-Set Matrix Problem",
        "misconceptions": "Including more than one tree twig in a fundamental cut-set.",
        "textbookRef": "Van Valkenburg Ch. 2, Hayt Ch. 15",
        "assessmentQuestion": "What is the dimension of cut-set matrix Q for n = 5 nodes and e = 8 branches?"
      }
    },
    {
      "id": "EE1031_L29",
      "lectureNum": 29,
      "unit": "Unit 5: Graph Theory Applied to Network Analysis",
      "title": "Equilibrium Equations in Matrix Form: [Y_{node}] = A Y_b A^T & [Z_{mesh}] = B Z_b B^T",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Equilibrium Equations in Matrix Form",
        "theory": "10-30 min: Derivation and mathematical formulation of Equilibrium Equations in Matrix Form: [Y_{node}] = A Y_b A^T & [Z_{mesh}] = B Z_b B^T",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Systematic equilibrium equations: Node admittance matrix [Y_node] = A Y_b A^T, Mesh impedance matrix [Z_mesh] = B Z_b B^T.",
        "equations": [
          "[Y_{\\text{node}}] = [A] [Y_b] [A]^T",
          "[Z_{\\text{mesh}}] = [B] [Z_b] [B]^T",
          "[Y_{\\text{node}}] V_n = I_n"
        ],
        "derivation": "Derivation of matrix equilibrium equations [Y_node] = A Y_b A^T from KCL [A][I_b] = 0, branch relation I_b = Y_b V_b + I_s, and V_b = A^T V_n.",
        "solvedProblem": {
          "statement": "A 2-node circuit has branch admittances Y_b = diag(0.5, 0.25, 0.2) S. Reduced incidence matrix A = [[1, -1, 0], [0, 1, -1]]. Calculate node admittance matrix [Y_node].",
          "solution": "A Y_b = [[1(0.5), -1(0.25), 0], [0, 1(0.25), -1(0.2)]] = [[0.5, -0.25, 0], [0, 0.25, -0.2]]. [Y_node] = (A Y_b) A^T = [[0.5(1) + (-0.25)(-1), 0 + (-0.25)(1)], [0(1) + (0.25)(-1), 0 + 0.25(1) + (-0.2)(-1)]] = [[0.75, -0.25], [-0.25, 0.45]] Siemens."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive matrix equilibrium equations [Y_node] = A Y_b A^T and [Z_mesh] = B Z_b B^T",
          "Perform computer-oriented network formulation"
        ],
        "whiteboardPlan": "Left: Matrix Graph Equilibrium Flowchart | Center: Matrix Product Derivation | Right: Solved Y_node Calculation",
        "misconceptions": "Mismatched matrix dimensions when computing A Y_b A^T.",
        "textbookRef": "Van Valkenburg Ch. 3, Hayt Ch. 15",
        "assessmentQuestion": "Calculate Y_node(1,1) for branch admittances 2S, 3S connected to node 1."
      }
    },
    {
      "id": "EE1031_L30",
      "lectureNum": 30,
      "unit": "Unit 5: Graph Theory Applied to Network Analysis",
      "title": "Duality in Graph Theory and Dual Network Construction Rules",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Duality in Graph Theory and Dual Network Construction Rules",
        "theory": "10-30 min: Derivation and mathematical formulation of Duality in Graph Theory and Dual Network Construction Rules",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Dual network transformation rules: Node <-> Mesh, KCL <-> KVL, Series <-> Parallel, R <-> G = 1/R, L <-> C, Independent Voltage Source <-> Independent Current Source.",
        "equations": [
          "R^* = G = \\frac{1}{R}",
          "L^* = C",
          "C^* = L",
          "V_s^* = I_s"
        ],
        "derivation": "Step-by-step geometric dual construction procedure placing dual nodes inside primal meshes and connecting dual branches across primal branches.",
        "solvedProblem": {
          "statement": "Construct the dual network for a planar circuit containing a 10V DC source in series with a 5 ohm resistor and a 2mH inductor, all connected in parallel with a 10 \\mu F capacitor.",
          "solution": "Primal circuit has 2 meshes. Dual construction: Dual Node 1 inside Mesh 1, Dual Node 2 inside Mesh 2, Reference Node outside. Dual elements: 10V Voltage Source -> 10A Current Source in parallel; 5 ohm series resistor -> 5 Siemens (0.2 ohm) parallel resistor; 2mH series inductor -> 2mF parallel capacitor; 10 \\mu F parallel capacitor -> 10 \\mu H series inductor."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply geometric dual rules to construct dual networks",
          "Verify duality of node voltage and mesh current equations"
        ],
        "whiteboardPlan": "Left: Primal & Dual Geometric Overlays | Center: Dual Mapping Rules Table | Right: Solved Dual Network Problem",
        "misconceptions": "Attempting geometric dual construction on non-planar networks (dual networks only exist for planar graphs).",
        "textbookRef": "Van Valkenburg Ch. 3, Hayt Ch. 15",
        "assessmentQuestion": "What is the dual element for a 4 ohm resistor in series with a 50 uF capacitor?"
      }
    },
    {
      "id": "EE1031_L31",
      "lectureNum": 31,
      "unit": "Unit 6: Passive Filter Synthesis & Attenuators",
      "title": "Symmetric Networks: Characteristic Impedance (Z_0) and Propagation Constant (\\gamma = \\alpha + j\\beta)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Symmetric Networks",
        "theory": "10-30 min: Derivation and mathematical formulation of Symmetric Networks: Characteristic Impedance (Z_0) and Propagation Constant (\\gamma = \\alpha + j\\beta)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Symmetrical two-port networks (T and Pi), Characteristic impedance Z_0, propagation constant gamma = alpha + j beta, attenuation alpha (nepers/dB), phase shift beta (radians).",
        "equations": [
          "Z_{0T} = \\sqrt{Z_1 Z_2 + \\frac{Z_1^2}{4}} = \\sqrt{Z_{oc} Z_{sc}}",
          "Z_{0\\pi} = \\frac{Z_1 Z_2}{\\sqrt{Z_1 Z_2 + \\frac{Z_1^2}{4}}} = \\frac{Z_1 Z_2}{Z_{0T}}",
          "e^\\gamma = 1 + \\frac{Z_1}{2 Z_2} + \\sqrt{\\frac{Z_1}{Z_2} + \\frac{Z_1^2}{4 Z_2^2}}"
        ],
        "derivation": "Derivation of T-network characteristic impedance Z_0T = sqrt(Z_oc Z_sc) from open-circuit and short-circuit impedance measurements.",
        "solvedProblem": {
          "statement": "A symmetrical T-network has total series arm impedance Z1 = j100 ohms and shunt arm impedance Z2 = -j200 ohms. Calculate characteristic impedance Z_0T and test if passband or stopband.",
          "solution": "Z1 Z2 = (j100)(-j200) = 20,000. Z1^2 / 4 = (j100)^2 / 4 = -10,000 / 4 = -2500. Z_0T = \\sqrt{Z1 Z2 + Z1^2/4} = \\sqrt{20,000 - 2500} = \\sqrt{17,500} = 132.29 ohms (purely real resistive => PASSBAND!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Z_0T and Z_0pi characteristic impedance expressions",
          "Calculate attenuation alpha and phase shift beta"
        ],
        "whiteboardPlan": "Left: Symmetrical T & Pi Networks | Center: Z_0 = sqrt(Z_oc Z_sc) Derivation | Right: Solved Passband Filter Problem",
        "misconceptions": "Confusing nepers with decibels (1 Nepers = 8.686 dB).",
        "textbookRef": "Van Valkenburg Ch. 13, Alexander & Sadiku Ch. 14",
        "assessmentQuestion": "Calculate Z_0T for Z_oc = 400 ohms and Z_sc = 100 ohms."
      }
    },
    {
      "id": "EE1031_L32",
      "lectureNum": 32,
      "unit": "Unit 6: Passive Filter Synthesis & Attenuators",
      "title": "Constant-k Low-Pass Filter: Cut-off Frequency Derivation (f_c = \\frac{1}{\\pi\\sqrt{LC}}) & Design",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Constant-k Low-Pass Filter",
        "theory": "10-30 min: Derivation and mathematical formulation of Constant-k Low-Pass Filter: Cut-off Frequency Derivation (f_c = \\frac{1}{\\pi\\sqrt{LC}}) & Design",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Constant-k low-pass prototype filter (Z1 Z2 = k^2 = R_0^2), series arm L, shunt arm C, cutoff frequency f_c = 1/(pi sqrt(LC)).",
        "equations": [
          "Z_1 Z_2 = k^2 = R_0^2",
          "f_c = \\frac{1}{\\pi \\sqrt{L C}}",
          "L = \\frac{R_0}{\\pi f_c}",
          "C = \\frac{1}{\\pi f_c R_0}"
        ],
        "derivation": "Derivation of cutoff frequency f_c = 1/(pi sqrt(LC)) by finding frequency where reactive Z1/4Z2 = -1.",
        "solvedProblem": {
          "statement": "Design a T-section constant-k prototype low-pass filter with design impedance R_0 = 600 ohms and cutoff frequency f_c = 3 kHz. Calculate component values for series inductors and shunt capacitor.",
          "solution": "L = R_0 / (\\pi f_c) = 600 / (\\pi * 3000) = 600 / 9424.78 = 0.06366 H = 63.66 mH. Each series arm in T-section is L/2 = 31.83 mH. C = 1 / (\\pi f_c R_0) = 1 / (\\pi * 3000 * 600) = 1 / 5.6548\\times 10^6 = 0.1768 \\mu F. Component values: Two series inductors of 31.83 mH and one shunt capacitor of 0.1768 \\mu F."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive constant-k low-pass filter design formulas",
          "Design T and Pi section prototype low-pass filters"
        ],
        "whiteboardPlan": "Left: Constant-k Low-Pass T & Pi Schematics | Center: Cutoff Frequency Derivation | Right: Solved LPF Design Problem",
        "misconceptions": "Forgetting to divide total series inductance L by 2 for T-section series arms (L/2).",
        "textbookRef": "Van Valkenburg Ch. 13, Hayt Ch. 16",
        "assessmentQuestion": "Calculate L and C for R_0 = 500 ohms and f_c = 1 kHz."
      }
    },
    {
      "id": "EE1031_L33",
      "lectureNum": 33,
      "unit": "Unit 6: Passive Filter Synthesis & Attenuators",
      "title": "Constant-k High-Pass Filter: Cut-off Frequency Derivation (f_c = \\frac{1}{4\\pi\\sqrt{LC}}) & Design",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Constant-k High-Pass Filter",
        "theory": "10-30 min: Derivation and mathematical formulation of Constant-k High-Pass Filter: Cut-off Frequency Derivation (f_c = \\frac{1}{4\\pi\\sqrt{LC}}) & Design",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Constant-k high-pass filter prototype (Z1 = 1/(j w C), Z2 = j w L), cutoff frequency f_c = 1/(4 pi sqrt(LC)), design formulas.",
        "equations": [
          "Z_1 Z_2 = \\frac{L}{C} = R_0^2",
          "f_c = \\frac{1}{4 \\pi \\sqrt{L C}}",
          "L = \\frac{R_0}{4 \\pi f_c}",
          "C = \\frac{1}{4 \\pi f_c R_0}"
        ],
        "derivation": "Derivation of constant-k high-pass cutoff frequency f_c = 1/(4 pi sqrt(LC)) and comparison with low-pass prototype.",
        "solvedProblem": {
          "statement": "Design a T-section constant-k high-pass filter with design impedance R_0 = 500 ohms and cutoff frequency f_c = 5 kHz. Calculate series capacitors and shunt inductor.",
          "solution": "L = R_0 / (4 \\pi f_c) = 500 / (4 \\pi * 5000) = 500 / 62831.8 = 7.958 mH. Shunt arm is L = 7.958 mH. C = 1 / (4 \\pi f_c R_0) = 1 / (4 \\pi * 5000 * 500) = 1 / 3.1416\\times 10^7 = 0.03183 \\mu F = 31.83 nF. T-section series arms each have 2C = 2 * 31.83 nF = 63.66 nF."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive constant-k high-pass filter design equations",
          "Design T and Pi section prototype high-pass filters"
        ],
        "whiteboardPlan": "Left: High-Pass T & Pi Filter Schematics | Center: High-Pass Cutoff Proof | Right: Solved HPF Design Problem",
        "misconceptions": "Using L/2 instead of L for shunt arm in T-section high-pass filter.",
        "textbookRef": "Van Valkenburg Ch. 13, Hayt Ch. 16",
        "assessmentQuestion": "Calculate 2C for R_0 = 600 ohms and f_c = 2 kHz."
      }
    },
    {
      "id": "EE1031_L34",
      "lectureNum": 34,
      "unit": "Unit 6: Passive Filter Synthesis & Attenuators",
      "title": "Band-Pass and Band-Elimination (Stop) Filters: Constant-k Design Equations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Band-Pass and Band-Elimination (Stop) Filters",
        "theory": "10-30 min: Derivation and mathematical formulation of Band-Pass and Band-Elimination (Stop) Filters: Constant-k Design Equations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Band-pass filter (series LC in series arm, parallel LC in shunt arm) vs Band-stop filter (parallel LC in series arm, series LC in shunt arm), f1 and f2 cutoff frequencies.",
        "equations": [
          "f_0 = \\sqrt{f_1 f_2}",
          "BW = f_2 - f_1",
          "L_1 = \\frac{R_0}{\\pi (f_2 - f_1)}",
          "C_1 = \\frac{f_2 - f_1}{4 \\pi f_1 f_2 R_0}"
        ],
        "derivation": "Derivation of band-pass filter lower and upper cutoff frequencies f1 and f2, bandwidth BW = f2 - f1, and center frequency f0 = sqrt(f1 f2).",
        "solvedProblem": {
          "statement": "Design a constant-k band-pass filter with design impedance R_0 = 600 ohms and cutoff frequencies f1 = 1 kHz and f2 = 4 kHz. Calculate L1, C1 for series arm and L2, C2 for shunt arm.",
          "solution": "BW = f2 - f1 = 4000 - 1000 = 3000 Hz. L1 = R_0 / (\\pi * BW) = 600 / (\\pi * 3000) = 63.66 mH. C1 = BW / (4 \\pi f1 f2 R_0) = 3000 / (4 \\pi * 1000 * 4000 * 600) = 3000 / (3.016\\times 10^{10}) = 0.09947 \\mu F. L2 = C1 * R_0^2 = 0.09947\\times 10^{-6} * 360,000 = 35.81 mH. C2 = L1 / R_0^2 = 0.06366 / 360,000 = 0.1768 \\mu F."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive band-pass and band-stop filter design formulas",
          "Design multi-element band-pass filter networks"
        ],
        "whiteboardPlan": "Left: Band-Pass & Band-Stop Schematics | Center: Passband Frequency Limits Proof | Right: Solved BPF Design Problem",
        "misconceptions": "Confusing series LC arrangement of band-pass filter with parallel LC arrangement of band-stop filter.",
        "textbookRef": "Van Valkenburg Ch. 13, Hayt Ch. 16",
        "assessmentQuestion": "Calculate center frequency f0 for f1 = 2 kHz and f2 = 8 kHz."
      }
    },
    {
      "id": "EE1031_L35",
      "lectureNum": 35,
      "unit": "Unit 6: Passive Filter Synthesis & Attenuators",
      "title": "m-Derived Low-Pass and High-Pass Filters: Elimination of Impedance Mismatch & Infinite Attenuation Frequency",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for m-Derived Low-Pass and High-Pass Filters",
        "theory": "10-30 min: Derivation and mathematical formulation of m-Derived Low-Pass and High-Pass Filters: Elimination of Impedance Mismatch & Infinite Attenuation Frequency",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "m-derived filters (m factor 0 < m < 1, typical m = 0.6), sharp cutoff, infinite attenuation frequency f_infty, matching characteristic impedance.",
        "equations": [
          "m = \\sqrt{1 - \\left(\\frac{f_c}{f_\\infty}\\right)^2}",
          "L_{\\text{series}} = m L",
          "C_{\\text{shunt}} = m C",
          "L_{\\text{shunt}} = \\frac{1 - m^2}{4 m} L"
        ],
        "derivation": "Derivation of m-derived filter parameter m = sqrt(1 - (f_c/f_infty)^2) ensuring sharp attenuation slope beyond cutoff frequency f_c.",
        "solvedProblem": {
          "statement": "Design an m-derived T-section low-pass filter with R_0 = 600 ohms, cutoff f_c = 4 kHz, and infinite attenuation frequency f_infty = 5 kHz. Calculate m and component values.",
          "solution": "m = \\sqrt{1 - (f_c / f_infty)^2} = \\sqrt{1 - (4/5)^2} = \\sqrt{1 - 0.64} = \\sqrt{0.36} = 0.60. Prototype L = R_0 / (\\pi f_c) = 600 / (\\pi * 4000) = 47.75 mH. Prototype C = 1 / (\\pi f_c R_0) = 1 / (\\pi * 4000 * 600) = 0.1326 \\mu F. m-Derived T-section values: Each series arm inductance = (m L) / 2 = (0.6 * 47.75m) / 2 = 14.32 mH. Shunt arm capacitance = m C = 0.6 * 0.1326 \\mu F = 0.07956 \\mu F. Shunt arm series inductance = [(1 - m^2) / (4 m)] L = [(1 - 0.36) / 2.4] * 47.75m = (0.64 / 2.4) * 47.75m = 12.73 mH."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive m-derived filter parameter m from infinite attenuation frequency f_infty",
          "Design m-derived half-sections for impedance matching (m=0.6)"
        ],
        "whiteboardPlan": "Left: m-Derived LPF T-Section Schematic | Center: f_infty Attenuation Peak Derivation | Right: Solved m-Derived Filter Problem",
        "misconceptions": "Selecting m outside the range 0 < m < 1.",
        "textbookRef": "Van Valkenburg Ch. 13, Hayt Ch. 16",
        "assessmentQuestion": "Calculate m for f_c = 3 kHz and f_infty = 5 kHz."
      }
    },
    {
      "id": "EE1031_L36",
      "lectureNum": 36,
      "unit": "Unit 6: Passive Filter Synthesis & Attenuators",
      "title": "Attenuators: T-type, \\pi-type, and Bridged-T Attenuator Calculations for Constant Impedance Matching",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Attenuators",
        "theory": "10-30 min: Derivation and mathematical formulation of Attenuators: T-type, \\pi-type, and Bridged-T Attenuator Calculations for Constant Impedance Matching",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Attenuators: T-type, pi-type, Bridged-T, L-type, attenuation factor N = V1/V2 = 10^(dB/20), characteristic impedance R_0.",
        "equations": [
          "N = 10^{\\frac{N_{dB}}{20}}",
          "R_1 = R_0 \\frac{N - 1}{N + 1} \\quad (\\text{T-type series arm})",
          "R_2 = R_0 \\frac{2 N}{N^2 - 1} \\quad (\\text{T-type shunt arm})"
        ],
        "derivation": "Derivation of symmetrical T-attenuator resistor formulas R1 and R2 for specified attenuation N dB and matching impedance R_0.",
        "solvedProblem": {
          "statement": "Design a symmetrical T-type attenuator to provide 20 dB attenuation with characteristic impedance R_0 = 600 ohms. Calculate series arm resistors R1 and shunt arm resistor R2.",
          "solution": "Attenuation ratio N = 10^(20/20) = 10^1 = 10. Series arm resistor R1 = R_0 * (N - 1) / (N + 1) = 600 * (10 - 1) / (10 + 1) = 600 * (9 / 11) = 490.9 ohms. Shunt arm resistor R2 = R_0 * (2 N) / (N^2 - 1) = 600 * (2 * 10) / (100 - 1) = 600 * (20 / 99) = 121.2 ohms."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive T-type and Pi-type attenuator design equations from N = 10^(dB/20)",
          "Design constant-impedance attenuator pads"
        ],
        "whiteboardPlan": "Left: Symmetrical T & Pi Attenuators | Center: Attenuation Factor N Calculus Proof | Right: Solved 20dB Pad Design Problem",
        "misconceptions": "Confusing attenuation ratio N = V1/V2 with power ratio N_P = P1/P2.",
        "textbookRef": "Van Valkenburg Ch. 13, Hayt Ch. 16",
        "assessmentQuestion": "Calculate N ratio for a 10 dB attenuator."
      }
    }
  ],
  "EE2011": [
    {
      "id": "EE2011_L01",
      "lectureNum": 1,
      "unit": "Unit 1: Measurement Systems & Error Analysis",
      "title": "Measurement Systems: Functional Units, Static Characteristics (Accuracy, Precision, Sensitivity, Resolution)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Measurement Systems",
        "theory": "10-30 min: Derivation and mathematical formulation of Measurement Systems: Functional Units, Static Characteristics (Accuracy, Precision, Sensitivity, Resolution)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Functional block diagram of measurement system, static characteristics: Accuracy, Precision, Sensitivity S = dy/dx, Resolution, Threshold, Linearity.",
        "equations": [
          "S = \\frac{\\Delta q_o}{\\Delta q_i}",
          "\\text{Accuracy Error} = \\frac{A_m - A_t}{A_t} \\times 100\\%",
          "\\text{Precision} = 1 - \\left|\\frac{x_n - \\bar{x}}{\\bar{x}}\\right|"
        ],
        "derivation": "Derivation of sensitivity S = dy/dx and calibration curve slope, proving precise measurements can still suffer from poor accuracy due to systematic bias.",
        "solvedProblem": {
          "statement": "A temperature sensor output voltage changes from 10 mV to 35 mV when temperature changes from 20 deg C to 70 deg C. Calculate sensor sensitivity S. If a reading reads 45 mV at 80 deg C, find true value and absolute error.",
          "solution": "Sensitivity S = Delta V / Delta T = (35 mV - 10 mV) / (70 C - 20 C) = 25 mV / 50 C = 0.5 mV/deg C. True voltage expected at 80 deg C = 10 mV + S * (80 - 20) = 10 + 0.5 * 60 = 40 mV. Measured voltage A_m = 45 mV. Absolute Error = A_m - A_t = 45 - 40 = +5 mV. Percentage Error = (5 / 40) * 100% = +12.5%."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Differentiate accuracy from precision",
          "Calculate measurement sensitivity and percentage calibration error"
        ],
        "whiteboardPlan": "Left: Functional Measurement System Block Diagram | Center: Calibration Curve & Sensitivity | Right: Solved Temperature Sensor Problem",
        "misconceptions": "Confusing high precision (repeatability) with high accuracy (closeness to true value).",
        "textbookRef": "Sawhney Ch. 1, Doebelin Ch. 2",
        "assessmentQuestion": "Calculate sensitivity S for Delta V = 5V and Delta P = 100 kPa."
      }
    },
    {
      "id": "EE2011_L02",
      "lectureNum": 2,
      "unit": "Unit 1: Measurement Systems & Error Analysis",
      "title": "Dynamic Characteristics: Zero-Order, First-Order, and Second-Order System Responses",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Dynamic Characteristics",
        "theory": "10-30 min: Derivation and mathematical formulation of Dynamic Characteristics: Zero-Order, First-Order, and Second-Order System Responses",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Dynamic response metrics: Speed of response, lag, fidelity, dynamic error. 0-order, 1-order (tau dy/dt + y = K x), 2-order systems.",
        "equations": [
          "H_1(s) = \\frac{K}{\\tau s + 1}",
          "H_2(s) = \\frac{\\omega_n^2}{s^2 + 2\\zeta \\omega_n s + \\omega_n^2}",
          "\\text{Dynamic Error} = e_d(t) = y(t) - x(t)"
        ],
        "derivation": "Derivation of first-order sensor step response y(t) = K X_0 (1 - e^{-t/tau}) and phase lag phi = -tan^-1(w tau) under sinusoidal excitation.",
        "solvedProblem": {
          "statement": "A bulb thermometer modeled as a first-order system with time constant tau = 5 seconds is suddenly immersed in a water bath at 100 deg C (initial temp 20 deg C). Calculate temperature reading at t = 5s, t = 10s, and time to reach 98% response.",
          "solution": "y(t) = 20 + (100 - 20)(1 - e^{-t/5}) = 20 + 80(1 - e^{-t/5}) deg C. At t = 5s (1 tau): y(5) = 20 + 80(1 - e^-1) = 20 + 80(0.6321) = 70.57 deg C. At t = 10s (2 tau): y(10) = 20 + 80(1 - e^-2) = 20 + 80(0.8647) = 89.17 deg C. For 98% response (98.4 deg C): 1 - e^{-t/5} = 0.98 => e^{-t/5} = 0.02 => t = 5 * ln(50) = 5 * 3.912 = 19.56 seconds (approx 4 tau)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Formulate first-order and second-order dynamic differential equations",
          "Calculate dynamic error and measurement lag"
        ],
        "whiteboardPlan": "Left: 1st and 2nd Order Dynamic Step Responses | Center: Differential Transfer Function Proof | Right: Solved Thermometer Lag Problem",
        "misconceptions": "Expecting instantaneous response from thermal or mechanical transducers without accounting for time constant tau.",
        "textbookRef": "Sawhney Ch. 2, Doebelin Ch. 3",
        "assessmentQuestion": "Calculate phase lag for first-order sensor with tau = 0.1s at w = 10 rad/s."
      }
    },
    {
      "id": "EE2011_L03",
      "lectureNum": 3,
      "unit": "Unit 1: Measurement Systems & Error Analysis",
      "title": "Classification of Measurement Errors: Gross, Systematic, and Random Errors",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Classification of Measurement Errors",
        "theory": "10-30 min: Derivation and mathematical formulation of Classification of Measurement Errors: Gross, Systematic, and Random Errors",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Error classification: Gross errors (human mistakes), Systematic errors (Instrumental, Environmental, Observational bias), Random errors (residual unexplainable noise).",
        "equations": [
          "e_{abs} = A_m - A_t",
          "e_r = \\frac{A_m - A_t}{A_t}",
          "\\text{Corrected Value} = A_m - C"
        ],
        "derivation": "Statistical methodology for eliminating systematic bias via calibration curves and minimizing random errors via repetitive sampling.",
        "solvedProblem": {
          "statement": "A voltmeter with range 0-150V has a guaranteed accuracy of +/- 1% of full scale. If the meter reads 75V when measuring a circuit voltage, calculate the absolute limiting error and percentage relative error.",
          "solution": "Full-scale value V_FS = 150 V. Absolute limiting error = +/- 1% of 150V = +/- 1.5 V. Measured reading A_m = 75 V. Relative limiting error at 75V = (+/- 1.5 / 75) * 100% = +/- 2.0%. (Notice relative percentage error doubles at half-scale reading!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Classify gross, systematic, and random error sources",
          "Calculate relative error at partial scale readings"
        ],
        "whiteboardPlan": "Left: Error Taxonomy Tree | Center: Calibration & Bias Reduction Derivation | Right: Solved Voltmeter Scale Error Problem",
        "misconceptions": "Assuming guaranteed full-scale percentage accuracy applies directly as a constant percentage to low-scale readings.",
        "textbookRef": "Sawhney Ch. 3, Kalsi Ch. 1",
        "assessmentQuestion": "Calculate relative error for 0-100V meter (+/-1% FS) reading 20V."
      }
    },
    {
      "id": "EE2011_L04",
      "lectureNum": 4,
      "unit": "Unit 1: Measurement Systems & Error Analysis",
      "title": "Statistical Analysis of Random Errors: Mean, Standard Deviation, Variance, Gaussian Distribution",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Statistical Analysis of Random Errors",
        "theory": "10-30 min: Derivation and mathematical formulation of Statistical Analysis of Random Errors: Mean, Standard Deviation, Variance, Gaussian Distribution",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Statistical metrics: Arithmetic mean, deviation d_i = x_i - x_bar, average deviation, standard deviation sigma, variance sigma^2, Gaussian normal distribution curve.",
        "equations": [
          "\\bar{x} = \\frac{1}{n} \\sum_{i=1}^n x_i",
          "d_i = x_i - \\bar{x}",
          "\\sigma = \\sqrt{\\frac{1}{n-1} \\sum_{i=1}^n (x_i - \\bar{x})^2}",
          "P(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-\\frac{(x - \\bar{x})^2}{2\\sigma^2}}"
        ],
        "derivation": "Derivation of standard deviation formula for finite sample size n-1 (Bessel's correction for unbiased sample variance estimation).",
        "solvedProblem": {
          "statement": "A series of 5 resistance measurements yields: 101.2, 101.7, 101.3, 101.0, and 101.3 ohms. Calculate arithmetic mean, average deviation, standard deviation sigma, and variance.",
          "solution": "Mean x_bar = (101.2 + 101.7 + 101.3 + 101.0 + 101.3) / 5 = 506.5 / 5 = 101.30 ohms. Deviations d_i: [-0.10, +0.40, 0.00, -0.30, 0.00]. Sum of |d_i| = 0.80 => Average Deviation = 0.80 / 5 = 0.16 ohms. Sum of d_i^2 = (-0.1)^2 + (0.4)^2 + (0)^2 + (-0.3)^2 + (0)^2 = 0.01 + 0.16 + 0.0 + 0.09 + 0.0 = 0.26. Sample variance s^2 = 0.26 / (5 - 1) = 0.26 / 4 = 0.065 ohm^2. Standard deviation s = \\sqrt{0.065} = 0.255 ohms."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Compute mean, standard deviation, and variance for experimental data",
          "Apply Gaussian normal distribution confidence limits (68.3%, 95.4%, 99.7%)"
        ],
        "whiteboardPlan": "Left: Gaussian Normal Distribution Curve | Center: Bessel's Correction Derivation | Right: Solved Resistance Data Statistics",
        "misconceptions": "Using n instead of n-1 in denominator when calculating sample standard deviation for small sample sizes.",
        "textbookRef": "Sawhney Ch. 3, Doebelin Ch. 3",
        "assessmentQuestion": "Calculate mean and standard deviation for 4 readings: 10V, 12V, 11V, 13V."
      }
    },
    {
      "id": "EE2011_L05",
      "lectureNum": 5,
      "unit": "Unit 1: Measurement Systems & Error Analysis",
      "title": "Limiting Errors (Guarantee Errors) & Relative Limiting Error Calculations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Limiting Errors (Guarantee Errors) & Relative Limiting Error Calculations",
        "theory": "10-30 min: Derivation and mathematical formulation of Limiting Errors (Guarantee Errors) & Relative Limiting Error Calculations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Guarantee / Limiting errors A_t = A_m (1 +/- e_r), combination of limiting errors in addition, subtraction, multiplication, and division.",
        "equations": [
          "e_{r,\\text{sum}} = \\pm \\left( \\frac{A_1}{A_{total}} e_{r1} + \\frac{A_2}{A_{total}} e_{r2} \\right)",
          "e_{r,\\text{prod}} = \\pm (e_{r1} + e_{r2} + \\dots)",
          "e_{r,X^n} = \\pm n e_{rX}"
        ],
        "derivation": "Derivation of worst-case bound propagation formulas for product X = A^a B^b / C^c showing fractional limiting errors add linearly.",
        "solvedProblem": {
          "statement": "Resistor R1 = 100 ohms +/- 5% and R2 = 200 ohms +/- 10% are connected in series. Calculate equivalent resistance R_eq and relative limiting error percentage of R_eq. Repeat for parallel connection.",
          "solution": "Series: R_eq = R1 + R2 = 100 + 200 = 300 ohms. Absolute error Delta R1 = 5% of 100 = 5 ohms. Delta R2 = 10% of 200 = 20 ohms. Total absolute error Delta R_eq = 5 + 20 = 25 ohms. Relative limiting error e_{r,series} = (25 / 300) * 100% = +/- 8.33%. Parallel: R_eq = (100 * 200) / (100 + 200) = 66.67 ohms. Using e_r formula: e_{r,parallel} = +/- (5% + 10%) = +/- 15% worst-case bound."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Calculate limiting error propagation for series, parallel, and product combinations",
          "Determine worst-case error bounds for composite measurement circuits"
        ],
        "whiteboardPlan": "Left: Error Bound Rectangles | Center: Linear Partial Derivative Derivations | Right: Solved Series/Parallel Error Problem",
        "misconceptions": "Adding percentage errors directly for series addition without weighting by individual resistor values.",
        "textbookRef": "Sawhney Ch. 3, Kalsi Ch. 1",
        "assessmentQuestion": "Calculate relative error for P = I^2 R if e_{rI} = 2% and e_{rR} = 3%."
      }
    },
    {
      "id": "EE2011_L06",
      "lectureNum": 6,
      "unit": "Unit 1: Measurement Systems & Error Analysis",
      "title": "Uncertainty Propagation Analysis: Worst-Case Limiting Error Method & Kline-McClintock RSS Method",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Uncertainty Propagation Analysis",
        "theory": "10-30 min: Derivation and mathematical formulation of Uncertainty Propagation Analysis: Worst-Case Limiting Error Method & Kline-McClintock RSS Method",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Uncertainty propagation analysis, Kline-McClintock Root-Sum-Square (RSS) method w_R = sqrt( sum ( (del R / del x_i) w_i )^2 ), comparison with worst-case method.",
        "equations": [
          "w_R = \\sqrt{ \\sum_{i=1}^n \\left( \\frac{\\partial R}{\\partial x_i} w_i \\right)^2 }",
          "\\frac{w_R}{R} = \\sqrt{ \\left(a \\frac{w_x}{x}\\right)^2 + \\left(b \\frac{w_y}{y}\\right)^2 }"
        ],
        "derivation": "Derivation of Kline and McClintock RSS formula from Taylor series expansion under assumption of independent normally distributed variables at 95% confidence level.",
        "solvedProblem": {
          "statement": "Electric power dissipated in a resistor is calculated using P = V^2 / R. Measured voltage V = 100V +/- 2V (2%) and resistance R = 10 ohms +/- 0.2 ohm (2%). Calculate total power P, worst-case limiting error, and RSS uncertainty w_P.",
          "solution": "Power P = 100^2 / 10 = 10,000 / 10 = 1000 W. Partial derivatives: del P / del V = 2 V / R = 2(100) / 10 = 20 W/V. del P / del R = -V^2 / R^2 = -10000 / 100 = -100 W/ohm. Worst-Case Error: Delta P_{max} = |20 * 2| + |-100 * 0.2| = 40 + 20 = 60 W (+/- 6.0%). RSS Method: w_P = \\sqrt{ (20 * 2)^2 + (-100 * 0.2)^2 } = \\sqrt{ 40^2 + (-20)^2 } = \\sqrt{ 1600 + 400 } = \\sqrt{ 2000 } = 44.72 W (+/- 4.47%)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Apply Kline-McClintock RSS uncertainty propagation equation",
          "Compare realistic RSS bounds vs overly conservative worst-case bounds"
        ],
        "whiteboardPlan": "Left: RSS Ellipsoid vs Worst-Case Box | Center: Kline-McClintock Calculus Derivation | Right: Solved Power Uncertainty Problem",
        "misconceptions": "Using worst-case linear addition when independent statistical random errors follow RSS combination.",
        "textbookRef": "Sawhney Ch. 3, Doebelin Ch. 3",
        "assessmentQuestion": "Calculate RSS percentage error for Z = A / B if e_A = 3% and e_B = 4%."
      }
    },
    {
      "id": "EE2011_L07",
      "lectureNum": 7,
      "unit": "Unit 2: Electromechanical Measuring Instruments",
      "title": "Operating Principles of Analog Meters: Deflecting, Controlling (Spring/Gravity), and Damping Torques",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Operating Principles of Analog Meters",
        "theory": "10-30 min: Derivation and mathematical formulation of Operating Principles of Analog Meters: Deflecting, Controlling (Spring/Gravity), and Damping Torques",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Three essential torques in analog meters: Deflecting torque T_d, Controlling torque T_c (Phosphor-bronze spiral spring T_c = K theta or Gravity control T_c = K sin theta), Damping torque T_D (Air friction, Eddy current, Fluid friction).",
        "equations": [
          "T_d = f(I, V)",
          "T_c = K \\theta \\quad (\\text{Spring Control})",
          "T_c = W d \\sin\\theta \\quad (\\text{Gravity Control})"
        ],
        "derivation": "Derivation of linear scale relationship theta proportional to I for spring control vs non-linear scale theta = sin^-1(K' I) for gravity control.",
        "solvedProblem": {
          "statement": "A spring-controlled instrument has controlling torque K = 0.2 \\mu N-m/degree. If deflecting torque T_d = 10 \\mu N-m for current I = 5A, calculate deflection angle theta and current required for 60 degree deflection.",
          "solution": "At equilibrium: T_d = T_c => T_d = K * theta => 10 \\mu N-m = 0.2 \\mu N-m/deg * theta => theta = 10 / 0.2 = 50 degrees. Since T_d is proportional to I for linear meter: K_d * I = K * theta => K_d = 10 / 5 = 2 \\mu N-m/A. For theta = 60 deg: T_d = 0.2 * 60 = 12 \\mu N-m => Required current I = 12 / 2 = 6.0 A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain 3 mandatory torques (Deflecting, Controlling, Damping)",
          "Derive linear vs non-linear scale equations for Spring vs Gravity control"
        ],
        "whiteboardPlan": "Left: Meter Torque Components & Phosphor-Bronze Spring | Center: Scale Linearity Derivation | Right: Solved Spring Torque Problem",
        "misconceptions": "Omitting damping torque leading to continuous pointer oscillation around equilibrium position.",
        "textbookRef": "Sawhney Ch. 6, Kalsi Ch. 2",
        "assessmentQuestion": "Calculate controlling torque for theta = 45 deg if K = 0.5 uN-m/deg."
      }
    },
    {
      "id": "EE2011_L08",
      "lectureNum": 8,
      "unit": "Unit 2: Electromechanical Measuring Instruments",
      "title": "Permanent Magnet Moving Coil (PMMC) Instrument: Torque Derivation (T_d = N B I A) & Scale Characteristics",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Permanent Magnet Moving Coil (PMMC) Instrument",
        "theory": "10-30 min: Derivation and mathematical formulation of Permanent Magnet Moving Coil (PMMC) Instrument: Torque Derivation (T_d = N B I A) & Scale Characteristics",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "PMMC principle, construction (Alnico magnet, iron core, coil), torque equation T_d = N B I L W = N B I A, uniform linear scale, DC measurement only.",
        "equations": [
          "T_d = N B I A",
          "T_c = K \\theta",
          "\\theta = \\left( \\frac{N B A}{K} \\right) I"
        ],
        "derivation": "Derivation of PMMC deflecting torque T_d = N B I A using Lorentz force law F = N B I L and proof of perfectly linear scale.",
        "solvedProblem": {
          "statement": "A PMMC instrument has coil dimensions 20 mm x 15 mm wound with 100 turns. Magnetic flux density in air gap B = 0.2 Wb/m^2 (Tesla). Control spring constant K = 1.2 \\times 10^{-6} N-m/rad. Calculate deflecting torque for I = 10 mA and deflection angle in degrees.",
          "solution": "Coil Area A = 20\\times 10^{-3} m * 15\\times 10^{-3} m = 3.0\\times 10^{-4} m^2. Deflecting torque T_d = N * B * I * A = 100 * 0.2 * (10\\times 10^{-3}) * (3.0\\times 10^{-4}) = 6.0\\times 10^{-5} N-m. At equilibrium: T_c = T_d => K * theta = 6.0\\times 10^{-5} => theta = (6.0\\times 10^{-5}) / (1.2\\times 10^{-6}) = 50 radians = 50 * (180 / \\pi) = 2864.8 deg ... correction: K = 1.2\\times 10^{-6} N-m/deg => theta = 6.0\\times 10^{-5} / 1.2\\times 10^{-6} = 50 degrees."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive PMMC torque equation T_d = N B I A",
          "Explain why PMMC measures only DC average values"
        ],
        "whiteboardPlan": "Left: PMMC Construction & Magnetic Radial Field | Center: Lorentz Force Torque Integration | Right: Solved PMMC Deflection Calculation",
        "misconceptions": "Attempting to use PMMC directly for AC measurement without rectifiers (pointer reads zero due to inertia averaging).",
        "textbookRef": "Sawhney Ch. 6, Kalsi Ch. 2",
        "assessmentQuestion": "Calculate T_d for N=50, B=0.1T, I=5mA, A=4 cm^2."
      }
    },
    {
      "id": "EE2011_L09",
      "lectureNum": 9,
      "unit": "Unit 2: Electromechanical Measuring Instruments",
      "title": "Ammeter Shunts & Voltmeter Multipliers: Swamping Resistance & Temperature Compensation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Ammeter Shunts & Voltmeter Multipliers",
        "theory": "10-30 min: Derivation and mathematical formulation of Ammeter Shunts & Voltmeter Multipliers: Swamping Resistance & Temperature Compensation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Range extension: Ammeter shunt resistor R_sh = R_m / (m - 1), Voltmeter multiplier R_se = R_m (m - 1), swamping resistor (Manganin) temperature compensation.",
        "equations": [
          "R_{sh} = \\frac{R_m}{m - 1}, \\quad m = \\frac{I}{I_m}",
          "R_{se} = R_m (m - 1), \\quad m = \\frac{V}{V_m}"
        ],
        "derivation": "Derivation of ammeter shunt R_sh and voltmeter multiplier R_se formulas and swamping resistance temperature drift stabilization.",
        "solvedProblem": {
          "statement": "A PMMC meter movement has internal resistance R_m = 100 ohms and full-scale deflection current I_m = 1 mA. Calculate shunt resistor R_sh to convert it to a 0-10A ammeter, and multiplier resistor R_se to convert it to a 0-250V voltmeter.",
          "solution": "Ammeter Range Extension: Multiplying factor m = I / I_m = 10 A / 0.001 A = 10,000. Shunt Resistance R_sh = R_m / (m - 1) = 100 / (10000 - 1) = 100 / 9999 = 0.010001 ohms (10 m\\Omega). Voltmeter Range Extension: Full-scale voltage V_m = I_m * R_m = 1 mA * 100 = 0.1 V. Multiplying factor m_v = V / V_m = 250 V / 0.1 V = 2500. Multiplier Resistance R_se = R_m * (m_v - 1) = 100 * (2500 - 1) = 100 * 2499 = 249,900 ohms = 249.9 k\\Omega."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Design ammeter shunts and voltmeter multiplier resistors",
          "Explain swamping resistor role in temperature compensation"
        ],
        "whiteboardPlan": "Left: Shunt & Multiplier Circuit Diagrams | Center: Current/Voltage Divider Derivations | Right: Solved Range Extension Problem",
        "misconceptions": "Connecting high multiplier resistor in parallel or low shunt resistor in series with meter movement.",
        "textbookRef": "Sawhney Ch. 6, Kalsi Ch. 2",
        "assessmentQuestion": "Calculate R_sh to extend 1mA meter (R_m=50 ohms) to 1A."
      }
    },
    {
      "id": "EE2011_L10",
      "lectureNum": 10,
      "unit": "Unit 2: Electromechanical Measuring Instruments",
      "title": "Moving Iron (MI) Instruments: Attraction & Repulsion Types, Torque Derivation (T_d = \\frac{1}{2}I^2 \\frac{dL}{d\\theta})",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Moving Iron (MI) Instruments",
        "theory": "10-30 min: Derivation and mathematical formulation of Moving Iron (MI) Instruments: Attraction & Repulsion Types, Torque Derivation (T_d = \\frac{1}{2}I^2 \\frac{dL}{d\\theta})",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Moving Iron (MI) meters (Attraction vs Repulsion type), torque equation T_d = 1/2 I^2 dL/dtheta, non-uniform square-law scale, RMS measurement for AC/DC.",
        "equations": [
          "T_d = \\frac{1}{2} I^2 \\frac{d L}{d \\theta}",
          "\\theta = \\frac{1}{2 K} I^2 \\frac{d L}{d \\theta}"
        ],
        "derivation": "Derivation of MI torque equation T_d = 1/2 I^2 dL/dtheta from magnetic field energy storage W = 1/2 L I^2 and proof that MI meters read true RMS value for any waveform.",
        "solvedProblem": {
          "statement": "A moving iron instrument has control spring constant K = 10 \\times 10^{-6} N-m/rad. The inductance varies with deflection angle as L = (10 + 5 \\theta - \\theta^2) \\mu H, where \\theta is in radians. Calculate deflection angle \\theta for current I = 5A.",
          "solution": "dL/d\\theta = d/d\\theta [10 + 5\\theta - \\theta^2] = (5 - 2\\theta) \\mu H/rad = (5 - 2\\theta) \\times 10^{-6} H/rad. Equilibrium: T_d = T_c => 0.5 * I^2 * (dL/d\\theta) = K * \\theta => 0.5 * (5^2) * (5 - 2\\theta) \\times 10^{-6} = 10\\times 10^{-6} * \\theta => 12.5 (5 - 2\\theta) = 10 \\theta => 62.5 - 25 \\theta = 10 \\theta => 35 \\theta = 62.5 => \\theta = 62.5 / 35 = 1.7857 radians = 102.3 degrees."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive MI torque equation T_d = 1/2 I^2 dL/dtheta from field energy",
          "Explain why MI instruments read true RMS values"
        ],
        "whiteboardPlan": "Left: Attraction & Repulsion MI Meter Cross-Sections | Center: Energy Derivative Torque Proof | Right: Solved Inductance Derivative Problem",
        "misconceptions": "Expecting a linear scale from moving iron instruments (scale is non-linear square-law theta proportional to I^2).",
        "textbookRef": "Sawhney Ch. 7, Kalsi Ch. 3",
        "assessmentQuestion": "Calculate T_d for I = 2A and dL/dtheta = 4 uH/rad."
      }
    },
    {
      "id": "EE2011_L11",
      "lectureNum": 11,
      "unit": "Unit 2: Electromechanical Measuring Instruments",
      "title": "Electrodynamometer Type Instruments: Principle, Torque Derivation & Use as Wattmeter",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Electrodynamometer Type Instruments",
        "theory": "10-30 min: Derivation and mathematical formulation of Electrodynamometer Type Instruments: Principle, Torque Derivation & Use as Wattmeter",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Electrodynamometer principle (fixed coils + moving coil), torque T_d = I_1 I_2 dM/dtheta, AC/DC transfer instrument, use as wattmeter.",
        "equations": [
          "T_d = I_1 I_2 \\frac{d M}{d \\theta}",
          "T_d = I_{fixed} I_{moving} \\cos\\phi \\frac{d M}{d \\theta}",
          "P_{avg} = V I \\cos\\phi"
        ],
        "derivation": "Derivation of electrodynamometer wattmeter torque T_d = I_1 I_2 dM/dtheta proving deflecting torque is directly proportional to active power P = VI cos(phi).",
        "solvedProblem": {
          "statement": "An electrodynamometer wattmeter has fixed current coil carrying 5A and moving pressure coil connected across 230V through series resistor (total R_p = 4600 ohms). If mutual inductance changes at rate dM/dtheta = 50 \\mu H/rad, calculate deflecting torque for unity power factor.",
          "solution": "Pressure coil current I_p = V / R_p = 230 / 4600 = 0.05 A. Fixed coil current I_c = 5 A. Deflecting torque T_d = I_c * I_p * (dM/dtheta) = 5 * 0.05 * (50\\times 10^{-6}) = 0.25 * 50\\times 10^{-6} = 12.5 \\times 10^{-6} N-m = 12.5 \\mu N-m."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive electrodynamometer torque T_d = I1 I2 dM/dtheta",
          "Explain use as transfer instrument between AC and DC standards"
        ],
        "whiteboardPlan": "Left: Electrodynamometer Coil Arrangement | Center: Mutual Inductance Derivative Proof | Right: Solved Dynamometer Wattmeter Problem",
        "misconceptions": "Confusing fixed current coils (low resistance, series) with moving pressure coil (high resistance, parallel).",
        "textbookRef": "Sawhney Ch. 8, Kalsi Ch. 4",
        "assessmentQuestion": "Calculate T_d for I1 = 2A, I2 = 0.1A, dM/dtheta = 100 uH/rad."
      }
    },
    {
      "id": "EE2011_L12",
      "lectureNum": 12,
      "unit": "Unit 2: Electromechanical Measuring Instruments",
      "title": "Electrostatic Voltmeter & Induction Type Instruments Principles",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Electrostatic Voltmeter & Induction Type Instruments Principles",
        "theory": "10-30 min: Derivation and mathematical formulation of Electrostatic Voltmeter & Induction Type Instruments Principles",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Electrostatic voltmeter (capacitance change T_d = 1/2 V^2 dC/dtheta, high voltage AC/DC measurement, infinite input resistance), Induction type meters.",
        "equations": [
          "T_d = \\frac{1}{2} V^2 \\frac{d C}{d \\theta}",
          "\\theta = \\frac{1}{2 K} V^2 \\frac{d C}{d \\theta}"
        ],
        "derivation": "Derivation of electrostatic voltmeter torque T_d = 1/2 V^2 dC/dtheta from electrostatic field energy storage W = 1/2 C V^2.",
        "solvedProblem": {
          "statement": "An electrostatic voltmeter has controlling spring constant K = 2 \\times 10^{-6} N-m/rad. The capacitance varies with deflection angle as C = (10 + 2 \\theta) pF. Calculate deflection angle \\theta for applied voltage V = 2000 V (2 kV).",
          "solution": "dC/d\\theta = 2 pF/rad = 2 \\times 10^{-12} F/rad. Equilibrium: T_d = T_c => 0.5 * V^2 * (dC/d\\theta) = K * \\theta => 0.5 * (2000^2) * (2\\times 10^{-12}) = 2\\times 10^{-6} * \\theta => 0.5 * (4\\times 10^6) * (2\\times 10^{-12}) = 2\\times 10^{-6} \\theta => 4.0\\times 10^{-6} = 2\\times 10^{-6} \\theta => \\theta = 4.0 / 2.0 = 2.0 radians = 114.6 degrees."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive electrostatic voltmeter torque T_d = 1/2 V^2 dC/dtheta",
          "Explain advantages for high voltage measurement without loading"
        ],
        "whiteboardPlan": "Left: Electrostatic Voltmeter Vanes | Center: Capacitive Energy Derivative Proof | Right: Solved Electrostatic Voltmeter Problem",
        "misconceptions": "Attempting to measure current using electrostatic meters (electrostatic meters measure VOLTAGE only).",
        "textbookRef": "Sawhney Ch. 9, Kalsi Ch. 3",
        "assessmentQuestion": "Calculate T_d for V = 1000V and dC/dtheta = 5 pF/rad."
      }
    },
    {
      "id": "EE2011_L13",
      "lectureNum": 13,
      "unit": "Unit 3: Measurement of Power, Energy & Power Factor",
      "title": "Electrodynamometer Wattmeter: Construction, Operation, and Errors due to Pressure Coil Inductance",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Electrodynamometer Wattmeter",
        "theory": "10-30 min: Derivation and mathematical formulation of Electrodynamometer Wattmeter: Construction, Operation, and Errors due to Pressure Coil Inductance",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Wattmeter construction, pressure coil inductance error tan(beta) = w L_p / R_p, correction factor = cos(phi) / (cos(beta) cos(phi - beta)), low power factor (LPF) wattmeter design.",
        "equations": [
          "\\text{Correction Factor} = \\frac{\\cos\\phi}{\\cos\\beta \\cos(\\phi - \\beta)}",
          "\\tan\\beta = \\frac{\\omega L_p}{R_p}",
          "\\text{Actual Power} = \\text{Correction Factor} \\times \\text{Indicated Power}"
        ],
        "derivation": "Derivation of wattmeter pressure coil inductance error showing wattmeter over-reads on lagging power factor loads.",
        "solvedProblem": {
          "statement": "A wattmeter reads 400W when measuring power in a 230V, 50Hz single-phase circuit at pf = 0.4 lagging. Pressure coil resistance R_p = 2300 ohms, L_p = 10 mH. Calculate pressure coil phase angle beta, correction factor, and true power.",
          "solution": "\\omega = 2\\pi(50) = 314.16. X_{Lp} = 314.16 * 0.01 = 3.1416 ohms. \\tan\\beta = 3.1416 / 2300 = 0.001366 => \\beta = 0.0783^\\circ. \\cos\\beta = 1.000. Load pf = 0.4 lagging => \\phi = \\cos^{-1}(0.4) = 66.42^\\circ. \\phi - \\beta = 66.42 - 0.0783 = 66.34^\\circ. \\cos(66.34^\\circ) = 0.4013. Correction Factor = 0.400 / (1.000 * 0.4013) = 0.9967. True Power = 0.9967 * 400 W = 398.7 W."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive wattmeter pressure coil inductance correction factor",
          "Explain why LPF wattmeters require compensating coils and small pressure coil inductance"
        ],
        "whiteboardPlan": "Left: Wattmeter Internal Connections | Center: Pressure Coil Inductance Phasor Proof | Right: Solved Wattmeter Error Problem",
        "misconceptions": "Neglecting pressure coil inductance error when measuring low power factor (LPF < 0.2) loads.",
        "textbookRef": "Sawhney Ch. 8, Kalsi Ch. 4",
        "assessmentQuestion": "Calculate tan(beta) for L_p = 20mH, R_p = 4000 ohms at 50Hz."
      }
    },
    {
      "id": "EE2011_L14",
      "lectureNum": 14,
      "unit": "Unit 3: Measurement of Power, Energy & Power Factor",
      "title": "Power Measurement in 3-Phase Circuits: 3-Wattmeter and 2-Wattmeter Methods Analysis",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Power Measurement in 3-Phase Circuits",
        "theory": "10-30 min: Derivation and mathematical formulation of Power Measurement in 3-Phase Circuits: 3-Wattmeter and 2-Wattmeter Methods Analysis",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "3-phase active power measurement: 3-wattmeter method for 4-wire star, 2-wattmeter method for 3-wire systems, Blondel's theorem.",
        "equations": [
          "P_{total} = W_1 + W_2 + W_3 \\quad (\\text{3-Wattmeter})",
          "P_{total} = W_1 + W_2 \\quad (\\text{2-Wattmeter})"
        ],
        "derivation": "Proof of Blondel's theorem showing power in an N-wire system can be measured using N-1 wattmeter elements.",
        "solvedProblem": {
          "statement": "Two wattmeters connected to measure power in a 3-phase 400V 3-wire system read W1 = 12 kW and W2 = 4 kW. Calculate total active power, power factor angle \\phi, and power factor.",
          "solution": "P_total = W1 + W2 = 12 + 4 = 16 kW. \\tan\\phi = \\sqrt{3} (W1 - W2) / (W1 + W2) = 1.732 * (12 - 4) / 16 = 1.732 * 8 / 16 = 0.866. \\phi = \\tan^{-1}(0.866) = 40.89^\\circ. Power factor = \\cos(40.89^\\circ) = 0.756 lagging."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "State and apply Blondel's theorem for N-wire systems",
          "Calculate 3-phase power and power factor from 2-wattmeter readings"
        ],
        "whiteboardPlan": "Left: 2-Wattmeter & 3-Wattmeter Connections | Center: Blondel's Theorem Proof | Right: Solved 3-Phase Power Calculation",
        "misconceptions": "Applying 2-wattmeter method to a 4-wire system with significant neutral current.",
        "textbookRef": "Sawhney Ch. 8, Kalsi Ch. 4",
        "assessmentQuestion": "Calculate total power if W1 = 8kW and W2 = 2kW."
      }
    },
    {
      "id": "EE2011_L15",
      "lectureNum": 15,
      "unit": "Unit 3: Measurement of Power, Energy & Power Factor",
      "title": "Measurement of Reactive Power in 3-Phase Systems using Single Wattmeter & Transformed Connections",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Measurement of Reactive Power in 3-Phase Systems using Single Wattmeter & Transformed Connections",
        "theory": "10-30 min: Derivation and mathematical formulation of Measurement of Reactive Power in 3-Phase Systems using Single Wattmeter & Transformed Connections",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Reactive power measurement: Single wattmeter with current coil in R-phase and pressure coil across Y-B phases (W = V_L I_L sin(phi)), total Q = sqrt(3) W.",
        "equations": [
          "W_{reactive} = V_L I_L \\sin\\phi",
          "Q_{total} = \\sqrt{3} W_{reactive}"
        ],
        "derivation": "Phasor proof showing single wattmeter connected with pressure coil across line voltage V_YB measures active power proportional to V_L I_L sin(phi).",
        "solvedProblem": {
          "statement": "A single wattmeter connected to measure reactive power in a balanced 3-phase 415V system reads W = 2.5 kW. Calculate total 3-phase reactive power Q_total and load reactive current I_q if line current I_L = 10A.",
          "solution": "Total reactive power Q_total = \\sqrt{3} * W = 1.732 * 2.5 kW = 4.33 kVAR. W = V_L I_L \\sin\\phi => \\sin\\phi = W / (V_L I_L) = 2500 / (415 * 10) = 2500 / 4150 = 0.6024. Reactive current component I_q = I_L \\sin\\phi = 10 * 0.6024 = 6.024 A."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain single wattmeter reactive power connection diagram",
          "Derive Q_total = sqrt(3) W_reactive formula"
        ],
        "whiteboardPlan": "Left: Reactive Power Single Wattmeter Connection | Center: V_YB Phasor Quadrature Proof | Right: Solved Reactive Power Problem",
        "misconceptions": "Confusing active power reading (W1+W2) with reactive power reading (sqrt(3) W_single).",
        "textbookRef": "Sawhney Ch. 8, Kalsi Ch. 4",
        "assessmentQuestion": "Calculate total reactive power for W_single = 3 kW."
      }
    },
    {
      "id": "EE2011_L16",
      "lectureNum": 16,
      "unit": "Unit 3: Measurement of Power, Energy & Power Factor",
      "title": "Single-Phase Induction Energy Meter: Construction, Working Principle & Driving/Braking Torques",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Single-Phase Induction Energy Meter",
        "theory": "10-30 min: Derivation and mathematical formulation of Single-Phase Induction Energy Meter: Construction, Working Principle & Driving/Braking Torques",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Induction energy meter construction (shunt magnet, series magnet, aluminum disc, permanent magnet brake), driving torque T_d proportional to power, braking torque T_b proportional to speed N.",
        "equations": [
          "T_d \\propto V I \\cos\\phi",
          "T_b = K_b N",
          "N \\propto P \\implies \\text{Revolutions} \\propto \\int P dt = \\text{Energy}"
        ],
        "derivation": "Derivation of eddy current driving torque T_d = K f \\Phi_{sh} \\Phi_{se} \\sin\\beta proving disc speed N is directly proportional to active power P.",
        "solvedProblem": {
          "statement": "An energy meter constant is 1200 revolutions per kWh. When connected to a 230V, 10A load at 0.8 power factor, it makes 115 revolutions in 3 minutes. Calculate meter percentage error.",
          "solution": "Power P = V I \\cos\\phi = 230 * 10 * 0.8 = 1840 W = 1.84 kW. True energy consumed in 3 minutes (0.05 hours) = 1.84 kW * 0.05 h = 0.092 kWh. Expected revolutions = 0.092 kWh * 1200 rev/kWh = 110.4 revolutions. Actual measured revolutions = 115 rev. Percentage Error = [(115 - 110.4) / 110.4] * 100% = (4.6 / 110.4) * 100% = +4.17% (fast meter!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive driving torque and speed equations for induction energy meter",
          "Calculate meter constant (rev/kWh) and calibration percentage error"
        ],
        "whiteboardPlan": "Left: Induction Energy Meter Cross-Section | Center: Eddy Current Torque Integration | Right: Solved Meter Calibration Problem",
        "misconceptions": "Confusing meter constant units (rev/kWh) with energy (kWh/rev).",
        "textbookRef": "Sawhney Ch. 9, Kalsi Ch. 5",
        "assessmentQuestion": "Calculate expected revs for 0.1 kWh if meter constant is 1500 rev/kWh."
      }
    },
    {
      "id": "EE2011_L17",
      "lectureNum": 17,
      "unit": "Unit 3: Measurement of Power, Energy & Power Factor",
      "title": "Energy Meter Errors: Friction, Creep, Overload, Temperature Compensation, and Calibration",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Energy Meter Errors",
        "theory": "10-30 min: Derivation and mathematical formulation of Energy Meter Errors: Friction, Creep, Overload, Temperature Compensation, and Calibration",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Energy meter operational errors: Friction error (compensated via shading loop), Creep error (disc continuous rotation at no-load, anti-creep holes), Overload, Temperature, Calibration via phantom loading.",
        "equations": [
          "\\text{Phantom Power} = V I_{small} + I V_{small} \\ll V I",
          "\\text{Creep Prevention: Two holes drilled on opposite sides of disc}"
        ],
        "derivation": "Analysis of phantom loading test method for energy meters allowing full load current calibration at low voltage, saving 90%+ energy during calibration testing.",
        "solvedProblem": {
          "statement": "A 230V, 5A energy meter is tested using phantom loading. The pressure coil is energized from 230V mains (drawing 10 mA), while current coil is supplied from 6V DC source providing 5A. Calculate total power consumed during calibration vs direct testing.",
          "solution": "Direct full load testing power = 230V * 5A = 1150 W. Phantom loading power: Pressure coil = 230V * 0.01A = 2.3 W; Current coil = 6V * 5A = 30 W. Total phantom testing power = 2.3 + 30 = 32.3 W. Power saved = 1150 - 32.3 = 1117.7 W (97.2% power saving during calibration!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain causes and anti-creep hole remedies for energy meter creep",
          "Perform phantom loading calculations for meter calibration"
        ],
        "whiteboardPlan": "Left: Energy Meter Disc Anti-Creep Holes & Shading Loop | Center: Phantom Loading Schematic | Right: Solved Phantom Loading Calculation",
        "misconceptions": "Testing high capacity energy meters under direct loading (wastes massive energy compared to phantom loading).",
        "textbookRef": "Sawhney Ch. 9, Kalsi Ch. 5",
        "assessmentQuestion": "Why are anti-creep holes drilled in energy meter discs?"
      }
    },
    {
      "id": "EE2011_L18",
      "lectureNum": 18,
      "unit": "Unit 3: Measurement of Power, Energy & Power Factor",
      "title": "Single-Phase and 3-Phase Power Factor Meters (Moving Iron & Electrodynamometer Types)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Single-Phase and 3-Phase Power Factor Meters (Moving Iron & Electrodynamometer Types)",
        "theory": "10-30 min: Derivation and mathematical formulation of Single-Phase and 3-Phase Power Factor Meters (Moving Iron & Electrodynamometer Types)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Power factor meters: Electrodynamometer type (two crossed moving coils at 90 deg), Moving Iron Nalder-Lipman type, direct reading scale.",
        "equations": [
          "\\theta = \\phi = \\cos^{-1}(\\text{pf})",
          "T_{d1} = K I V \\cos\\phi \\sin\\theta, \\quad T_{d2} = K I V \\sin\\phi \\cos\\theta"
        ],
        "derivation": "Derivation showing crossed moving coil deflecting torques balance at equilibrium angle theta = phi, making pointer deflection equal to power factor angle phi directly.",
        "solvedProblem": {
          "statement": "An electrodynamometer power factor meter has crossed moving coils at 90 degrees. When connected to a circuit, Coil 1 carries current proportional to V cos(wt) and Coil 2 carries current proportional to V sin(wt). Prove deflection angle theta equals load phase angle phi.",
          "solution": "Torque on Coil 1: T1 = K I V \\cos\\phi \\sin\\theta. Torque on Coil 2: T2 = K I V \\sin\\phi \\cos\\theta. At equilibrium T1 = T2 => \\cos\\phi \\sin\\theta = \\sin\\phi \\cos\\theta => \\tan\\theta = \\tan\\phi => \\theta = \\phi. Pointer directly indicates phase angle phi (and power factor cos(phi) on calibrated scale)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain electrodynamometer power factor meter crossed coil operation",
          "Derive theta = phi equilibrium relationship"
        ],
        "whiteboardPlan": "Left: Crossed Coil Power Factor Meter | Center: Dual Torque Equilibrium Proof | Right: Solved Power Factor Meter Derivation",
        "misconceptions": "Expecting control springs in power factor meters (power factor meters have NO control springs; current leads into coils via flexible silver ligaments).",
        "textbookRef": "Sawhney Ch. 10, Kalsi Ch. 4",
        "assessmentQuestion": "Why are control springs omitted in power factor meters?"
      }
    },
    {
      "id": "EE2011_L19",
      "lectureNum": 19,
      "unit": "Unit 4: DC & AC Bridges for Resistance, Inductance & Capacitance",
      "title": "Measurement of Resistance: Wheatstone Bridge Analysis, Sensitivity & Precision Limitations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Measurement of Resistance",
        "theory": "10-30 min: Derivation and mathematical formulation of Measurement of Resistance: Wheatstone Bridge Analysis, Sensitivity & Precision Limitations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Medium resistance measurement (1 ohm to 100 k\\Omega): Wheatstone bridge balance condition R_x = R_2 R_3 / R_1, bridge sensitivity S_B = V_o / (delta R / R), galvanometric detector limits.",
        "equations": [
          "R_x = \\frac{R_2 R_3}{R_1}",
          "S_B = \\frac{E \\cdot S_g}{(1 + R_2/R_1)^2}",
          "V_{out} \\approx E \\frac{\\Delta R}{4 R} \\quad (\\text{equal arms})"
        ],
        "derivation": "Derivation of Wheatstone bridge balance condition R1 R_x = R2 R3 and sensitivity optimization formula showing maximum sensitivity occurs for equal arm ratio R1 = R2.",
        "solvedProblem": {
          "statement": "A Wheatstone bridge has ratio arms R1 = 100 ohms, R2 = 1000 ohms, and standard arm R3 = 452 ohms at balance. Calculate unknown resistance R_x. If R3 is changed by 1 ohm (453 ohms) across 10V supply, find unbalance output voltage V_out.",
          "solution": "At balance: R_x = (R2 / R1) * R3 = (1000 / 100) * 452 = 10 * 452 = 4520 ohms (4.52 k\\Omega). Unbalance calculation: Fractional change delta R3 / R3 = 1 / 452 = 0.00221. Unbalance voltage V_out = E * [R2/(R1+R2) - (R3+delta R3)/(R_x + R3 + delta R3)] = 10 * [1000/1100 - 453/4973] = 10 * [0.90909 - 0.91092] = -0.0183 V = -18.3 mV."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Wheatstone bridge balance equation and sensitivity formula",
          "Calculate unbalance output voltage for small resistor variations"
        ],
        "whiteboardPlan": "Left: Wheatstone Bridge Schematic | Center: Sensitivity Derivative Proof | Right: Solved Unbalance Voltage Problem",
        "misconceptions": "Using Wheatstone bridge for low resistance (< 1 ohm) without accounting for lead contact resistance.",
        "textbookRef": "Sawhney Ch. 14, Kalsi Ch. 11",
        "assessmentQuestion": "Find R_x for R1 = 100, R2 = 1000, R3 = 250 ohms."
      }
    },
    {
      "id": "EE2011_L20",
      "lectureNum": 20,
      "unit": "Unit 4: Measurement of Low Resistance",
      "title": "Measurement of Low Resistance: Kelvin's Double Bridge Balance Equation & Lead Resistance Elimination",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Measurement of Low Resistance",
        "theory": "10-30 min: Derivation and mathematical formulation of Measurement of Low Resistance: Kelvin's Double Bridge Balance Equation & Lead Resistance Elimination",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Low resistance measurement (< 1 ohm): Kelvin's Double Bridge, elimination of lead and contact resistances r, inner ratio arms p/q, outer ratio arms P/Q.",
        "equations": [
          "R_x = \\frac{P}{Q} S + \\frac{q r}{p + q} \\left( \\frac{P}{Q} - \\frac{p}{q} \\right)",
          "R_x = \\frac{P}{Q} S \\quad \\text{when } \\frac{P}{Q} = \\frac{p}{q}"
        ],
        "derivation": "Derivation of Kelvin's Double Bridge balance equation proving lead resistance r is completely eliminated when inner and outer arm ratios are set equal (P/Q = p/q).",
        "solvedProblem": {
          "statement": "A Kelvin double bridge has outer ratio arms P = 1000 ohms, Q = 1000 ohms, inner ratio arms p = 1000 ohms, q = 1000 ohms. Standard resistance S = 0.00105 ohms, and connecting lead resistance r = 0.002 ohms. Calculate unknown low resistance R_x.",
          "solution": "Since P/Q = 1000/1000 = 1.0 and p/q = 1000/1000 = 1.0, the condition P/Q = p/q is satisfied. Second term [qr / (p+q)] * [P/Q - p/q] = 0. Unknown resistance R_x = (P / Q) * S = 1.0 * 0.00105 ohms = 0.00105 ohms = 1.05 m\\Omega (lead resistance r = 2 m\\Omega is 100% eliminated!)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Kelvin's double bridge balance equation from first principles",
          "Explain how lead resistance term (qr/(p+q))(P/Q - p/q) drops to zero"
        ],
        "whiteboardPlan": "Left: Kelvin Double Bridge Schematic | Center: Lead Resistance Elimination Proof | Right: Solved Low Resistance Problem",
        "misconceptions": "Failing to maintain ratio equality P/Q = p/q which allows lead resistance r to re-introduce measurement error.",
        "textbookRef": "Sawhney Ch. 14, Kalsi Ch. 11",
        "assessmentQuestion": "Find R_x for P/Q = p/q = 0.1 and S = 0.05 ohms."
      }
    },
    {
      "id": "EE2011_L21",
      "lectureNum": 21,
      "unit": "Unit 4: Measurement of High Resistance",
      "title": "Measurement of High Resistance: Loss of Charge Method & Megger Principle",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Measurement of High Resistance",
        "theory": "10-30 min: Derivation and mathematical formulation of Measurement of High Resistance: Loss of Charge Method & Megger Principle",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "High resistance measurement (> 100 k\\Omega): Insulation resistance, Guard ring technique, Loss of charge method R = t / (C ln(V1/V2)), Megger insulation tester.",
        "equations": [
          "R = \\frac{t}{C \\ln\\left(\\frac{V_1}{V_2}\\right)}",
          "v(t) = V_1 e^{-\\frac{t}{R C}}"
        ],
        "derivation": "Derivation of Loss of Charge method formula R = t / (C ln(V1/V2)) by integrating capacitor discharge differential equation C dv/dt + v/R = 0.",
        "solvedProblem": {
          "statement": "Insulation resistance of a cable is measured using Loss of Charge method. A 0.1 \\mu F electrostatic voltmeter is charged to 500V. After 60 seconds, voltage drops to 300V. Calculate cable insulation resistance R.",
          "solution": "V1 = 500 V, V2 = 300 V, t = 60 s, C = 0.1 \\mu F = 10^{-7} F. Ratio V1 / V2 = 500 / 300 = 1.6667. \\ln(1.6667) = 0.5108. Insulation Resistance R = t / [C * \\ln(V1/V2)] = 60 / [10^{-7} * 0.5108] = 60 / (5.108\\times 10^{-8}) = 1.1746 \\times 10^9 ohms = 1174.6 M\\Omega = 1.175 G\\Omega."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Loss of Charge equation R = t / (C ln(V1/V2))",
          "Explain guard ring function in bypassing surface leakage currents"
        ],
        "whiteboardPlan": "Left: Loss of Charge Circuit & Megger Schematic | Center: Capacitor Discharge Integration Proof | Right: Solved Insulation Resistance Problem",
        "misconceptions": "Omitting guard ring connection during high voltage insulation testing (causes surface leakage current to corrupt volume resistance measurement).",
        "textbookRef": "Sawhney Ch. 14, Kalsi Ch. 11",
        "assessmentQuestion": "Calculate R for t = 30s, C = 0.05uF, V1 = 200V, V2 = 100V."
      }
    },
    {
      "id": "EE2011_L22",
      "lectureNum": 22,
      "unit": "Unit 4: DC & AC Bridges for Resistance, Inductance & Capacitance",
      "title": "AC Bridges General Balance Equations (Z_1 Z_4 = Z_2 Z_3) & Maxwell's Inductance-Capacitance Bridge",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for AC Bridges General Balance Equations (Z_1 Z_4 = Z_2 Z_3) & Maxwell's Inductance-Capacitance Bridge",
        "theory": "10-30 min: Derivation and mathematical formulation of AC Bridges General Balance Equations (Z_1 Z_4 = Z_2 Z_3) & Maxwell's Inductance-Capacitance Bridge",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "AC bridge general balance condition Z1 Z4 = Z2 Z3 (magnitude |Z1 Z4| = |Z2 Z3| and phase angle theta1 + theta4 = theta2 + theta3), Maxwell's LC bridge for medium Q inductors (1 < Q < 10).",
        "equations": [
          "\\mathbf{Z}_1 \\mathbf{Z}_4 = \\mathbf{Z}_2 \\mathbf{Z}_3",
          "L_x = R_2 R_3 C_4",
          "R_x = \\frac{R_2 R_3}{R_4}",
          "Q = \\frac{\\omega L_x}{R_x} = \\omega R_4 C_4"
        ],
        "derivation": "Derivation of Maxwell's LC bridge balance equations L_x = R2 R3 C4 and R_x = R2 R3 / R4 by equating real and imaginary parts of complex impedance balance Z1 Z4 = Z2 Z3.",
        "solvedProblem": {
          "statement": "A Maxwell's LC bridge is balanced at 1 kHz with R2 = 1000 ohms, R3 = 1000 ohms, R4 = 2000 ohms, C4 = 0.1 \\mu F. Calculate unknown inductance L_x, resistance R_x, and quality factor Q.",
          "solution": "Unknown Inductance L_x = R2 * R3 * C4 = 1000 * 1000 * (0.1\\times 10^{-6}) = 0.1 H = 100 mH. Unknown Resistance R_x = (R2 * R3) / R4 = (1000 * 1000) / 2000 = 500 ohms. \\omega = 2\\pi(1000) = 6283.18 rad/s. Quality Factor Q = \\omega L_x / R_x = (6283.18 * 0.1) / 500 = 628.32 / 500 = 1.257."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive general AC bridge balance equations Z1 Z4 = Z2 Z3",
          "Derive Maxwell's LC bridge equations L_x = R2 R3 C4 and R_x = R2 R3 / R4"
        ],
        "whiteboardPlan": "Left: Maxwell's LC Bridge Schematic | Center: Complex Real/Imaginary Separation Proof | Right: Solved Maxwell Bridge Problem",
        "misconceptions": "Using Maxwell's bridge for high-Q coils (Q > 10 requires impractically large R4 resistor).",
        "textbookRef": "Sawhney Ch. 16, Kalsi Ch. 11",
        "assessmentQuestion": "Find L_x and R_x for R2=500, R3=1000, R4=1000, C4=0.2uF."
      }
    },
    {
      "id": "EE2011_L23",
      "lectureNum": 23,
      "unit": "Unit 4: DC & AC Bridges for Resistance, Inductance & Capacitance",
      "title": "Hay's Bridge for High-Q Inductors & Anderson's Bridge for Precise Inductance Measurement",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Hay's Bridge for High-Q Inductors & Anderson's Bridge for Precise Inductance Measurement",
        "theory": "10-30 min: Derivation and mathematical formulation of Hay's Bridge for High-Q Inductors & Anderson's Bridge for Precise Inductance Measurement",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Hay's bridge for high-Q coils (Q > 10) L_x = R2 R3 C4 / (1 + (1/Q)^2), Anderson's 6-branch bridge for precise inductance measurement using standard capacitor.",
        "equations": [
          "L_{x,\\text{Hay}} = \\frac{R_2 R_3 C_4}{1 + (1/Q)^2} \\approx R_2 R_3 C_4",
          "R_{x,\\text{Hay}} = \\frac{\\omega^2 C_4^2 R_2 R_3 R_4}{1 + (1/Q)^2}",
          "Q = \\frac{1}{\\omega R_4 C_4}"
        ],
        "derivation": "Derivation of Hay's bridge balance equations showing L_x dependent on frequency w through 1/(1 + 1/Q^2) factor.",
        "solvedProblem": {
          "statement": "A Hay's bridge is balanced at 50Hz with R2 = 1000 ohms, R3 = 1000 ohms, R4 = 10 ohms, C4 = 1.0 \\mu F. Calculate Quality factor Q, unknown inductance L_x, and resistance R_x.",
          "solution": "\\omega = 2\\pi(50) = 314.16. Quality Factor Q = 1 / (\\omega R4 C4) = 1 / (314.16 * 10 * 1.0\\times 10^{-6}) = 1 / (3.1416\\times 10^{-3}) = 318.3 (High Q!). Since Q = 318.3 >> 10: 1/Q^2 = (1/318.3)^2 = 9.87\\times 10^{-6} \\approx 0. L_x = R2 * R3 * C4 = 1000 * 1000 * 1.0\\times 10^{-6} = 1.0 H. R_x = \\omega^2 C4^2 R2 R3 R4 = (314.16)^2 * (10^{-6})^2 * 10^6 * 10 = 98696 * 10^{-12} * 10^7 = 0.987 ohms."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Hay's bridge balance equations for high-Q coils",
          "Compare Hay's bridge (high Q) vs Maxwell's bridge (medium Q)"
        ],
        "whiteboardPlan": "Left: Hay's Bridge Schematic | Center: High-Q Approximation Proof | Right: Solved High-Q Measurement Problem",
        "misconceptions": "Attempting to use Hay's bridge for low-Q coils without accounting for (1 + 1/Q^2) frequency factor.",
        "textbookRef": "Sawhney Ch. 16, Kalsi Ch. 11",
        "assessmentQuestion": "Calculate Q for Hay's bridge with R4 = 5 ohms, C4 = 2uF, f = 100Hz."
      }
    },
    {
      "id": "EE2011_L24",
      "lectureNum": 24,
      "unit": "Unit 4: DC & AC Bridges for Resistance, Inductance & Capacitance",
      "title": "Schering Bridge for Capacitance & Dissipation Factor (\\tan\\delta) & Wien's Bridge for Frequency Measurement",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Schering Bridge for Capacitance & Dissipation Factor (\\tan\\delta) & Wien's Bridge for Frequency Measurement",
        "theory": "10-30 min: Derivation and mathematical formulation of Schering Bridge for Capacitance & Dissipation Factor (\\tan\\delta) & Wien's Bridge for Frequency Measurement",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Schering bridge for capacitance C_x = C3 (R4/R2) and dissipation factor tan(delta) = w R4 C4, Wien's bridge for frequency f = 1 / (2 pi sqrt(R3 R4 C3 C4)).",
        "equations": [
          "C_x = C_3 \\frac{R_4}{R_2}",
          "r_x = R_2 \\frac{C_4}{C_3}",
          "\\tan\\delta = \\omega r_x C_x = \\omega R_4 C_4",
          "f_{\\text{Wien}} = \\frac{1}{2\\pi \\sqrt{R_3 R_4 C_3 C_4}}"
        ],
        "derivation": "Derivation of Schering bridge dissipation factor tan(delta) = w R4 C4 for insulation dielectric loss measurement.",
        "solvedProblem": {
          "statement": "A Schering bridge is balanced at 50Hz with C3 = 0.1 \\mu F, R2 = 1000 ohms, R4 = 1000 ohms, C4 = 0.05 \\mu F. Calculate unknown capacitance C_x, equivalent series resistance r_x, and dissipation factor tan(delta).",
          "solution": "C_x = C3 * (R4 / R2) = 0.1 \\mu F * (1000 / 1000) = 0.1 \\mu F. r_x = R2 * (C4 / C3) = 1000 * (0.05 / 0.1) = 500 ohms. \\omega = 2\\pi(50) = 314.16. Dissipation Factor tan(delta) = \\omega * R4 * C4 = 314.16 * 1000 * (0.05\\times 10^{-6}) = 314.16 * 5.0\\times 10^{-5} = 0.0157 (1.57%)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Schering bridge capacitance C_x and dissipation factor tan(delta)",
          "Derive Wien's bridge frequency formula"
        ],
        "whiteboardPlan": "Left: Schering & Wien Bridge Schematics | Center: Dissipation Factor Derivation | Right: Solved Schering Bridge Problem",
        "misconceptions": "Confusing dissipation factor tan(delta) with power factor cos(theta) (for small losses tan(delta) approx sin(delta) = cos(theta)).",
        "textbookRef": "Sawhney Ch. 16, Kalsi Ch. 11",
        "assessmentQuestion": "Find C_x for C3 = 0.2uF, R4 = 500, R2 = 1000 ohms."
      }
    },
    {
      "id": "EE2011_L25",
      "lectureNum": 25,
      "unit": "Unit 5: Instrument Transformers & Magnetic Measurements",
      "title": "Instrument Transformers Overview: Current Transformers (CT) vs Potential Transformers (PT)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Instrument Transformers Overview",
        "theory": "10-30 min: Derivation and mathematical formulation of Instrument Transformers Overview: Current Transformers (CT) vs Potential Transformers (PT)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Instrument transformers: Purpose (isolation and range extension to standard 5A CT / 110V PT), CT series operation, PT parallel operation, nominal transformation ratio K_n.",
        "equations": [
          "K_n = \\frac{I_p}{I_s} \\quad (\\text{CT})",
          "K_n = \\frac{V_p}{V_s} \\quad (\\text{PT})",
          "\\text{Transformation Ratio } R = \\frac{\\text{Actual Primary}}{\\text{Actual Secondary}}"
        ],
        "derivation": "Derivation of CT ratio error and safety rule proving secondary MUST NEVER be open-circuited while primary is energized.",
        "solvedProblem": {
          "statement": "A 500/5 A Current Transformer (CT) has nominal ratio K_n = 100. If primary current I_p = 450 A, calculate ideal secondary current I_s. Explain why opening secondary creates dangerous core saturation.",
          "solution": "Ideal secondary current I_s = I_p / K_n = 450 A / 100 = 4.5 A. Safety Analysis: Primary MMF N_p I_p is fixed by main circuit load. Under normal operation, secondary MMF N_s I_s opposes primary MMF, leaving tiny net magnetizing MMF MMF_net = N_p I_p - N_s I_s. If secondary is OPENED (I_s = 0), secondary opposing MMF vanishes, forcing entire primary MMF to magnetize core. Core drives into deep saturation, inducing high peak voltage (kV) across secondary terminals, destroying insulation and creating lethal shock hazard to personnel."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain CT and PT basic operation and isolation roles",
          "State critical safety rule: NEVER OPEN ENERGIZED CT SECONDARY"
        ],
        "whiteboardPlan": "Left: CT & PT Circuit Connections | Center: Open-Secondary Flux Surge Derivation | Right: Solved CT Safety Problem",
        "misconceptions": "Opening secondary of energized CT (creates lethal high voltage spikes!).",
        "textbookRef": "Sawhney Ch. 12, Kalsi Ch. 6",
        "assessmentQuestion": "What is the standard rated secondary current for CTs? (5A or 1A)."
      }
    },
    {
      "id": "EE2011_L26",
      "lectureNum": 26,
      "unit": "Unit 5: Instrument Transformers & Magnetic Measurements",
      "title": "Current Transformer (CT): Phasor Diagram, Ratio Error & Phase Angle Error Derivations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Current Transformer (CT)",
        "theory": "10-30 min: Derivation and mathematical formulation of Current Transformer (CT): Phasor Diagram, Ratio Error & Phase Angle Error Derivations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "CT phasor diagram, magnetizing current I_m, core loss current I_e, actual ratio R, Ratio Error = (K_n - R)/R, Phase Angle Error theta.",
        "equations": [
          "R \\approx n + \\frac{I_e \\cos\\delta + I_m \\sin\\delta}{I_s}",
          "\\theta \\approx \\frac{180}{\\pi} \\left( \\frac{I_m \\cos\\delta - I_e \\sin\\delta}{n I_s} \\right) \\text{ degrees}",
          "\\text{Ratio Error} = \\frac{K_n - R}{R} \\times 100\\%"
        ],
        "derivation": "Derivation of CT actual transformation ratio R and phase angle error theta from CT phasor diagram.",
        "solvedProblem": {
          "statement": "A 1000/5 A CT has nominal ratio K_n = 200 and turns ratio n = 200. Secondary burden draws I_s = 5A at pf = 0.8 lagging (delta = 36.87 deg). Magnetizing current I_m = 1.5 A and iron loss current I_e = 0.8 A. Calculate actual ratio R, ratio error, and phase angle error theta.",
          "solution": "I_s = 5 A. cos(delta) = 0.8, sin(delta) = 0.6. Actual ratio R = n + (I_e cos\\delta + I_m sin\\delta) / I_s = 200 + (0.8 * 0.8 + 1.5 * 0.6) / 5 = 200 + (0.64 + 0.90) / 5 = 200 + 1.54 / 5 = 200 + 0.308 = 200.308. Ratio Error = [(K_n - R) / R] * 100% = [(200 - 200.308) / 200.308] * 100% = -0.154%. Phase Angle Error theta = (180 / \\pi) * [(I_m cos\\delta - I_e sin\\delta) / (n I_s)] = 57.3 * [(1.5 * 0.8 - 0.8 * 0.6) / (200 * 5)] = 57.3 * [(1.2 - 0.48) / 1000] = 57.3 * (0.72 / 1000) = 0.0412 degrees (2.47 minutes)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive CT actual transformation ratio R and phase angle error theta",
          "Calculate CT ratio error percentage and phase angle in degrees/minutes"
        ],
        "whiteboardPlan": "Left: Complete CT Phasor Diagram | Center: Vector Transformation Ratio Proof | Right: Solved CT Error Calculation",
        "misconceptions": "Confusing turns ratio n = N_s/N_p with nominal current ratio K_n = I_{p,rated}/I_{s,rated}.",
        "textbookRef": "Sawhney Ch. 12, Kalsi Ch. 6",
        "assessmentQuestion": "Calculate actual ratio R for n = 100, I_e = 1A, I_m = 2A, I_s = 5A at pf = 1.0."
      }
    },
    {
      "id": "EE2011_L27",
      "lectureNum": 27,
      "unit": "Unit 5: Instrument Transformers & Magnetic Measurements",
      "title": "Potential Transformer (PT): Phasor Diagram, Ratio Error & Phase Angle Error Derivations",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Potential Transformer (PT)",
        "theory": "10-30 min: Derivation and mathematical formulation of Potential Transformer (PT): Phasor Diagram, Ratio Error & Phase Angle Error Derivations",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "PT phasor diagram, primary winding resistance R_p, reactance X_p, secondary R_s, X_s, actual voltage ratio R, ratio error, phase angle error gamma.",
        "equations": [
          "R \\approx n + \\frac{\\frac{I_s}{n} (R_e \\cos\\Delta + X_e \\sin\\Delta) + I_e r_p + I_m x_p}{V_s}",
          "\\gamma \\approx \\frac{I_s}{n V_s} (X_e \\cos\\Delta - R_e \\sin\\Delta) + \\dots"
        ],
        "derivation": "Derivation of PT voltage ratio R and phase angle error gamma from PT phasor diagram accounting for primary and secondary winding drops.",
        "solvedProblem": {
          "statement": "A 11,000 / 110 V PT has nominal ratio K_n = 100 and turns ratio n = 100. Total equivalent resistance referred to secondary R_es = 0.1 ohm, total equivalent reactance X_es = 0.2 ohm. Secondary burden draws V_s = 110V, I_s = 1A at pf = 0.8 lagging. Neglecting no-load current, calculate actual voltage ratio R and ratio error.",
          "solution": "Equivalent drop referred to secondary = I_s (R_es cos\\Delta + X_es sin\\Delta) = 1.0 * (0.1 * 0.8 + 0.2 * 0.6) = 0.08 + 0.12 = 0.20 V. Total voltage at secondary V_s' = 110 + 0.20 = 110.20 V. Primary voltage V_p = n * V_s' = 100 * 110.20 = 11,020 V. Actual Transformation Ratio R = V_p / V_s = 11,020 / 110 = 100.18. Ratio Error = [(100 - 100.18) / 100.18] * 100% = -0.18%."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive PT voltage transformation ratio R and phase angle error",
          "Calculate PT ratio error under secondary burden"
        ],
        "whiteboardPlan": "Left: PT Phasor Diagram & Equivalent Circuit | Center: Primary-Secondary Voltage Drop Proof | Right: Solved PT Error Calculation",
        "misconceptions": "Treating PT like ideal step-down transformer without accounting for internal I R and I X drops.",
        "textbookRef": "Sawhney Ch. 12, Kalsi Ch. 6",
        "assessmentQuestion": "Calculate nominal ratio K_n for 33kV / 110V PT."
      }
    },
    {
      "id": "EE2011_L28",
      "lectureNum": 28,
      "unit": "Unit 5: Instrument Transformers & Magnetic Measurements",
      "title": "Magnetic Measurements: Ballistic Galvanometer Operating Principle & Calibration",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Magnetic Measurements",
        "theory": "10-30 min: Derivation and mathematical formulation of Magnetic Measurements: Ballistic Galvanometer Operating Principle & Calibration",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Ballistic galvanometer (heavy moving coil, high moment of inertia J, large period T > 10s), deflection theta proportional to total charge Q = integral i dt.",
        "equations": [
          "Q = \\frac{T}{2\\pi} \\frac{K_c}{C_d} \\theta_1 \\sqrt{1 + \\lambda} = K_q \\theta_1",
          "\\lambda = \\ln\\left(\\frac{\\theta_1}{\\theta_2}\\right) \\quad (\\text{Logarithmic Decrement})"
        ],
        "derivation": "Derivation showing first peak throw theta_1 is directly proportional to integrated electric charge Q or magnetic flux linkage Delta Phi.",
        "solvedProblem": {
          "statement": "A ballistic galvanometer with period T = 12 seconds and logarithmic decrement lambda = 0.05 gives a first throw theta_1 = 120 mm when a capacitor charged to 10 \\mu F at 100V is discharged through it. Calculate ballistic constant K_q in Coulombs/mm.",
          "solution": "Discharge charge Q = C * V = 10\\times 10^{-6} F * 100 V = 1.0\\times 10^{-3} C = 1.0 mC. Ballistic Constant K_q = Q / theta_1 = 1.0 mC / 120 mm = 8.33 \\mu C/mm."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive Ballistic Galvanometer charge-throw equation Q = K_q theta_1",
          "Calculate logarithmic decrement lambda from consecutive peak throws"
        ],
        "whiteboardPlan": "Left: Ballistic Galvanometer Heavy Coil Construction | Center: Momentum Impulse Calculus Derivation | Right: Solved Charge Throw Problem",
        "misconceptions": "Using standard damped galvanometer for ballistic charge measurements (ballistic meters require high inertia J to delay motion until charge pulse ends).",
        "textbookRef": "Sawhney Ch. 15, Kalsi Ch. 10",
        "assessmentQuestion": "Calculate charge Q for theta_1 = 80 mm and K_q = 5 uC/mm."
      }
    },
    {
      "id": "EE2011_L29",
      "lectureNum": 29,
      "unit": "Unit 5: Instrument Transformers & Magnetic Measurements",
      "title": "Fluxmeter Construction & Determination of B-H Curve using Method of Reversals",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Fluxmeter Construction & Determination of B-H Curve using Method of Reversals",
        "theory": "10-30 min: Derivation and mathematical formulation of Fluxmeter Construction & Determination of B-H Curve using Method of Reversals",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Hibbert's magnetic fluxmeter (zero control torque K_c = 0, heavy damping), flux linkage Delta Phi = (R / N) theta, B-H hysteresis curve tracing via method of reversals.",
        "equations": [
          "\\Delta \\Phi = \\frac{R_{\\text{total}}}{N} \\theta",
          "B = \\frac{\\Phi}{A}",
          "H = \\frac{N I}{l}"
        ],
        "derivation": "Derivation of fluxmeter equation Delta Phi = (R_total / N) theta proving deflection theta is independent of discharge time due to zero control torque.",
        "solvedProblem": {
          "statement": "A fluxmeter connected to a search coil of N = 50 turns with total circuit resistance R = 20 ohms gives a deflection theta = 40 divisions. Calculate flux change Delta Phi and maximum flux density B if search coil area A = 4 cm^2.",
          "solution": "Flux change Delta Phi = (R_total / N) * theta = (20 / 50) * 40 = 0.4 * 40 = 16 mWb-turns / 50 = 0.32 mWb = 320 \\mu Wb. Area A = 4\\times 10^{-4} m^2. Peak flux density B = Delta Phi / (2 A) = 320\\times 10^{-6} / (2 * 4\\times 10^{-4}) = 320\\times 10^{-6} / 8\\times 10^{-4} = 0.40 T (Tesla)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive fluxmeter equation Delta Phi = (R/N) theta for zero control torque",
          "Describe method of reversals for B-H hysteresis loop measurement"
        ],
        "whiteboardPlan": "Left: Fluxmeter Search Coil & Method of Reversals Schematic | Center: Zero Torque Integration Proof | Right: Solved B-H Fluxmeter Problem",
        "misconceptions": "Confusing fluxmeter (zero control torque, stable deflection) with ballistic galvanometer (restoring control torque, momentary throw).",
        "textbookRef": "Sawhney Ch. 15, Kalsi Ch. 10",
        "assessmentQuestion": "Calculate Delta Phi for N = 100, R = 10 ohms, theta = 50 divisions."
      }
    },
    {
      "id": "EE2011_L30",
      "lectureNum": 30,
      "unit": "Unit 5: Instrument Transformers & Magnetic Measurements",
      "title": "Iron Loss Measurement: Epstein Square Method for Hysteresis and Eddy Current Loss Separation",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Iron Loss Measurement",
        "theory": "10-30 min: Derivation and mathematical formulation of Iron Loss Measurement: Epstein Square Method for Hysteresis and Eddy Current Loss Separation",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Total iron loss P_i = P_h + P_e = A f + B f^2, Epstein square specimen frame, separation of hysteresis P_h and eddy current P_e losses via variable frequency test.",
        "equations": [
          "P_i = P_h + P_e = k_h f B_m}^{1.6} + k_e f^2 B_m^2",
          "\\frac{P_i}{f} = A + B f"
        ],
        "derivation": "Derivation of iron loss separation equation P_i / f = A + B f by plotting P_i/f vs frequency f to obtain y-intercept A (hysteresis) and slope B (eddy current).",
        "solvedProblem": {
          "statement": "Total core loss of a magnetic specimen tested at constant flux density B_m is 50W at 50Hz and 24W at 30Hz. Calculate hysteresis loss P_h and eddy current loss P_e at 50Hz.",
          "solution": "Formulate P_i / f: At 50Hz: 50 / 50 = 1.0 = A + 50 B. At 30Hz: 24 / 30 = 0.8 = A + 30 B. Subtracting equations: 0.2 = 20 B => B = 0.2 / 20 = 0.01 W/Hz^2. Substitute B into 50Hz equation: A + 50(0.01) = 1.0 => A + 0.5 = 1.0 => A = 0.5 W/Hz. At 50Hz: Hysteresis Loss P_h = A * f = 0.5 * 50 = 25.0 W. Eddy Current Loss P_e = B * f^2 = 0.01 * 50^2 = 0.01 * 2500 = 25.0 W. Total Loss P_i = 25 + 25 = 50 W."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive iron loss separation equation P_i/f = A + B f",
          "Separate hysteresis and eddy current losses using Epstein Square experimental data"
        ],
        "whiteboardPlan": "Left: Epstein Square Specimen Frame | Center: P_i/f vs f Linear Graph Derivation | Right: Solved Loss Separation Problem",
        "misconceptions": "Varying frequency without keeping maximum flux density B_m constant (B_m must be held constant by maintaining V/f ratio constant).",
        "textbookRef": "Sawhney Ch. 15, Kalsi Ch. 10",
        "assessmentQuestion": "Calculate P_h and P_e at 60Hz if A = 0.4 and B = 0.008."
      }
    },
    {
      "id": "EE2011_L31",
      "lectureNum": 31,
      "unit": "Unit 6: Digital Instruments & Transducers",
      "title": "Digital Voltmeters (DVM): Ramp Type, Integrating (Dual-Slope), and Successive Approximation Types",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Digital Voltmeters (DVM)",
        "theory": "10-30 min: Derivation and mathematical formulation of Digital Voltmeters (DVM): Ramp Type, Integrating (Dual-Slope), and Successive Approximation Types",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Digital Voltmeter (DVM) architectures: Ramp-type (linear voltage ramp), Dual-Slope Integrating DVM (noise rejection, normal mode rejection NMRR), Successive Approximation ADC (SAR, N clock cycles).",
        "equations": [
          "t_2 = t_1 \\frac{V_{in}}{V_{ref}} \\quad (\\text{Dual-Slope Integrator})",
          "T_{conversion,SAR} = N \\cdot T_{clk}"
        ],
        "derivation": "Derivation of Dual-Slope DVM conversion equation t2 = t1 (V_in / V_ref) proving output reading is independent of clock frequency and integrator RC components.",
        "solvedProblem": {
          "statement": "A 3.5 digit Dual-Slope DVM uses reference voltage V_ref = 100 mV and fixed integration time t1 = 100 ms (1000 clock counts at f_clk = 10 kHz). If measured voltage V_in = 75 mV, calculate de-integration time t2 and pulse count.",
          "solution": "t2 = t1 * (V_in / V_ref) = 100 ms * (75 mV / 100 mV) = 100 ms * 0.75 = 75 ms. Pulse count N2 = t2 * f_clk = 75 ms * 10 kHz = 750 counts. Display reads '075.0' mV."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain operating principles of Ramp, Dual-Slope, and SAR DVMs",
          "Derive Dual-Slope DVM equation t2 = t1 (V_in / V_ref) proving clock frequency independence"
        ],
        "whiteboardPlan": "Left: Dual-Slope DVM Integrator Waveform | Center: Clock Independence Integration Proof | Right: Solved Dual-Slope Problem",
        "misconceptions": "Assuming clock drift causes measurement errors in Dual-Slope DVMs (clock frequency cancels out in ratio t2/t1).",
        "textbookRef": "Sawhney Ch. 18, Kalsi Ch. 6",
        "assessmentQuestion": "Calculate t2 for V_in = 50mV, V_ref = 100mV, t1 = 100ms."
      }
    },
    {
      "id": "EE2011_L32",
      "lectureNum": 32,
      "unit": "Unit 6: Digital Instruments & Transducers",
      "title": "Digital Multimeters (DMM), Digital Frequency Counters, and Period Measurement",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Digital Multimeters (DMM), Digital Frequency Counters, and Period Measurement",
        "theory": "10-30 min: Derivation and mathematical formulation of Digital Multimeters (DMM), Digital Frequency Counters, and Period Measurement",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Digital Multimeter (DMM) functional blocks, Digital Frequency Counter (gate time T_g, count N = f * T_g), Period measurement for low frequencies T = N / f_clk.",
        "equations": [
          "f = \\frac{N}{T_g}",
          "T = \\frac{N}{f_{clk}}",
          "\\text{Quantization Error} = \\pm 1 \\text{ count}"
        ],
        "derivation": "Analysis of digital frequency measurement gating principle and calculation of +/- 1 count quantization error impact at high vs low frequencies.",
        "solvedProblem": {
          "statement": "A digital frequency counter with gate time T_g = 1.0 second measures input signal producing N = 25,000 counts. Calculate measured frequency and percentage quantization error.",
          "solution": "Measured Frequency f = N / T_g = 25,000 / 1.0 = 25,000 Hz = 25.0 kHz. Quantization Error = +/- 1 count out of 25,000. Percentage Quantization Error = (+/- 1 / 25,000) * 100% = +/- 0.004%."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Explain digital frequency counter and period measurement modes",
          "Calculate +/- 1 count quantization error"
        ],
        "whiteboardPlan": "Left: Digital Frequency Counter Block Diagram | Center: Gating Logic & Error Analysis | Right: Solved Frequency Counter Problem",
        "misconceptions": "Using direct frequency counting for very low frequencies (< 10 Hz) where period measurement yields far higher resolution.",
        "textbookRef": "Sawhney Ch. 18, Kalsi Ch. 6",
        "assessmentQuestion": "Calculate frequency for N = 50,000 counts with gate time 0.1s."
      }
    },
    {
      "id": "EE2011_L33",
      "lectureNum": 33,
      "unit": "Unit 6: Digital Instruments & Transducers",
      "title": "Cathode Ray Oscilloscope (CRO): CRT Construction, Time Base Generator, Dual Trace vs Dual Beam",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Cathode Ray Oscilloscope (CRO)",
        "theory": "10-30 min: Derivation and mathematical formulation of Cathode Ray Oscilloscope (CRO): CRT Construction, Time Base Generator, Dual Trace vs Dual Beam",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Cathode Ray Tube (CRT) construction (electron gun, deflection plates Y and X, fluorescent screen), Sawtooth time-base generator, Dual trace (chopped/alternate modes) vs Dual beam.",
        "equations": [
          "D = \\frac{L l V_d}{2 d V_a}",
          "S_d = \\frac{D}{V_d} = \\frac{L l}{2 d V_a}"
        ],
        "derivation": "Derivation of CRT deflection sensitivity S_d = (L l) / (2 d V_a) from electrostatic deflection physics.",
        "solvedProblem": {
          "statement": "A CRT has anode accelerating voltage V_a = 2000V, deflection plate length l = 2 cm, plate separation d = 0.5 cm, and screen distance L = 30 cm. Calculate deflection sensitivity S_d in mm/V and deflection D for deflection voltage V_d = 20V.",
          "solution": "Deflection Sensitivity S_d = (L * l) / (2 * d * V_a) = (0.30 m * 0.02 m) / (2 * 0.005 m * 2000 V) = 0.006 / 20 = 0.0003 m/V = 0.3 mm/V. Deflection D = S_d * V_d = 0.3 mm/V * 20 V = 6.0 mm."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive CRT deflection sensitivity formula S_d = (L l)/(2 d V_a)",
          "Distinguish chopped mode (low freq) vs alternate mode (high freq) in dual trace CRO"
        ],
        "whiteboardPlan": "Left: CRT Structural Layout & Electron Beam | Center: Electrostatic Deflection Physics Proof | Right: Solved CRT Deflection Problem",
        "misconceptions": "Confusing dual trace (single electron gun multiplexed via electronic switch) with dual beam (two independent electron guns).",
        "textbookRef": "Sawhney Ch. 20, Kalsi Ch. 7",
        "assessmentQuestion": "Calculate S_d for L = 20 cm, l = 1.5 cm, d = 0.5 cm, V_a = 1000V."
      }
    },
    {
      "id": "EE2011_L34",
      "lectureNum": 34,
      "unit": "Unit 6: Digital Instruments & Transducers",
      "title": "Oscilloscope Measurements: Voltage, Current, Frequency, and Phase Angle using Lissajous Figures",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Oscilloscope Measurements",
        "theory": "10-30 min: Derivation and mathematical formulation of Oscilloscope Measurements: Voltage, Current, Frequency, and Phase Angle using Lissajous Figures",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "CRO applications: Peak-to-peak voltage measurement V_pp = N_div * Volts/Div, frequency measurement, Lissajous figures (ratio of vertical to horizontal tangencies f_y / f_x = N_y / N_x, phase angle sin(phi) = Y_1 / Y_2).",
        "equations": [
          "V_{p-p} = (\\text{Vertical Divisions}) \\times (\\text{Volts/Div})",
          "\\frac{f_y}{f_x} = \\frac{N_h}{N_v}",
          "\\sin\\phi = \\frac{Y_1}{Y_2}"
        ],
        "derivation": "Derivation of Lissajous figure phase angle formula sin(phi) = Y_1 / Y_2 from parametric combination of orthogonal sinusoids x(t) = X_m sin(wt) and y(t) = Y_m sin(wt + phi).",
        "solvedProblem": {
          "statement": "A Lissajous figure on CRO screen produced by two signals of same frequency has vertical intercept Y1 = 3.0 cm and maximum vertical height Y2 = 5.0 cm. Calculate phase difference phi between signals.",
          "solution": "\\sin\\phi = Y1 / Y2 = 3.0 / 5.0 = 0.60. Phase difference \\phi = \\sin^{-1}(0.60) = 36.87 degrees (or 180 - 36.87 = 143.13 deg depending on ellipse orientation)."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Measure voltage, period, frequency using CRO graticule",
          "Calculate phase difference phi using Lissajous figures sin(phi) = Y1/Y2"
        ],
        "whiteboardPlan": "Left: Lissajous Figures for various phase angles (0, 45, 90, 180) | Center: Parametric Ellipse Proof | Right: Solved Lissajous Phase Problem",
        "misconceptions": "Reading peak voltage as peak-to-peak voltage on CRO screen.",
        "textbookRef": "Sawhney Ch. 20, Kalsi Ch. 7",
        "assessmentQuestion": "Calculate phase angle phi for Y1 = 2 cm and Y2 = 4 cm."
      }
    },
    {
      "id": "EE2011_L35",
      "lectureNum": 35,
      "unit": "Unit 6: Digital Instruments & Transducers",
      "title": "Transducer Classification: Active vs Passive, Resistive (Strain Gauge, RTD), Capacitive & Inductive (LVDT)",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Transducer Classification",
        "theory": "10-30 min: Derivation and mathematical formulation of Transducer Classification: Active vs Passive, Resistive (Strain Gauge, RTD), Capacitive & Inductive (LVDT)",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Transducer taxonomy: Active (self-generating: Thermocouple, Piezoelectric) vs Passive (requires external source: Strain gauge, RTD, LVDT). Gauge factor GF = (delta R / R) / epsilon.",
        "equations": [
          "GF = \\frac{\\Delta R / R}{\\Delta L / L} = 1 + 2\\nu + \\frac{\\Delta \\rho / \\rho}{\\varepsilon}",
          "R_T = R_0 (1 + \\alpha \\Delta T)",
          "E_{LVDT} = K \\cdot x"
        ],
        "derivation": "Derivation of Strain Gauge factor GF = 1 + 2 nu + (delta rho / rho) / epsilon from dimensional change and piezoresistive effect.",
        "solvedProblem": {
          "statement": "A resistance strain gauge with gauge factor GF = 2.0 and unstrained resistance R = 120 ohms is bonded to a steel beam subjected to strain epsilon = 500 \\mu m/m (500 microstrain). Calculate change in resistance delta R.",
          "solution": "GF = (delta R / R) / epsilon => delta R = GF * R * epsilon = 2.0 * 120 ohms * (500\\times 10^{-6}) = 240 * 500\\times 10^{-6} = 0.12 ohms. Strained resistance R_new = 120 + 0.12 = 120.12 ohms."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Classify active vs passive transducers",
          "Derive strain gauge factor equation GF = 1 + 2 nu + piezoresistive term"
        ],
        "whiteboardPlan": "Left: LVDT & Strain Gauge Construction | Center: Piezoresistive Strain Factor Proof | Right: Solved Strain Gauge Problem",
        "misconceptions": "Confusing RTD (positive temp coefficient, linear metal) with Thermistor (negative temp coefficient, non-linear semiconductor).",
        "textbookRef": "Sawhney Ch. 25, Kalsi Ch. 13",
        "assessmentQuestion": "Calculate delta R for GF = 2.1, R = 350 ohms, strain = 1000 microstrain."
      }
    },
    {
      "id": "EE2011_L36",
      "lectureNum": 36,
      "unit": "Unit 6: Digital Instruments & Transducers",
      "title": "Piezoelectric Transducers, Thermocouples, Photoelectric Transducers, and Smart Sensors in Industry 4.0",
      "duration": "50 Minutes",
      "timeBreakdown": {
        "intro": "0-10 min: Review of prerequisites & core concept introduction for Piezoelectric Transducers, Thermocouples, Photoelectric Transducers, and Smart Sensors in Industry 4.0",
        "theory": "10-30 min: Derivation and mathematical formulation of Piezoelectric Transducers, Thermocouples, Photoelectric Transducers, and Smart Sensors in Industry 4.0",
        "numerical": "30-40 min: Solved engineering numerical problem with step-by-step calculations",
        "discussion": "40-50 min: Pedagogical misconception breakdown & student Q&A"
      },
      "studentNotes": {
        "keyConcepts": "Advanced sensors: Piezoelectric charge generator q = d F, Thermocouple Seebeck effect E = a Delta T + b (Delta T)^2, Photodiode/Phototransistor, Smart Sensors with embedded ADC, microcontrollers, and IoT protocols (MQTT, Modbus).",
        "equations": [
          "q = d \\cdot F = d \\cdot A p",
          "e_o = \\frac{q}{C} = \\frac{d F}{C}",
          "E_{\\text{Seebeck}} = \\alpha (T_1 - T_2)"
        ],
        "derivation": "Derivation of piezoelectric voltage output e_o = q / C = (d F) / (eps A / t) = g p t from piezoelectric charge coefficient d and voltage sensitivity g.",
        "solvedProblem": {
          "statement": "A quartz piezoelectric crystal has charge sensitivity d = 2.0 pC/N and capacitance C = 300 pF. Calculate generated charge q and output voltage e_o when subjected to dynamic force F = 150 N.",
          "solution": "Generated Charge q = d * F = 2.0 pC/N * 150 N = 300 pC = 300\\times 10^{-12} C. Generated Output Voltage e_o = q / C = 300 pC / 300 pF = 1.0 V."
        }
      },
      "teacherGuide": {
        "learningObjectives": [
          "Derive piezoelectric voltage output equation e_o = q/C",
          "Explain Seebeck effect in Thermocouples and Smart Sensor Industry 4.0 integration"
        ],
        "whiteboardPlan": "Left: Piezoelectric Crystal & Thermocouple Schematics | Center: Charge Density Calculus Proof | Right: Solved Piezoelectric Force Problem",
        "misconceptions": "Attempting to measure static DC force with piezoelectric transducers (piezoelectric charge leaks away rapidly, suitable only for dynamic force/vibration).",
        "textbookRef": "Sawhney Ch. 25, Doebelin Ch. 4",
        "assessmentQuestion": "Calculate q for d = 2.5 pC/N and F = 200 N."
      }
    }
  ]
};
