import os

base_dir = r'C:\Users\sriph\Downloads\EED Material\Departmental_Electives'

def write_file(sub_folder, filename, content):
    folder_path = os.path.join(base_dir, sub_folder)
    os.makedirs(folder_path, exist_ok=True)
    full_path = os.path.join(folder_path, filename)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Successfully written: {full_path} ({len(content)} bytes)")

student_notes_content = r"""# EE3681: Converters for Renewable Energy Systems — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3681  
**Course Title:** Converters for Renewable Energy Systems  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Target Audience:** Undergraduate Electrical Engineering Students (B.Tech R24 Curriculum)  
**Prerequisites:** Power Electronics (EE3011), Advanced Power Electronics (EE3661), Control Systems

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Appraise advanced PWM AC-DC converters and Current Source Inverters (CSI)** for renewable grid integration, deriving active and reactive power transfer equations.
2. **Evaluate interleaved DC-DC converters and multilevel topologies** (CHB, NPC, Flying Capacitor), analyzing capacitor voltage unbalance mitigation techniques.
3. **Implement Maximum Power Point Tracking (MPPT) algorithms** (Perturb & Observe, Incremental Conductance) and size $LCL$ grid filters with $dq$-frame PLL grid synchronization.
4. **Model Wind Energy Conversion Systems (WECS Topologies Type 1-4)**, deriving vector control equations for Doubly-Fed Induction Generators (DFIG) and PMSG drives.
5. **Analyze power quality enhancement devices** (Active Power Filters APF, Dynamic Voltage Restorers DVR) and execute Fault Ride-Through (FRT) grid compliance case studies.

---

# Unit 1: Advanced Converters for Renewable Energy

## 1.1 Drawbacks of Conventional Converters in Grid Integration
Conventional line-commutated thyristor rectifiers draw non-sinusoidal currents rich in low-order harmonics ($5^{\text{th}}, 7^{\text{th}}, 11^{\text{th}}$), yielding low power factor and violating grid compliance standards (IEEE 519 / IEC 61000-3-2).

```
   [Renewable Source (PV/Wind)] ---> [Advanced PWM VSC] ---> [Grid LCL Filter] ---> [Utility Grid]
                                           ^
                                           |
                                [dq-Frame Grid Synchronization PLL]
```

---

## 1.2 Three-Phase Grid-Connected Voltage Source Converter (VSC)

### 1.2.1 Active and Reactive Power Flow Equations
For a grid-connected VSC connected to utility grid voltage $V_g \angle 0^\circ$ through interface reactance $X_L = \omega L$:

```
        VSC Output V_c /_delta -------[ j X_L ]-------o Grid V_g /_0 deg
```

The active power $P$ and reactive power $Q$ delivered to the grid are:
$$P = \frac{V_c V_g}{X_L} \sin\delta$$
$$Q = \frac{V_c V_g \cos\delta - V_g^2}{X_L}$$
where $\delta$ is the power angle between VSC output voltage and grid voltage.

---

## 1.3 Solved Numerical Problem 1: Grid-Connected VSC Power Flow

**Problem Statement:**  
A 3-phase, $415\text{ V (line-to-line)}, 50\text{ Hz}$ grid-connected VSC interfaces a $100\text{ kW}$ solar PV plant to the grid through a grid coupling inductor $L = 2.0\text{ mH}$.  
1. Calculate the required power angle $\delta$ (in degrees) to deliver full $100\text{ kW}$ active power at unity power factor ($Q = 0$).
2. Calculate the required VSC output line-to-line voltage $V_{c, \text{LL}}$.

### Solution:

#### Step 1: Calculate System Voltage & Reactance
Line-to-neutral grid voltage $V_{g, \text{ph}} = \frac{415}{\sqrt{3}} = 239.6\text{ V}$.  
Grid coupling reactance $X_L = 2 \pi f L = 2 \pi \times 50 \times (2.0 \times 10^{-3}) = 0.6283\text{ }\Omega$.  
Total 3-phase power $P = 100,000\text{ W} \implies P_{\text{per-phase}} = \frac{100,000}{3} = 33,333.33\text{ W}$.

#### Step 2: Set Up Unity Power Factor Condition ($Q = 0$)
For per-phase reactive power $Q = 0$:
$$Q = \frac{V_c V_g \cos\delta - V_g^2}{X_L} = 0 \implies V_c \cos\delta = V_g = 239.6\text{ V}$$

#### Step 3: Solve Power Angle $\delta$
Per-phase active power equation:
$$P_{\text{ph}} = \frac{V_c V_g \sin\delta}{X_L} = \frac{(V_c \cos\delta) V_g \tan\delta}{X_L} = \frac{V_g^2 \tan\delta}{X_L}$$
Substituting numerical values:
$$33,333.33 = \frac{(239.6)^2 \tan\delta}{0.6283} = \frac{57,408.16 \tan\delta}{0.6283} = 91,370.62 \tan\delta$$
$$\tan\delta = \frac{33,333.33}{91,370.62} = 0.3648$$
$$\delta = \arctan(0.3648) = 20.04^\circ$$

#### Step 4: Calculate VSC Output Voltage
$$V_{c, \text{ph}} = \frac{V_g}{\cos\delta} = \frac{239.6\text{ V}}{\cos(20.04^\circ)} = \frac{239.6}{0.9394} = 255.06\text{ V (per phase)}$$
Line-to-line VSC voltage:
$$V_{c, \text{LL}} = \sqrt{3} \times 255.06\text{ V} = 441.78\text{ V}$$

---

# Unit 2: Advanced DC-DC & Multilevel Topologies for RE Systems

## 2.1 Interleaved DC-DC Boost Converters
Interleaving parallel boost converter phases operated with a phase shift of $\frac{360^\circ}{m}$ (where $m$ is number of phases) reduces total input current ripple without increasing switching frequency.

```
                  +-------[ L1 ]-------[ D1 ]-------+
                  |                                 |
   [PV Array] ----+-------[ L2 ]-------[ D2 ]-------+----> Output V_dc
                  |                                 |
                  +-------[ L3 ]-------[ D3 ]-------+
```

### 2.1.1 Input Current Ripple Cancellation Equation
For an $m$-phase interleaved boost converter operating at duty ratio $D$:
$$\Delta I_{\text{in}} = \frac{V_{\text{in}}}{f_s L} \cdot \frac{(D - \frac{k}{m})(\frac{k+1}{m} - D)}{1/m} \quad \text{for } \frac{k}{m} \le D \le \frac{k+1}{m}$$
where $k = \text{floor}(m D)$.

---

# Unit 3: PWM Schemes & Grid-Tied Renewable Energy Systems

## 3.1 MPPT Derivations: Incremental Conductance

```
       PV Power P
          ^
          |             Peak (MPP) dP/dV = 0
          |                 /\
   dP/dV > 0               /  \            dP/dV < 0
   dI/dV > -I/V           /    \           dI/dV < -I/V
                         /      \
        0+--------------+--------+-------------> Voltage V
```

### 3.1.1 Mathematical Derivation
At the Maximum Power Point (MPP), the derivative of power $P = V \cdot I$ with respect to voltage $V$ is zero:
$$\frac{d P}{d V} = \frac{d (V \cdot I)}{d V} = I + V \frac{d I}{d V} = 0$$

Dividing by $V$:
$$\frac{d I}{d V} = -\frac{I}{V} \quad (\text{At Maximum Power Point MPP})$$

Operating point location conditions:
- **Left of MPP:** $\frac{d P}{d V} > 0 \implies \frac{d I}{d V} > -\frac{I}{V}$ (Increase duty cycle $D$)
- **Right of MPP:** $\frac{d P}{d V} < 0 \implies \frac{d I}{d V} < -\frac{I}{V}$ (Decrease duty cycle $D$)

---

# Unit 4: Wind Energy Conversion Systems (WECS)

## 4.1 Doubly-Fed Induction Generator (DFIG) Drive Dynamics

```
                            [Stator] -------------> Grid (415V 50Hz)
                               |
   [Wind Turbine] ---> [DFIG Generator]
                               |
                            [Rotor] <--- [RSC Converter] <--- (DC Link) ---> [GSC Converter] <---> Grid
```

### 4.1.1 DFIG Rotor Power Transfer Equations
Mechanical power $P_m$ converted by DFIG rotor operating at slip $s = \frac{\omega_s - \omega_r}{\omega_s}$:
$$P_m = (1 - s) P_s$$
$$P_r = -s P_s$$

- **Sub-synchronous Speed ($s > 0, \omega_r < \omega_s$):** Rotor absorbs active power $P_r > 0$ from grid via RSC.
- **Super-synchronous Speed ($s < 0, \omega_r > \omega_s$):** Rotor delivers active power $P_r < 0$ to grid via RSC.

---

## 4.2 Solved Numerical Problem 2: DFIG Rotor Power Flow

**Problem Statement:**  
A $2.0\text{ MW}, 4$-pole, $50\text{ Hz}$ DFIG wind turbine feeds power to a $415\text{ V}$ grid.  
Calculate the stator active power $P_s$, rotor active power $P_r$, and rotor mechanical power $P_m$ when the generator operates at:  
1. Sub-synchronous rotor speed of $1350\text{ RPM}$.  
2. Super-synchronous rotor speed of $1650\text{ RPM}$.  
(Assume total grid power delivered is $2.0\text{ MW}$ and ignore generator copper losses).

### Solution:

#### Step 1: Calculate Synchronous Speed $N_s$
$$N_s = \frac{120 f}{P} = \frac{120 \times 50}{4} = 1500\text{ RPM}$$

#### Step 2: Sub-synchronous Operation ($N_r = 1350\text{ RPM}$)
1. **Slip Calculation:**
   $$s = \frac{N_s - N_r}{N_s} = \frac{1500 - 1350}{1500} = \frac{150}{1500} = +0.10 \quad (10\% \text{ slip})$$

2. **Power Split Equations:**
   Total Grid Power $P_{\text{grid}} = P_s + (-P_r) = P_s (1 - s) = 2.0\text{ MW}$.
   - Stator Power: $P_s = \frac{P_{\text{grid}}}{1 - s} = \frac{2.0\text{ MW}}{1 - 0.10} = \frac{2.0}{0.90} = 2.222\text{ MW}$
   - Rotor Power: $P_r = -s P_s = -(0.10 \times 2.222\text{ MW}) = -0.222\text{ MW} = -222\text{ kW}$
   (RSC absorbs $222\text{ kW}$ from grid to feed into rotor).

#### Step 3: Super-synchronous Operation ($N_r = 1650\text{ RPM}$)
1. **Slip Calculation:**
   $$s = \frac{1500 - 1650}{1500} = \frac{-150}{1500} = -0.10 \quad (-10\% \text{ slip})$$

2. **Power Split Equations:**
   - Stator Power: $P_s = \frac{P_{\text{grid}}}{1 - s} = \frac{2.0\text{ MW}}{1 - (-0.10)} = \frac{2.0}{1.10} = 1.818\text{ MW}$
   - Rotor Power: $P_r = -s P_s = -(-0.10 \times 1.818\text{ MW}) = +0.182\text{ MW} = +182\text{ kW}$
   (RSC delivers $182\text{ kW}$ additional power from rotor to grid). Total grid delivery = $1.818 + 0.182 = 2.000\text{ MW}$.

---
"""

teacher_guide_content = r"""# EE3681: Converters for Renewable Energy Systems — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3681  
**Course Title:** Converters for Renewable Energy Systems  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Renewable Energy Integration | Grid power quality challenges, IEEE 519 standard | THD $< 5\%$, Voltage unbalance | Mohan Ch 17, Bin Wu Ch 1 |
| **L02** | Drawbacks of Line-Commutated Converters in RE | Harmonic distortion profile, Reactive power demand | Low order harmonics $h = 6k \pm 1$ | Rashid Ch 5 |
| **L03** | Multi-Pulse AC-DC Converters in Renewable Systems | Phase shifting transformers ($12, 18, 24$-pulse) | Harmonic cancellation rules | Rashid Ch 5 |
| **L04** | Improved Power Quality AC-DC Converters | Buck, Boost, Buck-Boost single-phase rectifiers | Active PFC control | Mohan Ch 18 |
| **L05** | Three-Phase Grid-Connected VSC Dynamics | $dq$-frame active/reactive power decoupling | $P = \frac{V_c V_g}{X_L} \sin\delta$ | Mohan Ch 17 |
| **L06** | Current Source Inverters (CSI) in Solar/Wind | CSI topology vs VSI, Inductive DC link | Constant current source dynamics | Bin Wu Ch 8 |
| **L07** | Interleaved DC-DC Boost Converters for Solar PV | Multi-phase interleaved ripple cancellation | $\Delta I_{\text{in}} \propto \frac{1}{m}$ | Billings Ch 3 |
| **L08** | Multilevel Topologies in Renewable Systems (CHB) | Cascaded H-Bridge modular inverter scaling | $m = 2s + 1$ | Bin Wu Ch 3 |
| **L09** | Neutral Point Clamped (NPC) & Flying Capacitor MLIs | Neutral point voltage drift in renewable grid ties | $V_{step} = V_{dc}/2$ | Bin Wu Ch 1-2 |
| **L10** | Advanced Control & Capacitor Unbalance Mitigation | Redundant switching state selection algorithms | Neutral point voltage balancing | Bin Wu Ch 6 |
| **L11** | Conventional vs Multilevel PWM Schemes for RE | Phase shifted (PS-PWM) vs Level shifted (LS-PWM) | Harmonic spectrum analysis | Bin Wu Ch 4 |
| **L12** | Solar PV Characteristics & Maximum Power Point (MPP) | Non-linear P-V & I-V curves under temperature | $P_{\max} = V_{mpp} \times I_{mpp}$ | Mohan Ch 17 |
| **L13** | MPPT Algorithms: Perturb & Observe (P&O) | Duty cycle perturbation step sizing | Tracking oscillations around MPP | Mohan Ch 17 |
| **L14** | MPPT Algorithms: Incremental Conductance Derivation | Mathematical slope condition at MPP | $\frac{dI}{dV} = -\frac{I}{V}$ | Mohan Ch 17 |
| **L15** | Grid Synchronization: Phase-Locked Loop (PLL) | Synchronous Reference Frame (SRF-PLL) in $dq$ | $\theta_{\text{grid}} = \int \omega dt$ | Mohan Ch 17 |
| **L16** | Grid Interface Filter Design: $LCL$ Filter Topology | $LCL$ filter resonance frequency calculation | $f_{res} = \frac{1}{2\pi} \sqrt{\frac{L_1 + L_2}{L_1 L_2 C}}$ | Relevant Literature |
| **L17** | Passive & Active Damping in $LCL$ Filters | Damping resistor $R_d$ sizing vs Active feedback | Resonance peak attenuation | Relevant Literature |
| **L18** | WECS Topologies Overview (Type 1 to Type 4) | SCIG, WRIG, DFIG, and Full-scale PMSG drives | Fixed speed vs Variable speed | Bin Wu Ch 10 |
| **L19** | DFIG Principles & Power Flow (Type 3 WECS) | Rotor power flow direction vs slip $s$ | $P_r = -s P_s, P_m = (1-s)P_s$ | Bin Wu Ch 11 |
| **L20** | DFIG Rotor Side Converter (RSC) Vector Control | Stator Flux Oriented (SFO) $dq$-frame control | $P_s \propto i_{qr}, Q_s \propto i_{dr}$ | Bin Wu Ch 11 |
| **L21** | DFIG Grid Side Converter (GSC) Control | DC-link voltage control & reactive power injection | $V_{dc}$ regulation loop | Bin Wu Ch 11 |
| **L22** | Full-Scale Converter PMSG Drives (Type 4 WECS) | Permanent Magnet Synchronous Generator control | Zero slip, wide speed range | Bin Wu Ch 12 |
| **L23** | Case Study: 100 kW Solar PV Microgrid with CHB MLI | System configuration, MPPT & grid interface | Simulation setup | Relevant Literature |
| **L24** | Fault Ride-Through (FRT) & Low Voltage Ride-Through | Grid code compliance during utility faults | Reactive current injection $I_q$ | IEEE Grid Codes |
| **L25** | Dynamic Voltage Restorer (DVR) Topology & Control | Series voltage injection for voltage sag mitigation | $V_{\text{load}} = V_{\text{grid}} + V_{DVR}$ | Mohan Ch 17 |
| **L26** | Active Power Filters (APF) for Grid Harmonics | Shunt APF instantaneous p-q theory compensation | Harmonic current injection | Bin Wu Ch 14 |
| **L27** | Hybrid Renewable Energy Microgrid Converters | Solar-Wind-Battery DC/AC hybrid microgrid | Bi-directional power flow | Relevant Literature |
| **L28** | Power Quality Standards & Compliance (IEEE 519) | Grid harmonic limits, Point of Common Coupling | PCC compliance checks | IEEE 519 Standard |
| **L29** | Computer Modeling of Renewable Energy Converters | MATLAB Simulink / PLECS case study setup | Model validation | Lab Practical |
| **L30** | Course Review & Emerging Technologies in RE | Solid-state transformers, High voltage DC (HVDC) | Comprehensive Synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

### 1. N. Mohan, T.M. Undeland, W.P. Robbins — *Power Electronics* (Wiley)
- **Best Used For:** Units 1 & 3 (Grid-connected VSC, Solar PV MPPT algorithms, grid synchronization).

### 2. Bin Wu — *High-Power Converters and AC Drives* (IEEE Press / Wiley)
- **Best Used For:** Units 2 & 4 (Multilevel CHB/NPC topologies, DFIG vector control, PMSG WECS drives).

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: DFIG Rotor Power Direction
- **Student Error:** Believing DFIG rotor converter always delivers power to the grid.
- **Pedagogical Strategy:** Prove mathematically that at sub-synchronous speeds ($s > 0$), rotor absorbs power from grid ($P_r < 0$); only at super-synchronous speeds ($s < 0$) does rotor feed power into grid ($P_r > 0$).

---

# Part 4: Comprehensive Question Bank & Marking Rubrics

## Short Answer Questions (5 Marks Each)

### Q1: Derive the condition for Maximum Power Point (MPP) in Incremental Conductance MPPT algorithm.
**Marking Rubric:**
- **Derivation (3 Marks):** Differentiates $P = V \cdot I$ with respect to $V$ to get $\frac{dP}{dV} = I + V \frac{dI}{dV} = 0$.
- **Final Slope Condition (2 Marks):** Concludes $\frac{dI}{dV} = -\frac{I}{V}$ at MPP.

---

## Long Analytical & Numerical Questions (15 Marks Each)

### Q2: A 1.5 MW, 4-pole, 50 Hz DFIG wind generator operates at 1800 RPM. Calculate slip $s$, stator power $P_s$, and rotor power $P_r$ delivered to grid. (15 Marks)

**Marking Rubric:**
1. **Synchronous Speed & Slip (4 Marks):**
   - $N_s = \frac{120 \times 50}{4} = 1500\text{ RPM}$.
   - $s = \frac{1500 - 1800}{1500} = -0.20 \quad (\text{Super-synchronous operation})$.
2. **Stator Power Calculation (4 Marks):**
   - $P_{\text{grid}} = P_s (1 - s) \implies 1.5\text{ MW} = P_s (1 - (-0.20)) = 1.20 P_s$.
   - $P_s = \frac{1.5}{1.20} = 1.25\text{ MW}$.
3. **Rotor Power Calculation (4 Marks):**
   - $P_r = -s P_s = -(-0.20 \times 1.25\text{ MW}) = +0.25\text{ MW} = 250\text{ kW}$.
4. **Verification & Flow Direction (3 Marks):**
   - Verifies $P_s + P_r = 1.25 + 0.25 = 1.50\text{ MW}$ delivered to grid.

---
"""

write_file('EE3681_Converters_for_Renewable_Energy_Systems', 'EE3681_Student_Notes.md', student_notes_content)
write_file('EE3681_Converters_for_Renewable_Energy_Systems', 'EE3681_Teacher_Guide.md', teacher_guide_content)
print("EE3681 complete.")
