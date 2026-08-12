# Engineering Mathematics Suite (MA1011 / MA1021 / MA2051) — Comprehensive Student Lecture Notes

---

## Course Overview & Integrated Roadmap
**Course Codes:** MA1011 (Engineering Mathematics I), MA1021 (Engineering Mathematics II), MA2051 (Advanced Engineering Mathematics & Numerical Methods)  
**Target Audience:** Undergraduate Electrical Engineering Students  
**Prerequisites:** Higher Secondary Mathematics (Calculus, Trigonometry, Coordinate Geometry)  

---

# Module 1: Linear Algebra & Matrix Analysis (MA1011)

## 1.1 Vector Spaces, Basis & Linear Independence

### 1.1.1 Vector Space Axioms
A vector space $(V, +, \cdot)$ over a field $\mathbb{F}$ (typically $\mathbb{R}$ or $\mathbb{C}$) is a set closed under vector addition and scalar multiplication satisfying the standard 8 field axioms (commutativity, associativity, additive identity, additive inverse, multiplicative identity, distributivity).

### 1.1.2 Linear Independence & Basis
A set of vectors $\{v_1, v_2, \dots, v_k\} \subset V$ is **linearly independent** if the vector equation:
$$c_1 v_1 + c_2 v_2 + \dots + c_k v_k = \mathbf{0} \implies c_1 = c_2 = \dots = c_k = 0$$

If any non-zero combination yields $\mathbf{0}$, the set is linearly dependent. A set of vectors forms a **basis** for $V$ if it is linearly independent and spans $V$. The number of vectors in a basis is the **dimension** ($\dim V$).

### 1.1.3 Rank-Nullity Theorem
For any linear transformation matrix $A \in \mathbb{R}^{m \times n}$:
$$\text{Rank}(A) + \text{Nullity}(A) = n$$
where $\text{Rank}(A) = \dim(\text{Col } A)$ and $\text{Nullity}(A) = \dim(\text{Null } A)$.

---

## 1.2 Eigenvalues, Cayley-Hamilton & Diagonalization

### 1.2.1 Eigenvalues & Eigenvectors
For a square matrix $A \in \mathbb{R}^{n \times n}$, a scalar $\lambda$ is an **eigenvalue** if there exists a non-zero eigenvector $v$ such that:
$$A v = \lambda v \iff (A - \lambda I) v = \mathbf{0}$$

Characteristic equation:
$$\det(A - \lambda I) = 0$$

### 1.2.2 Cayley-Hamilton Theorem
Every square matrix $A$ satisfies its own characteristic polynomial:
$$P(\lambda) = \det(A - \lambda I) = (-1)^n \lambda^n + c_{n-1} \lambda^{n-1} + \dots + c_1 \lambda + c_0 = 0$$
$$\implies P(A) = (-1)^n A^n + c_{n-1} A^{n-1} + \dots + c_1 A + c_0 I = \mathbf{0}$$

*Application:* Enables direct computation of matrix powers ($A^k$) and matrix inverse ($A^{-1}$) without explicit determinant division.

### 1.2.3 Matrix Diagonalization
A matrix $A \in \mathbb{R}^{n \times n}$ is diagonalizable if it possesses $n$ linearly independent eigenvectors:
$$A = P D P^{-1}$$
where $D = \text{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$ and $P = [v_1 \ v_2 \ \dots \ v_n]$.

---

## 1.3 Singular Value Decomposition (SVD)

SVD generalizes matrix diagonalization to any arbitrary rectangular matrix $A \in \mathbb{R}^{m \times n}$.

### 1.3.1 Theorem Formulation
Every real matrix $A \in \mathbb{R}^{m \times n}$ can be factored into:
$$A = U \Sigma V^T$$
where:
- $U \in \mathbb{R}^{m \times m}$ is an orthogonal matrix ($U^T U = I$) whose columns are the **left singular vectors** (eigenvectors of $A A^T$).
- $V \in \mathbb{R}^{n \times n}$ is an orthogonal matrix ($V^T V = I$) whose columns are the **right singular vectors** (eigenvectors of $A^T A$).
- $\Sigma \in \mathbb{R}^{m \times n}$ is a diagonal matrix containing non-negative **singular values** $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0$, where $\sigma_i = \sqrt{\lambda_i(A^T A)}$.

```
  Matrix A (m x n)     =   U (m x m)     *     Σ (m x n)     *     V^T (n x n)
 ┌─────────────────┐     ┌───────────┐     ┌───────────────┐     ┌───────────────┐
 │                 │  =  │           │  *  │ σ1  0   0   0 │  *  │               │
 │                 │     │           │     │ 0  σ2   0   0 │     │               │
 └─────────────────┘     └───────────┘     └───────────────┘     └───────────────┘
```

---

# Module 2: Multivariable Calculus & Vector Calculus (MA1011 / MA1021)

## 2.1 Differential Vector Operators

For a scalar field $\phi(x,y,z)$ and a vector field $\mathbf{F}(x,y,z) = F_x \hat{i} + F_y \hat{j} + F_z \hat{k}$:

1. **Gradient ($\nabla \phi$):**
   $$\nabla \phi = \frac{\partial \phi}{\partial x} \hat{i} + \frac{\partial \phi}{\partial y} \hat{j} + \frac{\partial \phi}{\partial z} \hat{k}$$
   *Physical Meaning:* Vector pointing in the direction of maximum rate of spatial increase of $\phi$.

2. **Divergence ($\nabla \cdot \mathbf{F}$):**
   $$\nabla \cdot \mathbf{F} = \frac{\partial F_x}{\partial x} + \frac{\partial F_y}{\partial y} + \frac{\partial F_z}{\partial z}$$
   *Physical Meaning:* Net outward volumetric flux density of field $\mathbf{F}$ per unit volume (source if $>0$, sink if $<0$).

3. **Curl ($\nabla \times \mathbf{F}$):**
   $$\nabla \times \mathbf{F} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ F_x & F_y & F_z \end{vmatrix}$$
   *Physical Meaning:* Circulation / rotational vorticity density of field $\mathbf{F}$.

---

## 2.2 Fundamental Integral Theorems of Vector Calculus

### 2.2.1 Gauss's Divergence Theorem
Relates a volume integral over region $V$ to a surface integral over its closed boundary boundary $S = \partial V$:
$$\iiint_V (\nabla \cdot \mathbf{F}) \, dV = \iint_S \mathbf{F} \cdot d\mathbf{A}$$

#### Derivation of Maxwell's 1st Law (Gauss's Law for Electrostatics):
Let $\mathbf{F} = \mathbf{D}$ (Electric displacement field). Physical charge stored in $V$ is $Q_{\text{enclosed}} = \iiint_V \rho_v dV$.
$$\iint_S \mathbf{D} \cdot d\mathbf{A} = Q_{\text{enclosed}} = \iiint_V \rho_v dV$$
Applying Gauss's Divergence Theorem:
$$\iiint_V (\nabla \cdot \mathbf{D}) dV = \iiint_V \rho_v dV \implies \nabla \cdot \mathbf{D} = \rho_v \quad \blacksquare$$

### 2.2.2 Stokes' Theorem
Relates an open surface integral over surface $S$ to a line integral around its closed bounding contour $C = \partial S$:
$$\iint_S (\nabla \times \mathbf{F}) \cdot d\mathbf{A} = \oint_C \mathbf{F} \cdot d\mathbf{l}$$

---

# Module 3: Differential Equations & Integral Transforms (MA1021 / MA2051)

## 3.1 Higher-Order Linear ODEs & State-Space Systems

### 3.1.1 Homogeneous Linear ODEs with Constant Coefficients
$$a_n \frac{d^n y}{dt^n} + a_{n-1} \frac{d^{n-1} y}{dt^{n-1}} + \dots + a_1 \frac{dy}{dt} + a_0 y = 0$$
Substitute trial solution $y(t) = e^{r t}$ to yield the Characteristic Equation:
$$a_n r^n + a_{n-1} r^{n-1} + \dots + a_1 r + a_0 = 0$$

- Real distinct roots $r_1 \neq r_2$: $y(t) = c_1 e^{r_1 t} + c_2 e^{r_2 t}$.
- Complex conjugate roots $\alpha \pm j \beta$: $y(t) = e^{\alpha t} (c_1 \cos\beta t + c_2 \sin\beta t)$.

### 3.1.2 Matrix Exponential $e^{A t}$ for Linear State-Space Systems
Given a dynamic state-space system $\dot{x}(t) = A x(t) + B u(t)$, the homogeneous zero-input solution is:
$$x(t) = e^{A t} x(0)$$

Matrix Exponential Definition:
$$e^{A t} = \sum_{k=0}^{\infty} \frac{A^k t^k}{k!} = I + A t + \frac{A^2 t^2}{2!} + \frac{A^3 t^3}{3!} + \dots$$

Computation via Laplace Transform:
$$e^{A t} = \mathcal{L}^{-1} \left\{ (s I - A)^{-1} \right\}$$

---

## 3.2 Laplace & Fourier Transforms

### 3.2.1 Laplace Transform
$$\mathcal{L}\{f(t)\} = F(s) = \int_0^{\infty} f(t) e^{-s t} dt$$

#### Key Properties:
- Differentiation: $\mathcal{L}\{\frac{df}{dt}\} = s F(s) - f(0^-)$
- Second Derivative: $\mathcal{L}\{\frac{d^2f}{dt^2}\} = s^2 F(s) - s f(0^-) - f'(0^-)$
- Convolution Theorem: $\mathcal{L}\{(f * g)(t)\} = F(s) \cdot G(s)$

### 3.2.2 Fourier Transform & Parseval's Identity
$$\mathcal{F}\{f(t)\} = F(\omega) = \int_{-\infty}^{\infty} f(t) e^{-j \omega t} dt$$
$$\mathcal{F}^{-1}\{F(\omega)\} = f(t) = \frac{1}{2\pi} \int_{-\infty}^{\infty} F(\omega) e^{j \omega t} d\omega$$

#### Parseval's Identity for Energy Signals:
$$\int_{-\infty}^{\infty} |f(t)|^2 dt = \frac{1}{2\pi} \int_{-\infty}^{\infty} |F(\omega)|^2 d\omega$$

---

# Module 4: Complex Variables & Numerical Methods (MA2051)

## 4.1 Complex Analysis & Residue Integration

### 4.1.1 Cauchy-Riemann Equations
A complex function $f(z) = u(x,y) + j v(x,y)$ is **analytic** in a domain $D$ if and only if its partial derivatives are continuous and satisfy:
$$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y} \quad \text{and} \quad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}$$

### 4.1.2 Residue Theorem
If $f(z)$ is analytic inside and on a simple closed contour $C$ except at a finite number of isolated singular points $z_1, z_2, \dots, z_k$ inside $C$:
$$\oint_C f(z) \, dz = 2\pi j \sum_{i=1}^{k} \text{Res}(f, z_i)$$

#### Residue Formula at a Simple Pole ($z = z_0$):
$$\text{Res}(f, z_0) = \lim_{z \to z_0} (z - z_0) f(z)$$

#### Residue Formula at a Pole of Order $m$:
$$\text{Res}(f, z_0) = \frac{1}{(m-1)!} \lim_{z \to z_0} \frac{d^{m-1}}{dz^{m-1}} \left[ (z - z_0)^m f(z) \right]$$

---

## 4.2 Numerical Analysis Techniques

### 4.2.1 Newton-Raphson Method & Derivation of Quadratic Convergence Rate
To solve non-linear equation $f(x) = 0$:

Taylor expansion around current estimate $x_k$:
$$f(x) \approx f(x_k) + f'(x_k)(x - x_k) = 0 \implies x_{k+1} = x_k - \frac{f(x_k)}{f'(x_k)}$$

#### Proof of Quadratic Convergence:
Let $x^*$ be the true root ($f(x^*) = 0$). Error at step $k$: $e_k = x_k - x^*$.
Taylor expansion of $f(x^*)$ around $x_k$:
$$0 = f(x^*) = f(x_k) - e_k f'(x_k) + \frac{e_k^2}{2} f''(c_k)$$
$$\implies f(x_k) = e_k f'(x_k) - \frac{e_k^2}{2} f''(c_k)$$

Substitute into Newton-Raphson update equation:
$$e_{k+1} = x_{k+1} - x^* = x_k - \frac{f(x_k)}{f'(x_k)} - x^* = e_k - \left( e_k - \frac{e_k^2}{2} \frac{f''(c_k)}{f'(x_k)} \right) = \frac{f''(c_k)}{2 f'(x_k)} e_k^2$$

$$\implies e_{k+1} = M e_k^2 \quad \text{where } M = \frac{f''(x^*)}{2 f'(x^*)}$$

**Conclusion:** The error at step $k+1$ is proportional to the **square of the error at step $k$** ($\alpha = 2$), guaranteeing rapid quadratic convergence.

---

### 4.2.2 Runge-Kutta 4th Order (RK4) Method for ODE Solvers
To solve initial value problem $\frac{dy}{dt} = f(t,y), y(t_0) = y_0$:

$$y_{n+1} = y_n + \frac{h}{6} \left( k_1 + 2 k_2 + 2 k_3 + k_4 \right)$$

where:
$$k_1 = f(t_n, y_n)$$
$$k_2 = f\left(t_n + \frac{h}{2}, y_n + \frac{h}{2} k_1\right)$$
$$k_3 = f\left(t_n + \frac{h}{2}, y_n + \frac{h}{2} k_2\right)$$
$$k_4 = f(t_n + h, y_n + h k_3)$$

---

# Module 5: Comprehensive Solved Engineering Numericals

## Numerical 1: Singular Value Decomposition (SVD) of a 2x2 Matrix
**Problem Statement:**  
Find the complete SVD factorization $A = U \Sigma V^T$ for the matrix:
$$A = \begin{bmatrix} 3 & 0 \\ 4 & 5 \end{bmatrix}$$

### Solution:

#### Step 1: Compute $A^T A$ and Right Singular Vectors $V$
$$A^T = \begin{bmatrix} 3 & 4 \\ 0 & 5 \end{bmatrix}$$

$$A^T A = \begin{bmatrix} 3 & 4 \\ 0 & 5 \end{bmatrix} \begin{bmatrix} 3 & 0 \\ 4 & 5 \end{bmatrix} = \begin{bmatrix} 3(3)+4(4) & 3(0)+4(5) \\ 0(3)+5(4) & 0(0)+5(5) \end{bmatrix} = \begin{bmatrix} 25 & 20 \\ 20 & 25 \end{bmatrix}$$

Find eigenvalues of $A^T A$:
$$\det(A^T A - \lambda I) = \begin{vmatrix} 25 - \lambda & 20 \\ 20 & 25 - \lambda \end{vmatrix} = (25 - \lambda)^2 - 400 = 0$$

$$25 - \lambda = \pm 20 \implies \lambda_1 = 45, \quad \lambda_2 = 5$$

Singular values ($\sigma_i = \sqrt{\lambda_i}$):
$$\sigma_1 = \sqrt{45} = 3\sqrt{5} \approx 6.7082$$
$$\sigma_2 = \sqrt{5} \approx 2.2361$$

$$\Sigma = \begin{bmatrix} 3\sqrt{5} & 0 \\ 0 & \sqrt{5} \end{bmatrix}$$

Find eigenvectors $v_1, v_2$ of $A^T A$:
- For $\lambda_1 = 45$:
  $$\begin{bmatrix} -20 & 20 \\ 20 & -20 \end{bmatrix} \begin{bmatrix} v_{11} \\ v_{12} \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \implies v_1 = \frac{1}{\sqrt{2}} \begin{bmatrix} 1 \\ 1 \end{bmatrix}$$

- For $\lambda_2 = 5$:
  $$\begin{bmatrix} 20 & 20 \\ 20 & 20 \end{bmatrix} \begin{bmatrix} v_{21} \\ v_{22} \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \implies v_2 = \frac{1}{\sqrt{2}} \begin{bmatrix} -1 \\ 1 \end{bmatrix}$$

$$V = \frac{1}{\sqrt{2}} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} \implies V^T = \frac{1}{\sqrt{2}} \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$$

#### Step 2: Compute Left Singular Vectors $U$
$$u_i = \frac{1}{\sigma_i} A v_i$$

$$u_1 = \frac{1}{3\sqrt{5}} \begin{bmatrix} 3 & 0 \\ 4 & 5 \end{bmatrix} \left( \frac{1}{\sqrt{2}} \begin{bmatrix} 1 \\ 1 \end{bmatrix} \right) = \frac{1}{3\sqrt{10}} \begin{bmatrix} 3 \\ 9 \end{bmatrix} = \frac{1}{\sqrt{10}} \begin{bmatrix} 1 \\ 3 \end{bmatrix}$$

$$u_2 = \frac{1}{\sqrt{5}} \begin{bmatrix} 3 & 0 \\ 4 & 5 \end{bmatrix} \left( \frac{1}{\sqrt{2}} \begin{bmatrix} -1 \\ 1 \end{bmatrix} \right) = \frac{1}{\sqrt{10}} \begin{bmatrix} -3 \\ 1 \end{bmatrix}$$

$$U = \frac{1}{\sqrt{10}} \begin{bmatrix} 1 & -3 \\ 3 & 1 \end{bmatrix}$$

#### Final SVD Factorization:
$$A = \left( \frac{1}{\sqrt{10}} \begin{bmatrix} 1 & -3 \\ 3 & 1 \end{bmatrix} \right) \begin{bmatrix} 3\sqrt{5} & 0 \\ 0 & \sqrt{5} \end{bmatrix} \left( \frac{1}{\sqrt{2}} \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix} \right) \quad \blacksquare$$

---

## Numerical 2: State Transition Matrix $e^{A t}$ for RLC Circuit
**Problem Statement:**  
Find the state transition matrix $e^{A t}$ using Laplace transformation for the state matrix:
$$A = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix}$$

### Solution:

#### Step 1: Formulate $(s I - A)$ and Find Inverse
$$s I - A = \begin{bmatrix} s & 0 \\ 0 & s \end{bmatrix} - \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix} = \begin{bmatrix} s & -1 \\ 2 & s+3 \end{bmatrix}$$

$$\det(s I - A) = s(s+3) - (-2) = s^2 + 3s + 2 = (s+1)(s+2)$$

$$(s I - A)^{-1} = \frac{1}{(s+1)(s+2)} \begin{bmatrix} s+3 & 1 \\ -2 & s \end{bmatrix}$$

#### Step 2: Partial Fraction Expansion
1. $\frac{s+3}{(s+1)(s+2)} = \frac{2}{s+1} - \frac{1}{s+2}$
2. $\frac{1}{(s+1)(s+2)} = \frac{1}{s+1} - \frac{1}{s+2}$
3. $\frac{-2}{(s+1)(s+2)} = \frac{-2}{s+1} + \frac{2}{s+2}$
4. $\frac{s}{(s+1)(s+2)} = \frac{-1}{s+1} + \frac{2}{s+2}$

#### Step 3: Inverse Laplace Transform
$$e^{A t} = \mathcal{L}^{-1} \left\{ (s I - A)^{-1} \right\} = \begin{bmatrix} 2 e^{-t} - e^{-2t} & e^{-t} - e^{-2t} \\ -2 e^{-t} + 2 e^{-2t} & -e^{-t} + 2 e^{-2t} \end{bmatrix} \quad \blacksquare$$

---
