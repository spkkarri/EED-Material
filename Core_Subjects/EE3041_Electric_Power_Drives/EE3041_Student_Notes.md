# EE3041: Electric Power Drives - Comprehensive Student Lecture Notes

---

## Course Metadata & Syllabus Overview
- **Course Code:** EE3041
- **Course Title:** Electric Power Drives
- **Credit Structure:** 3-1-0 (4 Credits)
- **Prerequisites:** EE2020 Electrical Machines I, EE2050 Electrical Machines II, EE3010 Power Electronics, EE3020 Control Systems

---

# Module 1: Fundamentals of Electric Drives

## 1.1 Introduction to Electric Drives
An **Electric Drive** is an electromechanical system designed to convert electrical energy into controlled mechanical energy to drive industrial, commercial, and residential loads. A modern electric drive system comprises five core subsystems:

```
+-------------------+      +-------------------+      +-------------------+      +-------------------+
|  Electrical Energy| ---> | Power Modulator / | ---> |   Electric Motor  | ---> |  Mechanical Load  |
|      Source       |      | Power Converter   |      | (DC / AC / PM)    |      | (Pump, Crane, etc)|
+-------------------+      +-------------------+      +-------------------+      +-------------------+
                                    ^                          |                         |
                                    | Control Signals          | Sensors                 | Sensors
                                    |                          v                         v
                           +-----------------------------------------------------------------+
                           |                     Control Unit / Microcontroller               |
                           +-----------------------------------------------------------------+
```

1. **Power Source:** 1-phase or 3-phase AC utility grid, DC microgrid, or battery bank.
2. **Power Converter (Modulator):** Converts electrical energy from one form to another (AC-DC rectifiers, DC-DC choppers, AC-AC cycloconverters, DC-AC inverters) to match motor requirements.
3. **Electric Motor:** Converts electrical power into mechanical torque ($\text{DC separately excited}$, $\text{3-}\phi\text{ Induction Motor}$, $\text{PMSM}$, $\text{BLDC}$).
4. **Control Unit:** DSP/FPGA-based controller executing speed, torque, or position control algorithms (PI/PID, Vector Control, Direct Torque Control).
5. **Sensing & Feedback Units:** Hall effect current transducers, speed encoders/resolvers, thermal sensors, and DC bus voltage monitors.

---

## 1.2 Fundamental Torque Equation & Dynamic Analysis

The dynamic balance of mechanical torque in an electric drive system coupled to a load is governed by Newton's Second Law for rotational systems.

### 1.2.1 The Fundamental Dynamic Equation
$$T - T_L = J \frac{d\omega_m}{dt} + \omega_m \frac{dJ}{dt}$$

For systems with constant polar moment of inertia ($\frac{dJ}{dt} = 0$):

$$\mathbf{T - T_L = J \frac{d\omega_m}{dt}}$$

Where:
- $T$ = Electromagnetic torque developed by the motor ($\text{N}\cdot\text{m}$)
- $T_L$ = Load torque referred to the motor shaft ($\text{N}\cdot\text{m}$)
- $J$ = Total equivalent polar moment of inertia of the motor-load system referred to the motor shaft ($\text{kg}\cdot\text{m}^2$)
- $\omega_m$ = Angular velocity of the motor shaft ($\text{rad/s}$)
- $\frac{d\omega_m}{dt}$ = Angular acceleration ($\text{rad/s}^2$)

### 1.2.2 Sign Conventions for Torque and Speed
To maintain mathematical consistency across 4 quadrants:
- **Speed ($\omega_m$):** Positive in the arbitrary forward direction (usually counter-clockwise).
- **Motor Electromagnetic Torque ($T$):** Positive if it tends to produce acceleration in the positive direction of speed ($\frac{d\omega_m}{dt} > 0$).
- **Load Torque ($T_L$):** Positive if it opposes motor rotation in the positive direction (acts as a mechanical resistance).

### 1.2.3 Acceleration, Deceleration, and Steady-State Conditions
- **Acceleration ($\frac{d\omega_m}{dt} > 0$):** $T > T_L \implies$ Net accelerating torque $T_{acc} = T - T_L > 0$.
- **Deceleration ($\frac{d\omega_m}{dt} < 0$):** $T < T_L \implies$ Net decelerating torque $T_{dec} = T_L - T > 0$.
- **Steady-State Operation ($\frac{d\omega_m}{dt} = 0$):** $T = T_L$.

```
                    Steady State: T = T_L
                         dω_m/dt = 0
                            |
           +----------------+----------------+
           |                                 |
    Accelerating Region             Decelerating Region
        T > T_L                           T < T_L
      dω_m/dt > 0                       dω_m/dt < 0
```

---

## 1.3 Multi-Quadrant Operation of Drives

Electric drives can operate in four distinct speed-torque quadrants depending on the direction of rotation, direction of torque, and net mechanical power flow ($P_m = T \cdot \omega_m$).

```
                      Speed (ω_m)
                          ^
                          |
      Quadrant II         |         Quadrant I
   Forward Braking        |      Forward Motoring
      T < 0, ω_m > 0      |       T > 0, ω_m > 0
   P_m = T · ω_m < 0      |    P_m = T · ω_m > 0
  (Regeneration / Plug)   |   (Power: Grid -> Load)
                          |
  ------------------------+------------------------> Torque (T)
                          |
     Quadrant III         |         Quadrant IV
   Reverse Motoring       |       Reverse Braking
      T < 0, ω_m < 0      |       T > 0, ω_m < 0
   P_m = T · ω_m > 0      |    P_m = T · ω_m < 0
  (Power: Grid -> Load)   |   (Regeneration / Plug)
                          |
```

### Summary of Four Quadrants

| Quadrant | Name | Speed ($\omega_m$) | Torque ($T$) | Power ($P_m = T \cdot \omega_m$) | Energy Flow Direction |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Q1** | Forward Motoring | $+ (>\!0)$ | $+ (>\!0)$ | $+ (>\!0)$ | Power source $\longrightarrow$ Motor $\longrightarrow$ Mechanical Load |
| **Q2** | Forward Braking | $+ (>\!0)$ | $- (<\!0)$ | $- (<\!0)$ | Mechanical Load $\longrightarrow$ Motor $\longrightarrow$ Source / Braking Resistor |
| **Q3** | Reverse Motoring | $- (<\!0)$ | $- (<\!0)$ | $+ (>\!0)$ | Power source $\longrightarrow$ Motor $\longrightarrow$ Mechanical Load |
| **Q4** | Reverse Braking | $- (<\!0)$ | $+ (>\!0)$ | $- (<\!0)$ | Mechanical Load $\longrightarrow$ Motor $\longrightarrow$ Source / Braking Resistor |

### Practical Example: Hoist / Elevator System
- **Quadrant I (Forward Motoring):** Hoist raising an loaded cage (Speed UP, Torque UP). Motor overcomes gravity.
- **Quadrant II (Forward Braking):** Hoist raising an empty cage or braking while moving UP (Speed UP, Torque DOWN to slow down).
- **Quadrant III (Reverse Motoring):** Hoist lowering an empty cage (Speed DOWN, Torque DOWN). Motor drives cage down against friction.
- **Quadrant IV (Reverse Braking):** Hoist lowering a heavily loaded cage (Speed DOWN, Torque UP). Gravity pulls cage down; motor acts as a generator to hold/slow down the descending load.

---

## 1.4 Load Torque Characteristics

Mechanical loads exhibit varied torque-speed relationship profiles. Load torques are broadly classified into **Passive Torques** and **Active Torques**.

### 1.4.1 Passive vs Active Load Torques
1. **Passive Load Torques:** Torques that always oppose the motion of the drive. When rotation reverses, the direction of passive torque reverses.
   - *Examples:* Dry friction (Coulomb), viscous friction, fluid resistance, cutting torque in lathes.
2. **Active Load Torques:** Torques that retain their sign/direction irrespective of the direction of motor rotation.
   - *Examples:* Gravitational torque (hoist, elevator), tension in unwinders, spring forces.

### 1.4.2 Mathematical Modeling of Load Torques
Load torque can generally be expressed as a polynomial function of speed:

$$T_L = T_{L0} + C \omega_m^k$$

Where $T_{L0}$ is the static Coulomb friction torque.

```
Torque (T_L)
  ^
  |        k = 2 (Fan / Centrifugal Pump: T_L ∝ ω_m^2)
  |       /
  |      /   k = 1 (Viscous Friction / Separately Excited Generator: T_L ∝ ω_m)
  |     /   /
  |    /   /   k = 0 (Constant Torque Load: Hoist, Conveyor)
  |   /   /   /------------------------------------------
  |  /   /   /
  | /   /   /   k = -1 (Constant Power Load: Machine Tool Spindle, Lathe: T_L ∝ 1/ω_m)
  |/___/__ /_____________________________________________
  +--------------------------------------------------------> Speed (ω_m)
```

1. **Constant Torque Loads ($k = 0$):** $T_L = \text{Constant}$. Power $P \propto \omega_m$.
   - *Applications:* Conveyor belts, hoists, positive displacement pumps, cranes.
2. **Linear Torque Loads ($k = 1$):** $T_L \propto \omega_m$. Power $P \propto \omega_m^2$.
   - *Applications:* Separately excited DC generators feeding constant resistance loads, eddy current brakes.
3. **Quadratic Torque Loads ($k = 2$):** $T_L \propto \omega_m^2$. Power $P \propto \omega_m^3$.
   - *Applications:* Centrifugal pumps, fans, blowers, ship propellers. (Significant energy savings achieved via speed control!).
4. **Inverse Speed (Constant Power) Loads ($k = -1$):** $T_L \propto \frac{1}{\omega_m} \implies P = T_L \cdot \omega_m = \text{Constant}$.
   - *Applications:* Metal cutting machine tool spindles, mill winders, lathe operations.

---

## 1.5 Selection of Motor Power Rating & Thermal Modeling

Electric motors are thermally limited. The power rating must be selected such that the maximum operating temperature rise does not exceed the thermal rating of the winding insulation class (Class A: 105°C, Class B: 130°C, Class F: 155°C, Class H: 180°C).

### 1.5.1 Thermal Differential Equation of a Motor
Assuming a homogeneous body undergoing heat generation and heat dissipation:

$$p\, dt = C_{h}\, d\theta + D_{h}\, \theta\, dt$$

Where:
- $p$ = Total heat losses generated in the motor ($\text{W}$)
- $C_h$ = Thermal capacity of the motor ($\text{J/}^\circ\text{C}$)
- $D_h$ = Heat dissipation constant ($\text{W/}^\circ\text{C}$)
- $\theta = T_{motor} - T_{ambient}$ = Temperature rise above ambient ($\text{^\circ C}$)

Solving this first-order differential equation yields the **Heating Curve**:

$$\theta(t) = \theta_{ss} \left(1 - e^{-t/\tau_h}\right) + \theta_0 e^{-t/\tau_h}$$

Where:
- $\theta_{ss} = \frac{p}{D_h}$ = Steady-state temperature rise ($\text{^\circ C}$)
- $\tau_h = \frac{C_h}{D_h}$ = Thermal time constant during heating ($\text{s}$ or $\text{min}$)
- $\theta_0$ = Initial temperature rise at $t = 0$

During **Cooling** ($p = 0$ or reduced speed cooling):

$$\theta(t) = \theta_1 e^{-t/\tau_c}$$

Where $\tau_c$ is the cooling thermal time constant (typically $\tau_c > \tau_h$ for self-cooled surface-ventilated motors because air flow stops when motor stops).

```
Temperature Rise θ
  ^
  |                     Heating Curve: θ(t) = θ_ss (1 - e^(-t/τ_h))
θ_ss|-------------------- - - - - - - - - - - - - - - - - - 
  |                 .---'|
  |             .--'     |
  |         .--'         |   Cooling Curve: θ(t) = θ_1 e^(-t/τ_c)
θ_1|-------+              |   +
  |        |              |  / \
  |        |              | /   \
  |        |              |/     '--.
  +--------+--------------+----------+---------------------> Time t
           t=0            t=t_on     t=t_off
```

### 1.5.2 Standard Duty Cycles (IEC 60034-1)
1. **Continuous Duty (S1):** Operation at constant load for sufficient duration to reach thermal equilibrium ($\theta = \theta_{ss}$).
2. **Short-Time Duty (S2):** Operation at constant load for a period $t_p < \tau_h$, followed by a de-energized rest period long enough for motor to return to ambient temperature.
   - Motor power rating overload factor:
     $$K_{overload} = \sqrt{\frac{1}{1 - e^{-t_p/\tau_h}}}$$
3. **Intermittent Periodic Duty (S3):** Sequence of identical duty cycles consisting of a constant load period $t_{on}$ and a rest period $t_{off}$.
   - **Duty Cycle Factor (Cyclic Duration Factor $D$):**
     $$D = \frac{t_{on}}{t_{on} + t_{off}} \times 100\%$$

### 1.5.3 Equivalent Torque / Power Method for Fluctuating Loads
For a motor subjected to a sequence of variable torque loads $T_1, T_2, \dots, T_n$ for durations $t_1, t_2, \dots, t_n$:

$$T_{eq} = \sqrt{\frac{\sum_{i=1}^n T_i^2 \cdot t_i}{\sum_{i=1}^n t_i}}$$

$$P_{eq} = \sqrt{\frac{\sum_{i=1}^n P_i^2 \cdot t_i}{\sum_{i=1}^n t_i}}$$

The motor rated torque $T_{rated}$ must satisfy: $T_{rated} \ge T_{eq}$ and $T_{max} \le T_{peak\_capability}$.

---

## 1.6 Worked Examples: Module 1

### Problem 1.1: Multi-Quadrant Dynamic Acceleration Analysis
A drive system has a combined moment of inertia $J = 5\,\text{kg}\cdot\text{m}^2$. The motor delivers an electromagnetic torque $T = 150 - 0.1\omega_m\,\text{N}\cdot\text{m}$, while the load torque is $T_L = 50 + 0.05\omega_m\,\text{N}\cdot\text{m}$ (where $\omega_m$ is in $\text{rad/s}$).
1. Calculate the steady-state operating speed $\omega_{ss}$.
2. Determine the time taken for the drive to accelerate from rest ($\omega_m = 0$) to 95% of steady-state speed.

**Solution:**
1. At steady state, $\frac{d\omega_m}{dt} = 0 \implies T = T_L$:
   $$150 - 0.1\omega_m = 50 + 0.05\omega_m \implies 0.15\omega_m = 100 \implies \mathbf{\omega_{ss} = 666.67\,\text{rad/s}}$$
2. Dynamic equation:
   $$T - T_L = J \frac{d\omega_m}{dt} \implies (150 - 0.1\omega_m) - (50 + 0.05\omega_m) = 5 \frac{d\omega_m}{dt}$$
   $$100 - 0.15\omega_m = 5 \frac{d\omega_m}{dt} \implies \frac{d\omega_m}{dt} + 0.03\omega_m = 20$$
   Solving the linear differential equation with $\omega_m(0) = 0$:
   $$\omega_m(t) = 666.67 \left(1 - e^{-0.03 t}\right)$$
   For $\omega_m(t_1) = 0.95 \times 666.67 = 633.33\,\text{rad/s}$:
   $$1 - e^{-0.03 t_1} = 0.95 \implies e^{-0.03 t_1} = 0.05$$
   $$-0.03 t_1 = \ln(0.05) = -2.9957 \implies \mathbf{t_1 = 99.86\,\text{seconds}}$$

---

# Module 2: DC Motor Drives

## 2.1 DC Motor Dynamics & Speed-Torque Equations

Separately excited DC motors are widely used in variable-speed applications due to decoupled control of field flux and armature current.

```
       Armature Circuit                            Field Circuit
    +---[ R_a ]---[ L_a ]---+                   +---[ R_f ]---[ L_f ]---+
    |                       |                   |                       |
   (+)                     (+)                 (+)                     (+)
   V_a                    E_b (Back-EMF)       V_f                    I_f
   (-)                     (-)                 (-)                     (-)
    |                       |                   |                       |
    +-----------------------+                   +-----------------------+
```

### Core Equations
1. **Back-EMF Equation:**
   $$E_b = K_a \Phi \omega_m = K_m \omega_m$$
   Where $K_a = \frac{P Z}{2\pi A}$ is the motor constant, $\Phi$ is flux per pole, and $K_m = K_a \Phi$.
2. **Electromagnetic Torque Equation:**
   $$T_e = K_a \Phi I_a = K_m I_a$$
3. **Armature Voltage Equation (Steady State):**
   $$V_a = E_b + I_a R_a = K_m \omega_m + I_a R_a$$
4. **Fundamental Speed-Torque Relation:**
   $$\omega_m = \frac{V_a}{K_m} - \frac{R_a}{K_m^2} T_e$$

```
Speed (ω_m)
  ^
  |  V_a3 > V_a2 > V_a1 (Armature Voltage Control: Constant Torque Region)
  |----------------------\ (V_a3)
  |                       \
  |------------------------\ (V_a2)
  |                         \
  |--------------------------\ (V_a1)
  |                           \
  +--------------------------------------------------------> Torque (T_e)
```

---

## 2.2 Single-Phase Rectifier-Fed DC Drives

Phase-controlled thyristor converters regulate armature voltage $V_a$ by varying the firing angle $\alpha$.

```
1-Phase AC Input ---> [ Single-Phase Fully-Controlled Converter ] ---> DC Motor Armature
                             (4 SCRs: T1, T2, T3, T4)
```

### 2.2.1 Single-Phase Fully-Controlled Converter Drive (2-Quadrant Operation)
- **Circuit Configuration:** Bridge converter with 4 SCRs connected across armature.
- **Continuous Conduction Mode (CCM):** Armature current $i_a(t) > 0$ continuously.
  $$\mathbf{V_a = \frac{2 V_m}{\pi} \cos\alpha}$$
  Where $V_m = \sqrt{2} V_{rms}$ is peak supply AC voltage.

- **Speed Equation under CCM:**
  $$\omega_m = \frac{2 V_m}{\pi K_m} \cos\alpha - \frac{R_a}{K_m^2} T_e$$

- **Discontinuous Conduction Mode (DCM):** Current drops to zero at extinction angle $\beta$ ($\pi + \alpha < \beta < \pi + \alpha + \gamma$).
  $$V_a = \frac{V_m}{\pi} \left( \cos\alpha - \cos\beta \right) + \frac{\pi - (\beta - \alpha)}{\pi} E_b$$

```
CCM vs DCM Speed-Torque Characteristics:
Speed (ω_m)
  ^
  |      DCM (Poor Speed Regulation / Steep Drop)
  |     /
  |    /      CCM (Linear Parallel Slopes: -R_a / K_m^2)
  |   /      /
  |  /      /   α = 0°
  | /      /   /
  |/______/___/______________________________________ α = 60°
  +--------------------------------------------------------> Torque / I_a
```

### 2.2.2 Single-Phase Half-Controlled (Semi) Converter Drive (1-Quadrant Operation)
- **Circuit Configuration:** 2 SCRs + 2 Diodes (or 2 SCRs, 2 Diodes + Freewheeling Diode $D_{fw}$).
- **Average Armature Voltage (CCM):**
  $$\mathbf{V_a = \frac{V_m}{\pi} \left(1 + \cos\alpha\right)}$$
  *(Note: $V_a \ge 0$ always $\implies$ No regenerative braking possible).*

---

## 2.3 Three-Phase Rectifier-Fed DC Drives

For high-power drives ($> 15\,\text{kW}$), 3-phase converters are employed to minimize current ripple and improve power factor.

### 2.3.1 Three-Phase Fully-Controlled Converter Drive
- **Circuit Configuration:** 6 SCRs ($T_1$ to $T_6$) arranged in a 3-phase bridge.
- **Average Armature Voltage (CCM):**
  $$\mathbf{V_a = \frac{3 \sqrt{3} V_{m,ph}}{\pi} \cos\alpha = \frac{3 V_{m,LL}}{\pi} \cos\alpha}$$
  Where $V_{m,LL} = \sqrt{2} V_{line,rms}$.

- **Speed Equation (CCM):**
  $$\omega_m = \frac{3 V_{m,LL}}{\pi K_m} \cos\alpha - \frac{R_a}{K_m^2} T_e$$

### 2.3.2 Three-Phase Half-Controlled Converter Drive
- **Average Armature Voltage (CCM):**
  $$\mathbf{V_a = \frac{3 V_{m,LL}}{2\pi} \left(1 + \cos\alpha\right)}$$

---

## 2.4 Chopper-Fed DC Motor Drives

DC-DC choppers operate from fixed DC sources (batteries, DC microgrids, rectified AC) using high-speed semiconductor switches (IGBTs/MOSFETs) with Pulse-Width Modulation (PWM).

Duty cycle: $D = \frac{t_{on}}{T_s} = f_s \cdot t_{on}$ ($0 \le D \le 1$).

### 2.4.1 Motoring (Class A / Step-Down Chopper) - Quadrant I
- **Operation:** Switch $S_1$ ON for $t_{on}$; armature current ramps up through source. Switch $S_1$ OFF for $t_{off}$; current freewheels through $D_f$.
- **Armature Voltage:** $V_a = D \cdot V_{dc}$.
- **Speed Equation:**
  $$\mathbf{\omega_m = \frac{D \cdot V_{dc}}{K_m} - \frac{R_a}{K_m^2} T_e}$$

```
Class A Chopper Circuit:
   +---[ S1 (IGBT) ]---+-------[ L_a ]---[ R_a ]---( E_b )---++
   |                   |                                     |
 (+)                   |                                    (-)
 V_dc               [ D_f ]                                 V_dc
 (-)                   |                                     |
   +-------------------+-------------------------------------+
```

### 2.4.2 Regenerative Braking (Class B / Step-Up Chopper) - Quadrant II
- **Operation:** Motor acts as a generator ($E_b > V_a$). Switch $S_2$ ON; energy stored in armature inductor $L_a$. Switch $S_2$ OFF; stored energy dumped back to DC source via diode $D_2$.
- **Average Terminal Voltage across Switch:** $V_a = (1 - D) V_{dc}$.
- **Power Flow:** Mechanical Load $\longrightarrow$ Armature $\longrightarrow$ DC Bus.
- **Condition for Braking:** $\omega_m > \frac{(1-D)V_{dc}}{K_m}$.

### 2.4.3 Four-Quadrant Chopper Drive (Class E / H-Bridge PWM)
- **Topological Structure:** 4 IGBTs ($S_1, S_2, S_3, S_4$) with antiparallel diodes ($D_1, D_2, D_3, D_4$).

```
        +-------[ S1 ]-------+-------[ S3 ]-------+
        |        |D1         |        |D4         |
       (+)       +--+        |        +--+       (-)
      V_dc          |        |           |       V_dc
       (-)       <--+        |        <--+        |
        |      (Armature)----+---( M )---+        |
        |        |           |           |        |
        |        |D2         |           |D3      |
        +-------[ S2 ]-------+-------[ S4 ]-------+
                 |--+                 |--+
                    |                    |
                 <--+                 <--+
```

- **Bipolar PWM Strategy:**
  - $S_1, S_4$ gated simultaneously; $S_2, S_3$ gated with complementary signal.
  - $V_a = (2D - 1) V_{dc}$.
  - $D > 0.5 \implies V_a > 0$ (Forward operation Q1/Q2).
  - $D < 0.5 \implies V_a < 0$ (Reverse operation Q3/Q4).

---

## 2.5 Worked Examples: Module 2

### Problem 2.1: 3-Phase Converter Fed DC Drive Calculation
A $220\,\text{V}$, $1500\,\text{rpm}$, $50\,\text{A}$ separately excited DC motor has an armature resistance $R_a = 0.2\,\Omega$. It is fed from a 3-phase fully-controlled converter connected to a $400\,\text{V}$ (line-to-line), $50\,\text{Hz}$ AC supply. Motor field flux is rated.
1. Calculate the motor voltage constant $K_m$ in $\text{V}/(\text{rad/s})$.
2. Determine the firing angle $\alpha$ required to run the motor at $1200\,\text{rpm}$ delivering rated torque.
3. Calculate the motor speed when $\alpha = 60^\circ$ and the load torque is 50% of rated torque. (Assume continuous conduction).

**Solution:**
1. Rated back-EMF at rated speed ($1500\,\text{rpm}$):
   $$\omega_{m,rated} = \frac{2\pi \times 1500}{60} = 157.08\,\text{rad/s}$$
   $$E_{b,rated} = V_a - I_a R_a = 220 - (50 \times 0.2) = 210\,\text{V}$$
   $$\mathbf{K_m = \frac{E_{b,rated}}{\omega_{m,rated}} = \frac{210}{157.08} = 1.3369\,\text{V}/(\text{rad/s})}$$

2. At $1200\,\text{rpm}$ under rated torque ($I_a = 50\,\text{A}$):
   $$\omega_m = \frac{2\pi \times 1200}{60} = 125.66\,\text{rad/s}$$
   $$E_b = K_m \omega_m = 1.3369 \times 125.66 = 168.0\,\text{V}$$
   $$V_a = E_b + I_a R_a = 168.0 + (50 \times 0.2) = 178.0\,\text{V}$$
   Converter output equation:
   $$V_a = \frac{3 \sqrt{2} V_{LL,rms}}{\pi} \cos\alpha = \frac{3 \sqrt{2} \times 400}{\pi} \cos\alpha = 540.19 \cos\alpha$$
   $$178.0 = 540.19 \cos\alpha \implies \cos\alpha = 0.3295 \implies \mathbf{\alpha = 70.76^\circ}$$

3. For $\alpha = 60^\circ$ and $T_L = 0.5 T_{rated} \implies I_a = 0.5 \times 50 = 25\,\text{A}$:
   $$V_a = 540.19 \cos(60^\circ) = 270.10\,\text{V}$$
   $$E_b = V_a - I_a R_a = 270.10 - (25 \times 0.2) = 265.10\,\text{V}$$
   $$\omega_m = \frac{E_b}{K_m} = \frac{265.10}{1.3369} = 198.30\,\text{rad/s}$$
   $$\mathbf{N = \frac{60 \times 198.30}{2\pi} = 1893.6\,\text{rpm}}$$

---

# Module 3: Induction Motor Drives

## 3.1 Review of Induction Motor Equivalent Circuit & Speed-Torque Characteristics

```
        +---[ R_s ]---[ jX_s ]---+---+---[ jX'_r ]---[ R'_r/s ]---+
        |                        |   |                             |
       (+)                      (+) (+)                           (+)
       V_s                      I_m jX_m                          E'_r
       (-)                      (-) (-)                           (-)
        |                        |   |                             |
        +------------------------+---+-----------------------------+
```

### Electromagnetic Torque Formula
$$T_e = \frac{3 P}{2 \omega_s} \cdot \frac{V_s^2 \cdot (R'_r / s)}{\left(R_s + \frac{R'_r}{s}\right)^2 + (X_s + X'_r)^2}$$

Where $s = \frac{\omega_s - \omega_m}{\omega_s}$ is the slip, $\omega_s = \frac{2\pi f}{p}$ is synchronous angular speed ($p$ = pole pairs).

---

## 3.2 Stator Voltage Control

By varying the RMS stator voltage $V_s$ at constant line frequency $f$, the developed torque varies quadratically ($T_e \propto V_s^2$).

```
Speed (N)
  ^
 N_s|------------------------------------
    |               / \  V_s = V_rated
    |              /   \
    |             /     \  V_s = 0.8 V_rated
    |            /       \
    |           /         \  V_s = 0.6 V_rated
    |  Load    /           \
    |  Torque /             \
    +--------+---------------+-----------> Torque (T)
```

### Limitations of Stator Voltage Control
- Torque capability drops sharply ($T_{max} \propto V_s^2$).
- High rotor $I^2 R$ losses at high slips ($s \cdot P_{airgap}$ dissipated in rotor) $\implies$ extremely low efficiency at reduced speeds.
- Suitable primarily for low-starting-torque fan/pump loads over a narrow speed range.

---

## 3.3 Variable Frequency & V/f Control

To achieve wide-range speed control with high efficiency and constant torque capability, both stator voltage $V_s$ and stator frequency $f$ are varied simultaneously.

### 3.3.1 Principle of Constant V/f Control
Air-gap flux magnitude:

$$\Phi_g \approx \frac{E_s}{f} \approx \frac{V_s}{f}$$

To maintain constant peak flux (preventing magnetic core saturation while maximizing torque per ampere), the ratio $\frac{V_s}{f}$ is held constant up to rated base frequency $f_b$ ($50\,\text{Hz}$ or $60\,\text{Hz}$).

```
Voltage V_s / Flux Φ_g
  ^
V_rated|-------------+------------------- Constant Voltage / Field Weakening Region
       |            /                     (V_s = V_rated, Φ_g ∝ 1/f, T_max ∝ 1/f^2)
       |           /
       |  Constant/ V/f Region
       |   (T_max = Constant)
V_boost|--+      /
       |  |     /
       +--+----+-------------------------> Frequency f (Hz)
          0   f_b (Base Freq)
```

### 3.3.2 Low-Frequency Voltage Boost
At low frequencies ($f < 5\,\text{Hz}$), the stator resistance drop $I_s R_s$ becomes significant relative to $V_s$. To compensate and maintain constant $\Phi_g$:

$$V_s = I_s R_s + E_s = I_s R_s + k \cdot f$$

An additional **Voltage Boost ($V_{boost}$)** is added at low speeds.

### 3.3.3 Field Weakening Region ($f > f_b$)
Above base frequency $f_b$, stator voltage cannot exceed rated inverter voltage limit ($V_{max} = V_{rated}$).
- Voltage is held constant at $V_{rated}$.
- Flux drops inversely with frequency: $\Phi_g \propto \frac{1}{f}$.
- Maximum breakdown torque capability drops as: $T_{max} \propto \frac{1}{f^2}$ (Constant Power operation).

---

## 3.4 Static Rotor Resistance Control

For Wound Rotor Induction Motors (WRIM), speed control below synchronous speed can be achieved by placing a 3-phase diode bridge rectifier across rotor slip rings, feeding a single DC chopper and external resistor $R_{ext}$.

```
Rotor Slip Rings ---> [ 3-Phase Diode Bridge ] ---> [ DC Link Inductor L_d ] ---> +---[ R_ext ]---+
                                                                                 |            |
                                                                                (+)          [ S ] (Chopper)
                                                                                V_d           |
                                                                                 |            |
                                                                                 +------------+
```

### Equivalent Rotor Resistance Formulation
By varying duty cycle $D = \frac{t_{on}}{T_s}$ of chopper switch $S$:
- When $S$ is ON ($t_{on}$), $R_{ext}$ is shorted ($R_{eq\_DC} = 0$).
- When $S$ is OFF ($t_{off}$), $R_{ext}$ is in circuit ($R_{eq\_DC} = R_{ext}$).
- Effective DC resistance: $R_{d,eff} = (1 - D) R_{ext}$.
- Equivalent AC rotor resistance per phase referred to rotor:
  $$\mathbf{R_{eq} = R_r + 0.5 (1 - D) R_{ext}}$$

---

## 3.5 Slip Power Recovery Schemes

Instead of dissipating slip power $s \cdot P_{ag}$ as heat in rotor resistors, slip power recovery schemes return it back to the AC grid, significantly increasing system efficiency.

### 3.5.1 Static Kramer Drive (Sub-Synchronous Speed Range)
- **Topological Structure:** Wound rotor slip rings feed a 3-phase diode bridge rectifier $\longrightarrow$ DC link inductor $L_d$ $\longrightarrow$ 3-phase Line-Commutated Thyristor Inverter operating in inversion mode ($\alpha > 90^\circ$) connected back to the AC grid via a step-up transformer.

```
       +--------------------+      +-----------------------+      +-----------------------+
       | Slip Rings of WRIM | ---> | 3-Phase Diode Bridge  | ---> | DC Link Inductor L_d  |
       +--------------------+      +-----------------------+      +-----------------------+
                                                                              |
                                                                              v
   AC Mains Utility Grid <--- [ Step-up Transformer ] <--- [ Line-Commutated Inverter (α>90°) ]
```

- **DC Link Voltage Equations:**
  From diode rectifier: $V_{d1} = \frac{3\sqrt{6}}{\pi} s \cdot V_{r0} = 1.35 s \cdot V_{r0}$ (where $V_{r0}$ is rotor voltage at standstill).
  From thyristor inverter: $V_{d2} = -\frac{3\sqrt{6}}{\pi} V_T \cos\alpha = -1.35 V_T \cos\alpha$.
  At equilibrium ($V_{d1} + V_{d2} = 0$):
  $$1.35 s \cdot V_{r0} + 1.35 V_T \cos\alpha = 0 \implies \mathbf{s = -\frac{V_T}{V_{r0}} \cos\alpha = a \cdot |\cos\alpha|}$$
- **Speed Control:** Changing inverter firing angle $\alpha$ directly controls slip $s$ and motor speed $\omega_m = (1-s)\omega_s$.

### 3.5.2 Static Scherbius Drive (Sub- and Super-Synchronous Operation)
Replaces the diode bridge and line-commutated inverter with **Bi-directional Power Converters** (e.g., Cycloconverters or back-to-back PWM Voltage Source Inverters).
- **Sub-synchronous Motoring ($s > 0$):** Slip power flows from rotor $\longrightarrow$ grid.
- **Super-synchronous Motoring ($s < 0$):** Power flows from grid $\longrightarrow$ rotor (Motor runs above synchronous speed up to $1.5 \omega_s$).

---

## 3.6 Field Oriented Control (FOC / Vector Control)

Field Oriented Control transforms complex, coupled 3-phase AC induction motor dynamics into decoupled DC-motor-like control by transforming AC quantities into a rotating synchronous $d$-$q$ reference frame aligned with rotor flux vector $\vec{\lambda}_r$.

```
Decoupling Analogy:
DC Motor:              Field Current I_f ----> Directs Flux (Φ)
                       Armature Current I_a -> Directs Torque (T_e)

Induction Motor (FOC): d-axis Current i_ds ---> Directs Rotor Flux (λ_r)
                       q-axis Current i_qs ---> Directs Torque (T_e)
```

### 3.6.1 Reference Frame Transformations
1. **Clarke Transformation ($abc \to \alpha\beta$ stationary frame):**
   $$\begin{bmatrix} i_\alpha \\ i_\beta \end{bmatrix} = \begin{bmatrix} 1 & -\frac{1}{2} & -\frac{1}{2} \\ 0 & \frac{\sqrt{3}}{2} & -\frac{\sqrt{3}}{2} \end{bmatrix} \begin{bmatrix} i_a \\ i_b \\ i_c \end{bmatrix}$$

2. **Park Transformation ($\alpha\beta \to dq$ synchronously rotating frame at flux angle $\theta_e$):**
   $$\begin{bmatrix} i_{ds} \\ i_{qs} \end{bmatrix} = \begin{bmatrix} \cos\theta_e & \sin\theta_e \\ -\sin\theta_e & \cos\theta_e \end{bmatrix} \begin{bmatrix} i_\alpha \\ i_\beta \end{bmatrix}$$

```
                β-axis (Stationary)
                  ^       q-axis (Rotating at ω_e)
                  |        ^
                  |  i_s   |  / i_qs
                  |   *    | /
                  |  /|    |/
                  | / |    +--------> d-axis (Aligned with λ_r)
                  |/  |   /  θ_e
                  +---+--+--------------> α-axis (Stationary)
                     i_α
```

### 3.6.2 Fundamental FOC Torque & Flux Equations
Under perfect rotor flux orientation ($\lambda_{qr} = 0$ and $\lambda_{dr} = \lambda_r$):
1. **Rotor Flux Dynamics:**
   $$\tau_r \frac{d\lambda_r}{dt} + \lambda_r = L_m i_{ds}$$
   Where $\tau_r = \frac{L_r}{R_r}$ is the rotor thermal time constant.
2. **Electromagnetic Torque Equation:**
   $$\mathbf{T_e = \frac{3}{2} \frac{P}{2} \frac{L_m}{L_r} \lambda_r i_{qs}}$$
3. **Slip Frequency Equation (Indirect FOC):**
   $$\mathbf{\omega_{sl} = \omega_e - \omega_r = \frac{L_m}{\tau_r \lambda_r} i_{qs} = \frac{i_{qs}}{\tau_r i_{ds}}}$$

### 3.6.3 Direct vs Indirect FOC
- **Direct FOC (DFOC):** Rotor flux position $\theta_e$ is directly calculated using flux sensors (Hall probes) or open-loop voltage-current flux observers.
- **Indirect FOC (IFOC):** Rotor flux position $\theta_e$ is synthesized by integrating measured rotor speed $\omega_r$ plus calculated slip frequency $\omega_{sl}$:
  $$\theta_e = \int \left( \omega_r + \frac{i_{qs}^*}{\tau_r i_{ds}^*} \right) dt$$

```
Indirect Field Oriented Control (IFOC) Block Diagram:

  T_e* ---> [ Speed / Torque Ctrl ] ---> i_qs* ---\
                                                   +--> [ Inv Park (dq -> αβ) ] ---> [ SVPWM Inverter ] ---> IM Motor
  λ_r* ---> [ Flux Controller ]     ---> i_ds* ---/           ^                                               |
                                                              | θ_e                                           | (i_a, i_b)
  i_qs*, i_ds* ---> [ Slip Calc: ω_sl = i_qs*/(τ_r i_ds*) ] --+                                                 v
                                  ^                           |                                       [ Clarke Transformation ]
                                  |                           |                                               | (i_α, i_β)
  Encoder Speed ω_r --------------+---------------------------+-----------------------------------------------+
```

---

## 3.7 Direct Torque Control (DTC)

Direct Torque Control (pioneered by Depenbrock and Takahashi) controls stator flux magnitude $|\vec{\lambda}_s|$ and electromagnetic torque $T_e$ directly without inner current loops, rotating reference frame transformations, or PWM modulators.

```
                    DTC Architecture:
                          +-------------------------+
    Stator Flux Ref λ_s*  | Stator Flux Hysteresis  | ---\
    Actual Flux |λ_s| --->| Controller (2-Level)    |    |
                          +-------------------------+    |
                                                         +---> [ Optimum Switching ] ---> 3-Phase VSI
                          +-------------------------+    |     Table lookup             (Switches S1-S6)
    Torque Ref T_e* ----->| Torque Hysteresis       |    |
    Actual Torque T_e --->| Controller (3-Level)    | ---/
                          +-------------------------+
                                       ^
                                       | Sector Number S_k (1 to 6)
                          [ Sector Estimator θ_s ]
```

### 3.7.1 Voltage Vector Selection Principle
Stator flux vector integration:

$$\vec{\lambda}_s(t) = \int \left(\vec{V}_s - \vec{I}_s R_s\right) dt \approx \vec{\lambda}_s(0) + \vec{V}_s \Delta t$$

By selecting one of 6 active voltage vectors ($V_1$ to $V_6$) or 2 zero vectors ($V_0, V_7$) produced by a 3-phase VSI, stator flux $\vec{\lambda}_s$ can be rapidly steered to change its magnitude and angle relative to rotor flux $\vec{\lambda}_r$.

$$T_e = \frac{3}{2} \frac{P}{2} \frac{L_m}{\sigma L_s L_r} |\vec{\lambda}_s| |\vec{\lambda}_r| \sin\delta$$

Where $\delta$ is the load angle between stator and rotor flux vectors.

### 3.7.2 Classic DTC Switching Table

| Flux Error $d\lambda$ | Torque Error $dT$ | Sector 1 ($30^\circ \le \theta_s < 90^\circ$) | Sector 2 | Sector 3 | Sector 4 | Sector 5 | Sector 6 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Increase ($+1$)** | **Increase ($+1$)** | $V_2 (110)$ | $V_3$ | $V_4$ | $V_5$ | $V_6$ | $V_1$ |
| | **Zero ($0$)** | $V_7 (111)$ | $V_0$ | $V_7$ | $V_0$ | $V_7$ | $V_0$ |
| | **Decrease ($-1$)** | $V_6 (101)$ | $V_1$ | $V_2$ | $V_3$ | $V_4$ | $V_5$ |
| **Decrease ($-1$)** | **Increase ($+1$)** | $V_3 (010)$ | $V_4$ | $V_5$ | $V_6$ | $V_1$ | $V_2$ |
| | **Zero ($0$)** | $V_0 (000)$ | $V_7$ | $V_0$ | $V_7$ | $V_0$ | $V_7$ |
| | **Decrease ($-1$)** | $V_5 (001)$ | $V_6$ | $V_1$ | $V_2$ | $V_3$ | $V_4$ |

---

## 3.8 Sensorless Speed Estimation Overview

Eliminating mechanical speed encoders improves reliability and reduces drive cost. Common speed estimation techniques:

1. **Model Reference Adaptive System (MRAS):**
   - **Reference Model:** Voltage model of induction motor (independent of rotor speed $\omega_r$).
   - **Adaptive Model:** Current model of induction motor (dependent on rotor speed $\omega_r$).
   - Adaptation mechanism (PI controller) processes rotor flux error vector to adjust estimated speed $\hat{\omega}_r$ until error vanishes.

```
                        +--------------------------------+
     Stator Volt/Curr ->| Voltage Model (Ref Model)      | ---\ (λ_r_v)
                        +--------------------------------+    |
                                                              +--> [ Adapt Error e ] -> [ PI Regulator ] -> Speed Est ω^_r
                        +--------------------------------+    |
     Stator Curr ------->| Current Model (Adaptive Model) | ---/ (λ_r_c)
                        +--------------------------------+
                                       ^
                                       | Estimated Speed ω^_r Feedback
                                       +-----------------------------------
```

2. **Extended Kalman Filter (EKF):** Stochastic optimal state observer estimating flux, current, and speed in noisy environment.
3. **Low-Speed Challenges:** Open-loop integration drift, inverter nonlinearities, and stator resistance variations at low frequencies ($< 1\,\text{Hz}$).

---

## 3.9 Worked Examples: Module 3

### Problem 3.1: Induction Motor V/f Speed Control Calculation
A $415\,\text{V}$, $50\,\text{Hz}$, 4-pole, Y-connected induction motor has the following parameters referred to stator: $R_s = 0.5\,\Omega$, $R'_r = 0.4\,\Omega$, $X_s = X'_r = 1.2\,\Omega$, $X_m = 35\,\Omega$.
The motor is driven by a constant V/f inverter.
1. Calculate the synchronous speed and full-load speed at $50\,\text{Hz}$ if rated slip is $4\%$.
2. Calculate the required stator voltage and slip speed at $30\,\text{Hz}$ to produce rated electromagnetic torque. (Neglect $R_s$ drop for approximation, then refine).

**Solution:**
1. At $50\,\text{Hz}$ ($p = 2$ pole pairs):
   $$\omega_{s,50} = \frac{2\pi \times 50}{2} = 157.08\,\text{rad/s} \quad (1500\,\text{rpm})$$
   $$s = 0.04 \implies \omega_{m,50} = (1 - 0.04) \times 157.08 = 150.796\,\text{rad/s} \quad (\mathbf{1440\,\text{rpm}})$$

2. At $30\,\text{Hz}$:
   $$\omega_{s,30} = \frac{2\pi \times 30}{2} = 94.25\,\text{rad/s} \quad (900\,\text{rpm})$$
   Phase voltage at $50\,\text{Hz}$: $V_{ph,50} = \frac{415}{\sqrt{3}} = 239.6\,\text{V}$.
   Under ideal V/f ratio:
   $$V_{ph,30} = 239.6 \times \left(\frac{30}{50}\right) = \mathbf{143.76\,\text{V phase}} \quad (\mathbf{249.0\,\text{V line-to-line}})$$
   Under constant V/f control below base speed, slip frequency $\Delta f = s \cdot f$ required to produce rated torque remains constant!
   At $50\,\text{Hz}$: $\Delta f = 0.04 \times 50 = 2.0\,\text{Hz}$.
   Therefore, at $30\,\text{Hz}$:
   $$s_{30} = \frac{\Delta f}{f_{new}} = \frac{2.0}{30} = \mathbf{0.0667 \quad (6.67\%)}$$
   $$\omega_{m,30} = (1 - s_{30}) \omega_{s,30} = (1 - 0.0667) \times 94.25 = \mathbf{87.96\,\text{rad/s} \quad (840\,\text{rpm})}$$

---

# Module 4: Permanent Magnet Motor Drives

## 4.1 Permanent Magnet Synchronous Motor (PMSM) Drives

PMSMs utilize high-energy permanent magnets (NdFeB) mounted on the rotor, combined with sinusoidal stator windings to produce sinusoidal back-EMF waveforms.

```
       PMSM Motor Cross-Section             Rotor Configurations:
             Stator
           /---------\
          /  Phase A  \               Surface Permanent Magnet (SPM)
         | Phase C     |              - L_d = L_q (Non-salient)
         |   [Rotor]   |              Interior Permanent Magnet (IPM)
          \  Phase B  /               - L_q > L_d (Reluctance torque capability!)
           \---------/
```

### 4.1.1 Voltage & Torque Equations in $d$-$q$ Frame
1. **Stator Voltage Equations:**
   $$v_{ds} = R_s i_{ds} + \frac{d\lambda_{ds}}{dt} - \omega_e \lambda_{qs}$$
   $$v_{qs} = R_s i_{qs} + \frac{d\lambda_{qs}}{dt} + \omega_e \lambda_{ds}$$
   Where $\lambda_{ds} = L_d i_{ds} + \Phi_{pm}$ and $\lambda_{qs} = L_q i_{qs}$.

2. **Electromagnetic Torque Equation:**
   $$\mathbf{T_e = \frac{3}{2} \frac{P}{2} \left[ \Phi_{pm} i_{qs} + (L_d - L_q) i_{ds} i_{qs} \right]}$$

   - **First Term ($\frac{3}{2} \frac{P}{2} \Phi_{pm} i_{qs}$):** Permanent Magnet Synchronous Torque.
   - **Second Term ($\frac{3}{2} \frac{P}{2} (L_d - L_q) i_{ds} i_{qs}$):** Reluctance Torque (present in Interior PM motors where $L_q > L_d$).

### 4.1.2 Maximum Torque Per Ampere (MTPA) Control
- **Surface PM (SPM) Motors ($L_d = L_q$):** Reluctance torque is zero. Maximum torque per ampere is achieved by setting $i_{ds}^* = 0$.
- **Interior PM (IPM) Motors ($L_q > L_d$):** Negative $d$-axis current ($i_{ds}^* < 0$) is injected to exploit reluctance torque and achieve MTPA.

---

## 4.2 Brushless DC (BLDC) Motor Drives

BLDC motors feature concentrated stator windings and surface rotor magnets producing a **Trapezoidal Back-EMF** profile.

```
Trapezoidal Back-EMF vs Sinusoidal Back-EMF:

BLDC Back-EMF (Phase A):                   PMSM Back-EMF (Phase A):
        +----+                                    .--.
       /      \                                 .'    '.
  ----+--------+-----> time                ----+--------+-----> time
       \      /                                 '.    .'
        +----+                                    '--'
```

### 4.2.1 120° Conduction & Hall Sensor Commutation
- Driven by a 3-phase VSI operating in $120^\circ$ electrical conduction mode.
- At any instant, exactly **two phase windings** are energized in series while the third phase is floating.
- Three Hall-effect sensors placed $120^\circ$ apart provide rotor position feedback for electronic commutation every $60^\circ$ electrical.

```
Commutation Sequence (6-Step Inverter Control):

Step   Hall (H1 H2 H3)   ON Transistors   Current Path
1      1  0  0            Q1, Q4           Phase A ---> Phase B
2      1  1  0            Q1, Q6           Phase A ---> Phase C
3      0  1  0            Q3, Q6           Phase B ---> Phase C
4      0  1  1            Q3, Q2           Phase B ---> Phase A
5      0  0  1            Q5, Q2           Phase C ---> Phase A
6      1  0  1            Q5, Q4           Phase C ---> Phase B
```

### 4.2.2 Torque Generation in BLDC
During each $120^\circ$ flat-top interval, $e_A = E_p$, $e_B = -E_p$, $i_A = I_{dc}$, $i_B = -I_{dc}$.
Total electromagnetic torque:

$$\mathbf{T_e = \frac{2 E_p I_{dc}}{\omega_m} = 2 K_e I_{dc}}$$

---

## 4.3 Comprehensive Comparison: PMSM vs BLDC Motor Drives

| Feature / Parameter | Permanent Magnet Synchronous Motor (PMSM) | Brushless DC Motor (BLDC) |
| :--- | :--- | :--- |
| **Back-EMF Waveform** | Sinusoidal | Trapezoidal ($120^\circ$ flat-top) |
| **Stator Winding** | Sinusoidally distributed | Concentrated (short-pitch) |
| **Inverter Conduction** | $180^\circ$ continuous conduction | $120^\circ$ discrete conduction |
| **Control Algorithm** | Vector Control (FOC) / SVPWM | 6-Step Electronic Commutation / PWM |
| **Position Sensor** | High-res Encoder / Resolver (continuous) | 3 Hall-effect sensors ($60^\circ$ resolution) |
| **Torque Ripple** | Exceptionally low (smooth motion) | Moderate (commutation torque ripples) |
| **Power Density & Efficiency** | High efficiency across wide speed range | High efficiency, lower system complexity |
| **Applications** | Robotics, Electric Vehicles, Servo Drives | Power tools, computer fans, drones, HVAC |

---

## 4.4 Worked Examples: Module 4

### Problem 4.1: BLDC Motor Torque & Inverter Calculation
A 3-phase, 4-pole BLDC motor has a back-EMF constant $K_e = 0.05\,\text{V}/(\text{rad/s})$ per phase. The motor operates from a $48\,\text{V}$ DC bus via a 3-phase VSI. Stator phase resistance $R_{ph} = 0.15\,\Omega$.
1. Calculate the motor speed in $\text{rpm}$ when the DC link current is $20\,\text{A}$ at full duty cycle ($D = 1.0$).
2. Determine the developed electromagnetic torque $T_e$.

**Solution:**
1. In a BLDC motor operating under $120^\circ$ conduction, two phases conduct in series at any time:
   $$V_{dc} = 2 E_p + I_{dc} (2 R_{ph})$$
   $$48 = 2 E_p + 20 \times (2 \times 0.15) = 2 E_p + 6.0 \implies 2 E_p = 42.0\,\text{V} \implies E_p = 21.0\,\text{V}$$
   Back-EMF formula: $E_p = K_e \omega_m$:
   $$\omega_m = \frac{E_p}{K_e} = \frac{21.0}{0.05} = 420\,\text{rad/s}$$
   $$\mathbf{N = \frac{60 \times 420}{2\pi} = 4010.7\,\text{rpm}}$$

2. Electromagnetic torque:
   $$\mathbf{T_e = \frac{2 E_p I_{dc}}{\omega_m} = \frac{2 \times 21.0 \times 20}{420} = 2.0\,\text{N}\cdot\text{m}}$$
   Alternatively, using torque constant $K_t = 2 K_e = 0.10\,\text{N}\cdot\text{m/A}$:
   $$T_e = K_t I_{dc} = 0.10 \times 20 = \mathbf{2.0\,\text{N}\cdot\text{m}}$$
