import os

base_path = r"C:\Users\sriph\Downloads\EED Material\Departmental_Electives\EE4621_Distribution_System_Planning_and_Automation"
os.makedirs(base_path, exist_ok=True)

student_notes_path = os.path.join(base_path, "EE4621_Student_Notes.md")
teacher_guide_path = os.path.join(base_path, "EE4621_Teacher_Guide.md")

student_notes_content = r"""# EE4621: Distribution System Planning and Automation — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE4621  
**Course Title:** Distribution System Planning and Automation  
**Target Audience:** Final Year Undergraduate Electrical Engineering Students (Departmental Elective IV)  
**Prerequisites:** EE1011 Basic Electrical Circuits, EE2031 Power System Generation & Transmission, EE2071 Power System Analysis  

---

# Module 1: Distribution System Planning & Load Forecasting

## 1.1 Fundamental Distribution Load Characteristics

Distribution planning requires accurate quantification of load patterns across consumer categories (residential, commercial, industrial).

### 1.1.1 Key Mathematical Load Metrics
1. **Demand Factor:**
   $$\text{Demand Factor} = \frac{\text{Maximum Demand}}{\text{Total Connected Load}}$$
2. **Diversity Factor ($DF$):**
   $$\text{Diversity Factor} = \frac{\sum_{i=1}^{n} \text{Individual Maximum Demand}_i}{\text{Coincident System Maximum Demand}} \ge 1.0$$
   *Physical Significance:* High diversity factor reduces the required peak kVA rating of transformers and feeders.
3. **Coincidence Factor ($CF$):**
   $$\text{Coincidence Factor} = \frac{1}{\text{Diversity Factor}} = \frac{\text{Coincident System Maximum Demand}}{\sum_{i=1}^{n} \text{Individual Maximum Demand}_i} \le 1.0$$
4. **Load Factor ($LF$):**
   $$\text{Load Factor} = \frac{\text{Average Demand over Time } T}{\text{Maximum Demand in Time } T} = \frac{\text{Total Energy Consumed (kWh)}}{\text{Maximum Demand (kW)} \times T \text{ (hours)}}$$
5. **Loss Factor ($F_{\text{loss}}$):** The ratio of actual energy copper losses over time $T$ to the copper losses that would occur if peak demand were sustained continuously throughout $T$:
   $$F_{\text{loss}} = \frac{\text{Average Power Loss}}{\text{Peak Power Loss}}$$

#### Empirical Relationship Between Load Factor ($F_{\text{load}}$) and Loss Factor ($F_{\text{loss}}$):
$$F_{\text{loss}} = a \cdot F_{\text{load}} + (1 - a) \cdot F_{\text{load}}^2$$
where $a$ is an empirical coefficient (typically $a \approx 0.3$ for municipal systems and $a \approx 0.2$ for industrial feeders).

---

## 1.2 Spatial Load Forecasting Techniques
Conventional load forecasting predicts aggregate system demand. Spatial load forecasting predicts *where* (in small geographic grid cells, e.g., $100\text{ m} \times 100\text{ m}$) load growth will occur to determine substation location and feeder routing.

### Key Spatial Forecasting Methodologies:
1. **Trend Extrapolation:** Applies polynomial or logistic curve fitting to historical small-area load growth.
2. **Land-Use Simulation Models:** Integrates municipal zoning maps, population migration vectors, and economic growth indicators to model spatial load density ($\text{MW/km}^2$).

---

## 1.3 Substation Siting and Sizing Optimization
The objective is to minimize total capital cost (substations + feeder lines) and operational $I^2 R$ copper losses while maintaining bus voltage within limits ($0.95 \le V_i \le 1.05\text{ pu}$).

```
Voronoi Service Boundary Allocation:
   ┌───────────────────────┬───────────────────────┐
   │                       │                       │
   │    Substation A       │    Substation B       │
   │         (SA)          │         (SB)          │
   │           ●           │           ●           │
   │                       │                       │
   ├───────────────────────┼───────────────────────┤
   │                       │                       │
   │                       │    Substation C       │
   │                       │         (SC)          │
   │                       │           ●           │
   └───────────────────────┴───────────────────────┘
```

---

# Module 2: Radial Distribution System Analysis & Voltage Control

## 2.1 Backward/Forward Sweep (BFS) Load Flow Algorithm

Distribution networks are inherently radial or weakly meshed with high $R/X$ ratios ($R \approx X$ or $R > X$), rendering standard Newton-Raphson or Gauss-Seidel load flow algorithms divergent or computationally inefficient.

### 2.1.1 Iterative Algorithm Steps

```mermaid
flowchart TD
    Start[Initialize Bus Voltages Vi = 1.0 angle 0 pu] --> Step1[Calculate Equivalent Node Load Currents I_load,i]
    Step1 --> Step2[Backward Sweep: Sum Branch Currents I_branch from Leaves to Root Substation]
    Step2 --> Step3[Forward Sweep: Update Bus Voltages Vi from Root Substation to Leaves]
    Step3 --> Check{Convergence Check: max |V_i_new - V_i_old| < epsilon?}
    Check -- No --> Step1
    Check -- Yes --> Output[Compute Line Losses & Voltage Profile Output]
```

### Mathematical Derivations:

#### 1. Node Load Current Calculation (At Bus $i$, Iteration $k$):
$$I_{L,i}^{(k)} = \left( \frac{P_i + j Q_i}{V_i^{(k-1)}} \right)^*$$

#### 2. Backward Sweep (Branch Current Summation):
For a branch $m$ connecting parent node $i$ to child node $j$:
$$I_{\text{branch}, m}^{(k)} = I_{L,j}^{(k)} + \sum_{n \in \text{Children}(j)} I_{\text{branch}, n}^{(k)}$$

#### 3. Forward Sweep (Voltage Update):
Given line impedance $Z_m = R_m + j X_m$ of branch $m$ between node $i$ and node $j$:
$$V_j^{(k)} = V_i^{(k)} - I_{\text{branch}, m}^{(k)} \cdot Z_m$$

---

## 2.2 Optimal Capacitor Placement (OCP) — 2/3rd Analytical Allocation Rule

Installing shunt capacitor banks on radial feeders reduces inductive reactive current flow, decreases $I^2 R$ feeder losses, and elevates node voltage profiles.

### Analytical Derivation of the 2/3rd Rule for Uniformly Distributed Load Feeder:
Consider a feeder of length $L$ with uniform load density $q$ (kVAR/m).

```
Substation (x=0)                                        Feeder End (x=L)
 ───●─────────────────────────────────────────────────────────●───
    │◄────────── 2/3 L ──────────►│
                                  ▲ Capacitor Bank (2/3 Q_total)
```

- Total feeder reactive load: $Q_{\text{total}} = q \cdot L$.
- Uncompensated reactive power flow at distance $x$: $Q(x) = Q_{\text{total}} \left(1 - \frac{x}{L}\right)$.
- $I^2 R$ loss is proportional to $\int_0^L [Q(x)]^2 dx$.

Placing a capacitor bank of rating $Q_C$ at location $x_C$:
To maximize total loss reduction:
1. **Optimal Location:** Install capacitor at **$2/3$ of the feeder length** ($x_C = \frac{2}{3} L$).
2. **Optimal Rating:** Set capacitor capacity to **$2/3$ of total feeder reactive load** ($Q_C = \frac{2}{3} Q_{\text{total}}$).

This single 2/3rd placement achieves **89% of the maximum theoretical loss reduction** possible with continuous capacitor distribution.

---

# Module 3: Distribution Automation (DA) & Substation Automation

## 3.1 Distribution Automation (DA) Architecture

Distribution Automation integrates SCADA, field Intelligent Electronic Devices (IEDs), automated switches, and high-speed communication networks to monitor, control, and optimize distribution operations in real time.

```
       DA MASTER STATION (DMS / ADMS)
                   │  (WAN / Fiber / Cellular)
     ┌─────────────┴─────────────┐
     ▼                           ▼
SUBSTATION RTU / SAS     FEEDER IEDs & RECLOSERS
  ├─ IEC 61850 Station Bus ├─ Auto-Reclosers
  ├─ Protection Relays      ├─ Motorized Sectionalizers
  └─ Tap Changer Control    └─ Smart Fault Indicators (FCIs)
```

---

## 3.2 Fault Detection, Isolation, and Service Restoration (FLISR)

FLISR automatically detects feeder faults, isolates the faulted line segment, and restores power to un-faulted out-of-service sections within seconds.

### FLISR Execution Logic Workflow:

```mermaid
flowchart TD
    A[Fault Occurs on Feeder Section] --> B[Feeder Breaker / Recloser Trips]
    B --> C[Faulted Circuit Indicators FCIs Report Fault Path to DMS]
    C --> D[DMS Isolates Fault: Open Motorized Switches Upstream & Downstream of Fault]
    D --> E[Re-close Main Feeder Breaker: Restore Upstream Un-faulted Section]
    E --> F[Close Normally-Open Tie Switch: Restore Downstream Section from Adjacent Feeder]
    F --> G[Power Restored to Un-faulted Sections in < 1 minute]
```

---

## 3.3 SCADA Communication Standards
- **IEC 61850:** Standard for Substation Automation. Uses GOOSE (Generic Object Oriented Substation Events) over Ethernet for sub-millisecond trip signaling between IEDs.
- **DNP3 / IEC 60870-5-104:** Protocols for tele-control between Master Station and Remote Terminal Units (RTUs).

---

# Module 4: Smart Distribution Grids, DER Integration & Microgrids

## 4.1 Integration of Distributed Energy Resources (DERs)
Integration of rooftop Solar PV, Wind Energy, and Battery Energy Storage Systems (BESS) transforms passive radial distribution networks into active bi-directional power flow networks.

### Technical Challenges of High DER Penetration:
1. **Reverse Power Flow & Overvoltage:** Excess PV generation during noon peak causes voltage rise at feeder ends:
   $$\Delta V \approx \frac{P_{\text{DER}} R - Q_{\text{DER}} X}{V_0} > 0$$
2. **Protection Blinding:** Fault current supplied by DER reduces the fault current sensed by upstream substation relays, causing relay fail-to-trip.
3. **Sympathetic Tripping:** DER on a healthy adjacent feeder feeds fault current into a faulted feeder, tripping the healthy feeder's relay.

---

## 4.2 Microgrid Control & Droop Mechanics
Microgrids operate either grid-connected or islanded.

### $P-f$ and $Q-V$ Droop Control Formulas:
To share real and reactive power between parallel DER inverters without communication lines:

$$f - f_0 = -m_p (P - P_0)$$
$$V - V_0 = -n_q (Q - Q_0)$$
where $m_p, n_q$ are droop gains, $f_0, V_0$ are nominal frequency and voltage setpoints.

---

# Module 5: Comprehensive Solved Industrial Numericals

## Numerical 1: Backward/Forward Sweep Load Flow (3-Bus Radial System)
**Problem Statement:**  
A single-phase radial distribution feeder has a substation source bus (Bus 1, $V_1 = 1.0 \angle 0^\circ\text{ pu}$).
- Branch 1-2: Impedance $Z_{12} = 0.02 + j 0.04\text{ pu}$. Load at Bus 2: $S_2 = 0.1 + j 0.05\text{ pu}$.
- Branch 2-3: Impedance $Z_{23} = 0.03 + j 0.06\text{ pu}$. Load at Bus 3: $S_3 = 0.08 + j 0.04\text{ pu}$.

Perform **1 full iteration** of Backward/Forward Sweep to find bus voltages $V_2$ and $V_3$.

### Solution:

#### Step 0: Initialization ($k=0$)
$$V_1^{(0)} = 1.0 \angle 0^\circ\text{ pu}, \quad V_2^{(0)} = 1.0 \angle 0^\circ\text{ pu}, \quad V_3^{(0)} = 1.0 \angle 0^\circ\text{ pu}$$

#### Step 1: Calculate Node Load Currents
$$I_{L,2}^{(1)} = \left(\frac{S_2}{V_2^{(0)}}\right)^* = \left(\frac{0.1 + j 0.05}{1.0}\right)^* = 0.1 - j 0.05\text{ pu}$$

$$I_{L,3}^{(1)} = \left(\frac{S_3}{V_3^{(0)}}\right)^* = \left(\frac{0.08 + j 0.04}{1.0}\right)^* = 0.08 - j 0.04\text{ pu}$$

#### Step 2: Backward Sweep (Branch Currents)
- Branch 2-3 current (supplies Bus 3):
  $$I_{23}^{(1)} = I_{L,3}^{(1)} = 0.08 - j 0.04\text{ pu}$$
- Branch 1-2 current (supplies Bus 2 and Bus 3):
  $$I_{12}^{(1)} = I_{L,2}^{(1)} + I_{23}^{(1)} = (0.1 - j 0.05) + (0.08 - j 0.04) = 0.18 - j 0.09\text{ pu}$$

#### Step 3: Forward Sweep (Node Voltages Update)
- Voltage at Bus 2:
  $$V_2^{(1)} = V_1 - I_{12}^{(1)} \cdot Z_{12} = 1.0 - (0.18 - j 0.09)(0.02 + j 0.04)$$
  $$(0.18 - j 0.09)(0.02 + j 0.04) = [0.18(0.02) - (-0.09)(0.04)] + j [0.18(0.04) + (-0.09)(0.02)]$$
  $$= [0.0036 + 0.0036] + j [0.0072 - 0.0018] = 0.0072 + j 0.0054\text{ pu}$$

  $$V_2^{(1)} = 1.0 - (0.0072 + j 0.0054) = 0.9928 - j 0.0054\text{ pu} = 0.99281 \angle -0.311^\circ\text{ pu}$$

- Voltage at Bus 3:
  $$V_3^{(1)} = V_2^{(1)} - I_{23}^{(1)} \cdot Z_{23} = (0.9928 - j 0.0054) - (0.08 - j 0.04)(0.03 + j 0.06)$$
  $$(0.08 - j 0.04)(0.03 + j 0.06) = [0.08(0.03) - (-0.04)(0.06)] + j [0.08(0.06) + (-0.04)(0.03)]$$
  $$= [0.0024 + 0.0024] + j [0.0048 - 0.0012] = 0.0048 + j 0.0036\text{ pu}$$

  $$V_3^{(1)} = (0.9928 - j 0.0054) - (0.0048 + j 0.0036) = 0.9880 - j 0.0090\text{ pu} = 0.98804 \angle -0.522^\circ\text{ pu}$$

$\blacksquare$

---

## Numerical 2: Distribution Reliability Metrics (SAIFI & SAIDI)
**Problem Statement:**  
A distribution feeder serves 2,000 customers. In a calendar year, the following interruption events occurred:
- Event 1: Fault on Substation Breaker affecting 2,000 customers for 45 minutes.
- Event 2: Branch line fault affecting 400 customers for 90 minutes.
- Event 3: Transformer replacement affecting 100 customers for 120 minutes.

Calculate:
1. System Average Interruption Frequency Index (SAIFI).
2. System Average Interruption Duration Index (SAIDI).
3. Customer Average Interruption Duration Index (CAIDI).

### Solution:

#### Step 1: Total Number of Customers Served ($N_T$)
$$N_T = 2000$$

#### Step 2: Calculate SAIFI
$$\text{SAIFI} = \frac{\sum N_i}{N_T} = \frac{2000 + 400 + 100}{2000} = \frac{2500}{2000} = 1.25\text{ interruptions/customer-year}$$

#### Step 3: Calculate SAIDI
$$\sum (N_i \times r_i) = (2000 \times 45) + (400 \times 90) + (100 \times 120)$$
$$= 90,000 + 36,000 + 12,000 = 138,000\text{ customer-minutes}$$

$$\text{SAIDI} = \frac{\sum (N_i \times r_i)}{N_T} = \frac{138,000}{2000} = 69.0\text{ minutes/customer-year}$$

#### Step 4: Calculate CAIDI
$$\text{CAIDI} = \frac{\text{SAIDI}}{\text{SAIFI}} = \frac{69.0}{1.25} = 55.2\text{ minutes/interruption}$$

$\blacksquare$

---
"""

with open(student_notes_path, "w", encoding="utf-8") as f:
    f.write(student_notes_content)

print(f"Created {student_notes_path} ({len(student_notes_content)} bytes)")

# Teacher Guide Content
teacher_guide_content = r"""# EE4621: Distribution System Planning and Automation — Teacher's Pedagogical & Mastery Guide

---

## Course Metadata & Pedagogical Objectives
**Course Code:** EE4621  
**Title:** Distribution System Planning and Automation  
**Credits:** 3 (L-T-P: 3-0-0)  
**Target Audience:** Final Year B.Tech Electrical Engineering  

---

## 30-Lecture Detailed Delivery Plan

| Lecture # | Topic / Sub-Topic | Primary Learning Objective | Core Equations | Instructional Method |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Distribution Systems | Distinguish transmission vs distribution characteristics | Radial vs Mesh topologies | System Diagram Demos |
| **L02** | Load Characteristics & Metrics | Define Demand Factor, Diversity Factor, Load Factor | $DF = \frac{\sum \text{Max}_i}{\text{Coincident Max}}$ | Worked Board Numerical |
| **L03** | Loss Factor & Empirical Formulas | Formulate $F_{\text{loss}} = a F_{\text{load}} + (1-a) F_{\text{load}}^2$ | $F_{\text{loss}}$ equation | Graph Analysis |
| **L04** | Spatial Load Forecasting I | Master trend extrapolation & small-area land use | Land use density | GIS Grid Maps |
| **L05** | Spatial Load Forecasting II | Evaluate load growth projection models | Curve fitting | Case Study Data Review |
| **L06** | Substation Siting & Service Area | Allocate substation boundaries via Voronoi diagrams | Voronoi tessellation | Geometry Board Drawing |
| **L07** | Feeder Routing & Voltage Selection | Optimize feeder line routing & voltage levels | Voltage drop constraints | Feeder Map Planning |
| **L08** | Radial Network Graph Modeling | Represent radial distribution networks as directed graphs | Bus/Branch incidence | Graph Matrix Exercises |
| **L09** | BFS Load Flow — Theory | Understand why Newton-Raphson fails for radial feeders | High $R/X$ ratio divergence | Mathematical Proof |
| **L10** | BFS Algorithm — Backward Sweep | Sum branch currents from leaf nodes to root | $I_{\text{branch}} = \sum I_{\text{load}}$ | Flowchart Walkthrough |
| **L11** | BFS Algorithm — Forward Sweep | Propagate node voltages from root to leaf nodes | $V_j = V_i - I \cdot Z$ | Step-by-Step Board Work |
| **L12** | BFS Algorithm Implementation | Solve complete 3-bus radial load flow numerically | BFS iteration loop | Worked Numerical Problem |
| **L13** | Voltage Drop & Line Loss Formulas | Formulate $V_{\text{drop}} \approx I R \cos\phi + I X \sin\phi$ | Voltage drop approximation | Equation Derivation |
| **L14** | Optimal Capacitor Placement (OCP) | Formulate loss reduction objective function | $\min \int I^2 R dt$ | Loss Curve Derivation |
| **L15** | 2/3rd Analytical Capacitor Rule | Prove 2/3 location and 2/3 capacity rule | $x_C = 2/3 L, Q_C = 2/3 Q_{\text{total}}$ | Full Mathematical Proof |
| **L16** | Voltage Regulators & LDC | Model tap changing transformers & Line Drop Compensator | LDC voltage setpoint | Schematic Analysis |
| **L17** | Distribution Automation Architecture | Analyze Master station, SAS, RTU, and IED structures | DA system topology | Hardware Architecture Diagram |
| **L18** | Feeder Automation & Reclosers | Formulate Recloser-Sectionalizer-Fuse coordination | Time-Current Curves (TCC) | TCC Overlay Curve Plot |
| **L19** | FLISR Workflow & Isolation | Execute automatic fault isolation and service restoration | FLISR logic sequence | Interactive Flowchart Demo |
| **L20** | SCADA & Substation Automation | Analyze IEC 61850, GOOSE messaging, DNP3 | Station bus vs Process bus | IEC 61850 Data Models |
| **L21** | DER Integration Challenges | Evaluate overvoltage and reverse power flow | $\Delta V \approx \frac{P R - Q X}{V_0}$ | DER Feeder Simulations |
| **L22** | Protection Blinding & Sympathetic Trips | Formulate DER fault current contribution effects | Relay desensitization | Short Circuit Diagrams |
| **L23** | Advanced Metering Infrastructure (AMI) | Analyze smart meters, MDMS, DR, and ToU tariffs | Meter data telemetry | System Flow Diagram |
| **L24** | Microgrid Operation Modes | Compare Grid-Connected vs Islanded microgrid dynamics | Transition mechanics | Control System Block Diagrams |
| **L25** | Microgrid Droop Control | Derive $P-f$ and $Q-V$ droop control equations | $f - f_0 = -m_p (P - P_0)$ | Inverter Control Schematics |
| **L26** | Reliability Metrics — SAIFI & SAIDI | Formulate SAIFI, SAIDI, CAIDI, and ASAI formulas | System index equations | Index Calculation Exercises |
| **L27** | Reliability Evaluation Methods | Evaluate Markov models & fault tree reliability analysis | Availability $A = \frac{MTBF}{MTBF+MTTR}$ | Reliability Block Diagrams |
| **L28** | Industrial Case Study — Smart Grid | Evaluate automated distribution feeder in utility grid | FLISR deployment data | Utility Field Report Review |
| **L29** | Industrial Case Study — Microgrid | Analyze campus solar-plus-storage microgrid operation | Islanding resilience | Field Data Analysis |
| **L30** | Course Synthesis & Review | Comprehensive exam preparation & review | Whole course scope | Problem Solving Workshop |

---

## Misconception Diagnosis & Remediation Matrix

| Misconception | Root Cause | Remediation Strategy |
| :--- | :--- | :--- |
| **1. Applying Newton-Raphson to Radial Feeders** | Assuming standard transmission load flow tools apply universally. | Prove on board that high $R/X$ ratios cause Jacobian ill-conditioning in NR. Show why Backward/Forward Sweep guarantees robust convergence. |
| **2. Believing DERs Always Improve Voltage Profiles** | Assuming distributed generation always boosts end-of-line voltage safely. | Show reverse power flow equation: Heavy solar generation at light load pushes feeder voltage above upper grid limits ($V > 1.05\text{ pu}$). |

---

## Question Bank & Complete Step-by-Step Marking Rubrics

### Mid-Semester Examination (10 Marks)

#### Question 1 (10 Marks):
A radial feeder has a substation bus voltage $V_1 = 1.0 \angle 0^\circ\text{ pu}$. Branch 1-2 has impedance $Z_{12} = 0.05 + j 0.05\text{ pu}$ supplying Bus 2 load $S_2 = 0.2 + j 0.1\text{ pu}$.
Perform 1 iteration of Backward/Forward Sweep to find $V_2$. (10 Marks)

**Marking Rubric:**
- **Step 1:** $I_{L,2}^{(1)} = (0.2 + j 0.1)^* = 0.2 - j 0.1\text{ pu}$. **(3 Marks)**
- **Step 2:** $I_{12}^{(1)} = 0.2 - j 0.1\text{ pu}$. **(2 Marks)**
- **Step 3:** $\Delta V_{12} = (0.2 - j 0.1)(0.05 + j 0.05) = (0.01 + 0.005) + j (0.01 - 0.005) = 0.015 + j 0.005\text{ pu}$. **(3 Marks)**
- **Step 4:** $V_2^{(1)} = 1.0 - (0.015 + j 0.005) = 0.985 - j 0.005\text{ pu} = 0.98501 \angle -0.291^\circ\text{ pu}$. **(2 Marks)**

---
"""

with open(teacher_guide_path, "w", encoding="utf-8") as f:
    f.write(teacher_guide_content)

print(f"Created {teacher_guide_path} ({len(teacher_guide_content)} bytes)")
