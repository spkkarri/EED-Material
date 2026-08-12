# EE3711: Introduction to Smart Grid — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3711  
**Course Title:** Introduction to Smart Grid  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Smart Grid & Drivers for Grid Modernization | Centralized vs Decentralized grid paradigms | Grid Reliability indices (SAIDI, SAIFI) | Phadke Ch 1, Momoh Ch 1 |
| **L02** | NIST Smart Grid Conceptual Model & 7 Domains | Domain interaction, Actors & Interoperability | NIST Framework Standards | NIST Special Pub 1108 |
| **L03** | Advanced Metering Infrastructure (AMI) & Smart Meters | Two-way communication, HAN, NAN, WAN | Meter data collection rate | Momoh Ch 3 |
| **L04** | Wide Area Measurement Systems (WAMS) Architecture | Synchrophasor technology vs traditional SCADA | $\mathbf{X} = X_{rms} e^{j\phi}$ | Phadke & Thorp Ch 2 |
| **L05** | Phasor Measurement Units (PMU) & GPS Timestamping | DFT phasor extraction, 1 pps UTC sync | Latency $\le 20\text{ ms}$ | Phadke & Thorp Ch 3 |
| **L06** | Substation Automation Systems (SAS) Evolution | Legacy hardwired copper to digital substations | Redundancy protocols (PRP, HSR) | IEC 61850 Standards |
| **L07** | IEC 61850 Communication Standard Architecture | Station bus, Process bus, Logical Nodes (LN) | Substation Object Model | IEC 61850-7-2 |
| **L08** | GOOSE Messaging & Sampled Values (SV) Protocol | Ethernet multicast, Ethernet type 0x88B8 / 0x88BA | Trip latency $\le 4\text{ ms}$, SV frame rate | IEC 61850-8-1 |
| **L09** | Grid Interoperability Standards: IEEE 1547 & IEEE 2030 | Distributed resource interconnection rules | Anti-islanding trip limits | IEEE 1547-2018 |
| **L10** | Smart Grid Cyber Security Standards (IEC 62351) | Encryption, TLS/SSL, Intrusion Detection Systems | Cryptographic key exchange | IEC 62351-3/5 |
| **L11** | Demand Side Management (DSM) & Demand Response (DR)| Load shape objectives: Peak shaving, Load shifting | Utility $U(P) = \omega P - \frac{\alpha}{2}P^2$ | Gellings Ch 2 |
| **L12** | Dynamic Electricity Pricing Tariffs: TOU, RTP, CPP | Time-of-Use vs Real-Time Pricing economics | Cross-elasticity of demand | Momoh Ch 5 |
| **L13** | Home Energy Management Systems (HEMS) Optimization | Mixed Integer Linear Programming (MILP) HEMS | $\min \sum c(h) P(h)$ | IEEE Transactions |
| **L14** | Vehicle-to-Grid (V2G) & Active Load Aggregation | Bi-directional EV chargers as distributed storage | $P_{V2G}$ injection limits | Momoh Ch 6 |
| **L15** | Distributed Energy Resources (DERs) & Inverter Topologies | Solar PV, Wind, Fuel cells, Battery storage | Inverter grid-forming vs grid-following | Teodorescu et al. |
| **L16** | Microgrid Architectures: AC, DC, and Hybrid Microgrids | Bus topologies, Interfacing converters | Conversion efficiency $\eta$ | Guerrero et al. |
| **L17** | Microgrid Modes of Operation: Grid-Tied vs Islanded Mode | Seamless transition, Static Transfer Switch (STS) | Reconnection synchronization | IEEE Std 1547.4 |
| **L18** | Inverter Droop Control: $P-f$ Frequency Control | Active power-frequency droop relation | $f - f_0 = -m_p (P - P_0)$ | Guerrero et al. |
| **L19** | Inverter Droop Control: $Q-V$ Voltage Control | Reactive power-voltage droop relation | $V - V_0 = -n_q (Q - Q_0)$ | Guerrero et al. |
| **L20** | Secondary & Tertiary Hierarchical Microgrid Control | Restoration of frequency/voltage offsets, Power flow | Multi-agent consensus | IEEE Trans. Smart Grid |
| **L21** | Power Quality Issues in Smart Grids & Harmonic Mitigation | Harmonics, Voltage sags/swells, Active Power Filters | $THD_V = \frac{\sqrt{\sum V_n^2}}{V_1}$ | Fuchs & Masoum |
| **L22** | Big Data Analytics in Smart Grids | AMI data streams, Clustering, Pattern recognition | Unsupervised K-means | Momoh Ch 8 |
| **L23** | Cloud & Edge Computing for Smart Grid IoT | Fog computing, Low-latency edge analytics | Communication bandwidth | IEEE Papers |
| **L24** | Predictive Maintenance of Power Grid Assets | Machine learning for transformer health index | Remaining Useful Life (RUL) | IEEE Papers |
| **L25** | Non-Technical Loss (Electricity Theft) Detection | AMI anomaly detection, Meter tampering analytics | Support Vector Machines (SVM) | IEEE Papers |
| **L26** | Linear State Estimation with PMU Measurements | Linearized WLS formulation using complex phasors | $\hat{\mathbf{x}} = (\mathbf{H}^T \mathbf{R}^{-1} \mathbf{H})^{-1} \mathbf{H}^T \mathbf{R}^{-1} \mathbf{z}$ | Abur & Exposito |
| **L27** | Bad Data Detection & Identification in State Estimation | Chi-square test, Normalized residual test | $r_i^N = \frac{|z_i - h_i(\hat{x})|}{\sqrt{\Omega_{ii}}} > 3.0$ | Abur & Exposito |
| **L28** | Microgrid Energy Management System (EMS) | Multi-objective optimal power flow | $\min (\text{Fuel Cost} + \text{Emissions})$ | Momoh Ch 7 |
| **L29** | Resilient Smart Grid Operations & Self-Healing | Automated FLISR (Fault Location, Isolation, Restoration)| System Reliability | IEEE Papers |
| **L30** | Course Review, Future Grid Decarbonization & Synthesis | Integration of AI, 5G, and Blockchain in Smart Grid | Synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

```
+-----------------------------------------------------------------------------------+
|                        SMART GRID TEXTBOOK MAPPING                                |
+-------------------+--------------------+--------------------+---------------------+
| James Momoh       | A.G. Phadke        | C.W. Gellings      | Ali Abur            |
| (Smart Grid Fundamentals)|(WAMS & PMUs)  | (Demand Side Mgmt) | (State Estimation)  |
+-------------------+--------------------+--------------------+---------------------+
```

### 1. James Momoh — *Smart Grid: Fundamentals of Design and Analysis* (IEEE Press / Wiley)
- **Strengths:** Authoritative overview of Smart Grid architectures, AMI, DER integration, and optimization algorithms.
- **Best Used For:** Units 1, 3, 5 for conceptual framework, pricing, and grid analytics.

### 2. A.G. Phadke & J.S. Thorp — *Synchronized Phasor Measurements and Their Applications* (Springer)
- **Strengths:** Derivation of synchrophasors, DFT algorithms, GPS timing, WAMS architecture, and PMU applications.
- **Best Used For:** Unit 1 (PMU/WAMS derivations) and Unit 5 (Linear State Estimation).

### 3. Clark W. Gellings — *The Smart Grid: Enabling Energy Efficiency and Demand Response* (CRC Press)
- **Strengths:** Industry standard focus on demand response strategies, TOU/RTP economic models, and smart end-use devices.
- **Best Used For:** Unit 3 Demand Side Management and HEMS optimization.

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: GOOSE Messages Use Standard TCP/IP
- **Student Error:** Assuming GOOSE trip signals pass through standard IP routers.
- **Pedagogical Strategy:** Show the **OSI Layer Elimination Stack**: Point out that GOOSE bypasses Transport (TCP) and Network (IP) layers, publishing directly onto Layer 2 (Data Link Ethernet). This eliminates IP parsing overhead, reducing trip delivery time to $< 4\text{ ms}$!

### 2. Misconception: Microgrid Droop Control Restores Frequency to Nominal
- **Student Error:** Believing primary droop control restores frequency back to $50.0\text{ Hz}$ automatically.
- **Pedagogical Strategy:** Use the **P-f Slope Diagram**: Show that primary droop control inherently suffers a steady-state frequency offset $\Delta f = -m_p \Delta P$. Secondary integral control is required to shift the droop curve back up to nominal $50\text{ Hz}$.

---

# Part 4: Question Bank with Complete Step-by-Step Marking Rubrics

## Question 1 (Short Answer - 5 Marks)
**What is a GOOSE message in IEC 61850? State its key transmission characteristics and speed requirement.**

### Answer & Rubric:
1. **Definition (2 Marks):** GOOSE (Generic Object Oriented Substation Events) is an IEC 61850 fast peer-to-peer multicast protocol used for tripping, interlocking, and status exchange between IEDs over fiber-optic Ethernet.
2. **Speed & Stack Characteristics (3 Marks):**
   - Bypasses TCP/IP layers (maps directly to Layer 2 Ethernet).
   - Maximum transmission latency $\le 4\text{ ms}$.
   - Uses retransmission mechanism (burst repeat upon status change) to ensure high reliability without TCP acknowledgments.

---

## Question 2 (Analytical Derivation - 10 Marks)
**Derive the Linear Weighted Least Squares (WLS) state estimator formula $\hat{\mathbf{x}} = (\mathbf{H}^T \mathbf{R}^{-1} \mathbf{H})^{-1} \mathbf{H}^T \mathbf{R}^{-1} \mathbf{z}$ starting from measurement vector $\mathbf{z} = \mathbf{H}\mathbf{x} + \mathbf{e}$.**

### Answer & Rubric:
- **Measurement Model Definition (2 Marks):**
  $$\mathbf{z} = \mathbf{H}\mathbf{x} + \mathbf{e}, \quad \mathbf{e} \sim \mathcal{N}(\mathbf{0}, \mathbf{R})$$
- **WLS Objective Function (2 Marks):**
  $$J(\mathbf{x}) = \mathbf{e}^T \mathbf{R}^{-1} \mathbf{e} = (\mathbf{z} - \mathbf{H}\mathbf{x})^T \mathbf{R}^{-1} (\mathbf{z} - \mathbf{H}\mathbf{x})$$
- **Matrix Expansion (2 Marks):**
  $$J(\mathbf{x}) = \mathbf{z}^T \mathbf{R}^{-1} \mathbf{z} - 2 \mathbf{x}^T \mathbf{H}^T \mathbf{R}^{-1} \mathbf{z} + \mathbf{x}^T \mathbf{H}^T \mathbf{R}^{-1} \mathbf{H} \mathbf{x}$$
- **Gradient Minimization (3 Marks):**
  $$\frac{\partial J(\mathbf{x})}{\partial \mathbf{x}} = -2 \mathbf{H}^T \mathbf{R}^{-1} \mathbf{z} + 2 \mathbf{H}^T \mathbf{R}^{-1} \mathbf{H} \mathbf{x} = \mathbf{0}$$
- **Final Estimator Expression (1 Mark):**
  $$\mathbf{H}^T \mathbf{R}^{-1} \mathbf{H} \hat{\mathbf{x}} = \mathbf{H}^T \mathbf{R}^{-1} \mathbf{z} \implies \hat{\mathbf{x}} = (\mathbf{H}^T \mathbf{R}^{-1} \mathbf{H})^{-1} \mathbf{H}^T \mathbf{R}^{-1} \mathbf{z}$$

---

## Question 3 (Numerical Design Problem - 15 Marks)
**An islanded microgrid contains two inverter sources operating under P-f droop control:**
- Nominal frequency $f_0 = 50.0\text{ Hz}$.
- Inverter 1: Capacity $P_{1,max} = 50\text{ kW}$, droop slope $m_{p1} = 2\%$.
- Inverter 2: Capacity $P_{2,max} = 100\text{ kW}$, droop slope $m_{p2} = 3\%$.

*(Note: Percentage droop means frequency drops by that percentage of $f_0$ when inverter power increases from 0 to $P_{max}$)*.

If a total load of $P_L = 90\text{ kW}$ is connected:
1. Calculate droop gains $m_{p1}$ and $m_{p2}$ in $\text{Hz/kW}$.
2. Determine the steady-state microgrid operating frequency $f$.
3. Calculate active power supplied by each inverter ($P_1$ and $P_2$).

### Solution & Step-by-Step Marking Breakdown:

1. **Calculate Droop Gains $m_{p1}, m_{p2}$ (4 Marks):**
   - Maximum frequency drop $\Delta f_1 = 2\% \times 50\text{ Hz} = 0.02 \times 50 = 1.0\text{ Hz}$. (1 Mark)
   - $m_{p1} = \frac{1.0\text{ Hz}}{50\text{ kW}} = 0.02\text{ Hz/kW}$. (1 Mark)
   - Maximum frequency drop $\Delta f_2 = 3\% \times 50\text{ Hz} = 0.03 \times 50 = 1.5\text{ Hz}$. (1 Mark)
   - $m_{p2} = \frac{1.5\text{ Hz}}{100\text{ kW}} = 0.015\text{ Hz/kW}$. (1 Mark)

2. **Calculate Microgrid Frequency $f$ (6 Marks):**
   - Droop equations:
     $$P_1 = \frac{50 - f}{m_{p1}} = \frac{50 - f}{0.02} = 50 (50 - f)$$ (2 Marks)
     $$P_2 = \frac{50 - f}{m_{p2}} = \frac{50 - f}{0.015} = 66.67 (50 - f)$$ (2 Marks)
   - Active power balance:
     $$P_1 + P_2 = P_L \implies [50 + 66.67] (50 - f) = 90$$
     $$116.67 (50 - f) = 90 \implies 50 - f = \frac{90}{116.67} = 0.7714\text{ Hz}$$ (1 Mark)
   - Operating frequency: $f = 50.0 - 0.7714 = 49.2286\text{ Hz} \approx 49.23\text{ Hz}$. (1 Mark)

3. **Calculate Individual Inverter Power Outputs (5 Marks):**
   - $P_1 = 50 \times (50 - 49.2286) = 50 \times 0.7714 = 38.57\text{ kW}$. (2.5 Marks)
   - $P_2 = 66.67 \times (50 - 49.2286) = 66.67 \times 0.7714 = 51.43\text{ kW}$. (2.5 Marks)
   - *Verification:* $38.57 + 51.43 = 90.00\text{ kW}$. Perfect match!
