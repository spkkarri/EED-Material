# EE3611: Wind and Solar Electrical Systems — Comprehensive Instructor's & Teacher's Guide

---

## Course Governance & Pedagogical Architecture
**Course Code:** EE3611  
**Course Title:** Wind and Solar Electrical Systems  
**Structure:** 30 Lectures (50 minutes each) + Power Electronics & Drives Lab  
**Primary Course Target:** Equip students with advanced power electronics, electrical machine vector control, grid synchronization (PLL), filter design (LCL), and microgrid integration skills for utility-scale solar PV and wind generation assets.

---

# Section 1: 30-Lecture Breakdown & Pedagogical Execution Plan

### Module 1: Advanced Solar PV Systems & Power Converters (Lectures 1–8)
- **Lecture 1:** Grid-Tied Solar PV System Architectures (Central, String, Multi-String, Microinverters).
- **Lecture 2:** High-Efficiency DC-DC Converter Topologies (Boost, Interleaved Boost, SEPIC, Cuk).
- **Lecture 3:** Advanced MPPT Algorithms (Adaptive P&O, Fuzzy Logic, Particle Swarm Optimization).
- **Lecture 4:** Single-Phase & Three-Phase Voltage Source Inverters (VSI) for PV Interconnection.
- **Lecture 5:** Space Vector PWM (SVPWM) Modulation Strategy for PV Inverters.
- **Lecture 6:** First-Principles Design of LCL Filters & Harmonic Attenuation Equations.
- **Lecture 7:** Passive Damping (Series/Parallel Resistance) vs Active Damping in LCL Filters.
- **Lecture 8:** Solar PV Mismatch Losses, Partial Shading Mitigation & Reconfiguration Topologies.

### Module 2: Advanced Wind Electrical Generator Topologies (Lectures 9–16)
- **Lecture 9:** Overview of Wind Turbine Generator Topologies (Type 1 to Type 4 WECS).
- **Lecture 10:** Type 1 & 2 WECS: Fixed Speed SCIG & Dynamic Rotor Resistance Control.
- **Lecture 11:** Type 3 WECS: DFIG Construction, Slip Power Recovery & Power Flow.
- **Lecture 12:** Stator Flux Orientation & $d-q$ Synchronous Reference Frame Transformation.
- **Lecture 13:** Complete First-Principles Derivation of Decoupled $P_s$ and $Q_s$ Control in DFIG.
- **Lecture 14:** Rotor-Side Converter (RSC) and Grid-Side Converter (GSC) Control Loops.
- **Lecture 15:** Type 4 WECS: PMSG & Full-Scale Back-to-Back Converter Systems.
- **Lecture 16:** Maximum Power Extraction in Wind Turbines (TSR Control & Optimal Torque Control).

### Module 3: Microgrids, Hybrid Systems & Grid Integration (Lectures 17–23)
- **Lecture 17:** Microgrid Architectures (AC, DC, Hybrid AC/DC Networks).
- **Lecture 18:** Hybrid Solar-Wind-Battery Storage System Sizing & Energy Management Systems (EMS).
- **Lecture 19:** Inter-Converter Control & Power Flow Management in Microgrids.
- **Lecture 20:** Islanding Detection I: Passive Over/Under Voltage/Frequency & ROCOF ($df/dt$).
- **Lecture 21:** Islanding Detection II: Active Frequency Drift (AFD) & Sandia Frequency Shift (SFS).
- **Lecture 22:** Low Voltage Ride-Through (LVRT) / Fault Ride-Through (FRT) Grid Code Requirements.
- **Lecture 23:** Reactive Power Compensation via Inverters, STATCOMs, and Dynamic Voltage Restorers.

### Module 4: Power Quality, Synchronization & Standards (Lectures 24–30)
- **Lecture 24:** IEEE 519 & IEC 61000 Standards for Harmonic Limits in Renewable Grids.
- **Lecture 25:** Phase-Locked Loop (PLL) Architecture: Synchronous Reference Frame PLL (SRF-PLL).
- **Lecture 26:** Advanced Grid Synchronization: Second-Order Generalized Integrator (SOGI-PLL) for Unbalanced Grids.
- **Lecture 27:** Power Quality Disturbances (Sags, Swells, Harmonics, Flicker) from Wind/Solar Plants.
- **Lecture 28:** Active Power Filtering (APF) & Shunt/Series Hybrid Filtering.
- **Lecture 29:** Case Study 1: Design & Simulation of a 1 MW Grid-Connected PV Plant with LCL Filter.
- **Lecture 30:** Case Study 2: 2 MW DFIG Wind Farm Dynamic Response under Grid Faults.

---

# Section 2: Synthesis of Standard Reference Textbooks

1. **Mukund R. Patel**, *Wind and Solar Power Systems*, CRC Press.
   - *Key takeaway:* System-level design, hybrid sizing, and converter selection criteria.
2. **Bin Wu, Yongqiang Lang, Navid Zargari, Samir Kouro**, *Power Conversion and Control of Wind Energy Systems*, Wiley-IEEE Press.
   - *Key takeaway:* Exhaustive DFIG/PMSG vector control mathematical derivations, space vector modulation, and converter topologies.
3. **Remus Teodorescu, Marco Liserre, Pedro Rodríguez**, *Grid Converters for Photovoltaic and Wind Power Systems*, Wiley.
   - *Key takeaway:* Gold standard for LCL filter design, SRF-PLL, SOGI-PLL, and grid code compliance.
4. **Ned Mohan, Tore M. Undeland, William P. Robbins**, *Power Electronics: Converters, Applications, and Design*, Wiley.
   - *Key takeaway:* Inverter harmonics, PWM dynamics, and switching loss analysis.

---

# Section 3: Diagnostic Misconception Matrix

| Misconception | Root Cause | Pedagogical Correction Strategy |
| :--- | :--- | :--- |
| **1. "An LCL filter is just an LC filter with an extra inductor added for safety."** | Misunderstanding filter order. | Show transfer function: LCL is a 3rd-order filter ($-60\text{ dB/decade}$ roll-off), offering far superior high-frequency switching harmonic attenuation than a 2nd-order LC filter for smaller total inductance. |
| **2. "DFIG stator flux orientation means stator flux is zero."** | Confusing reference frame alignment with physical magnitude. | Clarify that frame alignment rotates the coordinate system so that $d$-axis aligns with $\boldsymbol{\lambda}_s$. Thus $\lambda_{sd} = |\boldsymbol{\lambda}_s|$ and $\lambda_{sq} = 0$, not zero total flux. |
| **3. "Islanding is desirable because it keeps local loads powered."** | Overlooking safety and out-of-phase reclosing risks. | Explain that uncontrolled islanding poses lethal shock hazards to utility line workers and causes massive transient torques/currents if utility recloses out-of-phase. |
| **4. "SRF-PLL works perfectly during severe grid voltage unbalance."** | Assuming fundamental positive sequence dominance. | Show that grid unbalance creates negative sequence components ($100\text{ Hz}$ ripples in $d-q$ frame), causing SRF-PLL phase error. SOGI-PLL or dual-SRF-PLL is required to filter negative sequence. |

---

# Section 4: Comprehensive Question Bank & Marking Rubrics

### Question 1 (10 Marks) — LCL Filter & Resonant Frequency Derivation
Given a grid-tied inverter connected via LCL filter ($L_1, C, L_2$).
(a) Derive the undamped open-loop transfer function $H(s) = \frac{I_g(s)}{V_{inv}(s)}$ assuming grid voltage $V_g = 0$ (AC short). (6 Marks)  
(b) Derive the expression for resonant frequency $f_{res} = \frac{1}{2\pi} \sqrt{\frac{L_1 + L_2}{L_1 L_2 C}}$. (4 Marks)

**Marking Rubric:**
- (a) Writing mesh/node equations for filter elements $L_1, C, L_2$ (2 Marks); Substituting node voltage $V_c(s) = I_g(s) s L_2$ (2 Marks); Algebraic reduction to $H(s) = \frac{1}{s(L_1+L_2)(1 + s^2 \frac{L_1 L_2 C}{L_1 + L_2})}$ (2 Marks).
- (b) Equating denominator term $(1 + s^2 \frac{L_1 L_2 C}{L_1 + L_2}) = 0$ (2 Marks); Solving $s = j\omega_{res}$ yielding $\omega_{res} = \sqrt{\frac{L_1 + L_2}{L_1 L_2 C}}$ and converting to $f_{res}$ in Hz (2 Marks).

---
