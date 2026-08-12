# EE3691: Deep Learning Algorithms — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3691  
**Course Title:** Deep Learning Algorithms  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Deep Learning in Electrical Engineering | Traditional ML vs Deep Learning, Power grid data scale | Loss function $\mathcal{L}(\theta)$ | Goodfellow Ch 1 |
| **L02** | Biological vs Artificial Neurons, Perceptron Learning Rule | Perceptron geometry, Linear separability limits | $z = \mathbf{w}^T \mathbf{x} + b, y = \text{sign}(z)$ | Bishop Ch 3 |
| **L03** | Non-linear Activation Functions & Derivatives | Sigmoid, Tanh, ReLU, LeakyReLU, ELU curves & gradients | $\frac{d\sigma}{dz} = \sigma(1-\sigma)$ | Goodfellow Ch 6 |
| **L04** | Deep Feedforward Architectures & Matrix Formulation | Vectorized forward pass across layers | $\mathbf{a}^{[l]} = \sigma(\mathbf{W}^{[l]}\mathbf{a}^{[l-1]} + \mathbf{b}^{[l]})$ | Goodfellow Ch 6 |
| **L05** | First-Principles Backpropagation Derivation (Matrix Calculus) | Chain rule expansion, Layer error $\delta^{[l]}$ | $\boldsymbol{\delta}^{[l]} = (\mathbf{W}^{[l+1]T} \boldsymbol{\delta}^{[l+1]}) \odot \sigma'$ | Goodfellow Ch 6, Bishop Ch 5 |
| **L06** | Loss Functions: MSE, Cross-Entropy, Huber Loss | Regression vs Classification loss landscapes | $\mathcal{L}_{CE} = -\sum y_i \log \hat{y}_i$ | Goodfellow Ch 6 |
| **L07** | Gradient Descent Variants: Batch, Mini-Batch, SGD | Stochastic noise, convergence trajectories | $\mathbf{\theta}_{t+1} = \mathbf{\theta}_t - \alpha \nabla \mathcal{L}$ | Goodfellow Ch 8 |
| **L08** | Advanced Optimizers: Momentum, RMSprop, Adam | Exponential moving averages of 1st & 2nd moments | $\mathbf{m}_t, \mathbf{v}_t \to \hat{\mathbf{m}}_t, \hat{\mathbf{v}}_t \to \mathbf{\theta}_{t+1}$ | Goodfellow Ch 8 |
| **L09** | Regularization Techniques: L1, L2, Dropout, Batch Normalization | Overfitting mitigation, Internal covariate shift | $\mathcal{L}_{reg} = \mathcal{L} + \lambda \|\mathbf{W}\|_2^2$ | Goodfellow Ch 7 |
| **L10** | Weight Initialization Strategies: Xavier & He Initialization | Preventing exploding/vanishing forward activations | $\text{Var}(W) = \frac{2}{n_{in} + n_{out}}$ | Goodfellow Ch 8 |
| **L11** | Convolutional Neural Networks (CNN): Fundamentals | Discrete 2D convolution, Stride, Padding math | $O = \lfloor \frac{W - K + 2P}{S} \rfloor + 1$ | Goodfellow Ch 9 |
| **L12** | Pooling Layers, Receptive Fields & Architectures | Max/Average pooling, ResNet skip connections | $\mathbf{x}_{l} = \mathbf{x}_{l-1} + \mathcal{F}(\mathbf{x}_{l-1})$ | Goodfellow Ch 9 |
| **L13** | 1D-CNNs for Electrical Signal Waveforms & Harmonics | Processing current/voltage waveforms for fault diagnosis | Waveform feature maps | IEEE Papers |
| **L14** | 2D-CNNs for Equipment Thermal & Optical Inspection | Infra-red hotspot detection on transformers | Object detection loss | IEEE Papers |
| **L15** | Recurrent Neural Networks (RNN) & Backpropagation Through Time | Sequential unrolling, Vanishing gradient proof | $\mathbf{h}_t = \tanh(\mathbf{W}_{hh}\mathbf{h}_{t-1} + \mathbf{W}_{xh}\mathbf{x}_t)$ | Goodfellow Ch 10 |
| **L16** | Long Short-Term Memory (LSTM) Networks | Gated memory cell architecture, Forget/Input/Output gates | $c_t = f_t c_{t-1} + i_t \tilde{c}_t$ | Goodfellow Ch 10 |
| **L17** | Gated Recurrent Units (GRU) & Sequence-to-Sequence Models | Update & Reset gates, Encoder-Decoder structure | $z_t = \sigma(W_z [h_{t-1}, x_t])$ | Goodfellow Ch 10 |
| **L18** | Time-Series Solar & Wind Renewable Power Forecasting | Multi-step horizon load & renewable forecasting | RMSE, MAE metrics | Applied Energy Papers |
| **L19** | Attention Mechanisms & Transformer Architecture | Scaled Dot-Product Attention, Query-Key-Value | $\text{Attention}(Q,K,V) = \text{softmax}(\frac{QK^T}{\sqrt{d_k}})V$ | Vaswani et al. |
| **L20** | Autoencoders (AE) & Dimensionality Reduction | Compression bottleneck, Reconstruction loss | $\min \|\mathbf{x} - \text{Dec}(\text{Enc}(\mathbf{x}))\|^2$ | Goodfellow Ch 14 |
| **L21** | Variational Autoencoders (VAE) & Latent Space Sampling | Probabilistic latent space, KL-Divergence loss | $\mathcal{L}_{VAE} = \text{Recon} + D_{KL}(q(z|x) \| p(z))$ | Goodfellow Ch 20 |
| **L22** | Generative Adversarial Networks (GAN) | Minimax game between Generator & Discriminator | $\min_G \max_D V(D,G)$ | Goodfellow Ch 20 |
| **L23** | GANs for Power Grid Data Augmentation & Scenario Generation | Generating synthetic renewable generation profiles | Wasserstein GAN loss | IEEE Trans. Power Syst. |
| **L24** | Physics-Informed Neural Networks (PINNs): Foundations | Embedding physical laws into neural network loss | $\mathcal{L} = \mathcal{L}_{data} + \mathcal{L}_{physics}$ | Karniadakis et al. |
| **L25** | PINNs for Electromagnetic Field Calculation & PDEs | Solving Poisson/Laplace equations for high voltage | $\nabla^2 V = -\frac{\rho}{\epsilon}$ | IEEE Trans. Magn. |
| **L26** | PINNs for Power System Transient & Rotor Dynamics | Solving SMIB Swing Equation via Automatic Diff | $\mathcal{R}_{swing} = \frac{2H}{\omega_s}\ddot{\delta} + D\dot{\delta} - P_m + P_{e}$ | IEEE Papers |
| **L27** | Reinforcement Learning Fundamentals: MDP & Bellman Equation | Markov Decision Process, Value function $V(s), Q(s,a)$ | $Q^*(s,a) = R + \gamma \max_{a'} Q^*(s',a')$ | Sutton & Barto Ch 3 |
| **L28** | Deep Q-Networks (DQN) & Experience Replay | Q-Learning with Deep Neural Nets, Target network | $\mathcal{L}(\theta) = (r + \gamma \max Q(s',a';\theta^-) - Q(s,a;\theta))^2$ | Sutton & Barto Ch 11 |
| **L29** | Deep Deterministic Policy Gradient (DDPG) & PPO | Continuous action space, Actor-Critic architecture | Policy gradient $\nabla_{\theta^\mu} J$ | Sutton & Barto Ch 13 |
| **L30** | DRL for Smart Grid Volt/VAR Control & Microgrid Dispatch | Multi-agent RL for distribution grid voltage control | System Efficiency Synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

```
+-----------------------------------------------------------------------------------+
|                        DEEP LEARNING TEXTBOOK MAPPING                             |
+-------------------+--------------------+--------------------+---------------------+
| Goodfellow et al. | C.M. Bishop        | Sutton & Barto     | Karniadakis et al.  |
| (MIT Press DL)    | (Pattern Rec & ML) | (Reinforcement Lrn)| (PINN Foundations)  |
+-------------------+--------------------+--------------------+---------------------+
```

### 1. Ian Goodfellow, Yoshua Bengio, Aaron Courville — *Deep Learning* (MIT Press)
- **Strengths:** Rigorous mathematical foundation for backpropagation, optimization, CNNs, RNNs, and generative models.
- **Best Used For:** Units 1, 2, 3 theoretical proofs and loss optimization algebra.

### 2. Christopher M. Bishop — *Pattern Recognition and Machine Learning* (Springer)
- **Strengths:** Comprehensive probabilistic perspective, Bayesian neural networks, and exact gradient derivations.
- **Best Used For:** Unit 1 activation derivations, regularizers, and VAE KL-divergence.

### 3. Richard S. Sutton & Andrew G. Barto — *Reinforcement Learning: An Introduction* (MIT Press)
- **Strengths:** The authoritative textbook for MDPs, Bellman optimality, Value Iteration, Policy Gradients, and Q-learning.
- **Best Used For:** Unit 5 Deep RL formulations and Actor-Critic algorithms.

### 4. George Em Karniadakis et al. — *Physics-Informed Neural Networks* (Nature Reviews Physics)
- **Strengths:** Seminal domain synthesis on integrating ODEs/PDEs into neural network computational graphs.
- **Best Used For:** Unit 4 PINN physics residual derivations for power systems and electromagnetic fields.

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: Matrix Dimensions in Backpropagation
- **Student Error:** Transposing weight matrices randomly during manual gradient derivations to force matrix dimensions to match.
- **Pedagogical Strategy:** Teach the **Dimension Alignment Rule**: $\frac{\partial \mathcal{L}}{\partial \mathbf{W}^{[l]}}$ must have the exact same shape as $\mathbf{W}^{[l]}$ ($n_l \times n_{l-1}$). Since $\boldsymbol{\delta}^{[l]}$ is $(n_l \times 1)$ and $\mathbf{a}^{[l-1]}$ is $(n_{l-1} \times 1)$, the outer product $\boldsymbol{\delta}^{[l]} (\mathbf{a}^{[l-1]})^T$ naturally produces $(n_l \times n_{l-1})$.

### 2. Misconception: Vanishing Gradients in RNNs vs LSTMs
- **Student Error:** Believing LSTMs eliminate gradients entirely rather than creating an additive linear path.
- **Pedagogical Strategy:** Show the derivative of $c_t$ with respect to $c_{t-1}$: $\frac{\partial c_t}{\partial c_{t-1}} = f_t$. If the forget gate $f_t \approx 1$, the gradient flows backward across hundreds of time steps with zero exponential decay!

### 3. Misconception: Physics-Informed Loss vs Standard Loss
- **Student Error:** Assuming PINNs require millions of labeled simulation data points to train.
- **Pedagogical Strategy:** Emphasize that PINNs enforce physical ODE/PDE residual minimization at unlabelled collocation points $t_j$. The physical law acts as a zero-data supervisor!

---

# Part 4: Question Bank with Complete Step-by-Step Marking Rubrics

## Question 1 (Short Answer - 5 Marks)
**Explain the vanishing gradient problem in deep feedforward networks with Sigmoid activation functions. How does ReLU alleviate this issue?**

### Answer & Rubric:
1. **Sigmoid Derivative Breakdown (2 Marks):**
   - Sigmoid derivative $\sigma'(z) = \sigma(z)(1-\sigma(z))$. Maximum value occurs at $z=0$ where $\sigma'(0) = 0.25$.
   - In an $L$-layer network, backpropagation multiplies $L$ such derivatives: $\prod_{l=1}^L \sigma'(z^{[l]}) \le (0.25)^L$. For $L=10$, $(0.25)^{10} \approx 9.5 \times 10^{-7}$, causing early layer gradients to vanish.
2. **ReLU Solution (3 Marks):**
   - $\text{ReLU}(z) = \max(0, z)$. Its derivative is exactly $1.0$ for all $z > 0$.
   - Thus, $\prod 1 = 1$, allowing gradients to pass back without exponential attenuation.

---

## Question 2 (Analytical Derivation - 10 Marks)
**Derive the update rule for the hidden layer error $\boldsymbol{\delta}^{[l]}$ in terms of $\boldsymbol{\delta}^{[l+1]}$ for a multi-layer perceptron using vector chain rule.**

### Answer & Rubric:
- **Definition (2 Marks):** $\boldsymbol{\delta}^{[l]} \equiv \frac{\partial \mathcal{L}}{\partial \mathbf{z}^{[l]}}$.
- **Forward relation (2 Marks):** $\mathbf{z}^{[l+1]} = \mathbf{W}^{[l+1]} \mathbf{a}^{[l]} + \mathbf{b}^{[l+1]}$, where $\mathbf{a}^{[l]} = \sigma(\mathbf{z}^{[l]})$.
- **Multivariate Chain Rule Application (3 Marks):**
  $$\delta_j^{[l]} = \frac{\partial \mathcal{L}}{\partial z_j^{[l]}} = \sum_k \frac{\partial \mathcal{L}}{\partial z_k^{[l+1]}} \frac{\partial z_k^{[l+1]}}{\partial z_j^{[l]}}$$
- **Partial Derivative Evaluation (2 Marks):**
  $$\frac{\partial z_k^{[l+1]}}{\partial z_j^{[l]}} = W_{kj}^{[l+1]} \cdot \sigma'(z_j^{[l]})$$
- **Final Vector Representation (1 Mark):**
  $$\boldsymbol{\delta}^{[l]} = \left( (\mathbf{W}^{[l+1]})^T \boldsymbol{\delta}^{[l+1]} \right) \odot \sigma'(\mathbf{z}^{[l]})$$

---

## Question 3 (Numerical Design Problem - 15 Marks)
**A PINN is designed to approximate the rotor dynamics of a generator governed by the dynamic equation:**
$$\frac{d\delta}{dt} + 2\delta = 4$$
**With initial condition $\delta(0) = 1$. The neural network output is parameterized as $\hat{\delta}(t; w) = w t + 1$ (satisfying initial condition naturally).**
**If the physics residual loss is evaluated at collocation point $t = 1$, and target physics residual is zero:**
1. Derive the explicit expression for the physics residual $\mathcal{R}(t; w)$.
2. Calculate the loss $\mathcal{L}(w) = [\mathcal{R}(1; w)]^2$.
3. Perform one step of Gradient Descent to update $w$ starting from $w^{(0)} = 0.5$ with learning rate $\alpha = 0.05$.

### Solution & Step-by-Step Marking Breakdown:

1. **Physics Residual Derivation (5 Marks):**
   - Derivative via automatic differentiation: $\frac{d\hat{\delta}}{dt} = w$. (2 Marks)
   - Substitute into ODE: $\mathcal{R}(t; w) = \frac{d\hat{\delta}}{dt} + 2\hat{\delta} - 4 = w + 2(wt + 1) - 4$. (2 Marks)
   - Simplify: $\mathcal{R}(t; w) = w(1 + 2t) - 2$. (1 Mark)

2. **Loss Computation at $t=1$ (4 Marks):**
   - At $t=1$: $\mathcal{R}(1; w) = w(1 + 2(1)) - 2 = 3w - 2$. (2 Marks)
   - Loss function: $\mathcal{L}(w) = (3w - 2)^2$. (2 Marks)

3. **Gradient Computation & Weight Update (6 Marks):**
   - At $w^{(0)} = 0.5$: $\mathcal{R}(1; 0.5) = 3(0.5) - 2 = 1.5 - 2 = -0.5$. (2 Marks)
   - Loss: $\mathcal{L}(0.5) = (-0.5)^2 = 0.25$.
   - Gradient $\frac{d\mathcal{L}}{dw} = 2(3w - 2) \cdot 3 = 6(3w - 2) = 18w - 12$. (2 Marks)
   - At $w^{(0)} = 0.5$: $\frac{d\mathcal{L}}{dw}\Big|_{w=0.5} = 18(0.5) - 12 = 9 - 12 = -3.0$. (1 Mark)
   - Update: $w^{(1)} = w^{(0)} - \alpha \frac{d\mathcal{L}}{dw} = 0.5 - 0.05(-3.0) = 0.5 + 0.15 = 0.65$. (1 Mark)
