# EE3701: Electrical Machine Design — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3701  
**Course Title:** Electrical Machine Design  
**Target Audience:** Advanced Undergraduate Electrical Engineering Students  
**Prerequisites:** DC Machines & Transformers (EE2021), AC Rotating Machines (EE2051), Electromagnetic Field Theory

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Apply first-principles electromagnetic and thermal principles** to size magnetic circuits, conductors, and insulation systems.
2. **Derive output equations** and determine core, armature, and winding dimensions for transformers, DC machines, induction motors, and synchronous machines.
3. **Calculate magnetic circuit parameters**, MMF requirement, flux leakage, slot geometries, and temperature rise in machine enclosures.
4. **Evaluate the trade-offs** between specific electric loading ($q$) and specific magnetic loading ($B_{av}$) regarding efficiency, power factor, thermal limits, and material costs.
5. **Formulate computer-aided design (CAD)** optimization routines for transformer tank cooling tubes, induction motor air-gap length, and synchronous machine Short Circuit Ratio (SCR).

---

# Unit 1: Principles of Electrical Machine Design & Thermal Rating

## 1.1 Limitations in Machine Design & Specific Loadings

Electrical machine design involves balancing electrical, magnetic, thermal, mechanical, and economic constraints:

1. **Thermal Limit (Temperature Rise):** Insulation degradation governed by Arrhenius rate law.
2. **Magnetic Saturation Limit:** $B_{max} \approx 1.6 \text{ to } 1.8\text{ T}$ in silicon steel.
3. **Voltage & Insulating Limits:** Dielectric breakdown strength of enamel, mica, and Nomex.
4. **Mechanical Stress Limit:** Centrifugal forces on rotor windings and shaft deflection.

### Specific Loadings

1. **Specific Magnetic Loading ($B_{av}$):** The average flux density over the total air-gap surface area of the machine:
   $$B_{av} = \frac{p \Phi}{\pi D L}$$
   where $p$ = number of poles, $\Phi$ = flux per pole (Wb), $D$ = armature diameter (m), $L$ = core length (m).

2. **Specific Electric Loading ($q$):** The total ampere-conductors per meter of armature periphery:
   $$q = \frac{I_z Z}{\pi D}$$
   where $I_z$ = current in each armature conductor, $Z$ = total number of armature conductors.

```
                  +-------------------------------------------------+
                  |          SPECIFIC LOADINGS SELECTION            |
                  +------------------------+------------------------+
                                           |
             +-----------------------------+-----------------------------+
             |                                                           |
   [High B_av (Magnetic Loading)]                              [High q (Electric Loading)]
   - Reduces Core Dimensions (D, L)                            - Increases Output kVA for given D, L
   - Increases Core Loss (P_c proportional to B^2)             - Increases Copper Loss (I^2 R)
   - Requires High Magnetizing MMF                             - Elevates Stator/Rotor Temperature Rise
```

---

## 1.2 Thermal Rating & Heat Dissipation Newton's Law

The thermal dynamic equation governing machine temperature rise $\theta(t)$ above ambient:

$$P_{\text{loss}} dt = G C_p d\theta + S h \theta dt$$

where:
- $P_{\text{loss}}$ = Total power loss (W)
- $G$ = Weight of machine (kg)
- $C_p$ = Specific heat capacity ($\text{J/kg}\cdot^\circ\text{C}$)
- $S$ = Heat dissipating surface area ($\text{m}^2$)
- $h$ = Heat transfer coefficient ($\text{W/m}^2\cdot^\circ\text{C}$)

Solving the differential equation yields the heating transient response:

$$\theta(t) = \theta_m \left( 1 - e^{-t/\tau_h} \right)$$

where:
- Maximum steady-state temperature rise: $\theta_m = \frac{P_{\text{loss}}}{S h}$
- Heating thermal time constant: $\tau_h = \frac{G C_p}{S h}$

```
  Temperature Rise theta
        ^
  theta_m |-------------------------------------------- (Steady State Limit)
          |                                   /
          |                            . - '
          |                      . - '
          |                . - '
          |          . - '  <-- theta(t) = theta_m (1 - e^(-t / tau_h))
          |    . - '
          +---------------------------------------------> Time (t)
```

---

# Unit 2: Design of Transformers

## 2.1 Output Equation of Single-Phase & Three-Phase Transformers

For a 1-phase transformer, the induced EMF per turn is:

$$E_t = 4.44 f \Phi_m$$

The rating in kVA ($Q$) is given by:

$$Q = E_1 I_1 \times 10^{-3} = (4.44 f \Phi_m N_1) I_1 \times 10^{-3}$$

Total window area $A_w$ accommodates primary and secondary copper conductors:

$$A_w K_w = 2 N_1 a_1 + 2 N_2 a_2 = \frac{2 N_1 I_1}{\delta} + \frac{2 N_2 I_2}{\delta} = \frac{4 N_1 I_1}{\delta}$$

where $K_w$ is the window space factor and $\delta$ is the current density ($\text{A/mm}^2$).

Substituting $N_1 I_1 = \frac{A_w K_w \delta}{4}$:

$$Q = 4.44 f \Phi_m \left( \frac{A_w K_w \delta}{4} \right) \times 10^{-3} = 1.11 f \Phi_m A_w K_w \delta \times 10^{-3}$$

Expressing $\Phi_m = B_m A_i$ (where $A_i$ is net iron area):

$$Q = 1.11 f B_m A_i A_w K_w \delta \times 10^{-3} \quad (\text{1-Phase Output Equation})$$

For a **3-Phase Transformer**:

$$Q = 3.33 f B_m A_i A_w K_w \delta \times 10^{-3} \quad (\text{3-Phase Output Equation})$$

```
                   +-------------------+
                   |   TRANSFORMER     |
                   |   WINDOW AREA     |
                   +---------+---------+
                             |
             +---------------+---------------+
             |                               |
     Primary Winding                 Secondary Winding
    (N_1 turns, Area a_1)           (N_2 turns, Area a_2)
             |                               |
             +---------------+---------------+
                             |
                             v
           Total Window Area A_w = Copper Area / K_w
```

---

## 2.2 Solved Numerical Problem: Single-Phase Core-Type Transformer Design

**Problem:** Calculate the main dimensions ($A_i, A_w$, core diameter $d$, frame height $H$, frame distance $W$) for a $100\text{ kVA}, 6600/400\text{ V}, 50\text{ Hz}$ single-phase core-type transformer.
Given data:
- EMF per turn $E_t = 10\text{ V}$
- Maximum flux density $B_m = 1.25\text{ T}$
- Current density $\delta = 2.5\text{ A/mm}^2$
- Window space factor $K_w = 0.3$
- Stacking factor $K_s = 0.9$
- Square core cross-section ($A_i = 0.58 d^2$, gross core area $A_g = \frac{A_i}{K_s}$, circumscribing circle diameter $d$)
- Ratio of window height to window width $H_w / W_w = 3.0$

### Solution:

#### 1. Net Iron Cross-Sectional Area ($A_i$):
$$E_t = 4.44 f \Phi_m \implies \Phi_m = \frac{E_t}{4.44 f} = \frac{10}{4.44 \times 50} = \frac{10}{222} = 0.045045\text{ Wb}$$
$$A_i = \frac{\Phi_m}{B_m} = \frac{0.045045}{1.25} = 0.036036\text{ m}^2 = 360.36\text{ cm}^2$$

#### 2. Core Circumscribing Diameter ($d$):
For a square core, $A_i = 0.58 d^2$:
$$d = \sqrt{\frac{A_i}{0.58}} = \sqrt{\frac{0.036036}{0.58}} = \sqrt{0.06213} = 0.2492\text{ m} \approx 250\text{ mm}$$

#### 3. Window Area ($A_w$):
Using output equation:
$$Q = 1.11 f B_m A_i A_w K_w \delta \times 10^{-3}$$
$$100 = 1.11 \times 50 \times 1.25 \times 0.036036 \times A_w \times 0.3 \times (2.5 \times 10^6) \times 10^{-3}$$
$$100 = 1.875 \times 0.3 \times 2500 \times 0.036036 \times A_w = 1.875 \times 750 \times 0.036036 \times A_w = 50.675 \cdot A_w$$
$$A_w = \frac{100}{50.675} = 0.01973\text{ m}^2 = 197.3\text{ cm}^2$$

#### 4. Window Height ($H_w$) and Width ($W_w$):
$$A_w = H_w \times W_w = (3 W_w) \times W_w = 3 W_w^2 \implies W_w = \sqrt{\frac{0.01973}{3}} = 0.0811\text{ m} = 81.1\text{ mm}$$
$$H_w = 3 W_w = 3 \times 81.1 = 243.3\text{ mm}$$

#### 5. Overall Dimensions:
Distance between core centers $D_c = d + W_w = 249.2 + 81.1 = 330.3\text{ mm}$.
Overall Frame Height $H = H_w + 2 a = 243.3 + 2(176.2) = 595.7\text{ mm}$ (where side of square core $a = \sqrt{A_g} = \sqrt{0.036036/0.9} = 0.2\text{ m} = 200\text{ mm}$).
Overall Frame Width $W = D_c + a = 330.3 + 200 = 530.3\text{ mm}$.

---

# Unit 3: Design of DC Machines

## 3.1 Main Dimensions & Output Equation

The power developed in armature of a DC generator:

$$P_{a} = E_a I_a \times 10^{-3} \quad (\text{kW})$$

Induced EMF $E_a = \frac{\Phi Z N P}{60 A}$ and total armature current $I_a = A \cdot I_z$.

$$P_{a} = \left( \frac{\Phi Z N P}{60 A} \right) (A I_z) \times 10^{-3} = \left( P \Phi \right) (Z I_z) \frac{N}{60} \times 10^{-3}$$

Substituting specific magnetic loading $P \Phi = B_{av} \pi D L$ and specific electric loading $Z I_z = q \pi D$:

$$P_{a} = (B_{av} \pi D L) (q \pi D) \frac{N}{60} \times 10^{-3} = \left( \frac{\pi^2}{60} B_{av} q \times 10^{-3} \right) D^2 L N$$

$$P_{a} = C_0 D^2 L N \quad (\text{DC Machine Output Equation})$$

where Output Coefficient $C_0$:

$$C_0 = \frac{\pi^2}{60} B_{av} q \times 10^{-3} \approx 0.164 B_{av} q \times 10^{-3} \quad (\text{kW / m}^3\text{-rpm})$$

```
  D^2 L Volume = P_a / (C_0 * N)
```

---

# Unit 4: Design of Three-Phase Induction Motors

## 4.1 Air-Gap Length Calculation ($l_g$)

The length of the air gap $l_g$ is crucial:
- **Small $l_g$:** Decreases magnetizing current $I_m$, improves power factor $\cos\phi$.
- **Too Small $l_g$:** Increases zig-zag leakage flux, pulsation losses, and noise.

Empirical formula for 3-phase induction motor air-gap length:

$$l_g = 0.2 + 2 \sqrt{D \cdot L} \quad (\text{mm})$$

where $D$ and $L$ are in meters.

```
               +-----------------------------------+
               |        INDUCTION MOTOR AIR GAP    |
               +-----------------+-----------------+
                                 |
         +-----------------------+-----------------------+
         |                                               |
 [Air Gap Too Small]                             [Air Gap Too Large]
 - Low Magnetizing Current (High cos phi)        - Large Magnetizing Current (Low cos phi)
 - High Pulsation Losses & Noise                 - Low Overload Capacity
 - Mechanical Rubbing Risk                       - High Stator Leakage Reactance
```

---

# Unit 5: Design of Synchronous Machines

## 5.1 Short Circuit Ratio (SCR) & Machine Performance

Short Circuit Ratio is defined as:

$$\text{SCR} = \frac{I_{f0}}{I_{fs}}$$

where:
- $I_{f0}$ = Field current required to produce rated open-circuit voltage at rated speed.
- $I_{fs}$ = Field current required to produce rated short-circuit armature current at rated speed.

$$\text{SCR} \approx \frac{1}{X_d \text{ (p.u.)}}$$

```
               +-----------------------------------+
               |      SHORT CIRCUIT RATIO (SCR)    |
               +-----------------+-----------------+
                                 |
         +-----------------------+-----------------------+
         |                                               |
 [High SCR (0.9 - 1.2)]                         [Low SCR (0.5 - 0.7)]
 - Larger Air Gap Length                         - Smaller Air Gap Length
 - Higher Dynamic Stability Limit                - Lower Dynamic Stability Limit
 - Better Voltage Regulation                     - Poor Voltage Regulation
 - Heavier & More Expensive                      - Compact & Cheaper
```

---

## Comprehensive Machine Design Parameters Comparison Table

| Parameter | Single-Phase Transformer | DC Machine | 3-Phase Induction Motor | Synchronous Generator |
| :--- | :--- | :--- | :--- | :--- |
| **Output Equation** | $Q = 1.11 f B_m A_i A_w K_w \delta \times 10^{-3}$ | $P_a = C_0 D^2 L N$ | $Q = C_0 D^2 L n_s$ | $Q = 1.11 k_{w} B_{av} q D^2 L n_s \times 10^{-3}$ |
| **Output Coeff ($C_0$)**| N/A | $\frac{\pi^2}{60} B_{av} q \times 10^{-3}$ | $11 k_{ws} B_{av} q \times 10^{-3}$ | $11 k_{ws} B_{av} q \times 10^{-3}$ |
| **Specific Magnetic ($B_{av}$)**| $1.1 - 1.5\text{ T}$ | $0.4 - 0.7\text{ T}$ | $0.35 - 0.6\text{ T}$ | $0.5 - 0.75\text{ T}$ |
| **Specific Electric ($q$)**| N/A | $15,000 - 50,000\text{ ac/m}$ | $10,000 - 45,000\text{ ac/m}$ | $20,000 - 65,000\text{ ac/m}$ |
| **Primary Design Limit**| Thermal & Core Saturation | Commutation & Saturation | Power Factor & Air-Gap | SCR & Transient Stability |
