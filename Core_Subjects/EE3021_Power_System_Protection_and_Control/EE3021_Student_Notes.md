# EE3021: Power System Protection and Control
## Comprehensive Student Lecture Notes

---

## Module 1: Fundamentals of Protection & Circuit Interruption

### 1.1 Philosophy & Essential Qualities of Protection

A power system consists of generators, transformers, transmission lines, busbars, and distribution networks. Due to insulation breakdown, lightning strikes, mechanical damage, or operational errors, short-circuit faults (L-G, L-L, L-L-G, L-L-L-G) inevitably occur. The primary function of protective relaying is to isolate the faulted section of the network as quickly as possible, leaving the rest of the healthy system operational.

```mermaid
flowchart LR
    A[Power System Fault] --> B[Current / Voltage Sensors CT/PT]
    B --> C[Protective Relay Decision Engine]
    C --> D[Trip Circuit Actuation]
    D --> E[Circuit Breaker Arc Interruption]
    E --> F[Faulted Zone Isolated]
```

#### Key Desirable Qualities of Protective Relaying
1. **Selectivity (Discrimination):** The ability of the protective scheme to identify and disconnect *only* the faulted element, maintaining continuity of supply to all healthy parts.
2. **Speed:** Minimizing the time elapsed between fault inception and breaker contact separation. Fast fault clearance prevents transient instability, equipment thermal/mechanical damage, and voltage collapse.
3. **Sensitivity:** The capacity of the relay to operate reliably under minimum fault current conditions (e.g., high-resistance ground faults or light load operation).
4. **Reliability:**
   - **Dependability:** The probability that the relay will operate correctly when a fault occurs within its zone of protection.
   - **Security:** The probability that the relay will *not* trip when no fault exists within its zone (preventing false trips).
5. **Simplicity & Economy:** Maximum protection coverage with minimum equipment complexity and overall capital/operational expenditure.

---

### 1.2 Zones of Protection & Overlapping Schemes

To ensure no part of the power system is left unprotected, the system is divided into distinct **Zones of Protection**. Each zone encompasses a specific power apparatus (Generator, Transformer, Busbar, Transmission Line).

```mermaid
graph TD
    subgraph Zone 1: Generator
    G[Generator]
    end
    subgraph Zone 2: Transformer
    T[Transformer]
    end
    subgraph Zone 3: Transmission Line
    L[Line]
    end
    G --- CT1[CT 1]
    CT1 --- T
    T --- CT2[CT 2]
    CT2 --- L
```

#### Principles of Overlapping Zones
- Neighboring zones **must overlap** around circuit breakers so that no unmonitored "blind spots" exist in the system.
- **Overlapping Region:** Positioned across the Current Transformers (CTs) supplying signals to adjacent relays.
- If a fault occurs within the overlapping region, *both* adjacent protective schemes trip, isolating a slightly larger section of the network, but guaranteeing fault clearance.

```
Zone A Boundary ---> [ CT_A ]=====[ Circuit Breaker ]=====[ CT_B ] <--- Zone B Boundary
                            ^ Overlapping Fault Zone ^
```

#### Primary and Backup Protection
- **Primary Protection:** The first line of defense designed to operate instantaneously or with minimum time delay for any fault inside its protected zone.
- **Backup Protection:** Acts as a safety net when primary protection fails (due to relay failure, DC trip circuit failure, CT failure, or breaker failure).
  - **Remote Backup:** Located at a distant station (e.g., Zone 2 or Zone 3 of an upstream distance relay). Slower, but completely independent of local hardware failure.
  - **Local Backup (Breaker Failure Protection):** Located at the same station. Initiated when the primary relay trips but current continues to flow through the breaker past a set time delay (e.g., 100-200 ms).

---

### 1.3 Instrument Transformers (CT & PT) Requirements

Protective relays operate at low voltage (typically 110V AC or 100V AC phase-to-phase) and low current (1A or 5A secondary rating). Instrument transformers step down bulk system voltages and currents while providing electrical isolation between high-voltage power circuits and secondary relays.

```mermaid
circuit2
               Primary High Voltage Line
    ======================o======================
                          |
                         ---
                        |   | Primary Winding (N1)
                         ---
                          |
                         ---  Iron Core
                         ---  (Magnetizing Flux)
                          |
                         ---
                        |   | Secondary Winding (N2)
                         ---
                          |
    ======================o======================
               Secondary Relay Burden (Zb)
```

#### Current Transformer (CT) Equivalent Circuit & Magnetizing Branch
An equivalent circuit of a CT referred to the secondary side consists of ideal transformer ratio $N = N_1 / N_2$, secondary winding resistance $R_s$, secondary leakage reactance $X_s$, magnetizing branch (resistance $R_m$ and reactance $X_m$), and secondary burden impedance $Z_b = R_b + j X_b$.

$$\mathbf{I}_s = \mathbf{I}_p' - \mathbf{I}_e = \frac{\mathbf{I}_p}{N} - \mathbf{I}_e$$

where $\mathbf{I}_e = \mathbf{I}_m + \mathbf{I}_c$ is the total excitation current drawn by the iron core.

```
         +------------------- Rs ------ jXs ---------------------+
         |                                                       |
  I_p'   |                 +---------------+                     |   I_s
------->-+                 |               |                     +--------> To Relay
(I_p/N)  |                 | Rm       jXm  |                     |          Burden (Z_b)
         |                 |               |                     |
         +-----------------+-------+-------+---------------------+
                           |       |
                           |  I_c  |  I_m
                           v       v
                         [  I_e Branch  ]
```

#### CT Saturation & Knee-Point Voltage ($V_k$) Derivation
Under heavy short-circuit conditions, high primary current causes high secondary induced EMF:

$$E_s = I_s (Z_s + Z_b) = 4.44 f N_2 A B_m$$

When magnetic flux density $B_m$ reaches the saturation level of the core material ($B_{sat} \approx 1.4 - 1.8 \text{ Tesla}$ for silicon steel), $X_m$ drops dramatically, causing $\mathbf{I}_e$ to absorb nearly all secondary current $\mathbf{I}_p / N$. Consequently, secondary output current $I_s \to 0$, causing relay operation failure or extreme distortion.

- **Knee-Point Voltage ($V_k$):** Defined according to IEC standards as the point on the CT excitation curve (Plot of Secondary Voltage $E_s$ vs Excitation Current $I_e$) where a **10% increase in secondary voltage causes a 50% increase in excitation current**.

$$\text{Required Knee-Point Voltage } V_k \ge K \cdot I_{f,\max} \left( R_s + R_{lead} + R_{relay} \right)$$

where $K$ is a safety margin factor ($K \approx 2$ for transient non-offset faults, $K \ge 10-20$ for fully offset fault currents with high $X/R$ ratio to prevent DC saturation).

#### CT Accuracy Classes
1. **Protection Class (5P20, 10P20):**
   - `5P20` means a composite error of within $\pm 5\%$ at 20 times the rated primary current with rated secondary burden.
   - `10P20` means $\le 10\%$ composite error at $20 \times I_n$.
2. **Special Class (Class PS or Class X):**
   - Specified by Knee-Point Voltage $V_k$, maximum excitation current $I_e$ at $V_k / 2$ or $V_k$, and secondary winding resistance $R_s$. Required for high-speed differential schemes.

#### Potential Transformers (PT) / Voltage Transformers (VT) & CVT
- **Electromagnetic PT:** Standard step-down transformer connected in parallel across lines.
- **Capacitive Voltage Transformer (CVT):** Used for EHV/UHV (132kV - 765kV) lines due to lower insulation cost. Consists of a capacitive potential divider ($C_1, C_2$), tuning inductor $L$, and an intermediate step-down transformer.

$$\mathbf{V}_{int} = \mathbf{V}_{ph} \left( \frac{C_1}{C_1 + C_2} \right)$$

---

### 1.4 Fuses

A fuse is a self-sacrificing protective device containing a metal wire or strip (fuse element) that melts and opens the circuit when subjected to excessive overcurrent.

#### Construction & Operation of HRC (High Rupturing Capacity) Fuse
An HRC fuse consists of a high-heat resisting ceramic body filled with chemically pure quartz powder (sand). Silver ($Ag$) or copper elements with a central low-melting solder joint (M-effect / Metcalf effect) are welded to metal end-caps.

```
       +-------------------------------------------------------+
       |   ================ Ceramic Body ================      |
       |  |  ....... Pure Silica Quartz Sand .......     |     |
=== [End] |  ====Silver Fuse Wire====(M-Effect Spot)==== | [End] ===
 Cap   |  |  ....... Pure Silica Quartz Sand .......     |  Cap|
       |   ==============================================      |
       +-------------------------------------------------------+
```

1. **M-Effect (Metcalf Effect):** A small blob of tin ($Sn$) is placed on the silver ($Ag$) wire. Tin has a lower melting point ($232^\circ\text{C}$) than silver ($960^\circ\text{C}$). Under moderate overload, tin melts and diffuses into silver, forming an alloy with high resistivity and low melting point, allowing reliable clearing of small overloads without excessive temperature rise.
2. **Arc Extinction Mechanism:** When the element vaporizes under short-circuit, a high-temperature arc is established. The arc heat causes the quartz sand to fuse into an insulating glass-like substance (silicate bead/bead matrix), quenching the arc by rapid cooling and absorbing arc energy.

#### Characteristic Definitions
- **Cut-off Current:** The peak instantaneous current reached before the fuse element melts.
- **Pre-arcing (Melting) Time ($t_p$):** Time elapsed between current fault inception and the formation of the arc.
- **Arcing Time ($t_a$):** Time from arc initiation until final current zero arc extinction.
- **Total Operating Time ($t_t$):** $t_t = t_p + t_a$.
- **$I^2 t$ Rating (Operating Energy):** Proportional to thermal energy delivered to downstream equipment during fault clearance:

$$I^2 t = \int_{0}^{t_t} i^2(t) \, dt \quad [\text{A}^2 \text{s}]$$

```
Current 
  ^           Fault Current Waveform
  |           / \
  |          /   \  Cut-off Current
  |         /     \__
  |        /   :     \
  |       /    :      \____ Actual Current Path
  +------/-----:-------:--------------------------> Time
        |<--tp-->|<--ta-->|
        |<------tt------->|
```

---

### 1.5 Overcurrent Relays

Overcurrent protection trips when current exceeds a predetermined pick-up value ($I > I_{pickup}$).

#### Electromagnetic Induction Disc Relay (Non-Directional)
Consists of a metallic (aluminum) disc rotatable between the poles of two electromagnets (or a shaded pole electromagnet).

```mermaid
graph TD
    SubGraph1[Upper Electromagnet: Primary Coil connected to CT] --> Flux1[Flux Phi_1]
    SubGraph2[Lower Electromagnet / Secondary Coil] --> Flux2[Flux Phi_2 shifted by angle alpha]
    Flux1 --> Disc[Rotatable Aluminum Disc]
    Flux2 --> Disc
    Disc --> Torque[Net Electromagnetic Driving Torque T]
```

#### Analytical Derivation of Torque Equation
Let two alternating magnetic fluxes $\phi_1(t)$ and $\phi_2(t)$ penetrate the aluminum disc at points displaced by a spatial distance. The fluxes are phase-shifted by angle $\alpha$:

$$\phi_1(t) = \Phi_1 \sin(\omega t)$$

$$\phi_2(t) = \Phi_2 \sin(\omega t - \alpha)$$

According to Faraday's Law of Electromagnetic Induction, these fluxes induce eddy currents $e_{1}$ and $e_{2}$ in the aluminum disc:

$$i_{e1} \propto -\frac{d\phi_1}{dt} \propto -\omega \Phi_1 \cos(\omega t)$$

$$i_{e2} \propto -\frac{d\phi_2}{dt} \propto -\omega \Phi_2 \cos(\omega t - \alpha)$$

The interaction between flux $\phi_2$ and eddy current $i_{e1}$ produces force $F_1 \propto \phi_2 \cdot i_{e1}$. The interaction between flux $\phi_1$ and eddy current $i_{e2}$ produces force $F_2 \propto \phi_1 \cdot i_{e2}$. The net driving torque $T_d$ acting on the disc is:

$$T_d \propto (F_2 - F_1) \propto \left[ \phi_1 i_{e2} - \phi_2 i_{e1} \right]$$

Substitute the time-varying expressions:

$$T_d \propto \left[ \Phi_1 \sin(\omega t) \cdot \left(-\omega \Phi_2 \cos(\omega t - \alpha)\right) - \Phi_2 \sin(\omega t - \alpha) \cdot \left(-\omega \Phi_1 \cos(\omega t)\right) \right]$$

$$T_d \propto \omega \Phi_1 \Phi_2 \left[ \sin(\omega t - \alpha) \cos(\omega t) - \sin(\omega t) \cos(\omega t - \alpha) \right]$$

Using trigonometric identity $\sin(A - B) = \sin A \cos B - \cos A \sin B$:

$$T_d \propto \omega \Phi_1 \Phi_2 \sin\alpha$$

$$\text{Average Driving Torque } T_d = k_1 I_1 I_2 \sin\alpha$$

Since both fluxes are generated by the same relay coil current $I$ (with phase shift $\alpha$ created via shading ring or secondary RC circuit), $\Phi_1 \propto I$ and $\Phi_2 \propto I$:

$$T_d = k_1 I^2 - K_r$$

where $K_r$ represents the mechanical spring restraining torque. At threshold balance ($T_d = 0$), $I = I_{pickup}$.

#### Inverse Definite Minimum Time (IDMT) Relay Characteristics
An IDMT relay exhibits an inverse time characteristic at lower fault currents (higher fault current = faster operating time) and flattens to a definite minimum time at very high fault currents to avoid saturation issues.

##### Standard Equations (IEC 60255 Standard Curve Definitions)
The trip operating time $t$ is calculated as:

$$t = \text{TSM} \times \frac{K}{\left(\text{PSM}\right)^\alpha - 1}$$

Where:
- $\text{PSM}$ = Plug Setting Multiplier = $\frac{\text{Fault Current in Primary / CT Ratio}}{\text{Relay Current Setting (Pick-up Standard A)}}$
- $\text{TSM}$ = Time Setting Multiplier (Range $0.05 \text{ to } 1.0$)

| Characteristic Type | Constant $K$ | Exponent $\alpha$ | Formula |
| :--- | :---: | :---: | :--- |
| **Standard Inverse (SI)** | $0.14$ | $0.02$ | $t = \text{TSM} \times \left[ \frac{0.14}{\text{PSM}^{0.02} - 1} \right]$ |
| **Very Inverse (VI)** | $13.5$ | $1.0$ | $t = \text{TSM} \times \left[ \frac{13.5}{\text{PSM} - 1} \right]$ |
| **Extremely Inverse (EI)** | $80.0$ | $2.0$ | $t = \text{TSM} \times \left[ \frac{80.0}{\text{PSM}^2 - 1} \right]$ |
| **Long Time Inverse (LTI)** | $120.0$ | $1.0$ | $t = \text{TSM} \times \left[ \frac{120.0}{\text{PSM} - 1} \right]$ |

```
Operating Time (s)
  ^
  |  \
  |   \   Standard Inverse
  |    \__________
  |     \         \   Very Inverse
  |      \_________\________ Extremely Inverse
  +---------------------------------------------> PSM
```

---

### 1.6 Distance Relays

Distance relays measure the ratio of voltage to current ($\mathbf{Z}_{seen} = \mathbf{V}_{relay} / \mathbf{I}_{relay}$) at the relay location. Since line impedance is proportional to line length ($\mathbf{Z}_L = z \cdot \ell$), measuring impedance directly determines the physical distance to the fault.

#### Operating Characteristics on R-X Diagram

```
           X (Reactance)                           X                                       X
           |                                       |                                       |
       ----+---- Impedance                     ----+---- Reactance                     ----+---- Mho / Admittance
      /    |    \                                  |                                  /  |  \
     |     +----|----> R               ------------+------------> R                  |   o---|----> R
      \    |    /                                  |                                  \  |  /  (Passes through
       ----+---- (Centered at origin)          ----+---- (Horizontal line)             ----+----  origin)
```

1. **Impedance Relay:**
   - **Torque Equation:** $T = K_1 I^2 - K_2 V^2 - K_3$
   - Operating Condition: $K_1 I^2 > K_2 V^2 \implies \left|\frac{V}{I}\right| < \sqrt{\frac{K_1}{K_2}} = Z_{set}$.
   - Characteristic on R-X plane: A circle centered at origin with radius $Z_{set}$.
   - **Limitation:** Non-directional (trips for faults behind relay unless directional element added); susceptible to power swings and arc resistance.

2. **Reactance Relay:**
   - **Torque Equation:** $T = K_1 I^2 - K_2 V I \cos(\theta - \tau)$ (Setting $\tau = 90^\circ$).
   - Operating Condition: $X_{seen} = Z_{seen} \sin\theta = \frac{V}{I} \sin\theta < X_{set}$.
   - Characteristic on R-X plane: A straight horizontal line parallel to the R-axis at height $X_{set}$.
   - **Advantages:** Completely unaffected by arc resistance ($R_{arc}$). Used for short transmission lines and earth fault protection.
   - **Limitation:** Highly non-directional; requires a directional unit block.

3. **Mho (Admittance) Relay:**
   - **Torque Equation:** $T = K_2 V I \cos(\theta - \tau) - K_3 V^2$
   - Operating Condition: $Z_{seen} < Z_{set} \cos(\theta - \tau)$.
   - Characteristic on R-X plane: A circle **passing through the origin**, with diameter $Z_{set}$ inclined at characteristic angle $\tau$ (line impedance angle).
   - **Advantages:** Inherently directional; compact coverage zone makes it highly immune to power swings. Ideal for long, heavily loaded EHV lines.

#### 3-Zone Step-Distance Protection & Coordination
To cover the full transmission line length safely while allowing time coordination with adjacent line relays:

```
Substation A                               Substation B                               Substation C
    |========== Line AB (Length L1) ==========|========== Line BC (Length L2) ==========|
    [Relay A]
    |<--------------- Zone 1 (80-85% L1, t1 = 0s) --------------->|
    |<------------------------- Zone 2 (100% L1 + 20-50% L2, t2 = 0.3-0.4s) ------------------------->|
    |<----------------------------------- Zone 3 (100% L1 + 100% L2 + 20% L3, t3 = 0.6-1.0s) ------------->|
```

- **Zone 1:** Set to cover **80% to 85%** of the primary line length $Z_{AB}$. Instantaneous operating time ($t_1 = 0 \text{ s}$). (Cannot be set to 100% to prevent overreaching due to CT/PT errors and line parameter variations).
- **Zone 2:** Covers **100% of Line AB + 20% to 50% of shortest adjacent Line BC**. Time delayed ($t_2 \approx 0.3 - 0.4 \text{ s}$) to allow Zone 1 of Line BC to trip first for faults on Line BC.
- **Zone 3:** Remote backup. Covers **100% of Line AB + 100% of Line BC + 20% of Line CD**. Time delayed ($t_3 \approx 0.6 - 1.0 \text{ s}$).

---

### 1.7 Differential Protection Principles

Differential protection is based on Kirchhoff's Current Law (KCL): the vector sum of currents entering a healthy protected zone equals the vector sum of currents leaving it.

```mermaid
circuit2
               Protected Zone (Generator / Transformer / Busbar)
  I1  +-------------------------------------------------------------+  I2
----->|  (CT 1)                                             (CT 2)  |----->
      +----|---------------------------------------------------|----+
           |                                                   |
         i1|                                                 i2|
           +-----------------+---------------+-----------------+
                             |               |
                             |               |
                            ---             ---
                           |   | Operating |   | Restraining
                           |   | Coil (Io) |   | Coils (Ir)
                            ---             ---
                             |               |
                             +---------------+
```

#### Simple Circulating Current Scheme & CT Mismatch
Under normal operation or external (through) faults:

$$i_1 - i_2 = 0$$

Under an internal fault within the protected zone:

$$i_1 - i_2 = i_{fault} \neq 0$$

If $i_1 - i_2 > I_{pickup}$, the relay operates.

#### Percentage Biased (Restraint) Differential Relay
Due to CT manufacturing tolerances, ratio errors, and unequal core saturation during heavy through-fault currents, false differential current $i_1 - i_2 \neq 0$ appears. To prevent mal-operation, a **Restraining Coil** is added.

- **Operating Current ($I_{op}$):** $I_{op} = |\mathbf{I}_1 - \mathbf{I}_2|$
- **Restraining Current ($I_{rest}$):** $I_{rest} = \frac{|\mathbf{I}_1 + \mathbf{I}_2|}{2}$ (Average through current)

##### Torque Equation & Operating Criterion
The net operating torque $T$ is:

$$T = K_1 I_{op} - K_2 I_{rest} - K_s$$

For trip operation ($T > 0$):

$$I_{op} > K \cdot I_{rest} + I_0 \implies |\mathbf{I}_1 - \mathbf{I}_2| > K \cdot \frac{|\mathbf{I}_1 + \mathbf{I}_2|}{2} + I_0$$

Where $K = \frac{K_2}{K_1}$ is the **Bias Setting (Slope)** (typically $10\% \text{ to } 40\%$), and $I_0$ is the initial pickup current.

```
Operating Current (I_op)
  ^
  |               / Operating (TRIP) Region
  |              / 
  |             / Slope K = (I_op / I_rest)
  |            /
  |---I0------+--------------------------
  |           | Non-Operating (RESTRAIN) Region
  +----------------------------------------> Restraining Current (I_rest)
```

---

### 1.8 Static & Numerical Relaying Fundamentals

#### Historical Evolution
1. **Electromechanical Relays (1900s - 1960s):** Moving discs, induction cups, hinged armatures. High power burden on CTs, mechanical wear, slow dynamic response.
2. **Static Relays (1960s - 1980s):** Discrete transistors, operational amplifiers, analog comparators, logic gates. Zero moving parts, high speed, lower burden, but vulnerable to temperature drift and lacking self-diagnostics.
3. **Numerical / Digital Relays (1980s - Present):** Microprocessor/DSP-based. Analog signals digitized via ADC; protective functions executed in software algorithms. Multi-function, adaptive, self-checking, integrated event logging, COMTRADE disturbance recording.

#### Hardware Architecture of Numerical Relays

```mermaid
flowchart LR
    CTPT[CT / PT Secondary Inputs] --> ATT[Analogue Attenuators & Signal Conditioning]
    ATT --> AAF[Anti-Aliasing Filter LPF]
    AAF --> S&H[Sample & Hold Circuit]
    S&H --> MUX[Multiplexer]
    MUX --> ADC[Analog-to-Digital Converter 16-bit]
    ADC --> DSP[DSP / Microprocessor Central Processing Unit]
    DSP --> TRIP[Output Relay Contacts & Trip Coil]
    DSP --> COMM[MODBUS / IEC 61850 Communication Interface]
```

#### Signal Processing Fundamentals
- **Nyquist-Shannon Sampling Theorem:** The sampling frequency $f_s$ must be at least twice the highest frequency component $f_{max}$ in the signal to prevent aliasing:

$$f_s \ge 2 f_{max}$$

- **Anti-Aliasing Filter (AAF):** Low-pass analog filter placed before the ADC to eliminate frequency components above $f_s / 2$.
- **Discrete Fourier Transform (DFT) Phasor Extraction:** Extracting fundamental current phasor $\mathbf{I} = I_r + j I_i$ from $N$ discrete samples per cycle:

$$I_r = \frac{2}{N} \sum_{k=0}^{N-1} x(k) \cos\left(\frac{2\pi k}{N}\right)$$

$$I_i = \frac{2}{N} \sum_{k=0}^{N-1} x(k) \sin\left(\frac{2\pi k}{N}\right)$$

$$|\mathbf{I}| = \sqrt{I_r^2 + I_i^2}, \quad \theta = \arctan\left(\frac{I_i}{I_r}\right)$$

---

### 1.9 Circuit Breaker Arc Interruption Principles

When circuit breaker contacts separate under fault conditions, the high electric field intensity across the small contact gap ionizes the dielectric medium (air, oil, $\text{SF}_6$, vacuum), initiating a conductive electric arc.

```
Contact Separation ---> Thermionic Emission & Collision Ionization ---> Conductive Arc Column
                                                                                 |
Circuit Breaker Quenching Medium <--- Deionization & Thermal Cooling <-----------+
```

#### Arc Deionization Mechanisms
1. **High Pressure Gradient:** Rapid flow of fresh un-ionized gas ($\text{SF}_6$ blast or oil jet) sweeps ions out of the contact gap.
2. **Recombination:** Positive ions and electrons recombine to form neutral gas molecules.
3. **Cooling:** Decreasing arc temperature increases gas dielectric strength rapidly.

#### Classic Arc Interruption Theories

##### 1. Slepian's Energy Balance / High Resistance Theory
Interruption occurs if the rate of buildup of dielectric strength of the contact gap post zero-current crossing is faster than the rate of buildup of the restriking voltage stress.

$$\frac{d(V_D)}{dt} > \frac{d(V_{RRRV})}{dt}$$

##### 2. Cassie and Mayr Dynamic Arc Models
- **Cassie's Model (High Current Arc):** Assumes arc column has constant temperature and energy density, but variable cross-sectional area $A$. Suitable for heavy current arc region:

$$\frac{1}{g} \frac{dg}{dt} = \frac{1}{\tau} \left[ \left(\frac{v}{V_c}\right)^2 - 1 \right]$$

where $g$ is arc conductance, $\tau$ is arc time constant, and $V_c$ is constant arc voltage per unit length.
- **Mayr's Model (Low Current / Near Zero Crossing):** Assumes constant arc column area, but variable conductivity and thermal energy content $Q$. Suitable for arc extinction region near current zero:

$$\frac{1}{g} \frac{dg}{dt} = \frac{1}{\tau} \left[ \frac{v \cdot i}{P_0} - 1 \right]$$

where $P_0$ is the constant rate of cooling heat loss.

---

#### Derivation of Transient Recovery Voltage (TRV) & RRRV

Consider a simple single-phase power system interrupted by a circuit breaker.

```mermaid
circuit2
    Source L                     CB Breaker              Bus Line C
    ---( L )---o------------------[ / ]-------------------o---( C )---
               |                                          |
               = System Source Voltage v(t)               = Distributed Capacitance C
               |                                          |
    -----------o------------------------------------------o-----------
```

Equivalent circuit during contact opening at fault current zero ($i(t) = 0$):

$$L \frac{d^2 q}{dt^2} + R \frac{dq}{dt} + \frac{q}{C} = e(t)$$

Assuming lossless system ($R = 0$) and peak system voltage $V_m$ at current zero ($90^\circ$ phase lag during pure inductive fault):

$$L C \frac{d^2 v_c(t)}{dt^2} + v_c(t) = V_m$$

Taking Laplace Transform with initial conditions $v_c(0^+) = 0$, $\dot{v}_c(0^+) = 0$:

$$L C \left[ s^2 V_c(s) \right] + V_c(s) = \frac{V_m}{s}$$

$$V_c(s) \left[ s^2 L C + 1 \right] = \frac{V_m}{s}$$

$$V_c(s) = \frac{V_m}{s (s^2 L C + 1)} = \frac{V_m}{L C} \cdot \frac{1}{s \left( s^2 + \omega_n^2 \right)}$$

where natural frequency of oscillation $\omega_n = \frac{1}{\sqrt{L C}}$.

Partial Fraction Expansion:

$$V_c(s) = V_m \left[ \frac{1}{s} - \frac{s}{s^2 + \omega_n^2} \right]$$

Taking Inverse Laplace Transform:

$$v_{trv}(t) = V_m \left( 1 - \cos(\omega_n t) \right)$$

##### Characteristics of TRV:
1. **Peak TRV Voltage:**

$$V_{trv,\max} = 2 V_m \quad (\text{at } t = \frac{\pi}{\omega_n} = \pi \sqrt{L C})$$

2. **Rate of Rise of Restriking Voltage (RRRV):**

$$\text{RRRV} = \frac{d v_{trv}(t)}{dt} = V_m \omega_n \sin(\omega_n t)$$

$$\text{Maximum RRRV} = (\text{RRRV})_{\max} = V_m \omega_n = \frac{V_m}{\sqrt{L C}}$$

```
Voltage
  ^
 2Vm|------------- Peak TRV = 2 Vm
    |           /\
 Vm |----------/--\---------------- System Frequency Supply Voltage
    |         /    \
    |   /\   /      \
    |  /  \ /        \
  0 +-/----\----------\---------------------------------------------> Time t
    |<-- Natural Oscillation Period Tn -->|
```

#### Resistance Switching for TRV Damping
To reduce RRRV and prevent arc re-striking, a damping resistor $R_{damp}$ is connected in parallel across breaker contacts.

```
       +-----------------[ Breaker Main Contacts ]-----------------+
       |                                                           |
------o                                                             o------
       |                                                           |
       +----- [ Auxiliary Contact ] -----[ Damping Resistor R ]----+
```

The characteristic equation of the RLC circuit including parallel $R$ is:

$$s^2 + \frac{1}{R C} s + \frac{1}{L C} = 0$$

For **Critical Damping** (no transient voltage oscillation across contacts):

$$\left( \frac{1}{2 R C} \right)^2 = \frac{1}{L C} \implies \frac{1}{4 R^2 C^2} = \frac{1}{L C}$$

$$R_{crit} = \frac{1}{2} \sqrt{\frac{L}{C}}$$

If $R < \frac{1}{2} \sqrt{\frac{L}{C}}$, the transient recovery voltage is completely non-oscillatory, guaranteeing arc extinction.

---

## Module 2: Component Protection

### 2.1 Transformer Protection

Transformers are high-value power assets. Protection must cover internal winding phase-to-phase and phase-to-ground faults, inter-turn short circuits, magnetizing inrush, core overheating, and tank overpressure.

```mermaid
flowchart TD
    TF[Transformer Faults] --> INT[Internal Faults]
    TF --> EXT[External / Through Faults]
    INT --> ELEC[Electrical Winding Faults]
    INT --> MECH[Incipient Oil/Gas Faults]
    ELEC --> DIF[Percentage Biased Differential Relay 87T]
    ELEC --> REF[Restricted Earth Fault Relay 64R]
    MECH --> BUCH[Buchholz Gas Accumulation Relay 63]
```

#### Star-Delta CT Connection Rules & Phase Compensation
3-phase transformers introduce phase shifts between primary and secondary line currents (e.g., Dyn11 vector group introduces $+30^\circ$ phase shift).

##### Rule for Electromechanical/Static Relays:
- **CTs on Star side of Transformer MUST be connected in DELTA.**
- **CTs on Delta side of Transformer MUST be connected in STAR.**

```
Primary (Star Y) Winding  ======[ Transformer Dy11 ]====== Secondary (Delta D) Winding
       |                                                        |
       v                                                        v
   CTs in DELTA                                             CTs in STAR
       |                                                        |
       +---------------------> Relay Coils <--------------------+
```

*Reason:*
1. Corrects the $30^\circ$ phase shift introduced by the main power transformer windings.
2. Eliminates zero-sequence currents from flowing into the differential relay during external Earth faults on the Star side.

*Numerical / Digital Relays:* CTs on both sides are physically connected in Star, and the $30^\circ$ phase shift & zero-sequence elimination are performed mathematically inside the digital signal processor.

#### Magnetizing Inrush Current & Harmonic Restraint
When an unloaded transformer is energized, flux asymmetry causes core saturation, drawing a massive non-fault **Inrush Current** (up to 8 to 12 times rated current).

##### Distinction Between Inrush and Fault Current:
- Fault currents consist predominantly of fundamental frequency ($50 \text{ Hz}$).
- Inrush currents contain a large proportion of **2nd Harmonic Current ($100 \text{ Hz}$)** (typically $> 20\%$ of fundamental component) and DC offset.

```mermaid
flowchart LR
    DIFF[Differential Current I_op] --> FFT[FFT Filter Module]
    FFT --> I_fundamental[Fundamental 50Hz Component I_1]
    FFT --> I_2nd[2nd Harmonic 100Hz Component I_2]
    I_2nd / I_1 --> COMP{Ratio > 15-20%?}
    COMP -- Yes: Magnetizing Inrush --> BLOCK[Block Differential Relay Trip Signal]
    COMP -- No: Genuine Fault --> TRIP[Execute Breaker Trip 87T]
```

#### Restricted Earth Fault (REF) Protection
Standard differential protection is insensitive to internal earth faults located close to the transformer neutral point (where fault voltage $\to 0$). REF protection provides high-speed coverage for winding ground faults.

```mermaid
circuit2
    Star Neutral Point N
    ----o----[ Neutral CT ]--------------------+
        |                                      |
        | Phase A Line ---[ Phase A CT ]-------+---> High Impedance Relay (64R)
        | Phase B Line ---[ Phase B CT ]-------+
        | Phase C Line ---[ Phase C CT ]-------+
```

Under external ground fault: $\mathbf{I}_A + \mathbf{I}_B + \mathbf{I}_C = \mathbf{I}_N \implies \mathbf{I}_{relay} = 0$.
Under internal winding ground fault: $\mathbf{I}_A + \mathbf{I}_B + \mathbf{I}_C \neq \mathbf{I}_N \implies$ Instantaneous trip.

#### Buchholz Relay (Gas-Actuated Protection)
Installed in the pipe connecting the main transformer oil tank to the conservator tank.

```
 Conservator Tank <==== [ Pipe with Buchholz Relay ] ====< Main Transformer Tank
                                |
                   +------------+------------+
                   |  (Upper Float - Alarm)  | <-- Incipient slow gas accumulation
                   |  (Lower Flapper - Trip) | <-- Violent oil surge / heavy arc
                   +-------------------------+
```

1. **Slow Incipient Faults (Core breakdown, hot spots, turn-turn insulation failure):** Minor decomposition of oil produces gas bubbles which accumulate in the upper chamber of the relay, tilting the upper float to close the **Alarm Contact**.
2. **Severe Internal Faults (Major winding flashover, phase-phase arc):** Instantaneous high pressure causes a violent oil surge toward the conservator, striking the lower hinged baffle plate and closing the **Trip Contact** to isolate the transformer immediately.

---

### 2.2 Generator Protection

Generators are the heart of the power station. Protection schemes cover stator faults, rotor faults, and abnormal operational conditions.

#### Stator Winding Protection

```mermaid
circuit2
    Generator Phase A Winding
    N o=========( Winding A )=========o Line Terminal A
      |                              |
    CT_N                           CT_L
      |                              |
      +------> [ Differential Relay 87G ] <------+
```

1. **Longitudinal Percentage Differential Protection (87G):** Compares neutral-side current and line-side current of each phase winding to detect phase-to-phase and phase-to-ground faults.
2. **Transverse Differential Protection:** Used for generators with split-phase parallel windings per phase to detect inter-turn short circuits.
3. **100% Stator Earth Fault Protection:**
   - Standard neutral overvoltage relay (59N) covers 90-95% of stator winding from line terminals.
   - The remaining 5-10% near neutral is protected by **3rd Harmonic Neutral Overvoltage Detection** or **Sub-harmonic ($20 \text{ Hz}$) Voltage Injection**.

#### Rotor Winding Protection
1. **Rotor Earth Fault Detection:**
   - The rotor field circuit is ungrounded DC. A single ground fault produces no fault current, but a *second* ground fault causes magnetic field asymmetry, massive mechanical vibration, and rotor bearing damage.
   - *Detection Method:* Continuous DC voltage injection or low-frequency AC injection between field winding and shaft ground.
2. **Loss of Excitation (Field Failure - 40):**
   - When field excitation is lost, the generator operates as an induction generator, drawing reactive power from the grid ($Q < 0$).
   - *Detection:* Distance / Mho relay connected to generator terminals. On the R-X diagram, loss of excitation trajectory moves into the **negative reactance (4th quadrant)** region, falling inside an offset Mho circle.

```
       X (Reactance)
       |
  -----+----- R
       |  
       |  [ Top Circle: Normal Operation ]
  -----o-----
      /| \
     | |  | Offset Mho Relay Trajectory
      \| /  (Loss of Field Trip Zone)
       +
```

3. **Rotor Overheating due to Unbalanced Stator Currents (Negative Sequence 46):**
   - Unbalanced stator currents produce negative sequence current $I_2$, creating a reverse-rotating magnetic field at twice synchronous frequency ($2f$) relative to the rotor, inducing heavy double-frequency eddy currents in the rotor iron rotor slot wedges.
   - Thermal limit equation:

$$I_2^2 \cdot t = K \quad (\text{where } K \approx 5 \text{ to } 15 \text{ for turbo-generators})$$

4. **Reverse Power Protection (32):**
   - Prevents motoring of the generator if prime mover steam/water supply fails, protecting turbine blades from overheating. Uses a directional power relay set to $0.5\% - 3\%$ rated active power with a time delay.

---

### 2.3 Transmission Line Protection

#### Carrier-Current Distance Protection & Pilot Wire Schemes
For EHV lines, distance protection Zone 2 time delay ($0.3\text{ s}$) is too slow for faults near the far end of the line. Carrier-current communication (PLCC) or fiber-optic links transmit high-frequency signals between line terminals to achieve instantaneous simultaneous tripping along 100% of line length.

```mermaid
sequenceDiagram
    participant Station A
    participant Carrier Link PLCC / Fiber
    participant Station B
    Station A->>Carrier Link PLCC / Fiber: Fault detected in Zone 2 at A
    Carrier Link PLCC / Fiber->>Station B: Transmit Carrier Permissive Signal
    Note over Station B: Station B sees fault in Zone 1 / Zone 2
    Station B->>Station B: Instantaneous Trip Breaker B (0 sec)
    Station A->>Station A: Instantaneous Trip Breaker A (0 sec)
```

##### Schemes:
1. **Permissive Underreach Transfer Trip (PUTT):** Carrier signal sent when local Zone 1 operates.
2. **Permissive Overreach Transfer Trip (POTT):** Carrier signal sent when local Zone 2 operates.
3. **Phase Comparison Carrier Protection:** Compares phase angle of current at Line End A and Line End B over PLCC.

#### Auto-Reclosing Schemes
Over 80-90% of overhead line faults are **transient** (lightning flashover, temporary bird contact). Auto-reclosing re-closes the circuit breaker automatically after a short interval.

- **Dead Time ($t_d$):** Time between breaker tripping and first reclosure attempt ($0.2 \text{ to } 0.5 \text{ s}$ for high voltage lines), allowing fault arc channel to de-ionize.
- **Reclaim Time ($t_r$):** Time elapsed after successful reclosure before relay resets completely ($10 \text{ to } 180 \text{ s}$). If a fault re-occurs during reclaim time, the relay treats it as permanent and trips to lockout.
- **Single-Pole Auto-Reclosing:** Recloses only the faulted single phase for L-G faults, preserving system stability and line power transfer across the remaining two healthy phases during dead time.

---

### 2.4 Busbar Protection Schemes

Busbar faults cause extreme short-circuit levels because multiple generation sources feed directly into the bus. Protection must be ultra-fast and 100% reliable to prevent false tripping of an entire substation.

#### High-Impedance Differential Protection

```mermaid
circuit2
    Busbar
    ========================================================
       |                         |                        |
     [CT1]                     [CT2]                    [CT3]
       |                         |                        |
       +-------------------------+------------------------+
                                 |
                                ---
                               |   | Stabilization Resistor R_st
                                ---
                                 |
                                ---
                               |   | High Impedance Voltage Relay V_R
                                ---
                                 |
                                === Ground
```

- High-impedance stabilizing resistor $R_{st}$ connected in series with the differential voltage relay $V_R$.
- Under heavy external fault with severe CT saturation on one feeder, the saturated CT secondary resistance $R_{ct} + R_{lead}$ acts as a low resistance shunt path.
- The high value of $R_{st}$ forces the spurious differential current through the saturated CT secondary rather than through the relay, preventing false tripping.

#### Local Breaker Backup (LBB / 50BF) Scheme
If a primary relay issues a trip signal to a breaker, but current persists past an LBB timer ($t_{LBB} \approx 100 - 150 \text{ ms}$):

```mermaid
flowchart TD
    TRIP[Primary Relay Trip Signal Issued] --> LBB_START[Start LBB Timer 50BF]
    LBB_START --> CHECK{Current I > Pick-up after 150ms?}
    CHECK -- Yes: Breaker Stuck --> TRIPALLEXT[Trip ALL Breakers connected to the SAME Busbar]
    CHECK -- No: Breaker Opened --> RESET[Reset LBB Timer]
```

---

## Module 3: Load Frequency Control (LFC) & Automatic Generation Control (AGC)

In an interconnected power system, active power balance is directly linked to system frequency. When total generation $P_G$ equals total demand $P_L$, frequency remains constant at nominal ($50 \text{ Hz}$ or $60 \text{ Hz}$). If load increases ($P_L > P_G$), system kinetic energy is extracted from rotating rotor masses, causing frequency to drop ($\frac{df}{dt} < 0$).

---

### 3.1 Mathematical Modeling of LFC Components

#### 1. Speed Governor Model

```
                          +-------------------+
  \Delta P_ref (+)        |                   |
------>O----------------->|   1 / (1 + s Tg)  |-------> \Delta P_v(s)
       | -                |                   |
       |                  +-------------------+
       |                            ^
       +------ [ 1 / R ] -----------+
               (Speed Droop)
```

- Flywheel governor measures speed deviation $\Delta \omega$ or frequency deviation $\Delta f$.
- Valve movement equation:

$$\Delta P_v(s) = \frac{1}{1 + s T_g} \left( \Delta P_{ref}(s) - \frac{1}{R} \Delta F(s) \right)$$

where $T_g$ is governor time constant ($0.1 - 0.4 \text{ s}$), $R$ is speed droop governor regulation constant ($\text{Hz / MW}$ or per-unit).

#### 2. Turbine Model (Non-Reheat Steam Turbine)
Relates steam valve position $\Delta P_v(s)$ to mechanical power output $\Delta P_m(s)$:

$$\Delta P_m(s) = \frac{1}{1 + s T_t} \Delta P_v(s)$$

where $T_t$ is turbine time constant ($0.2 - 2.5 \text{ s}$).

#### 3. Generator-Load Model
Linearized Swing Equation describing rotor dynamics:

$$\frac{2 H}{f_0} \frac{d (\Delta f)}{dt} = \Delta P_m - \Delta P_e$$

where $H$ is generator inertia constant ($\text{MW}\cdot\text{s / MVA}$).

Load sensitivity to frequency: $\Delta P_e = \Delta P_L + D \cdot \Delta f$, where $D = \frac{\partial P_L}{\partial f}$ is load damping constant ($\% \text{ change in load} / \% \text{ change in frequency}$).

Substituting $\Delta P_e$ into the swing equation:

$$\frac{2 H}{f_0} \frac{d (\Delta f)}{dt} + D \cdot \Delta F = \Delta P_m - \Delta P_L$$

Taking Laplace Transform:

$$\left( \frac{2 H}{f_0} s + D \right) \Delta F(s) = \Delta P_m(s) - \Delta P_L(s)$$

$$\Delta F(s) = \frac{1}{\frac{2 H}{f_0} s + D} \left( \Delta P_m(s) - \Delta P_L(s) \right) = \frac{K_p}{1 + s T_p} \left( \Delta P_m(s) - \Delta P_L(s) \right)$$

where Power System Gain $K_p = \frac{1}{D}$, and Power System Time Constant $T_p = \frac{2 H}{f_0 D}$.

---

### 3.2 Single-Area Load Frequency Control

#### Complete Closed-Loop Block Diagram

```mermaid
flowchart LR
    Pref[\Delta P_ref] --> SUM1((+))
    Droop[1 / R] -->| - | SUM1
    SUM1 --> GOV[Governor 1 / 1 + s Tg]
    GOV --> TURB[Turbine 1 / 1 + s Tt]
    TURB --> SUM2((+))
    PL[\Delta P_L] -->| - | SUM2
    SUM2 --> GEN[Power System Kp / 1 + s Tp]
    GEN --> DF[\Delta F s]
    DF --> Droop
```

#### Derivation of Steady-State Frequency Error ($\Delta f_{ss}$) under Primary Control
Set reference change $\Delta P_{ref} = 0$, step load change $\Delta P_L(s) = \frac{\Delta P_L}{s}$.

In steady-state ($s \to 0$), dynamic lag terms $(1 + s T_g) \to 1$, $(1 + s T_t) \to 1$, $(1 + s T_p) \to 1$.

Applying Final Value Theorem:

$$\Delta f_{ss} = \lim_{s \to 0} s \cdot \Delta F(s)$$

$$\Delta F(s) = \frac{-\frac{K_p}{1 + s T_p}}{1 + \frac{1}{R} \cdot \left(\frac{1}{1 + s T_g}\right) \cdot \left(\frac{1}{1 + s T_t}\right) \cdot \left(\frac{K_p}{1 + s T_p}\right)} \cdot \frac{\Delta P_L}{s}$$

$$\Delta f_{ss} = \frac{-K_p \cdot \Delta P_L}{1 + \frac{K_p}{R}} = \frac{-\frac{1}{D} \cdot \Delta P_L}{1 + \frac{1}{R D}} = \frac{-\Delta P_L}{D + \frac{1}{R}}$$

$$\Delta f_{ss} = \frac{-\Delta P_L}{\beta} \quad \text{where } \beta = D + \frac{1}{R} \text{ is the Area Frequency Response Characteristic (AFRC)}.$$

*Conclusion:* Primary droop control leaves a non-zero steady-state frequency error ($\Delta f_{ss} \neq 0$).

---

### 3.3 Secondary Frequency Control & Automatic Generation Control (AGC)

To eliminate steady-state frequency error ($\Delta f_{ss} \to 0$), an **Integral Controller** is added to the speed changer loop:

$$\Delta P_{ref}(s) = -\frac{K_i}{s} \Delta F(s)$$

```mermaid
flowchart LR
    DF[\Delta F s] --> INT[Integral Controller -Ki / s]
    INT --> Pref[\Delta P_ref]
```

At steady state ($s \to 0$), for $\Delta P_{ref}$ to remain finite, $\Delta F(s)$ must equal $0$. Thus:

$$\Delta f_{ss} = 0$$

---

### 3.4 Two-Area Load Frequency Control & Tie-Line Bias Control

In interconnected multi-area power systems, areas are connected via transmission **tie-lines**. Each area must maintain its own frequency and absorb its own load changes without causing unintended power flow deviations on tie-lines.

```
       Area 1 (Frequency f1)  ========== Tie-Line P12 ==========  Area 2 (Frequency f2)
```

#### Tie-Line Active Power Flow Equation
Incremental tie-line power flow from Area 1 to Area 2:

$$\Delta P_{12}(t) = T_{12} \left( \Delta \delta_1(t) - \Delta \delta_2(t) \right)$$

Since phase angle $\Delta \delta = 2 \pi \int \Delta f \, dt$:

$$\Delta P_{12}(s) = \frac{2 \pi T_{12}}{s} \left( \Delta F_1(s) - \Delta F_2(s) \right)$$

where $T_{12} = \frac{|V_1||V_2|}{X_{12}} \cos(\delta_1^\circ - \delta_2^\circ)$ is the tie-line synchronizing torque coefficient.

#### Area Control Error (ACE)
To control both frequency and tie-line power independently, the input to the integral controller of each area is defined as the **Area Control Error ($ACE$)**:

$$ACE_1 = \Delta P_{12} + B_1 \cdot \Delta f_1$$

$$ACE_2 = \Delta P_{21} + B_2 \cdot \Delta f_2 = -\Delta P_{12} + B_2 \cdot \Delta f_2$$

where $B_1, B_2$ are Frequency Bias Factors ($\text{MW / Hz}$). Setting $B_1 = \beta_1 = D_1 + 1/R_1$ ensures decoupling:
- A load change in Area 1 results in $\Delta f_{ss} = 0$ and $\Delta P_{12,ss} = 0$ in steady state under secondary AGC action.

---

### 3.5 Automatic Voltage Regulator (AVR) Modeling

While LFC controls active power and frequency via turbine governor speed, the **AVR** loop controls reactive power and terminal voltage via generator field excitation.

```mermaid
flowchart LR
    Vref[V_ref] --> SUM((+))
    Vsensor[V_sensor] -->| - | SUM
    SUM --> AMP[Amplifier Ka / 1 + s Ta]
    AMP --> EXC[Exciter Ke / 1 + s Te]
    EXC --> GEN[Generator Field Kg / 1 + s Tg]
    GEN --> Vt[V_terminal]
    Vt --> SENS[Sensor Ks / 1 + s Ts]
    SENS --> Vsensor
```

#### Components & Transfer Functions
1. **Amplifier:** $G_a(s) = \frac{K_a}{1 + s T_a}$ (Gain $K_a = 10 - 400$, $T_a = 0.02 - 0.1 \text{ s}$).
2. **Exciter:** $G_e(s) = \frac{K_e}{1 + s T_e}$ ($K_e \approx 1$, $T_e = 0.4 - 1.0 \text{ s}$).
3. **Generator Field-to-Terminal Voltage:** $G_g(s) = \frac{K_g}{1 + s T_g}$ ($T_g = 1.0 - 2.0 \text{ s}$).
4. **Sensor:** $H_s(s) = \frac{K_s}{1 + s T_s}$ ($T_s = 0.01 - 0.05 \text{ s}$).

High gain $K_a$ improves steady-state voltage regulation accuracy, but reduces transient stability margins (causing high overshoot or instability). **Derivative Feedback (Rate Feedback Compensator)** or **Lead-Lag Stabilization Networks** are added to stabilize high-gain AVR loops.

---

## Module 4: Reactive Power & Voltage Control Systems

### 4.1 Excitation Control Systems

The excitation system provides direct current to the synchronous generator field winding, controlling generator terminal voltage $V_t$ and reactive power output $Q$.

- **IEEE Type 1 Exciter:** Classic DC exciter with main and pilot exciter generators driven by generator shaft.
- **Static Excitation System:** Power transformers step down generator voltage; thyristor-controlled bridges rectify AC to DC directly into generator rotor field via slip rings. Offers instantaneous dynamic response time ($T_e \approx 0$).

---

### 4.2 Tap-Changing Transformers

Tap-changing transformers adjust turns ratio $a = N_1 / N_2$ to regulate secondary voltage under variable load conditions.

```mermaid
circuit2
    Primary High Voltage Winding
    o--+--[ Tap 1 ]
       +--[ Tap 2 ]---[ Diverter Switch ]---> Secondary Winding
       +--[ Tap 3 ]
```

#### Voltage Transformation Equations
For primary voltage $V_1$ and turns ratio $a = N_1 / N_2$:

$$V_2 = \frac{V_1}{a}$$

Under On-Load Tap Changing (OLTC), transition resistors prevent short-circuiting adjacent winding taps during selector movement.

---

### 4.3 Shunt & Series Compensation

#### 1. Shunt Capacitors (Voltage Profile Support)
Shunt capacitors inject reactive power $Q_c$ locally, compensating for lagging load reactive power demand and elevating bus voltage levels.

```
P + j Q_load  ======================= Bus Bar (Voltage V)
                         |
                         = Shunt Capacitor Qc
                         |
```

##### Derivation of Required Shunt Capacitor MVAR:
To improve load power factor from $\cos\phi_1$ to $\cos\phi_2$ at constant active power load $P$:

$$Q_1 = P \tan\phi_1$$

$$Q_2 = P \tan\phi_2$$

$$\text{Required Capacitor Rating } Q_c = Q_1 - Q_2 = P \left( \tan\phi_1 - \tan\phi_2 \right) \quad [\text{MVAR}]$$

Capacitance $C$ per phase: $C = \frac{Q_c}{\omega V_{line}^2}$.

#### 2. Series Capacitors (Transmission Line Capacity Enhancement)
Series capacitors are inserted directly in series with line inductive reactance $X_L$.

```mermaid
circuit2
    Sending End V1                          Receiving End V2
    ---o---( j XL )---[ -j Xc ]---o---
```

Net line reactance:

$$X_{net} = X_L - X_C = X_L (1 - k_{comp})$$

where $k_{comp} = \frac{X_C}{X_L}$ is the degree of series compensation ($20\% - 70\%$).

##### Impact on Power Transfer:

$$P = \frac{|V_1||V_2|}{X_L - X_C} \sin\delta$$

- **Benefits:** Dramatically increases maximum steady-state power transfer limit ($P_{max}$), reduces transmission line voltage drop, and improves transient stability margins.

---

### 4.4 Flexible AC Transmission Systems (FACTS) Devices

FACTS devices use power electronics to provide high-speed dynamic voltage and reactive power control.

#### 1. Static Var Compensator (SVC)
Shunt-connected static reactive power absorber/generator consisting of a **Thyristor-Controlled Reactor (TCR)** in parallel with a **Thyristor-Switched Capacitor (TSC)** or Fixed Capacitor (FC).

```mermaid
circuit2
    High Voltage Bus
    ==================================================
           |                                  |
           +--[ TCR: Thyristor + Reactor L ]  +--[ TSC: Thyristor + Capacitor C ]
```

##### SVC Reactive Power Injection Equation:

$$Q_{SVC} = V^2 \cdot B_{SVC}(\alpha)$$

where $B_{SVC}(\alpha) = B_C - B_L(\alpha)$, and firing angle $\alpha$ controls inductive susceptance $B_L$.

```
Voltage V
  ^
  |        / Inductive Limit (TCR Full On)
  |       /
  |      /   V-I Characteristic Slope
  |     /
  |----+-----------------------------------> Current I (Generating / Absorbing)
  |   /
  |  /  Capacitive Limit (TSC Full On)
  + /
```

*Limitation:* Since $Q_{SVC} \propto V^2$, reactive power injection capability degrades rapidly during severe system voltage drops.

#### 2. Static Synchronous Compensator (STATCOM)
A Voltage Source Converter (VSC) connected in shunt via a coupling transformer, operating as a controllable internal AC voltage source $\mathbf{V}_i = V_i \angle \delta$.

```mermaid
circuit2
    Power Grid Bus V
    =========================[ Coupling Reactor X ]========= VSC Converter Vi
                                                                   |
                                                             [ DC Capacitor C_dc ]
```

##### Active and Reactive Power Exchange Equations:

$$P = \frac{V \cdot V_i}{X} \sin\delta$$

$$Q = \frac{V (V_i \cos\delta - V)}{X} \approx \frac{V (V_i - V)}{X} \quad (\text{for small } \delta)$$

- **Operating Modes:**
  - If $V_i > V$: STATCOM operates in **Capacitive Mode** (Injects $Q$ into grid).
  - If $V_i < V$: STATCOM operates in **Inductive Mode** (Absorbs $Q$ from grid).
  - If $V_i = V$: Zero reactive power exchange ($Q = 0$).

```
STATCOM V-I Characteristic vs SVC
Voltage V
  ^
  |   STATCOM (Constant Current I_max output even at V -> 0)
  |===========+===========
  |          /
  |         /  SVC (Q drops as V^2)
  +--------/-------------> Current I
```

##### Comparison Between SVC and STATCOM:
- **STATCOM** maintains full rated capacitive current output even at very low grid voltages ($V \to 0$), whereas **SVC** reactive output drops quadratically ($V^2$).
- STATCOM has faster response time ($< 10 \text{ ms}$) and smaller footprint.

---

## Module 5: Economic Dispatch & Unit Commitment

### 5.1 Economic Dispatch Neglecting Transmission Losses

Economic Dispatch (ED) allocates total required load demand $P_D$ among available thermal generating units to minimize total fuel cost $C_T$.

#### Mathematical Formulation
Total Fuel Cost Rate ($[\$/\text{h}]$ or $[\text{Rs/h}]$):

$$C_T = \sum_{i=1}^{N} C_i(P_i)$$

Quadratic Fuel Cost Function of $i$-th generator:

$$C_i(P_i) = a_i + b_i P_i + c_i P_i^2 \quad [\$/\text{h}]$$

Subject to equality constraint (Power Balance):

$$\sum_{i=1}^{N} P_i = P_D$$

And generator inequality operating limits:

$$P_{i,\min} \le P_i \le P_{i,\max} \quad (i = 1, 2, \dots, N)$$

#### Derivation of Equal Incremental Cost Criterion
Form Lagrange function $\mathcal{L}$:

$$\mathcal{L}(P_1, P_2, \dots, P_N, \lambda) = \sum_{i=1}^{N} C_i(P_i) + \lambda \left( P_D - \sum_{i=1}^{N} P_i \right)$$

For minimum cost, set partial derivatives to zero:

$$\frac{\partial \mathcal{L}}{\partial P_i} = \frac{dC_i}{dP_i} - \lambda = 0 \implies \frac{dC_i}{dP_i} = \lambda \quad (i = 1, 2, \dots, N)$$

$$\frac{dC_i}{dP_i} = b_i + 2 c_i P_i = \lambda$$

$$\text{Optimal Power Output: } P_i^* = \frac{\lambda - b_i}{2 c_i}$$

Substituting $P_i^*$ into the power balance constraint:

$$\sum_{i=1}^{N} \frac{\lambda - b_i}{2 c_i} = P_D \implies \lambda = \frac{P_D + \sum_{i=1}^{N} \frac{b_i}{2 c_i}}{\sum_{i=1}^{N} \frac{1}{2 c_i}}$$

*Rule:* If any generator violates its limit ($P_i^* < P_{i,\min}$ or $P_i^* > P_{i,\max}$), fix that unit at its boundary limit ($P_{i,\min}$ or $P_{i,\max}$), subtract its power from $P_D$, and re-dispatch the remaining units.

---

### 5.2 Economic Dispatch Including Transmission Losses

In large power systems, transmission loss $P_L$ depends on generator active power outputs.

#### Equality Constraint:

$$\sum_{i=1}^{N} P_i = P_D + P_L$$

#### Kron's Loss Formula ($B$-Coefficients)

$$P_L = \sum_{i=1}^{N} \sum_{j=1}^{N} P_i B_{ij} P_j + \sum_{i=1}^{N} B_{0i} P_i + B_{00}$$

#### Coordination Equations Derivation
Form Lagrange function:

$$\mathcal{L} = \sum_{i=1}^{N} C_i(P_i) + \lambda \left( P_D + P_L - \sum_{i=1}^{N} P_i \right)$$

Take derivative with respect to $P_i$:

$$\frac{\partial \mathcal{L}}{\partial P_i} = \frac{dC_i}{dP_i} + \lambda \left( \frac{\partial P_L}{\partial P_i} - 1 \right) = 0$$

$$\frac{dC_i}{dP_i} + \lambda \frac{\partial P_L}{\partial P_i} = \lambda$$

#### Penalty Factor ($L_i$) Definition
Rearranging the coordination equation:

$$\frac{dC_i}{dP_i} \left[ \frac{1}{1 - \frac{\partial P_L}{\partial P_i}} \right] = \lambda$$

$$\text{Penalty Factor } L_i = \frac{1}{1 - \frac{\partial P_L}{\partial P_i}}$$

$$\text{Condition for ED with Losses: } L_1 \frac{dC_1}{dP_1} = L_2 \frac{dC_2}{dP_2} = \dots = L_N \frac{dC_N}{dP_N} = \lambda$$

*Physical Meaning:* A plant with high incremental transmission loss $\frac{\partial P_L}{\partial P_i}$ has a large penalty factor $L_i$, raising its effective incremental cost and reducing its allocated power generation relative to plants located close to load centers.

---

### 5.3 Unit Commitment (UC)

While Economic Dispatch determines *how much* power committed units should generate, **Unit Commitment** determines *which* generating units should be turned ON or OFF over a multi-hour scheduling horizon (e.g., 24 hours to 1 week) to minimize combined start-up, shut-down, and fuel operating costs.

#### UC Constraints
1. **Spinning Reserve:** Total generation capacity of committed units must exceed load demand by a margin $P_{reserve}$ to cover unexpected generator outages or load surges.
2. **Thermal Constraints:**
   - **Minimum Up Time ($U_i$):** Once a unit is turned ON, it must stay ON for a minimum number of hours.
   - **Minimum Down Time ($D_i$):** Once a unit is turned OFF, it must stay OFF for a minimum duration.
   - **Start-up Costs:**
     - *Hot Start Cost:* Unit turned OFF recently; boiler remains pressurized.
     - *Cold Start Cost:* Unit OFF for long duration; boiler requires complete pre-heating.

#### Dynamic Programming (DP) Solution Methodology
DP finds the globally optimal commitment sequence across $T$ hours by forming a state-stage decision graph.

```mermaid
graph LR
    subgraph Hour k-1
    S1_k1[State 1]
    S2_k1[State 2]
    end
    subgraph Hour k
    S1_k[State 1]
    S2_k[State 2]
    end
    S1_k1 -->|Cost + Transition| S1_k
    S1_k1 -->|Cost + Transition| S2_k
    S2_k1 -->|Cost + Transition| S1_k
    S2_k1 -->|Cost + Transition| S2_k
```

##### Forward Dynamic Programming Recursive Equation:

$$F_{cost}(k, i) = \min_{\{j\}} \left[ C_{fuel}(k, i) + S_{cost}(k-1, j \to k, i) + F_{cost}(k-1, j) \right]$$

where $F_{cost}(k, i)$ is minimum cumulative cost to reach state $i$ at hour $k$, $C_{fuel}(k, i)$ is economic dispatch fuel cost at state $i$, and $S_{cost}$ is start-up cost transitioning from state $j$ at hour $k-1$ to state $i$ at hour $k$.

---

## Module 6: Comprehensive Solved Engineering Numerical Problems

---

### Problem 1: CT Sizing & Knee-Point Voltage Calculation
**Question:** A 132kV transmission line protection scheme uses a Class PS Current Transformer with a turns ratio of $1000/1 \text{ A}$. The secondary winding resistance is $R_s = 4.5 \, \Omega$, and lead wire resistance is $R_{lead} = 1.5 \, \Omega$. The digital distance relay burden is $0.5 \, \Omega$. The maximum symmetrical internal fault current is $15 \text{ kA}$, and the power system $X/R$ ratio is $12$. Determine the minimum required CT Knee-Point Voltage ($V_k$) to prevent saturation under fully offset fault conditions (take safety factor $K = 1.2$).

#### Solution:
1. **Calculate Maximum Symmetrical Secondary Fault Current ($I_{f,sec}$):**

$$I_{f,sec} = \frac{I_{f,pri}}{\text{CT Ratio}} = \frac{15,000 \text{ A}}{1000 / 1} = 15 \text{ A}$$

2. **Total Secondary Loop Burden ($R_{total}$):**

$$R_{total} = R_s + R_{lead} + R_{relay} = 4.5 + 1.5 + 0.5 = 6.5 \, \Omega$$

3. **Calculate DC Offset Transient Multiplication Factor ($1 + \frac{X}{R}$):**

$$\text{Transient Factor} = \left( 1 + \frac{X}{R} \right) = 1 + 12 = 13$$

4. **Calculate Minimum Knee-Point Voltage ($V_k$):**

$$V_k \ge K \cdot I_{f,sec} \cdot \left( 1 + \frac{X}{R} \right) \cdot R_{total}$$

$$V_k \ge 1.2 \cdot 15 \text{ A} \cdot 13 \cdot 6.5 \, \Omega = 1521 \text{ V}$$

**Answer:** Minimum required Knee-Point Voltage $V_k = 1521 \text{ V}$.

---

### Problem 2: IDMT Overcurrent Relay PSM, TSM, and Operating Time
**Question:** A 3-phase, $11 \text{ kV}$ feeder is protected by an IEC Standard Inverse IDMT relay connected via a $400/5 \text{ A}$ CT. The relay plug setting is set at $125\%$, and Time Setting Multiplier ($\text{TSM}$) is $0.4$. If a 3-phase fault of $5000 \text{ A}$ occurs on the feeder, calculate:
1. Relay Pick-up Current.
2. Plug Setting Multiplier ($\text{PSM}$).
3. Relay Operating Time.

#### Solution:
1. **Relay Pick-up Current:**
   - Rated Secondary Current $= 5 \text{ A}$.

$$\text{Pick-up Current} = 5 \text{ A} \times \frac{125}{100} = 6.25 \text{ A}$$

2. **Calculate Secondary Fault Current ($I_{sec}$):**

$$I_{sec} = \frac{5000 \text{ A}}{400 / 5} = 5000 \times \frac{5}{400} = 62.5 \text{ A}$$

3. **Calculate Plug Setting Multiplier ($\text{PSM}$):**

$$\text{PSM} = \frac{\text{Secondary Fault Current}}{\text{Pick-up Current}} = \frac{62.5 \text{ A}}{6.25 \text{ A}} = 10$$

4. **Operating Time using IEC Standard Inverse Formula:**

$$t = \text{TSM} \times \frac{0.14}{\text{PSM}^{0.02} - 1}$$

- Calculate denominator term: $10^{0.02} = 1.047128$.
- $\text{PSM}^{0.02} - 1 = 1.047128 - 1 = 0.047128$.
- Operating time at $\text{TSM} = 1.0$:

$$t_{\text{TSM}=1} = \frac{0.14}{0.047128} = 2.97 \text{ seconds}$$

- Operating time at $\text{TSM} = 0.4$:

$$t_{operating} = 0.4 \times 2.97 \text{ s} = 1.188 \text{ seconds}$$

**Answer:** Pick-up $= 6.25 \text{ A}$, $\text{PSM} = 10$, Operating Time $= 1.188 \text{ s}$.

---

### Problem 3: Distance Relay Zone Settings Calculation
**Question:** A $220 \text{ kV}$ line $AB$ has an impedance of $\mathbf{Z}_{AB} = 4 + j 40 \, \Omega$. The adjacent line $BC$ has an impedance of $\mathbf{Z}_{BC} = 6 + j 60 \, \Omega$. Current transformer ratio is $800/1 \text{ A}$ and potential transformer ratio is $220 \text{ kV} / 110 \text{ V}$. Calculate the primary and secondary impedance settings for Zone 1 and Zone 2 Mho relay located at Substation A.

#### Solution:
1. **Impedance Conversion Factor ($K_z = \frac{\text{CT Ratio}}{\text{PT Ratio}}$):**

$$\text{CT Ratio} = \frac{800}{1} = 800$$

$$\text{PT Ratio} = \frac{220,000 / \sqrt{3}}{110 / \sqrt{3}} = 2000$$

$$K_z = \frac{\text{CT Ratio}}{\text{PT Ratio}} = \frac{800}{2000} = 0.4$$

2. **Zone 1 Primary and Secondary Settings (85% of Line AB):**
   - Primary Zone 1 Impedance:

$$\mathbf{Z}_{Z1,pri} = 0.85 \times \mathbf{Z}_{AB} = 0.85 \times (4 + j 40) = 3.4 + j 34 \, \Omega$$

$$|\mathbf{Z}_{Z1,pri}| = \sqrt{3.4^2 + 34^2} = 34.17 \, \Omega$$

   - Secondary Zone 1 Impedance:

$$\mathbf{Z}_{Z1,sec} = K_z \times \mathbf{Z}_{Z1,pri} = 0.4 \times (3.4 + j 34) = 1.36 + j 13.6 \, \Omega$$

$$|\mathbf{Z}_{Z1,sec}| = 0.4 \times 34.17 = 13.67 \, \Omega$$

3. **Zone 2 Primary and Secondary Settings (100% Line AB + 50% Line BC):**
   - Primary Zone 2 Impedance:

$$\mathbf{Z}_{Z2,pri} = \mathbf{Z}_{AB} + 0.5 \times \mathbf{Z}_{BC} = (4 + j 40) + 0.5 \times (6 + j 60) = (4 + 3) + j (40 + 30) = 7 + j 70 \, \Omega$$

$$|\mathbf{Z}_{Z2,pri}| = \sqrt{7^2 + 70^2} = 70.35 \, \Omega$$

   - Secondary Zone 2 Impedance:

$$\mathbf{Z}_{Z2,sec} = 0.4 \times (7 + j 70) = 2.8 + j 28 \, \Omega$$

$$|\mathbf{Z}_{Z2,sec}| = 0.4 \times 70.35 = 28.14 \, \Omega$$

**Answer:** Zone 1 Secondary $= 13.67 \, \Omega \angle 84.29^\circ$; Zone 2 Secondary $= 28.14 \, \Omega \angle 84.29^\circ$.

---

### Problem 4: Restriking Voltage (TRV) & RRRV Derivation Values
**Question:** In a $132 \text{ kV}$ circuit breaker system, the inductance $L = 10 \text{ mH}$ and line capacitance $C = 0.02 \, \mu\text{F}$. Calculate:
1. Frequency of transient oscillation ($f_n$).
2. Maximum Peak Restriking Voltage ($V_{trv,\max}$).
3. Maximum Rate of Rise of Restriking Voltage ($(\text{RRRV})_{\max}$).
4. Value of resistance across breaker contacts for critical damping.

#### Solution:
1. **System Peak Phase Voltage ($V_m$):**

$$V_m = \frac{132 \text{ kV} \times \sqrt{2}}{\sqrt{3}} = 107.78 \text{ kV}$$

2. **Natural Frequency of Oscillation ($f_n$):**

$$\omega_n = \frac{1}{\sqrt{L C}} = \frac{1}{\sqrt{(10 \times 10^{-3}) \times (0.02 \times 10^{-6})}} = \frac{1}{\sqrt{2 \times 10^{-10}}} = \frac{1}{1.4142 \times 10^{-5}} = 70,710.68 \text{ rad/s}$$

$$f_n = \frac{\omega_n}{2 \pi} = \frac{70,710.68}{2 \pi} = 11,254 \text{ Hz} = 11.25 \text{ kHz}$$

3. **Maximum Peak TRV ($V_{trv,\max}$):**

$$V_{trv,\max} = 2 V_m = 2 \times 107.78 \text{ kV} = 215.56 \text{ kV}$$

4. **Maximum RRRV ($(\text{RRRV})_{\max}$):**

$$(\text{RRRV})_{\max} = V_m \omega_n = 107.78 \times 10^3 \text{ V} \times 70,710.68 \text{ rad/s} = 7.62 \times 10^9 \text{ V/s} = 7.62 \text{ kV/}\mu\text{s}$$

5. **Critical Damping Resistance ($R_{crit}$):**

$$R_{crit} = \frac{1}{2} \sqrt{\frac{L}{C}} = \frac{1}{2} \sqrt{\frac{10 \times 10^{-3}}{0.02 \times 10^{-6}}} = \frac{1}{2} \sqrt{500,000} = \frac{1}{2} \times 707.1 = 353.55 \, \Omega$$

**Answer:** $f_n = 11.25 \text{ kHz}$, $V_{trv,\max} = 215.56 \text{ kV}$, $(\text{RRRV})_{\max} = 7.62 \text{ kV/}\mu\text{s}$, $R_{crit} = 353.55 \, \Omega$.

---

### Problem 5: Transformer Differential Protection CT Ratios
**Question:** A 3-phase, $33/11 \text{ kV}$, Star-Delta ($\text{Yd11}$) transformer is rated at $15 \text{ MVA}$. Current transformers are installed on both primary and secondary sides. Determine the appropriate CT ratios and CT connection configurations on both sides for percentage differential protection.

#### Solution:
1. **Identify Transformer Connection & Vector Group:**
   - HV Side: Star ($\text{Y}$) $\to$ CTs MUST be connected in **DELTA ($\Delta$)**.
   - LV Side: Delta ($\text{d}$) $\to$ CTs MUST be connected in **STAR ($\text{Y}$)**.

2. **Primary Full Load Current ($I_{p1}$ on 33kV side):**

$$I_{p1} = \frac{S}{\sqrt{3} \cdot V_1} = \frac{15 \times 10^6}{\sqrt{3} \times 33,000} = 262.43 \text{ A}$$

3. **Secondary Full Load Current ($I_{p2}$ on 11kV side):**

$$I_{p2} = \frac{S}{\sqrt{3} \cdot V_2} = \frac{15 \times 10^6}{\sqrt{3} \times 11,000} = 787.30 \text{ A}$$

4. **Select Standard CT Primary Ratings:**
   - HV side CT primary current rating: Select $300/5 \text{ A}$ (or $300/1 \text{ A}$).
   - LV side CT primary current rating: Select $800/5 \text{ A}$ (or $800/1 \text{ A}$).

5. **Calculate Secondary Currents Sent to Relay:**
   - HV side CTs are in **DELTA**:

$$I_{sec,HV,line} = \sqrt{3} \times \left( 262.43 \times \frac{5}{300} \right) = \sqrt{3} \times 4.374 \text{ A} = 7.575 \text{ A}$$

   - LV side CTs are in **STAR**:

$$I_{sec,LV,line} = 787.30 \times \frac{5}{800} = 4.921 \text{ A}$$

6. **Interposing CTs (ICTs) / Relay Matching:**
   - Auxiliary Interposing CTs with ratio $7.575 : 4.921$ are used to equalize currents to 5A before entering differential relay operating coils.

---

### Problem 6: LFC Single-Area Steady-State Frequency Error
**Question:** A single-area power system has total generation capacity $P_{gen} = 2000 \text{ MW}$. Operating load is $P_L = 1000 \text{ MW}$. Inertia constant $H = 5.0 \text{ s}$, load damping constant $D = 1.5\% \text{ change in load for } 1\% \text{ change in frequency}$. Governor speed regulation $R = 4\% = 0.04 \text{ pu}$. Base frequency is $50 \text{ Hz}$. A sudden load increase of $\Delta P_L = 50 \text{ MW}$ occurs. Calculate:
1. Area Frequency Response Characteristic ($\beta$) in $\text{MW/Hz}$.
2. Steady-state frequency drop ($\Delta f_{ss}$) in $\text{Hz}$ without secondary integral control.

#### Solution:
1. **Convert Parameters to Base Values ($P_{base} = 2000 \text{ MW}$, $f_0 = 50 \text{ Hz}$):**

$$D = \frac{\Delta P_L (\text{pu})}{\Delta f (\text{pu})} = \frac{1.5 / 100}{1 / 100} = 1.5 \text{ pu}$$

$$D_{\text{MW/Hz}} = D \times \frac{P_{base}}{f_0} = 1.5 \times \frac{2000}{50} = 60 \text{ MW/Hz}$$

$$R_{\text{pu}} = 0.04 \text{ pu}$$

$$R_{\text{Hz/MW}} = R_{\text{pu}} \times \frac{f_0}{P_{base}} = 0.04 \times \frac{50}{2000} = 0.001 \text{ Hz/MW}$$

$$\frac{1}{R_{\text{MW/Hz}}} = \frac{1}{0.001} = 1000 \text{ MW/Hz}$$

2. **Calculate Area Frequency Response Characteristic ($\beta$):**

$$\beta = D_{\text{MW/Hz}} + \frac{1}{R_{\text{MW/Hz}}} = 60 + 1000 = 1060 \text{ MW/Hz}$$

3. **Calculate Steady-State Frequency Drop ($\Delta f_{ss}$):**

$$\Delta f_{ss} = \frac{-\Delta P_L}{\beta} = \frac{-50 \text{ MW}}{1060 \text{ MW/Hz}} = -0.04717 \text{ Hz}$$

$$\text{New System Frequency } f_{new} = 50 - 0.04717 = 49.9528 \text{ Hz}$$

**Answer:** $\beta = 1060 \text{ MW/Hz}$, Frequency drop $\Delta f_{ss} = -0.04717 \text{ Hz}$.

---

### Problem 7: Two-Area AGC and Area Control Error
**Question:** Two interconnected control areas have parameters:
- Area 1: $\beta_1 = 800 \text{ MW/Hz}$, $\Delta P_{L1} = 100 \text{ MW}$ (sudden step load increase).
- Area 2: $\beta_2 = 1200 \text{ MW/Hz}$, $\Delta P_{L2} = 0$.
Determine the static frequency drop $\Delta f_{ss}$, tie-line power deviation $\Delta P_{12}$, and Area Control Errors ($ACE_1, ACE_2$) before secondary AGC takes action.

#### Solution:
1. **Static Frequency Drop ($\Delta f_{ss}$):**

$$\Delta f_{ss} = \frac{-\Delta P_{L1}}{\beta_1 + \beta_2} = \frac{-100}{800 + 1200} = \frac{-100}{2000} = -0.05 \text{ Hz}$$

2. **Tie-Line Power Flow Change ($\Delta P_{12}$):**
   - Area 2 generation increase under primary droop: $\Delta P_{g2} = -\frac{\Delta f_{ss}}{R_2} - D_2 \Delta f_{ss} = -\beta_2 \cdot \Delta f_{ss}$.

$$\Delta P_{12} = -\beta_2 \cdot \Delta f_{ss} = -(1200) \times (-0.05) = +60 \text{ MW}$$

*(60 MW flows from Area 2 to Area 1 across the tie line).*

3. **Calculate Area Control Errors ($ACE$):**

$$ACE_1 = \Delta P_{12} + B_1 \Delta f_{ss} \quad (\text{Set } B_1 = \beta_1 = 800)$$

$$ACE_1 = +60 + (800) \times (-0.05) = +60 - 40 = +20 \text{ MW}$$

$$ACE_2 = \Delta P_{21} + B_2 \Delta f_{ss} = -\Delta P_{12} + B_2 \Delta f_{ss} \quad (\text{Set } B_2 = \beta_2 = 1200)$$

$$ACE_2 = -60 + (1200) \times (-0.05) = -60 - 60 = -120 \text{ MW}$$

**Answer:** $\Delta f_{ss} = -0.05 \text{ Hz}$, $\Delta P_{12} = +60 \text{ MW}$, $ACE_1 = +20 \text{ MW}$, $ACE_2 = -120 \text{ MW}$.

---

### Problem 8: Economic Dispatch Neglecting Losses (3 Generators)
**Question:** A power system is supplied by three thermal units with fuel cost functions:

$$C_1(P_1) = 500 + 7.0 P_1 + 0.004 P_1^2 \quad [\$/\text{h}]$$

$$C_2(P_2) = 400 + 8.0 P_2 + 0.006 P_2^2 \quad [\$/\text{h}]$$

$$C_3(P_3) = 200 + 9.0 P_3 + 0.010 P_3^2 \quad [\$/\text{h}]$$

where $P_i$ are in MW. Total load demand is $P_D = 900 \text{ MW}$. Neglecting transmission losses, find the optimal economic allocation $P_1, P_2, P_3$ and system incremental cost $\lambda$.

#### Solution:
1. **Form Incremental Cost Equations ($\frac{dC_i}{dP_i} = \lambda$):**

$$\frac{dC_1}{dP_1} = 7.0 + 0.008 P_1 = \lambda \implies P_1 = \frac{\lambda - 7.0}{0.008}$$

$$\frac{dC_2}{dP_2} = 8.0 + 0.012 P_2 = \lambda \implies P_2 = \frac{\lambda - 8.0}{0.012}$$

$$\frac{dC_3}{dP_3} = 9.0 + 0.020 P_3 = \lambda \implies P_3 = \frac{\lambda - 9.0}{0.020}$$

2. **Apply Power Balance Constraint ($\sum P_i = 900$):**

$$\frac{\lambda - 7.0}{0.008} + \frac{\lambda - 8.0}{0.012} + \frac{\lambda - 9.0}{0.020} = 900$$

$$\lambda \left( \frac{1}{0.008} + \frac{1}{0.012} + \frac{1}{0.020} \right) - \left( \frac{7.0}{0.008} + \frac{8.0}{0.012} + \frac{9.0}{0.020} \right) = 900$$

$$\lambda (125 + 83.3333 + 50) - (875 + 666.6667 + 450) = 900$$

$$258.3333 \lambda - 1991.6667 = 900$$

$$258.3333 \lambda = 2891.6667 \implies \lambda = \$11.1935 / \text{MWh}$$

3. **Calculate Generator Output Shares:**

$$P_1 = \frac{11.1935 - 7.0}{0.008} = \frac{4.1935}{0.008} = 524.19 \text{ MW}$$

$$P_2 = \frac{11.1935 - 8.0}{0.012} = \frac{3.1935}{0.012} = 266.13 \text{ MW}$$

$$P_3 = \frac{11.1935 - 9.0}{0.020} = \frac{2.1935}{0.020} = 109.68 \text{ MW}$$

4. **Verify Sum:** $524.19 + 266.13 + 109.68 = 900.00 \text{ MW}$.

**Answer:** $P_1 = 524.19 \text{ MW}$, $P_2 = 266.13 \text{ MW}$, $P_3 = 109.68 \text{ MW}$, $\lambda = \$11.1935/\text{MWh}$.

---

### Problem 9: Economic Dispatch with Loss Penalty Factors
**Question:** A system has two power plants with incremental costs:

$$\frac{dC_1}{dP_1} = 0.01 P_1 + 8.5 \quad [\$/\text{MWh}]$$

$$\frac{dC_2}{dP_2} = 0.015 P_2 + 9.5 \quad [\$/\text{MWh}]$$

The loss formula is $P_L = 0.001 (P_1 - 100)^2 \text{ MW}$. If total system load demand is $P_D = 200 \text{ MW}$ and optimal generator outputs are $P_1 = 150 \text{ MW}$ and $P_2 = 52.5 \text{ MW}$, calculate:
1. Incremental transmission loss $\frac{\partial P_L}{\partial P_1}$ and $\frac{\partial P_L}{\partial P_2}$.
2. Penalty factors $L_1$ and $L_2$.
3. System incremental cost $\lambda$.

#### Solution:
1. **Calculate Incremental Losses:**
   - Loss formula: $P_L = 0.001 (P_1 - 100)^2$.

$$\frac{\partial P_L}{\partial P_1} = 0.002 (P_1 - 100) = 0.002 (150 - 100) = 0.10$$

$$\frac{\partial P_L}{\partial P_2} = 0$$

2. **Calculate Penalty Factors ($L_i = \frac{1}{1 - \frac{\partial P_L}{\partial P_i}}$):**

$$L_1 = \frac{1}{1 - 0.10} = \frac{1}{0.90} = 1.1111$$

$$L_2 = \frac{1}{1 - 0} = 1.0000$$

3. **Calculate Effective Incremental Costs ($\lambda = L_i \cdot \frac{dC_i}{dP_i}$):**
   - For Plant 1: $\frac{dC_1}{dP_1} = 0.01(150) + 8.5 = 10.0 \text{ \$/MWh}$.

$$\lambda = L_1 \times \frac{dC_1}{dP_1} = 1.1111 \times 10.0 = \$11.111 / \text{MWh}$$

   - For Plant 2: $\frac{dC_2}{dP_2} = 0.015(52.5) + 9.5 = 0.7875 + 9.5 = 10.2875 \text{ \$/MWh}$.

$$\lambda = L_2 \times \frac{dC_2}{dP_2} = 1.000 \times 10.2875 \approx \$10.29 / \text{MWh}$$

**Answer:** $L_1 = 1.1111, L_2 = 1.0000$, $\lambda = \$11.11 / \text{MWh}$.

---

### Problem 10: Reactive Power Compensation for Voltage Support
**Question:** A 3-phase, $50 \text{ Hz}, 132 \text{ kV}$ line feeds an inductive load of $80 \text{ MW}$ at $0.8$ power factor lagging. Determine the required MVAR rating and capacitance per phase of a delta-connected shunt capacitor bank to elevate the load power factor to $0.95$ lagging.

#### Solution:
1. **Load Active Power ($P$):** $P = 80 \text{ MW}$.
2. **Initial Reactive Power ($Q_1$ at $\cos\phi_1 = 0.8$):**
   - $\phi_1 = \arccos(0.8) = 36.87^\circ \implies \tan\phi_1 = 0.75$.

$$Q_1 = P \tan\phi_1 = 80 \times 0.75 = 60 \text{ MVAR}$$

3. **Target Reactive Power ($Q_2$ at $\cos\phi_2 = 0.95$):**
   - $\phi_2 = \arccos(0.95) = 18.19^\circ \implies \tan\phi_2 = 0.32868$.

$$Q_2 = P \tan\phi_2 = 80 \times 0.32868 = 26.295 \text{ MVAR}$$

4. **Required Shunt Capacitor Bank MVAR ($Q_c$):**

$$Q_c = Q_1 - Q_2 = 60 - 26.295 = 33.705 \text{ MVAR}$$

5. **Capacitance Per Phase for Delta Connection ($V_{C,phase} = V_{line} = 132 \text{ kV}$):**

$$Q_{c,phase} = \frac{33.705 \text{ MVAR}}{3} = 11.235 \text{ MVAR} = 11.235 \times 10^6 \text{ VAR}$$

$$Q_{c,phase} = \omega C_\Delta V_{line}^2 \implies C_\Delta = \frac{Q_{c,phase}}{2 \pi f V_{line}^2}$$

$$C_\Delta = \frac{11.235 \times 10^6}{2 \pi \times 50 \times (132,000)^2} = \frac{11.235 \times 10^6}{314.159 \times 1.7424 \times 10^{10}} = \frac{11.235 \times 10^6}{5.474 \times 10^{12}} = 2.052 \times 10^{-6} \text{ F} = 2.052 \, \mu\text{F}$$

**Answer:** Required Capacitor Rating $= 33.705 \text{ MVAR}$, Delta Capacitance $= 2.052 \, \mu\text{F/phase}$.

---

### Problem 11: Unit Commitment Dynamic Programming State Decision
**Question:** A power system has two units available for single-hour commitment.
- Unit 1: $P_{1,\min} = 100 \text{ MW}, P_{1,\max} = 600 \text{ MW}$, Fuel cost $C_1(P_1) = 200 + 10 P_1 + 0.005 P_1^2 \text{ \$/h}$.
- Unit 2: $P_{2,\min} = 50 \text{ MW}, P_{2,\max} = 400 \text{ MW}$, Fuel cost $C_2(P_2) = 150 + 13 P_2 + 0.01 P_2^2 \text{ \$/h}$.
Start-up cost for Unit 2 is $\$300$. Load demand for the hour is $P_D = 450 \text{ MW}$.
Compare two candidate commitment states:
- **State A:** Only Unit 1 ON (1, 0).
- **State B:** Both Unit 1 & Unit 2 ON (1, 1).
Determine which state yields lower total operating cost for this hour (assuming Unit 2 was previously OFF).

#### Solution:
1. **Evaluate State A: Only Unit 1 ON (1, 0)**
   - Capacity check: $P_{1,\max} = 600 \ge 450 \text{ MW}$ (Feasible).
   - Generator 1 supplies full $P_1 = 450 \text{ MW}$.

$$C_{fuel,A} = 200 + 10(450) + 0.005(450)^2 = 200 + 4500 + 0.005(202,500) = 4700 + 1012.5 = \$5712.50 / \text{h}$$

   - Start-up cost $= \$0$. Total cost for State A $= \$5712.50$.

2. **Evaluate State B: Both Units ON (1, 1)**
   - Capacity check: $P_{1,\max} + P_{2,\max} = 1000 \ge 450 \text{ MW}$ (Feasible).
   - Perform Economic Dispatch between Unit 1 and Unit 2 for $P_D = 450 \text{ MW}$:

$$\frac{dC_1}{dP_1} = 10 + 0.010 P_1 = \lambda \implies P_1 = \frac{\lambda - 10}{0.010}$$

$$\frac{dC_2}{dP_2} = 13 + 0.020 P_2 = \lambda \implies P_2 = \frac{\lambda - 13}{0.020}$$

   - Power balance:

$$\frac{\lambda - 10}{0.010} + \frac{\lambda - 13}{0.020} = 450 \implies 100(\lambda - 10) + 50(\lambda - 13) = 450$$

$$150 \lambda - 1000 - 650 = 450 \implies 150 \lambda = 2100 \implies \lambda = \$14.00 / \text{MWh}$$

   - Generator outputs:

$$P_1 = \frac{14 - 10}{0.010} = 400 \text{ MW}$$

$$P_2 = \frac{14 - 13}{0.020} = 50 \text{ MW} \quad (\text{Equal to } P_{2,\min}, \text{valid})$$

   - Fuel costs:

$$C_1(400) = 200 + 10(400) + 0.005(400)^2 = 200 + 4000 + 800 = \$5000$$

$$C_2(50) = 150 + 13(50) + 0.01(50)^2 = 150 + 650 + 25 = \$825$$

   - Total Fuel Cost $C_{fuel,B} = 5000 + 825 = \$5825.00$.
   - Add Start-up cost for Unit 2 $= \$300$.
   - Total cost for State B $= 5825 + 300 = \$6125.00$.

3. **Comparison:**
   - State A Total Cost $= \$5712.50$.
   - State B Total Cost $= \$6125.00$.

**Answer:** **State A (Only Unit 1 ON)** is optimal, saving $\$412.50$ for this hour.

---

### Problem 12: STATCOM Reactive Current Injection
**Question:** A STATCOM is connected to a $33 \text{ kV}$ bus via a coupling transformer with leakage reactance $X = 1.2 \, \Omega$. The bus voltage drops to $V = 0.90 \text{ pu}$ ($29.7 \text{ kV}$ line-to-line). If the STATCOM internal inverter voltage is boosted to $V_i = 1.15 \text{ pu}$ ($37.95 \text{ kV}$ line-to-line) with phase angle $\delta = 0^\circ$, calculate:
1. Per-phase reactive current injected into the grid.
2. Total 3-phase reactive power (MVAR) injected by the STATCOM.

#### Solution:
1. **Convert Voltages to Phase Values:**

$$V_{phase} = \frac{29,700}{\sqrt{3}} = 17,147.3 \text{ V}$$

$$V_{i,phase} = \frac{37,950}{\sqrt{3}} = 21,910.4 \text{ V}$$

2. **Calculate Reactive Current Injected ($I_q$):**

$$I_q = \frac{V_{i,phase} - V_{phase}}{X} = \frac{21,910.4 - 17,147.3}{1.2} = \frac{4763.1 \text{ V}}{1.2 \, \Omega} = 3969.25 \text{ A} \quad (\text{Capacitive Leading})$$

3. **Calculate Total 3-Phase Reactive Power ($Q_{3\phi}$):**

$$Q_{3\phi} = 3 \times V_{phase} \times I_q = 3 \times 17,147.3 \text{ V} \times 3969.25 \text{ A} = 204,189,450 \text{ VAR} = 204.19 \text{ MVAR}$$

**Answer:** Injected Reactive Current $= 3969.25 \text{ A}$, Reactive Power $= 204.19 \text{ MVAR}$ (Capacitive).
