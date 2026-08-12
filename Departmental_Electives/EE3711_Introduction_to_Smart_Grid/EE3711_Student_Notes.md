# EE3711: Introduction to Smart Grid — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3711  
**Course Title:** Introduction to Smart Grid  
**Target Audience:** Advanced Undergraduate Electrical Engineering Students  
**Prerequisites:** Power System Generation & Transmission (EE2031), Power Systems Analysis (EE2071)

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Differentiate** legacy centralized power systems from modernized, bidirectional, cyber-physical Smart Grids using the NIST conceptual framework.
2. **Analyze Advanced Metering Infrastructure (AMI)** and Wide Area Measurement Systems (WAMS) operating via Synchrophasors (PMUs).
3. **Apply IEC 61850 protocol standards** including GOOSE (Generic Object Oriented Substation Events) and Sampled Values (SV) for substation automation.
4. **Formulate Demand Response (DR) optimization models** under Time-of-Use (TOU) and Real-Time Pricing (RTP) economic incentives.
5. **Derive droop control dynamics ($P-f$ and $Q-V$)** for microgrid power sharing in grid-connected and islanded modes.

---

# Unit 1: Smart Grid Architecture & Cyber-Physical Infrastructure

## 1.1 NIST Smart Grid Conceptual Model

The National Institute of Standards and Technology (NIST) defines seven domains in the smart grid conceptual framework:

```
  +-------------------+        +-------------------+        +-------------------+
  |   Customers       |<------>|   Distribution    |<------>|   Transmission    |
  +-------------------+        +-------------------+        +-------------------+
            ^                            ^                            ^
            |                            |                            |
            v                            v                            v
  +-------------------+        +-------------------+        +-------------------+
  |   Operations      |<------>|   Service Provider|<------>|   Generation      |
  +-------------------+        +-------------------+        +-------------------+
                                         ^
                                         |
                                         v
                               +-------------------+
                               |    Markets        |
                               +-------------------+
```

---

## 1.2 Wide Area Measurement Systems (WAMS) & Phasor Measurement Units (PMUs)

A PMU measures voltage and current phasors synchronized to Coordinated Universal Time (UTC) via Global Positioning System (GPS) 1-second pulse signals.

### Mathematical Representation of Synchrophasors
A sinusoidal signal $x(t) = X_m \cos(\omega t + \phi)$ is represented as a synchrophasor $\mathbf{X}$:

$$\mathbf{X} = \frac{X_m}{\sqrt{2}} e^{j \phi} = X_{\text{rms}} \left( \cos\phi + j \sin\phi \right)$$

Timestamped reporting occurs at rates of 30 to 60 frames per second (compared to traditional SCADA polling every 2–4 seconds).

```
  AC Voltage/Current Waveform ----> [ Anti-Aliasing Filter ] ----> [ ADC ] ----> [ Discrete Fourier Transform (DFT) ]
                                                                                   ^
  GPS Receiver (1 pps UTC) --------------------------------------------------------+
                                                                                   |
                                                                                   v
                                                                       Timestamped Synchrophasor (X_rms, phi, t)
```

---

# Unit 2: Substation Automation & IEC 61850 Standard

## 2.1 IEC 61850 Communication Architecture

IEC 61850 replaces copper hardwiring in substations with fiber-optic Ethernet communication across three levels:

1. **Station Level:** Human Machine Interface (HMI), SCADA gateway.
2. **Bay Level:** Intelligent Electronic Devices (IEDs), Protection relays.
3. **Process Level:** Instrument Transformers (CTs/PTs), Merging Units (MUs), Switchgear.

```
  [ Station Level ] <--- Station Bus (Ethernet 100 Mbps) ---> [ HMI / SCADA Gateway ]
          ^
          |
  [ Bay Level ]     <--- Process Bus (GOOSE / SV) ----------> [ IEDs / Protection Relays ]
          ^
          |
  [ Process Level ] <----------------------------------------> [ Merging Units / Optical CTs ]
```

### Protocol Types:
- **GOOSE (Generic Object Oriented Substation Events):** High-speed peer-to-peer trip signals ($\le 4\text{ ms}$).
- **SV (Sampled Values):** High-speed digitized analog voltage/current samples ($\le 2\text{ ms}$).

---

# Unit 3: Demand Side Management (DSM) & Pricing Mechanisms

## 3.1 Mathematical Formulation of Demand Response

Consider a consumer with hourly load power consumption $P(h)$ for $h \in \{1, 2, \dots, 24\}$.
Consumer utility function $U(P(h))$ represents satisfaction derived from consuming power $P(h)$:

$$U(P(h)) = \omega_h P(h) - \frac{\alpha}{2} [P(h)]^2$$

Under hourly price $c(h)$, the consumer maximizes net welfare:

$$\max_{P(h)} \left[ \sum_{h=1}^{24} \left( U(P(h)) - c(h) P(h) \right) \right]$$

Setting derivative to zero gives optimal demand response:

$$\frac{d U}{d P(h)} - c(h) = 0 \implies \omega_h - \alpha P(h) - c(h) = 0$$

$$P^*(h) = \frac{\omega_h - c(h)}{\alpha}$$

```
  Power Demand P*(h)
        ^
        |     Optimal Shift: High Price -> Lower Consumption
        |
        |-----.
        |      \
        |       '----.
        +-----------------------------------> Price c(h)
```

---

## 3.2 Solved Numerical Problem: Peak Shaving & TOU Cost Optimization

**Problem:** A residential consumer operates a heat pump ($2\text{ kW}$) and an EV charger ($3.3\text{ kW}$).
Without DSM, both operate simultaneously during peak hours (17:00 to 20:00, 3 hours).
Tariff Structure:
- Off-Peak Price: $\$0.10 / \text{kWh}$ (22:00 to 06:00)
- Shoulder Price: $\$0.18 / \text{kWh}$ (06:00 to 17:00, 20:00 to 22:00)
- Peak Price: $\$0.40 / \text{kWh}$ (17:00 to 20:00)

Calculate:
1. Daily cost if EV charger runs during peak hours.
2. Daily cost if Home Energy Management System (HEMS) shifts EV charging to off-peak hours.
3. Total monthly savings (30 days).

### Solution:

#### 1. Baseline Cost (Without HEMS):
- Energy during peak (3 hrs):
  - Heat Pump energy = $2\text{ kW} \times 3\text{ h} = 6\text{ kWh}$.
  - EV Charger energy = $3.3\text{ kW} \times 3\text{ h} = 9.9\text{ kWh}$.
  - Total Peak Energy = $6 + 9.9 = 15.9\text{ kWh}$.
- Peak Cost = $15.9\text{ kWh} \times \$0.40 / \text{kWh} = \$6.36$.

#### 2. Optimized Cost (With HEMS Shift to Off-Peak):
- Heat Pump remains in Peak (3 hrs): $6\text{ kWh} \times \$0.40 = \$2.40$.
- EV Charger shifted to Off-Peak (3 hrs): $9.9\text{ kWh} \times \$0.10 = \$0.99$.
- Total Shifted Daily Cost = $\$2.40 + \$0.99 = \$3.39$.

#### 3. Savings Calculation:
- Daily Savings = $\$6.36 - \$3.39 = \$2.97$.
- Monthly Savings (30 days) = $\$2.97 \times 30 = \$89.10$.

---

# Unit 4: Microgrid Control & Inverter Droop Control

## 4.1 Droop Control Physics ($P-f$ and $Q-V$)

In islanded microgrids lacking a dominant synchronous machine, parallel grid-connected inverters regulate frequency and voltage via artificial droop characteristics:

$$f - f_0 = -m_p (P - P_0)$$
$$V - V_0 = -n_q (Q - Q_0)$$

where:
- $m_p = \frac{\Delta f}{P_{max}}$ (Frequency droop gain, $\text{Hz/W}$)
- $n_q = \frac{\Delta V}{Q_{max}}$ (Voltage droop gain, $\text{V/Var}$)

```
  Frequency (f)                                  Voltage (V)
       ^                                              ^
   f_0 |------.                                   V_0 |------.
       |       \  Slope = -m_p                        |       \  Slope = -n_q
       |        \                                     |        \
       +-------------------> Active Power P           +-------------------> Reactive Power Q
```

---

## 4.2 Solved Numerical Problem: Islanded Microgrid Frequency Load Sharing

**Problem:** Two inverter-based Distributed Generators ($DG_1$ and $DG_2$) operate in an islanded microgrid.
Nominal frequency $f_0 = 50.0\text{ Hz}$.
- $DG_1$: Rated capacity $P_{1,max} = 100\text{ kW}$, droop gain $m_{p1} = 1.0\text{ Hz} / 100\text{ kW} = 0.01\text{ Hz/kW}$.
- $DG_2$: Rated capacity $P_{2,max} = 200\text{ kW}$, droop gain $m_{p2} = 1.0\text{ Hz} / 200\text{ kW} = 0.005\text{ Hz/kW}$.

If the microgrid load increases by $P_{\text{load}} = 150\text{ kW}$ (assume initial load was zero at $f_0 = 50.0\text{ Hz}$):
1. Calculate the steady-state operating frequency $f_{\text{new}}$ of the microgrid.
2. Determine active power outputs $P_1$ and $P_2$.

### Solution:

#### 1. Formulate Droop Equations:
$$f_{\text{new}} = f_0 - m_{p1} P_1 \implies 50 - f_{\text{new}} = 0.01 P_1 \implies P_1 = \frac{50 - f_{\text{new}}}{0.01}$$
$$f_{\text{new}} = f_0 - m_{p2} P_2 \implies 50 - f_{\text{new}} = 0.005 P_2 \implies P_2 = \frac{50 - f_{\text{new}}}{0.005}$$

#### 2. Apply Power Conservation:
$$P_1 + P_2 = P_{\text{load}} = 150\text{ kW}$$
$$\frac{50 - f_{\text{new}}}{0.01} + \frac{50 - f_{\text{new}}}{0.005} = 150$$
$$(50 - f_{\text{new}}) (100 + 200) = 150$$
$$300 (50 - f_{\text{new}}) = 150 \implies 50 - f_{\text{new}} = \frac{150}{300} = 0.5\text{ Hz}$$
$$f_{\text{new}} = 50.0 - 0.5 = 49.5\text{ Hz}$$

#### 3. Power Generation per Inverter:
$$P_1 = \frac{0.5}{0.01} = 50\text{ kW}$$
$$P_2 = \frac{0.5}{0.005} = 100\text{ kW}$$

*Check:* $P_1 + P_2 = 50 + 100 = 150\text{ kW}$. Exactly matches load demand!

---

# Unit 5: Smart Grid Analytics & State Estimation

## 5.1 Weighted Least Squares (WLS) State Estimation with PMU Data

The relationship between measurement vector $\mathbf{z} \in \mathbb{R}^m$ and state vector $\mathbf{x} \in \mathbb{R}^n$ ($m > n$):

$$\mathbf{z} = \mathbf{H} \mathbf{x} + \mathbf{e}$$

where $\mathbf{e} \sim \mathcal{N}(\mathbf{0}, \mathbf{R})$ is measurement noise with covariance $\mathbf{R} = \text{diag}(\sigma_1^2, \dots, \sigma_m^2)$.

WLS Objective Function:

$$J(\mathbf{x}) = (\mathbf{z} - \mathbf{H}\mathbf{x})^T \mathbf{R}^{-1} (\mathbf{z} - \mathbf{H}\mathbf{x})$$

Setting gradient $\nabla_{\mathbf{x}} J(\mathbf{x}) = \mathbf{0}$ yields the Normal Equation:

$$\hat{\mathbf{x}} = (\mathbf{H}^T \mathbf{R}^{-1} \mathbf{H})^{-1} \mathbf{H}^T \mathbf{R}^{-1} \mathbf{z}$$

---

## Comparison Table of Legacy Grid vs. Smart Grid Infrastructure

| Feature | Legacy Power Grid | Modern Smart Grid |
| :--- | :--- | :--- |
| **Topology** | Centralized Generation $\to$ Radial Flow | Distributed DERs $\to$ Bidirectional Mesh Flow |
| **Monitoring** | SCADA Polling (2-4 sec interval) | Synchrophasor WAMS (30-60 samples/sec) |
| **Substation Wiring** | Point-to-point Copper Cables | IEC 61850 Fiber-Optic Process Bus |
| **Consumer Interaction** | Passive (Monthly Manual Metering) | Active Prosumers (Real-time AMI & HEMS) |
| **Microgrid Control** | None (Grid-tied trip on fault) | Autonomous Droop Control ($P-f, Q-V$) |
