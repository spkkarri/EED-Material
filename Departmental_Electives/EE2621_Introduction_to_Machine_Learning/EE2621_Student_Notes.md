# EE2621: Introduction to Machine Learning — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE2621  
**Course Title:** Introduction to Machine Learning  
**Target Audience:** Undergraduate Electrical Engineering Students  
**Prerequisites:** Linear Algebra, Multi-Variable Calculus, Probability & Stochastic Processes, Signals and Systems (EC1521), Programming in Python (NumPy, Matplotlib).

---

# Module 1: Mathematical Foundations & Supervised Learning

## 1.1 First-Principles Derivation of Linear Regression (Ordinary Least Squares - OLS)

### 1.1.1 Problem Formulation
Given a dataset $\mathcal{D} = \{(\mathbf{x}_i, y_i)\}_{i=1}^N$, where input features $\mathbf{x}_i \in \mathbb{R}^D$ and target $y_i \in \mathbb{R}$. We parameterize the linear hypothesis as:
$$\hat{y}(\mathbf{x}) = \mathbf{w}^T \mathbf{x} + b = \boldsymbol{\theta}^T \mathbf{x}_{ext}$$
where $\boldsymbol{\theta} = [b, w_1, w_2, \dots, w_D]^T \in \mathbb{R}^{D+1}$ and $\mathbf{x}_{ext} = [1, x_1, x_2, \dots, x_D]^T$.

In matrix form for all $N$ samples:
$$\hat{\mathbf{y}} = \mathbf{X} \boldsymbol{\theta}$$
where feature matrix $\mathbf{X} \in \mathbb{R}^{N \times (D+1)}$ and target vector $\mathbf{y} \in \mathbb{R}^N$.

### 1.1.2 Sum of Squared Errors (SSE) Loss Function
$$J(\boldsymbol{\theta}) = \frac{1}{2} \|\mathbf{X} \boldsymbol{\theta} - \mathbf{y}\|_2^2 = \frac{1}{2} (\mathbf{X} \boldsymbol{\theta} - \mathbf{y})^T (\mathbf{X} \boldsymbol{\theta} - \mathbf{y})$$
Expanding the vector product:
$$J(\boldsymbol{\theta}) = \frac{1}{2} \left( \boldsymbol{\theta}^T \mathbf{X}^T \mathbf{X} \boldsymbol{\theta} - \boldsymbol{\theta}^T \mathbf{X}^T \mathbf{y} - \mathbf{y}^T \mathbf{X} \boldsymbol{\theta} + \mathbf{y}^T \mathbf{y} \right)$$
Since $\boldsymbol{\theta}^T \mathbf{X}^T \mathbf{y}$ is a scalar, its transpose is equal to itself:
$$J(\boldsymbol{\theta}) = \frac{1}{2} \boldsymbol{\theta}^T \mathbf{X}^T \mathbf{X} \boldsymbol{\theta} - \boldsymbol{\theta}^T \mathbf{X}^T \mathbf{y} + \frac{1}{2} \mathbf{y}^T \mathbf{y}$$

### 1.1.3 Closed-Form Vector Calculus Derivation
Taking the gradient with respect to $\boldsymbol{\theta}$ using matrix derivative identities $\nabla_{\mathbf{z}} (\mathbf{z}^T \mathbf{A} \mathbf{z}) = 2 \mathbf{A} \mathbf{z}$ (for symmetric $\mathbf{A}$) and $\nabla_{\mathbf{z}} (\mathbf{z}^T \mathbf{b}) = \mathbf{b}$:
$$\nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}) = \mathbf{X}^T \mathbf{X} \boldsymbol{\theta} - \mathbf{X}^T \mathbf{y}$$

Setting the gradient to zero for global minimum:
$$\mathbf{X}^T \mathbf{X} \boldsymbol{\theta} = \mathbf{X}^T \mathbf{y}$$
Assuming $(\mathbf{X}^T \mathbf{X})$ is non-singular (invertible):
$$\boldsymbol{\theta}^* = (\mathbf{X}^T \mathbf{X})^{-1} \mathbf{X}^T \mathbf{y} \quad \blacksquare$$

---

## 1.2 Gradient Descent Optimization Dynamics
When $(\mathbf{X}^T \mathbf{X})$ is huge or non-invertible, parameter updates proceed iteratively:
$$\boldsymbol{\theta}^{(k+1)} = \boldsymbol{\theta}^{(k)} - \alpha \nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta}^{(k)})$$
where $\alpha > 0$ is the learning rate.

---

## 1.3 Solved Numerical Problems

### Numerical 1.1: Matrix Derivation of OLS Linear Regression
**Problem Statement:** A power system load forecasting module fits a linear model $y = w_1 x + b$ to predict peak load $y$ (MW) from temperature $x$ ($^\circ\text{C}$). The training dataset is:
$$(x_1, y_1) = (20, 100), \quad (x_2, y_2) = (30, 150), \quad (x_3, y_3) = (40, 180)$$
Compute the exact parameter vector $\boldsymbol{\theta}^* = [b, w_1]^T$ using the closed-form normal equation $(\mathbf{X}^T \mathbf{X})^{-1} \mathbf{X}^T \mathbf{y}$.

**Solution:**
1. **Construct Design Matrix $\mathbf{X}$ and Target Vector $\mathbf{y}$:**
   $$\mathbf{X} = \begin{bmatrix} 1 & 20 \\ 1 & 30 \\ 1 & 40 \end{bmatrix}, \quad \mathbf{y} = \begin{bmatrix} 100 \\ 150 \\ 180 \end{bmatrix}$$

2. **Compute $\mathbf{X}^T \mathbf{X}$:**
   $$\mathbf{X}^T \mathbf{X} = \begin{bmatrix} 1 & 1 & 1 \\ 20 & 30 & 40 \end{bmatrix} \begin{bmatrix} 1 & 20 \\ 1 & 30 \\ 1 & 40 \end{bmatrix} = \begin{bmatrix} 3 & 90 \\ 90 & 2900 \end{bmatrix}$$

3. **Invert $\mathbf{X}^T \mathbf{X}$:**
   $$\det(\mathbf{X}^T \mathbf{X}) = (3)(2900) - (90)^2 = 8700 - 8100 = 600$$
   $$(\mathbf{X}^T \mathbf{X})^{-1} = \frac{1}{600} \begin{bmatrix} 2900 & -90 \\ -90 & 3 \end{bmatrix}$$

4. **Compute $\mathbf{X}^T \mathbf{y}$:**
   $$\mathbf{X}^T \mathbf{y} = \begin{bmatrix} 1 & 1 & 1 \\ 20 & 30 & 40 \end{bmatrix} \begin{bmatrix} 100 \\ 150 \\ 180 \end{bmatrix} = \begin{bmatrix} 100 + 150 + 180 \\ 2000 + 4500 + 7200 \end{bmatrix} = \begin{bmatrix} 430 \\ 13700 \end{bmatrix}$$

5. **Compute $\boldsymbol{\theta}^* = (\mathbf{X}^T \mathbf{X})^{-1} \mathbf{X}^T \mathbf{y}$:**
   $$\boldsymbol{\theta}^* = \frac{1}{600} \begin{bmatrix} 2900 & -90 \\ -90 & 3 \end{bmatrix} \begin{bmatrix} 430 \\ 13700 \end{bmatrix} = \frac{1}{600} \begin{bmatrix} 1247000 - 1233000 \\ -38700 + 41100 \end{bmatrix} = \frac{1}{600} \begin{bmatrix} 14000 \\ 2400 \end{bmatrix} = \begin{bmatrix} 23.333 \\ 4.0 \end{bmatrix}$$

   - Intercept $b = 23.33\text{ MW}$
   - Slope $w_1 = 4.0\text{ MW/}^\circ\text{C}$
   - Line equation: $\hat{y} = 4.0 x + 23.33$

---

# Module 2: Regularization, Decision Trees & Ensemble Methods

## 2.1 Principal Component Analysis (PCA) First-Principles Derivation

### 2.1.1 Maximizing Projection Variance
Given zero-mean data matrix $\mathbf{X} \in \mathbb{R}^{N \times D}$ (where $\sum_{i=1}^N \mathbf{x}_i = \mathbf{0}$), covariance matrix $\boldsymbol{\Sigma} = \frac{1}{N} \mathbf{X}^T \mathbf{X}$.
We project $\mathbf{x}_i$ onto a unit direction vector $\mathbf{u}_1$ ($\|\mathbf{u}_1\|_2^2 = \mathbf{u}_1^T \mathbf{u}_1 = 1$). The variance of the projected scalar data is:
$$\text{Var}(\mathbf{X} \mathbf{u}_1) = \frac{1}{N} \sum_{i=1}^N (\mathbf{u}_1^T \mathbf{x}_i)^2 = \mathbf{u}_1^T \left( \frac{1}{N} \mathbf{X}^T \mathbf{X} \right) \mathbf{u}_1 = \mathbf{u}_1^T \boldsymbol{\Sigma} \mathbf{u}_1$$

### 2.1.2 Constrained Optimization via Lagrange Multipliers
Constrained optimization problem:
$$\max_{\mathbf{u}_1} \mathbf{u}_1^T \boldsymbol{\Sigma} \mathbf{u}_1 \quad \text{subject to } \mathbf{u}_1^T \mathbf{u}_1 = 1$$
Form Lagrangian $\mathcal{L}(\mathbf{u}_1, \lambda_1)$:
$$\mathcal{L}(\mathbf{u}_1, \lambda_1) = \mathbf{u}_1^T \boldsymbol{\Sigma} \mathbf{u}_1 - \lambda_1 (\mathbf{u}_1^T \mathbf{u}_1 - 1)$$

Taking gradient w.r.t $\mathbf{u}_1$ and setting to zero:
$$\nabla_{\mathbf{u}_1} \mathcal{L} = 2 \boldsymbol{\Sigma} \mathbf{u}_1 - 2 \lambda_1 \mathbf{u}_1 = \mathbf{0}$$
$$\boldsymbol{\Sigma} \mathbf{u}_1 = \lambda_1 \mathbf{u}_1 \quad \blacksquare$$

*(The principal direction $\mathbf{u}_1$ is the eigenvector of covariance matrix $\boldsymbol{\Sigma}$ corresponding to the largest eigenvalue $\lambda_1$).*

---

# Module 3: Neural Networks & Deep Learning for Electrical Engineering

## 3.1 Backpropagation Mathematics in Multi-Layer Perceptron (MLP)

```
        Layer (l-1)               Layer l                 Layer (l+1)
        a_k^(l-1) ---- (w_jk) ---> z_j^l = \sum w a + b ---> a_j^l = \sigma(z_j^l)
```

The error delta $\delta_j^l$ at node $j$ of layer $l$ is defined as:
$$\delta_j^l \triangleq \frac{\partial \mathcal{L}}{\partial z_j^l}$$

Using chain rule across layer $(l+1)$:
$$\delta_j^l = \sum_k \frac{\partial \mathcal{L}}{\partial z_k^{l+1}} \frac{\partial z_k^{l+1}}{\partial a_j^l} \frac{\partial a_j^l}{\partial z_j^l} = \left( \sum_k \delta_k^{l+1} w_{kj}^{l+1} \right) \sigma'(z_j^l)$$

Weight and bias gradients:
$$\frac{\partial \mathcal{L}}{\partial w_{jk}^l} = \delta_j^l a_k^{l-1}, \quad \frac{\partial \mathcal{L}}{\partial b_j^l} = \delta_j^l$$

---

## 3.2 Real-World Application: Fault Location & Power Quality Disturbance Classification using CNNs

```
[3-Phase Voltage/Current Sensor] --> [STFT / Wavelet Spectrogram] --> [2D CNN Classifier] --> [Fault Type: AG, BC, DFIG Trip]
```

---
