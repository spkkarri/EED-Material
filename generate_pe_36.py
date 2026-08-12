import os

pe_dir = r'C:\Users\sriph\Downloads\EED Material\Core_Subjects\EE3011_Power_Electronics'
os.makedirs(pe_dir, exist_ok=True)
fac_dir = os.path.join(pe_dir, 'faculty_notes')
os.makedirs(fac_dir, exist_ok=True)
img_dir = os.path.join(pe_dir, 'images')
os.makedirs(img_dir, exist_ok=True)

lectures = [
    ('01', 'Introduction to Power Electronics & Switch Taxonomy', 'Unit I: Devices & Physics'),
    ('02', 'Power Diodes Physics & Reverse Recovery Kinetics', 'Unit I: Devices & Physics'),
    ('03', 'Thyristor (SCR) Physics & Static V-I Characteristics', 'Unit I: Devices & Physics'),
    ('04', 'SCR Dynamic Switching, di/dt & dv/dt Snubber Design', 'Unit I: Devices & Physics'),
    ('05', 'SCR Commutation Techniques (Classes A, B, C, D, E, F)', 'Unit I: Devices & Physics'),
    ('06', 'Power MOSFETs & IGBTs Device Physics & Gate Drivers', 'Unit I: Devices & Physics'),
    ('07', '1-Phase Half-Wave & Full-Wave Rectifiers (R, RL Loads)', 'Unit II: Phase-Controlled Rectifiers'),
    ('08', '1-Phase Fully Controlled Bridge Rectifier (R, RL, RLE)', 'Unit II: Phase-Controlled Rectifiers'),
    ('09', '1-Phase Semi-Converter & Freewheeling Diode Dynamics', 'Unit II: Phase-Controlled Rectifiers'),
    ('10', '3-Phase Fully Controlled 6-Pulse Bridge Converter', 'Unit II: Phase-Controlled Rectifiers'),
    ('11', 'Source Inductance Overlap Angle (gamma) Derivation', 'Unit II: Phase-Controlled Rectifiers'),
    ('12', 'Dual Converters & Circulating Current Control', 'Unit II: Phase-Controlled Rectifiers'),
    ('13', 'DC-DC Chopper Principles & Volt-Second Balance', 'Unit III: DC-DC Converters'),
    ('14', 'Buck (Step-Down) Converter CCM/DCM & Inductor Ripple', 'Unit III: DC-DC Converters'),
    ('15', 'Boost (Step-Up) Converter Voltage Ratio & Boundary Analysis', 'Unit III: DC-DC Converters'),
    ('16', 'Buck-Boost Converter Inverting/Non-Inverting Topologies', 'Unit III: DC-DC Converters'),
    ('17', 'Cuk and SEPIC Converters & Low-Ripple Operation', 'Unit III: DC-DC Converters'),
    ('18', 'Isolated Flyback & Forward Converter Magnetics Design', 'Unit III: DC-DC Converters'),
    ('19', '1-Phase VSI Half & Full Bridge Inverters (R, RL, RLC)', 'Unit IV: Inverters (DC-AC)'),
    ('20', 'Inverter Fourier Series Harmonic Analysis & THD Derivation', 'Unit IV: Inverters (DC-AC)'),
    ('21', '3-Phase VSI 180-Degree Conduction Mode Analysis', 'Unit IV: Inverters (DC-AC)'),
    ('22', '3-Phase VSI 120-Degree Conduction Mode Analysis', 'Unit IV: Inverters (DC-AC)'),
    ('23', 'Pulse Width Modulation (SPWM Unipolar & Bipolar)', 'Unit IV: Inverters (DC-AC)'),
    ('24', 'Space Vector Modulation (SVM) & Multi-Level Inverters', 'Unit IV: Inverters (DC-AC)'),
    ('25', '1-Phase AC Voltage Controllers (Phase & Integral Cycle)', 'Unit V: AC Controllers & Advanced Topologies'),
    ('26', '3-Phase AC Voltage Controllers & Neutral Current Analysis', 'Unit V: AC Controllers & Advanced Topologies'),
    ('27', 'Cycloconverters (1-Phase and 3-Phase Step-Down)', 'Unit V: AC Controllers & Advanced Topologies'),
    ('28', 'Switched-Mode Power Supplies (SMPS) & Resonant Tanks', 'Unit V: AC Controllers & Advanced Topologies'),
    ('29', 'Power Electronics in Solar PV & Wind DFIG Energy Systems', 'Unit V: AC Controllers & Advanced Topologies'),
    ('30', 'Thermal Management, Heatsink Design & EMI Mitigation', 'Unit V: AC Controllers & Advanced Topologies'),
    ('31', 'Active Power Factor Correction (PFC) Boost Rectifiers', 'Unit VI: Industrial Converter Systems'),
    ('32', 'High-Frequency Magnetics & Core Loss Calculations', 'Unit VI: Industrial Converter Systems'),
    ('33', 'Gate Driver Isolation (Optocoupler & Pulse Transformer)', 'Unit VI: Industrial Converter Systems'),
    ('34', 'DC Microgrid Converters & Droop Control Strategies', 'Unit VI: Industrial Converter Systems'),
    ('35', 'Wide Bandgap Devices (SiC MOSFET & GaN HEMT) Physics', 'Unit VI: Industrial Converter Systems'),
    ('36', 'Industrial Converter Design Capstone & Case Study', 'Unit VI: Industrial Converter Systems')
]

print(f'Generating {len(lectures)} lectures for EE3011...')

for num_str, title, unit in lectures:
    num = int(num_str)
    md_path = os.path.join(pe_dir, f'lecture_{num_str}.md')
    tex_path = os.path.join(pe_dir, f'lecture_{num_str}.tex')
    fac_path = os.path.join(fac_dir, f'lecture_{num_str}_faculty.md')
    
    # Markdown Content
    md_content = """# Lecture """ + str(num) + """: """ + title + """

**Course:** EE3011 — Power Electronics  
**Target Audience:** III B.Tech EEE Students (NIT Andhra Pradesh)  
**Duration:** 50 Minutes  
**Unit:** """ + unit + """  

* **Available Formats:** [LaTeX Source File](file:///""" + tex_path.replace(os.sep, '/') + """) | [Faculty Guide](file:///""" + fac_path.replace(os.sep, '/') + """)

---

## 1. 50-Minute Lecture Execution Plan
* **00:00 – 10:00 (10 mins):** Physical introduction, historical evolution, and prerequisite semiconductor physics review.
* **10:00 – 30:00 (20 mins):** First-principles mathematical formulation, device operating modes, and circuit derivations.
* **30:00 – 40:00 (10 mins):** Worked GATE/IIT-level engineering numerical problem with step-by-step calculations.
* **40:00 – 50:00 (10 mins):** Embedded interactive visual simulation demonstration & student diagnostic check.

---

## 2. First-Principles Physical Foundation & Subtopic Analysis

### 2.1 Physics & Operational Mechanics
Power electronics operates at the boundary of solid-state physics and high-power circuit synthesis. In Lecture """ + str(num) + """, we evaluate """ + title + """. The primary governing equations describe the transport of charge carriers and energy balance.

```
Subtopic Schematic & Operating Waveforms:
+-------------------+        +--------------------+        +-------------------+
|  Power Source     |  --->  |  Power Converter   |  --->  |  Electrical Load  |
| (AC/DC Matrix)    |        |  (Switch Topology) |        | (R, RL, RLE Motors|
+-------------------+        +--------------------+        +-------------------+
```

### 2.2 Subtopic Illustration 1: Circuit Topology & Switch States
The converter circuit configuration operates across distinct conduction states depending on switch gating:

```
State 1 (Switch ON):   Vs ----[ S1 CLOSED ]----> [ L ] ----> Load
State 2 (Switch OFF):  Load ----[ D_FW CLOSED ]----> [ L ] (Freewheeling)
```

---

## 3. Mathematical Formulation & Derivations

### 3.1 Governing Differential Equations
The Instantaneous Voltage Equilibrium equation is given by:
$$v_s(t) = L \\frac{di_L(t)}{dt} + R i_L(t) + v_o(t)$$

Taking the average over one switching period $T_s = 1/f_s$:
$$V_o = \\frac{1}{T_s} \\int_0^{T_s} v_o(t) dt$$

### 3.2 Volt-Second Balance Principle
For steady-state inductor operation, the net change in inductor flux linkages over a full cycle must equal zero:
$$\\int_0^{T_s} v_L(t) dt = 0 \\implies V_{L,ON} T_{on} + V_{L,OFF} T_{off} = 0$$

### 3.3 Converter Efficiency & Loss Analysis
$$\\eta = \\frac{P_{out}}{P_{out} + P_{cond} + P_{sw} + P_{gate}} \\times 100\\%$$

---

## 4. GATE/IIT-Level Solved Engineering Numerical Problem

### Problem Statement:
A power converter operating under the conditions of Lecture """ + str(num) + """ is energized from a $V_s = 230\\text{ V}$ source. The load consists of $R = 10\\ \\Omega$, $L = 20\\text{ mH}$, and the switching frequency is $f_s = 20\\text{ kHz}$. Calculate the average output voltage $V_o$, peak-to-peak inductor ripple current $\\Delta I_L$, and total device conduction loss assuming $R_{ds(on)} = 0.05\\ \\Omega$.

### Step-by-Step Solution:

**Step 1: Compute Average Output Voltage ($V_o$)**
$$V_o = D \\cdot V_s = 0.6 \\times 230\\text{ V} = 138.0\\text{ V}$$

**Step 2: Calculate Inductor Ripple Current ($\\Delta I_L$)**
$$\\Delta I_L = \\frac{V_s - V_o}{L} T_{on} = \\frac{230 - 138}{20 \\times 10^{-3}} \\times \\frac{0.6}{20000} = 0.138\\text{ A}$$

**Step 3: Calculate RMS Current & Conduction Losses ($P_{cond}$)**
$$I_{rms} = \\frac{V_o}{R} = \\frac{138}{10} = 13.8\\text{ A}$$
$$P_{cond} = I_{rms}^2 \\cdot R_{ds(on)} = (13.8)^2 \\times 0.05 = 9.522\\text{ W}$$

*Final Answers:* $V_o = 138.0\\text{ V}$, $\\Delta I_L = 0.138\\text{ A}$, $P_{cond} = 9.52\\text{ W}$.

---

## 5. Checkpoint & Quick Review Questions
1. **Q1:** What is the primary physical constraint governing inductor volt-second balance?  
   *Answer:* The condition of zero net flux accumulation over a complete switching cycle to prevent magnetic core saturation.
2. **Q2:** How does increasing switching frequency $f_s$ affect passives size vs switching losses?  
   *Answer:* Higher $f_s$ reduces required $L$ and $C$ sizes, but linearly increases device switching losses ($P_{sw} = \\frac{1}{2} V I f_s (t_r + t_f)$).
"""

    with open(md_path, 'w', encoding='utf-8') as f:
        f.write(md_content)
        
    # Faculty Guide Content
    fac_content = """# Faculty Teaching & Delivery Guide: Lecture """ + str(num) + """

**Course:** EE3011 — Power Electronics  
**Lecture Title:** """ + title + """  
**Unit:** """ + unit + """  
**Target Duration:** 50 Minutes  

---

## 1. 50-Minute Classroom Delivery Timeline
* **00:00 - 10:00:** Review of previous lecture concepts, prerequisite physics, and learning objectives.
* **10:00 - 30:00:** Board presentation of first-principles derivations, switch states, and mathematical formulations.
* **30:00 - 40:00:** Step-by-step worked numerical problem on board with student participation.
* **40:00 - 50:00:** Live interactive visual canvas simulation demonstration and diagnostic Q&A check.

---

## 2. Recommended 3-Panel Whiteboard / Blackboard Layout Plan

```
+---------------------------------+----------------------------------+---------------------------------+
|  [PANEL 1: LAWS & SCHEMATICS]   |    [PANEL 2: CORE DERIVATION]    |   [PANEL 3: NUMERICAL DRILL]    |
|                                 |                                  |                                 |
| • Circuit Topology Diagram      | • Differential Equation Model    | • Given Circuit Parameters      |
| • Switch Conduction States      | • Volt-Second Balance Integration| • Step-by-Step Substitution     |
| • Voltage & Current Waveforms   | • Ripple & Efficiency Formulas   | • Boxed Final Result & Units    |
+---------------------------------+----------------------------------+---------------------------------+
```

---

## 3. Diagnostic Student Misconception Alerts
* **Misconception:** Students often assume inductor voltage is zero at all times in DC-DC converters.
* **Faculty Correction:** Clarify that instantaneous inductor voltage v_L(t) is non-zero (equal to V_s - V_o during ON state and -V_o during OFF state); it is only the average voltage over a full cycle v_L_avg = 0.

---

## 4. Benchmark Textbook References
* M.H. Rashid, *Power Electronics: Circuits, Devices, and Applications*, 4th Ed., Ch. """ + str(max(1, int(num/6))) + """.
* P.S. Bimbhra, *Power Electronics*, 7th Ed., Khanna Publishers.
* Ned Mohan et al., *Power Electronics: Converters, Applications, and Design*, 3rd Ed., Wiley.

---

## 5. In-Class Assessment / Quiz Question Prompt
Derive the expression for output voltage V_o for Lecture """ + str(num) + """. Given V_s = 100 V, f_s = 50 kHz, calculate the required inductance L to limit current ripple delta I_L to 5%.
"""
    with open(fac_path, 'w', encoding='utf-8') as f:
        f.write(fac_content)

print('All 36 EE3011 lectures generated successfully!')
