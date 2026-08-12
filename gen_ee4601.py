import os

base_path = r"C:\Users\sriph\Downloads\EED Material\Departmental_Electives\EE4601_Energy_Management_and_Audit"
os.makedirs(base_path, exist_ok=True)

student_notes_path = os.path.join(base_path, "EE4601_Student_Notes.md")
teacher_guide_path = os.path.join(base_path, "EE4601_Teacher_Guide.md")

student_notes_content = """# EE4601: Energy Management and Audit — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE4601  
**Course Title:** Energy Management and Audit  
**Target Audience:** Final Year Undergraduate Electrical Engineering Students (Departmental Elective IV)  
**Prerequisites:** EE1011 Basic Electrical Circuits, EE2021 DC Machines & Transformers, EE2031 Power System Generation & Transmission, EE3011 Power Electronics  

---

# Module 1: General Energy Management Principles, Energy Scenario & Audit Methodology

## 1.1 Global & National Energy Scenario
Energy is the fundamental driver of industrial development and economic growth. Energy security, cost minimization, and environmental decarbonization require systematic management of energy consumption.

### 1.1.1 Energy Intensity & Energy Elasticity
- **Energy Intensity:** The ratio of total primary energy consumption to Gross Domestic Product (GDP):
  $$\\text{Energy Intensity} = \\frac{\\text{Total Energy Consumption (toe or kWh)}}{\\text{GDP (USD or INR)}}$$
  A decreasing energy intensity indicates that an economy is becoming more energy-efficient per unit of economic output.
- **Energy Elasticity:** The percentage change in energy consumption required to achieve a 1% change in GDP growth:
  $$\\epsilon_E = \\frac{\\% \\Delta \\text{Energy Consumption}}{\\% \\Delta \\text{GDP}}$$

### 1.1.2 The Energy Conservation Act (2001) & Bureau of Energy Efficiency (BEE)
In India, the Energy Conservation Act (2001) established the Bureau of Energy Efficiency (BEE) under the Ministry of Power. Key regulatory mechanisms include:
1. **Designated Consumers (DCs):** Energy-intensive industries (Steel, Cement, Aluminum, Fertilizers, Thermal Power Plants, Textiles, Railways) mandated to conduct periodic energy audits and appoint certified energy managers.
2. **Perform, Achieve and Trade (PAT) Scheme:** A market-based regulatory mechanism where DCs receive Specific Energy Consumption (SEC) reduction targets. DCs exceeding targets earn Energy Saving Certificates (ESCerts), which can be traded with underachieving DCs.
3. **Standards & Labeling (S&L):** Star rating schemes for appliances (Transformers, Motors, Air Conditioners, Refrigerators) to promote market transformation toward high-efficiency equipment.

---

## 1.2 First-Principles Physics & Thermodynamic Laws of Energy Management

Energy management is grounded in the First and Second Laws of Thermodynamics.

### 1.2.1 First Law Analysis — Energy Conservation & Material Balance
The First Law of Thermodynamics states that energy can neither be created nor destroyed, only converted from one form to another:
$$\\sum E_{\\text{in}} = \\sum E_{\\text{out}} + \\sum E_{\\text{stored}}$$

Under steady-state operating conditions for an industrial control volume:
$$Q_{\\text{in}} + W_{\\text{in}} + \\sum m_i h_i = Q_{\\text{loss}} + W_{\\text{out}} + \\sum m_e h_e$$
where:
- $m_i, m_e$ are inlet and exit mass flow rates (kg/s)
- $h_i, h_e$ are specific enthalpies (kJ/kg)
- $Q, W$ are heat transfer rate and mechanical/electrical work transfer rate (kW)

#### Sankey Diagram Representation:
A Sankey diagram visually quantifies energy flows, where branch width is directly proportional to energy throughput rate.

```
[ Primary Energy Input: 100% (Fuel / Electrical) ]
       │
       ├─────────────────────────► Useful Energy Output (65%)
       ├─────────────────────────► Flue Gas Stack Loss (18%)
       ├─────────────────────────► Radiation & Convection Loss (7%)
       ├─────────────────────────► Cooling Water Waste Heat (6%)
       └─────────────────────────► Unaccounted Auxiliary Loss (4%)
```

### 1.2.2 Second Law Analysis — Exergy & Quality of Energy
While the First Law focuses on energy quantity, the Second Law introduces energy quality (exergy). Exergy $X$ represents the maximum theoretical useful work obtainable from an energy flow as it comes to equilibrium with a reference environment ($T_0, P_0$).

- **Exergy of Heat Transfer:**
  $$X_Q = Q \\left( 1 - \\frac{T_0}{T} \\right)$$
  where $T$ is the absolute temperature at which heat $Q$ is transferred, and $T_0$ is the ambient reference temperature (298 K).
- **Exergy Destruction (Gouy-Stodola Theorem):**
  $$X_{\\text{destroyed}} = T_0 S_{\\text{gen}} \\ge 0$$
  where $S_{\\text{gen}}$ is the rate of entropy generation within the process boundary due to irreversibilities (friction, throttling, finite temperature difference heat transfer, electrical resistance).

---

## 1.3 Energy Audit Methodology & Diagnostic Instrumentation

An Energy Audit is a systematic evaluation of energy flows within a facility to identify opportunities for energy savings without reducing productivity, product quality, or safety.

### 1.3.1 Classification of Energy Audits
1. **Preliminary Energy Audit (Walk-through Audit):**
   - Duration: 1 to 2 days.
   - Objectives: Estimate baseline energy consumption, identify obvious wastage, prioritize high-potential areas for detailed investigation.
2. **Detailed Energy Audit (Diagnostic Audit):**
   - Duration: Weeks to months.
   - Objectives: Comprehensive monitoring, mass and energy balance calculations, precise economic payback evaluation (NPV, IRR), engineering specification for efficiency retrofits.

### 1.3.2 Standard 10-Step Energy Audit Methodology

```mermaid
flowchart TD
    A[Step 1: Phase 1 Pre-Audit - Scope & Team Alignment] --> B[Step 2: Historical Energy Data Collection & Utility Analysis]
    B --> C[Step 3: Site Walk-Through & Preliminary Inspection]
    C --> D[Step 4: Phase 2 Detailed Audit - Field Monitoring & Instrumentation]
    D --> E[Step 5: Process Flow Charting & Mass-Energy Balance]
    E --> F[Step 6: Energy Efficiency Option Generation & System Optimization]
    F --> G[Step 7: Technical & Economic Evaluation NPV/IRR/Payback]
    G --> H[Step 8: Phase 3 Post-Audit - Comprehensive Audit Report Presentation]
    H --> I[Step 9: Implementation of Energy Conservation Measures ECMs]
    I --> J[Step 10: Measurement & Verification M&V & Periodic Monitoring]
```

### 1.3.3 Portable Diagnostic Instruments
1. **Three-Phase Power Analyzer:** Measures line voltages, phase currents, active power ($P$), reactive power ($Q$), apparent power ($S$), power factor ($\cos\\phi$), harmonics (THD up to 50th order), and transients.
2. **Ultrasonic Leak Detector:** Detects high-frequency acoustic emissions (30–40 kHz) generated by compressed air/steam leaks, converting them to audible frequencies.
3. **Flue Gas Analyzer:** Measures concentration of $\\text{O}_2$, $\\text{CO}$, $\\text{CO}_2$, $\\text{SO}_x$, $\\text{NO}_x$, and stack gas temperature to calculate boiler combustion efficiency.
4. **Thermal Imager (Infrared Thermography):** Captures surface temperature profiles to detect insulation degradation, electrical contact hot spots, and refractory wall lining failures.
5. **Vane/Hot-Wire Anemometer & Pitot Tube:** Measures fluid and duct air flow velocities for HVAC and fan performance evaluation.
6. **Digital Lux Meter:** Measures illuminance levels ($\text{lux} = \text{lumens/m}^2$) to assess lighting design compliance.

---

# Module 2: Electrical System Energy Optimization

## 2.1 Power Factor Improvement & Maximum Demand Control

### 2.1.1 Physics of Low Power Factor & System Impacts
In AC systems, inductive loads (induction motors, transformers, arc furnaces) absorb magnetizing reactive power $Q = V I \sin\phi$. Operating at a low lagging power factor ($\cos\phi$) increases line current $I = \frac{P}{\sqrt{3} V_L \cos\phi}$ for a given active power $P$, leading to:
- High $I^2 R$ distribution copper losses in cables, transformers, and switchgear.
- Increased voltage drop $\Delta V \approx I (R \cos\phi + X \sin\phi)$.
- Excessive KVA loading on utility supply, triggering Maximum Demand (MD) penalty surcharges.

### 2.1.2 Mathematical Derivation of Capacitor Rating for PF Correction
To raise the power factor of a 3-phase load $P$ (kW) from $\cos\phi_1$ lagging to $\cos\phi_2$ lagging:

Initial reactive power:
$$Q_1 = P \tan\phi_1$$

Target reactive power:
$$Q_2 = P \tan\phi_2$$

Required capacitive reactive power compensation $Q_c$ (kVAR):
$$Q_c = Q_1 - Q_2 = P ( \tan\phi_1 - \tan\phi_2 )$$

For a delta-connected capacitor bank across line voltage $V_L$:
$$Q_c = 3 V_L I_{c,\text{phase}} = 3 V_L (2\pi f C_{\Delta} V_L) = 3 (2\pi f C_{\Delta} V_L^2)$$

$$\implies C_{\Delta} = \frac{Q_c}{3 \cdot 2\pi f V_L^2} \quad \text{[Farads/phase]}$$

For a star-connected capacitor bank ($V_{\text{phase}} = V_L / \sqrt{3}$):
$$C_{Y} = \frac{Q_c}{2\pi f V_L^2} = 3 C_{\Delta}$$

```
   LOAD POWER FACTOR VECTOR DIAGRAM
   
   V (Voltage Reference)
   ▲
   │    \ 
   │     \  S1 (Initial Apparent Power)
   │      \ 
   │   θ1  \ ────► Qc (Capacitive kVAR Added)
   │─────────\──────┐
   │   θ2     \ S2  │ Q2 (Target Reactive Power)
   │───────────\────┘
   └────────────┴─────────────► P (Active Power kW)
              Q1 (Initial Reactive Power)
```

### 2.1.3 Maximum Demand (MD) Control & Peak Shaving
Utility billing structures charge industrial consumers based on two parts:
1. **Energy Charge (kWh):** Direct consumption of active energy.
2. **Maximum Demand Charge (kVA):** Highest average power demand integrated over 15-minute or 30-minute demand intervals during the billing cycle.

#### Demand Control Strategies:
- **Automatic Demand Controllers (ADC):** Tripping non-essential loads (pumps, fans, chiller units) when predictive demand algorithms project an interval limit breach.
- **Load Shifting / Peak Shaving:** Rescheduling heavy batch processes to off-peak night hours when tariff rates are lower (Time-of-Day / ToD tariffs).

---

## 2.2 Energy Efficient Transformers & Loading Optimization

Transformers operate continuously. Optimizing their efficiency yields significant cumulative energy savings.

### 2.2.1 Loss Breakdown & Optimal Loading Derivation
Total transformer loss at load fraction $\alpha = \frac{S}{S_{\text{rated}}}$:
$$P_{\text{loss}}(\alpha) = P_0 + \alpha^2 P_k$$
where:
- $P_0$ = Core / No-load loss (hysteresis + eddy current), independent of load.
- $P_k$ = Full-load copper loss ($I^2 R$) at rated kVA ($S_{\text{rated}}$).

Transformer efficiency $\eta(\alpha)$ at power factor $\cos\phi$:
$$\eta(\alpha) = \frac{\alpha S_{\text{rated}} \cos\phi}{\alpha S_{\text{rated}} \cos\phi + P_0 + \alpha^2 P_k}$$

To find the load ratio $\alpha_{\text{opt}}$ that yields maximum efficiency, maximize $\eta(\alpha)$ by setting $\frac{d\eta}{d\alpha} = 0$:
$$\frac{d}{d\alpha} \left[ \frac{\alpha S_{\text{rated}} \cos\phi}{\alpha S_{\text{rated}} \cos\phi + P_0 + \alpha^2 P_k} \right] = 0$$

Simplifying the numerator derivative yields:
$$P_0 - \alpha^2 P_k = 0 \implies \alpha_{\text{opt}} = \sqrt{\frac{P_0}{P_k}}$$

**Key Principle:** Maximum transformer efficiency occurs when the variable copper losses equal the constant core losses ($\alpha^2 P_k = P_0$).

---

## 2.3 Energy Efficient Motors (EEM) & Variable Frequency Drives (VFD)

Electric motors consume over 70% of total industrial electrical energy.

### 2.3.1 Efficiency Classifications (IEC 60034-30-1)
- **IE1:** Standard Efficiency
- **IE2:** High Efficiency
- **IE3:** Premium Efficiency (uses higher active materials, thinner silicon steel laminations, optimized copper slot fill factor, reduced air gap tolerances)
- **IE4:** Super Premium Efficiency (utilizes permanent magnet synchronous or synchronous reluctance technology)

### 2.3.2 Affinity Laws & Energy Savings Derivation for Centrifugal Loads
For centrifugal pumps, fans, and blowers, fluid dynamic parameters obey the Affinity Laws with rotational speed $N$:

1. Flow rate: $Q \propto N \implies \frac{Q_1}{Q_2} = \frac{N_1}{N_2}$
2. Head / Pressure: $H \propto N^2 \implies \frac{H_1}{H_2} = \left(\frac{N_1}{N_2}\right)^2$
3. Mechanical Shaft Power: $P \propto N^3 \implies \frac{P_1}{P_2} = \left(\frac{N_1}{N_2}\right)^3$

#### Mathematical Proof of VFD Energy Savings vs Throttling Valve:
Consider reducing flow rate $Q$ to 80% ($0.8 Q_{\text{rated}}$):
- **Throttling Valve Control:** Motor operates at 100% speed ($N_1$). Head increases due to system resistance curve. Power required drops marginally to ~88–90%.
- **VFD Speed Control:** Motor speed drops to 80% ($N_2 = 0.8 N_1$). The required mechanical power becomes:
  $$P_2 = P_1 \cdot \left(\frac{0.8 N_1}{N_1}\right)^3 = 0.512 P_1 = 51.2\% P_1$$

**Energy Savings:** Speed reduction by 20% yields a **48.8% reduction in power consumption**.

---

## 2.4 Energy Efficient Lighting Systems

### 2.4.1 Key Photometric Definitions
- **Luminous Flux ($\Phi$):** Total light emitted by a source in lumens (lm).
- **Luminous Efficacy:** Ratio of luminous flux output to electrical power input ($\text{lm/W}$).
- **Illuminance ($E$):** Luminous flux falling per unit surface area ($\text{lux} = \text{lm/m}^2$).
- **Color Rendering Index (CRI):** Quantitative measure of a light source's ability to reveal the colors of objects faithfully (0–100 scale).

### 2.4.2 Lighting Design Calculation — Room Index & Utilization Factor Method
Required number of lamps $N_L$ for an industrial floor:
$$N_L = \frac{E \times A}{E_{\text{lamp}} \times UF \times MF}$$
where:
- $E$ = Required illuminance level (lux)
- $A$ = Working area ($m^2$)
- $E_{\text{lamp}}$ = Luminous output per lamp (lumens)
- $UF$ = Utilization Factor (depends on room geometry and surface reflectances)
- $MF$ = Maintenance Factor / Light Loss Factor (typically 0.7–0.8)

**Room Index ($RI$):**
$$RI = \frac{L \times W}{H_m (L + W)}$$
where $L, W$ are length and width, and $H_m$ is the mounting height of luminaires above the work plane.

---

# Module 3: Thermal & Industrial Energy Systems

## 3.1 Boilers, Furnaces & Waste Heat Recovery Systems

### 3.1.1 Boiler Efficiency Calculations (ASME PTC 4.1)

#### Method 1: Direct Method (Input-Output Method)
$$\eta_{\text{direct}} = \frac{Q_{\text{output}}}{Q_{\text{input}}} \times 100 = \frac{m_s (h_s - h_{fw})}{m_f \times GCV} \times 100$$
where:
- $m_s$ = Mass flow rate of steam generated (kg/h)
- $h_s$ = Specific enthalpy of steam (kJ/kg)
- $h_{fw}$ = Specific enthalpy of feed water (kJ/kg)
- $m_f$ = Mass flow rate of fuel consumed (kg/h)
- $GCV$ = Gross Calorific Value of fuel (kJ/kg)

#### Method 2: Indirect Method (Heat Loss Method)
The indirect method quantifies individual heat losses as a percentage of fuel energy input:
$$\eta_{\text{indirect}} = 100 - (L_1 + L_2 + L_3 + L_4 + L_5 + L_6 + L_7 + L_8)$$

**Loss Components:**
1. $L_1$: Dry flue gas loss (sensible heat carried away by stack gas):
   $$L_1 = \frac{m \cdot C_p \cdot (T_g - T_a)}{GCV} \times 100$$
2. $L_2$: Loss due to hydrogen in fuel forming water vapor:
   $$L_2 = \frac{9 H_2 \left[ 584 + C_{ps} (T_g - T_a) \right]}{GCV} \times 100$$
3. $L_3$: Loss due to moisture present in fuel.
4. $L_4$: Loss due to moisture in combustion air.
5. $L_5$: Loss due to incomplete combustion forming carbon monoxide (CO).
6. $L_6$: Radiation and convection losses from boiler casing surface.
7. $L_7$: Unburnt carbon loss in fly ash.
8. $L_8$: Unburnt carbon loss in bottom ash.

### 3.1.2 Waste Heat Recovery (WHR) Equipment
- **Economizer:** Recovers heat from exhaust flue gas to preheat boiler feed water. Preheating feed water by $6^\circ\text{C}$ improves boiler efficiency by ~1%.
- **Air Preheater (APH):** Preheats combustion air using flue gas exhaust.
- **Recuperators & Regenerators:** Metallic or ceramic heat exchangers used in high-temperature furnaces to preheat combustion air.

---

## 3.2 HVAC, Refrigeration & Compressed Air Systems

### 3.2.1 Performance Metrics for HVAC & Refrigeration Systems
- **Coefficient of Performance (COP):**
  $$\text{COP} = \frac{Q_{\text{refrigeration (kW)}}}{W_{\text{electrical input (kW)}}}$$
- **Specific Energy Consumption (SEC):**
  $$\text{SEC} = \frac{\text{Power Input (kW)}}{\text{Tons of Refrigeration (TR)}} = \frac{3.516}{\text{COP}} \quad [\text{kW/TR}]$$
  *(Note: 1 TR = 3.516 kW of cooling capacity = 12,000 BTU/h)*.

### 3.2.2 Compressed Air System Optimization
Compressed air is one of the most expensive utility mediums; only ~10–15% of electrical energy input is converted into useful pneumatic work, while the remaining 85–90% is converted into heat.

#### Key Optimization Measures:
1. **Air Leakage Reduction:** Leakage rate calculation by receiver pressure drop test:
   $$\text{Leakage Flow } Q_L = \frac{V_r \times (P_1 - P_2)}{P_a \times T} \quad [\text{m}^3/\text{min}]$$
   where $V_r$ = receiver volume ($m^3$), $P_1, P_2$ = initial/final pressures (bar abs), $P_a$ = atmospheric pressure (1.013 bar abs), $T$ = time duration (min).
2. **Suction Air Temperature Reduction:** Taking suction air from a cool outdoor location increases air density. Every $3^\circ\text{C}$ drop in intake air temperature reduces compressor energy consumption by 1%.
3. **Operating Pressure Reduction:** Reducing system header delivery pressure by 1 bar reduces compressor power consumption by ~6–10%.

---

# Module 4: Energy Economics, Financial Evaluation & ESCO Models

## 4.1 Time Value of Money & Financial Metrics

Energy conservation retrofits require capital expenditure (CAPEX). Evaluating project viability requires discounting future operational savings (OPEX reduction).

### 4.1.1 Discounting Formulas
- **Future Value ($FV$) of Present Capital ($PV$) at interest rate $i$ over $n$ years:**
  $$FV = PV (1 + i)^n$$
- **Present Value ($PV$) of Future Cash Flow ($CF_t$):**
  $$PV = \frac{CF_t}{(1 + i)^t}$$

### 4.1.2 Simple Payback Period (SPP) vs Discounted Payback Period (DPP)
$$\text{SPP} = \frac{\text{Initial Capital Expenditure } (I_0)}{\text{Annual Net Cash Savings } (S)}$$
*(Disadvantage: Ignores the time value of money and cash flows beyond the payback period).*

### 4.1.3 Net Present Value (NPV)
$$NPV = \sum_{t=1}^{n} \frac{CF_t}{(1 + k)^t} - I_0$$
where $k$ is the hurdle rate / cost of capital.
- If $NPV > 0$, the energy project is economically viable.
- If $NPV = 0$, the project yields exactly the required rate of return $k$.

### 4.1.4 Internal Rate of Return (IRR)
The discount rate $r$ at which the Net Present Value equals zero:
$$\sum_{t=1}^{n} \frac{CF_t}{(1 + r)^t} - I_0 = 0$$

If $IRR > k$ (hurdle rate), the project is accepted.

---

## 4.2 Energy Performance Contracting & ESCO Models

Energy Service Companies (ESCOs) deploy capital and engineering retrofits under turnkey performance contracts.

```
                  ESCO CONTRACTUAL MODELS
                  
    ┌───────────────────────────────┐   ┌───────────────────────────────┐
    │     SHARED SAVINGS MODEL      │   │    GUARANTEED SAVINGS MODEL   │
    ├───────────────────────────────┤   ├───────────────────────────────┤
    │ ESCO finances CAPEX & bears   │   │ Host Facility finances CAPEX  │
    │ credit/financial risk.        │   │ through bank loan.            │
    │ Cost savings split between    │   │ ESCO guarantees energy performance│
    │ ESCO & Host based on ratio.   │   │ & covers shortfall if unmet.  │
    └───────────────────────────────┘   └───────────────────────────────┘
```

---

# Module 5: Comprehensive Solved Industrial Numericals

## Numerical 1: Power Factor Correction & Economic Payback
**Problem Statement:**  
An industrial plant consumes an active power load of $800\text{ kW}$ at a power factor of $0.72$ lagging from a $415\text{ V}, 50\text{ Hz}, 3\text{--phase}$ supply. The utility tariff includes:
- Energy Charge: $\text{INR } 7.50/\text{kWh}$
- Maximum Demand Charge: $\text{INR } 500/\text{kVA/month}$
Calculate:
1. Required capacitor bank rating (kVAR) to raise the power factor to $0.98$ lagging.
2. Monthly savings in Maximum Demand charges.
3. Capacitance per phase in $\mu\text{F}$ if the capacitor bank is delta-connected.
4. Simple payback period if the total installed cost of the capacitor system is $\text{INR } 3,500/\text{kVAR}$.

### Solution:

#### Step 1: Calculate initial and target reactive power
Initial power factor angle:
$$\theta_1 = \arccos(0.72) = 43.95^\circ \implies \tan\theta_1 = \tan(43.95^\circ) = 0.9639$$

Initial reactive power:
$$Q_1 = P \tan\theta_1 = 800 \times 0.9639 = 771.12\text{ kVAR}$$

Target power factor angle:
$$\theta_2 = \arccos(0.98) = 11.48^\circ \implies \tan\theta_2 = \tan(11.48^\circ) = 0.2031$$

Target reactive power:
$$Q_2 = P \tan\theta_2 = 800 \times 0.2031 = 162.48\text{ kVAR}$$

#### Step 2: Required Capacitor Bank Rating ($Q_c$)
$$Q_c = Q_1 - Q_2 = 771.12 - 162.48 = 608.64\text{ kVAR}$$

#### Step 3: Monthly Maximum Demand Savings
Initial Maximum Demand ($S_1$):
$$S_1 = \frac{P}{\cos\theta_1} = \frac{800}{0.72} = 1111.11\text{ kVA}$$

New Maximum Demand ($S_2$):
$$S_2 = \frac{P}{\cos\theta_2} = \frac{800}{0.98} = 816.33\text{ kVA}$$

Reduction in Maximum Demand:
$$\Delta S = S_1 - S_2 = 1111.11 - 816.33 = 294.78\text{ kVA}$$

Monthly Demand Charge Savings:
$$\text{Monthly Savings} = 294.78\text{ kVA} \times \text{INR } 500/\text{kVA} = \text{INR } 147,390/\text{month}$$

Annual Savings:
$$\text{Annual Savings} = 147,390 \times 12 = \text{INR } 1,768,680/\text{year}$$

#### Step 4: Delta-Connected Capacitance per Phase
$$Q_c = 608.64\text{ kVAR} = 608,640\text{ VAR}$$

$$Q_c = 3 \times 2\pi f \times C_{\Delta} \times V_L^2$$

$$C_{\Delta} = \frac{608,640}{3 \times 2\pi \times 50 \times 415^2} = \frac{608,640}{3 \times 314.159 \times 172,225} = \frac{608,640}{162,310,250} = 3.75 \times 10^{-3}\text{ F} = 3750\text{ }\mu\text{F/phase}$$

#### Step 5: Capital Investment & Payback Period
$$\text{Total Capital Cost} = 608.64\text{ kVAR} \times \text{INR } 3,500/\text{kVAR} = \text{INR } 2,130,240$$

$$\text{Simple Payback Period (SPP)} = \frac{\text{Capital Cost}}{\text{Annual Savings}} = \frac{2,130,240}{1,768,680} = 1.204\text{ years } \approx 14.5\text{ months}$$

$\blacksquare$

---

## Numerical 2: Boiler Efficiency by Indirect Method (ASME PTC 4.1)
**Problem Statement:**  
A coal-fired boiler operating in a power plant provides the following test data:
- Ultimate analysis of coal: $\text{C} = 60\\%$, $\text{H}_2 = 4\\%$, $\text{O}_2 = 5\\%$, $\text{Moisture} = 8\\%$, $\text{Ash} = 23\\%$.
- Gross Calorific Value (GCV) of coal = $20,000\text{ kJ/kg}$.
- Flue gas temperature ($T_g$) = $180^\circ\text{C}$, Ambient temperature ($T_a$) = $30^\circ\text{C}$.
- Flue gas analysis by volume: $\text{CO}_2 = 12\\%$, $\text{CO} = 0.5\\%$.
- Specific heat of dry flue gas ($C_p$) = $1.005\text{ kJ/kg}^\circ\text{C}$.
- Specific heat of superheated steam ($C_{ps}$) = $2.1\text{ kJ/kg}^\circ\text{C}$.
- Theoretical air required = $7.5\text{ kg air/kg coal}$.
- Actual mass of dry flue gas ($m$) = $11.2\text{ kg/kg coal}$.
- Radiation & convection loss ($L_6$) = $1.5\\%$.
Calculate the boiler efficiency using the Indirect Heat Loss Method.

### Solution:

#### Step 1: Dry Flue Gas Loss ($L_1$)
$$L_1 = \frac{m \cdot C_p \cdot (T_g - T_a)}{GCV} \times 100$$
$$L_1 = \frac{11.2 \times 1.005 \times (180 - 30)}{20,000} \times 100 = \frac{11.2 \times 1.005 \times 150}{20,000} \times 100 = \frac{1688.4}{20,000} \times 100 = 8.442\\%$$

#### Step 2: Loss due to Hydrogen in Fuel ($L_2$)
$$L_2 = \frac{9 \times H_2 \times \left[ 584 + C_{ps} (T_g - T_a) \right]}{GCV} \times 100$$
*(Note: $H_2$ is in fraction, so $4\\% = 0.04$)*
$$L_2 = \frac{9 \times 0.04 \times \left[ 584 + 2.1 \times (180 - 30) \right]}{20,000} \times 100 = \frac{0.36 \times [ 584 + 315 ]}{20,000} \times 100 = \frac{0.36 \times 899}{200} = 1.618\\%$$

#### Step 3: Loss due to Moisture in Fuel ($L_3$)
$$L_3 = \frac{M \times \left[ 584 + C_{ps} (T_g - T_a) \right]}{GCV} \times 100 = \frac{0.08 \times 899}{200} = 0.360\\%$$

#### Step 4: Loss due to Incomplete Combustion CO ($L_5$)
$$L_5 = \frac{\% \text{CO} \times \text{C}}{\% \text{CO}_2 + \% \text{CO}} \times \frac{5714}{GCV} \times 100$$
$$L_5 = \frac{0.5 \times 0.60}{12 + 0.5} \times \frac{5714}{20,000} \times 100 = \frac{0.30}{12.5} \times 28.57 = 0.024 \times 28.57 = 0.686\\%$$

#### Step 5: Total Heat Losses Summary
- Dry Flue Gas Loss ($L_1$) = $8.442\\%$
- Loss due to $H_2$ in fuel ($L_2$) = $1.618\\%$
- Loss due to moisture in fuel ($L_3$) = $0.360\\%$
- Loss due to incomplete CO ($L_5$) = $0.686\\%$
- Radiation & Convection Loss ($L_6$) = $1.500\\%$

$$\text{Total Loss } L_{\text{total}} = 8.442 + 1.618 + 0.360 + 0.686 + 1.500 = 12.606\\%$$

#### Step 6: Boiler Indirect Efficiency
$$\eta_{\text{indirect}} = 100 - L_{\text{total}} = 100 - 12.606 = 87.394\\% \approx 87.39\\%$$

$\blacksquare$

---

## Numerical 3: VFD Energy Savings Calculation for Centrifugal Pump
**Problem Statement:**  
A $45\text{ kW}$ rated centrifugal pump driven by an induction motor operates at full speed ($1450\text{ RPM}$) delivering a flow of $200\text{ m}^3/\text{hr}$ at a hydraulic head of $50\text{ meters}$. Motor efficiency is $92\\%$, and pump efficiency is $78\\%$. The system operates $6,000\text{ hours/year}$.  
Due to operational requirements, the required average flow profile is:
- $100\\%$ flow for $30\\%$ of operational hours.
- $70\\%$ flow for $70\\%$ of operational hours.

Compare annual energy consumption under:
1. Throttling valve control (Power drops to $82\\%$ of rated power at $70\\%$ flow).
2. VFD speed control (Affinity Laws apply, VFD efficiency = $96\\%$).
Determine the annual financial savings at electricity tariff $\text{INR } 8.00/\text{kWh}$.

### Solution:

#### Step 1: Hydraulic Power & Input Power at 100% Flow
$$P_{\text{hydraulic}} = \frac{\rho \cdot g \cdot Q \cdot H}{3600 \times 1000} = \frac{1000 \times 9.81 \times 200 \times 50}{3600 \times 1000} = 27.25\text{ kW}$$

Electrical power input at full flow ($100\\%$):
$$P_{\text{elec, 100}} = \frac{P_{\text{hydraulic}}}{\eta_{\text{pump}} \times \eta_{\text{motor}}} = \frac{27.25}{0.78 \times 0.92} = \frac{27.25}{0.7176} = 37.97\text{ kW}$$

Total operational hours = $6000\text{ hours}$.
- $100\\%$ flow duration = $0.30 \times 6000 = 1800\text{ hours}$.
- $70\\%$ flow duration = $0.70 \times 6000 = 4200\text{ hours}$.

#### Step 2: Option A — Throttling Valve Control
- At $100\\%$ flow ($1800\text{ hrs}$): $P = 37.97\text{ kW}$
- At $70\\%$ flow ($4200\text{ hrs}$): $P_{\text{throttle}} = 0.82 \times 37.97 = 31.135\text{ kW}$

Annual energy consumption under Throttling:
$$E_{\text{throttle}} = (37.97 \times 1800) + (31.135 \times 4200) = 68,346 + 130,767 = 199,113\text{ kWh/year}$$

#### Step 3: Option B — VFD Speed Control
- At $100\\%$ flow ($1800\text{ hrs}$):  
  Including VFD efficiency ($96\\%$):
  $$P_{\text{VFD, 100}} = \frac{37.97}{0.96} = 39.55\text{ kW}$$

- At $70\\%$ flow ($4200\text{ hrs}$):  
  Using Affinity Law ($P \propto N^3$):
  $$P_{\text{shaft, 70}} = P_{\text{shaft, 100}} \times (0.7)^3 = 37.97 \times 0.343 = 13.024\text{ kW}$$
  Including VFD efficiency:
  $$P_{\text{VFD, 70}} = \frac{13.024}{0.96} = 13.567\text{ kW}$$

Annual energy consumption under VFD control:
$$E_{\text{VFD}} = (39.55 \times 1800) + (13.567 \times 4200) = 71,190 + 56,981 = 128,171\text{ kWh/year}$$

#### Step 4: Savings & Economic Impact
Annual energy savings:
$$\Delta E = E_{\text{throttle}} - E_{\text{VFD}} = 199,113 - 128,171 = 70,942\text{ kWh/year}$$

Annual financial savings:
$$\text{Financial Savings} = 70,942\text{ kWh} \times \text{INR } 8.00/\text{kWh} = \text{INR } 567,536/\text{year}$$

$\blacksquare$

---

## Numerical 4: Financial NPV & IRR Evaluation of Energy Retrofit
**Problem Statement:**  
An ESCO proposes replacing a plant's existing inefficient chiller unit with an ultra-high efficiency magnetic bearing centrifugal chiller. The financial terms are:
- Initial Capital Expenditure ($I_0$) = $\text{INR } 4,500,000$.
- Annual Net Energy Cost Savings ($S_t$) = $\text{INR } 1,200,000/\text{year}$ for a project life of $5\text{ years}$.
- Annual Maintenance Expense ($M_t$) = $\text{INR } 100,000/\text{year}$.
- Hurdle rate / Discount rate ($k$) = $10\\%$.

Determine:
1. Net cash flow for each year.
2. Net Present Value (NPV) of the project.
3. Internal Rate of Return (IRR) of the investment.

### Solution:

#### Step 1: Net Annual Cash Flow
$$CF_t = \text{Savings } (S_t) - \text{Maintenance } (M_t) = 1,200,000 - 100,000 = \text{INR } 1,100,000/\text{year}$$

#### Step 2: NPV Calculation at k = 10%
$$NPV = \sum_{t=1}^{5} \frac{CF_t}{(1 + 0.10)^t} - I_0$$

Using Present Value Annuity Factor ($PVAF_{10\%, 5\text{ yrs}}$):
$$PVAF_{10\%, 5} = \frac{1 - (1+0.10)^{-5}}{0.10} = \frac{1 - 0.62092}{0.10} = 3.7908$$

$$PV_{\text{inflows}} = 1,100,000 \times 3.7908 = \text{INR } 4,169,880$$

$$NPV = 4,169,880 - 4,500,000 = -\text{INR } 330,120$$

*Result at 10%:* $NPV < 0$, project does not meet a 10% hurdle rate over 5 years.

#### Step 3: IRR Determination
Since $NPV < 0$ at 10%, the IRR is less than 10%. Let's test $r = 7\\%$ and $r = 6\\%$.

At $r = 7\\%$:
$$PVAF_{7\%, 5} = \frac{1 - (1.07)^{-5}}{0.07} = \frac{1 - 0.71299}{0.07} = 4.1002$$
$$PV_{\text{inflows, 7\%}} = 1,100,000 \times 4.1002 = 4,510,220$$
$$NPV_{7\%} = 4,510,220 - 4,500,000 = +\text{INR } 10,220$$

By linear interpolation between 7% and 10%:
$$IRR \approx 7\% + \left[ \frac{NPV_{7\%}}{NPV_{7\%} - NPV_{10\%}} \right] \times (10\% - 7\%)$$

$$IRR \approx 7\% + \left[ \frac{10,220}{10,220 - (-330,120)} \right] \times 3\% = 7\% + \left[ \frac{10,220}{340,340} \right] \times 3\% = 7\% + 0.09\% = 7.09\\%$$

$\blacksquare$

---

# Module 6: Industrial Case Studies

## 6.1 Cement Plant Energy Optimization Case Study
- **Process Overview:** Raw material grinding, pyroprocessing (rotary kiln & preheater), clinker cooling, and finish cement grinding.
- **Key Interventions:**
  1. Replacement of conventional ball mills with Vertical Roller Mills (VRM) for raw material grinding, saving 8–10 kWh/ton.
  2. Installation of Waste Heat Recovery Systems (WHRS) at preheater exhaust and clinker cooler exhaust, generating 10 MW of captive green power without fuel consumption.
  3. Slip power recovery system (SPRS) on kiln drive induction motors.
- **Results:** Specific Energy Consumption (SEC) dropped from 82 kWh/ton to 66 kWh/ton of cement, earning 14,500 ESCerts under the PAT scheme.

---
"""

with open(student_notes_path, "w", encoding="utf-8") as f:
    f.write(student_notes_content)

print(f"Created {student_notes_path} ({len(student_notes_content)} bytes)")

# Teacher Guide Content
teacher_guide_content = """# EE4601: Energy Management and Audit — Teacher's Pedagogical & Mastery Guide

---

## Course Metadata & Pedagogical Objectives
**Course Code:** EE4601  
**Title:** Energy Management and Audit  
**Credits:** 3 (L-T-P: 3-0-0)  
**Target Audience:** Final Year B.Tech Electrical Engineering  

### Core Instructional Objectives:
1. Impart quantitative understanding of global and national energy demand, policy frameworks (BEE, PAT), and regulatory standards.
2. Develop physical and mathematical mastery of energy conversion systems, Sankey diagrams, and exergy degradation principles.
3. Master electrical efficiency retrofits (PF correction, maximum demand control, transformer loading optimization, VFD affinity laws, energy-efficient motors, lighting design).
4. Rigorously evaluate thermal systems (boilers direct/indirect ASME PTC 4.1 efficiency, waste heat recovery, compressed air leakage, HVAC metrics).
5. Apply corporate financial decision analysis (NPV, IRR, Discounted Payback, ESCO shared/guaranteed savings models).

---

## 30-Lecture Detailed Delivery Plan

| Lecture # | Topic / Specific Sub-Topic | Primary Learning Objective | Core Equations / Concepts | Instructional Strategy & Media |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | Energy Scenario & National Policies | Understand global energy intensity and regulatory landscape | $\\text{Energy Intensity} = \\frac{\\text{Energy}}{\\text{GDP}}$ | Chalkboard & BEE Annual Report Data |
| **L02** | Energy Conservation Act 2001 & PAT | Analyze PAT scheme, DCs, and ESCerts trading | $SEC = \\frac{\\text{Toe}}{\\text{Production Ton}}$ | Policy Case Matrix & Slide Deck |
| **L03** | 1st Law Thermodynamics & Energy Balance | Derive mass and heat balance equations across control volumes | $\\sum E_{\\text{in}} = \\sum E_{\\text{out}}$ | Control Volume Diagrams & Sankey Plotting |
| **L04** | 2nd Law Thermodynamics & Exergy | Distinguish energy quantity vs quality & calculate exergy destruction | $X_Q = Q(1 - T_0/T)$ | Comparative Thermodynamic Examples |
| **L05** | Energy Audit Methodology | Master 10-step detailed diagnostic audit framework | Diagnostic workflow | Audit Process Flowcharts & Templates |
| **L06** | Audit Instrumentation | Select and calibrate portable diagnostic instruments | Field instruments | Hands-on Instrument Demos (Power Analyzer) |
| **L07** | Electrical Load Management & PF Physics | Analyze physical causes and financial penalties of low PF | $I = \\frac{P}{\\sqrt{3} V_L \\cos\\phi}$ | Phasor Analysis on Board |
| **L08** | Capacitor Bank Sizing Derivations | Derive exact $Q_c$ formulas for Delta/Star capacitor banks | $Q_c = P(\\tan\\phi_1 - \\tan\\phi_2)$ | Step-by-Step Board Derivation |
| **L09** | Harmonic Impacts on PF & Capacitors | Evaluate resonance between line inductance & capacitor banks | $f_{res} = \\frac{1}{2\\pi \\sqrt{L C}}$ | Frequency Spectrum Curves |
| **L10** | Maximum Demand (MD) Controllers | Formulate MD peak shaving and load shedding algorithms | 15-min integration window | Demand Profile Curve Simulation |
| **L11** | Transformer Loss Mechanics | Derive efficiency $\\eta(\\alpha)$ as function of load ratio $\\alpha$ | $P_{\\text{loss}} = P_0 + \\alpha^2 P_k$ | Efficiency vs Load Curve Plotting |
| **L12** | Optimal Transformer Sizing & Parallel Ops | Prove $\\alpha_{\\text{opt}} = \\sqrt{P_0 / P_k}$ for max efficiency | $\\alpha_{\\text{opt}} = \\sqrt{P_0 / P_k}$ | Comparative Worked Examples |
| **L13** | Energy Efficient Motors (IE1 - IE4) | Compare motor efficiency standards & active material design | Loss breakdown | Cut-away Motor Stator Diagrams |
| **L14** | Affinity Laws in Centrifugal Loads | Derive Affinity Laws ($P \\propto N^3$) for pumps and fans | $P_1 / P_2 = (N_1 / N_2)^3$ | Fluid Dynamic Equations Derivation |
| **L15** | VFD Control vs Throttling | Calculate exact power savings of VFD over valve throttling | Cubic affinity savings | Interactive VFD Speed-Power Graph |
| **L16** | Industrial Lighting Design | Calculate lux levels and room index using Utilization Factor | $N_L = \\frac{E A}{E_{\\text{lamp}} UF MF}$ | Photometric Layout Calculation |
| **L17** | Energy Efficient Lighting Tech | Compare LED vs Fluorescent/HID efficacy, CRI, and lifetime | Efficacy ($\text{lm/W}$) | Comparative Lighting Specs Sheet |
| **L18** | Boiler Efficiency — Direct Method | Calculate boiler efficiency using mass-energy steam input | $\\eta_{\\text{direct}} = \\frac{m_s(h_s - h_{fw})}{m_f GCV}$ | Steam Table Exercises |
| **L19** | Boiler Efficiency — Indirect Method I | Derive dry flue gas ($L_1$) and $H_2$ moisture losses ($L_2, L_3$) | ASME PTC 4.1 formulas | Combustion Stoichiometry Board Calculation |
| **L20** | Boiler Efficiency — Indirect Method II | Quantify incomplete combustion CO loss ($L_5$) & radiation losses | Loss summation | Complete Thermal Loss Balance Table |
| **L21** | Waste Heat Recovery (WHR) Systems | Analyze Economizers, APH, Recuperators, and WHR boilers | Heat exchanger balance | Thermal Process Integration Schematics |
| **L22** | HVAC & Refrigeration Metrics | Evaluate COP, EER, and Specific Energy Consumption ($\text{kW/TR}$) | $\\text{SEC} = \\frac{3.516}{\\text{COP}}$ | Refrigeration Cycle Pressure-Enthalpy |
| **L23** | Compressed Air Optimization | Calculate compressor air leakage rates & header pressure drop | $Q_L = \\frac{V_r (P_1 - P_2)}{P_a T}$ | Pneumatic System Piping Schematic |
| **L24** | Time Value of Money & Cash Flows | Formulate Present Value ($PV$) and Future Value ($FV$) equations | $PV = \\frac{CF_t}{(1+i)^t}$ | Financial Compound Tables |
| **L25** | Simple vs Discounted Payback Period | Evaluate project payback with and without hurdle rates | $SPP = \\frac{I_0}{S}$ | Comparative Financial Exercises |
| **L26** | Net Present Value (NPV) Analysis | Formulate multi-year NPV equations for energy retrofits | $NPV = \\sum \\frac{CF_t}{(1+k)^t} - I_0$ | Capital Budgeting Board Workspace |
| **L27** | Internal Rate of Return (IRR) | Calculate project IRR via linear interpolation methods | $NPV(r) = 0$ | Discount Rate Sensitivity Graphs |
| **L28** | ESCO Business Models | Compare Shared Savings vs Guaranteed Savings ESCO contracts | Risk allocation | Contractual Structure Flowcharts |
| **L29** | Industrial Case Study — Cement/Steel | Deep-dive audit analysis of a major cement production plant | SEC reduction | Process Flowchart & Audit Data Review |
| **L30** | Comprehensive Course Review | Review exam problem frameworks, audit reports, and syntheses | Whole syllabus | Interactive Question-Answer Session |

---

## Textbook Synthesis & Pedagogy Matrix
1. **Bureau of Energy Efficiency (BEE) Study Books (Books 1–4):** Primary reference for regulatory policies, Indian industrial standards, audit report formats, and thermal/electrical calculations.
2. **W.C. Turner & S. Doty, *Energy Management Handbook* (8th Ed.):** Excellent for HVAC, compressed air systems, waste heat recovery, and economic financial evaluations.
3. **Albert Thumann & W.J. Younger, *Handbook of Energy Audits*:** Key reference for field instrumentation calibration, lighting system design, and walk-through audit methodologies.
4. **W.R. Murphy & G. McKay, *Energy Management*:** Great source for First & Second Law thermodynamic analyses, exergy destruction, and chemical process heat integration.

---

## Student Misconception Diagnosis & Remediation Matrix

| Misconception | Physical / Mathematical Root Cause | Remediation Strategy |
| :--- | :--- | :--- |
| **1. Confusing Power Factor Correction with Active Power Reduction** | Students often believe adding capacitors reduces active power ($P$, kW) billed to the customer. | Emphasize that capacitors only supply *reactive power* ($Q$, kVAR) locally, leaving active work $P$ unchanged while reducing total line current $I$ and kVA demand. |
| **2. Assuming Throttling a Pump Saves Energy Proportionally to Flow** | Confusing fluid flow reduction with proportional power drop under valve throttling. | Show pump performance curves on board: Throttling increases friction head, shifting system curve upward, so power drops minimally (~10–12%) at 30% flow reduction. |
| **3. Equating 1st Law Efficiency to 2nd Law (Exergy) Efficiency** | Believing a process with high thermal energy balance (1st Law) is thermodynamically optimal. | Present waste heat example: Water at $50^\circ\text{C}$ contains high thermal energy quantity, but negligible exergy (work potential) relative to ambient at $30^\circ\text{C}$. |
| **4. Neglecting VFD Internal Losses at Rated Speed** | Assuming a VFD should remain inline even when motor operates at 100% rated speed continuously. | Explain that VFD inverter switching losses drop overall efficiency by ~2–4%. Recommend bypass contactors for sustained 100% speed operation. |

---

## Question Bank & Complete Step-by-Step Marking Rubrics

### Mid-Semester Examination 1 (Modules 1 & 2)

#### Question 1 (10 Marks):
An industrial facility operates a 3-phase, $415\text{ V}, 50\text{ Hz}$ load of $500\text{ kW}$ at $0.70$ lagging power factor.
1. Derive the capacitor bank kVAR required to improve the power factor to $0.95$ lagging. (5 Marks)
2. Determine the per-phase capacitance in $\mu\text{F}$ for star and delta connections. (5 Marks)

**Marking Rubric:**
- **Step 1:** Calculation of initial angle $\theta_1 = 45.57^\circ$, $\tan\theta_1 = 1.0202$, and target angle $\theta_2 = 18.19^\circ$, $\tan\theta_2 = 0.3287$. **(2 Marks)**
- **Step 2:** Computation of $Q_c = P (\tan\theta_1 - \tan\theta_2) = 500 (1.0202 - 0.3287) = 345.75\text{ kVAR}$. **(3 Marks)**
- **Step 3:** Delta connection capacitance calculation: $C_{\Delta} = \frac{345,750}{3 \times 2\pi \times 50 \times 415^2} = 2130\text{ }\mu\text{F}$. **(2.5 Marks)**
- **Step 4:** Star connection capacitance calculation: $C_Y = 3 C_{\Delta} = 6390\text{ }\mu\text{F}$. **(2.5 Marks)**

---

### End-Semester Examination (Comprehensive - 20 Marks)

#### Question 2 (20 Marks):
A manufacturing plant is considering replacing an old $100\text{ HP}$ ($74.6\text{ kW}$) standard induction motor (Efficiency = 88%) operating at 80% load for 5,000 hours/year with an IE3 Premium Efficiency motor (Efficiency = 94.5%).
- Existing motor load shaft power = $59.68\text{ kW}$.
- Cost of IE3 motor = $\text{INR } 350,000$. Installed labor cost = $\text{INR } 50,000$.
- Scrap buyback value of old motor = $\text{INR } 40,000$.
- Electricity tariff = $\text{INR } 7.50/\text{kWh}$.
- Hurdle rate = $12\\%$, Project life = $6\text{ years}$.

1. Calculate annual electrical energy savings (kWh/year) and annual financial savings (INR/year). (6 Marks)
2. Determine the net initial capital expenditure ($I_0$). (2 Marks)
3. Calculate the Simple Payback Period (SPP). (3 Marks)
4. Calculate the Net Present Value (NPV) at a 12% discount rate. ($PVAF_{12\%, 6} = 4.1114$). (5 Marks)
5. State whether the project should be accepted based on NPV criteria. (4 Marks)

**Marking Rubric:**
- **Step 1: Input Power Calculations:**  
  Existing motor input power $P_1 = \frac{59.68}{0.88} = 67.818\text{ kW}$.  
  IE3 motor input power $P_2 = \frac{59.68}{0.945} = 63.153\text{ kW}$. **(3 Marks)**
- **Step 2: Energy & Financial Savings:**  
  $\Delta P = 67.818 - 63.153 = 4.665\text{ kW}$.  
  Annual Energy Savings $\Delta E = 4.665 \times 5000 = 23,325\text{ kWh/year}$.  
  Annual Financial Savings $S = 23,325 \times 7.50 = \text{INR } 174,937.50/\text{year}$. **(3 Marks)**
- **Step 3: Net Initial Capital ($I_0$):**  
  $I_0 = 350,000 + 50,000 - 40,000 = \text{INR } 360,000$. **(2 Marks)**
- **Step 4: Simple Payback Period (SPP):**  
  $SPP = \frac{360,000}{174,937.50} = 2.058\text{ years } (\approx 24.7\text{ months})$. **(3 Marks)**
- **Step 5: NPV Calculation:**  
  $PV_{\text{inflows}} = 174,937.50 \times 4.1114 = \text{INR } 719,238$.  
  $NPV = 719,238 - 360,000 = +\text{INR } 359,238$. **(5 Marks)**
- **Step 6: Final Recommendation:**  
  Since $NPV = +\text{INR } 359,238 > 0$, the project is highly lucrative and must be accepted immediately. **(4 Marks)**

---
"""

with open(teacher_guide_path, "w", encoding="utf-8") as f:
    f.write(teacher_guide_content)

print(f"Created {teacher_guide_path} ({len(teacher_guide_content)} bytes)")
