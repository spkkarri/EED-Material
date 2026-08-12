# EE3011: Power Electronics — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3011  
**Course Title:** Power Electronics  
**Target Audience:** Undergraduate Electrical Engineering Students (B.Tech / B.E.)  
**Prerequisites:** Circuit Theory (EE2001), Electronic Circuits & Analog Devices (EE2004)

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Analyze and evaluate** power semiconductor device switching characteristics, gate drive requirements, snubber design, and power loss mechanisms (conduction and switching).
2. **Derive and interpret** closed-form mathematical equations for AC-DC phase-controlled converters under resistive (R), inductive (RL), and active electromotive force (RLE) loads.
3. **Formulate** performance metrics (THD, Power Factor, Overlap Angle $\gamma$) for single-phase and three-phase converters incorporating source inductance ($L_s$).
4. **Synthesize** Voltage Source Inverter (VSI) operational modes (180° and 120° conduction) and design Pulse Width Modulation (PWM) control strategies for harmonic attenuation.
5. **Design and size** non-isolated DC-DC converters (Buck, Boost, Buck-Boost, Cuk, SEPIC) operating in Continuous Conduction Mode (CCM) using inductor volt-second and capacitor charge balances.

---

# Unit 1: Power Semiconductor Switches & Accessories

## 1.1 Introduction to Power Switching Devices

Power semiconductor switches operate strictly as solid-state toggles (either fully ON in saturation/conduction mode or fully OFF in blocking mode) to minimize power dissipation.

```
                  +----------------------------------------------+
                  |           POWER SEMICONDUCTOR SWITCHES       |
                  +----------------------+-----------------------+
                                         |
            +----------------------------+----------------------------+
            |                                                         |
  [Line Commutated / Uncontrolled]                          [Fully Controlled]
  - Power Diode                                             - Power MOSFET
  - SCR (Silicon Controlled Rectifier)                      - IGBT (Insulated Gate Bipolar Transistor)
  - TRIAC (Bidirectional SCR)                               - GTO (Gate Turn-Off Thyristor)
```

---

### 1.1.1 Silicon Controlled Rectifier (SCR)

#### Device Structure & Operation
The SCR is a four-layer, three-junction ($p_1-n_1-p_2-n_2$) p-n-p-n semiconductor switching device with three terminals: **Anode (A)**, **Cathode (K)**, and **Gate (G)**.

```
       Anode (A)
         |
    +----+----+
    |   P1    |  <-- Junction J1 (Outer P-layer)
    +---------+
    |   N1    |  <-- Junction J2 (Wide, lightly doped drift region)
    +---------+
    |   P2    |  <-- Junction J3 (Gate connection)  <--- Gate (G)
    +---------+
    |   N2    |  <-- Heavy N+ emitter
    +----+----+
         |
      Cathode (K)
```

#### Two-Transistor Analogy
An SCR can be modeled as a coupled pair of PNP ($Q_1$) and NPN ($Q_2$) bipolar junction transistors:
- $Q_1$ collector drives $Q_2$ base: $I_{c1} = \alpha_1 I_A + I_{cbo1}$
- $Q_2$ collector drives $Q_1$ base: $I_{c2} = \alpha_2 I_K + I_{cbo2}$

Combining currents gives:
$$I_A = \frac{\alpha_2 I_G + I_{cbo1} + I_{cbo2}}{1 - (\alpha_1 + \alpha_2)}$$

When $\alpha_1 + \alpha_2 \rightarrow 1$, the denominator approaches zero, leading to regenerative latching (turn-on).

```
   Anode (A)
      |
    +---+
    |P1 |
    |N1 |--------+ (Q1 Collector -> Q2 Base)
    |P2 |--+     |
    +---+  |   +---+
      |    |---|P2 |
    Gate(G)    |N1 |
               |P1 |
               +---+
                 |
             Cathode (K)
```

#### V-I Characteristics
The SCR operates in three main regions:
1. **Forward Blocking Mode ($V_{AK} > 0, I_G = 0$):** Junctions $J_1, J_3$ are forward-biased, while $J_2$ is reverse-biased. Only a minuscule leakage current flows until the forward breakover voltage $V_{BO}$ is exceeded.
2. **Forward Conduction Mode ($V_{AK} > 0, I_G > 0$):** Junction $J_2$ breaks down due to gate current injection ($I_G$). $V_{AK}$ drops to a low conduction value ($V_T \approx 1.2 \text{ to } 2.0\text{ V}$).
3. **Reverse Blocking Mode ($V_{AK} < 0$):** Junctions $J_1, J_3$ are reverse-biased. Exceeding reverse breakdown voltage $V_{BR}$ causes permanent thermal destruction.

```
                   I_A (Anode Current)
                     ^
                     |          Forward Conduction
                     |          /
                     |   V_T   / 
                     |  |->|  / 
                     |     | / 
   -V_BR             |     |/  I_G3 > I_G2 > I_G1 > 0
   <-----------------+-----+-------------------------> V_AK
    Reverse Breakdown|    /|    Forward Breakover V_BO
                     |   / |--- I_G = 0
    Reverse Blocking |  /  |
                     | /   
                     v
```

- **Holding Current ($I_H$):** Minimum anode current required to maintain conduction after turning on. If $I_A < I_H$, the SCR reverts to the forward blocking state.
- **Latching Current ($I_L$):** Minimum anode current required to establish latching immediately after the gate pulse is removed. ($I_L \approx 2 \text{ to } 3 \times I_H$).

---

### 1.1.2 Power MOSFET

#### Device Structure & Operation
Power MOSFETs are majority-carrier, voltage-controlled devices with fast switching capability ($>100\text{ kHz}$). The **Vertical Diffused MOS (VDMOS)** structure features a planar drift region that supports high off-state breakdown voltages.

```
       Gate (G)              Source (S)
          |                      |
      +---+---+              +---+---+
      | Metal |              | Metal |
      +-------+              +-------+
      | SiO2  |              | N+    |
   +--+-------+--------------+-------+--+
   |        P-body region               |
   +------------------------------------+
   |        N- Drift Region             |  <-- Sustains high blocking voltage
   +------------------------------------+
   |        N+ Substrate                |
   +------------------------------------+
                  |
              Drain (D)
```

#### V-I Characteristics & Operating Regions
1. **Cut-off Region ($V_{GS} < V_{GS(th)}$):** Off-state, Drain current $I_D \approx 0$.
2. **Ohmic / Linear Region ($V_{DS} < V_{GS} - V_{GS(th)}$):** Device acts as a gate-voltage-controlled resistor $R_{DS(on)}$.
   $$I_D = \mu_n C_{ox} \frac{W}{L} \left[ (V_{GS} - V_{GS(th)})V_{DS} - \frac{V_{DS}^2}{2} \right]$$
3. **Saturation Region ($V_{DS} \ge V_{GS} - V_{GS(th)}$):** Drain current saturates:
   $$I_D = \frac{1}{2} \mu_n C_{ox} \frac{W}{L} (V_{GS} - V_{GS(th)})^2$$

---

### 1.1.3 Insulated Gate Bipolar Transistor (IGBT)

#### Device Structure & Hybrid Operation
The IGBT combines the MOS gate drive structure of a MOSFET with the high current density and low conduction loss of a BJT.

```
                  Gate (G)
                     |
                 +---+---+
                 | Metal |
                 +-------+
                 | SiO2  |
   +-------------+-------+-------------+
   |         P-well region             |
   +-----------------------------------+
   |         N- Drift Region           |  <-- Conductivity Modulated!
   +-----------------------------------+
   |         P+ Substrate (Collector)  |  <-- Injects holes into drift region
   +-----------------------------------+
                     |
               Emitter (E)
```

- **Equivalent Circuit:** An N-channel MOSFET driving a PNP BJT ($Q_{pnp}$).
- **Conductivity Modulation:** Hole injection from the $P^+$ substrate into the $N^-$ drift region significantly reduces the effective drift region resistance, lowering $V_{CE(sat)}$ compared to a MOSFET of equivalent voltage rating.

```
       Collector (C)
          |
         [ ]  (PNP BJT Q_pnp)
        /   \
       |     +----+
       |          |
       v        |  | (N-MOSFET)
   Emitter (E)  +--+
                  |
                Gate (G)
```

---

### 1.1.4 Gate Turn-Off Thyristor (GTO) & TRIAC

#### Gate Turn-Off Thyristor (GTO)
Unlike conventional SCRs, a GTO can be turned off by applying a large negative gate current pulse ($I_{G,off} = \frac{I_A}{\beta_{off}}$, where turn-off gain $\beta_{off} \approx 3 \text{ to } 5$).
- Highly interdigitated gate-cathode structure ensures rapid extraction of stored charges from the $P_2$ base region.

#### TRIAC (Triode for Alternating Current)
A bidirectional 5-layer SCR equivalent that can conduct current in both directions when triggered by a positive or negative gate pulse.
- **Modes of Operation:** $MT2^+ / G^+$, $MT2^+ / G^-$, $MT2^- / G^+$, $MT2^- / G^-$. (Modes $MT2^+ / G^+$ and $MT2^- / G^-$ are the most sensitive).

---

### 1.1.5 Comparison Matrix of Power Switches

| Parameter | SCR | Power MOSFET | IGBT | GTO |
| :--- | :--- | :--- | :--- | :--- |
| **Voltage Rating** | High ($>8\text{ kV}$) | Moderate ($<1\text{ kV}$) | High ($>6.5\text{ kV}$) | High ($>6\text{ kV}$) |
| **Current Rating** | Very High ($>5\text{ kA}$) | Moderate ($<200\text{ A}$) | High ($>3\text{ kA}$) | High ($>4\text{ kA}$) |
| **Switching Frequency** | Low ($<1\text{ kHz}$) | Very High ($>500\text{ kHz}$) | Medium ($20-50\text{ kHz}$) | Low ($<2\text{ kHz}$) |
| **Drive Type** | Current Pulse ($I_G$) | Voltage Signal ($V_{GS}$) | Voltage Signal ($V_{GE}$) | Current Pulse ($\pm I_G$) |
| **On-State Drop ($V_{on}$)** | Low ($1.2-2\text{ V}$) | High at high voltage ($R_{DS(on)}$) | Low ($1.5-2.5\text{ V}$) | Moderate ($2-3\text{ V}$) |

---

## 1.2 Thyristor (SCR) Commutation Techniques

Commutation is the process of turning off an conducting SCR by reducing its anode current below the holding current ($I_A < I_H$) and applying a reverse voltage across it for a time greater than the turn-off time ($t_q$).

### 1.2.1 Natural / Line Commutation
Occurs automatically in AC circuits when the supply voltage passes through zero and reverses polarity (e.g., phase-controlled rectifiers, AC voltage controllers).

---

### 1.2.2 Forced Commutation Classes (Class A to Class F)

#### Class A: Self-Commutation by Load (Resonant Commutation)
The LC resonant circuit is connected in series with load resistor $R_L$.
- Resonant frequency: $\omega_r = \sqrt{\frac{1}{LC} - \frac{R^2}{4L^2}}$
- As the load current sinusoidally rises and attempts to reverse through zero, the SCR turns OFF naturally due to resonant under-damping.

```
       +----+ SCR1  +----+ L
  +----|    |-------|    |----+---[ R_L ]----+
  |    +----+       +----+    |              |
  |                           +---( C )------+
  +----( V_DC )------------------------------+
```

#### Class B: Self-Commutation by Parallel LC Circuit
An LC resonant tank is connected in parallel across the SCR. When SCR1 is triggered, $C$ charges via $L$. The capacitor then discharges back through SCR1 in opposition to $I_A$, forcing $I_A < I_H$.

#### Class C: Complementary Commutation
Uses a main thyristor ($T_1$) and an auxiliary thyristor ($T_2$) connected via a coupling capacitor $C$.
- When $T_1$ is ON, $C$ charges to $+V_{DC}$ through load $R_1$.
- When $T_2$ is triggered, capacitor voltage $-V_{DC}$ is placed directly across $T_1$, reverse-biasing and turning off $T_1$.

```
       +-------[ R1 ]-------+-------[ R2 ]-------+
       |                    |                    |
  +----+                    |                    +----+
  |    |                    |                    |    |
(V_DC) +----[ T1 ]----+---( C )----+----[ T2 ]---+  (V_DC)
  |                   |            |                  |
  +-------------------+------------+------------------+
```

#### Class D: Impulse / Auxiliary Commutation
Uses an auxiliary thyristor $T_A$ to discharge a pre-charged capacitor across main thyristor $T_M$.
- Main current $I_L$ is transferred to the capacitor for a duration equal to $t_c = \frac{C \cdot V_{DC}}{I_L}$.

#### Class E: External Pulse Commutation
An external pulse generator or transformer injects a reverse voltage pulse across the conducting SCR to interrupt anode current flow.

#### Class F: AC Line Commutation
Commutation achieved by line voltage reversal (same principle as natural commutation).

---

## 1.3 Gate Drive Circuits & Isolation

### 1.3.1 MOSFET / IGBT Gate Driver Design

MOSFETs and IGBTs require high peak gate charging currents to rapidly charge the input gate-to-source capacitance $C_{iss} = C_{gs} + C_{gd}$.

```
                 V_CC (+15V)
                     |
                    [ ] R_pullup
                     |
   PWM Input ----[Optocoupler]----+----[Push-Pull Driver]----[ R_g ]---- Gate (G)
                     |            |     (Q1 NPN / Q2 PNP)
                    GND          GND
```

#### Gate Resistor Sizing
$$R_{g,min} = \frac{V_{CC} - V_{EE}}{I_{G,peak}}$$
$$P_{R_g} = C_{iss} \cdot (V_{CC} - V_{EE})^2 \cdot f_s$$

#### Optocoupler Isolation & Bootstrap Supply
High-side switches require galvanically isolated supplies or a **Bootstrap Circuit** consisting of a bootstrap diode $D_{boot}$ and capacitor $C_{boot}$:
$$C_{boot} \ge \frac{Q_{gate} + I_{leak} \cdot t_{on}}{\Delta V_{boot}}$$

---

## 1.4 Snubber Circuit Design

Snubber circuits protect power devices against destructive rates of voltage rise ($dv/dt$) and current rise ($di/dt$).

```
                      +----[ L_snubber ]----+
                      |                     |
                      +-------[ SCR ]-------+
                              |     |
                              +--[R_s]--[C_s]--+
```

### 1.4.1 $dv/dt$ Limiting RC Snubber Design
When the switch opens, voltage across the device rises. The RC snubber limits $dv/dt$:

1. Maximum allowable $dv/dt$:
   $$\left(\frac{dv}{dt}\right)_{max} = \frac{V_{DC}}{\tau} = \frac{V_{DC}}{R_s C_s}$$
2. Damping Factor ($\zeta \approx 0.7$ for optimal critical damping):
   $$\zeta = \frac{R_s}{2} \sqrt{\frac{C_s}{L_s}} \implies R_s = 2 \zeta \sqrt{\frac{L_s}{C_s}}$$
3. Capacitor Sizing:
   $$C_s = \frac{L_s}{R_s^2} (4 \zeta^2)$$
4. Snubber Resistor Power Loss:
   $$P_{R_s} = C_s V_{DC}^2 f_s$$

---

## 1.5 Device Conduction and Switching Loss Calculations

Total Power Dissipation:
$$P_{total} = P_{conduction} + P_{switching} + P_{leakage} + P_{gate}$$

### 1.5.1 Conduction Loss ($P_{cond}$)
Modeled using linear on-state resistance $r_T$ and threshold voltage $V_{T0}$:
$$v_T(t) = V_{T0} + r_T \cdot i_T(t)$$
$$P_{cond} = \frac{1}{T} \int_0^T v_T(t) i_T(t) dt = V_{T0} I_{T,avg} + r_T I_{T,rms}^2$$

### 1.5.2 Switching Loss ($P_{sw}$)
Assuming linear transitions during turn-on ($t_r$) and turn-off ($t_f$):

```
     v_DS, i_D
       ^
    V_DC|----\                        /----
        |     \                      /
        |      \                    /
        |       \                  /
        |        \________________/
       0+--------+-------+-------+--------+--> t
                |<-t_r->|       |<-t_f->|
```

$$E_{on} = \int_0^{t_r} v_{DS}(t) i_D(t) dt = \frac{1}{6} V_{DC} I_{peak} t_r$$
$$E_{off} = \int_0^{t_f} v_{DS}(t) i_D(t) dt = \frac{1}{6} V_{DC} I_{peak} t_f$$
$$P_{sw} = (E_{on} + E_{off}) \cdot f_s = \frac{1}{6} V_{DC} I_{peak} (t_r + t_f) f_s$$

### 1.5.3 Thermal Management & Heat Sink Design
Equivalent Thermal Resistance Circuit:

```
  Junction (T_j) ----[ Thermal Res. theta_jc ]---- Case (T_c) 
                 ----[ Thermal Res. theta_cs ]---- Sink (T_s) 
                 ----[ Thermal Res. theta_sa ]---- Ambient (T_a)
```

Thermal Equilibrium Equation:
$$T_j - T_a = P_{total} \cdot (\theta_{jc} + \theta_{cs} + \theta_{sa})$$
$$\theta_{sa,max} = \frac{T_{j,max} - T_a}{P_{total}} - (\theta_{jc} + \theta_{cs})$$

---

# Unit 2: Phase-Controlled Rectifiers (AC-DC Converters)

Phase-controlled rectifiers convert AC voltage to variable DC output voltage using thyristors by varying the firing angle $\alpha$.

## 2.1 Single-Phase Converters

### 2.1.1 1-Phase Half-Wave Rectifier

#### Resistive Load (R)
- Output voltage active during $\alpha \le \omega t \le \pi$.
$$V_{dc} = \frac{V_m}{2\pi} \int_\alpha^\pi \sin(\omega t) d(\omega t) = \frac{V_m}{2\pi} (1 + \cos\alpha)$$
$$V_{rms} = \sqrt{\frac{V_m^2}{4\pi} \int_\alpha^\pi \sin^2(\omega t) d(\omega t)} = \frac{V_m}{2} \sqrt{1 - \frac{\alpha}{\pi} + \frac{\sin(2\alpha)}{2\pi}}$$

#### Inductive Load (RL)
Due to inductor energy storage, current continues flowing past $\pi$ up to extinction angle $\beta$.

```
     v_in, v_o
       ^     Supply Voltage v_in = V_m sin(wt)
       |      /----\                  /----\
       |     /      \                /      \
       +----+--------+--------------+--------+----> wt
       |   a|        |\b
       |    |________| \____________|
                     <-Extinction Angle b
```

Differential equation during conduction ($\alpha \le \omega t \le \beta$):
$$L \frac{di_o}{dt} + R i_o = V_m \sin(\omega t)$$

Solution:
$$i_o(\omega t) = \frac{V_m}{Z} \left[ \sin(\omega t - \phi) - \sin(\alpha - \phi) e^{-\frac{R}{\omega L}(\omega t - \alpha)} \right]$$
where $Z = \sqrt{R^2 + (\omega L)^2}$ and $\phi = \tan^{-1}\left(\frac{\omega L}{R}\right)$.  
Extinction angle $\beta$ is solved setting $i_o(\beta) = 0$:
$$\sin(\beta - \phi) = \sin(\alpha - \phi) e^{-\frac{R}{\omega L}(\beta - \alpha)}$$

$$V_{dc} = \frac{V_m}{2\pi} (\cos\alpha - \cos\beta)$$

#### RL Load with Freewheeling Diode (FWD)
The FWD prevents negative voltage spikes by clamping output voltage to zero during $\pi \le \omega t \le \beta$.
$$V_{dc} = \frac{V_m}{2\pi} (1 + \cos\alpha)$$

---

### 2.1.2 1-Phase Full-Wave Fully-Controlled Bridge Converter

#### Circuit Topology
Consists of four thyristors ($T_1, T_2, T_3, T_4$). Diagonal pairs $(T_1, T_2)$ and $(T_3, T_4)$ are triggered alternately at $\alpha$ and $\pi + \alpha$.

```
           AC Supply
          o-----+-----[ T1 ]-----+----+--- (+)
                |                |    |
                |    +[ T3 ]+    |   [Load R-L-E]
                |    |      |    |    |
          o-----+----+--[ T2 ]---+----+--- (-)
                     |           |
                     +--[ T4 ]---+
```

#### Derivation for Continuous Conduction Mode (CCM)
Average Output Voltage:
$$V_{dc} = \frac{1}{\pi} \int_{\alpha}^{\pi+\alpha} V_m \sin(\omega t) d(\omega t) = \frac{V_m}{\pi} [-\cos(\omega t)]_{\alpha}^{\pi+\alpha} = \frac{2 V_m}{\pi} \cos\alpha$$

RMS Output Voltage:
$$V_{rms} = \sqrt{\frac{1}{\pi} \int_{\alpha}^{\pi+\alpha} (V_m \sin(\omega t))^2 d(\omega t)} = \frac{V_m}{\sqrt{2}}$$

#### Operating Modes:
- **Rectification Mode ($0 \le \alpha \le 90^\circ$):** $V_{dc} > 0$, power flows from AC source to DC load.
- **Inversion Mode ($90^\circ < \alpha < 180^\circ$):** $V_{dc} < 0$, power flows from DC load (active E counter-EMF) back to AC grid.

#### Discontinuous Conduction Mode (DCM)
Occurs at low inductive load currents where $i_o$ drops to zero at extinction angle $\beta < \pi + \alpha$:
$$V_{dc} = \frac{1}{\pi} \left[ \int_{\alpha}^{\beta} V_m \sin(\omega t) d(\omega t) + \int_{\beta}^{\pi+\alpha} E \, d(\omega t) \right] = \frac{V_m}{\pi} (\cos\alpha - \cos\beta) + \frac{E}{\pi} (\pi + \alpha - \beta)$$

---

### 2.1.3 1-Phase Half-Controlled Bridge Converter (Semi-Converter)

Uses 2 Thyristors ($T_1, T_2$) and 2 Diodes ($D_1, D_2$). Provides inherent freewheeling action.

$$V_{dc} = \frac{1}{\pi} \int_{\alpha}^{\pi} V_m \sin(\omega t) d(\omega t) = \frac{V_m}{\pi} (1 + \cos\alpha)$$

#### Key Advantage over Fully-Controlled Converter:
Higher input displacement factor and lower harmonic content because output voltage is non-negative ($v_o \ge 0$).

---

## 2.2 Three-Phase Converters

### 2.2.1 3-Phase Fully-Controlled 6-Pulse Bridge Converter

#### Circuit Configuration
Six thyristors ($T_1$ through $T_6$) triggered in sequence at $60^\circ$ intervals: $T_1 \rightarrow T_2 \rightarrow T_3 \rightarrow T_4 \rightarrow T_5 \rightarrow T_6$.

```
           Phase A o-------+---[ T1 ]---+---[ T3 ]---+---[ T5 ]---+---> (+)
                           |            |            |            |
           Phase B o-------+---[ T4 ]---+---[ T6 ]---+---[ T2 ]---+
                           |            |            |            |
           Phase C o-------+------------+------------+------------+---> (-)
```

#### Line-to-Line Supply Voltage Definitions
$$v_{ab}(\omega t) = \sqrt{3} V_m \sin\left(\omega t + \frac{\pi}{6}\right)$$

#### Mathematical Derivation of Average Voltage ($V_{dc}$)
Integrating over a $60^\circ$ ($\pi/3$) conduction segment:
$$V_{dc} = \frac{1}{\pi/3} \int_{\frac{\pi}{6}+\alpha}^{\frac{\pi}{2}+\alpha} \sqrt{3} V_m \sin\left(\omega t + \frac{\pi}{6}\right) d(\omega t)$$

Let $\theta = \omega t + \frac{\pi}{6}$:
$$V_{dc} = \frac{3\sqrt{3} V_m}{\pi} [-\cos\theta]_{\frac{\pi}{3}+\alpha}^{\frac{2\pi}{3}+\alpha} = \frac{3\sqrt{3} V_m}{\pi} \cos\alpha = \frac{3 V_{mL}}{\pi} \cos\alpha$$

where $V_m$ is peak phase voltage and $V_{mL} = \sqrt{3}V_m$ is peak line voltage.

---

## 2.3 Source Inductance ($L_s$) Effect & Overlap Angle ($\gamma$)

Due to AC source line inductance ($L_s$), current cannot instantly transfer from one conducting thyristor to the next. During commutation, both incoming and outgoing thyristors conduct simultaneously over an **overlap angle ($\gamma$)**.

```
    Commutation Overlap Phase: 3 thyristors conducting concurrently
    Line Voltage during overlap = Average of shorted phase voltages
```

### Derivation of Voltage Drop and Overlap Angle

During overlap between Phase A ($T_1$) and Phase B ($T_3$):
$$L_s \frac{di_A}{dt} - L_s \frac{di_B}{dt} = v_{an} - v_{bn} = v_{ab}$$

Since $i_A + i_B = I_d$ (constant load current), $\frac{di_A}{dt} = -\frac{di_B}{dt}$:
$$2 L_s \frac{di_B}{dt} = \sqrt{3} V_m \sin(\omega t)$$

Integrating from $\omega t = \frac{\pi}{6} + \alpha$ to $\frac{\pi}{6} + \alpha + \gamma$:
$$\int_0^{I_d} di_B = \frac{\sqrt{3} V_m}{2 \omega L_s} \int_{\frac{\pi}{6}+\alpha}^{\frac{\pi}{6}+\alpha+\gamma} \sin(\omega t) d(\omega t)$$

$$I_d = \frac{\sqrt{3} V_m}{2 \omega L_s} [\cos(\alpha) - \cos(\alpha + \gamma)]$$

#### Closed-Form Expression for Overlap Angle ($\gamma$):
$$\cos(\alpha + \gamma) = \cos\alpha - \frac{2 \omega L_s I_d}{\sqrt{3} V_m}$$

#### Output Voltage Reduction due to Source Inductance:
Average Voltage Reduction:
$$\Delta V_{dc} = \frac{3 \omega L_s I_d}{\pi}$$

Net Output Voltage with Overlap:
$$V_{dc} = \frac{3\sqrt{3} V_m}{\pi} \cos\alpha - \frac{3 \omega L_s I_d}{\pi} = \frac{3\sqrt{3} V_m}{2\pi} [\cos\alpha + \cos(\alpha + \gamma)]$$

---

# Unit 3: Inverters (DC-AC Converters)

Inverters convert fixed DC electric power into alternating AC power of controlled magnitude and frequency.

## 3.1 1-Phase Voltage Source Inverters (VSI)

### 3.1.1 Single-Phase Half-Bridge & Full-Bridge Topologies

```
     Half-Bridge VSI                       Full-Bridge VSI
    +-----o-----+                         +-----o-----+-----+
    |     |     |                         |     |     |     |
   (V/2) [S1]  (D1)                      [S1]  (D1)  [S3]  (D3)
    |     |     |                         |     |     |     |
    +-----+--[Load]-- GND                 +-----+--[Load]-+
    |     |     |                         |     |     |   |
   (V/2) [S2]  (D2)                      [S4]  (D4)  [S2] (D2)
    |     |     |                         |     |     |   |
    +-----o-----+                         +-----o-----+---+
```

#### Fourier Series Expansion of Square-Wave Output Voltage (Full-Bridge)
$$v_o(t) = \sum_{n=1,3,5...}^\infty \frac{4 V_{dc}}{n\pi} \sin(n \omega t)$$

- Fundamental RMS Voltage: $V_{o1} = \frac{4 V_{dc}}{\sqrt{2} \pi} \approx 0.9 V_{dc}$
- Total RMS Voltage: $V_{o,rms} = V_{dc}$
- Total Harmonic Distortion (THD):
  $$THD = \frac{\sqrt{V_{o,rms}^2 - V_{o1}^2}}{V_{o1}} = \frac{\sqrt{1 - (0.90/$1)^2}}{0.90} \approx 48.34\%$$

---

## 3.2 3-Phase Voltage Source Inverters

Power circuit consists of 6 switches ($S_1$ through $S_6$) with anti-parallel diodes.

### 3.2.1 180-Degree Conduction Mode

Each switch conducts for $180^\circ$ ($\pi$ radians). At any instant, three switches are ON simultaneously (e.g., $S_1 S_2 S_3 \rightarrow S_2 S_3 S_4 \rightarrow S_3 S_4 S_5 \dots$).

#### Step-by-Step Phase Voltage Derivation ($V_{AN}, V_{BN}, V_{CN}$)
During Interval 1 ($0 \le \omega t \le 60^\circ$): $S_1, S_5, S_6$ are ON.
Phase A & C connected to $+V_{dc}$, Phase B connected to $0$ (GND).
Using star-connected load mesh analysis with neutral $N$:

```
               +----[ R_A ]----o N
   +V_dc ------+
               +----[ R_C ]----o N
   0V ---------+----[ R_B ]----o N
```

Equivalent parallel resistance between $A, C$ and neutral $N$: $R_{AC} = R/2$.  
Total circuit resistance: $R_{eq} = R + R/2 = 3/2 R$.  
Line Current: $I_{in} = \frac{V_{dc}}{3/2 R} = \frac{2 V_{dc}}{3 R}$.

Phase Voltages:
$$V_{BN} = - I_{in} \cdot R = -\frac{2}{3} V_{dc}$$
$$V_{AN} = V_{CN} = +\frac{1}{2} I_{in} R = +\frac{1}{3} V_{dc}$$

#### 6-Step Waveform Summary Table (Phase and Line Voltages)

| Interval | Active Switches | $V_{AN}$ | $V_{BN}$ | $V_{CN}$ | $V_{AB}$ | $V_{BC}$ | $V_{CA}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **I** ($0-60^\circ$) | $S_1, S_5, S_6$ | $+V_{dc}/3$ | $-2V_{dc}/3$ | $+V_{dc}/3$ | $+V_{dc}$ | $-V_{dc}$ | $0$ |
| **II** ($60-120^\circ$) | $S_1, S_2, S_6$ | $+2V_{dc}/3$ | $-V_{dc}/3$ | $-V_{dc}/3$ | $+V_{dc}$ | $0$ | $-V_{dc}$ |
| **III** ($120-180^\circ$) | $S_1, S_2, S_3$ | $+V_{dc}/3$ | $+V_{dc}/3$ | $-2V_{dc}/3$ | $0$ | $+V_{dc}$ | $-V_{dc}$ |
| **IV** ($180-240^\circ$) | $S_2, S_3, S_4$ | $-V_{dc}/3$ | $+2V_{dc}/3$ | $-V_{dc}/3$ | $-V_{dc}$ | $+V_{dc}$ | $0$ |
| **V** ($240-300^\circ$) | $S_3, S_4, S_5$ | $-2V_{dc}/3$ | $+V_{dc}/3$ | $+V_{dc}/3$ | $-V_{dc}$ | $0$ | $+V_{dc}$ |
| **VI** ($300-360^\circ$) | $S_4, S_5, S_6$ | $-V_{dc}/3$ | $-V_{dc}/3$ | $+2V_{dc}/3$ | $0$ | $-V_{dc}$ | $+V_{dc}$ |

#### RMS Values:
- RMS Phase Voltage:
  $$V_{ph,rms} = \sqrt{\frac{1}{\pi} \left[ \int_0^{\pi/3} \left(\frac{V_{dc}}{3}\right)^2 d\theta + \int_{\pi/3}^{2\pi/3} \left(\frac{2V_{dc}}{3}\right)^2 d\theta + \int_{2\pi/3}^{\pi} \left(\frac{V_{dc}}{3}\right)^2 d\theta \right]} = \frac{\sqrt{2}}{3} V_{dc} \approx 0.4714 V_{dc}$$
- RMS Line Voltage:
  $$V_{L,rms} = \sqrt{\frac{1}{\pi} \left[ \int_0^{2\pi/3} V_{dc}^2 d\theta \right]} = \sqrt{\frac{2}{3}} V_{dc} \approx 0.8165 V_{dc}$$

---

### 3.2.2 120-Degree Conduction Mode

Each switch conducts for $120^\circ$ ($\frac{2\pi}{3}$ radians). At any instant, exactly two switches are ON (one top-leg switch and one bottom-leg switch). The third phase remains floating.

#### RMS Values:
- RMS Phase Voltage:
  $$V_{ph,rms} = \sqrt{\frac{1}{\pi} \int_0^{2\pi/3} \left(\frac{V_{dc}}{2}\right)^2 d\theta} = \frac{V_{dc}}{\sqrt{6}} \approx 0.4082 V_{dc}$$
- RMS Line Voltage:
  $$V_{L,rms} = \frac{V_{dc}}{\sqrt{2}} \approx 0.7071 V_{dc}$$

---

## 3.3 Pulse Width Modulation (PWM) Techniques

PWM techniques control inverter output voltage magnitude and shift harmonic spectrum to higher frequencies, easing passive filter design.

### 3.3.1 Sinusoidal PWM (SPWM)
A high-frequency triangular carrier wave $v_{cr}$ ($f_c$) is compared with a low-frequency sinusoidal reference control wave $v_{m}$ ($f_m$).

```
       v_control, v_tri
         ^      /\          /\          /\
         |     /  \  v_tri /  \        /  \
         |----+----+------+----+------+----+---> t (v_control)
         |   /      \    /      \    /      \
         v  /        \  /        \  /        \
```

Key Modulation Indices:
1. **Amplitude Modulation Index ($m_a$):**
   $$m_a = \frac{V_{m,peak}}{V_{cr,peak}}$$
   - Linear Modulation Region: $0 \le m_a \le 1.0$. Fundamental output voltage $V_{o1} = m_a \cdot V_{dc}$.
   - Overmodulation Region: $m_a > 1.0$. Introduces lower-order sub-harmonics; saturates to square wave as $m_a \rightarrow \infty$.

2. **Frequency Modulation Ratio ($m_f$):**
   $$m_f = \frac{f_c}{f_m}$$
   - Harmonics occur at carrier sidebands: $f_h = (j \cdot m_f \pm k) f_m$.

---

### 3.3.2 Unipolar vs. Bipolar SPWM

| Feature | Bipolar SPWM | Unipolar SPWM |
| :--- | :--- | :--- |
| **Leg Switching** | Both legs switch simultaneously | Legs switched independently |
| **Output Voltage Levels** | 2-level ($+V_{dc}, -V_{dc}$) | 3-level ($+V_{dc}, 0, -V_{dc}$) |
| **Dominant Harmonics** | Occur at $m_f$ carrier frequency | Shifted to $2 m_f$ (double carrier frequency) |
| **Filtering Requirement** | Higher $L-C$ filter size required | Significantly smaller $L-C$ filter size |

---

### 3.3.3 Selective Harmonic Elimination (SHE)

Uses pre-calculated switching angles ($\alpha_1, \alpha_2, \dots, \alpha_N$) per quarter cycle to eliminate specific lower-order harmonics (e.g., 5th, 7th, 11th) while controlling the fundamental voltage.

Fourier series for quarter-wave symmetric waveform:
$$V_n = \frac{4 V_{dc}}{n\pi} \left[ 1 + 2 \sum_{k=1}^N (-1)^k \cos(n \alpha_k) \right]$$

To eliminate 5th and 7th harmonics while setting fundamental to $V_1$:
$$\begin{cases}
1 - 2\cos(\alpha_1) + 2\cos(\alpha_2) - 2\cos(\alpha_3) = \frac{\pi V_1}{4 V_{dc}} \\
1 - 2\cos(5\alpha_1) + 2\cos(5\alpha_2) - 2\cos(5\alpha_3) = 0 \\
1 - 2\cos(7\alpha_1) + 2\cos(7\alpha_2) - 2\cos(7\alpha_3) = 0
\end{cases}$$

Non-linear transcendental equations are solved off-line using Newton-Raphson numerical algorithm.

---

# Unit 4: Non-Isolated DC-DC Converters (Choppers)

Switched-mode DC-DC converters step up or step down DC voltage levels efficiently using high-frequency semiconductor switches and energy storage elements ($L, C$).

## 4.1 Fundamental Conservation Principles

1. **Inductor Volt-Second Balance (CCM Steady-State):**
   The time integral of inductor voltage over one complete switching period $T_s$ must equal zero:
   $$\int_0^{T_s} v_L(t) dt = 0 \implies \langle v_L \rangle = V_{L,ON} \cdot D T_s + V_{L,OFF} \cdot (1-D) T_s = 0$$

2. **Capacitor Charge-Second (Ampere-Second) Balance:**
   $$\int_0^{T_s} i_C(t) dt = 0 \implies \langle i_C \rangle = 0$$

---

## 4.2 Buck Converter (Step-Down)

### Circuit Schematic & Switching States

```
                 S1
        +-------/ -------+--------[ L ]--------+------+
        |                |                     |      |
      (V_in)           (D1)                   (C)   [ R ]
        |                |                     |      |
        +----------------+---------------------+------+
```

- **State 1 ($0 \le t \le D T_s$):** Switch $S_1$ ON, Diode $D_1$ OFF.  
  $v_L = V_{in} - V_o$.
- **State 2 ($D T_s < t \le T_s$):** Switch $S_1$ OFF, Diode $D_1$ ON.  
  $v_L = -V_o$.

### CCM Derivations
Applying Volt-Second Balance:
$$(V_{in} - V_o) D T_s + (-V_o) (1-D) T_s = 0$$
$$V_{in} D - V_o D - V_o + V_o D = 0 \implies V_o = D V_{in}$$

#### Ripple Current ($\Delta I_L$) Derivation:
During ON state:
$$\Delta I_L = \frac{v_L}{L} \cdot \Delta t = \frac{(V_{in} - V_o)}{L} D T_s = \frac{(1-D) V_{in}}{f_s L} D$$

#### Capacitor Peak-to-Peak Voltage Ripple ($\Delta V_o$):
The total charge stored in capacitor during the positive inductor current ripple half-cycle:
$$\Delta Q = \frac{1}{2} \left( \frac{T_s}{2} \right) \left( \frac{\Delta I_L}{2} \right) = \frac{\Delta I_L T_s}{8}$$
$$\Delta V_o = \frac{\Delta Q}{C} = \frac{\Delta I_L}{8 f_s C} = \frac{(1-D) V_{in}}{8 L C f_s^2}$$

#### Critical Inductance ($L_{crit}$) for Boundary Conduction Mode (BCM):
$$I_L = I_o = \frac{V_o}{R}$$
$$I_{L,min} = I_o - \frac{\Delta I_L}{2} = 0 \implies \frac{V_o}{R} = \frac{(1-D)V_o T_s}{2 L_{crit}}$$
$$L_{crit} = \frac{(1-D) R}{2 f_s}$$

---

## 4.3 Boost Converter (Step-Up)

### Circuit Schematic & Switching States

```
                [ L ]            D1
        +-------UUUU-------+----->|------------+------+
        |                  |                   |      |
      (V_in)              [S1]                (C)   [ R ]
        |                  |                   |      |
        +------------------+-------------------+------+
```

- **State 1 ($0 \le t \le D T_s$):** Switch $S_1$ ON, Diode $D_1$ OFF.  
  $v_L = V_{in}$.
- **State 2 ($D T_s < t \le T_s$):** Switch $S_1$ OFF, Diode $D_1$ ON.  
  $v_L = V_{in} - V_o$.

### CCM Derivations
Applying Volt-Second Balance:
$$V_{in} D T_s + (V_{in} - V_o)(1-D) T_s = 0$$
$$V_{in} D + V_{in} - V_{in} D - V_o(1-D) = 0 \implies V_o = \frac{V_{in}}{1-D}$$

#### Inductor Ripple Current ($\Delta I_L$):
$$\Delta I_L = \frac{V_{in} D T_s}{L} = \frac{V_{in} D}{f_s L}$$

#### Capacitor Voltage Ripple ($\Delta V_o$):
During ON time, output capacitor supplies full load current $I_o$:
$$\Delta V_o = \frac{I_o D T_s}{C} = \frac{I_o D}{f_s C} = \frac{V_o D}{R f_s C}$$

#### Critical Inductance ($L_{crit}$):
$$L_{crit} = \frac{D(1-D)^2 R}{2 f_s}$$

---

## 4.4 Buck-Boost Converter (Inverting Step-Down/Step-Up)

### Circuit Schematic & Switching States

```
                 S1
        +-------/ -------+--------->|----------+------+
        |                |         D1 (reversed)|     |
      (V_in)            [ L ]                  (C)  [ R ]
        |                |                      |     |
        +----------------+----------------------+------+
```

- **State 1 ($0 \le t \le D T_s$):** $S_1$ ON, $D_1$ OFF. $v_L = V_{in}$.
- **State 2 ($D T_s < t \le T_s$):** $S_1$ OFF, $D_1$ ON. $v_L = -V_o$.

### CCM Derivations
Volt-Second Balance:
$$V_{in} D T_s + (-V_o)(1-D) T_s = 0 \implies V_o = -\frac{D}{1-D} V_{in}$$

#### Ripple Equations:
$$\Delta I_L = \frac{V_{in} D}{f_s L}$$
$$\Delta V_o = \frac{I_o D}{f_s C} = \frac{V_o D}{R f_s C}$$

---

## 4.5 Cuk Converter

The Cuk converter utilizes energy transfer through a coupling capacitor $C_1$, providing continuous current at both input and output terminals.

```
                [ L1 ]         C1         [ L2 ]
        +-------UUUU-------+---|(---+-----UUUU----+------+
        |                  |        |             |      |
      (V_in)              [S1]     (D1)          (C2)  [ R ]
        |                  |        |             |      |
        +------------------+--------+-------------+------+
```

### Derivations
Average coupling capacitor voltage: $V_{C1} = V_{in} + V_o$.  
Volt-Second Balance on $L_1$:
$$V_{in} D T_s + (V_{in} - V_{C1})(1-D) T_s = 0 \implies V_{C1} = \frac{V_{in}}{1-D}$$

Since $V_{C1} = V_{in} + V_o$:
$$V_o = \frac{V_{in}}{1-D} - V_{in} = -\frac{D}{1-D} V_{in}$$

#### Coupling Capacitor Voltage Ripple ($\Delta V_{C1}$):
$$\Delta V_{C1} = \frac{I_o D}{f_s C_1}$$

---

## 4.6 SEPIC Converter (Single-Ended Primary Inductance Converter)

Provides positive output voltage ($V_o > 0$) with step-up/step-down capability.

```
                [ L1 ]         C1          D1
        +-------UUUU-------+---|(---+----->|------+------+
        |                  |        |             |      |
      (V_in)              [S1]     [ L2 ]        (C2)  [ R ]
        |                  |        |             |      |
        +------------------+--------+-------------+------+
```

### Operation & Voltage Gain Derivation
- **State 1 ($S_1$ ON):** $L_1$ stores energy from $V_{in}$; $C_1$ discharges into $L_2$.
- **State 2 ($S_1$ OFF):** $L_1$ and $L_2$ transfer energy to output capacitor $C_2$ and load $R$.

Volt-Second Balance on $L_1$:
$$V_{in} D T_s + (V_{in} - V_{C1} - V_o)(1-D) T_s = 0$$
Since average voltage across $C_1$ is $V_{C1} = V_{in}$:
$$V_{in} D + (-V_o)(1-D) = 0 \implies V_o = \frac{D}{1-D} V_{in}$$

---

# Unit 5: Solved Engineering Numerical Problems

## Problem 1: Thermal Resistance & Heatsink Design
**Problem Statement:** A power IGBT conducts a peak current of $I_D = 100\text{ A}$ with a duty cycle $D = 0.5$ at $f_s = 20\text{ kHz}$. The IGBT characteristics are: threshold voltage $V_{CE0} = 1.2\text{ V}$, $r_{CE} = 15\text{ m}\Omega$, turn-on time $t_r = 100\text{ ns}$, turn-off time $t_f = 200\text{ ns}$. Thermal resistances: $\theta_{jc} = 0.4^\circ\text{C/W}$, $\theta_{cs} = 0.1^\circ\text{C/W}$. Maximum allowable junction temperature $T_{j,max} = 150^\circ\text{C}$ at ambient $T_a = 40^\circ\text{C}$.  
Calculate:
1. Conduction power loss ($P_{cond}$)
2. Switching power loss ($P_{sw}$)
3. Maximum thermal resistance of heatsink ($\theta_{sa,max}$)

### Solution:

#### Step 1: Calculate RMS and Average Current
For rectangular pulse current of $100\text{ A}$ with $D = 0.5$:
$$I_{avg} = D \cdot I_{peak} = 0.5 \times 100\text{ A} = 50\text{ A}$$
$$I_{rms} = \sqrt{D} \cdot I_{peak} = \sqrt{0.5} \times 100\text{ A} = 70.71\text{ A}$$

#### Step 2: Calculate Conduction Loss
$$P_{cond} = V_{CE0} I_{avg} + r_{CE} I_{rms}^2 = (1.2 \times 50) + (0.015 \times 70.71^2) = 60 + 75 = 135\text{ W}$$

#### Step 3: Calculate Switching Loss
Assuming DC link voltage $V_{DC} = 400\text{ V}$:
$$P_{sw} = \frac{1}{6} V_{DC} I_{peak} (t_r + t_f) f_s = \frac{1}{6} (400) (100) (100 \times 10^{-9} + 200 \times 10^{-9}) (20000)$$
$$P_{sw} = \frac{40000}{6} \times (300 \times 10^{-9}) \times 20000 = 6666.67 \times 0.006 = 40\text{ W}$$

#### Step 4: Total Power Dissipation
$$P_{total} = P_{cond} + P_{sw} = 135 + 40 = 175\text{ W}$$

#### Step 5: Heatsink Thermal Resistance
$$T_j - T_a = P_{total} (\theta_{jc} + \theta_{cs} + \theta_{sa})$$
$$150 - 40 = 175 \times (0.4 + 0.1 + \theta_{sa})$$
$$110 = 175 \times (0.5 + \theta_{sa}) \implies 0.5 + \theta_{sa} = \frac{110}{175} = 0.6286^\circ\text{C/W}$$
$$\theta_{sa,max} = 0.6286 - 0.5 = 0.1286^\circ\text{C/W}$$

---

## Problem 2: 3-Phase Converter with Source Inductance
**Problem Statement:** A 3-phase fully-controlled bridge converter is fed from a $415\text{ V (line-to-line, RMS)}, 50\text{ Hz}$ supply. Source inductance per phase is $L_s = 1.5\text{ mH}$. The load draws a constant ripple-free current of $I_d = 60\text{ A}$. The firing angle is set to $\alpha = 30^\circ$.  
Calculate:
1. Average output voltage ($V_{dc}$)
2. Overlap angle ($\gamma$)
3. Reduction in DC output voltage caused by overlap.

### Solution:

#### Step 1: Calculate Peak Line Voltage
$$V_{mL} = \sqrt{2} \times 415\text{ V} = 586.89\text{ V}$$
$$V_m = \frac{V_{mL}}{\sqrt{3}} = \frac{586.89}{\sqrt{3}} = 338.85\text{ V}$$

#### Step 2: Output Voltage Reduction ($\Delta V_{dc}$)
$$\omega = 2\pi \times 50 = 314.16\text{ rad/s}$$
$$\Delta V_{dc} = \frac{3 \omega L_s I_d}{\pi} = \frac{3 \times 314.16 \times 1.5 \times 10^{-3} \times 60}{\pi} = \frac{84.823}{\pi} = 27.0\text{ V}$$

#### Step 3: Ideal Average Output Voltage ($V_{dc0}$)
$$V_{dc0} = \frac{3\sqrt{3} V_m}{\pi} \cos\alpha = \frac{3 \times 586.89}{\pi} \cos(30^\circ) = 560.44 \times 0.8660 = 485.35\text{ V}$$

#### Step 4: Net Output Voltage ($V_{dc}$)
$$V_{dc} = V_{dc0} - \Delta V_{dc} = 485.35 - 27.0 = 458.35\text{ V}$$

#### Step 5: Calculate Overlap Angle ($\gamma$)
$$\cos(\alpha + \gamma) = \cos\alpha - \frac{2 \omega L_s I_d}{\sqrt{3} V_m}$$
$$\frac{2 \omega L_s I_d}{\sqrt{3} V_m} = \frac{2 \times 314.16 \times 1.5 \times 10^{-3} \times 60}{586.89} = \frac{56.55}{586.89} = 0.09635$$
$$\cos(30^\circ + \gamma) = 0.86603 - 0.09635 = 0.76968$$
$$30^\circ + \gamma = \cos^{-1}(0.76968) = 39.67^\circ$$
$$\gamma = 39.67^\circ - 30^\circ = 9.67^\circ$$

---

## Problem 3: Buck Converter Design
**Problem Statement:** Design a Buck converter to deliver $V_o = 5\text{ V}$ at an output power $P_o = 50\text{ W}$ from an input source $V_{in} = 12\text{ V}$. Switching frequency $f_s = 100\text{ kHz}$. Allowable inductor current ripple $\Delta I_L \le 20\%$ of average inductor current. Allowable output voltage ripple $\Delta V_o \le 1\%$ of output voltage.  
Calculate:
1. Duty cycle $D$
2. Inductor value $L$
3. Capacitor value $C$
4. Critical Inductance $L_{crit}$

### Solution:

#### Step 1: Duty Cycle
$$D = \frac{V_o}{V_{in}} = \frac{5}{12} = 0.4167$$

#### Step 2: Load Current ($I_o$) and Load Resistance ($R$)
$$I_o = \frac{P_o}{V_o} = \frac{50\text{ W}}{5\text{ V}} = 10\text{ A}$$
$$R = \frac{V_o}{I_o} = \frac{5}{10} = 0.5\,\Omega$$

#### Step 3: Inductor Sizing ($L$)
Peak-to-peak ripple current limit:
$$\Delta I_L = 0.20 \times I_o = 0.20 \times 10\text{ A} = 2\text{ A}$$
$$\Delta I_L = \frac{(V_{in} - V_o) D}{f_s L} \implies L = \frac{(12 - 5) \times 0.4167}{100000 \times 2} = \frac{2.9169}{200000} = 14.58\,\mu\text{H}$$

#### Step 4: Output Capacitor Sizing ($C$)
$$\Delta V_o = 0.01 \times 5\text{ V} = 0.05\text{ V}$$
$$\Delta V_o = \frac{\Delta I_L}{8 f_s C} \implies C = \frac{\Delta I_L}{8 f_s \Delta V_o} = \frac{2}{8 \times 100000 \times 0.05} = \frac{2}{40000} = 50\,\mu\text{F}$$

#### Step 5: Critical Inductance ($L_{crit}$)
$$L_{crit} = \frac{(1-D) R}{2 f_s} = \frac{(1 - 0.4167) \times 0.5}{2 \times 100000} = \frac{0.29165}{200000} = 1.458\,\mu\text{H}$$
*Verification:* $L = 14.58\,\mu\text{H} \gg L_{crit} = 1.458\,\mu\text{H}$, ensuring robust Continuous Conduction Mode operation.
