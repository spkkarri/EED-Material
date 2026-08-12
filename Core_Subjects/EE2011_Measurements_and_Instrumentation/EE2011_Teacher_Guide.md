# EE2011: Measurements and Instrumentation
## Pedagogical & Mastery Teacher Guide

---

# Section 1: Comprehensive 30-Lecture Execution Plan

This lecture plan provides a lecture-by-lecture guide for delivering a 3-credit semester course in **EE2011: Measurements and Instrumentation**.

```
+-------------------------------------------------------------------------------------------------------------------------+
| L#  | Module | Topic Title                           | Core Learning Objectives & Whiteboard Plan                       |
+-----+--------+---------------------------------------+------------------------------------------------------------------+
| L01 | Mod 1  | Course Intro & System Characteristics | Static vs dynamic metrics; Accuracy, Precision, Sensitivity.     |
| L02 | Mod 1  | Errors & Classification               | Systematic vs Random errors; Calibration strategies & sources.   |
| L03 | Mod 1  | Statistical Error Analysis            | Gaussian distribution, Mean, Std Dev, Probable Error derivations.|
| L04 | Mod 1  | Limiting Errors                       | FSD accuracy rating vs actual reading error analysis.             |
| L05 | Mod 1  | Uncertainty Propagation               | RSS Kline-McClintock method, Partial derivative sensitivity.     |
| L06 | Mod 1  | Module 1 Problem Solving              | Workshop on error propagation and limiting error numericals.     |
| L07 | Mod 2  | Torques & Operating Principles        | Deflecting, Controlling, Damping torques; Spring control math.  |
| L08 | Mod 2  | PMMC Instruments                      | Construction, torque $T_d = G I$, scale linearity, eddy damping. |
| L09 | Mod 2  | Range Extension: Ammeter & Voltmeter  | Shunts, Multipliers, Swamping resistance, temperature effects.   |
| L10 | Mod 2  | Moving Iron (MI) Instruments          | Attraction & Repulsion types; Torque equation $T_d=0.5 I^2 dL/d\theta$.|
| L11 | Mod 2  | Electrodynamometer Principles         | Fixed & moving coil torque derivation $T_d = i_1 i_2 dM/d\theta$.|
| L12 | Mod 2  | Electrodynamometer Wattmeter          | Power measurement, Pressure coil inductance error & correction.  |
| L13 | Mod 2  | 3-Phase Power Measurement             | 2-Wattmeter method derivation, power factor $\tan\phi$ formula.  |
| L14 | Mod 2  | Module 2 Numerical Workshop           | Solved numericals on PMMC, MI, Wattmeter, & range extension.     |
| L15 | Mod 3  | DC Bridges: Wheatstone & Sensitivity  | Balance derivation, Sensitivity $S_V$, Galvanometer selection.   |
| L16 | Mod 3  | Kelvin Double Bridge                   | Low resistance measurement, Lead resistance cancellation proof.    |
| L17 | Mod 3  | High Resistance & Earth Testing       | Loss of charge method, Megger internal ratiometer, Earth tester.|
| L18 | Mod 3  | AC Bridges Fundamentals                | General complex balance $Z_1 Z_4 = Z_2 Z_3$, phasor construction.|
| L19 | Mod 3  | Maxwell's & Hay's Bridges             | Medium Q ($1<Q<10$) vs High Q ($Q>10$) inductance measurement.    |
| L20 | Mod 3  | Anderson's Bridge                      | 6-arm network, balance equation independent of coil quality.     |
| L21 | Mod 3  | Schering Bridge                        | Capacitance, dielectric loss $\tan\delta$, shielding technique.  |
| L22 | Mod 3  | Wien's Bridge                          | Frequency measurement, harmonic distortion analysis.            |
| L23 | Mod 3  | Module 3 Numerical Workshop           | AC/DC bridge balance and phasor diagram practice session.        |
| L24 | Mod 4  | Current Transformers (CT)              | Equivalent circuit, Phasor diagram, Ratio error derivation.      |
| L25 | Mod 4  | CT Phase Angle & Open-Circuit Danger   | Phase error derivation, physics of secondary open-circuit hazard.|
| L26 | Mod 4  | Potential Transformers (PT)            | Equivalent circuit, voltage ratio and phase angle errors.        |
| L27 | Mod 5  | Digital Voltmeters (DVM)               | Ramp, Dual-Slope integrating (noise rejection), SAR architectures|
| L28 | Mod 5  | CRO & Lissajous Figures                | CRT electron gun, Dual Trace vs Dual Beam, Phase calculation.    |
| L29 | Mod 5  | Resistive & Inductive Transducers      | Strain Gauge GF derivation, RTD 3-wire bridge, LVDT operation.   |
| L30 | Mod 5  | Active Transducers & Module 5 Practice | Thermocouple CJC, Piezoelectric, Hall Effect sensor equations.   |
+-----+--------+---------------------------------------+------------------------------------------------------------------+
```

---

# Section 2: Multi-Textbook Synthesis Matrix

This matrix maps foundational pedagogical perspectives, notation differences, and unique deep-dive emphasis across the three standard reference textbooks.

```
+-------------------------------------------------------------------------------------------------------------------------+
| Topic / Concept     | A.K. Sawhney                          | Helfrick & Cooper                   | Golding & Widdis       |
+---------------------+---------------------------------------+-------------------------------------+------------------------+
| Error Analysis      | Focuses on Limiting Error ($\delta A$) | Emphasizes Statistical Gaussian     | Emphasizes System      |
|                     | and instrument accuracy classes.      | confidence limits & RSS propagation.| calibration standards.|
| Electromechanical   | Rigorous torque equations, spring     | Electronic instrumentation focus;   | Electromagnetic field  |
| Instruments         | mechanics, materials (Manganin).      | meter movements in DVM interfaces.  | distribution analysis. |
| Bridge Networks     | Complete balance derivations &        | Bridge circuits as signal-conditioning| Null-detector dynamics|
|                     | convergence criteria ($Q$-factor).     | blocks for sensors and telemetry.   | & earth shielding.     |
| Instrument          | Detailed CT/PT phasor geometry,       | Application in utility metering     | Magnetization curves   |
| Transformers        | core loss ($I_w$), magnetizing ($I_m$).| and power electronics isolation.    | & burden calculations. |
| Transducers         | First-principles derivations of GF,   | Solid-state sensors, ADC interface, | Mechanical stress      |
|                     | RTD, LVDT, Piezoelectric effects.     | digital signal processing logic.    | & thermal dynamics.    |
+-------------------------------------------------------------------------------------------------------------------------+
```

---

# Section 3: Deep-Dive Misconception Diagnosis

```
+-------------------------------------------------------------------------------------------------------------------------+
| # | Common Student Misconception           | Probing Diagnostic Question           | Physical & Mathematical Correction |
+---+----------------------------------------+---------------------------------------+------------------------------------+
| 1 | "High precision guarantees high        | "If a voltmeter reads 100.0 V ten    | Precision measures repeatability  |
|   | accuracy in measurements."             | times for a 90.0 V source, is it      | (low random scatter), while        |
|   |                                        | precise? Is it accurate?"             | accuracy measures bias relative    |
|   |                                        |                                       | to true value. A miscalibrated     |
|   |                                        |                                       | meter is precise but inaccurate.   |
+---+----------------------------------------+---------------------------------------+------------------------------------+
| 2 | "PMMC meters can measure AC current    | "What does a PMMC meter read when     | The deflecting torque reverses     |
|   | directly if frequency is low."         | connected to a 50 Hz AC line?"        | direction every half-cycle. At     |
|   |                                        |                                       | 50 Hz, mechanical inertia forces  |
|   |                                        |                                       | average torque to zero.            |
+---+----------------------------------------+---------------------------------------+------------------------------------+
| 3 | "Moving Iron scale is linear like      | "Why are the initial scale divisions  | Deflection $\theta \propto I^2$.   |
|   | PMMC scale."                           | cramped on an MI ammeter?"            | The square-law relationship makes  |
|   |                                        |                                       | scale non-linear (cramped at low   |
|   |                                        |                                       | current, expanded near FSD).       |
+---+----------------------------------------+---------------------------------------+------------------------------------+
| 4 | "CT secondary can be left open-circuited| "What happens to CT core flux if      | Primary current acts as pure       |
|   | like a normal transformer."            | secondary switch is opened under load?"| exciting current, causing severe   |
|   |                                        |                                       | core saturation and deadly peak    |
|   |                                        |                                       | secondary voltage spikes ($k\text{V}$).|
+---+----------------------------------------+---------------------------------------+------------------------------------+
| 5 | "Dual-Slope DVM output depends on      | "If integrator resistor R drifts by   | Dual-slope integration cancels     |
|   | precise values of R and C."            | 5%, does DVM measurement change?"     | $R, C$ and clock frequency $f_{clk}$|
|   |                                        |                                       | because $V_{in} = V_{ref}(N_2/N_1)$.|
+---+----------------------------------------+---------------------------------------+------------------------------------+
```

---

# Section 4: Comprehensive Question Bank

## Part A: Short Answer Conceptual Questions (20 Questions)

### Q1. Define accuracy and precision. Can an instrument be precise but inaccurate?
**Model Answer**: Accuracy is the closeness of a measured value to the true value. Precision is the degree of repeatability among independent measurements. Yes, an instrument with systematic offset bias (e.g. uncalibrated zero) will yield highly repeatable (precise) readings that are consistently wrong (inaccurate).

### Q2. Distinguish between systematic and random errors.
**Model Answer**: Systematic errors are predictable, repeatable biases caused by instrumental flaws or environmental effects that alter the mean. Random errors are unpredictable fluctuations caused by thermal noise or friction that conform to Gaussian distributions and can be analyzed statistically.

### Q3. Why is PMMC scale uniform while MI scale is non-uniform?
**Model Answer**: In PMMC, $T_d = G I \implies \theta \propto I$ (linear). In MI, $T_d = \frac{1}{2} I^2 \frac{dL}{d\theta} \implies \theta \propto I^2$ (square-law, non-linear).

### Q4. What is the role of swamping resistance in a PMMC instrument?
**Model Answer**: A swamping resistor made of Manganin (zero temperature coefficient) is connected in series with the copper moving coil (high positive temperature coefficient) to minimize total temperature-induced resistance changes.

### Q5. Explain why dynamic wattmeters over-read at low lagging power factor.
**Model Answer**: Pressure coil inductance causes pressure coil current $I_p$ to lag applied voltage $V$ by angle $\beta$. The wattmeter measures $\cos(\phi - \beta)$ instead of $\cos\phi$. For lagging load ($\phi > 0$), $\cos(\phi - \beta) > \cos\phi$, causing the meter to over-read.

### Q6. State the balance condition for a Kelvin Double Bridge and explain why lead resistance is eliminated.
**Model Answer**: Balance equation: $R_x = \frac{P}{Q} R_s + \frac{q r}{p + q + r}\left(\frac{P}{Q} - \frac{p}{q}\right)$. By maintaining ratio $\frac{P}{Q} = \frac{p}{q}$, the second term vanishes completely, making $R_x = \frac{P}{Q} R_s$, independent of lead resistance $r$.

### Q7. Why is Maxwell's bridge unsuitable for high Q coils ($Q > 10$)?
**Model Answer**: For Maxwell's bridge, $R_4 = Q / (\omega C_4)$. For $Q > 10$, $R_4$ requires an impractically large variable resistor ($> 1\text{ M}\Omega$), making fine physical balance adjustment difficult.

### Q8. What is the fundamental principle of Hay's bridge for high Q measurements?
**Model Answer**: Hay's bridge places resistance $R_4$ in *series* with standard capacitor $C_4$. This makes $R_4 = \frac{R_x}{\omega^2 C_4^2 R_2 R_3}$, requiring small, practical resistor values for high Q coils.

### Q9. State the expression for dissipation factor ($\tan\delta$) in a Schering bridge.
**Model Answer**: $\tan\delta = \omega C_x R_x = \omega C_4 R_4$.

### Q10. Why must the secondary of a CT never be opened when energized?
**Model Answer**: Without secondary demagnetizing MMF ($I_s N_s$), primary current acts entirely as magnetizing current, producing extreme flux saturation and lethal high-voltage spikes ($k\text{Vs}$) across secondary terminals.

### Q11. Define Ratio Error and Phase Angle Error in Current Transformers.
**Model Answer**: Ratio Error $= \frac{K_n - R}{R} \times 100\%$. Phase Angle Error $\theta \approx \frac{180}{\pi} \frac{I_m \cos\delta - I_w \sin\delta}{N I_s}$ degrees.

### Q12. Explain how noise rejection is achieved in a Dual-Slope DVM.
**Model Answer**: By setting integration time $T_1$ equal to a multiple of line frequency period (e.g. $T_1 = 20\text{ ms}$ for $50\text{ Hz}$), the integral of AC line noise over full periods evaluates to zero.

### Q13. What are Lissajous patterns and how are they used to measure phase difference?
**Model Answer**: Patterns formed on CRO screen when two sinusoidal signals are applied to X and Y plates. Phase difference is $\phi = \sin^{-1}(Y_1 / Y_2)$, where $Y_1$ is vertical intercept and $Y_2$ is maximum vertical deflection.

### Q14. Define Gauge Factor of a Strain Gauge.
**Model Answer**: Ratio of fractional change in electrical resistance to fractional change in length (strain): $\text{GF} = \frac{\Delta R / R}{\Delta L / L} = 1 + 2\nu + \frac{\Delta\rho / \rho}{\epsilon}$.

### Q15. Explain 3-wire RTD connection benefit.
**Model Answer**: Places lead wires in opposing adjacent arms of Wheatstone bridge, canceling out temperature-induced lead resistance drift.

### Q16. State the principle of operation of an LVDT.
**Model Answer**: Differential transformer with one primary and two series-opposed secondaries. Core displacement alters mutual coupling, producing AC output magnitude proportional to displacement and phase indicating direction.

### Q17. Explain Seebeck effect in Thermocouples.
**Model Answer**: When two dissimilar metals are joined to form two junctions held at different temperatures, an electromotive force (EMF) proportional to temperature difference is generated.

### Q18. State Hall Effect voltage equation and define symbols.
**Model Answer**: $V_H = \frac{R_H I B}{t}$, where $R_H$ is Hall coefficient, $I$ is current, $B$ is magnetic flux density, and $t$ is plate thickness.

### Q19. What is a Guard Ring in high resistance measurement?
**Model Answer**: A grounded conductor surrounding insulation terminals to intercept surface leakage currents and prevent them from entering the measuring circuit.

### Q20. Define limiting error.
**Model Answer**: The maximum deviation guaranteed by a manufacturer, expressed as a percentage of full-scale reading: $\delta A = \text{Class} \times A_{FSD}$.

---

## Part B: Long Answer Theoretical & Derivation Questions (15 Questions)

### Q1. Derive torque equation for PMMC instrument and show scale is linear. (Marks: 8)
- **Marking Scheme**:
  - Construction diagram & working principle: 2 Marks
  - Force equation derivation ($F = NBIL$): 2 Marks
  - Torque equation derivation ($T_d = NBAI = GI$): 2 Marks
  - Spring equilibrium ($T_c = C\theta \implies \theta \propto I$) & linearity proof: 2 Marks

### Q2. Derive torque equation for Moving Iron instrument. Explain why scale is non-linear. (Marks: 8)
- **Marking Scheme**:
  - Schematic of attraction/repulsion type: 2 Marks
  - Magnetic energy conservation derivation ($W_m = \frac{1}{2} L I^2$): 3 Marks
  - Final torque equation ($T_d = \frac{1}{2} I^2 \frac{dL}{d\theta}$): 2 Marks
  - Discussion of RMS response and squared-law scale: 1 Mark

### Q3. Derive expression for wattmeter deflecting torque and pressure coil inductance error. (Marks: 10)
- **Marking Scheme**:
  - Wattmeter circuit schematic: 2 Marks
  - Torque derivation ($T_d \propto VI\cos\phi$): 3 Marks
  - Phasor diagram with pressure coil inductance $L_p$: 3 Marks
  - Derivation of Correction Factor $CF = \frac{\cos\phi}{\cos\beta \cos(\phi-\beta)}$: 2 Marks

### Q4. Derive 2-Wattmeter method formulas for total power and power factor angle. (Marks: 10)
- **Marking Scheme**:
  - Circuit schematic and line/phase vector diagram: 3 Marks
  - Expression for $W_1 = V_L I_L \cos(30^\circ-\phi)$ and $W_2 = V_L I_L \cos(30^\circ+\phi)$: 3 Marks
  - Proof of $W_1 + W_2 = \sqrt{3} V_L I_L \cos\phi$: 2 Marks
  - Derivation of $\tan\phi = \sqrt{3} \frac{W_1 - W_2}{W_1 + W_2}$: 2 Marks

### Q5. Derive balance condition for Kelvin Double Bridge. (Marks: 10)
- **Marking Scheme**:
  - Bridge schematic diagram: 2 Marks
  - Delta-Star conversion of inner loop: 3 Marks
  - General equation derivation: 3 Marks
  - Proof of lead resistance cancellation when $P/Q = p/q$: 2 Marks

### Q6. Derive balance equations for Maxwell-Wien AC Bridge with phasor diagram. (Marks: 8)
- **Marking Scheme**:
  - Bridge schematic: 2 Marks
  - Complex balance equation ($Z_1 Z_4 = Z_2 Z_3$): 2 Marks
  - Real and imaginary parts separation ($L_x = R_2 R_3 C_4$, $R_x = R_2 R_3/R_4$): 2 Marks
  - Complete, correctly labeled phasor diagram: 2 Marks

### Q7. Derive balance equations for Schering Bridge and expression for $\tan\delta$. (Marks: 8)
- **Marking Scheme**:
  - Schematic diagram: 2 Marks
  - Impedance equations and balance: 2 Marks
  - Expressions for $C_x$ and $R_x$: 2 Marks
  - Derivation of $\tan\delta = \omega C_4 R_4$: 2 Marks

### Q8. Derive transformation ratio and phase angle error for Current Transformer. (Marks: 10)
- **Marking Scheme**:
  - Equivalent circuit & vector phasor diagram: 3 Marks
  - Transformation ratio derivation ($R \approx N + \frac{I_w \cos\delta + I_m \sin\delta}{I_s}$): 4 Marks
  - Phase angle error derivation ($\theta \approx \frac{I_m \cos\delta - I_w \sin\delta}{N I_s}$): 3 Marks

### Q9. Explain operation of Dual-Slope DVM and derive $V_{in}$ equation. (Marks: 8)
- **Marking Scheme**:
  - Functional block diagram: 2 Marks
  - Integrator charging and discharging waveform plot: 2 Marks
  - Integrator equations for $T_1$ and $T_2$: 2 Marks
  - Proof of independence from $R, C, f_{clk}$ ($V_{in} = V_{ref} N_2/N_1$): 2 Marks

### Q10. Derive Gauge Factor expression for semiconductor strain gauge. (Marks: 8)
- **Marking Scheme**:
  - Resistance equation $R = \rho L / A$: 2 Marks
  - Logarithmic differentiation steps: 3 Marks
  - Inclusion of Poisson's ratio $\nu$ and piezoresistive term: 2 Marks
  - Final expression $\text{GF} = 1 + 2\nu + \frac{\Delta\rho/\rho}{\epsilon}$: 1 Mark

---

## Part C: Complex Solved Numerical Problems (15 Problems)

### Problem C1: RSS Uncertainty Analysis
A resistance $R$ is measured by applying voltage $V$ and measuring current $I$ ($R = V / I$).
Given: $V = 100.0\text{ V} \pm 0.5\text{ V}$ ($0.5\%$ RSS), $I = 2.00\text{ A} \pm 0.04\text{ A}$ ($2\%$ RSS).
Calculate nominal resistance, absolute RSS uncertainty, and relative percentage uncertainty.

**Solution**:
1. Nominal Resistance:
   $$R = \frac{100.0}{2.00} = 50.0\,\Omega$$
2. Partial Derivatives:
   $$\frac{\partial R}{\partial V} = \frac{1}{I} = \frac{1}{2.00} = 0.5\,\Omega/\text{V}$$
   $$\frac{\partial R}{\partial I} = -\frac{V}{I^2} = -\frac{100.0}{4.00} = -25.0\,\Omega/\text{A}$$
3. Absolute RSS Uncertainty ($w_R$):
   $$w_R = \sqrt{ \left( \frac{\partial R}{\partial V} w_V \right)^2 + \left( \frac{\partial R}{\partial I} w_I \right)^2 } = \sqrt{ (0.5 \times 0.5)^2 + (-25.0 \times 0.04)^2 }$$
   $$w_R = \sqrt{ (0.25)^2 + (-1.0)^2 } = \sqrt{ 0.0625 + 1.0 } = \sqrt{1.0625} \approx 1.0308\,\Omega$$
4. Relative Uncertainty:
   $$\% w_R = \frac{1.0308}{50.0} \times 100\% = 2.0616\%$$

---

### Problem C2: PMMC Ammeter Range Extension
A PMMC instrument has internal coil resistance $R_m = 100\,\Omega$ and full-scale deflection current $I_m = 1\text{ mA}$. Design a multi-range ammeter with full-scale ranges of $10\text{ mA}, 100\text{ mA}$, and $1\text{ A}$.

**Solution**:
1. **$10\text{ mA}$ Range**:
   $$m_1 = \frac{10\text{ mA}}{1\text{ mA}} = 10 \implies R_{sh1} = \frac{R_m}{m_1 - 1} = \frac{100}{9} \approx 11.111\,\Omega$$
2. **$100\text{ mA}$ Range**:
   $$m_2 = \frac{100\text{ mA}}{1\text{ mA}} = 100 \implies R_{sh2} = \frac{R_m}{m_2 - 1} = \frac{100}{99} \approx 1.0101\,\Omega$$
3. **$1\text{ A}$ ($1000\text{ mA}$) Range**:
   $$m_3 = \frac{1000\text{ mA}}{1\text{ mA}} = 1000 \implies R_{sh3} = \frac{R_m}{m_3 - 1} = \frac{100}{999} \approx 0.1001\,\Omega$$

---

### Problem C3: Moving Iron Torque Equation Calculation
The inductance of a moving iron ammeter is given by $L(\theta) = (10 + 5\theta - 2\theta^2)\,\mu\text{H}$, where $\theta$ is deflection in radians. The control spring constant is $C = 10^{-6}\text{ N}\cdot\text{m/rad}$. Calculate the deflection $\theta$ for a current of $5\text{ A}$.

**Solution**:
1. Inductance Derivative:
   $$\frac{dL}{d\theta} = \frac{d}{d\theta}(10 + 5\theta - 2\theta^2) \times 10^{-6} = (5 - 4\theta) \times 10^{-6}\text{ H/rad}$$
2. Torque Equilibrium Equation ($T_d = T_c$):
   $$\frac{1}{2} I^2 \frac{dL}{d\theta} = C \theta$$
   $$\frac{1}{2} (5)^2 (5 - 4\theta) \times 10^{-6} = 10^{-6} \theta$$
   $$12.5 (5 - 4\theta) = \theta \implies 62.5 - 50\theta = \theta$$
   $$51\theta = 62.5 \implies \theta = \frac{62.5}{51} \approx 1.2255\text{ radians} \approx 70.22^\circ$$

---

### Problem C4: Wattmeter Inductance Error Calculation
A $50\text{ Hz}$ dynamometer wattmeter measures power in a single-phase circuit. Pressure coil resistance $R_p = 2500\,\Omega$, inductance $L_p = 10\text{ mH}$. The load draws $10\text{ A}$ at $230\text{ V}$ with a power factor of $0.5$ lagging.
Calculate:
1. Pressure coil phase angle $\beta$.
2. Percentage error in wattmeter reading due to pressure coil inductance.

**Solution**:
1. Pressure Coil Reactance & Angle $\beta$:
   $$X_p = 2 \pi f L_p = 2 \pi (50) (0.010) = 3.1416\,\Omega$$
   $$\beta = \tan^{-1}\left(\frac{X_p}{R_p}\right) = \tan^{-1}\left(\frac{3.1416}{2500}\right) \approx 0.07199^\circ = 0.001256\text{ rad}$$

2. Power Factor Angle $\phi$:
   $$\cos\phi = 0.5 \implies \phi = 60^\circ$$

3. True Power vs Measured Power:
   $$P_{true} = V I \cos\phi = 230 \times 10 \times 0.5 = 1150\text{ W}$$
   $$P_{measured} = V I \frac{\cos(\phi - \beta) \cos\beta}{\cos\phi} \cdot \cos\phi = V I \cos(60^\circ - 0.07199^\circ) \cos(0.07199^\circ)$$
   $$\cos(59.928^\circ) \approx 0.50109$$
   $$P_{measured} = 2300 \times 0.50109 \approx 1152.5\text{ W}$$

4. Percentage Error:
   $$\text{\% Error} = \frac{P_{measured} - P_{true}}{P_{true}} \times 100\% = \frac{1152.5 - 1150}{1150} \times 100\% = \frac{2.5}{1150} \times 100\% \approx +0.217\%$$

---

### Problem C5: Kelvin Double Bridge Precision Calculation
In a Kelvin Double Bridge, inner ratio arms $p = 1000\,\Omega, q = 1000\,\Omega$, outer ratio arms $P = 1000\,\Omega, Q = 1000\,\Omega$. Standard resistor $R_s = 0.00100\,\Omega$. Lead resistance between standard and unknown resistor is $r = 0.005\,\Omega$.
Calculate unknown resistance $R_x$ if:
1. Ratio equality $P/Q = p/q$ is exact.
2. Ratio $p/q$ drifts to $1000/1001$ while $P/Q = 1000/1000 = 1.0$.

**Solution**:
1. Case 1 ($P/Q = p/q = 1.0$):
   $$R_x = \frac{P}{Q} R_s = 1.0 \times 0.00100 = 0.00100\,\Omega = 1.00\text{ m}\Omega$$

2. Case 2 ($P/Q = 1.0, p/q = 1000/1001 \approx 0.999001$):
   $$R_x = \frac{P}{Q} R_s + \frac{q r}{p + q + r} \left(\frac{P}{Q} - \frac{p}{q}\right)$$
   $$R_x = 0.00100 + \frac{1001 \times 0.005}{1000 + 1001 + 0.005} \left( 1.0 - 0.999001 \right)$$
   $$R_x = 0.00100 + \left( \frac{5.005}{2001.005} \right) (0.000999) = 0.00100 + (0.002501) \times (0.000999) \approx 0.00100 + 0.0000025 = 0.0010025\,\Omega$$
   $$\text{Error} = +2.5\,\mu\Omega \text{ (0.25\% error due to ratio mismatch)}.$$

---

### Problem C6: High Resistance Loss of Charge Method
A high resistance $R$ is measured by the loss of charge method. A standard $0.1\,\mu\text{F}$ capacitor is charged to $500\text{ V}$. After $60\text{ seconds}$, the voltage across the capacitor drops to $300\text{ V}$. Calculate insulation resistance $R$.

**Solution**:
$$C = 0.1 \times 10^{-6}\text{ F}, \quad V_1 = 500\text{ V}, \quad V_2 = 300\text{ V}, \quad t = 60\text{ s}$$
$$R = \frac{t}{C \ln(V_1 / V_2)} = \frac{60}{(0.1 \times 10^{-6}) \ln(500 / 300)} = \frac{60}{10^{-7} \times \ln(1.6667)}$$
$$\ln(1.6667) \approx 0.5108$$
$$R = \frac{60}{10^{-7} \times 0.5108} = \frac{60}{5.108 \times 10^{-8}} \approx 1.1746 \times 10^9\,\Omega = 1.1746\text{ G}\Omega$$

---

### Problem C7: Hay's Bridge High-Q Calculation
A Hay's bridge is balanced at $1\text{ kHz}$ with standard arms $R_2 = 2000\,\Omega, R_3 = 1000\,\Omega, R_4 = 10\,\Omega, C_4 = 0.1\,\mu\text{F}$. Calculate coil inductance $L_x$, internal series resistance $R_x$, and quality factor $Q$.

**Solution**:
$$\omega = 2 \pi (1000) = 6283.18\text{ rad/s}$$

1. Quality Factor $Q$:
   $$Q = \frac{1}{\omega C_4 R_4} = \frac{1}{6283.18 \times (0.1 \times 10^{-6}) \times 10} = \frac{1}{0.00628318} \approx 159.15$$

2. Inductance $L_x$:
   $$L_x = \frac{R_2 R_3 C_4}{1 + (1/Q^2)} = \frac{2000 \times 1000 \times (0.1 \times 10^{-6})}{1 + (1 / 159.15^2)} = \frac{0.2}{1 + 0.000039} \approx 0.200\text{ H} = 200\text{ mH}$$

3. Resistance $R_x$:
   $$R_x = \frac{\omega L_x}{Q} = \frac{6283.18 \times 0.200}{159.15} \approx 7.896\,\Omega$$

---

### Problem C8: Anderson's Bridge Calculation
An Anderson bridge measures an unknown coil ($L_x, R_x$) at $500\text{ Hz}$. At balance: $R_2 = 500\,\Omega, R_3 = 500\,\Omega, R_4 = 500\,\Omega, r = 200\,\Omega, C = 0.5\,\mu\text{F}, R_1 = 100\,\Omega$ (resistance in series with unknown coil). Calculate $L_x$ and $R_x$.

**Solution**:
1. Unknown Coil Resistance $R_x$:
   $$R_x = \frac{R_2 R_3}{R_4} - R_1 = \frac{500 \times 500}{500} - 100 = 500 - 100 = 400\,\Omega$$

2. Unknown Coil Inductance $L_x$:
   $$L_x = C R_3 \left[ \frac{R_2}{R_4}(R_4 + r) + r \right]$$
   $$L_x = (0.5 \times 10^{-6}) \times 500 \times \left[ \frac{500}{500}(500 + 200) + 200 \right]$$
   $$L_x = (250 \times 10^{-6}) \times [ 700 + 200 ] = (2.5 \times 10^{-4}) \times 900 = 0.225\text{ H} = 225\text{ mH}$$

---

### Problem C9: Wien Bridge Frequency & Harmonic Analysis
A Wien bridge has $R_1 = R_3 = 10\text{ k}\Omega$ and $C_1 = C_3 = 0.01\,\mu\text{F}$. Calculate the balance frequency $f_0$. If the source frequency is $1.5\text{ kHz}$, calculate the impedance ratio required for balance.

**Solution**:
1. Balance Frequency $f_0$:
   $$f_0 = \frac{1}{2 \pi R C} = \frac{1}{2 \pi \times (10 \times 10^3) \times (0.01 \times 10^{-6})} = \frac{1}{2 \pi \times 10^{-4}} = \frac{10^4}{2 \pi} \approx 1591.55\text{ Hz} = 1.5915\text{ kHz}$$

2. Ratio Arm Requirement at Balance:
   $$\frac{R_4}{R_2} = 2.0$$

---

### Problem C10: CT Burden & Ratio Error Numerical
A $500/5\text{ A}$ CT has a secondary burden consisting of a pure resistance of $1.5\,\Omega$. The core requires an exciting current $I_0 = 4\text{ A}$ at a phase angle of $60^\circ$ relative to secondary induced voltage.
Calculate actual transformation ratio $R$ and percentage ratio error.

**Solution**:
Given: $K_n = \frac{500}{5} = 100$, $I_s = 5\text{ A}$, $I_0 = 4\text{ A}$, $\alpha_0 = 60^\circ$.
Since burden is purely resistive, $\delta = 0^\circ$.
Core components of exciting current:
$$I_w = I_0 \cos(60^\circ) = 4 \times 0.5 = 2\text{ A}$$
$$I_m = I_0 \sin(60^\circ) = 4 \times 0.866 = 3.464\text{ A}$$

1. Actual Ratio $R$:
   $$R \approx N + \frac{I_w \cos\delta + I_m \sin\delta}{I_s} = 100 + \frac{2(1) + 3.464(0)}{5} = 100 + \frac{2}{5} = 100.40$$

2. Percentage Ratio Error:
   $$\text{\% Ratio Error} = \frac{100 - 100.40}{100.40} \times 100\% = -\frac{0.40}{100.40} \times 100\% \approx -0.3984\%$$

---

### Problem C11: CRO Lissajous Phase Difference Calculation
On a CRO screen displaying a Lissajous figure, the vertical axis intercepts are at $Y_1 = \pm 3.0\text{ cm}$ and maximum vertical deflection is $Y_2 = \pm 5.0\text{ cm}$. Calculate the phase difference $\phi$ between the two inputs.

**Solution**:
$$\sin\phi = \frac{Y_1}{Y_2} = \frac{3.0}{5.0} = 0.60$$
$$\phi = \sin^{-1}(0.60) = 36.87^\circ \quad (\text{or } 143.13^\circ)$$

---

### Problem C12: Q-Meter Self-Capacitance Calculation
A Q-meter is used to measure coil properties. Resonance is obtained at:
- Tuning capacitance $C_1 = 400\text{ pF}$ at frequency $f_1 = 1\text{ MHz}$.
- Tuning capacitance $C_2 = 70\text{ pF}$ at frequency $f_2 = 2\text{ MHz}$.

Calculate self-capacitance $C_d$ of the coil and true inductance $L$.

**Solution**:
1. Self-Capacitance $C_d$:
   $$f_2 = 2 f_1 \implies C_d = \frac{C_1 - 4 C_2}{4 - 1} = \frac{400 - 4(70)}{3} = \frac{400 - 280}{3} = \frac{120}{3} = 40\text{ pF}$$

2. True Inductance $L$:
   $$f_1 = \frac{1}{2 \pi \sqrt{L (C_1 + C_d)}} \implies L = \frac{1}{4 \pi^2 f_1^2 (C_1 + C_d)}$$
   $$L = \frac{1}{4 \pi^2 (10^6)^2 (400 + 40) \times 10^{-12}} = \frac{1}{39.4784 \times 10^{12} \times 440 \times 10^{-12}} = \frac{1}{17370.5} \approx 5.757 \times 10^{-5}\text{ H} = 57.57\,\mu\text{H}$$

---

### Problem C13: Strain Gauge Half-Bridge Circuit Output
Two identical strain gauges ($\text{GF} = 2.0$, $R = 350\,\Omega$) are mounted on a cantilever beam (one on top in tension $+ \epsilon$, one on bottom in compression $- \epsilon$) forming adjacent arms of a Wheatstone bridge driven by $V_{ex} = 10.0\text{ V}$.
If strain $\epsilon = 500\,\mu\text{strain}$, calculate bridge output voltage $V_{out}$.

**Solution**:
1. Fractional Resistance Changes:
   $$\frac{\Delta R}{R} = \text{GF} \times \epsilon = 2.0 \times (500 \times 10^{-6}) = 0.0010$$
2. Half-Bridge Output Voltage:
   $$V_{out} = \frac{V_{ex}}{2} \left( \frac{\Delta R}{R} \right) = \frac{10.0}{2} \times 0.0010 = 5.0 \times 0.0010 = 0.0050\text{ V} = 5.0\text{ mV}$$

---

### Problem C14: RTD 3-Wire Bridge Balance
A Pt-100 RTD ($\alpha = 0.00385/\text{}^\circ\text{C}$, $R_0 = 100.0\,\Omega$ at $0^\circ\text{C}$) is placed in a 3-wire bridge with equal arms $R_1 = R_2 = R_3 = 100.0\,\Omega$. Calculate bridge output voltage at $T = 100^\circ\text{C}$ if bridge supply voltage is $V_s = 5.0\text{ V}$.

**Solution**:
1. RTD Resistance at $100^\circ\text{C}$:
   $$R_T = R_0 (1 + \alpha T) = 100.0 \times (1 + 0.00385 \times 100) = 100.0 \times 1.385 = 138.50\,\Omega$$

2. Bridge Output Voltage:
   $$V_{out} = V_s \left( \frac{R_T}{R_T + R_3} - \frac{R_2}{R_1 + R_2} \right) = 5.0 \times \left( \frac{138.5}{138.5 + 100} - \frac{100}{200} \right)$$
   $$V_{out} = 5.0 \times \left( \frac{138.5}{238.5} - 0.5 \right) = 5.0 \times (0.58071 - 0.5) = 5.0 \times 0.08071 \approx 0.40355\text{ V} = 403.55\text{ mV}$$

---

### Problem C15: Hall Effect Current Sensor Calculation
A Hall effect transducer made of bismuth ($R_H = 1.0 \times 10^{-6}\text{ m}^3/\text{C}$) has thickness $t = 2.0\text{ mm}$. It carries a control current $I = 5.0\text{ A}$ through a magnetic field $B = 0.8\text{ Tesla}$.
Calculate generated Hall Voltage $V_H$.

**Solution**:
$$V_H = \frac{R_H I B}{t} = \frac{(1.0 \times 10^{-6}) \times 5.0 \times 0.8}{2.0 \times 10^{-3}\text{ m}} = \frac{4.0 \times 10^{-6}}{2.0 \times 10^{-3}} = 2.0 \times 10^{-3}\text{ V} = 2.0\text{ mV}$$
