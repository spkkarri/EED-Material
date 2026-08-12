# EE3621: Digital Signal Processing — Comprehensive Instructor's & Teacher's Guide

---

## Course Governance & Pedagogical Architecture
**Course Code:** EE3621  
**Course Title:** Digital Signal Processing  
**Structure:** 30 Lectures (50 minutes each) + Computational DSP Labs (MATLAB/Python/TMS320C6748)  
**Primary Course Target:** Provide students with deep mathematical mastery of discrete-time signals, Z-transform, DFT/FFT calculus, IIR/FIR filter synthesis, quantization noise analysis, and real-time DSP applications in electrical power systems.

---

# Section 1: 30-Lecture Breakdown & Pedagogical Execution Plan

### Module 1: Discrete-Time Signals, Systems & Z-Transform (Lectures 1–8)
- **Lecture 1:** Continuous vs Discrete Signal Sampling & Nyquist-Shannon Theorem.
- **Lecture 2:** Discrete-Time LTI Systems, Impulse Response & Linear Convolution.
- **Lecture 3:** BIBO Stability & Causality Algebraic Criteria.
- **Lecture 4:** Z-Transform Definition, Convergence Properties & Region of Convergence (ROC).
- **Lecture 5:** Z-Transform Theorems (Time-Shifting, Frequency-Scaling, Differentiation, Convolution).
- **Lecture 6:** Inverse Z-Transform Methods: Partial Fraction Expansion & Long Division.
- **Lecture 7:** Inverse Z-Transform via Contour Integration & Cauchy Residue Theorem.
- **Lecture 8:** System Function $H(z)$, Pole-Zero Maps & Frequency Response Curves.

### Module 2: Discrete Fourier Transform & FFT Algorithms (Lectures 9–16)
- **Lecture 9:** Frequency Domain Sampling & Transition from DTFT to DFT.
- **Lecture 10:** Mathematical Properties of DFT: Circular Shift, Circular Convolution, Parseval's Relation.
- **Lecture 11:** Linear Convolution via Circular Convolution (Overlap-Add & Overlap-Save Methods).
- **Lecture 12:** Direct DFT Computational Complexity Analysis ($\mathcal{O}(N^2)$).
- **Lecture 13:** Radix-2 Decimation-in-Time (DIT) FFT First-Principles Butterfly Derivation.
- **Lecture 14:** Radix-2 Decimation-in-Frequency (DIF) FFT Butterfly Derivation.
- **Lecture 15:** Bit-Reversal Indexing Algorithms & In-Place Memory Allocation.
- **Lecture 16:** Goertzel Algorithm & Chirp Z-Transform (CZT) for Single-Tone Extraction.

### Module 3: Digital Filter Design (IIR & FIR Filters) (Lectures 17–23)
- **Lecture 17:** Digital Filter Fundamentals (Phase Linearity, Magnitude Response, Group Delay).
- **Lecture 18:** Analog Filter Approximations: Butterworth & Chebyshev Filter Prototypes.
- **Lecture 19:** Impulse Invariance Method for IIR Filter Design & Aliasing Drawbacks.
- **Lecture 20:** Bilinear Transformation Method & Non-Linear Frequency Warping Correction.
- **Lecture 21:** FIR Filter Design I: Symmetric/Antisymmetric Linear Phase Conditions.
- **Lecture 22:** FIR Filter Design II: Windowing Techniques (Rectangular, Hamming, Hanning, Blackman).
- **Lecture 23:** Optimal FIR Filter Design: Parks-McClellan Remez Exchange Algorithm.

### Module 4: DSP Architecture, Finite Word-Length & EE Applications (Lectures 24–30)
- **Lecture 24:** Fixed-Point vs Floating-Point Arithmetic Architectures in DSP Processors.
- **Lecture 25:** Finite Word-Length Effects: Coefficient Quantization & Truncation Noise.
- **Lecture 26:** Limit Cycles & Zero-Input Overflow Oscillations in Recursive IIR Filters.
- **Lecture 27:** Architecture of C2000 & TMS320C6748 Hardware DSP Processors (Harvard, MAC units).
- **Lecture 28:** Power System Application 1: Real-time Harmonic Extraction in Active Power Filters.
- **Lecture 29:** Power System Application 2: Digital Distance Protection Relay Phasor Estimation.
- **Lecture 30:** Comprehensive DSP System Design & Performance Verification.

---

# Section 2: Synthesis of Standard Reference Textbooks

1. **John G. Proakis & Dimitris G. Manolakis**, *Digital Signal Processing: Principles, Algorithms, and Applications*, Pearson.
   - *Key takeaway:* Gold standard textbook for DFT/FFT derivations, IIR/FIR synthesis, and multirate DSP.
2. **Alan V. Oppenheim & Ronald W. Schafer**, *Discrete-Time Signal Processing*, Pearson.
   - *Key takeaway:* Unmatched mathematical rigor in Z-transform ROC analysis, phase response, and Hilbert transforms.
3. **Sanjit K. Mitra**, *Digital Signal Processing: A Computer-Based Approach*, McGraw Hill.
   - *Key takeaway:* Algorithmic clarity, computational structures (lattice/cascade/parallel), and MATLAB implementations.

---

# Section 3: Diagnostic Misconception Matrix

| Misconception | Root Cause | Pedagogical Correction Strategy |
| :--- | :--- | :--- |
| **1. "Circular convolution of two N-point sequences equals linear convolution."** | Confusing periodic expansion with linear shift. | Show that circular convolution wraps around modulo $N$. Zero-padding both sequences to length $L \ge N_1 + N_2 - 1$ is mandatory to match linear convolution. |
| **2. "Bilinear transformation distorts the stability of analog filters."** | Misunderstanding conformal mapping. | Prove mathematically that Bilinear Transform maps entire left-half s-plane ($\text{Re}\{s\} < 0$) strictly inside the unit circle $|z| < 1$, unconditionally preserving stability. |
| **3. "FIR filters can be unstable if poles are placed incorrectly."** | Overlooking FIR system function definitions. | Remind students that FIR filter system function $H(z) = \sum_{n=0}^{M} h[n] z^{-n}$ has all $M$ poles fixed at the origin $z=0$, rendering FIR filters inherently stable. |
| **4. "FFT calculates an approximation of the DFT."** | Confusing computational acceleration with mathematical approximation. | Emphasize that FFT is an *exact* mathematical recalculation of the DFT, yielding identical numbers while replacing $N^2$ multiplications with $N \log_2 N$. |

---

# Section 4: Comprehensive Question Bank & Marking Rubrics

### Question 1 (10 Marks) — Bilinear Transformation Second-Order Butterworth Filter
Design a 2nd-order digital low-pass Butterworth filter with a 3-dB cutoff frequency $\omega_c = 0.2\pi$ rad/sample and sampling period $T_s = 1\text{ s}$.
(a) Compute the pre-warped analog cutoff frequency $\Omega_c$. (2 Marks)  
(b) Obtain the normalized analog Butterworth transfer function $H_a(s_{norm})$ and scale it to $\Omega_c$. (3 Marks)  
(c) Apply the Bilinear Transformation to obtain the discrete transfer function $H(z)$. (5 Marks)

**Marking Rubric:**
- (a) $\Omega_c = \frac{2}{T_s} \tan\left( \frac{\omega_c}{2} \right) = 2 \tan(0.1\pi) = 2(0.3249) = 0.6498\text{ rad/s}$ (2 Marks).
- (b) $H_a(s) = \frac{\Omega_c^2}{s^2 + \sqrt{2} \Omega_c s + \Omega_c^2} = \frac{0.4223}{s^2 + 0.9189 s + 0.4223}$ (3 Marks).
- (c) Substituting $s = 2 \frac{1-z^{-1}}{1+z^{-1}}$: $H(z) = \frac{0.4223}{\left(2 \frac{1-z^{-1}}{1+z^{-1}}\right)^2 + 0.9189 \left(2 \frac{1-z^{-1}}{1+z^{-1}}\right) + 0.4223}$ (2 Marks); Algebraic simplification yielding $H(z) = \frac{0.06745 (1 + 2z^{-1} + z^{-2})}{1 - 1.143 z^{-1} + 0.4128 z^{-2}}$ (3 Marks).

---
