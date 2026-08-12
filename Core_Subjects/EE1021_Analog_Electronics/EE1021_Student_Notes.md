# EE1021: Analog Electronics — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE1021  
**Course Title:** Analog Electronics  
**Target Audience:** B.Tech / B.E. Electrical Engineering & Electronics Students  
**Core Prerequisites:** Basic Circuit Theory, Network Analysis, KVL/KCL, Passive Component Dynamics ($R, L, C$).

---

# Module 1: Transistor Biasing & DC Thermal Stability (BJT, JFET, MOSFET)

## 1.1 Introduction to Transistor Biasing & Operating Point (Q-Point)
For an analog circuit to perform linear amplification without clipping or non-linear distortion, active device parameters (BJT or Field Effect Transistors) must be anchored to a steady DC operating point, termed the **Quiescent Point (Q-Point)**.

```
                    i_C ^
                        |       Saturation Region
                        |        \
                        |  +-------\----------------------------+
                        |  |        \    Load Line              |
                        |  |         \                          |
                        |  |          *  Q-Point (I_CQ, V_CEQ)  |
                        |  |           \                        |
                        |  |  Active    \                       |
                        |  |  Region     \                      |
                        |  +--------------\---------------------+
                        |                  \ Cutoff Region
                        +--------------------\------------------------> v_CE
                                             V_CC
```

* **Active Region (BJT):** Emitter-Base junction is forward biased ($V_{BE} \approx 0.7\text{ V}$ for Silicon), Collector-Base junction is reverse biased ($V_{CB} > 0$). Necessary for linear amplification.
* **Saturation Region (BJT):** Both junctions forward biased ($V_{CE(\text{sat})} \approx 0.2\text{ V}$). Used as a closed switch.
* **Cutoff Region (BJT):** Both junctions reverse biased ($I_C \approx I_{CEO} \approx 0$, $V_{CE} \approx V_{CC}$). Used as an open switch.

The location of the Q-point $(I_{CQ}, V_{CEQ})$ is determined by the intersection of the **DC Load Line** and the transistor output characteristic curves:
$$V_{CC} = I_C R_C + V_{CE} + I_E R_E \implies I_C = -\frac{1}{R_C + R_E} V_{CE} + \frac{V_{CC}}{R_C + R_E}$$

---

## 1.2 BJT Biasing Configurations & Stability Factors ($S, S', S''$)

Transistor parameter variations due to temperature variations ($T$) and transistor replacement ($\beta$) shift the Q-point. The primary temperature-sensitive parameters in a BJT are:
1. Reverse saturation current $I_{CO}$ (doubles for every $10^\circ\text{C}$ rise in temperature).
2. Base-emitter voltage $V_{BE}$ (decreases by approximately $-2.5\text{ mV}/^\circ\text{C}$).
3. Common-emitter current gain $\beta$ or $h_{FE}$ (increases with temperature).

The total differential change in collector current $\Delta I_C$ is expressed as:
$$\Delta I_C = \frac{\partial I_C}{\partial I_{CO}} \Delta I_{CO} + \frac{\partial I_C}{\partial V_{BE}} \Delta V_{BE} + \frac{\partial I_C}{\partial \beta} \Delta \beta = S \cdot \Delta I_{CO} + S' \cdot \Delta V_{BE} + S'' \cdot \Delta \beta$$

### General Derivation of Stability Factor $S$
The general relationship for collector current in active region is:
$$I_C = \beta I_B + (\beta + 1) I_{CO}$$

Differentiating with respect to $I_C$:
$$1 = \beta \frac{d I_B}{d I_C} + (\beta + 1) \frac{d I_{CO}}{d I_C}$$
$$\implies \frac{d I_{CO}}{d I_C} = \frac{1 - \beta \frac{d I_B}{d I_C}}{\beta + 1}$$
Taking the reciprocal, the **Stability Factor $S$** is defined as:
$$S \triangleq \frac{\partial I_C}{\partial I_{CO}} = \frac{1 + \beta}{1 - \beta \left( \frac{d I_B}{d I_C} \right)}$$

---

### 1.2.1 Fixed Bias Circuit

```
       +V_CC
         |
      +--+--+
      |     |
     [R_B] [R_C]
      |     |
      +-----+---- C (Collector)
      |    /
      |  b/
  B --+--|   Q1 (NPN)
         |\
           e\
             |
            GND
```

#### DC Equations:
$$V_{CC} = I_B R_B + V_{BE} \implies I_B = \frac{V_{CC} - V_{BE}}{R_B}$$
$$I_C = \beta I_B = \beta \left( \frac{V_{CC} - V_{BE}}{R_B} \right)$$
$$V_{CE} = V_{CC} - I_C R_C$$

#### Derivation of $S, S', S''$:
Since $I_B = \frac{V_{CC} - V_{BE}}{R_B}$, $I_B$ is independent of $I_C$. Thus $\frac{d I_B}{d I_C} = 0$.
$$S = \frac{1 + \beta}{1 - \beta(0)} = 1 + \beta$$
Since $\beta \gg 1$, $S \approx \beta$. **Evaluation:** Extremely poor stability. Any increase in $I_{CO}$ is multiplied by $(1+\beta)$.

For $S'$:
$$S' = \frac{\partial I_C}{\partial V_{BE}} = \frac{\partial}{\partial V_{BE}} \left[ \beta \left( \frac{V_{CC} - V_{BE}}{R_B} \right) \right] = -\frac{\beta}{R_B}$$

For $S''$:
$$S'' = \frac{\partial I_C}{\partial \beta} = \frac{I_C}{\beta}$$

---

### 1.2.2 Emitter Feedback Bias Circuit

```
       +V_CC
         |
      +--+--+
      |     |
     [R_B] [R_C]
      |     |
      +-----+---- C
      |    /
      |  b/
  B --+--|   Q1
         |\
           e\
             |
            [R_E]
             |
            GND
```

#### DC Equations:
Applying KVL to input loop:
$$V_{CC} = I_B R_B + V_{BE} + I_E R_E$$
Using $I_E = (\beta + 1) I_B$:
$$V_{CC} - V_{BE} = I_B \left[ R_B + (\beta + 1) R_E \right] \implies I_B = \frac{V_{CC} - V_{BE}}{R_B + (\beta + 1) R_E}$$
$$I_C = \frac{\beta (V_{CC} - V_{BE})}{R_B + (\beta + 1) R_E}$$

#### Derivation of $S$:
Applying KVL with collector current terms:
$$V_{CC} - V_{BE} = I_B R_B + (I_B + I_C) R_E \implies I_B (R_B + R_E) + I_C R_E = V_{CC} - V_{BE}$$
Differentiating with respect to $I_C$:
$$\frac{d I_B}{d I_C} (R_B + R_E) + R_E = 0 \implies \frac{d I_B}{d I_C} = -\frac{R_E}{R_B + R_E}$$

Substitute into general stability equation:
$$S = \frac{1 + \beta}{1 - \beta \left( -\frac{R_E}{R_B + R_E} \right)} = \frac{1 + \beta}{1 + \beta \frac{R_E}{R_B + R_E}} = (1 + \beta) \frac{R_B + R_E}{R_B + (1 + \beta) R_E}$$
If $(1+\beta)R_E \gg R_B$:
$$S \approx (1 + \beta) \frac{R_B + R_E}{(1 + \beta) R_E} = 1 + \frac{R_B}{R_E}$$
*If $R_E \gg R_B$, $S \rightarrow 1$ (Ideal Stability).*

---

### 1.2.3 Collector-to-Base Bias Circuit

```
       +V_CC
         |
        [R_C]
         |
         +----+
         |    |
        [R_B] |
         |    |
         +----+---- C
         |   /
       b/   /
  B ---|   /
        \e/
         |
        GND
```

#### DC Equations:
$$I_C' = I_C + I_B \approx I_C$$
$$V_{CC} = (I_C + I_B) R_C + I_B R_B + V_{BE} \implies V_{CC} - V_{BE} = I_B (R_B + R_C) + I_C R_C$$
$$\frac{d I_B}{d I_C} = -\frac{R_C}{R_B + R_C}$$

#### Derivation of $S$:
$$S = \frac{1 + \beta}{1 + \beta \left( \frac{R_C}{R_B + R_C} \right)} = (1 + \beta) \frac{R_B + R_C}{R_B + (1 + \beta) R_C}$$

---

### 1.2.4 Voltage Divider Bias (Self-Bias Circuit) — Most Superior DC Stability

```
       +V_CC
         |
      +--+--+
      |     |
     [R_1] [R_C]
      |     |
      +-----+---- C
      |    /
      |  b/
  B --+--|   Q1
      |  |\
     [R_2] e\
      |     |
      |    [R_E]
      |     |
     GND   GND
```

#### Thévenin Equivalent at the Base:
$$V_{th} = V_{CC} \cdot \frac{R_2}{R_1 + R_2}$$
$$R_{th} = R_1 \parallel R_2 = \frac{R_1 R_2}{R_1 + R_2}$$

#### Base Loop KVL:
$$V_{th} = I_B R_{th} + V_{BE} + I_E R_E$$
Using $I_E = (\beta + 1) I_B$:
$$I_B = \frac{V_{th} - V_{BE}}{R_{th} + (\beta + 1) R_E}$$
$$I_{CQ} = \beta I_B = \frac{\beta (V_{th} - V_{BE})}{R_{th} + (\beta + 1) R_E}$$

If $(\beta + 1) R_E \gg R_{th}$:
$$I_{CQ} \approx \frac{\beta (V_{th} - V_{BE})}{(\beta + 1) R_E} \approx \frac{V_{th} - V_{BE}}{R_E}$$
*(Completely independent of $\beta$!)*

#### Exact Stability Factors:
$$S = (1 + \beta) \frac{R_{th} + R_E}{R_{th} + (1 + \beta) R_E} = \frac{1 + \beta}{1 + \frac{\beta R_E}{R_{th} + R_E}}$$
$$S' = \frac{\partial I_C}{\partial V_{BE}} = -\frac{\beta}{R_{th} + (1 + \beta) R_E}$$
$$S'' = \frac{\partial I_C}{\partial \beta} = \frac{I_C}{\beta (1 + \beta)} \cdot \frac{R_{th} + R_E}{R_{th} + (1 + \beta) R_E} \cdot (1+\beta)$$

---

## 1.3 Thermal Runaway, Heat Sinks & Thermal Stability Criteria

### Thermal Runaway Mechanics:
An increase in collector power dissipation $P_D = V_{CE} I_C$ raises junction temperature $T_J$. High $T_J$ increases reverse saturation current $I_{CO}$, which increases $I_C$, leading to further power dissipation in a positive feedback loop:
$$\Delta T_J \uparrow \implies \Delta I_{CO} \uparrow \implies \Delta I_C \uparrow \implies \Delta P_D \uparrow \implies \Delta T_J \uparrow \uparrow \text{ (Destructive Breakdown)}$$

```
+--------------------+      +--------------------+      +--------------------+
| Temp Rise (\Delta T)| ---> | I_CO Increase      | ---> | I_C Increase       |
+--------------------+      +--------------------+      +--------------------+
         ^                                                        |
         |                                                        v
+--------------------------------------------------------------------+
| Power Dissipation Increase (\Delta P_D = V_CE \cdot \Delta I_C)    |
+--------------------------------------------------------------------+
```

### Thermal Stability Condition:
To prevent thermal runaway, the rate of increase of heat generation with respect to junction temperature must be smaller than the rate of thermal heat dissipation away from the junction:
$$\frac{\partial P_D}{\partial T_J} < \frac{1}{\theta}$$
where $\theta$ is the **Thermal Resistance** ($^\circ\text{C/W}$).

Since $T_J - T_A = \theta P_D$, we have $\frac{\partial P_D}{\partial T_J} = \frac{\partial P_D}{\partial I_C} \cdot \frac{\partial I_C}{\partial T_J}$.

For collector power dissipation $P_D = V_{CE} I_C = (V_{CC} - I_C (R_C + R_E)) I_C = V_{CC} I_C - I_C^2 (R_C + R_E)$:
$$\frac{\partial P_D}{\partial I_C} = V_{CC} - 2 I_C (R_C + R_E) = V_{CE} - I_C (R_C + R_E)$$

For stable operation:
$$V_{CE} - I_C (R_C + R_E) < 0 \implies V_{CE} < I_C (R_C + R_E)$$
Since $V_{CC} = V_{CE} + I_C (R_C + R_E)$, this condition requires:
$$V_{CE} < \frac{V_{CC}}{2}$$

> **Key Rule for Thermal Stability:** If the Q-point is designed such that $V_{CEQ} < \frac{V_{CC}}{2}$, thermal runaway is mathematically impossible because any increase in $I_C$ causes $V_{CE}$ to drop faster than $I_C$ rises, reducing net collector power dissipation!

---

## 1.4 JFET Biasing & DC Analysis

The Field Effect Transistor is a voltage-controlled device governed by **Shockley's Equation** in the pinch-off (saturation) region:
$$I_D = I_{DSS} \left( 1 - \frac{V_{GS}}{V_P} \right)^2$$
where $I_{DSS}$ is the saturation drain current at $V_{GS}=0$, and $V_P$ is the pinch-off voltage ($V_P < 0$ for N-channel JFET).

```
       +V_DD
         |
        [R_D]
         |
   +-----+---- D
   |   |
  |----+ JFET (N-Channel)
G |    |
--+    +------ S
  |    |
 [R_G][R_S]
  |    |
 GND  GND
```

### 1.4.1 JFET Self-Bias Circuit:
$$V_G = 0\text{ V}$$
$$V_S = I_D R_S \implies V_{GS} = V_G - V_S = -I_D R_S$$

Substituting into Shockley's Equation:
$$I_D = I_{DSS} \left( 1 - \frac{-I_D R_S}{V_P} \right)^2 = I_{DSS} \left( 1 + \frac{I_D R_S}{V_P} \right)^2$$
This forms a quadratic equation in $I_D$:
$$I_D^2 \left( \frac{I_{DSS} R_S^2}{V_P^2} \right) + I_D \left( \frac{2 I_{DSS} R_S}{V_P} - 1 \right) + I_{DSS} = 0$$

### 1.4.2 JFET Voltage Divider Bias:
$$V_G = V_{DD} \frac{R_2}{R_1 + R_2}$$
$$V_{GS} = V_G - V_S = V_G - I_D R_S$$
$$V_{DS} = V_{DD} - I_D (R_D + R_S)$$

---

## 1.5 MOSFET Biasing (E-MOSFET & D-MOSFET)

### Enhancement-Mode MOSFET (E-MOSFET):
E-MOSFET requires $V_{GS} > V_{Th}$ to conduct. The drain current equation in saturation region ($V_{DS} \ge V_{GS} - V_{Th}$) is:
$$I_D = k (V_{GS} - V_{Th})^2 \quad \text{where } k = \frac{I_{D(\text{on})}}{(V_{GS(\text{on})} - V_{Th})^2}$$

```
       +V_DD
         |
      +--+--+
      |     |
     [R_1] [R_D]
      |     |
      +-----+---- D (Drain)
      |  ||
      +--||-- G (Gate)  E-MOSFET
      |  ||---> S (Source)
     [R_2]  |
      |    [R_S]
     GND    |
           GND
```

### Drain-Feedback Bias for E-MOSFET:
Connecting Gate directly to Drain via $R_G$ forces $V_{GS} = V_{DS}$. Since $V_{DS} = V_{GS} > V_{GS} - V_{Th}$, the E-MOSFET is guaranteed to operate in the **Saturation Region**.
$$V_{GS} = V_{DS} = V_{DD} - I_D R_D$$
$$I_D = k (V_{DD} - I_D R_D - V_{Th})^2$$

---

## 1.6 Solved Numerical Examples (DC Biasing)

### Problem 1.1: BJT Stability Factor Derivation & Numerical Calculation
**Given:** In a voltage divider bias circuit, $V_{CC} = 15\text{ V}$, $R_1 = 100\text{ k}\Omega$, $R_2 = 10\text{ k}\Omega$, $R_C = 2.2\text{ k}\Omega$, $R_E = 1\text{ k}\Omega$, $V_{BE} = 0.7\text{ V}$, $\beta = 100$.
**Determine:** (a) Q-point $(I_{CQ}, V_{CEQ})$, (b) Stability Factor $S$.

#### Solution:
**(a) Thévenin Equivalent:**
$$V_{th} = V_{CC} \frac{R_2}{R_1 + R_2} = 15 \times \frac{10}{100 + 10} = \frac{150}{110} = 1.3636\text{ V}$$
$$R_{th} = R_1 \parallel R_2 = \frac{100 \times 10}{110} = 9.0909\text{ k}\Omega$$

**Base Current $I_B$:**
$$I_{BQ} = \frac{V_{th} - V_{BE}}{R_{th} + (\beta + 1) R_E} = \frac{1.3636 - 0.7}{9.0909\text{ k} + 101(1\text{ k})} = \frac{0.6636\text{ V}}{110.0909\text{ k}\Omega} = 6.027\text{ }\mu\text{A}$$

**Collector Current $I_C$ & Emitter Current $I_E$:**
$$I_{CQ} = \beta I_{BQ} = 100 \times 6.027\text{ }\mu\text{A} = 0.6027\text{ mA}$$
$$I_{EQ} = (\beta + 1) I_{BQ} = 101 \times 6.027\text{ }\mu\text{A} = 0.6087\text{ mA}$$

**Collector-Emitter Voltage $V_{CEQ}$:**
$$V_{CEQ} = V_{CC} - I_{CQ} R_C - I_{EQ} R_E = 15 - (0.6027 \times 2.2) - (0.6087 \times 1) = 15 - 1.3259 - 0.6087 = 13.065\text{ V}$$
$$\mathbf{Q\text{-Point} = (0.603\text{ mA}, 13.07\text{ V})}$$

**(b) Stability Factor $S$:**
$$S = (1 + \beta) \frac{R_{th} + R_E}{R_{th} + (1 + \beta) R_E} = 101 \times \frac{9.0909\text{ k} + 1\text{ k}}{9.0909\text{ k} + 101(1\text{ k})} = 101 \times \frac{10.0909\text{ k}}{110.0909\text{ k}} = \mathbf{9.257}$$
*Note: Without $R_E$, $S$ would be $1+\beta = 101$. The emitter resistor reduced instability by over $10\times$.*

---

# Module 2: Small-Signal AC Models & Transistor Amplifiers

## 2.1 Low-Frequency BJT Models

For small AC signal variations around the Q-point, non-linear BJT equations are linearized.

### 2.1.1 $h$-Parameter Model (Two-Port Network Representation)

```
        i_1 +-----------------------+ i_2
       ---->|                       |---->
  v_1  o----+  h_ie         h_fe*i_1+----o v_2
            |  +---+        /|      |
           ( ) |   |  +--->/ | (v)  [1/h_oe]
            |  +---+  |   /  |  |   |
  v_1  o----+---------+--/---|--+----o v_2
            | Common Emitter Model  |
```

The fundamental two-port $h$-parameter equations for Common-Emitter configuration are:
$$v_{be} = h_{ie} i_b + h_{re} v_{ce}$$
$$i_c = h_{fe} i_b + h_{oe} v_{ce}$$

* $h_{ie} = \left. \frac{\partial v_{be}}{\partial i_b} \right|_{v_{ce}=0}$ : Input impedance with output short-circuited ($\Omega$).
* $h_{re} = \left. \frac{\partial v_{be}}{\partial v_{ce}} \right|_{i_b=0}$ : Reverse voltage transfer ratio (unitless, typically $\approx 10^{-4}$, often neglected).
* $h_{fe} = \left. \frac{\partial i_c}{\partial i_b} \right|_{v_{ce}=0}$ : Forward current gain (unitless, $\approx \beta$).
* $h_{oe} = \left. \frac{\partial i_c}{\partial v_{ce}} \right|_{i_b=0}$ : Output admittance with input open-circuited ($S$ or $\Omega^{-1}$, often neglected).

---

### 2.1.2 $r_e$ Transistor Model
The internal emitter diode AC resistance $r_e$ is derived from the Shockley diode equation at thermal voltage $V_T \approx 26\text{ mV}$ at room temperature ($300\text{ K}$):
$$r_e = \frac{V_T}{I_{EQ}} = \frac{26\text{ mV}}{I_{EQ}\text{ (mA)}}$$

Relation to $h_{ie}$:
$$h_{ie} = (1 + \beta) r_e \approx \beta r_e$$

---

### 2.1.3 Hybrid-$\pi$ Model (Low and High Frequency)

```
            Base (b)             Collector (c)
               o----+-------+-------o
                    |       |
                   [r_bx]  --- C_mu
                    |       |
               b' --+---+---+
                    |   |   |
                   [r_pi]--- C_pi   (g_m * v_b'e)  [r_o]
                    |   |   |           |          |
                    v_b'e   |          (v)         |
                    |       |           |          |
               o----+-------+-----------+----------o
            Emitter (e)
```

#### Low-Frequency Hybrid-$\pi$ Parameters:
* Transconductance $g_m \triangleq \frac{I_{CQ}}{V_T} = \frac{I_{CQ}\text{ (mA)}}{26\text{ mV}}$
* Input resistance $r_{\pi} \triangleq \frac{\beta_0}{g_m} = \beta_0 r_e$
* Output resistance $r_o \triangleq \frac{V_A}{I_{CQ}}$ ($V_A$ = Early Voltage).

---

## 2.2 Derivations for BJT Amplifier Configurations

### 2.2.1 Common Emitter (CE) Amplifier with Unbypassed Emitter Resistor $R_E$

```
               +V_CC
                 |
             +---+---+
             |       |
            [R_1]   [R_C]
             |       |       C_2
     C_1     +-------+---||---o v_out
v_in o--||---+    /
             |  b/
           [R_2] |  Q1
             |   |\
            GND    e\
                     |
                    [R_E]
                     |
                    GND
```

#### Small-Signal AC Equivalent Circuit (using $r_e$ model):
Base input sees: $Z_{b} = \beta (r_e + R_E)$ (by Reflection Rule).
Total Input Impedance $Z_{in}$:
$$Z_{in} = R_1 \parallel R_2 \parallel Z_b = R_1 \parallel R_2 \parallel \beta (r_e + R_E)$$

Total Output Impedance $Z_{out}$:
$$Z_{out} = R_C \parallel r_o \approx R_C$$

#### Voltage Gain Derivation ($A_v = \frac{v_o}{v_i}$):
$$v_o = -i_c (R_C \parallel R_L) \approx -\beta i_b (R_C \parallel R_L)$$
$$v_i = i_b Z_b = i_b \beta (r_e + R_E)$$
$$A_v = \frac{-\beta i_b (R_C \parallel R_L)}{i_b \beta (r_e + R_E)} = -\frac{R_C \parallel R_L}{r_e + R_E}$$

*If $R_E \gg r_e$:*
$$A_v \approx -\frac{R_C \parallel R_L}{R_E}$$
*(Gain becomes completely independent of transistor parameters $\beta$ and temperature-dependent $r_e$!)*

#### Current Gain Derivation ($A_i = \frac{i_o}{i_i}$):
$$i_o = \frac{v_o}{R_L} = A_v \frac{v_i}{R_L} \implies A_i = A_v \frac{Z_{in}}{R_L}$$

---

### 2.2.2 Common Collector (CC) / Emitter Follower Amplifier

```
               +V_CC
                 |
             +---+---+
             |       |
            [R_1]    |
             |       |
     C_1     +-------+--- C
v_in o--||---+    /
             |  b/
           [R_2] |  Q1
             |   |\
            GND    e\
                     |-------||---o v_out (C_2)
                    [R_E]
                     |
                    GND
```

#### Derivation of $A_v, Z_{in}, Z_{out}$:
* Output voltage $v_o = i_e (R_E \parallel R_L) = (\beta + 1) i_b (R_E \parallel R_L)$
* Input voltage $v_i = i_b [\beta r_e + (\beta + 1)(R_E \parallel R_L)]$

Voltage Gain $A_v$:
$$A_v = \frac{v_o}{v_i} = \frac{(\beta + 1) i_b (R_E \parallel R_L)}{i_b [\beta r_e + (\beta + 1)(R_E \parallel R_L)]} = \frac{(R_E \parallel R_L)}{r_e + (R_E \parallel R_L)} \approx 1 \quad (\text{Non-inverting, } A_v < 1)$$

Input Impedance $Z_{in}$:
$$Z_{in} = R_1 \parallel R_2 \parallel \left[ \beta r_e + (\beta + 1)(R_E \parallel R_L) \right] \quad (\text{Very High Input Impedance})$$

Output Impedance $Z_{out}$:
Looking back into emitter terminal with source resistance $R_s'$ ($R_s' = R_s \parallel R_1 \parallel R_2$):
$$Z_{out} = R_E \parallel \left( r_e + \frac{R_s'}{\beta + 1} \right) \quad (\text{Very Low Output Impedance})$$

---

## 2.3 FET & MOSFET Small-Signal AC Amplifiers

### Transconductance $g_m$:
$$g_m = \left. \frac{\partial I_D}{\partial V_{GS}} \right|_{Q\text{-Point}} = \frac{2 I_{DSS}}{|V_P|} \left( 1 - \frac{V_{GSQ}}{V_P} \right) = g_{m0} \left( 1 - \frac{V_{GSQ}}{V_P} \right)$$
where $g_{m0} = \frac{2 I_{DSS}}{|V_P|}$.

### Common Source (CS) Amplifier with Unbypassed $R_S$:

```
               +V_DD
                 |
            +----+----+
            |         |
           [R_1]     [R_D]
            |         |       C_2
    C_1     +---------+---||---o v_out
v_in o--||--+   ||----+
            |   ||----> S
           [R_2]  |
            |    [R_S]
           GND    |
                 GND
```

Small-signal AC equations:
$$v_o = -g_m v_{gs} R_D$$
$$v_i = v_{gs} + i_d R_S = v_{gs} + g_m v_{gs} R_S = v_{gs} (1 + g_m R_S)$$
$$A_v = \frac{v_o}{v_i} = \frac{-g_m v_{gs} R_D}{v_{gs} (1 + g_m R_S)} = -\frac{g_m R_D}{1 + g_m R_S}$$

---

## 2.4 High-Frequency Response & Miller's Theorem

### 2.4.1 Miller's Theorem
If an impedance $Z_F$ is connected between input and output nodes of an amplifier with voltage gain $A_v = \frac{V_o}{V_i}$, it can be split into two equivalent grounded impedances:

```
        +-------------------[ Z_F ]-------------------+
        |                                             |
   V_i  o----+-----------------+----------------------+----o V_o
             |                 |                      |
            [Z_1]           [Amp A_v]                [Z_2]
             |                 |                      |
            GND               GND                    GND

Equivalent Dual-Ground Representation:
   V_i  o----+-----------------+----------------------+----o V_o
             |                 |                      |
           [Z_Mi]           [Amp A_v]               [Z_Mo]
             |                 |                      |
            GND               GND                    GND
```

$$Z_{Mi} = \frac{Z_F}{1 - A_v}$$
$$Z_{Mo} = \frac{Z_F}{1 - \frac{1}{A_v}} \approx Z_F \quad (\text{for } |A_v| \gg 1)$$

For a feedback capacitance $C_F$ (e.g., $C_{\mu}$ or $C_{gd}$):
$$C_{Mi} = C_F (1 - A_v) = C_F (1 + |A_v|)$$
$$C_{Mo} = C_F \left( 1 - \frac{1}{A_v} \right) \approx C_F$$

---

### 2.4.2 Transition Frequency ($f_T$) & Beta Cutoff Frequency ($f_\beta$)
In high-frequency Hybrid-$\pi$ model:
$$f_\beta = \frac{1}{2\pi r_\pi (C_\pi + C_\mu)} = \frac{g_m}{2\pi \beta_0 (C_\pi + C_\mu)}$$

The **Gain-Bandwidth Product** or **Transition Frequency $f_T$** (where short-circuit current gain drops to unity, $|\beta(f)| = 1$):
$$f_T = \beta_0 f_\beta = \frac{g_m}{2\pi (C_\pi + C_\mu)}$$

---

## 2.5 Solved Numerical Examples (AC Analysis)

### Problem 2.1: CE BJT Small-Signal Gain & Impedance Derivations
**Given:** In a Common Emitter amplifier, $I_{CQ} = 2\text{ mA}$, $\beta = 120$, $R_C = 3.3\text{ k}\Omega$, $R_L = 10\text{ k}\Omega$, $R_1 = 47\text{ k}\Omega$, $R_2 = 10\text{ k}\Omega$, and Emitter resistor $R_E = 470\ \Omega$ is fully bypassed by capacitor $C_E$.
**Calculate:** (a) $r_e$, (b) Input Impedance $Z_{in}$, (c) Voltage Gain $A_v$, (d) Current Gain $A_i$.

#### Solution:
**(a) Emitter resistance $r_e$:**
$$r_e = \frac{26\text{ mV}}{I_{EQ}} \approx \frac{26\text{ mV}}{2\text{ mA}} = 13\ \Omega$$

**(b) Input Impedance $Z_{in}$:**
With $C_E$ bypassing $R_E$, the emitter AC ground impedance is $r_e$.
Base input impedance $Z_b = \beta r_e = 120 \times 13\ \Omega = 1560\ \Omega = 1.56\text{ k}\Omega$.
$$Z_{in} = R_1 \parallel R_2 \parallel Z_b = 47\text{ k} \parallel 10\text{ k} \parallel 1.56\text{ k}$$
$$R_1 \parallel R_2 = \frac{47 \times 10}{57} = 8.2456\text{ k}\Omega$$
$$Z_{in} = \frac{8.2456\text{ k} \times 1.56\text{ k}}{8.2456\text{ k} + 1.56\text{ k}} = \frac{12.863}{9.8056} = \mathbf{1.3118\text{ k}\Omega}$$

**(c) Voltage Gain $A_v$:**
Effective AC collector load $R_L' = R_C \parallel R_L = \frac{3.3\text{ k} \times 10\text{ k}}{13.3\text{ k}} = 2.4812\text{ k}\Omega = 2481.2\ \Omega$.
$$A_v = -\frac{R_C \parallel R_L}{r_e} = -\frac{2481.2\ \Omega}{13\ \Omega} = \mathbf{-190.86}$$

**(d) Current Gain $A_i$:**
$$A_i = A_v \cdot \frac{Z_{in}}{R_L} = -190.86 \times \frac{1311.8\ \Omega}{10000\ \Omega} = \mathbf{-25.04}$$

---

# Module 3: Large-Signal Power Amplifiers

## 3.1 Classification & Characteristics of Power Amplifiers

Power amplifiers handle large signals to convert DC power into high AC signal output power to drive low-impedance transducers (e.g., $4\ \Omega$ or $8\ \Omega$ loudspeakers).

| Class | Conduction Angle ($\theta$) | Q-Point Location | Theoretical Max Efficiency ($\eta_{max}$) | Primary Distortion Source |
| :--- | :--- | :--- | :--- | :--- |
| **Class A** | $360^\circ$ ($2\pi$) | Center of active load line | Direct: 25% <br> Transformer: 50% | Non-linear $I_C-V_{BE}$ curvature |
| **Class B** | $180^\circ$ ($\pi$) | On Cutoff boundary ($I_{CQ}=0$) | 78.54% ($\frac{\pi}{4}$) | Crossover Distortion |
| **Class AB**| $180^\circ < \theta < 360^\circ$ | Slightly above Cutoff | 50% to 78.5% | Residual non-linearity |
| **Class C** | $< 180^\circ$ | Below Cutoff boundary | > 80% (up to ~90%) | High harmonic content (Tuned LC tank required) |
| **Class D** | Switching (0 or $360^\circ$) | Fully ON (Sat) / Fully OFF (Cutoff) | > 90% - 95% | High-frequency PWM switching harmonics |

---

## 3.2 Class A Power Amplifier: Full Efficiency Derivations

```
Direct-Coupled Class A:                   Transformer-Coupled Class A:
       +V_CC                                     +V_CC
         |                                         |
        [R_C]                                    +---+ Primary
         |                                 T1    |)||(
         +-------||---o Load (R_L)               |)||( Secondary
         |   /                                   +---+----+
       b/   /                                    |   |    |
  v_in -|  / Q1                                +-+   |   [R_L]
         \e/                                   |/    |    |
          |                              v_in -| Q1  GND GND
         GND                                   |\
                                                 |
                                                GND
```

### 3.2.1 Series-Fed (Direct-Coupled) Class A Efficiency Derivation
Let output voltage and current be sinusoidal under maximum unclipped swing:
$$v_{ce}(t) = V_{CEQ} + V_m \sin(\omega t)$$
$$i_c(t) = I_{CQ} + I_m \sin(\omega t)$$

For maximum unclipped symmetrical output swing:
$$V_m = V_{CEQ} = \frac{V_{CC}}{2}$$
$$I_m = I_{CQ} = \frac{V_{CC}}{2 R_C}$$

1. **DC Power Supplied by Source ($P_{DC}$):**
   $$P_{DC} = V_{CC} I_{CQ}$$
2. **AC Power Delivered to Load ($P_{ac}$):**
   $$P_{ac} = V_{rms} I_{rms} = \frac{V_m}{\sqrt{2}} \frac{I_m}{\sqrt{2}} = \frac{V_m I_m}{2}$$
3. **Efficiency ($\eta$):**
   $$\eta = \frac{P_{ac}}{P_{DC}} = \frac{\frac{V_m I_m}{2}}{V_{CC} I_{CQ}}$$
   Substituting maximum values $V_m = \frac{V_{CC}}{2}$ and $I_m = I_{CQ}$:
   $$\eta_{max} = \frac{\frac{1}{2} \left( \frac{V_{CC}}{2} \right) I_{CQ}}{V_{CC} I_{CQ}} = \frac{1}{4} = \mathbf{25\%}$$

---

### 3.2.2 Transformer-Coupled Class A Efficiency Derivation
In transformer-coupled configuration, transformer primary DC resistance is negligible ($\approx 0\ \Omega$), so $V_{CEQ} \approx V_{CC}$.
AC load reflected to primary: $R_L' = \left( \frac{N_1}{N_2} \right)^2 R_L$.

Maximum signal swings:
$$V_{m(\text{max})} = V_{CC}$$
$$I_{m(\text{max})} = I_{CQ}$$

1. **DC Input Power ($P_{DC}$):**
   $$P_{DC} = V_{CC} I_{CQ}$$
2. **Maximum AC Output Power ($P_{ac(\text{max})}$):**
   $$P_{ac(\text{max})} = \frac{V_{m(\text{max})} I_{m(\text{max})}}{2} = \frac{V_{CC} I_{CQ}}{2}$$
3. **Maximum Efficiency ($\eta_{max}$):**
   $$\eta_{max} = \frac{P_{ac(\text{max})}}{P_{DC}} = \frac{\frac{V_{CC} I_{CQ}}{2}}{V_{CC} I_{CQ}} = \frac{1}{2} = \mathbf{50\%}$$

---

## 3.3 Class B Push-Pull Amplifier: Efficiency Derivation & Analysis

```
Complementary-Symmetry Class B Push-Pull:
               +V_CC
                 |
               c/
         +-----|   Q1 (NPN)
         |     |\e
  v_in --+       |-----+--------||---o Load (R_L)
         |     /e      |
         +-----|   Q2 (PNP)
               \c
                 |
               -V_CC
```

### Derivation of Maximum Efficiency ($\eta_{max} = 78.54\%$):

Let output AC voltage across load $R_L$ be $v_o(t) = V_m \sin(\omega t)$.

1. **AC Output Power ($P_{ac}$):**
   $$P_{ac} = \frac{V_{rms}^2}{R_L} = \frac{V_m^2}{2 R_L}$$

2. **DC Input Power ($P_{DC}$):**
   Each transistor conducts half-wave rectified current pulses of peak value $I_m = \frac{V_m}{R_L}$.
   Average DC current drawn from total DC supply $V_{CC}$ by each half:
   $$I_{DC} = \frac{1}{\pi} I_m = \frac{V_m}{\pi R_L}$$
   Total DC power supplied by $V_{CC}$ (for dual supply $\pm V_{CC}$):
   $$P_{DC} = V_{CC} \cdot I_{DC} = V_{CC} \left( \frac{2}{\pi} I_m \right) = \frac{2 V_{CC} V_m}{\pi R_L}$$

3. **Conversion Efficiency ($\eta$):**
   $$\eta = \frac{P_{ac}}{P_{DC}} = \frac{\frac{V_m^2}{2 R_L}}{\frac{2 V_{CC} V_m}{\pi R_L}} = \frac{\pi}{4} \left( \frac{V_m}{V_{CC}} \right)$$

   Maximum efficiency occurs at maximum unclipped output swing $V_m = V_{CC}$:
   $$\eta_{max} = \frac{\pi}{4} \approx \mathbf{0.7854 \implies 78.54\%}$$

4. **Transistor Power Dissipation ($P_{D}$):**
   $$P_D = P_{DC} - P_{ac} = \frac{2 V_{CC} V_m}{\pi R_L} - \frac{V_m^2}{2 R_L}$$
   Differentiating $P_D$ with respect to $V_m$ to find peak heating point:
   $$\frac{d P_D}{d V_m} = \frac{2 V_{CC}}{\pi R_L} - \frac{V_m}{R_L} = 0 \implies V_m = \frac{2}{\pi} V_{CC} \approx 0.636 V_{CC}$$

   Substituting back to find **Maximum Power Dissipation per Transistor ($P_{D\text{max, transistor}}$)**:
   $$P_{D\text{max, total}} = \frac{2 V_{CC}^2}{\pi^2 R_L}$$
   $$P_{D\text{max, per transistor}} = \frac{V_{CC}^2}{\pi^2 R_L} \approx 0.101 \frac{V_{CC}^2}{R_L}$$

---

## 3.4 Crossover Distortion & Class AB Biasing

In Class B amplifiers, transistors do not conduct until input signal $v_{in}$ exceeds base-emitter turn-on voltage $V_{BE(\text{on})} \approx 0.7\text{ V}$. Around signal zero crossings ($-0.7\text{ V} < v_{in} < +0.7\text{ V}$), both transistors are OFF, causing a dead-band distortion known as **Crossover Distortion**.

```
Input Sinusoid (v_in)               Distorted Class B Output Waveform
       ^                                    ^
      / \                                  / \
-----+---+-----                     ------/   \------ (Dead Zone at 0V)
    /     \                                    \ /
   v       v                                    v
```

### Class AB Solution:
By trickling a small DC bias current into bases using two series diodes ($D_1, D_2$) or a $V_{BE}$ multiplier, both transistors remain biased slightly above cutoff ($V_{BEQ} \approx 0.7\text{ V}$), eliminating crossover dead zones.

```
Class AB Diode-Biased Push-Pull Stage:
               +V_CC
                 |
               c/
         +-----|   Q1 (NPN)
         |     |\e
        (D1)     |-----+--------||---o Load (R_L)
         |       |     |
        (D2)     |     |
         |     /e      |
         +-----|   Q2 (PNP)
               \c
                 |
               -V_CC
```

---

## 3.5 Class C and Class D Amplifiers

* **Class C Amplifier:** Conduction angle $\theta < 180^\circ$ (typically $80^\circ - 120^\circ$). Uses a tuned LC resonant tank load tuned to fundamental frequency $f_o = \frac{1}{2\pi\sqrt{L C}}$ to filter out heavy harmonic distortion. Theoretical efficiency up to $90\%-100\%$.
* **Class D Amplifier:** Transistors act purely as high-frequency switches (PWM). Output toggles between 0 and $V_{CC}$. Power loss $P_D = V_{DS} I_D \approx 0$ (since $V_{DS} \approx 0$ during ON state, and $I_D=0$ during OFF state). Efficiency routinely exceeds $90-95\%$. Uses a low-pass $LC$ filter at output to reconstruct audio waveform.

---

## 3.6 Harmonic Distortion Derivation

When non-linear amplifier transfer characteristics distort a pure single-frequency input sinusoid $\cos(\omega t)$, output current includes higher harmonic frequencies:
$$i_C(t) = I_{CQ} + A_0 + A_1 \cos(\omega t) + A_2 \cos(2\omega t) + A_3 \cos(3\omega t) + \dots$$

### Total Harmonic Distortion (THD):
$$D_2 = \frac{|A_2|}{|A_1|}, \quad D_3 = \frac{|A_3|}{|A_1|}, \quad \dots \quad D_n = \frac{|A_n|}{|A_1|}$$
$$\text{THD} \triangleq \sqrt{D_2^2 + D_3^2 + D_4^2 + \dots} = \frac{\sqrt{A_2^2 + A_3^2 + A_4^2 + \dots}}{|A_1|}$$

### Total Power Delivered including Harmonics:
$$P_{total} = (A_1^2 + A_2^2 + A_3^2 + \dots) \frac{R_L}{2} = P_1 (1 + D_2^2 + D_3^2 + \dots) = P_1 (1 + \text{THD}^2)$$

---

## 3.7 Solved Numerical Examples (Power Amplifiers)

### Problem 3.1: Class B Push-Pull Power & Efficiency Calculation
**Given:** A Class B complementary-symmetry push-pull power amplifier operates from a dual DC supply $V_{CC} = \pm 24\text{ V}$ driving an $R_L = 8\ \Omega$ load.
**Calculate:** (a) Maximum AC output power $P_{ac(\text{max})}$, (b) Total DC input power $P_{DC}$, (c) Conversion efficiency $\eta$, (d) Maximum power dissipated per transistor $P_{D\text{max, transistor}}$.

#### Solution:
**(a) Maximum AC Power $P_{ac(\text{max})}$:**
Assuming maximum unclipped peak swing $V_m = V_{CC} = 24\text{ V}$:
$$P_{ac(\text{max})} = \frac{V_m^2}{2 R_L} = \frac{24^2}{2 \times 8} = \frac{576}{16} = \mathbf{36\text{ W}}$$

**(b) Total DC Input Power $P_{DC}$:**
$$I_m = \frac{V_m}{R_L} = \frac{24\text{ V}}{8\ \Omega} = 3\text{ A}$$
$$I_{DC} = \frac{2}{\pi} I_m = \frac{2 \times 3}{\pi} = 1.9098\text{ A}$$
$$P_{DC} = V_{CC} \cdot I_{DC} = 24\text{ V} \times 1.9098\text{ A} = \mathbf{45.836\text{ W}}$$

**(c) Conversion Efficiency $\eta$:**
$$\eta = \frac{P_{ac}}{P_{DC}} = \frac{36\text{ W}}{45.836\text{ W}} = 0.7854 \implies \mathbf{78.54\%}$$

**(d) Maximum Dissipation per Transistor $P_{D\text{max, transistor}}$:**
Peak transistor heating occurs when $V_m = \frac{2}{\pi} V_{CC} = \frac{2 \times 24}{\pi} = 15.279\text{ V}$.
$$P_{D\text{max, transistor}} = \frac{V_{CC}^2}{\pi^2 R_L} = \frac{24^2}{\pi^2 \times 8} = \frac{576}{78.9568} = \mathbf{7.295\text{ W}}$$

---

# Module 4: Operational Amplifiers (Op-Amps) & Active Filters

## 4.1 Ideal vs Practical Op-Amp Parameters

```
                       Op-Amp Equivalent Circuit
                       +-----------------------+
        Inverting  o---|--+                    |
          Input        |  |                    |
         v_-           | [R_in]    +--------+--|---o Output (v_o)
                       |  |        |        |  |
        Non-Invert o---|--+       (v) A_OL  [R_out]
          Input        |        A_OL*(v_+ - v_-)|
         v_+           +-----------------------+
```

| Parameter | Ideal Op-Amp | Practical Op-Amp (e.g. $\mu\text{A741}$) | Significance / Impact |
| :--- | :--- | :--- | :--- |
| **Open-Loop Gain ($A_{OL}$)** | $\infty$ | $10^5 - 10^6$ ($100-120\text{ dB}$) | Determines precision of closed-loop gain |
| **Input Impedance ($R_{in}$)** | $\infty$ | $2\text{ M}\Omega$ (BJT), $10^{12}\ \Omega$ (FET) | Eliminates loading on input signal source |
| **Output Impedance ($R_{out}$)**| $0\ \Omega$ | $75\ \Omega$ | Able to drive heavy loads without gain loss |
| **Bandwidth ($BW$)** | $\infty$ | $\approx 10\text{ Hz}$ (open loop), $1\text{ MHz}$ (unity GBW) | Upper frequency limit of amplification |
| **CMRR** | $\infty$ | $80 - 90\text{ dB}$ | Ability to reject common-mode noise: $20\log_{10}\left|\frac{A_d}{A_{cm}}\right|$ |
| **Slew Rate ($SR$)** | $\infty$ | $0.5\text{ V/}\mu\text{s}$ ($\mu\text{A741}$) | Maximum rate of change of output: $SR = \left. \frac{d v_o}{d t} \right|_{max}$ |
| **Input Offset Voltage ($V_{os}$)**| $0\text{ V}$ | $1 - 6\text{ mV}$ | Spurious output DC voltage when inputs are grounded |

---

## 4.2 Linear Op-Amp Circuit Derivations

### Virtual Short-Circuit Concept:
In negative feedback configurations with infinite open-loop gain $A_{OL} \rightarrow \infty$:
$$v_o = A_{OL}(v_+ - v_-) \implies v_+ - v_- = \frac{v_o}{A_{OL}} \xrightarrow[A_{OL} \to \infty]{} 0 \implies v_+ = v_-$$
*(Inputs are at virtually identical voltage, and input currents $i_+ = i_- = 0$.)*

---

### 4.2.1 Inverting Amplifier

```
               [R_f]
         +-------||-------+
         |                |
        [R_1]   |\        |
v_in ---+-------| \       |
                |  \------+---- o v_out
        GND ----|+ /
                | /
                |/
```

Applying KCL at Virtual Ground node $v_- = v_+ = 0$:
$$\frac{v_{in} - 0}{R_1} + \frac{v_o - 0}{R_f} = 0 \implies \mathbf{A_v = \frac{v_o}{v_{in}} = -\frac{R_f}{R_1}}$$
Input Impedance $Z_{in} = R_1$.

---

### 4.2.2 Non-Inverting Amplifier

```
                |\
v_in -----------|+ \
                |   \------+---- o v_out
        +-------|-  /      |
        |       | /        |
       [R_1]    |/       [R_f]
        |                  |
       GND ----------------+
```

Applying Virtual Short $v_- = v_+ = v_{in}$:
Voltage divider across output:
$$v_- = v_o \frac{R_1}{R_1 + R_f} = v_{in} \implies \mathbf{A_v = \frac{v_o}{v_{in}} = 1 + \frac{R_f}{R_1}}$$
Input Impedance $Z_{in} \rightarrow \infty$.

---

### 4.2.3 Difference Amplifier (Subtractor)

```
        v_1 ---[R_1]----+----|- \
                        |    |   \------+---- o v_out
                       [R_2] |+  /      |
                        |    |  /      [R_f]
                       GND   |/         |
        v_2 ---[R_3]--------------------+
```

Using Superposition:
$$v_o = v_1 \left( \frac{R_2}{R_1 + R_2} \right) \left( 1 + \frac{R_f}{R_3} \right) - v_2 \left( \frac{R_f}{R_3} \right)$$
If $R_1 = R_3$ and $R_2 = R_f$:
$$\mathbf{v_o = \frac{R_f}{R_1} (v_1 - v_2)}$$

---

### 4.2.4 Ideal vs Practical Integrator Circuit

```
Ideal Op-Amp Integrator:                 Practical (Lossy) Integrator:
                C                                        C
         +------||------+                         +------||------+
         |              |                         |   +--[R_f]-+ |
        [R]    |\       |                        [R]  |  |\    | |
v_in ----+-----|- \     |                v_in ----+---+--|- \  +-+
               |   \----+--- o v_o                    |  |   \---+--- o v_o
         GND --|+  /                                  GND|+  /
               |  /                                      |  /
```

#### Derivation for Ideal Integrator:
KCL at node $v_- = 0$:
$$\frac{v_{in}}{R} + C \frac{d v_o}{d t} = 0 \implies \mathbf{v_o(t) = -\frac{1}{R C} \int_0^t v_{in}(\tau) d\tau + v_o(0)}$$
Transfer function in frequency domain:
$$H(s) = -\frac{\frac{1}{s C}}{R} = -\frac{1}{s R C}$$
*At DC ($s=0$ or $f=0$), $|H(0)| \rightarrow \infty$. High DC gain saturates the op-amp output!*

#### Practical (Lossy) Integrator:
Adding shunt resistor $R_f$ parallel to $C$ limits DC gain to $-R_f / R$.
Cutoff frequency (corner frequency):
$$f_a = \frac{1}{2\pi R_f C}$$
For frequencies $f \gg f_a$, the circuit behaves as an ideal integrator.

---

### 4.2.5 Ideal vs Practical Differentiator Circuit

```
Practical Differentiator:
                R_f
         +------[ ]-----+
         |              |
        [C_1]  |\       |
v_in ---||-----+|- \    |
         |     |   \----+--- o v_o
        [R_1]  |+  /
         |     |  /
        GND
```

#### Derivation for Ideal Differentiator ($R_1 = 0$):
KCL at node $v_- = 0$:
$$C \frac{d v_{in}}{d t} + \frac{v_o}{R_f} = 0 \implies \mathbf{v_o(t) = -R_f C \frac{d v_{in}}{d t}}$$
Transfer Function: $H(s) = -s R_f C$.
*At high frequencies ($f \rightarrow \infty$), gain $|H(\omega)| \rightarrow \infty$, making ideal differentiators extremely susceptible to high-frequency noise and instability!*

#### Practical Differentiator:
Adding series resistor $R_1$ with input capacitor $C_1$ limits high-frequency gain to $-R_f / R_1$, ensuring noise rejection and stability above frequency $f_b = \frac{1}{2\pi R_1 C_1}$.

---

## 4.3 Active Filters: Butterworth Filter Analysis

### 4.3.1 First-Order Low-Pass Butterworth Filter (LPF)

```
        R
  +----[ ]----+---------|+ \
  |           |         |   \-------+---- o v_out
v_in         --- C      |-  /       |
              |         |  /       [R_f]
             GND        |/          |
                        |          [R_1]
                        +-----------|
                                   GND
```

#### Derivation:
Input filter voltage $V_+(s) = V_{in}(s) \frac{\frac{1}{s C}}{R + \frac{1}{s C}} = V_{in}(s) \frac{1}{1 + s R C}$.
Non-inverting amplifier gain $A_F = 1 + \frac{R_f}{R_1}$.
Total Transfer Function $H(s) = \frac{V_o(s)}{V_{in}(s)}$:
$$H(s) = A_F \cdot \frac{1}{1 + s R C} = \frac{A_F}{1 + j \left( \frac{f}{f_c} \right)} \quad \text{where Cutoff Frequency } f_c = \frac{1}{2\pi R C}$$

Magnitude response:
$$|H(f)| = \frac{A_F}{\sqrt{1 + \left( \frac{f}{f_c} \right)^2}}$$
Roll-off rate above cutoff frequency $f_c$: **$-20\text{ dB/decade}$** ($-6\text{ dB/octave}$).

---

### 4.3.2 Second-Order Low-Pass Sallen-Key Butterworth Filter

```
             R_1       R_2
  v_in -----[-]--+----[-]---+---|+ \
                 |          |   |   \-------+---- o v_out
                --- C_1    ---  |-  /       |
                 |          | C_2/  /      [R_f]
                 |         GND  |/          |
                 +--------------------------+
```

Transfer Function $H(s)$:
$$H(s) = \frac{A_F \omega_0^2}{s^2 + \frac{\omega_0}{Q} s + \omega_0^2}$$
where $\omega_0 = 2\pi f_c = \frac{1}{\sqrt{R_1 R_2 C_1 C_2}}$.

For a flat **Butterworth** response, damping ratio $\zeta = \frac{1}{\sqrt{2}} \approx 0.707$, requiring Quality Factor $Q = \frac{1}{2-\zeta} = \frac{1}{\sqrt{2}}$.
This fixes passband gain $A_F = 3 - \frac{1}{Q} = 3 - \sqrt{2} = \mathbf{1.586}$.
Roll-off rate above $f_c$: **$-40\text{ dB/decade}$**.

---

## 4.4 Non-Linear Op-Amp Circuits: Schmitt Trigger

A Schmitt Trigger utilizes **Positive Feedback** to establish hysteresis, eliminating output chatter caused by noise riding on input signals.

```
Inverting Schmitt Trigger:               Hysteresis Transfer Curve:
                                               v_o ^
           [R_2]                                   | +V_sat
        +---[ ]----+                               +---------+
        |          |                               |         |
       [R_1] |\    |                               |         |
GND ----+----|+ \  |                        -------+---------+------> v_in
             |   \-+--- o v_out                   LTP       UTP
v_in --------|-  /                                 |         |
             |  /                                  +---------+ -V_sat
             |/                                    |
```

### Threshold Derivation (Inverting Schmitt Trigger):
Positive terminal feedback voltage $v_+$:
$$v_+ = V_{out} \cdot \frac{R_1}{R_1 + R_2}$$

1. **Upper Threshold Point (UTP):** When $V_{out} = +V_{sat}$:
   $$\mathbf{UTP = +V_{sat} \frac{R_1}{R_1 + R_2}}$$
2. **Lower Threshold Point (LTP):** When $V_{out} = -V_{sat}$:
   $$\mathbf{LTP = -V_{sat} \frac{R_1}{R_1 + R_2}}$$
3. **Hysteresis Voltage ($V_H$):**
   $$\mathbf{V_H = UTP - LTP = 2 V_{sat} \left( \frac{R_1}{R_1 + R_2} \right)}$$

---

## 4.5 Instrumentation Amplifier (3 Op-Amp Topology)

```
        v_1 o----+---|+ \
                 |   |   \-----+---[R_1]----+
                [R_G]|-  /     |            |
                 |   |  /      |           | \
                 +---|/ (Op1)  |          |-  \-----+--- o v_out
                 |             +--[R_2]---|+   /
                [R_G]          |          |  / (Op3)
                 |   |\        |          |/
                 +---|- \      |
                 |   |   \-----+---[R_1]----+
        v_2 o----+---|+  /     |            |
                     |  /      +--[R_2]-----+
                     |/ (Op2)               |
                                           GND
```

### Complete Gain Derivation:
First Stage consists of Op-Amps 1 and 2 with gain-setting resistor $R_G$.
Since virtual short forces node voltages at inverting inputs to match $v_1$ and $v_2$, current through $R_G$ is:
$$i_{RG} = \frac{v_1 - v_2}{R_G}$$

Output voltages of Stage 1 ($v_{o1}$ and $v_{o2}$):
$$v_{o1} - v_{o2} = i_{RG} (R_F + R_G + R_F) = \frac{v_1 - v_2}{R_G} (2 R_F + R_G) = \left( 1 + \frac{2 R_F}{R_G} \right) (v_1 - v_2)$$

Second Stage (Op-Amp 3) is a standard difference amplifier with gain $\frac{R_2}{R_1}$:
$$\mathbf{v_{out} = \frac{R_2}{R_1} (v_{o1} - v_{o2}) = \left( \frac{R_2}{R_1} \right) \left( 1 + \frac{2 R_F}{R_G} \right) (v_1 - v_2)}$$

> **Key Advantages:** Ultra-high input impedance ($> 10^9\ \Omega$), exceptionally high CMRR ($> 100\text{ dB}$), and gain is adjustable via a single variable resistor $R_G$.

---

## 4.6 Feedback Topologies & Systematic Effects

| Topology | Sampling Factor | Mixing Signal | Input Impedance ($Z_{in,f}$) | Output Impedance ($Z_{out,f}$) | Gain Parameter |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Voltage-Series** | Output Voltage | Series Voltage | $Z_{in}(1 + A \beta) \rightarrow \text{Higher}$ | $\frac{Z_{out}}{1 + A \beta} \rightarrow \text{Lower}$ | $A_v = \frac{A}{1 + A \beta}$ |
| **Voltage-Shunt** | Output Voltage | Shunt Current | $\frac{Z_{in}}{1 + A \beta} \rightarrow \text{Lower}$ | $\frac{Z_{out}}{1 + A \beta} \rightarrow \text{Lower}$ | $R_m = \frac{R_m}{1 + R_m \beta}$ |
| **Current-Series** | Output Current | Series Voltage | $Z_{in}(1 + A \beta) \rightarrow \text{Higher}$ | $Z_{out}(1 + A \beta) \rightarrow \text{Higher}$ | $G_m = \frac{G_m}{1 + G_m \beta}$ |
| **Current-Shunt**  | Output Current | Shunt Current | $\frac{Z_{in}}{1 + A \beta} \rightarrow \text{Lower}$ | $Z_{out}(1 + A \beta) \rightarrow \text{Higher}$ | $A_i = \frac{A_i}{1 + A_i \beta}$ |

---

## 4.7 Solved Numerical Examples (Op-Amps)

### Problem 4.1: Instrumentation Amplifier Gain & Design Calculation
**Given:** An instrumentation amplifier is built using $R_1 = 10\text{ k}\Omega$, $R_2 = 50\text{ k}\Omega$, $R_F = 20\text{ k}\Omega$.
**Determine:** (a) Transducer differential voltage gain for $R_G = 1\text{ k}\Omega$, (b) Value of $R_G$ required to achieve an overall gain of $500$.

#### Solution:
**(a) Overall Voltage Gain ($A_V$):**
$$A_V = \left( \frac{R_2}{R_1} \right) \left( 1 + \frac{2 R_F}{R_G} \right) = \left( \frac{50\text{ k}}{10\text{ k}} \right) \left( 1 + \frac{2 \times 20\text{ k}}{1\text{ k}} \right) = 5 \times (1 + 40) = 5 \times 41 = \mathbf{205}$$

**(b) Calculate $R_G$ for $A_V = 500$:**
$$500 = 5 \times \left( 1 + \frac{40\text{ k}}{R_G} \right) \implies 100 = 1 + \frac{40\text{ k}}{R_G} \implies 99 = \frac{40\text{ k}}{R_G}$$
$$\mathbf{R_G = \frac{40000\ \Omega}{99} = 404.04\ \Omega}$$

---

# Module 5: Oscillators

## 5.1 Barkhausen Criterion for Sustained Oscillations

An oscillator is a feedback circuit that converts DC power into a repetitive AC waveform without external AC input signal.

```
             +-----------------------+
   x_in = 0  |  Amplifier Gain A(s)  |--------+---> x_out
             +-----------------------+        |
                         ^                    |
                         |  Feedback x_f      v
                         +--[ Beta \beta(s) ]-+
```

The closed-loop transfer function with positive feedback is:
$$A_f(s) = \frac{A(s)}{1 - A(s) \beta(s)}$$

### Barkhausen Criteria:
1. **Loop Gain Magnitude:** The absolute magnitude of the loop gain must be equal to or slightly greater than unity at the frequency of oscillation $\omega_0$:
   $$\mathbf{|A(j\omega_0) \beta(j\omega_0)| \ge 1}$$
2. **Loop Phase Shift:** The total phase shift around the feedback loop must be zero or an integer multiple of $360^\circ$:
   $$\mathbf{\angle A(j\omega_0) \beta(j\omega_0) = 0^\circ \text{ or } 2\pi k \quad (k=0, 1, 2, \dots)}$$

---

## 5.2 LC Oscillators: Hartley & Colpitts

### 5.2.1 Hartley Oscillator

```
                       +V_CC
                         |
                        [R_C]
                         |
            +------------+-------||---o Output
            |            |
           (L1)         --- C
            |            |
    Base ---+------------+
            |
           (L2)
            |
           GND
```

The tank circuit consists of two inductors ($L_1, L_2$ with mutual inductance $M$) and a single capacitor $C$.

#### Derivation of Oscillation Frequency ($f_o$):
Equivalent inductance $L_{eq} = L_1 + L_2 + 2M$.
Feedback fraction $\beta = \frac{X_{L1}}{X_{L2}} = \frac{L_1 + M}{L_2 + M}$.
Setting imaginary part of loop gain to zero:
$$X_{L1} + X_{L2} + X_C = 0 \implies \omega_0 (L_1 + L_2 + 2M) - \frac{1}{\omega_0 C} = 0$$
$$\mathbf{f_o = \frac{1}{2\pi \sqrt{L_{eq} C}} = \frac{1}{2\pi \sqrt{(L_1 + L_2 + 2M) C}}}$$

Required minimum amplifier gain:
$$\mathbf{A_v \ge \frac{L_1 + M}{L_2 + M}}$$

---

### 5.2.2 Colpitts Oscillator

```
                       +V_CC
                         |
                        [R_C]
                         |
            +------------+-------||---o Output
            |            |
           --- C_1      (L)
            |            |
    Base ---+------------+
            |
           --- C_2
            |
           GND
```

The tank circuit uses a single inductor $L$ and two capacitors $C_1, C_2$ in series.

#### Derivation of Oscillation Frequency ($f_o$):
Equivalent capacitance $C_{eq} = \frac{C_1 C_2}{C_1 + C_2}$.
Setting total reactive loop impedance to zero:
$$X_L + X_{C1} + X_{C2} = 0 \implies \omega_0 L - \frac{1}{\omega_0 C_1} - \frac{1}{\omega_0 C_2} = 0 \implies \omega_0 L = \frac{C_1 + C_2}{\omega_0 C_1 C_2}$$
$$\mathbf{f_o = \frac{1}{2\pi \sqrt{L C_{eq}}} = \frac{1}{2\pi \sqrt{L \frac{C_1 C_2}{C_1 + C_2}}}}$$

Maintenance condition for gain:
$$\mathbf{A_v \ge \frac{C_2}{C_1}}$$

---

## 5.3 RC Oscillators: Phase Shift & Wien Bridge

### 5.3.1 RC Phase Shift Oscillator (Op-Amp Based)

```
        R_f
   +---[ ]------------------------------+
   |                                    |
   |   C         C         C            |
   +--||---+----||---+----||---+|\      |
           |         |         || \     |
          [R]       [R]       [R]  \----+--- o v_out
           |         |         | + /
          GND       GND       GND
```

Each $RC$ high-pass section produces a phase shift of $60^\circ$, giving a total of $180^\circ$ phase shift across 3 ladder stages. The inverting op-amp provides the remaining $180^\circ$ phase shift.

#### Derivation of Frequency & Gain:
Feedback transfer function $\beta(s) = \frac{V_f(s)}{V_o(s)}$:
$$\beta(s) = \frac{(s R C)^3}{(s R C)^3 + 6 (s R C)^2 + 5 (s R C) + 1}$$

Substituting $s = j\omega$:
$$\beta(j\omega) = \frac{-j (\omega R C)^3}{1 - 6\omega^2 R^2 C^2 + j (5\omega R C - \omega^3 R^3 C^3)}$$

For Barkhausen phase condition ($\angle \beta = 180^\circ$), the imaginary component in the denominator must be zero:
$$5\omega R C - \omega^3 R^3 C^3 = 0 \implies \omega^2 R^2 C^2 = 6 \implies \mathbf{f_o = \frac{1}{2\pi R C \sqrt{6}}}$$

Substituting $\omega_0^2 R^2 C^2 = 6$ into real part:
$$\beta(j\omega_0) = \frac{-j 6\sqrt{6}}{1 - 6(6) + 0} = \frac{-j 6\sqrt{6}}{-35} = -\frac{1}{29}$$

Thus, to satisfy $|A \beta| \ge 1$:
$$\mathbf{|A_v| \ge 29 \implies \frac{R_f}{R} \ge 29}$$

---

### 5.3.2 Wien Bridge Oscillator

```
                       [R_f]
                 +------[ ]------+
                 |               |
                 +-------|- \    |
                 |       |   \---+--- o v_out
                 +-------|+  /
                 |       |  /
           +-----+       |/
           |     |
          [R_1] (C_1 in series with R_p)
           |     |
           +-----+---- (R_s || C_s branch to GND)
```

The Wien Bridge feedback network consists of a series $RC$ arm ($R, C$) and a parallel $RC$ arm ($R, C$).

#### Derivation:
$$\beta(s) = \frac{Z_p}{Z_s + Z_p} = \frac{\frac{R}{1 + s R C}}{\left( R + \frac{1}{s C} \right) + \frac{R}{1 + s R C}} = \frac{s R C}{s^2 R^2 C^2 + 3 s R C + 1}$$

Substituting $s = j\omega$:
$$\beta(j\omega) = \frac{j\omega R C}{(1 - \omega^2 R^2 C^2) + j 3\omega R C}$$

Setting real imaginary phase condition (denominator real part = 0):
$$1 - \omega_0^2 R^2 C^2 = 0 \implies \mathbf{f_o = \frac{1}{2\pi R C}}$$

At $\omega_0$:
$$\beta(j\omega_0) = \frac{j \omega_0 R C}{j 3 \omega_0 R C} = \frac{1}{3}$$

To satisfy $|A \beta| = 1$:
$$\mathbf{A_v = 1 + \frac{R_f}{R_1} \ge 3 \implies \frac{R_f}{R_1} \ge 2}$$

---

## 5.4 Crystal Oscillators

```
Piezoelectric Quartz Crystal:             Electrical Equivalent Circuit:
        +-------+                                   +---[R]---(L)---[C_s]---+
        | Quartz|                                   |                       |
  o-----| Plate |-----o                       o-----+-------||--------------+-----o
        +-------+                                           C_p
```

### Series & Parallel Resonant Frequencies:
* **Series Resonance ($f_s$):** Occurs when branch reactance $X_L = -X_{Cs}$:
  $$\mathbf{f_s = \frac{1}{2\pi \sqrt{L C_s}}}$$
* **Parallel (Antiresonance) Resonance ($f_p$):** Occurs when total equivalent capacitance $C_{eq} = \frac{C_s C_p}{C_s + C_p}$ resonates with $L$:
  $$\mathbf{f_p = \frac{1}{2\pi \sqrt{L \frac{C_s C_p}{C_s + C_p}}}}$$

Since $C_p \gg C_s$, $f_p$ is slightly higher than $f_s$ by $0.1\% - 0.5\%$. Crystals offer extremely high Quality Factor ($Q \approx 10,000 - 100,000$).

---

## 5.5 Solved Numerical Examples (Oscillators)

### Problem 5.1: Colpitts Oscillator Design
**Given:** A Colpitts oscillator is to be designed for an oscillation frequency $f_o = 100\text{ kHz}$ using an inductor $L = 100\ \mu\text{H}$.
**Determine:** (a) Equivalent tank capacitance $C_{eq}$, (b) Capacitances $C_1$ and $C_2$ if the required voltage gain $A_v = 10$.

#### Solution:
**(a) Equivalent Capacitance $C_{eq}$:**
$$f_o = \frac{1}{2\pi \sqrt{L C_{eq}}} \implies f_o^2 = \frac{1}{4\pi^2 L C_{eq}} \implies C_{eq} = \frac{1}{4\pi^2 f_o^2 L}$$
$$C_{eq} = \frac{1}{4\pi^2 (100 \times 10^3)^2 \times (100 \times 10^{-6})} = \frac{1}{39.4784 \times 10^6 \times 10^{-4}} = \mathbf{25.33\text{ nF}}$$

**(b) Values of $C_1$ and $C_2$:**
Gain condition: $\frac{C_2}{C_1} = A_v = 10 \implies C_2 = 10 C_1$.
$$C_{eq} = \frac{C_1 C_2}{C_1 + C_2} = \frac{C_1 (10 C_1)}{11 C_1} = \frac{10}{11} C_1$$
$$25.33\text{ nF} = \frac{10}{11} C_1 \implies \mathbf{C_1 = 27.86\text{ nF}}$$
$$\mathbf{C_2 = 10 \times 27.86\text{ nF} = 278.6\text{ nF}}$$

---

# Module 6: Pulse Circuits & 555 Timer Multivibrators

## 6.1 Linear Wave Shaping: RC Low-Pass & High-Pass Circuits

### 6.1.1 RC Low-Pass Filter (Integrator Response)
Step Input Response $v_{in}(t) = V$:
$$v_o(t) = V (1 - e^{-t / R C})$$

* **Rise Time ($t_r$):** Time taken for output to rise from $10\%$ to $90\%$ of final steady-state value:
  $$t_{10\%} = -RC \ln(0.9) = 0.105 RC, \quad t_{90\%} = -RC \ln(0.1) = 2.302 RC$$
  $$\mathbf{t_r = t_{90\%} - t_{10\%} = 2.197 R C \approx 2.2 R C}$$

---

### 6.1.2 RC High-Pass Filter (Differentiator & Tilt Derivation)
Square Wave Input ($V_1$ to $V_2$ with pulse width $T/2$):
Output exhibitsexponential decay with **Tilt / Sag ($P$)**:

```
Input Square Wave                      Output Waveform with Tilt (Sag)
       +-------+                              +---\
       |       |                              |    \ (Tilt)
-------+       +-------                -------+     +-------
```

$$\mathbf{\text{Percentage Tilt } \%P = \frac{V_1 - V_1'}{V_1} \times 100\% \approx \frac{T}{2 R C} \times 100\%}$$

---

## 6.2 Non-Linear Wave Shaping: Clippers & Clampers

```
Series Positive Clipper:                  Positive Clamper Circuit:
      Diode D                                   C
  +----->|------+-- o v_o                 +----||----+-----+-- o v_o
  |             |                         |          |     |
v_in           [R]                      v_in        (D)   [R]
  |             |                         |          |     |
 GND           GND                       GND        GND   GND
```

* **Clippers:** Remove portions of an input signal waveform above or below a baseline reference without distorting the remaining part.
* **Clampers:** Shift an entire AC waveform to a different DC level without changing the peak-to-peak amplitude shape ($V_{pp,out} = V_{pp,in}$).

---

## 6.3 IC 555 Timer Architecture

```
                       Internal Block Diagram of 555 Timer
                        +---------------------------------+
         V_CC (Pin 8) o-+---[5k]--+                       |
                        |         |                       |
                        |        --- Comparator 1 (COMP1) |
      Control (Pin 5) o-+---[5k]--|- \                    |
                        |         |   \---+               |
                        |        ---  /   |   +-------+   |
      Trigger (Pin 2) o-+---------|+ /    |---| S   Q |---|-o Output (Pin 3)
                        |                 |   | Flip  |   |
      Thresh  (Pin 6) o-+---------|- \    +---| R  _Q |---+
                        |         |   \-------|       |   |
                        |        ---  /       +-------+   |
                        |        |+ /             |       |
                        |   +----[5k]             v       |
                        |   |                    --- NPN Discharge (Pin 7)
               GND (Pin 1) -+---------------------|
                                                  v
```

---

## 6.4 555 Monostable Multivibrator (One-Shot)

```
        +V_CC
          |
         [R]
          |
  +-------+--- Pin 7 (Discharge) & Pin 6 (Threshold)
  |       |
 --- C   (555 Timer)
  |       |
 GND     Pin 2 (Trigger) <--- Negative Pulse Input (< 1/3 V_CC)
```

### Pulse Width Derivation ($T = 1.1 R C$):
When triggered, output goes HIGH, and capacitor charges through $R$ towards $V_{CC}$:
$$v_C(t) = V_{CC} (1 - e^{-t / R C})$$

The flip-flop resets when $v_C(t)$ reaches Threshold voltage $V_{Th} = \frac{2}{3} V_{CC}$:
$$\frac{2}{3} V_{CC} = V_{CC} (1 - e^{-T / R C}) \implies \frac{2}{3} = 1 - e^{-T / R C} \implies e^{-T / R C} = \frac{1}{3}$$
$$-\frac{T}{R C} = \ln\left(\frac{1}{3}\right) = -\ln(3) \approx -1.0986$$
$$\mathbf{T = R C \ln(3) \approx 1.0986 R C \approx 1.1 R C}$$

---

## 6.5 555 Astable Multivibrator (Free-Running Oscillator)

```
        +V_CC
          |
        [R_A]
          |
  +-------+--- Pin 7 (Discharge)
  |
[R_B]
  |
  +-------+--- Pin 6 (Threshold) & Pin 2 (Trigger)
  |
 --- C
  |
 GND
```

Capacitor charges between $\frac{1}{3} V_{CC}$ and $\frac{2}{3} V_{CC}$ through $(R_A + R_B)$, and discharges from $\frac{2}{3} V_{CC}$ to $\frac{1}{3} V_{CC}$ through $R_B$.

### Charging Time ($t_{\text{high}}$):
$$v_C(t) = \frac{1}{3} V_{CC} + \left( V_{CC} - \frac{1}{3} V_{CC} \right) (1 - e^{-t / (R_A + R_B) C})$$
At $t = t_{\text{high}}$, $v_C = \frac{2}{3} V_{CC}$:
$$\mathbf{t_{\text{high}} = (R_A + R_B) C \ln(2) \approx 0.693 (R_A + R_B) C}$$

### Discharging Time ($t_{\text{low}}$):
$$v_C(t) = \frac{2}{3} V_{CC} e^{-t / R_B C}$$
At $t = t_{\text{low}}$, $v_C = \frac{1}{3} V_{CC}$:
$$\mathbf{t_{\text{low}} = R_B C \ln(2) \approx 0.693 R_B C}$$

### Total Period ($T$) & Frequency ($f$):
$$\mathbf{T = t_{\text{high}} + t_{\text{low}} = 0.693 (R_A + 2 R_B) C}$$
$$\mathbf{f = \frac{1}{T} = \frac{1.44}{(R_A + 2 R_B) C}}$$

### Duty Cycle ($D$):
$$\mathbf{D = \frac{t_{\text{high}}}{T} \times 100\% = \frac{R_A + R_B}{R_A + 2 R_B} \times 100\%}$$
*(Since $R_A > 0$, duty cycle in standard circuit is always $> 50\%$. To achieve $D \le 50\%$, a bypass diode is connected across $R_B$.)*

---

## 6.6 Solved Numerical Examples (555 Timers)

### Problem 6.1: 555 Astable Multivibrator Design
**Given:** Design a 555 astable multivibrator to generate a $10\text{ kHz}$ square wave with a $60\%$ duty cycle using $C = 10\text{ nF}$.
**Calculate:** Required resistance values $R_A$ and $R_B$.

#### Solution:
Total period $T = \frac{1}{10\text{ kHz}} = 100\ \mu\text{s} = 10^{-4}\text{ s}$.
Duty cycle $D = 0.60 \implies t_{\text{high}} = 0.60 \times 100\ \mu\text{s} = 60\ \mu\text{s}$.
$$t_{\text{low}} = T - t_{\text{high}} = 40\ \mu\text{s}$$.

From discharging formula:
$$t_{\text{low}} = 0.693 R_B C \implies 40 \times 10^{-6} = 0.693 \times R_B \times (10 \times 10^{-9})$$
$$\mathbf{R_B = \frac{40 \times 10^{-6}}{6.93 \times 10^{-9}} = 5772\ \Omega = 5.772\text{ k}\Omega}$$

From charging formula:
$$t_{\text{high}} = 0.693 (R_A + R_B) C \implies 60 \times 10^{-6} = 0.693 \times (R_A + 5772) \times (10 \times 10^{-9})$$
$$R_A + 5772 = \frac{60 \times 10^{-6}}{6.93 \times 10^{-9}} = 8658\ \Omega$$
$$\mathbf{R_A = 8658 - 5772 = 2886\ \Omega = 2.886\text{ k}\Omega}$$

---
*End of EE1021 Student Lecture Notes.*
