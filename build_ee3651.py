import os

base_dir = r'C:\Users\sriph\Downloads\EED Material\Departmental_Electives'

def write_file(sub_folder, filename, content):
    folder_path = os.path.join(base_dir, sub_folder)
    os.makedirs(folder_path, exist_ok=True)
    full_path = os.path.join(folder_path, filename)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Successfully written: {full_path} ({len(content)} bytes)")

student_notes_content = r"""# EE3651: Advanced Computer Methods in Power Systems — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3651  
**Course Title:** Advanced Computer Methods in Power Systems  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Target Audience:** Undergraduate Electrical Engineering Students (B.Tech R24 Curriculum)  
**Prerequisites:** Power System Analysis, Linear Algebra, Matrix Computation

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Formulate bus admittance matrices ($Y_{bus}$)** using graph theory incidence matrices ($A, K, B$) and singular transformation methods, modeling off-nominal tap ratio transformers.
2. **Implement the step-by-step $Z_{bus}$ building algorithm**, executing Type 1, 2, 3, and 4 modifications along with Kron reduction for network modifications.
3. **Execute symmetrical and unsymmetrical fault calculations** using sequence $Z_{bus}$ matrices for $L-L-L, L-G, L-L,$ and $L-L-G$ faults.
4. **Apply sparse matrix techniques**, triangular LU decomposition, and Tinney optimal ordering schemes to large-scale load flow solvers.
5. **Formulate contingency analysis algorithms and Weighted Least Squares (WLS) state estimation**, including bad data detection for energy management systems (EMS).

---

# Unit 1: Incidence and Network Matrices

## 1.1 Graph Theory Foundations & Incidence Matrices
A power network with $N$ buses (nodes) and $E$ transmission lines (elements/edges) is represented as a directed graph.

```
       Bus 1 (Ref) ------------[ Element 1 ]------------> Bus 2
          |                                                 |
          |                                                 |
      [Element 2]                                      [Element 3]
          |                                                 |
          V                                                 V
        Bus 3 <----------------[ Element 4 ]--------------- Bus 4
```

### 1.1.1 Definitions
- **Bus Incidence Matrix ($A$):** Size $(E \times N)$. Quantifies connection of elements to buses:
  $$A_{ij} = \begin{cases} +1 & \text{if element } i \text{ leaves bus } j \\ -1 & \text{if element } i \text{ enters bus } j \\ 0 & \text{if element } i \text{ is not connected to bus } j \end{cases}$$
- **Reduced Bus Incidence Matrix ($A_r$):** Size $(E \times (N-1))$, formed by removing the column corresponding to the reference bus.

### 1.1.2 Singular Transformation Derivation of $Y_{bus}$
Let $\mathbf{i}_e$ be the primitive element current vector, $\mathbf{v}_e$ the primitive element voltage vector, and $[y]$ the primitive admittance matrix:
$$\mathbf{i}_e = [y] \mathbf{v}_e$$

By Kirchhoff's Current Law (KCL) at all non-reference buses:
$$A_r^T \mathbf{i}_e = \mathbf{I}_{bus}$$

The element voltage vector $\mathbf{v}_e$ is related to bus voltage vector $\mathbf{V}_{bus}$ via:
$$\mathbf{v}_e = A_r \mathbf{V}_{bus}$$

Substituting $\mathbf{v}_e$ into primitive admittance equations:
$$\mathbf{i}_e = [y] A_r \mathbf{V}_{bus}$$

Multiplying by $A_r^T$:
$$A_r^T \mathbf{i}_e = A_r^T [y] A_r \mathbf{V}_{bus} = \mathbf{I}_{bus}$$

Therefore, the bus admittance matrix is derived as:
$$[Y_{bus}] = A_r^T [y] A_r$$

---

## 1.2 Modeling Off-Nominal Tap Ratio Transformers
For a transformer between bus $i$ and bus $j$ with complex off-nominal tap ratio $a : 1$ (where $a = a e^{j\theta}$):

```
       Bus i o--------( a : 1 )------[ y_ij ]--------o Bus j
```

The nodal admittance equation in matrix form is:
$$\begin{bmatrix} I_i \\ I_j \end{bmatrix} = \begin{bmatrix} |a|^2 y_{ij} & -a y_{ij} \\ -a^* y_{ij} & y_{ij} \end{bmatrix} \begin{bmatrix} V_i \\ V_j \end{bmatrix}$$

---

# Unit 2: Algorithms for Formation of $Z_{bus}$ Matrix

## 2.1 Step-by-Step $Z_{bus}$ Building Algorithm

```
+-----------------------------------------------------------------------------------+
|                        Z_BUS BUILDING ALGORITHM MODIFICATIONS                     |
+---------------+--------------------------------------+----------------------------+
| Type          | Network Addition Description         | Impact on Z_bus Size       |
+---------------+--------------------------------------+----------------------------+
| **Type 1**    | Add branch $z_b$ from new bus $k+1$ | Expands matrix size by     |
|               | to Reference Bus 0                   | 1 row & 1 column (diagonal)|
+---------------+--------------------------------------+----------------------------+
| **Type 2**    | Add branch $z_b$ from new bus $k+1$ | Expands matrix size by     |
|               | to existing bus $i$                  | 1 row & 1 column           |
+---------------+--------------------------------------+----------------------------+
| **Type 3**    | Add branch $z_b$ from existing bus $i$| Temporary expansion +     |
|               | to Reference Bus 0                   | Kron Reduction             |
+---------------+--------------------------------------+----------------------------+
| **Type 4**    | Add branch $z_b$ between existing    | Temporary expansion +      |
|               | buses $i$ and $j$                    | Kron Reduction             |
+---------------+--------------------------------------+----------------------------+
```

### 2.1.1 Kron Reduction Formula
When a temporary loop row/column $L$ is formed in Type 3 or Type 4 modifications, it is eliminated via Kron reduction:
$$Z_{jk}^{\text{new}} = Z_{jk}^{\text{old}} - \frac{Z_{j, L} \cdot Z_{L, k}}{Z_{L, L}}$$

---

## 2.2 Solved Numerical Problem 1: $Z_{bus}$ Matrix Building

**Problem Statement:**  
Form the $Z_{bus}$ matrix for a 2-bus network with reference bus 0. The network impedance elements are:  
- Element 1: Branch between reference bus 0 and Bus 1 with impedance $z_{10} = j 0.25\text{ p.u.}$
- Element 2: Branch between Bus 1 and Bus 2 with impedance $z_{12} = j 0.10\text{ p.u.}$
- Element 3: Branch between Bus 2 and reference bus 0 with impedance $z_{20} = j 0.40\text{ p.u.}$

Calculate step-by-step using the building algorithm.

### Solution:

#### Step 1: Add Element 1 ($z_{10} = j 0.25$) from New Bus 1 to Reference 0 (Type 1 Modification)
$$Z_{bus}^{(1)} = \begin{bmatrix} Z_{11} \end{bmatrix} = \begin{bmatrix} z_{10} \end{bmatrix} = \begin{bmatrix} j 0.25 \end{bmatrix}$$

#### Step 2: Add Element 2 ($z_{12} = j 0.10$) from New Bus 2 to Existing Bus 1 (Type 2 Modification)
For Type 2:
- $Z_{21} = Z_{12} = Z_{11} = j 0.25$
- $Z_{22} = Z_{11} + z_{12} = j 0.25 + j 0.10 = j 0.35$

$$Z_{bus}^{(2)} = \begin{bmatrix} j 0.25 & j 0.25 \\ j 0.25 & j 0.35 \end{bmatrix}$$

#### Step 3: Add Element 3 ($z_{20} = j 0.40$) from Existing Bus 2 to Reference 0 (Type 3 Modification)
Type 3 adds a temporary row/column $L$:
- Row $L$ elements: $Z_{L, 1} = Z_{21} = j 0.25$, $Z_{L, 2} = Z_{22} = j 0.35$
- Diagonal element: $Z_{L, L} = Z_{22} + z_{20} = j 0.35 + j 0.40 = j 0.75$

Augmented $Z_{bus}$:
$$Z_{\text{aug}} = \begin{bmatrix} j 0.25 & j 0.25 & | & j 0.25 \\ j 0.25 & j 0.35 & | & j 0.35 \\ -- & -- & + & -- \\ j 0.25 & j 0.35 & | & j 0.75 \end{bmatrix}$$

#### Step 4: Apply Kron Reduction to Eliminate Row/Column $L$
Formula: $Z_{jk}^{\text{final}} = Z_{jk} - \frac{Z_{j, L} Z_{L, k}}{Z_{L, L}}$

1. **Calculate $Z_{11}^{\text{final}}$:**
   $$Z_{11}^{\text{final}} = j 0.25 - \frac{(j 0.25)(j 0.25)}{j 0.75} = j 0.25 - \frac{-0.0625}{j 0.75} = j 0.25 - j 0.0833 = j 0.1667\text{ p.u.}$$

2. **Calculate $Z_{12}^{\text{final}} = Z_{21}^{\text{final}}$:**
   $$Z_{12}^{\text{final}} = j 0.25 - \frac{(j 0.25)(j 0.35)}{j 0.75} = j 0.25 - j 0.1167 = j 0.1333\text{ p.u.}$$

3. **Calculate $Z_{22}^{\text{final}}$:**
   $$Z_{22}^{\text{final}} = j 0.35 - \frac{(j 0.35)(j 0.35)}{j 0.75} = j 0.35 - j 0.1633 = j 0.1867\text{ p.u.}$$

**Final $Z_{bus}$ Matrix:**
$$Z_{bus} = \begin{bmatrix} j 0.1667 & j 0.1333 \\ j 0.1333 & j 0.1867 \end{bmatrix}\text{ p.u.}$$

---

# Unit 3: Short Circuit Calculations using $Z_{bus}$

## 3.1 Fault Analysis Equations

### 3.1.1 3-Phase Symmetrical Fault ($L-L-L$) at Bus $k$ through Fault Impedance $Z_f$
The subtransient fault current $I_f''$ is:
$$I_f'' = \frac{V_k^{(0)}}{Z_{kk} + Z_f}$$
where $V_k^{(0)}$ is the pre-fault voltage at bus $k$ (typically $1.0 \angle 0^\circ\text{ p.u.}$).

Post-fault bus voltage at any bus $i$:
$$V_i^f = V_i^{(0)} - Z_{ik} \cdot I_f''$$

---

## 3.2 Unsymmetrical Faults using Sequence $Z_{bus}$ Matrices

### 3.2.1 Single Line-to-Ground (L-G) Fault at Bus $k$
Using positive ($Z_{kk}^{(1)}$), negative ($Z_{kk}^{(2)}$), and zero ($Z_{kk}^{(0)}$) sequence $Z_{bus}$ matrices:
$$I_{f0} = I_{f1} = I_{f2} = \frac{V_k^{(0)}}{Z_{kk}^{(1)} + Z_{kk}^{(2)} + Z_{kk}^{(0)} + 3 Z_f}$$

Total phase-A fault current entering ground:
$$I_f = 3 \cdot I_{f0} = \frac{3 \cdot V_k^{(0)}}{Z_{kk}^{(1)} + Z_{kk}^{(2)} + Z_{kk}^{(0)} + 3 Z_f}$$

---

## 3.3 Solved Numerical Problem 2: L-G Fault Calculation

**Problem Statement:**  
A single line-to-ground fault occurs at Bus 2 of a 2-bus power system through a fault impedance $Z_f = j 0.05\text{ p.u.}$  
Pre-fault voltage at Bus 2 is $V_2^{(0)} = 1.0 \angle 0^\circ\text{ p.u.}$  
The diagonal elements of sequence $Z_{bus}$ matrices at Bus 2 are:  
- $Z_{22}^{(1)} = j 0.1867\text{ p.u.}$
- $Z_{22}^{(2)} = j 0.1867\text{ p.u.}$
- $Z_{22}^{(0)} = j 0.1000\text{ p.u.}$

Calculate:
1. Sequence fault currents $I_{f1}, I_{f2}, I_{f0}$.
2. Total phase fault current $I_{f, \text{phase A}}$ in p.u.
3. Post-fault phase voltages at Bus 2.

### Solution:

#### Step 1: Calculate Sequence Current $I_{f0} = I_{f1} = I_{f2}$
$$Z_{\text{total}} = Z_{22}^{(1)} + Z_{22}^{(2)} + Z_{22}^{(0)} + 3 Z_f$$
$$Z_{\text{total}} = j 0.1867 + j 0.1867 + j 0.1000 + 3(j 0.05) = j 0.4734 + j 0.1500 = j 0.6234\text{ p.u.}$$

Sequence currents:
$$I_{f1} = I_{f2} = I_{f0} = \frac{1.0 \angle 0^\circ}{j 0.6234} = -j 1.6041\text{ p.u.} = 1.6041 \angle -90^\circ\text{ p.u.}$$

#### Step 2: Total Phase Fault Current $I_f$
$$I_{f, \text{phase A}} = 3 \cdot I_{f0} = 3 \times (-j 1.6041) = -j 4.8123\text{ p.u.} = 4.8123 \angle -90^\circ\text{ p.u.}$$

#### Step 3: Calculate Post-Fault Sequence Voltages at Bus 2
- $V_2^{(1)} = V_2^{(0)} - Z_{22}^{(1)} I_{f1} = 1.0 - (j 0.1867)(-j 1.6041) = 1.0 - 0.2995 = 0.7005\text{ p.u.}$
- $V_2^{(2)} = 0 - Z_{22}^{(2)} I_{f2} = -(j 0.1867)(-j 1.6041) = -0.2995\text{ p.u.}$
- $V_2^{(0)} = 0 - Z_{22}^{(0)} I_{f0} = -(j 0.1000)(-j 1.6041) = -0.1604\text{ p.u.}$

#### Step 4: Calculate Post-Fault Phase Voltages at Bus 2
- Phase A: $V_a = V_2^{(1)} + V_2^{(2)} + V_2^{(0)} = 0.7005 - 0.2995 - 0.1604 = 0.2406\text{ p.u.}$ (Equal to $I_f \times Z_f = 4.8123 \times 0.05 = 0.2406\text{ p.u.}$, verifying accuracy!).

---

# Unit 4: Sparsity Technique in Load Flow Studies

## 4.1 Sparse Matrix Storage & LU Decomposition
Since transmission buses connect to only 2–4 neighboring buses on average, $Y_{bus}$ is over $95\%$ sparse in large networks.

### 4.1.1 Compressed Sparse Row (CSR) Format
Stores matrix using 3 one-dimensional arrays:
1. `val`: Non-zero numerical values.
2. `col_ind`: Column indices corresponding to elements in `val`.
3. `row_ptr`: Index pointers where each matrix row begins in `val`.

---

## 4.2 Optimal Ordering Schemes (Tinney Schemes)
Reordering network buses prior to LU factorization minimizes non-zero fill-in elements created during Gaussian elimination.

- **Tinney Scheme 1:** Order buses by initial connected branch count (degree) in ascending order.
- **Tinney Scheme 2:** Dynamic minimum degree ordering. At step $k$, select bus with minimum number of connected branches.
- **Tinney Scheme 3:** Dynamic minimum fill-in ordering. At step $k$, select bus that creates the minimum number of new fill-in off-diagonal entries.

---

# Unit 5: Contingency Analysis & State Estimation

## 5.1 Power System State Estimation (Weighted Least Squares - WLS)
State estimation computes the most likely system state vector $\mathbf{x} = [\mathbf{\theta}, \mathbf{V}]^T$ from noisy sensor measurements $\mathbf{z}$.

### 5.1.1 Measurement Model & WLS Derivation
$$\mathbf{z} = h(\mathbf{x}) + \mathbf{e}$$
where $\mathbf{e} \sim \mathcal{N}(0, R)$ is the measurement error vector with covariance matrix $R = \text{diag}(\sigma_1^2, \dots, \sigma_m^2)$.

WLS minimizes the sum of weighted squared residuals:
$$J(\mathbf{x}) = [\mathbf{z} - h(\mathbf{x})]^T R^{-1} [\mathbf{z} - h(\mathbf{x})]$$

For linear measurement model $\mathbf{z} = H \mathbf{x} + \mathbf{e}$:
Setting $\nabla_{\mathbf{x}} J(\mathbf{x}) = 0$ yields the Normal Equations:
$$\left( H^T R^{-1} H \right) \mathbf{\hat{x}} = H^T R^{-1} \mathbf{z}$$

The optimal WLS state estimate is derived as:
$$\mathbf{\hat{x}} = \left( H^T W H \right)^{-1} H^T W \mathbf{z}$$
where $W = R^{-1} = \text{diag}(1/\sigma_1^2, \dots, 1/\sigma_m^2)$ is the measurement weight matrix.

---
"""

teacher_guide_content = r"""# EE3651: Advanced Computer Methods in Power Systems — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3651  
**Course Title:** Advanced Computer Methods in Power Systems  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Graph Theory Principles in Power Systems | Nodes, Edges, Directed Graphs, Trees, Co-trees | $l = b - n + 1$ | Stagg & El-Abiad Ch 1 |
| **L02** | Bus & Loop Incidence Matrices | Derivation of $[A], [A_r], [B], [K]$ matrices | $A_r^T \mathbf{i}_e = \mathbf{I}_{bus}$ | Stagg Ch 2, Pai Ch 2 |
| **L03** | Primitive Networks & Singular Transformation | Primitive $[y]$ and $[z]$ matrix formulations | $[Y_{bus}] = A_r^T [y] A_r$ | Stagg Ch 2 |
| **L04** | Direct Inspection Method for $Y_{bus}$ Formation | Off-diagonal $Y_{ij} = -y_{ij}$, Diagonal $Y_{ii} = \sum y_{ik}$ | Self & Mutual admittance rules | Pai Ch 2, Saadat Ch 6 |
| **L05** | Modeling Off-Nominal Tap Ratio Transformers | Complex tap ratio $a : 1$ nodal matrix derivation | $Y_{\text{tap}} = \begin{bmatrix} |a|^2 y & -a y \\ -a^* y & y \end{bmatrix}$ | Stagg Ch 3 |
| **L06** | Introduction to $Z_{bus}$ Matrix & Building Algorithm | Physical meaning of $Z_{bus}$ vs $Y_{bus}$ | Operational overview | Stagg Ch 4, Pai Ch 3 |
| **L07** | $Z_{bus}$ Algorithm: Type 1 Modification | Adding branch $z_b$ from new bus to reference | $Z_{\text{new}} = \text{diag}(Z_{\text{old}}, z_b)$ | Pai Ch 3 |
| **L08** | $Z_{bus}$ Algorithm: Type 2 Modification | Adding branch $z_b$ from new bus to existing bus | $Z_{k+1, j} = Z_{i, j}, Z_{k+1, k+1} = Z_{ii} + z_b$ | Pai Ch 3 |
| **L09** | $Z_{bus}$ Algorithm: Type 3 Modification | Adding branch $z_b$ from existing bus to reference | Temporary loop + Kron reduction | Pai Ch 3 |
| **L10** | $Z_{bus}$ Algorithm: Type 4 Modification & Kron Reduction | Adding branch $z_b$ between two existing buses | $Z_{jk}^{\text{new}} = Z_{jk} - \frac{Z_{jL} Z_{Lk}}{Z_{LL}}$ | Stagg Ch 4, Pai Ch 3 |
| **L11** | Network Modifications & Removal of Transmission Lines | Negative impedance insertion in $Z_{bus}$ | Modification matrix updates | Pai Ch 3 |
| **L12** | Symmetrical 3-Phase Fault Analysis ($L-L-L$) via $Z_{bus}$ | Subtransient fault current & post-fault voltages | $I_f'' = \frac{V_k^{(0)}}{Z_{kk}}, V_i^f = V_i^{(0)} - Z_{ik} I_f''$ | Saadat Ch 9 |
| **L13** | Sequence $Z_{bus}$ Matrices ($Z^{(1)}, Z^{(2)}, Z^{(0)}$) | Decoupled symmetrical component networks | Sequence decoupling | Grainger & Stevenson Ch 12 |
| **L14** | Single Line-to-Ground (L-G) Fault Analysis | Sequence network series interconnection | $I_f = \frac{3 V_k^{(0)}}{Z_{kk}^{(1)} + Z_{kk}^{(2)} + Z_{kk}^{(0)} + 3 Z_f}$ | Grainger Ch 12 |
| **L15** | Line-to-Line (L-L) & Double Line-to-Ground (L-L-G) Faults | Sequence network parallel connections | Closed-form fault equations | Grainger Ch 12 |
| **L16** | Concept of Matrix Sparsity in Power Systems | Sparsity percentage, Storage benefits | Sparsity $\%> 95\%$ | Pai Ch 5 |
| **L17** | Sparse Storage Schemes: CSR, CSC & Linked Lists | Row pointers, column index vectors | Compressed array memory sizing | Pai Ch 5 |
| **L18** | LU Decomposition & Forward/Backward Substitution | $Y_{bus} = L \cdot U$ triangular factorization | $L y = b, U x = y$ | Stagg Ch 6 |
| **L19** | Optimal Bus Ordering Schemes: Tinney 1, 2, and 3 | Minimum degree vs minimum fill-in ordering | Elimination of fill-in elements | Pai Ch 5 |
| **L20** | Sparsity Application to Newton-Raphson Load Flow | Sparse Jacobian matrix LU factorization | $[J] \Delta x = \Delta S$ | Saadat Ch 6 |
| **L21** | Introduction to Contingency Analysis in Power Systems | Security assessment, Single element outages ($N-1$) | Screening & Ranking metrics | Wood & Wollenberg Ch 11 |
| **L22** | Contingency Calculation using $Z_{bus}$ & $Y_{bus}$ Factors | Sherman-Morrison-Woodbury matrix inversion lemma | $\Delta Z = \frac{Z c c^T Z}{1 - c^T Z c}$ | Wood & Wollenberg Ch 11 |
| **L23** | Fast Line Outage Simulation & Distribution Factors | Line Outage Distribution Factors (LODF) | $\text{LODF}_{k, m} = \frac{\Delta P_k}{P_m^0}$ | Wood & Wollenberg Ch 11 |
| **L24** | Power System State Estimation Principles | SCADA measurements, State vector $\mathbf{x} = [\theta, V]$ | Measurement model $z = h(x) + e$ | Wood & Wollenberg Ch 12 |
| **L25** | Weighted Least Squares (WLS) State Estimation | Derivation of Normal Equations & Gain Matrix $G$ | $\hat{x} = (H^T W H)^{-1} H^T W z$ | Wood & Wollenberg Ch 12 |
| **L26** | Iterative WLS for Non-linear Power Measurement Models | Taylor series linearization of $h(x)$, Jacobian $H$ | $G(\mathbf{x}^k) \Delta \mathbf{x}^k = H^T W (z - h(\mathbf{x}^k))$ | Wood & Wollenberg Ch 12 |
| **L27** | Bad Data Detection & Identification in State Estimation | Measurement residual vector $\mathbf{r} = \mathbf{z} - h(\mathbf{\hat{x}})$ | Chi-square ($\chi^2$) distribution test | Wood & Wollenberg Ch 12 |
| **L28** | Dynamic State Estimation & PMU Integration | Phasor Measurement Units (PMU), Linear state estimation | Synchrophasor linear model | Wood & Wollenberg Ch 12 |
| **L29** | Computer Implementation Project & Code Structuring | Python/MATLAB execution of load flow & fault solver | Vectorized computation | Lab Practical |
| **L30** | Course Synthesis & Advanced Topics | Real-time Energy Management Systems (EMS) | Comprehensive Synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

### 1. Stagg and El-Abiad — *Computer Methods in Power Systems Analysis* (McGraw-Hill)
- **Best Used For:** Units 1 & 2 (Incidence matrix singular transformation, $Z_{bus}$ building algorithm step-by-step proofs).

### 2. M.A. Pai — *Computer Techniques in Power System Analysis* (Tata McGraw-Hill)
- **Best Used For:** Units 2, 4 (Detailed $Z_{bus}$ building examples, Matrix Sparsity techniques, LU decomposition).

### 3. Allen J. Wood & Bruce F. Wollenberg — *Power Generation, Operation, and Control* (Wiley)
- **Best Used For:** Units 5 (Contingency analysis, LODF factors, WLS State Estimation, bad data detection).

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: $Z_{bus}$ is Inverse of $Y_{bus}$ in Sparse Form
- **Student Error:** Students assume $Z_{bus}$ is sparse because $Y_{bus}$ is sparse.
- **Pedagogical Strategy:** Show explicitly that while $Y_{bus}$ is over $90\%$ sparse, $Z_{bus}$ is a FULL dense matrix. Explain why building algorithms are used instead of explicit matrix inversion.

---

# Part 4: Comprehensive Question Bank & Marking Rubrics

## Short Answer Questions (5 Marks Each)

### Q1: Explain Type 3 modification in $Z_{bus}$ building algorithm and state the Kron reduction formula.
**Marking Rubric:**
- **Modification Description (2 Marks):** Explains adding a branch $z_b$ from an existing bus $i$ to reference bus 0.
- **Temporary Row Formation (1.5 Marks):** Defines temporary row elements $Z_{L, j} = Z_{i, j}$ and $Z_{L, L} = Z_{ii} + z_b$.
- **Kron Reduction Formula (1.5 Marks):** Correctly writes $Z_{jk}^{\text{new}} = Z_{jk} - \frac{Z_{jL} Z_{Lk}}{Z_{LL}}$.

---

## Long Analytical & Numerical Questions (15 Marks Each)

### Q2: For a 2-bus system with $Z_{22}^{(1)} = j 0.20, Z_{22}^{(2)} = j 0.20, Z_{22}^{(0)} = j 0.10\text{ p.u.}$, calculate the total fault current for an L-G fault at Bus 2 with fault impedance $Z_f = j 0.03\text{ p.u.}$ (15 Marks)

**Marking Rubric:**
1. **Total Impedance Calculation (4 Marks):**
   - $Z_{\text{total}} = Z^{(1)} + Z^{(2)} + Z^{(0)} + 3 Z_f = j 0.20 + j 0.20 + j 0.10 + 3(j 0.03) = j 0.59\text{ p.u.}$
2. **Sequence Fault Current (4 Marks):**
   - $I_{f0} = I_{f1} = I_{f2} = \frac{1.0 \angle 0^\circ}{j 0.59} = -j 1.6949\text{ p.u.}$
3. **Total Phase Fault Current (4 Marks):**
   - $I_{f, \text{phase A}} = 3 \times (-j 1.6949) = -j 5.0847\text{ p.u.} = 5.0847 \angle -90^\circ\text{ p.u.}$
4. **Physical Interpretation & Units (3 Marks):**
   - Explains zero-sequence current path through neutral/ground and confirms p.u. magnitude.

---
"""

write_file('EE3651_Advanced_Computer_Methods_in_Power_Systems', 'EE3651_Student_Notes.md', student_notes_content)
write_file('EE3651_Advanced_Computer_Methods_in_Power_Systems', 'EE3651_Teacher_Guide.md', teacher_guide_content)
print("EE3651 complete.")
