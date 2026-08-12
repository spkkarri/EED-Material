# EE2061: Control Systems — Comprehensive Student Lecture Notes

**Course Code:** EE2061  
**Course Title:** Control Systems Engineering  
**Target Audience:** Electrical Engineering Undergraduates (B.Tech / B.E.)  
**Document Type:** Comprehensive Student Lecture Notes & Study Guide  

---

## Table of Contents
1. [Module 1: Mathematical Modeling of Physical Systems](#module-1-mathematical-modeling-of-physical-systems)
2. [Module 2: Time-Domain Response & Analysis](#module-2-time-domain-response--analysis)
3. [Module 3: Stability Analysis & Routh-Hurwitz Criterion](#module-3-stability-analysis--routh-hurwitz-criterion)
4. [Module 4: Root Locus Technique](#module-4-root-locus-technique)
5. [Module 5: Frequency Response Analysis](#module-5-frequency-response-analysis)
6. [Module 6: State Space Analysis](#module-6-state-space-analysis)
7. [Module 7: Solved Engineering Numerical Problems](#module-7-solved-engineering-numerical-problems)

---

# Module 1: Mathematical Modeling of Physical Systems

## 1.1 Transfer Function Fundamentals

A **Linear Time-Invariant (LTI)** system is described by an $n$-th order linear differential equation with constant coefficients:

$$a_n \frac{d^n y(t)}{dt^n} + a_{n-1} \frac{d^{n-1} y(t)}{dt^{n-1}} + \dots + a_1 \frac{dy(t)}{dt} + a_0 y(t) = b_m \frac{d^m x(t)}{dt^m} + b_{m-1} \frac{d^{m-1} x(t)}{dt^{m-1}} + \dots + b_0 x(t)$$

where $y(t)$ is the system output and $x(t)$ is the system input.

### Definition of Transfer Function
The **Transfer Function** $G(s)$ of an LTI system is defined as the ratio of the Laplace transform of the output $Y(s) = \mathcal{L}\{y(t)\}$ to the Laplace transform of the input $X(s) = \mathcal{L}\{x(t)\}$, assuming **all initial conditions are zero**:

$$G(s) = \frac{Y(s)}{X(s)} \Bigg|_{\text{all initial conditions = 0}} = \frac{b_m s^m + b_{m-1} s^{m-1} + \dots + b_1 s + b_0}{a_n s^n + a_{n-1} s^{n-1} + \dots + a_1 s + a_0}$$

### Key Properties:
1. $G(s)$ is an inherent property of the system structure and parameters, independent of the input function $x(t)$.
2. The roots of the numerator polynomial $N(s) = 0$ are the **zeros** of the system.
3. The roots of the denominator polynomial $D(s) = 0$ are the **poles** of the system. The equation $D(s) = 0$ is called the **Characteristic Equation**.
4. For physical realizability (causal system), $n \ge m$ (order of denominator $\ge$ order of numerator).

---

## 1.2 Mechanical Systems

Mechanical control systems are divided into **Translational** and **Rotational** systems.

### 1.2.1 Translational Mechanical Systems
The three fundamental elements obey Newton's Second Law of Motion: $\sum F = m a = m \frac{d^2 x}{dt^2}$.

1. **Mass ($M$):** Stores kinetic energy.
   $$f_M(t) = M \frac{d^2 x(t)}{dt^2} \implies F_M(s) = M s^2 X(s)$$

2. **Damper / Viscous Friction Coefficient ($B$):** Dissipates energy proportional to relative velocity.
   $$f_B(t) = B \left(\frac{dx_1(t)}{dt} - \frac{dx_2(t)}{dt}\right) \implies F_B(s) = B s [X_1(s) - X_2(s)]$$

3. **Spring Stiffness ($K$):** Stores potential energy proportional to relative displacement.
   $$f_K(t) = K [x_1(t) - x_2(t)] \implies F_K(s) = K [X_1(s) - X_2(s)]$$

#### Free-Body Diagram Equations for Two-Degree-of-Freedom System:
For a system with masses $M_1$ and $M_2$ connected by springs and dampers with applied force $f(t)$ on $M_1$:

$$\text{Node 1 } (x_1): M_1 \frac{d^2 x_1}{dt^2} + (B_1 + B_{12}) \frac{dx_1}{dt} - B_{12} \frac{dx_2}{dt} + (K_1 + K_{12}) x_1 - K_{12} x_2 = f(t)$$

$$\text{Node 2 } (x_2): M_2 \frac{d^2 x_2}{dt^2} + (B_2 + B_{12}) \frac{dx_2}{dt} - B_{12} \frac{dx_1}{dt} + (K_2 + K_{12}) x_2 - K_{12} x_1 = 0$$

### 1.2.2 Rotational Mechanical Systems
Governed by Newton's law for rotation: $\sum T = J \alpha = J \frac{d^2 \theta}{dt^2}$.

1. **Moment of Inertia ($J$):** $T_J(t) = J \frac{d^2 \theta(t)}{dt^2} \implies T_J(s) = J s^2 \Theta(s)$
2. **Rotational Viscous Friction ($B$):** $T_B(t) = B \frac{d\theta(t)}{dt} \implies T_B(s) = B s \Theta(s)$
3. **Torsional Spring Stiffness ($K$):** $T_K(t) = K \theta(t) \implies T_K(s) = K \Theta(s)$

---

## 1.3 Electrical Systems & Analogies

Electrical networks are modeled using Kirchhoff's Voltage Law (KVL) and Kirchhoff's Current Law (KCL).

### Analogous Systems Comparison
Physical systems governed by identical differential equations are called **analogous systems**.

| Translational Quantity | Rotational Quantity | Force-Voltage (F-V) Analogy | Force-Current (F-I) Analogy |
| :--- | :--- | :--- | :--- |
| Force ($F$) | Torque ($T$) | Voltage ($V$ or $e$) | Current ($I$ or $i$) |
| Mass ($M$) | Moment of Inertia ($J$) | Inductance ($L$) | Capacitance ($C$) |
| Damper Coefficient ($B$) | Viscous Friction ($B$) | Resistance ($R$) | Conductance ($G = 1/R$) |
| Spring Constant ($K$) | Torsional Stiffness ($K$) | Reciprocal Capacitance ($1/C$) | Reciprocal Inductance ($1/L$) |
| Displacement ($x$) | Angular Pos. ($\theta$) | Charge ($q$) | Magnetic Flux ($\lambda$) |
| Velocity ($v = \dot{x}$) | Angular Vel. ($\omega = \dot{\theta}$) | Current ($i = \dot{q}$) | Voltage ($v = \dot{\lambda}$) |

#### F-V Analogy Derivation Example:
Mechanical equation: $M \frac{d^2 x}{dt^2} + B \frac{dx}{dt} + K x = f(t)$  
Series RLC circuit equation: $L \frac{d^2 q}{dt^2} + R \frac{dq}{dt} + \frac{1}{C} q = e(t)$  
Direct structural isomorphism exists by setting $f \to e$, $M \to L$, $B \to R$, $K \to 1/C$, $x \to q$.

---

## 1.4 Special Components in Control Systems

### 1.4.1 DC Servomotors
DC servomotors are high-torque, fast-response actuators used in feedback control systems.

```
       Armature-Controlled DC Servomotor Scheme
       +---[ R_a ]---[ L_a ]---( M )---+
       |                         |     |
     v_a(t)                    e_b     | (Shaft: J, B, theta)
       |                         |     |
       +-------------------------+-----+
```

#### A. Armature-Controlled DC Motor Derivation:
Fixed field excitation ($\phi = \text{constant}$). Input is armature voltage $v_a(t)$.
1. Armature circuit equation:
   $$v_a(t) = R_a i_a(t) + L_a \frac{di_a(t)}{dt} + e_b(t)$$
2. Back EMF equation (proportional to speed):
   $$e_b(t) = K_b \frac{d\theta(t)}{dt} \implies E_b(s) = K_b s \Theta(s)$$
3. Developed Torque:
   $$T_m(t) = K_t i_a(t) \implies T_m(s) = K_t I_a(s)$$
4. Mechanical load dynamics:
   $$T_m(t) = J \frac{d^2 \theta(t)}{dt^2} + B \frac{d\theta(t)}{dt} \implies T_m(s) = (J s^2 + B s)\Theta(s)$$

Taking Laplace transforms with zero initial conditions:
$$I_a(s) = \frac{V_a(s) - K_b s \Theta(s)}{R_a + s L_a}$$
$$T_m(s) = K_t I_a(s) = (J s^2 + B s)\Theta(s)$$

Neglecting armature inductance ($L_a \approx 0$), which is standard for control servomotors:
$$\frac{K_t [V_a(s) - K_b s \Theta(s)]}{R_a} = s(J s + B)\Theta(s)$$
$$K_t V_a(s) = \left[ R_a J s^2 + (R_a B + K_t K_b) s \right] \Theta(s)$$

The **Transfer Function** $\frac{\Theta(s)}{V_a(s)}$ is:

$$G_m(s) = \frac{\Theta(s)}{V_a(s)} = \frac{K_m}{s(\tau_m s + 1)}$$

where:
- **Motor Gain Constant:** $K_m = \frac{K_t}{R_a B + K_t K_b}$
- **Motor Time Constant:** $\tau_m = \frac{R_a J}{R_a B + K_t K_b}$

#### B. Field-Controlled DC Motor:
Armature current $I_a$ is maintained constant. Input is field voltage $v_f(t)$.
$$v_f(t) = R_f i_f(t) + L_f \frac{di_f(t)}{dt}$$
$$T_m(t) = K_f i_f(t) = J \frac{d^2 \theta}{dt^2} + B \frac{d\theta}{dt}$$
$$G_f(s) = \frac{\Theta(s)}{V_f(s)} = \frac{K_f}{s (R_f + s L_f)(J s + B)} = \frac{K_m'}{s (\tau_f s + 1)(\tau_m' s + 1)}$$

---

### 1.4.2 AC Servomotors
An AC servomotor is typically a two-phase induction motor with two stator windings displaced by $90^\circ$ electrical:
1. **Main / Reference Winding:** Excited by constant AC voltage $V_m \cos(\omega_c t)$.
2. **Control Winding:** Excited by AC control voltage $v_c(t) = V_c \sin(\omega_c t)$ whose amplitude is modulated by error signal.

```
              AC Servomotor Torque-Speed Curves
        Torque T
           ^
           |  \   v_c = 100%
           |   \
           |    \   v_c = 75%
           |     \
           |      \   v_c = 50%
           +---------------------> Speed omega
```

#### Torque-Speed Characteristics & Linearized Model:
Standard induction motors have positive slope at low speeds (unstable for control). AC servomotors are designed with high rotor resistance ($R/X$ ratio) giving a **strictly negative slope** over the operating speed range:

$$T = K_c v_c - K_n \omega$$

where $K_c = \frac{\partial T}{\partial v_c}$ (torque constant) and $K_n = -\frac{\partial T}{\partial \omega} > 0$ (damping coefficient).

Equating to load torque $T = J \frac{d\omega}{dt} + B_0 \omega = J \frac{d^2 \theta}{dt^2} + B_0 \frac{d\theta}{dt}$:

$$K_c v_c(t) - K_n \frac{d\theta}{dt} = J \frac{d^2 \theta}{dt^2} + B_0 \frac{d\theta}{dt}$$
$$K_c V_c(s) = \left[ J s^2 + (B_0 + K_n) s \right] \Theta(s)$$

$$\frac{\Theta(s)}{V_c(s)} = \frac{K_c}{s [J s + (B_0 + K_n)]} = \frac{K_{ac}}{s (\tau_{ac} s + 1)}$$

where $K_{ac} = \frac{K_c}{B_0 + K_n}$ and $\tau_{ac} = \frac{J}{B_0 + K_n}$.

---

### 1.4.3 Synchro Systems
Synchros are electromagnetic transducers used for converting angular shaft positions into electrical AC phase signals and vice versa.

```
       SYNCHRO TRANSMITTER (TX)           SYNCHRO CONTROL TRANSFORMER (CT)
         R1 ----( ~ )---- R2                 R1 ----( Error e(t) )---- R2
            /    |    \                        /         |         \
          S1     S2    S3                    S1          S2         S3
           \_____|_____/                      \__________|__________/
                 |_______________________________________|
```

1. **Synchro Transmitter (TX):**
   - Single-phase AC rotor voltage: $v_r(t) = V_r \sin(\omega_c t)$.
   - Three stator windings spatially oriented at $120^\circ$ to each other.
   - Stator-to-ground voltages when rotor is at angle $\theta$:
     $$v_{S1-N}(t) = K V_r \sin(\omega_c t) \cos(\theta + 120^\circ)$$
     $$v_{S2-N}(t) = K V_r \sin(\omega_c t) \cos(\theta)$$
     $$v_{S3-N}(t) = K V_r \sin(\omega_c t) \cos(\theta - 120^\circ)$$

2. **Synchro Control Transformer (CT) / Error Detector Pair:**
   - When TX rotor is at angle $\theta_1$ and CT rotor is at angle $\theta_2$, the voltage induced across the CT rotor winding is proportional to the sine of angular mis-alignment:
     $$e_r(t) = K_s V_r \sin(\theta_1 - \theta_2) \sin(\omega_c t)$$
   - For small error angles $(\theta_1 - \theta_2 \approx 0)$:
     $$e(t) \approx K_s (\theta_1 - \theta_2) = K_s \Delta\theta$$
   - Thus, a Synchro Pair acts as an **Angular Error Detector** with sensitivity constant $K_s$ (Volts/radian).

---

## 1.5 Block Diagram Algebra

Block diagrams visually represent the flow of signals and mathematical relations in a system.

### Block Diagram Reduction Rules Summary:

```
Rule 1: Combining Blocks in Cascade
   X(s) --->[ G1 ]--->[ G2 ]---> Y(s)   =>   X(s) --->[ G1 * G2 ]---> Y(s)

Rule 2: Combining Blocks in Parallel
   X(s) --+--->[ G1 ]---+ (+)
          |             |-----> Y(s)     =>   X(s) --->[ G1 + G2 ]---> Y(s)
          +--->[ G2 ]---+ (+)

Rule 3: Canonical Feedback Loop Reduction
   R(s) --->(+)--->[ G(s) ]---+---> C(s)
             ^-               |          =>   C(s)/R(s) = G(s) / (1 + G(s)H(s))
             +----[ H(s) ]----+
```

| Transformation | Original Diagram | Equivalent Diagram | Formula / Operation |
| :--- | :--- | :--- | :--- |
| **Cascade Connection** | Series blocks $G_1, G_2$ | Single block $G_{eq}$ | $G_{eq} = G_1 G_2$ |
| **Parallel Connection** | Parallel paths $G_1, G_2$ | Single block $G_{eq}$ | $G_{eq} = G_1 \pm G_2$ |
| **Feedback Loop** | Forward $G$, Feedback $H$ | Closed loop block | $T(s) = \frac{G(s)}{1 \mp G(s)H(s)}$ |
| **Moving Summing Point Ahead of $G$** | Summing point before $G$ | Summing point after $G$ | Multiply input path by $G$ |
| **Moving Summing Point Behind $G$** | Summing point after $G$ | Summing point before $G$ | Multiply input path by $1/G$ |
| **Moving Take-off Point Ahead of $G$** | Take-off point before $G$ | Take-off point after $G$ | Place block $1/G$ in branch |
| **Moving Take-off Point Behind $G$** | Take-off point after $G$ | Take-off point before $G$ | Place block $G$ in branch |

---

## 1.6 Signal Flow Graphs (SFG) & Mason's Gain Formula

A Signal Flow Graph is a directed network of nodes (variables) and branches (gains).

### Terminology:
- **Node:** Represents a variable or signal.
- **Transmittance:** Functional gain between two nodes.
- **Forward Path:** A path from input node to output node without traversing any node more than once.
- **Forward Path Gain ($P_k$):** Product of branch transmittances along path $k$.
- **Loop:** A closed path starting and ending at the same node without passing through any other node more than once.
- **Loop Gain ($L_m$):** Product of branch transmittances around loop $m$.
- **Non-touching Loops:** Loops that do not share any common nodes.

### Mason's Gain Formula:

$$T(s) = \frac{C(s)}{R(s)} = \frac{1}{\Delta} \sum_{k=1}^{N} P_k \Delta_k$$

where:
- $N$ = total number of forward paths from input to output.
- $P_k$ = gain of $k$-th forward path.
- $\Delta$ = System Graph Determinant:
  $$\Delta = 1 - \sum L_i + \sum L_i L_j - \sum L_i L_j L_k + \dots$$
  - $\sum L_i$ = sum of all individual loop gains.
  - $\sum L_i L_j$ = sum of gain products of all pairs of non-touching loops.
  - $\sum L_i L_j L_k$ = sum of gain products of all triplets of mutually non-touching loops.
- $\Delta_k$ = Path factor (determinant of that portion of the graph not touching the $k$-th forward path).

---

# Module 2: Time-Domain Response & Analysis

## 2.1 Standard Test Signals

System dynamics are evaluated by applying standardized mathematical test inputs:

```
1. Impulse function: delta(t)      2. Step function: u(t)
   ^                                  ^
   | |  (Area = 1)                    | 1 ------------
   +-+---------> t                    +--------------> t

3. Ramp function: r(t) = t         4. Parabolic function: p(t) = t^2/2
   ^                                  ^
   |   /                              |    /`
   |  /                               |  /
   +-+---------> t                    +--------------> t
```

| Signal Name | Time Domain Definition $r(t)$ | Laplace Transform $R(s) = \mathcal{L}\{r(t)\}$ | Physical Significance |
| :--- | :--- | :--- | :--- |
| **Unit Impulse** | $\delta(t) = \begin{cases} \infty, & t = 0 \\ 0, & t \neq 0 \end{cases}; \int_{-\infty}^{\infty} \delta(t)dt = 1$ | $1$ | Sudden shock, instantaneous impact |
| **Unit Step** | $u(t) = \begin{cases} 1, & t \ge 0 \\ 0, & t < 0 \end{cases}$ | $\frac{1}{s}$ | Constant command, sudden position change |
| **Unit Ramp** | $r(t) = \begin{cases} t, & t \ge 0 \\ 0, & t < 0 \end{cases}$ | $\frac{1}{s^2}$ | Constant velocity input |
| **Unit Parabolic** | $p(t) = \begin{cases} \frac{1}{2}t^2, & t \ge 0 \\ 0, & t < 0 \end{cases}$ | $\frac{1}{s^3}$ | Constant acceleration input |

---

## 2.2 First-Order System Response

A canonical first-order system has transfer function:

$$G(s) = \frac{1}{\tau s + 1}$$

### Step Response Derivation:
Input $R(s) = \frac{1}{s}$. Output $C(s) = \frac{1}{s(\tau s + 1)} = \frac{1}{s} - \frac{\tau}{\tau s + 1} = \frac{1}{s} - \frac{1}{s + 1/\tau}$.

Taking inverse Laplace transform:

$$c(t) = 1 - e^{-t/\tau}, \quad t \ge 0$$

- At $t = \tau$: $c(\tau) = 1 - e^{-1} = 1 - 0.368 = 0.632$ ($63.2\%$ of final value).
- Settling time ($2\%$ criterion): $t_s = 4\tau$.
- Settling time ($5\%$ criterion): $t_s = 3\tau$.

### Impulse Response:
Input $R(s) = 1$. Output $C(s) = \frac{1}{\tau s + 1} = \frac{1/\tau}{s + 1/\tau}$.

$$c(t) = \frac{1}{\tau} e^{-t/\tau}, \quad t \ge 0$$

---

## 2.3 Second-Order System Transient Response

Standard closed-loop second-order system transfer function:

$$T(s) = \frac{C(s)}{R(s)} = \frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$$

where:
- $\omega_n$ = **Undamped Natural Frequency** (rad/s)
- $\zeta$ = **Damping Ratio** (dimensionless)

Poles of $T(s)$ are given by roots of characteristic equation $s^2 + 2\zeta\omega_n s + \omega_n^2 = 0$:

$$s_{1,2} = -\zeta\omega_n \pm \omega_n \sqrt{\zeta^2 - 1}$$

```
                S-Plane Pole Locations vs Damping Ratio
                        jW
                         ^
           zeta > 1      |      0 < zeta < 1 (Complex Conjugate)
         x-------x-------+-------x-------x
     Overdamped  |       |      x        |
                         |     /         |
       ------------------+----+-----------> sigma
                         |     \         |
                         |      x        |
                         |               |
                         v
```

### Classification of Response:
1. **Undamped ($\zeta = 0$):** Purely imaginary poles $s = \pm j\omega_n$. Continuous oscillations.
2. **Underdamped ($0 < \zeta < 1$):** Complex conjugate poles $s = -\zeta\omega_n \pm j\omega_d$, where $\omega_d = \omega_n \sqrt{1 - \zeta^2}$ (damped natural frequency).
3. **Critically Damped ($\zeta = 1$):** Two equal real poles $s_1 = s_2 = -\omega_n$. Fast non-oscillatory response.
4. **Overdamped ($\zeta > 1$):** Two distinct real negative poles $s_{1,2} = -\zeta\omega_n \pm \omega_n\sqrt{\zeta^2 - 1}$. Slow exponential response.

---

### Comprehensive Step Response Derivation ($0 < \zeta < 1$):
For unit step input $R(s) = \frac{1}{s}$:

$$C(s) = \frac{\omega_n^2}{s (s^2 + 2\zeta\omega_n s + \omega_n^2)}$$

Partial fraction expansion:

$$C(s) = \frac{1}{s} - \frac{s + 2\zeta\omega_n}{s^2 + 2\zeta\omega_n s + \omega_n^2} = \frac{1}{s} - \frac{(s + \zeta\omega_n) + \zeta\omega_n}{(s + \zeta\omega_n)^2 + \omega_d^2}$$

$$C(s) = \frac{1}{s} - \frac{s + \zeta\omega_n}{(s + \zeta\omega_n)^2 + \omega_d^2} - \frac{\zeta\omega_n}{\omega_d} \frac{\omega_d}{(s + \zeta\omega_n)^2 + \omega_d^2}$$

Taking inverse Laplace transform:

$$c(t) = 1 - e^{-\zeta\omega_n t} \left[ \cos(\omega_d t) + \frac{\zeta}{\sqrt{1 - \zeta^2}} \sin(\omega_d t) \right]$$

Define $\tan\theta = \frac{\sqrt{1-\zeta^2}}{\zeta} \implies \sin\theta = \sqrt{1-\zeta^2}, \cos\theta = \zeta, \theta = \cos^{-1}(\zeta)$:

$$c(t) = 1 - \frac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}} \left[ \sin\theta \cos(\omega_d t) + \cos\theta \sin(\omega_d t) \right]$$

$$c(t) = 1 - \frac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}} \sin(\omega_d t + \theta), \quad \text{where } \theta = \tan^{-1}\left(\frac{\sqrt{1-\zeta^2}}{\zeta}\right)$$

---

### Time-Domain Specifications Derivations & Formulas

```
                   Second-Order Underdamped Step Response
   c(t) ^
        |                  t_p (Peak)
    1.5 |                 /---\
        |                /     \       overshoot Mp
    1.0 |-------------/- - - - -\--------------- (Final Value = 1)
        |            /           \     /---\
    0.5 |           /             \---/     \---
        |          /
      0 +---------+-------+-------+-------------+----> t
                 t_d     t_r     t_s (2% band)
```

1. **Delay Time ($t_d$):** Time taken to reach $50\%$ of final response value.
   $$t_d \approx \frac{1 + 0.7\zeta}{\omega_n}$$

2. **Rise Time ($t_r$):** Time required for response to rise from $0\%$ to $100\%$ of final value for underdamped systems.
   Set $c(t_r) = 1 \implies \sin(\omega_d t_r + \theta) = 0 \implies \omega_d t_r + \theta = \pi$:
   $$t_r = \frac{\pi - \theta}{\omega_d} = \frac{\pi - \cos^{-1}(\zeta)}{\omega_n \sqrt{1 - \zeta^2}} \quad \text{(in radians)}$$

3. **Peak Time ($t_p$):** Time required to reach first peak of overshoot.
   Set $\frac{dc(t)}{dt} = 0$:
   $$\frac{dc(t)}{dt} = \frac{\omega_n}{\sqrt{1-\zeta^2}} e^{-\zeta\omega_n t} \sin(\omega_d t) = 0 \implies \omega_d t_p = \pi$$
   $$t_p = \frac{\pi}{\omega_d} = \frac{\pi}{\omega_n \sqrt{1 - \zeta^2}}$$

4. **Percentage Peak Overshoot ($\% M_p$):**
   $$M_p = c(t_p) - 1 = 1 - \frac{e^{-\zeta\omega_n (\pi/\omega_d)}}{\sqrt{1-\zeta^2}} \sin\left(\omega_d \frac{\pi}{\omega_d} + \theta\right) - 1$$
   Since $\sin(\pi + \theta) = -\sin\theta = -\sqrt{1-\zeta^2}$:
   $$M_p = e^{-\left(\frac{\zeta \pi}{\sqrt{1 - \zeta^2}}\right)}$$
   $$\% M_p = e^{-\left(\frac{\zeta \pi}{\sqrt{1 - \zeta^2}}\right)} \times 100\%$$

5. **Settling Time ($t_s$):** Time required for response curve to reach and remain within specified error band.
   - For **$2\%$ Tolerance Band:** Envelope $e^{-\zeta\omega_n t_s} = 0.02 \implies \zeta\omega_n t_s \approx 4$:
     $$t_s = \frac{4}{\zeta \omega_n}$$
   - For **$5\%$ Tolerance Band:** Envelope $e^{-\zeta\omega_n t_s} = 0.05 \implies \zeta\omega_n t_s \approx 3$:
     $$t_s = \frac{3}{\zeta \omega_n}$$

---

## 2.4 Steady-State Error Analysis & Static Error Constants

Error signal in Unity Feedback System ($H(s) = 1$):
$$E(s) = R(s) - C(s) = \frac{R(s)}{1 + G(s)}$$

By Final Value Theorem (FVT), steady-state error $e_{ss}$ is:
$$e_{ss} = \lim_{t \to \infty} e(t) = \lim_{s \to 0} s E(s) = \lim_{s \to 0} \frac{s R(s)}{1 + G(s)}$$

### Classification by System Type:
Open-loop transfer function: $G(s) = \frac{K \prod (s + z_i)}{s^N \prod (s + p_j)}$, where $N$ is the **Type Number** (number of open-loop integrators at $s = 0$).

### Static Error Constants:
1. **Position Error Constant ($K_p$):**
   $$K_p = \lim_{s \to 0} G(s)$$
2. **Velocity Error Constant ($K_v$):**
   $$K_v = \lim_{s \to 0} s G(s)$$
3. **Acceleration Error Constant ($K_a$):**
   $$K_a = \lim_{s \to 0} s^2 G(s)$$

### Summary of Steady-State Errors $e_{ss}$:

| Input Signal | Input $R(s)$ | Type 0 System | Type 1 System | Type 2 System |
| :--- | :--- | :--- | :--- | :--- |
| **Step Input** $A u(t)$ | $\frac{A}{s}$ | $e_{ss} = \frac{A}{1 + K_p}$ | $e_{ss} = 0$ ($K_p = \infty$) | $e_{ss} = 0$ ($K_p = \infty$) |
| **Ramp Input** $A t$ | $\frac{A}{s^2}$ | $e_{ss} = \infty$ ($K_v = 0$) | $e_{ss} = \frac{A}{K_v}$ | $e_{ss} = 0$ ($K_v = \infty$) |
| **Parabolic Input** $\frac{A}{2} t^2$ | $\frac{A}{s^3}$ | $e_{ss} = \infty$ ($K_a = 0$) | $e_{ss} = \infty$ ($K_a = 0$) | $e_{ss} = \frac{A}{K_a}$ |

---

## 2.5 Generalized Error Series

For non-standard inputs, steady-state error is computed via dynamic error coefficients:

$$e(t) = C_0 r(t) + C_1 \dot{r}(t) + C_2 \frac{\ddot{r}(t)}{2!} + \dots + C_n \frac{r^{(n)}(t)}{n!}$$

where error coefficients $C_k$ are obtained by expanding the error transfer function $W_e(s) = \frac{E(s)}{R(s)} = \frac{1}{1 + G(s)}$ in a Maclaurin series around $s = 0$:

$$W_e(s) = C_0 + C_1 s + C_2 \frac{s^2}{2!} + C_3 \frac{s^3}{3!} + \dots$$

$$C_0 = \lim_{s \to 0} W_e(s), \quad C_1 = \lim_{s \to 0} \frac{d W_e(s)}{ds}, \quad C_k = \lim_{s \to 0} \frac{d^k W_e(s)}{ds^k}$$

---

## 2.6 Effects of P, PI, PD, and PID Controllers

```
              PID Controller Closed-Loop Control System
  R(s) --->(+)----->[ G_c(s) ]----->[ Plant G(s) ]----+---> C(s)
            ^-                                        |
            +-----------------------------------------+
```

### Controller Structures & Characteristics:

1. **Proportional (P) Controller:** $u(t) = K_p e(t) \implies G_c(s) = K_p$
   - Increases speed of response, reduces steady-state error, but **does not eliminate** step error completely. Increases system gain, reducing stability margins.

2. **Proportional-Integral (PI) Controller:** $u(t) = K_p e(t) + K_i \int_0^t e(\tau)d\tau \implies G_c(s) = K_p + \frac{K_i}{s}$
   - Adds a pole at $s = 0$ (increases system Type by 1).
   - **Completely eliminates steady-state error** for step inputs.
   - Reduces system stability due to phase lag of $-90^\circ$.

3. **Proportional-Derivative (PD) Controller:** $u(t) = K_p e(t) + K_d \frac{de(t)}{dt} \implies G_c(s) = K_p + K_d s$
   - Adds an open-loop zero at $s = -K_p / K_d$.
   - Introduces phase lead, improves transient damping, reduces percentage overshoot ($\% M_p$) and settling time ($t_s$).
   - Sensitive to high-frequency sensor noise.

4. **Proportional-Integral-Derivative (PID) Controller:**
   $$u(t) = K_p e(t) + K_i \int_0^t e(\tau)d\tau + K_d \frac{de(t)}{dt} \implies G_c(s) = K_p + \frac{K_i}{s} + K_d s = \frac{K_d s^2 + K_p s + K_i}{s}$$
   - Combines advantages of PI (zero steady-state error) and PD (improved transient response and stability margins).

---

# Module 3: Stability Analysis & Routh-Hurwitz Criterion

## 3.1 Concept of Stability in LTI Systems

A system is **Bounded-Input Bounded-Output (BIBO) Stable** if every bounded input $|x(t)| \le M_x < \infty$ produces a bounded output $|y(t)| \le M_y < \infty$.

### Pole Location Criteria:
For closed-loop transfer function $T(s) = \frac{N(s)}{D(s)}$:
1. **Absolutely Stable:** All closed-loop poles lie strictly in the **Left-Half of the s-plane (LHP)** ($\text{Re}\{p_i\} < 0$). Impulse response decays exponentially to zero ($c(t) \to 0$ as $t \to \infty$).
2. **Unstable:** One or more poles lie in the **Right-Half of the s-plane (RHP)** ($\text{Re}\{p_i\} > 0$) or multiple (repeated) poles lie on the imaginary $j\omega$-axis. Impulse response grows unbounded ($c(t) \to \infty$).
3. **Marginally Stable:** Non-repeated simple poles lie on the imaginary $j\omega$-axis ($\text{Re}\{p_i\} = 0$). Impulse response exhibits sustained, non-decaying oscillations.

---

## 3.2 Routh-Hurwitz Stability Criterion

Necessary condition for stability: All coefficients of characteristic equation $a_n s^n + a_{n-1} s^{n-1} + \dots + a_1 s + a_0 = 0$ must be present and share the same algebraic sign.

### Construction of Routh Array:

$$\begin{array}{c|cccc}
s^n & a_n & a_{n-2} & a_{n-4} & a_{n-6} \\
s^{n-1} & a_{n-1} & a_{n-3} & a_{n-5} & a_{n-7} \\
s^{n-2} & b_1 & b_2 & b_3 & \dots \\
s^{n-3} & c_1 & c_2 & c_3 & \dots \\
\vdots & \vdots & \vdots & \vdots & \vdots \\
s^0 & k_1 & & &
\end{array}$$

Array elements calculation:
$$b_1 = \frac{a_{n-1} a_{n-2} - a_n a_{n-3}}{a_{n-1}}, \quad b_2 = \frac{a_{n-1} a_{n-4} - a_n a_{n-5}}{a_{n-1}}$$
$$c_1 = \frac{b_1 a_{n-3} - a_{n-1} b_2}{b_1}, \quad c_2 = \frac{b_1 a_{n-5} - a_{n-1} b_3}{b_1}$$

### Routh's Stability Theorem:
The number of roots of the characteristic polynomial with positive real parts (in RHP) is equal to the **number of sign changes in the first column** of the Routh array.

---

## 3.3 Special Cases in Routh Array

### Case 1: First Element in a Row is Zero, but remaining elements are non-zero.
- **Remedy A (Epsilon Method):** Replace zero with a small positive parameter $\epsilon > 0$. Complete array, evaluate signs in first column as $\epsilon \to 0^+$.
- **Remedy B (Reciprocal Polynomial):** Replace $s = 1/z$ in characteristic equation and construct Routh array for the polynomial in $z$.

### Case 2: Entire Row of Zeros.
Indicates presence of pairs of roots symmetrically located about the origin (e.g., real pair $\pm \sigma$, imaginary pair $\pm j\omega$, or complex quad $\pm \sigma \pm j\omega$).

#### Procedure:
1. Form Auxiliary Polynomial $A(s)$ using coefficients of the row **immediately preceding** the row of zeros.
2. Differentiate $A(s)$ with respect to $s$: $\frac{dA(s)}{ds}$.
3. Replace the row of zeros with the coefficients of $\frac{dA(s)}{ds}$ and continue array computation.
4. The roots of $A(s) = 0$ give the exact symmetric poles (e.g., $j\omega$-axis crossing frequency).

---

## 3.4 Relative Stability & Dominant Pole Concept

### Relative Stability:
Evaluated by shifting the imaginary axis to $s = -\sigma_1$ via substitution $s = z - \sigma_1$. If all roots of the modified polynomial lie in LHP of $z$-plane, then all original poles lie to the left of line $\text{Re}\{s\} = -\sigma_1$, giving a guaranteed settling time margin.

### Dominant Pole Approximation:
If closed-loop poles exist such that real part of higher-order poles is at least 5 to 10 times larger (more negative) than real part of dominant pole pair:

$$|\text{Re}\{p_{\text{distant}}\}| \ge 5 \times |\text{Re}\{p_{\text{dominant}}\}|$$

The higher-order poles decay exponentially fast, and system transient response is governed almost entirely by the **dominant complex conjugate pole pair**.

---

# Module 4: Root Locus Technique

## 4.1 Fundamentals of Root Locus

The **Root Locus** is the graphical locus of closed-loop poles in the complex $s$-plane as a system parameter (typically open-loop gain $K$) varies from $0$ to $+\infty$.

Closed-loop characteristic equation: $1 + G(s)H(s) = 0 \implies G(s)H(s) = -1$.

This yields two core conditions for any point $s$ to lie on the root locus:

1. **Magnitude Condition:**
   $$|G(s)H(s)| = 1$$

2. **Angle Condition:**
   $$\angle G(s)H(s) = \pm (2k + 1)180^\circ, \quad k = 0, 1, 2, \dots$$

---

## 4.2 Comprehensive 11 Construction Rules

Let $P$ = number of open-loop poles, $Z$ = number of open-loop zeros.

### Rule 1: Symmetry
The root locus is strictly symmetrical about the real axis.

### Rule 2: Number of Branches
The total number of root locus branches equals $N = \max(P, Z)$. Usually $P \ge Z$, so there are $P$ branches.

### Rule 3: Starting and Ending Points
$P$ branches start at open-loop poles ($K = 0$). $Z$ branches terminate at finite open-loop zeros ($K \to \infty$), and $(P - Z)$ branches terminate at infinity along asymptotes ($K \to \infty$).

### Rule 4: Real Axis Segments
A point on the real axis belongs to the root locus if the **total count of real open-loop poles and zeros to its right is ODD**.

### Rule 5: Asymptotes Angle ($\theta_a$) and Centroid ($\sigma_a$)
$(P - Z)$ branches approach infinity along straight line asymptotes:
- **Angles of Asymptotes:**
  $$\theta_a = \frac{(2k + 1)180^\circ}{P - Z}, \quad k = 0, 1, 2, \dots, (P - Z - 1)$$
- **Centroid (Intersection on Real Axis):**
  $$\sigma_a = \frac{\sum \text{Re}(\text{Poles}) - \sum \text{Re}(\text{Zeros})}{P - Z}$$

### Rule 6: Breakaway and Break-in Points
Points where branches meet and split off the real axis (or enter it) are determined by setting:

$$\frac{dK}{ds} = 0$$

where $K = -\frac{1}{G'(s)H'(s)}$. Only root values $s$ that lie on valid real-axis segments are valid breakaway/break-in points.

### Rule 7: Intersection with Imaginary Axis ($j\omega$-axis)
Found by applying Routh-Hurwitz criterion to characteristic equation or substituting $s = j\omega$ into characteristic equation and setting $\text{Re} = 0, \text{Im} = 0$.

### Rule 8: Angle of Departure ($\phi_d$) from Complex Poles
$$\phi_d = 180^\circ - \sum \phi_p + \sum \phi_z$$
where $\sum \phi_p$ is sum of angles from all other poles to the pole in question, and $\sum \phi_z$ is sum of angles from all zeros to the pole.

### Rule 9: Angle of Arrival ($\phi_a$) at Complex Zeros
$$\phi_a = 180^\circ - \sum \phi_z + \sum \phi_p$$

### Rule 10: Calculation of Gain $K$ at any Point $s_0$
Using magnitude condition:

$$K = \frac{\prod \text{lengths of vectors from poles to } s_0}{\prod \text{lengths of vectors from zeros to } s_0}$$

### Rule 11: Effect of Adding Poles and Zeros
- **Adding a Pole:** Pulls root locus to the right (towards RHP), reduces relative stability, increases settling time.
- **Adding a Zero:** Pulls root locus to the left (towards LHP), improves stability margins, decreases settling time.

---

# Module 5: Frequency Response Analysis

## 5.1 Time and Frequency Domain Correlation

Applying sinusoidal input $r(t) = A \sin(\omega t)$ to $G(s)$ yields steady-state output $c_{ss}(t) = A |G(j\omega)| \sin(\omega t + \angle G(j\omega))$.

### Correlation Parameters for 2nd-Order Underdamped System:
Open-loop $G(s) = \frac{\omega_n^2}{s(s + 2\zeta\omega_n)}$, Closed-loop $M(j\omega) = \frac{\omega_n^2}{(j\omega)^2 + 2\zeta\omega_n (j\omega) + \omega_n^2}$.

1. **Resonant Peak ($M_r$):** Maximum value of magnitude $|M(j\omega)|$.
   $$M_r = \frac{1}{2\zeta \sqrt{1 - \zeta^2}}, \quad \text{for } \zeta < 0.707$$

2. **Resonant Frequency ($\omega_r$):** Frequency at which peak magnitude occurs.
   $$\omega_r = \omega_n \sqrt{1 - 2\zeta^2}, \quad \text{for } \zeta < 0.707$$

3. **Bandwidth ($\omega_b$):** Frequency at which magnitude drops by $-3\text{ dB}$ ($0.707$ of DC value).
   $$\omega_b = \omega_n \sqrt{(1 - 2\zeta^2) + \sqrt{(1 - 2\zeta^2)^2 + 1}}$$

---

## 5.2 Bode Plots

A Bode plot consists of two plots on semi-logarithmic paper:
1. Magnitude in dB: $20 \log_{10} |G(j\omega)|$ vs $\log_{10} \omega$.
2. Phase angle in degrees: $\phi(\omega) = \angle G(j\omega)$ vs $\log_{10} \omega$.

### Asymptotic Approximations of Standard Factors:
1. **Gain Constant $K$:** Horizontal line at $20 \log_{10} K\text{ dB}$, phase $0^\circ$.
2. **Poles/Zeros at Origin $(j\omega)^{\pm N}$:** Slope of $\mp 20N\text{ dB/decade}$, phase $\mp N \times 90^\circ$.
3. **Simple Poles/Zeros $(1 + j\omega T)^{\pm 1}$:** Corner frequency $\omega_c = 1/T$. Slope changes by $\mp 20\text{ dB/decade}$ at $\omega_c$.
4. **Quadratic Factors $[1 + 2\zeta(j\omega/\omega_n) + (j\omega/\omega_n)^2]^{\pm 1}$:** Corner frequency $\omega_n$. Slope changes by $\mp 40\text{ dB/decade}$.

```
                      Bode Plot Stability Margins
    Magnitude (dB)
        ^
      + |-----\
        |      \-------- Gain Crossover Frequency w_gc (|G| = 0 dB)
     0dB+---------\------------------------------------> w
        |          \     | Gain Margin (GM)
        |           \----+----> Phase Crossover Frequency w_pc (Phase = -180 deg)
    Phase (deg)
        ^
    -90 |--------\
        |         \
   -180 |----------\----+-----------------------------> w
        |           \   | Phase Margin (PM) = 180 + Phase(w_gc)
```

### Stability Margins:
- **Gain Crossover Frequency ($\omega_{gc}$):** Frequency where $|G(j\omega_{gc}) H(j\omega_{gc})| = 1$ ($0\text{ dB}$).
- **Phase Crossover Frequency ($\omega_{pc}$):** Frequency where $\angle G(j\omega_{pc}) H(j\omega_{pc}) = -180^\circ$.
- **Phase Margin (PM):** $PM = 180^\circ + \angle G(j\omega_{gc}) H(j\omega_{gc})$.
- **Gain Margin (GM):** $GM = 20 \log_{10} \frac{1}{|G(j\omega_{pc}) H(j\omega_{pc})|} = -20 \log_{10} |G(j\omega_{pc}) H(j\omega_{pc})|\text{ dB}$.

#### Stability Criteria:
- **Stable System:** $\omega_{gc} < \omega_{pc} \implies GM > 0\text{ dB}$ and $PM > 0^\circ$.
- **Marginally Stable:** $\omega_{gc} = \omega_{pc} \implies GM = 0\text{ dB}$ and $PM = 0^\circ$.
- **Unstable System:** $\omega_{gc} > \omega_{pc} \implies GM < 0\text{ dB}$ and $PM < 0^\circ$.

---

## 5.3 Polar Plots

A Polar Plot is a plot of $|G(j\omega)| \angle G(j\omega)$ in polar coordinates as $\omega$ varies from $0$ to $\infty$.

### Canonical Shapes by System Type and Order:

```
    Type 0, Order 3                  Type 1, Order 3
        Re                                 Re
     ---+---                               ---+---
    /   |                                 /   |
   +----+--->                            +----+--->
    \   |                               /|    |
     \__|                              / |    |
        v Im                          v  v Im  (starts at -90 deg, oo)
```

- **Type 0:** Starts on positive real axis ($\omega = 0, \text{Phase} = 0^\circ$).
- **Type 1:** Starts at infinity along line $\text{Phase} = -90^\circ$.
- **Type 2:** Starts at infinity along line $\text{Phase} = -180^\circ$.
- **End Point:** As $\omega \to \infty$, polar plot terminates at origin ($0$) at an angle equal to $-n \times 90^\circ$, where $n$ is system order.

---

## 5.4 Nyquist Stability Criterion

Based on Cauchy's Principle of Argument in complex variable theory.

### Nyquist Formula:

$$Z = P - N$$

where:
- $P$ = number of open-loop poles of $G(s)H(s)$ lying in the Right-Half s-Plane (RHP).
- $N$ = net number of **clockwise encirclements** of the critical point $(-1 + j0)$ by the Nyquist plot of $G(s)H(s)$. (Note: If counter-clockwise encirclements are counted as positive $N_{ccw}$, then $Z = P + N_{cw}$ or $N_{ccw} = P - Z$).
- $Z$ = number of closed-loop poles lying in RHP.

### Stability Criterion:
For the closed-loop system to be stable, we must have **$Z = 0$**.
- If open-loop system is stable ($P = 0$), closed-loop system is stable iff Nyquist plot does **not encircle** $(-1 + j0)$ point ($N = 0$).

---

## 5.5 Compensator Design

```
             Frequency Compensator Architecture
         +-----------------------------------------+
         |                                         |
 R(s) ->(+)-->[ G_c(s) Compensator ]-->[ G(s) ]----+---> C(s)
          ^-                                       |
          +----------------------------------------+
```

### 1. Lead Compensator:
$$G_c(s) = \frac{s + 1/\tau}{s + 1/(\alpha \tau)} = \frac{1}{\alpha} \frac{\alpha \tau s + 1}{\tau s + 1}, \quad \text{where } \alpha < 1$$

- Maximum phase lead $\phi_m$ occurs at geometric mean frequency $\omega_m = \frac{1}{\tau \sqrt{\alpha}}$:
  $$\sin\phi_m = \frac{1 - \alpha}{1 + \alpha} \implies \alpha = \frac{1 - \sin\phi_m}{1 + \sin\phi_m}$$
- **Effect:** Increases Phase Margin, speeds up transient response, widens bandwidth.

### 2. Lag Compensator:
$$G_c(s) = \frac{s + 1/\tau}{s + 1/(\beta \tau)} = \frac{\beta \tau s + 1}{\beta (\tau s + 1)}, \quad \text{where } \beta > 1$$

- Attenuates magnitude at high frequencies without altering low frequency phase.
- **Effect:** Increases low-frequency gain (reduces steady-state error $e_{ss}$) while preserving transient stability margins.

### 3. Lead-Lag Compensator:
Combines Lead (transient improvement) and Lag (steady-state error reduction) networks in cascade.

---

# Module 6: State Space Analysis

## 6.1 State Space Representation

For an $n$-th order MIMO LTI system with $p$ inputs and $m$ outputs:

$$\dot{\mathbf{x}}(t) = \mathbf{A} \mathbf{x}(t) + \mathbf{B} \mathbf{u}(t) \quad \text{(State Vector Differential Equation)}$$
$$\mathbf{y}(t) = \mathbf{C} \mathbf{x}(t) + \mathbf{D} \mathbf{u}(t) \quad \text{(Output Equation)}$$

where:
- $\mathbf{x}(t) \in \mathbb{R}^n$ = State vector
- $\mathbf{u}(t) \in \mathbb{R}^p$ = Input vector
- $\mathbf{y}(t) \in \mathbb{R}^m$ = Output vector
- $\mathbf{A} \in \mathbb{R}^{n \times n}$ = System Matrix
- $\mathbf{B} \in \mathbb{R}^{n \times p}$ = Input Matrix
- $\mathbf{C} \in \mathbb{R}^{m \times n}$ = Output Matrix
- $\mathbf{D} \in \mathbb{R}^{m \times p}$ = Direct Feedthrough Matrix

---

## 6.2 Canonical State Space Forms

Given transfer function:
$$T(s) = \frac{b_{n-1} s^{n-1} + \dots + b_1 s + b_0}{s^n + a_{n-1} s^{n-1} + \dots + a_1 s + a_0}$$

### 1. Phase Variable (Controllable Canonical Form - CCF):

$$\mathbf{A} = \begin{bmatrix} 
0 & 1 & 0 & \dots & 0 \\ 
0 & 0 & 1 & \dots & 0 \\ 
\vdots & \vdots & \vdots & \ddots & \vdots \\ 
0 & 0 & 0 & \dots & 1 \\ 
-a_0 & -a_1 & -a_2 & \dots & -a_{n-1} 
\end{bmatrix}, \quad 
\mathbf{B} = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \\ 1 \end{bmatrix}$$

$$\mathbf{C} = \begin{bmatrix} b_0 & b_1 & \dots & b_{n-1} \end{bmatrix}, \quad \mathbf{D} = [0]$$

### 2. Observable Canonical Form (OCF):

$$\mathbf{A} = \begin{bmatrix} 
0 & 0 & \dots & 0 & -a_0 \\ 
1 & 0 & \dots & 0 & -a_1 \\ 
0 & 1 & \dots & 0 & -a_2 \\ 
\vdots & \vdots & \ddots & \vdots & \vdots \\ 
0 & 0 & \dots & 1 & -a_{n-1} 
\end{bmatrix}, \quad 
\mathbf{B} = \begin{bmatrix} b_0 \\ b_1 \\ \vdots \\ b_{n-1} \end{bmatrix}$$

$$\mathbf{C} = \begin{bmatrix} 0 & 0 & \dots & 0 & 1 \end{bmatrix}$$

### 3. Diagonal / Jordan Canonical Form (DCF):
When system has distinct eigenvalues $\lambda_1, \lambda_2, \dots, \lambda_n$:

$$\mathbf{\Lambda} = \text{diag}(\lambda_1, \lambda_2, \dots, \lambda_n) = \begin{bmatrix} \lambda_1 & 0 & \dots & 0 \\ 0 & \lambda_2 & \dots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \dots & \lambda_n \end{bmatrix}$$

---

## 6.3 Conversions

### State Space to Transfer Function:
Taking Laplace transform of state equations with zero initial conditions:
$$s \mathbf{X}(s) = \mathbf{A} \mathbf{X}(s) + \mathbf{B} \mathbf{U}(s) \implies \mathbf{X}(s) = (s\mathbf{I} - \mathbf{A})^{-1} \mathbf{B} \mathbf{U}(s)$$
$$\mathbf{Y}(s) = \mathbf{C} \mathbf{X}(s) + \mathbf{D} \mathbf{U}(s) = \left[ \mathbf{C} (s\mathbf{I} - \mathbf{A})^{-1} \mathbf{B} + \mathbf{D} \right] \mathbf{U}(s)$$

$$G(s) = \frac{\mathbf{Y}(s)}{\mathbf{U}(s)} = \mathbf{C} (s\mathbf{I} - \mathbf{A})^{-1} \mathbf{B} + \mathbf{D} = \frac{\mathbf{C} \text{adj}(s\mathbf{I} - \mathbf{A}) \mathbf{B}}{|s\mathbf{I} - \mathbf{A}|} + \mathbf{D}$$

Characteristic equation is $|s\mathbf{I} - \mathbf{A}| = 0$.

---

## 6.4 State Transition Matrix (STM)

The State Transition Matrix is defined as matrix exponential:

$$\mathbf{\Phi}(t) = e^{\mathbf{A}t} = \mathbf{I} + \mathbf{A}t + \frac{\mathbf{A}^2 t^2}{2!} + \dots = \sum_{k=0}^{\infty} \frac{\mathbf{A}^k t^k}{k!}$$

### Computation Methods:
1. **Inverse Laplace Transform Method:**
   $$\mathbf{\Phi}(t) = \mathcal{L}^{-1} \left\{ (s\mathbf{I} - \mathbf{A})^{-1} \right\}$$

2. **Cayley-Hamilton Theorem:** Every matrix satisfies its own characteristic equation $f(\lambda) = |\lambda\mathbf{I} - \mathbf{A}| = 0$.
   $$e^{\mathbf{A}t} = \alpha_0(t) \mathbf{I} + \alpha_1(t) \mathbf{A} + \dots + \alpha_{n-1}(t) \mathbf{A}^{n-1}$$
   where $\alpha_i(t)$ are found by solving $e^{\lambda_k t} = \alpha_0(t) + \alpha_1(t)\lambda_k + \dots + \alpha_{n-1}(t)\lambda_k^{n-1}$ for each eigenvalue $\lambda_k$.

3. **Diagonalization Method:** If $\mathbf{A} = \mathbf{M} \mathbf{\Lambda} \mathbf{M}^{-1}$ (where $\mathbf{M}$ is modal matrix of eigenvectors):
   $$\mathbf{\Phi}(t) = e^{\mathbf{A}t} = \mathbf{M} e^{\mathbf{\Lambda}t} \mathbf{M}^{-1}$$

### Properties of State Transition Matrix:
1. $\mathbf{\Phi}(0) = \mathbf{I}$
2. $\mathbf{\Phi}^{-1}(t) = \mathbf{\Phi}(-t)$
3. $\mathbf{\Phi}(t_1 + t_2) = \mathbf{\Phi}(t_1) \mathbf{\Phi}(t_2)$
4. $[\mathbf{\Phi}(t)]^k = \mathbf{\Phi}(kt)$
5. $\frac{d\mathbf{\Phi}(t)}{dt} = \mathbf{A} \mathbf{\Phi}(t)$

### Full Solution of Non-Homogeneous State Equation:

$$\mathbf{x}(t) = \mathbf{\Phi}(t) \mathbf{x}(0) + \int_0^t \mathbf{\Phi}(t - \tau) \mathbf{B} \mathbf{u}(\tau) d\tau$$

---

## 6.5 Controllability and Observability

### 1. State Controllability:
A system is completely state controllable if it is possible to transfer any initial state $\mathbf{x}(0)$ to any desired final state $\mathbf{x}(t_f)$ in a finite time interval $t_f$ by an unconstrained control vector $\mathbf{u}(t)$.

#### Kalman's Controllability Test:
Construct Controllability Matrix $\mathbf{Q}_c$:

$$\mathbf{Q}_c = \begin{bmatrix} \mathbf{B} & \mathbf{A}\mathbf{B} & \mathbf{A}^2\mathbf{B} & \dots & \mathbf{A}^{n-1}\mathbf{B} \end{bmatrix}$$

- System is completely state controllable iff $\text{rank}(\mathbf{Q}_c) = n$ (full row rank).

### 2. State Observability:
A system is completely observable if every initial state $\mathbf{x}(0)$ can be uniquely determined from the knowledge of output $\mathbf{y}(t)$ over a finite time interval.

#### Kalman's Observability Test:
Construct Observability Matrix $\mathbf{Q}_o$:

$$\mathbf{Q}_o = \begin{bmatrix} \mathbf{C} \\ \mathbf{C}\mathbf{A} \\ \mathbf{C}\mathbf{A}^2 \\ \vdots \\ \mathbf{C}\mathbf{A}^{n-1} \end{bmatrix}$$

- System is completely observable iff $\text{rank}(\mathbf{Q}_o) = n$ (full column rank).

### 3. Gilbert's Test:
Transform system to Diagonal Canonical Form $\dot{\mathbf{z}} = \mathbf{\Lambda} \mathbf{z} + \mathbf{B}_d \mathbf{u}, \mathbf{y} = \mathbf{C}_d \mathbf{z}$.
- **Controllability:** System is controllable iff no row of $\mathbf{B}_d$ contains all zero entries.
- **Observability:** System is observable iff no column of $\mathbf{C}_d$ contains all zero entries.

---

# Module 7: Solved Engineering Numerical Problems

## Problem 1: Block Diagram Reduction & SFG Verification

**Problem Statement:** Find the closed-loop transfer function $\frac{C(s)}{R(s)}$ for a system with forward path blocks $G_1, G_2, G_3$ in series, feedback paths $H_1$ around $G_2$, $H_2$ around $G_2 G_3$, and unity primary feedback $H_3 = 1$.

```
         +------------------- H1 -------------------+
         |                                          |
         v (-)                                      |
R(s)->(+)-->(+)-->[ G1 ]-->[ G2 ]-->(+)-->[ G3 ]----+---> C(s)
       ^-                     ^      |
       |                      +--H2--+
       +--------------------------------------------------+
```

### Solution:

#### Method A: Mason's Gain Formula via Signal Flow Graph
1. Identify Forward Paths:
   - $P_1 = G_1 G_2 G_3$

2. Identify Individual Loops:
   - $L_1 = -G_2 H_1$
   - $L_2 = -G_2 G_3 H_2$
   - $L_3 = -G_1 G_2 G_3$

3. Determine Non-touching Loops:
   - All loops share node between $G_2$ and $G_3$. Therefore, no pairs of non-touching loops exist ($\sum L_i L_j = 0$).

4. Graph Determinant $\Delta$:
   $$\Delta = 1 - (L_1 + L_2 + L_3) = 1 + G_2 H_1 + G_2 G_3 H_2 + G_1 G_2 G_3$$

5. Path Factor $\Delta_1$:
   - $P_1$ touches all loops $\implies \Delta_1 = 1$.

6. Transfer Function:

$$\frac{C(s)}{R(s)} = \frac{P_1 \Delta_1}{\Delta} = \frac{G_1 G_2 G_3}{1 + G_2 H_1 + G_2 G_3 H_2 + G_1 G_2 G_3}$$

---

## Problem 2: Time-Domain Specifications of Second-Order System

**Problem Statement:** A closed-loop control system has $G(s) = \frac{25}{s(s + 6)}$ with unity feedback. Determine:
1. Undamped natural frequency $\omega_n$ and damping ratio $\zeta$.
2. Peak overshoot $\% M_p$, rise time $t_r$, peak time $t_p$, and $2\%$ settling time $t_s$.
3. Steady-state error for unit ramp input.

### Solution:

#### Step 1: Closed-Loop Transfer Function
$$T(s) = \frac{G(s)}{1 + G(s)} = \frac{25}{s^2 + 6s + 25}$$

Comparing with standard form $T(s) = \frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$:
- $\omega_n^2 = 25 \implies \omega_n = 5\text{ rad/s}$
- $2\zeta\omega_n = 6 \implies 2\zeta(5) = 6 \implies \zeta = 0.6$

#### Step 2: Damped Natural Frequency ($\omega_d$) and Angle ($\theta$)
$$\omega_d = \omega_n \sqrt{1 - \zeta^2} = 5 \sqrt{1 - 0.36} = 5 (0.8) = 4\text{ rad/s}$$
$$\theta = \tan^{-1}\left(\frac{\sqrt{1-\zeta^2}}{\zeta}\right) = \tan^{-1}\left(\frac{0.8}{0.6}\right) = \tan^{-1}(1.333) = 0.9273\text{ rad} \quad (53.13^\circ)$$

#### Step 3: Time-Domain Parameters
- **Rise Time ($t_r$):**
  $$t_r = \frac{\pi - \theta}{\omega_d} = \frac{3.1416 - 0.9273}{4} = \frac{2.2143}{4} = 0.5536\text{ seconds}$$

- **Peak Time ($t_p$):**
  $$t_p = \frac{\pi}{\omega_d} = \frac{3.1416}{4} = 0.7854\text{ seconds}$$

- **Percentage Peak Overshoot ($\% M_p$):**
  $$\% M_p = e^{-\left(\frac{0.6 \times \pi}{\sqrt{1 - 0.36}}\right)} \times 100\% = e^{-\left(\frac{1.88496}{0.8}\right)} \times 100\% = e^{-2.3562} \times 100\% = 9.48\%$$

- **Settling Time ($t_s$ for $2\%$ criterion):**
  $$t_s = \frac{4}{\zeta \omega_n} = \frac{4}{0.6 \times 5} = \frac{4}{3} = 1.333\text{ seconds}$$

#### Step 4: Velocity Error Constant & Steady-State Error
$$K_v = \lim_{s \to 0} s G(s) = \lim_{s \to 0} s \left[\frac{25}{s(s+6)}\right] = \frac{25}{6} = 4.167\text{ s}^{-1}$$
$$e_{ss,\text{ramp}} = \frac{1}{K_v} = \frac{6}{25} = 0.24$$

---

## Problem 3: Routh-Hurwitz Stability & Range of $K$

**Problem Statement:** Characteristic equation of a closed-loop system is given by:

$$s^4 + 3s^3 + 3s^2 + 2s + K = 0$$

1. Determine the range of $K$ for system stability.
2. Find the frequency of sustained oscillations when system is marginally stable.

### Solution:

#### Step 1: Construct Routh Array

$$\begin{array}{c|ccc}
s^4 & 1 & 3 & K \\
s^3 & 3 & 2 & 0 \\
s^2 & b_1 & K & 0 \\
s^1 & c_1 & 0 & 0 \\
s^0 & K & 0 & 0
\end{array}$$

Calculations for $b_1$ and $c_1$:
$$b_1 = \frac{(3)(3) - (1)(2)}{3} = \frac{9 - 2}{3} = \frac{7}{3}$$

$$c_1 = \frac{b_1(2) - (3)(K)}{b_1} = \frac{\left(\frac{7}{3}\right)(2) - 3K}{\frac{7}{3}} = \frac{\frac{14}{3} - 3K}{\frac{7}{3}} = 2 - \frac{9}{7}K$$

#### Step 2: Conditions for Stability
For all elements in column 1 to be positive:
1. $c_1 > 0 \implies 2 - \frac{9}{7}K > 0 \implies K < \frac{14}{9} \approx 1.555$
2. $s^0 \text{ row} \implies K > 0$

Thus, **Range of $K$ for Stability:**

$$0 < K < \frac{14}{9}$$

#### Step 3: Marginal Stability & Oscillation Frequency
At critical gain $K_{mar} = \frac{14}{9}$, the $s^1$ row becomes zero.
Auxiliary polynomial from $s^2$ row:

$$A(s) = b_1 s^2 + K_{mar} = \frac{7}{3} s^2 + \frac{14}{9} = 0$$

$$\frac{7}{3} s^2 = -\frac{14}{9} \implies s^2 = -\frac{14}{9} \times \frac{3}{7} = -\frac{2}{3}$$

$$s = \pm j \sqrt{\frac{2}{3}} \approx \pm j 0.8165\text{ rad/s}$$

Frequency of sustained oscillations: **$\omega = \sqrt{\frac{2}{3}} \approx 0.8165\text{ rad/s}$**.

---

## Problem 4: Complete Root Locus Construction

**Problem Statement:** Draw the root locus for unity feedback system with:

$$G(s) = \frac{K}{s(s + 2)(s + 4)}$$

### Solution:

#### Step 1: Open-Loop Poles and Zeros
- Poles: $P = 3$ at $s_1 = 0, s_2 = -2, s_3 = -4$.
- Zeros: $Z = 0$.
- Number of root locus branches: $N = P = 3$.

#### Step 2: Real Axis Segments
Segments containing an odd number of real poles/zeros to the right:
- Between $s = 0$ and $s = -2$.
- To the left of $s = -4$ (i.e., $(-\infty, -4]$).

#### Step 3: Asymptotes
- Number of asymptotes = $P - Z = 3 - 0 = 3$.
- Centroid ($\sigma_a$):
  $$\sigma_a = \frac{(0 - 2 - 4) - 0}{3} = \frac{-6}{3} = -2$$
- Angles of asymptotes:
  $$\theta_a = \frac{(2k + 1)180^\circ}{3} = 60^\circ, 180^\circ, 300^\circ \quad (k = 0, 1, 2)$$

#### Step 4: Breakaway Points
Characteristic equation: $s^3 + 6s^2 + 8s + K = 0 \implies K = -(s^3 + 6s^2 + 8s)$.

$$\frac{dK}{ds} = -(3s^2 + 12s + 8) = 0$$

$$3s^2 + 12s + 8 = 0 \implies s = \frac{-12 \pm \sqrt{144 - 96}}{6} = \frac{-12 \pm \sqrt{48}}{6} = -2 \pm \frac{6.928}{6}$$

$$s_{b1} = -0.845, \quad s_{b2} = -3.155$$

- $s = -0.845$ lies on valid real axis segment $[0, -2]$, so it is a **valid Breakaway Point**.
- $s = -3.155$ lies in region $[-2, -4]$ (no locus), so it is invalid.

#### Step 5: Imaginary Axis Crossing ($j\omega$-axis)
Routh array for $s^3 + 6s^2 + 8s + K = 0$:

$$\begin{array}{c|cc}
s^3 & 1 & 8 \\
s^2 & 6 & K \\
s^1 & \frac{48 - K}{6} & 0 \\
s^0 & K & 0
\end{array}$$

- For marginal stability: $K_{mar} = 48$.
- Auxiliary equation: $6s^2 + 48 = 0 \implies s^2 = -8 \implies s = \pm j \sqrt{8} = \pm j 2.828$.
- Crossing point on imaginary axis: **$s = \pm j 2.83$**.

```
                           Root Locus Plot
                       jW
                        ^    / (Asymptote 60 deg)
                        |   /
              +j2.83 ---+--x-- (jW crossing at K = 48)
                        | /
                        |/
  -4         -2  -0.845 |
---x----------x----+----x-----------------------> sigma (Real Axis)
   \          |    ^    |
    \         | Breakaway K_max = 3.08
     \        |         |
              -j2.83 ---+--x--
                        | \
                        v  \ (Asymptote 300 deg)
```

---

## Problem 5: Bode Plot Construction & Stability Margins

**Problem Statement:** Construct the Bode plot for an open-loop system:

$$G(s) = \frac{100}{s(s + 1)(s + 10)}$$

Determine Gain Margin (GM), Phase Margin (PM), $\omega_{gc}$, and $\omega_{pc}$.

### Solution:

#### Step 1: Standard Bode Form
$$G(s) = \frac{100}{10 \cdot s (s + 1) (0.1s + 1)} = \frac{10}{s (1 + s)(1 + 0.1s)}$$

- System Type 1, gain $K = 10$.
- Corner Frequencies: $\omega_{c1} = 1\text{ rad/s}$, $\omega_{c2} = 10\text{ rad/s}$.

#### Step 2: Magnitude Plot Slopes

| Frequency Range (rad/s) | Factor Dominant | Slope (dB/decade) | Magnitude Calculation at Key Points |
| :--- | :--- | :--- | :--- |
| $\omega < 1$ | $\frac{10}{j\omega}$ | $-20$ | At $\omega = 0.1$: $|G| = 20\log_{10}(100) = 40\text{ dB}$; At $\omega = 1$: $|G| = 20\text{ dB}$ |
| $1 < \omega < 10$ | $\frac{1}{(1 + j\omega)}$ introduced | $-40$ | At $\omega = 10$: $|G| = 20\text{ dB} - 40\text{ dB} = -20\text{ dB}$ |
| $\omega > 10$ | $\frac{1}{(1 + j0.1\omega)}$ introduced | $-60$ | At $\omega = 100$: $|G| = -20\text{ dB} - 60\text{ dB} = -80\text{ dB}$ |

#### Step 3: Phase Angle Equation
$$\phi(\omega) = -90^\circ - \tan^{-1}(\omega) - \tan^{-1}(0.1\omega)$$

Phase Angle Table:

$$\begin{array}{|c|c|c|c|c|c|}
\hline
\omega \text{ (rad/s)} & 0.1 & 1.0 & 3.16 (\omega_{pc}) & 10.0 & 50.0 \\
\hline
-90^\circ & -90^\circ & -90^\circ & -90^\circ & -90^\circ & -90^\circ \\
-\tan^{-1}(\omega) & -5.7^\circ & -45.0^\circ & -72.4^\circ & -84.3^\circ & -88.9^\circ \\
-\tan^{-1}(0.1\omega) & -0.6^\circ & -5.7^\circ & -17.5^\circ & -45.0^\circ & -78.7^\circ \\
\hline
\mathbf{\phi(\omega)} & \mathbf{-96.3^\circ} & \mathbf{-140.7^\circ} & \mathbf{-180.0^\circ} & \mathbf{-219.3^\circ} & \mathbf{-257.6^\circ} \\
\hline
\end{array}$$

#### Step 4: Margin Calculations
1. **Phase Crossover Frequency ($\omega_{pc}$):**
   Set $\phi(\omega_{pc}) = -180^\circ \implies -90^\circ - \tan^{-1}(\omega_{pc}) - \tan^{-1}(0.1\omega_{pc}) = -180^\circ$:
   $$\tan^{-1}(\omega_{pc}) + \tan^{-1}(0.1\omega_{pc}) = 90^\circ$$
   $$\tan[\tan^{-1}(\omega_{pc}) + \tan^{-1}(0.1\omega_{pc})] = \infty \implies \frac{\omega_{pc} + 0.1\omega_{pc}}{1 - 0.1\omega_{pc}^2} = \infty \implies 1 - 0.1\omega_{pc}^2 = 0$$
   $$\omega_{pc} = \sqrt{10} \approx 3.162\text{ rad/s}$$

2. **Gain Margin (GM):**
   Magnitude at $\omega_{pc} = 3.162$:
   $$|G(j\omega_{pc})| = \frac{10}{3.162 \sqrt{1 + 10} \sqrt{1 + 0.1(10)}} = \frac{10}{3.162 \sqrt{11} \sqrt{2}} = \frac{10}{3.162 \times 3.3166 \times 1.4142} = \frac{10}{14.83} = 0.674$$
   $$|G(j\omega_{pc})|_{\text{dB}} = 20 \log_{10}(0.674) = -3.42\text{ dB}$$
   $$\text{Gain Margin (GM)} = -(-3.42\text{ dB}) = \mathbf{+3.42\text{ dB}}$$

3. **Gain Crossover Frequency ($\omega_{gc}$):**
   Set $|G(j\omega_{gc})| = 1$:
   Solving $\frac{10}{\omega \sqrt{1 + \omega^2} \sqrt{1 + 0.1\omega^2}} = 1$ yields **$\omega_{gc} \approx 2.85\text{ rad/s}$**.

4. **Phase Margin (PM):**
   $$\phi(\omega_{gc} = 2.85) = -90^\circ - \tan^{-1}(2.85) - \tan^{-1}(0.285) = -90^\circ - 70.67^\circ - 15.91^\circ = -176.58^\circ$$
   $$\text{Phase Margin (PM)} = 180^\circ + (-176.58^\circ) = \mathbf{+3.42^\circ}$$

Since $GM > 0\text{ dB}$ and $PM > 0^\circ$, the closed-loop system is **STABLE**.

---

## Problem 6: State Space Model & Matrix Exponential Computation

**Problem Statement:** A second-order system is described by state equations:

$$\begin{bmatrix} \dot{x}_1 \\ \dot{x}_2 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} + \begin{bmatrix} 0 \\ 1 \end{bmatrix} u(t)$$

$$y(t) = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$$

1. Compute the State Transition Matrix $\mathbf{\Phi}(t) = e^{\mathbf{A}t}$.
2. Determine System Transfer Function $G(s) = \frac{Y(s)}{U(s)}$.
3. Test for State Controllability and Observability.

### Solution:

#### Step 1: Compute State Transition Matrix $\mathbf{\Phi}(t)$
Using Inverse Laplace Transform Method: $\mathbf{\Phi}(t) = \mathcal{L}^{-1} \left\{ (s\mathbf{I} - \mathbf{A})^{-1} \right\}$.

$$s\mathbf{I} - \mathbf{A} = \begin{bmatrix} s & 0 \\ 0 & s \end{bmatrix} - \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix} = \begin{bmatrix} s & -1 \\ 2 & s + 3 \end{bmatrix}$$

Determinant $|s\mathbf{I} - \mathbf{A}| = s(s + 3) - (-2) = s^2 + 3s + 2 = (s + 1)(s + 2)$.

$$(s\mathbf{I} - \mathbf{A})^{-1} = \frac{1}{(s+1)(s+2)} \begin{bmatrix} s + 3 & 1 \\ -2 & s \end{bmatrix} = \begin{bmatrix} \frac{s+3}{(s+1)(s+2)} & \frac{1}{(s+1)(s+2)} \\ \frac{-2}{(s+1)(s+2)} & \frac{s}{(s+1)(s+2)} \end{bmatrix}$$

Partial Fraction Expansions:
- $\frac{s+3}{(s+1)(s+2)} = \frac{2}{s+1} - \frac{1}{s+2}$
- $\frac{1}{(s+1)(s+2)} = \frac{1}{s+1} - \frac{1}{s+2}$
- $\frac{-2}{(s+1)(s+2)} = \frac{-2}{s+1} + \frac{2}{s+2}$
- $\frac{s}{(s+1)(s+2)} = \frac{-1}{s+1} + \frac{2}{s+2}$

Taking inverse Laplace transform:

$$\mathbf{\Phi}(t) = e^{\mathbf{A}t} = \begin{bmatrix} 2e^{-t} - e^{-2t} & e^{-t} - e^{-2t} \\ -2e^{-t} + 2e^{-2t} & -e^{-t} + 2e^{-2t} \end{bmatrix}, \quad t \ge 0$$

#### Step 2: Compute Transfer Function $G(s)$
$$G(s) = \mathbf{C}(s\mathbf{I} - \mathbf{A})^{-1}\mathbf{B} + \mathbf{D}$$

$$G(s) = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} \frac{s+3}{(s+1)(s+2)} & \frac{1}{(s+1)(s+2)} \\ \frac{-2}{(s+1)(s+2)} & \frac{s}{(s+1)(s+2)} \end{bmatrix} \begin{bmatrix} 0 \\ 1 \end{bmatrix} + [0]$$

$$G(s) = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} \frac{1}{(s+1)(s+2)} \\ \frac{s}{(s+1)(s+2)} \end{bmatrix} = \mathbf{\frac{1}{s^2 + 3s + 2}}$$

#### Step 3: Test Controllability and Observability

1. **Kalman's Controllability Matrix ($\mathbf{Q}_c$):**
   $$\mathbf{A}\mathbf{B} = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ -3 \end{bmatrix}$$
   $$\mathbf{Q}_c = \begin{bmatrix} \mathbf{B} & \mathbf{A}\mathbf{B} \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & -3 \end{bmatrix}$$
   $$\det(\mathbf{Q}_c) = (0)(-3) - (1)(1) = -1 \neq 0 \implies \text{rank}(\mathbf{Q}_c) = 2$$
   System is **COMPLETELY STATE CONTROLLABLE**.

2. **Kalman's Observability Matrix ($\mathbf{Q}_o$):**
   $$\mathbf{C}\mathbf{A} = \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix} = \begin{bmatrix} 0 & 1 \end{bmatrix}$$
   $$\mathbf{Q}_o = \begin{bmatrix} \mathbf{C} \\ \mathbf{C}\mathbf{A} \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$$
   $$\det(\mathbf{Q}_o) = (1)(1) - (0)(0) = 1 \neq 0 \implies \text{rank}(\mathbf{Q}_o) = 2$$
   System is **COMPLETELY OBSERVABLE**.

---
