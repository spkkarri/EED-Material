# EE4621: Distribution System Planning and Automation — Teacher's Pedagogical & Mastery Guide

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
