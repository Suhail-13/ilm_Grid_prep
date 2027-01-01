# Unit 06: Gravitation (Sequence 06 of 20 — Official Unit 06)

> **Prerequisite Note:** Builds directly on Unit 03 (circular centripetal force $mv^2/r$), Unit 04 (conservative forces, work–energy conservation, $F = -\frac{dU}{dr}$), and Unit 05 (angular momentum conservation $L = mvr_\perp$). Assumes strong Class 9 Gravitation basics; gravitational fields, potentials, Kepler's laws, and satellite energy are built cleanly from scratch.

## Complete List of JEE Main Topics in Unit 06
- The universal law of gravitation, vector form, superposition principle, and gravitational field intensity (including hollow/solid spheres & arcs)
- Acceleration due to gravity ($g$) and its variation with altitude, depth, shape, and rotation of the Earth
- Gravitational potential energy, gravitational potential, and escape velocity
- Kepler's laws of planetary motion (law of orbits, areas, and periods)
- Motion of a satellite: orbital velocity, time period, geostationary satellites, angular momentum, and binding/total energy

---

## Topic 6.1: Universal Law of Gravitation, Superposition & Gravitational Field

### Full Detailed Explanation

#### Everyday Intuition
Every single atom in the universe silently tugs on every other atom—whether an apple falling toward Earth, the Moon looping around us, or two steel balls sitting on a laboratory desk! You never notice the tug between two books because $G = 6.67 \times 10^{-11}$ is astronomically tiny—it takes an entire planet's mass ($6 \times 10^{24}\text{ kg}$) before the pull feels strong enough to hold you to the floor!

#### Step-by-Step Concept Mechanism
1. **Newton's Universal Law of Gravitation:**
   - Two point masses $m_1$ and $m_2$ separated by distance $r$ attract each other along the line joining them:
     $$F = \frac{Gm_1 m_2}{r^2}, \qquad \vec{F}_{12} = -\frac{Gm_1 m_2}{r^2}\,\hat{r}_{12}$$
   - Universal gravitational constant: $G = 6.67 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$, dimensions $[M^{-1}L^3T^{-2}]$.
   - *Key properties:* Always **attractive**, strictly **central**, **conservative**, forms a true Newton's 3rd law pair, and is **completely independent of the intervening medium** (unlike electrostatic force!).
   - *Electrostatic vs Gravity in Hydrogen atom:* $\frac{F_e}{F_g} \approx 2.3 \times 10^{39}$ (gravity is utterly negligible at atomic scales!).
2. **Superposition Principle:**
   - Total gravitational force on a mass is the **vector sum** of individual pulls from all other masses (each pair unaffected by the presence of third masses!): $\vec{F}_{\text{net}} = \sum \vec{F}_i$.
   - **Null point between $m_1$ and $m_2$ (distance $d$ apart):** Force cancels at distance $x = \frac{\sqrt{m_1}}{\sqrt{m_1} + \sqrt{m_2}}\,d$ from $m_1$.
3. **Gravitational Field Intensity ($\vec{E}$ or $\vec{g}$):**
   - Force per unit test mass ($m_0 \to 0$): $\vec{E} = \frac{\vec{F}}{m_0}$; SI unit: $\text{N/kg} = \text{m/s}^2$.
   - **Point mass $M$:** $E = \frac{GM}{r^2}$ (directed radially *inward* toward $M$).
   - **Uniform circular ring** ($M, R$) on axis at distance $x$: $E = \frac{GMx}{(R^2 + x^2)^{3/2}}$ (zero at centre $x = 0$; **maximum** at $x = \pm\frac{R}{\sqrt{2}}$!).
   - **Uniform semicircular arc** (mass $M$, length $L = \pi R$) at centre: $E = \frac{2GM}{\pi R^2} = \frac{2GM\pi}{L^2}$.
   - **Uniform hollow spherical shell ($M, R$):**
     - **Outside ($r > R$):** $E = \frac{GM}{r^2}$ (acts like all mass is at centre!).
     - **Surface ($r = R$):** $E = \frac{GM}{R^2}$.
     - **Inside ($r < R$):** **$E = 0$** everywhere!
   - **Uniform solid sphere ($M, R$):**
     - **Outside ($r \ge R$):** $E = \frac{GM}{r^2}$.
     - **Inside ($r < R$):** $E = \frac{GM}{R^3}\,r$ (**linearly** proportional to $r$; zero at centre!).
4. **Two Identical Masses Orbiting Each Other (Binary System):**
   - Separation is $2a$ (each traces a circle of radius $a$): $\frac{Gm^2}{(2a)^2} = m\omega^2 a \implies \omega = \sqrt{\frac{Gm}{4a^3}}$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP61B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP61R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Gravitational Field E(r): Solid Sphere vs Hollow Shell</text>
  <!-- Left: Solid sphere graph -->
  <line x1="48" y1="186" x2="292" y2="186" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP61B)"/>
  <line x1="48" y1="186" x2="48" y2="54" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP61B)"/>
  <line x1="48" y1="186" x2="148" y2="74" stroke="#2563EB" stroke-width="2.6"/>
  <path d="M 148 74 Q 186 150 282 174" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <line x1="148" y1="74" x2="148" y2="186" stroke="#B8860B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="148" y="202" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">r = R</text>
  <text x="86" y="122" font-size="9.6" font-weight="bold" fill="#2563EB" transform="rotate(-48,86,122)">E &#x221D; r</text>
  <text x="218" y="138" font-size="9.8" font-weight="bold" fill="#2563EB">E &#x221D; 1/r&#x00B2;</text>
  <text x="170" y="224" text-anchor="middle" font-size="10.4" font-weight="bold" fill="currentColor">Solid Sphere (Peak at r = R)</text>
  <text x="38" y="56" font-size="10" fill="currentColor">E</text>
  <text x="296" y="190" font-size="10" fill="currentColor">r</text>
  <!-- Divider -->
  <line x1="322" y1="46" x2="322" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Hollow shell graph -->
  <line x1="358" y1="186" x2="602" y2="186" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP61B)"/>
  <line x1="358" y1="186" x2="358" y2="54" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP61B)"/>
  <line x1="358" y1="186" x2="458" y2="186" stroke="#DC2626" stroke-width="3.2"/>
  <circle cx="458" cy="186" r="3.5" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.8"/>
  <circle cx="458" cy="74" r="4" fill="#DC2626"/>
  <path d="M 458 74 Q 496 150 592 174" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <line x1="458" y1="74" x2="458" y2="186" stroke="#B8860B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="408" y="176" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">E = 0 inside</text>
  <text x="458" y="202" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">r = R</text>
  <text x="528" y="138" font-size="9.8" font-weight="bold" fill="#DC2626">E &#x221D; 1/r&#x00B2;</text>
  <text x="480" y="224" text-anchor="middle" font-size="10.4" font-weight="bold" fill="currentColor">Hollow Shell (Jump at r = R)</text>
  <text x="348" y="56" font-size="10" fill="currentColor">E</text>
  <text x="606" y="190" font-size="10" fill="currentColor">r</text>
</svg>

#### Formulas, Symbols & Conditions
- **Universal law:** $F = \frac{Gm_1 m_2}{r^2}$ ($G = 6.67 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$)
- **Gravitational field of point mass:** $E = \frac{GM}{r^2}$
- **Solid sphere:** $E_{\text{in}} = \frac{GMr}{R^3}$, $E_{\text{out}} = \frac{GM}{r^2}$
- **Hollow shell:** $E_{\text{in}} = 0$, $E_{\text{out}} = \frac{GM}{r^2}$
- **Ring on axis:** $E = \frac{GMx}{(R^2 + x^2)^{3/2}}$ (max at $x = \frac{R}{\sqrt{2}}$)
- **Semicircular wire at centre:** $E = \frac{2GM}{\pi R^2} = \frac{2GM\pi}{L^2}$

#### Common Mistakes & Traps
1. **Using $r = a$ instead of $2a$ for two orbiting masses:** Separation between two masses diametrically opposite on a circle of radius $a$ is **$2a$**, so $F = \frac{Gm^2}{4a^2}$!
  2. **Actually:** A spherical shell shields its interior from its *own* gravitational field (zero net pull from the shell itself); external masses outside the shell still attract a particle placed inside!
3. **Forgetting cavity mass scales as $r^3$ for a sphere:** Removing a sphere of radius $R/3$ removes mass $\frac{M}{27}$, NOT $\frac{M}{3}$ or $\frac{M}{9}$!
4. **Adding gravitational forces as scalars:** Always resolve along $x$ and $y$ axes (superposition is a **vector** sum)!
5. **Assuming $F$ depends on medium (water/air):** Unlike Coulomb's law, gravity is strictly unaffected by the medium between masses!

#### JEE Main Speed Shortcuts
- **Force on one corner of square (4 equal masses $m$, side $a$):** $F = \frac{Gm^2}{a^2}\left(\sqrt{2} + \frac{1}{2}\right) = \frac{Gm^2}{2a^2}(2\sqrt{2} + 1)$.
- **Cavity inside a sphere:** Always subtract the removed sphere's pull: $\vec{F}_{\text{rem}} = \vec{F}_{\text{whole}} - \vec{F}_{\text{cavity}}$.
- **Gravitational collapse time scaling (dimensional analysis):** $T \propto (G\rho)^{-1/2} \propto \left(\frac{a^3}{Gm}\right)^{1/2}$!

---

### Solved Examples (Topic 6.1)

#### Example 1 (Class 10 Foundation — Force Between Two Spheres)
Find the gravitational force between two $10\text{ kg}$ spheres placed $1\text{ m}$ apart ($G = 6.67 \times 10^{-11}\text{ SI}$).
- **Solution:**
  $$F = \frac{6.67 \times 10^{-11} \times 10 \times 10}{1^2} = 6.67 \times 10^{-9}\text{ N}$$

#### Example 2 (Intermediate — Null Point Between Earth and Moon)
Find the distance from the Earth's centre (mass $81\,M_m$) where the net gravitational field of the Earth–Moon system (separation $d$) is zero.
- **Solution:**
  $$x = \frac{\sqrt{81}}{\sqrt{81} + \sqrt{1}}\,d = \frac{9}{10}\,d$$

#### Example 3 (Intermediate — Maximum Field on Axis of a Ring)
A uniform ring of mass $M$ and radius $R$ sits in the $yz$-plane. At what axial distance $x$ is its gravitational field maximum, and what is that value?
- **Solution:**
  1. Setting $\frac{d}{dx}\left[\frac{GMx}{(R^2+x^2)^{3/2}}\right] = 0$ gives $R^2 - 2x^2 = 0 \implies x = \frac{R}{\sqrt{2}}$.
  2. Maximum field: $E_{\max} = \frac{GM(R/\sqrt{2})}{(3R^2/2)^{3/2}} = \frac{2GM}{3\sqrt{3}\,R^2}$.

#### Example 4 (JEE Level — Field Inside a Solid Sphere Cavity)
A uniform solid sphere of density $\rho$ has a spherical cavity centred at position vector $\vec{a}$ from the sphere's centre. Find the gravitational field *inside* the cavity.
- **Solution:**
  1. Whole sphere field at $\vec{r}$: $\vec{E}_1 = -\frac{4}{3}\pi G\rho\,\vec{r}$.
  2. Subtract cavity field centred at $\vec{a}$: $\vec{E}_2 = -\frac{4}{3}\pi G\rho(\vec{r} - \vec{a})$.
  3. Net field: $\vec{E} = \vec{E}_1 - \vec{E}_2 = -\frac{4}{3}\pi G\rho\,\vec{a}$ — completely **uniform** inside the cavity!

#### Example 5 (JEE Main Level — Three Masses at Triangle Vertices)
Three equal masses $m$ sit at vertices of an equilateral triangle of side $a$. Find the net force on any one mass.
- **Solution:**
  1. Two equal forces $F_0 = \frac{Gm^2}{a^2}$ act at angle $60^\circ$.
  2. Resultant: $F = \sqrt{F_0^2 + F_0^2 + 2F_0^2\cos 60^\circ} = \sqrt{3}\,F_0 = \frac{\sqrt{3}\,Gm^2}{a^2}$.

---

### Try These (Topic 6.1)

1. **[Conceptual]** The dimensional formula of the universal gravitational constant $G$ is:
a) $[ML^3T^{-2}]$
b) $[M^{-1}L^3T^{-2}]$
c) $[M^{-1}L^2T^{-2}]$
d) $[L^3T^{-2}]$

2. **[Conceptual]** If two point masses are submerged completely in water without changing their separation, the gravitational force between them:
a) Decreases by a factor of $80$
b) Increases
c) Becomes zero
d) Remains completely unchanged

3. **[Conceptual]** Inside a uniform hollow spherical shell of mass $M$ and radius $R$, the gravitational field due to the shell is:
a) Constant and non-zero
b) Proportional to $r$
c) Zero everywhere
d) Proportional to $1/r^2$

4. **[Conceptual]** Inside a uniform solid sphere of radius $R$, the gravitational field strength varies with distance $r$ from the centre as:
a) $E \propto 1/r^2$
b) $E \propto 1/r$
c) $E \propto r$
d) $E = \text{const}$

5. **[Conceptual]** The gravitational field on the axis of a uniform ring of radius $R$ is **maximum** at distance $x$ equal to:
a) $0$
b) $\frac{R}{2}$
c) $\frac{R}{\sqrt{2}}$
d) $R$

6. **[Conceptual]** Two masses $m$ and $4m$ are placed $12\text{ m}$ apart. The neutral (zero-field) point lies at what distance from mass $m$?
a) $2\text{ m}$
b) $3\text{ m}$
c) $4\text{ m}$
d) $6\text{ m}$

7. **[Conceptual]** The approximate ratio of electrostatic force to gravitational force between an electron and a proton is:
a) $10^{12}$
b) $10^{22}$
c) $10^{39}$
d) $10^{49}$

8. **[Conceptual]** Three identical masses $m$ sit at vertices of an equilateral triangle of side $a$. The net gravitational force at the **centroid** is:
a) Zero
b) $\frac{3Gm^2}{a^2}$
c) $\frac{\sqrt{3}Gm^2}{a^2}$
d) $\frac{Gm^2}{3a^2}$

9. **[Conceptual]** The gravitational force inside a spherical cavity carved off-centre from a uniform solid sphere is:
a) Zero everywhere
b) Uniform (constant magnitude and direction)
c) Radially outward from sphere centre
d) Varying as $1/r^2$

10. **[Conceptual]** Doubling both masses and halving the separation between them changes the gravitational force by a factor of:
a) $2$
b) $4$
c) $8$
d) $16$

11. **[JEE Main 2026 Jan — 22 January Shift 1]** Four particles of masses $M, 2M, 3M$, and $4M$ are placed at the four corners of a square (in cyclic order: bottom-left $M$, bottom-right $2M$, top-right $3M$, top-left $4M$). The net gravitational force on a test mass at the centre is $F_1$, and becomes $F_2$ when the positions of $3M$ and $4M$ are interchanged. If $\frac{F_1}{F_2} = \frac{\alpha}{\sqrt{5}}$, the value of $\alpha$ is:
a) $2\sqrt{5}$
b) $3$
c) $1$
d) $2$

12. **[JEE Main 2025 Jan]** A small point mass $m$ is placed at distance $2R$ from the centre $O$ of a uniform solid sphere of mass $M$ and radius $R$, experiencing gravitational force $F_1$. A spherical cavity of radius $\frac{R}{3}$ (touching the outer surface closest to $m$, along the line joining centres) is removed, and the remaining force on $m$ becomes $F_2$. The ratio $F_1 : F_2$ is:
a) $12 : 11$
b) $11 : 10$
c) $12 : 9$
d) $16 : 9$

13. **[JEE Main 2024 Apr — 04 Apr Shift 1]** A metal wire of uniform mass density having length $L$ and mass $M$ is bent to form a semicircular arc and a particle of mass $m$ is placed at the centre of the arc. The gravitational force on the particle by the wire is:
a) $\frac{GmM\pi^2}{L^2}$
b) $\frac{GMm\pi}{2L^2}$
c) $0$
d) $\frac{2GmM\pi}{L^2}$

14. **[JEE Main 2024 Jan — 31 Jan Shift 1]** Four identical particles of mass $m$ sit at the four corners of a square of side $a$. If the gravitational force exerted on one of the masses by the other three is $\left(\frac{2\sqrt{2} + 1}{32}\right)\frac{Gm^2}{L^2}$, then the side length $a$ of the square is:
a) $L$
b) $4L$
c) $3L$
d) $2L$

15. **[JEE Main 2023 Apr — 15 Apr Shift 1]** Two identical particles each of mass $m$ go round a circle of radius $a$ under the action of their mutual gravitational attraction. The angular speed of each particle is:
a) $\sqrt{\frac{Gm}{a^3}}$
b) $\sqrt{\frac{Gm}{8a^3}}$
c) $\sqrt{\frac{Gm}{4a^3}}$
d) $\sqrt{\frac{Gm}{2a^3}}$

### Answer Key (Topic 6.1)
1. b
2. d
3. c
4. c
5. c
6. c
7. c
8. a
9. b
10. d
11. d
12. a
13. d
14. b
15. c

### Step-by-Step Solutions (Topic 6.1)
1. **b:** $G = \frac{Fr^2}{m_1 m_2} \implies [MLT^{-2}][L^2][M^{-2}] = [M^{-1}L^3T^{-2}]$.
2. **d:** Gravitational force is completely independent of the surrounding medium.
3. **c:** Shell theorem: pulls from opposite solid-angle caps cancel identically everywhere inside a hollow shell.
4. **c:** Only the enclosed mass $M_{\text{in}} \propto r^3$ contributes, so $E \propto \frac{r^3}{r^2} = r$.
5. **c:** Setting $\frac{dE}{dx} = 0$ yields $x = \frac{R}{\sqrt{2}}$.
6. **c:** $x = \frac{\sqrt{m}}{\sqrt{m}+\sqrt{4m}}(12) = \frac{1}{3}(12) = 4\text{ m}$.
7. **c:** $\frac{F_e}{F_g} \approx 2.3 \times 10^{39}$.
8. **a:** Three equal vectors separated by $120^\circ$ sum to zero by symmetry.
9. **b:** Superposition gives constant $\vec{E} = -\frac{4}{3}\pi G\rho\,\vec{a}$ throughout the cavity.
10. **d:** $\frac{(2)(2)}{(1/2)^2} = \frac{4}{1/4} = 16$.
11. **d:** Let $k = \frac{Gmm_0}{r^2\sqrt{2}}$ (components along $x, y$ axes). Originally: $F_x = k(-M + 2M + 3M - 4M) = 0$, $F_y = k(-M - 2M + 3M + 4M) = 4kM \implies F_1 = 4kM$. After swapping $3M$ and $4M$: $F_x = k(-M + 2M + 4M - 3M) = 2kM$, $F_y = k(-M - 2M + 4M + 3M) = 4kM \implies F_2 = 2\sqrt{5}\,kM$. Ratio $\frac{F_1}{F_2} = \frac{4}{2\sqrt{5}} = \frac{2}{\sqrt{5}} \implies \alpha = 2$.
12. **a:** Original force $F_1 = \frac{GMm}{4R^2}$. Cavity mass $m_c = M\left(\frac{1}{3}\right)^3 = \frac{M}{27}$; distance from $m$ to cavity centre is $R + \left(R - \frac{R}{3}\right)$? Checking: cavity touches near edge so centre is at $+\frac{2R}{3}$ from $O$, distance to $m$ (at $+2R$) is $2R - \frac{2R}{3} = \frac{4R}{3}$. Cavity force $= \frac{G(M/27)m}{(4R/3)^2} = \frac{GMm}{48R^2}$. Remaining $F_2 = \left(\frac{1}{4} - \frac{1}{48}\right)\frac{GMm}{R^2} = \frac{11}{48}\frac{GMm}{R^2}$. Ratio $F_1 : F_2 = \frac{12}{48} : \frac{11}{48} = 12 : 11$.
13. **d:** Radius $R = \frac{L}{\pi}$. By symmetry, net field at centre of semicircular arc is $E = \frac{2GM}{\pi R^2} = \frac{2GM\pi}{L^2}$, so $F = \frac{2GmM\pi}{L^2}$.
14. **b:** Force on one corner from two adjacent corners (each $\frac{Gm^2}{a^2}$ at $90^\circ$) plus opposite corner ($\frac{Gm^2}{2a^2}$): $F = \frac{Gm^2}{a^2}\left(\sqrt{2} + \frac{1}{2}\right) = \frac{Gm^2}{a^2}\left(\frac{2\sqrt{2}+1}{2}\right)$. Comparing with $\frac{2\sqrt{2}+1}{32}\frac{Gm^2}{L^2}$: $2a^2 = 32L^2 \implies a^2 = 16L^2 \implies a = 4L$.
15. **c:** Distance between particles $= 2a$. $\frac{Gm^2}{(2a)^2} = m\omega^2 a \implies \omega = \sqrt{\frac{Gm}{4a^3}}$.

---

## Topic 6.2: Acceleration Due to Gravity ($g$) & Its Variations

### Full Detailed Explanation

#### Everyday Intuition
Climb Mount Everest and your body weighs *slightly less* because you moved farther from Earth's centre. Now drop down a deep coal mine: you might expect to weigh *more* since you moved closer to the centre—yet you actually weigh **LESS**! Why? Because the rock layers *above* your head behave like a hollow shell pulling symmetrically in all directions (zero net effect!), leaving only the smaller inner core beneath your feet pulling you down!

#### Step-by-Step Concept Mechanism
1. **Surface Acceleration Due to Gravity ($g$):**
   $$g = \frac{GM}{R^2} = \frac{4}{3}\pi G\rho R$$
   - Same mass, radius scaled by $k$: $g \propto \frac{1}{R^2}$.
   - Same density $\rho$, radius scaled by $k$: $g \propto \rho R$ (if mass is doubled at constant density, $R \propto 2^{1/3}$ so $g \propto 2^{1/3}$!).
2. **Variation With Altitude (Height $h$ Above Surface):**
   - **Exact formula (use whenever $h$ is comparable to $R$!):**
     $$g_h = \frac{gR^2}{(R + h)^2} = \frac{g}{\left(1 + \frac{h}{R}\right)^2}$$
   - **Approximate formula (STRICTLY when $h \ll R$):**
     $$g_h \approx g\left(1 - \frac{2h}{R}\right), \qquad \frac{\Delta g}{g} = -\frac{2h}{R}$$
3. **Variation With Depth ($d$ Below Surface, Uniform Earth):**
   - Exact for uniform density (works at *all* depths $0 \le d \le R$!):
     $$g_d = g\left(1 - \frac{d}{R}\right) = g\left(\frac{r}{R}\right), \qquad \frac{\Delta g}{g} = -\frac{d}{R}$$
   - At Earth's **centre ($d = R$):** $g = 0$ (weightlessness!).
   - *Comparison for small $h = d \ll R$:* Gravity drops **twice as fast** going *up* as going *down*! Thus $g_h = g_d$ when $d = 2h$!
   - **Exact equality for $h = d$ (large $h$):** Setting $\frac{1}{(1+h/R)^2} = 1 - \frac{h}{R}$ gives $h = \frac{\sqrt{5} - 1}{2}\,R \approx 0.618\,R$!
4. **Variation With Latitude ($\lambda$) Due to Earth's Rotation ($\omega$):**
   $$g' = g - \omega^2 R\cos^2\lambda$$
   - **Equator ($\lambda = 0^\circ$):** $g_{\text{eq}} = g - \omega^2 R$ (**maximum** rotational reduction, **minimum** $g$!).
   - **Poles ($\lambda = 90^\circ$):** $g_{\text{pole}} = g$ (**zero** rotational effect, **maximum** $g$!).
   - If Earth stopped spinning, apparent weight increases at the equator by $m\omega^2 R$ and stays unchanged at the poles!
   - To make bodies feel weightless at the equator: $\omega = \sqrt{\frac{g}{R}} \approx 17\,\omega_{\text{present}}$ (day $\approx 1.4\text{ h}$!).
5. **Simple Pendulum Dependence:** $T = 2\pi\sqrt{\frac{\ell}{g'}} \propto \frac{1}{\sqrt{g'}}$ (at height $h$: $T_h = T_0\left(1 + \frac{h}{R}\right)$!).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP62B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP62R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Variation of g With Depth, Altitude &amp; Earth's Rotation</text>
  <!-- Left: Rotating Earth -->
  <circle cx="144" cy="128" r="68" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="2"/>
  <line x1="144" y1="42" x2="144" y2="210" stroke="#64748B" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="64" y1="128" x2="224" y2="128" stroke="#64748B" stroke-width="1" stroke-dasharray="3,2"/>
  <!-- Rotation arc -->
  <path d="M 122 54 A 24 8 0 1 0 166 54" fill="none" stroke="#B8860B" stroke-width="2" marker-end="url(#arrP62B)"/>
  <text x="174" y="54" font-size="10" font-weight="bold" fill="#B8860B">&#x03C9;</text>
  <!-- Latitude point -->
  <line x1="144" y1="128" x2="196" y2="86" stroke="#0F9D58" stroke-width="1.8"/>
  <circle cx="196" cy="86" r="4" fill="#DC2626"/>
  <line x1="196" y1="86" x2="232" y2="86" stroke="#DC2626" stroke-width="2" marker-end="url(#arrP62R)"/>
  <text x="206" y="79" font-size="8.8" font-weight="bold" fill="#DC2626">&#x03C9;&#x00B2;r</text>
  <text x="166" y="122" font-size="9.5" fill="currentColor">&#x03BB;</text>
  <text x="144" y="224" text-anchor="middle" font-size="9.8" font-weight="bold" fill="currentColor">g' = g - &#x03C9;&#x00B2;R cos&#x00B2;&#x03BB;</text>
  <!-- Divider -->
  <line x1="274" y1="46" x2="274" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Summary comparison -->
  <text x="456" y="64" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">Key g Formulas &amp; Fast Checks</text>
  <rect x="298" y="78" width="314" height="36" rx="5" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1"/>
  <text x="455" y="100" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Altitude (exact): g_h = g / (1 + h/R)&#x00B2;</text>
  <rect x="298" y="122" width="314" height="36" rx="5" fill="#0F9D58" fill-opacity="0.08" stroke="#0F9D58" stroke-width="1"/>
  <text x="455" y="144" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Depth (uniform): g_d = g (1 - d/R)  [0 at centre]</text>
  <rect x="298" y="166" width="314" height="44" rx="5" fill="#DC2626" fill-opacity="0.08" stroke="#DC2626" stroke-width="1"/>
  <text x="455" y="185" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#DC2626">Small h &#x226A; R: g_h &#x2248; g(1 - 2h/R) &#x21D2; d = 2h</text>
  <text x="455" y="202" text-anchor="middle" font-size="9.4" fill="#64748B">Exact h = d: h = (&#x221A;5 - 1)R / 2 &#x2248; 0.618 R</text>
</svg>

#### Formulas, Symbols & Conditions
- **Surface $g$:** $g = \frac{GM}{R^2} = \frac{4}{3}\pi G\rho R$
- **Altitude $h$:** $g_h = \frac{g}{(1+h/R)^2}$; if $h \ll R$: $g_h \approx g\left(1 - \frac{2h}{R}\right)$
- **Depth $d$:** $g_d = g\left(1 - \frac{d}{R}\right)$
- **Rotation at latitude $\lambda$:** $g' = g - \omega^2 R\cos^2\lambda$ (max effect at equator, zero at poles)

#### Common Mistakes & Traps
1. **Using $g(1 - 2h/R)$ when $h = R$ or $h = R/2$!** Plugging $h = R$ gives *negative* $g$! Always use the exact formula $\frac{g}{(1 + h/R)^2}$ unless $h \ll R$!
2. **Writing $h$ as distance from Earth's *centre* instead of *surface*:** "At height $2R$ above surface" means $r = R + 2R = 3R \implies g' = g/9$ (NOT $g/4$!).
3. **Mixing up equator and pole rotational effect:** Rotational reduction is **maximum at the equator** ($\cos 0^\circ = 1$) and **zero at the poles** ($\cos 90^\circ = 0$)!
4. **Assuming mass stays fixed when "same density" is stated:** Same density $\implies M \propto R^3 \implies g \propto \rho R$!

#### JEE Main Speed Shortcuts
- **For simple pendulum raised to height $h$:** Since $g \propto (R+h)^{-2}$, $T \propto (R+h)$! (So $T_1/T_2 = (R+h_1)/(R+h_2)$ — zero algebra!)
- **Weight dropped by $f\%$ at depth $d$:** $d = \frac{f}{100}R$!

---

### Solved Examples (Topic 6.2)

#### Example 1 (Class 10 Foundation — Weight at Altitude $h = R$)
A body weighs $400\text{ N}$ on Earth's surface. Find its weight at height $h = R$ above the surface.
- **Solution:**
  $$W_h = \frac{W}{(1 + h/R)^2} = \frac{400}{(1 + 1)^2} = \frac{400}{4} = 100\text{ N}$$

#### Example 2 (Intermediate — Equal Weight Above and Below Surface, Small $h$)
At a small altitude $h = 40\text{ km}$, a body loses the same weight as at what depth $d$ below the surface?
- **Solution:**
  $$\frac{2h}{R} = \frac{d}{R} \implies d = 2h = 80\text{ km}$$

#### Example 3 (Intermediate — Same Density Planet)
A planet has twice Earth's radius and the same average density. If $g = 10\text{ m/s}^2$ on Earth, find $g$ on that planet.
- **Solution:**
  $g = \frac{4}{3}\pi G\rho R \propto \rho R \implies g_p = 2g = 20\text{ m/s}^2$.

#### Example 4 (JEE Level — Rotation Speed for Weightlessness at Equator)
At what angular speed $\omega$ must Earth spin so that a body at the equator feels weightless ($g = 10\text{ m/s}^2$, $R = 6400\text{ km}$)?
- **Solution:**
  $$g' = g - \omega^2 R = 0 \implies \omega = \sqrt{\frac{g}{R}} = \sqrt{\frac{10}{6.4 \times 10^6}} = \frac{1}{800} = 1.25 \times 10^{-3}\text{ rad/s}$$

#### Example 5 (JEE Main Level — Pendulum Clock Losing Time on a Mountain)
A pendulum clock keeps exact time on the ground. When carried to a mountain $3.2\text{ km}$ high ($R = 6400\text{ km}$), how many seconds does it lose per day?
- **Solution:**
  1. Fractional increase in period: $\frac{\Delta T}{T} = \frac{h}{R} = \frac{3.2}{6400} = 5 \times 10^{-4}$.
  2. Time lost in $86400\text{ s}$: $\Delta t = 86400 \times 5 \times 10^{-4} = 43.2\text{ s}$.

---

### Try These (Topic 6.2)

1. **[Conceptual]** The acceleration due to gravity at the exact **centre** of a uniform solid Earth is:
a) $g$
b) $\frac{g}{2}$
c) $2g$
d) $0$

2. **[Conceptual]** At a small height $h \ll R$ above Earth's surface, the percentage decrease in $g$ is approximately:
a) $\frac{h}{R}\times 100\%$
b) $\frac{2h}{R}\times 100\%$
c) $\frac{h}{2R}\times 100\%$
d) $\frac{4h}{R}\times 100\%$

3. **[Conceptual]** A body weighs $100\text{ N}$ at the surface. At height $h = R$ above the surface, its weight is:
a) $50\text{ N}$
b) $25\text{ N}$
c) $100\text{ N}$
d) $0\text{ N}$

4. **[Conceptual]** If Earth stopped rotating about its axis, the value of $g$ would:
a) Increase at the poles and remain constant at the equator
b) Increase at the equator and remain constant at the poles
c) Decrease everywhere
d) Become zero everywhere

5. **[Conceptual]** A planet has the same density as Earth and half Earth's radius. Its surface gravity is:
a) $\frac{g}{4}$
b) $\frac{g}{2}$
c) $g$
d) $2g$

6. **[Conceptual]** At what depth $d$ below Earth's surface does $g$ drop to $25\%$ of its surface value?
a) $\frac{R}{4}$
b) $\frac{R}{2}$
c) $\frac{3R}{4}$
d) $\frac{7R}{8}$

7. **[Conceptual]** A simple pendulum is taken from Earth's surface to a deep coal mine ($d = R/2$). Its time period:
a) Decreases by a factor of $\sqrt{2}$
b) Increases by a factor of $\sqrt{2}$
c) Doubles
d) Stays unchanged

8. **[Conceptual]** Which approximation holds strictly for $h \ll R$?
a) $g_h = g\left(1 - \frac{h}{R}\right)$
b) $g_h = g\left(1 - \frac{2h}{R}\right)$
c) $g_h = g\left(1 + \frac{2h}{R}\right)$
d) $g_h = g\left(1 - \frac{h^2}{R^2}\right)$

9. **[Conceptual]** Due to Earth's equatorial bulge (polar radius $<$ equatorial radius) AND rotation, $g$ is:
a) Greater at the equator than at the poles
b) Greater at the poles than at the equator
c) Identical everywhere
d) Zero at the poles

10. **[Conceptual]** If Earth shrinks to half its radius with its mass remaining unchanged, surface gravity $g$ becomes:
a) $\frac{g}{4}$
b) $2g$
c) $4g$
d) $8g$

11. **[JEE Main 2025 Jan]** Acceleration due to gravity on the surface of Earth is $g$. If the diameter of Earth is reduced to one-third of its original value and mass remains unchanged, then the acceleration due to gravity on the surface becomes:
a) $3g$
b) $6g$
c) $9g$
d) $27g$

12. **[JEE Main 2024 Apr — 04 Apr Shift 2]** A $90\text{ kg}$ body placed at $2R$ distance above the surface of Earth experiences a gravitational pull of ($R$ = radius of Earth, $g = 10\text{ m/s}^2$):
a) $100\text{ N}$
b) $300\text{ N}$
c) $225\text{ N}$
d) $120\text{ N}$

13. **[JEE Main 2024 Apr — 06 Apr Shift 2]** Assuming the Earth to be a sphere of uniform mass density, a body weighed $300\text{ N}$ on the surface of Earth. How much would it weigh at depth $\frac{R}{4}$ under the surface?
a) $75\text{ N}$
b) $300\text{ N}$
c) $375\text{ N}$
d) $225\text{ N}$

14. **[JEE Main 2024 Jan — 29 Jan Shift 1]** At what distance $h$ above and below the surface of the Earth will a body have the exact same weight (radius of Earth = $R$)?
a) $\frac{\sqrt{5} - 1}{2}R$
b) $(\sqrt{3} - 1)R$
c) $\frac{R}{2}$
d) $(\sqrt{5} - 1)R$

15. **[JEE Main 2023 Apr — 10 Apr Shift 2]** Statement I: Rotation of the Earth shows an effect on the value of acceleration due to gravity ($g$).
Statement II: The effect of rotation of the Earth on the value of $g$ at the equator is minimum and that at the pole is maximum.
Choose the correct answer:
a) Statement I is false but Statement II is true
b) Both Statement I and Statement II are true
c) Both Statement I and Statement II are false
d) Statement I is true but Statement II is false

### Answer Key (Topic 6.2)
1. d
2. b
3. b
4. b
5. b
6. c
7. b
8. b
9. b
10. c
11. c
12. a
13. d
14. a
15. d

### Step-by-Step Solutions (Topic 6.2)
1. **d:** $g_d = g(1 - R/R) = 0$ at Earth's centre.
2. **b:** $g_h \approx g(1 - 2h/R) \implies$ fractional drop is $\frac{2h}{R}$.
3. **b:** $W_h = \frac{100}{(1 + 1)^2} = 25\text{ N}$.
4. **b:** Since $g' = g - \omega^2 R\cos^2\lambda$, setting $\omega = 0$ increases $g$ maximally at equator and changes nothing at poles.
5. **b:** $g \propto \rho R \implies g_p = \frac{g}{2}$.
6. **c:** $1 - \frac{d}{R} = 0.25 \implies \frac{d}{R} = 0.75 \implies d = \frac{3R}{4}$.
7. **b:** At $d = R/2$, $g' = g/2$, so $T' = 2\pi\sqrt{\frac{\ell}{g/2}} = \sqrt{2}\,T$.
8. **b:** Binomial expansion of $(1 + h/R)^{-2}$ for $h \ll R$ yields $1 - \frac{2h}{R}$.
9. **b:** Both smaller polar radius and zero centrifugal term make $g_{\text{pole}} > g_{\text{eq}}$.
10. **c:** $g = \frac{GM}{R^2} \implies$ halving $R$ multiplies $g$ by $4$.
11. **c:** Diameter $1/3 \implies R' = R/3$, so $g' = \frac{GM}{(R/3)^2} = 9g$.
12. **a:** Distance from centre $= R + 2R = 3R$, so $g' = \frac{g}{9}$. Force $= 90 \times \frac{10}{9} = 100\text{ N}$.
13. **d:** $W_d = 300\left(1 - \frac{1}{4}\right) = 300 \times \frac{3}{4} = 225\text{ N}$.
14. **a:** $\frac{1}{(1 + h/R)^2} = 1 - \frac{h}{R}$. Let $x = h/R$: $(1 - x)(1 + x)^2 = 1 \implies 1 + x - x^2 - x^3 = 1 \implies x(x^2 + x - 1) = 0$. Positive root: $x = \frac{-1 + \sqrt{5}}{2} \implies h = \frac{\sqrt{5} - 1}{2}\,R$.
15. **d:** Rotation affects $g$ via $g' = g - \omega^2 R\cos^2\lambda$ (Statement I is true). The effect is **maximum** at the equator ($\lambda = 0^\circ$) and **zero (minimum)** at the poles ($\lambda = 90^\circ$), so Statement II is false.

---

## Topic 6.3: Gravitational Potential, Potential Energy & Escape Velocity

### Full Detailed Explanation

#### Everyday Intuition
Gravity behaves like an invisible **energy well** around every planet! Setting zero potential energy infinitely far away ($U(\infty) = 0$), falling closer to Earth sends your energy **negative**—just like climbing down into a deep ditch! To escape Earth forever without falling back, a rocket must be fired with enough positive kinetic energy to pay off that entire negative debt and climb right back up to zero at infinity—that launch speed is **escape velocity** ($11.2\text{ km/s}$ on Earth)!

#### Step-by-Step Concept Mechanism
1. **Gravitational Potential ($V$) — Scalar:**
   - Work done by an external agent per unit mass in bringing it slowly from $\infty$ to a point:
     $$V = -\frac{GM}{r} \quad (\text{point mass, SI unit: J/kg})$$
   - Relation to field: $E = -\frac{dV}{dr}$ (notice $r = \frac{|V|}{E}$ for a point mass or outside a sphere!).
   - **Hollow shell ($M, R$):**
     - Outside ($r \ge R$): $V = -\frac{GM}{r}$.
     - **Inside ($r < R$):** $V = -\frac{GM}{R}$ (**constant** everywhere inside, even though $E = 0$!).
   - **Solid sphere ($M, R$):**
     - Outside ($r \ge R$): $V = -\frac{GM}{r}$.
     - **Inside ($r < R$):** $V = -\frac{GM}{2R^3}(3R^2 - r^2)$ (at centre $r = 0$: $V_c = -\frac{3GM}{2R} = \frac{3}{2}V_{\text{surface}}$!).
2. **Gravitational Potential Energy ($U$):**
   - Two masses: $U = -\frac{Gm_1 m_2}{r}$ (always negative when reference is $\infty$).
   - **System of $n$ masses:** Sum over all unique pairs $\binom{n}{2}$! (For 3 masses: $U = -G\left(\frac{m_1 m_2}{r_{12}} + \frac{m_2 m_3}{r_{23}} + \frac{m_1 m_3}{r_{13}}\right)$.)
   - **Raising mass $m$ from Earth's surface ($R$) to height $h$ (EXACT!):**
     $$\Delta U = \frac{mgh}{1 + \frac{h}{R}}$$
     *(Check: for $h \ll R \to mgh$; for $h = R \to \frac{1}{2}mgR$; for $h = \infty \to mgR$!)*
3. **Escape Velocity ($v_e$):**
   - Minimum launch speed from distance $r$ so the body just reaches $\infty$ with $v = 0$:
     $$-\frac{GMm}{r} + \frac{1}{2}mv_e^2 = 0 \implies v_e = \sqrt{\frac{2GM}{r}}$$
   - **From Earth's surface ($r = R$):**
     $$v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR} = R\sqrt{\frac{8\pi G\rho}{3}} \approx 11.2\text{ km/s}$$
   - **Completely independent of:** (i) projectile mass $m$, and (ii) launch angle $\theta$!
   - **KE needed to escape from surface:** $K_e = \frac{1}{2}mv_e^2 = \frac{GMm}{R} = mgR$!
   - **Speed at infinity if launched with $v > v_e$:**
     $$v_\infty = \sqrt{v^2 - v_e^2}$$
     *(Careful: NOT $v - v_e$!)*

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP63B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Gravitational Potential Well V(r) &amp; Escape Energy Debt</text>
  <!-- Axes (V=0 at top, V negative downward!) -->
  <line x1="56" y1="62" x2="368" y2="62" stroke="#64748B" stroke-width="1.8" marker-end="url(#arrP63B)"/>
  <line x1="56" y1="214" x2="56" y2="48" stroke="#64748B" stroke-width="1.8" marker-end="url(#arrP63B)"/>
  <text x="374" y="66" font-size="10.2" fill="currentColor">r</text>
  <text x="42" y="54" font-size="10.2" fill="currentColor">V</text>
  <text x="42" y="66" font-size="9.5" fill="#64748B">0</text>
  <!-- R marker -->
  <line x1="156" y1="62" x2="156" y2="206" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="156" y="54" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#B8860B">r = R</text>
  <!-- Hollow shell potential (flat inside) -->
  <line x1="56" y1="146" x2="156" y2="146" stroke="#0F9D58" stroke-width="2.6"/>
  <!-- Solid sphere potential (parabolic dip to 3/2) -->
  <path d="M 56 188 Q 112 188 156 146" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <!-- Exterior curve (shared) -->
  <path d="M 156 146 Q 214 82 356 68" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <text x="64" y="138" font-size="8.8" font-weight="bold" fill="#0F9D58">Shell: -GM/R</text>
  <text x="64" y="204" font-size="8.8" font-weight="bold" fill="#DC2626">Solid: -3GM/(2R)</text>
  <text x="256" y="102" font-size="9.5" font-weight="bold" fill="#2563EB">Both: -GM/r</text>
  <!-- Divider -->
  <line x1="392" y1="46" x2="392" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Escape Summary -->
  <text x="506" y="68" text-anchor="middle" font-size="11.2" font-weight="bold" fill="#B8860B">Escape Velocity Facts</text>
  <text x="412" y="96" font-size="10" font-weight="bold" fill="#2563EB">v_e = &#x221A;(2GM / R) = &#x221A;(2gR)</text>
  <text x="412" y="118" font-size="9.8" fill="currentColor">&#x2022; Earth: v_e &#x2248; 11.2 km/s</text>
  <text x="412" y="139" font-size="9.8" fill="currentColor">&#x2022; KE to escape = mgR</text>
  <text x="412" y="160" font-size="9.8" fill="currentColor">&#x2022; Same density: v_e &#x221D; R&#x221A;&#x03C1;</text>
  <text x="412" y="181" font-size="9.8" fill="currentColor">&#x2022; Independent of m and &#x03B8;!</text>
  <text x="412" y="204" font-size="9.8" font-weight="bold" fill="#DC2626">&#x2022; If v &gt; v_e: v_&#x221E; = &#x221A;(v&#x00B2; - v_e&#x00B2;)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Gravitational potential:** $V = -\frac{GM}{r}$ (point/outside); shell inside: $-\frac{GM}{R}$; solid sphere centre: $-\frac{3GM}{2R}$
- **Height PE change:** $\Delta U = \frac{mgh}{1 + h/R}$
- **Escape velocity:** $v_e = \sqrt{\frac{2GM}{r}} = \sqrt{2gR} = R\sqrt{\frac{8\pi G\rho}{3}}$
- **Hyperbolic excess speed:** $v_\infty = \sqrt{v^2 - v_e^2}$
- **Maximum height reached with launch speed $v < v_e$:** $h = \frac{R}{\frac{v_e^2}{v^2} - 1}$

#### Common Mistakes & Traps
1. **Writing $\Delta U = mgh$ for $h = R$ or $h = 2R$:** At $h = R$, $\Delta U = \frac{mgR}{2}$ (NOT $mgR$)!
2. **Writing $v_\infty = v - v_e$:** Energy scales as $v^2$, so $v_\infty = \sqrt{v^2 - v_e^2}$!
3. **Thinking escape velocity changes if launched at $45^\circ$ instead of straight up:** Escape velocity is a *scalar energy condition*, completely independent of projection angle (assuming it doesn't hit the planet)!
4. **Assuming zero field inside a shell implies zero potential:** $E = -\frac{dV}{dr} = 0$ means $V$ is **constant** ($-\frac{GM}{R}$), NOT zero!

#### JEE Main Speed Shortcuts
- **From $|V|$ and $g$ at an altitude point:** Divide them! $r = R + h = \frac{|V|}{g}$ instantly!
- **Max height for $v = \frac{v_e}{n}$:** $h = \frac{R}{n^2 - 1}$! (For $v = v_e/2 \to h = R/3$; for $v = v_e/\sqrt{2} \to h = R$!)

---

### Solved Examples (Topic 6.3)

#### Example 1 (Class 10 Foundation — Escape Speed Comparison)
A planet has twice the mass and twice the radius of Earth. Find its escape velocity ($v_{e,\text{Earth}} = 11.2\text{ km/s}$).
- **Solution:**
  $$v_e = \sqrt{\frac{2GM}{R}} \implies \frac{v_p}{v_e} = \sqrt{\frac{2}{2}} = 1 \implies v_p = 11.2\text{ km/s}$$

#### Example 2 (Intermediate — Work Done Raising Mass to Height $h = 2R$)
Find the minimum work required to raise a mass $m$ from Earth's surface to an altitude $h = 2R$.
- **Solution:**
  $$\Delta U = \frac{mgh}{1 + h/R} = \frac{mg(2R)}{1 + 2} = \frac{2}{3}\,mgR$$

#### Example 3 (Intermediate — Speed in Deep Space Beyond Escape Velocity)
A rocket is launched from Earth with speed $v = 2v_e$. Find its speed far away from Earth ($r \to \infty$).
- **Solution:**
  $$v_\infty = \sqrt{(2v_e)^2 - v_e^2} = \sqrt{3}\,v_e$$

#### Example 4 (JEE Level — Maximum Height for Half Escape Speed)
A projectile is launched vertically from Earth's surface with speed $\frac{v_e}{2}$. Find the maximum height reached above the surface.
- **Solution:**
  $$h = \frac{R}{(2)^2 - 1} = \frac{R}{3}$$

#### Example 5 (JEE Main Level — Potential at Centre of Solid Sphere)
If the gravitational potential on the surface of a uniform solid sphere is $-20\text{ J/kg}$, find the potential at its centre.
- **Solution:**
  $$V_c = \frac{3}{2}\,V_{\text{surface}} = \frac{3}{2}(-20) = -30\text{ J/kg}$$

---

### Try These (Topic 6.3)

1. **[Conceptual]** Inside a uniform thin hollow spherical shell of mass $M$ and radius $R$, the gravitational potential is:
a) Zero everywhere
b) $-\frac{GM}{R}$ everywhere
c) $-\frac{3GM}{2R}$ at the centre
d) $-\frac{GM}{r}$

2. **[Conceptual]** The ratio of gravitational potential at the **centre** to that at the **surface** of a uniform solid sphere is:
a) $1 : 1$
b) $2 : 3$
c) $3 : 2$
d) $0$

3. **[Conceptual]** Escape velocity from a planet depends on:
a) Mass of the escaping rocket
b) Angle of projection
c) Mass and radius of the planet
d) Shape of the rocket

4. **[Conceptual]** A projectile is fired at speed $\sqrt{2}\,v_e$ from Earth's surface. Its speed at infinity is:
a) $0$
b) $(\sqrt{2} - 1)v_e$
c) $v_e$
d) $\sqrt{3}\,v_e$

5. **[Conceptual]** The work done in lifting a mass $m$ from Earth's surface to an altitude $h = R$ is:
a) $mgR$
b) $\frac{1}{2}mgR$
c) $\frac{1}{4}mgR$
d) $2mgR$

6. **[Conceptual]** A body is projected vertically upward from Earth's surface at speed $\frac{v_e}{\sqrt{2}}$. The maximum height attained above Earth's surface is:
a) $\frac{R}{2}$
b) $R$
c) $2R$
d) $\infty$

7. **[Conceptual]** The gravitational potential energy of a two-particle system separated by distance $r$ is:
a) $+\frac{Gm_1 m_2}{r}$
b) $-\frac{Gm_1 m_2}{r}$
c) $-\frac{Gm_1 m_2}{r^2}$
d) $0$

8. **[Conceptual]** For a spherical planet of uniform density $\rho$ and radius $R$, escape velocity scales as:
a) $R\sqrt{\rho}$
b) $R^2\rho$
c) $\sqrt{R\rho}$
d) $\frac{\sqrt{\rho}}{R}$

9. **[Conceptual]** At a point above Earth where $V = -4.0 \times 10^7\text{ J/kg}$ and $g = 5\text{ m/s}^2$, the distance from Earth's **centre** is:
a) $6400\text{ km}$
b) $8000\text{ km}$
c) $10000\text{ km}$
d) $20000\text{ km}$

10. **[Conceptual]** How much energy is required to launch a $2\text{ kg}$ stone from Earth's surface completely out of Earth's gravity ($R = 6.4\times 10^6\text{ m}$, $g = 10\text{ m/s}^2$)?
a) $6.4 \times 10^7\text{ J}$
b) $1.28 \times 10^8\text{ J}$
c) $3.2 \times 10^7\text{ J}$
d) $2.56 \times 10^8\text{ J}$

11. **[JEE Main 2026 Jan — 22 January Shift 1]** The escape velocity from a spherical planet $A$ is $10\text{ km/s}$. The escape velocity from another planet $B$ whose density and radius are $10\%$ of those of planet $A$ is:
a) $1000\text{ m/s}$
b) $1000\sqrt{2}\text{ m/s}$
c) $200\sqrt{5}\text{ m/s}$
d) $100\sqrt{10}\text{ m/s}$

12. **[JEE Main 2026 Jan — 24 January Shift 1]** Three masses $200\text{ kg}$, $300\text{ kg}$, and $400\text{ kg}$ are placed at the vertices of an equilateral triangle of side $20\text{ m}$. They are rearranged onto the vertices of a bigger equilateral triangle of side $25\text{ m}$. The work done in this process is ($G = 6.7 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$):
a) $2.85 \times 10^{-7}\text{ J}$
b) $4.77 \times 10^{-7}\text{ J}$
c) $1.74 \times 10^{-7}\text{ J}$
d) $9.86 \times 10^{-6}\text{ J}$

13. **[JEE Main 2025 Apr]** Assertion A: The kinetic energy needed to project a body of mass $m$ from Earth's surface to infinity is $\frac{1}{2}mgR$, where $R$ is the radius of Earth.
Reason R: The maximum potential energy of a body is zero when it is projected to infinity from Earth's surface.
Choose the correct answer:
a) A is false but R is true
b) Both A and R are true and R is the correct explanation of A
c) A is true but R is false
d) Both A and R are true but R is NOT the correct explanation of A

14. **[JEE Main 2025 Apr]** An object is kept at rest at a height of $3R$ above the Earth's surface ($R$ = Earth's radius). The minimum speed with which it must be projected so that it does not return to Earth is:
a) $\sqrt{\frac{GM}{2R}}$
b) $\sqrt{\frac{GM}{R}}$
c) $\sqrt{\frac{3GM}{R}}$
d) $\sqrt{\frac{2GM}{R}}$

15. **[JEE Main 2024 Jan — 30 Jan Shift 1]** The gravitational potential at a point above the surface of Earth is $-5.12 \times 10^7\text{ J/kg}$ and the acceleration due to gravity at that point is $6.4\text{ m/s}^2$. Taking mean radius of Earth as $6400\text{ km}$, the height of this point above Earth's surface is:
a) $1600\text{ km}$
b) $540\text{ km}$
c) $1200\text{ km}$
d) $1000\text{ km}$

### Answer Key (Topic 6.3)
1. b
2. c
3. c
4. c
5. b
6. b
7. b
8. a
9. b
10. b
11. d
12. c
13. a
14. a
15. a

### Step-by-Step Solutions (Topic 6.3)
1. **b:** Since $E = 0$ inside a hollow shell, $V$ stays constant at its surface value $-\frac{GM}{R}$.
2. **c:** $\frac{V_c}{V_s} = \frac{-3GM/(2R)}{-GM/R} = \frac{3}{2}$.
3. **c:** $v_e = \sqrt{2GM/R}$ depends solely on the planet's mass and radius.
4. **c:** $v_\infty = \sqrt{2v_e^2 - v_e^2} = v_e$.
5. **b:** $\Delta U = \frac{mgR}{1 + 1} = \frac{1}{2}mgR$.
6. **b:** $h = \frac{R}{(\sqrt{2})^2 - 1} = R$.
7. **b:** With $U(\infty) = 0$, attractive gravity yields negative $U = -\frac{Gm_1 m_2}{r}$.
8. **a:** $v_e = R\sqrt{\frac{8\pi G\rho}{3}} \propto R\sqrt{\rho}$.
9. **b:** $r = \frac{|V|}{g} = \frac{4.0 \times 10^7}{5} = 8 \times 10^6\text{ m} = 8000\text{ km}$.
10. **b:** $K_e = mgR = 2(10)(6.4 \times 10^6) = 1.28 \times 10^8\text{ J}$.
11. **d:** $v_e \propto R\sqrt{\rho}$, so $\frac{v_B}{v_A} = 0.1\sqrt{0.1} = \frac{1}{10\sqrt{10}}$. With $v_A = 10000\text{ m/s}$: $v_B = \frac{10000}{10\sqrt{10}} = \frac{1000}{\sqrt{10}} = 100\sqrt{10}\text{ m/s}$.
12. **c:** Pair sum $S = 200(300) + 300(400) + 200(400) = 260000\text{ kg}^2$. Work $W = U_f - U_i = GS\left(\frac{1}{20} - \frac{1}{25}\right) = GS\left(\frac{1}{100}\right) = 2600 \times 6.7 \times 10^{-11} = 1.742 \times 10^{-7}\text{ J}$.
13. **a:** Required KE to escape is $\frac{1}{2}m(2gR) = mgR$ (NOT $\frac{1}{2}mgR$), so Assertion A is false. Potential energy rises from $-mgR$ to its maximum $0$ at $\infty$, so Reason R is true.
14. **a:** Distance from Earth's centre is $r = R + 3R = 4R$. $v_{\min} = \sqrt{\frac{2GM}{4R}} = \sqrt{\frac{GM}{2R}}$.
15. **a:** $r = \frac{|V|}{g} = \frac{5.12 \times 10^7}{6.4} = 8 \times 10^6\text{ m} = 8000\text{ km}$. Altitude $h = r - R = 8000 - 6400 = 1600\text{ km}$.

---

## Topic 6.4: Kepler's Laws of Planetary Motion

### Full Detailed Explanation

#### Everyday Intuition
Before Newton ever wrote down $F = \frac{Gm_1 m_2}{r^2}$, Johannes Kepler spent decades staring at naked-eye star charts and discovered three astonishingly simple patterns governing every planet in our solar system: (1) planets glide in slightly stretched ovals (**ellipses**) with the Sun tucked at one focus; (2) they **speed up** as they swing close to the Sun and **slow down** far away, sweeping equal pizza-slice areas in equal times; and (3) outer planets take dramatically longer years according to $T^2 \propto a^3$!

#### Step-by-Step Concept Mechanism
1. **Kepler's First Law (Law of Orbits):**
   - Every planet moves around the Sun in an **elliptical orbit** with the Sun located at one of the two **foci**.
   - **Semi-major axis ($a$)** and **eccentricity ($e$):**
     - Closest approach (**perihelion**): $r_{\min} = a(1 - e)$ (speed $v_{\max}$).
     - Farthest point (**aphelion**): $r_{\max} = a(1 + e)$ (speed $v_{\min}$).
     - Notice $a = \frac{r_{\min} + r_{\max}}{2}$!
2. **Kepler's Second Law (Law of Areas):**
   - The radius vector drawn from the Sun to a planet sweeps out **equal areas in equal intervals of time** — i.e., **areal velocity is constant**:
     $$\frac{dA}{dt} = \frac{L}{2m} = \text{constant}$$
   - **Why?** Because gravitational force is **central** (passes straight through the Sun), so torque $\tau = 0$ and **angular momentum $L = mvr\sin\theta$ is strictly conserved**!
   - **Perihelion–aphelion speed ratio:**
     $$m v_{\max} r_{\min} = m v_{\min} r_{\max} \implies \frac{v_{\max}}{v_{\min}} = \frac{r_{\max}}{r_{\min}} = \frac{1 + e}{1 - e}$$
   - **Speed anywhere on an elliptical orbit (*vis-viva* equation):**
     $$v = \sqrt{GM\left(\frac{2}{r} - \frac{1}{a}\right)}$$
     *(Total energy depends ONLY on semi-major axis $a$: $E = -\frac{GMm}{2a}$!)*
3. **Kepler's Third Law (Law of Periods):**
   - The square of the orbital time period is directly proportional to the cube of the **semi-major axis** $a$:
     $$T^2 = \left(\frac{4\pi^2}{GM}\right)a^3 \implies T^2 \propto \frac{a^3}{M_{\text{central}}}$$
   - **Small percentage shortcut:** If orbital radius increases by a small percentage $p\%$, then $T \propto r^{3/2}$ increases by **$\frac{3}{2}p\%$**! (e.g., $+2\% \to +3\%$; $+3\% \to +4.5\%$!)
   - **Modified central force $F \propto R^{-n}$:** Equating $m\omega^2 R \propto R^{-n} \implies \omega^2 \propto R^{-(n+1)} \implies$ **$T^2 \propto R^{n+1}$**!
     - Inverse-square ($n = 2$): $T^2 \propto R^3$.
     - $F \propto R^{-3/2}$ ($n = 1.5$): $T^2 \propto R^{5/2}$!
     - $F \propto R^{-3}$ ($n = 3$): $T^2 \propto R^4 \implies T \propto R^2$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP64B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP64R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
    <marker id="arrP64G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Kepler's Elliptical Orbit: Equal Areas &amp; Speed Change</text>
  <!-- Ellipse -->
  <ellipse cx="220" cy="126" rx="164" ry="74" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <!-- Equal area wedge at perihelion (right) -->
  <path d="M 320 126 L 376 101 A 164 74 0 0 1 376 151 Z" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="1.4"/>
  <!-- Equal area wedge at aphelion (left) -->
  <path d="M 320 126 L 60 116 A 164 74 0 0 0 60 136 Z" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="1.4"/>
  <!-- Sun at focus -->
  <circle cx="320" cy="126" r="14" fill="#B8860B"/>
  <text x="320" y="130" text-anchor="middle" font-size="9" font-weight="bold" fill="#FFFFFF">Sun</text>
  <!-- Speed arrows -->
  <line x1="384" y1="126" x2="384" y2="82" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arrP64R)"/>
  <text x="394" y="88" font-size="9.5" font-weight="bold" fill="#DC2626">v_max</text>
  <line x1="56" y1="126" x2="56" y2="150" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arrP64G)"/>
  <text x="34" y="164" font-size="9.5" font-weight="bold" fill="#0F9D58">v_min</text>
  <!-- Labels -->
  <text x="200" y="114" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#0F9D58">Area A1</text>
  <text x="356" y="129" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#DC2626">A2</text>
  <text x="220" y="218" text-anchor="middle" font-size="9.8" font-weight="bold" fill="currentColor">A1 = A2 in equal &#x0394;t  |  r_max = a(1+e), r_min = a(1-e)</text>
  <!-- Divider -->
  <line x1="432" y1="46" x2="432" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: 3 Laws summary -->
  <text x="530" y="68" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Kepler's 3 Laws</text>
  <text x="446" y="96" font-size="9.6" font-weight="bold" fill="#2563EB">1st: Ellipse (Sun at focus)</text>
  <text x="446" y="120" font-size="9.6" font-weight="bold" fill="#0F9D58">2nd: dA/dt = L/(2m) = const</text>
  <text x="446" y="138" font-size="8.8" fill="#64748B">(From L conservation, &#x03C4; = 0)</text>
  <text x="446" y="164" font-size="9.6" font-weight="bold" fill="#DC2626">3rd: T&#x00B2; = (4&#x03C0;&#x00B2;/GM) a&#x00B3;</text>
  <text x="446" y="186" font-size="9" fill="currentColor">&#x2022; If F &#x221D; R&#x207B;&#x207F; &#x21D2; T&#x00B2; &#x221D; R&#x207F;&#x207A;&#x00B9;</text>
  <text x="446" y="208" font-size="9" fill="currentColor">&#x2022; r up p% &#x21D2; T up (1.5p)%</text>
</svg>

#### Formulas, Symbols & Conditions
- **Semi-major axis:** $a = \frac{r_{\min} + r_{\max}}{2}$
- **Areal velocity:** $\frac{dA}{dt} = \frac{L}{2m} = \text{const}$
- **Speeds at extrema:** $v_{\max} r_{\min} = v_{\min} r_{\max}$
- **Vis-viva speed:** $v = \sqrt{GM\left(\frac{2}{r} - \frac{1}{a}\right)}$
- **Period law:** $T^2 = \frac{4\pi^2}{GM}a^3$; general force $F \propto R^{-n} \implies T^2 \propto R^{n+1}$

#### Common Mistakes & Traps
1. **Thinking linear speed stays constant in an elliptical orbit:** Only *total energy* and *angular momentum* stay constant; speed peaks at perihelion and dips at aphelion!
2. **Writing $T \propto r^{3/2}$ without including central mass $M$:** When comparing orbits around *different* planets/stars, always use $T^2 \propto \frac{r^3}{M}$!
3. **Confusing the Sun's position with the geometric centre of the ellipse:** The Sun sits at a **focus**, offset by $ae$ from the centre!
4. **Assuming "orbit radius doubled" doubles $T$:** $T \propto r^{3/2}$, so doubling $r$ multiplies $T$ by $2\sqrt{2} \approx 2.83$!

#### JEE Main Speed Shortcuts
- **Two planets around Sun with $L_A = L_1, L_B = L_2$:** Since $L = m\sqrt{GMr}$, we get $\frac{r_A}{r_B} = \left(\frac{L_A m_B}{L_B m_A}\right)^2$ and $\frac{T_A}{T_B} = \left(\frac{r_A}{r_B}\right)^{3/2} = \left(\frac{L_A m_B}{L_B m_A}\right)^3$!
- **Radius $r$ reduced to $\frac{r}{n^2}$:** Period becomes $\frac{T}{n^3}$! (Check: $1/9 = 1/3^2 \to 27/27 = 1$ day!)

---

### Solved Examples (Topic 6.4)

#### Example 1 (Class 10 Foundation — Orbital Period From Radius)
A planet orbits the Sun at $4$ times Earth's distance. Find its orbital period in Earth years.
- **Solution:**
  $$T^2 \propto r^3 \implies \frac{T_p}{1} = 4^{3/2} = 8\text{ years}$$

#### Example 2 (Intermediate — Perihelion & Aphelion Speeds)
A comet's closest distance to the Sun is $1 \times 10^{11}\text{ m}$ and farthest distance is $4 \times 10^{11}\text{ m}$. If its speed at perihelion is $40\text{ km/s}$, find its speed at aphelion.
- **Solution:**
  $$v_{\min} = v_{\max}\frac{r_{\min}}{r_{\max}} = 40 \times \frac{1}{4} = 10\text{ km/s}$$

#### Example 3 (Intermediate — Small Percentage Change in Orbit Radius)
If a circular satellite orbit's radius increases by $2\%$, find the approximate percentage increase in its time period.
- **Solution:**
  $T \propto r^{3/2} \implies \frac{\Delta T}{T} = \frac{3}{2}\frac{\Delta r}{r} = \frac{3}{2}(2\%) = 3\%$.

#### Example 4 (JEE Level — Time Period Ratio Around Different Planets)
Planet $X$ has mass $4M_E$. A satellite orbits $X$ at the same radius as a satellite orbiting Earth. Find the ratio of their orbital periods $T_X : T_E$.
- **Solution:**
  $$T \propto \frac{r^{3/2}}{\sqrt{M}} \implies \frac{T_X}{T_E} = \sqrt{\frac{M_E}{4M_E}} = \frac{1}{2} \implies 1 : 2$$

#### Example 5 (JEE Main Level — Inverse-Cube Central Force)
A planet orbits a star under a hypothetical force $F \propto R^{-3}$. How does its time period $T$ depend on $R$?
- **Solution:**
  $T^2 \propto R^{n+1} = R^{3+1} = R^4 \implies T \propto R^2$.

---

### Try These (Topic 6.4)

1. **[Conceptual]** Kepler's second law (constant areal velocity) is a direct consequence of the conservation of:
a) Linear momentum
b) Kinetic energy
c) Angular momentum
d) Mass

2. **[Conceptual]** A planet moves fastest in its elliptical orbit around the Sun when it is at:
a) Aphelion (farthest point)
b) Perihelion (closest point)
c) Crossing the minor axis
d) Every point equally

3. **[Conceptual]** If the distance between Earth and the Sun becomes $9$ times its current value, one Earth year would become:
a) $3$ years
b) $9$ years
c) $27$ years
d) $81$ years

4. **[Conceptual]** For a planet in an elliptical orbit, the areal velocity equals:
a) $\frac{L}{m}$
b) $\frac{L}{2m}$
c) $\frac{2L}{m}$
d) $mvr$

5. **[Conceptual]** If a satellite's circular orbit radius grows by $1\%$, its time period grows approximately by:
a) $0.5\%$
b) $1.0\%$
c) $1.5\%$
d) $3.0\%$

6. **[Conceptual]** The ratio of maximum speed to minimum speed of a planet orbiting with eccentricity $e$ is:
a) $\frac{1 - e}{1 + e}$
b) $\frac{1 + e}{1 - e}$
c) $e^2$
d) $\sqrt{\frac{1 + e}{1 - e}}$

7. **[Conceptual]** If a planet's nearest distance is $r_1$ and farthest distance is $r_2$, the semi-major axis $a$ of its elliptical orbit is:
a) $\sqrt{r_1 r_2}$
b) $\frac{r_1 + r_2}{2}$
c) $\frac{2r_1 r_2}{r_1 + r_2}$
d) $r_2 - r_1$

8. **[Conceptual]** In a hypothetical universe where gravity obeys $F \propto R^{-4}$, the period $T$ of a circular orbit depends on $R$ as:
a) $T \propto R^{3/2}$
b) $T \propto R^2$
c) $T \propto R^{5/2}$
d) $T \propto R^3$

9. **[Conceptual]** Two planets orbit a star in circular orbits with periods $T_1 = 8\text{ yr}$ and $T_2 = 1\text{ yr}$. The ratio of their orbital radii $r_1 : r_2$ is:
a) $2 : 1$
b) $4 : 1$
c) $8 : 1$
d) $16 : 1$

10. **[Conceptual]** The graph of $\log T$ versus $\log a$ for planets orbiting the Sun is a straight line with slope:
a) $\frac{2}{3}$
b) $1$
c) $\frac{3}{2}$
d) $2$

11. **[JEE Main 2025 Apr]** Assertion (A): The radius vector from the Sun to a planet sweeps out equal areas in equal intervals of time and thus areal velocity of the planet is constant.
Reason (R): For a central force field, the angular momentum is a constant.
Choose the most appropriate answer:
a) Both (A) and (R) are correct and (R) is the correct explanation of (A)
b) Both (A) and (R) are correct but (R) is NOT the correct explanation of (A)
c) (A) is correct but (R) is not correct
d) (A) is not correct but (R) is correct

12. **[JEE Main 2025 Jan]** A satellite is launched into a circular orbit of radius $R$ around the Earth. A second satellite is launched into an orbit of radius $1.03\,R$. The time period of revolution of the second satellite is larger than the first one approximately by:
a) $9\%$
b) $3\%$
c) $4.5\%$
d) $2.5\%$

13. **[JEE Main 2025 Jan]** If a satellite orbiting the Earth is $9$ times closer to the Earth than the Moon, what is the time period of revolution of the satellite? (Given orbital time period of Moon $= 27\text{ days}$.)
a) $27\text{ days}$
b) $1\text{ day}$
c) $81\text{ days}$
d) $3\text{ days}$

14. **[JEE Main 2024 Jan — 01 Feb Shift 2]** A light planet revolves around a massive star in a circular orbit of radius $R$ with period $T$. If the gravitational force between planet and star is proportional to $R^{-3/2}$, then choose the correct option:
a) $T^2 \propto R^{5/2}$
b) $T^2 \propto R^{7/2}$
c) $T^2 \propto R^{3/2}$
d) $T^2 \propto R^3$

15. **[JEE Main 2024 Jan — 29 Jan Shift 2]** A planet takes $200\text{ days}$ to complete one revolution around the Sun. If the distance of the planet from the Sun is reduced to one-fourth of its original distance, how many days will it take to complete one revolution?
a) $25$
b) $50$
c) $100$
d) $20$

### Answer Key (Topic 6.4)
1. c
2. b
3. c
4. b
5. c
6. b
7. b
8. c
9. b
10. c
11. a
12. c
13. b
14. a
15. a

### Step-by-Step Solutions (Topic 6.4)
1. **c:** Central gravitational force exerts zero torque, so $L$ is constant and $\frac{dA}{dt} = \frac{L}{2m}$ is constant.
2. **b:** Smallest $r$ (perihelion) forces largest $v$ to conserve $mvr$.
3. **c:** $T = 9^{3/2} = 3^3 = 27$ years.
4. **b:** Triangle area swept in $dt$ is $\frac{1}{2}r(v_\perp dt) = \frac{L}{2m}\,dt$.
5. **c:** $\frac{\Delta T}{T} = \frac{3}{2}(1\%) = 1.5\%$.
6. **b:** $\frac{v_{\max}}{v_{\min}} = \frac{r_{\max}}{r_{\min}} = \frac{a(1+e)}{a(1-e)} = \frac{1+e}{1-e}$.
7. **b:** Major axis $2a = r_1 + r_2 \implies a = \frac{r_1 + r_2}{2}$.
8. **c:** $T^2 \propto R^{n+1} = R^5 \implies T \propto R^{5/2}$.
9. **b:** $\frac{r_1}{r_2} = \left(\frac{T_1}{T_2}\right)^{2/3} = 8^{2/3} = 4 : 1$.
10. **c:** $T = ca^{3/2} \implies \log T = \frac{3}{2}\log a + \log c$ (slope $= \frac{3}{2}$).
11. **a:** Because gravity is a central force, torque is zero and angular momentum $L$ stays constant; since $\frac{dA}{dt} = \frac{L}{2m}$, areal velocity stays constant. Both are correct and R explains A.
12. **c:** $\frac{T_2}{T_1} = (1.03)^{3/2} \approx 1 + 1.5(0.03) = 1.045 \implies 4.5\%$ larger.
13. **b:** $\frac{T_s}{T_m} = \left(\frac{1}{9}\right)^{3/2} = \frac{1}{27} \implies T_s = \frac{27}{27} = 1\text{ day}$.
14. **a:** $m\omega^2 R \propto R^{-3/2} \implies \omega^2 \propto R^{-5/2} \implies T^2 \propto R^{5/2}$.
15. **a:** $T_2 = T_1\left(\frac{1}{4}\right)^{3/2} = 200 \times \frac{1}{8} = 25\text{ days}$.

---

## Topic 6.5: Motion of a Satellite (Orbital Speed, Period, Angular Momentum & Energy)

### Full Detailed Explanation

#### Everyday Intuition
Think of throwing a cricket ball faster and faster from a tall tower: eventually it falls *around* the curving Earth just as fast as Earth drops away beneath it—that ball is now a **satellite**! Its speed depends *only* on its orbit radius (never on its own mass!), so a tiny wrench dropped by an astronaut floats calmly beside the giant space station! Notice also one bizarre quirk of orbits: **give a satellite a forward kick to climb higher, and it actually slows DOWN**—because its kinetic energy is half as big as its potential debt!

#### Step-by-Step Concept Mechanism
1. **Orbital Velocity ($v_0$) — Independent of Satellite Mass $m$:**
   - Gravity supplies centripetal force: $\frac{GMm}{r^2} = \frac{mv_0^2}{r}$ (where $r = R + h$):
     $$v_0 = \sqrt{\frac{GM}{r}} = \sqrt{\frac{gR^2}{R + h}}$$
   - **Close to Earth's surface ($h \ll R$):**
     $$v_0 = \sqrt{gR} \approx 7.92\text{ km/s} \approx 8\text{ km/s}$$
   - **Link to escape speed:** $v_e = \sqrt{2}\,v_0$!
     - Extra speed needed to escape from near-Earth orbit: $\Delta v = (\sqrt{2} - 1)v_0 \approx 0.414\,v_0$!
2. **Orbital Time Period ($T$) & Geostationary Satellites:**
   $$T = \frac{2\pi r}{v_0} = 2\pi\sqrt{\frac{r^3}{GM}} = 2\pi\sqrt{\frac{(R + h)^3}{gR^2}}$$
   - **Near-Earth satellite ($r \approx R$):**
     $$T = 2\pi\sqrt{\frac{R}{g}} = \sqrt{\frac{3\pi}{G\rho}} \approx 84.6\text{ min}$$
     *(Depends strictly on Earth's average density $\rho$!)*
   - **Orbit height from $T$:** $h = \left(\frac{T^2 R^2 g}{4\pi^2}\right)^{1/3} - R$.
   - **Geostationary satellite:** $T = 24\text{ h}$, equatorial plane, West $\to$ East, orbit radius $r \approx 4.2 \times 10^4\text{ km}$ (altitude $h \approx 36000\text{ km}$).
3. **Angular Momentum ($L$) of a Circular Satellite:**
   $$L = m v_0 r = m\sqrt{GMr} \propto m\sqrt{r}$$
4. **Energy Relations for a Circular Satellite (MEMORIZE THE GOLDEN RATIO!):**
   - **Kinetic energy:** $K = +\frac{GMm}{2r}$
   - **Potential energy:** $U = -\frac{GMm}{r}$
   - **Total mechanical energy:** $E = K + U = -\frac{GMm}{2r}$
   - **Golden Identity:**
     $$E = -K = \frac{U}{2} \qquad (\text{so } U = 2E = -2K)$$
   - **Binding energy** (energy required to escape from orbit to $\infty$): $BE = -E = +\frac{GMm}{2r}$.
   - **Energy to transfer from orbit $r_1$ to higher orbit $r_2$:**
     $$\Delta E = E_2 - E_1 = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right) = \frac{gR^2 m}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right)$$
   - **Energy to launch from Earth's surface (at rest, $E_i = -\frac{GMm}{R}$) into orbit $r = R + h$:**
     $$\Delta E = E_f - E_i = \frac{GMm}{R} - \frac{GMm}{2(R + h)}$$
     *(Note: Surface KE is $\frac{1}{2}mv^2 = 0$, whereas orbit KE is $+\frac{GMm}{2r}$!)*

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP65B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP65G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP65R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Circular Satellite Orbit &amp; Energy Relations (K, E, U vs r)</text>
  <!-- Left: Satellite orbit -->
  <circle cx="136" cy="126" r="28" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="2"/>
  <text x="136" y="130" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#2563EB">Earth</text>
  <circle cx="136" cy="126" r="68" fill="none" stroke="#B8860B" stroke-width="1.8" stroke-dasharray="5,3"/>
  <circle cx="204" cy="126" r="6" fill="#DC2626"/>
  <line x1="204" y1="126" x2="204" y2="78" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP65G)"/>
  <text x="212" y="88" font-size="9.6" font-weight="bold" fill="#0F9D58">v_0</text>
  <line x1="200" y1="126" x2="168" y2="126" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrP65R)"/>
  <text x="136" y="212" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">v_0=&#x221A;(GM/r) | v_e=&#x221A;2 v_0</text>
  <text x="136" y="228" text-anchor="middle" font-size="9.1" fill="#64748B">Near Earth: T = &#x221A;(3&#x03C0;/G&#x03C1;) &#x2248; 84.6 min</text>
  <!-- Divider -->
  <line x1="258" y1="46" x2="258" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: K, E, U graph -->
  <line x1="292" y1="126" x2="602" y2="126" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP65B)"/>
  <line x1="292" y1="210" x2="292" y2="48" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP65B)"/>
  <text x="606" y="130" font-size="10" fill="currentColor">r</text>
  <text x="280" y="54" font-size="10" fill="currentColor">E</text>
  <!-- K > 0 -->
  <path d="M 314 66 Q 368 112 586 121" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <text x="410" y="88" font-size="9.8" font-weight="bold" fill="#0F9D58">K = +GMm/(2r)</text>
  <!-- E < 0 -->
  <path d="M 314 186 Q 368 140 586 131" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <text x="444" y="156" font-size="9.8" font-weight="bold" fill="#2563EB">E = -GMm/(2r) = -K</text>
  <!-- U < 0 (twice as deep) -->
  <path d="M 304 206 Q 360 156 586 137" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5,3"/>
  <text x="430" y="186" font-size="9.8" font-weight="bold" fill="#DC2626">U = -GMm/r = 2E = -2K</text>
  <text x="446" y="218" text-anchor="middle" font-size="9.4" fill="#64748B">Higher r &#x21D2; E rises, K drops, v_0 drops!</text>
</svg>

#### Formulas, Symbols & Conditions
- **Orbital speed:** $v_0 = \sqrt{\frac{GM}{r}}$; near surface: $v_0 = \sqrt{gR} \approx 7.92\text{ km/s}$
- **Period:** $T = 2\pi\sqrt{\frac{r^3}{GM}}$; near surface: $T = \sqrt{\frac{3\pi}{G\rho}}$
- **Angular momentum:** $L = m\sqrt{GMr}$
- **Energy golden rule:** $K = +\frac{GMm}{2r}$, $U = -\frac{GMm}{r}$, $E = -\frac{GMm}{2r}$ ($E = -K = U/2$)
- **Orbit transfer energy ($r_1 \to r_2$):** $\Delta E = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right)$

#### Common Mistakes & Traps
1. **Confusing $U = -2K$ with $U = -K$:** Potential energy magnitude is **TWICE** the kinetic energy! Total energy is $E = -K = U/2$.
2. **Thinking a satellite speeds up when boosted to a higher orbit:** Higher $r$ means **smaller** $v_0$ ($\propto 1/\sqrt{r}$) and **larger** (less negative!) total energy $E$!
3. **Writing "distance from centre increased by $8$ times" as $r' = 8r$:** "Increased **BY** $8$ times" means $r' = r + 8r = 9r$ (so $L' = \sqrt{9}\,L = 3L$)!
4. **Assuming satellite mass doubles orbital speed:** Speed $v_0$ and period $T$ are completely independent of satellite mass $m$!
5. **Forgetting to add $R$ when given altitude $h$:** Always use $r = R + h$!

#### JEE Main Speed Shortcuts
- **Extra energy to escape from orbit:** Just equals **$K$**! (Since $E = -K$, adding $+K$ brings total energy to $0$.)
- **From surface to orbit at $h = R/n$:** $\Delta E = \frac{GMm}{R}\left(1 - \frac{n}{2(n+1)}\right) = \frac{GMm}{R}\left(\frac{n+2}{2n+2}\right)$! (Check $h = R/20 \implies n = 20 \implies \frac{22}{42} = \frac{11}{21}$!)
- **Geostationary scaling:** $r \propto T^{2/3} M^{1/3}$!

---

### Solved Examples (Topic 6.5)

#### Example 1 (Class 10 Foundation — Near-Earth Orbital Speed & Escape Speed)
A satellite orbits just above Earth's surface ($g = 10\text{ m/s}^2$, $R = 6400\text{ km}$). Find its orbital speed and the extra speed needed to escape Earth.
- **Solution:**
  1. $v_0 = \sqrt{gR} = \sqrt{10 \times 6.4 \times 10^6} = 8000\text{ m/s} = 8\text{ km/s}$.
  2. $\Delta v = (\sqrt{2} - 1)v_0 = 8(\sqrt{2} - 1) \approx 3.31\text{ km/s}$.

#### Example 2 (Intermediate — Energies From Total Energy $E$)
A satellite orbiting Earth has total mechanical energy $E = -4 \times 10^9\text{ J}$. Find its kinetic energy, potential energy, and binding energy.
- **Solution:**
  1. $K = -E = +4 \times 10^9\text{ J}$.
  2. $U = 2E = -8 \times 10^9\text{ J}$.
  3. Binding energy $= -E = +4 \times 10^9\text{ J}$.

#### Example 3 (Intermediate — Transfer From Orbit $R$ to Orbit $2R$)
Find the energy needed to lift a satellite of mass $m$ from a circular orbit of radius $2R$ to radius $4R$ (in terms of $m, g, R$).
- **Solution:**
  $$\Delta E = \frac{GMm}{2}\left(\frac{1}{2R} - \frac{1}{4R}\right) = \frac{gR^2 m}{2}\left(\frac{1}{4R}\right) = \frac{mgR}{8}$$

#### Example 4 (JEE Level — Ratio of Angular Momenta of Two Satellites)
Two satellites of masses $m$ and $2m$ orbit Earth at radii $r$ and $4r$. Find the ratio of their orbital angular momenta $L_1 : L_2$.
- **Solution:**
  $$L \propto m\sqrt{r} \implies \frac{L_1}{L_2} = \frac{m}{2m}\sqrt{\frac{r}{4r}} = \frac{1}{2}\cdot\frac{1}{2} = \frac{1}{4} \implies 1 : 4$$

#### Example 5 (JEE Main Level — Orbital Radius From Added Energy)
A $1000\text{ kg}$ satellite orbits Earth at $r_1 = 2R$ ($g = 10\text{ m/s}^2$, $R = 6400\text{ km}$). If $8 \times 10^9\text{ J}$ is supplied, find its new orbital radius in terms of $R$.
- **Solution:**
  1. Notice $mgR = 1000 \times 10 \times 6.4 \times 10^6 = 6.4 \times 10^{10}\text{ J}$, so $8 \times 10^9\text{ J} = \frac{mgR}{8}$.
  2. Initial energy: $E_1 = -\frac{mgR}{4}$.
  3. Final energy: $E_2 = -\frac{mgR}{4} + \frac{mgR}{8} = -\frac{mgR}{8} = -\frac{mgR^2}{2r_2} \implies r_2 = 4R$.

---

### Try These (Topic 6.5)

1. **[Conceptual]** For a satellite in a circular orbit with kinetic energy $K$, its potential energy $U$ and total energy $E$ are:
a) $U = -K,\; E = 0$
b) $U = -2K,\; E = -K$
c) $U = +2K,\; E = +3K$
d) $U = -K/2,\; E = +K/2$

2. **[Conceptual]** A satellite moves in a circular orbit just above Earth's surface. Its orbital period depends ONLY on Earth's:
a) Mass only
b) Radius only
c) Average density $\rho$
d) Satellite's own mass

3. **[Conceptual]** If an astronaut inside an orbiting space station gently releases a pen, the pen:
a) Drops toward the station floor
b) Flies backward out of orbit
c) Floats beside the astronaut in the same orbit
d) Shoots straight to infinity

4. **[Conceptual]** The ratio of escape velocity from Earth's surface to the orbital velocity of a near-Earth satellite is:
a) $1 : \sqrt{2}$
b) $\sqrt{2} : 1$
c) $2 : 1$
d) $1 : 2$

5. **[Conceptual]** When a satellite is transferred from a lower circular orbit to a higher circular orbit:
a) Both its speed and total energy increase
b) Both its speed and total energy decrease
c) Its speed decreases while its total energy increases (becomes less negative)
d) Its speed increases while its total energy decreases

6. **[Conceptual]** The approximate time period of a satellite orbiting very close to Earth's surface is:
a) $24\text{ h}$
b) $12\text{ h}$
c) $84.6\text{ min}$
d) $30\text{ min}$

7. **[Conceptual]** A geostationary satellite has a time period of:
a) $84.6\text{ min}$
b) $12\text{ h}$
c) $24\text{ h}$
d) $365\text{ days}$

8. **[Conceptual]** A satellite of mass $m$ moves in a circular orbit of radius $r$ around Earth ($M$). Its binding energy is:
a) $\frac{GMm}{r}$
b) $\frac{GMm}{2r}$
c) $\frac{2GMm}{r}$
d) $-\frac{GMm}{2r}$

9. **[Conceptual]** Two satellites of masses $m$ and $5m$ orbit Earth in the **exact same** circular orbit. Which quantity is identical for both?
a) Kinetic energy
b) Potential energy
c) Angular momentum
d) Orbital speed

10. **[Conceptual]** The angular momentum of a circular satellite of mass $m$ orbiting at radius $r$ around planet $M$ scales with $r$ as:
a) $r^{-1/2}$
b) $r^{1/2}$
c) $r$
d) $r^{3/2}$

11. **[JEE Main 2026 Jan — 22 January Shift 2]** Statement I: A satellite moves around Earth in an orbit very close to Earth's surface. Its time period of revolution depends upon the density of Earth.
Statement II: The time period of revolution of a satellite very close to Earth's surface is $T = 2\pi\sqrt{\frac{R_e}{g}}$, where $R_e$ is Earth's radius and $g$ is acceleration due to gravity.
Choose the correct answer:
a) Both Statement I and Statement II are true
b) Statement I is false but Statement II is true
c) Statement I is true but Statement II is false
d) Both Statement I and Statement II are false

12. **[JEE Main 2026 Jan — 21 January Shift 1]** Initially a satellite of mass $100\text{ kg}$ is in a circular orbit of radius $1.5R_E$. It is moved to a circular orbit of radius $3R_E$ by supplying $\alpha \times 10^6\text{ J}$ of energy. Take $R_E = 6 \times 10^6\text{ m}$ and $g = 10\text{ m/s}^2$. The value of $\alpha$ is:
a) $150$
b) $1000$
c) $500$
d) $100$

13. **[JEE Main 2025 Jan]** Two planets $A$ and $B$ orbit a common star in circular orbits of radii $R_A$ and $R_B$ with $R_B = 2R_A$. Planet $B$ is $4\sqrt{2}$ times more massive than planet $A$. The ratio $\frac{L_B}{L_A}$ of their orbital angular momenta is:
a) $2$
b) $4$
c) $8$
d) $16$

14. **[JEE Main 2024 Apr — 09 Apr Shift 1]** An astronaut lifts a ball of mass $m$ from Earth's surface into a circular orbit at altitude $h = 318.5\text{ km}$. If the change in total mechanical energy is $\frac{x\,GM_e m}{21R_e}$ (take $R_e = 6370\text{ km}$), the value of $x$ is:
a) $10$
b) $12$
c) $9$
d) $11$

15. **[JEE Main 2024 Apr — 09 Apr Shift 2]** A satellite of mass $10^3\text{ kg}$ revolves in a circular orbit of radius $2R$. If $\frac{10^4 R}{6}\text{ J}$ of energy is supplied to the satellite ($g = 10\text{ m/s}^2$, $R$ = Earth's radius), it revolves in a new circular orbit of radius:
a) $2.5R$
b) $3R$
c) $4R$
d) $6R$

### Answer Key (Topic 6.5)
1. b
2. c
3. c
4. b
5. c
6. c
7. c
8. b
9. d
10. b
11. a
12. b
13. c
14. d
15. d

### Step-by-Step Solutions (Topic 6.5)
1. **b:** $K = +\frac{GMm}{2r}$, $U = -\frac{GMm}{r} = -2K$, $E = K + U = -K$.
2. **c:** $T = 2\pi\sqrt{\frac{R}{g}} = \sqrt{\frac{3\pi}{G\rho}}$ — depends strictly on $\rho$.
3. **c:** Orbital motion is independent of mass, so pen and station share identical acceleration and velocity.
4. **b:** $\frac{v_e}{v_0} = \frac{\sqrt{2GM/R}}{\sqrt{GM/R}} = \sqrt{2} : 1$.
5. **c:** $v_0 \propto r^{-1/2}$ drops, while $E = -\frac{GMm}{2r}$ rises closer to $0$.
6. **c:** $T = 2\pi\sqrt{\frac{6.4\times 10^6}{9.8}} \approx 5077\text{ s} \approx 84.6\text{ min}$.
7. **c:** Geostationary satellites match Earth's sidereal rotation period ($24\text{ h}$).
8. **b:** Binding energy $= -E = +\frac{GMm}{2r}$.
9. **d:** $v_0 = \sqrt{GM/r}$ does not depend on satellite mass $m$.
10. **b:** $L = m\sqrt{GMr} \propto r^{1/2}$.
11. **a:** Substituting $g = \frac{4}{3}\pi G\rho R_e$ into $T = 2\pi\sqrt{\frac{R_e}{g}}$ yields $T = \sqrt{\frac{3\pi}{G\rho}}$. Both Statement I and Statement II are true.
12. **b:** $\Delta E = \frac{gR_E^2 m}{2}\left(\frac{1}{1.5R_E} - \frac{1}{3R_E}\right) = \frac{mgR_E}{2}\left(\frac{1}{3R_E}\right)R_E = \frac{mgR_E}{6} = \frac{100(10)(6\times 10^6)}{6} = 10^9\text{ J} = 1000 \times 10^6\text{ J} \implies \alpha = 1000$.
13. **c:** $L = m\sqrt{GMr} \implies \frac{L_B}{L_A} = \frac{m_B}{m_A}\sqrt{\frac{R_B}{R_A}} = (4\sqrt{2})\sqrt{2} = 8$.
14. **d:** Notice $\frac{h}{R_e} = \frac{318.5}{6370} = \frac{1}{20}$, so $r = R_e + \frac{R_e}{20} = \frac{21}{20}R_e$. $E_i = -\frac{GM_e m}{R_e}$, $E_f = -\frac{GM_e m}{2(21R_e/20)} = -\frac{10\,GM_e m}{21R_e}$. Thus $\Delta E = E_f - E_i = \left(1 - \frac{10}{21}\right)\frac{GM_e m}{R_e} = \frac{11\,GM_e m}{21R_e} \implies x = 11$.
15. **d:** $E_1 = -\frac{mgR^2}{2(2R)} = -\frac{10^4 R}{4}$. Adding $\frac{10^4 R}{6}$ gives $E_2 = 10^4 R\left(-\frac{1}{4} + \frac{1}{6}\right) = -\frac{10^4 R}{12} = -\frac{10^4 R^2}{2r} \implies 2r = 12R \implies r = 6R$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Apr]** Three identical spheres of mass $m$ are placed at the vertices of an equilateral triangle of side $a$. When released, they interact only through gravity and collide after $T = 4\text{ s}$. If the sides are increased to $2a$ and each mass is made $2m$, they collide after:
a) $4\text{ s}$
b) $6\text{ s}$
c) $8\text{ s}$
d) $16\text{ s}$

2. **[JEE Main 2025 Jan]** Earth has mass $8$ times and radius $2$ times that of a planet. If the escape velocity from Earth is $11.2\text{ km/s}$, the escape velocity (in km/s) from the planet is:
a) $2.8$
b) $11.2$
c) $5.6$
d) $8.4$

3. **[JEE Main 2025 Jan]** A satellite of mass $\frac{M}{2}$ revolves around Earth (mass $M$, radius $R$) in a circular orbit at altitude $\frac{R}{3}$. If its angular momentum is $M\sqrt{\frac{GMR}{x}}$, the value of $x$ is:
a) $2$
b) $3$
c) $4$
d) $6$

4. **[JEE Main 2024 Apr — 04 Apr Shift 2]** The correct formula for the altitude $h$ of a circular satellite of time period $T$ above Earth's surface (radius $R$, surface gravity $g$) is:
a) $\left(\frac{T^2 R^2}{4\pi^2 g}\right)^{1/3} - R$
b) $\left(\frac{T^2 R^2 g}{4\pi^2}\right)^{1/3} - R$
c) $\left(\frac{T^2 R^2 g}{4\pi^2}\right)^{-1/3} + R$
d) $\left(\frac{T^2 R^2 g}{4\pi}\right)^{1/2} - R$

5. **[JEE Main 2024 Apr — 05 Apr Shift 1]** A simple pendulum has time period $T_1 = 4\text{ s}$ at height $R$ above Earth's surface, and time period $T_2$ at height $2R$ above Earth's surface ($R$ = Earth's radius). The correct relation is:
a) $2T_1 = T_2$
b) $2T_1 = 3T_2$
c) $T_1 = T_2$
d) $3T_1 = 2T_2$

6. **[JEE Main 2024 Apr — 05 Apr Shift 1]** In a hydrogen-like system, the ratio of electrostatic Coulomb force to gravitational force between an electron and a proton is of the order of:
a) $10^{39}$
b) $10^{29}$
c) $10^{19}$
d) $10^{36}$

7. **[JEE Main 2024 Apr — 05 Apr Shift 2]** A satellite revolving around a planet in a stationary orbit has time period $6\text{ hours}$. The mass of the planet is one-fourth the mass of Earth. Given Earth's geostationary orbit radius is $4.2 \times 10^4\text{ km}$, the orbital radius around this planet is:
a) $1.4 \times 10^4\text{ km}$
b) $1.05 \times 10^4\text{ km}$
c) $8.4 \times 10^4\text{ km}$
d) $1.68 \times 10^5\text{ km}$

8. **[JEE Main 2024 Apr — 06 Apr Shift 1]** To project a body of mass $m$ from Earth's surface to infinity, the required kinetic energy is ($R_E$ = Earth's radius, $g$ = surface gravity):
a) $2mgR_E$
b) $4mgR_E$
c) $mgR_E$
d) $\frac{1}{2}mgR_E$

9. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Two satellites $A$ and $B$ go round a planet in circular orbits of radii $4R$ and $R$ respectively. If the speed of $A$ is $3v$, the speed of $B$ is:
a) $3v$
b) $6v$
c) $4v$
d) $12v$

10. **[JEE Main 2023 Apr — 06 Apr Shift 2]** The weight of a body on the surface of Earth is $100\text{ N}$. The gravitational force on it at a height equal to one-fourth of Earth's radius is:
a) $64\text{ N}$
b) $25\text{ N}$
c) $50\text{ N}$
d) $100\text{ N}$

11. **[JEE Main 2024 Jan — 27 Jan Shift 1]** If the diameter of Earth reduces to half its original value with mass unchanged, the acceleration due to gravity on the surface becomes:
a) $g/4$
b) $2g$
c) $g/2$
d) $4g$

12. **[JEE Main 2024 Jan — 27 Jan Shift 2]** Assertion (A): The angular speed of the Moon in its orbit about the Earth is greater than the angular speed of the Earth in its orbit about the Sun.
Reason (R): The Moon takes less time to orbit the Earth than the Earth takes to orbit the Sun.
Choose the most appropriate answer:
a) (A) is correct but (R) is not correct
b) Both (A) and (R) are correct and (R) is the correct explanation of (A)
c) Both (A) and (R) are correct but (R) is not the correct explanation of (A)
d) (A) is not correct but (R) is correct

13. **[JEE Main 2024 Jan — 30 Jan Shift 2]** Escape velocity from Earth is $11.2\text{ km/s}$. If a planet has one-third Earth's radius and one-sixth Earth's mass, its escape velocity is:
a) $11.2\text{ km/s}$
b) $8.4\text{ km/s}$
c) $4.2\text{ km/s}$
d) $7.9\text{ km/s}$

14. **[JEE Main 2023 Apr — 06 Apr Shift 1]** Assertion A: Earth has an atmosphere whereas the Moon does not.
Reason R: The escape velocity on the Moon is very small compared to that on Earth.
Choose the correct answer:
a) Both A and R are correct but R is NOT the correct explanation of A
b) A is false but R is true
c) Both A and R are correct and R is the correct explanation of A
d) A is true but R is false

15. **[JEE Main 2023 Apr — 06 Apr Shift 2]** Choose the **incorrect** statement from the following:
a) The speed of a satellite in a given circular orbit remains constant
b) For a planet revolving around the Sun in an elliptical orbit, total energy remains constant
c) The linear speed of a planet revolving around the Sun in an elliptical orbit remains constant
d) When a body falls toward Earth, Earth's displacement toward the body is negligible

16. **[JEE Main 2023 Apr — 08 Apr Shift 1]** Statement I: If $E$ is the total energy of a circular satellite moving around Earth, its potential energy is $E$.
Statement II: The kinetic energy of a circular satellite is equal to half the magnitude of its total energy $E$.
Choose the most appropriate answer:
a) Statement I is correct but Statement II is incorrect
b) Statement I is incorrect but Statement II is correct
c) Both Statement I and Statement II are correct
d) Both Statement I and Statement II are incorrect

17. **[JEE Main 2023 Apr — 08 Apr Shift 1]** The weight of a body on Earth's surface is $400\text{ N}$. Its weight at a depth equal to half of Earth's radius is:
a) $200\text{ N}$
b) Zero
c) $100\text{ N}$
d) $300\text{ N}$

18. **[JEE Main 2023 Apr — 08 Apr Shift 2]** The orbital angular momentum of a circular satellite is $L$. If its distance from the Earth's centre is **increased by eight times** its initial value, the new angular momentum is:
a) $8L$
b) $9L$
c) $4L$
d) $3L$

19. **[JEE Main 2023 Apr — 11 Apr Shift 2]** A spaceship is launched into a circular orbit very close to Earth's surface. The additional velocity to be imparted in orbit to overcome Earth's gravity is ($g = 10\text{ m/s}^2$, $R = 6400\text{ km}$):
a) $11.2(\sqrt{2} - 1)\text{ km/s}$
b) $8(\sqrt{2} - 1)\text{ km/s}$
c) $7.9(\sqrt{2} - 1)\text{ km/s}$
d) $7.4(\sqrt{2} - 1)\text{ km/s}$

20. **[JEE Main 2023 Apr — 12 Apr Shift 1]** The ratio of escape velocity of a planet to Earth's escape velocity, given the planet has $16$ times Earth's mass and $4$ times Earth's radius, is:
a) $4 : 1$
b) $1 : 4$
c) $1 : \sqrt{2}$
d) $2 : 1$

21. **[Practice]** A body weighs $180\text{ N}$ on Earth's surface. At what height above the surface will its weight become $20\text{ N}$?
a) $R$
b) $2R$
c) $3R$
d) $4R$

22. **[Practice]** What is the gravitational potential at the centre of a uniform thin hollow spherical shell of mass $M$ and radius $R$?
a) $0$
b) $-\frac{GM}{R}$
c) $-\frac{3GM}{2R}$
d) $-\frac{GM}{2R}$

23. **[Practice]** Two point masses $m$ and $9m$ are separated by $16\text{ m}$. Where between them is the net gravitational field zero (distance from $m$)?
a) $2\text{ m}$
b) $4\text{ m}$
c) $8\text{ m}$
d) $12\text{ m}$

24. **[Practice]** A body is projected vertically from Earth's surface at speed $v = \sqrt{3}\,v_e$. Its speed far away from Earth is:
a) $v_e$
b) $\sqrt{2}\,v_e$
c) $2v_e$
d) $\sqrt{3}\,v_e$

25. **[Practice]** A planet moves in an elliptical orbit with closest distance $r_1 = 2\text{ AU}$ and farthest distance $r_2 = 8\text{ AU}$. Its orbital period (in years, assuming Sun = central star) is:
a) $5\text{ yr}$
b) $5\sqrt{5}\text{ yr}$
c) $8\text{ yr}$
d) $10\sqrt{10}\text{ yr}$

26. **[Practice]** A mass $m$ is taken from Earth's surface to height $h = 3R$. The gain in gravitational potential energy is:
a) $\frac{1}{4}mgR$
b) $\frac{1}{2}mgR$
c) $\frac{3}{4}mgR$
d) $3mgR$

27. **[Practice]** A particle dropped into a smooth straight tunnel dug through the diameter of a uniform Earth (radius $R$) performs SHM with time period:
a) $\sqrt{2}\times 84.6\text{ min}$
b) $84.6\text{ min}$
c) $42.3\text{ min}$
d) $24\text{ h}$

28. **[Practice]** At what depth below Earth's surface is $g$ equal to $g$ at small height $h = 10\text{ km}$?
a) $5\text{ km}$
b) $10\text{ km}$
c) $20\text{ km}$
d) $40\text{ km}$

29. **[Practice]** The gravitational field due to a uniform solid sphere of radius $R$ is $E_0$ on its surface. At distance $\frac{R}{2}$ from its centre, the field is:
a) $2E_0$
b) $4E_0$
c) $\frac{E_0}{2}$
d) $0$

30. **[Practice]** A satellite orbits Earth at height $h = 3R$. Its orbital speed compared to near-Earth orbital speed $v_0$ is:
a) $\frac{v_0}{4}$
b) $\frac{v_0}{3}$
c) $\frac{v_0}{2}$
d) $2v_0$

31. **[Practice]** Three equal masses $m$ lie at vertices of an equilateral triangle of side $a$. The total gravitational potential energy of the system is:
a) $-\frac{Gm^2}{a}$
b) $-\frac{2Gm^2}{a}$
c) $-\frac{3Gm^2}{a}$
d) $-\frac{3Gm^2}{2a}$

32. **[Practice]** Two satellites move around Earth with orbital radii in the ratio $1 : 4$. Ratio of their total mechanical energies (assuming equal mass) is:
a) $1 : 4$
b) $4 : 1$
c) $1 : 2$
d) $2 : 1$

33. **[Practice]** A planet has twice Earth's radius and half Earth's density. Its surface gravity compared to Earth's $g$ is:
a) $\frac{g}{2}$
b) $g$
c) $2g$
d) $4g$

34. **[Practice]** If a satellite loses a tiny amount of energy due to very slight upper-atmosphere drag, its orbital speed:
a) Decreases while altitude drops
b) Increases while altitude drops
c) Decreases while altitude rises
d) Remains unchanged

35. **[Practice]** A particle of mass $m$ sits at the centre of a uniform circular ring of mass $M$ and radius $R$. The gravitational potential at the centre is:
a) $0$
b) $-\frac{GM}{R}$
c) $-\frac{2GM}{R}$
d) $-\frac{GM}{2R}$

36. **[Practice]** At Earth's equator, if $\omega$ doubled suddenly, the apparent value of $g$ would:
a) Increase slightly
b) Decrease by $3\omega^2 R$
c) Remain unchanged
d) Double

37. **[Practice]** A planet moves around the Sun with eccentricity $e = 0.5$. The ratio of its speed at perihelion to speed at aphelion is:
a) $1 : 2$
b) $2 : 1$
c) $3 : 1$
d) $4 : 1$

38. **[Practice]** A geostationary satellite orbits Earth at radius $r_G$. Another satellite of period $3\text{ h}$ orbits Earth at radius:
a) $\frac{r_G}{2}$
b) $\frac{r_G}{4}$
c) $\frac{r_G}{8}$
d) $\frac{r_G}{16}$

39. **[Practice]** Gravitational force between two bodies separated by $d$ is $F$. To reduce the force to $\frac{F}{9}$ without changing masses, the separation must become:
a) $3d$
b) $9d$
c) $\frac{d}{3}$
d) $6d$

40. **[Practice]** A rocket is fired vertically from Earth's surface with speed $\frac{v_e}{3}$. Maximum height attained above the surface is:
a) $\frac{R}{3}$
b) $\frac{R}{8}$
c) $\frac{R}{9}$
d) $\frac{2R}{3}$

### Answer Key (Unit-End Practice Set)
1. c
2. c
3. b
4. b
5. d
6. a
7. b
8. c
9. b
10. a
11. d
12. b
13. d
14. c
15. c
16. d
17. a
18. d
19. b
20. d
21. b
22. b
23. b
24. b
25. b
26. c
27. b
28. c
29. c
30. c
31. c
32. b
33. b
34. b
35. b
36. b
37. c
38. b
39. a
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **c:** Dimensionally, $T \propto \sqrt{\frac{a^3}{Gm}}$. Scaling $a \to 2a$ and $m \to 2m$ gives $T' = 4\sqrt{\frac{2^3}{2}} = 4\sqrt{4} = 8\text{ s}$.
2. **c:** $\frac{v_p}{v_e} = \sqrt{\frac{M_p}{M_e}\frac{R_e}{R_p}} = \sqrt{\frac{1}{8}\cdot 2} = \frac{1}{2} \implies v_p = \frac{11.2}{2} = 5.6\text{ km/s}$.
3. **b:** Orbital radius $r = R + \frac{R}{3} = \frac{4R}{3}$. $L = \left(\frac{M}{2}\right)\sqrt{GM\cdot\frac{4R}{3}} = M\sqrt{\frac{GMR}{3}} \implies x = 3$.
4. **b:** $T^2 = \frac{4\pi^2 (R + h)^3}{gR^2} \implies h = \left(\frac{T^2 R^2 g}{4\pi^2}\right)^{1/3} - R$.
5. **d:** $T = 2\pi\sqrt{\frac{\ell}{g'}} \propto (R + h)$. So $\frac{T_1}{T_2} = \frac{2R}{3R} = \frac{2}{3} \implies 3T_1 = 2T_2$.
6. **a:** $\frac{k e^2}{G m_e m_p} \approx 2.3 \times 10^{39} \sim 10^{39}$.
7. **b:** $r^3 \propto T^2 M \implies \frac{r_1}{4.2\times 10^4} = \left(\frac{6}{24}\right)^{2/3}\left(\frac{1}{4}\right)^{1/3} = \left(\frac{1}{4}\right)^1 = \frac{1}{4} \implies r_1 = 1.05 \times 10^4\text{ km}$.
8. **c:** $K_e = \frac{1}{2}mv_e^2 = \frac{1}{2}m(2gR_E) = mgR_E$.
9. **b:** $v_0 \propto \frac{1}{\sqrt{r}} \implies \frac{v_B}{v_A} = \sqrt{\frac{4R}{R}} = 2 \implies v_B = 6v$.
10. **a:** $W_h = \frac{100}{(1 + 1/4)^2} = \frac{100}{25/16} = 64\text{ N}$.
11. **d:** $R' = R/2$ (same $M$) $\implies g' = \frac{GM}{(R/2)^2} = 4g$.
12. **b:** $\omega = \frac{2\pi}{T}$. Since $T_{\text{Moon}} \approx 27\text{ days} < T_{\text{Earth}} \approx 365\text{ days}$, $\omega_{\text{Moon}} > \omega_{\text{Earth}}$. Both are true and R explains A.
13. **d:** $\frac{v_p}{v_e} = \sqrt{\frac{1/6}{1/3}} = \frac{1}{\sqrt{2}} \implies v_p = \frac{11.2}{\sqrt{2}} \approx 7.9\text{ km/s}$.
14. **c:** Low escape velocity on Moon allows thermal gas molecules to escape easily into space. Both correct, R explains A.
15. **c:** Linear speed of a planet varies continuously along an elliptical orbit (fastest at perihelion, slowest at aphelion).
16. **d:** For a circular satellite, $U = 2E$ (NOT $E$) and $K = |E|$ (NOT $|E|/2$). Both statements are false.
17. **a:** $W_d = 400\left(1 - \frac{1}{2}\right) = 200\text{ N}$.
18. **d:** "Increased by $8$ times" gives $r' = r + 8r = 9r$. Since $L \propto \sqrt{r}$, $L' = \sqrt{9}\,L = 3L$.
19. **b:** $v_0 = \sqrt{gR} = \sqrt{10 \times 6.4\times 10^6} = 8\text{ km/s}$. Extra speed $= v_e - v_0 = 8(\sqrt{2} - 1)\text{ km/s}$.
20. **d:** $\frac{v_p}{v_e} = \sqrt{\frac{16}{4}} = 2 \implies 2 : 1$.
21. **b:** $\frac{20}{180} = \frac{1}{9} = \frac{1}{(1 + h/R)^2} \implies 1 + \frac{h}{R} = 3 \implies h = 2R$.
22. **b:** Potential is uniform everywhere inside a hollow shell, equal to its surface value $-\frac{GM}{R}$.
23. **b:** $x = \frac{\sqrt{1}}{\sqrt{1} + \sqrt{9}}(16) = \frac{1}{4}(16) = 4\text{ m}$.
24. **b:** $v_\infty = \sqrt{3v_e^2 - v_e^2} = \sqrt{2}\,v_e$.
25. **b:** Semi-major axis $a = \frac{2 + 8}{2} = 5\text{ AU}$. $T = a^{3/2} = 5^{3/2} = 5\sqrt{5}$ years.
26. **c:** $\Delta U = \frac{mg(3R)}{1 + 3} = \frac{3}{4}mgR$.
27. **b:** Tunnel SHM has restoring force $F = -\frac{mg}{R}x \implies T = 2\pi\sqrt{\frac{R}{g}} \approx 84.6\text{ min}$ (identical to a near-Earth satellite!).
28. **c:** Small $h$: $d = 2h = 20\text{ km}$.
29. **c:** Inside solid sphere, $E \propto r$, so at $R/2$, $E = \frac{E_0}{2}$.
30. **c:** $r = R + 3R = 4R \implies v = \frac{v_0}{\sqrt{4}} = \frac{v_0}{2}$.
31. **c:** Three equal pairs separated by $a$: $U = -3\frac{Gm^2}{a}$.
32. **b:** $E = -\frac{GMm}{2r} \propto \frac{1}{r} \implies \frac{E_1}{E_2} = \frac{4}{1}$.
33. **b:** $g \propto \rho R \implies \left(\frac{1}{2}\right)(2)g = g$.
34. **b:** Energy loss drives $E$ more negative, so $r$ shrinks, and since $K = -E$ and $v_0 \propto r^{-1/2}$, the satellite actually **speeds up**!
35. **b:** Every mass element of the ring lies at distance $R$ from the centre, so $V = -\frac{GM}{R}$.
36. **b:** $g_{\text{eq}}' = g - (2\omega)^2 R = g - 4\omega^2 R$, a drop of $3\omega^2 R$ below $g - \omega^2 R$.
37. **c:** $\frac{v_{\max}}{v_{\min}} = \frac{1 + 0.5}{1 - 0.5} = \frac{1.5}{0.5} = 3 : 1$.
38. **b:** $\frac{r}{r_G} = \left(\frac{3}{24}\right)^{2/3} = \left(\frac{1}{8}\right)^{2/3} = \frac{1}{4}$.
39. **a:** $F \propto \frac{1}{r^2} \implies \frac{1}{9} \implies r = 3d$.
40. **b:** $h = \frac{R}{3^2 - 1} = \frac{R}{8}$.
