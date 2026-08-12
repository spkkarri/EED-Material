# EE3041: Electric Power Drives - Instructor & Teacher's Guide

---

## Course Overview & Pedagogical Objectives

### Course Description
EE3041: Electric Power Drives is a core 4-credit course for upper-level undergraduate students in Electrical Engineering. The course integrates principles from **Electrical Machines**, **Power Electronics**, and **Control Systems** to analyze, design, and control modern electromechanical drive systems.

### Primary Learning Outcomes (POs)
Upon completing this course, students will be able to:
1. Formulate dynamic multi-quadrant torque equations and select appropriate motor thermal ratings for industrial duty cycles.
2. Derive, simulate, and analyze phase-controlled and chopper-fed DC motor drive systems under continuous and discontinuous conduction modes.
3. Design and analyze AC induction motor control strategies including scalar ($V/f$), rotor resistance, slip power recovery (Kramer/Scherbius), Field Oriented Control (FOC), and Direct Torque Control (DTC).
4. Contrast the operation, back-EMF profile, converter topology, and vector control of Permanent Magnet Synchronous Motors (PMSM) and Brushless DC (BLDC) motors.
5. Apply mathematical reference frame transformations ($abc \to \alpha\beta \to dq$) to design decoupled torque and flux controllers.

---

# Section 1: 30-Lecture Detailed Delivery Plan

## Module 1: Fundamentals & Dynamics of Electric Drives (Lectures 1–5)

### Lecture 1: Course Introduction & Architecture of Electric Drives
- **Learning Objectives:** Identify the core components of an electric drive system; understand the role of power converters, controllers, and motors in industrial automation.
- **Core Concepts & Equations:** Block diagram of drive; power flow directions; converter efficiency; signal flow.
- **Pedagogical Strategy:** Chalkboard drawing of 5-subsystem drive block diagram. Discuss electric vehicle (EV) drive system as a motivating real-world anchor.
- **Example/Numerical Focus:** Calculate overall drive system efficiency from grid to wheels given individual subsystem efficiencies ($\eta_{conv}, \eta_{motor}, \eta_{gear}$).
- **Reading Assignment:** Dubey, Ch. 1, Sec 1.1–1.4.

### Lecture 2: Fundamental Torque Equation & Dynamic Analysis
- **Learning Objectives:** Derive the rotational mechanical dynamic equation; define motor and load torque sign conventions across four quadrants.
- **Core Concepts & Equations:**
  $$T - T_L = J \frac{d\omega_m}{dt}$$
  Accelerating torque $T_{acc}$; polar moment of inertia reduction to motor shaft ($J = J_m + a^2 J_L$).
- **Pedagogical Strategy:** Derive inertia reduction using energy equivalence ($E_k = \frac{1}{2} J_{eq} \omega_m^2$). Use visual arrows for speed and torque polarities.
- **Example/Numerical Focus:** Problem 1.1 from Student Notes (Inertia acceleration time calculation).
- **Reading Assignment:** Subrahmanyam, Ch. 2, Sec 2.1–2.3.

### Lecture 3: Multi-Quadrant Operation of Electric Drives
- **Learning Objectives:** Master the 4-quadrant speed-torque plane; categorize forward/reverse motoring and braking modes.
- **Core Concepts & Equations:** Quadrant definition Q1 ($+T, +\omega$), Q2 ($-T, +\omega$), Q3 ($-T, -\omega$), Q4 ($+T, -\omega$). Mechanical power $P_m = T \cdot \omega_m$.
- **Pedagogical Strategy:** Elevator hoist system case study. Draw cage with counterweight on chalkboard and trace motion in all 4 quadrants.
- **Example/Numerical Focus:** Classify operating quadrants for a crane hoisting and lowering heavy vs light loads at constant speed and during deceleration.
- **Reading Assignment:** Dubey, Ch. 2, Sec 2.2; Dewan et al., Ch. 1.

### Lecture 4: Classification of Load Torques
- **Learning Objectives:** Distinguish between passive and active load torques; model linear, quadratic, and constant power load characteristics.
- **Core Concepts & Equations:**
  $$T_L = T_{L0} + C \omega_m^k \quad (k = 0, 1, 2, -1)$$
- **Pedagogical Strategy:** Graph $T_L$ vs $\omega_m$ for fan loads ($k=2$) vs machine tool spindles ($k=-1$). Emphasize energy savings of VFDs on fan/pump loads ($P \propto \omega^3$).
- **Example/Numerical Focus:** Calculate power demand of a centrifugal pump at 100%, 80%, and 50% speed.
- **Reading Assignment:** Subrahmanyam, Ch. 2, Sec 2.4.

### Lecture 5: Thermal Modeling & Motor Power Rating Selection
- **Learning Objectives:** Model thermal heating and cooling of motors; evaluate continuous (S1), short-time (S2), and intermittent periodic (S3) duty ratings.
- **Core Concepts & Equations:**
  $$\theta(t) = \theta_{ss} \left(1 - e^{-t/\tau_h}\right), \quad T_{eq} = \sqrt{\frac{\sum T_i^2 t_i}{\sum t_i}}$$
- **Pedagogical Strategy:** Plot heating and cooling exponential curves. Derive equivalent torque formula from copper loss heating equivalence ($P_{loss} \propto I^2 \propto T^2$).
- **Example/Numerical Focus:** Select standard motor rating (10 kW, 15 kW, 20 kW) for a fluctuating load cycle (100 N m for 10 min, 50 N m for 5 min, idle for 5 min).
- **Reading Assignment:** Dubey, Ch. 3, Sec 3.1–3.5.

---

## Module 2: DC Motor Drives (Lectures 6–13)

### Lecture 6: DC Motor Steady-State Dynamics & Control Principles
- **Learning Objectives:** Formulate speed-torque characteristics of separately excited DC motors; compare armature voltage control vs field weakening.
- **Core Concepts & Equations:**
  $$E_b = K_m \omega_m, \quad T_e = K_m I_a, \quad \omega_m = \frac{V_a}{K_m} - \frac{R_a}{K_m^2} T_e$$
- **Pedagogical Strategy:** Draw speed-torque linear slopes for varying $V_a$ (parallel shift) vs varying $\Phi$ (slope change). Highlight base speed limit.
- **Example/Numerical Focus:** Calculate speed drop from no-load to full-load for a 220V separately excited DC motor.
- **Reading Assignment:** Mohan et al., Ch. 13, Sec 13.1–13.2.

### Lecture 7: 1-Phase Fully-Controlled Rectifier-Fed DC Drives (CCM)
- **Learning Objectives:** Analyze 1-phase full-converter DC drives in continuous conduction mode; derive average voltage and speed equations.
- **Core Concepts & Equations:**
  $$V_a = \frac{2 V_m}{\pi} \cos\alpha, \quad \omega_m = \frac{2 V_m}{\pi K_m} \cos\alpha - \frac{R_a}{K_m^2} T_e$$
- **Pedagogical Strategy:** Draw voltage and current waveforms for $\alpha = 30^\circ$ and $\alpha = 120^\circ$. Explain inversion mode ($\alpha > 90^\circ$) for regenerative braking.
- **Example/Numerical Focus:** Compute firing angle $\alpha$ to drive a DC motor at 1000 rpm with rated load current fed from 230V AC supply.
- **Reading Assignment:** Dubey, Ch. 4, Sec 4.1–4.3; Dewan et al., Ch. 3.

### Lecture 8: Discontinuous Conduction Mode (DCM) in 1-Phase Converters
- **Learning Objectives:** Identify criteria for discontinuous current conduction; derive voltage expressions involving extinction angle $\beta$.
- **Core Concepts & Equations:**
  $$V_a = \frac{V_m}{\pi}(\cos\alpha - \cos\beta) + \frac{\pi - (\beta - \alpha)}{\pi} E_b$$
  Condition for current zero crossing.
- **Pedagogical Strategy:** Step-by-step waveform construction on grid board showing $i_a(t)$ reaching zero before $\pi + \alpha$. Contrast speed regulation under DCM vs CCM.
- **Example/Numerical Focus:** Solve for extinction angle $\beta$ and speed $\omega_m$ given light load current $I_a = 2\,\text{A}$.
- **Reading Assignment:** Subrahmanyam, Ch. 3, Sec 3.2.

### Lecture 9: 1-Phase Half-Controlled (Semi-Converter) DC Drives
- **Learning Objectives:** Evaluate single-phase semi-converter operation; understand freewheeling diode action and prohibition of regeneration.
- **Core Concepts & Equations:**
  $$V_a = \frac{V_m}{\pi}(1 + \cos\alpha)$$
- **Pedagogical Strategy:** Show how freewheeling diode clamps armature voltage to zero, preventing negative voltage quadrants and improving supply power factor.
- **Example/Numerical Focus:** Compare input displacement factor and THD of semi-converter vs full-converter at $\alpha = 60^\circ$.
- **Reading Assignment:** Dubey, Ch. 4, Sec 4.4.

### Lecture 10: 3-Phase Fully-Controlled Rectifier-Fed DC Drives
- **Learning Objectives:** Analyze 3-phase full converter topology for high-power DC drives; calculate average output voltage and ripple frequency.
- **Core Concepts & Equations:**
  $$V_a = \frac{3 \sqrt{3} V_{m,ph}}{\pi} \cos\alpha = \frac{3 V_{m,LL}}{\pi} \cos\alpha$$
  Ripple frequency $f_{ripple} = 6 f_{line} = 300\,\text{Hz}$.
- **Pedagogical Strategy:** Draw 6-pulse conduction sequence diagram ($T_1 T_2 \to T_2 T_3 \to \dots$). Demonstrate reduced filtering requirement compared to 1-phase drives.
- **Example/Numerical Focus:** Problem 2.1 from Student Notes (3-phase converter drive firing angle calculation).
- **Reading Assignment:** Mohan et al., Ch. 13, Sec 13.3; Leonhard, Ch. 4.

### Lecture 11: Chopper-Fed DC Drives: Motoring & Regenerative Braking
- **Learning Objectives:** Design Class A (motoring) and Class B (regenerative braking) buck/boost chopper drives; calculate current ripple.
- **Core Concepts & Equations:**
  Class A: $V_a = D V_{dc}$. Class B: $V_a = (1-D) V_{dc}$. Peak-to-peak current ripple $\Delta I_a = \frac{V_{dc} D (1-D)}{f_s L_a}$.
- **Pedagogical Strategy:** Show inductor energy storage during $t_{on}$ and release during $t_{off}$. Derive duty cycle for maximum ripple ($D = 0.5$).
- **Example/Numerical Focus:** Calculate smoothing inductance $L_a$ required to limit armature current ripple to less than $10\%$ of rated current at $f_s = 1\,\text{kHz}$.
- **Reading Assignment:** Dubey, Ch. 5, Sec 5.1–5.3.

### Lecture 12: Multi-Quadrant Chopper Drives (Class C, D, E)
- **Learning Objectives:** Construct 2-quadrant and 4-quadrant (H-bridge) chopper drives; implement bipolar and unipolar PWM switching strategies.
- **Core Concepts & Equations:**
  Class E H-Bridge Bipolar PWM: $V_a = (2D - 1) V_{dc}$. Reversible voltage and current polarities.
- **Pedagogical Strategy:** Interactive circuit simulation or step-by-step current path diagrams for all 4 quadrants in an H-bridge.
- **Example/Numerical Focus:** Determine duty cycle $D$ required for reverse braking at $-500\,\text{rpm}$ with rated braking torque.
- **Reading Assignment:** Mohan et al., Ch. 13, Sec 13.4.

### Lecture 13: Closed-Loop Control of DC Drives & Speed/Current Controllers
- **Learning Objectives:** Design cascaded closed-loop control architecture with inner current loop and outer speed loop.
- **Core Concepts & Equations:** Transfer functions of DC motor ($G_m(s) = \frac{1/R_a}{1 + s\tau_a}$), PI controller synthesis ($K_p + \frac{K_i}{s}$), modulus optimum tuning.
- **Pedagogical Strategy:** Draw dual-loop block diagram. Explain why current loop must be inner (faster bandwidth) to protect semiconductor switches against overcurrent.
- **Example/Numerical Focus:** Tune PI current controller parameters ($K_p, K_i$) to achieve critical damping for a given $R_a, L_a$.
- **Reading Assignment:** Leonhard, Ch. 5, Sec 5.1–5.3.

---

## Module 3: Induction Motor Drives (Lectures 14–23)

### Lecture 14: Review of Induction Motor Equivalent Circuit & Dynamics
- **Learning Objectives:** Analyze 3-phase IM equivalent circuit; derive electromagnetic torque equation and breakdown torque $T_{max}$.
- **Core Concepts & Equations:**
  $$T_e = \frac{3 P}{2 \omega_s} \frac{V_s^2 (R'_r/s)}{(R_s + R'_r/s)^2 + (X_s + X'_r)^2}, \quad s_{max} \approx \frac{R'_r}{X_s + X'_r}$$
- **Pedagogical Strategy:** Derive torque equation from air-gap power $P_{ag} = 3 I'_r{}^2 (R'_r/s)$. Plot torque-slip characteristic highlighting motoring, generating, and plugging regions.
- **Example/Numerical Focus:** Calculate breakdown torque and starting torque for a $415\,\text{V}, 50\,\text{Hz}$ induction motor.
- **Reading Assignment:** Subrahmanyam, Ch. 5, Sec 5.1.

### Lecture 15: Stator Voltage Control & AC Voltage Controllers
- **Learning Objectives:** Assess speed control via stator voltage variation using AC thyristor controllers; evaluate efficiency limitations.
- **Core Concepts & Equations:** $T_e \propto V_s^2$. Rotor copper loss $P_{cr} = s \cdot P_{ag}$.
- **Pedagogical Strategy:** Demonstrate graphically why reducing voltage narrows stable speed range for constant torque loads, but works effectively for fan loads ($T_L \propto \omega^2$).
- **Example/Numerical Focus:** Calculate rotor losses and thermal dissipation at $s = 0.3$ under reduced voltage operation.
- **Reading Assignment:** Dubey, Ch. 6, Sec 6.1–6.2.

### Lecture 16: Variable Frequency & Constant V/f Control Principles
- **Learning Objectives:** Formulate constant V/f scalar control theory; maintain peak air-gap flux below base speed; explain low-frequency voltage boost.
- **Core Concepts & Equations:**
  $$\Phi_g \approx \frac{V_s}{f} = \text{Constant}, \quad V_{boost} = I_s R_s$$
- **Pedagogical Strategy:** Explain core saturation using $B$-$H$ curve if $f$ decreases without reducing $V_s$. Show voltage boost vector addition.
- **Example/Numerical Focus:** Problem 3.1 from Student Notes (IM V/f control speed/voltage calculations at 30 Hz).
- **Reading Assignment:** Mohan et al., Ch. 14, Sec 14.1–14.2; Dewan et al., Ch. 5.

### Lecture 17: Field Weakening Operation & Voltage Source Inverters (VSI)
- **Learning Objectives:** Analyze induction motor performance above base speed ($f > f_b$); construct 3-phase VSI topologies (180° & 120° conduction, SPWM).
- **Core Concepts & Equations:** $V_s = V_{rated}$, $T_{max} \propto 1/f^2$. SPWM modulation index $m_a = \frac{V_{control}}{V_{tri}}$.
- **Pedagogical Strategy:** Plot breakdown torque drop off above base frequency. Draw 3-phase VSI schematic with 6 IGBTs and antiparallel diodes.
- **Example/Numerical Focus:** Calculate maximum available torque at $75\,\text{Hz}$ for a motor rated at $50\,\text{Hz}, 1450\,\text{rpm}$.
- **Reading Assignment:** Mohan et al., Ch. 14, Sec 14.3.

### Lecture 18: Static Rotor Resistance Control
- **Learning Objectives:** Analyze chopper-controlled rotor resistance drives for Wound Rotor IMs (WRIM); derive equivalent resistance $R_{eq}$.
- **Core Concepts & Equations:**
  $$R_{eq} = R_r + 0.5 (1-D) R_{ext}$$
- **Pedagogical Strategy:** Draw rotor circuit with 3-phase diode bridge, DC link choke, and chopper resistor. Show speed-torque family curves for varying duty cycle $D$.
- **Example/Numerical Focus:** Compute duty cycle $D$ to run a WRIM at $80\%$ synchronous speed under rated torque with a given external resistance $R_{ext}$.
- **Reading Assignment:** Dubey, Ch. 6, Sec 6.4.

### Lecture 19: Slip Power Recovery: Static Kramer Drive
- **Learning Objectives:** Analyze Static Kramer drive system operating in sub-synchronous speed range; derive speed-firing angle relation.
- **Core Concepts & Equations:**
  $$V_{d1} = 1.35 s V_{r0}, \quad V_{d2} = -1.35 V_T \cos\alpha, \quad s = a |\cos\alpha|$$
- **Pedagogical Strategy:** Trace power flow diagram: Mains $\to$ Stator $\to$ Rotor $\to$ Rectifier $\to$ Inverter $\to$ Transformer $\to$ Mains. Emphasize low converter rating (proportional to max slip $s_{max}$).
- **Example/Numerical Focus:** Calculate inverter firing angle $\alpha$ for a Kramer drive operating at $700\,\text{rpm}$ ($N_s = 1000\,\text{rpm}$).
- **Reading Assignment:** Subrahmanyam, Ch. 6, Sec 6.3; Dubey, Ch. 6.

### Lecture 20: Slip Power Recovery: Static Scherbius Drive
- **Learning Objectives:** Contrast Static Scherbius drive with Kramer drive; analyze sub-synchronous and super-synchronous motoring/generating modes.
- **Core Concepts & Equations:** Bi-directional converter topologies (Cycloconverters, Back-to-back PWM VSIs). Power flow equations for $s > 0$ and $s < 0$.
- **Pedagogical Strategy:** Explain super-synchronous operation ($N > N_s$) where slip power is injected *into* the rotor circuit from the grid.
- **Example/Numerical Focus:** Compare converter power ratings for a drive operating in $\pm 30\%$ speed range around synchronous speed.
- **Reading Assignment:** Dewan et al., Ch. 6; Leonhard, Ch. 8.

### Lecture 21: Field Oriented Control (FOC): Reference Frame Transformations
- **Learning Objectives:** Derive Clarke ($abc \to \alpha\beta$) and Park ($\alpha\beta \to dq$) transformations; project 3-phase vectors onto rotating reference frame.
- **Core Concepts & Equations:** Transformation matrices for $[C_{\alpha\beta/abc}]$ and $[R(\theta_e)]$. Space vector representation $\vec{i}_s = i_\alpha + j i_\beta$.
- **Pedagogical Strategy:** Geometric derivation on chalkboard. Use physical spatial axes ($\alpha,\beta$) and rotating frame ($d,q$) overlay with angle $\theta_e$.
- **Example/Numerical Focus:** Convert balanced 3-phase currents ($i_a = 10 \cos\omega t$, etc.) to $i_{ds}$ and $i_{qs}$ given $\theta_e = \omega t$.
- **Reading Assignment:** Leonhard, Ch. 10, Sec 10.1–10.3; Mohan et al., Ch. 15.

### Lecture 22: Direct & Indirect Field Oriented Control (DFOC & IFOC)
- **Learning Objectives:** Formulate decoupled rotor flux and torque control equations; implement IFOC slip calculator and DFOC flux observers.
- **Core Concepts & Equations:**
  $$\tau_r \frac{d\lambda_r}{dt} + \lambda_r = L_m i_{ds}, \quad T_e = \frac{3}{2} \frac{P}{2} \frac{L_m}{L_r} \lambda_r i_{qs}, \quad \omega_{sl} = \frac{i_{qs}}{\tau_r i_{ds}}$$
- **Pedagogical Strategy:** Draw full IFOC signal block diagram. Contrast physical intuition of DC motor ($I_f \leftrightarrow i_{ds}$, $I_a \leftrightarrow i_{qs}$) with AC induction motor.
- **Example/Numerical Focus:** Calculate required $i_{qs}^*$ and slip speed $\omega_{sl}^*$ to produce $50\,\text{N}\cdot\text{m}$ torque with rated rotor flux $\lambda_r^* = 0.9\,\text{Wb}$.
- **Reading Assignment:** Leonhard, Ch. 10, Sec 10.4–10.6.

### Lecture 23: Direct Torque Control (DTC) of Induction Motors
- **Learning Objectives:** Explain Direct Torque Control operating principles; build 8-state VSI switching vector selection table based on flux and torque hysteresis outputs.
- **Core Concepts & Equations:** Stator flux vector integration $\vec{\lambda}_s = \int (\vec{V}_s - \vec{I}_s R_s) dt$; torque equation $T_e = k |\vec{\lambda}_s| |\vec{\lambda}_r| \sin\delta$.
- **Pedagogical Strategy:** Draw 6 voltage vector sectors in complex plane ($\alpha$-$\beta$). Demonstrate how choosing vector $V_2$ increases both flux magnitude and torque in Sector 1.
- **Example/Numerical Focus:** Trace vector selection sequence for a step increase in torque command.
- **Reading Assignment:** Vas, *Sensorless Vector and Direct Torque Control*, Ch. 3; Leonhard, Ch. 11.

---

## Module 4: Permanent Magnet Motor Drives (Lectures 24–27)

### Lecture 24: PMSM Construction, Modeling & $d$-$q$ Equations
- **Learning Objectives:** Compare SPM and IPM PMSM construction; derive $d$-$q$ frame electrical voltage and electromagnetic torque equations.
- **Core Concepts & Equations:**
  $$T_e = \frac{3}{2} \frac{P}{2} \left[\Phi_{pm} i_{qs} + (L_d - L_q) i_{ds} i_{qs}\right]$$
- **Pedagogical Strategy:** Show cross-sectional views of SPM vs IPM rotors. Highlight how magnet saliency ($L_q > L_d$) creates additional reluctance torque in IPM.
- **Example/Numerical Focus:** Calculate total torque of an IPM motor with given $\Phi_{pm} = 0.15\,\text{Wb}, L_d = 2\,\text{mH}, L_q = 5\,\text{mH}, i_{ds} = -20\,\text{A}, i_{qs} = 40\,\text{A}$.
- **Reading Assignment:** Miller, *Brushless Permanent-Magnet Drives*, Ch. 3.

### Lecture 25: PMSM Control Strategies: MTPA & Field Weakening
- **Learning Objectives:** Formulate Maximum Torque Per Ampere (MTPA) control for SPM ($i_{ds}=0$) and IPM motors; analyze high-speed field weakening with negative $i_{ds}$.
- **Core Concepts & Equations:** Voltage limit circle $v_{ds}^2 + v_{qs}^2 \le V_{max}^2$; current limit circle $i_{ds}^2 + i_{qs}^2 \le I_{max}^2$.
- **Pedagogical Strategy:** Graphical trajectory representation of MTPA curve and voltage/current circles on $i_{ds}$-$i_{qs}$ vector plane.
- **Example/Numerical Focus:** Compute maximum operating speed of an SPM motor under inverter voltage limit $V_{max} = 300\,\text{V}$.
- **Reading Assignment:** Leonhard, Ch. 12; Mohan et al., Ch. 15.

### Lecture 26: BLDC Motor Operation & Trapezoidal Back-EMF
- **Learning Objectives:** Describe BLDC motor trapezoidal back-EMF generation; establish $120^\circ$ conduction mode and Hall-sensor electronic commutation logic.
- **Core Concepts & Equations:** Back-EMF $E_p = K_e \omega_m$; Torque $T_e = 2 K_e I_{dc}$. 6-step switching sequence.
- **Pedagogical Strategy:** Construct timing diagram showing 3-phase trapezoidal EMF waveforms, Hall sensor signals ($H_1, H_2, H_3$), and corresponding active inverter switches.
- **Example/Numerical Focus:** Problem 4.1 from Student Notes (BLDC motor speed and torque calculation).
- **Reading Assignment:** Miller, Ch. 4; Dubey, Ch. 9.

### Lecture 27: Inverter Topologies & Torque Ripple in BLDC Drives
- **Learning Objectives:** Analyze 3-phase VSI topologies for BLDC drives; evaluate sources of commutation torque ripple and mitigation strategies.
- **Core Concepts & Equations:** Commutation duration $t_{comm} = \frac{L_{ph} I_{dc}}{V_{dc} - 2 E_p}$; phase current transfer dynamics during switch transitions.
- **Pedagogical Strategy:** Show current decay in outgoing phase and rise in incoming phase during commutation. Discuss high-speed torque dip.
- **Example/Numerical Focus:** Calculate commutation angle $\theta_{comm}$ at $3000\,\text{rpm}$ for a given phase inductance $L_{ph}$.
- **Reading Assignment:** Miller, Ch. 4, Sec 4.4–4.6.

---

## Module 5: Advanced Control & Industrial Applications (Lectures 28–30)

### Lecture 28: Sensorless Control & Observers for AC Drives
- **Learning Objectives:** Formulate sensorless speed estimation strategies using MRAS and Extended Kalman Filtering (EKF).
- **Core Concepts & Equations:** MRAS error vector $e = \lambda_{dr}^v \lambda_{qr}^c - \lambda_{qr}^v \lambda_{dr}^c$; speed adaptation scheme $\hat{\omega}_r = (K_p + \frac{K_i}{s}) e$.
- **Pedagogical Strategy:** Dual block diagram showing reference model (voltage-based) vs adaptive model (current-based). Explain low-speed integration breakdown.
- **Example/Numerical Focus:** Calculate sensitivity of estimated speed to a $10\%$ variation in stator resistance $R_s$ at $2\,\text{Hz}$ fundamental frequency.
- **Reading Assignment:** Vas, *Sensorless Vector Control*, Ch. 4; Leonhard, Ch. 13.

### Lecture 29: Industrial Drive Applications: Traction, Renewable Energy & HVAC
- **Learning Objectives:** Select and configure appropriate motor-converter drive combinations for electric traction, wind energy conversion, and HVAC.
- **Core Concepts & Equations:** Traction duty cycles; regenerative braking energy recovery; VFD affinity laws for centrifugal pumps/fans ($P \propto N^3$).
- **Pedagogical Strategy:** Industrial case study: Railway electric locomotive drive topology (3-phase traction IM / PMSM with back-to-back active front end converter).
- **Example/Numerical Focus:** Calculate annual energy savings (in kWh and $) when replacing throttling valve control with a VFD on a $75\,\text{kW}$ pump running 8000 hours/year.
- **Reading Assignment:** Dubey, Ch. 10 & 11.

### Lecture 30: Course Review, Emerging Trends & Future Directions
- **Learning Objectives:** Synthesize full-course curriculum; explore wide-bandgap (SiC/GaN) semiconductors, predictive torque control, and AI-based drives.
- **Core Concepts & Equations:** High switching frequency impacts ($f_s > 100\,\text{kHz}$); $dv/dt$ motor insulation stress; bearing current mitigation.
- **Pedagogical Strategy:** Comprehensive mind-map connecting Modules 1–4 on main chalkboard. Final Q&A and exam prep guidance.
- **Reading Assignment:** Selected review papers on Wide-Bandgap Power Electronics in Electric Drives.

---

# Section 2: Textbook Synthesis & Comparative Mapping

## Synthesis of Recommended Textbooks

```
+---------------------------------------------------------------------------------------------------------+
|                                    RECOMMENDED TEXTBOOK MATRIX                                          |
+------------------------------------+--------------------------------------------------------------------+
| Textbook Reference                 | Pedagogical Focus & Core Strengths                                 |
+------------------------------------+--------------------------------------------------------------------+
| 1. G.K. Dubey                      | Industrial applications, converter topologies, motor dynamics,      |
|    "Fundamentals of Elec Drives"   | duty cycle thermal modeling, practical design perspective.         |
+------------------------------------+--------------------------------------------------------------------+
| 2. S.B. Dewan, G.R. Slemon, et al. | Rigorous power converter analysis, SCR/thyristor phase control,    |
|    "Power Semiconductor Drives"    | exact wave-shaping, discontinuous conduction mathematics.          |
+------------------------------------+--------------------------------------------------------------------+
| 3. V. Subrahmanyam                 | Comprehensive analytical derivations, equivalent circuits,          |
|    "Electric Drives: Concepts"     | classical speed-torque performance curves for DC & AC motors.      |
+------------------------------------+--------------------------------------------------------------------+
| 4. Ned Mohan, T.M. Undeland et al. | Modern switching converter interface, PWM strategies, space vector |
|    "Power Electronics: Converters" | modulation, modern VSI/CSI drive topologies.                       |
+------------------------------------+--------------------------------------------------------------------+
| 5. W. Leonhard                     | Mathematical vector control, state-space dynamic modeling,         |
|    "Control of Electrical Drives"  | Field Oriented Control (FOC), coordinate transformations.          |
+------------------------------------+--------------------------------------------------------------------+
```

### Comparative Chapter Mapping Matrix

| Course Topic / Module | G.K. Dubey | Dewan, Slemon et al. | V. Subrahmanyam | Ned Mohan et al. | W. Leonhard |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Module 1: Drive Dynamics & Thermal Rating** | Ch. 1, 2, 3 | Ch. 1 | Ch. 1, 2 | Ch. 13 (Sec 1-2) | Ch. 1, 2 |
| **Module 2: Phase-Controlled DC Drives** | Ch. 4 | Ch. 3 | Ch. 3 | Ch. 13 (Sec 3) | Ch. 4, 5 |
| **Module 2: Chopper-Fed DC Drives** | Ch. 5 | Ch. 4 | Ch. 4 | Ch. 13 (Sec 4) | Ch. 6 |
| **Module 3: Induction Motor Scalar ($V/f$) Control** | Ch. 6 | Ch. 5 | Ch. 5 | Ch. 14 (Sec 1-3) | Ch. 7 |
| **Module 3: Slip Power Recovery (Kramer/Scherbius)** | Ch. 6 (Sec 6.5) | Ch. 6 | Ch. 6 | Ch. 14 (Sec 4) | Ch. 8 |
| **Module 3: Field Oriented Control (FOC & DTC)** | Ch. 7 | — | Ch. 7 | Ch. 15 (Sec 1-3) | Ch. 10, 11 |
| **Module 4: PMSM & BLDC Motor Drives** | Ch. 9 | — | Ch. 8 | Ch. 15 (Sec 4-5) | Ch. 12 |

---

# Section 3: Student Misconceptions & Pedagogical Strategies

### Top 10 Student Misconceptions in Electric Drives

#### Misconception 1: "Discontinuous conduction mode (DCM) in phase-controlled DC drives only happens at high firing angles."
- **Diagnostic Question:** Does a converter-fed DC motor enter DCM when the load torque is drastically reduced while firing angle $\alpha$ remains small ($\alpha = 15^\circ$)?
- **Misconception Mechanics:** Students associate DCM strictly with late firing angles because $V_a$ is low. They fail to realize that current ripple minimum touching zero is triggered by **light average load current $I_a$** (low torque) relative to armature inductance $L_a$.
- **Remediation Strategy:** Show waveform derivation demonstrating $i_a(t) = 0$ condition. Perform lab/simulation demo showing DCM at $\alpha = 15^\circ$ under no-load condition ($I_a \approx 0$).

#### Misconception 2: "Constant V/f control can provide rated torque down to 0 Hz without any modification."
- **Diagnostic Question:** Why does an induction motor under strictly constant $V/f$ ratio fail to start a rated load at $1\,\text{Hz}$?
- **Misconception Mechanics:** Students assume air-gap flux $\Phi_g \propto V_s/f$ holds universally down to $0\,\text{Hz}$, forgetting the stator resistance voltage drop $I_s R_s$ becomes dominant when $V_s$ becomes very small.
- **Remediation Strategy:** Derive $E_s = V_s - I_s R_s$. Show that at $1\,\text{Hz}$, if $V_s = 0.02 V_{rated}$, $I_s R_s \approx V_s \implies E_s \approx 0 \implies \Phi_g \approx 0$. Introduce **Low-Frequency Voltage Boost** ($V_{boost}$).

#### Misconception 3: "Field Oriented Control (FOC) and Direct Torque Control (DTC) are identical vector control methods."
- **Diagnostic Question:** Does DTC require Park coordinate transformations ($abc \to dq$) and a Pulse Width Modulator (PWM)?
- **Misconception Mechanics:** Students lump all high-performance AC drives into "vector control," failing to distinguish frame-transformation PWM control (FOC) from hysteresis state-table selection without PWM (DTC).
- **Remediation Strategy:** Use side-by-side architectural block diagram comparison. Highlight that DTC operates directly in the stationary frame using flux/torque hysteresis loops and direct lookup tables.

#### Misconception 4: "BLDC and PMSM motors are functionally identical and can use the same inverter drive."
- **Diagnostic Question:** Can a 6-step trapezoidal BLDC drive power a PMSM with minimal torque ripple?
- **Misconception Mechanics:** Both use permanent magnets on the rotor, so students assume interchangeable control. They ignore the fundamental difference between trapezoidal ($120^\circ$ flat-top) and sinusoidal back-EMF waveforms.
- **Remediation Strategy:** Show that feeding 6-step block currents into a sinusoidal PMSM creates massive $6^{th}$-harmonic commutation torque ripple. Contrast 3-phase continuous sinusoidal PWM vs discrete 2-phase active commutation.

#### Misconception 5: "Static Kramer slip power recovery drives can control speed both below and above synchronous speed."
- **Diagnostic Question:** Can a Static Kramer drive run an induction motor at $120\%$ of synchronous speed?
- **Misconception Mechanics:** Students conflate Kramer drives with Scherbius drives under the general banner of "slip power recovery."
- **Remediation Strategy:** Point out the unidirectional nature of the 3-phase **diode bridge** connected to the slip rings in a Kramer drive. Current/power can only flow *out* of the rotor (sub-synchronous motoring). A Scherbius drive requires bi-directional active converters.

#### Misconception 6: "In regenerative braking of a DC motor, current flows into the motor from the supply."
- **Diagnostic Question:** What is the direction of armature current $I_a$ and mechanical power $P_m$ during regenerative braking?
- **Misconception Mechanics:** Students assume motor drawing power during braking because it remains connected to the grid/source.
- **Remediation Strategy:** Enforce energy conservation law. Back-EMF exceeds terminal voltage ($E_b > V_a$), reversing $I_a = \frac{V_a - E_b}{R_a} < 0$. Mechanical energy is converted to electrical energy and injected back into the DC source.

#### Misconception 7: "Rotor resistance speed control of induction motors is energy-efficient because external resistors absorb power."
- **Diagnostic Question:** Where does the slip power $s \cdot P_{ag}$ go when controlling speed via rotor resistance?
- **Misconception Mechanics:** Students confuse controlling speed with maintaining efficiency, thinking external resistors "save" the motor from overheating while preserving efficiency.
- **Remediation Strategy:** Write power balance equation: $\eta = \frac{P_{mech}}{P_{ag}} = 1 - s$. At $50\%$ speed ($s = 0.5$), motor efficiency cannot exceed $50\%$, regardless of where the resistor is located. Contrast this with slip recovery drives!

#### Misconception 8: "The $d$-axis current $i_{ds}$ in an induction motor FOC produces electromagnetic torque."
- **Diagnostic Question:** If $i_{ds}$ is increased while $i_{qs} = 0$, how much torque is developed by the motor?
- **Misconception Mechanics:** Students mix up $d$ and $q$ axis roles from lack of familiarity with synchronous reference frames.
- **Remediation Strategy:** Reinforce DC motor analogy continuously:
  $$i_{ds} \longleftrightarrow I_f \text{ (Field/Flux Current)}, \quad i_{qs} \longleftrightarrow I_a \text{ (Armature/Torque Current)}$$
  If $i_{qs} = 0$, $T_e = \frac{3}{2} \frac{P}{2} \frac{L_m}{L_r} \lambda_r (0) = 0$.

#### Misconception 9: "Higher chopper switching frequency always increases electric drive efficiency."
- **Diagnostic Question:** Why don't commercial high-power EV inverters operate at $500\,\text{kHz}$?
- **Misconception Mechanics:** Students focus exclusively on current ripple reduction ($\Delta I \propto 1/f_s$) and ignore semiconductor switching losses ($P_{sw} \propto f_s$).
- **Remediation Strategy:** Graph inverter total losses ($P_{cond} + P_{sw}$) vs switching frequency. Explain trade-off between current ripple harmonics and inverter thermal management limits.

#### Misconception 10: "Increasing motor speed above base frequency increases its torque capability."
- **Diagnostic Question:** What happens to maximum torque $T_{max}$ when operating an induction motor at $100\,\text{Hz}$ on a $50\,\text{Hz}$ rated drive?
- **Misconception Mechanics:** Students equate higher speed with higher performance capability.
- **Remediation Strategy:** Demonstrate Field Weakening equations. Voltage saturates at $V_{rated}$; flux drops $\Phi \propto 1/f$. Maximum torque drops quadratically: $T_{max} \propto 1/f^2$. Operation shifts from Constant Torque to Constant Power region.

---

# Section 4: Comprehensive Question Bank with Solutions

## Part A: Conceptual & Short Questions (15 Questions)

### Question A1
State the fundamental torque equation of an electric drive system. Define all terms and give the condition for steady-state speed operation.
- **Solution:** Equation: $T - T_L = J \frac{d\omega_m}{dt}$. $T$ = developed motor electromagnetic torque ($\text{N}\cdot\text{m}$), $T_L$ = load torque referred to motor shaft ($\text{N}\cdot\text{m}$), $J$ = polar moment of inertia ($\text{kg}\cdot\text{m}^2$), $\omega_m$ = shaft angular velocity ($\text{rad/s}$). Steady-state condition: $\frac{d\omega_m}{dt} = 0 \implies T = T_L$.

### Question A2
Distinguish between passive load torques and active load torques with two real-world examples for each.
- **Solution:** Passive load torques always oppose motion and change sign when rotation direction reverses (e.g., dry friction, fan fluid resistance). Active load torques retain their direction regardless of rotation sense (e.g., gravitational torque on a hoist, spring tension).

### Question A3
Define the four operating quadrants of an electric drive in terms of speed, torque, and power flow polarities.
- **Solution:** Q1 (Forward Motoring: $+\omega, +T, +P$), Q2 (Forward Braking: $+\omega, -T, -P$), Q3 (Reverse Motoring: $-\omega, -T, +P$), Q4 (Reverse Braking: $-\omega, +T, -P$).

### Question A4
What is Duty Cycle Factor (Cyclic Duration Factor $D$) for an intermittent periodic duty (S3) load? Give its mathematical formula.
- **Solution:** $D = \frac{t_{on}}{t_{on} + t_{off}} \times 100\%$. It represents the fraction of total period during which the motor operates under load.

### Question A5
Why does discontinuous conduction occur in phase-controlled DC drives? Mention two adverse effects of discontinuous conduction.
- **Solution:** Occurs when armature current drops to zero before the next firing pulse due to low inductance or light load torque. Effects: (1) Poor speed regulation (steep drop in speed with load), (2) Higher current ripple and localized heating.

### Question A6
Compare 1-phase fully-controlled converters and half-controlled converters feeding DC separately excited motors in terms of quadrant operation.
- **Solution:** Fully-controlled converter allows 2-quadrant operation (Q1 motoring and Q2 regenerative inversion because $V_a$ can be negative). Half-controlled converter allows only 1-quadrant operation (Q1 motoring only, as $V_a \ge 0$ due to freewheeling action).

### Question A7
Explain the principle of regenerative braking in Class B chopper-fed DC drives.
- **Solution:** Motor back-EMF $E_b$ acts as the source ($E_b > V_a$). When chopper switch is ON, energy is stored in armature inductor $L_a$. When switch opens, stored inductive energy forces current into the DC supply via a freewheeling diode.

### Question A8
Why is constant $V/f$ ratio maintained in variable frequency induction motor drives below base speed?
- **Solution:** Air-gap flux $\Phi_g \approx \frac{V_s}{f}$. Maintaining constant $V/f$ keeps air-gap flux constant at its rated peak value, preventing magnetic core saturation while maximizing torque per phase ampere.

### Question A9
What is low-frequency voltage boost in scalar $V/f$ control of induction motors?
- **Solution:** At low fundamental frequencies ($f < 5\,\text{Hz}$), stator resistance drop $I_s R_s$ becomes significant relative to terminal voltage $V_s$. Voltage boost adds an additional voltage offset $V_{boost}$ to compensate for $I_s R_s$ and maintain rated air-gap flux $\Phi_g$.

### Question A10
Contrast Static Kramer drive and Static Scherbius drive regarding speed range capability.
- **Solution:** Static Kramer drive permits speed control only in the sub-synchronous range ($0 < N < N_s$) because of the unidirectional diode bridge across slip rings. Static Scherbius drive enables both sub-synchronous ($N < N_s$) and super-synchronous ($N > N_s$) speed control using bi-directional converters.

### Question A11
State the Clarke and Park transformations used in vector control of AC motors.
- **Solution:** Clarke transformation converts 3-phase stationary variables ($a,b,c$) to 2-phase stationary orthogonal variables ($\alpha,\beta$). Park transformation converts 2-phase stationary variables ($\alpha,\beta$) to 2-phase synchronously rotating frame variables ($d,q$) aligned with rotor flux vector.

### Question A12
In Field Oriented Control (FOC) of an induction motor, which current component controls flux and which controls torque?
- **Solution:** Direct-axis current $i_{ds}$ controls rotor flux magnitude $\lambda_r$. Quadrature-axis current $i_{qs}$ controls electromagnetic torque $T_e$.

### Question A13
What are the main advantages of Direct Torque Control (DTC) over Field Oriented Control (FOC)?
- **Solution:** (1) No rotating coordinate transformations ($dq \leftrightarrow \alpha\beta$), (2) No PI current controllers or PWM modulator required, (3) Faster dynamic torque response.

### Question A14
Distinguish between PMSM and BLDC motors based on back-EMF waveform and stator winding design.
- **Solution:** PMSM has sinusoidally distributed stator windings producing sinusoidal back-EMF waveforms. BLDC has concentrated stator windings producing trapezoidal back-EMF waveforms ($120^\circ$ flat-top).

### Question A15
Why do Interior Permanent Magnet (IPM) motors produce higher torque per ampere compared to Surface Permanent Magnet (SPM) motors?
- **Solution:** IPM motors feature rotor magnetic saliency ($L_q > L_d$), which generates an additional **reluctance torque** component $\frac{3}{2}\frac{P}{2}(L_d - L_q) i_{ds} i_{qs}$ in addition to the permanent magnet synchronous torque.

---

## Part B: Analytical & Numerical Problems with Detailed Solutions (15 Problems)

### Problem B1 (Drive Dynamics & Acceleration)
A motor-load system has a total polar moment of inertia $J = 10\,\text{kg}\cdot\text{m}^2$. Motor torque is $T = 200 - 0.2\omega_m\,\text{N}\cdot\text{m}$ and load torque is $T_L = 0.1\omega_m\,\text{N}\cdot\text{m}$.
1. Find steady-state speed $\omega_{ss}$ in $\text{rad/s}$ and $\text{rpm}$.
2. Derive expression for speed $\omega_m(t)$ starting from rest ($\omega_m(0)=0$).
3. Calculate time required to reach $90\%$ of steady-state speed.

**Solution:**
1. Steady state: $T = T_L \implies 200 - 0.2\omega_m = 0.1\omega_m \implies 0.3\omega_m = 200$:
   $$\mathbf{\omega_{ss} = 666.67\,\text{rad/s}}, \quad \mathbf{N_{ss} = \frac{60 \times 666.67}{2\pi} = 6366.2\,\text{rpm}}$$
2. Dynamic equation: $T - T_L = J \frac{d\omega_m}{dt} \implies (200 - 0.3\omega_m) = 10 \frac{d\omega_m}{dt} \implies \frac{d\omega_m}{dt} + 0.03\omega_m = 20$.
   Solving: $\mathbf{\omega_m(t) = 666.67 (1 - e^{-0.03 t})\,\text{rad/s}}$.
3. For $\omega_m(t) = 0.9 \times 666.67 = 600\,\text{rad/s}$:
   $$1 - e^{-0.03 t} = 0.9 \implies e^{-0.03 t} = 0.1 \implies -0.03 t = \ln(0.1) = -2.3026 \implies \mathbf{t = 76.75\,\text{seconds}}.$$

---

### Problem B2 (Motor Power Rating - Equivalent Torque)
A motor drives a fluctuating periodic load cycle as follows:
- $T_1 = 400\,\text{N}\cdot\text{m}$ for $t_1 = 2\,\text{min}$
- $T_2 = 200\,\text{N}\cdot\text{m}$ for $t_2 = 4\,\text{min}$
- $T_3 = 0\,\text{N}\cdot\text{m}$ (no-load rest) for $t_3 = 3\,\text{min}$
- $T_4 = 300\,\text{N}\cdot\text{m}$ for $t_4 = 3\,\text{min}$
1. Calculate the equivalent torque $T_{eq}$ of the load cycle.
2. Select a suitable motor rating from standard ratings ($15\,\text{kW}, 22\,\text{kW}, 30\,\text{kW}$) if rated speed is $1440\,\text{rpm}$.

**Solution:**
1. Equivalent torque formula:
   $$T_{eq} = \sqrt{\frac{T_1^2 t_1 + T_2^2 t_2 + T_3^2 t_3 + T_4^2 t_4}{t_1 + t_2 + t_3 + t_4}}$$
   $$T_{eq} = \sqrt{\frac{(400)^2(2) + (200)^2(4) + (0)^2(3) + (300)^2(3)}{2 + 4 + 3 + 3}} = \sqrt{\frac{320000 + 160000 + 0 + 270000}{12}} = \sqrt{\frac{750000}{12}} = \sqrt{62500} = \mathbf{250\,\text{N}\cdot\text{m}}$$
2. Power rating required at rated speed $\omega_{rated} = \frac{2\pi \times 1440}{60} = 150.796\,\text{rad/s}$:
   $$P_{eq} = T_{eq} \cdot \omega_{rated} = 250 \times 150.796 = 37699\,\text{W} = 37.7\,\text{kW}$$
   Peak torque check: $T_{max} = 400\,\text{N}\cdot\text{m}$. For a standard motor with breakdown overload ratio $T_{pk}/T_{rated} \approx 2.0$, a **30 kW motor** (or 45 kW depending on overload margin) is selected. If standard rating choices are 15 kW, 22 kW, 30 kW, select **30 kW** with temporary overload duty validation.

---

### Problem B3 (1-Phase Fully-Controlled DC Drive)
A $230\,\text{V}, 1400\,\text{rpm}, 20\,\text{A}$ separately excited DC motor has $R_a = 0.5\,\Omega$. It is fed from a 1-phase fully-controlled converter connected to a $230\,\text{V}, 50\,\text{Hz}$ AC supply. Continuous conduction is assumed.
1. Calculate firing angle $\alpha$ to obtain rated torque at $800\,\text{rpm}$.
2. Calculate motor torque at $\alpha = 45^\circ$ when speed is $1000\,\text{rpm}$.

**Solution:**
1. Rated back-EMF:
   $$\omega_{rated} = \frac{2\pi \times 1400}{60} = 146.61\,\text{rad/s}$$
   $$E_{b,rated} = 230 - (20 \times 0.5) = 220\,\text{V} \implies K_m = \frac{220}{146.61} = 1.5006\,\text{V}/(\text{rad/s})$$
   At $800\,\text{rpm}$ under rated current ($I_a = 20\,\text{A}$):
   $$\omega_m = \frac{2\pi \times 800}{60} = 83.78\,\text{rad/s}$$
   $$E_b = 1.5006 \times 83.78 = 125.72\,\text{V}$$
   $$V_a = 125.72 + (20 \times 0.5) = 135.72\,\text{V}$$
   Converter output: $V_a = \frac{2 V_m}{\pi} \cos\alpha = \frac{2 \sqrt{2} \times 230}{\pi} \cos\alpha = 207.07 \cos\alpha$.
   $$135.72 = 207.07 \cos\alpha \implies \cos\alpha = 0.6554 \implies \mathbf{\alpha = 49.05^\circ}$$

2. For $\alpha = 45^\circ$ and $N = 1000\,\text{rpm}$:
   $$V_a = 207.07 \cos(45^\circ) = 146.42\,\text{V}$$
   $$\omega_m = \frac{2\pi \times 1000}{60} = 104.72\,\text{rad/s} \implies E_b = 1.5006 \times 104.72 = 157.14\,\text{V}$$
   $$I_a = \frac{V_a - E_b}{R_a} = \frac{146.42 - 157.14}{0.5} = -21.44\,\text{A}$$
   $$\mathbf{T_e = K_m I_a = 1.5006 \times (-21.44) = -32.17\,\text{N}\cdot\text{m} \quad (\text{Regenerative Braking Mode})}$$

---

### Problem B4 (3-Phase Converter Fed DC Drive)
A $400\,\text{V}, 1500\,\text{rpm}, 60\,\text{A}$ separately excited DC motor ($R_a = 0.3\,\Omega$) is powered by a 3-phase fully-controlled converter from a $415\,\text{V}, 50\,\text{Hz}$ line supply.
1. Determine firing angle $\alpha$ for motoring at rated torque and $1200\,\text{rpm}$.
2. Determine firing angle $\alpha$ for regenerative braking at rated torque and $900\,\text{rpm}$ in reverse direction.

**Solution:**
1. Rated back-EMF:
   $$\omega_{rated} = \frac{2\pi \times 1500}{60} = 157.08\,\text{rad/s}$$
   $$E_{b,rated} = 400 - (60 \times 0.3) = 382\,\text{V} \implies K_m = \frac{382}{157.08} = 2.4319\,\text{V}/(\text{rad/s})$$
   At $1200\,\text{rpm}, I_a = 60\,\text{A}$:
   $$\omega_m = 125.66\,\text{rad/s} \implies E_b = 2.4319 \times 125.66 = 305.59\,\text{V}$$
   $$V_a = 305.59 + (60 \times 0.3) = 323.59\,\text{V}$$
   3-phase converter voltage: $V_a = \frac{3 \sqrt{2} V_{LL}}{\pi} \cos\alpha = \frac{3 \sqrt{2} \times 415}{\pi} \cos\alpha = 560.44 \cos\alpha$.
   $$323.59 = 560.44 \cos\alpha \implies \cos\alpha = 0.5774 \implies \mathbf{\alpha = 54.73^\circ}$$

2. Reverse braking at $-900\,\text{rpm}$ with rated torque ($I_a = 60\,\text{A}$):
   $$\omega_m = -94.25\,\text{rad/s} \implies E_b = 2.4319 \times (-94.25) = -229.21\,\text{V}$$
   For braking in reverse direction, terminal voltage $V_a = E_b + I_a R_a = -229.21 + (60 \times 0.3) = -211.21\,\text{V}$.
   $$-211.21 = 560.44 \cos\alpha \implies \cos\alpha = -0.3769 \implies \mathbf{\alpha = 112.15^\circ} \quad (\text{Inverter Region})$$

---

### Problem B5 (Class A & Class B Chopper Calculations)
A $220\,\text{V}, 1000\,\text{rpm}, 30\,\text{A}$ separately excited DC motor has $R_a = 0.4\,\Omega$ and $L_a = 15\,\text{mH}$. It is driven by a Class A chopper operating from a $260\,\text{V}$ DC bus at $f_s = 500\,\text{Hz}$.
1. Find duty cycle $D$ for rated torque at $600\,\text{rpm}$.
2. Calculate peak-to-peak armature current ripple $\Delta I_a$.

**Solution:**
1. Back-EMF at rated speed ($1000\,\text{rpm}$):
   $$\omega_{rated} = 104.72\,\text{rad/s}, \quad E_{b,rated} = 220 - (30 \times 0.4) = 208\,\text{V} \implies K_m = 1.9863\,\text{V}/(\text{rad/s})$$
   At $600\,\text{rpm}$ ($\omega_m = 62.83\,\text{rad/s}$), rated torque ($I_a = 30\,\text{A}$):
   $$E_b = 1.9863 \times 62.83 = 124.8\,\text{V}$$
   $$V_a = 124.8 + (30 \times 0.4) = 136.8\,\text{V}$$
   Duty cycle: $V_a = D \cdot V_{dc} \implies 136.8 = D \times 260 \implies \mathbf{D = 0.526 \quad (52.6\%)}$.

2. Armature current ripple formula:
   $$\Delta I_a = \frac{V_{dc} D (1-D)}{f_s L_a} = \frac{260 \times 0.526 \times (1 - 0.526)}{500 \times 0.015} = \frac{64.88}{7.5} = \mathbf{8.65\,\text{A}}$$

---

### Problem B6 (Induction Motor V/f Speed Control)
A $415\,\text{V}, 50\,\text{Hz}$, 6-pole, Y-connected induction motor has parameters: $R_s = 0.6\,\Omega, R'_r = 0.3\,\Omega, X_s = X'_r = 1.0\,\Omega$. Neglect magnetizing branch.
The motor is controlled via constant V/f drive.
1. Determine breakdown torque $T_{max}$ at rated $50\,\text{Hz}$ frequency.
2. Determine breakdown torque $T_{max}$ at $25\,\text{Hz}$ frequency (neglecting and including $R_s$).

**Solution:**
1. At $50\,\text{Hz}$ ($p=3$ pole pairs):
   $$\omega_{s,50} = \frac{2\pi \times 50}{3} = 104.72\,\text{rad/s}$$
   $V_{ph} = \frac{415}{\sqrt{3}} = 239.6\,\text{V}$.
   Breakdown torque formula:
   $$T_{max,50} = \frac{3 P}{2 \omega_s} \frac{V_{ph}^2}{R_s + \sqrt{R_s^2 + (X_s + X'_r)^2}}$$
   $$T_{max,50} = \frac{3 \times 3}{2 \times 104.72} \frac{(239.6)^2}{0.6 + \sqrt{0.6^2 + 2.0^2}} = (0.04297) \times \frac{57408}{0.6 + 2.088} = (0.04297) \times \frac{57408}{2.688} = \mathbf{917.6\,\text{N}\cdot\text{m}}$$

2. At $25\,\text{Hz}$: $\omega_{s,25} = 52.36\,\text{rad/s}$, $V_{ph,25} = 119.8\,\text{V}$, $X_{s,25} + X'_{r,25} = 1.0\,\Omega$.
   - *Neglecting $R_s$ ($R_s=0$):*
     $$T_{max,25} = \frac{9}{2 \times 52.36} \frac{(119.8)^2}{1.0} = 0.08594 \times 14352 = \mathbf{1233.4\,\text{N}\cdot\text{m}}$$
   - *Including $R_s = 0.6\,\Omega$:*
     $$T_{max,25} = \frac{9}{2 \times 52.36} \frac{(119.8)^2}{0.6 + \sqrt{0.6^2 + 1.0^2}} = 0.08594 \times \frac{14352}{0.6 + 1.166} = 0.08594 \times \frac{14352}{1.766} = \mathbf{698.3\,\text{N}\cdot\text{m}}$$
   *(This illustrates why low-frequency voltage boost is vital to prevent breakdown torque reduction!).*

---

### Problem B7 (Static Rotor Resistance Drive)
A $400\,\text{V}, 50\,\text{Hz}$, 4-pole wound rotor induction motor has standstill rotor resistance $R_r = 0.1\,\Omega$ per phase and standstill rotor voltage $V_{r0} = 200\,\text{V}$ (line-to-line).
A chopper-controlled resistance $R_{ext} = 2.0\,\Omega$ is connected across the rotor rectifier bridge.
1. Find equivalent rotor resistance $R_{eq}$ at chopper duty cycles $D = 0, 0.4, 0.8$.
2. Calculate speed at rated torque ($T_{rated} = 150\,\text{N}\cdot\text{m}$) when $D = 0.4$.

**Solution:**
1. Equivalent rotor resistance per phase: $R_{eq} = R_r + 0.5 (1-D) R_{ext}$.
   - For $D = 0$: $R_{eq} = 0.1 + 0.5(1.0)(2.0) = \mathbf{1.1\,\Omega}$.
   - For $D = 0.4$: $R_{eq} = 0.1 + 0.5(0.6)(2.0) = \mathbf{0.7\,\Omega}$.
   - For $D = 0.8$: $R_{eq} = 0.1 + 0.5(0.2)(2.0) = \mathbf{0.3\,\Omega}$.

2. Rotor current per phase under torque $T_e$:
   $$T_e \approx \frac{3 P}{2\omega_s} \frac{I'_r{}^2 R_{eq}}{s} \implies s \propto R_{eq} \text{ for constant torque } T_e.$$
   At baseline ($D=1 \implies R_{eq} = 0.1\,\Omega$), assume full-load slip $s_0 = 0.04$.
   For $D = 0.4$ ($R_{eq} = 0.7\,\Omega$):
   $$s = s_0 \left(\frac{R_{eq}}{R_r}\right) = 0.04 \times \left(\frac{0.7}{0.1}\right) = 0.28 \quad (28\%)$$
   Synchronous speed $N_s = 1500\,\text{rpm}$.
   $$\mathbf{N = (1 - s) N_s = (1 - 0.28) \times 1500 = 1080\,\text{rpm}}$$

---

### Problem B8 (Static Kramer Drive Calculation)
A $415\,\text{V}, 50\,\text{Hz}$, 6-pole Y-connected WRIM is controlled by a Static Kramer drive. Standstill rotor line voltage $V_{r0} = 250\,\text{V}$. Turns ratio of step-up transformer $a_T = N_{grid}/N_{inv} = 1.0$.
1. Calculate slip $s$ and speed $N$ when inverter firing angle $\alpha = 120^\circ$.
2. Determine firing angle $\alpha$ required to run the motor at $600\,\text{rpm}$.

**Solution:**
1. Kramer drive voltage equilibrium:
   $$1.35 s V_{r0} = 1.35 V_T |\cos\alpha| \implies s = \frac{V_T}{V_{r0}} |\cos\alpha|$$
   Here $V_T = 415\,\text{V}$ and $V_{r0} = 250\,\text{V}$:
   $$s = \left(\frac{415}{250}\right) |\cos(120^\circ)| = 1.66 \times 0.5 = \mathbf{0.83 \quad (83\%)}$$
   Synchronous speed $N_s = \frac{120 \times 50}{6} = 1000\,\text{rpm}$.
   $$\mathbf{N = (1 - s) N_s = (1 - 0.83) \times 1000 = 170\,\text{rpm}}$$

2. For $N = 600\,\text{rpm} \implies s = \frac{1000 - 600}{1000} = 0.40$:
   $$0.40 = 1.66 |\cos\alpha| \implies |\cos\alpha| = \frac{0.40}{1.66} = 0.24096$$
   Since inverter operates in inversion mode ($\alpha > 90^\circ$):
   $$\cos\alpha = -0.24096 \implies \mathbf{\alpha = 103.94^\circ}$$

---

### Problem B9 (Field Oriented Control $dq$ Transformations)
Balanced 3-phase stator currents of an induction motor are given by:
$i_a(t) = 20 \cos(\omega_e t), \quad i_b(t) = 20 \cos(\omega_e t - 120^\circ), \quad i_c(t) = 20 \cos(\omega_e t + 120^\circ)$.
1. Obtain stationary frame currents $i_\alpha$ and $i_\beta$ using Clarke transformation.
2. Obtain synchronously rotating frame currents $i_{ds}$ and $i_{qs}$ using Park transformation with flux angle $\theta_e = \omega_e t$.

**Solution:**
1. Clarke transformation:
   $$i_\alpha = i_a = \mathbf{20 \cos(\omega_e t)}$$
   $$i_\beta = \frac{1}{\sqrt{3}}(i_b - i_c) = \frac{1}{\sqrt{3}} \left[ 20 \cos(\omega_e t - 120^\circ) - 20 \cos(\omega_e t + 120^\circ) \right]$$
   Using $\cos(A-B) - \cos(A+B) = 2 \sin A \sin B$:
   $$i_\beta = \frac{20}{\sqrt{3}} \left[ 2 \sin(\omega_e t) \sin(120^\circ) \right] = \frac{20}{\sqrt{3}} \left[ 2 \sin(\omega_e t) \left(\frac{\sqrt{3}}{2}\right) \right] = \mathbf{20 \sin(\omega_e t)}$$

2. Park transformation ($\theta_e = \omega_e t$):
   $$i_{ds} = i_\alpha \cos\theta_e + i_\beta \sin\theta_e = 20 \cos^2(\omega_e t) + 20 \sin^2(\omega_e t) = \mathbf{20\,\text{A}}$$
   $$i_{qs} = -i_\alpha \sin\theta_e + i_\beta \cos\theta_e = -20 \cos(\omega_e t) \sin(\omega_e t) + 20 \sin(\omega_e t) \cos(\omega_e t) = \mathbf{0\,\text{A}}$$
   *(Result: Pure DC quantities $i_{ds} = 20\,\text{A}, i_{qs} = 0\,\text{A}$ in the rotating reference frame!).*

---

### Problem B10 (IFOC Controller Design & Slip Calculation)
A 4-pole, $50\,\text{Hz}$ induction motor has mutual inductance $L_m = 0.12\,\text{H}$, rotor inductance $L_r = 0.125\,\text{H}$, and rotor resistance $R_r = 0.4\,\Omega$.
The drive uses Indirect Field Oriented Control (IFOC) with rotor flux command $\lambda_r^* = 0.8\,\text{Wb}$.
1. Calculate required $d$-axis current reference $i_{ds}^*$.
2. Calculate required $q$-axis current reference $i_{qs}^*$ and slip speed $\omega_{sl}^*$ to produce $80\,\text{N}\cdot\text{m}$ torque.

**Solution:**
1. In steady state under IFOC:
   $$\lambda_r = L_m i_{ds}^* \implies i_{ds}^* = \frac{\lambda_r^*}{L_m} = \frac{0.8}{0.12} = \mathbf{6.67\,\text{A}}$$

2. Torque formula in FOC:
   $$T_e = \frac{3}{2} \left(\frac{P}{2}\right) \left(\frac{L_m}{L_r}\right) \lambda_r i_{qs}^*$$
   $$80 = \frac{3}{2} \times 2 \times \left(\frac{0.12}{0.125}\right) \times 0.8 \times i_{qs}^* = 3 \times 0.96 \times 0.8 \times i_{qs}^* = 2.304 i_{qs}^*$$
   $$\mathbf{i_{qs}^* = \frac{80}{2.304} = 34.72\,\text{A}}$$
   Rotor thermal time constant: $\tau_r = \frac{L_r}{R_r} = \frac{0.125}{0.4} = 0.3125\,\text{s}$.
   Slip speed calculation:
   $$\mathbf{\omega_{sl}^* = \frac{i_{qs}^*}{\tau_r i_{ds}^*} = \frac{34.72}{0.3125 \times 6.67} = \frac{34.72}{2.0844} = 16.66\,\text{rad/s} \quad (159.1\,\text{rpm})}$$

---

### Problem B11 (DTC Stator Flux Integrator & Sector Determination)
In a Direct Torque Control drive, measured stator voltage and current vectors in $\alpha$-$\beta$ frame are $\vec{V}_s = (200, 100)\,\text{V}$ and $\vec{I}_s = (10, 5)\,\text{A}$. Stator resistance $R_s = 0.5\,\Omega$.
At $t = 0$, previous flux vector was $\vec{\lambda}_s(0) = (0.7, 0.4)\,\text{Wb}\cdot\text{t}$.
1. Estimate stator flux vector $\vec{\lambda}_s$ after a sample time $\Delta t = 100\,\mu\text{s}$.
2. Determine flux vector magnitude $|\vec{\lambda}_s|$ and sector location in the complex plane.

**Solution:**
1. Flux estimation equation:
   $$\vec{\lambda}_s(\Delta t) = \vec{\lambda}_s(0) + \left(\vec{V}_s - R_s \vec{I}_s\right) \Delta t$$
   Calculate back-EMF vector $\vec{E}_s = \vec{V}_s - R_s \vec{I}_s$:
   $$E_\alpha = 200 - 0.5(10) = 195\,\text{V}, \quad E_\beta = 100 - 0.5(5) = 97.5\,\text{V}$$
   Flux increments:
   $$\Delta \lambda_\alpha = 195 \times 100 \times 10^{-6} = 0.0195\,\text{Wb}$$
   $$\Delta \lambda_\beta = 97.5 \times 100 \times 10^{-6} = 0.00975\,\text{Wb}$$
   Updated flux components:
   $$\mathbf{\lambda_\alpha = 0.7 + 0.0195 = 0.7195\,\text{Wb}}, \quad \mathbf{\lambda_\beta = 0.4 + 0.00975 = 0.40975\,\text{Wb}}$$

2. Magnitude:
   $$\mathbf{|\vec{\lambda}_s| = \sqrt{(0.7195)^2 + (0.40975)^2} = \sqrt{0.51768 + 0.16790} = \sqrt{0.68558} = 0.828\,\text{Wb}}$$
   Flux angle:
   $$\theta_s = \tan^{-1}\left(\frac{\lambda_\beta}{\lambda_\alpha}\right) = \tan^{-1}\left(\frac{0.40975}{0.7195}\right) = \tan^{-1}(0.5695) = \mathbf{29.66^\circ}$$
   Since $300^\circ (-60^\circ) \le \theta_s < 30^\circ$ corresponds to Sector 6 (or $30^\circ \le \theta_s < 90^\circ$ for Sector 1 depending on convention), at $29.66^\circ$, the flux vector resides in **Sector 6** (just at the boundary of Sector 1).

---

### Problem B12 (BLDC Motor Torque-Speed & Commutation)
A 3-phase, 8-pole BLDC motor operates from a $72\,\text{V}$ DC battery. Motor parameters: $K_e = 0.08\,\text{V}/(\text{rad/s})$ phase, phase resistance $R_{ph} = 0.1\,\Omega$.
1. Calculate no-load speed in $\text{rpm}$ (assume $I_{dc} = 0$).
2. Determine motor torque and mechanical power output at a speed of $2500\,\text{rpm}$.

**Solution:**
1. Under no-load ($I_{dc}=0$), terminal voltage equals line-to-line back-EMF:
   $$V_{dc} = 2 E_p \implies 2 E_p = 72\,\text{V} \implies E_p = 36\,\text{V}$$
   Back-EMF equation: $E_p = K_e \omega_m$:
   $$\omega_{m,0} = \frac{36}{0.08} = 450\,\text{rad/s} \implies \mathbf{N_0 = \frac{60 \times 450}{2\pi} = 4297.2\,\text{rpm}}$$

2. At $N = 2500\,\text{rpm}$:
   $$\omega_m = \frac{2\pi \times 2500}{60} = 261.8\,\text{rad/s}$$
   Phase EMF: $E_p = K_e \omega_m = 0.08 \times 261.8 = 20.944\,\text{V}$.
   Line back-EMF: $2 E_p = 41.888\,\text{V}$.
   Armature current:
   $$I_{dc} = \frac{V_{dc} - 2 E_p}{2 R_{ph}} = \frac{72 - 41.888}{2 \times 0.1} = \frac{30.112}{0.2} = \mathbf{150.56\,\text{A}}$$
   Electromagnetic torque:
   $$\mathbf{T_e = 2 K_e I_{dc} = 2 \times 0.08 \times 150.56 = 24.09\,\text{N}\cdot\text{m}}$$
   Mechanical power output:
   $$\mathbf{P_m = T_e \cdot \omega_m = 24.09 \times 261.8 = 6306.8\,\text{W} = 6.31\,\text{kW}}$$

---

### Problem B13 (IPM PMSM Reluctance & Magnet Torque)
An Interior Permanent Magnet (IPM) PMSM has $P=4$ poles, magnet flux link $\Phi_{pm} = 0.12\,\text{Wb}$, $d$-axis inductance $L_d = 1.5\,\text{mH}$, and $q$-axis inductance $L_q = 4.5\,\text{mH}$.
Stator current vector components are $i_{ds} = -30\,\text{A}$ and $i_{qs} = 50\,\text{A}$.
1. Calculate the permanent magnet torque component.
2. Calculate the reluctance torque component and total electromagnetic torque $T_e$.

**Solution:**
1. Total IPM torque equation:
   $$T_e = \frac{3}{2} \left(\frac{P}{2}\right) \left[ \Phi_{pm} i_{qs} + (L_d - L_q) i_{ds} i_{qs} \right]$$
   Pole pairs $\frac{P}{2} = 2$.
   Magnet torque component:
   $$T_{mag} = \frac{3}{2} (2) \left[ \Phi_{pm} i_{qs} \right] = 3 \times [0.12 \times 50] = 3 \times 6.0 = \mathbf{18.0\,\text{N}\cdot\text{m}}$$

2. Reluctance torque component:
   $$T_{rel} = 3 \times \left[ (L_d - L_q) i_{ds} i_{qs} \right] = 3 \times \left[ (1.5 \times 10^{-3} - 4.5 \times 10^{-3}) \times (-30) \times 50 \right]$$
   $$T_{rel} = 3 \times \left[ (-3.0 \times 10^{-3}) \times (-1500) \right] = 3 \times [4.5] = \mathbf{13.5\,\text{N}\cdot\text{m}}$$
   Total electromagnetic torque:
   $$\mathbf{T_e = T_{mag} + T_{rel} = 18.0 + 13.5 = 31.5\,\text{N}\cdot\text{m}}$$
   *(Note: Reluctance torque provides an additional 42.8% boost to total torque!).*

---

### Problem B14 (MRAS Sensorless Speed Observer Error Vector)
In a Model Reference Adaptive System (MRAS) speed observer for an induction motor, the voltage model (reference model) predicts rotor flux components $\lambda_{dr}^v = 0.75\,\text{Wb}$ and $\lambda_{qr}^v = 0.10\,\text{Wb}$.
The current model (adaptive model) outputs $\lambda_{dr}^c = 0.70\,\text{Wb}$ and $\lambda_{qr}^c = 0.15\,\text{Wb}$.
1. Compute the MRAS cross-product error signal $e = \lambda_{dr}^v \lambda_{qr}^c - \lambda_{qr}^v \lambda_{dr}^c$.
2. Explain how a PI controller processes this error signal to update estimated rotor speed $\hat{\omega}_r$.

**Solution:**
1. Cross-product error computation:
   $$e = (0.75 \times 0.15) - (0.10 \times 0.70) = 0.1125 - 0.070 = \mathbf{0.0425\,\text{Wb}^2}$$

2. Adaptation mechanism logic:
   The cross-product error $e$ represents the sine of the angular difference between the reference rotor flux vector and the estimated rotor flux vector.
   A PI regulator processes this error:
   $$\hat{\omega}_r(t) = K_p \cdot e(t) + K_i \int e(t) dt$$
   Since $e > 0$, the adaptive model is lagging behind the actual rotor flux vector. The PI regulator increases estimated speed $\hat{\omega}_r$, driving the current model faster until $\lambda^c$ aligns with $\lambda^v$ and error $e \to 0$.

---

### Problem B15 (Industrial Drive VFD Energy Savings Calculation)
A $90\,\text{kW}, 415\,\text{V}, 1470\,\text{rpm}$ centrifugal pump motor operates continuously 8000 hours per year.
- **Option A (Traditional):** Throttling valve control operating at $70\%$ flow rate. Power consumed from grid is $80\%$ of rated power ($72\,\text{kW}$).
- **Option B (VFD Drive):** V/f inverter speed control. At $70\%$ flow rate, speed drops to $70\%$. Due to affinity laws ($P \propto N^3$), mechanical power drops to $(0.7)^3 = 34.3\%$ of rated power. Taking VFD and motor efficiency as $90\%$, electrical grid power input is $38.5\,\text{kW}$.
Electricity tariff is $\$0.12 \text{ per kWh}$. VFD installation cost is $\$12,000$.

1. Calculate annual energy savings in $\text{kWh}$ and monetary savings.
2. Determine simple payback period for the VFD investment.

**Solution:**
1. Power consumption comparison:
   - Throttling Valve Grid Power $P_A = 72\,\text{kW}$.
   - VFD Drive Grid Power $P_B = 38.5\,\text{kW}$.
   Power savings $\Delta P = 72 - 38.5 = 33.5\,\text{kW}$.
   Annual energy savings:
   $$\text{Annual Energy Savings} = 33.5\,\text{kW} \times 8000\,\text{hours} = \mathbf{268,000\,\text{kWh/year}}$$
   Annual monetary savings:
   $$\text{Annual Cost Savings} = 268,000\,\text{kWh} \times \$0.12/\text{kWh} = \mathbf{\$32,160 \text{ per year}}$$

2. Simple payback period:
   $$\text{Payback Period} = \frac{\text{VFD Capital Cost}}{\text{Annual Savings}} = \frac{\$12,000}{\$32,160/\text{year}} = \mathbf{0.373 \text{ years}} \quad (\approx \mathbf{4.5 \text{ months}})$$
   *(Extremely attractive return on investment for industrial VFD retrofit!).*
