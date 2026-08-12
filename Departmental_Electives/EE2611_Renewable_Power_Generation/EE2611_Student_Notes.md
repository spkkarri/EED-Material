# EE2611: Renewable Power Generation — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE2611  
**Course Title:** Renewable Power Generation  
**Target Audience:** Undergraduate Electrical Engineering Students  
**Prerequisites:** Basic Electrical Circuits (EE1011), Power System Generation & Transmission (EE2031), AC Rotating Machines (EE2051), Power Electronics (EE3011).

---

# Module 1: Solar Photovoltaic Energy & Physics

## 1.1 Solar Radiation & Semiconductor Physics

### 1.1.1 Solar Radiation Geometry
The solar irradiance reaching the upper atmosphere is the solar constant $S_0 \approx 1367\text{ W/m}^2$. Attenuation by the atmosphere yields Air Mass ($AM$):
$$AM = \frac{1}{\cos\theta_z}$$
where $\theta_z$ is the solar zenith angle. Standard Test Conditions (STC) define $AM1.5$ ($1000\text{ W/m}^2$, $25^\circ\text{C}$).

### 1.1.2 Semiconductor p-n Junction PV Physics & Equivalent Circuit
When photons with energy $h\nu \ge E_g$ (bandgap energy) strike a p-n junction, electron-hole pairs are generated. 

```
                       IL (Photocurrent)
                          +------>----+
                          |           |
                        +---+       +---+
                        |   |       |   |  ID (Diode)
                  (IL) (O)  |       | \ |
                        |   |       |---/
                        +---+       +---+
                          |           |
                          +-----+-----+
                                |
                               / \ Rsh (Shunt Resistor)
                               \ /
                                |
                                +---\/\/\--- (Rs Series Resistor) ---> (+) V_terminal
                                |
                                +------------------------------------> (-)
```

The single-diode characteristic I-V equation of a solar cell is:
$$I = I_{ph} - I_0 \left[ \exp\left( \frac{q(V + I R_s)}{A k_B T} \right) - 1 \right] - \frac{V + I R_s}{R_{sh}}$$

where:
- $I_{ph}$: Photocurrent proportional to solar irradiance $G$ ($A$).
- $I_0$: Diode reverse saturation current ($A$).
- $q$: Electron charge ($1.602 \times 10^{-19}\text{ C}$).
- $k_B$: Boltzmann constant ($1.381 \times 10^{-23}\text{ J/K}$).
- $T$: Absolute temperature ($K$).
- $A$: Diode ideality factor ($1 \le A \le 2$).
- $R_s, R_{sh}$: Series and shunt parasitic resistances ($\Omega$).

### 1.1.3 Open-Circuit Voltage ($V_{oc}$) and Short-Circuit Current ($I_{sc}$)
Assuming $R_s \to 0$ and $R_{sh} \to \infty$:
1. **Short-Circuit Current:** $I_{sc} \approx I_{ph}$
2. **Open-Circuit Voltage:** Setting $I = 0$:
   $$0 = I_{ph} - I_0 \left[ \exp\left( \frac{q V_{oc}}{A k_B T} \right) - 1 \right] \implies V_{oc} = \frac{A k_B T}{q} \ln\left( \frac{I_{ph}}{I_0} + 1 \right)$$

### 1.1.4 Fill Factor (FF) & Maximum Power Point (MPP)
The Maximum Power Point occurs where $\frac{dP}{dV} = 0$:
$$P_{max} = V_{mpp} I_{mpp}$$
The Fill Factor ($FF$) measures cell quality:
$$FF = \frac{V_{mpp} I_{mpp}}{V_{oc} I_{sc}}$$
Overall PV conversion efficiency $\eta$:
$$\eta = \frac{P_{max}}{P_{in}} = \frac{V_{mpp} I_{mpp}}{G \cdot A_{cell}} = \frac{FF \cdot V_{oc} \cdot I_{sc}}{G \cdot A_{cell}}$$

---

## 1.2 Maximum Power Point Tracking (MPPT) Algorithms

### 1.2.1 Perturb & Observe (P&O) Algorithm
Performs periodic perturbations $\Delta V$ on PV terminal voltage and evaluates resulting change in power $\Delta P$:

$$\frac{dP}{dV} = \frac{d(V \cdot I)}{dV} = I + V \frac{dI}{dV}$$

- If $\frac{\Delta P}{\Delta V} > 0$: Operating point is to the left of MPP ($\implies$ increase $V$).
- If $\frac{\Delta P}{\Delta V} < 0$: Operating point is to the right of MPP ($\implies$ decrease $V$).

### 1.2.2 Incremental Conductance (IncCond) Algorithm
Derived by setting $\frac{dP}{dV} = 0$:
$$I + V \frac{dI}{dV} = 0 \implies \frac{dI}{dV} = -\frac{I}{V}$$

```
                          At MPP:   dI/dV = -I/V
                  Left of MPP:   dI/dV > -I/V  (Increase V)
                 Right of MPP:   dI/dV < -I/V  (Decrease V)
```

---

## 1.3 Solved Numerical Problems

### Numerical 1.1: Solar Cell Characteristic & Fill Factor
**Problem Statement:** A silicon PV module operating at STC ($25^\circ\text{C}$, $1000\text{ W/m}^2$) has $I_{ph} = 8.5\text{ A}$, $I_0 = 1 \times 10^{-9}\text{ A}$, ideality factor $A = 1.2$, and $R_s = 0, R_{sh} = \infty$.
1. Calculate the open-circuit voltage $V_{oc}$.
2. If $V_{mpp} = 0.52\text{ V}$ per cell and $I_{mpp} = 7.9\text{ A}$, calculate $P_{max}$ and Fill Factor $FF$.

**Solution:**
1. **Thermal Voltage $V_t$:**
   $$V_t = \frac{k_B T}{q} = \frac{1.3806 \times 10^{-23} \times (273.15 + 25)}{1.602 \times 10^{-19}} = \frac{4.116 \times 10^{-21}}{1.602 \times 10^{-19}} = 0.02569\text{ V} = 25.69\text{ mV}$$

2. **Open-Circuit Voltage $V_{oc}$:**
   $$V_{oc} = A V_t \ln\left( \frac{I_{ph}}{I_0} + 1 \right) = (1.2)(0.02569) \ln\left( \frac{8.5}{10^{-9}} + 1 \right)$$
   $$\ln(8.5 \times 10^9) = 22.8625$$
   $$V_{oc} = 0.03083 \times 22.8625 = 0.7048\text{ V}$$

3. **Maximum Power $P_{max}$ & Fill Factor $FF$:**
   $$P_{max} = 0.52\text{ V} \times 7.9\text{ A} = 4.108\text{ W}$$
   $$P_{ideal} = V_{oc} I_{sc} = 0.7048\text{ V} \times 8.5\text{ A} = 5.9908\text{ W}$$
   $$FF = \frac{P_{max}}{V_{oc} I_{sc}} = \frac{4.108}{5.9908} = 0.6857 \text{ (or 68.57\%)}$$

---

# Module 2: Wind Energy Systems & Aerodynamics

## 2.1 First-Principles Aerodynamics & Betz Limit Derivation

### 2.1.1 Kinetic Energy of Wind
The kinetic energy $E_k$ of air mass $m$ moving at speed $v$ is:
$$E_k = \frac{1}{2} m v^2$$
Mass flow rate through rotor swept area $A = \pi R^2$ with air density $\rho \approx 1.225\text{ kg/m}^3$:
$$\dot{m} = \frac{dm}{dt} = \rho A v$$
Total unconstrained wind power $P_{wind}$:
$$P_{wind} = \frac{1}{2} \dot{m} v^2 = \frac{1}{2} \rho A v^3$$

### 2.1.2 Complete First-Principles Derivation of the Betz Limit ($C_{p,max} = \frac{16}{27} \approx 59.3\%$)
Consider an actuator disk rotor placed in an incompressible, steady airflow tube:
- Upstream wind speed: $v_1$
- Rotor disk wind speed: $v$
- Downstream wake speed: $v_2$

```
          Upstream (v1, A1)      Rotor Disk (v, A)       Wake Downstream (v2, A2)
        ------------------>          | | | |                ------------------>
                                     | | | |
```

1. **Continuity Equation (Mass Conservation):**
   $$\dot{m} = \rho A_1 v_1 = \rho A v = \rho A_2 v_2$$

2. **Thrust Force from Conservation of Momentum:**
   $$F = \dot{m} (v_1 - v_2) = \rho A v (v_1 - v_2)$$

3. **Thrust Force from Bernoulli's Theorem:**
   Upstream of rotor: $p_1 + \frac{1}{2}\rho v_1^2 = p_{u} + \frac{1}{2}\rho v^2$  
   Downstream of rotor: $p_{d} + \frac{1}{2}\rho v^2 = p_2 + \frac{1}{2}\rho v_2^2$  
   Since far upstream and downstream static pressures are equal ($p_1 = p_2$):
   $$\Delta p = p_u - p_d = \frac{1}{2} \rho (v_1^2 - v_2^2)$$
   Thrust force $F = \Delta p \cdot A$:
   $$F = \frac{1}{2} \rho A (v_1^2 - v_2^2)$$

4. **Equating Momentum and Bernoulli Thrusts:**
   $$\rho A v (v_1 - v_2) = \frac{1}{2} \rho A (v_1^2 - v_2^2) = \frac{1}{2} \rho A (v_1 - v_2)(v_1 + v_2)$$
   Canceling $\rho A (v_1 - v_2)$:
   $$v = \frac{v_1 + v_2}{2}$$
   *(The wind speed at the rotor plane is the arithmetic average of upstream and downstream speeds).*

5. **Extracted Mechanical Power $P_{mech}$:**
   $$P_{mech} = F \cdot v = \left[ \rho A \left( \frac{v_1 + v_2}{2} \right) (v_1 - v_2) \right] \left( \frac{v_1 + v_2}{2} \right) = \frac{1}{4} \rho A (v_1^2 - v_2^2)(v_1 + v_2)$$

6. **Power Coefficient $C_p$:**
   $$C_p = \frac{P_{mech}}{P_{wind}} = \frac{\frac{1}{4} \rho A (v_1^2 - v_2^2)(v_1 + v_2)}{\frac{1}{2} \rho A v_1^3} = \frac{1}{2} \left( 1 - \frac{v_2^2}{v_1^2} \right) \left( 1 + \frac{v_2}{v_1} \right)$$
   Let $b = \frac{v_2}{v_1}$ (speed ratio):
   $$C_p(b) = \frac{1}{2} (1 - b^2)(1 + b) = \frac{1}{2} (1 + b - b^2 - b^3)$$

7. **Maximizing $C_p(b)$:**
   $$\frac{dC_p}{db} = \frac{1}{2} (1 - 2b - 3b^2) = 0 \implies 3b^2 + 2b - 1 = 0$$
   Factoring: $(3b - 1)(b + 1) = 0 \implies b = \frac{1}{3} \quad (v_2 = \frac{1}{3} v_1)$$

8. **Evaluating Maximum $C_{p,max}$:**
   $$C_{p,max} = \frac{1}{2} \left( 1 - \left(\frac{1}{3}\right)^2 \right) \left( 1 + \frac{1}{3} \right) = \frac{1}{2} \left( \frac{8}{9} \right) \left( \frac{4}{3} \right) = \frac{16}{27} \approx 0.5926 \quad \blacksquare$$

---

## 2.2 Solved Numerical Problems

### Numerical 2.1: Wind Turbine Power & Betz Limit
**Problem Statement:** A 3-blade wind turbine has a rotor diameter $D = 80\text{ m}$. Air density $\rho = 1.225\text{ kg/m}^3$.
1. Calculate the wind power passing through the rotor area at $v_1 = 12\text{ m/s}$.
2. Determine maximum theoretical extractable mechanical power using the Betz Limit.
3. If actual $C_p = 0.42$ and generator efficiency $\eta_g = 94\%$, calculate electric power output.

**Solution:**
1. **Swept Area $A$ & Wind Power $P_{wind}$:**
   $$A = \frac{\pi D^2}{4} = \frac{\pi (80)^2}{4} = 5026.55\text{ m}^2$$
   $$P_{wind} = \frac{1}{2} \rho A v_1^3 = \frac{1}{2} (1.225) (5026.55) (12)^3 = 0.6125 \times 5026.55 \times 1728 = 5,320,086\text{ W} = 5.320\text{ MW}$$

2. **Betz Limit Maximum Power $P_{Betz}$:**
   $$P_{Betz} = \frac{16}{27} \times 5.320\text{ MW} = 0.59259 \times 5.3201\text{ MW} = 3.1527\text{ MW}$$

3. **Actual Electrical Power Output $P_{elec}$:**
   $$P_{elec} = P_{wind} \times C_p \times \eta_g = 5.3201\text{ MW} \times 0.42 \times 0.94 = 2.0998\text{ MW}$$

---

# Module 3: Biomass, Hydro, and Emerging Renewable Technologies

## 3.1 Small Hydro Power Physics
Hydraulic power available from head $H$ (m) and volumetric flow rate $Q$ ($\text{m}^3\text{/s}$):
$$P_{hydro} = \rho_w g Q H \cdot \eta_{overall}$$
where $\rho_w = 1000\text{ kg/m}^3$ and $g = 9.81\text{ m/s}^2$.

---

# Module 4: Renewable Integration & Microgrids

## 4.1 Droop Control Strategy for Distributed Generators (DGs)

```
        Frequency Droop:  f - f_0 = -m_p (P - P_0)
         Voltage Droop:   V - V_0 = -n_q (Q - Q_0)
```

Active power sharing between parallel inverters:
$$f = f_0 - m_p P$$
$$V = V_0 - n_q Q$$
where $m_p, n_q$ are active and reactive droop gains.

---
