# EE3681: Converters for Renewable Energy Systems — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3681  
**Course Title:** Converters for Renewable Energy Systems  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Target Audience:** Undergraduate Electrical Engineering Students (B.Tech R24 Curriculum)  
**Prerequisites:** Power Electronics (EE3011), Advanced Power Electronics (EE3661), Control Systems

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Appraise advanced PWM AC-DC converters and Current Source Inverters (CSI)** for renewable grid integration, deriving active and reactive power transfer equations.
2. **Evaluate interleaved DC-DC converters and multilevel topologies** (CHB, NPC, Flying Capacitor), analyzing capacitor voltage unbalance mitigation techniques.
3. **Implement Maximum Power Point Tracking (MPPT) algorithms** (Perturb & Observe, Incremental Conductance) and size $LCL$ grid filters with $dq$-frame PLL grid synchronization.
4. **Model Wind Energy Conversion Systems (WECS Topologies Type 1-4)**, deriving vector control equations for Doubly-Fed Induction Generators (DFIG) and PMSG drives.
5. **Analyze power quality enhancement devices** (Active Power Filters APF, Dynamic Voltage Restorers DVR) and execute Fault Ride-Through (FRT) grid compliance case studies.

---

# Unit 1: Advanced Converters for Renewable Energy

## 1.1 Drawbacks of Conventional Converters in Grid Integration
Conventional line-commutated thyristor rectifiers draw non-sinusoidal currents rich in low-order harmonics ($5^{\text{th}}, 7^{\text{th}}, 11^{\text{th}}$), yielding low power factor and violating grid compliance standards (IEEE 519 / IEC 61000-3-2).

```
   [Renewable Source (PV/Wind)] ---> [Advanced PWM VSC] ---> [Grid LCL Filter] ---> [Utility Grid]
                                           ^
                                           |
                                [dq-Frame Grid Synchronization PLL]
```

---

## 1.2 Three-Phase Grid-Connected Voltage Source Converter (VSC)

### 1.2.1 Active and Reactive Power Flow Equations
For a grid-connected VSC connected to utility grid voltage $V_g \angle 0^\circ$ through interface reactance $X_L = \omega L$:

```
        VSC Output V_c /_delta -------[ j X_L ]-------o Grid V_g /_0 deg
```

The active power $P$ and reactive power $Q$ delivered to the grid are:
$$P = \frac{V_c V_g}{X_L} \sin\delta$$
$$Q = \frac{V_c V_g \cos\delta - V_g^2}{X_L}$$
where $\delta$ is the power angle between VSC output voltage and grid voltage.

---

## 1.3 Solved Numerical Problem 1: Grid-Connected VSC Power Flow

**Problem Statement:**  
A 3-phase, $415\text{ V (line-to-line)}, 50\text{ Hz}$ grid-connected VSC interfaces a $100\text{ kW}$ solar PV plant to the grid through a grid coupling inductor $L = 2.0\text{ mH}$.  
1. Calculate the required power angle $\delta$ (in degrees) to deliver full $100\text{ kW}$ active power at unity power factor ($Q = 0$).
2. Calculate the required VSC output line-to-line voltage $V_{c, \text{LL}}$.

### Solution:

#### Step 1: Calculate System Voltage & Reactance
Line-to-neutral grid voltage $V_{g, \text{ph}} = \frac{415}{\sqrt{3}} = 239.6\text{ V}$.  
Grid coupling reactance $X_L = 2 \pi f L = 2 \pi \times 50 \times (2.0 \times 10^{-3}) = 0.6283\text{ }\Omega$.  
Total 3-phase power $P = 100,000\text{ W} \implies P_{\text{per-phase}} = \frac{100,000}{3} = 33,333.33\text{ W}$.

#### Step 2: Set Up Unity Power Factor Condition ($Q = 0$)
For per-phase reactive power $Q = 0$:
$$Q = \frac{V_c V_g \cos\delta - V_g^2}{X_L} = 0 \implies V_c \cos\delta = V_g = 239.6\text{ V}$$

#### Step 3: Solve Power Angle $\delta$
Per-phase active power equation:
$$P_{\text{ph}} = \frac{V_c V_g \sin\delta}{X_L} = \frac{(V_c \cos\delta) V_g \tan\delta}{X_L} = \frac{V_g^2 \tan\delta}{X_L}$$
Substituting numerical values:
$$33,333.33 = \frac{(239.6)^2 \tan\delta}{0.6283} = \frac{57,408.16 \tan\delta}{0.6283} = 91,370.62 \tan\delta$$
$$\tan\delta = \frac{33,333.33}{91,370.62} = 0.3648$$
$$\delta = \arctan(0.3648) = 20.04^\circ$$

#### Step 4: Calculate VSC Output Voltage
$$V_{c, \text{ph}} = \frac{V_g}{\cos\delta} = \frac{239.6\text{ V}}{\cos(20.04^\circ)} = \frac{239.6}{0.9394} = 255.06\text{ V (per phase)}$$
Line-to-line VSC voltage:
$$V_{c, \text{LL}} = \sqrt{3} \times 255.06\text{ V} = 441.78\text{ V}$$

---

# Unit 2: Advanced DC-DC & Multilevel Topologies for RE Systems

## 2.1 Interleaved DC-DC Boost Converters
Interleaving parallel boost converter phases operated with a phase shift of $\frac{360^\circ}{m}$ (where $m$ is number of phases) reduces total input current ripple without increasing switching frequency.

```
                  +-------[ L1 ]-------[ D1 ]-------+
                  |                                 |
   [PV Array] ----+-------[ L2 ]-------[ D2 ]-------+----> Output V_dc
                  |                                 |
                  +-------[ L3 ]-------[ D3 ]-------+
```

### 2.1.1 Input Current Ripple Cancellation Equation
For an $m$-phase interleaved boost converter operating at duty ratio $D$:
$$\Delta I_{\text{in}} = \frac{V_{\text{in}}}{f_s L} \cdot \frac{(D - \frac{k}{m})(\frac{k+1}{m} - D)}{1/m} \quad \text{for } \frac{k}{m} \le D \le \frac{k+1}{m}$$
where $k = \text{floor}(m D)$.

---

# Unit 3: PWM Schemes & Grid-Tied Renewable Energy Systems

## 3.1 MPPT Derivations: Incremental Conductance

```
       PV Power P
          ^
          |             Peak (MPP) dP/dV = 0
          |                 /\
   dP/dV > 0               /  \            dP/dV < 0
   dI/dV > -I/V           /    \           dI/dV < -I/V
                         /      \
        0+--------------+--------+-------------> Voltage V
```

### 3.1.1 Mathematical Derivation
At the Maximum Power Point (MPP), the derivative of power $P = V \cdot I$ with respect to voltage $V$ is zero:
$$\frac{d P}{d V} = \frac{d (V \cdot I)}{d V} = I + V \frac{d I}{d V} = 0$$

Dividing by $V$:
$$\frac{d I}{d V} = -\frac{I}{V} \quad (\text{At Maximum Power Point MPP})$$

Operating point location conditions:
- **Left of MPP:** $\frac{d P}{d V} > 0 \implies \frac{d I}{d V} > -\frac{I}{V}$ (Increase duty cycle $D$)
- **Right of MPP:** $\frac{d P}{d V} < 0 \implies \frac{d I}{d V} < -\frac{I}{V}$ (Decrease duty cycle $D$)

---

# Unit 4: Wind Energy Conversion Systems (WECS)

## 4.1 Doubly-Fed Induction Generator (DFIG) Drive Dynamics

```
                            [Stator] -------------> Grid (415V 50Hz)
                               |
   [Wind Turbine] ---> [DFIG Generator]
                               |
                            [Rotor] <--- [RSC Converter] <--- (DC Link) ---> [GSC Converter] <---> Grid
```

### 4.1.1 DFIG Rotor Power Transfer Equations
Mechanical power $P_m$ converted by DFIG rotor operating at slip $s = \frac{\omega_s - \omega_r}{\omega_s}$:
$$P_m = (1 - s) P_s$$
$$P_r = -s P_s$$

- **Sub-synchronous Speed ($s > 0, \omega_r < \omega_s$):** Rotor absorbs active power $P_r > 0$ from grid via RSC.
- **Super-synchronous Speed ($s < 0, \omega_r > \omega_s$):** Rotor delivers active power $P_r < 0$ to grid via RSC.

---

## 4.2 Solved Numerical Problem 2: DFIG Rotor Power Flow

**Problem Statement:**  
A $2.0\text{ MW}, 4$-pole, $50\text{ Hz}$ DFIG wind turbine feeds power to a $415\text{ V}$ grid.  
Calculate the stator active power $P_s$, rotor active power $P_r$, and rotor mechanical power $P_m$ when the generator operates at:  
1. Sub-synchronous rotor speed of $1350\text{ RPM}$.  
2. Super-synchronous rotor speed of $1650\text{ RPM}$.  
(Assume total grid power delivered is $2.0\text{ MW}$ and ignore generator copper losses).

### Solution:

#### Step 1: Calculate Synchronous Speed $N_s$
$$N_s = \frac{120 f}{P} = \frac{120 \times 50}{4} = 1500\text{ RPM}$$

#### Step 2: Sub-synchronous Operation ($N_r = 1350\text{ RPM}$)
1. **Slip Calculation:**
   $$s = \frac{N_s - N_r}{N_s} = \frac{1500 - 1350}{1500} = \frac{150}{1500} = +0.10 \quad (10\% \text{ slip})$$

2. **Power Split Equations:**
   Total Grid Power $P_{\text{grid}} = P_s + (-P_r) = P_s (1 - s) = 2.0\text{ MW}$.
   - Stator Power: $P_s = \frac{P_{\text{grid}}}{1 - s} = \frac{2.0\text{ MW}}{1 - 0.10} = \frac{2.0}{0.90} = 2.222\text{ MW}$
   - Rotor Power: $P_r = -s P_s = -(0.10 \times 2.222\text{ MW}) = -0.222\text{ MW} = -222\text{ kW}$
   (RSC absorbs $222\text{ kW}$ from grid to feed into rotor).

#### Step 3: Super-synchronous Operation ($N_r = 1650\text{ RPM}$)
1. **Slip Calculation:**
   $$s = \frac{1500 - 1650}{1500} = \frac{-150}{1500} = -0.10 \quad (-10\% \text{ slip})$$

2. **Power Split Equations:**
   - Stator Power: $P_s = \frac{P_{\text{grid}}}{1 - s} = \frac{2.0\text{ MW}}{1 - (-0.10)} = \frac{2.0}{1.10} = 1.818\text{ MW}$
   - Rotor Power: $P_r = -s P_s = -(-0.10 \times 1.818\text{ MW}) = +0.182\text{ MW} = +182\text{ kW}$
   (RSC delivers $182\text{ kW}$ additional power from rotor to grid). Total grid delivery = $1.818 + 0.182 = 2.000\text{ MW}$.

---
