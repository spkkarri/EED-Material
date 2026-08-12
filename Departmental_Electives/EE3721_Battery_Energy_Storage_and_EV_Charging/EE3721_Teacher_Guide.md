# EE3721: Battery Energy Storage and EV Charging — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3721  
**Course Title:** Battery Energy Storage and EV Charging  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Energy Storage Systems & EV Ecosystem | Global decarbonization goals, Storage technologies | Energy density ($\text{Wh/kg}$), Power density ($\text{W/kg}$) | Plett Vol I Ch 1 |
| **L02** | Battery Electrochemical Fundamentals & Redox Reactions | Anode, Cathode, Electrolyte, Nernst equation | $E = E^0 - \frac{RT}{nF} \ln Q_r$ | Plett Vol I Ch 2 |
| **L03** | Li-ion Chemistries: LFP, NMC, NCA, LTO Comparison | Nominal voltage, Cycle life, Thermal runaway limits | Specific capacity ($\text{mAh/g}$) | Plett Vol I Ch 2 |
| **L04** | Equivalent Circuit Models (ECM): 1st & 2nd Order Randles | Resistance-Capacitance networks, Open Circuit Voltage | $V_{cell} = V_{ocv} - I R_0 - V_{p1} - V_{p2}$ | Plett Vol I Ch 3 |
| **L05** | State of Charge (SoC) Estimation: Coulomb Counting Method | Ampere-hour integration, Current measurement errors | $\text{SoC}(t) = \text{SoC}_0 - \frac{1}{Q_n}\int \eta_c I dt$ | Plett Vol II Ch 2 |
| **L06** | Advanced SoC Estimation: Extended Kalman Filter (EKF) | Non-linear state space estimation, Covariance update | $\hat{x}_{k|k} = \hat{x}_{k|k-1} + K_k (y_k - h(\hat{x}_{k|k-1}))$ | Plett Vol II Ch 3 |
| **L07** | State of Health (SoH) & Capacity Fade Mechanisms | Solid Electrolyte Interphase (SEI) growth, Lithium plating | $\text{SoH} = \frac{Q_{\text{current}}}{Q_{\text{rated}}} \times 100\%$ | Plett Vol II Ch 4 |
| **L08** | Battery Management System (BMS) Master-Slave Architecture | Voltage, current, temperature sensing ICs | BMS sampling rate & CAN interface | Plett Vol I Ch 4 |
| **L09** | Cell Balancing Topologies: Passive vs Active Balancing | Switched shunt resistors vs Capacitive/Inductive transfer | Balancing current $I_b = \frac{\Delta V}{R_b}$ | Plett Vol I Ch 5 |
| **L10** | Thermal Runaway Physics & Safety Safeguards | Exothermic chain reactions, Off-gas detection | Critical temperature $T_{crit} \approx 130-150^\circ\text{C}$ | Plett Vol I Ch 6 |
| **L11** | Battery Thermal Management Systems (BTMS) | Air, Liquid, and Phase Change Material (PCM) cooling | Heat generation $Q_{gen} = I^2 R_{in} + I T \frac{\partial V_{ocv}}{\partial T}$ | Plett Vol I Ch 6 |
| **L12** | Introduction to EV Charging Levels & Grid Requirements | AC Level 1, Level 2, and DC Fast Charging (DCFC) | Charging power limits | IEEE Std 2030.1.1 |
| **L13** | AC Level 2 On-Board Charger (OBC) Converter Topologies | Single-phase & 3-phase PFC rectifiers + Dual Active Bridge | Efficiency $\eta \ge 95\%$ | Rashid Ch 5, Mohan Ch 7 |
| **L14** | DC Fast Charging (DCFC) Power Electronics: PFC Rectifiers | 3-Phase Vienna Rectifier & Active Front End (AFE) | Unity power factor $\cos\phi \ge 0.99$ | Rashid Ch 5 |
| **L15** | Isolated High-Power DC-DC LLC Resonant Converters | Zero Voltage Switching (ZVS), High-frequency transformer | Resonant frequency $f_r = \frac{1}{2\pi\sqrt{L_r C_r}}$ | Mohan Ch 9 |
| **L16** | EV Charging Standards & Connector Interfaces | SAE J1772, CCS Combo 1/2, CHAdeMO, GB/T | Mechanical & Electrical pins | SAE J1772 Standard |
| **L17** | High-Level Communication Protocols: ISO 15118 & Plug & Charge | HomePlug Green PHY, Digital certificates, Automated billing | ISO 15118 Sequence | ISO 15118 Standard |
| **L18** | Extreme Fast Charging (XFC) Station Design ($350-500\text{ kW}$) | Liquid-cooled cables, Medium Voltage grid connection | Thermal limits & Cable weight | IEEE Papers |
| **L19** | BESS Sizing & C-Rate Sizing for Stationary Storage | Duration ratio, Energy-to-Power ratio | $C\text{-rate} = \frac{I}{Q_n}$ | Plett Vol I Ch 1 |
| **L20** | Grid Applications of BESS: Frequency Regulation & Arbitrage | Spinning reserve, Synthetic inertia | Revenue optimization | IEEE Trans. Power Syst. |
| **L21** | EV Charging Station Queueing Analytics & Load Profiles | M/M/s queueing models, Waiting time expectation | Arrival rate $\lambda$, Service rate $\mu$ | Gross & Harris |
| **L22** | Coordinated EV Charging & Transformer Thermal Aging | Smart charging vs Uncoordinated charging, Loss-of-Life | IEEE C57.91 Transformer aging | IEEE Trans. Smart Grid |
| **L23** | Vehicle-to-Grid (V2G) Bi-directional Power Flow Control | Active & Reactive power injection ($P-Q$ control) | $P_{\text{V2G}} = -K_f \Delta f$ | IEEE Papers |
| **L24** | Vehicle-to-Home (V2H) & Emergency Microgrid Backup | Islanded V2H inverter operation | Uninterruptible Power Supply | IEEE Papers |
| **L25** | Battery Degradation under V2G Operation | Micro-cycling stress, Rainflow counting algorithm | Extra capacity fade cost | Applied Energy Papers |
| **L26** | Renewable-Powered EV Charging Hubs (PV + BESS + EV) | Energy management system for charging hubs | Energy balance $P_{PV} + P_{BESS} + P_{grid} = P_{EV}$ | IEEE Papers |
| **L27** | Battery Second-Life Applications | Repurposing degraded traction packs ($70-80\% SOH$) | Economic feasibility | Journal of Power Sources |
| **L28** | Battery Recycling Technologies | Hydrometallurgical, Pyrometallurgical, Direct Recycling | Material recovery rate | ACS Energy Letters |
| **L29** | Wireless / Inductive Power Transfer (IPT) for EVs | Resonant inductive coupling, Primary/Secondary coils | Coupling factor $k$, Frequency $85\text{ kHz}$ | IEEE Trans. Power Electron. |
| **L30** | Course Review & Synthesis of BESS & EV Ecosystem | Future trends: Solid-state batteries, 800V EV platforms | Comprehensive Synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

```
+-----------------------------------------------------------------------------------+
|               BATTERY ENERGY STORAGE & EV CHARGING TEXTBOOK MAPPING               |
+-------------------+--------------------+--------------------+---------------------+
| Gregory L. Plett  | N. Mohan           | M.H. Rashid        | C.C. Chan           |
| (Battery Mgmt Sys)| (Power Electronics)| (Power Electronics)| (Electric Vehicles) |
+-------------------+--------------------+--------------------+---------------------+
```

### 1. Gregory L. Plett — *Battery Management Systems, Vol I & II* (Artech House)
- **Strengths:** Unrivaled mathematical rigor for battery electrochemical modeling, 1st/2nd order ECMs, EKF SoC estimation, and cell balancing.
- **Best Used For:** Units 1 & 2 for all battery modeling and BMS derivations.

### 2. Ned Mohan, T.M. Undeland, W.P. Robbins — *Power Electronics: Converters, Applications, and Design* (Wiley)
- **Strengths:** Excellent derivations of PFC rectifiers, LLC resonant converters, and high-frequency magnetics.
- **Best Used For:** Unit 3 EV Charger power converter topologies.

### 3. C.C. Chan & K.T. Chau — *Modern Electric Vehicle Technology* (Oxford University Press)
- **Strengths:** Comprehensive domain coverage of EV drivetrains, charging infrastructure, V2G interactions, and standards.
- **Best Used For:** Units 3, 4, 5 EV grid integration and V2G dynamics.

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: Coulomb Counting is Completely Accurate for SoC
- **Student Error:** Assuming integrating current ($I$) over time gives perfect SoC indefinitely.
- **Pedagogical Strategy:** Highlight **Open-Loop Drift**: Current sensor noise $\epsilon_I$ accumulates linearly in open-loop integration: $\text{SoC}_{\text{drift}} = \frac{1}{Q_n} \int \epsilon_I d\tau = \frac{\epsilon_I t}{Q_n}$. Over days, the estimate drifts off by $20-30\%$. Explain why closed-loop EKF fusing OCV measurement is mandatory!

### 2. Misconception: Passive Balancing Increases Total Battery Pack Energy Capacity
- **Student Error:** Believing passive balancing recharges lower cells.
- **Pedagogical Strategy:** Use the **Water Bucket Analogy**: Passive balancing drills a hole in the highest bucket to lower its water level to match the shortest bucket. It burns off energy to equalize voltage, reducing overall pack capacity to match the weakest cell! Active balancing pours water from high to low buckets.

---

# Part 4: Question Bank with Complete Step-by-Step Marking Rubrics

## Question 1 (Short Answer - 5 Marks)
**Compare Passive Cell Balancing and Active Cell Balancing in terms of working principle, efficiency, and cost.**

### Answer & Rubric:
1. **Passive Balancing (2.5 Marks):**
   - Discharges excess energy from higher-SoC cells through bleed resistors ($R_b$).
   - Efficiency: Low (dissipates energy as heat).
   - Cost: Low, simple circuit layout.
2. **Active Balancing (2.5 Marks):**
   - Transfers energy from high-SoC cells to low-SoC cells using inductive/capacitive elements.
   - Efficiency: High ($85-95\%$).
   - Cost: Higher complexity and cost.

---

## Question 2 (Analytical Derivation - 10 Marks)
**Derive the differential equation for polarization voltage $V_p(t)$ in a 1st-order battery Equivalent Circuit Model (ECM) under constant discharge current step $I$, and solve for $V_p(t)$ assuming $V_p(0) = 0$.**

### Answer & Rubric:
- **Circuit KCL Formulation (2 Marks):**
  $$I = I_{R_p} + I_{C_p} = \frac{V_p(t)}{R_p} + C_p \frac{d V_p(t)}{dt}$$
- **Standard First-Order ODE Form (2 Marks):**
  $$\frac{d V_p(t)}{dt} + \frac{1}{R_p C_p} V_p(t) = \frac{1}{C_p} I$$
- **Integrating Factor Method (3 Marks):**
  - Integrating factor $IF = e^{\int \frac{1}{R_p C_p} dt} = e^{t / \tau_p}$, where $\tau_p = R_p C_p$.
  $$\frac{d}{dt} \left[ V_p(t) e^{t/\tau_p} \right] = \frac{I}{C_p} e^{t/\tau_p}$$
  $$V_p(t) e^{t/\tau_p} = \frac{I}{C_p} (\tau_p e^{t/\tau_p}) + K = I R_p e^{t/\tau_p} + K$$
- **Apply Initial Condition $V_p(0) = 0$ (2 Marks):**
  $$0 = I R_p (1) + K \implies K = -I R_p$$
- **Final Explicit Solution (1 Mark):**
  $$V_p(t) = I R_p \left( 1 - e^{-t / \tau_p} \right)$$

---

## Question 3 (Numerical Design Problem - 15 Marks)
**A $400\text{ V}, 60\text{ kWh}$ Lithium-Ion EV battery pack consists of LFP cells ($V_{\text{nominal}} = 3.2\text{ V}$, capacity $q_{\text{cell}} = 100\text{ Ah}$).**
**The EV is connected to a $150\text{ kW}$ DC Fast Charger (DCFC).**
1. Calculate the series-parallel cell configuration ($N_s$ and $N_p$) required for the pack.
2. Determine the charging current at full $150\text{ kW}$ power when the battery pack voltage is $400\text{ V}$. What is the effective C-rate?
3. Calculate the time required to charge the battery pack from $20\%$ to $80\%$ SoC assuming constant $150\text{ kW}$ charging power and charging efficiency $\eta = 96\%$.

### Solution & Step-by-Step Marking Breakdown:

1. **Battery Pack Configuration ($N_s, N_p$) (5 Marks):**
   - Number of cells in series $N_s$:
     $$N_s = \frac{V_{\text{pack}}}{V_{\text{nominal}}} = \frac{400\text{ V}}{3.2\text{ V}} = 125\text{ cells in series}$. (2 Marks)
   - Total required capacity in Ah:
     $$Q_{\text{pack}} = \frac{\text{Energy}}{V_{\text{pack}}} = \frac{60,000\text{ Wh}}{400\text{ V}} = 150\text{ Ah}$. (2 Marks)
   - Parallel branches $N_p$:
     $$N_p = \frac{Q_{\text{pack}}}{q_{\text{cell}}} = \frac{150\text{ Ah}}{100\text{ Ah}} = 1.5 \implies \text{Choose } N_p = 2 \text{ (Yields } 200\text{ Ah, } 64\text{ kWh pack)}$. (1 Mark)

2. **Charging Current & C-Rate (5 Marks):**
   - At $150\text{ kW}$ power and $400\text{ V}$:
     $$I_{\text{charge}} = \frac{P_{\text{charge}}}{V_{\text{pack}}} = \frac{150,000\text{ W}}{400\text{ V}} = 375\text{ A}$. (3 Marks)
   - Effective C-rate (using nominal $150\text{ Ah}$ rating):
     $$\text{C-rate} = \frac{I_{\text{charge}}}{Q_{\text{pack}}} = \frac{375\text{ A}}{150\text{ Ah}} = 2.5\text{ C}$. (2 Marks)

3. **Charging Time Calculation (5 Marks):**
   - Delta SoC to add = $80\% - 20\% = 60\% = 0.60$.
   - Required energy transferred to battery chemistry:
     $$E_{\text{needed}} = 0.60 \times 60\text{ kWh} = 36\text{ kWh} = 36,000\text{ Wh}$. (2 Marks)
   - Actual energy drawn from charger considering $\eta = 96\%$:
     $$E_{\text{drawn}} = \frac{36\text{ kWh}}{0.96} = 37.5\text{ kWh}$. (1 Mark)
   - Time $t$ at $150\text{ kW}$:
     $$t = \frac{E_{\text{drawn}}}{P_{\text{charger}}} = \frac{37.5\text{ kWh}}{150\text{ kW}} = 0.25\text{ hours} = 15\text{ minutes}$. (2 Marks)
