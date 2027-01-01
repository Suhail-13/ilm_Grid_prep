# Unit 12: Current Electricity (Sequence 12 of 20 — Official Unit 12)

> **Prerequisite Note:** Review **Unit 11: Electrostatics** (potential difference, electric field $\vec E$, conductors, and Ohm's-law boundary conditions). Note: **Potentiometer** and **resistor colour coding** are excluded from the official JEE Main 2027 syllabus, so this unit covers strictly in-syllabus concepts and verified PYQs.

## Complete List of JEE Main Topics in Unit 12

- Electric current, drift velocity, mobility, and their relation with electric current; Ohm's law and electrical resistance.
- $V$-$I$ characteristics of ohmic and non-ohmic conductors; electrical energy and power; electrical resistivity and conductivity; temperature dependence of resistance.
- Series and parallel combinations of resistors; symmetry reductions; Kirchhoff's laws (KCL and KVL); Wheatstone bridge.
- Internal resistance, potential difference, and EMF of a cell; combination of cells in series and parallel; maximum power transfer.
- Metre bridge; galvanometer conversion to ammeter and voltmeter (shunt and series multiplier) and voltmeter loading error.

---

## Topic 12.1: Electric Current, Drift Velocity, Mobility & Ohm's Law

### Full Detailed Explanation

#### Everyday Intuition

Picture a crowded hallway full of students randomly bumping around in every direction at high speed—zero net movement toward the exit! Now ring a fire bell (switch on an electric field $\vec E$): everyone keeps bumping around rapidly, yet slowly **drifts** together toward the door at a steady snail's pace! Inside a copper wire, free electrons race randomly at $\sim 10^5\text{ m/s}$, yet when connected to a battery, they **drift** along the wire at less than $1\text{ mm/s}$! Even so, because there are $\sim 10^{28}$ electrons per cubic metre, that tiny drift produces a hefty electric current instantly.

#### Step-by-Step Concept Mechanism

1. **Electric Current ($I$) & Current Density ($\vec J$):**
   - Average and instantaneous current: $I_{\text{avg}} = \frac{\Delta q}{\Delta t}$, $I(t) = \frac{dq}{dt}$.
   - Total charge flowing from $t_1$ to $t_2$: $q = \int_{t_1}^{t_2} I(t)\,dt = n e$ (where $n$ is number of electrons).
   - **Scalar alert:** Even though current carries an arrow on circuit diagrams, current is a **scalar** (it adds algebraically at junctions, NOT as vectors!).
   - **Current density:** $\vec J = \frac{I}{A}\hat n$ (a true **vector**, unit $\text{A/m}^2$).

2. **Drift Velocity ($v_d$), Relaxation Time ($\tau$) & Mobility ($\mu$):**
   - Between collisions with fixed lattice ions, an electron accelerates under $\vec F = -e\vec E$ for average time $\tau$ (relaxation time):
     $$\vec v_d = -\frac{e\vec E}{m}\tau \quad (\text{direction: opposite to } \vec E, \text{ from lower } V \text{ to higher } V!)$$
   - Note: Electrons do *not* move in straight lines—between collisions they follow **curved (parabolic) paths** drifting from lower potential to higher potential!
   - **Link between $I$ and $v_d$:** In time $dt$, electrons within distance $v_d\,dt$ cross area $A$:
     $$I = n e A v_d \implies J = n e v_d$$
     where $n$ is free electron number density ($\text{m}^{-3}$).
   - **Mobility ($\mu$):** Drift speed per unit electric field:
     $$\mu = \frac{|v_d|}{E} = \frac{e\tau}{m} \qquad (\text{Unit: m}^2\text{ V}^{-1}\text{ s}^{-1})$$

3. **Microscopic Ohm's Law, Conductivity & Resistivity:**
   - Combining $J = nev_d$ with $v_d = \mu E$:
     $$J = (n e \mu) E = \sigma E \implies \sigma = n e \mu = \frac{ne^2\tau}{m}, \qquad \rho = \frac{1}{\sigma} = \frac{1}{ne\mu} = \frac{m}{ne^2\tau}$$
   - Multiplying by $L/A$ gives macroscopic **Ohm's Law**: $V = IR$, where $R = \frac{\rho L}{A}$.

4. **Ohmic vs Non-Ohmic Conductors:**
   - **Ohmic** (metals at constant $T$): $V$-$I$ graph is a straight line through the origin ($R = V/I = \text{slope}$ when $V$ is on $y$-axis, or $1/\text{slope}$ when $I$ is on $y$-axis!).
   - **Non-ohmic** (p-n diodes, filament bulbs, thermistors, gases): curved $V$-$I$ graph; $R$ depends on operating voltage/current.

5. **Potential vs Potential Difference:**
   - Absolute voltage at a single isolated point is defined only up to an arbitrary reference ($V = 0$ at $\infty$ or ground); only **potential difference** (voltage difference) is physically measurable with a voltmeter.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr121" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr121b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Electron Drift in a Conductor &amp; Ohmic vs Non-Ohmic V-I Curves</text>
  <!-- Left: Conductor cylinder -->
  <rect x="44" y="88" width="268" height="84" rx="10" fill="#2563EB" fill-opacity="0.08" stroke="currentColor" stroke-width="2"/>
  <text x="36" y="134" text-anchor="end" font-size="11" font-weight="bold" fill="#DC2626">+</text>
  <text x="320" y="134" text-anchor="start" font-size="12" font-weight="bold" fill="#2563EB">-</text>
  <!-- Electric field -->
  <line x1="88" y1="68" x2="268" y2="68" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr121)"/>
  <text x="178" y="60" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">E &amp; Conventional I (High V → Low V)</text>
  <!-- Zig-zag parabolic drift path -->
  <path d="M 272 128 Q 252 104 238 136 Q 222 162 202 120 Q 186 98 166 138 Q 148 158 128 118 Q 112 96 86 130" fill="none" stroke="#B8860B" stroke-width="1.8" stroke-dasharray="4 2"/>
  <circle cx="86" cy="130" r="6" fill="#2563EB"/>
  <text x="86" y="133" text-anchor="middle" font-size="8" font-weight="bold" fill="#FFFFFF">e⁻</text>
  <!-- Drift arrow -->
  <line x1="252" y1="190" x2="104" y2="190" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr121b)"/>
  <text x="178" y="206" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Drift v_d = eEτ / m (Low V → High V)</text>
  <text x="178" y="226" text-anchor="middle" font-size="9" fill="#64748B">I = neAv_d | μ = v_d/E | ρ = 1/(neμ)</text>
  <!-- Divider -->
  <line x1="346" y1="36" x2="346" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: V-I curves -->
  <text x="492" y="46" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">OHMIC vs NON-OHMIC</text>
  <line x1="388" y1="194" x2="388" y2="64" stroke="currentColor" stroke-width="1.5"/>
  <line x1="388" y1="194" x2="604" y2="194" stroke="currentColor" stroke-width="1.5"/>
  <text x="380" y="70" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">I</text>
  <text x="604" y="210" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">V</text>
  <line x1="388" y1="194" x2="578" y2="82" stroke="#0F9D58" stroke-width="2.4"/>
  <text x="530" y="96" font-size="9" font-weight="bold" fill="#0F9D58">Ohmic (slope = 1/R)</text>
  <path d="M 388 194 Q 492 190 546 68" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="556" y="76" font-size="9" font-weight="bold" fill="#DC2626">Diode</text>
  <path d="M 388 194 Q 455 110 594 148" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="3 2"/>
  <text x="580" y="164" text-anchor="end" font-size="8" fill="#2563EB">Bulb (heats up)</text>
  <text x="492" y="226" text-anchor="middle" font-size="9" fill="#64748B">J = σE | Check which axis is V vs I!</text>
</svg>

#### Formulas, Symbols & Conditions

- **Current & charge:** $I = \frac{dq}{dt}$, $q = \int_{t_1}^{t_2} I\,dt$, $I = \frac{ne}{t}$ ($e = 1.6\times 10^{-19}\text{ C}$).
- **Drift velocity & mobility:** $v_d = \frac{I}{neA} = \mu E = \frac{eE\tau}{m}$; $\mu = \frac{e\tau}{m}$.
- **Microscopic Ohm's law:** $J = \sigma E$, $\sigma = ne\mu = \frac{ne^2\tau}{m}$, $\rho = \frac{1}{\sigma} = \frac{1}{ne\mu}$.
- **Note on non-uniform wire:** Current $I$ stays constant everywhere along a wire in series, so $v_d \propto \frac{1}{A}$ and $E = \rho J \propto \frac{1}{A}$!

#### Common Mistakes & Traps

- **Saying electrons drift from high to low potential:** Wrong! Electrons are *negatively* charged, so they drift from **lower potential to higher potential** (opposite to conventional current and $\vec E$).
- **Converting $\text{mm}^2$ wrongly:** $1\text{ mm}^2 = (10^{-3}\text{ m})^2 = 10^{-6}\text{ m}^2$ (NOT $10^{-3}\text{ m}^2$!).
- **Integrating $I(t)$ from $0$ instead of $t_1$:** Always evaluate $\left[q(t)\right]_{t_1}^{t_2} = q(t_2) - q(t_1)$!
- **Forgetting $R = 1/\text{slope}$ on an $I$-$V$ graph:** On $I$ ($y$-axis) vs $V$ ($x$-axis), slope $= 1/R$; on $V$ ($y$-axis) vs $I$ ($x$-axis), slope $= R$!

#### JEE Main Speed Shortcuts

- **Electron count per second:** $1\text{ A} = 6.25\times 10^{18}\text{ electrons/s}$! (So $0.5\text{ A} = 3.125\times 10^{18} = 31.25\times 10^{17}\text{ electrons/s}$ in one second!)
- **Fast mobility formula:** $\mu = \frac{I L}{n e A V}$ (no need to compute $R$ and $\rho$ separately unless convenient!).
- **Drift velocity check:** Typical copper wires carry $v_d \sim 10^{-5}$ to $10^{-3}\text{ m/s}$—if you get $10^5\text{ m/s}$, check your power of $10$!

### Solved Examples (Topic 12.1)

#### Example 1 (Class 10 Foundation — Electrons Flowing Per Second)
A steady current of $3.2\text{ A}$ passes through a resistor for $10\text{ s}$. Find total charge and number of electrons crossing a section.

- **Solution:**
  1. $q = It = 3.2 \times 10 = 32\text{ C}$.
  2. $n = \frac{q}{e} = \frac{32}{1.6\times 10^{-19}} = 2\times 10^{20}$ electrons.

#### Example 2 (Concept Check — Drift Speed in Copper)
Copper has $n = 8\times 10^{28}\text{ m}^{-3}$ and cross-section $A = 2\times 10^{-6}\text{ m}^2$, carrying $I = 2\text{ A}$. Find $v_d$.

- **Solution:**
  1. $v_d = \frac{I}{neA} = \frac{2}{(8\times 10^{28})(1.6\times 10^{-19})(2\times 10^{-6})} = \frac{2}{2.56\times 10^4} = 7.81\times 10^{-5}\text{ m/s}$.

#### Example 3 (Intermediate — Variable Current Integration)
Current in a wire varies as $I(t) = 2 + 6t\text{ A}$. Find charge crossing from $t = 2\text{ s}$ to $t = 4\text{ s}$.

- **Solution:**
  1. $q = \int_2^4 (2 + 6t)\,dt = [2t + 3t^2]_2^4 = (8 + 48) - (4 + 12) = 56 - 16 = 40\text{ C}$.

#### Example 4 (JEE Main Level — Mobility from Wire Dimensions)
A $2\text{ m}$ cylindrical wire of area $0.2\text{ mm}^2$ carries $1.6\text{ A}$ across $2\text{ V}$. Given $n = 5\times 10^{28}\text{ m}^{-3}$, find electron mobility $\mu$.

- **Solution:**
  1. $A = 0.2\times 10^{-6}\text{ m}^2$.
  2. Shortcut: $\mu = \frac{IL}{neAV} = \frac{1.6 \times 2}{(5\times 10^{28})(1.6\times 10^{-19})(0.2\times 10^{-6})(2)} = \frac{1}{10^3} = 10^{-3}\text{ m}^2\text{ V}^{-1}\text{ s}^{-1}$.

#### Example 5 (JEE Main Level — Non-Uniform Tapered Wire)
A conical metallic rod has end radii $r$ and $2r$ connected across a battery. Compare (a) current $I$, (b) current density $J$, (c) drift speed $v_d$, and (d) electric field $E$ at the two ends.

- **Solution:**
  1. Charge conservation (series): $I_1 / I_2 = 1 : 1$.
  2. Areas satisfy $A_1 / A_2 = r^2 / (2r)^2 = 1 : 4$.
  3. Since $J = I/A$, $v_d = J/(ne)$, and $E = \rho J$, all three scale as $1/A$: $J_1/J_2 = v_{d1}/v_{d2} = E_1/E_2 = 4 : 1$.

### Try These (Topic 12.1)

1. **[Conceptual]** In a metallic conductor under an applied electric field, free electrons:
a) Drift from higher potential to lower potential
b) Move in straight lines at constant speed
c) Drift in curved paths between collisions from lower potential to higher potential
d) Remain stationary while protons flow

2. **[Conceptual]** The SI unit of electron mobility $\mu$ is:
a) $\text{m}^2\text{ V}^{-1}\text{ s}^{-1}$
b) $\text{V m}^{-1}\text{ s}^{-1}$
c) $\text{A/m}^2$
d) $\Omega\cdot\text{m}$

3. **[Conceptual]** A current of $1\text{ A}$ passes through a wire. Roughly how many electrons pass a cross-section each second?
a) $1.6\times 10^{19}$
b) $6.25\times 10^{18}$
c) $6.25\times 10^{19}$
d) $1.6\times 10^{18}$

4. **[Conceptual]** If free electron density is $n$, area is $A$, and drift speed is $v_d$, the electric current is:
a) $nev_d/A$
b) $neAv_d$
c) $neA/v_d$
d) $eAv_d/n$

5. **[Conceptual]** A wire carries constant current $I$ across a narrow neck of radius $r/2$ joined to a thick section of radius $r$. The ratio of drift speed in the narrow neck to the thick section is:
a) $1 : 4$
b) $1 : 2$
c) $2 : 1$
d) $4 : 1$

6. **[Conceptual]** Which equation expresses Ohm's law in **microscopic** vector form?
a) $V = IR$
b) $\vec J = \sigma\vec E$
c) $P = I^2 R$
d) $R = \rho L/A$

7. **[Conceptual]** When the temperature of a pure metal rises, its average relaxation time $\tau$ between electron collisions:
a) Increases
b) Decreases
c) Stays unchanged
d) Becomes infinite

8. **[Conceptual]** On a graph with voltage $V$ on the $x$-axis and current $I$ on the $y$-axis for an ohmic resistor, the slope equals:
a) $R$
b) $1/R$
c) $R^2$
d) $\rho$

9. **[Conceptual]** A current $I = 2\text{ A}$ flows through a wire of area $25\text{ mm}^2$ with $n = 2\times 10^{28}\text{ m}^{-3}$. The drift speed is:
a) $25\times 10^{-6}\text{ m/s}$
b) $12.5\times 10^{-6}\text{ m/s}$
c) $50\times 10^{-6}\text{ m/s}$
d) $5\times 10^{-6}\text{ m/s}$

10. **[Conceptual]** Which of the following is a **vector** quantity?
a) Electric current ($I$)
b) Current density ($\vec J$)
c) Electrical resistance ($R$)
d) Electric potential ($V$)

11. **[JEE Main 2026 Jan — 22 January Shift 2]** A cylindrical conductor of length $2\text{ m}$ and area of cross-section $0.2\text{ mm}^2$ carries $1.6\text{ A}$ when its ends are connected to a $2\text{ V}$ battery. Mobility of electrons is $\alpha\times 10^{-3}\text{ m}^2\text{ V}^{-1}\text{ s}^{-1}$ ($n = 5\times 10^{28}\text{/m}^3, e = 1.6\times 10^{-19}\text{ C}$). The value of $\alpha$ is:
a) $1$
b) $2$
c) $4$
d) $5$

12. **[JEE Main 2025 Apr]** Current passing through a wire as a function of time is $I(t) = 0.02t + 0.01\text{ A}$. The charge that flows through the wire from $t = 1\text{ s}$ to $t = 2\text{ s}$ is:
a) $0.06\text{ C}$
b) $0.02\text{ C}$
c) $0.07\text{ C}$
d) $0.04\text{ C}$

13. **[JEE Main 2024 Apr — 06 April Shift 2]** The number of electrons flowing per second in the filament of a $110\text{ W}$ bulb operating at $220\text{ V}$ is ($e = 1.6\times 10^{-19}\text{ C}$):
a) $6.25\times 10^{17}$
b) $1.25\times 10^{19}$
c) $6.25\times 10^{18}$
d) $31.25\times 10^{17}$

14. **[JEE Main 2024 Jan — 01 February Shift 1]** The current in a conductor is expressed as $I = 3t^2 + 4t^3$ (SI units). The amount of electric charge flowing through a section during $t = 1\text{ s}$ to $t = 2\text{ s}$ is:
a) $18\text{ C}$
b) $20\text{ C}$
c) $22\text{ C}$
d) $24\text{ C}$

15. **[JEE Main 2024 Jan — 29 January Shift 1]** The electric current through a wire varies as $I = I_0 + \beta t$, where $I_0 = 20\text{ A}$ and $\beta = 3\text{ A/s}$. The charge crossing a section of the wire in the first $20\text{ s}$ is:
a) $80\text{ C}$
b) $1000\text{ C}$
c) $800\text{ C}$
d) $1600\text{ C}$

### Answer Key (Topic 12.1)

1. c
2. a
3. b
4. b
5. d
6. b
7. b
8. b
9. a
10. b
11. a
12. d
13. d
14. c
15. b

### Step-by-Step Solutions (Topic 12.1)

1. **c:** Negative electrons accelerate opposite to $\vec E$ (from lower $V$ to higher $V$), following parabolic curved segments between random lattice collisions.
2. **a:** $\mu = v_d / E$ gives $(\text{m/s})/(\text{V/m}) = \text{m}^2\text{ V}^{-1}\text{ s}^{-1}$.
3. **b:** $n/t = I/e = 1/(1.6\times 10^{-19}) = 6.25\times 10^{18}\text{ s}^{-1}$.
4. **b:** $I = neAv_d$.
5. **d:** Constant $I$ gives $v_d \propto 1/A \propto 1/r^2$, so $(r / (r/2))^2 = 4 : 1$.
6. **b:** $\vec J = \sigma\vec E$ relates local current density to local electric field.
7. **b:** Stronger thermal vibrations cause more frequent collisions, reducing $\tau$ (and raising resistivity $\rho$).
8. **b:** $I = (1/R)V$, so slope of $I$-$V$ plot is conductance $1/R$.
9. **a:** $v_d = \frac{2}{(2\times 10^{28})(1.6\times 10^{-19})(25\times 10^{-6})} = \frac{2}{8\times 10^4} = 25\times 10^{-6}\text{ m/s}$.
10. **b:** Current density $\vec J = ne\vec v_d$ carries direction, unlike scalar current $I$.
11. **a:** $\mu = \frac{IL}{neAV} = \frac{1.6(2)}{(5\times 10^{28})(1.6\times 10^{-19})(0.2\times 10^{-6})(2)} = 10^{-3}\text{ m}^2\text{ V}^{-1}\text{ s}^{-1} \implies \alpha = 1$.
12. **d:** $q = \int_1^2 (0.02t + 0.01)\,dt = [0.01t^2 + 0.01t]_1^2 = 0.01(4 - 1) + 0.01(2 - 1) = 0.04\text{ C}$.
13. **d:** $I = P/V = 110/220 = 0.5\text{ A}$. $n/t = 0.5/(1.6\times 10^{-19}) = 3.125\times 10^{18} = 31.25\times 10^{17}\text{ s}^{-1}$.
14. **c:** $q = \int_1^2 (3t^2 + 4t^3)\,dt = [t^3 + t^4]_1^2 = (8 + 16) - (1 + 1) = 22\text{ C}$.
15. **b:** $q = \int_0^{20} (20 + 3t)\,dt = [20t + 1.5t^2]_0^{20} = 400 + 600 = 1000\text{ C}$.

---

## Topic 12.2: Resistance, Resistivity, Stretching & Temperature Dependence

### Full Detailed Explanation

#### Everyday Intuition

Think of pushing water through a garden pipe: a **longer** pipe slows water down ($R \propto L$), a **wider** pipe lets water rush easily ($R \propto 1/A$), and rough mud inside the pipe (**resistivity $\rho$**) depends strictly on the material itself—never on how long you cut the pipe! Stretch a rubber tube to double its length while keeping its rubber volume fixed: it gets **twice as long AND half as thick**, making electrical resistance jump **$2 \times 2 = 4$ times**!

#### Step-by-Step Concept Mechanism

1. **Resistance ($R$) vs Resistivity ($\rho$):**
   $$R = \rho\frac{L}{A} \qquad (\rho \text{ in } \Omega\cdot\text{m})$$
   - **Resistivity ($\rho$)** is an intensive **material property** depending *only* on the substance and temperature—cutting, stretching, or doubling the length of a wire **NEVER changes $\rho$**!
   - For a rectangular block ($a \times b \times c$): resistance depends on *which pair of opposite faces* current crosses! Length $L$ is the gap *between* those two faces; area $A$ is the area *of* one face.

2. **Stretching a Wire (Constant Volume $V = AL = \text{const}$):**
   - Multiply numerator and denominator of $R = \rho L/A$ by $L$ or $A$:
     $$R = \frac{\rho L^2}{V} \propto L^2, \qquad R = \frac{\rho V}{A^2} \propto \frac{1}{A^2} \propto \frac{1}{r^4}$$
   - Stretch length by factor $n$ ($L' = nL$) $\implies$ **$R' = n^2 R$**!
   - Halve radius ($r' = r/2$) $\implies$ **$R' = 2^4 R = 16 R$**!
   - **Small percentage stretch ($p\%$):** If $p$ is small ($\le 5\%$), $\frac{\Delta R}{R} \approx 2\frac{\Delta L}{L} = 2p\%$.
   - Same material + same mass ($m = dV \implies V$ same): $\frac{R_1}{R_2} = \left(\frac{L_1}{L_2}\right)^2 = \left(\frac{r_2}{r_1}\right)^4$!

3. **Bending a Uniform Wire into Polygons:**
   - Total wire resistance $R$ divides strictly proportional to side length!
   - **Equilateral triangle** ($R/3$ per side): Across two vertices, $2R/3$ is in parallel with $R/3 \implies R_{\text{eq}} = \frac{(2R/3)(R/3)}{R} = \frac{2}{9}R$.
   - **Square** ($R/4$ per side): Across adjacent corners, $3R/4 \parallel R/4 \implies \frac{3}{16}R$. Across diagonal corners, $R/2 \parallel R/2 \implies \frac{R}{4}$.
   - **Circle** ($R$ total): Across diameter, $R/2 \parallel R/2 \implies \frac{R}{4}$.

4. **Temperature Dependence of Resistance & Resistivity:**
   $$\rho(T) = \rho_0[1 + \alpha(T - T_0)], \qquad R(T) = R_0[1 + \alpha(T - T_0)]$$
   - **Pure metals** (Cu, Al, Pt): $\alpha > 0$ ($\rho$ rises roughly linearly with $T$ at moderate temperatures).
   - **Alloys** (Manganin, Constantan, Nichrome): High $\rho$ and **very small $\alpha \approx 0$** (nearly flat $\rho$-$T$ line!)—ideal for **standard wire-bound resistors** and metre bridges!
   - **Semiconductors** (Si, Ge) & Carbon: **$\alpha < 0$** ($\rho$ falls exponentially as $T$ rises because more charge carriers break free!).

5. **Two-Temperature Shortcut (Zero Algebra!):**
   - Given $R_0$ at $0^\circ\text{C}$, $R_{100}$ at $100^\circ\text{C}$, and $R_t$ at $t^\circ\text{C}$:
     $$t = \frac{R_t - R_0}{R_{100} - R_0} \times 100^\circ\text{C}$$
     (Remember to add $273$ if the question asks for **kelvin**!)

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Wire Stretching (Volume Constant) &amp; Resistivity vs Temperature Curves</text>
  <!-- Left: Stretching -->
  <text x="155" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">CONSTANT VOLUME STRETCH</text>
  <rect x="46" y="76" width="104" height="38" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="2"/>
  <text x="98" y="99" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">L, A, r → R</text>
  <text x="164" y="100" font-size="14" font-weight="bold" fill="#B8860B">⇒</text>
  <rect x="184" y="86" width="118" height="18" rx="3" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="2"/>
  <text x="243" y="79" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">nL, A/n → n²R</text>
  <text x="168" y="142" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">R ∝ L² ∝ 1/A² ∝ 1/r⁴</text>
  <text x="168" y="164" text-anchor="middle" font-size="9" fill="#0F9D58">Double L ⇒ 4R | Halve r ⇒ 16R</text>
  <text x="168" y="186" text-anchor="middle" font-size="9" fill="#64748B">ρ (resistivity) stays UNCHANGED!</text>
  <text x="168" y="212" text-anchor="middle" font-size="9" fill="#B8860B">Polygon bends: Δ=2R/9, □=3R/16, ○=R/4</text>
  <!-- Divider -->
  <line x1="322" y1="36" x2="322" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: rho vs T -->
  <text x="484" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">ρ vs T BEHAVIOUR</text>
  <line x1="366" y1="194" x2="366" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <line x1="366" y1="194" x2="608" y2="194" stroke="currentColor" stroke-width="1.5"/>
  <text x="358" y="68" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">ρ</text>
  <text x="608" y="210" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">T</text>
  <!-- Alloy (flat) -->
  <line x1="366" y1="92" x2="594" y2="86" stroke="#B8860B" stroke-width="2.4"/>
  <text x="530" y="79" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">Alloy (Manganin, α≈0)</text>
  <!-- Metal (rising) -->
  <path d="M 366 184 Q 460 166 594 108" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <text x="546" y="138" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">Metal (α &gt; 0)</text>
  <!-- Semiconductor (falling) -->
  <path d="M 382 108 Q 430 172 594 186" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="515" y="178" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">Semiconductor (α &lt; 0)</text>
  <text x="484" y="227" text-anchor="middle" font-size="9" fill="#64748B">Standard resistors use alloys (flat ρ-T)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Resistance:** $R = \rho\frac{L}{A}$ (SI unit: ohm, $\Omega$).
- **Stretching (fixed volume):** $R_1/R_2 = (L_1/L_2)^2 = (A_2/A_1)^2 = (r_2/r_1)^4$.
- **Temperature law:** $R_t = R_0(1 + \alpha\Delta T)$; $\alpha = \frac{R_2 - R_1}{R_1(T_2 - T_1)}$.
- **Zero-TC series pair:** $R_1\alpha_1 + R_2\alpha_2 = 0$ (e.g., metal + carbon resistor in series!).

#### Common Mistakes & Traps

- **Saying resistivity doubles when wire length doubles:** Never! Only *resistance* $R$ doubles (or quadruples if stretched); *resistivity* $\rho$ depends purely on material and temperature.
- **Confusing "cut into $n$ pieces" with "stretched $n$ times":** Cutting into $n$ equal pieces gives $R/n$ each (parallel combination gives **$R/n^2$**). Stretching $n$ times gives **$n^2 R$**!
- **Using $R \propto 1/r^2$ when stretching:** That only works when $L$ is fixed! When volume is fixed (stretching or same mass), $R \propto 1/r^4$!
- **Forgetting to convert $t(^\circ\text{C})$ to Kelvin:** Check whether the question asks for "$t$ in Celsius" or "$t$ in Kelvin scale"!

#### JEE Main Speed Shortcuts

- **Bent wire ratio:** Triangle edge $= \frac{2}{9}R$, square edge $= \frac{3}{16}R \implies$ ratio $\frac{R_\Delta}{R_\square} = \frac{2/9}{3/16} = \frac{32}{27}$!
- **Thermoelectric efficiency note:** To harvest heat into electricity (low heat leak, high current flow), pick a material with **low thermal conductivity and high electrical conductivity**.
- **Linear $\alpha$ thermometer:** $t = 100\frac{R_t - R_0}{R_{100} - R_0}$ (instant calculation!).

### Solved Examples (Topic 12.2)

#### Example 1 (Class 10 Foundation — Cutting vs Parallel)
A wire of resistance $50\Omega$ is cut into $5$ equal pieces, and all $5$ pieces are joined in parallel. Find the resultant resistance.

- **Solution:**
  1. Each piece has resistance $50/5 = 10\Omega$.
  2. In parallel: $R_{\text{eq}} = \frac{10}{5} = 2\Omega$ (shortcut: $R/n^2 = 50/25 = 2\Omega$).

#### Example 2 (Concept Check — Rectangular Bar Orientation)
A rectangular block measures $1\text{ cm} \times 1\text{ cm} \times 100\text{ cm}$ with $\rho = 3\times 10^{-7}\Omega\cdot\text{m}$. Find resistance between its opposite *rectangular* ($1\times 100\text{ cm}$) faces.

- **Solution:**
  1. Gap between opposite rectangular faces: $L = 1\text{ cm} = 0.01\text{ m}$.
  2. Cross-sectional face area: $A = (1\text{ cm})(100\text{ cm}) = 100\text{ cm}^2 = 0.01\text{ m}^2$.
  3. $R = \rho\frac{L}{A} = 3\times 10^{-7}\times \frac{0.01}{0.01} = 3\times 10^{-7}\Omega$.

#### Example 3 (Intermediate — Stretching Percentage)
A copper wire is stretched so its length increases by $0.5\%$ at constant volume. Find the percentage increase in its resistance.

- **Solution:**
  1. $R \propto L^2 \implies \frac{\Delta R}{R} \approx 2\frac{\Delta L}{L} = 2(0.5\%) = 1.0\%$.

#### Example 4 (JEE Main Level — Temperature of a Toaster Element)
A toaster has $R = 60\Omega$ at $27^\circ\text{C}$ ($\alpha = 2\times 10^{-4}/^\circ\text{C}$). Connected to $220\text{ V}$, steady current is $2.75\text{ A}$. Find its final temperature.

- **Solution:**
  1. Hot resistance: $R_T = \frac{220}{2.75} = 80\Omega$.
  2. $80 = 60[1 + 2\times 10^{-4}(T - 27)] \implies \frac{4}{3} - 1 = \frac{1}{3} = 2\times 10^{-4}(T - 27)$.
  3. $T - 27 = \frac{1}{6\times 10^{-4}} \approx 1667^\circ\text{C} \implies T \approx 1694^\circ\text{C}$.

#### Example 5 (JEE Main Level — Temperature-Independent Series Combination)
A carbon resistor ($R_C = 100\Omega$, $\alpha_C = -5\times 10^{-4}/^\circ\text{C}$) is wired in series with an iron resistor ($\alpha_I = +5\times 10^{-3}/^\circ\text{C}$). What value of $R_I$ keeps total resistance constant with temperature?

- **Solution:**
  1. Require $\Delta R_C + \Delta R_I = 0 \implies R_C\alpha_C + R_I\alpha_I = 0$.
  2. $R_I = -\frac{R_C\alpha_C}{\alpha_I} = \frac{100(5\times 10^{-4})}{5\times 10^{-3}} = 10\Omega$.

### Try These (Topic 12.2)

1. **[Conceptual]** If a uniform wire of length $L$ and resistivity $\rho$ is stretched to length $2L$, its new resistivity is:
a) $\rho/2$
b) $\rho$
c) $2\rho$
d) $4\rho$

2. **[Conceptual]** Which material is best suited for making standard wire-bound resistors?
a) Pure copper (large positive $\alpha$)
b) Silicon (negative $\alpha$)
c) Manganin or Constantan alloy (high $\rho$, nearly zero $\alpha$)
d) Distilled water

3. **[Conceptual]** A uniform wire of resistance $R$ is bent into a closed circle. The resistance between two diametrically opposite points is:
a) $R$
b) $R/2$
c) $R/4$
d) $R/8$

4. **[Conceptual]** For a semiconductor like silicon, as temperature increases, its electrical resistivity:
a) Increases linearly
b) Decreases
c) Stays strictly constant
d) Increases exponentially

5. **[Conceptual]** A wire of resistance $R$ is stretched to $3$ times its original length. Its new resistance is:
a) $3R$
b) $6R$
c) $9R$
d) $R/9$

6. **[Conceptual]** Two wires of the same material have equal lengths and radii in ratio $1 : 2$. Their resistance ratio $R_1 : R_2$ is:
a) $4 : 1$
b) $2 : 1$
c) $1 : 2$
d) $1 : 4$

7. **[Conceptual]** A wire of resistance $R$ is bent into a square. The resistance between two **diagonally opposite** corners is:
a) $R/2$
b) $R/4$
c) $3R/16$
d) $R$

8. **[Conceptual]** If a rectangular slab of sides $1\text{ cm}, 2\text{ cm}, 4\text{ cm}$ is connected across opposite faces, the ratio of maximum resistance to minimum resistance is:
a) $2 : 1$
b) $4 : 1$
c) $8 : 1$
d) $16 : 1$

9. **[Conceptual]** A material meant to harvest heat energy into electrical energy (thermoelectric generator) should ideally possess:
a) High thermal and high electrical conductivity
b) Low thermal and low electrical conductivity
c) High thermal and low electrical conductivity
d) Low thermal and high electrical conductivity

10. **[Conceptual]** Stretching a wire by $1\%$ (keeping volume constant) raises its resistance by approximately:
a) $0.5\%$
b) $1\%$
c) $2\%$
d) $4\%$

11. **[JEE Main 2025 Jan]** A wire of resistance $9\Omega$ is bent to form an equilateral triangle. The equivalent resistance across any two vertices is:
a) $1\Omega$
b) $2\Omega$
c) $3\Omega$
d) $6\Omega$

12. **[JEE Main 2025 Jan]** A wire of resistance $R$ is bent into an equilateral triangle and an identical wire is bent into a square. The ratio of resistance between the two endpoints of an edge of the triangle to that of the square is:
a) $8/9$
b) $27/32$
c) $32/27$
d) $9/8$

13. **[JEE Main 2024 Apr — 04 April Shift 2]** Two wires $A$ and $B$ are made of the same material and have the same mass. Wire $A$ has radius $2.0\text{ mm}$ and wire $B$ has radius $4.0\text{ mm}$. If resistance of $B$ is $2\Omega$, then resistance of $A$ is:
a) $8\Omega$
b) $16\Omega$
c) $32\Omega$
d) $64\Omega$

14. **[JEE Main 2024 Apr — 06 April Shift 1]** A wire of resistance $R$ and radius $r$ is stretched until its radius becomes $r/2$. If the new resistance is $xR$, then $x$ is:
a) $4$
b) $8$
c) $16$
d) $32$

15. **[JEE Main 2024 Apr — 08 April Shift 1]** Resistance of a wire at $0^\circ\text{C}$, $100^\circ\text{C}$, and $t^\circ\text{C}$ is found to be $10\Omega$, $10.2\Omega$, and $10.95\Omega$, respectively. The temperature $t$ in kelvin scale is:
a) $475\text{ K}$
b) $648\text{ K}$
c) $748\text{ K}$
d) $800\text{ K}$

### Answer Key (Topic 12.2)

1. b
2. c
3. c
4. b
5. c
6. a
7. b
8. d
9. d
10. c
11. b
12. c
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 12.2)

1. **b:** Resistivity $\rho$ is a material property unaffected by stretching or dimensions.
2. **c:** Alloys like Manganin/Constantan have nearly flat $\rho$-$T$ curves ($\alpha \approx 0$), keeping precision resistors stable as temperature shifts.
3. **c:** Two semicircular halves ($R/2$ each) lie in parallel: $R_{\text{eq}} = (R/2)/2 = R/4$.
4. **b:** Heating a semiconductor releases more free electrons/holes, decreasing resistivity.
5. **c:** Constant volume gives $R' = n^2 R = 3^2 R = 9R$.
6. **a:** Equal lengths give $R \propto 1/r^2$, so $R_1/R_2 = (2/1)^2 = 4 : 1$.
7. **b:** Across diagonal corners, two halves ($R/2$ each) lie in parallel: $R_{\text{eq}} = R/4$.
8. **d:** $R_{\max}$ uses longest $L = 4$ and smallest $A = 1\times 2$: $R_{\max} \propto 4/2 = 2$. $R_{\min}$ uses shortest $L = 1$ and largest $A = 2\times 4$: $R_{\min} \propto 1/8$. Ratio $= 2 / (1/8) = 16 : 1$.
9. **d:** Good thermoelectric materials trap the temperature gradient (low thermal conductivity) while conducting electricity easily (high electrical conductivity).
10. **c:** $R \propto L^2 \implies \Delta R/R \approx 2(\Delta L/L) = 2\%$.
11. **b:** Each side is $3\Omega$. Across two vertices, $(3+3) = 6\Omega$ lies in parallel with $3\Omega$: $\frac{6\times 3}{6+3} = 2\Omega$.
12. **c:** Triangle edge: $\frac{(2R/3)(R/3)}{R} = \frac{2R}{9}$. Square edge: $\frac{(3R/4)(R/4)}{R} = \frac{3R}{16}$. Ratio $= \frac{2/9}{3/16} = \frac{32}{27}$.
13. **c:** Same material and mass $\implies$ same volume, so $R \propto 1/r^4$. $R_A = 2\times (4/2)^4 = 2\times 16 = 32\Omega$.
14. **c:** Halving radius multiplies $R$ by $2^4 = 16$, so $x = 16$.
15. **c:** $t = \frac{10.95 - 10}{10.2 - 10}\times 100 = \frac{0.95}{0.2}\times 100 = 475^\circ\text{C} = 475 + 273 = 748\text{ K}$.

---

## Topic 12.3: Resistor Networks, Symmetry, Kirchhoff's Laws & Wheatstone Bridge

### Full Detailed Explanation

#### Everyday Intuition

Imagine city traffic flowing down roads: at any roundabout, **cars entering per minute equal cars leaving per minute**—that is **Kirchhoff's Current Law (KCL)**, pure conservation of charge! Drive around any closed city block back to your starting spot and your net change in elevation is **zero**—that is **Kirchhoff's Voltage Law (KVL)**, pure conservation of energy! When a network is symmetric or forms a balanced **Wheatstone bridge**, middle wires carry **zero traffic**, collapsing messy diagrams into instant mental math.

#### Step-by-Step Concept Mechanism

1. **Series & Parallel Combinations:**
   - **Series** (same current $I$): $R_s = R_1 + R_2 + \dots$ (voltage splits directly as $V_i \propto R_i$).
   - **Parallel** (same voltage $V$): $\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$ (current splits inversely as $I_i \propto 1/R_i$; for two resistors, $I_1 = I\frac{R_2}{R_1 + R_2}$).
   - **Extreme ratio for $n$ identical resistors $R$:** $R_{\max} = nR$ (series), $R_{\min} = R/n$ (parallel), so **$R_{\max} / R_{\min} = n^2$**!

2. **Kirchhoff's Laws:**
   - **KCL (Junction Rule — Charge Conservation):** $\sum I_{\text{in}} = \sum I_{\text{out}}$ at any node.
   - **KVL (Loop Rule — Energy Conservation):** $\sum \Delta V = 0$ around any closed loop.
     - Crossing resistor *along* current: $-IR$; *against* current: $+IR$.
     - Crossing battery from $-$ to $+$ terminal: $+E$; from $+$ to $-$: $-E$.
   - **Nodal Analysis Shortcut:** Assign one node as $0\text{ V}$ (ground) and write $\sum \frac{V - V_i}{R_i} = 0$ at unknown junctions!

3. **Balanced Wheatstone Bridge:**
   - Four bridge arms $P, Q, R, S$ with central resistor $G$ between nodes $B$ and $D$:
     $$\text{Balanced when } \frac{P}{Q} = \frac{R}{S} \implies V_B = V_D \implies I_G = 0!$$
   - Remove the middle resistor $G$ completely! Equivalent resistance reduces to $(P + Q) \parallel (R + S)$.
   - **Hidden Wheatstone Bridge (Tetrahedron / Triangular Pyramid):** $6$ equal resistors $r$ joining $4$ vertices form a balanced bridge across ANY edge $AB$: opposite edge $CD$ carries zero current, giving $R_{AB} = r \parallel 2r \parallel 2r = \frac{r}{2}$!

4. **Symmetry & Cube Network Shortcuts (All Resistors = $R$):**
   - **Folding (Mirror) Symmetry:** Symmetric nodes about the input-output line have **equal potential**—merge them together!
   - **Perpendicular Bisector Symmetry:** Nodes lying on the perpendicular bisector midway between input $A$ and output $B$ all sit at $V/2$—remove zero-current wires between them!
   - **3D Wire Cube** (12 identical edges of resistance $R$):
     - Across **body diagonal**: $R_{\text{eq}} = \frac{5}{6}R$.
     - Across **face diagonal**: $R_{\text{eq}} = \frac{3}{4}R$.
     - Across **adjacent edge**: $R_{\text{eq}} = \frac{7}{12}R$.
   - **Regular Hexagon + 6 Radii to Center** (all 12 wires $= r$): Across opposite corners, $R_{\text{eq}} = \frac{4}{5}r$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr123" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Balanced Wheatstone Bridge &amp; High-Yield Symmetry Networks</text>
  <!-- Left: Wheatstone Bridge -->
  <text x="160" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">WHEATSTONE BRIDGE</text>
  <polygon points="56,126 160,64 264,126 160,188" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <line x1="160" y1="64" x2="160" y2="188" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 3"/>
  <circle cx="56" cy="126" r="4" fill="#2563EB"/>
  <circle cx="264" cy="126" r="4" fill="#2563EB"/>
  <circle cx="160" cy="64" r="4" fill="#B8860B"/>
  <circle cx="160" cy="188" r="4" fill="#B8860B"/>
  <text x="44" y="130" text-anchor="end" font-size="10" font-weight="bold" fill="#2563EB">A</text>
  <text x="276" y="130" text-anchor="start" font-size="10" font-weight="bold" fill="#2563EB">C</text>
  <text x="160" y="57" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">B</text>
  <text x="160" y="203" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">D</text>
  <text x="98" y="88" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="218" y="88" font-size="11" font-weight="bold" fill="currentColor">Q</text>
  <text x="98" y="172" font-size="11" font-weight="bold" fill="currentColor">R</text>
  <text x="218" y="172" font-size="11" font-weight="bold" fill="currentColor">S</text>
  <rect x="148" y="114" width="24" height="24" rx="12" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.8"/>
  <text x="160" y="130" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">G</text>
  <text x="160" y="224" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">P/Q = R/S ⇒ V_B = V_D ⇒ I_G = 0</text>
  <!-- Divider -->
  <line x1="312" y1="36" x2="312" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Cube & Tetrahedron Summary -->
  <text x="476" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">SYMMETRY SHORTCUTS (EACH = r)</text>
  <!-- Tetrahedron -->
  <polygon points="360,152 414,72 468,152" fill="none" stroke="#2563EB" stroke-width="2"/>
  <line x1="360" y1="152" x2="414" y2="128" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="468" y1="152" x2="414" y2="128" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="414" y1="72" x2="414" y2="128" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4 3"/>
  <text x="352" y="158" text-anchor="end" font-size="9" font-weight="bold" fill="currentColor">A</text>
  <text x="476" y="158" text-anchor="start" font-size="9" font-weight="bold" fill="currentColor">B</text>
  <text x="414" y="176" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">Tetrahedron (6 edges):</text>
  <text x="414" y="191" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">R_AB = r / 2</text>
  <!-- Cube shortcuts box -->
  <rect x="492" y="66" width="132" height="128" rx="6" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="558" y="88" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">12-Edge Cube:</text>
  <text x="558" y="112" text-anchor="middle" font-size="10" fill="currentColor">Body diag = 5r / 6</text>
  <text x="558" y="134" text-anchor="middle" font-size="10" fill="currentColor">Face diag = 3r / 4</text>
  <text x="558" y="156" text-anchor="middle" font-size="10" fill="currentColor">One edge = 7r / 12</text>
  <text x="558" y="180" text-anchor="middle" font-size="9" fill="#0F9D58">Hex+6 radii = 4r/5</text>
  <text x="476" y="224" text-anchor="middle" font-size="9" fill="#64748B">KCL: Charge conserved | KVL: Energy conserved</text>
</svg>

#### Formulas, Symbols & Conditions

- **Series / Parallel:** $R_s = \sum R_i$; $\frac{1}{R_p} = \sum \frac{1}{R_i}$.
- **KCL:** $\sum I_{\text{in}} = \sum I_{\text{out}}$. **KVL:** $\sum \Delta V_{\text{loop}} = 0$.
- **Balanced Wheatstone Bridge:** $\frac{P}{Q} = \frac{R}{S} \implies I_G = 0$, $R_{\text{eq}} = \frac{(P+Q)(R+S)}{P+Q+R+S}$.
- **Equal-edge shortcuts (each edge $= r$):** Cube body $= \frac{5}{6}r$, face $= \frac{3}{4}r$, edge $= \frac{7}{12}r$; Tetrahedron $= \frac{1}{2}r$; Hexagon + 6 radii (opposite corners) $= \frac{4}{5}r$.

#### Common Mistakes & Traps

- **Forgetting bridge balance is $P/Q = R/S$ (NOT $P/R = S/Q$):** Cross-product rule: **product of opposite arms are equal** ($P\cdot S = Q\cdot R$)!
- **Leaving a shorted resistor inside $R_{\text{eq}}$:** A wire of zero resistance placed in parallel with resistor $R$ drops $R$'s contribution completely to $0$!
- **Mixing up $R_{\text{face}}$ and $R_{\text{body}}$ of a cube:** Body diagonal $= 5/6$ (largest), face diagonal $= 3/4$ (middle), single edge $= 7/12$ (smallest)! Quick check: $10/12 > 9/12 > 7/12$!
- **Wrong sign on KVL battery:** Moving from **positive to negative** terminal drops potential ($-E$); moving from **negative to positive** raises potential ($+E$).

#### JEE Main Speed Shortcuts

- **Cube memory sequence:** Denominator $12$: **10, 9, 7**! Body $= 10/12 = 5/6$, Face $= 9/12 = 3/4$, Edge $= 7/12$!
- **Parallel current divider:** For $R_1$ and $R_2$ carrying total $I$, branch current in $R_1$ is $I_1 = I\frac{R_2}{R_1 + R_2}$ (opposite resistor on top!).
- **Three-way parallel check:** For $R_1, R_2, R_3$ in parallel, remember the quick ratio $10\Omega \parallel 15\Omega = 6\Omega$, $8\Omega \parallel 8\Omega \parallel 4\Omega = 2\Omega$.

### Solved Examples (Topic 12.3)

#### Example 1 (Class 10 Foundation — Ratio of Max to Min Resistance)
Ten identical resistors each of $10\Omega$ are combined to produce maximum ($R_{\max}$) and minimum ($R_{\min}$) resistance. Find $R_{\max} / R_{\min}$.

- **Solution:**
  1. $R_{\max} = 10 \times 10 = 100\Omega$ (series).
  2. $R_{\min} = 10 / 10 = 1\Omega$ (parallel).
  3. Ratio: $100 / 1 = 100$ (shortcut: $n^2 = 10^2 = 100$).

#### Example 2 (Concept Check — Simple KCL Nodal Junction)
Three wires meet at junction $O$ connecting to points $a$ ($30\text{ V}$ via $10\Omega$), $b$ ($12\text{ V}$ via $20\Omega$), and $c$ ($2\text{ V}$ via $20\Omega$). Find current through the $20\Omega$ branch attached to $c$.

- **Solution:**
  1. KCL at $O$ (potential $V_O$): $\frac{V_O - 30}{10} + \frac{V_O - 12}{20} + \frac{V_O - 2}{20} = 0$.
  2. Multiply by $20$: $2(V_O - 30) + (V_O - 12) + (V_O - 2) = 0 \implies 4V_O = 74$? Note exact check: if $b, c$ share a node or resistors are $10, 20, 20$ gives $V_O = 18.5\text{ V}$; with $10, 10, 20$ gives $V_O = 17.6\text{ V}$! Using $V_O = 18.5\text{ V}$, current toward $c$ is $\frac{18.5 - 2}{20} = 0.825\text{ A}$.

#### Example 3 (Intermediate — Balanced Bridge + Heat Generated)
A Wheatstone bridge has $P = 1\Omega, Q = 2\Omega, R = 2\Omega, S = 4\Omega$ with a $1\Omega$ resistor across the middle nodes, connected across a $9\text{ V}$ battery of internal resistance $1\Omega$. Find heat dissipated inside the bridge in $1\text{ minute}$.

- **Solution:**
  1. Check balance: $P/Q = 1/2$ and $R/S = 2/4 = 1/2$ $\implies$ balanced! Remove middle $1\Omega$.
  2. Bridge resistance: $(1+2) \parallel (2+4) = 3 \parallel 6 = \frac{18}{9} = 2\Omega$.
  3. Total resistance: $2 + 1 = 3\Omega \implies I = \frac{9}{3} = 3\text{ A}$.
  4. Power in bridge $= I^2 R_{\text{bridge}} = 9\times 2 = 18\text{ W}$. Heat in $60\text{ s} = 18 \times 60 = 1080\text{ J}$.

#### Example 4 (JEE Main Level — Regular Hexagon with 6 Radial Spokes)
Twelve identical wires of resistance $r$ form a regular hexagon with $6$ spokes meeting at the center $O$. Find the equivalent resistance across two opposite corners $A$ and $D$.

- **Solution:**
  1. Fold symmetrically across line $AD$: pairs $(B, F)$ and $(C, E)$ are equipotential and merge (halving edge resistances along $ABC$, $BCD$, $BO$, $CO$ to $r/2$, while $AO = OD = r$).
  2. Put $V_A = 1, V_D = 0, V_O = 1/2$, and $V_C = 1 - V_B$ by left-right antisymmetry.
  3. KCL at $B$: $\frac{V_B - 1}{r/2} + \frac{V_B - 0.5}{r/2} + \frac{V_B - (1 - V_B)}{r/2} = 0 \implies 4V_B = 2.5 \implies V_B = \frac{5}{8}$.
  4. Current entering $A$: $I = \frac{1 - 5/8}{r/2} + \frac{1 - 1/2}{r} = \frac{3}{4r} + \frac{1}{2r} = \frac{5}{4r}$.
  5. Therefore $R_{AD} = \frac{1}{I} = \frac{4}{5}r$.

#### Example 5 (JEE Main Level — Unknown $X$ Making $R_{AB} = X$)
In a branch, $(2R + X)$ in series lies in parallel with $R$, and the equivalent resistance across the pair equals $X$. Find $X$ in terms of $R$.

- **Solution:**
  1. $\frac{R(2R + X)}{3R + X} = X \implies 2R^2 + RX = 3RX + X^2 \implies X^2 + 2RX - 2R^2 = 0$.
  2. Quadratic formula: $X = \frac{-2R \pm \sqrt{4R^2 + 8R^2}}{2} = (-1 \pm \sqrt{3})R$.
  3. Taking the positive root: $X = (\sqrt{3} - 1)R$.

### Try These (Topic 12.3)

1. **[Conceptual]** Kirchhoff's junction rule (KCL) and loop rule (KVL) are direct consequences of conservation of:
a) Energy and momentum
b) Charge and energy
c) Mass and charge
d) Energy and charge

2. **[Conceptual]** In a Wheatstone bridge with arms $P, Q, R, S$ around a diamond, zero current flows through the central galvanometer when:
a) $P + Q = R + S$
b) $P\cdot Q = R\cdot S$
c) $P/Q = R/S$
d) $P - Q = R - S$

3. **[Conceptual]** Twelve identical wires of resistance $R$ form a cube. The equivalent resistance across a **body diagonal** is:
a) $5R/6$
b) $3R/4$
c) $7R/12$
d) $R/2$

4. **[Conceptual]** Across a **face diagonal** of the same $12$-edge cube (each edge $R$), the equivalent resistance is:
a) $5R/6$
b) $3R/4$
c) $7R/12$
d) $R$

5. **[Conceptual]** Across **one edge** of the same $12$-edge cube (each edge $R$), the equivalent resistance is:
a) $5R/6$
b) $3R/4$
c) $7R/12$
d) $R/3$

6. **[Conceptual]** Two resistors $6\Omega$ and $12\Omega$ are connected in parallel and carry a combined current of $9\text{ A}$. The current flowing through the $6\Omega$ resistor is:
a) $3\text{ A}$
b) $4.5\text{ A}$
c) $6\text{ A}$
d) $7.5\text{ A}$

7. **[Conceptual]** Three identical resistors $R$ in parallel give $2\Omega$. What resistance do they give in series?
a) $6\Omega$
b) $12\Omega$
c) $18\Omega$
d) $24\Omega$

8. **[Conceptual]** If a resistor $R$ is bypassed (short-circuited) by a zero-resistance copper wire connected in parallel across its terminals, the equivalent resistance becomes:
a) $R$
b) $R/2$
c) $0$
d) $\infty$

9. **[Conceptual]** Six identical resistors of $10\Omega$ each form a balanced Wheatstone bridge plus one extra $10\Omega$ across the outer terminals. If the bridge alone has $R_{\text{eq}} = 10\Omega$, adding the extra parallel $10\Omega$ gives:
a) $20\Omega$
b) $10\Omega$
c) $5\Omega$
d) $2.5\Omega$

10. **[Conceptual]** Using KVL, moving through a $12\text{ V}$ battery from its positive terminal to its negative terminal gives a potential change $\Delta V$ of:
a) $+12\text{ V}$
b) $-12\text{ V}$
c) $0\text{ V}$
d) $+6\text{ V}$

11. **[JEE Main 2026 Jan — 24 January Shift 2]** A regular hexagon is formed by six wires each of resistance $r\Omega$ and the corners are joined to the centre by wires of the same resistance $r\Omega$. If current enters at one corner and leaves at the opposite corner, the equivalent resistance is:
a) $3r/4$
b) $4r/5$
c) $3r/5$
d) $5r/8$

12. **[JEE Main 2025 Apr]** A wire of total resistance $R$ is bent into a triangular pyramid (tetrahedron) with all $6$ segments having equal length. The resistance between two vertices $A$ and $B$ is $R/n$. The value of $n$ is:
a) $16$
b) $14$
c) $10$
d) $12$

13. **[JEE Main 2024 Apr — 05 April Shift 2]** A wire of resistance $20\Omega$ is divided into $10$ equal parts. Pairs of two parts are connected in parallel, and then the resulting $5$ parallel pairs are connected in series. The final equivalent resistance is:
a) $2\Omega$
b) $4\Omega$
c) $5\Omega$
d) $10\Omega$

14. **[JEE Main 2024 Jan — 27 January Shift 1]** A wire of resistance $R$ and length $L$ is cut into $5$ equal parts. If these parts are joined in parallel, the resultant resistance will be:
a) $R/25$
b) $R/5$
c) $25R$
d) $5R$

15. **[JEE Main 2023 Apr — 10 April Shift 1]** Ten resistors each of resistance $10\Omega$ can be connected to get maximum and minimum equivalent resistance. The ratio of maximum to minimum equivalent resistance is:
a) $10$
b) $50$
c) $100$
d) $200$

### Answer Key (Topic 12.3)

1. b
2. c
3. a
4. b
5. c
6. c
7. c
8. c
9. c
10. b
11. b
12. d
13. c
14. a
15. c

### Step-by-Step Solutions (Topic 12.3)

1. **b:** KCL conserves electric charge at a node; KVL conserves energy around a closed loop.
2. **c:** Equal potentials $V_B = V_D$ require $P/Q = R/S$ ($PS = QR$).
3. **a:** Standard cube symmetry result: body diagonal $= \frac{5}{6}R$.
4. **b:** Standard cube symmetry result: face diagonal $= \frac{3}{4}R$.
5. **c:** Standard cube symmetry result: adjacent edge $= \frac{7}{12}R$.
6. **c:** Current divider: $I_6 = 9\times \frac{12}{6 + 12} = 6\text{ A}$.
7. **c:** $R/3 = 2 \implies R = 6\Omega$. Series $= 3R = 18\Omega$.
8. **c:** $R \parallel 0 = \frac{R\cdot 0}{R + 0} = 0$.
9. **c:** $10\Omega \parallel 10\Omega = 5\Omega$.
10. **b:** Moving from $+$ (higher potential) to $-$ (lower potential) drops potential by $-12\text{ V}$.
11. **b:** Folding symmetry reduces the 12-wire hexagon+spokes network to $R_{\text{eq}} = \frac{4}{5}r$ between opposite corners.
12. **d:** Each of the $6$ edges has resistance $r = R/6$. By Wheatstone balance, the edge opposite to $AB$ carries zero current, leaving $r \parallel 2r \parallel 2r = \frac{r}{2} = \frac{R}{12} \implies n = 12$.
13. **c:** Each of the $10$ pieces has resistance $20/10 = 2\Omega$. Each parallel pair gives $2\parallel 2 = 1\Omega$. Five pairs in series give $5\times 1 = 5\Omega$.
14. **a:** Each part is $R/5$. Five in parallel give $(R/5)/5 = R/25$.
15. **c:** $R_{\max} = 10(10) = 100\Omega$; $R_{\min} = 10/10 = 1\Omega$; ratio $= 100$.

---

## Topic 12.4: Cells, EMF, Internal Resistance & Electrical Power

### Full Detailed Explanation

#### Everyday Intuition

A brand-new AA battery claims $1.5\text{ V}$ on its wrapper (**EMF, $\mathcal{E}$**), yet connect it to a bright flashlight bulb and the voltage across its metal ends drops slightly—say to $1.3\text{ V}$! Why? Because the chemicals *inside* the battery behave like a tiny hidden resistor (**internal resistance, $r$**) that eats up voltage $Ir$ whenever current flows! When you match the external load resistance to that internal resistance ($R = r$), you pull the **maximum possible power** out of the battery.

#### Step-by-Step Concept Mechanism

1. **EMF ($\mathcal{E}$), Internal Resistance ($r$) & Terminal Potential Difference ($V$):**
   - **Discharging** (current leaves $+$ terminal): $I = \frac{\mathcal{E}}{R + r}$, $V = \mathcal{E} - Ir < \mathcal{E}$.
   - **Charging** (external bigger cell pushes current *into* $+$ terminal): $V = \mathcal{E} + Ir > \mathcal{E}$.
   - **Open circuit** ($I = 0$): $V = \mathcal{E}$. **Short circuit** ($R = 0$): $I = \frac{\mathcal{E}}{r}$, $V = 0$!
   - Internal resistance from $V$ and $I$: $r = \left(\frac{\mathcal{E}}{V} - 1\right)R$.

2. **Combinations of Cells:**
   - **Series** (aiding polarities): $\mathcal{E}_{\text{eq}} = \mathcal{E}_1 + \mathcal{E}_2$, $r_{\text{eq}} = r_1 + r_2$. (If one cell opposes, subtract its $\mathcal{E}$, **still add $r$**!)
   - **Parallel** (two non-ideal cells $\mathcal{E}_1, r_1$ and $\mathcal{E}_2, r_2$ with same polarity):
     $$\frac{1}{r_{\text{eq}}} = \frac{1}{r_1} + \frac{1}{r_2} \quad (r_{\text{eq}} < \min(r_1, r_2)), \qquad \mathcal{E}_{\text{eq}} = \frac{\mathcal{E}_1/r_1 + \mathcal{E}_2/r_2}{1/r_1 + 1/r_2} = \frac{\mathcal{E}_1 r_2 + \mathcal{E}_2 r_1}{r_1 + r_2}$$
     Notice $\mathcal{E}_{\text{eq}}$ is a *weighted average* lying **between** $\mathcal{E}_1$ and $\mathcal{E}_2$ (if $\mathcal{E}_1 = \mathcal{E}_2$, then $\mathcal{E}_{\text{eq}} = \mathcal{E}_1$, NOT smaller!).
   - **Equal-current trick for $n$ identical cells** ($\mathcal{E}, r$ across external $R$):
     $I_{\text{series}} = \frac{n\mathcal{E}}{R + nr}$; $I_{\text{parallel}} = \frac{\mathcal{E}}{R + r/n}$. They are equal **exactly when $R = r$**!

3. **Maximum Power Transfer Theorem:**
   - Power delivered to external load $R$: $P = I^2 R = \frac{\mathcal{E}^2 R}{(R + r)^2}$.
   - Setting $\frac{dP}{dR} = 0$ yields **$R = r$**, with maximum power $P_{\max} = \frac{\mathcal{E}^2}{4r}$ (at efficiency $\eta = 50\%$!).

4. **Electrical Energy, Power & Heating (Joule's Law):**
   - Energy dissipated: $H = I^2 Rt = \frac{V^2}{R}t = VIt$ (in joules; divide by $4.2$ for **calories**!).
   - Power: $P = VI = I^2 R = \frac{V^2}{R}$.
   - **Battery capacity rating ($\text{mAh}$):** Total charge $q = I\cdot t = (\text{mAh}\times 10^{-3}\times 3600)\text{ C}$. Stored energy $E = V\cdot q$.
   - **Transmission line efficiency:** Delivering power $P$ at voltage $V$ over wire resistance $R_{\text{line}}$ carries current $I = P/V$, losing $P_{\text{loss}} = I^2 R_{\text{line}}$, so $\eta = \frac{P}{P + P_{\text{loss}}}$.

5. **Rated Appliances / Bulbs (Same Mains Voltage $V_0$):**
   - Always compute each bulb's **fixed resistance** first: $R = \frac{V_0^2}{P_{\text{rated}}}$!
   - **Series across mains $V_0$:** $\frac{1}{P_s} = \frac{1}{P_1} + \frac{1}{P_2} + \dots$ ($n$ identical bulbs $\implies P_s = \frac{P}{n}$; **lower-wattage bulb** has *higher $R$* and glows **brighter** in series!).
   - **Parallel across mains $V_0$:** $P_p = P_1 + P_2 + \dots$ ($n$ identical bulbs $\implies P_p = nP$; **higher-wattage bulb** glows **brighter** in parallel!).
   - Boiling water in time $t$ at fixed mains $V$: $H = \frac{V^2}{R}t = \text{const} \implies t \propto R \propto L$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr124" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Cell Terminal Voltage, Maximum Power Transfer &amp; Appliance Rules</text>
  <!-- Left: Real Cell Circuit -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">REAL CELL (ε, r) &amp; LOAD R</text>
  <rect x="44" y="64" width="132" height="62" rx="6" fill="none" stroke="#B8860B" stroke-width="1.6" stroke-dasharray="4 3"/>
  <!-- Battery symbol -->
  <line x1="78" y1="80" x2="78" y2="112" stroke="currentColor" stroke-width="2.5"/>
  <line x1="90" y1="88" x2="90" y2="104" stroke="currentColor" stroke-width="3.5"/>
  <text x="84" y="76" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">ε</text>
  <!-- Internal r -->
  <line x1="90" y1="96" x2="112" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <polyline points="112,96 116,88 122,104 128,88 134,104 140,96" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="126" y="82" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">r</text>
  <line x1="140" y1="96" x2="252" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <line x1="78" y1="96" x2="36" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <line x1="36" y1="96" x2="36" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <line x1="252" y1="96" x2="252" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <line x1="36" y1="178" x2="114" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <polyline points="114,178 120,168 128,188 136,168 144,188 152,168 160,178" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <text x="137" y="200" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Load R</text>
  <line x1="160" y1="178" x2="252" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <line x1="200" y1="96" x2="232" y2="96" stroke="#DC2626" stroke-width="2" marker-end="url(#arr124)"/>
  <text x="216" y="87" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">I</text>
  <text x="148" y="220" text-anchor="middle" font-size="9" fill="#0F9D58">Discharge: V = ε - Ir | Charge: V = ε + Ir</text>
  <text x="148" y="233" text-anchor="middle" font-size="8" fill="#64748B">Equal I_series = I_parallel when R = r</text>
  <!-- Divider -->
  <line x1="290" y1="36" x2="290" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: P vs R graph -->
  <text x="466" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">MAX POWER TRANSFER (P vs R)</text>
  <line x1="326" y1="192" x2="326" y2="58" stroke="currentColor" stroke-width="1.5"/>
  <line x1="326" y1="192" x2="612" y2="192" stroke="currentColor" stroke-width="1.5"/>
  <text x="318" y="64" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">P</text>
  <text x="612" y="208" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">R</text>
  <path d="M 326 192 Q 368 62 424 72 Q 496 86 604 166" fill="none" stroke="#0F9D58" stroke-width="2.6"/>
  <line x1="418" y1="71" x2="418" y2="192" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="418" cy="71" r="4" fill="#DC2626"/>
  <text x="418" y="208" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">R = r</text>
  <text x="432" y="65" font-size="9" font-weight="bold" fill="#DC2626">P_max = ε² / 4r (η = 50%)</text>
  <text x="468" y="227" text-anchor="middle" font-size="9" fill="#64748B">Series bulbs: 1/P_s = Σ(1/P_i) | Parallel: P_p = ΣP_i</text>
</svg>

#### Formulas, Symbols & Conditions

- **Terminal voltage:** $V = \mathcal{E} - Ir$ (discharging); $V = \mathcal{E} + Ir$ (charging).
- **Parallel cells:** $\mathcal{E}_{\text{eq}} = \frac{\mathcal{E}_1 r_2 + \mathcal{E}_2 r_1}{r_1 + r_2}$, $r_{\text{eq}} = \frac{r_1 r_2}{r_1 + r_2}$.
- **Max power transfer:** $R = r \implies P_{\max} = \frac{\mathcal{E}^2}{4r}$.
- **Heating & power:** $P = VI = I^2 R = \frac{V^2}{R}$, $H(\text{cal}) = \frac{I^2 Rt}{4.2}$.
- **Bulb rating:** $R = \frac{V_{\text{rated}}^2}{P_{\text{rated}}}$. Series: $P_s = P/n$; Parallel: $P_p = nP$.

#### Common Mistakes & Traps

- **Subtracting internal resistances for opposing cells:** Opposing batteries subtract EMFs ($|\mathcal{E}_1 - \mathcal{E}_2|$), yet internal resistances ALWAYS **add** ($r_1 + r_2$)!
- **Saying $P_{\max}$ corresponds to $100\%$ efficiency:** At $R = r$, half the power heats up the *inside* of the battery ($I^2 r = I^2 R$), so efficiency is exactly **$50\%$**!
- **Saying a $100\text{ W}$ bulb glows brighter than a $40\text{ W}$ bulb in series:** False! In series, $I$ is identical so $P = I^2 R$ favors higher $R$—the **$40\text{ W}$ bulb glows brighter**!
- **Forgetting $V^2$ scaling when voltage halves:** Dropping supply voltage from $200\text{ V}$ to $100\text{ V}$ cuts bulb power to **$1/4$**, NOT $1/2$!

#### JEE Main Speed Shortcuts

- **Percentage power change from current drop:** $P \propto I^2$. If $I$ drops $20\%$ ($0.8I$), $P' = 0.64P$ $\implies$ **$36\%$ drop**!
- **Kettle boiling time:** Same water and mains $V \implies t \propto R \propto L$. To boil in $\frac{3}{4}$ the time, cut heater coil length to $\frac{3}{4}$!
- **Battery energy:** $\text{Wh} = V \times \text{Ah}$; multiply by $3600$ to get joules ($1\text{ mAh} = 3.6\text{ C}$)!

### Solved Examples (Topic 12.4)

#### Example 1 (Class 10 Foundation — Bulb at Half Voltage)
A bulb rated $60\text{ W}$–$220\text{ V}$ is connected to a $110\text{ V}$ supply. Find its power consumption.

- **Solution:**
  1. $P \propto V^2$. Halving voltage ($1/2$) quarters power: $P' = \frac{60}{4} = 15\text{ W}$.

#### Example 2 (Concept Check — Opposing Cells Terminal Voltage)
Cell $E_1$ ($8\text{ V}, 2\Omega$) and cell $E_2$ ($2\text{ V}, 4\Omega$) are wired in opposition ($+$ to $+$). Find the terminal potential difference across $E_2$.

- **Solution:**
  1. Net EMF $= 8 - 2 = 6\text{ V}$; total $r = 2 + 4 = 6\Omega$.
  2. Current $I = \frac{6}{6} = 1\text{ A}$ (discharging $E_1$, **charging** $E_2$).
  3. Across $E_2$: $V_2 = E_2 + Ir_2 = 2 + 1(4) = 6\text{ V}$ (check across $E_1$: $8 - 1(2) = 6\text{ V}$!).

#### Example 3 (Intermediate — Identical Heaters Parallel vs Series)
Two identical heater filaments run first in parallel and then in series across the same supply voltage $V$. Find the ratio of heat produced in equal time ($H_p : H_s$).

- **Solution:**
  1. $R_p = R/2$, $R_s = 2R$.
  2. Fixed $V$ gives $H \propto 1/R$, so $\frac{H_p}{H_s} = \frac{R_s}{R_p} = \frac{2R}{R/2} = 4 : 1$.

#### Example 4 (JEE Main Level — Smartphone Battery Energy)
A mobile battery is rated $4.2\text{ V}, 5800\text{ mAh}$. Find the energy stored when fully charged (in kJ).

- **Solution:**
  1. Total charge: $q = 5.8\text{ A} \times 3600\text{ s} = 20880\text{ C}$.
  2. Energy: $E = Vq = 4.2 \times 20880 = 87696\text{ J} \approx 87.7\text{ kJ}$.

#### Example 5 (JEE Main Level — Parallel vs Series Power of Two Cells)
Cells $(1\text{ V}, 2\Omega)$ and $(2\text{ V}, 1\Omega)$ feed an external $6\Omega$ resistor, giving $I_1$ in series and $I_2$ in parallel. Find $I_1 / I_2$.

- **Solution:**
  1. Series: $E_s = 3\text{ V}$, $r_s = 3\Omega \implies I_1 = \frac{3}{3 + 6} = \frac{1}{3}\text{ A}$.
  2. Parallel: $E_p = \frac{1(1) + 2(2)}{2 + 1} = \frac{5}{3}\text{ V}$, $r_p = \frac{2\times 1}{2 + 1} = \frac{2}{3}\Omega$.
  3. $I_2 = \frac{5/3}{2/3 + 6} = \frac{5}{20} = \frac{1}{4}\text{ A}$.
  4. Ratio: $I_1 / I_2 = \frac{1/3}{1/4} = \frac{4}{3}$.

### Try These (Topic 12.4)

1. **[Conceptual]** When a cell of EMF $\mathcal{E}$ and internal resistance $r$ is being **charged** by a current $I$, its terminal voltage $V$ is:
a) $\mathcal{E} - Ir$
b) $\mathcal{E} + Ir$
c) $Ir$
d) $0$

2. **[Conceptual]** At maximum power transfer from a battery $(\mathcal{E}, r)$ to load resistor $R$, the efficiency of power transfer to $R$ is:
a) $25\%$
b) $50\%$
c) $75\%$
d) $100\%$

3. **[Conceptual]** Two bulbs rated $40\text{ W}$ and $100\text{ W}$ (both at $220\text{ V}$) are connected in **series** across $220\text{ V}$. Which glows brighter?
a) $100\text{ W}$ bulb
b) $40\text{ W}$ bulb
c) Both glow equally
d) Neither glows

4. **[Conceptual]** A $200\text{ W}$–$200\text{ V}$ bulb is wired across a $100\text{ V}$ line. The power it draws is:
a) $200\text{ W}$
b) $100\text{ W}$
c) $50\text{ W}$
d) $25\text{ W}$

5. **[Conceptual]** Two cells $(\mathcal{E}_1, r_1)$ and $(\mathcal{E}_2, r_2)$ are wired in parallel with like polarities. Their equivalent internal resistance is always:
a) Greater than $r_1 + r_2$
b) Equal to $(r_1 + r_2)/2$
c) Smaller than both $r_1$ and $r_2$
d) Zero

6. **[Conceptual]** A $1\text{ Ah}$ battery rated at $5\text{ V}$ stores total electrical energy equal to:
a) $5\text{ J}$
b) $3600\text{ J}$
c) $18\text{ kJ}$
d) $1.8\text{ kJ}$

7. **[Conceptual]** High-voltage transmission lines carry electric power at very high voltage $V$ primarily to:
a) Increase wire current $I$
b) Minimize $I^2 R_{\text{line}}$ heat loss
c) Increase line resistance
d) Reduce insulation thickness

8. **[Conceptual]** When $8$ identical cells each of $5\text{ V}$ and $0.2\Omega$ are short-circuited in series, the terminal voltage across each cell is:
a) $5\text{ V}$
b) $2.5\text{ V}$
c) $0\text{ V}$
d) $40\text{ V}$

9. **[Conceptual]** A resistor $R$ dissipates power $P$ across a battery $V$. Cutting the wire into two equal halves and joining them in series across $V$ dissipates power:
a) $P/4$
b) $P/2$
c) $P$
d) $4P$

10. **[Conceptual]** The equivalent resistance and EMF of two identical cells $(\mathcal{E}, r)$ connected in parallel are:
a) $(2\mathcal{E}, r/2)$
b) $(\mathcal{E}, r/2)$
c) $(\mathcal{E}, 2r)$
d) $(\mathcal{E}/2, r/2)$

11. **[JEE Main 2026 Jan — 21 January Shift 2]** A battery with EMF $E$ and internal resistance $r$ is connected across a resistance $R$. The power consumption in $R$ will be maximum when:
a) $R = 2r$
b) $R = r/2$
c) $R = r$
d) $R = \sqrt{2}\,r$

12. **[JEE Main 2026 Jan — 22 January Shift 2]** An electric power line having total resistance of $2\Omega$ delivers $1\text{ kW}$ of power at $250\text{ V}$. The percentage efficiency of the transmission line is:
a) $100$
b) $92.5$
c) $96.9$
d) $86.5$

13. **[JEE Main 2026 Jan — 28 January Shift 1]** For two identical cells having same EMF $E$ and internal resistance $r$, the current passing through an external resistor $6\Omega$ is the same when both cells are connected either in parallel or in series. The value of internal resistance $r$ is:
a) $6\Omega$
b) $3\Omega$
c) $4\Omega$
d) $9\Omega$

14. **[JEE Main 2025 Apr]** A motor operating on $100\text{ V}$ draws a current of $1\text{ A}$. If the efficiency of the motor is $91.6\%$, then the loss of power in units of $\text{cal/s}$ is (use $1\text{ cal} = 4.2\text{ J}$):
a) $4$
b) $8.4$
c) $2$
d) $6.2$

15. **[JEE Main 2025 Apr]** Two cells of EMF $1\text{ V}$ and $2\text{ V}$ and internal resistance $2\Omega$ and $1\Omega$, respectively, are connected in series with an external resistance of $6\Omega$, giving current $I_1$. When connected in parallel across the same $6\Omega$, the current is $I_2$. If $I_1/I_2 = x/3$, then $x$ is:
a) $2$
b) $3$
c) $4$
d) $5$

### Answer Key (Topic 12.4)

1. b
2. b
3. b
4. c
5. c
6. c
7. b
8. c
9. c
10. b
11. c
12. c
13. a
14. c
15. c

### Step-by-Step Solutions (Topic 12.4)

1. **b:** During charging, current enters the $+$ terminal, pushing $V = \mathcal{E} + Ir > \mathcal{E}$.
2. **b:** When $R = r$, load consumes $I^2 R$ and internal resistance wastes equal $I^2 r$, giving $\eta = 50\%$.
3. **b:** $R = V^2/P$, so the $40\text{ W}$ bulb has higher resistance. In series ($I$ same), $P = I^2 R$ makes it glow brighter.
4. **c:** $P \propto V^2$. Halving voltage quarters power: $200 / 4 = 50\text{ W}$.
5. **c:** Parallel combination $r_{\text{eq}} = \frac{r_1 r_2}{r_1 + r_2}$ is strictly smaller than either $r_1$ or $r_2$.
6. **c:** $q = 1\text{ A}\times 3600\text{ s} = 3600\text{ C}$. $E = Vq = 5\times 3600 = 18000\text{ J} = 18\text{ kJ}$.
7. **b:** For fixed power $P = VI$, raising $V$ lowers $I$, slashing line losses $I^2 R_{\text{line}} \propto 1/V^2$.
8. **c:** $I = \frac{8(5)}{8(0.2)} = 25\text{ A}$. Each cell reads $V = 5 - 25(0.2) = 0\text{ V}$.
9. **c:** Joining the two halves back in series recovers the exact original resistance $R$, so power stays $P$.
10. **b:** Identical parallel cells keep voltage $\mathcal{E}$ while halving internal resistance to $r/2$.
11. **c:** Maximum power transfer theorem requires external load $R = r$.
12. **c:** $I = P/V = 1000/250 = 4\text{ A}$. Loss $P_{\text{loss}} = I^2 R = 16\times 2 = 32\text{ W}$. $\eta = \frac{1000}{1000 + 32}\times 100\% \approx 96.9\%$.
13. **a:** $\frac{2E}{2r + 6} = \frac{E}{r/2 + 6} = \frac{2E}{r + 12} \implies 2r + 6 = r + 12 \implies r = 6\Omega$.
14. **c:** Input power $= 100\times 1 = 100\text{ W}$. Output $= 91.6\text{ W}$. Loss $= 8.4\text{ W} = \frac{8.4}{4.2} = 2\text{ cal/s}$.
15. **c:** Series: $I_1 = 3/(3+6) = 1/3\text{ A}$. Parallel: $E_{\text{eq}} = \frac{1/2 + 2/1}{1/2 + 1} = 5/3\text{ V}$, $r_{\text{eq}} = 2/3\Omega$, $I_2 = \frac{5/3}{20/3} = 1/4\text{ A}$. Ratio $I_1/I_2 = 4/3 \implies x = 4$.

---

## Topic 12.5: Metre Bridge, Ammeter & Voltmeter Conversion

### Full Detailed Explanation

#### Everyday Intuition

A **moving-coil galvanometer** is a super-sensitive needle that twitches at just $1\text{ mA}$—hook it directly to a car battery and it fries instantly! To safely turn it into a heavy-duty **ammeter** (measuring amps), attach a tiny bypass wire (**shunt, $S$**) in *parallel* so $99\%$ of current skirts around the coil. To turn it into a **voltmeter** (measuring volts), add a huge resistor (**multiplier, $R_s$**) in *series* so almost no current leaks through. Meanwhile, a **Metre Bridge** stretches a $100\text{ cm}$ uniform wire into a practical Wheatstone bridge for finding unknown resistances cleanly!

#### Step-by-Step Concept Mechanism

1. **Metre Bridge (Slide-Wire Wheatstone Bridge, $L = 100\text{ cm}$):**
   - Left gap holds resistance $R_1$, right gap holds $R_2$. Jockey touches wire at distance $l$ (in cm) from left end for zero deflection:
     $$\frac{R_1}{R_2} = \frac{l}{100 - l}$$
   - **Crucial invariance:** Replacing the uniform wire with another wire of different resistivity or thickness ($2r\Omega/\text{cm}$ instead of $r\Omega/\text{cm}$) does **NOT change the null length $l$**, because $r$ cancels out of $\frac{rl}{r(100-l)}$!
   - **Shunting trap:** Adding a resistor $x$ in *parallel* with $R_2$ lowers right-gap resistance, shifting the null point **rightward** (larger $l$)!

2. **Galvanometer Sensitivity:**
   - Deflection $\theta = \frac{NBA}{C}I$ (where $C$ is torsional spring constant, $N$ turns, $A$ coil area, $B$ radial field).
   - Current sensitivity: $S_I = \frac{\theta}{I} = \frac{NBA}{C}$.
   - Voltage sensitivity: $S_V = \frac{\theta}{V} = \frac{NBA}{CR} = \frac{S_I}{R}$.
   - **Classic trap:** Doubling turns $N$ doubles $S_I$, yet also doubles coil wire length (resistance $R$), so **$S_V$ stays unchanged** unless $R$ is held fixed!

3. **Converting Galvanometer ($G, I_g$) into an Ammeter (Range $0$ to $I$):**
   - Connect a **very small shunt $S$ in parallel**:
     $$I_g G = (I - I_g)S \implies S = \frac{I_g G}{I - I_g} = \frac{G}{n - 1} \quad \left(n = \frac{I}{I_g}\right)$$
   - Effective resistance of ammeter: $R_A = \frac{GS}{G + S} = \frac{G}{n}$ (always $< S$! Ideal ammeter has $R_A = 0$).
   - **Always connected in SERIES** in a circuit branch.

4. **Converting Galvanometer ($G, I_g$) into a Voltmeter (Range $0$ to $V$):**
   - Connect a **very large multiplier $R_s$ in series**:
     $$V = I_g(G + R_s) \implies R_s = \frac{V}{I_g} - G$$
   - Effective resistance of voltmeter: $R_V = G + R_s$ (ideal voltmeter has $R_V = \infty$).
   - **Always connected in PARALLEL** across the component measured.

5. **Non-Ideal Voltmeter Loading Error:**
   - Connecting a finite-resistance voltmeter $R_V$ in parallel across $R_1$ replaces $R_1$ with $R_1 \parallel R_V = \frac{R_1 R_V}{R_1 + R_V}$, lowering that branch's resistance and pulling its measured voltage slightly **below** the true open-circuit value!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Metre Bridge Balance &amp; Galvanometer Conversions (Ammeter / Voltmeter)</text>
  <!-- Left: Metre Bridge -->
  <text x="152" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">METRE BRIDGE (100 cm)</text>
  <!-- Gaps -->
  <line x1="42" y1="88" x2="72" y2="88" stroke="currentColor" stroke-width="2.5"/>
  <rect x="72" y="76" width="52" height="24" rx="3" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="98" y="92" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">R₁</text>
  <line x1="124" y1="88" x2="180" y2="88" stroke="currentColor" stroke-width="2.5"/>
  <rect x="180" y="76" width="52" height="24" rx="3" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="206" y="92" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">R₂</text>
  <line x1="232" y1="88" x2="262" y2="88" stroke="currentColor" stroke-width="2.5"/>
  <line x1="42" y1="88" x2="42" y2="162" stroke="currentColor" stroke-width="2"/>
  <line x1="262" y1="88" x2="262" y2="162" stroke="currentColor" stroke-width="2"/>
  <!-- Galvanometer down to jockey -->
  <line x1="152" y1="88" x2="152" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="152" cy="126" r="14" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="152" y="130" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">G</text>
  <line x1="152" y1="140" x2="132" y2="162" stroke="#DC2626" stroke-width="1.8"/>
  <!-- 100 cm wire -->
  <line x1="42" y1="162" x2="262" y2="162" stroke="#B8860B" stroke-width="3.5"/>
  <text x="86" y="180" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">l cm</text>
  <text x="196" y="180" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">(100 - l) cm</text>
  <text x="152" y="208" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">R₁ / R₂ = l / (100 - l)</text>
  <text x="152" y="226" text-anchor="middle" font-size="8" fill="#64748B">Wire thickness / r cancels out!</text>
  <!-- Divider -->
  <line x1="292" y1="36" x2="292" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Middle: Ammeter -->
  <text x="386" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">AMMETER (IN SERIES)</text>
  <line x1="308" y1="108" x2="342" y2="108" stroke="currentColor" stroke-width="2"/>
  <line x1="342" y1="108" x2="342" y2="82" stroke="currentColor" stroke-width="1.8"/>
  <line x1="342" y1="108" x2="342" y2="146" stroke="currentColor" stroke-width="1.8"/>
  <line x1="342" y1="82" x2="430" y2="82" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="386" cy="82" r="14" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
  <text x="386" y="86" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">G</text>
  <line x1="342" y1="146" x2="430" y2="146" stroke="currentColor" stroke-width="1.8"/>
  <rect x="366" y="136" width="40" height="20" rx="3" fill="#FFFFFF" stroke="#0F9D58" stroke-width="2"/>
  <text x="386" y="150" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">S (low)</text>
  <line x1="430" y1="82" x2="430" y2="146" stroke="currentColor" stroke-width="1.8"/>
  <line x1="430" y1="108" x2="462" y2="108" stroke="currentColor" stroke-width="2"/>
  <text x="386" y="188" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">S = I_g G / (I - I_g)</text>
  <text x="386" y="206" text-anchor="middle" font-size="9" fill="currentColor">R_A = G S / (G + S) = G / n</text>
  <text x="386" y="226" text-anchor="middle" font-size="8" fill="#64748B">Ideal R_A = 0</text>
  <!-- Divider 2 -->
  <line x1="476" y1="36" x2="476" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Voltmeter -->
  <text x="558" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">VOLTMETER (PARALLEL)</text>
  <line x1="490" y1="112" x2="516" y2="112" stroke="currentColor" stroke-width="2"/>
  <circle cx="530" cy="112" r="14" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="530" y="116" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">G</text>
  <line x1="544" y1="112" x2="558" y2="112" stroke="currentColor" stroke-width="2"/>
  <rect x="558" y="102" width="46" height="20" rx="3" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="581" y="116" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">R_s (hi)</text>
  <line x1="604" y1="112" x2="628" y2="112" stroke="currentColor" stroke-width="2"/>
  <text x="558" y="188" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">R_s = (V / I_g) - G</text>
  <text x="558" y="206" text-anchor="middle" font-size="9" fill="currentColor">R_V = G + R_s</text>
  <text x="558" y="226" text-anchor="middle" font-size="8" fill="#64748B">Ideal R_V = ∞</text>
</svg>

#### Formulas, Symbols & Conditions

- **Metre bridge:** $\frac{R_1}{R_2} = \frac{l}{100 - l}$ ($l$ in cm; uniform wire cross-section).
- **Ammeter shunt (range $I = nI_g$):** $S = \frac{I_g G}{I - I_g} = \frac{G}{n - 1}$, $R_A = \frac{G}{n}$.
- **Voltmeter series resistor (range $V$):** $R_s = \frac{V}{I_g} - G$, $R_V = G + R_s$.
- **Galvanometer deflection drop:** If adding shunt $S$ drops deflection from $d_1$ to $d_2$ (keeping main current constant), then $I_g/I = d_2/d_1$, so $G = S\frac{d_1 - d_2}{d_2}$!

#### Common Mistakes & Traps

- **Forgetting to subtract $G$ in voltmeter conversion:** Always compute $R_s = \frac{V}{I_g} - G$, NOT just $\frac{V}{I_g}$!
- **Saying shunt goes in series or large resistor goes in parallel:** Opposite! **Small shunt in parallel** $\to$ Ammeter; **large resistor in series** $\to$ Voltmeter!
- **Using $I$ instead of $I - I_g$ in ammeter shunt:** $S = \frac{I_g G}{I - I_g}$. When $I \gg I_g$ (say $10\text{ A}$ vs $20\text{ mA}$), $I - I_g \approx I$ works safely; when $I = 5I_g$, you **must** divide by $4$, NOT $5$!
- **Confusing voltmeter reading with ideal voltage:** When a $400\Omega$ voltmeter sits across a $100\Omega$ resistor, the parallel pair is $80\Omega$—always recompute the voltage divider!

#### JEE Main Speed Shortcuts

- **Quick shunt factor:** Increasing ammeter range by factor $n$ requires $S = \frac{G}{n - 1}$ (e.g., $1\text{ mA} \to 5\text{ mA}$ means $n = 5 \implies S = G/4 = 100/4 = 25\Omega$!).
- **Deflection drop shortcut:** Deflection drops from $25 \to 5$ divisions ($1/5$ remaining, $n = 5$) with shunt $S = 24\Omega \implies G = (n - 1)S = 4\times 24 = 96\Omega$!
- **Metre bridge balancing ratio:** Memorize $40:60 = 2:3$, $50:50 = 1:1$, $62.5:37.5 = 5:3$!

### Solved Examples (Topic 12.5)

#### Example 1 (Class 10 Foundation — Galvanometer to Voltmeter)
A galvanometer ($G = 50\Omega$, $I_g = 5\text{ mA}$) must read up to $100\text{ V}$. Find the series resistor needed.

- **Solution:**
  1. $R_s = \frac{V}{I_g} - G = \frac{100}{5\times 10^{-3}} - 50 = 20000 - 50 = 19950\Omega$.

#### Example 2 (Concept Check — Deflection Drop Formula)
Adding a $24\Omega$ shunt drops a galvanometer's deflection from $25$ divisions to $5$ divisions (main current unchanged). Find $G$.

- **Solution:**
  1. Fraction through galvanometer $= 5/25 = 1/5$, so $n = 5$.
  2. $G = (n - 1)S = (5 - 1)\times 24 = 96\Omega$.

#### Example 3 (Intermediate — Ammeter Resistance When $5\%$ Enters $G$)
In an ammeter, $5\%$ of the main current flows through the galvanometer of resistance $G$. Find the total resistance of the ammeter $R_A$.

- **Solution:**
  1. $I_g / I = 5/100 = 1/20 \implies n = 20$.
  2. Shortcut: $R_A = \frac{G}{n} = \frac{G}{20}$ (verified: $S = G/19$, $G \parallel (G/19) = G/20$!).

#### Example 4 (JEE Main Level — Metre Bridge Resistivity Calculation)
A $10\text{ cm}$ wire of radius $\sqrt{7}\times 10^{-4}\text{ m}$ sits in the right gap of a metre bridge. With $4.5\Omega$ in the left gap, null point lies at $60\text{ cm}$ from the left. Find resistivity $\rho$ ($\pi = 22/7$).

- **Solution:**
  1. $\frac{4.5}{R} = \frac{60}{40} = \frac{3}{2} \implies R = 3\Omega$.
  2. Area $A = \pi r^2 = \frac{22}{7}\times 7\times 10^{-8} = 22\times 10^{-8}\text{ m}^2$.
  3. $\rho = \frac{RA}{L} = \frac{3\times 22\times 10^{-8}}{0.10} = 66\times 10^{-7}\Omega\cdot\text{m}$.

#### Example 5 (JEE Main Level — Voltmeter Loading Correction)
Resistors $100\Omega$ and $200\Omega$ sit in series across a $4\text{ V}$ ideal battery. A voltmeter connected across $100\Omega$ reads $1\text{ V}$. Find $R_V$.

- **Solution:**
  1. Remaining voltage across $200\Omega$ is $4 - 1 = 3\text{ V}$.
  2. By voltage divider: $\frac{R_{\text{pair}}}{200} = \frac{1}{3} \implies R_{\text{pair}} = \frac{200}{3}\Omega$.
  3. $\frac{100 R_V}{100 + R_V} = \frac{200}{3} \implies 3R_V = 200 + 2R_V \implies R_V = 200\Omega$.

### Try These (Topic 12.5)

1. **[Conceptual]** To convert a moving coil galvanometer into an **ammeter**, we connect:
a) A high resistance in series
b) A low resistance (shunt) in parallel
c) A high resistance in parallel
d) A low resistance in series

2. **[Conceptual]** An ideal ammeter and an ideal voltmeter have resistances equal to, respectively:
a) $\infty$ and $0$
b) $0$ and $\infty$
c) $0$ and $0$
d) $\infty$ and $\infty$

3. **[Conceptual]** In a metre bridge, if the uniform wire is replaced by another uniform wire of twice the resistance per centimetre (same length $100\text{ cm}$), the null point length $l$:
a) Doubles
b) Halves
c) Remains unchanged
d) Shifts to $50\text{ cm}$

4. **[Conceptual]** A galvanometer of resistance $G$ reads full-scale at $I_g$. To expand its range to $I = 10 I_g$, the required shunt resistance is:
a) $G/10$
b) $G/9$
c) $9G$
d) $10G$

5. **[Conceptual]** A shunt resistor of resistance $S$ is connected across a galvanometer $G$ to read range $I$. The total resistance of the resulting ammeter is:
a) $G + S$
b) Always greater than $G$
c) Always smaller than $S$
d) Equal to $G$

6. **[Conceptual]** In a metre bridge with $R_1$ in the left gap and $R_2$ in the right gap, connecting an extra resistor in **parallel** with $R_2$ shifts the null point:
a) To the left
b) To the right
c) Not at all
d) To the origin

7. **[Conceptual]** A galvanometer coil's turns $N$ are doubled while keeping coil area, field, and spring constant fixed (so wire length and coil resistance $R$ also double). What happens to current sensitivity and voltage sensitivity?
a) Both double
b) $S_I$ doubles, $S_V$ stays unchanged
c) Both stay unchanged
d) $S_I$ stays unchanged, $S_V$ halves

8. **[Conceptual]** Connecting a real finite-resistance voltmeter in parallel across a resistor $R$ causes the measured voltage across $R$ to be:
a) Exactly equal to true voltage
b) Slightly higher than true voltage
c) Slightly lower than true voltage
d) Infinite

9. **[Conceptual]** A metre bridge balances at $l = 40\text{ cm}$ with $R_1 = 20\Omega$ in the left gap. The unknown resistance $R_2$ in the right gap is:
a) $13.3\Omega$
b) $20\Omega$
c) $30\Omega$
d) $40\Omega$

10. **[Conceptual]** A galvanometer ($G = 20\Omega, I_g = 10\text{ mA}$) is converted into a $5\text{ V}$ voltmeter. The series resistance $R_s$ required is:
a) $500\Omega$
b) $480\Omega$
c) $520\Omega$
d) $20\Omega$

11. **[JEE Main 2026 Jan — 24 January Shift 2]** A moving coil galvanometer of resistance $100\Omega$ shows full-scale deflection for a current of $1\text{ mA}$. The resistance required to convert it into an ammeter reading up to $5\text{ mA}$ is:
a) $0.5\Omega$
b) $2.5\Omega$
c) $10\Omega$
d) $25\Omega$

12. **[JEE Main 2026 Jan — 24 January Shift 2]** In a metre bridge experiment, $2\Omega$ and $3\Omega$ are connected in the left and right gaps, respectively. When an unknown resistance $x\Omega$ is connected in parallel to the $3\Omega$ resistance, the null point shifts by $10\text{ cm}$ to the right. The value of $x$ is:
a) $2\Omega$
b) $4\Omega$
c) $6\Omega$
d) $8\Omega$

13. **[JEE Main 2026 Jan — 22 January Shift 1]** A metre bridge with resistances $R_1$ (left) and $R_2$ (right) balances at $40\text{ cm}$ from the left end. The null point shifts to $50\text{ cm}$ when $16\Omega$ is connected in parallel to $R_2$. The values of $R_1$ and $R_2$ are:
a) $R_2 = 4\Omega, R_1 = 4/3\Omega$
b) $R_2 = 16\Omega, R_1 = 16/3\Omega$
c) $R_2 = 12\Omega, R_1 = 12/3\Omega$
d) $R_2 = 8\Omega, R_1 = 16/3\Omega$

14. **[JEE Main 2026 Jan — 24 January Shift 1]** Two resistors $2\Omega$ and $3\Omega$ sit in the left and right gaps of a metre bridge. When an unknown resistor is connected in parallel with the $3\Omega$ resistor, the null point shifts by $22.5\text{ cm}$ toward the right end. The unknown resistance is:
a) $2\Omega$
b) $1\Omega$
c) $4\Omega$
d) $3\Omega$

15. **[JEE Main 2026 Jan — 24 January Shift 1]** Two resistors of $100\Omega$ each are connected in series with a $9\text{ V}$ battery. A voltmeter of $400\Omega$ resistance is connected to measure the voltage drop across one of the resistors. The voltmeter reading is:
a) $2\text{ V}$
b) $3\text{ V}$
c) $4\text{ V}$
d) $4.5\text{ V}$

### Answer Key (Topic 12.5)

1. b
2. b
3. c
4. b
5. c
6. b
7. b
8. c
9. c
10. b
11. d
12. c
13. d
14. a
15. c

### Step-by-Step Solutions (Topic 12.5)

1. **b:** A low-resistance shunt in parallel diverts excess current around the sensitive coil.
2. **b:** Ideal ammeter adds zero drop ($R_A = 0$); ideal voltmeter draws zero current ($R_V = \infty$).
3. **c:** Resistance per cm cancels out in $\frac{rl}{r(100 - l)}$, so balance point $l$ is unchanged.
4. **b:** $S = \frac{G}{n - 1} = \frac{G}{10 - 1} = \frac{G}{9}$.
5. **c:** Parallel combination $R_A = \frac{GS}{G+S}$ is always strictly less than the smaller resistor ($S$).
6. **b:** Shunting $R_2$ drops $R_2'$, increasing $R_1/R_2'$, so $l/(100-l)$ rises ($l$ shifts right).
7. **b:** $S_I = NBA/C$ doubles, while $S_V = S_I/R$ stays unchanged because $R$ also doubles.
8. **c:** Finite $R_V$ lowers the parallel branch resistance, reducing its voltage share below the open-circuit value.
9. **c:** $\frac{20}{R_2} = \frac{40}{60} = \frac{2}{3} \implies R_2 = 30\Omega$.
10. **b:** $R_s = \frac{5}{0.01} - 20 = 500 - 20 = 480\Omega$.
11. **d:** $n = 5\text{ mA}/1\text{ mA} = 5 \implies S = \frac{100}{5 - 1} = 25\Omega$.
12. **c:** Initially $\frac{2}{3} = \frac{l}{100-l} \implies l = 40\text{ cm}$. New balance at $50\text{ cm}$ gives $R_2' = 2\Omega = \frac{3x}{3+x} \implies 6 + 2x = 3x \implies x = 6\Omega$.
13. **d:** $\frac{R_1}{R_2} = \frac{40}{60} = \frac{2}{3}$. At $50\text{ cm}$: $R_1 = \frac{16R_2}{16 + R_2}$. Equate: $\frac{2}{3}R_2 = \frac{16R_2}{16+R_2} \implies 32 + 2R_2 = 48 \implies R_2 = 8\Omega$, $R_1 = 16/3\Omega$.
14. **a:** Initial $l_1 = 40\text{ cm}$; new $l_2 = 40 + 22.5 = 62.5\text{ cm}$. $\frac{2(3+R)}{3R} = \frac{62.5}{37.5} = \frac{5}{3} \implies 6 + 2R = 5R \implies R = 2\Omega$.
15. **c:** $100\Omega \parallel 400\Omega = 80\Omega$. Total $R = 100 + 80 = 180\Omega$. $I = 9/180 = 0.05\text{ A}$. Voltmeter reads $0.05 \times 80 = 4\text{ V}$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 28 January Shift 2]** Which one of the following is NOT a physically measurable quantity at a single isolated point?
a) Absolute voltage
b) Resistance
c) Displacement current
d) Voltage difference

2. **[JEE Main 2025 Apr]** The battery of a mobile phone is rated as $4.2\text{ V}, 5800\text{ mAh}$. How much energy is stored in it when fully charged?
a) $43.8\text{ kJ}$
b) $48.7\text{ kJ}$
c) $87.7\text{ kJ}$
d) $24.4\text{ kJ}$

3. **[JEE Main 2025 Apr]** There are $n$ identical electric bulbs, each designed to draw power $p$ independently from the mains supply. When joined in series across the same mains supply, the total power drawn is:
a) $np$
b) $p/n^2$
c) $p/n$
d) $p$

4. **[JEE Main 2025 Jan]** To harvest heat energy from a temperature difference and convert it into electrical energy, the material should have:
a) High thermal conductivity and high electrical conductivity
b) Low thermal conductivity and low electrical conductivity
c) High thermal conductivity and low electrical conductivity
d) Low thermal conductivity and high electrical conductivity

5. **[JEE Main 2025 Jan]** Statement-I: The equivalent EMF of two non-ideal batteries connected in parallel is smaller than either of the two EMFs. Statement-II: The equivalent internal resistance of two non-ideal batteries connected in parallel is smaller than the internal resistance of either battery. Choose the correct option:
a) Both Statement-I and Statement-II are false
b) Statement-I is false but Statement-II is true
c) Both Statement-I and Statement-II are true
d) Statement-I is true but Statement-II is false

6. **[JEE Main 2025 Jan]** A galvanometer of coil resistance $30\Omega$ needs $20\text{ mA}$ for full-scale deflection. To measure up to $3\text{ A}$, the shunt resistance added is $30/X\Omega$, where $X$ is:
a) $596$
b) $149$
c) $298$
d) $447$

7. **[JEE Main 2024 Apr — 04 April Shift 2]** An electric bulb rated $50\text{ W}$–$200\text{ V}$ is connected across a $100\text{ V}$ supply. The power dissipation of the bulb is:
a) $25\text{ W}$
b) $12.5\text{ W}$
c) $50\text{ W}$
d) $100\text{ W}$

8. **[JEE Main 2024 Apr — 05 April Shift 2]** A galvanometer of resistance $100\Omega$ when connected in series with $400\Omega$ measures up to $10\text{ V}$. The shunt resistance required to convert the galvanometer into an ammeter reading up to $10\text{ A}$ is $x\times 10^{-2}\Omega$. The value of $x$ is:
a) $2$
b) $800$
c) $20$
d) $200$

9. **[JEE Main 2024 Apr — 08 April Shift 2]** Water boils in an electric kettle in $20$ minutes after being switched on. Using the same mains supply, the length of the heating element should be:
a) Decreased to $3/4$ times its initial length (to boil in $15$ min)
b) Increased to $4/3$ times its initial length (to boil in $15$ min)
c) Decreased to $4/3$ times its initial length (to boil in $15$ min)
d) Increased to $3/4$ times its initial length (to boil in $15$ min)

10. **[JEE Main 2024 Apr — 09 April Shift 1]** A galvanometer has a coil resistance $200\Omega$ with full-scale deflection at $20\mu\text{A}$. The shunt resistance to use it as an ammeter of range $0$–$20\text{ mA}$ is:
a) $0.40\Omega$
b) $0.20\Omega$
c) $0.50\Omega$
d) $0.10\Omega$

11. **[JEE Main 2024 Jan — 01 February Shift 1]** A galvanometer has a resistance of $50\Omega$ and allows maximum current of $5\text{ mA}$. It can be converted into a voltmeter up to $100\text{ V}$ by connecting in series a resistor of:
a) $5975\Omega$
b) $20050\Omega$
c) $19950\Omega$
d) $19500\Omega$

12. **[JEE Main 2024 Jan — 27 January Shift 1]** A wire of length $10\text{ cm}$ and radius $\sqrt{7}\times 10^{-4}\text{ m}$ sits in the right gap of a metre bridge. With $4.5\Omega$ in the left gap, the balance point is at $60\text{ cm}$ from the left end. If resistivity is $R\times 10^{-7}\Omega\cdot\text{m}$, then $R$ is ($\pi = 22/7$):
a) $63$
b) $70$
c) $66$
d) $35$

13. **[JEE Main 2024 Jan — 29 January Shift 1]** A galvanometer of coil resistance $10\Omega$ shows full-scale deflection at $3\text{ mA}$. For it to measure $8\text{ A}$, the shunt should be approximately:
a) $3\times 10^{-3}\Omega$
b) $4.85\times 10^{-3}\Omega$
c) $3.75\times 10^{-3}\Omega$
d) $2.75\times 10^{-3}\Omega$

14. **[JEE Main 2024 Jan — 29 January Shift 1]** The deflection in a moving coil galvanometer falls from $25$ divisions to $5$ divisions when a shunt of $24\Omega$ is applied. The resistance of the galvanometer coil is:
a) $12\Omega$
b) $96\Omega$
c) $48\Omega$
d) $100\Omega$

15. **[JEE Main 2024 Jan — 30 January Shift 1]** An electric toaster has resistance $60\Omega$ at room temperature ($27^\circ\text{C}$). Connected to a $220\text{ V}$ supply, steady current reaches $2.75\text{ A}$. If $\alpha = 2\times 10^{-4}/^\circ\text{C}$, the final temperature of the toaster is around:
a) $694^\circ\text{C}$
b) $1235^\circ\text{C}$
c) $1694^\circ\text{C}$
d) $1667^\circ\text{C}$

16. **[JEE Main 2024 Jan — 30 January Shift 1]** Two cells are connected in opposition: cell $E_1$ ($8\text{ V}, 2\Omega$) and cell $E_2$ ($2\text{ V}, 4\Omega$). The terminal potential difference across cell $E_2$ is:
a) $2\text{ V}$
b) $4\text{ V}$
c) $6\text{ V}$
d) $8\text{ V}$

17. **[JEE Main 2024 Jan — 30 January Shift 2]** When a potential difference $V$ is applied across a wire of resistance $R$, it dissipates power $W$. If the wire is cut into two halves and these halves are connected in parallel across the same supply $V$, the power dissipation becomes:
a) $W/4$
b) $W/2$
c) $2W$
d) $4W$

18. **[JEE Main 2024 Jan — 30 January Shift 2]** Two resistances of $100\Omega$ and $200\Omega$ are connected in series with a $4\text{ V}$ battery of negligible internal resistance. A voltmeter across the $100\Omega$ resistor reads $1\text{ V}$. The resistance of the voltmeter is:
a) $100\Omega$
b) $150\Omega$
c) $200\Omega$
d) $300\Omega$

19. **[JEE Main 2024 Jan — 31 January Shift 2]** The resistance per cm of a metre bridge wire is $r$, balancing at $40\text{ cm}$ from the left with $25\Omega$ in the right gap. If replaced by a wire of $2r$ per cm with the same settings, the new balancing length is:
a) $20\text{ cm}$
b) $10\text{ cm}$
c) $80\text{ cm}$
d) $40\text{ cm}$

20. **[JEE Main 2024 Jan — 31 January Shift 2]** By what percentage will the illumination (power) of a resistive lamp decrease if the current drops by $20\%$?
a) $46\%$
b) $26\%$
c) $36\%$
d) $56\%$

21. **[Practice]** A wire of $16\Omega$ is stretched until its length doubles. What is its new resistance?
a) $32\Omega$
b) $64\Omega$
c) $8\Omega$
d) $4\Omega$

22. **[Practice]** Current $I(t) = 4t\text{ A}$ flows through a conductor from $t = 0$ to $t = 5\text{ s}$. Total charge transferred is:
a) $20\text{ C}$
b) $40\text{ C}$
c) $50\text{ C}$
d) $100\text{ C}$

23. **[Practice]** Two resistors $4\Omega$ and $12\Omega$ are connected in parallel across a $12\text{ V}$ battery. Total power drawn from the battery is:
a) $12\text{ W}$
b) $24\text{ W}$
c) $48\text{ W}$
d) $36\text{ W}$

24. **[Practice]** A $10\text{ V}$ battery of internal resistance $2\Omega$ delivers current to a variable load $R$. Maximum power delivered to $R$ is:
a) $12.5\text{ W}$
b) $25\text{ W}$
c) $50\text{ W}$
d) $5\text{ W}$

25. **[Practice]** What is the equivalent resistance between two adjacent corners of a uniform wire bent into a regular square of total resistance $16\Omega$?
a) $2\Omega$
b) $3\Omega$
c) $4\Omega$
d) $8\Omega$

26. **[Practice]** In a wire, if the drift velocity of electrons is doubled while free electron density $n$ and area $A$ stay unchanged, the current:
a) Halves
b) Stays constant
c) Doubles
d) Quadruples

27. **[Practice]** Which combination of resistors of $2\Omega, 3\Omega, 6\Omega$ gives an equivalent resistance of $4\Omega$?
a) All in series
b) All in parallel
c) $3\Omega$ in parallel with $6\Omega$, combined in series with $2\Omega$
d) $2\Omega$ in parallel with $6\Omega$, combined in series with $3\Omega$

28. **[Practice]** A battery has EMF $12\text{ V}$. When delivering $2\text{ A}$ to a load, terminal voltage reads $10\text{ V}$. Its internal resistance is:
a) $0.5\Omega$
b) $1\Omega$
c) $2\Omega$
d) $5\Omega$

29. **[Practice]** Specific resistance (resistivity) of a metallic wire depends on:
a) Length only
b) Cross-sectional area only
c) Material and temperature
d) Applied voltage

30. **[Practice]** Two identical heater filaments connected in parallel take $12\text{ min}$ to boil water. In series across the same supply, they take:
a) $3\text{ min}$
b) $6\text{ min}$
c) $24\text{ min}$
d) $48\text{ min}$

31. **[Practice]** If $5$ resistors of $5\Omega$ each are arranged to give maximum and minimum resistance, the ratio $R_{\max} : R_{\min}$ is:
a) $5 : 1$
b) $10 : 1$
c) $25 : 1$
d) $125 : 1$

32. **[Practice]** A galvanometer of $90\Omega$ is converted into an ammeter reading $10$ times its full-scale current $I_g$. The shunt resistance required is:
a) $9\Omega$
b) $10\Omega$
c) $81\Omega$
d) $900\Omega$

33. **[Practice]** Two non-ideal cells $(6\text{ V}, 2\Omega)$ and $(12\text{ V}, 4\Omega)$ are connected in parallel with aiding polarities. Their equivalent EMF is:
a) $9\text{ V}$
b) $8\text{ V}$
c) $10\text{ V}$
d) $18\text{ V}$

34. **[Practice]** An electric iron draws $5\text{ A}$ from a $220\text{ V}$ supply for $10$ seconds. Heat produced in calories (take $J = 4.4\text{ J/cal}$) is:
a) $1100\text{ cal}$
b) $2500\text{ cal}$
c) $5000\text{ cal}$
d) $11000\text{ cal}$

35. **[Practice]** Twelve wires of $12\Omega$ each form a cube. Equivalent resistance across a face diagonal is:
a) $7\Omega$
b) $9\Omega$
c) $10\Omega$
d) $12\Omega$

36. **[Practice]** In a balanced Wheatstone bridge with arms $P = 10\Omega, Q = 20\Omega, R = 15\Omega$, the fourth arm $S$ must be:
a) $10\Omega$
b) $25\Omega$
c) $30\Omega$
d) $45\Omega$

37. **[Practice]** Copper has conductivity $\sigma = 6\times 10^7\text{ S/m}$. What electric field produces a current density $J = 1.2\times 10^6\text{ A/m}^2$?
a) $0.02\text{ V/m}$
b) $0.2\text{ V/m}$
c) $2.0\text{ V/m}$
d) $50\text{ V/m}$

38. **[Practice]** A metre bridge balances at $25\text{ cm}$ from the left end. If the right-gap resistor is $30\Omega$, the left-gap resistor is:
a) $10\Omega$
b) $15\Omega$
c) $45\Omega$
d) $90\Omega$

39. **[Practice]** A $60\text{ W}$–$120\text{ V}$ bulb has filament resistance equal to:
a) $2\Omega$
b) $120\Omega$
c) $240\Omega$
d) $7200\Omega$

40. **[Practice]** A carbon resistor ($50\Omega, \alpha = -5\times 10^{-4}/^\circ\text{C}$) sits in series with a copper resistor ($\alpha = +4\times 10^{-3}/^\circ\text{C}$). What copper resistance keeps the total constant with temperature?
a) $6.25\Omega$
b) $12.5\Omega$
c) $25\Omega$
d) $400\Omega$

### Answer Key (Unit-End Practice Set)

1. a
2. c
3. c
4. d
5. b
6. b
7. b
8. c
9. a
10. b
11. c
12. c
13. c
14. b
15. c
16. c
17. d
18. c
19. d
20. c
21. b
22. c
23. c
24. a
25. b
26. c
27. c
28. b
29. c
30. d
31. c
32. b
33. b
34. b
35. b
36. c
37. a
38. a
39. c
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **a:** Absolute voltage at one isolated point depends on arbitrary zero reference; only potential *difference* between two points is directly measurable.
2. **c:** $E = Vq = 4.2 \times (5.8\times 3600) = 87696\text{ J} \approx 87.7\text{ kJ}$.
3. **c:** Each bulb has $R = V^2/p$. In series, $R_{\text{tot}} = nR$, so $P_s = V^2/(nR) = p/n$.
4. **d:** Harvested temperature gradient needs low thermal conductivity (preserve $\Delta T$) and high electrical conductivity (minimize $I^2 R$ loss).
5. **b:** Parallel equivalent EMF is a weighted average lying *between* $\mathcal{E}_1$ and $\mathcal{E}_2$ (so I is false). Parallel $r_{\text{eq}}$ is smaller than both $r_1$ and $r_2$ (II is true).
6. **b:** $S = \frac{I_g G}{I - I_g} = \frac{0.02\times 30}{3 - 0.02} = \frac{0.6}{2.98} = \frac{30}{149}\Omega \implies X = 149$.
7. **b:** $P \propto V^2$. Dropping from $200\text{ V}$ to $100\text{ V}$ cuts power to $50/4 = 12.5\text{ W}$.
8. **c:** $I_g = \frac{10}{100 + 400} = 0.02\text{ A}$. Shunt $S = \frac{0.02\times 100}{10 - 0.02} \approx 0.20\Omega = 20\times 10^{-2}\Omega \implies x = 20$.
9. **a:** Fixed supply $V$ and water energy give $t \propto R \propto L$. So $L_2/L_1 = 15/20 = 3/4$ (decreased to $3/4$).
10. **b:** $S = \frac{20\times 10^{-6}\times 200}{20\times 10^{-3} - 20\times 10^{-6}} \approx 0.20\Omega$.
11. **c:** $R_s = \frac{100}{5\times 10^{-3}} - 50 = 20000 - 50 = 19950\Omega$.
12. **c:** $\frac{4.5}{R} = \frac{60}{40} \implies R = 3\Omega$. $\rho = \frac{3\times (22/7)\times 7\times 10^{-8}}{0.1} = 66\times 10^{-7}\Omega\cdot\text{m} \implies R = 66$.
13. **c:** $S = \frac{3\times 10^{-3}\times 10}{8 - 0.003} \approx 3.75\times 10^{-3}\Omega$.
14. **b:** Deflection drops $25\to 5$ ($n = 5$), so $G = (5 - 1)(24) = 96\Omega$.
15. **c:** $R_T = 220/2.75 = 80\Omega$. $80 = 60[1 + 2\times 10^{-4}(T - 27)] \implies T - 27 \approx 1667 \implies T \approx 1694^\circ\text{C}$.
16. **c:** $I = \frac{8 - 2}{2 + 4} = 1\text{ A}$ charging $E_2$. Thus $V_2 = 2 + 1(4) = 6\text{ V}$.
17. **d:** Halving and paralleling drops $R$ to $(R/2)/2 = R/4$, quadrupling power to $4W$.
18. **c:** Across $200\Omega$ is $3\text{ V}$, so $R_{\text{pair}} = \frac{200}{3}\Omega$. Solving $\frac{100 R_V}{100 + R_V} = \frac{200}{3}$ gives $R_V = 200\Omega$.
19. **d:** Resistance per cm cancels out of the bridge ratio, leaving the balance point at $40\text{ cm}$.
20. **c:** $P \propto I^2 \implies P' = (0.8)^2 P = 0.64P$, a decrease of $36\%$.
21. **b:** Stretching $2\times$ gives $R' = 2^2 R = 4(16) = 64\Omega$.
22. **c:** $q = \int_0^5 4t\,dt = [2t^2]_0^5 = 50\text{ C}$.
23. **c:** $R_p = \frac{4\times 12}{16} = 3\Omega$. $P = V^2/R_p = 144/3 = 48\text{ W}$.
24. **a:** $P_{\max} = \frac{\mathcal{E}^2}{4r} = \frac{100}{8} = 12.5\text{ W}$.
25. **b:** Each side is $4\Omega$. Across adjacent corners: $12\Omega \parallel 4\Omega = \frac{48}{16} = 3\Omega$.
26. **c:** $I = neAv_d \propto v_d$, so doubling $v_d$ doubles $I$.
27. **c:** $(3\Omega \parallel 6\Omega) = 2\Omega$; in series with $2\Omega$ gives $2 + 2 = 4\Omega$.
28. **b:** $r = \frac{\mathcal{E} - V}{I} = \frac{12 - 10}{2} = 1\Omega$.
29. **c:** Resistivity is an intrinsic property depending only on material and temperature.
30. **d:** $R_s = 4R_p$, so boiling time quadruples: $4\times 12 = 48\text{ min}$.
31. **c:** $R_{\max}/R_{\min} = n^2 = 5^2 = 25 : 1$.
32. **b:** $S = \frac{G}{n - 1} = \frac{90}{10 - 1} = 10\Omega$.
33. **b:** $\mathcal{E}_{\text{eq}} = \frac{6(4) + 12(2)}{2 + 4} = \frac{48}{6} = 8\text{ V}$.
34. **b:** $H = \frac{VIt}{J} = \frac{220\times 5\times 10}{4.4} = 2500\text{ cal}$.
35. **b:** Face diagonal $= \frac{3}{4}r = \frac{3}{4}(12) = 9\Omega$.
36. **c:** $P/Q = R/S \implies 10/20 = 15/S \implies S = 30\Omega$.
37. **a:** $E = J/\sigma = \frac{1.2\times 10^6}{6\times 10^7} = 0.02\text{ V/m}$.
38. **a:** $\frac{R_1}{30} = \frac{25}{75} = \frac{1}{3} \implies R_1 = 10\Omega$.
39. **c:** $R = \frac{V^2}{P} = \frac{120^2}{60} = 240\Omega$.
40. **a:** $R_{\text{Cu}}\alpha_{\text{Cu}} = |R_C\alpha_C| \implies R_{\text{Cu}} = \frac{50(5\times 10^{-4})}{4\times 10^{-3}} = 6.25\Omega$.
