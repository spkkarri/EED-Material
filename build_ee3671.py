import os

base_dir = r'C:\Users\sriph\Downloads\EED Material\Departmental_Electives'

def write_file(sub_folder, filename, content):
    folder_path = os.path.join(base_dir, sub_folder)
    os.makedirs(folder_path, exist_ok=True)
    full_path = os.path.join(folder_path, filename)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Successfully written: {full_path} ({len(content)} bytes)")

student_notes_content = r"""# EE3671: Industrial Instrumentation and Automation — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3671  
**Course Title:** Industrial Instrumentation and Automation  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Target Audience:** Undergraduate Electrical Engineering Students (B.Tech R24 Curriculum)  
**Prerequisites:** Measurements and Instrumentation (EE2011), Analog Electronics, Control Systems

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Analyze industrial sensor dynamics**, evaluating first-order ($\tau$) and second-order ($\zeta, \omega_n$) step responses, and selecting RTDs, thermocouples, strain gauges, and LVDTs for process variables.
2. **Design precision signal conditioning circuits**, including Instrumentation Amplifiers, Charge Amplifiers, Lock-in Amplifiers, and sizing control valves ($C_v$).
3. **Appraise industrial data transmission methods**, comparing 4-20 mA current loops, RS-485, HART, PROFIBUS, Foundation Fieldbus, and Virtual Instrumentation (LabVIEW).
4. **Develop PLC Ladder Logic programs (IEC 61131-3)** incorporating timers (TON, TOF), counters (CTU), latching, and optical I/O modules for industrial batch processes.
5. **Architect SCADA and Distributed Control Systems (DCS)**, evaluating RTU/MTU protocols (IEC 60870-5-101, DNP3) and controller redundancy topologies.

---

# Unit 1: Sensors and Transducers

## 1.1 Process Control Loop & Sensor Dynamics

```
                           +------------------------+
                           |   CONTROLLER (PLC/DCS) |
                           +-----------+------------+
                                       |
                   Control Signal (u)  |
                                       V
                           +------------------------+
                           | FINAL CONTROL ELEMENT  | (Control Valve)
                           +-----------+------------+
                                       |
                     Manipulated Var   |
                                       V
                           +------------------------+
                           |    PROCESS PLANT       |
                           +-----------+------------+
                                       |
                      Controlled Var   |
                                       V
                           +------------------------+
                           | SENSOR & TRANSMITTER   |
                           +------------------------+
```

### 1.1.1 Sensor Time Response Derivation

#### First-Order Sensor Dynamics
Modeled by differential equation:
$$\tau \frac{d y(t)}{d t} + y(t) = K \cdot x(t)$$

For a step change of magnitude $A$ in input $x(t)$:
$$y(t) = K \cdot A \left( 1 - e^{-t/\tau} \right)$$
where $\tau$ is the sensor time constant (time to reach $63.2\%$ of final steady-state value).

#### Second-Order Sensor Dynamics
$$\frac{1}{\omega_n^2} \frac{d^2 y(t)}{d t^2} + \frac{2 \zeta}{\omega_n} \frac{d y(t)}{d t} + y(t) = K \cdot x(t)$$

Step response for underdamped sensor ($\zeta < 1$):
$$y(t) = K A \left[ 1 - \frac{e^{-\zeta \omega_n t}}{\sqrt{1 - \zeta^2}} \sin\left(\omega_d t + \phi\right) \right], \quad \omega_d = \omega_n \sqrt{1 - \zeta^2}$$

---

## 1.2 Temperature Transducers: RTD & Thermocouple

### 1.2.1 Resistance Temperature Detector (RTD - Pt100)
Platinum RTD resistance variation with temperature $T$ ($^\circ\text{C}$):
$$R(T) = R_0 \left( 1 + \alpha T + \beta T^2 \right) \quad (\text{for } T \ge 0^\circ\text{C})$$
For standard Pt100: $R_0 = 100.0\text{ }\Omega$ at $0^\circ\text{C}$, $\alpha = 3.85 \times 10^{-3}\text{ }^\circ\text{C}^{-1}$.

### 1.2.2 Thermocouple & Cold Junction Compensation (CJC)
Thermoelectric voltage based on Seebeck effect:
$$V_{th} = S \cdot (T_{meas} - T_{ref})$$
where $S$ is the Seebeck coefficient ($\mu\text{V}/^\circ\text{C}$). Cold junction compensation (CJC) adds an equivalent voltage $V_{cjc} = S \cdot (T_{ref} - 0^\circ\text{C})$ to eliminate ambient temperature reference drift.

---

## 1.3 Solved Numerical Problem 1: Pt100 Signal Conditioning

**Problem Statement:**  
A Pt100 RTD ($R_0 = 100.0\text{ }\Omega, \alpha = 0.00385\text{ }^\circ\text{C}^{-1}$) is placed in a Wheatstone bridge excited by $V_s = 5.0\text{ V DC}$. The bridge has fixed resistors $R_1 = R_2 = R_3 = 100.0\text{ }\Omega$.  
1. Calculate the bridge unbalance output voltage $V_{out}$ when the temperature is $150^\circ\text{C}$.
2. Calculate the first-order sensor reading after $t = 4.0\text{ seconds}$ if the temperature suddenly jumps from $20^\circ\text{C}$ to $150^\circ\text{C}$ and the sensor time constant is $\tau = 2.0\text{ seconds}$.

### Solution:

#### Step 1: Calculate RTD Resistance at $150^\circ\text{C}$
$$R(150) = R_0 (1 + \alpha T) = 100.0 \times (1 + 0.00385 \times 150) = 100.0 \times (1 + 0.5775) = 157.75\text{ }\Omega$$

#### Step 2: Wheatstone Bridge Output Voltage
The bridge voltage across midpoints:
$$V_{out} = V_s \left( \frac{R_{RTD}}{R_3 + R_{RTD}} - \frac{R_1}{R_1 + R_2} \right)$$
$$V_{out} = 5.0 \left( \frac{157.75}{100.0 + 157.75} - \frac{100.0}{100.0 + 100.0} \right) = 5.0 \left( \frac{157.75}{257.75} - 0.5000 \right)$$
$$V_{out} = 5.0 \left( 0.61202 - 0.5000 \right) = 5.0 \times 0.11202 = 0.5601\text{ V} = 560.1\text{ mV}$$

#### Step 3: Transient Response at $t = 4.0\text{ s}$ ($\tau = 2.0\text{ s}$)
Using step response equation $T(t) = T_{init} + (T_{final} - T_{init})\left(1 - e^{-t/\tau}\right)$:
$$T(4.0) = 20 + (150 - 20) \left( 1 - e^{-4.0 / 2.0} \right) = 20 + 130 \left( 1 - e^{-2} \right)$$
$$T(4.0) = 20 + 130 \times (1 - 0.1353) = 20 + 130 \times 0.8647 = 20 + 112.41 = 132.41\text{ }^\circ\text{C}$$

---

# Unit 2: Signal Conditioning Circuits and Final Control

## 2.1 Instrumentation Amplifier Derivation

```
       V_in1 o------+---|\
                    |   | \ (A1)
                   [R1] |  +------+-----------------------+
                    |   | /       |                       |
                    +---|/       [R2]                    [R3]
                    |             |                       |
                   [Rg]           +----|\                 |
                    |             |    | \ (A3)           |
                    +---|/        |    |  +---|R3|---o V_out
                    |   | \ (A2) [R2]  | /
                   [R1] |  +------+---|/
                    |   | /
       V_in2 o------+---|/
```

### 2.1.1 Voltage Gain Formula
The overall closed-loop differential gain $A_v$ of the 3-OpAmp Instrumentation Amplifier is:
$$A_v = \frac{V_{out}}{V_{in2} - V_{in1}} = \left( 1 + \frac{2 R_1}{R_g} \right) \cdot \frac{R_3}{R_2}$$

---

## 2.2 Control Valve Sizing ($C_v$)
The valve flow coefficient $C_v$ defines the flow of $60^\circ\text{F}$ water in US gallons per minute (GPM) through a fully open valve at $1\text{ psi}$ pressure drop:
$$C_v = Q \cdot \sqrt{\frac{SG}{\Delta P}}$$
where $Q$ is volumetric flow rate (GPM), $SG$ is fluid specific gravity, and $\Delta P = P_1 - P_2$ is pressure drop across the valve (psi).

---

# Unit 3: Data Transmission, Networks & Virtual Instrumentation

## 3.1 4-20 mA Current Loop Protocol
Analog process transmitters convert sensor signals into a standardized $4-20\text{ mA}$ current loop.

```
       Transmitter (4-20mA Source) --------[ Loop Wire ]-------> Receiver Load (250 Ohm)
             ^                                                          |
             |                                                          V
       [24V DC Power Supply] <------------------------------------------+
```

- **Live Zero Principle:** $4\text{ mA}$ corresponds to $0\%$ process variable (allows distinguishing $0\%$ signal from a broken wire ($0\text{ mA}$ fault)).
- **Voltage Drop at Controller:** Passing $4-20\text{ mA}$ through a $250\text{ }\Omega$ precision resistor generates a standard $1-5\text{ V DC}$ ADC input.

---

# Unit 4: Programmable Logic Controllers (PLC)

## 4.1 PLC Scan Cycle & Hardware Architecture
The PLC CPU continuously executes a deterministic 4-stage scan cycle:

```
+-----------------------------------------------------------------------------------+
|                              PLC EXECUTIVE SCAN CYCLE                             |
+-----------------------------------------------------------------------------------+
| 1. Read Inputs      --> Copy physical input terminal states into Input Image Table |
| 2. Execute Program  --> Solve Ladder Logic rungs sequentially (top-to-bottom)    |
| 3. Write Outputs    --> Transfer Output Image Table values to physical relays/FETs |
| 4. Housekeeping     --> Perform internal diagnostics, communications & watchdogs |
+-----------------------------------------------------------------------------------+
```

---

## 4.2 Solved Industrial Ladder Logic Design Problem

**Problem Statement:**  
Design a PLC Ladder Logic diagram for an industrial batch mixing tank:  
- **Inputs:** Start Pushbutton (`I:0/0`), Stop Pushbutton (`I:0/1`), Tank Level High Switch (`I:0/2`).  
- **Outputs:** Inlet Solenoid Valve (`O:0/0`), Agitator Mixer Motor (`O:0/1`).  
- **Logic Sequence:**  
  1. Pressing `Start` latches the system ON and opens `Inlet Valve`.  
  2. When liquid reaches `Level High`, `Inlet Valve` closes automatically, and `Agitator Motor` turns ON for 10 seconds (using On-Delay Timer `TON T4:0`).  
  3. After 10 seconds, `Agitator Motor` turns OFF. Pressing `Stop` at any time halts operation immediately.

### Solution:

#### Rung 1: System Run Latch & Inlet Valve Control
```
  I:0/0 (START)    I:0/1 (STOP)    I:0/2 (LEVEL HI)       O:0/0 (INLET VALVE)
---| |--------------| / |--------------| / |------------------( OUT )---
   |                                          |
   | O:0/0 (INLET)                            |
   +---| |------------------------------------+
```

#### Rung 2: Agitator Timer (TON T4:0) Trigger
When level reaches High (`I:0/2`), start On-Delay Timer `T4:0` with Preset = 10 seconds:
```
  I:0/2 (LEVEL HI)   I:0/1 (STOP)                         TON TIMER T4:0
---| |-------------------| / |----------------------------( TON )-------
                                                          Timer: T4:0
                                                          Time Base: 1.0s
                                                          Preset: 10
```

#### Rung 3: Agitator Mixer Motor Output Control
`Agitator Motor` (`O:0/1`) runs while Level is High (`I:0/2`) AND Timer `T4:0` has NOT finished (`T4:0/DN` bit is false):
```
  I:0/2 (LEVEL HI)   T4:0/DN (DONE)                       O:0/1 (MOTOR)
---| |-------------------| / |----------------------------( OUT )-------
```

---

# Unit 5: SCADA and Distributed Control Systems (DCS)

## 5.1 Architecture & Comparison Matrix

```
+-----------------------------------------------------------------------------------+
|                        INDUSTRIAL AUTOMATION ARCHITECTURES                        |
+-------------------+--------------------+--------------------+---------------------+
| Metric            | PLC                | SCADA              | DCS                 |
+-------------------+--------------------+--------------------+---------------------+
| Primary Focus     | Fast Discrete/Logic| Wide-Area Remote   | Continuous Process  |
|                   | Control (< 10 ms)  | Monitoring & Data  | Control & Loop PID  |
| Architecture      | Centralized/Local  | Geographically     | Distributed Field   |
|                   | I/O Chassis        | Distributed RTUs   | Controller Nodes    |
| Redundancy        | Optional dual CPU  | Telemetry networks | Fully Redundant     |
| Protocols         | Modbus, EtherNet/IP| DNP3, IEC 60870-5  | PROFIBUS, Fieldbus  |
+-------------------+--------------------+--------------------+---------------------+
```

---
"""

teacher_guide_content = r"""# EE3671: Industrial Instrumentation and Automation — Comprehensive Teacher's Guide & Syllabus Plan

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
"""

write_file('EE3671_Industrial_Instrumentation_and_Automation', 'EE3671_Student_Notes.md', student_notes_content)
write_file('EE3671_Industrial_Instrumentation_and_Automation', 'EE3671_Teacher_Guide.md', teacher_guide_content)
print("EE3671 complete.")
