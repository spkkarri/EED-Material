# EE3641: Introduction to Electric Vehicles — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3641  
**Course Title:** Introduction to Electric Vehicles  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Electric Mobility & Energy Conversion | Well-to-wheel (WTW) vs Tank-to-wheel (TTW) efficiency | $\eta_{WTW} = \eta_{upstream} \cdot \eta_{vehicle}$ | Guzzella Ch 1, Larminie Ch 1 |
| **L02** | Vehicle Dynamics: Tractive Effort & Resisting Forces | Free body diagram of vehicle on slope | $F_{te} = F_{rr} + F_{ad} + F_g + F_a$ | Guzzella Ch 2 |
| **L03** | Rolling Resistance & Aerodynamic Drag Mechanics | $F_{rr}$ tire hysteresis, $F_{ad}$ fluid dynamics | $F_{rr} = f_r m g \cos\theta, F_{ad} = \frac{1}{2} \rho A C_d v^2$ | Larminie Ch 2 |
| **L04** | Gradeability, Acceleration & Motor Power Sizing | Grade percentage conversion, Mass factor $\delta$ | $P_{tr} = F_{te} \cdot v, F_a = m a (1+\delta)$ | Guzzella Ch 2 |
| **L05** | Standard Driving Cycles & Energy Consumption | Speed profile integration (FTP-75, WLTP, NEDC) | $E_{cycle} = \int P_{tr}(t) dt$ | Guzzella Ch 3 |
| **L06** | EV & HEV Powertrain Architecture Classification | Block diagrams of BEV, Series, Parallel, Series-Parallel | Component energy flow mapping | Zhang & Mi Ch 1 |
| **L07** | Series HEV Powertrain Dynamics & Control | ICE decoupling, Generator-Motor power split | $\eta_{series} = \eta_{gen} \cdot \eta_{conv} \cdot \eta_{mot}$ | Zhang & Mi Ch 2 |
| **L08** | Parallel & Series-Parallel HEV Topologies | Mechanical torque coupling, Planetary gear sets | Torque sum $T_{wheel} = T_{ICE} + T_{mot}$ | Zhang & Mi Ch 3 |
| **L09** | Regenerative Braking System (RBS) Mechanics | Forward vs Reverse motor energy conversion | $P_{reg} = F_{brake} \cdot v \cdot \eta_{sys}$ | Larminie Ch 6 |
| **L10** | Electric Traction Motors: PMSM, BLDC, Induction Motors | Constant torque vs Constant power regions | Base speed $v_{base}$, Field weakening | Larminie Ch 5 |
| **L11** | Global EV Trends & IEA Outlook | Global market penetration, Policy roadmaps | EV market share dynamics | IEA Global EV Outlook 2023 |
| **L12** | Indian EV Policy Framework: FAME-II, BEE & NITI Aayog | Subsidies, Localization mandates, Grid integration | Regulatory compliance | FAME-II Guidelines |
| **L13** | EV Technical & Safety Standards: AIS-038 & AIS-156 | Battery safety testing, Thermal runaway criteria | IP67 ingress, Vibration/Crush tests | ARAI AIS Standards |
| **L14** | Electrochemical Battery Fundamentals & Metrics | Nominal voltage, C-rate, SoC, SoH, DoD definitions | $\text{SoC}(t) = \text{SoC}(0) - \frac{1}{C_n} \int i(\tau) d\tau$ | Dhameja Ch 1, Larminie Ch 3 |
| **L15** | Battery Chemistries: Lead-Acid, NiMH, Li-ion (NMC, LFP) | Specific energy (Wh/kg), Thermal stability comparison | Energy density metrics | Dhameja Ch 2 |
| **L16** | Lithium-ion Battery Equivalent Circuit Modeling (ECM) | Thevenin ECM with $R_0, R_{pa}, C_{pa}$ parameters | $V_{cell} = E_0 - i R_0 - V_{pa}$ | Zhang & Mi Ch 5 |
| **L17** | Battery Management System (BMS) Architecture | Cell balancing (Active vs Passive), SoC/SoH estimation | Coulomb counting, EKF state estimation | Dhameja Ch 4 |
| **L18** | Battery Thermal Management Systems (BTMS) | Air, Liquid, and Phase Change Material (PCM) cooling | Heat generation $Q = I^2 R_0 + I T \frac{dE_0}{dT}$ | Dhameja Ch 5 |
| **L19** | Alternative Energy Storage: Ultracapacitors & Flywheels | High power density, Hybrid Battery-UC topologies | $E_{UC} = \frac{1}{2} C V^2$ | Larminie Ch 4 |
| **L20** | Battery Pack Design & Sizing Numerical Methodology | Series-Parallel combination sizing ($N_s, N_p$) | $N_s = V_{pack}/V_{cell}, N_p = C_{pack}/C_{cell}$ | Dhameja Ch 6 |
| **L21** | EV Charging Infrastructure: Conductive Charging Levels | AC Level 1, Level 2, DC Fast Charging architectures | IEC 61851 standard classifications | Larminie Ch 9 |
| **L22** | DC Fast Charging Station Topology & Power Converters | Active Front End (AFE) PFC + Dual Active Bridge | High power galvanic isolation | Zhang & Mi Ch 8 |
| **L23** | Control Pilot (CP) Protocol & EVSE Communication | PWM duty cycle signaling for grid current limits | Current $(A) = \text{Duty}(\%) \times 0.6$ | IEC 61851-1 |
| **L24** | Wireless Power Transfer (WPT): Physical Principles | High frequency magnetic resonance coupling | Air gap coupling coefficient $k$ | SAE J2954 |
| **L25** | Resonant Topologies for WPT (SS, LCC Networks) | Primary/Secondary LC resonance compensation | $\omega_0 = 1/\sqrt{L_p C_p} = 85\text{ kHz}$ | Naoui et al. (2022) |
| **L26** | Challenges in Dynamic Wireless Charging | Foreign Object Debris (FOD) & Coil Misalignment | Efficiency drop over misalignment | SAE J2954 |
| **L27** | Standards for Wireless Charging: IEC 61980 & SAE J2954 | Safety limits for electromagnetic exposure (ICNIRP) | Field emissions limits | IEC 61980 |
| **L28** | Vehicle-to-Grid (V2G) Integration & Smart Charging | Bidirectional power flow, Grid frequency regulation | Peak shaving, Ancillary services | Zhang & Mi Ch 9 |
| **L29** | Economic & Environmental Life Cycle Assessment (LCA) | CO2 footprint: Grid mix impact on EV cleanliness | Total Cost of Ownership (TCO) | IEA Reports |
| **L30** | Course Synthesis & Future Trends (Solid-State Batteries) | Solid-state electrolytes, Sodium-ion, Hydrogen fuel cells | Comprehensive Review | Synthesis |

---

# Part 2: Standard Textbook Synthesis & Mapping

### 1. Lino Guzzella & Antonio Sciarretta — *Vehicle Propulsion Systems* (Springer)
- **Best Used For:** Units 1 & 2 (Vehicle tractive dynamics, energy conversion modeling, driving cycle analysis).

### 2. Xi Zhang & Chris Mi — *Vehicle Power Management* (Springer)
- **Best Used For:** Units 2 & 4 (Powertrain management, Battery ECM modeling, V2G grid integration).

### 3. James Larminie & John Lowry — *Electric Vehicle Technology Explained* (Wiley)
- **Best Used For:** Units 1, 4, 5 (EV motor drives, battery chemistry comparison, charging infrastructure).

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: 100% Regenerative Braking Energy Recovery
- **Student Error:** Students assume all vehicle kinetic energy is returned to the battery during braking.
- **Pedagogical Strategy:** Teach energy conversion cascade: $\eta_{total} = \eta_{mech} \cdot \eta_{mot} \cdot \eta_{inv} \cdot \eta_{batt} \approx 0.9 \times 0.9 \times 0.95 \times 0.9 = 69\%$. Explain that hydraulic friction brakes must engage at high decelerations or full battery SoC.

### 2. Misconception: C-Rate vs. Cell Capacity
- **Student Error:** Confusing C-rate with total energy capacity.
- **Pedagogical Strategy:** Use the **Water Tank Analogy**: Tank volume = Capacity (Ah or kWh); Pipe diameter = C-rate (Flow rate in A).

---

# Part 4: Comprehensive Question Bank & Marking Rubrics

## Short Answer Questions (5 Marks Each)

### Q1: Derive the formula for aerodynamic drag force and explain the significance of drag coefficient ($C_d$).
**Marking Rubric:**
- **Derivation (3 Marks):** States fluid dynamic pressure $P_{dyn} = \frac{1}{2}\rho v^2$ and integrates over frontal area $A$ to get $F_{ad} = \frac{1}{2}\rho A C_d v^2$.
- **Parameters & Units (1 Mark):** Correctly defines $\rho, A, v$.
- **$C_d$ Significance (1 Mark):** Explains how vehicle body streamlining reduces $C_d$ to extend EV highway range.

---

## Long Analytical & Numerical Questions (15 Marks Each)

### Q2: A 1200 kg EV accelerates from rest to 100 km/h in 8 seconds on a flat road. Given $A = 2.0\text{ m}^2, C_d = 0.26, f_r = 0.01$, $\rho = 1.225\text{ kg/m}^3$, $\delta = 0.05$, determine the peak tractive force and peak power output required at 100 km/h. (15 Marks)

**Marking Rubric:**
1. **Acceleration & Speed Conversion (3 Marks):**
   - $v_{\max} = \frac{100}{3.6} = 27.78\text{ m/s}$
   - $a = \frac{27.78}{8} = 3.4725\text{ m/s}^2$
2. **Force Components at $v_{\max}$ (6 Marks):**
   - $F_{rr} = 0.01 \times 1200 \times 9.81 = 117.72\text{ N}$ (1.5 Marks)
   - $F_{ad} = 0.5 \times 1.225 \times 2.0 \times 0.26 \times (27.78)^2 = 123.01\text{ N}$ (1.5 Marks)
   - $F_g = 0\text{ N}$ (1 Mark)
   - $F_a = 1200 \times 3.4725 \times (1 + 0.05) = 4375.35\text{ N}$ (2 Marks)
3. **Total Tractive Force (3 Marks):**
   - $F_{te} = 117.72 + 123.01 + 4375.35 = 4616.08\text{ N} = 4.616\text{ kN}$
4. **Peak Power Output (3 Marks):**
   - $P_{peak} = F_{te} \times v_{\max} = 4616.08 \times 27.78 = 128,234.7\text{ W} = 128.23\text{ kW}$

---
