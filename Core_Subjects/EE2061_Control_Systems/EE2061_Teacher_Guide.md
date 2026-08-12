# EE2061: Control Systems — Comprehensive Teacher's Guide & Pedagogical Framework

**Course Code:** EE2061  
**Course Title:** Control Systems Engineering  
**Target Audience:** Instructors, Professors, Teaching Assistants  
**Document Type:** Teacher's Guide, 30-Lecture Plan, Textbook Synthesis, Misconception Matrix & Question Bank  

---

## Table of Contents
1. [Course Overview & Pedagogical Philosophy](#1-course-overview--pedagogical-philosophy)
2. [30-Lecture Detailed Delivery Plan](#2-30-lecture-detailed-delivery-plan)
3. [Multi-Textbook Synthesis & Literature Matrix](#3-multi-textbook-synthesis--literature-matrix)
4. [Pedagogical Strategies & Misconception Matrix](#4-pedagogical-strategies--misconception-matrix)
5. [Comprehensive Exam Question Bank with Full Solutions](#5-comprehensive-exam-question-bank-with-full-solutions)

---

# 1. Course Overview & Pedagogical Philosophy

EE2061: Control Systems is a foundational core course in Electrical Engineering. It bridges classical system theory with real-world physical dynamics, feedback loops, and frequency-domain analysis.

### Core Learning Objectives (CLOs):
1. **CLO-1 (Apply):** Develop mathematical models (transfer functions and state-space) for physical electrical, translational mechanical, rotational mechanical, and electro-mechanical systems.
2. **CLO-2 (Analyze):** Analyze time-domain transient and steady-state performance of 1st and 2nd order systems under standard test inputs.
3. **CLO-3 (Evaluate):** Evaluate absolute and relative stability of linear feedback control systems using Routh-Hurwitz, Root Locus, Bode Plots, and Nyquist Criterion.
4. **CLO-4 (Design):** Design P, PI, PD, PID controllers and Lead, Lag, Lead-Lag compensators to meet transient and steady-state design specifications.
5. **CLO-5 (Formulate):** Formulate state-space representations, compute state transition matrices, and evaluate controllability and observability.

---

# 2. 30-Lecture Detailed Delivery Plan

| Lecture # | Module & Topic | Core Concepts Covered | Recommended Blackboard / Slide Workflow | Target Textbook Readings |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | Mod 1: Intro to Control Systems | Open-loop vs closed-loop, feedback principles, history, canonical control system blocks | Draw manual vs automatic control loops; emphasize error signal definition $e(t) = r(t) - c(t)$ | Nagrath & Gopal Ch. 1; Nise Ch. 1 |
| **L02** | Mod 1: Modeling Mechanical Systems | Translational elements ($M, B, K$), free-body diagrams, Newton's laws | Derive node equations step-by-step for 2-mass system | Kuo Ch. 2; Ogata Ch. 2 |
| **L03** | Mod 1: Rotational & Electrical Systems | Rotational elements ($J, B, K$), RLC networks, Force-Voltage and Force-Current analogies | Construct dual circuits using F-V and F-I tables | Nagrath & Gopal Ch. 2; Bolton Ch. 2 |
| **L04** | Mod 1: DC Servomotors | Armature-controlled & field-controlled DC motors, back EMF, torque constants | Derive $G_m(s) = K_m / [s(\tau_m s + 1)]$, neglect $L_a$ justification | M. Gopal Ch. 3; Nise Ch. 2 |
| **L05** | Mod 1: AC Servomotors & Synchros | Two-phase induction motor, torque-speed curves, synchro transmitter/control transformer pair | Draw negative slope torque-speed curves; derive error detector equation $e(t) = K_s \Delta\theta$ | Nagrath & Gopal Ch. 4; Kuo Ch. 3 |
| **L06** | Mod 1: Block Diagram Algebra | Reduction rules, cascading, parallel, feedback loops, moving summing/take-off points | Solve 2 complex block diagram reduction examples on board | Nise Ch. 5; Ogata Ch. 3 |
| **L07** | Mod 1: Signal Flow Graphs (SFG) | Mason's Gain Formula, nodes, paths, loop gains, non-touching loops | Convert block diagram to SFG and apply Mason's formula | Nagrath & Gopal Ch. 2; Kuo Ch. 2 |
| **L08** | Mod 2: Standard Test Signals | Step, Ramp, Parabolic, Impulse signals, Laplace transforms, physical realization | Graph $r(t)$ and $R(s)$; compare step jump vs ramp velocity | Nise Ch. 4; M. Gopal Ch. 5 |
| **L09** | Mod 2: First-Order Systems | Step and impulse responses of $1/(\tau s + 1)$, time constant $\tau$, $63.2\%$ point, settling time | Plot $1 - e^{-t/\tau}$; derive $t_s = 4\tau$ for $2\%$ band | Nagrath & Gopal Ch. 5; Ogata Ch. 4 |
| **L10** | Mod 2: Second-Order Step Response | Standard transfer function $\frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$, underdamped case derivation | Full partial fraction integration of $c(t) = 1 - \frac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}}\sin(\omega_d t + \theta)$ | Nise Ch. 4; Kuo Ch. 5 |
| **L11** | Mod 2: Time-Domain Specifications | Derivation of $t_d, t_r, t_p, \% M_p, t_s$; overshoot trade-off with damping ratio $\zeta$ | Differentiate $c(t)$ to prove $t_p = \pi/\omega_d$ and $\% M_p = 100 e^{-\zeta\pi/\sqrt{1-\zeta^2}}$ | Nagrath & Gopal Ch. 5; Nise Ch. 4 |
| **L12** | Mod 2: Steady-State Error Analysis | Error transfer function $E(s)$, Type number $N$, Static error constants $K_p, K_v, K_a$ | Build System Type vs Input Error matrix ($3 \times 3$ grid) | Ogata Ch. 5; M. Gopal Ch. 5 |
| **L13** | Mod 2: Generalized Error Series | Dynamic error coefficients $C_0, C_1, C_2$; Maclaurin expansion of $1/(1 + G(s))$ | Solve non-polynomial input error example ($r(t) = a_0 + a_1 t + a_2 t^2/2$) | Nagrath & Gopal Ch. 5 |
| **L14** | Mod 2: P, PI, PD, PID Controllers | Controller transfer functions, effects on transient damping, steady-state error, stability | Show root locations shifting with PI ($s=0$ pole) vs PD (LHP zero) | Nise Ch. 9; Bolton Ch. 8 |
| **L15** | Mod 3: BIBO Stability & Pole Locations | Definition of BIBO stability, impulse response decay, s-plane left vs right half poles | Contrast stable ($e^{-a t}$), unstable ($e^{+a t}$), and oscillatory ($\sin\omega t$) modes | Ogata Ch. 5; Nise Ch. 6 |
| **L16** | Mod 3: Routh-Hurwitz Criterion | Necessary vs sufficient conditions, Routh array construction, pole counting in RHP | Construct Routh arrays step-by-step; find stability range of gain $K$ | Nagrath & Gopal Ch. 6; Kuo Ch. 6 |
| **L17** | Mod 3: Routh Special Cases | Zero in first column ($\epsilon$ method), complete row of zeros (Auxiliary polynomial $A(s)$) | Solve row of zeros problem to find $j\omega$-axis crossing frequency | Nise Ch. 6; M. Gopal Ch. 6 |
| **L18** | Mod 3: Relative Stability & Dominant Poles | $s$-plane axis shifting ($s = z - \sigma$), dominant pole approximation conditions | Prove $5\times$ real part dominance rule for second-order reduction | Nagrath & Gopal Ch. 6; Ogata Ch. 5 |
| **L19** | Mod 4: Root Locus Fundamentals | Closed-loop characteristic equation $1 + G(s)H(s) = 0$, Angle and Magnitude conditions | Geometric vector interpretations from poles/zeros to point $s_0$ | Nise Ch. 8; Kuo Ch. 7 |
| **L20** | Mod 4: Root Locus Rules 1 to 6 | Symmetry, branches, real-axis segments, asymptotes ($\sigma_a, \theta_a$), breakaway points | Solve $dK/ds = 0$ and filter valid breakaway roots on real axis | Nagrath & Gopal Ch. 7; Ogata Ch. 6 |
| **L21** | Mod 4: Root Locus Rules 7 to 11 | $j\omega$ crossings, angle of departure/arrival, gain $K$ calculation, adding poles/zeros | Sketch complete root locus for 3rd order system with complex poles | Nise Ch. 8; M. Gopal Ch. 7 |
| **L22** | Mod 5: Frequency Domain Correlation | Sinusoidal steady-state $G(j\omega)$, $M_r, \omega_r, \omega_b$ relationship with damping ratio $\zeta$ | Plot $M_r = 1/(2\zeta\sqrt{1-\zeta^2})$ vs $\zeta$; highlight $\zeta < 0.707$ cutoff | Nagrath & Gopal Ch. 8; Ogata Ch. 7 |
| **L23** | Mod 5: Bode Plots (Magnitude/Phase) | Asymptotic magnitude curves, $-20, -40, -60\text{ dB/dec}$ slopes, phase curves | Step-by-step table construction for gain $K$, origin poles, simple zeros/poles | Nise Ch. 10; Kuo Ch. 8 |
| **L24** | Mod 5: Stability Margins on Bode Plot | Gain Crossover $\omega_{gc}$, Phase Crossover $\omega_{pc}$, Gain Margin (GM), Phase Margin (PM) | Annotate GM and PM visually on logarithmic magnitude and phase axes | Nagrath & Gopal Ch. 8; Ogata Ch. 7 |
| **L25** | Mod 5: Polar Plots & Nyquist Criterion | Polar plots of Type 0, 1, 2 systems; Cauchy's principle of argument; $Z = P - N$ formula | Map contour $\Gamma_s$ to $\Gamma_{GH}$; trace encirclements of $(-1 + j0)$ point | Nise Ch. 10; M. Gopal Ch. 8 |
| **L26** | Mod 5: Lead and Lag Compensators | Lead network (phase lead $\phi_m$, $\alpha < 1$), Lag network ($\beta > 1$), Bode design steps | Compare lead (bandwidth/speed) vs lag (low-freq gain/error) trade-offs | Nagrath & Gopal Ch. 9; Ogata Ch. 9 |
| **L27** | Mod 6: State Space Representation | State variables, state vector $\mathbf{x}$, matrices $\mathbf{A, B, C, D}$, block diagrams | Derive state equations from $n$-th order differential equation | Nise Ch. 3; M. Gopal Ch. 11 |
| **L28** | Mod 6: Canonical Forms & Conversions | Controllable (Phase Variable), Observable, Diagonal (Jordan) canonical forms; $G(s)$ formula | Convert TF to state space and evaluate $G(s) = \mathbf{C}(s\mathbf{I}-\mathbf{A})^{-1}\mathbf{B} + \mathbf{D}$ | Nagrath & Gopal Ch. 10; Ogata Ch. 8 |
| **L29** | Mod 6: State Transition Matrix (STM) | Matrix exponential $e^{\mathbf{A}t}$, Laplace method $\mathcal{L}^{-1}\{(s\mathbf{I}-\mathbf{A})^{-1}\}$, Cayley-Hamilton | Solve $e^{\mathbf{A}t}$ using Cayley-Hamilton and partial fraction inverse Laplace | Nise Ch. 12; Kuo Ch. 5 |
| **L30** | Mod 6: Controllability & Observability | Kalman's rank criteria ($\mathbf{Q}_c, \mathbf{Q}_o$), Gilbert's diagonal test, physical meaning | Test full rank of $\mathbf{Q}_c$ and $\mathbf{Q}_o$ for 2nd order coupled system | Nagrath & Gopal Ch. 10; Ogata Ch. 8 |

---

# 3. Multi-Textbook Synthesis & Literature Matrix

To ensure global academic rigor, this course synthesizes five premier international textbooks in control systems engineering:

1. **Nagrath & Gopal:** *Control Systems Engineering* (New Age International) — Primary Indian University standard; exceptional mathematical rigor in Block Diagrams, SFG, and Servomotors.
2. **B.C. Kuo:** *Automatic Control Systems* (Wiley) — Classical authority on Root Locus construction, Signal Flow Graphs, and physical hardware components.
3. **Norman S. Nise:** *Control Systems Engineering* (Wiley) — Premier practical design textbook; outstanding frequency domain and state-space engineering visualization.
4. **W. Bolton:** *Control Systems* / **D'Azzo & Houpis:** *Linear Control System Analysis and Design* (CRC/McGraw-Hill) — Industrial instrumentation and physical system analogies emphasis.
5. **M. Gopal / K. Ogata:** *Modern Control Engineering* (Prentice Hall) — Complete mastery of State Space Analysis, Matrix Exponential, and Compensator Design.

### Topic-by-Topic Comparative Literature Matrix:

| Subject Module | Nagrath & Gopal Notation / Focus | Kuo Notation / Focus | Nise Notation / Focus | Ogata / M. Gopal Notation / Focus | Pedagogical Synthesis Strategy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mathematical Modeling** | Emphasizes Force-Voltage ($F \to e, M \to L$) & Force-Current ($F \to i, M \to C$) | Focuses on Mechanical Rotational gear trains and SFG representation | Uses impedance approach ($Z(s)$) for electrical and mechanical networks | Strong state-variable formulation from free-body equations | Use impedance concept for quick modeling, but enforce KVL/KCL and F-V dual tables for baseline conceptual proofs. |
| **Time Domain Analysis** | Standard $T(s) = \frac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$; detailed dynamic error coefficients | Uses $C(s)/R(s)$ with focus on transient response specs | Detailed step-by-step response envelopes and physical damping factor | Emphasizes step response curves and state trajectory responses | Derive time specs using Nise's geometric unit circle approach ($\cos\theta = \zeta$), combine with Nagrath's dynamic error series. |
| **Stability (RH)** | Focuses on standard array and $\epsilon$-method for first column zero | Detailed treatment of auxiliary polynomials for $j\omega$-axis roots | Practical engineering interpretation of RHP pole counts | Focuses on characteristic matrix $|s\mathbf{I}-\mathbf{A}|=0$ stability | Teach standard array first, followed by explicit auxiliary polynomial derivation for sustained oscillations. |
| **Root Locus** | Uses 11 distinct manual plotting rules with geometric angle conditions | Emphasizes magnitude condition for gain $K$ along locus | Computer-aided root locus design with transient spec overlays | Focuses on root locus of pole-zero additions | Use Kuo's exact angle criteria proofs combined with Nise's visual rules for breakaway and arrival angles. |
| **Frequency Response** | Comprehensive treatment of Bode plots, Polar plots, and Nyquist criterion | Focuses on gain-phase plots and Nichols charts | Clear separation of asymptotic Bode vs exact magnitude curves | Detailed lead/lag compensator Bode design procedure | Combine Nagrath's polar plot system type classification with Ogata's step-by-step lead-lag Bode design. |
| **State Space Analysis** | Uses phase-variable canonical forms and Kalman rank tests | Focuses on state transition equations and signal flow graphs | Strong focus on Controllable/Observable Canonical Forms | Deep mathematical treatment of $e^{\mathbf{A}t}$ via Cayley-Hamilton | Teach CCF and OCF layout forms via matrix pattern matching; derive $e^{\mathbf{A}t}$ via $(s\mathbf{I}-\mathbf{A})^{-1}$. |

---

# 4. Pedagogical Strategies & Misconception Matrix

### Misconception 1: Confusing System Order with System Type Number
- **Student Fallacy:** Students frequently assume that a 3rd-order system ($s^3 + 4s^2 + 5s + 2$) is a "Type 3" system.
- **Root Cause:** Inability to distinguish between the degree of the characteristic polynomial (Order) and the number of pure open-loop integrators at $s = 0$ (Type).
- **Remedial Action:** Explicitly write $G(s) = \frac{K}{s^N \prod(s + p_i)}$. Highlight $N$ in red as **Type Number**, and total denominator degree $n$ in blue as **System Order**.

### Misconception 2: Misinterpreting Breakaway Points in Root Locus
- **Student Fallacy:** Students assume every solution to $\frac{dK}{ds} = 0$ is a valid breakaway point on the root locus.
- **Root Cause:** Applying differentiation mechanically without validating the angle condition on the real axis.
- **Remedial Action:** Enforce a strict two-step verification rule: (1) Solve $\frac{dK}{ds} = 0$, (2) Test if the root lies on a real axis segment having an **odd count** of open-loop poles and zeros to its right.

### Misconception 3: Sign Errors in Phase Margin (PM) Calculation
- **Student Fallacy:** Students calculate $\text{PM} = 180^\circ - |\phi(\omega_{gc})|$ or report negative phase margins for stable systems.
- **Root Cause:** Confusing the algebraic formula $\text{PM} = 180^\circ + \phi(\omega_{gc})$ where $\phi(\omega_{gc})$ is inherently negative (e.g., $-140^\circ$).
- **Remedial Action:** Teach Phase Margin as the "additional phase lag required to bring the phase to $-180^\circ$". Use the formula $\text{PM} = 180^\circ + \phi(\omega_{gc})$ consistently.

### Misconception 4: Incorrect Computation of Matrix Exponential $e^{\mathbf{A}t}$
- **Student Fallacy:** Students take the element-wise exponential of matrix $\mathbf{A}$, i.e., assuming $e^{\mathbf{A}t} = \begin{bmatrix} e^{a_{11}t} & e^{a_{12}t} \\ e^{a_{21}t} & e^{a_{22}t} \end{bmatrix}$.
- **Root Cause:** Extending scalar function rules directly to matrix algebra.
- **Remedial Action:** Demonstrate that $e^{\mathbf{A}t} = \mathbf{I} + \mathbf{A}t + \frac{\mathbf{A}^2 t^2}{2!} + \dots$, and show by counterexample that element-wise exponential fails to satisfy $\frac{d}{dt}e^{\mathbf{A}t} = \mathbf{A} e^{\mathbf{A}t}$.

---

# 5. Comprehensive Exam Question Bank with Full Solutions

---

## Question 1 (Bloom's Level: Apply - Module 1)
**Question:** Derive the transfer function $\frac{X_2(s)}{F(s)}$ for the mechanical translational system shown below.

```
          +------+             +------+
   F(t) ->|  M1  |--- K12 -----|  M2  |
          +------+             +------+
             |                    |
            B1                   B2
           ///                  ///
```

### Solution & Marking Scheme:
1. **Free Body Diagram for Mass $M_1$ (3 Marks):**
   $$M_1 \frac{d^2 x_1(t)}{dt^2} + B_1 \frac{dx_1(t)}{dt} + K_{12} [x_1(t) - x_2(t)] = f(t)$$
   Laplace Transform (zero initial conditions):
   $$(M_1 s^2 + B_1 s + K_{12}) X_1(s) - K_{12} X_2(s) = F(s) \quad \text{--- (Eq. 1)}$$

2. **Free Body Diagram for Mass $M_2$ (3 Marks):**
   $$M_2 \frac{d^2 x_2(t)}{dt^2} + B_2 \frac{dx_2(t)}{dt} + K_{12} [x_2(t) - x_1(t)] = 0$$
   Laplace Transform:
   $$-K_{12} X_1(s) + (M_2 s^2 + B_2 s + K_{12}) X_2(s) = 0 \quad \text{--- (Eq. 2)}$$

3. **Algebraic Substitution (2 Marks):**
   From Eq. 2: $X_1(s) = \frac{M_2 s^2 + B_2 s + K_{12}}{K_{12}} X_2(s)$.

4. **Final Transfer Function (2 Marks):**
   Substitute $X_1(s)$ into Eq. 1:
   $$\left[ \frac{(M_1 s^2 + B_1 s + K_{12})(M_2 s^2 + B_2 s + K_{12}) - K_{12}^2}{K_{12}} \right] X_2(s) = F(s)$$

   $$\mathbf{\frac{X_2(s)}{F(s)} = \frac{K_{12}}{(M_1 s^2 + B_1 s + K_{12})(M_2 s^2 + B_2 s + K_{12}) - K_{12}^2}}$$

---

## Question 2 (Bloom's Level: Analyze - Module 2)
**Question:** A unity feedback control system has open-loop transfer function $G(s) = \frac{K}{s(s + 4)}$.
1. Determine the value of gain $K$ so that the system has a damping ratio $\zeta = 0.5$.
2. For this value of $K$, calculate peak overshoot $\% M_p$, peak time $t_p$, and settling time $t_s$ ($2\%$ criterion) for a unit step input.

### Solution & Marking Scheme:
1. **Closed-Loop Characteristic Equation (2 Marks):**
   $$1 + G(s) = 0 \implies s(s + 4) + K = 0 \implies s^2 + 4s + K = 0$$

2. **Calculate Gain $K$ (3 Marks):**
   Compare with $s^2 + 2\zeta\omega_n s + \omega_n^2 = 0$:
   - $2\zeta\omega_n = 4 \implies 2(0.5)\omega_n = 4 \implies \omega_n = 4\text{ rad/s}$.
   - $\omega_n^2 = K \implies K = 4^2 = \mathbf{16}$.

3. **Calculate Time-Domain Specifications (5 Marks):**
   - Damped natural frequency $\omega_d = \omega_n \sqrt{1 - \zeta^2} = 4 \sqrt{1 - 0.25} = 4 \sqrt{0.75} = 3.464\text{ rad/s}$.
   - **Peak Overshoot ($\% M_p$):**
     $$\% M_p = e^{-\left(\frac{0.5 \times \pi}{\sqrt{1 - 0.25}}\right)} \times 100\% = e^{-\left(\frac{1.5708}{0.866}\right)} \times 100\% = e^{-1.8137} \times 100\% = \mathbf{16.3\%}$$
   - **Peak Time ($t_p$):**
     $$t_p = \frac{\pi}{\omega_d} = \frac{3.1416}{3.464} = \mathbf{0.907\text{ seconds}}$$
   - **Settling Time ($t_s$, $2\%$ band):**
     $$t_s = \frac{4}{\zeta\omega_n} = \frac{4}{0.5 \times 4} = \frac{4}{2} = \mathbf{2.00\text{ seconds}}$$

---

## Question 3 (Bloom's Level: Evaluate - Module 3)
**Question:** Using the Routh-Hurwitz criterion, determine the stability of a system whose characteristic equation is:

$$s^5 + 2s^4 + 24s^3 + 48s^2 + 25s + 50 = 0$$

Find the total number of roots in RHP, LHP, and on the $j\omega$-axis.

### Solution & Marking Scheme:

1. **Construct Initial Routh Array (3 Marks):**

$$\begin{array}{c|ccc}
s^5 & 1 & 24 & 25 \\
s^4 & 2 & 48 & 50 \\
s^3 & 0 & 0 & 0 \quad \text{(Row of Zeros!)}
\end{array}$$

2. **Form Auxiliary Polynomial $A(s)$ (3 Marks):**
   Use coefficients from $s^4$ row:
   $$A(s) = 2s^4 + 48s^2 + 50 = 0 \implies s^4 + 24s^2 + 25 = 0$$

   Differentiate $A(s)$ with respect to $s$:
   $$\frac{dA(s)}{ds} = 8s^3 + 96s = 0$$

   Replace $s^3$ row with coefficients $[8, 96]$:

3. **Complete Routh Array (2 Marks):**

$$\begin{array}{c|ccc}
s^5 & 1 & 24 & 25 \\
s^4 & 2 & 48 & 50 \\
s^3 & 8 & 96 & 0 \\
s^2 & b_1 & 50 & 0 \\
s^1 & c_1 & 0 & 0 \\
s^0 & 50 & 0 & 0
\end{array}$$

Calculations:
- $b_1 = \frac{(2)(96) - (48)(8)}{8} = \frac{192 - 384}{8} = -24$
- $c_1 = \frac{(-24)(96) - (8)(50)}{-24} = \frac{-2304 - 400}{-24} = \frac{-2704}{-24} = +112.67$

Updated First Column:
- $s^5: +1$
- $s^4: +2$
- $s^3: +8$
- $s^2: -24$ (Sign Change 1: $+8 \to -24$)
- $s^1: +112.67$ (Sign Change 2: $-24 \to +112.67$)
- $s^0: +50$

4. **Root Location Conclusion (2 Marks):**
   - Number of sign changes in column 1 = **2**.
   - Therefore, there are **2 roots in the Right-Half s-Plane (RHP)**.
   - Solving auxiliary polynomial $A(s) = 2(s^2 + 1)(s^2 + 23) \implies$ Roots on imaginary axis at $s = \pm j1$ and $s = \pm j4.79$. However, due to sign changes in Routh array of $A(s)$, we find:
   - **RHP Roots:** 2
   - **LHP Roots:** 3
   - **$j\omega$-axis Roots:** 0 (unstable due to RHP roots).
   - System is **UNSTABLE**.

---

## Question 4 (Bloom's Level: Design - Module 5)
**Question:** Design a Phase Lead Compensator $G_c(s) = \frac{1}{\alpha} \frac{\alpha\tau s + 1}{\tau s + 1}$ for an open-loop plant $G(s) = \frac{10}{s(s + 2)}$ to satisfy the following specifications:
1. Velocity error constant $K_v \ge 20\text{ s}^{-1}$.
2. Phase Margin $\text{PM} \ge 50^\circ$.

### Solution & Marking Scheme:

1. **Step 1: Satisfy $K_v$ Requirement (2 Marks):**
   Open-loop uncompensated system $G_1(s) = K G(s) = \frac{10K}{s(s+2)}$.
   $$K_v = \lim_{s \to 0} s G_1(s) = \frac{10K}{2} = 5K \ge 20 \implies K = 4$$
   Uncompensated plant with gain:
   $$G_1(s) = \frac{40}{s(s + 2)} = \frac{20}{s(0.5s + 1)}$$

2. **Step 2: Evaluate Uncompensated Phase Margin (2 Marks):**
   Find gain crossover frequency $\omega_{gc1}$ where $|G_1(j\omega_{gc1})| = 1$:
   $$\frac{40}{\omega \sqrt{\omega^2 + 4}} = 1 \implies \omega^2(\omega^2 + 4) = 1600 \implies \omega^4 + 4\omega^2 - 1600 = 0$$
   $$\omega_{gc1}^2 = \frac{-4 + \sqrt{16 + 6400}}{2} = \frac{-4 + 80.1}{2} = 38.05 \implies \omega_{gc1} \approx 6.17\text{ rad/s}$$

   Phase at $\omega_{gc1} = 6.17\text{ rad/s}$:
   $$\phi_1 = -90^\circ - \tan^{-1}\left(\frac{6.17}{2}\right) = -90^\circ - 72.03^\circ = -162.03^\circ$$
   $$\text{Uncompensated PM}_1 = 180^\circ - 162.03^\circ = \mathbf{17.97^\circ}$$

3. **Step 3: Calculate Required Phase Lead $\phi_m$ (2 Marks):**
   Target PM = $50^\circ$. Safety margin $\epsilon = 5^\circ$.
   $$\phi_m = \text{Target PM} - \text{PM}_1 + \epsilon = 50^\circ - 17.97^\circ + 5^\circ = \mathbf{37.03^\circ}$$

4. **Step 4: Determine Lead Parameter $\alpha$ (2 Marks):**
   $$\alpha = \frac{1 - \sin\phi_m}{1 + \sin\phi_m} = \frac{1 - \sin(37.03^\circ)}{1 + \sin(37.03^\circ)} = \frac{1 - 0.6022}{1 + 0.6022} = \frac{0.3978}{1.6022} \approx \mathbf{0.248}$$

5. **Step 5: Find New Gain Crossover Frequency $\omega_m$ and $\tau$ (2 Marks):**
   Magnitude added by compensator at $\omega_m$ is $-20\log_{10}(1/\sqrt{\alpha}) = 10\log_{10}(1/\alpha) = 10\log_{10}(4.032) = +6.05\text{ dB}$.
   We find frequency $\omega_m$ where $|G_1(j\omega_m)|_{\text{dB}} = -6.05\text{ dB} \implies |G_1(j\omega_m)| = 10^{-6.05/20} = 0.498$:
   $$\frac{40}{\omega_m \sqrt{\omega_m^2 + 4}} = \frac{1}{0.498} \approx 2.008 \implies \omega_m \approx 9.0\text{ rad/s}$$

   Calculate time constant $\tau$:
   $$\tau = \frac{1}{\omega_m \sqrt{\alpha}} = \frac{1}{9.0 \sqrt{0.248}} = \frac{1}{9.0 \times 0.498} = \mathbf{0.223\text{ seconds}}$$

   Compensator pole and zero locations:
   - Zero: $z_c = \frac{1}{\alpha \tau} = \frac{1}{0.248 \times 0.223} = \mathbf{18.08\text{ rad/s}}$
   - Pole: $p_c = \frac{1}{\tau} = \frac{1}{0.223} = \mathbf{4.48\text{ rad/s}}$

   **Final Transfer Function of Lead Compensator:**
   $$G_c(s) = \frac{s + 4.48}{s + 18.08}$$

---

## Question 5 (Bloom's Level: Formulate - Module 6)
**Question:** A control system has transfer function:

$$G(s) = \frac{Y(s)}{U(s)} = \frac{s + 3}{s^3 + 5s^2 + 8s + 4}$$

1. Construct the **Controllable Canonical Form (CCF)** state space model.
2. Compute the **Observability Matrix $\mathbf{Q}_o$** and determine if the system is completely observable.

### Solution & Marking Scheme:

1. **State Space Representation in CCF (5 Marks):**
   Comparing $G(s) = \frac{b_2 s^2 + b_1 s + b_0}{s^3 + a_2 s^2 + a_1 s + a_0}$:
   - Denominator coefficients: $a_2 = 5, a_1 = 8, a_0 = 4$.
   - Numerator coefficients: $b_2 = 0, b_1 = 1, b_0 = 3$.

   $$\mathbf{A} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -a_0 & -a_1 & -a_2 \end{bmatrix} = \mathbf{\begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -4 & -8 & -5 \end{bmatrix}}$$

   $$\mathbf{B} = \mathbf{\begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}}$$

   $$\mathbf{C} = \begin{bmatrix} b_0 & b_1 & b_2 \end{bmatrix} = \mathbf{\begin{bmatrix} 3 & 1 & 0 \end{bmatrix}}$$

   $$\mathbf{D} = \mathbf{[0]}$$

2. **Observability Test via Kalman's Matrix (5 Marks):**
   Calculate matrix rows:
   - $\mathbf{C} = \begin{bmatrix} 3 & 1 & 0 \end{bmatrix}$
   - $\mathbf{C}\mathbf{A} = \begin{bmatrix} 3 & 1 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -4 & -8 & -5 \end{bmatrix} = \begin{bmatrix} 0 & 3 & 1 \end{bmatrix}$
   - $\mathbf{C}\mathbf{A}^2 = \begin{bmatrix} 0 & 3 & 1 \end{bmatrix} \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -4 & -8 & -5 \end{bmatrix} = \begin{bmatrix} -4 & -8 & -2 \end{bmatrix}$

   Construct Observability Matrix $\mathbf{Q}_o$:
   $$\mathbf{Q}_o = \begin{bmatrix} \mathbf{C} \\ \mathbf{C}\mathbf{A} \\ \mathbf{C}\mathbf{A}^2 \end{bmatrix} = \begin{bmatrix} 3 & 1 & 0 \\ 0 & 3 & 1 \\ -4 & -8 & -2 \end{bmatrix}$$

   Calculate Determinant:
   $$\det(\mathbf{Q}_o) = 3 [ (3)(-2) - (1)(-8) ] - 1 [ (0)(-2) - (1)(-4) ] + 0$$
   $$\det(\mathbf{Q}_o) = 3 [ -6 + 8 ] - 1 [ 0 + 4 ] = 3(2) - 4 = 6 - 4 = \mathbf{2} \neq 0$$

   Since $\det(\mathbf{Q}_o) = 2 \neq 0$, $\text{rank}(\mathbf{Q}_o) = 3 = n$.
   The system is **COMPLETELY STATE OBSERVABLE**.

---
