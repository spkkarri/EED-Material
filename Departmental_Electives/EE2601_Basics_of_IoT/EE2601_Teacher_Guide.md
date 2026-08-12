# EE2601: Basics of IoT — Comprehensive Instructor's & Teacher's Guide

---

## Course Governance & Pedagogical Architecture
**Course Code:** EE2601  
**Course Title:** Basics of IoT (Internet of Things for Electrical Engineering)  
**Structure:** 30 Lectures (50 minutes each) + Lab/Tutorial Sessions  
**Primary Course Target:** Enable students to design end-to-end IoT systems for electrical infrastructure, combining sensor interfacing, signal conditioning, wireless telemetry, edge analytics, and security.

---

# Section 1: 30-Lecture Breakdown & Pedagogical Plan

### Module 1: IoT Architecture, Sensors & Signal Conditioning (Lectures 1–8)
- **Lecture 1:** Introduction to IoT in Electrical Engineering (Smart Grids, IIoT, Condition Monitoring).
- **Lecture 2:** Multi-Tier Architecture Stack (Perception, Edge, Connectivity, Cloud).
- **Lecture 3:** Current and Voltage Transducers (Hall-Effect, CTs, PTs, Rogowski Coils).
- **Lecture 4:** Vibration, Temperature & Environmental Sensors (Piezoelectric, RTDs, Thermistors, MEMS).
- **Lecture 5:** Signal Conditioning Systems & Operational Amplifiers (Instrumentation Amps, Filtering).
- **Lecture 6:** Analog-to-Digital Conversion (SAR, Sigma-Delta, Sampling Theorem, Aliasing).
- **Lecture 7:** Quantization Noise & Theoretical SNR Derivation ($6.02N + 1.76\text{ dB}$).
- **Lecture 8:** Microcontroller System Architecture for IoT (ESP32, STM32, GPIO, ADC, DMA, Power Modes).

### Module 2: IoT Communication Protocols & Wireless Networks (Lectures 9–16)
- **Lecture 9:** Short-Range Wireless Networks (Wi-Fi 802.11, BLE 5.0, Zigbee 802.15.4).
- **Lecture 10:** Long-Range Wide Area Networks (LoRaWAN Architecture, Chirp Spread Spectrum).
- **Lecture 11:** LoRaWAN Frequency Bands, Spreading Factors & Link Budget Math.
- **Lecture 12:** Cellular IoT Technologies (NB-IoT, LTE-M, 5G NR for Ultra-Reliable Low-Latency Comms).
- **Lecture 13:** Serial Communication Protocols (UART, SPI, I2C, RS-485 Modbus RTU).
- **Lecture 14:** Application Protocols I: MQTT Architecture, Publish-Subscribe, Broker Topology.
- **Lecture 15:** MQTT Quality of Service (QoS 0, 1, 2) & Keep-Alive Handshaking Math.
- **Lecture 16:** Application Protocols II: CoAP (RESTful UDP), HTTP REST API, Protocol Overhead Comparison.

### Module 3: Edge Computing, Cloud Platforms & Telemetry Analytics (Lectures 17–23)
- **Lecture 17:** Edge Computing vs Cloud Processing in Power Systems (Latency vs Bandwidth).
- **Lecture 18:** Embedded DSP at the Edge (Fast Fourier Transform for Harmonic Detection).
- **Lecture 19:** Edge Anomaly Detection Algorithms (Thresholding, Moving Average, Peak Detection).
- **Lecture 20:** Cloud IoT Architecture (AWS IoT Core, Azure IoT Hub, Device Shadows).
- **Lecture 21:** Time-Series Telemetry Databases (InfluxDB, TimescaleDB, Grafana Dashboards).
- **Lecture 22:** Data Serialization Formats (JSON, Protocol Buffers, CBOR Overhead Analysis).
- **Lecture 23:** Battery Power Optimization & Energy Harvesting (Duty Cycling, Solar/Thermal Harvesters).

### Module 4: IoT Security, IIoT & Smart Grid Applications (Lectures 24–30)
- **Lecture 24:** IoT Security Threats in Power Grids (Man-in-the-Middle, Replay Attacks, Firmware Spoofing).
- **Lecture 25:** Cryptographic Foundations (Symmetric AES-256, Asymmetric RSA/ECC, TLS 1.3 Handshake).
- **Lecture 26:** Hardware Security Modules (Secure Elements, Hardware Root of Trust, Secure Boot).
- **Lecture 27:** Industrial IoT (IIoT) & Modbus TCP to MQTT Gateways.
- **Lecture 28:** Case Study 1: Smart Meters (AMI) & Automated Meter Reading.
- **Lecture 29:** Case Study 2: Predictive Maintenance of Distribution Transformers & Induction Motors.
- **Lecture 30:** Comprehensive System Design Workshop & Future Trends (6G, Digital Twins).

---

# Section 2: Synthesis of Standard Reference Textbooks

1. **Raj Kamal**, *Internet of Things: Architecture and Design Principles*, McGraw Hill.
   - *Key takeaway:* Clear taxonomy of perception layer hardware, MCU peripherals, and Python/C middleware.
2. **Arshdeep Bahga & Vijay Madisetti**, *Internet of Things: A Hands-On Approach*, Universities Press.
   - *Key takeaway:* AWS IoT Core integration, Python scripts for Raspberry Pi, REST/CoAP implementation details.
3. **David Hanes et al.**, *IoT Fundamentals: Networking Technologies, Protocols, and Use Cases for IoT*, Cisco Press.
   - *Key takeaway:* Comprehensive networking layer depth (LoRaWAN RF mechanics, NB-IoT channels, MQTT vs CoAP network packet headers).

---

# Section 3: Diagnostic Misconception Matrix

| Misconception | Root Cause | Pedagogical Correction Strategy |
| :--- | :--- | :--- |
| **1. "Higher ADC resolution eliminates measurement noise."** | Confusing quantization error with analog sensor noise. | Show that ADC resolution only bounds quantization step $\Delta$. Analog thermal/EMI noise before the ADC must be filtered with analog hardware LPFs. |
| **2. "MQTT QoS 2 guarantees real-time delivery."** | Confusing delivery reliability with network speed. | Demonstrate that QoS 2 involves a 4-packet handshake, adding latency. For time-critical trips, UDP-based or local edge logic is mandatory. |
| **3. "LoRaWAN and Wi-Fi cover the same use cases."** | Ignoring bandwidth vs range trade-offs. | Graph Bandwidth vs Distance. LoRaWAN trades high data rate for long range ($>10\text{ km}$) and sub-GHz penetration. |
| **4. "Cloud processing is always preferred over edge."** | Overlooking transmission latency & network outages. | Highlight power system protection requirements ($<10\text{ ms}$). Edge processing ensures local decision making even during cloud disconnects. |
| **5. "TLS encryption makes an IoT node 100% secure."** | Focusing on wire encryption while ignoring endpoint security. | Explain that TLS protects data-in-transit. Physical security, secure boot, and private key isolation in secure elements are required to prevent data tampering. |

---

# Section 4: Comprehensive Question Bank & Marking Rubrics

### Question 1 (10 Marks) — ADC Quantization & Sensor Interfacing
A 14-bit ADC with $V_{FS} = 5.0\text{ V}$ samples output from a $50\text{ mV/A}$ Hall-effect sensor.
(a) Derive the theoretical SNR equation $SNR = 6.02N + 1.76\text{ dB}$ starting from signal power and quantization noise power integrals. (5 Marks)  
(b) Calculate the step resolution $\Delta$, quantization noise voltage $v_{q,rms}$, and minimum current change detectable by the system. (5 Marks)

**Marking Rubric:**
- (a) Correct setup of quantization noise integral $\int_{-\Delta/2}^{\Delta/2} e^2 \frac{1}{\Delta} de = \frac{\Delta^2}{12}$ (2 Marks); Setup of signal power integral $V_{FS}^2/8$ (1.5 Marks); Correct log expansion leading to $6.02N + 1.76$ (1.5 Marks).
- (b) $\Delta = \frac{5.0}{2^{14}} = 0.30518\text{ mV}$ (2 Marks); $v_{q,rms} = \frac{0.30518}{\sqrt{12}} = 0.0881\text{ mV}$ (1.5 Marks); $\Delta I_{min} = \frac{0.30518\text{ mV}}{50\text{ mV/A}} = 6.104\text{ mA}$ (1.5 Marks).

---
