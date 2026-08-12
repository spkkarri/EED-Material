# EC1521: Signals and Systems for Electrical Engineers
## Comprehensive Student Lecture Notes

---

## Course Overview & Table of Contents
1. [Module 1: Fundamental Signal Classification & Signal Algebra](#module-1-fundamental-signal-classification--signal-algebra)
   - 1.1 Continuous-Time (CT) and Discrete-Time (DT) Signals
   - 1.2 Energy and Power Signals
   - 1.3 Periodicity Analysis in CT and DT Domains
   - 1.4 Even and Odd Signal Decomposition
   - 1.5 Exponential and Sinusoidal Signals
   - 1.6 Unit Impulse, Unit Step, and Singularity Functions
2. [Module 2: Linear Time-Invariant (LTI) Systems & Convolution](#module-2-linear-time-invariant-lti-systems--convolution)
   - 2.1 System Properties and Rigorous Testing Framework
   - 2.2 The Impulse Response as a System Characterization
   - 2.3 Continuous-Time Convolution Integral
   - 2.4 Discrete-Time Convolution Sum
   - 2.5 Interconnection and Algebraic Properties of LTI Systems
3. [Module 3: Continuous-Time & Discrete-Time Fourier Series](#module-3-continuous-time--discrete-time-fourier-series)
   - 3.1 Continuous-Time Fourier Series (CTFS) Formulations
   - 3.2 Dirichlet Conditions, Convergence, and Gibbs Phenomenon
   - 3.3 Discrete-Time Fourier Series (DTFS)
   - 3.4 Parseval's Theorem for Fourier Series
   - 3.5 LTI System Response to Harmonic Eigenfunctions
4. [Module 4: Continuous-Time Fourier Transform (CTFT)](#module-4-continuous-time-fourier-transform-ctft)
   - 4.1 Development of CTFT from Fourier Series Limit
   - 4.2 CTFT Transform Pairs of Fundamental Signals
   - 4.3 Operational Properties of the CTFT
   - 4.4 LTI System Analysis via Differential Equations and CTFT
5. [Module 5: Discrete-Time Fourier Transform (DTFT) & Frequency Response](#module-5-discrete-time-fourier-transform-dtft--frequency-response)
   - 5.1 Formulation and Periodicity of DTFT
   - 5.2 Operational Properties of DTFT
   - 5.3 LTI System Analysis via Difference Equations
   - 5.4 Ideal and Practical Filters in CT and DT Domains
6. [Module 6: Laplace Transform & System Stability](#module-6-laplace-transform--system-stability)
   - 6.1 Bilateral and Unilateral Laplace Transforms
   - 6.2 Region of Convergence (ROC) Properties and Analysis
   - 6.3 Pole-Zero Maps and Transfer Function $H(s)$
   - 6.4 BIBO Stability and Causality Criteria in the $s$-Domain
   - 6.5 Relationship Between Laplace Transform and CTFT
   - 6.6 Inverse Laplace Transform via Partial Fraction Expansion

---

## Module 1: Fundamental Signal Classification & Signal Algebra

### 1.1 Continuous-Time (CT) and Discrete-Time (DT) Signals

A **signal** is mathematically defined as a function of one or more independent variables that conveys physical information about a dynamic system. In electrical engineering, independent variables typically represent time $t$ or spatial coordinates.

#### Continuous-Time Signals
A continuous-time signal $x(t)$ is defined over a continuous continuum of time $t \in \mathbb{R}$. The independent variable $t$ takes any real value, and $x(t)$ is defined at every instant.

$$\text{Domain}(x(t)) = (-\infty, \infty) \subset \mathbb{R}$$

Examples include voltage waveforms $v(t)$ across an inductor, speech acoustic pressure waves, and electromagnetic field intensities.

#### Discrete-Time Signals
A discrete-time signal $x[n]$ is defined only at discrete integer values of time $n \in \mathbb{Z}$. Here, $n$ represents the discrete time index (or sample number).

$$\text{Domain}(x[n]) = \{ \dots, -2, -1, 0, 1, 2, \dots \} \subset \mathbb{Z}$$

A DT signal is frequently produced by sampling a continuous-time signal $x(t)$ at uniform sampling intervals $T_s$:

$$x[n] = x(t)\Big|_{t = n T_s} = x(n T_s)$$

```
Continuous-Time Signal x(t)           Discrete-Time Signal x[n]
        ^                                   ^
   1.5 -|    /\                        1.5 -|    o   o
   1.0 -|   /  \                       1.0 -|   /|  /|
   0.5 -|  /    \                      0.5 -|  o | o |
     0 -+---------+----> t               0 -+--|-+-|-+----> n
       0          2                           0 1 2 3
```

---

### 1.2 Energy and Power Signals

The instantaneous power of a signal $x(t)$ delivered across a normalized $1\,\Omega$ resistor is $p(t) = |x(t)|^2$. Integrating power over time yields total energy, while averaging energy yields average power.

#### Continuous-Time Formulations
* **Total Signal Energy ($E_\infty$):**

$$E_\infty \triangleq \int_{-\infty}^{\infty} |x(t)|^2 \, dt$$

* **Time-Average Power ($P_\infty$):**

$$P_\infty \triangleq \lim_{T \to \infty} \frac{1}{T} \int_{-T/2}^{T/2} |x(t)|^2 \, dt$$

#### Discrete-Time Formulations
* **Total Signal Energy ($E_\infty$):**

$$E_\infty \triangleq \sum_{n=-\infty}^{\infty} |x[n]|^2$$

* **Time-Average Power ($P_\infty$):**

$$P_\infty \triangleq \lim_{N \to \infty} \frac{1}{2N + 1} \sum_{n=-N}^{N} |x[n]|^2$$

#### Signal Classification Taxonomy
1. **Energy Signal:** A signal with finite, non-zero energy ($0 < E_\infty < \infty$). For an energy signal, average power $P_\infty = 0$. Examples: Pulse signals, decaying exponentials $e^{-at}u(t)$ ($a>0$).
2. **Power Signal:** A signal with finite, non-zero average power ($0 < P_\infty < \infty$). For a power signal, total energy $E_\infty = \infty$. Examples: Periodic signals $\cos(\omega_0 t)$, unit step function $u(t)$.
3. **Neither Signal:** Signals where both $E_\infty = \infty$ and $P_\infty = \infty$. Example: Growing exponential $e^{at}u(t)$ ($a>0$), $t u(t)$.

---

#### Solved Example 1.1: Energy and Power Determination
Determine whether the signal $x(t) = A e^{-a t} u(t)$ (where $a > 0$ and $A \in \mathbb{R}$) is an energy signal, a power signal, or neither. Calculate its exact energy and power.

**Solution:**
Calculate total energy $E_\infty$:

$$E_\infty = \int_{-\infty}^{\infty} |A e^{-at} u(t)|^2 dt = A^2 \int_{0}^{\infty} e^{-2at} dt$$

$$E_\infty = A^2 \left[ \frac{e^{-2at}}{-2a} \right]_{0}^{\infty} = A^2 \left( 0 - \frac{1}{-2a} \right) = \frac{A^2}{2a} \, \text{Joules}$$

Since $a > 0$, $0 < E_\infty < \infty$. Total energy is finite.

Now compute average power $P_\infty$:

$$P_\infty = \lim_{T \to \infty} \frac{1}{T} \int_{0}^{T/2} A^2 e^{-2at} dt = \lim_{T \to \infty} \frac{1}{T} \left( \frac{A^2}{2a} (1 - e^{-aT}) \right) = 0 \, \text{Watts}$$

**Conclusion:** $x(t)$ is an **Energy Signal** with $E_\infty = \frac{A^2}{2a}$ and $P_\infty = 0$.

---

### 1.3 Periodicity Analysis in CT and DT Domains

#### Continuous-Time Periodicity
A CT signal $x(t)$ is periodic if there exists a positive real constant $T > 0$ such that:

$$x(t + T) = x(t) \quad \forall t \in \mathbb{R}$$

The smallest positive value $T_0$ satisfying this condition is the **fundamental period**. The **fundamental angular frequency** is:

$$\omega_0 = \frac{2\pi}{T_0} \quad \text{(rad/s)}$$

**Sum of Continuous Periodic Signals:**
If $x(t) = x_1(t) + x_2(t)$, where $x_1(t)$ has fundamental period $T_1$ and $x_2(t)$ has fundamental period $T_2$, then $x(t)$ is periodic **if and only if** the ratio of their periods is a rational number:

$$\frac{T_1}{T_2} = \frac{p}{q} \in \mathbb{Q} \quad (p, q \in \mathbb{Z}^+)$$

If periodic, the fundamental period of the composite signal is:

$$T_0 = q T_1 = p T_2 = \text{LCM}(T_1, T_2)$$

#### Discrete-Time Periodicity
A DT signal $x[n]$ is periodic if there exists a positive integer $N \in \mathbb{Z}^+$ such that:

$$x[n + N] = x[n] \quad \forall n \in \mathbb{Z}$$

For a discrete complex exponential $x[n] = e^{j \omega_0 n}$ to be periodic with integer period $N$:

$$e^{j \omega_0 (n + N)} = e^{j \omega_0 n} \implies e^{j \omega_0 N} = 1 \implies \omega_0 N = 2\pi k \quad (k \in \mathbb{Z})$$

$$\frac{\omega_0}{2\pi} = \frac{k}{N} \in \mathbb{Q}$$

> **CRITICAL DIFFERENCE:** While the CT sinusoid $\cos(\omega_0 t)$ is periodic for **all** values of $\omega_0$, the DT sinusoid $\cos(\omega_0 n)$ is periodic **only if** its frequency $\omega_0$ is a rational multiple of $2\pi$.

---

#### Solved Example 1.2: Discrete-Time Periodicity Verification
Determine if the following DT signals are periodic. If periodic, find their fundamental period $N_0$:
1. $x_1[n] = \cos\left(\frac{3\pi}{7} n\right)$
2. $x_2[n] = \cos(3 n)$

**Solution:**
1. For $x_1[n]$: $\omega_0 = \frac{3\pi}{7}$.
   Evaluate ratio:

$$\frac{\omega_0}{2\pi} = \frac{3\pi / 7}{2\pi} = \frac{3}{14} \in \mathbb{Q}$$

   Since the ratio is rational ($k/N = 3/14$), $x_1[n]$ is **periodic**.
   The fundamental period is $N_0 = 14$ samples (with $k = 3$).

2. For $x_2[n]$: $\omega_0 = 3$.
   Evaluate ratio:

$$\frac{\omega_0}{2\pi} = \frac{3}{2\pi} \notin \mathbb{Q}$$

   Because $\pi$ is transcendental, $3/(2\pi)$ is irrational. Therefore, $x_2[n]$ is **aperiodic**.

---

### 1.4 Even and Odd Signal Decomposition

Any arbitrary signal $x(t)$ (or $x[n]$) can be uniquely decomposed into the sum of an **even component** $x_e(t)$ and an **odd component** $x_o(t)$:

$$x(t) = x_e(t) + x_o(t)$$

#### Properties of Components
* **Even Signal Component:** Satisfies $x_e(-t) = x_e(t)$ (symmetric about the vertical axis).

$$x_e(t) \triangleq \frac{x(t) + x(-t)}{2}$$

* **Odd Signal Component:** Satisfies $x_o(-t) = -x_o(t)$ (antisymmetric about the origin).

$$x_o(t) \triangleq \frac{x(t) - x(-t)}{2}$$

#### Integration Properties over Symmetric Intervals $[-T, T]$
$$\int_{-T}^{T} x_e(t) \, dt = 2 \int_{0}^{T} x_e(t) \, dt$$

$$\int_{-T}^{T} x_o(t) \, dt = 0$$

$$\int_{-T}^{T} x_e(t) x_o(t) \, dt = 0 \quad \text{(Even and Odd signals are orthogonal)}$$

---

### 1.5 Exponential and Sinusoidal Signals

#### Complex Exponentials in CT
The general continuous-time complex exponential signal is:

$$x(t) = C e^{s t}$$

where $C = |C| e^{j \theta}$ and $s = \sigma + j \omega_0$ are complex numbers ($\sigma, \omega_0 \in \mathbb{R}$).

$$x(t) = |C| e^{j \theta} e^{(\sigma + j \omega_0) t} = |C| e^{\sigma t} e^{j (\omega_0 t + \theta)} = |C| e^{\sigma t} \cos(\omega_0 t + \theta) + j |C| e^{\sigma t} \sin(\omega_0 t + \theta)$$

* If $\sigma = 0$: $x(t)$ represents an undamped periodic complex sinusoid.
* If $\sigma < 0$: Damped exponential sinusoid (decays to 0 as $t \to \infty$).
* If $\sigma > 0$: Growing exponential sinusoid (grows to $\infty$ as $t \to \infty$).

#### Frequency Ambiguity in Discrete-Time
Consider the DT complex exponential $x_k[n] = e^{j (\omega_0 + 2\pi k) n}$ for integer $k$:

$$x_k[n] = e^{j \omega_0 n} e^{j 2\pi k n} = e^{j \omega_0 n} \cdot (1)^n = e^{j \omega_0 n}$$

> **Key Insight:** Discrete-time exponentials separated in frequency by integer multiples of $2\pi$ are **identical**. Therefore, discrete-time frequencies are uniquely specified only over a $2\pi$ range, typically $\omega \in [-\pi, \pi)$ or $[0, 2\pi)$.

---

### 1.6 Unit Impulse, Unit Step, and Singularity Functions

#### Continuous-Time Unit Impulse Function $\delta(t)$
The continuous-time Dirac delta function $\delta(t)$ is a generalized function (distribution) defined by its integral operational properties:

$$\delta(t) = 0 \quad \forall t \neq 0$$

$$\int_{-\infty}^{\infty} \delta(t) \, dt = 1$$

It can be viewed as the limiting case of a narrow rectangular pulse $p_\epsilon(t)$:

$$p_\epsilon(t) = \begin{cases} \frac{1}{\epsilon}, & 0 \le t < \epsilon \\ 0, & \text{otherwise} \end{cases} \quad \implies \delta(t) = \lim_{\epsilon \to 0^+} p_\epsilon(t)$$

```
     Continuous-Time Impulse delta(t)           Discrete-Time Impulse delta[n]
                 ^ (1)                                       ^
                 |                                           | 1
                 |                                           o
     ------------+------------> t                ------------+------------> n
                 0                                           0
```

#### Operational Properties of $\delta(t)$
1. **Sampling / Sifting Property:**

$$\int_{-\infty}^{\infty} x(t) \delta(t - t_0) \, dt = x(t_0)$$

2. **Product Property:**

$$x(t) \delta(t - t_0) = x(t_0) \delta(t - t_0)$$

3. **Time Scaling Property:**

$$\delta(a t - b) = \frac{1}{|a|} \delta\left(t - \frac{b}{a}\right) \quad (a \neq 0)$$

4. **Derivative Relationship with Unit Step:**

$$u(t) = \begin{cases} 1, & t > 0 \\ 0, & t < 0 \end{cases} \implies \frac{d u(t)}{d t} = \delta(t)$$

$$u(t) = \int_{-\infty}^{t} \delta(\tau) \, d\tau$$

#### Continuous-Time Doublet $\delta'(t)$
The unit doublet $\delta'(t)$ is defined as the distributional derivative of $\delta(t)$:

$$\int_{-\infty}^{\infty} x(t) \delta'(t - t_0) \, dt = -x'(t_0) = -\left. \frac{d x(t)}{d t} \right|_{t = t_0}$$

---

## Module 2: Linear Time-Invariant (LTI) Systems & Convolution

### 2.1 System Properties and Rigorous Testing Framework

A system $\mathcal{T}$ maps an input signal $x$ to an output signal $y$: $y = \mathcal{T}\{x\}$.

```
             +-----------------------+
   x(t) ---->| System Transformation |----> y(t) = T{x(t)}
             |        T{ . }         |
             +-----------------------+
```

#### Framework for Verification of 5 System Properties

| Property | Mathematical Definition | Testing Procedure |
| :--- | :--- | :--- |
| **Linearity** | $\mathcal{T}\{a x_1 + b x_2\} = a \mathcal{T}\{x_1\} + b \mathcal{T}\{x_2\}$ | 1. Compute $y_3(t) = \mathcal{T}\{a x_1(t) + b x_2(t)\}$.<br>2. Compute $a y_1(t) + b y_2(t)$.<br>3. Verify if $y_3(t) \equiv a y_1(t) + b y_2(t)$. |
| **Time-Invariance** | If $\mathcal{T}\{x(t)\} = y(t)$, then $\mathcal{T}\{x(t - t_0)\} = y(t - t_0)$ | 1. Shift input: $y_{\text{shift}}(t) = \mathcal{T}\{x(t - t_0)\}$.<br>2. Shift output: $y(t - t_0)$.<br>3. Check if $y_{\text{shift}}(t) \equiv y(t - t_0)$. |
| **Causality** | Output $y(t_0)$ depends **only** on $x(t)$ for $t \le t_0$. | Inspect equation: if $y(t)$ depends on $x(\tau)$ for $\tau > t$, system is **non-causal**. |
| **BIBO Stability** | If $\|x(t)\| \le M_x < \infty$, then $\|y(t)\| \le M_y < \infty$. | For LTI systems: check if $\int_{-\infty}^{\infty} \|h(t)\| dt < \infty$. |
| **Memory** | Output $y(t_0)$ depends **only** on input at $t = t_0$. | If $y(t)$ depends on past ($t < t_0$) or future ($t > t_0$), system has **memory**. |

---

#### Solved Example 2.1: Comprehensive System Property Analysis
Analyze the system defined by $y(t) = x(2t)$ for Linearity, Time-Invariance, Causality, Stability, and Memory.

**Solution:**
1. **Linearity:**
   - Input $x_3(t) = a x_1(t) + b x_2(t)$.
   - Output $y_3(t) = x_3(2t) = a x_1(2t) + b x_2(2t) = a y_1(t) + b y_2(t)$.
   - **Conclusion:** **Linear**.

2. **Time-Invariance:**
   - Response to shifted input $x(t - t_0)$: $y_{\text{shift}}(t) = x(2t - t_0)$.
   - Shifted response $y(t - t_0)$: $y(t - t_0) = x(2(t - t_0)) = x(2t - 2t_0)$.
   - Notice $x(2t - t_0) \neq x(2t - 2t_0)$ for $t_0 \neq 0$.
   - **Conclusion:** **Time-Varying (Not Time-Invariant)**.

3. **Causality:**
   - Evaluate at $t = 2$: $y(2) = x(4)$. Output at $t=2$ depends on future input at $t=4$.
   - **Conclusion:** **Non-Causal**.

4. **BIBO Stability:**
   - Assume bounded input $|x(t)| \le M_x < \infty$.
   - $|y(t)| = |x(2t)| \le M_x < \infty$. Output is strictly bounded by $M_y = M_x$.
   - **Conclusion:** **BIBO Stable**.

5. **Memory:**
   - $y(t)$ depends on $x(2t)$ (e.g., $y(1) = x(2)$).
   - **Conclusion:** **Has Memory**.

---

### 2.2 The Impulse Response as a System Characterization

For any Linear Time-Invariant (LTI) system, the system operator $\mathcal{H}$ is entirely governed by its response to a unit impulse.

* **CT System:** $h(t) \triangleq \mathcal{H}\{\delta(t)\}$
* **DT System:** $h[n] \triangleq \mathcal{H}\{\delta[n]\}$

By sifting property, any input signal can be expressed as a linear combination of weighted, shifted impulses:

$$x(t) = \int_{-\infty}^{\infty} x(\tau) \delta(t - \tau) \, d\tau$$

Applying system linearity and time-invariance:

$$y(t) = \mathcal{H}\{x(t)\} = \mathcal{H}\left\{ \int_{-\infty}^{\infty} x(\tau) \delta(t - \tau) d\tau \right\} = \int_{-\infty}^{\infty} x(\tau) \mathcal{H}\{\delta(t - \tau)\} d\tau$$

$$y(t) = \int_{-\infty}^{\infty} x(\tau) h(t - \tau) \, d\tau = x(t) * h(t)$$

---

### 2.3 Continuous-Time Convolution Integral

The continuous-time convolution of two signals $x(t)$ and $h(t)$ is mathematically defined as:

$$y(t) = x(t) * h(t) \triangleq \int_{-\infty}^{\infty} x(\tau) h(t - \tau) \, d\tau$$

#### Graphical Convolution Step-by-Step Methodology
To evaluate $y(t)$ at a given time $t$:
1. **Change Variable:** Plot $x(\tau)$ and $h(\tau)$ as functions of dummy variable $\tau$.
2. **Time-Reversal (Folding):** Reflect $h(\tau)$ about the origin to obtain $h(-\tau)$.
3. **Time-Shifting:** Shift $h(-\tau)$ by $t$ to obtain $h(t - \tau)$.
4. **Multiplication:** Multiply $x(\tau)$ and $h(t - \tau)$ point-by-point to form product $g(\tau) = x(\tau) h(t - \tau)$.
5. **Integration:** Integrate $g(\tau)$ over $\tau$ from $-\infty$ to $+\infty$ to obtain the value of $y(t)$.
6. **Repeat:** Repeat for all time parameters $t \in (-\infty, \infty)$ across region boundaries.

```
Step 1: Fold h(tau) -> h(-tau)
Step 2: Shift by t -> h(t - tau)
Step 3: Overlay x(tau) and h(t - tau)

       x(tau)                       h(t - tau)
     +---------+                 +---------+
     |         |                 |         |
-----+---------+----> tau  ------+---------+----> tau
     0         T1               t-T2       t
```

---

#### Solved Example 2.2: Analytical Convolution of Rectangular Pulses
Compute $y(t) = x(t) * h(t)$, where $x(t) = u(t) - u(t - 2)$ and $h(t) = u(t) - u(t - 1)$.

```
   x(t)                                h(t)
   1 |+-------+                        1 |+---+
     |        |                          |    |
   --+--------+----> t                 --+----+----> t
     0        2                          0    1
```

**Solution:**
Both signals are causal rectangular pulses:
* $x(\tau) = 1$ for $0 \le \tau \le 2$, and zero elsewhere.
* $h(t - \tau) = 1$ for $0 \le t - \tau \le 1 \implies t - 1 \le \tau \le t$.

We analyze the overlap intervals across different ranges of $t$:

* **Case 1: $t < 0$**
  No overlap between $x(\tau)$ and $h(t - \tau)$.

$$y(t) = 0$$

* **Case 2: $0 \le t < 1$**
  Overlap occurs for $\tau \in [0, t]$.

$$y(t) = \int_{0}^{t} (1)(1) \, d\tau = t$$

* **Case 3: $1 \le t < 2$**
  Full pulse $h(t - \tau)$ is inside $x(\tau)$. Overlap occurs for $\tau \in [t - 1, t]$.

$$y(t) = \int_{t - 1}^{t} (1)(1) \, d\tau = t - (t - 1) = 1$$

* **Case 4: $2 \le t < 3$**
  Trailing overlap for $\tau \in [t - 1, 2]$.

$$y(t) = \int_{t - 1}^{2} (1)(1) \, d\tau = 2 - (t - 1) = 3 - t$$

* **Case 5: $t \ge 3$**
  No overlap left.

$$y(t) = 0$$

#### Final Piecewise Expression:
$$y(t) = \begin{cases} 
0, & t < 0 \\ 
t, & 0 \le t < 1 \\ 
1, & 1 \le t < 2 \\ 
3 - t, & 2 \le t < 3 \\ 
0, & t \ge 3 
\end{cases}$$

This forms a trapezoidal signal starting at $t=0$, reaching peak $1$ at $t=1$, holding until $t=2$, and falling to $0$ at $t=3$.

---

### 2.4 Discrete-Time Convolution Sum

The discrete-time convolution sum of $x[n]$ and $h[n]$ is:

$$y[n] = x[n] * h[n] \triangleq \sum_{k=-\infty}^{\infty} x[k] h[n - k]$$

#### Analytical Bounds for Finite Duration Signals
If $x[n]$ is non-zero over $N_1 \le n \le N_2$ (length $L_x = N_2 - N_1 + 1$) and $h[n]$ is non-zero over $M_1 \le n \le M_2$ (length $L_h = M_2 - M_1 + 1$), then $y[n]$ is non-zero over:

$$N_1 + M_1 \le n \le N_2 + M_2$$

The total length of the convoluted output signal is $L_y = L_x + L_h - 1$.

---

#### Solved Example 2.3: Discrete Convolution by Tabular Method
Let $x[n] = \{ \underset{\uparrow}{1}, 2, 3 \}$ (where $\uparrow$ denotes $n=0$) and $h[n] = \{ \underset{\uparrow}{2}, 1, 4 \}$. Compute $y[n] = x[n] * h[n]$.

**Solution:**
Signal durations:
* $x[n]$ starts at $n=0$, length $L_x = 3$.
* $h[n]$ starts at $n=0$, length $L_h = 3$.
* Output $y[n]$ starts at $n = 0 + 0 = 0$, length $L_y = 3 + 3 - 1 = 5$ (ends at $n=4$).

Construct the Polynomial / Tabular Matrix:

| $x[k] \backslash h[n-k]$ | $h[0]=2$ | $h[1]=1$ | $h[2]=4$ |
| :--- | :--- | :--- | :--- |
| **$x[0]=1$** | **2** ($n=0$) | **1** ($n=1$) | **4** ($n=2$) |
| **$x[1]=2$** | **4** ($n=1$) | **2** ($n=2$) | **8** ($n=3$) |
| **$x[2]=3$** | **6** ($n=2$) | **3** ($n=3$) | **12** ($n=4$) |

Summing along diagonals of constant index $n$:
* $y[0] = 2$
* $y[1] = 1 + 4 = 5$
* $y[2] = 4 + 2 + 6 = 12$
* $y[3] = 8 + 3 = 11$
* $y[4] = 12$

$$y[n] = \{ \underset{\uparrow}{2}, 5, 12, 11, 12 \}$$

---

### 2.5 Interconnection and Algebraic Properties of LTI Systems

Convolution is an algebraic operation with key properties governing system interconnections:

1. **Commutative Property:**

$$x(t) * h(t) = h(t) * x(t)$$

2. **Associative Property (Cascade Connection):**

$$x(t) * [h_1(t) * h_2(t)] = [x(t) * h_1(t)] * h_2(t)$$

```
   Parallel Connection:               Cascade Connection:
          +--->[ h1(t) ]---+                 +---------+     +---------+
          |                |                 |  h1(t)  |---->|  h2(t)  |----> y(t)
   x(t) --+                +--(+)--> y(t)    +---------+     +---------+
          |                |               Equivalent: h_eq(t) = h1(t) * h2(t)
          +--->[ h2(t) ]---+
   Equivalent: h_eq(t) = h1(t) + h2(t)
```

3. **Distributive Property (Parallel Connection):**

$$x(t) * [h_1(t) + h_2(t)] = x(t) * h_1(t) + x(t) * h_2(t)$$

4. **LTI Causality Condition:**
   An LTI system is causal **if and only if** its impulse response satisfies:

$$h(t) = 0 \quad \forall t < 0 \quad \text{(or } h[n] = 0 \quad \forall n < 0\text{)}$$

5. **LTI BIBO Stability Condition:**
   An LTI system is BIBO stable **if and only if** its impulse response is absolutely integrable (or absolutely summable):

$$\int_{-\infty}^{\infty} |h(t)| \, dt < \infty \quad \text{and} \quad \sum_{n=-\infty}^{\infty} |h[n]| < \infty$$

---

## Module 3: Continuous-Time & Discrete-Time Fourier Series

### 3.1 Continuous-Time Fourier Series (CTFS) Formulations

Any periodic signal $x(t)$ with fundamental period $T_0$ (and fundamental frequency $\omega_0 = 2\pi/T_0$) can be synthesized via harmonically related complex exponentials.

#### 1. Complex Exponential Fourier Series (Standard Form)
$$x(t) = \sum_{k=-\infty}^{\infty} a_k e^{j k \omega_0 t}$$

$$a_k = \frac{1}{T_0} \int_{T_0} x(t) e^{-j k \omega_0 t} \, dt$$

where $\int_{T_0}$ denotes integration over any single period of duration $T_0$ (e.g., $[0, T_0]$ or $[-T_0/2, T_0/2]$).

#### 2. Trigonometric Fourier Series
$$x(t) = a_0 + \sum_{k=1}^{\infty} \left[ A_k \cos(k \omega_0 t) + B_k \sin(k \omega_0 t) \right]$$

$$a_0 = \frac{1}{T_0} \int_{T_0} x(t) \, dt \quad \text{(DC component)}$$

$$A_k = \frac{2}{T_0} \int_{T_0} x(t) \cos(k \omega_0 t) \, dt$$

$$B_k = \frac{2}{T_0} \int_{T_0} x(t) \sin(k \omega_0 t) \, dt$$

#### Inter-Conversion Relationships
$$a_k = \begin{cases} 
a_0, & k = 0 \\ 
\frac{A_k - j B_k}{2}, & k > 0 \\ 
\frac{A_{-k} + j B_{-k}}{2}, & k < 0 
\end{cases}$$

$$A_k = 2 \operatorname{Re}\{a_k\} = a_k + a_{-k}, \quad B_k = -2 \operatorname{Im}\{a_k\} = j(a_k - a_{-k})$$

---

### 3.2 Dirichlet Conditions, Convergence, and Gibbs Phenomenon

The Fourier series representation of a periodic signal $x(t)$ equals $x(t)$ almost everywhere if $x(t)$ satisfies the **Dirichlet Conditions**:

1. **Condition 1 (Absolute Integrability):** $x(t)$ is absolutely integrable over any single period:

$$\int_{T_0} |x(t)| \, dt < \infty$$

2. **Condition 2 (Bounded Variation):** $x(t)$ has a finite number of local maxima and minima within any single period.
3. **Condition 3 (Finite Discontinuities):** $x(t)$ has a finite number of discontinuities within any single period, and each discontinuity is finite.

#### Convergence Behavior at Discontinuities
If $x(t)$ has a step jump discontinuity at $t = t_0$, the Fourier series converges to the midpoint of the left- and right-hand limits:

$$x_{\text{FS}}(t_0) = \frac{x(t_0^+) + x(t_0^-)}{2}$$

#### Gibbs Phenomenon
Truncating a Fourier series to $N$ terms near a jump discontinuity produces high-frequency ripples. As $N \to \infty$, the frequency of ripples increases and their spatial extent shrinks towards the jump point, but the **peak overshoot amplitude remains fixed at approximately $8.95\%$ (approx 9%)** of the jump height.

---

#### Solved Example 3.1: CTFS Coefficient Calculation of a Square Wave
Calculate the complex exponential Fourier series coefficients $a_k$ for a periodic symmetric square wave $x(t)$ of period $T_0$ defined over $[-T_0/2, T_0/2]$ by:

$$x(t) = \begin{cases} 1, & |t| < T_1 \\ 0, & T_1 < |t| < T_0/2 \end{cases}$$

**Solution:**
For $k = 0$:

$$a_0 = \frac{1}{T_0} \int_{-T_1}^{T_1} (1) \, dt = \frac{2 T_1}{T_0}$$

For $k \neq 0$:

$$a_k = \frac{1}{T_0} \int_{-T_1}^{T_1} e^{-j k \omega_0 t} \, dt = \frac{1}{T_0} \left[ \frac{e^{-j k \omega_0 t}}{-j k \omega_0} \right]_{-T_1}^{T_1}$$

$$a_k = \frac{1}{T_0 k \omega_0} \left( \frac{e^{j k \omega_0 T_1} - e^{-j k \omega_0 T_1}}{2j} \cdot 2 \right) = \frac{2}{T_0 k \omega_0} \sin(k \omega_0 T_1)$$

Since $\omega_0 = 2\pi / T_0$:

$$a_k = \frac{\sin(k \omega_0 T_1)}{k \pi} = \frac{2 T_1}{T_0} \operatorname{sinc}\left( \frac{k \omega_0 T_1}{\pi} \right)$$

This represents a discrete sampling of a continuous $\operatorname{sinc}$ function envelope.

---

### 3.3 Discrete-Time Fourier Series (DTFS)

Because discrete exponentials $e^{j k (2\pi / N) n}$ are periodic in $k$ with period $N$, the Discrete-Time Fourier Series requires **only $N$ unique terms**.

#### Analysis and Synthesis Equations
* **Synthesis Equation:**

$$x[n] = \sum_{k=\langle N \rangle} a_k e^{j k (2\pi / N) n}$$

* **Analysis Equation:**

$$a_k = \frac{1}{N} \sum_{n=\langle N \rangle} x[n] e^{-j k (2\pi / N) n}$$

where $\sum_{k=\langle N \rangle}$ denotes summation over any $N$ consecutive integer indices of $k$.

---

### 3.4 Parseval's Theorem for Fourier Series

Parseval's relation states that the average power of a periodic signal equals the sum of the average powers of its individual harmonic components.

#### Continuous-Time Form:
$$P_\infty = \frac{1}{T_0} \int_{T_0} |x(t)|^2 \, dt = \sum_{k=-\infty}^{\infty} |a_k|^2$$

#### Discrete-Time Form:
$$P_\infty = \frac{1}{N} \sum_{n=\langle N \rangle} |x[n]|^2 = \sum_{k=\langle N \rangle} |a_k|^2$$

---

### 3.5 LTI System Response to Harmonic Eigenfunctions

Complex exponentials $e^{s t}$ are **eigenfunctions** of LTI systems.

If input $x(t) = e^{j \omega t}$ is applied to an LTI system with impulse response $h(t)$:

$$y(t) = h(t) * e^{j \omega t} = \int_{-\infty}^{\infty} h(\tau) e^{j \omega (t - \tau)} d\tau = \left( \int_{-\infty}^{\infty} h(\tau) e^{-j \omega \tau} d\tau \right) e^{j \omega t}$$

$$y(t) = H(j\omega) e^{j \omega t}$$

where $H(j\omega) \triangleq \int_{-\infty}^{\infty} h(t) e^{-j\omega t} dt$ is the system's **Frequency Response** eigenvalue.

#### Response to Periodic Signals
If input $x(t) = \sum_{k=-\infty}^{\infty} a_k e^{j k \omega_0 t}$, then by linearity:

$$y(t) = \sum_{k=-\infty}^{\infty} a_k H(j k \omega_0) e^{j k \omega_0 t}$$

The output FS coefficients $b_k$ are simply scaled versions of the input coefficients:

$$b_k = a_k H(j k \omega_0)$$

---

## Module 4: Continuous-Time Fourier Transform (CTFT)

### 4.1 Development of CTFT from Fourier Series Limit

As the fundamental period $T_0 \to \infty$, a periodic signal becomes a single aperiodic pulse. Harmonic lines become infinitely dense ($\Delta \omega = \omega_0 \to d\omega$), transforming discrete FS coefficients into a continuous spectral density function $X(j\omega)$.

#### Forward CTFT Analysis Equation
$$\mathcal{F}\{x(t)\} = X(j\omega) \triangleq \int_{-\infty}^{\infty} x(t) e^{-j \omega t} \, dt$$

#### Inverse CTFT Synthesis Equation
$$\mathcal{F}^{-1}\{X(j\omega)\} = x(t) \triangleq \frac{1}{2\pi} \int_{-\infty}^{\infty} X(j\omega) e^{j \omega t} \, d\omega$$

---

### 4.2 CTFT Transform Pairs of Fundamental Signals

| Signal Description | Time Domain $x(t)$ | Frequency Domain $X(j\omega)$ |
| :--- | :--- | :--- |
| **Dirac Delta** | $\delta(t)$ | $1$ |
| **DC Constant** | $1$ | $2\pi \delta(\omega)$ |
| **Shifted Impulse** | $\delta(t - t_0)$ | $e^{-j \omega t_0}$ |
| **Unit Step Function** | $u(t)$ | $\frac{1}{j\omega} + \pi \delta(\omega)$ |
| **Causal Exponential** | $e^{-at} u(t) \quad (a > 0)$ | $\frac{1}{a + j\omega}$ |
| **Two-Sided Exponential**| $e^{-a |t|} \quad (a > 0)$ | $\frac{2a}{a^2 + \omega^2}$ |
| **Rectangular Pulse** | $\operatorname{rect}\left(\frac{t}{T}\right)$ | $T \operatorname{sinc}\left(\frac{\omega T}{2\pi}\right)$ |
| **Sinc Signal** | $\frac{W}{\pi} \operatorname{sinc}\left(\frac{W t}{\pi}\right)$ | $\operatorname{rect}\left(\frac{\omega}{2W}\right)$ |
| **Cosusoid** | $\cos(\omega_0 t)$ | $\pi [\delta(\omega - \omega_0) + \delta(\omega + \omega_0)]$ |
| **Sinusoid** | $\sin(\omega_0 t)$ | $\frac{\pi}{j} [\delta(\omega - \omega_0) - \delta(\omega + \omega_0)]$ |

---

### 4.3 Operational Properties of the CTFT

Let $x(t) \stackrel{\mathcal{F}}{\longleftrightarrow} X(j\omega)$ and $y(t) \stackrel{\mathcal{F}}{\longleftrightarrow} Y(j\omega)$.

1. **Linearity:**

$$a x(t) + b y(t) \stackrel{\mathcal{F}}{\longleftrightarrow} a X(j\omega) + b Y(j\omega)$$

2. **Time Shifting:**

$$x(t - t_0) \stackrel{\mathcal{F}}{\longleftrightarrow} e^{-j \omega t_0} X(j\omega)$$

3. **Frequency Shifting (Modulation):**

$$e^{j \omega_0 t} x(t) \stackrel{\mathcal{F}}{\longleftrightarrow} X(j(\omega - \omega_0))$$

4. **Time and Frequency Scaling:**

$$x(a t) \stackrel{\mathcal{F}}{\longleftrightarrow} \frac{1}{|a|} X\left( j \frac{\omega}{a} \right) \quad (a \neq 0, a \in \mathbb{R})$$

5. **Duality Property:**
   If $x(t) \stackrel{\mathcal{F}}{\longleftrightarrow} X(j\omega)$, then:

$$X(j t) \stackrel{\mathcal{F}}{\longleftrightarrow} 2\pi x(-\omega)$$

6. **Differentiation in Time Domain:**

$$\frac{d^n x(t)}{d t^n} \stackrel{\mathcal{F}}{\longleftrightarrow} (j \omega)^n X(j\omega)$$

7. **Integration in Time Domain:**

$$\int_{-\infty}^{t} x(\tau) \, d\tau \stackrel{\mathcal{F}}{\longleftrightarrow} \frac{X(j\omega)}{j \omega} + \pi X(j0) \delta(\omega)$$

8. **Convolution Theorem:**

$$x(t) * y(t) \stackrel{\mathcal{F}}{\longleftrightarrow} X(j\omega) \cdot Y(j\omega)$$

9. **Modulation / Multiplication Theorem:**

$$x(t) \cdot y(t) \stackrel{\mathcal{F}}{\longleftrightarrow} \frac{1}{2\pi} [X(j\omega) * Y(j\omega)]$$

10. **Parseval's Energy Relation:**

$$E_\infty = \int_{-\infty}^{\infty} |x(t)|^2 \, dt = \frac{1}{2\pi} \int_{-\infty}^{\infty} |X(j\omega)|^2 \, d\omega$$

---

#### Solved Example 4.1: Differential Equation Analysis via CTFT
An LTI system is governed by the differential equation:

$$\frac{d^2 y(t)}{d t^2} + 5 \frac{d y(t)}{d t} + 6 y(t) = x(t)$$

1. Determine the frequency response $H(j\omega)$.
2. Determine the impulse response $h(t)$.
3. Find output $y(t)$ for input $x(t) = e^{-t} u(t)$.

**Solution:**
1. Take CTFT of both sides using differentiation property:

$$(j\omega)^2 Y(j\omega) + 5 (j\omega) Y(j\omega) + 6 Y(j\omega) = X(j\omega)$$

$$Y(j\omega) \left[ -\omega^2 + 5j\omega + 6 \right] = X(j\omega)$$

$$H(j\omega) = \frac{Y(j\omega)}{X(j\omega)} = \frac{1}{(j\omega)^2 + 5(j\omega) + 6} = \frac{1}{(j\omega + 2)(j\omega + 3)}$$

2. Compute $h(t) = \mathcal{F}^{-1}\{H(j\omega)\}$ via Partial Fractions:

$$H(j\omega) = \frac{1}{j\omega + 2} - \frac{1}{j\omega + 3}$$

Taking inverse CTFT:

$$h(t) = \left( e^{-2t} - e^{-3t} \right) u(t)$$

3. For input $x(t) = e^{-t} u(t) \implies X(j\omega) = \frac{1}{j\omega + 1}$:

$$Y(j\omega) = X(j\omega) H(j\omega) = \frac{1}{(j\omega + 1)(j\omega + 2)(j\omega + 3)}$$

Perform Partial Fraction Expansion:

$$Y(j\omega) = \frac{A}{j\omega + 1} + \frac{B}{j\omega + 2} + \frac{C}{j\omega + 3}$$

* $A = \left. \frac{1}{(j\omega + 2)(j\omega + 3)} \right|_{j\omega = -1} = \frac{1}{(1)(2)} = \frac{1}{2}$
* $B = \left. \frac{1}{(j\omega + 1)(j\omega + 3)} \right|_{j\omega = -2} = \frac{1}{(-1)(1)} = -1$
* $C = \left. \frac{1}{(j\omega + 1)(j\omega + 2)} \right|_{j\omega = -3} = \frac{1}{(-2)(-1)} = \frac{1}{2}$

$$Y(j\omega) = \frac{1/2}{j\omega + 1} - \frac{1}{j\omega + 2} + \frac{1/2}{j\omega + 3}$$

Inverse CTFT yields:

$$y(t) = \left( \frac{1}{2} e^{-t} - e^{-2t} + \frac{1}{2} e^{-3t} \right) u(t)$$

---

## Module 5: Discrete-Time Fourier Transform (DTFT) & Frequency Response

### 5.1 Formulation and Periodicity of DTFT

The Discrete-Time Fourier Transform maps a discrete sequence $x[n]$ to a continuous function of frequency $\omega$.

#### Forward DTFT Analysis Equation
$$X(e^{j\omega}) \triangleq \sum_{n=-\infty}^{\infty} x[n] e^{-j \omega n}$$

#### Inverse DTFT Synthesis Equation
$$x[n] \triangleq \frac{1}{2\pi} \int_{-\pi}^{\pi} X(e^{j\omega}) e^{j \omega n} \, d\omega$$

#### Periodic Nature of DTFT Spectrum
Because $e^{-j (\omega + 2\pi) n} = e^{-j \omega n}$ for all integer $n$:

$$X(e^{j(\omega + 2\pi)}) = X(e^{j\omega})$$

The spectrum $X(e^{j\omega})$ is **always strictly periodic in $\omega$ with period $2\pi$**.

---

### 5.2 Operational Properties of DTFT

Let $x[n] \stackrel{\mathcal{DTFT}}{\longleftrightarrow} X(e^{j\omega})$ and $y[n] \stackrel{\mathcal{DTFT}}{\longleftrightarrow} Y(e^{j\omega})$.

1. **Linearity:** $a x[n] + b y[n] \longleftrightarrow a X(e^{j\omega}) + b Y(e^{j\omega})$
2. **Time Shifting:** $x[n - n_0] \longleftrightarrow e^{-j \omega n_0} X(e^{j\omega})$
3. **Frequency Shifting:** $e^{j \omega_0 n} x[n] \longleftrightarrow X(e^{j(\omega - \omega_0)})$
4. **Time Reversal:** $x[-n] \longleftrightarrow X(e^{-j\omega})$
5. **Frequency Differentiation:** $n x[n] \longleftrightarrow j \frac{d X(e^{j\omega})}{d\omega}$
6. **Convolution Theorem:** $x[n] * y[n] \longleftrightarrow X(e^{j\omega}) \cdot Y(e^{j\omega})$
7. **Modulation Theorem:** $x[n] \cdot y[n] \longleftrightarrow \frac{1}{2\pi} \int_{-\pi}^{\pi} X(e^{j\theta}) Y(e^{j(\omega - \theta)}) d\theta$
8. **Parseval's Relation:** $\sum_{n=-\infty}^{\infty} |x[n]|^2 = \frac{1}{2\pi} \int_{-\pi}^{\pi} |X(e^{j\omega})|^2 d\omega$

---

### 5.3 LTI System Analysis via Difference Equations

A causal DT LTI system is described by a linear constant-coefficient difference equation:

$$\sum_{k=0}^{N} a_k y[n - k] = \sum_{m=0}^{M} b_m x[n - m]$$

Taking DTFT on both sides:

$$\sum_{k=0}^{N} a_k e^{-j \omega k} Y(e^{j\omega}) = \sum_{m=0}^{M} b_m e^{-j \omega m} X(e^{j\omega})$$

$$H(e^{j\omega}) = \frac{Y(e^{j\omega})}{X(e^{j\omega})} = \frac{\sum_{m=0}^{M} b_m e^{-j \omega m}}{\sum_{k=0}^{N} a_k e^{-j \omega k}}$$

---

### 5.4 Ideal and Practical Filters in CT and DT Domains

Filters pass desired frequency components and attenuate undesired ones.

#### Ideal Frequency-Selective Filters
1. **Ideal Low-Pass Filter (LPF):** Passband $|\omega| \le \omega_c$, Stopband $|\omega| > \omega_c$.

$$H_{\text{LPF}}(j\omega) = \begin{cases} 1, & |\omega| \le \omega_c \\ 0, & |\omega| > \omega_c \end{cases} \implies h(t) = \frac{\omega_c}{\pi} \operatorname{sinc}\left( \frac{\omega_c t}{\pi} \right)$$

> Non-causal ($h(t) \neq 0$ for $t<0$) and non-realizable in real-time hardware.

```
       Ideal LPF Response |H(j w)|
             +---------------+
             |               |
             |               |
  -----------+---------------+-----------+----> w
           -w_c              w_c
```

2. **Linear Phase Condition:**
   To avoid phase distortion, a practical filter must maintain a linear phase characteristic over its passband:

$$\angle H(j\omega) = -\alpha \omega \implies t_g(\omega) \triangleq -\frac{d \angle H(j\omega)}{d\omega} = \alpha \quad \text{(Constant Group Delay)}$$

---

## Module 6: Laplace Transform & System Stability

### 6.1 Bilateral and Unilateral Laplace Transforms

The Laplace Transform extends Fourier analysis to unstable and exponentially growing signals by introducing a complex attenuation factor $e^{-\sigma t}$.

#### Bilateral Laplace Transform
$$X(s) \triangleq \mathcal{L}\{x(t)\} = \int_{-\infty}^{\infty} x(t) e^{-s t} \, dt \quad (s = \sigma + j\omega \in \mathbb{C})$$

#### Unilateral Laplace Transform (Ideal for Initial Value Problems)
$$\mathcal{L}_u\{x(t)\} = \int_{0^-}^{\infty} x(t) e^{-s t} \, dt$$

---

### 6.2 Region of Convergence (ROC) Properties and Analysis

The **Region of Convergence (ROC)** consists of all values of $s = \sigma + j\omega$ in the complex plane for which the Laplace integral converges absolutely: $\int |x(t) e^{-\sigma t}| dt < \infty$.

#### The 8 Fundamental Properties of ROC:
1. **Strip Geometry:** The ROC consists of vertical strips parallel to the $j\omega$-axis in the $s$-plane.
2. **Poles Exclusion:** The ROC cannot contain any poles of $X(s)$.
3. **Finite Duration Signal:** If $x(t)$ is finite duration and absolutely integrable, the ROC is the entire $s$-plane, except possibly $s = 0$ or $s = \infty$.
4. **Right-Sided Signal:** If $x(t)$ is right-sided ($x(t) = 0$ for $t < t_1$), the ROC extends strictly to the right of the rightmost pole: $\operatorname{Re}\{s\} > \sigma_{\max}$.
5. **Left-Sided Signal:** If $x(t)$ is left-sided ($x(t) = 0$ for $t > t_2$), the ROC extends strictly to the left of the leftmost pole: $\operatorname{Re}\{s\} < \sigma_{\min}$.
6. **Two-Sided Signal:** If $x(t)$ is two-sided, the ROC is a vertical strip bounded by two poles: $\sigma_1 < \operatorname{Re}\{s\} < \sigma_2$.
7. **Causal System:** An LTI system is causal **if and only if** its ROC is a right-half plane extending to the right of the pole with the largest real part.
8. **BIBO Stable System:** An LTI system is BIBO stable **if and only if** its ROC includes the $j\omega$-axis ($\operatorname{Re}\{s\} = 0$).

```
 Right-Sided Signal ROC             Left-Sided Signal ROC             Two-Sided Signal ROC
      jw                                 jw                                jw
       |    / / /                         | / / /                           |  / / |
       |   / / /                          |/ / /                            | / /  |
  -----+--x/ / /---> s               -----+x/ / /----> s               -----+x/ / x+---> s
       |  | / /                           | | / /                           | | /  |
       |  |/ / /                          | |/ / /                          | |/   |
     pole Re{s} > s0                    pole Re{s} < s0                    s1 < Re{s} < s2
```

---

### 6.3 Pole-Zero Maps and Transfer Function $H(s)$

For a system governed by an $N^{\text{th}}$ order LTI differential equation:

$$H(s) = \frac{Y(s)}{X(s)} = \frac{B(s)}{A(s)} = K \frac{\prod_{k=1}^{M} (s - z_k)}{\prod_{i=1}^{N} (s - p_i)}$$

* **Zeros ($z_k$):** Roots of numerator $B(s) = 0$. Represented by 'O' on the $s$-plane.
* **Poles ($p_i$):** Roots of denominator $A(s) = 0$. Represented by 'X' on the $s$-plane.

---

#### Solved Example 6.1: ROC Identification and Inverse Laplace Transform
Given the algebraic expression $X(s) = \frac{1}{(s + 1)(s + 3)}$, find all possible signals $x(t)$ and their corresponding ROCs.

**Solution:**
Poles are located at $p_1 = -1$ and $p_2 = -3$.
Perform Partial Fraction Expansion:

$$X(s) = \frac{1/2}{s + 1} - \frac{1/2}{s + 3}$$

There are three distinct valid ROC configurations:

1. **ROC 1: $\operatorname{Re}\{s\} > -1$ (Right-sided / Causal)**
   Both terms correspond to causal right-sided signals $e^{-at} u(t)$:

$$x_1(t) = \left( \frac{1}{2} e^{-t} - \frac{1}{2} e^{-3t} \right) u(t)$$

   *Includes $j\omega$-axis ($\operatorname{Re}\{s\} = 0 \in \text{ROC}_1$), so $x_1(t)$ is **stable**.*

2. **ROC 2: $\operatorname{Re}\{s\} < -3$ (Left-sided / Anti-causal)**
   Both terms correspond to left-sided signals $-e^{-at} u(-t)$:

$$x_2(t) = \left( -\frac{1}{2} e^{-t} + \frac{1}{2} e^{-3t} \right) u(-t)$$

   *Does not include $j\omega$-axis, so $x_2(t)$ is **unstable**.*

3. **ROC 3: $-3 < \operatorname{Re}\{s\} < -1$ (Two-sided)**
   Term $(s+1)$ is left-sided; term $(s+3)$ is right-sided:

$$x_3(t) = -\frac{1}{2} e^{-t} u(-t) - \frac{1}{2} e^{-3t} u(t)$$

   *Does not include $j\omega$-axis, so $x_3(t)$ is **unstable**.*

---

### 6.4 BIBO Stability and Causality Criteria in the $s$-Domain

For a rational system transfer function $H(s)$:

#### Causal & Stable System Criterion
A causal LTI system is BIBO stable **if and only if all poles of $H(s)$ lie strictly in the open Left-Half of the $s$-plane (LHP)**:

$$\operatorname{Re}\{p_i\} < 0 \quad \forall i = 1, 2, \dots, N$$

If any pole lies in the Right-Half Plane (RHP) or repeated poles lie on the $j\omega$-axis, the causal system is **unstable**.

```
                       jw (Imaginary Axis)
                        |
        STABLE          |         UNSTABLE
        REGION          |          REGION
                        |
         x (Pole)       |          x (Pole)
                        |
    ----+---------------+---------------+-----> Re (Real Axis)
                        |
         x (Pole)       |
                        |
```

---

### 6.5 Relationship Between Laplace Transform and CTFT

The Laplace Transform evaluated along the imaginary axis $s = j\omega$ equals the CTFT:

$$X(j\omega) = \left. X(s) \right|_{s = j\omega}$$

> **CRITICAL CONDITION:** This relationship holds **if and only if** the Region of Convergence (ROC) of $X(s)$ strictly contains the imaginary axis ($\operatorname{Re}\{s\} = 0$). If the ROC does not include $j\omega$, $X(j\omega)$ cannot be obtained by simple substitution $s = j\omega$.

---

### 6.6 Inverse Laplace Transform via Partial Fraction Expansion

For $X(s) = \frac{N(s)}{D(s)}$ with $\operatorname{deg}(N) < \operatorname{deg}(D)$:

1. **Distinct Real Poles:** $X(s) = \sum \frac{A_i}{s - p_i} \implies A_i = \left. (s - p_i) X(s) \right|_{s = p_i}$
2. **Repeated Poles:** $\frac{B}{(s - p)^m} \implies c_k = \frac{1}{(m-k)!} \left. \frac{d^{m-k}}{ds^{m-k}} \left[ (s - p)^m X(s) \right] \right|_{s = p}$
3. **Complex Conjugate Poles:** $p_{1,2} = -\alpha \pm j \beta \implies \frac{A s + B}{(s + \alpha)^2 + \beta^2}$
   Inverse transforms into damped sinusoidal waveforms $e^{-\alpha t} \cos(\beta t)$ and $e^{-\alpha t} \sin(\beta t)$.

---
*End of Student Lecture Notes - EC1521: Signals and Systems for Electrical Engineers*
