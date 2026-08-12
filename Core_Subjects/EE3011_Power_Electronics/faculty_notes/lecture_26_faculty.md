# Faculty Teaching & Delivery Guide: Lecture 26

**Course:** EE3011 — Power Electronics  
**Lecture Title:** 3-Phase AC Voltage Controllers & Neutral Current Analysis  
**Unit:** Unit V: AC Controllers & Advanced Topologies  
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
* M.H. Rashid, *Power Electronics: Circuits, Devices, and Applications*, 4th Ed., Ch. 4.
* P.S. Bimbhra, *Power Electronics*, 7th Ed., Khanna Publishers.
* Ned Mohan et al., *Power Electronics: Converters, Applications, and Design*, 3rd Ed., Wiley.

---

## 5. In-Class Assessment / Quiz Question Prompt
Derive the expression for output voltage V_o for Lecture 26. Given V_s = 100 V, f_s = 50 kHz, calculate the required inductance L to limit current ripple delta I_L to 5%.
