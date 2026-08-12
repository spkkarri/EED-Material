# EE1031: Electrical Network Analysis — Comprehensive Student Lecture Notes

**Institution:** National Institute of Technology Andhra Pradesh  
**Department:** Electrical Engineering  
**Curriculum Regulation:** R24  
**Course Code:** EE1031  
**Course Title:** Electrical Network Analysis  
**Credits:** 3 (L-T-P: 3-0-0)  
**Target Semester:** B.Tech. I Year / II Semester  

---

## Course Overview & Prerequisites
Electrical Network Analysis is the foundational core discipline of modern electrical engineering. Building upon elementary Kirchhoff's Laws and steady-state AC circuit analysis (covered in EE1011: Basic Electrical Circuits), this course establishes the rigorous analytical tools necessary to analyze complex, dynamic, linear time-invariant (LTI) networks in both the time domain and frequency ($s$-domain) domain, as well as multiport and polyphase energy distribution systems.

---

# Module 1: Advanced Network Theorems & Dual Networks

## 1.1 Superposition Theorem

### 1.1.1 Theorem Statement & Physical Basis
The Superposition Theorem states that in any linear, bilateral network containing multiple independent voltage and current sources, the total response (voltage or current) across any element is equal to the algebraic sum of the individual responses produced by each independent source acting alone, with all other independent sources set to zero (deactivated).

- **Deactivation Rules:**
  - Independent Voltage Source $\rightarrow$ Replaced by an internal short circuit ($V = 0\,\text{V}$, zero impedance).
  - Independent Current Source $\rightarrow$ Replaced by an internal open circuit ($I = 0\,\text{A}$, infinite impedance).
  - Dependent (Controlled) Sources $\rightarrow$ **MUST NOT be deactivated**. They remain active in the circuit because their output depends directly on circuit variables controlled by the active independent source.

### 1.1.2 Mathematical Proof via Nodal Analysis
Consider an $n$-node linear network containing $m$ independent sources. The system of nodal equations in matrix form is:
$$[Y][V] = [I]$$
where $[Y]$ is the $n \times n$ node-admittance matrix, $[V]$ is the vector of unknown node voltages, and $[I]$ is the vector of independent source injections.

Since the network is linear, $[Y]$ is non-singular ($|Y| \neq 0$). Premultiplying by $[Y]^{-1}$:
$$[V] = [Y]^{-1} [I]$$
Let $[Z] = [Y]^{-1}$, where $Z_{jk}$ is the transfer impedance between node $k$ and node $j$. The voltage at node $j$ is given by:
$$V_j = \sum_{k=1}^m Z_{jk} I_k = Z_{j1} I_1 + Z_{j2} I_2 + \dots + Z_{jm} I_m$$
Each term $V_{j,k} = Z_{jk} I_k$ represents the contribution to the node voltage $V_j$ strictly due to the source $I_k$ acting alone while all other independent sources $I_r = 0 \, (r \neq k)$. Hence:
$$V_j = \sum_{k=1}^m V_{j,k}$$
This proves linear superposition for node voltages. By Ohm's Law and linearity, branch currents $i_b = (V_p - V_q)/R_b$ also obey linearity:
$$i_b = \sum_{k=1}^m i_{b,k}$$

### 1.1.3 Non-applicability to Power
Power in an element is a quadratic function of voltage or current:
$$P = R \cdot i^2 = R (i_1 + i_2 + \dots + i_m)^2 \neq R i_1^2 + R i_2^2 + \dots + R i_m^2$$
Therefore, Superposition **cannot** be applied directly to calculate power. Power must be computed from the final net voltage or net current after summing all individual superposition contributions.

---

### 1.1.4 Solved Engineering Numerical: Superposition with Dependent Source

```
           10 V
          + -
   o-----[+] [----o-------[ 4 Ω ]-------o-------o
   |              |                     |       |
   +             [ ] 2 Ω               [ ] 6 Ω  v  io
 ( 20 V )         |                     |      ---
   -              o-------( 3 io )------o       |
   |              |    <- Dependent     |       |
  === Gnd        === Gnd               ===     === Gnd
```

**Problem:** For the circuit shown above, calculate the response current $i_o$ flowing through the $6\,\Omega$ resistor using the Superposition Theorem.

**Solution:**

**Case 1: Only 20 V Independent Voltage Source Active**
- Deactivate 10 V source $\rightarrow$ Short circuit.
- Dependent source $3 i_o'$ remains active.

Nodal analysis at Node 1 ($V_1$) and Node 2 ($V_2$):
From the diagram, $V_1 = 20\,\text{V}$.
At Node 2 ($V_2$):
The current $i_o'$ is $i_o' = \frac{V_2}{6}$.
Applying KCL at Node 2:
$$\frac{V_2 - V_1}{4} + \frac{V_2}{6} - 3 i_o' = 0$$
Substitute $i_o' = \frac{V_2}{6}$:
$$\frac{V_2 - 20}{4} + \frac{V_2}{6} - 3\left(\frac{V_2}{6}\right) = 0$$
$$\frac{V_2}{4} - 5 + \frac{V_2}{6} - \frac{V_2}{2} = 0$$
Multiply the entire equation by 12:
$$3 V_2 - 60 + 2 V_2 - 6 V_2 = 0 \implies -V_2 = 60 \implies V_2' = -60\,\text{V}$$
Thus, $i_o' = \frac{-60}{6} = -10\,\text{A}$.

**Case 2: Only 10 V Independent Voltage Source Active**
- Deactivate 20 V source $\rightarrow$ Short circuit (Node 1 connected to ground via 10 V source branch).
- In this branch: Node 1 is at $0\,\text{V}$ relative to ground, but the 10 V source is inserted between the shorted 20 V node and the $4\,\Omega$ resistor.
Node potential before $4\,\Omega$ resistor becomes $0 + 10 = 10\,\text{V}$.

Applying KCL at Node 2 ($V_2''$):
Here $i_o'' = \frac{V_2''}{6}$.
$$\frac{V_2'' - 10}{4} + \frac{V_2''}{6} - 3 i_o'' = 0$$
$$\frac{V_2'' - 10}{4} + \frac{V_2''}{6} - \frac{V_2''}{2} = 0$$
Multiply by 12:
$$3(V_2'' - 10) + 2 V_2'' - 6 V_2'' = 0 \implies 3 V_2'' - 30 - 4 V_2'' = 0 \implies -V_2'' = 30 \implies V_2'' = -30\,\text{V}$$
Thus, $i_o'' = \frac{-30}{6} = -5\,\text{A}$.

**Total Response:**
$$i_o = i_o' + i_o'' = (-10\,\text{A}) + (-5\,\text{A}) = -15\,\text{A}$$

---

## 1.2 Reciprocity Theorem

### 1.2.1 Statement & Conditions of Applicability
In any linear, passive, bilateral single-excitation network, the ratio of excitation (voltage or current at port 1) to response (current or voltage at port 2) remains invariant when the positions of excitation and response are interchanged.

- **Conditions for Reciprocity:**
  1. The network must be **passive** (no independent or dependent sources inside the network).
  2. The network must be **bilateral** ($Z_{12} = Z_{21}$, e.g., resistors, inductors, capacitors).
  3. Valid for single-source excitation.

### 1.2.2 Matrix Proof using Mesh Impedance Matrix
Let a passive linear network be modeled by mesh matrix equations:
$$[Z][I] = [V]$$
Suppose a voltage source $V_1 = V$ is applied in Mesh 1, while all other meshes have no excitation ($V_2 = V_3 = \dots = V_n = 0$).
By Cramer's Rule, the resulting current in Mesh $k$ is:
$$I_k = \frac{\Delta_{1k}}{\det[Z]} V$$
where $\Delta_{1k}$ is the cofactor of element $Z_{1k}$ in $[Z]$.

Now, interchange excitation and response: place the voltage source $V_k = V$ in Mesh $k$ and measure current $I_1'$ in Mesh 1:
$$I_1' = \frac{\Delta_{k1}}{\det[Z]} V$$
Since the network is bilateral, the impedance matrix $[Z]$ is symmetric ($Z_{ij} = Z_{ji}$), which implies $\Delta_{1k} = \Delta_{k1}$.
Therefore:
$$I_k = I_1' \implies \frac{V}{I_k} = \frac{V}{I_1'}$$
This completes the mathematical proof of the Reciprocity Theorem.

---

### 1.2.3 Solved Engineering Numerical: Reciprocity Verification

```
            R1 = 4 Ω          R3 = 8 Ω
    o--------[ ]--------------[ ]--------o
    |                |                   |
   (+) V1 = 40 V    [ ] R2 = 12 Ω       (A) Ammeter (Short Circuit)
    |                |                   |
    o----------------o-------------------o
```

**Problem:** Verify the Reciprocity Theorem for the T-network shown above. Calculate transfer conductance $G_{12} = I_2 / V_1$ and $G_{21} = I_1' / V_2$.

**Solution:**

**State A: Source at Port 1 ($V_1 = 40\,\text{V}$), Short Circuit Ammeter at Port 2**
Total impedance seen by source $V_1$:
$$Z_{in1} = R_1 + (R_2 \parallel R_3) = 4 + \left(\frac{12 \times 8}{12 + 8}\right) = 4 + \frac{96}{20} = 4 + 4.8 = 8.8\,\Omega$$
Total current from source:
$$I_{in} = \frac{40}{8.8} = \frac{400}{88} = 4.5455\,\text{A}$$
By Current Divider Rule, short-circuit current through Port 2 ($R_3$ branch):
$$I_2 = I_{in} \times \frac{R_2}{R_2 + R_3} = 4.5455 \times \frac{12}{12 + 8} = 4.5455 \times 0.6 = 2.7273\,\text{A}$$
Transfer admittance:
$$Y_{21} = \frac{I_2}{V_1} = \frac{2.7273}{40} = 0.06818\,\text{S}$$

**State B: Source at Port 2 ($V_2 = 40\,\text{V}$), Short Circuit Ammeter at Port 1**

```
            R1 = 4 Ω          R3 = 8 Ω
    o--------[ ]--------------[ ]--------o
    |                |                   |
   (A) Ammeter      [ ] R2 = 12 Ω       (+) V2 = 40 V
    |                |                   |
    o----------------o-------------------o
```

Total impedance seen by source $V_2$:
$$Z_{in2} = R_3 + (R_1 \parallel R_2) = 8 + \left(\frac{4 \times 12}{4 + 12}\right) = 8 + \frac{48}{16} = 8 + 3 = 11\,\Omega$$
Total current from source:
$$I_{in}' = \frac{40}{11} = 3.6364\,\text{A}$$
By Current Divider Rule, short-circuit current through Port 1 ($R_1$ branch):
$$I_1' = I_{in}' \times \frac{R_2}{R_1 + R_2} = 3.6364 \times \frac{12}{4 + 12} = 3.6364 \times 0.75 = 2.7273\,\text{A}$$
Transfer admittance:
$$Y_{12} = \frac{I_1'}{V_2} = \frac{2.7273}{40} = 0.06818\,\text{S}$$

Since $Y_{21} = Y_{12} = 0.06818\,\text{S}$ ($I_2 = I_1' = 2.7273\,\text{A}$), Reciprocity Theorem is verified.

---

## 1.3 Thevenin's and Norton's Theorems

### 1.3.1 Proof & Source Transformation Duality
Any linear, one-port active network containing independent and/or dependent sources can be replaced across its terminals $(A, B)$ by:
1. **Thevenin Equivalent:** An ideal voltage source $V_{th}$ in series with an equivalent resistance $R_{th}$.
   - $V_{th} = V_{oc}$: Open-circuit voltage across terminals A-B.
   - $R_{th}$: Input resistance at terminals A-B with all independent sources deactivated.
2. **Norton Equivalent:** An ideal current source $I_N$ in parallel with an equivalent resistance $R_N$.
   - $I_N = I_{sc}$: Short-circuit current flowing between terminals A-B.
   - $R_N = R_{th}$: Norton resistance equals Thevenin resistance.

**Relation:** $V_{th} = I_N \cdot R_{th} \implies R_{th} = R_N = \frac{V_{oc}}{I_{sc}}$

```
    THEVENIN EQUIVALENT                      NORTON EQUIVALENT
        Rth                                        
   o---[   ]---o A                            o---------o A
   |           |                              |         |
  (+) Vth    [Load]                         ( | ) IN   [ ] Rth   [Load]
   |           |                              v         |       
   o-----------o B                            o---------o B
```

### 1.3.2 Handling Dependent Sources: Test Source Method
When a circuit contains **dependent sources**:
- $R_{th}$ **cannot** be found by simple series-parallel reduction after deactivating independent sources.
- **Procedure:** Deactivate all **independent** sources (leave dependent sources intact). Apply an external test source across terminals A-B (either a voltage source $V_{test} = 1\,\text{V}$ or current source $I_{test} = 1\,\text{A}$).
- Calculate the resulting current $I_{test}$ (if voltage applied) or $V_{test}$ (if current applied).
- $R_{th} = \frac{V_{test}}{I_{test}}$.

---

### 1.3.3 Solved Engineering Numerical: Thevenin/Norton with Dependent Source

```
          2 Ω              a
   o-----[ ]-----o--------o A
   |             |        |
  (+) 12 V      ( ) 2Vx  [ ] RL
   |             |        |
   o-------------o--------o B
                === Gnd
```
*Note: $V_x$ is the potential at node $a$ relative to ground ($V_x = V_{ab}$).*

**Problem:** Find the Thevenin and Norton equivalent circuit at terminals A-B.

**Solution:**

**Step 1: Find Open Circuit Voltage $V_{th} = V_{oc}$**
With terminals A-B open-circuited ($I_L = 0$), $V_a = V_{oc} = V_x$.
Apply KCL at node $a$:
$$\frac{V_x - 12}{2} + 2 V_x = 0$$
$$\frac{V_x}{2} - 6 + 2 V_x = 0 \implies \frac{5}{2} V_x = 6 \implies V_x = \frac{12}{5} = 2.4\,\text{V}$$
Therefore, $V_{th} = 2.4\,\text{V}$.

**Step 2: Find Short Circuit Current $I_{sc} = I_N$**
Short terminals A and B directly ($V_{ab} = 0 \implies V_x = 0\,\text{V}$).
Since $V_x = 0$, the dependent current source $2 V_x = 0\,\text{A}$ (acts as open circuit).
The short-circuit current from node $a$ to ground is determined solely by the $12\,\text{V}$ source and $2\,\Omega$ resistor:
$$I_{sc} = \frac{12 - 0}{2} = 6\,\text{A}$$

**Step 3: Calculate $R_{th}$**
$$R_{th} = \frac{V_{oc}}{I_{sc}} = \frac{2.4\,\text{V}}{6\,\text{A}} = 0.4\,\Omega$$

**Verification via Test Source Method:**
Deactivate independent $12\,\text{V}$ source (replace with short circuit). Apply $V_{test} = 1\,\text{V}$ at terminals A-B.
Node voltage at $a$ becomes $V_x = V_{test} = 1\,\text{V}$.
Apply KCL at terminal A:
$$I_{test} = \frac{V_{test} - 0}{2} + 2 V_x = \frac{1}{2} + 2(1) = 2.5\,\text{A}$$
$$R_{th} = \frac{V_{test}}{I_{test}} = \frac{1\,\text{V}}{2.5\,\text{A}} = 0.4\,\Omega$$
*Matches perfectly!*

---

## 1.4 Maximum Power Transfer Theorem

### 1.4.1 Proof for Purely Resistive DC Networks
For a linear network represented by its Thevenin equivalent ($V_{th}, R_{th}$) driving a variable load resistance $R_L$:

```
        Rth
   o---[   ]-------o
   |               |
  (+) Vth         [ ] RL
   |               |
   o---------------o
```

The load current is $I_L = \frac{V_{th}}{R_{th} + R_L}$. The power delivered to the load is:
$$P_L = I_L^2 R_L = \frac{V_{th}^2 R_L}{(R_{th} + R_L)^2}$$
To find the load resistance $R_L$ that maximizes $P_L$, differentiate $P_L$ with respect to $R_L$ and set to zero:
$$\frac{dP_L}{dR_L} = V_{th}^2 \left[ \frac{(R_{th} + R_L)^2 \cdot 1 - R_L \cdot 2(R_{th} + R_L)}{(R_{th} + R_L)^4} \right] = 0$$
$$(R_{th} + R_L) - 2 R_L = 0 \implies R_L = R_{th}$$

**Maximum Power Expression:**
$$P_{L,max} = \frac{V_{th}^2 R_{th}}{(2 R_{th})^2} = \frac{V_{th}^2}{4 R_{th}}$$

**Efficiency at Maximum Power Transfer:**
$$\eta = \frac{P_L}{P_{total}} \times 100\% = \frac{I_L^2 R_L}{I_L^2 (R_{th} + R_L)} \times 100\% = \frac{R_{th}}{2 R_{th}} \times 100\% = 50\%$$

---

### 1.4.2 Proof for AC Networks (Complex Impedances)
Let $Z_{th} = R_{th} + j X_{th}$ and $Z_L = R_L + j X_L$.

```
       Rth     jXth
   o--[   ]---[    ]-----o
   |                     |
  (+) Vth               [ ] ZL = RL + jXL
   |                     |
   o---------------------o
```

The magnitude of current is:
$$|I_L| = \frac{|V_{th}|}{|Z_{th} + Z_L|} = \frac{|V_{th}|}{\sqrt{(R_{th} + R_L)^2 + (X_{th} + X_L)^2}}$$
Active load power:
$$P_L = |I_L|^2 R_L = \frac{|V_{th}|^2 R_L}{(R_{th} + R_L)^2 + (X_{th} + X_L)^2}$$

1. **Varying $X_L$ first:** To maximize $P_L$, minimize denominator with respect to $X_L \implies X_L = -X_{th}$ (Resonance condition).
2. **Varying $R_L$ second:** With $X_L = -X_{th}$, $P_L = \frac{|V_{th}|^2 R_L}{(R_{th} + R_L)^2}$, which yields $R_L = R_{th}$.

**Conclusion:** Maximum power transfer occurs when $Z_L = Z_{th}^*$ (Complex conjugate matching).

**Special Case (Variable $|Z_L|$ with fixed phase angle $\theta_L$):**
$$|Z_L| = |Z_{th}| = \sqrt{R_{th}^2 + X_{th}^2}$$

---

### 1.4.3 Solved Engineering Numerical: MPT with AC Complex Impedance
**Problem:** A generator has an internal impedance of $Z_{th} = (40 + j 30)\,\Omega$ and open-circuit voltage $V_{th} = 220 \angle 0^\circ\,\text{V}$ (rms).
1. Determine the load impedance $Z_L$ for maximum power transfer and calculate $P_{L,max}$.
2. If the load is constrained to be purely resistive ($Z_L = R_L + j0$), find $R_L$ for maximum power and the power delivered.

**Solution:**

**Part 1: Unconstrained Complex Load $Z_L$**
For MPT, $Z_L = Z_{th}^* = 40 - j 30\,\Omega$.
$$R_L = 40\,\Omega, \quad X_L = -30\,\Omega \quad (\text{Capacitive Reactance})$$
Total loop impedance $Z_{tot} = Z_{th} + Z_L = (40 + j 30) + (40 - j 30) = 80\,\Omega$.
Current $I_L = \frac{220 \angle 0^\circ}{80} = 2.75 \angle 0^\circ\,\text{A}$.
$$P_{L,max} = |I_L|^2 R_L = (2.75)^2 \times 40 = 7.5625 \times 40 = 302.5\,\text{W}$$

**Part 2: Purely Resistive Load ($Z_L = R_L$)**
Optimal value:
$$R_L = |Z_{th}| = \sqrt{40^2 + 30^2} = \sqrt{1600 + 900} = \sqrt{2500} = 50\,\Omega$$
Current magnitude:
$$|I_L| = \frac{220}{|(40 + 50) + j 30|} = \frac{220}{|90 + j 30|} = \frac{220}{\sqrt{90^2 + 30^2}} = \frac{220}{\sqrt{8100 + 900}} = \frac{220}{\sqrt{9000}} = \frac{220}{94.8683} = 2.3189\,\text{A}$$
Power delivered to load:
$$P_L = |I_L|^2 R_L = (2.3189)^2 \times 50 = 5.3774 \times 50 = 268.87\,\text{W}$$

---

## 1.5 Millman's Theorem

### 1.5.1 Mathematical Formulation & Proof
Millman's Theorem simplifies a parallel combination of $n$ voltage sources with internal impedances into a single equivalent voltage source $V_m$ in series with impedance $Z_m$.

```
    o----[ Z1 ]---(+) V1----o          o----[ Zm ]---(+) Vm----o
    |                       |          |                       |
    o----[ Z2 ]---(+) V2----o   ===>   |                       |
    |                       |          |                       |
    o----[ Zn ]---(+) Vn----o          o-----------------------o
```

Let branch admittances be $Y_k = \frac{1}{Z_k}$. Convert each voltage source $V_k$ in series with $Z_k$ into its Norton equivalent current source $I_k = V_k Y_k$ in parallel with admittance $Y_k$.

Total parallel current source:
$$I_m = \sum_{k=1}^n V_k Y_k = V_1 Y_1 + V_2 Y_2 + \dots + V_n Y_n$$
Total parallel admittance:
$$Y_m = \sum_{k=1}^n Y_k = Y_1 + Y_2 + \dots + Y_n \implies Z_m = \frac{1}{Y_m}$$

Converting back to Thevenin equivalent:
$$V_m = \frac{I_m}{Y_m} = \frac{\sum_{k=1}^n V_k Y_k}{\sum_{k=1}^n Y_k} = \frac{\frac{V_1}{Z_1} + \frac{V_2}{Z_2} + \dots + \frac{V_n}{Z_n}}{\frac{1}{Z_1} + \frac{1}{Z_2} + \dots + \frac{1}{Z_n}}$$

### 1.5.2 Dual Millman's Theorem (Series Current Sources)
For $n$ current sources in series with parallel impedances $Z_k$, the equivalent current source $I_m'$ in parallel with $Z_m'$ is:
$$I_m' = \frac{\sum_{k=1}^n I_k Z_k}{\sum_{k=1}^n Z_k}, \qquad Z_m' = \sum_{k=1}^n Z_k$$

---

## 1.6 Tellegen's Theorem

### 1.6.1 Statement & Graph Theoretical Foundation
Tellegen's Theorem states that for any lumped electric network having $b$ branches and $n$ nodes, the sum of absorbed powers in all branches at any instant $t$ is identically zero, irrespective of the nature of the elements (linear/nonlinear, active/passive, time-invariant/time-varying).

$$\sum_{k=1}^b v_k(t) \cdot i_k(t) = 0$$

Furthermore, if $v_k^{(1)}$ is the set of branch voltages satisfying KVL in Topology $\mathcal{G}$, and $i_k^{(2)}$ is a set of branch currents satisfying KCL in the **same topology** $\mathcal{G}$ (even with completely different branch elements), then:
$$\sum_{k=1}^b v_k^{(1)} \cdot i_k^{(2)} = 0$$

### 1.6.2 Proof using Reduced Incidence Matrix $[A]$
Let $e$ be the $(n-1) \times 1$ vector of node potentials with respect to a reference node.
By Kirchhoff's Voltage Law (KVL), branch voltages $v$ ($b \times 1$ vector) are related to node potentials by:
$$v = A^T e$$
where $A$ is the $(n-1) \times b$ reduced incidence matrix of the network graph.

By Kirchhoff's Current Law (KCL), the vector of branch currents $i$ ($b \times 1$) satisfies:
$$A i = 0$$

Now evaluate total instantaneous power $P_{tot} = v^T i$:
$$P_{tot} = (A^T e)^T i = (e^T A) i = e^T (A i)$$
Substitute $A i = 0$:
$$P_{tot} = e^T (0) = 0$$
$$\therefore \sum_{k=1}^b v_k i_k = 0$$
This elegant proof relies purely on graph topology ($A$ matrix) and Kirchhoff's conservation laws, proving universality across all element types.

---

## 1.7 Dual Networks & Duality Principle

### 1.7.1 Concept of Duality
Two networks $\mathcal{N}_1$ and $\mathcal{N}_2$ are duals if the mathematical equations describing $\mathcal{N}_1$ in terms of mesh currents/voltages are identical in form to the equations describing $\mathcal{N}_2$ in terms of node voltages/currents.

**Table 1.1: Dual Quantities in Network Theory**
| Primary Concept ($\mathcal{N}_1$) | Dual Concept ($\mathcal{N}_2$) |
| :--- | :--- |
| Voltage ($v$) | Current ($i$) |
| Resistance ($R$) | Conductance ($G$) |
| Inductance ($L$) | Capacitance ($C$) |
| Impedance ($Z$) | Admittance ($Y$) |
| KVL ($\sum v = 0$) | KCL ($\sum i = 0$) |
| Loop / Mesh | Node / Cut-set |
| Series Connection | Parallel Connection |
| Short Circuit | Open Circuit |
| Voltage Source | Current Source |
| Planar Graph | Planar Dual Graph |

### 1.7.2 Topological Procedure to Construct Dual Networks
1. Ensure the original network graph is **planar** (can be drawn on a plane without crossing branches).
2. Place a primary internal node inside each independent mesh of the original network, and place one reference node outside the entire network.
3. Draw dashed dual lines connecting adjacent internal mesh nodes across every shared branch of the original network.
4. Replace each intersected element with its exact dual element (e.g., $R \to G = 1/R$, $L \to C = L$, Voltage Source $V_s \to$ Current Source $I_s = V_s$).

---

# Module 2: Time Domain & Frequency Domain Transient Analysis

## 2.1 Initial and Final Conditions in Dynamic Networks

Dynamic energy storage elements (Inductors $L$ and Capacitors $C$) impose continuity constraints on state variables due to finite energy flow rates:

$$E_L = \frac{1}{2} L i_L^2 \implies i_L(0^+) = i_L(0^-) \quad \text{(Inductor current cannot change instantaneously)}$$
$$E_C = \frac{1}{2} C v_C^2 \implies v_C(0^+) = v_C(0^-) \quad \text{(Capacitor voltage cannot change instantaneously)}$$

**Equivalent Models at Switching Instants:**
- At $t=0^+$ (Immediately after switching):
  - Inductor acts as an open circuit if $i_L(0^-) = 0$, or a current source $i_L(0^-)$ if pre-charged.
  - Capacitor acts as a short circuit if $v_C(0^-) = 0$, or a voltage source $v_C(0^-)$ if pre-charged.
- At $t=\infty$ (DC Steady State):
  - Inductor acts as a zero-resistance short circuit ($\frac{di_L}{dt} = 0$).
  - Capacitor acts as an infinite-resistance open circuit ($i_C = C \frac{dv_C}{dt} = 0$).

---

## 2.2 First-Order RL and RC Circuits

### 2.2.1 DC Excitation of RL Circuit

```
       S (t=0)     R
    o----/ ----[   ]-------o
    |                      |
   (+) V0                 [L] L
    |                      |
    o----------------------o
```

Applying KVL for $t \ge 0$:
$$L \frac{di(t)}{dt} + R i(t) = V_0$$
Standard first-order ODE solution: $i(t) = i_h(t) + i_p(t)$
- Natural (Homogeneous) response $i_h(t) = K e^{-t/\tau}$, where $\tau = \frac{L}{R}$ (Time Constant).
- Forced (Particular) response $i_p(t) = \frac{V_0}{R}$.
$$i(t) = K e^{-t/\tau} + \frac{V_0}{R}$$
Using initial condition $i(0^+) = 0$:
$$0 = K + \frac{V_0}{R} \implies K = -\frac{V_0}{R}$$
$$\therefore i(t) = \frac{V_0}{R} \left( 1 - e^{-\frac{R}{L} t} \right) u(t)$$

Inductor voltage:
$$v_L(t) = L \frac{di}{dt} = V_0 e^{-\frac{R}{L} t} u(t)$$

---

### 2.2.2 DC Excitation of RC Circuit

```
       S (t=0)     R
    o----/ ----[   ]-------o
    |                      |
   (+) V0                --- C
    |                    ---
    o----------------------o
```

Applying KVL for $t \ge 0$:
$$R i(t) + v_C(t) = V_0 \implies R C \frac{dv_C(t)}{dt} + v_C(t) = V_0$$
Solving with time constant $\tau = RC$ and initial condition $v_C(0^+) = V_{C0}$:
$$v_C(t) = V_0 + (V_{C0} - V_0) e^{-\frac{t}{RC}}$$
If initial charge is zero ($V_{C0} = 0$):
$$v_C(t) = V_0 \left( 1 - e^{-\frac{t}{RC}} \right) u(t)$$
$$i(t) = C \frac{dv_C}{dt} = \frac{V_0}{R} e^{-\frac{t}{RC}} u(t)$$

---

### 2.2.3 AC Sinusoidal Excitation of Series RL Circuit
Let source excitation be $v(t) = V_m \sin(\omega t + \phi) u(t)$. KVL equation:
$$L \frac{di}{dt} + R i = V_m \sin(\omega t + \phi)$$
The total response consists of dynamic transient decay and steady-state sinusoidal oscillation:
$$i(t) = K e^{-\frac{R}{L}t} + I_m \sin(\omega t + \phi - \theta)$$
where $Z = \sqrt{R^2 + \omega^2 L^2}$, $I_m = \frac{V_m}{Z}$, and $\theta = \tan^{-1}\left(\frac{\omega L}{R}\right)$.

Applying initial condition $i(0^+) = 0$:
$$0 = K + I_m \sin(\phi - \theta) \implies K = -I_m \sin(\phi - \theta)$$
$$\therefore i(t) = \underbrace{-I_m \sin(\phi - \theta) e^{-\frac{R}{L}t}}_{\text{Transient Component}} + \underbrace{I_m \sin(\omega t + \phi - \theta)}_{\text{Steady-State Component}}$$

> **Transient-Free Switching Condition:** If the switch is closed at an instant when $\phi - \theta = 0 \text{ or } \pi \implies \phi = \theta$, then $K = 0$ and the transient term disappears completely!

---

## 2.3 Second-Order RLC Circuits (Series & Parallel)

### 2.3.1 Mathematical Derivation of Series RLC Response

```
       S (t=0)     R          L
    o----/ ----[   ]-------[mmmm]----o
    |                                |
   (+) V0                          --- C
    |                              ---
    o--------------------------------o
```

Applying KVL for $t \ge 0$:
$$R i(t) + L \frac{di(t)}{dt} + \frac{1}{C} \int_0^t i(\tau) d\tau + v_C(0^-) = V_0$$
Differentiating with respect to $t$:
$$L \frac{d^2 i}{dt^2} + R \frac{di}{dt} + \frac{1}{C} i = 0 \implies \frac{d^2 i}{dt^2} + \frac{R}{L} \frac{di}{dt} + \frac{1}{L C} i = 0$$
Standard 2nd-order characteristic equation:
$$s^2 + 2\alpha s + \omega_0^2 = 0$$
where:
- Damping factor $\alpha = \frac{R}{2L}$
- Undamped natural frequency $\omega_0 = \frac{1}{\sqrt{LC}}$
- Roots: $s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}$

### 2.3.2 Analysis of Damping Regimes

1. **Overdamped Case ($\alpha > \omega_0 \implies R > 2\sqrt{L/C}$):**
   Roots $s_1, s_2$ are real, distinct, and negative.
   $$i(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}$$
   Response is slow and exponential without oscillation.

2. **Critically Damped Case ($\alpha = \omega_0 \implies R = 2\sqrt{L/C}$):**
   Roots are real and equal ($s_1 = s_2 = -\alpha$).
   $$i(t) = (A_1 + A_2 t) e^{-\alpha t}$$
   Fastest non-oscillatory return to equilibrium.

3. **Underdamped Case ($\alpha < \omega_0 \implies R < 2\sqrt{L/C}$):**
   Roots are complex conjugates ($s_{1,2} = -\alpha \pm j \omega_d$), where damped natural frequency $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$.
   $$i(t) = e^{-\alpha t} \left[ B_1 \cos(\omega_d t) + B_2 \sin(\omega_d t) \right] = A e^{-\alpha t} \sin(\omega_d t + \theta)$$
   Response exhibits decaying sinusoidal oscillations.

---

### 2.3.3 Solved Engineering Numerical: Series RLC Step Response
**Problem:** In a series RLC circuit, $R = 10\,\Omega$, $L = 5\,\text{mH}$, and $C = 2\,\mu\text{F}$. A DC voltage $V_0 = 100\,\text{V}$ is applied at $t = 0$. Initial capacitor voltage $v_C(0^-) = 0$ and initial inductor current $i(0^-) = 0$.
1. Determine the nature of the transient response.
2. Find the full expression for $i(t)$ and $v_C(t)$ for $t > 0$.

**Solution:**

**Step 1: Compute Parameters**
$$\alpha = \frac{R}{2L} = \frac{10}{2 \times 5 \times 10^{-3}} = \frac{10}{10^{-2}} = 1000\,\text{rad/s}$$
$$\omega_0^2 = \frac{1}{LC} = \frac{1}{5 \times 10^{-3} \times 2 \times 10^{-6}} = \frac{1}{10^{-8}} = 10^8 \implies \omega_0 = 10,000\,\text{rad/s}$$
Since $\alpha (1000) < \omega_0 (10000)$, the circuit is **Underdamped**.

Damped natural frequency:
$$\omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{10^8 - 10^6} = \sqrt{99 \times 10^6} = 9949.87\,\text{rad/s}$$

**Step 2: Formulate Current Expression**
$$i(t) = e^{-1000 t} \left[ B_1 \cos(9949.87 t) + B_2 \sin(9949.87 t) \right]$$
Initial conditions:
1. $i(0^+) = i(0^-) = 0 \implies B_1 = 0$.
2. At $t=0^+$, $L \frac{di}{dt}(0^+) = V_0 - v_C(0^+) - R i(0^+) = 100 - 0 - 0 = 100\,\text{V}$.
$$\frac{di}{dt}(0^+) = \frac{100}{5 \times 10^{-3}} = 20,000\,\text{A/s}$$
Differentiating $i(t) = B_2 e^{-1000 t} \sin(9949.87 t)$ at $t=0^+$:
$$\frac{di}{dt}(0^+) = B_2 (9949.87) = 20,000 \implies B_2 = \frac{20000}{9949.87} = 2.0101\,\text{A}$$

$$\therefore i(t) = 2.0101 e^{-1000 t} \sin(9949.87 t) \, \text{A}$$

Capacitor Voltage $v_C(t)$:
$$v_C(t) = V_0 - R i(t) - L \frac{di}{dt} = 100 - e^{-1000t} \left[ 100 \cos(9949.87 t) + 10.05 \sin(9949.87 t) \right] \, \text{V}$$

---

# Module 3: Laplace Transform Applications in Circuit Analysis

## 3.1 Review of Laplace Transform & Essential Theorems

The unilateral Laplace transform of a time-domain signal $f(t)$ is defined as:
$$\mathcal{L}\{f(t)\} = F(s) = \int_0^\infty f(t) e^{-st} dt$$

**Key Operational Theorems:**
1. **Differentiation in Time Domain:**
   $$\mathcal{L}\left\{\frac{df}{dt}\right\} = s F(s) - f(0^-)$$
   $$\mathcal{L}\left\{\frac{d^2f}{dt^2}\right\} = s^2 F(s) - s f(0^-) - f'(0^-)$$
2. **Integration in Time Domain:**
   $$\mathcal{L}\left\{\int_0^t f(\tau) d\tau\right\} = \frac{F(s)}{s}$$
3. **Initial Value Theorem:**
   $$\lim_{t \to 0^+} f(t) = \lim_{s \to \infty} s F(s)$$
4. **Final Value Theorem:**
   $$\lim_{t \to \infty} f(t) = \lim_{s \to 0} s F(s) \quad \text{(Valid if all poles of } sF(s) \text{ lie in left-half } s\text{-plane)}$$

---

## 3.2 Waveform Synthesis & Special Functions

Standard singularity functions:
- Unit Step $u(t-a) \longleftrightarrow \frac{e^{-as}}{s}$
- Unit Impulse $\delta(t-a) \longleftrightarrow e^{-as}$
- Unit Ramp $r(t) = t u(t) \longleftrightarrow \frac{1}{s^2}$

### Waveform Synthesis Example (Trapezoidal Pulse)

```
   v(t) ^
     V0 |      /|-------------|\
        |     / |             | \
        |    /  |             |  \
        +---/---|-------------|---\---> t
           0    T1           T2   T3
```

A signal constructed from linear segments can be synthesized using shifted ramp and step functions:
$$v(t) = \frac{V_0}{T_1} r(t) - \frac{V_0}{T_1} r(t - T_1) - \frac{V_0}{T_3 - T_2} r(t - T_2) + \frac{V_0}{T_3 - T_2} r(t - T_3)$$
Transforming to $s$-domain:
$$V(s) = \frac{V_0}{T_1 s^2} \left( 1 - e^{-T_1 s} \right) - \frac{V_0}{(T_3 - T_2) s^2} \left( e^{-T_2 s} - e^{-T_3 s} \right)$$

---

## 3.3 s-Domain Circuit Modeling (Transformed Models)

**Table 3.1: Time Domain vs s-Domain Equivalent Models**
| Element | Time Domain Law | s-Domain Impedance $Z(s)$ | s-Domain Equivalent Circuit |
| :--- | :--- | :--- | :--- |
| **Resistor** | $v(t) = R i(t)$ | $R$ | Resistor $R$ |
| **Inductor** | $v(t) = L \frac{di}{dt}$ | $sL$ | Series voltage source $L i(0^-)$ or Parallel current source $\frac{i(0^-)}{s}$ |
| **Capacitor** | $i(t) = C \frac{dv}{dt}$ | $\frac{1}{sC}$ | Series voltage source $\frac{v_C(0^-)}{s}$ or Parallel current source $C v_C(0^-)$ |

```
TIME DOMAIN ELEMENTS                s-DOMAIN EQUIVALENT CIRCUITS (WITH INITIAL CONDITIONS)

  Resistor R                          Resistor R
   ---[ R ]---                         ---[ R ]---

  Inductor L (initial current I0)     Impedance sL with Series Source L*I0
   ---[ L ]---                         ---[ sL ]---(+ - L*I0)---

  Capacitor C (initial voltage V0)    Impedance 1/sC with Series Source V0/s
   ---|| C ---                         ---[ 1/sC ]---(+ - V0/s)---
```

---

## 3.4 Transfer Function, Impulse, Step, and Ramp Responses

The System Transfer Function $H(s)$ is the ratio of output Laplace transform to input Laplace transform under zero initial conditions:
$$H(s) = \frac{Y(s)}{X(s)}$$
- **Impulse Response $h(t)$:** $x(t) = \delta(t) \implies X(s) = 1 \implies Y(s) = H(s) \implies h(t) = \mathcal{L}^{-1}\{H(s)\}$.
- **Step Response $s(t)$:** $x(t) = u(t) \implies X(s) = \frac{1}{s} \implies Y(s) = \frac{H(s)}{s} \implies s(t) = \int_0^t h(\tau) d\tau$.
- **Ramp Response $r(t)$:** $x(t) = t u(t) \implies X(s) = \frac{1}{s^2} \implies Y(s) = \frac{H(s)}{s^2}$.

---

## 3.5 Convolution Integral & Applications
The response of a zero-state LTI system to an arbitrary input $x(t)$ is given by the Convolution Integral:
$$y(t) = x(t) * h(t) = \int_0^t x(\tau) h(t - \tau) d\tau$$
In $s$-domain, complex convolution in time maps to simple algebraic multiplication:
$$\mathcal{L}\{x(t) * h(t)\} = X(s) \cdot H(s)$$

---

## 3.6 Solved Engineering Numerical: Complete s-Domain Circuit Solving

```
       S (t=0)    R = 4 Ω     L = 2 H
    o----/ -----[   ]-------[mmmm]-----o
    |                                  |
   (+) V(t) = 20 e^(-2t) u(t)         --- C = 0.25 F (VC(0-) = 5 V)
    |                                 ---
    o----------------------------------o
```

**Problem:** In the circuit shown, the source voltage is $v(t) = 20 e^{-2t} u(t)\,\text{V}$. The initial capacitor voltage is $v_C(0^-) = 5\,\text{V}$, and the initial inductor current is $i(0^-) = 1\,\text{A}$. Determine the current $i(t)$ for $t > 0$ using Laplace Transform.

**Solution:**

**Step 1: Transform Components to s-Domain**
- Source $V(s) = \mathcal{L}\{20 e^{-2t}\} = \frac{20}{s+2}$
- Resistor $R = 4\,\Omega$
- Inductor $Z_L(s) = 2s$, with series initial current voltage source $+ L i(0^-) = +2(1) = 2\,\text{V}$ (opposing main current)
- Capacitor $Z_C(s) = \frac{1}{0.25s} = \frac{4}{s}$, with series initial voltage source $+ \frac{v_C(0^-)}{s} = \frac{5}{s}$

**Step 2: Formulate KVL Loop Equation in s-Domain**
$$I(s) \left[ 4 + 2s + \frac{4}{s} \right] - 2 + \frac{5}{s} = \frac{20}{s+2}$$
$$I(s) \left[ \frac{2s^2 + 4s + 4}{s} \right] = \frac{20}{s+2} + 2 - \frac{5}{s} = \frac{20s + 2s(s+2) - 5(s+2)}{s(s+2)}$$
$$I(s) \left[ \frac{2(s^2 + 2s + 2)}{s} \right] = \frac{20s + 2s^2 + 4s - 5s - 10}{s(s+2)} = \frac{2s^2 + 19s - 10}{s(s+2)}$$
Cancel $s$ from both denominators:
$$2(s^2 + 2s + 2) I(s) = \frac{2s^2 + 19s - 10}{s+2}$$
$$I(s) = \frac{2s^2 + 19s - 10}{2(s+2)(s^2 + 2s + 2)} = \frac{s^2 + 9.5s - 5}{(s+2)(s^2 + 2s + 2)}$$

**Step 3: Partial Fraction Expansion**
$$I(s) = \frac{A}{s+2} + \frac{B s + C}{s^2 + 2s + 2}$$
Find $A$:
$$A = \left. \frac{s^2 + 9.5s - 5}{s^2 + 2s + 2} \right|_{s = -2} = \frac{(-2)^2 + 9.5(-2) - 5}{(-2)^2 + 2(-2) + 2} = \frac{4 - 19 - 5}{4 - 4 + 2} = \frac{-20}{2} = -10$$

Equating numerators:
$$s^2 + 9.5s - 5 = -10(s^2 + 2s + 2) + (B s + C)(s+2)$$
$$s^2 + 9.5s - 5 = -10s^2 - 20s - 20 + B s^2 + (2B + C)s + 2C$$
$$s^2 + 9.5s - 5 = (B - 10) s^2 + (2B + C - 20) s + (2C - 20)$$

Equating $s^2$ terms: $B - 10 = 1 \implies B = 11$.  
Equating constant terms: $2C - 20 = -5 \implies 2C = 15 \implies C = 7.5$.

Thus:
$$I(s) = \frac{-10}{s+2} + \frac{11s + 7.5}{s^2 + 2s + 2}$$
Complete the square for quadratic term: $s^2 + 2s + 2 = (s+1)^2 + 1^2$.
$$11s + 7.5 = 11(s+1) - 3.5$$
$$I(s) = \frac{-10}{s+2} + 11 \frac{s+1}{(s+1)^2 + 1^2} - 3.5 \frac{1}{(s+1)^2 + 1^2}$$

**Step 4: Inverse Laplace Transform**
$$i(t) = \left[ -10 e^{-2t} + 11 e^{-t} \cos(t) - 3.5 e^{-t} \sin(t) \right] u(t) \, \text{A}$$

---

# Module 4: Two-Port Networks

## 4.1 Fundamentals & Terminal Conditions

A two-port network is an electrical network featuring two distinct pairs of terminals: Port 1 (Input Port, terminals 1-1') and Port 2 (Output Port, terminals 2-2').

```
       I1 --->                              ---> I2
    1 o----------------------------------------o 2
      |                                        |
  V1 (+)          TWO-PORT NETWORK            (+) V2
      |                  [N]                   |
   1' o----------------------------------------o 2'
```

**Port Condition:** The current entering the upper terminal of a port must equal the current exiting the lower terminal of the same port ($I_1 = -I_1'$, $I_2 = -I_2'$).

---

## 4.2 Impedance ($Z$) Parameters (Open-Circuit Parameters)

Expresses port voltages as functions of port currents:
$$\begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} Z_{11} & Z_{12} \\ Z_{21} & Z_{22} \end{bmatrix} \begin{bmatrix} I_1 \\ I_2 \end{bmatrix}$$

$$V_1 = Z_{11} I_1 + Z_{12} I_2$$
$$V_2 = Z_{21} I_1 + Z_{22} I_2$$

- **Definitions:**
  - $Z_{11} = \left. \frac{V_1}{I_1} \right|_{I_2=0}$ (Input impedance with Port 2 open)
  - $Z_{12} = \left. \frac{V_1}{I_2} \right|_{I_1=0}$ (Reverse transfer impedance with Port 1 open)
  - $Z_{21} = \left. \frac{V_2}{I_1} \right|_{I_2=0}$ (Forward transfer impedance with Port 2 open)
  - $Z_{22} = \left. \frac{V_2}{I_2} \right|_{I_1=0}$ (Output impedance with Port 1 open)

**Equivalent T-Network Representation:**

```
          Za = Z11 - Z12          Zb = Z22 - Z12
   1 o-------[   ]-------------------[   ]-------o 2
                   |               |
                  [ ] Zc = Z12    (+) Z21 - Z12 Dependent Source (if non-reciprocal)
                   |               |
   1' o------------o---------------o-------------o 2'
```

- **Reciprocity Condition:** $Z_{12} = Z_{21}$
- **Symmetry Condition:** $Z_{11} = Z_{22}$

---

## 4.3 Admittance ($Y$) Parameters (Short-Circuit Parameters)

Expresses port currents as functions of port voltages:
$$\begin{bmatrix} I_1 \\ I_2 \end{bmatrix} = \begin{bmatrix} Y_{11} & Y_{12} \\ Y_{21} & Y_{22} \end{bmatrix} \begin{bmatrix} V_1 \\ V_2 \end{bmatrix}$$

- **Definitions:**
  - $Y_{11} = \left. \frac{I_1}{V_1} \right|_{V_2=0}$ (Short-circuit input admittance)
  - $Y_{12} = \left. \frac{I_1}{V_2} \right|_{V_1=0}$ (Short-circuit reverse transfer admittance)
  - $Y_{21} = \left. \frac{I_2}{V_1} \right|_{V_2=0}$ (Short-circuit forward transfer admittance)
  - $Y_{22} = \left. \frac{I_2}{V_2} \right|_{V_1=0}$ (Short-circuit output admittance)

- **Matrix Relation:** $[Y] = [Z]^{-1} \implies \begin{bmatrix} Y_{11} & Y_{12} \\ Y_{21} & Y_{22} \end{bmatrix} = \frac{1}{\det[Z]} \begin{bmatrix} Z_{22} & -Z_{12} \\ -Z_{21} & Z_{11} \end{bmatrix}$
- **Reciprocity Condition:** $Y_{12} = Y_{21}$
- **Symmetry Condition:** $Y_{11} = Y_{22}$

---

## 4.4 Hybrid ($h$) Parameters

Expresses $V_1$ and $I_2$ in terms of $I_1$ and $V_2$:
$$\begin{bmatrix} V_1 \\ I_2 \end{bmatrix} = \begin{bmatrix} h_{11} & h_{12} \\ h_{21} & h_{22} \end{bmatrix} \begin{bmatrix} I_1 \\ V_2 \end{bmatrix}$$

- $h_{11} = \left. \frac{V_1}{I_1} \right|_{V_2=0}$ ($\Omega$, Short-circuit input impedance)
- $h_{12} = \left. \frac{V_1}{V_2} \right|_{I_1=0}$ (Dimensionless, Open-circuit reverse voltage gain)
- $h_{21} = \left. \frac{I_2}{I_1} \right|_{V_2=0}$ (Dimensionless, Short-circuit forward current gain)
- $h_{22} = \left. \frac{I_2}{V_2} \right|_{I_1=0}$ ($\text{S}$, Open-circuit output admittance)

- **Reciprocity Condition:** $h_{12} = -h_{21}$
- **Symmetry Condition:** $\det[h] = h_{11} h_{22} - h_{12} h_{21} = 1$

---

## 4.5 Transmission ($ABCD$) Parameters

Expresses Port 1 variables in terms of Port 2 variables (noting $I_2$ exits port 2, represented as $-I_2$ in chain matrix):
$$\begin{bmatrix} V_1 \\ I_1 \end{bmatrix} = \begin{bmatrix} A & B \\ C & D \end{bmatrix} \begin{bmatrix} V_2 \\ -I_2 \end{bmatrix}$$

$$V_1 = A V_2 - B I_2$$
$$I_1 = C V_2 - D I_2$$

- $A = \left. \frac{V_1}{V_2} \right|_{I_2=0}$ (Open-circuit voltage ratio)
- $B = \left. \frac{V_1}{-I_2} \right|_{V_2=0}$ (Short-circuit transfer impedance, $\Omega$)
- $C = \left. \frac{I_1}{V_2} \right|_{I_2=0}$ (Open-circuit transfer admittance, $\text{S}$)
- $D = \left. \frac{I_1}{-I_2} \right|_{V_2=0}$ (Short-circuit current ratio)

- **Reciprocity Condition:** $A D - B C = 1$
- **Symmetry Condition:** $A = D$

---

## 4.6 Comprehensive Parameter Inter-conversion Matrix

**Table 4.1: Inter-conversion Matrix**
| Given $\downarrow$ / Target $\rightarrow$ | $[Z]$ | $[Y]$ | $[h]$ | $[ABCD]$ |
| :---: | :---: | :---: | :---: | :---: |
| **$[Z]$** | $\begin{bmatrix} Z_{11} & Z_{12} \\ Z_{21} & Z_{22} \end{bmatrix}$ | $\frac{1}{\Delta_Z}\begin{bmatrix} Z_{22} & -Z_{12} \\ -Z_{21} & Z_{11} \end{bmatrix}$ | $\begin{bmatrix} \frac{\Delta_Z}{Z_{22}} & \frac{Z_{12}}{Z_{22}} \\ -\frac{Z_{21}}{Z_{22}} & \frac{1}{Z_{22}} \end{bmatrix}$ | $\begin{bmatrix} \frac{Z_{11}}{Z_{21}} & \frac{\Delta_Z}{Z_{21}} \\ \frac{1}{Z_{21}} & \frac{Z_{22}}{Z_{21}} \end{bmatrix}$ |
| **$[Y]$** | $\frac{1}{\Delta_Y}\begin{bmatrix} Y_{22} & -Y_{12} \\ -Y_{21} & Y_{11} \end{bmatrix}$ | $\begin{bmatrix} Y_{11} & Y_{12} \\ Y_{21} & Y_{22} \end{bmatrix}$ | $\begin{bmatrix} \frac{1}{Y_{11}} & -\frac{Y_{12}}{Y_{11}} \\ \frac{Y_{21}}{Y_{11}} & \frac{\Delta_Y}{Y_{11}} \end{bmatrix}$ | $\begin{bmatrix} -\frac{Y_{22}}{Y_{21}} & -\frac{1}{Y_{21}} \\ -\frac{\Delta_Y}{Y_{21}} & -\frac{Y_{11}}{Y_{21}} \end{bmatrix}$ |
| **$[ABCD]$** | $\begin{bmatrix} \frac{A}{C} & \frac{\Delta_T}{C} \\ \frac{1}{C} & \frac{D}{C} \end{bmatrix}$ | $\begin{bmatrix} \frac{D}{B} & -\frac{\Delta_T}{B} \\ -\frac{1}{B} & \frac{A}{B} \end{bmatrix}$ | $\begin{bmatrix} \frac{B}{D} & \frac{\Delta_T}{D} \\ -\frac{1}{D} & \frac{C}{D} \end{bmatrix}$ | $\begin{bmatrix} A & B \\ C & D \end{bmatrix}$ |

*Note: $\Delta_Z = \det[Z]$, $\Delta_Y = \det[Y]$, $\Delta_T = AD - BC$.*

---

## 4.7 Interconnections of Two-Port Networks

1. **Series Connection:**
   - Terminals connected in series. Requires Brune's Test for validity.
   - $[Z_{total}] = [Z_A] + [Z_B]$
2. **Parallel Connection:**
   - Terminals connected in parallel. Requires Brune's Test.
   - $[Y_{total}] = [Y_A] + [Y_B]$
3. **Cascade Connection:**
   - Output of Network A connected to Input of Network B.
   - $[T_{total}] = [T_A] \cdot [T_B] = \begin{bmatrix} A_A & B_A \\ C_A & D_A \end{bmatrix} \begin{bmatrix} A_B & B_B \\ C_B & D_B \end{bmatrix}$

---

## 4.8 Solved Engineering Numerical: Cascaded Two-Port Networks

```
       NETWORK A (T-Section)                NETWORK B (π-Section)
          4 Ω      4 Ω                            8 Ω
   o-----[   ]----[   ]-----o           o--------[   ]--------o
               |                        |                 |
              [ ] 4 Ω                  [ ] 16 Ω          [ ] 16 Ω
               |                        |                 |
   o-----------o------------o           o-----------------o---o
```

**Problem:** Two networks A and B are connected in cascade.
Network A is a symmetric T-network with series arm resistors $R_1 = R_2 = 4\,\Omega$ and shunt arm resistor $R_3 = 4\,\Omega$.
Network B is a symmetric $\pi$-network with series arm resistor $R_s = 8\,\Omega$ and shunt arm resistors $R_{p1} = R_{p2} = 16\,\Omega$.
Determine the overall ABCD parameter matrix of the combined cascaded network.

**Solution:**

**Step 1: Determine ABCD Parameters of Network A (T-Section)**
For a T-network with series impedances $Z_1, Z_2$ and shunt impedance $Z_3$:
$$A_A = 1 + \frac{Z_1}{Z_3} = 1 + \frac{4}{4} = 2$$
$$B_A = Z_1 + Z_2 + \frac{Z_1 Z_2}{Z_3} = 4 + 4 + \frac{4 \times 4}{4} = 8 + 4 = 12\,\Omega$$
$$C_A = \frac{1}{Z_3} = \frac{1}{4} = 0.25\,\text{S}$$
$$D_A = 1 + \frac{Z_2}{Z_3} = 1 + \frac{4}{4} = 2$$
Verify reciprocity: $A_A D_A - B_A C_A = (2)(2) - (12)(0.25) = 4 - 3 = 1$. (Verified)
$$[T_A] = \begin{bmatrix} 2 & 12 \\ 0.25 & 2 \end{bmatrix}$$

**Step 2: Determine ABCD Parameters of Network B ($\pi$-Section)**
For a $\pi$-network with series impedance $Z_b = 8\,\Omega$ and shunt admittances $Y_a = Y_c = \frac{1}{16} = 0.0625\,\text{S}$:
$$A_B = 1 + Z_b Y_c = 1 + 8 \times \frac{1}{16} = 1 + 0.5 = 1.5$$
$$B_B = Z_b = 8\,\Omega$$
$$C_B = Y_a + Y_c + Z_b Y_a Y_c = \frac{1}{16} + \frac{1}{16} + 8 \left(\frac{1}{16}\right)\left(\frac{1}{16}\right) = \frac{1}{8} + \frac{8}{256} = 0.125 + 0.03125 = 0.15625\,\text{S}$$
$$D_B = 1 + Z_b Y_a = 1 + 8 \times \frac{1}{16} = 1.5$$
Verify reciprocity: $A_B D_B - B_B C_B = (1.5)(1.5) - (8)(0.15625) = 2.25 - 1.25 = 1$. (Verified)
$$[T_B] = \begin{bmatrix} 1.5 & 8 \\ 0.15625 & 1.5 \end{bmatrix}$$

**Step 3: Compute Cascade Product $[T_{total}] = [T_A] [T_B]$**
$$[T_{total}] = \begin{bmatrix} 2 & 12 \\ 0.25 & 2 \end{bmatrix} \begin{bmatrix} 1.5 & 8 \\ 0.15625 & 1.5 \end{bmatrix}$$

- $A = (2)(1.5) + (12)(0.15625) = 3 + 1.875 = 4.875$
- $B = (2)(8) + (12)(1.5) = 16 + 18 = 34\,\Omega$
- $C = (0.25)(1.5) + (2)(0.15625) = 0.375 + 0.3125 = 0.6875\,\text{S}$
- $D = (0.25)(8) + (2)(1.5) = 2 + 3 = 5$

$$\therefore [T_{total}] = \begin{bmatrix} 4.875 & 34 \\ 0.6875 & 5 \end{bmatrix}$$

Check overall reciprocity:
$$AD - BC = (4.875)(5) - (34)(0.6875) = 24.375 - 23.375 = 1.000 \quad (\text{Verified!})$$

---

# Module 5: Three-Phase AC Circuits

## 5.1 Fundamentals of Three-Phase Systems

A balanced three-phase voltage system consists of three sinusoidal voltages of identical amplitude $V_m$ and frequency $\omega$, mutually phase-displaced by $120^\circ$ ($2\pi/3$ radians):

$$\begin{aligned}
v_{R}(t) &= V_m \cos(\omega t) \quad \longleftrightarrow \quad \mathbf{V}_R = V_{ph} \angle 0^\circ \\
v_{Y}(t) &= V_m \cos(\omega t - 120^\circ) \quad \longleftrightarrow \quad \mathbf{V}_Y = V_{ph} \angle -120^\circ \\
v_{B}(t) &= V_m \cos(\omega t - 240^\circ) = V_m \cos(\omega t + 120^\circ) \quad \longleftrightarrow \quad \mathbf{V}_B = V_{ph} \angle +120^\circ
\end{aligned}$$

Sum of balanced phase voltages:
$$\mathbf{V}_R + \mathbf{V}_Y + \mathbf{V}_B = V_{ph} \left( 1 + e^{-j120^\circ} + e^{+j120^\circ} \right) = V_{ph} \left( 1 - 0.5 - j\frac{\sqrt{3}}{2} - 0.5 + j\frac{\sqrt{3}}{2} \right) = 0$$

---

## 5.2 Balanced Star ($\text{Y}$) and Delta ($\Delta$) Connections

### 5.2.1 Star Connection Dynamics

```
                  R-Phase
         o--------[ Zph ]-------+
                                |
                  Y-Phase       |
         o--------[ Zph ]-------* Neutral N
                                |
                  B-Phase       |
         o--------[ Zph ]-------+
```

- **Line Voltages:**
  $$\mathbf{V}_{RY} = \mathbf{V}_R - \mathbf{V}_Y = V_{ph} \angle 0^\circ - V_{ph} \angle -120^\circ = V_{ph} (1 - (-0.5 - j0.866)) = V_{ph}(1.5 + j0.866) = \sqrt{3} V_{ph} \angle 30^\circ$$
  $$\mathbf{V}_{YB} = \sqrt{3} V_{ph} \angle -90^\circ$$
  $$\mathbf{V}_{BR} = \sqrt{3} V_{ph} \angle 150^\circ$$

- **Relationships:**
  $$V_L = \sqrt{3} V_{ph} \quad (\text{Line voltage leads phase voltage by } 30^\circ)$$
  $$I_L = I_{ph}$$
  $$\mathbf{I}_N = \mathbf{I}_R + \mathbf{I}_Y + \mathbf{I}_B = 0 \quad (\text{Neutral current is identically zero for balanced loads})$$

### 5.2.2 Delta Connection Dynamics

```
            R-Phase
         o----+--------[ Zph ]--------+
              |                       |
              |     Y-Phase           |
         o----+--------[ Zph ]--------+
              |                       |
              |     B-Phase           |
         o----+--------[ Zph ]--------+
```

- **Relationships:**
  $$V_L = V_{ph}$$
  $$\mathbf{I}_R = \mathbf{I}_{RY} - \mathbf{I}_{BR} = I_{ph} \angle 0^\circ - I_{ph} \angle 120^\circ = \sqrt{3} I_{ph} \angle -30^\circ$$
  $$I_L = \sqrt{3} I_{ph} \quad (\text{Line current lags phase current by } 30^\circ)$$

### 5.2.3 Three-Phase Active, Reactive, and Apparent Power
$$\text{Active Power } P = 3 V_{ph} I_{ph} \cos\phi = \sqrt{3} V_L I_L \cos\phi \quad (\text{W})$$
$$\text{Reactive Power } Q = 3 V_{ph} I_{ph} \sin\phi = \sqrt{3} V_L I_L \sin\phi \quad (\text{VAR})$$
$$\text{Apparent Power } S = 3 V_{ph} I_{ph} = \sqrt{3} V_L I_L \quad (\text{VA})$$

---

## 5.3 Unbalanced Three-Phase Systems

### 5.3.1 Unbalanced Star Load with Neutral Wire
Each phase acts independently because the neutral wire fixes the neutral point potential at system ground ($V_{N'N} = 0$).
$$\mathbf{I}_R = \frac{\mathbf{V}_R}{Z_R}, \quad \mathbf{I}_Y = \frac{\mathbf{V}_Y}{Z_Y}, \quad \mathbf{I}_B = \frac{\mathbf{V}_B}{Z_B}$$
Neutral wire current:
$$\mathbf{I}_N = \mathbf{I}_R + \mathbf{I}_Y + \mathbf{I}_B \neq 0$$

### 5.3.2 Unbalanced 3-Wire Star Load (Neutral Shift Voltage via Millman's Theorem)
When there is no neutral wire, the star load neutral point $N'$ shifts to a potential $V_{N'N}$ relative to source neutral $N$.
Applying Millman's Theorem at node $N'$:
$$\mathbf{V}_{N'N} = \frac{\mathbf{V}_R Y_R + \mathbf{V}_Y Y_Y + \mathbf{V}_B Y_B}{Y_R + Y_Y + Y_B}$$
Phase voltages across load branches become:
$$\mathbf{V}_{RN'} = \mathbf{V}_R - \mathbf{V}_{N'N}, \quad \mathbf{V}_{YN'} = \mathbf{V}_Y - \mathbf{V}_{N'N}, \quad \mathbf{V}_{BN'} = \mathbf{V}_B - \mathbf{V}_{N'N}$$

---

## 5.4 Three-Phase Power Measurement: Two-Wattmeter Method

### 5.4.1 Circuit Diagram & Connection

```
               Current Coil (CC)
      Line R  o---[ M  L ]--------------------------> Load R
                      |
                     [ ] Potential Coil (PC)
                      |
      Line Y  o-------+-----------------------------> Load Y
                      |
                     [ ] Potential Coil (PC)
                      |
               Current Coil (CC)
      Line B  o---[ M  L ]--------------------------> Load B
```

Current coil of Wattmeter 1 ($W_1$) in Line R, Potential coil between R and Y.  
Current coil of Wattmeter 2 ($W_2$) in Line B, Potential coil between B and Y.

### 5.4.2 Mathematical Derivation of Wattmeter Readings
Instantaneous powers:
$$w_1 = v_{RY} \cdot i_R, \qquad w_2 = v_{BY} \cdot i_B$$
Total power $P = w_1 + w_2 = (v_R - v_Y) i_R + (v_B - v_Y) i_B = v_R i_R + v_B i_B - v_Y (i_R + i_B)$.
Since $i_R + i_Y + i_B = 0 \implies -(i_R + i_B) = i_Y$:
$$P = v_R i_R + v_B i_B + v_Y i_Y = P_{total}$$

Phasor Analysis for Balanced Load at power factor angle $\phi$ (lagging):
- Phase of $\mathbf{V}_{RY}$ relative to $\mathbf{I}_R$: Angle is $(30^\circ - \phi)$.
- Phase of $\mathbf{V}_{BY} = -\mathbf{V}_{YB}$ relative to $\mathbf{I}_B$: Angle is $(30^\circ + \phi)$.

$$W_1 = V_L I_L \cos(30^\circ - \phi)$$
$$W_2 = V_L I_L \cos(30^\circ + \phi)$$

**Sum and Difference of Readings:**
$$W_1 + W_2 = V_L I_L \left[ \cos(30^\circ - \phi) + \cos(30^\circ + \phi) \right] = 2 V_L I_L \cos 30^\circ \cos\phi = \sqrt{3} V_L I_L \cos\phi = P_{total}$$
$$W_1 - W_2 = V_L I_L \left[ \cos(30^\circ - \phi) - \cos(30^\circ + \phi) \right] = 2 V_L I_L \sin 30^\circ \sin\phi = V_L I_L \sin\phi$$

$$\frac{W_1 - W_2}{W_1 + W_2} = \frac{V_L I_L \sin\phi}{\sqrt{3} V_L I_L \cos\phi} = \frac{1}{\sqrt{3}} \tan\phi$$
$$\therefore \tan\phi = \sqrt{3} \frac{W_1 - W_2}{W_1 + W_2} \implies \phi = \tan^{-1}\left( \sqrt{3} \frac{W_1 - W_2}{W_1 + W_2} \right)$$

**Table 5.1: Power Factor Interpretation from Two-Wattmeter Readings**
| Power Factor ($\cos\phi$) | Phase Angle $\phi$ | Wattmeter 1 ($W_1$) | Wattmeter 2 ($W_2$) | Remarks / Behavior |
| :---: | :---: | :---: | :---: | :--- |
| **1.0 (Unity)** | $0^\circ$ | $0.866 V_L I_L$ | $0.866 V_L I_L$ | $W_1 = W_2 > 0$ (Equal positive readings) |
| **0.866 Lag** | $30^\circ$ | $V_L I_L$ | $0.5 V_L I_L$ | $W_1 = 2 W_2$ |
| **0.5 Lag** | $60^\circ$ | $0.866 V_L I_L$ | $0$ | $W_2 = 0$; $W_1$ reads total system power |
| **0 Lag** | $90^\circ$ | $0.5 V_L I_L$ | $-0.5 V_L I_L$ | $W_1 = -W_2$; Net active power = 0 |

---

## 5.5 Solved Engineering Numerical: Unbalanced Star Load Neutral Shift
**Problem:** A $400\,\text{V}$ (line-to-line), balanced 3-phase 3-wire RYB system supplies an unbalanced star-connected load with phase impedances:
$$Z_R = 10 \angle 0^\circ\,\Omega, \quad Z_Y = 10 \angle 30^\circ\,\Omega, \quad Z_B = 10 \angle -30^\circ\,\Omega$$
Calculate:
1. Neutral displacement voltage $\mathbf{V}_{N'N}$.
2. Line currents $\mathbf{I}_R, \mathbf{I}_Y, \mathbf{I}_B$.

**Solution:**

**Step 1: Establish Phase Voltages (Reference $\mathbf{V}_R$)**
$$V_{ph} = \frac{400}{\sqrt{3}} = 230.94\,\text{V}$$
$$\mathbf{V}_R = 230.94 \angle 0^\circ\,\text{V} = 230.94 + j0$$
$$\mathbf{V}_Y = 230.94 \angle -120^\circ\,\text{V} = -115.47 - j200.00$$
$$\mathbf{V}_B = 230.94 \angle 120^\circ\,\text{V} = -115.47 + j200.00$$

**Step 2: Calculate Branch Admittances**
$$Y_R = \frac{1}{10 \angle 0^\circ} = 0.1 \angle 0^\circ = 0.1 + j0\,\text{S}$$
$$Y_Y = \frac{1}{10 \angle 30^\circ} = 0.1 \angle -30^\circ = 0.0866 - j0.05\,\text{S}$$
$$Y_B = \frac{1}{10 \angle -30^\circ} = 0.1 \angle 30^\circ = 0.0866 + j0.05\,\text{S}$$

Sum of Admittances:
$$Y_{tot} = Y_R + Y_Y + Y_B = (0.1 + 0.0866 + 0.0866) + j(0 - 0.05 + 0.05) = 0.2732 + j0\,\text{S}$$

**Step 3: Calculate Neutral Shift Voltage $\mathbf{V}_{N'N}$ via Millman's Theorem**
$$\mathbf{I}_{num} = \mathbf{V}_R Y_R + \mathbf{V}_Y Y_Y + \mathbf{V}_B Y_B$$
$$\mathbf{V}_R Y_R = (230.94 \angle 0^\circ)(0.1 \angle 0^\circ) = 230.94 \angle 0^\circ = 23.094 + j0$$
$$\mathbf{V}_Y Y_Y = (230.94 \angle -120^\circ)(0.1 \angle -30^\circ) = 23.094 \angle -150^\circ = -20.00 - j11.547$$
$$\mathbf{V}_B Y_B = (230.94 \angle 120^\circ)(0.1 \angle 30^\circ) = 23.094 \angle 150^\circ = -20.00 + j11.547$$

Summing numerator terms:
$$\mathbf{I}_{num} = (23.094 - 20.00 - 20.00) + j(0 - 11.547 + 11.547) = -16.906 + j0\,\text{A}$$

$$\mathbf{V}_{N'N} = \frac{-16.906}{0.2732} = -61.88\,\text{V} = 61.88 \angle 180^\circ\,\text{V}$$

**Step 4: Load Branch Voltages & Line Currents**
$$\mathbf{V}_{RN'} = \mathbf{V}_R - \mathbf{V}_{N'N} = 230.94 - (-61.88) = 292.82 \angle 0^\circ\,\text{V}$$
$$\mathbf{I}_R = \frac{\mathbf{V}_{RN'}}{Z_R} = \frac{292.82 \angle 0^\circ}{10 \angle 0^\circ} = 29.282 \angle 0^\circ\,\text{A}$$

$$\mathbf{V}_{YN'} = \mathbf{V}_Y - \mathbf{V}_{N'N} = (-115.47 - j200.00) - (-61.88) = -53.59 - j200.00 = 207.05 \angle -105^\circ\,\text{V}$$
$$\mathbf{I}_Y = \frac{\mathbf{V}_{YN'}}{Z_Y} = \frac{207.05 \angle -105^\circ}{10 \angle 30^\circ} = 20.705 \angle -135^\circ\,\text{A}$$

$$\mathbf{V}_{BN'} = \mathbf{V}_B - \mathbf{V}_{N'N} = (-115.47 + j200.00) - (-61.88) = -53.59 + j200.00 = 207.05 \angle 105^\circ\,\text{V}$$
$$\mathbf{I}_B = \frac{\mathbf{V}_{BN'}}{Z_B} = \frac{207.05 \angle 105^\circ}{10 \angle -30^\circ} = 20.705 \angle 135^\circ\,\text{A}$$

Verify KCL at star point $N'$ ($\mathbf{I}_R + \mathbf{I}_Y + \mathbf{I}_B = 0$):
$$\mathbf{I}_R = 29.282 + j0$$
$$\mathbf{I}_Y = 20.705 \cos(-135^\circ) + j 20.705 \sin(-135^\circ) = -14.641 - j 14.641$$
$$\mathbf{I}_B = 20.705 \cos(135^\circ) + j 20.705 \sin(135^\circ) = -14.641 + j 14.641$$
$$\sum \mathbf{I} = (29.282 - 14.641 - 14.641) + j(0 - 14.641 + 14.641) = 0 + j0 \quad (\text{Exact Verification!})$$

---
