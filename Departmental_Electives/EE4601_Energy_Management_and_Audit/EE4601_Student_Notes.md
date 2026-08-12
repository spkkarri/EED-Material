# EE4601: Energy Management and Audit — Comprehensive Student Lecture Notes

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
  $$\text{Energy Intensity} = \frac{\text{Total Energy Consumption (toe or kWh)}}{\text{GDP (USD or INR)}}$$
  A decreasing energy intensity indicates that an economy is becoming more energy-efficient per unit of economic output.
- **Energy Elasticity:** The percentage change in energy consumption required to achieve a 1% change in GDP growth:
  $$\epsilon_E = \frac{\% \Delta \text{Energy Consumption}}{\% \Delta \text{GDP}}$$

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
$$\sum E_{\text{in}} = \sum E_{\text{out}} + \sum E_{\text{stored}}$$

Under steady-state operating conditions for an industrial control volume:
$$Q_{\text{in}} + W_{\text{in}} + \sum m_i h_i = Q_{\text{loss}} + W_{\text{out}} + \sum m_e h_e$$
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
  $$X_Q = Q \left( 1 - \frac{T_0}{T} \right)$$
  where $T$ is the absolute temperature at which heat $Q$ is transferred, and $T_0$ is the ambient reference temperature (298 K).
- **Exergy Destruction (Gouy-Stodola Theorem):**
  $$X_{\text{destroyed}} = T_0 S_{\text{gen}} \ge 0$$
  where $S_{\text{gen}}$ is the rate of entropy generation within the process boundary due to irreversibilities (friction, throttling, finite temperature difference heat transfer, electrical resistance).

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
1. **Three-Phase Power Analyzer:** Measures line voltages, phase currents, active power ($P$), reactive power ($Q$), apparent power ($S$), power factor ($\cos\phi$), harmonics (THD up to 50th order), and transients.
2. **Ultrasonic Leak Detector:** Detects high-frequency acoustic emissions (30–40 kHz) generated by compressed air/steam leaks, converting them to audible frequencies.
3. **Flue Gas Analyzer:** Measures concentration of $\text{O}_2$, $\text{CO}$, $\text{CO}_2$, $\text{SO}_x$, $\text{NO}_x$, and stack gas temperature to calculate boiler combustion efficiency.
4. **Thermal Imager (Infrared Thermography):** Captures surface temperature profiles to detect insulation degradation, electrical contact hot spots, and refractory wall lining failures.
5. **Vane/Hot-Wire Anemometer & Pitot Tube:** Measures fluid and duct air flow velocities for HVAC and fan performance evaluation.
6. **Digital Lux Meter:** Measures illuminance levels ($	ext{lux} = 	ext{lumens/m}^2$) to assess lighting design compliance.

---

# Module 2: Electrical System Energy Optimization

## 2.1 Power Factor Improvement & Maximum Demand Control

### 2.1.1 Physics of Low Power Factor & System Impacts
In AC systems, inductive loads (induction motors, transformers, arc furnaces) absorb magnetizing reactive power $Q = V I \sin\phi$. Operating at a low lagging power factor ($\cos\phi$) increases line current $I = rac{P}{\sqrt{3} V_L \cos\phi}$ for a given active power $P$, leading to:
- High $I^2 R$ distribution copper losses in cables, transformers, and switchgear.
- Increased voltage drop $\Delta V pprox I (R \cos\phi + X \sin\phi)$.
- Excessive KVA loading on utility supply, triggering Maximum Demand (MD) penalty surcharges.

### 2.1.2 Mathematical Derivation of Capacitor Rating for PF Correction
To raise the power factor of a 3-phase load $P$ (kW) from $\cos\phi_1$ lagging to $\cos\phi_2$ lagging:

Initial reactive power:
$$Q_1 = P 	an\phi_1$$

Target reactive power:
$$Q_2 = P 	an\phi_2$$

Required capacitive reactive power compensation $Q_c$ (kVAR):
$$Q_c = Q_1 - Q_2 = P ( 	an\phi_1 - 	an\phi_2 )$$

For a delta-connected capacitor bank across line voltage $V_L$:
$$Q_c = 3 V_L I_{c,	ext{phase}} = 3 V_L (2\pi f C_{\Delta} V_L) = 3 (2\pi f C_{\Delta} V_L^2)$$

$$\implies C_{\Delta} = rac{Q_c}{3 \cdot 2\pi f V_L^2} \quad 	ext{[Farads/phase]}$$

For a star-connected capacitor bank ($V_{	ext{phase}} = V_L / \sqrt{3}$):
$$C_{Y} = rac{Q_c}{2\pi f V_L^2} = 3 C_{\Delta}$$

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
Total transformer loss at load fraction $lpha = rac{S}{S_{	ext{rated}}}$:
$$P_{	ext{loss}}(lpha) = P_0 + lpha^2 P_k$$
where:
- $P_0$ = Core / No-load loss (hysteresis + eddy current), independent of load.
- $P_k$ = Full-load copper loss ($I^2 R$) at rated kVA ($S_{	ext{rated}}$).

Transformer efficiency $\eta(lpha)$ at power factor $\cos\phi$:
$$\eta(lpha) = rac{lpha S_{	ext{rated}} \cos\phi}{lpha S_{	ext{rated}} \cos\phi + P_0 + lpha^2 P_k}$$

To find the load ratio $lpha_{	ext{opt}}$ that yields maximum efficiency, maximize $\eta(lpha)$ by setting $rac{d\eta}{dlpha} = 0$:
$$rac{d}{dlpha} \left[ rac{lpha S_{	ext{rated}} \cos\phi}{lpha S_{	ext{rated}} \cos\phi + P_0 + lpha^2 P_k} ight] = 0$$

Simplifying the numerator derivative yields:
$$P_0 - lpha^2 P_k = 0 \implies lpha_{	ext{opt}} = \sqrt{rac{P_0}{P_k}}$$

**Key Principle:** Maximum transformer efficiency occurs when the variable copper losses equal the constant core losses ($lpha^2 P_k = P_0$).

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

1. Flow rate: $Q \propto N \implies rac{Q_1}{Q_2} = rac{N_1}{N_2}$
2. Head / Pressure: $H \propto N^2 \implies rac{H_1}{H_2} = \left(rac{N_1}{N_2}ight)^2$
3. Mechanical Shaft Power: $P \propto N^3 \implies rac{P_1}{P_2} = \left(rac{N_1}{N_2}ight)^3$

#### Mathematical Proof of VFD Energy Savings vs Throttling Valve:
Consider reducing flow rate $Q$ to 80% ($0.8 Q_{	ext{rated}}$):
- **Throttling Valve Control:** Motor operates at 100% speed ($N_1$). Head increases due to system resistance curve. Power required drops marginally to ~88–90%.
- **VFD Speed Control:** Motor speed drops to 80% ($N_2 = 0.8 N_1$). The required mechanical power becomes:
  $$P_2 = P_1 \cdot \left(rac{0.8 N_1}{N_1}ight)^3 = 0.512 P_1 = 51.2\% P_1$$

**Energy Savings:** Speed reduction by 20% yields a **48.8% reduction in power consumption**.

---

## 2.4 Energy Efficient Lighting Systems

### 2.4.1 Key Photometric Definitions
- **Luminous Flux ($\Phi$):** Total light emitted by a source in lumens (lm).
- **Luminous Efficacy:** Ratio of luminous flux output to electrical power input ($	ext{lm/W}$).
- **Illuminance ($E$):** Luminous flux falling per unit surface area ($	ext{lux} = 	ext{lm/m}^2$).
- **Color Rendering Index (CRI):** Quantitative measure of a light source's ability to reveal the colors of objects faithfully (0–100 scale).

### 2.4.2 Lighting Design Calculation — Room Index & Utilization Factor Method
Required number of lamps $N_L$ for an industrial floor:
$$N_L = rac{E 	imes A}{E_{	ext{lamp}} 	imes UF 	imes MF}$$
where:
- $E$ = Required illuminance level (lux)
- $A$ = Working area ($m^2$)
- $E_{	ext{lamp}}$ = Luminous output per lamp (lumens)
- $UF$ = Utilization Factor (depends on room geometry and surface reflectances)
- $MF$ = Maintenance Factor / Light Loss Factor (typically 0.7–0.8)

**Room Index ($RI$):**
$$RI = rac{L 	imes W}{H_m (L + W)}$$
where $L, W$ are length and width, and $H_m$ is the mounting height of luminaires above the work plane.

---

# Module 3: Thermal & Industrial Energy Systems

## 3.1 Boilers, Furnaces & Waste Heat Recovery Systems

### 3.1.1 Boiler Efficiency Calculations (ASME PTC 4.1)

#### Method 1: Direct Method (Input-Output Method)
$$\eta_{	ext{direct}} = rac{Q_{	ext{output}}}{Q_{	ext{input}}} 	imes 100 = rac{m_s (h_s - h_{fw})}{m_f 	imes GCV} 	imes 100$$
where:
- $m_s$ = Mass flow rate of steam generated (kg/h)
- $h_s$ = Specific enthalpy of steam (kJ/kg)
- $h_{fw}$ = Specific enthalpy of feed water (kJ/kg)
- $m_f$ = Mass flow rate of fuel consumed (kg/h)
- $GCV$ = Gross Calorific Value of fuel (kJ/kg)

#### Method 2: Indirect Method (Heat Loss Method)
The indirect method quantifies individual heat losses as a percentage of fuel energy input:
$$\eta_{	ext{indirect}} = 100 - (L_1 + L_2 + L_3 + L_4 + L_5 + L_6 + L_7 + L_8)$$

**Loss Components:**
1. $L_1$: Dry flue gas loss (sensible heat carried away by stack gas):
   $$L_1 = rac{m \cdot C_p \cdot (T_g - T_a)}{GCV} 	imes 100$$
2. $L_2$: Loss due to hydrogen in fuel forming water vapor:
   $$L_2 = rac{9 H_2 \left[ 584 + C_{ps} (T_g - T_a) ight]}{GCV} 	imes 100$$
3. $L_3$: Loss due to moisture present in fuel.
4. $L_4$: Loss due to moisture in combustion air.
5. $L_5$: Loss due to incomplete combustion forming carbon monoxide (CO).
6. $L_6$: Radiation and convection losses from boiler casing surface.
7. $L_7$: Unburnt carbon loss in fly ash.
8. $L_8$: Unburnt carbon loss in bottom ash.

### 3.1.2 Waste Heat Recovery (WHR) Equipment
- **Economizer:** Recovers heat from exhaust flue gas to preheat boiler feed water. Preheating feed water by $6^\circ	ext{C}$ improves boiler efficiency by ~1%.
- **Air Preheater (APH):** Preheats combustion air using flue gas exhaust.
- **Recuperators & Regenerators:** Metallic or ceramic heat exchangers used in high-temperature furnaces to preheat combustion air.

---

## 3.2 HVAC, Refrigeration & Compressed Air Systems

### 3.2.1 Performance Metrics for HVAC & Refrigeration Systems
- **Coefficient of Performance (COP):**
  $$	ext{COP} = rac{Q_{	ext{refrigeration (kW)}}}{W_{	ext{electrical input (kW)}}}$$
- **Specific Energy Consumption (SEC):**
  $$	ext{SEC} = rac{	ext{Power Input (kW)}}{	ext{Tons of Refrigeration (TR)}} = rac{3.516}{	ext{COP}} \quad [	ext{kW/TR}]$$
  *(Note: 1 TR = 3.516 kW of cooling capacity = 12,000 BTU/h)*.

### 3.2.2 Compressed Air System Optimization
Compressed air is one of the most expensive utility mediums; only ~10–15% of electrical energy input is converted into useful pneumatic work, while the remaining 85–90% is converted into heat.

#### Key Optimization Measures:
1. **Air Leakage Reduction:** Leakage rate calculation by receiver pressure drop test:
   $$	ext{Leakage Flow } Q_L = rac{V_r 	imes (P_1 - P_2)}{P_a 	imes T} \quad [	ext{m}^3/	ext{min}]$$
   where $V_r$ = receiver volume ($m^3$), $P_1, P_2$ = initial/final pressures (bar abs), $P_a$ = atmospheric pressure (1.013 bar abs), $T$ = time duration (min).
2. **Suction Air Temperature Reduction:** Taking suction air from a cool outdoor location increases air density. Every $3^\circ	ext{C}$ drop in intake air temperature reduces compressor energy consumption by 1%.
3. **Operating Pressure Reduction:** Reducing system header delivery pressure by 1 bar reduces compressor power consumption by ~6–10%.

---

# Module 4: Energy Economics, Financial Evaluation & ESCO Models

## 4.1 Time Value of Money & Financial Metrics

Energy conservation retrofits require capital expenditure (CAPEX). Evaluating project viability requires discounting future operational savings (OPEX reduction).

### 4.1.1 Discounting Formulas
- **Future Value ($FV$) of Present Capital ($PV$) at interest rate $i$ over $n$ years:**
  $$FV = PV (1 + i)^n$$
- **Present Value ($PV$) of Future Cash Flow ($CF_t$):**
  $$PV = rac{CF_t}{(1 + i)^t}$$

### 4.1.2 Simple Payback Period (SPP) vs Discounted Payback Period (DPP)
$$	ext{SPP} = rac{	ext{Initial Capital Expenditure } (I_0)}{	ext{Annual Net Cash Savings } (S)}$$
*(Disadvantage: Ignores the time value of money and cash flows beyond the payback period).*

### 4.1.3 Net Present Value (NPV)
$$NPV = \sum_{t=1}^{n} rac{CF_t}{(1 + k)^t} - I_0$$
where $k$ is the hurdle rate / cost of capital.
- If $NPV > 0$, the energy project is economically viable.
- If $NPV = 0$, the project yields exactly the required rate of return $k$.

### 4.1.4 Internal Rate of Return (IRR)
The discount rate $r$ at which the Net Present Value equals zero:
$$\sum_{t=1}^{n} rac{CF_t}{(1 + r)^t} - I_0 = 0$$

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
An industrial plant consumes an active power load of $800	ext{ kW}$ at a power factor of $0.72$ lagging from a $415	ext{ V}, 50	ext{ Hz}, 3	ext{--phase}$ supply. The utility tariff includes:
- Energy Charge: $	ext{INR } 7.50/	ext{kWh}$
- Maximum Demand Charge: $	ext{INR } 500/	ext{kVA/month}$
Calculate:
1. Required capacitor bank rating (kVAR) to raise the power factor to $0.98$ lagging.
2. Monthly savings in Maximum Demand charges.
3. Capacitance per phase in $\mu	ext{F}$ if the capacitor bank is delta-connected.
4. Simple payback period if the total installed cost of the capacitor system is $	ext{INR } 3,500/	ext{kVAR}$.

### Solution:

#### Step 1: Calculate initial and target reactive power
Initial power factor angle:
$$	heta_1 = rccos(0.72) = 43.95^\circ \implies 	an	heta_1 = 	an(43.95^\circ) = 0.9639$$

Initial reactive power:
$$Q_1 = P 	an	heta_1 = 800 	imes 0.9639 = 771.12	ext{ kVAR}$$

Target power factor angle:
$$	heta_2 = rccos(0.98) = 11.48^\circ \implies 	an	heta_2 = 	an(11.48^\circ) = 0.2031$$

Target reactive power:
$$Q_2 = P 	an	heta_2 = 800 	imes 0.2031 = 162.48	ext{ kVAR}$$

#### Step 2: Required Capacitor Bank Rating ($Q_c$)
$$Q_c = Q_1 - Q_2 = 771.12 - 162.48 = 608.64	ext{ kVAR}$$

#### Step 3: Monthly Maximum Demand Savings
Initial Maximum Demand ($S_1$):
$$S_1 = rac{P}{\cos	heta_1} = rac{800}{0.72} = 1111.11	ext{ kVA}$$

New Maximum Demand ($S_2$):
$$S_2 = rac{P}{\cos	heta_2} = rac{800}{0.98} = 816.33	ext{ kVA}$$

Reduction in Maximum Demand:
$$\Delta S = S_1 - S_2 = 1111.11 - 816.33 = 294.78	ext{ kVA}$$

Monthly Demand Charge Savings:
$$	ext{Monthly Savings} = 294.78	ext{ kVA} 	imes 	ext{INR } 500/	ext{kVA} = 	ext{INR } 147,390/	ext{month}$$

Annual Savings:
$$	ext{Annual Savings} = 147,390 	imes 12 = 	ext{INR } 1,768,680/	ext{year}$$

#### Step 4: Delta-Connected Capacitance per Phase
$$Q_c = 608.64	ext{ kVAR} = 608,640	ext{ VAR}$$

$$Q_c = 3 	imes 2\pi f 	imes C_{\Delta} 	imes V_L^2$$

$$C_{\Delta} = rac{608,640}{3 	imes 2\pi 	imes 50 	imes 415^2} = rac{608,640}{3 	imes 314.159 	imes 172,225} = rac{608,640}{162,310,250} = 3.75 	imes 10^{-3}	ext{ F} = 3750	ext{ }\mu	ext{F/phase}$$

#### Step 5: Capital Investment & Payback Period
$$	ext{Total Capital Cost} = 608.64	ext{ kVAR} 	imes 	ext{INR } 3,500/	ext{kVAR} = 	ext{INR } 2,130,240$$

$$	ext{Simple Payback Period (SPP)} = rac{	ext{Capital Cost}}{	ext{Annual Savings}} = rac{2,130,240}{1,768,680} = 1.204	ext{ years } pprox 14.5	ext{ months}$$

$lacksquare$

---

## Numerical 2: Boiler Efficiency by Indirect Method (ASME PTC 4.1)
**Problem Statement:**  
A coal-fired boiler operating in a power plant provides the following test data:
- Ultimate analysis of coal: $	ext{C} = 60\%$, $	ext{H}_2 = 4\%$, $	ext{O}_2 = 5\%$, $	ext{Moisture} = 8\%$, $	ext{Ash} = 23\%$.
- Gross Calorific Value (GCV) of coal = $20,000	ext{ kJ/kg}$.
- Flue gas temperature ($T_g$) = $180^\circ	ext{C}$, Ambient temperature ($T_a$) = $30^\circ	ext{C}$.
- Flue gas analysis by volume: $	ext{CO}_2 = 12\%$, $	ext{CO} = 0.5\%$.
- Specific heat of dry flue gas ($C_p$) = $1.005	ext{ kJ/kg}^\circ	ext{C}$.
- Specific heat of superheated steam ($C_{ps}$) = $2.1	ext{ kJ/kg}^\circ	ext{C}$.
- Theoretical air required = $7.5	ext{ kg air/kg coal}$.
- Actual mass of dry flue gas ($m$) = $11.2	ext{ kg/kg coal}$.
- Radiation & convection loss ($L_6$) = $1.5\%$.
Calculate the boiler efficiency using the Indirect Heat Loss Method.

### Solution:

#### Step 1: Dry Flue Gas Loss ($L_1$)
$$L_1 = rac{m \cdot C_p \cdot (T_g - T_a)}{GCV} 	imes 100$$
$$L_1 = rac{11.2 	imes 1.005 	imes (180 - 30)}{20,000} 	imes 100 = rac{11.2 	imes 1.005 	imes 150}{20,000} 	imes 100 = rac{1688.4}{20,000} 	imes 100 = 8.442\%$$

#### Step 2: Loss due to Hydrogen in Fuel ($L_2$)
$$L_2 = rac{9 	imes H_2 	imes \left[ 584 + C_{ps} (T_g - T_a) ight]}{GCV} 	imes 100$$
*(Note: $H_2$ is in fraction, so $4\% = 0.04$)*
$$L_2 = rac{9 	imes 0.04 	imes \left[ 584 + 2.1 	imes (180 - 30) ight]}{20,000} 	imes 100 = rac{0.36 	imes [ 584 + 315 ]}{20,000} 	imes 100 = rac{0.36 	imes 899}{200} = 1.618\%$$

#### Step 3: Loss due to Moisture in Fuel ($L_3$)
$$L_3 = rac{M 	imes \left[ 584 + C_{ps} (T_g - T_a) ight]}{GCV} 	imes 100 = rac{0.08 	imes 899}{200} = 0.360\%$$

#### Step 4: Loss due to Incomplete Combustion CO ($L_5$)
$$L_5 = rac{\% 	ext{CO} 	imes 	ext{C}}{\% 	ext{CO}_2 + \% 	ext{CO}} 	imes rac{5714}{GCV} 	imes 100$$
$$L_5 = rac{0.5 	imes 0.60}{12 + 0.5} 	imes rac{5714}{20,000} 	imes 100 = rac{0.30}{12.5} 	imes 28.57 = 0.024 	imes 28.57 = 0.686\%$$

#### Step 5: Total Heat Losses Summary
- Dry Flue Gas Loss ($L_1$) = $8.442\%$
- Loss due to $H_2$ in fuel ($L_2$) = $1.618\%$
- Loss due to moisture in fuel ($L_3$) = $0.360\%$
- Loss due to incomplete CO ($L_5$) = $0.686\%$
- Radiation & Convection Loss ($L_6$) = $1.500\%$

$$	ext{Total Loss } L_{	ext{total}} = 8.442 + 1.618 + 0.360 + 0.686 + 1.500 = 12.606\%$$

#### Step 6: Boiler Indirect Efficiency
$$\eta_{	ext{indirect}} = 100 - L_{	ext{total}} = 100 - 12.606 = 87.394\% pprox 87.39\%$$

$lacksquare$

---

## Numerical 3: VFD Energy Savings Calculation for Centrifugal Pump
**Problem Statement:**  
A $45	ext{ kW}$ rated centrifugal pump driven by an induction motor operates at full speed ($1450	ext{ RPM}$) delivering a flow of $200	ext{ m}^3/	ext{hr}$ at a hydraulic head of $50	ext{ meters}$. Motor efficiency is $92\%$, and pump efficiency is $78\%$. The system operates $6,000	ext{ hours/year}$.  
Due to operational requirements, the required average flow profile is:
- $100\%$ flow for $30\%$ of operational hours.
- $70\%$ flow for $70\%$ of operational hours.

Compare annual energy consumption under:
1. Throttling valve control (Power drops to $82\%$ of rated power at $70\%$ flow).
2. VFD speed control (Affinity Laws apply, VFD efficiency = $96\%$).
Determine the annual financial savings at electricity tariff $	ext{INR } 8.00/	ext{kWh}$.

### Solution:

#### Step 1: Hydraulic Power & Input Power at 100% Flow
$$P_{	ext{hydraulic}} = rac{ho \cdot g \cdot Q \cdot H}{3600 	imes 1000} = rac{1000 	imes 9.81 	imes 200 	imes 50}{3600 	imes 1000} = 27.25	ext{ kW}$$

Electrical power input at full flow ($100\%$):
$$P_{	ext{elec, 100}} = rac{P_{	ext{hydraulic}}}{\eta_{	ext{pump}} 	imes \eta_{	ext{motor}}} = rac{27.25}{0.78 	imes 0.92} = rac{27.25}{0.7176} = 37.97	ext{ kW}$$

Total operational hours = $6000	ext{ hours}$.
- $100\%$ flow duration = $0.30 	imes 6000 = 1800	ext{ hours}$.
- $70\%$ flow duration = $0.70 	imes 6000 = 4200	ext{ hours}$.

#### Step 2: Option A — Throttling Valve Control
- At $100\%$ flow ($1800	ext{ hrs}$): $P = 37.97	ext{ kW}$
- At $70\%$ flow ($4200	ext{ hrs}$): $P_{	ext{throttle}} = 0.82 	imes 37.97 = 31.135	ext{ kW}$

Annual energy consumption under Throttling:
$$E_{	ext{throttle}} = (37.97 	imes 1800) + (31.135 	imes 4200) = 68,346 + 130,767 = 199,113	ext{ kWh/year}$$

#### Step 3: Option B — VFD Speed Control
- At $100\%$ flow ($1800	ext{ hrs}$):  
  Including VFD efficiency ($96\%$):
  $$P_{	ext{VFD, 100}} = rac{37.97}{0.96} = 39.55	ext{ kW}$$

- At $70\%$ flow ($4200	ext{ hrs}$):  
  Using Affinity Law ($P \propto N^3$):
  $$P_{	ext{shaft, 70}} = P_{	ext{shaft, 100}} 	imes (0.7)^3 = 37.97 	imes 0.343 = 13.024	ext{ kW}$$
  Including VFD efficiency:
  $$P_{	ext{VFD, 70}} = rac{13.024}{0.96} = 13.567	ext{ kW}$$

Annual energy consumption under VFD control:
$$E_{	ext{VFD}} = (39.55 	imes 1800) + (13.567 	imes 4200) = 71,190 + 56,981 = 128,171	ext{ kWh/year}$$

#### Step 4: Savings & Economic Impact
Annual energy savings:
$$\Delta E = E_{	ext{throttle}} - E_{	ext{VFD}} = 199,113 - 128,171 = 70,942	ext{ kWh/year}$$

Annual financial savings:
$$	ext{Financial Savings} = 70,942	ext{ kWh} 	imes 	ext{INR } 8.00/	ext{kWh} = 	ext{INR } 567,536/	ext{year}$$

$lacksquare$

---

## Numerical 4: Financial NPV & IRR Evaluation of Energy Retrofit
**Problem Statement:**  
An ESCO proposes replacing a plant's existing inefficient chiller unit with an ultra-high efficiency magnetic bearing centrifugal chiller. The financial terms are:
- Initial Capital Expenditure ($I_0$) = $	ext{INR } 4,500,000$.
- Annual Net Energy Cost Savings ($S_t$) = $	ext{INR } 1,200,000/	ext{year}$ for a project life of $5	ext{ years}$.
- Annual Maintenance Expense ($M_t$) = $	ext{INR } 100,000/	ext{year}$.
- Hurdle rate / Discount rate ($k$) = $10\%$.

Determine:
1. Net cash flow for each year.
2. Net Present Value (NPV) of the project.
3. Internal Rate of Return (IRR) of the investment.

### Solution:

#### Step 1: Net Annual Cash Flow
$$CF_t = 	ext{Savings } (S_t) - 	ext{Maintenance } (M_t) = 1,200,000 - 100,000 = 	ext{INR } 1,100,000/	ext{year}$$

#### Step 2: NPV Calculation at k = 10%
$$NPV = \sum_{t=1}^{5} rac{CF_t}{(1 + 0.10)^t} - I_0$$

Using Present Value Annuity Factor ($PVAF_{10\%, 5	ext{ yrs}}$):
$$PVAF_{10\%, 5} = rac{1 - (1+0.10)^{-5}}{0.10} = rac{1 - 0.62092}{0.10} = 3.7908$$

$$PV_{	ext{inflows}} = 1,100,000 	imes 3.7908 = 	ext{INR } 4,169,880$$

$$NPV = 4,169,880 - 4,500,000 = -	ext{INR } 330,120$$

*Result at 10%:* $NPV < 0$, project does not meet a 10% hurdle rate over 5 years.

#### Step 3: IRR Determination
Since $NPV < 0$ at 10%, the IRR is less than 10%. Let's test $r = 7\%$ and $r = 6\%$.

At $r = 7\%$:
$$PVAF_{7\%, 5} = rac{1 - (1.07)^{-5}}{0.07} = rac{1 - 0.71299}{0.07} = 4.1002$$
$$PV_{	ext{inflows, 7\%}} = 1,100,000 	imes 4.1002 = 4,510,220$$
$$NPV_{7\%} = 4,510,220 - 4,500,000 = +	ext{INR } 10,220$$

By linear interpolation between 7% and 10%:
$$IRR pprox 7\% + \left[ rac{NPV_{7\%}}{NPV_{7\%} - NPV_{10\%}} ight] 	imes (10\% - 7\%)$$

$$IRR pprox 7\% + \left[ rac{10,220}{10,220 - (-330,120)} ight] 	imes 3\% = 7\% + \left[ rac{10,220}{340,340} ight] 	imes 3\% = 7\% + 0.09\% = 7.09\%$$

$lacksquare$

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
