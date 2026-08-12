# EE3671: Industrial Instrumentation and Automation — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3671  
**Course Title:** Industrial Instrumentation and Automation  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Industrial Process Control Loops | Loop elements, Sensor, Controller, Final Element | Error $e(t) = r(t) - c(t)$ | Curtis Johnson Ch 1 |
| **L02** | Sensor Time Response Dynamics (First Order) | Thermal sensor step response derivation | $y(t) = K A (1 - e^{-t/\tau})$ | Doeblin Ch 2, Johnson Ch 2 |
| **L03** | Sensor Time Response Dynamics (Second Order) | Underdamped vs Overdamped response | $\omega_d = \omega_n \sqrt{1-\zeta^2}$, Peak overshoot | Doeblin Ch 2 |
| **L04** | Temperature Sensors: RTD Pt100 Physics & Circuits | 2-wire, 3-wire, 4-wire RTD bridge connections | $R(T) = R_0 (1 + \alpha T)$ | D.V.S. Murty Ch 4 |
| **L05** | Thermocouples & Cold Junction Compensation (CJC) | Seebeck effect, Thermopile, CJC IC sensors | $V_{th} = S (T_{meas} - T_{ref})$ | Doeblin Ch 4 |
| **L06** | Strain Gauges & Load Cell Instrumentation | Gauge Factor $GF$, Quarter/Half/Full bridge | $GF = \frac{\Delta R/R}{\epsilon} = 1 + 2\nu$ | Murty Ch 3 |
| **L07** | LVDT & Piezoelectric Transducers | LVDT phase sensitive demodulation, Piezo charge | $q = d \cdot F, V_{out} = q / C_p$ | Murty Ch 3 |
| **L08** | Differential & Instrumentation Amplifiers | 3-OpAmp Instrumentation Amplifier derivation | $A_v = \left(1 + \frac{2 R_1}{R_g}\right)\frac{R_3}{R_2}$ | Curtis Johnson Ch 3 |
| **L09** | Specialized Signal Conditioning: Log & Charge Amps | Logarithmic OpAmps, Charge amplifiers for Piezo | $V_o = -V_T \ln(V_{in}/R I_s), V_o = -q/C_f$ | Johnson Ch 3 |
| **L10** | Carrier & Lock-In Amplifiers, PSD | Phase Sensitive Detection, Noise rejection | Phase lock extraction | Doeblin Ch 9 |
| **L11** | Final Control Operations: I/P Converters & Actuators | Flapper-nozzle 4-20mA to 3-15 psi conversion | Force balance mechanism | Johnson Ch 7 |
| **L12** | Control Valve Sizing ($C_v$) & Characteristics | Linear, Equal percentage, Quick opening valves | $C_v = Q \sqrt{\frac{SG}{\Delta P}}$ | Johnson Ch 7 |
| **L13** | Industrial Analog Data Transmission: 4-20 mA Loop | Live zero principle, 2-wire vs 4-wire loops | $V_{\text{drop}} = I_{\text{loop}} \cdot R_{\text{load}}$ | Johnson Ch 3 |
| **L14** | Digital Data Transmission & RS-485 Standards | Balanced differential signal lines, Noise immunity | Differential voltage $V_A - V_B$ | Bolton Ch 8 |
| **L15** | Industrial Fieldbus Networks: HART Protocol | Frequency Shift Keying (FSK) Bell 202 over 4-20mA | 1200 Hz ("1") / 2200 Hz ("0") | Boyer Ch 5 |
| **L16** | Process Control Protocols: PROFIBUS & Foundation Fieldbus| Token ring, Master-Slave architecture | H1 (31.25 kbps) vs DP (12 Mbps) | Boyer Ch 5 |
| **L17** | Virtual Instrumentation: LabVIEW Architecture | Front Panel, Block Diagram, Dataflow execution | Graphical programming | Jovitha Jerome Ch 1-2 |
| **L18** | LabVIEW Structures: Loops, Shift Registers & SubVIs | While loops, For loops, Shift register memory | Graphical data stream | Jovitha Jerome Ch 3 |
| **L19** | PLC Hardware Architecture & Modules | CPU, Memory, Optical Isolation, Sink/Source I/O | 24V DC / 230V AC interfacing | William Bolton Ch 1-2 |
| **L20** | PLC Scan Cycle & Image Tables | Input Scan, Logic Execution, Output Update cycle | Execution time $< 10\text{ ms}$ | Bolton Ch 3 |
| **L21** | Ladder Logic Fundamentals (IEC 61131-3) | Rungs, NO/NC contacts, Coils, Logic gates | AND, OR, NOT realization | Bolton Ch 4 |
| **L22** | Ladder Latching (Seal-In) & Interlocking Circuits | Motor Start/Stop latching logic | Electrical interlocking | Bolton Ch 4 |
| **L23** | PLC Timers: ON-Delay (TON) & OFF-Delay (TOF) | Timer Preset, Accumulator, Done (.DN) bits | Timing diagrams | Bolton Ch 5 |
| **L24** | PLC Counters: Up (CTU) & Down (CTD) Counters | Counter Preset, Accumulator, Done (.DN) bits | Industrial counting applications | Bolton Ch 6 |
| **L25** | Industrial Automation Programming Exercise | Batch mixing process complete ladder realization | Multi-rung sequence control | Bolton Ch 7 |
| **L26** | SCADA System Architecture & Functions | MTU, RTU, HMI, Master station database | Telemetry monitoring | Stuart Boyer Ch 1-2 |
| **L27** | SCADA Communication Protocols: DNP3 & IEC 60870-5 | Time-stamped event reporting, Unsolicited response| Substation automation | Boyer Ch 4 |
| **L28** | Distributed Control Systems (DCS) Architecture | Field Control Units (FCU), Redundant control networks| Continuous process control | Lucas Ch 2 |
| **L29** | Functional Comparison: PLC vs SCADA vs DCS | Selecting architecture based on process type | System selection matrix | Synthesis |
| **L30** | Course Synthesis & Industrial Industry 4.0 Trends | IoT sensors, Cloud SCADA, Cyber-security | Comprehensive Synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

### 1. Curtis D. Johnson — *Process Control Instrumentation Technology* (PHI)
- **Best Used For:** Units 1 & 2 (Process control loops, sensor dynamics, instrumentation amplifiers, control valve sizing).

### 2. William Bolton — *Programmable Logic Controllers* (Elsevier)
- **Best Used For:** Unit 4 (PLC hardware, scan cycle, ladder logic, timers, counters).

### 3. Stuart A. Boyer — *SCADA: Supervisory Control and Data Acquisition* (ISA)
- **Best Used For:** Unit 5 (SCADA MTU/RTU architectures, HMI, telemetry protocols DNP3/IEC 60870-5).

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: 4-20 mA Live Zero vs 0-20 mA
- **Student Error:** Students ask why $4\text{ mA}$ is used for $0\%$ input instead of $0\text{ mA}$.
- **Pedagogical Strategy:** Explain the **Wire-Break Diagnostic**: If a cable snaps, current drops to $0\text{ mA}$, allowing the controller to trigger a "Wire-Break Alarm". If $0\text{ mA}$ meant $0\%$, a broken wire would be mistaken for a valid $0\%$ process reading!

---

# Part 4: Comprehensive Question Bank & Marking Rubrics

## Short Answer Questions (5 Marks Each)

### Q1: Draw the circuit diagram of a 3-OpAmp Instrumentation Amplifier and state its gain formula.
**Marking Rubric:**
- **Circuit Schematic (3 Marks):** Correctly draws input buffer stage ($A_1, A_2$) and differential stage ($A_3$) with resistors $R_1, R_g, R_2, R_3$.
- **Gain Formula (2 Marks):** States $A_v = \left(1 + \frac{2 R_1}{R_g}\right)\frac{R_3}{R_2}$.

---

## Long Analytical & Numerical Questions (15 Marks Each)

### Q2: Size a control valve ($C_v$) for a liquid flow rate of $150\text{ GPM}$ of water ($SG = 1.0$) with upstream pressure $P_1 = 60\text{ psi}$ and downstream pressure $P_2 = 44\text{ psi}$. If fluid is changed to alcohol ($SG = 0.8$), calculate new $C_v$. (15 Marks)

**Marking Rubric:**
1. **Pressure Drop Calculation (3 Marks):**
   - $\Delta P = P_1 - P_2 = 60 - 44 = 16\text{ psi}$.
2. **Water $C_v$ Calculation (5 Marks):**
   - $C_v = Q \sqrt{\frac{SG}{\Delta P}} = 150 \times \sqrt{\frac{1.0}{16}} = 150 \times \frac{1.0}{4} = 37.5\text{ GPM/psi}^{0.5}$.
3. **Alcohol $C_v$ Calculation (5 Marks):**
   - $C_{v, \text{alcohol}} = 150 \times \sqrt{\frac{0.8}{16}} = 150 \times \sqrt{0.05} = 150 \times 0.2236 = 33.54\text{ GPM/psi}^{0.5}$.
4. **Units & Physical Interpretation (2 Marks):**
   - Explains that lower specific gravity reduces required valve orifice size ($C_v$) for same flow.

---
