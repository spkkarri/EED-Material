# EE3601: Advanced Control Systems — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE3601  
**Course Title:** Advanced Control Systems  
**Target Audience:** Undergraduate Electrical Engineering Students  
**Prerequisites:** Control Systems (EE2061), Signals and Systems (EC1521), Linear Algebra, Ordinary Differential Equations.

---

# Module 1: State Space Analysis & System Representations

## 1.1 First-Principles State-Space Formulation

A general linear time-invariant (LTI) continuous-time dynamic system is modeled by:
$$\dot{\mathbf{x}}(t) = \mathbf{A} \mathbf{x}(t) + \mathbf{B} \mathbf{u}(t)$$
$$\mathbf{y}(t) = \mathbf{C} \mathbf{x}(t) + \mathbf{D} \mathbf{u}(t)$$
where $\mathbf{x}(t) \in \mathbb{R}^n$ is the state vector, $\mathbf{u}(t) \in \mathbb{R}^m$ is the control input vector, $\mathbf{y}(t) \in \mathbb{R}^p$ is the output vector, $\mathbf{A} \in \mathbb{R}^{n \times n}$ is the system matrix, $\mathbf{B} \in \mathbb{R}^{n \times m}$ is the input matrix, $\mathbf{C} \in \mathbb{R}^{p \times n}$ is the output matrix, and $\mathbf{D} \in \mathbb{R}^{p \times m}$ is the feedforward matrix.

### 1.1.1 State Transition Matrix $e^{\mathbf{A}t}$ Derivation
Taking the Laplace transform of homogeneous state equation $\dot{\mathbf{x}}(t) = \mathbf{A} \mathbf{x}(t)$ with initial conditions $\mathbf{x}(0)$:
$$s \mathbf{X}(s) - \mathbf{x}(0) = \mathbf{A} \mathbf{X}(s) \implies (s \mathbf{I} - \mathbf{A}) \mathbf{X}(s) = \mathbf{x}(0)$$
$$\mathbf{X}(s) = (s \mathbf{I} - \mathbf{A})^{-1} \mathbf{x}(0)$$

Taking the inverse Laplace transform defines the State Transition Matrix $\boldsymbol{\Phi}(t) = e^{\mathbf{A}t}$:
$$\boldsymbol{\Phi}(t) = e^{\mathbf{A}t} = \mathcal{L}^{-1} \left\{ (s \mathbf{I} - \mathbf{A})^{-1} \right\} = \mathbf{I} + \mathbf{A}t + \frac{\mathbf{A}^2 t^2}{2!} + \dots \quad \blacksquare$$

### 1.1.2 Complete Solution of Non-Homogeneous State Equation
Using integrating factor $e^{-\mathbf{A}t}$:
$$\frac{d}{dt} \left( e^{-\mathbf{A}t} \mathbf{x}(t) \right) = e^{-\mathbf{A}t} \mathbf{B} \mathbf{u}(t)$$
Integrating from $0$ to $t$:
$$\mathbf{x}(t) = e^{\mathbf{A}t} \mathbf{x}(0) + \int_0^t e^{\mathbf{A}(t-\tau)} \mathbf{B} \mathbf{u}(\tau) d\tau \quad \blacksquare$$

---

## 1.2 Canonical Realizations

Given transfer function $G(s) = \frac{Y(s)}{U(s)} = \frac{b_0 s^n + b_1 s^{n-1} + \dots + b_n}{s^n + a_1 s^{n-1} + \dots + a_n}$:

### 1.1.3 Controllable Canonical Form (CCF)
$$\mathbf{A}_{ccf} = \begin{bmatrix}
0 & 1 & 0 & \dots & 0 \\
0 & 0 & 1 & \dots & 0 \\
\vdots & \vdots & \vdots & \ddots & \vdots \\
0 & 0 & 0 & \dots & 1 \\
-a_n & -a_{n-1} & -a_{n-2} & \dots & -a_1
\end{bmatrix}, \quad
\mathbf{B}_{ccf} = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \\ 1 \end{bmatrix}$$

---

## 1.3 Solved Numerical Problems

### Numerical 1.1: State Transition Matrix Computation
**Problem Statement:** Given system matrix $\mathbf{A} = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix}$. Compute $e^{\mathbf{A}t}$ using Laplace transform matrix inversion.

**Solution:**
1. **Form $(s\mathbf{I} - \mathbf{A})$:**
   $$s\mathbf{I} - \mathbf{A} = \begin{bmatrix} s & 0 \\ 0 & s \end{bmatrix} - \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix} = \begin{bmatrix} s & -1 \\ 2 & s+3 \end{bmatrix}$$

2. **Compute Determinant & Inverse $(s\mathbf{I} - \mathbf{A})^{-1}$:**
   $$\det(s\mathbf{I} - \mathbf{A}) = s(s+3) - (-1)(2) = s^2 + 3s + 2 = (s+1)(s+2)$$
   $$(s\mathbf{I} - \mathbf{A})^{-1} = \frac{1}{(s+1)(s+2)} \begin{bmatrix} s+3 & 1 \\ -2 & s \end{bmatrix} = \begin{bmatrix} \frac{s+3}{(s+1)(s+2)} & \frac{1}{(s+1)(s+2)} \\ \frac{-2}{(s+1)(s+2)} & \frac{s}{(s+1)(s+2)} \end{bmatrix}$$

3. **Partial Fraction Expansion:**
   $$\frac{s+3}{(s+1)(s+2)} = \frac{2}{s+1} - \frac{1}{s+2}$$
   $$\frac{1}{(s+1)(s+2)} = \frac{1}{s+1} - \frac{1}{s+2}$$
   $$\frac{-2}{(s+1)(s+2)} = \frac{-2}{s+1} + \frac{2}{s+2}$$
   $$\frac{s}{(s+1)(s+2)} = \frac{-1}{s+1} + \frac{2}{s+2}$$

4. **Take Inverse Laplace Transform:**
   $$e^{\mathbf{A}t} = \begin{bmatrix} 2e^{-t} - e^{-2t} & e^{-t} - e^{-2t} \\ -2e^{-t} + 2e^{-2t} & -e^{-t} + 2e^{-2t} \end{bmatrix} \quad \blacksquare$$

---

# Module 2: Controllability, Observability & Pole Placement

## 2.1 Controllability & Observability Criteria

1. **Kalman Controllability Matrix $\mathbf{M}_c$:**
   $$\mathbf{M}_c = \begin{bmatrix} \mathbf{B} & \mathbf{A}\mathbf{B} & \mathbf{A}^2\mathbf{B} & \dots & \mathbf{A}^{n-1}\mathbf{B} \end{bmatrix}$$
   System is completely state controllable if and only if $\text{Rank}(\mathbf{M}_c) = n$.

2. **Kalman Observability Matrix $\mathbf{M}_o$:**
   $$\mathbf{M}_o = \begin{bmatrix} \mathbf{C} \\ \mathbf{C}\mathbf{A} \\ \mathbf{C}\mathbf{A}^2 \\ \vdots \\ \mathbf{C}\mathbf{A}^{n-1} \end{bmatrix}$$
   System is completely state observable if and only if $\text{Rank}(\mathbf{M}_o) = n$.

---

## 2.2 Pole Placement & Ackermann's Formula Derivation

With state feedback control $\mathbf{u}(t) = -\mathbf{K} \mathbf{x}(t) + r(t)$, closed-loop matrix is $(\mathbf{A} - \mathbf{B}\mathbf{K})$.
Let desired characteristic polynomial be:
$$\alpha_d(s) = s^n + \alpha_1 s^{n-1} + \dots + \alpha_n = 0$$

Ackermann's Formula for gain vector $\mathbf{K}$:
$$\mathbf{K} = \begin{bmatrix} 0 & 0 & \dots & 1 \end{bmatrix} \mathbf{M}_c^{-1} \alpha_d(\mathbf{A}) \quad \blacksquare$$
where $\alpha_d(\mathbf{A}) = \mathbf{A}^n + \alpha_1 \mathbf{A}^{n-1} + \dots + \alpha_n \mathbf{I}$.

---

# Module 3: Non-Linear Control Systems & Stability

## 3.1 Lyapunov Stability Theory

### 3.1.1 Second Method of Lyapunov (Direct Method)
For autonomous non-linear system $\dot{\mathbf{x}} = \mathbf{f}(\mathbf{x})$ with equilibrium at origin $\mathbf{f}(\mathbf{0}) = \mathbf{0}$.
If there exists a scalar function $V(\mathbf{x})$ such that:
1. $V(\mathbf{x})$ is continuously differentiable and positive definite ($V(\mathbf{0}) = 0$ and $V(\mathbf{x}) > 0$ for $\mathbf{x} \neq \mathbf{0}$).
2. $\dot{V}(\mathbf{x}) = \nabla V(\mathbf{x}) \cdot \mathbf{f}(\mathbf{x}) \le 0$ (negative semi-definite) $\implies$ Stable in the sense of Lyapunov.
3. If $\dot{V}(\mathbf{x}) < 0$ strictly for $\mathbf{x} \neq \mathbf{0}$ $\implies$ Asymptotically Stable.

For LTI systems $\dot{\mathbf{x}} = \mathbf{A}\mathbf{x}$, select quadratic Lyapunov candidate $V(\mathbf{x}) = \mathbf{x}^T \mathbf{P} \mathbf{x}$ (where $\mathbf{P} = \mathbf{P}^T > 0$):
$$\dot{V}(\mathbf{x}) = \dot{\mathbf{x}}^T \mathbf{P} \mathbf{x} + \mathbf{x}^T \mathbf{P} \dot{\mathbf{x}} = \mathbf{x}^T (\mathbf{A}^T \mathbf{P} + \mathbf{P} \mathbf{A}) \mathbf{x} = -\mathbf{x}^T \mathbf{Q} \mathbf{x}$$
The system is asymptotically stable if and only if for any given positive-definite matrix $\mathbf{Q} > 0$, the unique solution $\mathbf{P}$ to the Continuous Lyapunov Equation:
$$\mathbf{A}^T \mathbf{P} + \mathbf{P} \mathbf{A} = -\mathbf{Q}$$
is positive definite ($\mathbf{P} > 0$).

---

# Module 4: Optimal Control & Linear Quadratic Regulator (LQR)

## 4.1 LQR Problem & Continuous Algebraic Riccati Equation (CARE)

Performance index to minimize:
$$J = \int_0^\infty \left( \mathbf{x}^T(t) \mathbf{Q} \mathbf{x}(t) + \mathbf{u}^T(t) \mathbf{R} \mathbf{u}(t) \right) dt$$
where state weighting matrix $\mathbf{Q} \ge 0$ and control weighting matrix $\mathbf{R} > 0$.

Optimal state feedback gain $\mathbf{K}^*$:
$$\mathbf{K}^* = \mathbf{R}^{-1} \mathbf{B}^T \mathbf{P}$$
where $\mathbf{P} = \mathbf{P}^T > 0$ is the unique positive-definite solution of the Continuous Algebraic Riccati Equation (CARE):
$$\mathbf{A}^T \mathbf{P} + \mathbf{P} \mathbf{A} - \mathbf{P} \mathbf{B} \mathbf{R}^{-1} \mathbf{B}^T \mathbf{P} + \mathbf{Q} = \mathbf{0} \quad \blacksquare$$

---
