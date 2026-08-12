# EE3741: Switched Mode Power Supplies — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3741  
**Course Title:** Switched Mode Power Supplies (SMPS)  
**Target Audience:** Advanced Undergraduate & Graduate Electrical Engineering Students  
**Prerequisites:** Power Electronics (EE3011), Control Systems (EE2061)

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Analyze and design** isolated DC-DC converter topologies (Flyback, Forward, Push-Pull, Half-Bridge, Full-Bridge) with core reset mechanisms.
2. **Size high-frequency power magnetics** (inductors and transformers) using $A_p$ area-product and $K_g$ core geometry methods while mitigating skin/proximity losses.
3. **Derive small-signal transfer functions** via State-Space Averaging (SSA) and design Type-II / Type-III compensators for Voltage and Peak Current Mode Control.
4. **Evaluate soft-switching techniques** (ZVS and ZCS) and analyze resonant topologies (LLC, SRC, PRC).
5. **Architect Active Power Factor Correction (PFC)** boost converters and design input EMI filters for CISPR/FCC compliance.

---

# Unit 1: Isolated DC-DC Converter Topologies & Core Reset

## 1.1 Flyback Converter (Buck-Boost Derived)

The Flyback converter stores energy in a coupled inductor (flyback transformer) during switch ON time and transfers it to the output during switch OFF time:

```
  +---[ Switch S ]---+---------+
  |                  |         |
  |                 ---       + +
 V_in               ( ) N_1   ( ) N_2  ---> [ Diode D ] ---> + ---+--- Output V_o
  |                 ---       ---                            |    |
  |                  |         |                            [C]  [R]
  +------------------+---------+-----------------------------+----+---
```

### Derivation of Transfer Ratio (CCM):
During Switch ON ($0 < t \le D T_s$):
$$v_{L1} = V_{in} \implies \Delta I_{L1} = \frac{V_{in} D T_s}{L_m}$$

During Switch OFF ($D T_s < t \le T_s$):
$$v_{L1} = -\frac{N_1}{N_2} V_o \implies \Delta I_{L1} = -\frac{N_1}{N_2} V_o \frac{(1-D) T_s}{L_m}$$

Applying Volt-Second Balance:
$$V_{in} D T_s - \frac{N_1}{N_2} V_o (1-D) T_s = 0$$

$$V_o = V_{in} \left( \frac{N_2}{N_1} \right) \frac{D}{1-D}$$

---

## 1.2 Single-Switch Forward Converter & Demagnetizing Winding

Unlike the Flyback, the Forward converter transfers energy directly during switch ON time. A third demagnetizing winding ($N_3$) resets core flux during switch OFF time to prevent magnetic saturation:

```
  Volt-Second Balance for Transformer Magnetizing Inductance L_m:
  V_in D T_s = V_in (N_3 / N_1) t_reset  ==> t_reset = (N_1 / N_3) D T_s <= (1-D) T_s
  If N_1 = N_3, then D_max <= 0.5
```

---

# Unit 2: High-Frequency Power Magnetics Design

## 2.1 Area Product ($A_p$) Core Sizing Method

The Area Product $A_p$ combines core cross-sectional area $A_c$ and window area $W_a$:

$$A_p = A_c W_a = \frac{P_{in} \times 10^4}{K_w K_c f_s B_m \delta} \quad (\text{cm}^4)$$

where:
- $P_{in}$ = Input power (W).
- $K_w$ = Window utilization factor ($\approx 0.3 - 0.4$).
- $K_c$ = Core topology factor (e.g., $K_c = 1.0$ for forward, $K_c = 0.0005$ for inductor).
- $f_s$ = Switching frequency (Hz).
- $B_m$ = Peak flux density (T).
- $\delta$ = Current density ($\text{A/cm}^2$).

---

## 2.2 Solved Numerical Problem: High-Frequency Inductor Design

**Problem:** Design a Buck converter output filter inductor $L = 50\ \mu\text{H}$ operating at switching frequency $f_s = 100\text{ kHz}$.
Parameters:
- Peak current $I_{pk} = 10\text{ A}$, RMS current $I_{rms} = 8\text{ A}$.
- Maximum flux density $B_m = 0.25\text{ T}$.
- Window space factor $K_w = 0.4$, Current density $\delta = 400\text{ A/cm}^2 = 4 \times 10^6\text{ A/m}^2$.

Calculate:
1. The required Area Product $A_p$ in $\text{cm}^4$.
2. The number of turns $N$ if a core with $A_c = 1.2\text{ cm}^2 = 1.2 \times 10^{-4}\text{ m}^2$ is selected.

### Solution:

#### 1. Calculate Area Product ($A_p$):
Energy stored in inductor:
$$E = \frac{1}{2} L I_{pk}^2 = \frac{1}{2} (50 \times 10^{-6}) (10)^2 = 2500 \times 10^{-6}\text{ Joules} = 2.5\text{ mJ}$$

Using Area Product formula for inductors:
$$A_p = \frac{2 E \times 10^4}{B_m K_w \delta} = \frac{2 (2.5 \times 10^{-3}) \times 10^4}{0.25 \times 0.4 \times 400} = \frac{50}{40} = 1.25\text{ cm}^4$$

#### 2. Calculate Required Winding Turns ($N$):
Using Faraday's Law for peak energy storage:
$$L I_{pk} = N B_m A_c \implies N = \frac{L I_{pk}}{B_m A_c}$$
$$N = \frac{(50 \times 10^{-6}\text{ H}) \times 10\text{ A}}{0.25\text{ T} \times (1.2 \times 10^{-4}\text{ m}^2)} = \frac{500 \times 10^{-6}}{0.30 \times 10^{-4}} = \frac{0.000500}{0.000030} = 16.67 \implies \text{Take } N = 17\text{ turns}$$

---

# Unit 3: Small-Signal State-Space Averaging (SSA) & Controller Design

## 3.1 State-Space Averaging Derivation for Buck Converter

Consider a Buck converter with states $\mathbf{x} = [i_L, v_C]^T$:

```
  State 1 (Switch ON, 0 < t <= d T_s):    d x / dt = A_1 x + B_1 v_in
  State 2 (Switch OFF, d T_s < t <= T_s):  d x / dt = A_2 x + B_2 v_in
```

Weighted Average Matrices:
$$\mathbf{A} = d \mathbf{A}_1 + (1-d) \mathbf{A}_2$$
$$\mathbf{B} = d \mathbf{B}_1 + (1-d) \mathbf{B}_2$$

Perturbing variables around steady state ($\mathbf{x} = \mathbf{X} + \hat{\mathbf{x}}, d = D + \hat{d}$):

$$\frac{d \hat{\mathbf{x}}}{dt} = \mathbf{A} \hat{\mathbf{x}} + \left[ (\mathbf{A}_1 - \mathbf{A}_2)\mathbf{X} + (\mathbf{B}_1 - \mathbf{B}_2)V_{in} \right] \hat{d}$$

### Control-to-Output Transfer Function $G_{vd}(s) = \frac{\hat{v}_o(s)}{\hat{d}(s)}$:

$$G_{vd}(s) = \frac{V_{in}}{L C s^2 + \frac{L}{R} s + 1} = \frac{V_{in}}{\left( \frac{s}{\omega_0} \right)^2 + \frac{s}{Q \omega_0} + 1}$$

where $\omega_0 = \frac{1}{\sqrt{L C}}$ and quality factor $Q = R \sqrt{\frac{C}{L}}$.

```
  Gain (dB)
     ^
     |----+ (0 dB low frequency gain = 20 log10(V_in))
     |    \
     |     \  -40 dB/decade slope after resonant peak
     +---------------------------------------------> Frequency omega
```

---

# Unit 4: Soft-Switching Topologies & Resonant Converters

## 4.1 Zero Voltage Switching (ZVS) vs. Zero Current Switching (ZCS)

Hard switching suffers high switching losses $P_{sw} = \frac{1}{2} V_{DS} I_D (t_r + t_f) f_s$.

```
  [ Hard Switching ]                            [ ZVS Soft Switching ]
  Switch voltage and current overlap            Voltage drops to ZERO before
  producing high P_sw dissipation.               switch current begins to rise!
```

---

## 4.2 LLC Resonant Converter Voltage Gain Profile

The LLC converter operates with an inductor $L_r$, resonant capacitor $C_r$, and transformer magnetizing inductance $L_m$:

$$M(f_n) = \frac{V_o}{V_{in}/2} = \left| \frac{1}{\left( 1 + \frac{1}{k} - \frac{1}{k f_n^2} \right) + j Q_e \left( f_n - \frac{1}{f_n} \right)} \right|$$

where $k = \frac{L_m}{L_r}$, $f_n = \frac{f_s}{f_r}$, and $f_r = \frac{1}{2\pi\sqrt{L_r C_r}}$.

```
  Gain M(f_n)
       ^
   1.5 |      .---.  (ZVS Region: Frequency higher than resonant peak)
   1.0 |----'       `----.
       |                  \
       +-------------------------> Normalized Frequency f_n
```

---

# Unit 5: Active Power Factor Correction (PFC) & EMI Filtering

## 5.1 Boost PFC Rectifier Topology

An active Boost PFC converter forces input AC line current $i_{in}(t)$ to track input voltage $v_{in}(t)$ in phase:

$$i_{in}(t) = I_m \sin(\omega t) \implies \text{Power Factor } \cos\phi \approx 0.999, \quad THD_I < 3\%$$

```
  AC Line ----> [ Diode Bridge ] ----> [ Boost Inductor L ] ----> [ Diode D ] ----> DC Bus V_o
                                                |
                                          [ Switch S ] (Controlled via Multiplier)
```

---

## Comparison Table of Isolated SMPS Topologies

| Topology | Power Range | Primary Switches | Transformer Core Utilization | Max Duty Cycle ($D_{max}$) |
| :--- | :--- | :--- | :--- | :--- |
| **Flyback** | $< 150\text{ W}$ | 1 | Unidirectional (1 Quadrant) | $< 0.50$ |
| **Forward** | $100 - 300\text{ W}$ | 1 | Unidirectional (with reset) | $< 0.50$ |
| **Push-Pull** | $200 - 1000\text{ W}$ | 2 | Bidirectional (2 Quadrants) | $< 0.80$ |
| **Half-Bridge** | $200 - 500\text{ W}$ | 2 | Bidirectional (2 Quadrants) | $< 0.80$ |
| **Full-Bridge** | $> 500\text{ W} - \text{kWs}$| 4 | Bidirectional (4 Quadrants) | $< 0.90$ |
