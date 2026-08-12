# EE1011: Basic Electrical Circuits — Comprehensive Student Lecture Notes

---

## Course Overview & Prerequisites
**Course Code:** EE1011  
**Course Title:** Basic Electrical Circuits  
**Target Audience:** Undergraduate Electrical Engineering & Engineering Core  
**Prerequisites:** Single-Variable & Multi-Variable Calculus, Introductory Classical Physics (Electricity & Magnetism), Linear Algebra (Matrices and Vector Spaces)

---

# Module 1: DC Circuit Analysis & Network Graph Theory

## 1.1 First-Principles Derivation of Fundamental Circuit Laws

### 1.1.1 Kirchhoff's Current Law (KCL) — Conservation of Electric Charge
Kirchhoff's Current Law states that the algebraic sum of currents entering any node (or closed boundary) in an electrical network is identically zero at every instant of time:
$$\sum_{k=1}^{n} i_k(t) = 0$$

#### Derivation from First Principles (Continuity Equation of Electromagnetism):
From Maxwell's field equations, the local conservation of charge is expressed by the continuity equation:
$$\nabla \cdot \mathbf{J} + \frac{\partial \rho_v}{\partial t} = 0$$
where $\mathbf{J}$ is the current density vector ($\text{A/m}^2$) and $\rho_v$ is the volume charge density ($\text{C/m}^3$).

Integrating this continuity equation over a bounded control volume $V$ enclosing a circuit node (with surface boundary $S = \partial V$):
$$\iiint_V \left( \nabla \cdot \mathbf{J} \right) dV + \iiint_V \frac{\partial \rho_v}{\partial t} dV = 0$$

Applying Gauss's Divergence Theorem to the spatial integral:
$$\iint_S \mathbf{J} \cdot d\mathbf{A} + \frac{d}{dt} \iiint_V \rho_v dV = 0$$

Let $Q_{inside}(t) = \iiint_V \rho_v dV$ be the net charge stored inside the node boundary $V$. Under the **lumped circuit element approximation** (quasi-static electromagnetic conditions where physical dimensions of the circuit components are negligible compared to the operational wavelength $\lambda = c/f$), charge accumulation inside an ideal lumped node is zero:
$$\frac{dQ_{inside}}{dt} = 0$$

Thus:
$$\iint_S \mathbf{J} \cdot d\mathbf{A} = 0$$

If $n$ conductive conductors intersect at the node boundary $S$, the surface integral decomposes into discrete conductor currents $i_k(t) = \iint_{S_k} \mathbf{J} \cdot d\mathbf{A}_k$:
$$\sum_{k=1}^{n} i_k(t) = 0 \quad \blacksquare$$

---

### 1.1.2 Kirchhoff's Voltage Law (KVL) — Conservation of Energy
Kirchhoff's Voltage Law states that the algebraic sum of electrical potential differences (voltages) around any closed path (loop) in a network is zero:
$$\sum_{k=1}^{m} v_k(t) = 0$$

#### Derivation from First Principles (Faraday-Maxwell Law):
Maxwell's equation governing the electric field $\mathbf{E}$ is:
$$\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}$$

Integrating both sides over an open surface $S$ bounded by a closed spatial contour $C$ (the loop):
$$\iint_S (\nabla \times \mathbf{E}) \cdot d\mathbf{A} = -\iint_S \frac{\partial \mathbf{B}}{\partial t} \cdot d\mathbf{A}$$

Applying Stokes' Theorem to the line integral around contour $C$:
$$\oint_C \mathbf{E} \cdot d\mathbf{l} = -\frac{d}{dt} \iint_S \mathbf{B} \cdot d\mathbf{A} = -\frac{d\Phi_m}{dt}$$

Under the **lumped parameter assumption**, all magnetic flux $\Phi_m$ is tightly confined inside discrete inductive elements (or is zero in pure DC steady-state analysis), so the external rate of magnetic flux change bounded by the loop contour is zero:
$$\frac{d\Phi_m}{dt} = 0 \implies \oint_C \mathbf{E} \cdot d\mathbf{l} = 0$$

Since the electric field $\mathbf{E}$ is conservative in quasi-static conditions, $\mathbf{E} = -\nabla V$, where $V$ is the scalar electrostatic potential. Evaluating the line integral along discrete branches $1, 2, \dots, m$ connecting node potential differences $v_k = V_{a,k} - V_{b,k}$:
$$\sum_{k=1}^{m} v_k(t) = \sum_{k=1}^{m} \int_{a_k}^{b_k} \mathbf{E} \cdot d\mathbf{l} = 0 \quad \blacksquare$$

---

## 1.2 Systemic DC Analysis Methods

### 1.2.1 Nodal Analysis & Supernode Formulation
Nodal analysis uses node voltages as independent variables.

#### General Algorithm:
1. Select a reference node (ground, $V=0\text{ V}$).
2. Label non-reference node voltages $V_1, V_2, \dots, V_{N-1}$ relative to reference.
3. Apply KCL at each non-reference node using Ohm's Law branch currents: $i_{ab} = \frac{V_a - V_b}{R}$.

#### Matrix Formulation $[G][V] = [I]$:
For an $N$-node network with independent current sources:
$$\begin{bmatrix} 
G_{11} & G_{12} & \dots & G_{1n} \\
G_{21} & G_{22} & \dots & G_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
G_{n1} & G_{n2} & \dots & G_{nn}
\end{bmatrix}
\begin{bmatrix}
V_1 \\ V_2 \\ \vdots \\ V_n
\end{bmatrix}
=
\begin{bmatrix}
I_1 \\ I_2 \\ \vdots \\ I_n
\end{bmatrix}$$
where:
- $G_{ii}$ = Sum of conductances connected to node $i$ (Self-conductance, positive).
- $G_{ij} = G_{ji}$ = Negative of conductance connected directly between node $i$ and node $j$ (Mutual conductance).
- $I_i$ = Net sum of independent current sources entering node $i$.

#### Supernode Concept:
When a voltage source (dependent or independent) is connected between two non-reference nodes $a$ and $b$:
1. Enclose the voltage source and its attached nodes in a generalized boundary called a **Supernode**.
2. Write a single KCL equation for the supernode boundary.
3. Supplement with the constraint equation: $V_a - V_b = V_s$.

```
           +-------------------- Supernode Boundary --------------------+
           |                                                            |
           |        Node a            (Vs)            Node b            |
    o------+-------(o)-------------+(+) (-)-------------(o)-------------+------o
           |        |                                    |              |
          [R1]      |                                   [R2]            |
           |        |                                    |              |
           +--------+------------------------------------+--------------+
```

---

### 1.2.2 Mesh Analysis & Supermesh Formulation
Mesh analysis uses planar loop (mesh) currents as variables.

#### General Algorithm:
1. Identify $M$ fundamental planar meshes.
2. Assign mesh currents $I_1, I_2, \dots, I_M$ in clockwise direction.
3. Apply KVL around each mesh.

#### Matrix Formulation $[R][I] = [V]$:
$$\begin{bmatrix}
R_{11} & R_{12} & \dots & R_{1M} \\
R_{21} & R_{22} & \dots & R_{2M} \\
\vdots & \vdots & \ddots & \vdots \\
R_{M1} & R_{M2} & \dots & R_{MM}
\end{bmatrix}
\begin{bmatrix}
I_1 \\ I_2 \\ \vdots \\ I_M
\end{bmatrix}
=
\begin{bmatrix}
V_1 \\ V_2 \\ \vdots \\ V_M
\end{bmatrix}$$
where:
- $R_{kk}$ = Sum of resistances bounding mesh $k$ (Self-resistance).
- $R_{jk} = R_{kj}$ = Negative sum of resistances shared between mesh $j$ and mesh $k$.
- $V_k$ = Net algebraic sum of voltage rises in the direction of $I_k$.

#### Supermesh Concept:
When an independent or dependent current source lies strictly on a branch shared between two adjacent meshes:
1. Remove the current source branch mentally to form a combined macro-loop called a **Supermesh**.
2. Write one KVL equation around the perimeter of the supermesh.
3. Supplement with the current source constraint: $I_{mesh,2} - I_{mesh,1} = I_s$.

---

## 1.3 Topological Graph Theory & Incidence Matrices

Network topology abstracts physical circuit components into directed graph elements (nodes and edges/branches).

```
   (1)--------[Branch 1]------->(2)
    | \                          |
    |  \                         |
[Br 2] [Br 3]                 [Br 4]
    |    \                       |
    v     v                      v
   (3)--------[Branch 5]------->(4)
```

### Definitions:
- **Graph $G = (V, E)$**: Set of vertices (nodes, $|V| = n$) and edges (branches, $|E| = b$).
- **Tree ($T$)**: A connected subgraph containing all $n$ nodes of $G$ but no closed loops (cycles).
  - Number of Tree Branches (Twigs): $b_t = n - 1$.
- **Co-tree ($T'$)**: The complement of tree $T$, containing remaining branches called Links (or Chords).
  - Number of Links (Chords): $l = b - b_t = b - n + 1$.
- **Fundamental Loop (Tie-set)**: A loop formed by adding exactly one link from the co-tree to a tree. Total fundamental loops = $l = b - n + 1$.
- **Fundamental Cut-set**: A minimal set of edges whose removal disconnects the graph into two subgraphs, containing exactly one twig. Total fundamental cut-sets = $n - 1$.

---

### 1.3.1 Matrix Representations & First-Principles Derivations

#### 1. Complete Incidence Matrix $\mathbf{A}_a$ ($(n \times b)$):
Element $a_{ij}$ of $\mathbf{A}_a$ is defined as:
$$a_{ij} = \begin{cases} 
+1 & \text{if branch } j \text{ is incident to node } i \text{ and directed away from it} \\
-1 & \text{if branch } j \text{ is incident to node } i \text{ and directed towards it} \\
0 & \text{if branch } j \text{ is not incident to node } i
\end{cases}$$

#### 2. Reduced Incidence Matrix $\mathbf{A}$ ($((n-1) \times b)$):
Obtained by deleting the row corresponding to the reference (datum) node from $\mathbf{A}_a$. Rank of $\mathbf{A} = n - 1$.

**KCL in Topological Form:**
$$\mathbf{A} \cdot \mathbf{I}_{b} = \mathbf{0}$$
where $\mathbf{I}_b = [i_1, i_2, \dots, i_b]^T$ is the branch current vector.

---

#### 3. Fundamental Tie-Set Matrix $\mathbf{B}_f$ ($(l \times b)$):
$$b_{ij} = \begin{cases}
+1 & \text{if branch } j \text{ is in tie-set } i \text{ and its reference direction agrees with link direction} \\
-1 & \text{if branch } j \text{ is in tie-set } i \text{ and its reference direction opposes link direction} \\
0 & \text{if branch } j \text{ is not in tie-set } i
\end{cases}$$

Partitioned into twig and link columns:
$$\mathbf{B}_f = \begin{bmatrix} \mathbf{B}_{ft} & \mathbf{I}_l \end{bmatrix}$$
where $\mathbf{I}_l$ is the $(l \times l)$ identity matrix corresponding to links.

**KVL in Topological Form:**
$$\mathbf{B}_f \cdot \mathbf{V}_{b} = \mathbf{0}$$
where $\mathbf{V}_b = [v_1, v_2, \dots, v_b]^T$ is the branch voltage vector.

---

#### 4. Fundamental Cut-Set Matrix $\mathbf{C}_f$ ($((n-1) \times b)$):
$$c_{ij} = \begin{cases}
+1 & \text{if branch } j \text{ is in cut-set } i \text{ and agrees with twig orientation} \\
-1 & \text{if branch } j \text{ is in cut-set } i \text{ and opposes twig orientation} \\
0 & \text{if branch } j \text{ is not in cut-set } i
\end{cases}$$

Partitioned into twig and link columns:
$$\mathbf{C}_f = \begin{bmatrix} \mathbf{I}_{n-1} & \mathbf{C}_{fl} \end{bmatrix}$$

---

### Theorem: Fundamental Orthogonality Relationship ($\mathbf{A} \cdot \mathbf{B}_f^T = \mathbf{0}$ and $\mathbf{C}_f \cdot \mathbf{B}_f^T = \mathbf{0}$)

#### First-Principles Derivation of $\mathbf{C}_f \cdot \mathbf{B}_f^T = \mathbf{0}$:
Branch voltages can be expressed in terms of node-pair potentials $\mathbf{V}_n$ or twig voltages $\mathbf{V}_t$:
$$\mathbf{V}_b = \mathbf{C}_f^T \mathbf{V}_t$$

Substitute $\mathbf{V}_b$ into KVL topological equation $\mathbf{B}_f \mathbf{V}_b = \mathbf{0}$:
$$\mathbf{B}_f \left( \mathbf{C}_f^T \mathbf{V}_t \right) = \mathbf{0}$$

Since this must hold for arbitrary non-zero twig voltages $\mathbf{V}_t$:
$$\mathbf{B}_f \mathbf{C}_f^T = \mathbf{0} \iff \mathbf{C}_f \mathbf{B}_f^T = \mathbf{0}$$

Substituting partitioned matrices:
$$\begin{bmatrix} \mathbf{I}_{n-1} & \mathbf{C}_{fl} \end{bmatrix} \begin{bmatrix} \mathbf{B}_{ft}^T \\ \mathbf{I}_l \end{bmatrix} = \mathbf{0} \implies \mathbf{B}_{ft}^T + \mathbf{C}_{fl} = \mathbf{0} \implies \mathbf{C}_{fl} = -\mathbf{B}_{ft}^T \quad \blacksquare$$

---

## 1.4 Star-Delta ($\Delta - Y$) Transformation Derivation

```
    DELTA (Δ) NETWORK                       STAR (Y) NETWORK
           Node A                                 Node A
             o                                      o
            / \                                     |
           /   \                                   [Ra]
        [Rca] [Rab]                                 |
         /       \                                  o Node N
        /         \                               /   \
       o-----------o                             [Rb] [Rc]
    Node C  [Rbc] Node B                        /       \
                                               o         o
                                            Node B     Node C
```

To establish exact operational equivalence between a 3-terminal Delta ($\Delta$) network ($R_{ab}, R_{bc}, R_{ca}$) and Star ($Y$) network ($R_a, R_b, R_c$), terminal resistances measured between any pair of terminals with the third terminal open-circuited must be identical.

### 1. Terminal Pair A-B (Terminal C Open):
- In Delta: $R_{AB, \Delta} = R_{ab} \parallel (R_{bc} + R_{ca}) = \frac{R_{ab}(R_{bc} + R_{ca})}{R_{ab} + R_{bc} + R_{ca}}$
- In Star: $R_{AB, Y} = R_a + R_b$

Equating:
$$R_a + R_b = \frac{R_{ab} R_{bc} + R_{ab} R_{ca}}{R_{ab} + R_{bc} + R_{ca}} \quad \text{--- (Eq. 1)}$$

### 2. Terminal Pair B-C (Terminal A Open):
$$R_b + R_c = \frac{R_{bc} R_{ab} + R_{bc} R_{ca}}{R_{ab} + R_{bc} + R_{ca}} \quad \text{--- (Eq. 2)}$$

### 3. Terminal Pair C-A (Terminal B Open):
$$R_c + R_a = \frac{R_{ca} R_{ab} + R_{ca} R_{bc}}{R_{ab} + R_{bc} + R_{ca}} \quad \text{--- (Eq. 3)}$$

---

### Derivation of Delta to Star ($\Delta \to Y$):
Add Eq. 1, Eq. 2, and Eq. 3 together:
$$2(R_a + R_b + R_c) = \frac{2(R_{ab} R_{bc} + R_{bc} R_{ca} + R_{ca} R_{ab})}{R_{ab} + R_{bc} + R_{ca}}$$
$$R_a + R_b + R_c = \frac{R_{ab} R_{bc} + R_{bc} R_{ca} + R_{ca} R_{ab}}{R_{ab} + R_{bc} + R_{ca}} \quad \text{--- (Eq. 4)}$$

Subtract Eq. 2 from Eq. 4:
$$R_a = \frac{R_{ab} R_{ca}}{R_{ab} + R_{bc} + R_{ca}} \quad \blacksquare$$

Subtract Eq. 3 from Eq. 4:
$$R_b = \frac{R_{ab} R_{bc}}{R_{ab} + R_{bc} + R_{ca}} \quad \blacksquare$$

Subtract Eq. 1 from Eq. 4:
$$R_c = \frac{R_{bc} R_{ca}}{R_{ab} + R_{bc} + R_{ca}} \quad \blacksquare$$

---

### Derivation of Star to Delta ($Y \to \Delta$):
Multiply Star resistances pairwise ($R_a R_b + R_b R_c + R_c R_a$):
$$R_a R_b + R_b R_c + R_c R_a = \frac{(R_{ab} R_{bc} R_{ca})(R_{ab} + R_{bc} + R_{ca})}{(R_{ab} + R_{bc} + R_{ca})^2} = \frac{R_{ab} R_{bc} R_{ca}}{R_{ab} + R_{bc} + R_{ca}}$$

Divide this sum by $R_c$:
$$\frac{R_a R_b + R_b R_c + R_c R_a}{R_c} = \frac{\frac{R_{ab} R_{bc} R_{ca}}{R_{ab} + R_{bc} + R_{ca}}}{\frac{R_{bc} R_{ca}}{R_{ab} + R_{bc} + R_{ca}}} = R_{ab}$$

Hence:
$$R_{ab} = R_a + R_b + \frac{R_a R_b}{R_c} \quad \blacksquare$$
$$R_{bc} = R_b + R_c + \frac{R_b R_c}{R_a} \quad \blacksquare$$
$$R_{ca} = R_c + R_a + \frac{R_c R_a}{R_b} \quad \blacksquare$$

---

## 1.5 Module 1 Solved Numerical Examples

### Example 1.1: Bridge Circuit Analysis via Nodal & Delta-Star Transformation
**Problem Statement:** Find the total equivalent resistance $R_{in}$ looking into terminals A-B of the bridge circuit shown below, and determine the current drawn from a 100 V DC source.

```
       A o----------------+----------------+
                          |                |
                         [R1=10Ω]         [R2=20Ω]
                          |                |
                          +----[R5=30Ω]----+ C
                          | B              |
                         [R3=40Ω]         [R4=50Ω]
                          |                |
       D o----------------+----------------+
```

#### Solution:

**Method 1: Delta to Star Conversion**
Consider the upper Delta formed by nodes A, B, C with branches $R_1 = 10\ \Omega, R_2 = 20\ \Omega, R_5 = 30\ \Omega$.
Sum of delta resistances: $R_\Delta = 10 + 20 + 30 = 60\ \Omega$.

Transforming to Star resistors connected to central node $N$:
$$R_A = \frac{R_1 R_2}{R_\Delta} = \frac{10 \times 20}{60} = \frac{200}{60} = 3.333\ \Omega$$
$$R_B = \frac{R_1 R_5}{R_\Delta} = \frac{10 \times 30}{60} = \frac{300}{60} = 5.000\ \Omega$$
$$R_C = \frac{R_2 R_5}{R_\Delta} = \frac{20 \times 30}{60} = \frac{600}{60} = 10.000\ \Omega$$

Now the branch from Node B to D has resistance:
$$R_{BD} = R_B + R_3 = 5.0 + 40 = 45.0\ \Omega$$
The branch from Node C to D has resistance:
$$R_{CD} = R_C + R_4 = 10.0 + 50 = 60.0\ \Omega$$

Parallel combination of these two legs:
$$R_{parallel} = \frac{R_{BD} \times R_{CD}}{R_{BD} + R_{CD}} = \frac{45 \times 60}{45 + 60} = \frac{2700}{105} = 25.714\ \Omega$$

Total input resistance $R_{in}$:
$$R_{in} = R_A + R_{parallel} = 3.333 + 25.714 = 29.048\ \Omega$$

Current supplied by $100\text{ V}$ source:
$$I_s = \frac{V_s}{R_{in}} = \frac{100}{29.048} = 3.442\text{ A}$$

---

### Example 1.2: Topological Matrix Analysis of Graph
**Problem Statement:** A circuit has 4 nodes and 5 branches. The reduced incidence matrix $\mathbf{A}$ relative to node 4 is:
$$\mathbf{A} = \begin{bmatrix} 
1 & 1 & 0 & 0 & 0 \\
0 & -1 & 1 & 1 & 0 \\
0 & 0 & 0 & -1 & 1 
\end{bmatrix}$$
Select branches 1, 3, 5 as a Tree. Construct the Fundamental Tie-Set Matrix $\mathbf{B}_f$ and verify $\mathbf{A} \mathbf{B}_f^T = \mathbf{0}$.

#### Solution:
Number of nodes $n = 4$, Number of branches $b = 5$.
Twigs of tree $T = \{1, 3, 5\}$ ($b_t = n - 1 = 3$).
Links of co-tree $T' = \{2, 4\}$ ($l = b - n + 1 = 5 - 4 + 1 = 2$).

Rearrange columns of $\mathbf{A}$ into Twig submatrix $\mathbf{A}_t$ (cols 1, 3, 5) and Link submatrix $\mathbf{A}_l$ (cols 2, 4):
$$\mathbf{A}_t = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix} = \mathbf{I}_3$$
$$\mathbf{A}_l = \begin{bmatrix} 1 & 0 \\ -1 & 1 \\ 0 & -1 \end{bmatrix}$$

Using topological relationship $\mathbf{B}_{ft} = -\mathbf{A}_l^T (\mathbf{A}_t^{-1})^T$:
Since $\mathbf{A}_t = \mathbf{I}_3$:
$$\mathbf{B}_{ft} = -\mathbf{A}_l^T = -\begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \end{bmatrix} = \begin{bmatrix} -1 & 1 & 0 \\ 0 & -1 & 1 \end{bmatrix}$$

The complete Fundamental Tie-set matrix $\mathbf{B}_f = [\mathbf{B}_{ft} \mid \mathbf{I}_l]$ with columns ordered as $(1, 3, 5, 2, 4)$:
$$\mathbf{B}_f = \begin{bmatrix} 
-1 & 1 & 0 & 1 & 0 \\
0 & -1 & 1 & 0 & 1
\end{bmatrix}$$

Re-ordering columns back to standard branch order $(1, 2, 3, 4, 5)$:
$$\mathbf{B}_f = \begin{bmatrix}
-1 & 1 & 1 & 0 & 0 \\
0 & 0 & -1 & 1 & 1
\end{bmatrix}$$

Verification of Orthogonality $\mathbf{A} \mathbf{B}_f^T$:
$$\mathbf{A} \mathbf{B}_f^T = \begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & -1 & 1 & 1 & 0 \\ 0 & 0 & 0 & -1 & 1 \end{bmatrix}
\begin{bmatrix} -1 & 0 \\ 1 & 0 \\ 1 & -1 \\ 0 & 1 \\ 0 & 1 \end{bmatrix}
= \begin{bmatrix} 1(-1)+1(1) & 0 \\ -1(1)+1(1)+1(0) & 1(-1)+1(1) \\ -1(0)+1(1) & -1(1)+1(1) \end{bmatrix}
= \begin{bmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix} \quad \blacksquare$$

---

# Module 2: Sinusoidal AC Single-Phase Circuits

## 2.1 Waveform Definitions & Calculus Derivations

For a periodic signal $v(t)$ of period $T$ (where frequency $f = 1/T$ and angular frequency $\omega = 2\pi f$):
- **Root-Mean-Square (RMS) Value:**
  $$V_{rms} = \sqrt{\frac{1}{T} \int_{0}^{T} v^2(t) \, dt}$$
- **Average Value (over half-cycle for symmetric AC):**
  $$V_{avg} = \frac{2}{T} \int_{0}^{T/2} |v(t)| \, dt$$
- **Form Factor ($K_f$):**
  $$K_f = \frac{V_{rms}}{V_{avg}}$$
- **Peak (Crest) Factor ($K_p$):**
  $$K_p = \frac{V_{peak}}{V_{rms}}$$

---

### Derivation 2.1.1: Standard Sinusoidal Wave
Signal: $v(t) = V_m \sin(\omega t)$, $T = \frac{2\pi}{\omega}$.

```
  v(t) ^
   Vm  |      .--.
       |     /    \
    0  +----+------+----+--> wt
       |   /        \  2π
  -Vm  |  '          '
```

#### RMS Value Derivation:
$$V_{rms}^2 = \frac{1}{2\pi} \int_{0}^{2\pi} V_m^2 \sin^2(\theta) \, d\theta = \frac{V_m^2}{2\pi} \int_{0}^{2\pi} \left( \frac{1 - \cos(2\theta)}{2} \right) d\theta$$
$$V_{rms}^2 = \frac{V_m^2}{4\pi} \left[ \theta - \frac{\sin(2\theta)}{2} \right]_{0}^{2\pi} = \frac{V_m^2}{4\pi} (2\pi - 0) = \frac{V_m^2}{2}$$
$$\implies V_{rms} = \frac{V_m}{\sqrt{2}} \approx 0.7071 V_m \quad \blacksquare$$

#### Average Value Derivation:
$$V_{avg} = \frac{1}{\pi} \int_{0}^{\pi} V_m \sin(\theta) \, d\theta = \frac{V_m}{\pi} [-\cos(\theta)]_{0}^{\pi} = \frac{V_m}{\pi} (-(-1) - (-1)) = \frac{2V_m}{\pi} \approx 0.6366 V_m \quad \blacksquare$$

#### Factors:
$$K_f = \frac{V_m / \sqrt{2}}{2V_m / \pi} = \frac{\pi}{2\sqrt{2}} \approx 1.11 \quad \blacksquare$$
$$K_p = \frac{V_m}{V_m / \sqrt{2}} = \sqrt{2} \approx 1.414 \quad \blacksquare$$

---

### Derivation 2.1.2: Symmetric Square Wave
Signal: $v(t) = +V_m$ for $0 \le t < T/2$, and $-V_m$ for $T/2 \le t < T$.

```
  v(t) ^
   Vm  +------+
       |      |
    0  +------+------+--> t
              |      |  T
  -Vm         +------+
```

#### RMS Value Derivation:
$$V_{rms}^2 = \frac{1}{T} \int_{0}^{T} (\pm V_m)^2 \, dt = \frac{V_m^2}{T} [t]_0^T = V_m^2 \implies V_{rms} = V_m \quad \blacksquare$$

#### Average Value Derivation:
$$V_{avg} = \frac{1}{T/2} \int_{0}^{T/2} V_m \, dt = \frac{V_m}{T/2} \left( \frac{T}{2} \right) = V_m \quad \blacksquare$$

#### Factors:
$$K_f = \frac{V_m}{V_m} = 1.00 \quad \blacksquare$$
$$K_p = \frac{V_m}{V_m} = 1.00 \quad \blacksquare$$

---

### Derivation 2.1.3: Triangular / Sawtooth Wave
Signal: $v(t) = \frac{2V_m}{T/2} t = \frac{4V_m}{T} t$ for $0 \le t \le T/2$.

```
  v(t) ^
   Vm  |  /\
       | /  \
    0  +/----+----+--> t
       |      \  / T
  -Vm  |       \/
```

#### RMS Value Derivation:
$$V_{rms}^2 = \frac{1}{T/2} \int_{0}^{T/2} \left( \frac{4V_m}{T} t \right)^2 dt = \frac{2}{T} \frac{16 V_m^2}{T^2} \int_{0}^{T/2} t^2 \, dt = \frac{32 V_m^2}{T^3} \left[ \frac{t^3}{3} \right]_{0}^{T/2}$$
$$V_{rms}^2 = \frac{32 V_m^2}{T^3} \cdot \frac{T^3}{24} = \frac{32}{24} V_m^2 = \frac{V_m^2}{3}$$
$$\implies V_{rms} = \frac{V_m}{\sqrt{3}} \approx 0.5773 V_m \quad \blacksquare$$

#### Average Value Derivation:
$$V_{avg} = \frac{1}{T/2} \int_{0}^{T/2} \left( \frac{4V_m}{T} t \right) dt = \frac{2}{T} \frac{4V_m}{T} \left[ \frac{t^2}{2} \right]_{0}^{T/2} = \frac{8V_m}{T^2} \cdot \frac{T^2}{8} = \frac{V_m}{2} = 0.5 V_m \quad \blacksquare$$

#### Factors:
$$K_f = \frac{V_m / \sqrt{3}}{V_m / 2} = \frac{2}{\sqrt{3}} \approx 1.1547 \quad \blacksquare$$
$$K_p = \frac{V_m}{V_m / \sqrt{3}} = \sqrt{3} \approx 1.732 \quad \blacksquare$$

---

### Derivation 2.1.4: Trapezoidal Wave
Signal parameterization over half period $T/2$:
Rises linearly from $0$ to $V_m$ over time $t_1$, remains constant at $V_m$ from $t_1$ to $t_2$, and falls linearly to $0$ from $t_2$ to $T/2$.
Let total half period be $T_h = T/2$. For a symmetric trapezoid, let flat top duration be $a \cdot T_h$ ($0 < a < 1$) and rise/fall durations each be $\frac{(1-a)}{2} T_h = b \cdot T_h$.

```
  v(t) ^
   Vm  |   +------+
       |  /        \
    0  +--+--------+--+--> t
          b    a   b  Th
```

#### Analytical Equations for Half Cycle ($0 \le t \le T_h$):
1. Segment 1 ($0 \le t \le b T_h$): $v_1(t) = \frac{V_m}{b T_h} t$
2. Segment 2 ($b T_h \le t \le (b+a) T_h$): $v_2(t) = V_m$
3. Segment 3 ($(b+a) T_h \le t \le T_h$): $v_3(t) = V_m \left( 1 - \frac{t - (b+a)T_h}{b T_h} \right)$

#### Average Value Derivation:
Area under half cycle = Area of trapezoid = $\frac{1}{2} (\text{Base}_1 + \text{Base}_2) \times \text{Height} = \frac{1}{2} (T_h + a T_h) V_m = \frac{V_m T_h (1+a)}{2}$.
$$V_{avg} = \frac{\text{Area}}{T_h} = \frac{V_m (1+a)}{2} \quad \blacksquare$$

#### RMS Value Derivation:
Integrate $v^2(t)$ over half cycle:
$$\int_{0}^{T_h} v^2(t) dt = 2 \int_{0}^{b T_h} \left(\frac{V_m}{b T_h} t\right)^2 dt + \int_{b T_h}^{(b+a)T_h} V_m^2 dt$$
$$= 2 \frac{V_m^2}{b^2 T_h^2} \left[ \frac{b^3 T_h^3}{3} \right] + V_m^2 (a T_h) = V_m^2 T_h \left( \frac{2}{3} b + a \right)$$

Since $2b + a = 1 \implies b = \frac{1-a}{2}$:
$$\int_{0}^{T_h} v^2(t) dt = V_m^2 T_h \left( \frac{2}{3} \frac{1-a}{2} + a \right) = V_m^2 T_h \left( \frac{1-a}{3} + a \right) = V_m^2 T_h \left( \frac{1 + 2a}{3} \right)$$

Therefore:
$$V_{rms} = \sqrt{\frac{1}{T_h} V_m^2 T_h \left( \frac{1 + 2a}{3} \right)} = V_m \sqrt{\frac{1 + 2a}{3}} \quad \blacksquare$$

#### Factors for standard isosceles trapezoid where rise time = flat top time = fall time ($a = 1/3, b = 1/3$):
$$V_{avg} = V_m \frac{1 + 1/3}{2} = \frac{2}{3} V_m \approx 0.667 V_m$$
$$V_{rms} = V_m \sqrt{\frac{1 + 2(1/3)}{3}} = V_m \sqrt{\frac{5}{9}} = \frac{\sqrt{5}}{3} V_m \approx 0.7454 V_m$$
$$K_f = \frac{\sqrt{5}/3}{2/3} = \frac{\sqrt{5}}{2} \approx 1.118 \quad \blacksquare$$
$$K_p = \frac{V_m}{\frac{\sqrt{5}}{3}V_m} = \frac{3}{\sqrt{5}} \approx 1.3416 \quad \blacksquare$$

---

## 2.2 Summary Comparison of Standard Waveforms

| Waveform Type | Equation $v(t)$ | $V_{rms}$ | $V_{avg}$ | Form Factor ($K_f$) | Peak Factor ($K_p$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sinusoidal** | $V_m \sin(\omega t)$ | $\frac{V_m}{\sqrt{2}} \approx 0.707 V_m$ | $\frac{2V_m}{\pi} \approx 0.637 V_m$ | $\frac{\pi}{2\sqrt{2}} \approx 1.11$ | $\sqrt{2} \approx 1.414$ |
| **Square** | $\pm V_m$ | $V_m$ | $V_m$ | $1.00$ | $1.00$ |
| **Triangular/Sawtooth** | Linear ramp | $\frac{V_m}{\sqrt{3}} \approx 0.577 V_m$ | $\frac{V_m}{2} = 0.500 V_m$ | $\frac{2}{\sqrt{3}} \approx 1.155$ | $\sqrt{3} \approx 1.732$ |
| **Trapezoidal** ($a=1/3$) | Flat top $a=1/3$ | $\frac{\sqrt{5}}{3} V_m \approx 0.745 V_m$ | $\frac{2}{3} V_m \approx 0.667 V_m$ | $\frac{\sqrt{5}}{2} \approx 1.118$ | $\frac{3}{\sqrt{5}} \approx 1.342$ |
| **Half-Wave Rectified Sine**| $V_m \sin(\omega t)\ (0 \le \theta \le \pi)$ | $\frac{V_m}{2} = 0.500 V_m$ | $\frac{V_m}{\pi} \approx 0.318 V_m$ | $\frac{\pi}{2} \approx 1.571$ | $2.00$ |
| **Full-Wave Rectified Sine**| $|V_m \sin(\omega t)|$ | $\frac{V_m}{\sqrt{2}} \approx 0.707 V_m$ | $\frac{2V_m}{\pi} \approx 0.637 V_m$ | $\frac{\pi}{2\sqrt{2}} \approx 1.11$ | $\sqrt{2} \approx 1.414$ |

---

## 2.3 Phasor Algebra, Complex Impedance & Power Relations

Euler's Identity: $e^{j\theta} = \cos\theta + j\sin\theta$

A sinusoidal quantity $v(t) = V_m \cos(\omega t + \phi)$ is represented as the real part of a rotating complex vector:
$$v(t) = \text{Re}\left\{ V_m e^{j(\omega t + \phi)} \right\} = \text{Re}\left\{ \sqrt{2} \mathbf{V}_{rms} e^{j\omega t} \right\}$$

Phasor notation (using RMS magnitude):
$$\mathbf{V} = V_{rms} \angle \phi = V_{rms} \cos\phi + j V_{rms} \sin\phi$$

### Complex Impedance & Admittance:
$$\mathbf{Z} = R + jX = |\mathbf{Z}| \angle \theta_Z$$
where:
- Resistance $R = \text{Re}\{\mathbf{Z}\}$, Inductive Reactance $X_L = \omega L$, Capacitive Reactance $X_C = -\frac{1}{\omega C}$.
- Admittance $\mathbf{Y} = \frac{1}{\mathbf{Z}} = G + jB$ ($G$ = Conductance, $B$ = Susceptance).

### Complex Power Vector ($\mathbf{S}$):
$$\mathbf{S} = \mathbf{V} \mathbf{I}^* = P + jQ = |\mathbf{S}| \angle \theta$$
- **Apparent Power ($S$):** $S = |\mathbf{S}| = V_{rms} I_{rms}$ ($\text{VA}$)
- **Active / Real Power ($P$):** $P = \text{Re}\{\mathbf{S}\} = V_{rms} I_{rms} \cos(\theta_v - \theta_i)$ ($\text{W}$)
- **Reactive Power ($Q$):** $Q = \text{Im}\{\mathbf{S}\} = V_{rms} I_{rms} \sin(\theta_v - \theta_i)$ ($\text{VAR}$)
- **Power Factor ($\text{PF}$):** $\text{PF} = \cos(\theta_v - \theta_i) = \frac{P}{S}$

---

## 2.4 Module 2 Solved Numerical Examples

### Example 2.1: RMS and Average of Composite Waveform
**Problem Statement:** A periodic current waveform $i(t)$ consists of a DC component of $6\text{ A}$ superimposed on a sinusoidal AC component $i_{ac}(t) = 10 \sin(100\pi t)\text{ A}$. Calculate the total RMS current and power dissipated in a $5\ \Omega$ resistor.

#### Solution:
Total current: $i(t) = 6 + 10 \sin(100\pi t)\text{ A}$.

By definition:
$$I_{rms}^2 = \frac{1}{T} \int_{0}^{T} [6 + 10 \sin(\omega t)]^2 dt = \frac{1}{T} \int_{0}^{T} [36 + 120 \sin(\omega t) + 100 \sin^2(\omega t)] dt$$

Integral components over complete period $T$:
1. $\frac{1}{T} \int_0^T 36 \, dt = 36$
2. $\frac{1}{T} \int_0^T 120 \sin(\omega t) \, dt = 0$
3. $\frac{1}{T} \int_0^T 100 \sin^2(\omega t) \, dt = 100 \times \frac{1}{2} = 50$

Summing terms:
$$I_{rms}^2 = 36 + 0 + 50 = 86 \implies I_{rms} = \sqrt{86} \approx 9.2736\text{ A}$$

General Formula for superposition of orthogonal DC and AC harmonics:
$$I_{rms} = \sqrt{I_{dc}^2 + I_{1,rms}^2 + I_{2,rms}^2 + \dots} = \sqrt{6^2 + \left(\frac{10}{\sqrt{2}}\right)^2} = \sqrt{36 + 50} = \sqrt{86} = 9.2736\text{ A}$$

Power dissipated in $R = 5\ \Omega$:
$$P = I_{rms}^2 \cdot R = 86 \times 5 = 430\text{ W} \quad \blacksquare$$

---

### Example 2.2: AC Nodal Analysis with Dependent Source
**Problem Statement:** Find node voltage $\mathbf{V}_1$ in the circuit shown below operating at $\omega = 1000\text{ rad/s}$.

```
                 +---[ -j5 Ω ]---+
                 |               |
     (o)---------+-------(o)-----+-------(o)
   Node 1              Node 2           Node 3
 (V1=100<0°)          [ +j10 Ω ]      (Vs = 2 Ix)
     |                     |               |
   [10 Ω]                  |             [ 5 Ω ]
     |                     |               |
    (GND)-----------------(GND)-----------(GND)
```
Current $I_x$ flows from Node 1 to Node 2 through a branch of impedance $\mathbf{Z}_{12} = 10 + j5\ \Omega$.

#### Solution:
Given: Node 1 voltage fixed by independent source: $\mathbf{V}_1 = 100 \angle 0^\circ\text{ V}$.
Branch current $I_x$:
$$\mathbf{I}_x = \frac{\mathbf{V}_1 - \mathbf{V}_2}{10 + j5}$$

Node 3 has dependent source $\mathbf{V}_3 = 2 \mathbf{I}_x$.

Write KCL at Node 2:
$$\frac{\mathbf{V}_2 - \mathbf{V}_1}{10 + j5} + \frac{\mathbf{V}_2}{j10} + \frac{\mathbf{V}_2 - \mathbf{V}_3}{-j5} = 0$$

Substitute $\mathbf{V}_1 = 100$ and $\mathbf{V}_3 = 2 \left(\frac{100 - \mathbf{V}_2}{10 + j5}\right)$:
$$\frac{\mathbf{V}_2 - 100}{10 + j5} + \frac{\mathbf{V}_2}{j10} + \frac{\mathbf{V}_2 - \frac{200 - 2\mathbf{V}_2}{10+j5}}{-j5} = 0$$

Multiply entire equation by $(10+j5)$:
$$(\mathbf{V}_2 - 100) + \mathbf{V}_2 \frac{10+j5}{j10} + j \frac{(10+j5)\mathbf{V}_2 - 200 + 2\mathbf{V}_2}{5} = 0$$

Simplifying coefficients:
$\frac{10+j5}{j10} = \frac{5}{10} - j \frac{10}{10} = 0.5 - j1.0$.

Substitute and group $\mathbf{V}_2$:
$$\mathbf{V}_2 \left[ 1 + (0.5 - j1) + j \frac{12+j5}{5} \right] = 100 + j \frac{200}{5}$$
$$\mathbf{V}_2 \left[ 1.5 - j1 + j 2.4 - 1.0 \right] = 100 + j40$$
$$\mathbf{V}_2 \left[ 0.5 + j1.4 \right] = 100 + j40$$

Solve for $\mathbf{V}_2$:
$$\mathbf{V}_2 = \frac{100 + j40}{0.5 + j1.4} = \frac{107.703 \angle 21.80^\circ}{1.4866 \angle 70.35^\circ} = 72.45 \angle -48.55^\circ\text{ V} \quad \blacksquare$$

---

# Module 3: Resonance in AC Circuits

```
     SERIES RESONANCE                      PARALLEL RESONANCE
    +---[ R ]---[ L ]---( C )---+         +-------+-------+
    |                           |         |       |       |
   (~) Vs                      (~)       (~) Is  [R]     [L]    (C)
    |                           |         |       |       |       |
    +---------------------------+         +-------+-------+-------+
```

## 3.1 Series RLC Resonance

Total Input Impedance:
$$\mathbf{Z}(j\omega) = R + j\left(\omega L - \frac{1}{\omega C}\right)$$

### 3.1.1 First-Principles Derivation of Resonant Frequency
Resonance is defined as the condition where input impedance is purely resistive (zero net reactance, power factor = 1.0):
$$\text{Im}\{\mathbf{Z}(j\omega_0)\} = 0 \implies \omega_0 L - \frac{1}{\omega_0 C} = 0$$
$$\omega_0^2 = \frac{1}{LC} \implies \omega_0 = \frac{1}{\sqrt{LC}}\text{ rad/s}$$
$$f_0 = \frac{1}{2\pi \sqrt{LC}}\text{ Hz} \quad \blacksquare$$

At $\omega = \omega_0$:
- Impedance is minimum: $\mathbf{Z}_{min} = R$.
- Current is maximum: $I_{max} = \frac{V_{rms}}{R}$.

---

### 3.1.2 Half-Power Frequencies & Bandwidth Derivation
The power dissipated in the series resistor at any frequency is $P(\omega) = I^2(\omega) R$.
At resonance, maximum power is $P_{max} = I_{max}^2 R = \frac{V^2}{R}$.
The **half-power frequencies** $\omega_1$ (lower) and $\omega_2$ (upper) occur when $P(\omega) = \frac{1}{2} P_{max}$, which corresponds to:
$$I(\omega) = \frac{I_{max}}{\sqrt{2}} \implies |\mathbf{Z}(j\omega)| = \sqrt{2} R$$

$$\sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2} = \sqrt{2} R$$
$$R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2 = 2 R^2 \implies \left(\omega L - \frac{1}{\omega C}\right)^2 = R^2$$

Taking square roots yields two distinct cases:

#### Case 1: Lower Half-Power Frequency $\omega_1 < \omega_0$ (Capacitive regime):
$$\omega_1 L - \frac{1}{\omega_1 C} = -R \implies \omega_1^2 L + R \omega_1 - \frac{1}{C} = 0$$
$$\omega_1^2 + \frac{R}{L} \omega_1 - \frac{1}{LC} = 0$$

Solving quadratic equation for positive root:
$$\omega_1 = -\frac{R}{2L} + \sqrt{\left(\frac{R}{2L}\right)^2 + \frac{1}{LC}} \quad \blacksquare$$

#### Case 2: Upper Half-Power Frequency $\omega_2 > \omega_0$ (Inductive regime):
$$\omega_2 L - \frac{1}{\omega_2 C} = +R \implies \omega_2^2 - \frac{R}{L} \omega_2 - \frac{1}{LC} = 0$$

Solving quadratic equation for positive root:
$$\omega_2 = +\frac{R}{2L} + \sqrt{\left(\frac{R}{2L}\right)^2 + \frac{1}{LC}} \quad \blacksquare$$

---

#### Bandwidth ($BW$):
$$\Delta \omega = \omega_2 - \omega_1 = \left( \frac{R}{2L} + \sqrt{\cdot} \right) - \left( -\frac{R}{2L} + \sqrt{\cdot} \right) = \frac{R}{L}\text{ rad/s}$$
$$BW = f_2 - f_1 = \frac{R}{2\pi L}\text{ Hz} \quad \blacksquare$$

Product of half-power frequencies:
$$\omega_1 \omega_2 = \frac{1}{LC} = \omega_0^2 \implies \omega_0 = \sqrt{\omega_1 \omega_2} \quad \blacksquare$$

---

### 3.1.3 Quality Factor ($Q$) Derivation
Quality factor $Q$ is defined as $2\pi \times \frac{\text{Maximum Energy Stored}}{\text{Energy Dissipated per Cycle}}$:
$$Q = 2\pi \frac{W_{stored}}{P_{diss} \cdot T_0} = \omega_0 \frac{\frac{1}{2} L I_{max}^2}{\frac{1}{2} I_{max}^2 R} = \frac{\omega_0 L}{R}$$

Using $\omega_0 = \frac{1}{\sqrt{LC}}$:
$$Q = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 C R} = \frac{1}{R} \sqrt{\frac{L}{C}} \quad \blacksquare$$

Relation between $Q$, $f_0$, and Bandwidth:
$$BW = \frac{f_0}{Q} \quad \blacksquare$$

Normalized half-power frequencies in terms of $Q$:
$$f_1, f_2 = f_0 \left[ \sqrt{1 + \left(\frac{1}{2Q}\right)^2} \mp \frac{1}{2Q} \right] \quad \blacksquare$$

---

## 3.2 Parallel Resonance (Practical RL-C Tank Circuit)

Consider a practical inductor coil ($R, L$) connected in parallel with a capacitor $C$.

```
           +------[ R ]---[ L ]------+
           |                         |
   o-------+-------------------------+-------o
           |                         |
           +-----------( C )---------+
```

Total Admittance $\mathbf{Y}(j\omega)$:
$$\mathbf{Y}(j\omega) = \mathbf{Y}_{RL} + \mathbf{Y}_C = \frac{1}{R + j\omega L} + j\omega C = \frac{R - j\omega L}{R^2 + \omega^2 L^2} + j\omega C$$
$$\mathbf{Y}(j\omega) = \left[ \frac{R}{R^2 + \omega^2 L^2} \right] + j \left[ \omega C - \frac{\omega L}{R^2 + \omega^2 L^2} \right]$$

---

### 3.2.1 First-Principles Derivation of Resonant Frequency
Setting imaginary part of admittance to zero ($\text{Im}\{\mathbf{Y}\} = 0$):
$$\omega_0 C - \frac{\omega_0 L}{R^2 + \omega_0^2 L^2} = 0$$

Assuming $\omega_0 \neq 0$:
$$C = \frac{L}{R^2 + \omega_0^2 L^2} \implies R^2 + \omega_0^2 L^2 = \frac{L}{C}$$
$$\omega_0^2 L^2 = \frac{L}{C} - R^2 \implies \omega_0^2 = \frac{1}{LC} - \frac{R^2}{L^2}$$

$$\omega_0 = \sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}\text{ rad/s}$$
$$f_0 = \frac{1}{2\pi} \sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}\text{ Hz} \quad \blacksquare$$

> **Condition for Resonance:** Real resonance occurs only if $\frac{1}{LC} > \frac{R^2}{L^2} \implies R < \sqrt{\frac{L}{C}}$.

---

### 3.2.2 Dynamic Impedance ($R_D$) Derivation
At resonance frequency $\omega_0$:
$$R^2 + \omega_0^2 L^2 = \frac{L}{C}$$

Substitute this into the real part of admittance $\mathbf{Y}(j\omega_0) = Y_{res}$:
$$Y_{res} = \frac{R}{R^2 + \omega_0^2 L^2} = \frac{R}{L/C} = \frac{RC}{L}$$

Dynamic Impedance at parallel resonance $R_D = \frac{1}{Y_{res}}$:
$$R_D = \frac{L}{CR} \quad \blacksquare$$

---

## 3.3 Comparative Analysis: Series vs Parallel Resonance

| Property | Series RLC Circuit | Parallel RL-C Tank Circuit |
| :--- | :--- | :--- |
| **Impedance at $f_0$** | Minimum ($\mathbf{Z}_0 = R$) | Maximum ($\mathbf{Z}_0 = R_D = \frac{L}{CR}$) |
| **Current at $f_0$** | Maximum ($I_0 = V/R$) | Minimum ($I_0 = V/R_D$) |
| **Circuit Power Factor** | $1.0$ (Unity) | $1.0$ (Unity) |
| **Resonant Frequency $f_0$**| $\frac{1}{2\pi\sqrt{LC}}$ | $\frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}$ |
| **Magnified Parameter** | Voltage across $L$ and $C$ ($V_L = V_C = Q V_s$) | Current inside tank branches ($I_L \approx I_C \approx Q I_s$) |
| **Quality Factor $Q$** | $\frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$ | $\frac{\omega_0 L}{R} = \frac{R_D}{\omega_0 L}$ |
| **Application** | Voltage acceptor filter | Current rejector filter / Oscillator tank |

---

## 3.4 Module 3 Solved Numerical Examples

### Example 3.1: Series RLC Circuit Design
**Problem Statement:** A series RLC circuit has $R = 10\ \Omega$, $L = 50\text{ mH}$, and $C = 0.1\ \mu\text{F}$. Connected to a $100\text{ V}$ variable frequency AC source:
1. Find resonant frequency $f_0$.
2. Calculate Quality factor $Q$ and Bandwidth $BW$.
3. Compute half-power frequencies $f_1$ and $f_2$.
4. Determine peak voltages across $L$ and $C$ at resonance.

#### Solution:
Given: $R = 10\ \Omega$, $L = 0.05\text{ H}$, $C = 10^{-7}\text{ F}$, $V_{rms} = 100\text{ V}$.

1. **Resonant Frequency:**
$$\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{0.05 \times 10^{-7}}} = \frac{1}{\sqrt{5 \times 10^{-9}}} = \frac{1}{7.071 \times 10^{-5}} = 14142.13\text{ rad/s}$$
$$f_0 = \frac{14142.13}{2\pi} = 2250.79\text{ Hz}$$

2. **Quality Factor & Bandwidth:**
$$Q = \frac{\omega_0 L}{R} = \frac{14142.13 \times 0.05}{10} = \frac{707.1}{10} = 70.71$$
$$BW = \frac{f_0}{Q} = \frac{2250.79}{70.71} = 31.83\text{ Hz}$$

3. **Half-Power Frequencies:**
$$f_1 = f_0 - \frac{BW}{2} = 2250.79 - 15.915 = 2234.88\text{ Hz}$$
$$f_2 = f_0 + \frac{BW}{2} = 2250.79 + 15.915 = 2266.70\text{ Hz}$$

4. **Voltages across $L$ and $C$ at Resonance:**
Resonance current $I_0 = \frac{V_{rms}}{R} = \frac{100}{10} = 10\text{ A}$.
$$V_{L,rms} = I_0 \times \omega_0 L = 10 \times 707.1 = 7071\text{ V}$$
$$V_{C,rms} = I_0 \times \frac{1}{\omega_0 C} = 10 \times \frac{1}{14142.13 \times 10^{-7}} = 7071\text{ V}$$

Peak voltage across inductor: $V_{L,peak} = \sqrt{2} \times 7071 = 10,000\text{ V} \quad \blacksquare$

---

# Module 4: Magnetic Circuits & Electromechanical Coupling

## 4.1 Fundamentals & Governing Equations

### Analogous Parameters between Electric and Magnetic Circuits:

| Electric Circuit Parameter | Magnetic Circuit Parameter |
| :--- | :--- |
| Electromotive Force (EMF) $V$ ($\text{V}$) | Magnetomotive Force (MMF) $\mathcal{F} = N I$ ($\text{A-t}$) |
| Electric Current $I$ ($\text{A}$) | Magnetic Flux $\Phi$ ($\text{Wb}$) |
| Resistance $R = \frac{l}{\sigma A}$ ($\Omega$) | Reluctance $\mathcal{R} = \frac{l}{\mu_0 \mu_r A}$ ($\text{A-t/Wb}$) |
| Conductance $G = \frac{1}{R}$ ($\text{S}$) | Permeance $\mathcal{P} = \frac{1}{\mathcal{R}}$ ($\text{Wb/A-t}$) |
| Current Density $J = \frac{I}{A}$ ($\text{A/m}^2$) | Flux Density $B = \frac{\Phi}{A}$ ($\text{T}$) |
| Electric Field Intensity $E$ ($\text{V/m}$) | Magnetic Field Intensity $H$ ($\text{A-t/m}$) |
| Ohm's Law $I = \frac{V}{R}$ | Hopkinson's Law $\Phi = \frac{\mathcal{F}}{\mathcal{R}}$ |

---

## 4.2 Faraday's Law, Lenz's Law & Hysteresis

### Faraday's Law of Electromagnetic Induction:
Any change in magnetic flux linking a circuit induces an Electromotive Force (EMF):
$$e(t) = -N \frac{d\Phi}{dt}$$
where negative sign denotes **Lenz's Law** (the induced EMF sets up a current whose magnetic field opposes the original flux change).

### Magnetic Loss Derivations:
1. **Hysteresis Loss (Steinmetz Equation):**
   $$P_h = \eta \cdot B_{max}^{k} \cdot f \cdot V \quad (\text{Watts})$$
   where $k \approx 1.6$ for standard silicon steel, $\eta$ is hysteresis coefficient, $f$ is frequency, $V$ is core volume.
2. **Eddy Current Loss:**
   $$P_e = K_e \cdot B_{max}^2 \cdot f^2 \cdot t^2 \cdot V \quad (\text{Watts})$$
   where $t$ is lamination thickness ($\text{m}$).

---

## 4.3 Self/Mutual Inductance & Dot Convention Rules

- **Self-Inductance ($L$):** $L = \frac{N \Phi}{I} = \frac{N^2}{\mathcal{R}} = \frac{\mu_0 \mu_r A N^2}{l}$ ($\text{H}$)
- **Mutual Inductance ($M$):** $M = \frac{N_2 \Phi_{12}}{I_1} = k \sqrt{L_1 L_2}$ ($\text{H}$) where $k$ is coupling coefficient ($0 \le k \le 1$).

### Dot Convention Definition:
A dot is placed on one terminal of each coil such that when current **enters** the dotted terminal of one coil, the induced voltage in the second coil is **positive** at its dotted terminal.

```
       Series Aiding (L = L1 + L2 + 2M)        Series Opposing (L = L1 + L2 - 2M)
        *                     *                 *                               *
   o---[ L1 ]----+----[ L2 ]---o           o---[ L1 ]----+------------[ L2 ]----o
                 |                                       |
              (Coil 1)                                (Coil 2)
```

---

### Derivation 4.3.1: Equivalent Inductance of Series Coupled Coils

#### Case 1: Series Aiding Connection
Coils $L_1$ and $L_2$ carrying current $i(t)$. Current enters dots of both coils.
Total KVL voltage across combination:
$$v(t) = v_1(t) + v_2(t) = \left( L_1 \frac{di}{dt} + M \frac{di}{dt} \right) + \left( L_2 \frac{di}{dt} + M \frac{di}{dt} \right)$$
$$v(t) = (L_1 + L_2 + 2M) \frac{di}{dt}$$
$$\implies L_{eq, aiding} = L_1 + L_2 + 2M \quad \blacksquare$$

#### Case 2: Series Opposing Connection
Current enters dot of $L_1$ but leaves dot of $L_2$.
$$v(t) = \left( L_1 \frac{di}{dt} - M \frac{di}{dt} \right) + \left( L_2 \frac{di}{dt} - M \frac{di}{dt} \right) = (L_1 + L_2 - 2M) \frac{di}{dt}$$
$$\implies L_{eq, opposing} = L_1 + L_2 - 2M \quad \blacksquare$$

#### Determination of Coupling Coefficient $k$ experimentally:
$$M = \frac{L_{aiding} - L_{opposing}}{4}$$
$$k = \frac{M}{\sqrt{L_1 L_2}} = \frac{L_{aiding} - L_{opposing}}{4\sqrt{L_1 L_2}} \quad \blacksquare$$

---

## 4.4 Module 4 Solved Numerical Examples

### Example 4.1: Composite Magnetic Circuit
**Problem Statement:** An iron ring of mean diameter $20\text{ cm}$ and cross-sectional area $5\text{ cm}^2$ has an air gap of $1\text{ mm}$ cut into it. The ring is wound with $1000$ turns. Relative permeability of iron core is $\mu_r = 1200$. Calculate the current $I$ required to establish a flux of $0.6\text{ mWb}$ in the air gap (ignore fringing).

#### Solution:
Mean length of iron core $l_{iron} = \pi D - g = \pi (0.20) - 0.001 = 0.6283 - 0.001 = 0.6273\text{ m}$.
Air gap length $l_{gap} = 0.001\text{ m}$.
Area $A = 5 \times 10^{-4}\text{ m}^2$.

1. **Reluctance of Iron Core ($\mathcal{R}_{iron}$):**
$$\mathcal{R}_{iron} = \frac{l_{iron}}{\mu_0 \mu_r A} = \frac{0.6273}{(4\pi \times 10^{-7}) \times 1200 \times (5 \times 10^{-4})} = \frac{0.6273}{7.5398 \times 10^{-7}} = 8.3198 \times 10^5\text{ A-t/Wb}$$

2. **Reluctance of Air Gap ($\mathcal{R}_{gap}$):**
$$\mathcal{R}_{gap} = \frac{l_{gap}}{\mu_0 A} = \frac{0.001}{(4\pi \times 10^{-7}) \times (5 \times 10^{-4})} = \frac{0.001}{6.28318 \times 10^{-10}} = 1.5915 \times 10^6\text{ A-t/Wb}$$

3. **Total Magnetic Reluctance ($\mathcal{R}_{total}$):**
$$\mathcal{R}_{total} = \mathcal{R}_{iron} + \mathcal{R}_{gap} = 8.3198 \times 10^5 + 15.9155 \times 10^5 = 2.4235 \times 10^6\text{ A-t/Wb}$$

4. **Required MMF & Current:**
$$\text{MMF} = \Phi \times \mathcal{R}_{total} = (0.6 \times 10^{-3}\text{ Wb}) \times (2.4235 \times 10^6\text{ A-t/Wb}) = 1454.1\text{ A-t}$$
$$I = \frac{\text{MMF}}{N} = \frac{1454.1}{1000} = 1.454\text{ A} \quad \blacksquare$$

---

# Module 5: Electrical Safety, Protective Devices & Earthing

## 5.1 Physiological Shock Mechanisms & Human Resistance

### Human Body Equivalent Resistance Model:
Internal body tissue resistance $\approx 500\ \Omega$. Dry skin adds $1000 - 100,000\ \Omega$, but wet skin drops total resistance to $\approx 1000\ \Omega$.

### Current Threshold Effects (at $50/60\text{ Hz}$ AC RMS):
- **$1\text{ mA}$:** Threshold of perception.
- **$5\text{ mA}$:** Maximum harmless current allowable.
- **$10 - 20\text{ mA}$:** "Let-go" threshold. Sustained muscular contraction prevents release of energized conductor.
- **$50 - 100\text{ mA}$:** Ventricular Fibrillation (uncoordinated heart twitching, lethal within minutes).
- **$> 2\text{ A}$:** Cardiac arrest and severe internal organ burns.

```
       HUMAN BODY RESISTANCE MODEL
          +---[ R_skin1 ]---+
          |                 |
  (o)-----+---[ R_internal ]+-----(o)  R_total = R_skin1 + R_internal + R_skin2
  Hand    |     (500 Ω)     |     Feet
          +---[ R_skin2 ]---+
```

---

## 5.2 Fuse Classification & Selection Criteria

A fuse is a sacrificial protective device containing a metallic element that melts when current exceeds a rated value for a specified duration.

### Operating Terminology:
1. **Current Rating ($I_{rated}$):** Maximum continuous current the fuse carries without melting.
2. **Minimum Fusing Current ($I_{fusing}$):** Minimum current causing element to melt.
3. **Fusing Factor ($FF$):**
   $$FF = \frac{\text{Minimum Fusing Current}}{\text{Current Rating}} > 1.0$$
   - Rewireable Fuses: $FF \approx 1.4 - 1.7$
   - HRC Fuses: $FF \approx 1.1 - 1.25$

---

### Comparison of Fuse Types:

| Parameter | Rewireable / Kit-Kat Fuse | Cartridge Fuse | High Rupturing Capacity (HRC) Fuse |
| :--- | :--- | :--- | :--- |
| **Fusing Factor** | $1.4 - 1.7$ | $1.25 - 1.45$ | $1.1 - 1.25$ |
| **Breaking Capacity** | Low ($\sim 2\text{ kA}$) | Medium ($\sim 10\text{ kA}$) | High ($> 80\text{ kA}$) |
| **Speed of Operation** | Slow, unpredictable | Fast | Extremely Fast (sub-cycle cut-off) |
| **Aging / Oxidation** | High | Low | Nil (Sealed in silica sand) |
| **Reusability** | Replace wire manually | Disposable | Disposable |

```
                 HRC FUSE CONSTRUCTION
    +-------------------------------------------------+
    | [Metal Cap]   Outer Ceramic Body    [Metal Cap] |
    |   ====|========[ Silver Element ]======|====    |
    |       |      Filled with Quartz Sand   |        |
    +-------------------------------------------------+
```

---

## 5.3 Earthing Principles & Schemes

Earthing is the process of connecting metallic non-current-carrying parts of electrical equipment or system neutral points directly to the mass of the earth with zero potential.

### Purpose of Earthing:
1. Protect human operators from shock due to insulation breakdown (fault potential step-and-touch voltages).
2. Maintain system voltage stability during line-to-ground faults.
3. Provide low-impedance path for protective trip devices (MCB, RCCB).

---

### Constructional Earthing Schemes:

#### 1. Pipe Earthing:
A perforated Galvanized Iron (GI) pipe of diameter $\ge 38\text{ mm}$ and length $\ge 2.5\text{ m}$ is driven vertically into wet earth inside a pit surrounded by alternate layers of charcoal and salt to reduce soil resistivity.

```
                  PIPE EARTHING SCHEME
                   Ground Level
    ==============+===========+==============
                  |           |
                  |  [Funnel] | (For salt-water pouring)
                  |    | |    |
               +--+----+---+--+
               |  |    |   |  |
               |  |  GI Pipe  |
               |  |  (38mm)   |
               |  |   : : :   | <-- Alternate layers of
               |  |   : : :   |     Charcoal & Salt
               |  +-----------+
               |   Perforations
               +--------------+
```

#### 2. Plate Earthing:
A Copper plate ($60\text{ cm} \times 60\text{ cm} \times 3.18\text{ mm}$) or GI plate ($60\text{ cm} \times 60\text{ cm} \times 6.35\text{ mm}$) is buried vertically at a depth of at least $3\text{ meters}$ below ground level surrounded by charcoal and salt.

---

### Earth Leakage Circuit Breaker (ELCB / RCCB):
Operates on the core balance current transformer (CBCT) differential principle:
$$\mathbf{I}_{Phase} + \mathbf{I}_{Neutral} = \mathbf{I}_{residual}$$
Under healthy conditions, $\mathbf{I}_{Phase} = -\mathbf{I}_{Neutral} \implies \mathbf{I}_{residual} = 0$.
Under ground fault leakage ($\mathbf{I}_{fault} > 30\text{ mA}$), differential flux induces secondary voltage tripping the circuit breaker contacts within $30\text{ ms}$.

```
                 RCCB OPERATION DIAGRAM
           Phase  -----------------( CBCT )-----> Load
                                     ||
           Neutral <---------------( CBCT )----- Load
                                     ||
                                [Sensing Coil]
                                     ||
                                [Trip Relay]
```

---

## 5.4 Module 5 Solved Numerical Examples

### Example 5.1: Fuse Selection & Shock Safety Evaluation
**Problem Statement:** A $230\text{ V}, 5\text{ kW}$ single-phase electric heater is grounded to a pipe earth with resistance $R_e = 10\ \Omega$. Human body resistance touching the frame is $1000\ \Omega$.
1. Compute normal full-load current and choose a suitable HRC fuse rating ($FF = 1.2$).
2. If an insulation fault connects Phase directly to the frame without RCCB, calculate fault current, frame voltage relative to earth, and current passing through a human touching the heater.

#### Solution:

1. **Normal Operating Current:**
$$I_{FL} = \frac{P}{V} = \frac{5000}{230} = 21.739\text{ A}$$
Select next standard fuse rating: $I_{rated} = 25\text{ A}$.
Minimum fusing current: $I_{fusing} = 25 \times 1.2 = 30.0\text{ A}$.

2. **Fault Scenario Analysis:**
Circuit resistance under earth fault (ignoring supply source impedance):
$$R_{fault} = R_e \parallel R_{human} = \frac{10 \times 1000}{10 + 1000} = \frac{10000}{1010} = 9.901\ \Omega$$

Fault Current supplied by line:
$$I_{fault} = \frac{V_s}{R_{fault}} = \frac{230}{9.901} = 23.23\text{ A}$$

Frame Voltage relative to ground:
$$V_{frame} = I_{fault} \times R_{fault} = 23.23 \times 9.901 = 230\text{ V}$$

Current through human body:
$$I_{human} = \frac{V_{frame}}{R_{human}} = \frac{230}{1000} = 0.230\text{ A} = 230\text{ mA}$$

> **Safety Warning:** Current $230\text{ mA}$ exceeds lethal ventricular fibrillation threshold ($100\text{ mA}$). Moreover, fault current $23.23\text{ A}$ is below the fuse fusing current ($30\text{ A}$), so the fuse WILL NOT TRIP! This highlights the absolute necessity of installing a $30\text{ mA}$ Residual Current Circuit Breaker (RCCB). $\blacksquare$

---

## Summary of Key Formulae for EE1011
- **Topological Relation:** $\mathbf{C}_{fl} = -\mathbf{B}_{ft}^T$
- **Star-Delta:** $R_a = \frac{R_{ab} R_{ca}}{\sum R_\Delta}$, $R_{ab} = R_a + R_b + \frac{R_a R_b}{R_c}$
- **Sinusoidal RMS/Avg:** $V_{rms} = \frac{V_m}{\sqrt{2}}$, $V_{avg} = \frac{2V_m}{\pi}$
- **Triangular RMS/Avg:** $V_{rms} = \frac{V_m}{\sqrt{3}}$, $V_{avg} = \frac{V_m}{2}$
- **Trapezoid ($a=1/3$):** $V_{rms} = \frac{\sqrt{5}}{3} V_m$, $V_{avg} = \frac{2}{3} V_m$
- **Series Resonance:** $f_0 = \frac{1}{2\pi\sqrt{LC}}$, $Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$, $BW = \frac{R}{2\pi L}$
- **Parallel Resonance:** $f_0 = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}$, $R_D = \frac{L}{CR}$
- **Magnetic Circuit:** $\mathcal{R} = \frac{l}{\mu A}$, $\mathcal{F} = NI = \Phi \mathcal{R}$, $L = \frac{N^2}{\mathcal{R}}$, $L_{eq} = L_1 + L_2 \pm 2M$
- **Fusing Factor:** $FF = \frac{I_{fusing}}{I_{rated}} > 1$
