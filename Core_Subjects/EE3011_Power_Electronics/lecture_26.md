# Lecture 26: 3-Phase AC Voltage Controllers & Neutral Current Analysis

**Course:** EE3011 — Power Electronics  
**Target Audience:** III B.Tech EEE Students (NIT Andhra Pradesh)  
**Duration:** 50 Minutes  
**Unit:** Unit V: AC Controllers & Advanced Topologies  

* **Available Formats:** [LaTeX Source File](file:///C:/Users/sriph/Downloads/EED Material/Core_Subjects/EE3011_Power_Electronics/lecture_26.tex) | [Faculty Guide](file:///C:/Users/sriph/Downloads/EED Material/Core_Subjects/EE3011_Power_Electronics/faculty_notes/lecture_26_faculty.md)

---

## 1. 50-Minute Lecture Execution Plan
* **00:00 – 10:00 (10 mins):** Physical introduction, historical evolution, and prerequisite semiconductor physics review.
* **10:00 – 30:00 (20 mins):** First-principles mathematical formulation, device operating modes, and circuit derivations.
* **30:00 – 40:00 (10 mins):** Worked GATE/IIT-level engineering numerical problem with step-by-step calculations.
* **40:00 – 50:00 (10 mins):** Embedded interactive visual simulation demonstration & student diagnostic check.

---

## 2. First-Principles Physical Foundation & Subtopic Analysis

### 2.1 Physics & Operational Mechanics
Power electronics operates at the boundary of solid-state physics and high-power circuit synthesis. In Lecture 26, we evaluate 3-Phase AC Voltage Controllers & Neutral Current Analysis. The primary governing equations describe the transport of charge carriers and energy balance.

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
$$v_s(t) = L \frac{di_L(t)}{dt} + R i_L(t) + v_o(t)$$

Taking the average over one switching period $T_s = 1/f_s$:
$$V_o = \frac{1}{T_s} \int_0^{T_s} v_o(t) dt$$

### 3.2 Volt-Second Balance Principle
For steady-state inductor operation, the net change in inductor flux linkages over a full cycle must equal zero:
$$\int_0^{T_s} v_L(t) dt = 0 \implies V_{L,ON} T_{on} + V_{L,OFF} T_{off} = 0$$

### 3.3 Converter Efficiency & Loss Analysis
$$\eta = \frac{P_{out}}{P_{out} + P_{cond} + P_{sw} + P_{gate}} \times 100\%$$

---

## 4. GATE/IIT-Level Solved Engineering Numerical Problem

### Problem Statement:
A power converter operating under the conditions of Lecture 26 is energized from a $V_s = 230\text{ V}$ source. The load consists of $R = 10\ \Omega$, $L = 20\text{ mH}$, and the switching frequency is $f_s = 20\text{ kHz}$. Calculate the average output voltage $V_o$, peak-to-peak inductor ripple current $\Delta I_L$, and total device conduction loss assuming $R_{ds(on)} = 0.05\ \Omega$.

### Step-by-Step Solution:

**Step 1: Compute Average Output Voltage ($V_o$)**
$$V_o = D \cdot V_s = 0.6 \times 230\text{ V} = 138.0\text{ V}$$

**Step 2: Calculate Inductor Ripple Current ($\Delta I_L$)**
$$\Delta I_L = \frac{V_s - V_o}{L} T_{on} = \frac{230 - 138}{20 \times 10^{-3}} \times \frac{0.6}{20000} = 0.138\text{ A}$$

**Step 3: Calculate RMS Current & Conduction Losses ($P_{cond}$)**
$$I_{rms} = \frac{V_o}{R} = \frac{138}{10} = 13.8\text{ A}$$
$$P_{cond} = I_{rms}^2 \cdot R_{ds(on)} = (13.8)^2 \times 0.05 = 9.522\text{ W}$$

*Final Answers:* $V_o = 138.0\text{ V}$, $\Delta I_L = 0.138\text{ A}$, $P_{cond} = 9.52\text{ W}$.

---

## 5. Checkpoint & Quick Review Questions
1. **Q1:** What is the primary physical constraint governing inductor volt-second balance?  
   *Answer:* The condition of zero net flux accumulation over a complete switching cycle to prevent magnetic core saturation.
2. **Q2:** How does increasing switching frequency $f_s$ affect passives size vs switching losses?  
   *Answer:* Higher $f_s$ reduces required $L$ and $C$ sizes, but linearly increases device switching losses ($P_{sw} = \frac{1}{2} V I f_s (t_r + t_f)$).
