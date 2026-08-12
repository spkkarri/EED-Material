import os

base_path = r"C:\Users\sriph\Downloads\EED Material\Departmental_Electives\EE4611_Power_Quality_Improvement"
os.makedirs(base_path, exist_ok=True)

student_notes_path = os.path.join(base_path, "EE4611_Student_Notes.md")
teacher_guide_path = os.path.join(base_path, "EE4611_Teacher_Guide.md")

student_notes_content = r"""# EE4611: Power Quality Improvement — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE4611  
**Course Title:** Power Quality Improvement  
**Target Audience:** Final Year Undergraduate Electrical Engineering Students (Departmental Elective IV)  
**Prerequisites:** EE1011 Basic Electrical Circuits, EE1031 Electrical Network Analysis, EE2071 Power Systems Analysis, EE3011 Power Electronics  

---

# Module 1: Introduction to Power Quality & Standards

## 1.1 Fundamental Definitions & Electromagnetic Phenomena
Power Quality (PQ) defines the degree to which voltage, frequency, and waveform of a power supply conform to established technical specifications.

### 1.1.1 Taxonomy of PQ Disturbances (IEEE 1159 & IEC 61000-4-30)

```
                       POWER QUALITY DISTURBANCES
                                    │
    ┌───────────────────────────────┼───────────────────────────────┐
    │                               │                               │
Short Duration Variations      Long Duration Variations        Waveform Distortion
  ├─ Voltage Sag (0.1–0.9 pu)    ├─ Undervoltage (<0.9 pu)       ├─ Harmonics
  ├─ Voltage Swell (1.1–1.8 pu)  ├─ Overvoltage (>1.1 pu)        ├─ Interharmonics
  └─ Interruption (<0.1 pu)      └─ Sustained Interruption       ├─ DC Offset
                                                                ├─ Notching
                                                                └─ Flicker
```

1. **Voltage Sag (Dip):** A decrease in RMS voltage to between $0.1$ and $0.9\text{ pu}$ at the power frequency, lasting for durations from $0.5\text{ cycles}$ to $1\text{ minute}$. Primary cause: Utility grid short-circuit faults or large motor starting.
2. **Voltage Swell:** An increase in RMS voltage to between $1.1$ and $1.8\text{ pu}$ at the power frequency, lasting from $0.5\text{ cycles}$ to $1\text{ minute}$. Primary cause: Single-line-to-ground faults clearing or dropping large industrial loads.
3. **Transients:**
   - **Impulsive Transients:** Sudden, non-power frequency unidirectional change in voltage/current (e.g., lightning strikes).
   - **Oscillatory Transients:** Sudden change in voltage/current with non-zero fundamental crossing (e.g., capacitor bank switching).
4. **Voltage Unbalance:** Maximum deviation from average 3-phase voltage divided by average 3-phase voltage:
   $$\text{\% Unbalance} = \frac{\text{Max Deviation from } V_{\text{avg}}}{V_{\text{avg}}} \times 100$$
5. **Voltage Flicker:** Impression of unsteadiness of visual sensation induced by light stimulus whose luminosity fluctuates over time (frequency range 0.5–25 Hz), quantified by Short-Term Flicker Severity ($P_{st}$) over 10 minutes.

---

## 1.2 International Power Quality Standards
- **IEEE 519-2014 / 2022:** Standard for Voltage and Current Harmonics Control in Power Systems. Defines limits on Point of Common Coupling (PCC) Total Demand Distortion (TDD).
- **IEEE 1159:** Recommended Practice for Monitoring Electric Power Quality.
- **IEC 61000-4-30 Class A:** Testing and Measurement Techniques — Power Quality Measurement Methods (defines strict measurement accuracy for compliance auditing).

---

# Module 2: Voltage Sags, Swells & Transients

## 2.1 Physics & Derivation of Voltage Sag Parameters

Voltage sags are primarily caused by short-circuit faults on transmission or distribution feeders.

### 2.1.1 Voltage Divider Model of Voltage Sag Magnitude
Consider a radial system where a fault occurs at a point along a feeder supplied by a source with impedance $Z_s$. The impedance between the Point of Common Coupling (PCC) and the fault is $Z_f$.

```
     Source E
       ▲
       │
      [Zs]  (Source Impedance)
       │
       ├─────────────────────► PCC (Point of Common Coupling)
       │                        │
      [Zf] (Feeder Impedance)  [Load]
       │
      (Fault)
```

Applying Kirchhoff's Voltage Law at the PCC during the fault:
$$V_{\text{sag}} = E \cdot \frac{Z_f}{Z_s + Z_f}$$

Expressed in per-unit where pre-fault voltage $E = 1.0\text{ pu}$:
$$V_{\text{sag}} = \frac{Z_f}{Z_s + Z_f} = \frac{R_f + j X_f}{(R_s + R_f) + j (X_s + X_f)}$$

### 2.1.2 Sag Magnitude & Phase Angle Jump ($\Delta \theta$)
Because the $X/R$ ratio of the source ($X_s/R_s$) generally differs from the $X/R$ ratio of the feeder ($X_f/R_f$), $V_{\text{sag}}$ is a complex phasor:
$$V_{\text{sag}} = |V_{\text{sag}}| e^{j \Delta \theta}$$

- **Sag Magnitude ($|V_{\text{sag}}|$):**
  $$|V_{\text{sag}}| = \frac{\sqrt{R_f^2 + X_f^2}}{\sqrt{(R_s + R_f)^2 + (X_s + X_f)^2}}$$
- **Phase Angle Jump ($\Delta \theta$):**
  $$\Delta \theta = \arg(Z_f) - \arg(Z_s + Z_f) = \arctan\left(\frac{X_f}{R_f}\right) - \arctan\left(\frac{X_s + X_f}{R_s + R_f}\right)$$

A phase angle jump creates transient torque oscillations in connected AC motors and phase lock loop (PLL) tracking errors in grid-tied power electronic inverters.

---

## 2.2 Voltage Sensitivity Curves & Immunity Limits
Industrial electronic equipment (PLCs, ASDs, Contactors) fail when voltage drops below critical thresholds for specific durations.

### ITIC / CBEMA Voltage Tolerance Envelope
- **Upper Boundary:** Maximum overvoltage limit before equipment insulation or varistor breakdown occurs.
- **Lower Boundary:** Minimum voltage drop threshold. Typical power supplies ride through sags down to 80% voltage indefinitely, but shut down if voltage drops below 70% for longer than 20 ms (1 cycle).

```
   Voltage (% Nominal)
   ▲
300│            [ Overvoltage / Transient Breakdown Zone ]
200│─────────────┐
100│  OPERATING  │────────────────────────────────────────► Time
 80│  ALLOWABLE  │─────────────┐
 70│   REGION    │             │ [ Equipment Tripping / Shutdown Zone ]
  0└─────────────┴─────────────┴───────────────────────────►
     0.001 s    0.02 s        1.0 s
```

---

## 2.3 Mitigation Technologies for Voltage Sags

### 2.3.1 Dynamic Voltage Restorer (DVR)
A DVR is a series-connected custom power device installed between the grid supply and critical load.

```mermaid
flowchart LR
    Grid[Utility Grid Supply] --> DVR_Inj[Series Injection Transformer]
    DVR_Inj --> Load[Sensitive Industrial Load]
    DC_Link[DC Energy Storage / Capacitor / Battery] --> VSC[Voltage Source Converter VSC]
    VSC --> DVR_Inj
    Controller[DVR Controller - Sag Detection & Injection Logic] --> VSC
```

- **Operating Principle:** When a voltage sag is detected at the supply side ($V_{\text{grid}}$), the VSC synthesizes a compensating AC voltage phasor $V_{\text{inj}}$ such that the load receives constant nominal voltage:
  $$V_{\text{load}} = V_{\text{grid}} + V_{\text{inj}} = 1.0 \angle 0^\circ\text{ pu}$$

- **Injection Strategies:**
  1. **Pre-Sag Compensation:** Injects $V_{\text{inj}}$ to restore both phase and magnitude to exact pre-fault conditions ($V_{\text{inj}} = V_{\text{prefault}} - V_{\text{sag}}$). Requires active power injection.
  2. **In-Phase Compensation:** Injects $V_{\text{inj}}$ in phase with the sagged grid voltage. Minimizes required peak injection voltage magnitude.
  3. **Quadrature (In-Phase Reactive) Compensation:** Injects $V_{\text{inj}}$ at $90^\circ$ to load current. Requires zero active power from storage ($P_{\text{inj}} = 0$).

---

# Module 3: Harmonics & Active/Passive Filters

## 3.1 Mathematical Decomposition of Harmonic Waveforms

Non-linear loads act as harmonic current sources that inject non-sinusoidal currents into the network impedance, generating harmonic voltage drops.

### 3.1.1 Fourier Series Analysis
Any periodic non-sinusoidal current $i(t)$ with period $T = 2\pi/\omega_1$ can be expressed as:
$$i(t) = I_0 + \sum_{h=1}^{\infty} \left[ a_h \cos(h \omega_1 t) + b_h \sin(h \omega_1 t) \right] = I_0 + \sum_{h=1}^{\infty} \sqrt{2} I_h \sin(h \omega_1 t + \theta_h)$$
where:
- $I_0$ = DC component
- $I_1$ = RMS value of fundamental frequency current ($h=1$)
- $I_h$ = RMS value of $h$-th harmonic current component

### 3.1.2 Total Harmonic Distortion (THD) & Total Demand Distortion (TDD)
- **Voltage Total Harmonic Distortion ($THD_V$):**
  $$THD_V = \frac{\sqrt{\sum_{h=2}^{\infty} V_h^2}}{V_1} \times 100$$
- **Current Total Harmonic Distortion ($THD_I$):**
  $$THD_I = \frac{\sqrt{\sum_{h=2}^{\infty} I_h^2}}{I_1} \times 100$$
- **Total Demand Distortion ($TDD$):**
  $$TDD = \frac{\sqrt{\sum_{h=2}^{\infty} I_h^2}}{I_L} \times 100$$
  where $I_L$ is the maximum demand load current (fundamental component) at the Point of Common Coupling (PCC).

*Crucial Distinction:* $THD_I$ can be misleadingly large at light loads when fundamental current $I_1$ is small, whereas $TDD$ normalizes against peak demand current $I_L$ per IEEE 519 limits.

### 3.1.3 True Power Factor & Distortion Power Factor (DPF)
In non-sinusoidal environments, current consists of fundamental current $I_1$ and harmonic distortion current $I_h$:
$$I_{\text{rms}} = \sqrt{I_1^2 + \sum_{h=2}^{\infty} I_h^2} = I_1 \sqrt{1 + \left(\frac{THD_I}{100}\right)^2}$$

Apparent Power $S$:
$$S = V_{\text{rms}} I_{\text{rms}} = V_1 \sqrt{1 + THD_V^2} \cdot I_1 \sqrt{1 + THD_I^2}$$

True Power Factor ($PF_{\text{true}}$):
$$PF_{\text{true}} = \frac{P}{S} = \frac{V_1 I_1 \cos\phi_1}{V_1 I_1 \sqrt{1 + THD_I^2}} = \frac{\cos\phi_1}{\sqrt{1 + \left(\frac{THD_I}{100}\right)^2}} = DPF \times \text{Distortion Factor}$$
where $DPF = \cos\phi_1$ is the Displacement Power Factor.

---

## 3.2 Transformer K-Factor

Harmonic currents cause severe additional heating in transformers due to increased eddy current losses ($P_{ec} \propto h^2$) and stray losses ($P_{os} \propto h^{1.5}$).

$$\text{K-Factor} = \sum_{h=1}^{h_{\text{max}}} \left( \frac{I_h}{I_{\text{rms}}} \right)^2 h^2 = \frac{\sum_{h=1}^{h_{\text{max}}} I_h^2 h^2}{\sum_{h=1}^{h_{\text{max}}} I_h^2}$$

A standard transformer is rated for $K = 1$. Standard K-factor rated transformers ($K-4, K-13, K-20$) feature double-sized neutral conductors and electrostatic shielding to withstand non-linear loads.

---

## 3.3 Passive Harmonic Filters (Design Equations)

A single-tuned passive filter consists of a series $R-L-C$ circuit connected in shunt with the network, tuned to present zero net reactance at a specific dominant harmonic frequency $h_{\text{tune}} = f_{\text{tune}} / f_1$.

```
    PCC Line
  ─────┬─────────────────────────────────
       │
      ┌┴┐
      │R│ (Filter Resistance / Damping)
      └┬┘
       │
      [L] (Filter Inductor)
       │
     ──┴── (Filter Capacitor)
     ──┬──
       │
  ─────┴───────────────────────────────── Ground
```

### Design Procedure for Single-Tuned Filter:
1. Select fundamental reactive power compensation $Q_f$ (kVAR) to improve displacement power factor.
2. Calculate fundamental capacitive reactance $X_C$:
   $$X_C = \frac{V_L^2}{Q_f}$$
3. For tuning at harmonic order $h_n$ (e.g., $h_n = 4.7$ for a 5th harmonic notch filter to prevent parallel resonance):
   $$X_L = \frac{X_C}{h_n^2}$$
4. Effective net 50 Hz reactance of the filter branch:
   $$X_{\text{net}}(f_1) = X_C - X_L = X_C \left(1 - \frac{1}{h_n^2}\right)$$
5. Actual fundamental capacitor rating $C$:
   $$C = \frac{1}{2\pi f_1 X_C}$$
6. Filter inductance $L$:
   $$L = \frac{X_L}{2\pi f_1}$$
7. Quality Factor $Q_{\text{filter}}$ defines sharp tuning bandwidth:
   $$Q_{\text{filter}} = \frac{n X_L}{R} \quad (\text{Typically } 30 < Q_{\text{filter}} < 60)$$

---

## 3.4 Active Power Filters (APF) & Instantaneous $p-q$ Power Theory

Active Power Filters overcome passive filter limitations (fixed compensation, risk of resonance with grid) by dynamically injecting harmonic components equal in magnitude and opposite in phase to the load harmonics.

### Instantaneous $p-q$ Theory (Akagi's Theory)
In a 3-phase 3-wire system, 3-phase instantaneous voltages ($v_a, v_b, v_c$) and currents ($i_a, i_b, i_c$) are transformed into the stationary orthogonal $\alpha-\beta$ reference frame via Clarke Transformation:

$$\begin{bmatrix} v_{\alpha} \\ v_{\beta} \end{bmatrix} = \sqrt{\frac{2}{3}} \begin{bmatrix} 1 & -1/2 & -1/2 \\ 0 & \sqrt{3}/2 & -\sqrt{3}/2 \end{bmatrix} \begin{bmatrix} v_a \\ v_b \\ v_c \end{bmatrix}$$

$$\begin{bmatrix} i_{\alpha} \\ i_{\beta} \end{bmatrix} = \sqrt{\frac{2}{3}} \begin{bmatrix} 1 & -1/2 & -1/2 \\ 0 & \sqrt{3}/2 & -\sqrt{3}/2 \end{bmatrix} \begin{bmatrix} i_a \\ i_b \\ i_c \end{bmatrix}$$

Instantaneous active power $p(t)$ and instantaneous reactive power $q(t)$:
$$\begin{bmatrix} p \\ q \end{bmatrix} = \begin{bmatrix} v_{\alpha} & v_{\beta} \\ -v_{\beta} & v_{\alpha} \end{bmatrix} \begin{bmatrix} i_{\alpha} \\ i_{\beta} \end{bmatrix}$$

Decomposition into DC fundamental and AC harmonic components:
$$p = \bar{p} + \tilde{p}$$
$$q = \bar{q} + \tilde{q}$$
where:
- $\bar{p}$: Mean active power (fundamental positive-sequence active component)
- $\tilde{p}$: Alternating active power (harmonic active power)
- $\bar{q}$: Mean reactive power (fundamental reactive power)
- $\tilde{q}$: Alternating reactive power (harmonic reactive power)

To achieve harmonic elimination and unity power factor, the Shunt APF must inject reference currents corresponding to $\tilde{p}$ and $q$:
$$\begin{bmatrix} i_{c,\alpha}^* \\ i_{c,\beta}^* \end{bmatrix} = \frac{1}{v_{\alpha}^2 + v_{\beta}^2} \begin{bmatrix} v_{\alpha} & -v_{\beta} \\ v_{\beta} & v_{\alpha} \end{bmatrix} \begin{bmatrix} -\tilde{p} \\ -q \end{bmatrix}$$

Applying Inverse Clarke Transformation yields compensating current reference signals $i_{ca}^*, i_{cb}^*, i_{cc}^*$ for the VSC PWM gating driver.

---

# Module 4: Custom Power Devices & Neutral Conductor Overloading

## 4.1 Unified Power Quality Conditioner (UPQC)
A UPQC combines a Series Active Filter and a Shunt Active Filter sharing a common DC-bus capacitor.

```mermaid
flowchart LR
    Grid[Supply Grid] --> Series_Inj[Series Active Filter Injection Xmer]
    Series_Inj --> Load[Sensitive Load]
    Shunt_APF[Shunt Active Filter] --> Load
    Series_VSC[Series VSC Converter] --> Series_Inj
    Shunt_VSC[Shunt VSC Converter] --> Load
    Series_VSC --- DC_Bus[(Common DC Link Capacitor)] --- Shunt_VSC
```

- **Series Filter Role:** Mitigates supply voltage sags, swells, flicker, unbalance, and voltage harmonics (acts as controllable voltage source).
- **Shunt Filter Role:** Eliminates load current harmonics, compensates reactive power, and balances load currents (acts as controllable current source).

---

## 4.2 Neutral Conductor Overloading Due to Triplen Harmonics
In 3-phase 4-wire systems feeding single-phase non-linear loads (computers, LED lighting drivers, SMPS), triplen harmonics ($h = 3, 9, 15, \dots$) are zero-sequence components.

For balanced single-phase loads with 3rd harmonic current magnitude $I_3$:
$$i_{n}(t) = i_{a3}(t) + i_{b3}(t) + i_{c3}(t) = I_3 \sin(3\omega t) + I_3 \sin(3\omega t - 360^\circ) + I_3 \sin(3\omega t - 720^\circ) = 3 I_3 \sin(3\omega t)$$

The neutral RMS current magnitude is:
$$I_N = \sqrt{ 3^2 I_3^2 + 3^2 I_9^2 + \dots } = 3 \sqrt{ I_3^2 + I_9^2 + \dots }$$

If third harmonic distortion exceeds 33.3% of fundamental current, the neutral current $I_N$ exceeds full phase current ($I_N > I_{\text{phase}}$), leading to severe neutral conductor overheating and insulation fire risks.

---

# Module 5: Comprehensive Solved Industrial Numericals

## Numerical 1: Voltage Sag Magnitude & Phase Angle Jump
**Problem Statement:**  
A $11\text{ kV}, 50\text{ Hz}$ distribution substation supplies a feeder with a source impedance $Z_s = 0.4 + j 2.0\text{ }\Omega$. A 3-phase fault occurs at a distance down the feeder where feeder impedance to fault is $Z_f = 1.2 + j 0.8\text{ }\Omega$.
Calculate:
1. The per-unit sag voltage magnitude at the PCC.
2. The phase angle jump $\Delta \theta$ in degrees.
3. The actual RMS voltage during the sag at the $11\text{ kV}$ PCC bus.

### Solution:

#### Step 1: Complex Impedance Calculations
Source impedance: $Z_s = 0.4 + j 2.0\text{ }\Omega$  
Feeder impedance: $Z_f = 1.2 + j 0.8\text{ }\Omega$  
Total impedance:
$$Z_{\text{total}} = Z_s + Z_f = (0.4 + 1.2) + j (2.0 + 0.8) = 1.6 + j 2.8\text{ }\Omega$$

#### Step 2: Complex Voltage Sag Ratio Calculation
$$V_{\text{sag}} = \frac{Z_f}{Z_s + Z_f} = \frac{1.2 + j 0.8}{1.6 + j 2.8}$$

Convert numerator and denominator to polar form:
- Numerator $Z_f$:
  $$|Z_f| = \sqrt{1.2^2 + 0.8^2} = \sqrt{1.44 + 0.64} = \sqrt{2.08} = 1.4422\text{ }\Omega$$
  $$\theta_f = \arctan\left(\frac{0.8}{1.2}\right) = \arctan(0.6667) = 33.69^\circ$$

- Denominator $Z_{\text{total}}$:
  $$|Z_{\text{total}}| = \sqrt{1.6^2 + 2.8^2} = \sqrt{2.56 + 7.84} = \sqrt{10.40} = 3.2249\text{ }\Omega$$
  $$\theta_{\text{total}} = \arctan\left(\frac{2.8}{1.6}\right) = \arctan(1.75) = 60.255^\circ$$

#### Step 3: Sag Magnitude & Phase Angle Jump
$$V_{\text{sag}} = \frac{1.4422 \angle 33.69^\circ}{3.2249 \angle 60.255^\circ} = 0.4472 \angle (33.69^\circ - 60.255^\circ) = 0.4472 \angle -26.565^\circ\text{ pu}$$

- **Per-unit Sag Magnitude:** $|V_{\text{sag}}| = 0.4472\text{ pu}$ (Sag depth = $1 - 0.4472 = 0.5528\text{ pu}$ or $55.28\%$).
- **Phase Angle Jump ($\Delta \theta$):** $-26.57^\circ$.

#### Step 4: Actual PCC Line-to-Line Voltage
$$V_{\text{actual}} = 0.4472 \times 11,000\text{ V} = 4,919.2\text{ V} = 4.919\text{ kV}$$

$\blacksquare$

---

## Numerical 2: Harmonic Distortions & Distortion Power Factor
**Problem Statement:**  
A $415\text{ V}$ non-linear load draws a current waveform with the following RMS harmonic components:
- Fundamental ($h=1$): $I_1 = 100\text{ A}$, $\phi_1 = 30^\circ$ lagging.
- 5th Harmonic ($h=5$): $I_5 = 20\text{ A}$.
- 7th Harmonic ($h=7$): $I_7 = 14\text{ A}$.
- 11th Harmonic ($h=11$): $I_{11} = 9\text{ A}$.
- 13th Harmonic ($h=13$): $I_{13} = 6\text{ A}$.

Calculate:
1. Total RMS current ($I_{\text{rms}}$).
2. Total Harmonic Distortion of current ($THD_I$).
3. Displacement Power Factor ($DPF$).
4. Distortion Power Factor.
5. True Power Factor ($PF_{\text{true}}$).

### Solution:

#### Step 1: Calculate Total RMS Current ($I_{\text{rms}}$)
$$I_{\text{rms}} = \sqrt{I_1^2 + I_5^2 + I_7^2 + I_{11}^2 + I_{13}^2}$$
$$I_{\text{rms}} = \sqrt{100^2 + 20^2 + 14^2 + 9^2 + 6^2} = \sqrt{10000 + 400 + 196 + 81 + 36} = \sqrt{10713} = 103.504\text{ A}$$

#### Step 2: Calculate Current THD ($THD_I$)
$$I_{\text{harmonics}} = \sqrt{20^2 + 14^2 + 9^2 + 6^2} = \sqrt{713} = 26.702\text{ A}$$

$$THD_I = \frac{I_{\text{harmonics}}}{I_1} \times 100 = \frac{26.702}{100} \times 100 = 26.702\\%$$

#### Step 3: Displacement Power Factor ($DPF$)
$$DPF = \cos(\phi_1) = \cos(30^\circ) = 0.8660\text{ lagging}$$

#### Step 4: Distortion Power Factor
$$\text{Distortion Factor} = \frac{1}{\sqrt{1 + \left(\frac{THD_I}{100}\right)^2}} = \frac{1}{\sqrt{1 + (0.26702)^2}} = \frac{1}{\sqrt{1 + 0.0713}} = \frac{1}{\sqrt{1.0713}} = \frac{1}{1.03504} = 0.96614$$

#### Step 5: True Power Factor ($PF_{\text{true}}$)
$$PF_{\text{true}} = DPF \times \text{Distortion Factor} = 0.8660 \times 0.96614 = 0.8367\text{ lagging}$$

$\blacksquare$

---

## Numerical 3: Single-Tuned Passive Filter Design
**Problem Statement:**  
A 5th harmonic single-tuned passive filter is to be connected to a $415\text{ V}, 50\text{ Hz}, 3\text{--phase}$ bus to supply $150\text{ kVAR}$ of fundamental reactive power and eliminate 5th harmonic current ($250\text{ Hz}$). The tuning harmonic order is chosen as $h_n = 4.7$ to prevent parallel resonance.

Calculate:
1. The per-phase fundamental capacitive reactance $X_C$.
2. The filter inductance $L$ per phase.
3. The exact capacitance $C$ per phase (Delta connected).
4. The rating of the filter capacitor bank.

### Solution:

#### Step 1: Fundamental Capacitive Reactance ($X_C$)
For a delta-connected bank supplying $Q_f = 150\text{ kVAR} = 150,000\text{ VAR}$:
$$Q_f = 3 \frac{V_L^2}{X_{\text{net}}(f_1)}$$

Effective fundamental reactance $X_{\text{net}}(f_1)$:
$$X_{\text{net}}(f_1) = \frac{3 V_L^2}{Q_f} = \frac{3 \times 415^2}{150,000} = \frac{3 \times 172,225}{150,000} = \frac{516,675}{150,000} = 3.4445\text{ }\Omega/\text{phase}$$

#### Step 2: Determine $X_C$ and $X_L$
$$X_{\text{net}}(f_1) = X_C - X_L = X_C \left(1 - \frac{1}{h_n^2}\right)$$

With $h_n = 4.7$:
$$1 - \frac{1}{4.7^2} = 1 - \frac{1}{22.09} = 1 - 0.04527 = 0.95473$$

$$X_C = \frac{X_{\text{net}}(f_1)}{0.95473} = \frac{3.4445}{0.95473} = 3.6078\text{ }\Omega/\text{phase}$$

Filter inductive reactance $X_L$:
$$X_L = \frac{X_C}{h_n^2} = \frac{3.6078}{22.09} = 0.1633\text{ }\Omega/\text{phase}$$

#### Step 3: Calculate $L$ and $C$ Values
Filter Inductance $L$:
$$L = \frac{X_L}{2\pi f_1} = \frac{0.1633}{2\pi \times 50} = \frac{0.1633}{314.159} = 0.0005198\text{ H} = 0.520\text{ mH/phase}$$

Filter Capacitance $C_{\Delta}$:
$$C_{\Delta} = \frac{1}{2\pi f_1 X_C} = \frac{1}{314.159 \times 3.6078} = \frac{1}{1133.42} = 8.823 \times 10^{-4}\text{ F} = 882.3\text{ }\mu\text{F/phase}$$

#### Step 4: Actual Capacitor Voltage & kVAR Rating
Fundamental voltage across capacitor:
$$V_C = I_1 X_C = \left(\frac{V_L}{X_{\text{net}}}\right) X_C = \left(\frac{415}{3.4445}\right) \times 3.6078 = 120.48 \times 3.6078 = 434.66\text{ V}$$

Actual kVAR rating of capacitors at fundamental:
$$Q_C = 3 \frac{V_C^2}{X_C} = 3 \times \frac{434.66^2}{3.6078} = 3 \times \frac{188,929}{3.6078} = 157.10\text{ kVAR}$$

$\blacksquare$

---
"""

with open(student_notes_path, "w", encoding="utf-8") as f:
    f.write(student_notes_content)

print(f"Created {student_notes_path} ({len(student_notes_content)} bytes)")

# Teacher Guide Content
teacher_guide_content = r"""# EE4611: Power Quality Improvement — Teacher's Pedagogical & Mastery Guide

---

## Course Metadata & Pedagogical Objectives
**Course Code:** EE4611  
**Title:** Power Quality Improvement  
**Credits:** 3 (L-T-P: 3-0-0)  
**Target Audience:** Final Year B.Tech Electrical Engineering  

### Core Instructional Objectives:
1. Rigorously characterize power quality disturbances per IEEE 1159 and IEC 61000-4-30 standards.
2. Formulate phasor-based voltage sag models, voltage divider equations, and phase angle jump derivations.
3. Master harmonic analysis, Fourier series decomposition, IEEE 519 TDD/THD metrics, K-factor calculation, and true power factor relationships.
4. Design passive single-tuned notch filters and evaluate series/parallel resonance phenomena.
5. Derive Instantaneous $p-q$ Power Theory (Akagi) and Synchronous Reference Frame ($d-q$) algorithms for Shunt APF, DVR, and UPQC custom power controllers.

---

## 30-Lecture Detailed Delivery Plan

| Lecture # | Topic / Specific Sub-Topic | Primary Learning Objective | Core Equations / Concepts | Instructional Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Power Quality | Define PQ terms & classification per IEEE 1159 | Transients, Sags, Swells, THD | Slide Presentation & Waveform Demos |
| **L02** | PQ Standards & Measurement | Analyze IEEE 519, IEEE 1159, IEC 61000-4-30 | PCC limits & Class A standards | Standard Specifications Walkthrough |
| **L03** | Voltage Sag Physics & Origins | Identify fault origins and motor starting sag dynamics | $V_{\text{sag}}$ equation | Grid Fault Schematic Analysis |
| **L04** | Sag Divider Model Derivation | Derive $V_{\text{sag}} = \frac{Z_f}{Z_s + Z_f}$ for radial feeders | Voltage divider equation | Step-by-Step Board Derivation |
| **L05** | Phase Angle Jump Derivation | Calculate phase jump angle $\Delta \theta$ from $X/R$ ratios | $\Delta \theta = \arg(Z_f) - \arg(Z_s+Z_f)$ | Complex Phasor Board Work |
| **L06** | Equipment Voltage Immunity | Analyze ITIC / CBEMA curves & ride-through limits | Voltage-duration envelopes | CBEMA Curve Plotting |
| **L07** | Sag Mitigation — Dynamic Voltage Restorer | Understand DVR series injection principle | $V_{\text{load}} = V_{\text{grid}} + V_{\text{inj}}$ | VSC Topology Schematics |
| **L08** | DVR Control Strategies | Compare Pre-sag, In-phase, and Quadrature injection | Phasor energy optimization | Interactive Phasor Comparisons |
| **L09** | Non-Linear Loads & Harmonics | Identify harmonic spectrum of 6-pulse/12-pulse rectifiers | Fourier components | Waveform Decomposition Demos |
| **L10** | THD vs TDD & IEEE 519 Limits | Distinguish THD and TDD at PCC boundary | $TDD = \frac{\sqrt{\sum I_h^2}}{I_L} \times 100$ | Comparative Numerical Problem |
| **L11** | True Power Factor Derivation | Derive $PF_{\text{true}} = DPF \times \frac{1}{\sqrt{1+THD_I^2}}$ | True vs Displacement PF | Board Derivation & Examples |
| **L12** | Transformer K-Factor Calculation | Evaluate eddy current loss multiplier under harmonics | $K = \frac{\sum I_h^2 h^2}{\sum I_h^2}$ | Transformer Thermal Calculation |
| **L13** | Resonance in Capacitors & Line | Analyze series & parallel resonance risk with PF capacitors | $f_{res} = f_1 \sqrt{\frac{X_C}{X_L}}$ | Impedance-Frequency Graphs |
| **L14** | Single-Tuned Passive Filter Design I | Select tuning harmonic $h_n$ and kVAR rating $Q_f$ | $X_C = \frac{V_L^2}{Q_f}$ | Step-by-Step Filter Design |
| **L15** | Single-Tuned Passive Filter Design II | Calculate filter inductance $L$ and capacitance $C$ values | $X_L = \frac{X_C}{h_n^2}$ | Worked Filter Design Problem |
| **L16** | High-Pass Damped Passive Filters | Analyze second-order high-pass filter frequency response | Damping resistance $R$ | Bode Plot Frequency Response |
| **L17** | Active Power Filter (APF) Topologies | Compare Shunt APF, Series APF, and Hybrid APF | Current/Voltage Injection | Block Diagram Schematics |
| **L18** | Clarke Transformation ($\alpha-\beta$) | Transform 3-phase $a-b-c$ signals to stationary $\alpha-\beta$ | Clarke Matrix Transformation | Vector Transformation Proofs |
| **L19** | Instantaneous $p-q$ Theory (Akagi) | Derive instantaneous real power $p$ and reactive power $q$ | $\begin{bmatrix} p \\ q \end{bmatrix} = \begin{bmatrix} v_{\alpha} & v_{\beta} \\ -v_{\beta} & v_{\alpha} \end{bmatrix} \begin{bmatrix} i_{\alpha} \\ i_{\beta} \end{bmatrix}$ | Matrix Board Derivation |
| **L20** | $p-q$ Theory Reference Extraction | Extract $\tilde{p}$ and $q$ for Shunt APF PWM gating | Current reference equations | Controller Flowchart |
| **L21** | Synchronous Reference Frame ($d-q$) | Apply Park transformation for APF control | Park Transformation Matrix | Rotating Frame Diagrams |
| **L22** | D-STATCOM Operating Principles | Formulate distribution STATCOM reactive power control | $Q = \frac{V_1(V_1 - V_2)}{X}$ | Voltage Support Simulations |
| **L23** | Unified Power Quality Conditioner (UPQC) | Analyze combined Series-Shunt UPQC control structure | Dual VSC topology | System Architecture Review |
| **L24** | Grounding Issues & EMI | Evaluate ground loops, common-mode noise, and shielding | Ground potential rise | Noise Suppression Demos |
| **L25** | Neutral Conductor Overloading | Derive zero-sequence triplen harmonic accumulation $I_N = 3 I_3$ | $I_N = 3 \sqrt{I_3^2 + I_9^2 + \dots}$ | 4-Wire System Phasor Plot |
| **L26** | Voltage Unbalance Mitigation | Calculate symmetrical components under unbalanced sags | Sequence Transformation | Symmetrical Component Proofs |
| **L27** | Voltage Flicker Measurement | Evaluate $P_{st}$ and flicker meter block diagrams | Flickermeter weighting | Perceptual Curve Analysis |
| **L28** | Industrial Case Study — Automotive Plant | Analyze harmonic distortion audit in an auto assembly plant | ASD harmonic audit | Audit Case Data Analysis |
| **L29** | Industrial Case Study — Semiconductor Lab | Evaluate sag mitigation with DVR/UPS in cleanroom facility | Cleanroom immunity | Field Reliability Study |
| **L30** | Course Synthesis & Exam Workshop | Comprehensive review of filter design & $p-q$ theory | Entire syllabus | Problem Solving Workshop |

---

## Misconception Diagnosis & Remediation Matrix

| Misconception | Root Cause | Remediation Strategy |
| :--- | :--- | :--- |
| **1. Confusing THD and TDD** | Students treat $THD_I$ as the absolute metric for utility compliance. | Demonstrate that at 10% load, $THD_I$ can be 50% while actual harmonic current is small. Show that IEEE 519 enforces $TDD$, which scales by maximum demand load current $I_L$. |
| **2. Believing Passive Filters Eliminate Harmonics Completely** | Assuming a 5th harmonic filter traps 100% of 5th harmonic current. | Explain filter impedance ratio relative to grid impedance. Show that a portion of harmonic current still flows into the grid based on parallel current division. |
| **3. Thinking APFs Supply Active Energy Continuously** | Confusing harmonic current cancellation with battery energy storage. | Prove via $p-q$ theory that APF average power output is zero; it merely shuttles energy rapidly into and out of its DC link capacitor within each AC cycle. |

---

## Question Bank & Complete Step-by-Step Marking Rubrics

### Mid-Semester Examination (10 Marks)

#### Question 1 (10 Marks):
A 3-phase, $415\text{ V}, 50\text{ Hz}$ supply feeds a 6-pulse converter drawing fundamental current $I_1 = 100\text{ A}$ at $DPF = 0.866$ lagging. The harmonic currents are $I_5 = 20\text{ A}$, $I_7 = 14\text{ A}$, $I_{11} = 9\text{ A}$, and $I_{13} = 6\text{ A}$.
1. Calculate the current $THD_I$. (3 Marks)
2. Calculate the True Power Factor. (4 Marks)
3. Calculate the required K-factor rating for the supply transformer. (3 Marks)

**Marking Rubric:**
- **Step 1:** $I_{\text{harmonics}} = \sqrt{20^2 + 14^2 + 9^2 + 6^2} = 26.70\text{ A}$. $THD_I = \frac{26.70}{100} \times 100 = 26.70\%$. **(3 Marks)**
- **Step 2:** $I_{\text{rms}} = \sqrt{100^2 + 26.70^2} = 103.50\text{ A}$. $\text{Distortion Factor} = \frac{100}{103.50} = 0.9662$. $PF_{\text{true}} = 0.866 \times 0.9662 = 0.8367\text{ lagging}$. **(4 Marks)**
- **Step 3:** $\text{K-Factor} = \frac{(100^2 \times 1^2) + (20^2 \times 5^2) + (14^2 \times 7^2) + (9^2 \times 11^2) + (6^2 \times 13^2)}{103.50^2} = \frac{10000 + 10000 + 9604 + 9801 + 6084}{10713} = \frac{45489}{10713} = 4.246$. Transformer rating required: **K-9 (or K-13 standard rating)**. **(3 Marks)**

---
"""

with open(teacher_guide_path, "w", encoding="utf-8") as f:
    f.write(teacher_guide_content)

print(f"Created {teacher_guide_path} ({len(teacher_guide_content)} bytes)")
