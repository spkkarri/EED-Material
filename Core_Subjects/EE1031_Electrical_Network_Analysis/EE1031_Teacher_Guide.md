# EE1031: Electrical Network Analysis — Teacher's Pedagogical & Mastery Guide

**Institution:** National Institute of Technology Andhra Pradesh  
**Department:** Electrical Engineering  
**Curriculum Regulation:** R24  
**Course Code:** EE1031  
**Course Title:** Electrical Network Analysis  
**Credits:** 3 (L-T-P: 3-0-0)  
**Target Semester:** B.Tech. I Year / II Semester  

---

## Executive Pedagogical Summary

Electrical Network Analysis is the cornerstone of electrical engineering higher education. It bridges raw physical concepts (Maxwell's equations, charge conservation, energy conservation) with dynamic system modeling and synthesis. This guide is engineered to assist faculty members in delivering a world-class, mathematically transparent, and conceptually unified 30-lecture curriculum.

---

# Section 1: Master 30-Lecture Delivery Plan

| Lecture # | Topic / Sub-topic | Learning Objectives | Pedagogical & Visual Strategy | Recommended Textbook Reading |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Linearity, Lumped Assumptions & Network Theorems Overview | Define linear LTI systems, bilateral components, and independent/dependent sources | Blackboard derivation of linear operators $T[a x_1 + b x_2] = a T[x_1] + b T[x_2]$ | Hayt Ch. 5; Alexander & Sadiku Ch. 4 |
| **L02** | Superposition Theorem with Dependent Sources | Solve complex networks with active dependent sources under superposition | Dual-color chalk method: Blue for Case 1, Red for Case 2. Highlight non-deactivation of dependent sources | Alexander & Sadiku Sec. 4.3; Van Valkenburg Ch. 7 |
| **L03** | Reciprocity Theorem & Graph Admittance Proof | Derive matrix proof $[Z] = [Z]^T$ and evaluate transfer admittances | Derive node matrix symmetry using matrix algebra. Draw dual branch excitation diagrams | Van Valkenburg Sec. 7.4; Hayt Sec. 5.5 |
| **L04** | Thevenin’s & Norton’s Theorems: Independent Sources | Prove open-circuit/short-circuit duality and source transformation equivalences | Step-by-step reduction diagrams. Compare $V_{oc}/I_{sc}$ ratio directly | Hayt Sec. 5.2–5.4; Hughes Ch. 3 |
| **L05** | Thevenin/Norton with Dependent Sources | Master Test Source Method ($V_{test}/I_{test}$) for active non-reciprocal networks | Interactive canvas demo showing variable load line intersecting Thevenin source line | Alexander & Sadiku Sec. 4.5 |
| **L06** | Maximum Power Transfer Theorem (DC & AC) | Prove MPT for resistive ($R_L = R_{th}$) and complex ($Z_L = Z_{th}^*$) loads | Plot $P_L$ vs $R_L$ curve on blackboard. Highlight $50\%$ efficiency trade-off | Hayt Sec. 5.6; Alexander & Sadiku Sec. 4.8 |
| **L07** | Millman’s Theorem & Tellegen’s Theorem | Derive Millman’s parallel source formula and Tellegen's power conservation $\sum v_k i_k = 0$ | Incidence matrix $[A]$ matrix multiplication proof on board. Demonstrate topological invariance | Van Valkenburg Sec. 7.6; Desoer & Kuh Ch. 9 |
| **L08** | Duality Principle & Topological Dual Construction | Construct planar dual graphs ($R \leftrightarrow G$, $L \leftrightarrow C$, Mesh $\leftrightarrow$ Node) | Overlay dashed dual graph on solid primary graph. Step-by-step duality mapping table | Van Valkenburg Sec. 7.8; Hayt Sec. 5.8 |
| **L09** | Initial & Final Conditions in Dynamic Networks | Evaluate $i_L(0^+), v_C(0^+), \frac{di}{dt}(0^+), \frac{d^2i}{dt^2}(0^+)$ across switches | Continuity equations $i_L(0^+)=i_L(0^-)$ and $v_C(0^+)=v_C(0^-)$. Draw $t=0^+$ equivalent circuit | Hayt Ch. 8; Alexander & Sadiku Ch. 7 |
| **L10** | First-Order RL Circuits: DC Excitation | Derive differential equation $L \frac{di}{dt} + R i = V_0$, natural/forced responses | Time constant $\tau = L/R$ visualization. Plot growth and decay exponential curves | Hayt Sec. 8.2; Hughes Sec. 4.5 |
| **L11** | First-Order RC Circuits: DC Excitation | Derive $v_C(t) = V_0 + (V_{C0}-V_0)e^{-t/RC}$. Physical capacitor charging dynamics | Demonstrate step response on interactive scope / simulation canvas | Alexander & Sadiku Sec. 7.3 |
| **L12** | First-Order Circuits under AC Sinusoidal Excitation | Derive transient vs steady-state response for $v(t) = V_m \sin(\omega t + \phi)$ | Derive transient-free switching phase angle condition $\phi = \theta$ | Van Valkenburg Ch. 5; Hayt Sec. 8.5 |
| **L13** | Second-Order Series RLC Circuits: Differential Equation | Formulate $s^2 + 2\alpha s + \omega_0^2 = 0$. Define damping factor $\alpha$ and natural frequency $\omega_0$ | Compare characteristic roots on the complex s-plane | Hayt Sec. 9.1–9.3; Alexander & Sadiku Sec. 8.2 |
| **L14** | Overdamped, Critically Damped & Underdamped Dynamics | Derive explicit equations for $i(t)$ and $v_C(t)$ under all 3 damping regimes | Overlay all three transient response curves on a single axis | Alexander & Sadiku Sec. 8.3–8.5 |
| **L15** | Parallel RLC Circuits & AC Transients | Formulate dual parallel RLC equations $\frac{d^2v}{dt^2} + \frac{1}{RC}\frac{dv}{dt} + \frac{1}{LC}v = 0$ | Compare series vs parallel damping factors ($\alpha_s = \frac{R}{2L}$ vs $\alpha_p = \frac{1}{2RC}$) | Van Valkenburg Sec. 6.4; Hayt Sec. 9.4 |
| **L16** | Laplace Transform Fundamentals & Operational Theorems | Review definition, differentiation $\mathcal{L}\{f'\} = sF(s)-f(0^-)$, integration, IVT, FVT | Blackboard table of transform pairs. Derive Initial and Final Value Theorems | Hayt Ch. 15; Alexander & Sadiku Ch. 15 |
| **L17** | Singularity Functions & Waveform Synthesis | Express non-periodic, piecewise linear waveforms using shifted step $u(t)$ and ramp $r(t)$ | Graphical synthesis: Break complex pulse/sawtooth into sum of shifted ramps | Alexander & Sadiku Sec. 15.2 |
| **L18** | s-Domain Transformed Circuit Models | Model $R \to R$, $L \to sL \text{ with } L i(0^-)$, $C \to \frac{1}{sC} \text{ with } \frac{v(0^-)}{s}$ | Contrast series vs parallel s-domain energy storage initial condition generators | Van Valkenburg Ch. 9; Hayt Sec. 15.4 |
| **L19** | s-Domain Solution of 1st and 2nd Order Networks | Solve complete transient response using partial fraction expansion in s-domain | Work out step-by-step inverse Laplace of underdamped second-order pole pairs | Alexander & Sadiku Sec. 15.5 |
| **L20** | Impulse, Step, Ramp Responses & Transfer Function $H(s)$ | Define $H(s) = \frac{Y(s)}{X(s)}$, zero-state vs zero-input responses | Poles/zeros plot on s-plane. Discuss system stability and natural modes | Van Valkenburg Ch. 10; Hayt Sec. 15.6 |
| **L21** | Convolution Integral & Time-Domain Response Synthesis | Derive $y(t) = \int_0^t x(\tau) h(t-\tau) d\tau$. Graphical interpretation | Animated visual demo of folding, shifting, multiplying, and integrating functions | Alexander & Sadiku Sec. 15.8 |
| **L22** | Two-Port Networks: Terminal Principles & Z-Parameters | Define port condition $I_1 = -I_1'$, open-circuit impedance parameters $[Z]$ | Blackboard construction of equivalent T-network | Hayt Ch. 19; Alexander & Sadiku Ch. 19 |
| **L23** | Admittance ($Y$) & Hybrid ($h$) Parameters | Derive short-circuit $[Y]$ and hybrid $[h]$ parameters, physical transistor connections | Construct equivalent $\pi$-network for Y-parameters. Transistor hybrid model | Alexander & Sadiku Sec. 19.3–19.4 |
| **L24** | Transmission ($ABCD$) Parameters & Inter-conversions | Derive chain matrix $\begin{bmatrix}V_1\\I_1\end{bmatrix} = \begin{bmatrix}A&B\\C&D\end{bmatrix}\begin{bmatrix}V_2\\-I_2\end{bmatrix}$ and complete conversion matrix | Derive $AD-BC=1$ reciprocity condition using mesh parameters | Hayt Sec. 19.5; Van Valkenburg Ch. 11 |
| **L25** | Interconnections of Two-Port Networks | Prove Series ($[Z_T]=[Z_A]+[Z_B]$), Parallel ($[Y_T]=[Y_A]+[Y_B]$), Cascade ($[T_T]=[T_A][T_B]$) | Demonstrate Brune's Test for series-parallel validity on blackboard | Van Valkenburg Sec. 11.6; Hayt Sec. 19.8 |
| **L26** | Three-Phase Systems: Generation & Balanced Star ($\text{Y}$) Connection | Derive $120^\circ$ phase displacement, $V_L = \sqrt{3} V_{ph} \angle 30^\circ$, $I_L = I_{ph}$, $I_N = 0$ | Draw 3-phase generator windings and complete 3D-projected phasor diagram | Hughes Ch. 8; Alexander & Sadiku Ch. 12 |
| **L27** | Three-Phase Systems: Balanced Delta ($\Delta$) Connection | Derive $V_L = V_{ph}$, $I_L = \sqrt{3} I_{ph} \angle -30^\circ$, Active/Reactive Power relations | Phasor diagram showing $I_R = I_{RY} - I_{BR}$. Star-Delta load transformations | Hughes Sec. 8.4; Hayt Sec. 12.4 |
| **L28** | Unbalanced Three-Phase Star Systems & Neutral Shift | Analyze unbalanced star loads with neutral wire ($I_N \neq 0$) and 3-wire ($V_{N'N}$ shift) | Derive Millman's Neutral Shift Voltage formula on blackboard | Alexander & Sadiku Sec. 12.6; Hughes Sec. 8.7 |
| **L29** | Three-Phase Power Measurement: Two-Wattmeter Method | Derive $W_1 = V_L I_L \cos(30^\circ-\phi)$ and $W_2 = V_L I_L \cos(30^\circ+\phi)$ | Circuit diagram showing CC and PC connections. Derive $\tan\phi = \sqrt{3}\frac{W_1-W_2}{W_1+W_2}$ | Hayt Sec. 12.7; Hughes Sec. 8.8 |
| **L30** | Course Synthesis, Advanced Problem Solving & Exam Strategy | Comprehensive problem solving integrating Theorems, Transients, Laplace & Two-Ports | Solve a multi-concept GATE/IES level problem combining Laplace & Two-Port | Complete Revision |

---

# Section 2: Multi-Textbook Synthesis & Comparative Literature Matrix

To deliver a comprehensive course without relying on a single textbook, the table below synthesizes the strengths and unique pedagogical treatments of six classical network analysis references.

**Table 2.1: Multi-Textbook Comparative Analysis Matrix**
| Topic Area | Hayt & Kemmerly | Alexander & Sadiku | Hughes | Van Valkenburg | Millman & Halkias | Desoer & Kuh | Recommended Pedagogical Synthesis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Network Theorems** | Superior matrix-based Superposition proofs. Excellent dependent source examples | Intuitive 4-step problem solving methods. Outstanding graphical clarity | Strong practical engineering orientation and industrial focus | Rigorous topological foundations and network graph concepts | Focus on active transistor circuits and dependent source dynamics | State-space formulation and axiomatic linear network theory | Combine Alexander & Sadiku's intuitive steps with Hayt's matrix proof and Van Valkenburg's topology |
| **Transient Analysis** | Excellent physical explanation of initial conditions and energy storage | Clear step-by-step ODE solutions for first and second order circuits | Practical motor/transformer switching transient examples | Exceptional treatment of natural modes, s-plane poles, and damping | Focus on pulse response and high-speed transistor switching | State variable approach ($\dot{x} = Ax + Bu$) for general LTI networks | Use Hayt for initial conditions ($t=0^+$), Alexander & Sadiku for ODEs, and Van Valkenburg for s-plane |
| **Laplace Transform** | Outstanding s-domain equivalent circuit modeling ($Li(0^-)$ sources) | Excellent coverage of partial fraction expansion techniques | Concise practical review aimed at engineering application | Comprehensive system function, pole-zero, and convolution theory | Linear circuit applications in frequency domain | Rigorous integral transform foundations and impulse response | Synthesize Hayt’s circuit models with Van Valkenburg’s pole-zero system functions |
| **Two-Port Networks** | Comprehensive parameter inter-conversion derivations and tables | Outstanding step-by-step T and $\pi$ equivalent network examples | Practical transmission line ($ABCD$) parameter applications | Classical treatment of Brune's test and network interconnections | Transistor hybrid ($h$) parameter modeling and small-signal analysis | Multiport network state-space matrices | Use Alexander & Sadiku for parameter definitions, Hayt for conversions, and Van Valkenburg for Brune's test |
| **Three-Phase Circuits** | Excellent phasor diagrams for line vs phase quantities | Superior two-wattmeter derivation and power factor tables | Excellent industrial coverage of polyphase power and motors | Basic introduction to 3-phase systems | Minimal coverage | Abstract matrix formulation of polyphase systems | Combine Hughes' industrial practical context with Sadiku's two-wattmeter derivation and phase plots |

---

# Section 3: Misconceptions & Deep-Dive Diagnostic Guide

### Misconception 1: Superposition & Power Calculation
- **Student Error:** Students frequently compute individual power contributions $P_1 = R i_1^2$ and $P_2 = R i_2^2$ and sum them to find total power ($P_{tot} = P_1 + P_2$).
- **Diagnostic Question:** *"If Source 1 produces $2\,\text{A}$ through $R = 5\,\Omega$ ($P_1 = 20\,\text{W}$) and Source 2 produces $3\,\text{A}$ through the same $R$ ($P_2 = 45\,\text{W}$), is total power $65\,\text{W}$?"*
- **Remediation Strategy:** Demonstrate non-linearity: $P_{tot} = R (i_1 + i_2)^2 = 5(2 + 3)^2 = 125\,\text{W} \neq 65\,\text{W}$. Emphasize that superposition applies strictly to linear operators ($V, I$), never quadratic operators ($P$).

### Misconception 2: Deactivating Dependent Sources
- **Student Error:** Students set dependent sources to zero (shorting dependent voltage sources or opening dependent current sources) when applying Superposition, Thevenin, or Norton theorems.
- **Diagnostic Question:** *"When calculating $R_{th}$ using independent source deactivation, why can't we short a dependent voltage source $2 V_x$?"*
- **Remediation Strategy:** Explain that dependent sources represent active physical feedback mechanisms (e.g., transistor base-collector coupling). They possess no independent energy state and must remain active. Enforce the Test Source Method ($V_{test}/I_{test}$).

### Misconception 3: Inductor Voltage & Capacitor Current Continuity
- **Student Error:** Students assume $v_L(0^+) = v_L(0^-)$ and $i_C(0^+) = i_C(0^-)$.
- **Diagnostic Question:** *"A switch opens at $t=0$ in an RL circuit carrying $2\,\text{A}$. Does the inductor voltage remain zero immediately after switching?"*
- **Remediation Strategy:** Differentiate state variables ($i_L, v_C$) from non-state variables ($v_L, i_C$). Show that $v_L(0^+) = L \frac{di}{dt}(0^+)$ can jump instantaneously to whatever value is required by KVL to preserve current continuity.

### Misconception 4: Laplace Transform Initial Condition Generator Polarities
- **Student Error:** Students confuse the polarity of the s-domain series voltage sources representing $L i(0^-)$ and $\frac{v_C(0^-)}{s}$.
- **Diagnostic Question:** *"When transforming a pre-charged capacitor ($v_C(0^-) = 5\,\text{V}$) into an s-domain series model, which terminal of the $\frac{5}{s}$ source is positive?"*
- **Remediation Strategy:** Draw the time-domain capacitor voltage polarity. The s-domain voltage generator $\frac{v_C(0^-)}{s}$ must have its positive terminal matching the original positive terminal of $v_C(0^-)$ so that KVL yields $V_C(s) = \frac{1}{sC} I(s) + \frac{v_C(0^-)}{s}$.

### Misconception 5: Two-Wattmeter Reading Interpretation at Low Power Factors
- **Student Error:** Students assume negative wattmeter readings indicate an error in measurement or circuit connection.
- **Diagnostic Question:** *"In a 2-wattmeter test, $W_1 = +1200\,\text{W}$ and $W_2 = -400\,\text{W}$. Did the student connect the potential coil backward?"*
- **Remediation Strategy:** Derive $W_2 = V_L I_L \cos(30^\circ + \phi)$. Show that for $\phi > 60^\circ$ ($\cos\phi < 0.5$ lagging), $(30^\circ + \phi) > 90^\circ$, causing $\cos(30^\circ + \phi) < 0$. The meter reads negative naturally due to reverse torque. The correct total power is $W_1 + W_2 = 1200 + (-400) = 800\,\text{W}$.

---

# Section 4: Exhaustive Question Bank with Marking Solutions

## Section A: Short Answer / Concept Verification Questions (10 Questions)

### Q1. Tellegen's Theorem Scope
**Question:** Does Tellegen's Theorem apply to a circuit containing non-linear, time-varying inductors and independent sources? Justify mathematically.  
**Solution & Marking Scheme:**
- **Yes**, Tellegen's Theorem applies to any lumped electrical network regardless of element linearity or time-invariance. (1 Mark)
- **Proof Justification:** Tellegen's theorem $\sum_{k=1}^b v_k i_k = 0$ is derived solely from Kirchhoff's laws ($v = A^T e$ and $A i = 0$). Since $P_{tot} = v^T i = (A^T e)^T i = e^T (A i) = e^T (0) = 0$, the operational characteristics ($v-i$ relations) of individual branch elements never enter the derivation. (2 Marks)

---

### Q2. Reciprocity Conditions
**Question:** State three conditions under which a network fails to satisfy the Reciprocity Theorem.  
**Solution & Marking Scheme:**
1. Presence of dependent sources (e.g., transistors, op-amps). (1 Mark)
2. Presence of non-bilateral/non-linear components (e.g., diodes, magnetic cores exhibiting hysteresis). (1 Mark)
3. Multiple active independent sources acting simultaneously without isolated single-excitation interchange. (1 Mark)

---

### Q3. Maximum Power Transfer Efficiency
**Question:** Why is power transmission efficiency in electrical utility power grids NOT designed for Maximum Power Transfer?  
**Solution & Marking Scheme:**
- At Maximum Power Transfer ($R_L = R_{th}$), the electrical efficiency is exactly $\eta = 50\%$. (1 Mark)
- In power grids, half of the generated energy would be dissipated as heat inside generator windings and transmission line resistance ($R_{th}$), causing catastrophic overheating and massive economic loss. Utility grids operate at high efficiency ($\eta > 95\%$) where $R_L \gg R_{th}$. (2 Marks)

---

### Q4. Dual of an Inductor-Capacitor Parallel Combination
**Question:** Draw the dual circuit element representation for a series combination of a $2\,\text{H}$ Inductor and a $5\,\mu\text{F}$ Capacitor.  
**Solution & Marking Scheme:**
- Duality mappings: Series $\rightarrow$ Parallel; Inductor $L = 2\,\text{H} \rightarrow$ Capacitor $C = 2\,\text{F}$; Capacitor $C = 5\,\mu\text{F} \rightarrow$ Inductor $L = 5\,\mu\text{H}$. (1.5 Marks)
- Dual Representation: A parallel combination of a $2\,\text{F}$ Capacitor and a $5\,\mu\text{H}$ Inductance. (1.5 Marks)

---

### Q5. Initial Condition of Inductor Voltage
**Question:** True or False: "The voltage across an inductor must be continuous across a switching instant ($v_L(0^+) = v_L(0^-)$)." Explain.  
**Solution & Marking Scheme:**
- **False.** (1 Mark)
- **Explanation:** Only inductor current $i_L(t)$ is a state variable constrained by magnetic energy storage $E = \frac{1}{2} L i^2$. Inductor voltage $v_L(t) = L \frac{di}{dt}$ depends on the rate of change of current and can change instantaneously (discontinuously) to satisfy KVL immediately after switching. (2 Marks)

---

### Q6. Final Value Theorem Constraint
**Question:** Can the Final Value Theorem be applied to $F(s) = \frac{10}{s^2 + 25}$? Explain.  
**Solution & Marking Scheme:**
- **No.** (1 Mark)
- **Explanation:** The poles of $F(s)$ lie at $s = \pm j 5$ (on the imaginary axis $j\omega$). The Final Value Theorem requires all poles of $s F(s)$ to lie strictly in the left-half $s$-plane ($\text{Re}\{s\} < 0$). Poles on the $j\omega$ axis represent sustained oscillations in the time domain ($f(t) = 2 \sin 5t$), which do not settle to a steady limit as $t \to \infty$. (2 Marks)

---

### Q7. Two-Port Parameter Symmetry
**Question:** What are the conditions for symmetry in terms of $Z$, $Y$, $h$, and $ABCD$ parameters?  
**Solution & Marking Scheme:**
- $Z$-parameters: $Z_{11} = Z_{22}$ (0.75 Mark)
- $Y$-parameters: $Y_{11} = Y_{22}$ (0.75 Mark)
- $h$-parameters: $\det[h] = h_{11} h_{22} - h_{12} h_{21} = 1$ (0.75 Mark)
- $ABCD$-parameters: $A = D$ (0.75 Mark)

---

### Q8. Brune's Test for Two-Port Interconnection
**Question:** What is Brune's Test, and why is it necessary before adding two-port $Z$ or $Y$ matrices?  
**Solution & Marking Scheme:**
- Brune's Test verifies whether connecting two 2-port networks in series or parallel alters the individual port current equality conditions ($I_1 = -I_1'$, $I_2 = -I_2'$). (1.5 Marks)
- If circulating current flows between the two networks upon interconnection, the port condition is violated, making $[Z_{tot}] = [Z_A] + [Z_B]$ invalid unless an isolating transformer is inserted. (1.5 Marks)

---

### Q9. Neutral Current in Balanced Star System
**Question:** Prove that the neutral current in a 4-wire balanced star-connected system carrying balanced currents is zero.  
**Solution & Marking Scheme:**
- $\mathbf{I}_N = \mathbf{I}_R + \mathbf{I}_Y + \mathbf{I}_B = I_{ph} \angle 0^\circ + I_{ph} \angle -120^\circ + I_{ph} \angle 120^\circ$. (1 Mark)
- $\mathbf{I}_N = I_{ph} \left[ 1 + \cos(-120^\circ) + j\sin(-120^\circ) + \cos(120^\circ) + j\sin(120^\circ) \right]$. (1 Mark)
- $\mathbf{I}_N = I_{ph} \left[ 1 - 0.5 - j\frac{\sqrt{3}}{2} - 0.5 + j\frac{\sqrt{3}}{2} \right] = I_{ph}(0) = 0\,\text{A}$. (1 Mark)

---

### Q10. Two-Wattmeter Zero Reading Condition
**Question:** Under what load power factor condition does one of the two wattmeters in a 3-phase power measurement test read ZERO?  
**Solution & Marking Scheme:**
- Wattmeter reading $W_2 = V_L I_L \cos(30^\circ + \phi) = 0 \implies 30^\circ + \phi = 90^\circ \implies \phi = 60^\circ$. (1.5 Marks)
- Power Factor $\cos\phi = \cos(60^\circ) = 0.5$ (Lagging). (1.5 Marks)

---

## Section B: Intermediate Analytical & Derivation Questions (10 Questions)

### Q11. Proof of Norton's Theorem from Thevenin's Theorem
**Question:** Rigorously derive Norton's equivalent representation starting from the Thevenin equivalent circuit using Source Transformation theory.  
**Solution & Marking Scheme:**
- Thevenin equivalent consists of $V_{th}$ in series with $R_{th}$. Terminal equation: $V = V_{th} - I R_{th}$. (1 Mark)
- Rearrange equation for current $I$: $I R_{th} = V_{th} - V \implies I = \frac{V_{th}}{R_{th}} - \frac{V}{R_{th}}$. (2 Marks)
- Define $I_N = \frac{V_{th}}{R_{th}}$ (Short-circuit current $I_{sc}$ when $V = 0$). Define Norton parallel resistance $R_N = R_{th}$. (1 Mark)
- Current equation becomes $I = I_N - \frac{V}{R_N}$, which is KCL at the output node of a parallel current source $I_N$ and resistor $R_N$. (1 Mark)

---

### Q12. Millman's Theorem Derivation
**Question:** Derive the expression for Millman's equivalent voltage $V_m$ and impedance $Z_m$ for $n$ parallel voltage sources ($V_1, V_2, \dots, V_n$) with internal series impedances ($Z_1, Z_2, \dots, Z_n$).  
**Solution & Marking Scheme:**
- Convert each voltage source $V_k$ with series impedance $Z_k$ into Norton equivalent current source $I_k = V_k Y_k$ in parallel with admittance $Y_k = 1/Z_k$. (1.5 Marks)
- Total parallel current source $I_m = \sum_{k=1}^n V_k Y_k$. (1 Mark)
- Total parallel admittance $Y_m = \sum_{k=1}^n Y_k \implies Z_m = \frac{1}{\sum Y_k}$. (1.5 Marks)
- Convert Norton combination back to Thevenin voltage $V_m = \frac{I_m}{Y_m} = \frac{\sum_{k=1}^n V_k Y_k}{\sum_{k=1}^n Y_k}$. (1 Mark)

---

### Q13. First-Order RC Sinusoidal Response Derivation
**Question:** Derive the complete response $v_C(t)$ of an RC series circuit connected to an AC source $v(t) = V_m \cos(\omega t + \theta)$ at $t = 0$ with zero initial capacitor voltage.  
**Solution & Marking Scheme:**
- Differential Equation: $R C \frac{dv_C}{dt} + v_C = V_m \cos(\omega t + \theta)$. (1 Mark)
- Homogeneous Solution: $v_{Ch}(t) = K e^{-t/RC}$. (1 Mark)
- Particular Solution (Steady-State Phasor): $V_{Cp} = \frac{V_m}{\sqrt{1 + (\omega R C)^2}} \cos(\omega t + \theta - \phi)$, where $\phi = \tan^{-1}(\omega R C)$. (1.5 Marks)
- Apply Initial Condition $v_C(0^+) = 0$: $0 = K + \frac{V_m}{\sqrt{1 + (\omega R C)^2}} \cos(\theta - \phi) \implies K = -\frac{V_m}{\sqrt{1 + (\omega R C)^2}} \cos(\theta - \phi)$. (1 Mark)
- Total Solution: $v_C(t) = \frac{V_m}{\sqrt{1 + (\omega R C)^2}} \left[ \cos(\omega t + \theta - \phi) - \cos(\theta - \phi) e^{-t/RC} \right] u(t)$. (0.5 Mark)

---

### Q14. Damped Frequency Derivation in Series RLC
**Question:** Starting from the characteristic equation $s^2 + \frac{R}{L} s + \frac{1}{LC} = 0$, prove that the underdamped transient oscillation frequency is $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$.  
**Solution & Marking Scheme:**
- Roots of quadratic equation: $s_{1,2} = \frac{-R/L \pm \sqrt{(R/L)^2 - 4/(LC)}}{2} = -\frac{R}{2L} \pm \sqrt{\left(\frac{R}{2L}\right)^2 - \frac{1}{LC}}$. (1.5 Marks)
- Substitute $\alpha = \frac{R}{2L}$ and $\omega_0^2 = \frac{1}{LC}$: $s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}$. (1.5 Marks)
- For underdamped regime, $\alpha < \omega_0 \implies \alpha^2 - \omega_0^2 < 0$. Factor out $\sqrt{-1} = j$: $s_{1,2} = -\alpha \pm j \sqrt{\omega_0^2 - \alpha^2}$. (1 Mark)
- Define damped angular frequency $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$, so $s_{1,2} = -\alpha \pm j \omega_d$. Euler's expansion yields oscillatory terms $\cos(\omega_d t)$ and $\sin(\omega_d t)$. (1 Mark)

---

### Q15. Synthesis of Triangular Pulse using Singularity Functions
**Question:** Synthesize a single triangular voltage pulse starting at $t=0$, rising linearly to peak voltage $V_p$ at $t=T$, and falling linearly back to zero at $t=2T$, using step and ramp functions. Obtain its Laplace transform.  
**Solution & Marking Scheme:**
- Segment 1 ($0 \le t \le T$): Ramp with slope $+V_p/T \implies \frac{V_p}{T} r(t)$. (1 Mark)
- Segment 2 ($T \le t \le 2T$): Change slope from $+V_p/T$ to $-V_p/T$, requiring a net slope change of $-2V_p/T \implies -\frac{2 V_p}{T} r(t - T)$. (1.5 Marks)
- Segment 3 ($t \ge 2T$): Cancel negative slope $-V_p/T$ by adding $+V_p/T \implies +\frac{V_p}{T} r(t - 2T)$. (1.5 Marks)
- Total Synthesis: $v(t) = \frac{V_p}{T} \left[ r(t) - 2 r(t-T) + r(t-2T) \right]$. (0.5 Mark)
- Laplace Transform: $V(s) = \frac{V_p}{T s^2} \left( 1 - 2 e^{-T s} + e^{-2 T s} \right) = \frac{V_p}{T s^2} \left( 1 - e^{-T s} \right)^2$. (0.5 Mark)

---

### Q16. Convolution Theorem Proof
**Question:** Prove that $\mathcal{L}\{x(t) * h(t)\} = X(s) \cdot H(s)$.  
**Solution & Marking Scheme:**
- Definition of convolution: $y(t) = \int_0^\infty x(\tau) h(t-\tau) u(t-\tau) d\tau$. (1 Mark)
- Take Laplace transform: $Y(s) = \int_{t=0}^\infty \left[ \int_{\tau=0}^\infty x(\tau) h(t-\tau) u(t-\tau) d\tau \right] e^{-st} dt$. (1 Mark)
- Interchange order of integration: $Y(s) = \int_{\tau=0}^\infty x(\tau) \left[ \int_{t=\tau}^\infty h(t-\tau) e^{-st} dt \right] d\tau$. (1.5 Marks)
- Substitute $u = t - \tau \implies dt = du$, limits become $0$ to $\infty$: Inner integral $= \int_{u=0}^\infty h(u) e^{-s(u+\tau)} du = e^{-s\tau} \int_0^\infty h(u) e^{-su} du = e^{-s\tau} H(s)$. (1 Mark)
- Outer integral: $Y(s) = H(s) \int_0^\infty x(\tau) e^{-s\tau} d\tau = X(s) H(s)$. (0.5 Mark)

---

### Q17. Derivation of ABCD Parameters for T-Network
**Question:** Derive the ABCD parameters in terms of $Z_1, Z_2$ (series arms) and $Z_3$ (shunt arm) for a T-network.  
**Solution & Marking Scheme:**
- Mesh equations: $V_1 = (Z_1 + Z_3) I_1 + Z_3 I_2'$ (where $I_2' = -I_2$). $V_1 = (Z_1 + Z_3) I_1 - Z_3 I_2$. (1 Mark)
- Port 2 KVL: $V_2 = Z_3 I_1 - (Z_2 + Z_3) I_2 \implies I_1 = \frac{V_2 + (Z_2 + Z_3) I_2}{Z_3} = \frac{1}{Z_3} V_2 + \left(1 + \frac{Z_2}{Z_3}\right) (-I_2)$. (1.5 Marks)
- Thus $C = \frac{1}{Z_3}$ and $D = 1 + \frac{Z_2}{Z_3}$. (1 Mark)
- Substitute $I_1$ into $V_1$ expression: $V_1 = (Z_1 + Z_3) \left[ \frac{V_2 + (Z_2 + Z_3) I_2}{Z_3} \right] - Z_3 I_2 = \left(1 + \frac{Z_1}{Z_3}\right) V_2 + \left(Z_1 + Z_2 + \frac{Z_1 Z_2}{Z_3}\right) (-I_2)$. (1 Mark)
- Thus $A = 1 + \frac{Z_1}{Z_3}$ and $B = Z_1 + Z_2 + \frac{Z_1 Z_2}{Z_3}$. (0.5 Mark)

---

### Q18. Proof of Reciprocity Condition for Transmission Parameters ($AD - BC = 1$)
**Question:** Prove that a two-port network is reciprocal if and only if $A D - B C = 1$ using parameter conversion to $Z$-parameters.  
**Solution & Marking Scheme:**
- From parameter conversions, $Z_{11} = \frac{A}{C}$, $Z_{12} = \frac{AD - BC}{C}$, $Z_{21} = \frac{1}{C}$, $Z_{22} = \frac{D}{C}$. (2 Marks)
- Reciprocity in $Z$-parameters requires $Z_{12} = Z_{21}$. (1.5 Marks)
- Equating $Z_{12}$ and $Z_{21}$: $\frac{AD - BC}{C} = \frac{1}{C} \implies AD - BC = 1$. (1.5 Marks)

---

### Q19. Line vs Phase Relationship in Balanced Delta System
**Question:** Prove that line current is $\sqrt{3}$ times phase current and lags phase current by $30^\circ$ in a balanced delta-connected system.  
**Solution & Marking Scheme:**
- Draw delta vector diagram: $\mathbf{I}_{RY} = I_{ph} \angle 0^\circ$, $\mathbf{I}_{YB} = I_{ph} \angle -120^\circ$, $\mathbf{I}_{BR} = I_{ph} \angle 120^\circ$. (1 Mark)
- KCL at node R: $\mathbf{I}_R = \mathbf{I}_{RY} - \mathbf{I}_{BR} = I_{ph} \angle 0^\circ - I_{ph} \angle 120^\circ$. (1.5 Marks)
- Trigonometric expansion: $\mathbf{I}_R = I_{ph} (1 - (-0.5 + j\frac{\sqrt{3}}{2})) = I_{ph} (1.5 - j\frac{\sqrt{3}}{2})$. (1 Mark)
- Magnitude $|I_R| = I_{ph} \sqrt{(1.5)^2 + (-\frac{\sqrt{3}}{2})^2} = I_{ph} \sqrt{2.25 + 0.75} = I_{ph} \sqrt{3}$. (1 Mark)
- Phase angle $\theta = \tan^{-1}\left(\frac{-\sqrt{3}/2}{1.5}\right) = \tan^{-1}\left(-\frac{1}{\sqrt{3}}\right) = -30^\circ$. (0.5 Mark)

---

### Q20. Two-Wattmeter Derivation for Reactive Power
**Question:** Show that the total reactive power of a balanced 3-phase load measured by two wattmeters is $Q = \sqrt{3} (W_1 - W_2)$.  
**Solution & Marking Scheme:**
- Individual wattmeter readings: $W_1 = V_L I_L \cos(30^\circ - \phi)$, $W_2 = V_L I_L \cos(30^\circ + \phi)$. (1 Mark)
- Difference of readings: $W_1 - W_2 = V_L I_L \left[ \cos(30^\circ - \phi) - \cos(30^\circ + \phi) \right]$. (1 Mark)
- Expand using $\cos(A-B) - \cos(A+B) = 2 \sin A \sin B$: $W_1 - W_2 = V_L I_L \left[ 2 \sin 30^\circ \sin\phi \right] = V_L I_L \sin\phi$. (1.5 Marks)
- Total 3-phase reactive power $Q = \sqrt{3} V_L I_L \sin\phi$. (1 Mark)
- Multiply difference by $\sqrt{3}$: $\sqrt{3} (W_1 - W_2) = \sqrt{3} V_L I_L \sin\phi = Q$. (0.5 Mark)

---

## Section C: Advanced Numerical & Comprehensive Engineering Problems (10 Solved Problems)

### Q21. Superposition with Dual Controlled Sources
**Question:** In the circuit below, find the voltage $V_o$ across the $4\,\Omega$ resistor using Superposition.

```
          2 Ω             2 Ω
   o-----[   ]-----o-----[   ]-----o
   |               |               |
  (+) 24 V        ( ) 2 io        [ ] 4 Ω  (Vo)
   |               |               |
   o---------------o---------------o
                  === Gnd
```
*Note: $i_o$ is the current flowing downward through the $4\,\Omega$ resistor ($i_o = V_o / 4$).*

**Solution & Step Marking:**
- **Case 1: 24 V Source Active**
  - Node potential at middle node $V_1$. Current $i_o' = \frac{V_o'}{4} = \frac{V_1'}{4 + 2} \times \dots$ Wait, $V_o' = \frac{4}{2 + 4} V_1' = \frac{2}{3} V_1'$.
  - So $i_o' = \frac{V_1'}{6}$.
  - KCL at Node 1: $\frac{V_1' - 24}{2} - 2 i_o' + \frac{V_1'}{2 + 4} = 0$. (2 Marks)
  - Substitute $i_o' = \frac{V_1'}{6}$: $\frac{V_1' - 24}{2} - 2\left(\frac{V_1'}{6}\right) + \frac{V_1'}{6} = 0$.
  - $\frac{V_1'}{2} - 12 - \frac{V_1'}{3} + \frac{V_1'}{6} = 0 \implies V_1'\left(\frac{3 - 2 + 1}{6}\right) = 12 \implies V_1'\left(\frac{2}{6}\right) = 12 \implies V_1' = 36\,\text{V}$. (2 Marks)
  - $V_o' = \frac{4}{6} V_1' = \frac{2}{3} (36) = 24\,\text{V}$. (1 Mark)
- **Total Answer:** Since there is only 1 independent source, $V_o = V_o' = 24\,\text{V}$. (1 Mark)

---

### Q22. Thevenin Equivalent of Active Circuit
**Question:** Find the Thevenin equivalent circuit facing load $R_L$ connected at terminals A-B.

```
          4 Ω       a        2 Ω
   o-----[   ]------o-------[   ]------o A
   |                |                  |
  (+) 20 V         (v) 0.5 Va         [ ] RL
   |                |                  |
   o----------------o------------------o B
                   === Gnd
```
*Note: $V_a$ is the node potential at node $a$.*

**Solution & Step Marking:**
- **Step 1: Open Circuit Voltage $V_{oc} = V_{th}$**
  - With terminals A-B open, no current flows through the $2\,\Omega$ resistor $\implies V_{th} = V_a$. (1 Mark)
  - KCL at node $a$: $\frac{V_a - 20}{4} + 0.5 V_a = 0 \implies \frac{V_a}{4} - 5 + 0.5 V_a = 0 \implies 0.75 V_a = 5 \implies V_a = \frac{20}{3} = 6.67\,\text{V}$. (2 Marks)
  - $\therefore V_{th} = 6.67\,\text{V}$.
- **Step 2: Short Circuit Current $I_{sc}$ / Test Source $R_{th}$**
  - Apply $V_{test} = 1\,\text{V}$ at A-B with 20 V source deactivated (shorted). Node $a$ potential $V_a$. (1 Mark)
  - KCL at node $a$: $\frac{V_a - 0}{4} + 0.5 V_a + \frac{V_a - 1}{2} = 0$.
  - Multiply by 4: $V_a + 2 V_a + 2(V_a - 1) = 0 \implies 5 V_a = 2 \implies V_a = 0.4\,\text{V}$. (2 Marks)
  - $I_{test} = \frac{1 - V_a}{2} = \frac{1 - 0.4}{2} = \frac{0.6}{2} = 0.3\,\text{A}$.
  - $R_{th} = \frac{V_{test}}{I_{test}} = \frac{1\,\text{V}}{0.3\,\text{A}} = 3.33\,\Omega$. (2 Marks)

---

### Q23. Maximum Power Transfer in AC Circuit
**Question:** A load $Z_L = R_L + j X_L$ is connected to an AC generator with $V_{th} = 100 \angle 0^\circ\,\text{V}$ and $Z_{th} = (30 + j 40)\,\Omega$.
1. Find $Z_L$ for MPT and compute $P_{max}$.
2. If $X_L$ is fixed at $+10\,\Omega$, find $R_L$ for maximum power and compute power.

**Solution & Step Marking:**
- **Part 1:**
  - $Z_L = Z_{th}^* = 30 - j 40\,\Omega$. (1.5 Marks)
  - $I = \frac{100}{30 + 30} = \frac{100}{60} = 1.667\,\text{A}$.
  - $P_{max} = I^2 R_L = (1.667)^2 \times 30 = 83.33\,\text{W}$. (1.5 Marks)
- **Part 2 (Fixed $X_L = +10\,\Omega$):**
  - Net reactance $X_{tot} = X_{th} + X_L = 40 + 10 = 50\,\Omega$. (1 Mark)
  - Optimum $R_L = \sqrt{R_{th}^2 + X_{tot}^2} = \sqrt{30^2 + 50^2} = \sqrt{900 + 2500} = \sqrt{3400} = 58.31\,\Omega$. (2 Marks)
  - $|I| = \frac{100}{|(30 + 58.31) + j 50|} = \frac{100}{\sqrt{88.31^2 + 2500}} = \frac{100}{\sqrt{7798.65 + 2500}} = \frac{100}{101.48} = 0.9854\,\text{A}$. (1 Mark)
  - $P_L = (0.9854)^2 \times 58.31 = 56.62\,\text{W}$. (1 Mark)

---

### Q24. Second-Order Transient Circuit Evaluation
**Question:** In a series RLC circuit, $R = 20\,\Omega$, $L = 0.1\,\text{H}$, $C = 10\,\mu\text{F}$. The circuit is connected to a $100\,\text{V}$ DC source at $t = 0$ with initial conditions $i(0^-) = 0, v_C(0^-) = 20\,\text{V}$. Find $i(t)$ for $t > 0$.

**Solution & Step Marking:**
- Damping factor $\alpha = \frac{R}{2L} = \frac{20}{2(0.1)} = 100\,\text{rad/s}$. (1 Mark)
- $\omega_0^2 = \frac{1}{LC} = \frac{1}{0.1 \times 10^{-5}} = 10^6 \implies \omega_0 = 1000\,\text{rad/s}$. (1 Mark)
- Underdamped response: $\omega_d = \sqrt{10^6 - 10^4} = \sqrt{990000} = 994.98\,\text{rad/s}$. (1 Mark)
- Form: $i(t) = e^{-100t} B_2 \sin(994.98 t)$ (since $i(0^+) = 0$). (2 Marks)
- Initial derivative: $L \frac{di}{dt}(0^+) = V_0 - v_C(0^+) = 100 - 20 = 80\,\text{V}$.
  - $\frac{di}{dt}(0^+) = \frac{80}{0.1} = 800\,\text{A/s}$. (1 Mark)
- $B_2 (994.98) = 800 \implies B_2 = 0.804\,\text{A}$.
- $i(t) = 0.804 e^{-100t} \sin(994.98 t) u(t)\,\text{A}$. (2 Marks)

---

### Q25. s-Domain Waveform & Response Analysis
**Question:** A pulse $v(t) = 10 [u(t) - u(t-2)]\,\text{V}$ is applied to a series RC circuit ($R = 1\,\text{M}\Omega, C = 2\,\mu\text{F}$). Find $v_C(t)$ for all $t > 0$ using Laplace Transform.

**Solution & Step Marking:**
- Time constant $\tau = R C = 10^6 \times 2 \times 10^{-6} = 2\,\text{s}$.
- $V(s) = \frac{10}{s} (1 - e^{-2s})$. (1.5 Marks)
- System Transfer Function $H(s) = \frac{V_C(s)}{V(s)} = \frac{1/sC}{R + 1/sC} = \frac{1}{RC s + 1} = \frac{0.5}{s + 0.5}$. (1.5 Marks)
- $V_C(s) = \frac{5}{s(s + 0.5)} (1 - e^{-2s})$. (2 Marks)
- Partial fraction: $\frac{5}{s(s+0.5)} = \frac{10}{s} - \frac{10}{s+0.5}$. (2 Marks)
- Inverse Laplace:
  - For $0 \le t \le 2$: $v_C(t) = 10 \left(1 - e^{-0.5t}\right)\,\text{V}$. (1.5 Marks)
  - For $t > 2$: $v_C(t) = 10 \left(1 - e^{-0.5t}\right) - 10 \left(1 - e^{-0.5(t-2)}\right) = 10 e^{-0.5t} (e^1 - 1) = 17.18 e^{-0.5t}\,\text{V}$. (1.5 Marks)

---

### Q26. Convolution Integral Calculation
**Question:** Find the response $y(t)$ of an LTI system with impulse response $h(t) = e^{-3t} u(t)$ to an input $x(t) = e^{-t} u(t)$ using the Convolution Integral directly in time domain.

**Solution & Step Marking:**
- Formula: $y(t) = \int_0^t x(\tau) h(t-\tau) d\tau = \int_0^t e^{-\tau} e^{-3(t-\tau)} d\tau$. (2 Marks)
- Factor out $e^{-3t}$: $y(t) = e^{-3t} \int_0^t e^{-\tau} e^{3\tau} d\tau = e^{-3t} \int_0^t e^{2\tau} d\tau$. (3 Marks)
- Evaluate integral: $\int_0^t e^{2\tau} d\tau = \left. \frac{e^{2\tau}}{2} \right|_0^t = \frac{e^{2t} - 1}{2}$. (3 Marks)
- $y(t) = e^{-3t} \left[ \frac{e^{2t} - 1}{2} \right] = \frac{1}{2} \left( e^{-t} - e^{-3t} \right) u(t)$. (2 Marks)

---

### Q27. Two-Port Z to Y Parameter Conversion
**Question:** Given the Z-parameter matrix $[Z] = \begin{bmatrix} 8 & 4 \\ 4 & 12 \end{bmatrix}\,\Omega$, determine the corresponding Y-parameter and h-parameter matrices.

**Solution & Step Marking:**
- Determinant $\Delta_Z = (8)(12) - (4)(4) = 96 - 16 = 80\,\Omega^2$. (2 Marks)
- **Y-Parameters ($[Y] = [Z]^{-1}$):**
  - $Y_{11} = \frac{Z_{22}}{\Delta_Z} = \frac{12}{80} = 0.15\,\text{S}$. (1 Mark)
  - $Y_{12} = \frac{-Z_{12}}{\Delta_Z} = \frac{-4}{80} = -0.05\,\text{S}$. (1 Mark)
  - $Y_{21} = \frac{-Z_{21}}{\Delta_Z} = \frac{-4}{80} = -0.05\,\text{S}$. (1 Mark)
  - $Y_{22} = \frac{Z_{11}}{\Delta_Z} = \frac{8}{80} = 0.10\,\text{S}$. (1 Mark)
  - $[Y] = \begin{bmatrix} 0.15 & -0.05 \\ -0.05 & 0.10 \end{bmatrix}\,\text{S}$.
- **h-Parameters:**
  - $h_{11} = \frac{\Delta_Z}{Z_{22}} = \frac{80}{12} = 6.67\,\Omega$. (1 Mark)
  - $h_{12} = \frac{Z_{12}}{Z_{22}} = \frac{4}{12} = 0.333$. (1 Mark)
  - $h_{21} = -\frac{Z_{21}}{Z_{22}} = -\frac{4}{12} = -0.333$. (1 Mark)
  - $h_{22} = \frac{1}{Z_{22}} = \frac{1}{12} = 0.0833\,\text{S}$. (1 Mark)

---

### Q28. Parallel Interconnection of Two-Port Networks
**Question:** Two identical 2-port networks with admittance matrix $[Y_A] = [Y_B] = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}\,\text{S}$ are connected in parallel. Determine the overall Y-parameters and open-circuit voltage ratio $A$ of the combined network.

**Solution & Step Marking:**
- By parallel interconnection theorem ($[Y_{total}] = [Y_A] + [Y_B]$): (2 Marks)
  - $[Y_{total}] = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix} + \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 4 & -2 \\ -2 & 4 \end{bmatrix}\,\text{S}$. (3 Marks)
- Conversion to Transmission parameter $A$:
  - From conversion table, $A = -\frac{Y_{22}}{Y_{21}}$. (2.5 Marks)
  - $A = -\frac{4}{-2} = 2$. (2.5 Marks)

---

### Q29. Balanced Delta Load Analysis
**Question:** A balanced delta-connected load with impedance $Z_\Delta = (15 + j 20)\,\Omega$ per phase is connected across a $415\,\text{V}$, 3-phase, 50 Hz supply. Compute phase current, line current, active power, and reactive power.

**Solution & Step Marking:**
- $V_L = V_{ph} = 415\,\text{V}$. (1 Mark)
- $|Z_{ph}| = \sqrt{15^2 + 20^2} = \sqrt{225 + 400} = \sqrt{625} = 25\,\Omega$. Phase angle $\phi = \tan^{-1}(20/15) = 53.13^\circ$. (2 Marks)
- Phase current $I_{ph} = \frac{V_{ph}}{|Z_{ph}|} = \frac{415}{25} = 16.6\,\text{A}$. (2 Marks)
- Line current $I_L = \sqrt{3} I_{ph} = \sqrt{3} \times 16.6 = 28.75\,\text{A}$. (2 Marks)
- Active Power $P = \sqrt{3} V_L I_L \cos\phi = \sqrt{3} \times 415 \times 28.75 \times \cos(53.13^\circ) = 20,664 \times 0.6 = 12,398.4\,\text{W} = 12.4\,\text{kW}$. (1.5 Marks)
- Reactive Power $Q = \sqrt{3} V_L I_L \sin\phi = 20,664 \times 0.8 = 16,531.2\,\text{VAR} = 16.53\,\text{kVAR}$. (1.5 Marks)

---

### Q30. Comprehensive Two-Wattmeter Power Calculation
**Question:** The input power to a 3-phase induction motor is measured using the two-wattmeter method. The readings are $W_1 = 5.2\,\text{kW}$ and $W_2 = -1.2\,\text{kW}$ across a $400\,\text{V}$ line supply. Calculate:
1. Total Active Power consumed.
2. Load Power Factor $\cos\phi$.
3. Total Line Current $I_L$.

**Solution & Step Marking:**
- **Part 1: Total Active Power**
  - $P = W_1 + W_2 = 5.2 + (-1.2) = 4.0\,\text{kW} = 4000\,\text{W}$. (2 Marks)
- **Part 2: Power Factor**
  - $W_1 - W_2 = 5.2 - (-1.2) = 6.4\,\text{kW} = 6400\,\text{W}$. (1 Mark)
  - $\tan\phi = \sqrt{3} \frac{W_1 - W_2}{W_1 + W_2} = \sqrt{3} \frac{6.4}{4.0} = 1.732 \times 1.6 = 2.7713$. (2 Marks)
  - $\phi = \tan^{-1}(2.7713) = 70.15^\circ$. (1 Mark)
  - Power factor $\cos\phi = \cos(70.15^\circ) = 0.3396$ (Lagging). (2 Marks)
- **Part 3: Line Current**
  - $P = \sqrt{3} V_L I_L \cos\phi \implies 4000 = \sqrt{3} \times 400 \times I_L \times 0.3396$. (1 Mark)
  - $4000 = 235.28 \cdot I_L \implies I_L = \frac{4000}{235.28} = 17.00\,\text{A}$. (1 Mark)

---
