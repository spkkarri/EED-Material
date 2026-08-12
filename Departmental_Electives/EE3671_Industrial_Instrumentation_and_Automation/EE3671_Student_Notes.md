# EE3671: Industrial Instrumentation and Automation — Comprehensive Student Lecture Notes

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
