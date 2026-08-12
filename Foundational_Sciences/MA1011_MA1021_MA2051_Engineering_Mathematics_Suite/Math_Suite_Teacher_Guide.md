# Engineering Mathematics Suite — Teacher's Pedagogical & Mastery Guide

---

## Course Metadata & Pedagogical Objectives
**Course Codes:** MA1011 / MA1021 / MA2051  
**Title:** Engineering Mathematics Suite  
**Target Audience:** Undergraduate Electrical Engineering  

---

## 30-Lecture Detailed Delivery Plan

| Lecture # | Topic / Sub-Topic | Primary Learning Objective | Core Equations | Instructional Method |
| :--- | :--- | :--- | :--- | :--- |
| **L01** | Vector Spaces & Subspaces | Understand vector space axioms, basis & dimension | Linear independence definition | Chalkboard Proofs |
| **L02** | Matrix Rank & Nullity | Derive Rank-Nullity Theorem | $\text{Rank}(A) + \text{Nullity}(A) = n$ | Worked Matrix Examples |
| **L03** | Eigenvalues & Eigenvectors | Calculate characteristic polynomial & eigenspaces | $\det(A - \lambda I) = 0$ | Eigenvalue Board Work |
| **L04** | Cayley-Hamilton Theorem | Prove Cayley-Hamilton and apply to matrix powers $A^k$ | $P(A) = \mathbf{0}$ | Step-by-Step Proof |
| **L05** | Matrix Diagonalization | Factorize $A = P D P^{-1}$ for symmetric & general matrices | $A = P D P^{-1}$ | Worked Diagonalization Problem |
| **L06** | Singular Value Decomposition (SVD) | Derive left/right singular vectors & singular values | $A = U \Sigma V^T$ | 2x2 Matrix SVD Board Derivation |
| **L07** | Differential Operators | Calculate Gradient, Divergence, and Curl | $\nabla \phi, \nabla \cdot \mathbf{F}, \nabla \times \mathbf{F}$ | Physical Vector Field Plots |
| **L08** | Gauss' Divergence Theorem | Prove Gauss' Divergence Theorem for closed volumes | $\iiint (\nabla \cdot \mathbf{F}) dV = \iint \mathbf{F} \cdot d\mathbf{A}$ | 3D Integration Proofs |
| **L09** | Maxwell's Equations Derivation | Derive Maxwell's 1st & 2nd laws from vector calculus | $\nabla \cdot \mathbf{D} = \rho_v, \nabla \cdot \mathbf{B} = 0$ | Physics Integration Board Work |
| **L10** | Stokes' Theorem & Ampere's Law | Prove Stokes' Theorem & derive $\nabla \times \mathbf{H} = \mathbf{J}$ | $\oint \mathbf{F} \cdot d\mathbf{l} = \iint (\nabla \times \mathbf{F}) \cdot d\mathbf{A}$ | Contour Line Integral Proofs |
| **L11** | 2nd Order Homogeneous ODEs | Solve second-order linear ODEs with constant coefficients | Characteristic roots $r_1, r_2$ | RLC Circuit ODE Solutions |
| **L12** | State-Space Systems & Matrix Exp | Formulate $\dot{x} = A x + B u$ and solve via $e^{A t}$ | $x(t) = e^{A t} x(0)$ | State-Space Circuit Model |
| **L13** | Laplace Transform Properties | Apply initial/final value theorems & convolution | $\mathcal{L}\{\frac{df}{dt}\} = s F(s) - f(0)$ | Laplace Table Exercises |
| **L14** | Circuit Transients via Laplace | Solve dynamic RLC transient response in s-domain | $I(s) = \frac{V(s)}{Z(s)}$ | Worked Transient Problem |
| **L15** | Fourier Series Decomposition | Expand periodic non-sinusoidal signals into sine/cosine | Exponential Fourier series | Harmonic Spectral Plots |
| **L16** | Fourier Transform & Parseval | Evaluate continuous Fourier transforms & energy signals | $\int |f(t)|^2 dt = \frac{1}{2\pi} \int |F(\omega)|^2 d\omega$ | Energy Spectral Density |
| **L17** | Analytic Functions & C-R Equations | Derive Cauchy-Riemann equations in cartesian & polar | $\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}, \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}$ | Complex Function Derivation |
| **L18** | Complex Integration & Cauchy Formula | Prove Cauchy's Integral Theorem & Formula | $\oint \frac{f(z)}{z - z_0} dz = 2\pi j f(z_0)$ | Contour Integration Board Work |
| **L19** | Residue Theorem | Calculate residues at simple and multiple poles | $\oint f(z) dz = 2\pi j \sum \text{Res}$ | Worked Residue Evaluation |
| **L20** | Evaluation of Real Integrals via Residues | Compute improper real integrals using complex contours | Real integral evaluation | Contour Curve Diagrams |
| **L21** | Conformal Mapping | Apply $w = f(z)$ to map electrostatic field boundaries | Conformal transformation | Field Grid Mappings |
| **L22** | Newton-Raphson Method — Proof | Prove quadratic convergence rate ($\alpha = 2$) | $e_{k+1} = M e_k^2$ | Taylor Expansion Proof |
| **L23** | Newton-Raphson Load Flow App | Formulate NR Jacobian matrix for power system equations | $J \Delta x = \Delta y$ | Matrix Load Flow Walkthrough |
| **L24** | Runge-Kutta 4th Order (RK4) | Formulate RK4 4-slope integration for initial value ODEs | $y_{n+1} = y_n + \frac{h}{6}(k_1+2k_2+2k_3+k_4)$ | Numerical Slope Diagram |
| **L25** | RK4 Power System Dynamic Simulation | Apply RK4 to solve generator swing equation | $\frac{d^2\delta}{dt^2} = \frac{P_m - P_e}{M}$ | Dynamic Swing Curve Plot |
| **L26** | Gauss-Seidel Matrix Solver | Formulate GS iterative solver for linear systems | $x_i^{(k+1)}$ update equation | Convergence Rate Analysis |
| **L27** | Numerical Integration (Simpson's 1/3) | Formulate Simpson's 1/3 and 3/8 integration rules | $\int f(x) dx$ approximations | Parabolic Interpolation Proof |
| **L28** | Partial Differential Equations (PDEs) | Solve 1D Wave & Heat equations via separation of variables | $\frac{\partial^2 u}{\partial t^2} = c^2 \frac{\partial^2 u}{\partial x^2}$ | Boundary Value Solutions |
| **L29** | Engineering Case Study — State-Space | Deep-dive matrix exponential analysis of 3-bus grid | $e^{A t}$ state transition | Grid State Simulation |
| **L30** | Course Synthesis & Review | Comprehensive review of Linear Algebra, ODEs, Complex | Whole syllabus | Exam Review Workshop |

---

## Question Bank & Complete Step-by-Step Marking Rubrics

### Mid-Semester Examination (10 Marks)

#### Question 1 (10 Marks):
Find $e^{A t}$ for $A = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix}$ using Laplace transforms. (10 Marks)

**Marking Rubric:**
- **Step 1:** Formulate $(s I - A) = \begin{bmatrix} s & -1 \\ 2 & s+3 \end{bmatrix}$, $\det = s^2 + 3s + 2 = (s+1)(s+2)$. **(3 Marks)**
- **Step 2:** Inverse matrix $(s I - A)^{-1} = \frac{1}{(s+1)(s+2)} \begin{bmatrix} s+3 & 1 \\ -2 & s \end{bmatrix}$. **(3 Marks)**
- **Step 3:** Partial fraction breakdown:
  $\frac{s+3}{(s+1)(s+2)} = \frac{2}{s+1} - \frac{1}{s+2}$, $\frac{1}{(s+1)(s+2)} = \frac{1}{s+1} - \frac{1}{s+2}$, etc. **(2 Marks)**
- **Step 4:** Inverse Laplace $e^{A t} = \begin{bmatrix} 2 e^{-t} - e^{-2t} & e^{-t} - e^{-2t} \\ -2 e^{-t} + 2 e^{-2t} & -e^{-t} + 2 e^{-2t} \end{bmatrix}$. **(2 Marks)**

---
