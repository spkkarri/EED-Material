# EE3731: Power System Security and Reliability — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3731  
**Course Title:** Power System Security and Reliability  
**Target Audience:** Advanced Undergraduate & Graduate Electrical Engineering Students  
**Prerequisites:** Power Systems Analysis (EE2071), Probability & Stochastic Processes

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Classify power system operating states** (Normal, Alert, Emergency, In Extremis, Restorative) according to Dy-Liacco and Fink frameworks.
2. **Perform N-1 contingency analysis** using Generation Shift Factors (GSF) and Line Outage Distribution Factors (LODF).
3. **Formulate Security Constrained Optimal Power Flow (SCOPF)** and determine Available Transfer Capability (ATC).
4. **Evaluate generation and composite system reliability metrics** including Loss of Load Expectation (LOLE) and Expected Energy Not Served (EENS) using Markov chains and Monte Carlo simulation.
5. **Architect resilient power grid recovery plans** featuring blackstart restoration procedures and microgrid islanding.

---

# Unit 1: Power System Security States & Contingency Screening

## 1.1 Dy-Liacco Operating State Diagram

Power system security refers to the grid's ability to withstand sudden disturbances (e.g., line trips, generator outages) without violating operational voltage and thermal limits.

```
                  +-------------------+
                  |   NORMAL STATE    | <--- All constraints satisfied, N-1 secure
                  +---------+---------+
                            |
                     Disturbance / Contingency
                            v
                  +-------------------+
                  |    ALERT STATE    | <--- All constraints satisfied, N-1 insecure
                  +---------+---------+
                            |
                   Violation / Overload
                            v
                  +-------------------+
                  |  EMERGENCY STATE  | <--- Thermal/Voltage limits violated, load intact
                  +---------+---------+
                            |
                  Cascading / System Split
                            v
                  +-------------------+
                  | IN EXTREMIS STATE | <--- System frequency collapse, Load shedding
                  +---------+---------+
                            |
                   Restoration Action
                            v
                  +-------------------+
                  | RESTORATIVE STATE | <--- Resynchronizing generators & restoring loads
                  +-------------------+
```

---

## 1.2 Performance Index (PI) for Contingency Screening

Contingencies are ranked to identify severe outages using Performance Indices:

### 1. Active Power Line Flow Performance Index ($PI_P$):
$$PI_P = \sum_{l=1}^{N_L} \frac{w_l}{2 n} \left( \frac{P_l}{P_l^{max}} \right)^{2n}$$

where $P_l$ is the power flow on line $l$, $P_l^{max}$ is its thermal limit, $w_l$ is a weighting factor, and $n \ge 1$ (typically $n=1$).

### 2. Voltage Performance Index ($PI_V$):
$$PI_V = \sum_{i=1}^{N_B} \frac{w_i}{2 n} \left( \frac{|V_i| - |V_i^{sp}|}{\Delta V_i^{limit}} \right)^{2n}$$

---

# Unit 2: Linearized Power Flow Sensitivity Factors & Available Transfer Capability (ATC)

## 2.1 Line Outage Distribution Factors (LODF)

Under DC power flow assumptions, the Line Outage Distribution Factor $LODF_{k, m}$ quantifies the change in power flow on line $k$ when line $m$ trips:

$$\Delta P_k = LODF_{k, m} \cdot P_m^0$$
$$P_k^{\text{new}} = P_k^0 + LODF_{k, m} \cdot P_m^0$$

### Mathematical Derivation of LODF:
Using bus reactance matrix $\mathbf{X} = \mathbf{B}^{-1}$:

$$LODF_{k, m} = \frac{x_m}{x_k} \cdot \frac{X_{i k} - X_{j k} - X_{i l} + X_{j l}}{x_m - (X_{i i} + X_{j j} - 2 X_{i j})}$$

where line $k$ connects buses $i-j$ (reactance $x_k$), and line $m$ connects buses $i-l$ (reactance $x_m$).

---

## 2.2 Available Transfer Capability (ATC) Formulation

Total Transfer Capability (TTC) is the maximum electric power transfer across a transmission corridor consistent with security limits:

$$\text{ATC} = \text{TTC} - \text{TRM} - \text{ETC} - \text{CBM}$$

where:
- TRM = Transmission Reliability Margin.
- ETC = Existing Transmission Commitments.
- CBM = Capacity Benefit Margin.

```
  +-------------------------------------------------------------------------+
  |                   TOTAL TRANSFER CAPABILITY (TTC)                       |
  +--------------------+--------------------+-------------------------------+
  | TRM (Margin)       | CBM (Margin)       | ETC (Existing) | ATC (Available) |
  +--------------------+--------------------+-------------------------------+
```

---

## 2.3 Solved Numerical Problem: LODF & Post-Contingency Line Flow Calculation

**Problem:** A 3-bus power system has line reactances:
- Line 1 (Bus 1–2): $x_1 = 0.10\text{ p.u.}$, initial flow $P_1^0 = 0.80\text{ p.u.}$
- Line 2 (Bus 1–3): $x_2 = 0.20\text{ p.u.}$, initial flow $P_2^0 = 0.40\text{ p.u.}$
- Line 3 (Bus 2–3): $x_3 = 0.15\text{ p.u.}$, initial flow $P_3^0 = 0.30\text{ p.u.}$

If Line 2 (Bus 1–3) trips ($m = 2$), its $LODF$ on Line 1 is calculated as $LODF_{1, 2} = +0.5714$.
Calculate:
1. The post-contingency power flow on Line 1 ($P_1^{\text{new}}$).
2. If the thermal limit of Line 1 is $P_{1}^{max} = 1.0\text{ p.u.}$, state whether an overload occurs.

### Solution:

#### 1. Post-Contingency Power Flow on Line 1:
Using the LODF formula:
$$P_1^{\text{new}} = P_1^0 + LODF_{1, 2} \cdot P_2^0$$
$$P_1^{\text{new}} = 0.80 + (0.5714 \times 0.40) = 0.80 + 0.22856 = 1.02856\text{ p.u.}$$

#### 2. Thermal Violation Check:
- Post-contingency flow $P_1^{\text{new}} = 1.02856\text{ p.u.}$
- Thermal limit $P_1^{max} = 1.00000\text{ p.u.}$
- Overload Percentage $= \frac{1.02856 - 1.00000}{1.00000} \times 100\% = 2.856\%$.
- **Conclusion:** An N-1 thermal overload occurs on Line 1! Security dispatch must re-redispatch generation to lower $P_1^0$.

---

# Unit 3: Component Reliability & Markov Modeling

## 3.1 2-State Markov Continuous-Time Model

Consider a power system component (e.g., transformer) with constant failure rate $\lambda$ (faiures/year) and repair rate $\mu$ (repairs/year):

```
                       Failure Rate lambda
                     +--------------------->
  [ State 0: UP ]                              [ State 1: DOWN ]
                     <---------------------+
                        Repair Rate mu
```

### State Probability Differential Equations:
$$\frac{d P_0(t)}{dt} = -\lambda P_0(t) + \mu P_1(t)$$
$$\frac{d P_1(t)}{dt} = \lambda P_0(t) - \mu P_1(t)$$

Since $P_0(t) + P_1(t) = 1$, the steady-state probabilities ($t \to \infty$) are:

$$P_0 (\text{Availability } A) = \frac{\mu}{\lambda + \mu} = \frac{\text{MTBF}}{\text{MTBF} + \text{MTTR}}$$
$$P_1 (\text{Unavailability } U) = \frac{\lambda}{\lambda + \mu} = \frac{\text{MTTR}}{\text{MTBF} + \text{MTTR}}$$

where $\text{MTBF} = \frac{1}{\lambda}$ and $\text{MTTR} = \frac{1}{\mu}$.

---

# Unit 4: Generation System Reliability (HL-I)

## 4.1 Loss of Load Expectation (LOLE) & Capacity Outage Probability Table (COPT)

For Hierarchical Level I (HL-I), generation reliability evaluates whether available generation capacity $C$ meets peak load $L$:

$$\text{LOLE} = \sum_{k} p_k \cdot t_k \quad (\text{hours/year})$$

where $p_k$ is the probability of outage state $k$ with capacity loss $O_k$, and $t_k$ is the duration in hours during which load exceeds available capacity $(C_{\text{total}} - O_k)$.

---

## 4.2 Solved Numerical Problem: LOLE Calculation for a Power System

**Problem:** A power system has 3 identical generator units, each of $100\text{ MW}$ capacity with Forced Outage Rate (FOR) $q = 0.05$ (Unavailability $U = 0.05$, Availability $p = 0.95$).
The daily peak load profile over 365 days ($8760\text{ hours}$) is constant at $L = 250\text{ MW}$.
Calculate:
1. The Capacity Outage Probability Table (COPT).
2. The Loss of Load Expectation (LOLE) in hours/year.

### Solution:

#### 1. Construct COPT using Binomial Distribution:
Total Installed Capacity $= 3 \times 100 = 300\text{ MW}$.

- **State 0 (0 units out, Available $= 300\text{ MW}$):**
  $$P(0\text{ out}) = \binom{3}{0} (0.95)^3 (0.05)^0 = 1 \times 0.857375 \times 1 = 0.857375$$
- **State 1 (1 unit out, Available $= 200\text{ MW}$):**
  $$P(1\text{ out}) = \binom{3}{1} (0.95)^2 (0.05)^1 = 3 \times 0.9025 \times 0.05 = 0.135375$$
- **State 2 (2 units out, Available $= 100\text{ MW}$):**
  $$P(2\text{ out}) = \binom{3}{2} (0.95)^1 (0.05)^2 = 3 \times 0.95 \times 0.0025 = 0.007125$$
- **State 3 (3 units out, Available $= 0\text{ MW}$):**
  $$P(3\text{ out}) = \binom{3}{3} (0.95)^0 (0.05)^3 = 1 \times 1 \times 0.000125 = 0.000125$$

*Check sum:* $0.857375 + 0.135375 + 0.007125 + 0.000125 = 1.000000$.

#### 2. Evaluate Loss of Load (Load $L = 250\text{ MW}$):
- State 0 ($300\text{ MW}$ available $\ge 250\text{ MW}$): No loss of load.
- State 1 ($200\text{ MW}$ available $< 250\text{ MW}$): Loss of load occurs! ($t_1 = 8760\text{ hrs}$).
- State 2 ($100\text{ MW}$ available $< 250\text{ MW}$): Loss of load occurs! ($t_2 = 8760\text{ hrs}$).
- State 3 ($0\text{ MW}$ available $< 250\text{ MW}$): Loss of load occurs! ($t_3 = 8760\text{ hrs}$).

Sum of probabilities for states causing loss of load:
$$P(\text{Loss of Load}) = P(1\text{ out}) + P(2\text{ out}) + P(3\text{ out}) = 0.135375 + 0.007125 + 0.000125 = 0.142625$$

$$\text{LOLE} = P(\text{Loss of Load}) \times 8760\text{ hours/year} = 0.142625 \times 8760 = 1249.4\text{ hours/year}$$

---

# Unit 5: Power Grid Resiliency & Blackstart Restoration

## 5.1 Reliability vs. Resilience Metrics

```
               +---------------------------------------------------+
               |      GRID RELIABILITY vs GRID RESILIENCE          |
               +-----------------+-----------------+---------------+
                                 |
         +-----------------------+-----------------------+
         |                                               |
 [Reliability Metrics (SAIFI, SAIDI)]            [Resilience Metrics]
 - High probability, Low impact events           - Low probability, High impact events
 - N-1 line trips, localized faults              - Extreme hurricanes, cyber-attacks
 - Objective: Minimize outage duration           - Objective: Rapid restoration & survival
```

---

## Reliability & Security Metrics Summary Table

| Metric | Symbol | Units | Definition / Equation |
| :--- | :--- | :--- | :--- |
| **Forced Outage Rate** | FOR / $U$ | Dimensionless | $U = \frac{\lambda}{\lambda + \mu} = \frac{\text{MTTR}}{\text{MTBF} + \text{MTTR}}$ |
| **Loss of Load Expectation** | LOLE | Hours / Year | $\text{LOLE} = \sum p_k t_k$ |
| **Expected Energy Not Served**| EENS | MWh / Year | $\text{EENS} = \sum p_k \cdot (L - C_k) \cdot t_k$ |
| **Line Outage Distrib Factor**| LODF | Ratio | $\Delta P_k = LODF_{k,m} P_m^0$ |
| **System Abnormality Index** | SAIFI | Interruption/Cust/Yr| $\text{SAIFI} = \frac{\sum \lambda_i N_i}{\sum N_i}$ |
