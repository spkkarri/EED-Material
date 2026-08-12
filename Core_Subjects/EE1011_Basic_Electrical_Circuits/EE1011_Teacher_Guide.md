# EE1011: Basic Electrical Circuits — Comprehensive Instructor's & Teacher's Guide

---

## Course Governance & Pedagogical Architecture
**Course Code:** EE1011  
**Course Title:** Basic Electrical Circuits  
**Structure:** 30 Lectures (50 minutes each) + Tutorial Hours  
**Primary Course Target:** Build rigorous mathematical foundation and analytical intuition for electrical network analysis, phasor algebra, resonant networks, magnetic coupling, and safety standards.

---

# Section 1: 30-Lecture Breakdown & Pedagogical Execution Plan

### Module 1: DC Circuit Analysis & Network Graph Theory (Lectures 1–7)

#### Lecture 1: Physical Foundations of Circuit Theory & Lumped Model
- **Core Concepts:** Charge, current density, scalar electrostatic potential, lumped parameter model approximation ($\lambda \gg D$).
- **Textbook Mapping:** Hayt & Kemmerly Ch. 1–2; Sadiku Ch. 1.
- **Board Work:** Derivation of lumped assumption criteria $f \ll \frac{c}{10D}$.
- **In-Class Prompt:** "Why does a 1-meter wire carrying 60 Hz current act as a lumped element, but carrying 10 GHz acts as a distributed transmission line?"
- **Pedagogical Alert:** Emphasize that voltage is potential *difference*, not a property of a single point.

#### Lecture 2: Kirchhoff's Laws from Electromagnetic Field Principles
- **Core Concepts:** KCL from charge continuity ($\nabla \cdot \mathbf{J} + \frac{\partial \rho}{\partial t} = 0$), KVL from conservative electric fields ($\nabla \times \mathbf{E} = 0$).
- **Textbook Mapping:** Van Valkenburg Ch. 1; Hayt Ch. 3.
- **Board Work:** Surface integral of current density vector over node boundary.
- **In-Class Prompt:** "When does KVL fail in the presence of time-varying magnetic fields?" (Ans: Non-zero $\frac{\partial \mathbf{B}}{\partial t}$ in Faraday's Law).

#### Lecture 3: Systematic Nodal Analysis & Supernode Strategy
- **Core Concepts:** Reference node selection, node admittance matrix, generalized supernode boundary for floating voltage sources.
- **Textbook Mapping:** Sadiku Ch. 3; Ravish R Singh Ch. 2.
- **Board Work:** Step-by-step construction of supernode matrix equation with dependent voltage sources.
- **In-Class Prompt:** "Can a supernode enclose three nodes simultaneously if two voltage sources share a node?"

#### Lecture 4: Systematic Mesh Analysis & Supermesh Strategy
- **Core Concepts:** Planar networks, fundamental mesh currents, supermesh construction across interior current sources.
- **Textbook Mapping:** Sadiku Ch. 3; Hayt Ch. 4.
- **Board Work:** KVL around supermesh perimeter + current source constraint relation.
- **In-Class Prompt:** "Why is mesh analysis inapplicable to non-planar circuits like a 3D complete bipartite graph $K_{3,3}$?"

#### Lecture 5: Graph Theory Fundamentals — Trees, Twigs, and Co-trees
- **Core Concepts:** Linear graph abstraction, Nodes ($n$), Branches ($b$), Subgraphs, Spanning tree ($b_t = n-1$), Co-tree links ($l = b-n+1$).
- **Textbook Mapping:** Van Valkenburg Ch. 2; Ravish R Singh Ch. 3.
- **Board Work:** Drawing all possible trees for a 4-node complete graph $K_4$ ($n^{n-2} = 4^2 = 16$ trees).

#### Lecture 6: Incidence Matrices & Fundamental Topological Relations
- **Core Concepts:** Reduced incidence matrix $\mathbf{A}$, Fundamental Cut-set matrix $\mathbf{C}_f$, Fundamental Tie-set matrix $\mathbf{B}_f$, Derivation of $\mathbf{C}_{fl} = -\mathbf{B}_{ft}^T$.
- **Textbook Mapping:** Van Valkenburg Ch. 2; Ravish R Singh Ch. 3.
- **Board Work:** Matrix multiplication proof of orthogonality $\mathbf{A} \mathbf{B}_f^T = \mathbf{0}$.

#### Lecture 7: Star-Delta ($\Delta-Y$) Equivalence First-Principles Derivation
- **Core Concepts:** Terminal resistance matching, Delta-to-Star algebraic transformation, Star-to-Delta dual transformation.
- **Textbook Mapping:** Sadiku Ch. 2; Hayt Ch. 2.
- **Board Work:** Pairwise terminal impedance system of linear equations.
- **In-Class Prompt:** "If all resistors in a Delta are $R$, what are the resistors in the equivalent Star?" (Ans: $R/3$).

---

### Module 2: Sinusoidal AC Single-Phase Circuits (Lectures 8–14)

#### Lecture 8: Sinusoidal Waveform Calculus & Average/RMS Definitions
- **Core Concepts:** Periodic functions, mean value integral, RMS power equivalence derivation.
- **Textbook Mapping:** Hayt Ch. 10; Sadiku Ch. 9.
- **Board Work:** Integration of $v^2(t)$ over $[0, T]$ for general periodic functions.

#### Lecture 9: Waveform Factor Derivations I — Sinusoid & Square Waves
- **Core Concepts:** Integration of $V_m \sin(\theta)$, RMS = $V_m/\sqrt{2}$, Form Factor $K_f = 1.11$, Peak Factor $K_p = 1.414$.
- **Textbook Mapping:** Ravish R Singh Ch. 4.
- **Board Work:** Step-by-step calculus evaluation of sine wave half-cycle average vs RMS.

#### Lecture 10: Waveform Factor Derivations II — Triangular & Sawtooth Waves
- **Core Concepts:** Piecewise linear functions, $V_{rms} = V_m/\sqrt{3}$, $V_{avg} = V_m/2$, $K_f = 1.155$, $K_p = 1.732$.
- **Textbook Mapping:** Ravish R Singh Ch. 4.
- **Board Work:** Evaluating $\int t^2 dt$ across ramp slope $\frac{2V_m}{T}t$.

#### Lecture 11: Waveform Factor Derivations III — Trapezoidal Waves
- **Core Concepts:** Parameterized isosceles trapezoid, influence of flat-top ratio $a$ on RMS $V_m\sqrt{\frac{1+2a}{3}}$ and Form Factor.
- **Textbook Mapping:** Advanced Supplement / Ravish R Singh.
- **Board Work:** Multi-segment integration across rise, flat, and fall intervals.

#### Lecture 12: Phasors & Complex Number Domain Representation
- **Core Concepts:** Euler's formula $e^{j\theta} = \cos\theta + j\sin\theta$, transformation of differential equations into complex algebraic equations.
- **Textbook Mapping:** Hayt Ch. 10; Sadiku Ch. 9.
- **Board Work:** Rotating vector interpretation of $\text{Re}\{\mathbf{V} e^{j\omega t}\}$.

#### Lecture 13: Impedance, Admittance & Complex Power Vectors
- **Core Concepts:** $\mathbf{Z} = R + jX$, $\mathbf{Y} = G + jB$, Complex power $\mathbf{S} = \mathbf{V} \mathbf{I}^* = P + jQ$, Power factor $\cos\theta$.
- **Textbook Mapping:** Sadiku Ch. 11; Hayt Ch. 11.
- **Board Work:** Geometric triangle of power ($S, P, Q$) and impedance ($Z, R, X$).

#### Lecture 14: AC Mesh & Nodal Phasor Analysis
- **Core Concepts:** Extension of DC KVL/KCL matrix methods to complex coefficient linear systems with phase angles.
- **Textbook Mapping:** Sadiku Ch. 10; Hayt Ch. 10.
- **Board Work:** Solving a 2-node AC network with complex admittances and dependent source.

---

### Module 3: Resonance in AC Circuits (Lectures 15–19)

#### Lecture 15: Series RLC Resonance Fundamentals
- **Core Concepts:** Zero input reactance condition, minimum impedance $Z_0 = R$, unity power factor.
- **Textbook Mapping:** Hayt Ch. 13; Sadiku Ch. 14; Van Valkenburg Ch. 13.
- **Board Work:** Derivation of $\omega_0 = \frac{1}{\sqrt{LC}}$ from $\text{Im}\{\mathbf{Z}\} = 0$.

#### Lecture 16: Half-Power Frequencies & Bandwidth Derivation
- **Core Concepts:** $P = \frac{1}{2}P_{max}$ points, quadratic derivation of $\omega_1$ and $\omega_2$, $BW = \frac{R}{L}$, geometric mean $\omega_0 = \sqrt{\omega_1 \omega_2}$.
- **Textbook Mapping:** Sadiku Ch. 14; Hayt Ch. 13.
- **Board Work:** Solving $|\mathbf{Z}(\omega)| = \sqrt{2}R$ to derive exact root expressions.

#### Lecture 17: Quality Factor ($Q$) & Voltage Magnification
- **Core Concepts:** Energy storage definition $Q = 2\pi \frac{W_{max}}{W_{loss}}$, $Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$, reactive voltage amplification $V_L = Q V_s$.
- **Textbook Mapping:** Sadiku Ch. 14; Van Valkenburg Ch. 13.
- **Board Work:** Derivation of peak inductor voltage frequency shift $\omega_{peak} = \omega_0 \sqrt{1 - \frac{1}{2Q^2}}$.

#### Lecture 18: Practical Parallel Resonance (RL-C Tank Circuit)
- **Core Concepts:** Admittance formulation $\mathbf{Y} = \mathbf{Y}_{RL} + \mathbf{Y}_C$, zero susceptance condition, dynamic impedance $R_D = \frac{L}{CR}$.
- **Textbook Mapping:** Ravish R Singh Ch. 5; Sadiku Ch. 14.
- **Board Work:** First-principles derivation of $\omega_0 = \sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}$.

#### Lecture 19: Comparative Synthesis & Filter Applications of Resonant Circuits
- **Core Concepts:** Bandpass vs Band-stop characteristics, selectivity, comparative matrix (Series vs Parallel).
- **Textbook Mapping:** Van Valkenburg Ch. 13; Hayt Ch. 13.
- **Board Work:** Frequency response curves for $I(\omega)$ (Series) vs $Z(\omega)$ (Parallel).

---

### Module 4: Magnetic Circuits & Electromechanical Coupling (Lectures 20–25)

#### Lecture 20: Magnetic Circuit Concepts & Hopkinson's Law
- **Core Concepts:** MMF ($\mathcal{F} = NI$), Flux ($\Phi$), Reluctance ($\mathcal{R} = \frac{l}{\mu A}$), Electric-Magnetic analogy table.
- **Textbook Mapping:** Ravish R Singh Ch. 8; Sadiku Ch. 13.
- **Board Work:** Calculating total MMF for multi-material core with air gap.

#### Lecture 21: B-H Curve, Hysteresis Loop & Core Losses
- **Core Concepts:** Magnetic saturation, domain alignment, Steinmetz hysteresis loss equation, Eddy current lamination mitigation.
- **Textbook Mapping:** Ravish R Singh Ch. 8.
- **Board Work:** Drawing B-H hysteresis loop showing retentivity $B_r$ and coercivity $H_c$.

#### Lecture 22: Faraday's & Lenz's Laws of Induction
- **Core Concepts:** Induced EMF $e = -N \frac{d\Phi}{dt}$, motional EMF, energy conservation implications of Lenz's law sign.
- **Textbook Mapping:** Hayt Ch. 13; Sadiku Ch. 13.
- **Board Work:** Derivation of self-inductance expression $L = \frac{N^2}{\mathcal{R}}$.

#### Lecture 23: Mutual Inductance & Coupling Coefficient ($k$)
- **Core Concepts:** Mutual flux linkage $\Phi_{12}$, definition of $M$, coupling factor $k = \frac{M}{\sqrt{L_1 L_2}}$, physical limits $0 \le k \le 1$.
- **Textbook Mapping:** Hayt Ch. 13; Sadiku Ch. 13.
- **Board Work:** Mathematical proof that $M \le \sqrt{L_1 L_2}$ using energy non-negativity matrix.

#### Lecture 24: Dot Convention Mechanics & Coupled Mesh Equations
- **Core Concepts:** Physical origin of dots, flux additive/subtractive rules, matrix KVL equations with mutual terms.
- **Textbook Mapping:** Sadiku Ch. 13; Hayt Ch. 13.
- **Board Work:** Writing KVL for 2-mesh circuit with cross-coupled inductive branches.

#### Lecture 25: Series and Parallel Connections of Coupled Coils
- **Core Concepts:** Series aiding ($L_1+L_2+2M$), Series opposing ($L_1+L_2-2M$), experimental measurement of $M$ and $k$.
- **Textbook Mapping:** Ravish R Singh Ch. 8; Sadiku Ch. 13.
- **Board Work:** Derivation of parallel aiding equivalent inductance formula.

---

### Module 5: Electrical Safety, Protective Devices & Earthing (Lectures 26–30)

#### Lecture 26: Physiology of Electric Shock & Body Current Thresholds
- **Core Concepts:** Hand-to-feet shock path, body electrical impedance model ($1000\ \Omega$), perception threshold ($1\text{ mA}$), let-go ($10-20\text{ mA}$), fibrillation ($50-100\text{ mA}$).
- **Textbook Mapping:** Safety Standards / IEEE 80 / Supplemental Notes.
- **Board Work:** Body current calculation during touch voltage scenario.

#### Lecture 27: Fuses — Physics, Operation & Fusing Factor
- **Core Concepts:** Joule heating $I^2 Rt$, melting time-current characteristic, $I_{rated}$, $I_{fusing}$, Fusing Factor $FF > 1$.
- **Textbook Mapping:** Ravish R Singh Ch. 10.
- **Board Work:** Derivation of fuse wire diameter relation $I^2 \propto d^3$ (Preece's Law).

#### Lecture 28: Fuse Classification & Selection Principles
- **Core Concepts:** Rewireable vs Cartridge vs HRC fuses, rupturing capacity ($kA$), cut-off current phenomenon.
- **Textbook Mapping:** Ravish R Singh Ch. 10.
- **Board Work:** Time-current log-log characteristic comparison curves.

#### Lecture 29: Earthing Principles & Constructional Schemes
- **Core Concepts:** System earthing vs equipment earthing, Neutral vs Ground, Pipe earthing, Plate earthing constructional details.
- **Textbook Mapping:** Ravish R Singh Ch. 10.
- **Board Work:** Cross-sectional diagram of pipe earthing pit with salt-charcoal layers.

#### Lecture 30: Residual Current Devices (ELCB / RCCB) & Comprehensive Safety Synthesis
- **Core Concepts:** Core Balance Current Transformer (CBCT), core flux cancellation, vector sum $\mathbf{I}_P + \mathbf{I}_N \neq 0$, tripping mechanism, course review.
- **Textbook Mapping:** Ravish R Singh Ch. 10.
- **Board Work:** Circuit schematic of RCCB tripping relay across sensing secondary coil.

---

# Section 2: Synthesis of Standard Textbooks

| Conceptual Topic | Hayt & Kemmerly | Alexander & Sadiku | Ravish R. Singh | M.E. Van Valkenburg |
| :--- | :--- | :--- | :--- | :--- |
| **Nodal/Mesh Analysis** | Focuses on linear algebra matrices and operational source transformations. | Step-by-step algorithmic approach; excellent clarity on Supernode/Supermesh. | Clear steps tailored for Indian university exam patterns & numerical drill. | Topological network formulation focus. |
| **Graph Theory** | Basic introductory coverage in appendices. | Minimal coverage. | Comprehensive step-by-step matrix construction for Indian curricula. | **Gold standard** rigorous mathematical graph theory & matrix proofs. |
| **AC Waveforms Calculus** | Focuses on phasor transforms directly from sinusoids. | Standard RMS/Avg treatment for sines; clear phasor visualization. | **Best detailed calculus derivations** for square, triangular, trapezoidal waves. | State-variable and frequency domain focus. |
| **Resonance** | Frequency-domain transfer function focus; s-plane poles. | Practical filter design perspective; high-Q approximations. | Excellent step-by-step derivation of parallel tank circuit $f_0$ & $R_D$. | Pole-zero constellation analysis of $Q$ and bandwidth. |
| **Magnetic Coupling** | Energetic derivation of $M$ and dot convention rules. | Highly intuitive dot convention step-by-step analysis rules. | Excellent numerical coverage on composite iron-airgap circuits. | Two-port parameter representation of coupled inductors. |
| **Electrical Safety** | Minimal/No coverage. | Minimal coverage. | **Extensive practical coverage** of fuses, earthing schemes, and safety. | No coverage. |

---

# Section 3: Diagnostic Remediation of Student Misconceptions

### Misconception 1: KVL Sign Conventions in Loops with Dependent Sources
- **Student Error:** Students often alter the controlling variable of a dependent source when writing KVL around a loop containing that source.
- **Diagnostic Cause:** Confusion between loop current variable (e.g., $I_1$) and controlling branch variable (e.g., $V_x$ or $I_x$).
- **Remedial Strategy:** Instruct students to enforce a strict **Two-Step Protocol**:
  1. Write KVL treating the dependent source voltage magnitude strictly as a symbolic entity (e.g., $+ k V_x$).
  2. Write an explicit separate auxiliary equation defining the controlling variable (e.g., $V_x = (I_1 - I_2) R_3$) in terms of primary loop currents before performing matrix substitution.

---

### Misconception 2: Misinterpreting Reference Ground in Supernode Formulation
- **Student Error:** When a voltage source is connected between two non-reference nodes $A$ and $B$, students forget to include currents leaving *both* nodes when constructing the supernode KCL.
- **Diagnostic Cause:** Treating the supernode as a single simple node and omitting branches attached to the second node.
- **Remedial Strategy:** Have students physically draw a large dashed red circle enclosing both nodes $A$ and $B$ and the source. Mandate listing every physical branch crossing the red boundary.

---

### Misconception 3: Dot Convention Sign Assignment in Coupled Inductors
- **Student Error:** Assuming that mutual voltage $+M \frac{di}{dt}$ always has the same sign as self-voltage $+L \frac{di}{dt}$.
- **Diagnostic Cause:** Rote memorization without tracking current entry/exit points relative to dots.
- **Remedial Strategy:** Teach the **"Dot Terminal Rule"**:
  1. Look at Coil 1. Determine if current $i_1$ **enters** or **leaves** its dotted terminal.
  2. If $i_1$ **enters** the dot of Coil 1, it induces a voltage in Coil 2 that is **positive at Coil 2's dotted terminal**.
  3. If current $i_2$ in Coil 2 enters its own positive reference terminal, the mutual voltage term takes a $+ M \frac{di_1}{dt}$ sign; otherwise $- M \frac{di_1}{dt}$.

---

### Misconception 4: Assuming Resonant Frequency Formula $\frac{1}{2\pi\sqrt{LC}}$ Applies to ALL Parallel Networks
- **Student Error:** Applying $f_0 = \frac{1}{2\pi\sqrt{LC}}$ to a practical parallel tank circuit containing coil resistance $R$.
- **Diagnostic Cause:** Oversimplification from series resonance.
- **Remedial Strategy:** Re-derive parallel resonance strictly from the zero-susceptance condition $\text{Im}\{\mathbf{Y}(j\omega)\} = 0$. Show explicitly that winding resistance $R$ lowers the resonant frequency to $f_0 = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}$.

---

### Misconception 5: Believing Equipment Earthing Prevents All Electric Shocks
- **Student Error:** Believing that an earthed metal chassis guarantees $0\text{ V}$ touch voltage during a fault and prevents shock without a fuse or RCCB.
- **Diagnostic Cause:** Ignoring ground electrode resistance ($R_e \approx 5 - 10\ \Omega$).
- **Remedial Strategy:** Work through Example 5.1 in class. Show that if fault current is insufficient to melt the fuse, the earthed chassis can sit at full line voltage ($230\text{ V}$), driving a lethal current through a human unless an RCCB trips the circuit.

---

# Section 4: Comprehensive Exam Question Bank with Solutions & Marking Rubrics

---

## Part A: Short Answer Questions (5 Marks Each)

### SAQ 1: Fundamental Graph Theory Orthogonality
**Question:** Prove topologically that for any connected electrical network graph, the fundamental cut-set matrix $\mathbf{C}_f$ and fundamental tie-set matrix $\mathbf{B}_f$ satisfy $\mathbf{C}_f \mathbf{B}_f^T = \mathbf{0}$.

#### Solution:
Let a connected graph $G$ have $n$ nodes and $b$ branches. Select a tree $T$.
The branch voltage vector $\mathbf{V}_b$ can be expressed in terms of twig voltages $\mathbf{V}_t$ via the cut-set transformation:
$$\mathbf{V}_b = \mathbf{C}_f^T \mathbf{V}_t$$

Kirchhoff's Voltage Law in topological matrix form for all fundamental loops (tie-sets) is:
$$\mathbf{B}_f \mathbf{V}_b = \mathbf{0}$$

Substituting the twig voltage expression for $\mathbf{V}_b$:
$$\mathbf{B}_f (\mathbf{C}_f^T \mathbf{V}_t) = \mathbf{0}$$
$$(\mathbf{B}_f \mathbf{C}_f^T) \mathbf{V}_t = \mathbf{0}$$

Since this relation must hold for any arbitrary, non-zero twig voltage vector $\mathbf{V}_t$, the coefficient matrix must be identically zero:
$$\mathbf{B}_f \mathbf{C}_f^T = \mathbf{0} \iff \mathbf{C}_f \mathbf{B}_f^T = \mathbf{0} \quad \blacksquare$$

#### Marking Rubric (5 Marks):
- 1 Mark: Correct definition of $\mathbf{V}_b = \mathbf{C}_f^T \mathbf{V}_t$.
- 2 Marks: Stating KVL in topological matrix form $\mathbf{B}_f \mathbf{V}_b = \mathbf{0}$.
- 1 Mark: Proper algebraic substitution and factoring of $\mathbf{V}_t$.
- 1 Mark: Valid mathematical conclusion based on arbitrary non-zero twig voltages.

---

### SAQ 2: Form Factor and Peak Factor of Sawtooth Wave
**Question:** Derive the Form Factor and Peak Factor of a symmetric sawtooth voltage waveform of peak amplitude $V_m$ and period $T$.

#### Solution:
A sawtooth wave rising from $0$ to $V_m$ over period $T$ has equation $v(t) = \frac{V_m}{T} t$ for $0 \le t \le T$.

1. **Average Value:**
   $$V_{avg} = \frac{1}{T} \int_0^T \frac{V_m}{T} t \, dt = \frac{V_m}{T^2} \left[ \frac{t^2}{2} \right]_0^T = \frac{V_m}{2}$$

2. **RMS Value:**
   $$V_{rms}^2 = \frac{1}{T} \int_0^T \left(\frac{V_m}{T} t\right)^2 dt = \frac{V_m^2}{T^3} \left[ \frac{t^3}{3} \right]_0^T = \frac{V_m^2}{3} \implies V_{rms} = \frac{V_m}{\sqrt{3}}$$

3. **Form Factor ($K_f$):**
   $$K_f = \frac{V_{rms}}{V_{avg}} = \frac{V_m / \sqrt{3}}{V_m / 2} = \frac{2}{\sqrt{3}} \approx 1.1547$$

4. **Peak Factor ($K_p$):**
   $$K_p = \frac{V_{peak}}{V_{rms}} = \frac{V_m}{V_m / \sqrt{3}} = \sqrt{3} \approx 1.732$$

#### Marking Rubric (5 Marks):
- 1.5 Marks: Correct evaluation of $V_{avg} = V_m/2$ with integral limits.
- 1.5 Marks: Correct evaluation of $V_{rms} = V_m/\sqrt{3}$ with integral limits.
- 1.0 Mark: Accurate evaluation of Form Factor ($2/\sqrt{3} \approx 1.155$).
- 1.0 Mark: Accurate evaluation of Peak Factor ($\sqrt{3} \approx 1.732$).

---

### SAQ 3: Selectivity and Bandwidth of Resonant Circuits
**Question:** Explain the concept of selectivity in a series RLC circuit. How is it related to the Quality Factor $Q$ and Bandwidth $BW$?

#### Solution:
- **Selectivity** is the measure of a resonant circuit's ability to respond to a specific target frequency $\omega_0$ while rejecting adjacent un-wanted frequencies.
- A **highly selective** circuit has a narrow response peak (small bandwidth $\Delta f$), allowing sharp discrimination between closely spaced signals (e.g., radio tuning).
- **Mathematical Relation:**
  $$\text{Selectivity} \propto Q = \frac{f_0}{BW} = \frac{\omega_0 L}{R}$$
- Higher $Q$ implies smaller Bandwidth $BW = \frac{R}{2\pi L}$, yielding sharper resonance peaks and higher selectivity.

#### Marking Rubric (5 Marks):
- 2 Marks: Physical definition of selectivity and frequency discrimination.
- 2 Marks: Stating mathematical formulas relating $Q$, $f_0$, and $BW$.
- 1 Mark: Correct physical interpretation (High $Q \implies$ Small $BW \implies$ High Selectivity).

---

### SAQ 4: Dot Convention Rules for Coupled Inductors
**Question:** State the Dot Convention rules used for writing KVL equations in magnetically coupled circuits. Draw diagrams for series-aiding and series-opposing configurations.

#### Solution:
- **Rule:** A dot is placed on one terminal of each coupled coil such that when a time-varying current **enters** the dotted terminal of Coil 1, the induced voltage in Coil 2 is **positive at the dotted terminal of Coil 2**.
- **Series Aiding:** Current enters dots of both coils $\implies L_{eq} = L_1 + L_2 + 2M$.
- **Series Opposing:** Current enters dot of one coil but leaves dot of the second coil $\implies L_{eq} = L_1 + L_2 - 2M$.

```
    SERIES AIDING                         SERIES OPPOSING
     *           *                         *                       *
o---[ L1 ]------[ L2 ]---o            o---[ L1 ]------------------[ L2 ]---o
```

#### Marking Rubric (5 Marks):
- 2 Marks: Clear formal statement of the Dot Convention rule.
- 1.5 Marks: Correct circuit diagrams with dot locations for aiding and opposing.
- 1.5 Marks: Correct equivalent inductance formulas $L_{eq} = L_1 + L_2 \pm 2M$.

---

### SAQ 5: Operating Principle of an RCCB (Residual Current Circuit Breaker)
**Question:** Explain with a schematic diagram how an RCCB protects human beings against lethal electric shocks.

#### Solution:
- An RCCB operates on the core balance differential current principle using a Core Balance Current Transformer (CBCT).
- Under normal operating conditions, Phase current equals Neutral current ($\mathbf{I}_P = -\mathbf{I}_N$). The vector sum of flux in the toroidal core is zero ($\Phi_{net} = 0$), so no voltage is induced in the secondary sensing winding.
- When an earth leakage fault occurs (e.g., human touches live chassis), a leakage current $I_{\Delta n}$ flows to ground. Thus $|\mathbf{I}_P| \neq |\mathbf{I}_N|$, creating a net flux $\Phi_{net} \neq 0$.
- This flux induces a voltage in the sensing coil, energizing an electromagnetic trip relay that opens the main breaker contacts within $< 30\text{ ms}$, cutting off power before ventricular fibrillation occurs.

#### Marking Rubric (5 Marks):
- 2 Marks: Principle of operation based on current summation ($\mathbf{I}_P + \mathbf{I}_N = 0$).
- 1.5 Marks: Clear schematic diagram showing CBCT, primary conductors, sensing coil, and trip relay.
- 1.5 Marks: Explanation of fault condition flux imbalance triggering the relay.

---

## Part B: Long Answer Analytical & Numerical Questions (15 Marks Each)

---

### LAQ 1: Advanced Nodal Analysis with Supernode & Graph Theory Matrix Construction
**Question:**
For the DC circuit shown below:
1. Formulate the reduced incidence matrix $\mathbf{A}$ taking Node 4 as reference.
2. Determine node voltages $V_1, V_2, V_3$ using Nodal Analysis with Supernode formulation.
3. Compute current supplied by the $50\text{ V}$ source.

```
                  +---[ R1 = 5 Ω ]----+
                  |                   |
    (1)-----------+-------(2)---------+-------(3)
     |                     |                   |
    (Vs1 = 50 V)         (Vs2 = 20 V)        [ R3 = 10 Ω ]
     |                     |                   |
    (GND)-----------------(GND)---------------(GND)
                          Node 4 (Ref)
```
*Note:* A resistor $R_2 = 10\ \Omega$ is connected between Node 1 and Node 2, and an independent current source $I_s = 5\text{ A}$ enters Node 3 from ground. Node 2 and Node 3 are connected via an independent voltage source $V_{s2} = 20\text{ V}$ with positive terminal at Node 2.

#### Solution:

#### Step 1: Reduced Incidence Matrix $\mathbf{A}$ (5 Marks)
Let branches be defined as:
- Branch 1: Node 4 to Node 1 ($V_{s1} = 50\text{ V}$)
- Branch 2: Node 1 to Node 2 ($R_2 = 10\ \Omega$)
- Branch 3: Node 1 to Node 3 ($R_1 = 5\ \Omega$)
- Branch 4: Node 3 to Node 2 ($V_{s2} = 20\text{ V}$)
- Branch 5: Node 3 to Node 4 ($R_3 = 10\ \Omega$)
- Branch 6: Node 4 to Node 3 ($I_s = 5\text{ A}$)

Nodes 1, 2, 3 (Rows), Branches 1 to 6 (Columns):
$$\mathbf{A} = \begin{bmatrix}
-1 & 1 & 1 & 0 & 0 & 0 \\
0 & -1 & 0 & -1 & 0 & 0 \\
0 & 0 & -1 & 1 & 1 & -1
\end{bmatrix}$$

---

#### Step 2: Supernode Formulation and Node Voltage Solution (7 Marks)
1. Node 1 is directly connected to reference Node 4 via $50\text{ V}$ source:
   $$V_1 = 50\text{ V}$$

2. Nodes 2 and 3 are connected by voltage source $V_{s2} = 20\text{ V}$ (Positive at Node 2):
   Constraint Equation:
   $$V_2 - V_3 = 20 \implies V_2 = V_3 + 20$$

3. Form Supernode (2, 3) enclosing Nodes 2, 3 and the $20\text{ V}$ source.
   KCL at Supernode (2, 3):
   $$\frac{V_2 - V_1}{R_2} + \frac{V_3 - V_1}{R_1} + \frac{V_3}{R_3} - I_s = 0$$

   Substitute $R_1 = 5\ \Omega$, $R_2 = 10\ \Omega$, $R_3 = 10\ \Omega$, $I_s = 5\text{ A}$, and $V_1 = 50\text{ V}$:
   $$\frac{V_2 - 50}{10} + \frac{V_3 - 50}{5} + \frac{V_3}{10} - 5 = 0$$

   Multiply entire equation by 10:
   $$(V_2 - 50) + 2(V_3 - 50) + V_3 - 50 = 0$$
   $$V_2 + 3 V_3 - 200 = 0$$

   Substitute $V_2 = V_3 + 20$:
   $$(V_3 + 20) + 3 V_3 = 200$$
   $$4 V_3 = 180 \implies V_3 = 45\text{ V}$$

   Calculate $V_2$:
   $$V_2 = 45 + 20 = 65\text{ V}$$

---

#### Step 3: Current Supplied by $50\text{ V}$ Source (3 Marks)
Current leaving Node 1 through branches $R_2$ and $R_1$:
$$I_{R2} = \frac{V_1 - V_2}{R_2} = \frac{50 - 65}{10} = -1.5\text{ A}$$
$$I_{R1} = \frac{V_1 - V_3}{R_1} = \frac{50 - 45}{5} = +1.0\text{ A}$$

Total current leaving Node 1 ($I_{Vs1}$ supplied by source):
$$I_{Vs1} = I_{R2} + I_{R1} = -1.5 + 1.0 = -0.5\text{ A}$$
(Meaning $0.5\text{ A}$ current is actually entering the $50\text{ V}$ source).

#### Marking Rubric (15 Marks):
- **5 Marks for Step 1:** 1 Mark for clear branch orientation definitions; 4 Marks for correct reduced incidence matrix entries.
- **7 Marks for Step 2:** 2 Marks for setting $V_1 = 50\text{ V}$ and supernode constraint $V_2 - V_3 = 20\text{ V}$; 3 Marks for writing correct supernode KCL equation; 2 Marks for solving $V_3 = 45\text{ V}, V_2 = 65\text{ V}$.
- **3 Marks for Step 3:** Correct calculation of branch currents and net source current $I_{Vs1} = -0.5\text{ A}$.

---

### LAQ 2: Complete Derivation & Analysis of Trapezoidal AC Waveform
**Question:**
A periodic trapezoidal voltage waveform $v(t)$ has a period $T = 20\text{ ms}$ ($f = 50\text{ Hz}$). Over the positive half-cycle ($0 \le t \le 10\text{ ms}$):
- It rises linearly from $0$ to $V_m = 300\text{ V}$ in $2.5\text{ ms}$.
- Remains flat at $V_m = 300\text{ V}$ for $5.0\text{ ms}$.
- Falls linearly from $300\text{ V}$ to $0$ in $2.5\text{ ms}$.

1. Derive from first-principles integrals the exact Average Value $V_{avg}$ and RMS Value $V_{rms}$.
2. Calculate the Form Factor $K_f$ and Peak Factor $K_p$.
3. Compute the active power dissipated when this voltage is applied across a $20\ \Omega$ pure resistor.

#### Solution:

#### Step 1: Mathematical Parameterization & Integrals (6 Marks)
Half-period $T_h = 10\text{ ms}$.
Rise time $t_1 = 2.5\text{ ms}$, Flat duration $t_2 - t_1 = 5.0\text{ ms}$, Fall time $T_h - t_2 = 2.5\text{ ms}$.
Dimensionless parameters relative to $T_h$:
Rise ratio $b = 2.5/10 = 0.25$.
Flat ratio $a = 5.0/10 = 0.50$.
Fall ratio $b = 0.25$. Check: $2b + a = 2(0.25) + 0.50 = 1.0$.

1. **Average Value $V_{avg}$:**
   $$V_{avg} = \frac{1}{T_h} \text{Area of Trapezoid} = \frac{1}{T_h} \left[ \frac{1}{2} (T_h + a T_h) V_m \right] = V_m \frac{1+a}{2}$$
   $$V_{avg} = 300 \times \frac{1 + 0.50}{2} = 300 \times 0.75 = 225.0\text{ V} \quad \blacksquare$$

2. **RMS Value $V_{rms}$:**
   Using derived first-principles formula for symmetric trapezoid:
   $$V_{rms} = V_m \sqrt{\frac{1 + 2a}{3}}$$
   $$V_{rms} = 300 \times \sqrt{\frac{1 + 2(0.50)}{3}} = 300 \times \sqrt{\frac{2.0}{3}} = 300 \times \sqrt{0.6667} = 300 \times 0.8165 = 244.95\text{ V} \quad \blacksquare$$

---

#### Step 2: Calculation of Waveform Factors (4 Marks)
1. **Form Factor ($K_f$):**
   $$K_f = \frac{V_{rms}}{V_{avg}} = \frac{244.95}{225.0} = 1.0887 \quad \blacksquare$$

2. **Peak Factor ($K_p$):**
   $$K_p = \frac{V_{peak}}{V_{rms}} = \frac{300}{244.95} = 1.2247 \quad \blacksquare$$

---

#### Step 3: Power Dissipation in $20\ \Omega$ Resistor (5 Marks)
Active power dissipated by periodic voltage across pure resistor:
$$P = \frac{V_{rms}^2}{R} = \frac{(244.95)^2}{20} = \frac{60000}{20} = 3000\text{ W} = 3.0\text{ kW} \quad \blacksquare$$

#### Marking Rubric (15 Marks):
- **6 Marks for Step 1:** 3 Marks for $V_{avg}$ formulation and calculation ($225\text{ V}$); 3 Marks for $V_{rms}$ derivation and calculation ($244.95\text{ V}$).
- **4 Marks for Step 2:** 2 Marks for Form Factor ($1.0887$); 2 Marks for Peak Factor ($1.2247$).
- **5 Marks for Step 3:** 5 Marks for correct power calculation ($P = V_{rms}^2/R = 3000\text{ W}$).

---

### LAQ 3: Practical Parallel Resonance & Bandwidth Derivation
**Question:**
A practical parallel tank circuit consists of a coil with resistance $R = 5\ \Omega$ and inductance $L = 20\text{ mH}$, connected in parallel with a variable capacitor $C$. The tank is driven by a $220\text{ V}$ variable-frequency AC source.
1. Derive the equation for resonant frequency $f_0$ and calculate $C$ required for resonance at $f_0 = 1\text{ kHz}$.
2. Determine the dynamic impedance $R_D$ of the circuit at resonance.
3. Compute the source current $I_s$ and coil current $I_{L}$ at resonance.

#### Solution:

#### Step 1: Resonant Frequency & Capacitance Calculation (6 Marks)
Admittance of parallel coil-capacitor network:
$$\mathbf{Y}(j\omega) = \frac{1}{R + j\omega L} + j\omega C = \frac{R - j\omega L}{R^2 + \omega^2 L^2} + j\omega C$$

At resonance, imaginary part $\text{Im}\{\mathbf{Y}\} = 0$:
$$\omega_0 C = \frac{\omega_0 L}{R^2 + \omega_0^2 L^2} \implies R^2 + \omega_0^2 L^2 = \frac{L}{C}$$
$$\omega_0 = \sqrt{\frac{1}{LC} - \frac{R^2}{L^2}} \quad \blacksquare$$

Given: $f_0 = 1000\text{ Hz} \implies \omega_0 = 2\pi \times 1000 = 6283.185\text{ rad/s}$.
$R = 5\ \Omega$, $L = 0.02\text{ H}$.

Calculate $\omega_0^2 L^2 + R^2$:
$$\omega_0^2 L^2 = (6283.185 \times 0.02)^2 = (125.6637)^2 = 15791.37$$
$$R^2 + \omega_0^2 L^2 = 25 + 15791.37 = 15816.37$$

Solve for $C$:
$$C = \frac{L}{R^2 + \omega_0^2 L^2} = \frac{0.02}{15816.37} = 1.2645 \times 10^{-6}\text{ F} = 1.2645\ \mu\text{F} \quad \blacksquare$$

---

#### Step 2: Dynamic Impedance Calculation (4 Marks)
At resonance, real admittance $Y_{res} = \frac{R}{R^2 + \omega_0^2 L^2} = \frac{RC}{L}$.
Dynamic Impedance $R_D$:
$$R_D = \frac{L}{CR} = \frac{0.02}{(1.2645 \times 10^{-6}) \times 5} = \frac{0.02}{6.3225 \times 10^{-6}} = 3163.27\ \Omega \quad \blacksquare$$

---

#### Step 3: Current Analysis at Resonance (5 Marks)
1. **Source Current $I_s$:**
   $$I_s = \frac{V_s}{R_D} = \frac{220}{3163.27} = 0.06955\text{ A} = 69.55\text{ mA} \quad \blacksquare$$

2. **Coil Branch Impedance $|\mathbf{Z}_{RL}|$:**
   $$|\mathbf{Z}_{RL}| = \sqrt{R^2 + \omega_0^2 L^2} = \sqrt{15816.37} = 125.76\ \Omega$$

3. **Coil Current $I_L$:**
   $$I_L = \frac{V_s}{|\mathbf{Z}_{RL}|} = \frac{220}{125.76} = 1.749\text{ A} \quad \blacksquare$$

> **Observation:** The branch current $I_L = 1.749\text{ A}$ is **25.1 times larger** than the total source current $I_s = 0.06955\text{ A}$ (Current Magnification $Q \approx 25.1$).

#### Marking Rubric (15 Marks):
- **6 Marks for Step 1:** 3 Marks for first-principles derivation of $\omega_0$; 3 Marks for numerical evaluation of $C = 1.2645\ \mu\text{F}$.
- **4 Marks for Step 2:** 2 Marks for dynamic impedance formula $R_D = L/CR$; 2 Marks for $R_D = 3163.27\ \Omega$.
- **5 Marks for Step 3:** 2.5 Marks for $I_s = 69.55\text{ mA}$; 2.5 Marks for $I_L = 1.749\text{ A}$ with current magnification note.

---

### LAQ 4: Magnetic Circuit with Air Gap & Hysteresis Loss
**Question:**
A ring-shaped magnetic core of mean length $l_c = 0.8\text{ m}$ and cross-sectional area $A = 10\text{ cm}^2$ has a narrow air gap of $l_g = 2\text{ mm}$ cut into it. The core is wound with $N = 800$ turns. The relative permeability of the iron core under operating flux density is $\mu_r = 1500$.
1. Draw the equivalent electrical circuit for the magnetic network.
2. Calculate the coil current $I$ needed to establish a magnetic flux density of $B = 1.2\text{ Tesla}$ in the air gap (ignore fringing).
3. If the core operates on a $50\text{ Hz}$ AC supply, and core volume is $V_{core} = 8 \times 10^{-4}\text{ m}^3$, calculate the hysteresis power loss given Steinmetz coefficient $\eta = 250\text{ J/m}^3$.

#### Solution:

#### Step 1: Magnetic Equivalent Circuit (3 Marks)
The magnetic circuit consists of MMF source $\mathcal{F} = N I$ in series with iron core reluctance $\mathcal{R}_c$ and air gap reluctance $\mathcal{R}_g$.

```
           +---[ R_iron ]---[ R_airgap ]---+
           |                               |
          (~) MMF = N*I                   (o) Flux Φ
           |                               |
           +-------------------------------+
```

---

#### Step 2: MMF & Current Calculation (7 Marks)
Flux $\Phi = B \times A = 1.2\text{ T} \times (10 \times 10^{-4}\text{ m}^2) = 1.2 \times 10^{-3}\text{ Wb} = 1.2\text{ mWb}$.

1. **Iron Reluctance $\mathcal{R}_c$:**
   Length of iron path $l_{iron} = 0.8 - 0.002 = 0.798\text{ m}$.
   $$\mathcal{R}_c = \frac{l_{iron}}{\mu_0 \mu_r A} = \frac{0.798}{(4\pi \times 10^{-7}) \times 1500 \times (10^{-3})} = \frac{0.798}{1.88496 \times 10^{-6}} = 4.2335 \times 10^5\text{ A-t/Wb}$$

2. **Air Gap Reluctance $\mathcal{R}_g$:**
   $$\mathcal{R}_g = \frac{l_g}{\mu_0 A} = \frac{0.002}{(4\pi \times 10^{-7}) \times (10^{-3})} = \frac{0.002}{1.25664 \times 10^{-9}} = 1.59155 \times 10^6\text{ A-t/Wb}$$

3. **Total Reluctance $\mathcal{R}_{total}$:**
   $$\mathcal{R}_{total} = \mathcal{R}_c + \mathcal{R}_g = 4.2335 \times 10^5 + 15.9155 \times 10^5 = 2.0149 \times 10^6\text{ A-t/Wb}$$

4. **Total MMF & Current:**
   $$\text{MMF} = \Phi \times \mathcal{R}_{total} = (1.2 \times 10^{-3}) \times (2.0149 \times 10^6) = 2417.88\text{ A-t}$$
   $$I = \frac{\text{MMF}}{N} = \frac{2417.88}{800} = 3.022\text{ A} \quad \blacksquare$$

---

#### Step 3: Hysteresis Power Loss (5 Marks)
Using Steinmetz Hysteresis Loss Formula ($P_h = \eta \cdot B_{max}^{1.6} \cdot f \cdot V$):
$$B_{max}^{1.6} = (1.2)^{1.6} = 1.3372$$
$$P_h = 250 \times 1.3372 \times 50 \times (8 \times 10^{-4}) = 13.372\text{ Watts} \quad \blacksquare$$

#### Marking Rubric (15 Marks):
- **3 Marks for Step 1:** Correct schematic of magnetic equivalent circuit with series reluctances.
- **7 Marks for Step 2:** 2 Marks for $\mathcal{R}_c$; 2 Marks for $\mathcal{R}_g$; 3 Marks for total MMF and current $I = 3.022\text{ A}$.
- **5 Marks for Step 3:** 5 Marks for correct evaluation of Steinmetz hysteresis power loss $P_h = 13.372\text{ W}$.

---

### LAQ 5: Coupled Inductors Mesh Analysis & Energy Analysis
**Question:**
Two coupled coils with self-inductances $L_1 = 0.4\text{ H}$ and $L_2 = 0.1\text{ H}$ have a coupling coefficient $k = 0.8$.
1. Compute the mutual inductance $M$.
2. The coils are connected in series aiding across a $230\text{ V}, 50\text{ Hz}$ AC source. Calculate the total equivalent inductance $L_{eq}$ and the steady-state RMS current.
3. Determine the total peak magnetic energy stored in the coupled coils.

#### Solution:

#### Step 1: Calculation of Mutual Inductance $M$ (3 Marks)
$$M = k \sqrt{L_1 L_2} = 0.8 \times \sqrt{0.4 \times 0.1} = 0.8 \times \sqrt{0.04} = 0.8 \times 0.2 = 0.16\text{ H} \quad \blacksquare$$

---

#### Step 2: Series Aiding Equivalent Inductance & Current (6 Marks)
1. **Equivalent Inductance $L_{eq}$:**
   $$L_{eq} = L_1 + L_2 + 2M = 0.4 + 0.1 + 2(0.16) = 0.5 + 0.32 = 0.82\text{ H} \quad \blacksquare$$

2. **Inductive Reactance $X_{eq}$ at $50\text{ Hz}$:**
   $$\omega = 2\pi \times 50 = 314.159\text{ rad/s}$$
   $$X_{eq} = \omega L_{eq} = 314.159 \times 0.82 = 257.61\ \Omega$$

3. **Steady-State RMS Current $I_{rms}$:**
   $$I_{rms} = \frac{V_{rms}}{X_{eq}} = \frac{230}{257.61} = 0.8928\text{ A} \quad \blacksquare$$

---

#### Step 3: Total Peak Magnetic Energy Stored (6 Marks)
Peak current $I_{peak} = \sqrt{2} \times I_{rms} = \sqrt{2} \times 0.8928 = 1.2626\text{ A}$.

Total magnetic energy in coupled system:
$$W_{total}(t) = \frac{1}{2} L_1 i_1^2 + \frac{1}{2} L_2 i_2^2 + M i_1 i_2$$

Since coils are in series aiding carrying identical current $i_1(t) = i_2(t) = i(t)$:
$$W_{total}(t) = \frac{1}{2} (L_1 + L_2 + 2M) i^2(t) = \frac{1}{2} L_{eq} i^2(t)$$

Peak magnetic energy stored at $i(t) = I_{peak}$:
$$W_{peak} = \frac{1}{2} L_{eq} I_{peak}^2 = \frac{1}{2} \times 0.82 \times (1.2626)^2 = 0.41 \times 1.5941 = 0.6536\text{ Joules} \quad \blacksquare$$

#### Marking Rubric (15 Marks):
- **3 Marks for Step 1:** Correct calculation of $M = 0.16\text{ H}$.
- **6 Marks for Step 2:** 3 Marks for $L_{eq} = 0.82\text{ H}$; 3 Marks for $I_{rms} = 0.8928\text{ A}$.
- **6 Marks for Step 3:** 3 Marks for coupled energy formula $\frac{1}{2}L_{eq}I_{peak}^2$; 3 Marks for numerical evaluation $W_{peak} = 0.6536\text{ J}$.
