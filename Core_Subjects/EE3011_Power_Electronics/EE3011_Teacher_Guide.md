# EE3011: Power Electronics — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3011  
**Course Title:** Power Electronics  
**Credit Structure:** 3-1-0 (3 Lecture Hours, 1 Tutorial Hour per week)  
**Total Contact Hours:** 30 Lecture Modules + 10 Tutorial Sessions  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Power Electronics & Switch Classification | Ideal vs Real switch characteristics, Losses diagram | $P_{loss} = P_{cond} + P_{sw} + P_{gate}$ | Rashid Ch 1, Bimbhra Ch 1 |
| **L02** | Thyristor Physics, Layer Structure & Two-Transistor Analogy | P-N-P-N structure, $Q_1-Q_2$ transistor cross-coupling | $I_A = \frac{\alpha_2 I_G + I_{cbo1} + I_{cbo2}}{1 - (\alpha_1 + \alpha_2)}$ | Bimbhra Ch 2, Mohan Ch 7 |
| **L03** | SCR V-I Characteristics, Holding vs Latching Current | Static V-I curve, Forward breakover $V_{BO}$, Reverse breakdown | $I_L \approx 2 \text{ to } 3 \times I_H$ | Rashid Ch 2, Singh Ch 2 |
| **L04** | Power MOSFET & IGBT Physics, Structures & Characteristics | VDMOS cell structure, IGBT conductivity modulation | $I_D = \frac{1}{2} \mu_n C_{ox} \frac{W}{L} (V_{GS} - V_{th})^2$ | Mohan Ch 16, 22 |
| **L05** | GTO, TRIAC Structure & Special Power Devices | GTO interdigitated gate layout, TRIAC 4-quadrant modes | Turn-off gain $\beta_{off} = \frac{I_A}{I_{G,off}} \approx 3-5$ | Rashid Ch 4 |
| **L06** | SCR Commutation Techniques: Natural & Forced Classes A, B, C | Resonant Class A LC, Class B parallel, Class C complementary | Resonant $\omega_r = \sqrt{\frac{1}{LC} - \frac{R^2}{4L^2}}$ | Bimbhra Ch 3 |
| **L07** | SCR Commutation Techniques: Classes D, E, F & Turn-Off Time | Auxiliary Class D circuit, turn-off time $t_q$ vs circuit $t_c$ | $t_c = \frac{C \cdot V_{DC}}{I_L} > t_q$ | Bimbhra Ch 3 |
| **L08** | Gate Driver Circuits, Galvanic Isolation & Bootstrap Supplies | Optocoupler isolator, push-pull driver stage, bootstrap circuit | $C_{boot} \ge \frac{Q_g + I_{leak} t_{on}}{\Delta V_{boot}}$ | Mohan Ch 28 |
| **L09** | Snubber Circuit Design ($dv/dt$ and $di/dt$ Protection) | RC snubber across SCR, series $L$ for $di/dt$ limiting | $R_s = 2 \zeta \sqrt{\frac{L_s}{C_s}}$, $P_{Rs} = C_s V_{DC}^2 f_s$ | Rashid Ch 8 |
| **L10** | Conduction & Switching Power Losses, Thermal Management | Waveform integration, thermal resistance network | $T_j - T_a = P_{tot} (\theta_{jc} + \theta_{cs} + \theta_{sa})$ | Mohan Ch 29, Bimbhra Ch 2 |
| **L11** | 1-Phase Half-Wave Phase-Controlled Rectifier (R & RL Loads) | Waveforms of $v_{in}, v_o, i_o$, extinction angle $\beta$ | $V_{dc} = \frac{V_m}{2\pi}(\cos\alpha - \cos\beta)$ | Bimbhra Ch 4, Rashid Ch 5 |
| **L12** | 1-Phase Rectifier with Freewheeling Diode (FWD) & RLE Load | FWD current diversion, load voltage clamping | $V_{dc} = \frac{V_m}{2\pi}(1 + \cos\alpha)$ | Bimbhra Ch 4 |
| **L13** | 1-Phase Full-Wave Fully-Controlled Bridge Converter | Continuous vs Discontinuous conduction mode waveforms | $V_{dc} = \frac{2V_m}{\pi}\cos\alpha$, $V_{rms} = \frac{V_m}{\sqrt{2}}$ | Mohan Ch 6, Rashid Ch 5 |
| **L14** | 1-Phase Half-Controlled Bridge Converter (Semi-Converter) | Symmetrical vs Asymmetrical topology, freewheeling action | $V_{dc} = \frac{V_m}{\pi}(1 + \cos\alpha)$ | Bimbhra Ch 4 |
| **L15** | 3-Phase Fully-Controlled 6-Pulse Bridge Converter | Firing sequence $T_1-T_6$, Line voltage selection | $V_{dc} = \frac{3\sqrt{3}V_m}{\pi}\cos\alpha = \frac{3V_{mL}}{\pi}\cos\alpha$ | Bimbhra Ch 5, Rashid Ch 6 |
| **L16** | Effect of Source Inductance ($L_s$) & Overlap Angle ($\gamma$) | 3-thyristor overlap conduction waveforms | $\Delta V_{dc} = \frac{3\omega L_s I_d}{\pi}$, $\cos(\alpha+\gamma) = \cos\alpha - \frac{2\omega L_s I_d}{\sqrt{3}V_m}$ | Mohan Ch 6, Bimbhra Ch 5 |
| **L17** | Inverters Introduction: 1-Phase Half & Full Bridge VSI | Square wave operation, load current for R, RL, RLC | $v_o(t) = \sum_{n=1,3...} \frac{4V_{dc}}{n\pi}\sin(n\omega t)$ | Rashid Ch 6, Bimbhra Ch 6 |
| **L18** | Fourier Analysis & Harmonic Power of 1-Phase Inverters | Harmonic breakdown, THD calculation, fundamental RMS | $THD = \frac{\sqrt{V_{rms}^2 - V_1^2}}{V_1} \approx 48.34\%$ | Mohan Ch 8 |
| **L19** | 3-Phase VSI: 180-Degree Conduction Mode | Step-wise star load potential, phase voltage derivations | $V_{ph,rms} = \frac{\sqrt{2}}{3}V_{dc}$, $V_{L,rms} = \sqrt{\frac{2}{3}}V_{dc}$ | Bimbhra Ch 6, Rashid Ch 6 |
| **L20** | 3-Phase VSI: 120-Degree Conduction Mode | Floating phase states, conduction timing, comparison with 180° | $V_{ph,rms} = \frac{V_{dc}}{\sqrt{6}}$, $V_{L,rms} = \frac{V_{dc}}{\sqrt{2}}$ | Bimbhra Ch 6, Singh Ch 8 |
| **L21** | Voltage Control in Inverters: Single & Multiple PWM | Pulse width variation, fundamental component tuning | $V_{o1} = \sum \frac{4V_{dc}}{n\pi} \sin\left(\frac{n d}{2}\right)$ | Rashid Ch 6 |
| **L22** | Sinusoidal PWM (SPWM): Modulation Index & Harmonic Profile | Carrier vs control waveform comparison, linear range | $m_a = \frac{V_{control}}{V_{tri}}$, $m_f = \frac{f_c}{f_m}$ | Mohan Ch 8 |
| **L23** | Advanced PWM: Unipolar vs Bipolar SPWM & SHE PWM | 3-level switching, Quarter-wave symmetric equations | Quarter-wave SHE transcendental equations | Mohan Ch 8 |
| **L24** | DC-DC Converters: Volt-Second & Charge-Second Balance Principles | Switched inductor voltage profiles in steady state | $\int_0^{T_s} v_L(t) dt = 0, \int_0^{T_s} i_C(t) dt = 0$ | Mohan Ch 7, Rashid Ch 5 |
| **L25** | Buck Converter (Step-Down): Operation & Derivations | Circuit schematic, CCM switching states, inductor ripple | $V_o = D V_{in}$, $\Delta I_L = \frac{D(1-D)V_{in}}{f_s L}$ | Rashid Ch 5, Bimbhra Ch 7 |
| **L26** | Buck Converter Component Sizing & Critical Inductance | Capacitor charge integration, Boundary Conduction Mode | $\Delta V_o = \frac{\Delta I_L}{8 f_s C}$, $L_{crit} = \frac{(1-D)R}{2f_s}$ | Mohan Ch 7 |
| **L27** | Boost Converter (Step-Up): Operation & Derivations | Energy storage during ON state, output transfer OFF state | $V_o = \frac{V_{in}}{1-D}$, $\Delta I_L = \frac{D V_{in}}{f_s L}$ | Rashid Ch 5, Bimbhra Ch 7 |
| **L28** | Buck-Boost Converter (Inverting): Operation & Derivations | Inverting polarity mechanism, CCM gain derivation | $V_o = -\frac{D}{1-D}V_{in}$, $\Delta V_o = \frac{I_o D}{f_s C}$ | Rashid Ch 5, Mohan Ch 7 |
| **L29** | Advanced DC-DC Converters: Cuk & SEPIC Topologies | Energy coupling capacitors, continuous terminal currents | Cuk/SEPIC gain $V_o = \frac{D}{1-D}V_{in}$ | Mohan Ch 7, Rashid Ch 5 |
| **L30** | Course Review, Industrial Applications & Design Synthesis | System-level integration (UPS, EV drives, Solar inverters) | Overall efficiency $\eta = \frac{P_{out}}{P_{in}}$ | Textbook Synthesis |

---

# Part 2: Standard Textbook Synthesis & Mapping

```
+-----------------------------------------------------------------------------------+
|                            POWER ELECTRONICS TEXTBOOK MAPPING                     |
+-------------------+--------------------+--------------------+---------------------+
| M.H. Rashid       | P.S. Bimbhra       | Mohan, Undeland    | M.D. Singh          |
| (Global Standard) | (Indian Academic)  | (Systems & Industrial)| (Conceptual Rigor)|
+-------------------+--------------------+--------------------+---------------------+
```

### 1. M.H. Rashid — *Power Electronics: Circuits, Devices, and Applications* (Pearson)
- **Strengths:** Outstanding analytical depth for device characteristics, SPICE simulation models, and converter waveforms.
- **Best Used For:** Converter derivations (Units 2 & 4), Snubber circuit design, and PWM inverter harmonics (Unit 3).
- **Chapter Mapping:** Chapters 2 (Devices), 3 (Commutation), 5 (Choppers), 6 (Inverters), 7 (Controlled Rectifiers).

### 2. P.S. Bimbhra — *Power Electronics* (Khanna Publishers)
- **Strengths:** Excellent numerical problem sets, detailed step-by-step physical explanations, traditional thyristor commutation circuits.
- **Best Used For:** SCR commutation classes (Unit 1), 3-Phase converter derivations & overlap angle (Unit 2), 180°/120° VSI mode steps (Unit 3).
- **Chapter Mapping:** Chapters 2 (SCR), 3 (Commutation), 4-5 (Phase Controlled Converters), 6 (Inverters), 7 (Choppers).

### 3. N. Mohan, T.M. Undeland, W.P. Robbins — *Power Electronics: Converters, Applications, and Design* (Wiley)
- **Strengths:** Modern systems-level approach emphasizing switch-mode power supplies (SMPS), magnetics design, and physical intuition.
- **Best Used For:** Inductor Volt-Second balance in DC-DC converters (Unit 4), Unipolar/Bipolar SPWM (Unit 3), Gate drive isolation (Unit 1).
- **Chapter Mapping:** Chapters 7 (DC-DC), 8 (Inverters), 6 (Line-Frequency Rectifiers), 16/22 (MOSFET/IGBT), 28-29 (Gate Drives & Protection).

### 4. M.D. Singh & K.B. Khanchandani — *Power Electronics* (McGraw-Hill)
- **Strengths:** Clear physical descriptions of semiconductor device fabrication, TRIAC/GTO firing, and practical power circuit layouts.
- **Best Used For:** Device physics (Unit 1), TRIAC/GTO modes, basic tutorial problems.
- **Chapter Mapping:** Chapters 1-3 (Devices & Firing), 6 (Rectifiers), 8 (Inverters), 10 (Choppers).

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: Holding Current ($I_H$) vs. Latching Current ($I_L$)
- **Student Error:** Confusing $I_H$ and $I_L$, assuming an SCR turns on as soon as anode current reaches holding current.
- **Pedagogical Strategy:** Use the **Door Latch Analogy**:
  - *Latching Current ($I_L$):* The initial force needed to kick the door completely shut until the latch clicks (establishing SCR conduction so gate pulse can be safely removed).
  - *Holding Current ($I_H$):* The minimal resting force required to keep the door shut (if force drops below $I_H$, the spring pulls the door open, reverting SCR to blocking mode). Note always that $I_L > I_H$ (typically $I_L \approx 2-3 \times I_H$).

### 2. Misconception: Reverse Recovery Current in Diodes & Thyristors
- **Student Error:** Assuming a switch instantly turns OFF when current drops to zero.
- **Pedagogical Strategy:** Draw the minority carrier sweep-out diagram. Explain that stored carriers in the $N^-$ drift region must be cleared by reverse current $I_{rm}$ before depletion layers reform to withstand reverse voltage.

### 3. Misconception: Overlap Angle ($\gamma$) Voltage Reduction Cause
- **Student Error:** Believing voltage drop $\Delta V_{dc} = \frac{3 \omega L_s I_d}{\pi}$ is caused by resistive heating ($I^2 R$) in source inductance.
- **Pedagogical Strategy:** Clarify that $L_s$ is purely inductive (lossless). The output voltage drop occurs because phase voltages are shorted together during overlap, reducing the instantaneous line voltage integral across the load.

### 4. Misconception: Floating Phase Voltages in 120° Conduction Mode VSI
- **Student Error:** Assuming the phase voltage of the inactive (floating) leg is zero.
- **Pedagogical Strategy:** Show that for an open-circuited phase connected to a star-connected load, the back-EMF or potential of the neutral node $N$ determines the floating phase terminal potential ($V_{AN} = \frac{e_A - e_B}{2}$ under balanced conditions), NOT zero volts!

### 5. Misconception: Volt-Second Balance Application in DCM
- **Student Error:** Applying $V_o = D V_{in}$ to a Buck converter operating in Discontinuous Conduction Mode (DCM).
- **Pedagogical Strategy:** Emphasize that $V_o = D V_{in}$ holds **ONLY** in Continuous Conduction Mode (CCM) where inductor voltage is non-zero throughout the period. In DCM, a third interval exists where $i_L(t) = 0$ and $v_L(t) = 0$, making $V_o$ dependent on load current $I_o$.

---

# Part 4: Comprehensive Question Bank with Detailed Solutions

## Section A: Conceptual & Derivation Questions

### Question A1: Two-Transistor Analogy of SCR
**Question:** Derive the anode current expression $I_A$ for an SCR using the two-transistor analogy. Explain how gate current $I_G$ triggers latching.  
**Solution:**  
Model SCR as coupled PNP ($Q_1$) and NPN ($Q_2$) transistors:
- $I_{C1} = \alpha_1 I_A + I_{CBO1}$
- $I_{C2} = \alpha_2 I_K + I_{CBO2}$

Since cathode current $I_K = I_A + I_G$, and total anode current $I_A = I_{C1} + I_{C2}$:
$$I_A = \alpha_1 I_A + I_{CBO1} + \alpha_2 (I_A + I_G) + I_{CBO2}$$
$$I_A [1 - (\alpha_1 + \alpha_2)] = \alpha_2 I_G + I_{CBO1} + I_{CBO2}$$
$$I_A = \frac{\alpha_2 I_G + I_{CBO1} + I_{CBO2}}{1 - (\alpha_1 + \alpha_2)}$$

*Triggering Mechanism:* Initially at low $I_A$, current gains $\alpha_1, \alpha_2 \ll 1$. Injecting gate pulse $I_G$ increases $I_K$, boosting $\alpha_1$ and $\alpha_2$. As $(\alpha_1 + \alpha_2) \rightarrow 1$, the denominator approaches 0, driving $I_A$ rapidly to its external circuit-limited ON-state value.

---

### Question A2: 3-Phase Inverter Line Voltage Waveform Derivation (180° Mode)
**Question:** For a 3-phase star-connected resistive load driven by a 180° VSI, derive the phase voltage $V_{AN}$ during interval $60^\circ \le \omega t \le 120^\circ$ and calculate total RMS line voltage $V_{L,rms}$.  
**Solution:**  
During $60^\circ \le \omega t \le 120^\circ$, switches $S_1, S_2, S_6$ conduct. Phase A is connected to $+V_{dc}$, while Phases B and C are connected to $0V$ (GND).  
Parallel combination of $R_B$ and $R_C$: $R_{BC} = R/2$.  
Total equivalent resistance connected across $V_{dc}$: $R_{eq} = R_A + R_{BC} = R + R/2 = \frac{3}{2} R$.  
Total input current: $I_{in} = \frac{V_{dc}}{3/2 R} = \frac{2 V_{dc}}{3 R}$.  
Phase voltage across phase A:
$$V_{AN} = I_{in} \cdot R_A = \left(\frac{2 V_{dc}}{3 R}\right) R = +\frac{2}{3} V_{dc}$$

Phase voltages across B and C:
$$V_{BN} = V_{CN} = - \frac{1}{2} I_{in} R = -\frac{1}{3} V_{dc}$$

Line Voltage $V_{AB} = V_{AN} - V_{BN} = \frac{2}{3} V_{dc} - \left(-\frac{1}{3} V_{dc}\right) = +V_{dc}$.

RMS Line Voltage Calculation over one full period:
$$V_{L,rms} = \sqrt{\frac{1}{\pi} \int_0^{2\pi/3} V_{dc}^2 \, d\theta} = \sqrt{\frac{2}{3}} V_{dc} \approx 0.8165 V_{dc}$$

---

## Section B: Solved Numerical Problems

### Question B1: RC Snubber Design for SCR Protection
**Question:** An SCR is used in a circuit with source inductance $L_s = 20\,\mu\text{H}$ and operating DC bus voltage $V_{DC} = 300\text{ V}$. The maximum allowable $dv/dt$ rating for the SCR is $200\text{ V/}\mu\text{s}$. Designing for a critical damping factor $\zeta = 0.707$, calculate:
1. Snubber capacitance $C_s$
2. Snubber resistance $R_s$
3. Power dissipated in snubber resistor $R_s$ at switching frequency $f_s = 5\text{ kHz}$.

**Solution:**

#### Step 1: Maximum $dv/dt$ equation
$$\left(\frac{dv}{dt}\right)_{max} = \frac{V_{DC}}{R_s C_s} = 200 \times 10^6\text{ V/s}$$
$$R_s C_s = \frac{300}{200 \times 10^6} = 1.5 \times 10^{-6}\text{ s} = 1.5\,\mu\text{s}$$

#### Step 2: Damping Factor equation
$$R_s = 2 \zeta \sqrt{\frac{L_s}{C_s}} = 2 (0.707) \sqrt{\frac{20 \times 10^{-6}}{C_s}} = 1.414 \frac{4.472 \times 10^{-3}}{\sqrt{C_s}} = \frac{6.323 \times 10^{-3}}{\sqrt{C_s}}$$

Substituting $R_s = \frac{1.5 \times 10^{-6}}{C_s}$:
$$\frac{1.5 \times 10^{-6}}{C_s} = \frac{6.323 \times 10^{-3}}{\sqrt{C_s}} \implies \sqrt{C_s} = \frac{1.5 \times 10^{-6}}{6.323 \times 10^{-3}} = 2.372 \times 10^{-4}$$
$$C_s = (2.372 \times 10^{-4})^2 = 5.628 \times 10^{-8}\text{ F} = 56.28\text{ nF}$$

#### Step 3: Calculate $R_s$
$$R_s = \frac{1.5 \times 10^{-6}}{56.28 \times 10^{-9}} = 26.65\,\Omega$$

#### Step 4: Snubber Power Loss
$$P_{R_s} = C_s V_{DC}^2 f_s = (56.28 \times 10^{-9}) \times (300)^2 \times 5000$$
$$P_{R_s} = (56.28 \times 10^{-9}) \times 90000 \times 5000 = 25.326\text{ W}$$

---

### Question B2: Boost Converter Design with Ripple Constraints
**Question:** Design a Boost converter to step up an input voltage of $V_{in} = 24\text{ V}$ to an output voltage of $V_o = 48\text{ V}$ at a rated load power $P_o = 120\text{ W}$. The switching frequency is $f_s = 40\text{ kHz}$.
1. Determine the duty ratio $D$.
2. Calculate inductor $L$ such that peak-to-peak inductor ripple current does not exceed $15\%$ of average input current.
3. Calculate output capacitor $C$ such that output voltage ripple does not exceed $0.5\%$.

**Solution:**

#### Step 1: Duty Ratio ($D$)
$$V_o = \frac{V_{in}}{1 - D} \implies 48 = \frac{24}{1 - D} \implies 1 - D = 0.5 \implies D = 0.5$$

#### Step 2: Average Currents & Resistance
$$I_o = \frac{P_o}{V_o} = \frac{120\text{ W}}{48\text{ V}} = 2.5\text{ A}$$
$$R = \frac{V_o}{I_o} = \frac{48}{2.5} = 19.2\,\Omega$$
Assuming 100% efficiency: $V_{in} I_{in} = V_o I_o \implies I_{in} = \frac{48 \times 2.5}{24} = 5.0\text{ A}$

#### Step 3: Inductor Sizing ($L$)
Allowable inductor ripple current:
$$\Delta I_L = 0.15 \times I_{in} = 0.15 \times 5.0\text{ A} = 0.75\text{ A}$$
$$\Delta I_L = \frac{V_{in} D}{f_s L} \implies L = \frac{V_{in} D}{f_s \Delta I_L} = \frac{24 \times 0.5}{40000 \times 0.75} = \frac{12}{30000} = 400\,\mu\text{H}$$

#### Step 4: Output Capacitor Sizing ($C$)
Maximum allowable peak-to-peak output voltage ripple:
$$\Delta V_o = 0.005 \times V_o = 0.005 \times 48\text{ V} = 0.24\text{ V}$$
$$\Delta V_o = \frac{I_o D}{f_s C} \implies C = \frac{I_o D}{f_s \Delta V_o} = \frac{2.5 \times 0.5}{40000 \times 0.24} = \frac{1.25}{9600} = 130.2\,\mu\text{F}$$
