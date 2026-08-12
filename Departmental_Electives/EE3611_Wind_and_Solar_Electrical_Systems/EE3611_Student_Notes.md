# EE3611: Wind and Solar Electrical Systems — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE3611  
**Course Title:** Wind and Solar Electrical Systems  
**Target Audience:** Undergraduate Electrical Engineering Students  
**Prerequisites:** Power Electronics (EE3011), AC Rotating Machines (EE2051), Power System Analysis (EE2071), Renewable Power Generation (EE2611).

---

# Module 1: Advanced Solar PV Converters & Filter Design

## 1.1 DC-DC Converters with MPPT Dynamics

### 1.1.1 Boost Converter Design Equations
For continuous conduction mode (CCM):
$$V_{out} = \frac{V_{in}}{1 - D}$$
$$\Delta I_L = \frac{V_{in} D}{f_{sw} L}, \quad \Delta V_{out} = \frac{I_{out} D}{f_{sw} C_{out}}$$

### 1.1.2 Grid-Tied Inverter LCL Filter First-Principles Design

```
 Inverter Bridge     L1 (Inverter Side)     L2 (Grid Side)       Grid
  ---[V_inv]-----------\/\/\-------------------\/\/\------------- [V_grid]
                                    |
                                  +---+
                                  | C |  (Filter Capacitor)
                                  +---+
                                    |
                                  (GND)
```

The transfer function $H(s) = \frac{I_g(s)}{V_{inv}(s)}$ for an undamped LCL filter is:
$$H(s) = \frac{1}{s (L_1 + L_2) \left( 1 + s^2 \frac{L_1 L_2 C}{L_1 + L_2} \right)}$$

The resonant frequency $f_{res}$ is derived by finding the pole of $H(s)$:
$$\omega_{res} = \sqrt{\frac{L_1 + L_2}{L_1 L_2 C}} \implies f_{res} = \frac{1}{2\pi} \sqrt{\frac{L_1 + L_2}{L_1 L_2 C}} \quad \blacksquare$$

Design constraint to avoid control resonance:
$$10 f_g < f_{res} < \frac{1}{2} f_{sw}$$

---

# Module 2: Advanced Wind Generator Topologies & Vector Control

## 2.1 Decoupled d-q Vector Control of DFIG Rotor-Side Converter (RSC)

The stator flux vector $\boldsymbol{\lambda}_s$ is aligned with the synchronous $d$-axis ($\lambda_{sd} = \lambda_s, \lambda_{sq} = 0$).

```
             Stator Voltage Vector V_s  ---> aligned with q-axis
             Stator Flux Vector   \lambda_s ---> aligned with d-axis
```

Under stator-flux orientation:
1. **Stator Active Power $P_s$:**
   $$P_s = -\frac{3}{2} V_s \frac{L_m}{L_s} i_{rq}$$
   *(Active power $P_s$ is linearly controlled by the q-axis rotor current component $i_{rq}$).*

2. **Stator Reactive Power $Q_s$:**
   $$Q_s = \frac{3}{2} \frac{V_s^2}{\omega_s L_s} - \frac{3}{2} V_s \frac{L_m}{L_s} i_{rd}$$
   *(Reactive power $Q_s$ is linearly controlled by the d-axis rotor current component $i_{rd}$).*

This decouples electromagnetic torque generation from reactive grid support.

---

## 2.2 Solved Numerical Problems

### Numerical 2.1: LCL Filter Calculation for Grid-Connected Solar Inverter
**Problem Statement:** A $50\text{ kW}, 400\text{ V}$ (line-to-line RMS, 3-phase, $50\text{ Hz}$) grid-tied solar PV inverter operates at switching frequency $f_{sw} = 10\text{ kHz}$.
1. Calculate base impedance $Z_b$ and base capacitance $C_b$.
2. Design inverter-side inductor $L_1$ for a maximum current ripple $\Delta I_{L1} = 15\%$ of rated peak current.
3. Select filter capacitor $C = 0.05 C_b$ (5% reactive power allocation).
4. Calculate grid-side inductor $L_2 = 0.5 L_1$ and verify that resonant frequency $f_{res}$ satisfies $10 f_g < f_{res} < 0.5 f_{sw}$.

**Solution:**
1. **Base Parameters:**
   $$V_{ph} = \frac{400}{\sqrt{3}} = 230.94\text{ V}$$
   $$S_n = 50,000\text{ VA} \implies I_{n,rms} = \frac{50,000}{\sqrt{3} \times 400} = 72.17\text{ A}$$
   $$I_{peak} = \sqrt{2} \times 72.17 = 102.06\text{ A}$$
   $$Z_b = \frac{V_n^2}{S_n} = \frac{400^2}{50,000} = 3.20\text{ }\Omega$$
   $$\omega_g = 2\pi(50) = 314.16\text{ rad/s}$$
   $$C_b = \frac{1}{\omega_g Z_b} = \frac{1}{314.16 \times 3.20} = 9.947 \times 10^{-4}\text{ F} = 994.7\text{ }\mu\text{F}$$

2. **Inverter-side Inductor $L_1$:**
   Max ripple $\Delta I = 0.15 \times 102.06 = 15.31\text{ A}$.
   $$L_1 = \frac{V_{DC}}{6 f_{sw} \Delta I} \quad (\text{for } V_{DC} = 700\text{ V})$$
   $$L_1 = \frac{700}{6 \times 10,000 \times 15.31} = \frac{700}{918,600} = 7.62 \times 10^{-4}\text{ H} = 0.762\text{ mH}$$

3. **Capacitance $C$:**
   $$C = 0.05 \times C_b = 0.05 \times 994.7\text{ }\mu\text{F} = 49.74\text{ }\mu\text{F}$$

4. **Grid-side Inductor $L_2$ & Resonance Check:**
   $$L_2 = 0.5 \times L_1 = 0.381\text{ mH}$$
   $$f_{res} = \frac{1}{2\pi} \sqrt{\frac{L_1 + L_2}{L_1 L_2 C}} = \frac{1}{2\pi} \sqrt{\frac{(0.762 + 0.381)\times 10^{-3}}{(0.762 \times 10^{-3})(0.381 \times 10^{-3})(49.74 \times 10^{-6})}}$$
   $$f_{res} = \frac{1}{2\pi} \sqrt{\frac{1.143 \times 10^{-3}}{1.444 \times 10^{-11}}} = \frac{1}{2\pi} \sqrt{7.9155 \times 10^7} = \frac{8896.9}{6.2832} = 1415.9\text{ Hz}$$

   **Check bounds:**
   $$10 f_g = 500\text{ Hz}$$
   $$0.5 f_{sw} = 5000\text{ Hz}$$
   $$500\text{ Hz} < 1415.9\text{ Hz} < 5000\text{ Hz} \quad \text{(Valid Design!)} \quad \blacksquare$$

---

# Module 3: Microgrids, Hybrid Renewable Systems & Grid Integration

## 3.1 Islanding Detection Methods

1. **Passive Methods:** Monitor Over/Under Voltage (OUV), Over/Under Frequency (OUF), and Rate of Change of Frequency (ROCOF $df/dt$).
2. **Active Methods:** Active Frequency Drift (AFD), Sandia Frequency Shift (SFS), Slip Mode Phase Shift (SMS).

---

# Module 4: Power Quality, Control & Standards

## 4.1 Phase-Locked Loop (SRF-PLL) & Synchronous Reference Frame

```
 V_a, V_b, V_c ---> [Clarke abc -> \alpha\beta] ---> [Park \alpha\beta -> dq] ---> V_q ---> [PI Controller] ---> \omega ---> [Integrator] ---> \theta
                                                                                                  ^
                                                                                                  |  + \omega_0 (50Hz)
```

By locking $V_q = 0$, phase angle $\theta = \omega t$ tracks grid voltage vector perfectly.

---
