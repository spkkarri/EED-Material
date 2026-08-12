# EE3721: Battery Energy Storage and EV Charging — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3721  
**Course Title:** Battery Energy Storage and EV Charging  
**Target Audience:** Advanced Undergraduate & Graduate Electrical Engineering Students  
**Prerequisites:** Power Electronics (EE3011), Electrical Network Analysis (EE1031)

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Analyze and model** electrochemical battery dynamics using 1st-order and 2nd-order RC Equivalent Circuit Models (ECM).
2. **Formulate and implement** State of Charge (SoC) estimation algorithms incorporating Coulomb Counting and Extended Kalman Filtering (EKF).
3. **Design Battery Management Systems (BMS)** including active and passive cell balancing networks and thermal runaway safeguards.
4. **Synthesize AC Level 2 and DC Fast Charger (DCFC)** converter topologies featuring Power Factor Correction (PFC) and LLC resonant converters.
5. **Evaluate grid integration impacts** of EV extreme fast charging (XFC) stations and design Vehicle-to-Grid (V2G) bidirectional controllers.

---

# Unit 1: Battery Chemistry, Electrochemistry & Equivalent Circuit Models

## 1.1 Lithium-Ion Battery Chemistries Comparison

Modern battery energy storage relies primarily on Lithium-Ion chemistry variants:

1. **Lithium Iron Phosphate ($\text{LiFePO}_4$ - LFP):** High thermal stability, long cycle life ($> 3000-5000$ cycles), lower nominal voltage ($3.2\text{ V}$).
2. **Nickel Manganese Cobalt ($\text{LiNi}_{1-x-y}\text{Mn}_x\text{Co}_y\text{O}_2$ - NMC):** High specific energy density ($200-250\text{ Wh/kg}$), nominal voltage ($3.6-3.7\text{ V}$).
3. **Lithium Titanate ($\text{Li}_4\text{Ti}_5\text{O}_{12}$ - LTO):** Extreme fast charge/discharge Capability ($> 10\text{C}$), exceptional safety, lower energy density.

---

## 1.2 The 1st-Order Thevenin Equivalent Circuit Model (ECM)

To simulate dynamic voltage response under transient loads, the battery cell is modeled as:

```
          +------- R_0 -------+--------- R_p ---------+
          |                   |                       |
   +  ----+                   +-------[ C_p ]---------+----  -
  V_ocv(SoC)                                                  V_cell(t)
   -  -------------------------------------------------------  +
```

### Mathematical Governing Equations:
$$V_{\text{cell}}(t) = V_{\text{ocv}}(\text{SoC}) - I(t) R_0 - V_p(t)$$
$$\frac{d V_p(t)}{dt} = -\frac{1}{R_p C_p} V_p(t) + \frac{1}{C_p} I(t)$$

where:
- $V_{\text{ocv}}(\text{SoC})$ = Open Circuit Voltage as a function of SoC.
- $R_0$ = Ohmic internal resistance ($\Omega$).
- $R_p, C_p$ = Polarization resistance and capacitance modeling charge-transfer and diffusion dynamics.

---

## 1.3 State of Charge (SoC) Derivation & Coulomb Counting

State of Charge represents the remaining available capacity expressed as a percentage of total nominal capacity $Q_n$:

$$\text{SoC}(t) = \text{SoC}(0) - \frac{1}{Q_n} \int_0^t \eta_c I(\tau) d\tau$$

where $\eta_c$ is Coulombic efficiency ($\eta_c \approx 1$ during discharge, $\eta_c \le 1$ during charge).

---

## 1.4 Solved Numerical Problem: 1st-Order ECM Voltage Transient Response

**Problem:** A Li-ion battery cell with $V_{\text{ocv}} = 3.80\text{ V}$ at $\text{SoC} = 50\%$, ohmic resistance $R_0 = 0.02\ \Omega$, polarization resistance $R_p = 0.03\ \Omega$, and polarization capacitance $C_p = 1000\text{ F}$.
A discharge current step $I = 20\text{ A}$ is applied at $t = 0$ (assuming initial polarization voltage $V_p(0) = 0\text{ V}$).

Calculate:
1. Instantaneous terminal voltage drop at $t = 0^+$.
2. Terminal voltage at $t = 30\text{ seconds}$.
3. Steady-state terminal voltage if the pulse continues indefinitely.

### Solution:

#### 1. Instantaneous Voltage Drop ($t = 0^+$):
At $t = 0^+$, the capacitor acts as a short circuit ($V_p(0^+) = 0$).
$$V_{\text{cell}}(0^+) = V_{\text{ocv}} - I R_0 = 3.80 - (20 \times 0.02) = 3.80 - 0.40 = 3.40\text{ V}$$

#### 2. Polarization Voltage & Terminal Voltage at $t = 30\text{ s}$:
Time constant $\tau_p = R_p C_p = 0.03 \times 1000 = 30\text{ seconds}$.
Polarization voltage transient response to step input $I$:
$$V_p(t) = I R_p \left( 1 - e^{-t / \tau_p} \right)$$
At $t = 30\text{ s}$:
$$V_p(30) = (20 \times 0.03) \left( 1 - e^{-30 / 30} \right) = 0.60 \left( 1 - e^{-1} \right) = 0.60 \times (1 - 0.3679) = 0.3793\text{ V}$$
Terminal voltage:
$$V_{\text{cell}}(30) = V_{\text{ocv}} - I R_0 - V_p(30) = 3.80 - 0.40 - 0.3793 = 3.0207\text{ V} \approx 3.02\text{ V}$$

#### 3. Steady-State Terminal Voltage ($t \to \infty$):
As $t \to \infty$, $V_p(\infty) = I R_p = 20 \times 0.03 = 0.60\text{ V}$.
$$V_{\text{cell}}(\infty) = 3.80 - 0.40 - 0.60 = 2.80\text{ V}$$

---

# Unit 2: Battery Management Systems (BMS) & Cell Balancing

## 2.1 Passive vs. Active Cell Balancing Topologies

In a multi-cell battery pack ($N$ series cells), manufacturing variances cause capacity and SoC drift across cells.

### 1. Passive Balancing (Resistive Dissipation):
Excess charge in the highest SoC cell is bled off through a switched shunt resistor $R_b$.
- *Efficiency:* Low (converts excess energy into heat).
- *Cost:* Low and simple.

```
  Cell 1 --+--[ S_1 ]----[ R_b ]----+
           |                        |
  Cell 2 --+--[ S_2 ]----[ R_b ]----+
```

### 2. Active Balancing (Inductive/Capacitive Transfer):
Energy from the highest-voltage cell is transferred to lower-voltage cells via switched capacitors or multi-winding transformers.
- *Efficiency:* High ($> 85-90\%$).

```
  Cell 1 (High V) ----> [ Switched Capacitor C ] ----> Cell 2 (Low V)
```

---

# Unit 3: EV Charging Topologies & Standards

## 3.1 Two-Stage DC Fast Charger Architecture

A high-power DC Fast Charger (DCFC) converts 3-phase AC grid power to controllable DC output ($200\text{ V} - 1000\text{ V}$):

```
  3-Phase AC Grid ----> [ Stage 1: Active PFC Rectifier ] ----> 800V DC Bus ----> [ Stage 2: Isolated LLC Resonant DC-DC ] ----> EV Battery
```

1. **Stage 1 (Active Front-End PFC Rectifier):** Maintains unity power factor ($\cos\phi \approx 0.99$) and low current THD ($< 3\%$).
2. **Stage 2 (Isolated DC-DC LLC Converter):** High-frequency transformer isolation with Zero Voltage Switching (ZVS) soft-switching for maximum efficiency ($> 97\%$).

---

# Unit 4: Grid Integration & Charging Station Queueing Analytics

## 4.1 Impact on Distribution Transformers & Peak Shaving

Uncoordinated EV charging elevates peak load demand, accelerating transformer thermal aging:

$$P_{\text{total}}(t) = P_{\text{base}}(t) + \sum_{i=1}^{N_{\text{EV}}} P_{\text{EV}, i}(t)$$

```
  Power Demand (kW)
        ^
        |                    +--+ (Uncoordinated Peak Spike)
        |                   /    \
        |      +-----------+      +-----------+ (Grid Transformer Limit)
        |     /                                \
        |----+                                  +---- (Base Household Load)
        +---------------------------------------------> Time of Day (24 hrs)
```

---

# Unit 5: Vehicle-to-Grid (V2G) Bidirectional Dynamics

## 5.1 Bidirectional Inverter Control for V2G Grid Support

In V2G mode, the EV battery supplies active power $P_{\text{V2G}}$ to support grid frequency regulation:

$$P_{\text{V2G}} = -K_f (f - f_0)$$

```
  Grid Operator Signal (f) ----> [ V2G Controller ] ----> [ Bidirectional DC-AC Inverter ] <----> EV Battery Pack
```

---

## Comparison Table of International EV Charging Standards

| Standard | Region | AC Level 2 Power | DC Fast Charging Power | Communication Protocol |
| :--- | :--- | :--- | :--- | :--- |
| **CCS Combo 1** | North America | Up to $19.2\text{ kW}$ | Up to $350-500\text{ kW}$ | HomePlug Green PHY / ISO 15118 |
| **CCS Combo 2** | Europe / Asia | Up to $22-43\text{ kW}$ | Up to $350-500\text{ kW}$ | HomePlug Green PHY / ISO 15118 |
| **CHAdeMO** | Japan / Global | $3.7 - 7.4\text{ kW}$ | Up to $400\text{ kW}$ | CAN Bus (Controller Area Network) |
| **GB/T 27930** | China | Up to $22\text{ kW}$ | Up to $900\text{ kW}$ (ChaoJi) | CAN Bus |
