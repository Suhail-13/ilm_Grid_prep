# Physics Unit 12 Summary — Unit 12: Current Electricity

Subject: Physics · Unit 12 (P12) · Day 30 · Weightage: High (50 PYQs) · Try These: 90 · Est Recall: 24 min

• Core Concepts & Definitions:
Topic 12.1 — Electric Current, Drift Velocity, Mobility, and Relation with Current
Inside a copper wire sitting on a table, billions of free electrons are zipping around randomly in all directions at huge speeds (∼ 10^5 m/s), like bees inside a hive—so their average movement is zero.
Electric Current (I):
Rate of flow of electric charge through any cross-section of a conductor:

Topic 12.2 — Ohm's Law, Resistance, V-I Characteristics, Electrical Energy & Power, Resistivity & Conductivity
Think of a water pipe: the water pressure is Voltage (V), the water flow rate is Current (I), and the narrowness/roughness of the pipe is Resistance (R).
Ohm's Law & Resistance (R):
At constant physical conditions (temperature, strain), V ∝ I ⇒ V = I R.

Topic 12.3 — Carbon Resistors, Colour Code, Series & Parallel Combinations, and Temperature Dependence of Resistance
Open any radio or circuit board and you will see tiny striped cylinders—those are Carbon Resistors.
Carbon Resistor Colour Code:
Memory Mnemonic: B B R O Y of Great Britain has a Very Good Wife:

Topic 12.4 — Internal Resistance of a Cell, EMF, Terminal Potential Difference, and Combination of Cells
A new 1.5 V AA battery reads 1.5 V when nothing is connected to it (EMF, E).
EMF (E), Terminal Voltage (V), and Internal Resistance (r):
Discharging a cell (normal use): V = E - I r, where I = (E)/(R + r).

Topic 12.5 — Kirchhoff's Laws, Wheatstone Bridge, and Metre Bridge
Complex electrical networks with multiple batteries and loops cannot be solved by simple series-parallel rules.
Kirchhoff's First Law (Junction Rule / KCL):
The algebraic sum of currents meeting at any junction is zero: ∑ I = 0 (i.e., ∑ I_in = ∑ I_out).

Topic 12.6 — Potentiometer—Principle and Applications
Why do scientists prefer a Potentiometer over a normal voltmeter to measure the exact emf of a battery?
Principle of a Potentiometer:
When a constant current I flows through a uniform wire of length L and resistance R_w, the potential drop across any length l of the wire is directly proportional to its length l:

• Key Formulas & Conditions:
Electric current: I = (dq)/(dt) = n e A v_d
Drift velocity: v_d = (e E τ)/(m) = (e V τ)/(m l)
Ohm's law: V = I R
Resistance: R = ρ (l)/(A)
Series: R_s = R_1 + R_2 + …
Parallel: (1)/(R_p) = (1)/(R_1) + (1)/(R_2) + …
Discharging: V = E - I r
Charging: V = E + I r
Balanced Wheatstone bridge: (P)/(Q) = (R)/(S)
Metre bridge: (R_1)/(R_2) = (l)/(100 - l)

• Common Mistakes / Exam Traps:
Trap 1: Thinking that doubling the diameter of a wire connected to a constant voltage V changes the drift velocity v_d. Correction: Since v_d = (e V τ)/(m l) does not contain A or d, v_d does NOT change! (Only if current I is kept constant does v_d ∝ 1/A.)
Trap 1: Thinking that stretching a wire to double its length only doubles its resistance! Correction: Stretching also halves its cross-sectional area, so R ∝ l^2 becomes 4 times!
Trap 1: Confusing R_s = n r and R_p = r/n for n identical resistors. Remember: (R_series)/(R_parallel) = n^2!
Trap 1: Thinking V is always less than E. Correction: During charging, V = E + Ir > E!
Trap 1: Forgetting which conservation law corresponds to which Kirchhoff's law! Correction: 1st Law (Junction) = Conservation of Charge; 2nd Law (Loop) = Conservation of Energy.
Trap 1: Forgetting that the driver cell's voltage across the wire MUST be greater than the unknown emf being measured—otherwise a balance point will NEVER be found!

• Quick Shortcuts:
Variable Current Charge Shortcut: If I(t) is given as a polynomial in t, integrate q = ∫_t_1^t_2 I(t) dt to get charge, then divide by e = 1.6 × 10^-19 C to get the number of electrons!
Small Stretch Percentage: If a wire is stretched by a small percentage x% (e.g., 0.2%), since R ∝ l^2, resistance increases by 2x% (0.4%)!
Tetrahedron of 6 Equal Resistors (r): Equivalent resistance between ANY two corners is always r/2 (by symmetry, the opposite edge carries zero current!).
Zero Terminal PD Shortcut (AMUEEE 2020 & 2021 Repeat!): Two cells of equal emf E and internal resistances r_1, r_2 (r_1 > r_2) in series with R: PD across first cell is zero when:
Nodal Analysis Shortcut: For two-battery circuits with a middle resistor R_m (like V_1, R_1 on left and V_2, R_2 on right), find the node voltage V directly:
Series Resistance in Primary Circuit: If driver emf is E, wire resistance is R_w, and desired total voltage across the wire is V_w:
