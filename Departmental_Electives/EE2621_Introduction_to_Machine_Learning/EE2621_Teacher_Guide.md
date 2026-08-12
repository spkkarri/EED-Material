# EE2621: Introduction to Machine Learning — Comprehensive Instructor's & Teacher's Guide

---

## Course Governance & Pedagogical Architecture
**Course Code:** EE2621  
**Course Title:** Introduction to Machine Learning  
**Structure:** 30 Lectures (50 minutes each) + Hands-On Python Coding Labs  
**Primary Course Target:** Provide electrical engineering students with solid mathematical foundations in statistical learning, linear/non-linear modeling, neural networks, and domain-specific applications (load forecasting, fault diagnosis, power quality classification).

---

# Section 1: 30-Lecture Breakdown & Pedagogical Execution Plan

### Module 1: Mathematical Foundations & Supervised Linear Models (Lectures 1–8)
- **Lecture 1:** Overview of Machine Learning in Electrical Engineering (Smart Grid Analytics, Predictive Maintenance).
- **Lecture 2:** Vector Calculus & Matrix Differentiation Review for ML.
- **Lecture 3:** Linear Regression I: Formulating Sum of Squared Errors (SSE) Loss Function.
- **Lecture 4:** Linear Regression II: Complete Vector Calculus Derivation of Normal Equation $(\mathbf{X}^T \mathbf{X})^{-1} \mathbf{X}^T \mathbf{y}$.
- **Lecture 5:** Gradient Descent Dynamics: Batch GD, Stochastic GD (SGD), and Mini-Batch GD.
- **Lecture 6:** Logistic Regression I: Binary Classification, Sigmoid Function & Odds Ratio.
- **Lecture 7:** Logistic Regression II: Cross-Entropy Loss Function & Gradient Derivation.
- **Lecture 8:** Multi-Class Classification (Softmax Function, One-vs-Rest, One-vs-One Strategies).

### Module 2: Regularization, Decision Trees & Ensemble Learning (Lectures 9–16)
- **Lecture 9:** Overfitting, Underfitting & Bias-Variance Tradeoff Mathematics.
- **Lecture 10:** Ridge Regression ($L_2$ Regularization) Closed-Form Solution Derivation $(\mathbf{X}^T \mathbf{X} + \lambda \mathbf{I})^{-1} \mathbf{X}^T \mathbf{y}$.
- **Lecture 11:** Lasso Regression ($L_1$ Regularization) Geometry & Feature Selection Sparsity.
- **Lecture 12:** Decision Trees I: Entropy, Information Gain, and ID3 Algorithm.
- **Lecture 13:** Decision Trees II: Gini Impurity, CART Algorithm, and Pruning Strategies.
- **Lecture 14:** Ensemble Methods I: Bagging Principles & Random Forest Architecture.
- **Lecture 15:** Ensemble Methods II: Boosting Mechanics (AdaBoost & Gradient Boosting).
- **Lecture 16:** Support Vector Machines (SVM): Hard-Margin, Soft-Margin, Primal-Dual Formulations & Kernel Trick.

### Module 3: Unsupervised Learning & Dimensionality Reduction (Lectures 17–22)
- **Lecture 17:** K-Means Clustering Algorithm Mechanics & Convergence Proof.
- **Lecture 18:** Gaussian Mixture Models (GMM) & Expectation-Maximization (EM) Algorithm.
- **Lecture 19:** Dimensionality Reduction: Variance Maximization Objective for PCA.
- **Lecture 20:** First-Principles Derivation of PCA via Eigenvalue Decomposition of Covariance Matrix.
- **Lecture 21:** Singular Value Decomposition (SVD) & Spectral Clustering Fundamentals.
- **Lecture 22:** Anomaly Detection Algorithms (Isolation Forest, One-Class SVM for Sensor Faults).

### Module 4: Neural Networks, Deep Learning & EE Applications (Lectures 23–30)
- **Lecture 23:** Artificial Neural Networks: Rosenblatt Perceptron & Multi-Layer Perceptron (MLP).
- **Lecture 24:** Activation Functions (Sigmoid, Tanh, ReLU, Leaky ReLU) & Vanishing Gradient Problem.
- **Lecture 25:** Vectorized Backpropagation Algorithm Derivation via Matrix Chain Rule.
- **Lecture 26:** Optimization Algorithms (Momentum, RMSprop, Adam Optimizer Mechanics).
- **Lecture 27:** Convolutional Neural Networks (CNN): Convolution, Pooling, Feature Maps for Spectrograms.
- **Lecture 28:** Recurrent Neural Networks (RNN & LSTM) for Time-Series Load & Solar Forecasting.
- **Lecture 29:** Hands-on Case Study 1: Transmission Line Fault Location using Random Forests & SVM.
- **Lecture 30:** Hands-on Case Study 2: Real-time Power Quality Disturbance Classification using CNNs.

---

# Section 2: Synthesis of Standard Reference Textbooks

1. **Christopher M. Bishop**, *Pattern Recognition and Machine Learning*, Springer.
   - *Key takeaway:* Rigorous probabilistic derivations, Bayesian framework, linear models, and neural net calculus.
2. **Ian Goodfellow, Yoshua Bengio, Aaron Courville**, *Deep Learning*, MIT Press.
   - *Key takeaway:* Deep network architectures, backpropagation chain rule, optimization dynamics (Adam/RMSprop), and CNNs/LSTMs.
3. **Trevor Hastie, Robert Tibshirani, Jerome Friedman**, *The Elements of Statistical Learning*, Springer.
   - *Key takeaway:* Statistical perspective, Bias-Variance decomposition, Lasso/Ridge geometric proofs, and Boosting algorithms.
4. **Tom M. Mitchell**, *Machine Learning*, McGraw Hill.
   - *Key takeaway:* Foundation concepts, Decision Tree information gain, and inductive bias.

---

# Section 3: Diagnostic Misconception Matrix

| Misconception | Root Cause | Pedagogical Correction Strategy |
| :--- | :--- | :--- |
| **1. "Linear regression requires target data to be normally distributed."** | Confusing OLS assumptions with Maximum Likelihood Estimation error noise. | Clarify that OLS minimizes SSE without distribution assumptions. Gaussian assumption is only needed for statistical p-value hypothesis tests on errors. |
| **2. "Lasso ($L_1$) and Ridge ($L_2$) regularizations behave identically."** | Ignoring constraint geometry. | Draw diamond ($L_1$) vs circle ($L_2$) contours. Sharp corners of $L_1$ diamond hit axes directly, driving coefficients strictly to zero (sparsity). |
| **3. "Adding more hidden layers to an MLP always reduces generalization error."** | Overlooking capacity vs overfitting. | Show training error vs validation error curves. Deep networks increase model capacity, risking overfitting unless regularized (Dropout/Weight Decay). |
| **4. "PCA selects features by picking a subset of original variables."** | Confusing feature selection with feature extraction. | Show that PCA forms linear combinations of *all* original features ($\mathbf{u}_1^T \mathbf{x}$), creating entirely new orthogonal coordinate axes. |

---

# Section 4: Comprehensive Question Bank & Marking Rubrics

### Question 1 (10 Marks) — OLS Linear Regression Closed-Form Derivation
Given feature matrix $\mathbf{X} \in \mathbb{R}^{N \times D}$ and target vector $\mathbf{y} \in \mathbb{R}^N$.
(a) Derive the loss function gradient $\nabla_{\boldsymbol{\theta}} J(\boldsymbol{\theta})$ starting from $J(\boldsymbol{\theta}) = \frac{1}{2} (\mathbf{X}\boldsymbol{\theta} - \mathbf{y})^T (\mathbf{X}\boldsymbol{\theta} - \mathbf{y})$. (5 Marks)  
(b) Derive the normal equation $\boldsymbol{\theta}^* = (\mathbf{X}^T \mathbf{X})^{-1} \mathbf{X}^T \mathbf{y}$ and state the conditions under which $(\mathbf{X}^T \mathbf{X})^{-1}$ exists. (5 Marks)

**Marking Rubric:**
- (a) Correct expansion of quadratic vector transpose terms (2.5 Marks); Correct application of vector derivative identity $\nabla_{\mathbf{z}} (\mathbf{z}^T \mathbf{A} \mathbf{z}) = 2\mathbf{A}\mathbf{z}$ (2.5 Marks).
- (b) Equating gradient to zero vector (2 Marks); Isolating $\boldsymbol{\theta}^*$ via matrix inverse (1.5 Marks); Stating invertibility condition: $\mathbf{X}$ must have full column rank ($Rank(\mathbf{X}) = D$, no multicollinearity) (1.5 Marks).

---
