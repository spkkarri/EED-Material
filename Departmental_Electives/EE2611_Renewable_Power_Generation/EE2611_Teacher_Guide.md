# EE2611: Renewable Power Generation — Comprehensive Instructor's & Teacher's Guide

---

## Course Governance & Pedagogical Architecture
**Course Code:** EE2611  
**Course Title:** Renewable Power Generation  
**Structure:** 30 Lectures (50 minutes each) + Tutorial Hours  
**Primary Course Target:** Equip students with first-principles physics and power engineering tools to model, analyze, and integrate Solar PV, Wind, Small Hydro, Biomass, and Energy Storage Systems into modern grids.

---

# Section 1: 30-Lecture Breakdown & Pedagogical Execution Plan

### Module 1: Solar Photovoltaic Systems (Lectures 1–8)
- **Lecture 1:** Global Energy Scenario & Solar Radiation Geometry (Air Mass, Zenith Angle, Solar Constant).
- **Lecture 2:** Semiconductor Physics of Photovoltaic Conversion & Electron-Hole Pair Generation.
- **Lecture 3:** Single-Diode Equivalent Circuit & First-Principles Derivation of I-V Equation.
- **Lecture 4:** Open-Circuit Voltage ($V_{oc}$), Short-Circuit Current ($I_{sc}$), and Temperature Effects.
- **Lecture 5:** Fill Factor (FF) & Module Efficiency Maximum Bounds.
- **Lecture 6:** Maximum Power Point Tracking (MPPT) I: Perturb & Observe (P&O) Mechanics.
- **Lecture 7:** Maximum Power Point Tracking (MPPT) II: Incremental Conductance (IncCond) Derivation.
- **Lecture 8:** Solar PV Array Configurations (Series-Parallel, Mismatch Losses, Bypass Diodes).

### Module 2: Wind Energy Conversion Systems (Lectures 9–16)
- **Lecture 9:** Wind Resource Characteristics (Weibull & Rayleigh Probability Distribution Functions).
- **Lecture 10:** Kinetic Energy of Wind & Rotor Swept Area Power Density.
- **Lecture 11:** Complete First-Principles Derivation of Betz Limit ($C_{p,max} = 16/27$).
- **Lecture 12:** Tip Speed Ratio ($\lambda$), Blade Aerodynamics & Pitch Control.
- **Lecture 13:** Fixed-Speed Wind Turbines (Squirrel Cage Induction Generator - SCIG).
- **Lecture 14:** Doubly-Fed Induction Generator (DFIG) Architecture & Power Flow.
- **Lecture 15:** Permanent Magnet Synchronous Generator (PMSG) & Full-Scale Converter Topology.
- **Lecture 16:** Wind Farm Micro-siting & Wake Effect Aerodynamics.

### Module 3: Small Hydro, Biomass & Emerging Renewables (Lectures 17–23)
- **Lecture 17:** Small Hydro Power Physics (Head, Discharge, Power Equation, Hydrology Curves).
- **Lecture 18:** Hydraulic Turbines (Pelton Wheel, Francis, Kaplan Selection Criteria).
- **Lecture 19:** Biomass Energy Conversion (Direct Combustion, Thermochemical Gasification, Syngas).
- **Lecture 20:** Biogas Production Thermodynamics & Anaerobic Digestion Kinetics.
- **Lecture 21:** Geothermal Energy Extraction Principles & Binary Cycle Plants.
- **Lecture 22:** Ocean Energy: Wave Energy Converters & Tidal Barrage Dynamics.
- **Lecture 23:** Fuel Cells (PEMFC, SOFC) Electrochemistry & Hydrogen Economy.

### Module 4: Grid Integration, Storage & Microgrids (Lectures 24–30)
- **Lecture 24:** Battery Energy Storage Systems (BESS: Li-Ion Chemistry, SOC Estimation, C-Rate).
- **Lecture 25:** Power Electronics Interfaces for Renewable Grid Interconnection.
- **Lecture 26:** Microgrid Architectures (AC, DC, Hybrid AC/DC Microgrids).
- **Lecture 27:** Decentralized Control: Active ($f-P$) and Reactive ($V-Q$) Droop Control Derivations.
- **Lecture 28:** Grid Code Compliance (IEEE 1547, Fault Ride-Through - FRT/LVRT).
- **Lecture 29:** Power Quality & Harmonic Mitigation in High-Penetration Renewable Grids.
- **Lecture 30:** Technoeconomic Sizing & Levelized Cost of Energy (LCOE) Analysis.

---

# Section 2: Synthesis of Standard Reference Textbooks

1. **Godfrey Boyle**, *Renewable Energy: Power for a Sustainable Future*, Oxford University Press.
   - *Key takeaway:* Qualitative and physical breadth across solar, wind, biomass, and hydro conversion.
2. **C.S. Solanki**, *Solar Photovoltaics: Fundamentals, Technologies and Applications*, PHI Learning.
   - *Key takeaway:* Semiconductor physics, I-V/P-V mathematical derivations, and solar cell manufacturing.
3. **Mukund R. Patel**, *Wind and Solar Power Systems: Design, Analysis, and Operation*, CRC Press.
   - *Key takeaway:* Electrical machine topologies (DFIG/PMSG), wind aerodynamics, and power system integration.
4. **Gilbert M. Masters**, *Renewable and Efficient Electric Power Systems*, Wiley-IEEE Press.
   - *Key takeaway:* Engineering numerical rigor, grid impact, and utility-scale economics.

---

# Section 3: Diagnostic Misconception Matrix

| Misconception | Root Cause | Pedagogical Correction Strategy |
| :--- | :--- | :--- |
| **1. "A wind turbine can extract 100% of wind energy if designed perfectly."** | Violating fluid continuity downstream. | Re-derive Betz limit showing that if $v_2 = 0$, mass flow rate through rotor drops to zero ($\dot{m} = 0$), halting extraction. |
| **2. "Solar PV output voltage increases linearly with solar irradiance."** | Confusing irradiance effect on current vs voltage. | Show diode equation: $I_{ph} \propto G$ (linear), while $V_{oc} \propto \ln(I_{ph})$ (logarithmic saturation). |
| **3. "DFIG wind turbines require full-scale converter rating."** | Confusing stator vs rotor power paths. | Demonstrate that DFIG rotor converter handles only slip power ($\approx 25-30\%$ of total rating), lowering converter costs. |
| **4. "Droop control requires fast communication between inverters."** | Misunderstanding decentralized control principles. | Prove that droop control uses local frequency $f$ and voltage $V$ measurements, requiring zero inter-inverter communication cables. |

---

# Section 4: Comprehensive Question Bank & Marking Rubrics

### Question 1 (10 Marks) — Betz Limit First-Principles Derivation
Derive the theoretical maximum efficiency (Betz Limit $C_{p,max} = 16/27$) for a wind turbine rotor from first principles of momentum and kinetic energy balance.

**Marking Rubric:**
- Applying Mass Conservation and Momentum Theorem for Thrust $F = \rho A v(v_1 - v_2)$ (2.5 Marks).
- Applying Bernoulli's Equation to establish $v = \frac{v_1 + v_2}{2}$ (2.5 Marks).
- Expressing mechanical power $P_{mech} = \frac{1}{4}\rho A(v_1^2 - v_2^2)(v_1 + v_2)$ and setting up $C_p(b) = \frac{1}{2}(1-b^2)(1+b)$ (2.5 Marks).
- Differentiating $C_p$ w.r.t $b$, finding $b = 1/3$, and evaluating $C_{p,max} = 16/27 \approx 59.26\%$ (2.5 Marks).

---
