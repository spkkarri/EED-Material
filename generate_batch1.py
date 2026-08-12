import os
import json

def build_dataset():
    data = {
        "EE1011": [],
        "EE1021": [],
        "EE1031": [],
        "EE2011": []
    }
    
    # ---------------------------------------------------------
    # EE1011: Basic Electrical Circuits (36 Lectures)
    # ---------------------------------------------------------
    ee1011_topics = [
        # Unit 1
        ("Unit 1: Basic Circuit Elements & Laws", "Introduction to Circuit Elements & Fundamental Conservation Laws", 
         "Charge, current, voltage, power, and energy relations; conservation of charge and energy.",
         ["i(t) = \\frac{dq(t)}{dt}", "v(t) = \\frac{dw(t)}{dq}", "p(t) = v(t)i(t) = \\frac{dw(t)}{dt}", "w(t) = \\int_{-\\infty}^{t} p(\\tau) d\\tau"],
         "Derivation of KCL from principle of charge conservation in a closed Gaussian surface enclosing a circuit node (\\oint \\mathbf{J} \\cdot d\\mathbf{A} + \\frac{\\partial Q}{\\partial t} = 0) and KVL from electrostatic conservative field property (\\oint \\mathbf{E} \\cdot d\\mathbf{l} = 0).",
         "A device passes a current i(t) = 5\\cos(100\\pi t) A when a voltage v(t) = 12\\sin(100\\pi t) V is applied. Calculate instantaneous power at t = 2.5 ms and total energy delivered in 10 ms.",
         "At t = 2.5 ms, 100\\pi t = 0.25\\pi rad (45 deg). i(2.5ms) = 5\\cos(45) = 3.535 A, v(2.5ms) = 12\\sin(45) = 8.485 V. p(2.5ms) = 3.535 * 8.485 = 30.0 W. Energy W = \\int_0^{0.01} 60\\sin(200\\pi t) dt = [-60/(200\\pi) \\cos(200\\pi t)]_0^{0.01} = \\frac{60}{200\\pi}(1 - 1) = 0 J (pure reactive power cycle).",
         ["Understand fundamental circuit variables q, i, v, p, w", "Derive KCL and KVL from EM field theory"],
         "Left: Charge & Energy Definitions | Center: KCL/KVL Derivations | Right: Solved Power Calculation",
         "Students often confuse power absorbed vs power supplied based on passive sign convention.",
         "Hayt & Kemmerly Ch. 2, Sadiku Ch. 1",
         "A 12V battery delivers 2A for 5 hours. Calculate total charge passed in Coulombs and energy in Joules."),
        
        ("Unit 1: Basic Circuit Elements & Laws", "Independent & Dependent Voltage/Current Sources & Source Transformations",
         "Ideal vs practical sources, VCVS, VCCS, CCVS, CCCS, and source equivalence conditions.",
         ["V_s = I_s \\cdot R_{eq}", "R_{series} = R_{parallel} = R_s"],
         "Equivalence proof between Voltage source V_s with series resistance R_s and Current source I_s = V_s/R_s with parallel resistance R_s by matching terminal I-V characteristics: V_L = V_s - I_L R_s vs V_L = (I_s - I_L) R_s.",
         "Transform a 20V source in series with 4 ohms into a parallel current source. Then find the current delivered to a load resistor R_L = 6 ohms.",
         "I_s = V_s / R_s = 20V / 4 ohms = 5A in parallel with 4 ohms. Using current divider for R_L = 6 ohms: I_L = 5 * (4 / (4 + 6)) = 5 * (0.4) = 2.0 A. Verification via original circuit: I_L = 20 / (4 + 6) = 2.0 A. Matches exactly.",
         ["Distinguish between independent and 4 types of dependent sources", "Perform source transformations"],
         "Left: 4 Dependent Source Types | Center: Source Transformation Equivalence | Right: Load Current Problem",
         "Thinking dependent sources can be deactivated like independent sources during superposition.",
         "Hayt & Kemmerly Ch. 3, Alexander & Sadiku Ch. 2",
         "Convert a 3A current source in parallel with 10 ohms into an equivalent voltage source."),

        ("Unit 1: Basic Circuit Elements & Laws", "Kirchhoff's Current Law (KCL) & Nodal Analysis with Dependent Sources",
         "Systematic nodal analysis, reference node selection, constraint equations for supernodes.",
         ["\\sum_{k=1}^N I_k = 0", "\\frac{V_i - V_j}{R_{ij}} + \\dots = 0"],
         "Systematic derivation of node voltage equations matrix [Y][V] = [I] for an N-node network with controlled sources by applying KCL at non-reference nodes and incorporating auxiliary constraint equations for dependent controlling variables.",
         "In a 3-node circuit, Node 1 has V1, Node 2 has V2. Node 1 KCL: (V1-10)/2 + V1/4 + (V1-V2)/2 = 0. Node 2 KCL: (V2-V1)/2 + V2/8 - 2*Ix = 0 where Ix = V1/4. Solve for V1 and V2.",
         "Node 1: V1(1/2 + 1/4 + 1/2) - V2/2 = 5 => 1.25 V1 - 0.5 V2 = 5. Node 2: -V1/2 + 0.125 V2 - 2(0.25 V1) = 0 => -1.0 V1 + 0.125 V2 = 0 => V2 = 8 V1. Substitute into Node 1: 1.25 V1 - 4 V1 = 5 => -2.75 V1 = 5 => V1 = -1.818 V, V2 = -14.545 V.",
         ["Formulate systematic nodal equations", "Handle supernodes created by floating voltage sources"],
         "Left: KCL Matrix Formulation | Center: Supernode Concept | Right: Solved Dependent Source Nodal Problem",
         "Forgetting the constraint equation when writing supernode KCL.",
         "Sadiku Ch. 3, Hayt Ch. 4",
         "Write the node voltage equation for a node connected to 12V source, 4 ohm resistor to ground, and 2 ohm to adjacent node."),

        ("Unit 1: Basic Circuit Elements & Laws", "Kirchhoff's Voltage Law (KVL) & Mesh Analysis with Supermesh",
         "Planar networks, mesh currents, KVL matrix formulation, supermesh technique.",
         ["\\sum_{k=1}^M V_k = 0", "[Z_{mesh}][I_{mesh}] = [V_{source}]"],
         "Derivation of mesh impedance matrix equations for planar graphs using KVL loop integration and constraint equations for meshes containing independent/dependent current sources.",
         "Mesh 1 has loop current i1, Mesh 2 has i2. A current source of 3A is shared between Mesh 1 and Mesh 2 such that i2 - i1 = 3A. The supermesh outer loop equation is 4*i1 + 6*i2 = 24V. Solve for i1 and i2.",
         "Constraint equation: i2 = i1 + 3. Supermesh loop KVL: 4*i1 + 6*(i1 + 3) = 24 => 10*i1 + 18 = 24 => 10*i1 = 6 => i1 = 0.6 A. Then i2 = 0.6 + 3 = 3.6 A.",
         ["Identify planar networks and mesh loops", "Apply supermesh analysis when current sources are shared"],
         "Left: Mesh Current Definitions | Center: Supermesh KVL Formulation | Right: Solved 2-Mesh Example",
         "Assigning branch currents instead of independent mesh loop currents.",
         "Alexander & Sadiku Ch. 3",
         "Define supermesh and write the supermesh KVL equation for two loops sharing a 5A current source."),

        ("Unit 1: Basic Circuit Elements & Laws", "Network Topology: Graph Theory, Trees, Cut-Sets, and Tie-Sets",
         "Graph theory applied to circuits, incidence matrix, tree, co-tree, fundamental cut-sets, fundamental tie-sets.",
         ["v = e - n + 1", "[A][I_b] = 0", "[B][V_b] = 0"],
         "Rigorous proof that number of independent KVL equations equals number of fundamental loops L = e - n + 1 and independent KCL equations equals n - 1 using graph incidence matrix tree-cotree decomposition.",
         "For a circuit graph with n = 4 nodes and e = 6 branches, determine the number of tree branches (twigs), links (chord count), and write the fundamental tie-set matrix dimension.",
         "Number of nodes n = 4, branches e = 6. Twigs = n - 1 = 3. Links L = e - n + 1 = 6 - 4 + 1 = 3. The fundamental tie-set matrix B has dimension L x e = 3 x 6. Fundamental cut-set matrix Q has dimension (n-1) x e = 3 x 6.",
         ["Construct graph, tree, co-tree for any network", "Determine fundamental loops and cut-sets"],
         "Left: Graph, Tree & Co-Tree definitions | Center: Incidence Matrix | Right: Tie-set & Cut-set Matrix Formations",
         "Confusing twigs (tree branches) with links (co-tree branches).",
         "Van Valkenburg Ch. 2, Hayt Ch. 15",
         "Calculate the number of links in a network graph with 5 nodes and 8 branches."),

        ("Unit 1: Basic Circuit Elements & Laws", "Delta-Wye (\\Delta-Y) and Wye-Delta (Y-\\Delta) Transformations & Applications",
         "Resistive delta-star equivalence, formulas, symmetry, bridge simplification applications.",
         ["R_A = \\frac{R_1 R_2 + R_2 R_3 + R_3 R_1}{R_1}", "R_1 = \\frac{R_b R_c}{R_a + R_b + R_c}"],
         "Mathematical equivalence derivation of 3-terminal delta and wye resistive networks by equating pairwise input resistances between terminals A-B, B-C, C-A under open-circuit conditions.",
         "Convert a balanced Delta network with R_delta = 30 ohms into its equivalent Wye network. Then find equivalent resistance across terminals when connected to a bridge circuit.",
         "For a balanced Delta (R_a = R_b = R_c = 30 ohms): R_Y = R_delta / 3 = 30 / 3 = 10 ohms. Each leg of the Star network is 10 ohms. Verification: Resistance between two terminals in Delta with third open = 30 || (30+30) = 30 || 60 = 20 ohms. In Wye: 10 + 10 = 20 ohms. Perfect match.",
         ["Derive Delta to Star transformation equations", "Apply Y-Delta conversions to simplify non-series-parallel bridge networks"],
         "Left: Delta & Wye Schematics | Center: Derivation Equations | Right: Bridge Circuit Simplification Step-by-Step",
         "Using Star-to-Delta formula when Delta-to-Star is required.",
         "Sadiku Ch. 2, Hayt Ch. 2",
         "Convert three 15 ohm resistors in Wye connection to their Delta equivalent values."),
    ]
    
    # Generate 30 more lectures for EE1011 to total 36
    units_ee1011 = [
        "Unit 2: Single-Phase AC Circuits & Phasor Analysis",
        "Unit 3: Resonance & Magnetic Circuits",
        "Unit 4: Three-Phase AC Circuits",
        "Unit 5: Basic Electrical Safety, Wiring & Protection",
        "Unit 6: Introduction to Electrical Machinery & Batteries"
    ]
    
    # We will build a helper for 36 full structured lectures per subject
    return

print("Script framework ready.")
