# EE3701: Electrical Machine Design — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3701  
**Course Title:** Electrical Machine Design  
**Credit Structure:** 3-1-0 (3 Lecture Hours, 1 Tutorial Hour per week)  
**Total Contact Hours:** 30 Lecture Modules + 10 Guided Calculation Tutorials  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Fundamental Principles & Limitations in Machine Design | Electrical, magnetic, thermal, and cost trade-offs | $P_{loss} \le S h \theta_m$ | Sawhney Ch 1, Sen Ch 1 |
| **L02** | Specific Loadings: $B_{av}$ and $q$ Selection | Choice of magnetic vs electric loadings | $B_{av} = \frac{p\Phi}{\pi D L}, q = \frac{I_z Z}{\pi D}$ | Sawhney Ch 2 |
| **L03** | Thermal Ratings & Transient Temperature Rise Curves | Newton's law of cooling, Heating time constant $\tau_h$ | $\theta(t) = \theta_m(1 - e^{-t/\tau_h})$ | Sawhney Ch 3 |
| **L04** | Continuous, Short-time & Intermittent Duty Cycle Sizing | Load factor, Equivalent continuous rating | $\theta_{max} = \theta_m \frac{1 - e^{-t_{on}/\tau_h}}{1 - e^{-(t_{on}/\tau_h + t_{off}/\tau_c)}}$ | Sawhney Ch 3 |
| **L05** | Transformer Output Equation (1-Phase & 3-Phase) | Derivation of kVA rating in terms of $A_i, A_w$ | $Q = 1.11 f B_m A_i A_w K_w \delta \times 10^{-3}$ | Sawhney Ch 4, Say Ch 2 |
| **L06** | Transformer Core Design & Stacking Factor | Square, stepped core cross-sections | Net iron area $A_i = K_s A_g$ | Sawhney Ch 4 |
| **L07** | Transformer Window Dimensions & Yoke Design | Window height/width ratio, Yoke area $A_y$ | $H_w / W_w \approx 2.5 - 3.5, A_y \approx 1.15 A_i$ | Sawhney Ch 4 |
| **L08** | Transformer Winding Design & Insulation Layout | Helical, disc, sandwich windings, Clearance | Current density $\delta = 2.0 - 3.5\text{ A/mm}^2$ | Sawhney Ch 4 |
| **L09** | Transformer Leakage Reactance Derivation | Radial and axial leakage magnetic flux paths | $X_l = \frac{2\pi f \mu_0 N^2 L_{mt}}{b_w} \left( \frac{a_1+a_2}{3} + a_0 \right)$| Say Ch 3 |
| **L10** | Transformer Cooling Tank Design & Tubes Sizing | Natural oil cooling, Radiator tube layout | $S_t = \frac{P_{loss} - S_{tank} h \theta_m}{h_{tube} \theta_m}$ | Sawhney Ch 4 |
| **L11** | DC Machine Output Equation & Output Coefficient $C_0$ | Armature volume $D^2 L$ derivation | $P_a = C_0 D^2 L N, C_0 = \frac{\pi^2}{60} B_{av} q \times 10^{-3}$ | Sawhney Ch 5 |
| **L12** | Separation of $D$ and $L$ for DC Machines | Pole pitch to core length ratio $\tau / L$ | $\tau/L = 0.7 - 1.1$, Peripheral speed $v \le 30\text{ m/s}$ | Sawhney Ch 5 |
| **L13** | DC Machine Pole Design & Magnetic Circuit MMF | Pole core, pole shoe, air-gap MMF $AT_g$ | $AT_g = 800,000 B_g k_g l_g$ | Sawhney Ch 5 |
| **L14** | DC Machine Armature Slot Design & Teeth Saturation | Slot depth/width ratios, Slot loading | Slot pitch $\tau_s = 25 - 35\text{ mm}$ | Sawhney Ch 5 |
| **L15** | DC Machine Commutator & Brush Design | Brush contact area, Sparkless commutation | Commutator diameter $D_c \approx 0.6 - 0.7 D$ | Sawhney Ch 5 |
| **L16** | 3-Phase Induction Motor Output Equation & Main Dimensions | $D^2 L$ equation derivation for AC machines | $Q = C_0 D^2 L n_s, C_0 = 11 k_{ws} B_{av} q \times 10^{-3}$ | Sawhney Ch 8, Say Ch 8 |
| **L17** | Induction Motor Air-Gap Length ($l_g$) Selection | Power factor vs magnetizing current trade-off | $l_g = 0.2 + 2\sqrt{DL}\text{ mm}$ | Sawhney Ch 8 |
| **L18** | Induction Motor Stator Slot & Winding Design | Open vs Semi-enclosed slots, Stator turns $N_s$ | $E_s = 4.44 f \Phi_m N_s k_{ws}$ | Sawhney Ch 8 |
| **L19** | Squirrel Cage Rotor Design: Slots, Bars & End Rings | Harmonic torque reduction, Bar current calculation | $I_b = \frac{2 m_1 N_s k_{ws}}{S_2} I_1' \cos\phi$ | Sawhney Ch 8 |
| **L20** | Wound Rotor Design: Rotor Winding & Slip Rings | Rotor slots, turns per phase, voltage between slip rings | $V_{ss} \le 500\text{ V}$ | Sawhney Ch 8 |
| **L21** | Dispersion Coefficient & Performance Parameters | Magnetizing current, Leakage reactance, Max torque | $\sigma = \frac{I_m}{I_{sc}} \approx \frac{X_l}{X_m}$ | Say Ch 9 |
| **L22** | Synchronous Machine Output Equation & Sizing | Salient pole vs Cylindrical rotor output | $Q = C_0 D^2 L n_s$ | Sawhney Ch 10 |
| **L23** | Short Circuit Ratio (SCR): Physics & Trade-offs | Air-gap size impact on dynamic stability limit | $\text{SCR} = \frac{I_{f0}}{I_{fs}} \approx \frac{1}{X_d}$ | Sawhney Ch 10 |
| **L24** | Air-Gap Length Determination for Synchronous Generators | MMF requirement, $AT_g / AT_a$ ratio | $l_g = \frac{AT_{g0}}{800,000 B_g k_g}$ | Sawhney Ch 10 |
| **L25** | Salient Pole Profile & Field Winding Design | Pole body shape, Field copper area & temperature rise | Field current density $\delta_f = 2.5 - 3.5\text{ A/mm}^2$ | Sawhney Ch 10 |
| **L26** | Stator Slot Design & High Voltage Insulation for Alternators| Mica tape, Corona discharge prevention | Stator slot depth limit | Sawhney Ch 10 |
| **L27** | Thermal Analysis & Cooling Methods of Large Alternators | Hydrogen cooling, Direct water-cooled conductors | Heat transfer rate $h_{H2} \approx 5 h_{air}$ | Say Ch 11 |
| **L28** | Computer-Aided Design (CAD) & Optimization of Machines | Objective functions (Min Cost, Max Efficiency) | Nonlinear optimization formulation | Sawhney Ch 13 |
| **L29** | Finite Element Analysis (FEA) in Magnetic Field Computation | 2D/3D magnetostatic FEA, Saturation contouring | $\nabla \cdot (\frac{1}{\mu} \nabla A) = -J$ | Lowther & Silvester |
| **L30** | Synthesis of Machine Design, Standards & Test Verification | IEC/NEMA standards, Efficiency & Losses audit | Overall machine synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

```
+-----------------------------------------------------------------------------------+
|                     ELECTRICAL MACHINE DESIGN TEXTBOOK MAPPING                    |
+-------------------+--------------------+--------------------+---------------------+
| A.K. Sawhney      | M.G. Say           | P.S. Bimbhra       | Juha Pyrhonen       |
| (Classic Indian)  | (Global Standard)  | (Theory & Design)  | (Modern Algorithmic)|
+-------------------+--------------------+--------------------+---------------------+
```

### 1. A.K. Sawhney — *A Course in Electrical Machine Design* (Dhanpat Rai)
- **Strengths:** Unmatched practical detail for empirical formulas, slot tables, transformer tank tube math, and step-by-step design procedure.
- **Best Used For:** All 5 units for core design formulas and step-by-step numerical examples.

### 2. M.G. Say — *The Performance and Design of Alternating Current Machines* (CBS)
- **Strengths:** Deep physical insight into AC machine leakage reactance, winding factors, magnetic harmonic field analysis.
- **Best Used For:** Transformer leakage derivation (Unit 2), Induction motor dispersion (Unit 4), Synchronous SCR math (Unit 5).

### 3. Juha Pyrhönen, Tapani Jokinen, Valeria Hrabovcová — *Design of Rotating Electrical Machines* (Wiley)
- **Strengths:** Modern algorithmic approach, FEA coupling, thermal networks, high-frequency losses.
- **Best Used For:** CAD optimization routines (Unit 1 & L28) and modern thermal dissipation.

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: Air-Gap Length Impact on Induction Motor Efficiency vs Power Factor
- **Student Error:** Believing a larger air gap increases $I^2 R$ loss directly.
- **Pedagogical Strategy:** Explain that a larger air gap increases magnetizing MMF ($AT_g = 800,000 B_g l_g$). This increases reactive magnetizing current $I_m$, reducing power factor ($\cos\phi$). Active power loss does not change significantly, but line current increases for same active power output!

### 2. Misconception: High SCR in Alternators is Always "Better"
- **Student Error:** Assuming maximum SCR is always optimal.
- **Pedagogical Strategy:** Use the **Cost vs Stability Balance**: High SCR requires a larger air gap $l_g$, demanding larger field MMF, heavier rotor copper, and bigger machine dimensions. Modern fast-acting static excitation systems allow stable operation even with lower SCR (0.5).

---

# Part 4: Question Bank with Complete Step-by-Step Marking Rubrics

## Question 1 (Short Answer - 5 Marks)
**Why is the specific magnetic loading ($B_{av}$) limited in electrical machine design? List typical values for 3-phase induction motors.**

### Answer & Rubric:
1. **Physical Limits (3 Marks):**
   - **Iron Saturation:** Exceeding $1.6 - 1.8\text{ T}$ causes non-linear magnetizing current distortion and excessive reactive power draw.
   - **Core Losses:** Hysteresis and eddy current losses scale as $B^2$ or $B^{1.6}$, leading to excessive stator heating.
2. **Typical Values (2 Marks):**
   - 3-Phase Induction Motors: $B_{av} = 0.35\text{ to } 0.6\text{ T}$.

---

## Question 2 (Analytical Derivation - 10 Marks)
**Derive the output equation of a 3-phase induction motor, defining the output coefficient $C_0$.**

### Answer & Rubric:
- **kVA Input/Output Equation (2 Marks):**
  $$Q = 3 V_{ph} I_{ph} \times 10^{-3}$$
- **EMF per phase expression (2 Marks):**
  $$V_{ph} \approx E_{ph} = 4.44 f \Phi_m N_s k_{ws}$$
- **Substitute $f = \frac{p n_s}{2}$ (2 Marks):**
  $$Q = 3 (2.22 p n_s \Phi_m N_s k_{ws}) I_{ph} \times 10^{-3} = 1.11 k_{ws} (p \Phi_m) (2 N_s 3 I_{ph}) n_s \times 10^{-3}$$
- **Substitute Specific Loadings (3 Marks):**
  - Total flux $p \Phi_m = B_{av} \pi D L$
  - Total ampere-conductors $2 N_s 3 I_{ph} = q \pi D$
  $$Q = 1.11 k_{ws} (B_{av} \pi D L) (q \pi D) n_s \times 10^{-3} = (11 k_{ws} B_{av} q \times 10^{-3}) D^2 L n_s$$
- **Final Definition (1 Mark):**
  $$Q = C_0 D^2 L n_s \quad \text{where } C_0 = 11 k_{ws} B_{av} q \times 10^{-3} \quad (\text{kVA/m}^3\text{-rps})$$

---

## Question 3 (Numerical Design Problem - 15 Marks)
**Determine the main dimensions ($D$ and $L$), stator turns per phase ($N_s$), and air-gap length ($l_g$) for a $45\text{ kW}, 415\text{ V}, 3\text{-phase}, 50\text{ Hz}, 4\text{-pole}$ delta-connected squirrel cage induction motor.**
Given parameters:
- Specific magnetic loading $B_{av} = 0.45\text{ T}$
- Specific electric loading $q = 23,000\text{ ac/m}$
- Full load efficiency $\eta = 0.88$, Power factor $\cos\phi = 0.86$
- Winding factor $k_{ws} = 0.955$
- Core length to pole pitch ratio $L/\tau = 1.25$

### Solution & Step-by-Step Marking Breakdown:

1. **Calculate kVA Rating & Speed (3 Marks):**
   - $n_s = \frac{2 f}{p} = \frac{2 \times 50}{4} = 25\text{ rps} = 1500\text{ rpm}$. (1 Mark)
   - Input kVA $Q = \frac{\text{kW}}{\eta \cdot \cos\phi} = \frac{45}{0.88 \times 0.86} = \frac{45}{0.7568} = 59.46\text{ kVA}$. (2 Marks)

2. **Output Coefficient $C_0$ (3 Marks):**
   $$C_0 = 11 k_{ws} B_{av} q \times 10^{-3} = 11 \times 0.955 \times 0.45 \times 23,000 \times 10^{-3} = 108.73\text{ kVA/m}^3\text{-rps}$$

3. **Determine $D^2 L$ and Separate $D$ and $L$ (5 Marks):**
   - $D^2 L = \frac{Q}{C_0 n_s} = \frac{59.46}{108.73 \times 25} = \frac{59.46}{2718.25} = 0.021875\text{ m}^3$. (2 Marks)
   - Core length to pole pitch ratio $L / \tau = 1.25 \implies L = 1.25 \times \left( \frac{\pi D}{p} \right) = 1.25 \times \frac{\pi D}{4} = 0.98175 D$. (1 Mark)
   - $D^2 (0.98175 D) = 0.021875 \implies D^3 = \frac{0.021875}{0.98175} = 0.02228 \implies D = 0.2814\text{ m} = 281.4\text{ mm}$. (1 Mark)
   - $L = 0.98175 \times 0.2814 = 0.2763\text{ m} = 276.3\text{ mm}$. (1 Mark)

4. **Stator Turns per Phase ($N_s$) & Air-Gap Length ($l_g$) (4 Marks):**
   - Flux per pole $\Phi_m = B_{av} \tau L = B_{av} \left(\frac{\pi D}{p}\right) L = 0.45 \times \left(\frac{\pi \times 0.2814}{4}\right) \times 0.2763 = 0.45 \times 0.221 \times 0.2763 = 0.02748\text{ Wb}$. (1 Mark)
   - For delta connection, stator phase voltage $V_{ph} = 415\text{ V}$.
   - $N_s = \frac{V_{ph}}{4.44 f \Phi_m k_{ws}} = \frac{415}{4.44 \times 50 \times 0.02748 \times 0.955} = \frac{415}{5.826} = 71.2 \implies \text{Take } N_s = 72\text{ turns}$. (2 Marks)
   - Air-gap length: $l_g = 0.2 + 2\sqrt{D L} = 0.2 + 2\sqrt{0.2814 \times 0.2763} = 0.2 + 2\sqrt{0.07775} = 0.2 + 2(0.2788) = 0.7576\text{ mm} \approx 0.76\text{ mm}$. (1 Mark)
