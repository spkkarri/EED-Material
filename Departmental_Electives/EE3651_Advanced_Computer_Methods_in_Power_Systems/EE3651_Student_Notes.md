# EE3651: Advanced Computer Methods in Power Systems — Comprehensive Student Lecture Notes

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
