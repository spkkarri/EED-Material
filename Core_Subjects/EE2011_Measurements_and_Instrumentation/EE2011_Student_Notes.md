# EE2011: Measurements and Instrumentation
## Comprehensive Student Lecture Notes

---

# Module 1: Measurement System Characteristics & Error Analysis

## 1.1 Fundamental Terminology & System Characteristics

In electrical engineering, measurement is the process of quantitatively comparing an unknown physical quantity (measurand) with a predefined standard unit. The performance of any measurement system is evaluated using static and dynamic characteristics.

```
+-----------------------------------------------------------------------------------+
|                            MEASUREMENT SYSTEM CHARACTERISTICS                     |
+---------------------------------------------------+-------------------------------+
|                      STATIC                       |            DYNAMIC            |
+---------------------------------------------------+-------------------------------+
| Accuracy, Precision, Resolution, Sensitivity,     | Speed of Response, Lag,       |
| Linearity, Repeatability, Reproducibility, Drift  | Fidelity, Dynamic Error       |
+---------------------------------------------------+-------------------------------+
```

### Static Characteristics
1. **Accuracy**: The degree of closeness of a measured value to the true value ($V_{true}$) of the quantity under measurement.
   $$\text{Absolute Error} = e = A_m - A_t$$
   $$\text{Relative Error} = e_r = \frac{A_m - A_t}{A_t} \times 100\%$$
   where $A_m$ is the measured value and $A_t$ is the true value.

2. **Precision**: A measure of the reproducibility or consistency of a set of independent measurements taken under identical conditions.
   - High precision does *not* imply high accuracy, as systematic bias can exist.
   $$\text{Precision} = 1 - \left| \frac{X_i - \bar{X}}{\bar{X}} \right|$$

3. **Resolution**: The smallest incremental change in the input measurand that produces a detectable change in the output response of the instrument.
   - *Example*: A 3½ digit DVM with a 200 mV full-scale range can resolve changes down to $0.1\text{ mV}$.

4. **Sensitivity**: The ratio of the incremental output signal ($\Delta q_o$) to the incremental input quantity ($\Delta q_i$).
   $$S = \frac{d q_o}{d q_i}$$
   For an analog meter, sensitivity is often expressed in $\Omega/\text{V}$ (the reciprocal of full-scale deflection current $I_{fsd}$).
   $$S_{meter} = \frac{1}{I_{fsd}} \quad [\Omega/\text{V}]$$

5. **Linearity**: The maximum deviation of the actual calibration curve from a specified straight line (ideal output curve).
   $$\text{\% Non-linearity} = \frac{\Delta y_{max}}{\text{Full Scale Deflection}} \times 100\%$$

6. **Repeatability**: The closeness of agreement among consecutive measurements of the same measurand carried out under the **same operating conditions** over a short interval of time.

7. **Reproducibility**: The closeness of agreement among measurements of the same measurand executed under **changed conditions** (different observers, instruments, locations, or time intervals).

---

## 1.2 Classification of Measurement Errors

Errors in measurement systems are categorized into three main physical classes:

```
                                    +-----------------------+
                                    |  MEASUREMENT ERRORS   |
                                    +-----------+-----------+
                                                |
            +-----------------------------------+-----------------------------------+
            |                                   |                                   |
+-----------v-----------+           +-----------v-----------+           +-----------v-----------+
|     Gross Errors      |           |   Systematic Errors   |           |     Random Errors     |
| (Human blunders, mis- |           | (Repeatable, predictable |           | (Unpredictable, noise, |
| reading, wrong wiring)|           | bias, calibrated out) |           | statistical analysis) |
+-----------------------+           +-----------+-----------+           +-----------------------+
                                                |
                        +-----------------------+-----------------------+
                        |                       |                       |
            +-----------v-----------+   +-------v---------------+   +---v-------------------+
            | Instrumental Errors   |   | Environmental Errors  |   | Observational Errors  |
            | (Friction, calibration|   | (Temp, hum., magnetic |   | (Parallax, interpol-  |
            | aging, loading effect)|   | fields, stray voltage)|   | ation mistakes)       |
            +-----------------------+   +-----------------------+   +-----------------------+
```

### 1. Systematic vs. Random Errors
- **Systematic Errors**: Persistent, directional deviations caused by identifiable physical mechanisms. They alter the mean of measurements. Can be eliminated via calibration, shielding, zero-adjustment, or correction factors.
- **Random Errors**: Unpredictable fluctuations arising from unknown or uncontrollable environmental noise, thermal agitation (Johnson noise), stray fields, or friction variations. They follow statistical probability distributions.

---

## 1.3 Statistical Analysis of Random Errors

When systematic errors are minimized, random errors govern the data distribution, which conforms to a **Gaussian (Normal) Distribution Curve**.

```
                        Gaussian Frequency Distribution
                                     ^
                                     |          f(x)
                                     |           |
                                     |          / \
                                     |         /   \
                                     |        /     \
                                     |       /   |   \
                                     |      /    |    \
                                     |     /     |     \
                                     +----+------+------+----> x
                                        xbar-sigma xbar xbar+sigma
```

### Statistical Metrics

1. **Arithmetic Mean ($\bar{x}$)**: Best approximation of true value for $n$ observations:
   $$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$

2. **Deviation ($d_i$)**:
   $$d_i = x_i - \bar{x} \quad \text{Note that } \sum_{i=1}^{n} d_i = 0$$

3. **Sample Standard Deviation ($s$)**:
   $$s = \sqrt{\frac{1}{n-1}\sum_{i=1}^{n} (x_i - \bar{x})^2} = \sqrt{\frac{1}{n-1}\sum_{i=1}^{n} d_i^2}$$

4. **Variance ($s^2$)**: Square of standard deviation.

5. **Standard Deviation of the Mean (Standard Error $s_{\bar{x}}$)**:
   $$s_{\bar{x}} = \frac{s}{\sqrt{n}}$$

6. **Probable Error ($r$)**: Defines the symmetric interval $\bar{x} \pm r$ containing $50\%$ of all measurements in a normal distribution:
   $$r = 0.6745 \times s$$
   $$\text{Probable Error of the Mean } r_{mean} = 0.6745 \times \frac{s}{\sqrt{n}}$$

---

## 1.4 Limiting Errors (Guarantee Errors)

Manufacturers state instrument accuracy as a percentage of **Full Scale Deflection (FSD)**. This fixed absolute error is called the **Limiting Error ($\delta A$)**.

$$\delta A = \text{Accuracy Class} \times A_{FSD}$$

The relative limiting error $\epsilon_r$ at any measured reading $A_m$ is:
$$\epsilon_r = \frac{\delta A}{A_m} = \left(\frac{A_{FSD}}{A_m}\right) \times (\text{FSD Accuracy Spec})$$

> **Critical Note**: As the measured value $A_m$ decreases relative to $A_{FSD}$, the percentage limiting error increases rapidly. Hence, measurements should always be taken in the upper third of an analog meter's scale!

---

## 1.5 Uncertainty Propagation Analysis

When a calculated quantity $R$ is a function of multiple independent measured variables $x_1, x_2, \dots, x_n$:
$$R = f(x_1, x_2, \dots, x_n)$$

### 1. Limiting Error Method (Worst-Case Bounds)
Using Taylor series approximation (neglecting higher-order terms):
$$\delta R = \sum_{i=1}^{n} \left| \frac{\partial R}{\partial x_i} \right| \delta x_i$$
$$\text{Relative Limiting Error } \frac{\delta R}{R} = \sum_{i=1}^{n} \left| \frac{x_i}{R} \frac{\partial R}{\partial x_i} \right| \frac{\delta x_i}{x_i}$$

For product/quotient relations $R = k \, x_1^{a} x_2^{b} x_3^{-c}$:
$$\frac{\delta R}{R} = |a| \frac{\delta x_1}{x_1} + |b| \frac{\delta x_2}{x_2} + |c| \frac{\delta x_3}{x_3}$$

### 2. Root-Sum-Square (RSS) Method (Kline and McClintock)
When individual uncertainties $w_{x_1}, w_{x_2}, \dots, w_{x_n}$ represent standard deviations or equivalent confidence limits (e.g. $95\%$), the total uncertainty $w_R$ in $R$ is:

$$w_R = \sqrt{ \sum_{i=1}^{n} \left( \frac{\partial R}{\partial x_i} w_{x_i} \right)^2 } = \sqrt{ \left(\frac{\partial R}{\partial x_1} w_{x_1}\right)^2 + \left(\frac{\partial R}{\partial x_2} w_{x_2}\right)^2 + \dots + \left(\frac{\partial R}{\partial x_n} w_{x_n}\right)^2 }$$

---

## 1.6 Solved Numerical Problems - Module 1

### Problem 1.1: Limiting Error in Power Measurement
A wattmeter rated $1000\text{ W}$ at full scale has a guaranteed accuracy of $\pm 1.5\%$ of full scale. It measures a power of $250\text{ W}$. Determine:
1. The absolute limiting error of the instrument.
2. The percentage limiting error of the $250\text{ W}$ reading.

**Solution**:
1. Absolute Limiting Error:
   $$\delta P = \pm 1.5\% \times 1000\text{ W} = \pm 0.015 \times 1000 = \pm 15\text{ W}$$
2. Percentage Limiting Error at $P_m = 250\text{ W}$:
   $$\epsilon_r = \pm \frac{\delta P}{P_m} \times 100\% = \pm \frac{15\text{ W}}{250\text{ W}} \times 100\% = \pm 6.0\%$$

---

### Problem 1.2: RSS Uncertainty Propagation in Resistance Power Dissipation
The power dissipated in a resistor is given by $P = \frac{V^2}{R}$. The measured voltage is $V = 100.0\text{ V} \pm 1.0\text{ V}$ ($1\%$ RSS uncertainty) and the measured resistance is $R = 10.0\,\Omega \pm 0.2\,\Omega$ ($2\%$ RSS uncertainty). Calculate:
1. The nominal power dissipation.
2. The absolute RSS uncertainty in power.
3. The relative percentage uncertainty in power.

**Solution**:
1. Nominal Power:
   $$P = \frac{(100.0)^2}{10.0} = 1000.0\text{ W}$$

2. Partial Derivatives:
   $$\frac{\partial P}{\partial V} = \frac{2V}{R} = \frac{2 \times 100}{10} = 20.0\text{ W/V}$$
   $$\frac{\partial P}{\partial R} = -\frac{V^2}{R^2} = -\frac{100^2}{10^2} = -100.0\text{ W/}\Omega$$

3. RSS Uncertainty Equation:
   $$w_P = \sqrt{ \left( \frac{\partial P}{\partial V} w_V \right)^2 + \left( \frac{\partial P}{\partial R} w_R \right)^2 }$$
   $$w_P = \sqrt{ (20.0 \times 1.0)^2 + (-100.0 \times 0.2)^2 } = \sqrt{ 20^2 + (-20)^2 } = \sqrt{400 + 400} = \sqrt{800} \approx 28.28\text{ W}$$

4. Relative Percentage Uncertainty:
   $$\% w_P = \frac{28.28}{1000.0} \times 100\% = 2.828\%$$

---

# Module 2: Electromechanical Measuring Instruments

## 2.1 Torque Equations & Operating Principles

Every electromechanical indicating instrument requires three distinct torques:
1. **Deflecting Torque ($T_d$)**: Produced by electrical energy (magnetic, electromagnetic, electrostatic, or thermal action) to move the pointer from zero.
2. **Controlling Torque ($T_c$)**: Opposes deflecting torque and brings the pointer to rest where $T_d = T_c$. Provided by:
   - **Spring Control**: Phosphor-bronze helical springs. $T_c = C \cdot \theta$ where $C$ is torsional spring constant ($\text{N}\cdot\text{m/rad}$).
   - **Gravity Control**: Weight balance ($T_c = K \sin\theta$).
3. **Damping Torque ($T_D$)**: Dampens oscillations around the steady-state position. Provided by eddy current damping, air friction damping, or fluid friction damping.

```
                           DYNAMIC SYSTEM MODEL
                     +-------------------------------+
                     |  J*(d²θ/dt²) + D*(dθ/dt) + C*θ = T_d(i)  |
                     +-------------------------------+
```

---

## 2.2 Permanent Magnet Moving Coil (PMMC) Instruments

PMMC instruments operate on the D'Arsonval principle: a current-carrying coil placed in a uniform radial magnetic field experiences a force perpendicular to both current and field.

```
                      PMMC DETAILED SCHEMATIC
          N-Pole [Permanent Magnet]    S-Pole [Permanent Magnet]
             \                              /
              \   +--------------------+   /
               \  |  Phosphor Bronze   |  /
                ->|  Control Spring    |<-
                  +---------+----------+
                            |
                   +--------v--------+
                   | Rectangular Coil|-----> Pointer to Linear Scale
                   | (N turns, L x D)|
                   +--------+--------+
                            |
                     Soft Iron Core
```

### Mathematical Derivation of PMMC Torque
Let:
- $B =$ Flux density in air gap ($\text{Wb/m}^2$ or Tesla)
- $N =$ Number of turns in moving coil
- $L =$ Active vertical length of coil side ($\text{m}$)
- $D =$ Width of rectangular coil ($\text{m}$)
- $A = L \times D =$ Effective cross-sectional area ($\text{m}^2$)
- $I =$ Current passing through coil ($\text{A}$)

Force on one coil side: $F_{side} = N \cdot B \cdot I \cdot L$
Deflecting torque produced by two sides:
$$T_d = F_{side} \times D = N \cdot B \cdot I \cdot L \cdot D = N B A I = G I$$
where $G = N B A$ is the **displacement constant** ($\text{N}\cdot\text{m/A}$).

Under spring control at steady-state equilibrium ($T_d = T_c$):
$$G I = C \theta \implies \theta = \left(\frac{G}{C}\right) I$$

> **Key Conclusions for PMMC**:
> 1. Deflection $\theta \propto I$. Scale is strictly **linear** and uniform.
> 2. Measures **DC or Average Value** only. Under AC, $I_{avg} = 0$, producing zero net deflection (pointer vibrates at supply frequency if low, or remains at zero).
> 3. High torque-to-weight ratio ($T_d/W$), minimal power consumption ($25 - 200\,\mu\text{W}$), high accuracy.
> 4. Damping: **Eddy current damping** (aluminum coil former rotating in permanent magnetic field).

---

## 2.3 Moving Iron (MI) Instruments

Moving Iron instruments consist of soft iron vanes that experience magnetic forces when subjected to the field of a stationary current-carrying solenoid. They measure both **DC and AC RMS values**.

### 1. Types of MI Instruments
- **Attraction Type**: A single soft iron disc is pulled into the solenoid where flux density is strongest.
- **Repulsion Type**: Two soft iron rods/vanes (one fixed, one moving attached to spindle) are magnetized with identical polarity inside the coil and repel each other.

```
       ATTRACTION TYPE                         REPULSION TYPE
    +-------------------+                  +--------------------+
    | Stationary Solenoid|                  | Stationary Solenoid |
    |   +-----------+   |                  |   +------------+   |
    |   | Soft Iron |   |                  |   | Fixed Vane |   |
    |   | Disc      |   |                  |   | Moving Vane|   |
    |   +-----+-----+   |                  |   +-----+------+   |
    +---------|---------+                  +---------|----------+
              v Pointer                              v Pointer
```

### Torque Equation Derivation (Energy Conservation Method)
Let $I$ be current, $L$ be self-inductance of coil, and $\theta$ be angular deflection.
Stored magnetic energy in the inductance:
$$W_m = \frac{1}{2} L I^2$$

For an incremental angular deflection $d\theta$, input electrical energy = $e I dt = (L dI + I dL) I = L I dI + I^2 dL$.
Mechanical work done = $T_d d\theta$.
Increase in stored magnetic energy:
$$dW_m = d\left(\frac{1}{2} L I^2\right) = L I dI + \frac{1}{2} I^2 dL$$

By energy balance:
$$\text{Electrical Energy Input} = \text{Mechanical Work Done} + \text{Change in Stored Magnetic Energy}$$
$$L I dI + I^2 dL = T_d d\theta + L I dI + \frac{1}{2} I^2 dL$$
$$T_d d\theta = \frac{1}{2} I^2 dL \implies T_d = \frac{1}{2} I^2 \frac{dL}{d\theta}$$

Under spring control at equilibrium ($T_c = C \theta$):
$$\theta = \frac{1}{2 C} I^2 \frac{dL}{d\theta}$$

For AC input $i(t)$, average deflecting torque depends on RMS current:
$$T_{d,avg} = \frac{1}{2} I_{rms}^2 \frac{dL}{d\theta}$$

> **Key Properties of MI Instruments**:
> 1. Deflection $\theta \propto I_{rms}^2$. Scale is **non-linear** (squared law, cramped at lower end, expanded near full scale).
> 2. Measures **True RMS Value** regardless of waveform shape.
> 3. Damping: **Air friction damping** using an aluminum vane inside an air chamber (eddy current damping cannot be used because strong permanent magnets would distort the weak solenoid field).
> 4. Errors: Hysteresis error (iron vane magnetization lag), eddy current error, frequency variation error (due to coil reactance $X_L = \omega L$).

---

## 2.4 Electrodynamometer Type Instruments

Electrodynamometer instruments utilize two coils: a fixed coil (divided into two halves to produce uniform field) and a moving coil mounted on a central spindle.

```
              ELECTRODYNAMOMETER COIL ARRANGEMENT
         Fixed Coil 1        Moving Coil       Fixed Coil 2
        +------------+     +------------+     +------------+
        |            |     |  Pointer   |     |            |
     i1 |===========>|  i2 |====|======>|  i1 |===========>|
        |            |     |    v       |     |            |
        +------------+     +------------+     +------------+
```

### Derivation of Electrodynamometer Torque Equation
Self-inductances of fixed coil and moving coil are $L_1$ and $L_2$, and mutual inductance is $M(\theta)$.
Total magnetic energy:
$$W_m = \frac{1}{2} L_1 i_1^2 + \frac{1}{2} L_2 i_2^2 + M(\theta) i_1 i_2$$

Differentiating with respect to $\theta$ holding currents constant:
$$T_d = \frac{\partial W_m}{\partial \theta} = i_1 i_2 \frac{dM}{d\theta}$$

For AC currents $i_1(t) = I_{1,m} \sin(\omega t)$ and $i_2(t) = I_{2,m} \sin(\omega t - \phi)$:
$$T_{d,avg} = \frac{1}{T} \int_0^T i_1 i_2 \frac{dM}{d\theta} dt = I_{1,rms} I_{2,rms} \cos\phi \frac{dM}{d\theta}$$

### Application 1: Ammeter & Voltmeter
- **Ammeter**: Fixed and moving coils connected in series ($i_1 = i_2 = I$).
  $$T_{d,avg} = I_{rms}^2 \frac{dM}{d\theta}$$
- **Voltmeter**: Fixed and moving coils in series with high non-inductive resistance $R_s$.
  $$T_{d,avg} = \left(\frac{V_{rms}}{Z}\right)^2 \frac{dM}{d\theta}$$

### Application 2: Dynamometer Wattmeter
- **Fixed Coils (Current Coil - CC)**: Made of thick wire with few turns, carrying load current $I$. Low resistance.
- **Moving Coil (Pressure Coil - PC)**: Made of fine wire with many turns, connected across voltage $V$ through high non-inductive series resistance $R_p$. Carrying current $i_p = V / R_p$.

```
                    DYNAMOMETER WATTMETER CONNECTION
                    L (Line)                        M (Main)
                  +-----+------[Fixed CC]------+-----+
                  |     |                      |     |
                 (C)    |                      |    [LOAD]
                  |     +-----[  Moving  ]-----+     |
                  |           [  PC Coil ]           |
                  |           [ + R_p    ]           |
                  |                 |                |
                  +-----------------+----------------+
                  V (Voltage/Neutral)
```

Deflecting torque equation for Wattmeter:
$$T_{d,avg} = I_c I_p \cos\phi \frac{dM}{d\theta} = I \left(\frac{V}{R_p}\right) \cos\phi \frac{dM}{d\theta} = \left( \frac{1}{R_p} \frac{dM}{d\theta} \right) \underbrace{(V I \cos\phi)}_{\text{Active Power } P}$$

Since $T_c = C \theta$:
$$\theta = \left( \frac{1}{C R_p} \frac{dM}{d\theta} \right) P \implies \theta \propto P$$
Scale is strictly **linear** for active electrical power!

---

### 2.4.1 Wattmeter Errors & Corrections
1. **Error Due to Pressure Coil Inductance ($L_p$)**:
   - The pressure coil reactance causes $i_p$ to lag $V$ by angle $\beta = \tan^{-1}\left(\frac{\omega L_p}{R_p}\right)$.
   - Actual Wattmeter Reading:
     $$P_{actual\_reading} = \frac{V I \cos(\phi - \beta) \cos\beta}{\cos\phi}$$
   - Correction Factor ($CF$):
     $$CF = \frac{\text{True Power}}{\text{Actual Reading}} = \frac{\cos\phi}{\cos\beta \cos(\phi - \beta)}$$
   - *Consequence*: The wattmeter **over-reads** at lagging power factor ($\phi > 0$) and **under-reads** at leading power factor ($\phi < 0$).

2. **Error Due to Connection Method**:
   - **CC on Load Side (Connection 1)**: Meter reads $P_{load} + I^2 R_c$. Suitable for large load currents.
   - **PC on Load Side (Connection 2)**: Meter reads $P_{load} + \frac{V^2}{R_p}$. Suitable for small load currents / high voltages.
   - **Compensated Wattmeter**: Uses a compensating winding in series with PC wound opposing CC to automatically subtract $I_p$ flux.

---

### 2.4.2 Two-Wattmeter Method for 3-Phase Power Calculation
For a balanced 3-phase load connected in Star or Delta:

```
                            R o-----[CC1]----+---------> Load R
                                      |      |
                                     (PC1)   |
                                      |      |
                            Y o-------+------+---------> Load Y
                                      |      |
                                     (PC2)   |
                                      |      |
                            B o-----[CC2]----+---------> Load B
```

Wattmeter Readings:
$$W_1 = V_{L} I_{L} \cos(30^\circ - \phi)$$
$$W_2 = V_{L} I_{L} \cos(30^\circ + \phi)$$

1. **Total Active Power**:
   $$W_1 + W_2 = V_L I_L \left[ \cos(30^\circ - \phi) + \cos(30^\circ + \phi) \right] = \sqrt{3} V_L I_L \cos\phi = P_{total}$$
2. **Total Reactive Power**:
   $$W_1 - W_2 = V_L I_L \left[ \cos(30^\circ - \phi) - \cos(30^\circ + \phi) \right] = V_L I_L \sin\phi$$
   $$Q_{total} = \sqrt{3}(W_1 - W_2) = \sqrt{3} V_L I_L \sin\phi$$
3. **Power Factor Angle ($\phi$) & Power Factor ($\cos\phi$)**:
   $$\tan\phi = \frac{\sqrt{3}(W_1 - W_2)}{W_1 + W_2} \implies \phi = \tan^{-1}\left( \frac{\sqrt{3}(W_1 - W_2)}{W_1 + W_2} \right)$$

| Power Factor ($\cos\phi$) | $\phi$ | $W_1$ Reading | $W_2$ Reading | Remarks |
| :--- | :--- | :--- | :--- | :--- |
| $1.0$ (Unity) | $0^\circ$ | $0.866 V_L I_L$ | $0.866 V_L I_L$ | $W_1 = W_2 > 0$ |
| $0.5$ lagging | $60^\circ$ | $V_L I_L$ | $0$ | $W_1 = P_{total}$, $W_2 = 0$ |
| $< 0.5$ lagging | $> 60^\circ$ | Positive | Negative | Reverse PC/CC connection to read $W_2$ |
| $0$ lagging | $90^\circ$ | $0.5 V_L I_L$ | $-0.5 V_L I_L$ | $W_1 = -W_2$, Total $P = 0$ |

---

## 2.5 Extension of Instrument Ranges

### 1. Ammeter Shunt (Parallel Resistance)
To measure large current $I$ using a basic meter movement of internal resistance $R_m$ and full-scale current $I_m$:

```
                       AMMETER SHUNT CIRCUIT
                  I   +----------------------------+
               ------>|                            |------>
                      |   +--------------------+   |
                      +---| Basic Meter (Rm,Im)|---+
                      |   +--------------------+   |
                      |            Ish             |
                      +--------[ Shunt Rsh ]-------+
```

Voltage across meter = Voltage across shunt:
$$I_m R_m = I_{sh} R_{sh} = (I - I_m) R_{sh}$$

Multiplying power of shunt $m = \frac{I}{I_m}$:
$$R_{sh} = \frac{R_m}{m - 1}$$

- **Material for Shunt**: Manganin (high specific resistance, nearly zero temperature coefficient of resistance $\alpha \approx 0.00001/\text{}^\circ\text{C}$).
- **Swamping Resistance**: A high manganin resistor connected in series with the moving copper coil to eliminate temperature-induced resistance changes.

### 2. Voltmeter Multiplier (Series Resistance)
To measure high voltage $V$ using basic meter movement with FSD voltage $V_m = I_m R_m$:

```
                     VOLTMETER MULTIPLIER CIRCUIT
          +-----------------[ Multiplier Rse ]---[ Basic Meter Rm ]---+
          |                                                           |
          +-------------------------- Voltage V ----------------------+
```

Total circuit resistance $R_{total} = R_{se} + R_m = \frac{V}{I_m}$.
Voltage multiplication factor $m = \frac{V}{V_m} = \frac{V}{I_m R_m}$:

$$R_{se} = R_m (m - 1)$$

---

## 2.6 Solved Numerical Problems - Module 2

### Problem 2.1: Shunt and Multiplier Design
A PMMC instrument gives full-scale deflection of $10\text{ mA}$ and has an internal resistance of $5\,\Omega$. Calculate:
1. Shunt resistance required to convert it into an ammeter reading up to $100\text{ A}$.
2. Series multiplier resistance required to convert it into a voltmeter reading up to $500\text{ V}$.

**Solution**:
Given $I_m = 10\text{ mA} = 0.01\text{ A}$, $R_m = 5\,\Omega$.

1. Ammeter Range Extension ($I = 100\text{ A}$):
   $$m = \frac{I}{I_m} = \frac{100}{0.01} = 10000$$
   $$R_{sh} = \frac{R_m}{m - 1} = \frac{5}{10000 - 1} = \frac{5}{9999} \approx 0.00050005\,\Omega = 0.50005\text{ m}\Omega$$

2. Voltmeter Range Extension ($V = 500\text{ V}$):
   $$V_m = I_m R_m = 0.01 \times 5 = 0.05\text{ V}$$
   $$m = \frac{V}{V_m} = \frac{500}{0.05} = 10000$$
   $$R_{se} = R_m (m - 1) = 5 \times (10000 - 1) = 5 \times 9999 = 49,995\,\Omega = 49.995\text{ k}\Omega$$

---

### Problem 2.2: Two-Wattmeter Method Calculation
Two wattmeters connected to measure power in a 3-phase 3-wire balanced load indicate $W_1 = 5\text{ kW}$ and $W_2 = 1\text{ kW}$ (with $W_2$ read after reversing its potential coil connection, so $W_2 = -1\text{ kW}$). Calculate:
1. Total active power.
2. Power factor of the load.

**Solution**:
Given $W_1 = +5000\text{ W}$, $W_2 = -1000\text{ W}$.

1. Total Active Power:
   $$P = W_1 + W_2 = 5000 + (-1000) = 4000\text{ W} = 4\text{ kW}$$

2. Power Factor Calculation:
   $$\tan\phi = \sqrt{3} \frac{W_1 - W_2}{W_1 + W_2} = \sqrt{3} \frac{5000 - (-1000)}{5000 + (-1000)} = \sqrt{3} \frac{6000}{4000} = 1.5 \times \sqrt{3} \approx 2.598$$
   $$\phi = \tan^{-1}(2.598) \approx 68.95^\circ$$
   $$\text{Power Factor } \cos\phi = \cos(68.95^\circ) \approx 0.359 \text{ (lagging)}$$

---

# Module 3: DC and AC Bridges

Bridge circuits are fundamental precision measurement networks operating on null-detection balance principles.

```
                            GENERAL BRIDGE NETWORK
                                      A
                                     / \
                                    /   \
                                 Z1/     \Z2
                                  /       \
                                 /    D    \
                               B +---[=]---+ C
                                 \         /
                                 /         \
                               Z3\         /Z4
                                  \       /
                                   \     /
                                    \   /
                                      D
                                 +----v----+
                                 | Source  |
                                 +---------+
```

---

## 3.1 DC Bridges for Resistance Measurement

### 3.1.1 Wheatstone Bridge (Medium Resistance: $1\,\Omega \text{ to } 100\text{ k}\Omega$)
- Balance Condition ($V_{BC} = 0$):
  $$\frac{R_1}{R_3} = \frac{R_2}{R_x} \implies R_x = \frac{R_2 R_3}{R_1}$$

- **Bridge Sensitivity ($S_V$)**:
  $$S_V = \frac{V_{Th}}{\Delta r / r} = \frac{E \cdot S}{(1 + S)^2}$$
  where $S = R_2 / R_1$ ratio arm factor. Maximum sensitivity occurs when $S = 1$ ($R_1 = R_2 = R_3 = R_x$), yielding $S_{V,max} = \frac{E}{4}$.

---

### 3.1.2 Kelvin Double Bridge (Low Resistance: $< 1\,\Omega$)
Designed to eliminate errors due to lead wire resistance ($r$) and contact resistance in low-resistance measurements.

```
                     KELVIN DOUBLE BRIDGE SCHEMATIC
                   +------- P -------+------- Q -------+
                   |                 |                 |
            [Standard R_s]-----------+-----------[Unknown R_x]
                   |         |               |         |
                   +---- p --+-- Galvanometer+---- q --+
                             |               |
                             +------ r ------+
```

### Balance Derivation
Using delta-star transformation on the inner ratio arm loop $(p, q, r)$:
$$R_x = \frac{P}{Q} R_s + \frac{q r}{p + q + r} \left( \frac{P}{Q} - \frac{p}{q} \right)$$

If ratio arms are constructed such that $\frac{P}{Q} = \frac{p}{q}$:
$$\left( \frac{P}{Q} - \frac{p}{q} \right) = 0 \implies R_x = \frac{P}{Q} R_s$$
The parasitic lead resistance $r$ is completely eliminated from the balance equation!

---

### 3.1.3 Measurement of High Resistance ($> 1\text{ M}\Omega$)

#### 1. Loss of Charge Method
Measures high insulation resistance $R$ by recording the voltage decay rate across a high-quality capacitor $C$.

```
                   LOSS OF CHARGE CIRCUIT DIAGRAM
                        +---------[ Switch S ]--------+
                        |                             |
               (DC Source E)                  +-------+-------+
                        |                     |               |
                        +------------------+ (C)             [R]
                                           |  |               |
                                           +--+---------------+
                                              |
                                        (Electrostatic
                                         Voltmeter)
```

$$\frac{d V}{d t} = -\frac{V}{R C} \implies V(t) = E \cdot e^{-t / (R C)}$$
$$R = \frac{t}{C \ln \left( \frac{E}{V} \right)} = \frac{0.4343 \cdot t}{C \log_{10} \left( \frac{E}{V} \right)}$$

#### 2. Megger & Guard Rings
- **Megger**: Portable instrument containing a hand-cranked DC generator ($500\text{ V} - 2500\text{ V}$) and a ratiometer movement (deflecting coil and control coil without mechanical springs).
- **Guard Ring**: Conductive ring placed around high-voltage terminal to intercept surface leakage currents and divert them directly to ground, bypassing the measuring circuit.

---

### 3.1.4 Earth Resistance Measurement
- **Fall of Potential Method**: Three electrodes are driven into earth: Earth Electrode ($E$), Current Electrode ($C$), and Potential Electrode ($P$).

```
                 FALL OF POTENTIAL METHOD
       Earth Electrode (E)    Potential (P)       Current (C)
           +---+                 +---+               +---+
           |   |                 |   |               |   |
     ======|===|=================|===|===============|===|====== (Soil)
           +---+                 +---+               +---+
             |                     |                   |
             +----(Voltmeter V)----+                   |
             |                                         |
             +--------------(Ammeter I)----------------+
```

$$R_E = \frac{V_{EP}}{I}$$
Placing electrode $P$ at $62\%$ of the distance from $E$ to $C$ yields the true earth resistance, independent of resistance overlap profiles.

---

## 3.2 AC Bridges for Inductance, Capacitance, and Frequency

### General AC Balance Condition
Let complex branch impedances be $Z_1, Z_2, Z_3, Z_4$. Balance occurs when potential difference across detector is zero:

$$Z_1 Z_4 = Z_2 Z_3$$
1. **Magnitude Balance**: $|Z_1| |Z_4| = |Z_2| |Z_3|$
2. **Phase Angle Balance**: $\theta_1 + \theta_4 = \theta_2 + \theta_3$

---

### 3.2.1 Maxwell's Inductance-Capacitance Bridge
Measures medium quality factor coils ($1 < Q < 10$).

```
                    MAXWELL-WIEN BRIDGE SCHEMATIC
                                 A
                                / \
                               /   \
                (Lx, Rx) Arm 1/     \Arm 2 (R2)
                             /   D   \
                           B +---[=]---+ C
                             \       /
                             /       \
                     (R3) Arm 3\     /Arm 4 (R4 in parallel with C4)
                                \   /
                                 \ /
                                  D
```

- **Branch Impedances**:
  $$Z_1 = R_x + j \omega L_x, \quad Z_2 = R_2, \quad Z_3 = R_3, \quad Z_4 = \frac{R_4}{1 + j \omega C_4 R_4}$$

- **Balance Equation**:
  $$(R_x + j \omega L_x) \left( \frac{R_4}{1 + j \omega C_4 R_4} \right) = R_2 R_3$$
  $$R_x R_4 + j \omega L_x R_4 = R_2 R_3 + j \omega R_2 R_3 C_4 R_4$$

- **Equating Real & Imaginary Parts**:
  $$R_x = \frac{R_2 R_3}{R_4}$$
  $$L_x = R_2 R_3 C_4$$

- **Quality Factor**:
  $$Q = \frac{\omega L_x}{R_x} = \omega C_4 R_4$$

#### Phasor Diagram (Maxwell's Bridge)
```
          jIm ^
              |                           I1*j*w*Lx
              |                         +---------> V1 (Total)
              |                        /|
              |                       / |
              |                      /  | I1*Rx
              |                     /   v
              +--------------------+--------------> Re
              \                   I1 = I3
               \ 
                \ Ic4
                 v
```

---

### 3.2.2 Hay's Bridge
Suitable for high-Q coils ($Q > 10$).

```
                         HAY'S BRIDGE SCHEMATIC
            Arm 1: (Lx, Rx in series)
            Arm 2: R2
            Arm 3: R3
            Arm 4: R4 in series with C4
```

- **Branch Impedances**:
  $$Z_1 = R_x + j \omega L_x, \quad Z_2 = R_2, \quad Z_3 = R_3, \quad Z_4 = R_4 + \frac{1}{j \omega C_4}$$

- **Balance Equations**:
  $$(R_x + j \omega L_x) \left( R_4 - \frac{j}{\omega C_4} \right) = R_2 R_3$$
  $$\left( R_x R_4 + \frac{L_x}{C_4} \right) + j \left( \omega L_x R_4 - \frac{R_x}{\omega C_4} \right) = R_2 R_3$$

- **Equating Real & Imaginary Terms**:
  $$R_x = \frac{\omega^2 C_4^2 R_2 R_3 R_4}{1 + \omega^2 C_4^2 R_4^2}$$
  $$L_x = \frac{R_2 R_3 C_4}{1 + \omega^2 C_4^2 R_4^2} = \frac{R_2 R_3 C_4}{1 + (1/Q^2)}$$

  For $Q > 10$, $\frac{1}{Q^2} < 0.01 \implies L_x \approx R_2 R_3 C_4$.

---

### 3.2.3 Anderson's Bridge
Precise measurement of self-inductance over a wide range using standard capacitor, independent of coil $Q$.

```
                      ANDERSON'S BRIDGE NETWORK
                                 A
                                / \
                               /   \
                      (Lx,Rx) /     \ R2
                             /   C   \
                            B----o----+ C
                            |    |    |
                           R3    r    R4
                            |    |    |
                            +----o----+
                                 |
                                (D)
```

- **Balance Derivation** (via Star-Delta transformation on node points):
  $$L_x = C R_3 \left[ \frac{R_2}{R_4}(R_4 + r) + r \right]$$
  $$R_x = \frac{R_2 R_3}{R_4} - R_1$$

---

### 3.2.4 Schering Bridge (Capacitance & Dissipation Factor)
Measures unknown capacitance $C_x$, dielectric losses ($R_x$), and dissipation factor $\tan\delta$.

```
                        SCHERING BRIDGE SCHEMATIC
            Arm 1: Cx in series with Rx (Unknown dielectric)
            Arm 2: Standard loss-free capacitor C2
            Arm 3: Non-inductive resistor R3
            Arm 4: Variable resistor R4 in parallel with variable capacitor C4
```

- **Branch Impedances**:
  $$Z_1 = R_x + \frac{1}{j \omega C_x}, \quad Z_2 = \frac{1}{j \omega C_2}, \quad Z_3 = R_3, \quad Z_4 = \frac{R_4}{1 + j \omega C_4 R_4}$$

- **Balance Conditions**:
  $$\left( R_x + \frac{1}{j \omega C_x} \right) \left( \frac{R_4}{1 + j \omega C_4 R_4} \right) = \frac{R_3}{j \omega C_2}$$
  $$\left( R_x + \frac{1}{j \omega C_x} \right) R_4 = \frac{R_3}{j \omega C_2} (1 + j \omega C_4 R_4) = \frac{R_3}{j \omega C_2} + R_3 R_4 \frac{C_4}{C_2}$$

- **Equating Real & Imaginary Terms**:
  $$C_x = C_2 \left( \frac{R_4}{R_3} \right)$$
  $$R_x = R_3 \left( \frac{C_4}{C_2} \right)$$

- **Dissipation Factor ($\tan\delta$)**:
  $$\tan\delta = \omega C_x R_x = \omega \left( C_2 \frac{R_4}{R_3} \right) \left( R_3 \frac{C_4}{C_2} \right) = \omega C_4 R_4$$

---

### 3.2.5 Wien's Bridge (Frequency Measurement)
Measures unknown frequency $f$ of AC source.

```
                         WIEN BRIDGE SCHEMATIC
            Arm 1: R1 in series with C1
            Arm 2: R2
            Arm 3: R3 in parallel with C3
            Arm 4: R4
```

- **Balance Condition**:
  $$f = \frac{1}{2 \pi \sqrt{R_1 R_3 C_1 C_3}}$$

If $R_1 = R_3 = R$ and $C_1 = C_3 = C$:
$$f = \frac{1}{2 \pi R C} \quad \text{and} \quad \frac{R_4}{R_2} = 2$$

---

## 3.3 Solved Numerical Problems - Module 3

### Problem 3.1: Maxwell Bridge Calculation
An AC Maxwell bridge is balanced at $1\text{ kHz}$ with the following arm parameters:
- Arm AB (Unknown): Coils with $L_x, R_x$
- Arm BC: Non-inductive resistance $R_2 = 1000\,\Omega$
- Arm CD: Non-inductive resistance $R_4 = 1000\,\Omega$ in parallel with standard capacitor $C_4 = 0.5\,\mu\text{F}$
- Arm DA: Non-inductive resistance $R_3 = 2000\,\Omega$

Calculate $L_x, R_x$, and the coil Quality Factor $Q$.

**Solution**:
$$\text{Given: } f = 1000\text{ Hz}, \quad \omega = 2 \pi f = 2000 \pi \approx 6283.18\text{ rad/s}$$
$$R_2 = 1000\,\Omega, \quad R_3 = 2000\,\Omega, \quad R_4 = 1000\,\Omega, \quad C_4 = 0.5 \times 10^{-6}\text{ F}$$

1. Unknown Resistance $R_x$:
   $$R_x = \frac{R_2 R_3}{R_4} = \frac{1000 \times 2000}{1000} = 2000\,\Omega = 2\text{ k}\Omega$$

2. Unknown Inductance $L_x$:
   $$L_x = R_2 R_3 C_4 = 1000 \times 2000 \times (0.5 \times 10^{-6}) = 1.0\text{ H}$$

3. Quality Factor $Q$:
   $$Q = \frac{\omega L_x}{R_x} = \frac{6283.18 \times 1.0}{2000} \approx 3.1416$$

---

### Problem 3.2: Schering Bridge Dielectric Loss Analysis
A Schering bridge is balanced at $50\text{ Hz}$ for a high-voltage bushing test:
- Arm 1: Specimen bushing ($C_x, R_x$)
- Arm 2: Standard loss-free capacitor $C_2 = 100\text{ pF}$
- Arm 3: Non-inductive resistor $R_3 = 318\,\Omega$
- Arm 4: Variable resistor $R_4 = 636\,\Omega$ in parallel with $C_4 = 0.001\,\mu\text{F}$

Calculate capacitance $C_x$, equivalent series resistance $R_x$, and dissipation factor $\tan\delta$.

**Solution**:
$$\omega = 2 \pi f = 2 \pi (50) = 314.16\text{ rad/s}$$

1. Capacitance $C_x$:
   $$C_x = C_2 \left(\frac{R_4}{R_3}\right) = 100\text{ pF} \times \left(\frac{636}{318}\right) = 200\text{ pF}$$

2. Equivalent Resistance $R_x$:
   $$R_x = R_3 \left(\frac{C_4}{C_2}\right) = 318 \times \left(\frac{0.001 \times 10^{-6}\text{ F}}{100 \times 10^{-12}\text{ F}}\right) = 318 \times 10 = 3180\,\Omega = 3.18\text{ k}\Omega$$

3. Dissipation Factor $\tan\delta$:
   $$\tan\delta = \omega C_4 R_4 = 314.16 \times (0.001 \times 10^{-6}) \times 636 \approx 0.000200 \text{ (or } 0.02\%)$$

---

# Module 4: Instrument Transformers

Instrument transformers isolate protective relays and meters from high voltage power lines while stepping down high currents and voltages to standard secondary ratings ($5\text{ A}$ or $1\text{ A}$ for CTs; $110\text{ V}$ or $100\text{ V}$ for PTs).

---

## 4.1 Current Transformers (CT)

### 4.1.1 Equivalent Circuit & Phasor Diagram

```
                       CT EQUIVALENT CIRCUIT (Referred to Primary)
           Ip  +------[ Rp ]----[ Xp ]-------+--------------------+
               |                             |                    |
        +------+------+                     (Io)                 [Es/N]
        | Primary AC  |                      |                    |
        | Source      |                +-----+-----+              |
        +-------------+                |           |              |
                                      [Iw]        [Im]            |
                                       |           |              |
                                       +-----+-----+              |
                                             |                    |
           ----------------------------------+--------------------+
```

Let:
- $N = \frac{N_s}{N_p} =$ Nominal Turns Ratio
- $I_p =$ Primary current vector
- $I_s =$ Secondary current vector
- $I_0 =$ No-load magnetizing excitation current
- $I_m =$ Magnetizing component of $I_0$ ($I_0 \sin\alpha_0$)
- $I_w =$ Core loss component of $I_0$ ($I_0 \cos\alpha_0$)
- $\delta =$ Secondary burden phase angle ($\tan^{-1} \frac{X_s + X_e}{R_s + R_e}$)
- $\beta =$ Phase angle between reversed secondary current $-N I_s$ and primary current $I_p$.

```
                              CT PHASOR DIAGRAM
                                   jIm ^
                                       |  Ip (Primary Current)
                                       | /|
                                       |/ |
                                 -N*Is /  | Io
                                      /|  |
                                     / |  |
                                    /  v  v
              <--------------------+-------------------> Re
                                  / \ 
                                 /   \ 
                                / delta
                               v Es (Induced Sec. Voltage)
```

---

### 4.1.2 Exact Derivation of CT Errors

#### 1. Transformation Ratio ($R_v$) & Ratio Error
From the phasor geometry:
$$I_p = \sqrt{ (N I_s + I_w \cos\delta + I_m \sin\delta)^2 + (I_m \cos\delta - I_w \sin\delta)^2 }$$

Since $(I_m \cos\delta - I_w \sin\delta) \ll (N I_s + I_w \cos\delta + I_m \sin\delta)$, we use binomial approximation:
$$I_p \approx N I_s + I_w \cos\delta + I_m \sin\delta$$

Actual Transformation Ratio $R$:
$$R = \frac{I_p}{I_s} \approx N + \frac{I_w \cos\delta + I_m \sin\delta}{I_s}$$

$$\text{Percentage Ratio Error} = \frac{K_n - R}{R} \times 100\% = \frac{N - R}{R} \times 100\%$$
where $K_n$ is nominal turns ratio.

#### 2. Phase Angle Error ($\theta$)
$$\tan\theta \approx \theta = \frac{I_m \cos\delta - I_w \sin\delta}{N I_s + I_w \cos\delta + I_m \sin\delta} \approx \frac{I_m \cos\delta - I_w \sin\delta}{N I_s} \text{ radians}$$

$$\theta = \left( \frac{180}{\pi} \right) \left[ \frac{I_m \cos\delta - I_w \sin\delta}{N I_s} \right] \text{ degrees}$$

---

### 4.1.3 CT Safety Precautions & Burden

> **CRITICAL SAFETY WARNING**: **NEVER OPEN-CIRCUIT THE SECONDARY TERMINALS OF AN ENERGIZED CURRENT TRANSFORMER!**
>
> **Physical Reason**: Under normal operation, primary MMF ($I_p N_p$) is almost completely counteracted by secondary opposing MMF ($I_s N_s$), keeping net core flux $\Phi_m$ very small.
> If secondary is open-circuited ($I_s = 0$), the entire large primary current acts as exciting current ($I_p = I_0$). This causes:
> 1. Extreme magnetic saturation of the iron core.
> 2. Enormous peak voltages ($k\text{Vs}$) induced across secondary terminals, causing fatal electrical shock hazard to personnel and insulation breakdown.
> 3. Excessive eddy current and hysteresis loss causing core overheating and destruction.

---

## 4.2 Potential Transformers (PT)

### 4.2.1 Equivalent Circuit & Error Derivation
A Potential Transformer operates as a high-precision step-down transformer under low secondary loading.

Actual Voltage Ratio $R_v$:
$$R_v = \frac{V_p}{V_s} \approx N + \frac{\frac{I_s}{N} \left[ R_s \cos\Delta + X_s \sin\Delta \right] + I_e R_p + I_m X_p}{V_s}$$

Phase Angle Error ($\gamma$):
$$\gamma \approx \frac{\frac{I_s}{N} \left[ X_s \cos\Delta - R_s \sin\Delta \right] + I_m R_p - I_e X_p}{N V_s} \text{ radians}$$

---

## 4.3 Solved Numerical Problems - Module 4

### Problem 4.1: CT Ratio and Phase Angle Error Calculation
A $1000/5\text{ A}, 50\text{ Hz}$ Current Transformer has a single turn primary. The secondary burden is a non-inductive resistance of $1.0\,\Omega$. The magnetizing current component is $10\text{ A}$ and the core-loss component is $5\text{ A}$. Calculate:
1. Actual transformation ratio $R$.
2. Percentage ratio error.
3. Phase angle error $\theta$ in degrees.

**Solution**:
$$\text{Given: } I_p = 1000\text{ A}, \quad I_s = 5\text{ A}, \quad N = \frac{N_s}{N_p} = \frac{1000}{5} = 200$$
$$I_m = 10\text{ A}, \quad I_w = 5\text{ A}$$
Since secondary burden is non-inductive ($R_e = 1.0\,\Omega, X_e = 0$), $\delta = 0^\circ \implies \cos\delta = 1.0, \sin\delta = 0$.

1. Actual Transformation Ratio $R$:
   $$R \approx N + \frac{I_w \cos\delta + I_m \sin\delta}{I_s} = 200 + \frac{5(1) + 10(0)}{5} = 200 + \frac{5}{5} = 201.0$$

2. Percentage Ratio Error:
   $$\text{\% Ratio Error} = \frac{K_n - R}{R} \times 100\% = \frac{200 - 201}{201} \times 100\% = -\frac{1}{201} \times 100\% \approx -0.4975\%$$

3. Phase Angle Error ($\theta$):
   $$\theta = \frac{I_m \cos\delta - I_w \sin\delta}{N I_s} = \frac{10(1) - 5(0)}{200 \times 5} = \frac{10}{1000} = 0.01\text{ rad}$$
   $$\theta = 0.01 \times \left(\frac{180}{\pi}\right) \approx 0.573^\circ = 34.38'$$

---

# Module 5: Electronic Instruments & Transducers

## 5.1 Digital Voltmeters (DVM)

### 5.1.1 Dual-Slope Integrating DVM
Dual-slope DVMs offer exceptional noise rejection (especially $50/60\text{ Hz}$ line noise) and high linearity.

```
                    DUAL-SLOPE DVM ARCHITECTURE
    Vin o----+
             |   +---+   Integrator   +---+  Comparator +---+
    Vref o---+-->|S1 |-----[R]--------|   |------------>|   |---> Control Logic
             |   +---+        |      -|(Op)|           |+  |     & Counter
             |              ==== C    |Amp|            |   |
             |                |      +|   |            +---+
            GND              GND      +---+
```

#### Dual-Slope Timing Waveform
```
         Integrator Output Voltage V_out
                 ^
                 |           Peak V_out = -(Vin * T1) / (R*C)
                 |               /\
                 |              /  \   De-integration Phase
                 | Integration /    \  Slope = +Vref / (R*C)
                 |   Phase    /      \
                 |  (Fixed   /        \
                 |   T1)    /          \
                 +---------+------------+-------------> Time (t)
                         t=0           t=T1          t=T1+T2
```

- **Phase 1 (Run-up / Integration)**: Input voltage $V_{in}$ connected for fixed time $T_1$ (or fixed count $N_1$):
  $$V_{peak} = -\frac{1}{RC} \int_0^{T_1} V_{in} dt = -\frac{V_{in} T_1}{RC}$$

- **Phase 2 (Run-down / De-integration)**: Reference voltage $-V_{ref}$ connected until integrator output reaches $0\text{ V}$ at time $T_2$ (count $N_2$):
  $$\Delta V = \frac{V_{ref} T_2}{RC}$$

Setting $|V_{peak}| = \Delta V$:
$$\frac{V_{in} T_1}{RC} = \frac{V_{ref} T_2}{RC} \implies V_{in} = V_{ref} \left( \frac{T_2}{T_1} \right) = V_{ref} \left( \frac{N_2}{N_1} \right)$$

> **Key Advantage**: $V_{in}$ is completely independent of integrator component values $R$ and $C$ as well as clock frequency $f_{clk}$!

---

## 5.2 Cathode Ray Oscilloscope (CRO)

### 5.2.1 Internal Architecture

```
                             CRO BLOCK DIAGRAM
   [Electron Gun] ---> [Pre-Amp] ---> [Delay Line] ---> [Y-Deflection Plates]
     (Heater, Cathode,                                          |
      Control Grid,                                             v
      Focus/Accel Anodes)                                [Fluorescent Screen]
                                                                ^
   [Trigger Circuit] -> [Time Base Gen] -> [X-Amp] ----> [X-Deflection Plates]
```

1. **Electrostatic Deflection Factor ($S_d$)**:
   $$D = \frac{L \cdot l \cdot V_d}{2 \cdot d \cdot V_a} \implies S_d = \frac{V_d}{D} = \frac{2 d V_a}{L l} \quad [\text{V/m}]$$
   where $L =$ distance to screen, $l =$ plate length, $d =$ plate separation, $V_a =$ accelerating voltage, $V_d =$ deflecting voltage.

---

### 5.2.2 Lissajous Patterns
When sinusoidal signals $x(t) = V_x \sin(\omega_x t)$ and $y(t) = V_y \sin(\omega_y t + \phi)$ are applied simultaneously to X and Y deflection plates:

```
                  LISSAJOUS FIGURES FOR VARIOUS PHASE ANGLES
    phi = 0 deg       phi = 45 deg       phi = 90 deg       phi = 180 deg
        /                 (O)                 O                 \
       /                 /   \               / \                 \
      /                 (     )             (   )                 \
     /                   \   /               \ /                   \
    /                     (O)                 O                     \
```

Phase angle calculation from vertical intercept $Y_1$ and maximum height $Y_2$:
$$\sin\phi = \frac{Y_1}{Y_2} \implies \phi = \sin^{-1}\left(\frac{Y_1}{Y_2}\right)$$

---

## 5.3 Transducers & Sensors

### 5.3.1 Strain Gauge & Gauge Factor Derivation
A strain gauge converts mechanical displacement/strain into resistance change.

```
                      BONDED FOIL STRAIN GAUGE
                    +-----------------------------+
                    |  ===== Grid Filament =====  |
                    |  |   +---------------+   |  |
               ----->==|===|===============|===|==<----- Lead Wires
                    |  +---+               +---+  |
                    +-----------------------------+
```

Let wire have length $L$, diameter $D$, area $A = \frac{\pi}{4} D^2$, resistivity $\rho$.
Resistance $R = \frac{\rho L}{A}$.
Taking natural logarithm on both sides:
$$\ln R = \ln\rho + \ln L - \ln A = \ln\rho + \ln L - \ln\left(\frac{\pi}{4} D^2\right) = \ln\rho + \ln L - 2\ln D$$

Differentiating both sides:
$$\frac{dR}{R} = \frac{d\rho}{\rho} + \frac{dL}{L} - 2 \frac{dD}{D}$$

Dividing by axial strain $\epsilon = \frac{dL}{L}$:
$$\text{Gauge Factor (GF)} = \frac{dR / R}{dL / L} = 1 - 2 \left(\frac{dD / D}{dL / L}\right) + \frac{d\rho / \rho}{dL / L}$$

Since Poisson's ratio $\nu = -\frac{dD / D}{dL / L}$:

$$\text{Gauge Factor (GF)} = 1 + 2\nu + \frac{\Delta\rho / \rho}{\epsilon}$$

For metallic strain gauges, piezoresistive effect $\frac{\Delta\rho/\rho}{\epsilon} \approx 0$, and $\nu \approx 0.3$:
$$\text{GF} \approx 1 + 2(0.3) = 1.6 \text{ to } 2.0$$

---

### 5.3.2 Linear Variable Differential Transformer (LVDT)
LVDT is an inductive transducer for non-contact linear displacement measurement.

```
                         LVDT CIRCUIT SCHEMATIC
                         Secondary S1
                       +--------------+
                       |              |
                       +-------+------+
                               |
     Primary AC Input          |========[ Soft Iron Core ]=====> Displacement (x)
     (Vs * sin wt)             |
                       +-------+------+
                       |              |
                       +--------------+
                         Secondary S2  (Connected in Series Opposition)
```

- Differential Output Voltage:
  $$V_{out} = V_{S1} - V_{S2}$$

```
                LVDT CHARACTERISTIC TRANSFER CURVE
           Vout ^
                |         Phase 0°                 Phase 180°
                |            /                        \
                |           /                          \
                |          /                            \
                |         /                              \
   -------------+--------+--------------------------------+--------> Core Position (x)
                |       Null
                |     Position
```

---

### 5.3.3 Temperature Sensors: RTD, Thermistor, Thermocouple

```
+-----------------------------------------------------------------------------------------------+
| Feature       | RTD (Pt-100)              | Thermistor (NTC)          | Thermocouple          |
+---------------+---------------------------+---------------------------+-----------------------+
| Principle     | Resistance increases      | Semiconductor resistance  | Seebeck Effect        |
|               | linearly with temperature | decreases exponentially   | (Thermal EMF)         |
+---------------+---------------------------+---------------------------+-----------------------+
| Equation      | $R_T = R_0(1 + \alpha T)$ | $R_T = R_0 e^{\beta(1/T - 1/T_0)}$ | $E = a T + b T^2$     |
+---------------+---------------------------+---------------------------+-----------------------+
| Temperature   | $-200^\circ\text{C}$ to   | $-80^\circ\text{C}$ to    | $-200^\circ\text{C}$ to|
| Range         | $+850^\circ\text{C}$      | $+300^\circ\text{C}$      | $+1800^\circ\text{C}$ |
+---------------+---------------------------+---------------------------+-----------------------+
| Sensitivity   | Moderate ($0.385\,\Omega/\text{}^\circ\text{C}$) | Very High ($-5\%/\text{}^\circ\text{C}$) | Low ($10-40\,\mu\text{V}/\text{}^\circ\text{C}$) |
+---------------+---------------------------+---------------------------+-----------------------+
| Linearity     | Highly Linear             | Non-linear                | Fairly Linear         |
+-----------------------------------------------------------------------------------------------+
```

#### RTD 3-Wire Compensation Circuit
```
                   3-WIRE RTD BRIDGE CONNECTION
                             A
                            / \
                           /   \
                         R1/     \R2
                          /   D   \
                        B +---[=]---+ C
                          \         /
                        R3 \       / Lead Wire 1
                            \     /  Lead Wire 2
                             \   /   +-------[ RTD Pt100 ]
                              \ /    |
                               D-----+ Lead Wire 3
```

---

### 5.3.4 Piezoelectric & Hall Effect Transducers

#### 1. Piezoelectric Transducer
Generates electric charge $q$ when subjected to mechanical force $F$:
$$q = d \cdot F$$
where $d$ is piezoelectric charge coefficient ($\text{C/N}$).

Voltage Output:
$$V_o = \frac{q}{C_p} = \frac{d \cdot F}{C_p} = g \cdot t \cdot P$$
where $g$ is voltage sensitivity coefficient ($\text{V}\cdot\text{m/N}$), $t$ is crystal thickness, $P$ is pressure.

#### 2. Hall Effect Transducer
When a current-carrying conductor ($I$) is placed in a perpendicular magnetic field ($B$), a transverse potential difference (Hall Voltage $V_H$) is produced across opposite edges:

```
                    HALL EFFECT TRANSDUCER GEOMETRY
                          Magnetic Field B (z-axis)
                                 ^
                                 |
                     +-----------+-----------+
                    /                       /|
                   /       Conductor       / |
                  +-----------------------+  |
     Current I -->|  W                    |  +----> Hall Voltage VH (y-axis)
     (x-axis)     |  |         Thickness t| /
                  +--+--------------------+/
```

$$V_H = \frac{R_H \cdot I \cdot B}{t}$$
where $R_H = \frac{1}{n e}$ is the **Hall Coefficient**.

---

## 5.4 Solved Numerical Problems - Module 5

### Problem 5.1: Dual-Slope DVM Resolution Calculation
A 4½ digit Dual-Slope DVM has a reference voltage of $10.000\text{ V}$ and a clock frequency of $100\text{ kHz}$. The integration counter capacity is $20,000$ counts ($T_1$). If an input voltage of $4.321\text{ V}$ is applied, calculate:
1. Time $T_1$.
2. De-integration count $N_2$ and time $T_2$.

**Solution**:
1. Integration Time $T_1$:
   $$T_1 = \frac{N_1}{f_{clk}} = \frac{20000}{100 \times 10^3\text{ Hz}} = 0.20\text{ s} = 200\text{ ms}$$

2. Count $N_2$ and Time $T_2$:
   $$V_{in} = V_{ref} \left(\frac{N_2}{N_1}\right) \implies N_2 = N_1 \left(\frac{V_{in}}{V_{ref}}\right)$$
   $$N_2 = 20000 \times \left(\frac{4.321\text{ V}}{10.000\text{ V}}\right) = 20000 \times 0.4321 = 8642\text{ counts}$$
   $$T_2 = \frac{N_2}{f_{clk}} = \frac{8642}{100 \times 10^3} = 0.08642\text{ s} = 86.42\text{ ms}$$

---

### Problem 5.2: Strain Gauge Stress Derivation
A resistance strain gauge with gauge factor $\text{GF} = 2.0$ and unstrained resistance $R = 120.0\,\Omega$ is bonded to a steel beam with Young's modulus $E = 200\text{ GPa}$. Upon application of load, the resistance changes by $\Delta R = 0.24\,\Omega$. Calculate:
1. The strain $\epsilon$.
2. The stress $\sigma$ induced in the steel beam.

**Solution**:
1. Strain $\epsilon$:
   $$\text{GF} = \frac{\Delta R / R}{\epsilon} \implies \epsilon = \frac{\Delta R / R}{\text{GF}}$$
   $$\epsilon = \frac{0.24 / 120.0}{2.0} = \frac{0.002}{2.0} = 0.001 = 1000\,\mu\text{strain}$$

2. Stress $\sigma$:
   $$\sigma = E \times \epsilon = (200 \times 10^9\text{ Pa}) \times 10^{-3} = 200 \times 10^6\text{ Pa} = 200\text{ MPa}$$

---

### Summary Checklist of Solved Equations
1. Limiting Error: $\delta A = \text{Class} \times A_{FSD}$
2. RSS Uncertainty: $w_R = \sqrt{\sum (\frac{\partial R}{\partial x_i} w_{x_i})^2}$
3. PMMC Deflection: $\theta = \frac{NBA}{C} I$
4. MI Torque: $T_d = \frac{1}{2} I^2 \frac{dL}{d\theta}$
5. Dynamometer Power: $\theta = \left(\frac{1}{C R_p} \frac{dM}{d\theta}\right) P$
6. Shunt Resistor: $R_{sh} = \frac{R_m}{m-1}$
7. Multiplier Resistor: $R_{se} = R_m(m-1)$
8. Kelvin Double Bridge: $R_x = \frac{P}{Q} R_s$
9. Maxwell Bridge: $L_x = R_2 R_3 C_4, R_x = \frac{R_2 R_3}{R_4}$
10. Schering Bridge: $C_x = C_2 \frac{R_4}{R_3}, \tan\delta = \omega C_4 R_4$
11. CT Ratio Error: $R \approx N + \frac{I_w \cos\delta + I_m \sin\delta}{I_s}$
12. Dual-Slope DVM: $V_{in} = V_{ref} \frac{N_2}{N_1}$
13. Strain Gauge: $\text{GF} = 1 + 2\nu + \frac{\Delta\rho/\rho}{\epsilon}$
14. Hall Effect: $V_H = \frac{R_H I B}{t}$
