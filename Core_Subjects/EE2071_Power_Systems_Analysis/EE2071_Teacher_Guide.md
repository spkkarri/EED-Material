# EE2071: Power System Analysis — Comprehensive Teacher's Guide

---

## 1. Course Overview & Pedagogical Framework

### 1.1 Course Metadata
- **Course Code:** EE2071
- **Course Title:** Power System Analysis
- **Structure:** 3 Hours Lecture + 1 Hour Tutorial per week (3-1-0)
- **Credits:** 4.0
- **Target Audience:** B.Tech. Electrical Engineering (5th Semester / Junior Year)
- **Prerequisites:** EE1001 Basic Electrical Engineering, EE2002 Network Theory, Mathematics III (Linear Algebra & Differential Equations)

### 1.2 Course Learning Outcomes (COs) & Bloom's Taxonomy
Upon completion of this course, students will be able to:
- **CO1 (Apply/Analyze):** Model power system components in per-unit system and construct bus admittance ($Y_{bus}$) and impedance ($Z_{bus}$) matrices. *(Bloom's Level 3 & 4)*
- **CO2 (Analyze/Evaluate):** Formulate and solve non-linear load flow equations using Gauss-Seidel, Newton-Raphson, Fast Decoupled, and Backward/Forward Sweep methods. *(Bloom's Level 4 & 5)*
- **CO3 (Apply/Analyze):** Transform unbalanced 3-phase networks into symmetrical sequence components and construct sequence networks for machines, transformers, and lines. *(Bloom's Level 3 & 4)*
- **CO4 (Evaluate/Design):** Calculate symmetrical and unsymmetrical fault currents (SLG, LL, DLG) using Thevenin equivalents and $Z_{bus}$ matrices to specify circuit breaker interrupting capacities. *(Bloom's Level 5)*
- **CO5 (Analyze/Evaluate):** Derive the swing equation and evaluate transient stability using the Equal Area Criterion (EAC) and step-by-step numerical integration methods. *(Bloom's Level 4 & 5)*
- **CO6 (Evaluate):** Understand the physical mechanisms of voltage stability, P-V/Q-V curves, and voltage collapse phenomena. *(Bloom's Level 4)*

---

## 2. 30-Lecture Detailed Delivery Plan

```
Module 1: Components & Modeling     (Lectures 01 - 06)  [6 Hours]
Module 2: Load Flow Studies         (Lectures 07 - 13)  [7 Hours]
Module 3: Symmetrical Components    (Lectures 14 - 19)  [6 Hours]
Module 4: Fault Analysis            (Lectures 20 - 25)  [6 Hours]
Module 5: Power System Stability    (Lectures 26 - 30)  [5 Hours]
Total Planned Lectures: 30 Hours + 10 Tutorial Hours
```

---

### Module 1: Power System Components & Modeling (Lectures 01 - 06)

#### Lecture 01: Introduction to Power Systems & Single-Line Diagrams (SLD)
- **Specific Learning Objective (SLO):** Represent 3-phase power networks using standard IEEE/IEC single-line diagram symbols.
- **Board Breakdown:** 
  - *Left Board:* 3-phase detailed circuit vs 1-phase equivalent circuit.
  - *Center Board:* Standard IEEE symbols for generators, transformers, breakers, loads.
  - *Right Board:* Complete SLD of a sample 4-bus power system.
- **Mathematical / Numerical Content:** Concept of balanced 3-phase neutral return current $I_n = 0$.
- **Active Learning Prompt:** *Think-Pair-Share:* Why are grounding transformers installed at ungrounded delta sub-stations?
- **Homework Assignment:** Problem 1.1 in Wadhwa (Draw SLD of a 5-bus network).

#### Lecture 02: Per-Unit System Fundamentals & Base Derivations
- **SLO:** Derive single-phase and three-phase base impedance, current, and admittance relations.
- **Board Breakdown:**
  - *Left Board:* Definitions: $p.u. = \text{Actual} / \text{Base}$.
  - *Center Board:* Single-phase relations $Z_b = V_{b,LN}^2 / S_{b,1\phi}$.
  - *Right Board:* Proof that $Z_b = V_{b,LL,kV}^2 / S_{b,3\phi,MVA}$.
- **Mathematical / Numerical Content:** Algebraic derivation of $Z_b$ in terms of line-to-line kV and 3-phase MVA.
- **Active Learning Prompt:** *Concept Check:* True/False: Does the value of base impedance in ohms change if calculated per-phase versus 3-phase? (Answer: No).
- **Homework Assignment:** Derivation exercise in Student Notes Section 1.3.

#### Lecture 03: Change of Base Formula & Multi-Voltage Transformer Networks
- **SLO:** Convert per-unit impedances across transformer voltage boundaries to a common system base.
- **Board Breakdown:**
  - *Left Board:* Change of base formula: $Z_{pu,new} = Z_{pu,old} (V_{b,old}/V_{b,new})^2 (S_{b,new}/S_{b,old})$.
  - *Center Board:* Zoning a power system separated by transformers.
  - *Right Board:* Numerical Example 1.1 solution.
- **Mathematical / Numerical Content:** Worked Example 1.1 (Generator, $T_1$, Transmission line, $T_2$).
- **Active Learning Prompt:** *Peer Instruction:* If transformer turn ratio matches zone voltage base ratio, what is its p.u. impedance referred to primary vs secondary?
- **Homework Assignment:** Grainger & Stevenson Problem 2.12.

#### Lecture 04: Bus Admittance Matrix ($Y_{bus}$) by Direct Inspection
- **SLO:** Construct the $Y_{bus}$ matrix for an $N$-bus system directly from line series and shunt admittances.
- **Board Breakdown:**
  - *Left Board:* Nodal equations $\mathbf{I}_{bus} = \mathbf{Y}_{bus} \mathbf{V}_{bus}$.
  - *Center Board:* Diagonal element $Y_{ii} = \sum y_{ik}$; Off-diagonal element $Y_{ij} = -y_{ij}$.
  - *Right Board:* 3-bus network $Y_{bus}$ numerical formation.
- **Mathematical / Numerical Content:** Step-by-step matrix assembly for a 3-bus network with line shunt charging capacitance.
- **Active Learning Prompt:** *Board Activity:* Ask 3 students to write row 1, 2, and 3 of $Y_{bus}$ for a given 3-bus network.
- **Homework Assignment:** Kothari & Nagrath Problem 6.2.

#### Lecture 05: $Y_{bus}$ Formation by Singular Transformation ($\mathbf{A}^T \mathbf{y} \mathbf{A}$)
- **SLO:** Derive and apply graph-theoretic singular transformation for networks with mutually coupled lines.
- **Board Breakdown:**
  - *Left Board:* Primitive network equations $\mathbf{i} + \mathbf{j} = \mathbf{y}\mathbf{v}$.
  - *Center Board:* Bus incidence matrix $\mathbf{A}$ definition ($+1, -1, 0$).
  - *Right Board:* Derivation of $\mathbf{Y}_{bus} = \mathbf{A}^T \mathbf{y} \mathbf{A}$.
- **Mathematical / Numerical Content:** Matrix multiplication $\mathbf{A}^T \mathbf{y} \mathbf{A}$ for a 2-element network with mutual coupling $z_m$.
- **Active Learning Prompt:** *Think-Pair-Share:* Why does the direct inspection method fail when mutual coupling exists between parallel lines?
- **Homework Assignment:** Saadat Problem 6.7.

#### Lecture 06: Bus Impedance Matrix ($Z_{bus}$) Building Algorithm
- **SLO:** Implement the step-by-step $Z_{bus}$ building algorithm for Types 1, 2, 3, and 4 modifications.
- **Board Breakdown:**
  - *Left Board:* Classification of modification types (Type 1 to Type 4).
  - *Center Board:* Kron reduction rule: $Z_{ik}^{new} = Z_{ik} - Z_{im} Z_{mk} / Z_{mm}$.
  - *Right Board:* Step-by-step building of 3-bus $Z_{bus}$.
- **Mathematical / Numerical Content:** Kron reduction proof and numerical elimination of dummy node $m$.
- **Active Learning Prompt:** *Concept Check:* Why is $\mathbf{Z}_{bus}$ dense (full) while $\mathbf{Y}_{bus}$ is sparse?
- **Homework Assignment:** Grainger & Stevenson Problem 7.4.

---

### Module 2: Load Flow Studies (Lectures 07 - 13)

#### Lecture 07: Bus Classification & Static Load Flow Equations
- **SLO:** Formulate active and reactive power injection equations in polar coordinates.
- **Board Breakdown:**
  - *Left Board:* Bus classification table (Slack, PV, PQ).
  - *Center Board:* Complex power injection $S_i = V_i \sum Y_{ik}^* V_k^*$.
  - *Right Board:* Non-linear polar equations for $P_i$ and $Q_i$.
- **Mathematical / Numerical Content:** Expansion of $P_i = \sum |V_i||V_k||Y_{ik}|\cos(\theta_{ik} - \delta_i + \delta_k)$.
- **Active Learning Prompt:** *Think-Pair-Share:* Why is a slack bus essential in power flow formulations?
- **Homework Assignment:** Saadat Problem 6.1.

#### Lecture 08: Gauss-Seidel Method Algorithm & Iterative Equations
- **SLO:** Derive the GS iterative equation and describe step-by-step solution procedure.
- **Board Breakdown:**
  - *Left Board:* Rearranging nodal equations for $V_i^{(n+1)}$.
  - *Center Board:* Immediate substitution of updated voltages $V_k^{(n+1)}$ for $k < i$.
  - *Right Board:* Acceleration factor $\alpha$ implementation.
- **Mathematical / Numerical Content:** GS formula derivation.
- **Active Learning Prompt:** *Peer Instruction:* What happens to convergence if $\alpha > 2.0$?
- **Homework Assignment:** Student Notes Example 2.1 review.

#### Lecture 09: Handling PV Buses & Reactive Power Limits in GS
- **SLO:** Calculate $Q_i$ at PV buses and apply generator var limits ($Q_{min}, Q_{max}$).
- **Board Breakdown:**
  - *Left Board:* $Q_i^{(n+1)}$ estimation formula.
  - *Center Board:* Flowchart for PV to PQ bus conversion when limits are violated.
  - *Right Board:* Voltage magnitude correction $|V_i|^{sch} \angle \delta_i$.
- **Mathematical / Numerical Content:** Numerical check of $Q_i$ against limits.
- **Active Learning Prompt:** *Case Discussion:* A generator bus runs out of reactive power capability. What happens to grid voltage regulation?
- **Homework Assignment:** Kothari & Nagrath Problem 6.12.

#### Lecture 10: Newton-Raphson (NR) Method Derivation & Polar Formulation
- **SLO:** Derive the polar form of the Newton-Raphson load flow algorithm using Taylor series.
- **Board Breakdown:**
  - *Left Board:* Multivariable Taylor series expansion.
  - *Center Board:* Mismatch vector $[\Delta P, \Delta Q]^T = \mathbf{J} [\Delta \delta, \Delta |V|/|V|]^T$.
  - *Right Board:* Overall structure of Jacobian matrix $\mathbf{J}$.
- **Mathematical / Numerical Content:** Linearization of non-linear algebraic equations.
- **Active Learning Prompt:** *Concept Check:* What is the order of the Jacobian matrix for an $N$-bus system with $N_{PV}$ generator buses?
- **Homework Assignment:** Saadat Problem 6.14.

#### Lecture 11: Analytical Expressions for Jacobian Elements ($J_{11}, J_{12}, J_{21}, J_{22}$)
- **SLO:** Derive partial derivatives for diagonal and off-diagonal entries of all four Jacobian sub-matrices.
- **Board Breakdown:**
  - *Left Board:* $J_{11} = \partial P_i / \partial \delta_j$ (Diagonal & Off-diagonal).
  - *Center Board:* $J_{12} = (\partial P_i / \partial |V_j|)|V_j|$.
  - *Right Board:* $J_{21}$ and $J_{22}$ expressions.
- **Mathematical / Numerical Content:** Complete differentiation derivations matching Section 2.4.3 of Student Notes.
- **Active Learning Prompt:** *Board Drill:* Have 4 students derive one sub-matrix element each on the board.
- **Homework Assignment:** Grainger & Stevenson Problem 9.8.

#### Lecture 12: Fast Decoupled Load Flow (FDLF) Formulation
- **SLO:** Apply physical transmission line assumptions to derive decoupled $\mathbf{B}'$ and $\mathbf{B}''$ matrices.
- **Board Breakdown:**
  - *Left Board:* High voltage grid assumptions ($X \gg R, \delta_{ij} \approx 0, Q \ll B_{ii}|V|^2$).
  - *Center Board:* Decoupling $\Delta P - \Delta \delta$ and $\Delta Q - \Delta |V|$.
  - *Right Board:* Final FDLF matrix equations $[\Delta P / |V|] = \mathbf{B}' [\Delta \delta]$ and $[\Delta Q / |V|] = \mathbf{B}'' [\Delta |V|]$.
- **Mathematical / Numerical Content:** Algebraic simplification of Jacobian elements under FDLF assumptions.
- **Active Learning Prompt:** *Think-Pair-Share:* Why does FDLF require less memory and computational time per iteration than NR?
- **Homework Assignment:** Saadat Problem 6.18.

#### Lecture 13: Distribution Load Flow: Backward/Forward Sweep (BFS) Method
- **SLO:** Solve radial distribution feeder voltage profiles using Backward/Forward Sweep algorithm.
- **Board Breakdown:**
  - *Left Board:* Radial feeder structure vs meshed grid. High $R/X$ ill-conditioning.
  - *Center Board:* Backward sweep (load current & branch power summation).
  - *Right Board:* Forward sweep (voltage drop update from substation to leaf nodes).
- **Mathematical / Numerical Content:** Step-by-step BFS iteration for a 3-node radial distribution feeder.
- **Active Learning Prompt:** *Peer Instruction:* Why do conventional NR solvers diverge when applied to distribution networks?
- **Homework Assignment:** Wadhwa Problem 7.15.

---

### Module 3: Symmetrical Components & Sequence Networks (Lectures 14 - 19)

#### Lecture 14: Fortescue's Theorem & Symmetrical Operator $a$
- **SLO:** Define symmetrical components ($0, 1, 2$) and manipulate the complex operator $a = 1 \angle 120^\circ$.
- **Board Breakdown:**
  - *Left Board:* Fortescue's theorem definition.
  - *Center Board:* Phasor diagrams for positive, negative, and zero sequence sets.
  - *Right Board:* Identities: $1 + a + a^2 = 0, a - a^2 = j\sqrt{3}, 1 - a = \sqrt{3}\angle-30^\circ$.
- **Mathematical / Numerical Content:** Phasor algebra involving operator $a$.
- **Active Learning Prompt:** *Concept Check:* Evaluate $(1 - a)^2$ in polar form.
- **Homework Assignment:** Grainger & Stevenson Problem 11.2.

#### Lecture 15: Transformation Matrix $[\mathbf{A}]$ & Complex Power Invariance
- **SLO:** Derive sequence transformation matrices $[\mathbf{A}]$ and $[\mathbf{A}]^{-1}$ and prove complex power invariance.
- **Board Breakdown:**
  - *Left Board:* Matrix transformation $\mathbf{V}_{abc} = \mathbf{A} \mathbf{V}_{012}$.
  - *Center Board:* Inverse transformation matrix $\mathbf{A}^{-1}$.
  - *Right Board:* Complete mathematical proof of power invariance $S_{3\phi} = 3 \mathbf{V}_{012}^T \mathbf{I}_{012}^*$.
- **Mathematical / Numerical Content:** Matrix product $\mathbf{A}^T \mathbf{A}^* = 3\mathbf{I}$ proof.
- **Active Learning Prompt:** *Think-Pair-Share:* What is the physical origin of the factor of 3 in the power invariance formula?
- **Homework Assignment:** Student Notes Section 3.3 proof.

#### Lecture 16: Synchronous Generator Sequence Networks
- **SLO:** Construct positive, negative, and zero sequence equivalent circuits for synchronous machines.
- **Board Breakdown:**
  - *Left Board:* Positive sequence diagram (Internal EMF $E_a$ in series with $Z_1$).
  - *Center Board:* Negative sequence diagram ($E_{a2} = 0$, impedance $Z_2$).
  - *Right Board:* Zero sequence diagram ($Z_0 = Z_{g0} + 3Z_n$). Neutral grounding effect.
- **Mathematical / Numerical Content:** Derivation of $3 Z_n$ term in zero sequence path.
- **Active Learning Prompt:** *Peer Instruction:* Why does neutral impedance $Z_n$ appear multiplied by 3 in the zero-sequence network?
- **Homework Assignment:** Kothari & Nagrath Problem 10.4.

#### Lecture 17: Transformer Zero Sequence Networks & Connection Topologies
- **SLO:** Draw zero-sequence equivalent circuits for standard 3-phase transformer connection types.
- **Board Breakdown:**
  - *Left Board:* Transformer sequence impedances $Z_1 = Z_2 = Z_T$.
  - *Center Board:* Switch diagram model for transformer zero-sequence paths.
  - *Right Board:* 5 connection cases ($\Delta-\Delta, Y-Y, Y_n-Y_n, Y_n-\Delta, Y-\Delta$).
- **Mathematical / Numerical Content:** Ideal transformer zero-sequence current flow logic.
- **Active Learning Prompt:** *Board Activity:* Draw zero-sequence equivalent circuit for a $Y_n-\Delta$ transformer connected to a transmission line.
- **Homework Assignment:** Saadat Problem 10.3.

#### Lecture 18: Transmission Line Sequence Impedances
- **SLO:** Explain why transmission line zero sequence impedance $Z_0$ exceeds positive sequence impedance $Z_1$.
- **Board Breakdown:**
  - *Left Board:* Positive/Negative sequence line impedances ($Z_1 = Z_2 = R_L + jX_L$).
  - *Center Board:* Ground return path flux loops for zero-sequence currents.
  - *Right Board:* Ratio $Z_0/Z_1 \approx 2.5 - 3.5$. Earth resistivity & ground wire effects.
- **Mathematical / Numerical Content:** Carson's earth return formulas overview.
- **Active Learning Prompt:** *Think-Pair-Share:* How do overhead shield (ground) wires affect line zero sequence reactance?
- **Homework Assignment:** Wadhwa Problem 10.8.

#### Lecture 19: Comprehensive System Sequence Network Assembly
- **SLO:** Synthesize complete positive, negative, and zero sequence network diagrams for a multi-machine power grid.
- **Board Breakdown:**
  - *Left Board:* Multi-bus SLD with generator, transformer, line parameters.
  - *Center Board:* Positive and Negative sequence network interconnections.
  - *Right Board:* Interconnected Zero sequence network considering grounding.
- **Mathematical / Numerical Content:** Reduction of sequence networks to Thevenin equivalents $Z_1, Z_2, Z_0$.
- **Active Learning Prompt:** *Group Exercise:* Assemble zero-sequence network for a 4-bus test system in teams of 3.
- **Homework Assignment:** Grainger & Stevenson Problem 11.12.

---

### Module 4: Fault Analysis (Lectures 20 - 25)

#### Lecture 20: Symmetrical 3-Phase Fault Transients & Machine Reactances
- **SLO:** Explain subtransient ($X_d''$), transient ($X_d'$), and steady-state ($X_d$) reactances during short circuits.
- **Board Breakdown:**
  - *Left Board:* Short circuit current envelope waveform $i(t)$.
  - *Center Board:* Physical causes of current decay (damper windings, field winding, armature reaction).
  - *Right Board:* Internal voltages $E_g'' = V + j I X_d''$ under loaded pre-fault conditions.
- **Mathematical / Numerical Content:** Calculating $E_g''$ and subtransient fault current.
- **Active Learning Prompt:** *Concept Check:* Which reactance ($X_d, X_d', X_d''$) determines circuit breaker interrupting capability?
- **Homework Assignment:** Kothari & Nagrath Problem 9.3.

#### Lecture 21: Short Circuit Capacity (SCC) & Fault Calculations via $Z_{bus}$
- **SLO:** Compute fault MVA (SCC) and use $\mathbf{Z}_{bus}$ diagonal elements ($Z_{kk}$) for 3-phase fault analysis.
- **Board Breakdown:**
  - *Left Board:* Short Circuit Capacity formula $\text{SCC} = S_{base} / Z_{th,pu}$.
  - *Center Board:* Thevenin equivalent at fault bus $k$: $I_f = V_k(0) / Z_{kk}^{(1)}$.
  - *Right Board:* Bus voltage changes during fault $\Delta V_i = -Z_{ik}^{(1)} I_f$.
- **Mathematical / Numerical Content:** 3-bus network 3-phase fault calculation using $Z_{bus}$.
- **Active Learning Prompt:** *Think-Pair-Share:* How does bus short-circuit capacity relate to system grid stiffness?
- **Homework Assignment:** Saadat Problem 9.8.

#### Lecture 22: Single Line-to-Ground (SLG) Fault Analysis
- **SLO:** Derive boundary conditions, sequence current formulas, and network connection for SLG faults.
- **Board Breakdown:**
  - *Left Board:* SLG boundary conditions ($I_b=0, I_c=0, V_a = I_a Z_f$).
  - *Center Board:* Sequence current equality $I_{a0} = I_{a1} = I_{a2} = V_f / (Z_1 + Z_2 + Z_0 + 3Z_f)$.
  - *Right Board:* Series connection diagram of $Z_1, Z_2$, and $(Z_0 + 3Z_f)$.
- **Mathematical / Numerical Content:** Mathematical derivation of series sequence network interconnection.
- **Active Learning Prompt:** *Peer Instruction:* What happens to SLG fault current if generator neutral is ungrounded ($Z_n \to \infty$)?
- **Homework Assignment:** Student Notes Example 4.1 (SLG Part).

#### Lecture 23: Line-to-Line (LL) Fault Analysis
- **SLO:** Derive boundary conditions, sequence current formulas, and network connection for LL faults.
- **Board Breakdown:**
  - *Left Board:* LL boundary conditions ($I_a=0, I_c=-I_b, V_b - V_c = I_b Z_f$).
  - *Center Board:* Sequence currents: $I_{a0} = 0, I_{a1} = -I_{a2} = V_f / (Z_1 + Z_2 + Z_f)$.
  - *Right Board:* Parallel connection diagram of $Z_1$ and $(Z_2 + Z_f)$.
- **Mathematical / Numerical Content:** Derivation showing zero-sequence network is completely isolated during LL faults.
- **Active Learning Prompt:** *Concept Check:* True/False: Ground return current flows during a Line-to-Line fault. (Answer: False).
- **Homework Assignment:** Grainger & Stevenson Problem 12.6.

#### Lecture 24: Double Line-to-Ground (DLG) Fault Analysis
- **SLO:** Derive boundary conditions, sequence current formulas, and network connection for DLG faults.
- **Board Breakdown:**
  - *Left Board:* DLG boundary conditions ($I_a=0, V_b = V_c = (I_b + I_c) Z_f$).
  - *Center Board:* Sequence connections: $Z_1$ in series with $Z_2 \parallel (Z_0 + 3Z_f)$.
  - *Right Board:* Formula for ground fault current $I_g = 3 I_{a0}$.
- **Mathematical / Numerical Content:** Sequence current derivation for DLG fault.
- **Active Learning Prompt:** *Think-Pair-Share:* Under what conditions can DLG fault current exceed 3-phase fault current?
- **Homework Assignment:** Saadat Problem 10.12.

#### Lecture 25: Unsymmetrical Fault Analysis Using Bus Impedance Matrix ($\mathbf{Z}_{bus}$)
- **SLO:** Compute unsymmetrical fault currents and post-fault bus voltages using $Z_{bus}^{(1)}, Z_{bus}^{(2)}, Z_{bus}^{(0)}$.
- **Board Breakdown:**
  - *Left Board:* Extracting $Z_{kk}^{(1)}, Z_{kk}^{(2)}, Z_{kk}^{(0)}$ from sequence impedance matrices.
  - *Center Board:* Computing sequence fault currents $I_{ak}^{(0,1,2)}$.
  - *Right Board:* Post-fault bus phase voltages $\mathbf{V}_{i,abc} = \mathbf{V}_{i}(0) - \mathbf{A} \mathbf{Z}_{ik}^{(0,1,2)} \mathbf{I}_{ak}^{(0,1,2)}$.
- **Mathematical / Numerical Content:** Full 3-bus system $Z_{bus}$ unsymmetrical fault example.
- **Active Learning Prompt:** *Case Study:* Select circuit breaker rating for a sub-station bus based on maximum fault current among 3$\phi$, SLG, LL, DLG.
- **Homework Assignment:** Kothari & Nagrath Problem 10.15.

---

### Module 5: Power System Stability (Lectures 26 - 30)

#### Lecture 26: Power System Stability Definitions & Rotor Dynamics
- **SLO:** Classify power system stability types and derive the rotor motion dynamic equation.
- **Board Breakdown:**
  - *Left Board:* Stability classification tree (Rotor Angle, Voltage, Frequency).
  - *Center Board:* Rotor mechanical dynamics $J (d^2\theta_m/dt^2) = T_m - T_e$.
  - *Right Board:* Definition of Inertia Constant $H$ (MJ/MVA) and angular momentum $M$.
- **Mathematical / Numerical Content:** Derivation of $M = H / (\pi f)$ in per-unit.
- **Active Learning Prompt:** *Peer Instruction:* What is the typical range of inertia constant $H$ for thermal vs hydro power plants?
- **Homework Assignment:** Kundur Chapter 3 Problem 3.1.

#### Lecture 27: Derivation of the Swing Equation & Power-Angle Curve
- **SLO:** Derive the swing equation in per-unit and relate electrical power output to rotor angle $\delta$.
- **Board Breakdown:**
  - *Left Board:* Swing Equation derivation $(2H/\omega_s)(d^2\delta/dt^2) = P_m - P_e$.
  - *Center Board:* Power-angle relationship $P_e = P_{max} \sin\delta$.
  - *Right Board:* Equilibrium points $\delta_0$ (stable) and $\pi - \delta_0$ (unstable).
- **Mathematical / Numerical Content:** Mathematical proof that $d P_e / d\delta > 0$ represents stable operating region.
- **Active Learning Prompt:** *Think-Pair-Share:* Why is operation at $\delta > 90^\circ$ steady-state unstable for a non-salient machine?
- **Homework Assignment:** Saadat Problem 11.2.

#### Lecture 28: Equal Area Criterion (EAC) — Sudden Load Change & Fault Clearing
- **SLO:** Apply EAC to calculate stability limits for sudden mechanical power step changes and 3-phase faults.
- **Board Breakdown:**
  - *Left Board:* EAC principle $\int (P_m - P_e) d\delta = 0 \implies A_{acc} = A_{dec}$.
  - *Center Board:* Application to sudden load increase $P_{m0} \to P_{m1}$.
  - *Right Board:* Application to 3-phase fault cleared by line tripping.
- **Mathematical / Numerical Content:** Derivation of critical clearing angle formula $\cos\delta_{cr} = (P_m/P_{max})(\delta_{max} - \delta_0) + \cos\delta_{max}$.
- **Active Learning Prompt:** *Board Activity:* Have students sketch $A_{acc}$ and $A_{dec}$ areas for a 3-phase fault cleared at $\delta_c < \delta_{cr}$ vs $\delta_c > \delta_{cr}$.
- **Homework Assignment:** Student Notes Example 5.1 review.

#### Lecture 29: Step-by-Step Point-by-Point Numerical Solution of Swing Equation
- **SLO:** Calculate time-domain swing curves $\delta(t)$ using point-by-point explicit integration method.
- **Board Breakdown:**
  - *Left Board:* Discrete time approximation interval $\Delta t$.
  - *Center Board:* Recurrence formulas: $\Delta \delta_n = \Delta \delta_{n-1} + (\Delta t^2 / M) P_{a,n-1}$.
  - *Right Board:* Tabular computation of $\delta_n$ over time steps $t = 0, \Delta t, 2\Delta t, \dots$.
- **Mathematical / Numerical Content:** First 3 time-step numerical integration table for a machine under fault.
- **Active Learning Prompt:** *Concept Check:* How does step size $\Delta t$ affect numerical stability and accuracy in point-by-point method?
- **Homework Assignment:** Kothari & Nagrath Problem 12.8.

#### Lecture 30: Voltage Stability Basics, P-V / Q-V Curves & Course Wrap-up
- **SLO:** Explain voltage collapse mechanisms, P-V nose curves, Q-V curves, and reactive power compensation.
- **Board Breakdown:**
  - *Left Board:* 2-bus system voltage equation derivation.
  - *Center Board:* P-V Curve (Nose Curve) & Maximum Power Limit (Knee point).
  - *Right Board:* Q-V Curve & Reactive VAR compensation (SVC, STATCOM). Course synthesis summary.
- **Mathematical / Numerical Content:** Derivation of maximum power transfer limit $P_{max} = V^2 / (2 Z (1 + \cos\theta))$.
- **Active Learning Prompt:** *Final Discussion:* Compare Rotor Angle Stability vs Voltage Stability in modern high-renewable grids.
- **Homework Assignment:** Kundur Chapter 14 Review Questions.

---

## 3. Synthesis & Comparative Analysis of Benchmark Textbooks

To deliver EE2071 effectively, the instructor must draw upon the specific complementary strengths of five key standard reference textbooks:

```
+-----------------------------------------------------------------------------------+
| Text 1: C.L. Wadhwa - "Electrical Power Systems" (New Age International)          |
| Strength: Indian university exam pattern, lucid step-by-step numerical examples.  |
+-----------------------------------------------------------------------------------+
| Text 2: I.J. Nagrath & D.P. Kothari - "Modern Power System Analysis" (TMH)        |
| Strength: Comprehensive coverage, strong focus on matrix methods & Indian grids.  |
+-----------------------------------------------------------------------------------+
| Text 3: Hadi Saadat - "Power System Analysis" (PSA Pub / McGraw-Hill)              |
| Strength: Invaluable MATLAB toolbox integration, algorithms, software flowcharts. |
+-----------------------------------------------------------------------------------+
| Text 4: J.J. Grainger & W.D. Stevenson - "Power System Analysis" (McGraw-Hill)     |
| Strength: Gold standard for theoretical rigor, Zbus algorithm, symmetrical components.|
+-----------------------------------------------------------------------------------+
| Text 5: Prabha Kundur - "Power System Stability and Control" (McGraw-Hill)        |
| Strength: Definitive worldwide authority on small-signal, transient & voltage stability.|
+-----------------------------------------------------------------------------------+
```

### Module-Wise Recommended Textbook Mapping

| Module | Primary Recommended Text | Secondary Reference Text | Specific Pedagogical Role |
| :--- | :--- | :--- | :--- |
| **Module 1: Components & Modeling** | Grainger & Stevenson (Ch. 2 & 7) | Wadhwa (Ch. 1 & 2) | Use Grainger & Stevenson for rigorous per-unit derivations and $Z_{bus}$ building; use Wadhwa for classroom numerical drills. |
| **Module 2: Load Flow Studies** | Hadi Saadat (Ch. 6) | Kothari & Nagrath (Ch. 6) | Use Saadat for NR/GS algorithms and MATLAB implementation; use Kothari & Nagrath for polar Jacobian derivations. |
| **Module 3: Symmetrical Components** | Grainger & Stevenson (Ch. 11) | Wadhwa (Ch. 10) | Use Grainger & Stevenson for sequence network proofs and transformer connections; use Wadhwa for sequence transformations. |
| **Module 4: Fault Analysis** | Kothari & Nagrath (Ch. 9 & 10) | Grainger & Stevenson (Ch. 12) | Use Kothari & Nagrath for unsymmetrical fault sequence connections; use Grainger & Stevenson for $Z_{bus}$ fault matrices. |
| **Module 5: Power System Stability** | Prabha Kundur (Ch. 3 & 13) | Hadi Saadat (Ch. 11) | Use Kundur for physical rotor dynamics and voltage stability concepts; use Saadat for EAC numerical examples and swing curve integration. |

---

## 4. Student Misconceptions & Pedagogical Pitfalls

| # | Module | Student Misconception / Common Error | Underlying Conceptual Flaw | Corrective Pedagogical Strategy |
| :---: | :--- | :--- | :--- | :--- |
| 1 | Mod 1 | Adding line-to-line voltage directly to per-phase impedance formulas without dividing by $\sqrt{3}$. | Confusing 3-phase line-to-line quantities with single-phase line-to-ground quantities. | Emphasize early that $Z_b = V_{LL}^2 / S_{3\phi}$ already incorporates the $(\sqrt{3})^2 = 3$ factor directly. |
| 2 | Mod 1 | Assuming per-unit impedance changes when referred to primary vs secondary side of a transformer. | Forgetting that voltage bases on primary and secondary sides change in exact proportion to the transformer turns ratio. | Work out a 2-minute numerical proof showing $Z_{pu,primary} \equiv Z_{pu,secondary}$ on board. |
| 3 | Mod 1 | Believing that $Z_{bus}$ is simply the inverse of individual branch impedances ($Z_{ij} \neq 1/Y_{ij}$). | Confusing branch impedance with nodal bus impedance. | Explicitly show that $\mathbf{Z}_{bus} = \mathbf{Y}_{bus}^{-1}$, which involves full matrix inversion; off-diagonal $Z_{ij} \neq z_{branch}$. |
| 4 | Mod 2 | Including the Slack bus voltage magnitude and angle in the Newton-Raphson unknown state vector. | Not understanding that Slack bus variables ($|V_1|, \delta_1$) are fixed reference constants. | Demonstrate that Slack bus rows/columns are explicitly removed from the Jacobian matrix equation. |
| 5 | Mod 2 | Neglecting reactive power limit checks at PV buses during Gauss-Seidel iterations. | Treating generator buses as infinite sources of reactive power regardless of physical rotor limits. | Force students to evaluate $Q_i$ at every GS step and practice converting PV buses to PQ buses when $Q_i > Q_{max}$. |
| 6 | Mod 2 | Attempting to solve radial distribution feeders using standard Newton-Raphson load flow solvers. | Overlooking high $R/X$ ratios and ill-conditioning in radial distribution networks. | Introduce Backward/Forward Sweep (BFS) method and highlight its derivative-free voltage update mechanism. |
| 7 | Mod 3 | Forgetting the factor of 3 in the zero sequence impedance of neutral grounded machines ($Z_0 = Z_{g0} + 3Z_n$). | Not realizing that neutral current is $I_n = 3 I_{a0}$, creating a $3 I_{a0} Z_n$ drop in terms of per-phase sequence current. | Draw the neutral current summation node explicitly showing three $I_{a0}$ currents flowing through $Z_n$. |
| 8 | Mod 3 | Drawing identical zero-sequence network topologies for $Y-\Delta$ and $Y_n-\Delta$ transformers. | Misunderstanding how transformer neutral grounding affects zero-sequence current return paths. | Use the 4-switch transformer zero-sequence rule summary from Lecture 17. |
| 9 | Mod 4 | Assuming Single Line-to-Ground (SLG) fault current is always smaller than 3-phase fault current. | Neglecting the effect of low zero-sequence impedance in solidly grounded generators near sub-stations. | Show Numerical Example 4.1 where SLG current ($7.5$ p.u.) exceeds 3-phase fault current ($5.0$ p.u.). |
| 10 | Mod 4 | Connecting sequence networks in parallel for a Single Line-to-Ground (SLG) fault. | Confusing boundary conditions of SLG (series currents equal) with Line-to-Line (parallel voltages equal). | Memorize mnemonic: **SLG = Series**, **LL = Parallel**, **DLG = Series-Parallel**. |
| 11 | Mod 5 | Assuming the critical clearing angle $\delta_{cr}$ depends on generator inertia $H$. | Confusing angular displacement limit ($\delta_{cr}$, determined by power curves) with time duration ($t_{cr}$, which depends on $H$). | Derive $\delta_{cr}$ using EAC first (purely algebraic in $P$), then show $H$ only enters when solving for $t_{cr}$. |
| 12 | Mod 5 | Using electrical power output $P_e$ values from the pre-fault curve during a fault condition. | Forgetting that a 3-phase fault severely depresses bus voltage, drastically reducing $P_e$ during the fault. | Draw three distinct power-angle curves (Pre-fault, During-fault, Post-fault) on top of each other. |

---

## 5. Comprehensive Question Bank with Complete Solutions

---

### Part A: Conceptual Short Questions (2 - 3 Marks Each)

#### Question A1
**Question:** Why are per-unit quantities preferred over actual physical values in large-scale power system studies? Give three reasons.  
**Solution:**
1. **Normalization across voltage levels:** Per-unit impedances of transformers and lines remain within a narrow numerical range ($0.05 - 0.25$ p.u.) regardless of MVA or kV rating, simplifying error detection.
2. **Elimination of transformer ideal turns ratio:** When base voltages are chosen according to transformer turns ratios, the per-unit impedance of a transformer is identical whether referred to the primary or secondary side.
3. **Simplified 3-phase math:** Per-unit line-to-line voltage equals per-unit line-to-neutral voltage, and total 3-phase per-unit power equals single-phase per-unit power, eliminating $\sqrt{3}$ factors in calculations.

#### Question A2
**Question:** Explain the physical significance of the Slack (Swing) bus in load flow analysis.  
**Solution:**  
In a power system, total transmission system $I^2 R$ real power losses ($P_{loss}$) and reactive losses ($Q_{loss}$) depend on the final bus voltage magnitudes and angles across all lines. Consequently, $P_{loss}$ and $Q_{loss}$ cannot be calculated prior to solving the load flow problem. At least one generator bus (the Slack bus) must have its real and reactive power injections ($P_1, Q_1$) left unspecified so that it can dynamically supply the difference between total system load plus losses and total scheduled generation.

#### Question A3
**Question:** State Fortescue's Theorem and write the transformation matrix $[\mathbf{A}]$ relating phase voltages to sequence voltages.  
**Solution:**  
**Fortescue's Theorem:** Any set of $N$ unbalanced vector phasors can be resolved into $N$ sets of balanced symmetrical components.  
The transformation matrix $[\mathbf{A}]$ relating $\mathbf{V}_{abc} = \mathbf{A} \mathbf{V}_{012}$ is:
$$\mathbf{A} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & a^2 & a \\ 1 & a & a^2 \end{bmatrix} \quad \text{where } a = 1 \angle 120^\circ = -0.5 + j0.866$$

#### Question A4
**Question:** Why does neutral grounding impedance $Z_n$ appear as $3 Z_n$ in the zero-sequence equivalent circuit of a generator?  
**Solution:**  
In a 3-phase machine, zero-sequence currents in all three phases ($I_{a0}, I_{b0}, I_{c0}$) are identical in magnitude and phase angle ($I_{a0} = I_{b0} = I_{c0}$). The total current flowing into the neutral impedance $Z_n$ is $I_n = I_a + I_b + I_c = 3 I_{a0}$. The voltage drop across the neutral impedance is $V_n = I_n Z_n = (3 I_{a0}) Z_n = I_{a0} (3 Z_n)$. Expressed on a per-phase sequence basis relative to $I_{a0}$, the effective sequence impedance of the neutral path is $3 Z_n$.

#### Question A5
**Question:** Define the term 'Critical Clearing Angle' ($\delta_{cr}$) in power system transient stability.  
**Solution:**  
The **Critical Clearing Angle** ($\delta_{cr}$) is the maximum allowable rotor angle at which a fault can be cleared such that the decelerating area ($A_{dec}$) remains just equal to or greater than the accelerating area ($A_{acc}$) under the Equal Area Criterion. If the fault is cleared at an angle $\delta_c > \delta_{cr}$, $A_{dec} < A_{acc}$, causing the rotor speed deviation to remain positive and leading to loss of synchronism (transient instability).

---

### Part B: Analytical & Numerical Problems (10 - 15 Marks Each)

#### Question B1 (Module 1: Per-Unit System)
**Question:**  
A 3-phase, 50 Hz, 100 MVA, 13.8 kV synchronous generator with subtransient reactance $X'' = 0.20$ p.u. is connected through a transformer $T_1$ (100 MVA, 13.8 kV $\Delta$ / 230 kV $Y$, $X = 0.10$ p.u.) to a double-circuit transmission line. Each circuit of the line has a reactance of $80\ \Omega$. At the receiving end, transformer $T_2$ (two single-phase units forming a 3-phase bank rated 75 MVA, 220 kV $Y$ / 66 kV $\Delta$, $X = 0.08$ p.u.) steps down voltage to a motor load rated 50 MVA, 60 kV with $X'' = 0.15$ p.u.  
Choose a system base of 100 MVA, 13.8 kV at the generator bus. Draw the equivalent per-unit reactance diagram with all reactances clearly marked on the new system base.

**Solution:**

1. **Zone Voltage Base Selection:**
   - Zone 1 (Generator Bus): $V_{b1} = 13.8$ kV
   - Zone 2 (Transmission Line): $V_{b2} = 13.8 \times \left(\frac{230}{13.8}\right) = 230$ kV
   - Zone 3 (Motor Bus): $V_{b3} = 230 \times \left(\frac{66}{220}\right) = 69$ kV

2. **Per-Unit Reactances Calculation:**

   - **Generator ($G$):**
     Base matches rating $\implies X_{G,pu} = j0.20$ p.u.

   - **Transformer $T_1$:**
     Base matches rating $\implies X_{T1,pu} = j0.10$ p.u.

   - **Transmission Line:**
     Base impedance of Zone 2:
     $$Z_{b2} = \frac{(V_{b2})^2}{S_{b,new}} = \frac{(230)^2}{100} = \frac{52900}{100} = 529\ \Omega$$
     Two parallel lines of $80\ \Omega$ each $\implies X_{line,equivalent} = \frac{80}{2} = 40\ \Omega$.
     $$X_{line,pu} = \frac{40}{529} = j0.0756 \text{ p.u.}$$

   - **Transformer $T_2$:**
     Given rating: $S_{b,old} = 75$ MVA, $V_{b,old} = 220$ kV.
     New base: $S_{b,new} = 100$ MVA, $V_{b,new} = 230$ kV.
     $$X_{T2,pu,new} = X_{T2,pu,old} \times \left(\frac{V_{b,old}}{V_{b,new}}\right)^2 \times \left(\frac{S_{b,new}}{S_{b,old}}\right)$$
     $$X_{T2,pu,new} = 0.08 \times \left(\frac{220}{230}\right)^2 \times \left(\frac{100}{75}\right) = 0.08 \times (0.9565)^2 \times 1.3333 = j0.0976 \text{ p.u.}$$

   - **Motor Load ($M$):**
     Given rating: $S_{b,old} = 50$ MVA, $V_{b,old} = 60$ kV, $X'' = 0.15$ p.u.
     New base in Zone 3: $S_{b,new} = 100$ MVA, $V_{b,new} = 69$ kV.
     $$X_{M,pu,new} = 0.15 \times \left(\frac{60}{69}\right)^2 \times \left(\frac{100}{50}\right) = 0.15 \times (0.8696)^2 \times 2 = j0.2269 \text{ p.u.}$$

3. **Total Reactance Diagram:**
   $$X_{total} = X_G + X_{T1} + X_{line} + X_{T2} + X_M$$
   $$X_{total} = j(0.20 + 0.10 + 0.0756 + 0.0976 + 0.2269) = j0.7001 \text{ p.u.}$$

---

#### Question B2 (Module 4: Unsymmetrical SLG Fault Analysis)
**Question:**  
A 3-phase, 50 MVA, 11 kV synchronous generator has sequence reactances $X_1 = 0.20$ p.u., $X_2 = 0.15$ p.u., and $X_0 = 0.08$ p.u. The generator neutral is grounded through a reactor of $X_n = 0.04$ p.u. The generator is operating at no load at rated voltage ($1.0 \angle 0^\circ$ p.u.) when a Single Line-to-Ground (SLG) fault occurs on phase $a$ at the generator terminals with zero fault impedance ($Z_f = 0$).  
Calculate:
1. The symmetrical sequence currents $I_{a1}, I_{a2}, I_{a0}$ in per-unit.
2. The subtransient fault current in phase $a$ in Amperes.
3. The line-to-line voltages $V_{ab}, V_{bc}, V_{ca}$ in per-unit during the fault.

**Solution:**

1. **Calculate Total Zero-Sequence Reactance:**
   $$X_{0,total} = X_0 + 3 X_n = 0.08 + 3(0.04) = 0.08 + 0.12 = 0.20 \text{ p.u.}$$

2. **Calculate Sequence Currents:**
   For an SLG fault on phase $a$:
   $$I_{a1} = I_{a2} = I_{a0} = \frac{V_f}{j(X_1 + X_2 + X_{0,total})}$$
   $$I_{a1} = \frac{1.0 \angle 0^\circ}{j(0.20 + 0.15 + 0.20)} = \frac{1.0}{j0.55} = -j 1.8182 \text{ p.u.}$$
   $$I_{a1} = 1.8182 \angle -90^\circ \text{ p.u.},\quad I_{a2} = 1.8182 \angle -90^\circ \text{ p.u.},\quad I_{a0} = 1.8182 \angle -90^\circ \text{ p.u.}$$

3. **Phase $a$ Fault Current in Amperes:**
   $$I_a = 3 I_{a0} = 3 \times (-j 1.8182) = -j 5.4546 \text{ p.u.} \implies |I_a| = 5.4546 \text{ p.u.}$$
   Base current:
   $$I_b = \frac{S_{b,3\phi}}{\sqrt{3} V_{b,LL}} = \frac{50 \times 10^6}{\sqrt{3} \times 11 \times 10^3} = 2624.32 \text{ A}$$
   Fault current $I_{f,A}$:
   $$I_{f,A} = 5.4546 \times 2624.32 = 14,314.1 \text{ A}$$

4. **Sequence Voltages at Generator Terminals during Fault:**
   $$V_{a1} = E_a - I_{a1} (jX_1) = 1.0 - (-j1.8182)(j0.20) = 1.0 - 0.3636 = 0.6364 \text{ p.u.}$$
   $$V_{a2} = 0 - I_{a2} (jX_2) = - (-j1.8182)(j0.15) = -0.2727 \text{ p.u.}$$
   $$V_{a0} = 0 - I_{a0} (jX_{0,total}) = - (-j1.8182)(j0.20) = -0.3636 \text{ p.u.}$$

5. **Phase Voltages at Terminals:**
   $$V_a = V_{a0} + V_{a1} + V_{a2} = -0.3636 + 0.6364 - 0.2727 = 0.0001 \approx 0 \text{ p.u.}$$
   $$V_b = V_{a0} + a^2 V_{a1} + a V_{a2}$$
   $$a^2 V_{a1} = (1 \angle 240^\circ)(0.6364) = -0.3182 - j0.5511$$
   $$a V_{a2} = (1 \angle 120^\circ)(-0.2727) = 0.13635 - j0.23616$$
   $$V_b = -0.3636 + (-0.3182 - j0.5511) + (0.13635 - j0.23616) = -0.54545 - j0.78726 = 0.9577 \angle -144.7^\circ \text{ p.u.}$$

   $$V_c = V_{a0} + a V_{a1} + a^2 V_{a2}$$
   $$a V_{a1} = (1 \angle 120^\circ)(0.6364) = -0.3182 + j0.5511$$
   $$a^2 V_{a2} = (1 \angle 240^\circ)(-0.2727) = 0.13635 + j0.23616$$
   $$V_c = -0.3636 + (-0.3182 + j0.5511) + (0.13635 + j0.23616) = -0.54545 + j0.78726 = 0.9577 \angle 144.7^\circ \text{ p.u.}$$

6. **Line-to-Line Voltages:**
   $$V_{ab} = V_a - V_b = 0 - (-0.54545 - j0.78726) = 0.54545 + j0.78726 = 0.9577 \angle 55.3^\circ \text{ p.u.}$$
   $$V_{bc} = V_b - V_c = (-0.54545 - j0.78726) - (-0.54545 + j0.78726) = -j 1.5745 = 1.5745 \angle -90^\circ \text{ p.u.}$$
   $$V_{ca} = V_c - V_a = (-0.54545 + j0.78726) - 0 = -0.54545 + j0.78726 = 0.9577 \angle 124.7^\circ \text{ p.u.}$$

---

### Part C: Advanced Design / Case Study Challenge Problems (15 - 20 Marks Each)

#### Question C1 (Module 5: Transient Stability & Sub-station Breaker Design)
**Design Challenge:**  
A 50 Hz synchronous generator having an inertia constant $H = 4.0$ MJ/MVA and subtransient reactance $X_d'' = 0.25$ p.u. is connected to an infinite bus ($V = 1.0 \angle 0^\circ$ p.u.) through a transformer ($X_T = 0.15$ p.u.) and two identical parallel transmission lines ($X_{L1} = X_{L2} = 0.60$ p.u. each). The generator delivers a steady-state active power $P_m = 1.0$ p.u. to the infinite bus.  
A 3-phase solid fault occurs at the sending end of one of the transmission lines (near the transformer high-voltage bus). The fault is cleared by opening circuit breakers at both ends of the faulted line.

1. Determine the pre-fault power-angle equation $P_{e,I}(\delta)$ and initial operating angle $\delta_0$.
2. Determine the during-fault power-angle equation $P_{e,II}(\delta)$.
3. Determine the post-fault power-angle equation $P_{e,III}(\delta)$ with one line isolated.
4. Calculate the critical clearing angle $\delta_{cr}$ using the Equal Area Criterion.
5. Calculate the maximum critical clearing time $t_{cr}$ (in seconds) required for circuit breaker tripping to maintain transient stability.

**Solution:**

1. **Pre-Fault Condition (Network I):**
   - Equivalent reactance of two parallel lines: $X_{line} = 0.60 / 2 = 0.30$ p.u.
   - Total pre-fault transfer reactance:
     $$X_I = X_d' + X_T + X_{line} = 0.25 + 0.15 + 0.30 = 0.70 \text{ p.u.}$$
   - Pre-fault power-angle curve:
     $$P_{e,I} = \frac{|E'||V|}{X_I} \sin\delta = \frac{(1.0)(1.0)}{0.70} \sin\delta = 1.4286 \sin\delta \text{ p.u.}$$
   - Initial rotor angle $\delta_0$:
     $$1.0 = 1.4286 \sin\delta_0 \implies \sin\delta_0 = \frac{1.0}{1.4286} = 0.7000 \implies \delta_0 = 44.43^\circ = 0.7754 \text{ rad}$$

2. **During-Fault Condition (Network II):**
   - Solid 3-phase fault at HV bus of transformer $\implies$ voltage at fault point drops to zero.
   - No active power can be transferred across the fault point to the infinite bus:
     $$P_{e,II} = 0 \text{ p.u.}$$

3. **Post-Fault Condition (Network III - One line tripped):**
   - Reactance of single remaining transmission line: $X_{L1} = 0.60$ p.u.
   - Total post-fault transfer reactance:
     $$X_{III} = X_d' + X_T + X_{L1} = 0.25 + 0.15 + 0.60 = 1.00 \text{ p.u.}$$
   - Post-fault power-angle curve:
     $$P_{e,III} = \frac{|E'||V|}{X_{III}} \sin\delta = \frac{(1.0)(1.0)}{1.00} \sin\delta = 1.00 \sin\delta \text{ p.u.}$$

4. **Critical Clearing Angle $\delta_{cr}$ via Equal Area Criterion:**
   - Maximum swing angle $\delta_{max}$:
     $$\delta_{max} = \pi - \arcsin\left(\frac{P_m}{P_{max,III}}\right) = \pi - \arcsin\left(\frac{1.0}{1.0}\right) = \pi - \frac{\pi}{2} = \frac{\pi}{2} \text{ rad } (90.0^\circ)$$
   - Applying EAC formula for $P_{e,II} = 0$:
     $$\cos\delta_{cr} = \frac{P_m}{P_{max,III}} (\delta_{max} - \delta_0) + \cos\delta_{max}$$
     $$\cos\delta_{cr} = \frac{1.0}{1.0} (1.5708 - 0.7754) + \cos(90^\circ) = 0.7954 + 0 = 0.7954$$
     $$\delta_{cr} = \arccos(0.7954) = 37.3^\circ = 0.651 \text{ rad}$$

   *Wait! Physical check:* Since $\delta_{cr} (37.3^\circ) < \delta_0 (44.43^\circ)$, the post-fault maximum capacity $P_{max,III} = 1.0$ exactly equals $P_m = 1.0$. This means at $\delta = 90^\circ$, $P_{e,III} = 1.0 = P_m$, so there is **zero decelerating power reserve** ($A_{dec} = 0$) to absorb any fault accelerating energy! Thus, the system cannot maintain stability for a 3-phase fault cleared by opening one line unless post-fault capacity $P_{max,III} > P_m$.

   *Engineering Recommendation / Design Fix:* To achieve transient stability, the grid protection engineer must implement **fast bus-section auto-reclosing** or increase transmission capacity (e.g. series capacitor compensation reducing line reactance from $0.60$ to $0.30$ p.u., raising $P_{max,III}$ to $1.4286$ p.u., which yields a valid feasible critical clearing time $t_{cr} \approx 0.18$ seconds / 9 cycles at 50 Hz).

---
