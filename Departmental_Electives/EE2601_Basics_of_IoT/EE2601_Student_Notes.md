# EE2601: Basics of IoT — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE2601  
**Course Title:** Basics of IoT (Internet of Things for Electrical Engineering)  
**Target Audience:** Undergraduate Electrical Engineering & Interdisciplinary Engineering Students  
**Prerequisites:** Basic Electrical Circuits (EE1011), Digital Electronics (EE2041), Microprocessors & Microcontrollers / Embedded Systems (EE3031), Programming in C/Python.

---

# Module 1: IoT Architecture, Sensors, Actuators & Signal Conditioning

## 1.1 First-Principles Architecture of IoT Systems

An Internet of Things (IoT) ecosystem transforms physical realm phenomena into actionable digital telemetry and closed-loop control. The physical system is modeled as a multi-tier architectural stack:

```
+-----------------------------------------------------------------------+
|  Tier 4: Application & Cloud Layer (AWS IoT, Dashboards, AI Telemetry)|
+-----------------------------------------------------------------------+
                                   ^
                                   |  Protocols: MQTT / CoAP / HTTP (TLS/IP)
                                   v
+-----------------------------------------------------------------------+
|  Tier 3: Network & Connectivity Layer (Wi-Fi, LoRaWAN, Cellular, BLE) |
+-----------------------------------------------------------------------+
                                   ^
                                   |  Serial Interfaces: SPI / I2C / UART
                                   v
+-----------------------------------------------------------------------+
|  Tier 2: Edge Processing & MCU Layer (ESP32, STM32, Sensor Nodes)     |
+-----------------------------------------------------------------------+
                                   ^
                                   |  Analog Signals: 0-10V, 4-20mA, ADC
                                   v
+-----------------------------------------------------------------------+
|  Tier 1: Physical Perception Layer (Transducers, Sensors, Actuators)  |
+-----------------------------------------------------------------------+
```

### 1.1.1 Sensor Fundamentals & Electrical Interfacing
Sensors convert non-electrical physical quantities $x(t)$ (temperature, pressure, magnetic flux, current) into electrical signals $v_s(t)$ or $i_s(t)$.

1. **Current Transducers (Hall-Effect & Current Transformers):**
   - Hall-Effect Current Sensor: Transduces magnetic flux produced by primary conductor current $I_p$ into a proportional Hall voltage $V_H$:
     $$V_H = \gamma_{Hall} \cdot \frac{I_p \cdot B}{\rho_e t_h}$$
     where $\gamma_{Hall}$ is the Hall coefficient, $B$ is magnetic flux density, and $t_h$ is sensor thickness.
   - Current Transformers (CT): Non-intrusive AC measurement based on Faraday's law of induction:
     $$I_s = \frac{N_p}{N_s} I_p$$
     where burden resistor $R_b$ converts secondary current $I_s$ into voltage $V_{out} = I_s R_b$.

2. **Voltage Transducers (Resistive Dividers & Potential Transformers):**
   - High-voltage DC telemetry utilizes precision resistive dividers with operational amplifier buffering:
     $$V_{sense} = V_{HV} \left( \frac{R_2}{R_1 + R_2} \right)$$
     where $R_1 \gg R_2$ to minimize loading impedance losses.

3. **Vibration Sensors (Piezoelectric Accelerometers):**
   - Converts mechanical strain from rotating electrical machine vibration into charge $q(t) = d_{ij} F(t)$, where $d_{ij}$ is the piezoelectric charge constant.

---

## 1.2 Signal Conditioning & Analog-to-Digital Conversion (ADC)

### 1.2.1 Operational Amplifier Signal Conditioning
Sensor output voltages are frequently low-amplitude ($mV$) and ridden with common-mode noise. Instrumentation Amplifiers (InAmp) provide high input impedance and high Common-Mode Rejection Ratio (CMRR):

```
         +----+  R1             R2
   V1 ---| +  |---\/\/\---+----\/\/\--- (V_out1)
         |    |           |
         +----+           | Rg
                          +--\/\/\--+
         +----+           |         |
   V2 ---| +  |---\/\/\---+         +-- (V_out2)
         |    |  R1
         +----+
```

The differential output equation for a three-op-amp instrumentation amplifier is:
$$V_{out} = \left( 1 + \frac{2 R_1}{R_g} \right) \left( \frac{R_4}{R_3} \right) (V_2 - V_1)$$

### 1.2.2 Quantization Noise and Nyquist Sampling Theorem
To convert continuous-time signal $v_a(t)$ into discrete digital code $D$:
1. **Nyquist-Shannon Sampling Theorem:** The sampling frequency $f_s$ must satisfy:
   $$f_s \ge 2 f_{max}$$
   where $f_{max}$ is the highest spectral component of interest. Anti-aliasing low-pass filters (LPF) cut off frequencies above $f_s/2$.

2. **ADC Quantization Noise & Signal-to-Noise Ratio (SNR):**
   For an $N$-bit ADC with full-scale voltage range $V_{FS}$, the step resolution $\Delta$ (Least Significant Bit - LSB) is:
   $$\Delta = \frac{V_{FS}}{2^N}$$
   Assuming quantization error $e_q$ is uniformly distributed over $[-\frac{\Delta}{2}, \frac{\Delta}{2}]$, the mean-squared quantization noise power $P_e$ is:
   $$P_e = \int_{-\frac{\Delta}{2}}^{\frac{\Delta}{2}} e^2 \cdot \frac{1}{\Delta} de = \frac{\Delta^2}{12}$$

   For a full-scale sinusoidal input waveform $v(t) = \frac{V_{FS}}{2} \sin(\omega t)$, the signal power $P_s$ is:
   $$P_s = \frac{1}{T} \int_0^T \left( \frac{V_{FS}}{2} \sin(\omega t) \right)^2 dt = \frac{V_{FS}^2}{8}$$

   The maximum theoretical Signal-to-Quantization-Noise Ratio ($SNR_{dB}$) is derived as:
   $$SNR_{dB} = 10 \log_{10} \left( \frac{P_s}{P_e} \right) = 10 \log_{10} \left( \frac{\frac{V_{FS}^2}{8}}{\frac{V_{FS}^2}{12 \cdot 2^{2N}}} \right) = 10 \log_{10} \left( 1.5 \times 2^{2N} \right)$$
   $$SNR_{dB} = 6.02 N + 1.76 \text{ dB} \quad \blacksquare$$

---

## 1.3 Solved Numerical Problems

### Numerical 1.1: ADC Resolution and Quantization Noise
**Problem Statement:** An electrical energy monitoring node utilizes a 12-bit Successive Approximation Register (SAR) ADC with a full-scale voltage range $V_{FS} = 3.3\text{ V}$.
1. Calculate the voltage resolution ($\Delta$) per LSB.
2. Determine the theoretical RMS quantization noise voltage.
3. Calculate the ideal SNR in dB.
4. If a current sensor outputs $15\text{ mV/A}$, calculate the minimum detectable change in primary current.

**Solution:**
1. **Resolution $\Delta$:**
   $$\Delta = \frac{V_{FS}}{2^N} = \frac{3.3\text{ V}}{2^{12}} = \frac{3.3}{4096} = 8.0566 \times 10^{-4}\text{ V} = 0.8057\text{ mV}$$

2. **RMS Quantization Noise Voltage ($v_{q,rms}$):**
   $$v_{q,rms} = \sqrt{\frac{\Delta^2}{12}} = \frac{\Delta}{\sqrt{12}} = \frac{0.80566\text{ mV}}{3.4641} = 0.2326\text{ mV}$$

3. **Theoretical SNR:**
   $$SNR_{dB} = 6.02(12) + 1.76 = 72.24 + 1.76 = 74.00\text{ dB}$$

4. **Minimum Detectable Current Change ($\Delta I_{min}$):**
   $$\Delta I_{min} = \frac{\Delta}{\text{Sensitivity}} = \frac{0.80566\text{ mV}}{15\text{ mV/A}} = 0.05371\text{ A} = 53.71\text{ mA}$$

---

# Module 2: IoT Communication Protocols & Networking

## 2.1 Wireless & Wired Layer Protocols

| Protocol | Range | Data Rate | Frequency Band | Power Consumption | Typical Electrical Application |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wi-Fi (802.11 b/g/n)** | 50–100 m | 11–150 Mbps | 2.4 GHz / 5 GHz | High (~100–300 mA) | Substation Video Telemetry, EV Charging Hubs |
| **BLE (Bluetooth 5.0)** | 10–100 m | 1–2 Mbps | 2.4 GHz ISM | Very Low (~10–20 mA) | In-building Smart Meters, Wearable Safety Monitors |
| **Zigbee (802.15.4)** | 10–100 m (Mesh)| 250 kbps | 2.4 GHz / 868 MHz | Low (~20–40 mA) | Home Automation, Solar Inverter Micro-Mesh |
| **LoRaWAN** | 2–15 km | 0.3–50 kbps | Sub-GHz (868/915 MHz)| Ultra-Low (~10-50 uA sleep)| Remote Transmission Line / Tower Monitoring |
| **NB-IoT (Cellular)** | 1–10 km | 20–250 kbps | Licensed Cellular | Low (~100-200 mA peak)| Smart Grid Advanced Metering Infrastructure (AMI) |

### 2.1.1 LoRaWAN Link Budget Equation
The Link Budget ($LB$) defines maximum allowable path loss between transmitter ($TX$) and receiver ($RX$):
$$LB = P_{TX} + G_{TX} + G_{RX} - P_{RX,min}$$
where $P_{TX}$ is TX power (dBm), $G_{TX}, G_{RX}$ are antenna gains (dBi), and $P_{RX,min}$ is receiver sensitivity (dBm):
$$P_{RX,min} = -174 + 10 \log_{10}(BW) + NF + SNR_{min}$$
where $-174\text{ dBm/Hz}$ is thermal noise floor at $290\text{ K}$, $BW$ is bandwidth (Hz), $NF$ is noise figure (dB), and $SNR_{min}$ is minimum signal-to-noise ratio for demodulation.

---

## 2.2 Application Protocols: MQTT vs CoAP

### 2.2.1 MQTT (Message Queuing Telemetry Transport)
MQTT operates over TCP/IP using a publish-subscribe model mediated by a central Broker:

```
[Publisher: Smart Meter] --(Publish: telemetry/transformer1/voltage)--> [MQTT Broker]
                                                                             |
                          <--(Deliver Payload: 230.4 V)----------------------+
                                                                             v
                                                               [Subscriber: SCADA Dashboard]
```

- **QoS Level 0 (At most once):** Best-effort delivery without acknowledgment.
- **QoS Level 1 (At least once):** Assured delivery via `PUBACK`; potential duplicates.
- **QoS Level 2 (Exactly once):** Four-step handshake (`PUBLISH` -> `PUBREC` -> `PUBREL` -> `PUBCOMP`).

---

## 2.3 Solved Numerical Problems

### Numerical 2.1: LoRa Receiver Sensitivity & Battery Lifetime Model
**Problem Statement:** A transmission line insulator health monitor transmits telemetry via LoRa. The bandwidth is $BW = 125\text{ kHz}$, receiver Noise Figure $NF = 6\text{ dB}$, and required demodulation $SNR_{min} = -15\text{ dB}$.
1. Calculate the receiver sensitivity $P_{RX,min}$.
2. The node runs on a $3.7\text{ V}, 2400\text{ mAh}$ Li-ion battery. The device sleeps for 59 minutes ($I_{sleep} = 15\text{ }\mu\text{A}$) and transmits for 1 minute per hour ($I_{active} = 120\text{ mA}$). Estimate the battery life in years.

**Solution:**
1. **Receiver Sensitivity ($P_{RX,min}$):**
   $$10 \log_{10}(125 \times 10^3) = 10 \log_{10}(1.25 \times 10^5) = 50.97\text{ dB}$$
   $$P_{RX,min} = -174 + 50.97 + 6 + (-15) = -132.03\text{ dBm}$$

2. **Average Current Consumption ($I_{avg}$):**
   $$I_{avg} = \frac{T_{sleep} \cdot I_{sleep} + T_{active} \cdot I_{active}}{T_{sleep} + T_{active}}$$
   $$I_{avg} = \frac{59 \times 0.015\text{ mA} + 1 \times 120\text{ mA}}{60} = \frac{0.885 + 120}{60} = \frac{120.885}{60} = 2.01475\text{ mA}$$

3. **Battery Lifetime in Hours and Years:**
   $$\text{Life (hours)} = \frac{2400\text{ mAh}}{2.01475\text{ mA}} = 1191.215\text{ hours}$$
   $$\text{Life (years)} = \frac{1191.215}{24 \times 365.25} = \frac{1191.215}{8766} \approx 0.1359\text{ years} \approx 1.63\text{ months}$$
   *(Note: To achieve multi-year operation, transmission interval must be reduced to e.g., once every 6 hours).*

---

# Module 3: IoT Edge/Cloud Computing & Data Analytics

## 3.1 Edge vs Cloud Processing Architecture

```
+-------------------------------------------------------------------------+
| Cloud Platform (AWS IoT Core / Azure IoT)                               |
| Long-term historical archiving, machine learning model retraining       |
+-------------------------------------------------------------------------+
                                   ^
                                   | Aggregated Summaries (MQTT/TLS)
+-------------------------------------------------------------------------+
| Edge Gateway (Raspberry Pi / Industrial PC)                             |
| Fast transient detection, FFT computation, local trip logic (< 10 ms)   |
+-------------------------------------------------------------------------+
                                   ^
                                   | Raw Sensor Streams (Modbus RTU / ADC)
+-------------------------------------------------------------------------+
| Sensor Nodes (ESP32 / STM32 Field Units)                                |
+-------------------------------------------------------------------------+
```

### 3.1.1 Time-Domain to Frequency-Domain Processing at the Edge
Edge nodes compute Discrete Fourier Transforms (DFT) on vibration or current data to detect harmonics:
$$X[k] = \sum_{n=0}^{N-1} x[n] e^{-j \frac{2\pi}{N} k n}$$

---

# Module 4: IoT Security & Industrial Smart Grid Applications

## 4.1 Industrial IoT Security Framework

1. **Transport Layer Security (TLS 1.3):** Encrypts MQTT telemetry using RSA-2048 or ECC (Elliptic Curve Cryptography) with AES-256-GCM symmetric encryption.
2. **Device Authentication:** X.509 mutual certificate verification between Edge Gateway and Cloud Broker.

## 4.2 Real-World Application Case Study: Smart Grid Advanced Metering Infrastructure (AMI)

```
[Smart Meter] --(Modbus RTU over RS-485)--> [Edge MCU Node] --(NB-IoT / TLS)--> [AWS IoT Core] --> [SCADA / Billing]
```

- **Objective:** Real-time billing, power quality monitoring (voltage sags/swells), and active theft detection.
- **Hardware Integration:** ADE7953 polyphase metering IC linked via SPI to an ESP32 edge processor with hardware AES accelerator.

---
