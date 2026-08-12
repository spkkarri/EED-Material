# EE1021: Analog Electronics — Comprehensive Teacher's Guide & Instructional Manual

---

## Guide Overview
**Course Code:** EE1021  
**Course Title:** Analog Electronics  
**Credit Structure:** 3-1-0 (3 Lecture hours, 1 Tutorial hour per week)  
**Target Level:** Undergraduate Engineering (Electrical & Electronics Engineering)  
**Primary Objective:** Equip instructors with a 30-lecture pedagogical blueprint, textbook cross-referencing matrix, diagnostic misconception guide, and complete problem bank with fully worked solutions.

---

# Part 1: 30-Lecture Modular Lesson Plan

## Module 1: Transistor Biasing & DC Thermal Stability (Lectures 1–5)

### Lecture 1: Q-Point Concept & DC Load Line Construction
* **Learning Objectives:** Analyze DC operating point (Q-point) of BJTs; construct DC load lines across cutoff, active, and saturation regions.
* **Key Formulas:** 
  $$V_{CC} = I_C R_C + V_{CE} + I_E R_E, \quad I_C = -\frac{1}{R_C + R_E} V_{CE} + \frac{V_{CC}}{R_C + R_E}$$
* **Board Setup / Diagrams:** Plot $I_C$ vs $V_{CE}$ family of characteristic curves. Overlay DC load line highlighting saturation ($V_{CE(\text{sat})} = 0.2\text{ V}$), cutoff ($I_C = 0$), and active Q-point.
* **Active Learning Prompt:** *"What happens to the Q-point on the load line if $R_C$ is doubled while $V_{CC}$ remains constant?"* (Slope decreases, $V_{CE}$ intercept stays $V_{CC}$).
* **Homework Assignment:** Boylestad Ch. 4, Problems 3 & 7.

---

### Lecture 2: Derivation of BJT Stability Factor $S = \frac{\partial I_C}{\partial I_{CO}}$
* **Learning Objectives:** Formulate general stability equation for $I_C$ variations due to temperature-induced $I_{CO}$ shifts.
* **Key Formulas:** 
  $$I_C = \beta I_B + (\beta + 1) I_{CO} \implies S = \frac{1 + \beta}{1 - \beta \left(\frac{d I_B}{d I_C}\right)}$$
* **Board Setup / Diagrams:** Step-by-step differentiation on board showing how base current variation $\frac{d I_B}{d I_C}$ opposes collector drift.
* **Active Learning Prompt:** *"Why is $S = 1 + \beta$ the worst possible stability factor?"*
* **Homework Assignment:** Derive $S$ for fixed bias and collector-feedback bias.

---

### Lecture 3: Self-Bias (Voltage Divider) Circuit & Stability Analysis
* **Learning Objectives:** Design self-bias circuits for specified Q-point and stability factor $S$.
* **Key Formulas:** 
  $$V_{th} = V_{CC} \frac{R_2}{R_1 + R_2}, \quad R_{th} = R_1 \parallel R_2, \quad S = (1+\beta) \frac{R_{th} + R_E}{R_{th} + (1+\beta)R_E}$$
* **Board Setup / Diagrams:** Thévenin transformation of voltage divider base circuit.
* **Active Learning Prompt:** *"If $R_E$ is increased to improve stability, what is the trade-off in AC voltage gain?"* (AC gain drops unless bypassed by $C_E$).
* **Homework Assignment:** Design voltage divider bias for $V_{CC} = 12\text{ V}$, $I_C = 1.5\text{ mA}$, $V_{CE} = 6\text{ V}$, $S \le 10$, $\beta = 100$.

---

### Lecture 4: Thermal Runaway & Thermal Stability Criteria
* **Learning Objectives:** Prove condition to prevent thermal runaway ($V_{CEQ} < V_{CC}/2$) and size heat sink thermal resistance $\theta$.
* **Key Formulas:** 
  $$\frac{\partial P_D}{\partial T_J} < \frac{1}{\theta}, \quad P_D = V_{CE} I_C, \quad T_J - T_A = (\theta_{JC} + \theta_{CS} + \theta_{SA}) P_D$$
* **Board Setup / Diagrams:** Thermal equivalent circuit (heat flow as current, temperature difference as voltage, thermal resistance $\theta$).
* **Active Learning Prompt:** *"Why does operating a power transistor at $V_{CEQ} = 0.7 V_{CC}$ lead to catastrophic thermal destruction?"*
* **Homework Assignment:** Calculate maximum ambient temperature $T_A$ for TO-220 package with $\theta_{JC} = 1.5^\circ\text{C/W}$ dissipating $20\text{ W}$.

---

### Lecture 5: JFET & MOSFET Biasing Circuits
* **Learning Objectives:** Analyze DC biasing of JFETs and E-MOSFETs using Shockley's equation and threshold conduction equations.
* **Key Formulas:** 
  $$JFET: I_D = I_{DSS}\left(1 - \frac{V_{GS}}{V_P}\right)^2; \quad MOSFET: I_D = k (V_{GS} - V_{Th})^2$$
* **Board Setup / Diagrams:** Transfer characteristic curve $I_D$ vs $V_{GS}$ intersected by self-bias line $V_{GS} = -I_D R_S$.
* **Active Learning Prompt:** *"Why does JFET self-bias auto-correct for device parameter variations?"*
* **Homework Assignment:** Solve E-MOSFET drain-feedback bias for $V_{DD} = 15\text{ V}$, $k = 0.5\text{ mA/V}^2$, $V_{Th} = 2\text{ V}$.

---

## Module 2: Small-Signal AC Models & Transistor Amplifiers (Lectures 6–11)

### Lecture 6: Low-Frequency BJT Models ($h$-parameters & $r_e$ Model)
* **Learning Objectives:** Model low-frequency AC behavior using $h$-parameters and internal emitter diode resistance $r_e$.
* **Key Formulas:** 
  $$v_{be} = h_{ie} i_b + h_{re} v_{ce}, \quad i_c = h_{fe} i_b + h_{oe} v_{ce}, \quad r_e = \frac{26\text{ mV}}{I_{EQ}}$$
* **Board Setup / Diagrams:** Standard two-port network hybrid model alongside physical BJT AC equivalent.
* **Active Learning Prompt:** *"How is $h_{ie}$ physically related to $r_e$?"* ($h_{ie} = (1+\beta)r_e \approx \beta r_e$).
* **Homework Assignment:** Convert given $h$-parameters ($h_{ie}=1.1\text{ k}\Omega, h_{fe}=50, h_{oe}=25\ \mu\text{S}$) to equivalent $r_e$ parameters.

---

### Lecture 7: Common Emitter (CE) Amplifier Derivations
* **Learning Objectives:** Derive exact expressions for $Z_{in}, Z_{out}, A_v, A_i$ for bypassed and unbypassed CE amplifiers.
* **Key Formulas:** 
  $$A_v = -\frac{R_C \parallel R_L}{r_e + R_E}, \quad Z_{in} = R_1 \parallel R_2 \parallel \beta(r_e + R_E)$$
* **Board Setup / Diagrams:** AC small-signal schematic replacing DC sources and coupling capacitors with AC grounds and short circuits.
* **Active Learning Prompt:** *"Why does adding an unbypassed $R_E$ stabilize AC voltage gain against temperature changes?"*
* **Homework Assignment:** Derive $A_v$ including source resistance $R_s$.

---

### Lecture 8: Common Collector (Emitter Follower) & Common Base Amplifiers
* **Learning Objectives:** Evaluate CC (high $Z_{in}$, low $Z_{out}, A_v \approx 1$) and CB (low $Z_{in}$, high $A_v$, non-inverting) topologies.
* **Key Formulas:** 
  $$CC: Z_{in} \approx \beta(R_E \parallel R_L), \quad Z_{out} \approx r_e + \frac{R_s'}{\beta}; \quad CB: A_v = +\frac{R_C \parallel R_L}{r_e}$$
* **Board Setup / Diagrams:** Side-by-side AC equivalent circuits for CE, CC, CB configurations.
* **Active Learning Prompt:** *"Which amplifier topology is best suited for impedance matching between a high-impedance sensor and a low-impedance line?"* (Common Collector).
* **Homework Assignment:** Calculate $Z_{in}$ and $Z_{out}$ for Emitter Follower with $R_s = 5\text{ k}\Omega, R_E = 1\text{ k}\Omega, \beta = 150, I_C = 1\text{ mA}$.

---

### Lecture 9: FET Small-Signal Amplifiers (CS, CD, CG)
* **Learning Objectives:** Derive AC parameters for Common Source, Common Drain (Source Follower), and Common Gate FET amplifiers.
* **Key Formulas:** 
  $$g_m = \frac{2 I_{DSS}}{|V_P|} \left(1 - \frac{V_{GSQ}}{V_P}\right), \quad A_v (CS) = -\frac{g_m R_D}{1 + g_m R_S}$$
* **Board Setup / Diagrams:** FET small-signal model showing voltage-controlled current source $g_m v_{gs}$ and infinite gate input impedance.
* **Active Learning Prompt:** *"Why is the gate current assumed to be zero in FET small-signal analysis?"*
* **Homework Assignment:** Calculate $A_v$ for CS MOSFET amplifier with $g_m = 3\text{ mS}, R_D = 4.7\text{ k}\Omega, R_S = 500\ \Omega$.

---

### Lecture 10: High-Frequency Response & Hybrid-$\pi$ Model
* **Learning Objectives:** Analyze high-frequency transistor behavior using Hybrid-$\pi$ model capacitances $C_\pi$ and $C_\mu$.
* **Key Formulas:** 
  $$g_m = \frac{I_{CQ}}{V_T}, \quad r_\pi = \frac{\beta}{g_m}, \quad f_\beta = \frac{1}{2\pi r_\pi (C_\pi + C_\mu)}, \quad f_T = \frac{g_m}{2\pi (C_\pi + C_\mu)}$$
* **Board Setup / Diagrams:** Complete High-Frequency Hybrid-$\pi$ model showing base spreading resistance $r_{bb'}$ and junction capacitances.
* **Active Learning Prompt:** *"What is the physical origin of $C_\pi$ and $C_\mu$?"* ($C_\pi$ = base-emitter diffusion capacitance, $C_\mu$ = base-collector depletion capacitance).
* **Homework Assignment:** Given $I_{CQ} = 2\text{ mA}, C_\pi = 100\text{ pF}, C_\mu = 3\text{ pF}, \beta = 100$, compute $f_\beta$ and $f_T$.

---

### Lecture 11: Miller's Theorem & High-Frequency Bandwidth Limits
* **Learning Objectives:** Apply Miller's theorem to transform bridging capacitance $C_\mu$ into input/output shunt equivalents.
* **Key Formulas:** 
  $$C_{Mi} = C_\mu (1 - A_v) = C_\mu (1 + |A_v|), \quad f_{H,in} = \frac{1}{2\pi (R_s \parallel Z_{in}) (C_\pi + C_{Mi})}$$
* **Board Setup / Diagrams:** Circuit schematic showing Miller transformation of feedback capacitance $C_F$.
* **Active Learning Prompt:** *"Why does a high voltage gain $A_v$ severely reduce the upper 3dB cutoff frequency of a CE stage?"* (Miller multiplication of $C_\mu$).
* **Homework Assignment:** Calculate effective input Miller capacitance for CE stage with $A_v = -150$ and $C_{\mu} = 4\text{ pF}$.

---

## Module 3: Large-Signal Power Amplifiers (Lectures 12–16)

### Lecture 12: Class A Power Amplifiers (Series-Fed vs Transformer-Coupled)
* **Learning Objectives:** Derive maximum theoretical efficiency for direct-coupled (25%) and transformer-coupled (50%) Class A amplifiers.
* **Key Formulas:** 
  $$\eta_{\text{direct}} = \frac{P_{ac}}{P_{DC}} = \frac{0.5 V_m I_m}{V_{CC} I_{CQ}} \le 25\%; \quad \eta_{\text{transformer}} = \frac{0.5 V_{CC} I_{CQ}}{V_{CC} I_{CQ}} \le 50\%$$
* **Board Setup / Diagrams:** Load lines for direct vs transformer coupled Class A stages. Note voltage doubling $V_{CE,max} = 2 V_{CC}$ in transformer coupling.
* **Active Learning Prompt:** *"Why is transformer-coupled Class A efficiency twice that of series-fed Class A?"* (Elimination of DC power dissipation in collector resistor).
* **Homework Assignment:** Calculate maximum AC power and efficiency for transformer-coupled Class A with $V_{CC} = 15\text{ V}, I_{CQ} = 200\text{ mA}, R_L = 8\ \Omega, N_1/N_2 = 3$.

---

### Lecture 13: Class B Push-Pull Amplifiers & Efficiency Derivation
* **Learning Objectives:** Derive maximum conversion efficiency ($\eta_{max} = \frac{\pi}{4} \approx 78.5\%$) and transistor power dissipation for Class B.
* **Key Formulas:** 
  $$P_{ac} = \frac{V_m^2}{2 R_L}, \quad P_{DC} = \frac{2 V_{CC} V_m}{\pi R_L}, \quad \eta = \frac{\pi}{4} \frac{V_m}{V_{CC}}, \quad P_{D\text{max, trans}} = \frac{V_{CC}^2}{\pi^2 R_L}$$
* **Board Setup / Diagrams:** Complementary symmetry NPN-PNP push-pull schematic and half-wave collector current waveforms.
* **Active Learning Prompt:** *"At what output voltage swing $V_m$ does maximum internal heat dissipation occur in Class B transistors?"* ($V_m = \frac{2}{\pi} V_{CC} \approx 0.636 V_{CC}$).
* **Homework Assignment:** Derive $P_{D\text{max}}$ by setting $\frac{d P_D}{d V_m} = 0$.

---

### Lecture 14: Crossover Distortion & Class AB Biasing
* **Learning Objectives:** Explain physical origin of crossover distortion and design diode/multiplier Class AB biasing circuits.
* **Key Formulas:** 
  $$V_{bias} = 2 V_{BE} \approx 1.4\text{ V}, \quad I_{bias} \approx \frac{V_{CC} - 1.4\text{ V}}{R_{bias}}$$
* **Board Setup / Diagrams:** Transfer characteristic curve $v_o$ vs $v_in$ showing zero-crossing dead band ($-0.7\text{ V}$ to $+0.7\text{ V}$).
* **Active Learning Prompt:** *"How does thermal runaway occur in Class AB power amplifiers if biasing diodes are not thermally coupled to the heat sink?"*
* **Homework Assignment:** Design $V_{BE}$ multiplier circuit to produce adjustable bias voltage $V_{bias} = 1.35\text{ V}$ using $R_1 = 1\text{ k}\Omega$.

---

### Lecture 15: Class C & Class D Power Amplifiers
* **Learning Objectives:** Analyze operation of Class C tuned power amplifiers and switching Class D PWM power amplifiers.
* **Key Formulas:** 
  $$f_o = \frac{1}{2\pi \sqrt{L C}}, \quad \eta_{\text{Class C}} > 85\%, \quad P_{D\text{Class D}} \approx 0 \implies \eta_{\text{Class D}} > 90\%$$
* **Board Setup / Diagrams:** Class C tuned tank current pulses; Class D block diagram (Comparator, PWM generator, MOSFET bridge, LC reconstruction filter).
* **Active Learning Prompt:** *"Why can Class C amplifiers only be used for narrow-band RF signals and not audio amplification?"*
* **Homework Assignment:** Draw output voltage waveform of Class D switching stage before and after low-pass $LC$ filter.

---

### Lecture 16: Harmonic Distortion Analysis
* **Learning Objectives:** Quantify non-linear harmonic distortion components ($D_2, D_3$) and derive Total Harmonic Distortion (THD).
* **Key Formulas:** 
  $$D_n = \frac{|A_n|}{|A_1|}, \quad \text{THD} = \sqrt{\sum D_n^2}, \quad P_{total} = P_1 (1 + \text{THD}^2)$$
* **Board Setup / Diagrams:** Spectral domain plot showing fundamental frequency $f_1$ and harmonic spurs $2f_1, 3f_1$.
* **Active Learning Prompt:** *"If THD increases from $1\%$ to $10\%$, by what factor does harmonic power increase?"* (Power factor increases from $1.0001$ to $1.01$, i.e., $1\%$ extra total power).
* **Homework Assignment:** Calculate THD and total output power into $8\ \Omega$ if fundamental amplitude $A_1 = 10\text{ V}, A_2 = 0.8\text{ V}, A_3 = 0.4\text{ V}$.

---

## Module 4: Operational Amplifiers & Active Filters (Lectures 17–22)

### Lecture 17: Ideal vs Practical Op-Amp Characteristics
* **Learning Objectives:** Contrast ideal Op-Amp parameters with practical $\mu\text{A741}$ constraints (CMRR, Slew Rate, GBWP, Offset Voltages).
* **Key Formulas:** 
  $$\text{CMRR} = 20\log_{10}\left|\frac{A_d}{A_{cm}}\right|, \quad SR = \left.\frac{d v_o}{d t}\right|_{max} = 2\pi f V_m, \quad f_{max} = \frac{SR}{2\pi V_m}$$
* **Board Setup / Diagrams:** Op-Amp internal block diagram (Differential stage, Gain stage, Output push-pull buffer).
* **Active Learning Prompt:** *"If an op-amp has $SR = 0.5\text{ V/}\mu\text{s}$, what is the maximum distortion-free frequency for a peak output of $10\text{ V}$?"* ($f_{max} = \frac{0.5 \times 10^6}{2\pi \times 10} = 7.96\text{ kHz}$).
* **Homework Assignment:** Determine closed-loop bandwidth of non-inverting amplifier with gain $A_v = 50$ using $1\text{ MHz}$ GBWP Op-Amp.

---

### Lecture 18: Linear Op-Amp Circuits (Inverting, Non-Inverting, Subtractor)
* **Learning Objectives:** Apply Virtual Short concept to derive closed-loop gain for basic linear op-amp circuits.
* **Key Formulas:** 
  $$A_{v,inv} = -\frac{R_f}{R_1}, \quad A_{v,non-inv} = 1 + \frac{R_f}{R_1}, \quad v_{o,diff} = \frac{R_f}{R_1}(v_2 - v_1)$$
* **Board Setup / Diagrams:** Virtual ground node analysis showing current summation $\sum I_{in} = 0$.
* **Active Learning Prompt:** *"Why is the input impedance of an inverting amplifier limited to $R_1$, whereas non-inverting input impedance is nearly infinite?"*
* **Homework Assignment:** Design a summing amplifier to produce $v_o = -(2 v_1 + 0.5 v_2 + 5 v_3)$ with $R_f = 10\text{ k}\Omega$.

---

### Lecture 19: Ideal vs Practical Integrators and Differentiators
* **Learning Objectives:** Analyze frequency response of ideal and practical integrators/differentiators; evaluate stability limits.
* **Key Formulas:** 
  $$v_o(t)_{int} = -\frac{1}{RC}\int v_{in} dt, \quad f_a = \frac{1}{2\pi R_f C}, \quad v_o(t)_{diff} = -R_f C \frac{d v_{in}}{d t}, \quad f_b = \frac{1}{2\pi R_1 C_1}$$
* **Board Setup / Diagrams:** Bode magnitude plots showing high DC gain saturation in ideal integrators and high-frequency noise amplification in ideal differentiators.
* **Active Learning Prompt:** *"How does adding shunt resistor $R_f$ across feedback capacitor $C$ stabilize a practical integrator?"*
* **Homework Assignment:** Design a practical integrator with DC gain of $20\text{ dB}$ and integration corner frequency of $1\text{ kHz}$.

---

### Lecture 20: Butterworth Active Filters (1st & 2nd Order LPF/HPF)
* **Learning Objectives:** Derive transfer functions, Bode plots, and cutoff frequencies for 1st & 2nd order Sallen-Key Butterworth filters.
* **Key Formulas:** 
  $$H(s)_{1st} = \frac{A_F}{1 + s R C}, \quad f_c = \frac{1}{2\pi R C}, \quad H(s)_{2nd} = \frac{A_F \omega_0^2}{s^2 + \frac{\omega_0}{Q}s + \omega_0^2}, \quad A_F = 1.586$$
* **Board Setup / Diagrams:** Sallen-Key Low-Pass Filter topology and magnitude response showing $-40\text{ dB/dec}$ roll-off.
* **Active Learning Prompt:** *"Why must the passband gain $A_F$ be fixed at exactly $1.586$ for a 2nd order Butterworth response?"* (To achieve maximally flat response with $Q = 0.707$).
* **Homework Assignment:** Design 2nd order Sallen-Key LPF with cutoff frequency $f_c = 2\text{ kHz}$ using $C_1 = C_2 = 10\text{ nF}$.

---

### Lecture 21: Non-Linear Op-Amp Circuits: Schmitt Trigger Analysis
* **Learning Objectives:** Analyze inverting/non-inverting Schmitt triggers; derive threshold voltages (UTP, LTP) and hysteresis loops.
* **Key Formulas:** 
  $$\text{UTP} = +V_{sat}\frac{R_1}{R_1 + R_2}, \quad \text{LTP} = -V_{sat}\frac{R_1}{R_1 + R_2}, \quad V_H = \text{UTP} - \text{LTP} = 2 V_{sat}\frac{R_1}{R_1 + R_2}$$
* **Board Setup / Diagrams:** Positive feedback schematic and input-output hysteresis transfer curve.
* **Active Learning Prompt:** *"How does hysteresis prevent spurious output toggling when noise is present on the input signal?"*
* **Homework Assignment:** Design an inverting Schmitt Trigger with $V_{sat} = \pm 12\text{ V}$, UTP = $+2\text{ V}$, LTP = $-2\text{ V}$.

---

### Lecture 22: Instrumentation Amplifiers & Feedback Topologies
* **Learning Objectives:** Derive differential gain of 3 Op-Amp instrumentation amplifiers and evaluate feedback effects on impedance.
* **Key Formulas:** 
  $$v_{out} = \left(\frac{R_2}{R_1}\right)\left(1 + \frac{2 R_F}{R_G}\right)(v_1 - v_2), \quad Z_{in,f} = Z_{in}(1 + A\beta), \quad Z_{out,f} = \frac{Z_{out}}{1 + A\beta}$$
* **Board Setup / Diagrams:** Complete 3 Op-Amp instrumentation amplifier schematic showing buffer input stage.
* **Active Learning Prompt:** *"Why is gain adjustment in a 3 Op-Amp instrumentation amplifier performed by varying $R_G$ alone rather than $R_F$?"* (Preserves CMRR symmetry).
* **Homework Assignment:** Calculate CMRR improvement factor when negative voltage-series feedback with $A = 10^4$ and $\beta = 0.09$ is applied.

---

## Module 5: Oscillators (Lectures 23–26)

### Lecture 23: Barkhausen Criterion & LC Hartley Oscillator
* **Learning Objectives:** Formulate Barkhausen oscillation criteria ($|A\beta| \ge 1, \angle A\beta = 0^\circ$) and derive Hartley oscillation frequency.
* **Key Formulas:** 
  $$f_o = \frac{1}{2\pi \sqrt{L_{eq} C}} = \frac{1}{2\pi \sqrt{(L_1 + L_2 + 2M) C}}, \quad A_v \ge \frac{L_1 + M}{L_2 + M}$$
* **Board Setup / Diagrams:** General feedback oscillator block diagram alongside transistorized Hartley tank circuit.
* **Active Learning Prompt:** *"What physical mechanism initiates oscillations in an oscillator circuit when no input signal is applied?"* (Thermal noise amplified through positive feedback).
* **Homework Assignment:** Calculate $f_o$ for Hartley oscillator with $L_1 = 2\text{ mH}, L_2 = 20\text{ mH}, M = 1\text{ mH}, C = 100\text{ pF}$.

---

### Lecture 24: Colpitts Oscillator Analysis & Derivation
* **Learning Objectives:** Derive frequency of oscillation $f_o$ and gain maintenance condition for Colpitts LC oscillators.
* **Key Formulas:** 
  $$f_o = \frac{1}{2\pi \sqrt{L \frac{C_1 C_2}{C_1 + C_2}}}, \quad A_v \ge \frac{C_2}{C_1}$$
* **Board Setup / Diagrams:** Colpitts tank network showing capacitive voltage divider feedback.
* **Active Learning Prompt:** *"Why is Colpitts oscillator preferred over Hartley oscillator at high RF frequencies?"* (Parasitic stray capacitances integrate into $C_1, C_2$).
* **Homework Assignment:** Design Colpitts oscillator for $f_o = 2\text{ MHz}$ using $L = 50\ \mu\text{H}$ and $A_v = 8$.

---

### Lecture 25: RC Phase Shift & Wien Bridge Oscillators
* **Learning Objectives:** Derive $f_o$ and minimum gain conditions for RC Phase Shift ($A_v \ge 29$) and Wien Bridge ($A_v \ge 3$) oscillators.
* **Key Formulas:** 
  $$\text{RC Phase Shift: } f_o = \frac{1}{2\pi R C \sqrt{6}}, \quad A_v \ge 29; \quad \text{Wien Bridge: } f_o = \frac{1}{2\pi R C}, \quad A_v \ge 3$$
* **Board Setup / Diagrams:** 3-stage RC ladder network and Wien Bridge lead-lag network schematics.
* **Active Learning Prompt:** *"Why does each RC stage in a 3-stage RC Phase Shift oscillator provide $60^\circ$ phase shift at $\omega_0$ instead of $90^\circ$?"* (Loading effects of subsequent RC sections).
* **Homework Assignment:** Calculate $R$ and $C$ for Wien Bridge oscillator operating at $f_o = 1\text{ kHz}$ using $C = 10\text{ nF}$.

---

### Lecture 26: Crystal Oscillators (Piezoelectric Quartz Dynamics)
* **Learning Objectives:** Analyze electrical equivalent model of quartz crystals; evaluate series ($f_s$) and parallel antiresonance ($f_p$) frequencies.
* **Key Formulas:** 
  $$f_s = \frac{1}{2\pi \sqrt{L C_s}}, \quad f_p = \frac{1}{2\pi \sqrt{L \frac{C_s C_p}{C_s + C_p}}}, \quad Q = \frac{\omega_0 L}{R} \approx 10^4 - 10^5$$
* **Board Setup / Diagrams:** Piezoelectric crystal electrical equivalent circuit ($R-L-C_s$ series branch shunted by $C_p$) and reactance vs frequency curve.
* **Active Learning Prompt:** *"Why do crystal oscillators exhibit frequency stability superior to discrete LC tanks by several orders of magnitude?"* (Extremely high Quality Factor $Q$).
* **Homework Assignment:** Compute $f_s$ and $f_p$ for crystal with $L = 0.5\text{ H}, C_s = 0.01\text{ pF}, C_p = 5\text{ pF}, R = 100\ \Omega$.

---

## Module 6: Pulse Circuits & 555 Timer Multivibrators (Lectures 27–30)

### Lecture 27: Linear Wave Shaping (RC Integrators & Differentiators)
* **Learning Objectives:** Analyze transient response of RC networks to step, pulse, and square wave inputs; derive rise time and tilt.
* **Key Formulas:** 
  $$t_r \approx 2.2 R C, \quad \% \text{Tilt } P = \frac{T}{2 R C} \times 100\%$$
* **Board Setup / Diagrams:** RC high-pass output waveforms showing exponential sag/tilt for long time constants ($RC \gg T$).
* **Active Learning Prompt:** *"Under what condition does an RC high-pass circuit act as an acceptable differentiator?"* ($RC \ll T$).
* **Homework Assignment:** Calculate percentage tilt for $100\text{ Hz}$ square wave passed through RC high-pass filter with $R = 100\text{ k}\Omega, C = 0.1\ \mu\text{F}$.

---

### Lecture 28: Non-Linear Wave Shaping (Clippers & Clampers)
* **Learning Objectives:** Design series/shunt diode clippers and biased clamping circuits for wave shaping.
* **Key Formulas:** 
  $$V_{clip} = V_{bias} + V_\gamma, \quad v_{o,clamp}(t) = v_{in}(t) + V_{DC,shift}$$
* **Board Setup / Diagrams:** Ideal vs practical diode transfer characteristics for two-level biased clippers.
* **Active Learning Prompt:** *"What is the primary role of the capacitor in a diode clamping circuit?"* (Stores peak input voltage to provide DC baseline shift).
* **Homework Assignment:** Draw output waveform for $20\text{ V}_{pp}$ sine wave input to positive clamper biased at $+3\text{ V}$.

---

### Lecture 29: IC 555 Monostable Multivibrator Architecture & Timing Derivation
* **Learning Objectives:** Analyze internal 555 block diagram (comparators, flip-flop, discharge transistor) and derive pulse width $T = 1.1 RC$.
* **Key Formulas:** 
  $$v_C(t) = V_{CC}(1 - e^{-t/RC}), \quad V_{Th} = \frac{2}{3} V_{CC} \implies T = R C \ln(3) \approx 1.1 R C$$
* **Board Setup / Diagrams:** 555 internal functional block schematic linked with monostable timing waveforms ($v_{trig}, v_C, v_o$).
* **Active Learning Prompt:** *"Why is 555 monostable pulse width completely independent of supply voltage $V_{CC}$?"* (Comparator threshold $\frac{2}{3}V_{CC}$ scales proportionally with charging source $V_{CC}$).
* **Homework Assignment:** Design 555 monostable multivibrator to produce $5\text{ ms}$ pulse width using $C = 0.1\ \mu\text{F}$.

---

### Lecture 30: IC 555 Astable Multivibrator Analysis & Design
* **Learning Objectives:** Derive high time, low time, frequency, and duty cycle for 555 astable multivibrators.
* **Key Formulas:** 
  $$t_{high} = 0.693(R_A + R_B)C, \quad t_{low} = 0.693 R_B C, \quad T = 0.693(R_A + 2 R_B)C, \quad D = \frac{R_A + R_B}{R_A + 2 R_B}$$
* **Board Setup / Diagrams:** Astable circuit connection showing capacitor charging/discharging paths and output square wave.
* **Active Learning Prompt:** *"How can a 555 astable circuit be modified to achieve a duty cycle less than $50\%$?"* (Connect diode parallel across $R_B$ to bypass $R_B$ during charging phase).
* **Homework Assignment:** Design 555 astable oscillator for $f = 5\text{ kHz}$ and $D = 75\%$ using $C = 22\text{ nF}$.

---

# Part 2: Textbook Synthesis & Mapping Matrix

To ensure seamless alignment across standard university syllabi, key topics are mapped below across the four authoritative reference textbooks:
1. **[M&H]** Millman & Halkias — *Integrated Electronics* (McGraw-Hill)
2. **[B&N]** Boylestad & Nashelsky — *Electronic Devices and Circuit Theory* (Pearson)
3. **[BELL]** David A. Bell — *Solid State Devices and Circuits* (Oxford University Press)
4. **[MOTT]** Allen Mottershead — *Electronic Devices and Circuits: An Introduction* (PHI)

## Comprehensive Topic Cross-Reference Matrix

| EE1021 Course Topic | Millman & Halkias [M&H] | Boylestad & Nashelsky [B&N] | David A. Bell [BELL] | Allen Mottershead [MOTT] |
| :--- | :--- | :--- | :--- | :--- |
| **BJT Biasing & Stability Factors** | Ch. 9 (Sec 9.1–9.8) | Ch. 4 (Sec 4.1–4.12) | Ch. 5 (Sec 5.1–5.9) | Ch. 8 (Sec 8.1–8.10) |
| **JFET & MOSFET Biasing** | Ch. 10 (Sec 10.1–10.5) | Ch. 5 (Sec 5.1–5.10) | Ch. 8 (Sec 8.1–8.7) | Ch. 21 (Sec 21.1–21.6) |
| **Small-Signal BJT Models ($h$, $r_e$, Hybrid-$\pi$)**| Ch. 8 (Sec 8.1–8.11) | Ch. 7 (Sec 7.1–7.8) | Ch. 6 (Sec 6.1–6.8) | Ch. 11 & 12 |
| **High-Frequency Response & Miller Effect** | Ch. 11 (Sec 11.1–11.9) | Ch. 9 (Sec 9.1–9.11) | Ch. 14 (Sec 14.1–14.6) | Ch. 15 (Sec 15.1–15.8) |
| **Power Amplifiers (Class A, B, AB, C, D)** | Ch. 18 (Sec 18.1–18.10)| Ch. 12 (Sec 12.1–12.9)| Ch. 13 (Sec 13.1–13.8)| Ch. 18 & 19 |
| **Op-Amp Circuits & Active Filters** | Ch. 15 & 16 | Ch. 10 & 11 | Ch. 15 & 16 | Ch. 24 & 25 |
| **Feedback Topologies & Stability** | Ch. 13 (Sec 13.1–13.12)| Ch. 14 (Sec 14.1–14.8)| Ch. 12 (Sec 12.1–12.7)| Ch. 16 (Sec 16.1–16.9) |
| **Oscillators (LC, RC, Crystal)** | Ch. 14 (Sec 14.1–14.9) | Ch. 14 (Sec 14.9–14.13)| Ch. 16 (Sec 16.6–16.10)| Ch. 17 (Sec 17.1–17.11) |
| **Pulse Wave Shaping & 555 Timers** | Ch. 4 & Ch. 17 | Ch. 13 (Sec 13.1–13.8) | Ch. 18 (Sec 18.1–18.9) | Ch. 22 & 23 |

### Comparative Pedagogical Strengths:
* **Millman & Halkias:** Analytical depth, rigorous mathematical derivations, ideal for conceptual foundation and advanced derivations ($S$-factor, Hybrid-$\pi$, Barkhausen proofs).
* **Boylestad & Nashelsky:** Exceptional visual clarity, practical circuit configurations, step-by-step numerical examples, best for initial student reading and homework sets.
* **David A. Bell:** Direct engineering design orientation, practical component selection techniques, excellent for lab manual integration and design problems.
* **Allen Mottershead:** Detailed step-by-step circuit mechanics, clear explanations of physical device operation, ideal for clarifying student misconceptions.

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: Confusing AC Ground with Physical DC Ground
* **Student Error:** Students frequently assume AC ground means a node is physically connected to zero volts DC, or forget that DC voltage sources ($V_{CC}$) act as AC short circuits to ground.
* **Teaching Strategy:** Emphasize that ideal DC voltage sources maintain constant voltage regardless of current. Therefore, the AC voltage variation across a DC source is zero: $v_{ac} = \frac{d V_{CC}}{d t} = 0\text{ V}$. Draw side-by-side schematics: (1) Full DC schematic, (2) AC equivalent schematic where $V_{CC}$ nodes are explicitly replaced by ground symbols.

---

### 2. Misconception: Virtual Short vs Physical Ground in Op-Amps
* **Student Error:** Students routinely ground the inverting terminal of an op-amp during KCL analysis or attempt to inject current into a virtual ground node from an external source.
* **Teaching Strategy:** Explicitly contrast **Virtual Ground** ($v_- \approx v_+$ due to high feedback gain $A_{OL} \rightarrow \infty$, but NO physical current can flow into the node due to $R_{in} \rightarrow \infty$) with **Physical Ground** (low-impedance sink capable of absorbing infinite current). Reinforce rule: *"Virtual short dictates voltage equality ($v_- = v_+$), NOT current flow into the terminal ($i_- = i_+ = 0$)."*

---

### 3. Misconception: BJT as Purely Current-Controlled vs Voltage-Controlled Device
* **Student Error:** Students over-rely on $I_C = \beta I_B$, viewing $I_B$ as the fundamental physical driver of collector current, leading to confusion when analyzing transconductance $g_m$ or $V_{BE}$ temperature dependence.
* **Teaching Strategy:** Clarify that physically, BJT collector current is controlled exponentially by base-emitter junction voltage: $I_C = I_S e^{V_{BE}/V_T}$. $I_B$ is merely a consequence of base recombination. Explain that $\beta$ is a circuit parameter that varies widely with temperature and collector current, whereas transconductance $g_m = \frac{I_C}{V_T}$ provides a direct voltage-controlled model compatible with FET/MOSFET analysis.

---

### 4. Misconception: Feedback Stability vs Barkhausen Oscillation Conditions
* **Student Error:** Students confuse negative feedback stability criteria (Phase Margin $> 45^\circ$) with Barkhausen positive feedback conditions ($|A\beta|=1, \angle A\beta = 0^\circ$), often treating unwanted parasitic oscillations as intentional Barkhausen states.
* **Teaching Strategy:** Use Nyquist plots to illustrate the fundamental difference: Positive feedback intentionally shifts total phase by $360^\circ$ at frequency $\omega_0$ to sustain oscillations without external input. Negative feedback amplifiers accidentally oscillate when internal pole phase shifts reach $-180^\circ$ (total $-360^\circ$) while gain $|A\beta| \ge 1$.

---

### 5. Misconception: Crossover Distortion Mechanism in Class B Amplifiers
* **Student Error:** Students assume crossover distortion is caused by transistor power rating limits rather than base-emitter threshold drop ($V_{BE} < 0.7\text{ V}$).
* **Teaching Strategy:** Project dynamic waveform displays showing the dead-band region where input voltage $-0.7\text{ V} < v_{in} < +0.7\text{ V}$ fails to turn on either NPN or PNP transistor. Demonstrate how diode biasing provides constant pre-bias voltage $V_{bias} = 2 V_{BE}$ to eliminate the dead-band.

---

# Part 4: Comprehensive Question Bank with Solutions

## Section A: Conceptual & Short Answer Questions

### Q1. Explain why the self-bias (voltage divider) circuit provides superior DC operating point stability compared to the fixed-bias circuit.
**Solution:**
In fixed bias, base current $I_B = \frac{V_{CC} - V_{BE}}{R_B}$ is constant. Collector current $I_C = \beta I_B + (\beta+1)I_{CO}$ varies directly with $\beta$ and $I_{CO}$, yielding a high stability factor $S = 1 + \beta$.  
In self-bias, an emitter resistor $R_E$ introduces negative DC feedback. If $I_C$ increases due to temperature rise ($I_{CO} \uparrow$ or $\beta \uparrow$), emitter voltage $V_E = I_E R_E$ rises. This reduces base-emitter voltage $V_{BE} = V_{th} - V_E$, which automatically reduces base current $I_B$, counteracting the rise in $I_C$. Mathematically, $S = (1+\beta)\frac{R_{th}+R_E}{R_{th}+(1+\beta)R_E} \approx 1 + \frac{R_{th}}{R_E} \ll 1+\beta$.

---

### Q2. Define Thermal Runaway in BJTs and state the mathematical condition to prevent it.
**Solution:**
Thermal runaway is a destructive positive feedback phenomenon where an increase in collector current $I_C$ increases power dissipation $P_D = V_{CE} I_C$, raising junction temperature $T_J$. Higher $T_J$ increases reverse saturation current $I_{CO}$ and $\beta$, which further increases $I_C$ until thermal destruction occurs.  
To prevent thermal runaway, heat generation rate must be less than heat dissipation rate:
$$\frac{\partial P_D}{\partial T_J} < \frac{1}{\theta}$$
For resistive collector-emitter loads, this condition requires designing the Q-point such that:
$$V_{CEQ} < \frac{V_{CC}}{2}$$

---

### Q3. State the Barkhausen criteria for sustained oscillations in a feedback oscillator.
**Solution:**
For a feedback system with amplifier gain $A(s)$ and feedback factor $\beta(s)$, sustained oscillations at frequency $\omega_0$ require:
1. **Magnitude Condition:** Total loop gain magnitude must be equal to or greater than unity:
   $$|A(j\omega_0) \beta(j\omega_0)| \ge 1$$
2. **Phase Condition:** Total phase shift around the closed loop must be $0^\circ$ or an integer multiple of $360^\circ$:
   $$\angle A(j\omega_0) \beta(j\omega_0) = 2\pi k \quad (k=0, 1, 2, \dots)$$

---

### Q4. Differentiate between ideal and practical Op-Amp integrators. Why is a shunt resistor $R_f$ added in parallel with the feedback capacitor?
**Solution:**
An ideal integrator uses only a capacitor $C$ in negative feedback ($H(s) = -\frac{1}{s R C}$). At DC ($f=0$), capacitor reactance $X_C \rightarrow \infty$, causing open-loop gain saturation due to input offset voltage/current integration.  
A practical integrator adds a shunt resistor $R_f$ in parallel with $C$. $R_f$ limits DC voltage gain to a finite value $A_{V,DC} = -\frac{R_f}{R}$, preventing op-amp saturation while retaining true integration for operating frequencies above corner frequency $f_a = \frac{1}{2\pi R_f C}$.

---

### Q5. Explain the significance of the Miller effect on input capacitance of an inverting voltage amplifier.
**Solution:**
Miller's theorem states that any feedback impedance $Z_F$ connected between input and output nodes of an inverting amplifier with voltage gain $-A_v$ can be represented as an equivalent input impedance $Z_{Mi} = \frac{Z_F}{1 + A_v}$. For a feedback capacitance $C_F$ (such as $C_\mu$ in BJTs or $C_{gd}$ in MOSFETs), the equivalent input Miller capacitance is:
$$C_{Mi} = C_F (1 + |A_v|)$$
This significantly increases total input capacitance, causing a lower dominant upper 3dB cutoff frequency $f_H$ and reducing overall amplifier bandwidth.

---

## Section B: Analytical & Derivation Questions

### Q6. Derive the stability factor $S = \frac{\partial I_C}{\partial I_{CO}}$ for a BJT Voltage Divider Bias circuit. Show that $S \rightarrow 1$ when $R_E \gg R_{th}$.
**Solution:**
Starting with general BJT collector current equation:
$$I_C = \beta I_B + (\beta + 1) I_{CO} \quad \text{--- (Equation 1)}$$
Differentiating Equation 1 with respect to $I_C$:
$$1 = \beta \frac{d I_B}{d I_C} + (\beta + 1) \frac{d I_{CO}}{d I_C} \implies \frac{d I_{CO}}{d I_C} = \frac{1 - \beta \frac{d I_B}{d I_C}}{\beta + 1}$$
Taking the reciprocal defines stability factor $S$:
$$S \triangleq \frac{d I_C}{d I_{CO}} = \frac{1 + \beta}{1 - \beta \left( \frac{d I_B}{d I_C} \right)} \quad \text{--- (Equation 2)}$$

Now analyze the base loop of the Thévenin-equivalent self-bias circuit:
$$V_{th} = I_B R_{th} + V_{BE} + I_E R_E = I_B R_{th} + V_{BE} + (I_B + I_C) R_E$$
$$V_{th} - V_{BE} = I_B (R_{th} + R_E) + I_C R_E$$

Differentiating with respect to $I_C$ (holding $V_{th}$ and $V_{BE}$ constant):
$$0 = \frac{d I_B}{d I_C} (R_{th} + R_E) + R_E \implies \frac{d I_B}{d I_C} = -\frac{R_E}{R_{th} + R_E} \quad \text{--- (Equation 3)}$$

Substituting Equation 3 into Equation 2:
$$S = \frac{1 + \beta}{1 - \beta \left( -\frac{R_E}{R_{th} + R_E} \right)} = \frac{1 + \beta}{1 + \frac{\beta R_E}{R_{th} + R_E}} = (1 + \beta) \frac{R_{th} + R_E}{R_{th} + R_E + \beta R_E}$$
$$S = (1 + \beta) \frac{R_{th} + R_E}{R_{th} + (1 + \beta) R_E} \quad \text{--- (Proven)}$$

If $R_E \gg R_{th}$, then $(1+\beta)R_E \gg R_{th}$, so:
$$S \approx (1 + \beta) \frac{R_E}{(1 + \beta) R_E} = 1 \quad \text{--- (Ideal Stability Proven)}$$

---

### Q7. Derive the maximum conversion efficiency $\eta_{max} = \frac{\pi}{4} \approx 78.54\%$ for a Class B Complementary-Symmetry Push-Pull Power Amplifier.
**Solution:**
Let the load voltage waveform be $v_L(t) = V_m \sin(\omega t)$ across load resistance $R_L$.

1. **AC Output Power ($P_{ac}$):**
   $$P_{ac} = \frac{V_{rms}^2}{R_L} = \frac{(V_m / \sqrt{2})^2}{R_L} = \frac{V_m^2}{2 R_L} \quad \text{--- (Equation 1)}$$

2. **DC Power Supplied by Sources ($P_{DC}$):**
   Each transistor conducts half-wave current pulses with peak value $I_m = \frac{V_m}{R_L}$.
   Average DC current drawn from each supply voltage $V_{CC}$ is:
   $$I_{DC} = \frac{1}{2\pi} \int_0^\pi I_m \sin(\omega t) d(\omega t) = \frac{I_m}{\pi} = \frac{V_m}{\pi R_L}$$
   For dual supplies ($\pm V_{CC}$), total DC power supplied is:
   $$P_{DC} = 2 \times V_{CC} \times I_{DC} = 2 V_{CC} \left( \frac{V_m}{\pi R_L} \right) = \frac{2 V_{CC} V_m}{\pi R_L} \quad \text{--- (Equation 2)}$$

3. **Conversion Efficiency ($\eta$):**
   $$\eta = \frac{P_{ac}}{P_{DC}} = \frac{\frac{V_m^2}{2 R_L}}{\frac{2 V_{CC} V_m}{\pi R_L}} = \frac{V_m^2}{2 R_L} \times \frac{\pi R_L}{2 V_{CC} V_m} = \frac{\pi}{4} \left( \frac{V_m}{V_{CC}} \right) \quad \text{--- (Equation 3)}$$

4. **Maximum Efficiency ($\eta_{max}$):**
   Maximum unclipped peak output swing occurs when $V_m = V_{CC}$:
   $$\eta_{max} = \frac{\pi}{4} (1) = \frac{\pi}{4} \approx 0.7854 \implies \mathbf{78.54\%} \quad \text{--- (Proven)}$$

---

### Q8. Derive the frequency of oscillation $f_o$ and minimum required amplifier gain for an RC Phase Shift Oscillator using an Op-Amp.
**Solution:**

```
RC Ladder Feedback Network:
  v_o o---||---+---||---+---||---+--- o v_f
          C    |   C    |   C    |
              [R]      [R]      [R]
               |        |        |
              GND      GND      GND
```

Let the feedback fraction be $\beta(s) = \frac{V_f(s)}{V_o(s)}$.
Applying mesh analysis to the 3-stage RC ladder network:
$$\beta(s) = \frac{(s R C)^3}{(s R C)^3 + 6 (s R C)^2 + 5 (s R C) + 1}$$

Substitute $s = j\omega$:
$$\beta(j\omega) = \frac{-j \omega^3 R^3 C^3}{(1 - 6\omega^2 R^2 C^2) + j(5\omega R C - \omega^3 R^3 C^3)}$$

For Barkhausen phase condition, the loop phase shift must be $0^\circ$ or $360^\circ$. Since the inverting op-amp provides $180^\circ$, the feedback network must provide $180^\circ$ phase shift. This requires the imaginary part of the denominator of $\beta(j\omega)$ to equal zero:
$$5\omega_0 R C - \omega_0^3 R^3 C^3 = 0 \implies \omega_0 R C (5 - \omega_0^2 R^2 C^2) = 0$$
Since $\omega_0 \neq 0$:
$$\omega_0^2 R^2 C^2 = 6 \implies \omega_0 = \frac{\sqrt{6}}{R C} \implies \mathbf{f_o = \frac{1}{2\pi R C \sqrt{6}}} \quad \text{--- (Proven)}$$

Substitute $\omega_0^2 R^2 C^2 = 6$ back into real part of $\beta(j\omega_0)$:
$$\beta(j\omega_0) = \frac{-j (\sqrt{6})^3}{1 - 6(6) + 0} = \frac{-j 6\sqrt{6}}{-35} = -\frac{1}{29}$$

For sustained oscillations ($|A_v \beta| \ge 1$):
$$|A_v| \cdot \left| -\frac{1}{29} \right| \ge 1 \implies \mathbf{|A_v| \ge 29} \quad \text{--- (Proven)}$$
*(For an inverting op-amp, $\frac{R_f}{R_1} \ge 29$.)*

---

### Q9. Derive the closed-loop output differential voltage $v_{out}$ of a 3 Op-Amp Instrumentation Amplifier in terms of inputs $v_1, v_2$ and resistors $R_F, R_G, R_1, R_2$.
**Solution:**

```
Stage 1: Input Buffer Pair                 Stage 2: Difference Amp
v_1 o---|+ \                                  
        |   \----+--- v_o1                    v_o1 ---[R_1]----+---| \
        |-  /    |                                             |   |  \---+--- o v_out
        |  /    [R_F]                                         [R_2]|+ /
        |/       |                                             |  /
        +--------+--- Node A (Voltage v_1)                    GND
        |
       [R_G]  (Current i_RG flows down)
        |
        +--------+--- Node B (Voltage v_2)
        |        |                                            v_o2 ---[R_1]----+
        |       [R_F]                                                          |
        |-  /    |                                                            [R_2]
        |   /----+--- v_o2                                                     |
v_2 o---|+ /                                                                  GND
```

1. **Stage 1 Analysis:**
   Op-Amps 1 and 2 operate in negative feedback. By virtual short:
   $$v_{NodeA} = v_1 \quad \text{and} \quad v_{NodeB} = v_2$$
   The current flowing through gain resistor $R_G$ is:
   $$i_{RG} = \frac{v_1 - v_2}{R_G}$$
   Since input current into op-amp terminals is zero, $i_{RG}$ flows entirely through both feedback resistors $R_F$:
   $$v_{o1} - v_{o2} = i_{RG} (R_F + R_G + R_F) = i_{RG} (2 R_F + R_G)$$
   Substituting $i_{RG}$:
   $$v_{o1} - v_{o2} = \left( \frac{v_1 - v_2}{R_G} \right) (2 R_F + R_G) = \left( 1 + \frac{2 R_F}{R_G} \right) (v_1 - v_2) \quad \text{--- (Equation 1)}$$

2. **Stage 2 Analysis:**
   Op-Amp 3 forms a standard difference amplifier with input voltages $v_{o1}$ and $v_{o2}$:
   $$v_{out} = \frac{R_2}{R_1} (v_{o1} - v_{o2}) \quad \text{--- (Equation 2)}$$

3. **Overall Closed-Loop Differential Gain:**
   Substituting Equation 1 into Equation 2:
   $$\mathbf{v_{out} = \left( \frac{R_2}{R_1} \right) \left( 1 + \frac{2 R_F}{R_G} \right) (v_1 - v_2)} \quad \text{--- (Proven)}$$

---

## Section C: Design & Numerical Problems

### Q10. Comprehensive BJT Bias & Small-Signal AC Amplifier Design
**Design Target:** Design a Common Emitter amplifier with self-bias (voltage divider) to operate from $V_{CC} = 18\text{ V}$ with a Q-point of $I_{CQ} = 2\text{ mA}, V_{CEQ} = 9\text{ V}$. The stability factor $S$ must be $\le 8$. Transistor parameters are $\beta = 150, V_{BE} = 0.7\text{ V}$.
**Determine:** (a) Component values $R_C, R_E, R_1, R_2$, (b) Small-signal AC voltage gain $A_v$ when $R_E$ is fully bypassed by $C_E$ and driving load $R_L = 10\text{ k}\Omega$.

#### Solution:
**(a) Component Calculations:**

1. **Collector Resistor $R_C$ and Emitter Resistor $R_E$:**
   DC load line equation: $V_{CC} = V_{CEQ} + I_{CQ} R_C + I_{EQ} R_E \approx V_{CEQ} + I_{CQ}(R_C + R_E)$.
   $$R_C + R_E = \frac{V_{CC} - V_{CEQ}}{I_{CQ}} = \frac{18\text{ V} - 9\text{ V}}{2\text{ mA}} = 4.5\text{ k}\Omega$$
   To ensure excellent thermal stability and voltage swing, allocate approximately $10\%$ of $V_{CC}$ across $R_E$:
   $$V_E = I_{EQ} R_E \approx 1.8\text{ V} \implies R_E = \frac{1.8\text{ V}}{2\text{ mA}} = \mathbf{900\ \Omega} \quad (\text{Select standard } 910\ \Omega)$$
   $$R_C = 4500\ \Omega - 900\ \Omega = \mathbf{3.6\text{ k}\Omega}$$

2. **Base Resistors $R_1, R_2$ using Stability Factor $S \le 8$:**
   $$S = (1+\beta) \frac{R_{th} + R_E}{R_{th} + (1+\beta)R_E} \le 8$$
   $$151 \times \frac{R_{th} + 900}{R_{th} + 151(900)} = 8$$
   $$151 R_{th} + 135900 = 8 R_{th} + 8(135900) = 8 R_{th} + 1087200$$
   $$143 R_{th} = 1087200 - 135900 = 951300 \implies R_{th} = 6652.4\ \Omega = \mathbf{6.652\text{ k}\Omega}$$

3. **Base Voltage $V_{th}$ and Resistors $R_1, R_2$:**
   $$V_{th} = V_{BE} + I_{EQ} R_E = 0.7\text{ V} + 1.8\text{ V} = 2.5\text{ V}$$
   $$V_{th} = V_{CC} \frac{R_2}{R_1 + R_2} \implies \frac{R_2}{R_1 + R_2} = \frac{2.5}{18} = 0.1389$$
   Since $R_{th} = \frac{R_1 R_2}{R_1 + R_2} = R_1 \left( \frac{R_2}{R_1 + R_2} \right)$:
   $$6652.4 = R_1 (0.1389) \implies \mathbf{R_1 = \frac{6652.4}{0.1389} = 47.89\text{ k}\Omega} \quad (\text{Standard } 47\text{ k}\Omega)$$
   $$R_2 = \frac{R_{th}}{1 - 0.1389} = \frac{6652.4}{0.8611} = \mathbf{7.725\text{ k}\Omega} \quad (\text{Standard } 7.5\text{ k}\Omega)$$

**(b) Small-Signal AC Voltage Gain $A_v$:**
$$r_e = \frac{26\text{ mV}}{I_{EQ}} = \frac{26\text{ mV}}{2\text{ mA}} = 13\ \Omega$$
Effective AC load: $R_L' = R_C \parallel R_L = \frac{3.6\text{ k} \times 10\text{ k}}{13.6\text{ k}} = 2.647\text{ k}\Omega = 2647\ \Omega$.
Since $R_E$ is fully bypassed by $C_E$:
$$A_v = -\frac{R_L'}{r_e} = -\frac{2647\ \Omega}{13\ \Omega} = \mathbf{-203.62}$$

---

### Q11. High-Frequency Hybrid-$\pi$ Bandwidth Calculation
**Given:** A CE BJT stage has Q-point $I_{CQ} = 1.5\text{ mA}$, $\beta_0 = 100$, base spreading resistance $r_{bb'} = 50\ \Omega$, junction capacitances $C_\pi = 80\text{ pF}, C_\mu = 2\text{ pF}$, driving load $R_L' = 2\text{ k}\Omega$ with source resistance $R_s = 600\ \Omega$.
**Calculate:** (a) $g_m$ and $r_\pi$, (b) Transition frequency $f_T$, (c) Midband voltage gain $A_{v0}$, (d) Upper 3dB cutoff frequency $f_H$ using Miller's theorem.

#### Solution:
**(a) $g_m$ and $r_\pi$:**
$$g_m = \frac{I_{CQ}}{V_T} = \frac{1.5\text{ mA}}{26\text{ mV}} = \mathbf{0.0577\text{ S} = 57.7\text{ mS}}$$
$$r_\pi = \frac{\beta_0}{g_m} = \frac{100}{0.0577} = \mathbf{1733\ \Omega = 1.733\text{ k}\Omega}$$

**(b) Transition Frequency $f_T$:**
$$f_T = \frac{g_m}{2\pi (C_\pi + C_\mu)} = \frac{0.0577}{2\pi (80\text{ pF} + 2\text{ pF})} = \frac{0.0577}{2\pi \times 82 \times 10^{-12}} = \frac{0.0577}{5.152 \times 10^{-10}} = \mathbf{111.99\text{ MHz}}$$

**(c) Midband Voltage Gain $A_{v0}$:**
$$A_{v0} = -g_m R_L' = -0.0577 \times 2000 = \mathbf{-115.4}$$

**(d) Miller Capacitance $C_{Mi}$ & Upper Cutoff Frequency $f_H$:**
$$C_{Mi} = C_\mu (1 + |A_{v0}|) = 2\text{ pF} \times (1 + 115.4) = 2 \times 116.4 = \mathbf{232.8\text{ pF}}$$
Total input capacitance: $C_{in} = C_\pi + C_{Mi} = 80\text{ pF} + 232.8\text{ pF} = \mathbf{312.8\text{ pF}}$.

Total equivalent input resistance $R_s'$ seen by $C_{in}$:
$$R_s' = (R_s + r_{bb'}) \parallel r_\pi = (600 + 50) \parallel 1733 = 650 \parallel 1733 = \frac{650 \times 1733}{2383} = \mathbf{472.7\ \Omega}$$

Upper 3dB Cutoff Frequency $f_H$:
$$f_H = \frac{1}{2\pi R_s' C_{in}} = \frac{1}{2\pi \times 472.7 \times (312.8 \times 10^{-12})} = \frac{1}{9.29 \times 10^{-7}} = \mathbf{1.076\text{ MHz}}$$

---

### Q12. Butterworth Active Low-Pass Filter Design
**Given:** Design a 2nd Order Sallen-Key Butterworth Low-Pass Filter with a cutoff frequency $f_c = 5\text{ kHz}$ and passband gain $A_F = 1.586$. Selected capacitors are $C_1 = C_2 = 10\text{ nF}$.
**Calculate:** Required filter resistors $R_1, R_2$ and feedback resistors $R_f, R_i$.

#### Solution:
1. **Filter Resistors $R_1 = R_2 = R$:**
   $$f_c = \frac{1}{2\pi R C} \implies R = \frac{1}{2\pi f_c C}$$
   $$R = \frac{1}{2\pi \times (5000\text{ Hz}) \times (10 \times 10^{-9}\text{ F})} = \frac{1}{3.14159 \times 10^{-4}} = \mathbf{3183\ \Omega = 3.183\text{ k}\Omega}$$
   *(Use standard $3.3\text{ k}\Omega$ precision resistors).*

2. **Op-Amp Gain Feedback Resistors $R_f, R_i$:**
   For a Butterworth response, $A_F = 1 + \frac{R_f}{R_i} = 1.586 \implies \frac{R_f}{R_i} = 0.586$.
   Selecting $R_i = 10\text{ k}\Omega$:
   $$\mathbf{R_f = 0.586 \times 10\text{ k}\Omega = 5.86\text{ k}\Omega} \quad (\text{Use } 5.6\text{ k}\Omega + 260\ \Omega \text{ trimmer})$$

---

### Q13. 555 Astable Multivibrator Frequency & Duty Cycle Calculation
**Given:** A 555 astable multivibrator has $R_A = 4.7\text{ k}\Omega, R_B = 10\text{ k}\Omega, C = 47\text{ nF}$.
**Calculate:** (a) Charging time $t_{high}$, (b) Discharging time $t_{low}$, (c) Frequency of oscillation $f$, (d) Duty cycle $D$.

#### Solution:
**(a) High Time $t_{high}$:**
$$t_{high} = 0.693 (R_A + R_B) C = 0.693 \times (4.7\text{ k} + 10\text{ k}) \times 47\text{ nF}$$
$$t_{high} = 0.693 \times (14700\ \Omega) \times (47 \times 10^{-9}\text{ F}) = \mathbf{478.8\ \mu\text{s}}$$

**(b) Low Time $t_{low}$:**
$$t_{low} = 0.693 R_B C = 0.693 \times (10000\ \Omega) \times (47 \times 10^{-9}\text{ F}) = \mathbf{325.7\ \mu\text{s}}$$

**(c) Total Period $T$ and Frequency $f$:**
$$T = t_{high} + t_{low} = 478.8\ \mu\text{s} + 325.7\ \mu\text{s} = \mathbf{804.5\ \mu\text{s} = 0.8045\text{ ms}}$$
$$f = \frac{1}{T} = \frac{1}{804.5 \times 10^{-6}\text{ s}} = \mathbf{1243\text{ Hz} = 1.243\text{ kHz}}$$

**(d) Duty Cycle $D$:**
$$D = \frac{t_{high}}{T} \times 100\% = \frac{478.8\ \mu\text{s}}{804.5\ \mu\text{s}} \times 100\% = \mathbf{59.51\%}$$

---
*End of EE1021 Teacher's Guide & Instructional Manual.*
