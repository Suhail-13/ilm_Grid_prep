# Unit 13: Magnetic Effects of Current and Magnetism (Sequence 13 of 20 — Official Unit 13)

> **Prerequisite Note:** Review **Unit 01** (vector cross products $\hat i \times \hat j = \hat k$ and right-hand rule), **Unit 02** (uniform circular motion $mv^2/r$), **Unit 11** (electric dipoles—magnetic dipoles share identical torque/energy formulas!), and **Unit 12** (electric current and galvanometer circuits). Note: **Cyclotron** and **Earth's magnetic dip/declination** are excluded from the official JEE Main 2027 syllabus, so this unit focuses strictly on current in-syllabus topics.

## Complete List of JEE Main Topics in Unit 13

- Biot-Savart law and its application to current-carrying straight segments, circular loops (centre and axis), arcs, and regular polygons.
- Ampere's circuital law and its applications to infinitely long straight wire (inside and outside), coaxial cable, and straight solenoid (plus magnetic energy density).
- Force on a moving charge in uniform magnetic and electric fields (Lorentz force): circular and helical paths, pitch, and velocity selector.
- Force on a current-carrying conductor in a uniform magnetic field, force between two parallel current-carrying conductors (definition of ampere), torque experienced by a current loop, and moving coil galvanometer (current and voltage sensitivity).
- Bar magnet as an equivalent solenoid, magnetic field lines (no monopoles), magnetic dipole moment, torque and potential energy in a uniform magnetic field, magnetization, susceptibility, permeability, and para-, dia-, and ferromagnetic substances (Curie temperature and domains).

---

## Topic 13.1: Biot-Savart Law & Magnetic Field of Currents

### Full Detailed Explanation

#### Everyday Intuition

Every moving electric charge creates an invisible swirling magnetic field around itself—think of holding a straight wire carrying current and wrapping your **right-hand fingers** around it while your thumb points along the current: your curling fingers show the exact looping direction of the magnetic field $\vec B$! Bend that wire into a circular loop and all the swirls reinforce straight through the middle, turning an ordinary copper coil into a strong electromagnet.

#### Step-by-Step Concept Mechanism

1. **Biot-Savart Law:**
   - Magnetic field $d\vec B$ at displacement $\vec r$ from a tiny current element $I\,d\vec l$:
     $$d\vec B = \frac{\mu_0}{4\pi}\frac{I(d\vec l \times \vec r)}{r^3}, \qquad |d\vec B| = \frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^2}$$
     where $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T}\cdot\text{m/A}$ ($\mu_0 = 4\pi\times 10^{-7}\text{ T}\cdot\text{m/A}$), unit **tesla (T)** ($1\text{ T} = 10^4\text{ G}$).
   - Notice: Along the line of the wire ($\theta = 0^\circ$ or $180^\circ$), $d\vec B = \vec 0$!

2. **Straight Current-Carrying Wire (Finite & Infinite):**
   - At perpendicular distance $d$ from a straight wire whose ends subtend angles $\theta_1, \theta_2$ to the perpendicular:
     $$B = \frac{\mu_0 I}{4\pi d}(\sin\theta_1 + \sin\theta_2)$$
   - **Infinite wire** ($\theta_1 = \theta_2 = 90^\circ$): $B = \frac{\mu_0 I}{2\pi d}$.
   - **Semi-infinite wire** (point opposite one end, $\theta_1 = 90^\circ, \theta_2 = 0^\circ$): $B = \frac{\mu_0 I}{4\pi d}$.

3. **Regular $n$-Sided Polygon Loop of Current $I$:**
   - Distance from center to any side: $d = \frac{a}{2\tan(\pi/n)}$ (or circumradius $R\cos(\pi/n)$), with $\theta_1 = \theta_2 = \frac{\pi}{n}$:
     $$B_{\text{center}} = n\cdot \frac{\mu_0 I}{4\pi d}\cdot 2\sin\frac{\pi}{n} = \frac{n\mu_0 I}{\pi a}\sin\frac{\pi}{n}\tan\frac{\pi}{n}$$
   - **Equilateral triangle ($n=3$, side $a$):** $d = \frac{a}{2\sqrt{3}}$, $\theta_1 = \theta_2 = 60^\circ \implies B = \frac{9\mu_0 I}{2\pi a}$.
   - **Square ($n=4$, side $a$):** $d = \frac{a}{2}$, $\theta_1 = \theta_2 = 45^\circ \implies B = \frac{2\sqrt{2}\,\mu_0 I}{\pi a}$.

4. **Circular Arc & Circular Loop (Centre and Axis):**
   - Circular arc of radius $R$ subtending angle $\theta$ (in **radians**!) at center:
     $$B_{\text{arc}} = \frac{\mu_0 I \theta}{4\pi R}$$
     (Full loop $\theta = 2\pi \implies \frac{\mu_0 I}{2R}$; semicircle $\theta = \pi \implies \frac{\mu_0 I}{4R}$; $N$ turns multiply by $N$!)
   - **On the axis of a circular coil** (radius $R$, $N$ turns, axial distance $x$):
     $$B_{\text{axis}} = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}} = B_{\text{center}}\sin^3\theta$$
     where $\sin\theta = \frac{R}{\sqrt{R^2 + x^2}}$!

5. **Superposition of Loops & Split-Current Zero-Field Trick:**
   - Two identical perpendicular coils carrying $I_1, I_2$ with coinciding centers give $B_{\text{net}} = \sqrt{B_1^2 + B_2^2}$.
   - **Uniform wire loop fed at two points $A, B$** (e.g., circle or square): Currents split inversely to arc length ($I_1 L_1 = I_2 L_2$), so their opposite fields at the **center cancel strictly to ZERO**. For a **circular** loop of uniform wire, $B_1 \propto I_1 L_1$ and $B_2 \propto I_2 L_2$ always cancel to **ZERO**. For a **square** loop, the perpendicular distance is $d = a/2$ for all four sides, so $I_1 L_1 = I_2 L_2$ **also cancels to ZERO**.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr131" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr131b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Biot-Savart Law: Finite Straight Wire &amp; Circular Loop Axial Field</text>
  <!-- Left: Finite wire -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">FINITE STRAIGHT WIRE</text>
  <line x1="78" y1="64" x2="78" y2="190" stroke="#DC2626" stroke-width="3" marker-end="url(#arr131)"/>
  <text x="66" y="130" text-anchor="end" font-size="10" font-weight="bold" fill="#DC2626">I</text>
  <line x1="78" y1="126" x2="210" y2="126" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="144" y="119" text-anchor="middle" font-size="9" fill="#64748B">d</text>
  <line x1="78" y1="68" x2="210" y2="126" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="3 2"/>
  <line x1="78" y1="186" x2="210" y2="126" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="172" y="116" font-size="9" fill="#2563EB">θ₁</text>
  <text x="172" y="142" font-size="9" fill="#2563EB">θ₂</text>
  <circle cx="210" cy="126" r="5" fill="#0F9D58"/>
  <text x="220" y="130" font-size="10" font-weight="bold" fill="#0F9D58">P (⊗)</text>
  <text x="150" y="212" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">B = (μ₀I / 4πd)(sinθ₁ + sinθ₂)</text>
  <text x="150" y="227" text-anchor="middle" font-size="8" fill="#64748B">Infinite: μ₀I/2πd | Semi-inf: μ₀I/4πd</text>
  <!-- Divider -->
  <line x1="296" y1="36" x2="296" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Circular Loop Axis -->
  <text x="468" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">CIRCULAR LOOP AXIS (R)</text>
  <ellipse cx="384" cy="126" rx="22" ry="56" fill="none" stroke="#DC2626" stroke-width="2.5"/>
  <line x1="384" y1="126" x2="574" y2="126" stroke="currentColor" stroke-width="1.4"/>
  <line x1="384" y1="70" x2="384" y2="126" stroke="#B8860B" stroke-width="1.8"/>
  <text x="372" y="102" text-anchor="end" font-size="10" font-weight="bold" fill="#B8860B">R</text>
  <line x1="384" y1="70" x2="528" y2="126" stroke="#64748B" stroke-width="1.3" stroke-dasharray="3 2"/>
  <text x="456" y="142" text-anchor="middle" font-size="10" fill="currentColor">x</text>
  <circle cx="528" cy="126" r="4" fill="#2563EB"/>
  <line x1="528" y1="126" x2="584" y2="126" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr131b)"/>
  <text x="560" y="114" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">B(x)</text>
  <text x="498" y="118" font-size="9" fill="#64748B">θ</text>
  <text x="468" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">B(x) = μ₀NIR² / [2(R²+x²)^(3/2)]</text>
  <text x="468" y="214" text-anchor="middle" font-size="9" fill="#0F9D58">B(x) / B_center = [1 + (x/R)²]^(-3/2) = sin³θ</text>
  <text x="468" y="229" text-anchor="middle" font-size="8" fill="#64748B">x = R ⇒ B_c/2√2 | x = √3R ⇒ B_c/8</text>
</svg>

#### Formulas, Symbols & Conditions

- **Biot-Savart:** $d\vec B = \frac{\mu_0}{4\pi}\frac{I(d\vec l \times \vec r)}{r^3}$; $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T}\cdot\text{m/A}$.
- **Straight wire:** $B = \frac{\mu_0 I}{4\pi d}(\sin\theta_1 + \sin\theta_2)$.
- **Circular arc ($\theta$ rad):** $B = \frac{\mu_0 I\theta}{4\pi R}$; full loop $B_c = \frac{\mu_0 NI}{2R}$.
- **Axial ratio:** $\frac{B(x)}{B_c} = \left(1 + \frac{x^2}{R^2}\right)^{-3/2}$.
- **Rotating charged ring** ($N$ charges $q$, angular speed $\omega$): Equivalent current $I = \frac{Nq\omega}{2\pi}$.

#### Common Mistakes & Traps

- **Forgetting factor of $\pi$ in $B_c$ vs $B_{\text{wire}}$:** Circular loop center is $\frac{\mu_0 I}{2R}$ (**NO $\pi$** in denominator!). Straight infinite wire is $\frac{\mu_0 I}{2\pi d}$ (**HAS $\pi$**!).
- **Using degrees instead of radians in arc formula:** For a $60^\circ$ arc, substitute $\theta = \pi/3$, NOT $60$!
- **Adding perpendicular coil fields algebraically:** Two coils in mutually perpendicular planes create perpendicular $\vec B$ vectors, so combine via $\sqrt{B_1^2 + B_2^2}$.
- **Confusing $\vec B$ at $x = R$:** Ratio is $(1 + 1)^{-3/2} = \frac{1}{2\sqrt{2}}$, so $B_c / B(R) = \sqrt{8} : 1$!

#### JEE Main Speed Shortcuts

- **Triad of famous axial ratios:**
  - $x = \frac{3}{4}R \implies B/B_c = (4/5)^3 = \frac{64}{125}$.
  - $x = R \implies B/B_c = \frac{1}{2\sqrt{2}} = \frac{1}{\sqrt{8}}$.
  - $x = \sqrt{3}R \implies B/B_c = \frac{1}{8}$.
- **Uniform loop split by unequal arcs (remember!):** Current splits so $I_1 R_1 = I_2 R_2 \implies I_1 L_1 = I_2 L_2 \implies B_{\text{net}} = 0$ at center of any regular uniform loop fed at two corners (with equal-perpendicular-distance geometry like circle/square)!
- **Electron orbiting nucleus (H-atom):** $I = \frac{ev}{2\pi r} \implies B = \frac{\mu_0 ev}{4\pi r^2}$.

### Solved Examples (Topic 13.1)

#### Example 1 (Class 10 Foundation — Semicircular Arc)
A wire carrying $14\text{ A}$ forms a semicircle of radius $2.2\text{ cm}$ ($\pi = 22/7$). Find $B$ at the center.

- **Solution:**
  1. $B = \frac{\mu_0 I}{4R} = \frac{4\pi\times 10^{-7}\times 14}{4\times 2.2\times 10^{-2}} = \frac{(22/7)\times 14\times 10^{-5}}{2.2} = \frac{44\times 10^{-5}}{2.2} = 2\times 10^{-4}\text{ T}$.

#### Example 2 (Concept Check — Axial Field at $x = R$)
The magnetic field at the center of a circular coil of radius $R$ is $B_c$. Find the ratio $B_c / B(R)$ on its axis.

- **Solution:**
  1. $\frac{B_c}{B(R)} = \left(1 + \frac{R^2}{R^2}\right)^{3/2} = 2^{3/2} = \sqrt{8} : 1$.

#### Example 3 (Intermediate — Current Element Vector Form)
An element $\Delta\vec l = 1\text{ cm}\,\hat i$ at the origin carries $10\text{ A}$. Find $\vec B$ at $(0, 0.5\text{ m}, 0)$.

- **Solution:**
  1. $\Delta\vec l \times \hat r = (0.01\hat i) \times \hat j = 0.01\hat k$.
  2. $\vec B = \frac{10^{-7}\times 10\times 0.01}{(0.5)^2}\hat k = \frac{10^{-8}}{0.25}\hat k = 4\times 10^{-8}\hat k\text{ T}$.

#### Example 4 (JEE Main Level — Concentric Opposing Semicircles)
Two concentric semicircular arcs of radii $R_1 = 6\pi\text{ m}$ and $R_2 = 4\pi\text{ m}$ joined by straight radial segments carry $I = 12\text{ A}$ in opposite senses around $O$. Find $B$ at $O$.

- **Solution:**
  1. Radial straight segments aim directly at $O$ ($\theta = 0^\circ \implies B = 0$).
  2. $B_{\text{net}} = \frac{\mu_0 I}{4}\left(\frac{1}{R_2} - \frac{1}{R_1}\right) = \frac{4\pi\times 10^{-7}(12)}{4}\left(\frac{1}{4\pi} - \frac{1}{6\pi}\right) = 12\pi\times 10^{-7}\left(\frac{1}{12\pi}\right) = 1\times 10^{-7}\text{ T}$.

#### Example 5 (JEE Main Level — Regular Hexagon Loop)
A wire of length $4\pi\text{ m}$ is bent into a regular hexagon carrying current $4\pi\sqrt{3}\text{ A}$. Find $B$ at the center (in units of $10^{-7}\text{ T}$).

- **Solution:**
  1. Side $a = \frac{4\pi}{6} = \frac{2\pi}{3}\text{ m}$; apothem (perpendicular distance) $d = \frac{a\sqrt{3}}{2} = \frac{\pi\sqrt{3}}{3}\text{ m}$.
  2. Each side subtends $60^\circ$ ($\theta_1 = \theta_2 = 30^\circ$, $\sin 30^\circ = 1/2$).
  3. $B = 6\cdot \frac{10^{-7}\times 4\pi\sqrt{3}}{\pi\sqrt{3}/3}\left(\frac{1}{2} + \frac{1}{2}\right) = 6\times 12\times 10^{-7} = 72\times 10^{-7}\text{ T}$.

### Try These (Topic 13.1)

1. **[Conceptual]** According to Biot-Savart law, the magnetic field at a point lying directly along the extension of a straight current-carrying wire segment is:
a) Maximum
b) $\mu_0 I/(4\pi r)$
c) Zero
d) $\mu_0 I/(2\pi r)$

2. **[Conceptual]** The magnetic field at the center of a circular current loop of radius $R$ carrying current $I$ is:
a) $\mu_0 I/(2\pi R)$
b) $\mu_0 I/(2R)$
c) $\mu_0 I/(4R)$
d) $\mu_0 I/R$

3. **[Conceptual]** Two identical circular coils carrying equal current $I$ lie in mutually perpendicular planes sharing the same center. If one coil alone produces field $B_0$, the net field at the center is:
a) $0$
b) $B_0$
c) $\sqrt{2}\,B_0$
d) $2B_0$

4. **[Conceptual]** A long straight wire carries current $I$ along $+z$. The magnetic field at $(+d, 0, 0)$ points along:
a) $+\hat i$
b) $+\hat j$
c) $-\hat j$
d) $+\hat k$

5. **[Conceptual]** Current $I$ enters at one corner of a uniform circular copper ring and leaves at the diametrically opposite point. The magnetic field at the center is:
a) $\mu_0 I/(2R)$
b) $\mu_0 I/(4R)$
c) Zero
d) $\mu_0 I/(\pi R)$

6. **[Conceptual]** The magnetic field at the center of a quarter-circular arc of radius $R$ carrying current $I$ is:
a) $\mu_0 I/(2R)$
b) $\mu_0 I/(4R)$
c) $\mu_0 I/(8R)$
d) $\mu_0 I/(\pi R)$

7. **[Conceptual]** At what axial distance $x$ from the center of a circular coil of radius $R$ does the magnetic field drop to $B_{\text{center}}/8$?
a) $x = R$
b) $x = \sqrt{2}\,R$
c) $x = \sqrt{3}\,R$
d) $x = 2R$

8. **[Conceptual]** $1\text{ tesla}$ equals how many gauss?
a) $10^2\text{ G}$
b) $10^3\text{ G}$
c) $10^4\text{ G}$
d) $10^{-4}\text{ G}$

9. **[Conceptual]** Two long parallel wires separated by $2a$ carry equal currents $I$ in **opposite** directions. At the exact midpoint between them, the magnetic field is:
a) Zero
b) $\mu_0 I/(2\pi a)$
c) $\mu_0 I/(\pi a)$
d) $2\mu_0 I/(\pi a)$

10. **[Conceptual]** A single turn circular loop carries $I$ and creates $B_0$ at its center. If the **same** wire is rewound tightly into a $2$-turn coil of radius $R/2$ carrying the same $I$, the new center field is:
a) $2B_0$
b) $4B_0$
c) $B_0$
d) $8B_0$

11. **[JEE Main 2026 Jan — 23 January Shift 2]** The current passing through a conducting loop in the form of an equilateral triangle of side $4\sqrt{3}\text{ cm}$ is $2\text{ A}$. The magnetic field at its centroid is $\alpha\times 10^{-5}\text{ T}$ ($\mu_0 = 4\pi\times 10^{-7}$ SI). The value of $\alpha$ is:
a) $2\sqrt{3}$
b) $\sqrt{3}$
c) $3\sqrt{3}$
d) $6\sqrt{3}$

12. **[JEE Main 2026 Jan — 28 January Shift 1]** The magnetic field at the centre of a current-carrying circular loop of radius $R$ is $16\mu\text{T}$. The magnetic field at a distance $x = \sqrt{3}R$ on its axis from the centre is:
a) $4\mu\text{T}$
b) $2\mu\text{T}$
c) $2\sqrt{2}\mu\text{T}$
d) $8\mu\text{T}$

13. **[JEE Main 2025 Apr]** Let $B_1$ be the magnetic field at the center of a circular coil of radius $R$ carrying current $I$, and $B_2$ be the field at axial distance $x$ from the center. For $x : R = 3 : 4$, the ratio $B_2 : B_1$ is:
a) $4 : 5$
b) $16 : 25$
c) $64 : 125$
d) $25 : 16$

14. **[JEE Main 2024 Jan — 30 January Shift 2]** A current of $5\text{ A}$ flows in a square loop of sides $1\text{ m}$ placed in air. The magnetic field at the centre of the loop is $X\sqrt{2}\times 10^{-7}\text{ T}$. The value of $X$ is:
a) $10$
b) $20$
c) $40$
d) $80$

15. **[JEE Main 2024 Jan — 31 January Shift 2]** Two circular coils $P$ and $Q$ of $100$ turns each have the same radius $\pi\text{ cm}$ and carry currents $1\text{ A}$ and $2\text{ A}$, respectively. They are placed with mutually perpendicular planes and coinciding centers. The resultant magnetic field at the center is $\sqrt{x}\text{ mT}$, where $x$ is:
a) $5$
b) $10$
c) $20$
d) $25$

### Answer Key (Topic 13.1)

1. c
2. b
3. c
4. b
5. c
6. c
7. c
8. c
9. c
10. b
11. c
12. b
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 13.1)

1. **c:** $\theta = 0^\circ$ or $180^\circ$ makes $\sin\theta = 0$, so $d\vec B = \vec 0$.
2. **b:** $\theta = 2\pi$ in $\frac{\mu_0 I\theta}{4\pi R}$ gives $\frac{\mu_0 I}{2R}$.
3. **c:** Mutually perpendicular vectors of equal magnitude add to $\sqrt{B_0^2 + B_0^2} = \sqrt{2}\,B_0$.
4. **b:** $\hat k \times \hat i = +\hat j$ (right-hand thumb along $+z$, fingers at $+x$ point along $+y$).
5. **c:** Equal currents flow in opposite senses around the top and bottom halves, cancelling at the center.
6. **c:** $\theta = \pi/2 \implies B = \frac{\mu_0 I(\pi/2)}{4\pi R} = \frac{\mu_0 I}{8R}$.
7. **c:** $(1 + x^2/R^2)^{3/2} = 8 \implies 1 + x^2/R^2 = 4 \implies x = \sqrt{3}\,R$.
8. **c:** $1\text{ T} = 10^4\text{ G}$.
9. **c:** Opposite currents create fields in the **same** direction midway between them: $2\times \frac{\mu_0 I}{2\pi a} = \frac{\mu_0 I}{\pi a}$.
10. **b:** $B \propto N/R$ (since $N=2, R'=R/2$), so $B' = \frac{2}{1/2}B_0 = 4B_0$ ($N^2$ rule!).
11. **c:** Centroid distance $d = \frac{a}{2\sqrt{3}} = \frac{4\sqrt{3}}{2\sqrt{3}} = 2\text{ cm} = 0.02\text{ m}$. Each side ($\theta_1 = \theta_2 = 60^\circ$) gives $B_1 = \frac{10^{-7}(2)}{0.02}\sqrt{3} = \sqrt{3}\times 10^{-5}\text{ T}$. Total $= 3B_1 = 3\sqrt{3}\times 10^{-5}\text{ T} \implies \alpha = 3\sqrt{3}$.
12. **b:** At $x = \sqrt{3}R$: $B = \frac{16}{(1 + 3)^{3/2}} = \frac{16}{8} = 2\mu\text{T}$.
13. **c:** $\frac{B_2}{B_1} = \left(1 + \frac{9}{16}\right)^{-3/2} = \left(\frac{25}{16}\right)^{-3/2} = \left(\frac{4}{5}\right)^3 = \frac{64}{125}$.
14. **c:** $d = 0.5\text{ m}$, $\theta_1 = \theta_2 = 45^\circ$. $B = 4\times \frac{10^{-7}(5)}{0.5}\left(\frac{2}{\sqrt{2}}\right) = 40\sqrt{2}\times 10^{-7}\text{ T} \implies X = 40$.
15. **c:** $B_P = \frac{4\pi\times 10^{-7}(100)(1)}{2\pi\times 10^{-2}} = 2\text{ mT}$; $B_Q = 4\text{ mT}$. Resultant $= \sqrt{2^2 + 4^2} = \sqrt{20}\text{ mT} \implies x = 20$.

---

## Topic 13.2: Ampere's Circuital Law, Thick Wire, Coaxial Cable & Solenoid

### Full Detailed Explanation

#### Everyday Intuition

Just like Gauss's law gives a magic shortcut for symmetric electric fields, **Ampere's Circuital Law** gives a magic shortcut for symmetric magnetic fields! Draw an imaginary closed loop around a bundle of wires carrying current—the total circulation of $\vec B$ around that loop equals $\mu_0$ times the net current poking through the loop! Inside a long straight **solenoid** (tightly wound helix), field lines stack cleanly inside like parallel laser beams while nearly vanishing outside.

#### Step-by-Step Concept Mechanism

1. **Ampere's Circuital Law:**
   $$\oint \vec B \cdot d\vec l = \mu_0 I_{\text{enclosed}}$$
   (Note: Ampere's law and Biot-Savart law are equivalent for steady currents—Ampere's law holds for steady currents and generalizes via Maxwell's displacement current when fields vary with time.)

2. **Thick Cylindrical Wire (Radius $a$, Uniform Current $I$):**
   - **Inside ($r < a$):** Enclosed current is $I_{\text{enc}} = I\frac{\pi r^2}{\pi a^2} = I\frac{r^2}{a^2}$:
     $$B_{\text{in}}(r) = \frac{\mu_0 I r}{2\pi a^2} = \frac{\mu_0 J r}{2} \propto r$$
     - At the axis ($r = 0$): **$B = 0$** (minimum!).
     - At the surface ($r = a$): **$B_{\max} = \frac{\mu_0 I}{2\pi a}$** (maximum!).
   - **Outside ($r \ge a$):** $B_{\text{out}}(r) = \frac{\mu_0 I}{2\pi r} \propto \frac{1}{r}$.
   - **Half-max positions:** $B = B_{\max}/2$ occurs at **$r = a/2$ (inside)** AND **$r = 2a$ (outside)**!
   - **Hollow thin pipe:** $B = 0$ everywhere inside ($r < a$)!

3. **Coaxial Straight Cable:**
   - Inner conductor carries $+I$ up; outer concentric shell carries $-I$ down.
   - Between inner and outer ($a < r < b$): $I_{\text{enc}} = +I \implies B = \frac{\mu_0 I}{2\pi r}$.
   - **Outside the cable ($r > b$):** $I_{\text{enc}} = +I - I = 0 \implies$ **$B = 0$**! (That's why coaxial TV/internet cables block interference!)

4. **Long Ideal Solenoid ($L \gg R$):**
   - $n = N/L$ turns per unit length, carrying current $I$:
     $$B_{\text{inside}} = \mu_0 n I = \mu_0 \frac{N}{L} I \quad (\text{uniform, along axis!})$$
     - At one end of a long solenoid: $B_{\text{end}} = \frac{1}{2}\mu_0 n I$.
     - Outside ideal long solenoid: $B_{\text{out}} = 0$.
   - Magnetic intensity: $H = nI$ ($\text{A/m}$). Filled with material of relative permeability $\mu_r = 1 + \chi$: $B = \mu_0 \mu_r n I = \mu n I$.

5. **Magnetic Field Energy Density ($u_B$):**
   $$u_B = \frac{B^2}{2\mu_0} \text{ (vacuum)}, \qquad u_B = \frac{B^2}{2\mu_0\mu_r} \text{ (medium of permeability } \mu = \mu_0\mu_r)$$
   Total energy stored in solenoid volume $V = A l$: $U = \frac{B^2 A l}{2\mu_0\mu_r}$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr132" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Ampere's Law: B(r) for Solid Wire &amp; Uniform Solenoid Field</text>
  <!-- Left: B(r) graph -->
  <text x="160" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">SOLID CYLINDRICAL WIRE (r = a)</text>
  <line x1="50" y1="192" x2="50" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <line x1="50" y1="192" x2="296" y2="192" stroke="currentColor" stroke-width="1.5"/>
  <text x="42" y="68" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">B</text>
  <text x="296" y="208" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">r</text>
  <!-- Linear inside -->
  <line x1="50" y1="192" x2="146" y2="74" stroke="#DC2626" stroke-width="2.5"/>
  <!-- 1/r outside -->
  <path d="M 146 74 Q 186 146 286 172" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <!-- B_max/2 line -->
  <line x1="50" y1="133" x2="240" y2="133" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="4 3"/>
  <circle cx="98" cy="133" r="3.5" fill="#0F9D58"/>
  <circle cx="204" cy="133" r="3.5" fill="#0F9D58"/>
  <line x1="146" y1="74" x2="146" y2="192" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="146" y="208" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">a</text>
  <text x="98" y="208" text-anchor="middle" font-size="8" fill="#0F9D58">a/2</text>
  <text x="204" y="208" text-anchor="middle" font-size="8" fill="#0F9D58">2a</text>
  <text x="108" y="102" text-anchor="end" font-size="9" font-weight="bold" fill="#DC2626">∝ r</text>
  <text x="224" y="114" font-size="9" font-weight="bold" fill="#2563EB">∝ 1/r</text>
  <text x="146" y="66" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">B_max = μ₀I/2πa</text>
  <text x="165" y="229" text-anchor="middle" font-size="8" fill="#64748B">B = 0 at axis | B_max/2 at a/2 and 2a</text>
  <!-- Divider -->
  <line x1="320" y1="36" x2="320" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Solenoid -->
  <text x="480" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LONG SOLENOID (n = N / L)</text>
  <rect x="356" y="82" width="248" height="84" rx="4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 3"/>
  <!-- Coil loops -->
  <path d="M 380 82 L 392 166 M 412 82 L 424 166 M 444 82 L 456 166 M 476 82 L 488 166 M 508 82 L 520 166 M 540 82 L 552 166 M 572 82 L 584 166" stroke="#B8860B" stroke-width="2"/>
  <!-- Uniform B arrows inside -->
  <line x1="368" y1="108" x2="592" y2="108" stroke="#2563EB" stroke-width="2" marker-end="url(#arr132)"/>
  <line x1="368" y1="126" x2="592" y2="126" stroke="#2563EB" stroke-width="2" marker-end="url(#arr132)"/>
  <line x1="368" y1="144" x2="592" y2="144" stroke="#2563EB" stroke-width="2" marker-end="url(#arr132)"/>
  <text x="480" y="75" text-anchor="middle" font-size="9" fill="#64748B">B_out ≈ 0 outside</text>
  <text x="480" y="192" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">B = μ₀ n I (end = ½μ₀nI)</text>
  <text x="480" y="210" text-anchor="middle" font-size="9" fill="#0F9D58">With core: B = μ₀μ_r n I | H = nI</text>
  <text x="480" y="227" text-anchor="middle" font-size="8" fill="#64748B">Energy density: u_B = B² / (2μ₀μ_r)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Ampere's law:** $\oint \vec B\cdot d\vec l = \mu_0 I_{\text{enc}}$.
- **Solid wire ($a$):** $B(r < a) = \frac{\mu_0 Ir}{2\pi a^2}$; $B(r \ge a) = \frac{\mu_0 I}{2\pi r}$.
- **Long solenoid:** $B = \mu_0 n I$, $H = nI$, $B_{\text{end}} = \frac{1}{2}\mu_0 nI$.
- **Magnetic energy in solenoid:** $U = \frac{B^2 A l}{2\mu_0 \mu_r}$.

#### Common Mistakes & Traps

- **Using $n = 8\text{ per cm}$ instead of $800\text{ per m}$:** Always convert turns per cm to turns per metre by multiplying by **$100$**!
- **Saying $B$ is maximum at the center of a solid wire:** Opposite! At the center $I_{\text{enc}} = 0 \implies B = 0$! Peak $B$ lies at the **surface** ($r = a$).
- **Forgetting $\mu_r$ in solenoid energy density:** Inside a material with $\mu_r = 2$, $u_B = \frac{B^2}{2\mu_0(2)} = \frac{B^2}{4\mu_0}$!
- **Confusing coaxial cable inside vs outside:** Field vanishes *outside* the outer shell ($I_{\text{enc}} = I - I = 0$), NOT between the conductors!

#### JEE Main Speed Shortcuts

- **Solid wire equal-field pair:** For $r_1 = a/k$ (inside) and $r_2 = ka$ (outside), $B(r_1) = B(r_2) = B_{\max}/k$! (Example: $r_1 = a/2$ and $r_2 = 2a$ both give $B_{\max}/2$!)
- **Solenoid turns length trick:** Notice $4\pi \times 10^{-7}$ cancels clean numbers like $6.28 \times 10^{-3}$ ($\approx 2\pi\times 10^{-3}$) or $2.9\times 10^{-4}$ with $I = 0.29\text{ A}$!
- **Percent rise in $B$ inside solenoid with core:** $\% \Delta B = (\mu_r - 1)\times 100\% = \chi \times 100\%$!

### Solved Examples (Topic 13.2)

#### Example 1 (Class 10 Foundation — Solenoid Field & $H$)
A long solenoid has $8\text{ turns/cm}$ and carries $2\text{ A}$. Find $H$ and $B$ inside it.

- **Solution:**
  1. Convert $n = 8\text{ cm}^{-1} = 800\text{ m}^{-1}$.
  2. $H = nI = 800 \times 2 = 1.6\times 10^3\text{ A/m}$.
  3. $B = \mu_0 H = (4\pi\times 10^{-7})(1.6\times 10^3) \approx 2.0\times 10^{-3}\text{ T}$.

#### Example 2 (Concept Check — Ratio Inside vs Outside Wire)
A long solid wire of radius $a$ carries uniform current $I$. Compare $B$ at $r = a/2$ and $r = 2a$.

- **Solution:**
  1. $B(a/2) = \frac{\mu_0 I(a/2)}{2\pi a^2} = \frac{\mu_0 I}{4\pi a}$.
  2. $B(2a) = \frac{\mu_0 I}{2\pi(2a)} = \frac{\mu_0 I}{4\pi a}$.
  3. Ratio $= 1 : 1$!

#### Example 3 (Intermediate — Coaxial Cable Current Cancellation)
A coaxial cable has an inner core ($r < a$) carrying $+I$ and an outer cylindrical shell ($b < r < c$) carrying $-I$. Find $B$ at (i) $r = (a+b)/2$ and (ii) $r > c$.

- **Solution:**
  1. Between core and shell ($a < r < b$): $I_{\text{enc}} = +I \implies B = \frac{\mu_0 I}{2\pi r}$.
  2. Outside cable ($r > c$): $I_{\text{enc}} = +I - I = 0 \implies B = 0$.

#### Example 4 (JEE Main Level — Magnetic Energy Stored in Core Solenoid)
A solenoid of cross-sectional area $A$ and length $l$ holds a core with $\mu_r = 2$, establishing uniform field $B$. Find the magnetic energy stored.

- **Solution:**
  1. Energy density: $u_B = \frac{B^2}{2\mu_0\mu_r} = \frac{B^2}{4\mu_0}$.
  2. Total energy: $U = u_B \cdot (Al) = \frac{B^2 Al}{4\mu_0}$.

#### Example 5 (JEE Main Level — Percentage Field Boost with Magnesium Core)
A solenoid core is filled with magnesium ($\chi = 1.2\times 10^{-5}$). Find the percentage increase in $B$.

- **Solution:**
  1. Shortcut: $\%\Delta B = \chi \times 100\% = (1.2\times 10^{-5})\times 100\% = 1.2\times 10^{-3}\%$.

### Try These (Topic 13.2)

1. **[Conceptual]** Inside a thick solid cylindrical wire carrying uniform current $I$, the magnetic field varies with radial distance $r$ from the axis as:
a) $1/r$
b) $r$
c) Constant
d) $1/r^2$

2. **[Conceptual]** At the exact center of a hollow cylindrical metallic pipe carrying steady current $I$ along its length, the magnetic field is:
a) $\mu_0 I/(2\pi R)$
b) $\mu_0 I/(\pi R)$
c) Zero
d) Maximum

3. **[Conceptual]** The magnetic field at one **open end** of a very long solenoid with $n$ turns/m carrying current $I$ is:
a) $\mu_0 n I$
b) $\frac{1}{2}\mu_0 n I$
c) $2\mu_0 n I$
d) Zero

4. **[Conceptual]** What is the SI unit of magnetic intensity $H$?
a) Tesla (T)
b) Weber (Wb)
c) $\text{A/m}$
d) $\text{N}\cdot\text{m/A}$

5. **[Conceptual]** A long solenoid carries steady current $I$. If its radius is doubled while keeping $n$ (turns/m) and $I$ unchanged, the magnetic field inside:
a) Doubles
b) Halves
c) Quadruples
d) Remains unchanged

6. **[Conceptual]** Magnetic energy density in vacuum for field strength $B$ is:
a) $\frac{1}{2}\mu_0 B^2$
b) $B^2/(2\mu_0)$
c) $B^2/\mu_0$
d) $B/(2\mu_0)$

7. **[Conceptual]** A long wire of radius $a$ carries uniform current $I$. The ratio of magnetic fields at $r = a/2$ and $r = 2a$ is:
a) $1 : 4$
b) $1 : 1$
c) $3 : 4$
d) $4 : 1$

8. **[Conceptual]** A long solenoid has magnetic intensity $H = 1.6\times 10^3\text{ A/m}$ and $8$ turns per cm. The current through it is:
a) $0.2\text{ A}$
b) $2\text{ A}$
c) $20\text{ A}$
d) $200\text{ A}$

9. **[Conceptual]** Two very long parallel straight wires carry currents $I_1$ and $I_2$ in the same direction. Applying Ampere's law to a circle enclosing both gives $\oint \vec B\cdot d\vec l$ equal to:
a) $\mu_0 |I_1 - I_2|$
b) $\mu_0 (I_1 + I_2)$
c) Zero
d) $\mu_0 \sqrt{I_1^2 + I_2^2}$

10. **[Conceptual]** Inside a solenoid core filled with paramagnetic material of susceptibility $\chi$, the factor by which $B$ exceeds the vacuum value $B_0$ is:
a) $\chi$
b) $1 + \chi$
c) $1 - \chi$
d) $1/\chi$

11. **[JEE Main 2026 Jan — 28 January Shift 2]** A long cylindrical conductor with large cross-section carries electric current distributed uniformly over its cross-section. The magnetic field due to this current is: (A) maximum at ends, min at midpoint; (B) maximum at axis; (C) minimum at surface; (D) minimum at axis; (E) same everywhere in cross-section. Choose the correct option:
a) A, D Only
b) D Only
c) E Only
d) B, C Only

12. **[JEE Main 2025 Jan]** The magnetic field inside a $200$-turn solenoid of radius $10\text{ cm}$ is $2.9\times 10^{-4}\text{ T}$. If it carries current $0.29\text{ A}$, the length of the solenoid is ($\mu_0 = 4\pi\times 10^{-7}$ SI):
a) $4\pi\text{ cm}$
b) $8\pi\text{ cm}$
c) $16\pi\text{ cm}$
d) $20\pi\text{ cm}$

13. **[JEE Main 2025 Jan]** For a long straight wire of radius $a$ carrying steady uniform current $I$, the distances from the center [inside wire, outside wire] where magnetic field equals half of the maximum possible field are:
a) $[a/4, 3a/2]$
b) $[a/4, 2a]$
c) $[a/2, 2a]$
d) $[a/2, 3a]$

14. **[JEE Main 2024 Apr — 05 April Shift 1]** In a coaxial straight cable, the central conductor and the outer conductor carry equal currents in opposite directions. The magnetic field is zero:
a) Outside the cable
b) Inside the outer conductor
c) Inside the inner conductor
d) In between the two conductors

15. **[JEE Main 2024 Apr — 05 April Shift 2]** A solenoid of length $0.5\text{ m}$ and radius $1\text{ cm}$ has $m$ turns and carries $5\text{ A}$. If the magnetic field inside is $6.28\times 10^{-3}\text{ T}$, then $m$ is:
a) $250$
b) $500$
c) $1000$
d) $1250$

### Answer Key (Topic 13.2)

1. b
2. c
3. b
4. c
5. d
6. b
7. b
8. b
9. b
10. b
11. b
12. b
13. c
14. a
15. b

### Step-by-Step Solutions (Topic 13.2)

1. **b:** Inside a solid wire ($r < a$), $B = \frac{\mu_0 I r}{2\pi a^2} \propto r$.
2. **c:** Amperian circle inside a hollow pipe encloses zero current, so $B = 0$.
3. **b:** Symmetry cuts the field at the end of a long solenoid to exactly half the interior value: $\frac{1}{2}\mu_0 n I$.
4. **c:** $H = nI = (\text{m}^{-1})(\text{A}) = \text{A/m}$.
5. **d:** $B = \mu_0 n I$ is independent of the solenoid radius (provided $L \gg R$).
6. **b:** Magnetic energy density in vacuum is $u_B = \frac{B^2}{2\mu_0}$.
7. **b:** $B(a/2) = \frac{\mu_0 I}{4\pi a}$ and $B(2a) = \frac{\mu_0 I}{4\pi a}$, ratio $1 : 1$.
8. **b:** $n = 8\text{ cm}^{-1} = 800\text{ m}^{-1}$. $I = H/n = 1600/800 = 2\text{ A}$.
9. **b:** Both currents pierce the loop in the same sense, so $I_{\text{enc}} = I_1 + I_2$.
10. **b:** Relative permeability $\mu_r = 1 + \chi$, so $B = (1 + \chi)B_0$.
11. **b:** $B = 0$ at the axis (minimum) and peaks at the surface $r = a$. Only (D) is true.
12. **b:** $L = \frac{\mu_0 N I}{B} = \frac{(4\pi\times 10^{-7})(200)(0.29)}{2.9\times 10^{-4}} = 8\pi\times 10^{-2}\text{ m} = 8\pi\text{ cm}$.
13. **c:** $B_{\max} = \frac{\mu_0 I}{2\pi a}$. Half-max occurs inside at $r/a = 1/2 \implies a/2$, and outside at $a/r = 1/2 \implies 2a$.
14. **a:** Outside the outer sheath, enclosed current is $+I - I = 0$, so $B = 0$.
15. **b:** $m = \frac{B L}{\mu_0 I} = \frac{6.28\times 10^{-3}\times 0.5}{4\pi\times 10^{-7}\times 5} = 500$ turns.

---

## Topic 13.3: Lorentz Force & Motion of Charged Particles in $\vec E$ and $\vec B$

### Full Detailed Explanation

#### Everyday Intuition

Magnetic fields act like an **invisible guardrail that can only steer, never push faster or slower!** Because the magnetic force always points *strictly perpendicular* to a moving charge's velocity, it bends a fast proton into a clean circle or corkscrew spiral while leaving its **speed and kinetic energy 100% unchanged**! Turn on an electric field at right angles too, and only particles traveling at one magic speed ($v = E/B$) glide straight through undeflected—that is a **velocity selector**.

#### Step-by-Step Concept Mechanism

1. **Lorentz Force Law:**
   $$\vec F = q\vec E + q(\vec v \times \vec B)$$
   - Magnetic force magnitude: $F_B = qvB\sin\theta$ ($\vec F_B \perp \vec v$ and $\vec F_B \perp \vec B$).
   - **Zero work rule:** $W_B = \vec F_B \cdot d\vec r = 0$ always! Magnetic force alone **never changes speed or kinetic energy**.
   - **Parallel motion ($\theta = 0^\circ$ or $180^\circ$):** $\vec F_B = \vec 0 \implies$ charge continues in a straight line (e.g., released along a solenoid axis, only gravity acts: $a = g$!).

2. **Circular Motion ($\vec v \perp \vec B$, $\theta = 90^\circ$):**
   - Magnetic force supplies centripetal force: $qvB = \frac{mv^2}{r}$:
     $$r = \frac{mv}{qB} = \frac{p}{qB} = \frac{\sqrt{2mK}}{qB} = \frac{\sqrt{2mqV}}{qB} = \frac{1}{B}\sqrt{\frac{2mV}{q}}$$
   - **Time period & angular frequency (INDEPENDENT of speed $v$ and radius $r$!):**
     $$T = \frac{2\pi m}{qB}, \qquad \omega = \frac{qB}{m}, \qquad f = \frac{qB}{2\pi m}$$
   - **Sign alert for electrons ($q = -e$):** Always compute $\vec v \times \vec B$ first, then **reverse** the direction for negative charge!

3. **Helical Path (General Angle $0^\circ < \theta < 90^\circ$):**
   - Split $\vec v$ into $v_\parallel = v\cos\theta$ (along $\vec B$, uniform linear motion) and $v_\perp = v\sin\theta$ (perpendicular to $\vec B$, uniform circle!).
   - Path: **Helix** with axis **parallel to $\vec B$**.
   - Radius: $r = \frac{mv\sin\theta}{qB}$; Time period: $T = \frac{2\pi m}{qB}$.
   - **Pitch** (axial step per full turn): $p = v_\parallel T = \frac{2\pi m v\cos\theta}{qB}$.

4. **Velocity Selector (Crossed $\vec E \perp \vec B$):**
   - Particle moves undeflected when $q\vec E + q(\vec v \times \vec B) = \vec 0 \implies qE = qvB$:
     $$v = \frac{E}{B}$$
   - Note: Even a charge moving with constant velocity could have: ($E=0, B=0$), OR ($E=0, B\neq 0$ with $\vec v \parallel \vec B$), OR ($E\neq 0, B\neq 0$ with $\vec E = -\vec v \times \vec B$). It can **NOT** move at constant velocity if $E\neq 0, B=0$!

5. **Comparison Scaling Shortcuts (Same $B$):**
   - **Same momentum ($p$):** $r \propto 1/q$.
   - **Same kinetic energy ($K$):** $r \propto \sqrt{m}/q$ (e.g., proton vs deuteron: $r_d/r_p = \sqrt{2}:1$; proton vs $\alpha$-particle: $r_\alpha/r_p = \sqrt{4}/2 = 1:1$!).
   - **Same accelerating voltage ($V$):** $r \propto \sqrt{m/q}$ ($m_1/m_2 = (R_1/R_2)^2$ for equal $q$!).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr133" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr133r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr133g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Circular Path, Helical Pitch &amp; Crossed-Field Velocity Selector</text>
  <!-- Left: Circular Path (B into page) -->
  <text x="115" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">v ⊥ B (CIRCLE)</text>
  <text x="58" y="68" font-size="10" fill="#64748B">⊗ B (into page)</text>
  <circle cx="116" cy="128" r="50" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="116" cy="178" r="5" fill="#DC2626"/>
  <line x1="116" y1="178" x2="160" y2="178" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr133g)"/>
  <text x="148" y="193" font-size="9" font-weight="bold" fill="#0F9D58">v (+q)</text>
  <line x1="116" y1="178" x2="116" y2="136" stroke="#DC2626" stroke-width="2" marker-end="url(#arr133r)"/>
  <text x="122" y="154" font-size="9" font-weight="bold" fill="#DC2626">F=qvB</text>
  <text x="116" y="213" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">r = mv / qB | T = 2πm / qB</text>
  <text x="116" y="228" text-anchor="middle" font-size="8" fill="#64748B">W_mag = 0 (KE constant)</text>
  <!-- Divider 1 -->
  <line x1="216" y1="36" x2="216" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Middle: Helix -->
  <text x="330" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">0° &lt; θ &lt; 90° (HELIX)</text>
  <line x1="234" y1="126" x2="424" y2="126" stroke="#64748B" stroke-width="1.4" marker-end="url(#arr133)"/>
  <text x="424" y="116" text-anchor="end" font-size="9" font-weight="bold" fill="#2563EB">B (axis)</text>
  <path d="M 244 126 C 254 66, 286 66, 294 126 C 302 186, 334 186, 344 126 C 354 66, 386 66, 396 126" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <line x1="244" y1="186" x2="344" y2="186" stroke="#B8860B" stroke-width="1.6" marker-start="url(#arr133)" marker-end="url(#arr133)"/>
  <text x="294" y="201" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">Pitch = v cosθ · T</text>
  <text x="330" y="220" text-anchor="middle" font-size="9" fill="currentColor">r = mv sinθ / qB</text>
  <!-- Divider 2 -->
  <line x1="442" y1="36" x2="442" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Velocity Selector -->
  <text x="536" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">VELOCITY SELECTOR</text>
  <line x1="466" y1="128" x2="604" y2="128" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arr133g)"/>
  <circle cx="516" cy="128" r="5" fill="#2563EB"/>
  <line x1="516" y1="123" x2="516" y2="76" stroke="#DC2626" stroke-width="2" marker-end="url(#arr133r)"/>
  <text x="524" y="88" font-size="9" font-weight="bold" fill="#DC2626">qE (up)</text>
  <line x1="516" y1="133" x2="516" y2="180" stroke="#2563EB" stroke-width="2" marker-end="url(#arr133)"/>
  <text x="524" y="176" font-size="9" font-weight="bold" fill="#2563EB">qvB (down)</text>
  <text x="536" y="208" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">qE = qvB ⇒ v = E / B</text>
  <text x="536" y="226" text-anchor="middle" font-size="8" fill="#64748B">Undeflected regardless of q or m!</text>
</svg>

#### Formulas, Symbols & Conditions

- **Lorentz force:** $\vec F = q(\vec E + \vec v \times \vec B)$.
- **Circular orbit ($\theta = 90^\circ$):** $r = \frac{mv}{qB} = \frac{\sqrt{2mK}}{qB} = \frac{\sqrt{2mqV}}{qB}$; $T = \frac{2\pi m}{qB}$.
- **Helix:** $r = \frac{mv\sin\theta}{qB}$, $\text{Pitch} = v\cos\theta \cdot \frac{2\pi m}{qB}$.
- **Velocity selector:** $E = vB$.

#### Common Mistakes & Traps

- **Forgetting the minus sign on electron force:** $\vec v = v\hat i$ and $\vec B = -B\hat k$ gives $\vec v \times \vec B = +vB\hat j$, so for an **electron** ($-e$), force points along **$-\hat j$**!
- **Saying faster particles take longer to circle in $B$:** False! $T = \frac{2\pi m}{qB}$ is completely **independent of $v$ and $r$**!
- **Confusing "same $K$" vs "same $V$" radius ratio:** Same $K \implies r \propto \sqrt{m}/q$; same accelerating voltage $V \implies r \propto \sqrt{m/q}$!
- **Forgetting $eV \to \text{J}$ conversion:** $2\text{ eV} = 2\times 1.6\times 10^{-19}\text{ J}$!

#### JEE Main Speed Shortcuts

- **Proton/deuteron/$\alpha$ radius trio (same $B$):**
  - Same $K$: $p : d : \alpha = 1 : \sqrt{2} : 1$.
  - Same $V$: $p : d : \alpha = 1 : \sqrt{2} : \sqrt{2}$.
  - Same $p$: $p : d : \alpha = 2 : 2 : 1$.
- **Direct $E$ from circular radius after selector:** $E = vB = \frac{mv^2}{qr}$!
- **Two adjacent half-circles across $B_1, B_2$:** Displacement along interface $= 2(r_1 - r_2) = \frac{2mv}{qB_1}\left(1 - \frac{B_1}{B_2}\right)$!

### Solved Examples (Topic 13.3)

#### Example 1 (Class 10 Foundation — Vector Cross Product Force)
A $2\mu\text{C}$ charge moves with $\vec v = 3\times 10^6\hat i\text{ m/s}$ in $\vec B = 0.5\hat j\text{ T}$. Find $\vec F$.

- **Solution:**
  1. $\vec F = q(\vec v \times \vec B) = (2\times 10^{-6})(3\times 10^6)(0.5)(\hat i \times \hat j) = 3\hat k\text{ N}$.

#### Example 2 (Concept Check — Electron Cross Product Solving for $B_0$)
An electron moves at $\vec u = 3\hat i + 5\hat j\text{ m/s}$ in $\vec B = B_0\hat i + 2B_0\hat j\text{ T}$, feeling force $\vec F = 5e\hat k\text{ N}$ (take $q = -e$). Find $|B_0|$.

- **Solution:**
  1. $\vec u \times \vec B = (3(2B_0) - 5(B_0))\hat k = +B_0\hat k$.
  2. $|\vec F| = e|B_0| = 5e \implies |B_0| = 5\text{ T}$ (note sign: with $q = -e$, $B_0 = -5\text{ T}$ gives $+5e\hat k$).

#### Example 3 (Intermediate — Same Voltage Mass Ratio)
Two ions with equal charges accelerate through the same voltage $V$ and curve in uniform $B$ with radii $R_1$ and $R_2$. Find $m_1 / m_2$.

- **Solution:**
  1. $R = \frac{1}{B}\sqrt{\frac{2mV}{q}} \implies R \propto \sqrt{m}$.
  2. Squaring: $\frac{m_1}{m_2} = \left(\frac{R_1}{R_2}\right)^2$.

#### Example 4 (JEE Main Level — Pitch of Helical Proton Path)
A proton ($m = 1.6\times 10^{-27}\text{ kg}$, $q = 1.6\times 10^{-19}\text{ C}$) of kinetic energy $2.0\text{ eV}$ enters $\vec B = \pi\times 10^{-3}\text{ T}$ at $60^\circ$ to $\vec B$. Find the pitch in cm.

- **Solution:**
  1. $v = \sqrt{\frac{2K}{m}} = \sqrt{\frac{2(2\times 1.6\times 10^{-19})}{1.6\times 10^{-27}}} = \sqrt{4\times 10^8} = 2\times 10^4\text{ m/s}$.
  2. $T = \frac{2\pi m}{qB} = \frac{2\pi(1.6\times 10^{-27})}{(1.6\times 10^{-19})(\pi\times 10^{-3})} = 2\times 10^{-5}\text{ s}$.
  3. Pitch $= (v\cos 60^\circ)T = (10^4)(2\times 10^{-5}) = 0.2\text{ m}$ (check: $2\times 10^4 \times 0.5 \times 2\times 10^{-5} = 0.2\text{ m} = 20\text{ cm}$!).

#### Example 5 (JEE Main Level — Electron Orbit Period Inside a Solenoid)
An electron executes circular motion inside a long solenoid carrying $1.5\text{ A}$ with period $T = 75\text{ ns}$ ($m = 9\times 10^{-31}\text{ kg}$, $e = 1.6\times 10^{-19}\text{ C}$, $\mu_0 = 4\pi\times 10^{-7}$). Find turns per metre $n$.

- **Solution:**
  1. $T = \frac{2\pi m}{e\mu_0 n I} \implies n = \frac{2\pi m}{e\mu_0 I T}$.
  2. Notice $\frac{2\pi}{4\pi} = \frac{1}{2}$: $n = \frac{9\times 10^{-31}}{2(1.6\times 10^{-19})(10^{-7})(1.5)(75\times 10^{-9})} = \frac{9\times 10^{-31}}{3.6\times 10^{-33}} = 250\text{ m}^{-1}$.

### Try These (Topic 13.3)

1. **[Conceptual]** The work done by a steady magnetic field on a moving charged particle is always:
a) $qvB$
b) $\frac{1}{2}mv^2$
c) Zero
d) $qB/m$

2. **[Conceptual]** An electron moves along $+x$ in a uniform magnetic field directed along $-z$. The magnetic force on the electron acts along:
a) $+y$
b) $-y$
c) $+z$
d) Zero

3. **[Conceptual]** If the speed of a proton moving perpendicular to a uniform magnetic field is doubled, its time period of circular motion:
a) Doubles
b) Halves
c) Quadruples
d) Remains unchanged

4. **[Conceptual]** A charged particle enters a uniform magnetic field at an angle of $30^\circ$ to $\vec B$. Its trajectory is a:
a) Circle
b) Straight line
c) Helix with axis parallel to $\vec B$
d) Parabola

5. **[Conceptual]** A proton and an $\alpha$-particle ($m_\alpha = 4m_p, q_\alpha = 2q_p$) enter perpendicular to uniform $B$ with the **same kinetic energy**. The ratio of radii $r_\alpha : r_p$ is:
a) $1 : 1$
b) $\sqrt{2} : 1$
c) $2 : 1$
d) $1 : 2$

6. **[Conceptual]** A beam of ions passes undeflected through crossed electric ($E = 4\times 10^4\text{ V/m}$) and magnetic ($B = 0.2\text{ T}$) fields. Their speed is:
a) $8\times 10^3\text{ m/s}$
b) $2\times 10^5\text{ m/s}$
c) $5\times 10^{-6}\text{ m/s}$
d) $4\times 10^4\text{ m/s}$

7. **[Conceptual]** A proton passes through a region with **constant velocity**. Which field combination is **NOT** possible?
a) $E = 0, B = 0$
b) $E = 0, B \neq 0$
c) $E \neq 0, B = 0$
d) $E \neq 0, B \neq 0$

8. **[Conceptual]** For a charged particle of charge $q$, mass $m$, kinetic energy $K$ moving in a circle of radius $r$ perpendicular to $B$, how does $r$ relate to $K$?
a) $r \propto K$
b) $r \propto K^2$
c) $r^2 \propto K$
d) $r \propto 1/K$

9. **[Conceptual]** Two equal charges accelerated through the same voltage enter uniform $B$ and trace radii $R_1, R_2$. The mass ratio $m_1/m_2$ is:
a) $R_1/R_2$
b) $R_2/R_1$
c) $(R_1/R_2)^2$
d) $(R_2/R_1)^2$

10. **[Conceptual]** A charge $q$ moves with velocity $v$ inside uniform field $B$ at angle $\theta$. Its pitch per revolution is:
a) $\frac{2\pi mv\sin\theta}{qB}$
b) $\frac{2\pi mv\cos\theta}{qB}$
c) $\frac{\pi mv\cos\theta}{qB}$
d) $\frac{mv\cos\theta}{qB}$

11. **[JEE Main 2026 Jan — 21 January Shift 1]** A current-carrying solenoid is placed vertically and a particle of mass $m$ with charge $Q$ is released from rest along the axis of the solenoid. Its acceleration $a$ satisfies:
a) $a > g$
b) $0 < a < g$
c) $a = 0$
d) $a = g$

12. **[JEE Main 2025 Jan]** A proton moves undeflected in crossed electric and magnetic fields at $2\times 10^5\text{ m/s}$. When $E$ is switched off, it moves along a circle of radius $2\text{ cm}$. The magnitude of $E$ is $x\times 10^4\text{ N/C}$ ($m_p = 1.6\times 10^{-27}\text{ kg}$). The value of $x$ is:
a) $1$
b) $2$
c) $4$
d) $8$

13. **[JEE Main 2025 Jan]** Assertion (A): An electron in a uniform magnetic field moves with constant velocity in a straight-line path. Reason (R): The magnetic field in that region is along the direction of velocity of the electron. Choose the correct answer:
a) (A) is true but (R) is false
b) Both (A) and (R) are true but (R) is NOT the correct explanation of (A)
c) Both (A) and (R) are true and (R) is the correct explanation of (A)
d) (A) is false but (R) is true

14. **[JEE Main 2024 Apr — 09 April Shift 2]** A proton and a deuteron ($q = +e, m = 2\text{ u}$) having the same kinetic energy enter a uniform magnetic field $\vec B$ perpendicular to $\vec B$. The ratio of radius $r_d$ of deuteron path to $r_p$ of proton path is:
a) $\sqrt{2} : 1$
b) $1 : 1$
c) $1 : \sqrt{2}$
d) $1 : 2$

15. **[JEE Main 2024 Jan — 29 January Shift 2]** A charge of $4.0\mu\text{C}$ moves with velocity $4.0\times 10^6\text{ m/s}$ along $+y$-axis under magnetic field $\vec B = 2\hat k\text{ T}$. The force acting on the charge is $x\hat i\text{ N}$. The value of $x$ is:
a) $16$
b) $24$
c) $32$
d) $64$

### Answer Key (Topic 13.3)

1. c
2. b
3. d
4. c
5. a
6. b
7. c
8. c
9. c
10. b
11. d
12. b
13. c
14. a
15. c

### Step-by-Step Solutions (Topic 13.3)

1. **c:** $\vec F_B \perp \vec v$, so instantaneous power $\vec F_B\cdot\vec v = 0$ and work done is zero.
2. **b:** $\vec v \times \vec B = \hat i \times (-\hat k) = +\hat j$. Multiplying by negative charge $-e$ gives force along **$-\hat j$** ($-y$-axis).
3. **d:** $T = \frac{2\pi m}{qB}$ does not depend on speed $v$.
4. **c:** Non-zero components parallel and perpendicular to $\vec B$ produce a helix whose axis lies along $\vec B$.
5. **a:** $r = \frac{\sqrt{2mK}}{qB} \implies \frac{r_\alpha}{r_p} = \frac{\sqrt{4}}{2} = 1 : 1$.
6. **b:** $v = E/B = (4\times 10^4)/0.2 = 2\times 10^5\text{ m/s}$.
7. **c:** If $E \neq 0$ and $B = 0$, net force $qE \neq 0$ always accelerates the proton, violating constant velocity.
8. **c:** $r = \frac{\sqrt{2mK}}{qB} \implies r^2 \propto K$.
9. **c:** $R = \frac{1}{B}\sqrt{\frac{2mV}{q}} \implies m \propto R^2 \implies m_1/m_2 = (R_1/R_2)^2$.
10. **b:** Pitch $= v_\parallel T = (v\cos\theta)\frac{2\pi m}{qB}$.
11. **d:** Along the solenoid axis $\vec v \parallel \vec B \implies \vec F_B = \vec 0$; only gravity pulls down, so $a = g$.
12. **b:** $B = \frac{mv}{qr} = \frac{1.6\times 10^{-27}(2\times 10^5)}{1.6\times 10^{-19}(0.02)} = 0.1\text{ T}$. $E = vB = (2\times 10^5)(0.1) = 2\times 10^4\text{ N/C} \implies x = 2$.
13. **c:** When $\vec B \parallel \vec v$, $\vec v \times \vec B = \vec 0$, so magnetic force vanishes and the electron keeps constant velocity in a straight line.
14. **a:** Equal $K$ and $q$ give $r \propto \sqrt{m} \implies r_d/r_p = \sqrt{2/1} = \sqrt{2} : 1$.
15. **c:** $\vec F = (4\times 10^{-6})(4\times 10^6\hat j \times 2\hat k) = 32\hat i\text{ N} \implies x = 32$.

---

## Topic 13.4: Force on Current-Carrying Wires, Torque & Moving Coil Galvanometer

### Full Detailed Explanation

#### Everyday Intuition

Every electric fan, washing machine drum, and loudspeaker runs on one simple discovery: if a magnetic field pushes on *one* moving electron, it pushes on the **whole copper wire** carrying billions of electrons! Place two wires carrying current side by side: **same-direction currents attract** each other, **opposite-direction currents repel** each other. Wrap a wire into a rectangular loop inside a radial magnet and the two opposite sides twist like steering-wheel handles—turning current smoothly into needle rotation inside a **Moving Coil Galvanometer (MCG)**!

#### Step-by-Step Concept Mechanism

1. **Force on a Current-Carrying Wire in Uniform $\vec B$:**
   $$\vec F = I(\vec L_{\text{eff}} \times \vec B), \qquad F = ILB\sin\theta$$
   - **Closed loop in uniform $\vec B$:** $\vec L_{\text{eff}} = \vec 0 \implies$ net translational force on ANY closed planar loop in a uniform field is **ZERO**!
   - **Curved open wire (e.g., semicircular arc of radius $R$):** Replace it with the straight chord vector $\vec L_{\text{eff}}$ connecting start to end ($L_{\text{eff}} = 2R$ for a semicircle)!
   - **Floating wire condition:** Horizontal wire hangs suspended when upward magnetic force balances weight: $ILB = mg$.

2. **Force Between Two Parallel Infinite Wires (Ampere Definition):**
   $$\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}$$
   - Currents in the **same direction $\implies$ ATTRACT**.
   - Currents in **opposite directions $\implies$ REPEL**.
   - For a square loop sitting in a **non-uniform** field $\vec B(x) = B_0(1 + kx)\hat k$, sides parallel to $x$ cancel while the two sides parallel to $y$ feel unequal forces: $F_{\text{net}} = IL[B(x_2) - B(x_1)] = IL(B_0 k L) = I B_0 k L^2$!

3. **Magnetic Torque & Potential Energy of a Current Loop:**
   - A planar loop of $N$ turns, area $A$, current $I$ acts as a magnetic dipole with moment:
     $$\vec M = N I \vec A \qquad (\text{Unit: A}\cdot\text{m}^2, \text{ direction via right-hand curl!})$$
   - Torque: $\vec\tau = \vec M \times \vec B \implies \tau = NIAB\sin\theta$ ($\theta$ is the angle between **area normal $\vec M$** and $\vec B$, NOT plane of coil and $\vec B$!).
   - Potential energy: $U = -\vec M \cdot \vec B = -MB\cos\theta$.
   - External work to rotate coil slowly from $\theta_1$ to $\theta_2$: $W = MB(\cos\theta_1 - \cos\theta_2)$.

4. **Moving Coil Galvanometer (MCG):**
   - Soft-iron cylinder + concave pole pieces create a **radial magnetic field** so the coil plane is always parallel to $\vec B$ ($\sin 90^\circ = 1$), keeping scale strictly linear!
   - Restoring spring torque $C\theta$ balances magnetic torque $NBIA$:
     $$\theta = \left(\frac{NBA}{C}\right)I$$
     (Notice dimensions of torsional constant $C$: $[C] = [\tau]/[\theta] = [ML^2T^{-2}]$!)

5. **Current Sensitivity ($S_I$) vs Voltage Sensitivity ($S_V$):**
   $$S_I = \frac{\theta}{I} = \frac{NBA}{C}, \qquad S_V = \frac{\theta}{V} = \frac{NBA}{CR} = \frac{S_I}{R}$$
   - Increasing $N$ **alone** increases $S_I$ proportionally, yet also increases wire length (hence $R$), so $S_V$ may stay unchanged or change differently when $R$ also shifts!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr134" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr134g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
    <marker id="arr134b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Parallel Wires, Magnetic Torque on Coil &amp; MCG Radial Field</text>
  <!-- Panel 1: Parallel Wires -->
  <text x="108" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">PARALLEL WIRES</text>
  <line x1="64" y1="68" x2="64" y2="178" stroke="#2563EB" stroke-width="2.5" marker-start="url(#arr134b)"/>
  <line x1="148" y1="68" x2="148" y2="178" stroke="#2563EB" stroke-width="2.5" marker-start="url(#arr134b)"/>
  <text x="52" y="102" text-anchor="end" font-size="10" font-weight="bold" fill="#2563EB">I₁</text>
  <text x="160" y="102" font-size="10" font-weight="bold" fill="#2563EB">I₂</text>
  <line x1="68" y1="132" x2="96" y2="132" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr134g)"/>
  <line x1="144" y1="132" x2="116" y2="132" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr134g)"/>
  <text x="106" y="152" text-anchor="middle" font-size="8" font-weight="bold" fill="#0F9D58">ATTRACT (same dir.)</text>
  <text x="106" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">F/L = μ₀I₁I₂ / 2πd</text>
  <text x="106" y="216" text-anchor="middle" font-size="8" fill="#DC2626">Opposite currents ⇒ REPEL</text>
  <text x="106" y="230" text-anchor="middle" font-size="8" fill="#64748B">Open curve: use L_eff chord</text>
  <!-- Divider 1 -->
  <line x1="212" y1="36" x2="212" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Panel 2: Current Loop Torque -->
  <text x="322" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LOOP TORQUE (M = NIA)</text>
  <line x1="234" y1="126" x2="412" y2="126" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr134b)"/>
  <text x="412" y="116" text-anchor="end" font-size="9" font-weight="bold" fill="#2563EB">B</text>
  <line x1="286" y1="168" x2="358" y2="86" stroke="currentColor" stroke-width="3.5"/>
  <line x1="322" y1="127" x2="282" y2="88" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr134)"/>
  <text x="272" y="84" text-anchor="end" font-size="9" font-weight="bold" fill="#DC2626">M (⊥ plane)</text>
  <text x="342" y="119" font-size="9" font-weight="bold" fill="#B8860B">θ</text>
  <text x="322" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">τ = MB sinθ | U = -MB cosθ</text>
  <text x="322" y="216" text-anchor="middle" font-size="8" fill="#0F9D58">Plane ⊥ B ⇒ θ = 0° (stable!)</text>
  <text x="322" y="230" text-anchor="middle" font-size="8" fill="#DC2626">Plane ∥ B ⇒ θ = 90° (τ_max!)</text>
  <!-- Divider 2 -->
  <line x1="432" y1="36" x2="432" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Panel 3: MCG Radial -->
  <text x="536" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">MCG (RADIAL B)</text>
  <path d="M 458 76 A 56 56 0 0 1 458 176" fill="none" stroke="#DC2626" stroke-width="3"/>
  <path d="M 614 76 A 56 56 0 0 0 614 176" fill="none" stroke="#2563EB" stroke-width="3"/>
  <text x="454" y="128" text-anchor="end" font-size="10" font-weight="bold" fill="#DC2626">N</text>
  <text x="618" y="128" text-anchor="start" font-size="10" font-weight="bold" fill="#2563EB">S</text>
  <circle cx="536" cy="126" r="24" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.8"/>
  <text x="536" y="130" text-anchor="middle" font-size="8" font-weight="bold" fill="#B8860B">Core</text>
  <line x1="480" y1="126" x2="510" y2="126" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arr134g)"/>
  <line x1="562" y1="126" x2="592" y2="126" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arr134g)"/>
  <text x="536" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">τ = NIAB = Cθ</text>
  <text x="536" y="214" text-anchor="middle" font-size="9" fill="#0F9D58">S_I = NBA/C | S_V = S_I/R</text>
  <text x="536" y="229" text-anchor="middle" font-size="8" fill="#64748B">Linear scale (sin 90° = 1)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Wire force:** $\vec F = I(\vec L_{\text{eff}} \times \vec B)$. **Parallel wires:** $\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}$.
- **Loop dipole & torque:** $M = NIA$, $\tau = MB\sin\theta$, $U = -MB\cos\theta$.
- **MCG balance:** $NBIA = C\theta$; $S_I = \frac{NBA}{C}$; $S_V = \frac{NBA}{CR}$.
- **Dimensions of torsional constant $C$:** $[ML^2 T^{-2}]$ (since radians are dimensionless!).

#### Common Mistakes & Traps

- **Using the angle of the coil *plane* instead of the *normal* $\vec M$:** When the coil **plane** is *perpendicular* to $\vec B$, the **normal $\vec M$** is *parallel* to $\vec B$ ($\theta = 0^\circ$, $\tau = 0$, stable equilibrium)! When the coil plane is *parallel* to $\vec B$, $\theta = 90^\circ$ ($\tau = \tau_{\max} = NIAB$)!
- **Reversing attract/repel for parallel wires:** Opposite of charges! **Like-direction currents ATTRACT**; opposite-direction currents REPEL!
- **Saying a closed loop always feels force in uniform $B$:** Net *force* is zero in uniform $B$; only *torque* may be non-zero! (Net force arises only in **non-uniform** $B$!)
- **Saying increasing $N$ always boosts $S_V$:** Only if $R$ is somehow kept constant! For the same wire material/thickness, $R \propto N$ cancels the extra $N$.

#### JEE Main Speed Shortcuts

- **Quick $F/L$ constant:** $\frac{\mu_0}{2\pi} = 2\times 10^{-7}\text{ N/A}^2$! So $F/L = 2\times 10^{-7}\frac{I_1 I_2}{d}$ instantly!
- **Non-uniform square loop force:** For $\vec B = B_0(1 + kx)\hat k$ and square side $a$, $F_{\text{net}} = I B_0 k a^3$! (Check: $\Delta B = B_0 k a$, times $I a$ gives $I B_0 k a^2$! Always verify dimensionally: $B_0 k$ has unit T/m, times $a^2$ gives T·m, times $I$ gives N!)
- **Straight wire rotated $90^\circ$ from plane $\perp B$:** $W = MB = NIAB$ directly!

### Solved Examples (Topic 13.4)

#### Example 1 (Class 10 Foundation — Force Between Two Parallel Wires)
Two parallel wires $5\text{ cm}$ apart carry $4\text{ A}$ and $6\text{ A}$ in the same direction. Find force on a $2\text{ m}$ segment.

- **Solution:**
  1. $F = \left(2\times 10^{-7}\frac{I_1 I_2}{d}\right)L = \left(2\times 10^{-7}\frac{4\times 6}{0.05}\right)(2) = 1.92\times 10^{-4}\text{ N}$ (attractive).

#### Example 2 (Concept Check — Semicircular Wire in Uniform Field)
A rigid wire consists of a semicircle of radius $R$ carrying current $i$ inside perpendicular field $\vec B = B\hat k$. Find the magnitude of magnetic force on the curved semicircle.

- **Solution:**
  1. Replace the arc with its straight chord of length $L_{\text{eff}} = 2R$ perpendicular to $\vec B$.
  2. $F = i B (2R) = 2iBR$.

#### Example 3 (Intermediate — Square Loop in Linearly Varying Field)
A square loop of side $2\text{ m}$ carries $2\text{ A}$ in the $xy$-plane inside $\vec B = 5(1 + 4x)\hat k\text{ T}$. Find net magnetic force magnitude on the loop.

- **Solution:**
  1. Top and bottom sides (along $x$) feel equal and opposite forces that cancel.
  2. Left edge ($x = 0$): $B_1 = 5\text{ T}$. Right edge ($x = 2\text{ m}$): $B_2 = 5(1 + 8) = 45\text{ T}$.
  3. $F_{\text{net}} = I a (B_2 - B_1) = 2\times 2\times (45 - 5) = 160\text{ N}$.

#### Example 4 (JEE Main Level — Work to Rotate a Current Coil)
A $100$-turn coil of area $5\times 10^{-3}\text{ m}^2$ carrying $1\text{ mA}$ sits with its plane *perpendicular* to $B = 0.20\text{ T}$. Find work to rotate it by $90^\circ$.

- **Solution:**
  1. Plane $\perp \vec B \implies \theta_i = 0^\circ$ ($U_i = -MB$); after $90^\circ$, $\theta_f = 90^\circ$ ($U_f = 0$).
  2. $M = NIA = 100(10^{-3})(5\times 10^{-3}) = 5\times 10^{-4}\text{ A}\cdot\text{m}^2$.
  3. $W = U_f - U_i = MB = (5\times 10^{-4})(0.20) = 10^{-4}\text{ J} = 100\mu\text{J}$.

#### Example 5 (JEE Main Level — MCG Torsional Constant)
A moving coil galvanometer ($N = 100, A = 2.0\text{ cm}^2, B = 0.01\text{ T}$) deflects $0.05\text{ rad}$ at $I = 10\text{ mA}$. Find torsional constant $C$.

- **Solution:**
  1. $C = \frac{NBIA}{\theta} = \frac{100(0.01)(10\times 10^{-3})(2.0\times 10^{-4})}{0.05} = \frac{2\times 10^{-6}}{0.05} = 4\times 10^{-5}\text{ N}\cdot\text{m/rad}$.

### Try These (Topic 13.4)

1. **[Conceptual]** Two long parallel wires carrying currents in **opposite** directions:
a) Attract each other
b) Repel each other
c) Exert zero force on each other
d) Twist perpendicular to each other

2. **[Conceptual]** The net magnetic force on a closed current-carrying loop placed in a **uniform** magnetic field is always:
a) $NIAB$
b) $BIL$
c) Zero
d) Maximum

3. **[Conceptual]** A soft-iron core and concave magnets inside a moving coil galvanometer produce a radial field so that:
a) Resistance drops to zero
b) Deflection $\theta$ is strictly proportional to current $I$
c) Voltage sensitivity becomes infinite
d) Coil never rotates

4. **[Conceptual]** The dimensional formula of torsional constant $C$ in a moving coil galvanometer is:
a) $[ML^2 T^{-2}]$
b) $[MLT^{-2}]$
c) $[ML^2 T^{-1}]$
d) $[MT^{-2}]$

5. **[Conceptual]** A planar current coil of magnetic moment $M$ sits with its **plane parallel** to uniform field $B$. Its torque and potential energy are:
a) $\tau = 0, U = -MB$
b) $\tau = MB, U = 0$
c) $\tau = MB, U = -MB$
d) $\tau = 0, U = +MB$

6. **[Conceptual]** Current sensitivity of a galvanometer is $S_I = NBA/C$. If coil resistance is $R$, its voltage sensitivity $S_V$ equals:
a) $S_I \cdot R$
b) $S_I / R$
c) $R / S_I$
d) $S_I^2 / R$

7. **[Conceptual]** A straight wire of mass $40\text{ g}$ and length $50\text{ cm}$ floats horizontally in a perpendicular field $B = 0.40\text{ T}$ ($g = 10\text{ m/s}^2$). The current required is:
a) $1\text{ A}$
b) $2\text{ A}$
c) $4\text{ A}$
d) $5\text{ A}$

8. **[Conceptual]** A $3\text{ m}$ wire carrying $5\text{ A}$ lies parallel to a uniform magnetic field of $2\text{ T}$. The magnetic force on the wire is:
a) $30\text{ N}$
b) $15\text{ N}$
c) $6\text{ N}$
d) Zero

9. **[Conceptual]** If current in two parallel wires is both doubled and their separation is doubled, the force per unit length between them:
a) Quadruples
b) Doubles
c) Remains unchanged
d) Halves

10. **[Conceptual]** Three long parallel wires $P, Q, R$ carry currents $3\text{ A}$ (up), $1\text{ A}$ (down), and $2\text{ A}$ (down), with $Q$ lying $3\text{ cm}$ right of $P$ and $2\text{ cm}$ left of $R$. The net force direction on $Q$ is:
a) Toward $P$
b) Toward $R$
c) Out of the page
d) Zero

11. **[JEE Main 2025 Apr]** A $4.0\text{ cm}$ long straight wire carrying a current of $8\text{ A}$ is placed perpendicular to a uniform magnetic field of $0.15\text{ T}$. The magnetic force on the wire is:
a) $24\text{ mN}$
b) $36\text{ mN}$
c) $48\text{ mN}$
d) $64\text{ mN}$

12. **[JEE Main 2025 Apr]** Two MCG coils have: $M_1$: $R_1=5\Omega, N_1=15, A_1=3.6\times 10^{-3}\text{ m}^2, B_1=0.25\text{ T}$; $M_2$: $R_2=7\Omega, N_2=21, A_2=1.8\times 10^{-3}\text{ m}^2, B_2=0.50\text{ T}$. With equal spring constants $C$, the ratio of voltage sensitivities $S_{V1} : S_{V2}$ is:
a) $1 : 1$
b) $1 : 4$
c) $1 : 3$
d) $1 : 2$

13. **[JEE Main 2025 Jan]** Consider a moving coil galvanometer (MCG): (A) Torsional constant has dimensions $[ML^2 T^{-2}]$. (B) Increasing current sensitivity may not necessarily increase voltage sensitivity. (C) Doubling $N$ doubles voltage sensitivity. (D) Shunt of large value converts MCG to ammeter. (E) Current sensitivity varies inversely with $N$. Choose the correct option:
a) A, D Only
b) A, B, E Only
c) B, D, E Only
d) A, B Only

14. **[JEE Main 2024 Apr — 05 April Shift 1]** A $2\text{ A}$ current-carrying straight metal wire of resistance $1\Omega$, resistivity $2\times 10^{-6}\Omega\cdot\text{m}$, area $10\text{ mm}^2$, and mass $500\text{ g}$ is suspended horizontally in mid-air by a uniform magnetic field $\vec B$ ($g = 10\text{ m/s}^2$). The magnitude of $B$ is:
a) $2\times 10^{-1}\text{ T}$
b) $5\times 10^{-1}\text{ T}$
c) $8\times 10^{-1}\text{ T}$
d) $10\times 10^{-1}\text{ T}$

15. **[JEE Main 2024 Jan — 01 February Shift 2]** A moving coil galvanometer has $100$ turns each of area $2.0\text{ cm}^2$. Magnetic field is $0.01\text{ T}$ and deflection is $0.05\text{ rad}$ for $10\text{ mA}$. The torsional constant is $x\times 10^{-5}\text{ N}\cdot\text{m/rad}$, where $x$ is:
a) $2$
b) $4$
c) $5$
d) $8$

### Answer Key (Topic 13.4)

1. b
2. c
3. b
4. a
5. b
6. b
7. b
8. d
9. b
10. b
11. c
12. a
13. d
14. b
15. b

### Step-by-Step Solutions (Topic 13.4)

1. **b:** Opposite parallel currents repel each other (verified by right-hand rule and $\vec F = I\vec L \times \vec B$).
2. **c:** Closed loop gives $\oint d\vec l = \vec 0$, so net force is zero in any uniform magnetic field.
3. **b:** Radial field keeps $\theta_{\vec M, \vec B} = 90^\circ$ at every coil angle, giving linear scale $\theta = (NBA/C)I$.
4. **a:** $C = \tau/\theta$, and angle is dimensionless, so $[C] = [\tau] = [ML^2 T^{-2}]$.
5. **b:** Plane parallel to $\vec B$ puts normal $\vec M$ at $90^\circ$ to $\vec B$: $\tau = MB\sin 90^\circ = MB$, $U = -MB\cos 90^\circ = 0$.
6. **b:** $S_V = \theta/V = \theta/(IR) = S_I / R$.
7. **b:** $ILB = mg \implies I = \frac{0.04\times 10}{0.5\times 0.4} = \frac{0.4}{0.2} = 2\text{ A}$.
8. **d:** Parallel means $\theta = 0^\circ \implies \sin 0^\circ = 0 \implies F = 0$.
9. **b:** $F/L \propto I_1 I_2/d \implies \frac{2\times 2}{2} = 2$ (doubles).
10. **b:** $P$ (opposite to $Q$) repels $Q$ toward $R$; $R$ (same as $Q$) attracts $Q$ toward $R$. Both push toward $R$!
11. **c:** $F = ILB = 8\times 0.04\times 0.15 = 0.048\text{ N} = 48\text{ mN}$.
12. **a:** $\frac{S_{V1}}{S_{V2}} = \frac{N_1 A_1 B_1 R_2}{N_2 A_2 B_2 R_1} = \frac{15(3.6)(0.25)(7)}{21(1.8)(0.50)(5)} = \frac{94.5}{94.5} = 1 : 1$.
13. **d:** (A) and (B) are true; (C) is false ($R$ also rises with $N$); (D) is false (ammeter needs *small* shunt); (E) is false ($S_I \propto N$).
14. **b:** Length $L = \frac{RA}{\rho} = \frac{1\times 10^{-5}}{2\times 10^{-6}} = 5\text{ m}$. $B = \frac{mg}{IL} = \frac{0.5\times 10}{2\times 5} = 0.5\text{ T} = 5\times 10^{-1}\text{ T}$.
15. **b:** $C = \frac{NBIA}{\theta} = \frac{100(0.01)(0.01)(2\times 10^{-4})}{0.05} = 4\times 10^{-5}\text{ N}\cdot\text{m/rad} \implies x = 4$.

---

## Topic 13.5: Bar Magnet, Magnetic Dipole & Magnetic Properties of Matter

### Full Detailed Explanation

#### Everyday Intuition

Snap a refrigerator bar magnet straight in half expecting to hold a lonely North pole in your left hand and a South pole in your right—impossible! Each half instantly sprouts its own North **and** South pole! Unlike electric charges, **magnetic monopoles do not exist**—every magnet is built from microscopic atomic current loops forming closed, continuous magnetic field loops. Materials react to those loops in three distinct ways: **diamagnetic** (weakly repelled), **paramagnetic** (weakly attracted), and **ferromagnetic** (strongly locked into magnetic **domains** that vanish above the Curie temperature!).

#### Step-by-Step Concept Mechanism

1. **Bar Magnet as an Equivalent Dipole ($m$ or $M$):**
   - Pole strength $q_m$ ($\text{A}\cdot\text{m}$), magnetic length $2l$: magnetic dipole moment $M = q_m(2l)$ ($\text{A}\cdot\text{m}^2$ or $\text{J/T}$), pointing from **S to N** inside the magnet.
   - **Bending a thin magnetic strip of length $L$** into a semicircular arc ($L = \pi r$): new straight end-to-end separation is $2r = \frac{2L}{\pi}$, so **$M_{\text{new}} = \frac{2}{\pi}M$**!
   - Axial field (short magnet, $r \gg 2l$): $B_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{2M}{r^3}$; Equatorial: $B_{\text{eq}} = \frac{\mu_0}{4\pi}\frac{M}{r^3}$.
   - Torque & energy in uniform $\vec B$: $\tau = MB\sin\theta$, $U = -MB\cos\theta$, $W(0^\circ\to 180^\circ) = 2MB$.
   - **Cutting a bar magnet:** Cut *transversely* (across length) into $n$ pieces $\implies M' = M/n$ ($q_m$ same). Cut *longitudinally* (along length) into $n$ strips $\implies M' = M/n$ ($q_m' = q_m/n$).

2. **Magnetic Field Lines & Gauss's Law for Magnetism:**
   - Field lines go N $\to$ S *outside* the magnet and S $\to$ N *inside*—always forming **continuous closed loops**!
   - Consequently, net magnetic flux through ANY closed surface is zero ($\oint \vec B\cdot d\vec A = 0$), which directly reflects that **isolated magnetic monopoles do not exist**.

3. **Magnetizing Intensity ($H$), Magnetization ($I$ or $M_v$), Susceptibility ($\chi$) & Permeability ($\mu$):**
   - $B = \mu_0(H + M_v) = \mu H$, where $M_v = \chi H$ ($\chi$ is dimensionless!).
   - **Key exact relations:**
     $$\mu_r = \frac{\mu}{\mu_0} = 1 + \chi \implies \chi = \frac{\mu}{\mu_0} - 1$$
   - **Coercivity ($H_c$):** Reverse magnetizing field ($H_c = nI$) required inside a solenoid to completely demagnetize a permanent magnet!

4. **Comparison of Dia-, Para- and Ferromagnetic Materials:**
   - **Diamagnetic** (Bi, Cu, Water, Pb, Air, Au, Superconductors):
     - Weakly **repelled** (move from strong $\to$ weak field).
     - $\chi < 0$ (small negative, e.g., $-10^{-5}$), $0 \le \mu_r < 1$. Independent of temperature! (Perfect diamagnet / superconductor: $\chi = -1, \mu_r = 0$.)
   - **Paramagnetic** (Al, Na, $\text{O}_2$, Mg, Pt, $\text{CuCl}_2$):
     - Weakly **attracted** (align weakly along field; move from weak $\to$ strong field).
     - $\chi > 0$ (small positive, e.g., $+10^{-5}$ to $+10^{-3}$), $\mu_r > 1$ slightly.
     - **Curie's Law:** $\chi = \frac{C}{T}$ (inversely proportional to kelvin temperature!).
   - **Ferromagnetic** (Fe, Ni, Co, Steel, Alnico):
     - **Strongly attracted**; atoms spontaneously align into microscopic **domains** via quantum exchange interactions!
     - $\chi \gg 1$ (hundreds to thousands), $\mu_r \gg 1$.
     - **Curie Temperature ($T_C$):** Above $T_C$, thermal agitation breaks down domain alignment, turning a ferromagnet into a **paramagnet**!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr135" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr135r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Closed Magnetic Field Loops &amp; Dia / Para / Ferro Susceptibility Behaviour</text>
  <!-- Left: Bar Magnet closed loops -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">CLOSED LOOPS (NO MONOPOLES)</text>
  <rect x="92" y="108" width="58" height="32" fill="#2563EB" fill-opacity="0.25" stroke="#2563EB" stroke-width="2"/>
  <rect x="150" y="108" width="58" height="32" fill="#DC2626" fill-opacity="0.25" stroke="#DC2626" stroke-width="2"/>
  <text x="121" y="129" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">S</text>
  <text x="179" y="129" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">N</text>
  <!-- Top loop -->
  <path d="M 208 116 C 266 56, 34 56, 92 116" fill="none" stroke="#B8860B" stroke-width="2"/>
  <polygon points="145,71 156,66 156,76" fill="#B8860B"/>
  <!-- Bottom loop -->
  <path d="M 208 132 C 266 192, 34 192, 92 132" fill="none" stroke="#B8860B" stroke-width="2"/>
  <polygon points="145,177 156,172 156,182" fill="#B8860B"/>
  <!-- Inside S -> N -->
  <line x1="128" y1="124" x2="170" y2="124" stroke="#0F9D58" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#arr135)"/>
  <text x="150" y="206" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">∮ B · dA = 0 always</text>
  <text x="150" y="222" text-anchor="middle" font-size="8" fill="#64748B">Outside: N → S | Inside: S → N</text>
  <text x="150" y="234" text-anchor="middle" font-size="8" fill="#B8860B">Bent semicircle: M' = 2M / π</text>
  <!-- Divider -->
  <line x1="296" y1="36" x2="296" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: 3 columns summary -->
  <text x="468" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">MAGNETIC MATERIALS (μ_r = 1 + χ)</text>
  <rect x="314" y="60" width="96" height="148" rx="6" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <text x="362" y="80" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">DIAMAGNETIC</text>
  <text x="362" y="102" text-anchor="middle" font-size="9" fill="currentColor">χ &lt; 0 (small)</text>
  <text x="362" y="120" text-anchor="middle" font-size="9" fill="currentColor">0 ≤ μ_r &lt; 1</text>
  <text x="362" y="140" text-anchor="middle" font-size="8" fill="#64748B">Weakly repelled</text>
  <text x="362" y="158" text-anchor="middle" font-size="8" fill="#64748B">T-independent</text>
  <text x="362" y="182" text-anchor="middle" font-size="8" fill="#2563EB">Cu, Bi, H₂O, Au</text>
  <rect x="420" y="60" width="96" height="148" rx="6" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="468" y="80" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">PARAMAGNETIC</text>
  <text x="468" y="102" text-anchor="middle" font-size="9" fill="currentColor">χ &gt; 0 (small)</text>
  <text x="468" y="120" text-anchor="middle" font-size="9" fill="currentColor">μ_r slightly &gt; 1</text>
  <text x="468" y="140" text-anchor="middle" font-size="8" fill="#64748B">Weakly attracted</text>
  <text x="468" y="158" text-anchor="middle" font-size="8" fill="#0F9D58">Curie: χ = C/T</text>
  <text x="468" y="182" text-anchor="middle" font-size="8" fill="#0F9D58">Al, Na, O₂, Mg</text>
  <rect x="526" y="60" width="98" height="148" rx="6" fill="none" stroke="#DC2626" stroke-width="1.6"/>
  <text x="575" y="80" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">FERROMAGNETIC</text>
  <text x="575" y="102" text-anchor="middle" font-size="9" fill="currentColor">χ ≫ 1 (huge)</text>
  <text x="575" y="120" text-anchor="middle" font-size="9" fill="currentColor">μ_r ≫ 1</text>
  <text x="575" y="140" text-anchor="middle" font-size="8" fill="#64748B">Domains form</text>
  <text x="575" y="158" text-anchor="middle" font-size="8" fill="#DC2626">T &gt; T_C ⇒ Para</text>
  <text x="575" y="182" text-anchor="middle" font-size="8" fill="#DC2626">Fe, Ni, Co, Steel</text>
  <text x="468" y="229" text-anchor="middle" font-size="8" fill="#64748B">Coercivity demagnetizing solenoid: H_c = n I</text>
</svg>

#### Formulas, Symbols & Conditions

- **Bar magnet dipole:** $M = q_m(2l)$, $W(0^\circ\to 180^\circ) = 2MB$, $\tau = MB\sin\theta$, $U = -MB\cos\theta$.
- **Susceptibility & permeability:** $\mu_r = \frac{\mu}{\mu_0} = 1 + \chi \implies \chi = \frac{\mu}{\mu_0} - 1$.
- **Curie's law (paramagnet):** $\chi = \frac{C}{T}$.
- **Demagnetizing solenoid:** $H_c = nI = \frac{N}{L}I$.

#### Common Mistakes & Traps

- **Confusing $\mu_r$ with $\chi$:** Remember $\mu_r = 1 + \chi$ (so for vacuum, $\mu_r = 1$ and $\chi = 0$; for diamagnet, $\chi < 0$ and $\mu_r < 1$)!
- **Saying paramagnetic materials are *strongly* attracted:** Only **ferromagnets** attract strongly! Paramagnets are *weakly* attracted (strong field pulls them gently).
- **Forgetting Gauss $\to$ Tesla conversion:** $800\text{ G} = 800\times 10^{-4}\text{ T} = 0.08\text{ T}$!
- **Confusing Curie disintegration with why domains form:** Domains form spontaneously at low $T$ via quantum exchange interactions; they break apart above Curie temperature $T_C$ due to thermal agitation!

#### JEE Main Speed Shortcuts

- **Rotating dipole energy ratio:** Given $\tau = MB\sin\theta$, compute $U = -MB\cos\theta = -\tau\cot\theta$ instantly! (Example: $\tau = 80\sqrt{3}$ at $60^\circ \implies U = -80\sqrt{3}/\sqrt{3} = -80\text{ J}$!)
- **Straight strip bent into arc of angle $\theta$:** $M_{\text{arc}} = M\frac{\sin(\theta/2)}{\theta/2}$ (for semicircle $\theta = \pi$: $\frac{2}{\pi}M$!).
- **Superconductor susceptibility:** $\chi = -1$, $\mu_r = 0$ (perfect Meissner expulsion!).

### Solved Examples (Topic 13.5)

#### Example 1 (Class 10 Foundation — Dipole Torque & Potential Energy)
A bar magnet of moment $0.5\text{ A}\cdot\text{m}^2$ sits in a uniform field of $8\times 10^{-2}\text{ T}$. Find work to rotate it from most stable ($0^\circ$) to most unstable ($180^\circ$) position.

- **Solution:**
  1. $W = 2MB = 2(0.5)(8\times 10^{-2}) = 8\times 10^{-2}\text{ J}$.

#### Example 2 (Concept Check — Bending a Magnetic Strip)
A straight magnetic strip has magnetic moment $44\text{ A}\cdot\text{m}^2$. Bent into a semicircle ($\pi = 22/7$), find its new magnetic moment.

- **Solution:**
  1. $M_{\text{new}} = \frac{2}{\pi}M = \frac{2}{22/7}\times 44 = \frac{14}{22}\times 44 = 28\text{ A}\cdot\text{m}^2$.

#### Example 3 (Intermediate — Demagnetizing Current via Coercivity)
A bar magnet has coercivity $5\times 10^3\text{ A/m}$. What current through a $30\text{ cm}$ solenoid of $150$ turns demagnetizes it?

- **Solution:**
  1. $n = \frac{150}{0.30} = 500\text{ m}^{-1}$.
  2. $H_c = nI \implies I = \frac{5000}{500} = 10\text{ A}$.

#### Example 4 (JEE Main Level — Instant $U$ from $\tau$ Shortcut)
A magnetic dipole experiences torque $80\sqrt{3}\text{ N}\cdot\text{m}$ when inclined at $60^\circ$ to a uniform field. Find its potential energy.

- **Solution:**
  1. $U = -\tau\cot 60^\circ = -80\sqrt{3}\times \frac{1}{\sqrt{3}} = -80\text{ J}$.

#### Example 5 (JEE Main Level — Short Magnet in Gauss Field)
A short magnet at $30^\circ$ to $800\text{ G}$ feels torque $0.016\text{ N}\cdot\text{m}$. Find work to flip it from $0^\circ$ to $180^\circ$.

- **Solution:**
  1. $B = 800\times 10^{-4} = 0.08\text{ T}$.
  2. $MB = \frac{\tau}{\sin 30^\circ} = \frac{0.016}{0.5} = 0.032\text{ J}$.
  3. $W = 2MB = 2(0.032) = 0.064\text{ J} = 64\times 10^{-3}\text{ J}$.

### Try These (Topic 13.5)

1. **[Conceptual]** For a diamagnetic material, magnetic susceptibility $\chi$ is:
a) Large and positive
b) Small and positive
c) Small and negative
d) Infinite

2. **[Conceptual]** Above the Curie temperature $T_C$, a ferromagnetic substance transforms into a:
a) Diamagnet
b) Paramagnet
c) Superconductor
d) Permanent magnet

3. **[Conceptual]** The net magnetic flux through any closed Gaussian surface enclosing a bar magnet is:
a) $\mu_0 q_m$
b) $q_m/\epsilon_0$
c) Zero
d) Infinite

4. **[Conceptual]** Magnetic field lines **inside** a bar magnet run from:
a) North pole to South pole
b) South pole to North pole
c) Center radially outward
d) Zero field exists inside

5. **[Conceptual]** Which material obeys Curie's law ($\chi \propto 1/T$)?
a) Diamagnetic
b) Paramagnetic
c) Vacuum
d) Ideal superconductor

6. **[Conceptual]** A perfect diamagnetic superconductor has susceptibility $\chi$ and relative permeability $\mu_r$ equal to:
a) $\chi = 0, \mu_r = 1$
b) $\chi = -1, \mu_r = 0$
c) $\chi = 1, \mu_r = 2$
d) $\chi = \infty, \mu_r = \infty$

7. **[Conceptual]** Cutting a bar magnet of moment $M$ into two equal halves **across its length** produces two magnets each of moment:
a) $M$
b) $M/2$
c) $M/4$
d) $2M$

8. **[Conceptual]** A magnetic strip of moment $M$ is bent into a complete closed circle. Its new magnetic moment is:
a) $M$
b) $2M/\pi$
c) $M/2$
d) Zero

9. **[Conceptual]** Paramagnetic substances placed in a non-uniform magnetic field tend to move:
a) From strong field to weak field
b) From weak field to strong field
c) Perpendicular to field gradient
d) Not at all

10. **[Conceptual]** If a material has relative permeability $\mu_r = 1.002$, its magnetic susceptibility $\chi$ is:
a) $2.002$
b) $0.002$
c) $-0.002$
d) $1.002$

11. **[JEE Main 2026 Jan — 23 January Shift 1]** Assertion (A): Individual atoms in a ferromagnetic material possess a magnetic dipole moment and interact spontaneously to form domains. Reason (R): At high enough temperature (Curie temperature), the domain structure disintegrates and magnetization disappears. Choose the correct option:
a) (A) is true but (R) is false
b) Both (A) and (R) are true but (R) is not the correct explanation of (A)
c) (A) is false but (R) is true
d) Both (A) and (R) are true and (R) is the correct explanation of (A)

12. **[JEE Main 2026 Jan — 24 January Shift 1]** A short bar magnet placed with its axis at $30^\circ$ with an external field of $800\text{ G}$ experiences a torque of $0.016\text{ N}\cdot\text{m}$. The work done in moving it from most stable to most unstable position is $\alpha\times 10^{-3}\text{ J}$, where $\alpha$ is:
a) $16$
b) $32$
c) $64$
d) $128$

13. **[JEE Main 2025 Apr]** A magnetic dipole experiences a torque of $80\sqrt{3}\text{ N}\cdot\text{m}$ when placed in a uniform magnetic field at an angle of $60^\circ$ with the field. The potential energy of the dipole is:
a) $80\text{ J}$
b) $-40\sqrt{3}\text{ J}$
c) $-60\text{ J}$
d) $-80\text{ J}$

14. **[JEE Main 2025 Apr]** Assertion (A): Magnetic monopoles do not exist. Reason (R): Magnetic field lines are continuous and form closed loops. Choose the correct option:
a) Both (A) and (R) are correct but (R) is not the correct explanation of (A)
b) (A) is correct but (R) is not correct
c) Both (A) and (R) are correct and (R) is the correct explanation of (A)
d) (A) is not correct but (R) is correct

15. **[JEE Main 2025 Apr]** The relationship between magnetic susceptibility ($\chi$) and magnetic permeability ($\mu$) is:
a) $\chi = \frac{\mu}{\mu_0} - 1$
b) $\chi = \frac{\mu_r}{\mu_0} + 1$
c) $\chi = \mu_r + 1$
d) $\chi = 1 - \frac{\mu}{\mu_0}$

### Answer Key (Topic 13.5)

1. c
2. b
3. c
4. b
5. b
6. b
7. b
8. d
9. b
10. b
11. b
12. c
13. d
14. c
15. a

### Step-by-Step Solutions (Topic 13.5)

1. **c:** Diamagnets oppose applied fields weakly, giving small negative $\chi$ ($\sim -10^{-5}$).
2. **b:** Above $T_C$, thermal motion destroys ferromagnetic domains, leaving paramagnetic behaviour.
3. **c:** Absence of magnetic monopoles guarantees every entering line also exits ($\oint \vec B\cdot d\vec A = 0$).
4. **b:** Magnetic field lines close smoothly through the magnet from South to North.
5. **b:** Paramagnets align thermally, obeying Curie's law $\chi = C/T$.
6. **b:** Superconductors expel magnetic flux completely ($B = 0 \implies \mu_r = 0 \implies \chi = \mu_r - 1 = -1$).
7. **b:** Pole strength $q_m$ stays unchanged while length halves, giving $M' = M/2$.
8. **d:** Forming a closed ring brings N and S poles together ($2r_{\text{sep}} = 0$), yielding $M = 0$.
9. **b:** Positive susceptibility pulls paramagnets gently toward stronger field regions.
10. **b:** $\chi = \mu_r - 1 = 1.002 - 1 = 0.002$.
11. **b:** Both statements describe true facts of ferromagnetism, but high-$T$ disintegration does not explain why domains form spontaneously at low $T$.
12. **c:** $B = 0.08\text{ T}$; $MB = 0.016/\sin 30^\circ = 0.032\text{ J}$. Flipping $0^\circ \to 180^\circ$ requires $W = 2MB = 0.064\text{ J} = 64\times 10^{-3}\text{ J} \implies \alpha = 64$.
13. **d:** $MB = \frac{80\sqrt{3}}{\sqrt{3}/2} = 160\text{ J}$. $U = -MB\cos 60^\circ = -80\text{ J}$.
14. **c:** Continuous closed loops have no starting/ending point charges, directly reflecting non-existence of magnetic monopoles.
15. **a:** $\mu_r = \mu/\mu_0 = 1 + \chi \implies \chi = \mu/\mu_0 - 1$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Apr]** A loop carrying current $I = 12\text{ A}$ consists of two concentric semicircular segments of radii $R_1 = 6\pi\text{ m}$ and $R_2 = 4\pi\text{ m}$ joined by straight radial segments. The magnitude of net magnetic field at center $O$ is $k\times 10^{-7}\text{ T}$ ($\mu_0 = 4\pi\times 10^{-7}$ SI). The value of $k$ is:
a) $1$
b) $2$
c) $3$
d) $4$

2. **[JEE Main 2025 Apr]** A particle of charge $1.6\mu\text{C}$ and mass $16\mu\text{g}$ is fired perpendicular to a uniform magnetic field of $6.28\text{ T}$ ($\pi = 3.14$). The time required (in ms) for it to return to its original location for the first time is:
a) $5\text{ ms}$
b) $10\text{ ms}$
c) $20\text{ ms}$
d) $40\text{ ms}$

3. **[JEE Main 2025 Apr]** A solenoid having area $A$ and length $l$ is filled with a material having relative permeability $\mu_r = 2$. The magnetic energy stored in the solenoid for field $B$ is:
a) $B^2 Al / \mu_0$
b) $B^2 Al / (2\mu_0)$
c) $B^2 Al / (8\mu_0)$
d) $B^2 Al / (4\mu_0)$

4. **[JEE Main 2024 Apr — 08 April Shift 1]** Paramagnetic substances: (A) align themselves along the external magnetic field. (B) attract strongly toward external magnetic field. (C) have susceptibility slightly more than zero. (D) move from strong field to weak field. Choose the correct option:
a) A, B, C Only
b) A, B, C, D
c) A, C Only
d) B, D Only

5. **[JEE Main 2024 Apr — 09 April Shift 2]** A straight magnetic strip has a magnetic moment of $44\text{ A}\cdot\text{m}^2$. If the strip is bent into a semicircular shape ($\pi = 22/7$), its magnetic moment will be:
a) $14\text{ A}\cdot\text{m}^2$
b) $22\text{ A}\cdot\text{m}^2$
c) $28\text{ A}\cdot\text{m}^2$
d) $44\text{ A}\cdot\text{m}^2$

6. **[JEE Main 2025 Jan]** A tightly wound long solenoid carries $1.5\text{ A}$. An electron executes uniform circular motion inside it with period $75\text{ ns}$ ($m_e = 9\times 10^{-31}\text{ kg}, e = 1.6\times 10^{-19}\text{ C}, \mu_0 = 4\pi\times 10^{-7}$ SI). The number of turns per metre is:
a) $125$
b) $250$
c) $500$
d) $750$

7. **[JEE Main 2025 Jan]** $N$ equally spaced charges each of value $q$ are placed on a circle of radius $R$ rotating about its axis at angular speed $\omega$. A big Amperian loop $B$ encloses the circle while a small loop $A$ links the ring once. The magnitude $|I_A - I_B|$ is:
a) $2\pi q\omega/N$
b) $N^2 q\omega/(2\pi)$
c) $Nq\omega/\pi$
d) $Nq\omega/(2\pi)$

8. **[JEE Main 2024 Apr — 04 April Shift 1]** An electron is projected with uniform velocity along the axis inside a current-carrying long solenoid. Then:
a) The electron continues to move with uniform velocity along the axis of the solenoid
b) The electron accelerates along the axis
c) The electron path is circular about the axis
d) The electron executes a helical path at $45^\circ$

9. **[JEE Main 2024 Apr — 05 April Shift 2]** The electrostatic force $\vec F_1$ and magnetic force $\vec F_2$ acting on a charge $q$ moving with velocity $\vec v$ are:
a) $\vec F_1 = q\vec E$, $\vec F_2 = q(\vec v \times \vec B)$
b) $\vec F_1 = q\vec B$, $\vec F_2 = q(\vec B \times \vec v)$
c) $\vec F_1 = q\vec E$, $\vec F_2 = q(\vec B \times \vec v)$
d) $\vec F_1 = q\vec v\cdot\vec E$, $\vec F_2 = q(\vec B\cdot\vec v)$

10. **[JEE Main 2024 Apr — 06 April Shift 1]** An element $\Delta\vec l = \Delta x\hat i$ of length $1\text{ cm}$ at the origin carries $I = 10\text{ A}$. The magnetic field on the $y$-axis at $0.5\text{ m}$ from the element is:
a) $4\times 10^{-8}\text{ T}$
b) $10\times 10^{-8}\text{ T}$
c) $8\times 10^{-8}\text{ T}$
d) $12\times 10^{-8}\text{ T}$

11. **[JEE Main 2024 Apr — 06 April Shift 1]** A circular coil of $200$ turns, area $2.5\times 10^{-4}\text{ m}^2$, carrying $100\mu\text{A}$ sits in $B = 1\text{ T}$ with $\vec M \parallel \vec B$. The work required to rotate it through $90^\circ$ is:
a) $2.5\mu\text{J}$
b) $5\mu\text{J}$
c) $10\mu\text{J}$
d) $20\mu\text{J}$

12. **[JEE Main 2024 Apr — 06 April Shift 2]** A coil of $100$ turns, area $5\times 10^{-3}\text{ m}^2$, carrying $1\text{ mA}$ sits in $B = 0.20\text{ T}$ with its plane perpendicular to $\vec B$. The work done in turning the coil through $90^\circ$ is:
a) $50\mu\text{J}$
b) $100\mu\text{J}$
c) $200\mu\text{J}$
d) $25\mu\text{J}$

13. **[JEE Main 2024 Apr — 08 April Shift 1]** An electron of kinetic energy $5\text{ eV}$ enters perpendicular to a uniform magnetic field of $3\mu\text{T}$. The electric field $E$ applied perpendicular to both $\vec v$ and $\vec B$ so the electron moves undeflected is ($m_e = 9\times 10^{-31}\text{ kg}, e = 1.6\times 10^{-19}\text{ C}$):
a) $2\text{ N/C}$
b) $3\text{ N/C}$
c) $4\text{ N/C}$
d) $6\text{ N/C}$

14. **[JEE Main 2024 Apr — 08 April Shift 2]** A long straight wire of radius $a$ carries a steady current $I$ distributed uniformly over its cross-section. The ratio of magnetic field at $r = a/2$ to that at $r = 2a$ from the axis is:
a) $1 : 4$
b) $1 : 1$
c) $3 : 4$
d) $4 : 1$

15. **[JEE Main 2024 Apr — 04 April Shift 2]** The magnetic moment of a bar magnet is $0.5\text{ A}\cdot\text{m}^2$. Suspended in a uniform field of $8\times 10^{-2}\text{ T}$, the work done in rotating it from most stable to most unstable position is:
a) $8\times 10^{-2}\text{ J}$
b) $4\times 10^{-2}\text{ J}$
c) Zero
d) $16\times 10^{-2}\text{ J}$

16. **[JEE Main 2024 Apr — 08 April Shift 2]** The coercivity of a magnet is $5\times 10^3\text{ A/m}$. The current required through a solenoid of length $30\text{ cm}$ and $150$ turns to demagnetize it is:
a) $5\text{ A}$
b) $10\text{ A}$
c) $15\text{ A}$
d) $20\text{ A}$

17. **[JEE Main 2024 Jan — 01 February Shift 1]** A regular polygon of $6$ sides is formed by bending a wire of length $4\pi\text{ m}$. If current $4\pi\sqrt{3}\text{ A}$ flows around it, the magnetic field at the center is $x\times 10^{-7}\text{ T}$, where $x$ is:
a) $36$
b) $48$
c) $72$
d) $144$

18. **[JEE Main 2024 Jan — 27 January Shift 1]** A proton moves with constant velocity through a region containing fields $\vec E$ and $\vec B$. Possible configurations are: (A) $E=0, B=0$; (B) $E=0, B\neq 0$; (C) $E\neq 0, B=0$; (D) $E\neq 0, B\neq 0$. Choose the correct option:
a) (A), (B) and (C) only
b) (A), (C) and (D) only
c) (A), (B) and (D) only
d) (B), (C) and (D) only

19. **[JEE Main 2024 Jan — 29 January Shift 2]** Two particles $X$ and $Y$ having equal charges are accelerated through the same potential difference and enter normally into uniform magnetic field $B$, tracing circles of radii $R_1$ and $R_2$. Their mass ratio $m_X / m_Y$ is:
a) $(R_2/R_1)^2$
b) $(R_1/R_2)^2$
c) $R_1/R_2$
d) $R_2/R_1$

20. **[JEE Main 2024 Jan — 31 January Shift 1]** An electron moves through uniform magnetic field $\vec B = B_0\hat i + 2B_0\hat j\text{ T}$ with velocity $\vec u = 3\hat i + 5\hat j\text{ m/s}$. If magnetic force magnitude is $5e\text{ N}$, the value of $|B_0|$ (in T) is:
a) $1$
b) $2.5$
c) $5$
d) $10$

21. **[Practice]** A long straight wire carries $10\text{ A}$. Magnetic field at $20\text{ cm}$ perpendicular from the wire is:
a) $10^{-5}\text{ T}$
b) $2\times 10^{-5}\text{ T}$
c) $5\times 10^{-6}\text{ T}$
d) $10^{-4}\text{ T}$

22. **[Practice]** A circular loop of $50$ turns and radius $10\text{ cm}$ carries $2\text{ A}$. Field at its center is approximately:
a) $6.28\times 10^{-4}\text{ T}$
b) $3.14\times 10^{-4}\text{ T}$
c) $1.26\times 10^{-3}\text{ T}$
d) $6.28\times 10^{-5}\text{ T}$

23. **[Practice]** What is the radius of curvature of an electron accelerated from rest through $100\text{ V}$ entering perpendicular to $B = 10^{-3}\text{ T}$? (Take $e/m = 1.76\times 10^{11}\text{ C/kg}$, approximately $\sqrt{2\times 100 / 1.76\times 10^{11}} \approx 3.37\times 10^{-5}$.)
a) $3.37\text{ mm}$
b) $3.37\text{ cm}$
c) $33.7\text{ cm}$
d) $0.34\text{ mm}$

24. **[Practice]** A solenoid of $1000\text{ turns/m}$ carries $0.5\text{ A}$. Magnetic field inside it is:
a) $2\pi\times 10^{-4}\text{ T}$
b) $4\pi\times 10^{-4}\text{ T}$
c) $2\pi\times 10^{-5}\text{ T}$
d) $\pi\times 10^{-4}\text{ T}$

25. **[Practice]** A proton enters a magnetic field $B$ at $30^\circ$ with speed $v$. Its circular component radius is $r$. If the angle changes to $90^\circ$ (same $v$), the new radius is:
a) $r/2$
b) $r$
c) $2r$
d) $\sqrt{3}\,r$

26. **[Practice]** A $0.2\text{ m}$ wire carries $5\text{ A}$ at $30^\circ$ to a $0.4\text{ T}$ magnetic field. The force on the wire is:
a) $0.1\text{ N}$
b) $0.2\text{ N}$
c) $0.4\text{ N}$
d) $0.2\sqrt{3}\text{ N}$

27. **[Practice]** Which of these substances is **diamagnetic**?
a) Iron
b) Aluminium
c) Copper
d) Nickel

28. **[Practice]** A magnetic dipole of moment $2\text{ A}\cdot\text{m}^2$ rotates from $\theta = 0^\circ$ to $\theta = 60^\circ$ inside uniform field $B = 0.5\text{ T}$. Work done by external agent is:
a) $0.25\text{ J}$
b) $0.5\text{ J}$
c) $1.0\text{ J}$
d) $2.0\text{ J}$

29. **[Practice]** Magnetic field at center of a circular loop of radius $R$ is $B_0$. On the axis at $x = R$, the field is:
a) $B_0/2$
b) $B_0/4$
c) $B_0/(2\sqrt{2})$
d) $B_0/8$

30. **[Practice]** Two parallel wires separated by $10\text{ cm}$ carry $5\text{ A}$ each in the same direction. Force per unit length between them is:
a) $5\times 10^{-5}\text{ N/m}$ (repulsive)
b) $5\times 10^{-5}\text{ N/m}$ (attractive)
c) $2.5\times 10^{-5}\text{ N/m}$ (attractive)
d) $10^{-4}\text{ N/m}$ (attractive)

31. **[Practice]** An $\alpha$-particle and a proton enter perpendicular to uniform $B$ with equal **momentum**. Ratio of radii $r_\alpha : r_p$ is:
a) $1 : 2$
b) $2 : 1$
c) $1 : 1$
d) $1 : 4$

32. **[Practice]** If a paramagnetic sample has susceptibility $\chi = 4\times 10^{-4}$ at $300\text{ K}$, its susceptibility at $600\text{ K}$ is:
a) $8\times 10^{-4}$
b) $4\times 10^{-4}$
c) $2\times 10^{-4}$
d) $1\times 10^{-4}$

33. **[Practice]** The magnetic field inside a long solenoid is $B$. If both turns per unit length $n$ and current $I$ are doubled, the new magnetic field is:
a) $B$
b) $2B$
c) $4B$
d) $8B$

34. **[Practice]** A moving coil galvanometer gives $10$ divisions deflection per mA. Its current sensitivity is increased by $50\%$ when the spring constant $C$ is:
a) Increased by $50\%$
b) Reduced to $2/3$ of original
c) Doubled
d) Halved

35. **[Practice]** A circular wire loop of radius $10\text{ cm}$ has $10$ turns and carries $7\text{ A}$ ($\pi = 22/7$). Its magnetic dipole moment is:
a) $0.22\text{ A}\cdot\text{m}^2$
b) $2.2\text{ A}\cdot\text{m}^2$
c) $22\text{ A}\cdot\text{m}^2$
d) $0.022\text{ A}\cdot\text{m}^2$

36. **[Practice]** A square loop carrying $I$ lies in the $xy$-plane inside $\vec B = B_0\hat k$. The torque and net force on the loop are:
a) Both zero
b) Torque zero, force non-zero
c) Torque non-zero, force zero
d) Both non-zero

37. **[Practice]** What is the magnetic energy density inside a solenoid where $B = 2\times 10^{-3}\text{ T}$ (air core, $\mu_0 = 4\pi\times 10^{-7}$)?
a) $\frac{10}{2\pi}\text{ J/m}^3$
b) $\frac{1}{2\pi}\text{ J/m}^3$
c) $\frac{1}{\pi}\text{ J/m}^3$
d) $\frac{2}{\pi}\text{ J/m}^3$

38. **[Practice]** An electron moves in a circle of radius $r$ perpendicular to field $B$ with frequency $f$. If $B$ is doubled, the frequency becomes:
a) $f/2$
b) $f$
c) $2f$
d) $4f$

39. **[Practice]** A long thick copper wire carries uniform current $I$. The field at its surface is $B_s$. At distance $r = R/4$ inside the wire, the field is:
a) $B_s/16$
b) $B_s/4$
c) $B_s/2$
d) $4B_s$

40. **[Practice]** Relative permeability of a ferromagnetic core is $\mu_r = 501$. Its magnetic susceptibility $\chi$ is:
a) $502$
b) $501$
c) $500$
d) $499$

### Answer Key (Unit-End Practice Set)

1. a
2. b
3. d
4. c
5. c
6. b
7. d
8. a
9. a
10. a
11. b
12. b
13. c
14. b
15. a
16. b
17. c
18. c
19. b
20. c
21. a
22. a
23. b
24. a
25. c
26. b
27. c
28. b
29. c
30. b
31. a
32. c
33. c
34. b
35. b
36. a
37. a
38. c
39. b
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **a:** Straight radial arms contribute zero. $B = \frac{\mu_0 I}{4}\left(\frac{1}{4\pi} - \frac{1}{6\pi}\right) = 12\pi\times 10^{-7}\left(\frac{1}{12\pi}\right) = 1\times 10^{-7}\text{ T} \implies k = 1$.
2. **b:** $T = \frac{2\pi m}{qB} = \frac{2(3.14)(16\times 10^{-9})}{(1.6\times 10^{-6})(6.28)} = 10^{-2}\text{ s} = 10\text{ ms}$.
3. **d:** $U = \frac{B^2}{2\mu_0\mu_r}(Al) = \frac{B^2 Al}{4\mu_0}$.
4. **c:** Paramagnets align along the field (A true) and have small positive $\chi$ (C true). They are *weakly* attracted (B false) and move from weak to strong field (D false).
5. **c:** $M_{\text{arc}} = \frac{2}{\pi}M = \frac{2}{22/7}\times 44 = 28\text{ A}\cdot\text{m}^2$.
6. **b:** $n = \frac{2\pi m}{e\mu_0 I T} = \frac{9\times 10^{-31}}{2(1.6\times 10^{-19})(10^{-7})(1.5)(75\times 10^{-9})} = 250\text{ m}^{-1}$.
7. **d:** Rotating ring acts as a loop of current $I_A = \frac{Nq}{T} = \frac{Nq\omega}{2\pi}$. Big loop $B$ lies flat outside enclosing zero net piercing current ($I_B = 0$), so $|I_A - I_B| = \frac{Nq\omega}{2\pi}$.
8. **a:** $\vec v \parallel \vec B$ gives zero magnetic force, so the electron keeps moving uniformly along the axis.
9. **a:** Lorentz force law: $\vec F_1 = q\vec E$, $\vec F_2 = q(\vec v \times \vec B)$.
10. **a:** $B = \frac{10^{-7}(10)(0.01)}{(0.5)^2} = 4\times 10^{-8}\text{ T}$.
11. **b:** $M = NIA = 200(10^{-4})(2.5\times 10^{-4}) = 5\times 10^{-6}\text{ A}\cdot\text{m}^2$. $W = MB(\cos 0^\circ - \cos 90^\circ) = 5\mu\text{J}$.
12. **b:** $M = 100(10^{-3})(5\times 10^{-3}) = 5\times 10^{-4}\text{ A}\cdot\text{m}^2$. Plane $\perp B$ means $\theta_i = 0^\circ$, so $W = MB = (5\times 10^{-4})(0.20) = 100\mu\text{J}$.
13. **c:** $v = \sqrt{2(5)(1.6\times 10^{-19})/(9\times 10^{-31})} = \frac{4}{3}\times 10^6\text{ m/s}$. $E = vB = \frac{4}{3}\times 10^6\times 3\times 10^{-6} = 4\text{ N/C}$.
14. **b:** $B(a/2) = \frac{\mu_0 I}{4\pi a}$ and $B(2a) = \frac{\mu_0 I}{4\pi a}$, ratio $1 : 1$.
15. **a:** $W = 2MB = 2(0.5)(8\times 10^{-2}) = 8\times 10^{-2}\text{ J}$.
16. **b:** $n = 150/0.30 = 500\text{ m}^{-1}$. $I = H_c / n = 5000 / 500 = 10\text{ A}$.
17. **c:** Side $a = 4\pi/6 = 2\pi/3\text{ m}$, $d = \frac{a\sqrt{3}}{2} = \pi/\sqrt{3}\text{ m}$. $B = 6\times \frac{10^{-7}(4\pi\sqrt{3})}{\pi/\sqrt{3}}(2\sin 30^\circ) = 72\times 10^{-7}\text{ T} \implies x = 72$.
18. **c:** Only (C) ($E\neq 0, B=0$) guarantees net non-zero force $qE$, preventing constant velocity.
19. **b:** $R = \frac{1}{B}\sqrt{\frac{2mV}{q}} \implies m_X/m_Y = (R_1/R_2)^2$.
20. **c:** $|\vec u \times \vec B| = |3(2B_0) - 5B_0| = |B_0|$. Force magnitude $= e|B_0| = 5e \implies |B_0| = 5\text{ T}$.
21. **a:** $B = \frac{2\times 10^{-7}\times 10}{0.20} = 10^{-5}\text{ T}$.
22. **a:** $B = \frac{\mu_0 N I}{2R} = \frac{4\pi\times 10^{-7}(50)(2)}{0.20} = 2\pi\times 10^{-4} \approx 6.28\times 10^{-4}\text{ T}$.
23. **b:** $r = \frac{1}{B}\sqrt{\frac{2V}{e/m}} = 10^3(3.37\times 10^{-5}) = 0.0337\text{ m} = 3.37\text{ cm}$.
24. **a:** $B = \mu_0 n I = (4\pi\times 10^{-7})(1000)(0.5) = 2\pi\times 10^{-4}\text{ T}$.
25. **c:** $r = \frac{mv\sin 30^\circ}{qB} = \frac{mv}{2qB}$. At $90^\circ$, $\sin 90^\circ = 1$, doubling radius to $2r$.
26. **b:** $F = ILB\sin 30^\circ = 5(0.2)(0.4)(0.5) = 0.2\text{ N}$.
27. **c:** Copper is diamagnetic (Fe and Ni are ferromagnetic; Al is paramagnetic).
28. **b:** $W = MB(\cos 0^\circ - \cos 60^\circ) = 2(0.5)(0.5) = 0.5\text{ J}$.
29. **c:** $B(R) = B_0(1 + 1)^{-3/2} = B_0/(2\sqrt{2})$.
30. **b:** Same direction = attractive. $F/L = \frac{2\times 10^{-7}(25)}{0.10} = 5\times 10^{-5}\text{ N/m}$.
31. **a:** Same momentum: $r \propto 1/q \implies r_\alpha/r_p = q_p/q_\alpha = 1 : 2$.
32. **c:** Curie's law $\chi \propto 1/T$: doubling $T$ halves $\chi$ to $2\times 10^{-4}$.
33. **c:** $B = \mu_0 n I$: doubling both multiplies $B$ by $4$.
34. **b:** $S_I \propto 1/C$. Raising $S_I$ to $1.5 S_I$ ($3/2$) requires $C' = \frac{2}{3}C$.
35. **b:** $M = NIA = 10(7)\left(\frac{22}{7}\times 0.01\right) = 2.2\text{ A}\cdot\text{m}^2$.
36. **a:** Uniform $B$ gives zero net force; $\vec M \parallel \vec B$ gives $\theta = 0^\circ$ so zero torque as well.
37. **a:** $u_B = \frac{B^2}{2\mu_0} = \frac{4\times 10^{-6}}{8\pi\times 10^{-7}} = \frac{10}{2\pi}\text{ J/m}^3$.
38. **c:** Cyclotron frequency $f = \frac{qB}{2\pi m} \propto B$, so doubling $B$ doubles $f$.
39. **b:** Inside thick wire $B \propto r$, so at $r = R/4$, $B = B_s/4$.
40. **c:** $\chi = \mu_r - 1 = 501 - 1 = 500$.
