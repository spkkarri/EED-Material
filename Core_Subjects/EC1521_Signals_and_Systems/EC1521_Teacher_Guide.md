# EC1521: Signals and Systems for Electrical Engineers
## Comprehensive Teacher's Guide & Pedagogical Manual

---

## Course Overview & Syllabus Map

### Administrative & Academic Overview
* **Course Code:** EC1521
* **Course Title:** Signals and Systems for Electrical Engineers
* **Credit Structure:** 4 Credits (3 Hours Lecture + 1 Hour Tutorial per week)
* **Target Audience:** Sophomore / Junior Undergraduate Students in Electrical Engineering, Electronics Engineering, and Computer Engineering.
* **Prerequisites:** Differential Equations, Multivariable Calculus, Linear Algebra, and Electric Circuit Analysis.

### Course Learning Objectives (CLOs)
1. **CLO-1:** Mathematically analyze and classify continuous-time and discrete-time signals and systems according to fundamental properties.
2. **CLO-2:** Compute convolution integrals and convolution sums to evaluate time-domain outputs of Linear Time-Invariant (LTI) systems.
3. **CLO-3:** Derive and interpret Continuous-Time Fourier Series (CTFS), Discrete-Time Fourier Series (DTFS), and Continuous-Time Fourier Transforms (CTFT) for spectral analysis.
4. **CLO-4:** Apply Discrete-Time Fourier Transforms (DTFT) and Laplace Transforms to evaluate system frequency responses, transfer functions, and pole-zero stability.
5. **CLO-5:** Formulate differential and difference equations to model electrical circuits and active filter topologies.

---

## 30-Lecture Comprehensive Instructional Plan

### Module 1: Signal & System Foundations (Lectures 1–6)

#### Lecture 1: Introduction to Signals and Independent Variable Transformations
* **Pedagogical Objective:** Define CT/DT signals; master time-shifting, time-reversal, and time-scaling operations.
* **Blackboard Plan:**
  - Board 1: Definitions of $x(t)$ and $x[n]$. Physical EE examples (voltage $v(t)$, audio discrete samples).
  - Board 2: Operations on $x(t) \to x(at - b)$. Sequence order: shift first ($t \to t - b$), then scale ($t \to a t$), OR factorize $x(a(t - b/a))$.
  - Board 3: Worked comparison of $x(2t + 3)$ vs $x(-t/2 + 1)$.
* **Socratic Discussion Question:** "Why does $x(2t)$ compress the waveform in time, while $x(t/2)$ expands it?"
* **In-Class Quick Check Problem:** Given $x(t)$ non-zero for $0 \le t \le 4$, find non-zero duration of $y(t) = x(3 - 2t)$.
  - *Solution:* $0 \le 3 - 2t \le 4 \implies -3 \le -2t \le 1 \implies -0.5 \le t \le 1.5$. Duration = 2 seconds.

#### Lecture 2: Signal Energy, Average Power, and Signal Classification
* **Pedagogical Objective:** Formulate mathematical bounds for signal energy ($E_\infty$) and average power ($P_\infty$).
* **Blackboard Plan:**
  - Board 1: Energy $E_\infty = \int_{-\infty}^{\infty} |x(t)|^2 dt$ vs Power $P_\infty = \lim_{T\to\infty} \frac{1}{T}\int_{-T/2}^{T/2} |x(t)|^2 dt$.
  - Board 2: Proof that any bounded periodic signal has $E_\infty = \infty$ and finite $P_\infty > 0$.
  - Board 3: Taxonomy table of Energy vs Power vs Neither signals.
* **Socratic Discussion Question:** "Can a signal have finite non-zero energy and finite non-zero power simultaneously?"
* **In-Class Quick Check Problem:** Calculate energy and power of $x(t) = 5 \cos(100\pi t)$.
  - *Solution:* $x(t)$ is periodic $\implies E_\infty = \infty$. Power $P_\infty = \frac{A^2}{2} = \frac{5^2}{2} = 12.5\,\text{W}$.

#### Lecture 3: Periodicity Analysis in CT and DT Domains
* **Pedagogical Objective:** Prove periodicity criteria for continuous vs discrete sinusoids.
* **Blackboard Plan:**
  - Board 1: CT periodicity $x(t+T)=x(t)$ vs DT periodicity $x[n+N]=x[n]$.
  - Board 2: Derivation of DT frequency rationality condition $\frac{\omega_0}{2\pi} = \frac{k}{N} \in \mathbb{Q}$.
  - Board 3: Sum of periodic signals: rationality of period ratio $T_1/T_2$.
* **Socratic Discussion Question:** "Why is $\cos(3t)$ periodic in continuous-time, but $\cos(3n)$ is not periodic in discrete-time?"
* **In-Class Quick Check Problem:** Find fundamental period $N_0$ of $x[n] = e^{j (5\pi / 4) n}$.
  - *Solution:* $\frac{\omega_0}{2\pi} = \frac{5\pi/4}{2\pi} = \frac{5}{8} \implies N_0 = 8$ samples (with $k=5$).

#### Lecture 4: Even/Odd Signal Decomposition and Orthogonality
* **Pedagogical Objective:** Decompose arbitrary signals into even/odd parts and demonstrate orthogonality over symmetric intervals.
* **Blackboard Plan:**
  - Board 1: Derivation of $x_e(t) = \frac{x(t)+x(-t)}{2}$ and $x_o(t) = \frac{x(t)-x(-t)}{2}$.
  - Board 2: Graphical breakdown of step function $u(t) = \frac{1}{2} + \frac{1}{2} \operatorname{sgn}(t)$.
  - Board 3: Proof that $\int_{-T}^{T} x_e(t) x_o(t) dt = 0$.
* **Socratic Discussion Question:** "What is the even part of a purely odd signal?"
* **In-Class Quick Check Problem:** Find even part $x_e(t)$ of $x(t) = e^{-2t} u(t)$.
  - *Solution:* $x_e(t) = \frac{1}{2} e^{-2t} u(t) + \frac{1}{2} e^{2t} u(-t) = \frac{1}{2} e^{-2|t|}$.

#### Lecture 5: Singularity Functions: Impulse $\delta(t)$, Step $u(t)$, and Doublet $\delta'(t)$
* **Pedagogical Objective:** Rigorously treat generalized functions via sifting integral definitions.
* **Blackboard Plan:**
  - Board 1: Dirac delta as limit of pulse $p_\epsilon(t)$. Sifting property $\int x(t)\delta(t-t_0)dt = x(t_0)$.
  - Board 2: Product rule $x(t)\delta(t-t_0) = x(t_0)\delta(t-t_0)$ and scaling property $\delta(at) = \frac{1}{|a|}\delta(t)$.
  - Board 3: Unit step $u(t) = \int_{-\infty}^{t} \delta(\tau) d\tau$ and unit doublet $\delta'(t)$.
* **Socratic Discussion Question:** "What is the value of $\delta(0)$? Why is 'infinity' an incomplete answer?"
* **In-Class Quick Check Problem:** Evaluate $\int_{-\infty}^{\infty} (t^3 + 4) \delta(2t - 4) \, dt$.
  - *Solution:* $\delta(2t - 4) = \frac{1}{2} \delta(t - 2)$. Integral = $\frac{1}{2} (2^3 + 4) = \frac{12}{2} = 6$.

#### Lecture 6: System Interconnection & General System Properties
* **Pedagogical Objective:** Master formal verification of Linearity, Time-Invariance, Causality, Stability, and Memory.
* **Blackboard Plan:**
  - Board 1: Definitions of the 5 system properties.
  - Board 2: Step-by-step rigorous testing workflow.
  - Board 3: Complete counter-examples (e.g., $y(t) = x(t/2)$, $y(t) = \operatorname{Re}\{x(t)\}$, $y(t) = x(t) + 5$).
* **Socratic Discussion Question:** "Why does an initial non-zero charge on a capacitor make an otherwise linear circuit non-linear?"
* **In-Class Quick Check Problem:** Is $y[n] = 2 x[n] + 3$ linear?
  - *Solution:* Test zero-input response: $x[n]=0 \implies y[n]=3 \neq 0$. System is **Non-linear**.

---

### Module 2: LTI Systems & Convolution (Lectures 7–11)

#### Lecture 7: Continuous-Time Convolution Integral Foundation
* **Pedagogical Objective:** Derive convolution integral from sifting property and superposition principle.
* **Blackboard Plan:**
  - Board 1: Representation of input as continuous sum of impulses $x(t) = \int x(\tau)\delta(t-\tau)d\tau$.
  - Board 2: Applying LTI transformation operator $\mathcal{H}\{\cdot\} \to y(t) = \int x(\tau)h(t-\tau)d\tau$.
  - Board 3: Physical interpretation: superposition of time-shifted impulse responses weighted by input strength.
* **Socratic Discussion Question:** "How does convolution generalize matrix-vector multiplication for continuous signals?"
* **In-Class Quick Check Problem:** Compute $y(t) = e^{-at} u(t) * u(t)$ for $a > 0$.
  - *Solution:* $y(t) = \int_{0}^{t} e^{-a\tau} (1) d\tau = \frac{1 - e^{-at}}{a} u(t)$.

#### Lecture 8: Graphical Convolution & Piecewise Analytical Evaluation
* **Pedagogical Objective:** Master 5-step graphical convolution (Flip, Shift, Multiply, Integrate, Repeat).
* **Blackboard Plan:**
  - Board 1: Graphical flip and shift diagrams for overlapping pulses.
  - Board 2: Boundary case analysis (finding transition points of integration limits).
  - Board 3: Complete worked example: Convolution of rectangular pulse with triangular pulse.
* **Socratic Discussion Question:** "If $x(t)$ has duration $T_1$ and $h(t)$ has duration $T_2$, what is the exact duration of $y(t)$?"
* **In-Class Quick Check Problem:** $x(t) = u(t) - u(t-3)$ and $h(t) = u(t) - u(t-2)$. Find peak value of $y(t)$.
  - *Solution:* Trapezoid waveform. Peak occurs during full overlap for $2 \le t \le 3$, peak value = $2$.

#### Lecture 9: Discrete-Time Convolution Sum & Tabular Method
* **Pedagogical Objective:** Compute DT convolution $y[n] = \sum x[k]h[n-k]$ using analytical, sliding array, and tabular matrix methods.
* **Blackboard Plan:**
  - Board 1: Discrete convolution sum derivation.
  - Board 2: Tabular matrix approach for finite sequences.
  - Board 3: Analytical evaluation for infinite-duration sequences (e.g., $a^n u[n] * b^n u[n]$).
* **Socratic Discussion Question:** "How does discrete convolution relate to polynomial multiplication?"
* **In-Class Quick Check Problem:** Compute $y[n] = 2^n u[n] * u[n]$.
  - *Solution:* For $n \ge 0$: $y[n] = \sum_{k=0}^{n} 2^k = \frac{2^{n+1} - 1}{2 - 1} = (2^{n+1} - 1) u[n]$.

#### Lecture 10: Algebraic Properties of Convolution & LTI Interconnections
* **Pedagogical Objective:** Apply commutative, associative, and distributive properties to simplify block diagrams.
* **Blackboard Plan:**
  - Board 1: Commutativity $x*h = h*x$, Associativity $x*(h_1*h_2) = (x*h_1)*h_2$, Distributivity.
  - Board 2: Parallel block reduction $h_{eq} = h_1 + h_2$; Cascade block reduction $h_{eq} = h_1 * h_2$.
  - Board 3: Invertibility of LTI systems: $h(t) * h_i(t) = \delta(t)$.
* **Socratic Discussion Question:** "Does changing the order of cascaded LTI systems alter the overall input-output response?"
* **In-Class Quick Check Problem:** System 1 has $h_1(t) = \delta(t-1)$, System 2 has $h_2(t) = \delta(t-2)$. Find overall response to $x(t)$.
  - *Solution:* $h_{eq}(t) = \delta(t-1)*\delta(t-2) = \delta(t-3) \implies y(t) = x(t-3)$.

#### Lecture 11: LTI Stability and Causality Characterization in Time-Domain
* **Pedagogical Objective:** Formulate necessary and sufficient conditions for LTI causality and BIBO stability using $h(t)$ and $h[n]$.
* **Blackboard Plan:**
  - Board 1: Proof of LTI Causality condition: $h(t) = 0 \quad \forall t < 0$.
  - Board 2: Proof of LTI BIBO Stability condition: $\int_{-\infty}^{\infty} |h(t)| dt < \infty$.
  - Board 3: Analysis of step response $s(t) = \int_{-\infty}^{t} h(\tau) d\tau \implies h(t) = \frac{ds(t)}{dt}$.
* **Socratic Discussion Question:** "Can an unstable LTI system have a bounded output for a specific bounded input?"
* **In-Class Quick Check Problem:** Is the LTI system with $h[n] = u[n]$ BIBO stable?
  - *Solution:* $\sum_{n=-\infty}^{\infty} |h[n]| = \sum_{n=0}^{\infty} 1 = \infty$. System is **BIBO Unstable** (Integrator/Accumulator).

---

### Module 3: Fourier Series Representations (Lectures 12–16)

#### Lecture 12: Complex Exponential Continuous-Time Fourier Series (CTFS)
* **Pedagogical Objective:** Derive CTFS synthesis and analysis formulas using orthogonal basis functions $e^{j k \omega_0 t}$.
* **Blackboard Plan:**
  - Board 1: Concept of orthogonal vector expansion extended to signal spaces.
  - Board 2: Synthesis $x(t) = \sum a_k e^{j k \omega_0 t}$ and Analysis $a_k = \frac{1}{T_0} \int_{T_0} x(t) e^{-j k \omega_0 t} dt$.
  - Board 3: Spectral plots: Magnitude spectrum $|a_k|$ vs $k\omega_0$ and Phase spectrum $\angle a_k$ vs $k\omega_0$.
* **Socratic Discussion Question:** "Why are complex exponentials preferred over real sinusoids for LTI system analysis?"
* **In-Class Quick Check Problem:** Find $a_k$ for $x(t) = 3 + 2 \cos(2\pi t) - \sin(6\pi t)$.
  - *Solution:* $\omega_0 = 2\pi$. $x(t) = 3 + (e^{j2\pi t} + e^{-j2\pi t}) - \frac{1}{2j}(e^{j6\pi t} - e^{-j6\pi t})$.
    $a_0 = 3, a_1 = 1, a_{-1} = 1, a_3 = j/2, a_{-3} = -j/2$, all other $a_k = 0$.

#### Lecture 13: Trigonometric Fourier Series & Symmetry Properties
* **Pedagogical Objective:** Convert between complex exponential and trigonometric forms; utilize even/odd symmetries to simplify integration.
* **Blackboard Plan:**
  - Board 1: Trigonometric form $a_0 + \sum [A_k \cos(k\omega_0 t) + B_k \sin(k\omega_0 t)]$.
  - Board 2: Conversion formulas: $A_k = 2\operatorname{Re}\{a_k\}, B_k = -2\operatorname{Im}\{a_k\}$.
  - Board 3: Symmetry rules: Even $x(t) \implies B_k=0$; Odd $x(t) \implies A_k=0, a_0=0$; Half-wave symmetry $x(t - T_0/2) = -x(t) \implies a_k=0$ for even $k$.
* **Socratic Discussion Question:** "If a periodic signal is purely real and even, what can you say about its complex FS coefficients $a_k$?"
* **In-Class Quick Check Problem:** If $x(t)$ is real and odd, prove $a_k$ is purely imaginary and odd.
  - *Solution:* $a_k^* = \frac{1}{T_0} \int x(t) e^{j k \omega_0 t} dt = \frac{1}{T_0} \int (-x(-\tau)) e^{-j k \omega_0 \tau} d\tau = -a_k \implies a_k$ is imaginary.

#### Lecture 14: Dirichlet Conditions, Convergence, and Gibbs Phenomenon
* **Pedagogical Objective:** Analyze FS convergence at jump discontinuities and quantify the Gibbs 9% overshoot phenomenon.
* **Blackboard Plan:**
  - Board 1: Statement of Dirichlet conditions (Absolute integrability, bounded variation, finite jump points).
  - Board 2: Convergence at jump: $x_{\text{FS}}(t_0) = \frac{x(t_0^+) + x(t_0^-)}{2}$.
  - Board 3: Gibbs phenomenon illustration: ringing near edges, persistence of ~8.95% overshoot as $N\to\infty$.
* **Socratic Discussion Question:** "Why doesn't increasing the number of Fourier terms to infinity eliminate the peak overshoot near a jump?"
* **In-Class Quick Check Problem:** A square wave jumps from $-2\,\text{V}$ to $+6\,\text{V}$ at $t=0$. To what value does its Fourier series converge at $t=0$?
  - *Solution:* Midpoint = $\frac{-2 + 6}{2} = +2\,\text{V}$.

#### Lecture 15: Discrete-Time Fourier Series (DTFS)
* **Pedagogical Objective:** Formulate DTFS analysis/synthesis and prove $N$-periodicity of discrete coefficients $a_k$.
* **Blackboard Plan:**
  - Board 1: Finite harmonic basis set $\{e^{j k (2\pi/N) n}\}_{k=0}^{N-1}$.
  - Board 2: DTFS Synthesis $x[n] = \sum_{k=\langle N \rangle} a_k e^{j k (2\pi/N) n}$ and Analysis $a_k = \frac{1}{N} \sum_{n=\langle N \rangle} x[n] e^{-j k (2\pi/N) n}$.
  - Board 3: Proof of periodicity of $a_k$: $a_{k+N} = a_k$.
* **Socratic Discussion Question:** "Why does DTFS have a finite number of harmonics $N$, whereas CTFS has infinitely many harmonics?"
* **In-Class Quick Check Problem:** Compute $a_k$ for $x[n] = \cos\left(\frac{2\pi}{5} n\right)$.
  - *Solution:* $N=5$. $x[n] = \frac{1}{2} e^{j 1 (2\pi/5) n} + \frac{1}{2} e^{j 4 (2\pi/5) n} \implies a_1 = 1/2, a_4 = 1/2, a_0=a_2=a_3=0$.

#### Lecture 16: Parseval's Theorem & LTI System Filtering of Periodic Signals
* **Pedagogical Objective:** Calculate power distribution across spectrum; derive output response $y(t) = \sum a_k H(j k \omega_0) e^{j k \omega_0 t}$.
* **Blackboard Plan:**
  - Board 1: Parseval's identity $P_\infty = \frac{1}{T_0}\int |x(t)|^2 dt = \sum |a_k|^2$.
  - Board 2: Frequency response $H(j\omega)$ acting as eigenvalue multiplier on input harmonics.
  - Board 3: Harmonic filtering example: Ideal LPF removing high-frequency harmonics of a square wave.
* **Socratic Discussion Question:** "How do you select filter cutoff $\omega_c$ to preserve 95% of total signal power?"
* **In-Class Quick Check Problem:** Input $x(t) = 4 \cos(10t)$ passes through LTI system with $H(j\omega) = \frac{1}{j\omega + 10}$. Find output $y(t)$.
  - *Solution:* $\omega_0 = 10$. $H(j10) = \frac{1}{10 + j10} = \frac{1}{10\sqrt{2}} e^{-j \pi/4}$.
    $y(t) = 4 \cdot \frac{1}{10\sqrt{2}} \cos(10t - \pi/4) = \frac{\sqrt{2}}{5} \cos(10t - \pi/4)$.

---

### Module 4: Continuous-Time Fourier Transform (CTFT) (Lectures 17–21)

#### Lecture 17: Derivation of CTFT as Limit of CTFS & Fundamental Pairs
* **Pedagogical Objective:** Derive CTFT integral equations as $T_0 \to \infty$; compute transforms of $\delta(t)$, $1$, $e^{-at}u(t)$, and pulse $\operatorname{rect}(t/T)$.
* **Blackboard Plan:**
  - Board 1: Limiting process $T_0 \to \infty \implies \omega_0 \to d\omega$, discrete line spectrum becomes continuous envelope $X(j\omega)$.
  - Board 2: Forward CTFT $X(j\omega) = \int x(t) e^{-j\omega t} dt$ and Inverse CTFT $x(t) = \frac{1}{2\pi} \int X(j\omega) e^{j\omega t} d\omega$.
  - Board 3: Transform of rectangular pulse $\longleftrightarrow$ Sinc spectrum.
* **Socratic Discussion Question:** "What is the physical unit of $X(j\omega)$ if $x(t)$ is measured in Volts?"
* **In-Class Quick Check Problem:** Find CTFT of $x(t) = \delta(t - t_0)$.
  - *Solution:* $X(j\omega) = \int_{-\infty}^{\infty} \delta(t - t_0) e^{-j\omega t} dt = e^{-j\omega t_0}$.

#### Lecture 18: Operational Properties I: Linearity, Time/Frequency Shifting, Scaling
* **Pedagogical Objective:** Apply shift theorems, scaling property, and modulation to solve transform problems without direct integration.
* **Blackboard Plan:**
  - Board 1: Time shifting $x(t - t_0) \longleftrightarrow e^{-j\omega t_0} X(j\omega)$.
  - Board 2: Frequency shifting (Modulation) $e^{j\omega_0 t} x(t) \longleftrightarrow X(j(\omega - \omega_0))$. AM Radio application.
  - Board 3: Time scaling $x(at) \longleftrightarrow \frac{1}{|a|} X(j\omega/a)$. Reciprocal spreading in time vs frequency.
* **Socratic Discussion Question:** "Why does compressing a signal in time broaden its spectrum in frequency?"
* **In-Class Quick Check Problem:** Find CTFT of $y(t) = e^{-3t} u(t) \cos(100t)$.
  - *Solution:* $\mathcal{F}\{e^{-3t}u(t)\} = \frac{1}{3 + j\omega}$. Using modulation: $Y(j\omega) = \frac{1}{2} \left[ \frac{1}{3 + j(\omega - 100)} + \frac{1}{3 + j(\omega + 100)} \right]$.

#### Lecture 19: Operational Properties II: Duality, Differentiation, Integration, Parseval
* **Pedagogical Objective:** Utilize symmetry of duality property; analyze linear differential systems in frequency domain.
* **Blackboard Plan:**
  - Board 1: Duality Theorem: $x(t) \longleftrightarrow X(j\omega) \implies X(jt) \longleftrightarrow 2\pi x(-\omega)$.
  - Board 2: Differentiation $\frac{d^n x}{dt^n} \longleftrightarrow (j\omega)^n X(j\omega)$ and Integration $\int_{-\infty}^{t} x dt \longleftrightarrow \frac{X(j\omega)}{j\omega} + \pi X(0)\delta(\omega)$.
  - Board 3: Continuous Parseval Relation $E_\infty = \int |x(t)|^2 dt = \frac{1}{2\pi} \int |X(j\omega)|^2 d\omega$.
* **Socratic Discussion Question:** "How does the duality property allow us to instantly know the Fourier transform of a sinc pulse if we know the transform of a rectangular pulse?"
* **In-Class Quick Check Problem:** Use duality to find CTFT of $x(t) = \frac{1}{a^2 + t^2}$.
  - *Solution:* We know $e^{-a|t|} \longleftrightarrow \frac{2a}{a^2 + \omega^2}$. By duality, $\frac{2a}{a^2 + t^2} \longleftrightarrow 2\pi e^{-a|-\omega|} \implies \mathcal{F}\left\{\frac{1}{a^2 + t^2}\right\} = \frac{\pi}{a} e^{-a|\omega|}$.

#### Lecture 20: Convolution Theorem & Differential Equation System Analysis
* **Pedagogical Objective:** Transform differential equations into algebraic frequency-domain equations $Y(j\omega) = X(j\omega) H(j\omega)$.
* **Blackboard Plan:**
  - Board 1: Convolution Theorem proof: $\mathcal{F}\{x(t) * h(t)\} = X(j\omega) H(j\omega)$.
  - Board 2: Frequency response of $N^{\text{th}}$-order LTI ODE: $H(j\omega) = \frac{\sum b_m (j\omega)^m}{\sum a_k (j\omega)^k}$.
  - Board 3: Complete system solution using partial fraction expansion.
* **Socratic Discussion Question:** "Why does time-domain convolution become simple algebraic multiplication in the frequency domain?"
* **In-Class Quick Check Problem:** LTI system defined by $y'(t) + 4y(t) = x(t)$. Find step response $s(t)$.
  - *Solution:* $H(j\omega) = \frac{1}{j\omega + 4}$. $S(j\omega) = \frac{1}{j\omega + 4} \left( \frac{1}{j\omega} + \pi \delta(\omega) \right) = \frac{1/4}{j\omega} - \frac{1/4}{j\omega + 4} + \frac{\pi}{4} \delta(\omega) \implies s(t) = \frac{1}{4} (1 - e^{-4t}) u(t)$.

#### Lecture 21: Ideal vs Realizable Filters, Distortionless Transmission & Group Delay
* **Pedagogical Objective:** Formulate ideal LPF/HPF/BPF responses; define linear phase and group delay $t_g(\omega) = -\frac{d\angle H(j\omega)}{d\omega}$.
* **Blackboard Plan:**
  - Board 1: Distortionless transmission condition: $y(t) = K x(t - t_d) \implies H(j\omega) = K e^{-j\omega t_d}$ (Flat magnitude $K$, linear phase $-\omega t_d$).
  - Board 2: Ideal Low-Pass Filter non-causality ($h(t) = \frac{\omega_c}{\pi} \operatorname{sinc}(\frac{\omega_c t}{\pi}) \neq 0$ for $t<0$). Paley-Wiener theorem.
  - Board 3: Group delay $t_g(\omega)$ vs Phase delay $t_p(\omega) = -\frac{\angle H(j\omega)}{\omega}$.
* **Socratic Discussion Question:** "What physical distortion occurs in audio signals if magnitude response is flat but phase response is non-linear?"
* **In-Class Quick Check Problem:** If $H(j\omega) = e^{-j 5 \omega}$, find output $y(t)$ for input $x(t) = \cos(2t)$.
  - *Solution:* Linear phase with delay $t_d = 5\,\text{s}$, gain $K=1 \implies y(t) = \cos(2(t - 5)) = \cos(2t - 10)$.

---

### Module 5: Discrete-Time Fourier Transform (DTFT) (Lectures 22–25)

#### Lecture 22: DTFT Formulation, $2\pi$-Periodicity, and Transform Pairs
* **Pedagogical Objective:** Formulate DTFT analysis $X(e^{j\omega}) = \sum x[n]e^{-j\omega n}$ and synthesis; prove implicit $2\pi$-periodicity.
* **Blackboard Plan:**
  - Board 1: Forward DTFT integral vs Inverse DTFT over single $[-\pi, \pi]$ interval.
  - Board 2: Derivation of $2\pi$-periodicity: $X(e^{j(\omega + 2\pi)}) = X(e^{j\omega})$.
  - Board 3: Basic pairs: $a^n u[n] \longleftrightarrow \frac{1}{1 - a e^{-j\omega}} \quad (|a|<1)$, $\delta[n] \longleftrightarrow 1$.
* **Socratic Discussion Question:** "Why is the DTFT spectrum continuous in frequency $\omega$, even though the input signal $x[n]$ is discrete in time?"
* **In-Class Quick Check Problem:** Compute DTFT of $x[n] = (0.5)^n u[n]$.
  - *Solution:* $X(e^{j\omega}) = \sum_{n=0}^{\infty} (0.5 e^{-j\omega})^n = \frac{1}{1 - 0.5 e^{-j\omega}}$.

#### Lecture 23: Operational Properties of DTFT & Frequency Differentiation
* **Pedagogical Objective:** Derive DTFT operational properties: Linearity, Time-shifting, Frequency shifting, Frequency differentiation $n x[n] \longleftrightarrow j \frac{dX(e^{j\omega})}{d\omega}$.
* **Blackboard Plan:**
  - Board 1: Shift properties in time and frequency.
  - Board 2: Frequency differentiation property proof and application to ramp-weighted exponentials $n a^n u[n]$.
  - Board 3: Discrete Parseval relation $\sum |x[n]|^2 = \frac{1}{2\pi} \int_{-\pi}^{\pi} |X(e^{j\omega})|^2 d\omega$.
* **Socratic Discussion Question:** "How does the frequency differentiation property help find transforms of signals multiplied by $n$?"
* **In-Class Quick Check Problem:** Find DTFT of $y[n] = n (0.5)^n u[n]$.
  - *Solution:* $j \frac{d}{d\omega} \left( \frac{1}{1 - 0.5 e^{-j\omega}} \right) = j \frac{- (0.5 j e^{-j\omega})}{(1 - 0.5 e^{-j\omega})^2} = \frac{0.5 e^{-j\omega}}{(1 - 0.5 e^{-j\omega})^2}$.

#### Lecture 24: LTI System Analysis via Linear Difference Equations
* **Pedagogical Objective:** Solve constant-coefficient difference equations $\sum a_k y[n-k] = \sum b_m x[n-m]$ in frequency domain.
* **Blackboard Plan:**
  - Board 1: System frequency response $H(e^{j\omega}) = \frac{Y(e^{j\omega})}{X(e^{j\omega})} = \frac{\sum b_m e^{-j\omega m}}{\sum a_k e^{-j\omega k}}$.
  - Board 2: Computing impulse response $h[n]$ via inverse DTFT partial fraction expansion.
  - Board 3: Magnitude $|H(e^{j\omega})|$ and Phase $\angle H(e^{j\omega})$ plotting over $[-\pi, \pi]$.
* **Socratic Discussion Question:** "How do the roots of the characteristic difference equation determine system response decay rate?"
* **In-Class Quick Check Problem:** System $y[n] - 0.6 y[n-1] = x[n]$. Find $h[n]$.
  - *Solution:* $H(e^{j\omega}) = \frac{1}{1 - 0.6 e^{-j\omega}} \implies h[n] = (0.6)^n u[n]$.

#### Lecture 25: Discrete-Time Ideal & Practical Digital Filters
* **Pedagogical Objective:** Design ideal DT LPF ($h[n] = \frac{\omega_c}{\pi} \operatorname{sinc}(\frac{\omega_c n}{\pi})$); compare Moving Average (FIR) vs First-Order Recursive (IIR) filters.
* **Blackboard Plan:**
  - Board 1: Ideal DT LPF frequency response ($H(e^{j\omega}) = 1$ for $|\omega|\le \omega_c$). Non-causal impulse response.
  - Board 2: $M$-point Moving Average filter: $y[n] = \frac{1}{M} \sum_{k=0}^{M-1} x[n-k]$. FIR structure.
  - Board 3: First-order autoregressive IIR filter: $y[n] = a y[n-1] + x[n]$.
* **Socratic Discussion Question:** "Why are FIR moving average filters always guaranteed to be BIBO stable, whereas IIR filters can become unstable?"
* **In-Class Quick Check Problem:** Find frequency response $H(e^{j\omega})$ of 2-point moving average filter $y[n] = 0.5 x[n] + 0.5 x[n-1]$.
  - *Solution:* $H(e^{j\omega}) = 0.5 + 0.5 e^{-j\omega} = e^{-j \omega/2} \cos(\omega/2)$.

---

### Module 6: Laplace Transform & System Stability (Lectures 26–30)

#### Lecture 26: Bilateral & Unilateral Laplace Transform Definitions
* **Pedagogical Objective:** Define Bilateral LT $X(s) = \int_{-\infty}^{\infty} x(t)e^{-st}dt$ and Unilateral LT; understand domain extension $s = \sigma + j\omega$.
* **Blackboard Plan:**
  - Board 1: Why Laplace Transform is needed (convergence for exponentially growing signals where CTFT fails).
  - Board 2: Complex s-plane geometry ($\operatorname{Re}\{s\} = \sigma$, $\operatorname{Im}\{s\} = \omega$).
  - Board 3: Unilateral LT for initial condition differential equations $\mathcal{L}\{y'(t)\} = s Y(s) - y(0^-)$.
* **Socratic Discussion Question:** "Why does $x(t) = e^{2t} u(t)$ have a Laplace Transform, but no continuous-time Fourier transform?"
* **In-Class Quick Check Problem:** Find Bilateral LT of $x(t) = e^{-5t} u(t)$.
  - *Solution:* $X(s) = \int_{0}^{\infty} e^{-(s+5)t} dt = \frac{1}{s + 5}$, with absolute convergence requiring $\operatorname{Re}\{s + 5\} > 0 \implies \operatorname{Re}\{s\} > -5$.

#### Lecture 27: Comprehensive Analysis of the Region of Convergence (ROC)
* **Pedagogical Objective:** Master the 8 fundamental ROC properties for right-sided, left-sided, two-sided, and finite-duration signals.
* **Blackboard Plan:**
  - Board 1: Geometry of ROCs (vertical strips bounded by poles).
  - Board 2: Pole-Zero mapping rules.
  - Board 3: Worked comparison: $e^{-at}u(t)$ (ROC: $\operatorname{Re}\{s\}>-a$) vs $-e^{-at}u(-t)$ (ROC: $\operatorname{Re}\{s\}<-a$).
* **Socratic Discussion Question:** "Can two completely different time-domain signals have the exact same algebraic expression $X(s)$?"
* **In-Class Quick Check Problem:** $X(s) = \frac{1}{s - 2}$. Find $x(t)$ if ROC is $\operatorname{Re}\{s\} < 2$.
  - *Solution:* Left-sided anti-causal signal: $x(t) = -e^{2t} u(-t)$.

#### Lecture 28: $s$-Domain Causality and BIBO Stability Criteria
* **Pedagogical Objective:** Connect pole locations and ROC boundaries to system Causality and BIBO Stability.
* **Blackboard Plan:**
  - Board 1: LTI Causality condition in s-plane: ROC is a right-half plane to the right of rightmost pole.
  - Board 2: LTI BIBO Stability condition in s-plane: ROC strictly contains the imaginary axis $\operatorname{Re}\{s\} = 0$.
  - Board 3: Combined Causal + BIBO Stable condition: All poles must lie strictly in the open Left-Half Plane (LHP).
* **Socratic Discussion Question:** "What happens to system stability if a pole lies directly on the imaginary axis $s = j\omega_0$?"
* **In-Class Quick Check Problem:** System $H(s) = \frac{s - 1}{(s + 2)(s - 3)}$. Is there an ROC for which the system is both causal and stable?
  - *Solution:* For causality, ROC is $\operatorname{Re}\{s\} > 3$. For stability, ROC must contain $\operatorname{Re}\{s\}=0$. These regions do not overlap! **No**, cannot be both causal and stable.

#### Lecture 29: Partial Fraction Expansion & Inverse Laplace Transforms
* **Pedagogical Objective:** Evaluate inverse Laplace transforms for distinct, repeated, and complex conjugate poles.
* **Blackboard Plan:**
  - Board 1: Distinct real poles: Heaviside cover-up method $A_i = \left.(s - p_i)X(s)\right|_{s=p_i}$.
  - Board 2: Repeated poles: Derivative formula $c_k = \frac{1}{(m-k)!} \frac{d^{m-k}}{ds^{m-k}}[(s-p)^m X(s)]_{s=p}$.
  - Board 3: Complex conjugate poles: Completing the square $(s+\alpha)^2 + \beta^2 \implies$ damped sine/cosine.
* **Socratic Discussion Question:** "How do complex conjugate pole pairs $(-\alpha \pm j\beta)$ affect the physical transient step response of an RLC circuit?"
* **In-Class Quick Check Problem:** Inverse LT of $X(s) = \frac{s + 1}{s^2 + 2s + 5}$ for $\operatorname{Re}\{s\} > -1$.
  - *Solution:* $s^2 + 2s + 5 = (s+1)^2 + 2^2$. $X(s) = \frac{s+1}{(s+1)^2 + 2^2} \implies x(t) = e^{-t} \cos(2t) u(t)$.

#### Lecture 30: RLC Circuit & Feedback System Synthesis via Transfer Function $H(s)$
* **Pedagogical Objective:** Apply Laplace transforms to model s-domain RLC circuit impedances ($Z_L = sL, Z_C = \frac{1}{sC}$) and closed-loop feedback systems $H_{cl}(s) = \frac{G(s)}{1 + G(s)H_f(s)}$.
* **Blackboard Plan:**
  - Board 1: s-domain transformed circuit modeling (inductor voltage $V_L(s) = sL I(s) - L i(0^-)$).
  - Board 2: Series RLC transfer function $H(s) = \frac{V_C(s)}{V_{in}(s)} = \frac{1/LC}{s^2 + (R/L)s + 1/LC}$.
  - Board 3: Feedback stability & Root Locus preview: moving poles into LHP via feedback control.
* **Socratic Discussion Question:** "How does negative feedback alter the pole positions and bandwidth of an amplifier system?"
* **In-Class Quick Check Problem:** Series RLC circuit with $L=1\,\text{H}, C=0.2\,\text{F}, R=6\,\Omega$. Find poles of $H(s) = \frac{1/LC}{s^2 + (R/L)s + 1/LC}$.
  - *Solution:* $s^2 + 6s + 5 = 0 \implies (s+1)(s+5) = 0 \implies$ Poles at $p_1 = -1, p_2 = -5$ (Overdamped stable system).

---

## Textbook Synthesis Matrix & Reading Assignments

### Textbook Mapping & Comparative Analysis

1. **Oppenheim, Willsky, Nawab (OWN):** *Signals and Systems* (2nd Ed., Pearson)
   - *Strengths:* Industry standard for axiomatic rigor, elegant theoretical proofs, unified approach to CT and DT domains.
   - *Notation:* Uses $t$ for CT, $n$ for DT, $e^{j\omega}$ for DTFT, $a_k$ for FS coefficients.
2. **B.P. Lathi, Roger Green (Lathi):** *Linear Systems and Signals* (3rd Ed., Oxford)
   - *Strengths:* Exceptional physical clarity, intuitive engineering explanations, superior treatment of unilateral Laplace transforms and circuit initial conditions.
   - *Notation:* Uses $t$ for CT, $k$ or $n$ for DT, $D$-operator for differential equations, $c_k$ for exponential FS.
3. **Proakis & Manolakis (PM):** *Digital Signal Processing* (4th Ed., Pearson)
   - *Strengths:* Definitive reference for discrete-time systems, z-transforms, digital filter implementation, and algorithmic complexity.
   - *Notation:* Uses normalized discrete frequency $\omega = 2\pi f$, $x(n)$ parenthetical discrete index.
4. **Haykin & Van Veen (HV):** *Signals and Systems* (2nd Ed., Wiley)
   - *Strengths:* Excellent coverage of communication system applications, AM/FM modulation, random signals, and state-space representations.
   - *Notation:* Uses $X(f)$ frequency in Hertz alongside $\omega$ rad/s.

---

### Reading Assignment Mapping Matrix (Lectures 1–30)

| Lecture Range | Topic Focus | Oppenheim & Willsky (OWN) | B.P. Lathi | Proakis & Manolakis | Haykin & Van Veen |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L01 – L06** | Signals & System Properties | Chapter 1 (Sec 1.1–1.6) | Chapter 1 (Sec 1.1–1.8) | Chapter 1 (Sec 1.1–1.4) | Chapter 1 (Sec 1.1–1.8) |
| **L07 – L11** | LTI Systems & Convolution | Chapter 2 (Sec 2.1–2.5) | Chapter 2 & 3 (Sec 2.1–2.4) | Chapter 2 (Sec 2.1–2.4) | Chapter 2 (Sec 2.1–2.4) |
| **L12 – L16** | CT & DT Fourier Series | Chapter 3 (Sec 3.1–3.9) | Chapter 6 (Sec 6.1–6.6) | Chapter 4 (Sec 4.1–4.2) | Chapter 3 (Sec 3.1–3.7) |
| **L17 – L21** | Continuous-Time FT (CTFT) | Chapter 4 & 5 (Sec 4.1–4.8) | Chapter 7 (Sec 7.1–7.9) | Chapter 4 (Sec 4.3–4.4) | Chapter 8 (Sec 8.1–8.6) |
| **L22 – L25** | Discrete-Time FT (DTFT) | Chapter 5 (Sec 5.1–5.8) | Chapter 8 (Sec 8.1–8.5) | Chapter 4 (Sec 4.2, 4.4) | Chapter 3 (Sec 3.8–3.10) |
| **L26 – L30** | Laplace Transform & Stability| Chapter 9 (Sec 9.1–9.9) | Chapter 4 & 5 (Sec 4.1–4.7) | N/A (z-Transform focus)| Chapter 6 (Sec 6.1–6.7) |

---

## Common Student Misconceptions & Pedagogical Strategies

| # | Common Misconception | Diagnostic Symptom in Student Work | Pedagogical Remediation Strategy |
|---|---|---|---|
| **1** | **Order of Shifting & Scaling**<br>Thinking $x(2t+4)$ shifts right by 4 then scales by 2. | Incorrectly plotting $x(2t+4)$ as shifted right by 4, leading to wrong time origin. | Enforce structural factorized notation: $x(2(t + 2))$. Teach students to always shift $t \to t + 2$ first (shift left by 2), then scale $t \to 2t$ (compress by 2). |
| **2** | **DT Sinusoid Periodicity**<br>Assuming $\cos(\omega_0 n)$ is always periodic for any $\omega_0$. | Writing period $N = 2\pi / \omega_0$ even when $N$ is not an integer. | Emphasize that discrete time index $n$ can ONLY be an integer. Require students to calculate ratio $\frac{\omega_0}{2\pi} = \frac{k}{N}$ and test for rationality before asserting periodicity. |
| **3** | **Dirac Delta Amplitude**<br>Treating $\delta(0) = \infty$ as a regular numerical value or setting $\delta(0) = 1$. | Writing $2 \delta(t) = \infty$, or treating $\delta(t)$ like a discrete impulse $\delta[n]$. | Emphasize that $\delta(t)$ is a distribution defined ONLY inside an integral. Its value at $0$ is undefined; its **area** is $1$. Contrast strictly with $\delta[n]$ where $\delta[0]=1$. |
| **4** | **Convolution Limits**<br>Integrating convolution $x(\tau)h(t-\tau)$ always from $-\infty$ to $+\infty$ regardless of signal causal bounds. | Getting wrong piecewise output expressions for bounded step pulses. | Require students to explicitly write indicator functions ($u(\tau)$ and $u(t-\tau)$) and solve the system of inequalities for $\tau$ before attempting integral evaluation. |
| **5** | **Superposition with Initial Conditions**<br>Applying LTI superposition to circuits with non-zero initial capacitor voltages. | Adding outputs directly while ignoring initial condition scaling. | Teach students that zero-input response (ZI) and zero-state response (ZS) must be separated: $y(t) = y_{zi}(t) + y_{zs}(t)$. Linearity applies ONLY to the Zero-State Response! |
| **6** | **Ignoring the ROC in Laplace Transforms**<br>Treating $X(s)$ purely as an algebraic fraction without specifying ROC. | Claiming $\frac{1}{s+2}$ is always stable and causal without verifying ROC. | Enforce a strict grading policy: Any Laplace transform answer without an explicitly stated ROC receives 50% penalty. Show that $\frac{1}{s+2}$ represents $e^{-2t}u(t)$ OR $-e^{-2t}u(-t)$ depending on ROC. |
| **7** | **Obtaining CTFT from Laplace by $s = j\omega$**<br>Substituting $s = j\omega$ into $X(s)$ when poles lie in the Right-Half Plane. | Writing CTFT of $e^{2t}u(t)$ as $\frac{1}{2 + j\omega}$. | Re-iterate ROC Rule 8: $X(j\omega) = X(s)|_{s=j\omega}$ holds **IF AND ONLY IF** the ROC of $X(s)$ contains the imaginary axis $\operatorname{Re}\{s\} = 0$. Since ROC of $e^{2t}u(t)$ is $\operatorname{Re}\{s\}>2$, CTFT does not exist! |
| **8** | **Gibbs Overshoot Decay Assumption**<br>Believing Gibbs peak overshoot vanishes as $N \to \infty$. | Claiming $\lim_{N\to\infty} \text{Overshoot} = 0$. | Show numerical plots of Fourier series approximation for $N=10, 100, 1000$. Demonstrate that while ripple width shrinks toward zero, peak overshoot height stays fixed at ~8.95%. |

---

## Exhaustive Question Bank with Detailed Solutions

### Section A: Short Answer Questions (Bloom's Taxonomy: Remember / Understand)

#### SAQ-1: Signal Scaling & Energy
**Question:** If an energy signal $x(t)$ has total energy $E_x = 12\,\text{Joules}$, what is the total energy of the scaled signal $y(t) = 3 x(2t - 5)$?
**Solution:**
Using energy integral formula:

$$E_y = \int_{-\infty}^{\infty} |3 x(2t - 5)|^2 dt = 9 \int_{-\infty}^{\infty} |x(2t - 5)|^2 dt$$

Let substitution variable $v = 2t - 5 \implies dt = \frac{dv}{2}$. Limits remain $-\infty$ to $+\infty$:

$$E_y = 9 \int_{-\infty}^{\infty} |x(v)|^2 \frac{dv}{2} = \frac{9}{2} \int_{-\infty}^{\infty} |x(v)|^2 dv = \frac{9}{2} E_x = \frac{9}{2} (12) = 54 \, \text{Joules}$$

---

#### SAQ-2: Discrete-Time Periodicity
**Question:** Determine if $x[n] = \sin\left(\frac{7\pi}{5} n + \frac{\pi}{3}\right)$ is periodic. If so, compute its fundamental period $N_0$.
**Solution:**
The angular frequency is $\omega_0 = \frac{7\pi}{5}$.
Evaluate ratio:

$$\frac{\omega_0}{2\pi} = \frac{7\pi/5}{2\pi} = \frac{7}{10} \in \mathbb{Q}$$

Since the ratio is rational, $x[n]$ is **periodic**.
The fundamental period is $N_0 = 10$ samples (with integer $k = 7$). Phase shift $\pi/3$ does not affect periodicity.

---

#### SAQ-3: Singularity Integration
**Question:** Evaluate the definite integral $I = \int_{-3}^{5} (t^2 + 3t) \delta'(t - 2) \, dt$.
**Solution:**
Using the derivative sifting property of unit doublet $\delta'(t - t_0)$:

$$\int_{-\infty}^{\infty} g(t) \delta'(t - t_0) \, dt = -g'(t_0)$$

Here $g(t) = t^2 + 3t \implies g'(t) = 2t + 3$.
Limits $[-3, 5]$ enclose the point $t_0 = 2$.

$$I = -\left. (2t + 3) \right|_{t=2} = -(2(2) + 3) = -7$$

---

#### SAQ-4: LTI System Causality
**Question:** An LTI system has impulse response $h(t) = e^{-2t} u(t + 1)$. Is this system causal? Explain.
**Solution:**
An LTI system is causal if and only if its impulse response $h(t) = 0$ for all $t < 0$.
Here, $h(t) = e^{-2t}$ for $t \ge -1$.
Since $h(t) \neq 0$ for $-1 \le t < 0$ (for instance, $h(-0.5) = e^1 \neq 0$), the system is **Non-causal**.

---

#### SAQ-5: CTFT Modulation
**Question:** State the frequency shifting (modulation) property of the Continuous-Time Fourier Transform.
**Solution:**
If $x(t) \stackrel{\mathcal{F}}{\longleftrightarrow} X(j\omega)$, then multiplying $x(t)$ by a complex exponential $e^{j\omega_0 t}$ shifts its spectrum in the frequency domain by $\omega_0$:

$$e^{j \omega_0 t} x(t) \stackrel{\mathcal{F}}{\longleftrightarrow} X(j(\omega - \omega_0))$$

Consequently, for real amplitude modulation:

$$x(t) \cos(\omega_0 t) \stackrel{\mathcal{F}}{\longleftrightarrow} \frac{1}{2} \left[ X(j(\omega - \omega_0)) + X(j(\omega + \omega_0)) \right]$$

---

### Section B: Long Analytical / Numerical Problems (Bloom's Taxonomy: Apply / Analyze)

#### LAQ-1: Continuous-Time Convolution Integral
**Question:** An LTI system with impulse response $h(t) = e^{-2t} u(t)$ is driven by an input signal $x(t) = u(t) - u(t - 3)$.
1. Sketch $x(\tau)$ and $h(t - \tau)$ across all distinct time intervals.
2. Derive the exact piecewise analytical expression for the system output $y(t) = x(t) * h(t)$.
3. Compute $\lim_{t \to \infty} y(t)$.

**Solution:**
1. **Interval Setup:**
   $x(\tau) = 1$ for $0 \le \tau \le 3$, zero elsewhere.
   $h(t - \tau) = e^{-2(t - \tau)} u(t - \tau) = e^{-2(t - \tau)}$ for $\tau \le t$, zero elsewhere.

2. **Piecewise Integration:**
   * **Case 1: $t < 0$**
     No overlap between input and impulse response.

$$y(t) = 0$$

   * **Case 2: $0 \le t < 3$**
     Overlap region is $\tau \in [0, t]$.

$$y(t) = \int_{0}^{t} (1) e^{-2(t - \tau)} d\tau = e^{-2t} \int_{0}^{t} e^{2\tau} d\tau = e^{-2t} \left[ \frac{e^{2\tau}}{2} \right]_{0}^{t} = e^{-2t} \left( \frac{e^{2t} - 1}{2} \right) = \frac{1 - e^{-2t}}{2}$$

   * **Case 3: $t \ge 3$**
     Full overlap over input duration $\tau \in [0, 3]$.

$$y(t) = \int_{0}^{3} (1) e^{-2(t - \tau)} d\tau = e^{-2t} \left[ \frac{e^{2\tau}}{2} \right]_{0}^{3} = e^{-2t} \left( \frac{e^6 - 1}{2} \right) = \frac{e^6 - 1}{2} e^{-2t}$$

#### Final Output Expression:
$$y(t) = \begin{cases} 
0, & t < 0 \\ 
\frac{1 - e^{-2t}}{2}, & 0 \le t < 3 \\ 
\left( \frac{e^6 - 1}{2} \right) e^{-2t}, & t \ge 3 
\end{cases}$$

3. **Limit as $t \to \infty$:**

$$\lim_{t \to \infty} y(t) = \lim_{t \to \infty} \left( \frac{e^6 - 1}{2} \right) e^{-2t} = 0$$

---

#### LAQ-2: Continuous-Time Fourier Series Analysis
**Question:** Consider a periodic sawtooth wave $x(t)$ with period $T_0 = 2\,\text{seconds}$ defined over $[-1, 1]$ by $x(t) = t$.
1. Determine the fundamental frequency $\omega_0$.
2. Calculate the complex exponential Fourier series coefficients $a_k$.
3. Convert $a_k$ to trigonometric Fourier series form ($a_0, A_k, B_k$).
4. Verify Parseval's theorem for this signal.

**Solution:**
1. Fundamental frequency: $\omega_0 = \frac{2\pi}{T_0} = \frac{2\pi}{2} = \pi \, \text{rad/s}$.

2. Calculate $a_k$:
   For $k = 0$: $a_0 = \frac{1}{2} \int_{-1}^{1} t \, dt = 0$ (since $x(t)$ is odd).
   For $k \neq 0$:

$$a_k = \frac{1}{2} \int_{-1}^{1} t e^{-j k \pi t} \, dt$$

   Integrate by parts: $\int u dv = u v - \int v du$, with $u = t \implies du = dt$, $dv = e^{-j k \pi t} dt \implies v = \frac{e^{-j k \pi t}}{-j k \pi}$.

$$a_k = \frac{1}{2} \left[ \left. \frac{t e^{-j k \pi t}}{-j k \pi} \right|_{-1}^{1} - \int_{-1}^{1} \frac{e^{-j k \pi t}}{-j k \pi} dt \right]$$

$$a_k = \frac{1}{2} \left[ \frac{e^{-j k \pi} - (-1) e^{j k \pi}}{-j k \pi} - \left[ \frac{e^{-j k \pi t}}{(-j k \pi)^2} \right]_{-1}^{1} \right]$$

   Note $e^{j k \pi} = e^{-j k \pi} = (-1)^k$, so second integral term vanishes:

$$a_k = \frac{1}{2} \left[ \frac{2 (-1)^k}{-j k \pi} \right] = \frac{j (-1)^k}{k \pi} = \frac{j (-1)^k}{k \pi} \quad (k \neq 0)$$

3. Trigonometric coefficients:
   - $a_0 = 0$
   - $A_k = 2 \operatorname{Re}\{a_k\} = 0$ (confirming no cosine terms for odd signal).
   - $B_k = -2 \operatorname{Im}\{a_k\} = -2 \left( \frac{(-1)^k}{k \pi} \right) = \frac{2 (-1)^{k+1}}{k \pi}$.

4. Parseval's Theorem Verification:
   - Time-domain average power:

$$P_\infty = \frac{1}{2} \int_{-1}^{1} t^2 dt = \frac{1}{2} \left[ \frac{t^3}{3} \right]_{-1}^{1} = \frac{1}{2} \left( \frac{1}{3} - \left(-\frac{1}{3}\right) \right) = \frac{1}{3} \, \text{Watts}$$

   - Frequency-domain power sum:

$$\sum_{k=-\infty}^{\infty} |a_k|^2 = |a_0|^2 + 2 \sum_{k=1}^{\infty} |a_k|^2 = 0 + 2 \sum_{k=1}^{\infty} \left| \frac{j (-1)^k}{k \pi} \right|^2 = \frac{2}{\pi^2} \sum_{k=1}^{\infty} \frac{1}{k^2}$$

   Using Euler's famous Basel problem identity $\sum_{k=1}^{\infty} \frac{1}{k^2} = \frac{\pi^2}{6}$:

$$\text{Power} = \frac{2}{\pi^2} \left( \frac{\pi^2}{6} \right) = \frac{1}{3} \, \text{Watts}$$

   Time-domain power matches frequency-domain power sum exactly!

---

#### LAQ-3: Laplace Transform & RLC Circuit Stability
**Question:** An RLC circuit dynamic model yields the system transfer function:

$$H(s) = \frac{s + 2}{s^2 + 4s + 13}$$

1. Determine the poles and zeros of $H(s)$ and plot the pole-zero map.
2. Find the impulse response $h(t)$ assuming the system is causal.
3. Is the causal system BIBO stable? Justify using s-plane criteria.
4. Determine the steady-state output $y_{ss}(t)$ if the input is $x(t) = 10 \cos(2t)$.

**Solution:**
1. **Poles and Zeros:**
   - Zero: $s + 2 = 0 \implies z_1 = -2$.
   - Poles: $s^2 + 4s + 13 = 0 \implies s = \frac{-4 \pm \sqrt{16 - 52}}{2} = -2 \pm j3$.
   - Pole-Zero Map: Zero at $-2$, complex conjugate poles at $p_{1,2} = -2 \pm j3$.

2. **Impulse Response $h(t)$:**
   Rewrite denominator by completing the square: $s^2 + 4s + 13 = (s + 2)^2 + 3^2$.

$$H(s) = \frac{s + 2}{(s + 2)^2 + 3^2}$$

   Taking inverse Laplace transform using standard pair $\mathcal{L}\{e^{-\alpha t} \cos(\beta t) u(t)\} = \frac{s + \alpha}{(s + \alpha)^2 + \beta^2}$:

$$h(t) = e^{-2t} \cos(3t) u(t)$$

3. **Stability Analysis:**
   The poles are $p_{1,2} = -2 \pm j3$. The real part of all poles is $\operatorname{Re}\{p_i\} = -2 < 0$.
   Since all poles lie strictly in the open Left-Half of the $s$-plane (LHP) and the system is causal, its ROC is $\operatorname{Re}\{s\} > -2$, which includes the imaginary axis $\operatorname{Re}\{s\} = 0$.
   **Conclusion:** The system is **BIBO Stable**.

4. **Steady-State Response $y_{ss}(t)$:**
   Input frequency $\omega = 2 \, \text{rad/s}$.
   Evaluate frequency response $H(j\omega)$ at $s = j2$:

$$H(j2) = \frac{j2 + 2}{(j2)^2 + 4(j2) + 13} = \frac{2 + j2}{-4 + j8 + 13} = \frac{2 + j2}{9 + j8}$$

   Convert numerator and denominator to polar form:
   - Numerator: $|2 + j2| = \sqrt{4 + 4} = \sqrt{8} = 2\sqrt{2}$, $\angle = \tan^{-1}(2/2) = 45^\circ$.
   - Denominator: $|9 + j8| = \sqrt{81 + 64} = \sqrt{145} \approx 12.04$, $\angle = \tan^{-1}(8/9) \approx 41.63^\circ$.

$$|H(j2)| = \frac{2.8284}{12.0416} \approx 0.2349$$

$$\angle H(j2) = 45^\circ - 41.63^\circ = +3.37^\circ \approx 0.0588 \, \text{rad}$$

   Steady-state output:

$$y_{ss}(t) = 10 |H(j2)| \cos(2t + \angle H(j2)) = 2.349 \cos(2t + 3.37^\circ)$$

---

## Sample Examination Papers & Detailed Marking Schemes

### Midterm Examination (Sample Paper)
* **Course:** EC1521 - Signals and Systems
* **Time Allowed:** 90 Minutes | **Maximum Marks:** 50

---

#### Question 1 (10 Marks)
Classify the following signals as Energy, Power, or Neither. Show complete mathematical derivations:
(a) $x_1(t) = 4 e^{-3t} u(t)$ [5 Marks]
(b) $x_2[n] = e^{j (\pi/4) n}$ [5 Marks]

**Marking Scheme Q1:**
- (a) Energy integral setup: $E = \int_{0}^{\infty} 16 e^{-6t} dt$ (2 Marks). Correct evaluation $E = 16/6 = 8/3\,\text{J}$ (2 Marks). Power $P=0$ and correct classification as Energy Signal (1 Mark).
- (b) Power sum setup over period $N=8$: $P = \frac{1}{8} \sum_{n=0}^{7} |e^{j(\pi/4)n}|^2 = \frac{1}{8}\sum_{n=0}^{7} 1 = 1\,\text{W}$ (3 Marks). $E=\infty$ and correct classification as Power Signal (2 Marks).

---

#### Question 2 (15 Marks)
Test the system $y(t) = \int_{t - 2}^{t} x(\tau) d\tau$ for:
(a) Linearity [3 Marks]
(b) Time-Invariance [3 Marks]
(c) Causality [3 Marks]
(d) BIBO Stability [3 Marks]
(e) Memory [3 Marks]

**Marking Scheme Q2:**
- (a) Linearity proof using linear integration properties (3 Marks).
- (b) Time-invariance proof showing shift equivalence (3 Marks).
- (c) Causality check: output at $t$ depends on past inputs $\tau \in [t-2, t]$ (no future values) $\implies$ Causal (3 Marks).
- (d) Stability proof: $|y(t)| \le \int_{t-2}^{t} |x(\tau)| d\tau \le M_x (2) = 2 M_x < \infty \implies$ Stable (3 Marks).
- (e) Memory check: depends on past values over interval of length 2 $\implies$ Has Memory (3 Marks).

---

#### Question 3 (25 Marks)
Compute the discrete-time convolution $y[n] = x[n] * h[n]$ where $x[n] = (0.5)^n u[n]$ and $h[n] = u[n] - u[n - 4]$. Give exact closed-form expressions for all ranges of $n$.

**Marking Scheme Q3:**
- Identification of non-zero bounds: $x[k] \neq 0$ for $k \ge 0$, $h[n-k] \neq 0$ for $n-3 \le k \le n$ (5 Marks).
- Range $n < 0$: $y[n] = 0$ (3 Marks).
- Range $0 \le n < 3$: $y[n] = \sum_{k=0}^{n} (0.5)^k = \frac{1 - (0.5)^{n+1}}{1 - 0.5} = 2 (1 - 0.5^{n+1})$ (8 Marks).
- Range $n \ge 3$: $y[n] = \sum_{k=n-3}^{n} (0.5)^k = (0.5)^{n-3} \frac{1 - (0.5)^4}{1 - 0.5} = \frac{15}{8} (0.5)^{n-3}$ (9 Marks).

---

### Final Examination (Sample Paper)
* **Course:** EC1521 - Signals and Systems
* **Time Allowed:** 180 Minutes | **Maximum Marks:** 100

---

#### Section A (30 Marks - Short Conceptual)
1. Prove that continuous-time convolution is commutative: $x(t)*h(t) = h(t)*x(t)$. [10 Marks]
2. State Dirichlet conditions for Fourier series convergence. [10 Marks]
3. Explain why discrete-time Fourier transform $X(e^{j\omega})$ is periodic with period $2\pi$. [10 Marks]

---

#### Section B (70 Marks - Long Analytical)

##### Question 4 (20 Marks)
An LTI system is governed by the differential equation:

$$y''(t) + 6 y'(t) + 8 y(t) = x'(t) + x(t)$$

(a) Find system transfer function $H(s)$ and its ROC if the system is causal. [7 Marks]
(b) Determine impulse response $h(t)$. [7 Marks]
(c) Compute output $y(t)$ for input $x(t) = e^{-t} u(t)$. [6 Marks]

##### Question 5 (25 Marks)
Consider the signal $x(t) = e^{-2 |t|}$.
(a) Compute the Continuous-Time Fourier Transform $X(j\omega)$ directly from integral definition. [10 Marks]
(b) Use Parseval's relation to evaluate the definite integral $\int_{-\infty}^{\infty} \frac{1}{(\omega^2 + 4)^2} d\omega$. [15 Marks]

##### Question 6 (25 Marks)
A continuous-time LTI system has transfer function $H(s) = \frac{1}{(s + 1)(s - 3)}$.
(a) List all possible Regions of Convergence (ROCs) for $H(s)$. [5 Marks]
(b) For each ROC, specify whether the corresponding system is Causal and whether it is BIBO Stable. [10 Marks]
(c) Derive impulse response $h(t)$ for the unique ROC that corresponds to a stable system. [10 Marks]

**Marking Scheme Q6:**
- (a) Poles at $s = -1$ and $s = 3$. Three ROCs: (i) $\operatorname{Re}\{s\} > 3$, (ii) $\operatorname{Re}\{s\} < -1$, (iii) $-1 < \operatorname{Re}\{s\} < 3$. (5 Marks)
- (b)
  - ROC (i): Causal (right-half plane), Unstable (does not contain $j\omega$-axis). (3 Marks)
  - ROC (ii): Anti-causal (left-half plane), Unstable (does not contain $j\omega$-axis). (3 Marks)
  - ROC (iii): Non-causal (strip), **Stable** (contains $j\omega$-axis). (4 Marks)
- (c) For stable ROC $-1 < \operatorname{Re}\{s\} < 3$:
  Partial Fractions: $H(s) = \frac{-1/4}{s + 1} + \frac{1/4}{s - 3}$.
  For term $(s+1)$, ROC is $\operatorname{Re}\{s\} > -1 \implies$ Right-sided term: $-\frac{1}{4} e^{-t} u(t)$.
  For term $(s-3)$, ROC is $\operatorname{Re}\{s\} < 3 \implies$ Left-sided term: $-\frac{1}{4} e^{3t} u(-t)$.
  $h(t) = -\frac{1}{4} e^{-t} u(t) - \frac{1}{4} e^{3t} u(-t)$. (10 Marks)

---
*End of Teacher's Guide & Pedagogical Manual - EC1521: Signals and Systems for Electrical Engineers*
