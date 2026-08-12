# EE2021: DC Machines and Transformers — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites

EE2021 is a core course in Electrical Engineering dedicated to static and dynamic electromagnetic energy conversion devices. This document provides rigorous academic notes, analytical derivations, equivalent circuit modeling, and solved numerical problems for DC Machines and Transformers.

---

# MODULE 1: Magnetic Circuits, Electromechanical Energy Conversion & DC Machines

## 1.1 Review of Magnetic Circuits

### 1.1.1 Fundamental Quantities & Governing Laws

A magnetic circuit is a closed path through which magnetic flux $\Phi$ flows. It is governed by laws analogous to electric circuits:

$$\text{Magnetomotive Force (MMF)}, \mathcal{F} = N \cdot I \quad [\text{Ampere-turns, AT}]$$

$$\text{Reluctance}, \mathcal{R} = \frac{l}{\mu A} = \frac{l}{\mu_0 \mu_r A} \quad [\text{AT/Wb}]$$

$$\text{Magnetic Flux}, \Phi = \frac{\mathcal{F}}{\mathcal{R}} = \frac{N I}{\mathcal{R}} \quad [\text{Weber, Wb}]$$

$$\text{Magnetic Flux Density}, B = \frac{\Phi}{A} \quad [\text{Tesla, T}]$$

$$\text{Magnetic Field Intensity}, H = \frac{N I}{l} \quad [\text{AT/m}]$$

#### Ohm's Law Analogy for Magnetic Circuits

| Electric Circuit Quantity | Symbol / Formula | Magnetic Circuit Quantity | Symbol / Formula |
| :--- | :--- | :--- | :--- |
| Electromotive Force (EMF) | $E$ [V] | Magnetomotive Force (MMF) | $\mathcal{F} = N I$ [AT] |
| Current | $I = \frac{E}{R}$ [A] | Flux | $\Phi = \frac{\mathcal{F}}{\mathcal{R}}$ [Wb] |
| Resistance | $R = \frac{\rho l}{A} = \frac{l}{\sigma A}$ [$\Omega$] | Reluctance | $\mathcal{R} = \frac{l}{\mu A}$ [AT/Wb] |
| Conductance | $G = \frac{1}{R}$ [S] | Permeance | $\mathcal{P} = \frac{1}{\mathcal{R}}$ [Wb/AT] |
| Current Density | $J = \frac{I}{A}$ [A/m$^2$] | Flux Density | $B = \frac{\Phi}{A}$ [T] |
| Conductivity | $\sigma$ [S/m] | Permeability | $\mu = \mu_0 \mu_r$ [H/m] |

```
                       AMPÈRE'S CIRCLE LAW IN CORE WITH AIR GAP
           +-------------------------------------------------------+
           |                       Ferromagnetic Core               |
           |                       (Permeability mu = mu0 * mur)    |
           |    +---------------------------------------------+    |
           |    |                                             |    |
       (N  |    |                                             |    |
     turns)|||  |                                             |    |
       I   |||  |               Flux Phi ->                   |    |
      ---> |||  |                                             |    |
           |    |                                             |    |
           |    +---------------------------------------------+    |
           |       <------------- Core Length lc ------------->    |
           +--------------------------+  +-------------------------+
                                      |  | Air Gap lg
                                      +--+
```

### 1.1.2 B-H Curve, Saturation, Hysteresis, and Eddy Currents

#### Ferromagnetic Saturation
In ferromagnetic materials (iron, steel, CRGO), the relationship between $B$ and $H$ is non-linear. Beyond a knee point (typically $1.4\text{ T} - 1.8\text{ T}$), domain alignment reaches maximum capacity, and relative permeability $\mu_r = \frac{1}{\mu_0}\frac{dB}{dH}$ drops sharply toward 1.

#### Hysteresis Loss
When magnetic domains lag behind the applied magnetizing force $H$, energy is dissipated as heat per magnetization cycle. Steinmetz's empirical equation models this loss:

$$P_h = k_h \cdot f \cdot B_m^n \quad [\text{W/m}^3 \text{ or W}]$$

where:
- $k_h$ = Steinmetz hysteresis coefficient (material dependent, typically $100-250 \text{ J/m}^3$)
- $f$ = frequency of magnetic reversals [Hz]
- $B_m$ = peak flux density [T]
- $n$ = Steinmetz exponent ($1.5 \le n \le 2.5$, typically taken as $1.6$ for silicon steel at $B_m < 1.2\text{ T}$, and $2.0$ for high flux densities).

#### Eddy Current Loss
Time-varying magnetic flux induces circulating currents (eddy currents) within the conductive magnetic core according to Faraday's Law ($e = -N \frac{d\Phi}{dt}$). The eddy current loss per unit volume is:

$$P_e = k_e \cdot f^2 \cdot B_m^2 \cdot t^2 \quad [\text{W/m}^3 \text{ or W}]$$

where:
- $k_e = \frac{\pi^2 \sigma}{6}$ (for thin sheets)
- $\sigma$ = electrical conductivity of the core material
- $t$ = thickness of individual core laminations [m]

To minimize $P_e$, cores are built using thin insulated laminations ($0.35\text{ mm} - 0.5\text{ mm}$ for $50\text{ Hz}$ devices) made of silicon steel ($3-4.5\%$ Si to increase resistivity $\rho$).

---

## 1.2 Principles of Electromechanical Energy Conversion

Electromechanical energy conversion takes place through the medium of a coupling magnetic field.

```
+--------------------+        +---------------------+        +--------------------+
| Electrical Energy  |  <==>  |  Stored Field       |  <==>  | Mechanical Energy  |
| Input/Output       |        |  Energy (W_field)   |        | Input/Output       |
| (e * i * dt)       |        +---------------------+        | (F * dx or T * dtheta)|
+--------------------+                   ||                  +--------------------+
                                         \/
                                  +--------------+
                                  | Thermal Loss |
                                  | (i^2 R, P_e) |
                                  +--------------+
```

### 1.2.1 Energy Balance Equation

For an electromagnetic system undergoing a differential displacement $dx$:

$$dW_{elec} = dW_{field} + dW_{mech} + dW_{loss}$$

Assuming lossless magnetic coupling ($dW_{loss}$ separated into electrical resistance and mechanical friction):

$$e \cdot i \cdot dt = dW_{field} + F_{e} \cdot dx$$

Since Faraday's Law states $e = \frac{d\lambda}{dt}$ (where $\lambda = N \Phi$ is flux linkage):

$$i \cdot d\lambda = dW_{field} + F_{e} \cdot dx$$

### 1.2.2 Field Energy ($W_{field}$) and Co-Energy ($W_{field}'$)

1. **Field Energy ($W_{field}$)**: Expressed in terms of flux linkage $\lambda$ as the independent variable:

$$W_{field}(\lambda, x) = \int_{0}^{\lambda} i(\lambda', x) \, d\lambda'$$

For a linear magnetic system where $\lambda = L(x) \cdot i$:

$$W_{field}(\lambda, x) = \int_{0}^{\lambda} \frac{\lambda'}{L(x)} \, d\lambda' = \frac{1}{2} \frac{\lambda^2}{L(x)} = \frac{1}{2} L(x) i^2$$

2. **Co-Energy ($W_{field}'$)**: Defined via a Legendre transformation to use current $i$ as the independent variable:

$$W_{field}'(i, x) = i \cdot \lambda - W_{field}(\lambda, x) = \int_{0}^{i} \lambda(i', x) \, di'$$

For a linear magnetic system ($\lambda = L(x) \cdot i$):

$$W_{field}'(i, x) = \int_{0}^{i} L(x) i' \, di' = \frac{1}{2} L(x) i^2$$

```
   Flux Linkage (\lambda)
        ^
        |           /|
   \lambda_1 +--------/ |
        |       /  | <--- Field Energy W_field = \int i d\lambda
        |      /   |
        |     /    |
        |    /     |
        |   /      | <--- Co-Energy W_field' = \int \lambda di
        |  /       |
        +--+-------+---------> Current (i)
           0       i_1
```

### 1.2.3 Electromagnetic Force and Torque Derivation

Taking the total differential of field energy $W_{field}(\lambda, x)$:

$$dW_{field}(\lambda, x) = \frac{\partial W_{field}}{\partial \lambda} d\lambda + \frac{\partial W_{field}}{\partial x} dx$$

Comparing with $dW_{field} = i \, d\lambda - F_e \, dx$:

$$\left. F_e = -\frac{\partial W_{field}(\lambda, x)}{\partial x} \right|_{\lambda = \text{const}}$$

Alternatively, using Co-Energy $W_{field}'(i, x)$:

$$\left. F_e = +\frac{\partial W_{field}'(i, x)}{\partial x} \right|_{i = \text{const}}$$

For rotational systems with angular displacement $\theta$:

$$\left. T_e = -\frac{\partial W_{field}(\lambda, \theta)}{\partial \theta} \right|_{\lambda = \text{const}} = +\left. \frac{\partial W_{field}'(i, \theta)}{\partial \theta} \right|_{i = \text{const}}$$

For linear systems with constant inductance $L(\theta)$:

$$T_e = \frac{1}{2} i^2 \frac{dL(\theta)}{d\theta}$$

---

## 1.3 Construction of DC Machines

A direct current (DC) machine operates either as a generator converting mechanical power to DC electrical power, or as a motor converting DC electrical power to mechanical torque.

```
                  CROSS-SECTIONAL VIEW OF A 4-POLE DC MACHINE
                  
                             +-------------------+
                          /    YOKE (Outer Frame)   \
                        /                             \
                       /   +-----------------------+   \
                      /    |     MAIN POLE (N)     |    \
                     |     +-------+       +-------+     |
                     |             | POLE  |             |
                     | INTERPOLE   | SHOE  |   INTERPOLE |
                     |    (s)      +-------+      (n)    |
                     |   +---+                   +---+   |
                     |   |   |     ARMATURE      |   |   |
                     |   +---+      CORE         +---+   |
                     |            /  (S)  \              |
                     |           |   (O)   |             |
                     |           |  SHAFT  |             |
                     |            \       /              |
                     |   +---+                   +---+   |
                     |   |   |                   |   |   |
                     |   +---+     MAIN POLE     +---+   |
                     |             +-------+             |
                     |             | POLE  |             |
                     \             | SHOE  |            /
                      \    +-------+ (S)   +-------+   /
                       \   |                       |  /
                        \  +-----------------------+ /
                          \                         /
                             +-------------------+
```

### Component Functions & Material Selection

1. **Yoke (Outer Frame)**: Provides mechanical support to the main poles and interpoles, and completes the magnetic flux return path. Made of cast iron (for smaller machines) or cast steel / fabricated rolled steel (for large machines).
2. **Main Pole Core & Pole Shoes**: Pole core carries field windings; pole shoe spreads flux over the air gap to reduce reluctance and support the field coils. Made of laminated high-grade steel stampings ($0.5-1.0\text{ mm}$) bolted to the yoke.
3. **Field Winding (Exciting Coils)**: Magnetizes main poles to create air-gap flux $\Phi$. Made of copper wire (shunt field: many turns of fine wire; series field: few turns of thick wire).
4. **Armature Core**: Key rotating magnetic path; slots carry armature conductors. Constructed from slotted, insulated silicon steel laminations ($0.35-0.5\text{ mm}$ thick) to suppress eddy currents. Axial cooling ducts are included.
5. **Armature Winding**: Insulated copper conductors arranged in slots. Connected to commutator bars.
6. **Commutator**: Segmented cylinder of hard-drawn copper bars insulated from each other and shaft by V-rings of high-grade mica ($0.6-0.8\text{ mm}$). Functions as a mechanical rectifier (Generator: AC induced voltage $\to$ DC terminal voltage; Motor: DC supply $\to$ alternating current in armature coils).
7. **Brushes & Brush Holders**: Carbon / electrographite / copper-graphite blocks housed in spring-loaded box holders to collect/inject current from/to the rotating commutator.

---

## 1.4 Armature Windings: Lap vs. Wave Windings

Armature conductors are grouped into coils, inserted in slots, and terminated at commutator bars.

### Key Terminology
- **Front Pitch ($Y_f$)**: Distance in conductor element numbers between two sides of a coil at the front (commutator) end.
- **Back Pitch ($Y_b$)**: Distance in conductor element numbers between two sides of a coil at the back end. Across a pole pitch $\tau_p = \frac{Z}{P}$.
- **Resultant Pitch ($Y$)**: Distance between the start of one coil and the start of the next coil.
- **Commutator Pitch ($Y_c$)**: Distance between commutator segments to which the two ends of a coil are connected.

```
       LAP WINDING (Simplex)                       WAVE WINDING (Simplex)
   Coil 1   Coil 2                             Coil 1           Coil 2
    +---+    +---+                              +---+            +---+
   /     \  /     \                            /     \          /     \
  |   |   ||   |   |                          |   |   |        |   |   |
  |   |   ||   |   |                          |   |   |        |   |   |
  +---+---+  +---+--                          +---+---+        +---+---+
   |     |    |   |                            |     \          /     |
   |     +----+   |                            |      +--------+      |
  [ 1 ] [ 2 ] [ 3 ] Segments                  [ 1 ] [ Segment ] [ Y_c ] Segments
     Y_c = 1                                     Y_c = (C +/- 1) / (P/2)
```

### 1.4.1 Simplex & Multiplex Lap Windings
In lap windings, coil ends loop back to adjacent commutator bars.
- Commutator Pitch: $Y_c = \pm m$ ($m=1$ for simplex, $m=2$ for duplex).
- Number of Parallel Paths ($A$): 
  $$A = m \cdot P$$
  For simplex lap ($m=1$), $A = P$.
- Application: High current, low voltage applications (e.g., plating generators, starter motors).

#### Equalizer Rings in Lap Windings
Due to air-gap non-uniformity or magnetic asymmetry, induced EMFs in parallel paths of a lap winding may differ, causing heavy internal circulating currents through carbon brushes. **Equalizer rings** (low-resistance copper bands) connect points of equal potential (separated by $2 \tau_p = \frac{2 Z}{P}$) to bypass brushes and equalize flux.

### 1.4.2 Simplex & Multiplex Wave Windings
In wave windings, coils progress forward around the armature perimeter in a wave shape.
- Commutator Pitch: 
  $$Y_c = \frac{C \pm 1}{P/2}$$
  where $C$ is total commutator segments.
- Number of Parallel Paths ($A$):
  $$A = 2 \cdot m$$
  For simplex wave ($m=1$), $A = 2$ regardless of number of poles $P$.
- Application: High voltage, low current applications.

#### Dummy Coils in Wave Windings
When the combination of slots, conductors, and poles does not yield an integer $Y_c = \frac{C \pm 1}{P/2}$, a **dummy coil** (a physically placed coil that is re-insulated and electrically isolated/shorted) is placed in slots to maintain mechanical armature rotor balance without participating in electrical circuit paths.

### 1.4.3 Comparison Matrix

| Property | Lap Winding | Wave Winding |
| :--- | :--- | :--- |
| Parallel Paths ($A$) | $A = P$ (Simplex) | $A = 2$ (Simplex) |
| Commutator Pitch ($Y_c$) | $Y_c = \pm 1$ | $Y_c = \frac{C \pm 1}{P/2}$ |
| Current Capacity | High ($I_a = A \cdot I_{path} = P \cdot I_{path}$) | Low ($I_a = 2 \cdot I_{path}$) |
| Voltage Rating | Low ($E_g \propto \frac{Z}{P}$) | High ($E_g \propto \frac{Z}{2}$) |
| Equalizer Rings | Required for $P > 2$ | Not required |
| Dummy Coils | Rarely required | Used when $Y_c$ equation fails |
| Slot Fill Efficiency | Moderate | High |

---

## 1.5 Derivation of EMF & Torque Equations

### 1.5.1 Induced EMF Equation ($E_g$)

Let:
- $P$ = Number of main magnetic poles
- $\Phi$ = Useful flux per pole [Wb]
- $Z$ = Total number of armature conductors
- $N$ = Armature rotation speed in Revolutions Per Minute (RPM)
- $A$ = Number of parallel paths ($A=P$ for lap, $A=2$ for wave)

Flux cut by one armature conductor in one complete revolution ($t = \frac{60}{N}$ sec):

$$\Delta \Phi = P \cdot \Phi \quad [\text{Wb}]$$

Time taken for one revolution:

$$\Delta t = \frac{60}{N} \quad [\text{seconds}]$$

According to Faraday's Law of Electromagnetic Induction, average EMF induced in a single conductor:

$$e_{cond} = \frac{\Delta \Phi}{\Delta t} = \frac{P \cdot \Phi}{\frac{60}{N}} = \frac{\Phi P N}{60} \quad [\text{Volts}]$$

Total armature conductors are divided into $A$ parallel paths. Conductors connected in series per path = $\frac{Z}{A}$.
Total generated EMF across machine terminals:

$$E_g = e_{cond} \times \left(\frac{Z}{A}\right) = \frac{\Phi Z N P}{60 A} \quad [\text{Volts}]$$

Expressing in angular speed $\omega_m = \frac{2 \pi N}{60}$ [rad/s]:

$$E_g = \left( \frac{P Z}{2 \pi A} \right) \Phi \omega_m = K_a \Phi \omega_m$$

where machine constant:

$$K_a = \frac{P Z}{2 \pi A}$$

---

### 1.5.2 Electromagnetic Torque Equation ($T_e$)

Electromagnetic developed power in armature $P_e$ equals mechanical developed torque $T_e$ times angular speed $\omega_m$:

$$P_e = E_g \cdot I_a = T_e \cdot \omega_m$$

Substitute $E_g = K_a \Phi \omega_m$:

$$(K_a \Phi \omega_m) \cdot I_a = T_e \cdot \omega_m$$

Canceling $\omega_m$:

$$T_e = K_a \Phi I_a = \left( \frac{P Z}{2 \pi A} \right) \Phi I_a \quad [\text{N}\cdot\text{m}]$$

Alternatively, in RPM terms:

$$T_e = \frac{E_g I_a}{\omega_m} = \frac{E_g I_a}{\frac{2 \pi N}{60}} = \frac{60}{2 \pi} \frac{E_g I_a}{N} \approx 9.55 \frac{E_g I_a}{N} \quad [\text{N}\cdot\text{m}]$$

---

## 1.6 Armature Reaction & Mitigation Techniques

Armature reaction is the effect of the magnetic field produced by armature conductor current ($I_a$) on the main pole magnetic flux ($\Phi$).

```
1. Main Field Flux Only              2. Armature Field Flux Only          3. Resultant Combined Field
   (GNA & MNA Align)                    (Cross-Magnetizing)                  (MNA shifts by angle theta)
   +---------------+                    +---------------+                    +---------------+
   | N           S |                    |       |       |                    | N  \        S |
   |               |                    |      \|/      |                    |     \         |
   | ------------> |                    |  . .  |  x x  |                    |      ----->   |
   |               |                    |      \|/      |                    |        \      |
   +---------------+                    +---------------+                    +---------------+
    GNA = MNA                            Armature MMF                         Distorted Flux & MNA Shift
```

### 1.6.1 Cross-Magnetizing and Demagnetizing Effects
- **Geometric Neutral Axis (GNA)**: Physical axis bisecting the space between main poles.
- **Magnetic Neutral Axis (MNA)**: Axis perpendicular to the resultant flux lines, where induced EMF in conductors is zero.
- Under load, armature MMF acts along the quadrature axis ($q$-axis), perpendicular to the main field direct axis ($d$-axis).
- **Generator**: MNA shifts forward in the direction of rotation. Flux is crowded into trailing pole tips and weakened at leading pole tips.
- **Motor**: MNA shifts backward against the direction of rotation. Flux is crowded into leading pole tips and weakened at trailing pole tips.

#### Demagnetizing Effect Due to Saturation
Although cross-magnetizing MMF increases flux density at one pole tip and decreases it at the other by equal amounts theoretically, iron saturation causes flux increase at the crowded tip to be less than flux reduction at the weakened tip. Thus, armature reaction causes net **demagnetization** (loss of total flux per pole, reducing $E_g$ or $T_e$).

### 1.6.2 Quantitative Determination of MMFs
Let brush shift angle from GNA be $\theta_m$ (mechanical degrees).
Number of poles = $P$. Total conductors = $Z$. Armature current = $I_a$. Current per conductor $I_c = \frac{I_a}{A}$.

Total armature turns per pair of poles = $\frac{Z}{2P}$.
Total armature MMF per pole $AT_a/\text{pole} = \frac{Z I_a}{2 P A}$.

1. **Demagnetizing MMF per pole ($AT_d$)**:
   Conducting turns within angle $2\theta_m$ under adjacent poles produce demagnetizing MMF:

   $$AT_d = \frac{Z \cdot I_a}{A} \left( \frac{2 \theta_m}{360^\circ} \right) \quad [\text{AT/pole}]$$

2. **Cross-Magnetizing MMF per pole ($AT_c$)**:
   The remaining turns contribute to cross-magnetization:

   $$AT_c = \frac{Z \cdot I_a}{2 P A} - AT_d = \frac{Z \cdot I_a}{2 P A} \left( 1 - \frac{2 P \theta_m}{180^\circ} \right) \quad [\text{AT/pole}]$$

```
                   BRUSH SHIFT AND DEMAGNETIZING ZONE
                         
                            GNA   MNA
                             |   /
                             |  / theta_m
                       +-----+-----+
                     /  .  . | .  .  \  <--- Demagnetizing Zone (2 * theta_m)
                    /        |        \
                   |  . x x x|x x x .  |
                   |  (N)    |    (S)  |  Main Field Axis (d-axis)
                   |  . x x x|x x x .  |
                    \        |        /
                     \  . .  | . .   /
                       +-----+-----+
                             |  /
                             | /
```

### 1.6.3 Mitigation Techniques

1. **Compensating Windings**: Concentric insulated copper conductors embedded in axial slots cut into main pole shoes, connected in **series with armature** carrying current in opposition to armature conductors directly below pole faces.
   - Required MMF per pole:
     $$AT_{comp} = \left( \frac{\text{Pole Arc}}{\text{Pole Pitch}} \right) \times \left( \frac{Z I_a}{2 P A} \right) = \psi \cdot AT_a$$
     where $\psi = \frac{W_p}{\tau_p} \approx 0.65 - 0.75$.

2. **Interpoles (Compoles)**: Narrow magnetic poles situated at GNA midway between main poles, carrying series armature current.

---

## 1.7 Commutation Process & Interpoles

Commutation is the process by which current in a moving armature coil is reversed from $+I_c$ to $-I_c$ as its associated commutator segments pass underneath carbon brushes.

```
                    COMMUTATION TIME INTERVAL (T_c)
                    
       t = 0                        t = T_c / 2                  t = T_c
   Coil Current = +I_c           Coil Current = 0             Coil Current = -I_c
     (Approaching)               (Segment centered)            (Leaving Brush)
    +----+    +----+               +----+    +----+             +----+    +----+
   / Coil \  / Coil \             / Coil \  / Coil \           / Coil \  / Coil \
  |  +I_c  ||  +I_c  |           |   0    ||  -I_c  |         |  -I_c  ||  -I_c  |
  +--------++--------+           +--------++--------+         +--------++--------+
   [Seg 1]  [Seg 2]               [Seg 1]  [Seg 2]             [Seg 1]  [Seg 2]
     +---------+                    +---------+                  +---------+
     | BRUSH   |                    | BRUSH   |                  | BRUSH   |
     +---------+                    +---------+                  +---------+
```

### 1.7.1 Linear vs. Delayed Commutation & Reactance Voltage
- **Commutation Time ($T_c$)**:
  $$T_c = \frac{W_b - W_i}{v_c}$$
  where $W_b$ = brush width, $W_i$ = segment insulation thickness, $v_c$ = peripheral commutator velocity.
- **Linear Commutation**: Current changes linearly $\frac{di}{dt} = \text{const}$. Contact current density under brush remains uniform.
- **Reactance Voltage ($V_r$)**: Armature coils possess self-inductance $L_c$ and mutual inductance $M$. During rapid current reversal, self-induced EMF opposes current reversal:
  $$V_r = L_{comm} \frac{d i}{dt} = L_{comm} \frac{2 I_c}{T_c}$$
  This reactance voltage delays commutation (**Delayed Commutation**), forcing remaining current to arc across the air gap as commutator segment leaves brush, damaging commutator surfaces.

### 1.7.2 Interpoles (Compensating Poles)
Interpoles eliminate sparking by generating an auxiliary flux at the GNA that induces a **commutation EMF ($E_c$)** in the short-circuited coil equal and opposite to reactance voltage $V_r$:

$$E_c = 2 B_{comp} \cdot v \cdot l \cdot N_c = V_r$$

#### Polarity Rules for Interpoles
- **Generator**: Polarity of interpole matches the main pole **ahead** in direction of rotation.
- **Motor**: Polarity of interpole matches the main pole **behind** in direction of rotation.

```
  GENERATOR: [N Main Pole] --> [n Interpole] --> [S Main Pole] --> [s Interpole]
  MOTOR:     [N Main Pole] --> [s Interpole] --> [S Main Pole] --> [n Interpole]
```

#### Design Calculation of Interpole MMF
Interpole MMF must cancel armature cross-magnetizing MMF at GNA and build commutating flux $B_{comp}$:

$$AT_{interpole} = AT_{armature} + \frac{B_{comp}}{\mu_0} \cdot g_i = \left( \frac{Z I_a}{2 P A} \right) + \frac{B_{comp}}{\mu_0} g_i$$

where $g_i$ is interpole air gap length.

---

## 1.8 Speed Control Methods for DC Motors

Speed governing equation derived from $E_b = V - I_a R_a = K_a \Phi \omega_m$:

$$N = \frac{60}{2\pi} \frac{V - I_a R_a}{K_a \Phi} = K \frac{V - I_a R_a}{\Phi}$$

```
                SPEED CONTROL CHARACTERISTIC CURVES
                
      Speed (N)                                Speed (N)
        ^                                        ^
        | ----- Armature Res. R_ext = 0          |  / Flux Reduction (Field Control)
        | \                                      | /
        |  \---- R_ext1 > 0                      |/------ Rated Speed N_base
        |   \                                    |
        |    \-- R_ext2 > R_ext1                 |
        +-------------------------> Torque       +------------------------> Field Current I_f
       (Armature Voltage / Res. Control)          (Field Flux Weakening Control)
```

### 1.8.1 Shunt Motor Speed Control

1. **Armature Resistance Control (Rheostatic Control)**:
   - External variable resistor $R_{ext}$ inserted in series with armature circuit.
   - Equation: $N = K \frac{V - I_a (R_a + R_{ext})}{\Phi}$.
   - Characteristics: Speeds **below base speed** only. Poor speed regulation; low efficiency ($\eta \approx \frac{E_b}{V}$).

2. **Field Flux Control (Field Rheostat Control)**:
   - External variable resistance $R_f$ added in field circuit to adjust $I_f$ and $\Phi$.
   - Equation: $N \propto \frac{1}{\Phi}$.
   - Characteristics: Speeds **above base speed**. Constant power drive ($P = T \cdot \omega = \text{const}$ since $T \propto \Phi I_a$). Limited at high speed by mechanical stress and commutation sparking.

3. **Armature Voltage Control (Ward-Leonard System)**:
   - Motor armature supplied by dedicated variable-voltage DC generator driven by constant-speed AC induction motor.
   - Smooth, stepless speed control from zero to full speed in both directions. Regenerative braking inherent. High capital cost.

```
                     WARD-LEONARD SPEED CONTROL SYSTEM
                     
   3-Phase Supply
        |
        v
  +-----------+    Shaft    +---------------+  Variable DC  +--------------+
  | 3-Phase   |============>| Variable Vol. |=============> | Driven DC    |===> Load
  | Ind. Motor|             | DC Generator  |  Armature V   | Shunt Motor  |
  +-----------+             +---------------+               +--------------+
                                   ^                               ^
                                   | Field Rheostat                | Fixed / Field Rheostat
                             +-----------+                   +-----------+
                             | DC Supply |                   | DC Supply |
                             +-----------+                   +-----------+
```

### 1.8.2 Series Motor Speed Control

1. **Field Diverter**: Shunt resistor $R_d$ connected across series field to divert fraction of current, weakening flux $\Phi$ and raising speed.
2. **Armature Diverter**: Resistor across armature reduces armature current relative to series field, lowering speed for a given load torque.
3. **Tapped Field**: Field coil turns tapped to alter $N_f$, changing MMF.
4. **Series-Parallel Control**: Used in electric traction (e.g., trains, trams). Two identical series motors are connected in series for low speed ($N \propto \frac{V/2}{\Phi}$) and parallel for high speed ($N \propto \frac{V}{\Phi}$).

---

## 1.9 DC Motor Starters

At starting ($N=0$), back EMF $E_b = K_a \Phi \omega_m = 0$.
Starting armature current:

$$I_{a,start} = \frac{V - 0}{R_a}$$

Since $R_a$ is extremely small ($0.05-0.5 \, \Omega$), $I_{a,start}$ would reach $10-30$ times rated current, causing severe commutator arcing, mechanical torque shocks, and supply line voltage dips. Starters introduce external resistance $R_{start}$ at startup, progressively cut out as speed builds up.

### 1.9.1 3-Point Starter
Used for DC shunt and compound motors.

```
                          3-POINT STARTER SCHEMATIC
                          
               L (Line)               F (Field)            A (Armature)
               +                         +                    +
               |                         |                    |
               v                         |                    |
             [OLR] (Overload Release)    |                    |
               |                         |                    |
               +--- Handle (Spring loaded)                        |
                      |                  |                    |
                      v                  |                    |
                   ( R1 )-( R2 )-( R3 )--+                    |
                     |      |      |     |                    |
                     |      |      |   [NVR] (No-Volt Coil)   |
                     |      |      |     |                    |
                     +------+------+-----+--------------------+
                                         |                    |
                                         v                    v
                                     Shunt Field           Armature
```

- **Line Terminal (L)**: Connected to supply positive via Overload Release (OLR) coil.
- **Field Terminal (F)**: Connected to shunt field winding via No-Volt Release (NVR) coil.
- **Armature Terminal (A)**: Connected to starting resistor steps and armature winding.
- **Protective Features**:
  - **No-Volt Release (NVR)**: Holds starter handle in RUN position against spiral return spring. If line voltage drops or field opens, NVR demagnetizes, handle snaps back to OFF.
  - **Overload Release (OLR)**: Electromagnet in series with line. Excess load current pulls iron armature, short-circuiting NVR coil terminals, releasing starter handle.
- **Limitation**: During field weakening speed control ($I_f$ reduced), current in NVR coil drops, potentially causing false trips.

### 1.9.2 4-Point Starter
Resolves the 3-point starter limitation by removing NVR coil from shunt field circuit and connecting it directly across supply lines through an independent current-limiting resistor $R_{nvr}$.

```
                          4-POINT STARTER SCHEMATIC
                          
        L (Line)                                N (Neutral/Negative)
        +                                       -
        |                                       |
        v                                       v
      [OLR]                                [R_nvr] Resistor
        |                                       |
     Handle ---> ( R1 )-( R2 )-( R3 )---|       +--> [NVR Coil]
                  |      |      |       |            |
                  +------+------+       v            v
                                   A (Armature)  F (Field)
```

### 1.9.3 Step-by-Step Starter Resistance Calculation
Design $n$-stage starter resistance studs $R_1, R_2, \dots, R_n$.
Let maximum permissible starting current ratio be $\gamma = \frac{I_{max}}{I_{min}}$.
Let total circuit resistance at studs $1, 2, \dots, n$ be $r_1, r_2, \dots, r_n$, where $r_n = R_a$.

$$\frac{r_1}{r_2} = \frac{r_2}{r_3} = \dots = \frac{r_{n-1}}{r_n} = \gamma$$

Therefore:

$$r_1 = R_a \cdot \gamma^n \implies \gamma = \left( \frac{V}{I_{max} R_a} \right)^{1/n}$$

Individual stud resistance values:

$$R_{step, k} = r_k - r_{k+1} = r_k \left( 1 - \frac{1}{\gamma} \right)$$

---

## 1.10 Testing of DC Machines

### 1.10.1 Swinburne's Test (Indirect Method)
No-load test executed as motor at rated voltage and speed to determine constant losses ($P_c$).

```
                 SWINBURNE'S TEST CIRCUIT DIAGRAM
                 
       + -------------------+------------------+
                            |                  |
                         ( A_f )            ( A_a )
                            |                  |
                          [R_f]             Armature
                         Shunt Field         ( M )
                            |                  |
       - -------------------+------------------+
```

#### Procedure & Loss Determination
1. Machine run light at rated voltage $V$ and speed $N$.
2. Measure no-load line current $I_0$ and field current $I_{f0}$. No-load armature current $I_{a0} = I_0 - I_{f0}$.
3. No-load power input $P_0 = V I_0$.
4. Constant losses (stray power loss + core loss + friction/windage loss):

$$P_c = V I_0 - I_{a0}^2 R_a$$

#### Efficiency Computation at Load Current $I$

- **As a Motor**:
  - Armature current $I_a = I - I_f$.
  - Copper loss $P_{cu} = I_a^2 R_a + V I_f$.
  - Total losses $P_{loss} = P_c + I_a^2 R_a$.
  - Input power $P_{in} = V I$.
  - Efficiency $\eta_m = \frac{V I - P_{loss}}{V I} = 1 - \frac{P_c + I_a^2 R_a}{V I}$.

- **As a Generator**:
  - Armature current $I_a = I + I_f$.
  - Output power $P_{out} = V I$.
  - Total losses $P_{loss} = P_c + I_a^2 R_a$.
  - Input power $P_{in} = V I + P_{loss}$.
  - Efficiency $\eta_g = \frac{V I}{V I + P_c + I_a^2 R_a}$.

---

### 1.10.2 Hopkinson's Test (Regenerative / Back-to-Back Method)
Full-load regenerative test utilizing two identical mechanically coupled DC machines connected electrically in parallel across supply $V$. One operates as generator feeding power to motor.

```
               HOPKINSON'S BACK-TO-BACK TEST CIRCUIT
               
       + -----------------------+-----------------------+
                                |                       |
                             +--+--+                 +--+--+
                             |  M  |==== Shaft =====>|  G  |
                             +--+--+                 +--+--+
                                |                       |
       - -----------------------+-----------------------+
```

#### Energy Balance & Efficiency Proof
Supply provides only net losses of both machines ($V I_{supply}$).
- Generator output power = $V I_g$.
- Motor input power = $V I_m = V (I_g + I_{supply})$.
- Total loss of both machines:
  $$P_{loss, total} = V I_{supply}$$
- Armature copper losses:
  $$P_{cu, m} = I_{am}^2 R_{am}, \quad P_{cu, g} = I_{ag}^2 R_{ag}$$
- Field copper losses:
  $$P_{f, m} = V I_{fm}, \quad P_{f, g} = V I_{fg}$$
- Combined stray power losses (core + mechanical friction) for both machines:
  $$P_{stray, total} = V I_{supply} - (I_{am}^2 R_{am} + I_{ag}^2 R_{ag})$$
- Assuming equal stray loss per machine ($P_{stray} = \frac{P_{stray, total}}{2}$):
  $$\text{Generator Efficiency: } \eta_g = \frac{V I_g}{V I_g + I_{ag}^2 R_{ag} + V I_{fg} + P_{stray}}$$
  $$\text{Motor Efficiency: } \eta_m = \frac{V I_m - (I_{am}^2 R_{am} + V I_{fm} + P_{stray})}{V I_m}$$

---

### 1.10.3 Field's Test
Specifically designed for **DC series motors** where light-load testing is impossible due to dangerously high runaway speeds. Two identical series machines are coupled mechanically. Machine 1 operates as a series motor driving Machine 2 as a separately excited generator (with generator series field connected in series with motor armature).

```
                      FIELD'S TEST SCHEMATIC
                      
       + ----[ Motor Field ]----( Armature M )----+
                                                  |
       + ----[ Generator Field ]-( Armature G )--[ Load Resistor ]
```

---

### 1.10.4 Retardation Test (Run-Down Test)
Used to separate friction & windage losses from core losses and to determine total moment of inertia ($J$) of rotating assembly.

```
                      RETARDATION TEST SPEED DECAY
                      
         Speed (\omega)
           ^
           | \  (Decay with Core + Mechanical losses)
           |\ \
           | \ \  (Decay with Mechanical loss only - Field de-energized)
           |  \ \
           |   \ \
           +----+--+-------------------> Time (t)
```

1. Machine run up to slightly above rated speed, then armature disconnected from supply.
2. Kinetic energy stored in rotor $W_k = \frac{1}{2} J \omega^2$ dissipates as rotational losses $P_L$:
   $$P_L = -\frac{d}{dt} \left( \frac{1}{2} J \omega^2 \right) = -J \omega \frac{d\omega}{dt} = -J \left( \frac{2\pi N}{60} \right)^2 \frac{d N}{d t}$$
3. Moment of inertia $J$ is calculated by applying a known electrical load $P_{ext} = V_{load} I_{load}$ during deceleration:
   $$\left( \frac{dN}{dt} \right)_1 \text{ (no load)}, \quad \left( \frac{dN}{dt} \right)_2 \text{ (with electrical load } P_{ext} \text{)}$$
   $$J = \frac{P_{ext}}{\omega \left[ \left(\frac{d\omega}{dt}\right)_2 - \left(\frac{d\omega}{dt}\right)_1 \right]}$$

---

# MODULE 2: Single-Phase Transformers

## 2.1 Transformer Construction & Physical Principles

A transformer is a static electromagnetic device that transfers electrical energy between two or more circuits at the same frequency through mutual electromagnetic induction.

```
       CORE-TYPE TRANSFORMER                       SHELL-TYPE TRANSFORMER
       +-------------------+                       +-------+-------+
       |   Top Yoke        |                       |   Top Yoke    |
       +-----+-------+-----+                       +---+---+---+---+
       |     |       |     |                       |   |   |   |   |
  Pri  |     | Core  |     | Sec              Pri &|   | C |   |   |
  Wdg  |     | Limbs |     | Wdg              Sec  |   | L |   |   |
 (1/2) |     |       |     | (1/2)            Wdgs |   | I |   |   |
       |     |       |     |                       |   | M |   |   |
       +-----+-------+-----+                       +---+---+---+---+
       |   Bottom Yoke     |                       |  Bottom Yoke  |
       +-------------------+                       +-------+-------+
```

### Construction Types
1. **Core-Type**: Windings surround substantial parts of magnetic core limbs. Two limbs, single magnetic circuit. Low/High voltage windings split into concentric cylinders on both limbs to reduce leakage flux.
2. **Shell-Type**: Core surrounds substantial parts of windings. Three limbs (center limb has twice cross-sectional area of outer limbs). Windings placed as interleaved "pancake" coils on central limb. Lower leakage reactance.
3. **Core Materials**: High-grade Cold-Rolled Grain-Oriented (CRGO) silicon steel laminations ($0.23-0.35\text{ mm}$ thick) with surface insulation coatings (C-5 varnish). Core joints cut at $45^\circ$ mitred angles to minimize reluctance along rolling magnetic axis.

---

## 2.2 Ideal vs. Practical Transformer

### 2.2.1 Ideal Transformer
An ideal transformer possesses:
1. Zero winding resistance ($R_1 = R_2 = 0$).
2. Infinite core permeability ($\mu \to \infty, \mathcal{R} \to 0$), requiring zero magnetizing current.
3. Zero magnetic leakage flux ($\Phi_{l1} = \Phi_{l2} = 0$).
4. Zero core losses ($P_h = P_e = 0$).

$$\frac{V_1}{V_2} = \frac{E_1}{E_2} = \frac{N_1}{N_2} = a = K \quad \text{and} \quad \frac{I_1}{I_2} = \frac{N_2}{N_1} = \frac{1}{a}$$

$$V_1 I_1 = V_2 I_2 \implies S_{primary} = S_{secondary} \quad [\text{VA}]$$

---

### 2.2.2 Practical Transformer at No-Load
A practical transformer draws no-load excitation current $I_0$ ($2-5\%$ of rated current) at primary side when secondary is open-circuited.

$$I_0 = \vec{I}_m + \vec{I}_w$$

- **Magnetizing Component ($I_m$)**: $I_m = I_0 \sin\phi_0$, in phase with mutual flux $\Phi_m$, creates core MMF.
- **Core-Loss Component ($I_w$)**: $I_w = I_0 \cos\phi_0$, in phase with applied primary voltage $V_1$, supplies hysteresis and eddy losses ($P_0 = V_1 I_0 \cos\phi_0$).

```
                      NO-LOAD PHASOR DIAGRAM
                      
                         V_1
                          ^
                          |  \
                          |   \ I_0
                          |    \ 
                    I_w   +-----> \ phi_0
                          |        \
                          +---------> Phi_m (Flux), I_m
                          |
                          |
                          v
                       E_1, E_2
```

---

### 2.2.3 Practical Transformer under Load (Phasor Diagrams)

Under load, secondary current $I_2$ creates secondary MMF $N_2 I_2$, demagnetizing core flux. To maintain flux $\Phi_m$, primary draws balancing load component current $I_2'$ ($N_1 I_2' = N_2 I_2 \implies I_2' = \frac{N_2}{N_1} I_2$). Total primary current:

$$\vec{I}_1 = \vec{I}_0 + \vec{I}_2'$$

#### Full-Load Phasor Diagrams (Referred to Primary / Secondary)

```
   (a) Lagging Power Factor (Inductive)       (b) Leading Power Factor (Capacitive)
              V_1                                        V_1
               ^                                          ^  / I_1
               |  / I_1                                   | /
               | /                                        |/  phi_1
               |/  phi_1                                  +----------> V_2'
               +----------> V_2'                         /
              /                                         / I_2'
             / I_2'                                    /
            v                                         v
```

Governing Voltage Phasor Equations:

$$\vec{V}_1 = \vec{E}_1 + \vec{I}_1 R_1 + j \vec{I}_1 X_{\sigma 1}$$

$$\vec{E}_2 = \vec{V}_2 + \vec{I}_2 R_2 + j \vec{I}_2 X_{\sigma 2}$$

$$\vec{E}_1 = a \vec{E}_2$$

---

## 2.3 Equivalent Circuit Referral

To analyze transformer performance, all secondary parameters are referred to primary side using transformation ratio $a = \frac{N_1}{N_2}$.

### Referred Parameter Formulas

$$V_2' = a \cdot V_2 = \left( \frac{N_1}{N_2} \right) V_2$$

$$I_2' = \frac{I_2}{a} = \left( \frac{N_2}{N_1} \right) I_2$$

$$R_2' = a^2 \cdot R_2 = \left( \frac{N_1}{N_2} \right)^2 R_2$$

$$X_2' = a^2 \cdot X_2 = \left( \frac{N_1}{N_2} \right)^2 X_2$$

$$Z_L' = a^2 \cdot Z_L = \left( \frac{N_1}{N_2} \right)^2 Z_L$$

---

### 2.3.1 Exact Equivalent Circuit (Referred to Primary)

```
            R_1        X_1                          R_2'       X_2'
     +----[ R1 ]----[ jX1 ]----+------------+----[ R2' ]----[ jX2' ]----+
     |                         |            |                           |
    (+)                       [R_0]        [jX_0]                      (+)
    V_1                       (Core)       (Mag)                       V_2' (Load)
    (-)                        |            |                          (-)
     |                         |            |                           |
     +-------------------------+------------+---------------------------+
```

---

### 2.3.2 Approximate Equivalent Circuit (Referred to Primary)
Moving excitation branch ($R_0 \parallel jX_0$) directly to primary input terminals introduces negligible error ($<1\%$) while simplifying calculations:

```
                      R_eq1       X_eq1
     +-------+----[ R_eq1 ]----[ jX_eq1 ]----+
     |       |                               |
    (+)     [R_0]  [jX_0]                   (+)
    V_1      |      |                       V_2' (Load)
    (-)      |      |                       (-)
     |       |      |                        |
     +-------+------+------------------------+
```

$$R_{eq1} = R_1 + R_2' = R_1 + a^2 R_2$$

$$X_{eq1} = X_1 + X_2' = X_1 + a^2 X_2$$

$$Z_{eq1} = R_{eq1} + j X_{eq1} = \sqrt{R_{eq1}^2 + X_{eq1}^2} \, \angle \theta_{eq}$$

---

## 2.4 Transformer Open-Circuit (OC) & Short-Circuit (SC) Tests

Standardized non-destructive tests to extract equivalent circuit parameters and losses.

```
       OPEN-CIRCUIT (OC) TEST                     SHORT-CIRCUIT (SC) TEST
       (Performed on LV side, HV Open)            (Performed on HV side, LV Shorted)
       
       [W]    [A]                                 [W]    [A]
    +--[P]----[I]--+   LV Wdg   HV Open        +--[P]----[I]--+   HV Wdg   LV Shorted
    |  [S]         |    +---+    +---+         |  [S]         |    +---+    +---+
   (V)            (V)   |   |    |   |        (V)            (V)   |   |    |   |
    |              |    +---+    +---+         |              |    +---+    +---+
    +--------------+------------------         +--------------+------------------
```

### 2.4.1 Open-Circuit (OC) Test
- **Purpose**: Determine core losses ($P_i = P_h + P_e$) and magnetizing branch parameters ($R_0, X_0$).
- **Connections**: Rated voltage $V_1 = V_{rated}$ applied at rated frequency to **Low-Voltage (LV)** side; High-Voltage (HV) side left open.
- **Readings**: Input Power $P_{oc}$, Voltage $V_{oc}$, Current $I_{oc}$.
- **Parameter Extraction Equations**:

  $$\cos \phi_0 = \frac{P_{oc}}{V_{oc} \cdot I_{oc}}$$

  $$I_w = I_{oc} \cos \phi_0, \quad I_m = I_{oc} \sin \phi_0$$

  $$R_{0(LV)} = \frac{V_{oc}}{I_w} = \frac{V_{oc}^2}{P_{oc}}$$

  $$X_{0(LV)} = \frac{V_{oc}}{I_m} = \frac{V_{oc}}{\sqrt{I_{oc}^2 - I_w^2}}$$

---

### 2.4.2 Short-Circuit (SC) Test
- **Purpose**: Determine full-load copper loss ($P_{cu, fl}$) and equivalent leakage series impedance ($R_{eq}, X_{eq}$).
- **Connections**: Reduced voltage applied to **High-Voltage (HV)** side to circulate rated full-load current $I_{sc} = I_{1, rated}$; LV terminals short-circuited with thick copper strip.
- **Readings**: Input Power $P_{sc}$, Short-Circuit Voltage $V_{sc}$ ($3-8\%$ of rated voltage), Current $I_{sc}$.
- **Parameter Extraction Equations**:

  $$R_{eq(HV)} = \frac{P_{sc}}{I_{sc}^2}$$

  $$Z_{eq(HV)} = \frac{V_{sc}}{I_{sc}}$$

  $$X_{eq(HV)} = \sqrt{Z_{eq(HV)}^2 - R_{eq(HV)}^2}$$

---

## 2.5 Voltage Regulation & Efficiency Optimization

### 2.5.1 Derivation of Voltage Regulation

Voltage Regulation (VR) is the fractional change in secondary terminal voltage from no-load to full-load at a given power factor:

$$VR = \frac{V_{20} - V_2}{V_{20}} \quad [\text{per unit, p.u.}] \quad \text{or} \quad \%VR = \frac{V_{20} - V_2}{V_{20}} \times 100\%$$

Referred to secondary side: $V_{20} = \frac{V_1}{a}$.

Using secondary approximate equivalent circuit phasor projection:

$$\vec{V}_{20} = \vec{V}_2 + \vec{I}_2 R_{eq2} + j \vec{I}_2 X_{eq2}$$

```
                      VOLTAGE REGULATION PHASOR GEOMETRY
                      
                         V_20
                          ^  /|
                         /  / |  I_2 * X_eq2
                        /  /  |
                       /  +---+
                      /  / I_2 * R_eq2
                     /  / 
                    +--+----------> V_2
                   / phi_2
                  v I_2
```

For load power factor angle $\phi_2$:

$$V_{20} \approx V_2 + I_2 R_{eq2} \cos\phi_2 \pm I_2 X_{eq2} \sin\phi_2$$

$$\Delta V = V_{20} - V_2 = I_2 R_{eq2} \cos\phi_2 \pm I_2 X_{eq2} \sin\phi_2$$

- **$+$ sign**: Lagging Power Factor (Inductive load)
- **$-$ sign**: Leading Power Factor (Capacitive load)

$$\% VR = \frac{I_2 R_{eq2} \cos\phi_2 \pm I_2 X_{eq2} \sin\phi_2}{V_{20}} \times 100\% = \epsilon_r \cos\phi_2 \pm \epsilon_x \sin\phi_2$$

where $\epsilon_r = \frac{I_2 R_{eq2}}{V_{20}}$ (per-unit resistance drop) and $\epsilon_x = \frac{I_2 X_{eq2}}{V_{20}}$ (per-unit reactance drop).

#### Conditions for Zero & Maximum Voltage Regulation

1. **Maximum Voltage Regulation (Worst Voltage Drop)**:
   Differentiate $VR$ with respect to $\phi_2$ and set to zero:

   $$\frac{d(VR)}{d\phi_2} = -\epsilon_r \sin\phi_2 + \epsilon_x \cos\phi_2 = 0 \implies \tan\phi_2 = \frac{\epsilon_x}{\epsilon_r} = \frac{X_{eq2}}{R_{eq2}}$$

   Occurs at **Lagging Power Factor** where $\cos\phi_2 = \frac{R_{eq2}}{Z_{eq2}}$.

2. **Zero Voltage Regulation ($V_2 = V_{20}$)**:

   $$\epsilon_r \cos\phi_2 - \epsilon_x \sin\phi_2 = 0 \implies \tan\phi_2 = \frac{\epsilon_r}{\epsilon_x} = \frac{R_{eq2}}{X_{eq2}}$$

   Occurs at **Leading Power Factor** only.

---

### 2.5.2 Derivation of Condition for Maximum Efficiency

Transformer efficiency $\eta$ at load fraction $x = \frac{S_{load}}{S_{rated}} = \frac{I_2}{I_{2, full-load}}$ and power factor $\cos\phi_2$:

$$\eta = \frac{\text{Output Power}}{\text{Input Power}} = \frac{x \cdot S_{rated} \cdot \cos\phi_2}{x \cdot S_{rated} \cdot \cos\phi_2 + P_i + x^2 P_{cu, fl}}$$

where:
- $P_i$ = Constant core loss (determined via OC test)
- $P_{cu, fl}$ = Full-load copper loss (determined via SC test)

To find load fraction $x_{max}$ for maximum efficiency, differentiate $\eta$ with respect to $x$ and set to zero:

$$\frac{d\eta}{dx} = \frac{S_{rated} \cos\phi_2 (x S_{rated} \cos\phi_2 + P_i + x^2 P_{cu, fl}) - x S_{rated} \cos\phi_2 (S_{rated} \cos\phi_2 + 2x P_{cu, fl})}{(x S_{rated} \cos\phi_2 + P_i + x^2 P_{cu, fl})^2} = 0$$

Simplifying numerator:

$$P_i - x^2 P_{cu, fl} = 0 \implies x^2 P_{cu, fl} = P_i$$

$$\text{Condition for Max Efficiency: } \text{Variable Copper Loss } (P_{cu}) = \text{Constant Core Loss } (P_i)$$

Optimal load fraction $x_{max}$:

$$x_{max} = \sqrt{\frac{P_i}{P_{cu, fl}}}$$

KVA load corresponding to maximum efficiency:

$$S_{\eta_{max}} = S_{rated} \times \sqrt{\frac{P_i}{P_{cu, fl}}}$$

---

## 2.6 Sumpner's (Back-to-Back) Test

Used on two identical single-phase transformers to conduct full-load thermal degradation and heat-run tests simultaneously without consuming total rated reactive and real power.

```
                      SUMPNER'S TEST CIRCUIT SCHEMATIC
                      
                       Main Supply V_1 (Rated Voltage)
                                    |
            +-----------------------+-----------------------+
            | Primary Wdg 1                   Primary Wdg 2 |
            +---+---------------+       +---------------+---+
                |               |       |               |
               (T1)            (T1)    (T2)            (T2)
                |               |       |               |
            +---+---------------+       +---------------+---+
            | Secondary Wdg 1               Secondary Wdg 2 | (Opposing Series)
            +-------[ A2 ]------+-------+-------[ W2 ]------+
                                |       |
                               (V2)   Auxiliary Supply V_2 (Low Voltage)
```

### Operation & Power Balance
1. Primaries connected in parallel across rated voltage supply $V_1$. Total power drawn equals combined core losses $2 P_i$ (measured by Wattmeter $W_1$).
2. Secondaries connected in **phase opposition** (back-to-back series). Net secondary voltage across open loop is zero ($V_{net} = V_{s1} - V_{s2} = 0$), so no load current circulates due to primary excitation.
3. An auxiliary low-voltage transformer injects secondary short-circuit voltage $V_2$ into secondary loop. Wattmeter $W_2$ measures total full-load copper losses $2 P_{cu, fl}$ of both transformers.
4. Total mains input power = $W_1 + W_2 = 2 P_i + 2 P_{cu, fl}$.

---

## 2.7 Auto-Transformers

An auto-transformer possesses a single continuous magnetic copper winding tapped at intermediate points, serving as both primary and secondary.

```
                 2-WINDING vs. AUTO-TRANSFORMER
                 
     2-Winding Transformer                 Auto-Transformer
          +---+   +---+                          +---+ (A)
      Pri |   |   |   | Sec                      |   |
     (V1) |   |   |   | (V2)                (V1) |   |
          +---+   +---+                          +---+ (B) Tapped Point
                                            (V2) |   |
                                                 +---+ (C) Common
```

### 2.7.1 Voltage Transformation Ratio ($K$)
Let step-down auto-transformer have total turns $N_{AB} = N_1$ across primary, and common tapped turns $N_{BC} = N_2$ across secondary.

$$K = \frac{V_2}{V_1} = \frac{N_2}{N_1} < 1$$

---

### 2.7.2 Derivation of Copper Savings

Weight of conductor copper $W_{cu}$ is proportional to conductor volume $l \cdot A \propto N \cdot I$.

1. **Two-Winding Transformer**:

   $$W_{2-wdg} \propto N_1 I_1 + N_2 I_2$$

   Since $N_1 I_1 = N_2 I_2$:

   $$W_{2-wdg} = k \cdot (2 N_1 I_1)$$

2. **Auto-Transformer**:
   - Section AB ($N_1 - N_2$ turns) carries current $I_1$.
   - Section BC ($N_2$ turns) carries net current $(I_2 - I_1)$.

   $$W_{auto} \propto (N_1 - N_2) I_1 + N_2 (I_2 - I_1) = N_1 I_1 - N_2 I_1 + N_2 I_2 - N_2 I_1$$

   Since $N_2 I_2 = N_1 I_1$:

   $$W_{auto} \propto 2 N_1 I_1 - 2 N_2 I_1 = k \cdot [2 N_1 I_1 (1 - \frac{N_2}{N_1})] = W_{2-wdg} (1 - K)$$

$$\text{Weight of Copper in Auto-Transformer } W_{auto} = (1 - K) \cdot W_{2-wdg}$$

$$\text{Saving of Copper } \Delta W_{cu} = W_{2-wdg} - W_{auto} = K \cdot W_{2-wdg}$$

---

### 2.7.3 Inductive vs. Conductive Power Transfer

Total apparent power transferred to load $S_{total} = V_1 I_1 = V_2 I_2$:

1. **Conductively Transferred Power ($S_{cond}$)**: Power transferred by direct electrical connection:

   $$S_{cond} = V_2 I_1 = V_2 \cdot (K I_2) = K \cdot (V_2 I_2) = K \cdot S_{total}$$

2. **Inductively Transferred Power ($S_{ind}$)**: Power transferred via magnetic flux coupling:

   $$S_{ind} = V_2 (I_2 - I_1) = V_2 I_2 (1 - K) = (1 - K) \cdot S_{total}$$

---

# MODULE 3: Three-Phase Transformers

## 3.1 Connection Groups and Vector Groups

Three-phase transformation can be accomplished using three identical single-phase transformers or a unified 3-phase core transformer. Primary/Secondary phase windings can be connected in Delta ($\Delta, d$) or Wye ($Y, y$).

### Clock Convention & Vector Group Notation
Vector groups define high-voltage (uppercase: $Y, D$) and low-voltage (lowercase: $y, d$) connections, along with phase displacement of low-voltage line voltage relative to high-voltage line voltage expressed as clock hour positions ($1 \text{ hour} = 30^\circ$ phase lag).

```
                            CLOCK FACE VECTOR GROUPS
                                     12 (0 deg)
                                  Yy0, Dd0
                                  +-----+
                             11 /       \ 1 (-30 deg)
                        Yd11, Dy11     Yd1, Dy1
                               |    .    |
                                \       /
                                  +-----+
                                 6 (180 deg)
                                  Yy6, Dd6
```

### 3.1.1 Common Standard Vector Groups

| Group | Phase Shift | Vector Group Code | Application / Notes |
| :--- | :--- | :--- | :--- |
| **Group 1** | $0^\circ$ | `Yy0`, `Dd0`, `Dz0` | Parallel operation of identical voltage ratio transformers. |
| **Group 2** | $180^\circ$ | `Yy6`, `Dd6`, `Dz6` | Inverted polarity connection. |
| **Group 3** | $-30^\circ$ (Lagging) | `Yd1`, `Dy1`, `Yz1` | Distribution transformers step-down (`Dy1`: Delta HV, Wye-N LV). |
| **Group 4** | $+30^\circ$ (Leading) | `Yd11`, `Dy11`, `Yz11` | Generator step-up transformers (`Yd11`). |

---

## 3.2 Scott Connection (3-Phase to 2-Phase Conversion)

The Scott Connection (or T-connection) uses two single-phase transformers to convert 3-phase power to balanced 2-phase power (and vice versa).

```
                     SCOTT CONNECTION CIRCUIT SCHEMATIC
                     
           3-Phase Supply Lines (A, B, C)
           A
           |
           +-----------------+
                             |
                      Teaser Winding (N_T)
                             |
           +-----------------+ (Tapping point D at 50% of Main)
           |                 |
           |    Main Wdg     |
           B ---[ N_M / 2 ]--+--[ N_M / 2 ]--- C
           
       ===================   =================== (Magnetic Coupling)
           |                 |
        Phase M           Phase T  (2-Phase Output)
```

### 3.2.1 Winding Requirements & Turns Ratio Derivation
1. **Main Transformer**: Centrally tapped primary winding with total turns $N_{p1}$, connected across 3-phase lines B and C.
2. **Teaser Transformer**: Primary winding connected between line A and central tap D of Main transformer primary.

Line-to-line 3-phase balanced voltage triangle:

$$V_{BC} = V_L \angle 0^\circ$$

$$V_{AB} = V_L \angle 120^\circ, \quad V_{CA} = V_L \angle -120^\circ$$

Voltage across Main primary: $V_{BC} = V_L$.
Voltage across Teaser primary ($V_{DA}$):

$$\vec{V}_{DA} = \vec{V}_{AB} + \vec{V}_{BD} = V_L \angle 120^\circ + \frac{V_L}{2} \angle 180^\circ$$

$$V_{DA} = V_L \left( -\frac{1}{2} + j \frac{\sqrt{3}}{2} \right) + \frac{V_L}{2} = j \frac{\sqrt{3}}{2} V_L = 0.866 \, V_L \angle 90^\circ$$

To ensure equal 2-phase secondary line voltages ($V_{sM} = V_{sT}$):

$$\frac{N_{teaser}}{N_{main}} = \frac{\sqrt{3}}{2} \approx 0.866 \quad (86.6\% \text{ tapping})$$

```
                   VOLTAGE PHASOR DIAGRAM FOR SCOTT CONNECTION
                                     A
                                     ^
                                     |
                                     | V_DA = 0.866 V_L
                                     | (Teaser Voltage)
                                     |
                        B -----------+----------- C
                             <- V_BD | V_DC ->
                             <--- Main V_BC --->
```

---

## 3.3 Open-Delta (V-V) Connection

When one single-phase transformer in a $\Delta-\Delta$ bank is removed for maintenance, the remaining two transformers operate in **Open-Delta (V-V)** connection.

```
       CLOSED DELTA-DELTA (3 Units)             OPEN-DELTA V-V (2 Units)
            A          B          C                  A          B          C
            |          |          |                  |          |          |
          +---+      +---+      +---+              +---+      +---+
          | T1|      | T2|      | T3|              | T1|      | T2|  (T3 Removed)
          +---+      +---+      +---+              +---+      +---+
            |          |          |                  |          |          |
```

### 3.3.1 Capacity Rating Derivation

1. **Total Rating of 3 Transformers in $\Delta-\Delta$**:

   $$S_{\Delta\Delta} = 3 \cdot V_{phase} \cdot I_{phase} = 3 \cdot V_L \cdot \left(\frac{I_L}{\sqrt{3}}\right) = \sqrt{3} V_L I_L$$

2. **Total Capacity in V-V Connection**:
   In V-V connection, line current equals winding transformer current ($I_{phase} = I_L$).
   Available 3-phase V-V capacity:

   $$S_{VV} = \sqrt{3} \cdot V_L \cdot I_{phase} = \sqrt{3} \cdot V_L \cdot \left( \frac{S_{unit}}{V_L} \right) = \sqrt{3} \cdot S_{unit}$$

3. **Ratio of V-V Capacity to $\Delta-\Delta$ Capacity**:

   $$\frac{S_{VV}}{S_{\Delta\Delta}} = \frac{\sqrt{3} \cdot S_{unit}}{3 \cdot S_{unit}} = \frac{1}{\sqrt{3}} \approx 0.577 \quad (57.7\%)$$

4. **Utilization Factor of Available 2 Transformers**:
   Combined rating of 2 isolated single-phase transformers = $2 \cdot S_{unit}$.

   $$\text{Utilization Factor} = \frac{\text{Actual V-V Output}}{\text{Installed Capacity}} = \frac{\sqrt{3} S_{unit}}{2 S_{unit}} = \frac{\sqrt{3}}{2} \approx 0.866 \quad (86.6\%)$$

5. **Operating Power Factor of Individual Units**:
   For a balanced 3-phase load at power factor $\cos\phi$:
   - Transformer 1 operates at power factor $\cos(\phi - 30^\circ)$.
   - Transformer 2 operates at power factor $\cos(\phi + 30^\circ)$.

---

## 3.4 All-Day Efficiency

Distribution transformers remain energized 24 hours a day under continuously fluctuating consumer loads. Standard energy efficiency is replaced by **All-Day Efficiency ($\eta_{all-day}$)** based on total energy:

$$\eta_{all-day} = \frac{\text{Total Energy Output in 24 Hours (kWh)}}{\text{Total Energy Input in 24 Hours (kWh)}} \times 100\%$$

$$\eta_{all-day} = \frac{\sum (P_{out, i} \cdot t_i)}{\sum (P_{out, i} \cdot t_i) + P_i \cdot 24 + \sum (P_{cu, i} \cdot t_i)} \times 100\%$$

### Design Optimization
To maximize $\eta_{all-day}$, distribution transformers are designed with a low core loss to copper loss ratio ($\frac{P_i}{P_{cu, fl}} \approx 1:3 \text{ to } 1:4$) so peak efficiency occurs at average daily load ($50-70\%$ rated load).

---

## 3.5 Tertiary Windings

A Tertiary Winding is a third auxiliary winding wound on the same core as primary and secondary, usually connected in **Delta ($\Delta$)**.

```
                   TRANSFORMER WITH TERTIARY WINDING
                   
            Primary (Wye)     Secondary (Wye)    Tertiary (Delta)
                +---+              +---+               +---+
                |   |              |   |               |   |
                +---+              +---+               +---+
```

### Key Functions
1. **Third-Harmonic Current Suppression**: Triplen harmonic currents ($3^{rd}, 9^{th}, 15^{th}$) induced by non-linear core saturation are in-phase across all 3 phases. A closed delta tertiary provides a closed circulating path for $I_{h3}$, keeping line voltages sinusoidal.
2. **Neutral Stabilization**: Stabilizes neutral potential in ungrounded star-star ($Y-Y$) transformers under unbalanced single-phase loads.
3. **Auxiliary Substation Power**: Supplies local station auxiliary loads (pumps, fans, lighting) at a lower voltage level.

---

## 3.6 Tap Changing Mechanisms

Voltage regulation across grid networks is controlled by adjusting transformer turns ratio $a = \frac{N_1}{N_2}$ via tap changers.

```
       OFF-CIRCUIT TAP CHANGER                    ON-LOAD TAP CHANGER (OLTC)
       (De-energized operation)                   (Diverter switch + Transition Resistors)
                                                        
            Tap Selector                                    Selector Contacts
            +---( 1 )                                         +---( 1 )
            |                                                 |        \
       ----+---( 2 )                             ------------+---( 2 )---[ Resistor ]--- Output
            |                                                 |        /
            +---( 3 )                                         +---( 3 )
```

### 1. Off-Circuit Tap Changer (OCTC)
- Requires complete de-energization and isolation of transformer from grid before manually altering mechanical switch studs. Taps placed on HV winding.

### 2. On-Load Tap Changer (OLTC)
- Operates under continuous load without interrupting load current.
- Uses **Diverter Switch** and **Transition Resistors / Inductors** to prevent bridging short-circuits between adjacent taps during selector contact transfer.

---

# MODULE 4: Solved Engineering Numericals

## Numerical 4.1: DC Shunt Generator Armature Reaction & Fields

**Problem Statement**:
A $4$-pole, $500\text{ V}$, $100\text{ kW}$ lap-wound DC shunt generator has $720$ armature conductors. At full load, brushes are shifted by $5^\circ$ mechanical from GNA to eliminate spark commutation. Shunt field resistance $R_f = 100\,\Omega$. Calculate:
1. Demagnetizing ampere-turns per pole ($AT_d$).
2. Cross-magnetizing ampere-turns per pole ($AT_c$).
3. Number of turns per pole required for a demagnetizing compensating winding to neutralize armature reaction completely under pole arc to pole pitch ratio $\psi = 0.70$.

---

### Full Step-by-Step Solution

#### Step 1: Compute Full-Load Line and Armature Currents
Rated output power $P_{out} = 100\text{ kW} = 100,000\text{ W}$.
Terminal voltage $V = 500\text{ V}$.

$$\text{Line Current } I_L = \frac{P_{out}}{V} = \frac{100,000}{500} = 200\text{ A}$$

$$\text{Shunt Field Current } I_f = \frac{V}{R_f} = \frac{500}{100} = 5\text{ A}$$

$$\text{Armature Current } I_a = I_L + I_f = 200 + 5 = 205\text{ A}$$

For lap winding ($A = P = 4$):

$$\text{Current per parallel path } I_c = \frac{I_a}{A} = \frac{205}{4} = 51.25\text{ A}$$

#### Step 2: Demagnetizing Ampere-Turns per Pole ($AT_d$)
Brush shift angle $\theta_m = 5^\circ$. Number of poles $P = 4$. Total conductors $Z = 720$.

$$AT_d = \frac{Z \cdot I_a}{A} \left( \frac{2 \theta_m}{360^\circ} \right) = \frac{720 \times 205}{4} \left( \frac{2 \times 5}{360} \right)$$

$$AT_d = 36,900 \times \left( \frac{10}{360} \right) = 1,025\text{ AT/pole}$$

#### Step 3: Cross-Magnetizing Ampere-Turns per Pole ($AT_c$)

$$\text{Total Armature MMF per pole } AT_a = \frac{Z \cdot I_a}{2 P A} = \frac{720 \times 205}{2 \times 4 \times 4} = 4,612.5\text{ AT/pole}$$

$$AT_c = AT_a - AT_d = 4,612.5 - 1,025 = 3,587.5\text{ AT/pole}$$

#### Step 4: Compensating Winding Turns per Pole
Ratio of pole arc to pole pitch $\psi = 0.70$.
Compensating MMF per pole:

$$AT_{comp} = \psi \cdot AT_a = 0.70 \times 4,612.5 = 3,228.75\text{ AT/pole}$$

Since compensating winding is in series with armature ($I_{comp} = I_a = 205\text{ A}$):

$$\text{Turns per pole } N_{comp} = \frac{AT_{comp}}{I_a} = \frac{3,228.75}{205} = 15.75 \approx 16\text{ turns/pole}$$

---

## Numerical 4.2: Hopkinson's Back-to-Back Test Calculation

**Problem Statement**:
In a Hopkinson's test on two $220\text{ V}$, $50\text{ kW}$ DC shunt machines, the following test data was logged:
- Line voltage $V = 220\text{ V}$.
- Line current taken from supply (excluding field currents) = $45\text{ A}$.
- Motor armature current $I_{am} = 275\text{ A}$.
- Motor field current $I_{fm} = 5\text{ A}$, Generator field current $I_{fg} = 6\text{ A}$.
- Armature resistance of each machine $R_a = 0.02\,\Omega$.
Calculate the efficiency of both Motor and Generator at this load state.

---

### Full Step-by-Step Solution

#### Step 1: Calculate Generator Armature Current
From circuit node balance:

$$I_{am} = I_{ag} + I_{supply} \implies I_{ag} = 275 - 45 = 230\text{ A}$$

#### Step 2: Calculate Power Input from Main Supply
Total power supplied to armature circuits:

$$P_{in, arm} = V \times I_{supply} = 220 \times 45 = 9,900\text{ W}$$

#### Step 3: Calculate Armature Copper Losses
- Motor armature copper loss:
  $$P_{cu, am} = I_{am}^2 R_a = (275)^2 \times 0.02 = 75,625 \times 0.02 = 1,512.5\text{ W}$$

- Generator armature copper loss:
  $$P_{cu, ag} = I_{ag}^2 R_a = (230)^2 \times 0.02 = 52,900 \times 0.02 = 1,058\text{ W}$$

#### Step 4: Determine Combined Stray Losses
Total stray losses (core + mechanical) for both machines:

$$P_{stray, total} = P_{in, arm} - (P_{cu, am} + P_{cu, ag}) = 9,900 - (1,512.5 + 1,058) = 7,329.5\text{ W}$$

Assuming equal stray losses per machine:

$$P_{stray} = \frac{7,329.5}{2} = 3,664.75\text{ W}$$

#### Step 5: Motor Efficiency Calculation
- Motor Field loss:
  $$P_{fm} = V \cdot I_{fm} = 220 \times 5 = 1,100\text{ W}$$
- Motor Total Losses:
  $$P_{loss, m} = P_{cu, am} + P_{fm} + P_{stray} = 1,512.5 + 1,100 + 3,664.75 = 6,277.25\text{ W}$$
- Motor Total Electrical Input Power:
  $$P_{in, m} = V \cdot (I_{am} + I_{fm}) = 220 \times (275 + 5) = 220 \times 280 = 61,600\text{ W}$$
- Motor Efficiency ($\eta_m$):
  $$\eta_m = \frac{P_{in, m} - P_{loss, m}}{P_{in, m}} = \frac{61,600 - 6,277.25}{61,600} = \frac{55,322.75}{61,600} = 0.8981 \implies 89.81\%$$

#### Step 6: Generator Efficiency Calculation
- Generator Field loss:
  $$P_{fg} = V \cdot I_{fg} = 220 \times 6 = 1,320\text{ W}$$
- Generator Electrical Output Power:
  $$P_{out, g} = V \cdot I_{ag} = 220 \times 230 = 50,600\text{ W}$$
- Generator Total Losses:
  $$P_{loss, g} = P_{cu, ag} + P_{fg} + P_{stray} = 1,058 + 1,320 + 3,664.75 = 6,042.75\text{ W}$$
- Generator Input Mechanical Power:
  $$P_{in, g} = P_{out, g} + P_{loss, g} = 50,600 + 6,042.75 = 56,642.75\text{ W}$$
- Generator Efficiency ($\eta_g$):
  $$\eta_g = \frac{P_{out, g}}{P_{in, g}} = \frac{50,600}{56,642.75} = 0.8933 \implies 89.33\%$$

---

## Numerical 4.3: Transformer Parameter Extraction & Performance

**Problem Statement**:
A $20\text{ kVA}$, $2000/200\text{ V}$, $50\text{ Hz}$ single-phase transformer yielded the following test results:
- **OC Test (LV Side)**: $200\text{ V}$, $4.0\text{ A}$, $120\text{ W}$
- **SC Test (HV Side)**: $60\text{ V}$, $10.0\text{ A}$, $300\text{ W}$

Calculate:
1. Equivalent circuit parameters referred to HV side ($R_0, X_0, R_{eq1}, X_{eq1}$).
2. Full-load voltage regulation at $0.8$ power factor lagging and $0.8$ power factor leading.
3. Efficiency at full-load $0.8$ power factor lagging.
4. Maximum efficiency at $0.8$ power factor lagging and the load kVA at which it occurs.

---

### Full Step-by-Step Solution

#### Step 1: Transformation Ratio ($a$)
Primary Voltage $V_1 = 2000\text{ V}$ (HV), Secondary Voltage $V_2 = 200\text{ V}$ (LV).

$$a = \frac{N_1}{N_2} = \frac{2000}{200} = 10$$

#### Step 2: Open-Circuit Test Parameter Extraction (HV Side)
OC test performed on LV side ($V_{oc} = 200\text{ V}$, $I_{oc} = 4.0\text{ A}$, $P_{oc} = 120\text{ W}$):

$$\cos \phi_0 = \frac{P_{oc}}{V_{oc} I_{oc}} = \frac{120}{200 \times 4.0} = \frac{120}{800} = 0.15$$

$$I_w = I_{oc} \cos \phi_0 = 4.0 \times 0.15 = 0.6\text{ A}$$

$$I_m = \sqrt{I_{oc}^2 - I_w^2} = \sqrt{4.0^2 - 0.6^2} = \sqrt{16 - 0.36} = 3.955\text{ A}$$

Parameters on LV side:

$$R_{0(LV)} = \frac{V_{oc}}{I_w} = \frac{200}{0.6} = 333.33\,\Omega$$

$$X_{0(LV)} = \frac{V_{oc}}{I_m} = \frac{200}{3.955} = 50.57\,\Omega$$

Referred to HV Side (multiply by $a^2 = 10^2 = 100$):

$$R_{0(HV)} = a^2 \times R_{0(LV)} = 100 \times 333.33 = 33,333\,\Omega$$

$$X_{0(HV)} = a^2 \times X_{0(LV)} = 100 \times 50.57 = 5,057\,\Omega$$

Core loss $P_i = P_{oc} = 120\text{ W}$.

#### Step 3: Short-Circuit Test Parameter Extraction (HV Side)
SC test performed on HV side ($V_{sc} = 60\text{ V}$, $I_{sc} = 10.0\text{ A}$, $P_{sc} = 300\text{ W}$):
Check HV rated current: $I_{1, rated} = \frac{20,000}{2000} = 10.0\text{ A}$.
Since test was performed at rated current, full-load copper loss $P_{cu, fl} = P_{sc} = 300\text{ W}$.

$$R_{eq1} = \frac{P_{sc}}{I_{sc}^2} = \frac{300}{10.0^2} = 3.0\,\Omega$$

$$Z_{eq1} = \frac{V_{sc}}{I_{sc}} = \frac{60}{10.0} = 6.0\,\Omega$$

$$X_{eq1} = \sqrt{Z_{eq1}^2 - R_{eq1}^2} = \sqrt{6.0^2 - 3.0^2} = \sqrt{36 - 9} = \sqrt{27} = 5.196\,\Omega$$

#### Step 4: Full-Load Voltage Regulation Calculation
HV Rated Current $I_1 = 10.0\text{ A}$. Rated Voltage $V_1 = 2000\text{ V}$.
For $\cos\phi = 0.8 \implies \sin\phi = 0.6$.

1. **0.8 PF Lagging**:

   $$\% VR = \frac{I_1 (R_{eq1} \cos\phi + X_{eq1} \sin\phi)}{V_1} \times 100\%$$

   $$\% VR = \frac{10.0 \times (3.0 \times 0.8 + 5.196 \times 0.6)}{2000} \times 100\%$$

   $$\% VR = \frac{10.0 \times (2.4 + 3.1176)}{2000} \times 100\% = \frac{55.176}{2000} \times 100\% = 2.76\%$$

2. **0.8 PF Leading**:

   $$\% VR = \frac{I_1 (R_{eq1} \cos\phi - X_{eq1} \sin\phi)}{V_1} \times 100\%$$

   $$\% VR = \frac{10.0 \times (2.4 - 3.1176)}{2000} \times 100\% = \frac{-7.176}{2000} \times 100\% = -0.36\%$$

#### Step 5: Full-Load Efficiency at 0.8 PF Lagging
Output power $P_{out} = S \cdot \cos\phi = 20,000 \times 0.8 = 16,000\text{ W}$.
Total losses $P_{loss} = P_i + P_{cu, fl} = 120 + 300 = 420\text{ W}$.

$$\eta = \frac{P_{out}}{P_{out} + P_{loss}} = \frac{16,000}{16,000 + 420} = \frac{16,000}{16,420} = 0.9744 \implies 97.44\%$$

#### Step 6: Maximum Efficiency & Load kVA
Optimal load fraction:

$$x_{max} = \sqrt{\frac{P_i}{P_{cu, fl}}} = \sqrt{\frac{120}{300}} = \sqrt{0.4} = 0.6325$$

Load kVA at maximum efficiency:

$$S_{\eta_{max}} = x_{max} \times S_{rated} = 0.6325 \times 20\text{ kVA} = 12.65\text{ kVA}$$

At maximum efficiency, copper loss equals core loss ($P_{cu} = P_i = 120\text{ W}$).
Total losses at $\eta_{max} = 120 + 120 = 240\text{ W}$.
Output power at $12.65\text{ kVA}$ (0.8 PF): $P_{out} = 12,650 \times 0.8 = 10,120\text{ W}$.

$$\eta_{max} = \frac{10,120}{10,120 + 240} = \frac{10,120}{10,360} = 0.9768 \implies 97.68\%$$

---

## Numerical 4.4: Scott Connection Numerical Analysis

**Problem Statement**:
Two Scott-connected transformers supply a balanced $2$-phase load of $500\text{ kW}$ at $400\text{ V}$, $0.8$ power factor lagging per phase, from a 3-phase $6,600\text{ V}$ line network. Calculate:
1. Secondary current of each transformer.
2. Primary current of Teaser transformer ($I_{pT}$).
3. Line currents drawn from the 3-phase lines ($I_A, I_B, I_C$).

---

### Full Step-by-Step Solution

#### Step 1: Secondary Current per Phase
Secondary Phase Voltage $V_s = 400\text{ V}$.
Phase Power $P_s = 500\text{ kW} = 500,000\text{ W}$. Power Factor $\cos\phi = 0.8$.

$$I_{sM} = I_{sT} = \frac{P_s}{V_s \cos\phi} = \frac{500,000}{400 \times 0.8} = 1,562.5\text{ A}$$

#### Step 2: Transformation Ratios
Primary Line Voltage $V_L = 6,600\text{ V}$.
Main Primary Turns = $N_{pM}$. Teaser Primary Turns = $N_{pT} = 0.866 \, N_{pM}$.
Secondary Turns $N_s$ is equal for both transformers.

$$\text{Main Transformation Ratio } K_M = \frac{N_s}{N_{pM}} = \frac{V_s}{V_L} = \frac{400}{6,600} = \frac{1}{16.5}$$

$$\text{Teaser Transformation Ratio } K_T = \frac{N_s}{N_{pT}} = \frac{N_s}{0.866 N_{pM}} = \frac{K_M}{0.866} = \frac{1}{16.5 \times 0.866} = \frac{1}{14.289}$$

#### Step 3: Line Current $I_A$ (Teaser Primary Current)

$$I_A = I_{pT} = K_T \cdot I_{sT} = \frac{1,562.5}{14.289} = 109.35\text{ A}$$

#### Step 4: Line Currents $I_B$ and $I_C$
Line current $I_B$ is the vector sum of Teaser current half-component and Main current component:

$$I_B = \sqrt{I_{pM}^2 + \left(\frac{I_{pT}}{2}\right)^2}$$

where $I_{pM} = K_M \cdot I_{sM} = \frac{1,562.5}{16.5} = 94.70\text{ A}$.

$$I_B = \sqrt{(94.70)^2 + \left(\frac{109.35}{2}\right)^2} = \sqrt{8,968 + (54.675)^2} = \sqrt{8,968 + 2,989.36} = \sqrt{11,957.36} = 109.35\text{ A}$$

Due to 3-phase balance under balanced 2-phase load:

$$I_A = I_B = I_C = 109.35\text{ A}$$

---

# Summary Matrix of Key Formulas

| Device / Feature | Governing Formula | Key Physical Variable |
| :--- | :--- | :--- |
| **DC Generated EMF** | $E_g = \frac{\Phi Z N P}{60 A}$ | Flux/pole $\Phi$, Speed $N$, Paths $A$ |
| **DC Torque** | $T_e = \frac{P Z}{2 \pi A} \Phi I_a$ | Armature Current $I_a$ |
| **Reactance Voltage** | $V_r = L_c \frac{2 I_c}{T_c}$ | Commutation Time $T_c$ |
| **Demagnetizing MMF** | $AT_d = \frac{Z I_a}{A} \left(\frac{2\theta_m}{360}\right)$ | Brush Shift Angle $\theta_m$ |
| **Transformer Voltage Ratio** | $\frac{V_1}{V_2} = \frac{N_1}{N_2} = a$ | Turns Ratio $a$ |
| **Referred Resistance** | $R_2' = a^2 R_2$ | Turns Ratio Squared $a^2$ |
| **Voltage Regulation** | $\%VR = \frac{I_2 R_{eq2}\cos\phi \pm I_2 X_{eq2}\sin\phi}{V_{20}} \times 100$ | Equivalent Leakage Drops |
| **Condition for Max Efficiency** | $P_{cu} = P_i \implies x_{max} = \sqrt{\frac{P_i}{P_{cu,fl}}}$ | Core vs Copper Loss Balance |
| **Auto-Transformer Cu Savings** | $W_{auto} = (1 - K) W_{2-wdg}$ | Transformation Ratio $K = \frac{V_2}{V_1}$ |
| **Scott Teaser Tapping** | $N_{teaser} = \frac{\sqrt{3}}{2} N_{main} \approx 0.866 N_{main}$ | $90^\circ$ Phase Shift Generation |
| **Open-Delta Capacity** | $S_{VV} = \frac{1}{\sqrt{3}} S_{\Delta\Delta} \approx 57.7\%$ | Rating of 2 units in V-V |

---
*End of EE2021 Student Lecture Notes.*
