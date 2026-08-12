# EE3661: Advanced Power Electronics — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3661  
**Course Title:** Advanced Power Electronics  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Target Audience:** Undergraduate Electrical Engineering Students (B.Tech R24 Curriculum)  
**Prerequisites:** Power Electronics (EE3011), Circuit Theory, Control Systems

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Analyze Power Factor Correction (PFC) rectifiers**, deriving distortion factor, displacement factor, true power factor, and multi-pulse harmonic cancellation equations.
2. **Evaluate soft-switching resonant topologies (ZVS, ZCS)** and Dual Active Bridge (DAB) converters, deriving phase-shift power transfer equations.
3. **Design single-phase and three-phase cycloconverters and matrix converters**, calculating voltage conversion limits under Venturini modulation.
4. **Synthesize multi-level inverter topologies** (Neutral Point Clamped NPC, Flying Capacitor FC, Cascaded H-Bridge CHB) and multi-phase inverters.
5. **Implement advanced PWM strategies**, including Level-Shifted PWM (IPD, APOD, POD) and 3-Level Space Vector Modulation (SVM) dwell time algorithms.

---

# Unit 1: Power Factor Correction (PFC) Converters

## 1.1 Power Factor Metrics & Distortion Dynamics
In non-linear converter circuits, non-sinusoidal AC line current degrades power factor.

```
       AC Input Voltage v_in(t) = V_m * sin(w*t)
                   |
                   V
       [Active Boost PFC Rectifier]
                   |
                   V
       Line Current i_in(t) (Sinusoidal & In-Phase with v_in)
```

### 1.1.1 Mathematical Formulation of Power Factor Components
The True Power Factor ($PF$) is defined as:
$$PF = \frac{P_{\text{avg}}}{S} = \frac{V_{1, \text{rms}} I_{1, \text{rms}} \cos\phi_1}{V_{\text{rms}} I_{\text{rms}}}$$

Defining **Displacement Power Factor ($DPF$)** and **Distortion Factor ($DF$)**:
$$DPF = \cos\phi_1$$
$$DF = \frac{I_{1, \text{rms}}}{I_{\text{rms}}} = \frac{1}{\sqrt{1 + \text{THD}^2}}$$

Combining yields:
$$PF = DF \cdot DPF = \frac{1}{\sqrt{1 + \text{THD}^2}} \cdot \cos\phi_1$$

---

## 1.2 Active Boost PFC Converter
Operating in Continuous Conduction Mode (CCM) with Average Current Control:

```
        +-------[ L ]-------+-------[ D ]-------+-------> (+) Output V_dc
        |                   |                   |
      (~) v_in             (S) MOSFET          [ C ]
        |                   |                   |
        +-------------------+-------------------+-------> (-) Output
```

### 1.2.1 Governing Equations
The duty cycle $d(t)$ tracks instantaneous line voltage $v_{\text{in}}(t) = V_m |\sin\omega t|$:
$$d(t) = 1 - \frac{V_m |\sin\omega t|}{V_{dc}}$$

Inductor current ripple $\Delta I_L(t)$:
$$\Delta I_L(t) = \frac{v_{\text{in}}(t) \cdot d(t)}{f_s L} = \frac{V_m |\sin\omega t|}{f_s L} \left( 1 - \frac{V_m |\sin\omega t|}{V_{dc}} \right)$$

Peak ripple occurs when $v_{\text{in}}(t) = \frac{V_{dc}}{2}$ (where duty cycle $d = 0.5$):
$$\Delta I_{L, \max} = \frac{V_{dc}}{4 f_s L}$$

---

## 1.3 Solved Numerical Problem 1: Boost PFC Converter Sizing

**Problem Statement:**  
An Active Boost PFC rectifier operates from a $230\text{ V (rms)}, 50\text{ Hz}$ single-phase AC supply and delivers $V_{dc} = 400\text{ V DC}$ at $2.0\text{ kW}$ output power. The switching frequency is $f_s = 100\text{ kHz}$.  
Determine:
1. The nominal RMS input current $I_{\text{rms}}$ assuming unity power factor ($PF=1.0$) and $96\%$ converter efficiency.
2. The minimum boost inductance $L$ required to limit maximum peak-to-peak current ripple to $15\%$ of peak fundamental input current.

### Solution:

#### Step 1: Calculate Peak Input Current $I_{m}$
Input AC Power $P_{\text{in}} = \frac{P_{\text{out}}}{\eta} = \frac{2000\text{ W}}{0.96} = 2083.33\text{ W}$.  
Since $PF = 1.0$:
$$I_{\text{rms}} = \frac{P_{\text{in}}}{V_{\text{rms}}} = \frac{2083.33\text{ W}}{230\text{ V}} = 9.058\text{ A}$$
Peak fundamental input current:
$$I_m = \sqrt{2} \cdot I_{\text{rms}} = \sqrt{2} \times 9.058\text{ A} = 12.81\text{ A}$$

#### Step 2: Calculate Maximum Allowable Inductor Ripple ($\Delta I_{L, \max}$)
$$\Delta I_{L, \max} = 15\% \times I_m = 0.15 \times 12.81\text{ A} = 1.9215\text{ A}$$

#### Step 3: Calculate Boost Inductance ($L$)
Using peak ripple formula $\Delta I_{L, \max} = \frac{V_{dc}}{4 f_s L}$:
$$L = \frac{V_{dc}}{4 f_s \Delta I_{L, \max}} = \frac{400\text{ V}}{4 \times (100,000\text{ Hz}) \times 1.9215\text{ A}} = \frac{400}{768,600} = 0.0005204\text{ H} = 0.5204\text{ mH}$$

---

# Unit 2: Soft-Switching DC-DC Converters

## 2.1 Zero Voltage Switching (ZVS) Resonant Converters
Hard switching creates overlap between switch voltage $V_{ds}$ and current $I_d$, yielding switching power loss $P_{sw} = \frac{1}{2} V_{ds} I_d f_s (t_r + t_f)$. ZVS forces switch voltage to drop to zero prior to turn-on gate drive application.

```
       Hard Switching:              Soft Switching (ZVS):
       Voltage & Current Overlap    Zero Voltage at Gate Turn-ON
       
       V_ds   \ /   I_d             V_ds \
               X                          \_____
              / \                         I_d  /
             /   \                            /
```

### 2.1.1 ZVS Energy Condition
For the resonant tank ($L_r, C_r$) across the switch to discharge parallel capacitor $C_r$ fully to zero before turn-on:
$$\frac{1}{2} L_r I_L^2 > \frac{1}{2} C_r V_{\text{in}}^2 \implies I_L > V_{\text{in}} \sqrt{\frac{C_r}{L_r}} = \frac{V_{\text{in}}}{Z_0}$$
where $Z_0 = \sqrt{\frac{L_r}{C_r}}$ is the characteristic impedance of the resonant tank.

---

## 2.2 Dual Active Bridge (DAB) Converter
The Dual Active Bridge consists of two full-bridge VSI circuits coupled through a high-frequency isolation transformer with leakage inductance $L_d$.

```
   [DC Source V1] ---> [Primary Bridge] ---[Transformer L_d]--- [Secondary Bridge] ---> [DC Load V2]
                                                   |
                                       Phase Shift Angle phi
```

### 2.2.1 Phase-Shift Power Transfer Equation
Power transferred from primary to secondary bridge as a function of phase-shift angle $\phi$ (in radians, where $|\phi| \le \pi/2$) is:
$$P_{DAB} = \frac{V_1 \cdot V_2}{2 \pi f_s L_d} \cdot \phi \left( 1 - \frac{|\phi|}{\pi} \right)$$

Maximum power transfer occurs at $\phi = \frac{\pi}{2}$ ($90^\circ$ phase shift):
$$P_{\max} = \frac{V_1 V_2}{8 f_s L_d}$$

---

# Unit 3: AC-AC Converters

## 3.1 Matrix Converters
A matrix converter directly converts a 3-phase AC input to a variable-voltage, variable-frequency 3-phase AC output without an intermediate DC-link energy storage capacitor.

```
                  INPUT PHASES (a, b, c)
                   o-------o-------o
                   |       |       |
                 [S_Aa]  [S_Ab]  [S_Ac]  ---> Output Phase A
                 [S_Ba]  [S_Bb]  [S_Bc]  ---> Output Phase B
                 [S_Ca]  [S_Cb]  [S_Cc]  ---> Output Phase C
```

### 3.1.1 Venturini Modulation & Voltage Transfer Limit
The maximum voltage transfer ratio $q = \frac{V_{o, \max}}{V_{in}}$ for conventional matrix converters without third-harmonic injection is $50\%$. Using Venturini's third-harmonic injection algorithm, the maximum achievable voltage conversion ratio is:
$$q_{\max} = \frac{\sqrt{3}}{2} \approx 86.6\%$$

---

# Unit 4: Multi-Level & Multi-Phase Inverters

## 4.1 Topology Comparison of Multi-Level Inverters (MLIs)

```
+-----------------------------------------------------------------------------------+
|                           MULTILEVEL INVERTER TOPOLOGIES                          |
+-------------------+--------------------+--------------------+---------------------+
| Feature           | Neutral Point      | Flying Capacitor   | Cascaded H-Bridge   |
|                   | Clamped (NPC)      | (FC)               | (CHB)               |
+-------------------+--------------------+--------------------+---------------------+
| Clamping Hardware | Diode Clamps       | Flying Capacitors  | Isolated DC Sources |
| Clamping Count    | $(m-1)(m-2)$       | $\frac{(m-1)(m-2)}{2}$ | Zero Clamping Diodes|
| DC Voltage Balance| Neutral Point Drift| Natural Balancing  | Equal Modular Bridge|
+-------------------+--------------------+--------------------+---------------------+
```

For an $m$-level Cascaded H-Bridge (CHB) inverter using $s$ isolated DC sources:
$$m = 2s + 1$$

---

# Unit 5: Advanced Modulation Techniques

## 5.1 Space Vector Modulation (SVM) for 3-Level NPC Inverters
A 3-level NPC inverter has $3^3 = 27$ switching states, forming a space vector hexagram containing 24 triangles (sub-sectors).

```
                            V2 (P00)
                              /\
                             /  \
                       v2   /    \  v1
                           /  S1  \
             V3 (0P0) ----+--------+---- V1 (P00)
                           \  S6  /
                            \    /
                             \  /
                              \/
                            V4 (0PP)
```

---

## 5.2 Solved Numerical Problem 2: 3-Level SVM Dwell Time Calculation

**Problem Statement:**  
In a 3-level NPC inverter operating with DC-link voltage $V_{dc} = 600\text{ V}$, a reference voltage vector $\mathbf{V}_{\text{ref}} = 300 \angle 20^\circ\text{ V}$ falls inside Sector 1, Sub-sector 1 (bounded by stationary vectors $\mathbf{V}_0 = 0$, $\mathbf{V}_1 = \frac{2}{3} V_{dc} \angle 0^\circ = 400 \angle 0^\circ\text{ V}$, and $\mathbf{V}_2 = \frac{2}{3} V_{dc} \angle 60^\circ = 400 \angle 60^\circ\text{ V}$).  
Given switching period $T_s = 100\text{ }\mu\text{s}$.  
Determine:
1. Stationary vector magnitudes.
2. Dwell times $T_1$ (for $\mathbf{V}_1$), $T_2$ (for $\mathbf{V}_2$), and zero-state time $T_0$.

### Solution:

#### Step 1: State Vector Equations in Sector 1
Vector resolution along reference frame axes:
$$\mathbf{V}_{\text{ref}} = T_1 \cdot \mathbf{V}_1 + T_2 \cdot \mathbf{V}_2 + T_0 \cdot \mathbf{V}_0$$

Decomposing into real ($\alpha$) and imaginary ($\beta$) components:
- $V_{\alpha, \text{ref}} = 300 \cdot \cos(20^\circ) = 300 \times 0.9397 = 281.91\text{ V}$
- $V_{\beta, \text{ref}} = 300 \cdot \sin(20^\circ) = 300 \times 0.3420 = 102.61\text{ V}$

Stationary Vectors:
- $\mathbf{V}_1 = [400, 0]^T$
- $\mathbf{V}_2 = [400 \cos 60^\circ, 400 \sin 60^\circ]^T = [200, 346.41]^T$

#### Step 2: Dwell Time Matrix Equation
$$\begin{bmatrix} 400 & 200 \\ 0 & 346.41 \end{bmatrix} \begin{bmatrix} T_1 / T_s \\ T_2 / T_s \end{bmatrix} = \begin{bmatrix} 281.91 \\ 102.61 \end{bmatrix}$$

1. **Calculate $T_2$:**
   $$346.41 \cdot \left(\frac{T_2}{T_s}\right) = 102.61 \implies \frac{T_2}{T_s} = \frac{102.61}{346.41} = 0.2962$$
   $$T_2 = 0.2962 \times 100\text{ }\mu\text{s} = 29.62\text{ }\mu\text{s}$$

2. **Calculate $T_1$:**
   $$400 \cdot \left(\frac{T_1}{T_s}\right) + 200 \cdot (0.2962) = 281.91$$
   $$400 \cdot \left(\frac{T_1}{T_s}\right) = 281.91 - 59.24 = 222.67$$
   $$\frac{T_1}{T_s} = \frac{222.67}{400} = 0.5567 \implies T_1 = 55.67\text{ }\mu\text{s}$$

3. **Calculate Zero Vector Dwell Time $T_0$:**
   $$T_0 = T_s - T_1 - T_2 = 100 - 55.67 - 29.62 = 14.71\text{ }\mu\text{s}$$

---
