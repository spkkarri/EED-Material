import os

base_dir = r'C:\Users\sriph\Downloads\EED Material\Departmental_Electives'

def write_file(sub_folder, filename, content):
    folder_path = os.path.join(base_dir, sub_folder)
    os.makedirs(folder_path, exist_ok=True)
    full_path = os.path.join(folder_path, filename)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Successfully written: {full_path} ({len(content)} bytes)")

student_notes_content = r"""# EE3631: Soft Computing Techniques — Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives
**Course Code:** EE3631  
**Course Title:** Soft Computing Techniques  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Target Audience:** Undergraduate Electrical Engineering Students (B.Tech R24 Curriculum)  
**Prerequisites:** Engineering Mathematics (Calculus, Linear Algebra, Probability), Fundamental Computer Programming

### Learning Outcomes:
Upon completing these lecture notes, students will be able to:
1. **Differentiate and evaluate** the core paradigms of hard computing vs soft computing, identifying appropriate optimization frameworks for non-linear, non-convex, multimodal engineering problems.
2. **Formulate, derive, and implement** Genetic Algorithms (GA), including binary/real encoding, selection mechanisms, crossover, mutation operators, and Holland's Schema Theorem convergence bounds.
3. **Analyze and apply** Swarm Intelligence algorithms—Particle Swarm Optimization (PSO), Ant Colony Optimization (ACO), Artificial Bee Colony (ABC), and Bat Algorithm (BA)—to complex power system and control optimization problems.
4. **Synthesize and deploy** advanced meta-heuristic algorithms (Water Wave Optimization, Multi-Verse Optimizer, Symbiotic Organisms Search, Invasive Weed Optimization) for high-dimensional engineering search spaces.
5. **Design hybrid intelligent systems** integrating soft computing techniques for real-world electrical engineering applications such as Optimal Power Flow (OPF), Solar PV Maximum Power Point Tracking (MPPT) under partial shading, and Load Frequency Control (LFC).

---

# Unit 1: Fundamentals of Soft Computing Techniques

## 1.1 Introduction to Soft Computing
Soft Computing represents a computational paradigm distinct from traditional hard computing. While hard computing relies on exact mathematical models, crisp logic, and deterministic algorithms, soft computing tolerates imprecision, uncertainty, partial truth, and approximation to achieve tractability, robustness, and low solution cost.

```
                            +-----------------------------------+
                            |     COMPUTATIONAL PARADIGMS       |
                            +-----------------+-----------------+
                                              |
                +-----------------------------+-----------------------------+
                |                                                           |
     [HARD COMPUTING]                                             [SOFT COMPUTING]
  - Exact Mathematical Models                                  - Tolerance for Imprecision & Uncertainty
  - Deterministic & Crisp Logic                                - Probabilistic, Heuristic & Evolutionary
  - High Precision, Low Robustness                             - High Robustness, Scalable Computation
  - Examples: Newton-Raphson, Simplex                      - Examples: GA, PSO, Fuzzy Logic, ANN
```

### 1.1.1 Comparative Analysis: Hard vs. Soft Computing

| Attribute | Hard Computing | Soft Computing |
| :--- | :--- | :--- |
| **Mathematical Basis** | Crisp sets, two-valued Boolean logic, differential equations | Fuzzy sets, multi-valued logic, probabilistic models, evolutionary search |
| **Search Space Traversal** | Gradient-based, deterministic, analytical | Stochastic, population-based, derivative-free meta-heuristics |
| **Handling Noise/Uncertainty** | Poor; sensitive to corrupted data or unmodeled dynamics | Exceptional; inherently robust against noise and missing parameters |
| **Computational Complexity** | Scales exponentially with non-convexity (NP-hard problems) | Polynomial heuristic scaling; effective global search in non-convex spaces |
| **Primary Goal** | Exact precision and mathematical optimality | Satisficing solutions within acceptable tolerance bounds |

---

## 1.2 Optimization Principles
Optimization involves finding a vector of decision variables $\mathbf{x} = [x_1, x_2, \dots, x_n]^T \in \mathbb{R}^n$ that minimizes or maximizes an objective function $f(\mathbf{x})$, subject to inequality and equality constraints.

### 1.2.1 General Mathematical Formulation
$$\begin{aligned}
\min_{\mathbf{x} \in \mathbb{R}^n} \quad & f(\mathbf{x}) \\
\text{subject to} \quad & g_i(\mathbf{x}) \le 0, \quad i = 1, 2, \dots, m \quad \text{(Inequality Constraints)} \\
& h_j(\mathbf{x}) = 0, \quad j = 1, 2, \dots, p \quad \text{(Equality Constraints)} \\
& x_k^{L} \le x_k \le x_k^{U}, \quad k = 1, 2, \dots, n \quad \text{(Side Bounds)}
\end{aligned}$$

### 1.2.2 Constraint Handling via Penalty Functions
In soft computing, constrained optimization is converted into an unconstrained search by augmenting the objective function with penalty functions:
$$\Phi(\mathbf{x}) = f(\mathbf{x}) + \sum_{i=1}^{m} \lambda_i \max\left(0, g_i(\mathbf{x})\right)^2 + \sum_{j=1}^{p} \gamma_j \left| h_j(\mathbf{x}) \right|^2$$
where $\lambda_i, \gamma_j > 0$ are penalty coefficients scaled dynamically during iteration progression.

---

# Unit 2: Genetic Algorithms (GA)

## 2.1 Principles & Architecture of Genetic Algorithms
Genetic Algorithms (GA), pioneered by John Holland (1975), are population-based stochastic optimization techniques inspired by Charles Darwin's principle of natural selection ("survival of the fittest").

```
             +--------------------------------------------------+
             |         GENETIC ALGORITHM EXECUTABLE FLOW        |
             +------------------------+-------------------------+
                                      |
                           [Initialize Population]
                                      |
                           [Evaluate Fitness f(x)]
                                      |
                         +------------+------------+
                         |  Check Convergence?     |---> [YES] ---> [Terminate & Output Best]
                         +------------+------------+
                                      | [NO]
                           [Selection (Reproduction)]
                                      |
                           [Crossover (Recombination)]
                                      |
                           [Mutation (Random Variation)]
                                      |
                         [Form New Generation]
                                      |
                         +------------+
```

---

## 2.2 Mathematical Derivation: Holland's Schema Theorem
Holland's Schema Theorem provides the foundational theoretical basis explaining how GAs process building blocks (schemata) to converge toward optimal solutions.

### 2.2.1 Definitions & Notation
- **Schema ($H$):** A template pattern identifying a subset of chromosomes with similarities at certain string positions over the alphabet $\{0, 1, *\}$, where $*$ is a wild-card (don't care) symbol.
- **Schema Order ($o(H)$):** The number of fixed positions (0 or 1) defined in the schema $H$.
- **Defining Length ($\delta(H)$):** The distance between the first and last specific string positions in schema $H$.
- **String Length ($L$):** Total number of bits in the chromosome string.

### 2.2.2 Step-by-Step Derivation

#### Step 1: Effect of Selection (Reproduction)
Let $M(H, t)$ be the number of chromosomes matching schema $H$ at generation $t$. The probability of selecting a individual $i$ with fitness $f_i$ under proportional roulette wheel selection is:
$$p_i = \frac{f_i}{\sum_{j=1}^{N} f_j} = \frac{f_i}{N \bar{f}}$$
where $\bar{f}$ is the average fitness of the population of size $N$.

The expected number of instances of schema $H$ after selection at generation $t+1$ is:
$$M(H, t+1)_{\text{select}} = \sum_{i \in H} \frac{f_i}{\bar{f}} = M(H, t) \frac{f(H, t)}{\bar{f}}$$
where $f(H, t)$ is the average fitness of individuals matching schema $H$ at generation $t$.

#### Step 2: Effect of Crossover
A schema $H$ is destroyed by single-point crossover if the crossover point falls within its defining length $\delta(H)$. The probability of the crossover point falling inside $\delta(H)$ is $\frac{\delta(H)}{L-1}$.

Taking crossover probability $P_c$ into account, the probability of schema survival $p_s(H)$ under crossover is bounded by:
$$p_s(H) \ge 1 - P_c \frac{\delta(H)}{L-1}$$

Combining selection and crossover:
$$M(H, t+1)_{\text{select+cross}} \ge M(H, t) \frac{f(H, t)}{\bar{f}} \left[ 1 - P_c \frac{\delta(H)}{L-1} \right]$$

#### Step 3: Effect of Mutation
For a schema to survive mutation, every one of its $o(H)$ defined bits must remain unmutated. Given single-bit mutation probability $P_m$, the probability of a single bit surviving is $(1 - P_m)$. Thus, for $o(H)$ fixed bits:
$$p_{sm}(H) = (1 - P_m)^{o(H)} \approx 1 - o(H) P_m \quad (\text{for } P_m \ll 1)$$

#### Step 4: Final Schema Theorem Equation
Combining selection, crossover, and mutation yields Holland's Schema Theorem (The Fundamental Theorem of Genetic Algorithms):
$$M(H, t+1) \ge M(H, t) \frac{f(H, t)}{\bar{f}} \left[ 1 - P_c \frac{\delta(H)}{L-1} - o(H) P_m \right]$$

> **Physical Significance:** Schemata with above-average fitness ($f(H) > \bar{f}$), short defining length ($\delta(H)$ small), and low order ($o(H)$ small)—termed **Building Blocks**—receive exponentially increasing sample counts in successive generations.

---

## 2.3 Solved Numerical Problem 1: Manual Calculation of GA Cycle

**Problem Statement:**  
Consider maximizing the function $f(x) = x^2$ over the integer domain $x \in [0, 31]$.  
Use a 5-bit binary string representation ($L=5$). Given an initial population of 4 individuals:  
- Chromosome 1 ($S_1$): `01100` ($x_1 = 12$)
- Chromosome 2 ($S_2$): `11001` ($x_2 = 25$)
- Chromosome 3 ($S_3$): `00101` ($x_3 = 5$)
- Chromosome 4 ($S_4$): `10011` ($x_4 = 19$)

Perform one complete iteration of GA (Fitness evaluation, Roulette Wheel Selection probabilities, Crossover at position 2 between $S_2$ and $S_4$, and Mutation of bit 3 in child 1).

### Solution:

#### Step 1: Fitness Evaluation & Selection Probabilities
Calculate fitness $f(x_i) = x_i^2$ for each chromosome:
- $f(S_1) = 12^2 = 144$
- $f(S_2) = 25^2 = 625$
- $f(S_3) = 5^2 = 25$
- $f(S_4) = 19^2 = 361$

Total Fitness:
$$\sum_{i=1}^{4} f_i = 144 + 625 + 25 + 361 = 1155$$

Average Fitness:
$$\bar{f} = \frac{1155}{4} = 288.75$$

Selection Probability $p_i = \frac{f_i}{\sum f}$:
- $p_1 = \frac{144}{1155} = 0.1247 \quad (12.47\%)$
- $p_2 = \frac{625}{1155} = 0.5411 \quad (54.11\%)$
- $p_3 = \frac{25}{1155} = 0.0216 \quad (2.16\%)$
- $p_4 = \frac{361}{1155} = 0.3126 \quad (31.26\%)$

Expected Count $e_i = \frac{f_i}{\bar{f}}$:
- $e_1 = \frac{144}{288.75} = 0.4987$
- $e_2 = \frac{625}{288.75} = 2.1645 \rightarrow \text{Mating Pool selects 2 copies of } S_2$
- $e_3 = \frac{25}{288.75} = 0.0866$
- $e_4 = \frac{361}{288.75} = 1.2502 \rightarrow \text{Mating Pool selects 1 copy of } S_4, 1 \text{ copy of } S_1$

Selected Mating Pool: $\{S_2, S_2, S_4, S_1\}$.

#### Step 2: Crossover Operation
Pair $S_2$ (`11001`) and $S_4$ (`10011`) with crossover site set at position 2 (after 2nd bit):
- Parent 1 ($S_2$): `11 | 001`
- Parent 2 ($S_4$): `10 | 011`

Offspring produced:
- Child 1 ($C_1$): `11 | 011` $\rightarrow$ Binary `11011` ($x_{C1} = 27$)
- Child 2 ($C_2$): `10 | 001` $\rightarrow$ Binary `10001` ($x_{C2} = 17$)

#### Step 3: Mutation Operation
Mutate the 3rd bit of Child 1 ($C_1 = \text{`11011`}$):
- Before Mutation: `1 1 [0] 1 1`
- Flip 3rd bit ($0 \rightarrow 1$): `1 1 [1] 1 1`
- Mutated Child 1 ($C_1'$): `11111` ($x_{C1'} = 31$)

#### Step 4: Fitness Comparison
New fitness of Mutated Child $C_1'$:
$$f(C_1') = 31^2 = 961$$

Notice that the GA process rapidly generated the globally optimal string `11111` ($x = 31, f(x) = 961$) from an initial population whose maximum fitness was only 625 ($x = 25$).

---

# Unit 3: Computational Swarm Intelligence

## 3.1 Particle Swarm Optimization (PSO)

Particle Swarm Optimization (PSO), introduced by Eberhart and Kennedy (1995), models the social behavior of bird flocking or fish schooling.

```
       x_i^{k+1} = x_i^k + v_i^{k+1}
       
                 v_i^{k+1}
             ^  /
            /  /
           /  /  + c_2 r_2 (gbest - x_i^k)  [Social Component]
          /  / /
         /  v /
        /  . / 
       / .  /
      +------------> + c_1 r_1 (pbest_i - x_i^k)  [Cognitive Component]
     /
    +  w v_i^k  [Inertia Component]
```

### 3.1.1 Governing Equations
In a $D$-dimensional search space, the velocity $v_{ij}^{k+1}$ and position $x_{ij}^{k+1}$ of particle $i$ along dimension $j$ at iteration $k+1$ are updated via:
$$v_{ij}^{k+1} = w \cdot v_{ij}^k + c_1 \cdot r_1 \cdot \left(\text{pbest}_{ij} - x_{ij}^k\right) + c_2 \cdot r_2 \cdot \left(\text{gbest}_j - x_{ij}^k\right)$$
$$x_{ij}^{k+1} = x_{ij}^k + v_{ij}^{k+1}$$

where:
- $w$: Inertia weight factor controlling exploration vs. exploitation trade-off.
- $c_1, c_2$: Cognitive and social acceleration coefficients (typically $c_1 = c_2 = 2.0$).
- $r_1, r_2 \sim U(0, 1)$: Uniformly distributed random variables.
- $\text{pbest}_{i}$: Personal best location recorded by particle $i$.
- $\text{gbest}$: Global best location discovered across the entire swarm.

### 3.1.2 Inertia Weight Adaptation Schemes
To guarantee convergence, inertia weight $w$ is dynamically reduced over iterations:
$$w(k) = w_{\max} - \frac{w_{\max} - w_{\min}}{k_{\max}} \cdot k$$
where typical values are $w_{\max} = 0.9$ and $w_{\min} = 0.4$.

---

## 3.2 Ant Colony Optimization (ACO)
Ant Colony Optimization (ACO), proposed by Marco Dorigo, is inspired by the foraging behavior of real ants depositing pheromone trails to find shortest paths.

### 3.2.1 State Transition Rule
The probability $p_{ij}^k$ that ant $k$ at node $i$ chooses to move to unvisited node $j \in N_i^k$ is:
$$p_{ij}^k = \frac{\left[\tau_{ij}\right]^\alpha \cdot \left[\eta_{ij}\right]^\beta}{\sum_{l \in N_i^k} \left[\tau_{il}\right]^\alpha \cdot \left[\eta_{il}\right]^\beta}$$
where:
- $\tau_{ij}$: Pheromone concentration on edge $(i, j)$.
- $\eta_{ij} = \frac{1}{d_{ij}}$: Heuristic visibility (inverse of distance $d_{ij}$).
- $\alpha, \beta$: Parameters weighting pheromone vs. heuristic influence.

### 3.2.2 Pheromone Update Rule
Pheromone trails undergo evaporation and reinforcement:
$$\tau_{ij}(t+1) = (1 - \rho) \cdot \tau_{ij}(t) + \sum_{k=1}^{M} \Delta \tau_{ij}^k$$
$$\Delta \tau_{ij}^k = \begin{cases} \frac{Q}{L_k} & \text{if ant } k \text{ traversed edge } (i, j) \\ 0 & \text{otherwise} \end{cases}$$
where $\rho \in (0, 1]$ is the evaporation rate, $Q$ is a constant, and $L_k$ is the total tour length of ant $k$.

---

## 3.3 Solved Numerical Problem 2: 2D Particle Swarm Optimization Iteration

**Problem Statement:**  
Minimize the 2D Sphere function $f(x_1, x_2) = x_1^2 + x_2^2$.  
Consider a swarm of 2 particles:  
- **Particle 1:** Position $\mathbf{x}_1^0 = [3.0, 4.0]^T$, Velocity $\mathbf{v}_1^0 = [0.5, -0.5]^T$, $\text{pbest}_1 = [3.0, 4.0]^T$
- **Particle 2:** Position $\mathbf{x}_2^0 = [-1.0, 2.0]^T$, Velocity $\mathbf{v}_2^0 = [-0.2, 0.4]^T$, $\text{pbest}_2 = [-1.0, 2.0]^T$

Given algorithm parameters: $w = 0.7$, $c_1 = 1.5$, $c_2 = 1.5$.  
Random numbers generated for iteration 1:  
- For Particle 1: $r_1 = [0.4, 0.6]^T$, $r_2 = [0.5, 0.3]^T$  
- For Particle 2: $r_1 = [0.7, 0.2]^T$, $r_2 = [0.8, 0.9]^T$  

Perform the complete 1st iteration update for both particles.

### Solution:

#### Step 1: Evaluate Initial Fitness & Identify Global Best ($\text{gbest}$)
- $f(\mathbf{x}_1^0) = 3.0^2 + 4.0^2 = 9.0 + 16.0 = 25.0$
- $f(\mathbf{x}_2^0) = (-1.0)^2 + 2.0^2 = 1.0 + 4.0 = 5.0$

Since $f(\mathbf{x}_2^0) = 5.0 < f(\mathbf{x}_1^0) = 25.0$, the global best position is:
$$\text{gbest} = \mathbf{x}_2^0 = [-1.0, 2.0]^T, \quad f(\text{gbest}) = 5.0$$

#### Step 2: Update Particle 1 (Velocity & Position)
Formula along dimension $j$: $v_{1j}^1 = w v_{1j}^0 + c_1 r_1 (\text{pbest}_{1j} - x_{1j}^0) + c_2 r_2 (\text{gbest}_j - x_{1j}^0)$

- **Dimension 1 ($j=1$):**
  - Cognitive term: $c_1 r_1 (\text{pbest}_{1,1} - x_{1,1}^0) = 1.5 \times 0.4 \times (3.0 - 3.0) = 0$
  - Social term: $c_2 r_2 (\text{gbest}_1 - x_{1,1}^0) = 1.5 \times 0.5 \times (-1.0 - 3.0) = 0.75 \times (-4.0) = -3.0$
  - Velocity: $v_{1,1}^1 = 0.7 \times 0.5 + 0 + (-3.0) = 0.35 - 3.0 = -2.65$
  - Position: $x_{1,1}^1 = x_{1,1}^0 + v_{1,1}^1 = 3.0 + (-2.65) = 0.35$

- **Dimension 2 ($j=2$):**
  - Cognitive term: $c_1 r_1 (\text{pbest}_{1,2} - x_{1,2}^0) = 1.5 \times 0.6 \times (4.0 - 4.0) = 0$
  - Social term: $c_2 r_2 (\text{gbest}_2 - x_{1,2}^0) = 1.5 \times 0.3 \times (2.0 - 4.0) = 0.45 \times (-2.0) = -0.90$
  - Velocity: $v_{1,2}^1 = 0.7 \times (-0.5) + 0 + (-0.90) = -0.35 - 0.90 = -1.25$
  - Position: $x_{1,2}^1 = x_{1,2}^0 + v_{1,2}^1 = 4.0 + (-1.25) = 2.75$

Updated State for Particle 1:
$$\mathbf{x}_1^1 = [0.35, 2.75]^T, \quad \mathbf{v}_1^1 = [-2.65, -1.25]^T$$
New Fitness for Particle 1:
$$f(\mathbf{x}_1^1) = 0.35^2 + 2.75^2 = 0.1225 + 7.5625 = 7.6850$$
Since $7.6850 < 25.0$, update personal best: $\text{pbest}_1 = [0.35, 2.75]^T$.

#### Step 3: Update Particle 2 (Velocity & Position)

- **Dimension 1 ($j=1$):**
  - Cognitive term: $1.5 \times 0.7 \times (-1.0 - (-1.0)) = 0$
  - Social term: $1.5 \times 0.8 \times (-1.0 - (-1.0)) = 0$
  - Velocity: $v_{2,1}^1 = 0.7 \times (-0.2) + 0 + 0 = -0.14$
  - Position: $x_{2,1}^1 = -1.0 + (-0.14) = -1.14$

- **Dimension 2 ($j=2$):**
  - Cognitive term: $1.5 \times 0.2 \times (2.0 - 2.0) = 0$
  - Social term: $1.5 \times 0.9 \times (2.0 - 2.0) = 0$
  - Velocity: $v_{2,2}^1 = 0.7 \times 0.4 + 0 + 0 = 0.28$
  - Position: $x_{2,2}^1 = 2.0 + 0.28 = 2.28$

Updated State for Particle 2:
$$\mathbf{x}_2^1 = [-1.14, 2.28]^T, \quad \mathbf{v}_2^1 = [-0.14, 0.28]^T$$
New Fitness for Particle 2:
$$f(\mathbf{x}_2^1) = (-1.14)^2 + 2.28^2 = 1.2996 + 5.1984 = 6.4980$$
Since $6.4980 > 5.0$, personal best remains unchanged: $\text{pbest}_2 = [-1.0, 2.0]^T$.

#### Step 4: Update Global Best ($\text{gbest}$)
Comparing new candidate personal bests:
- $f(\text{pbest}_1) = 7.6850$
- $f(\text{pbest}_2) = 5.0000$

Thus, $\text{gbest}$ remains at $[-1.0, 2.0]^T$ with fitness $5.0$.

---

# Unit 4: Meta-heuristic Techniques

## 4.1 Overview of Modern Meta-heuristics
Meta-heuristics are higher-level algorithmic frameworks that coordinate local search heuristics and global exploration strategies.

```
+-----------------------------------------------------------------------------------+
|                           META-HEURISTIC CLASSIFICATION                           |
+-------------------+--------------------+--------------------+---------------------+
| Evolutionary      | Swarm Intelligence | Physics/Cosmology  | Bio-Inspired        |
| - Genetic Alg (GA)| - PSO, ACO, ABC    | - Multi-Verse (MVO)| - Symbiotic (SOS)   |
| - Differential Ev | - Bat Alg (BA)     | - Water Wave (WWO) | - Invasive Weed(IWO)|
+-------------------+--------------------+--------------------+---------------------+
```

---

## 4.2 Multi-Verse Optimizer (MVO)
Multi-Verse Optimizer (MVO), created by Seyedali Mirjalili (2016), is inspired by concepts of multi-verse theory in cosmology (White holes, Black holes, and Wormholes).

### 4.2.1 Mathematical Mechanics
1. **White/Black Hole Tunneling:** Universes with higher inflation rates (better fitness) act as white holes to launch objects; universes with lower inflation rates act as black holes.
2. **Wormhole Mechanism:** Objects travel through wormholes toward the best universe found so far:
   $$x_i^j = \begin{cases}
   \begin{cases} 
   X_j + TDR \cdot \left((ub_j - lb_j) \cdot r_4 + lb_j\right) & r_3 < 0.5 \\
   X_j - TDR \cdot \left((ub_j - lb_j) \cdot r_4 + lb_j\right) & r_3 \ge 0.5 
   \end{cases} & r_2 < WEP \\
   x_i^j & r_2 \ge WEP
   \end{cases}$$

where Travelling Distance Rate ($TDR$) and Wormhole Existence Probability ($WEP$) are dynamically updated:
$$WEP = WEP_{\min} + k \cdot \left(\frac{WEP_{\max} - WEP_{\min}}{K_{\max}}\right)$$
$$TDR = 1 - \left(\frac{k}{K_{\max}}\right)^{1/p}$$

---

## 4.3 Invasive Weed Optimization (IWO)
Invasive Weed Optimization (IWO), developed by Mehrabian and Lucas (2006), mimics the colonizing behavior of agricultural weeds.

### 4.3.1 Seed Production Equation
The number of seeds $S_i$ produced by weed $i$ scales linearly with its fitness:
$$S_i = \text{floor}\left( S_{\min} + \frac{f_i - f_{\text{worst}}}{f_{\text{best}} - f_{\text{worst}}} (S_{\max} - S_{\min}) \right)$$

### 4.3.2 Spatial Dispersal
Seeds are dispersed around the parent weed following a zero-mean Gaussian distribution whose standard deviation $\sigma_k$ reduces at each iteration:
$$\sigma_k = \left( \frac{K_{\max} - k}{K_{\max}} \right)^n (\sigma_{\text{initial}} - \sigma_{\text{final}}) + \sigma_{\text{final}}$$

---

# Unit 5: Intelligent Systems & Electrical Engineering Applications

## 5.1 Solar PV Maximum Power Point Tracking (MPPT) under Partial Shading
Under non-uniform solar irradiance, PV module $P-V$ characteristics exhibit multiple local peaks. Traditional P&O algorithms fail by getting trapped in local optima.

```
       Power P (W)
          ^
       100|          Global Peak (MPP)
          |             /\
        50|   Local    /  \
          |   Peak    /    \
          |   /\     /      \
         0+--/--\---/--------\----------> Voltage V (V)
            V_L1   V_G        V_oc
```

### 5.1.1 PSO-Based MPPT Formulation
- **Decision Variable:** Converter Duty Ratio $D \in [D_{\min}, D_{\max}]$.
- **Objective Function:** Maximize PV output power $P_{pv}(D) = V_{pv} \times I_{pv}$.
- **Swarm Execution:** Particles update duty ratios $D_i^{k+1}$. Velocity clamping prevents duty cycle steps from violating converter dynamic response limits.

---

## 5.2 Optimal Power Flow (OPF) with Valve-Point Loading Effects
Real power generation cost functions incorporating multi-valve steam turbines feature non-smooth ripple effects:
$$F_i(P_{Gi}) = a_i P_{Gi}^2 + b_i P_{Gi} + c_i + \left| e_i \cdot \sin\left(f_i \cdot (P_{Gi}^{\min} - P_{Gi})\right) \right|$$

Traditional gradient methods break down due to non-differentiability. Meta-heuristic algorithms (GA, PSO, SOS) solve the non-convex OPF problem effortlessly, maintaining generator active/reactive limits and transmission line thermal ratings.

---
"""

teacher_guide_content = r"""# EE3631: Soft Computing Techniques — Comprehensive Teacher's Guide & Syllabus Plan

---

## Course Information & Pedagogical Framework
**Course Code:** EE3631  
**Course Title:** Soft Computing Techniques  
**Credit Structure:** 3-0-0 (3 Lecture Hours per week)  
**Total Contact Hours:** 30 Lecture Modules  

---

# Part 1: 30-Lecture Detailed Delivery Plan

| Lecture # | Topic & Core Focus | Blackboard / Slide Plan | Essential Formulas & Key Metrics | Homework & Textbook References |
| :---: | :--- | :--- | :--- | :--- |
| **L01** | Introduction to Soft Computing vs Hard Computing | Paradigm comparison table, Determinism vs Stochastics | Precision vs Low Cost trade-off | Sivanandam Ch 1, Deb Ch 1 |
| **L02** | Optimization Formulations: Constrained & Unconstrained | General objective function, Penalty function transformation | $\Phi(\mathbf{x}) = f(\mathbf{x}) + \lambda \sum g_i^2$ | Deb Ch 2 |
| **L03** | Overview of Intelligent Systems in Electrical Engineering | Block diagrams of AGC, OPF, Solar MPPT, Drives | Optimization search classification | Karray & de Silva Ch 1 |
| **L04** | Genetic Algorithms: History & Biological Analogy | Darwinian selection, Chromosomes, Genes, Genotype/Phenotype | Natural selection mapping | Deb Ch 3, Sivanandam Ch 4 |
| **L05** | GA Encoding Schemes: Binary, Real, Permutation | Bit-length sizing $2^L \ge (b-a)/\epsilon$, Real vectors | Mapping $x = a + \frac{\text{decimal}}{2^L - 1}(b-a)$ | Deb Ch 3 |
| **L06** | GA Selection Mechanisms | Roulette Wheel, Tournament, Rank selection | $p_i = f_i / \sum f_k$, Selection pressure | Sivanandam Ch 4 |
| **L07** | GA Crossover Operators | Single-point, Two-point, Uniform, SBX crossover | Crossover probability $P_c \approx 0.6 - 0.9$ | Deb Ch 3 |
| **L08** | GA Mutation Operators | Bit-flip mutation, Polynomial mutation, Gaussian perturbation | Mutation probability $P_m \approx 0.001 - 0.05$ | Deb Ch 3 |
| **L09** | Holland's Schema Theorem Derivation (Part I) | Schemata definition, Order $o(H)$, Defining length $\delta(H)$ | Selection effect $M(H,t+1) = M(H,t)\frac{f(H)}{\bar{f}}$ | Deb Ch 3, Holland (1975) |
| **L10** | Holland's Schema Theorem Derivation (Part II) | Crossover & Mutation survival probabilities derivation | $M(H,t+1) \ge M(H,t)\frac{f(H)}{\bar{f}}[1 - P_c\frac{\delta(H)}{L-1} - o(H)P_m]$ | Deb Ch 3 |
| **L11** | Convergence Analysis of Genetic Algorithms | Markov chain model, Elitism strategy proof | Premature convergence mitigation | Sivanandam Ch 4 |
| **L12** | Multi-level & Multi-objective Optimization Principles | Pareto dominance, Non-dominated sorting (NSGA-II) | Crowding distance metric | Deb Ch 4-5 |
| **L13** | Swarm Intelligence: Biological Foundations & Principles | Bird flocking, Fish schooling self-organization rules | Social vs Individual intelligence | Kennedy & Eberhart Ch 1 |
| **L14** | Particle Swarm Optimization (PSO): Derivation | Velocity and position update vector equations | $v_i^{k+1} = w v_i^k + c_1 r_1(pbest - x_i) + c_2 r_2(gbest - x_i)$ | Yang Ch 2, Kennedy Ch 3 |
| **L15** | Parameter Tuning in PSO: Inertia & Acceleration | Linear inertia decay, Constriction factor $\chi$ | $w(k) = w_{\max} - \frac{w_{\max}-w_{\min}}{K_{\max}} k$ | Yang Ch 2 |
| **L16** | Ant Colony Optimization (ACO): Path Search Mechanics | Pheromone deposit, Evaporation dynamics, Graph routing | $p_{ij}^k = \frac{[\tau_{ij}]^\alpha [\eta_{ij}]^\beta}{\sum [\tau_{il}]^\alpha [\eta_{il}]^\beta}$ | Yang Ch 4 |
| **L17** | Artificial Bee Colony (ABC) Algorithm | Employed, Onlooker, Scout bees role allocation | Food source fitness evaluation | Yang Ch 5 |
| **L18** | Bat Algorithm (BA): Frequency & Loudness Dynamics | Pulse emission rate, Frequency tuning range | $f_i = f_{\min} + (f_{\max}-f_{\min})\beta$ | Yang Ch 6 |
| **L19** | Meta-heuristics: Water Wave Optimization (WWO) | Propagation, Refraction, and Breaking wave operators | Wave height $h$ and wavelength $\lambda$ updates | Yang Ch 8 |
| **L20** | Multi-Verse Optimizer (MVO) Algorithm | White hole, Black hole, Wormhole cosmological models | $WEP$ and $TDR$ dynamic rates | Mirjalili (2016) |
| **L21** | Symbiotic Organisms Search (SOS) Algorithm | Mutualism, Commensalism, Parasitism biological phases | Mutual vector calculation | Yang Ch 9 |
| **L22** | Invasive Weed Optimization (IWO) | Weed colonization, Seed production, Gaussian dispersal | $\sigma_k = \left(\frac{K_{\max}-k}{K_{\max}}\right)^n (\sigma_{init}-\sigma_{final}) + \sigma_{final}$ | Mehrabian & Lucas (2006) |
| **L23** | Comparative Performance Analysis of Meta-heuristics | Benchmark test functions (Sphere, Rastrigin, Ackley) | Exploitation vs Exploration metrics | Yang Ch 10 |
| **L24** | Applications of Soft Computing in Electrical Power Systems | AGC, Economic Load Dispatch with valve-point effects | Non-convex cost minimization | Khosla et al. Ch 3 |
| **L25** | Solar PV MPPT under Partial Shading using PSO | Global MPP tracking vs local traps in P-V curves | Duty ratio vector updating $D_i^{k+1}$ | Khosla et al. Ch 5 |
| **L26** | Optimal Power Flow (OPF) using GA and PSO | Loss minimization, Voltage profile enhancement | Penalty function integration | Deb Ch 8 |
| **L27** | Soft Computing in Electric Drives & Control | Controller gain tuning ($K_p, K_i, K_d$) using PSO | ITAE / ISE performance index minimization | Karray Ch 6 |
| **L28** | Transformer Fault Diagnosis using Intelligent Systems | Dissolved Gas Analysis (DGA) classification | Fuzzy-GA rules extraction | Sivanandam Ch 8 |
| **L29** | Hybrid Soft Computing Frameworks | Neuro-Fuzzy (ANFIS), GA-Fuzzy, PSO-ANN integration | Hybrid learning algorithms | Karray Ch 7 |
| **L30** | Future Horizons & Course Review | Quantum soft computing, Deep reinforcement learning | Comprehensive synthesis | Course Review |

---

# Part 2: Standard Textbook Synthesis & Mapping

### 1. Kalyanmoy Deb — *Multi-Objective Optimization using Evolutionary Algorithms* (Wiley)
- **Strengths:** Unmatched mathematical rigor on Genetic Algorithms, Schema theorem, and multi-objective optimization (NSGA-II).
- **Best Used For:** Units 1 & 2 (GA mechanics, Schema Theorem derivation, Crossover/Mutation operators).

### 2. Xin-She Yang — *Recent Advances in Swarm Intelligence and Evolutionary Computation* (Springer)
- **Strengths:** Exhaustive authoritative coverage of swarm algorithms (PSO, ACO, BA, WWO, SOS).
- **Best Used For:** Units 3 & 4 (Swarm Intelligence & Meta-heuristic algorithm formulations).

### 3. S.N. Sivanandam & S.N. Deepa — *Principles of Soft Computing* (Wiley India)
- **Strengths:** Student-friendly explanations, numerical step-by-step examples, hybrid intelligent systems.
- **Best Used For:** Unit 1 (Fundamentals), Unit 2 (GA numericals), Unit 5 (Applications).

---

# Part 3: Common Student Misconceptions & Pedagogical Strategies

### 1. Misconception: GA vs. Gradient Descent Traps
- **Student Error:** Believing GAs calculate derivatives to determine search direction.
- **Pedagogical Strategy:** Highlight that GAs are derivative-free black-box optimizers using objective function values directly, allowing them to escape local minima traps in non-convex functions.

### 2. Misconception: PSO Velocity Explosion
- **Student Error:** Assuming PSO particles will always stay inside the solution domain without bounds checking.
- **Pedagogical Strategy:** Demonstrate how unconstrained velocity updates lead to exponential trajectory divergence. Teach velocity clamping ($[-V_{\max}, V_{\max}]$) and position boundary reflection.

---

# Part 4: Comprehensive Question Bank & Marking Rubrics

## Short Answer Questions (5 Marks Each)

### Q1: Differentiate between Hard Computing and Soft Computing with engineering examples.
**Marking Rubric:**
- **Definition & Paradigm Distinction (2 Marks):** Correctly defines hard computing (exact, crisp, deterministic) vs soft computing (tolerant of imprecision, heuristic, stochastic).
- **Comparative Table (2 Marks):** At least 4 distinct technical parameters (logic type, search space, noise tolerance, scaling).
- **Engineering Examples (1 Mark):** Mentions Newton-Raphson load flow (Hard) vs PSO Solar MPPT (Soft).

---

## Long Analytical & Numerical Questions (15 Marks Each)

### Q2: Derive Holland's Schema Theorem from first principles and explain the physical significance of Building Blocks. (15 Marks)

**Marking Rubric:**
1. **Definitions (3 Marks):** Defines Schema $H$, Order $o(H)$, Defining length $\delta(H)$, String length $L$.
2. **Selection Derivation (3 Marks):** Shows $M(H, t+1)_{\text{select}} = M(H, t) \frac{f(H)}{\bar{f}}$ with roulette wheel selection probability.
3. **Crossover Survival Derivation (3 Marks):** Proves survival probability $p_s(H) \ge 1 - P_c \frac{\delta(H)}{L-1}$.
4. **Mutation Survival Derivation (3 Marks):** Proves $p_{sm}(H) = (1 - P_m)^{o(H)} \approx 1 - o(H) P_m$.
5. **Final Combined Equation & Interpretation (3 Marks):** Writes complete Schema Theorem inequality and explains Building Block Hypothesis.

---
"""

write_file('EE3631_Soft_Computing_Techniques', 'EE3631_Student_Notes.md', student_notes_content)
write_file('EE3631_Soft_Computing_Techniques', 'EE3631_Teacher_Guide.md', teacher_guide_content)
print("EE3631 complete.")
