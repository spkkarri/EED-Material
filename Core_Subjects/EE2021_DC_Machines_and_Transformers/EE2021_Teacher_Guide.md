# EE2021: DC Machines and Transformers — Comprehensive Teacher's Guide

---

## Guide Overview & Pedagogical Philosophy

This Teacher's Guide provides an instructional framework for delivering **EE2021: DC Machines and Transformers**. It integrates a 30-lecture structured syllabus, comparative mapping across four classic electric machine textbooks, an exhaustive breakdown of student misconceptions with diagnostic interventions, and a complete Question Bank with step-by-step solutions.

---

# SECTION 1: 30-Lecture Detailed Instructional Plan

The course is structured into 30 lectures of 50 minutes each across 3 core modules:
- **Module 1: DC Machines** (Lectures 1–13)
- **Module 2: Single-Phase Transformers** (Lectures 14–22)
- **Module 3: Three-Phase & Special Transformers** (Lectures 23–30)

---

## Module 1: DC Machines (Lectures 1–13)

### Lecture 1: Magnetic Circuits & Electromechanical Energy Conversion
- **Learning Objectives**: Analyze magnetic circuits using Ohm's law analogy; compute flux, MMF, and reluctance; apply co-energy principles to derive magnetic force.
- **Board Work**: Draw a C-core with air gap and coil. Derive $F = -\frac{\partial W_{field}}{\partial x} = +\frac{\partial W_{field}'}{\partial x}$.
- **Pedagogical Tip**: Emphasize that co-energy $W_{field}'$ is a mathematical convenience, while field energy $W_{field}$ represents physical stored energy.
- **In-Class Quick Check**: *Why does magnetic force always act to decrease reluctance?* (Answer: Systems minimize stored energy at constant flux, or maximize flux/inductance at constant MMF).
- **Key Equations**: $\mathcal{F} = N I = \Phi \mathcal{R}$, $F_e = \frac{1}{2} i^2 \frac{dL}{dx}$.

---

### Lecture 2: DC Machine Construction & Armature Windings
- **Learning Objectives**: Identify physical components of DC machines; distinguish between Simplex Lap and Simplex Wave windings.
- **Board Work**: Cut-away cross-sectional schematic of 4-pole machine showing Yoke, Main Poles, Interpoles, Armature, and Commutator.
- **Pedagogical Tip**: Use colored chalk/markers to trace winding paths: red for lap (looping back) and blue for wave (progressing forward).
- **In-Class Quick Check**: *How many parallel paths exist in an 8-pole simplex wave winding?* (Answer: $A = 2$, independent of poles).
- **Key Equations**: Lap: $A = P$; Wave: $A = 2$; Commutator pitch $Y_c = \pm 1$ (lap) vs $Y_c = \frac{C \pm 1}{P/2}$ (wave).

---

### Lecture 3: Equalizer Rings & Dummy Coils
- **Learning Objectives**: Explain the origin of circulating currents in lap windings; calculate equalizer ring connections and determine dummy coil requirements in wave windings.
- **Board Work**: Schematic showing potential imbalance across brush pairs in lap windings due to unequal air gaps.
- **Pedagogical Tip**: Frame equalizer rings as low-resistance paths that shield carbon brushes from destructive circulating currents.
- **In-Class Quick Check**: *Do dummy coils contribute to generated terminal EMF?* (Answer: No, they are electrically isolated/shorted and serve only mechanical balancing).
- **Key Equations**: Equalizer tapping spacing = $\frac{2 Z}{P}$.

---

### Lecture 4: Derivation of EMF and Electromagnetic Torque Equations
- **Learning Objectives**: Rigorously derive $E_g = \frac{\Phi Z N P}{60 A}$ and $T_e = \frac{P Z}{2 \pi A} \Phi I_a$; convert between mechanical power and electromagnetic power.
- **Board Work**: Step-by-step substitution of flux cut per second into Faraday's law.
- **Pedagogical Tip**: Show students that $E_g I_a = T_e \omega_m$ proves power conservation across the electrical-mechanical interface.
- **In-Class Quick Check**: *If speed doubles and flux is halved, what happens to generated EMF and torque?* (Answer: EMF remains unchanged; torque is halved for the same $I_a$).
- **Key Equations**: $E_g = K_a \Phi \omega_m$, $T_e = K_a \Phi I_a$, $K_a = \frac{P Z}{2 \pi A}$.

---

### Lecture 5: Armature Reaction — MMF Waveforms & Axis Shift
- **Learning Objectives**: Visualize armature MMF distribution; calculate cross-magnetizing and demagnetizing MMF components due to brush shift.
- **Board Work**: Superposition of triangular armature MMF on flat-topped main field flux density profile. Show MNA shift by angle $\theta_m$.
- **Pedagogical Tip**: Contrast generator vs motor flux distortion: generator flux crowds into trailing pole tip; motor flux crowds into leading tip.
- **In-Class Quick Check**: *Why does MNA shift in the direction of rotation in a generator?* (Answer: Armature MMF adds to main flux at trailing tip, shifting zero-flux neutral plane forward).
- **Key Equations**: $AT_d = \frac{Z I_a}{A} \left(\frac{2\theta_m}{360}\right)$, $AT_c = \frac{Z I_a}{2 P A} - AT_d$.

---

### Lecture 6: Armature Reaction Mitigation — Compensating Windings & Interpoles
- **Learning Objectives**: Calculate required turns for pole-face compensating windings and interpole MMF.
- **Board Work**: Cross-section of pole shoe showing embedded compensating conductors carrying current opposite to armature conductors.
- **Pedagogical Tip**: Distinguish between compensating windings (neutralizes $q$-axis flux under pole shoes) and interpoles (neutralizes $q$-axis flux in interpolar zone).
- **In-Class Quick Check**: *Why are compensating windings connected in series with the armature rather than field?* (Answer: To automatically scale with load current $I_a$).
- **Key Equations**: $AT_{comp} = \left(\frac{W_p}{\tau_p}\right) AT_a$, $AT_{interpole} = AT_a + \frac{B_{comp}}{\mu_0} g_i$.

---

### Lecture 7: Commutation Process & Reactance Voltage
- **Learning Objectives**: Model current reversal in a short-circuited coil during commutation; calculate reactance voltage $V_r = L_c \frac{2 I_c}{T_c}$.
- **Board Work**: Sequence of 3 diagrams showing coil entering, centered under, and leaving a carbon brush during interval $T_c$.
- **Pedagogical Tip**: Draw an analogy between coil inductance resisting current reversal and mechanical inertia resisting sudden velocity changes.
- **In-Class Quick Check**: *What causes linear commutation to become delayed commutation?* (Answer: Coil self-inductance creating reactance voltage $V_r$).
- **Key Equations**: $T_c = \frac{W_b - W_i}{v_c}$, $V_r = L_{comm} \frac{2 I_c}{T_c}$.

---

### Lecture 8: Speed Control of DC Shunt Motors
- **Learning Objectives**: Analyze Armature Resistance Control, Field Flux Control, and Ward-Leonard System; evaluate speed regulation and drive efficiency.
- **Board Work**: Family of $N$ vs $T$ curves for armature voltage control and field weakening.
- **Pedagogical Tip**: Emphasize that field control provides constant power operation above base speed, while armature voltage control provides constant torque operation below base speed.
- **In-Class Quick Check**: *What happens if the shunt field opens accidentally while running light?* (Answer: Motor accelerates dangerously toward runaway speed as $\Phi \to 0$).
- **Key Equations**: $N = \frac{V - I_a R_a}{K_a \Phi}$.

---

### Lecture 9: Speed Control of DC Series Motors & Traction Applications
- **Learning Objectives**: Evaluate Field Diverter, Armature Diverter, Tapped Field, and Series-Parallel control for DC series motors.
- **Board Work**: Series-Parallel circuit transition schematics for dual-motor traction drives.
- **Pedagogical Tip**: Highlight why series motors are ideal for electric traction (high starting torque $T \propto I_a^2$).
- **In-Class Quick Check**: *Why must a DC series motor never be started without load?* (Answer: Near zero load, $I_a \approx 0 \implies \Phi \approx 0 \implies N \to \infty$).
- **Key Equations**: $T \propto \Phi I_a \propto I_a^2$ (before saturation), $N \propto \frac{V - I_a(R_a+R_{se})}{I_a}$.

---

### Lecture 10: DC Motor Starters — 3-Point and 4-Point Starters
- **Learning Objectives**: Calculate starter resistance steps; analyze protective mechanisms (NVR and OLR coils) in 3-point and 4-point starters.
- **Board Work**: Schematic diagrams of 3-point and 4-point starters highlighting NVR placement.
- **Pedagogical Tip**: Clearly explain why a 3-point starter fails during field weakening speed control (reduced $I_f$ releases NVR handle), prompting the 4-point design.
- **In-Class Quick Check**: *How does the OLR coil trip the starter?* (Answer: It short-circuits the NVR coil terminals, demagnetizing it to release the handle).
- **Key Equations**: $\gamma = \left(\frac{V}{I_{max} R_a}\right)^{1/n}$, $R_{step, k} = r_k \left(1 - \frac{1}{\gamma}\right)$.

---

### Lecture 11: Testing of DC Machines — Swinburne's Test
- **Learning Objectives**: Perform no-load testing analysis; calculate efficiency as a motor and generator at any specified load current.
- **Board Work**: Swinburne's test circuit diagram; breakdown of constant losses $P_c = V I_0 - I_{a0}^2 R_a$.
- **Pedagogical Tip**: Point out that Swinburne's test cannot detect full-load stray load losses or commutation temperature rise, making it an indirect method.
- **In-Class Quick Check**: *Can Swinburne's test be performed on a DC series motor?* (Answer: No, series motors cannot run safely on no-load).
- **Key Equations**: $\eta_m = 1 - \frac{P_c + I_a^2 R_a}{V I}$, $\eta_g = \frac{V I}{V I + P_c + I_a^2 R_a}$.

---

### Lecture 12: Testing of DC Machines — Hopkinson's Regenerative Test
- **Learning Objectives**: Formulate energy balance equations for Hopkinson's back-to-back test; determine individual machine efficiencies.
- **Board Work**: Schematic of two mechanically coupled DC machines connected across DC lines. Trace current loops ($I_{supply}, I_{am}, I_{ag}$).
- **Pedagogical Tip**: Stress the economic advantage: full-load testing of two $50\text{ kW}$ machines consumes only $\sim 10\text{ kW}$ from supply lines.
- **In-Class Quick Check**: *Which machine has a higher armature current in Hopkinson's test, motor or generator?* (Answer: Motor current $I_{am} = I_{ag} + I_{supply} > I_{ag}$).
- **Key Equations**: $P_{stray, total} = V I_{supply} - (I_{am}^2 R_{am} + I_{ag}^2 R_{ag})$.

---

### Lecture 13: Special Tests — Field's Test & Retardation Test
- **Learning Objectives**: Analyze Field's test setup for series motors; execute retardation test data extraction to compute moment of inertia $J$ and separate stray losses.
- **Board Work**: Speed vs time decay curves under no-load and electrical load conditions.
- **Pedagogical Tip**: Show how retardation testing decouples mechanical friction/windage loss from iron core loss by de-energizing the field coil.
- **In-Class Quick Check**: *In Retardation test, why does the speed decay faster when an electrical load resistor is connected?* (Answer: Kinetic energy supplies both rotational losses and electrical output power).
- **Key Equations**: $J = \frac{P_{ext}}{\omega \left[(d\omega/dt)_2 - (d\omega/dt)_1\right]}$, $P_{rotational} = J \omega \frac{d\omega}{dt}$.

---

## Module 2: Single-Phase Transformers (Lectures 14–22)

### Lecture 14: Transformer Principles, Construction & Core Materials
- **Learning Objectives**: Contrast core-type vs shell-type constructions; analyze CRGO silicon steel lamination properties and core joints.
- **Board Work**: Core-type limb layout vs shell-type central limb layout; mitred joint diagram.
- **Pedagogical Tip**: Explain why low-voltage windings are placed closest to the iron core (reduces insulation thickness requirement).
- **In-Class Quick Check**: *Why are transformer cores laminated rather than solid iron?* (Answer: To break eddy current loops, reducing $P_e \propto t^2$).
- **Key Equations**: $P_e = k_e f^2 B_m^2 t^2$, $P_h = k_h f B_m^n$.

---

### Lecture 15: Ideal Transformer & No-Load Practical Transformer
- **Learning Objectives**: Derive transformer voltage ratio and MMF balance; construct no-load phasor diagram showing $I_m$ and $I_w$.
- **Board Work**: No-load phasor diagram with $V_1$ along vertical axis, flux $\Phi_m$ along horizontal, and $I_0$ leading $\Phi_m$ by loss angle.
- **Pedagogical Tip**: Clarify that no-load excitation current $I_0$ is non-sinusoidal due to hysteresis saturation, but modeled as equivalent fundamental sinusoid.
- **In-Class Quick Check**: *What is the typical power factor of a transformer at no-load?* (Answer: $0.1-0.2$ lagging due to high magnetizing reactance).
- **Key Equations**: $I_0 = \sqrt{I_m^2 + I_w^2}$, $I_w = I_0 \cos\phi_0$, $I_m = I_0 \sin\phi_0$.

---

### Lecture 16: Practical Transformer Under Load — Phasor Diagrams
- **Learning Objectives**: Construct complete voltage and current phasor diagrams for lagging, unity, and leading power factor loads.
- **Board Work**: Step-by-step construction of load phasor diagram starting from secondary voltage $V_2$.
- **Pedagogical Tip**: Guide students to build the phasor diagram systematically: $V_2 \to I_2 \to E_2 \to E_1 \to I_2' \to I_1 \to V_1$.
- **In-Class Quick Check**: *Does primary induced EMF $E_1$ change significantly from no-load to full-load?* (Answer: No, it drops by only $1-3\%$ due to primary impedance drop).
- **Key Equations**: $\vec{V}_1 = \vec{E}_1 + \vec{I}_1 R_1 + j \vec{I}_1 X_{1}$, $\vec{I}_1 = \vec{I}_0 + \vec{I}_2'$.

---

### Lecture 17: Equivalent Circuit & Parameter Referral
- **Learning Objectives**: Refer secondary impedances, voltages, and currents to primary side; construct exact and approximate equivalent circuits.
- **Board Work**: Schematic transition from two magnetically coupled coils to single approximate T-circuit and L-circuit.
- **Pedagogical Tip**: Reinforce that referring parameters preserves power and energy equivalence ($I_2^2 R_2 = (I_2')^2 R_2'$).
- **In-Class Quick Check**: *If secondary resistance is $0.04\,\Omega$ and turns ratio $a = 10$, what is the referred primary resistance?* (Answer: $R_2' = a^2 R_2 = 100 \times 0.04 = 4\,\Omega$).
- **Key Equations**: $R_2' = a^2 R_2$, $X_2' = a^2 X_2$, $R_{eq1} = R_1 + R_2'$, $X_{eq1} = X_1 + X_2'$.

---

### Lecture 18: Open-Circuit (OC) & Short-Circuit (SC) Testing
- **Learning Objectives**: Select instrument ranges and side placements for OC and SC tests; extract $R_0, X_0, R_{eq}, X_{eq}$.
- **Board Work**: Dual circuit diagrams showing OC test on LV side and SC test on HV side.
- **Pedagogical Tip**: Emphasize safety and accuracy: OC test is done on LV side so rated voltage is easily supplied; SC test is done on HV side so rated current is lower and manageable.
- **In-Class Quick Check**: *Why are core losses neglected during the short-circuit test?* (Answer: Applied $V_{sc}$ is only $3-8\%$ of rated voltage, making core loss $P_i \propto V^2$ negligible).
- **Key Equations**: $R_{0(LV)} = \frac{V_{oc}^2}{P_{oc}}$, $Z_{eq(HV)} = \frac{V_{sc}}{I_{sc}}$, $R_{eq(HV)} = \frac{P_{sc}}{I_{sc}^2}$.

---

### Lecture 19: Voltage Regulation Derivation & Analysis
- **Learning Objectives**: Derive approximate voltage regulation expression; determine conditions for zero and maximum voltage regulation.
- **Board Work**: Geometric phasor drop diagram ($I R \cos\phi \pm I X \sin\phi$). Plot of $\%VR$ vs power factor angle $\phi$.
- **Pedagogical Tip**: Highlight that zero voltage regulation is achievable ONLY at leading power factor (capacitive loads).
- **In-Class Quick Check**: *At what power factor does maximum voltage regulation occur?* (Answer: Lagging power factor where $\tan\phi = \frac{X_{eq}}{R_{eq}}$).
- **Key Equations**: $\%VR = \frac{I_2 R_{eq2}\cos\phi_2 \pm I_2 X_{eq2}\sin\phi_2}{V_{20}} \times 100\%$.

---

### Lecture 20: Efficiency Optimization & Maximum Efficiency Load
- **Learning Objectives**: Formulate efficiency equation; derive proof that maximum efficiency occurs when variable copper loss equals constant core loss.
- **Board Work**: Mathematical proof $\frac{d\eta}{dx} = 0 \implies x^2 P_{cu,fl} = P_i$. Curve overlay of $P_i$, $P_{cu}(x)$, and $\eta(x)$.
- **Pedagogical Tip**: Emphasize that operating power factor $\cos\phi$ affects overall efficiency magnitude, but does NOT shift the load point $x_{max}$ where maximum efficiency occurs.
- **In-Class Quick Check**: *If $P_i = 400\text{ W}$ and $P_{cu,fl} = 1600\text{ W}$, at what fraction of full load is efficiency maximized?* (Answer: $x_{max} = \sqrt{400/1600} = 0.5$ or $50\%$ load).
- **Key Equations**: $x_{max} = \sqrt{\frac{P_i}{P_{cu,fl}}}$, $S_{\eta_{max}} = S_{rated} \sqrt{\frac{P_i}{P_{cu,fl}}}$.

---

### Lecture 21: Sumpner's (Back-to-Back) Test
- **Learning Objectives**: Analyze Sumpner's test circuit for simultaneous determination of core loss, full-load copper loss, and thermal rise.
- **Board Work**: Dual-transformer schematic with primary parallel connection across $V_1$ and secondary opposing series connection across $V_2$.
- **Pedagogical Tip**: Show how secondary voltage phase opposition creates zero net voltage across the loop, allowing auxiliary current injection without disturbing primary flux.
- **In-Class Quick Check**: *What does Wattmeter $W_1$ measure in Sumpner's test?* (Answer: Total core losses of both transformers $2 P_i$).
- **Key Equations**: Total core loss = $W_1$, Total full-load copper loss = $W_2$.

---

### Lecture 22: Auto-Transformers — Copper Savings & Power Transfer
- **Learning Objectives**: Derive copper savings ratio $(1-K)$; separate total power into conductively and inductively transferred components.
- **Board Work**: Single winding tapping diagram. Derive $W_{auto} = (1-K) W_{2-wdg}$ and $S_{cond} = K \cdot S_{total}$.
- **Pedagogical Tip**: Highlight the main drawback of auto-transformers: loss of electrical isolation between primary and secondary circuits.
- **In-Class Quick Check**: *What is the copper saving when transforming $230\text{ V}$ to $200\text{ V}$?* (Answer: $K = \frac{200}{230} = 0.87 \implies 87\%$ copper saving).
- **Key Equations**: $W_{auto} = (1-K) W_{2-wdg}$, $S_{cond} = K S_{total}$, $S_{ind} = (1-K) S_{total}$.

---

## Module 3: Three-Phase & Special Transformers (Lectures 23–30)

### Lecture 23: Three-Phase Transformer Connections & Phase Shifts
- **Learning Objectives**: Analyze 3-phase connections (Y-Y, Y-D, D-Y, D-D); establish relationship between line and phase quantities.
- **Board Work**: Wye and Delta terminal connections; phase-to-line vector voltage additions.
- **Pedagogical Tip**: Remind students: Wye gives line voltage $\sqrt{3} V_{phase}$; Delta gives line current $\sqrt{3} I_{phase}$.
- **In-Class Quick Check**: *Why is D-y connection widely used for step-down distribution?* (Answer: Delta primary handles 3rd harmonics; Wye secondary provides neutral for single-phase loads).
- **Key Equations**: $V_{L,Y} = \sqrt{3} V_{p,Y}$, $I_{L,\Delta} = \sqrt{3} I_{p,\Delta}$.

---

### Lecture 24: Vector Groups & Clock Convention Notation
- **Learning Objectives**: Classify vector groups (`Yy0`, `Dd0`, `Yd1`, `Yd11`, `Dy1`, `Dy11`); construct phasor clock diagrams.
- **Board Work**: Clock face drawing placing HV phase phasor at 12 o'clock ($0^\circ$) and drawing LV phasors at 1 o'clock ($-30^\circ$) or 11 o'clock ($+30^\circ$).
- **Pedagogical Tip**: Teach the rule: Minute hand = HV phase (12 o'clock), Hour hand = LV phase. $1 \text{ hour} = 30^\circ$ lag.
- **In-Class Quick Check**: *What is the phase shift between primary and secondary line voltages in a `Yd11` transformer?* (Answer: $+30^\circ$ leading).
- **Key Equations**: Phase displacement = $\text{Clock Hour} \times 30^\circ$ (lagging).

---

### Lecture 25: Scott Connection — 3-Phase to 2-Phase Conversion
- **Learning Objectives**: Analyze Scott T-connection; derive Teaser transformer $86.6\%$ tapping ratio and verify 3-phase line current balance.
- **Board Work**: Scott connection winding layout and voltage phasor triangle showing $V_{DA} = 0.866 V_L \angle 90^\circ$.
- **Pedagogical Tip**: Show that equal 2-phase load power results in perfectly balanced 3-phase line currents.
- **In-Class Quick Check**: *Where is the primary tap located on the Main transformer in a Scott connection?* (Answer: Exactly at $50\%$ central midpoint).
- **Key Equations**: $N_{Teaser} = \frac{\sqrt{3}}{2} N_{Main} \approx 0.866 N_{Main}$, $V_{DA} = j \frac{\sqrt{3}}{2} V_L$.

---

### Lecture 26: Open-Delta (V-V) Connection
- **Learning Objectives**: Compute capacity reduction factor ($57.7\%$) and individual transformer operating power factors in Open-Delta connection.
- **Board Work**: Delta bank with one unit removed; voltage-current phasor diagram under load.
- **Pedagogical Tip**: Explain why installed capacity utilization is $86.6\%$ even though output capacity is $57.7\%$ of closed delta bank.
- **In-Class Quick Check**: *If two $25\text{ kVA}$ transformers operate in V-V, what is the maximum 3-phase load they can supply?* (Answer: $S_{VV} = \sqrt{3} \times 25 = 43.3\text{ kVA}$).
- **Key Equations**: $S_{VV} = \sqrt{3} S_{unit}$, $\frac{S_{VV}}{S_{\Delta\Delta}} = \frac{1}{\sqrt{3}} \approx 0.577$, $pf_1 = \cos(\phi-30^\circ)$, $pf_2 = \cos(\phi+30^\circ)$.

---

### Lecture 27: All-Day Efficiency of Distribution Transformers
- **Learning Objectives**: Calculate 24-hour energy consumption; optimize distribution transformer loss ratio for variable load cycles.
- **Board Work**: Typical 24-hour load curve histogram (kW vs time); step-by-step energy table ($kWh_{out}, kWh_{loss}$).
- **Pedagogical Tip**: Contrast power transformers (run at full load continuously $\implies$ max efficiency at full load) with distribution transformers (variable load $\implies$ max efficiency at $50-60\%$ load).
- **In-Class Quick Check**: *Why is all-day efficiency always lower than full-load commercial efficiency?* (Answer: Core loss occurs for 24 hours regardless of load output).
- **Key Equations**: $\eta_{all-day} = \frac{\sum P_{out} t}{\sum P_{out} t + P_i \cdot 24 + \sum P_{cu}(t) t} \times 100\%$.

---

### Lecture 28: Tertiary Windings & Neutral Stabilization
- **Learning Objectives**: Explain third-harmonic current circulation in delta tertiary windings; analyze neutral point stabilization in ungrounded Y-Y banks.
- **Board Work**: Triplen harmonic flux waveforms in 3-phase limbs; delta tertiary loop current circulation path.
- **Pedagogical Tip**: Describe the tertiary winding as a "harmonic filter" that prevents distorted, peaked phase voltages in star-star systems.
- **In-Class Quick Check**: *Can a tertiary winding supply substation auxiliary loads while simultaneously suppressing 3rd harmonics?* (Answer: Yes, provided thermal capacity accounts for both loads).
- **Key Equations**: $I_{h3, delta} = \frac{E_{h3}}{3 Z_{h3}}$.

---

### Lecture 29: Tap Changing Mechanisms — OCTC and OLTC
- **Learning Objectives**: Compare Off-Circuit Tap Changers (OCTC) vs On-Load Tap Changers (OLTC); analyze transition resistor switching sequences.
- **Board Work**: OLTC selector contact sequence diagram with transition resistors preventing open circuits and inter-turn short circuits.
- **Pedagogical Tip**: Walk through the 4-step OLTC switching sequence on the board to illustrate how continuous load current is maintained without arcing.
- **In-Class Quick Check**: *Why are tap changers typically placed on the High Voltage winding?* (Answer: HV side has lower line current and finer turns resolution).
- **Key Equations**: $V_{sec, adjusted} = V_{sec, nominal} \left(1 \pm \frac{\% Tap}{100}\right)$.

---

### Lecture 30: Comprehensive Review, Advanced Diagnostics & Problem Solving
- **Learning Objectives**: Synthesize cross-module concepts; solve complex multi-machine system problems; review exam strategies.
- **Board Work**: Master system topology linking DC Generator $\to$ Motor Drive $\to$ Step-Up Transformer $\to$ Distribution Grid.
- **Pedagogical Tip**: Conduct an open Q&A session focused on troubleshooting design numericals and clearing edge-case misconceptions.
- **In-Class Quick Check**: *Synthesis question linking Module 1 and Module 2*.
- **Key Equations**: Full Course Equation Master Summary.

---

# SECTION 2: Textbook Synthesis & Comparative Mapping

To assist instructors in referencing across classical literature, the table below maps core course topics to the four standard prescribed textbooks:
1. **F&K**: Fitzgerald, Kingsley, & Umans, *Electric Machinery* (7th Ed.)
2. **K&N**: Kothari & Nagrath, *Electric Machines* (5th Ed.)
3. **Sen**: P.C. Sen, *Principles of Electric Machines and Power Electronics* (3rd Ed.)
4. **Bimbhra**: P.S. Bimbhra, *Electrical Machinery* (7th Ed.)

---

## 2.1 Topic-by-Topic Text Comparative Mapping Matrix

| Course Topic | F&K Chapter / Treatment | K&N Chapter / Treatment | Sen Chapter / Treatment | Bimbhra Chapter / Treatment |
| :--- | :--- | :--- | :--- | :--- |
| **Magnetic Circuits & Co-Energy** | Ch. 1: Rigorous state-variable approach using field energy & co-energy. | Ch. 1–2: Engineering approach, heavy focus on B-H curves & air gaps. | Ch. 1: Physical intuitive derivation of force and field energy. | Ch. 1: Detailed mathematical derivation of MMF and force. |
| **DC Machine Construction & Windings** | Ch. 4: Overview of commutator action; concise treatment of windings. | Ch. 7: Extensive step-by-step winding diagrams, lap/wave pitch rules. | Ch. 4: Clear physical diagrams of commutator and armature windings. | Ch. 9: Comprehensive coverage of winding layouts, equalizer rings. |
| **Armature Reaction & Commutation** | Ch. 4: Focuses on flux density distribution & $q$-axis demagnetization. | Ch. 7: Mathematical treatment of $AT_d, AT_c$, reactance voltage. | Ch. 4: Highly visual qualitative explanation of cross-magnetization. | Ch. 9: Complete derivation of $AT_d, AT_c$, interpole design. |
| **DC Speed Control & Starters** | Ch. 4: Solid state drive perspective integrated with basic methods. | Ch. 7: Classical rheostatic, field, and starter circuit design. | Ch. 4: Excellent analytical speed-torque curves and Ward-Leonard. | Ch. 10: Exhaustive step-by-step starter resistor calculations. |
| **DC Machine Testing** | Covered briefly in appendices / exercise problems. | Ch. 7: Detailed Swinburne, Hopkinson, and Retardation test procedures. | Ch. 4: Concise summary of efficiency and loss separation. | Ch. 10: Full step-by-step derivations for Swinburne, Hopkinson, Field's. |
| **1-$\Phi$ Transformer Equivalent Circuit** | Ch. 2: Rigorous derivation from coupled inductor field equations. | Ch. 3: Classic approximate equivalent circuit referral methods. | Ch. 2: Step-by-step phasor diagram construction under various loads. | Ch. 1: Comprehensive treatment of exact/approximate circuits. |
| **OC/SC Testing & Regulation** | Ch. 2: Focuses on per-unit system parameter extraction. | Ch. 3: Practical test procedure, regulation derivations. | Ch. 2: Practical numerical examples with phasor derivations. | Ch. 1: Complete analytical derivations for zero and max regulation. |
| **Auto-Transformers & Sumpner's Test** | Ch. 2: Conductive vs inductive power transfer proof. | Ch. 3: Copper savings derivation and Sumpner's test setup. | Ch. 2: Clear power breakdown diagram for auto-transformers. | Ch. 2: Detailed mathematical proofs for copper savings and Sumpner. |
| **3-$\Phi$ Transformer Connections & Vector Groups** | Ch. 2: Standard connections overview, brief clock convention. | Ch. 3: Detailed clock face notation (`Yd1`, `Yd11`) and phase shifts. | Ch. 2: High-level overview of 3-phase banks. | Ch. 3: Complete vector group diagrams, parallel operation rules. |
| **Scott Connection & Special Connections** | Ch. 2: Problem-based treatment of Scott connection. | Ch. 3: Full phasor proof for 3-phase to 2-phase transformation. | Ch. 2: Clear visual schematic of Teaser and Main transformers. | Ch. 3: Complete voltage/current vector proofs for Scott and V-V. |

---

## 2.2 Pedagogical Notation Differences & Reconciliation

- **Transformation Ratio ($a$ vs $K$)**:
  - *Fitzgerald & Kingsley* and *Sen* define $a = \frac{N_1}{N_2}$ (Primary to Secondary turns ratio).
  - *Bimbhra* and *Kothari & Nagrath* often use $K = \frac{N_2}{N_1} = \frac{1}{a}$ (Transformation factor).
  - **Instructor Directive**: Consistently use $a = \frac{N_1}{N_2}$ throughout lectures to avoid per-unit inversion errors.

- **Armature Back EMF ($E_b$ vs $E_a$)**:
  - *F&K* uses $E_a$ for generated EMF in both motors and generators.
  - *Indian classical literature (Bimbhra, K&N)* uses $E_g$ for generators and $E_b$ (Back EMF) for motors.
  - **Instructor Directive**: Emphasize that $E_b$ is physically identical to $E_g$, representing counter-EMF opposing applied voltage $V$.

---

# SECTION 3: Student Misconceptions & Pedagogical Strategies

---

## Misconception 1: Armature Reaction Direction & MNA Shift
- **Diagnostic Question**: *In a DC motor, does the Magnetic Neutral Axis (MNA) shift forward in the direction of rotation, just like in a DC generator?*
- **Incorrect Student Reasoning**: "Armature reaction always distorts flux in the direction of rotor rotation."
- **Correct Physical Explanation**: In a **generator**, armature current flows in the direction of induced EMF, causing cross-magnetizing flux to crowd into the trailing pole tips, shifting MNA **forward** (with rotation). In a **motor**, armature current flows against back EMF ($E_b$), causing cross-magnetizing flux to crowd into the leading pole tips, shifting MNA **backward** (against rotation).
- **Pedagogical Strategy**: Draw side-by-side flux overlay diagrams on the blackboard. Apply the Right-Hand Rule for generators and Left-Hand Rule for motors to explicitly demonstrate opposing current directions for the same direction of rotation.

---

## Misconception 2: Back EMF vs. Applied Terminal Voltage in Motors
- **Diagnostic Question**: *Why does a DC motor draw MORE current when heavy mechanical load is suddenly applied to its shaft?*
- **Incorrect Student Reasoning**: "When load increases, the motor needs more voltage, so it draws more current."
- **Correct Physical Explanation**: Increasing mechanical load slows down the rotor ($\omega_m \downarrow$). Since Back EMF $E_b = K_a \Phi \omega_m$, $E_b$ decreases. The armature current $I_a = \frac{V - E_b}{R_a}$ increases sharply because $V - E_b$ expands, developing higher electromagnetic torque $T_e = K_a \Phi I_a$ to match the new load.
- **Pedagogical Strategy**: Emphasize $E_b$ as an automatic self-regulating governor. Present numerical examples showing how a $2\%$ drop in speed produces a $50\%$ increase in armature current due to the small value of $R_a$.

---

## Misconception 3: Transformer kVA Rating vs. kW Rating
- **Diagnostic Question**: *Why are transformers rated in kVA (Apparent Power) rather than kW (Real Power)?*
- **Incorrect Student Reasoning**: "Because transformers don't perform work, so power cannot be measured in Watts."
- **Correct Physical Explanation**: Transformer losses depend independently on voltage and current: core loss $P_i \propto V^2$ (heating limit of magnetic core) and copper loss $P_{cu} \propto I^2$ (heating limit of conductors). Total temperature rise depends on $V \times I$ (kVA), completely independent of load power factor $\cos\phi$.
- **Pedagogical Strategy**: Show that a transformer operating at zero power factor ($\cos\phi = 0$) carries full rated current and experiences $100\%$ full-load heating, despite delivering $0\text{ kW}$ output.

---

## Misconception 4: Phase Shift in Vector Groups (`Yd1` vs `Yd11`)
- **Diagnostic Question**: *Does `Yd1` mean the low-voltage delta side LEADS or LAGS the high-voltage wye side by $30^\circ$?*
- **Incorrect Student Reasoning**: "`1` means $+30^\circ$ leading because 1 is positive."
- **Correct Physical Explanation**: Vector groups use a clock face where 12 o'clock ($0^\circ$) is the reference HV vector. Clock hands rotate counter-clockwise, so hour 1 is $30^\circ$ **behind** 12 o'clock (lagging). Thus, `Yd1` means LV line voltage **lags** HV line voltage by $30^\circ$ ($-30^\circ$). `Yd11` represents hour 11, which is $30^\circ$ **ahead** of 12 o'clock ($+30^\circ$ leading).
- **Pedagogical Strategy**: Draw a large clock face on the board. Mark 12, 1, and 11 o'clock with explicit angles ($0^\circ, -30^\circ, +30^\circ$) and trace vector rotation counter-clockwise.

---

## Misconception 5: Scott Connection Neutral Location
- **Diagnostic Question**: *Is the neutral point of a Scott-connected 3-phase system located at the junction D of the Main and Teaser transformers?*
- **Incorrect Student Reasoning**: "Yes, junction D is at the midpoint of the Main transformer, so it must be the neutral."
- **Correct Physical Explanation**: Point D is at $50\%$ of the Main transformer winding, but it is NOT the 3-phase neutral point $N$. The true electrical neutral point $N$ divides the Teaser winding in a $1:2$ ratio from D: $V_{DN} = \frac{1}{3} V_{DA} = \frac{1}{3} (0.866 V_L) = 0.288 V_L$, placing $N$ at $28.9\%$ from D and $57.7\%$ from line terminal A along the Teaser primary.
- **Pedagogical Strategy**: Draw the geometric centroid of an equilateral voltage triangle $\Delta ABC$ and show mathematically that centroid $N$ lies one-third of the altitude up from base $BC$.

---

## Misconception 6: Auto-Transformer Power Transfer Mechanics
- **Diagnostic Question**: *Does an auto-transformer transfer all of its power through electromagnetic induction like a standard two-winding transformer?*
- **Incorrect Student Reasoning**: "Yes, because it uses magnetic flux in a core."
- **Correct Physical Explanation**: An auto-transformer transfers power through two distinct mechanisms: **conductive transfer** (via direct electrical connection between primary and secondary turns) and **inductive transfer** (via core flux coupling). Conductive power fraction is $K = \frac{V_2}{V_1}$, while inductive power fraction is $(1-K)$.
- **Pedagogical Strategy**: Trace current vectors in the common winding section ($I_2 - I_1$) on the board, demonstrating that when $K \to 1$, common winding current drops to zero, yielding $100\%$ conductive power transfer.

---

## Misconception 7: Individual Unit Power Factors in Open-Delta (V-V) Banks
- **Diagnostic Question**: *When an Open-Delta bank supplies a balanced 3-phase load at unity power factor ($\cos\phi = 1.0$), do both individual transformers operate at unity power factor?*
- **Incorrect Student Reasoning**: "Yes, if the 3-phase load is at unity power factor, all transformers operate at unity power factor."
- **Correct Physical Explanation**: In V-V connection, line currents are shifted relative to phase voltages by $30^\circ$. Even at unity load power factor ($\phi = 0^\circ$), Transformer 1 operates at power factor $\cos(0^\circ - 30^\circ) = 0.866$ (leading), and Transformer 2 operates at $\cos(0^\circ + 30^\circ) = 0.866$ (lagging).
- **Pedagogical Strategy**: Construct line-to-line voltage and line current phasor diagrams for the V-V topology, highlighting the inherent $\pm 30^\circ$ phase displacement.

---

## Misconception 8: Reactance Voltage during Commutation
- **Diagnostic Question**: *Does reactance voltage $V_r$ appear across the main brushes during steady-state DC machine operation?*
- **Incorrect Student Reasoning**: "Yes, reactance voltage is the internal resistance drop across the brushes."
- **Correct Physical Explanation**: Reactance voltage $V_r = L_c \frac{2 I_c}{T_c}$ is a dynamically induced transient $L \frac{di}{dt}$ voltage produced strictly inside armature coils undergoing current reversal during commutation. It does not exist in non-commutating coils or as a steady-state brush contact drop.
- **Pedagogical Strategy**: Distinguish between static non-linear brush contact voltage drop ($\sim 2\text{ V}$ total) and dynamic inductive reactance voltage in short-circuited coil loops.

---

# SECTION 4: Question Bank with Complete Step-by-Step Solutions

---

## Part A: Conceptual & Theoretical Short Answer Questions

### Q1. Explain why equalizer rings are necessary in lap-wound DC armatures but not in wave-wound armatures.
**Full Solution**:
In lap-wound armatures, the number of parallel paths $A$ equals the number of poles $P$. Due to manufacturing tolerances, mechanical wear in bearings, or magnetic asymmetry, air-gap flux density under different poles varies slightly. Consequently, induced EMFs in parallel paths become unequal ($E_1 \neq E_2$). This voltage difference drives heavy internal circulating currents through armature conductors and carbon brushes, causing excessive brush sparking and heating. **Equalizer rings** (low-resistance copper bands) permanently connect points of equal potential (separated by two pole pitches $\frac{2 Z}{P}$), providing a low-resistance internal path for circulating currents that bypasses the brushes. In wave-wound armatures, $A = 2$ regardless of pole count, and each parallel path consists of conductors distributed uniformly under ALL poles in series. Air-gap asymmetries average out equally across both paths, eliminating voltage imbalance and making equalizer rings unnecessary.

---

### Q2. Distinguish between Geometric Neutral Axis (GNA) and Magnetic Neutral Axis (MNA). How does brush placement affect commutation?
**Full Solution**:
- **Geometric Neutral Axis (GNA)**: The physical axis perpendicular to the main field pole axis ($d$-axis), bisecting the spatial geometry between main poles. It remains stationary regardless of machine load.
- **Magnetic Neutral Axis (MNA)**: The plane perpendicular to the resultant magnetic flux lines in the air gap, where net flux density $B = 0$ and induced armature EMF is zero.
- **Effect on Commutation**: To achieve sparkless commutation, brushes must be placed at the MNA so that short-circuited coils undergo commutation at the exact moment their induced EMF is zero. Under load, armature reaction shifts MNA away from GNA (forward in generators, backward in motors). If brushes remain fixed at GNA, coils are short-circuited while cutting active magnetic flux, inducing large circulating currents and severe sparking across commutator segments.

---

### Q3. Why is the efficiency of a transformer maximum when variable copper loss equals constant core loss?
**Full Solution**:
Transformer efficiency is given by:

$$\eta = \frac{x S \cos\phi}{x S \cos\phi + P_i + x^2 P_{cu,fl}}$$

To find load fraction $x$ that maximizes efficiency, we differentiate $\eta$ with respect to $x$ and equate to zero:

$$\frac{d\eta}{dx} = \frac{S \cos\phi (x S \cos\phi + P_i + x^2 P_{cu,fl}) - x S \cos\phi (S \cos\phi + 2x P_{cu,fl})}{(x S \cos\phi + P_i + x^2 P_{cu,fl})^2} = 0$$

Equating the numerator to zero:

$$x S \cos\phi (S \cos\phi) + P_i S \cos\phi + x^2 P_{cu,fl} S \cos\phi - x S \cos\phi (S \cos\phi) - 2 x^2 P_{cu,fl} S \cos\phi = 0$$

$$P_i S \cos\phi - x^2 P_{cu,fl} S \cos\phi = 0 \implies P_i = x^2 P_{cu,fl}$$

Since $P_i$ is constant core loss and $x^2 P_{cu,fl}$ is variable copper loss at load fraction $x$, efficiency reaches maximum when **Variable Copper Loss = Constant Core Loss**.

---

### Q4. Derive the saving of copper in an auto-transformer compared to a two-winding transformer of the same rating.
**Full Solution**:
Conductor copper volume (and weight $W$) is proportional to total ampere-turns ($N \cdot I$).
- For a **Two-Winding Transformer**:

  $$W_{2-wdg} \propto N_1 I_1 + N_2 I_2$$

  Since $N_1 I_1 = N_2 I_2$:

  $$W_{2-wdg} = k (2 N_1 I_1)$$

- For an **Auto-Transformer** (voltage ratio $K = \frac{V_2}{V_1} = \frac{N_2}{N_1} < 1$):
  - Section AB ($N_1 - N_2$ turns) carries current $I_1$.
  - Section BC ($N_2$ turns) carries current $(I_2 - I_1)$.

  $$W_{auto} \propto (N_1 - N_2) I_1 + N_2 (I_2 - I_1) = N_1 I_1 - N_2 I_1 + N_2 I_2 - N_2 I_1$$

  Substitute $N_2 I_2 = N_1 I_1$:

  $$W_{auto} \propto 2 N_1 I_1 - 2 N_2 I_1 = k \cdot 2 N_1 I_1 \left(1 - \frac{N_2}{N_1}\right) = W_{2-wdg} (1 - K)$$

Thus, copper weight in an auto-transformer is $W_{auto} = (1 - K) W_{2-wdg}$, and the copper saving is:

$$\Delta W_{cu} = W_{2-wdg} - W_{auto} = K \cdot W_{2-wdg}$$

---

### Q5. Explain why a 4-point starter is preferred over a 3-point starter for speed control of DC shunt motors above base speed.
**Full Solution**:
In a **3-point starter**, the No-Volt Release (NVR) coil is connected in series with the shunt field winding. During speed control above base speed, a field rheostat increases resistance to reduce shunt field current $I_f$. When $I_f$ drops significantly, the electromagnetic holding force of the NVR coil weakens. If $I_f$ drops below the holding threshold, the spring-loaded starter handle snaps back to OFF, causing false operational trips.
In a **4-point starter**, the NVR coil is disconnected from the shunt field circuit and connected directly across supply lines through an independent current-limiting resistor $R_{nvr}$. Consequently, NVR holding current remains completely independent of field rheostat adjustments, permitting wide speed control above base speed without accidental tripping.

---

### Q6. What is the purpose of tertiary windings in 3-phase star-star (Y-Y) transformers?
**Full Solution**:
Tertiary windings (connected in closed Delta) serve three major purposes in Y-Y transformers:
1. **Suppression of 3rd Harmonic Voltages**: Non-linear core saturation induces $3^{rd}$ harmonic flux components. In ungrounded Y-Y connections, $3^{rd}$ harmonic currents cannot flow, causing severe line-to-neutral voltage distortion. A closed delta tertiary provides a low-impedance circulating path for triplen harmonic currents ($I_{h3}$), restoring sinusoidal phase voltages.
2. **Neutral Stabilization**: Under unbalanced single-phase loads, neutral potential shifts in ungrounded Y-Y systems. The delta tertiary circulates balancing currents to stabilize neutral voltage.
3. **Substation Auxiliary Load Supply**: Supplies local auxiliary equipment (station pumps, fans, lighting) at a secondary lower voltage level.

---

### Q7. Describe the retardation test procedure for separating stray losses in a DC machine.
**Full Solution**:
1. The machine is run up to slightly above rated speed as a motor and then disconnected from supply lines.
2. The rotor decelerates under stored kinetic energy $W_k = \frac{1}{2} J \omega^2$. Speed $N$ vs time $t$ is logged to find decay rate $\left(\frac{dN}{dt}\right)_1$. Rotational loss is $P_L = -J \left(\frac{2\pi}{60}\right)^2 N \left(\frac{dN}{dt}\right)_1$.
3. The test is repeated with a known electrical load $P_{ext}$ connected across the armature, giving a faster decay rate $\left(\frac{dN}{dt}\right)_2$.
4. Moment of inertia $J$ is calculated from:

   $$J = \frac{P_{ext}}{\omega \left[ \left(\frac{d\omega}{dt}\right)_2 - \left(\frac{d\omega}{dt}\right)_1 \right]}$$

5. Mechanical losses (friction/windage) are separated from core losses by repeating the no-load retardation decay with the field winding completely de-energized ($I_f = 0$).

---

### Q8. Why does an Open-Delta (V-V) bank deliver only $57.7\%$ of the capacity of a closed Delta-Delta bank?
**Full Solution**:
In a closed $\Delta-\Delta$ bank of 3 single-phase transformers of capacity $S_{unit}$:

$$S_{\Delta\Delta} = 3 \cdot S_{unit}$$

When one unit is removed (V-V bank), phase current equals line current ($I_{phase} = I_L$). Total 3-phase capacity becomes:

$$S_{VV} = \sqrt{3} \cdot V_L \cdot I_L = \sqrt{3} \cdot V_L \cdot I_{phase} = \sqrt{3} \cdot S_{unit}$$

The capacity ratio is:

$$\frac{S_{VV}}{S_{\Delta\Delta}} = \frac{\sqrt{3} S_{unit}}{3 S_{unit}} = \frac{1}{\sqrt{3}} \approx 0.577 \quad (57.7\%)$$

---

### Q9. Explain the physical mechanism of commutation in DC machines and define reactance voltage.
**Full Solution**:
Commutation is the process where current in an armature coil reverses direction from $+I_c$ to $-I_c$ during the time interval $T_c$ while its commutator segments pass under a carbon brush. Because the coil possesses self-inductance $L_c$, rapid current reversal induces a counter-EMF called **Reactance Voltage ($V_r$)**:

$$V_r = L_{comm} \frac{d i}{dt} = L_{comm} \frac{2 I_c}{T_c}$$

This reactance voltage opposes current reversal, delaying full commutation (**Delayed Commutation**). Consequently, when the commutator segment leaves the brush, unreversed current arcs across the air gap, causing spark degradation of brushes and commutator segments.

---

### Q10. Define All-Day Efficiency and contrast it with Commercial Efficiency for distribution transformers.
**Full Solution**:
Commercial efficiency measures instantaneous power efficiency $\eta = \frac{P_{out}}{P_{in}}$ at a specific load point. **All-Day Efficiency ($\eta_{all-day}$)** measures 24-hour energy efficiency:

$$\eta_{all-day} = \frac{\text{Total Energy Output in 24 Hours (kWh)}}{\text{Total Energy Input in 24 Hours (kWh)}} \times 100\%$$

Distribution transformers remain energized 24 hours a day to feed fluctuating consumer loads. Core loss $P_i$ occurs continuously for 24 hours regardless of load, while copper loss $P_{cu}$ varies with load demand. Distribution transformers are designed with low core loss ($P_i \ll P_{cu,fl}$) so peak efficiency occurs at average partial daily load ($50-70\%$), maximizing 24-hour all-day energy efficiency.

---

## Part B: Derivation & Analytical Questions

### Q11. Rigorously derive the generated EMF equation for a DC generator and explain every variable.
**Full Solution**:
Let:
- $P$ = Number of poles, $\Phi$ = Flux per pole [Wb]
- $Z$ = Total armature conductors, $N$ = Rotational speed [RPM]
- $A$ = Number of parallel paths ($A=P$ for lap, $A=2$ for wave)

1. Flux cut by one conductor in one complete revolution ($t = \frac{60}{N}\text{ sec}$):

   $$\Delta \Phi = P \cdot \Phi \quad [\text{Wb}]$$

2. Average induced EMF per conductor according to Faraday's law:

   $$e_{cond} = \frac{\Delta \Phi}{\Delta t} = \frac{P \cdot \Phi}{\frac{60}{N}} = \frac{\Phi P N}{60} \quad [\text{V}]$$

3. Total conductors $Z$ are split into $A$ parallel paths. Series conductors per path = $\frac{Z}{A}$.
4. Total generated EMF across machine terminals:

   $$E_g = e_{cond} \times \left(\frac{Z}{A}\right) = \frac{\Phi Z N P}{60 A} \quad [\text{V}]$$

5. Expressing in angular velocity $\omega_m = \frac{2 \pi N}{60}$:

   $$E_g = \left(\frac{P Z}{2\pi A}\right) \Phi \omega_m = K_a \Phi \omega_m \quad \text{where } K_a = \frac{P Z}{2\pi A}$$

---

### Q12. Derive the electromagnetic torque equation $T_e = K_a \Phi I_a$ from mechanical and electrical power conservation.
**Full Solution**:
1. Electromagnetic power developed in the armature rotor:

   $$P_e = E_g \cdot I_a \quad [\text{W}]$$

2. Mechanical power developed by rotor torque $T_e$ at angular speed $\omega_m$:

   $$P_m = T_e \cdot \omega_m \quad [\text{W}]$$

3. Assuming a lossless electromechanical power conversion interface ($P_e = P_m$):

   $$E_g \cdot I_a = T_e \cdot \omega_m$$

4. Substitute $E_g = K_a \Phi \omega_m$:

   $$(K_a \Phi \omega_m) I_a = T_e \omega_m$$

5. Canceling angular speed $\omega_m$:

   $$T_e = K_a \Phi I_a = \left(\frac{P Z}{2\pi A}\right) \Phi I_a \quad [\text{N}\cdot\text{m}]$$

---

### Q13. Derive expressions for demagnetizing MMF ($AT_d$) and cross-magnetizing MMF ($AT_c$) per pole due to brush shift.
**Full Solution**:
Let total conductors = $Z$, armature current = $I_a$, paths = $A$, poles = $P$, mechanical brush shift angle = $\theta_m$.
Conductor current $I_c = \frac{I_a}{A}$.

1. Armature conductors lie across $360^\circ$ mechanical. Total armature turns = $\frac{Z}{2}$.
2. Armature turns per pole pair = $\frac{Z}{2P} \implies$ MMF per pole = $\frac{Z I_a}{2 P A}$.
3. Conductors in demagnetizing zone subtend angle $2 \theta_m$ under each pole.
4. Total demagnetizing conductors = $Z \times \left(\frac{2 \theta_m}{360^\circ}\right)$.
5. Demagnetizing turns per pole pair = $\frac{Z}{2} \left(\frac{2 \theta_m}{360^\circ}\right)$.
6. Demagnetizing MMF per pole:

   $$AT_d = \frac{Z \cdot I_a}{A} \left(\frac{2 \theta_m}{360^\circ}\right) \quad [\text{AT/pole}]$$

7. Total armature MMF per pole is $AT_a = \frac{Z I_a}{2 P A}$.
8. Cross-magnetizing MMF per pole $AT_c$:

   $$AT_c = AT_a - AT_d = \frac{Z I_a}{2 P A} - \frac{Z I_a}{A}\left(\frac{2\theta_m}{360^\circ}\right) = \frac{Z I_a}{2 P A}\left(1 - \frac{2 P \theta_m}{180^\circ}\right) \quad [\text{AT/pole}]$$

---

### Q14. Derive the approximate voltage regulation formula for a single-phase transformer and find conditions for zero regulation.
**Full Solution**:
1. Referred secondary phasor voltage equation:

   $$\vec{V}_{20} = \vec{V}_2 + \vec{I}_2 R_{eq2} + j \vec{I}_2 X_{eq2}$$

2. Projecting phasors along reference $\vec{V}_2$ for load phase angle $\phi_2$:

   $$V_{20} = \sqrt{(V_2 + I_2 R_{eq2} \cos\phi_2 \pm I_2 X_{eq2} \sin\phi_2)^2 + (I_2 X_{eq2} \cos\phi_2 \mp I_2 R_{eq2} \sin\phi_2)^2}$$

3. Neglecting quadrature term for small impedance drops:

   $$V_{20} \approx V_2 + I_2 R_{eq2} \cos\phi_2 \pm I_2 X_{eq2} \sin\phi_2$$

4. Voltage drop $\Delta V = V_{20} - V_2 = I_2 R_{eq2} \cos\phi_2 \pm I_2 X_{eq2} \sin\phi_2$.
5. Per-unit Voltage Regulation:

   $$VR = \frac{V_{20} - V_2}{V_{20}} = \frac{I_2 R_{eq2} \cos\phi_2 \pm I_2 X_{eq2} \sin\phi_2}{V_{20}}$$

6. Condition for Zero Regulation ($VR = 0$):

   $$I_2 R_{eq2} \cos\phi_2 - I_2 X_{eq2} \sin\phi_2 = 0 \implies \tan\phi_2 = \frac{R_{eq2}}{X_{eq2}}$$

   Occurs exclusively at **Leading Power Factor** (capacitive load).

---

### Q15. Derive the Teaser transformer primary turns ratio ($86.6\%$) and neutral location in a Scott connection.
**Full Solution**:
1. Line voltages of 3-phase supply: $V_{BC} = V_L \angle 0^\circ$, $V_{AB} = V_L \angle 120^\circ$.
2. Main primary winding connected across $BC$ has voltage $V_{BC} = V_L$.
3. Teaser connected from line A to central tap D ($50\%$ of Main). Voltage across $BD$ is $\vec{V}_{BD} = \frac{V_L}{2} \angle 180^\circ = -\frac{V_L}{2}$.
4. Voltage across Teaser primary ($V_{DA}$):

   $$\vec{V}_{DA} = \vec{V}_{AB} + \vec{V}_{BD} = V_L (-0.5 + j 0.866) - 0.5 V_L = -V_L + j 0.866 V_L$$

   Taking phase relative to $BC$: $V_{DA} = j \frac{\sqrt{3}}{2} V_L = 0.866 V_L \angle 90^\circ$.

5. To equalize 2-phase output secondary voltages ($V_{sM} = V_{sT}$):

   $$\frac{N_{pT}}{N_{pM}} = \frac{V_{DA}}{V_{BC}} = \frac{0.866 V_L}{V_L} = \frac{\sqrt{3}}{2} \approx 0.866 \quad (86.6\%)$$

6. **Neutral Location ($N$)**: The 3-phase neutral $N$ satisfies $V_{AN} = \frac{V_L}{\sqrt{3}}$.
   Since $V_{DA} = \frac{\sqrt{3}}{2} V_L$:

   $$V_{DN} = V_{DA} - V_{AN} = \frac{\sqrt{3}}{2} V_L - \frac{V_L}{\sqrt{3}} = V_L \left(\frac{3 - 2}{2\sqrt{3}}\right) = \frac{V_L}{2\sqrt{3}} = \frac{1}{3} V_{DA}$$

   Thus, neutral point $N$ lies at $\frac{1}{3}$ of the Teaser winding up from tap D ($28.9\%$ from D and $57.7\%$ from line terminal A).

---

## Part C: Solved Numerical Problems

### Q16. [Easy — DC Motor]
A $230\text{ V}$ DC shunt motor has armature resistance $R_a = 0.5\,\Omega$ and field resistance $R_f = 115\,\Omega$. At no-load, it draws $5\text{ A}$ from the line and runs at $1200\text{ RPM}$. Calculate armature current and speed at full-load when line current is $40\text{ A}$. (Assume flux remains constant).

**Full Solution**:
1. Field Current:
   $$I_f = \frac{V}{R_f} = \frac{230}{115} = 2\text{ A}$$
2. No-Load Armature Current:
   $$I_{a0} = I_0 - I_f = 5 - 2 = 3\text{ A}$$
3. No-Load Back EMF:
   $$E_{b0} = V - I_{a0} R_a = 230 - (3 \times 0.5) = 228.5\text{ V}$$
4. Full-Load Armature Current:
   $$I_{a1} = I_1 - I_f = 40 - 2 = 38\text{ A}$$
5. Full-Load Back EMF:
   $$E_{b1} = V - I_{a1} R_a = 230 - (38 \times 0.5) = 230 - 19 = 211\text{ V}$$
6. Speed Calculation ($N \propto E_b$ for constant $\Phi$):
   $$\frac{N_1}{N_0} = \frac{E_{b1}}{E_{b0}} \implies N_1 = 1200 \times \frac{211}{228.5} = 1200 \times 0.9234 = 1108.1\text{ RPM}$$

**Final Boxed Answer**:
$$\text{Full-load Armature Current } I_a = 38\text{ A}, \quad \text{Full-load Speed } N_1 = 1108.1\text{ RPM}$$

---

### Q17. [Medium — Transformer Equivalent Parameters]
A $50\text{ kVA}$, $2400/240\text{ V}$, $50\text{ Hz}$ single-phase transformer gave the following test data:
- **OC Test (LV side)**: $240\text{ V}, 5.4\text{ A}, 180\text{ W}$
- **SC Test (HV side)**: $120\text{ V}, 20.83\text{ A}, 600\text{ W}$
Calculate approximate equivalent circuit parameters referred to primary (HV side) and total efficiency at $75\%$ full load, $0.8$ power factor lagging.

**Full Solution**:
1. Transformation ratio $a = \frac{2400}{240} = 10$.
2. **OC Test Parameters (LV side)**:
   $$\cos\phi_0 = \frac{P_{oc}}{V_{oc} I_{oc}} = \frac{180}{240 \times 5.4} = \frac{180}{1296} = 0.1389$$
   $$I_w = I_{oc} \cos\phi_0 = 5.4 \times 0.1389 = 0.75\text{ A}$$
   $$I_m = \sqrt{I_{oc}^2 - I_w^2} = \sqrt{5.4^2 - 0.75^2} = 5.348\text{ A}$$
   $$R_{0(LV)} = \frac{240}{0.75} = 320\,\Omega \implies R_{0(HV)} = a^2 R_{0(LV)} = 100 \times 320 = 32,000\,\Omega$$
   $$X_{0(LV)} = \frac{240}{5.348} = 44.88\,\Omega \implies X_{0(HV)} = a^2 X_{0(LV)} = 100 \times 44.88 = 4,488\,\Omega$$
3. **SC Test Parameters (HV side)**:
   Rated HV current $I_{1,fl} = \frac{50,000}{2400} = 20.83\text{ A}$. Since $I_{sc} = 20.83\text{ A}$, $P_{cu,fl} = 600\text{ W}$.
   $$R_{eq1} = \frac{P_{sc}}{I_{sc}^2} = \frac{600}{(20.83)^2} = 1.383\,\Omega$$
   $$Z_{eq1} = \frac{V_{sc}}{I_{sc}} = \frac{120}{20.83} = 5.761\,\Omega$$
   $$X_{eq1} = \sqrt{Z_{eq1}^2 - R_{eq1}^2} = \sqrt{(5.761)^2 - (1.383)^2} = 5.592\,\Omega$$
4. **Efficiency at $75\%$ Load ($x = 0.75$), 0.8 PF**:
   $$P_{out} = x \cdot S \cdot \cos\phi = 0.75 \times 50,000 \times 0.8 = 30,000\text{ W}$$
   $$P_{core} = P_{oc} = 180\text{ W}$$
   $$P_{cu}(x) = x^2 P_{cu,fl} = (0.75)^2 \times 600 = 0.5625 \times 600 = 337.5\text{ W}$$
   $$P_{loss} = 180 + 337.5 = 517.5\text{ W}$$
   $$\eta = \frac{30,000}{30,000 + 517.5} = \frac{30,000}{30,517.5} = 0.9830 \implies 98.30\%$$

**Final Boxed Answer**:
$$R_{0(HV)} = 32,000\,\Omega, \quad X_{0(HV)} = 4,488\,\Omega, \quad R_{eq1} = 1.383\,\Omega, \quad X_{eq1} = 5.592\,\Omega, \quad \eta_{75\%} = 98.30\%$$

---

### Q18. [Advanced — Scott Connection Transformer Design]
A 3-phase $11\text{ kV}$ line feeds a balanced 2-phase furnace load of $1200\text{ kW}$ at $660\text{ V}$, $0.85$ power factor lagging via Scott-connected transformers. Calculate:
1. Secondary current in each phase ($I_{sM}, I_{sT}$).
2. Primary line currents drawn from the 3-phase supply ($I_A, I_B, I_C$).

**Full Solution**:
1. **Secondary Current per Phase**:
   $V_s = 660\text{ V}$, $P_s = \frac{1200\text{ kW}}{2} = 600\text{ kW} = 600,000\text{ W}$, $\cos\phi = 0.85$.
   $$I_{sM} = I_{sT} = \frac{P_s}{V_s \cos\phi} = \frac{600,000}{660 \times 0.85} = \frac{600,000}{561} = 1069.52\text{ A}$$
2. **Transformation Ratios**:
   $V_L = 11,000\text{ V}$.
   Main turns ratio $K_M = \frac{V_s}{V_L} = \frac{660}{11,000} = 0.06$.
   Teaser turns ratio $K_T = \frac{K_M}{0.866} = \frac{0.06}{0.866} = 0.06928$.
3. **Primary Line Current $I_A$ (Teaser Primary Current)**:
   $$I_A = K_T \cdot I_{sT} = 0.06928 \times 1069.52 = 74.10\text{ A}$$
4. **Primary Line Currents $I_B$ and $I_C$**:
   Main primary current component $I_{pM} = K_M \cdot I_{sM} = 0.06 \times 1069.52 = 64.17\text{ A}$.
   $$I_B = \sqrt{I_{pM}^2 + \left(\frac{I_A}{2}\right)^2} = \sqrt{(64.17)^2 + (37.05)^2} = \sqrt{4117.79 + 1372.70} = \sqrt{5490.49} = 74.10\text{ A}$$
   Since the 2-phase load is balanced, 3-phase line currents are perfectly balanced:
   $$I_A = I_B = I_C = 74.10\text{ A}$$

**Final Boxed Answer**:
$$\text{Secondary Currents: } I_{sM} = I_{sT} = 1069.52\text{ A}, \quad \text{3-Phase Line Currents: } I_A = I_B = I_C = 74.10\text{ A}$$

---

### Q19. [Medium — Auto-Transformer Efficiency & Copper Savings]
A $20\text{ kVA}$, $2000/200\text{ V}$ two-winding transformer has full-load efficiency of $97\%$ at unity power factor ($P_i = P_{cu,fl}$). It is reconnected as a $2200/2000\text{ V}$ step-down auto-transformer. Calculate:
1. New kVA rating as an auto-transformer.
2. Efficiency at full-load unity power factor as an auto-transformer.
3. Percentage copper savings.

**Full Solution**:
1. **Full-Load Losses of 2-Winding Transformer**:
   At $\eta = 0.97$ ($97\%$) and unity PF ($P_{out} = 20,000\text{ W}$):
   $$\text{Total Loss } P_{loss} = P_{out} \left(\frac{1}{\eta} - 1\right) = 20,000 \times \left(\frac{1}{0.97} - 1\right) = 618.56\text{ W}$$
   Since $P_i = P_{cu,fl}$:
   $$P_i = P_{cu,fl} = \frac{618.56}{2} = 309.28\text{ W}$$
2. **Auto-Transformer Rating**:
   Auto-transformer primary $V_1 = 2200\text{ V}$, secondary $V_2 = 2000\text{ V}$.
   Transformation ratio $K = \frac{V_2}{V_1} = \frac{2000}{2200} = \frac{10}{11} \approx 0.9091$.
   The common winding handles rated secondary current $I_2 = \frac{20,000\text{ VA}}{200\text{ V}} = 100\text{ A}$.
   New auto-transformer rating $S_{auto}$:
   $$S_{auto} = V_2 \cdot I_2 = 2000\text{ V} \times 100\text{ A} = 200,000\text{ VA} = 200\text{ kVA}$$
   Alternatively: $S_{auto} = \frac{S_{2-wdg}}{1 - K} = \frac{20\text{ kVA}}{1 - 0.9091} = 220\text{ kVA}$ (using HV winding current limit). Standard conservative output rating = $200\text{ kVA}$.
3. **Auto-Transformer Efficiency**:
   At full-load unity power factor ($P_{out} = 200,000\text{ W}$):
   Internal losses remain unchanged ($P_{loss} = 618.56\text{ W}$).
   $$\eta_{auto} = \frac{200,000}{200,000 + 618.56} = \frac{200,000}{200,618.56} = 0.9969 \implies 99.69\%$$
4. **Percentage Copper Savings**:
   $$\text{Saving} = K \times 100\% = \frac{2000}{2200} \times 100\% = 90.91\%$$

**Final Boxed Answer**:
$$S_{auto} = 200\text{ kVA}, \quad \eta_{auto} = 99.69\%, \quad \text{Copper Savings} = 90.91\%$$

---

### Q20. [Advanced — Swinburne Test & Motor/Generator Efficiency]
A $460\text{ V}$ DC shunt motor tested light via Swinburne's method drew line current $I_0 = 6\text{ A}$. Shunt field resistance $R_f = 230\,\Omega$, armature resistance $R_a = 0.1\,\Omega$.
Calculate machine efficiency when:
1. Operating as a motor taking $100\text{ A}$ line current.
2. Operating as a generator delivering $100\text{ A}$ line current.

**Full Solution**:
1. Field Current:
   $$I_f = \frac{V}{R_f} = \frac{460}{230} = 2\text{ A}$$
2. No-load Armature Current:
   $$I_{a0} = I_0 - I_f = 6 - 2 = 4\text{ A}$$
3. Constant Loss ($P_c$):
   $$P_c = V I_0 - I_{a0}^2 R_a = (460 \times 6) - (4^2 \times 0.1) = 2760 - 1.6 = 2758.4\text{ W}$$

4. **Case 1: Motor Mode ($I_L = 100\text{ A}$)**:
   Armature current $I_{am} = I_L - I_f = 100 - 2 = 98\text{ A}$.
   Armature copper loss $P_{cu,am} = I_{am}^2 R_a = (98)^2 \times 0.1 = 960.4\text{ W}$.
   Field copper loss $P_{f} = V I_f = 460 \times 2 = 920\text{ W}$.
   Total motor losses $P_{loss,m} = P_c + P_{cu,am} = 2758.4 + 960.4 = 3718.8\text{ W}$.
   Total power input $P_{in,m} = V I_L = 460 \times 100 = 46,000\text{ W}$.
   $$\eta_m = \frac{P_{in,m} - P_{loss,m}}{P_{in,m}} = \frac{46,000 - 3718.8}{46,000} = \frac{42,281.2}{46,000} = 0.9192 \implies 91.92\%$$

5. **Case 2: Generator Mode ($I_L = 100\text{ A}$)**:
   Armature current $I_{ag} = I_L + I_f = 100 + 2 = 102\text{ A}$.
   Armature copper loss $P_{cu,ag} = I_{ag}^2 R_a = (102)^2 \times 0.1 = 1040.4\text{ W}$.
   Total generator losses $P_{loss,g} = P_c + P_{cu,ag} = 2758.4 + 1040.4 = 3798.8\text{ W}$.
   Power output $P_{out,g} = V I_L = 460 \times 100 = 46,000\text{ W}$.
   Power input $P_{in,g} = P_{out,g} + P_{loss,g} = 46,000 + 3798.8 = 49,798.8\text{ W}$.
   $$\eta_g = \frac{P_{out,g}}{P_{in,g}} = \frac{46,000}{49,798.8} = 0.9237 \implies 92.37\%$$

**Final Boxed Answer**:
$$\text{Motor Efficiency } \eta_m = 91.92\%, \quad \text{Generator Efficiency } \eta_g = 92.37\%$$

---

*End of EE2021 Teacher's Guide.*
