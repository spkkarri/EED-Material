# EE3661: Advanced Power Electronics — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3661  
**Course Title:** Advanced Power Electronics  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Power Quality Metrics in Rectifiers | Displacement factor, Distortion factor, True PF | $PF = DF \cdot DPF = \frac{\cos\phi_1}{\sqrt{1+THD^2}}$ | Rashid Ch 5, Mohan Ch 18 |
| **L02** | Multi-Pulse Converters: 12-Pulse Topology | Star-Delta transformer phase shift $30^\circ$ | Harmonic order $h = 12k \pm 1$ | Bimbhra Ch 5, Rashid Ch 5 |
| **L03** | Multi-Pulse Converters: 18-Pulse & 24-Pulse Systems | Phase shifting auto-transformers | Higher order harmonic elimination | Rashid Ch 5 |
| **L04** | Single-Phase Active Boost PFC Converter | CCM average current control mode | $d(t) = 1 - \frac{V_m \|\sin\omega t\|}{V_{dc}}$ | Mohan Ch 18 |
| **L05** | Three-Phase PWM PFC Rectifiers | Space vector current control in $dq$-frame | Voltage vector decoupled control | Mohan Ch 18 |
| **L06** | Hard Switching Losses & Need for Soft Switching | Switching transition voltage-current overlap | $P_{sw} = \frac{1}{2} V_{ds} I_d f_s (t_r + t_f)$ | Rashid Ch 14 |
| **L07** | Zero Voltage Switching (ZVS) Quasi-Resonant Topologies | ZVS energy balance condition derivation | $\frac{1}{2} L_r I_L^2 > \frac{1}{2} C_r V_{in}^2$ | Mohan Ch 9 |
| **L08** | Zero Current Switching (ZCS) Quasi-Resonant Topologies | ZCS switch turn-off dynamics | Half-wave vs Full-wave modes | Rashid Ch 14 |
| **L09** | Cascaded DC-DC Converters | Ripple reduction & high step-up ratio gains | $V_o/V_{in} = \frac{1}{(1-D_1)(1-D_2)}$ | Mohan Ch 7 |
| **L10** | Dual Active Bridge (DAB) Converter Mechanics | Phase shift control angle $\phi$ derivation | $P = \frac{V_1 V_2}{2 \pi f_s L_d} \phi (1 - \frac{\|\phi\|}{\pi})$ | Relevant Literature |
| **L11** | Single-Phase Cycloconverters (Midpoint & Bridge) | Positive & Negative converter bank switching | $f_o = f_i / N, V_{o} = V_{dm} \cos\alpha$ | Bimbhra Ch 8 |
| **L12** | Three-Phase Cycloconverters | 18-thyristor & 36-thyristor topologies | Circulating vs Non-circulating modes | Bimbhra Ch 8 |
| **L13** | Matrix Converters: Circuit Layout & Bilateral Switches | $3 \times 3$ matrix array of bidirectional switches | No DC-link energy storage | Rashid Ch 11 |
| **L14** | Venturini Modulation in Matrix Converters | Maximum voltage transfer limit $86.6\%$ | $q_{\max} = \frac{\sqrt{3}}{2} \approx 0.866$ | Rashid Ch 11 |
| **L15** | Neutral Point Clamped (NPC) 3-Level Inverter | Diode clamping layout, neutral voltage drift | $V_{step} = V_{dc}/2$ | Bin Wu Ch 1 |
| **L16** | Flying Capacitor (FC) Multi-Level Inverter | Floating capacitor voltage clamping mechanics | $C_f$ pre-charging requirement | Bin Wu Ch 2 |
| **L17** | Cascaded H-Bridge (CHB) Multi-Level Inverter | Isolated DC sources, modular expansion | $m = 2s + 1$ | Bin Wu Ch 3 |
| **L18** | Multi-Phase Inverters (5-Phase & 6-Phase VSIs) | Phase displacement $\frac{2\pi}{N}$, spatial harmonics | Torque ripple reduction | Relevant Literature |
| **L19** | Multilevel PWM: Level Shifted PWM (IPD, APOD, POD) | Carrier disposition methods in $m$-level MLIs | Carrier phase relationship | Bin Wu Ch 4 |
| **L20** | Multilevel PWM: Phase Shifted PWM (PS-PWM) | Interleaved triangular carriers for CHB | Effective ripple frequency $s \cdot f_s$ | Bin Wu Ch 4 |
| **L21** | 3-Level Space Vector Modulation: Hexagram Layout | 27 switching states, 6 sectors, 24 sub-sectors | Vector magnitude classification | Bin Wu Ch 5 |
| **L22** | 3-Level SVM Dwell Time Derivations | Real and imaginary axis vector projections | $T_1, T_2, T_0$ dwell formulas | Bin Wu Ch 5 |
| **L23** | Neutral Point Voltage Balancing in NPC Inverters | Zero-sequence voltage injection strategies | Redundant small vector selection | Bin Wu Ch 6 |
| **L24** | Advanced Control of Multi-Level Drives | Field Oriented Control (FOC) using MLIs | Voltage vector selection | Bin Wu Ch 7 |
| **L25** | High-Power Renewable Energy Grid Converters | Grid tie MLI filters ($LCL$ filter design) | Harmonic compliance IEEE 519 | Mohan Ch 17 |
| **L26** | Thermal Design & Loss Distribution in MLIs | Conduction vs switching loss per switch | Thermal resistance models | Rashid Ch 16 |
| **L27** | Wide Bandgap (SiC & GaN) Devices in Advanced PE | High frequency switching advantages | Gallium Nitride performance | Relevant Literature |
| **L28** | Fault-Tolerant Control in Multi-Level Inverters | Redundant state switching during switch failure | Reconfigurable topology | Bin Wu Ch 9 |
| **L29** | Computer Simulation of Advanced Converter Topologies | PLECS / MATLAB Simulink setup guidelines | Simulation validation | Lab Practical |
| **L30** | Course Synthesis & Industrial Trends | Medium voltage industrial drives synthesis | Comprehensive Synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

### 1. M.H. Rashid — *Power Electronics: Circuits, Devices, and Applications* (Pearson)
- **Best Used For:** Units 1, 3 (PFC rectifiers, Multi-pulse converters, Matrix converters).

### 2. Bin Wu — *High-Power Converters and AC Drives* (IEEE Press / Wiley)
- **Best Used For:** Units 4 & 5 (Multilevel topologies NPC, FC, CHB, Multilevel PWM, 3-Level SVM).

### 3. Mohan, Undeland, Robbins — *Power Electronics* (Wiley)
- **Best Used For:** Units 1 & 2 (PFC Boost rectifiers, ZVS/ZCS soft-switching resonant converters).

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: Matrix Converter Maximum Voltage Gain of 100%
- **Student Error:** Expecting matrix converters to output $100\%$ of input AC voltage without transformer boost.
- **Pedagogical Strategy:** Mathematically prove that without third-harmonic injection, max gain is $50\%$. Show how Venturini third-harmonic injection raises the limit to $\frac{\sqrt{3}}{2} = 86.6\%$.

---

# Part 4: Comprehensive Question Bank & Marking Rubrics

## Short Answer Questions (5 Marks Each)

### Q1: Compare NPC, Flying Capacitor, and Cascaded H-Bridge MLIs in terms of clamping hardware and DC link requirements.
**Marking Rubric:**
- **Clamping Hardware Comparison (2 Marks):** Diode clamps (NPC) vs Flying Capacitors (FC) vs None (CHB).
- **DC Link Requirements (2 Marks):** Single DC link with neutral split (NPC/FC) vs Multiple isolated DC sources (CHB).
- **Modular Scalability (1 Mark):** Correctly notes CHB is most modular for high voltage.

---

## Long Analytical & Numerical Questions (15 Marks Each)

### Q2: Derive the phase-shift power transfer equation for a Dual Active Bridge (DAB) converter and calculate peak power for $V_1 = 400\text{ V}, V_2 = 400\text{ V}, f_s = 50\text{ kHz}, L_d = 20\text{ }\mu\text{H}$ at phase shift $\phi = 45^\circ$ ($\pi/4$ rad). (15 Marks)

**Marking Rubric:**
1. **Derivation of DAB Power Equation (6 Marks):**
   - Integrates transformer current waveform over switching period to yield $P = \frac{V_1 V_2}{2 \pi f_s L_d} \phi (1 - \frac{|\phi|}{\pi})$.
2. **Phase Angle Conversion (2 Marks):**
   - $\phi = 45^\circ = \frac{\pi}{4}\text{ rad} = 0.7854\text{ rad}$.
3. **Numerical Substitution & Calculation (5 Marks):**
   - $P = \frac{400 \times 400}{2 \pi \times 50000 \times 20 \times 10^{-6}} \cdot \frac{\pi}{4} \left( 1 - \frac{1}{4} \right) = \frac{160000}{6.2832} \times 0.7854 \times 0.75 = 25464.79 \times 0.5890 = 15,000\text{ W} = 15.0\text{ kW}$.
4. **Units & Verification (2 Marks):**
   - Correctly states $15\text{ kW}$ output power and verifies with $P_{\max}$ formula at $\phi = 90^\circ$ ($20\text{ kW}$).

---
