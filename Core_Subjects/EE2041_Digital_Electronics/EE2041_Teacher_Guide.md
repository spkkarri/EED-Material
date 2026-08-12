# EE2041: Digital Electronics — Comprehensive Teacher's Guide

---

## Section 1: Course Overview & Pedagogy

### 1.1 Course Metadata
- **Course Code:** EE2041
- **Course Title:** Digital Electronics
- **Structure:** 3-1-0 (3 Hours Lecture, 1 Hour Tutorial per week)
- **Credits:** 4.0
- **Target Audience:** B.Tech Electrical Engineering (Semester III/IV)
- **Prerequisites:** EE1001 Basic Electrical & Electronics Engineering

---

### 1.2 Course Learning Objectives (CLOs)
Upon successful completion of EE2041, students will be able to:
- **CLO1:** Convert numbers across different positional bases and apply Boolean algebra theorems to simplify switching functions.
- **CLO2:** Design, analyze, and optimize combinational logic circuits including adders, multiplexers, decoders, and code converters.
- **CLO3:** Synthesize synchronous and asynchronous sequential logic circuits (latches, flip-flops, counters, shift registers) and solve timing constraint issues.
- **CLO4:** Model, reduce, and implement Finite State Machines (Mealy and Moore models) for complex real-world control specifications.
- **CLO5:** Analyze Programmable Logic Architectures (PROM, PLA, PAL, FPGA LUTs) and Data Converters (ADC/DAC).
- **CLO6:** Write, simulate, and synthesize structural, dataflow, and behavioral Verilog HDL modules for modern digital systems.

---

### 1.3 Mapping CLOs to Program Outcomes (POs)

| CLO | PO1 (Engg Knowledge) | PO2 (Problem Analysis) | PO3 (Design/Dev) | PO4 (Investigations) | PO5 (Modern Tools) | PO12 (Life-long Learning) |
|---|---|---|---|---|---|---|
| **CLO1** | 3 | 3 | 2 | 1 | 1 | 2 |
| **CLO2** | 3 | 3 | 3 | 2 | 2 | 2 |
| **CLO3** | 3 | 3 | 3 | 2 | 2 | 2 |
| **CLO4** | 3 | 3 | 3 | 3 | 2 | 3 |
| **CLO5** | 3 | 2 | 3 | 2 | 2 | 2 |
| **CLO6** | 2 | 2 | 3 | 2 | 3 | 3 |

*Mapping Scale: 1 = Slight (Low), 2 = Moderate (Medium), 3 = Substantial (High).*

---

## Section 2: 30-Lecture Detailed Delivery Plan

### Module 1: Number Systems, Boolean Algebra & Logic Families (Lectures 1–5)

#### Lecture 1: Number Systems, Radix Conversions & Signed Arithmetic
- **Topics Covered:** Binary, Octal, Hexadecimal conversions; Signed magnitude, 1's and 2's complement representations; 2's complement addition/subtraction and overflow condition ($V = C_{in} \oplus C_{out}$).
- **Learning Outcome:** Perform base conversions and identify arithmetic overflow in $n$-bit 2's complement hardware.
- **Pedagogical Approach:** Boardwork derivation showing ALU subtraction via addition.
- **Board Diagram:** 4-bit ALU adder block showing MSB carry inputs ($C_3, C_4$) feeding an XOR gate.
- **Homework:** Mano Ch. 1: Problems 1.12, 1.18, 1.24.

#### Lecture 2: Binary Codes & Error Correcting Hamming Codes
- **Topics Covered:** Gray Code derivation, unit-distance property; BCD 8421, Excess-3 self-complementing code; Hamming Code parity matrix, syndrome calculation, and single-error correction.
- **Learning Outcome:** Construct Gray code converters and generate Hamming error-correcting words for a 4-bit data word.
- **Pedagogical Approach:** Interactive problem-solving; construct 7-bit Hamming code step-by-step.
- **Board Diagram:** Bit location chart highlighting powers of 2 for parity bits ($P_1, P_2, P_4$).
- **Homework:** Roth Ch. 1: Problems 1.15, 1.22.

#### Lecture 3: Boolean Algebra Axioms, Theorems & Canonical SOP/POS
- **Topics Covered:** Boolean postulates, De Morgan's laws, Consensus theorem, Shannon's expansion theorem; Canonical Minterm ($m_i$) and Maxterm ($M_i$) expansion.
- **Learning Outcome:** Prove Boolean identity algebraic equivalence and convert functions between canonical SOP and POS forms.
- **Pedagogical Approach:** Dual-column proof technique on blackboard (Algebraic vs Truth Table).
- **Board Diagram:** Venn diagram visualization of Consensus theorem ($AB + \bar{A}C + BC = AB + \bar{A}C$).
- **Homework:** Mano Ch. 2: Problems 2.8, 2.14, 2.19.

#### Lecture 4: K-Map Minimization (up to 5 Variables) & Hazards
- **Topics Covered:** K-map layout rules (Gray code ordering), Prime Implicants (PI), Essential Prime Implicants (EPI), Don't care conditions ($\text{d}$); Static-1, Static-0, and Dynamic hazards; Hazard-free logic design.
- **Learning Outcome:** Minimize 4-variable and 5-variable functions and eliminate static hazards by adding consensus cover terms.
- **Pedagogical Approach:** 3D K-map visualization using 2-plane overlays ($A=0, A=1$).
- **Board Diagram:** K-Map grouping overlay showing adjacent subcubes and hazard bridging loop.
- **Homework:** Roth Ch. 4: Problems 4.12, 4.25, 4.30.

#### Lecture 5: Quine-McCluskey (Tabular) Method & Logic Gate Characteristics
- **Topics Covered:** QM prime implicant generation, PI table reduction, Petrick's method; Logic families: TTL (totem-pole, open-collector, tri-state), CMOS inverter/NAND/NOR; Electrical characteristics ($V_{IH}, V_{IL}, V_{OH}, V_{OL}$, noise margins, propagation delay, power dissipation, CMOS-TTL interfacing).
- **Learning Outcome:** Apply QM tabular algorithm to functions with $\ge 5$ variables and calculate logic family noise margins and fan-out limits.
- **Pedagogical Approach:** Tabular reduction walk-through on blackboard; schematic breakdown of CMOS NAND gate.
- **Board Diagram:** CMOS 2-input NAND schematic showing PMOS parallel PUN and NMOS series PDN.
- **Homework:** Leach & Malvino Ch. 3: Problems 3.10, 3.18.

---

### Module 2: Combinational Logic Circuits (Lectures 6–10)

#### Lecture 6: Adders, Subtractors & Ripple Carry Delay Analysis
- **Topics Covered:** Half Adder/Subtractor, Full Adder/Subtractor gate implementations; $n$-bit Parallel Binary Adder/Subtractor using XOR mode control; Propagation delay calculation of Ripple Carry Adders ($t_{\text{RCA}} = n \cdot t_{carry}$).
- **Learning Outcome:** Design controlled adder/subtractor networks and quantify critical path delays in cascading adders.
- **Pedagogical Approach:** Multi-stage gate propagation delay walk-through.
- **Board Diagram:** 4-bit Adder/Subtractor block diagram with mode input $M$ feeding XOR gates.
- **Homework:** Floyd Ch. 6: Problems 6.5, 6.12.

#### Lecture 7: Look-Ahead Carry Adder (CLA) Design
- **Topics Covered:** Derivation of Carry Generate ($G_i$) and Carry Propagate ($P_i$) functions; Unrolling carry equations ($C_1 \dots C_4$); 4-bit CLA architectural block diagram; Logic depth and speed comparison with Ripple Carry Adder.
- **Learning Outcome:** Derivate and construct Carry Look-Ahead generator logic to reduce adder critical path delay to 4 gate delays.
- **Pedagogical Approach:** Algebraic unrolling derivation on blackboard.
- **Board Diagram:** 2-level gate tree generating $C_1, C_2, C_3, C_4$ in parallel.
- **Homework:** Mano Ch. 4: Problems 4.14, 4.16.

#### Lecture 8: Decoders & Priority Encoders
- **Topics Covered:** 2-to-4 and 3-to-8 (74138) Decoders with enable inputs; Implementing arbitrary Boolean functions using decoders and OR/NAND gates; 8-to-3 Priority Encoder (74148) truth tables, active-low logic, cascading.
- **Learning Outcome:** Implement multi-output Boolean functions using decoders and cascade priority encoders for expanded inputs.
- **Pedagogical Approach:** Function decomposition using decoder minterm outputs.
- **Board Diagram:** IC 74138 driving active-low NAND gates to implement full-adder sum and carry outputs.
- **Homework:** Roth Ch. 9: Problems 9.4, 9.10.

#### Lecture 9: Multiplexers, Demultiplexers & Shannon's Expansion Synthesis
- **Topics Covered:** 2:1, 4:1, 8:1 MUX logic structures; Shannon's Expansion Theorem; Implementing $n$-variable functions using $2^{n-1}:1$ MUX and minimal logic gates; Demultiplexers.
- **Learning Outcome:** Synthesize arbitrary Boolean expressions using multiplexer arrays.
- **Pedagogical Approach:** Live design demonstration showing realization of 4-variable functions using an 8:1 MUX.
- **Board Diagram:** 4:1 MUX with variables $A, B$ on select lines and $C, \bar{C}, 0, 1$ on data lines.
- **Homework:** Mano Ch. 4: Problems 4.22, 4.28.

#### Lecture 10: Code Converters & Magnitude Comparators
- **Topics Covered:** BCD to 7-segment decoder/driver (7447/7448) common anode vs common cathode; Binary-to-Gray converter circuits; 1-bit, 2-bit, and 4-bit Magnitude Comparators (7485 cascade expansion logic).
- **Learning Outcome:** Synthesize 7-segment display logic and design cascaded magnitude comparator networks.
- **Pedagogical Approach:** Truth table reduction for 7-segment display segments ($a-g$).
- **Board Diagram:** IC 7485 cascade connection diagram for 8-bit comparator.
- **Homework:** Floyd Ch. 6: Problems 6.22, 6.30.

---

### Module 3: Sequential Logic Circuits & Dynamics (Lectures 11–15)

#### Lecture 11: Latches & Race Conditions
- **Topics Covered:** SR Latch (NOR and NAND configurations); Gated SR Latch; Gated D Latch (Transparent Latch); Invalid input combinations and race conditions in level-sensitive devices.
- **Learning Outcome:** Analyze latch timing responses and explain why raw latches are unsuitable for synchronous register files.
- **Pedagogical Approach:** Waveform analysis comparing SR Latch vs Gated D Latch responses.
- **Board Diagram:** Cross-coupled NOR latch schematic with signal propagation paths highlighted.
- **Homework:** Roth Ch. 11: Problems 11.3, 11.8.

#### Lecture 12: Flip-Flops (JK, T, D) & Master-Slave Configuration
- **Topics Covered:** Edge-triggered JK, T, and D Flip-Flops; Characteristic tables, characteristic equations, and excitation tables; Race-around condition in level-triggered JK flip-flops ($t_p > t_{ff}$); Master-Slave JK Flip-Flop architecture and pulse triggering.
- **Learning Outcome:** Derivate flip-flop characteristic equations and explain how Master-Slave timing eliminates race-around.
- **Pedagogical Approach:** Step-by-step timing diagram walk-through of Master-Slave clock phases.
- **Board Diagram:** Master-Slave JK Flip-Flop schematic showing inverter on Slave clock line.
- **Homework:** Mano Ch. 5: Problems 5.4, 5.9.

#### Lecture 13: Systematic Flip-Flop Conversions
- **Topics Covered:** General conversion methodology between SR, JK, D, and T flip-flops; Excitation table matching; Conversion logic synthesis using K-maps.
- **Learning Outcome:** Convert any given source flip-flop to behave as a specified target flip-flop.
- **Pedagogical Approach:** Algorithm step derivation: Target Table $\to$ Source Excitation $\to$ K-Map $\to$ Circuit.
- **Board Diagram:** K-maps for converting SR FF to JK FF and D FF to T FF.
- **Homework:** Leach & Malvino Ch. 8: Problems 8.12, 8.18.

#### Lecture 14: Timing Parameters, $f_{\max}$ & Hold Time Constraints
- **Topics Covered:** Setup time ($t_{su}$), Hold time ($t_h$), Clock-to-Q delay ($t_{cq}$); Maximum operating clock frequency calculation ($f_{\max} = \frac{1}{t_{cq} + t_{\text{comb,max}} + t_{su} - t_{\text{skew}}}$); Hold time violation check ($t_{cq} + t_{\text{comb,min}} \ge t_h + t_{\text{skew}}$).
- **Learning Outcome:** Compute maximum clock frequency and detect/correct setup and hold timing violations.
- **Pedagogical Approach:** Timing diagram with setup/hold constraint windows highlighted.
- **Board Diagram:** Synchronous register-to-register path diagram showing combinational delay and clock tree skew.
- **Homework:** Roth Ch. 11: Problems 11.20, 11.25.

#### Lecture 15: Metastability & Asynchronous Clock Domain Crossing
- **Topics Covered:** Causes of metastability; Setup/hold window violations; Resolution time ($t_r$), exponential settling delay; Mean Time Between Failures (MTBF) equation; Multi-stage synchronizer chains (2-FF synchronizer).
- **Learning Outcome:** Design 2-stage synchronizer circuits to mitigate metastability when crossing clock domains.
- **Pedagogical Approach:** Conceptual breakdown of flip-flop internal sampling latch voltage transfer curve.
- **Board Diagram:** Voltage-time graph showing metastable state settling between 0 and 1, followed by 2-stage D-FF synchronizer.
- **Homework:** Advanced Design Note Assignment.

---

### Module 4: Counters & Shift Registers (Lectures 16–20)

#### Lecture 16: Asynchronous (Ripple) Counters & Glitch Phenomena
- **Topics Covered:** 3-bit and 4-bit Asynchronous Up/Down Counters using T/JK flip-flops; Modulo-$N$ ripple counters with feedback asynchronous reset; Decoding glitches and propagation delay accumulation ($n \cdot t_{cq}$).
- **Learning Outcome:** Design asynchronous modulo-$N$ counters and identify transient decoding glitches.
- **Pedagogical Approach:** Timing diagram showing staggered output transitions and transient decoding spikes.
- **Board Diagram:** 4-bit Ripple Counter with NAND feedback connected to active-low CLEAR pins.
- **Homework:** Floyd Ch. 7: Problems 7.4, 7.11.

#### Lecture 17: Synchronous Counter Design Methodology
- **Topics Covered:** Synchronous counter synthesis algorithm: State Diagram $\to$ Next State Table $\to$ FF Excitation Table $\to$ K-Maps $\to$ Logic Gates; 3-bit Synchronous Up/Down Counter design.
- **Learning Outcome:** Synthesize arbitrary-sequence synchronous counters using JK and D flip-flops.
- **Pedagogical Approach:** Complete blackboard synthesis of a Modulo-6 synchronous counter.
- **Board Diagram:** State diagram and K-maps for $J_A, K_A, J_B, K_B, J_C, K_C$.
- **Homework:** Mano Ch. 5: Problems 5.18, 5.22.

#### Lecture 18: Modulo-N Synchronous Counters & IC 74160/74190 Architecture
- **Topics Covered:** BCD Decade Synchronous Counter design; Architecture of commercial counter ICs (74160 synchronous clear, 74190 up/down); Cascading counters using Ripple Carry Output (RCO) / Enable inputs.
- **Learning Outcome:** Analyze commercial synchronous counter ICs and cascade them for wide-word counting.
- **Pedagogical Approach:** Block diagram analysis of IC 74160 internal synchronous enable logic.
- **Board Diagram:** Cascaded connection of two IC 74160 counters for Modulo-100 operation.
- **Homework:** Roth Ch. 12: Problems 12.8, 12.15.

#### Lecture 19: Shift Registers (SISO, SIPO, PISO, PIPO) & IC 74194
- **Topics Covered:** Four shift register operational topologies (SISO, SIPO, PISO, PIPO); Bidirectional shift registers; Universal Shift Register (IC 74194) architecture and mode control truth table ($S_1, S_0$).
- **Learning Outcome:** Select appropriate shift register modes for serial/parallel data communication interfaces.
- **Pedagogical Approach:** Tracing serial-to-parallel bit shifts over 4 clock cycles.
- **Board Diagram:** Internal 4:1 multiplexer logic per stage of IC 74194 Universal Shift Register.
- **Homework:** Floyd Ch. 7: Problems 7.18, 7.24.

#### Lecture 20: Ring Counters, Johnson Counters & Self-Correction Logic
- **Topics Covered:** $N$-stage Ring Counter ($N$ states); $N$-stage Johnson (Twisted Ring) Counter ($2N$ states); Decoding logic simplicity; Unused/illegal state lockup; Designing self-correcting feedback logic.
- **Learning Outcome:** Construct Johnson counters and add self-correcting logic to recover from invalid states.
- **Pedagogical Approach:** State transition diagram showing illegal state recovery paths.
- **Board Diagram:** 4-stage Johnson counter with NOR feedback gate for self-correction.
- **Homework:** Leach & Malvino Ch. 9: Problems 9.14, 9.20.

---

### Module 5: Finite State Machines (FSM Design) (Lectures 21–25)

#### Lecture 21: FSM Fundamentals: Mealy vs. Moore Models
- **Topics Covered:** Formal definitions of Mealy ($Y = \lambda(S, X)$) and Moore ($Y = \lambda(S)$) state machines; Block diagrams; Timing diagram comparison; Output glitch sensitivity in Mealy models.
- **Learning Outcome:** Contrast Mealy and Moore machine architectures and evaluate timing trade-offs.
- **Pedagogical Approach:** Comparative timing diagram showing input transition impact on Mealy vs Moore outputs.
- **Board Diagram:** Dual block diagrams side-by-side highlighting output block connections.
- **Homework:** Roth Ch. 13: Problems 13.4, 13.8.

#### Lecture 22: FSM Synthesis Workflow & State Diagram Construction
- **Topics Covered:** Translating natural language specifications into state diagrams; Concept of state memory; Handshake protocols and sequence detection specifications.
- **Learning Outcome:** Formulate unambiguous state diagrams from verbal system specifications.
- **Pedagogical Approach:** Guided classroom workshop designing a Vending Machine controller state diagram.
- **Board Diagram:** Vending machine state diagram showing coin inputs ($10\text{p}, 20\text{p}$) and dispense outputs.
- **Homework:** Mano Ch. 8: Problems 8.4, 8.9.

#### Lecture 23: State Reduction Techniques: Implication Chart & Partitioning
- **Topics Covered:** Equivalent states definition; Implication Chart tabular state reduction method; Partitioning method; Eliminating redundant states to minimize flip-flop count.
- **Learning Outcome:** Apply the implication chart method to reduce un-optimized FSM state tables.
- **Pedagogical Approach:** Step-by-step reduction of an 8-state machine down to 4 states on blackboard.
- **Board Diagram:** Implication chart grid with iterative cell cross-offs ($X$).
- **Homework:** Roth Ch. 15: Problems 15.3, 15.9.

#### Lecture 24: State Assignment Strategies & Synthesis
- **Topics Covered:** Binary, Gray, and One-Hot encoding techniques; Impact of state assignment on combinational logic complexity and FPGA performance; Deriving D-FF excitation logic from reduced state tables.
- **Learning Outcome:** Compare encoding schemes and derive minimal next-state logic equations.
- **Pedagogical Approach:** Comparison table evaluating logic gate count vs flip-flop count for One-Hot vs Binary.
- **Board Diagram:** Excitation K-maps for Binary vs One-Hot assignment for a 4-state machine.
- **Homework:** Mano Ch. 8: Problems 8.14, 8.20.

#### Lecture 25: Solved FSM Case Studies: Sequence Detectors & Controllers
- **Topics Covered:** Step-by-step complete synthesis of an overlapping "1011" Mealy and Moore Sequence Detector; Verification via state transition waveforms.
- **Learning Outcome:** Complete an end-to-end FSM design from specification to logic gate implementation.
- **Pedagogical Approach:** End-to-end design walk-through.
- **Board Diagram:** Complete schematic showing D flip-flops, next-state logic, and output gate.
- **Homework:** Comprehensive FSM Mini-Project Assignment.

---

### Module 6: PLDs, Data Converters & Verilog HDL (Lectures 26–30)

#### Lecture 26: Programmable Logic Devices (PROM, PLA, PAL, FPGA LUTs)
- **Topics Covered:** Architectures of PROM (Fixed AND, Prog OR), PLA (Prog AND, Prog OR), PAL (Prog AND, Fixed OR); Realizing multiple SOP functions; FPGA Lookup Table (LUT-4) and Configurable Logic Block (CLB) architecture.
- **Learning Outcome:** Map Boolean function arrays onto PLA/PAL crossbar tables and explain FPGA LUT operation.
- **Pedagogical Approach:** Fuse map programming notation breakdown on blackboard.
- **Board Diagram:** PLA fuse crossbar matrix showing programmed AND product terms driving OR outputs.
- **Homework:** Leach & Malvino Ch. 11: Problems 11.5, 11.12.

#### Lecture 27: Digital-to-Analog Converters (DAC)
- **Topics Covered:** Binary Weighted Resistor DAC; R-2R Ladder DAC (Voltage mode and Current mode); DAC parameters: Resolution, Settling Time, Linearity, Monotonicity, Gain Error.
- **Learning Outcome:** Analyze R-2R ladder networks and calculate analog output voltages for binary inputs.
- **Pedagogical Approach:** Circuit node analysis of R-2R ladder using Thevenin's equivalent theorem.
- **Board Diagram:** R-2R ladder circuit with Op-Amp summing amplifier stage.
- **Homework:** Floyd Ch. 12: Problems 12.4, 12.10.

#### Lecture 28: Analog-to-Digital Converters (ADC)
- **Topics Covered:** Flash ADC (Simultaneous); Digital-Ramp ADC; Successive Approximation Register (SAR) ADC; Dual-Slope Integrating ADC; Conversion speed, resolution, and quantization noise ($\pm \frac{1}{2} LSB$) comparison.
- **Learning Outcome:** Compare ADC architectures regarding conversion speed, accuracy, and hardware complexity.
- **Pedagogical Approach:** Graph-based comparison of conversion time vs resolution across architectures.
- **Board Diagram:** SAR ADC functional block diagram (DAC, SAR register, Comparator, Control logic).
- **Homework:** Floyd Ch. 12: Problems 12.16, 12.22.

#### Lecture 29: Verilog HDL Basics: Data Types & Structural/Dataflow Modeling
- **Topics Covered:** Modules, ports (`input`, `output`), data types (`wire`, `reg`); Structural gate-level modeling; Dataflow modeling with continuous assignments (`assign`); Bitwise and reduction operators.
- **Learning Outcome:** Write structural and dataflow Verilog modules for combinational building blocks (Adders, MUXes).
- **Pedagogical Approach:** Code display and live syntax walk-through.
- **Board Diagram:** Module interface diagram matching Verilog port declaration code.
- **Homework:** Verilog Lab Assignment 1.

#### Lecture 30: Verilog HDL Behavioral Modeling, FSM Coding & Synthesis Rules
- **Topics Covered:** Procedural `always` blocks; Sensitivity lists (`@(*)`, `@(posedge clk)`); Blocking (`=`) vs Non-blocking (`<=`) assignment synthesis rules; Verilog FSM modeling (`case` statements); Testbench design techniques (`$display`, `$finish`).
- **Learning Outcome:** Write synthesizable behavioral Verilog modules for sequential circuits and FSMs with testbenches.
- **Pedagogical Approach:** Comparative code breakdown: Bad coding (Races) vs Synthesis-clean code.
- **Board Diagram:** Flowchart of 2-process FSM coding style (State register process + Next state/output process).
- **Homework:** Verilog Lab Assignment 2.

---

## Section 3: Textbook Synthesis & Comparative Matrix

### 3.1 Synthesis of Classic Textbooks
1. **M. Morris Mano & Michael D. Ciletti (*Digital Design*, 6th Ed., Pearson):**
   - *Strengths:* Exceptional rigor in Boolean algebra, QM method, structural/behavioral Verilog, and FSM theory.
   - *Best Used For:* Core lecture baseline, formal mathematical definitions, and Verilog HDL integration.
2. **Charles H. Roth Jr. & Larry L. Kinney (*Fundamentals of Logic Design*, 7th Ed., Cengage):**
   - *Strengths:* Industry-standard treatment of sequential timing ($f_{\max}$, hold time violations), state reduction (implication charts), and VHDL/Verilog transition.
   - *Best Used For:* Module 3 (Sequential Dynamics) and Module 5 (FSM State Reduction).
3. **Thomas L. Floyd (*Digital Fundamentals*, 11th Ed., Pearson):**
   - *Strengths:* Outstanding visual schematics, practical IC pinouts (74xx series), troubleshooting focus, and ADC/DAC coverage.
   - *Best Used For:* Commercial IC building blocks (74138, 74148, 74151, 74160, 74194) and Data Converters.
4. **Donald P. Leach, Albert P. Malvino, & Goutam Saha (*Digital Principles and Applications*, 8th Ed., McGraw-Hill):**
   - *Strengths:* Detailed physical insights into transistor-level logic families (TTL totem-pole, CMOS PUN/PDN) and practical laboratory numericals.
   - *Best Used For:* Module 1 (Logic Families) and practical circuit design exercises.

---

### 3.2 Comprehensive Textbook Comparative Matrix

| Course Module | Recommended Textbook & Chapter | Primary Focus / Unique pedagogical Strength | Recommended Homework Problems for Students |
|---|---|---|---|
| **Module 1: Number Systems & Logic Families** | **Mano:** Ch. 1 & 2<br>**Leach & Malvino:** Ch. 2 & 3 | Formal Boolean proofs, QM method, Transistor schematics for TTL/CMOS. | Mano: 1.15, 2.12, 2.18<br>Leach: 3.8, 3.14 |
| **Module 2: Combinational Logic** | **Floyd:** Ch. 5 & 6<br>**Mano:** Ch. 4 | Commercial IC logic (74138, 74151, 7485), CLA detailed derivation. | Floyd: 6.14, 6.28<br>Mano: 4.15, 4.27 |
| **Module 3: Sequential Logic & Timing** | **Roth:** Ch. 11 & 12<br>**Mano:** Ch. 5 | Setup/Hold timing constraints, $f_{\max}$ calculation, FF conversion algorithm. | Roth: 11.14, 11.22<br>Mano: 5.12, 5.19 |
| **Module 4: Counters & Shift Registers** | **Floyd:** Ch. 7 & 8<br>**Roth:** Ch. 12 | IC 74160/74194 internals, Johnson self-correcting logic design. | Floyd: 7.15, 8.12<br>Roth: 12.10, 12.18 |
| **Module 5: FSM Design** | **Roth:** Ch. 13, 14 & 15<br>**Mano:** Ch. 8 | Implication chart state reduction, Mealy vs Moore glitch analysis, State assignment. | Roth: 14.8, 15.12<br>Mano: 8.11, 8.16 |
| **Module 6: PLDs, ADC/DAC & Verilog** | **Mano:** Ch. 9 & 10<br>**Floyd:** Ch. 12 | Synthesizable Verilog HDL guidelines, R-2R and SAR ADC analysis, FPGA LUT maps. | Mano: 9.6, 10.14<br>Floyd: 12.8, 12.18 |

---

## Section 4: Common Student Misconceptions & Diagnostic Remediation

### 1. Misconception: 2's Complement Subtraction & Carry Out Interpretation
- **Student Trap:** Students assume that a Carry Out ($C_{out} = 1$) during 2's complement addition indicates an arithmetic overflow condition.
- **Pedagogical Correction:** Explain that in 2's complement arithmetic, a $C_{out} = 1$ is normal and simply discarded. Overflow occurs **only** when the sign bits of the operands match but differ from the result sign bit ($V = C_{in} \oplus C_{out} = 1$).
- **Diagnostic Question:** *"If adding two 8-bit signed numbers $(+80) + (+60)$ produces $C_{out} = 0$ and result $10001100_2$ ($-116_{10}$), did overflow occur?"*
  - *Answer:* Yes! $C_{in} = 1, C_{out} = 0 \Rightarrow V = 1 \oplus 0 = 1$. The sum exceeded $+127$.

---

### 2. Misconception: Don't Cares ('X') in K-Maps
- **Student Trap:** Students treat 'Don't Care' cells ($\text{d}$) as mandatory 1s that must all be covered by Prime Implicants.
- **Pedagogical Correction:** Emphasize that $\text{d}$-cells are opportunistic: set them to `1` **only** if they allow forming a larger Prime Implicant subcube; otherwise leave them as `0`. They never require essential coverage on their own.

---

### 3. Misconception: Race-Around Condition vs Asynchronous Race
- **Student Trap:** Confusing the Race-Around Condition in level-triggered JK flip-flops with dynamic races in combinational circuits or asynchronous FSMs.
- **Pedagogical Correction:** Clarify that Race-Around occurs strictly in a level-triggered JK FF when $J=1, K=1$ and clock pulse width $t_p > t_{ff}$, causing continuous toggling. Master-Slave or edge-triggering fixes this. Asynchronous races occur when multiple state variables change simultaneously.

---

### 4. Misconception: Setup and Hold Time Dependency on Clock Period
- **Student Trap:** Students think increasing the clock period ($T_{clk}$) can resolve a Hold Time violation.
- **Pedagogical Correction:** Clock period $T_{clk}$ appears **only** in the setup time equation ($T_{clk} \ge t_{cq} + t_{\text{comb}} + t_{su}$). The hold time inequality ($t_{cq} + t_{\text{comb,min}} \ge t_h + t_{\text{skew}}$) is entirely **independent** of $T_{clk}$. Hold violations must be fixed by adding buffer delays to the data path!

---

### 5. Misconception: Blocking (`=`) vs. Non-Blocking (`<=`) Verilog Assignments
- **Student Trap:** Using blocking assignments (`=`) inside sequential `always @(posedge clk)` blocks, leading to simulation race conditions and mismatch with synthesized hardware.
- **Pedagogical Correction:** Enforce two strict golden rules:
  1. Use **blocking (`=`)** for Combinational Logic (`always @(*)`).
  2. Use **non-blocking (`<=`)** for Sequential Logic (`always @(posedge clk)`).

---

### 6. Misconception: Mealy Machine Output Synchronism
- **Student Trap:** Expecting Mealy machine outputs to change only on active clock edges.
- **Pedagogical Correction:** Since Mealy output $Y = \lambda(S, X)$ directly depends on input $X$, any asynchronous glitch or change on $X$ immediately propagates to output $Y$ within the clock cycle.

---

### 7. Misconception: DAC Output Scaling and R-2R Load Currents
- **Student Trap:** Calculating DAC output voltage assuming full-scale output equals $V_{ref}$.
- **Pedagogical Correction:** Full-scale output voltage for an $n$-bit DAC is $V_{FS} = V_{ref} \cdot \left( \frac{2^n - 1}{2^n} \right) = V_{ref} - 1\text{ LSB}$, which is strictly less than $V_{ref}$.

---

## Section 5: Comprehensive Question Bank with Solutions

### Section A: Conceptual & Short Answer Questions (15 Questions)

#### Q1: Explain why Gray code is preferred over Binary code in optical shaft encoders.
**Solution:** In binary code, transitioning between numbers (e.g., $3 \to 4$, binary $011 \to 100$) requires multiple bits to flip simultaneously. Due to mechanical misalignment, bits flip at slightly different instant, creating false transient intermediate codes (e.g., $011 \to 111 \to 100$). Gray code changes exactly **one bit** per transition, completely eliminating false transient readouts.

#### Q2: State the Consensus Theorem and prove it algebraically.
**Solution:**
Consensus Theorem: $AB + \bar{A}C + BC = AB + \bar{A}C$.
*Proof:*
$$AB + \bar{A}C + BC = AB + \bar{A}C + BC(A + \bar{A})$$
$$= AB + \bar{A}C + ABC + \bar{A}BC = AB(1 + C) + \bar{A}C(1 + B)$$
Since $1 + X = 1$:
$$= AB(1) + \bar{A}C(1) = AB + \bar{A}C \quad \blacksquare$$

#### Q3: What is the main advantage of a Look-Ahead Carry Adder over a Ripple Carry Adder?
**Solution:** Ripple carry adders have propagation delay proportional to $n$ ($O(n)$) because carry bits must ripple sequentially through each stage. Look-Ahead Carry Adders generate all carry bits in parallel using 2-level logic ($O(1)$ delay depth), reducing addition time to 4 gate delays regardless of word length.

#### Q4: Why totem-pole outputs of standard TTL gates must never be connected together directly?
**Solution:** If one totem-pole gate attempts to output HIGH (upper BJT ON, lower OFF) while another connected gate outputs LOW (upper OFF, lower ON), a direct low-resistance short-circuit path is established between $V_{CC}$ and GND. This causes excessive current draw, thermal destruction of transistors, and invalid logic levels.

#### Q5: Differentiate between Static-1, Static-0, and Dynamic hazards.
**Solution:**
- **Static-1 Hazard:** Output temporarily drops to `0` when it should remain steady `1`.
- **Static-0 Hazard:** Output temporarily spikes to `1` when it should remain steady `0`.
- **Dynamic Hazard:** Output undergoes multiple transitions ($0 \to 1 \to 0 \to 1$) during a single input change.

#### Q6: How does a Master-Slave Flip-Flop eliminate the race-around condition?
**Solution:** The race-around condition occurs when $t_p > t_{ff}$ in level-triggered JK latches with $J=K=1$. In a Master-Slave FF, the Master latch is enabled when $CLK=1$, while the Slave latch is disabled. When $CLK$ falls to $0$, the Master is disabled and the Slave is enabled, transferring the state to output $Q$. Since Master and Slave are never enabled simultaneously, continuous toggling feedback within a single clock pulse is physically impossible.

#### Q7: Define Setup Time ($t_{su}$) and Hold Time ($t_h$). What happens if either is violated?
**Solution:**
- **Setup Time ($t_{su}$):** Minimum time data input must remain stable *before* the active clock edge.
- **Hold Time ($t_h$):** Minimum time data input must remain stable *after* the active clock edge.
- *Violation Consequence:* The flip-flop may enter a **metastable state**, causing unpredictable delay and output oscillation between 0 and 1.

#### Q8: Compare Mealy and Moore FSM models in terms of state count and glitch susceptibility.
**Solution:**
- **State Count:** Moore machines often require more states than Mealy machines for the same specification because outputs depend solely on state.
- **Glitch Susceptibility:** Mealy machine outputs are sensitive to asynchronous input glitches within the clock period. Moore outputs are isolated by state registers and are glitch-free at clock boundaries.

#### Q9: What is the difference between PROM, PLA, and PAL architectures?
**Solution:**
- **PROM:** Fixed AND array (decoder), Programmable OR array.
- **PLA:** Programmable AND array, Programmable OR array.
- **PAL:** Programmable AND array, Fixed OR array.

#### Q10: Define Resolution and Quantization Error in Analog-to-Digital Converters.
**Solution:**
- **Resolution:** The smallest change in analog input voltage that can be detected: $\text{Resolution} = \frac{V_{ref}}{2^n - 1}$.
- **Quantization Error:** Inherent rounding error caused by discretizing a continuous analog signal into digital levels: $\text{Quantization Error} = \pm \frac{1}{2} \text{ LSB}$.

#### Q11: Explain the purpose of petrick's method in Quine-McCluskey tabular reduction.
**Solution:** Petrick's method is a Boolean algebraic procedure used to find all minimal sum-of-products solutions from a Prime Implicant chart when the chart is cyclic (contains no Essential Prime Implicants or has multiple overlapping coverage choices).

#### Q12: Why are non-blocking assignments (`<=`) mandatory in Verilog sequential modeling?
**Solution:** Non-blocking assignments evaluate their right-hand side expressions simultaneously at the beginning of the time step and schedule updates for the end of the time step. This prevents order-dependent simulation race conditions across concurrent `always @(posedge clk)` blocks.

#### Q13: Contrast Johnson Counter and Ring Counter for an $n$-bit shift register.
**Solution:**
- **Ring Counter:** Uses $n$ flip-flops to produce $n$ distinct states. Requires complex 1-hot initialization.
- **Johnson Counter:** Uses $n$ flip-flops to produce $2n$ distinct states (doubles state efficiency) and can be decoded using simple 2-input AND gates.

#### Q14: Explain the operation of a 2-stage Synchronizer.
**Solution:** A 2-stage synchronizer consists of two cascaded D flip-flops driven by the destination clock domain. If an asynchronous input causes the first FF to enter metastability, the extra clock period provides settling time $t_r = T_{clk}$ for the metastable signal to resolve to a stable logic state before being sampled by the second FF.

#### Q15: What is the primary operational trade-off between Flash ADC and Dual-Slope ADC?
**Solution:**
- **Flash ADC:** Fastest conversion speed ($O(1)$ time, single clock cycle), but extremely high hardware cost ($2^n - 1$ comparators).
- **Dual-Slope ADC:** High accuracy and excellent noise rejection, but very slow conversion speed ($2^{n+1}$ clock cycles).

---

### Section B: Analytical & Design Numericals (15 Solved Problems)

#### Problem B1: Hamming Error Correction
**Data:** A 4-bit message $M = 1011_2$ is to be transmitted using an even-parity Hamming code.
1. Determine the number of parity bits required ($r$) and their positions.
2. Generate the complete 7-bit transmitted code word.
3. If bit position 5 is inverted during transmission ($1011011 \to 1011111$), show how syndrome decoding detects and corrects the bit error.

**Solution:**
1. **Number of parity bits ($r$):**
   $$2^r \ge m + r + 1 \Rightarrow 2^r \ge 4 + r + 1$$
   For $r=3$: $2^3 = 8 \ge 4 + 3 + 1 = 8$ (Satisfied!). Total length = 7 bits.
   Parity bits placed at positions $1, 2, 4$ ($2^0, 2^1, 2^2$).
   Bit Layout: $P_1 \, P_2 \, D_3 \, P_4 \, D_5 \, D_6 \, D_7 = P_1 \, P_2 \, 1 \, P_4 \, 0 \, 1 \, 1$.

2. **Calculate Parity Bits (Even Parity):**
   - $P_1$ covers positions $(1, 3, 5, 7) \Rightarrow P_1 \oplus D_3 \oplus D_5 \oplus D_7 = 0 \Rightarrow P_1 \oplus 1 \oplus 0 \oplus 1 = 0 \Rightarrow P_1 = \mathbf{0}$.
   - $P_2$ covers positions $(2, 3, 6, 7) \Rightarrow P_2 \oplus D_3 \oplus D_6 \oplus D_7 = 0 \Rightarrow P_2 \oplus 1 \oplus 1 \oplus 1 = 0 \Rightarrow P_2 = \mathbf{1}$.
   - $P_4$ covers positions $(4, 5, 6, 7) \Rightarrow P_4 \oplus D_5 \oplus D_6 \oplus D_7 = 0 \Rightarrow P_4 \oplus 0 \oplus 1 \oplus 1 = 0 \Rightarrow P_4 = \mathbf{0}$.
   - **Transmitted Code Word:** $C = \mathbf{0110011}_2$.

3. **Syndrome Decoding for Corrupted Word $R = 0110111_2$ (Bit 5 flipped $0 \to 1$):**
   - $S_0 = R_1 \oplus R_3 \oplus R_5 \oplus R_7 = 0 \oplus 1 \oplus 1 \oplus 1 = 1$.
   - $S_1 = R_2 \oplus R_3 \oplus R_6 \oplus R_7 = 1 \oplus 1 \oplus 1 \oplus 1 = 0$.
   - $S_2 = R_4 \oplus R_5 \oplus R_6 \oplus R_7 = 0 \oplus 1 \oplus 1 \oplus 1 = 1$.
   - **Syndrome Vector:** $S = (S_2 S_1 S_0)_2 = (101)_2 = \mathbf{5}_{10}$.
   - *Result:* Syndrome explicitly points to **Bit 5**. Inverting Bit 5 restores original word $0110011_2$. $\blacksquare$

---

#### Problem B2: Quine-McCluskey Tabular Reduction
**Data:** Minimize $f(A,B,C,D) = \sum m(0, 1, 2, 5, 6, 7, 8, 9, 10, 14)$.

**Solution:**
1. **Group by Hamming Weight:**
   - Group 0: $m_0 (0000)$
   - Group 1: $m_1 (0001), m_2 (0010), m_8 (1000)$
   - Group 2: $m_5 (0101), m_6 (0110), m_9 (1001), m_{10} (1010)$
   - Group 3: $m_7 (0111), m_{14} (1110)$

2. **Combine 1-bit Differences (Size-2 Implicants):**
   - $(0,1): 000-$, $(0,2): 00-0$, $(0,8): -000$
   - $(1,5): 0-01$, $(1,9): -001$, $(2,6): 0-10$, $(2,10): -010$, $(8,9): 100-$, $(8,10): 10-0$
   - $(5,7): 01-1$, $(6,7): 011-$, $(6,14): -110$, $(10,14): 1-10$

3. **Combine 2-bit Differences (Size-4 Implicants):**
   - $(0,1,8,9) \Rightarrow -00-$ ($\bar{B}\bar{C}$)
   - $(0,2,8,10) \Rightarrow -0-0$ ($\bar{B}\bar{D}$)
   - $(2,6,10,14) \Rightarrow --10$ ($C\bar{D}$)
   - $(1,5): 0-01$, $(5,7): 01-1 \Rightarrow$ Uncombined PIs: $(1,5,5,7) \Rightarrow 0-01, 01-1 \Rightarrow \bar{A}\bar{C}D, \bar{A}BD$.

4. **Prime Implicant Table:**

| Prime Implicant | Minterms Covered | 0 | 1 | 2 | 5 | 6 | 7 | 8 | 9 | 10 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **$\bar{B}\bar{C}$** | 0, 1, 8, 9 | X | X | | | | | X | X | | |
| **$\bar{B}\bar{D}$** | 0, 2, 8, 10 | X | | X | | | | X | | X | |
| **$C\bar{D}$** | 2, 6, 10, 14 | | | X | | X | | | | X | X |
| **$\bar{A}\bar{C}D$** | 1, 5 | | X | | X | | | | | | |
| **$\bar{A}BD$** | 5, 7 | | | | X | | X | | | | |

- Minterm 7 covered ONLY by $\bar{A}BD \Rightarrow \mathbf{\bar{A}BD}$ is EPI.
- Minterm 14 covered ONLY by $C\bar{D} \Rightarrow \mathbf{C\bar{D}}$ is EPI.
- Minterm 9 covered by $\bar{B}\bar{C} \Rightarrow \mathbf{\bar{B}\bar{C}}$ is EPI.

5. **Final Minimal SOP Equation:**
   $$f(A,B,C,D) = \mathbf{\bar{B}\bar{C} + C\bar{D} + \bar{A}BD} \quad \blacksquare$$

---

#### Problem B3: 4:1 Multiplexer Realization of 4-Variable Logic
**Data:** Realize $f(A,B,C,D) = \sum m(1, 3, 4, 7, 8, 9, 11, 14)$ using a single 4:1 MUX with $A, B$ connected to Select Lines $S_1, S_0$ respectively.

**Solution:**
1. **Construct MUX Implementation Table:**
   Select variables $S_1 = A, S_0 = B$. Remaining variables are $C, D$.

| $A B$ | MUX Input Line | Minterms with $CD = 00, 01, 10, 11$ | Derived Input Expression |
|---|---|---|---|
| **0 0** | $D_0$ | $m_0(0), m_1(1), m_2(0), m_3(1)$ | $D_0 = \bar{C}D + CD = \mathbf{D}$ |
| **0 1** | $D_1$ | $m_4(1), m_5(0), m_6(0), m_7(1)$ | $D_1 = \bar{C}\bar{D} + CD = \mathbf{C \odot D}$ |
| **1 0** | $D_2$ | $m_8(1), m_9(1), m_{10}(0), m_{11}(1)$ | $D_2 = \bar{C}\bar{D} + \bar{C}D + CD = \bar{C} + CD = \mathbf{\bar{C} + D}$ |
| **1 1** | $D_3$ | $m_{12}(0), m_{13}(0), m_{14}(1), m_{15}(0)$ | $D_3 = C\bar{D} = \mathbf{C\bar{D}}$ |

2. **Final MUX Setup:**
   - Select Lines: $S_1 = A, S_0 = B$.
   - Data Inputs: $D_0 = D$, $D_1 = \overline{C \oplus D}$, $D_2 = \bar{C} + D$, $D_3 = C\bar{D}$. $\blacksquare$

---

#### Problem B4: Look-Ahead Carry Adder Delay Calculation
**Data:** Compare the total carry propagation delay for a 16-bit addition using:
1. A 16-bit Ripple Carry Adder.
2. A 16-bit Look-Ahead Carry Adder built by cascading four 4-bit CLA blocks.
Assume each logic gate (AND, OR, XOR) has a propagation delay $t_g = 1.2\text{ ns}$.

**Solution:**
1. **Ripple Carry Adder (16-bit):**
   Each FA stage carry path requires 2 gate delays ($t_{carry} = 2 t_g = 2.4\text{ ns}$).
   $$t_{\text{RCA}} = 16 \times t_{carry} = 16 \times 2.4\text{ ns} = \mathbf{38.4\text{ ns}}$$

2. **Cascaded 4-bit CLA Adder (16-bit):**
   - Step 1: Generate $P_i, G_i$ for all bits simultaneously: $t_1 = 1 t_g = 1.2\text{ ns}$.
   - Step 2: First 4-bit CLA block generates carry out $C_4$: $t_2 = 2 t_g = 2.4\text{ ns}$.
   - Step 3: Second, Third, and Fourth CLA blocks generate carries $C_8, C_{12}, C_{16}$ sequentially: $3 \times (2 t_g) = 6 t_g = 7.2\text{ ns}$.
   - Step 4: Final Sum bits generated: $t_4 = 1 t_g = 1.2\text{ ns}$.
   $$t_{\text{CLA,16}} = t_1 + 4 \times (2 t_g) + t_4 = 1.2 + 9.6 + 1.2 = \mathbf{12.0\text{ ns}}$$
   *Conclusion:* CLA architecture is **3.2 times faster** than Ripple Carry! $\blacksquare$

---

#### Problem B5: Systematic Flip-Flop Conversion (JK to T Flip-Flop)
**Data:** Convert a hardware JK Flip-Flop into a T Flip-Flop. Derivate the conversion logic using K-maps.

**Solution:**
1. **Conversion Table:**

| Target Input $T$ | Present State $Q(t)$ | Desired Next State $Q(t+1)$ | Required $J$ | Required $K$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X |
| 0 | 1 | 1 | X | 0 |
| 1 | 0 | 1 | 1 | X |
| 1 | 1 | 0 | X | 1 |

2. **K-Maps for $J$ and $K$:**
   - **For $J$ (vars $T, Q$):**
     - Cell $(T=0, Q=0) = 0$, Cell $(0, 1) = X$
     - Cell $(1, 0) = 1$, Cell $(1, 1) = X$
     - Grouping gives: $\mathbf{J = T}$.
   - **For $K$ (vars $T, Q$):**
     - Cell $(T=0, Q=0) = X$, Cell $(0, 1) = 0$
     - Cell $(1, 0) = X$, Cell $(1, 1) = 1$
     - Grouping gives: $\mathbf{K = T}$.

3. **Circuit Result:** Connect input line $T$ directly to both $J$ and $K$ inputs ($J = K = T$). $\blacksquare$

---

#### Problem B6: Maximum Operating Clock Frequency & Clock Skew
**Data:** A synchronous sequential pipeline path has the following delays:
- Flip-flop $t_{cq} = 1.8\text{ ns}$
- Flip-flop setup time $t_{su} = 0.6\text{ ns}$
- Combinational logic path delay $t_{\text{comb}} = 4.2\text{ ns}$
- Clock network skew $t_{\text{skew}} = 0.4\text{ ns}$

1. Compute $f_{\max}$.
2. If clock skew increases to $0.9\text{ ns}$ due to poor routing, recalculate $f_{\max}$.

**Solution:**
1. **Maximum Frequency Calculation:**
   $$T_{clk,\min} = t_{cq} + t_{\text{comb}} + t_{su} - t_{\text{skew}}$$
   $$T_{clk,\min} = 1.8\text{ ns} + 4.2\text{ ns} + 0.6\text{ ns} - 0.4\text{ ns} = 6.2\text{ ns}$$
   $$f_{\max} = \frac{1}{6.2\text{ ns}} = \mathbf{161.29\text{ MHz}}$$

2. **Recalculation with $t_{\text{skew}} = 0.9\text{ ns}$:**
   $$T_{clk,\min} = 1.8 + 4.2 + 0.6 - 0.9 = 5.7\text{ ns}$$
   $$f_{\max} = \frac{1}{5.7\text{ ns}} = \mathbf{175.44\text{ MHz}}$$
   *(Note: While positive clock skew increases nominal $f_{\max}$, it drastically reduces hold time margins, threatening hold violations!).* $\blacksquare$

---

#### Problem B7: Modulo-6 Synchronous Counter Design using D Flip-Flops
**Data:** Synthesize a synchronous Modulo-6 counter counting in sequence $000 \to 001 \to 010 \to 011 \to 100 \to 101 \to 000$ using D flip-flops.

**Solution:**
1. **State Transition & Excitation Table:**

| $Q_2 Q_1 Q_0$ | $Q_2(t+1) Q_1(t+1) Q_0(t+1)$ | $D_2$ | $D_1$ | $D_0$ |
|---|---|---|---|---|
| 0 0 0 | 0 0 1 | 0 | 0 | 1 |
| 0 0 1 | 0 1 0 | 0 | 1 | 0 |
| 0 1 0 | 0 1 1 | 0 | 1 | 1 |
| 0 1 1 | 1 0 0 | 1 | 0 | 0 |
| 1 0 0 | 1 0 1 | 1 | 0 | 1 |
| 1 0 1 | 0 0 0 | 0 | 0 | 0 |
| 1 1 0 (Unused) | X X X | X | X | X |
| 1 1 1 (Unused) | X X X | X | X | X |

2. **K-Map Simplifications:**
   - **$D_0$:** Cell 0=1, 1=0, 2=1, 3=0, 4=1, 5=0 $\Rightarrow \mathbf{D_0 = \bar{Q}_0 ( \bar{Q}_2 ) = \bar{Q}_2 \bar{Q}_0}$.
   - **$D_1$:** Cell 1=1, 2=1 $\Rightarrow \mathbf{D_1 = \bar{Q}_2 \bar{Q}_1 Q_0 + \bar{Q}_2 Q_1 \bar{Q}_0 = \bar{Q}_2 (Q_1 \oplus Q_0)}$.
   - **$D_2$:** Cell 3=1, 4=1 $\Rightarrow \mathbf{D_2 = Q_1 Q_0 + Q_2 \bar{Q}_0}$. $\blacksquare$

---

#### Problem B8: Johnson Counter State Decoding
**Data:** A 4-bit Johnson counter uses D flip-flops ($Q_3 Q_2 Q_1 Q_0$).
1. List the 8-state counting sequence.
2. Derivate the 2-input minimal logic decoding expression for state $S_5 = (1100_2)$.

**Solution:**
1. **Sequence ($D_0 = \bar{Q}_3$):**
   - $S_0: 0000$
   - $S_1: 1000$
   - $S_2: 1100$
   - $S_3: 1110$
   - $S_4: 1111$
   - $S_5: 0111$
   - $S_6: 0011$
   - $S_7: 0001 \to 0000$

2. **Decoding State $S_2 = (1100_2)$:**
   Notice that $Q_2=1$ and $Q_0=0$ occurs ONLY in state $S_2$ across the entire 8-state sequence!
   $$\text{Decode Logic for } S_2 = \mathbf{Q_2 \cdot \bar{Q}_0} \quad \blacksquare$$

---

#### Problem B9: FSM State Reduction using Implication Table
**Data:** Reduce the following state table using an implication chart:

| Present State | Next State ($X=0$) | Next State ($X=1$) | Output $Z$ ($X=0$) | Output $Z$ ($X=1$) |
|---|---|---|---|---|
| A | B | C | 0 | 0 |
| B | D | F | 0 | 0 |
| C | F | E | 0 | 0 |
| D | B | C | 0 | 0 |
| E | F | C | 0 | 0 |
| F | E | D | 0 | 1 |

**Solution:**
1. **Output Comparison:**
   State F has output $(0,1)$, while states A, B, C, D, E have output $(0,0)$.
   Therefore, **F is incompatible with A, B, C, D, E** (marked $X$).

2. **Implication Grid Analysis:**
   - Pair (A, D): Next states for $X=0$ are (B, B) $\Rightarrow$ same; for $X=1$ are (C, C) $\Rightarrow$ same.
     $\Rightarrow \mathbf{A \equiv D}$ (Equivalent!).
   - Pair (B, E): Next states for $X=0$ are (D, F) $\Rightarrow$ But F is incompatible! $\Rightarrow$ (B, E) crossed out ($X$).
   - Pair (A, B): Next states (B, D) and (C, F). (C, F) is incompatible $\Rightarrow$ (A, B) crossed out ($X$).

3. **Reduced State Set:**
   States A and D are equivalent ($A = D$).
   **Reduced States:** $\{A, B, C, E, F\}$. $\blacksquare$

---

#### Problem B10: R-2R DAC Resolution and Full-Scale Output
**Data:** An 8-bit R-2R ladder DAC has a reference voltage $V_{ref} = 10.0\text{ V}$.
1. Calculate the resolution in millivolts (mV).
2. Calculate the analog output voltage for digital input $10000000_2$ (MSB set).
3. Calculate the full-scale analog output voltage ($V_{FS}$).

**Solution:**
1. **Resolution:**
   $$\text{Resolution} = \frac{V_{ref}}{2^n} = \frac{10.0\text{ V}}{256} = 0.0390625\text{ V} = \mathbf{39.06\text{ mV}}$$

2. **Output for $10000000_2$ ($D = 128_{10}$):**
   $$V_{out} = V_{ref} \times \frac{128}{256} = 10.0 \times 0.5 = \mathbf{5.00\text{ V}}$$

3. **Full-Scale Output ($V_{FS}$):**
   $$V_{FS} = V_{ref} \times \frac{256 - 1}{256} = 10.0 \times \frac{255}{256} = \mathbf{9.961\text{ V}} \quad \blacksquare$$

---

#### Problem B11: Dual-Slope ADC Conversion Time Calculation
**Data:** A 12-bit Dual-Slope ADC operates with a clock frequency $f_{clk} = 1\text{ MHz}$. The fixed integration time $T_1$ uses a 12-bit counter ($2^{12} = 4096$ counts).
1. Calculate fixed integration duration $T_1$.
2. If an input voltage $V_{in} = 2.5\text{ V}$ with $V_{ref} = 5.0\text{ V}$ is applied, calculate de-integration time $T_2$ and the total conversion time.

**Solution:**
1. **Fixed Integration Time $T_1$:**
   $$T_1 = \frac{4096}{f_{clk}} = \frac{4096}{10^6\text{ Hz}} = \mathbf{4.096\text{ ms}}$$

2. **De-integration Duration $T_2$:**
   $$V_{in} = V_{ref} \times \left( \frac{T_2}{T_1} \right) \Rightarrow T_2 = T_1 \times \left( \frac{V_{in}}{V_{ref}} \right)$$
   $$T_2 = 4.096\text{ ms} \times \left( \frac{2.5\text{ V}}{5.0\text{ V}} \right) = \mathbf{2.048\text{ ms}}$$

3. **Total Conversion Time:**
   $$T_{\text{total}} = T_1 + T_2 = 4.096\text{ ms} + 2.048\text{ ms} = \mathbf{6.144\text{ ms}} \quad \blacksquare$$

---

#### Problem B12: Flash ADC Comparator Complexity
**Data:** Design a 6-bit Flash ADC for an analog input range of $0\text{ V}$ to $3.2\text{ V}$.
1. Determine the total number of analog comparators required.
2. Calculate the analog voltage step per LSB.

**Solution:**
1. **Comparator Count:**
   $$N_{\text{comp}} = 2^n - 1 = 2^6 - 1 = 64 - 1 = \mathbf{63\text{ comparators}}$$

2. **Voltage Step per LSB:**
   $$\Delta V = \frac{V_{max}}{2^n} = \frac{3.2\text{ V}}{64} = \mathbf{0.05\text{ V} = 50\text{ mV}} \quad \blacksquare$$

---

#### Problem B13: Static Hazard Elimination in Combinational Logic
**Data:** Given Boolean function $f(A,B,C) = AB + \bar{A}C$.
1. Identify the input transition that causes a Static-1 hazard.
2. Write the hazard-free minimal sum-of-products expression.

**Solution:**
1. **Hazard Identification:**
   Consider transition from $A=1, B=1, C=1$ to $A=0, B=1, C=1$.
   - At $A=1, B=1, C=1$: Product term $AB = 1$, output $f=1$.
   - At $A=0, B=1, C=1$: Product term $\bar{A}C = 1$, output $f=1$.
   - *During Transition:* Inverter delay causes $A$ and $\bar{A}$ to be temporarily 0 simultaneously $\Rightarrow AB=0$ and $\bar{A}C=0 \Rightarrow$ Output temporarily drops to `0` (**Static-1 Hazard**).

2. **Hazard Elimination:**
   Add the Consensus term $BC$ (overlapping group in K-map):
   $$f_{\text{hazard-free}} = \mathbf{AB + \bar{A}C + BC} \quad \blacksquare$$

---

#### Problem B14: PLA Implementation of Multi-Output Logic
**Data:** Implement functions $F_1(A,B,C) = \sum m(3, 5, 7)$ and $F_2(A,B,C) = \sum m(1, 5, 7)$ using a PLA with 3 inputs, 3 product terms, and 2 outputs.

**Solution:**
1. **Minimize Functions with Shared Product Terms:**
   - $F_1 = BC + AC$
   - $F_2 = \bar{A}\bar{B}C + AC$
   - Shared Product Terms: $P_1 = BC$, $P_2 = AC$, $P_3 = \bar{A}\bar{B}C$. Total = 3 product terms!

2. **PLA Programming Table:**

| Product Term | Inputs ($A B C$) | $F_1$ Output | $F_2$ Output |
|---|---|---|---|
| $P_1 = BC$ | $- 1 1$ | 1 | 0 |
| $P_2 = AC$ | $1 - 1$ | 1 | 1 |
| $P_3 = \bar{A}\bar{B}C$ | $0 0 1$ | 0 | 1 |

All conditions fit within specified 3-product-term PLA constraint. $\blacksquare$

---

#### Problem B15: Behavioral Verilog Synthesis Analysis
**Data:** Analyze the following Verilog snippet:

```verilog
always @(posedge clk) begin
    a = d;
    b = a;
end
```

vs.

```verilog
always @(posedge clk) begin
    a <= d;
    b <= a;
end
```

Explain the synthesized hardware differences.

**Solution:**
- **Snippet 1 (Blocking `=`):** Executes sequentially. $a$ gets $d$ immediately, then $b$ gets updated value of $a$ ($d$).
  - *Synthesized Hardware:* A **single D Flip-Flop** where both $a$ and $b$ are connected to input $d$.
- **Snippet 2 (Non-Blocking `<=`):** Evaluates concurrently. $b$ gets the *previous* clock cycle value of $a$ while $a$ gets $d$.
  - *Synthesized Hardware:* A **2-stage Shift Register** (two D Flip-Flops in series $d \to Q_a \to Q_b$). $\blacksquare$

---

### Section C: Design & Synthesis Challenge Problems (5 Advanced Problems)

#### Challenge C1: Synchronous Arbitrary Sequence Counter with Auto-Recovery
**Design Task:** Synthesize a 3-bit synchronous counter that continuously cycles through prime numbers: $2 \to 3 \to 5 \to 7 \to 2$ using JK Flip-Flops. The counter must be **self-correcting** such that if it enters any unused state ($0, 1, 4, 6$), it automatically transitions to state $2$ ($010_2$) on the next clock edge.

**Solution Step-by-Step:**
1. **Complete State Transition Table (including unused recovery):**

| Current State $Q_2 Q_1 Q_0$ | Next State $Q_2^+ Q_1^+ Q_0^+$ | $J_2 K_2$ | $J_1 K_1$ | $J_0 K_0$ |
|---|---|---|---|---|
| **0 1 0 (2)** | 0 1 1 (3) | 0 X | X 0 | 1 X |
| **0 1 1 (3)** | 1 0 1 (5) | 1 X | X 1 | X 0 |
| **1 0 1 (5)** | 1 1 1 (7) | X 0 | 1 X | X 0 |
| **1 1 1 (7)** | 0 1 0 (2) | X 1 | X 0 | X 1 |
| *0 0 0 (Unused)* | 0 1 0 (2) | 0 X | 1 X | 0 X |
| *0 0 1 (Unused)* | 0 1 0 (2) | 0 X | 1 X | X 1 |
| *1 0 0 (Unused)* | 0 1 0 (2) | X 1 | 1 X | 0 X |
| *1 1 0 (Unused)* | 0 1 0 (2) | X 0 | X 0 | 0 X |

2. **K-Map Optimization for Excitation Inputs:**
   - **$J_2$:** Minterms 3 (val 1), 5 (val X), 7 (val X). $\Rightarrow \mathbf{J_2 = Q_1 Q_0}$.
   - **$K_2$:** Minterms 4 (val 1), 7 (val 1). $\Rightarrow \mathbf{K_2 = \bar{Q}_1 \bar{Q}_0 + Q_1 Q_0 = Q_1 \odot Q_0}$.
   - **$J_1$:** Minterms 0,1,4 (val 1), 5 (val 1). $\Rightarrow \mathbf{J_1 = 1}$ (Tied to HIGH!).
   - **$K_1$:** Minterms 3 (val 1). $\Rightarrow \mathbf{K_1 = Q_2 Q_0}$.
   - **$J_0$:** Minterms 2 (val 1). $\Rightarrow \mathbf{J_0 = \bar{Q}_2 Q_1}$.
   - **$K_0$:** Minterms 1 (val 1), 7 (val 1). $\Rightarrow \mathbf{K_0 = \bar{Q}_2 + Q_2 Q_1 = \bar{Q}_2 + Q_1}$.

3. **Verification of Recovery:**
   - From $000 \to J_1=1, J_0=0, J_2=0 \Rightarrow Q_{next} = 010$ (State 2!).
   - Self-correction is fully guaranteed. $\blacksquare$

---

#### Challenge C2: Glitch-Free Traffic Light Controller FSM Synthesis
**Design Task:** Synthesize a Moore FSM for a traffic light controller at a pedestrian crossing:
- Inputs: Sensor $C$ ($1 =$ Car waiting, $0 =$ No car).
- States:
  - $S_0$ (Highway GREEN, Pedestrian RED) - Minimum 3 clock cycles.
  - $S_1$ (Highway YELLOW, Pedestrian RED) - 1 clock cycle.
  - $S_2$ (Highway RED, Pedestrian GREEN) - 2 clock cycles.
Draw state diagram and write synthesizable behavioral Verilog HDL code.

**Solution:**

```verilog
module traffic_light_fsm (
    input  wire clk,
    input  wire rst_n,
    input  wire car_sensor,
    output reg  h_green,
    output reg  h_yellow,
    output reg  h_red,
    output reg  p_green,
    output reg  p_red
);
    typedef enum logic [2:0] {
        HG_0 = 3'b000,
        HG_1 = 3'b001,
        HG_2 = 3'b010,
        HY   = 3'b011,
        PG_0 = 3'b100,
        PG_1 = 3'b101
    } state_t;

    state_t state, next_state;

    // State Register
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n)
            state <= HG_0;
        else
            state <= next_state;
    end

    // Next State Logic
    always @(*) begin
        case (state)
            HG_0: next_state = HG_1;
            HG_1: next_state = HG_2;
            HG_2: next_state = (car_sensor) ? HY : HG_2;
            HY:   next_state = PG_0;
            PG_0: next_state = PG_1;
            PG_1: next_state = HG_0;
            default: next_state = HG_0;
        endcase
    end

    // Registered Glitch-Free Moore Output Logic
    always @(*) begin
        // Default Outputs
        h_green = 0; h_yellow = 0; h_red = 0;
        p_green = 0; p_red = 0;

        case (state)
            HG_0, HG_1, HG_2: begin
                h_green = 1;
                p_red   = 1;
            end
            HY: begin
                h_yellow = 1;
                p_red    = 1;
            end
            PG_0, PG_1: begin
                h_red   = 1;
                p_green = 1;
            end
        endcase
    end
endmodule
```
$\blacksquare$

---

#### Challenge C3: High-Speed 8-Bit Carry Select Adder Architecture
**Design Task:** To overcome ripple carry delay without the extreme fan-in gate complexity of an 8-bit CLA, design an **8-Bit Carry Select Adder** using two 4-bit block modules and a 2:1 MUX. Derivate total critical path gate delay.

**Solution:**
1. **Architecture Concept:**
   - Low 4 bits ($A[3:0], B[3:0]$) are calculated using a standard 4-bit CLA, producing $Sum[3:0]$ and $C_4$.
   - High 4 bits ($A[7:4], B[7:4]$) are calculated **dually in parallel**:
     - Block 1 assumes Carry In $C_4 = 0 \to$ computes $Sum_0[7:4]$ and $C_{8,0}$.
     - Block 2 assumes Carry In $C_4 = 1 \to$ computes $Sum_1[7:4]$ and $C_{8,1}$.
   - Output Carry $C_4$ from low block acts as MUX select line to instantly choose between $Sum_0$ vs $Sum_1$ and $C_{8,0}$ vs $C_{8,1}$.

2. **Delay Calculation ($t_g = 1.0\text{ ns}$):**
   - Low 4-bit CLA delay to produce $C_4$: $t_{C4} = 3 t_g = 3.0\text{ ns}$.
   - Parallel High blocks compute $Sum_0, Sum_1$ in $4 t_g = 4.0\text{ ns}$ simultaneously with low block!
   - 2:1 MUX selection delay: $t_{mux} = 2 t_g = 2.0\text{ ns}$.
   - **Total 8-bit Carry Select Delay:** $t_{\text{total}} = \max(t_{C4}, t_{\text{high_blocks}}) + t_{mux} = 4.0\text{ ns} + 2.0\text{ ns} = \mathbf{6.0\text{ ns}}$.
   *(Compare with 8-bit Ripple Carry Delay = $16 t_g = 16.0\text{ ns}$!).* $\blacksquare$

---

#### Challenge C4: Asynchronous FIFO Pointers & Gray Code Synchronization
**Design Task:** Explain why Gray code read/write pointers are strictly mandatory in multi-bit asynchronous FIFO buffers crossing independent clock domains ($CLK_W \neq CLK_R$).

**Solution:**
1. **Problem with Binary Pointers:**
   If binary pointers were used (e.g., pointer transitioning from $7 \to 8$, binary $0111 \to 1000$), all 4 bits flip simultaneously.
   When sampled by the destination clock domain via synchronizer flip-flops, slight clock skew will cause bits to be sampled at different clock edges. The synchronizers could register invalid intermediate pointer states (e.g., $1111_2 = 15_{10}$), causing false "FIFO Full" or "FIFO Empty" flags and catastrophic data corruption!

2. **Gray Code Solution:**
   By encoding pointers in Gray code ($0100 \to 1100$), exactly **one bit** changes per increment. If a clock domain crossing samples during a transition, the destination synchronizer can only sample either the *old pointer value* or the *new pointer value*. It can **never** observe a random false intermediate value. $\blacksquare$

---

#### Challenge C5: Complete Verilog Testbench for SAR ADC Logic Model
**Design Task:** Write a synthesizable behavioral Verilog model for an 8-bit Successive Approximation Register (SAR) logic block.

**Solution:**

```verilog
module sar_logic_8bit (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       start,
    input  wire       comp_out, // 1 if V_in > V_dac, 0 otherwise
    output reg  [7:0] dac_digital,
    output reg        conversion_done
);
    typedef enum logic [1:0] {
        IDLE = 2'b00,
        SAMPLE = 2'b01,
        APPROX = 2'b10,
        DONE   = 2'b11
    } state_t;

    state_t state;
    reg [2:0] bit_index;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            state           <= IDLE;
            dac_digital     <= 8'b0;
            conversion_done <= 1'b0;
            bit_index       <= 3'd7;
        end else begin
            case (state)
                IDLE: begin
                    conversion_done <= 1'b0;
                    if (start) begin
                        state       <= SAMPLE;
                        dac_digital <= 8'b1000_0000; // Set MSB
                        bit_index   <= 3'd7;
                    end
                end

                SAMPLE: begin
                    state <= APPROX;
                end

                APPROX: begin
                    // Keep bit set if comparator is HIGH, else clear it
                    if (!comp_out)
                        dac_digital[bit_index] <= 1'b0;

                    if (bit_index > 0) begin
                        bit_index <= bit_index - 1'b1;
                        dac_digital[bit_index - 1'b1] <= 1'b1; // Trial set next bit
                    end else begin
                        state <= DONE;
                    end
                end

                DONE: begin
                    conversion_done <= 1'b1;
                    if (!start)
                        state <= IDLE;
                end
            endcase
        end
    end
endmodule
```
$\blacksquare$
