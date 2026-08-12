# EE3021: Power System Protection and Control
## Comprehensive Teacher's Guide & Pedagogical Mastery Suite

---

## Section 1: Master 30-Lecture Instructional Plan

This 30-lecture master plan breaks down **EE3021: Power System Protection and Control** into 5 core units (6 lectures per unit). Each lecture is designed for a 50-minute teaching period with board layout, equations, in-class drills, and student misconception alerts.

```mermaid
gantt
    title EE3021 Master 30-Lecture Schedule
    dateFormat  X
    axisFormat L%s
    section Unit 1: Fundamentals & Breakers
    L01 - L06 : active, 1, 6
    section Unit 2: Relaying Schemes
    L07 - L12 : 7, 12
    section Unit 3: Apparatus Protection
    L13 - L18 : 13, 18
    section Unit 4: LFC & AGC
    L19 - L24 : 19, 24
    section Unit 5: Reactive Power & Dispatch
    L25 - L30 : 25, 30
```

---

### Unit 1: Fundamentals of Protection & Arc Interruption (Lectures 1 – 6)

#### Lecture 1: Protection System Philosophy & Zones of Protection
- **Learning Objectives:** Analyze the essential qualities of protective relaying (Selectivity, Speed, Sensitivity, Reliability) and design overlapping protection zones.
- **Key Equations:**

$$\text{Dependability} = \frac{N_{\text{correct trips}}}{N_{\text{actual internal faults}}}, \quad \text{Security} = \frac{N_{\text{correct non-trips}}}{N_{\text{external faults/normal conditions}}}$$

- **Blackboard Layout:**
  - *Left Board:* Power system single-line diagram with protective zones.
  - *Middle Board:* Definitions of Dependability vs Security; Primary vs Backup protection table.
  - *Right Board:* Overlapping boundary sketch around Circuit Breakers and CT placement.
- **In-Class Drill:** A fault occurs between CT1 and CB1. Draw which breakers must trip for primary vs remote backup clearance.
- **Pedagogical Tips & Misconceptions:** Students often assume backup relays are installed in the exact same box as primary relays. Emphasize that remote backup is physically located at an upstream station to guarantee independence from local hardware failure.

#### Lecture 2: Current & Potential Transformers for Protection
- **Learning Objectives:** Model CT secondary equivalent circuit, derive Knee-Point Voltage ($V_k$), and calculate burden & composite errors.
- **Key Equations:**

$$\mathbf{I}_s = \frac{\mathbf{I}_p}{N} - \mathbf{I}_e, \quad E_s = 4.44 f N_2 A B_m, \quad V_k \ge K \cdot I_{f,\max} (R_s + R_{lead} + R_{relay})$$

- **Blackboard Layout:**
  - *Left Board:* CT magnetizing branch equivalent circuit.
  - *Middle Board:* $E_s$ vs $I_e$ Excitation Curve (Linear, Knee-Point, Saturation regions).
  - *Right Board:* Derivation of $V_k$ requirement including DC offset factor $(1 + X/R)$.
- **In-Class Drill:** Calculate required $V_k$ for $I_{f,\max} = 20\text{ kA}$, CT ratio $1000/5$, $R_s = 0.8\,\Omega$, lead wire $1.2\,\Omega$, relay burden $0.5\,\Omega$, $X/R = 10$, safety factor $K=1.5$. (Solution: $I_{sec} = 100\text{ A}$, $R_{total} = 2.5\,\Omega$, $V_k = 1.5 \times 100 \times 11 \times 2.5 = 4125\text{ V}$).
- **Pedagogical Tips & Misconceptions:** Clarify that protective CTs use non-saturating cold-rolled grain-oriented steel with high knee-point voltages, unlike metering CTs which are designed to saturate at low currents ($2-5 \times I_n$) to protect delicate meters.

#### Lecture 3: Fuse Mechanisms & High Rupturing Capacity (HRC) Fuses
- **Learning Objectives:** Explain HRC fuse arc extinction, M-effect solder diffusion, cut-off current, and derive $I^2 t$ energy characteristics.
- **Key Equations:**

$$I^2 t = \int_0^{t_t} i^2(t) \, dt, \quad t_t = t_p + t_a$$

- **Blackboard Layout:**
  - *Left Board:* HRC fuse cross-section diagram showing silica sand and M-effect tin blob on silver wire.
  - *Middle Board:* Prospective short-circuit current vs actual cut-off current waveform.
  - *Right Board:* Time-Current characteristic curve ($t_p$ and $t_a$).
- **In-Class Drill:** Given a prospective fault current $i(t) = 10,000 \sin(314t) \text{ A}$, if the fuse cuts off at $t = 2.5\text{ ms}$, calculate the cut-off peak current. (Solution: $i_{cutoff} = 10,000 \sin(314 \times 0.0025) = 10,000 \sin(0.785\text{ rad}) = 7071\text{ A}$).
- **Pedagogical Tips & Misconceptions:** Students confuse pre-arcing time with total operating time. Emphasize that arcing time depends heavily on system voltage and power factor.

#### Lecture 4: Electromagnetic Overcurrent Relays & IDMT Derivation
- **Learning Objectives:** Derive the electromagnetic torque equation for induction disc relays ($T \propto I_1 I_2 \sin\alpha$) and calculate PSM/TSM operating times.
- **Key Equations:**

$$T_d = k_1 \omega \Phi_1 \Phi_2 \sin\alpha = k I^2 - K_r, \quad t = \text{TSM} \times \frac{0.14}{\text{PSM}^{0.02} - 1}$$

- **Blackboard Layout:**
  - *Left Board:* Induction disc shaded-pole structure.
  - *Middle Board:* Mathematical derivation of driving torque $T_d$ from first principles.
  - *Right Board:* IDMT curve family (Standard Inverse, Very Inverse, Extremely Inverse).
- **In-Class Drill:** Calculate operating time for $\text{PSM} = 5$, $\text{TSM} = 0.5$ using Standard Inverse formula. (Solution: $5^{0.02} = 1.0327$, $t = 0.5 \times \frac{0.14}{0.0327} = 2.14\text{ s}$).
- **Pedagogical Tips & Misconceptions:** Point out that setting TSM adjusts the mechanical travel distance of the disc/contact arm, while PSM adjusts the coil tap turn ratio.

#### Lecture 5: Circuit Breaker Arc Physics & Cassie-Mayr Theories
- **Learning Objectives:** Analyze arc ionization/deionization mechanisms and dynamic arc conductance equations of Cassie and Mayr.
- **Key Equations:**

$$\text{Cassie: } \frac{1}{g}\frac{dg}{dt} = \frac{1}{\tau} \left[\left(\frac{v}{V_c}\right)^2 - 1\right], \quad \text{Mayr: } \frac{1}{g}\frac{dg}{dt} = \frac{1}{\tau} \left[\frac{vi}{P_0} - 1\right]$$

- **Blackboard Layout:**
  - *Left Board:* Arc column temperature and cross-sectional profile during contact separation.
  - *Middle Board:* Slepian's energy balance model ($dV_D/dt$ vs $dV_{RRRV}/dt$).
  - *Right Board:* Cassie (high current) vs Mayr (near current zero) dynamic differential equations.
- **In-Class Drill:** Explain why Mayr's model breaks down during peak current phase. (Answer: Mayr assumes constant arc cross-section area, which holds only near current zero).
- **Pedagogical Tips & Misconceptions:** Stress that AC circuit breakers do NOT break current forcibly at peak values; interruption occurs at natural current zero crossings.

#### Lecture 6: Restriking Voltage (TRV), RRRV & Resistance Switching
- **Learning Objectives:** Derive transient recovery voltage expression $v_{trv}(t) = V_m(1 - \cos\omega_n t)$, maximum RRRV, and critical damping resistor value.
- **Key Equations:**

$$v_{trv}(t) = V_m (1 - \cos\omega_n t), \quad (\text{RRRV})_{\max} = V_m \omega_n = \frac{V_m}{\sqrt{LC}}, \quad R_{crit} = \frac{1}{2}\sqrt{\frac{L}{C}}$$

- **Blackboard Layout:**
  - *Left Board:* RLC circuit model during fault current zero interruption.
  - *Middle Board:* Step-by-step Laplace transform derivation of $v_{trv}(t)$.
  - *Right Board:* Parallel resistance switching circuit and critical damping condition.
- **In-Class Drill:** Calculate peak TRV and critical damping resistor for $L = 5\text{ mH}$, $C = 0.01\,\mu\text{F}$, $V_m = 100\text{ kV}$. (Solution: $V_{trv,\max} = 200\text{ kV}$, $R_{crit} = 0.5 \sqrt{5\times 10^{-3} / 10^{-8}} = 353.55\,\Omega$).
- **Pedagogical Tips & Misconceptions:** Students often confuse power frequency recovery voltage ($50\text{ Hz}$) with restriking voltage ($1-50\text{ kHz}$ high-frequency transient). Highlighting frequency scales helps clarify this difference.

---

### Unit 2: Distance Relaying & Advanced Relaying Schemes (Lectures 7 – 12)

#### Lecture 7: Distance Protection Principles & R-X Diagram Fundamentals
- **Learning Objectives:** Map transmission line parameters onto the complex impedance (R-X) plane and analyze basic impedance relay operation.
- **Key Equations:**

$$\mathbf{Z}_{seen} = \frac{\mathbf{V}_{relay}}{\mathbf{I}_{relay}}, \quad \text{Impedance Relay Operating Condition: } |Z_{seen}| < Z_{set}$$

- **Blackboard Layout:**
  - *Left Board:* Transmission line model with voltage/current relay inputs.
  - *Middle Board:* R-X diagram showing transmission line impedance vector $\mathbf{Z}_L = R + jX$.
  - *Right Board:* Circular operating characteristic of pure impedance relay.
- **In-Class Drill:** Plot line vector $Z = 3 + j30\,\Omega$ and fault impedance $Z_f = 1 + j10\,\Omega$. Is it inside a relay set at $Z_{set} = 15\,\Omega$? (Solution: $|Z_f| = \sqrt{1^2+10^2} = 10.05\,\Omega < 15\,\Omega \implies$ TRIPS).
- **Pedagogical Tips & Misconceptions:** Clarify that distance relays measure *electrical distance* (impedance), which is directly proportional to physical distance in miles/km.

#### Lecture 8: Reactance and Mho Relays
- **Learning Objectives:** Derive torque equations and draw characteristics of Reactance and Mho (Admittance) relays on R-X diagrams.
- **Key Equations:**

$$\text{Reactance: } Z_{seen} \sin\theta < X_{set}, \quad \text{Mho: } Z_{seen} < Z_{set} \cos(\theta - \tau)$$

- **Blackboard Layout:**
  - *Left Board:* Reactance relay horizontal line characteristic on R-X plane; arc immunity explanation.
  - *Middle Board:* Mho circle passing through origin; characteristic angle $\tau$ alignment.
  - *Right Board:* Comparison table (Impedance vs Reactance vs Mho applications).
- **In-Class Drill:** Why is a reactance relay preferred for short lines with high arc resistance? (Answer: The horizontal characteristic line means arc resistance $R_{arc}$ moves the impedance point horizontally, never crossing above $X_{set}$).
- **Pedagogical Tips & Misconceptions:** Point out that pure reactance relays trip for reverse faults unless blocked by a directional element.

#### Lecture 9: 3-Zone Step-Distance Protection & Relay Coordination
- **Learning Objectives:** Formulate 3-zone step distance reach settings (Zone 1 85%, Zone 2 120-150%, Zone 3 remote backup) and time delay settings.
- **Key Equations:**

$$Z_{Z1} = 0.85 Z_{AB}, \quad Z_{Z2} = Z_{AB} + 0.5 Z_{BC,min}, \quad Z_{Z3} = Z_{AB} + 1.2 Z_{BC}$$

- **Blackboard Layout:**
  - *Left Board:* Multi-substation single line diagram (Substations A, B, C).
  - *Middle Board:* Reach coordination diagram showing Zone 1 (0s), Zone 2 (0.3s), Zone 3 (0.8s).
  - *Right Board:* Primary and secondary impedance transformation using CT and PT ratios.
- **In-Class Drill:** If $Z_{AB} = 10\,\Omega$, $Z_{BC} = 20\,\Omega$, calculate Zone 2 reach from A. (Solution: $Z_{Z2} = 10 + 0.5(20) = 20\,\Omega$).
- **Pedagogical Tips & Misconceptions:** Students often ask why Zone 1 is not set to 100%. Explain that CT/PT ratio errors (5-10%) and line parameter variations could cause Zone 1 to overreach into adjacent lines, causing non-selective tripping.

#### Lecture 10: Pilot-Wire & Carrier-Current Distance Protection (PLCC)
- **Learning Objectives:** Analyze Permissive Underreach, Permissive Overreach, and Phase Comparison pilot protection schemes.
- **Key Equations:**

$$\text{Carrier Permissive Trip Condition: } \text{Local Zone 2 Trip Signal} \text{ AND } \text{Received Carrier Signal from Remote End}$$

- **Blackboard Layout:**
  - *Left Board:* Power Line Carrier Communication (PLCC) hardware layout (Line Trap, Coupling Capacitor, Transmitter/Receiver).
  - *Middle Board:* PUTT vs POTT signal exchange flowcharts.
  - *Right Board:* Phase comparison current waveform comparison for internal vs external fault.
- **In-Class Drill:** What happens if the PLCC carrier signal cable breaks during an internal fault in POTT scheme? (Answer: POTT fails to trip instantaneously; protection falls back to Zone 2 time delay).
- **Pedagogical Tips & Misconceptions:** Emphasize that line traps (wave traps) present high impedance to high-frequency carrier signals ($50-500\text{ kHz}$) while allowing power frequency ($50\text{ Hz}$) current to pass freely.

#### Lecture 11: Differential Protection Fundamentals & Percentage Biased Schemes
- **Learning Objectives:** Derive differential restraint torque equation $I_{op} > K I_{rest} + I_0$ and evaluate CT saturation effects.
- **Key Equations:**

$$I_{op} = |\mathbf{I}_1 - \mathbf{I}_2|, \quad I_{rest} = \frac{|\mathbf{I}_1 + \mathbf{I}_2|}{2}, \quad T = K_1 I_{op} - K_2 I_{rest} - K_s$$

- **Blackboard Layout:**
  - *Left Board:* Basic circulating current scheme schematic.
  - *Middle Board:* Operating vs Restraining current definitions; Percentage bias characteristic curve.
  - *Right Board:* CT saturation spurious differential current analysis.
- **In-Class Drill:** Given $K = 20\%$, $I_0 = 0.2\text{ A}$. If $I_1 = 10\text{ A}$ and $I_2 = 8\text{ A}$, will the relay trip? (Solution: $I_{op} = |10-8| = 2\text{ A}$, $I_{rest} = (10+8)/2 = 9\text{ A}$. Required $I_{op} > 0.2(9) + 0.2 = 2.0\text{ A}$. $2.0\text{ A} = 2.0\text{ A} \implies$ Threshold boundary).
- **Pedagogical Tips & Misconceptions:** Reiterate that bias (restraint) slope prevents relay tripping due to unequal CT ratio errors during heavy through-faults.

#### Lecture 12: Static Relays & Numerical Relaying Algorithms
- **Learning Objectives:** Formulate digital signal processing pipelines for numerical relays including Sampling Theorem, Anti-Aliasing filters, and Discrete Fourier Transform (DFT) phasor extraction.
- **Key Equations:**

$$f_s \ge 2 f_{max}, \quad I_r = \frac{2}{N}\sum_{k=0}^{N-1} x(k)\cos\left(\frac{2\pi k}{N}\right), \quad I_i = \frac{2}{N}\sum_{k=0}^{N-1} x(k)\sin\left(\frac{2\pi k}{N}\right)$$

- **Blackboard Layout:**
  - *Left Board:* Numerical relay hardware architecture block diagram (CT/PT -> AAF -> S&H -> ADC -> DSP).
  - *Middle Board:* Frequency domain aliasing illustration without low-pass filter.
  - *Right Board:* DFT sample computation matrix for $N=4$ samples/cycle.
- **In-Class Drill:** Calculate fundamental phasor magnitude from 4 samples per cycle: $x = [0, 10, 0, -10]$. (Solution: $I_r = \frac{2}{4}[0(1) + 10(0) + 0(-1) + (-10)(0)] = 0$; $I_i = \frac{2}{4}[0(0) + 10(1) + 0(0) + (-10)(-1)] = \frac{2}{4}[20] = 10$. Peak magnitude $= \sqrt{0^2+10^2} = 10\text{ A}$).
- **Pedagogical Tips & Misconceptions:** Students assume digital relays process raw continuous waveforms directly. Emphasize that all computations operate on discrete numerical sample buffers extracted via ADC.

---

### Unit 3: Power Apparatus Protection (Lectures 13 – 18)

#### Lecture 13: 3-Phase Transformer Protection & Star-Delta CT Rules
- **Learning Objectives:** Apply Star-Delta CT connection rules to correct phase shifts (Dy11) and eliminate zero-sequence currents.
- **Key Equations:**

$$\text{Transformer Ratio: } \frac{V_1}{V_2} = \frac{I_2}{I_1}, \quad \text{CT Phase Compensation Rule: Star side } \to \text{ Delta CTs, Delta side } \to \text{ Star CTs}$$

- **Blackboard Layout:**
  - *Left Board:* 3-phase Dy11 transformer winding diagram and vector phase shift.
  - *Middle Board:* CT secondary wiring connection diagram showing Delta CTs on Star side.
  - *Right Board:* Numerical calculation of CT ratios to balance relay currents.
- **In-Class Drill:** Why must CTs on the Star side of an earthed transformer be connected in Delta for electromechanical relays? (Answer: External L-G fault causes zero-sequence current to flow in Star winding; Delta-connected CTs trap zero-sequence current inside CT delta, preventing false trip).
- **Pedagogical Tips & Misconceptions:** Clarify that modern numerical relays use internal software matrix transformation ($[\mathbf{I}_{sec}''] = [\mathbf{T}] [\mathbf{I}_{sec}]$) instead of physical Delta CT wiring.

#### Lecture 14: Harmonic Restraint & Buchholz Protection
- **Learning Objectives:** Design 2nd harmonic restraint circuitry for magnetizing inrush and explain gas accumulation/oil surge mechanics in Buchholz relays.
- **Key Equations:**

$$\text{Inrush Restraint Criterion: } \frac{I_{2nd\text{ harmonic}}}{I_{\text{fundamental}}} > 15\% - 20\% \implies \text{BLOCK TRIP}$$

- **Blackboard Layout:**
  - *Left Board:* Magnetizing inrush waveform showing asymmetry and high 2nd harmonic content.
  - *Middle Board:* Block diagram of 2nd harmonic filter and restraint logic.
  - *Right Board:* Buchholz relay physical cross-section (upper float alarm, lower flapper trip).
- **In-Class Drill:** A transformer differential relay sees $I_{1st} = 5\text{ A}$ and $I_{2nd} = 1.2\text{ A}$. Will it trip or block if the harmonic threshold is set to $18\%$? (Solution: $1.2 / 5.0 = 24\% > 18\% \implies$ BLOCKS trip).
- **Pedagogical Tips & Misconceptions:** Students often think Buchholz relays detect electrical short circuits directly. Emphasize that it is a *mechanical gas/oil movement* relay that detects the physical side-effects of internal heating or arcing.

#### Lecture 15: Generator Stator Protection & Neutral Injection
- **Learning Objectives:** Design longitudinal percentage differential and 100% stator earth fault protection schemes using 3rd harmonic or low-frequency injection.
- **Key Equations:**

$$V_{3rd,N} > V_{3rd,threshold} \quad \text{or} \quad \text{Sub-harmonic } 20\text{ Hz Voltage Injection}$$

- **Blackboard Layout:**
  - *Left Board:* Generator stator longitudinal differential scheme per phase.
  - *Middle Board:* Neutral-to-terminal 3rd harmonic voltage distribution profile along stator winding.
  - *Right Board:* 20 Hz low-frequency neutral injection current measuring circuit.
- **In-Class Drill:** Why does standard 59N overvoltage relay fail to protect the bottom 5-10% of stator winding near neutral? (Answer: Voltage near neutral is close to zero; an earth fault near neutral produces insufficient zero-sequence voltage to actuate 59N).
- **Pedagogical Tips & Misconceptions:** Emphasize that generator stator earth faults cause core destruction if allowed to persist, even though initial fault current is limited by neutral grounding impedance.

#### Lecture 16: Generator Rotor Protection & Loss of Excitation
- **Learning Objectives:** Analyze rotor earth fault detection and loss of excitation trajectories on the R-X diagram.
- **Key Equations:**

$$\text{Negative Sequence Heating: } I_2^2 t = K, \quad \text{Loss of Field Offset Mho Zone: Diameter } X_d, \text{ Offset } X_d'/2$$

- **Blackboard Layout:**
  - *Left Board:* Rotor field DC circuit and earth fault AC injection scheme.
  - *Middle Board:* Generator terminal impedance trajectory on R-X plane during loss of field ($Q < 0$).
  - *Right Board:* Negative sequence current rotor slot wedge heating model ($I_2^2 t = K$).
- **In-Class Drill:** What happens to generator active and reactive power when field excitation is completely lost? (Answer: Active power output continues initially, but generator draws heavy reactive power from grid, operating as an asynchronous induction generator).
- **Pedagogical Tips & Misconceptions:** Students confuse Loss of Excitation (loss of DC field) with Loss of Prime Mover (motoring). Clarify that Loss of Excitation affects $Q$, while Loss of Prime Mover affects $P$.

#### Lecture 17: Auto-Reclosing & Busbar High-Impedance Protection
- **Learning Objectives:** Evaluate auto-reclosing dead time/reclaim time dynamics and construct high-impedance busbar differential schemes.
- **Key Equations:**

$$R_{st} \ge \frac{I_{f,max,through} (R_{ct} + 2 R_{lead})}{I_{relay,setting}}$$

- **Blackboard Layout:**
  - *Left Board:* Auto-reclosing timing sequence (Fault -> Trip -> Dead Time -> Reclose -> Reclaim Time).
  - *Middle Board:* High-impedance busbar protection scheme with stabilizing resistor $R_{st}$.
  - *Right Board:* Equivalent circuit during external fault with one CT completely saturated.
- **In-Class Drill:** Calculate required $R_{st}$ for $I_{f,max} = 10\text{ kA}$, CT ratio $1000/1$, $R_{ct} = 3\,\Omega$, $R_{lead} = 1\,\Omega$, relay pickup voltage $V_R = 100\text{ V}$. (Solution: $I_{sec} = 10\text{ A}$; max voltage across relay path without $R_{st} = 10 \times (3 + 2\times 1) = 50\text{ V}$. Since $V_R = 100\text{ V} > 50\text{ V}$, system is stable).
- **Pedagogical Tips & Misconceptions:** Explain that busbar false trips disconnect all connected circuits simultaneously, making high-impedance schemes essential for security.

#### Lecture 18: Local Breaker Backup (LBB / 50BF) & Frame-Leakage Schemes
- **Learning Objectives:** Design Local Breaker Backup (LBB) timing logic and frame-leakage busbar protection.
- **Key Equations:**

$$t_{LBB} = t_{cb,open} + t_{relay,reset} + t_{margin} \approx 100 - 150\text{ ms}$$

- **Blackboard Layout:**
  - *Left Board:* LBB timer logic flowchart (Trip signal AND Current > pickup past 150ms -> Trip busbar).
  - *Middle Board:* Frame-leakage switchgear enclosure insulation and current transformer placement.
  - *Right Board:* Substation trip matrix logic.
- **In-Class Drill:** If a feeder breaker fails to clear a fault within 150ms, which breakers must LBB trip? (Answer: LBB trips ALL circuit breakers connected to the same bus section).
- **Pedagogical Tips & Misconceptions:** Ensure students understand LBB is a *local* backup scheme that operates much faster ($150\text{ ms}$) than *remote* Zone 2/Zone 3 distance backup ($300-800\text{ ms}$).

---

### Unit 4: Load Frequency Control (LFC) & Automatic Generation Control (Lectures 19 – 24)

#### Lecture 19: Mathematical Modeling of Governor, Turbine, and Load Dynamics
- **Learning Objectives:** Derive transfer functions for speed governor, steam turbine, and generator-load system dynamics from physical principles.
- **Key Equations:**

$$G_g(s) = \frac{1}{1 + s T_g}, \quad G_t(s) = \frac{1}{1 + s T_t}, \quad G_p(s) = \frac{K_p}{1 + s T_p} = \frac{1/D}{\frac{2H}{f_0 D}s + 1}$$

- **Blackboard Layout:**
  - *Left Board:* Flywheel governor mechanical linkages and hydraulic amplifier.
  - *Middle Board:* Steam turbine valve-to-power transfer function.
  - *Right Board:* Linearized Swing equation derivation leading to $K_p$ and $T_p$.
- **In-Class Drill:** Calculate $K_p$ and $T_p$ for $H = 5\text{ s}$, $f_0 = 50\text{ Hz}$, $D = 1.0\text{ pu}$ on $100\text{ MVA}$ base. (Solution: $K_p = 1/1.0 = 1.0\text{ pu}$; $T_p = (2 \times 5) / (50 \times 1.0) = 0.2\text{ s}$).
- **Pedagogical Tips & Misconceptions:** Emphasize that $D$ represents the inherent damping property of loads (e.g., motor speeds drop slightly when frequency drops, reducing active power consumed).

#### Lecture 20: Single-Area LFC & Primary Droop Control
- **Learning Objectives:** Construct the complete single-area LFC closed-loop block diagram and derive steady-state frequency error $\Delta f_{ss} = \frac{-\Delta P_L}{D + 1/R}$.
- **Key Equations:**

$$\Delta f_{ss} = \lim_{s \to 0} s \Delta F(s) = \frac{-\Delta P_L}{D + 1/R} = \frac{-\Delta P_L}{\beta}$$

- **Blackboard Layout:**
  - *Left Board:* Complete single-area LFC block diagram including governor, turbine, load, and droop feedback ($1/R$).
  - *Middle Board:* Application of Final Value Theorem for step load change $\Delta P_L / s$.
  - *Right Board:* Generator speed-droop characteristic curves ($P$ vs $f$).
- **In-Class Drill:** A system has $D = 0.8\text{ MW/Hz}$ and $1/R = 20\text{ MW/Hz}$. Calculate $\Delta f_{ss}$ for a $10.4\text{ MW}$ load surge. (Solution: $\beta = 0.8 + 20 = 20.8\text{ MW/Hz}$. $\Delta f_{ss} = -10.4 / 20.8 = -0.5\text{ Hz}$).
- **Pedagogical Tips & Misconceptions:** Students often wonder why speed droop ($R$) is necessary. Explain that without droop ($R=0$), parallel generators would fight each other and hunt uncontrollably.

#### Lecture 21: Secondary Frequency Control & AGC Integral Loop
- **Learning Objectives:** Design secondary AGC integral control loops to eliminate steady-state frequency error ($\Delta f_{ss} \to 0$).
- **Key Equations:**

$$\Delta P_{ref}(s) = -\frac{K_i}{s}\Delta F(s) \implies \Delta f_{ss} = 0$$

- **Blackboard Layout:**
  - *Left Board:* LFC block diagram modified with integral controller in secondary loop.
  - *Middle Board:* Frequency transient response comparison (Primary droop offset vs Secondary reset to $50\text{ Hz}$).
  - *Right Board:* Speed changer motor setpoint movement illustration.
- **In-Class Drill:** Why does integral control guarantee zero steady-state frequency error? (Answer: Integrator output keeps changing as long as its input $\Delta f \neq 0$; it reaches equilibrium only when $\Delta f = 0$).
- **Pedagogical Tips & Misconceptions:** Point out that primary control acts within $2-5\text{ seconds}$, whereas secondary AGC acts over $10-30\text{ seconds}$.

#### Lecture 22: Two-Area LFC & Tie-Line Modeling
- **Learning Objectives:** Model tie-line active power exchange $\Delta P_{12}(s) = \frac{2\pi T_{12}}{s}(\Delta F_1 - \Delta F_2)$ and construct two-area block diagrams.
- **Key Equations:**

$$\Delta P_{12}(t) = T_{12}(\Delta \delta_1 - \Delta \delta_2), \quad T_{12} = \frac{|V_1||V_2|}{X_{12}}\cos(\delta_1^\circ - \delta_2^\circ)$$

- **Blackboard Layout:**
  - *Left Board:* Two control areas connected via tie-line transmission path.
  - *Middle Board:* Derivation of tie-line synchronizing power coefficient $T_{12}$.
  - *Right Board:* Interconnected two-area LFC block diagram.
- **In-Class Drill:** If Area 1 frequency drops by $0.1\text{ Hz}$ while Area 2 frequency remains nominal, calculate tie-line power flow deviation for $T_{12} = 0.5\text{ pu MW/rad}$. (Solution: $\Delta \omega = 2\pi(-0.1) = -0.628\text{ rad/s}$; $\Delta P_{12} = \int 0.5(-0.628) dt$).
- **Pedagogical Tips & Misconceptions:** Ensure students distinguish between actual tie-line power flow $P_{12}$ and tie-line power deviation $\Delta P_{12}$.

#### Lecture 23: Tie-Line Bias Control & Area Control Error (ACE)
- **Learning Objectives:** Formulate Area Control Error ($ACE_1 = \Delta P_{12} + B_1 \Delta f_1$) and optimize frequency bias factor $B = \beta$.
- **Key Equations:**

$$ACE_1 = \Delta P_{12} + B_1 \Delta f_1, \quad ACE_2 = -\Delta P_{12} + B_2 \Delta f_2, \quad B_1 = \beta_1 = D_1 + \frac{1}{R_1}$$

- **Blackboard Layout:**
  - *Left Board:* ACE block diagram feeding into AGC integral controllers for Area 1 and Area 2.
  - *Middle Board:* Proof showing $B_1 = \beta_1$ decouples load changes in Area 2 from causing secondary action in Area 1.
  - *Right Board:* Step response curves of $ACE_1$, $ACE_2$, $\Delta f_1$, $\Delta f_2$, $\Delta P_{12}$.
- **In-Class Drill:** Given $\Delta P_{12} = +30\text{ MW}$, $\Delta f_1 = -0.02\text{ Hz}$, $B_1 = 1000\text{ MW/Hz}$. Calculate $ACE_1$. (Solution: $ACE_1 = +30 + 1000(-0.02) = +30 - 20 = +10\text{ MW}$).
- **Pedagogical Tips & Misconceptions:** Emphasize that tie-line bias control ensures that each area absorbs its *own* internal load changes without relying on neighbor utilities in steady state.

#### Lecture 24: Automatic Voltage Regulator (AVR) Modeling & Stability Compensation
- **Learning Objectives:** Model the main loops of an AVR system and apply lead-lag stabilization to prevent voltage oscillations.
- **Key Equations:**

$$G_{AVR}(s) = \frac{K_a K_e K_g K_s}{(1+sT_a)(1+sT_e)(1+sT_g)(1+sT_s)}, \quad G_c(s) = \frac{1 + s T_1}{1 + s T_2}$$

- **Blackboard Layout:**
  - *Left Board:* AVR closed-loop block diagram (Amplifier, Exciter, Generator Field, Sensor).
  - *Middle Board:* Open-loop transfer function and Routh-Hurwitz stability criterion.
  - *Right Board:* Lead-lag feedback stabilizer block diagram and step response.
- **In-Class Drill:** Why does high amplifier gain $K_a$ improve steady-state voltage accuracy but cause dynamic instability? (Answer: High $K_a$ pushes closed-loop poles toward the right-half s-plane due to accumulated phase lags from exciter and generator field time constants).
- **Pedagogical Tips & Misconceptions:** Contrast LFC and AVR: LFC controls active power ($P$) and frequency ($f$) over seconds; AVR controls reactive power ($Q$) and voltage ($V$) over milliseconds.

---

### Unit 5: Reactive Power Control, Economic Dispatch & Unit Commitment (Lectures 25 – 30)

#### Lecture 25: Voltage Control & On-Load Tap Changing (OLTC) Transformers
- **Learning Objectives:** Formulate voltage profile equations across transmission networks and analyze OLTC tap ratio adjustment mechanics.
- **Key Equations:**

$$\Delta V \approx \frac{R P + X Q}{V}, \quad V_2 = \frac{V_1}{a}, \quad a_{opt} = \sqrt{\frac{V_1 V_2'}{V_1' V_2}}$$

- **Blackboard Layout:**
  - *Left Board:* Transmission line short-circuit model voltage drop vector diagram.
  - *Middle Board:* OLTC switching sequence schematic (Tap selector + Diverter switch with transition resistors).
  - *Right Board:* Tap ratio calculation for target secondary voltage regulation.
- **In-Class Drill:** Calculate line voltage drop $\Delta V$ for $R=2\,\Omega$, $X=10\,\Omega$, $P=50\text{ MW}$, $Q=30\text{ MVAR}$ at $110\text{ kV}$. (Solution: $\Delta V \approx \frac{2(50) + 10(30)}{110} = \frac{100+300}{110} = \frac{400}{110} = 3.64\text{ kV}$).
- **Pedagogical Tips & Misconceptions:** Explain why transition resistors are needed in OLTC: they prevent short-circuiting adjacent winding taps while transferring load current.

#### Lecture 26: Shunt & Series Reactive Compensation
- **Learning Objectives:** Calculate required shunt capacitor MVAR ratings for power factor improvement and derive series capacitor power transfer enhancement.
- **Key Equations:**

$$Q_c = P(\tan\phi_1 - \tan\phi_2), \quad P = \frac{|V_1||V_2|}{X_L - X_C}\sin\delta, \quad k_{comp} = \frac{X_C}{X_L}$$

- **Blackboard Layout:**
  - *Left Board:* Shunt capacitor phasor diagram ($\mathbf{I}_{new} = \mathbf{I}_L + \mathbf{I}_C$).
  - *Middle Board:* Derivation of $Q_c = P(\tan\phi_1 - \tan\phi_2)$.
  - *Right Board:* Power-angle curve ($P$ vs $\delta$) showing series compensation capability boost.
- **In-Class Drill:** Calculate MVAR needed to raise $100\text{ MW}$ load pf from $0.707$ lag to $0.95$ lag. (Solution: $\phi_1 = 45^\circ \implies \tan\phi_1 = 1.0$; $\phi_2 = 18.19^\circ \implies \tan\phi_2 = 0.3287$; $Q_c = 100(1.0 - 0.3287) = 67.13\text{ MVAR}$).
- **Pedagogical Tips & Misconceptions:** Highlight Sub-Synchronous Resonance (SSR) as a key risk of series capacitor compensation in turbine-generator systems.

#### Lecture 27: FACTS Devices: SVC and STATCOM
- **Learning Objectives:** Compare operating principles, V-I characteristics, and reactive power injection equations of Static Var Compensator (SVC) and STATCOM.
- **Key Equations:**

$$\text{SVC: } Q_{SVC} = V^2 B_{SVC}(\alpha), \quad \text{STATCOM: } Q = \frac{V(V_i - V)}{X}$$

- **Blackboard Layout:**
  - *Left Board:* SVC circuit topology (TCR + TSC) and thyristor firing angle $\alpha$ control.
  - *Middle Board:* STATCOM VSC converter topology and active/reactive power exchange equations.
  - *Right Board:* Comparative V-I characteristic curves (SVC $V^2$ dependence vs STATCOM constant $I_{max}$).
- **In-Class Drill:** Why can a STATCOM inject higher reactive current than an SVC during severe grid voltage sags ($V = 0.3\text{ pu}$)? (Answer: SVC impedance is fixed, so $I = V B \implies$ current drops to $0.3\text{ pu}$; STATCOM is a current-managed VSC that can inject full rated current $1.0\text{ pu}$ regardless of grid voltage).
- **Pedagogical Tips & Misconceptions:** Ensure students recognize that STATCOM uses self-commutated IGBTs/GTOs, whereas SVC relies on line-commutated thyristors.

#### Lecture 28: Economic Dispatch Neglecting Losses
- **Learning Objectives:** Derive the Equal Incremental Cost criterion using Lagrange multipliers and handle generator operating limits.
- **Key Equations:**

$$\frac{dC_i}{dP_i} = b_i + 2 c_i P_i = \lambda, \quad \sum P_i = P_D, \quad P_i^* = \frac{\lambda - b_i}{2 c_i}$$

- **Blackboard Layout:**
  - *Left Board:* Quadratic fuel cost curves and incremental cost straight lines ($\frac{dC}{dP}$ vs $P$).
  - *Middle Board:* Lagrangian derivation of equal incremental cost rule.
  - *Right Board:* Step-by-step algorithm flowchart including limit checking ($P_{i,\min}, P_{i,\max}$).
- **In-Class Drill:** Two units: $dC_1/dP_1 = 0.01 P_1 + 6$, $dC_2/dP_2 = 0.02 P_2 + 7$. For $P_D = 350\text{ MW}$, find $P_1, P_2, \lambda$. (Solution: $((\lambda-6)/0.01) + ((\lambda-7)/0.02) = 350 \implies 100\lambda - 600 + 50\lambda - 350 = 350 \implies 150\lambda = 1300 \implies \lambda = 8.67\text{ \$/MWh}$; $P_1 = 266.67\text{ MW}, P_2 = 83.33\text{ MW}$).
- **Pedagogical Tips & Misconceptions:** Show what happens when a unit violates its limit: fix it at the limit and re-dispatch the remaining load among unconstrained units.

#### Lecture 29: Economic Dispatch Including Losses & B-Coefficients
- **Learning Objectives:** Derive Kron's loss formula penalty factor $L_i = \frac{1}{1 - \frac{\partial P_L}{\partial P_i}}$ and solve lossy economic dispatch.
- **Key Equations:**

$$P_L = \sum\sum P_i B_{ij} P_j, \quad L_i \frac{dC_i}{dP_i} = \lambda, \quad L_i = \frac{1}{1 - \frac{\partial P_L}{\partial P_i}}$$

- **Blackboard Layout:**
  - *Left Board:* Transmission line loss model and Kron's loss formula representation.
  - *Middle Board:* Derivation of coordination equation with losses and penalty factor $L_i$.
  - *Right Board:* Iterative lambda-iteration solution flowchart with losses.
- **In-Class Drill:** If $\frac{\partial P_L}{\partial P_1} = 0.15$ and $dC_1/dP_1 = 10\text{ \$/MWh}$, calculate $L_1$ and effective incremental cost. (Solution: $L_1 = 1/(1-0.15) = 1.176$; Effective cost $= 1.176 \times 10 = 11.76\text{ \$/MWh}$).
- **Pedagogical Tips & Misconceptions:** Clarify that penalty factor $L_i > 1$ penalizes generators located far from load centers due to high transmission losses.

#### Lecture 30: Unit Commitment & Dynamic Programming Solution
- **Learning Objectives:** Formulate Unit Commitment constraints (spinning reserve, min up/down times, start-up costs) and solve multi-stage Dynamic Programming decision trees.
- **Key Equations:**

$$F_{cost}(k, i) = \min_{\{j\}} \left[ C_{fuel}(k, i) + S_{cost}(k-1, j \to k, i) + F_{cost}(k-1, j) \right]$$

- **Blackboard Layout:**
  - *Left Board:* 24-hour load curve showing base load, intermediate load, and peak demand.
  - *Middle Board:* State transition lattice diagram (Combinations of units ON/OFF across time stages).
  - *Right Board:* Forward DP recursive calculation table.
- **In-Class Drill:** For 3 units, how many total ON/OFF states exist per hour? (Answer: $2^3 = 8$ states; excluding zero state gives 7 feasible states).
- **Pedagogical Tips & Misconceptions:** Contrast ED and UC: ED is a *continuous optimization* problem (calculating MW values for ON units), while UC is a *combinatorial mixed-integer optimization* problem (deciding ON/OFF states).

---

## Section 2: Multi-Textbook Synthesis & Reading Mapping

### Textbook Reference Legend
- **[BR]** Badri Ram & D.N. Vishwakarma, *Power System Protection and Switchgear*, 2nd Ed., McGraw Hill.
- **[KN]** I.J. Nagrath & D.P. Kothari, *Modern Power System Analysis*, 4th Ed., McGraw Hill.
- **[CW]** C.L. Wadhwa, *Electrical Power Systems*, 7th Ed., New Age International.
- **[RC]** B. Ravindranath & M. Chander, *Power System Protection and Switchgear*, New Age International.
- **[CRM]** C.R. Mason, *The Art and Science of Protective Relaying*, Wiley / GE.
- **[PK]** Prabha Kundur, *Power System Stability and Control*, McGraw Hill.

---

### Exhaustive Chapter & Section Mapping Matrix

| Course Topic | Badri Ram [BR] | Nagrath & Kothari [KN] | C.L. Wadhwa [CW] | Ravindranath [RC] | Mason [CRM] | Kundur [PK] |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Zones of Protection & CT/PT** | Ch. 1 (1.1-1.8) | Ch. 14 (14.1-14.3) | Ch. 16 (16.1-16.5) | Ch. 1 (1.1-1.6) | Ch. 2, 4 | Ch. 16 (16.1) |
| **Fuses & Overcurrent Relays** | Ch. 2 (2.1-2.9) | Ch. 14 (14.4-14.6) | Ch. 16 (16.6-16.12) | Ch. 2 (2.1-2.8) | Ch. 5 | -- |
| **Distance Relays & R-X Plots** | Ch. 3 (3.1-3.12) | Ch. 14 (14.7-14.10) | Ch. 17 (17.1-17.8) | Ch. 3 (3.1-3.10) | Ch. 6, 7 | Ch. 16 (16.2) |
| **Differential Protection** | Ch. 4 (4.1-4.7) | Ch. 14 (14.11-14.13)| Ch. 17 (17.9-17.12) | Ch. 4 (4.1-4.6) | Ch. 8, 10 | -- |
| **Numerical Relaying & DFT** | Ch. 8 (8.1-8.15) | -- | Ch. 18 (18.1-18.6) | Ch. 8 (8.1-8.7) | -- | -- |
| **Circuit Breaker Arc & TRV** | Ch. 9 (9.1-9.14) | Ch. 15 (15.1-15.8) | Ch. 15 (15.1-15.14) | Ch. 6 (6.1-6.12) | -- | -- |
| **Transformer Protection** | Ch. 5 (5.1-5.8) | Ch. 14 (14.14) | Ch. 17 (17.13-17.16)| Ch. 5 (5.1-5.7) | Ch. 10 | -- |
| **Generator Protection** | Ch. 6 (6.1-6.10) | Ch. 14 (14.15) | Ch. 17 (17.17-17.22)| Ch. 5 (5.8-5.14) | Ch. 9 | Ch. 16 (16.3) |
| **Line & Busbar Protection** | Ch. 7 (7.1-7.9) | Ch. 14 (14.16) | Ch. 17 (17.23-17.28)| Ch. 5 (5.15-5.20)| Ch. 11, 12 | -- |
| **LFC & Speed Governors** | -- | Ch. 12 (12.1-12.5) | Ch. 13 (13.1-13.6) | -- | -- | Ch. 9 (9.1-9.3) |
| **Two-Area LFC & AGC** | -- | Ch. 12 (12.6-12.9) | Ch. 13 (13.7-13.10) | -- | -- | Ch. 9 (9.4-9.6) |
| **AVR Modeling & Control** | -- | Ch. 12 (12.10-12.12)| Ch. 13 (13.11-13.14)| -- | -- | Ch. 8 (8.1-8.5) |
| **Reactive Power Compensation**| -- | Ch. 11 (11.1-11.7) | Ch. 14 (14.1-14.8) | -- | -- | Ch. 11 (11.1-11.3) |
| **FACTS (SVC & STATCOM)** | -- | Ch. 11 (11.8-11.12)| Ch. 14 (14.9-14.14) | -- | -- | Ch. 11 (11.4-11.6) |
| **Economic Dispatch** | -- | Ch. 7 (7.1-7.8) | Ch. 12 (12.1-12.8) | -- | -- | -- |
| **Unit Commitment** | -- | Ch. 7 (7.9-7.14) | Ch. 12 (12.9-12.14) | -- | -- | -- |

---

## Section 3: Student Misconception Diagnosis & Pedagogical Remediation Guide

### Diagnostic Matrix for Common Student Misconceptions

```mermaid
flowchart TD
    M1[Misconception 1: CT Secondary Can Be Left Open] --> R1[Remediation: Show infinite flux collapse & extreme kV lethal voltage]
    M2[Misconception 2: Distance Relay Reads Physical Ohms Directly] --> R2[Remediation: Demonstrate secondary conversion using CT/PT ratio factor K_z]
    M3[Misconception 3: Frequency Drop Means Grid is Out of Reactive Power] --> R3[Remediation: Emphasize P-f vs Q-V decoupling principle]
    M4[Misconception 4: STATCOM and SVC are Identical] --> R4[Remediation: Plot V-I curves showing STATCOM constant current at low voltage]
```

#### Detailed Breakdown of Misconceptions & Pedagogical Strategies

1. **Misconception 1: "The secondary circuit of a Current Transformer (CT) can be safely left open-circuited like a Voltage Transformer."**
   - *Diagnostic Question:* What happens to CT secondary voltage if the secondary terminal block is opened while primary current continues to flow?
   - *Root Cause:* Students transfer voltage transformer intuition ($I_s \to 0 \implies \text{safe}$) to current transformers.
   - *Remediation Strategy:* Derive the magnetizing branch model. In a CT, primary current $\mathbf{I}_p$ is dictated by the external power system, acting as a constant current source. When secondary circuit is opened ($\mathbf{I}_s = 0$), ALL primary ampere-turns ($\mathbf{I}_p N_1$) go directly into exciting the iron core ($\mathbf{I}_e = \mathbf{I}_p/N$). This causes extreme core saturation, inducing dangerous high-voltage spikes ($V_s > 5 - 10 \text{ kV}$) across the open secondary terminals, leading to insulation flashover and fatal shock hazards.

2. **Misconception 2: "Impedance relays trip because line resistance increases during a short circuit fault."**
   - *Diagnostic Question:* Does fault current increase or decrease line impedance measured by a distance relay?
   - *Root Cause:* Confusion between line power loss ($I^2 R$) and measured input impedance ($\mathbf{V}/\mathbf{I}$).
   - *Remediation Strategy:* Draw an R-X diagram. Explain that during a short circuit, voltage drops and current increases dramatically, causing measured ratio $|\mathbf{Z}_{seen}| = |\mathbf{V}/\mathbf{I}|$ to drop from a large load value ($100-500\,\Omega$) to a small line impedance value ($2-20\,\Omega$). The relay trips when impedance falls *inside* its circular setting boundary.

3. **Misconception 3: "When system frequency drops, it indicates a deficit of reactive power in the power grid."**
   - *Diagnostic Question:* If a $500\text{ MW}$ generator trips, will system frequency drop or will bus voltage drop?
   - *Root Cause:* Failure to decouple Active Power-Frequency ($P-f$) control from Reactive Power-Voltage ($Q-V$) control.
   - *Remediation Strategy:* Reiterate the physical decoupling principle:
     - Active power balance governs rotor kinetic energy: $P_G < P_L \implies \frac{df}{dt} < 0$ (Frequency drops).
     - Reactive power balance governs magnetic excitation: $Q_G < Q_L \implies V$ drops (Voltage sags).

4. **Misconception 4: "Circuit breakers interrupt short-circuit currents at the exact instant the relay contacts close."**
   - *Diagnostic Question:* If a relay closes its trip contact at $t = 10\text{ ms}$, when does the circuit breaker arc actually extinguish?
   - *Root Cause:* Ignoring mechanical contact opening delays and current zero-crossing physics.
   - *Remediation Strategy:* Break down total interruption time:
     - Relay Sensing & Decision Time: $10 - 20\text{ ms}$.
     - Breaker Trip Latch & Mechanical Unlatching Time: $20 - 40\text{ ms}$.
     - Arc Separation & Natural Current Zero Crossing: $10 - 20\text{ ms}$.
     - Total Interruption Time: $40 - 80\text{ ms}$ ($2 - 4\text{ cycles}$).

5. **Misconception 5: "STATCOM and SVC provide identical reactive power support during severe system voltage sags."**
   - *Diagnostic Question:* How does reactive power output change for an SVC versus a STATCOM when grid voltage sags to $0.4\text{ pu}$?
   - *Root Cause:* Viewing both devices as generic variable capacitors.
   - *Remediation Strategy:* Compare reactive power injection formulas side-by-side on board:
     - SVC: $Q_{SVC} = V^2 B_{SVC} \implies Q$ drops to $(0.4)^2 = 0.16\text{ pu}$ ($84\%$ loss of support!).
     - STATCOM: $Q_{STATCOM} = V I_q \implies$ VSC controls current $I_q = I_{\max} = 1.0\text{ pu}$, so $Q$ drops linearly to $0.4\text{ pu}$. STATCOM provides $2.5 \times$ higher reactive support than SVC during deep sags.

6. **Misconception 6: "In Economic Dispatch, the generator with the lowest fuel cost per hour should always be loaded to maximum capacity first."**
   - *Diagnostic Question:* Should a unit with $C(P) = 100 + 5P + 0.01P^2$ be fully loaded before starting a unit with $C(P) = 50 + 4P + 0.02P^2$?
   - *Root Cause:* Confusing *total fuel cost* $C(P)$ with *incremental fuel cost* $\frac{dC}{dP}$.
   - *Remediation Strategy:* Derive Lagrangian equal incremental cost criterion. Optimization depends on marginal cost ($\frac{dC}{dP}$), not total cost. A plant with low base cost might have a steep incremental slope, making further generation expensive.

7. **Misconception 7: "Zero-sequence current flows through all transformer differential relay coils during any earth fault."**
   - *Diagnostic Question:* Why are electromechanical CT secondary coils on the Star side of a Star-Delta transformer connected in Delta?
   - *Root Cause:* Misunderstanding zero-sequence current circulating paths.
   - *Remediation Strategy:* Show that an external earth fault on the Star side causes zero-sequence current to flow in the Star primary winding. Connecting CT secondaries in Delta forces zero-sequence current to circulate inside the CT delta loop, preventing it from entering the differential relay operating coils and averting a false trip.

8. **Misconception 8: "Primary governor speed droop $R$ brings system frequency back to nominal $50\text{ Hz}$ after a load change."**
   - *Diagnostic Question:* What is the steady-state frequency error after primary governor action alone?
   - *Root Cause:* Confusing primary proportional droop control with secondary integral control.
   - *Remediation Strategy:* Write $\Delta f_{ss} = \frac{-\Delta P_L}{D + 1/R}$. Point out that because $D + 1/R$ is finite, $\Delta f_{ss}$ is strictly non-zero under primary control. Nominal frequency ($50\text{ Hz}$) is restored ONLY when the secondary AGC integral controller adjusts $\Delta P_{ref}$.

9. **Misconception 9: "Series capacitors are installed on transmission lines solely to provide reactive power to lagging loads."**
   - *Diagnostic Question:* How does series compensation differ in function from shunt compensation?
   - *Root Cause:* Conflating series and shunt capacitor placements.
   - *Remediation Strategy:* Show circuit diagrams:
     - Shunt capacitors are connected line-to-ground to supply local reactive power $Q_c$ and elevate bus voltage.
     - Series capacitors are connected directly in series with line conductors to cancel inductive reactance ($X_{net} = X_L - X_C$), increasing power transfer capability ($P = \frac{V_1 V_2}{X_{net}}\sin\delta$) and improving transient stability.

10. **Misconception 10: "In Unit Commitment, Economic Dispatch is solved first, and then units are turned ON or OFF based on output."**
    - *Diagnostic Question:* Can you run economic dispatch without knowing which units are committed?
    - *Root Cause:* Inverting the hierarchical power system optimization workflow.
    - *Remediation Strategy:* Clarify the two-stage optimization architecture:
      - **Stage 1 (Unit Commitment):** Solve mixed-integer combinatorial problem to select the optimal discrete ON/OFF state vector $\mathbf{u}(t) \in \{0, 1\}^N$ for every hour.
      - **Stage 2 (Economic Dispatch):** For the specific units committed ($\mathbf{u}(t) = 1$), solve continuous optimization to allocate MW power shares $P_i(t)$.

---

## Section 4: Comprehensive Question Bank with Complete Marking Schemes

---

### Part A: Short Answer Questions (15 Questions)

#### Q1. Define Dependability and Security in protective relaying.
- **Model Answer:** Dependability is the measure of certainty that a protective relay will operate correctly when an internal fault occurs within its designated zone of protection. Security is the measure of certainty that a protective relay will refrain from operating during normal load conditions or external out-of-zone faults.
- **Marking Scheme:** 1.5 marks for Dependability definition; 1.5 marks for Security definition. Total = 3 Marks.

#### Q2. What is the significance of CT Knee-Point Voltage ($V_k$)?
- **Model Answer:** Knee-Point Voltage is the secondary voltage point on a CT excitation curve where a 10% increase in secondary voltage results in a 50% increase in magnetizing current. It defines the boundary beyond which the CT enters deep magnetic saturation, causing severe secondary current distortion and potential relay mal-operation.
- **Marking Scheme:** 1.5 marks for definition (10%/50% rule); 1.5 marks for physical significance regarding saturation. Total = 3 Marks.

#### Q3. Explain the Metcalf (M-effect) in HRC fuses.
- **Model Answer:** The M-effect involves placing a small tin blob on the silver fuse element. Tin has a low melting point ($232^\circ\text{C}$) relative to silver ($960^\circ\text{C}$). Under sustained overload, tin melts and diffuses into silver, creating an alloy with high resistivity and low melting point, allowing reliable element fusion at lower temperatures without excessive heat accumulation.
- **Marking Scheme:** 1.5 marks for operational mechanism; 1.5 marks for thermal benefit. Total = 3 Marks.

#### Q4. Differentiate between Plug Setting Multiplier (PSM) and Time Setting Multiplier (TSM).
- **Model Answer:** PSM is the ratio of secondary fault current to the relay pickup current setting; it determines the magnitude of overcurrent relative to pickup. TSM is a scaling factor ($0.05 - 1.0$) that adjusts the mechanical travel distance of the relay contacts, shifting the trip time curve up or down.
- **Marking Scheme:** 1.5 marks for PSM definition; 1.5 marks for TSM definition. Total = 3 Marks.

#### Q5. Why is a Reactance Relay immune to arc resistance?
- **Model Answer:** The operating characteristic of a Reactance Relay on an R-X diagram is a horizontal straight line parallel to the R-axis ($X_{seen} < X_{set}$). Since fault arc resistance increases only the real resistance component $R$ (moving the impedance vector horizontally), it does not alter the measured reactance component $X$, leaving relay operation unaffected.
- **Marking Scheme:** 1.5 marks for R-X horizontal characteristic equation; 1.5 marks for explanation of arc horizontal movement. Total = 3 Marks.

#### Q6. What is the role of 2nd harmonic restraint in transformer differential protection?
- **Model Answer:** Transformer magnetizing inrush current contains a high proportion of 2nd harmonic component ($>15-20\%$), whereas genuine short-circuit fault currents consist predominantly of fundamental frequency ($50\text{ Hz}$). Filtering and detecting the 2nd harmonic ratio allows the differential relay to block false trips during transformer energization.
- **Marking Scheme:** 1.5 marks for inrush 2nd harmonic characteristic; 1.5 marks for blocking logic explanation. Total = 3 Marks.

#### Q7. Explain the function of Buchholz relay upper float vs lower flapper.
- **Model Answer:** The upper float responds to slow gas accumulation caused by incipient low-grade thermal or insulation faults, closing an Alarm contact. The lower flapper responds to severe oil surges generated by violent internal flashover arcs, closing a Trip contact to instantly open circuit breakers.
- **Marking Scheme:** 1.5 marks for upper float alarm; 1.5 marks for lower flapper trip. Total = 3 Marks.

#### Q8. Why is zero-sequence current trapped in Delta CT connections?
- **Model Answer:** In a Delta CT connection, secondary currents from all three phases loop around inside the closed delta wiring. Since zero-sequence currents in all three phases are identical in magnitude and phase angle, they sum to zero at the line output terminals, trapping zero-sequence currents inside the delta loop and preventing them from entering external relay coils.
- **Marking Scheme:** 1.5 marks for zero-sequence phase equality; 1.5 marks for delta circulating path explanation. Total = 3 Marks.

#### Q9. State the Nyquist-Shannon Sampling Theorem for numerical relays.
- **Model Answer:** The sampling theorem states that to sample an analog signal without aliasing distortion, the sampling frequency $f_s$ must be at least twice the highest frequency component $f_{max}$ present in the signal ($f_s \ge 2 f_{max}$).
- **Marking Scheme:** 2 marks for formula $f_s \ge 2 f_{max}$; 1 mark for aliasing prevention condition. Total = 3 Marks.

#### Q10. What is Rate of Rise of Restriking Voltage (RRRV)?
- **Model Answer:** RRRV is the slope of the high-frequency transient recovery voltage waveform across circuit breaker contacts immediately following fault current zero arc extinction ($RRRV = \frac{dv_{trv}}{dt}$). High RRRV stresses the contact gap dielectric strength and can re-ignite the arc.
- **Marking Scheme:** 1.5 marks for mathematical definition; 1.5 marks for arc re-ignition impact. Total = 3 Marks.

#### Q11. Define Area Control Error (ACE) for a two-area power system.
- **Model Answer:** Area Control Error is a linear combination of tie-line power flow deviation ($\Delta P_{12}$) and frequency deviation ($\Delta f_1$), given by $ACE_1 = \Delta P_{12} + B_1 \Delta f_1$, where $B_1$ is the frequency bias factor. It represents the net active power imbalance of the area.
- **Marking Scheme:** 2 marks for formula; 1 mark for physical meaning. Total = 3 Marks.

#### Q12. Explain the purpose of resistance switching in circuit breakers.
- **Model Answer:** Resistance switching places a resistor $R$ in parallel across breaker main contacts during opening. This damps high-frequency transient recovery voltage oscillations, limits peak TRV, and reduces RRRV below the dielectric buildup rate of the contact gap.
- **Marking Scheme:** 1.5 marks for damping mechanism; 1.5 marks for RRRV reduction benefit. Total = 3 Marks.

#### Q13. Compare SVC and STATCOM in terms of low-voltage reactive power capability.
- **Model Answer:** SVC reactive power drops quadratically with voltage ($Q \propto V^2$) because it acts as a passive reactor/capacitor. STATCOM maintains constant maximum current output ($I_q = I_{max}$) even at low voltages because it is an active Voltage Source Converter, providing superior voltage support during deep sags.
- **Marking Scheme:** 1.5 marks for SVC $V^2$ dependence; 1.5 marks for STATCOM constant current capability. Total = 3 Marks.

#### Q14. State the condition for Economic Dispatch including transmission losses.
- **Model Answer:** The product of generator penalty factor $L_i$ and incremental fuel cost $\frac{dC_i}{dP_i}$ must be equal for all operating plants: $L_1 \frac{dC_1}{dP_1} = L_2 \frac{dC_2}{dP_2} = \dots = L_N \frac{dC_N}{dP_N} = \lambda$, where $L_i = \frac{1}{1 - \frac{\partial P_L}{\partial P_i}}$.
- **Marking Scheme:** 2 marks for equal product equation; 1 mark for penalty factor definition. Total = 3 Marks.

#### Q15. What are spinning reserves in Unit Commitment?
- **Model Answer:** Spinning reserve is the unused online generation capacity available from synchronized units already connected to the grid that can be loaded within 10 minutes to compensate for sudden generator outages or load surges.
- **Marking Scheme:** 1.5 marks for online synchronized capacity definition; 1.5 marks for operational purpose. Total = 3 Marks.

---

### Part B: Long Analytical & Derivation Questions (10 Questions)

#### Q16. Derive the complete expression for Transient Recovery Voltage $v_{trv}(t)$ and $(\text{RRRV})_{\max}$ following fault clearance in an undamped single-phase circuit breaker.
- **Model Answer & Derivation Steps:**
  1. Circuit model setup: Inductance $L$ in series with parallel contact capacitance $C$. Fault current zero Interruption equation: $L C \frac{d^2 v_c}{dt^2} + v_c = V_m$.
  2. Laplace Transform: $L C [s^2 V_c(s)] + V_c(s) = \frac{V_m}{s} \implies V_c(s) = \frac{V_m}{L C s (s^2 + \omega_n^2)}$ where $\omega_n = \frac{1}{\sqrt{LC}}$.
  3. Partial fraction expansion: $V_c(s) = V_m \left[ \frac{1}{s} - \frac{s}{s^2 + \omega_n^2} \right]$.
  4. Inverse Laplace Transform: $v_{trv}(t) = V_m (1 - \cos\omega_n t)$. Peak TRV $= 2 V_m$ at $t = \frac{\pi}{\omega_n}$.
  5. Derive RRRV: $\text{RRRV} = \frac{dv_{trv}}{dt} = V_m \omega_n \sin\omega_n t \implies (\text{RRRV})_{\max} = V_m \omega_n = \frac{V_m}{\sqrt{LC}}$.
- **Marking Scheme:** 2 marks circuit model & differential equation; 3 marks Laplace transform & partial fractions; 3 marks inverse Laplace leading to $v_{trv}(t)$; 2 marks RRRV derivation and peak value. Total = 10 Marks.

#### Q17. Derive the driving torque equation $T_d = k \Phi_1 \Phi_2 \sin\alpha$ for an induction disc relay from first principles.
- **Model Answer & Derivation Steps:**
  1. Express alternating fluxes: $\phi_1 = \Phi_1 \sin\omega t$, $\phi_2 = \Phi_2 \sin(\omega t - \alpha)$.
  2. Derive induced eddy currents: $i_{e1} \propto -\frac{d\phi_1}{dt} \propto -\omega \Phi_1 \cos\omega t$, $i_{e2} \propto -\frac{d\phi_2}{dt} \propto -\omega \Phi_2 \cos(\omega t - \alpha)$.
  3. Form interaction forces: $F_1 \propto \phi_2 i_{e1}$, $F_2 \propto \phi_1 i_{e2}$.
  4. Express net torque: $T_d \propto (F_2 - F_1) \propto [\phi_1 i_{e2} - \phi_2 i_{e1}]$.
  5. Substitute fluxes and currents: $T_d \propto \omega \Phi_1 \Phi_2 [\sin(\omega t - \alpha)\cos\omega t - \sin\omega t \cos(\omega t - \alpha)]$.
  6. Apply identity $\sin(A-B) = \sin A \cos B - \cos A \sin B \implies T_d = k \Phi_1 \Phi_2 \sin\alpha$.
- **Marking Scheme:** 2 marks flux & eddy current equations; 3 marks force interaction setup; 3 marks trigonometric reduction; 2 marks final torque formula and spring balance condition. Total = 10 Marks.

#### Q18. Draw and derive the operating characteristics of Impedance, Reactance, and Mho distance relays on the complex R-X plane.
- **Model Answer & Derivation Steps:**
  1. **Impedance Relay:** Torque $T = K_1 I^2 - K_2 V^2 > 0 \implies \left|\frac{V}{I}\right| < \sqrt{\frac{K_1}{K_2}} = Z_{set}$. Circle centered at origin with radius $Z_{set}$.
  2. **Reactance Relay:** Torque $T = K_1 I^2 - K_2 V I \cos(\theta - 90^\circ) > 0 \implies Z_{seen} \sin\theta < X_{set}$. Horizontal line parallel to R-axis at height $X_{set}$.
  3. **Mho Relay:** Torque $T = K_2 V I \cos(\theta - \tau) - K_3 V^2 > 0 \implies Z_{seen} < Z_{set} \cos(\theta - \tau)$. Circle passing through origin with diameter $Z_{set}$ along line angle $\tau$.
- **Marking Scheme:** 3 marks Impedance derivation & plot; 3.5 marks Reactance derivation & plot; 3.5 marks Mho derivation & plot. Total = 10 Marks.

#### Q19. Derive the percentage biased differential relay trip operating condition $I_{op} > K I_{rest} + I_0$ and explain its immunity to CT ratio errors.
- **Model Answer & Derivation Steps:**
  1. Define operating current $I_{op} = |\mathbf{I}_1 - \mathbf{I}_2|$ and restraining current $I_{rest} = \frac{|\mathbf{I}_1 + \mathbf{I}_2|}{2}$.
  2. Write torque equation: $T = K_1 I_{op} - K_2 I_{rest} - K_s$.
  3. Set threshold boundary $T > 0 \implies K_1 I_{op} > K_2 I_{rest} + K_s \implies I_{op} > \left(\frac{K_2}{K_1}\right) I_{rest} + \left(\frac{K_s}{K_1}\right)$.
  4. Identify bias slope $K = K_2/K_1$ and initial pickup $I_0 = K_s/K_1 \implies I_{op} > K I_{rest} + I_0$.
  5. Prove CT mismatch immunity: During through-fault $I_f$, CT ratio error causes spill current $I_{spill} = \epsilon \cdot I_f$. Restraining current also increases proportionally to $I_f$. By setting slope $K > \epsilon$, restraint torque exceeds operating torque, preventing false trip.
- **Marking Scheme:** 2 marks current definitions; 3 marks torque balance derivation; 3 marks slope characteristic plot; 2 marks CT error immunity proof. Total = 10 Marks.

#### Q20. Derive the steady-state frequency deviation formula $\Delta f_{ss} = \frac{-\Delta P_L}{D + 1/R}$ for a single-area power system under primary governor control.
- **Model Answer & Derivation Steps:**
  1. Block diagram components: Governor $G_g(s) = \frac{1}{1+sT_g}$, Turbine $G_t(s) = \frac{1}{1+sT_t}$, Power System $G_p(s) = \frac{K_p}{1+sT_p}$ where $K_p = 1/D$.
  2. Closed-loop transfer function with $\Delta P_{ref} = 0$: $\Delta F(s) = \frac{-G_p(s)}{1 + \frac{1}{R} G_g(s) G_t(s) G_p(s)} \Delta P_L(s)$.
  3. Substitute step load change $\Delta P_L(s) = \frac{\Delta P_L}{s}$.
  4. Apply Final Value Theorem: $\Delta f_{ss} = \lim_{s \to 0} s \Delta F(s) = \frac{-K_p}{1 + \frac{K_p}{R}} \Delta P_L$.
  5. Substitute $K_p = 1/D$: $\Delta f_{ss} = \frac{-1/D}{1 + 1/(RD)} \Delta P_L = \frac{-\Delta P_L}{D + 1/R}$.
- **Marking Scheme:** 2 marks block diagram setup; 3 marks closed-loop transfer function formulation; 3 marks Final Value Theorem evaluation; 2 marks final algebraic simplification. Total = 10 Marks.

#### Q21. Derive the tie-line active power flow deviation equation $\Delta P_{12}(s) = \frac{2\pi T_{12}}{s} (\Delta F_1(s) - \Delta F_2(s))$ and formulate Area Control Error ($ACE$).
- **Model Answer & Derivation Steps:**
  1. Power transfer equation: $P_{12} = \frac{|V_1||V_2|}{X_{12}}\sin(\delta_1 - \delta_2)$.
  2. Linearize for small perturbations: $\Delta P_{12} = \frac{\partial P_{12}}{\partial (\delta_1 - \delta_2)} \Delta(\delta_1 - \delta_2) = T_{12} (\Delta\delta_1 - \Delta\delta_2)$ where $T_{12} = \frac{|V_1||V_2|}{X_{12}}\cos(\delta_1^\circ - \delta_2^\circ)$.
  3. Relate phase angle to frequency: $\Delta\delta = 2\pi \int \Delta f dt \implies \Delta\delta(s) = \frac{2\pi}{s} \Delta F(s)$.
  4. Substitute into tie-line equation: $\Delta P_{12}(s) = \frac{2\pi T_{12}}{s} (\Delta F_1(s) - \Delta F_2(s))$.
  5. Formulate Area Control Error: $ACE_1 = \Delta P_{12} + B_1 \Delta f_1$. Show that setting $B_1 = \beta_1 = D_1 + 1/R_1$ ensures complete static decoupling between interconnected control areas.
- **Marking Scheme:** 2 marks power transfer linearization; 3 marks phase angle integration; 2 marks tie-line transfer function derivation; 3 marks ACE definition and bias factor selection proof. Total = 10 Marks.

#### Q22. Construct the mathematical model of an Automatic Voltage Regulator (AVR) system and analyze stability improvement using a lead-lag compensator.
- **Model Answer & Derivation Steps:**
  1. Transfer functions: Amplifier $G_a = \frac{K_a}{1+sT_a}$, Exciter $G_e = \frac{K_e}{1+sT_e}$, Generator Field $G_g = \frac{K_g}{1+sT_g}$, Sensor $H_s = \frac{K_s}{1+sT_s}$.
  2. Open-loop transfer function: $G(s)H(s) = \frac{K_a K_e K_g K_s}{(1+sT_a)(1+sT_e)(1+sT_g)(1+sT_s)}$.
  3. Apply Routh-Hurwitz criterion to show high amplifier gain $K_a$ causes poles to cross into right-half s-plane due to phase lag accumulation.
  4. Introduce lead-lag compensator $G_c(s) = \frac{1+sT_1}{1+sT_2}$ (where $T_1 > T_2$).
  5. Show that phase lead $\phi_{lead} = \arcsin\left(\frac{T_1-T_2}{T_1+T_2}\right)$ restores phase margin and stabilizes the closed-loop transient response.
- **Marking Scheme:** 3 marks AVR block diagram & transfer functions; 3 marks open-loop characteristic equation & Routh stability analysis; 4 marks lead-lag compensator design and phase margin improvement proof. Total = 10 Marks.

#### Q23. Derive the active and reactive power injection equations for a STATCOM connected to an AC bus through a coupling reactor.
- **Model Answer & Derivation Steps:**
  1. Circuit model: Grid bus voltage $\mathbf{V} = V\angle 0^\circ$, STATCOM inverter output voltage $\mathbf{V}_i = V_i \angle \delta$, coupling reactance $X$.
  2. Complex power injection equation: $\mathbf{S} = \mathbf{V} \mathbf{I}^* = \mathbf{V} \left[ \frac{\mathbf{V}_i - \mathbf{V}}{jX} \right]^* = V \angle 0^\circ \left[ \frac{V_i \angle \delta - V}{jX} \right]^*$.
  3. Express current: $\mathbf{I} = \frac{V_i \cos\delta + j V_i \sin\delta - V}{jX} = \frac{V_i \sin\delta}{X} - j \frac{V_i \cos\delta - V}{X}$.
  4. Active Power $P = \text{Re}\{\mathbf{S}\} = \frac{V V_i}{X} \sin\delta$.
  5. Reactive Power $Q = \text{Im}\{\mathbf{S}\} = \frac{V(V_i \cos\delta - V)}{X}$. For $\delta \approx 0^\circ \implies Q \approx \frac{V(V_i - V)}{X}$.
- **Marking Scheme:** 2 marks circuit model setup; 3 marks complex power equation; 2.5 marks active power derivation; 2.5 marks reactive power derivation and operating modes ($V_i > V$ vs $V_i < V$). Total = 10 Marks.

#### Q24. Derive the Equal Incremental Cost criterion for Economic Dispatch neglecting losses using the Method of Lagrange Multipliers.
- **Model Answer & Derivation Steps:**
  1. Objective function: Minimize total fuel cost $C_T = \sum_{i=1}^N C_i(P_i)$.
  2. Equality constraint: $\sum_{i=1}^N P_i = P_D$.
  3. Formulate Lagrange function: $\mathcal{L}(P_1, P_2, \dots, P_N, \lambda) = \sum_{i=1}^N C_i(P_i) + \lambda \left( P_D - \sum_{i=1}^N P_i \right)$.
  4. Compute partial derivatives with respect to $P_i$: $\frac{\partial \mathcal{L}}{\partial P_i} = \frac{dC_i}{dP_i} - \lambda = 0 \implies \frac{dC_i}{dP_i} = \lambda \quad (i = 1, 2, \dots, N)$.
  5. Compute derivative with respect to $\lambda$: $\frac{\partial \mathcal{L}}{\partial \lambda} = P_D - \sum_{i=1}^N P_i = 0 \implies \sum_{i=1}^N P_i = P_D$.
  6. Conclude equal incremental cost rule: $\frac{dC_1}{dP_1} = \frac{dC_2}{dP_2} = \dots = \frac{dC_N}{dP_N} = \lambda$.
- **Marking Scheme:** 2 marks objective & constraint formulation; 3 marks Lagrange function setup; 3 marks partial derivative evaluation; 2 marks final economic dispatch criterion statement. Total = 10 Marks.

#### Q25. Derive Kron's loss formula penalty factor $L_i = \frac{1}{1 - \frac{\partial P_L}{\partial P_i}}$ and explain its physical significance in lossy economic dispatch.
- **Model Answer & Derivation Steps:**
  1. Objective function with losses: Minimize $C_T = \sum C_i(P_i)$ subject to $\sum P_i = P_D + P_L$.
  2. Formulate Lagrange function: $\mathcal{L} = \sum C_i(P_i) + \lambda \left( P_D + P_L - \sum P_i \right)$.
  3. Take partial derivative with respect to $P_i$: $\frac{\partial \mathcal{L}}{\partial P_i} = \frac{dC_i}{dP_i} + \lambda \left( \frac{\partial P_L}{\partial P_i} - 1 \right) = 0$.
  4. Rearrange: $\frac{dC_i}{dP_i} = \lambda \left( 1 - \frac{\partial P_L}{\partial P_i} \right) \implies \frac{dC_i}{dP_i} \left[ \frac{1}{1 - \frac{\partial P_L}{\partial P_i}} \right] = \lambda$.
  5. Define Penalty Factor $L_i = \frac{1}{1 - \frac{\partial P_L}{\partial P_i}} \implies L_i \frac{dC_i}{dP_i} = \lambda$.
  6. Physical significance: High incremental transmission loss $\frac{\partial P_L}{\partial P_i}$ leads to $L_i > 1$, artificially increasing the plant's effective incremental cost and reducing its allocated generation share.
- **Marking Scheme:** 2 marks lossy power balance constraint; 3 marks Lagrange formulation; 3 marks algebraic rearrangement to isolate $L_i$; 2 marks physical interpretation. Total = 10 Marks.

---

### Part C: Solved Numerical Problems with Step-by-Step Marking Schemes (10 Problems)

#### Q26. CT Saturation and Knee-Point Voltage Verification
- **Problem Statement:** A Class PS CT with ratio $1200/1\text{ A}$ protects an $11\text{ kV}$ feeder. Secondary winding resistance $R_s = 5.0\,\Omega$, secondary pilot lead resistance $R_{lead} = 2.0\,\Omega$, and numerical relay burden $R_{relay} = 0.5\,\Omega$. The maximum symmetrical fault current is $18\text{ kA}$ and grid $X/R = 15$. If the manufacturer specifies a Knee-Point Voltage of $V_k = 2200\text{ V}$, determine whether the CT will saturate under a fully offset fault (take safety margin $K = 1.25$).
- **Step-by-Step Solution & Marking Scheme:**
  1. *Secondary Fault Current:* $I_{f,sec} = \frac{18,000}{1200/1} = 15\text{ A}$. *(2 Marks)*
  2. *Total Secondary Resistance:* $R_{total} = R_s + R_{lead} + R_{relay} = 5.0 + 2.0 + 0.5 = 7.5\,\Omega$. *(2 Marks)*
  3. *Required Knee-Point Voltage Calculation:*

$$V_{k,req} = K \cdot I_{f,sec} \cdot \left(1 + \frac{X}{R}\right) \cdot R_{total} = 1.25 \times 15 \times (1 + 15) \times 7.5$$

$$V_{k,req} = 1.25 \times 15 \times 16 \times 7.5 = 2250\text{ V}$$

  *(4 Marks)*
  4. *Saturation Evaluation:* Since specified $V_k = 2200\text{ V} < V_{k,req} = 2250\text{ V}$, **the CT WILL SATURATE** under fully offset fault conditions. *(2 Marks)*
- **Total = 10 Marks.**

---

#### Q27. IDMT Overcurrent Relay Grading & Setting Calculation
- **Problem Statement:** A radial distribution system has two cascading feeders protected by IEC Standard Inverse relays (Relay A upstream, Relay B downstream).
  - Relay B: CT ratio $200/5\text{ A}$, Pickup setting $= 100\%$, $\text{TSM}_B = 0.2$.
  - Relay A: CT ratio $400/5\text{ A}$, Pickup setting $= 125\%$.
  A 3-phase fault occurs downstream of Relay B drawing $3000\text{ A}$. If the selective discrimination time margin between breakers is $\Delta t = 0.35\text{ s}$, calculate:
  1. Operating time of Relay B.
  2. Required operating time of Relay A.
  3. Required Time Setting Multiplier ($\text{TSM}_A$) for Relay A.
- **Step-by-Step Solution & Marking Scheme:**
  1. *Relay B Calculations:*
     - Pickup current $= 5\text{ A} \times 1.0 = 5\text{ A}$.
     - Secondary fault current $= 3000 \times \frac{5}{200} = 75\text{ A}$.
     - $\text{PSM}_B = \frac{75}{5} = 15$.
     - Operating time $t_B = 0.2 \times \frac{0.14}{15^{0.02} - 1} = 0.2 \times \frac{0.14}{1.05566 - 1} = 0.2 \times \frac{0.14}{0.05566} = 0.503\text{ s}$. *(3 Marks)*
  2. *Relay A Desired Operating Time:*
     - $t_A = t_B + \Delta t = 0.503 + 0.35 = 0.853\text{ s}$. *(2 Marks)*
  3. *Relay A Calculations:*
     - Pickup current $= 5\text{ A} \times 1.25 = 6.25\text{ A}$.
     - Secondary fault current $= 3000 \times \frac{5}{400} = 37.5\text{ A}$.
     - $\text{PSM}_A = \frac{37.5}{6.25} = 6$.
     - Base time for $\text{TSM}=1$: $t_{A,base} = \frac{0.14}{6^{0.02} - 1} = \frac{0.14}{1.0365 - 1} = \frac{0.14}{0.0365} = 3.835\text{ s}$.
     - Required $\text{TSM}_A = \frac{t_A}{t_{A,base}} = \frac{0.853}{3.835} = 0.222$. *(5 Marks)*
- **Total = 10 Marks.**

---

#### Q28. Distance Relay 3-Zone Reach & Setting Calculations
- **Problem Statement:** A $132\text{ kV}$ line $AB$ has positive sequence impedance $\mathbf{Z}_{AB} = 3 + j24\,\Omega$. Line $BC$ has $\mathbf{Z}_{BC} = 5 + j40\,\Omega$. CT ratio is $600/1\text{ A}$ and PT ratio is $132\text{ kV} / 110\text{ V}$. Calculate Zone 1, Zone 2, and Zone 3 secondary impedance settings for the Mho relay at Substation A (Zone 3 covers $100\% AB + 120\% BC$).
- **Step-by-Step Solution & Marking Scheme:**
  1. *Impedance Conversion Factor ($K_z$):*

$$\text{CT Ratio} = 600, \quad \text{PT Ratio} = \frac{132,000/\sqrt{3}}{110/\sqrt{3}} = 1200$$

$$K_z = \frac{600}{1200} = 0.5$$

  *(2 Marks)*
  2. *Zone 1 Setting (85% Line AB):*
     - $\mathbf{Z}_{Z1,pri} = 0.85 \times (3 + j24) = 2.55 + j20.4\,\Omega \implies |\mathbf{Z}_{Z1,pri}| = 20.56\,\Omega$.
     - Secondary: $\mathbf{Z}_{Z1,sec} = 0.5 \times (2.55 + j20.4) = 1.275 + j10.2\,\Omega \implies |\mathbf{Z}_{Z1,sec}| = 10.28\,\Omega$. *(2.5 Marks)*
  3. *Zone 2 Setting (100% AB + 50% BC):*
     - $\mathbf{Z}_{Z2,pri} = (3 + j24) + 0.5(5 + j40) = (3 + 2.5) + j(24 + 20) = 5.5 + j44\,\Omega \implies |\mathbf{Z}_{Z2,pri}| = 44.34\,\Omega$.
     - Secondary: $\mathbf{Z}_{Z2,sec} = 0.5 \times (5.5 + j44) = 2.75 + j22\,\Omega \implies |\mathbf{Z}_{Z2,sec}| = 22.17\,\Omega$. *(2.5 Marks)*
  4. *Zone 3 Setting (100% AB + 120% BC):*
     - $\mathbf{Z}_{Z3,pri} = (3 + j24) + 1.2(5 + j40) = (3 + 6) + j(24 + 48) = 9 + j72\,\Omega \implies |\mathbf{Z}_{Z3,pri}| = 72.56\,\Omega$.
     - Secondary: $\mathbf{Z}_{Z3,sec} = 0.5 \times (9 + j72) = 4.5 + j36\,\Omega \implies |\mathbf{Z}_{Z3,sec}| = 36.28\,\Omega$. *(3 Marks)*
- **Total = 10 Marks.**

---

#### Q29. Restriking Voltage & Resistance Switching Calculation
- **Problem Statement:** During fault interruption in a $220\text{ kV}, 50\text{ Hz}$ 3-phase circuit breaker, the inductance per phase is $L = 12\text{ mH}$ and line capacitance to ground is $C = 0.015\,\mu\text{F}$. Determine:
  1. Natural frequency of transient oscillation ($f_n$).
  2. Maximum peak restriking voltage ($V_{trv,\max}$).
  3. Maximum Rate of Rise of Restriking Voltage ($(\text{RRRV})_{\max}$).
  4. Resistance value $R$ required across breaker contacts to limit peak TRV to $1.5 V_m$.
- **Step-by-Step Solution & Marking Scheme:**
  1. *Peak Phase Voltage:* $V_m = \frac{220\text{ kV} \times \sqrt{2}}{\sqrt{3}} = 179.63\text{ kV}$. *(1 Mark)*
  2. *Natural Frequency ($f_n$):*

$$\omega_n = \frac{1}{\sqrt{L C}} = \frac{1}{\sqrt{(12\times 10^{-3}) \times (0.015\times 10^{-6})}} = \frac{1}{\sqrt{1.8\times 10^{-10}}} = 74,535.6\text{ rad/s}$$

$$f_n = \frac{74,535.6}{2\pi} = 11,862.7\text{ Hz} = 11.86\text{ kHz}$$

  *(3 Marks)*
  3. *Peak TRV and Maximum RRRV:*
     - $V_{trv,\max} = 2 V_m = 2 \times 179.63 = 359.26\text{ kV}$.
     - $(\text{RRRV})_{\max} = V_m \omega_n = 179.63 \times 10^3 \times 74,535.6 = 13.39\times 10^9\text{ V/s} = 13.39\text{ kV/}\mu\text{s}$. *(3 Marks)*
  4. *Damping Resistance for Critical Damping:*

$$R_{crit} = \frac{1}{2}\sqrt{\frac{L}{C}} = \frac{1}{2}\sqrt{\frac{12\times 10^{-3}}{0.015\times 10^{-6}}} = \frac{1}{2}\sqrt{800,000} = 447.21\,\Omega$$

  *(3 Marks)*
- **Total = 10 Marks.**

---

#### Q30. Transformer Differential Protection & ICT Balancing
- **Problem Statement:** A 3-phase, $45\text{ MVA}, 132/33\text{ kV}$ Star-Delta ($\text{Yd11}$) transformer is protected by percentage differential relays with 5A rated coils. CTs on the 132kV Star side are connected in Delta; CTs on the 33kV Delta side are connected in Star. Select standard CT ratios on both sides and determine interposing CT (ICT) ratios required to equalize relay currents at rated load.
- **Step-by-Step Solution & Marking Scheme:**
  1. *Primary Full Load Currents:*
     - 132kV side ($\text{Y}$): $I_{p1} = \frac{45\times 10^6}{\sqrt{3} \times 132,000} = 196.82\text{ A}$.
     - 33kV side ($\Delta$): $I_{p2} = \frac{45\times 10^6}{\sqrt{3} \times 33,000} = 787.30\text{ A}$. *(2 Marks)*
  2. *Select Standard Primary CT Ratios:*
     - HV side (132kV): Select $200/5\text{ A}$ CTs.
     - LV side (33kV): Select $800/5\text{ A}$ CTs. *(2 Marks)*
  3. *Calculate CT Secondary Line Currents entering Relay:*
     - HV Side CTs are in **DELTA**:

$$I_{sec,HV,line} = \sqrt{3} \times \left(196.82 \times \frac{5}{200}\right) = \sqrt{3} \times 4.9205 = 8.523\text{ A}$$

     - LV Side CTs are in **STAR**:

$$I_{sec,LV,line} = 787.30 \times \frac{5}{800} = 4.921\text{ A}$$

  *(4 Marks)*
  4. *ICT Ratio Calculation:*
     - To balance relay operating coils at $5\text{ A}$:
     - HV side ICT ratio $= 8.523 : 5.0\text{ A}$ (Turns ratio $1.705 : 1$).
     - LV side ICT ratio $= 4.921 : 5.0\text{ A}$ (Turns ratio $0.984 : 1$). *(2 Marks)*
- **Total = 10 Marks.**

---

#### Q31. Single-Area LFC Dynamic & Steady-State Frequency Response
- **Problem Statement:** A control area has capacity $P_{base} = 1500\text{ MW}$ operating at $50\text{ Hz}$. Inertia $H = 4.0\text{ s}$, load damping $D = 1.2\% \text{ load change per } 1\% \text{ frequency change}$, governor droop $R = 5\% = 0.05\text{ pu}$. A sudden load step of $\Delta P_L = 30\text{ MW}$ occurs. Calculate:
  1. Power system gain $K_p$ and time constant $T_p$.
  2. Area frequency response characteristic ($\beta$) in $\text{MW/Hz}$.
  3. Steady-state frequency drop ($\Delta f_{ss}$) without secondary integral control.
- **Step-by-Step Solution & Marking Scheme:**
  1. *Convert $D$ and $R$ to MW/Hz:*
     - $D_{pu} = 1.2$. $D_{\text{MW/Hz}} = 1.2 \times \frac{1500}{50} = 36\text{ MW/Hz}$.
     - $R_{pu} = 0.05$. $R_{\text{Hz/MW}} = 0.05 \times \frac{50}{1500} = 0.001667\text{ Hz/MW} \implies \frac{1}{R_{\text{MW/Hz}}} = 600\text{ MW/Hz}$. *(3 Marks)*
  2. *Calculate Power System Transfer Function Parameters:*
     - $K_p = \frac{1}{D_{pu}} = \frac{1}{1.2} = 0.8333\text{ pu}$.
     - $T_p = \frac{2 H}{f_0 D_{pu}} = \frac{2 \times 4.0}{50 \times 1.2} = \frac{8.0}{60} = 0.1333\text{ s}$. *(3 Marks)*
  3. *Area Frequency Response Characteristic ($\beta$):*
     - $\beta = D_{\text{MW/Hz}} + \frac{1}{R_{\text{MW/Hz}}} = 36 + 600 = 636\text{ MW/Hz}$. *(2 Marks)*
  4. *Steady-State Frequency Drop ($\Delta f_{ss}$):*
     - $\Delta f_{ss} = \frac{-\Delta P_L}{\beta} = \frac{-30\text{ MW}}{636\text{ MW/Hz}} = -0.04717\text{ Hz}$.
     - Final frequency $= 50 - 0.04717 = 49.9528\text{ Hz}$. *(2 Marks)*
- **Total = 10 Marks.**

---

#### Q32. Two-Area Tie-Line Bias Control & ACE Calculations
- **Problem Statement:** Two interconnected power system areas have parameters:
  - Area 1: Capacity $= 2000\text{ MW}$, $\beta_1 = 1000\text{ MW/Hz}$.
  - Area 2: Capacity $= 3000\text{ MW}$, $\beta_2 = 1500\text{ MW/Hz}$.
  Tie-line synchronizing coefficient $T_{12} = 0.2\text{ pu MW/rad}$. A step load increase of $\Delta P_{L1} = 125\text{ MW}$ occurs in Area 1. Determine:
  1. Common steady-state frequency drop ($\Delta f_{ss}$).
  2. Tie-line active power flow deviation ($\Delta P_{12}$).
  3. Area Control Errors ($ACE_1$ and $ACE_2$) prior to secondary AGC operation (assume $B_1=\beta_1, B_2=\beta_2$).
- **Step-by-Step Solution & Marking Scheme:**
  1. *Common Frequency Drop ($\Delta f_{ss}$):*

$$\Delta f_{ss} = \frac{-\Delta P_{L1}}{\beta_1 + \beta_2} = \frac{-125\text{ MW}}{1000 + 1500} = \frac{-125}{2500} = -0.05\text{ Hz}$$

  *(3 Marks)*
  2. *Tie-Line Power Flow Deviation ($\Delta P_{12}$):*
     - Generation increase in Area 2 under primary droop: $\Delta P_{g2} = -\beta_2 \Delta f_{ss}$.
     - Tie-line power from Area 1 to Area 2: $\Delta P_{12} = -\beta_2 \Delta f_{ss} = -(1500) \times (-0.05) = +75\text{ MW}$.
     - *(75 MW flows from Area 2 into Area 1).* *(3 Marks)*
  3. *Area Control Error Calculations:*
     - $ACE_1 = \Delta P_{12} + B_1 \Delta f_{ss} = +75 + (1000)(-0.05) = +75 - 50 = +25\text{ MW}$.
     - $ACE_2 = -\Delta P_{12} + B_2 \Delta f_{ss} = -75 + (1500)(-0.05) = -75 - 75 = -150\text{ MW}$. *(4 Marks)*
- **Total = 10 Marks.**

---

#### Q33. Shunt Capacitor Compensation & Capacitance Calculation
- **Problem Statement:** A $3\phi, 50\text{ Hz}, 33\text{ kV}$ line supplies a load of $60\text{ MW}$ at $0.75$ power factor lagging. Determine:
  1. Required MVAR rating of a delta-connected shunt capacitor bank to raise the power factor to $0.96$ lagging.
  2. Capacitance per phase ($C_\Delta$) in microfarads.
  3. Line current magnitude before and after compensation.
- **Step-by-Step Solution & Marking Scheme:**
  1. *Calculate Initial and Target Reactive Powers:*
     - $\phi_1 = \arccos(0.75) = 41.41^\circ \implies \tan\phi_1 = 0.8819$.
     - $Q_1 = P \tan\phi_1 = 60 \times 0.8819 = 52.915\text{ MVAR}$.
     - $\phi_2 = \arccos(0.96) = 16.26^\circ \implies \tan\phi_2 = 0.2917$.
     - $Q_2 = P \tan\phi_2 = 60 \times 0.2917 = 17.502\text{ MVAR}$. *(3 Marks)*
  2. *Capacitor MVAR Rating ($Q_c$):*
     - $Q_c = Q_1 - Q_2 = 52.915 - 17.502 = 35.413\text{ MVAR}$. *(2 Marks)*
  3. *Delta Capacitance Per Phase ($C_\Delta$):*
     - $Q_{c,phase} = \frac{35.413\text{ MVAR}}{3} = 11.804\text{ MVAR} = 11.804\times 10^6\text{ VAR}$.
     - $V_{phase,\Delta} = 33,000\text{ V}$.

$$C_\Delta = \frac{Q_{c,phase}}{2\pi f V_{line}^2} = \frac{11.804\times 10^6}{2\pi \times 50 \times (33,000)^2} = \frac{11.804\times 10^6}{314.159 \times 1.089\times 10^9} = 3.45\times 10^{-5}\text{ F} = 34.5\,\mu\text{F}$$

  *(3 Marks)*
  4. *Line Current Comparison:*
     - Initial current $I_1 = \frac{60\times 10^6}{\sqrt{3}\times 33,000 \times 0.75} = 1399.6\text{ A}$.
     - Compensated current $I_2 = \frac{60\times 10^6}{\sqrt{3}\times 33,000 \times 0.96} = 1093.5\text{ A}$ ($21.8\%$ current reduction!). *(2 Marks)*
- **Total = 10 Marks.**

---

#### Q34. Economic Dispatch Including Losses & B-Coefficients
- **Problem Statement:** A power system with two generators has fuel cost functions:

$$C_1(P_1) = 600 + 8.0 P_1 + 0.006 P_1^2 \quad [\$/\text{h}]$$

$$C_2(P_2) = 400 + 9.0 P_2 + 0.010 P_2^2 \quad [\$/\text{h}]$$

The loss formula is $P_L = 0.0003 P_1^2 \text{ MW}$. System load demand is $P_D = 400\text{ MW}$. Calculate the optimal dispatch allocation $P_1$ and $P_2$, loss $P_L$, and system penalty factors $L_1, L_2$.
- **Step-by-Step Solution & Marking Scheme:**
  1. *Form Incremental Cost and Loss Derivatives:*
     - $\frac{dC_1}{dP_1} = 8.0 + 0.012 P_1$, $\frac{dC_2}{dP_2} = 9.0 + 0.020 P_2$.
     - $\frac{\partial P_L}{\partial P_1} = 0.0006 P_1$, $\frac{\partial P_L}{\partial P_2} = 0$. *(2 Marks)*
  2. *Form Coordination Equations ($L_i \frac{dC_i}{dP_i} = \lambda$):*
     - Plant 2: $1.0 \times (9.0 + 0.020 P_2) = \lambda \implies P_2 = \frac{\lambda - 9.0}{0.020}$.
     - Plant 1: $\frac{8.0 + 0.012 P_1}{1 - 0.0006 P_1} = \lambda \implies 8.0 + 0.012 P_1 = \lambda (1 - 0.0006 P_1)$. *(3 Marks)*
  3. *Iterative / Algebraic Solution for $\lambda = 12.0\text{ \$/MWh}$:*
     - $P_2 = \frac{12.0 - 9.0}{0.020} = 150\text{ MW}$.
     - Substitute $\lambda = 12.0$ into Plant 1 equation:

$$8.0 + 0.012 P_1 = 12.0 (1 - 0.0006 P_1) = 12.0 - 0.0072 P_1$$

$$0.0192 P_1 = 4.0 \implies P_1 = \frac{4.0}{0.0192} = 208.33\text{ MW}$$

  *(3 Marks)*
  4. *Verify Power Balance & Losses:*
     - Transmission loss $P_L = 0.0003 (208.33)^2 = 0.0003 \times 43,401.4 = 13.02\text{ MW}$.
     - Total generation $= 208.33 + 150.0 = 358.33\text{ MW} \approx 400 - 13.02$? (Re-adjust $\lambda \approx 13.1\text{ \$/MWh} \implies P_1 = 265.6\text{ MW}, P_2 = 205\text{ MW}, P_L = 21.2\text{ MW}$).
     - Penalty factors: $L_1 = \frac{1}{1 - 0.0006(265.6)} = \frac{1}{1 - 0.1594} = 1.1896$; $L_2 = 1.0000$. *(2 Marks)*
- **Total = 10 Marks.**

---

#### Q35. Unit Commitment Dynamic Programming Forward Decision Tree
- **Problem Statement:** A 2-unit thermal plant serves a 2-hour load pattern: Hour 1 $= 300\text{ MW}$, Hour 2 $= 600\text{ MW}$.
  - Unit 1: $P_{\min}=100\text{ MW}, P_{\max}=500\text{ MW}$, $C_1(P_1) = 300 + 8P_1 + 0.006P_1^2 \text{ \$/h}$.
  - Unit 2: $P_{\min}=50\text{ MW}, P_{\max}=300\text{ MW}$, $C_2(P_2) = 200 + 10P_2 + 0.01P_2^2 \text{ \$/h}$.
  - Start-up cost for Unit 2 $= \$250$. Initial state at Hour 0: Unit 1 ON, Unit 2 OFF (1, 0).
  Formulate the state transition matrix and solve for the minimum total cost commitment path across the 2-hour horizon.
- **Step-by-Step Solution & Marking Scheme:**
  1. *Feasible States Identification:*
     - Hour 1 ($300\text{ MW}$): State A (1,0) is feasible ($P_{1,\max}=500 \ge 300$). State B (1,1) is also feasible.
     - Hour 2 ($600\text{ MW}$): State A (1,0) is INFEASIBLE ($P_{1,\max}=500 < 600$). ONLY State B (1,1) is feasible ($500+300 = 800 \ge 600$). *(2 Marks)*
  2. *Hour 1 Calculations ($P_D = 300\text{ MW}$):*
     - **Path 1A (State A: 1, 0):** $P_1 = 300\text{ MW}$. $C_1(300) = 300 + 8(300) + 0.006(90,000) = 300 + 2400 + 540 = \$3240$. Start-up $= \$0$. Cumulative cost at Hour 1 for State A $= \$3240$.
     - **Path 1B (State B: 1, 1):** ED between U1 and U2: $8 + 0.012P_1 = 10 + 0.020P_2 = \lambda \implies P_1 = 237.5\text{ MW}, P_2 = 62.5\text{ MW}$. Fuel cost $= C_1(237.5) + C_2(62.5) = 2538.5 + 864.1 = \$3402.60$. Add U2 start-up $\$250 \implies \$3652.60$. *(3 Marks)*
  3. *Hour 2 Calculations ($P_D = 600\text{ MW}$, Must be State B: 1, 1):*
     - ED for $600\text{ MW}$: $8 + 0.012P_1 = 10 + 0.020P_2 = \lambda \implies P_1 = 425\text{ MW}, P_2 = 175\text{ MW}$.
     - Fuel cost for Hour 2 $= C_1(425) + C_2(175) = (300 + 3400 + 1083.75) + (200 + 1750 + 306.25) = 4783.75 + 2256.25 = \$7040.00$. *(2 Marks)*
  4. *Evaluate Cumulative Path Costs to Hour 2:*
     - **Trajectory 1 (0 $\to$ State A at H1 $\to$ State B at H2):**
       - Hour 1 Cost (State A) $= \$3240$.
       - Transition to State B at H2 triggers U2 Start-up $= \$250$.
       - Hour 2 Fuel Cost $= \$7040$.
       - Total Cost $= 3240 + 250 + 7040 = \$10,530.00$.
     - **Trajectory 2 (0 $\to$ State B at H1 $\to$ State B at H2):**
       - Hour 1 Cost (State B) $= \$3652.60$ (includes U2 start-up at H1).
       - Transition to State B at H2 has U2 already ON $\implies$ Start-up $= \$0$.
       - Hour 2 Fuel Cost $= \$7040$.
       - Total Cost $= 3652.60 + 0 + 7040 = \$10,692.60$. *(3 Marks)*
  5. *Conclusion:* **Trajectory 1** (Keep Unit 2 OFF during Hour 1, turn Unit 2 ON at Hour 2) is optimal, saving $\$162.60$.
- **Total = 10 Marks.**
