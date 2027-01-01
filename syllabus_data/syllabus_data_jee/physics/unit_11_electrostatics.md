# Unit 11: Electrostatics (Sequence 11 of 20 — Official Unit 11)

> **Prerequisite Note:** Review **Unit 01** (vectors & unit vectors $\hat i, \hat j, \hat k$), **Unit 04** (work-energy theorem, conservative forces, potential energy), and **Unit 06: Gravitation** (inverse-square force, field, shell theorem, and potential—electrostatics follows the exact same mathematics, except charges can both attract and repel!).

## Complete List of JEE Main Topics in Unit 11

- Electric charges: conservation of charge, Coulomb's law forces between two point charges, forces between multiple charges, superposition principle, and continuous charge distributions.
- Electric field: field due to a point charge, field lines, electric dipole (field, potential, torque, energy, and small oscillations in a uniform field), and motion of a charged particle in a uniform electric field.
- Electric flux and Gauss's law: flux through planar and closed surfaces, field due to an infinitely long straight wire, uniformly charged infinite plane sheet, uniformly charged thin spherical shell, and conductors/electrostatic shielding.
- Electric potential and its calculation for a point charge, electric dipole, and system of charges; potential difference, equipotential surfaces, electrical potential energy of a system of two point charges and electric dipole in an electrostatic field.
- Conductors and insulators, dielectrics and electric polarization, capacitors and capacitance, combination of capacitors in series and parallel, parallel plate capacitor with and without dielectric medium, energy stored in a capacitor, energy density, and charge redistribution.

---

## Topic 11.1: Electric Charge, Coulomb's Law & Electric Field

### Full Detailed Explanation

#### Everyday Intuition

Rub a dry plastic comb through your hair and hold it near tiny bits of paper—the paper leaps up against gravity! Unlike gravity (which only pulls), electric charge comes in two opposite flavors (**positive** and **negative**): like charges repel, opposite charges attract. Charge is always **quantized** in neat packets of $e = 1.6 \times 10^{-19}\text{ C}$ and **conserved** (never created or destroyed in an isolated system). Every charge quietly sets up an invisible force-map around itself called the **electric field ($\vec E$)**.

#### Step-by-Step Concept Mechanism

1. **Coulomb's Law (Two Point Charges at Rest):**
   - Magnitude of force between point charges $q_1, q_2$ separated by distance $r$ in vacuum:
     $$F = k\frac{|q_1 q_2|}{r^2} = \frac{1}{4\pi\epsilon_0}\frac{|q_1 q_2|}{r^2}$$
     where $\epsilon_0 = 8.85 \times 10^{-12}\text{ C}^2\text{ N}^{-1}\text{ m}^{-2}$ and $k = \frac{1}{4\pi\epsilon_0} \approx 9 \times 10^9\text{ N m}^2\text{ C}^{-2}$.
   - In a medium of dielectric constant $K$ ($\epsilon_r$): $F_{\text{med}} = \frac{F_{\text{vac}}}{K}$.
   - **Vector form:** $\vec F_{12} = \frac{kq_1 q_2}{|\vec r_1 - \vec r_2|^3}(\vec r_1 - \vec r_2)$ (central force $\implies$ angular momentum conserved $\implies$ motion lies in a single plane!).
   - **Charge sharing between identical conducting spheres:** Touching two identical spheres shares total charge *equally* ($q_1' = q_2' = \frac{q_1 + q_2}{2}$). For unequal radii $R_1, R_2$, potential matches ($V_1 = V_2 \implies \frac{q_1}{R_1} = \frac{q_2}{R_2} \implies \sigma_1 R_1 = \sigma_2 R_2$, so **smaller radius has higher surface charge density $\sigma \propto 1/R$**!).

2. **Electric Field ($\vec E$) & Superposition:**
   - Defined as force per unit positive test charge: $\vec E = \lim_{q_0 \to 0}\frac{\vec F}{q_0}$.
   - Point charge at origin: $\vec E = \frac{kq}{r^2}\hat r$ (radially outward for $q > 0$, inward for $q < 0$).
   - **Superposition:** $\vec E_{\text{net}} = \vec E_1 + \vec E_2 + \dots$ (vector sum!). At the center of any regular $n$-gon holding $n$ equal charges, $\vec E = \vec 0$ by symmetry!
   - **Null point between two like charges $q_1, q_2$ separated by $d$:** Lies *between* them at distance $x = \frac{d}{1 + \sqrt{q_2/q_1}}$ from $q_1$.

3. **Key Continuous Charge Distributions:**
   - **Charged circular ring** (charge $Q$, radius $R$, axial distance $x$):
     $$E_{\text{axis}} = \frac{kQx}{(x^2 + R^2)^{3/2}}$$
     Maximum electric field occurs at **$x = \pm\frac{R}{\sqrt{2}}$** (peak value $\frac{2kQ}{3\sqrt{3}R^2}$).
   - **Thin finite rod** (charge $Q$, length $L$) pulling a point charge $q$ sitting on its axis at distance $a$ from the *near* end:
     $$F = \int_a^{a+L} \frac{kq(Q/L)\,dx}{x^2} = \frac{kqQ}{a(a + L)}$$
     (Equivalent to replacing the rod by $Q$ placed at the *geometric mean* distance $\sqrt{a(a+L)}$!)
   - **Circular arc** of angle $\theta$ and linear density $\lambda$, radius $R$: $E_{\text{center}} = \frac{2k\lambda}{R}\sin(\theta/2)$ along the angle bisector.

4. **Electric Field Lines (Essential Rules):**
   - Originate on $+$ charges, end on $-$ charges (or infinity).
   - **NEVER form closed loops** (electrostatic field is conservative).
   - **NEVER intersect** (otherwise two field directions at one point—impossible!).
   - Density of lines $\propto |\vec E|$; always perpendicular to a conductor surface in equilibrium.

5. **Motion & Equilibrium of a Charged Particle in Uniform $\vec E$:**
   - Acceleration $\vec a = \frac{q\vec E}{m}$ (constant!).
   - Charged pendulum bob in horizontal field $\vec E$: Equilibrium tilt $\tan\theta = \frac{qE}{mg}$, string tension $T = \sqrt{(mg)^2 + (qE)^2}$.
   - Electron shooting horizontally at $v_x$ through plates of length $L$: time in field $t = L/v_x$, vertical exit speed $v_y = \frac{eE}{m}\frac{L}{v_x}$, parabolic path!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr111" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr111r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Coulomb Field, Ring Axial Profile &amp; Charged Pendulum in Uniform E</text>
  <!-- Panel 1: Ring E(x) -->
  <line x1="40" y1="194" x2="225" y2="194" stroke="currentColor" stroke-width="1.5"/>
  <line x1="128" y1="194" x2="128" y2="48" stroke="currentColor" stroke-width="1.5"/>
  <text x="120" y="54" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">E</text>
  <text x="225" y="209" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">x</text>
  <path d="M 42 184 Q 72 180 86 104 Q 102 68 128 194 Q 154 68 170 104 Q 184 180 218 184" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <line x1="162" y1="90" x2="162" y2="194" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="162" y="210" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">+R/√2</text>
  <text x="94" y="210" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">-R/√2</text>
  <text x="130" y="232" text-anchor="middle" font-size="9" fill="#64748B">Charged Ring: E_max at x = ±R/√2</text>
  <!-- Divider 1 -->
  <line x1="244" y1="36" x2="244" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Panel 2: Pendulum in Horizontal E -->
  <text x="348" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">CHARGED PENDULUM</text>
  <line x1="298" y1="58" x2="398" y2="58" stroke="currentColor" stroke-width="2.5"/>
  <line x1="348" y1="58" x2="348" y2="178" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="348" y1="58" x2="388" y2="146" stroke="#B8860B" stroke-width="2"/>
  <text x="360" y="88" font-size="10" fill="#B8860B">θ</text>
  <circle cx="388" cy="146" r="10" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="388" y="150" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">+q</text>
  <line x1="388" y1="156" x2="388" y2="202" stroke="#2563EB" stroke-width="2" marker-end="url(#arr111)"/>
  <text x="394" y="200" font-size="9" fill="#2563EB">mg</text>
  <line x1="398" y1="146" x2="438" y2="146" stroke="#DC2626" stroke-width="2" marker-end="url(#arr111r)"/>
  <text x="419" y="138" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">qE</text>
  <text x="348" y="220" text-anchor="middle" font-size="9" fill="#0F9D58">T = √(m²g² + q²E²)</text>
  <text x="348" y="233" text-anchor="middle" font-size="9" fill="#64748B">tanθ = qE / mg</text>
  <!-- Divider 2 -->
  <line x1="456" y1="36" x2="456" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Panel 3: Finite Rod Force -->
  <text x="546" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">ROD &amp; POINT CHARGE</text>
  <circle cx="482" cy="118" r="7" fill="#DC2626"/>
  <text x="482" y="102" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">q</text>
  <rect x="524" y="111" width="90" height="14" rx="3" fill="#2563EB" fill-opacity="0.25" stroke="#2563EB" stroke-width="2"/>
  <text x="569" y="102" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Q, length L</text>
  <line x1="489" y1="145" x2="524" y2="145" stroke="#64748B" stroke-width="1.3"/>
  <text x="506" y="159" text-anchor="middle" font-size="9" fill="#64748B">a</text>
  <line x1="524" y1="145" x2="614" y2="145" stroke="#64748B" stroke-width="1.3"/>
  <text x="569" y="159" text-anchor="middle" font-size="9" fill="#64748B">L</text>
  <text x="546" y="196" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">F = kqQ / [a(a+L)]</text>
  <text x="546" y="216" text-anchor="middle" font-size="9" fill="#64748B">Geometric mean dist. = √(a(a+L))</text>
</svg>

#### Formulas, Symbols & Conditions

- **Coulomb's law:** $F = \frac{1}{4\pi\epsilon_0}\frac{|q_1 q_2|}{r^2}$, $k = 9\times 10^9\text{ N m}^2\text{ C}^{-2}$, $\epsilon_0 = 8.85\times 10^{-12}\text{ C}^2\text{ N}^{-1}\text{ m}^{-2}$.
- **Electric field (point charge):** $E = \frac{kq}{r^2}$; **null point** (like charges $q_1, q_2$, gap $d$): $x = \frac{d}{1 + \sqrt{q_2/q_1}}$ from $q_1$ (unlike charges: outside near smaller magnitude, $x = \frac{d}{\sqrt{|q_2/q_1|} - 1}$).
- **Ring on axis:** $E = \frac{kQx}{(x^2 + R^2)^{3/2}}$; maximum at $x = \pm R/\sqrt{2}$.
- **Force between charge and collinear finite rod:** $F = \frac{kqQ}{a(a + L)}$.
- **Touching unequal spheres ($R_1, R_2$):** $\frac{q_1'}{q_2'} = \frac{R_1}{R_2}$, $\frac{\sigma_1}{\sigma_2} = \frac{R_2}{R_1}$ (sharp tips have largest $\sigma$!).

#### Common Mistakes & Traps

- **Replacing a rod's charge at its midpoint for Coulomb force:** Wrong! Because force varies as $1/r^2$, the closer half pushes much harder than the far half. Use $a(a+L)$, NOT $(a + L/2)^2$!
- **Saying electric field lines form closed loops:** Only *induced* electric fields and magnetic field lines form closed loops. **Electrostatic** field lines never close.
- **Confusing charge density $\sigma$ with total charge $Q$ when spheres touch:** After contact, the *bigger* sphere holds more total charge ($Q \propto R$), while the *smaller* sphere has higher charge density ($\sigma \propto 1/R$)!
- **Forgetting to convert $\text{cm}$ or $\mu\text{C}$:** $1\text{ V/cm} = 100\text{ V/m}$; $1\mu\text{C} = 10^{-6}\text{ C}$.

#### JEE Main Speed Shortcuts

- **Quick null point for $q$ and $n^2 q$:** Distance from $q$ is $\frac{d}{n + 1}$ (like charges) or $\frac{d}{n - 1}$ outside (opposite charges)! (Example: $+q$ and $+9q$ $\implies d/(3+1) = d/4$.)
- **Arc field memory trick:** Full circle $= 0$; semicircle ($\theta = \pi$) $= \frac{2k\lambda}{R}$; quarter arc ($\theta = \pi/2$) $= \frac{\sqrt{2}k\lambda}{R}$. Notice two adjacent quarter arcs ($AB$ and $BC$ forming a semicircle $ABC$) add perpendicularly: $E_{ABC} = \sqrt{E^2 + E^2} = \sqrt{2}\,E$!
- **Sharp-corner conductor rule:** $\sigma \propto \frac{1}{\text{radius of curvature}}$—pointiest end always packs the densest charge.

### Solved Examples (Topic 11.1)

#### Example 1 (Class 10 Foundation — Coulomb Force & Touching Spheres)
Two identical metallic spheres have charges $+6\mu\text{C}$ and $-2\mu\text{C}$, placed $30\text{ cm}$ apart. They are touched together and returned to the same distance. Compare the new force to the original force.

- **Solution:**
  1. Initial: $F_1 \propto |6 \times (-2)| = 12$ (attractive).
  2. After touching, each holds $q' = \frac{6 + (-2)}{2} = +2\mu\text{C}$.
  3. Final: $F_2 \propto |2 \times 2| = 4$ (repulsive).
  4. Magnitude ratio $F_2/F_1 = 4/12 = 1/3$ (changes from attractive to repulsive).

#### Example 2 (Concept Check — Null Point for Opposite Charges)
A charge $+q$ sits at $x = 0$ and $-4q$ sits at $x = d$. Find the point where $\vec E = \vec 0$.

- **Solution:**
  1. Opposite charges: null point must lie *outside*, closer to smaller magnitude ($+q$), i.e., $x < 0$.
  2. Distance $r$ left of $+q$: $r = \frac{d}{\sqrt{4} - 1} = d \implies x = -d$.

#### Example 3 (Intermediate — Maximum Field on a Charged Ring Axis)
A uniformly charged ring of radius $a\sqrt{2}$ lies in the $xy$-plane centered at the origin. At what value of $z > 0$ is the electric field maximum?

- **Solution:**
  1. For any ring of radius $R$, $E_{\text{axis}}$ peaks at $z = R/\sqrt{2}$.
  2. Substituting $R = a\sqrt{2}$: $z = \frac{a\sqrt{2}}{\sqrt{2}} = a$.

#### Example 4 (JEE Main Level — Deflection of an Electron Between Plates)
An electron enters symmetrically between two oppositely charged parallel plates of length $10\text{ cm}$ with horizontal speed $10^6\text{ m/s}$ and electric field $9.1\text{ V/cm}$. Find its vertical velocity on exit ($e = 1.6\times 10^{-19}\text{ C}$, $m = 9.1\times 10^{-31}\text{ kg}$).

- **Solution:**
  1. Convert $E = 9.1\text{ V/cm} = 910\text{ V/m}$, $L = 0.10\text{ m}$.
  2. Transit time: $t = \frac{L}{v_x} = \frac{0.10}{10^6} = 10^{-7}\text{ s}$.
  3. Vertical acceleration magnitude: $a_y = \frac{eE}{m} = \frac{1.6\times 10^{-19} \times 910}{9.1\times 10^{-31}} = 1.6\times 10^{14}\text{ m/s}^2$.
  4. Exit vertical velocity: $v_y = a_y t = 1.6\times 10^{14} \times 10^{-7} = 1.6\times 10^7 = 16\times 10^6\text{ m/s}$.

#### Example 5 (JEE Main Level — Contact of Unequal Conducting Spheres)
Metal spheres of radii $R$ and $2R$ start with equal surface charge density $\sigma$. After touching and separating, find the ratio of their new surface charge densities $\sigma_1 / \sigma_2$.

- **Solution:**
  1. Upon contact, potentials equalize: $V_1 = V_2 \implies \frac{kq_1'}{R} = \frac{kq_2'}{2R}$.
  2. Using $q = 4\pi R^2 \sigma$: $\sigma_1 R = \sigma_2(2R) \implies \frac{\sigma_1}{\sigma_2} = 2$ (independent of their initial charges!).

### Try These (Topic 11.1)

1. **[Conceptual]** Two point charges in vacuum repel with force $F$. When immersed in a dielectric liquid of constant $K = 4$ at the same distance, the force becomes:
a) $4F$
b) $2F$
c) $F/2$
d) $F/4$

2. **[Conceptual]** A uniformly charged ring of radius $R$ produces its maximum axial electric field at distance:
a) $0$
b) $R$
c) $R/\sqrt{2}$
d) $R\sqrt{2}$

3. **[Conceptual]** Five identical charges $+q$ sit at the corners of a regular pentagon of circumradius $r$. At the centre $O$:
a) $V = 0, E = 0$
b) $V = 5kq/r, E = 0$
c) $V = 0, E = 5kq/r^2$
d) $V = 5kq/r, E = 5kq/r^2$

4. **[Conceptual]** Two charges $+q$ and $+4q$ are separated by $30\text{ cm}$. Where between them is the electric field zero?
a) $10\text{ cm}$ from $+q$
b) $15\text{ cm}$ from $+q$
c) $20\text{ cm}$ from $+q$
d) $6\text{ cm}$ from $+q$

5. **[Conceptual]** Why can two electrostatic field lines never intersect at a point?
a) Charges repel each other
b) One point cannot have two distinct directions of net electric field
c) Field lines are always parallel
d) Electric field is a scalar

6. **[Conceptual]** An irregular metallic conductor carries excess positive charge. Surface charge density $\sigma$ is greatest where the surface is:
a) Completely flat
b) Gently curved (large radius of curvature)
c) Sharply pointed (smallest radius of curvature)
d) Inside an interior hollow cavity

7. **[Conceptual]** Two charges $+1\mu\text{C}$ and $+4\mu\text{C}$ interact with forces $\vec F_{12}$ and $\vec F_{21}$. The ratio $|\vec F_{12}| : |\vec F_{21}|$ is:
a) $1 : 4$
b) $4 : 1$
c) $1 : 1$
d) $1 : 16$

8. **[Conceptual]** A charged metallic sphere of radius $R$ has total charge $Q$. The electric field just outside its surface equals:
a) $\sigma/(2\epsilon_0)$
b) $\sigma/\epsilon_0$
c) $0$
d) $2\sigma/\epsilon_0$

9. **[Conceptual]** A uniformly charged quarter-circular arc produces field $E$ at its center. The magnitude of field at the center due to a *semicircular* arc of the same radius and linear charge density is:
a) $2E$
b) $\sqrt{2}\,E$
c) $E/2$
d) $0$

10. **[Conceptual]** An electron enters perpendicular to a uniform electric field with velocity $v_0$. Its trajectory inside the field is a:
a) Circle
b) Straight line
c) Parabola
d) Helix

11. **[JEE Main 2026 Jan — 22 January Shift 1]** A simple pendulum has a bob with mass $m$ and charge $q$ and a massless string. When a uniform horizontal electric field $\vec E$ is applied, the final tension in the string at equilibrium is:
a) $\sqrt{m^2 g^2 + q^2 E^2}$
b) $mg + qE$
c) $mg - qE$
d) $\sqrt{m^2 g^2 - q^2 E^2}$

12. **[JEE Main 2026 Jan — 24 January Shift 2]** A point charge $q = 1\mu\text{C}$ is located at a distance $2\text{ cm}$ from one end of a thin insulating wire of length $10\text{ cm}$ having a charge $Q = 24\mu\text{C}$ distributed uniformly along its length. The force between $q$ and the wire is ($k = 9\times 10^9\text{ N m}^2\text{ C}^{-2}$):
a) $45\text{ N}$
b) $60\text{ N}$
c) $90\text{ N}$
d) $120\text{ N}$

13. **[JEE Main 2025 Apr]** Two metal spheres of radius $R$ and $3R$ have same surface charge density $\sigma$. If they are brought in contact and then separated, the surface charge density on the smaller and bigger sphere becomes $\sigma_1$ and $\sigma_2$, respectively. The ratio $\sigma_1/\sigma_2$ is:
a) $1/3$
b) $9$
c) $1$
d) $3$

14. **[JEE Main 2025 Apr]** A point charge $+q$ is placed at the origin. A second point charge $+9q$ is placed at $(d, 0, 0)$ in Cartesian coordinate system. The point in between them where the electric field vanishes is:
a) $(4d/3, 0, 0)$
b) $(d/4, 0, 0)$
c) $(3d/4, 0, 0)$
d) $(d/3, 0, 0)$

15. **[JEE Main 2025 Jan]** A small uncharged conducting sphere is placed in contact with an identical sphere having $4\times 10^{-8}\text{ C}$ charge and then removed to a distance such that the force of repulsion between them is $9\times 10^{-3}\text{ N}$. The distance between them is ($k = 9\times 10^9$ SI):
a) $3\text{ cm}$
b) $2\text{ cm}$
c) $4\text{ cm}$
d) $1\text{ cm}$

### Answer Key (Topic 11.1)

1. d
2. c
3. b
4. a
5. b
6. c
7. c
8. b
9. b
10. c
11. a
12. c
13. d
14. b
15. b

### Step-by-Step Solutions (Topic 11.1)

1. **d:** $F_{\text{med}} = F_{\text{vac}}/K = F/4$.
2. **c:** Differentiating $E = \frac{kQx}{(x^2 + R^2)^{3/2}}$ and setting $dE/dx = 0$ gives $x = \pm R/\sqrt{2}$.
3. **b:** Potential adds as a scalar ($5kq/r$), while 5 equal radial vectors spaced $72^\circ$ apart sum to $\vec 0$.
4. **a:** $x = \frac{30}{1 + \sqrt{4/1}} = \frac{30}{3} = 10\text{ cm}$ from $+q$.
5. **b:** The tangent at any point gives the unique direction of net $\vec E$; an intersection would imply two directions.
6. **c:** Equipotential surface implies $\sigma \propto 1/R_{\text{curvature}}$, peaking at sharp tips.
7. **c:** By Newton's third law, electrostatic action and reaction forces always have equal magnitude ($1 : 1$).
8. **b:** Outside a conductor, $E = \frac{kQ}{R^2} = \frac{\sigma}{\epsilon_0}$ (since $Q = 4\pi R^2\sigma$).
9. **b:** Two adjacent quarter arcs produce perpendicular fields of magnitude $E$ each, so net field $= \sqrt{E^2 + E^2} = \sqrt{2}\,E$.
10. **c:** Constant acceleration perpendicular to initial velocity produces a parabolic path (just like projectile motion).
11. **a:** At equilibrium, $T\cos\theta = mg$ and $T\sin\theta = qE$. Squaring and adding gives $T = \sqrt{m^2 g^2 + q^2 E^2}$.
12. **c:** $F = \frac{kqQ}{a(a + L)} = \frac{9\times 10^9 \times 10^{-6} \times 24\times 10^{-6}}{0.02 \times 0.12} = \frac{0.216}{0.0024} = 90\text{ N}$.
13. **d:** Contact equalizes potential: $\frac{\sigma_1 R}{\epsilon_0} = \frac{\sigma_2(3R)}{\epsilon_0} \implies \frac{\sigma_1}{\sigma_2} = 3$.
14. **b:** $\frac{kq}{x^2} = \frac{9kq}{(d - x)^2} \implies \frac{d - x}{x} = 3 \implies d = 4x \implies x = d/4$.
15. **b:** After contact, each carries $q' = 2\times 10^{-8}\text{ C}$. $9\times 10^{-3} = \frac{9\times 10^9 (2\times 10^{-8})^2}{r^2} \implies r^2 = 4\times 10^{-4}\text{ m}^2 \implies r = 2\times 10^{-2}\text{ m} = 2\text{ cm}$.

---

## Topic 11.2: Electric Dipole (Field, Potential, Torque & Energy)

### Full Detailed Explanation

#### Everyday Intuition

Think of a water molecule ($\text{H}_2\text{O}$): the oxygen end pulls slightly negative while the hydrogen ends stay slightly positive, even though the molecule as a whole is electrically neutral! That tiny positive-negative dumbbell is an **electric dipole**. Drop it inside an external electric field and it feels zero *net pull* (if the field is uniform), yet the field twists it like a compass needle until it lines up cleanly along the field lines!

#### Step-by-Step Concept Mechanism

1. **Dipole Moment ($\vec p$):**
   - Two equal and opposite charges $-q$ and $+q$ separated by distance $2a$ (or $d$):
     $$\vec p = q\vec d \qquad (\text{direction: from } \mathbf{-q \text{ to } +q})$$
   - For a neutral collection of charges ($\sum q_i = 0$), $\vec p = \sum q_i \vec r_i$ is **independent of origin**!
   - SI unit: $\text{C}\cdot\text{m}$.

2. **Electric Field & Potential of a Short Dipole ($r \gg 2a$):**
   - **Axial (end-on) line** ($\theta = 0^\circ$):
     $$E_{\text{axial}} = \frac{2kp}{r^3} \text{ (parallel to } \vec p), \qquad V_{\text{axial}} = \frac{kp}{r^2}$$
   - **Equatorial (broadside) line** ($\theta = 90^\circ$):
     $$E_{\text{eq}} = \frac{kp}{r^3} \text{ (antiparallel to } \vec p), \qquad V_{\text{eq}} = 0$$
   - **General point $(r, \theta)$:**
     $$V = \frac{kp\cos\theta}{r^2}, \qquad E = \frac{kp}{r^3}\sqrt{1 + 3\cos^2\theta}$$
   - Notice: $E_{\text{dipole}} \propto \frac{1}{r^3}$ (drops faster than a single charge's $1/r^2$!), and $E_{\text{axial}} = 2 E_{\text{eq}}$ at equal distance $r$!

3. **Torque & Net Force in a Uniform Electric Field $\vec E$:**
   - Net force: $\vec F_{\text{net}} = +q\vec E - q\vec E = \vec 0$!
   - Torque about center: $\vec \tau = \vec p \times \vec E \implies \tau = pE\sin\theta$.
   - $\theta = 0^\circ$ ($\vec p \parallel \vec E$): **stable equilibrium** ($\tau = 0, U = -pE$ minimum).
   - $\theta = 180^\circ$ ($\vec p$ antiparallel to $\vec E$): **unstable equilibrium** ($\tau = 0, U = +pE$ maximum).

4. **Potential Energy & Work Done in Rotating a Dipole:**
   $$U(\theta) = -\vec p \cdot \vec E = -pE\cos\theta$$
   - External work to slowly rotate from $\theta_1$ to $\theta_2$:
     $$W_{\text{ext}} = U_2 - U_1 = pE(\cos\theta_1 - \cos\theta_2)$$
   - Rotating from stable equilibrium ($0^\circ$) to $90^\circ$: $W = pE$.
   - Rotating from stable equilibrium ($0^\circ$) to $180^\circ$: $W = 2pE$.

5. **Small Angular Oscillations & Non-Uniform Field Force:**
   - For small $\theta$ about $\theta = 0^\circ$: $\tau = -pE\theta = I\ddot{\theta} \implies T = 2\pi\sqrt{\frac{I}{pE}}$, where $I$ is the dipole's moment of inertia about its center ($I = 2m(l/2)^2 = \frac{ml^2}{2}$ for two masses $m$ at ends of a light rod of length $l$).
   - **In a non-uniform field:** Net force is $\vec F = (\vec p \cdot \nabla)\vec E \neq \vec 0$, pulling toward the stronger-field region (when aligned parallel).
   - **Polar vs non-polar dielectrics:** Polar molecules (like $\text{H}_2\text{O}$) have permanent dipoles, yet in zero external field they point in **random directions**, so net bulk dipole moment is **ZERO**!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr112" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#B8860B"/>
    </marker>
    <marker id="arr112b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr112r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Electric Dipole Field Directions &amp; Torque in Uniform Field</text>
  <!-- Left: Dipole Axial & Equatorial -->
  <line x1="56" y1="142" x2="310" y2="142" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="176" y1="48" x2="176" y2="212" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
  <circle cx="148" cy="142" r="9" fill="#2563EB"/>
  <text x="148" y="146" text-anchor="middle" font-size="10" font-weight="bold" fill="#FFFFFF">-</text>
  <circle cx="204" cy="142" r="9" fill="#DC2626"/>
  <text x="204" y="146" text-anchor="middle" font-size="10" font-weight="bold" fill="#FFFFFF">+</text>
  <line x1="158" y1="126" x2="196" y2="126" stroke="#B8860B" stroke-width="2.2" marker-end="url(#arr112)"/>
  <text x="176" y="120" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">p (-q → +q)</text>
  <!-- Axial field -->
  <line x1="262" y1="142" x2="306" y2="142" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr112r)"/>
  <text x="284" y="132" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">2kp/r³</text>
  <text x="284" y="160" text-anchor="middle" font-size="8" fill="#64748B">V = kp/r²</text>
  <!-- Equatorial field (opposite to p!) -->
  <line x1="196" y1="68" x2="152" y2="68" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr112b)"/>
  <text x="176" y="59" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">E_eq = kp/r³ (opp. to p)</text>
  <text x="176" y="83" text-anchor="middle" font-size="8" fill="#0F9D58">V_eq = 0 everywhere</text>
  <text x="176" y="226" text-anchor="middle" font-size="9" fill="#64748B">At same r: E_axial = 2 E_eq</text>
  <!-- Divider -->
  <line x1="336" y1="36" x2="336" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Dipole in Uniform E -->
  <text x="488" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">TORQUE IN UNIFORM E</text>
  <!-- Field lines -->
  <line x1="368" y1="84" x2="608" y2="84" stroke="#64748B" stroke-width="1" stroke-opacity="0.5" marker-end="url(#arr112b)"/>
  <line x1="368" y1="124" x2="608" y2="124" stroke="#64748B" stroke-width="1" stroke-opacity="0.5" marker-end="url(#arr112b)"/>
  <line x1="368" y1="164" x2="608" y2="164" stroke="#64748B" stroke-width="1" stroke-opacity="0.5" marker-end="url(#arr112b)"/>
  <!-- Tilted dipole -->
  <line x1="444" y1="158" x2="532" y2="90" stroke="#B8860B" stroke-width="3"/>
  <circle cx="444" cy="158" r="8" fill="#2563EB"/>
  <circle cx="532" cy="90" r="8" fill="#DC2626"/>
  <line x1="444" y1="158" x2="392" y2="158" stroke="#2563EB" stroke-width="2" marker-end="url(#arr112b)"/>
  <text x="415" y="176" text-anchor="middle" font-size="9" fill="#2563EB">-qE</text>
  <line x1="532" y1="90" x2="584" y2="90" stroke="#DC2626" stroke-width="2" marker-end="url(#arr112r)"/>
  <text x="560" y="78" text-anchor="middle" font-size="9" fill="#DC2626">+qE</text>
  <text x="498" y="140" font-size="10" font-weight="bold" fill="#B8860B">θ</text>
  <text x="488" y="196" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">τ = pE sinθ | F_net = 0</text>
  <text x="488" y="214" text-anchor="middle" font-size="10" fill="#0F9D58">U = -pE cosθ | W(0→180°) = 2pE</text>
  <text x="488" y="230" text-anchor="middle" font-size="9" fill="#64748B">Small oscillation: T = 2π√(I / pE)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Dipole moment:** $\vec p = q\vec d$ ($-q \to +q$).
- **Short dipole field ($r \gg d$):** Axial $\frac{2kp}{r^3}$, Equatorial $\frac{kp}{r^3}$ (opposite direction to $\vec p$), General $\frac{kp}{r^3}\sqrt{1 + 3\cos^2\theta}$.
- **Short dipole potential:** $V = \frac{kp\cos\theta}{r^2}$ (zero everywhere on equatorial plane!).
- **Torque, energy, work:** $\tau = pE\sin\theta$, $U = -pE\cos\theta$, $W_{\text{ext}}(\theta_1 \to \theta_2) = pE(\cos\theta_1 - \cos\theta_2)$.
- **Small oscillation period:** $T = 2\pi\sqrt{\frac{I}{pE}}$ (for two point masses $m$ separated by $l$, $I = ml^2/2 \implies T = 2\pi\sqrt{\frac{ml}{2qE}}$).

#### Common Mistakes & Traps

- **Wrong dipole direction:** Physics defines $\vec p$ from **negative to positive** ($-q \to +q$), opposite to electric field lines!
- **Saying $E_{\text{eq}}$ points along $\vec p$:** False! It points **antiparallel** ($-\hat p$), whereas $E_{\text{axial}}$ points **parallel** ($+\hat p$).
- **Confusing work $0\to 180^\circ$ as $pE$ instead of $2pE$:** Going from $-pE$ (at $0^\circ$) to $+pE$ (at $180^\circ$) changes potential energy by $+pE - (-pE) = 2pE$!
- **Using $I = ml^2$ for a dumbbell dipole:** Each charge sits at distance $l/2$ from the center, so $I = m(l/2)^2 + m(l/2)^2 = \frac{ml^2}{2}$, NOT $ml^2$!

#### JEE Main Speed Shortcuts

- **Axial vs equatorial distance scaling:** If axial point $A$ is at $r$ and equatorial point $B$ is at $2r$, then $\frac{E_B}{E_A} = \frac{1/2^3}{2} = \frac{1}{16}$ (and $V_B = 0$)!
- **Uniform sheet + dipole:** A dipole aligned along the sheet's uniform field ($E = \sigma/2\epsilon_0$) has $\tau = 0$, $F_{\text{net}} = 0$, and minimum $U = -pE$!
- **Superposition of dipole moments:** Compute $\vec p = \sum q_i \vec r_i$ straight from coordinates even if charge count is 3 or more (remember when $\sum q_i \neq 0$, state origin explicitly!).

### Solved Examples (Topic 11.2)

#### Example 1 (Class 10 Foundation — Dipole Moment & Torque)
Charges $\pm 3\mu\text{C}$ are separated by $4\text{ mm}$ inside a uniform field $E = 2\times 10^5\text{ N/C}$ at $30^\circ$. Find $p$ and $\tau$.

- **Solution:**
  1. $p = qd = (3\times 10^{-6})(4\times 10^{-3}) = 1.2\times 10^{-8}\text{ C}\cdot\text{m}$.
  2. $\tau = pE\sin 30^\circ = (1.2\times 10^{-8})(2\times 10^5)(0.5) = 1.2\times 10^{-3}\text{ N}\cdot\text{m}$.

#### Example 2 (Concept Check — Equatorial Field Comparison)
A short dipole along $+x$ produces $V_0$ and $E_0$ at $(r, 0, 0)$. Find $V$ and $E$ at $(0, 2r, 0)$.

- **Solution:**
  1. Point $(0, 2r, 0)$ lies on the equatorial plane ($\theta = 90^\circ$), so $V = 0$.
  2. $E_0 = \frac{2kp}{r^3}$; at $2r$ equatorially, $E = \frac{kp}{(2r)^3} = \frac{kp}{8r^3} = \frac{E_0}{16}$.

#### Example 3 (Intermediate — Work to Rotate a Dipole)
A dipole of moment $p = 5\times 10^{-6}\text{ C}\cdot\text{m}$ aligns along $E = 4\times 10^5\text{ N/C}$. Find external work required to rotate it by $60^\circ$ and by $180^\circ$.

- **Solution:**
  1. $pE = 2.0\text{ J}$.
  2. $0^\circ \to 60^\circ$: $W = pE(\cos 0^\circ - \cos 60^\circ) = 2.0(1 - 0.5) = 1.0\text{ J}$.
  3. $0^\circ \to 180^\circ$: $W = 2pE = 4.0\text{ J}$.

#### Example 4 (JEE Main Level — Two Perpendicular Short Dipoles)
Short dipoles $A$ ($\pm 2\mu\text{C}$, $1\text{ cm}$) and $B$ ($\pm 4\mu\text{C}$, $1\text{ cm}$) lie $80\text{ cm}$ apart along a line, with $A$ pointing toward midpoint $P$ (axial for $A$) and $B$ pointing perpendicular to the line (equatorial for $B$). Find $|\vec E|$ at midpoint $P$ ($r = 0.4\text{ m}$).

- **Solution:**
  1. $p_A = 2\times 10^{-8}\text{ C}\cdot\text{m}$, $p_B = 4\times 10^{-8}\text{ C}\cdot\text{m}$.
  2. $E_A = \frac{2kp_A}{r^3} = \frac{2(9\times 10^9)(2\times 10^{-8})}{(0.4)^3} = \frac{360}{0.064} = 5625\text{ N/C}$ (along line).
  3. $E_B = \frac{kp_B}{r^3} = \frac{(9\times 10^9)(4\times 10^{-8})}{(0.4)^3} = 5625\text{ N/C}$ (perpendicular to line).
  4. Resultant: $E = \sqrt{E_A^2 + E_B^2} = 5625\sqrt{2} = \frac{9\sqrt{2}}{16}\times 10^4\text{ N/C}$.

#### Example 5 (JEE Main Level — Small Oscillations of a Dipole)
Two balls each of mass $m$ and charges $+q, -q$ sit at ends of a massless rod of length $l$ in a uniform field $E_0$. Find the period of small angular oscillations about stable equilibrium.

- **Solution:**
  1. $p = ql$.
  2. Moment of inertia about center: $I = m(l/2)^2 + m(l/2)^2 = \frac{ml^2}{2}$.
  3. $T = 2\pi\sqrt{\frac{I}{pE_0}} = 2\pi\sqrt{\frac{ml^2/2}{qlE_0}} = 2\pi\sqrt{\frac{ml}{2qE_0}}$.

### Try These (Topic 11.2)

1. **[Conceptual]** The electric dipole moment vector $\vec p$ points:
a) From $+q$ to $-q$
b) From $-q$ to $+q$
c) Perpendicular to the line joining charges
d) Toward infinity

2. **[Conceptual]** The electric potential on the equatorial plane of an electric dipole is:
a) $kp/r^2$
b) $2kp/r^2$
c) Zero
d) $-kp/r^2$

3. **[Conceptual]** For a short electric dipole, the magnitude of electric field varies with distance $r$ as:
a) $r^{-1}$
b) $r^{-2}$
c) $r^{-3}$
d) $r^{-4}$

4. **[Conceptual]** In a uniform electric field, a dipole experiences:
a) Zero force and zero torque always
b) Zero net force, possible non-zero torque
c) Non-zero net force and zero torque always
d) Both non-zero net force and non-zero torque always

5. **[Conceptual]** The potential energy of a dipole $\vec p$ aligned at $180^\circ$ to a uniform electric field $\vec E$ is:
a) $-pE$
b) $0$
c) $+pE$
d) $+2pE$

6. **[Conceptual]** What is the net dipole moment of a polar dielectric slab in the **absence** of an external electric field?
a) Very large and permanent
b) Zero, because individual permanent dipoles are randomly oriented
c) Infinite
d) Equal to $qE$

7. **[Conceptual]** At distance $r$ from a short dipole, the ratio of axial electric field to equatorial electric field magnitude is:
a) $1 : 2$
b) $1 : 1$
c) $2 : 1$
d) $4 : 1$

8. **[Conceptual]** The external work required to rotate a dipole from stable equilibrium ($\theta = 0^\circ$) to perpendicular orientation ($\theta = 90^\circ$) in uniform field $E$ is:
a) $0$
b) $pE/2$
c) $pE$
d) $2pE$

9. **[Conceptual]** For a short dipole at angle $\theta$ where $V = 0$ and $E \neq 0$, the angle $\theta$ is:
a) $0^\circ$
b) $45^\circ$
c) $90^\circ$
d) $180^\circ$

10. **[Conceptual]** If an electric dipole is placed in a uniform electric field aligned parallel to the field lines ($\theta = 0^\circ$), then:
a) Torque is zero and potential energy is minimum
b) Torque is maximum and potential energy is zero
c) Both torque and potential energy are maximum
d) Torque is zero and net force is maximum

11. **[JEE Main 2026 Jan — 24 January Shift 1]** Three charges $+2q$, $+3q$, and $-4q$ are situated at $(0, -3a)$, $(2a, 0)$, and $(-2a, 0)$, respectively, in the $xy$-plane. The resultant dipole moment about the origin is:
a) $2qa(7\hat i - 3\hat j)$
b) $2qa(3\hat j - \hat i)$
c) $2qa(3\hat i - 7\hat j)$
d) $2qa(3\hat j - 7\hat i)$

12. **[JEE Main 2025 Apr]** Two small spherical balls of mass $10\text{ g}$ each with charges $-2\mu\text{C}$ and $+2\mu\text{C}$ are attached to ends of a light rigid rod of length $20\text{ cm}$, placed near an infinite nonconducting charge sheet with $\sigma = 100\mu\text{C/m}^2$ such that the rod makes $30^\circ$ with the electric field. The net torque acting on the rod is ($\epsilon_0 = 8.85\times 10^{-12}$ SI):
a) $112\text{ N}\cdot\text{m}$
b) $1.12\text{ N}\cdot\text{m}$
c) $2.24\text{ N}\cdot\text{m}$
d) $11.2\text{ N}\cdot\text{m}$

13. **[JEE Main 2025 Apr]** A dipole with two charges of $2\mu\text{C}$ magnitude each, separated by $0.5\mu\text{m}$, is placed between capacitor plates ($5\text{ V}$ across $0.5\text{ mm}$). If rotated by $30^\circ$ from the field axis, the restoring torque is:
a) $5\times 10^{-9}\text{ N}\cdot\text{m}$
b) $5\times 10^{-3}\text{ N}\cdot\text{m}$
c) $2.5\times 10^{-12}\text{ N}\cdot\text{m}$
d) $2.5\times 10^{-9}\text{ N}\cdot\text{m}$

14. **[JEE Main 2025 Jan]** Two point charges $-4\mu\text{C}$ and $+4\mu\text{C}$, constituting an electric dipole, are placed at $(-9, 0, 0)\text{ cm}$ and $(9, 0, 0)\text{ cm}$ in a uniform electric field of strength $10^4\text{ N C}^{-1}$. The work done on the dipole in rotating it from equilibrium through $180^\circ$ is:
a) $18.4\text{ mJ}$
b) $14.4\text{ mJ}$
c) $12.4\text{ mJ}$
d) $16.4\text{ mJ}$

15. **[JEE Main 2025 Jan]** An electric dipole of dipole moment $6\times 10^{-6}\text{ C}\cdot\text{m}$ is placed in a uniform electric field of magnitude $10^6\text{ V/m}$. Initially $\vec p$ is parallel to $\vec E$. The work done on the dipole to make $\vec p$ opposite to $\vec E$ is:
a) $3\text{ J}$
b) $6\text{ J}$
c) $12\text{ J}$
d) $24\text{ J}$

### Answer Key (Topic 11.2)

1. b
2. c
3. c
4. b
5. c
6. b
7. c
8. c
9. c
10. a
11. a
12. b
13. a
14. b
15. c

### Step-by-Step Solutions (Topic 11.2)

1. **b:** Standard Physics convention defines $\vec p$ from $-q$ toward $+q$.
2. **c:** On the equatorial plane $\theta = 90^\circ$, so $V = kp\cos 90^\circ/r^2 = 0$.
3. **c:** Both axial ($2kp/r^3$) and equatorial ($kp/r^3$) fields fall as $r^{-3}$.
4. **b:** Forces $+q\vec E$ and $-q\vec E$ cancel ($\vec F_{\text{net}} = 0$), while the couple creates torque $\vec p \times \vec E$.
5. **c:** $U = -pE\cos 180^\circ = +pE$ (unstable equilibrium, maximum energy).
6. **b:** Thermal agitation orients polar dipoles randomly when $E = 0$, giving zero net polarization.
7. **c:** $E_{\text{axial}} = 2kp/r^3$ and $E_{\text{eq}} = kp/r^3$, ratio $2 : 1$.
8. **c:** $W = pE(\cos 0^\circ - \cos 90^\circ) = pE(1 - 0) = pE$.
9. **c:** $V \propto \cos\theta = 0 \implies \theta = 90^\circ$ (equatorial plane, where $E = kp/r^3 \neq 0$).
10. **a:** $\tau = pE\sin 0^\circ = 0$ and $U = -pE\cos 0^\circ = -pE$ (minimum).
11. **a:** $\vec p = (2q)(-3a\hat j) + (3q)(2a\hat i) + (-4q)(-2a\hat i) = (6 + 8)qa\hat i - 6qa\hat j = 2qa(7\hat i - 3\hat j)$.
12. **b:** $E = \frac{\sigma}{2\epsilon_0} = \frac{10^{-4}}{2\times 8.85\times 10^{-12}} \approx 5.65\times 10^6\text{ N/C}$. $p = (2\times 10^{-6})(0.2) = 4\times 10^{-7}\text{ C}\cdot\text{m}$. $\tau = pE\sin 30^\circ = 4\times 10^{-7} \times 5.65\times 10^6 \times 0.5 \approx 1.13\text{ N}\cdot\text{m}$ (nearest option $1.12\text{ N}\cdot\text{m}$).
13. **a:** $E = V/d = 5/(0.5\times 10^{-3}) = 10^4\text{ V/m}$. $p = (2\times 10^{-6})(0.5\times 10^{-6}) = 10^{-12}\text{ C}\cdot\text{m}$. $\tau = pE\sin 30^\circ = 10^{-12}\times 10^4 \times 0.5 = 5\times 10^{-9}\text{ N}\cdot\text{m}$.
14. **b:** Separation $2a = 18\text{ cm} = 0.18\text{ m}$. $p = (4\times 10^{-6})(0.18) = 7.2\times 10^{-7}\text{ C}\cdot\text{m}$. $W = 2pE = 2(7.2\times 10^{-7})(10^4) = 14.4\times 10^{-3}\text{ J} = 14.4\text{ mJ}$.
15. **c:** $W = 2pE = 2(6\times 10^{-6})(10^6) = 12\text{ J}$.

---

## Topic 11.3: Electric Flux, Gauss's Law & Electrostatic Shielding

### Full Detailed Explanation

#### Everyday Intuition

Imagine holding a butterfly net in a steady rainstorm. How many raindrops pass through the net? It depends on rain intensity ($E$), net area ($A$), and the angle ($\theta$) you tilt the net—that count is **electric flux ($\Phi_E$)**. Now imagine wrapping a glowing lightbulb inside a closed glass bubble of *any* shape (sphere, cube, weird potato): the total light exiting the closed bubble depends **only on the lightbulb inside**, never on the bubble's size or shape! That breathtaking shortcut is **Gauss's Law**.

#### Step-by-Step Concept Mechanism

1. **Electric Flux ($\Phi_E$):**
   - For uniform field $\vec E$ through flat surface with area vector $\vec A$ (perpendicular to the surface):
     $$\Phi_E = \vec E \cdot \vec A = EA\cos\theta$$
   - SI unit: $\text{N m}^2\text{ C}^{-1} = \text{V}\cdot\text{m}$.
   - General surface: $\Phi_E = \int \vec E \cdot d\vec A$. (For a closed surface, outward normal is positive!)

2. **Gauss's Law (Valid Only for Inverse-Square Fields):**
   $$\Phi_{\text{closed}} = \oint \vec E \cdot d\vec A = \frac{q_{\text{enclosed}}}{\epsilon_0}$$
   - **Cube symmetry sharing rules (guaranteed JEE Main favorite!):**
     - Charge $q$ at **center** of cube: flux through cube $= \frac{q}{\epsilon_0}$; through *each face* $= \frac{q}{6\epsilon_0}$.
     - Charge $q$ at **face center**: shared by $2$ cubes $\implies$ flux $= \frac{q}{2\epsilon_0}$.
     - Charge $q$ at **edge center**: shared by $4$ cubes $\implies$ flux $= \frac{q}{4\epsilon_0}$.
     - Charge $q$ at **corner (vertex)**: shared by $8$ cubes $\implies$ flux $= \frac{q}{8\epsilon_0}$.
   - **Open hemisphere/cone:** Close it symmetrically or use solid angle $\Omega = 2\pi(1 - \cos\theta)$: flux $= \frac{q}{\epsilon_0}\frac{\Omega}{4\pi}$.

3. **Three Classic Gauss's Law Field Formulas:**
   - **Infinitely long straight wire** (linear density $\lambda$):
     $$E = \frac{\lambda}{2\pi\epsilon_0 r} = \frac{2k\lambda}{r} \propto \frac{1}{r}$$
     (Wire passing along the *body diagonal* of a cube of side $a$ encloses length $a\sqrt{3}$, so $\Phi = \frac{\lambda a\sqrt{3}}{\epsilon_0}$!)
   - **Infinite non-conducting plane sheet** (surface density $\sigma$):
     $$E = \frac{\sigma}{2\epsilon_0} \quad (\text{independent of distance } r!)$$
     - Between two opposite sheets ($+\sigma, -\sigma$): $E = \frac{\sigma}{\epsilon_0}$. Outside both: $E = 0$.
     - Between two parallel conducting plates carrying $+\sigma$ and $-2\sigma$: net charge on facing surfaces redistributes to $+\frac{3}{2}\sigma$ and $-\frac{3}{2}\sigma$ (outer faces get $-\frac{1}{2}\sigma$ each), so field inside gap is **$E = \frac{3\sigma}{2\epsilon_0}$**!
   - **Thin uniformly charged spherical shell** (radius $R$, charge $Q = 4\pi R^2\sigma$):
     - Inside ($r < R$): **$E = 0$**.
     - Outside ($r \ge R$): $E = \frac{kQ}{r^2} = \frac{\sigma R^2}{\epsilon_0 r^2}$.
   - **Uniformly charged solid sphere** (radius $R$, volume density $\rho$):
     - Inside ($r < R$): $E = \frac{\rho r}{3\epsilon_0} = \frac{kQr}{R^3} \propto r$. Outside ($r \ge R$): $E = \frac{kQ}{r^2}$.

4. **Conductors in Electrostatic Equilibrium & Shielding:**
   - Electric field inside the bulk of any conductor is **zero** ($\vec E_{\text{in}} = 0$).
   - Excess charge resides strictly on the **outer surface**.
   - Field just outside conductor surface: $E = \frac{\sigma}{\epsilon_0}$ (normal to surface).
   - **Electrostatic shielding (Faraday cage):** Inside a hollow metallic cavity (with no charge placed inside), $\vec E = 0$ regardless of outside lightning or external fields—this is why cars and metal aircraft cabins protect passengers during lightning strikes!

5. **Differential Form (Inverse Gauss Problems):**
   - Given $V(r)$ (e.g., $V = ar^3 + b$), differentiate to get $E = -\frac{dV}{dr}$, then apply Gauss's law to a sphere of radius $r$: $Q(r) = \epsilon_0 E(r) (4\pi r^2)$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr113" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr113b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Gauss's Law Cube Sharing Rules &amp; Spherical Shell / Solid Sphere E(r)</text>
  <!-- Left: Cube Sharing -->
  <text x="115" y="44" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">CUBE FLUX SHARING</text>
  <!-- Simple isometric cube -->
  <rect x="64" y="88" width="84" height="84" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <rect x="92" y="62" width="84" height="84" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 2"/>
  <line x1="64" y1="88" x2="92" y2="62" stroke="currentColor" stroke-width="1.4"/>
  <line x1="148" y1="88" x2="176" y2="62" stroke="currentColor" stroke-width="1.4"/>
  <line x1="64" y1="172" x2="92" y2="146" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4 2"/>
  <line x1="148" y1="172" x2="176" y2="146" stroke="currentColor" stroke-width="1.4"/>
  <!-- Points -->
  <circle cx="120" cy="117" r="4" fill="#0F9D58"/>
  <text x="120" y="131" text-anchor="middle" font-size="8" font-weight="bold" fill="#0F9D58">Center: q/ε₀</text>
  <circle cx="64" cy="88" r="4.5" fill="#DC2626"/>
  <text x="58" y="80" text-anchor="end" font-size="8" font-weight="bold" fill="#DC2626">Corner: q/8ε₀</text>
  <circle cx="176" cy="104" r="4.5" fill="#2563EB"/>
  <text x="182" y="108" font-size="8" font-weight="bold" fill="#2563EB">Edge:</text>
  <text x="182" y="119" font-size="8" font-weight="bold" fill="#2563EB">q/4ε₀</text>
  <circle cx="106" cy="172" r="4.5" fill="#B8860B"/>
  <text x="106" y="191" text-anchor="middle" font-size="8" font-weight="bold" fill="#B8860B">Face center: q/2ε₀</text>
  <text x="115" y="214" text-anchor="middle" font-size="9" fill="#64748B">Total: Φ = q_enc / ε₀</text>
  <text x="115" y="229" text-anchor="middle" font-size="8" fill="#64748B">1 face (center q) = q / 6ε₀</text>
  <!-- Divider -->
  <line x1="230" y1="36" x2="230" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Middle: E(r) Shell vs Solid -->
  <text x="364" y="44" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">E vs r (SHELL &amp; SOLID)</text>
  <line x1="264" y1="192" x2="264" y2="56" stroke="currentColor" stroke-width="1.5"/>
  <line x1="264" y1="192" x2="454" y2="192" stroke="currentColor" stroke-width="1.5"/>
  <text x="256" y="62" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">E</text>
  <text x="454" y="207" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">r</text>
  <!-- Solid sphere linear ramp then 1/r^2 -->
  <line x1="264" y1="192" x2="338" y2="76" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="5 3"/>
  <!-- Shell zero then jump -->
  <line x1="264" y1="190" x2="338" y2="190" stroke="#DC2626" stroke-width="2.4"/>
  <line x1="338" y1="190" x2="338" y2="76" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="2 2"/>
  <!-- Shared outside curve 1/r^2 -->
  <path d="M 338 76 Q 368 150 444 178" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <text x="338" y="208" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">R</text>
  <text x="304" y="122" text-anchor="end" font-size="8" fill="#2563EB">Solid ∝ r</text>
  <text x="302" y="182" text-anchor="middle" font-size="8" fill="#DC2626">Shell = 0</text>
  <text x="398" y="126" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">Both ∝ 1/r²</text>
  <text x="364" y="229" text-anchor="middle" font-size="9" fill="#64748B">E_surf = kQ/R² = σ/ε₀</text>
  <!-- Divider -->
  <line x1="472" y1="36" x2="472" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Sheet & Wire -->
  <text x="556" y="44" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">SHEET &amp; WIRE</text>
  <rect x="498" y="64" width="12" height="68" fill="#2563EB" fill-opacity="0.25" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="510" y1="84" x2="544" y2="84" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arr113)"/>
  <line x1="510" y1="112" x2="544" y2="112" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arr113)"/>
  <text x="580" y="96" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">E = σ / 2ε₀</text>
  <text x="580" y="110" text-anchor="middle" font-size="8" fill="#64748B">(const, non-cond.)</text>
  <line x1="504" y1="154" x2="504" y2="210" stroke="#0F9D58" stroke-width="3"/>
  <line x1="504" y1="182" x2="542" y2="182" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arr113b)"/>
  <text x="582" y="180" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">E = λ / 2πε₀r</text>
  <text x="582" y="194" text-anchor="middle" font-size="8" fill="#64748B">(infinite wire)</text>
  <text x="556" y="229" text-anchor="middle" font-size="8" fill="#64748B">Opp. sheets gap: σ/ε₀</text>
</svg>

#### Formulas, Symbols & Conditions

- **Flux:** $\Phi = \vec E \cdot \vec A = EA\cos\theta$; **Gauss's law:** $\oint \vec E \cdot d\vec A = q_{\text{enc}}/\epsilon_0$.
- **Infinite wire:** $E = \frac{\lambda}{2\pi\epsilon_0 r}$. **Infinite non-conducting sheet:** $E = \frac{\sigma}{2\epsilon_0}$. **Between opposite sheets ($+\sigma, -\sigma$):** $E = \frac{\sigma}{\epsilon_0}$.
- **Thin spherical shell:** $E = 0$ ($r < R$); $E = \frac{kQ}{r^2} = \frac{\sigma R^2}{\epsilon_0 r^2}$ ($r \ge R$).
- **Solid non-conducting sphere:** $E = \frac{\rho r}{3\epsilon_0}$ ($r < R$); $E = \frac{kQ}{r^2}$ ($r \ge R$).
- **Conductor cavity shielding:** $E_{\text{cavity}} = 0$ if no charge resides inside the cavity.

#### Common Mistakes & Traps

- **Using $\sigma/\epsilon_0$ for a single *non-conducting* sheet:** A thin non-conducting sheet sends field lines out **both** sides, so $E = \frac{\sigma}{2\epsilon_0}$. Only a **conducting** plate (or pair of opposite sheets) has $\frac{\sigma}{\epsilon_0}$!
- **Forgetting that flux ignores *outside* charges:** Charges outside a closed Gaussian surface contribute zero *net flux*, even though they **do** contribute to $\vec E$ on the surface!
- **Mixing area-vector direction:** A surface lying in the **$x$-$z$ plane** has its area vector $\vec A$ pointing along **$\pm\hat j$** ($y$-axis), NOT $\hat i$ or $\hat k$!
- **Saying flux through a Gaussian sphere changes when its radius doubles:** False! $\Phi = q_{\text{enc}}/\epsilon_0$ depends only on enclosed charge, never on radius!

#### JEE Main Speed Shortcuts

- **Quick $1/\epsilon_0$ multiplier:** Remember $\frac{1}{4\pi\epsilon_0} = 9\times 10^9 \implies \frac{1}{\epsilon_0} = 36\pi \times 10^9\text{ N m}^2\text{ C}^{-2}$! (Instant mental math when answers have $\pi$!)
- **Two parallel plates $+\sigma_1, +\sigma_2$:** Field in the gap between them is ALWAYS $\frac{|\sigma_1 - \sigma_2|}{2\epsilon_0}$! (Example: $+\sigma$ and $-2\sigma \implies \frac{|\sigma - (-2\sigma)|}{2\epsilon_0} = \frac{3\sigma}{2\epsilon_0}$!)
- **Inverse Gauss sphere charge:** If $V = a r^n + b$, then $E = -n a r^{n-1}$ and $Q(r) = -4\pi\epsilon_0 n a r^{n+1}$.

### Solved Examples (Topic 11.3)

#### Example 1 (Class 10 Foundation — Flux Through a Tilted Plane)
A uniform field $\vec E = (3\hat i + 4\hat j)\times 10^3\text{ N/C}$ crosses a flat square of side $10\text{ cm}$ lying in the $y$-$z$ plane. Find the electric flux.

- **Solution:**
  1. Area $A = (0.1)^2 = 0.01\text{ m}^2$. Normal to $y$-$z$ plane is $\hat i$, so $\vec A = 0.01\hat i\text{ m}^2$.
  2. $\Phi = \vec E \cdot \vec A = (3\times 10^3)(0.01) = 30\text{ N m}^2\text{ C}^{-1}$.

#### Example 2 (Concept Check — Flux Through a Cube Face)
A point charge $q = 8.85\times 10^{-11}\text{ C}$ is placed at the center of a cube of side $20\text{ cm}$. Find total flux and flux through one face.

- **Solution:**
  1. Total flux: $\Phi_{\text{total}} = \frac{q}{\epsilon_0} = \frac{8.85\times 10^{-11}}{8.85\times 10^{-12}} = 10\text{ N m}^2\text{ C}^{-1}$.
  2. By symmetry, flux through one face $= \frac{10}{6} \approx 1.67\text{ N m}^2\text{ C}^{-1}$.

#### Example 3 (Intermediate — Wire Along Body Diagonal of a Cube)
An infinite wire of linear charge density $\lambda = 2\text{ nC/m}$ passes through two maximally distant corners of a cube of side $\sqrt{3}\text{ cm}$. Find the net flux through the cube.

- **Solution:**
  1. Length of wire enclosed = body diagonal $= a\sqrt{3} = \sqrt{3}(\sqrt{3}\text{ cm}) = 3\text{ cm} = 0.03\text{ m}$.
  2. $q_{\text{enc}} = \lambda L = (2\times 10^{-9})(0.03) = 6\times 10^{-11}\text{ C}$.
  3. Using $\frac{1}{\epsilon_0} = 36\pi\times 10^9$: $\Phi = (6\times 10^{-11})(36\pi\times 10^9) = 2.16\pi\text{ N m}^2\text{ C}^{-1}$.

#### Example 4 (JEE Main Level — Charge Inside a Region from $V(r)$)
In a spherical region, potential varies as $V = ar^3 + b$. Find the total charge enclosed inside a sphere of unit radius ($r = 1\text{ m}$).

- **Solution:**
  1. $E = -\frac{dV}{dr} = -3ar^2$.
  2. By Gauss's law: $E(r)\cdot 4\pi r^2 = \frac{Q(r)}{\epsilon_0} \implies Q(r) = -12\pi\epsilon_0 a r^4$.
  3. At $r = 1$: $Q(1) = -12\pi a\epsilon_0$.

#### Example 5 (JEE Main Level — Field Between Two Conducting Plates)
Two large parallel conducting plates carry densities $+\sigma$ and $-2\sigma$. Find the force on a point charge $+q$ placed midway between them.

- **Solution:**
  1. Gap-field shortcut: $E_{\text{gap}} = \frac{|\sigma_1 - \sigma_2|}{2\epsilon_0} = \frac{|\sigma - (-2\sigma)|}{2\epsilon_0} = \frac{3\sigma}{2\epsilon_0}$.
  2. Force on $+q$: $F = qE_{\text{gap}} = \frac{3\sigma q}{2\epsilon_0}$ (toward the $-2\sigma$ plate).

### Try These (Topic 11.3)

1. **[Conceptual]** The SI unit of electric flux is:
a) $\text{N/C}$
b) $\text{V/m}$
c) $\text{N m}^2\text{ C}^{-1}$
d) $\text{C/m}^2$

2. **[Conceptual]** A point charge $q$ is enclosed inside a Gaussian sphere of radius $R$. If the radius is tripled to $3R$, the net outward flux through the sphere:
a) Becomes $1/9$
b) Becomes $1/3$
c) Remains unchanged
d) Triples

3. **[Conceptual]** Gauss's law holds strictly for central forces varying with distance $r$ as:
a) $1/r$
b) $1/r^2$
c) $1/r^3$
d) $r$

4. **[Conceptual]** A point charge $q$ sits at the exact center of an edge of a cube. The electric flux passing through that cube is:
a) $q/\epsilon_0$
b) $q/(2\epsilon_0)$
c) $q/(4\epsilon_0)$
d) $q/(8\epsilon_0)$

5. **[Conceptual]** The electric field at distance $r$ from an infinitely long non-conducting plane sheet of surface charge density $\sigma$ is:
a) $\sigma/(2\epsilon_0)$
b) $\sigma/\epsilon_0$
c) $\sigma/(2\pi\epsilon_0 r)$
d) Zero

6. **[Conceptual]** The electric field inside a uniformly charged **solid** non-conducting sphere of radius $R$ ($r < R$) varies as:
a) Constant zero
b) Proportional to $r$
c) Proportional to $1/r$
d) Proportional to $1/r^2$

7. **[Conceptual]** A hollow conducting shell has net charge $+Q$. Inside its empty cavity, the electric field is:
a) $kQ/R^2$
b) $\sigma/\epsilon_0$
c) Zero
d) $\sigma/(2\epsilon_0)$

8. **[Conceptual]** An infinite line charge $\lambda$ produces electric field $E_0$ at distance $d$. At distance $2d$, the field becomes:
a) $E_0/4$
b) $E_0/2$
c) $E_0$
d) $2E_0$

9. **[Conceptual]** Two large oppositely charged parallel sheets carry $+\sigma$ and $-\sigma$. The electric field in the region **outside** both sheets is:
a) $\sigma/\epsilon_0$
b) $\sigma/(2\epsilon_0)$
c) $2\sigma/\epsilon_0$
d) Zero

10. **[Conceptual]** A line charge of density $\lambda$ and length $a/2$ lies along one edge of a cube of side $a$. The flux through the entire cube is:
a) $\lambda a/(2\epsilon_0)$
b) $\lambda a/(4\epsilon_0)$
c) $\lambda a/(8\epsilon_0)$
d) $\lambda a/(16\epsilon_0)$

11. **[JEE Main 2026 Jan — 23 January Shift 1]** Two point charges $2q$ and $q$ are placed at a vertex $A$ and the centre of a face $CDEF$ of a cube, respectively. The electric flux passing through the cube is:
a) $3q/(2\epsilon_0)$
b) $3q/(4\epsilon_0)$
c) $q/\epsilon_0$
d) $3q/\epsilon_0$

12. **[JEE Main 2026 Jan — 28 January Shift 2]** Identify the correct statements: (A) Electrostatic field lines form closed loops. (B) Electric field lines point radially outward when charge is greater than zero. (C) Gauss's law is valid only for inverse-square force. (D) Work done in moving a charged particle in a static electric field around a closed path is zero. (E) Motion of a particle under Coulomb's force must take place in a plane. Choose the correct option:
a) A, B, D, E Only
b) A, C, E Only
c) A, B, C, D Only
d) B, C, D, E Only

13. **[JEE Main 2025 Apr]** The electric field in a region is given by $\vec E = (2\hat i + 4\hat j + 6\hat k)\times 10^3\text{ N/C}$. The flux of the field through a rectangular surface parallel to the $x$-$z$ plane is $6.0\text{ N m}^2\text{ C}^{-1}$. The area of the surface is:
a) $10\text{ cm}^2$
b) $15\text{ cm}^2$
c) $20\text{ cm}^2$
d) $30\text{ cm}^2$

14. **[JEE Main 2025 Apr]** Assertion (A): The outer body of an aircraft is made of metal which protects persons sitting inside from lightning strikes. Reason (R): The electric field inside the cavity enclosed by a conductor is zero. Choose the correct answer:
a) Both (A) and (R) are true and (R) is the correct explanation of (A)
b) (A) is true but (R) is false
c) Both (A) and (R) are true but (R) is NOT the correct explanation of (A)
d) (A) is false but (R) is true

15. **[JEE Main 2025 Jan]** A point charge causes an electric flux of $-2\times 10^4\text{ N m}^2\text{ C}^{-1}$ to pass through a spherical Gaussian surface of $8.0\text{ cm}$ radius centered on the charge. The value of the point charge is ($\epsilon_0 = 8.85\times 10^{-12}$ SI):
a) $15.7\times 10^{-8}\text{ C}$
b) $17.7\times 10^{-8}\text{ C}$
c) $-15.7\times 10^{-8}\text{ C}$
d) $-17.7\times 10^{-8}\text{ C}$

### Answer Key (Topic 11.3)

1. c
2. c
3. b
4. c
5. a
6. b
7. c
8. b
9. d
10. c
11. b
12. d
13. b
14. a
15. d

### Step-by-Step Solutions (Topic 11.3)

1. **c:** $\Phi = EA$ has unit $(\text{N/C})(\text{m}^2) = \text{N m}^2\text{ C}^{-1}$ (also $\text{V}\cdot\text{m}$).
2. **c:** $\Phi = q_{\text{enc}}/\epsilon_0$ depends only on enclosed charge, independent of radius $R$.
3. **b:** Area of a sphere grows as $r^2$, cancelling $1/r^2$ field decay exactly so flux stays constant.
4. **c:** Four cubes meet along one edge, so each cube captures $1/4$ of the total flux: $q/(4\epsilon_0)$.
5. **a:** Pillbox Gauss's law across both sides of a non-conducting sheet gives $2EA = \sigma A/\epsilon_0 \implies E = \sigma/(2\epsilon_0)$.
6. **b:** Enclosed charge inside radius $r$ is $\frac{4}{3}\pi r^3\rho$, so $E = \frac{\rho r}{3\epsilon_0} \propto r$.
7. **c:** Inside an empty conducting cavity, electrostatic shielding makes $E = 0$ everywhere.
8. **b:** $E = \frac{\lambda}{2\pi\epsilon_0 r} \propto \frac{1}{r}$. Doubling $d$ halves $E$.
9. **d:** Outside both sheets, fields $+\sigma/(2\epsilon_0)$ and $-\sigma/(2\epsilon_0)$ point oppositely and cancel completely to $0$.
10. **c:** Total charge $= \lambda a/2$. Edge is shared by $4$ cubes, so enclosed flux share $= \frac{1}{4}\frac{\lambda a/2}{\epsilon_0} = \frac{\lambda a}{8\epsilon_0}$.
11. **b:** Vertex charge $2q$ is shared by $8$ cubes ($\frac{2q}{8\epsilon_0} = \frac{q}{4\epsilon_0}$). Face-center charge $q$ is shared by $2$ cubes ($\frac{q}{2\epsilon_0}$). Total $= \frac{3q}{4\epsilon_0}$.
12. **d:** Statement (A) is false (electrostatic lines never form closed loops). Statements B, C, D, and E are all true.
13. **b:** Normal to the $x$-$z$ plane is $\hat j$, so $\Phi = E_y A = 4\times 10^3 A = 6.0 \implies A = 1.5\times 10^{-3}\text{ m}^2 = 15\text{ cm}^2$.
14. **a:** Metal fuselage acts as a Faraday cage shielding interior from external lightning fields because $E_{\text{cavity}} = 0$. Both are true and (R) explains (A).
15. **d:** $q_{\text{enc}} = \epsilon_0 \Phi = (8.85\times 10^{-12})(-2\times 10^4) = -17.7\times 10^{-8}\text{ C}$ (radius does not matter).

---

## Topic 11.4: Electric Potential, Equipotential Surfaces & Potential Energy

### Full Detailed Explanation

#### Everyday Intuition

Think of electric potential ($V$) as **electrical height** (like altitude on a hillside). A positive charge rolls naturally "downhill" from high voltage to low voltage, picking up speed—just like a rock tumbling down a hill! Moving a charge sideways along a flat contour line (**equipotential surface**) takes **zero work**, no matter how winding the path is, because the electric force is always strictly perpendicular to contour lines.

#### Step-by-Step Concept Mechanism

1. **Electric Potential ($V$) & Potential Difference:**
   - Work done per unit positive test charge by an external agent moving slowly from $\infty$ to point $P$:
     $$V = \frac{U}{q_0} = -\int_\infty^P \vec E \cdot d\vec r \qquad (\text{Unit: volt } = \text{J/C})$$
   - For a point charge $q$: $V(r) = \frac{kq}{r}$ (scalar! Add with $+$ and $-$ signs directly!).
   - Work done moving charge $q_0$ from $A$ to $B$ **by external agent** (slowly): $W_{\text{ext}} = q_0(V_B - V_A)$. (Work by electric field is $W_E = q_0(V_A - V_B)$.)

2. **Connecting Field and Potential (Gradient Relation):**
   $$\vec E = -\left(\frac{\partial V}{\partial x}\hat i + \frac{\partial V}{\partial y}\hat j + \frac{\partial V}{\partial z}\hat k\right) = -\nabla V$$
   - Uniform field: $V_A - V_B = \vec E \cdot (\vec r_B - \vec r_A) = E\,d\cos\theta$ ($\Delta V = Ed$ along field lines).
   - Notice $\vec E$ always points in the direction of **steepest decrease** of $V$.

3. **Potential of Key Charge Systems:**
   - **Thin spherical shell / conducting sphere** (radius $R$, charge $Q$):
     - Inside and on surface ($r \le R$): **$V = \frac{kQ}{R} = \text{constant}$** (hence $E = -dV/dr = 0$ inside, and zero work to move a charge anywhere inside!).
     - Outside ($r > R$): $V = \frac{kQ}{r}$.
   - **Solid non-conducting sphere** (radius $R$, charge $Q$):
     - Inside ($r \le R$): $V = \frac{kQ}{2R^3}(3R^2 - r^2)$; at center **$V_0 = \frac{3}{2}V_{\text{surf}}$**!
   - **Coalescing liquid drops:** $n$ identical charged drops (radius $r$, charge $q$, potential $V_i$) merge into one big drop. Volume conservation gives $R = n^{1/3}r$, charge $Q = nq$, so:
     $$V_f = \frac{k(nq)}{n^{1/3}r} = n^{2/3} V_i, \qquad E_f = n^{1/3} E_i$$
   - **Concentric conducting shells** ($a < b < c$, charges $q_1, q_2, q_3$): By superposition, potential on a shell adds $kq/r_{\text{shell}}$ for inner/own shells and $kq/R_{\text{outer}}$ for outer shells!
     - $V_A = k\left(\frac{q_1}{a} + \frac{q_2}{b} + \frac{q_3}{c}\right)$
     - $V_B = k\left(\frac{q_1 + q_2}{b} + \frac{q_3}{c}\right)$
     - $V_C = k\left(\frac{q_1 + q_2 + q_3}{c}\right)$

4. **Equipotential Surfaces (4 Essential Properties):**
   - Zero work is done moving any charge along an equipotential surface.
   - Electric field $\vec E$ is always **perpendicular** to every equipotential surface.
   - For a point charge: **concentric spheres** centered at the charge. For a uniform field: parallel flat planes. For an infinite line charge: concentric cylinders.
   - Two equipotential surfaces never intersect.

5. **Electrostatic Potential Energy ($U$):**
   - Two point charges: $U = \frac{kq_1 q_2}{r_{12}}$ (positive for repulsion, negative for attraction!).
   - Three charges: $U = k\left(\frac{q_1 q_2}{r_{12}} + \frac{q_2 q_3}{r_{23}} + \frac{q_3 q_1}{r_{31}}\right)$ (total $\frac{n(n-1)}{2}$ pairs for $n$ charges).
   - **In an external electric field** (potential $V(\vec r)$):
     $$U = q_1 V(\vec r_1) + q_2 V(\vec r_2) + \frac{kq_1 q_2}{r_{12}}$$
   - **Energy conservation (distance of closest approach):** $\frac{1}{2}m_1 u_1^2 + \frac{1}{2}m_2 u_2^2 + U_i = U_f$ (including gravity $-Gm_1 m_2/r$ when both forces act!).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr114" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Potential V(r) of Spherical Shell &amp; Solid Sphere + Concentric Shells</text>
  <!-- Left: V(r) graph -->
  <line x1="48" y1="194" x2="296" y2="194" stroke="currentColor" stroke-width="1.5"/>
  <line x1="48" y1="194" x2="48" y2="48" stroke="currentColor" stroke-width="1.5"/>
  <text x="40" y="54" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">V</text>
  <text x="296" y="210" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">r</text>
  <!-- Solid sphere parabola inside -->
  <path d="M 48 64 Q 98 64 148 102" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="54" y="58" font-size="8" font-weight="bold" fill="#2563EB">1.5 V_s (solid)</text>
  <!-- Shell flat inside -->
  <line x1="48" y1="102" x2="148" y2="102" stroke="#DC2626" stroke-width="2.5"/>
  <text x="98" y="118" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">V_s = kQ/R (shell)</text>
  <!-- Shared outside 1/r -->
  <path d="M 148 102 Q 190 156 286 178" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <line x1="148" y1="102" x2="148" y2="194" stroke="#64748B" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="148" y="209" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">R</text>
  <text x="228" y="146" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">Both V ∝ 1/r</text>
  <text x="172" y="230" text-anchor="middle" font-size="9" fill="#64748B">Inside shell: V const ⇒ E = 0</text>
  <!-- Divider -->
  <line x1="322" y1="36" x2="322" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Concentric Shells & Equipotentials -->
  <text x="480" y="44" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">CONCENTRIC SHELLS (a &lt; b &lt; c)</text>
  <circle cx="430" cy="126" r="24" fill="none" stroke="#DC2626" stroke-width="2"/>
  <circle cx="430" cy="126" r="46" fill="none" stroke="#2563EB" stroke-width="2"/>
  <circle cx="430" cy="126" r="68" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="430" y="130" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">a, q₁</text>
  <text x="430" y="88" text-anchor="middle" font-size="8" font-weight="bold" fill="#2563EB">b, q₂</text>
  <text x="430" y="66" text-anchor="middle" font-size="8" font-weight="bold" fill="#0F9D58">c, q₃</text>
  <!-- Field ray normal -->
  <line x1="498" y1="126" x2="528" y2="126" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arr114)"/>
  <text x="568" y="92" text-anchor="middle" font-size="9" fill="#DC2626">V_A = k(q₁/a+q₂/b+q₃/c)</text>
  <text x="568" y="114" text-anchor="middle" font-size="9" fill="#2563EB">V_B = k((q₁+q₂)/b+q₃/c)</text>
  <text x="568" y="136" text-anchor="middle" font-size="9" fill="#0F9D58">V_C = k(q₁+q₂+q₃)/c</text>
  <text x="480" y="216" text-anchor="middle" font-size="9" fill="#64748B">E ⊥ equipotential shells always</text>
  <text x="480" y="230" text-anchor="middle" font-size="9" fill="#B8860B">n merged drops: V_big = n^(2/3) V_small</text>
</svg>

#### Formulas, Symbols & Conditions

- **Point charge potential & work:** $V = \frac{kq}{r}$, $W_{\text{ext}}(A\to B) = q_0(V_B - V_A)$.
- **Field from potential:** $E_x = -\frac{\partial V}{\partial x}$, $E_y = -\frac{\partial V}{\partial y}$, $E_z = -\frac{\partial V}{\partial z}$.
- **Shell vs Solid sphere:** Shell $V(r \le R) = kQ/R$; Solid $V(0) = \frac{3}{2}kQ/R$.
- **Coalescing $n$ identical drops:** $V_f = n^{2/3}V_i$, $E_f = n^{1/3}E_i$, $U_f = n^{5/3}U_i$, $C_f = n^{1/3}C_i$.
- **Potential energy in external potential:** $U = q_1 V(\vec r_1) + q_2 V(\vec r_2) + \frac{kq_1 q_2}{r_{12}}$.

#### Common Mistakes & Traps

- **Saying $V = 0$ inside a charged shell:** Only **$E$** is zero inside a shell! Potential $V$ stays **constant and non-zero**, equal to $\frac{kQ}{R}$ everywhere inside!
- **Forgetting the sign of charges in $V$ and $U$:** Unlike $|\vec F|$ and $|\vec E|$, potential $V$ and energy $U$ are **algebraic scalars**—always plug in $+$ or $-$!
- **Confusing $W_{\text{ext}}$ and $W_{\text{field}}$:** External agent work to slowly move $+q$ from lower to higher potential is **positive** ($q\Delta V$); electric field work is negative ($-q\Delta V$).
- **Forgetting integration constant $C$ in $V = -\int \vec E \cdot d\vec r$:** Always substitute the given boundary point (like $V(10, 20) = 500\text{ V}$) to solve for $C$ before evaluating $V(0, 0)$!

#### JEE Main Speed Shortcuts

- **Drop coalescence powers of $n$:** Remember the tidy chain: **Radius/C/E $\to n^{1/3}$**, **Potential $V \to n^{2/3}$**, **Energy $U \to n^{5/3}$**!
- **Bringing charge from $\infty$ to corner of polygon:** Simply multiply the incoming charge by the sum of scalar potentials already at that corner: $W = q_{\text{new}}\sum \frac{kq_i}{r_i}$.
- **Equipotential wire trick:** Three infinite wires along $x, y, z$ axes give $V = -2k\lambda\ln(r_x r_y r_z) + C$, so equipotential surfaces are $(x^2+y^2)(y^2+z^2)(z^2+x^2) = \text{const}$!

### Solved Examples (Topic 11.4)

#### Example 1 (Class 10 Foundation — Scalar Potential Superposition)
Charges $+4\mu\text{C}$ and $-2\mu\text{C}$ lie $60\text{ cm}$ apart. Find the electric potential at their midpoint.

- **Solution:**
  1. Each charge sits $r = 0.30\text{ m}$ from midpoint.
  2. $V = \frac{k(4 - 2)\times 10^{-6}}{0.30} = \frac{9\times 10^9 \times 2\times 10^{-6}}{0.30} = 6\times 10^4\text{ V}$.

#### Example 2 (Concept Check — Coalescing 8 Identical Charged Drops)
Eight identical water drops each at potential $10\text{ V}$ merge into a single spherical drop. Find the potential of the merged drop.

- **Solution:**
  1. $V_f = n^{2/3} V_i = 8^{2/3} \times 10 = (2^3)^{2/3} \times 10 = 4 \times 10 = 40\text{ V}$.

#### Example 3 (Intermediate — Potential Difference in Uniform Field)
Two parallel conducting plates $10\text{ cm}$ apart have potential difference $V$. Point $A$ is $3\text{ cm}$ from the lower plate and point $B$ is $7\text{ cm}$ from the lower plate along a field line. Find $V_{BA}$.

- **Solution:**
  1. $E = V / 10\text{ cm}$.
  2. Distance along field line: $\Delta d = 7 - 3 = 4\text{ cm}$.
  3. $|V_{BA}| = E\Delta d = \frac{4}{10}V = \frac{2}{5}V$.

#### Example 4 (JEE Main Level — Potential Energy in an External Field)
Charges $7\mu\text{C}$ at $(-9, 0, 0)\text{ cm}$ and $-2\mu\text{C}$ at $(9, 0, 0)\text{ cm}$ sit in external field $\vec E = \frac{A}{r^2}\hat r$ with $A = 9\times 10^5\text{ N m}^2\text{/C}$ ($V(\infty) = 0$). Find total electrostatic energy.

- **Solution:**
  1. Potential from $\vec E$: $V(r) = -\int_\infty^r \frac{A}{r^2}\,dr = \frac{A}{r}$.
  2. External energies: $q_1 V(0.09) = (7\times 10^{-6})\frac{9\times 10^5}{0.09} = +70\text{ J}$; $q_2 V(0.09) = (-2\times 10^{-6})\frac{9\times 10^5}{0.09} = -20\text{ J}$.
  3. Mutual interaction ($r_{12} = 0.18\text{ m}$): $U_{12} = \frac{9\times 10^9(7\times 10^{-6})(-2\times 10^{-6})}{0.18} = -0.7\text{ J}$.
  4. Total: $U = 70 - 20 - 0.7 = 49.3\text{ J}$.

#### Example 5 (JEE Main Level — Minimum Approach Speed of Two Identical Spheres)
Two identical metallic spheres (radius $R$, mass $m$, charge $Q$) start with centers $4R$ apart and are thrown straight at each other at equal speed $u$. Find the minimum $u$ so they just touch (include gravity!).

- **Solution:**
  1. At closest touch, centers are $2R$ apart and both speeds hit zero.
  2. Initial kinetic energy $= 2 \times \frac{1}{2}mu^2 = mu^2$.
  3. Gain in potential energy $= (kQ^2 - Gm^2)\left(\frac{1}{2R} - \frac{1}{4R}\right) = \frac{kQ^2 - Gm^2}{4R}$.
  4. Equate: $u = \sqrt{\frac{kQ^2}{4mR}\left(1 - \frac{Gm^2}{kQ^2}\right)}$.

### Try These (Topic 11.4)

1. **[Conceptual]** The electric potential at the center of a uniformly charged hollow conducting sphere of radius $R$ and surface potential $V_0$ is:
a) $0$
b) $V_0/2$
c) $V_0$
d) $1.5 V_0$

2. **[Conceptual]** At the center of a uniformly charged **solid** non-conducting sphere, the ratio $V_{\text{center}} / V_{\text{surface}}$ is:
a) $0$
b) $1$
c) $3/2$
d) $2$

3. **[Conceptual]** The work done in moving a charge of $5\text{ C}$ across an equipotential surface of $100\text{ V}$ by a distance of $2\text{ m}$ is:
a) $500\text{ J}$
b) $1000\text{ J}$
c) $200\text{ J}$
d) $0$

4. **[Conceptual]** The potential in a region is $V = 6x - 8y$ volts ($x, y$ in m). The magnitude of electric field is:
a) $2\text{ V/m}$
b) $10\text{ V/m}$
c) $14\text{ V/m}$
d) $48\text{ V/m}$

5. **[Conceptual]** What is the shape of equipotential surfaces surrounding an isolated point charge?
a) Parallel flat planes
b) Coaxial cylinders
c) Concentric spheres centered at the charge
d) Ellipsoids

6. **[Conceptual]** If $27$ identical charged mercury drops each of potential $2\text{ V}$ coalesce into one big drop, the new potential is:
a) $6\text{ V}$
b) $18\text{ V}$
c) $54\text{ V}$
d) $9\text{ V}$

7. **[Conceptual]** A proton is released from rest in a uniform electric field. It naturally accelerates toward:
a) Higher potential
b) Lower potential
c) Along an equipotential surface
d) Opposite to the field

8. **[Conceptual]** Two charges $+q$ and $-q$ are separated by distance $2a$. At the midpoint between them:
a) $E = 0, V = 0$
b) $E \neq 0, V = 0$
c) $E = 0, V \neq 0$
d) $E \neq 0, V \neq 0$

9. **[Conceptual]** Three point charges $+q$ each sit at vertices of an equilateral triangle of side $a$. The total electrostatic potential energy of the system is:
a) $kq^2/a$
b) $2kq^2/a$
c) $3kq^2/a$
d) $3kq^2/(2a)$

10. **[Conceptual]** A uniform field $\vec E = 100\hat i\text{ V/m}$ exists. If $V(0, 0) = 50\text{ V}$, then $V(2, 5)$ (coordinates in metres) is:
a) $+250\text{ V}$
b) $-150\text{ V}$
c) $-450\text{ V}$
d) $+50\text{ V}$

11. **[JEE Main 2026 Jan — 22 January Shift 2]** Three small identical bubbles of water having same charge on each coalesce to form a bigger bubble. The ratio of the potential on one initial bubble to that on the resultant bigger bubble is:
a) $3^{2/3} : 1$
b) $1 : 2^{2/3}$
c) $1 : 3^{2/3}$
d) $1 : 3^{1/3}$

12. **[JEE Main 2026 Jan — 22 January Shift 1]** Electric field in a region is given by $\vec E = Ax\hat i + By\hat j$, where $A = 10\text{ V/m}^2$ and $B = 5\text{ V/m}^2$. If the electric potential at point $(10, 20)$ is $500\text{ V}$, then the electric potential at the origin is:
a) $0\text{ V}$
b) $2000\text{ V}$
c) $500\text{ V}$
d) $1000\text{ V}$

13. **[JEE Main 2026 Jan — 21 January Shift 1]** A point charge of $10^{-8}\text{ C}$ is placed at the origin. The work done in moving a point charge $2\mu\text{C}$ from point $A(4, 4, 2)\text{ m}$ to $B(2, 2, 1)\text{ m}$ is ($k = 9\times 10^9$ SI):
a) $45\times 10^{-6}\text{ J}$
b) $15\times 10^{-6}\text{ J}$
c) $0$
d) $30\times 10^{-6}\text{ J}$

14. **[JEE Main 2026 Jan — 28 January Shift 1]** Two point charges of $1\text{ nC}$ and $2\text{ nC}$ are placed at two corners of an equilateral triangle of side $3\text{ cm}$. The work done in bringing a charge of $3\text{ nC}$ from infinity to the third corner is ($k = 9\times 10^9$ SI):
a) $27\mu\text{J}$
b) $5.4\mu\text{J}$
c) $2.7\mu\text{J}$
d) $3.3\mu\text{J}$

15. **[JEE Main 2026 Jan — 24 January Shift 1]** Three concentric conducting spherical shells $A, B, C$ of radii $a < b < c$ carry charges $q_1, q_2, q_3$, respectively. The potentials $(V_A, V_B, V_C)$ are:
a) $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1+q_2+q_3}{a}\right)$, $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1+q_2+q_3}{b}\right)$, $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1+q_2+q_3}{c}\right)$
b) $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1}{a}+\frac{q_2}{b}+\frac{q_3}{c}\right)$, $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1+q_2+q_3}{b}\right)$, $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1+q_2+q_3}{c}\right)$
c) $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1}{a}+\frac{q_2}{b}+\frac{q_3}{c}\right)$, $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1+q_2}{b}+\frac{q_3}{c}\right)$, $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1+q_2+q_3}{c}\right)$
d) $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1+q_2+q_3}{a}\right)$, $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1+q_2}{b}+\frac{q_3}{c}\right)$, $\frac{1}{4\pi\epsilon_0}\!\left(\frac{q_1}{a}+\frac{q_2}{b}+\frac{q_3}{c}\right)$

### Answer Key (Topic 11.4)

1. c
2. c
3. d
4. b
5. c
6. b
7. b
8. b
9. c
10. b
11. c
12. b
13. d
14. c
15. c

### Step-by-Step Solutions (Topic 11.4)

1. **c:** Potential is uniform everywhere inside a hollow conducting shell and equals $V_0$.
2. **c:** Solid sphere has $V(0) = \frac{3kQ}{2R} = \frac{3}{2}V_{\text{surf}}$.
3. **d:** $\Delta V = 0$ on an equipotential surface, so $W = q\Delta V = 0$.
4. **b:** $\vec E = -\nabla V = -6\hat i + 8\hat j$, so $|\vec E| = \sqrt{36 + 64} = 10\text{ V/m}$.
5. **c:** $V = kq/r$ depends only on distance $r$, so equipotentials are concentric spheres.
6. **b:** $V_f = n^{2/3}V_i = 27^{2/3}(2) = 9 \times 2 = 18\text{ V}$.
7. **b:** Positive charges experience force along $\vec E$, which points downhill toward lower potential.
8. **b:** Scalars cancel ($V = kq/a - kq/a = 0$), while fields point the same way (toward $-q$) and add ($E = 2kq/a^2 \neq 0$).
9. **c:** Three pairs, each contributing $kq^2/a$, giving $3kq^2/a$.
10. **b:** $V(x, y) = -100x + C$; $C = 50\text{ V}$. At $(2, 5)$: $V = -200 + 50 = -150\text{ V}$.
11. **c:** $V_f = 3^{2/3} V_i \implies V_i : V_f = 1 : 3^{2/3}$.
12. **b:** $\partial V/\partial x = -10x$, $\partial V/\partial y = -5y \implies V = -5x^2 - 2.5y^2 + C$. At $(10, 20)$: $500 = -500 - 1000 + C \implies C = 2000\text{ V} = V(0, 0)$.
13. **d:** $r_A = \sqrt{16+16+4} = 6\text{ m}$; $r_B = \sqrt{4+4+1} = 3\text{ m}$. $W = (2\times 10^{-6})(9\times 10^9)(10^{-8})\left(\frac{1}{3} - \frac{1}{6}\right) = 18\times 10^{-5}\times \frac{1}{6} = 30\times 10^{-6}\text{ J}$.
14. **c:** Both source charges sit $0.03\text{ m}$ away: $V = \frac{9\times 10^9(1 + 2)\times 10^{-9}}{0.03} = 900\text{ V}$. Work $W = (3\times 10^{-9})(900) = 2.7\mu\text{J}$.
15. **c:** $A$ lies inside $B, C$: $k(q_1/a + q_2/b + q_3/c)$. $B$ lies outside $A$ and inside $C$: $k((q_1+q_2)/b + q_3/c)$. $C$ lies outside both: $k(q_1+q_2+q_3)/c$.

---

## Topic 11.5: Capacitors, Dielectrics, Energy & Charge Sharing

### Full Detailed Explanation

#### Everyday Intuition

A **capacitor** is a tiny electrical "water tank" that stores charge and electric field energy between two parallel metal plates separated by an insulating gap. Slide a sheet of plastic, glass, or mica (**dielectric**) into that gap: the insulator's internal dipoles align backward against the plate field, reducing voltage for the same charge—so the capacitor can pack **$K$ times more charge** into the exact same space!

#### Step-by-Step Concept Mechanism

1. **Capacitance & Parallel Plate Formula:**
   $$C = \frac{Q}{V} \quad (\text{Unit: farad, } 1\text{ F} = 1\text{ C/V}), \qquad C_{\text{parallel}} = \frac{K\epsilon_0 A}{d}$$
   - Isolated conducting sphere of radius $R$: $C = 4\pi\epsilon_0 R$.
   - Notice $C$ depends **purely on geometry and dielectric $K$**, never on $Q$ or $V$!

2. **Series & Parallel Combinations (Opposite of Resistors!):**
   - **Parallel** (same voltage $V$, charges add): $C_{\text{eq}} = C_1 + C_2 + \dots$
   - **Series** (same charge $Q$, voltages add): $\frac{1}{C_{\text{eq}}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots \implies C_{\text{eq}} < C_{\min}$ always!
   - **In a DC circuit at steady state:** A fully charged capacitor acts as an **open switch** (zero DC current through its branch!). At $t = 0$ (uncharged, switch just closed), it acts as a **short wire** ($V_C = 0$, max charging current).

3. **Inserting a Dielectric Slab of Thickness $t$ and Constant $K$:**
   - Effective air gap shrinks from $d$ to $d_{\text{eff}} = d - t + \frac{t}{K}$:
     $$C_{\text{new}} = \frac{\epsilon_0 A}{d - t + t/K}$$
   - **Bound (induced) charge** on one face of a slab fully filling the gap: $q_{\text{ind}} = Q\left(1 - \frac{1}{K}\right)$.
   - **Split-plate arrangements:**
     - **Divided along thickness** (same area $A$, thicknesses $d_1, d_2$): **Series!**
     - **Divided along area** (same gap $d$, areas $A_1, A_2$): **Parallel!**

4. **Battery Connected vs Battery Disconnected (Guaranteed Trap!):**
   Insert dielectric $K$ filling the entire gap of original capacitance $C_0$, charge $Q_0$, voltage $V_0$, field $E_0$, energy $U_0$:
   - **Battery CONNECTED ($V = V_0 = \text{const}$):**
     - $C = KC_0$, $Q = KQ_0$ ($\Delta Q = (K-1)C_0 V_0$), $E = E_0$ (unchanged!), $U = KU_0$ (energy **increases**, $\Delta U = \frac{1}{2}(K-1)C_0 V_0^2$!).
   - **Battery DISCONNECTED ($Q = Q_0 = \text{const}$):**
     - $C = KC_0$, $V = V_0/K$, $E = E_0/K$, $U = U_0/K$ (energy **decreases** because the slab gets pulled in, doing positive mechanical work!).

5. **Energy Stored, Energy Density & Charge Sharing:**
   - Stored energy: $U = \frac{1}{2}CV^2 = \frac{Q^2}{2C} = \frac{1}{2}QV$.
   - Energy density in electric field: $u_E = \frac{U}{Ad} = \frac{1}{2}\epsilon_0 E^2$ (in vacuum; $\frac{1}{2}K\epsilon_0 E^2$ in dielectric).
   - **Charge redistribution** (joining charged $C_1$ at $V_1$ with $C_2$ at $V_2$ in parallel):
     - Common potential: $V_{\text{common}} = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$ (algebraic sum if plates swapped!).
     - Final charges: $q_1' = C_1 V_{\text{common}}$, $q_2' = C_2 V_{\text{common}}$ (split in ratio $C_1 : C_2$!).
     - **Energy lost as heat/spark:** $\Delta U_{\text{loss}} = \frac{1}{2}\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$.
   - **Displacement current:** Inside a charging capacitor gap, $I_d = \epsilon_0\frac{d\Phi_E}{dt} = C\frac{dV}{dt}$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Dielectric Slab Configurations &amp; Capacitor Split Rules</text>
  <!-- Panel 1: Partial Dielectric Slab -->
  <text x="108" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">PARTIAL SLAB (t, K)</text>
  <line x1="48" y1="68" x2="168" y2="68" stroke="currentColor" stroke-width="3.5"/>
  <line x1="48" y1="162" x2="168" y2="162" stroke="currentColor" stroke-width="3.5"/>
  <rect x="48" y="102" width="120" height="36" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.6"/>
  <text x="108" y="124" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Dielectric K (t)</text>
  <text x="178" y="88" font-size="9" fill="#64748B">air</text>
  <text x="178" y="152" font-size="9" fill="#64748B">air</text>
  <text x="34" y="118" text-anchor="end" font-size="10" fill="currentColor">d</text>
  <text x="108" y="186" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">C = ε₀A / (d - t + t/K)</text>
  <text x="108" y="204" text-anchor="middle" font-size="8" fill="#64748B">q_ind = Q(1 - 1/K)</text>
  <text x="108" y="222" text-anchor="middle" font-size="8" fill="#DC2626">U_dens = ½ε₀E²</text>
  <!-- Divider 1 -->
  <line x1="216" y1="36" x2="216" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Panel 2: Side-by-side (Parallel) -->
  <text x="322" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">AREA SPLIT (PARALLEL)</text>
  <line x1="258" y1="74" x2="386" y2="74" stroke="currentColor" stroke-width="3.5"/>
  <line x1="258" y1="156" x2="386" y2="156" stroke="currentColor" stroke-width="3.5"/>
  <rect x="258" y="76" width="64" height="78" fill="#0F9D58" fill-opacity="0.2" stroke="#0F9D58" stroke-width="1.4"/>
  <rect x="322" y="76" width="64" height="78" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.4"/>
  <text x="290" y="118" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">K₁</text>
  <text x="354" y="118" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">K₂</text>
  <text x="322" y="182" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">Same V ⇒ C₁ + C₂</text>
  <text x="322" y="200" text-anchor="middle" font-size="9" fill="currentColor">C_p = (K₁+K₂)C₀ / 2</text>
  <text x="322" y="220" text-anchor="middle" font-size="8" fill="#64748B">(Arithmetic mean × C₀)</text>
  <!-- Divider 2 -->
  <line x1="428" y1="36" x2="428" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Panel 3: Stacked (Series) -->
  <text x="534" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">GAP SPLIT (SERIES)</text>
  <line x1="470" y1="74" x2="598" y2="74" stroke="currentColor" stroke-width="3.5"/>
  <line x1="470" y1="156" x2="598" y2="156" stroke="currentColor" stroke-width="3.5"/>
  <rect x="470" y="76" width="128" height="39" fill="#2563EB" fill-opacity="0.2" stroke="#2563EB" stroke-width="1.4"/>
  <rect x="470" y="115" width="128" height="39" fill="#B8860B" fill-opacity="0.2" stroke="#B8860B" stroke-width="1.4"/>
  <text x="534" y="100" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">K₁ (d/2)</text>
  <text x="534" y="139" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">K₂ (d/2)</text>
  <text x="534" y="182" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">Same Q ⇒ Series</text>
  <text x="534" y="200" text-anchor="middle" font-size="9" fill="currentColor">C_s = 2K₁K₂C₀ / (K₁+K₂)</text>
  <text x="534" y="220" text-anchor="middle" font-size="8" fill="#64748B">(Harmonic mean × C₀)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Parallel plate capacitor:** $C = \frac{K\epsilon_0 A}{d}$, partial slab $C = \frac{\epsilon_0 A}{d - t + t/K}$.
- **Series / Parallel:** $\frac{1}{C_s} = \sum \frac{1}{C_i}$; $C_p = \sum C_i$.
- **Energy & density:** $U = \frac{1}{2}CV^2 = \frac{Q^2}{2C} = \frac{1}{2}\epsilon_0 E^2 (Ad)$; $u_E = \frac{1}{2}\epsilon_0 E^2$.
- **Induced charge:** $q_{\text{ind}} = Q\left(1 - \frac{1}{K}\right)$.
- **Charge sharing:** $V_f = \frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$; $\Delta U_{\text{loss}} = \frac{1}{2}\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$.
- **Displacement current:** $I_d = C\frac{dV}{dt}$.

#### Common Mistakes & Traps

- **Confusing battery-connected vs disconnected:** Battery connected keeps $V$ fixed (energy **rises** to $KU_0$); battery disconnected keeps $Q$ fixed (energy **falls** to $U_0/K$).
- **Saying dielectrics prevent *all* charge displacement:** Wrong! Dielectrics block *free* conduction charge flow, NOT tiny local polarization (bound charge displacement)!
- **Swapping AM and HM for half-filled dielectrics:** Equal area split (side by side) is parallel $\implies$ **AM** $\frac{K_1 + K_2}{2}C_0$. Equal gap split (stacked) is series $\implies$ **HM** $\frac{2K_1 K_2}{K_1 + K_2}C_0$. Always AM $\ge$ HM!
- **Forgetting to double-check $C_1$ vs $C_2$ in charge sharing:** Charge splits *directly* proportional to capacitance ($q_1/q_2 = C_1/C_2$), NOT inversely!

#### JEE Main Speed Shortcuts

- **Half-filled AM/HM ratio:** $\frac{C_{\text{series}}}{C_{\text{parallel}}} = \frac{4 K_1 K_2}{(K_1 + K_2)^2}$ immediately!
- **Charging slab battery-connected check:** Inserting a dielectric of thickness $t$ into gap $d$ multiplies $C$ and $Q$ by $\frac{d}{d - t + t/K}$.
- **Fast $\epsilon_0$ value:** $8.85\times 10^{-12}\text{ F/m}$; notice $8.85 / 1.77 = 5$ exact! (Watch for $1.77\text{ mm}$ or $8.85\text{ mm}$ in JEE Main papers!)

### Solved Examples (Topic 11.5)

#### Example 1 (Class 10 Foundation — Series & Parallel Energy)
Two capacitors $3\mu\text{F}$ and $6\mu\text{F}$ are connected across $10\text{ V}$. Find equivalent capacitance and energy stored in (a) parallel, (b) series.

- **Solution:**
  1. Parallel: $C_p = 3 + 6 = 9\mu\text{F}$; $U_p = \frac{1}{2}(9\times 10^{-6})(10^2) = 450\mu\text{J}$.
  2. Series: $C_s = \frac{3\times 6}{3+6} = 2\mu\text{F}$; $U_s = \frac{1}{2}(2\times 10^{-6})(10^2) = 100\mu\text{J}$.

#### Example 2 (Concept Check — Induced Charge Gives $K$)
A parallel plate capacitor carries $5\mu\text{C}$. Inserting a dielectric slab almost filling the gap induces $4\mu\text{C}$ on one slab face. Find $K$.

- **Solution:**
  1. $q_{\text{ind}} = Q\left(1 - \frac{1}{K}\right) \implies 4 = 5\left(1 - \frac{1}{K}\right)$.
  2. $1 - \frac{1}{K} = \frac{4}{5} \implies \frac{1}{K} = \frac{1}{5} \implies K = 5$.

#### Example 3 (Intermediate — Slab Inserted With Battery Disconnected)
A $10\mu\text{F}$ capacitor is charged to $100\text{ V}$, disconnected from the battery, and then completely filled with a dielectric of $K = 4$. Find the new voltage and energy lost.

- **Solution:**
  1. Initial energy: $U_0 = \frac{1}{2}(10\times 10^{-6})(100)^2 = 0.05\text{ J}$.
  2. Disconnected $\implies Q$ fixed: $V' = \frac{100}{4} = 25\text{ V}$, $U' = \frac{U_0}{4} = 0.0125\text{ J}$.
  3. Energy lost $= 0.05 - 0.0125 = 0.0375\text{ J}$.

#### Example 4 (JEE Main Level — Charge Sharing & Final Charges)
A $6\mu\text{F}$ capacitor charged to $5\text{ V}$ is disconnected and wired across an uncharged $12\mu\text{F}$ capacitor. Find the final charges on both and the energy lost.

- **Solution:**
  1. Total charge: $Q = 6\times 5 = 30\mu\text{C}$.
  2. Common voltage: $V_f = \frac{30}{6 + 12} = \frac{5}{3}\text{ V}$.
  3. Final charges: $q_1 = 6\times \frac{5}{3} = 10\mu\text{C}$; $q_2 = 12\times \frac{5}{3} = 20\mu\text{C}$.
  4. Energy loss: $\Delta U = \frac{1}{2}\frac{6\times 12}{6+12}\times 10^{-6}\times 5^2 = 50\mu\text{J}$.

#### Example 5 (JEE Main Level — Partial Dielectric Ratio)
A parallel-plate capacitor has gap $5\text{ mm}$ and stays wired to a battery. Sliding in a $2\text{ mm}$ mica slab pulls $25\%$ extra charge from the battery. Find $K_{\text{mica}}$.

- **Solution:**
  1. $V = \text{const} \implies \frac{Q_2}{Q_1} = \frac{C_2}{C_1} = \frac{d}{d - t + t/K}$.
  2. $1.25 = \frac{5}{3 + 2/K} \implies 3 + \frac{2}{K} = \frac{5}{1.25} = 4 \implies \frac{2}{K} = 1 \implies K = 2$.

### Try These (Topic 11.5)

1. **[Conceptual]** The SI unit of capacitance (farad) equals:
a) $\text{J/C}$
b) $\text{C/V}$
c) $\text{V/C}$
d) $\text{N/C}$

2. **[Conceptual]** Three capacitors $6\mu\text{F}$ each are connected in series. Their equivalent capacitance is:
a) $18\mu\text{F}$
b) $6\mu\text{F}$
c) $3\mu\text{F}$
d) $2\mu\text{F}$

3. **[Conceptual]** A capacitor stays connected to a battery while a dielectric slab ($K = 3$) completely fills the gap. Its stored energy becomes:
a) $U_0/3$
b) $U_0$
c) $3U_0$
d) $9U_0$

4. **[Conceptual]** If a capacitor is disconnected from its battery and then filled with dielectric $K = 4$, the electric field between its plates becomes:
a) $4E_0$
b) $E_0$
c) $E_0/4$
d) $E_0/16$

5. **[Conceptual]** At steady state in a DC circuit, a branch containing an ideal capacitor behaves as:
a) A zero-resistance short wire
b) An open circuit (zero current)
c) A resistor of resistance $C$
d) A battery of EMF $Q$

6. **[Conceptual]** Electrostatic energy density in vacuum where electric field is $E$ equals:
a) $\epsilon_0 E^2$
b) $\frac{1}{2}\epsilon_0 E^2$
c) $\frac{1}{2}\epsilon_0 E$
d) $\frac{E^2}{2\epsilon_0}$

7. **[Conceptual]** A capacitor of $C_0$ is filled half-and-half along its **plate area** with dielectrics $K_1 = 2$ and $K_2 = 6$ (same gap $d$). The new capacitance is:
a) $3C_0$
b) $4C_0$
c) $8C_0$
d) $1.5C_0$

8. **[Conceptual]** When two identical capacitors ($C$ each), one charged to $V$ and the other uncharged, are connected in parallel, the fraction of initial energy lost as heat is:
a) $0$
b) $1/4$
c) $1/2$
d) $3/4$

9. **[Conceptual]** An isolated metallic conducting sphere of radius $9\text{ cm}$ in air has capacitance:
a) $1\text{ pF}$
b) $10\text{ pF}$
c) $100\text{ pF}$
d) $9\text{ pF}$

10. **[Conceptual]** A capacitor has $C = 5\mu\text{F}$ and voltage rises at $20\text{ V/s}$. The displacement current between its plates is:
a) $0.1\text{ mA}$
b) $1\text{ mA}$
c) $4\text{ mA}$
d) $100\text{ mA}$

11. **[JEE Main 2026 Jan — 28 January Shift 2]** Identify the correct statements: (A) Effective capacitance of a series combination is always smaller than the smallest capacitance in the combination. (B) When a dielectric is placed between charged plates, displacement of bound charges cannot occur due to insulation. (C) Increasing plate area or decreasing dielectric thickness increases capacitance. (D) For a point charge, concentric spherical shells centered at the charge are equipotential surfaces. Choose the correct option:
a) B and D Only
b) A, B and C Only
c) C and D Only
d) A, C and D Only

12. **[JEE Main 2026 Jan — 22 January Shift 2]** A capacitor $P$ ($10\mu\text{F}$) is charged to $6.0\text{ V}$ and disconnected from the battery, then connected across an uncharged capacitor $Q$ ($20\mu\text{F}$). The equilibrium charge on $Q$ is $\alpha \times 10^{-5}\text{ C}$. The value of $\alpha$ is:
a) $2$
b) $3$
c) $4$
d) $6$

13. **[JEE Main 2026 Jan — 23 January Shift 2]** A parallel plate capacitor with plate separation $5\text{ mm}$ is charged by a battery. Introducing a $2\text{ mm}$ mica sheet while keeping the battery connected causes it to draw $25\%$ more charge. The dielectric constant of mica is:
a) $1.0$
b) $2.5$
c) $2.0$
d) $1.5$

14. **[JEE Main 2026 Jan — 21 January Shift 1]** A parallel plate capacitor has capacitance $C$ in vacuum. A sheet of thickness $d/3$ and relative permittivity $K$ is inserted between the plates. The new capacitance is:
a) $\frac{4KC}{3K - 1}$
b) $\frac{3CK^2}{(2K + 1)^2}$
c) $\frac{3KC}{2K + 1}$
d) $\frac{CK}{2 + K}$

15. **[JEE Main 2025 Apr]** Using a battery, a $100\text{ pF}$ capacitor is charged to $60\text{ V}$ and then the battery is removed. A second uncharged capacitor is connected across it in parallel. If the final voltage is $20\text{ V}$, the capacitance of the second capacitor (in pF) is:
a) $600$
b) $200$
c) $400$
d) $100$

### Answer Key (Topic 11.5)

1. b
2. d
3. c
4. c
5. b
6. b
7. b
8. c
9. b
10. a
11. d
12. c
13. c
14. c
15. b

### Step-by-Step Solutions (Topic 11.5)

1. **b:** $C = Q/V \implies \text{C/V} = \text{farad}$.
2. **d:** Series of three equal capacitors: $C_s = C/3 = 6/3 = 2\mu\text{F}$.
3. **c:** Battery stays connected so $V = V_0$ fixed; $U = \frac{1}{2}(KC_0)V_0^2 = 3U_0$.
4. **c:** Charge stays fixed; polarization cuts internal field to $E_0/K = E_0/4$.
5. **b:** Once $V_C$ matches branch voltage, current stops ($I = 0$, open switch).
6. **b:** $u_E = \frac{\frac{1}{2}CV^2}{Ad} = \frac{1}{2}\epsilon_0(V/d)^2 = \frac{1}{2}\epsilon_0 E^2$.
7. **b:** Area split = parallel combination: $C = \frac{K_1 + K_2}{2}C_0 = \frac{2+6}{2}C_0 = 4C_0$.
8. **c:** $U_i = \frac{1}{2}CV^2$; common $V_f = V/2 \implies U_f = \frac{1}{2}(2C)(V/2)^2 = \frac{1}{4}CV^2 = U_i/2$. Loss $= 1/2$.
9. **b:** $C = 4\pi\epsilon_0 R = \frac{0.09}{9\times 10^9} = 10^{-11}\text{ F} = 10\text{ pF}$.
10. **a:** $I_d = C\frac{dV}{dt} = (5\times 10^{-6})(20) = 10^{-4}\text{ A} = 0.1\text{ mA}$.
11. **d:** (B) is false because dielectrics *do* undergo bound-charge polarization displacement. Statements A, C, and D are all true.
12. **c:** $Q_{\text{total}} = 10\mu\text{F}\times 6\text{ V} = 60\mu\text{C}$. Common $V_f = \frac{60}{10 + 20} = 2\text{ V}$. Charge on $Q$: $20\times 2 = 40\mu\text{C} = 4\times 10^{-5}\text{ C} \implies \alpha = 4$.
13. **c:** $\frac{5}{3 + 2/K} = 1.25 \implies 3 + \frac{2}{K} = 4 \implies K = 2.0$.
14. **c:** $d_{\text{eff}} = \frac{2d}{3} + \frac{d}{3K} = \frac{d(2K + 1)}{3K}$. Hence $C_{\text{new}} = \frac{\epsilon_0 A}{d_{\text{eff}}} = \frac{3KC}{2K + 1}$.
15. **b:** Charge conserved: $100\times 60 = (100 + C)\times 20 \implies 300 = 100 + C \implies C = 200\text{ pF}$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 21 January Shift 2]** Consider two identical metallic spheres of radius $R$ each having charge $Q$ and mass $m$, centers initially separated by $4R$. Both are given initial speed $u$ toward each other. Assuming $kQ^2 > Gm^2$, the minimum speed $u$ so they just touch is:
a) $\sqrt{\frac{kQ^2}{2mR}\left(1 - \frac{Gm^2}{kQ^2}\right)}$
b) $\sqrt{\frac{kQ^2}{4mR}\left(1 - \frac{Gm^2}{kQ^2}\right)}$
c) $\sqrt{\frac{kQ^2}{2mR}\left(1 - \frac{Gm^2}{2kQ^2}\right)}$
d) $\sqrt{\frac{kQ^2}{4mR}\left(1 + \frac{Gm^2}{kQ^2}\right)}$

2. **[JEE Main 2026 Jan — 22 January Shift 2]** Five positive charges each having charge $q$ are placed at the vertices of a regular pentagon of circumradius $r$. The electric potential $V$ and electric field $\vec E$ at the center $O$ are:
a) $V = \frac{5q}{4\pi\epsilon_0 r}$, $\vec E = \frac{5\sqrt{3}q}{8\pi\epsilon_0 r^2}\hat r$
b) $V = \frac{5q}{4\pi\epsilon_0 r}$, $\vec E = \vec 0$
c) $V = 0$, $\vec E = \vec 0$
d) $V = \frac{5q}{4\pi\epsilon_0 r}$, $\vec E = \frac{5q}{4\pi\epsilon_0 r^2}\hat r$

3. **[JEE Main 2026 Jan — 23 January Shift 2]** Two charges $7\mu\text{C}$ and $-2\mu\text{C}$ are placed at $(-9, 0, 0)\text{ cm}$ and $(9, 0, 0)\text{ cm}$ in an external field $\vec E = \frac{A}{r^2}\hat r$ ($A = 9\times 10^5\text{ N m}^2\text{/C}$, $V(\infty) = 0$). The electrostatic energy of the configuration is:
a) $49.3\text{ J}$
b) $-90.7\text{ J}$
c) $24.3\text{ J}$
d) $1.4\text{ J}$

4. **[JEE Main 2026 Jan — 24 January Shift 1]** The electrostatic potential in a charged spherical region varies as $V = ar^3 + b$. The total charge in the sphere of unit radius is $\alpha\pi a\epsilon_0$. The value of $\alpha$ is:
a) $-9$
b) $-12$
c) $-8$
d) $-6$

5. **[JEE Main 2025 Apr]** A parallel plate capacitor has charge $5\times 10^{-6}\text{ C}$. A dielectric slab almost fills the space between the plates. If the induced charge on one face of the slab is $4\times 10^{-6}\text{ C}$, the dielectric constant of the slab is:
a) $2$
b) $3$
c) $4$
d) $5$

6. **[JEE Main 2025 Apr]** The electrostatic potential on the surface of a uniformly charged spherical shell of radius $R = 10\text{ cm}$ is $120\text{ V}$. The potential at the centre, at $r = 5\text{ cm}$, and at $r = 15\text{ cm}$ from the centre, respectively, are:
a) $120\text{ V}, 120\text{ V}, 80\text{ V}$
b) $40\text{ V}, 40\text{ V}, 80\text{ V}$
c) $0\text{ V}, 0\text{ V}, 80\text{ V}$
d) $0\text{ V}, 120\text{ V}, 40\text{ V}$

7. **[JEE Main 2025 Apr]** Assertion (A): Net dipole moment of a polar linear isotropic dielectric substance is not zero even in the absence of an external electric field. Reason (R): In the absence of an external electric field, the different permanent dipoles of a polar dielectric are oriented in random directions. Choose the correct option:
a) (A) is correct but (R) is not correct
b) Both (A) and (R) are correct but (R) is not the correct explanation of (A)
c) Both (A) and (R) are correct and (R) is the correct explanation of (A)
d) (A) is not correct but (R) is correct

8. **[JEE Main 2025 Apr]** Two infinitely large plane parallel conducting plates are uniformly charged with surface charge densities $+\sigma$ and $-2\sigma$. The magnitude of force on a point charge $+q$ placed at the midpoint between them is:
a) $\sigma q/(4\epsilon_0)$
b) $3\sigma q/(2\epsilon_0)$
c) $3\sigma q/(4\epsilon_0)$
d) $\sigma q/(2\epsilon_0)$

9. **[JEE Main 2025 Apr]** A uniformly charged circular loop has radius $a\sqrt{2}$ and lies in the $xy$-plane centered at the origin. The position along the positive $z$-axis where the electric field is maximum is:
a) $a/\sqrt{2}$
b) $a\sqrt{2}$
c) $a$
d) $0$

10. **[JEE Main 2025 Apr]** Assertion (A): Work done in moving a test charge between two points inside a uniformly charged spherical shell is zero, no matter which path is chosen. Reason (R): Electrostatic potential inside a uniformly charged spherical shell is constant and equal to that on the surface. Choose the correct option:
a) (A) is true but (R) is false
b) Both (A) and (R) are true and (R) is the correct explanation of (A)
c) (A) is false but (R) is true
d) Both (A) and (R) are true but (R) is NOT the correct explanation of (A)

11. **[JEE Main 2025 Jan]** A parallel-plate capacitor of capacitance $40\mu\text{F}$ is connected to a $100\text{ V}$ power supply. Now the space between the plates is filled with dielectric $K = 2$. The extra charge drawn and change in electrostatic energy, respectively, are:
a) $4\text{ mC}$ and $0.2\text{ J}$
b) $8\text{ mC}$ and $2.0\text{ J}$
c) $2\text{ mC}$ and $0.4\text{ J}$
d) $2\text{ mC}$ and $0.2\text{ J}$

12. **[JEE Main 2025 Jan]** A parallel plate capacitor has plate area $A$ and separation $d$. If $E$ is the uniform electric field between the plates, the electrostatic energy stored in the capacitor is:
a) $\epsilon_0 E^2 Ad$
b) $\frac{1}{2}\epsilon_0 E^2 Ad$
c) $\frac{1}{4}\epsilon_0 E^2 Ad$
d) $\frac{3}{2}\epsilon_0 E^2 Ad$

13. **[JEE Main 2025 Jan]** A parallel plate capacitor of capacitance $1\mu\text{F}$ is charged to $20\text{ V}$. The distance between plates is $1\mu\text{m}$. The energy density between the plates is:
a) $2\times 10^{-4}\text{ J/m}^3$
b) $1.8\times 10^5\text{ J/m}^3$
c) $1.8\times 10^3\text{ J/m}^3$
d) $2\times 10^2\text{ J/m}^3$

14. **[JEE Main 2025 Jan]** A parallel plate capacitor has plates $l = 3\text{ cm}, b = 1\text{ cm}, d = 3\mu\text{m}$. Which configurations increase its capacitance by a factor of $10$? (A) $l=30\text{ cm}, b=1\text{ cm}, d=1\mu\text{m}$. (B) $l=3\text{ cm}, b=1\text{ cm}, d=30\mu\text{m}$. (C) $l=6\text{ cm}, b=5\text{ cm}, d=3\mu\text{m}$. (D) $l=1\text{ cm}, b=1\text{ cm}, d=10\mu\text{m}$. (E) $l=5\text{ cm}, b=2\text{ cm}, d=1\mu\text{m}$.
a) A only
b) C only
c) B and D only
d) C and E only

15. **[JEE Main 2025 Jan]** A time-varying potential difference across a $2.5\mu\text{F}$ vacuum parallel-plate capacitor produces an instantaneous displacement current of $0.25\text{ mA}$. The magnitude of $dV/dt$ is:
a) $10\text{ V/s}$
b) $50\text{ V/s}$
c) $100\text{ V/s}$
d) $250\text{ V/s}$

16. **[JEE Main 2025 Jan]** A capacitor $C_1 = 6\mu\text{F}$ is charged to $5\text{ V}$, disconnected, and connected to an uncharged capacitor $C_2 = 12\mu\text{F}$. At equilibrium, the charges $(q_1, q_2)$ on $(C_1, C_2)$ are:
a) $q_1 = 10\mu\text{C}, q_2 = 20\mu\text{C}$
b) $q_1 = 30\mu\text{C}, q_2 = 15\mu\text{C}$
c) $q_1 = 20\mu\text{C}, q_2 = 10\mu\text{C}$
d) $q_1 = 15\mu\text{C}, q_2 = 30\mu\text{C}$

17. **[JEE Main 2025 Jan]** For a short dipole at origin along $x$-axis, the potential and field at axial point $A(r, 0)$ are $V_0$ and $E_0$. At equatorial point $B(0, 2r)$, the potential and field magnitude are:
a) $V_0/2$ and $E_0/16$
b) Zero and $E_0/16$
c) Zero and $E_0/8$
d) $V_0$ and $E_0/16$

18. **[JEE Main 2025 Jan]** An electron enters symmetrically between two oppositely charged plates each of length $10\text{ cm}$ and emerges with horizontal velocity $10^6\text{ m/s}$. If $E = 9.1\text{ V/cm}$, the vertical velocity on exit is ($m_e = 9.1\times 10^{-31}\text{ kg}, e = 1.6\times 10^{-19}\text{ C}$):
a) $0$
b) $1\times 10^6\text{ m/s}$
c) $16\times 10^6\text{ m/s}$
d) $16\times 10^4\text{ m/s}$

19. **[JEE Main 2025 Jan]** Match List-I with List-II: (A) Field inside uniformly charged spherical shell ($\sigma, R$); (B) Field from infinite plane sheet ($\sigma$); (C) Field outside spherical shell ($r > R$); (D) Field between two oppositely charged infinite sheets ($\pm\sigma$). List-II: (I) $\sigma/\epsilon_0$, (II) $\sigma/(2\epsilon_0)$, (III) $0$, (IV) $\sigma R^2/(\epsilon_0 r^2)$.
a) (A)-(III), (B)-(II), (C)-(IV), (D)-(I)
b) (A)-(IV), (B)-(II), (C)-(III), (D)-(I)
c) (A)-(II), (B)-(I), (C)-(IV), (D)-(III)
d) (A)-(IV), (B)-(I), (C)-(III), (D)-(II)

20. **[JEE Main 2025 Jan]** Two charges $7\mu\text{C}$ and $-4\mu\text{C}$ are placed at $(-7\text{ cm}, 0, 0)$ and $(7\text{ cm}, 0, 0)$, respectively. The electrostatic potential energy of the pair is ($\epsilon_0 = 8.85\times 10^{-12}$ SI):
a) $-1.8\text{ J}$
b) $-2.0\text{ J}$
c) $-1.5\text{ J}$
d) $-1.2\text{ J}$

21. **[Practice]** Two point charges $+4\mu\text{C}$ and $+9\mu\text{C}$ are fixed $50\text{ cm}$ apart. The electric field vanishes at what distance from the $+4\mu\text{C}$ charge?
a) $10\text{ cm}$
b) $20\text{ cm}$
c) $25\text{ cm}$
d) $30\text{ cm}$

22. **[Practice]** The number of excess electrons required to give a conducting body a charge of $-1.6\text{ nC}$ is:
a) $10^9$
b) $10^{10}$
c) $10^{11}$
d) $10^{12}$

23. **[Practice]** A short dipole of moment $p$ is placed at angle $60^\circ$ with a uniform electric field $E$. The ratio of torque magnitude to $|U|$ is:
a) $\sqrt{3}$
b) $1/\sqrt{3}$
c) $1$
d) $2$

24. **[Practice]** A cube encloses an electric dipole of charges $\pm 5\mu\text{C}$ separated by $2\text{ mm}$. The net electric flux out of the cube is:
a) $5\mu\text{C}/\epsilon_0$
b) $10\mu\text{C}/\epsilon_0$
c) Zero
d) $-5\mu\text{C}/\epsilon_0$

25. **[Practice]** A uniformly charged solid sphere has potential $V_0$ at its surface. What is the potential at its center?
a) $0$
b) $V_0$
c) $1.5 V_0$
d) $2 V_0$

26. **[Practice]** Two capacitors $C_1 = 2\mu\text{F}$ ($100\text{ V}$) and $C_2 = 3\mu\text{F}$ (uncharged) are connected in parallel. The energy lost as heat is:
a) $4\text{ mJ}$
b) $6\text{ mJ}$
c) $10\text{ mJ}$
d) $15\text{ mJ}$

27. **[Practice]** A capacitor is filled equally along its **gap thickness** ($d/2$ each) with dielectrics $K_1 = 2$ and $K_2 = 6$. The effective dielectric constant of the capacitor is:
a) $3$
b) $4$
c) $3.5$
d) $8$

28. **[Practice]** The electric field outside a conducting plate of surface charge density $\sigma$ is $E$. If a dielectric of constant $K = 4$ fills the entire gap of a parallel-plate capacitor kept at constant voltage $V$, the new capacitance is:
a) $C/4$
b) $C$
c) $4C$
d) $16C$

29. **[Practice]** Four identical charges $+q$ are placed at the corners of a square of side $a$. The potential at the center of the square is:
a) $0$
b) $\frac{4kq}{a}$
c) $\frac{4\sqrt{2}\,kq}{a}$
d) $\frac{2\sqrt{2}\,kq}{a}$

30. **[Practice]** A particle of mass $m$ and charge $q$ falls freely from rest through a potential difference $V$. Its kinetic energy equals:
a) $qV$
b) $\frac{1}{2}qV$
c) $qV/m$
d) $\sqrt{2qV/m}$

31. **[Practice]** Two identical capacitors ($10\mu\text{F}$ each) connected in parallel store $U_p$ when attached to a battery $V$. When reconnected in series to the same battery $V$, they store $U_s$. The ratio $U_p : U_s$ is:
a) $1 : 2$
b) $2 : 1$
c) $4 : 1$
d) $1 : 4$

32. **[Practice]** A charge $+q$ is placed at the center of one face of a cube. The flux passing through the **cube** is:
a) $q/\epsilon_0$
b) $q/(2\epsilon_0)$
c) $q/(6\epsilon_0)$
d) $q/(8\epsilon_0)$

33. **[Practice]** Electric field inside a region is $\vec E = -4x\hat i\text{ V/m}$. If $V(0) = 10\text{ V}$, then $V(3)$ is:
a) $28\text{ V}$
b) $-8\text{ V}$
c) $10\text{ V}$
d) $46\text{ V}$

34. **[Practice]** Two equal conducting spheres of radii $R_1 = 2\text{ cm}$ and $R_2 = 8\text{ cm}$ are connected by a thin wire and given total charge $Q$. What fraction of charge sits on the **larger** sphere?
a) $1/5$
b) $4/5$
c) $1/2$
d) $16/17$

35. **[Practice]** The force per unit area (electrostatic pressure) on the surface of a charged conductor carrying surface density $\sigma$ is:
a) $\sigma^2/\epsilon_0$
b) $\sigma^2/(2\epsilon_0)$
c) $\sigma/(2\epsilon_0)$
d) $2\sigma^2/\epsilon_0$

36. **[Practice]** A parallel-plate capacitor has capacitance $C = 12\text{ pF}$ and plate separation $d = 2\text{ mm}$. A metal plate of thickness $1\text{ mm}$ ($K = \infty$) is inserted parallel to the plates without touching them. The new capacitance is:
a) $6\text{ pF}$
b) $12\text{ pF}$
c) $24\text{ pF}$
d) $\infty$

37. **[Practice]** What is the work done by the electric field when a dipole of moment $p$ turns from $\theta = 90^\circ$ to $\theta = 0^\circ$ inside uniform field $E$?
a) $-pE$
b) $+pE$
c) $+2pE$
d) $0$

38. **[Practice]** At distance $r = 1\text{ m}$ from an infinite line charge, field is $18\times 10^3\text{ N/C}$. The linear charge density $\lambda$ is:
a) $1\mu\text{C/m}$
b) $2\mu\text{C/m}$
c) $0.5\mu\text{C/m}$
d) $9\mu\text{C/m}$

39. **[Practice]** A solid sphere of radius $R$ has uniform volume density $\rho$. At distance $r = R/2$ from the center, the electric field is what fraction of the surface field $E_{\text{surf}}$?
a) $1/4$
b) $1/2$
c) $1$
d) $2$

40. **[Practice]** A $20\mu\text{F}$ capacitor charged to $50\text{ V}$ stores how much charge and energy?
a) $1\text{ mC}, 25\text{ mJ}$
b) $1\text{ mC}, 50\text{ mJ}$
c) $0.5\text{ mC}, 25\text{ mJ}$
d) $2\text{ mC}, 50\text{ mJ}$

### Answer Key (Unit-End Practice Set)

1. b
2. b
3. a
4. b
5. d
6. a
7. d
8. b
9. c
10. b
11. a
12. b
13. c
14. d
15. c
16. a
17. b
18. c
19. a
20. a
21. b
22. b
23. a
24. c
25. c
26. b
27. a
28. c
29. c
30. a
31. c
32. b
33. a
34. b
35. b
36. c
37. b
38. a
39. b
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **b:** Initial kinetic energy $2(\frac{1}{2}mu^2) = mu^2$ converts to potential energy increase $(kQ^2 - Gm^2)(\frac{1}{2R} - \frac{1}{4R}) = \frac{kQ^2 - Gm^2}{4R}$. Hence $u = \sqrt{\frac{kQ^2}{4mR}(1 - \frac{Gm^2}{kQ^2})}$.
2. **b:** Five equal charges at regular pentagon vertices add as scalars for $V = \frac{5q}{4\pi\epsilon_0 r}$, and cancel symmetrically as vectors for $\vec E = \vec 0$.
3. **a:** $V(r) = A/r$. $U = q_1 V(0.09) + q_2 V(0.09) + kq_1 q_2/0.18 = 70 - 20 - 0.7 = 49.3\text{ J}$.
4. **b:** $E = -dV/dr = -3ar^2$. Gauss's law: $Q(r) = \epsilon_0 E(r)(4\pi r^2) = -12\pi a\epsilon_0 r^4$. At $r = 1$: $\alpha = -12$.
5. **d:** $q_{\text{ind}} = Q(1 - 1/K) \implies 4 = 5(1 - 1/K) \implies K = 5$.
6. **a:** Inside shell ($0$ and $5\text{ cm}$), $V = V_{\text{surf}} = 120\text{ V}$. Outside at $15\text{ cm}$: $V = 120\times \frac{10}{15} = 80\text{ V}$.
7. **d:** Random orientation gives **zero** net dipole moment when $E = 0$, so (A) is false and (R) is true.
8. **b:** Gap field between parallel plates: $E = \frac{|\sigma - (-2\sigma)|}{2\epsilon_0} = \frac{3\sigma}{2\epsilon_0}$, so $F = \frac{3\sigma q}{2\epsilon_0}$.
9. **c:** Maximum ring field sits at $z = R/\sqrt{2} = (a\sqrt{2})/\sqrt{2} = a$.
10. **b:** Constant potential inside shell means $E = -dV/dr = 0$, so work is zero along every path. Both true and (R) explains (A).
11. **a:** Extra charge $\Delta q = (K - 1)CV = (1)(40\mu\text{F})(100) = 4\text{ mC}$. Change in energy $\Delta U = \frac{1}{2}(K - 1)CV^2 = \frac{1}{2}(40\times 10^{-6})(10^4) = 0.2\text{ J}$.
12. **b:** Energy density $\frac{1}{2}\epsilon_0 E^2$ times volume $Ad$ gives $\frac{1}{2}\epsilon_0 E^2 Ad$.
13. **c:** $E = V/d = 20/10^{-6} = 2\times 10^7\text{ V/m}$. $u_E = \frac{1}{2}(8.85\times 10^{-12})(4\times 10^{14}) = 1.77\times 10^3 \approx 1.8\times 10^3\text{ J/m}^3$.
14. **d:** Original $A/d = 3\text{ cm}^2 / 3\mu\text{m} = 1\text{ cm}^2/\mu\text{m}$. (C) gives $30/3 = 10$; (E) gives $10/1 = 10$. Others give $30, 0.1, 0.1$. Correct: C and E only.
15. **c:** $I_d = C(dV/dt) \implies dV/dt = \frac{0.25\times 10^{-3}}{2.5\times 10^{-6}} = 100\text{ V/s}$.
16. **a:** Total charge $30\mu\text{C}$, common $V = 30/18 = 5/3\text{ V}$, giving $q_1 = 10\mu\text{C}$ and $q_2 = 20\mu\text{C}$.
17. **b:** On equatorial plane, $V_B = 0$ and $E_B = \frac{kp}{(2r)^3} = \frac{kp}{8r^3} = \frac{E_0}{16}$ (since $E_0 = 2kp/r^3$).
18. **c:** $t = 0.10/10^6 = 10^{-7}\text{ s}$; $E = 910\text{ V/m}$; $v_y = \frac{eE}{m}t = \frac{1.6\times 10^{-19}\times 910}{9.1\times 10^{-31}}\times 10^{-7} = 16\times 10^6\text{ m/s}$.
19. **a:** Inside shell $= 0$ (III); single sheet $= \sigma/(2\epsilon_0)$ (II); outside shell $= \sigma R^2/(\epsilon_0 r^2)$ (IV); opposite sheets gap $= \sigma/\epsilon_0$ (I).
20. **a:** Separation $r = 14\text{ cm} = 0.14\text{ m}$. $U = \frac{9\times 10^9(7\times 10^{-6})(-4\times 10^{-6})}{0.14} = -1.8\text{ J}$.
21. **b:** $x = \frac{50}{1 + \sqrt{9/4}} = \frac{50}{2.5} = 20\text{ cm}$ from $+4\mu\text{C}$.
22. **b:** $n = Q/e = \frac{1.6\times 10^{-9}}{1.6\times 10^{-19}} = 10^{10}$ electrons.
23. **a:** $\frac{\tau}{|U|} = \frac{pE\sin 60^\circ}{pE\cos 60^\circ} = \tan 60^\circ = \sqrt{3}$.
24. **c:** Net charge enclosed by the cube is $+q - q = 0$, so net flux is zero.
25. **c:** Solid sphere center potential is $\frac{3}{2}V_{\text{surf}} = 1.5 V_0$.
26. **b:** $\Delta U = \frac{1}{2}\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2 = \frac{1}{2}\left(\frac{6}{5}\mu\text{F}\right)(100)^2 = 6\times 10^{-3}\text{ J} = 6\text{ mJ}$.
27. **a:** Gap split = harmonic mean: $K_{\text{eff}} = \frac{2K_1 K_2}{K_1 + K_2} = \frac{2(2)(6)}{8} = 3$.
28. **c:** $C = KC_0 = 4C$ (geometry/dielectric alone sets $C$).
29. **c:** Corner-to-center distance $r = a/\sqrt{2}$. $V = 4\frac{kq}{a/\sqrt{2}} = \frac{4\sqrt{2}\,kq}{a}$.
30. **a:** Conservation of energy converts electric potential energy loss $qV$ directly into kinetic energy $qV$.
31. **c:** $C_p = 2C$, $C_s = C/2$. Fixed $V$ gives $U_p/U_s = C_p/C_s = 4 : 1$.
32. **b:** A face center is shared symmetrically by $2$ adjacent cubes, so flux through this cube is $q/(2\epsilon_0)$.
33. **a:** $dV/dx = -E_x = +4x \implies V(x) = 2x^2 + 10$. At $x = 3$: $V(3) = 18 + 10 = 28\text{ V}$.
34. **b:** Equal potential gives $q_1 : q_2 = R_1 : R_2 = 2 : 8 = 1 : 4$, so larger sphere holds $\frac{4}{5}Q$.
35. **b:** Electrostatic outward pressure on a conductor surface is $P_e = \frac{\sigma^2}{2\epsilon_0}$.
36. **c:** Effective air gap shrinks to $d - t = 2 - 1 = 1\text{ mm}$ ($d/2$), doubling capacitance to $24\text{ pF}$.
37. **b:** Electric field work $W_E = U_i - U_f = 0 - (-pE) = +pE$ (dipole drops to lower energy!).
38. **a:** $E = \frac{2k\lambda}{r} \implies \lambda = \frac{18\times 10^3 \times 1}{2\times 9\times 10^9} = 10^{-6}\text{ C/m} = 1\mu\text{C/m}$.
39. **b:** Inside solid sphere $E \propto r$, so at $r = R/2$, $E = \frac{1}{2}E_{\text{surf}}$.
40. **a:** $Q = CV = (20\mu\text{F})(50\text{ V}) = 1000\mu\text{C} = 1\text{ mC}$; $U = \frac{1}{2}QV = 25\text{ mJ}$.
