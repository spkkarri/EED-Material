import os

base_path = r"C:\Users\sriph\Downloads\EED Material\Foundational_Sciences\PH1021_CY1021_Physics_and_Energy_Chemistry_Suite"
os.makedirs(base_path, exist_ok=True)

student_notes_path = os.path.join(base_path, "Energy_Physics_Chemistry_Notes.md")
teacher_guide_path = os.path.join(base_path, "Energy_Physics_Chemistry_Teacher_Guide.md")

student_notes_content = r"""# Physics and Energy Chemistry Suite (PH1021 / CY1021) — Comprehensive Student Lecture Notes

---

## Course Overview & Integrated Roadmap
**Course Codes:** PH1021 (Engineering Physics), CY1021 (Energy Chemistry & Storage Materials)  
**Target Audience:** First/Second Year Undergraduate Electrical Engineering Students  
**Prerequisites:** Higher Secondary Physics & Chemistry (Classical Mechanics, Electromagnetism, Physical Chemistry)  

---

# Module 1: Classical Electromagnetism & Electromagnetic Waves (PH1021)

## 1.1 Maxwell's Equations & Boundary Conditions

### 1.1.1 Maxwell's Equations in Differential Form
1. **Gauss's Law for Electrostatics:** $\nabla \cdot \mathbf{D} = \rho_v$
2. **Gauss's Law for Magnetism:** $\nabla \cdot \mathbf{B} = 0$
3. **Faraday's Law of Induction:** $\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}$
4. **Ampere-Maxwell Law:** $\nabla \times \mathbf{H} = \mathbf{J} + \frac{\partial \mathbf{D}}{\partial t}$

Where $\frac{\partial \mathbf{D}}{\partial t}$ is Maxwell's **Displacement Current Density**, resolving the continuity equation inconsistency in non-steady circuits (e.g., charging capacitors).

### 1.1.2 Electromagnetic Boundary Conditions
At the interface between Medium 1 ($\epsilon_1, \mu_1, \sigma_1$) and Medium 2 ($\epsilon_2, \mu_2, \sigma_2$):
1. **Tangential Electric Field:** $\hat{n} \times (\mathbf{E}_1 - \mathbf{E}_2) = \mathbf{0} \implies E_{1t} = E_{2t}$
2. **Normal Electric Flux Density:** $\hat{n} \cdot (\mathbf{D}_1 - \mathbf{D}_2) = \rho_s$
3. **Tangential Magnetic Field:** $\hat{n} \times (\mathbf{H}_1 - \mathbf{H}_2) = \mathbf{K}_s$
4. **Normal Magnetic Flux Density:** $\hat{n} \cdot (\mathbf{B}_1 - \mathbf{B}_2) = 0 \implies B_{1n} = B_{2n}$

---

## 1.2 Wave Propagation & Skin Depth

### 1.2.1 Wave Equation in Conducting Media
Combining Maxwell's curl equations in a homogeneous, isotropic conducting medium ($\mu, \epsilon, \sigma$):
$$\nabla^2 \mathbf{E} - \gamma^2 \mathbf{E} = \mathbf{0}$$
where propagation constant $\gamma = \alpha + j \beta = \sqrt{j \omega \mu (\sigma + j \omega \epsilon)}$.

### 1.2.2 Skin Depth ($\delta$)
In a good conductor ($\sigma \gg \omega \epsilon$), attenuation constant $\alpha \approx \sqrt{\frac{\omega \mu \sigma}{2}}$.
The **skin depth** $\delta$ is the depth at which wave amplitude drops to $1/e \approx 36.8\%$ of its surface value:

$$\delta = \frac{1}{\alpha} = \sqrt{\frac{2}{\omega \mu \sigma}} = \sqrt{\frac{1}{\pi f \mu \sigma}}$$

*Electrical Engineering Consequence:* High-frequency AC currents ($f > 50\text{ Hz}$) concentrate in the outer skin of conductors, increasing effective AC resistance ($R_{ac} > R_{dc}$) and requiring stranded / Litz wire designs.

---

## 1.3 Poynting Vector & Electromagnetic Power Flow
The Poynting Vector $\mathbf{S}$ represents the instantaneous directional energy flux density ($\text{W/m}^2$):
$$\mathbf{S} = \mathbf{E} \times \mathbf{H}$$

Time-Average Poynting Vector $\mathbf{S}_{\text{avg}}$ for sinusoidal fields:
$$\mathbf{S}_{\text{avg}} = \frac{1}{2} \text{Re} \left\{ \mathbf{E} \times \mathbf{H}^* \right\}$$

---

# Module 2: Quantum Physics & Semiconductor Solid State Physics (PH1021)

## 2.1 Quantum Mechanics Fundamentals

### 2.1.1 Time-Independent Schrödinger Wave Equation
$$-\frac{\hbar^2}{2m} \nabla^2 \psi(\mathbf{r}) + V(\mathbf{r}) \psi(\mathbf{r}) = E \psi(\mathbf{r})$$
where $\hbar = \frac{h}{2\pi}$, $m$ is particle mass, $V(\mathbf{r})$ is potential energy, and $E$ is total energy.

### 2.1.2 Particle in a 1D Infinite Potential Well
For a particle trapped in a 1D box of width $L$ ($V(x) = 0$ for $0 < x < L$, $V(x) = \infty$ elsewhere):

Quantized Energy Levels:
$$E_n = \frac{n^2 \pi^2 \hbar^2}{2 m L^2} = \frac{n^2 h^2}{8 m L^2}, \quad n = 1, 2, 3, \dots$$

Normalized Wavefunctions:
$$\psi_n(x) = \sqrt{\frac{2}{L}} \sin\left(\frac{n \pi x}{L}\right)$$

---

## 2.2 Semiconductor Solid State Physics

### 2.2.1 Kronig-Penney Model & Energy Band Formation
Periodic crystal lattice potentials cause energy levels of free electrons to split into allowed **Energy Bands** (Valence Band, Conduction Band) separated by forbidden **Energy Bandgaps** ($E_g$).

### 2.2.2 Carrier Density & Fermi-Dirac Distribution
Probability of an electron occupying energy state $E$ at absolute temperature $T$:
$$f(E) = \frac{1}{1 + e^{(E - E_F)/k_B T}}$$
where $E_F$ is the Fermi level, $k_B$ is Boltzmann's constant ($8.617 \times 10^{-5}\text{ eV/K}$).

- **Intrinsic Carrier Concentration ($n_i$):**
  $$n_i = \sqrt{N_c N_v} \, e^{-E_g / (2 k_B T)}$$
- **Mass Action Law:** Under thermal equilibrium:
  $$n \cdot p = n_i^2$$

### 2.2.3 p-n Junction Depletion Width Derivation
For an abrupt p-n junction with acceptor concentration $N_A$ and donor concentration $N_D$:

Built-in potential $V_{bi}$:
$$V_{bi} = \frac{k_B T}{q} \ln\left( \frac{N_A N_D}{n_i^2} \right) = V_t \ln\left( \frac{N_A N_D}{n_i^2} \right)$$

Depletion Region Width $W$ under applied bias voltage $V$:
$$W = \sqrt{\frac{2 \epsilon_s (V_{bi} - V)}{q} \left( \frac{1}{N_A} + \frac{1}{N_D} \right)}$$

```
p-n Junction Band Diagram Under Forward Bias:
   Conduction Band Ec
   ────────────────┐          q(Vbi - V)
                   └───────────--------------► Ec
   Fermi Level EFp ───────────── EFn
   ────────────────┐
   Valence Band Ev └───────────--------------► Ev
                   ◄─── W ───►
                     Depletion
```

---

# Module 3: Electrochemistry, Energy Storage & Fuel Cells (CY1021)

## 3.1 Electrochemistry & Nernst Equation

### 3.1.1 Nernst Equation Derivation
For a general electrochemical redox reaction: $a A + b B \rightleftharpoons c C + d D$

Gibbs Free Energy change $\Delta G$:
$$\Delta G = \Delta G^\circ + R T \ln Q$$
where reaction quotient $Q = \frac{[C]^c [D]^d}{[A]^a [B]^b}$.

Relating electrical work to free energy ($\Delta G = -n F E$):
$$-n F E = -n F E^\circ + R T \ln Q$$

Dividing by $-n F$:
$$E = E^\circ - \frac{R T}{n F} \ln Q$$
At $T = 298.15\text{ K}$ ($25^\circ\text{C}$):
$$E = E^\circ - \frac{0.05916}{n} \log_{10} Q \quad [\text{Volts}]$$

---

## 3.2 Lithium-Ion Battery Electrochemistry & Storage Materials

Lithium-ion batteries operate via electrochemical intercalation and de-intercalation of $Li^+$ ions between host lattice electrodes.

```
                  LITHIUM-ION BATTERY DISCHARGE
                  
   ANODE (Graphite C6)                                CATHODE (LiCoO2)
   ┌─────────────────┐                                ┌─────────────────┐
   │ Li_x C6         │ ─────► Li+ (Electrolyte) ────► │ Li_(1-x) CoO2   │
   │ Oxidation       │                                │ Reduction       │
   │ LiC6 -> C6 + Li+│ ───────► e- (External Load) ──►│ Li+CoO2+e->LiCoO2│
   └─────────────────┘                                └─────────────────┘
```

### Half-Cell Half-Reactions:
- **Anode (Negative Electrode - Discharge):**
  $$\text{Li}_x \text{C}_6 \xrightarrow{\text{discharge}} \text{C}_6 + x \text{Li}^+ + x e^-$$
- **Cathode (Positive Electrode - Discharge):**
  $$\text{Li}_{1-x}\text{CoO}_2 + x \text{Li}^+ + x e^- \xrightarrow{\text{discharge}} \text{LiCoO}_2$$

### Solid Electrolyte Interphase (SEI) Layer:
During first formation charging, electrolyte decomposition at the graphite anode forms a passivating SEI film ($Li_2CO_3, LiF$). A stable SEI prevents continuous electrolyte breakdown while permitting $Li^+$ ion transport.

---

## 3.3 Supercapacitors (EDLC vs Pseudocapacitors)
- **Electrical Double Layer Capacitors (EDLC):** Store energy electrostatically via non-faradaic charge accumulation at high-surface-area activated carbon / electrolyte interfaces (Helmholtz layer $\sim 1\text{ nm}$).
- **Pseudocapacitors:** Store energy via fast, reversible faradaic surface redox reactions (e.g., $MnO_2, RuO_2$).

### Ragone Plot Comparison:

```
Energy Density (Wh/kg)
  ▲
  │   [ Lithium-Ion Batteries ]  (High Energy, Low Power)
  │            \ 
  │             \  [ Pseudocapacitors ]
  │              \ 
  │               \  [ EDLC Supercapacitors ]
  │                \ 
  │                 \  [ Conventional Capacitors ]  (Low Energy, High Power)
  └──────────────────────────────────────────────────► Power Density (W/kg)
```

---

## 3.4 Fuel Cells (PEMFC & SOFC)

A Proton Exchange Membrane Fuel Cell (PEMFC) converts chemical energy of hydrogen directly into electricity.

- **Anode Reaction:** $\text{H}_2 \to 2\text{H}^+ + 2e^-$
- **Cathode Reaction:** $\frac{1}{2}\text{O}_2 + 2\text{H}^+ + 2e^- \to \text{H}_2\text{O}$
- **Overall Reaction:** $\text{H}_2 + \frac{1}{2}\text{O}_2 \to \text{H}_2\text{O}$ ($\Delta H = -285.8\text{ kJ/mol}$)

Maximum Theoretical Electrochemical Efficiency $\eta_{\text{max}}$:
$$\eta_{\text{max}} = \frac{\Delta G^\circ}{\Delta H^\circ} = \frac{-237.1\text{ kJ/mol}}{-285.8\text{ kJ/mol}} = 83.0\%$$

---

# Module 4: Photovoltaics, Materials & Corrosion Science (PH1021 / CY1021)

## 4.1 Photovoltaic Solar Cell Physics

Solar PV cells absorb photons with energy $h\nu \ge E_g$, generating electron-hole pairs collected by internal p-n junction electric fields.

### 4.1.1 Solar Cell I-V Characteristic Equation
$$I = I_L - I_0 \left( e^{\frac{q V}{n k_B T}} - 1 \right)$$
where:
- $I_L$ = Photogenerated short-circuit current
- $I_0$ = Reverse saturation current
- $n$ = Diode ideality factor ($1 \le n \le 2$)

```
Solar Cell I-V and Power Characteristics:
   Current I (A) / Power P (W)
    ▲
 Isc│───────────┐ Pmax = Vmp * Imp
    │           │\ 
    │           │ \  Power Curve P(V)
    │           │  \ 
   0└───────────┴───┴─────────────────► Voltage V (V)
               Vmp Voc
```

### 4.1.2 Key Solar Cell Performance Indicators
1. **Open-Circuit Voltage ($V_{oc}$):** Setting $I = 0$:
   $$V_{oc} = \frac{n k_B T}{q} \ln\left( \frac{I_L}{I_0} + 1 \right)$$
2. **Fill Factor ($FF$):**
   $$FF = \frac{P_{\text{max}}}{V_{oc} \cdot I_{sc}} = \frac{V_{mp} \cdot I_{mp}}{V_{oc} \cdot I_{sc}}$$
3. **Power Conversion Efficiency ($\eta$):**
   $$\eta = \frac{P_{\text{max}}}{P_{\text{in}}} = \frac{V_{oc} \cdot I_{sc} \cdot FF}{A \times E_{\text{sun}}}$$
   where $E_{\text{sun}} = 1000\text{ W/m}^2$ (AM1.5 Standard Test Conditions).

---

## 4.2 Corrosion Science & Protection

Corrosion is the electrochemical deterioration of metals due to reaction with environmental electrolytes.

### Cathodic Protection Techniques:
1. **Sacrificial Anode Cathodic Protection (SACP):** Connects protected steel structures (boilers, buried pipelines) to a more active metal anode (Zinc, Magnesium, Aluminum) with lower reduction potential ($E_{\text{Mg}}^\circ = -2.37\text{ V}$ vs $E_{\text{Fe}}^\circ = -0.44\text{ V}$).
2. **Impressed Current Cathodic Protection (ICCP):** Uses an external DC power supply to drive electrons continuously into the protected steel structure.

---

# Module 5: Comprehensive Solved Engineering Numericals

## Numerical 1: Poynting Vector & Electromagnetic Power Density
**Problem Statement:**  
In free space, a uniform plane electromagnetic wave has a peak electric field amplitude $E_0 = 100\text{ V/m}$.
Calculate:
1. The intrinsic impedance $\eta_0$ of free space.
2. The peak magnetic field amplitude $H_0$.
3. The time-average Poynting vector magnitude $|\mathbf{S}_{\text{avg}}|$ in $\text{W/m}^2$.
4. Total power passing through a rectangular solar panel area of $2\text{ m} \times 1.5\text{ m}$.

### Solution:

#### Step 1: Intrinsic Impedance ($\eta_0$)
$$\eta_0 = \sqrt{\frac{\mu_0}{\epsilon_0}} = \sqrt{\frac{4\pi \times 10^{-7}}{8.854 \times 10^{-12}}} = 376.73\text{ }\Omega \approx 120\pi\text{ }\Omega$$

#### Step 2: Peak Magnetic Field ($H_0$)
$$H_0 = \frac{E_0}{\eta_0} = \frac{100}{376.73} = 0.2654\text{ A/m}$$

#### Step 3: Time-Average Poynting Vector ($|\mathbf{S}_{\text{avg}}|$)
$$|\mathbf{S}_{\text{avg}}| = \frac{1}{2} E_0 H_0 = \frac{1}{2} \frac{E_0^2}{\eta_0} = \frac{1}{2} \times \frac{100^2}{376.73} = \frac{10,000}{753.46} = 13.272\text{ W/m}^2$$

#### Step 4: Total Power Through Solar Panel Area
$$A = 2\text{ m} \times 1.5\text{ m} = 3.0\text{ m}^2$$

$$P_{\text{total}} = |\mathbf{S}_{\text{avg}}| \times A = 13.272 \times 3.0 = 39.816\text{ Watts}$$

$\blacksquare$

---

## Numerical 2: Nernst Equation & Cell Potential
**Problem Statement:**  
Calculate the cell potential at $25^\circ\text{C}$ ($298.15\text{ K}$) for a Daniell cell operating under non-standard concentration conditions:
$$\text{Zn}(s) | \text{Zn}^{2+}(0.01\text{ M}) || \text{Cu}^{2+}(0.50\text{ M}) | \text{Cu}(s)$$
Given standard reduction potentials: $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.763\text{ V}$, $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.337\text{ V}$.

### Solution:

#### Step 1: Standard Cell Potential ($E^\circ_{\text{cell}}$)
$$E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = +0.337 - (-0.763) = +1.100\text{ Volts}$$

#### Step 2: Cell Reaction & Electrons Transferred ($n$)
- Anode: $\text{Zn}(s) \to \text{Zn}^{2+} + 2e^-$
- Cathode: $\text{Cu}^{2+} + 2e^- \to \text{Cu}(s)$
- Overall: $\text{Zn}(s) + \text{Cu}^{2+}(0.50\text{ M}) \to \text{Zn}^{2+}(0.01\text{ M}) + \text{Cu}(s)$
- Number of electrons transferred: $n = 2$.

#### Step 3: Reaction Quotient ($Q$)
$$Q = \frac{[\text{Zn}^{2+}]}{[\text{Cu}^{2+}]} = \frac{0.01}{0.50} = 0.020$$

#### Step 4: Apply Nernst Equation
$$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.05916}{n} \log_{10} Q$$

$$E_{\text{cell}} = 1.100 - \frac{0.05916}{2} \log_{10}(0.020)$$

$$\log_{10}(0.020) = \log_{10}(2 \times 10^{-2}) = 0.3010 - 2 = -1.6990$$

$$E_{\text{cell}} = 1.100 - (0.02958) \times (-1.6990) = 1.100 + 0.05026 = 1.15026\text{ V} \approx 1.150\text{ V}$$

$\blacksquare$

---

## Numerical 3: Solar PV Fill Factor & Conversion Efficiency
**Problem Statement:**  
A silicon solar cell with active surface area $A = 100\text{ cm}^2$ ($0.01\text{ m}^2$) is tested under AM1.5 global solar irradiance ($E_{\text{sun}} = 1000\text{ W/m}^2$). The measured parameters are:
- Open-circuit voltage ($V_{oc}$) = $0.62\text{ V}$
- Short-circuit current ($I_{sc}$) = $3.5\text{ A}$
- Maximum power point voltage ($V_{mp}$) = $0.52\text{ V}$
- Maximum power point current ($I_{mp}$) = $3.1\text{ A}$

Calculate:
1. Maximum Electrical Power Output ($P_{\text{max}}$).
2. Fill Factor ($FF$) of the solar cell.
3. Power Conversion Efficiency ($\eta$) in percent.

### Solution:

#### Step 1: Maximum Power Output ($P_{\text{max}}$)
$$P_{\text{max}} = V_{mp} \times I_{mp} = 0.52\text{ V} \times 3.1\text{ A} = 1.612\text{ Watts}$$

#### Step 2: Fill Factor ($FF$)
$$FF = \frac{P_{\text{max}}}{V_{oc} \times I_{sc}} = \frac{1.612}{0.62 \times 3.5} = \frac{1.612}{2.170} = 0.74286 \approx 74.29\%$$

#### Step 3: Total Incident Solar Power Input ($P_{\text{in}}$)
$$P_{\text{in}} = A \times E_{\text{sun}} = 0.01\text{ m}^2 \times 1000\text{ W/m}^2 = 10.0\text{ Watts}$$

#### Step 4: Power Conversion Efficiency ($\eta$)
$$\eta = \frac{P_{\text{max}}}{P_{\text{in}}} \times 100 = \frac{1.612}{10.0} \times 100 = 16.12\%$$

$\blacksquare$

---
"""

with open(student_notes_path, "w", encoding="utf-8") as f:
    f.write(student_notes_content)

print(f"Created {student_notes_path} ({len(student_notes_content)} bytes)")

# Teacher Guide Content
teacher_guide_content = r"""# Physics and Energy Chemistry Suite — Teacher's Pedagogical & Mastery Guide

---

## Course Metadata & Pedagogical Objectives
**Course Codes:** PH1021 / CY1021  
**Title:** Physics and Energy Chemistry Suite  
**Target Audience:** First/Second Year Undergraduate Electrical Engineering  

---

## 30-Lecture Detailed Delivery Plan

| Lecture # | Topic / Sub-Topic | Primary Learning Objective | Core Equations | Instructional Method |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | Maxwell's Equations — Differential | Formulate Gauss, Faraday, & Ampere-Maxwell differential laws | $\nabla \cdot \mathbf{D} = \rho_v, \nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}$ | Vector Field Animations |
| **L02** | Displacement Current Density | Derive displacement current $\frac{\partial \mathbf{D}}{\partial t}$ in capacitors | $I_d = C \frac{dV}{dt}$ | Capacitor Circuit Demos |
| **L03** | Electromagnetic Boundary Conditions | Derive tangential and normal $\mathbf{E}, \mathbf{D}, \mathbf{B}, \mathbf{H}$ interface laws | $E_{1t} = E_{2t}, B_{1n} = B_{2n}$ | Boundary Surface Derivations |
| **L04** | EM Waves in Conductors & Skin Depth | Derive wave equation and skin depth $\delta = \sqrt{\frac{2}{\omega \mu \sigma}}$ | $\delta = \sqrt{\frac{2}{\omega \mu \sigma}}$ | AC Resistance Physics |
| **L05** | Poynting Vector & Power Density | Formulate Poynting vector $\mathbf{S} = \mathbf{E} \times \mathbf{H}$ and energy flux | $\mathbf{S}_{\text{avg}} = \frac{1}{2} \text{Re}\{\mathbf{E} \times \mathbf{H}^*\}$ | Electromagnetic Power Demos |
| **L06** | Wave-Particle Duality & Schrödinger | Formulate time-independent Schrödinger wave equation | $-\frac{\hbar^2}{2m} \nabla^2 \psi + V \psi = E \psi$ | Wavefunction Board Work |
| **L07** | Particle in 1D Infinite Potential Box | Derive energy level quantization $E_n = \frac{n^2 h^2}{8 m L^2}$ | $E_n = \frac{n^2 h^2}{8 m L^2}$ | Quantum Box Proofs |
| **L08** | Kronig-Penney Model & Band Gaps | Formulate energy band splitting in crystal lattices | Energy band diagrams | Band Gap Plotting |
| **L09** | Carrier Concentration & Fermi Level | Derive intrinsic carrier density $n_i$ and Mass Action law | $n \cdot p = n_i^2$ | Fermi-Dirac Probability Plot |
| **L10** | p-n Junction Depletion Width | Derive built-in potential $V_{bi}$ and depletion width $W$ | $W = \sqrt{\frac{2\epsilon_s(V_{bi}-V)}{q}(\frac{1}{N_A}+\frac{1}{N_D})}$ | Junction Physics Derivations |
| **L11** | Electrochemistry Fundamentals | Analyze Galvanic vs Electrolytic cell thermodynamics | $\Delta G = -n F E$ | Electrochemical Cell Models |
| **L12** | Nernst Equation Derivation | Derive $E = E^\circ - \frac{R T}{n F} \ln Q$ for non-standard cells | $E = E^\circ - \frac{0.05916}{n} \log_{10} Q$ | Worked Nernst Numerical |
| **L13** | Lithium-Ion Battery Chemistry | Analyze $Li^+$ intercalation at graphite anode & cathode | $\text{LiC}_6 \to \text{C}_6 + \text{Li}^+ + e^-$ | Battery Mechanism Animations |
| **L14** | SEI Layer & Aging Mechanisms | Formulate Solid Electrolyte Interphase growth & SOC/SOH | Battery degradation | SEI Microstructure Review |
| **L15** | Supercapacitors (EDLC vs Pseudocapacitor) | Derive double layer capacitance (Helmholtz layer) | $C = \frac{\epsilon A}{d}$ | EDLC Schematic Diagrams |
| **L16** | Ragone Plot & Energy Storage Comparison | Compare batteries vs supercapacitors vs flywheels | Energy vs Power Density | Ragone Chart Analysis |
| **L17** | Fuel Cell Thermodynamics (PEMFC) | Calculate theoretical efficiency $\eta_{\text{max}} = \frac{\Delta G^\circ}{\Delta H^\circ} = 83\%$ | $\eta_{\text{max}} = \frac{\Delta G}{\Delta H}$ | Fuel Cell Thermodynamics |
| **L18** | Fuel Cell Overpotential Losses | Analyze activation, ohmic, and concentration polarization | Voltage-Current V-I curve | Polarization Curve Plotting |
| **L19** | Solar Cell Physics & Photovoltaic Effect | Derive photon absorption and electron-hole pair collection | $h\nu \ge E_g$ | Solar Cell Cutaway Diagram |
| **L20** | Solar Cell I-V Characteristic Equation | Formulate diode characteristic $I = I_L - I_0(e^{\frac{qV}{n k T}} - 1)$ | $I(V)$ equation | Curve Plotting Workshop |
| **L21** | Solar Cell Efficiency Metrics | Formulate Open-Circuit Voltage $V_{oc}$, Fill Factor $FF$, $\eta$ | $FF = \frac{P_{\text{max}}}{V_{oc} I_{sc}}$ | Worked Solar Cell Problem |
| **L22** | Shockley-Queisser Limit | Analyze single-junction thermodynamic theoretical efficiency | $\eta_{\text{max}} \approx 33.7\%$ | Spectral Loss Analysis |
| **L23** | Dielectric Polarization Mechanics | Formulate electronic, ionic, and orientational polarizations | $P = \epsilon_0 (\epsilon_r - 1) E$ | Dielectric Capacitor Demos |
| **L24** | Magnetic Materials & Ferrites | Compare Ferromagnetic, Ferrimagnetic, Soft/Hard materials | Hysteresis loop $B-H$ | B-H Loop Oscilloscope Demo |
| **L25** | Corrosion Science & Electrochemical Physics | Formulate anodic oxidation and cathodic reduction reactions | $\text{Fe} \to \text{Fe}^{2+} + 2e^-$ | Corrosion Cell Schematics |
| **L26** | Cathodic Protection Engineering | Design Sacrificial Anode (SACP) and Impressed Current (ICCP) | Galvanic series | Pipeline Protection Schematics |
| **L27** | Tafel Extrapolation Method | Determine corrosion current density $i_{\text{corr}}$ via Tafel slope | $\eta = \beta \log(i/i_{\text{corr}})$ | Polarization Curve Fitting |
| **L28** | Industrial Case Study — Li-Ion BESS | Evaluate 1 MW/4 MWh Battery Energy Storage System | SOC estimation algorithm | Utility BESS Field Review |
| **L29** | Industrial Case Study — Utility Solar PV | Evaluate 100 MW solar plant performance ratio & yield | Performance Ratio ($PR$) | Field PV Data Analysis |
| **L30** | Course Synthesis & Mastery Workshop | Comprehensive review of Physics and Energy Chemistry | Whole syllabus scope | Exam Preparation Workshop |

---

## Question Bank & Complete Step-by-Step Marking Rubrics

### Mid-Semester Examination (10 Marks)

#### Question 1 (10 Marks):
A silicon solar cell ($A = 100\text{ cm}^2$) under AM1.5 illumination ($1000\text{ W/m}^2$) gives $V_{oc} = 0.60\text{ V}$, $I_{sc} = 3.6\text{ A}$, $V_{mp} = 0.50\text{ V}$, $I_{mp} = 3.2\text{ A}$.
Calculate:
1. $P_{\text{max}}$. (2 Marks)
2. Fill Factor ($FF$). (4 Marks)
3. Efficiency ($\eta$). (4 Marks)

**Marking Rubric:**
- **Step 1:** $P_{\text{max}} = 0.50 \times 3.2 = 1.60\text{ Watts}$. **(2 Marks)**
- **Step 2:** $FF = \frac{1.60}{0.60 \times 3.6} = \frac{1.60}{2.16} = 0.7407 \approx 74.07\%$. **(4 Marks)**
- **Step 3:** $P_{\text{in}} = 0.01\text{ m}^2 \times 1000\text{ W/m}^2 = 10.0\text{ Watts}$. $\eta = \frac{1.60}{10.0} \times 100 = 16.0\%$. **(4 Marks)**

---
"""

with open(student_notes_path, "w", encoding="utf-8") as f:
    f.write(student_notes_content)

print(f"Created {student_notes_path} ({len(student_notes_content)} bytes)")

# Teacher Guide Content
teacher_guide_content = r"""# Physics and Energy Chemistry Suite — Teacher's Pedagogical & Mastery Guide

---

## Course Metadata & Pedagogical Objectives
**Course Codes:** PH1021 / CY1021  
**Title:** Physics and Energy Chemistry Suite  
**Target Audience:** First/Second Year Undergraduate Electrical Engineering  

---

## 30-Lecture Detailed Delivery Plan

| Lecture # | Topic / Sub-Topic | Primary Learning Objective | Core Equations | Instructional Method |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | Maxwell's Equations — Differential | Formulate Gauss, Faraday, & Ampere-Maxwell differential laws | $\nabla \cdot \mathbf{D} = \rho_v, \nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}$ | Vector Field Animations |
| **L02** | Displacement Current Density | Derive displacement current $\frac{\partial \mathbf{D}}{\partial t}$ in capacitors | $I_d = C \frac{dV}{dt}$ | Capacitor Circuit Demos |
| **L03** | Electromagnetic Boundary Conditions | Derive tangential and normal $\mathbf{E}, \mathbf{D}, \mathbf{B}, \mathbf{H}$ interface laws | $E_{1t} = E_{2t}, B_{1n} = B_{2n}$ | Boundary Surface Derivations |
| **L04** | EM Waves in Conductors & Skin Depth | Derive wave equation and skin depth $\delta = \sqrt{\frac{2}{\omega \mu \sigma}}$ | $\delta = \sqrt{\frac{2}{\omega \mu \sigma}}$ | AC Resistance Physics |
| **L05** | Poynting Vector & Power Density | Formulate Poynting vector $\mathbf{S} = \mathbf{E} \times \mathbf{H}$ and energy flux | $\mathbf{S}_{\text{avg}} = \frac{1}{2} \text{Re}\{\mathbf{E} \times \mathbf{H}^*\}$ | Electromagnetic Power Demos |
| **L06** | Wave-Particle Duality & Schrödinger | Formulate time-independent Schrödinger wave equation | $-\frac{\hbar^2}{2m} \nabla^2 \psi + V \psi = E \psi$ | Wavefunction Board Work |
| **L07** | Particle in 1D Infinite Potential Box | Derive energy level quantization $E_n = \frac{n^2 h^2}{8 m L^2}$ | $E_n = \frac{n^2 h^2}{8 m L^2}$ | Quantum Box Proofs |
| **L08** | Kronig-Penney Model & Band Gaps | Formulate energy band splitting in crystal lattices | Energy band diagrams | Band Gap Plotting |
| **L09** | Carrier Concentration & Fermi Level | Derive intrinsic carrier density $n_i$ and Mass Action law | $n \cdot p = n_i^2$ | Fermi-Dirac Probability Plot |
| **L10** | p-n Junction Depletion Width | Derive built-in potential $V_{bi}$ and depletion width $W$ | $W = \sqrt{\frac{2\epsilon_s(V_{bi}-V)}{q}(\frac{1}{N_A}+\frac{1}{N_D})}$ | Junction Physics Derivations |
| **L11** | Electrochemistry Fundamentals | Analyze Galvanic vs Electrolytic cell thermodynamics | $\Delta G = -n F E$ | Electrochemical Cell Models |
| **L12** | Nernst Equation Derivation | Derive $E = E^\circ - \frac{R T}{n F} \ln Q$ for non-standard cells | $E = E^\circ - \frac{0.05916}{n} \log_{10} Q$ | Worked Nernst Numerical |
| **L13** | Lithium-Ion Battery Chemistry | Analyze $Li^+$ intercalation at graphite anode & cathode | $\text{LiC}_6 \to \text{C}_6 + \text{Li}^+ + e^-$ | Battery Mechanism Animations |
| **L14** | SEI Layer & Aging Mechanisms | Formulate Solid Electrolyte Interphase growth & SOC/SOH | Battery degradation | SEI Microstructure Review |
| **L15** | Supercapacitors (EDLC vs Pseudocapacitor) | Derive double layer capacitance (Helmholtz layer) | $C = \frac{\epsilon A}{d}$ | EDLC Schematic Diagrams |
| **L16** | Ragone Plot & Energy Storage Comparison | Compare batteries vs supercapacitors vs flywheels | Energy vs Power Density | Ragone Chart Analysis |
| **L17** | Fuel Cell Thermodynamics (PEMFC) | Calculate theoretical efficiency $\eta_{\text{max}} = \frac{\Delta G^\circ}{\Delta H^\circ} = 83\%$ | $\eta_{\text{max}} = \frac{\Delta G}{\Delta H}$ | Fuel Cell Thermodynamics |
| **L18** | Fuel Cell Overpotential Losses | Analyze activation, ohmic, and concentration polarization | Voltage-Current V-I curve | Polarization Curve Plotting |
| **L19** | Solar Cell Physics & Photovoltaic Effect | Derive photon absorption and electron-hole pair collection | $h\nu \ge E_g$ | Solar Cell Cutaway Diagram |
| **L20** | Solar Cell I-V Characteristic Equation | Formulate diode characteristic $I = I_L - I_0(e^{\frac{qV}{n k T}} - 1)$ | $I(V)$ equation | Curve Plotting Workshop |
| **L21** | Solar Cell Efficiency Metrics | Formulate Open-Circuit Voltage $V_{oc}$, Fill Factor $FF$, $\eta$ | $FF = \frac{P_{\text{max}}}{V_{oc} I_{sc}}$ | Worked Solar Cell Problem |
| **L22** | Shockley-Queisser Limit | Analyze single-junction thermodynamic theoretical efficiency | $\eta_{\text{max}} \approx 33.7\%$ | Spectral Loss Analysis |
| **L23** | Dielectric Polarization Mechanics | Formulate electronic, ionic, and orientational polarizations | $P = \epsilon_0 (\epsilon_r - 1) E$ | Dielectric Capacitor Demos |
| **L24** | Magnetic Materials & Ferrites | Compare Ferromagnetic, Ferrimagnetic, Soft/Hard materials | Hysteresis loop $B-H$ | B-H Loop Oscilloscope Demo |
| **L25** | Corrosion Science & Electrochemical Physics | Formulate anodic oxidation and cathodic reduction reactions | $\text{Fe} \to \text{Fe}^{2+} + 2e^-$ | Corrosion Cell Schematics |
| **L26** | Cathodic Protection Engineering | Design Sacrificial Anode (SACP) and Impressed Current (ICCP) | Galvanic series | Pipeline Protection Schematics |
| **L27** | Tafel Extrapolation Method | Determine corrosion current density $i_{\text{corr}}$ via Tafel slope | $\eta = \beta \log(i/i_{\text{corr}})$ | Polarization Curve Fitting |
| **L28** | Industrial Case Study — Li-Ion BESS | Evaluate 1 MW/4 MWh Battery Energy Storage System | SOC estimation algorithm | Utility BESS Field Review |
| **L29** | Industrial Case Study — Utility Solar PV | Evaluate 100 MW solar plant performance ratio & yield | Performance Ratio ($PR$) | Field PV Data Analysis |
| **L30** | Course Synthesis & Mastery Workshop | Comprehensive review of Physics and Energy Chemistry | Whole syllabus scope | Exam Preparation Workshop |

---

## Question Bank & Complete Step-by-Step Marking Rubrics

### Mid-Semester Examination (10 Marks)

#### Question 1 (10 Marks):
A silicon solar cell ($A = 100\text{ cm}^2$) under AM1.5 illumination ($1000\text{ W/m}^2$) gives $V_{oc} = 0.60\text{ V}$, $I_{sc} = 3.6\text{ A}$, $V_{mp} = 0.50\text{ V}$, $I_{mp} = 3.2\text{ A}$.
Calculate:
1. $P_{\text{max}}$. (2 Marks)
2. Fill Factor ($FF$). (4 Marks)
3. Efficiency ($\eta$). (4 Marks)

**Marking Rubric:**
- **Step 1:** $P_{\text{max}} = 0.50 \times 3.2 = 1.60\text{ Watts}$. **(2 Marks)**
- **Step 2:** $FF = \frac{1.60}{0.60 \times 3.6} = \frac{1.60}{2.16} = 0.7407 \approx 74.07\%$. **(4 Marks)**
- **Step 3:** $P_{\text{in}} = 0.01\text{ m}^2 \times 1000\text{ W/m}^2 = 10.0\text{ Watts}$. $\eta = \frac{1.60}{10.0} \times 100 = 16.0\%$. **(4 Marks)**

---
"""

with open(teacher_guide_path, "w", encoding="utf-8") as f:
    f.write(teacher_guide_content)

print(f"Created {teacher_guide_path} ({len(teacher_guide_content)} bytes)")
