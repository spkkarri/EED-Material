# EE2071: Power System Analysis — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives

**Course Code:** EE2071  
**Course Title:** Power System Analysis  
**Credits:** 4 (3 Hours Lecture + 1 Hour Tutorial per week)  
**Prerequisites:** EE1001 Basic Electrical Engineering, EE2002 Network Theory  

### Primary Learning Objectives:
1. **Model** power system components (generators, transformers, transmission lines, loads) using single-line diagrams, impedance/reactance diagrams, and the per-unit (p.u.) system.
2. **Formulate** bus admittance ($Y_{bus}$) and bus impedance ($Z_{bus}$) matrices using direct inspection, singular transformation, and algorithmic building methods.
3. **Execute** non-linear power flow analyses using Gauss-Seidel (GS), Newton-Raphson (NR), Fast Decoupled Load Flow (FDLF), and Backward/Forward Sweep (BFS) methods.
4. **Apply** Fortescue's Symmetrical Components transformation to analyze unbalanced 3-phase networks, sequence impedances, and sequence network interconnections.
5. **Evaluate** symmetrical (3-phase) and unsymmetrical (SLG, LL, DLG) faults using Thevenin equivalents and $Z_{bus}$ matrices.
6. **Analyze** dynamic power system behaviors using the swing equation, Equal Area Criterion (EAC), and numerical integration techniques for power system stability.

---

# Module 1: Power System Components & Modeling

## 1.1 Single-Line (One-Line) Diagram (SLD)
A **Single-Line Diagram (SLD)** is a simplified, symbolic representation of a balanced 3-phase power system. In a balanced 3-phase system, the voltages and currents in all three phases are equal in magnitude and displaced by $120^\circ$. Therefore, analyzing one phase (the per-phase equivalent circuit with neutral return) is sufficient to describe the entire system.

### Standard IEEE/IEC Graphical Symbols
- **Synchronous Generator / Motor:** Circle with 'G' or 'M' ($\odot$)
- **Two-Winding Transformer:** Two overlapping circles or two parallel coils
- **Three-Winding Transformer:** Three overlapping circles
- **Transmission Line:** Straight line labeled with line parameters ($R + jX, B$)
- **Busbar:** Thick horizontal or vertical line segment
- **Circuit Breaker:** Solid square ($\blacksquare$) or rectangle
- **Load:** Arrowhead pointing away from a busbar

```
 [Gen 1] --- (CB1) --- [Bus 1] === (Transformer 1) === [Bus 2] --- Transmission Line --- [Bus 3] --- (CB2) --- [Gen 2]
   (Y-n)                  |                                                                 |                 (Delta)
                       [Load 1]                                                          [Load 2]
```

---

## 1.2 Impedance and Reactance Diagrams

To conduct quantitative per-phase analysis, the SLD is converted into an equivalent circuit diagram:

1. **Impedance Diagram:** Replaces every power system component with its per-phase equivalent impedance (resistance $R$, inductive reactance $X_L$, and capacitive susceptance $B$).
   - Synchronous machines: Voltage source in series with armature resistance and synchronous/subtransient reactance ($E_g \text{ in series with } R_a + jX_d$).
   - Transformers: Equivalent series impedance $R_{eq} + jX_{eq}$ referred to one side; magnetizing reactance $X_m$ and core loss resistance $R_c$ are included if high accuracy is required.
   - Transmission lines: Nominal-$\pi$ or nominal-$T$ equivalent circuits ($R, X$, shunt capacitance $C/2$ at each end).
   - Loads: Equivalent static impedance connected to ground ($Z_L = \frac{|V|^2}{P - jQ}$).

2. **Reactance Diagram:** A simplified version of the impedance diagram obtained by making the following engineering approximations:
   - Synchronous machine armature resistance is negligible compared to reactance ($R_a \ll X_d$).
   - Transformer resistance and magnetizing branch are neglected ($R_T \ll X_T, X_m \to \infty$).
   - Transmission line resistance and shunt capacitance are neglected for short/medium line fault studies ($R_L \ll X_L, C_L \to 0$).
   - Static loads are omitted during short-circuit fault studies because machine fault currents vastly exceed load currents.

---

## 1.3 The Per-Unit (p.u.) System

### 1.3.1 Definition & Fundamental Equations
The **Per-Unit (p.u.)** value of any electrical quantity is defined as the ratio of its actual physical value (in SI units) to an arbitrarily chosen base value of the same quantity in the same units:

$$\text{Quantity in p.u.} = \frac{\text{Actual Quantity (in physical units)}}{\text{Base Value of Quantity (in same physical units)}}$$

### 1.3.2 Single-Phase Base Relations
Select two fundamental independent base quantities: **Base Apparent Power** ($S_{b,1\phi}$ in VA or MVA) and **Base Line-to-Neutral Voltage** ($V_{b,LN}$ in V or kV).

1. **Base Current ($I_b$):**
   $$I_{b,1\phi} = \frac{S_{b,1\phi}}{V_{b,LN}} \quad \text{[A]}$$

2. **Base Impedance ($Z_b$):**
   $$Z_b = \frac{V_{b,LN}}{I_{b,1\phi}} = \frac{V_{b,LN}^2}{S_{b,1\phi}} \quad \text{[\Omega]}$$

3. **Base Admittance ($Y_b$):**
   $$Y_b = \frac{1}{Z_b} = \frac{S_{b,1\phi}}{V_{b,LN}^2} \quad \text{[S]}$$

### 1.3.3 Three-Phase Base Relations
In 3-phase system computations, system specifications are universally given as **Total 3-Phase Power** ($S_{b,3\phi}$) and **Line-to-Line Voltage** ($V_{b,LL}$).

- $S_{b,3\phi} = 3 \cdot S_{b,1\phi}$
- $V_{b,LL} = \sqrt{3} \cdot V_{b,LN}$

Substituting these into the base current and impedance formulas:

$$I_{b,3\phi} = \frac{S_{b,3\phi}}{\sqrt{3} \cdot V_{b,LL}} \quad \text{[A]}$$

$$Z_b = \frac{(V_{b,LN})^2}{S_{b,1\phi}} = \frac{(V_{b,LL}/\sqrt{3})^2}{(S_{b,3\phi}/3)} = \frac{V_{b,LL}^2}{S_{b,3\phi}} \quad \text{[\Omega]}$$

$$\bbox[10px,border:2px solid #0066cc]{Z_b (\Omega) = \frac{(V_{b,LL} \text{ in kV})^2}{S_{b,3\phi} \text{ in MVA}}}$$

> **Key Rule:** The numerical value of $Z_b$ in ohms calculated using total 3-phase MVA and line-to-line kV is **identical** to that calculated using single-phase MVA and line-to-neutral kV. Furthermore, $S_{pu,3\phi} = S_{pu,1\phi}$ and $V_{pu,LL} = V_{pu,LN}$.

### 1.3.4 Change of Base Formula Derivation
Manufacturer equipment ratings (generators, transformers) are specified on their own nameplate base ($S_{b,old}, V_{b,old}$). To analyze a multi-component power system, all impedances must be converted to a common system-wide base ($S_{b,new}, V_{b,new}$).

Starting from the actual physical impedance in ohms ($Z_\Omega$):

$$Z_\Omega = Z_{pu,old} \cdot Z_{b,old} = Z_{pu,old} \cdot \frac{(V_{b,old,kV})^2}{S_{b,old,MVA}}$$

The per-unit impedance on the new base is:

$$Z_{pu,new} = \frac{Z_\Omega}{Z_{b,new}} = \frac{Z_{pu,old} \cdot \frac{(V_{b,old,kV})^2}{S_{b,old,MVA}}}{\frac{(V_{b,new,kV})^2}{S_{b,new,MVA}}}$$

$$\bbox[10px,border:2px solid #0066cc]{Z_{pu,new} = Z_{pu,old} \times \left( \frac{V_{b,old,kV}}{V_{b,new,kV}} \right)^2 \times \left( \frac{S_{b,new,MVA}}{S_{b,old,MVA}} \right)}$$

### 1.3.5 Transformer Impedance in Per-Unit
When an ideal transformer with voltage ratio $N_1 : N_2$ is present, choosing the voltage base ratio equal to the transformer turns ratio ($V_{b1} / V_{b2} = N_1 / N_2$) makes the per-unit impedance of the transformer **identical** whether referred to the primary or secondary side!

**Proof:**  
Let $Z_1$ be transformer impedance referred to primary, $Z_2 = Z_1 (N_2/N_1)^2$ referred to secondary.
$$Z_{pu,1} = \frac{Z_1}{Z_{b1}} = \frac{Z_1}{V_{b1}^2 / S_b}$$
$$Z_{pu,2} = \frac{Z_2}{Z_{b2}} = \frac{Z_1 (N_2/N_1)^2}{(V_{b1} \cdot N_2/N_1)^2 / S_b} = \frac{Z_1}{V_{b1}^2 / S_b} = Z_{pu,1} \quad \blacksquare$$

---

## 1.4 Bus Admittance Matrix ($Y_{bus}$) Formation

The nodal voltage equation for an $N$-bus power system is:

$$\mathbf{I}_{bus} = \mathbf{Y}_{bus} \mathbf{V}_{bus}$$

Where:
- $\mathbf{I}_{bus}$ is the $N \times 1$ vector of injected bus currents.
- $\mathbf{V}_{bus}$ is the $N \times 1$ vector of bus voltages measured relative to the reference node (ground).
- $\mathbf{Y}_{bus}$ is the $N \times N$ bus admittance matrix.

### 1.4.1 Direct Inspection Method
For a system without mutual coupling between branches:

1. **Diagonal Elements ($Y_{ii}$ - Self-Admittance of Bus $i$):**
   $$Y_{ii} = \sum_{k=0}^N y_{ik} = y_{i0} + \sum_{k \neq i} y_{ik}$$
   $Y_{ii}$ equals the sum of all admittance values directly connected to bus $i$ (including shunt admittances $y_{i0}$ to ground).

2. **Off-Diagonal Elements ($Y_{ij}$ - Mutual Admittance between Bus $i$ and Bus $j$):**
   $$Y_{ij} = Y_{ji} = -y_{ij}$$
   $Y_{ij}$ equals the negative of the total series admittance connected directly between bus $i$ and bus $j$.

### 1.4.2 Singular Transformation Method ($\mathbf{Y}_{bus} = \mathbf{A}^T \mathbf{y} \mathbf{A}$)
When mutual inductive coupling exists between elements, direct inspection fails. The graph-theoretic singular transformation method must be used.

1. **Primitive Network Equations:**
   For a network with $b$ branches, the primitive admittance equation in element coordinates is:
   $$\mathbf{i} + \mathbf{j} = \mathbf{y} \mathbf{v}$$
   Where $\mathbf{y}$ is the $b \times b$ primitive admittance matrix (diagonal for uncoupled lines, non-diagonal for coupled lines).

2. **Bus Incidence Matrix ($\mathbf{A}$):**
   $\mathbf{A}$ is a $b \times N$ matrix representing the graph topology (oriented branches vs nodes excluding reference ground):
   $$A_{e, k} = \begin{cases} +1 & \text{if branch } e \text{ originates at bus } k \\ -1 & \text{if branch } e \text{ terminates at bus } k \\ 0 & \text{if branch } e \text{ is not connected to bus } k \end{cases}$$

3. **Derivation of Singular Transformation:**
   By Kirchhoff's Current Law (KCL), $\mathbf{A}^T \mathbf{i} = \mathbf{I}_{bus}$ and $\mathbf{A}^T \mathbf{j} = \mathbf{0}$.
   By Kirchhoff's Voltage Law (KVL), branch voltages $\mathbf{v} = \mathbf{A} \mathbf{V}_{bus}$.
   Substituting into primitive admittance relations:
   $$\mathbf{A}^T (\mathbf{y} \mathbf{v}) = \mathbf{A}^T (\mathbf{y} \mathbf{A} \mathbf{V}_{bus}) = \mathbf{I}_{bus}$$

$$\bbox[10px,border:2px solid #0066cc]{\mathbf{Y}_{bus} = \mathbf{A}^T \mathbf{y} \mathbf{A}}$$

---

## 1.5 Bus Impedance Matrix ($\mathbf{Z}_{bus}$) Formation

$\mathbf{Z}_{bus} = \mathbf{Y}_{bus}^{-1}$. $\mathbf{Z}_{bus}$ is a full (dense) matrix, unlike the highly sparse $\mathbf{Y}_{bus}$.

### 1.5.1 $\mathbf{Z}_{bus}$ Building Algorithm Step-by-Step
Instead of full matrix inversion, $\mathbf{Z}_{bus}$ is constructed step-by-step by adding one element (branch or impedance $z_b$) at a time to an existing network.

| Case | Description | Modification to Existing $\mathbf{Z}_{bus}$ Matrix |
| :--- | :--- | :--- |
| **Type 1** | Add branch $z_b$ from new bus $k$ to reference ground | Add a new row and column $k$: <br> $Z_{kk} = z_b$, $Z_{ik} = Z_{ki} = 0 \quad (\forall i \neq k)$ |
| **Type 2** | Add branch $z_b$ from new bus $k$ to existing bus $j$ | Add a new row and column $k$: <br> $Z_{ik} = Z_{ij}, Z_{ki} = Z_{ji} \quad (\forall i \neq k)$, <br> $Z_{kk} = Z_{jj} + z_b$ |
| **Type 3** | Add branch $z_b$ from existing bus $j$ to reference ground | First add dummy row/col $m$ as Type 2: $Z_{mm} = Z_{jj} + z_b$. <br> Eliminate dummy node $m$ using Kron Reduction: <br> $Z_{ik}^{new} = Z_{ik} - \frac{Z_{im} Z_{mk}}{Z_{mm}}$ |
| **Type 4** | Add branch $z_b$ between two existing buses $j$ and $k$ | First add dummy row/col $m$: <br> $Z_{im} = Z_{ij} - Z_{ik}, Z_{mm} = Z_{jj} + Z_{kk} - 2Z_{jk} + z_b$. <br> Eliminate dummy node $m$ using Kron Reduction: <br> $Z_{pq}^{new} = Z_{pq} - \frac{Z_{pm} Z_{mq}}{Z_{mm}}$ |

---

## 1.6 Worked Numerical Examples (Module 1)

### Numerical Example 1.1: Multi-Voltage Per-Unit System Conversion
**Problem Statement:**  
A 3-phase synchronous generator rated 100 MVA, 13.8 kV with subtransient reactance $X'' = 0.20$ p.u. is connected via transformer $T_1$ (100 MVA, 13.8 kV $\Delta$ / 138 kV $Y$, $X_{T1} = 0.10$ p.u.) to a transmission line having total reactance $X_{line} = 50\ \Omega$. The receiving end transformer $T_2$ is rated 50 MVA, 138 kV $Y$ / 69 kV $\Delta$ with $X_{T2} = 0.08$ p.u.  
Choose system base quantities: $S_{b,new} = 100$ MVA, $V_{b,new} = 13.8$ kV at generator bus. Calculate the per-unit reactances of all components on the new base.

**Solution:**

1. **Establish Voltage Bases in System Zones:**
   - Zone 1 (Generator): $V_{b1} = 13.8$ kV
   - Zone 2 (Transmission Line): $V_{b2} = 13.8 \times \left(\frac{138}{13.8}\right) = 138$ kV
   - Zone 3 (Load/Receiving End): $V_{b3} = 138 \times \left(\frac{69}{138}\right) = 69$ kV

2. **Generator $G$:**  
   Base MVA and Base kV match generator rating.  
   $$X_{G,pu} = 0.20 \text{ p.u.}$$

3. **Transformer $T_1$:**  
   Base MVA and Base kV match $T_1$ rating.  
   $$X_{T1,pu} = 0.10 \text{ p.u.}$$

4. **Transmission Line ($X_{line} = 50\ \Omega$):**  
   Base impedance of Zone 2:
   $$Z_{b2} = \frac{(V_{b2,kV})^2}{S_{b,MVA}} = \frac{(138)^2}{100} = \frac{19044}{100} = 190.44\ \Omega$$
   Per-unit line reactance:
   $$X_{line,pu} = \frac{X_{line,\Omega}}{Z_{b2}} = \frac{50}{190.44} = 0.2625 \text{ p.u.}$$

5. **Transformer $T_2$:**  
   Old base: $S_{b,old} = 50$ MVA, $V_{b,old} = 138$ kV (HV side).  
   New base: $S_{b,new} = 100$ MVA, $V_{b,new} = 138$ kV in Zone 2.
   $$X_{T2,pu,new} = X_{T2,pu,old} \times \left(\frac{V_{b,old}}{V_{b,new}}\right)^2 \times \left(\frac{S_{b,new}}{S_{b,old}}\right)$$
   $$X_{T2,pu,new} = 0.08 \times \left(\frac{138}{138}\right)^2 \times \left(\frac{100}{50}\right) = 0.08 \times 2 = 0.16 \text{ p.u.}$$

---

# Module 2: Load Flow Studies (Power Flow Analysis)

## 2.1 Bus Classification in Load Flow

In a load flow analysis of an $N$-bus system, four state variables are associated with each bus $i$:
1. Real Power ($P_i$)
2. Reactive Power ($Q_i$)
3. Voltage Magnitude ($|V_i|$)
4. Voltage Phase Angle ($\delta_i$)

Two variables are specified as known inputs, and the remaining two are solved as unknown outputs:

| Bus Type | Known (Specified) Variables | Unknown (To be calculated) Variables | Physical Significance |
| :--- | :--- | :--- | :--- |
| **Slack / Swing Bus** (Bus 1) | $|V_1| = 1.0$ p.u., $\delta_1 = 0^\circ$ | $P_1, Q_1$ | Replaces total system real and reactive losses ($P_{loss}, Q_{loss}$), which are unknown prior to power flow solution. |
| **PV / Generator Bus** | $P_i^{sch}, |V_i|^{sch}$ | $Q_i, \delta_i$ | Voltage magnitude is regulated by excitation control of synchronous generator or VAR compensator. |
| **PQ / Load Bus** | $P_i^{sch}, Q_i^{sch}$ | $|V_i|, \delta_i$ | Substation loads where active and reactive power demands are specified. |

---

## 2.2 Non-Linear Load Flow Equations

Complex current injected into bus $i$:

$$I_i = \sum_{k=1}^N Y_{ik} V_k$$

Complex apparent power injected into bus $i$:

$$S_i = P_i + jQ_i = V_i I_i^* = V_i \left( \sum_{k=1}^N Y_{ik} V_k \right)^* = V_i \sum_{k=1}^N Y_{ik}^* V_k^*$$

Expressing voltages and admittances in polar form:
- $V_i = |V_i| e^{j\delta_i}$
- $Y_{ik} = |Y_{ik}| e^{j\theta_{ik}}$

$$P_i + jQ_i = |V_i| e^{j\delta_i} \sum_{k=1}^N |Y_{ik}| e^{-j\theta_{ik}} |V_k| e^{-j\delta_k} = \sum_{k=1}^N |V_i||V_k||Y_{ik}| e^{j(\delta_i - \delta_k - \theta_{ik})}$$

Separating real and imaginary components:

$$\bbox[10px,border:2px solid #0066cc]{P_i = \sum_{k=1}^N |V_i||V_k||Y_{ik}| \cos(\theta_{ik} - \delta_i + \delta_k)}$$

$$\bbox[10px,border:2px solid #0066cc]{Q_i = -\sum_{k=1}^N |V_i||V_k||Y_{ik}| \sin(\theta_{ik} - \delta_i + \delta_k)}$$

---

## 2.3 Gauss-Seidel (GS) Load Flow Method

### 2.3.1 Algorithm & Iterative Formula
From $P_i - jQ_i = V_i^* \sum_{k=1}^N Y_{ik} V_k = V_i^* \left( Y_{ii}V_i + \sum_{k \neq i} Y_{ik}V_k \right)$:

Solving for $V_i$:

$$V_i^{(n+1)} = \frac{1}{Y_{ii}} \left[ \frac{P_i^{sch} - jQ_i^{sch}}{(V_i^{(n)})^*} - \sum_{k=1}^{i-1} Y_{ik} V_k^{(n+1)} - \sum_{k=i+1}^N Y_{ik} V_k^{(n)} \right]$$

Where:
- $P_i^{sch} = P_{Gi} - P_{Di}$
- $Q_i^{sch} = Q_{Gi} - Q_{Di}$
- Note that updated values $V_k^{(n+1)}$ are immediately used for $k < i$ within the same iteration (Gauss-Seidel principle).

### 2.3.2 Acceleration Factor ($\alpha$)
To speed up convergence, an acceleration factor $\alpha \approx 1.3 - 1.7$ is applied:

$$V_i^{acc,(n+1)} = V_i^{(n)} + \alpha \left( V_i^{(n+1)} - V_i^{(n)} \right)$$

### 2.3.3 Handling PV Buses in GS Method
For a PV bus $i$, $Q_i^{sch}$ is unknown. At iteration $(n+1)$:
1. Estimate reactive power $Q_i^{(n+1)}$ using updated voltages:
   $$Q_i^{(n+1)} = -\text{Im} \left\{ (V_i^{(n)})^* \left[ \sum_{k=1}^{i-1} Y_{ik} V_k^{(n+1)} + \sum_{k=i}^N Y_{ik} V_k^{(n)} \right] \right\}$$
2. Check against physical generator limits $Q_{i,min} \le Q_i^{(n+1)} \le Q_{i,max}$:
   - If $Q_i^{(n+1)} > Q_{i,max}$, set $Q_i^{sch} = Q_{i,max}$ and convert bus $i$ temporarily to a **PQ bus**.
   - If $Q_i^{(n+1)} < Q_{i,min}$, set $Q_i^{sch} = Q_{i,min}$ and convert bus $i$ temporarily to a **PQ bus**.
   - If within limits, calculate $V_i^{(n+1)}$ using $Q_i^{(n+1)}$, then reset its magnitude to specified $|V_i|^{sch}$:
     $$V_i^{corrected} = |V_i|^{sch} \angle \angle V_i^{(n+1)}$$

---

## 2.4 Newton-Raphson (NR) Load Flow Method

The Newton-Raphson method uses a Taylor series expansion of non-linear power equations, discarding second- and higher-order derivative terms.

### 2.4.1 Mismatch Vector & System Matrix Equation
At iteration $k$:

$$\begin{bmatrix} \boldsymbol{\Delta P} \\ \boldsymbol{\Delta Q} \end{bmatrix}^{(k)} = \mathbf{J}^{(k)} \begin{bmatrix} \boldsymbol{\Delta \delta} \\ \boldsymbol{\Delta |V| / |V|} \end{bmatrix}^{(k)}$$

Where the mismatch terms are defined as:
$$\Delta P_i^{(k)} = P_i^{sch} - P_i^{calc,(k)}$$
$$\Delta Q_i^{(k)} = Q_i^{sch} - Q_i^{calc,(k)}$$

### 2.4.2 Jacobian Matrix ($\mathbf{J}$) Structure
For a system with $N$ buses ($N_{PV}$ generator buses, $N_{PQ}$ load buses), the size of the Jacobian matrix is $(2N - N_{PV} - 2) \times (2N - N_{PV} - 2)$:

$$\mathbf{J} = \begin{bmatrix} \mathbf{J}_{11} & \mathbf{J}_{12} \\ \mathbf{J}_{21} & \mathbf{J}_{22} \end{bmatrix} = \begin{bmatrix} \frac{\partial \mathbf{P}}{\partial \boldsymbol{\delta}} & \frac{\partial \mathbf{P}}{\partial \mathbf{|V|}} \mathbf{|V|} \\[6pt] \frac{\partial \mathbf{Q}}{\partial \boldsymbol{\delta}} & \frac{\partial \mathbf{Q}}{\partial \mathbf{|V|}} \mathbf{|V|} \end{bmatrix}$$

### 2.4.3 Derivation of Jacobian Sub-matrix Elements

Let $P_i = \sum_{k=1}^N |V_i||V_k|(G_{ik}\cos\delta_{ik} + B_{ik}\sin\delta_{ik})$ and $Q_i = \sum_{k=1}^N |V_i||V_k|(G_{ik}\sin\delta_{ik} - B_{ik}\cos\delta_{ik})$, where $\delta_{ik} = \delta_i - \delta_k$.

1. **Sub-matrix $\mathbf{J}_{11} = \frac{\partial P_i}{\partial \delta_j}$:**
   - Off-diagonal ($j \neq i$):
     $$J_{11,ij} = \frac{\partial P_i}{\partial \delta_j} = |V_i||V_j|(G_{ik}\sin\delta_{ij} - B_{ik}\cos\delta_{ij}) = -Q_{ij}$$
   - Diagonal ($j = i$):
     $$J_{11,ii} = \frac{\partial P_i}{\partial \delta_i} = -Q_i - B_{ii}|V_i|^2$$

2. **Sub-matrix $\mathbf{J}_{12} = \frac{\partial P_i}{\partial |V_j|} |V_j|$:**
   - Off-diagonal ($j \neq i$):
     $$J_{12,ij} = |V_j| \frac{\partial P_i}{\partial |V_j|} = |V_i||V_j|(G_{ij}\cos\delta_{ij} + B_{ij}\sin\delta_{ij}) = P_{ij}$$
   - Diagonal ($j = i$):
     $$J_{12,ii} = |V_i| \frac{\partial P_i}{\partial |V_i|} = P_i + G_{ii}|V_i|^2$$

3. **Sub-matrix $\mathbf{J}_{21} = \frac{\partial Q_i}{\partial \delta_j}$:**
   - Off-diagonal ($j \neq i$):
     $$J_{21,ij} = \frac{\partial Q_i}{\partial \delta_j} = -|V_i||V_j|(G_{ij}\cos\delta_{ij} + B_{ij}\sin\delta_{ij}) = -P_{ij}$$
   - Diagonal ($j = i$):
     $$J_{21,ii} = \frac{\partial Q_i}{\partial \delta_i} = P_i - G_{ii}|V_i|^2$$

4. **Sub-matrix $\mathbf{J}_{22} = \frac{\partial Q_i}{\partial |V_j|} |V_j|$:**
   - Off-diagonal ($j \neq i$):
     $$J_{22,ij} = |V_j| \frac{\partial Q_i}{\partial |V_j|} = |V_i||V_j|(G_{ij}\sin\delta_{ij} - B_{ij}\cos\delta_{ij}) = Q_{ij}$$
   - Diagonal ($j = i$):
     $$J_{22,ii} = |V_i| \frac{\partial Q_i}{\partial |V_i|} = Q_i - B_{ii}|V_i|^2$$

---

## 2.5 Fast Decoupled Load Flow (FDLF)

In practical high-voltage transmission lines, two key physical characteristics exist:
1. $X_{line} \gg R_{line} \implies G_{ij} \ll B_{ij}$.
2. Phase angle differences across lines are small: $\delta_i - \delta_k \approx 0 \implies \cos(\delta_i - \delta_k) \approx 1, \sin(\delta_i - \delta_k) \approx 0$.
3. $Q_i \ll B_{ii} |V_i|^2$.

### Mathematical Derivation of FDLF Formulation
Applying these physical approximations decouples the active power ($\Delta P - \Delta \delta$) and reactive power ($\Delta Q - \Delta |V|$) equations:

$$\mathbf{J}_{12} \approx \mathbf{0}, \quad \mathbf{J}_{21} \approx \mathbf{0}$$

The decoupled system equations become:

$$\boldsymbol{\Delta P} = \mathbf{J}_{11} \boldsymbol{\Delta \delta} = \left[ \frac{\partial \mathbf{P}}{\partial \boldsymbol{\delta}} \right] \boldsymbol{\Delta \delta}$$

$$\boldsymbol{\Delta Q} = \mathbf{J}_{22} \frac{\boldsymbol{\Delta |V|}}{\mathbf{|V|}} = \left[ \frac{\partial \mathbf{Q}}{\partial \mathbf{|V|}} \mathbf{|V|} \right] \frac{\boldsymbol{\Delta |V|}}{\mathbf{|V|}}$$

Further simplifying by setting $|V_i| \approx 1.0$ p.u. in the Jacobian matrix evaluation leads to the constant, symmetric, decoupled FDLF matrix equations:

$$\bbox[10px,border:2px solid #0066cc]{\frac{\boldsymbol{\Delta P}}{\mathbf{|V|}} = \mathbf{B}' \boldsymbol{\Delta \delta}}$$

$$\bbox[10px,border:2px solid #0066cc]{\frac{\boldsymbol{\Delta Q}}{\mathbf{|V|}} = \mathbf{B}'' \boldsymbol{\Delta |V|}}$$

Where:
- $\mathbf{B}'$ matrix has elements $B'_{ij} = -1/X_{ij}$, omitting shunt reactances and phase-shifting transformers. Matrix size: $(N-1) \times (N-1)$.
- $\mathbf{B}''$ matrix elements $B''_{ij} = -B_{ij}$, including shunt reactances. Matrix size: $N_{PQ} \times N_{PQ}$.

---

## 2.6 Radial Distribution Load Flow: Backward/Forward Sweep (BFS) Method

Standard Newton-Raphson or Gauss-Seidel load flow algorithms often fail to converge (ill-conditioned) when applied to radial distribution feeders due to high $R/X$ ratios and low voltage levels. The **Backward/Forward Sweep (BFS)** method is an exact, highly efficient iterative method tailored for radial topologies.

```
 [Substation Bus 0] ---> (Branch 1) ---> [Bus 1] ---> (Branch 2) ---> [Bus 2] ---> (Branch 3) ---> [Bus 3]
  (V0 = 1.0 /_0)                           |                                  |
                                       [Load 1]                           [Load 2]
```

### 2.6.1 Step-by-Step Algorithm
1. **Initialization:** Set iteration count $k = 0$. Assume flat voltage profile across all distribution buses: $V_i^{(0)} = 1.0 \angle 0^\circ$ for $i = 1, 2, \dots, N$.
2. **Nodal Load Current Calculation:** At bus $i$:
   $$I_{L,i}^{(k)} = \left( \frac{P_{D,i} + jQ_{D,i}}{V_i^{(k)}} \right)^*$$
3. **Backward Sweep (Current Summation from Leaf Nodes to Substation):**
   Starting from the furthest tail-end nodes (leaf buses) moving backward towards the source bus $0$, calculate branch current $J_m$ flowing in branch $m$ connecting bus $i$ to parent bus $p$:
   $$J_{m}^{(k)} = I_{L,i}^{(k)} + \sum_{c \in \text{children}(i)} J_{\text{branch to } c}^{(k)}$$
4. **Forward Sweep (Voltage Update from Substation to Leaf Nodes):**
   Starting from root bus $0$ ($V_0 = 1.0 \angle 0^\circ$) moving forward to outer leaf buses, update bus voltages:
   $$V_i^{(k+1)} = V_{parent(i)}^{(k+1)} - J_{\text{branch } m}^{(k)} \cdot Z_m$$
   Where $Z_m = R_m + jX_m$ is the series impedance of branch $m$.
5. **Convergence Check:**
   $$\max_i \big| |V_i^{(k+1)}| - |V_i^{(k)}| \big| \le \epsilon \quad (\text{typically } 10^{-4} \text{ p.u.})$$
   If converged, stop; otherwise increment $k \to k+1$ and repeat from Step 2.

---

## 2.7 Worked Numerical Examples (Module 2)

### Numerical Example 2.1: Gauss-Seidel Load Flow (3-Bus System, 1 Iteration)
**Problem Statement:**  
Consider a 3-bus power system with line admittances (in p.u.):
- $y_{12} = 10 - j20$ p.u.
- $y_{13} = 10 - j20$ p.u.
- $y_{23} = 10 - j20$ p.u.

Bus Data:
- Bus 1: Slack Bus ($V_1 = 1.0 \angle 0^\circ$ p.u.)
- Bus 2: PQ Bus ($P_{D2} = 1.2$ p.u., $Q_{D2} = 0.6$ p.u. $\implies P_2^{sch} = -1.2, Q_2^{sch} = -0.6$ p.u.)
- Bus 3: PQ Bus ($P_{D3} = 1.0$ p.u., $Q_{D3} = 0.5$ p.u. $\implies P_3^{sch} = -1.0, Q_3^{sch} = -0.5$ p.u.)

Initial flat start: $V_2^{(0)} = 1.0 \angle 0^\circ$, $V_3^{(0)} = 1.0 \angle 0^\circ$. Calculate $V_2^{(1)}$ and $V_3^{(1)}$ using the Gauss-Seidel method.

**Solution:**

1. **Formulate Bus Admittance Matrix $\mathbf{Y}_{bus}$:**
   - $Y_{11} = y_{12} + y_{13} = (10 - j20) + (10 - j20) = 20 - j40$ p.u.
   - $Y_{22} = y_{12} + y_{23} = 20 - j40$ p.u.
   - $Y_{33} = y_{13} + y_{23} = 20 - j40$ p.u.
   - $Y_{12} = Y_{21} = -y_{12} = -10 + j20$ p.u.
   - $Y_{13} = Y_{31} = -y_{13} = -10 + j20$ p.u.
   - $Y_{23} = Y_{32} = -y_{23} = -10 + j20$ p.u.

2. **Compute $V_2^{(1)}$ at Bus 2:**
   $$V_2^{(1)} = \frac{1}{Y_{22}} \left[ \frac{P_2^{sch} - jQ_2^{sch}}{(V_2^{(0)})^*} - Y_{21}V_1 - Y_{23}V_3^{(0)} \right]$$
   $$P_2^{sch} - jQ_2^{sch} = -1.2 - j(-0.6) = -1.2 + j0.6$$
   $$\frac{-1.2 + j0.6}{1.0 \angle 0^\circ} = -1.2 + j0.6$$
   $$Y_{21}V_1 + Y_{23}V_3^{(0)} = (-10 + j20)(1.0) + (-10 + j20)(1.0) = -20 + j40$$
   $$\text{Bracket term} = (-1.2 + j0.6) - (-20 + j40) = 18.8 - j39.4$$
   $$V_2^{(1)} = \frac{18.8 - j39.4}{20 - j40} = \frac{(18.8 - j39.4)(20 + j40)}{20^2 + (-40)^2} = \frac{(376 + 1576) + j(752 - 788)}{2000}$$
   $$V_2^{(1)} = \frac{1952 - j36}{2000} = 0.976 - j0.018 = 0.97616 \angle -1.056^\circ \text{ p.u.}$$

3. **Compute $V_3^{(1)}$ at Bus 3 (Using updated $V_2^{(1)}$):**
   $$V_3^{(1)} = \frac{1}{Y_{33}} \left[ \frac{P_3^{sch} - jQ_3^{sch}}{(V_3^{(0)})^*} - Y_{31}V_1 - Y_{32}V_2^{(1)} \right]$$
   $$P_3^{sch} - jQ_3^{sch} = -1.0 + j0.5$$
   $$(V_3^{(0)})^* = 1.0 \angle 0^\circ \implies \text{Term 1} = -1.0 + j0.5$$
   $$Y_{31}V_1 = -10 + j20$$
   $$Y_{32}V_2^{(1)} = (-10 + j20)(0.976 - j0.018) = (-9.76 + 0.36) + j(19.52 + 0.18) = -9.40 + j19.70$$
   $$\text{Sum} = (-10 + j20) + (-9.40 + j19.70) = -19.40 + j39.70$$
   $$\text{Bracket term} = (-1.0 + j0.5) - (-19.40 + j39.70) = 18.40 - j39.20$$
   $$V_3^{(1)} = \frac{18.40 - j39.20}{20 - j40} = \frac{(18.40 - j39.20)(20 + j40)}{2000} = \frac{(368 + 1568) + j(736 - 784)}{2000}$$
   $$V_3^{(1)} = \frac{1936 - j48}{2000} = 0.968 - j0.024 = 0.9683 \angle -1.419^\circ \text{ p.u.}$$

---

# Module 3: Symmetrical Components & Sequence Networks

## 3.1 Fortescue's Theorem

**Fortescue's Theorem:** Any unbalanced system of $N$ related vectors (phasors) can be resolved into $N$ systems of balanced components called **symmetrical components**.

For a 3-phase unbalanced system of voltages ($V_a, V_b, V_c$) or currents ($I_a, I_b, I_c$), the three symmetrical component sets are:
1. **Positive Sequence Components ($V_{a1}, V_{b1}, V_{c1}$):** Three balanced phasors equal in magnitude, displaced by $120^\circ$, with positive phase sequence ($a-b-c$).
2. **Negative Sequence Components ($V_{a2}, V_{b2}, V_{c2}$):** Three balanced phasors equal in magnitude, displaced by $120^\circ$, with negative phase sequence ($a-c-b$).
3. **Zero Sequence Components ($V_{a0}, V_{b0}, V_{c0}$):** Three phasors equal in magnitude and identical in phase angle ($V_{a0} = V_{b0} = V_{c0}$).

---

## 3.2 The Symmetrical Component Transformation Matrix $[\mathbf{A}]$

Define the complex symmetrical operator $a$:

$$a = 1 \angle 120^\circ = e^{j2\pi/3} = -\frac{1}{2} + j \frac{\sqrt{3}}{2} = -0.5 + j0.866$$

$$a^2 = 1 \angle 240^\circ = 1 \angle -120^\circ = -\frac{1}{2} - j \frac{\sqrt{3}}{2} = -0.5 - j0.866$$

$$a^3 = 1 \angle 360^\circ = 1.0 \angle 0^\circ$$

**Useful Mathematical Identities:**
- $1 + a + a^2 = 0$
- $1 - a = \sqrt{3} \angle -30^\circ$
- $1 - a^2 = \sqrt{3} \angle 30^\circ$
- $a - a^2 = j\sqrt{3} = \sqrt{3} \angle 90^\circ$

### Phase Quantities in terms of Sequence Quantities:
Taking phase $a$ as reference:
- $V_a = V_{a0} + V_{a1} + V_{a2}$
- $V_b = V_{b0} + V_{b1} + V_{b2} = V_{a0} + a^2 V_{a1} + a V_{a2}$
- $V_c = V_{c0} + V_{c1} + V_{c2} = V_{a0} + a V_{a1} + a^2 V_{a2}$

In matrix notation:

$$\bbox[10px,border:2px solid #0066cc]{\begin{bmatrix} V_a \\ V_b \\ V_c \end{bmatrix} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & a^2 & a \\ 1 & a & a^2 \end{bmatrix} \begin{bmatrix} V_{a0} \\ V_{a1} \\ V_{a2} \end{bmatrix} \implies \mathbf{V}_{abc} = \mathbf{A} \mathbf{V}_{012}}$$

### Sequence Quantities in terms of Phase Quantities:
Inverting matrix $\mathbf{A}$:

$$\mathbf{A}^{-1} = \frac{1}{3} \begin{bmatrix} 1 & 1 & 1 \\ 1 & a & a^2 \\ 1 & a^2 & a \end{bmatrix}$$

$$\bbox[10px,border:2px solid #0066cc]{\begin{bmatrix} V_{a0} \\ V_{a1} \\ V_{a2} \end{bmatrix} = \frac{1}{3} \begin{bmatrix} 1 & 1 & 1 \\ 1 & a & a^2 \\ 1 & a^2 & a \end{bmatrix} \begin{bmatrix} V_a \\ V_b \\ V_c \end{bmatrix} \implies \mathbf{V}_{012} = \mathbf{A}^{-1} \mathbf{V}_{abc}}$$

> **Key Observation:** Zero sequence current $I_{a0} = \frac{1}{3}(I_a + I_b + I_c) = \frac{1}{3} I_n$. Ground return current $I_n = 3 I_{a0}$. In a 3-phase 3-wire ungrounded system, $I_n = 0 \implies I_{a0} = 0$.

---

## 3.3 Proof of Complex Power Invariance

Total 3-phase complex power $S_{3\phi}$:

$$S_{3\phi} = \mathbf{V}_{abc}^T \mathbf{I}_{abc}^* = ( \mathbf{A} \mathbf{V}_{012} )^T ( \mathbf{A} \mathbf{I}_{012} )^* = \mathbf{V}_{012}^T \mathbf{A}^T \mathbf{A}^* \mathbf{I}_{012}^*$$

Evaluating matrix product $\mathbf{A}^T \mathbf{A}^*$:

$$\mathbf{A}^T \mathbf{A}^* = \begin{bmatrix} 1 & 1 & 1 \\ 1 & a^2 & a \\ 1 & a & a^2 \end{bmatrix} \begin{bmatrix} 1 & 1 & 1 \\ 1 & a & a^2 \\ 1 & a^2 & a \end{bmatrix} = \begin{bmatrix} 3 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{bmatrix} = 3 \mathbf{I}$$

Substituting back:

$$\bbox[10px,border:2px solid #0066cc]{S_{3\phi} = 3 \cdot \left( V_{a0}I_{a0}^* + V_{a1}I_{a1}^* + V_{a2}I_{a2}^* \right)}$$

---

## 3.4 Sequence Impedances & Networks of Power System Components

### 3.4.1 Synchronous Generator
- **Positive Sequence Network ($Z_1 = jX_d''$ or $jX_d'$):** Contains internal generated EMF $E_a \angle 0^\circ$ in series with $Z_1$.
- **Negative Sequence Network ($Z_2 = jX_2$):** Active source is zero ($E_{a2} = 0$). Only contains impedance $Z_2$.
- **Zero Sequence Network ($Z_0$):** Active source is zero. If neutral is grounded through impedance $Z_n$:
  $$\bbox[10px,border:2px solid #0066cc]{Z_0 = Z_{g0} + 3 Z_n}$$
  *(Factor of 3 appears because total neutral current $I_n = 3 I_{a0}$ flows through $Z_n$, producing voltage drop $3 I_{a0} Z_n$).*

### 3.4.2 Transformers
For a balanced static transformer, $Z_1 = Z_2 = Z_T$. The zero sequence network depends strictly on winding connections and grounding:

```
Connection      Zero Sequence Equivalent Circuit Topology
-------------------------------------------------------------------------
Yn - Yn         [In] --- ( Z_T ) --- [Out]  (Both switches closed)
Yn - Delta      [In] --- ( Z_T ) --- Ground (In switch closed, Out to ground)
Y  - Delta      Open circuit to input; output side connected to ground
Delta - Delta   Series path open; both input and secondary sides shunted to ground
Y  - Y          Open circuit end-to-end (No path for zero-sequence current)
```

### 3.4.3 Transmission Lines
- Positive and Negative sequence impedances are equal: $Z_1 = Z_2 = R_L + jX_L$.
- Zero sequence impedance $Z_0$ is significantly higher ($Z_0 \approx 2.5 - 3.5 \times Z_1$) because zero-sequence currents return through the earth path/ground wires, creating higher magnetic flux loops.

---

## 3.5 Worked Numerical Examples (Module 3)

### Numerical Example 3.1: Symmetrical Components Transformation
**Problem Statement:**  
In a 3-phase 4-wire system, ungrounded phase currents are measured as:
$I_a = 100 \angle 0^\circ$ A, $I_b = 100 \angle -120^\circ$ A, $I_c = 0$ A.  
Determine the zero, positive, and negative sequence currents for phase $a$.

**Solution:**

1. **Apply $\mathbf{I}_{012} = \mathbf{A}^{-1} \mathbf{I}_{abc}$:**
   $$I_{a0} = \frac{1}{3} (I_a + I_b + I_c) = \frac{1}{3} (100 \angle 0^\circ + 100 \angle -120^\circ + 0)$$
   $$100 \angle 0^\circ = 100 + j0$$
   $$100 \angle -120^\circ = -50 - j86.6$$
   $$I_{a0} = \frac{1}{3} (50 - j86.6) = 16.67 - j28.87 = 33.33 \angle -60^\circ \text{ A}$$

2. **Positive Sequence Current $I_{a1}$:**
   $$I_{a1} = \frac{1}{3} (I_a + a I_b + a^2 I_c)$$
   $$a I_b = (1 \angle 120^\circ)(100 \angle -120^\circ) = 100 \angle 0^\circ = 100 + j0$$
   $$I_{a1} = \frac{1}{3} (100 + 100 + 0) = \frac{200}{3} = 66.67 \angle 0^\circ \text{ A}$$

3. **Negative Sequence Current $I_{a2}$:**
   $$I_{a2} = \frac{1}{3} (I_a + a^2 I_b + a I_c)$$
   $$a^2 I_b = (1 \angle 240^\circ)(100 \angle -120^\circ) = 100 \angle 120^\circ = -50 + j86.6$$
   $$I_{a2} = \frac{1}{3} (100 + (-50 + j86.6) + 0) = \frac{1}{3} (50 + j86.6) = 16.67 + j28.87 = 33.33 \angle 60^\circ \text{ A}$$

---

# Module 4: Fault Analysis (Symmetrical & Unsymmetrical)

## 4.1 Symmetrical Three-Phase (3$\phi$) Faults

A 3-phase balanced short circuit is the most severe fault in terms of magnitude, though it occurs least frequently (~5% of all faults).

### 4.1.1 Transient Behavior & Synchronous Machine Reactances
When a 3-phase fault occurs near a synchronous machine, the armature current undergoes three distinct periods:
1. **Subtransient Period ($X_d''$):** Lasts first few cycles (1-3 cycles). Extremely high current magnitude due to damper winding fluxes.
2. **Transient Period ($X_d'$):** Lasts 10-30 cycles. Current decays as field winding flux decays.
3. **Steady-State Period ($X_d$):** Armature reaction fully opposes field flux; current settles to stable value.

```
 Current Waveform i(t)
    ^
|---|---|--- Envelope I" (Subtransient)
|   |   |   Envelope I' (Transient)
|   |   |   Envelope I_ss (Steady state)
+----------------------------------------> Time t
```

### 4.1.2 Short Circuit Capacity (SCC) / Fault MVA
$$\text{Fault Current } I_f = \frac{V_{prefault}}{Z_{th,pu}} \text{ p.u.}$$

$$\bbox[10px,border:2px solid #0066cc]{\text{SCC (MVA)} = \sqrt{3} \cdot V_{line,kV} \cdot I_{f,kA} = \frac{S_{base,MVA}}{Z_{th,pu}}}$$

---

## 4.2 Unsymmetrical Fault Analysis

Let $V_f$ be the pre-fault open-circuit line-to-neutral voltage at fault bus $k$ ($V_f \approx 1.0 \angle 0^\circ$ p.u.). $Z_1, Z_2, Z_0$ are the Thevenin equivalent sequence impedances seen from bus $k$.

```
Fault Type Summary Diagram:

SLG:   (Z1) ---- (Z2) ---- (Z0 + 3Zf)      [Series Interconnection]
LL:    (Z1) ---- (Z2 + Zf)                 [Parallel Interconnection (No Z0)]
DLG:   (Z1) in series with [ (Z2) || (Z0 + 3Zf) ]
```

### 4.2.1 Single Line-to-Ground (SLG) Fault
Phase $a$ shorted to ground through fault impedance $Z_f$:
- **Boundary Conditions:** $I_b = 0, I_c = 0, V_a = I_a Z_f$.

- **Sequence Currents:**
  $$I_{a0} = I_{a1} = I_{a2} = \frac{1}{3} I_a$$

$$\bbox[10px,border:2px solid #0066cc]{I_{a1} = \frac{V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}}$$

- **Total Fault Current:**
  $$I_f = I_a = 3 I_{a1} = \frac{3 V_f}{Z_1 + Z_2 + Z_0 + 3Z_f}$$

### 4.2.2 Line-to-Line (LL) Fault
Phase $b$ shorted to phase $c$ through fault impedance $Z_f$:
- **Boundary Conditions:** $I_a = 0, I_c = -I_b, V_b - V_c = I_b Z_f$.

- **Sequence Currents:**
  $$I_{a0} = 0$$
  $$I_{a1} = -I_{a2} = \frac{V_f}{Z_1 + Z_2 + Z_f}$$

- **Fault Current in Line $b$:**
  $$I_f = I_b = \sqrt{3} I_{a1} \angle -90^\circ = \frac{-j \sqrt{3} V_f}{Z_1 + Z_2 + Z_f}$$

### 4.2.3 Double Line-to-Ground (DLG) Fault
Phases $b$ and $c$ shorted together and connected to ground through impedance $Z_f$:
- **Boundary Conditions:** $I_a = 0, V_b = V_c = (I_b + I_c) Z_f$.

- **Sequence Connections:** Positive sequence network connected in series with the parallel combination of negative sequence and zero sequence networks.

$$I_{a1} = \frac{V_f}{Z_1 + \left( \frac{Z_2 (Z_0 + 3Z_f)}{Z_2 + Z_0 + 3Z_f} \right)}$$

$$I_{a2} = -I_{a1} \left( \frac{Z_0 + 3Z_f}{Z_2 + Z_0 + 3Z_f} \right)$$

$$I_{a0} = -I_{a1} \left( \frac{Z_2}{Z_2 + Z_0 + 3Z_f} \right)$$

- **Total Fault Current into Ground:**
  $$I_g = I_b + I_c = 3 I_{a0}$$

---

## 4.3 Worked Numerical Examples (Module 4)

### Numerical Example 4.1: Comprehensive Unsymmetrical Fault Calculations
**Problem Statement:**  
A 100 MVA, 11 kV synchronous generator with solidly grounded neutral has sequence reactances: $X_1 = 0.20$ p.u., $X_2 = 0.15$ p.u., $X_0 = 0.05$ p.u. The pre-fault voltage is 1.0 p.u.  
Calculate the initial subtransient fault current in p.u. and in Amperes for:
1. Symmetrical 3-Phase Fault.
2. Single Line-to-Ground (SLG) solid fault ($Z_f = 0$).
3. Line-to-Line (LL) solid fault ($Z_f = 0$).

**Solution:**

1. **Base Current Calculation:**
   $$I_b = \frac{S_{b,3\phi}}{\sqrt{3} V_{b,LL}} = \frac{100 \times 10^6}{\sqrt{3} \times 11 \times 10^3} = \frac{100,000}{19.0526} = 5248.64 \text{ A}$$

2. **3-Phase Fault:**
   $$I_f^{(3\phi)} = \frac{V_f}{X_1} = \frac{1.0}{0.20} = 5.0 \text{ p.u.}$$
   $$I_f^{(3\phi)} = 5.0 \times 5248.64 = 26,243.2 \text{ A}$$

3. **Single Line-to-Ground (SLG) Fault:**
   $$I_{a1} = \frac{V_f}{X_1 + X_2 + X_0} = \frac{1.0}{0.20 + 0.15 + 0.05} = \frac{1.0}{0.40} = 2.5 \text{ p.u.}$$
   $$I_f^{(SLG)} = I_a = 3 I_{a1} = 3 \times 2.5 = 7.5 \text{ p.u.}$$
   $$I_f^{(SLG)} = 7.5 \times 5248.64 = 39,364.8 \text{ A}$$

4. **Line-to-Line (LL) Fault:**
   $$I_{a1} = \frac{V_f}{X_1 + X_2} = \frac{1.0}{0.20 + 0.15} = \frac{1.0}{0.35} = 2.857 \text{ p.u.}$$
   $$I_f^{(LL)} = \sqrt{3} I_{a1} = \sqrt{3} \times 2.857 = 4.948 \text{ p.u.}$$
   $$I_f^{(LL)} = 4.948 \times 5248.64 = 25,970.3 \text{ A}$$

---

# Module 5: Power System Stability

## 5.1 Stability Definitions & Classification

Power system stability is the ability of an electric power system, for a given initial operating condition, to regain a state of operating equilibrium after being subjected to a physical disturbance.

```
                        Power System Stability
                                  |
      +---------------------------+---------------------------+
      |                           |                           |
Rotor Angle Stability      Voltage Stability          Frequency Stability
      |                           |
  +---+---+                   +---+---+
  |       |                   |       |
Small-   Transient         Large-   Small-
Signal   (Large-Disturbance) Disturb  Disturb
```

---

## 5.2 Derivation of the Swing Equation

Consider a synchronous generator rotor with moment of inertia $J$ (kg$\cdot$m$^2$) rotating at mechanical angular velocity $\omega_m$ (rad/s).

Newton's second law for rotation:

$$J \frac{d^2\theta_m}{dt^2} = T_m - T_e = T_a$$

Where $T_m$ is mechanical shaft torque, $T_e$ is electrical electromagnetic torque, $T_a$ is accelerating torque.

Define rotor angle $\delta_m$ relative to a synchronously rotating reference frame ($\omega_{sm}$):
$$\theta_m = \omega_{sm} t + \delta_m \implies \frac{d^2\theta_m}{dt^2} = \frac{d^2\delta_m}{dt^2}$$

Multiplying by $\omega_m$:

$$J \omega_m \frac{d^2\delta_m}{dt^2} = \omega_m T_m - \omega_m T_e = P_m - P_e = P_a$$

Define angular momentum $M = J \omega_m$. Define Inertia Constant $H$:

$$H = \frac{\text{Stored Kinetic Energy at rated speed}}{\text{Rating of machine } S_{base}} = \frac{\frac{1}{2} J \omega_{sm}^2}{S_{base}} \quad \text{[MJ / MVA]}$$

Notice that $M \approx \frac{2 H S_{base}}{\omega_{sm}}$. Converting to electrical angle $\delta = \frac{P_{poles}}{2} \delta_m$ and $\omega_s = \frac{P_{poles}}{2} \omega_{sm} = 2\pi f$:

$$\bbox[10px,border:2px solid #0066cc]{\frac{2H}{\omega_s} \frac{d^2\delta}{dt^2} = P_{m,pu} - P_{e,pu}}$$

Or in terms of $M$:

$$M \frac{d^2\delta}{dt^2} = P_m - P_e \quad \text{where } M = \frac{H}{\pi f} \text{ p.u.}\cdot\text{s}^2/\text{rad}$$

---

## 5.3 Power-Angle Equation
For a machine connected to an infinite bus through equivalent reactance $X_{th}$:

$$P_e = P_{max} \sin\delta = \frac{|E'||V|}{X_{th}} \sin\delta$$

---

## 5.4 Equal Area Criterion (EAC)

For a 1-machine infinite bus (OMIB) system without damping, the dynamic equation is $M \frac{d^2\delta}{dt^2} = P_m - P_e$.  
Multiplying both sides by $2 \frac{d\delta}{dt}$:

$$2 M \frac{d\delta}{dt} \frac{d^2\delta}{dt^2} = 2 (P_m - P_e) \frac{d\delta}{dt} \implies \frac{d}{dt} \left[ M \left(\frac{d\delta}{dt}\right)^2 \right] = 2 (P_m - P_e) \frac{d\delta}{dt}$$

Integrating from initial angle $\delta_0$ to maximum swing angle $\delta_{max}$:

$$M \left(\frac{d\delta}{dt}\right)^2 \Bigg|_{\delta_0}^{\delta_{max}} = 2 \int_{\delta_0}^{\delta_{max}} (P_m - P_e) d\delta$$

Since speed deviation $\frac{d\delta}{dt} = 0$ at both equilibrium state $\delta_0$ and maximum swing angle $\delta_{max}$:

$$\bbox[10px,border:2px solid #0066cc]{\int_{\delta_0}^{\delta_{max}} (P_m - P_e) d\delta = 0 \implies A_{accelerating} = A_{decelerating}}$$

```
   Power P
      ^
Pmax  |--------------+---------- Power Curve Pe = Pmax sin(delta)
      |             /| \
 Pm   |------------/-+--\------- Mechanical Power Pm
      |  A_acc    /  |   \  A_dec
      |          /   |    \
      +---------+----+-----+-------------> delta (rad)
               delta0 delta_c delta_max
```

### Derivation of Critical Clearing Angle ($\delta_{cr}$) for Fault Clearing
When a 3-phase fault occurs at generator terminals, $P_{e,fault} = 0$.
- Accelerating Area ($A_1$):
  $$A_1 = \int_{\delta_0}^{\delta_{cr}} (P_m - 0) d\delta = P_m (\delta_{cr} - \delta_0)$$
- Decelerating Area ($A_2$):
  $$A_2 = \int_{\delta_{cr}}^{\delta_{max}} (P_{max} \sin\delta - P_m) d\delta = P_{max} (\cos\delta_{cr} - \cos\delta_{max}) - P_m (\delta_{max} - \delta_{cr})$$

Setting $A_1 = A_2$:
$$P_m (\delta_{cr} - \delta_0) = P_{max} (\cos\delta_{cr} - \cos\delta_{max}) - P_m (\delta_{max} - \delta_{cr})$$
$$P_m \delta_{max} - P_m \delta_0 = P_{max} (\cos\delta_{cr} - \cos\delta_{max})$$

$$\bbox[10px,border:2px solid #0066cc]{\cos\delta_{cr} = \frac{P_m}{P_{max}} (\delta_{max} - \delta_0) + \cos\delta_{max}}$$

Where $\delta_{max} = \pi - \arcsin\left(\frac{P_m}{P_{max}}\right)$ radians.

### Critical Clearing Time ($t_{cr}$) Formula (for $P_{e,fault} = 0$):
During fault, $\frac{d^2\delta}{dt^2} = \frac{P_m}{M} \implies \delta(t) = \frac{P_m}{2M} t^2 + \delta_0$.

$$\bbox[10px,border:2px solid #0066cc]{t_{cr} = \sqrt{\frac{2 M (\delta_{cr} - \delta_0)}{P_m}} = \sqrt{\frac{4 H (\delta_{cr} - \delta_0)}{\omega_s P_m}}}$$

---

## 5.5 Step-by-Step Point-by-Point Solution of the Swing Equation

To compute the non-linear time-domain rotor trajectory $\delta(t)$:

```
Step 0: Initialize t = 0, delta_0, Pa(0+)
Step 1: Compute change in speed:  Delta_omega(n) = Delta_omega(n-1) + (dt / M) * Pa(n)
Step 2: Compute change in angle:  Delta_delta(n) = (dt) * Delta_omega(n)
Step 3: Update angle:            delta(n+1) = delta(n) + Delta_delta(n)
Step 4: Update time t = t + dt, repeat.
```

Recurrence formula for discrete time step $\Delta t$:

$$\Delta \delta_n = \Delta \delta_{n-1} + \frac{(\Delta t)^2}{M} P_{a,n-1}$$

$$\delta_n = \delta_{n-1} + \Delta \delta_n$$

---

## 5.6 Worked Numerical Examples (Module 5)

### Numerical Example 5.1: Critical Clearing Angle & Time Calculation
**Problem Statement:**  
A 50 Hz synchronous generator delivers $P_m = 1.0$ p.u. power to an infinite bus through a transmission network. The maximum power transfer capabilities under pre-fault, during-fault, and post-fault conditions are:
- Pre-fault: $P_{e,I} = 2.0 \sin\delta$ p.u.
- During-fault: $P_{e,II} = 0.5 \sin\delta$ p.u.
- Post-fault: $P_{e,III} = 1.5 \sin\delta$ p.u.

Inertia constant $H = 5.0$ MJ/MVA. Calculate the critical clearing angle $\delta_{cr}$ in degrees.

**Solution:**

1. **Pre-fault operating angle $\delta_0$:**
   $$1.0 = 2.0 \sin\delta_0 \implies \sin\delta_0 = 0.5 \implies \delta_0 = 30^\circ = 0.5236 \text{ rad}$$

2. **Maximum swing angle $\delta_{max}$:**
   $$\delta_{max} = \pi - \arcsin\left(\frac{P_m}{P_{max,III}}\right) = \pi - \arcsin\left(\frac{1.0}{1.5}\right) = \pi - 0.7297 = 2.4119 \text{ rad } (138.19^\circ)$$

3. **Calculate Critical Clearing Angle $\delta_{cr}$:**
   $$A_1 = \int_{\delta_0}^{\delta_{cr}} (P_m - P_{e,II}) d\delta = \int_{0.5236}^{\delta_{cr}} (1.0 - 0.5 \sin\delta) d\delta = [\delta + 0.5 \cos\delta]_{0.5236}^{\delta_{cr}}$$
   $$A_1 = (\delta_{cr} + 0.5 \cos\delta_{cr}) - (0.5236 + 0.5 \cos 30^\circ) = \delta_{cr} + 0.5 \cos\delta_{cr} - 0.9566$$

   $$A_2 = \int_{\delta_{cr}}^{\delta_{max}} (P_{e,III} - P_m) d\delta = \int_{\delta_{cr}}^{2.4119} (1.5 \sin\delta - 1.0) d\delta = [-1.5 \cos\delta - \delta]_{\delta_{cr}}^{2.4119}$$
   $$A_2 = (-1.5 \cos(2.4119) - 2.4119) - (-1.5 \cos\delta_{cr} - \delta_{cr})$$
   $$\cos(2.4119\text{ rad}) = \cos(138.19^\circ) = -0.74535$$
   $$A_2 = (-1.5(-0.74535) - 2.4119) + 1.5 \cos\delta_{cr} + \delta_{cr} = (1.1180 - 2.4119) + 1.5 \cos\delta_{cr} + \delta_{cr}$$
   $$A_2 = -1.2939 + 1.5 \cos\delta_{cr} + \delta_{cr}$$

4. **Equating $A_1 = A_2$:**
   $$\delta_{cr} + 0.5 \cos\delta_{cr} - 0.9566 = \delta_{cr} + 1.5 \cos\delta_{cr} - 1.2939$$
   $$\cos\delta_{cr} = 1.2939 - 0.9566 = 0.3373$$
   $$\delta_{cr} = \arccos(0.3373) = 70.29^\circ = 1.2268 \text{ rad}$$

$$\bbox[10px,border:2px solid #0066cc]{\delta_{cr} = 70.29^\circ}$$

---
