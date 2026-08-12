# EE3731: Power System Security and Reliability — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3731  
**Course Title:** Power System Security and Reliability  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Power System Security Concepts | Definition of security vs reliability | Operating State Boundaries | Wood & Wollenberg Ch 11 |
| **L02** | Dy-Liacco & Fink Operating States | Normal, Alert, Emergency, In Extremis, Restorative | State transition conditions | Wood & Wollenberg Ch 11 |
| **L03** | Contingency Analysis & Screening Framework | N-1, N-2 contingency criteria | Performance Index $PI_P, PI_V$ | Wood & Wollenberg Ch 11 |
| **L04** | Linearized DC Power Flow Model Formulation | B-matrix inversion, Voltage angle calculation | $\mathbf{P} = \mathbf{B}' \boldsymbol{\theta}$ | Wood & Wollenberg Ch 4 |
| **L05** | Generation Shift Factors (GSF) & Sensitivity | Sensitivity of line flows to generator changes | $\Delta P_l = a_{l,i} \Delta P_{g,i}$ | Wood & Wollenberg Ch 11 |
| **L06** | Line Outage Distribution Factors (LODF) Derivation | Post-contingency line flow redistribution | $\Delta P_k = LODF_{k,m} P_m^0$ | Wood & Wollenberg Ch 11 |
| **L07** | Multiple Line Outages & Concentrated Contingency Factors | Matrix inversion lemma for N-2 outages | Generalized LODF matrix | IEEE Trans. Power Syst. |
| **L08** | Security Constrained Optimal Power Flow (SCOPF): DC Model | LP formulation incorporating N-1 line limits | $\min \sum C_i(P_{gi}) \text{ s.t. } P_l^{N-1} \le P_l^{max}$ | Wood & Wollenberg Ch 11 |
| **L09** | Voltage Security Assessment & PV / QV Curve Analysis | Nose curve, Maximum power transfer limit | Voltage collapse margin $\Delta V$ | Kundur Ch 14 |
| **L10** | Available Transfer Capability (ATC) & Inter-area Flows | Total Transfer Capability, TRM, CBM, ETC | $\text{ATC} = \text{TTC} - \text{TRM} - \text{ETC} - \text{CBM}$ | NERC Guidelines |
| **L11** | Reliability Fundamentals & Probability Distributions | Reliability $R(t)$, Failure rate $\lambda(t)$, Hazard rate | Exponential $R(t) = e^{-\lambda t}$ | Billinton & Allan Ch 1 |
| **L12** | Component Reliability Modeling: MTBF, MTTR, FOR | Forced Outage Rate derivation | $U = \frac{\lambda}{\lambda + \mu} = \frac{\text{MTTR}}{\text{MTBF} + \text{MTTR}}$ | Billinton & Allan Ch 2 |
| **L13** | Markov Chains & Continuous Time Stochastic Processes | State transition rate matrix $\mathbf{Q}$, Steady-state | $\mathbf{P} \mathbf{Q} = \mathbf{0}$ | Billinton & Allan Ch 2 |
| **L14** | 3-State Component Reliability Models | Up, Derated, Down states modeling | State transition equations | Billinton & Allan Ch 2 |
| **L15** | Hierarchical Reliability Assessment Framework (HL-I, HL-II, HL-III)| Generation, Transmission, and Distribution levels | System boundary definitions | Billinton & Allan Ch 3 |
| **L16** | Generation System Reliability (HL-I): COPT Construction | Binomial & Recursive Capacity Outage Tables | $P(X) = \sum p_i P_{prev}(X - C_i)$ | Billinton & Allan Ch 2 |
| **L17** | Loss of Load Expectation (LOLE) Calculation Methods | Daily peak load vs Load duration curve methods | $\text{LOLE} = \sum p_k t_k$ | Billinton & Allan Ch 2 |
| **L18** | Expected Energy Not Served (EENS) & Energy Indices | Unserved energy integration | $\text{EENS} = \sum p_k E_k$ | Billinton & Allan Ch 2 |
| **L19** | Composite Generation & Transmission Reliability (HL-II) | Joint AC power flow & failure state evaluation | State enumeration method | Billinton & Allan Ch 6 |
| **L20** | Monte Carlo Simulation: Non-Sequential vs Sequential | Random sampling vs Time-chronological state tracking | Convergence criterion $\sigma/\mu \le \epsilon$ | Billinton & Allan Ch 7 |
| **L21** | Distribution System Reliability Evaluation | Radial feeder failure rate & repair duration | SAIFI, SAIDI, CAIDI | Billinton & Allan Ch 8 |
| **L22** | Customer Interruption Cost & Value of Lost Load (VOLL) | Economic cost of unsupplied energy | Sector customer damage functions | Billinton & Allan Ch 12 |
| **L23** | Power Grid Resiliency Definition & Quantitative Metrics | Reliability vs Resilience, Trapezoid curve | Resilience index $R = \int (1 - \Delta F) dt$ | IEEE Task Force |
| **L24** | High-Impact Low-Probability (HILP) Event Modeling | Extreme weather, GMD (Geomagnetic Disturbances)| Extreme event modeling | IEEE Papers |
| **L25** | Hardening Strategies & Infrastructure Resilience | Pole reinforcement, Undergrounding, Flood barriers | Cost-benefit ratio | CIGRE Reports |
| **L26** | Microgrid Islanding & Mobile BESS Deployment for Resilience| Critical load prioritization during blackouts | Dynamic re-routing | IEEE Trans. Power Syst. |
| **L27** | Power System Blackstart Procedures | Cranking power, Blackstart units (Hydro/Gas) | Restoration paths | IEEE Guides |
| **L28** | Blackstart Sequence & Generator Resynchronization | Transmission line energization, Ferranti mitigation | Voltage & frequency bounds | Wood & Wollenberg Ch 12 |
| **L29** | Special Protection Schemes (SPS) & Remedial Action Schemes | Automatic load shedding, Generation tripping | Interlocking logic | NERC Standards |
| **L30** | Course Review & Synthesis of Grid Security & Resilience | Integrated Cyber-Physical Security Roadmap | Synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

```
+-----------------------------------------------------------------------------------+
|               POWER SYSTEM SECURITY & RELIABILITY TEXTBOOK MAPPING                |
+-------------------+--------------------+--------------------+---------------------+
| Wood & Wollenberg | Roy Billinton      | Prabha Kundur      | Gerald Heydt        |
| (Power Generation)|(Power System Rel.) |(System Stability)  | (Electric Power Quality)|
+-------------------+--------------------+--------------------+---------------------+
```

### 1. Allen J. Wood, Bruce F. Wollenberg, Gerald B. Sheblé — *Power Generation, Operation, and Control* (Wiley)
- **Strengths:** Authoritative derivations for contingency analysis, GSF, LODF, SCOPF, and DC power flow sensitivity matrices.
- **Best Used For:** Units 1 & 2 for security states and contingency screening algebra.

### 2. Roy Billinton & Ronald N. Allan — *Reliability Evaluation of Power Systems* (Plenum Press)
- **Strengths:** The absolute global gold standard textbook for Markov chains, COPT tables, LOLE, EENS, and Monte Carlo simulation.
- **Best Used For:** Units 3 & 4 for component and system reliability assessment.

### 3. Prabha Kundur — *Power System Stability and Control* (McGraw-Hill)
- **Strengths:** Outstanding coverage of voltage stability margins, PV/QV curves, and emergency restoration procedures.
- **Best Used For:** Unit 1 (Voltage security) and Unit 5 (Blackstart restoration).

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: SAIFI/SAIDI Metrics Measure Grid Resilience
- **Student Error:** Confusing traditional reliability indices with resilience metrics.
- **Pedagogical Strategy:** Use the **Frequency vs Impact Matrix**: Show that SAIFI/SAIDI measure high-frequency, low-impact routine events (e.g., tree branch short circuit). Resilience measures low-probability, extreme-impact disaster events (e.g., Category 5 Hurricane). A grid with perfect SAIFI can still suffer total collapse in a hurricane!

### 2. Misconception: Line Outage Distribution Factor (LODF) Depends on Line Power Flow
- **Student Error:** Believing LODF changes when generator outputs vary during normal operation.
- **Pedagogical Strategy:** Prove that $LODF_{k, m}$ depends purely on network topology and line reactances ($\mathbf{B}^{-1}$ matrix), NOT on operating power flow magnitude $P_m^0$. It is a constant structural property of the linear DC grid!

---

# Part 4: Question Bank with Complete Step-by-Step Marking Rubrics

## Question 1 (Short Answer - 5 Marks)
**Define SAIFI and SAIDI metrics in distribution system reliability. Write their explicit mathematical formulas.**

### Answer & Rubric:
1. **SAIFI (System Average Interruption Frequency Index) (2.5 Marks):**
   - Measures average number of sustained interruptions per customer per year.
   - Formula: $\text{SAIFI} = \frac{\sum \lambda_i N_i}{\sum N_i}$ (where $\lambda_i$ is failure rate, $N_i$ is customers at bus $i$).
2. **SAIDI (System Average Interruption Duration Index) (2.5 Marks):**
   - Measures average total interruption duration per customer per year.
   - Formula: $\text{SAIDI} = \frac{\sum U_i N_i}{\sum N_i} = \frac{\sum (\lambda_i r_i) N_i}{\sum N_i}$ (where $r_i$ is repair time).

---

## Question 2 (Analytical Derivation - 10 Marks)
**Derive the steady-state availability $A = P_0$ and unavailability $U = P_1$ for a 2-state component modeled as a continuous-time Markov chain with failure rate $\lambda$ and repair rate $\mu$.**

### Answer & Rubric:
- **State Diagram Formulation (2 Marks):**
  - Draw 2-state Markov diagram (State 0 UP, State 1 DOWN).
- **Differential Equations (3 Marks):**
  $$\frac{d P_0(t)}{dt} = -\lambda P_0(t) + \mu P_1(t)$$
  $$\frac{d P_1(t)}{dt} = \lambda P_0(t) - \mu P_1(t)$$
- **Steady-State Condition ($t \to \infty, \frac{d P}{dt} = 0$) (2 Marks):**
  $$-\lambda P_0 + \mu P_1 = 0 \implies \lambda P_0 = \mu P_1$$
- **Probability Law Constraint $P_0 + P_1 = 1$ (2 Marks):**
  $$\lambda P_0 = \mu (1 - P_0) \implies P_0 (\lambda + \mu) = \mu$$
- **Final Expressions (1 Mark):**
  $$\text{Availability } A = P_0 = \frac{\mu}{\lambda + \mu}$$
  $$\text{Unavailability } U = P_1 = \frac{\lambda}{\lambda + \mu}$$

---

## Question 3 (Numerical Design Problem - 15 Marks)
**A power generation system consists of four $50\text{ MW}$ generator units, each having a Forced Outage Rate (FOR) of $U = 0.04$ (Availability $p = 0.96$).**
**The annual load duration curve is modeled as:**
- Load $= 180\text{ MW}$ for $2000\text{ hours}$
- Load $= 120\text{ MW}$ for $4000\text{ hours}$
- Load $= 80\text{ MW}$ for $2760\text{ hours}$

Calculate:
1. The Capacity Outage Probability Table (COPT) for the system.
2. The Loss of Load Expectation (LOLE) in hours/year.
3. The Expected Energy Not Served (EENS) in MWh/year.

### Solution & Step-by-Step Marking Breakdown:

1. **Construct COPT (5 Marks):**
   Total Capacity $= 4 \times 50 = 200\text{ MW}$.
   - $P(0\text{ out}, 200\text{ MW avail}) = \binom{4}{0} (0.96)^4 (0.04)^0 = 0.849347$. (1 Mark)
   - $P(1\text{ out}, 150\text{ MW avail}) = \binom{4}{1} (0.96)^3 (0.04)^1 = 4 \times 0.884736 \times 0.04 = 0.141558$. (1 Mark)
   - $P(2\text{ out}, 100\text{ MW avail}) = \binom{4}{2} (0.96)^2 (0.04)^2 = 6 \times 0.9216 \times 0.0016 = 0.008847$. (1 Mark)
   - $P(3\text{ out}, 50\text{ MW avail}) = \binom{4}{3} (0.96)^1 (0.04)^3 = 4 \times 0.96 \times 0.000064 = 0.000246$. (1 Mark)
   - $P(4\text{ out}, 0\text{ MW avail}) = \binom{4}{4} (0.96)^0 (0.04)^4 = 0.000003$. (1 Mark)

2. **Calculate LOLE (5 Marks):**
   - **Load Interval 1 ($180\text{ MW}, 2000\text{ hrs}$):**
     Outages $> 200 - 180 = 20\text{ MW}$ (i.e. $\ge 1$ unit out, Available $< 180\text{ MW}$):
     $P_{loss, 1} = P(1\text{ out}) + P(2\text{ out}) + P(3\text{ out}) + P(4\text{ out}) = 1 - 0.849347 = 0.150653$.
     $\text{LOLE}_1 = 0.150653 \times 2000 = 301.306\text{ hours}$. (2 Marks)

   - **Load Interval 2 ($120\text{ MW}, 4000\text{ hrs}$):**
     Outages $> 200 - 120 = 80\text{ MW}$ (i.e. $\ge 2$ units out, Available $< 120\text{ MW}$):
     $P_{loss, 2} = P(2\text{ out}) + P(3\text{ out}) + P(4\text{ out}) = 0.008847 + 0.000246 + 0.000003 = 0.009096$.
     $\text{LOLE}_2 = 0.009096 \times 4000 = 36.384\text{ hours}$. (1.5 Marks)

   - **Load Interval 3 ($80\text{ MW}, 2760\text{ hrs}$):**
     Outages $> 200 - 80 = 120\text{ MW}$ (i.e. $\ge 3$ units out, Available $< 80\text{ MW}$):
     $P_{loss, 3} = P(3\text{ out}) + P(4\text{ out}) = 0.000246 + 0.000003 = 0.000249$.
     $\text{LOLE}_3 = 0.000249 \times 2760 = 0.687\text{ hours}$. (1.5 Marks)

   - **Total LOLE** $= 301.306 + 36.384 + 0.687 = 338.38\text{ hours/year}$.

3. **Calculate EENS (5 Marks):**
   - **Interval 1 ($180\text{ MW}$ load):**
     - 1 out ($150\text{ MW}$ avail): Unserved $= 180 - 150 = 30\text{ MW}$. Energy $= 0.141558 \times 30 \times 2000 = 8493.48\text{ MWh}$.
     - 2 out ($100\text{ MW}$ avail): Unserved $= 180 - 100 = 80\text{ MW}$. Energy $= 0.008847 \times 80 \times 2000 = 1415.52\text{ MWh}$.
     - 3 out ($50\text{ MW}$ avail): Unserved $= 180 - 50 = 130\text{ MW}$. Energy $= 0.000246 \times 130 \times 2000 = 63.96\text{ MWh}$.
     - 4 out ($0\text{ MW}$ avail): Unserved $= 180\text{ MW}$. Energy $= 0.000003 \times 180 \times 2000 = 1.08\text{ MWh}$.
     - Subtotal 1 $= 10,074.04\text{ MWh}$. (2.5 Marks)

   - **Interval 2 ($120\text{ MW}$ load):**
     - 2 out ($100\text{ MW}$ avail): Unserved $= 120 - 100 = 20\text{ MW}$. Energy $= 0.008847 \times 20 \times 4000 = 707.76\text{ MWh}$.
     - 3 out ($50\text{ MW}$ avail): Unserved $= 120 - 50 = 70\text{ MW}$. Energy $= 0.000246 \times 70 \times 4000 = 68.88\text{ MWh}$.
     - 4 out ($0\text{ MW}$ avail): Unserved $= 120\text{ MW}$. Energy $= 0.000003 \times 120 \times 4000 = 1.44\text{ MWh}$.
     - Subtotal 2 $= 778.08\text{ MWh}$. (1.5 Marks)

   - **Interval 3 ($80\text{ MW}$ load):**
     - 3 out ($50\text{ MW}$ avail): Unserved $= 80 - 50 = 30\text{ MW}$. Energy $= 0.000246 \times 30 \times 2760 = 20.37\text{ MWh}$.
     - 4 out ($0\text{ MW}$ avail): Unserved $= 80\text{ MW}$. Energy $= 0.000003 \times 80 \times 2760 = 0.66\text{ MWh}$.
     - Subtotal 3 $= 21.03\text{ MWh}$. (1 Mark)

   - **Total EENS** $= 10,074.04 + 778.08 + 21.03 = 10,873.15\text{ MWh/year}$.
