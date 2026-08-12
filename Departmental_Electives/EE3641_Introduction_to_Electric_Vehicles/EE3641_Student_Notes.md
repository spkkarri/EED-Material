# EE3641: Introduction to Electric Vehicles — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3641  
**Course Title:** Introduction to Electric Vehicles  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Target Audience:** Undergraduate Electrical Engineering Students (B.Tech R24 Curriculum)  
**Prerequisites:** Electrical Machines, Power Electronics, Basic Thermodynamics & Dynamics

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Derive and analyze** first-principles vehicle dynamic equations, calculating tractive effort, aerodynamic drag, rolling resistance, grade resistance, and energy demand across standard driving cycles (WLTP, FTP-75).
2. **Evaluate powertrain configurations** for Battery Electric Vehicles (BEV) and Hybrid Electric Vehicles (Series, Parallel, Series-Parallel), modeling regenerative braking energy recovery mechanisms.
3. **Appraise national and global EV frameworks**, including IEA Global EV Outlook, FAME-II, BEE policies, and technical safety standards (AIS-038, AIS-156, IEC 61851).
4. **Model battery energy storage systems**, deriving equivalent circuit models (ECM), state-of-charge (SoC) estimation algorithms, thermal management strategies, and sizing battery packs for specific vehicle ranges.
5. **Design EV charging infrastructure**, evaluating static wired DC fast charging architectures and wireless (inductive) power transfer resonant networks.

---

# Unit 1: Basic Concepts of Vehicle Energy and Fuel Consumption

## 1.1 Vehicle Dynamics & Tractive Effort Derivation
To move a vehicle of mass $m$ at velocity $v$ on an inclined surface of angle $\theta$, the electric motor must deliver a tractive force $F_{te}$ at the wheel rim that overcomes four distinct resistive forces.

```
                            ^ Motion Direction (v)
                           /
     Aerodynamic Drag     /      Inertial Force (F_a)
          F_ad <---------+---------> F_a = m * a * (1 + delta)
                         |
                         |  [VEHICLE MASS m]
                         |
  Rolling Resistance <---+---> Grade Resistance (F_g)
        F_rr             |        F_g = m * g * sin(theta)
                         V
                   Weight W = m * g
```

### 1.1.1 First-Principles Derivation of Resisting Forces

#### 1. Rolling Resistance Force ($F_{rr}$)
Caused by hysteresis loss in the tire elastomer material as it deforms during rotation:
$$F_{rr} = f_r \cdot m \cdot g \cdot \cos\theta$$
where $f_r$ is the rolling resistance coefficient (typically $0.010 - 0.015$ for passenger car tires on tarmac).

#### 2. Aerodynamic Drag Force ($F_{ad}$)
Caused by viscous friction of air flowing over the vehicle body and pressure differentials between front and rear:
$$F_{ad} = \frac{1}{2} \cdot \rho \cdot A \cdot C_d \cdot (v + v_{wind})^2$$
where:
- $\rho$: Ambient air density ($\approx 1.225 \text{ kg/m}^3$ at sea level, $20^\circ\text{C}$).
- $A$: Frontal cross-sectional area of the vehicle ($\text{m}^2$).
- $C_d$: Aerodynamic drag coefficient ($0.25 - 0.35$ for modern streamlined EVs).
- $v$: Vehicle ground speed ($\text{m/s}$).

#### 3. Grade Resistance Force ($F_g$)
The gravitational force component acting down an incline of angle $\theta$ (or slope grade $G = \tan\theta \times 100\%$):
$$F_g = m \cdot g \cdot \sin\theta$$

#### 4. Inertial Acceleration Force ($F_a$)
The force required to accelerate the linear mass $m$ plus the rotational inertia of wheels, axles, and motor rotor:
$$F_a = m \cdot a \cdot (1 + \delta)$$
where $\delta$ is the mass factor accounting for rotating components ($\delta \approx 0.05 - 0.10$).

### 1.1.2 Total Tractive Force & Motor Power Output
The total tractive effort $F_{te}$ required at the drive wheels is:
$$F_{te} = F_{rr} + F_{ad} + F_g + F_a = f_r m g \cos\theta + \frac{1}{2} \rho A C_d v^2 + m g \sin\theta + m a (1 + \delta)$$

The net mechanical output power required from the electric motor at speed $v$ is:
$$P_{tr} = F_{te} \cdot v = \left[ f_r m g \cos\theta + \frac{1}{2} \rho A C_d v^2 + m g \sin\theta + m a (1 + \delta) \right] \cdot v$$

Accounting for transmission mechanical efficiency $\eta_{trans}$ and motor efficiency $\eta_{m}$:
$$P_{elec} = \frac{P_{tr}}{\eta_{trans} \cdot \eta_{m}}$$

---

## 1.2 Solved Numerical Problem 1: Vehicle Tractive Effort & Range Calculation

**Problem Statement:**  
An Electric Vehicle has the following specifications:  
- Vehicle curb mass ($m$): $1500\text{ kg}$
- Frontal area ($A$): $2.2\text{ m}^2$
- Drag coefficient ($C_d$): $0.28$
- Rolling resistance coefficient ($f_r$): $0.012$
- Air density ($\rho$): $1.225\text{ kg/m}^3$
- Drivetrain overall efficiency ($\eta_{drive} = \eta_{trans} \times \eta_{motor}$): $88\%$
- Battery usable energy capacity: $45\text{ kWh}$

Calculate:
1. The constant power required from the battery when cruising at $108\text{ km/h}$ ($30\text{ m/s}$) on a flat highway ($\theta = 0^\circ$).
2. The maximum theoretical highway range (in km) at this speed.
3. The total tractive force when accelerating at $1.5\text{ m/s}^2$ up a $4\%$ incline at a instantaneous speed of $54\text{ km/h}$ ($15\text{ m/s}$), assuming rotational mass factor $\delta = 0.08$.

### Solution:

#### Part 1: Cruising Power at 108 km/h ($30\text{ m/s}$) on Flat Road ($\theta = 0^\circ, a = 0$)
1. **Rolling Resistance Force:**
   $$F_{rr} = f_r \cdot m \cdot g \cdot \cos(0^\circ) = 0.012 \times 1500 \times 9.81 \times 1.0 = 176.58\text{ N}$$

2. **Aerodynamic Drag Force:**
   $$F_{ad} = \frac{1}{2} \rho A C_d v^2 = 0.5 \times 1.225 \times 2.2 \times 0.28 \times (30)^2 = 0.3773 \times 900 = 339.57\text{ N}$$

3. **Total Tractive Force:**
   $$F_{te} = F_{rr} + F_{ad} = 176.58 + 339.57 = 516.15\text{ N}$$

4. **Mechanical Power at Wheels:**
   $$P_{tr} = F_{te} \cdot v = 516.15 \times 30 = 15,484.5\text{ W} = 15.485\text{ kW}$$

5. **Electrical Power Output from Battery:**
   $$P_{elec} = \frac{P_{tr}}{\eta_{drive}} = \frac{15.485\text{ kW}}{0.88} = 17.596\text{ kW}$$

#### Part 2: Highway Range Calculation
1. **Driving Time on Battery:**
   $$t_{drive} = \frac{E_{battery}}{P_{elec}} = \frac{45\text{ kWh}}{17.596\text{ kW}} = 2.557\text{ hours}$$

2. **Maximum Driving Distance (Range):**
   $$\text{Range} = v \times t_{drive} = 108\text{ km/h} \times 2.557\text{ h} = 276.15\text{ km}$$

#### Part 3: Tractive Effort During Acceleration on Incline at 54 km/h ($15\text{ m/s}$)
- Speed $v = 15\text{ m/s}$, Acceleration $a = 1.5\text{ m/s}^2$
- Slope grade $G = 4\% \rightarrow \tan\theta = 0.04 \rightarrow \theta = \arctan(0.04) = 2.29^\circ$
- $\sin\theta \approx 0.04$, $\cos\theta \approx 0.9992$

1. **Rolling Resistance:** $F_{rr} = 0.012 \times 1500 \times 9.81 \times 0.9992 = 176.44\text{ N}$
2. **Aerodynamic Drag:** $F_{ad} = 0.5 \times 1.225 \times 2.2 \times 0.28 \times (15)^2 = 0.3773 \times 225 = 84.89\text{ N}$
3. **Grade Resistance:** $F_g = m \cdot g \cdot \sin\theta = 1500 \times 9.81 \times 0.04 = 588.60\text{ N}$
4. **Acceleration Force:** $F_a = m \cdot a \cdot (1 + \delta) = 1500 \times 1.5 \times (1 + 0.08) = 2250 \times 1.08 = 2430.00\text{ N}$

**Total Tractive Effort Required:**
$$F_{te, total} = 176.44 + 84.89 + 588.60 + 2430.00 = 3279.93\text{ N} \approx 3.28\text{ kN}$$

---

# Unit 2: Vehicle Power Management & Powertrain Topologies

## 2.1 Powertrain Architectures

```
SERIES HEV TOPOLOGY:
[Fuel Tank] ---> [ICE Engine] ---> [Generator] ---> [Power Converter] ---> [Battery Pack]
                                                             |
                                                    [Electric Motor] ---> [Wheels]

PARALLEL HEV TOPOLOGY:
[Fuel Tank] ---> [ICE Engine] ----------------------> [Transmission] ---> [Wheels]
                                                           ^
                                                           |
[Battery Pack] ---> [Power Converter] ---> [Electric Motor]+
```

### 2.1.1 Architectural Comparison

| Parameter | Battery Electric Vehicle (BEV) | Series HEV | Parallel HEV | Series-Parallel HEV |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Energy Source** | Electrochemical Battery | Petrol/Diesel + Battery | Petrol/Diesel + Battery | Petrol/Diesel + Battery |
| **Mechanical Decoupling** | Complete | ICE completely decoupled from wheels | ICE mechanically linked to wheels | Planetary gear decoupling |
| **City Efficiency** | Extremely High | High (ICE runs at constant optimal RPM) | Moderate | High |
| **Highway Efficiency** | Moderate (High Drag) | Moderate (Double conversion losses) | High (Direct mechanical drive) | High |

---

## 2.2 Regenerative Braking & Energy Capture
During deceleration, the motor controller reverses the stator rotating magnetic field phase sequence, operating the traction motor as an AC generator. The kinetic energy of the vehicle is converted back into electrical power to recharge the traction battery.

```
       Kinetic Energy (E_k = 0.5 * m * v^2)
                     |
                     V
         [Braking Force Allocation]
           /                    \
          /                      \
  [Regenerative Braking]   [Frictional Braking]
   (Motor as Generator)      (Hydraulic Pads/Discs)
          |                      |
          V                      V
   [Power Converter]       [Heat Dissipation]
          |
          V
   [Battery Pack]
```

The electrical power recovered during regenerative braking is:
$$P_{reg} = F_{brake} \cdot v \cdot \eta_{motor} \cdot \eta_{inverter} \cdot \eta_{battery}$$

---

# Unit 3: Global & National Developments and Technical Standards

## 3.1 Policy & Regulatory Frameworks in India
1. **FAME Scheme (Faster Adoption and Manufacturing of Hybrid and Electric Vehicles):** Incentive structures provided by the Ministry of Heavy Industries to subsidize EV purchases, battery localization, and public charging setup.
2. **NITI Aayog & BEE Guidelines:** Standards defining mandatory installation of charging infrastructure per grid substation block and building code integration.

### 3.1.2 ARAI Automotive Industry Standards (AIS)
- **AIS-038 (Rev 2):** Constructional and functional safety requirements for electric power trains of L, M, and N category vehicles.
- **AIS-156:** Specific safety requirements for Traction Batteries used in L-category (2-wheeler & 3-wheeler) electric vehicles, mandating thermal runaway propagation testing, ingress protection (IP67), and cell-level fuse protection.

---

# Unit 4: Battery Technologies & Energy Storage Systems

## 4.1 Battery Parameters & Mathematical Modeling

### 4.1.1 Key Battery Metrics
- **State of Charge ($\text{SoC}(t)$):** Ratio of remaining capacity to total nominal capacity $C_n$:
  $$\text{SoC}(t) = \text{SoC}(0) - \frac{1}{C_n} \int_{0}^{t} \eta_{coulomb} \cdot i(\tau) d\tau$$
- **C-Rate:** Measure of discharge current relative to capacity. $1\text{C}$ discharge for a $100\text{ Ah}$ cell is $100\text{ A}$ for 1 hour.

### 4.1.2 Equivalent Circuit Model (Thevenin ECM)
The electrical dynamics of a lithium-ion cell are modeled using an open-circuit voltage source $E_0(\text{SoC})$, internal ohmic resistance $R_0$, and parallel RC branches ($R_{pa}, C_{pa}$) modeling polarization transients:

```
        +-------[ R_0 ]-------+-------[ R_pa ]-------+-----> (+) Terminal
        |                     |                      |
      ( E_0 )                 +-------[ C_pa ]-------+
        |                                            |
        +--------------------------------------------+-----> (-) Terminal
```

Terminal Voltage equation:
$$V_{cell}(t) = E_0(\text{SoC}) - i(t) R_0 - V_{pa}(t)$$
$$\frac{d V_{pa}(t)}{dt} = -\frac{1}{R_{pa} C_{pa}} V_{pa}(t) + \frac{1}{C_pa} i(t)$$

---

## 4.2 Solved Numerical Problem 2: Battery Pack Sizing for EV

**Problem Statement:**  
Design a $384\text{ V}, 48\text{ kWh}$ lithium iron phosphate ($\text{LiFePO}_4 / \text{LFP}$) battery pack for an electric bus using individual prismatic cells specified as:  
- Nominal Cell Voltage: $3.2\text{ V}$
- Cell Capacity: $100\text{ Ah}$
- Cell Mass: $2.0\text{ kg}$
- Maximum continuous discharge rate: $2\text{C}$

Determine:
1. The number of cells required in Series ($N_s$) and Parallel ($N_p$).
2. The total number of cells in the pack and total battery mass.
3. The maximum continuous power output (in kW) the pack can deliver.

### Solution:

#### Step 1: Calculate Number of Series Cells ($N_s$)
To achieve the nominal pack voltage of $384\text{ V}$:
$$N_s = \frac{V_{pack}}{V_{cell, nominal}} = \frac{384\text{ V}}{3.2\text{ V}} = 120\text{ cells in series}$$

#### Step 2: Calculate Required Pack Capacity (Ah)
Total Pack Energy $E_{pack} = 48\text{ kWh} = 48,000\text{ Wh}$.
Required Pack Ah Capacity:
$$C_{pack} = \frac{E_{pack}}{V_{pack}} = \frac{48,000\text{ Wh}}{384\text{ V}} = 125\text{ Ah}$$

#### Step 3: Calculate Number of Parallel Branches ($N_p$)
$$N_p = \frac{C_{pack}}{C_{cell}} = \frac{125\text{ Ah}}{100\text{ Ah}} = 1.25$$
Since $N_p$ must be an integer, select $N_p = 2$ parallel strings to ensure capacity requirements are fully satisfied.

Recalculated Pack Capacity with $N_p = 2$:
$$C_{pack, actual} = 2 \times 100\text{ Ah} = 200\text{ Ah}$$
Actual Pack Energy:
$$E_{pack, actual} = 384\text{ V} \times 200\text{ Ah} = 76,800\text{ Wh} = 76.8\text{ kWh}$$

#### Step 4: Total Cell Count & Battery Mass
- **Total Cells:** $N_{total} = N_s \times N_p = 120 \times 2 = 240\text{ cells}$
- **Total Cell Mass:** $M_{cells} = 240 \times 2.0\text{ kg} = 480\text{ kg}$
- Accounting for structural enclosure, BMS, and cooling hardware (approx $15\%$ extra weight):
  $$M_{pack, total} = 480\text{ kg} \times 1.15 = 552\text{ kg}$$

#### Step 5: Maximum Continuous Power Output
With max continuous discharge rate of $2\text{C}$:
$$I_{\max} = 2\text{C} \times C_{pack, actual} = 2 \times 200\text{ A} = 400\text{ A}$$
Maximum Continuous Power:
$$P_{\max} = V_{pack} \times I_{\max} = 384\text{ V} \times 400\text{ A} = 153,600\text{ W} = 153.6\text{ kW}$$

---

# Unit 5: EV Charging Infrastructure

## 5.1 Static Conductive Charging (IEC 61851 Standard)

```
+-----------------------------------------------------------------------------------+
|                        ELECTRIC VEHICLE CHARGING LEVELS                           |
+-------------------+--------------------+--------------------+---------------------+
| Charging Level    | Input Voltage      | Max Current        | Power Level         |
+-------------------+--------------------+--------------------+---------------------+
| AC Level 1        | 120V / 230V 1-Phase| 12A - 16A          | 1.4 kW - 3.7 kW     |
| AC Level 2        | 230V / 415V 3-Phase| 16A - 32A          | 7.2 kW - 22 kW      |
| DC Fast (Level 3) | 400V - 1000V DC    | Up to 500A         | 50 kW - 350 kW      |
+-------------------+--------------------+--------------------+---------------------+
```

### 5.1.1 Control Pilot (CP) Line Signalling Protocol
The EVSE (Electric Vehicle Supply Equipment) communicates maximum available grid current to the EV onboard charger via a $1\text{ kHz}$ PWM signal on the Control Pilot pin:
$$\text{Available Current (A)} = \text{Duty Cycle (\%)} \times 0.6 \quad (\text{for } 10\% \le \text{Duty} \le 85\%)$$

---

## 5.2 Dynamic Wireless Charging (Inductive Power Transfer)
Wireless charging eliminates physical cables by transferring power across an air gap ($100 - 250\text{ mm}$) using high-frequency magnetic resonance ($85\text{ kHz}$ per SAE J2954).

```
   [Grid AC] ---> [PFC Rectifier] ---> [HF Inverter (85kHz)] ---> [Primary Track Coil]
                                                                        ||
                                                             Air Gap    || Magnetic Coupling (k)
                                                                        ||
   [EV Battery] <-- [Filter & Rectifier] <----------------------- [Secondary Receiver Coil]
```

### 5.2.1 Resonant Topology Equations (Series-Series SS Tuning)
Primary and secondary LC tanks are tuned to resonance $\omega_0 = \frac{1}{\sqrt{L_p C_p}} = \frac{1}{\sqrt{L_s C_s}} = 2 \pi f_0$ ($f_0 = 85\text{ kHz}$).  
The power transferred across mutual inductance $M = k \sqrt{L_p L_s}$ is:
$$P_{trans} = \frac{\omega_0^2 M^2 I_p^2}{R_{load}}$$

---
