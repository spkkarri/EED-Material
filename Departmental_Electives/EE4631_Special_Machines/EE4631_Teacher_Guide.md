# EE4631: Special Machines — Teacher's Pedagogical & Mastery Guide

---

## Course Metadata & Pedagogical Objectives
**Course Code:** EE4631  
**Title:** Special Machines  
**Credits:** 3 (L-T-P: 3-0-0)  
**Target Audience:** Final Year B.Tech Electrical Engineering  

---

## 30-Lecture Detailed Delivery Plan

| Lecture # | Topic / Sub-Topic | Primary Learning Objective | Core Equations | Instructional Method |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Special Machines | Classify special electrical machines vs standard AC/DC machines | Saliency & Reluctance principles | Physical Motor Cutaways |
| **L02** | Stepper Motors — Topologies | Compare VR, PM, and Hybrid Stepper Motor structures | Magnetic circuit reluctance | Disassembled Motor Display |
| **L03** | Stepper Motor Step Angle Derivations | Derive $\theta_s = \frac{360}{m N_r}$ and stepping pulse rates | $\theta_s = \frac{360}{m N_r}$ | Step Angle Board Proofs |
| **L04** | Stepper Motor Torque-Speed Profile | Analyze holding, detent, and pull-out torque curves | Pulse rate vs torque | Curve Plotting |
| **L05** | Microstepping Electronics | Formulate microstepping sinusoidal phase current drive | $i_A = I_m \cos\theta, i_B = I_m \sin\theta$ | H-Bridge Drive Diagrams |
| **L06** | SRM Construction & Operating Principle | Analyze 8/6 and 6/4 pole SRM geometry & flux paths | Salient pole structures | CAD 3D Model Renderings |
| **L07** | Reluctance Torque Derivation | Derive $T_e = \frac{1}{2} i^2 \frac{dL}{d\theta}$ from magnetic co-energy | $T_e = \frac{1}{2} i^2 \frac{dL}{d\theta}$ | Mathematical Derivation |
| **L08** | Non-Linear Magnetic Characteristics | Analyze $\psi-i-\theta$ curves & magnetic saturation | $W' = \int \psi di$ | Co-energy Energy Loop Graphs |
| **L09** | SRM Power Converter Topologies | Analyze Asymmetric Bridge Converter excitation modes | $+V_{dc}, 0, -V_{dc}$ states | Power Electronic Schematics |
| **L10** | SRM Position Sensing & Sensorless | Evaluate optical encoder feedback & flux-current sensorless | Inductance profile sensing | Controller Block Diagrams |
| **L11** | BLDC Construction & Back-EMF | Derive trapezoidal back-EMF waveform in BLDC motors | $E_p = K_e \omega_m$ | Oscilloscope Waveform Demos |
| **L12** | BLDC Electronic Commutation (120°) | Analyze 120° Hall sensor gating logic tables | $T_e = 2 K_e I$ | Logic Gating Sequence Tables |
| **L13** | BLDC Torque Ripple & Mitigation | Identify commutation phase shift & torque ripple causes | $\Delta T_e$ equations | Waveform Overlay Plots |
| **L14** | PMSM Construction & Sinusoidal EMF | Contrast surface-mount (SPMSM) vs interior PM (IPMSM) | Sinusoidal flux density | Stator Winding Diagrams |
| **L15** | PMSM $d-q$ Dynamic Modeling | Derive Park & Clarke transformations for PMSM | $v_d, v_q$ voltage equations | Matrix Transformation Board Work |
| **L16** | PMSM Torque Breakdown | Derive PM torque and reluctance torque components | $T_e = \frac{3}{2} P [\lambda_{pm} i_q + (L_d-L_q) i_d i_q]$ | Vector Diagram Analysis |
| **L17** | Field Oriented Control (FOC) Architecture | Formulate decoupled $i_d, i_q$ PI control loops | Space Vector PWM | FOC Architecture Control Flow |
| **L18** | Field Weakening in PMSM | Analyze high-speed field weakening operating region | $i_d < 0$ flux demagnetization | Voltage-Current Limit Circles |
| **L19** | Synchronous Reluctance Motor (SyRM) | Analyze rotor flux barriers, saliency ratio $L_d/L_q$ | $T_e \propto (L_d - L_q)$ | Rotor Laminations Display |
| **L20** | SyRM MTPA Control Strategy | Derive Maximum Torque per Ampere angle ($\gamma = 45^\circ$) | $\gamma_{\text{MTPA}}$ derivation | Vector Angle Optimization |
| **L21** | Linear Induction Motors (LIM) | Derive linear synchronous speed $v_s = 2 w f$ and thrust $F_x$ | $v_s = 2 w f$ | LIM Track System Schematics |
| **L22** | LIM End & Transverse Effects | Evaluate entry/exit end effects and transverse edge loss | Thrust reduction factors | Field Profile Diagrams |
| **L23** | Maglev & Linear Synchronous Motors | Analyze LSM propulsion for high-speed levitation trains | Linear levitation forces | Maglev Track Geometry |
| **L24** | AC Servomotors — Dynamic Modeling | Derive transfer function $G(s) = \frac{K_m}{s(\tau_m s + 1)}$ | Transfer function proof | Control Root-Locus Plots |
| **L25** | DC Servomotors & Position Loops | Analyze PMDC servomotor armature control & encoder | Block diagram feedback | Servo Control Simulations |
| **L26** | Permanent Magnet DC Motors (PMDC) | Formulate linear torque-speed characteristic equations | $T = K_t I_a$ | Motor Characteristic Curves |
| **L27** | Hysteresis Motors | Formulate rotor hysteresis loop torque generation | $T = k V_h$ | Hysteresis Loop Integration |
| **L28** | Universal Motors | Analyze AC/DC series motor performance & commutation | Universal torque expression | Universal Motor Assembly |
| **L29** | Industrial Case Study — EV PMSM Drive | Deep-dive audit of Electric Vehicle IPMSM traction drive | FOC + Field Weakening | EV Powertrain Architecture |
| **L30** | Course Synthesis & Mastery Workshop | Comprehensive problem solving & course review | Whole syllabus | Interactive Exam Workshop |

---

## Misconception Diagnosis & Remediation Matrix

| Misconception | Root Cause | Remediation Strategy |
| :--- | :--- | :--- |
| **1. Confusing BLDC and PMSM Control** | Assuming BLDC and PMSM are controlled identically because both have PM rotors. | Clarify back-EMF shapes: BLDC has trapezoidal EMF (120° block current), while PMSM has sinusoidal EMF (requires FOC vector control). |
| **2. Believing SRM Torque Depends on Current Polarity** | Expecting torque direction to reverse when phase current reverses in an SRM. | Prove $T_e = \frac{1}{2} i^2 \frac{dL}{d\theta}$. Since current is squared ($i^2$), torque direction depends *only* on the sign of $\frac{dL}{d\theta}$. |

---

## Question Bank & Complete Step-by-Step Marking Rubrics

### Mid-Semester Examination (10 Marks)

#### Question 1 (10 Marks):
An Interior Permanent Magnet Synchronous Motor (IPMSM) has $P = 2$ pole pairs, $\lambda_{pm} = 0.2\text{ Wb}$, $L_d = 4\text{ mH}$, $L_q = 10\text{ mH}$.
If $i_d = -20\text{ A}$ and $i_q = 40\text{ A}$, calculate the total electromagnetic torque $T_e$. (10 Marks)

**Marking Rubric:**
- **Step 1:** $T_{\text{pm}} = \frac{3}{2} P \lambda_{pm} i_q = \frac{3}{2} (2)(0.2)(40) = 24.0\text{ N}\cdot\text{m}$. **(4 Marks)**
- **Step 2:** $L_d - L_q = 0.004 - 0.010 = -0.006\text{ H}$. **(2 Marks)**
- **Step 3:** $T_{\text{rel}} = \frac{3}{2} (2) (-0.006) (-20) (40) = 3 (-0.006) (-800) = 14.4\text{ N}\cdot\text{m}$. **(3 Marks)**
- **Step 4:** $T_e = 24.0 + 14.4 = 38.4\text{ N}\cdot\text{m}$. **(1 Mark)**

---
