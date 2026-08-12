# EE2031: Power System Generation and Transmission
## Pedagogical & Mastery Guide for Instructors

---

## Executive Course Architecture

EE2031 (Power System Generation and Transmission) is a core 3-credit course designed for 2nd-year B.Tech Electrical Engineering students. It builds upon prerequisite concepts from Basic Electrical Circuits (EE1011) and Network Theory (EE1031), serving as a prerequisite for Power System Analysis (EE2071) and Power System Protection & Control (EE3021).

---

# Section 1: 30-Lecture Detailed Pedagogical Plan

The course is structured across 30 one-hour lecture sessions organized into 5 core modules:

```
+-----------------------------------------------------------------------------------+
| EE2031 LECTURE PLAN BREAKDOWN (30 SESSIONS)                                       |
+-----------------------------------------------------------------------------------+
| Module 1: Power Generation Economics & Economic Load Dispatch  (Lectures  1 -  5) |
| Module 2: Transmission Line Parameters (R, L, C Derivations)   (Lectures  6 - 12) |
| Module 3: Line Performance, ABCD Models, Corona & Waves        (Lectures 13 - 20) |
| Module 4: Mechanical Design of Overhead Lines & Insulators     (Lectures 21 - 25) |
| Module 5: Underground Cable Engineering & Stress Grading       (Lectures 26 - 30) |
+-----------------------------------------------------------------------------------+
```

---

### Module 1: Power Generation Economics & Economic Load Dispatch (Lectures 1 – 5)

#### Lecture 1: Load Curve Metrics & Demand Analysis
- **Topic**: Load curves, maximum demand, connected load, demand factor, load factor.
- **Learning Objectives**: Define and calculate load factor, demand factor, and system average demand from raw consumer load profiles.
- **Board Plan**: Sketch 24-hour chronological load curve; write definitions of $DF$, $LF$, $P_{\text{avg}}$. Show step-by-step conversion of load curve to histogram.
- **Key Equations**:
  $$LF = \frac{P_{\text{avg}}}{P_{\max}}, \quad DF = \frac{P_{\max}}{\text{Connected Load}}$$
- **Pedagogical Strategy**: Interactive case study analyzing typical municipal peak load demand (morning peak vs. evening lighting peak).
- **In-Class Discussion Question**: Why is a higher load factor financially desirable for power generation companies?

#### Lecture 2: Load Duration Curves & Power Plant Classification
- **Topic**: Construction of Load Duration Curves (LDC); base load vs. peak load power plants.
- **Learning Objectives**: Convert chronological load curve into LDC; calculate total energy generated; classify thermal, nuclear, hydro, gas turbine plants.
- **Board Plan**: Draw chronological load curve alongside corresponding LDC. Highlight area under curve = energy generated ($E = \int P dt$).
- **Key Equations**:
  $$E_{\text{annual}} = \int_{0}^{8760} P(t) \, dt = P_{\text{avg}} \times 8760 \quad [\text{kWh}]$$
- **Pedagogical Strategy**: Graphical area integration demonstration. Show how capital cost vs. operational fuel cost dictates plant selection.
- **In-Class Discussion Question**: Can a nuclear power plant be operated as a peak load plant? What are the thermodynamic and economic constraints?

#### Lecture 3: Diversity Factor & Tariff Structures
- **Topic**: Diversity factor, capacity factor, reserve capacity, multi-rate utility tariffs.
- **Learning Objectives**: Compute system maximum demand using diversity factor; evaluate two-part and power factor tariffs.
- **Board Plan**: Define diversity factor ($DivF \ge 1.0$). Derive two-part tariff equation $C = A \cdot \text{kW} + B \cdot \text{kWh}$.
- **Key Equations**:
  $$DivF = \frac{\sum P_{\max, i}}{P_{\max, \text{system}}}, \quad CF = \frac{P_{\text{avg}}}{C_{\text{plant}}}, \quad \text{Reserve} = C_{\text{plant}} - P_{\max}$$
- **Pedagogical Strategy**: Numerical role-play where students calculate monthly electricity bills for an industrial plant under low vs. high power factor.
- **In-Class Discussion Question**: Why does a diversity factor greater than 1.0 reduce the cost of generated electricity?

#### Lecture 4: Economic Load Dispatch Without Losses (Equal Incremental Cost)
- **Topic**: Cost curve modeling ($C_i = a_i + b_i P_i + c_i P_i^2$), incremental fuel cost ($\lambda$), equal IFC criterion.
- **Learning Objectives**: Formulate the economic load dispatch optimization problem and solve for optimal generation allocation using Lagrange multipliers.
- **Board Plan**: Plot quadratic cost curves $C(P)$ and linear incremental cost curves $dC/dP$. Set up Lagrangian $\mathcal{L} = \sum C_i - \lambda(\sum P_i - P_D)$.
- **Key Equations**:
  $$\lambda = \frac{dC_1}{dP_1} = \frac{dC_2}{dP_2} = \dots = \frac{dC_N}{dP_N} = b_i + 2 c_i P_i$$
- **Pedagogical Strategy**: Step-by-step derivation on board. Show graphical intersection of linear IFC lines with total load demand constraint line.
- **In-Class Discussion Question**: If Generator 1 has a lower marginal cost than Generator 2 at zero load, will Generator 1 always carry more load?

#### Lecture 5: Generator Limits in ELD & Numerical Dispatch Workshop
- **Topic**: Enforcement of upper and lower generator limits ($P_{i,\min} \le P_i \le P_{i,\max}$) in economic dispatch.
- **Learning Objectives**: Apply iterative active-set logic to re-dispatch generation when units violate output capacity boundaries.
- **Board Plan**: Flowchart of ELD solution algorithm with limit checking. Solve a 3-generator dispatch numerical on board.
- **Key Equations**:
  $$\text{If } P_{Gi} > P_{Gi,\max} \implies P_{Gi} = P_{Gi,\max}; \text{ reallocate remaining load } (P_D - P_{Gi,\max}) \text{ to remaining units.}$$
- **Pedagogical Strategy**: Whiteboard problem-solving workshop with student participation.
- **In-Class Discussion Question**: What happens to the system incremental cost $\lambda$ when one generator hits its upper generation limit?

---

### Module 2: Transmission Line Parameters (Lectures 6 – 12)

#### Lecture 6: Transmission Line Resistance & Skin/Proximity Effects
- **Topic**: DC resistance, temperature dependence, skin effect physics, proximity effect.
- **Learning Objectives**: Derive AC resistance from skin depth formula; calculate temperature-corrected resistance for ACSR conductors.
- **Board Plan**: Draw conductor cross-section showing non-uniform current density due to internal magnetic flux linkages. Write skin depth formula $\delta = \sqrt{2 / (\omega \mu \sigma)}$.
- **Key Equations**:
  $$R_{ac} \approx (1.02 \text{ to } 1.08) R_{dc}, \quad R_{T2} = R_{T1} \left( \frac{T_2 + T_0}{T_1 + T_0} \right)$$
- **Pedagogical Strategy**: Physical intuition: Explain why high-frequency AC current travels on the "skin" of the conductor like water through a pipe with a clogged core.
- **In-Class Discussion Question**: Why are transmission conductors stranded and hollow/steel-cored (ACSR) rather than solid copper?

#### Lecture 7: Inductance Derivation: Internal & External Flux Linkages
- **Topic**: Magnetic field intensity $H_x$, flux density $B_x$, internal and external flux linkages of solid cylindrical conductor.
- **Learning Objectives**: Derive internal inductance $L_{\text{int}} = \mu_0 / (8\pi) = 0.5 \times 10^{-7} \text{ H/m}$ from first principles.
- **Board Plan**: Draw cross-section of radius $r$; derive enclosed current $I_x = I (x^2/r^2)$, $H_x = Ix/(2\pi r^2)$, $d\lambda = (x/r)^2 B_x dx$. Integrate from $0$ to $r$.
- **Key Equations**:
  $$L_{\text{int}} = \frac{\mu_0}{8\pi} = \frac{1}{2} \times 10^{-7} \ \text{H/m}, \quad \lambda_{\text{ext}} = \frac{\mu_0 I}{2\pi} \ln\left(\frac{D_2}{D_1}\right)$$
- **Pedagogical Strategy**: Rigorous mathematical proof on board. Emphasize why internal flux linkage is constant regardless of conductor radius.
- **In-Class Discussion Question**: Why is internal inductance independent of the physical radius $r$ of the conductor?

#### Lecture 8: Inductance of Single-Phase 2-Wire Line & Self GMR
- **Topic**: Total loop inductance of 2-wire line; concept of Self GMR ($r' = 0.7788 r$).
- **Learning Objectives**: Combine internal and external flux linkages; define fictive radius $r'$ that eliminates internal flux term.
- **Board Plan**: Combine $\lambda_{\text{int}}$ and $\lambda_{\text{ext}}$; express $\frac{1}{4} + \ln(D/r) = \ln(D / r')$. Define $r' = r e^{-1/4} = 0.7788 r$.
- **Key Equations**:
  $$L_{\text{loop}} = 4 \times 10^{-7} \ln\left(\frac{D}{r'}\right) \quad [\text{H/m}]$$
- **Pedagogical Strategy**: Step-by-step logarithmic manipulation demonstration.
- **In-Class Discussion Question**: What physical radius would a hollow thin tube need to have the same inductance as a solid wire of radius $r$?

#### Lecture 9: Inductance of 3-Phase Symmetrical & Transposed Unsymmetrical Lines
- **Topic**: 3-phase symmetrical line inductance; unsymmetrical spacing voltage imbalance; transposition cycle.
- **Learning Objectives**: Derive 3-phase inductance per phase; calculate Geometric Mean Distance (GMD) and Geometric Mean Radius (GMR).
- **Board Plan**: Draw equilateral vs. flat horizontal conductor arrangements. Draw 3-stage transposition tower cycle diagram. Derive $L = 2 \times 10^{-7} \ln(\text{GMD}/\text{GMR})$.
- **Key Equations**:
  $$\text{GMD} = \sqrt[3]{D_{ab} D_{bc} D_{ca}}, \quad L = 2 \times 10^{-7} \ln\left(\frac{\text{GMD}}{r'}\right) \quad [\text{H/m/phase}]$$
- **Pedagogical Strategy**: Visual representation of transposition towers. Show mathematically how transposition cancels mutual inductive coupling between phase pairs.
- **In-Class Discussion Question**: If a 3-phase line with flat horizontal spacing is NOT transposed, what happens to the terminal phase voltages?

#### Lecture 10: Bundled Conductors & Double-Circuit Line Inductance
- **Topic**: Multi-conductor bundles (2, 3, 4 sub-conductors); double-circuit 3-phase line inductance.
- **Learning Objectives**: Calculate equivalent GMR ($D_s^{\text{bundle}}$) for bundled arrangements; compute GMD/GMR for double-circuit lines.
- **Board Plan**: Draw 2-pack, 3-pack, 4-pack bundles. Derive $D_s^{\text{bundle}} = \sqrt{r' \cdot d}$ for 2-bundle. Draw double circuit layout $A-B-C$ vs $C'-B'-A'$.
- **Key Equations**:
  $$D_s^{\text{2-bundle}} = \sqrt{r' \cdot d}, \quad D_s^{\text{4-bundle}} = \sqrt[4]{r' \cdot d \cdot d \cdot d \sqrt{2}}$$
- **Pedagogical Strategy**: Comparative table showing how bundling increases GMR, lowering $L$ and increasing $C$.
- **In-Class Discussion Question**: Why are sub-conductors in a bundle kept separated by mechanical spacers rather than allowed to touch?

#### Lecture 11: Capacitance of 1-Phase and 3-Phase Lines
- **Topic**: Electric field intensity $E = q / (2\pi \varepsilon_0 x)$; potential difference $V_{12}$; capacitance to neutral.
- **Learning Objectives**: Derive line-to-neutral capacitance for 1-phase 2-wire and 3-phase transposed lines; compute charging current.
- **Board Plan**: Integrate electric field $E$ between $r$ and $D$. Derive $C_{12} = \pi \varepsilon_0 / \ln(D/r)$, $C_n = 2\pi \varepsilon_0 / \ln(\text{GMD}/r)$.
- **Key Equations**:
  $$C_n = \frac{2\pi \varepsilon_0}{\ln(\text{GMD}/r)} \quad [\text{F/m/phase}], \quad I_c = \omega C_n V_{ph}$$
- **Pedagogical Strategy**: Contrast inductance (uses $r' = 0.7788 r$) with capacitance (uses physical radius $r$). Explain why internal charge does not exist in electrostatics.
- **In-Class Discussion Question**: Why do we use physical radius $r$ for capacitance calculations instead of self GMR $r'$?

#### Lecture 12: Earth Effect on Capacitance (Method of Images)
- **Topic**: Ground plane boundary condition ($V=0$); Method of Images for line charge above earth.
- **Learning Objectives**: Model ground plane using image charges; derive modified capacitance equation including conductor height $h$.
- **Board Plan**: Draw physical line conductor $+q$ at height $h$ and image conductor $-q$ at depth $-h$. Derive potential equation including image distance terms.
- **Key Equations**:
  $$C_n = \frac{2\pi \varepsilon_0}{\ln\left(\frac{D}{r}\right) - \ln\sqrt{1 + \left(\frac{D}{2h}\right)^2}}$$
- **Pedagogical Strategy**: Step-by-step electrostatic derivation. Highlight why ground proximity increases capacitance.
- **In-Class Discussion Question**: Does the presence of earth increase or decrease line capacitance to neutral? By what approximate percentage?

---

### Module 3: Performance of Lines, Corona & Waves (Lectures 13 – 20)

#### Lecture 13: Short Transmission Line Model & Voltage Regulation
- **Topic**: Short line model ($C=0$); phasor diagram for lagging, leading, and unity power factor loads; approximate voltage regulation formula.
- **Learning Objectives**: Construct phasor diagrams; derive voltage regulation $VR \approx I(R\cos\phi \pm X\sin\phi)/V_r$; determine zero regulation condition.
- **Board Plan**: Draw short line circuit; draw phasor diagram for lagging power factor. Derive projection equation for $V_s$.
- **Key Equations**:
  $$\mathbf{V}_s = \mathbf{V}_r + \mathbf{I}_r(R + jX), \quad VR \approx \frac{I_r(R\cos\phi_r + X\sin\phi_r)}{V_r} \times 100\%$$
- **Pedagogical Strategy**: Interactive geometry on board. Show that zero voltage regulation occurs only at leading power factor ($\tan\phi_r = -R/X$).
- **In-Class Discussion Question**: Under what power factor condition will the receiving-end voltage equal the sending-end voltage in a short line?

#### Lecture 14: Medium Line Models: Nominal-T and Nominal-$\pi$
- **Topic**: Lumped parameter models for medium lines ($80 - 250 \text{ km}$); Nominal-T and Nominal-$\pi$ networks; ABCD parameter derivation.
- **Learning Objectives**: Derive ABCD matrices for Nominal-T and Nominal-$\pi$ networks; verify reciprocity condition $AD - BC = 1$.
- **Board Plan**: Draw Nominal-T circuit (impedance split $Z/2$, admittance $Y$ at middle); derive KCL/KVL equations. Draw Nominal-$\pi$ circuit ($Z$ in series, $Y/2$ at ends).
- **Key Equations**:
  $$A_T = 1 + \frac{YZ}{2}, \quad B_T = Z\left(1 + \frac{YZ}{4}\right), \quad A_\pi = 1 + \frac{YZ}{2}, \quad B_\pi = Z$$
- **Pedagogical Strategy**: Comparative matrix presentation. Highlight why Nominal-T and Nominal-$\pi$ give slightly different results for the same line.
- **In-Class Discussion Question**: Which medium-line model (T or $\pi$) is easier to use when solving for sending-end quantities given receiving-end load?

#### Lecture 15: Long Line Model: Rigorous Differential Equation Solution
- **Topic**: Distributed parameter line model; second-order wave differential equations for $V(x)$ and $I(x)$; propagation constant $\gamma = \alpha + j\beta$.
- **Learning Objectives**: Derive exact hyperbolic expressions for long line ABCD parameters: $A = \cosh(\gamma l), B = Z_c \sinh(\gamma l)$.
- **Board Plan**: Set up differential element $dx$; write $dV/dx = z I$ and $dI/dx = y V$. Derive $d^2V/dx^2 = \gamma^2 V$. Solve using boundary conditions at $x=0$.
- **Key Equations**:
  $$\gamma = \sqrt{zy} = \alpha + j\beta, \quad Z_c = \sqrt{z/y}, \quad \mathbf{V}_s = \mathbf{V}_r \cosh(\gamma l) + \mathbf{I}_r Z_c \sinh(\gamma l)$$
- **Pedagogical Strategy**: Rigorous mathematical analysis. Show how hyperbolic series expansion collapses to Nominal-$\pi$ parameters for small $\gamma l$.
- **In-Class Discussion Question**: What is the physical meaning of the attenuation constant $\alpha$ and phase constant $\beta$?

#### Lecture 16: Surge Impedance Loading (SIL) & Ferranti Effect
- **Topic**: Surge Impedance Loading ($\text{SIL} = V^2 / Z_c$); Ferranti effect physics, mathematical derivation under no load.
- **Learning Objectives**: Explain physical mechanism of Ferranti effect; derive $V_r = V_s / \cos(\beta l)$ for lossless line; compute SIL rating.
- **Board Plan**: Draw voltage profile along un-loaded long line. Derive $V_r = V_s / A = V_s / (1 - \omega^2 l^2 LC / 2)$. Explain reactive power balance at SIL ($Q_C = Q_L$).
- **Key Equations**:
  $$\text{SIL} = \frac{V_{LL}^2}{Z_c}, \quad \Delta V = V_r - V_s \approx \frac{\omega^2 l^2 L C}{2} V_s$$
- **Pedagogical Strategy**: Physical demonstration: Show how charging current flowing through series inductance creates a voltage rise toward the open receiving end.
- **In-Class Discussion Question**: How do power utilities mitigate the Ferranti effect during light-load conditions at midnight?

#### Lecture 17: Generalized ABCD Parameters & Cascading
- **Topic**: Two-port network ABCD matrix representation; properties of reciprocity ($AD-BC=1$) and symmetry ($A=D$); cascading networks.
- **Learning Objectives**: Calculate composite ABCD parameters for cascaded lines, transformers, and series/shunt reactive compensation elements.
- **Board Plan**: Matrix multiplication layout for cascaded networks $[T_{\text{total}}] = [T_1] \cdot [T_2]$.
- **Key Equations**:
  $$\begin{bmatrix} A_T & B_T \\ C_T & D_T \end{bmatrix} = \begin{bmatrix} A_1 & B_1 \\ C_1 & D_1 \end{bmatrix} \begin{bmatrix} A_2 & B_2 \\ C_2 & D_2 \end{bmatrix}$$
- **Pedagogical Strategy**: Step-by-step matrix algebra workshop.
- **In-Class Discussion Question**: If a series capacitor $X_c$ is inserted at the midpoint of a line, how does it modify the overall $B$ parameter?

#### Lecture 18: Power Circle Diagrams & Real/Reactive Power Limits
- **Topic**: Complex power flow equations; receiving-end power circle diagram construction; maximum power transfer limit ($P_{r,\max}$).
- **Learning Objectives**: Derive receiving-end power circle equation; determine center $(x_0, y_0)$ and radius $R_c$; calculate theoretical stability limit.
- **Board Plan**: Plot $P_r$ vs. $Q_r$ on Cartesian axes. Draw circle center at $(x_0, y_0)$; derive radius $R_c = |V_s||V_r|/|B|$. Identify $P_{r,\max}$ at load angle $\delta = \beta$.
- **Key Equations**:
  $$P_r = \frac{|V_s||V_r|}{|B|} \cos(\beta - \delta) - \frac{|A||V_r|^2}{|B|} \cos(\beta - \alpha), \quad P_{r,\max} = \frac{|V_s||V_r|}{|B|} - \frac{|A||V_r|^2}{|B|} \cos(\beta - \alpha)$$
- **Pedagogical Strategy**: Graphical geometric derivation. Highlight how receiving-end reactive power injection (VAR compensation) expands active power capacity.
- **In-Class Discussion Question**: What limits real power transfer in a long line before reaching the theoretical $P_{r,\max}$ limit?

#### Lecture 19: Corona Effect: Ionization, Critical Voltages & Losses
- **Topic**: Physics of gaseous breakdown; Disruptive Critical Voltage ($V_d$); Visual Critical Voltage ($V_v$); Peek's power loss formula.
- **Learning Objectives**: Derive $V_d$ equation; compute air density factor $\delta$; calculate fair-weather corona loss; list methods to reduce corona.
- **Board Plan**: Sketch electric field gradient $E(x) = V / [x \ln(D/r)]$. Define air breakdown stress $g_0 = 21.2 \text{ kV(rms)/cm}$. Write Peek's formula.
- **Key Equations**:
  $$V_d = m_0 g_0 \delta r \ln\left(\frac{D}{r}\right), \quad P_c = \frac{242.2}{\delta} (f + 25) \sqrt{\frac{r}{D}} (V_{ph} - V_d)^2 \times 10^{-5} \quad [\text{kW/km/phase}]$$
- **Pedagogical Strategy**: Audio/visual description of audible hissing and ozone smell. Show why increasing conductor diameter reduces surface electric field.
- **In-Class Discussion Question**: Why is corona loss significantly worse during rain or fog compared to fair weather?

#### Lecture 20: Travelling Waves & Surge Phenomena
- **Topic**: Wave propagation on transmission lines; surge velocity $v = 1/\sqrt{LC}$; reflection ($K_r$) and refraction ($K_t$) coefficients at line discontinuities; Bewley lattice diagram.
- **Learning Objectives**: Derive $K_r$ and $K_t$ at line junctions, open circuits, and short circuits; construct Bewley lattice diagram for repeated reflections.
- **Board Plan**: Draw incident wave $v_i$ reaching boundary $Z_1 \to Z_2$. Write boundary equations $v_i + v_r = v_t$ and $i_i + i_r = i_t$. Solve for $K_r$ and $K_t$. Sketch Bewley lattice time-distance grid.
- **Key Equations**:
  $$v = \frac{1}{\sqrt{LC}} \approx 3 \times 10^8 \ \text{m/s}, \quad K_r = \frac{Z_2 - Z_1}{Z_2 + Z_1}, \quad K_t = \frac{2 Z_2}{Z_2 + Z_1} = 1 + K_r$$
- **Pedagogical Strategy**: Step-by-step lattice diagram plotting on board. Show why voltage doubles when a lightning surge hits an open-ended line or substation transformer.
- **In-Class Discussion Question**: What happens to a voltage surge when it reaches the transition point between an overhead line ($Z_1 = 400 \ \Omega$) and an underground cable ($Z_2 = 40 \ \Omega$)?

---

### Module 4: Mechanical Design of Overhead Lines (Lectures 21 – 25)

#### Lecture 21: Line Supports, Towers & Insulator Types
- **Topic**: Mechanical specifications of steel lattice towers; insulator types (Pin, Suspension, Strain, Shackle).
- **Learning Objectives**: Compare mechanical capabilities of pin vs. suspension insulators; select appropriate insulator types for straight runs vs. dead-ends.
- **Board Plan**: Draw lattice tower cross-arms showing ground clearance; sketch pin insulator cross-section vs. suspension disc string assembly.
- **Pedagogical Strategy**: Visual sample showcase (show actual glass/porcelain disc insulator hardware or photos).
- **In-Class Discussion Question**: Why are suspension insulators used exclusively for line voltages exceeding 33 kV?

#### Lecture 22: Insulator String Voltage Distribution & String Efficiency
- **Topic**: Capacitance model of suspension disc string; mutual capacitance $C$, shunt capacitance $C_s = k C$; derivation of disc voltages ($V_1, V_2, V_3$).
- **Learning Objectives**: Derive equations for non-uniform voltage distribution across disc string; compute string efficiency $\eta_{\text{string}}$.
- **Board Plan**: Draw 3-disc ladder circuit with shunt capacitances to ground. Apply KCL at metal fitting nodes 1 and 2. Derive $V_2 = V_1(1+k)$, $V_3 = V_1(1+3k+k^2)$.
- **Key Equations**:
  $$V_2 = V_1 (1 + k), \quad V_3 = V_1 (1 + 3k + k^2), \quad \eta_{\text{string}} = \frac{V_{\text{total}}}{n \cdot V_{\text{bottom}}} \times 100\%$$
- **Pedagogical Strategy**: Detailed node analysis on board. Emphasize why the disc nearest to the conductor experiences maximum dielectric stress.
- **In-Class Discussion Question**: If a string has 10 identical discs, will adding an 11th disc increase the overall line operating voltage capability proportionally? Why or why not?

#### Lecture 23: Methods of Equalizing Insulator String Voltage
- **Topic**: Techniques to improve string efficiency: cross-arm lengthening ($k \to 0$), capacitance grading, guard rings (static shields).
- **Learning Objectives**: Analyze guard ring operating principle; calculate required guard ring capacitances to achieve $100\%$ string efficiency.
- **Board Plan**: Draw string with guard ring showing capacitance $C_g$ from conductor to fitting nodes. Write nodal KCL showing $i_{\text{guard}} = i_{\text{shunt}}$.
- **Key Equations**:
  $$I_{C, n} = I_{C, n-1} \implies \text{equal disc currents when } C_{g, x} \cdot (V - V_x) = C_s \cdot V_x$$
- **Pedagogical Strategy**: Circuit equivalence derivation. Show how guard ring currents cancel shunt currents to ground.
- **In-Class Discussion Question**: Why is capacitance grading rarely used in commercial transmission strings compared to guard rings?

#### Lecture 24: Sag and Tension Analysis on Equal Level Supports
- **Topic**: Conductor sag geometry; parabolic approximation formula $S = w L^2 / (8 T)$; conductor length calculation; tension-temperature relations.
- **Learning Objectives**: Derive parabolic sag formula from moment balance; compute conductor sag and ground clearance under varying temperature conditions.
- **Board Plan**: Draw sagging conductor curve between supports at $(0,0)$ and $(L,0)$. Take moment about lowest point $O(0,0)$. Derive $T \cdot S = w (L/2) (L/4) \implies S = w L^2 / (8 T)$.
- **Key Equations**:
  $$S = \frac{w L^2}{8 T}, \quad L_c = L + \frac{8 S^2}{3 L}$$
- **Pedagogical Strategy**: Mechanical static equilibrium proof on board. Highlight trade-off between conductor tension $T$ and tower height (sag $S$).
- **In-Class Discussion Question**: What happens to conductor sag on a hot summer day when load current is maximum?

#### Lecture 25: Sag Calculation for Unequal Supports, Wind & Ice Loading
- **Topic**: Supports at different heights; lowest point location ($x_1, x_2$); combined vector loading from ice coat ($w_i$) and wind pressure ($w_w$).
- **Learning Objectives**: Calculate sag for hillside span towers; evaluate total effective vector weight $w_{\text{total}} = \sqrt{(w+w_i)^2 + w_w^2}$; compute vertical sag component.
- **Board Plan**: Draw unequal support profile with heights $h_1, h_2$. Derive $x_1 = L/2 - Th/(wL)$. Draw force vector triangle $(w+w_i, w_w, w_{\text{total}})$.
- **Key Equations**:
  $$x_1 = \frac{L}{2} - \frac{T h}{w L}, \quad x_2 = \frac{L}{2} + \frac{T h}{w L}, \quad w_{\text{total}} = \sqrt{(w + w_i)^2 + w_w^2}, \quad S_{\text{vertical}} = S_{\text{slant}} \left(\frac{w+w_i}{w_{\text{total}}}\right)$$
- **Pedagogical Strategy**: Vector diagram analysis on board. Show numerical example of high-wind ice storm load calculation.
- **In-Class Discussion Question**: Why is vertical sag smaller than slant sag under high cross-wind conditions?

---

### Module 5: Underground Cable Engineering & Stress Grading (Lectures 26 – 30)

#### Lecture 26: Cable Construction & Insulation Resistance
- **Topic**: Structural layers of underground cables (Core, Insulation, Lead Sheath, Bedding, Armor, Serving); insulation resistance derivation ($R_{\text{ins}}$).
- **Learning Objectives**: Identify function of each structural layer; derive radial insulation resistance formula $R_{\text{ins}} = \frac{\rho}{2\pi l} \ln(R/r)$.
- **Board Plan**: Draw concentric circular cross-section of single-core cable. Integrate elemental radial resistance $dR = \rho dx / (2\pi x l)$ from $r$ to $R$.
- **Key Equations**:
  $$R_{\text{ins}} = \frac{\rho}{2\pi l} \ln\left(\frac{R}{r}\right) \quad [\Omega]$$
- **Pedagogical Strategy**: Contrast cable insulation resistance ($R_{\text{ins}} \propto 1/l$) with conductor resistance ($R_{\text{cond}} \propto l$).
- **In-Class Discussion Question**: If cable length is doubled, what happens to its total insulation resistance?

#### Lecture 27: Electrostatic Stress Distribution & Optimal Dimensions
- **Topic**: Electric field gradient profile $g(x) = V / [x \ln(R/r)]$; maximum stress $g_{\max}$ at conductor surface; minimum stress $g_{\min}$ at sheath; optimal ratio $R/r = e$.
- **Learning Objectives**: Derive electric stress distribution equation; prove condition for minimum $g_{\max}$ ($R/r = e \approx 2.718$); compute optimal conductor radius.
- **Board Plan**: Plot $g(x)$ vs. $x$ from $r$ to $R$. Differentiate $g_{\max}$ with respect to $r$; set $dg_{\max}/dr = 0$ to obtain $\ln(R/r) = 1$.
- **Key Equations**:
  $$g(x) = \frac{V}{x \ln(R/r)}, \quad g_{\max} = \frac{V}{r \ln(R/r)}, \quad R/r = e \implies g_{\max, \text{opt}} = \frac{V}{r}$$
- **Pedagogical Strategy**: Calculus optimization proof on board. Discuss practical engineering implications of conductor sizing for high-voltage cables.
- **In-Class Discussion Question**: What happens if the conductor radius $r$ is made extremely small (like a needle) inside a cable sheath of fixed radius $R$?

#### Lecture 28: Dielectric Grading: Capacitance & Inter-sheath Methods
- **Topic**: Methods of gradient levelling; Capacitance grading (concentric dielectric layers $\varepsilon_1 > \varepsilon_2 > \varepsilon_3$); Inter-sheath grading using intermediate metal screens.
- **Learning Objectives**: Derive capacitance grading condition $\varepsilon_1 r = \varepsilon_2 r_1 = \varepsilon_3 r_2$; calculate inter-sheath potentials.
- **Board Plan**: Draw multi-layer cable cross-section. Plot saw-tooth electric stress distribution profile across graded layers. Write equal stress boundary conditions.
- **Key Equations**:
  $$\text{Capacitance Grading: } \varepsilon_1 r = \varepsilon_2 r_1 = \varepsilon_3 r_2 = \dots = \text{Constant}$$
- **Pedagogical Strategy**: Graphical stress levelling comparison (single un-graded layer vs. 3-layer graded dielectric).
- **In-Class Discussion Question**: What is the practical limitation of capacitance grading regarding thermal expansion and material availability?

#### Lecture 29: Capacitance & Charging Current of 3-Core Cables
- **Topic**: Electrostatic model of 3-core belted cables; core-to-core capacitance ($C_c$) and core-to-sheath capacitance ($C_s$); equivalent star capacitance $C_{eq} = C_s + 3C_c$.
- **Learning Objectives**: Derive delta-to-star transformation for 3-core cable capacitance; compute charging current per phase.
- **Board Plan**: Draw 3-core cross-section with capacitance mesh ($C_s$ to ground, $C_c$ between cores). Convert delta mesh of $C_c$ into star equivalent $3 C_c$.
- **Key Equations**:
  $$C_{eq} = C_s + 3 C_c, \quad I_c = \omega C_{eq} V_{ph} = 2\pi f (C_s + 3 C_c) \frac{V_{LL}}{\sqrt{3}}$$
- **Pedagogical Strategy**: Network transformation demonstration on board. Show why charging current in cables is $10-20$ times higher than overhead lines of equal length.
- **In-Class Discussion Question**: Why does an underground AC cable have a strict critical length limit beyond which it cannot carry any active real power?

#### Lecture 30: Cable Capacitance Testing & Thermal Rating Workshop
- **Topic**: Experimental methods to measure $C_s$ and $C_c$ (Test 1: cores bunched to sheath; Test 2: 2 cores to sheath); cable thermal rating fundamentals; course review.
- **Learning Objectives**: Calculate $C_s$ and $C_c$ from test measurements; summarize key concepts across generation, transmission line modeling, mechanical design, and cable engineering.
- **Board Plan**: Circuit schematics for Capacitance Measurement Test 1 ($C_{M1} = 3 C_s$) and Test 2 ($C_{M2} = C_s + 2 C_c$). Solve sample laboratory data problem.
- **Key Equations**:
  $$C_s = \frac{C_{M1}}{3}, \quad C_c = \frac{C_{M2} - C_s}{2}$$
- **Pedagogical Strategy**: Comprehensive course summary map connecting Generation Economics $\to$ Line Parameter Calculations $\to$ Long-Line Performance $\to$ Mechanical Clearances $\to$ Cable Terminations.
- **In-Class Discussion Question**: How do subterranean soil thermal resistivity and depth of burial affect the continuous current rating (ampacity) of an underground cable?

---

# Section 2: Comprehensive Textbook Synthesis & Comparative Mapping

| Course Topic | A. Chakrabarti et al. | C.L. Wadhwa | Kothari & Nagrath | Hadi Saadat | Stevenson & Grainger |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Generation Economics & Tariffs** | Ch. 1 & 2 | Ch. 1 | Ch. 1 | Ch. 1 | Ch. 1 |
| **Economic Load Dispatch** | Ch. 3 | Ch. 14 | Ch. 7 | Ch. 7 | Ch. 13 |
| **Line Resistance & Inductance** | Ch. 5 | Ch. 2 | Ch. 2 | Ch. 2 | Ch. 2 |
| **Line Capacitance & Earth Effect**| Ch. 6 | Ch. 2 | Ch. 2 | Ch. 2 | Ch. 3 |
| **Short & Medium Line Models** | Ch. 7 | Ch. 3 | Ch. 3 | Ch. 4 | Ch. 4 |
| **Long Line Model & Hyperbolics** | Ch. 7 | Ch. 3 | Ch. 3 | Ch. 4 | Ch. 5 |
| **Power Circle Diagrams & Limits**| Ch. 8 | Ch. 4 | Ch. 3 | Ch. 4 | Ch. 5 |
| **Corona Phenomenon & Loss** | Ch. 9 | Ch. 5 | Ch. 2 | Ch. 2 | Ch. 3 |
| **Travelling Waves & Transients** | Ch. 12 | Ch. 8 | Ch. 11 | N/A | Ch. 11 |
| **Insulators & String Efficiency** | Ch. 10 | Ch. 6 | Ch. 4 | N/A | N/A |
| **Sag & Tension Analysis** | Ch. 11 | Ch. 7 | Ch. 4 | N/A | N/A |
| **Underground Cables & Grading** | Ch. 13 | Ch. 9 | Ch. 5 | N/A | N/A |

### Pedagogical Synthesis & Reading Recommendations:
1. **First-Principles Mathematical Derivations**: Recommend **A. Chakrabarti et al.** for detailed step-by-step proofs of line inductance, insulator string efficiency, sag catenary geometry, and cable electrostatic stress.
2. **Concise Engineering Concepts & Numerical Drills**: Recommend **C.L. Wadhwa** for clear conceptual summaries, simplified formulas, and extensive numerical practice problems tailored for competitive examinations (GATE/ESE).
3. **Modern Computer-Oriented Power Analysis**: Recommend **Hadi Saadat** and **Stevenson & Grainger** for matrix formulations of ABCD parameters, long-line hyperbolic solutions, and MATLAB integration.

---

# Section 3: Deep-Dive Misconception Diagnosis & Pedagogical Remediation

---

### Misconception 1: "Self GMR ($r' = 0.7788 r$) is used for both Inductance and Capacitance calculations."

#### False Mental Model:
Students assume $r'$ accounts for conductor dimensions universally across all transmission line parameter calculations.

#### Diagnostic Question:
*"A single-phase transmission line consists of solid cylindrical conductors of radius $r = 1 \text{ cm}$. When calculating the capacitance to neutral $C_n$, should you use $r = 1 \text{ cm}$ or $r' = 0.7788 \text{ cm}$ in the denominator $\ln(D/\text{radius})$?"*

#### Student Error:
Over 60% of students select $r' = 0.7788 \text{ cm}$ because they confuse inductive self-GMR with capacitive radius.

#### Corrective Pedagogical Remediation:
- **Physical Counter-Example**: Inductance arises from magnetic flux linkages. Because current flows through the interior of a solid conductor, magnetic flux exists **inside** the conductor ($L_{\text{int}} = \mu_0 / 8\pi$). The factor $r' = r e^{-1/4} = 0.7788 r$ is a mathematical construct that replaces a solid conductor with an equivalent fictitious hollow thin cylinder containing zero internal flux.
- **Electrostatic Reality**: Electrostatic charges reside **exclusively on the outer surface** of a metallic conductor in static equilibrium. The internal electric field is strictly zero ($E_{\text{int}} = 0$). Thus, there is no "internal capacitance".
- **Mathematical Rule**:
  $$\text{Inductance: } L = 2 \times 10^{-7} \ln\left(\frac{\text{GMD}}{r'}\right) \quad \left(r' = 0.7788 r\right)$$
  $$\text{Capacitance: } C = \frac{2\pi \varepsilon_0}{\ln\left(\frac{\text{GMD}}{r}\right)} \quad \left(\text{Physical radius } r\right)$$

---

### Misconception 2: "The Ferranti Effect occurs because power is being reflected back from an overloaded line."

#### False Mental Model:
Students believe $V_r > V_s$ under light loads is caused by heavy power reflection or improper impedance matching.

#### Diagnostic Question:
*"Does the Ferranti effect occur when a transmission line is heavily loaded, moderately loaded, or completely un-loaded/lightly loaded? What is the physical direction of the charging current?"*

#### Student Error:
Students incorrectly claim Ferranti effect occurs under high power transfer due to "current accumulation".

#### Corrective Pedagogical Remediation:
- **Physical Explanation**: Under no-load conditions ($I_r = 0$), a long transmission line acts as a distributed high-voltage capacitor connected across the supply.
- **Phasor Derivation**: The line charging current $I_c$ leads the receiving-end voltage $V_r$ by approximately $90^\circ$. As this leading current flows through the series inductive reactance $X_L$ of the line, it creates a voltage drop $\mathbf{I}_c (j X_L) = j I_c \angle 90^\circ \times X_L \angle 90^\circ = - I_c X_L$ which is in **phase opposition** to $V_s$.
- **Equation**:
  $$\mathbf{V}_s = \mathbf{V}_r + \mathbf{I}_c (j X_L) = V_r - I_c X_L \implies V_r = V_s + I_c X_L > V_s$$
- **Visual Aid**: Draw phasor diagram showing $\mathbf{V}_r$ as reference on horizontal axis, $\mathbf{I}_c$ pointing straight up ($+j$), and $j \mathbf{I}_c X_L$ pointing to the left (negative real axis), forcing $V_s$ to be shorter than $V_r$.

---

### Misconception 3: "Characteristic Impedance ($Z_c$) and Line Series Impedance ($Z$) are the same thing."

#### False Mental Model:
Students conflate the total series impedance of the line $Z = R + j\omega L$ ($\Omega$) with the characteristic impedance $Z_c = \sqrt{z/y}$ ($\Omega$).

#### Diagnostic Question:
*"If a 200 km line has a total series reactance of $X_L = 80 \ \Omega$ and total shunt susceptance of $B = 10^{-3} \text{ S}$, is its surge impedance equal to $80 \ \Omega$ or $\sqrt{80 / 10^{-3}} = 282.8 \ \Omega$?"*

#### Corrective Pedagogical Remediation:
- **Clarification Matrix**:

| Feature | Series Impedance ($Z$) | Characteristic Impedance ($Z_c$) |
| :--- | :--- | :--- |
| **Formula** | $Z = R + j\omega L \ \ [\Omega]$ | $Z_c = \sqrt{\frac{r + j\omega l}{g + j\omega c}} \approx \sqrt{\frac{L}{C}} \ \ [\Omega]$ |
| **Length Scaling** | Scales directly with line length $l$ ($Z \propto l$). | **Independent** of line length $l$ ($Z_c$ is constant). |
| **Physical Meaning** | Total series opposition to AC current. | Ratio of voltage to current for a travelling wave. |

---

### Misconception 4: "Adding more disc units to an insulator string always increases its total voltage rating proportionally."

#### False Mental Model:
Students assume an $n$-disc string can withstand $n$ times the voltage rating of a single disc.

#### Diagnostic Question:
*"If one insulator disc is rated for $11 \text{ kV}$ breakdown, will a string of 10 identical discs withstand $110 \text{ kV}$ without flashover?"*

#### Student Error:
Students answer "Yes, $10 \times 11 \text{ kV} = 110 \text{ kV}$".

#### Corrective Pedagogical Remediation:
- **Physical Reality**: Shunt capacitance between metal pin fittings and the grounded steel tower diverts current to ground at every node.
- **Non-Uniform Voltage Profile**: Disc currents decrease progressively from bottom to top ($I_3 > I_2 > I_1$). The bottom disc nearest to the conductor carries the maximum voltage $V_n \gg V_{\text{avg}}$.
- **Flashover Mechanism**: The bottom disc reaches its breakdown rating ($11 \text{ kV}$) long before the average voltage across the string reaches $11 \text{ kV}$. Once the bottom disc flashes over, full voltage cascades across remaining units.
- **Quantitative Proof**: For a 3-disc string with $k=0.1$, string efficiency is only $86\%$. For a 10-disc string without guard rings, string efficiency drops below $50\%$.

---

### Misconception 5: "Underground cables have lower capacitance than overhead lines because of thick insulation."

#### False Mental Model:
Students assume thick rubber/paper insulation reduces capacitance compared to air gap.

#### Diagnostic Question:
*"Why is the charging current of an underground cable 10 to 20 times larger than that of an overhead line operating at the same voltage?"*

#### Corrective Pedagogical Remediation:
- **Physics of Capacitance**: $C = \frac{2\pi \varepsilon_0 \varepsilon_r}{\ln(R/r)}$.
- **Two Compounding Factors in Cables**:
  1. **Dielectric Permittivity**: Paper/XLPE insulation has relative permittivity $\varepsilon_r \approx 3.5 - 5.0$, compared to air ($\varepsilon_r = 1.0$).
  2. **Inter-Conductor Geometry**: Distance between conductor and metallic sheath in a cable is a few millimeters ($R/r \approx 2 - 3$), whereas spacing in overhead lines is several meters ($D/r \approx 200 - 400$).
- **Conclusion**: Small radial thickness and high relative permittivity combine to make cable capacitance **10 to 20 times higher** than overhead lines, resulting in massive reactive charging currents.

---

### Misconception 6: "Corona Power Loss occurs constantly regardless of line operating voltage."

#### False Mental Model:
Students believe corona loss is a continuous linear loss present at all operating voltages.

#### Diagnostic Question:
*"A 33 kV transmission line operates in fair weather. Will it experience significant corona power loss?"*

#### Corrective Pedagogical Remediation:
- **Threshold Nonlinearity**: Corona ionization cannot initiate until the surface electric field stress exceeds the dielectric breakdown strength of surrounding air ($g_0 = 21.2 \text{ kV(rms)/cm}$).
- **Disruptive Voltage Gate**: Corona power loss equation contains a threshold term $(V_{ph} - V_d)^2$:
  $$P_c \propto (V_{ph} - V_d)^2 \quad \text{for } V_{ph} > V_d; \quad P_c = 0 \quad \text{for } V_{ph} \le V_d$$
- **Engineering Reality**: Overhead lines below $110 \text{ kV}$ are designed such that operating phase voltage $V_{ph}$ is well below disruptive critical voltage $V_d$, rendering fair-weather corona loss completely negligible ($P_c \approx 0$).

---

# Section 4: Exhaustive Question Bank & Complete Marking Solutions

---

## Category A: Short Answer / Conceptual Questions (2 Marks Each)

#### Q1. Define Load Factor and state its economic significance in power plants.
**Solution**:
- **Definition** (1 Mark): Load Factor ($LF$) is the ratio of average load to maximum demand over a specified time period:
  $$LF = \frac{\text{Average Load}}{\text{Maximum Demand}} = \frac{\text{Energy generated in period } T}{P_{\max} \times T}$$
- **Economic Significance** (1 Mark): A high load factor implies higher average energy production for the same peak plant capacity. It minimizes the fixed capacity cost per unit (kWh) of electricity generated, maximizing utility profitability.

#### Q2. Why is the Diversity Factor of a power system always greater than or equal to 1.0?
**Solution**:
- **Explanation** (1 Mark): Individual consumer peak demands occur at different times of the day (non-coincident peaks).
- **Mathematical Proof** (1 Mark): Since $\sum P_{\max, i} \ge P_{\max, \text{system}}$, the ratio:
  $$\text{Diversity Factor} = \frac{\sum_{i=1}^{m} P_{\max, i}}{P_{\max, \text{system}}} \ge 1.0$$
  A higher diversity factor reduces overall system maximum demand, lowering required plant reserve capacity.

#### Q3. Explain why the self GMR of a conductor ($r' = 0.7788 r$) is used in calculating line inductance but NOT capacitance.
**Solution**:
- **Inductance Reason** (1 Mark): Current flows through the volume of a conductor, producing internal magnetic flux linkages ($\lambda_{\text{int}} = \mu_0 I / 8\pi$). $r' = 0.7788 r$ replaces internal flux linkage mathematically.
- **Capacitance Reason** (1 Mark): Electrostatic charge resides entirely on the outer conductor surface ($E_{\text{int}} = 0$). There are no internal electric flux linkages; hence physical radius $r$ is used.

#### Q4. What is transposition of transmission line conductors, and why is it performed?
**Solution**:
- **Definition** (1 Mark): Transposition is the periodic rotation of conductor positions along the transmission line length so each phase occupies each physical tower position for one-third of the total distance.
- **Purpose** (1 Mark): It equalizes mutual inductances and capacitances across all three phases, preventing induced voltage imbalance at the receiving end.

#### Q5. State the condition under which voltage regulation of a short transmission line becomes zero.
**Solution**:
- **Formula** (1 Mark): Approximate voltage regulation $VR = \frac{I(R\cos\phi_r + X\sin\phi_r)}{V_r}$.
- **Condition** (1 Mark): For $VR = 0$, we require $R\cos\phi_r + X\sin\phi_r = 0 \implies \tan\phi_r = -R/X$. Zero voltage regulation occurs exclusively at a **leading power factor** ($\cos\phi_r$) where $\phi_r = \arctan(R/X)$ leading.

#### Q6. What is Surge Impedance Loading (SIL), and why is it an important operating metric?
**Solution**:
- **Definition** (1 Mark): SIL is the real power delivered by a transmission line terminated in its characteristic impedance ($Z_c = \sqrt{L/C}$):
  $$\text{SIL} = \frac{V_{LL}^2}{Z_c} \quad [\text{MW}]$$
- **Significance** (1 Mark): At SIL, reactive power generated by line capacitance equals reactive power absorbed by line inductance ($Q_C = Q_L$). The voltage profile along the line remains completely flat ($V_s = V_r$).

#### Q7. Define Disruptive Critical Voltage for corona effect.
**Solution**:
- **Definition** (1 Mark): The minimum phase-to-neutral voltage at which the electric field gradient at the conductor surface exceeds the breakdown strength of air ($g_0$), causing air ionization.
- **Formula** (1 Mark):
  $$V_d = m_0 g_0 \delta r \ln\left(\frac{D}{r}\right) \quad [\text{kV/phase}]$$

#### Q8. What happens to a travelling voltage wave when it reaches an open-ended transmission line?
**Solution**:
- **Reflection Coefficient** (1 Mark): For an open circuit ($Z_2 = \infty$), reflection coefficient $K_r = \frac{\infty - Z_1}{\infty + Z_1} = +1$.
- **Wave Behavior** (1 Mark): The reflected voltage wave equals the incident wave ($v_r = +v_i$). Total voltage at the open boundary **doubles** ($v_{\text{total}} = 2 v_i$), while line current drops to zero.

#### Q9. Why is string efficiency of a suspension insulator string always less than 100%?
**Solution**:
- **Reason** (1 Mark): Shunt capacitance exists between metal pin fittings of insulator discs and the grounded steel tower structure.
- **Effect** (1 Mark): Shunt currents leak to ground, causing disc currents to increase progressively from top to bottom. Non-uniform voltage distribution reduces string efficiency below $100\%$.

#### Q10. Why is the ratio $R/r = e \approx 2.718$ desirable in single-core underground cable design?
**Solution**:
- **Derivation Result** (1 Mark): Differentiating maximum electric stress $g_{\max} = \frac{V}{r \ln(R/r)}$ with respect to $r$ and setting to zero yields $\ln(R/r) = 1 \implies R/r = e$.
- **Significance** (1 Mark): This specific ratio minimizes peak dielectric stress $g_{\max}$ at the conductor surface for a given outer sheath radius $R$.

---

## Category B: Long Answer / Derivation Questions (10 Marks Each)

---

### Q11: Economic Load Dispatch Derivation
**(a) Derive the equal incremental fuel cost criterion for economic load dispatch of $N$ thermal generating units supplying total load demand $P_D$, neglecting transmission losses. [6 Marks]**
**(b) Explain how upper and lower generator operational limits ($P_{Gi,\min} \le P_{Gi} \le P_{Gi,\max}$) are enforced in the optimization algorithm. [4 Marks]**

#### Solution & Marking Scheme:

**(a) Derivation of Equal Incremental Cost Criterion [6 Marks]**
- **Objective Function & Constraint** (1 Mark):
  Minimize total fuel cost:
  $$C_T = \sum_{i=1}^{N} C_i(P_{Gi})$$
  Subject to power balance constraint:
  $$\phi(P_{G1}, P_{G2}, \dots, P_{GN}) = \sum_{i=1}^{N} P_{Gi} - P_D = 0$$

- **Lagrangian Function Setup** (2 Marks):
  $$\mathcal{L}(P_{G1}, P_{G2}, \dots, P_{GN}, \lambda) = \sum_{i=1}^{N} C_i(P_{Gi}) - \lambda \left( \sum_{i=1}^{N} P_{Gi} - P_D \right)$$

- **First-Order Optimality Conditions** (2 Marks):
  Taking partial derivatives with respect to each generation output $P_{Gi}$:
  $$\frac{\partial \mathcal{L}}{\partial P_{Gi}} = \frac{dC_i}{dP_{Gi}} - \lambda = 0 \implies \frac{dC_i}{dP_{Gi}} = \lambda \quad \forall i = 1, 2, \dots, N$$

- **Final Criterion Statement** (1 Mark):
  $$\frac{dC_1}{dP_{G1}} = \frac{dC_2}{dP_{G2}} = \dots = \frac{dC_N}{dP_{GN}} = \lambda \quad [\text{$/MWh}]$$
  All generators must operate at identical incremental fuel cost $\lambda$.

**(b) Generator Operational Limits Enforcement [4 Marks]**
- **Boundary Condition Logic** (2 Marks):
  If economic dispatch yields $P_{Gi} > P_{Gi,\max}$, unit $i$ cannot exceed its physical thermal limit. It is locked at $P_{Gi} = P_{Gi,\max}$.
  Similarly, if $P_{Gi} < P_{Gi,\min}$, unit $i$ is locked at $P_{Gi} = P_{Gi,\min}$.
- **Re-Dispatch Algorithm** (2 Marks):
  1. Fix violating units at their boundary values ($P_{Gi,\text{fixed}}$).
  2. Subtract fixed power from total demand: $P_{D, \text{new}} = P_D - \sum P_{Gi,\text{fixed}}$.
  3. Re-calculate equal incremental cost $\lambda_{\text{new}}$ for remaining unconstrained units using $P_{D, \text{new}}$.

---

### Q12: 3-Phase Transposed Inductance Derivation
**Derive from first principles the inductance per phase per meter of a 3-phase, transposed transmission line with unsymmetrical conductor spacing ($D_{ab}, D_{bc}, D_{ca}$) and conductor radius $r$. Define GMD and GMR clearly. [10 Marks]**

#### Solution & Marking Scheme:

- **Flux Linkage Equations** (3 Marks):
  For phase A in position 1 (spacing $D_{ab}$ to B, $D_{ca}$ to C):
  $$\lambda_{A1} = 2 \times 10^{-7} \left[ I_A \ln\left(\frac{1}{r'}\right) + I_B \ln\left(\frac{1}{D_{ab}}\right) + I_C \ln\left(\frac{1}{D_{ca}}\right) \right]$$
  For phase A in position 2 ($D_{bc}$ to B, $D_{ab}$ to C):
  $$\lambda_{A2} = 2 \times 10^{-7} \left[ I_A \ln\left(\frac{1}{r'}\right) + I_B \ln\left(\frac{1}{D_{bc}}\right) + I_C \ln\left(\frac{1}{D_{ab}}\right) \right]$$
  For phase A in position 3 ($D_{ca}$ to B, $D_{bc}$ to C):
  $$\lambda_{A3} = 2 \times 10^{-7} \left[ I_A \ln\left(\frac{1}{r'}\right) + I_B \ln\left(\frac{1}{D_{ca}}\right) + I_C \ln\left(\frac{1}{D_{bc}}\right) \right]$$

- **Average Flux Linkage over Transposition Cycle** (3 Marks):
  $$\lambda_{A, \text{avg}} = \frac{\lambda_{A1} + \lambda_{A2} + \lambda_{A3}}{3}$$
  $$\lambda_{A, \text{avg}} = 2 \times 10^{-7} \left[ I_A \ln\left(\frac{1}{r'}\right) + \frac{I_B}{3} \ln\left(\frac{1}{D_{ab} D_{bc} D_{ca}}\right) + \frac{I_C}{3} \ln\left(\frac{1}{D_{ab} D_{bc} D_{ca}}\right) \right]$$

- **Applying Balanced Currents ($I_B + I_C = -I_A$)** (2 Marks):
  $$\lambda_{A, \text{avg}} = 2 \times 10^{-7} \left[ I_A \ln\left(\frac{1}{r'}\right) + \frac{I_B + I_C}{3} \ln\left(\frac{1}{D_{ab} D_{bc} D_{ca}}\right) \right]$$
  $$\lambda_{A, \text{avg}} = 2 \times 10^{-7} \left[ I_A \ln\left(\frac{1}{r'}\right) - \frac{I_A}{3} \ln\left(\frac{1}{D_{ab} D_{bc} D_{ca}}\right) \right]$$
  $$\lambda_{A, \text{avg}} = 2 \times 10^{-7} I_A \left[ \ln\left(\frac{1}{r'}\right) + \ln\left((D_{ab} D_{bc} D_{ca})^{1/3}\right) \right] = 2 \times 10^{-7} I_A \ln\left( \frac{\sqrt[3]{D_{ab} D_{bc} D_{ca}}}{r'} \right)$$

- **Final Inductance Formula & Definitions** (2 Marks):
  $$L_A = \frac{\lambda_{A, \text{avg}}}{I_A} = 2 \times 10^{-7} \ln\left( \frac{\text{GMD}}{\text{GMR}} \right) \quad [\text{H/m/phase}]$$
  where:
  - $\text{GMD} = \sqrt[3]{D_{ab} D_{bc} D_{ca}}$ (Geometric Mean Distance)
  - $\text{GMR} = r' = 0.7788 r$ (Self Geometric Mean Radius)

---

### Q13: Long Transmission Line Differential Solution
**Derive the exact hyperbolic expression for the sending-end voltage $\mathbf{V}_s$ and sending-end current $\mathbf{I}_s$ of a long transmission line of length $l$ in terms of receiving-end quantities ($\mathbf{V}_r, \mathbf{I}_r$), characteristic impedance $Z_c$, and propagation constant $\gamma$. Show that $A = D = \cosh(\gamma l)$ and $B = Z_c \sinh(\gamma l)$. [10 Marks]**

#### Solution & Marking Scheme:

- **Differential Model Setup** (2 Marks):
  Consider elemental section $dx$ at distance $x$ from receiving end:
  $$\frac{dV(x)}{dx} = z I(x), \quad \frac{dI(x)}{dx} = y V(x)$$

- **Second-Order Differential Equation** (2 Marks):
  $$\frac{d^2V(x)}{dx^2} = z \frac{dI(x)}{dx} = z y V(x) \implies \frac{d^2V(x)}{dx^2} - \gamma^2 V(x) = 0$$
  where $\gamma = \sqrt{zy}$.

- **General Hyperbolic Solution** (2 Marks):
  $$V(x) = C_1 \cosh(\gamma x) + C_2 \sinh(\gamma x)$$
  $$I(x) = \frac{1}{z} \frac{dV(x)}{dx} = \frac{\gamma}{z} [C_1 \sinh(\gamma x) + C_2 \cosh(\gamma x)] = \frac{1}{Z_c} [C_1 \sinh(\gamma x) + C_2 \cosh(\gamma x)]$$
  where $Z_c = \sqrt{z/y}$.

- **Boundary Conditions at Receiving End ($x=0$)** (2 Marks):
  $$V(0) = \mathbf{V}_r \implies C_1 = \mathbf{V}_r$$
  $$I(0) = \mathbf{I}_r \implies \frac{C_2}{Z_c} = \mathbf{I}_r \implies C_2 = \mathbf{I}_r Z_c$$

- **Sending-End Equations ($x=l$) & Parameter Matrix** (2 Marks):
  $$\mathbf{V}_s = \mathbf{V}_r \cosh(\gamma l) + \mathbf{I}_r Z_c \sinh(\gamma l)$$
  $$\mathbf{I}_s = \mathbf{V}_r \frac{\sinh(\gamma l)}{Z_c} + \mathbf{I}_r \cosh(\gamma l)$$
  Thus:
  $$A = D = \cosh(\gamma l), \quad B = Z_c \sinh(\gamma l), \quad C = \frac{\sinh(\gamma l)}{Z_c}$$

---

### Q14: Insulator String Efficiency Derivation
**(a) Derive expressions for the voltage across each disc of a 3-disc suspension insulator string with mutual capacitance $C$ and shunt capacitance to tower $C_s = k C$. [6 Marks]**
**(b) Define string efficiency. Explain how a guard ring improves string efficiency. [4 Marks]**

#### Solution & Marking Scheme:

**(a) Voltage Distribution Derivation [6 Marks]**
- **Circuit Schematic & Nodal KCL Setup** (2 Marks):
  Let $V_1, V_2, V_3$ be voltages across top, middle, and bottom discs respectively.
  Node 1 fitting equation: $I_2 = I_1 + i_1 \implies V_2 \omega C = V_1 \omega C + V_1 \omega C_s$.
- **Solving for $V_2$** (2 Marks):
  $$V_2 = V_1 \left(1 + \frac{C_s}{C}\right) = V_1 (1 + k)$$
- **Node 2 fitting equation & Solving for $V_3$** (2 Marks):
  $$I_3 = I_2 + i_2 \implies V_3 \omega C = V_2 \omega C + (V_1 + V_2) \omega C_s$$
  $$V_3 = V_2 + k(V_1 + V_2) = V_1(1+k) + k V_1 (2+k) = V_1 (1 + 3k + k^2)$$

**(b) String Efficiency & Guard Ring [4 Marks]**
- **String Efficiency Definition** (2 Marks):
  $$\eta_{\text{string}} = \frac{V_{\text{total}}}{3 \cdot V_3} \times 100\% = \frac{V_1 + V_2 + V_3}{3 \cdot V_3} \times 100\%$$
- **Guard Ring Principle** (2 Marks):
  A guard ring is connected to the energized conductor. It introduces capacitance $C_g$ between conductor and metal fittings.
  Guard ring currents $i_g$ flow into fittings, balancing shunt currents $i_s$ to ground ($i_g = i_s$).
  This forces equal currents through all self-capacitances ($I_1 = I_2 = I_3$), achieving $100\%$ uniform voltage distribution ($V_1 = V_2 = V_3$).

---

## Category C: Complex Numerical Problems (10 Marks Each)

---

### Q15: Long Transmission Line Performance Numerical
A 3-phase, 50 Hz, 300 km transmission line has the following distributed parameters per phase per km:
$$r = 0.03 \ \Omega/\text{km}, \quad l = 1.0 \text{ mH/km}, \quad c = 0.01 \ \mu\text{F/km}, \quad g = 0$$
The line delivers $100 \text{ MW}$ at $220 \text{ kV}$ line-to-line, $0.85$ power factor lagging.
Calculate:
1. Propagation constant $\gamma$ and characteristic impedance $Z_c$. [3 Marks]
2. Exact ABCD parameters using hyperbolic functions. [3 Marks]
3. Sending-end voltage $V_{s, LL}$ and sending-end current $I_s$. [4 Marks]

#### Solution & Marking Scheme:

**Step 1: Compute Per-Unit Parameters per km [3 Marks]**
$$\omega = 2 \pi \times 50 = 314.159 \text{ rad/s}$$
$$z = r + j\omega l = 0.03 + j (314.159 \times 1.0 \times 10^{-3}) = 0.03 + j 0.31416 \ \Omega/\text{km} = 0.31559 \angle 84.55^\circ \ \Omega/\text{km}$$
$$y = g + j\omega c = 0 + j (314.159 \times 0.01 \times 10^{-6}) = j 3.1416 \times 10^{-6} \text{ S/km} = 3.1416 \times 10^{-6} \angle 90^\circ \text{ S/km}$$

$$\gamma = \sqrt{zy} = \sqrt{(0.31559 \angle 84.55^\circ)(3.1416 \times 10^{-6} \angle 90^\circ)} = \sqrt{9.9146 \times 10^{-7} \angle 174.55^\circ}$$
$$\gamma = 9.9572 \times 10^{-4} \angle 87.275^\circ = (0.4735 \times 10^{-4} + j 9.9459 \times 10^{-4}) \text{ km}^{-1}$$

Total $\gamma l$ for $300 \text{ km}$:
$$\gamma l = 300 \times (0.4735 \times 10^{-4} + j 9.9459 \times 10^{-4}) = 0.014205 + j 0.29838 \text{ radians}$$
$$0.29838 \text{ rad} = 17.096^\circ$$

Characteristic Impedance $Z_c$:
$$Z_c = \sqrt{\frac{z}{y}} = \sqrt{\frac{0.31559 \angle 84.55^\circ}{3.1416 \times 10^{-6} \angle 90^\circ}} = \sqrt{100,455 \angle -5.45^\circ} = 316.945 \angle -2.725^\circ \ \Omega$$

**Step 2: Compute Hyperbolic ABCD Parameters [3 Marks]**
Using hyperbolic identity $\cosh(a + j b) = \cosh a \cos b + j \sinh a \sin b$:
Since $a = 0.014205$: $\cosh(0.014205) \approx 1.00010$, $\sinh(0.014205) \approx 0.014205$.
Since $b = 17.096^\circ$: $\cos(17.096^\circ) = 0.95583$, $\sin(17.096^\circ) = 0.29391$.

$$A = D = \cosh(\gamma l) = (1.00010 \times 0.95583) + j (0.014205 \times 0.29391) = 0.95593 + j 0.004175 = 0.95594 \angle 0.25^\circ$$

$$\sinh(\gamma l) = \sinh a \cos b + j \cosh a \sin b = (0.014205 \times 0.95583) + j (1.00010 \times 0.29391) = 0.013578 + j 0.29394 = 0.29425 \angle 87.35^\circ$$

$$B = Z_c \sinh(\gamma l) = (316.945 \angle -2.725^\circ) \times (0.29425 \angle 87.35^\circ) = 93.26 \angle 84.625^\circ \ \Omega = (8.74 + j 92.85) \ \Omega$$

**Step 3: Compute Sending-End Quantities [4 Marks]**
$$V_{r, ph} = \frac{220 \times 10^3}{\sqrt{3}} = 127,017 \angle 0^\circ \text{ V}$$
$$I_r = \frac{100 \times 10^6}{\sqrt{3} \times 220 \times 10^3 \times 0.85} = 309.28 \text{ A}$$
$$\mathbf{I}_r = 309.28 \angle -31.79^\circ \text{ A} = (262.88 - j 162.94) \text{ A}$$

$$\mathbf{V}_s = A \mathbf{V}_r + B \mathbf{I}_r$$
$$A \mathbf{V}_r = (0.95594 \angle 0.25^\circ) \times 127,017 = 121,421 \angle 0.25^\circ = (121,420 + j 530) \text{ V}$$
$$B \mathbf{I}_r = (93.26 \angle 84.625^\circ) \times (309.28 \angle -31.79^\circ) = 28,844.6 \angle 52.835^\circ = (17,425 + j 23,074) \text{ V}$$
$$\mathbf{V}_s = (121,420 + 17,425) + j (530 + 23,074) = 138,845 + j 23,604 = 140,838 \angle 9.65^\circ \text{ V}$$
Line-to-Line Sending-End Voltage $V_{s, LL}$:
$$V_{s, LL} = \sqrt{3} \times 140,838 = 243.93 \text{ kV}$$

Sending-End Current $\mathbf{I}_s$:
$$C = \frac{\sinh(\gamma l)}{Z_c} = \frac{0.29425 \angle 87.35^\circ}{316.945 \angle -2.725^\circ} = 9.284 \times 10^{-4} \angle 90.075^\circ \text{ S}$$
$$C \mathbf{V}_r = (9.284 \times 10^{-4} \angle 90.075^\circ) \times 127,017 = 117.92 \angle 90.075^\circ = (-0.15 + j 117.92) \text{ A}$$
$$D \mathbf{I}_r = (0.95594 \angle 0.25^\circ) \times (309.28 \angle -31.79^\circ) = 295.65 \angle -31.54^\circ = (251.98 - j 154.65) \text{ A}$$
$$\mathbf{I}_s = (251.98 - 0.15) + j (-154.65 + 117.92) = 251.83 - j 36.73 = 254.50 \angle -8.30^\circ \text{ A}$$

---

### Q16: Sag and Mechanical Clearance Numerical
A transmission line has a span of 300 meters between two tower supports at elevations of 500 meters and 530 meters above sea level (level difference $h = 30 \text{ m}$).
Conductor conductor weight $w = 1.0 \text{ kg/m}$, allowable working tension $T = 1500 \text{ kg}$.
Calculate:
1. Distance of the lowest point $O$ of the conductor from the lower support ($x_1$) and higher support ($x_2$). [4 Marks]
2. Sag relative to lower support ($S_1$) and higher support ($S_2$). [3 Marks]
3. Minimum vertical clearance between conductor and a hillside ground obstacle located at horizontal distance 100 meters from lower support, if ground elevation at that obstacle point is 505 meters above sea level. [3 Marks]

#### Solution & Marking Scheme:

**Step 1: Calculate $x_1$ and $x_2$ [4 Marks]**
$$L = 300 \text{ m}, \quad h = 30 \text{ m}, \quad w = 1.0 \text{ kg/m}, \quad T = 1500 \text{ kg}$$
$$\frac{T h}{w L} = \frac{1500 \times 30}{1.0 \times 300} = \frac{45,000}{300} = 150 \text{ m}$$
$$x_1 = \frac{L}{2} - \frac{T h}{w L} = \frac{300}{2} - 150 = 150 - 150 = 0 \text{ m}$$
$$x_2 = \frac{L}{2} + \frac{T h}{w L} = 150 + 150 = 300 \text{ m}$$
*(Insight: Lowest point $O$ occurs exactly at the lower support tower location!)*

**Step 2: Calculate Sags $S_1$ and $S_2$ [3 Marks]**
$$S_1 = \frac{w x_1^2}{2 T} = \frac{1.0 \times (0)^2}{2 \times 1500} = 0 \text{ m}$$
$$S_2 = \frac{w x_2^2}{2 T} = \frac{1.0 \times (300)^2}{2 \times 1500} = \frac{90,000}{3000} = 30.0 \text{ m}$$
Notice $S_2 - S_1 = 30 - 0 = 30 \text{ m} = h$.

**Step 3: Ground Clearance at Obstacle ($x = 100 \text{ m}$ from lower support) [3 Marks]**
Distance from lowest point $O$: $x = 100 \text{ m}$.
Height of conductor above lowest point $O$:
$$y(x) = \frac{w x^2}{2 T} = \frac{1.0 \times (100)^2}{2 \times 1500} = \frac{10,000}{3000} = 3.333 \text{ m}$$
Absolute elevation of lower support (Point $O$) above sea level $= 500 \text{ m}$.
Elevation of conductor at $x = 100 \text{ m}$:
$$\text{Elevation}_{\text{conductor}} = 500 + 3.333 = 503.333 \text{ m}$$
Ground elevation at obstacle $= 505.0 \text{ m}$.
Vertical clearance:
$$\text{Clearance} = \text{Elevation}_{\text{conductor}} - \text{Elevation}_{\text{ground}} = 503.333 - 505.0 = -1.667 \text{ m}$$
*(Critical Assessment: The clearance is negative ($-1.67 \text{ m}$), indicating the conductor will physically collide with the hillside obstacle! The tower height must be increased or span repositioned).*

---

# Section 5: Grading Rubrics & Assessment Guide

### Assessment Weightage Distribution:
- **Mid-Semester Examination**: 30% (Modules 1 & 2)
- **End-Semester Examination**: 50% (Comprehensive Modules 1 to 5)
- **Continuous Evaluation / Quizzes / Assignments**: 20%

### Standard 10-Mark Problem Grading Rubric:

| Performance Level | Marks Allocated | Description / Rubric Criteria |
| :--- | :---: | :--- |
| **Exemplary** | **9 – 10** | Correct physical model, precise mathematical derivation, accurate final numerical answer with standard units (MW, kV, A, H/m), clear visual schematic. |
| **Proficient** | **7 – 8** | Minor algebraic/arithmetic calculation error; fundamental methodology and equations are completely correct. |
| **Developing** | **4 – 6** | Correct starting equations and boundary conditions, but significant errors in algebraic manipulation or unit conversion. |
| **Novice** | **1 – 3** | Incorrect initial formulas; missing key derivations; incomplete solution attempt. |
| **Unsatisfactory** | **0** | Blank answer or irrelevant text. |
