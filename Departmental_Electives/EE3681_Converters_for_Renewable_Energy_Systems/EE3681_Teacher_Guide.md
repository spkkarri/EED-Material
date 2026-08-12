# EE3681: Converters for Renewable Energy Systems — Comprehensive Teacher's Guide & Syllabus Plan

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
