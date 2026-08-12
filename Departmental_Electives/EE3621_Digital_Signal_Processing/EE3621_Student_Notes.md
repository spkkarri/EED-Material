# EE3621: Digital Signal Processing — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE3621  
**Course Title:** Digital Signal Processing  
**Target Audience:** Undergraduate Electrical Engineering Students  
**Prerequisites:** Signals and Systems (EC1521), Mathematics (Calculus, Complex Variables, Linear Algebra), Programming in MATLAB/Python.

---

# Module 1: Discrete-Time Signals, LTI Systems & Z-Transform

## 1.1 Linear Shift-Invariant (LSI) Systems & Convolution
A discrete-time LTI system transforms input $x[n]$ to output $y[n]$ via linear convolution with impulse response $h[n]$:
$$y[n] = x[n] * h[n] = \sum_{k=-\infty}^{\infty} x[k] h[n-k]$$

### 1.1.1 Stability & Causality Conditions
1. **Causality:** $h[n] = 0$ for $n < 0$.
2. **BIBO Stability:** $\sum_{n=-\infty}^{\infty} |h[n]| < \infty$.

---

## 1.2 Z-Transform & Region of Convergence (ROC)

### 1.2.1 Definition & Properties
The bilateral Z-Transform of discrete sequence $x[n]$ is:
$$X(z) = \mathcal{Z}\{x[n]\} = \sum_{n=-\infty}^{\infty} x[n] z^{-n}$$
where $z = r e^{j\omega} \in \mathbb{C}$.

### 1.2.2 Inverse Z-Transform via Residue Theorem
$$x[n] = \frac{1}{2\pi j} \oint_C X(z) z^{n-1} dz = \sum \text{Residues of } \left[ X(z) z^{n-1} \right] \text{ inside contour } C$$

---

# Module 2: Discrete Fourier Transform (DFT) & Fast Fourier Transform (FFT)

## 2.1 The Discrete Fourier Transform (DFT)

Given an $N$-point sequence $x[n]$ ($0 \le n \le N-1$):
$$X[k] = \sum_{n=0}^{N-1} x[n] W_N^{kn}, \quad 0 \le k \le N-1$$
where twiddle factor $W_N = e^{-j \frac{2\pi}{N}}$.

Inverse DFT (IDFT):
$$x[n] = \frac{1}{N} \sum_{k=0}^{N-1} X[k] W_N^{-kn}, \quad 0 \le n \le N-1$$

---

## 2.2 First-Principles Derivation of Radix-2 Decimation-In-Time (DIT) FFT

Direct DFT computation requires $N^2$ complex multiplications and $N(N-1)$ complex additions.
For $N = 2^M$, decompose $x[n]$ into even-indexed $x_e[n] = x[2n]$ and odd-indexed $x_o[n] = x[2n+1]$ ($n = 0, 1, \dots, N/2 - 1$):

$$X[k] = \sum_{n=0}^{N-1} x[n] W_N^{kn} = \sum_{n=0}^{N/2-1} x[2n] W_N^{k(2n)} + \sum_{n=0}^{N/2-1} x[2n+1] W_N^{k(2n+1)}$$

Using twiddle factor identity $W_N^{2kn} = e^{-j \frac{2\pi}{N} (2kn)} = e^{-j \frac{2\pi}{N/2} kn} = W_{N/2}^{kn}$:
$$X[k] = \sum_{n=0}^{N/2-1} x_e[n] W_{N/2}^{kn} + W_N^k \sum_{n=0}^{N/2-1} x_o[n] W_{N/2}^{kn}$$
$$X[k] = E[k] + W_N^k O[k] \quad \blacksquare$$

Using periodic property $W_N^{k + N/2} = -W_N^k$:
$$X\left[k + \frac{N}{2}\right] = E[k] - W_N^k O[k] \quad \blacksquare$$

```
           E[k] --------(+)-------------> X[k]
                          \          /
                           \        /
                            \      /
                             \    /
                              \  /
                               \/
                               /\
                              /  \
                             /    \
                            /      \
                           /        \
           O[k] ---(W_N^k)--------(-)----> X[k + N/2]
```

This butterfly operation reduces computational complexity from $\mathcal{O}(N^2)$ to $\mathcal{O}(N \log_2 N)$.

---

## 2.3 Solved Numerical Problems

### Numerical 2.1: 4-Point DIT-FFT Computation Step-by-Step
**Problem Statement:** Given 4-point sequence $x[n] = [1, 2, 3, 4]$ for $n = 0, 1, 2, 3$. Compute its 4-point DFT $X[k]$ using Radix-2 DIT-FFT algorithm.

**Solution:**
1. **Bit Reversal Input Indexing ($N=4, 2 \text{ bits}$):**
   - $n=0 (00_2) \to 00_2 = 0 \implies x[0] = 1$
   - $n=1 (01_2) \to 10_2 = 2 \implies x[2] = 3$  (Even sequence: $x_e = [1, 3]$)
   - $n=2 (10_2) \to 01_2 = 1 \implies x[1] = 2$
   - $n=3 (11_2) \to 11_2 = 3 \implies x[3] = 4$  (Odd sequence: $x_o = [2, 4]$)

2. **Stage 1 (2-Point DFTs):**
   - $E[0] = x[0] + W_2^0 x[2] = 1 + (1)(3) = 4$
   - $E[1] = x[0] - W_2^0 x[2] = 1 - 3 = -2$
   - $O[0] = x[1] + W_2^0 x[3] = 2 + (1)(4) = 6$
   - $O[1] = x[1] - W_2^0 x[3] = 2 - 4 = -2$

3. **Stage 2 (4-Point Recombination):**
   Twiddle factors: $W_4^0 = 1$, $W_4^1 = e^{-j 2\pi/4} = -j$.
   - $X[0] = E[0] + W_4^0 O[0] = 4 + (1)(6) = 10$
   - $X[1] = E[1] + W_4^1 O[1] = -2 + (-j)(-2) = -2 + 2j$
   - $X[2] = E[0] - W_4^0 O[0] = 4 - (1)(6) = -2$
   - $X[3] = E[1] - W_4^1 O[1] = -2 - (-j)(-2) = -2 - 2j$

   Final DFT: $X[k] = [10, -2+2j, -2, -2-2j] \quad \blacksquare$

---

# Module 3: Digital Filter Design (IIR & FIR Filters)

## 3.1 Bilinear Transformation Method for IIR Filter Design

Converts continuous-time transfer function $H_a(s)$ to discrete $H(z)$ via conformal mapping:
$$s = \frac{2}{T_s} \left( \frac{1 - z^{-1}}{1 + z^{-1}} \right)$$

### 3.1.1 Frequency Warping & Pre-Warping Formula
Analog frequency $\Omega$ and digital frequency $\omega$ are related non-linearly:
$$\Omega = \frac{2}{T_s} \tan\left( \frac{\omega}{2} \right) \quad \blacksquare$$

To design digital filter with cutoff $\omega_c$, pre-warp analog prototype cutoff frequency:
$$\Omega_c = \frac{2}{T_s} \tan\left( \frac{\omega_c}{2} \right)$$

---

# Module 4: Hardware DSP Architecture & Power System Applications

## 4.1 Digital Protective Relaying & Power Quality FFT Extraction

```
[CT/PT 50Hz Signal] --> [Anti-Aliasing LPF] --> [16-bit ADC] --> [DSP TMS320C6748] --> [50Hz Phasor / Harmonics] --> [Trip Logic]
```

---
