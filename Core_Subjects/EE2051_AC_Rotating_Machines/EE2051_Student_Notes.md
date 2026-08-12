# EE2051: AC ROTATING MACHINES — COMPREHENSIVE STUDENT LECTURE NOTES

---

## COURSE OVERVIEW & MODULE STRUCTURE

| Module | Title | Primary Topics |
| :--- | :--- | :--- |
| **Module 1** | **Three-Phase Induction Motors** | Construction, RMF Derivation, Equivalent Circuit, Torque-Slip Equation, Tests, Circle Diagram, Starting, Speed Control, Braking |
| **Module 2** | **Synchronous Generators (Alternators)** | Construction, Winding Factors, EMF Equation, Armature Reaction, Regulation (EMF, MMF, ZPF), Parallel Operation, Two-Reaction Theory, Power-Angle Derivation |
| **Module 3** | **Synchronous Motors** | Operating Principle, Starting Methods, Phasor Diagrams, V & Inverted-V Curves, Torque-Angle Characteristics, Synchronous Condenser, PMSM |
| **Module 4** | **Single-Phase Induction Motors** | Double Revolving Field Theory, Equivalent Circuit, No-Load & Blocked Rotor Tests, Types & Starting Methods |
| **Module 5** | **Comprehensive Solved Engineering Numericals** | Step-by-step solved problems across all 4 machine types |

---

# MODULE 1: THREE-PHASE INDUCTION MOTORS

## 1.1 Constructional Details: Squirrel Cage vs. Slip Ring (Wound Rotor)

The three-phase induction motor consists of two main electrical/magnetic structures: the **Stator** (stationary outer member) and the **Rotor** (rotating inner member), separated by a uniform air gap ranging from $0.4\text{ mm}$ to $4.0\text{ mm}$.

```
                      ┌─────────────────────────────────────────┐
                      │              STATOR CORE                │
                      │  (Laminated Silicon Steel, Slots with   │
                      │   3-Phase Distributed AC Winding)       │
                      └────────────────────┬────────────────────┘
                                           │ Uniform Air Gap
                      ┌────────────────────┴────────────────────┐
                      │               ROTOR CORE                │
                      │                                         │
              ┌───────┴─────────────────────────┴────────┐
              │                                          │
    ┌─────────┴───────────┐                    ┌─────────┴───────────┐
    │ Squirrel Cage Rotor │                    │  Slip Ring (Wound)  │
    ├─────────────────────┤                    ├─────────────────────┤
    │ Heavy copper/alum   │                    │ 3-Phase insulated   │
    │ bars shorted by     │                    │ winding connected to│
    │ end-rings.          │                    │ 3 slip rings.       │
    │ Skewed slots.       │                    │ External resistor   │
    │ Robust, low cost.   │                    │ insertion allowed.  │
    └─────────────────────┘                    └─────────────────────┘
```

### Detailed Comparison Table

| Parameter / Feature | Squirrel Cage Induction Motor (SCIM) | Slip Ring / Wound Rotor Induction Motor (WRIM) |
| :--- | :--- | :--- |
| **Rotor Construction** | Uninsulated thick copper or aluminum bars inserted into rotor slots and permanently short-circuited at both ends by heavy metallic end-rings. | Form-wound, insulated 3-phase star-connected winding (wound for same number of poles as stator), brought out to 3 phosphor-bronze slip rings mounted on the shaft. |
| **External Resistance Connection** | Not possible; rotor circuit is permanently closed. | Possible via carbon brushes resting on slip rings, allowing connection to external rheostats. |
| **Starting Torque** | Moderate ($1.2 - 1.5 \times T_{fl}$); fixed by rotor bar resistance. | High ($2.0 - 2.5 \times T_{fl}$); tunable by adding external rotor resistance $R_{ext}$. |
| **Starting Current** | High ($5 - 8 \times I_{fl}$). | Low to Moderate ($2 - 3 \times I_{fl}$) when starting resistance is maximized. |
| **Speed Control** | Limited (pole changing, V/f control, stator voltage control). | Versatile (rotor resistance control, slip power recovery systems like Kramer/Scherbius drives). |
| **Efficiency & Power Factor** | High efficiency (low rotor copper loss under running conditions) and higher operating power factor. | Slightly lower efficiency due to brush contact drop and higher rotor resistance losses if resistance is retained. |
| **Maintenance & Cost** | Extremely low maintenance (no brushes/slip rings), rugged, low manufacturing cost. | Higher maintenance (brush wear, slip ring spark risk, cleaning), substantially higher cost. |
| **Slot Skewing** | Rotor slots are routinely skewed (angled relative to shaft axis) to reduce cogging, crawling, and acoustic noise. | Rotor slots can be skewed; stator winding pitch control also reduces spatial harmonics. |
| **Applications** | Pumps, fans, blowers, machine tools, compressors, conveyors (constant speed). | Cranes, hoists, lifts, steel rolling mills, crushers (high starting torque / heavy load start). |

---

## 1.2 Derivation: Production of Rotating Magnetic Field (RMF)

When a balanced 3-phase AC voltage is applied to a balanced 3-phase stator winding (spatially displaced by $120^\circ$ electrical), it produces three spatial magnetic fluxes that vary sinusoidally with time:

$$\phi_A(t) = \Phi_m \cos(\omega t)$$

$$\phi_B(t) = \Phi_m \cos(\omega t - 120^\circ)$$

$$\phi_C(t) = \Phi_m \cos(\omega t - 240^\circ) = \Phi_m \cos(\omega t + 120^\circ)$$

where $\Phi_m$ is the peak spatial flux along the axis of each phase, and $\omega = 2\pi f$ is the angular supply frequency.

The spatial orientation of the flux axes for phases A, B, and C are fixed at spatial angles $\theta = 0^\circ, 120^\circ, 240^\circ$ respectively. The net spatial flux vector along any angular position $\theta$ in the air gap is:

$$\vec{\Phi}_{net}(\theta, t) = \phi_A(t) \angle 0^\circ + \phi_B(t) \angle 120^\circ + \phi_C(t) \angle 240^\circ$$

Expressing this in rectangular coordinates along the reference axis ($\theta = 0^\circ$):

$$\Phi_{net, x} = \phi_A(t) + \phi_B(t)\cos(120^\circ) + \phi_C(t)\cos(240^\circ)$$

$$\Phi_{net, y} = 0 + \phi_B(t)\sin(120^\circ) + \phi_C(t)\sin(240^\circ)$$

Substitute the time variations into $\Phi_{net, x}$:

$$\Phi_{net, x} = \Phi_m \cos(\omega t) + \Phi_m \cos(\omega t - 120^\circ)\left(-\frac{1}{2}\right) + \Phi_m \cos(\omega t + 120^\circ)\left(-\frac{1}{2}\right)$$

Using trigonometric identity $\cos(A-B) + \cos(A+B) = 2\cos A \cos B$:

$$\cos(\omega t - 120^\circ) + \cos(\omega t + 120^\circ) = 2 \cos(\omega t) \cos(120^\circ) = 2 \cos(\omega t)\left(-\frac{1}{2}\right) = -\cos(\omega t)$$

Thus:

$$\Phi_{net, x} = \Phi_m \cos(\omega t) - \frac{1}{2}\Phi_m [-\cos(\omega t)] = \Phi_m \cos(\omega t) + \frac{1}{2}\Phi_m \cos(\omega t) = \frac{3}{2}\Phi_m \cos(\omega t)$$

Now substitute into $\Phi_{net, y}$:

$$\Phi_{net, y} = \Phi_m \cos(\omega t - 120^\circ)\left(\frac{\sqrt{3}}{2}\right) + \Phi_m \cos(\omega t + 120^\circ)\left(-\frac{\sqrt{3}}{2}\right)$$

$$\Phi_{net, y} = \frac{\sqrt{3}}{2}\Phi_m [\cos(\omega t - 120^\circ) - \cos(\omega t + 120^\circ)]$$

Using trigonometric identity $\cos(A-B) - \cos(A+B) = 2\sin A \sin B$:

$$\Phi_{net, y} = \frac{\sqrt{3}}{2}\Phi_m [2 \sin(\omega t) \sin(120^\circ)] = \frac{\sqrt{3}}{2}\Phi_m \left[2 \sin(\omega t) \left(\frac{\sqrt{3}}{2}\right)\right] = \frac{3}{2}\Phi_m \sin(\omega t)$$

The magnitude of the resultant spatial magnetic flux vector $|\vec{\Phi}_{net}|$ is:

$$|\vec{\Phi}_{net}| = \sqrt{\Phi_{net, x}^2 + \Phi_{net, y}^2} = \sqrt{\left(\frac{3}{2}\Phi_m \cos\omega t\right)^2 + \left(\frac{3}{2}\Phi_m \sin\omega t\right)^2} = \frac{3}{2}\Phi_m$$

The spatial phase angle $\theta_r(t)$ of the resultant flux vector is:

$$\theta_r(t) = \tan^{-1}\left(\frac{\Phi_{net, y}}{\Phi_{net, x}}\right) = \tan^{-1}\left(\frac{\frac{3}{2}\Phi_m \sin\omega t}{\frac{3}{2}\Phi_m \cos\omega t}\right) = \tan^{-1}(\tan\omega t) = \omega t$$

### Conclusion of RMF Derivation:
1. The net air-gap flux has a **constant magnitude** equal to $\frac{3}{2}\Phi_m = 1.5 \Phi_m$ (150% of peak phase flux).
2. The net air-gap flux vector **rotates in space at a constant angular speed** $\omega_s = \omega = 2\pi f$ electrical radians per second.
3. The mechanical synchronous speed in RPM for a machine with $P$ poles is given by:

$$N_s = \frac{120 f}{P} \quad \text{RPM}$$

---

## 1.3 Slip Concept & Mathematical Expressions

The rotor cannot accelerate to synchronous speed $N_s$ under motoring mode. If $N = N_s$, there would be zero relative motion between the RMF and rotor conductors, zero induced rotor EMF ($E_{r} = 0$), zero rotor current, and zero torque generation.

* **Absolute Slip Speed**: $N_{slip} = N_s - N \quad [\text{RPM}]$
* **Per-Unit Slip ($s$)**:

$$s = \frac{N_s - N}{N_s} = \frac{\omega_s - \omega_r}{\omega_s}$$

* **Rotor Speed in terms of Slip**: $N = N_s (1 - s)$
* **Frequency of Rotor Induced EMF & Current ($f_r$)**:

$$f_r = \frac{P (N_s - N)}{120} = \frac{P \cdot s N_s}{120} = s \cdot f$$

* **Rotor Induced EMF at Standstill ($E_2$) and at Slip $s$ ($E_{2s}$)**:

$$E_{2s} = s E_2$$

* **Rotor Standstill Reactance ($X_2$) and at Slip $s$ ($X_{2s}$)**:

$$X_{2s} = 2\pi f_r L_2 = 2\pi (sf) L_2 = s X_2$$

* **Rotor Impedance at Slip $s$**:

$$Z_{2s} = R_2 + j s X_2 = \sqrt{R_2^2 + (s X_2)^2} \angle \theta_2, \quad \text{where } \theta_2 = \tan^{-1}\left(\frac{s X_2}{R_2}\right)$$

---

## 1.4 Stator-Referred Equivalent Circuit Derivation

```
          I1 ──┐──── R1 ───────── jX1 ───────┬────────────────┐ I2'
               │                             │                │
              ┌┴┐                           ┌┴┐              ┌┴┐
             │ │ Rc (Core Loss)            │ │ jXm (Magnet) │ │ R2'/s
             └┬┘                           └┬┘              └┬┘
              │                             │                │
              │   Ic                        │ Im             │ jX2'
              ├─────────────────────────────┴────────────────┤
              │                                              │
         V1 ──┴──────────────────────────────────────────────┴───
```

The rotor parameters are referred to the stator turn count ($N_1/N_2 = a$ effective ratio):

* $R_2' = a^2 R_2$
* $X_2' = a^2 X_2$
* $I_2' = \frac{I_2}{a}$
* $E_2' = a E_2 = E_1$ (at standstill)

The per-phase rotor current referred to stator is:

$$I_2' = \frac{E_1}{\sqrt{\left(\frac{R_2'}{s}\right)^2 + (X_2')^2}}$$

We split the fictitious rotor resistance $\frac{R_2'}{s}$ into two components:

$$\frac{R_2'}{s} = R_2' + R_2'\left(\frac{1 - s}{s}\right)$$

* $R_2'$: Physical electrical resistance of rotor winding (causes actual rotor copper loss $3 I_2'^2 R_2'$).
* $R_L' = R_2'\left(\frac{1 - s}{s}\right)$: Purely electrical equivalent of the **gross mechanical power developed** ($P_{mech} = 3 I_2'^2 R_L'$).

### Per-Phase Power Balance Equations:
1. **Stator Electrical Input Power**: $P_{in} = 3 V_1 I_1 \cos\phi_1$
2. **Stator Copper Loss**: $P_{cu1} = 3 I_1^2 R_1$
3. **Stator Core (Iron) Loss**: $P_{core} = 3 I_c^2 R_c = 3 \frac{V_1^2}{R_c}$
4. **Air-Gap Power (Power Transferred across Air Gap to Rotor)**:

$$P_{ag} = P_{in} - P_{cu1} - P_{core} = 3 I_2'^2 \left(\frac{R_2'}{s}\right)$$

5. **Rotor Copper Loss**:

$$P_{cu2} = 3 I_2'^2 R_2' = s \cdot P_{ag}$$

6. **Gross Mechanical Power Developed**:

$$P_{mech} = P_{ag} - P_{cu2} = P_{ag} (1 - s) = 3 I_2'^2 R_2'\left(\frac{1 - s}{s}\right)$$

7. **Rotor Power Ratio (Crucial Identity)**:

$$P_{ag} : P_{cu2} : P_{mech} = 1 : s : (1 - s)$$

8. **Electromagnetic Torque Developed ($T_e$)**:

$$T_e = \frac{P_{mech}}{\omega_r} = \frac{P_{ag}(1-s)}{\omega_s(1-s)} = \frac{P_{ag}}{\omega_s} = \frac{3}{\omega_s} I_2'^2 \left(\frac{R_2'}{s}\right) \quad [\text{N}\cdot\text{m}]$$

where $\omega_s = \frac{2\pi N_s}{60} = \frac{4\pi f}{P} \quad [\text{rad/sec}]$.

---

## 1.5 Induction Motor Phasor Diagram

```mermaid
graph TD
    subgraph Phasor_Structure
        V1["V1 (Stator Voltage Reference Axis)"]
        E1["E1 (Stator Counter EMF = -V1 + Drop)"]
        Im["Im (Magnetizing Current - Lagging V1 by 90°)"]
        Ic["Ic (Core Loss Current - In Phase with V1)"]
        I0["I0 (No-Load Current = Im + Ic)"]
        I2prime["I2' (Rotor Load Current Referred - Lags E1 by rotor angle)"]
        I1["I1 (Total Stator Current = I0 + I2')"]
    end
```

The exact phasor equations are:

$$\vec{V}_1 = -\vec{E}_1 + \vec{I}_1 R_1 + j \vec{I}_1 X_1$$

$$\vec{I}_1 = \vec{I}_0 + \vec{I}_2'$$

$$\vec{I}_0 = \vec{I}_c + \vec{I}_m = \frac{-\vec{E}_1}{R_c} + \frac{-\vec{E}_1}{j X_m}$$

$$\vec{I}_2' = \frac{\vec{E}_1}{\frac{R_2'}{s} + j X_2'}$$

---

## 1.6 Derivation of Electromagnetic Torque Equation & Maximum Torque Conditions

Using the approximate equivalent circuit where the magnetizing branch $(R_c \parallel jX_m)$ is shifted to the stator supply terminals:

$$I_2' = \frac{V_1}{\sqrt{\left(R_1 + \frac{R_2'}{s}\right)^2 + (X_1 + X_2')^2}}$$

Substituting $I_2'$ into $T_e = \frac{3}{\omega_s} I_2'^2 \frac{R_2'}{s}$:

$$T_e(s) = \frac{3}{\omega_s} \cdot \frac{V_1^2 \left(\frac{R_2'}{s}\right)}{\left(R_1 + \frac{R_2'}{s}\right)^2 + (X_1 + X_2')^2}$$

Let $X_{eq} = X_1 + X_2'$.

### Derivation of Slip at Maximum Torque ($s_{mT}$)
To find the slip at which maximum torque occurs, maximize $T_e$ with respect to the variable parameter $R_{eq}' = \frac{R_2'}{s}$:

$$\frac{d T_e}{d (R_2'/s)} = 0 \implies \frac{d}{d R_x} \left[ \frac{R_x}{(R_1 + R_x)^2 + X_{eq}^2} \right] = 0$$

Applying the quotient rule:

$$\frac{[(R_1 + R_x)^2 + X_{eq}^2](1) - R_x [2(R_1 + R_x)]}{[(R_1 + R_x)^2 + X_{eq}^2]^2} = 0$$

$$(R_1 + R_x)^2 + X_{eq}^2 - 2 R_1 R_x - 2 R_x^2 = 0$$

$$R_1^2 + 2 R_1 R_x + R_x^2 + X_{eq}^2 - 2 R_1 R_x - 2 R_x^2 = 0$$

$$R_1^2 + X_{eq}^2 - R_x^2 = 0 \implies R_x = \sqrt{R_1^2 + X_{eq}^2}$$

Replacing $R_x = \frac{R_2'}{s_{mT}}$:

$$s_{mT} = \frac{R_2'}{\sqrt{R_1^2 + (X_1 + X_2')^2}}$$

*If stator resistance $R_1 \ll X_{eq}$ (neglected), then:*

$$s_{mT} \approx \frac{R_2'}{X_1 + X_2'} = \frac{R_2'}{X_{eq}}$$

### Derivation of Breakdown (Maximum) Torque ($T_{max}$)
Substitute $R_x = \frac{R_2'}{s_{mT}} = \sqrt{R_1^2 + X_{eq}^2}$ back into the torque equation:

$$T_{max} = \frac{3}{\omega_s} \frac{V_1^2 \sqrt{R_1^2 + X_{eq}^2}}{\left(R_1 + \sqrt{R_1^2 + X_{eq}^2}\right)^2 + X_{eq}^2}$$

Expand denominator:

$$\left(R_1 + \sqrt{R_1^2 + X_{eq}^2}\right)^2 + X_{eq}^2 = R_1^2 + 2 R_1 \sqrt{R_1^2 + X_{eq}^2} + R_1^2 + X_{eq}^2 + X_{eq}^2$$

$$= 2 R_1^2 + 2 X_{eq}^2 + 2 R_1 \sqrt{R_1^2 + X_{eq}^2} = 2 \sqrt{R_1^2 + X_{eq}^2} \left[ R_1 + \sqrt{R_1^2 + X_{eq}^2} \right]$$

Substitute this denominator back into $T_{max}$:

$$T_{max} = \frac{3}{\omega_s} \frac{V_1^2 \sqrt{R_1^2 + X_{eq}^2}}{2 \sqrt{R_1^2 + X_{eq}^2} \left[ R_1 + \sqrt{R_1^2 + X_{eq}^2} \right]} = \frac{3}{2 \omega_s} \frac{V_1^2}{R_1 + \sqrt{R_1^2 + (X_1 + X_2')^2}}$$

*If $R_1$ is neglected ($R_1 \approx 0$):*

$$T_{max} \approx \frac{3}{2 \omega_s} \frac{V_1^2}{X_1 + X_2'}$$

### Key Insights from $T_{max}$ Equations:
1. $T_{max}$ is **independent of rotor resistance** $R_2'$. Increasing $R_2'$ increases $s_{mT}$ (shifts maximum torque toward standstill $s=1$), but does NOT change the peak value of maximum torque!
2. $T_{max}$ is directly proportional to the square of supply voltage ($V_1^2$).
3. $T_{max}$ is inversely proportional to leakage reactance $X_{eq}$.

### Ratio of Any Torque to Maximum Torque (Simplified Kloss Formula)
If $R_1$ is neglected:

$$\frac{T_e}{T_{max}} = \frac{2}{\frac{s}{s_{mT}} + \frac{s_{mT}}{s}}$$

---

## 1.7 No-Load & Blocked Rotor Tests for Equivalent Circuit Parameter Extraction

### Test 1: No-Load (NL) Test
* **Procedure**: Motor runs uncoupled from mechanical load at rated balanced line voltage $V_{NL}$ and rated frequency $f$.
* **Measurements**: $V_{NL}$ (line voltage), $I_{NL}$ (line current), $P_{NL}$ (total 3-phase power from 2-wattmeter method).
* **Calculations**:

$$V_{1, NL} = \frac{V_{NL}}{\sqrt{3}} \quad (\text{per phase voltage})$$

$$P_{1, NL} = \frac{P_{NL}}{3} \quad (\text{per phase input power})$$

$$\cos\phi_0 = \frac{P_{NL}}{\sqrt{3} V_{NL} I_{NL}}$$

$$I_c = I_{NL} \cos\phi_0, \quad I_m = I_{NL} \sin\phi_0$$

$$R_c = \frac{V_{1, NL}}{I_c}, \quad X_m = \frac{V_{1, NL}}{I_m}$$

* **Rotational Losses (No-Load Losses)**:

$$P_{rot} = P_{NL} - 3 I_{NL}^2 R_1 \quad (\text{includes friction, windage, and core loss})$$

### Test 2: Blocked Rotor (BR) Test
* **Procedure**: Rotor is mechanically locked stationary ($N = 0 \implies s = 1.0$). Reduced 3-phase AC voltage $V_{BR}$ is applied to circulate rated line current $I_{BR}$ at rated frequency $f$.
* **Measurements**: $V_{BR}$ (line voltage), $I_{BR}$ (line current), $P_{BR}$ (total 3-phase power).
* **Calculations**:

$$V_{1, BR} = \frac{V_{BR}}{\sqrt{3}}$$

$$P_{1, BR} = \frac{P_{BR}}{3}$$

$$Z_{eq} = \frac{V_{1, BR}}{I_{BR}}$$

$$R_{eq} = R_1 + R_2' = \frac{P_{1, BR}}{I_{BR}^2}$$

$$X_{eq} = X_1 + X_2' = \sqrt{Z_{eq}^2 - R_{eq}^2}$$

* Stator resistance $R_1$ is measured directly using DC multimeter and multiplied by 1.2 to account for skin effect ($R_{1, AC} = 1.2 R_{1, DC}$).
* Rotor resistance referred to stator: $R_2' = R_{eq} - R_{1, AC}$.
* Reactance distribution:
  * NEMA Design A & D: $X_1 = 0.5 X_{eq}, X_2' = 0.5 X_{eq}$
  * NEMA Design B: $X_1 = 0.4 X_{eq}, X_2' = 0.6 X_{eq}$
  * NEMA Design C: $X_1 = 0.3 X_{eq}, X_2' = 0.7 X_{eq}$

---

## 1.8 Circle Diagram Construction & Interpretation

The circle diagram is a graphical representation of the locus of stator current vector $\vec{I}_1$ as slip $s$ varies from 0 to 1 (and beyond).

```
  y-axis (Active Power / Voltage Axis V1)
    ▲
    │                                  Circle Locus (Diameter HK parallel to x-axis)
    │                             * * * * *
    │                         *               *  P (Operating Point for current I1)
    │                       *                   *
    │                      *                     *
    │   O' (No Load Point) *                       *  W (Blocked Rotor Point s=1)
    │---*-------------------------------------------*------------► x-axis (Reactive Power)
    │  /                                            │
    │ /                                             │
    │/ I0                                           │
    O-----------------------------------------------+---------------------
```

### Construction Procedure:
1. **Choose Scaling Factors**:
   * Current scale: $1\text{ cm} = K_I \text{ Amperes}$.
   * Power scale: $1\text{ cm} = \sqrt{3} V_L K_I \text{ Watts}$.
2. **Plot No-Load Point $O'$**: Draw $\vec{I}_0$ at power factor angle $\phi_0$ lagging $V_1$ (y-axis). $OO'$ represents no-load current.
3. **Draw Horizontal Reference Line**: Pass horizontal line through $O'$ parallel to x-axis.
4. **Plot Blocked Rotor Point $W$ (Adjusted to Rated Voltage)**: Calculate blocked rotor current at rated voltage $I_{BR, rated} = I_{BR} \left(\frac{V_{rated}}{V_{BR}}\right)$. Draw $\vec{I}_{BR, rated}$ vector $OW$ at angle $\phi_{BR}$.
5. **Join $O'W$**: $O'W$ is the **Output Line**.
6. **Construct Circle Locus**: Draw perpendicular bisector of chord $O'W$. Its intersection with the horizontal reference line through $O'$ gives center $C$. Draw circular arc passing through $O'$ and $W$.
7. **Draw Torque Line $O'K$**:
   * Divide vertical line from $W$ to horizontal reference ($WD$) at point $E$ such that:

$$\frac{WE}{ED} = \frac{R_2'}{R_1}$$

   * Join $O'E$. $O'E$ is the **Torque Line**.

### Operating Performance Extraction at any Load Current $OP$:
* **Stator Input Power**: $P_{in} = PT \times \text{Power Scale}$
* **Rotor Copper Loss**: $P_{cu2} = QS \times \text{Power Scale}$
* **Stator Copper Loss**: $P_{cu1} = ST \times \text{Power Scale}$
* **Fixed (No-Load) Losses**: $P_{fixed} = TN \times \text{Power Scale}$
* **Rotor Mechanical Power Output**: $P_{out} = PQ \times \text{Power Scale}$
* **Electromagnetic Torque ($T_e$)**: $T_e = PS \times \text{Power Scale / } \omega_s$
* **Efficiency**: $\eta = \frac{PQ}{PT}$
* **Slip**: $s = \frac{QS}{PS}$
* **Power Factor**: $\cos\phi_1 = \cos(\angle V_1OP)$
* **Maximum Output Power**: Distance from highest point on circle to line $O'W$.
* **Maximum Torque**: Distance from point on circle with tangent parallel to torque line $O'E$.

---

## 1.9 Starting Methods for 3-Phase Induction Motors

Starting current can be 5 to 8 times full-load current. To avoid line voltage drops, reduced voltage starting techniques are employed.

```
                   Direct-On-Line (DOL) ─────── Full Voltage V1 applied
                                                      │
                                   ┌──────────────────┴──────────────────┐
                                   │                                     │
                        Stator Reduced Voltage                  Rotor Resistance Insertion
                        ┌──────────┴──────────┐                 (Slip-Ring Motors Only)
                        │                     │                          │
                 Star-Delta (Y-Δ)      Auto-Transformer            External Rheostat
                 V_phase = V_L / √3    V_stator = x · V_L              R_ext added
```

### Mathematical Comparison of Starting Methods

| Starting Method | Stator Applied Voltage at Start ($V_{st}$) | Starting Line Current ($I_{st, line}$) | Starting Torque ($T_{st}$) | $T_{st} / T_{fl}$ Ratio |
| :--- | :--- | :--- | :--- | :--- |
| **Direct-on-Line (DOL)** | $V_L$ | $I_{sc}$ | $T_{sc}$ | $\left(\frac{I_{sc}}{I_{fl}}\right)^2 \cdot s_{fl}$ |
| **Star-Delta ($\text{Y}-\Delta$)** | $\frac{V_L}{\sqrt{3}}$ | $\frac{1}{3} I_{sc}$ | $\frac{1}{3} T_{sc}$ | $\frac{1}{3} \left(\frac{I_{sc}}{I_{fl}}\right)^2 \cdot s_{fl}$ |
| **Auto-Transformer** (Tapping $x$) | $x \cdot V_L$ | $x^2 \cdot I_{sc}$ | $x^2 \cdot T_{sc}$ | $x^2 \left(\frac{I_{sc}}{I_{fl}}\right)^2 \cdot s_{fl}$ |
| **Rotor Resistance** (WRIM) | $V_L$ | Reduced by $R_{ext}$ | Maximum ($T_{max}$ attainable if $R_{ext} = s_{mT}X_{eq} - R_2'$) | High starting torque with minimum line current |

---

## 1.10 Speed Control Techniques

### 1. Stator Voltage Control ($V$ Control)
Torque $T_e \propto V_1^2$. Reducing $V_1$ lowers the torque curve, increasing slip $s$ for a given load torque. Limited speed range; high rotor copper losses at low speeds.

### 2. Variable Voltage Variable Frequency ($V/f$) Control (Inverter Drive)
Maintains constant air-gap flux density $\Phi_m \approx \frac{V_1}{f}$.
* Below rated frequency: Keep $\frac{V}{f} = \text{constant}$ to avoid magnetic saturation.
* Above rated frequency: Keep $V = V_{rated}$ constant (field weakening region, torque drops $\propto \frac{1}{f}$).

### 3. Pole Changing Method (Consequent Poles / Dahlander Winding)
By reversing current direction through half of stator coils, number of poles $P$ changes in 2:1 ratio ($P \to P/2$), changing $N_s = 120f/P$ discretely.

### 4. Rotor Resistance Control (Slip-Ring Motors)
Adding external resistance $R_{ext}$ shifts slip at max torque $s_{mT} = \frac{R_2' + R_{ext}}{X_{eq}}$ without altering breakdown torque magnitude. High speed reduction causes poor efficiency due to heat dissipation in $R_{ext}$.

### 5. Slip Power Recovery Schemes (Kramer & Scherbius Systems)
Instead of wasting rotor slip power ($P_{cu2} = s P_{ag}$) in external resistors, the slip power is extracted via slip rings, rectified to DC, and fed back to AC mains via inverter (Static Kramer Drive) or used to drive an auxiliary motor (Static Scherbius Drive).

```
  [Stator] ◄── AC Grid Voltage (f)
     │
 [Induction Motor]
     │ Slip Frequency Power (s · f)
  [3-Phase Diode Bridge Rectifier]
     │ DC Power
  [Thyristor Inverter (Line-Commutated)]
     │ Re-injected AC Power at Line Frequency (f)
     └──► [Step-Up Transformer] ──► AC Grid
```

---

## 1.11 Electric Braking Methods

### 1. Plugging (Reverse Current Braking)
* **Method**: Swap any two stator supply phases while running.
* **Physics**: Direction of RMF rotates in reverse (at $-N_s$). Slip becomes:

$$s_{plug} = \frac{-N_s - N}{-N_s} = \frac{N_s + N}{N_s} = 1 + (1 - s) = 2 - s$$

* At full speed, $s_{plug} \approx 2.0$. High kinetic energy dissipated as heat in rotor. Mechanical brake/zero-speed switch opens contactor when speed hits zero to prevent motor reversing.

### 2. Dynamic (Rheostatic) Braking
* **Method**: Stator is disconnected from 3-phase AC supply and immediately connected to a DC supply source.
* **Physics**: Stationary magnetic field established in air gap. Rotating rotor conductors cut static field, operating as an alternator supplying energy to rotor resistance. Mechanical energy converted to heat in rotor circuit.

### 3. Regenerative Braking
* **Method**: Occurs naturally when motor rotor is driven mechanically above synchronous speed ($N > N_s$).
* **Physics**: Slip $s = \frac{N_s - N}{N_s} < 0$ (negative slip). Torque $T_e$ becomes negative (opposes rotation). Rotor feeds mechanical energy back into AC electrical supply grid. Used in electric trains downhill or hoist lowering.

---

# MODULE 2: SYNCHRONOUS GENERATORS (ALTERNATORS)

## 2.1 Constructional Comparison: Cylindrical vs. Salient Pole Rotors

```
      CYLINDRICAL (NON-SALIENT) ROTOR              SALIENT POLE ROTOR
           Smooth Outer Surface                   Projecting (Salient) Poles
               ┌─────────┐                            ┌───┐   ┌───┐
            ┌──┘         └──┐                         │ N │   │ S │
           ┌┘     slots    └┐                        └───┘   └───┘
           │  (Wound Rotor) │                           │       │
           └┐             ┌┘                         ┌───┐   ┌───┐
            └──┐         ┌──┘                        │ S │   │ N │
               └─────────┘                            └───┘   └───┘
```

| Feature / Property | Cylindrical (Non-Salient Pole) Rotor | Salient Pole Rotor |
| :--- | :--- | :--- |
| **Mechanical Geometry** | Smooth, un-projected uniform cylinder. Slots covering top 2/3 of rotor circumference. | Projecting pole shoes bolted to a central rotor spider structure. Non-uniform air gap (smallest at pole center, largest between poles). |
| **Air Gap** | Uniform radial air gap across entire circumference. | Large non-uniform air gap; minimum at pole center ($d$-axis), maximum at inter-polar region ($q$-axis). |
| **Direct & Quadrature Axis Reactances** | Direct axis reactance $X_d = X_q$ quadrature axis reactance. | $X_d > X_q$ due to reluctance difference in magnetic paths. |
| **Number of Poles & Speed** | 2 or 4 poles. High rotational speeds (1500 - 3000 RPM at 50 Hz). | Large number of poles (8 to 80+ poles). Low/medium speed (100 - 750 RPM). |
| **Prime Mover Drive** | High-speed Steam Turbines, Gas Turbines (Turbo-alternators). | Low-speed Hydro-turbines (Hydro-generators), Diesel Engines. |
| **Damper Windings** | Not explicitly required; solid steel rotor body provides natural damping against hunting. | Explicit copper damper bars inserted into face of pole shoes, short-circuited at ends by ring segments. |
| **Mechanical Strength** | Extremely high mechanical rotor integrity; withstands high centrifugal stress. | Lower structural speed limits due to projecting pole mass stress. |
| **Axial Length vs Diameter** | Large axial length ($L$), small rotor diameter ($D$). | Large rotor diameter ($D$), short axial length ($L$). |

---

## 2.2 Derivation of Winding Factors ($K_p$ and $K_d$)

Stator windings are short-pitched (fractional pitch) and distributed in multiple slots to eliminate spatial field EMF harmonics (3rd, 5th, 7th) and produce pure sinusoidal terminal voltages.

### 1. Pitch Factor / Coil Span Factor ($K_p$ or $K_c$)
Defined as the phasor sum of induced EMFs in two coil sides divided by their arithmetic sum.
* Full pole pitch angle $\beta = 180^\circ$ electrical.
* Short-pitch angle $\epsilon = 180^\circ - \text{Coil Span}$.

```
                 Phase EMF E_coil
                     ▲
                    / \
      E_side1      /   \     E_side2
                  /  ε/2\
                 /_______│
```

Vector addition of two equal coil-side EMFs $E$:

$$K_p = \frac{\text{Vector Sum of Coil Side EMFs}}{\text{Arithmetic Sum of Coil Side EMFs}} = \frac{2 E \cos(\epsilon/2)}{2 E} = \cos\left(\frac{\epsilon}{2}\right)$$

*To eliminate an $h$-th order spatial harmonic EMF:* Choose short-pitch angle $\epsilon = \frac{180^\circ}{h}$.

### 2. Distribution Factor ($K_d$)
Defined as the phasor sum of EMFs induced in $m$ slots per pole per phase divided by their arithmetic sum.
* $m = \text{number of slots per pole per phase} = \frac{S}{P \cdot m_{phase}}$
* $\gamma = \text{slot angle in electrical degrees} = \frac{180^\circ \cdot P}{S}$

Phasors of $m$ slot EMFs form segments of a regular polygon circumscribed by a circle of radius $R$:

$$\text{Arithmetic Sum} = m \cdot E_{slot} = m \cdot \left(2 R \sin\frac{\gamma}{2}\right)$$

$$\text{Phasor Sum (Resultant EMF)} = 2 R \sin\left(\frac{m \gamma}{2}\right)$$

$$K_d = \frac{\text{Phasor Sum}}{\text{Arithmetic Sum}} = \frac{2 R \sin\left(\frac{m \gamma}{2}\right)}{m \cdot 2 R \sin\left(\frac{\gamma}{2}\right)} = \frac{\sin\left(\frac{m \gamma}{2}\right)}{m \sin\left(\frac{\gamma}{2}\right)}$$

*Combined Winding Factor ($K_w$)*:

$$K_w = K_p \cdot K_d$$

---

## 2.3 EMF Equation Derivation

Let:
* $\Phi = \text{Flux per pole [Webers]}$
* $P = \text{Number of rotor poles}$
* $f = \text{Frequency of generated voltage [Hz]}$
* $N = \text{Rotor speed [RPM]} = \frac{120 f}{P}$
* $T_{ph} = \text{Series turns per phase} = \frac{Z_{ph}}{2}$

Average EMF induced per conductor in one revolution (time $\Delta t = \frac{60}{N}$ seconds):

$$e_{avg, conductor} = \frac{\Delta \Phi}{\Delta t} = \frac{P \cdot \Phi}{\frac{60}{N}} = \frac{P \Phi N}{60} \quad [\text{Volts}]$$

Substitute $N = \frac{120 f}{P}$:

$$e_{avg, conductor} = \frac{P \Phi}{60} \left(\frac{120 f}{P}\right) = 2 f \Phi \quad [\text{Volts}]$$

Average EMF per phase (for $Z_{ph} = 2 T_{ph}$ conductors connected in series):

$$E_{avg, ph} = 2 f \Phi Z_{ph} = 2 f \Phi (2 T_{ph}) = 4 f \Phi T_{ph} \quad [\text{Volts}]$$

For a pure sine wave, Form Factor $k_f = \frac{E_{rms}}{E_{avg}} = \frac{\pi}{2\sqrt{2}} \approx 1.11$.

Therefore, the RMS voltage induced per phase considering short-pitching and distribution is:

$$E_{rms, ph} = k_f \cdot E_{avg, ph} \cdot K_p K_d = 4.44 K_p K_d f \Phi T_{ph} \quad [\text{Volts}]$$

---

## 2.4 Armature Reaction & Phasor Diagrams under Various Power Factors

Armature reaction is the effect of armature flux ($\Phi_a$) produced by stator load current on the main field flux ($\Phi_f$) produced by DC field winding.

```
 Power Factor       Armature Flux Direction vs Main Flux       Net Effect on Field
───────────────────────────────────────────────────────────────────────────────────
 UPF (cos φ = 1)   Cross-Magnetizing (at 90° electrical)       Distorts main flux
 Lagging PF (0)    Directly Opposing (180° out of phase)      Demagnetizing (E terminal drops)
 Leading PF (0)    Directly Assisting (In Phase)              Magnetizing (E terminal rises)
```

```mermaid
graph LR
    A["Armature Reaction"] --> B["UPF: Pure Cross-Magnetizing"]
    A --> C["Lagging PF: Demagnetizing + Cross-Mag"]
    A --> D["Leading PF: Magnetizing + Cross-Mag"]
```

### Complete Phasor Diagrams Equations:
Let:
* $\vec{V}_t = \text{Terminal Phase Voltage Vector (Reference } V_t \angle 0^\circ)$
* $\vec{I}_a = I_a \angle \mp \phi \text{ Armature Current Vector}$
* $R_a = \text{Armature Winding Resistance per phase}$
* $X_s = \text{Synchronous Reactance per phase} = X_l + X_{ar}$ ($X_l$: leakage reactance, $X_{ar}$: armature reaction reactance)

$$\vec{E}_f = \vec{V}_t + \vec{I}_a R_a + j \vec{I}_a X_s = E_f \angle \delta$$

where $\delta$ is the **Power Angle / Rotor Load Angle**.

#### 1. Unity Power Factor ($\cos\phi = 1.0$, $\phi = 0^\circ$):

$$E_f = \sqrt{(V_t + I_a R_a)^2 + (I_a X_s)^2}$$

$$\delta = \tan^{-1}\left(\frac{I_a X_s}{V_t + I_a R_a}\right)$$

#### 2. Lagging Power Factor ($\cos\phi$, current lags voltage by $\phi$):

$$E_f = \sqrt{(V_t \cos\phi + I_a R_a)^2 + (V_t \sin\phi + I_a X_s)^2}$$

$$\delta = \tan^{-1}\left(\frac{V_t \sin\phi + I_a X_s}{V_t \cos\phi + I_a R_a}\right) - \phi$$

#### 3. Leading Power Factor ($\cos\phi$, current leads voltage by $\phi$):

$$E_f = \sqrt{(V_t \cos\phi + I_a R_a)^2 + (V_t \sin\phi - I_a X_s)^2}$$

$$\delta = \tan^{-1}\left(\frac{V_t \sin\phi - I_a X_s}{V_t \cos\phi + I_a R_a}\right) + \phi$$

---

## 2.5 Voltage Regulation Determination Methods

Percentage Voltage Regulation is defined as:

$$\%\text{ Regulation} = \frac{|\vec{E}_f| - |\vec{V}_t|}{|\vec{V}_t|} \times 100\% \quad (\text{at rated load and constant field current } I_f)$$

### 1. Synchronous Impedance (EMF) Method — Pessimistic Method
Uses Open Circuit Characteristic (OCC) and Short Circuit Characteristic (SCC).

```
   Voltage/Current
          ▲
          │           / OCC (Air gap line)
          │          /
          │         /   / SCC (Straight line through origin)
          │        /   /
          │       /   /
          │      /   /
          └─────┴───┴────────────────► Field Current If
```

* **Procedure**:
  1. From OCC, read open-circuit phase voltage $E_{1, oc}$ at field current $I_{f1}$.
  2. From SCC, read short-circuit phase current $I_{1, sc}$ at the same field current $I_{f1}$.
  3. Calculate Synchronous Impedance: $Z_s = \frac{E_{1, oc}}{I_{1, sc}} \quad [\Omega]$.
  4. Calculate Synchronous Reactance: $X_s = \sqrt{Z_s^2 - R_a^2} \quad [\Omega]$.
  5. Calculate $E_f$ using the lagging/leading phasor equation above.
* *Why Pessimistic?* Unsaturated value of $X_s$ is used, giving a higher calculated regulation than actual.

### 2. Ampere-Turn (MMF) Method — Optimistic Method
Treats all field components in terms of field MMF vectors ($\vec{F}$).

* **Procedure**:
  1. Determine $\vec{F}_{v}$ (MMF required to produce terminal voltage $V_t$ on OCC air gap line).
  2. Determine $\vec{F}_{ar}$ (MMF required to overcome armature reaction from SCC at rated current $I_{sc}$).
  3. Vectorially combine field MMF components:

$$\vec{F}_R = \vec{F}_v + \vec{F}_{ar}$$

$$\text{Lagging PF: } F_R = \sqrt{F_v^2 + F_{ar}^2 + 2 F_v F_{ar} \sin\phi}$$

$$\text{Leading PF: } F_R = \sqrt{F_v^2 + F_{ar}^2 - 2 F_v F_{ar} \sin\phi}$$

  4. Read internal generated voltage $E_f$ corresponding to total MMF $F_R$ on OCC curve.
* *Why Optimistic?* Ignores magnetic saturation under load, giving lower regulation than actual.

### 3. ZPF / Potier Triangle Method — Most Accurate Method
Separates leakage reactance drop ($I_a X_l$) from armature reaction MMF ($F_{ar}$).

```
   Voltage E
       ▲                    OCC Curve
       │                   * * *
       │                *  /|
       │              *   / | Potier Triangle
       │            *    /  | (Vertical leg = Ia · Xl)
       │          *     /   | (Horizontal leg = Far)
       │        *      /____| ZPF Curve
       └───────┴──────────────────────► Field Current If
```

* **Steps to Construct Potier Triangle**:
  1. Draw OCC and ZPF (Zero Power Factor lagging) curve at rated current.
  2. Mark point $P$ on ZPF curve at rated voltage.
  3. Draw line $PQ$ equal to field current at short circuit ($I_{f, sc}$).
  4. Draw line $Q M$ parallel to initial air-gap slope of OCC, intersecting OCC at point $A$.
  5. Drop perpendicular $AB$ onto $PQ$.
  6. Length $AB$ (in Volts) represents **Armature Leakage Reactance Drop ($I_a X_l$)** $\implies X_l = \frac{AB}{I_{a, rated}}$.
  7. Length $BP$ (in Field Amperes) represents **Armature Reaction MMF ($F_{ar}$)**.
  8. Calculate intermediate voltage $\vec{E}_1 = \vec{V}_t + \vec{I}_a R_a + j \vec{I}_a X_l$.
  9. Find $F_1$ from OCC corresponding to $E_1$. Add $F_{ar}$ vectorially to get total field current $F_R$, and find $E_f$ from OCC.

### 4. Short Circuit Ratio (SCR)

$$\text{SCR} = \frac{\text{Field current required to produce rated voltage on OCC}}{\text{Field current required to produce rated short circuit current on SCC}} = \frac{I_{f1}}{I_{f2}}$$

$$\text{SCR} \approx \frac{1}{X_{s, pu} \text{ (unsaturated)}}$$

* Large SCR ($\approx 1.0 - 1.5$ in Hydro-generators): Large air gap, smaller $X_s$, stable, better voltage regulation, larger size/cost.
* Small SCR ($\approx 0.5 - 0.7$ in Turbo-alternators): Smaller air gap, higher $X_s$, less stable, cheaper/compact.

---

## 2.6 Parallel Operation & Synchronizing

### Conditions for Synchronization of Alternators:
1. **Voltage Equality**: Terminal RMS voltage of incoming machine = Grid line voltage ($V_{inc} = V_{grid}$).
2. **Frequency Equality**: Frequency of incoming machine = Grid frequency ($f_{inc} = f_{grid}$).
3. **Phase Sequence Equality**: Phase sequence of incoming machine must match grid (e.g., A-B-C).
4. **Phase Angle Match**: Phase angle difference between corresponding phases must be zero at closing instant ($\delta = 0$).

### Synchronizing Methods:
* **Three Dark Lamps Method**: Lamps connected across matching phases (A-A', B-B', C-C'). When fully synchronized, all 3 lamps go completely dark simultaneously.
* **Two Bright One Dark Lamp Method**: Lamps cross-connected. Provides direction indication of whether incoming machine is running fast or slow.
* **Synchroscope Method**: Pointer rotates on dial. Pointer speed = frequency difference ($f_{inc} - f_{grid}$). Pointer points straight up at 12 o'clock when phase and frequency match. Circuit breaker closed when pointer is stationary at 12 o'clock.

---

## 2.7 Two-Reaction Theory (Blondel's Method) for Salient Pole Alternators

In salient pole machines, the air-gap reluctance along the pole axis ($d$-axis) is minimum, whereas reluctance along the inter-polar space ($q$-axis) is maximum. Thus, $X_d \neq X_q$.

```
                  q-axis (Inter-polar High Reluctance Path)
                                 ▲
                                 │
                                 │      d-axis (Direct Pole Low Reluctance Path)
                                 │     ◄──────────────────►
                                 │
                                 │
```

Armature current $\vec{I}_a$ is decomposed into two orthogonal components:
* $I_d = I_a \sin(\psi)$: Direct-axis current component along main pole axis.
* $I_q = I_a \cos(\psi)$: Quadrature-axis current component along inter-polar axis.

where $\psi = \phi + \delta$ is the angle between $\vec{I}_a$ and excitation voltage $\vec{E}_f$.

### Salient Pole Alternator Voltage Equation:

$$\vec{E}_f = \vec{V}_t + \vec{I}_a R_a + j \vec{I}_d X_d + j \vec{I}_q X_q$$

### Determination of $X_d$ and $X_q$ via Slip Test:
1. Driven at speed slightly different from synchronous speed ($N \approx N_s \pm 1\%$), field winding unexcited (open-circuited).
2. Reduced 3-phase voltage applied to stator.
3. Oscilloscope / multimeter measures minimum and maximum stator voltage and current envelopes:

$$X_d = \frac{V_{max, phase}}{I_{min, phase}}$$

$$X_q = \frac{V_{min, phase}}{I_{max, phase}}$$

---

## 2.8 Derivation of Power-Angle Equation for Salient Pole Generator

Neglecting armature resistance ($R_a \approx 0$), phasor projections along $d$ and $q$ axes yield:

$$V_d = V_t \sin\delta = I_q X_q \implies I_q = \frac{V_t \sin\delta}{X_q}$$

$$V_q = V_t \cos\delta = E_f - I_d X_d \implies I_d = \frac{E_f - V_t \cos\delta}{X_d}$$

Active power output per phase $P_{ph}$:

$$P_{ph} = V_d I_d + V_q I_q$$

Substitute $V_d, V_q, I_d, I_q$:

$$P_{ph} = (V_t \sin\delta) \left(\frac{E_f - V_t \cos\delta}{X_d}\right) + (V_t \cos\delta) \left(\frac{V_t \sin\delta}{X_q}\right)$$

$$P_{ph} = \frac{E_f V_t}{X_d} \sin\delta - \frac{V_t^2}{X_d} \sin\delta \cos\delta + \frac{V_t^2}{X_q} \sin\delta \cos\delta$$

Using $\sin\delta \cos\delta = \frac{1}{2}\sin 2\delta$:

$$P_{ph} = \frac{E_f V_t}{X_d} \sin\delta + \frac{V_t^2}{2} \left( \frac{1}{X_q} - \frac{1}{X_d} \right) \sin 2\delta$$

Total 3-phase Active Power $P_{total}$:

$$P = \frac{3 E_f V_t}{X_d} \sin\delta + \frac{3 V_t^2}{2} \left( \frac{X_d - X_q}{X_d X_q} \right) \sin 2\delta \quad [\text{Watts}]$$

```
 Power (P)
    ▲
    │             Total Power P = Excitation Power + Reluctance Power
    │                * * * * *
    │              *    /      *
    │            *     /         *   Excitation Power Component [Ef Vt / Xd sin(δ)]
    │           *     /            *
    │          *     /               *  Reluctance Power Component [∝ sin(2δ)]
    │─────────*─────/──────────────────*────────► Load Angle δ
             0°    45°                90°
```

### Components of Power:
1. **Excitation Power ($P_{exc}$)**: $\frac{3 E_f V_t}{X_d} \sin\delta$. Depends on field current $E_f$. Peak occurs at $\delta = 90^\circ$.
2. **Reluctance Power ($P_{rel}$)**: $\frac{3 V_t^2}{2} \left(\frac{X_d - X_q}{X_d X_q}\right) \sin 2\delta$. Exists even if field excitation $E_f = 0$ due to rotor saliency ($X_d > X_q$). Peak occurs at $\delta = 45^\circ$.

*For Cylindrical Rotor Machine ($X_d = X_q = X_s$):* Reluctance power vanishes:

$$P_{cylindrical} = \frac{3 E_f V_t}{X_s} \sin\delta$$

---

# MODULE 3: SYNCHRONOUS MOTORS

## 3.1 Principle of Operation & Non-Self-Starting Nature

A synchronous motor operates at constant synchronous speed ($N = N_s = \frac{120 f}{P}$) from no load to full load.

### Why non-self-starting?
When 3-phase AC voltage is applied to stator, a rapidly rotating magnetic field (RMF) is established at $N_s$ (e.g., 3000 RPM at 50 Hz, 2-pole). Due to mechanical inertia, the heavy rotor cannot accelerate instantly.
* During the first half-cycle, stator pole attracts rotor pole in forward direction.
* Half a cycle later ($1/100\text{ sec}$), stator pole polarity flips, pulling rotor in opposite direction.
* Net average starting torque is **zero** ($T_{avg} = 0$).

### Starting Techniques:
1. **Damper Windings (Amortisseur Winding)**: Embedded in salient pole faces. Motor starts as squirrel-cage induction motor. When speed reaches $\approx 95 - 98\% N_s$, DC field is switched ON; rotor pulls into step (synchronizes).
2. **Pony Motor**: External auxiliary induction motor accelerates main motor up to synchronous speed before AC line breaker is closed.
3. **Variable Frequency Drive (VFD)**: Frequency $f$ starts from 0 Hz and ramps up smoothly, keeping $N_s$ locked with rotor.

---

## 3.2 Phasor Diagrams under Variable Excitation

Synchronous motor power equation per phase:

$$\vec{V}_t = \vec{E}_b + \vec{I}_a Z_s = \vec{E}_b + \vec{I}_a (R_a + j X_s)$$

$$\vec{E}_b = \vec{V}_t - \vec{I}_a (R_a + j X_s) \quad (\text{where } \vec{E}_b \text{ is counter-EMF, } E_b \propto \Phi_f)$$

```mermaid
graph TD
    A["Excitation Levels"] --> B["Normal Excitation: Eb ≈ Vt (cos φ = 1.0 UPF)"]
    A --> C["Under-Excitation: Eb < Vt (Lagging PF - Absorbs Q)"]
    A --> D["Over-Excitation: Eb > Vt (Leading PF - Supplies Q)"]
```

---

## 3.3 Derivation of V-Curves and Inverted V-Curves

### V-Curves ($I_a$ vs $I_f$ at constant shaft load)
Mechanical load power $P_{mech} = 3 V_t I_a \cos\phi$ is held constant.
* As field current $I_f$ increases from low values (under-excitation):
  1. Armature current $I_a$ is high and lagging.
  2. $I_a$ decreases to a minimum value at Unity Power Factor ($\cos\phi = 1.0$).

$$I_{a, min} = \frac{P_{per\_phase}}{V_t}$$

  3. As $I_f$ is increased further (over-excitation), $I_a$ increases again, now with a leading power factor.

```
 Stator Current Ia                                 Power Factor cos φ
       ▲                                                  ▲
       │   V-Curves               Inverted V-Curves       │   Unity PF (1.0)
       │  \   Full Load   /            /  \  Full Load    ├───*───*───*───
       │   \   /  \      /            /    \              │  /     \
       │    \ /    \    /            /      \             │ /       \
       │     *      \  /            /        \            │/         \
       └─────┴───────┴──────► If   └──────────┴─────────► If
           Under    Over              Under    Over
           Excite   Excite            Excite   Excite
```

### Inverted V-Curves ($\cos\phi$ vs $I_f$)
Power factor $\cos\phi$ starts low lagging, rises to peak of $1.0$ at normal excitation, and drops off with leading power factor under over-excitation.

---

## 3.4 Synchronous Condenser Application

An **over-excited synchronous motor running at zero mechanical load** draws purely leading reactive power ($Q = 3 V_t I_a \sin\phi$). It behaves as a variable continuous static capacitor bank.

Used at industrial substations to improve overall plant power factor and regulate grid voltage.

---

## 3.5 Permanent Magnet Synchronous Motors (PMSM)

Replaces field winding and slip rings with high energy density rare-earth permanent magnets (Neodymium-Iron-Boron $\text{NdFeB}$ or Samarium-Cobalt $\text{SmCo}$) on rotor.

* **Advantages**: Zero rotor copper loss, high power density, superior efficiency, no maintenance.
* **Control**: Requires VFD with Field Oriented Control (FOC) or Direct Torque Control (DTC) for vector alignment.

---

# MODULE 4: SINGLE-PHASE INDUCTION MOTORS

## 4.1 Double Revolving Field Theory Derivation

A single-phase pulsating magnetic flux along a fixed space axis can be represented mathematically as:

$$B(\theta, t) = B_m \cos(\theta) \cos(\omega t)$$

Using trigonometric product-to-sum identity $\cos A \cos B = \frac{1}{2}[\cos(A - B) + \cos(A + B)]$:

$$B(\theta, t) = \frac{1}{2} B_m \cos(\omega t - \theta) + \frac{1}{2} B_m \cos(\omega t + \theta)$$

### Interpretation:
A single-phase pulsating magnetic field is equivalent to two identical magnetic fields rotating in opposite directions at synchronous speed $\omega_s$:
1. **Forward Rotating Field ($B_f$)**: Magnitude $\frac{1}{2} B_m$, rotating clockwise at speed $+N_s$.
2. **Backward Rotating Field ($B_b$)**: Magnitude $\frac{1}{2} B_m$, rotating counter-clockwise at speed $-N_s$.

```
 Forward Field Bf (Speed +Ns) ──►   ◄── Backward Field Bb (Speed -Ns)
              \                       /
               \                     /
                ▼                   ▼
           Net Torque at N=0: Tf + Tb = 0 (Zero Starting Torque)
```

### Slip Calculations under Double Revolving Field Theory:
Let rotor speed be $N$ in forward direction:
* **Forward Slip ($s_f$)**:

$$s_f = s = \frac{N_s - N}{N_s}$$

* **Backward Slip ($s_b$)**:

$$s_b = \frac{-N_s - N}{-N_s} = \frac{N_s + N}{N_s} = \frac{N_s + N_s(1 - s)}{N_s} = 2 - s$$

### Torque Production:
At standstill ($N = 0 \implies s = 1.0$):

$$s_f = 1.0, \quad s_b = 2 - 1 = 1.0$$

Forward electromagnetic torque $T_f$ equals backward torque $T_b$ in magnitude but opposite in direction:

$$T_{net} = T_f - T_b = 0$$

Therefore, a single-phase induction motor has **zero starting torque** and is not self-starting! However, if initiated in either direction by external force, $T_f \neq T_b$ and the motor accelerates in that direction.

---

## 4.2 Equivalent Circuit Based on Double Revolving Field Theory

```
            I1 ─── R1 ────── jX1 ─────┬──────────────┬──────────────
                                     │              │
                                  ┌──┴──┐        ┌──┴──┐
                                  │ Rf  │        │ Rb  │
                                  │ jXf │        │ jXb │
                                  └──┬──┘        └──┬──┘
                                     │              │
            V1 ──────────────────────┴──────────────┴──────────────
```

The stator impedance is $Z_1 = R_1 + j X_1$.
The air-gap field impedance is split into forward ($Z_f$) and backward ($Z_b$) components:

$$\vec{Z}_f = R_f + j X_f = \frac{j X_m}{2} \parallel \left( \frac{R_2'}{2s} + j \frac{X_2'}{2} \right)$$

$$\vec{Z}_b = R_b + j X_b = \frac{j X_m}{2} \parallel \left( \frac{R_2'}{2(2-s)} + j \frac{X_2'}{2} \right)$$

Total Input Impedance $Z_{input}$:

$$Z_{input} = R_1 + j X_1 + \vec{Z}_f + \vec{Z}_b$$

Developed Torque:

$$T_e = \frac{I_1^2}{\omega_s} (R_f - R_b) \quad [\text{N}\cdot\text{m}]$$

---

## 4.3 No-Load & Blocked Rotor Tests for 1-Phase IM

### No-Load Test ($s \approx 0 \implies 2-s \approx 2$):
* $R_f$ is high (magnetizing path dominates), $R_b \approx \frac{R_2'}{4}$.

$$X_{NL} = X_1 + \frac{X_m}{2} + \frac{X_2'}{2}$$

$$P_{NL} = V_{NL} I_{NL} \cos\phi_{0}$$

### Blocked Rotor Test ($s = 1.0 \implies s_f = s_b = 1.0$):
* $X_m$ path neglected due to low rotor impedance.

$$R_{eq} = R_1 + R_2' = \frac{P_{BR}}{I_{BR}^2}$$

$$X_{eq} = X_1 + X_2' = \sqrt{\left(\frac{V_{BR}}{I_{BR}}\right)^2 - R_{eq}^2}$$

---

## 4.4 Types & Starting Methods of Single-Phase Induction Motors

To make the motor self-starting, an **Auxiliary Winding** spatial displaced by $90^\circ$ electrical from Main Winding is introduced to create a pseudo 2-phase rotating magnetic field.

```
       Phase Winding Layout                    Starting Torque Characteristics
    ┌─────────────────────────┐               Torque T
    │   Main Winding (Lm)     │                  ▲
    │   Aux Winding (La + Z)  │                  │       Capacitor Start
    └────────────┬────────────┘                  │        /
                 │                               │       /  Split Phase
         ┌───────┴───────┐                       │      /  /
         │               │                       │     /  /
   Split-Phase     Capacitor-Start               └────┴──┴────────► Speed N
   (High R/X)      (Series Cap C)
```

| Type | Circuit Mechanism | Phase Difference ($\alpha$) | Starting Torque ($T_{st}$) | Key Features & Applications |
| :--- | :--- | :--- | :--- | :--- |
| **Split-Phase Motor** | Aux winding designed with high resistance ($R_a$) and low reactance ($X_a$). Centrifugal switch opens aux winding at $75\% N_s$. | $25^\circ - 30^\circ$ | Moderate ($1.5 - 2.0 \times T_{fl}$) | Low starting current loads: small fans, blowers, centrifugal pumps. |
| **Capacitor-Start Motor** | High value electrolytic capacitor $C_{start}$ in series with aux winding. Centrifugal switch opens at $75\% N_s$. | Near $90^\circ$ | High ($3.5 - 4.5 \times T_{fl}$) | Heavy starting load applications: compressors, refrigerators, air conditioners. |
| **Capacitor-Run (Permanent Split Cap - PSC)** | Continuous-duty oil-filled capacitor $C_{run}$ stays connected permanently in aux winding. No centrifugal switch. | $90^\circ$ at running speed | Low ($0.5 - 1.0 \times T_{fl}$) | Quiet operation, high running power factor and efficiency: ceiling fans, office equipment. |
| **Two-Value Capacitor Motor** | Uses large $C_{start}$ for high starting torque, switched out by centrifugal switch, leaving small $C_{run}$ connected. | $90^\circ$ at both starting & running | Extremely High ($4.0 \times T_{fl}$) | Heavy industrial machinery, high-torque compressors. |
| **Shaded-Pole Motor** | Salient stator poles with copper shading ring wrapped around 1/3 of pole shoe. Induced eddy current delays flux in shaded part. | Small spatial flux shift | Extremely Low ($0.3 - 0.5 \times T_{fl}$) | Very cheap, simple, low efficiency ($<30\%$): small cooling fans, toy drives. |

---

# MODULE 5: COMPREHENSIVE SOLVED ENGINEERING NUMERICAL PROBLEMS

## Problem 1: 3-Phase Induction Motor Equivalent Circuit & Performance
**Question**: A 400 V, 6-pole, 50 Hz, 3-phase star-connected induction motor has the following per-phase parameters referred to stator:
$R_1 = 0.2 \Omega, R_2' = 0.2 \Omega, X_1 = 0.6 \Omega, X_2' = 0.6 \Omega, X_m = 25 \Omega$. Stator core loss $P_{core} = 800\text{ W}$, Mechanical rotational loss $P_{rot} = 1000\text{ W}$.
For a slip $s = 0.04$ (4%), calculate using the approximate equivalent circuit:
1. Stator input current $I_1$ and overall power factor.
2. Electromagnetic torque developed $T_e$.
3. Mechanical shaft power output $P_{shaft}$ and efficiency $\eta$.

### Solution:

#### Step 1: Per-Phase Applied Voltage
$$V_1 = \frac{400}{\sqrt{3}} = 230.94 \text{ V}$$

#### Step 2: Rotor Circuit Impedance
$$\frac{R_2'}{s} = \frac{0.2}{0.04} = 5.0 \ \Omega$$

$$Z_{rotor} = \left(R_1 + \frac{R_2'}{s}\right) + j(X_1 + X_2') = (0.2 + 5.0) + j(0.6 + 0.6) = 5.2 + j1.2 \ \Omega$$

$$|Z_{rotor}| = \sqrt{5.2^2 + 1.2^2} = \sqrt{27.04 + 1.44} = \sqrt{28.48} = 5.3366 \ \Omega$$

$$\angle Z_{rotor} = \tan^{-1}\left(\frac{1.2}{5.2}\right) = 13.00^\circ$$

#### Step 3: Rotor Load Current Referred to Stator ($I_2'$)
$$I_2' = \frac{V_1}{Z_{rotor}} = \frac{230.94 \angle 0^\circ}{5.3366 \angle 13.00^\circ} = 43.27 \angle -13.00^\circ \text{ A}$$

$$I_2' = 42.16 - j 9.73 \text{ A}$$

#### Step 4: No-Load Magnetizing Current ($I_m$)
$$I_m = \frac{V_1}{j X_m} = \frac{230.94}{-j 25} = -j 9.24 \text{ A} = 9.24 \angle -90^\circ \text{ A}$$

Core loss current per phase:
$$I_c = \frac{P_{core} / 3}{V_1} = \frac{800 / 3}{230.94} = \frac{266.67}{230.94} = 1.155 \text{ A}$$

$$I_0 = I_c - j I_m = 1.155 - j 9.24 \text{ A}$$

#### Step 5: Total Stator Current ($I_1$)
$$I_1 = I_0 + I_2' = (1.155 + 42.16) + j(-9.24 - 9.73) = 43.315 - j 18.97 \text{ A}$$

$$|I_1| = \sqrt{43.315^2 + (-18.97)^2} = \sqrt{1876.19 + 359.86} = \sqrt{2236.05} = 47.287 \text{ A}$$

Power factor angle $\phi_1 = \tan^{-1}\left(\frac{18.97}{43.315}\right) = 23.63^\circ \text{ lagging}$

$$\text{Power Factor } \cos\phi_1 = \cos(23.63^\circ) = 0.9161 \text{ lagging}$$

#### Step 6: Electromagnetic Torque ($T_e$)
Synchronous speed:
$$N_s = \frac{120 \times 50}{6} = 1000 \text{ RPM}$$

$$\omega_s = \frac{2\pi \times 1000}{60} = 104.72 \text{ rad/sec}$$

Air-gap power:
$$P_{ag} = 3 \cdot (I_2')^2 \cdot \left(\frac{R_2'}{s}\right) = 3 \times (43.27)^2 \times 5.0 = 3 \times 1872.29 \times 5.0 = 28,084.35 \text{ W}$$

Electromagnetic torque:
$$T_e = \frac{P_{ag}}{\omega_s} = \frac{28084.35}{104.72} = 268.18 \text{ N}\cdot\text{m}$$

#### Step 7: Mechanical Power Output & Efficiency
Gross mechanical power developed:
$$P_{mech} = P_{ag}(1 - s) = 28084.35 \times (1 - 0.04) = 26,960.98 \text{ W}$$

Net shaft power output:
$$P_{shaft} = P_{mech} - P_{rot} = 26960.98 - 1000 = 25,960.98 \text{ W} = 25.96 \text{ kW}$$

Total stator electrical input power:
$$P_{in} = \sqrt{3} V_L I_1 \cos\phi_1 = \sqrt{3} \times 400 \times 47.287 \times 0.9161 = 30,011.6 \text{ W}$$

Overall Efficiency:
$$\eta = \frac{P_{shaft}}{P_{in}} \times 100\% = \frac{25960.98}{30011.6} \times 100\% = 86.50\%$$

---

## Problem 2: Alternator Voltage Regulation by EMF and MMF Methods
**Question**: A 3-phase, star-connected, 1000 kVA, 11 kV alternator has armature resistance $R_a = 1.5 \ \Omega/\text{phase}$.
Open-circuit test data and short-circuit test data are:
* Field current $I_f = 40\text{ A}$ produces open-circuit line voltage $V_{oc} = 11\text{ kV}$.
* Field current $I_f = 40\text{ A}$ produces short-circuit rated line current $I_{sc} = I_{rated}$.

Calculate percentage voltage regulation at full load $0.8$ power factor lagging using:
1. EMF (Synchronous Impedance) Method.
2. MMF (Ampere-Turn) Method.

### Solution:

#### Step 1: Rated Parameters
$$V_{t, phase} = \frac{11,000}{\sqrt{3}} = 6350.85 \text{ V}$$

$$I_{rated} = \frac{S}{\sqrt{3} V_L} = \frac{1,000,000}{\sqrt{3} \times 11,000} = 52.486 \text{ A}$$

#### Step 2: Part 1 — EMF Method
1. Open-circuit phase voltage at $I_f = 40\text{ A}$:

$$E_{oc, phase} = \frac{11,000}{\sqrt{3}} = 6350.85 \text{ V}$$

2. Short-circuit phase current at $I_f = 40\text{ A}$: $I_{sc} = 52.486\text{ A}$.
3. Synchronous impedance per phase:

$$Z_s = \frac{E_{oc, phase}}{I_{sc}} = \frac{6350.85}{52.486} = 121.00 \ \Omega$$

4. Synchronous reactance:

$$X_s = \sqrt{Z_s^2 - R_a^2} = \sqrt{121.00^2 - 1.5^2} = \sqrt{14641 - 2.25} = 120.99 \ \Omega$$

5. Excitation EMF $E_f$ for 0.8 PF lagging ($\cos\phi = 0.8 \implies \sin\phi = 0.6$):

$$E_f = \sqrt{(V_t \cos\phi + I_a R_a)^2 + (V_t \sin\phi + I_a X_s)^2}$$

$$V_t \cos\phi + I_a R_a = (6350.85 \times 0.8) + (52.486 \times 1.5) = 5080.68 + 78.73 = 5159.41 \text{ V}$$

$$V_t \sin\phi + I_a X_s = (6350.85 \times 0.6) + (52.486 \times 120.99) = 3810.51 + 6350.28 = 10,160.79 \text{ V}$$

$$E_f = \sqrt{5159.41^2 + 10160.79^2} = \sqrt{26,619,511.5 + 103,241,653.4} = \sqrt{129,861,164.9} = 11,395.66 \text{ V}$$

6. Percentage Regulation (EMF Method):

$$\% \text{ Regulation} = \frac{E_f - V_t}{V_t} \times 100\% = \frac{11395.66 - 6350.85}{6350.85} \times 100\% = 79.43\%$$

#### Step 3: Part 2 — MMF Method
1. Internal EMF $E_1$ to overcome $R_a$ drop:

$$E_1 = \sqrt{(V_t \cos\phi + I_a R_a)^2 + (V_t \sin\phi)^2} = \sqrt{5159.41^2 + 3810.51^2} = 6414.00 \text{ V}$$

Field current $F_v$ required to produce $E_1 = 6414\text{ V}$ on OCC air-gap line:
Since $40\text{ A}$ produces $6350.85\text{ V}$:

$$F_v = 40 \times \left(\frac{6414.00}{6350.85}\right) = 40.40 \text{ A}$$

2. Field current $F_{ar}$ required to overcome armature reaction (from SCC test): $F_{ar} = 40.0\text{ A}$.
3. Resultant MMF $F_R$ for 0.8 lagging PF ($\phi = 36.87^\circ$):

$$F_R = \sqrt{F_v^2 + F_{ar}^2 + 2 F_v F_{ar} \sin\phi}$$

$$\sin\phi = 0.6$$

$$F_R = \sqrt{40.40^2 + 40.0^2 + 2(40.40)(40.0)(0.6)} = \sqrt{1632.16 + 1600.0 + 1939.20} = \sqrt{5171.36} = 71.91 \text{ A}$$

4. Generated voltage $E_f$ corresponding to $F_R = 71.91\text{ A}$ on OCC line:

$$E_f = 6350.85 \times \left(\frac{71.91}{40}\right) = 11,417.6 \text{ V}$$

5. Percentage Regulation (MMF Method):

$$\% \text{ Regulation} = \frac{11417.6 - 6350.85}{6350.85} \times 100\% = 79.78\%$$

---

## Problem 3: Salient Pole Alternator Power-Angle & Slip Test Calculations
**Question**: A 3-phase, 400 V, star-connected salient-pole alternator has $X_d = 1.2 \ \Omega/\text{phase}$ and $X_q = 0.8 \ \Omega/\text{phase}$. Armature resistance $R_a$ is negligible. The machine delivers rated power at rated terminal voltage and unity power factor.
1. Determine excitation EMF $E_f$ and power angle $\delta$.
2. Calculate the maximum reluctance power developed if excitation field fails completely ($E_f = 0$).

### Solution:

#### Step 1: Per-Phase Parameters
$$V_t = \frac{400}{\sqrt{3}} = 230.94 \text{ V}$$

For rated current $I_a$ delivering rated power (assume $I_a = 50\text{ A}$ per phase at UPF, $\phi = 0^\circ$):

#### Step 2: Calculate Power Angle $\delta$
For UPF ($\phi = 0^\circ$):

$$\tan\delta = \frac{I_a X_q}{V_t + I_a R_a} = \frac{50 \times 0.8}{230.94 + 0} = \frac{40}{230.94} = 0.1732$$

$$\delta = \tan^{-1}(0.1732) = 9.83^\circ$$

#### Step 3: Calculate Direct and Quadrature Axis Current Components
$$\psi = \phi + \delta = 0^\circ + 9.83^\circ = 9.83^\circ$$

$$I_d = I_a \sin\psi = 50 \times \sin(9.83^\circ) = 50 \times 0.1707 = 8.54 \text{ A}$$

$$I_q = I_a \cos\psi = 50 \times \cos(9.83^\circ) = 50 \times 0.9853 = 49.27 \text{ A}$$

#### Step 4: Excitation EMF $E_f$
$$E_f = V_t \cos\delta + I_d X_d = (230.94 \times \cos 9.83^\circ) + (8.54 \times 1.2)$$

$$E_f = (230.94 \times 0.9853) + 10.25 = 227.54 + 10.25 = 237.79 \text{ V (per phase)}$$

#### Step 5: Maximum Reluctance Power ($E_f = 0$)
Reluctance power equation (3-phase):

$$P_{rel} = 3 \times \frac{V_t^2}{2} \left(\frac{X_d - X_q}{X_d X_q}\right) \sin 2\delta$$

Maximum reluctance power occurs at $2\delta = 90^\circ \implies \delta = 45^\circ$:

$$P_{rel, max} = \frac{3 \times (230.94)^2}{2} \left(\frac{1.2 - 0.8}{1.2 \times 0.8}\right) \times 1$$

$$P_{rel, max} = \frac{3 \times 53,333.28}{2} \left(\frac{0.4}{0.96}\right) = 80,000 \times 0.41667 = 33,333.3 \text{ W} = 33.33 \text{ kW}$$

---

## Problem 4: Single-Phase Induction Motor Equivalent Circuit Analysis
**Question**: A 230 V, 50 Hz, 4-pole single-phase induction motor has the following parameters:
$R_1 = 2.5 \ \Omega, X_1 = 3.0 \ \Omega, R_2' = 3.5 \ \Omega, X_2' = 3.0 \ \Omega, X_m = 60 \ \Omega$. Core and mechanical losses are negligible.
For a slip $s = 0.05$, calculate:
1. Input current $I_1$ and power factor.
2. Developed electromagnetic torque $T_e$.

### Solution:

#### Step 1: Forward & Backward Rotor Impedance Branches
Forward branch ($s = 0.05$):

$$\frac{R_2'}{2s} = \frac{3.5}{2 \times 0.05} = 35.0 \ \Omega, \quad \frac{X_2'}{2} = 1.5 \ \Omega, \quad \frac{X_m}{2} = 30.0 \ \Omega$$

$$\vec{Z}_f = j 30 \parallel (35 + j 1.5) = \frac{j 30 \times (35 + j 1.5)}{35 + j 31.5} = \frac{-45 + j 1050}{35 + j 31.5}$$

$$|35 + j 31.5| = \sqrt{35^2 + 31.5^2} = 47.09 \ \Omega \quad \angle 41.98^\circ$$

$$\vec{Z}_f = \frac{1050.96 \angle 92.45^\circ}{47.09 \angle 41.98^\circ} = 22.32 \angle 50.47^\circ = 14.21 + j 17.21 \ \Omega$$

Backward branch ($2 - s = 1.95$):

$$\frac{R_2'}{2(2-s)} = \frac{3.5}{2 \times 1.95} = 0.897 \ \Omega, \quad \frac{X_2'}{2} = 1.5 \ \Omega, \quad \frac{X_m}{2} = 30.0 \ \Omega$$

Since $\frac{X_m}{2} \gg |0.897 + j 1.5|$:

$$\vec{Z}_b \approx 0.897 + j 1.5 \ \Omega$$

#### Step 2: Total Input Impedance
$$\vec{Z}_{input} = (R_1 + R_f + R_b) + j(X_1 + X_f + X_b)$$

$$\vec{Z}_{input} = (2.5 + 14.21 + 0.897) + j(3.0 + 17.21 + 1.5) = 17.607 + j 21.71 \ \Omega$$

$$|\vec{Z}_{input}| = \sqrt{17.607^2 + 21.71^2} = \sqrt{310.0 + 471.3} = 27.95 \ \Omega$$

$$\phi_1 = \tan^{-1}\left(\frac{21.71}{17.607}\right) = 50.95^\circ \text{ lagging}$$

#### Step 3: Input Current and Power Factor
$$I_1 = \frac{V_1}{|\vec{Z}_{input}|} = \frac{230}{27.95} = 8.23 \text{ A}$$

$$\text{Power Factor} = \cos(50.95^\circ) = 0.630 \text{ lagging}$$

#### Step 4: Developed Electromagnetic Torque ($T_e$)
Synchronous speed:
$$N_s = \frac{120 \times 50}{4} = 1500 \text{ RPM} \implies \omega_s = \frac{2\pi \times 1500}{60} = 157.08 \text{ rad/sec}$$

$$T_e = \frac{I_1^2}{\omega_s} (R_f - R_b) = \frac{(8.23)^2}{157.08} (14.21 - 0.897) = \frac{67.73}{157.08} \times 13.313 = 5.74 \text{ N}\cdot\text{m}$$
