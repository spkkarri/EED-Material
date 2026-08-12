# EE2051: AC ROTATING MACHINES — TEACHER'S GUIDE & INSTRUCTOR MANUAL

---

## PART 1: 30-LECTURE CURRICULUM SYLLABUS & LESSON PLAN

| Lecture | Topic / Title | Learning Objectives | Teaching Strategy & Blackboard Plan | Suggested Homework / Quiz Question |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | **Introduction to AC Rotating Machines & Constructional Overview** | Differentiate static vs rotating magnetic fields; compare squirrel cage vs slip ring rotor designs. | Physical rotor samples/3D models, compare rotor slot skewing benefits on BB. | Explain 3 physical reasons why rotor slots in SCIM are skewed. |
| **L02** | **Production of Rotating Magnetic Field (RMF)** | Derive spatial flux equations and mathematically prove RMF magnitude $1.5\Phi_m$ and speed $\omega_s$. | Vector addition at $t=0, T/6, T/3$ on BB; trigonometric identity steps. | Derive net flux vector angle $\theta(t)$ if Phase B coil connection is inverted. |
| **L03** | **Slip Concept, Rotor Frequency, & Rotor EMF** | Define slip $s$; derive expressions for $f_r = sf$, $E_{2s} = s E_2$, $X_{2s} = s X_2$. | Draw rotor block diagram showing frequency shift from stator to rotor. | Calculate rotor induced frequency and rotor speed for a 6-pole, 60 Hz motor at $s=0.03$. |
| **L04** | **Stator-Referred Equivalent Circuit of 3-Phase IM** | Develop exact and approximate per-phase equivalent circuits; define mechanical load resistance $R_L'$. | Step-by-step impedance transformations from rotor to stator side. | Derive $R_L' = R_2'(1-s)/s$ starting from rotor input power $P_{ag}$. |
| **L05** | **Power Flow Diagram & Rotor Power Ratio** | Establish power conversion chain: $P_{in} \to P_{cu1} \to P_{core} \to P_{ag} \to P_{cu2} \to P_{mech} \to P_{shaft}$. | Multi-stage Sankey power flow diagram on BB. | Prove $P_{ag} : P_{cu2} : P_{mech} = 1 : s : (1-s)$. |
| **L06** | **Derivation of Torque-Slip Equation** | Derive $T_e(s)$ using approximate equivalent circuit parameters. | Plot full $T-s$ curve showing motoring, generating, and plugging regions. | Under what condition does an IM operate as an induction generator? |
| **L07** | **Maximum Torque ($T_{max}$) & Maximum Slip ($s_{mT}$) Derivation** | Derive $s_{mT} = \frac{R_2'}{\sqrt{R_1^2 + X_{eq}^2}}$ and breakdown torque expression. | Maxima/minima calculus derivation on BB; emphasize independence of $T_{max}$ on $R_2'$. | How does adding external rotor resistance affect $T_{max}$ and $s_{mT}$? |
| **L08** | **No-Load & Blocked Rotor Tests** | Conduct parameter extraction procedures; calculate $R_c, X_m, R_{eq}, X_{eq}$. | Circuit diagram of 2-wattmeter test setup; step-by-step numerical extraction formulas. | Given test data, extract $X_1$ and $X_2'$ using NEMA Design B proportions. |
| **L09** | **Circle Diagram Construction & Performance Analysis** | Construct circle diagram from test data; extract $P_{out}, T_e, \eta, s$ visually. | Step-by-step ruler and compass geometric plotting on BB grid. | How is maximum output power located geometrically on a circle diagram? |
| **L10** | **Starting Methods for 3-Phase IM** | Derive torque and line current ratios for DOL, Star-Delta, Auto-transformer, Rotor Resistor. | Draw switching contactor schematics for Star-Delta and Auto-transformer starters. | Compare line starting current of Star-Delta starter vs Auto-transformer at 58% tap. |
| **L11** | **Speed Control of 3-Phase IM** | Analyze V/f control, pole-changing, rotor resistance, Static Kramer slip recovery. | Block diagrams of VFD inverter and Static Kramer drive system. | Why must $V/f$ ratio be kept constant below rated frequency? |
| **L12** | **Electric Braking Techniques** | Derive slip and torque characteristics for Plugging, Dynamic, and Regenerative braking. | Torque-speed curves in 2nd and 4th quadrants. | Calculate slip at instant of plugging initiation for a motor running at $s=0.05$. |
| **L13** | **Synchronous Generator Construction & Winding Factors** | Contrast cylindrical vs salient pole rotors; derive pitch factor $K_p$ and distribution factor $K_d$. | Drawing pole shoe profiles; phasor polygon construction for $K_d$. | Calculate pitch factor $K_p$ for a stator winding short-pitched by 2 slots (18 slots/pole). |
| **L14** | **EMF Equation & Armature Reaction in Alternators** | Derive $E_{rms} = 4.44 K_p K_d f \Phi T_{ph}$; analyze armature reaction at UPF, lag, lead PF. | Spatial MMF vector diagrams showing field flux and armature flux displacement. | Explain why armature reaction is purely demagnetizing at 0 zero power factor lagging. |
| **L15** | **Phasor Diagrams & Voltage Regulation by EMF Method** | Construct cylindrical rotor phasor diagrams; calculate regulation via $Z_s = E_{oc}/I_{sc}$. | Step-by-step vector addition of $V_t, I_a R_a, j I_a X_s$ on BB. | Why does the EMF method yield a pessimistic value of voltage regulation? |
| **L16** | **MMF Method & ZPF / Potier Triangle Method** | Apply MMF vector addition; construct Potier triangle to separate $X_l$ and $F_{ar}$. | Draw OCC/ZPF curves on BB; geometric construction of Potier triangle $ABQP$. | Detail the 5 steps to find armature leakage reactance $X_l$ from Potier triangle. |
| **L17** | **Short Circuit Ratio (SCR) & Machine Sizing** | Define $\text{SCR} = I_{f1}/I_{f2}$; correlate SCR with air-gap thickness and stability. | Plot OCC/SCC curves showing $I_{f1}$ and $I_{f2}$ points clearly. | Why do hydroelectric generators have higher SCR values than steam turbo-alternators? |
| **L18** | **Parallel Operation & Synchronizing Procedures** | Formulate 4 conditions for synchronization; detail Dark/Bright lamp and Synchroscope methods. | Circuit schematic of alternator connected to infinite bus via synchronizing lamps. | What happens if an alternator breaker is closed when its frequency is $51\text{ Hz}$ vs grid $50\text{ Hz}$? |
| **L19** | **Two-Reaction Theory (Blondel's Method)** | Resolve armature current into $I_d$ and $I_q$; explain physical origin of $X_d$ and $X_q$. | Spatial representation of salient pole rotor showing $d$-axis and $q$-axis flux paths. | Prove why $X_d > X_q$ in salient pole machines. |
| **L20** | **Slip Test for $X_d$ and $X_q$ Determination** | Execute slip test protocol; calculate $X_d = V_{max}/I_{min}$ and $X_q = V_{min}/I_{max}$. | Envelope waveform of stator voltage and current during slip test. | Why must the field winding be open-circuited during the slip test? |
| **L21** | **Power-Angle Equation Derivation for Salient Pole Machine** | Derive $P = \frac{3 E_f V_t}{X_d}\sin\delta + \frac{3 V_t^2}{2}\left(\frac{X_d-X_q}{X_d X_q}\right)\sin 2\delta$. | Plot excitation power, reluctance power, and total power curves vs load angle $\delta$. | At what load angle $\delta$ does maximum reluctance power occur? |
| **L22** | **Synchronous Motor Operating Principle & Non-Self-Starting** | Explain torque reversal within half-cycle; detail damper winding starting mechanism. | Diagram showing stator RMF rotation vs rotor pole position at $t=0$ and $t=T/2$. | Why does a synchronous motor draw heavy current if it falls out of step? |
| **L23** | **Synchronous Motor Phasor Diagrams & Excitation Control** | Construct motor phasor diagrams for under, normal, and over-excitation conditions. | Vector subtraction $\vec{E}_b = \vec{V}_t - \vec{I}_a Z_s$ for varying $E_b$. | Show vectorially why an over-excited synchronous motor draws leading current. |
| **L24** | **V-Curves & Inverted V-Curves Derivation** | Derive $I_a$ vs $I_f$ curves at constant power; derive $\cos\phi$ vs $I_f$ curves. | Overlay multiple V-curves for $0\%, 50\%, 100\%$ mechanical shaft loads. | Prove that minimum stator current occurs at Unity Power Factor. |
| **L25** | **Synchronous Condenser & PMSM Principles** | Applications of un-loaded over-excited synchronous motor; overview of PMSM construction. | Factory power factor correction single-line diagram. | Calculate required kVAR rating of synchronous condenser to boost plant PF from 0.7 to 0.95. |
| **L26** | **Single-Phase Induction Motors & Double Revolving Field Theory** | Resolve pulsating flux $B_m\cos\theta\cos\omega t$ into forward $B_f$ and backward $B_b$ fields. | Vector diagram of two counter-rotating flux vectors of magnitude $0.5 B_m$. | Show mathematically that forward slip $s_f = s$ and backward slip $s_b = 2 - s$. |
| **L27** | **Single-Phase IM Equivalent Circuit Derivation** | Develop $Z_f$ and $Z_b$ parallel branch networks; derive net torque $T_e = \frac{I_1^2}{\omega_s}(R_f - R_b)$. | Full per-phase equivalent circuit diagram based on double revolving field theory. | Calculate forward and backward rotor resistance at standstill ($s=1.0$). |
| **L28** | **No-Load & Blocked Rotor Tests for 1-Phase IM** | Parameter determination protocol for $R_1, X_1, R_2', X_2', X_m$. | Equivalent circuits under NL ($s \approx 0$) and BR ($s=1.0$) conditions. | Why can $R_b$ be approximated as $R_2'/4$ under no-load test conditions? |
| **L29** | **Starting Methods for Single-Phase IM** | Analyze Split-phase, Capacitor-start, Capacitor-run, Shaded-pole motors. | Torque-speed curves overlay for all 4 types; phase angle phasor diagrams. | Explain the role of the centrifugal switch in a capacitor-start motor. |
| **L30** | **Comprehensive Course Review & Problem Solving Session** | Review core derivations, machine comparative metrics, exam problem solving patterns. | Comparative summary matrix on BB covering all 4 machine families. | Synthesize operational differences between IM, Synchronous Machine, and 1-Phase IM. |

---

## PART 2: TEXTBOOK SYNTHESIS & INSTRUCTOR MAPPING GUIDE

### Comparative Matrix of Standard Reference Textbooks

| Feature / Metric | Dr. P.S. Bimbhra (*Electrical Machinery*) | Charles I. Hubert (*Electric Machines*) | Stephen J. Chapman (*Electric Machinery Fundamentals*) | Fitzgerald, Kingsley & Umans (*Electric Machinery*) | M.G. Say (*Performance & Design of AC Machines*) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Pedagogical Focus** | Rigorous mathematical derivations, extensive Indian university exam problems. | Practical industrial control, operation, and troubleshooting focus. | Intuitive physical conceptual explanations, MATLAB integration, clean diagrams. | Rigorous generalized machine theory, magnetic field physics, calculus foundation. | Classical design fundamentals, deep electromagnetic field geometry. |
| **Notation for EMF** | $E_1, E_2, E_f$ | $E_A, E_g$ | $E_A$ | $E_{a}$ | $E, E_o$ |
| **Notation for Reactance** | $X_1, X_2', X_s, X_d, X_q$ | $X_{ls}, X_{lr}, X_s$ | $X_M, X_S, X_d, X_q$ | $X_{ls}, X_{al}, X_d, X_q$ | $x, x_a, x_d, x_q$ |
| **Induction Motor Equivalent Circuit** | Approximate & Exact referred to stator. | Exact referred to stator & rotor. | Stator referred exact model. | Generalized air-gap transformer model. | Circle diagram centered design circuit. |
| **Synchronous Regulation** | EMF, MMF, ZPF, ASA detailed step-by-step. | Focus on percent regulation curves. | Focus on $X_s$ and phasor diagrams. | Deep field MMF and saturation treatment. | Classical Potier and Blondel analysis. |
| **Best Used For** | Core derivation lectures & exam numericals. | Applied industrial case studies & control. | Introductory lectures & visual intuitive understanding. | Advanced graduate level conceptual depth. | Advanced machine design and field theory. |

---

### Topic-by-Topic Reading Assignment Mapping

```
 ┌─────────────────────────────┬─────────────────────────────┬─────────────────────────────┐
 │ Topic                       │ Primary Textbook Reading    │ Secondary Reference Reading │
 ├─────────────────────────────┼─────────────────────────────┼─────────────────────────────┤
 │ 3-Phase IM RMF & Equivalent │ Bimbhra: Ch. 8, Sec 8.1-8.8 │ Chapman: Ch. 7, Sec 7.1-7.5 │
 │ 3-Phase IM Torque & Tests   │ Bimbhra: Ch. 8, Sec 8.9-8.15│ Hubert: Ch. 4, Sec 4.1-4.8  │
 │ Synchronous Gen Construction│ Bimbhra: Ch. 5, Sec 5.1-5.6 │ Fitzgerald: Ch. 5, Sec 5.1  │
 │ Voltage Regulation (ZPF)    │ Bimbhra: Ch. 5, Sec 5.14-5.20│ M.G. Say: Ch. 10, Sec 10.4  │
 │ Two-Reaction Theory (Slip)  │ Bimbhra: Ch. 6, Sec 6.1-6.7 │ Fitzgerald: Ch. 6, Sec 6.1  │
 │ Synchronous Motor V-Curves  │ Bimbhra: Ch. 7, Sec 7.1-7.6 │ Chapman: Ch. 6, Sec 6.1-6.6 │
 │ 1-Phase Double Revolving    │ Bimbhra: Ch. 9, Sec 9.1-9.5 │ Hubert: Ch. 8, Sec 8.1-8.5  │
 └─────────────────────────────┴─────────────────────────────┴─────────────────────────────┘
```

---

## PART 3: COMMON STUDENT MISCONCEPTIONS & PEDAGOGICAL STRATEGIES

```mermaid
graph TD
    M1["Misconception 1: Slip=0 means motor runs fastest & best"] --> S1["Strategy: Demonstrate zero relative motion -> Zero EMF -> Zero Torque"]
    M2["Misconception 2: Max Torque increases with Rotor Resistance R2"] --> S2["Strategy: Show calculus derivation - R2 shifts smT but Tmax magnitude is constant!"]
    M3["Misconception 3: Over-excited Synchronous Motor generates more mechanical power"] --> S3["Strategy: Clarify mechanical power depends ONLY on shaft load; excitation controls reactive power Q"]
    M4["Misconception 4: Single-Phase IM has low starting torque"] --> S4["Strategy: Emphasize starting torque is ABSOLUTELY ZERO (Tf = Tb) until phase split is introduced"]
```

| Misconception | Root Cause of Confusion | Pedagogical Strategy / Counter-Demonstration |
| :--- | :--- | :--- |
| **1. "At $s = 0$, the motor delivers maximum speed and power."** | Confusion between synchronous speed $N_s$ and operational motor speed $N$. | **Counter-Proof**: Show that at $s = 0$, $N = N_s$. The relative speed between air-gap flux and rotor conductors is $(N_s - N_s) = 0$. By Faraday's Law, induced EMF $E_2 = 0$, current $I_2 = 0$, and torque $T_e = 0$. A motor at $s=0$ produces ZERO torque! |
| **2. "Adding rotor resistance $R_2$ increases the maximum torque $T_{max}$."** | Observing that $R_{ext}$ increases *starting torque*, students assume $T_{max}$ itself increases. | **Mathematical Proof**: Refer to derived formula $T_{max} = \frac{3}{2\omega_s}\frac{V_1^2}{R_1 + \sqrt{R_1^2 + X_{eq}^2}}$. Point out that $R_2'$ appears ONLY in the slip term $s_{mT} = \frac{R_2'}{X_{eq}}$, NOT in $T_{max}$. Show animated BB graphs where peak stays fixed while moving toward $s=1$. |
| **3. "Over-exciting a synchronous motor makes it produce more mechanical shaft power."** | Assuming higher field current increases active power output. | **Phasor Alignment**: Clarify that active mechanical power $P = 3 V I \cos\phi$ is dictated SOLELY by the mechanical load attached to the shaft. Increasing $I_f$ increases counter-EMF $E_b$, which shifts the armature current vector to lead the voltage, supplying reactive kVAR to the grid without changing active kW! |
| **4. "Armature reaction at zero power factor lagging distorts the field flux waveform."** | Equating armature reaction always with spatial field distortion (cross-magnetization). | **Vector Analysis**: At UPF, armature current peaks when conductors are directly under pole faces (cross-magnetizing). At 0 PF lagging, current lags voltage by $90^\circ$, so armature flux directly opposes the main pole flux (purely demagnetizing, no distortion). |
| **5. "Reluctance torque in salient pole alternators requires field excitation $I_f$."** | Assuming all electrical torque requires a rotor magnetic field. | **Reluctance Physics**: Reluctance torque arises because the rotor iron seeks alignment with the minimum reluctance path ($d$-axis). Show equation $P_{rel} \propto \frac{X_d - X_q}{X_d X_q} \sin 2\delta$, which has NO $E_f$ term! It functions purely due to spatial saliency. |
| **6. "Single-phase induction motor has low starting torque."** | Conflating weak starting torque with zero starting torque. | **Double Revolving Field Proof**: Prove $T_{net} = T_f - T_b = 0$ at $s=1.0$. Emphasize that unassisted 1-phase IM does not have "low" starting torque — it has **EXACTLY ZERO** starting torque and cannot start at all without auxiliary windings. |

---

## PART 4: COMPREHENSIVE QUESTION BANK WITH COMPLETE SOLUTIONS

### SECTION A: SHORT-ANSWER CONCEPTUAL QUESTIONS (15 QUESTIONS)

#### Q1. Why can an induction motor never run at synchronous speed?
**Answer**: If the rotor runs at synchronous speed ($N = N_s$), the relative speed between the rotating magnetic field and rotor conductors becomes zero. Consequently, no rate of change of flux linkages occurs ($\frac{d\Phi}{dt} = 0$), inducing zero rotor EMF ($E_2 = 0$) and zero rotor current. Hence, zero electromagnetic torque is produced, and friction/windage losses cause the rotor to immediately slow down below $N_s$.

#### Q2. What is the physical significance of skewing rotor slots in a squirrel-cage induction motor?
**Answer**:
1. Eliminates **cogging** (magnetic locking between stator and rotor teeth).
2. Reduces **crawling** (stable running at $1/7$-th synchronous speed caused by 7th spatial flux harmonic).
3. Produces a uniform air-gap reluctance, reducing acoustic hum and magnetic noise during operation.
4. Increases voltage transformation ratio stability along conductor length.

#### Q3. Explain why the open-circuit test on a transformer is conducted at rated voltage, while the blocked-rotor test on an induction motor is conducted at reduced voltage.
**Answer**: In a transformer open-circuit test, rated voltage is applied to measure core loss at normal operating flux. In an induction motor blocked-rotor test, the rotor is locked ($s=1.0$). If rated voltage were applied, the motor would draw 5 to 8 times rated current, causing destructive thermal overheating of windings. Reduced voltage is applied to restrict current to rated value.

#### Q4. Why is the efficiency of a slip-ring induction motor lower when speed is controlled by inserting rotor resistance?
**Answer**: Rotor copper loss is proportional to slip ($P_{cu2} = s \cdot P_{ag}$). When speed is reduced by adding external rotor resistance, slip $s$ increases significantly. The fractional slip power $s P_{ag}$ is dissipated entirely as thermal heat in the external resistors, drastically dropping electrical efficiency $\eta \approx (1-s)$.

#### Q5. Distinguish between cylindrical and salient-pole rotors in alternators based on their speed and prime movers.
**Answer**:
* **Cylindrical Rotors**: 2 or 4 poles, smooth rotor surface, high mechanical strength. Driven at high speeds (1500–3000 RPM) by steam or gas turbines (Turbo-alternators).
* **Salient Pole Rotors**: Large number of projecting poles (8 to 80+), short axial length, large diameter. Driven at low speeds (100–750 RPM) by hydraulic turbines or diesel engines.

#### Q6. What is pitch factor ($K_p$) and why are alternator stator windings short-pitched?
**Answer**: Pitch factor $K_p = \cos(\epsilon/2)$ is the ratio of the phasor sum of induced EMFs in a coil to their arithmetic sum. Windings are short-pitched to:
1. Eliminate targeted high-order spatial harmonic EMFs (e.g., 5th harmonic eliminated by pitching short by $180^\circ/5 = 36^\circ$).
2. Produce a clean sinusoidal terminal voltage.
3. Save copper conductor end-turn length.

#### Q7. Define Short Circuit Ratio (SCR) of an alternator. What is its significance?
**Answer**: $\text{SCR} = \frac{I_{f1} \text{ (field current for rated voltage on OCC)}}{I_{f2} \text{ (field current for rated current on SCC)}}$.
A high SCR indicates a larger physical air gap, lower synchronous reactance $X_s$, superior voltage regulation, higher dynamic stability limits under transient faults, but increased size and manufacturing cost.

#### Q8. Why is the EMF method of voltage regulation called pessimistic, while the MMF method is called optimistic?
**Answer**:
* **EMF Method**: Uses the unsaturated synchronous reactance $X_s$ calculated from the air-gap line. It overestimates internal voltage drop under load, resulting in a regulation value higher than actual (pessimistic).
* **MMF Method**: Assumes linear addition of magnetic fields and underestimates the effect of saturation under loaded conditions, yielding a regulation value lower than actual (optimistic).

#### Q9. What is the fundamental principle of Blondel's Two-Reaction Theory?
**Answer**: In salient-pole machines, air-gap reluctance is non-uniform due to projecting poles. Two-reaction theory resolves the armature MMF and current into two perpendicular components: $I_d$ along the direct pole axis (minimum reluctance path, $X_d$) and $I_q$ along the quadrature interpolar axis (maximum reluctance path, $X_q$).

#### Q10. Why is a synchronous motor non-self-starting?
**Answer**: When connected to a 3-phase AC supply, the stator field rotates at high speed ($N_s$). Due to rotor mechanical inertia, the rotor cannot accelerate instantaneously. As the stator poles reverse polarity every half cycle ($1/100\text{ sec}$ at 50 Hz), the net average torque over one cycle is zero ($T_{avg} = 0$).

#### Q11. What is a Synchronous Condenser? Where is it applied?
**Answer**: A synchronous condenser is an over-excited 3-phase synchronous motor running continuously at no mechanical load. Under over-excitation, it draws a purely leading reactive current ($Q > 0$). It is installed at industrial substations and transmission line junctions to continuously correct low lagging power factor and regulate grid line voltage.

#### Q12. Explain V-curves and Inverted V-curves of a synchronous motor.
**Answer**:
* **V-Curves**: Plots of stator armature current $I_a$ versus DC field current $I_f$ at constant shaft load. $I_a$ reaches a minimum at UPF ($\cos\phi=1.0$) and increases under both under-excitation (lagging PF) and over-excitation (leading PF).
* **Inverted V-Curves**: Plots of power factor $\cos\phi$ versus $I_f$. The curve peaks at $1.0$ at normal excitation and drops off symmetrically on either side.

#### Q13. State Double Revolving Field Theory for single-phase induction motors.
**Answer**: It states that any stationary sinusoidal pulsating magnetic field $B(t) = B_m \cos\theta \cos\omega t$ can be mathematically resolved into two equal spatial flux vectors of magnitude $0.5 B_m$, rotating in opposite directions at synchronous speed $\omega_s$ ($+N_s$ forward field, $-N_s$ backward field).

#### Q14. Why does a single-phase induction motor have zero starting torque?
**Answer**: At standstill ($N = 0$), slip for the forward field is $s_f = 1.0$ and for the backward field is $s_b = 2 - 1 = 1.0$. Since $s_f = s_b$, the forward electromagnetic torque $T_f$ is equal in magnitude to the backward torque $T_b$, but acts in opposition. Hence, net starting torque $T_{net} = T_f - T_b = 0$.

#### Q15. How does a split-phase induction motor create starting torque?
**Answer**: It incorporates an auxiliary starting winding spaced $90^\circ$ electrical from the main winding. The auxiliary winding is designed with high resistance ($R_a$) and low reactance ($X_a$), creating a phase angle shift ($\alpha \approx 30^\circ$) between main and auxiliary winding currents. This produces a rotating magnetic field components that generates starting torque.

---

### SECTION B: LONG-ANSWER ANALYTICAL & DERIVATION QUESTIONS (10 QUESTIONS)

#### Q16. Prove that a 3-phase spatial winding carrying balanced 3-phase AC currents produces a magnetic field of constant magnitude $1.5\Phi_m$ rotating at synchronous speed $\omega_s$.
**Complete Derivation Outline**:
1. Write 3-phase current/flux equations: $\phi_A = \Phi_m \cos\omega t$, $\phi_B = \Phi_m \cos(\omega t - 120^\circ)$, $\phi_C = \Phi_m \cos(\omega t + 120^\circ)$.
2. Set spatial reference axes at $0^\circ, 120^\circ, 240^\circ$.
3. Resolve total flux along x-axis: $\Phi_x = \phi_A + \phi_B \cos(120^\circ) + \phi_C \cos(240^\circ)$. Show $\Phi_x = \frac{3}{2}\Phi_m \cos\omega t$.
4. Resolve total flux along y-axis: $\Phi_y = 0 + \phi_B \sin(120^\circ) + \phi_C \sin(240^\circ)$. Show $\Phi_y = \frac{3}{2}\Phi_m \sin\omega t$.
5. Magnitude $|\vec{\Phi}_{net}| = \sqrt{\Phi_x^2 + \Phi_y^2} = \frac{3}{2}\Phi_m$ (Constant).
6. Phase angle $\theta(t) = \tan^{-1}\left(\frac{\Phi_y}{\Phi_x}\right) = \omega t$ (Rotates at uniform speed $\omega_s = 2\pi f$).

#### Q17. Derive the electromagnetic torque equation for a 3-phase induction motor from its per-phase approximate equivalent circuit. Obtain conditions for maximum torque ($s_{mT}$) and maximum torque value ($T_{max}$).
**Complete Derivation Outline**:
1. $I_2' = \frac{V_1}{\sqrt{(R_1 + R_2'/s)^2 + (X_1 + X_2')^2}}$.
2. Air-gap power $P_{ag} = 3 (I_2')^2 (R_2'/s)$. Torque $T_e = \frac{P_{ag}}{\omega_s} = \frac{3}{\omega_s} \frac{V_1^2 (R_2'/s)}{(R_1 + R_2'/s)^2 + X_{eq}^2}$.
3. Differentiate $T_e$ with respect to $(R_2'/s)$ and set to zero: $\frac{d T_e}{d (R_2'/s)} = 0 \implies \frac{R_2'}{s_{mT}} = \sqrt{R_1^2 + X_{eq}^2}$.
4. Conclude $s_{mT} = \frac{R_2'}{\sqrt{R_1^2 + (X_1 + X_2')^2}}$.
5. Substitute $s_{mT}$ back into torque equation to obtain: $T_{max} = \frac{3}{2\omega_s} \frac{V_1^2}{R_1 + \sqrt{R_1^2 + (X_1 + X_2')^2}}$.
6. Highlight physical key points: $T_{max}$ is independent of $R_2'$, but directly proportional to $V_1^2$.

#### Q18. Describe the construction and step-by-step interpretation of the Circle Diagram for a 3-phase induction motor to determine efficiency, slip, power factor, torque, and maximum power output.
**Complete Answer Outline**:
1. Test data required: No-load test ($V_0, I_0, W_0$), Blocked-rotor test ($V_{br}, I_{br}, W_{br}$), Stator DC resistance $R_1$.
2. Scales selection: Current scale $K_I (\text{A/cm})$, Power scale $K_P = \sqrt{3} V_L K_I (\text{W/cm})$.
3. Step-by-step plotting: Draw $V_1$ along y-axis. Plot $I_0$ at angle $\phi_0$ ($OO'$). Draw horizontal reference line through $O'$. Plot $I_{br}$ at angle $\phi_{br}$ ($OW$). Join $O'W$ (Output Line).
4. Construct circle arc: Bisect chord $O'W$ to locate center $C$ on horizontal reference line.
5. Torque line construction: Divide vertical blocked rotor line $WD$ at point $E$ such that $WE/ED = R_2'/R_1$. Join $O'E$ (Torque Line).
6. Performance extraction at operating point $P$: Drop vertical line $P-Q-S-T-N$. $PT = P_{in}$, $PQ = P_{out}$, $QS = P_{cu2}$, $ST = P_{cu1}$, $TN = P_{fixed}$. Slip $s = QS/PS$, $\eta = PQ/PT$.

#### Q19. Derive expressions for distribution factor ($K_d$) and pitch factor ($K_p$) for an alternator stator winding.
**Complete Derivation Outline**:
1. **Pitch Factor $K_p$**: Phasor sum of 2 coil-side EMFs with short-pitch angle $\epsilon$. Resultant $E = 2 E_{side} \cos(\epsilon/2)$. Arithmetic sum $= 2 E_{side}$. $K_p = \cos(\epsilon/2)$.
2. **Distribution Factor $K_d$**: $m$ slots per pole per phase, slot angle $\gamma = 180^\circ / (slots/pole)$. Polygon circumscribed by circle radius $R$. Arithmetic sum $= m \cdot 2 R \sin(\gamma/2)$. Phasor sum $= 2 R \sin(m\gamma/2)$. $K_d = \frac{\sin(m\gamma/2)}{m \sin(\gamma/2)}$.
3. Show total winding factor $K_w = K_p K_d$.

#### Q20. Explain the ZPF (Potier Triangle) method for determining the voltage regulation of an alternator. Detail how armature leakage reactance ($X_l$) and armature reaction MMF ($F_{ar}$) are separated.
**Complete Answer Outline**:
1. Experimental curves required: Open Circuit Characteristic (OCC) and Zero Power Factor Lagging (ZPF) test curve at rated full-load current.
2. Construction of Potier Triangle $ABQP$: Point $P$ on ZPF curve at rated voltage. Draw line segment $PQ = I_{f, sc}$ (field current for rated short-circuit current). Draw line $QM$ parallel to air-gap line intersecting OCC at $A$. Drop perpendicular $AB$ onto $PQ$.
3. Physical interpretation: Vertical leg $AB$ (in Volts) $= I_a X_l$ drop $\implies X_l = AB / I_{a, rated}$. Horizontal leg $BP$ (in Field Amperes) $= F_{ar}$ (Armature reaction MMF).
4. Phasor calculation: Calculate $\vec{E}_1 = \vec{V}_t + \vec{I}_a R_a + j \vec{I}_a X_l$. Determine field MMF $F_1$ from OCC. Add $F_{ar}$ vectorially to find total excitation MMF $F_R$, then find $E_f$ on OCC.

#### Q21. Derive the power-angle expression for a salient-pole synchronous generator using Two-Reaction Theory. Draw the power-angle characteristic curve showing excitation and reluctance torque components.
**Complete Derivation Outline**:
1. Decompose current: $I_d = I_a \sin(\phi+\delta)$, $I_q = I_a \cos(\phi+\delta)$.
2. Phasor projections ($R_a = 0$): $V_d = V_t \sin\delta = I_q X_q$, $V_q = V_t \cos\delta = E_f - I_d X_d$.
3. Substitute $I_q = \frac{V_t \sin\delta}{X_q}$ and $I_d = \frac{E_f - V_t \cos\delta}{X_d}$.
4. Power expression $P = 3 (V_d I_d + V_q I_q) = 3 \left[ (V_t \sin\delta)\left(\frac{E_f - V_t \cos\delta}{X_d}\right) + (V_t \cos\delta)\left(\frac{V_t \sin\delta}{X_q}\right) \right]$.
5. Simplify using trigonometric identity $\sin\delta\cos\delta = \frac{1}{2}\sin 2\delta$:
   $$P = \frac{3 E_f V_t}{X_d} \sin\delta + \frac{3 V_t^2}{2} \left( \frac{X_d - X_q}{X_d X_q} \right) \sin 2\delta$$
6. Draw power-angle curve illustrating excitation term ($\sin\delta$, max at $90^\circ$) and reluctance term ($\sin 2\delta$, max at $45^\circ$).

#### Q22. Explain the operation of a 3-phase synchronous motor under varying excitation conditions at constant mechanical load. Derive and draw its V-curves and Inverted V-curves.
**Complete Answer Outline**:
1. Power equation: $P = 3 V_t I_a \cos\phi = \text{constant}$. Component $I_a \cos\phi$ must remain constant for a given shaft load.
2. Phasor vector equation: $\vec{E}_b = \vec{V}_t - \vec{I}_a (R_a + j X_s)$.
3. Three excitation regimes:
   * **Normal Excitation ($E_b \approx V_t$)**: Current $I_a$ is at minimum, in phase with $V_t$ ($\cos\phi = 1.0$).
   * **Under-Excitation ($E_b < V_t$)**: Current $I_a$ increases, lagging $V_t$ (motor absorbs reactive power $Q$).
   * **Over-Excitation ($E_b > V_t$)**: Current $I_a$ increases, leading $V_t$ (motor supplies reactive power $Q$).
4. Draw V-curves ($I_a$ vs $I_f$) and Inverted V-curves ($\cos\phi$ vs $I_f$) across 0%, 50%, 100% load levels.

#### Q23. Derive the equivalent circuit of a single-phase induction motor based on the Double Revolving Field Theory. Express input impedance and developed torque in terms of forward and backward branch parameters.
**Complete Derivation Outline**:
1. Stator impedance $Z_1 = R_1 + j X_1$.
2. Air-gap field split: Forward field impedance $\vec{Z}_f = R_f + j X_f = (j X_m / 2) \parallel (R_2'/2s + j X_2'/2)$.
3. Backward field impedance $\vec{Z}_b = R_b + j X_b = (j X_m / 2) \parallel (R_2'/2(2-s) + j X_2'/2)$.
4. Total input impedance $\vec{Z}_{input} = Z_1 + \vec{Z}_f + \vec{Z}_b = (R_1 + R_f + R_b) + j(X_1 + X_f + X_b)$.
5. Air-gap powers: $P_{ag, f} = I_1^2 R_f$, $P_{ag, b} = I_1^2 R_b$.
6. Torque derived: Forward torque $T_f = P_{ag, f} / \omega_s$, Backward torque $T_b = P_{ag, b} / \omega_s$.
7. Net torque $T_e = T_f - T_b = \frac{I_1^2}{\omega_s} (R_f - R_b)$.

#### Q24. Explain the construction, operation, phasor diagrams, and torque-speed characteristics of Split-Phase and Capacitor-Start single-phase induction motors.
**Complete Answer Outline**:
1. **Split-Phase Motor**: Aux winding has high resistance ($R_a$) and low reactance ($X_a$); main winding has low resistance ($R_m$) and high reactance ($X_m$). Current $I_a$ leads $I_m$ by phase angle $\alpha \approx 25^\circ - 30^\circ$. Centrifugal switch disconnects aux winding at $75\% N_s$.
2. **Capacitor-Start Motor**: Electrolytic capacitor $C_{start}$ connected in series with aux winding. Phase angle $\alpha \approx 90^\circ$. High starting torque ($3.5 - 4.5 \times T_{fl}$). Centrifugal switch disconnects aux branch at $75\% N_s$.
3. Draw schematic circuits, vector phasor diagrams showing $I_m, I_a, I_{total}$, and comparative torque-speed curves.

#### Q25. Compare starting methods for 3-phase induction motors (DOL, Star-Delta, Auto-transformer, Rotor Resistance) in terms of starting current, starting torque, line voltage drop, efficiency, and cost.
**Complete Answer Outline**:
1. Tabulated comparative analysis matrix detailing exact formulas ($I_{st}/I_{fl}, T_{st}/T_{fl}$).
2. Direct-on-Line: Full voltage, high current ($5-8 I_{fl}$), medium torque ($1.2-1.5 T_{fl}$). Cheap.
3. Star-Delta: Starting voltage $V/\sqrt{3}$, starting line current $I_{sc}/3$, starting torque $T_{sc}/3$. Economical for medium motors.
4. Auto-transformer: Tap $x$, starting line current $x^2 I_{sc}$, starting torque $x^2 T_{sc}$. Flexible, smooth acceleration, expensive.
5. Rotor Resistance (WRIM): Full voltage on stator, external $R_{ext}$ added to rotor. Max starting torque at low line current. Highest cost/maintenance.

---

### SECTION C: ADVANCED NUMERICAL PROBLEMS WITH STEP-BY-STEP SOLUTIONS (5 PROBLEMS)

#### Problem C1: 3-Phase IM Parameter Extraction & Speed Control
**Question**: A 440 V, 50 Hz, 6-pole, 3-phase star-connected induction motor has $R_1 = 0.5 \ \Omega, R_2' = 0.4 \ \Omega, X_1 = 1.2 \ \Omega, X_2' = 1.2 \ \Omega$.
1. Calculate slip at maximum torque ($s_{mT}$) and maximum torque ($T_{max}$).
2. Calculate the external resistance per phase that must be added to the rotor circuit (referred to stator) to obtain maximum torque at starting ($s = 1.0$).

##### Solution:

###### Step 1: Per-phase voltage and synchronous speed
$$V_1 = \frac{440}{\sqrt{3}} = 254.03 \text{ V}$$

$$N_s = \frac{120 \times 50}{6} = 1000 \text{ RPM} \implies \omega_s = \frac{2\pi \times 1000}{60} = 104.72 \text{ rad/sec}$$

###### Step 2: Equivalent Reactance
$$X_{eq} = X_1 + X_2' = 1.2 + 1.2 = 2.4 \ \Omega$$

###### Step 3: Slip at Maximum Torque ($s_{mT}$)
$$s_{mT} = \frac{R_2'}{\sqrt{R_1^2 + X_{eq}^2}} = \frac{0.4}{\sqrt{0.5^2 + 2.4^2}} = \frac{0.4}{\sqrt{0.25 + 5.76}} = \frac{0.4}{\sqrt{6.01}} = \frac{0.4}{2.4515} = 0.16317 \quad (16.32\%)$$

###### Step 4: Maximum Torque ($T_{max}$)
$$T_{max} = \frac{3}{2 \omega_s} \cdot \frac{V_1^2}{R_1 + \sqrt{R_1^2 + X_{eq}^2}} = \frac{3}{2 \times 104.72} \cdot \frac{(254.03)^2}{0.5 + 2.4515}$$

$$T_{max} = \frac{3}{209.44} \cdot \frac{64,531.24}{2.9515} = (0.014324) \times (21,863.88) = 313.18 \text{ N}\cdot\text{m}$$

###### Step 5: External Rotor Resistance for Maximum Torque at Starting ($s=1.0$)
To get maximum torque at starting, set $s_{mT, new} = 1.0$:

$$s_{mT, new} = 1.0 = \frac{R_2' + R_{ext}'}{\sqrt{R_1^2 + X_{eq}^2}} = \frac{0.4 + R_{ext}'}{2.4515}$$

$$0.4 + R_{ext}' = 2.4515 \implies R_{ext}' = 2.4515 - 0.4 = 2.0515 \ \Omega/\text{phase}$$

---

#### Problem C2: Alternator Voltage Regulation by Potier Triangle (ZPF) Method
**Question**: A 3-phase, 11 kV, 50 Hz, 2000 kVA star-connected alternator yielded the following Potier triangle data from tests:
* Armature leakage reactance drop $AB = 1200\text{ V/phase}$.
* Armature reaction field MMF $BP = 15\text{ A}$ (in terms of field current).
* Armature resistance $R_a = 0.8 \ \Omega/\text{phase}$.
Calculate excitation EMF $E_f$ and percentage regulation at full load $0.8$ power factor lagging, given that the field current required to produce internal EMF $E_1$ on the OCC line is $F_1 = 45\text{ A}$.

##### Solution:

###### Step 1: Per-Phase Rated Parameters
$$V_t = \frac{11,000}{\sqrt{3}} = 6350.85 \text{ V}$$

$$I_a = \frac{S}{\sqrt{3} V_L} = \frac{2,000,000}{\sqrt{3} \times 11,000} = 104.97 \text{ A}$$

###### Step 2: Leakage Reactance per Phase
$$X_l = \frac{AB}{I_a} = \frac{1200}{104.97} = 11.43 \ \Omega$$

###### Step 3: Calculate Internal EMF $E_1$
For $\cos\phi = 0.8 \text{ lagging} \implies \sin\phi = 0.6$:

$$\vec{E}_1 = \vec{V}_t + \vec{I}_a (R_a + j X_l)$$

$$E_1 = \sqrt{(V_t \cos\phi + I_a R_a)^2 + (V_t \sin\phi + I_a X_l)^2}$$

$$V_t \cos\phi + I_a R_a = (6350.85 \times 0.8) + (104.97 \times 0.8) = 5080.68 + 83.98 = 5164.66 \text{ V}$$

$$V_t \sin\phi + I_a X_l = (6350.85 \times 0.6) + (104.97 \times 11.43) = 3810.51 + 1199.81 = 5010.32 \text{ V}$$

$$E_1 = \sqrt{5164.66^2 + 5010.32^2} = \sqrt{26,673,713 + 25,103,306} = \sqrt{51,777,019} = 7195.62 \text{ V}$$

###### Step 4: Total Excitation MMF Vector Addition
Field current for $E_1$: $F_1 = 45\text{ A}$. Armature reaction field current: $F_{ar} = 15\text{ A}$.

$$F_R = \sqrt{F_1^2 + F_{ar}^2 + 2 F_1 F_{ar} \sin\phi} \quad (\text{for lagging PF})$$

$$F_R = \sqrt{45^2 + 15^2 + 2(45)(15)(0.6)} = \sqrt{2025 + 225 + 810} = \sqrt{3060} = 55.317 \text{ A}$$

###### Step 5: Excitation Voltage $E_f$ and Regulation
Assuming OCC is linear near operating point, ratio of field current:

$$E_f = E_1 \times \left(\frac{F_R}{F_1}\right) = 7195.62 \times \left(\frac{55.317}{45}\right) = 8845.22 \text{ V/phase}$$

$$\% \text{ Regulation} = \frac{E_f - V_t}{V_t} \times 100\% = \frac{8845.22 - 6350.85}{6350.85} \times 100\% = 39.28\%$$

---

#### Problem C3: Salient Pole Alternator Two-Reaction Power Calculation
**Question**: A 3-phase, star-connected salient pole alternator has $X_d = 0.9\text{ pu}$ and $X_q = 0.6\text{ pu}$. Armature resistance $R_a$ is negligible.
1. Calculate excitation voltage $E_f$ in per-unit when the generator delivers rated kVA at unity power factor and rated terminal voltage.
2. Determine total active power delivered in per-unit if field excitation drops to $E_f = 0.5\text{ pu}$ while power angle $\delta$ is maintained at $30^\circ$.

##### Solution:

###### Step 1: Part 1 — Calculate $E_f$ at UPF ($V_t = 1.0\text{ pu}, I_a = 1.0\text{ pu}, \phi = 0^\circ$)
$$\tan\delta = \frac{I_a X_q}{V_t + I_a R_a} = \frac{1.0 \times 0.6}{1.0 + 0} = 0.6$$

$$\delta = \tan^{-1}(0.6) = 30.96^\circ$$

Direct axis current component:

$$\psi = \phi + \delta = 0^\circ + 30.96^\circ = 30.96^\circ$$

$$I_d = I_a \sin\psi = 1.0 \times \sin(30.96^\circ) = 0.5145 \text{ pu}$$

Excitation EMF $E_f$:

$$E_f = V_t \cos\delta + I_d X_d = (1.0 \times \cos 30.96^\circ) + (0.5145 \times 0.9)$$

$$E_f = 0.8575 + 0.4630 = 1.3205 \text{ pu}$$

###### Step 2: Part 2 — Calculate Active Power for $E_f = 0.5\text{ pu}$ and $\delta = 30^\circ$
Power-angle equation (in per-unit):

$$P_{pu} = \frac{E_f V_t}{X_d} \sin\delta + \frac{V_t^2}{2} \left( \frac{X_d - X_q}{X_d X_q} \right) \sin 2\delta$$

Substitute values: $E_f = 0.5, V_t = 1.0, X_d = 0.9, X_q = 0.6, \delta = 30^\circ (\sin 30^\circ = 0.5, \sin 60^\circ = 0.8660)$:

$$P_{exc} = \frac{0.5 \times 1.0}{0.9} \times 0.5 = \frac{0.25}{0.9} = 0.2778 \text{ pu}$$

$$P_{rel} = \frac{1.0^2}{2} \left( \frac{0.9 - 0.6}{0.9 \times 0.6} \right) \times 0.8660 = 0.5 \times \left( \frac{0.3}{0.54} \right) \times 0.8660 = 0.5 \times 0.5556 \times 0.8660 = 0.2405 \text{ pu}$$

Total active power:

$$P_{total, pu} = P_{exc} + P_{rel} = 0.2778 + 0.2405 = 0.5183 \text{ pu}$$

---

#### Problem C4: Synchronous Motor V-Curves & Power Factor Correction
**Question**: An industrial plant draws $500\text{ kW}$ at $0.7$ power factor lagging from a $3.3\text{ kV}$, 3-phase line. A 3-phase synchronous motor rated at $200\text{ kW}$ is added to the plant. The synchronous motor operates at an efficiency of $90\%$.
1. If the synchronous motor is over-excited to operate at $0.8$ power factor leading, calculate the new overall plant load in kVA and the improved overall power factor.
2. Calculate the required kVAR rating of the motor.

##### Solution:

###### Step 1: Existing Plant Load Components
$$P_{plant1} = 500 \text{ kW}$$

$$S_{plant1} = \frac{500}{0.7} = 714.29 \text{ kVA}$$

$$\phi_1 = \cos^{-1}(0.7) = 45.57^\circ$$

$$Q_{plant1} = P_{plant1} \tan\phi_1 = 500 \times \tan(45.57^\circ) = 500 \times 1.0202 = 510.10 \text{ kVAR (lagging)}$$

###### Step 2: Synchronous Motor Input Electrical Power
Shaft output power $= 200\text{ kW}$. Efficiency $\eta = 0.90$.

$$P_{motor, in} = \frac{200}{0.90} = 222.22 \text{ kW}$$

For motor operating at $0.8$ PF leading ($\phi_m = \cos^{-1} 0.8 = 36.87^\circ, \tan\phi_m = 0.75$):

$$Q_{motor} = - P_{motor, in} \tan\phi_m = - 222.22 \times 0.75 = - 166.67 \text{ kVAR (leading)}$$

###### Step 3: Total Combined Plant Power and Power Factor
Total active power:

$$P_{total} = P_{plant1} + P_{motor, in} = 500 + 222.22 = 722.22 \text{ kW}$$

Total reactive power:

$$Q_{total} = Q_{plant1} + Q_{motor} = 510.10 - 166.67 = 343.43 \text{ kVAR (lagging)}$$

Combined Apparent Power ($S_{total}$):

$$S_{total} = \sqrt{P_{total}^2 + Q_{total}^2} = \sqrt{722.22^2 + 343.43^2} = \sqrt{521,601.7 + 117,944.2} = \sqrt{639,545.9} = 799.72 \text{ kVA}$$

Improved overall power factor:

$$\text{Power Factor}_{new} = \frac{P_{total}}{S_{total}} = \frac{722.22}{799.72} = 0.9031 \text{ lagging}$$

---

#### Problem C5: 1-Phase Induction Motor Double Revolving Field Equivalent Circuit
**Question**: A 220 V, 50 Hz, 2-pole single-phase induction motor has the following parameters:
$R_1 = 3.0 \ \Omega, X_1 = 5.0 \ \Omega, R_2' = 4.0 \ \Omega, X_2' = 4.0 \ \Omega, X_m = 80 \ \Omega$.
Determine the forward torque $T_f$, backward torque $T_b$, and net torque $T_e$ at standstill ($s = 1.0$).

##### Solution:

###### Step 1: Branch Parameters at Standstill ($s = 1.0 \implies 2-s = 1.0$)
Forward branch parameters ($s_f = 1.0$):

$$\frac{R_2'}{2s} = \frac{4.0}{2} = 2.0 \ \Omega, \quad \frac{X_2'}{2} = 2.0 \ \Omega, \quad \frac{X_m}{2} = 40.0 \ \Omega$$

$$\vec{Z}_f = j 40 \parallel (2.0 + j 2.0) = \frac{j 40 (2 + j 2)}{2 + j 42} = \frac{-80 + j 80}{2 + j 42}$$

$$|-80 + j 80| = \sqrt{6400 + 6400} = 113.14 \quad \angle 135^\circ$$

$$|2 + j 42| = \sqrt{4 + 1764} = 42.048 \quad \angle 87.27^\circ$$

$$\vec{Z}_f = \frac{113.14 \angle 135^\circ}{42.048 \angle 87.27^\circ} = 2.69 \angle 47.73^\circ = 1.81 + j 1.99 \ \Omega$$

Backward branch parameters ($s_b = 1.0$):
Since $s_f = s_b = 1.0$, the backward branch is completely identical to the forward branch:

$$\vec{Z}_b = \vec{Z}_f = 1.81 + j 1.99 \ \Omega$$

###### Step 2: Total Input Impedance at Standstill
$$\vec{Z}_{input} = (R_1 + R_f + R_b) + j(X_1 + X_f + X_b)$$

$$\vec{Z}_{input} = (3.0 + 1.81 + 1.81) + j(5.0 + 1.99 + 1.99) = 6.62 + j 8.98 \ \Omega$$

$$|\vec{Z}_{input}| = \sqrt{6.62^2 + 8.98^2} = \sqrt{43.824 + 80.640} = \sqrt{124.464} = 11.156 \ \Omega$$

###### Step 3: Stator Current at Standstill
$$I_1 = \frac{V_1}{|\vec{Z}_{input}|} = \frac{220}{11.156} = 19.72 \text{ A}$$

###### Step 4: Synchronous Speed
$$N_s = \frac{120 \times 50}{2} = 3000 \text{ RPM} \implies \omega_s = \frac{2\pi \times 3000}{60} = 314.16 \text{ rad/sec}$$

###### Step 5: Forward, Backward, and Net Torque
Forward torque:

$$T_f = \frac{I_1^2 R_f}{\omega_s} = \frac{(19.72)^2 \times 1.81}{314.16} = \frac{388.88 \times 1.81}{314.16} = \frac{703.87}{314.16} = 2.24 \text{ N}\cdot\text{m}$$

Backward torque:

$$T_b = \frac{I_1^2 R_b}{\omega_s} = \frac{(19.72)^2 \times 1.81}{314.16} = 2.24 \text{ N}\cdot\text{m}$$

Net Electromagnetic Torque at Standstill ($T_e$):

$$T_e = T_f - T_b = 2.24 - 2.24 = 0.00 \text{ N}\cdot\text{m}$$

*Conclusion*: Conclusively proves mathematically that a single-phase induction motor has **zero net starting torque** at standstill!
