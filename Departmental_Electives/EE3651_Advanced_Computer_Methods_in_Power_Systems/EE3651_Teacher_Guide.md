# EE3651: Advanced Computer Methods in Power Systems — Comprehensive Teacher's Guide & Syllabus Plan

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
