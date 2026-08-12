# EE2031: Power System Generation and Transmission
## Comprehensive Student Lecture Notes

---

## Course Overview & Learning Objectives

This course provides a foundational understanding of electric power generation economics, physical parameters of transmission lines, steady-state performance modeling, mechanical design of overhead structures, wave propagation, and underground power cable engineering.

Upon completing this course, students will be able to:
1. Formulate economic metrics of power generation and solve basic economic load dispatch problems.
2. Calculate transmission line resistance, inductance (GMD/GMR), and capacitance including ground effects.
3. Derive ABCD parameters and analyze performance (voltage regulation, efficiency, circle diagrams, Ferranti effect) for short, medium, and long transmission lines.
4. Calculate disruptive and visual critical voltages for corona loss evaluation.
5. Compute wave reflection/refraction coefficients and draw Bewley lattice diagrams for travelling waves.
6. Evaluate voltage distribution across insulator strings, string efficiency, and sag/tension under environmental loads.
7. Model single-core and 3-core underground cables, calculate dielectric stress, and apply grading techniques.

---

# Module 1: Power Generation Economics & Dispatch

## 1.1 Load Definitions & Demand Metrics

Electric power distribution networks supply continuously fluctuating loads. To quantify load variation and evaluate plant efficiency, utility engineers define key operational metrics:

### 1. Connected Load
The sum of continuous power ratings of all energy-consuming equipment connected to the supply system.
$$\text{Connected Load} = \sum_{k=1}^{N} P_{\text{rating}, k} \quad [\text{kW or MW}]$$

### 2. Maximum Demand ($P_{\max}$)
The maximum load consumed by a customer or system during a specified short interval (e.g., 15 minutes or 30 minutes) over a given period (daily, monthly, or yearly).

### 3. Demand Factor ($DF$)
$$\text{Demand Factor} = \frac{\text{Maximum Demand}}{\text{Connected Load}} \le 1.0$$

### 4. Average Load ($P_{\text{avg}}$)
The average power consumed over a specific time period $T$ (hours):
$$P_{\text{avg}} = \frac{\text{Total Energy Consumed during period } T \text{ (kWh)}}{T \text{ (hours)}} = \frac{1}{T} \int_{0}^{T} P(t) \, dt$$

### 5. Load Factor ($LF$)
$$\text{Load Factor} = \frac{\text{Average Load}}{\text{Maximum Demand}} = \frac{P_{\text{avg}}}{P_{\max}} = \frac{\text{Energy generated in period } T}{P_{\max} \times T} \le 1.0$$
*Significance*: A higher load factor indicates a flatter load demand curve, reducing the per-unit cost of generated electricity.

### 6. Diversity Factor ($DivF$)
The ratio of the sum of individual maximum demands of various subdivisions of a system to the maximum demand of the overall system:
$$\text{Diversity Factor} = \frac{\sum_{i=1}^{m} P_{\max, i}}{P_{\max, \text{system}}} \ge 1.0$$
*Significance*: Individual peak demands rarely occur at the exact same instant. $DivF > 1.0$ lowers the total maximum demand required from the central generating station, reducing capital investment.

### 7. Plant Capacity Factor ($CF$)
$$\text{Plant Capacity Factor} = \frac{\text{Average Load}}{\text{Total Rated Plant Capacity}} = \frac{P_{\text{avg}}}{C_{\text{plant}}}$$
$$\text{Reserve Capacity} = C_{\text{plant}} - P_{\max}$$
If Reserve Capacity is zero, $CF = LF$.

### 8. Plant Use Factor ($UF$)
$$\text{Plant Use Factor} = \frac{\text{Actual Energy Produced (kWh)}}{\text{Plant Capacity} \times \text{Hours in Operation}}$$

---

## 1.2 Load Curves and Load Duration Curves (LDC)

### Chronological Load Curve
A graph plotting system load $P(t)$ against time $t$ over 24 hours (daily load curve) or 8760 hours (annual load curve).

```
   Load (MW)
     ^
Pmax |--------+            +----
     |        |            |    |
Pavg | - - - -|- - - - - -|- - - - - (Average Load)
     |   /\   |   +---+    |    |
Pmin |__/  \__|___|   |____|____|____
     +---------------------------------> Time (Hours)
     0        6       12   18   24
```

### Load Duration Curve (LDC)
Obtained by rearranging the chronological load profile in descending order of load magnitude.

```
   Load (MW)
     ^
Pmax |\
     | \  (Base Load Region)
     |  \
     |   \___________________
Pmin |   |                   |
     +-----------------------> Operating Time (Hours)
     0                        8760 hrs
```

#### Key Properties of LDC:
1. Area under the LDC represents the **total electrical energy generated**:
   $$E_{\text{total}} = \int_{0}^{T} P(\tau) \, d\tau \quad [\text{kWh}]$$
2. The peak portion specifies the required **Peak Load Plant** rating.
3. The continuous baseline envelope specifies the required **Base Load Plant** capacity.

---

## 1.3 Base Load and Peak Load Power Plants

Power plants are categorized by their operational response time, marginal operating cost, and capacity factor:

```mermaid
graph TD
    A[Total System Load] --> B[Base Load: Constant Minimum Demand]
    A --> C[Peak Load: Short-Duration Fluctuating Peaks]
    B --> D[Base Load Plants: Thermal, Nuclear, Run-of-River Hydro]
    C --> E[Peak Load Plants: Gas Turbine, Pumped-Storage Hydro, Diesel]
    D --> F[High Capital Cost, Very Low Marginal Operating Cost]
    E --> G[Low Capital Cost, High Marginal Operating Cost]
```

| Parameter | Base Load Power Plants | Peak Load Power Plants |
| :--- | :--- | :--- |
| **Primary Types** | Coal-Thermal, Nuclear, Large Run-of-River Hydro | Gas Turbine, Pumped Storage Hydro, Diesel |
| **Startup Time** | Slow (Several hours to 1 day) | Rapid (5 to 15 minutes) |
| **Capital Cost** | Very High | Low to Medium |
| **Operating/Fuel Cost**| Low per kWh | High per kWh |
| **Capacity Factor ($CF$)**| High ($0.65 - 0.90$) | Low ($0.05 - 0.25$) |

---

## 1.4 Tariff Structure in Power Utilities

A tariff is the rate scheme at which electrical energy is billed to consumers.

### 1. Flat Rate Tariff
$$\text{Total Bill} = c \cdot E \quad [\text{INR or USD}]$$
where $c$ is rate per kWh and $E$ is total energy consumed in kWh.

### 2. Block Rate Tariff
Energy consumption is divided into blocks with progressively decreasing rates:
$$\text{Total Bill} = c_1 E_1 + c_2 E_2 + c_3 E_3 + \dots \quad (c_1 > c_2 > c_3)$$

### 3. Two-Part Tariff
Separates fixed capital charges from variable operating charges:
$$\text{Total Bill} = A \cdot (\text{Maximum Demand in kW}) + B \cdot (\text{Energy Consumed in kWh})$$

### 4. Maximum Demand Tariff
Similar to two-part tariff, but maximum demand is measured directly using a maximum demand indicator (MDI).

### 5. Power Factor Tariff (kVA Rate Tariff)
Penalizes consumers operating at low power factors:
$$\text{Total Bill} = A \cdot (\text{kVA Demand}) + B \cdot (\text{kWh Energy})$$
Since $\text{kVA} = \frac{\text{kW}}{\cos\phi}$, a lower power factor $\cos\phi$ increases kVA demand and total bill.

---

## 1.5 Economic Load Dispatch (ELD) Basics

Economic Load Dispatch minimizes the total fuel cost of operating $N$ generation units supplying a common load $P_D$, neglecting transmission losses.

### Cost Function Modeling
The fuel cost $C_i$ of unit $i$ as a function of real power output $P_{Gi}$:
$$C_i(P_{Gi}) = a_i + b_i P_{Gi} + c_i P_{Gi}^2 \quad [\text{$/h or INR/h}]$$
Incremental Fuel Cost (IFC) $\lambda_i$:
$$\lambda_i = \frac{dC_i}{dP_{Gi}} = b_i + 2 c_i P_{Gi} \quad [\text{$/MWh}]$$

### Optimization Problem (Without Losses)
$$\text{Minimize } C_T = \sum_{i=1}^{N} C_i(P_{Gi})$$
$$\text{Subject to } \sum_{i=1}^{N} P_{Gi} - P_D = 0$$

Using the method of Lagrange Multipliers:
$$\mathcal{L}(P_{G1}, \dots, P_{GN}, \lambda) = \sum_{i=1}^{N} C_i(P_{Gi}) - \lambda \left( \sum_{i=1}^{N} P_{Gi} - P_D \right)$$

Taking partial derivatives:
$$\frac{\partial \mathcal{L}}{\partial P_{Gi}} = \frac{dC_i}{dP_{Gi}} - \lambda = 0 \implies \frac{dC_i}{dP_{Gi}} = \lambda \quad \forall i = 1, 2, \dots, N$$

#### Equal Incremental Cost Criterion:
$$\frac{dC_1}{dP_{G1}} = \frac{dC_2}{dP_{G2}} = \dots = \frac{dC_N}{dP_{GN}} = \lambda$$

### Generator Output Limits
If unit $i$ reaches its lower or upper generation limit ($P_{Gi,\min}$ or $P_{Gi,\max}$):
$$P_{Gi} = \begin{cases} P_{Gi,\min} & \text{if } \frac{dC_i}{dP_{Gi}} > \lambda \\ P_{Gi,\max} & \text{if } \frac{dC_i}{dP_{Gi}} < \lambda \end{cases}$$
The remaining units operate at equal incremental cost $\lambda$.

---

## 1.6 Solved Numerical Problems (Module 1)

### Problem 1.1: Load Factors and Capacity Calculations
A generating station supplies three customer loads:
- Industrial Load: $P_{\max 1} = 15 \text{ MW}$, $LF_1 = 0.50$
- Commercial Load: $P_{\max 2} = 8 \text{ MW}$, $LF_2 = 0.35$
- Domestic Load: $P_{\max 3} = 5 \text{ MW}$, $LF_3 = 0.20$

The diversity factor of the system is $1.40$, and the station capacity factor is $0.45$.
Calculate:
1. Overall system maximum demand.
2. Total energy generated per year.
3. System load factor.
4. Reserve capacity of the plant.

#### Solution:
**Step 1: System Maximum Demand**
$$\text{Diversity Factor} = \frac{\sum P_{\max, i}}{P_{\max, \text{system}}} \implies 1.40 = \frac{15 + 8 + 5}{P_{\max, \text{system}}} = \frac{28}{P_{\max, \text{system}}}$$
$$P_{\max, \text{system}} = \frac{28}{1.40} = 20.0 \text{ MW}$$

**Step 2: Total Energy Generated per Year**
Average load of individual loads:
$$P_{\text{avg}, 1} = 15 \times 0.50 = 7.50 \text{ MW}$$
$$P_{\text{avg}, 2} = 8 \times 0.35 = 2.80 \text{ MW}$$
$$P_{\text{avg}, 3} = 5 \times 0.20 = 1.00 \text{ MW}$$
$$\text{Total System Average Load } P_{\text{avg, sys}} = 7.50 + 2.80 + 1.00 = 11.30 \text{ MW}$$

Energy generated per year ($T = 8760 \text{ hrs}$):
$$E_{\text{annual}} = P_{\text{avg, sys}} \times 8760 = 11.30 \text{ MW} \times 8760 \text{ h} = 98,988 \text{ MWh} = 9.8988 \times 10^7 \text{ kWh}$$

**Step 3: System Load Factor**
$$\text{System } LF = \frac{P_{\text{avg, sys}}}{P_{\max, \text{system}}} = \frac{11.30}{20.0} = 0.565 \quad (56.5\%)$$

**Step 4: Reserve Capacity**
$$\text{Plant Capacity Factor } CF = \frac{P_{\text{avg, sys}}}{C_{\text{plant}}} \implies 0.45 = \frac{11.30}{C_{\text{plant}}}$$
$$C_{\text{plant}} = \frac{11.30}{0.45} = 25.11 \text{ MW}$$
$$\text{Reserve Capacity} = C_{\text{plant}} - P_{\max, \text{system}} = 25.11 - 20.00 = 5.11 \text{ MW}$$

---

### Problem 1.2: Economic Load Dispatch Without Losses
A power plant operates two units with cost functions:
$$C_1(P_{G1}) = 0.08 P_{G1}^2 + 30 P_{G1} + 100 \quad [\text{INR/h}]$$
$$C_2(P_{G2}) = 0.10 P_{G2}^2 + 25 P_{G2} + 150 \quad [\text{INR/h}]$$
where $P_{G1}, P_{G2}$ are in MW. Generator limits are:
$$20 \text{ MW} \le P_{G1} \le 120 \text{ MW}, \quad 20 \text{ MW} \le P_{G2} \le 120 \text{ MW}$$
Find the optimal economic allocation and total cost when total load demand $P_D = 150 \text{ MW}$.

#### Solution:
**Step 1: Set up Incremental Fuel Costs**
$$\lambda_1 = \frac{dC_1}{dP_{G1}} = 0.16 P_{G1} + 30$$
$$\lambda_2 = \frac{dC_2}{dP_{G2}} = 0.20 P_{G2} + 25$$

**Step 2: Apply Equal Incremental Cost Criterion**
$$\lambda_1 = \lambda_2 = \lambda$$
$$0.16 P_{G1} + 30 = \lambda \implies P_{G1} = \frac{\lambda - 30}{0.16}$$
$$0.20 P_{G2} + 25 = \lambda \implies P_{G2} = \frac{\lambda - 25}{0.20}$$

**Step 3: Power Balance Equation**
$$P_{G1} + P_{G2} = 150$$
$$\frac{\lambda - 30}{0.16} + \frac{\lambda - 25}{0.20} = 150$$
$$6.25(\lambda - 30) + 5.0(\lambda - 25) = 150$$
$$6.25 \lambda - 187.5 + 5.0 \lambda - 125 = 150$$
$$11.25 \lambda = 462.5 \implies \lambda = 41.111 \text{ INR/MWh}$$

**Step 4: Compute Power Generations**
$$P_{G1} = \frac{41.111 - 30}{0.16} = 69.44 \text{ MW}$$
$$P_{G2} = \frac{41.111 - 25}{0.20} = 80.56 \text{ MW}$$

Both outputs satisfy $20 \le P_{Gi} \le 120 \text{ MW}$.

**Step 5: Total Cost Computation**
$$C_1(69.44) = 0.08(69.44)^2 + 30(69.44) + 100 = 385.75 + 2083.20 + 100 = 2568.95 \text{ INR/h}$$
$$C_2(80.56) = 0.10(80.56)^2 + 25(80.56) + 150 = 648.99 + 2014.00 + 150 = 2812.99 \text{ INR/h}$$
$$C_T = 2568.95 + 2812.99 = 5381.94 \text{ INR/h}$$

---

# Module 2: Transmission Line Parameters

Transmission line parameters ($R, L, C, G$) dictate power transfer capacity, voltage drop, and losses.

```
       Transmission Line Model Parameter Topology
       
            Resistance (R)      Inductance (L)
         +---[\\\\\\\\\]-------( L L L L )---+
         |                                   |
         |        Conductance (G)            |
   Input |           +--[ R_g ]--+           | Output
         |           |           |           |
         +-----------+---|(------+-----------+
                       Capacitance (C)
```

---

## 2.1 Transmission Line Resistance

### DC Resistance
$$R_{dc} = \frac{\rho \cdot l}{A} \quad [\Omega]$$
where $\rho$ is resistivity ($\Omega\cdot\text{m}$), $l$ is conductor length ($\text{m}$), and $A$ is cross-sectional area ($\text{m}^2$).

### Temperature Dependence
$$R_{T2} = R_{T1} \left[ 1 + \alpha_{T1} (T_2 - T_1) \right] = R_{T1} \left( \frac{T_2 + T_0}{T_1 + T_0} \right)$$
For Annealed Copper: $T_0 = 234.5^\circ\text{C}$; for Hard-Drawn Aluminum (ACSR): $T_0 = 228^\circ\text{C}$.

### Skin Effect
Alternating current creates alternating internal magnetic flux. Inner strands link more internal flux than outer strands, producing higher inductive reactance at the center. Current shifts to the conductor outer surface, reducing effective area and increasing resistance:
$$R_{ac} > R_{dc} \quad (R_{ac} \approx 1.02 \text{ to } 1.08 \times R_{dc} \text{ at } 50 \text{ Hz})$$

### Proximity Effect
Flux generated by current in adjacent conductors alters current density distribution across conductor cross-sections, further increasing effective AC resistance.

---

## 2.2 Line Inductance: First Principles & Derivations

Inductance is flux linkage per unit current:
$$L = \frac{\lambda}{I} = \frac{N \psi}{I} \quad [\text{H/m}]$$

### 1. Internal Flux Linkage Derivation
Consider a solid cylindrical conductor of radius $r$ carrying current $I$ uniformly distributed over cross-section $A = \pi r^2$.

```
     Cross section of conductor radius r
            +-------------------+
            |    r_x   .        |
            |     o--->         |
            |   ( ( . ) )       |  Current I flowing out
            |    dx |           |
            +-------+-----------+
```

Current enclosed within radius $x \le r$:
$$I_x = I \left( \frac{\pi x^2}{\pi r^2} \right) = I \frac{x^2}{r^2}$$
By Ampere's Circuital Law, magnetic field intensity $H_x$ at radius $x$:
$$2\pi x H_x = I_x \implies H_x = \frac{I x}{2\pi r^2} \quad [\text{A/m}]$$
Flux density $B_x$:
$$B_x = \mu_0 \mu_r H_x = \frac{\mu_0 I x}{2\pi r^2} \quad (\text{taking } \mu_r = 1)$$
Flux $d\phi_x$ per meter length in tubular element of thickness $dx$:
$$d\phi_x = B_x \cdot (1 \cdot dx) = \frac{\mu_0 I x}{2\pi r^2} dx$$
This flux links only fraction $(x/r)^2$ of the total current:
$$d\lambda_{\text{int}} = \left(\frac{x}{r}\right)^2 d\phi_x = \frac{\mu_0 I x^3}{2\pi r^4} dx$$
Integrating from $x=0$ to $x=r$:
$$\lambda_{\text{int}} = \int_{0}^{r} \frac{\mu_0 I x^3}{2\pi r^4} dx = \frac{\mu_0 I}{2\pi r^4} \left[ \frac{r^4}{4} \right] = \frac{\mu_0 I}{8\pi} \quad [\text{Wb-t/m}]$$
Since $\mu_0 = 4\pi \times 10^{-7} \text{ H/m}$:
$$L_{\text{int}} = \frac{\lambda_{\text{int}}}{I} = \frac{\mu_0}{8\pi} = \frac{1}{2} \times 10^{-7} \quad [\text{H/m}]$$

### 2. External Flux Linkage Derivation
Flux linkages between distances $D_1$ and $D_2$ from center:
$$H_x = \frac{I}{2\pi x} \implies B_x = \frac{\mu_0 I}{2\pi x}$$
$$\lambda_{\text{ext}} = \int_{D_1}^{D_2} B_x dx = \frac{\mu_0 I}{2\pi} \int_{D_1}^{D_2} \frac{dx}{x} = \frac{\mu_0 I}{2\pi} \ln\left(\frac{D_2}{D_1}\right) \quad [\text{Wb-t/m}]$$

### 3. Total Inductance of Single-Phase 2-Wire Line
For two conductors separated by distance $D$, each of radius $r$:

```
        Conductor 1 (+I)                 Conductor 2 (-I)
             ( r ) <-------- D ---------> ( r )
```

$$\lambda_1 = \lambda_{\text{int}} + \lambda_{\text{ext}} = \frac{\mu_0 I}{8\pi} + \frac{\mu_0 I}{2\pi} \ln\left(\frac{D}{r}\right)$$
$$\lambda_1 = \frac{\mu_0 I}{2\pi} \left[ \frac{1}{4} + \ln\left(\frac{D}{r}\right) \right] = \frac{\mu_0 I}{2\pi} \left[ \ln(e^{1/4}) + \ln\left(\frac{D}{r}\right) \right] = \frac{\mu_0 I}{2\pi} \ln\left(\frac{D}{r e^{-1/4}}\right)$$
Let $r' = r e^{-1/4} = 0.7788 \, r$ (Self GMR or fictive radius):
$$L_1 = \frac{\mu_0}{2\pi} \ln\left(\frac{D}{r'}\right) = 2 \times 10^{-7} \ln\left(\frac{D}{r'}\right) \quad [\text{H/m/conductor}]$$
Total loop inductance ($L_{\text{loop}} = 2 L_1$):
$$L_{\text{loop}} = 4 \times 10^{-7} \ln\left(\frac{D}{r'}\right) \quad [\text{H/m}]$$

---

## 2.3 Inductance of 3-Phase Lines

### 1. Symmetrical Spacing
Conductors $A, B, C$ arranged at vertices of an equilateral triangle with side $D$:

```
                  Conductor A
                       o
                      / \
                     /   \
                    /  D  \
                   /       \
     Conductor B  o---------o  Conductor C
                       D
```

Phase currents balance: $I_A + I_B + I_C = 0$.
Inductance per phase per meter:
$$L_A = 2 \times 10^{-7} \ln\left(\frac{D}{r'}\right) \quad [\text{H/m/phase}]$$

### 2. Unsymmetrical Spacing with Transposition
If spacing $D_{ab} \ne D_{bc} \ne D_{ca}$, induced flux linkages differ in each phase, creating voltage imbalance. Transposition balances inductance across phases over line length.

```
Transposition Cycle:
Position 1:  Phase A -> Pos 1, Phase B -> Pos 2, Phase C -> Pos 3
Position 2:  Phase A -> Pos 2, Phase B -> Pos 3, Phase C -> Pos 1
Position 3:  Phase A -> Pos 3, Phase B -> Pos 1, Phase C -> Pos 2
```

Geometric Mean Distance (GMD):
$$D_{m} = \text{GMD} = \sqrt[3]{D_{ab} \cdot D_{bc} \cdot D_{ca}}$$
Inductance per phase of transposed 3-phase line:
$$L = 2 \times 10^{-7} \ln\left(\frac{D_m}{D_s}\right) = 2 \times 10^{-7} \ln\left(\frac{\text{GMD}}{\text{GMR}}\right) \quad [\text{H/m/phase}]$$
where $D_s = \text{GMR} = r' = 0.7788 \, r$.

---

## 2.4 Bundled & Double-Circuit Conductor Configurations

### Bundled Conductors
Replacing a single solid conductor with sub-conductors bundled together increases effective GMR ($D_s$), lowering line inductance and corona loss while increasing capacitance.

For a 2-conductor bundle with sub-conductor spacing $d$:
$$D_s^{\text{bundle}} = \sqrt{r' \cdot d}$$
For a 4-conductor square bundle with side $d$:
$$D_s^{\text{bundle}} = \sqrt[4]{(r' \cdot d \cdot d \cdot d \sqrt{2})} = \sqrt[4]{\sqrt{2} r' d^3}$$

### Double-Circuit 3-Phase Lines
Double circuits connected in parallel lower total line impedance. Conductors are arranged to maximize system GMR ($D_s$) and minimize GMD ($D_m$).

```
Layout of Symmetrical Double Circuit:
    A o               o C'
    B o               o B'
    C o               o A'
```
$$\text{GMD} = \sqrt[3]{D_{AB} D_{BC} D_{CA}} \quad \text{where } D_{AB} = \sqrt{D_{ab} D_{a b'}}$$
$$\text{GMR}_L = \sqrt[3]{D_{sA} D_{sB} D_{sC}}$$

---

## 2.5 Line Capacitance Derivation & Earth Effect

### 1. Potential Difference Between Two Conductors
The electric charge $q$ per unit length on a long conductor creates radial field intensity:
$$E_x = \frac{q}{2\pi \varepsilon_0 x} \quad [\text{V/m}]$$
Potential difference $V_{12}$ between conductor 1 ($+q$) and conductor 2 ($-q$):
$$V_{12} = \frac{q}{\pi \varepsilon_0} \ln\left(\frac{D}{r}\right) \quad [\text{V}]$$

### 2. Single-Phase 2-Wire Line Capacitance
Line-to-line capacitance $C_{12}$:
$$C_{12} = \frac{q}{V_{12}} = \frac{\pi \varepsilon_0}{\ln(D/r)} \quad [\text{F/m}]$$
Line-to-neutral capacitance $C_n = 2 C_{12}$:
$$C_n = \frac{2\pi \varepsilon_0}{\ln(D/r)} \quad [\text{F/m/phase}]$$

### 3. Transposed 3-Phase Line Capacitance
Capacitance to neutral per phase:
$$C_n = \frac{2\pi \varepsilon_0}{\ln\left(\frac{\text{GMD}}{r}\right)} \quad [\text{F/m/phase}]$$
where $\varepsilon_0 = 8.854 \times 10^{-12} \text{ F/m}$. Charging current per phase:
$$I_c = \omega C_n V_{ph} = 2\pi f C_n \frac{V_{LL}}{\sqrt{3}} \quad [\text{A/km}]$$

### 4. Effect of Earth on Capacitance (Method of Images)
The earth plane (zero potential) increases line electric field and total capacitance. Using Method of Images, charges $+q$ and $-q$ at height $h$ above ground are mirrored by $-q$ and $+q$ at depth $h$ below ground:

```
        Line 1 (+q)  (h)             Line 2 (-q) (h)
     ================ GROUND PLANE (V=0) =================
        Image 1 (-q) (-h)            Image 2 (+q) (-h)
```

Capacitance to neutral including earth effect:
$$C_n = \frac{2\pi \varepsilon_0}{\ln\left(\frac{D}{r}\right) - \ln\sqrt{1 + \left(\frac{D}{2h}\right)^2}} \quad [\text{F/m/phase}]$$
*Conclusion*: Ground proximity ($h$) slightly **increases** capacitance to neutral ($C_n$).

---

## 2.6 Solved Numerical Problems (Module 2)

### Problem 2.1: Inductance of Transposed 3-Phase Line
A 3-phase, 50 Hz, transposed transmission line has horizontal spacing $D_{ab} = 4 \text{ m}, D_{bc} = 4 \text{ m}, D_{ca} = 8 \text{ m}$. The conductors are ACSR with outside radius $r = 1.2 \text{ cm}$.

```
        Phase A           Phase B           Phase C
           o-----------------o-----------------o
                   4 m               4 m
           <------------------- 8 m ------------------->
```

Calculate:
1. GMD and GMR of the line.
2. Inductance per phase per km.
3. Inductive reactance per phase for a 100 km line.

#### Solution:
**Step 1: Compute GMD and GMR**
$$D_m = \text{GMD} = \sqrt[3]{D_{ab} \cdot D_{bc} \cdot D_{ca}} = \sqrt[3]{4 \times 4 \times 8} = \sqrt[3]{128} = 5.0397 \text{ m}$$
$$r = 1.2 \text{ cm} = 0.012 \text{ m}$$
$$D_s = \text{GMR} = r' = 0.7788 \times 0.012 = 0.0093456 \text{ m}$$

**Step 2: Compute Inductance per km**
$$L = 2 \times 10^{-7} \ln\left(\frac{D_m}{D_s}\right) = 2 \times 10^{-7} \ln\left(\frac{5.0397}{0.0093456}\right)$$
$$L = 2 \times 10^{-7} \ln(539.267) = 2 \times 10^{-7} \times 6.2902 = 1.258 \times 10^{-6} \text{ H/m} = 1.258 \text{ mH/km}$$

**Step 3: Compute Reactance for 100 km**
$$L_{\text{total}} = 1.258 \times 10^{-3} \text{ H/km} \times 100 \text{ km} = 0.1258 \text{ H}$$
$$X_L = 2\pi f L_{\text{total}} = 2 \pi \times 50 \times 0.1258 = 39.52 \ \Omega/\text{phase}$$

---

### Problem 2.2: Capacitance and Charging Current
For the line in Problem 2.1, operating at line-to-line voltage $220 \text{ kV}, 50 \text{ Hz}$:
1. Calculate capacitance to neutral per phase per km.
2. Calculate total charging current per phase for 100 km line length (neglecting ground effect).

#### Solution:
**Step 1: Capacitance to Neutral per km**
$$C_n = \frac{2\pi \varepsilon_0}{\ln(D_m / r)} = \frac{2 \pi \times 8.854 \times 10^{-12}}{\ln(5.0397 / 0.012)}$$
$$\frac{D_m}{r} = \frac{5.0397}{0.012} = 419.975 \implies \ln(419.975) = 6.0402$$
$$C_n = \frac{5.5633 \times 10^{-11}}{6.0402} = 9.210 \times 10^{-12} \text{ F/m} = 9.210 \text{ nF/km}$$

**Step 2: Charging Current Calculation**
Total capacitance for 100 km:
$$C_{\text{total}} = 9.210 \times 10^{-9} \text{ F/km} \times 100 \text{ km} = 0.921 \ \mu\text{F}$$
Phase voltage $V_{ph}$:
$$V_{ph} = \frac{220 \times 10^3}{\sqrt{3}} = 127,017 \text{ V}$$
Charging current $I_c$:
$$I_c = \omega C_{\text{total}} V_{ph} = (2\pi \times 50) \times (0.921 \times 10^{-6}) \times 127,017$$
$$I_c = 314.159 \times 0.921 \times 10^{-6} \times 127,017 = 36.75 \text{ A/phase}$$

---

# Module 3: Performance of Lines & Wave Phenomena

Transmission lines are grouped by length and operating voltage:
- **Short Line**: Length $< 80 \text{ km}$, Voltage $< 20 \text{ kV}$ (Capacitance neglected).
- **Medium Line**: $80 \text{ km} \le \text{Length} \le 250 \text{ km}$, Voltage $20 \text{ kV} \le V \le 100 \text{ kV}$ (Lumped capacitance).
- **Long Line**: Length $> 250 \text{ km}$, Voltage $> 100 \text{ kV}$ (Distributed parameters).

---

## 3.1 Short Transmission Line Model

Series impedance per phase: $Z = R + jX_L$. Capacitance $C = 0$.

```
     I_s                    R           jX_L                  I_r
   ----+-----------------[\\\\\\\]---( L L L L )---------------+---->
       |                                                      |
      (V_s)                                                  (V_r)   LOAD
       |                                                      |
   ----+------------------------------------------------------+---->
```

### Phasor Diagram (Lagging Power Factor $\cos\phi_r$)

```
                        /| V_s
                       / |
                      /  | j I_r X_L
                     /   |
   V_r              /----+
   --------------> /  I_r R
   \             /
    \           /
     \         /
      \       /
       v I_r /  (lagging by phi_r)
```

$$\mathbf{V}_s = \mathbf{V}_r + \mathbf{I}_r (R + jX_L)$$
Taking $\mathbf{V}_r = V_r \angle 0^\circ$ as reference and $\mathbf{I}_r = I_r \angle -\phi_r$:
$$\mathbf{V}_s = V_r + I_r (\cos\phi_r - j\sin\phi_r)(R + jX_L)$$
$$\mathbf{V}_s = (V_r + I_r R \cos\phi_r + I_r X_L \sin\phi_r) + j (I_r X_L \cos\phi_r - I_r R \sin\phi_r)$$
Approximate magnitude:
$$V_s \approx V_r + I_r R \cos\phi_r \pm I_r X_L \sin\phi_r \quad (+ \text{ lagging}, - \text{ leading})$$

### Voltage Regulation ($VR$)
$$VR = \frac{|\mathbf{V}_s/A| - |\mathbf{V}_r|}{|\mathbf{V}_r|} \times 100\% = \frac{V_s - V_r}{V_r} \times 100\% \approx \frac{I_r (R \cos\phi_r \pm X_L \sin\phi_r)}{V_r} \times 100\%$$

### Transmission Efficiency ($\eta$)
$$\eta = \frac{P_{\text{out}}}{P_{\text{in}}} \times 100\% = \frac{3 V_r I_r \cos\phi_r}{3 V_r I_r \cos\phi_r + 3 I_r^2 R} \times 100\%$$

---

## 3.2 Medium Transmission Line Models

Capacitance is lumped at specific points along the line.

### 1. Nominal-T Network
Total line impedance $Z = R + jX$ is divided into two halves $Z/2$. Total admittance $Y = j\omega C$ is lumped at the midpoint.

```
       I_s       Z/2                     Z/2       I_r
   -----+----[\\\\\\\( L ]----+----[\\\\\\\( L ]----+---->
        |                     |                     |
       (V_s)                [ Y ]                  (V_r)  LOAD
        |                     |                     |
   -----+---------------------+---------------------+---->
```

Midpoint potential $\mathbf{V}_m$:
$$\mathbf{V}_m = \mathbf{V}_r + \mathbf{I}_r \left(\frac{Z}{2}\right)$$
Capacitor current $\mathbf{I}_c = Y \mathbf{V}_m = Y \left( \mathbf{V}_r + \mathbf{I}_r \frac{Z}{2} \right)$.
Sending-end current $\mathbf{I}_s$:
$$\mathbf{I}_s = \mathbf{I}_r + \mathbf{I}_c = Y \mathbf{V}_r + \left( 1 + \frac{YZ}{2} \right) \mathbf{I}_r$$
Sending-end voltage $\mathbf{V}_s$:
$$\mathbf{V}_s = \mathbf{V}_m + \mathbf{I}_s \left(\frac{Z}{2}\right) = \left( 1 + \frac{YZ}{2} \right) \mathbf{V}_r + Z \left( 1 + \frac{YZ}{4} \right) \mathbf{I}_r$$

#### Nominal-T ABCD Matrix:
$$\begin{bmatrix} \mathbf{V}_s \\ \mathbf{I}_s \end{bmatrix} = \begin{bmatrix} 1 + \frac{YZ}{2} & Z\left(1 + \frac{YZ}{4}\right) \\ Y & 1 + \frac{YZ}{2} \end{bmatrix} \begin{bmatrix} \mathbf{V}_r \\ \mathbf{I}_r \end{bmatrix}$$

---

### 2. Nominal-$\pi$ Network
Total line impedance $Z$ is placed in the series branch; line admittance $Y$ is split equally ($Y/2$) at sending and receiving ends.

```
       I_s               Z                       I_r
   -----+-------+----[\\\\\\\( L ]----+-------+---->
        |       |                     |       |
       (V_s)  [Y/2]                 [Y/2]    (V_r)  LOAD
        |       |                     |       |
   -----+-------+---------------------+-------+---->
```

Receiving end capacitor current $\mathbf{I}_{c2} = \frac{Y}{2} \mathbf{V}_r$.
Series branch current $\mathbf{I}_L = \mathbf{I}_r + \frac{Y}{2} \mathbf{V}_r$.
Sending-end voltage:
$$\mathbf{V}_s = \mathbf{V}_r + Z \mathbf{I}_L = \mathbf{V}_r + Z \left( \mathbf{I}_r + \frac{Y}{2} \mathbf{V}_r \right) = \left( 1 + \frac{YZ}{2} \right) \mathbf{V}_r + Z \mathbf{I}_r$$
Sending-end capacitor current $\mathbf{I}_{c1} = \frac{Y}{2} \mathbf{V}_s$.
Sending-end current:
$$\mathbf{I}_s = \mathbf{I}_L + \mathbf{I}_{c1} = Y \left( 1 + \frac{YZ}{4} \right) \mathbf{V}_r + \left( 1 + \frac{YZ}{2} \right) \mathbf{I}_r$$

#### Nominal-$\pi$ ABCD Matrix:
$$\begin{bmatrix} \mathbf{V}_s \\ \mathbf{I}_s \end{bmatrix} = \begin{bmatrix} 1 + \frac{YZ}{2} & Z \\ Y\left(1 + \frac{YZ}{4}\right) & 1 + \frac{YZ}{2} \end{bmatrix} \begin{bmatrix} \mathbf{V}_r \\ \mathbf{I}_r \end{bmatrix}$$

---

## 3.3 Long Transmission Line Model (Rigorous Solution)

For long lines, parameters $z = r + j\omega l$ ($\Omega/\text{m}$) and $y = g + j\omega c$ ($\text{S/m}$) are uniformly distributed.

```
    x=l (Sending End)                                x=0 (Receiving End)
   <-------------------------------------------------------------------
   +---[ z dx ]---+---[ z dx ]---+ ... +---[ z dx ]---+
   |              |              |     |              |
  (V)           [y dx]          (V)  [y dx]          (V_r)  LOAD
   |              |              |     |              |
   +--------------+--------------+ ... +--------------+
```

Consider elemental length $dx$ at distance $x$ from receiving end:
$$\frac{dV(x)}{dx} = z \, I(x)$$
$$\frac{dI(x)}{dx} = y \, V(x)$$

Differentiating both equations:
$$\frac{d^2 V(x)}{dx^2} = z \frac{dI(x)}{dx} = z y \, V(x) \implies \frac{d^2 V(x)}{dx^2} - \gamma^2 V(x) = 0$$
$$\frac{d^2 I(x)}{dx^2} = y \frac{dV(x)}{dx} = z y \, I(x) \implies \frac{d^2 I(x)}{dx^2} - \gamma^2 I(x) = 0$$
where $\gamma = \sqrt{z y} = \alpha + j\beta$ is the **Propagation Constant**:
- $\alpha$: Attenuation constant (Nepers/m)
- $\beta$: Phase shift constant (radians/m)

General solution:
$$V(x) = C_1 \cosh(\gamma x) + C_2 \sinh(\gamma x)$$
$$I(x) = \frac{1}{z} \frac{dV(x)}{dx} = \frac{\gamma}{z} [C_1 \sinh(\gamma x) + C_2 \cosh(\gamma x)] = \frac{1}{Z_c} [C_1 \sinh(\gamma x) + C_2 \cosh(\gamma x)]$$
where $Z_c = \sqrt{\frac{z}{y}}$ is the **Characteristic Impedance** (or Surge Impedance for lossless line $R=G=0$, $Z_c = \sqrt{L/C}$).

Boundary conditions at $x = 0$ ($\mathbf{V}(0) = \mathbf{V}_r, \mathbf{I}(0) = \mathbf{I}_r$):
$$C_1 = \mathbf{V}_r, \quad C_2 = \mathbf{I}_r Z_c$$

Substituting at $x = l$ ($\mathbf{V}(l) = \mathbf{V}_s, \mathbf{I}(l) = \mathbf{I}_s$):
$$\mathbf{V}_s = \mathbf{V}_r \cosh(\gamma l) + \mathbf{I}_r Z_c \sinh(\gamma l)$$
$$\mathbf{I}_s = \mathbf{V}_r \frac{\sinh(\gamma l)}{Z_c} + \mathbf{I}_r \cosh(\gamma l)$$

### Exact Long-Line ABCD Parameters:
$$A = D = \cosh(\gamma l)$$
$$B = Z_c \sinh(\gamma l)$$
$$C = \frac{1}{Z_c} \sinh(\gamma l)$$

---

## 3.4 Generalized ABCD Parameters & Cascading

The general two-port network relationships:
$$\mathbf{V}_s = A \mathbf{V}_r + B \mathbf{I}_r$$
$$\mathbf{I}_s = C \mathbf{V}_r + D \mathbf{I}_r$$

### Fundamental Properties:
1. **Reciprocity**: $A D - B C = 1$
2. **Symmetry**: $A = D$ (identical looking from either end)

### Summary Matrix Comparison:

| Parameter | Short Line | Nominal-T | Nominal-$\pi$ | Rigorous Long Line |
| :--- | :--- | :--- | :--- | :--- |
| **$A = D$** | $1$ | $1 + \frac{YZ}{2}$ | $1 + \frac{YZ}{2}$ | $\cosh(\gamma l)$ |
| **$B$** | $Z$ | $Z\left(1 + \frac{YZ}{4}\right)$ | $Z$ | $Z_c \sinh(\gamma l)$ |
| **$C$** | $0$ | $Y$ | $Y\left(1 + \frac{YZ}{4}\right)$ | $\frac{1}{Z_c} \sinh(\gamma l)$ |

### Cascading Two Transmission Networks in Series:
$$\begin{bmatrix} A_T & B_T \\ C_T & D_T \end{bmatrix} = \begin{bmatrix} A_1 & B_1 \\ C_1 & D_1 \end{bmatrix} \begin{bmatrix} A_2 & B_2 \\ C_2 & D_2 \end{bmatrix} = \begin{bmatrix} A_1 A_2 + B_1 C_2 & A_1 B_2 + B_1 D_2 \\ C_1 A_2 + D_1 C_2 & C_1 B_2 + D_1 D_2 \end{bmatrix}$$

---

## 3.5 Surge Impedance Loading (SIL) & Ferranti Effect

### Surge Impedance Loading (SIL)
The electrical power delivered by a transmission line when terminated in its characteristic impedance ($Z_L = Z_c = \sqrt{L/C}$):
$$\text{SIL} = \frac{V_{LL}^2}{Z_c} \quad [\text{MW}]$$
When operating at SIL:
- Reactive power generated by line capacitance ($Q_C = \omega C V^2$) equals reactive power consumed by line inductance ($Q_L = I^2 \omega L$).
- Voltage magnitude remains constant along line length without voltage drop.

### Ferranti Effect
Under no-load or light-load conditions, receiving-end voltage $V_r$ exceeds sending-end voltage $V_s$ ($V_r > V_s$).

#### Mathematical Derivation:
At no load ($\mathbf{I}_r = 0$):
$$\mathbf{V}_s = A \mathbf{V}_r \implies \mathbf{V}_r = \frac{\mathbf{V}_s}{A} = \frac{\mathbf{V}_s}{\cosh(\gamma l)}$$
For lossless line ($\gamma = j\beta$ where $\beta = \omega \sqrt{LC}$):
$$\mathbf{V}_r = \frac{\mathbf{V}_s}{\cos(\beta l)}$$
Since $\cos(\beta l) < 1$ for $l > 0$, $V_r > V_s$.

Using nominal-$\pi$ approximation ($A = 1 + \frac{YZ}{2}$ with $Z = j\omega L l$, $Y = j\omega C l$):
$$A = 1 + \frac{(j\omega C l)(j\omega L l)}{2} = 1 - \frac{\omega^2 l^2 L C}{2}$$
$$\mathbf{V}_r = \frac{\mathbf{V}_s}{1 - \frac{\omega^2 l^2 LC}{2}} \approx \mathbf{V}_s \left( 1 + \frac{\omega^2 l^2 LC}{2} \right)$$
$$\Delta V = V_r - V_s = \frac{\omega^2 l^2 LC}{2} V_s$$

---

## 3.6 Power Circle Diagrams & Operating Limits

Express complex numbers in polar coordinates:
$$A = |A| \angle \alpha, \quad B = |B| \angle \beta, \quad \mathbf{V}_s = |V_s| \angle \delta, \quad \mathbf{V}_r = |V_r| \angle 0^\circ$$

From transmission line equation:
$$\mathbf{I}_r = \frac{\mathbf{V}_s - A \mathbf{V}_r}{B} = \frac{|V_s| \angle \delta - |A||V_r| \angle \alpha}{|B| \angle \beta} = \frac{|V_s|}{|B|} \angle (\delta - \beta) - \frac{|A||V_r|}{|B|} \angle (\alpha - \beta)$$

Complex power at receiving end $\mathbf{S}_r = P_r + j Q_r = \mathbf{V}_r \mathbf{I}_r^*$:
$$P_r + j Q_r = |V_r| \angle 0^\circ \left[ \frac{|V_s|}{|B|} \angle (\beta - \delta) - \frac{|A||V_r|}{|B|} \angle (\beta - \alpha) \right]$$

Real Power $P_r$ and Reactive Power $Q_r$:
$$P_r = \frac{|V_s||V_r|}{|B|} \cos(\beta - \delta) - \frac{|A||V_r|^2}{|B|} \cos(\beta - \alpha)$$
$$Q_r = \frac{|V_s||V_r|}{|B|} \sin(\beta - \delta) - \frac{|A||V_r|^2}{|B|} \sin(\beta - \alpha)$$

Rearranging into standard equation of a circle $(P_r - x_0)^2 + (Q_r - y_0)^2 = R_c^2$:

```
        Receiving End Power Circle
        
               Q_r (MVAr)
                 ^
                 |      * * *
                 |    *       *
                 |   *  (Pr,Qr)*
                 |  *     |     *
        ---------+--+-----+-----+-----> P_r (MW)
                 |   *    |    *
                 |    * (x0,y0)*
                 |      * * *
                 v
```

Center of Receiving-End Circle:
$$x_0 = -\frac{|A||V_r|^2}{|B|} \cos(\beta - \alpha), \quad y_0 = -\frac{|A||V_r|^2}{|B|} \sin(\beta - \alpha)$$
Radius of Circle:
$$R_c = \frac{|V_s||V_r|}{|B|}$$

### Maximum Real Power Transfer Limit ($P_{r, \max}$)
Occurs when load angle $\delta = \beta$:
$$P_{r, \max} = \frac{|V_s||V_r|}{|B|} - \frac{|A||V_r|^2}{|B|} \cos(\beta - \alpha)$$

---

## 3.7 Corona Effect in Overhead Lines

Corona is the phenomenon of violet glow, hissing noise, and ozone gas production caused by electric field ionization of air surrounding high-voltage conductors.

```
       Air Ionization around High-Voltage Conductor
       
                   . : * : .
                 : * * * * * :
               * * * +---+ * * *
               * * * |(O)| * * *  <- High Voltage Conductor
               * * * +---+ * * *
                 : * * * * * :
                   ' : * : '
             Violet Glow & Ionized Air Envelope
```

### 1. Disruptive Critical Voltage ($V_d$)
The minimum phase-to-neutral voltage at which air ionization begins:
$$V_d = m_0 \cdot g_0 \cdot \delta \cdot r \ln\left(\frac{D}{r}\right) \quad [\text{kV/phase}]$$
where:
- $g_0 = 30 \text{ kV/cm (peak)} = 21.2 \text{ kV/cm (rms)}$: Breakdown strength of air at STP.
- $m_0$: Surface irregularity factor ($1.0$ for smooth solid wire, $0.80 - 0.88$ for stranded conductors).
- $r$: Conductor radius ($\text{cm}$).
- $D$: Inter-conductor distance ($\text{cm}$).
- $\delta$: Air density factor:
$$\delta = \frac{3.92 b}{273 + T}$$
where $b$ is barometric pressure in cm of Hg and $T$ is temperature in $^\circ\text{C}$. (At $76 \text{ cm Hg}, 25^\circ\text{C} \implies \delta = 1.0$).

### 2. Visual Critical Voltage ($V_v$)
The phase-to-neutral voltage at which luminous violet glow appears completely around conductor:
$$V_v = m_v \cdot g_0 \cdot \delta \cdot r \left(1 + \frac{0.3}{\sqrt{\delta r}}\right) \ln\left(\frac{D}{r}\right) \quad [\text{kV/phase}]$$
where $m_v$ is visual surface factor ($0.7 - 0.9$).

### 3. Corona Power Loss (Peek's Formula)
Under fair weather conditions:
$$P_c = \frac{242.2}{\delta} (f + 25) \sqrt{\frac{r}{D}} (V_{ph} - V_d)^2 \times 10^{-5} \quad [\text{kW/km/phase}]$$
where $V_{ph}$ is operating phase voltage ($\text{kV}$) and $f$ is system frequency ($\text{Hz}$).

### 4. Factors Affecting Corona & Reduction Methods:
- **System Voltage**: Higher voltage increases electric field stress.
- **Conductor Radius**: Larger radius lowers surface gradient $E = \frac{V}{r \ln(D/r)}$.
- **Conductor Surface Condition**: Rough/stranded surfaces lower $m_0$, increasing corona.
- **Methods to Reduce Corona**:
  1. Increase conductor diameter using **ACSR** (Hollow core or steel-reinforced).
  2. Use **Bundled Conductors** (increases effective GMR).
  3. Increase conductor spacing $D$.

---

## 3.8 Travelling Waves & Transient Phenomenon

Voltage surges generated by lightning strikes or switching operations propagate along transmission lines as electromagnetic travelling waves.

### Wave Equation
For a lossless line ($R = 0, G = 0$):
$$\frac{\partial^2 v}{\partial x^2} = L C \frac{\partial^2 v}{\partial t^2}$$
Wave velocity of propagation:
$$v = \frac{1}{\sqrt{LC}} \approx 3 \times 10^8 \text{ m/s (Speed of light in air)}$$
Surge Impedance:
$$Z_c = \sqrt{\frac{L}{C}} \quad (\approx 400 \ \Omega \text{ for overhead lines}, \approx 40 \ \Omega \text{ for underground cables})$$

### Wave Reflection and Refraction at Junctions
Consider incident voltage wave $v_i$ and current wave $i_i = v_i / Z_1$ travelling on Line 1 ($Z_1$) reaching junction with Line 2 ($Z_2$):

```
       Line 1 (Z1)                   Line 2 (Z2)
   ----------------------->|------------------------> Refracted (v_t)
        Incident (v_i)     |
   <-----------------------+
        Reflected (v_r)   Junction
```

At the discontinuity:
$$v_i + v_r = v_t$$
$$i_i + i_r = i_t \implies \frac{v_i}{Z_1} - \frac{v_r}{Z_1} = \frac{v_t}{Z_2}$$

Solving for Reflected Voltage $v_r$ and Refracted (Transmitted) Voltage $v_t$:
$$v_r = \left( \frac{Z_2 - Z_1}{Z_2 + Z_1} \right) v_i = K_r \cdot v_i$$
$$v_t = \left( \frac{2 Z_2}{Z_2 + Z_1} \right) v_i = K_t \cdot v_i$$
where:
- Reflection Coefficient $K_r = \frac{Z_2 - Z_1}{Z_2 + Z_1}$
- Refraction (Transmission) Coefficient $K_t = \frac{2 Z_2}{Z_2 + Z_1} = 1 + K_r$

### Boundary Termination Cases:

| Line Termination | Load Impedance $Z_2$ | Reflection Coeff. $K_r$ | Refraction Coeff. $K_t$ | Reflected Wave | Transmitted Wave |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Open Circuit** | $Z_2 = \infty$ | $+1$ | $2$ | $+v_i$ (Voltage doubles) | $2v_i$ |
| **Short Circuit** | $Z_2 = 0$ | $-1$ | $0$ | $-v_i$ (Voltage vanishes) | $0$ |
| **Matched Line** | $Z_2 = Z_1$ | $0$ | $1$ | $0$ (No reflection) | $v_i$ |

---

## 3.9 Solved Numerical Problems (Module 3)

### Problem 3.1: Nominal-$\pi$ Performance of Medium Line
A 3-phase, 50 Hz, 150 km transmission line delivers $50 \text{ MW}$ at $110 \text{ kV}$ line-to-line, $0.8$ power factor lagging. The line constants per phase per km are: $R = 0.1 \ \Omega, X = 0.5 \ \Omega, Y = j 3 \times 10^{-6} \text{ S}$.

Calculate using the Nominal-$\pi$ method:
1. ABCD parameters.
2. Sending-end voltage and sending-end current.
3. Sending-end power factor and transmission efficiency.

#### Solution:
**Step 1: Total Line Constants**
$$Z = (0.1 + j 0.5) \times 150 = 15 + j 75 \ \Omega = 76.486 \angle 78.69^\circ \ \Omega$$
$$Y = j 3 \times 10^{-6} \times 150 = j 4.5 \times 10^{-4} \text{ S} = 4.5 \times 10^{-4} \angle 90^\circ \text{ S}$$

**Step 2: ABCD Parameters**
$$A = D = 1 + \frac{Y Z}{2} = 1 + \frac{(j 4.5 \times 10^{-4})(15 + j 75)}{2}$$
$$\frac{Y Z}{2} = \frac{-0.03375 + j 0.00675}{2} = -0.016875 + j 0.003375$$
$$A = D = (1 - 0.016875) + j 0.003375 = 0.983125 + j 0.003375 = 0.98313 \angle 0.196^\circ$$
$$B = Z = 15 + j 75 \ \Omega = 76.486 \angle 78.69^\circ \ \Omega$$
$$C = Y \left(1 + \frac{Y Z}{4}\right) \approx Y = j 4.5 \times 10^{-4} \text{ S}$$

**Step 3: Receiving-End Quantities**
$$V_{r, ph} = \frac{110 \times 10^3}{\sqrt{3}} = 63,508.5 \angle 0^\circ \text{ V}$$
$$I_r = \frac{P_r}{\sqrt{3} V_{r, LL} \cos\phi_r} = \frac{50 \times 10^6}{\sqrt{3} \times (110 \times 10^3) \times 0.8} = 328.04 \text{ A}$$
$$\mathbf{I}_r = 328.04 \angle -\cos^{-1}(0.8) = 328.04 \angle -36.87^\circ = (262.43 - j 196.82) \text{ A}$$

**Step 4: Sending-End Voltage $\mathbf{V}_s$**
$$\mathbf{V}_s = A \mathbf{V}_r + B \mathbf{I}_r$$
$$A \mathbf{V}_r = (0.983125 + j 0.003375) \times 63,508.5 = (62,436.7 + j 214.3) \text{ V}$$
$$B \mathbf{I}_r = (76.486 \angle 78.69^\circ) \times (328.04 \angle -36.87^\circ) = 25,090.4 \angle 41.82^\circ = (18,700.3 + j 16,730.2) \text{ V}$$
$$\mathbf{V}_s = (62,436.7 + 18,700.3) + j (214.3 + 16,730.2) = 81,137.0 + j 16,944.5 = 82,889 \angle 11.79^\circ \text{ V}$$
Sending-end line voltage $V_{s, LL} = \sqrt{3} \times 82,889 = 143.57 \text{ kV}$.

**Step 5: Sending-End Current $\mathbf{I}_s$**
$$\mathbf{I}_s = C \mathbf{V}_r + D \mathbf{I}_r$$
$$C \mathbf{V}_r = (j 4.5 \times 10^{-4}) \times 63,508.5 = j 28.58 \text{ A}$$
$$D \mathbf{I}_r = (0.98313 \angle 0.196^\circ) \times (328.04 \angle -36.87^\circ) = 322.51 \angle -36.67^\circ = (258.67 - j 192.61) \text{ A}$$
$$\mathbf{I}_s = 258.67 + j (-192.61 + 28.58) = 258.67 - j 164.03 = 306.33 \angle -32.35^\circ \text{ A}$$

**Step 6: Power Factor & Efficiency**
Sending-end power factor angle $\phi_s = 11.79^\circ - (-32.35^\circ) = 44.14^\circ$.
$$\cos\phi_s = \cos(44.14^\circ) = 0.7176 \text{ lagging}$$
Sending-end input power $P_{in}$:
$$P_{in} = 3 V_{s, ph} I_s \cos\phi_s = 3 \times 82,889 \times 306.33 \times 0.7176 = 54.68 \text{ MW}$$
$$\text{Efficiency } \eta = \frac{P_r}{P_{in}} \times 100\% = \frac{50.00}{54.68} \times 100\% = 91.44\%$$

---

### Problem 3.2: Corona Critical Voltages and Power Loss
A 3-phase, 132 kV, 50 Hz line consists of 1.5 cm diameter conductors spaced symmetrically 3 meters apart. Air temperature is $30^\circ\text{C}$ and barometric pressure is $74 \text{ cm Hg}$. Conductor irregularity factor $m_0 = 0.85$.
Find:
1. Air density factor $\delta$.
2. Disruptive critical voltage $V_d$ (line-to-line).
3. Total corona loss for a 100 km line if operating phase voltage is $132 / \sqrt{3} = 76.2 \text{ kV}$.

#### Solution:
**Step 1: Air Density Factor $\delta$**
$$\delta = \frac{3.92 b}{273 + T} = \frac{3.92 \times 74}{273 + 30} = \frac{290.08}{303} = 0.9574$$

**Step 2: Disruptive Critical Voltage $V_d$**
Conductor radius $r = 1.5 / 2 = 0.75 \text{ cm}$. Spacing $D = 300 \text{ cm}$.
$$V_{d, ph} = m_0 \cdot g_0 \cdot \delta \cdot r \ln\left(\frac{D}{r}\right)$$
Taking breakdown strength $g_0 = 21.2 \text{ kV(rms)/cm}$:
$$V_{d, ph} = 0.85 \times 21.2 \times 0.9574 \times 0.75 \times \ln\left(\frac{300}{0.75}\right)$$
$$\ln(400) = 5.9915$$
$$V_{d, ph} = 12.943 \times 5.9915 = 77.55 \text{ kV (rms)/phase}$$
Line-to-line disruptive voltage $V_{d, LL} = \sqrt{3} \times 77.55 = 134.32 \text{ kV}$.

**Step 3: Corona Power Loss Calculation**
Operating phase voltage $V_{ph} = \frac{132}{\sqrt{3}} = 76.21 \text{ kV}$.
Notice that $V_{ph} = 76.21 \text{ kV} < V_{d, ph} = 77.55 \text{ kV}$.
Since operating phase voltage is slightly below the disruptive critical threshold under fair weather conditions, **Corona Power Loss is zero ($P_c = 0 \text{ kW}$)**.
*(Note: Under stormy/wet weather conditions where $m_0$ drops to $\sim 0.70$, $V_d$ would fall to $\approx 63.8 \text{ kV}$, triggering active corona loss).*

---

# Module 4: Mechanical Design of Overhead Transmission Lines

Overhead lines must withstand mechanical loads from conductor weight, wind pressure, ice accumulation, and temperature variations while maintaining adequate electrical clearances.

---

## 4.1 Overhead Line Supports & Tower Specifications

Line supports keep conductors elevated above ground to ensure public safety:

1. **Wooden Poles**: Used for low-voltage distribution ($< 11 \text{ kV}$), spans up to 60 meters.
2. **Steel Tubular / RCC Poles**: Used for distribution ($11 \text{ kV} - 33 \text{ kV}$), spans up to 100 meters.
3. **Lattice Steel Towers**: Used for high-voltage transmission ($\ge 66 \text{ kV}$ to $765 \text{ kV}$), spans $250 - 400+$ meters.

```
       Lattice Steel Transmission Tower Diagram
                      /\
                     /  \  <- Ground Wire / OPGW Peak
                    /----\
                   /      \
             =====/========\=====  <- Top Cross Arm (Phase A)
                 /          \
           =====/============\===== <- Middle Cross Arm (Phase B)
               /              \
         =====/================\===== <- Bottom Cross Arm (Phase C)
             /                  \
            /                    \
           /                      \
          /                        \
         /                          \
       |===|                      |===| <- Concrete Foundation Footings
```

---

## 4.2 Line Insulators & Types

Insulators provide electrical isolation between energized conductors and grounded steel tower structures.

```mermaid
graph TD
    A[Line Insulators] --> B[Pin Type: Up to 33 kV]
    A --> C[Suspension Type: Above 33 kV]
    A --> D[Strain Type: Line Dead-Ends & Sharp Corners]
    A --> E[Shackle Type: Low-Voltage Secondary Distribution]
```

1. **Pin Insulator**: Conductor rests on top groove and is bound with soft wire. Limited to $33 \text{ kV}$ due to excessive weight and cost at higher voltages.
2. **Suspension Insulator**: Consists of a string of porcelain/toughened glass disc units connected in series by metal links. Used for all high-voltage transmission ($> 33 \text{ kV}$).
3. **Strain Insulator**: Handles high mechanical tension loads at dead-end towers, river crossings, and sharp turn towers.
4. **Shackle Insulator**: Used in low-voltage distribution networks ($< 1 \text{ kV}$) for street lines and service entries.

---

## 4.3 Insulator String Voltage Distribution & Efficiency

A suspension insulator string consists of $n$ disc units. Each metal fitting forms shunt capacitance $C_s = k C$ to the grounded tower structure, where $C$ is the self-capacitance of each disc unit.

```
       Suspension Insulator String Model
       
             Tower Cross-Arm (Grounded)
                        |
                        +-----------+
                        |           |
                       (C)         (C_s = k C)
                        |           |
             Node 1 ----+-----------+----> Ground Line
                        |
                       (C)
                        |
             Node 2 ----+-----------+----> Ground Line (C_s)
                        |
                       (C)
                        |
                  Line Conductor (Voltage V)
```

### Mathematical Derivation for 3-Disc String
Let $V_1, V_2, V_3$ be the voltage drops across top, middle, and bottom discs respectively. Total phase voltage $V = V_1 + V_2 + V_3$.

At Node 1 (KCL):
$$I_2 = I_1 + i_1 \implies V_2 \omega C = V_1 \omega C + V_1 \omega C_s$$
$$V_2 = V_1 (1 + k) \quad \text{where } k = \frac{C_s}{C}$$

At Node 2 (KCL):
$$I_3 = I_2 + i_2 \implies V_3 \omega C = V_2 \omega C + (V_1 + V_2) \omega C_s$$
$$V_3 = V_2 + k (V_1 + V_2) = V_1(1 + k) + k V_1 (1 + 1 + k) = V_1 (1 + 3k + k^2)$$

Total Phase Voltage $V$:
$$V = V_1 + V_2 + V_3 = V_1 \left[ 1 + (1 + k) + (1 + 3k + k^2) \right] = V_1 (3 + 4k + k^2)$$

*Conclusion*: Voltage distribution across the string is **non-uniform**. The disc nearest to the energized line conductor experiences the maximum voltage stress ($V_3 > V_2 > V_1$).

### String Efficiency ($\eta_{\text{string}}$)
$$\eta_{\text{string}} = \frac{\text{Total Phase Voltage } V}{n \times (\text{Voltage across disc nearest to line } V_n)} \times 100\%$$

---

## 4.4 Methods of Improving String Efficiency

1. **Using Longer Cross-Arms**: Increases distance between conductor/insulator and tower structure, reducing shunt capacitance ratio $k = C_s / C$.
2. **Grading of Insulator Discs**: Using discs of different self-capacitances (largest capacitance unit placed nearest to the line conductor).
3. **Using a Static Shield / Guard Ring**: A metallic ring connected to the line conductor surrounds the bottom disc. Capacitance $C_g$ formed between ring and metal fittings injects current to offset shunt ground currents.

```
       Insulator String with Guard Ring
       
            Tower Structure
                  |
                 (C) ----[ C_s ]----> Ground
                  |
                 (C) ----[ C_s ]----> Ground
                  |
       +---------(C)
       |          |
   Guard Ring     o==== Line Conductor (Phase Voltage V)
   (Connected to Line)
```

---

## 4.5 Sag and Tension Analysis

Conductors hung between supports sag into a catenary curve under their own weight.

```
           Sag Calculation Schematic (Equal Supports)
           
    Support 1                                 Support 2
      +                                           +
      |  \                                     /  |
      |<--\------------ Span L --------------->/--|
      |    \                                 /    |
      |     \_______ S (Sag) _______/     |
      |                 |                         |
      +-----------------+-------------------------+
                      Lowest Point (O)
```

### 1. Equal Level Supports (Parabolic Approximation)
For span length $L$ and horizontal tension $T$:
$$S = \frac{w L^2}{8 T} \quad [\text{m}]$$
where $w$ is conductor weight per unit length ($\text{N/m}$ or $\text{kg/m} \times 9.81$).

Conductor length $L_c$:
$$L_c = L + \frac{8 S^2}{3 L} \quad [\text{m}]$$

### 2. Unequal Level Supports
Supports at heights $h_1$ and $h_2$ separated by span $L$ ($h = h_2 - h_1$):

```
                       h2
                       +
                      /
     h1              /
     +              /
      \            /
       \__  O  __/
          \___/
     <--x1--><---x2--->
     <----- L -------->
```

Let lowest point $O$ be at distance $x_1$ from lower support and $x_2$ from higher support ($x_1 + x_2 = L$):
$$S_1 = \frac{w x_1^2}{2 T}, \quad S_2 = \frac{w x_2^2}{2 T}$$
$$S_2 - S_1 = h \implies \frac{w}{2T} (x_2^2 - x_1^2) = h \implies \frac{w}{2T} (x_2 - x_1)(x_2 + x_1) = h$$
$$x_2 - x_1 = \frac{2 T h}{w L}$$

Solving simultaneous equations:
$$x_1 = \frac{L}{2} - \frac{T h}{w L}, \quad x_2 = \frac{L}{2} + \frac{T h}{w L}$$

### 3. Effect of Wind and Ice Loads
- Conductor self-weight per unit length: $w$ (acting vertically downwards).
- Ice coat weight per unit length: $w_i = \pi \rho_{\text{ice}} t (d + t) \cdot g$ (acting vertically downwards, where $t$ is ice thickness and $d$ is conductor diameter).
- Wind load force per unit length: $w_w = P_{\text{wind}} \cdot (d + 2t) \cdot 1.0$ (acting horizontally).

```
         Vectorial Addition of Load Forces
         
                   Vertical Load: (w + w_i)
                         |
                         |
                         |
                         +--------------> Horizontal Load: w_w
                          \
                           \
                            v Total Effective Load: w_total
```

Total effective load per unit length $w_{\text{total}}$:
$$w_{\text{total}} = \sqrt{(w + w_i)^2 + w_w^2}$$
Slanting Sag $S_{\text{slant}}$:
$$S_{\text{slant}} = \frac{w_{\text{total}} L^2}{8 T}$$
Vertical Sag $S_{\text{vertical}}$:
$$S_{\text{vertical}} = S_{\text{slant}} \cos\theta = S_{\text{slant}} \left( \frac{w + w_i}{w_{\text{total}}} \right)$$

---

## 4.6 Solved Numerical Problems (Module 4)

### Problem 4.1: Insulator String Efficiency
A 3-disc suspension insulator string supplies a $66 \text{ kV}$, 3-phase transmission line. Shunt capacitance between each metal joint and tower is $15\%$ of the self-capacitance of each disc unit ($k = 0.15$).
Calculate:
1. Voltage distribution across each disc unit.
2. String efficiency.

#### Solution:
**Step 1: Determine Total Phase Voltage**
$$V_{ph} = \frac{66}{\sqrt{3}} = 38.105 \text{ kV}$$

**Step 2: Formulate Equations for $V_1, V_2, V_3$**
Given $k = 0.15$:
$$V_2 = V_1 (1 + k) = V_1 (1 + 0.15) = 1.15 V_1$$
$$V_3 = V_1 (1 + 3k + k^2) = V_1 (1 + 3(0.15) + (0.15)^2) = V_1 (1 + 0.45 + 0.0225) = 1.4725 V_1$$

**Step 3: Solve for $V_1$**
$$V_{ph} = V_1 + V_2 + V_3 = V_1 (1 + 1.15 + 1.4725) = 3.6225 V_1$$
$$38.105 = 3.6225 V_1 \implies V_1 = \frac{38.105}{3.6225} = 10.519 \text{ kV}$$

**Step 4: Compute Disc Voltages**
- Top Disc (Unit 1): $V_1 = 10.52 \text{ kV}$
- Middle Disc (Unit 2): $V_2 = 1.15 \times 10.519 = 12.10 \text{ kV}$
- Bottom Disc (Unit 3, near conductor): $V_3 = 1.4725 \times 10.519 = 15.49 \text{ kV}$

**Step 5: String Efficiency**
$$\eta_{\text{string}} = \frac{V_{ph}}{3 \times V_3} \times 100\% = \frac{38.105}{3 \times 15.49} \times 100\% = \frac{38.105}{46.47} \times 100\% = 82.00\%$$

---

### Problem 4.2: Sag under Wind and Ice Loading
A transmission line conductor has a span of 200 meters between level supports. Conductor weight $w = 0.85 \text{ kg/m}$, overall diameter $d = 1.95 \text{ cm}$, ultimate tensile strength $T_u = 8000 \text{ kg}$, safety factor $= 2.0$.
The conductor is covered with ice of radial thickness $t = 1.25 \text{ cm}$ and subjected to wind pressure of $40 \text{ kg/m}^2$ of projected area. Density of ice $\rho_{\text{ice}} = 915 \text{ kg/m}^3$.
Calculate:
1. Total effective load per meter length.
2. Slanted sag and vertical sag.

#### Solution:
**Step 1: Calculate Allowable Tension ($T$)**
$$T = \frac{T_u}{\text{Safety Factor}} = \frac{8000}{2.0} = 4000 \text{ kg}$$

**Step 2: Ice Weight per Meter ($w_i$)**
$$d = 0.0195 \text{ m}, \quad t = 0.0125 \text{ m}$$
$$\text{Volume of ice per meter } V_{\text{ice}} = \pi t (d + t) \times 1.0 = \pi \times 0.0125 \times (0.0195 + 0.0125) = \pi \times 0.0125 \times 0.0320 = 1.2566 \times 10^{-3} \text{ m}^3/m$$
$$w_i = V_{\text{ice}} \times \rho_{\text{ice}} = 1.2566 \times 10^{-3} \times 915 = 1.150 \text{ kg/m}$$

**Step 3: Wind Force per Meter ($w_w$)**
$$\text{Projected area per meter } A_p = (d + 2t) \times 1.0 = (0.0195 + 2 \times 0.0125) \times 1.0 = 0.0445 \text{ m}^2/m$$
$$w_w = A_p \times P_{\text{wind}} = 0.0445 \times 40 = 1.780 \text{ kg/m}$$

**Step 4: Total Effective Weight ($w_{\text{total}}$)**
$$w_v = w + w_i = 0.85 + 1.150 = 2.00 \text{ kg/m}$$
$$w_{\text{total}} = \sqrt{w_v^2 + w_w^2} = \sqrt{2.00^2 + 1.780^2} = \sqrt{4.00 + 3.1684} = \sqrt{7.1684} = 2.677 \text{ kg/m}$$

**Step 5: Slant Sag and Vertical Sag**
$$S_{\text{slant}} = \frac{w_{\text{total}} L^2}{8 T} = \frac{2.677 \times (200)^2}{8 \times 4000} = \frac{107,080}{32,000} = 3.346 \text{ m}$$
$$S_{\text{vertical}} = S_{\text{slant}} \left( \frac{w_v}{w_{\text{total}}} \right) = 3.346 \times \left( \frac{2.00}{2.677} \right) = 2.50 \text{ m}$$

---

# Module 5: Underground Cables

Underground cables are used for power transmission in densely populated urban areas and subsea applications where overhead lines are impractical.

---

## 5.1 Underground Cable Construction & Materials

```
        Cross-Sectional Layers of a Single-Core Underground Cable
        
                      +-------------------+
                      |   1. Core/Cond.   |  (Copper or Aluminum)
                      +-------------------+
                      |   2. Insulation   |  (Impregnated Paper/XLPE)
                      +-------------------+
                      |   3. Lead Sheath  |  (Prevents moisture ingress)
                      +-------------------+
                      |   4. Bedding      |  (Jute/Hessian tape)
                      +-------------------+
                      |   5. Armoring     |  (Galvanized Steel Wire/Tape)
                      +-------------------+
                      |   6. Serving      |  (Fibrous material protection)
                      +-------------------+
```

1. **Core (Conductor)**: Tinned copper or aluminum strands carrying load current.
2. **Paper Insulation**: High dielectric strength oil-impregnated paper or XLPE.
3. **Metallic Sheath**: Lead or aluminum layer to exclude moisture, acids, and gases.
4. **Bedding**: Fibrous jute tape embedded in bitumen to protect lead sheath from corrosion by armor.
5. **Armoring**: Galvanized steel tape or wire providing mechanical protection against impact.
6. **Serving**: Fibrous outer layer preserving armor against soil moisture and chemical damage.

---

## 5.2 Types of Underground Cables

1. **Belted Cables** (Up to $11 \text{ kV}$): 3 conductors individually insulated with paper and wrapped with a common paper belt.
2. **Screened Cables (H-Type & SL-Type)** ($22 \text{ kV} - 66 \text{ kV}$): Each core insulated with paper and wrapped in perforated metallic foil to eliminate tangential stress.
3. **Pressure Cables** (Above $66 \text{ kV}$): Oil-filled or Gas-filled cables maintaining high internal pressure to eliminate voids and ionization.

---

## 5.3 Insulation Resistance of Single-Core Cables

Consider a single-core cable of conductor radius $r$, inner sheath radius $R$, and length $l$.

```
     Radial Flow of Insulation Current
             
              +-----------------------+  <- Sheath Radius R
              |      .------.         |
              |     /   dr   \        |
              |    (   (  )   )       |  <- Radius x
              |     \   '----'        |
              +-----------------------+  <- Conductor Radius r
```

Insulation leakage current flows radially outwards. Resistance of cylindrical layer of radius $x$ and thickness $dx$:
$$dR_{\text{ins}} = \frac{\rho \cdot dx}{A} = \frac{\rho \cdot dx}{2\pi x \cdot l}$$
where $\rho$ is dielectric insulation resistivity ($\Omega\cdot\text{m}$).

Total Insulation Resistance $R_{\text{ins}}$:
$$R_{\text{ins}} = \int_{r}^{R} \frac{\rho}{2\pi l} \frac{dx}{x} = \frac{\rho}{2\pi l} \ln\left(\frac{R}{r}\right) \quad [\Omega]$$
*Key Result*: Insulation resistance is inversely proportional to cable length $l$ ($R_{\text{ins}} \propto \frac{1}{l}$).

---

## 5.4 Electrostatic Stress Distribution & Optimal Dimensions

Electric field gradient $g(x)$ at distance $x$ from conductor center ($r \le x \le R$):
$$g(x) = \frac{V}{x \ln(R/r)} \quad [\text{V/m}]$$
- Maximum Stress (at conductor surface $x = r$):
$$g_{\max} = \frac{V}{r \ln(R/r)}$$
- Minimum Stress (at inner sheath surface $x = R$):
$$g_{\min} = \frac{V}{R \ln(R/r)}$$
- Ratio of Maximum to Minimum Stress:
$$\frac{g_{\max}}{g_{\min}} = \frac{R}{r}$$

### Condition for Minimum Maximum Stress ($g_{\max}$)
To minimize $g_{\max}$ for a fixed overall radius $R$ and voltage $V$:
$$\frac{d g_{\max}}{d r} = \frac{d}{dr} \left[ \frac{V}{r \ln(R/r)} \right] = -\frac{V \left[ \ln(R/r) + r \left(-\frac{1}{r}\right) \right]}{\left[ r \ln(R/r) \right]^2} = 0$$
$$\ln\left(\frac{R}{r}\right) - 1 = 0 \implies \ln\left(\frac{R}{r}\right) = 1 \implies \frac{R}{r} = e \approx 2.718$$

Under this optimal ratio condition:
$$g_{\max, \text{opt}} = \frac{V}{r (1)} = \frac{V}{r} = \frac{V}{R / e} = \frac{e V}{R}$$

---

## 5.5 Dielectric Grading of Cables

Grading ensures uniform dielectric stress distribution across the cable insulation thickness, reducing overall cable size.

### 1. Capacitance Grading
Uses multiple concentric dielectric layers with different relative permittivities ($\varepsilon_1 > \varepsilon_2 > \varepsilon_3$) arranged such that maximum stress in each layer is equal.

```
       Capacitance Graded Single-Core Cable
       
             +------------------------------+ <- Sheath (Radius R)
             |   Layer 3 (eps3)             |
             +------------------------------+ <- Radius r2
             |   Layer 2 (eps2)             |
             +------------------------------+ <- Radius r1
             |   Layer 1 (eps1)             |
             +------------------------------+ <- Conductor (Radius r)
```

Condition for equal maximum stresses ($g_{\max 1} = g_{\max 2} = g_{\max 3}$):
$$\varepsilon_1 \cdot r = \varepsilon_2 \cdot r_1 = \varepsilon_3 \cdot r_2$$

### 2. Inter-sheath Grading
Uses a single dielectric material throughout, but places intermediate thin metallic sheaths kept at specified intermediate voltage levels using transformer taps.

---

## 5.6 Capacitance & Charging Current Evaluation in 3-Core Cables

In a 3-core cable, electrostatic capacitance exists between individual conductors ($C_c$) and between each conductor and the grounded metallic sheath ($C_s$).

```
        Capacitance Network of a 3-Core Cable
        
                     Grounded Lead Sheath
                        +-----------+
                       /   /  |  \   \
                      /   Cs  Cs  Cs  \
                     /   /    |    \   \
                    Core A---Cc--Core B \
                     \    \  /   /     /
                      \    Cc   Cc    /
                       \    \  /     /
                        +--Core C---+
```

Equivalent star-connected capacitance per phase to neutral ($C_{eq}$):
$$C_{eq} = C_s + 3 C_c \quad [\text{F/phase}]$$

Charging current per phase:
$$I_c = \omega C_{eq} V_{ph} = 2\pi f (C_s + 3 C_c) \frac{V_{LL}}{\sqrt{3}} \quad [\text{A}]$$

### Experimental Determination of $C_s$ and $C_c$:
1. **Measurement 1 ($C_{M1}$)**: Connect all 3 cores together and measure capacitance to lead sheath:
   $$C_{M1} = 3 C_s \implies C_s = \frac{C_{M1}}{3}$$
2. **Measurement 2 ($C_{M2}$)**: Connect 2 cores to lead sheath and measure capacitance between remaining core and sheath:
   $$C_{M2} = C_s + 2 C_c \implies C_c = \frac{C_{M2} - C_s}{2}$$

---

## 5.7 Solved Numerical Problems (Module 5)

### Problem 5.1: Stress Distribution & Optimal Dimensions
A single-core cable operating at $33 \text{ kV}$ phase voltage has conductor diameter $d = 2.0 \text{ cm}$ and internal sheath radius $R = 4.0 \text{ cm}$.
1. Calculate $g_{\max}$ and $g_{\min}$.
2. Calculate the optimal conductor radius $r_{\text{opt}}$ to minimize $g_{\max}$ for the same sheath radius $R = 4.0 \text{ cm}$, and find the resulting $g_{\max, \text{opt}}$.

#### Solution:
**Step 1: Calculate Given Stresses**
$V = 33 \text{ kV}, r = 1.0 \text{ cm}, R = 4.0 \text{ cm}$.
$$\ln(R/r) = \ln(4.0 / 1.0) = \ln(4) = 1.3863$$
$$g_{\max} = \frac{V}{r \ln(R/r)} = \frac{33}{1.0 \times 1.3863} = 23.80 \text{ kV/cm}$$
$$g_{\min} = \frac{V}{R \ln(R/r)} = \frac{33}{4.0 \times 1.3863} = 5.95 \text{ kV/cm}$$

**Step 2: Optimal Conductor Radius & Stress**
$$r_{\text{opt}} = \frac{R}{e} = \frac{4.0}{2.71828} = 1.4715 \text{ cm}$$
$$g_{\max, \text{opt}} = \frac{V}{r_{\text{opt}}} = \frac{33}{1.4715} = 22.42 \text{ kV/cm}$$
*(Optimal dimensions reduce maximum electric stress from $23.80 \text{ kV/cm}$ to $22.42 \text{ kV/cm}$).*

---

### Problem 5.2: 3-Core Cable Capacitance Evaluation
A 3-core, 3-phase, 11 kV, 50 Hz cable gave the following capacitance test results:
- Test 1: Capacitance between all 3 cores bunched together and lead sheath $= 0.60 \ \mu\text{F}$.
- Test 2: Capacitance between 2 cores connected to sheath and remaining core $= 0.35 \ \mu\text{F}$.

Calculate:
1. Core-to-sheath capacitance $C_s$ and core-to-core capacitance $C_c$.
2. Equivalent capacitance per phase $C_{eq}$.
3. Total charging current of the cable.

#### Solution:
**Step 1: Calculate $C_s$ and $C_c$**
From Test 1:
$$C_{M1} = 3 C_s = 0.60 \ \mu\text{F} \implies C_s = \frac{0.60}{3} = 0.20 \ \mu\text{F}$$
From Test 2:
$$C_{M2} = C_s + 2 C_c = 0.35 \ \mu\text{F}$$
$$0.20 + 2 C_c = 0.35 \implies 2 C_c = 0.15 \implies C_c = 0.075 \ \mu\text{F}$$

**Step 2: Equivalent Star Capacitance $C_{eq}$**
$$C_{eq} = C_s + 3 C_c = 0.20 + 3(0.075) = 0.20 + 0.225 = 0.425 \ \mu\text{F}$$

**Step 3: Total Charging Current $I_c$**
Phase voltage $V_{ph} = \frac{11 \times 10^3}{\sqrt{3}} = 6350.85 \text{ V}$.
$$I_c = \omega C_{eq} V_{ph} = (2\pi \times 50) \times (0.425 \times 10^{-6}) \times 6350.85$$
$$I_c = 314.159 \times 0.425 \times 10^{-6} \times 6350.85 = 0.848 \text{ A/phase}$$

---

# Course Summary & Formula Sheet

### Module 1: Generation Economics & Dispatch
- Load Factor $LF = P_{\text{avg}} / P_{\max}$
- Diversity Factor $DivF = (\sum P_{\max, i}) / P_{\max, \text{system}} \ge 1.0$
- Equal Incremental Cost Criterion: $\frac{dC_1}{dP_{G1}} = \frac{dC_2}{dP_{G2}} = \dots = \lambda$

### Module 2: Transmission Parameters
- Inductance per phase (3-phase transposed): $L = 2 \times 10^{-7} \ln(\text{GMD}/\text{GMR}) \quad [\text{H/m}]$
- Capacitance to neutral: $C_n = \frac{2\pi \varepsilon_0}{\ln(\text{GMD}/r)} \quad [\text{F/m}]$
- Self GMR ($r' = 0.7788 r$)

### Module 3: Line Performance & Corona
- Long Line ABCD: $A=D=\cosh(\gamma l), \ B=Z_c\sinh(\gamma l), \ C=\frac{1}{Z_c}\sinh(\gamma l)$
- Disruptive Critical Voltage: $V_d = m_0 g_0 \delta r \ln(D/r)$
- Reflection Coefficient: $K_r = (Z_2 - Z_1) / (Z_2 + Z_1)$

### Module 4: Mechanical Design
- Sag (equal supports): $S = \frac{w L^2}{8 T}$
- Insulator String Efficiency: $\eta_{\text{string}} = \frac{V_{ph}}{n \cdot V_n} \times 100\%$

### Module 5: Cables
- Insulation Resistance: $R_{\text{ins}} = \frac{\rho}{2\pi l} \ln(R/r)$
- Maximum Stress: $g_{\max} = \frac{V}{r \ln(R/r)}$ (Minimum when $R/r = e$)
- Equivalent 3-Core Capacitance: $C_{eq} = C_s + 3 C_c$
