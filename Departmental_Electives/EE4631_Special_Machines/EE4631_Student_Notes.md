# EE4631: Special Machines — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE4631  
**Course Title:** Special Machines  
**Target Audience:** Final Year Undergraduate Electrical Engineering Students (Departmental Elective IV)  
**Prerequisites:** EE1011 Basic Electrical Circuits, EE2021 DC Machines & Transformers, EE2051 AC Rotating Machines, EE3011 Power Electronics, EE3041 Electric Power Drives  

---

# Module 1: Stepper Motors & Switched Reluctance Motors (SRM)

## 1.1 Stepper Motors

Stepper motors convert electrical digital pulses into precise discrete mechanical angular displacements (steps).

### 1.1.1 Motor Topologies
1. **Variable Reluctance (VR) Stepper Motor:** Features a soft iron multi-tooth rotor without permanent magnets. Operates on the principle of minimizing magnetic reluctance path.
2. **Permanent Magnet (PM) Stepper Motor:** Features a cylindrical permanent magnet rotor with alternating N and S poles. Provides higher detent torque.
3. **Hybrid Stepper Motor:** Combines VR and PM principles. Features axial PM magnetization with offset tooth structures on north and south rotor caps. Provides sub-degree resolution (e.g., $1.8^\circ$/step).

### 1.1.2 Step Angle Derivation
For a stepper motor with $N_s$ stator teeth and $N_r$ rotor teeth, excited by $m$ phases:

$$\theta_s = \frac{|N_s - N_r|}{N_s \cdot N_r} \times 360^\circ = \frac{360^\circ}{m \cdot N_r}$$

#### Stepper Motor Operating Parameters:
- **Stepping Rate ($f_s$):** Pulses per second (pps). Motor shaft rotational speed $N$ in RPM is:
  $$N = \frac{\theta_s \cdot f_s}{360^\circ} \times 60 = \frac{f_s}{m \cdot N_r} \times 60 \quad [\text{RPM}]$$
- **Holding Torque:** Maximum static torque applied to an energized motor shaft without causing continuous rotation.
- **Detent Torque:** Residual torque present when stator windings are completely de-energized (caused by PM rotor flux).
- **Microstepping:** Driving stator phases with micro-stepped sinusoidal current ratios ($i_A = I_m \cos\theta, i_B = I_m \sin\theta$) to split physical step angles into up to 256 micro-steps, eliminating mechanical resonance.

---

## 1.2 Switched Reluctance Motors (SRM)

SRMs feature salient stator and rotor poles with concentrated stator windings and no rotor windings or permanent magnets.

### 1.2.1 Magnetic Co-Energy & Reluctance Torque Derivation
The instantaneous electromagnetic torque produced by one phase of an SRM is derived from co-energy $W'$:

$$T_e(\theta, i) = \left. \frac{\partial W'(\theta, i)}{\partial \theta} \right|_{i = \text{const}}$$

Where magnetic co-energy $W'(\theta, i) = \int_0^i \psi(\theta, i') di'$.

Under linear (unsaturated) magnetic conditions, flux linkage $\psi(\theta, i) = L(\theta) \cdot i$.
Thus:
$$W'(\theta, i) = \int_0^i L(\theta) i' di' = \frac{1}{2} L(\theta) i^2$$

Differentiating with respect to rotor position $\theta$:
$$T_e(\theta, i) = \frac{1}{2} i^2 \frac{dL(\theta)}{d\theta}$$

```
SRM Inductance & Torque Profiles:
   L(θ) (Inductance)
    ▲       ┌─────────┐
    │      /           \
    │     /             \
    └────┴───────────────┴──────────► θ (Rotor Position)
         θ1   θ2      θ3   θ4
   dL/dθ
    ▲         ┌───────┐
    │         │ positive│  (Motoring Torque Region: dL/dθ > 0)
   0├─────────┴───────┴─────────────► θ
    │                 │ negative│  (Generating Torque Region: dL/dθ < 0)
    ▼                 └─────────┘
```

#### Key Physical Principles:
1. Torque magnitude is proportional to current squared ($i^2$), making torque direction **independent of current polarity**.
2. Positive motoring torque is generated **only when current flows while inductance is increasing** ($\frac{dL}{d\theta} > 0$).
3. If current persists into the decreasing inductance region ($\frac{dL}{d\theta} < 0$), negative braking torque is produced.

### 1.2.2 Asymmetric Bridge Converter Topology

```
   + DC Bus ─────────────────┬───────────────────┬───────────────────
                             │                   │
                            [S1] (Top Switch)   [D2] (Diode)
                             │                   │
                             ├─────[Phase L]─────┤
                             │                   │
                            [D1] (Diode)        [S2] (Bottom Switch)
                             │                   │
   - DC Bus ─────────────────┴───────────────────┴───────────────────
```

- **Excitation Mode (S1, S2 ON):** DC bus voltage $+V_{dc}$ is applied across phase winding $L$. Current builds up rapidly.
- **Freewheeling Mode (S1 ON, S2 OFF):** Zero voltage loop; current circulates through S1 and D1.
- **Demagnetization Mode (S1, S2 OFF):** Diodes D1 and D2 conduct, applying $-V_{dc}$ across winding to rapidly extinguish phase current before $\frac{dL}{d\theta}$ becomes negative.

---

# Module 2: Permanent Magnet Synchronous (PMSM) & Brushless DC (BLDC) Motors

## 2.1 Brushless DC (BLDC) Motors

BLDC motors feature trapezoidal back-EMF and are fed by 120° block-commutated rectangular stator currents.

```
BLDC Electronic Commutation Gating (120° Conduction Scheme):
   Hall A ──┐┌─────────┐         ┌─────────┐
          ──┘└─────────┘─────────┘─────────┘
   Hall B ──────┐┌─────────┐         ┌─────────┐
          ──────┘└─────────┘─────────┘─────────┘
   Hall C ──────────┐┌─────────┐         ┌─────
          ──────────┘└─────────┘─────────┘
   Phase A  +I ┌─────┐
            -I       └─────┐
```

### 2.1.1 Torque Equation & Electronic Commutation
At any instant during 120° conduction, two phase windings conduct in series.

- Flat-top value of phase back-EMF: $E_p = K_e \omega_m$.
- Phase current: $I$.
- Electromagnetic Power: $P_e = 2 E_p I = 2 (K_e \omega_m) I$.

Electromagnetic Torque $T_e$:
$$T_e = \frac{P_e}{\omega_m} = 2 K_e I = K_t I$$
where $K_t = 2 K_e$ is the motor torque constant ($\text{N}\cdot\text{m/A}$).

---

## 2.2 Permanent Magnet Synchronous Motors (PMSM)

PMSMs feature sinusoidal back-EMF waveforms and are driven by sinusoidal Field Oriented Control (FOC).

### 2.2.1 $d-q$ Axis Dynamic Mathematical Model
Transforming 3-phase stator variables into the rotor-fixed $d-q$ reference frame via Park Transformation:

$$v_d = R_s i_d + \frac{d\lambda_d}{dt} - \omega_e \lambda_q$$
$$v_q = R_s i_q + \frac{d\lambda_q}{dt} + \omega_e \lambda_d$$

Where flux linkages are:
$$\lambda_d = L_d i_d + \lambda_{pm}$$
$$\lambda_q = L_q i_q$$

Substituting flux linkages:
$$v_d = R_s i_d + L_d \frac{di_d}{dt} - \omega_e L_q i_q$$
$$v_q = R_s i_q + L_q \frac{di_q}{dt} + \omega_e (L_d i_d + \lambda_{pm})$$

### 2.2.2 Electromagnetic Torque Equation
$$T_e = \frac{3}{2} P \left( \lambda_d i_q - \lambda_q i_d \right) = \frac{3}{2} P \left[ \lambda_{pm} i_q + (L_d - L_q) i_d i_q \right]$$
where $P$ is the number of pole pairs.

#### Torque Breakdown:
1. **Permanent Magnet Alignment Torque ($\frac{3}{2} P \lambda_{pm} i_q$):** Produced by interaction of $i_q$ with rotor PM flux.
2. **Reluctance Torque ($\frac{3}{2} P (L_d - L_q) i_d i_q$):** Produced by rotor magnetic saliency ($L_q > L_d$ for Interior PM motors, IPMSM).

---

## 2.3 Field Oriented Control (FOC) Architecture

FOC decouples flux-producing current ($i_d$) and torque-producing current ($i_q$), providing DC motor-like dynamic control response.

```mermaid
flowchart TD
    SpeedRef[Speed Ref w_ref] --> SpeedPI[Speed PI Controller]
    SpeedPI --> IqRef[Iq* Torque Reference]
    IdRef[Id* = 0 or MTPA Reference] --> IdPI[Id PI Controller]
    IqRef --> IqPI[Iq PI Controller]
    
    CurrentFB[Measured Phase Currents i_a, i_b] --> Clarke[Clarke Trans abc -> alpha-beta]
    Encoder[Rotor Angle theta_e] --> Park[Park Trans alpha-beta -> d-q]
    Clarke --> Park
    Park --> IdFB[i_d] & IqFB[i_q]
    
    IdFB --> IdPI
    IqFB --> IqPI
    
    IdPI --> Vd[Vd*]
    IqPI --> Vq[Vq*]
    Vd & Vq & Encoder --> InvPark[Inverse Park d-q -> alpha-beta]
    InvPark --> SVPWM[Space Vector PWM]
    SVPWM --> Inverter[3-Phase Inverter] --> PMSM[PMSM Motor]
```

---

# Module 3: Synchronous Reluctance Motors (SyRM) & Linear Electric Motors

## 3.1 Synchronous Reluctance Motors (SyRM)
SyRM features a stator identical to a 3-phase AC induction motor and a rotor engineered with high magnetic anisotropy (flux barriers to maximize saliency ratio $L_d / L_q > 4$).

- Torque equation (with $\lambda_{pm} = 0$):
  $$T_e = \frac{3}{2} P (L_d - L_q) i_d i_q = \frac{3}{4} P (L_d - L_q) I_m^2 \sin(2\gamma)$$
  where $\gamma$ is the current vector angle relative to the $d$-axis. Maximum torque per ampere (MTPA) occurs at $\gamma = 45^\circ$.

---

## 3.2 Linear Induction Motors (LIM)

If a 3-phase rotary induction motor is cut radially and laid out flat, it forms a Linear Induction Motor (LIM).

### 3.2.1 Synchronous Linear Velocity & Thrust Equations
Synchronous linear velocity $v_s$:
$$v_s = 2 w \cdot f \quad [\text{m/s}]$$
where $w$ is the pole pitch (meters) and $f$ is supply frequency (Hz).

Actual linear speed $v$:
$$v = v_s (1 - s)$$
where $s$ is linear slip.

Linear Electromagnetic Thrust $F_x$:
$$F_x = \frac{P_e}{v_s} = \frac{3 I_2'^2 R_2' / s}{v_s} \quad [\text{N}]$$

#### Key LIM Phenomena:
- **Transverse Edge Effect:** Current distortion at primary lateral edges reduces effective thrust.
- **End Effect:** Discontinuity at entry and exit edges creates braking waves in secondary sheet.

---

# Module 4: Servomotors, PMDC, Hysteresis & Universal Motors

## 4.1 AC Servomotors
Two-phase induction motors with high rotor resistance ($R/X > 1.0$) designed for zero negative-slope torque instability and smooth positional tracking.

### Transfer Function Derivation:
$$G(s) = \frac{\Theta(s)}{V_c(s)} = \frac{K_m}{s (\tau_m s + 1)}$$
where $K_m$ is motor gain constant and $\tau_m = J / B_m$ is electromechanical time constant.

---

# Module 5: Comprehensive Solved Industrial Numericals

## Numerical 1: Stepper Motor Step Angle & Pulse Speed
**Problem Statement:**  
A hybrid stepper motor has 8 stator main poles with 5 teeth on each pole ($N_s = 40\text{ teeth}$). The rotor has 50 teeth ($N_r = 50$). The motor is driven by a 4-phase controller.
Calculate:
1. The step angle $\theta_s$ of the motor.
2. The stepping pulse rate $f_s$ (pps) required to achieve a shaft rotation speed of $600\text{ RPM}$.
3. The number of pulses required to rotate the shaft through exactly $108^\circ$.

### Solution:

#### Step 1: Step Angle ($\theta_s$)
$$\theta_s = \frac{|N_s - N_r|}{N_s \cdot N_r} \times 360^\circ = \frac{|40 - 50|}{40 \times 50} \times 360^\circ = \frac{10}{2000} \times 360^\circ = 0.005 \times 360^\circ = 1.8^\circ/\text{step}$$

#### Step 2: Pulse Rate ($f_s$) for 600 RPM
$$N = \frac{\theta_s \cdot f_s}{360^\circ} \times 60$$

$$600 = \frac{1.8 \cdot f_s}{360} \times 60 = \frac{1.8 \cdot f_s}{6} = 0.3 \cdot f_s$$

$$f_s = \frac{600}{0.3} = 2000\text{ pulses/second (pps)}$$

#### Step 3: Pulses for $108^\circ$ Rotation
$$\text{Number of Pulses } n_p = \frac{\text{Total Angle}}{\text{Step Angle}} = \frac{108^\circ}{1.8^\circ/\text{step}} = 60\text{ pulses}$$

$\blacksquare$

---

## Numerical 2: SRM Reluctance Torque Calculation
**Problem Statement:**  
A $6/4$ pole Switched Reluctance Motor has a phase inductance profile that varies linearly with rotor position $\theta$:
- Unaligned position ($\theta = 0^\circ$): $L_{\text{unaligned}} = 10\text{ mH}$.
- Aligned position ($\theta = 30^\circ$): $L_{\text{aligned}} = 80\text{ mH}$.
The phase winding carries a constant current of $20\text{ A}$ while the rotor turns from $\theta = 0^\circ$ to $\theta = 30^\circ$.

Calculate:
1. The rate of change of inductance with respect to rotor position $\frac{dL}{d\theta}$ in $\text{H/rad}$.
2. The developed electromagnetic torque $T_e$ during the motoring region.
3. The mechanical work done per phase stroke in Joules.

### Solution:

#### Step 1: Convert Angle to Radians
$$\Delta \theta = 30^\circ = 30 \times \frac{\pi}{180} = \frac{\pi}{6}\text{ radians} \approx 0.5236\text{ rad}$$

$$\Delta L = L_{\text{aligned}} - L_{\text{unaligned}} = 80\text{ mH} - 10\text{ mH} = 70\text{ mH} = 0.070\text{ H}$$

#### Step 2: Rate of Change of Inductance ($\frac{dL}{d\theta}$)
$$\frac{dL}{d\theta} = \frac{\Delta L}{\Delta \theta} = \frac{0.070}{0.5236} = 0.13368\text{ H/rad}$$

#### Step 3: Electromagnetic Torque ($T_e$)
$$T_e = \frac{1}{2} i^2 \frac{dL}{d\theta} = \frac{1}{2} (20)^2 (0.13368) = \frac{1}{2} (400) (0.13368) = 200 \times 0.13368 = 26.736\text{ N}\cdot\text{m}$$

#### Step 4: Mechanical Work Done per Stroke
$$W_{\text{mech}} = T_e \cdot \Delta \theta = 26.736 \times 0.5236 = 14.00\text{ Joules}$$

$\blacksquare$

---

## Numerical 3: PMSM Torque & FOC Decomposition
**Problem Statement:**  
An Interior Permanent Magnet Synchronous Motor (IPMSM) has the following parameters:
- Pole pairs $P = 3$.
- PM flux linkage $\lambda_{pm} = 0.15\text{ Wb}$.
- Direct-axis inductance $L_d = 2.5\text{ mH}$.
- Quadrature-axis inductance $L_q = 6.0\text{ mH}$.

If the FOC drive commands currents $i_d = -15\text{ A}$ (field weakening) and $i_q = 30\text{ A}$:
1. Calculate the PM alignment torque component.
2. Calculate the reluctance torque component.
3. Calculate the total electromagnetic torque $T_e$.

### Solution:

#### Step 1: PM Alignment Torque Component ($T_{\text{pm}}$)
$$T_{\text{pm}} = \frac{3}{2} P \lambda_{pm} i_q = \frac{3}{2} \times 3 \times 0.15 \times 30 = 4.5 \times 4.5 = 20.25\text{ N}\cdot\text{m}$$

#### Step 2: Reluctance Torque Component ($T_{\text{rel}}$)
$$T_{\text{rel}} = \frac{3}{2} P (L_d - L_q) i_d i_q$$

$$L_d - L_q = 2.5\text{ mH} - 6.0\text{ mH} = -3.5\text{ mH} = -0.0035\text{ H}$$

$$T_{\text{rel}} = \frac{3}{2} \times 3 \times (-0.0035) \times (-15) \times (30)$$
$$T_{\text{rel}} = 4.5 \times (-0.0035) \times (-450) = 4.5 \times 1.575 = 7.0875\text{ N}\cdot\text{m}$$

#### Step 3: Total Electromagnetic Torque ($T_e$)
$$T_e = T_{\text{pm}} + T_{\text{rel}} = 20.25 + 7.0875 = 27.3375\text{ N}\cdot\text{m} \approx 27.34\text{ N}\cdot\text{m}$$

$\blacksquare$

---
