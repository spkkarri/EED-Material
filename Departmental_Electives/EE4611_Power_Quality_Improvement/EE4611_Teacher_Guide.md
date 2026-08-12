# EE4611: Power Quality Improvement — Teacher's Pedagogical & Mastery Guide

---

## Course Metadata & Pedagogical Objectives
**Course Code:** EE4611  
**Title:** Power Quality Improvement  
**Credits:** 3 (L-T-P: 3-0-0)  
**Target Audience:** Final Year B.Tech Electrical Engineering  

### Core Instructional Objectives:
1. Rigorously characterize power quality disturbances per IEEE 1159 and IEC 61000-4-30 standards.
2. Formulate phasor-based voltage sag models, voltage divider equations, and phase angle jump derivations.
3. Master harmonic analysis, Fourier series decomposition, IEEE 519 TDD/THD metrics, K-factor calculation, and true power factor relationships.
4. Design passive single-tuned notch filters and evaluate series/parallel resonance phenomena.
5. Derive Instantaneous $p-q$ Power Theory (Akagi) and Synchronous Reference Frame ($d-q$) algorithms for Shunt APF, DVR, and UPQC custom power controllers.

---

## 30-Lecture Detailed Delivery Plan

| Lecture # | Topic / Specific Sub-Topic | Primary Learning Objective | Core Equations / Concepts | Instructional Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Power Quality | Define PQ terms & classification per IEEE 1159 | Transients, Sags, Swells, THD | Slide Presentation & Waveform Demos |
| **L02** | PQ Standards & Measurement | Analyze IEEE 519, IEEE 1159, IEC 61000-4-30 | PCC limits & Class A standards | Standard Specifications Walkthrough |
| **L03** | Voltage Sag Physics & Origins | Identify fault origins and motor starting sag dynamics | $V_{\text{sag}}$ equation | Grid Fault Schematic Analysis |
| **L04** | Sag Divider Model Derivation | Derive $V_{\text{sag}} = \frac{Z_f}{Z_s + Z_f}$ for radial feeders | Voltage divider equation | Step-by-Step Board Derivation |
| **L05** | Phase Angle Jump Derivation | Calculate phase jump angle $\Delta \theta$ from $X/R$ ratios | $\Delta \theta = \arg(Z_f) - \arg(Z_s+Z_f)$ | Complex Phasor Board Work |
| **L06** | Equipment Voltage Immunity | Analyze ITIC / CBEMA curves & ride-through limits | Voltage-duration envelopes | CBEMA Curve Plotting |
| **L07** | Sag Mitigation — Dynamic Voltage Restorer | Understand DVR series injection principle | $V_{\text{load}} = V_{\text{grid}} + V_{\text{inj}}$ | VSC Topology Schematics |
| **L08** | DVR Control Strategies | Compare Pre-sag, In-phase, and Quadrature injection | Phasor energy optimization | Interactive Phasor Comparisons |
| **L09** | Non-Linear Loads & Harmonics | Identify harmonic spectrum of 6-pulse/12-pulse rectifiers | Fourier components | Waveform Decomposition Demos |
| **L10** | THD vs TDD & IEEE 519 Limits | Distinguish THD and TDD at PCC boundary | $TDD = \frac{\sqrt{\sum I_h^2}}{I_L} \times 100$ | Comparative Numerical Problem |
| **L11** | True Power Factor Derivation | Derive $PF_{\text{true}} = DPF \times \frac{1}{\sqrt{1+THD_I^2}}$ | True vs Displacement PF | Board Derivation & Examples |
| **L12** | Transformer K-Factor Calculation | Evaluate eddy current loss multiplier under harmonics | $K = \frac{\sum I_h^2 h^2}{\sum I_h^2}$ | Transformer Thermal Calculation |
| **L13** | Resonance in Capacitors & Line | Analyze series & parallel resonance risk with PF capacitors | $f_{res} = f_1 \sqrt{\frac{X_C}{X_L}}$ | Impedance-Frequency Graphs |
| **L14** | Single-Tuned Passive Filter Design I | Select tuning harmonic $h_n$ and kVAR rating $Q_f$ | $X_C = \frac{V_L^2}{Q_f}$ | Step-by-Step Filter Design |
| **L15** | Single-Tuned Passive Filter Design II | Calculate filter inductance $L$ and capacitance $C$ values | $X_L = \frac{X_C}{h_n^2}$ | Worked Filter Design Problem |
| **L16** | High-Pass Damped Passive Filters | Analyze second-order high-pass filter frequency response | Damping resistance $R$ | Bode Plot Frequency Response |
| **L17** | Active Power Filter (APF) Topologies | Compare Shunt APF, Series APF, and Hybrid APF | Current/Voltage Injection | Block Diagram Schematics |
| **L18** | Clarke Transformation ($\alpha-\beta$) | Transform 3-phase $a-b-c$ signals to stationary $\alpha-\beta$ | Clarke Matrix Transformation | Vector Transformation Proofs |
| **L19** | Instantaneous $p-q$ Theory (Akagi) | Derive instantaneous real power $p$ and reactive power $q$ | $\begin{bmatrix} p \\ q \end{bmatrix} = \begin{bmatrix} v_{\alpha} & v_{\beta} \\ -v_{\beta} & v_{\alpha} \end{bmatrix} \begin{bmatrix} i_{\alpha} \\ i_{\beta} \end{bmatrix}$ | Matrix Board Derivation |
| **L20** | $p-q$ Theory Reference Extraction | Extract $\tilde{p}$ and $q$ for Shunt APF PWM gating | Current reference equations | Controller Flowchart |
| **L21** | Synchronous Reference Frame ($d-q$) | Apply Park transformation for APF control | Park Transformation Matrix | Rotating Frame Diagrams |
| **L22** | D-STATCOM Operating Principles | Formulate distribution STATCOM reactive power control | $Q = \frac{V_1(V_1 - V_2)}{X}$ | Voltage Support Simulations |
| **L23** | Unified Power Quality Conditioner (UPQC) | Analyze combined Series-Shunt UPQC control structure | Dual VSC topology | System Architecture Review |
| **L24** | Grounding Issues & EMI | Evaluate ground loops, common-mode noise, and shielding | Ground potential rise | Noise Suppression Demos |
| **L25** | Neutral Conductor Overloading | Derive zero-sequence triplen harmonic accumulation $I_N = 3 I_3$ | $I_N = 3 \sqrt{I_3^2 + I_9^2 + \dots}$ | 4-Wire System Phasor Plot |
| **L26** | Voltage Unbalance Mitigation | Calculate symmetrical components under unbalanced sags | Sequence Transformation | Symmetrical Component Proofs |
| **L27** | Voltage Flicker Measurement | Evaluate $P_{st}$ and flicker meter block diagrams | Flickermeter weighting | Perceptual Curve Analysis |
| **L28** | Industrial Case Study — Automotive Plant | Analyze harmonic distortion audit in an auto assembly plant | ASD harmonic audit | Audit Case Data Analysis |
| **L29** | Industrial Case Study — Semiconductor Lab | Evaluate sag mitigation with DVR/UPS in cleanroom facility | Cleanroom immunity | Field Reliability Study |
| **L30** | Course Synthesis & Exam Workshop | Comprehensive review of filter design & $p-q$ theory | Entire syllabus | Problem Solving Workshop |

---

## Misconception Diagnosis & Remediation Matrix

| Misconception | Root Cause | Remediation Strategy |
| :--- | :--- | :--- |
| **1. Confusing THD and TDD** | Students treat $THD_I$ as the absolute metric for utility compliance. | Demonstrate that at 10% load, $THD_I$ can be 50% while actual harmonic current is small. Show that IEEE 519 enforces $TDD$, which scales by maximum demand load current $I_L$. |
| **2. Believing Passive Filters Eliminate Harmonics Completely** | Assuming a 5th harmonic filter traps 100% of 5th harmonic current. | Explain filter impedance ratio relative to grid impedance. Show that a portion of harmonic current still flows into the grid based on parallel current division. |
| **3. Thinking APFs Supply Active Energy Continuously** | Confusing harmonic current cancellation with battery energy storage. | Prove via $p-q$ theory that APF average power output is zero; it merely shuttles energy rapidly into and out of its DC link capacitor within each AC cycle. |

---

## Question Bank & Complete Step-by-Step Marking Rubrics

### Mid-Semester Examination (10 Marks)

#### Question 1 (10 Marks):
A 3-phase, $415\text{ V}, 50\text{ Hz}$ supply feeds a 6-pulse converter drawing fundamental current $I_1 = 100\text{ A}$ at $DPF = 0.866$ lagging. The harmonic currents are $I_5 = 20\text{ A}$, $I_7 = 14\text{ A}$, $I_{11} = 9\text{ A}$, and $I_{13} = 6\text{ A}$.
1. Calculate the current $THD_I$. (3 Marks)
2. Calculate the True Power Factor. (4 Marks)
3. Calculate the required K-factor rating for the supply transformer. (3 Marks)

**Marking Rubric:**
- **Step 1:** $I_{\text{harmonics}} = \sqrt{20^2 + 14^2 + 9^2 + 6^2} = 26.70\text{ A}$. $THD_I = \frac{26.70}{100} \times 100 = 26.70\%$. **(3 Marks)**
- **Step 2:** $I_{\text{rms}} = \sqrt{100^2 + 26.70^2} = 103.50\text{ A}$. $\text{Distortion Factor} = \frac{100}{103.50} = 0.9662$. $PF_{\text{true}} = 0.866 \times 0.9662 = 0.8367\text{ lagging}$. **(4 Marks)**
- **Step 3:** $\text{K-Factor} = \frac{(100^2 \times 1^2) + (20^2 \times 5^2) + (14^2 \times 7^2) + (9^2 \times 11^2) + (6^2 \times 13^2)}{103.50^2} = \frac{10000 + 10000 + 9604 + 9801 + 6084}{10713} = \frac{45489}{10713} = 4.246$. Transformer rating required: **K-9 (or K-13 standard rating)**. **(3 Marks)**

---
