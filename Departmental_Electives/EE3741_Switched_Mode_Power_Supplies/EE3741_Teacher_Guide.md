# EE3741: Switched Mode Power Supplies — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3741  
**Course Title:** Switched Mode Power Supplies (SMPS)  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Linear vs Switched Mode Power Supplies | Efficiency comparison, Weight, Volume trade-offs | Efficiency $\eta = \frac{P_o}{P_{in}}$ | Pressman Ch 1, Mohan Ch 7 |
| **L02** | Non-Isolated Topologies Review: Buck, Boost, Buck-Boost | CCM & DCM operational boundary equations | $K_{crit} = 2 L f_s / R$ | Erickson & Maksimovic Ch 2 |
| **L03** | Flyback Converter Topology & Operating Modes | Coupled inductor physics, CCM vs DCM transfer ratio | $V_o = V_{in} (\frac{N_2}{N_1}) \frac{D}{1-D}$ | Pressman Ch 2, Erickson Ch 6 |
| **L04** | Forward Converter & Demagnetizing Core Reset | Tertiary reset winding vs RCD clamp core reset | $t_{reset} = \frac{N_1}{N_3} D T_s \le (1-D) T_s$ | Pressman Ch 3 |
| **L05** | Push-Pull Converter & Core Flux Imbalance | Transformer center-tap topology, Stray saturation | $V_o = 2 V_{in} (\frac{N_2}{N_1}) D$ | Pressman Ch 4 |
| **L06** | Half-Bridge & Full-Bridge Converter Architectures | Voltage division, Switch stress analysis | $V_o = V_{in} (\frac{N_2}{N_1}) D$ (Full Bridge) | Pressman Ch 4, Mohan Ch 10 |
| **L07** | High-Frequency Magnetic Core Materials | Ferrite, Powder Iron, Amorphous cores comparison | Steinmetz $P_v = K f^\alpha B_m^\beta$ | McLyman Ch 1 |
| **L08** | Transformer & Inductor Design via Area Product ($A_p$) Method | Sizing core volume using copper and core windows | $A_p = \frac{P_{in} \times 10^4}{K_w K_c f_s B_m \delta}$ | McLyman Ch 2 |
| **L09** | Core Geometry ($K_g$) Method for Precision Inductor Sizing | Temperature rise constraint core selection | $K_g = \frac{A_c^2 W_a}{L_{mt}} \ge \frac{\rho L^2 I_{max}^2}{K_w \Delta T}$ | McLyman Ch 3 |
| **L10** | Skin Effect, Proximity Effect & Dowell's Curves | Penetration depth $\delta_s$, Litz wire selection | $\delta_s = \frac{66.1}{\sqrt{f_s}}\text{ mm}$ | Erickson Ch 13 |
| **L11** | High-Frequency Transformer Parasitics & Leakage Inductor | Primary-Secondary interleaving techniques | Leakage inductance $L_{lk} \propto \frac{N^2}{m^2}$ | Pressman Ch 7 |
| **L12** | State-Space Averaging (SSA) Technique Foundations | Continuous time-averaging over switching period | $\mathbf{A} = D \mathbf{A}_1 + (1-D) \mathbf{A}_2$ | Erickson Ch 7 |
| **L13** | Small-Signal Transfer Functions for Buck & Boost | Control-to-Output $G_{vd}(s)$ & Line-to-Output $G_{vg}(s)$ | $G_{vd}(s) = \frac{V_{in}}{L C s^2 + \frac{L}{R} s + 1}$ | Erickson Ch 7 |
| **L14** | Right-Half-Plane (RHP) Zero in Boost & Flyback Converters | Non-minimum phase dynamic step response | $\omega_{z, RHP} = \frac{R (1-D)^2}{L}$ | Erickson Ch 7 |
| **L15** | Voltage Mode Control (VMC) & Type-III Compensator Design | Operational amplifier pole-zero placement | Phase margin $PM \ge 45^\circ-60^\circ$ | Erickson Ch 9 |
| **L16** | Peak Current Mode Control (CMC): Principle & Advantages | Inner current loop + Outer voltage loop | Inner loop transfer function | Erickson Ch 12 |
| **L17** | Subharmonic Oscillations in CMC & Artificial Slope Comp | Instability for $D > 0.5$, Compensation ramp $m_a$ | $m_a \ge \frac{1}{2} m_2$ | Erickson Ch 12 |
| **L18** | Hard Switching Losses & Electromagnetic Parasitics | Turn-on/turn-off overlap power loss integral | $P_{sw} = \frac{1}{2} V I (t_r + t_f) f_s$ | Mohan Ch 24 |
| **L19** | Zero Voltage Switching (ZVS) Quasi-Resonant Converters | Parallel resonant capacitor voltage zero-crossing | $V_{SW}(t) \to 0$ before switch turn-on | Kazimierczuk Ch 1 |
| **L20** | Zero Current Switching (ZCS) Quasi-Resonant Converters | Series resonant inductor current zero-crossing | $I_{SW}(t) \to 0$ before switch turn-off | Kazimierczuk Ch 2 |
| **L21** | Series Resonant Converter (SRC) & Parallel Resonant (PRC) | Frequency modulation gain profiles | $f_r = \frac{1}{2\pi\sqrt{L_r C_r}}$ | Erickson Ch 19 |
| **L22** | LLC Resonant Converter Voltage Gain Analysis | ZVS soft-switching over wide input voltage range | Fundamental First Harmonic Approximation | Erickson Ch 19 |
| **L23** | Passive vs Active Power Factor Correction (PFC) | EN 61000-3-2 harmonic emission compliance | Power Factor $\cos\phi$, THD | Mohan Ch 18 |
| **L24** | Active Boost PFC Rectifier Control Architecture | Multiplier approach, Outer voltage + Inner current loop | Current multiplier $i_{ref} = k v_{ac} v_{err}$ | Erickson Ch 18 |
| **L25** | Continuous Conduction Mode (CCM) vs Boundary (BCM) PFC | Constant frequency CCM vs Critical conduction BCM | Zero current detection (ZCD) | IEEE Papers |
| **L26** | Electromagnetic Interference (EMI) Mechanisms in SMPS | Conducted vs Radiated EMI, $di/dt$ and $dv/dt$ noise | CISPR 22 / FCC Class B limits | Ott Ch 1 |
| **L27** | Differential Mode (DM) & Common Mode (CM) Noise Separation | Line-to-line vs Line-to-ground noise paths | LISN measurement circuit | Ott Ch 3 |
| **L28** | Input EMI Filter Design & Damping Networks | Differential mode inductors & Common mode chokes | Filter cutoff $f_c \le \frac{f_s}{10}$ | Erickson Ch 10 |
| **L29** | Thermal Management, Heat Sink Sizing & Layout Rules | Thermal resistance $\theta_{jc}, \theta_{cs}, \theta_{sa}$, PCB layout | $T_j = T_a + P_{loss} \theta_{ja}$ | Pressman Ch 11 |
| **L30** | Course Review & Advanced SMPS Synthesis | High-density GaN/SiC SMPS design synthesis | Synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

```
+-----------------------------------------------------------------------------------+
|                        SMPS TEXTBOOK MAPPING                                      |
+-------------------+--------------------+--------------------+---------------------+
| Robert W. Erickson| Abraham I. Pressman| Col. Wm. T. McLyman| Marian Kazimierczuk |
| (Fundamentals PE) | (SMPS Design)      | (Transformer Design| (Resonant Converters)|
+-------------------+--------------------+--------------------+---------------------+
```

### 1. Robert W. Erickson & Dragan Maksimović — *Fundamentals of Power Electronics* (Springer)
- **Strengths:** Global baseline textbook for state-space averaging, small-signal transfer functions, slope compensation, and LLC resonant converters.
- **Best Used For:** Units 1, 3, 4, 5 for all theoretical transfer functions and small-signal derivations.

### 2. Abraham I. Pressman, Keith Billings, Taylor Morey — *Switching Power Supply Design* (McGraw-Hill)
- **Strengths:** Outstanding practical workbench design guide for Flyback, Forward, Half/Full-Bridge topologies, and snubber layout.
- **Best Used For:** Unit 1 topology selection and practical circuit design limits.

### 3. Colonel Wm. T. McLyman — *Transformer and Inductor Design Handbook* (CRC Press)
- **Strengths:** Practical gold standard for $A_p$ area product and $K_g$ core geometry magnetics design.
- **Best Used For:** Unit 2 for power magnetics equations and wire sizing tables.

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: Boost & Flyback Converters Can Be Controlled Fast with High Bandwidth
- **Student Error:** Attempting to design a high-bandwidth voltage loop for Boost/Flyback converters operating in CCM.
- **Pedagogical Strategy:** Teach the **Right-Half-Plane (RHP) Zero Constraint**: Prove that $G_{vd}(s)$ contains a zero in the right half plane $\omega_{z, RHP} = \frac{R (1-D)^2}{L}$. An RHP zero adds $90^\circ$ phase LAGGING while boosting gain! Compensator bandwidth must be limited to $< \frac{1}{3} \omega_{z, RHP}$ to prevent instability.

### 2. Misconception: High Frequency Always Reduces Magnetics Size Linearly
- **Student Error:** Assuming increasing switching frequency from $100\text{ kHz}$ to $1\text{ MHz}$ reduces core volume by 10x without penalty.
- **Pedagogical Strategy:** Highlight **Core Loss & Proximity Limits**: Steinmetz core loss scales as $f_s^{1.6 \text{ to } 2.0}$. At $1\text{ MHz}$, core thermal dissipation forces reduction of peak flux density $B_m$, negating much of the volume savings unless soft-ferrite material and Litz wire are used!

---

# Part 4: Question Bank with Complete Step-by-Step Marking Rubrics

## Question 1 (Short Answer - 5 Marks)
**Why does peak current mode control (CMC) suffer from subharmonic oscillations when the duty cycle exceeds 50%? How is this resolved?**

### Answer & Rubric:
1. **Subharmonic Oscillation Cause (3 Marks):**
   - For $D > 0.5$, an initial current perturbation $\Delta I_0$ amplifies exponentially in subsequent switching cycles: $\Delta I_n = \left(-\frac{m_2}{m_1}\right)^n \Delta I_0$.
   - Since inductor downslope $m_2 >$ inductor upslope $m_1$ for $D > 0.5$, the ratio $\frac{m_2}{m_1} > 1$, leading to un-damped subharmonic oscillations at half switching frequency ($f_s / 2$).
2. **Resolution (2 Marks):**
   - Adding an artificial stabilizing slope $m_a$ to the control voltage or current ramp.
   - Condition for stability: $m_a \ge \frac{1}{2} m_2$.

---

## Question 2 (Analytical Derivation - 10 Marks)
**Derive the Control-to-Output transfer function $G_{vd}(s) = \frac{\hat{v}_o(s)}{\hat{d}(s)}$ for an ideal Buck converter operating in CCM using State-Space Averaging (SSA).**

### Answer & Rubric:
- **State Equations for ON and OFF states (2 Marks):**
  - ON ($d$): $L \frac{di_L}{dt} = V_{in} - v_o$, $C \frac{dv_o}{dt} = i_L - \frac{v_o}{R}$.
  - OFF ($1-d$): $L \frac{di_L}{dt} = -v_o$, $C \frac{dv_o}{dt} = i_L - \frac{v_o}{R}$.
- **State-Space Matrices (2 Marks):**
  $$\mathbf{A}_1 = \mathbf{A}_2 = \begin{bmatrix} 0 & -1/L \\ 1/C & -1/(RC) \end{bmatrix}, \quad \mathbf{B}_1 = \begin{bmatrix} 1/L \\ 0 \end{bmatrix}, \quad \mathbf{B}_2 = \begin{bmatrix} 0 \\ 0 \end{bmatrix}$$
- **Averaged State Model (2 Marks):**
  $$\mathbf{A} = \mathbf{A}_1 = \begin{bmatrix} 0 & -1/L \\ 1/C & -1/(RC) \end{bmatrix}, \quad \mathbf{B} = D \mathbf{B}_1 = \begin{bmatrix} D/L \\ 0 \end{bmatrix}$$
- **Perturbation & Linearization (2 Marks):**
  $$\frac{d \hat{\mathbf{x}}}{dt} = \mathbf{A} \hat{\mathbf{x}} + (\mathbf{B}_1 - \mathbf{B}_2) V_{in} \hat{d} \implies s \hat{\mathbf{x}}(s) = \mathbf{A} \hat{\mathbf{x}}(s) + \begin{bmatrix} V_{in}/L \\ 0 \end{bmatrix} \hat{d}(s)$$
- **Matrix Solving for $\hat{v}_o(s) / \hat{d}(s)$ (2 Marks):**
  $$G_{vd}(s) = \mathbf{C} (s\mathbf{I} - \mathbf{A})^{-1} \mathbf{B}_d = \frac{V_{in} / (L C)}{s^2 + \frac{1}{R C} s + \frac{1}{L C}} = \frac{V_{in}}{L C s^2 + \frac{L}{R} s + 1}$$

---

## Question 3 (Numerical Design Problem - 15 Marks)
**An isolated Flyback converter is designed to supply $V_o = 12\text{ V}$ at load current $I_o = 5\text{ A}$ ($P_o = 60\text{ W}$) from a DC input voltage $V_{in} = 48\text{ V}$.**
**Switching frequency $f_s = 100\text{ kHz}$. Target continuous conduction mode (CCM) duty cycle $D = 0.40$.**
1. Calculate the transformer turns ratio $N_1 / N_2$.
2. Determine the primary magnetizing inductance $L_m$ required so that the peak-to-peak inductor ripple current $\Delta I_{m1}$ is $30\%$ of the average primary current $I_{in}$.
3. Calculate the maximum voltage stress across the primary switch $V_{SW, max}$ (ignore leakage inductance voltage spike).

### Solution & Step-by-Step Marking Breakdown:

1. **Calculate Transformer Turns Ratio ($N_1 / N_2$) (5 Marks):**
   - Flyback CCM gain equation:
     $$V_o = V_{in} \left( \frac{N_2}{N_1} \right) \frac{D}{1-D}$$ (2 Marks)
   - Substitute given values ($12 = 48 \left( \frac{N_2}{N_1} \right) \frac{0.40}{0.60}$):
     $$12 = 48 \left( \frac{N_2}{N_1} \right) (0.6667) = 32 \left( \frac{N_2}{N_1} \right)$$ (2 Marks)
   - Turns ratio:
     $$\frac{N_2}{N_1} = \frac{12}{32} = 0.375 \implies \frac{N_1}{N_2} = \frac{1}{0.375} = 2.667 \approx 8 : 3\text{ turns ratio}$$. (1 Mark)

2. **Calculate Primary Magnetizing Inductance ($L_m$) (6 Marks):**
   - Average input power (assume $\eta = 100\%$): $P_{in} = P_o = 60\text{ W}$.
   - Average primary current $I_{in}$:
     $$I_{in} = \frac{P_{in}}{V_{in}} = \frac{60\text{ W}}{48\text{ V}} = 1.25\text{ A}$. (2 Marks)
   - Allowable peak-to-peak primary ripple current $\Delta I_{m1}$:
     $$\Delta I_{m1} = 0.30 \times I_{in} = 0.30 \times 1.25\text{ A} = 0.375\text{ A}$. (1 Mark)
   - Magnetizing inductance $L_m$:
     During switch ON time $t_{on} = D T_s = \frac{0.40}{100,000\text{ Hz}} = 4\ \mu\text{s}$:
     $$\Delta I_{m1} = \frac{V_{in} t_{on}}{L_m} \implies L_m = \frac{V_{in} t_{on}}{\Delta I_{m1}}$$ (2 Marks)
     $$L_m = \frac{48\text{ V} \times 4 \times 10^{-6}\text{ s}}{0.375\text{ A}} = \frac{192 \times 10^{-6}}{0.375} = 512\ \mu\text{H} = 0.512\text{ mH}$. (1 Mark)

3. **Calculate Primary Switch Voltage Stress ($V_{SW, max}$) (4 Marks):**
   - During switch OFF time, the primary switch sees input voltage plus reflected secondary output voltage:
     $$V_{SW, max} = V_{in} + \left( \frac{N_1}{N_2} \right) V_o$$ (2 Marks)
   - Substitute values:
     $$V_{SW, max} = 48\text{ V} + \left( 2.667 \times 12\text{ V} \right) = 48 + 32 = 80\text{ V}$. (2 Marks)
