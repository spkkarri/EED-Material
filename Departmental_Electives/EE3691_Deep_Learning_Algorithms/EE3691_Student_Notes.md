# EE3691: Deep Learning Algorithms — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3691  
**Course Title:** Deep Learning Algorithms  
**Target Audience:** Advanced Undergraduate & Graduate Electrical Engineering Students  
**Prerequisites:** Linear Algebra, Vector Calculus, Probability & Stochastic Processes, Python Programming

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Derive and implement** backpropagation from first principles using matrix calculus for feedforward, convolutional, and recurrent neural networks.
2. **Formulate and optimize** loss functions for complex multi-objective power systems engineering tasks including load forecasting, fault classification, and state estimation.
3. **Architect and train** Convolutional Neural Networks (CNNs) and Recurrent Neural Networks (LSTMs/GRUs) tailored for temporal and spatial power grid sensor data.
4. **Develop Physics-Informed Neural Networks (PINNs)** to solve partial differential equations governing electromagnetic fields and power system dynamics.
5. **Apply Deep Reinforcement Learning (DRL)** algorithms (DQN, DDPG, PPO) for real-time optimal power flow, microgrid energy management, and voltage/VAR control.

---

# Unit 1: Fundamentals of Artificial Neural Networks & Optimization

## 1.1 First-Principles Neuron Model & Activation Functions

An artificial neuron (Perceptron) maps input vectors $\mathbf{x} \in \mathbb{R}^d$ to a scalar output $y \in \mathbb{R}$ via an affine transformation followed by a non-linear activation function $\sigma(\cdot)$:

$$z = \mathbf{w}^T \mathbf{x} + b = \sum_{i=1}^d w_i x_i + b$$
$$\hat{y} = a = \sigma(z)$$

```
  x_1 ----(w_1)----+
                   |
  x_2 ----(w_2)----+--> [ Sum: z = w^T x + b ] --> [ Activation: a = sigma(z) ] --> Output y_hat
                   |
  x_d ----(w_d)----+
                   ^
  Bias (b) ---------+
```

### Key Activation Functions & Derivative Profiles

1. **Sigmoid:**
   $$\sigma(z) = \frac{1}{1 + e^{-z}}, \quad \frac{d\sigma(z)}{dz} = \sigma(z)(1 - \sigma(z))$$
   *Limitation:* Vanishing gradient problem as $|z| \to \infty$.

2. **Hyperbolic Tangent (tanh):**
   $$\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}}, \quad \frac{d\tanh(z)}{dz} = 1 - \tanh^2(z)$$
   *Advantage:* Zero-centered output range $(-1, 1)$.

3. **Rectified Linear Unit (ReLU):**
   $$\text{ReLU}(z) = \max(0, z), \quad \frac{d\text{ReLU}(z)}{dz} = \begin{cases} 1 & \text{if } z > 0 \\ 0 & \text{if } z < 0 \end{cases}$$
   *Advantage:* Computationally efficient, prevents gradient saturation for $z > 0$.

4. **Leaky ReLU & ELU:**
   $$\text{LeakyReLU}(z) = \max(\alpha z, z) \quad (0 < \alpha \ll 1)$$

---

## 1.2 Rigorous Derivation of Backpropagation (Matrix Calculus)

Consider an $L$-layer Deep Feedforward Neural Network. For layer $l \in \{1, 2, \dots, L\}$:

$$\mathbf{z}^{[l]} = \mathbf{W}^{[l]} \mathbf{a}^{[l-1]} + \mathbf{b}^{[l]}$$
$$\mathbf{a}^{[l]} = \sigma^{[l]}(\mathbf{z}^{[l]})$$

where $\mathbf{a}^{[0]} = \mathbf{x}$ (the input vector), $\mathbf{W}^{[l]} \in \mathbb{R}^{n_l \times n_{l-1}}$, and $\mathbf{b}^{[l]} \in \mathbb{R}^{n_l}$.

Let the loss function be $\mathcal{L}(\hat{\mathbf{y}}, \mathbf{y}) = \mathcal{L}(\mathbf{a}^{[L]}, \mathbf{y})$.

```
  [ Layer l-1 ] ---- a^[l-1] ----> [ W^[l], b^[l] ] ---- z^[l] ----> [ sigma^[l] ] ---- a^[l] ----> [ Layer l+1 ]
```

### Forward and Backward Chain Rule Derivation

Define the error term at layer $l$ as $\boldsymbol{\delta}^{[l]} \equiv \frac{\partial \mathcal{L}}{\partial \mathbf{z}^{[l]}} \in \mathbb{R}^{n_l}$.

#### Step 1: Output Layer Error ($\boldsymbol{\delta}^{[L]}$)
Using the vector chain rule:
$$\boldsymbol{\delta}^{[L]} = \frac{\partial \mathcal{L}}{\partial \mathbf{z}^{[L]}} = \left( \frac{\partial \mathcal{L}}{\partial \mathbf{a}^{[L]}} \right) \odot \sigma'^{[L]}(\mathbf{z}^{[L]})$$
where $\odot$ denotes the Hadamard (element-wise) product.

For Mean Squared Error (MSE) $\mathcal{L} = \frac{1}{2} \|\mathbf{a}^{[L]} - \mathbf{y}\|^2_2$:
$$\boldsymbol{\delta}^{[L]} = (\mathbf{a}^{[L]} - \mathbf{y}) \odot \sigma'^{[L]}(\mathbf{z}^{[L]})$$

#### Step 2: Hidden Layer Error Backpropagation ($\boldsymbol{\delta}^{[l]}$)
To compute $\boldsymbol{\delta}^{[l]}$ from $\boldsymbol{\delta}^{[l+1]}$:
$$\boldsymbol{\delta}^{[l]} = \frac{\partial \mathcal{L}}{\partial \mathbf{z}^{[l]}} = \left( \frac{\partial \mathbf{z}^{[l+1]}}{\partial \mathbf{z}^{[l]}} \right)^T \boldsymbol{\delta}^{[l+1]} = \left( (\mathbf{W}^{[l+1]})^T \boldsymbol{\delta}^{[l+1]} \right) \odot \sigma'^{[l]}(\mathbf{z}^{[l]})$$

#### Step 3: Gradients with respect to Parameters
$$\frac{\partial \mathcal{L}}{\partial \mathbf{W}^{[l]}} = \boldsymbol{\delta}^{[l]} (\mathbf{a}^{[l-1]})^T$$
$$\frac{\partial \mathcal{L}}{\partial \mathbf{b}^{[l]}} = \boldsymbol{\delta}^{[l]}$$

---

## 1.3 Advanced Optimization Algorithms

### 1. Stochastic Gradient Descent (SGD) with Momentum
$$\mathbf{v}_t = \beta \mathbf{v}_{t-1} + (1 - \beta) \nabla_{\mathbf{\theta}} \mathcal{L}(\mathbf{\theta}_t)$$
$$\mathbf{\theta}_{t+1} = \mathbf{\theta}_t - \alpha \mathbf{v}_t$$

### 2. Adam (Adaptive Moment Estimation)
$$\mathbf{m}_t = \beta_1 \mathbf{m}_{t-1} + (1 - \beta_1) \mathbf{g}_t \quad (\text{1st Moment - Mean})$$
$$\mathbf{v}_t = \beta_2 \mathbf{v}_{t-1} + (1 - \beta_2) \mathbf{g}_t^2 \quad (\text{2nd Uncentered Moment - Variance})$$

Bias corrections:
$$\hat{\mathbf{m}}_t = \frac{\mathbf{m}_t}{1 - \beta_1^t}, \quad \hat{\mathbf{v}}_t = \frac{\mathbf{v}_t}{1 - \beta_2^t}$$
$$\mathbf{\theta}_{t+1} = \mathbf{\theta}_t - \frac{\alpha}{\sqrt{\hat{\mathbf{v}}_t} + \epsilon} \hat{\mathbf{m}}_t$$

---

## 1.4 Solved Numerical Problem: Manual Backpropagation Pass

**Problem:** Consider a 2-layer network with 2 input features $x_1 = 0.5, x_2 = 1.0$, single hidden layer with 2 neurons (sigmoid activation), and 1 output neuron (linear activation).
Given weights:
$$\mathbf{W}^{[1]} = \begin{bmatrix} 0.1 & 0.3 \\ 0.2 & 0.4 \end{bmatrix}, \quad \mathbf{b}^{[1]} = \begin{bmatrix} 0.1 \\ 0.1 \end{bmatrix}$$
$$\mathbf{W}^{[2]} = \begin{bmatrix} 0.5 & 0.6 \end{bmatrix}, \quad b^{[2]} = 0.2$$
Target output $y = 1.5$. Compute the forward pass, MSE loss, and updated weight $W_{11}^{[1]}$ after 1 SGD step with learning rate $\alpha = 0.1$.

### Solution:

#### 1. Forward Pass:
$$\mathbf{z}^{[1]} = \mathbf{W}^{[1]} \mathbf{x} + \mathbf{b}^{[1]} = \begin{bmatrix} 0.1(0.5) + 0.3(1.0) + 0.1 \\ 0.2(0.5) + 0.4(1.0) + 0.1 \end{bmatrix} = \begin{bmatrix} 0.45 \\ 0.60 \end{bmatrix}$$

Applying Sigmoid activation $\sigma(z) = \frac{1}{1 + e^{-z}}$:
$$a_1^{[1]} = \sigma(0.45) = \frac{1}{1 + e^{-0.45}} = 0.6106$$
$$a_2^{[1]} = \sigma(0.60) = \frac{1}{1 + e^{-0.60}} = 0.6457$$

Output layer ($z^{[2]} = a^{[2]}$ since linear):
$$\hat{y} = z^{[2]} = \mathbf{W}^{[2]} \mathbf{a}^{[1]} + b^{[2]} = 0.5(0.6106) + 0.6(0.6457) + 0.2 = 0.3053 + 0.3874 + 0.2 = 0.8927$$

#### 2. Loss Computation:
$$\mathcal{L} = \frac{1}{2}(\hat{y} - y)^2 = \frac{1}{2}(0.8927 - 1.5)^2 = \frac{1}{2}(-0.6073)^2 = 0.1844$$

#### 3. Backward Pass:
$$\delta^{[2]} = \frac{\partial \mathcal{L}}{\partial z^{[2]}} = \hat{y} - y = 0.8927 - 1.5 = -0.6073$$

For hidden neuron 1:
$$\delta_1^{[1]} = (\mathbf{W}^{[2]}_1 \cdot \delta^{[2]}) \cdot \sigma'(z_1^{[1]}) = (0.5 \times -0.6073) \times [0.6106 \times (1 - 0.6106)]$$
$$\delta_1^{[1]} = -0.30365 \times (0.6106 \times 0.3894) = -0.30365 \times 0.2378 = -0.0722$$

Gradient for weight $W_{11}^{[1]}$:
$$\frac{\partial \mathcal{L}}{\partial W_{11}^{[1]}} = \delta_1^{[1]} \cdot x_1 = -0.0722 \times 0.5 = -0.0361$$

#### 4. Weight Update:
$$W_{11, \text{new}}^{[1]} = W_{11}^{[1]} - \alpha \frac{\partial \mathcal{L}}{\partial W_{11}^{[1]}} = 0.1 - 0.1(-0.0361) = 0.1 + 0.00361 = 0.10361$$

---

# Unit 2: Convolutional Neural Networks (CNNs) & Spatial Grid Analytics

## 2.1 Convolution Operation & Feature Map Derivation

For a 2D input matrix $\mathbf{X}$ and filter/kernel $\mathbf{K}$ of size $k_h \times k_w$:

$$S(i, j) = (\mathbf{X} * \mathbf{K})(i, j) = \sum_{m} \sum_{n} X(i-m, j-n) K(m, n)$$

Output feature map spatial dimension after zero-padding $P$ and stride $S$:

$$O_h = \left\lfloor \frac{H - k_h + 2P}{S} \right\rfloor + 1, \quad O_w = \left\lfloor \frac{W - k_w + 2P}{S} \right\rfloor + 1$$

```
  Input Image (H x W)            Kernel (k_h x k_w)         Output Feature Map
  +---+---+---+---+              +---+---+                  +---+---+---+
  | 1 | 0 | 1 | 2 |              | 1 | 0 |                  | 3 | 1 | 4 |
  | 0 | 3 | 2 | 1 |     *        | 0 | 1 |      ====>       | 4 | 5 | 2 |
  | 2 | 1 | 0 | 0 |              +---+---+                  | 1 | 2 | 0 |
  +---+---+---+---+                                         +---+---+---+
```

---

## 2.2 Industrial Application: Power Line Asset Defect Detection via CNNs

High-voltage transmission towers and insulators are inspected via drone photography. A 1D/2D CNN detects insulator flashovers, pin cracks, and vegetation encroachments.

```
  [ Drone Image Capture ] ---> [ 2D CNN Backbone (ResNet-50) ] ---> [ Feature Extractor ] ---> [ Bounding Box & Defect Classifier ]
```

---

# Unit 3: Recurrent Networks & Temporal Sequence Forecasting

## 3.1 Long Short-Term Memory (LSTM) Architecture

To resolve vanishing gradients in standard Recurrent Neural Networks (RNNs), LSTMs incorporate a memory cell $\mathbf{c}_t$ governed by three gating mechanisms:

```
                  +-------------------------------------------------------+
                  |                      LSTM CELL                        |
                  |                                                       |
  c_{t-1} ------->[x]--------------------(+)-----------------------------> c_t
                   ^                      ^
                   |                      |
                   |      +------------+  |  +------------+
                   +----->| Cell Gate  |--[x]| Input Gate |
                   |      | (tanh)     |     | (sigmoid)  |
                   |      +------------+     +------------+
                   |
  h_{t-1} --+----->[ Forget Gate (sigmoid) ]
            |
  x_t ------+----->[ Output Gate (sigmoid) ]--------------------[x]-------> h_t
                                                                 ^
                                                                 |
                                                          [ tanh(c_t) ]
```

### Mathematical Equations of LSTM:
1. **Forget Gate:** $\mathbf{f}_t = \sigma(\mathbf{W}_f [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_f)$
2. **Input Gate:** $\mathbf{i}_t = \sigma(\mathbf{W}_i [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_i)$
3. **Candidate Cell State:** $\tilde{\mathbf{c}}_t = \tanh(\mathbf{W}_c [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_c)$
4. **Updated Cell State:** $\mathbf{c}_t = \mathbf{f}_t \odot \mathbf{c}_{t-1} + \mathbf{i}_t \odot \tilde{\mathbf{c}}_t$
5. **Output Gate:** $\mathbf{o}_t = \sigma(\mathbf{W}_o [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_o)$
6. **Hidden State:** $\mathbf{h}_t = \mathbf{o}_t \odot \tanh(\mathbf{c}_t)$

---

## 3.2 Solved Numerical Problem: Ultra-Short-Term Load Forecasting using LSTM

**Problem:** An electric utility uses a single-unit LSTM to forecast hourly load. At time $t$:
Previous hidden state $h_{t-1} = 0.5$, previous cell state $c_{t-1} = 0.8$, normalized current load input $x_t = 1.2$.
Weights and biases:
- $W_f = [0.2, 0.3], b_f = 0.1$
- $W_i = [0.1, 0.4], b_i = 0.2$
- $W_c = [0.5, 0.2], b_c = 0.0$
- $W_o = [0.3, 0.3], b_o = 0.1$

Calculate $f_t, i_t, \tilde{c}_t, c_t, o_t$, and new hidden state $h_t$.

### Solution:
Concatenated vector $[h_{t-1}, x_t]^T = [0.5, 1.2]^T$.

1. **Forget Gate:**
   $$z_f = 0.2(0.5) + 0.3(1.2) + 0.1 = 0.10 + 0.36 + 0.10 = 0.56$$
   $$f_t = \sigma(0.56) = \frac{1}{1 + e^{-0.56}} = 0.6365$$

2. **Input Gate:**
   $$z_i = 0.1(0.5) + 0.4(1.2) + 0.2 = 0.05 + 0.48 + 0.20 = 0.73$$
   $$i_t = \sigma(0.73) = \frac{1}{1 + e^{-0.73}} = 0.6748$$

3. **Candidate Cell State:**
   $$z_c = 0.5(0.5) + 0.2(1.2) + 0.0 = 0.25 + 0.24 = 0.49$$
   $$\tilde{c}_t = \tanh(0.49) = 0.4542$$

4. **Cell State Update:**
   $$c_t = f_t \cdot c_{t-1} + i_t \cdot \tilde{c}_t = (0.6365 \times 0.8) + (0.6748 \times 0.4542)$$
   $$c_t = 0.5092 + 0.3065 = 0.8157$$

5. **Output Gate:**
   $$z_o = 0.3(0.5) + 0.3(1.2) + 0.1 = 0.15 + 0.36 + 0.10 = 0.61$$
   $$o_t = \sigma(0.61) = \frac{1}{1 + e^{-0.61}} = 0.6479$$

6. **New Hidden State:**
   $$h_t = o_t \cdot \tanh(c_t) = 0.6479 \times \tanh(0.8157) = 0.6479 \times 0.6727 = 0.4359$$

---

# Unit 4: Physics-Informed Neural Networks (PINNs) in Power Engineering

## 4.1 Incorporating Physical Governing Equations into Neural Loss

Standard deep learning relies purely on data driven loss $\mathcal{L}_{\text{data}}$. PINNs integrate physical laws (e.g., Maxwell's equations, Swing Equation) directly into the loss function via automatic differentiation:

$$\mathcal{L}_{\text{total}} = w_{\text{data}} \mathcal{L}_{\text{data}} + w_{\text{physics}} \mathcal{L}_{\text{physics}} + w_{\text{bc}} \mathcal{L}_{\text{BC}}$$

```
  Input (t, x) ----> [ Neural Network u_hat(t,x) ] ----> [ Automatic Differentiation (du/dt, d2u/dx2) ]
                                 |                                        |
                                 v                                        v
                       [ Loss Data: ||u - u_hat||^2 ]          [ Loss Physics: ||Res(u_hat)||^2 ]
                                 \                                       /
                                  +--------------> (+) <----------------+
                                                   |
                                                   v
                                        Total Loss Minimization
```

### Case Study: Single Machine Infinite Bus (SMIB) Swing Equation PINN
The rotor angle $\delta(t)$ dynamic balance:

$$\frac{2H}{\omega_s} \frac{d^2 \delta(t)}{dt^2} + D \frac{d\delta(t)}{dt} = P_m - P_{max} \sin\delta(t)$$

Physics residual inserted into PINN loss:

$$\mathcal{R}_{\text{swing}}(t) = \frac{2H}{\omega_s} \frac{d^2 \hat{\delta}(t)}{dt^2} + D \frac{d\hat{\delta}(t)}{dt} - P_m + P_{max} \sin\hat{\delta}(t)$$
$$\mathcal{L}_{\text{physics}} = \frac{1}{N_{p}} \sum_{j=1}^{N_p} \left| \mathcal{R}_{\text{swing}}(t_j) \right|^2$$

---

# Unit 5: Deep Reinforcement Learning (DRL) for Smart Grid Control

## 5.1 Deep Q-Networks (DQN) & Continuous Action DDPG/PPO

In power grid dispatch, state $\mathbf{s}_t \in \mathcal{S}$ represents bus voltages, line flows, and battery state-of-charge. Action $\mathbf{a}_t \in \mathcal{A}$ represents tap changer positions, inverter reactive power, or battery charge/discharge rates.

```
                  +-------------------+
                  |    Environment    |
                  |    (Power Grid)   |
                  +---------+---------+
                            |
           State s_t,       |
           Reward r_t       v
                  +---------+---------+
                  |   Agent (DRL)     |
                  |   (Actor-Critic)  |
                  +---------+---------+
                            |
                            | Action a_t
                            v
```

### Deep Deterministic Policy Gradient (DDPG) Architecture:
1. **Actor Network $\mu(s|\theta^\mu)$:** Maps continuous grid state directly to continuous control action (e.g., reactive power $Q_{\text{inv}}$).
2. **Critic Network $Q(s, a|\theta^Q)$:** Evaluates the expected cumulative voltage deviation reward of state-action pair.
3. **Loss Minimization:**
   $$L(\theta^Q) = \mathbb{E} \left[ \left( r + \gamma Q(s', \mu(s'|\theta^{\mu'})|\theta^{Q'}) - Q(s, a|\theta^Q) \right)^2 \right]$$

---

## Comprehensive Summary Table of Deep Learning Architectures in EE

| Architecture | Input Structure | Key Mechanism | Primary EE Application |
| :--- | :--- | :--- | :--- |
| **MLP / DNN** | Tabular / Static Vectors | Dense Matrix Multiplication | Load Profiling, Static Security Assessment |
| **2D CNN** | Spatial Grids / Images | Weight Sharing & Local Receptive Fields | Thermal Imaging of Transformers, Cable Insulation Defects |
| **LSTM / GRU** | Sequential Time-Series | Gated Memory Cells | Wind/Solar Power Forecasting, Transient Stability Tracking |
| **PINN** | Domain Coordinates $(t, x, y)$ | Automatic Differentiation of Differential Equations | Electromagnetic Field Computation, Dynamic State Estimation |
| **DDPG / PPO** | Continuous Sensor States | Policy Gradient + Value Function Approximation | Real-time Volt/VAR Control, EV Charging Station Coordination |
