# Unit 05: Rotational Motion (Sequence 05 of 20 — Official Unit 05)

> **Prerequisite Note:** Builds directly on Unit 02 (circular motion $v = \omega r$, cross product $\vec{A}\times\vec{B}$), Unit 03 (forces, equilibrium, pulleys), and Unit 04 (work–energy conservation and linear momentum). Assumes zero prior rotational physics—torque, moment of inertia, angular momentum, and pure rolling are built step by step from scratch.

## Complete List of JEE Main Topics in Unit 05
- Centre of mass of a two-particle system, discrete systems, continuous rigid bodies, cavities, and motion of the centre of mass
- Basic concepts of rotational motion, rotational kinematics, moment of inertia, radius of gyration, and values for simple geometrical objects
- Parallel and perpendicular axes theorems and their applications (including composite bodies and cutouts)
- Moment of a force (torque), equilibrium of rigid bodies, $\vec{\tau} = I\vec{\alpha}$, and rotational–linear analogy
- Angular momentum, conservation of angular momentum and its applications, rotational work–energy, and pure rolling motion

---

## Topic 5.1: Centre of Mass (Two-Particle, Discrete, Continuous Bodies & Cavities)

### Full Detailed Explanation

#### Everyday Intuition
Balance a cricket bat horizontally on one finger: you cannot place your finger at the exact geometric middle—you must slide it closer to the heavy wooden blade! That single balance point where *all* of a body's mass behaves as if concentrated is the **centre of mass (COM)**. Throw a spinning wrench across a yard: every tip tumbles wildly in circles, yet its **centre of mass glides along a smooth, boring parabola** as if it were a simple pebble!

#### Step-by-Step Concept Mechanism
1. **Two-Particle & Discrete Particle System:**
   - For particles of masses $m_1, m_2, \dots$ at positions $\vec{r}_1, \vec{r}_2, \dots$:
     $$\vec{r}_{\text{cm}} = \frac{\sum m_i \vec{r}_i}{\sum m_i}, \qquad x_{\text{cm}} = \frac{\sum m_i x_i}{M}, \qquad y_{\text{cm}} = \frac{\sum m_i y_i}{M}, \qquad z_{\text{cm}} = \frac{\sum m_i z_i}{M}$$
   - **Two-particle golden rule:** Separated by distance $d$, COM lies **closer to the heavier mass** (inverse ratio of masses!):
     $$r_1 = \frac{m_2}{m_1 + m_2}\,d, \qquad r_2 = \frac{m_1}{m_1 + m_2}\,d \qquad (m_1 r_1 = m_2 r_2)$$
2. **Continuous Bodies (Integration & Standard Positions):**
   - Replace $\sum$ by $\int$: $x_{\text{cm}} = \frac{\int x\,dm}{\int dm}$ (where $dm = \lambda\,dx$ for rod, $\sigma\,dA$ for plate, $\rho\,dV$ for solid).
   - **Standard uniform COM heights above flat base (memorize these!):**
     - **Semicircular ring (wire) of radius $R$:** $y_{\text{cm}} = \frac{2R}{\pi}$
     - **Semicircular disc (plate) of radius $R$:** $y_{\text{cm}} = \frac{4R}{3\pi}$
     - **Hollow hemisphere of radius $R$:** $y_{\text{cm}} = \frac{R}{2}$
     - **Solid hemisphere of radius $R$:** $y_{\text{cm}} = \frac{3R}{8}$
     - **Hollow cone of height $h$:** $y_{\text{cm}} = \frac{h}{3}$
     - **Solid cone of height $h$:** $y_{\text{cm}} = \frac{h}{4}$
3. **Cavity (Cutout) Method — Negative Mass Trick!**
   - Treat a removed hole of mass $m_c$ (at $\vec{r}_c$) as **negative mass** $-m_c$ added to the original whole body of mass $M_0$ (at $\vec{r}_0$):
     $$\vec{r}_{\text{cm}} = \frac{M_0 \vec{r}_0 - m_c \vec{r}_c}{M_0 - m_c}$$
   - For uniform 2D plates, mass $\propto$ **Area** (for circular disc/hole, $m \propto r^2$!). For uniform 3D solids, mass $\propto$ **Volume** ($m \propto r^3$!).
4. **Motion of Centre of Mass & Zero-Shift Condition:**
   - Differentiate $\vec{r}_{\text{cm}}$:
     $$\vec{v}_{\text{cm}} = \frac{\sum m_i \vec{v}_i}{M} = \frac{\vec{P}_{\text{total}}}{M}, \qquad \vec{a}_{\text{cm}} = \frac{\vec{F}_{\text{ext, net}}}{M}$$
   - *Amazing fact:* Internal forces (explosions, springs, pushes between two skaters) can **NEVER** accelerate the COM!
   - If the system starts at rest and $\vec{F}_{\text{ext}} = \vec{0}$, the COM **never shifts**: $\Delta \vec{r}_{\text{cm}} = \vec{0} \implies \sum m_i \Delta x_i = 0$!
5. **Koenig's Kinetic Energy Decomposition:**
   - Total kinetic energy of ANY many-particle system equals:
     $$K_{\text{total}} = \sum \frac{1}{2}m_i v_i^2 = \frac{1}{2}M v_{\text{cm}}^2 + \sum \frac{1}{2}m_i (v_i')^2$$
     (KE of COM motion + internal KE of particles relative to the COM!)

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP51B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP51R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Two-Particle COM Balance, Cavity Cutout &amp; Standard Shapes</text>
  <!-- Left: Two-particle balance -->
  <line x1="42" y1="126" x2="210" y2="126" stroke="#64748B" stroke-width="2.5"/>
  <polygon points="154,126 144,148 164,148" fill="#B8860B" fill-opacity="0.3" stroke="#B8860B" stroke-width="1.5"/>
  <circle cx="52" cy="126" r="10" fill="#2563EB"/>
  <text x="52" y="106" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">m1</text>
  <circle cx="204" cy="126" r="16" fill="#DC2626"/>
  <text x="204" y="100" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">m2 (2m1)</text>
  <text x="103" y="118" text-anchor="middle" font-size="9.4" fill="currentColor">r1 = 2d/3</text>
  <text x="179" y="118" text-anchor="middle" font-size="9.4" fill="currentColor">r2 = d/3</text>
  <text x="154" y="164" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#B8860B">COM</text>
  <text x="128" y="196" text-anchor="middle" font-size="9.8" font-weight="bold" fill="currentColor">m1 r1 = m2 r2</text>
  <text x="128" y="216" text-anchor="middle" font-size="9.2" fill="#64748B">Closer to heavier mass</text>
  <!-- Divider 1 -->
  <line x1="238" y1="46" x2="238" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Disc with cavity -->
  <circle cx="342" cy="124" r="56" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="2"/>
  <circle cx="378" cy="124" r="20" fill="#FFFFFF" fill-opacity="0.85" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/>
  <circle cx="342" cy="124" r="3" fill="#64748B"/>
  <circle cx="326" cy="124" r="4.5" fill="#0F9D58"/>
  <text x="326" y="112" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#0F9D58">New COM</text>
  <text x="378" y="128" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#DC2626">-mc</text>
  <line x1="342" y1="142" x2="314" y2="142" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP51B)"/>
  <text x="342" y="198" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">x_cm = -mc&#x00B7;d / (M - mc)</text>
  <text x="342" y="216" text-anchor="middle" font-size="9.1" fill="#64748B">COM shifts AWAY from hole</text>
  <!-- Divider 2 -->
  <line x1="436" y1="46" x2="436" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Standard COM list -->
  <text x="536" y="64" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Standard COM (from base)</text>
  <text x="456" y="92" font-size="10" fill="currentColor">&#x2022; Semi-ring: 2R / &#x03C0;</text>
  <text x="456" y="116" font-size="10" fill="currentColor">&#x2022; Semi-disc: 4R / (3&#x03C0;)</text>
  <text x="456" y="140" font-size="10" fill="currentColor">&#x2022; Hollow hemi.: R / 2</text>
  <text x="456" y="164" font-size="10" fill="currentColor">&#x2022; Solid hemi.: 3R / 8</text>
  <text x="456" y="188" font-size="10" fill="currentColor">&#x2022; Hollow cone: h / 3</text>
  <text x="456" y="212" font-size="10" fill="currentColor">&#x2022; Solid cone: h / 4</text>
</svg>

#### Formulas, Symbols & Conditions
- **Discrete COM:** $\vec{r}_{\text{cm}} = \frac{\sum m_i \vec{r}_i}{\sum m_i}$
- **Continuous COM:** $x_{\text{cm}} = \frac{\int x\,dm}{\int dm}$
- **Cavity COM:** $\vec{r}_{\text{cm}} = \frac{M_0\vec{r}_0 - m_c\vec{r}_c}{M_0 - m_c}$
- **COM acceleration:** $\vec{a}_{\text{cm}} = \frac{\vec{F}_{\text{ext,net}}}{M}$ (unaffected by internal forces)
- **Zero-shift rule:** $\vec{F}_{\text{ext}} = \vec{0},\; \vec{v}_{\text{cm},0} = \vec{0} \implies \sum m_i \Delta x_i = 0$

#### Common Mistakes & Traps
1. **Using radius ratio instead of *area* or *volume* ratio for holes:** Cutting a disc of radius $R/4$ removes area $\frac{1}{16}$ (NOT $\frac{1}{4}$)! Cutting a sphere of radius $R/2$ removes volume $\frac{1}{8}$!
2. **Putting $+$ instead of $-$ in the cavity formula:** Both numerator AND denominator subtract the cavity ($M_0 - m_c$)!
3. **Mixing up hollow vs solid COM:** Solid bodies are heavier near the thick base, so their COM is **lower** ($\frac{3R}{8} < \frac{R}{2}$, $\frac{h}{4} < \frac{h}{3}$).
4. **Thinking COM must lie inside solid matter:** A ring, bangle, boomerang, or bent L-rod has its COM sitting out in **empty air**!
5. **Assuming a moving bomb's fragments change the COM parabola:** Until a fragment hits the ground, the COM keeps tracing the **exact original projectile path**!

#### JEE Main Speed Shortcuts
- **For non-uniform rod $\lambda(x) = \lambda_0 x^n$ of length $L$:** $x_{\text{cm}} = \frac{n + 1}{n + 2}\,L$! (Uniform $n=0 \to L/2$; linear $n=1 \to 2L/3$; quadratic $n=2 \to 3L/4$!)
- **Two masses moving toward COM:** To hold COM fixed, $m_1\Delta x_1 = m_2\Delta x_2$ immediately!
- **Man walking on boat (length $L$, boat $M$, man $m$, smooth water):** Boat shifts opposite by $\Delta x = \frac{mL}{M + m}$.

---

### Solved Examples (Topic 5.1)

#### Example 1 (Class 10 Foundation — Two-Particle COM)
Masses $2\text{ kg}$ and $6\text{ kg}$ sit at $x = 1\text{ m}$ and $x = 9\text{ m}$ respectively. Find the position of their COM.
- **Solution:**
  $$x_{\text{cm}} = \frac{2(1) + 6(9)}{2 + 6} = \frac{56}{8} = 7\text{ m}$$
  *(Quick check: separation $8\text{ m}$; distance from $6\text{ kg}$ is $\frac{2}{8}\times 8 = 2\text{ m}$, giving $9 - 2 = 7\text{ m}$ ✓!)*

#### Example 2 (Intermediate — Non-Uniform Rod)
A thin rod of length $3\text{ m}$ lies along $0 \le x \le 3$ with linear mass density $\lambda(x) = kx^2$. Find $x_{\text{cm}}$.
- **Solution:**
  $$x_{\text{cm}} = \frac{\int_0^3 x(kx^2)\,dx}{\int_0^3 kx^2\,dx} = \frac{[x^4/4]_0^3}{[x^3/3]_0^3} = \frac{81/4}{9} = \frac{9}{4} = 2.25\text{ m}$$
  *(Check shortcut $\frac{n+1}{n+2}L = \frac{3}{4}(3) = 2.25\text{ m}$ ✓!)*

#### Example 3 (Intermediate — Keeping COM Fixed)
Two blocks of masses $4\text{ kg}$ and $6\text{ kg}$ lie on a smooth floor. The $4\text{ kg}$ block is shifted $3\text{ cm}$ toward the right. How far and in which direction must the $6\text{ kg}$ block shift so the COM stays fixed?
- **Solution:**
  $$m_1\Delta x_1 + m_2\Delta x_2 = 0 \implies 4(+3) + 6\Delta x_2 = 0 \implies \Delta x_2 = -2\text{ cm}\text{ (left)}$$

#### Example 4 (JEE Level — Cavity in a Solid Sphere)
A uniform solid sphere of radius $R$ has a spherical cavity of radius $\frac{R}{2}$ touching its inner surface (so cavity centre is at $+\frac{R}{2}$). Find the COM of the remaining solid relative to the original centre.
- **Solution:**
  1. Volume ratio: $\frac{m_c}{M_0} = \left(\frac{R/2}{R}\right)^3 = \frac{1}{8}$.
  2. Cavity formula:
     $$x_{\text{cm}} = \frac{M_0(0) - \frac{M_0}{8}\left(\frac{R}{2}\right)}{M_0 - \frac{M_0}{8}} = \frac{-R/16}{7/8} = -\frac{R}{14}$$
     (Distance $\frac{R}{14}$ on the side opposite the cavity!)

#### Example 5 (JEE Main Level — Boat & Person Shift)
A $60\text{ kg}$ person walks from one end to the other end of a $4\text{ m}$ long, $140\text{ kg}$ stationary boat floating in calm water (zero water drag). How far does the boat shift?
- **Solution:**
  $$\Delta x_{\text{boat}} = \frac{mL}{M + m} = \frac{60 \times 4}{140 + 60} = \frac{240}{200} = 1.2\text{ m}$$
  (Opposite to the person's walking direction!)

---

### Try These (Topic 5.1)

1. **[Conceptual]** The centre of mass of a rigid body MUST lie:
a) Inside the solid material of the body
b) At the geometric centre always
c) Closer to where more mass is concentrated (can lie in empty space)
d) Outside the body always

2. **[Conceptual]** The distance of the centre of mass of a uniform **solid hemisphere** of radius $R$ from its flat circular base is:
a) $\frac{R}{2}$
b) $\frac{3R}{8}$
c) $\frac{4R}{3\pi}$
d) $\frac{2R}{\pi}$

3. **[Conceptual]** A uniform **solid cone** of height $h$ has its centre of mass located at height _____ above its base:
a) $\frac{h}{2}$
b) $\frac{h}{3}$
c) $\frac{h}{4}$
d) $\frac{3h}{8}$

4. **[Conceptual]** A projectile fired at $45^\circ$ explodes into three unequal pieces at the highest point. Ignoring air drag, the centre of mass of all fragments follows:
a) A straight vertical drop
b) A horizontal straight line
c) The original parabolic trajectory
d) A circular arc

5. **[Conceptual]** Masses $m$ and $3m$ sit $12\text{ m}$ apart. The distance of their centre of mass from mass $3m$ is:
a) $3\text{ m}$
b) $4\text{ m}$
c) $6\text{ m}$
d) $9\text{ m}$

6. **[Conceptual]** A circular hole is cut out from the right half of a uniform circular disc. The centre of mass of the remaining plate shifts:
a) Toward the right
b) Toward the left (away from the hole)
c) Upward
d) Stays at the original centre

7. **[Conceptual]** A $2\text{ kg}$ particle moves at $6\hat{i}\text{ m/s}$ and a $4\text{ kg}$ particle moves at $-3\hat{i}\text{ m/s}$. The velocity of their COM is:
a) $0\text{ m/s}$
b) $1\hat{i}\text{ m/s}$
c) $2\hat{i}\text{ m/s}$
d) $-1\hat{i}\text{ m/s}$

8. **[Conceptual]** A thin rod of length $L$ has linear mass density $\lambda = \lambda_0\frac{x}{L}$ (measured from one end $x = 0$). Its centre of mass is at:
a) $\frac{L}{2}$
b) $\frac{L}{3}$
c) $\frac{2L}{3}$
d) $\frac{3L}{4}$

9. **[Conceptual]** Two particles initially at rest attract each other gravitationally in deep space (no external force). As they pull closer, their centre of mass:
a) Moves toward the heavier mass
b) Moves toward the lighter mass
c) Remains strictly stationary
d) Accelerates uniformly

10. **[Conceptual]** A uniform semicircular wire (ring) of radius $R$ has its centre of mass at distance _____ from its diameter:
a) $\frac{R}{2}$
b) $\frac{2R}{\pi}$
c) $\frac{4R}{3\pi}$
d) $\frac{R}{\pi}$

11. **[JEE Main 2026 Jan — 22 January Shift 2]** Given below are two statements:
Statement I: For a mechanical system of many particles, total kinetic energy is the sum of kinetic energies of all the particles.
Statement II: The total kinetic energy can be written as the sum of kinetic energy of the centre of mass with respect to the origin and the kinetic energy of all the particles with respect to the centre of mass as the reference.
Choose the correct answer:
a) Statement I is true but Statement II is false
b) Both Statement I and Statement II are false
c) Statement I is false but Statement II is true
d) Both Statement I and Statement II are true

12. **[JEE Main 2026 Jan — 23 January Shift 2]** A body of mass $14\text{ kg}$ initially at rest explodes and breaks into three fragments of masses in the ratio $2 : 2 : 3$. The two pieces of equal masses fly off perpendicular to each other with a speed of $18\text{ m/s}$ each. The speed of the heavier fragment is:
a) $12\text{ m/s}$
b) $10\sqrt{2}\text{ m/s}$
c) $24\sqrt{2}\text{ m/s}$
d) $12\sqrt{2}\text{ m/s}$

13. **[JEE Main 2025 Apr]** A uniform rod of length $5L$ is bent at a right angle keeping one side length as $2L$ (along the $x$-axis from the bend at origin, and $3L$ along the $y$-axis). Taking $L = 10\text{ cm}$, the position vector of the centre of mass (in cm) is:
a) $2\hat{i} + 3\hat{j}$
b) $3\hat{i} + 7\hat{j}$
c) $5\hat{i} + 8\hat{j}$
d) $4\hat{i} + 9\hat{j}$

14. **[JEE Main 2025 Jan]** The centre of mass of a thin rectangular plate ($0 \le x \le a$, $0 \le y \le b$) whose surface mass density varies as $\sigma = \sigma_0\frac{x}{ab}$ ($\sigma_0$ constant) is:
a) $\left(\frac{2a}{3},\; \frac{b}{2}\right)$
b) $\left(\frac{a}{2},\; \frac{b}{2}\right)$
c) $\left(\frac{a}{3},\; \frac{b}{2}\right)$
d) $\left(\frac{2a}{3},\; \frac{2b}{3}\right)$

15. **[JEE Main 2025 Jan]** Consider a circular disc of radius $20\text{ cm}$ with its centre located at the origin. A circular hole of radius $5\text{ cm}$ is cut from this disc in such a way that the edge of the hole touches the edge of the disc. The distance of the centre of mass of the residual disc from the origin is:
a) $2.0\text{ cm}$
b) $1.5\text{ cm}$
c) $1.0\text{ cm}$
d) $0.5\text{ cm}$

### Answer Key (Topic 5.1)
1. c
2. b
3. c
4. c
5. a
6. b
7. a
8. c
9. c
10. b
11. d
12. d
13. d
14. a
15. c

### Step-by-Step Solutions (Topic 5.1)
1. **c:** A ring or bent rod has its COM outside the solid material, always weighted toward where mass concentrates.
2. **b:** Standard solid hemisphere result: $y_{\text{cm}} = \frac{3R}{8}$ (hollow hemisphere is $\frac{R}{2}$).
3. **c:** Solid cone COM lies at $\frac{h}{4}$ above the circular base (hollow cone is $\frac{h}{3}$).
4. **c:** Explosion forces are purely internal, so $\vec{a}_{\text{cm}} = \vec{g}$ remains unchanged.
5. **a:** $r_2 = \frac{m}{m + 3m}(12) = 3\text{ m}$ from the heavier $3m$ mass.
6. **b:** Removing mass from the right shifts the balance point away to the left.
7. **a:** $v_{\text{cm}} = \frac{2(6) + 4(-3)}{2 + 4} = \frac{12 - 12}{6} = 0\text{ m/s}$.
8. **c:** $x_{\text{cm}} = \frac{n+1}{n+2}L = \frac{2}{3}L$ for $n = 1$.
9. **c:** Mutual gravity is an internal force; with $\vec{v}_{\text{cm},0} = \vec{0}$, the COM stays permanently at rest.
10. **b:** Semicircular wire (uniform arc) has $y_{\text{cm}} = \frac{2R}{\pi}$ (semicircular plate is $\frac{4R}{3\pi}$).
11. **d:** Statement I is true by definition of kinetic energy; Statement II is Koenig's theorem ($K = \frac{1}{2}Mv_{\text{cm}}^2 + \sum \frac{1}{2}m_i v_i'^2$), also true.
12. **d:** Masses in ratio $2:2:3$ totaling $14\text{ kg}$ are $4\text{ kg}$, $4\text{ kg}$, and $6\text{ kg}$. Two equal pieces have momenta $72\hat{i}$ and $72\hat{j}\text{ kg}\cdot\text{m/s}$. By momentum conservation, $\vec{p}_3 = -72\hat{i} - 72\hat{j}$, so $\vec{v}_3 = \frac{\vec{p}_3}{6} = -12\hat{i} - 12\hat{j}\text{ m/s}$, giving speed $12\sqrt{2}\text{ m/s}$.
13. **d:** Side 1 has length $20\text{ cm}$ (mass $2m$, midpoint $(10, 0)$); side 2 has length $30\text{ cm}$ (mass $3m$, midpoint $(0, 15)$). Thus $x_{\text{cm}} = \frac{2m(10) + 0}{5m} = 4\text{ cm}$, $y_{\text{cm}} = \frac{0 + 3m(15)}{5m} = 9\text{ cm} \implies \vec{r}_{\text{cm}} = (4\hat{i} + 9\hat{j})\text{ cm}$.
14. **a:** Since $\sigma$ depends only on $x$, $x_{\text{cm}} = \frac{\int_0^a x^2\,dx}{\int_0^a x\,dx} = \frac{a^3/3}{a^2/2} = \frac{2a}{3}$, and by symmetry along $y$, $y_{\text{cm}} = \frac{b}{2}$.
15. **c:** Area ratio $\frac{m_c}{M_0} = \left(\frac{5}{20}\right)^2 = \frac{1}{16}$; hole centre is at $d = 20 - 5 = 15\text{ cm}$. Thus $|x_{\text{cm}}| = \frac{\frac{1}{16}(15)}{1 - \frac{1}{16}} = \frac{15}{15} = 1.0\text{ cm}$.

---

## Topic 5.2: Rotational Kinematics, Moment of Inertia & Radius of Gyration

### Full Detailed Explanation

#### Everyday Intuition
Try swinging a cricket bat held normally by the thin handle vs flipping it around and holding it by the heavy blade: the *exact same bat* feels drastically easier to whip around when the heavy blade sits **close** to your hands! That rotational laziness—which depends not just on total mass $M$, but heavily on **how far that mass sits from the axis** ($r^2$!)—is **moment of inertia ($I$)**.

#### Step-by-Step Concept Mechanism
1. **Rotational Kinematics (Exact Copy of Unit 02!):**
   - Replace $x \to \theta$ (rad), $v \to \omega$ (rad/s), $a \to \alpha$ ($\text{rad/s}^2$):
     $$\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} = \omega\frac{d\omega}{d\theta}$$
   - For constant $\alpha$:
     $$\omega = \omega_0 + \alpha t, \qquad \theta = \omega_0 t + \frac{1}{2}\alpha t^2, \qquad \omega^2 = \omega_0^2 + 2\alpha\theta$$
   - Link to linear rim motion at radius $r$: $s = r\theta$, $v = r\omega$, $a_t = r\alpha$, $a_c = \omega^2 r$.
2. **Moment of Inertia ($I$) — Scalar (Depends on Axis!):**
   - Discrete particles: $I = \sum m_i r_i^2$ (where $r_i$ is the **perpendicular distance** from the axis of rotation!).
   - Continuous body: $I = \int r^2\,dm$. SI unit: $\text{kg}\cdot\text{m}^2$.
3. **Radius of Gyration ($K$):**
   - Single effective distance where all mass $M$ could be placed to match $I$:
     $$I = MK^2 \implies K = \sqrt{\frac{I}{M}}$$
4. **Standard Moments of Inertia Through Centre of Mass (MEMORIZE!):**
   - **Thin uniform rod** ($M, L$), axis $\perp$ through **centre**: $I = \frac{ML^2}{12}$ (through **one end**: $\frac{ML^2}{3}$).
   - **Circular ring / thin hollow cylinder** ($M, R$), central axis $\perp$ plane: $I = MR^2$ (about **diameter**: $\frac{MR^2}{2}$).
   - **Circular disc / solid cylinder** ($M, R$), central axis $\perp$ plane: $I = \frac{MR^2}{2}$ (about **diameter**: $\frac{MR^2}{4}$).
   - **Solid sphere** ($M, R$), about **diameter**: $I = \frac{2}{5}MR^2$ (about **tangent**: $\frac{7}{5}MR^2$).
   - **Hollow sphere (thin spherical shell)** ($M, R$), about **diameter**: $I = \frac{2}{3}MR^2$ (about **tangent**: $\frac{5}{3}MR^2$).
   - **Rectangular plate** ($a \times b$), axis $\perp$ through **centre**: $I = \frac{M(a^2 + b^2)}{12}$.
   - **Solid cylinder** ($M, R, L$), axis $\perp$ to length through **centre**: $I = \frac{MR^2}{4} + \frac{ML^2}{12}$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Standard Moments of Inertia (About COM Axis) &amp; K&#x00B2;/R&#x00B2; Factors</text>
  <!-- 1: Rod -->
  <line x1="76" y1="62" x2="76" y2="160" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <rect x="26" y="106" width="100" height="10" rx="3" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.6"/>
  <text x="76" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Thin Rod</text>
  <text x="76" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#2563EB">ML&#x00B2; / 12</text>
  <text x="76" y="218" text-anchor="middle" font-size="9" fill="#64748B">(End: ML&#x00B2;/3)</text>
  <!-- 2: Ring -->
  <line x1="194" y1="54" x2="194" y2="164" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <ellipse cx="194" cy="112" rx="40" ry="18" fill="none" stroke="#0F9D58" stroke-width="4.5"/>
  <text x="194" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Ring / Hollow Cyl.</text>
  <text x="194" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#0F9D58">1 &#x00B7; MR&#x00B2;</text>
  <text x="194" y="218" text-anchor="middle" font-size="9" fill="#64748B">K&#x00B2;/R&#x00B2; = 1.00</text>
  <!-- 3: Disc -->
  <line x1="322" y1="54" x2="322" y2="164" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <ellipse cx="322" cy="112" rx="40" ry="18" fill="#2563EB" fill-opacity="0.24" stroke="#2563EB" stroke-width="2.2"/>
  <text x="322" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Disc / Solid Cyl.</text>
  <text x="322" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#2563EB">&#x00BD; &#x00B7; MR&#x00B2;</text>
  <text x="322" y="218" text-anchor="middle" font-size="9" fill="#64748B">K&#x00B2;/R&#x00B2; = 0.50</text>
  <!-- 4: Hollow Sphere -->
  <line x1="450" y1="54" x2="450" y2="164" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <circle cx="450" cy="112" r="34" fill="none" stroke="#B8860B" stroke-width="3.2"/>
  <ellipse cx="450" cy="112" rx="34" ry="10" fill="none" stroke="#B8860B" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="450" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Hollow Sphere</text>
  <text x="450" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#B8860B">2/3 &#x00B7; MR&#x00B2;</text>
  <text x="450" y="218" text-anchor="middle" font-size="9" fill="#64748B">K&#x00B2;/R&#x00B2; = 0.67</text>
  <!-- 5: Solid Sphere -->
  <line x1="566" y1="54" x2="566" y2="164" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <circle cx="566" cy="112" r="34" fill="#DC2626" fill-opacity="0.20" stroke="#DC2626" stroke-width="2.2"/>
  <ellipse cx="566" cy="112" rx="34" ry="10" fill="none" stroke="#DC2626" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="566" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Solid Sphere</text>
  <text x="566" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#DC2626">2/5 &#x00B7; MR&#x00B2;</text>
  <text x="566" y="218" text-anchor="middle" font-size="9" fill="#64748B">K&#x00B2;/R&#x00B2; = 0.40</text>
</svg>

#### Formulas, Symbols & Conditions
- **Moment of inertia:** $I = \sum m_i r_i^2 = \int r^2\,dm$; **Radius of gyration:** $K = \sqrt{\frac{I}{M}}$
- **Constant-$\alpha$ kinematics:** $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$, $\omega^2 = \omega_0^2 + 2\alpha\theta$
- **Same-material disc scaling ($t$ thickness, $R$ radius):** $M = \rho\pi R^2 t \implies I = \frac{1}{2}\rho\pi R^4 t \propto R^4 t$!
- **Same-material solid sphere scaling:** $M \propto R^3 \implies I \propto R^5$!

#### Common Mistakes & Traps
1. **Using $I \propto R^2$ when comparing two discs/spheres of the SAME material!** Mass *also* grows with $R$! Same-density discs give $I \propto R^4 t$; same-density spheres give **$I \propto R^5$**!
2. **Mixing up hollow sphere ($\frac{2}{3}$) and solid sphere ($\frac{2}{5}$):** Solid has mass packed closer to the axis, so $\frac{2}{5} < \frac{2}{3}$!
3. **Thinking $I$ is fixed for a rigid body:** $I$ changes dramatically whenever you shift or tilt the rotation axis!
4. **Assuming cutting a rod of mass $M$ in half keeps mass $M$:** Each half has mass $\frac{M}{2}$ AND length $\frac{L}{2}$, so its $I$ drops by factor $2 \times 4 = 8$!
5. **Forgetting to convert rpm to rad/s:** $\omega = \frac{2\pi N}{60}$.

#### JEE Main Speed Shortcuts
- **Ranking $K^2/R^2$ (smallest = fastest roller!):** Solid sphere ($0.40$) $<$ Disc ($0.50$) $<$ Hollow sphere ($0.67$) $<$ Ring ($1.00$).
- **Rod of mass $M$ and length $L$ bent into a ring of radius $R = \frac{L}{2\pi}$:** $I_{\text{diam}} = \frac{MR^2}{2} = \frac{ML^2}{8\pi^2}$.
- **Solid cylinder carved concentrically ($R/a, L/b$):** Ratio $\frac{I_1}{I_2} = a^4 b$ directly!

---

### Solved Examples (Topic 5.2)

#### Example 1 (Class 10 Foundation — Four Particles at Corners of a Square)
Four identical particles of mass $m$ sit at the corners of a square of side $a$. Find the moment of inertia about an axis passing through the centre perpendicular to the square's plane.
- **Solution:**
  1. Distance of each corner from centre: $r = \frac{a}{\sqrt{2}} \implies r^2 = \frac{a^2}{2}$.
  2. Total: $I = 4 \cdot m\left(\frac{a^2}{2}\right) = 2ma^2$.

#### Example 2 (Intermediate — Radius of Gyration of a Disc vs Ring)
Find the ratio of radii of gyration of a circular ring and a circular disc of the same radius $R$ about their central perpendicular axes.
- **Solution:**
  1. Ring: $K_r = \sqrt{\frac{MR^2}{M}} = R$.
  2. Disc: $K_d = \sqrt{\frac{MR^2/2}{M}} = \frac{R}{\sqrt{2}}$.
  3. Ratio: $\frac{K_r}{K_d} = \sqrt{2} : 1$.

#### Example 3 (Intermediate — Rotational Kinematics: Spinning Wheel Stopping)
A ceiling fan spinning at $600\text{ rpm}$ is switched off and stops uniformly in $20\text{ s}$. Find its angular deceleration and total revolutions made before stopping.
- **Solution:**
  1. $\omega_0 = \frac{2\pi(600)}{60} = 20\pi\text{ rad/s}$, $\omega = 0$.
  2. $\alpha = \frac{0 - 20\pi}{20} = -\pi\text{ rad/s}^2$.
  3. $\theta = \frac{\omega_0 + \omega}{2}\,t = \frac{20\pi}{2}(20) = 200\pi\text{ rad} \implies \text{revolutions} = \frac{200\pi}{2\pi} = 100$.

#### Example 4 (JEE Level — Two Same-Material Solid Spheres)
Two solid iron spheres have radii $R$ and $2R$. Find the ratio of their moments of inertia about their respective diameters.
- **Solution:**
  1. $I = \frac{2}{5}MR^2 = \frac{2}{5}\left(\frac{4}{3}\pi R^3\rho\right)R^2 \propto R^5$.
  2. Ratio: $\frac{I_1}{I_2} = \left(\frac{1}{2}\right)^5 = \frac{1}{32}$.

#### Example 5 (JEE Main Level — Uniform Rod Bent Into a Ring)
A uniform wire of mass $M$ and length $L$ is bent into a circle. Find its moment of inertia about an axis perpendicular to the circle passing through its centre.
- **Solution:**
  1. Circumference $2\pi R = L \implies R = \frac{L}{2\pi}$.
  2. $I = MR^2 = \frac{ML^2}{4\pi^2}$.

---

### Try These (Topic 5.2)

1. **[Conceptual]** Moment of inertia of a thin uniform rod of mass $M$ and length $L$ about an axis perpendicular to the rod passing through one **end** is:
a) $\frac{ML^2}{12}$
b) $\frac{ML^2}{6}$
c) $\frac{ML^2}{3}$
d) $\frac{ML^2}{2}$

2. **[Conceptual]** Four objects of identical mass $M$ and radius $R$ spin about their central symmetry axes. Which has the **smallest** moment of inertia?
a) Thin ring
b) Hollow sphere
c) Solid disc
d) Solid sphere

3. **[Conceptual]** The SI unit of radius of gyration is:
a) $\text{kg}\cdot\text{m}^2$
b) $\text{kg}\cdot\text{m}$
c) $\text{m}$
d) Dimensionless

4. **[Conceptual]** A uniform disc of radius $R$ and thickness $t$ is melted and recast into a thicker disc of the same material with radius $\frac{R}{2}$ and thickness $4t$. Its central perpendicular moment of inertia becomes:
a) Same
b) $\frac{I}{2}$
c) $\frac{I}{4}$
d) $4I$

5. **[Conceptual]** A wheel accelerates uniformly from rest at $4\text{ rad/s}^2$ for $5\text{ s}$. The angular displacement in this time is:
a) $20\text{ rad}$
b) $40\text{ rad}$
c) $50\text{ rad}$
d) $100\text{ rad}$

6. **[Conceptual]** If a uniform rod of length $L$ has $I = \frac{ML^2}{12}$ about its centre, what is its radius of gyration about its centre?
a) $\frac{L}{\sqrt{3}}$
b) $\frac{L}{\sqrt{12}}$
c) $\frac{L}{12}$
d) $\frac{L}{2}$

7. **[Conceptual]** The moment of inertia of a thin hollow spherical shell ($M, R$) about any diameter is:
a) $\frac{2}{5}MR^2$
b) $\frac{1}{2}MR^2$
c) $\frac{2}{3}MR^2$
d) $MR^2$

8. **[Conceptual]** A solid disc is rotated about one of its **diameters** instead of its central perpendicular axis. Its moment of inertia:
a) Doubles
b) Halves
c) Becomes one-fourth
d) Stays the same

9. **[Conceptual]** Two solid balls of the same density have radii in the ratio $1 : 3$. The ratio of their moments of inertia about their diameters is:
a) $1 : 9$
b) $1 : 27$
c) $1 : 81$
d) $1 : 243$

10. **[Conceptual]** Moment of inertia of a body does NOT depend on:
a) Mass of the body
b) Distribution of mass
c) Position of the rotation axis
d) Angular velocity $\omega$

11. **[JEE Main 2026 Jan — 24 January Shift 2]** A uniform solid cylinder of length $L$ and radius $R$ has moment of inertia $I_1$ about its central axis. A small concentric cylinder of length $\frac{L}{2}$ and radius $\frac{R}{3}$ carved from this cylinder has moment of inertia $I_2$ about the same axis. The ratio $\frac{I_1}{I_2}$ is:
a) $54$
b) $81$
c) $162$
d) $324$

12. **[JEE Main 2026 Jan — 22 January Shift 1]** A circular disc has radius $R_1$ and thickness $T_1$. Another circular disc made of the same material has radius $R_2$ and thickness $T_2$. If the moments of inertia of both discs about their central perpendicular axes are the same and $\frac{R_1}{R_2} = 2$, then $\frac{T_1}{T_2} = \frac{1}{\alpha}$. The value of $\alpha$ is:
a) $4$
b) $8$
c) $16$
d) $32$

13. **[JEE Main 2025 Apr]** The moment of inertia of a uniform rod of mass $M$ and length $L$ about an axis passing through its centre and normal to its length is $\alpha$. The rod is cut into two equal parts and these parts are joined symmetrically at their midpoints to form a cross shape ($+$). The moment of inertia of the cross about an axis passing through its centre and normal to the plane of the cross is:
a) $\alpha$
b) $\frac{\alpha}{4}$
c) $\frac{\alpha}{8}$
d) $\frac{\alpha}{2}$

14. **[JEE Main 2025 Apr]** A uniform rod of linear mass density $\lambda$ and length $L$ is bent to form a circular ring of radius $R$. The moment of inertia of the ring about any of its diameters is:
a) $\frac{\lambda L^3}{16\pi^2}$
b) $\frac{\lambda L^3}{12}$
c) $\frac{\lambda L^3}{4\pi^2}$
d) $\frac{\lambda L^3}{8\pi^2}$

15. **[JEE Main 2025 Jan]** Two iron solid discs of the same negligible thickness have radii $R_1$ and $R_2$ and central perpendicular moments of inertia $I_1$ and $I_2$, respectively. For $R_2 = 2R_1$, the ratio $\frac{I_1}{I_2} = \frac{1}{x}$, where $x$ is:
a) $4$
b) $8$
c) $16$
d) $32$

### Answer Key (Topic 5.2)
1. c
2. d
3. c
4. c
5. c
6. b
7. c
8. b
9. d
10. d
11. c
12. c
13. b
14. d
15. c

### Step-by-Step Solutions (Topic 5.2)
1. **c:** About an end, $I = \frac{ML^2}{12} + M\left(\frac{L}{2}\right)^2 = \frac{ML^2}{3}$.
2. **d:** Coefficients are: ring $1$, hollow sphere $\frac{2}{3}$, disc $\frac{1}{2}$, solid sphere $\frac{2}{5}$ (smallest!).
3. **c:** From $I = MK^2$, $K = \sqrt{I/M}$ has unit metre ($\text{m}$).
4. **c:** Mass is constant ($\pi R^2 t = \pi(R/2)^2(4t)$), so $I \propto R^2 \implies I' = I/4$.
5. **c:** $\theta = \frac{1}{2}\alpha t^2 = \frac{1}{2}(4)(25) = 50\text{ rad}$.
6. **b:** $K = \sqrt{\frac{ML^2/12}{M}} = \frac{L}{\sqrt{12}}$.
7. **c:** Thin spherical shell about a diameter: $I = \frac{2}{3}MR^2$.
8. **b:** Disc perpendicular is $\frac{MR^2}{2}$; diameter is $\frac{MR^2}{4}$ (halved!).
9. **d:** Same density $\implies I \propto R^5 \implies 1 : 3^5 = 1 : 243$.
10. **d:** Moment of inertia is a purely geometric/mass property, completely independent of $\omega$.
11. **c:** $I = \frac{1}{2}\rho\pi R^4 L$. Ratio $\frac{I_1}{I_2} = \left(\frac{R}{R/3}\right)^4 \left(\frac{L}{L/2}\right) = 3^4 \times 2 = 81 \times 2 = 162$.
12. **c:** Equal $I$: $R_1^4 T_1 = R_2^4 T_2 \implies \frac{T_1}{T_2} = \left(\frac{R_2}{R_1}\right)^4 = \frac{1}{16} \implies \alpha = 16$.
13. **b:** Each half has mass $\frac{M}{2}$ and length $\frac{L}{2}$, so $I_{\text{half}} = \frac{(M/2)(L/2)^2}{12} = \frac{ML^2}{96} = \frac{\alpha}{8}$. Adding the two perpendicular halves: $I_{\text{cross}} = 2\left(\frac{\alpha}{8}\right) = \frac{\alpha}{4}$.
14. **d:** Mass $M = \lambda L$, radius $R = \frac{L}{2\pi}$. About a diameter: $I = \frac{MR^2}{2} = \frac{\lambda L}{2}\left(\frac{L^2}{4\pi^2}\right) = \frac{\lambda L^3}{8\pi^2}$.
15. **c:** Same material & thickness $\implies I \propto R^4 \implies \frac{I_1}{I_2} = \left(\frac{1}{2}\right)^4 = \frac{1}{16} \implies x = 16$.

---

## Topic 5.3: Parallel & Perpendicular Axes Theorems, Composite Bodies & Cavities

### Full Detailed Explanation

#### Everyday Intuition
Suppose you already know the spin inertia of a dinner plate about its centre ($I_{\text{cm}}$). Now imagine skewering that plate near its outer rim and swinging it around the rim like a Ferris wheel—obviously it feels much heavier to swing! You do NOT need calculus all over again: the **Parallel Axis Theorem** simply adds $Md^2$, and for flat thin plates, the **Perpendicular Axis Theorem** lets you sum two perpendicular in-plane axes ($I_x + I_y$) to grab $I_z$ instantly!

#### Step-by-Step Concept Mechanism
1. **Parallel Axis Theorem (Works for ALL 1D, 2D, and 3D Bodies!):**
   - For any axis parallel to an axis passing through the **centre of mass (COM)** at perpendicular distance $d$:
     $$I = I_{\text{cm}} + Md^2$$
   - *Crucial warning:* One of the two axes **MUST pass through the COM**! (You cannot jump directly between two non-COM axes as $I_B = I_A + Md_{AB}^2$!)
   - **Radius of gyration form:** $K^2 = K_{\text{cm}}^2 + d^2$.
   - **Instant tangent results:**
     - Solid sphere about tangent: $\frac{2}{5}MR^2 + MR^2 = \frac{7}{5}MR^2$.
     - Hollow sphere about tangent: $\frac{2}{3}MR^2 + MR^2 = \frac{5}{3}MR^2$.
     - Disc about tangent in its own plane: $\frac{MR^2}{4} + MR^2 = \frac{5}{4}MR^2$.
     - Ring about tangent in its own plane: $\frac{MR^2}{2} + MR^2 = \frac{3}{2}MR^2$.
     - Disc about tangent $\perp$ its plane: $\frac{MR^2}{2} + MR^2 = \frac{3}{2}MR^2$.
     - Ring about tangent $\perp$ its plane: $MR^2 + MR^2 = 2MR^2$.
2. **Perpendicular Axis Theorem (STRICTLY for Flat 2D Laminae Only!):**
   - If a thin flat plate lies in the $x$-$y$ plane, with $x$ and $y$ axes perpendicular to each other in that plane and meeting at point $O$:
     $$I_z = I_x + I_y$$
   - **NEVER** apply this to 3D bodies like spheres or cylinders!
   - By symmetry ($I_x = I_y = I_d$):
     - Ring: $MR^2 = 2I_d \implies I_d = \frac{MR^2}{2}$.
     - Disc: $\frac{MR^2}{2} = 2I_d \implies I_d = \frac{MR^2}{4}$.
     - Square plate (side $a$): $I_z = \frac{Ma^2}{6} \implies$ any axis through centre in the plane (even along a diagonal!) has $I = \frac{Ma^2}{12}$!
3. **Cavity (Cutout) Method for Moment of Inertia:**
   - Simply **subtract** the cavity's moment of inertia about the **EXACT SAME target axis**!
     $$I_{\text{remaining}} = I_{\text{whole, axis}} - I_{\text{cavity, SAME axis}}$$
   - *(Use Parallel Axis Theorem to shift the cavity's $I_{\text{cm}}$ to the target axis BEFORE subtracting!)*

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Parallel Axis Theorem (3D), Perpendicular Axis (2D) &amp; Cavity Rule</text>
  <!-- Left: Parallel Axis -->
  <ellipse cx="106" cy="126" rx="64" ry="42" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="94" y1="62" x2="94" y2="188" stroke="#0F9D58" stroke-width="2.4"/>
  <line x1="150" y1="62" x2="150" y2="188" stroke="#DC2626" stroke-width="2.4"/>
  <circle cx="94" cy="126" r="4" fill="#0F9D58"/>
  <line x1="94" y1="126" x2="150" y2="126" stroke="#B8860B" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="122" y="119" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#B8860B">d</text>
  <text x="94" y="55" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#0F9D58">COM axis</text>
  <text x="150" y="55" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#DC2626">Parallel</text>
  <text x="114" y="208" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">I = I_cm + M d&#x00B2;</text>
  <text x="114" y="226" text-anchor="middle" font-size="9" fill="#64748B">(Any 1D / 2D / 3D body)</text>
  <!-- Divider 1 -->
  <line x1="216" y1="46" x2="216" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Perpendicular Axis -->
  <polygon points="264,148 394,148 364,104 234,104" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="314" y1="126" x2="404" y2="126" stroke="#2563EB" stroke-width="2"/>
  <line x1="314" y1="126" x2="294" y2="96" stroke="#2563EB" stroke-width="2"/>
  <line x1="314" y1="56" x2="314" y2="178" stroke="#DC2626" stroke-width="2.4"/>
  <text x="408" y="130" font-size="9.5" font-weight="bold" fill="#2563EB">x</text>
  <text x="286" y="92" font-size="9.5" font-weight="bold" fill="#2563EB">y</text>
  <text x="322" y="66" font-size="9.5" font-weight="bold" fill="#DC2626">z (&#x22A5; plane)</text>
  <text x="320" y="208" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">I_z = I_x + I_y</text>
  <text x="320" y="226" text-anchor="middle" font-size="9" fill="#64748B">(STRICTLY 2D flat laminae!)</text>
  <!-- Divider 2 -->
  <line x1="430" y1="46" x2="430" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Cavity MOI -->
  <circle cx="534" cy="118" r="52" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="2"/>
  <circle cx="560" cy="118" r="24" fill="#FFFFFF" fill-opacity="0.88" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/>
  <circle cx="534" cy="118" r="3.5" fill="#2563EB"/>
  <text x="534" y="110" text-anchor="middle" font-size="8.4" fill="#2563EB">O</text>
  <text x="560" y="122" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#DC2626">-m</text>
  <text x="534" y="196" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">I = I_whole - (I_c,cm + m d&#x00B2;)</text>
  <text x="534" y="216" text-anchor="middle" font-size="9" fill="#64748B">Both evaluated about SAME axis O</text>
</svg>

#### Formulas, Symbols & Conditions
- **Parallel axis theorem:** $I = I_{\text{cm}} + Md^2$ ($K^2 = K_{\text{cm}}^2 + d^2$)
- **Perpendicular axis theorem (2D lamina only):** $I_z = I_x + I_y$
- **Cavity MOI:** $I_{\text{rem}} = I_{\text{whole}} - (I_{c,\text{cm}} + m_c d^2)$
- **Composite system:** $I_{\text{total}} = I_1 + I_2 + \dots$ about the same common axis

#### Common Mistakes & Traps
1. **Applying Perpendicular Axis Theorem to a sphere or cylinder:** It works *only* for infinitely thin flat sheets lying in one plane!
2. **Shifting from a non-COM axis directly using $I_2 = I_1 + Md^2$:** Always jump *back to the COM* first ($I_1 \to I_{\text{cm}} \to I_2$)!
3. **Forgetting the $+m_c d^2$ shift for an off-centre cavity:** Simply subtracting $\frac{1}{2}m_c r^2$ works *only* for a concentric hole!
4. **Treating $M$ as the *remaining* mass in $I_{\text{whole}}$:** Use the **original full mass $M_0$** for $I_{\text{whole}}$ and the cavity mass $m_c$ for $I_{\text{cavity}}$!
5. **Forgetting cylinder end-vs-length axes:** A rod/cylinder of radius $R$ and length $L$ **along** its axis has $\frac{1}{2}mR^2$; **perpendicular** to its length through midpoint has $\frac{1}{4}mR^2 + \frac{1}{12}mL^2$!

#### JEE Main Speed Shortcuts
- **Disc ($M, R$) with tangent hole of radius $R/2$ (through original centre O):** Cavity mass $= M/4$, $d = R/2$, $I_c = \frac{3}{32}MR^2$, so $I_{\text{rem}} = \frac{13}{32}MR^2$!
- **Square plate:** About *any* line in its plane passing through the centre, $I = \frac{Ma^2}{12}$ (always!).

---

### Solved Examples (Topic 5.3)

#### Example 1 (Class 10 Foundation — Disc About Tangent in Its Plane)
Find the moment of inertia of a uniform circular disc ($M, R$) about a tangent lying in its own plane.
- **Solution:**
  1. Parallel axis in the plane passing through COM is a diameter: $I_{\text{cm}} = \frac{MR^2}{4}$.
  2. Shift by $d = R$: $I = \frac{MR^2}{4} + MR^2 = \frac{5}{4}MR^2$.

#### Example 2 (Intermediate — Rod About a Point $L/4$ From One End)
Find the moment of inertia of a thin rod ($M, L$) about a perpendicular axis passing through a point $\frac{L}{4}$ from one end.
- **Solution:**
  1. Distance from COM (at $L/2$) is $d = \frac{L}{2} - \frac{L}{4} = \frac{L}{4}$.
  2. $I = \frac{ML^2}{12} + M\left(\frac{L}{4}\right)^2 = \frac{ML^2}{12} + \frac{ML^2}{16} = \frac{7}{48}ML^2$.

#### Example 3 (Intermediate — Three Rods Forming a Triangle)
Three identical thin rods, each of mass $M$ and length $L$, form an equilateral triangle. Find $I$ about an axis passing through one vertex perpendicular to the plane.
- **Solution:**
  1. Two rods touch the vertex (axis through their ends): $2 \times \frac{ML^2}{3} = \frac{2}{3}ML^2$.
  2. Third rod's midpoint is at perpendicular distance $d = \frac{\sqrt{3}}{2}L$: $I_3 = \frac{ML^2}{12} + M\left(\frac{3L^2}{4}\right) = \frac{5}{6}ML^2$.
  3. Total: $I = \frac{2}{3}ML^2 + \frac{5}{6}ML^2 = \frac{3}{2}ML^2$.

#### Example 4 (JEE Level — Square Plate Diagonal Axis)
Find the moment of inertia of a uniform square lamina of mass $M$ and side $a$ about one of its diagonals.
- **Solution:**
  1. Both diagonals are mutually perpendicular axes in the plane passing through the centre: $I_{d1} = I_{d2} = I_d$.
  2. By Perpendicular Axis Theorem: $I_z = I_{d1} + I_{d2} = 2I_d$.
  3. Since $I_z = \frac{M(a^2 + a^2)}{12} = \frac{Ma^2}{6}$, we get $I_d = \frac{Ma^2}{12}$.

#### Example 5 (JEE Main Level — Shifting Between Two Non-COM Axes)
A solid sphere of mass $2\text{ kg}$ and radius $1\text{ m}$ has $I_1 = \frac{14}{5}\text{ kg}\cdot\text{m}^2$ about a tangent. Find its moment of inertia about an axis passing $2\text{ m}$ from the centre.
- **Solution:**
  1. First go *back* to COM: $I_{\text{cm}} = \frac{2}{5}MR^2 = \frac{4}{5}\text{ kg}\cdot\text{m}^2$.
  2. Now apply Parallel Axis Theorem from COM: $I_2 = \frac{4}{5} + 2(2^2) = 0.8 + 8 = 8.8\text{ kg}\cdot\text{m}^2$.

---

### Try These (Topic 5.3)

1. **[Conceptual]** The Perpendicular Axis Theorem ($I_z = I_x + I_y$) is valid for:
a) Solid spheres
b) Solid cylinders
c) Flat thin laminar bodies lying in the $x$-$y$ plane
d) Any rigid body of any shape

2. **[Conceptual]** The moment of inertia of a solid sphere ($M, R$) about a tangent to its surface is:
a) $\frac{2}{5}MR^2$
b) $\frac{5}{3}MR^2$
c) $\frac{7}{5}MR^2$
d) $\frac{3}{2}MR^2$

3. **[Conceptual]** The moment of inertia of a circular ring ($M, R$) about a tangent **perpendicular** to its plane is:
a) $MR^2$
b) $\frac{3}{2}MR^2$
c) $2MR^2$
d) $\frac{5}{4}MR^2$

4. **[Conceptual]** The moment of inertia of a circular disc ($M, R$) about a tangent **in its own plane** is:
a) $\frac{3}{4}MR^2$
b) $\frac{5}{4}MR^2$
c) $\frac{3}{2}MR^2$
d) $2MR^2$

5. **[Conceptual]** The moment of inertia of a body is **minimum** about an axis passing through:
a) One of its corners
b) Its tangent
c) Its centre of mass (for a given axis orientation)
d) Any point outside the body

6. **[Conceptual]** A uniform square plate (mass $M$, side $a$) rotates about a diagonal. Its moment of inertia is:
a) $\frac{Ma^2}{6}$
b) $\frac{Ma^2}{12}$
c) $\frac{Ma^2}{3}$
d) $\frac{Ma^2}{4}$

7. **[Conceptual]** Two identical hollow spheres ($M, R$) touch each other. Their combined $I$ about the common tangent passing through the point of contact is:
a) $\frac{4}{3}MR^2$
b) $\frac{10}{3}MR^2$
c) $\frac{14}{5}MR^2$
d) $2MR^2$

8. **[Conceptual]** A uniform rod ($M, L$) has a point mass $M$ stuck to its far end. Its total $I$ about a perpendicular axis through its *other* end is:
a) $\frac{1}{3}ML^2$
b) $\frac{2}{3}ML^2$
c) $\frac{4}{3}ML^2$
d) $\frac{5}{3}ML^2$

9. **[Conceptual]** A thin hollow cylinder ($M, R$) has $I_{\text{cm}} = MR^2$ about its symmetry axis. About a generator line lying on its curved surface, its $I$ is:
a) $\frac{3}{2}MR^2$
b) $2MR^2$
c) $\frac{5}{2}MR^2$
d) $MR^2$

10. **[Conceptual]** For a radius of gyration $K_{\text{cm}}$ about the COM axis, the radius of gyration $K$ about a parallel axis at distance $d$ is:
a) $K_{\text{cm}} + d$
b) $\sqrt{K_{\text{cm}}^2 + d^2}$
c) $\sqrt{K_{\text{cm}}^2 - d^2}$
d) $K_{\text{cm}}^2 + d^2$

11. **[JEE Main 2026 Jan — 23 January Shift 1]** The moment of inertia of a square loop made of four uniform solid cylinders, each having radius $R$ and length $L$ ($R < L$), about an axis passing through the midpoints of opposite sides (total mass of the entire loop is $M$) is:
a) $\frac{3}{4}MR^2 + \frac{7}{12}ML^2$
b) $\frac{3}{8}MR^2 + \frac{1}{6}ML^2$
c) $\frac{3}{4}MR^2 + \frac{1}{6}ML^2$
d) $\frac{3}{8}MR^2 + \frac{7}{12}ML^2$

12. **[JEE Main 2026 Jan — 22 January Shift 1]** A solid sphere of mass $5\text{ kg}$ and radius $10\text{ cm}$ is kept in contact with another solid sphere of mass $10\text{ kg}$ and radius $20\text{ cm}$. The moment of inertia of this pair of spheres about the tangent passing through the point of contact is:
a) $0.72\text{ kg}\cdot\text{m}^2$
b) $0.36\text{ kg}\cdot\text{m}^2$
c) $0.18\text{ kg}\cdot\text{m}^2$
d) $0.63\text{ kg}\cdot\text{m}^2$

13. **[JEE Main 2026 Jan — 28 January Shift 1]** A solid sphere of radius $10\text{ cm}$ rotates about an axis at a distance of $15\text{ cm}$ from its centre. The radius of gyration about this axis is $\sqrt{n}\text{ cm}$. The value of $n$ is:
a) $225$
b) $250$
c) $265$
d) $285$

14. **[JEE Main 2025 Apr]** Let $M$ and $R$ be the mass and radius of a uniform circular disc. A small circular disc of radius $\frac{R}{3}$ (touching the outer rim of the bigger disc) is removed from it. The moment of inertia of the remaining part about an axis passing through the centre $O$ and perpendicular to the plane of the disc is $\frac{4}{x}MR^2$. The value of $x$ is:
a) $6$
b) $8$
c) $9$
d) $12$

15. **[JEE Main 2025 Jan]** A uniform circular disc of radius $R$ and mass $M$ rotates about an axis perpendicular to its plane passing through its centre. A small circular part of radius $\frac{R}{2}$ (passing through the centre and tangent to the rim) is removed. The moment of inertia of the remaining part about the original axis is:
a) $\frac{7}{16}MR^2$
b) $\frac{9}{32}MR^2$
c) $\frac{17}{32}MR^2$
d) $\frac{13}{32}MR^2$

### Answer Key (Topic 5.3)
1. c
2. c
3. c
4. b
5. c
6. b
7. b
8. c
9. b
10. b
11. b
12. d
13. c
14. c
15. d

### Step-by-Step Solutions (Topic 5.3)
1. **c:** Perpendicular axis theorem holds strictly for planar (2D) thin sheets.
2. **c:** $I = \frac{2}{5}MR^2 + MR^2 = \frac{7}{5}MR^2$.
3. **c:** $I = MR^2 + MR^2 = 2MR^2$.
4. **b:** $I = \frac{1}{4}MR^2 + MR^2 = \frac{5}{4}MR^2$.
5. **c:** Since $I = I_{\text{cm}} + Md^2$ and $Md^2 \ge 0$, $I$ is minimum when $d = 0$ (through COM).
6. **b:** By Perpendicular Axis Theorem, $2I_d = \frac{Ma^2}{6} \implies I_d = \frac{Ma^2}{12}$.
7. **b:** Each hollow sphere about its tangent has $\frac{5}{3}MR^2$; two give $\frac{10}{3}MR^2$.
8. **c:** Rod end $\frac{1}{3}ML^2$ + point mass $ML^2 = \frac{4}{3}ML^2$.
9. **b:** Parallel shift by $d = R$: $I = MR^2 + MR^2 = 2MR^2$.
10. **b:** Divide $I = I_{\text{cm}} + Md^2$ by $M$: $K^2 = K_{\text{cm}}^2 + d^2 \implies K = \sqrt{K_{\text{cm}}^2 + d^2}$.
11. **b:** Each cylinder has mass $m_c = \frac{M}{4}$. Two cylinders pierced at midpoints (perpendicular to length): $2\left(\frac{m_c R^2}{4} + \frac{m_c L^2}{12}\right)$. Two parallel cylinders at distance $\frac{L}{2}$: $2\left(\frac{m_c R^2}{2} + m_c\frac{L^2}{4}\right)$. Summing: $m_c\left(\frac{3}{2}R^2 + \frac{2}{3}L^2\right) = \frac{M}{4}\left(\frac{3}{2}R^2 + \frac{2}{3}L^2\right) = \frac{3}{8}MR^2 + \frac{1}{6}ML^2$.
12. **d:** Tangent MOI for solid sphere is $\frac{7}{5}mr^2$. Sphere 1: $\frac{7}{5}(5)(0.1)^2 = 0.07$. Sphere 2: $\frac{7}{5}(10)(0.2)^2 = 0.56$. Total $= 0.07 + 0.56 = 0.63\text{ kg}\cdot\text{m}^2$.
13. **c:** $K^2 = K_{\text{cm}}^2 + d^2 = \frac{2}{5}(10)^2 + 15^2 = 40 + 225 = 265 \implies n = 265$.
14. **c:** Cavity mass $= \frac{M}{9}$, centre distance $d = R - \frac{R}{3} = \frac{2R}{3}$. $I_c = \frac{1}{2}\left(\frac{M}{9}\right)\left(\frac{R^2}{9}\right) + \left(\frac{M}{9}\right)\left(\frac{4R^2}{9}\right) = \frac{9MR^2}{162} = \frac{MR^2}{18}$. Remaining: $\frac{1}{2}MR^2 - \frac{1}{18}MR^2 = \frac{8}{18}MR^2 = \frac{4}{9}MR^2 \implies x = 9$.
15. **d:** Cavity mass $= \frac{M}{4}$, $d = \frac{R}{2}$. $I_c = \frac{1}{2}\left(\frac{M}{4}\right)\left(\frac{R^2}{4}\right) + \left(\frac{M}{4}\right)\left(\frac{R^2}{4}\right) = \frac{3}{32}MR^2$. Remaining: $\frac{1}{2}MR^2 - \frac{3}{32}MR^2 = \frac{13}{32}MR^2$.

---

## Topic 5.4: Torque, Rotational Equilibrium & Rotational Newton's Second Law

### Full Detailed Explanation

#### Everyday Intuition
Try pushing a heavy wooden door open right next to the hinges—you have to shove with huge force! Now push the exact same door at the outer handle with just two fingers—it swings wide effortlessly! That "turning effectiveness" of a force is **torque** ($\vec{\tau}$): it grows both with how hard you push ($F$) AND how far from the hinge you push ($r_\perp$). Just as unbalanced force launches linear acceleration ($\vec{F} = m\vec{a}$), unbalanced torque launches angular acceleration ($\vec{\tau} = I\vec{\alpha}$)!

#### Step-by-Step Concept Mechanism
1. **Torque ($\vec{\tau}$ — Moment of a Force):**
   - Cross product of position vector $\vec{r}$ (drawn **from pivot $O$ to the point where $\vec{F}$ acts**) and force $\vec{F}$:
     $$\vec{\tau} = \vec{r} \times \vec{F} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ x & y & z \\ F_x & F_y & F_z \end{vmatrix}, \qquad |\vec{\tau}| = rF\sin\theta = F\,r_\perp$$
   - SI unit: $\text{N}\cdot\text{m}$ (NEVER write "joule" for torque, even though dimensions match!).
   - **Sign rule:** Anticlockwise (out of page, $+\hat{k}$) is **positive**; clockwise (into page, $-\hat{k}$) is **negative**.
   - **Also valid:** $\vec{\tau} = \frac{d\vec{L}}{dt} = \frac{d(\vec{r}\times\vec{p})}{dt} = \vec{r}\times\frac{d\vec{p}}{dt} = I\vec{\alpha}$ (about a fixed axis through $O$ or through COM).
2. **Conditions for Complete Equilibrium of a Rigid Body:**
   - **Translational equilibrium:** $\sum \vec{F} = \vec{0}$ (COM does not accelerate).
   - **Rotational equilibrium:** $\sum \vec{\tau} = \vec{0}$ (body does not spin faster).
   - *Golden trick:* When $\sum \vec{F} = \vec{0}$, net torque is zero about **ANY** point! Pick your pivot directly at the point where an **unknown** force (like ground reaction or hinge force) acts—so its torque vanishes completely!
3. **Rotational Dynamics ($\tau = I\alpha$) & Heavy Pulleys:**
   - **Falling rod hinged at one end:** Initially horizontal, $\tau = mg\frac{L}{2}$ and $I = \frac{ML^2}{3} \implies \alpha_0 = \frac{3g}{2L}$!
     - Acceleration of **COM** at instant of release: $a_{\text{cm}} = \alpha_0\frac{L}{2} = \frac{3g}{4}$.
     - Acceleration of **free tip**: $a_{\text{tip}} = \alpha_0 L = \frac{3g}{2} > g$ (tip drops faster than free fall!).
     - Instant tension when one of two end strings is cut: $mg - T = m\left(\frac{3g}{4}\right) \implies T = \frac{mg}{4}$!
   - **Atwood machine with massive pulley (mass $M$, radius $R$, moment $I$):**
     $$a = \frac{(m_2 - m_1)g}{m_1 + m_2 + \frac{I}{R^2}}$$
     *(Pulley adds effective inertia $\frac{I}{R^2}$! For a disc pulley, $\frac{I}{R^2} = \frac{M}{2}$; for a ring, $\frac{I}{R^2} = M$!)*
   - **Angular Impulse:** $\int \vec{\tau}\,dt = \Delta\vec{L} = I(\vec{\omega}_f - \vec{\omega}_i)$.
4. **Comparison of Linear and Rotational Motions (Exact 1-to-1 Map!):**
   - Displacement $x \leftrightarrow \theta$
   - Velocity $v \leftrightarrow \omega$
   - Acceleration $a \leftrightarrow \alpha$
   - Mass (inertia) $m \leftrightarrow I$
   - Force $F = ma \leftrightarrow$ Torque $\tau = I\alpha$
   - Momentum $p = mv \leftrightarrow$ Angular momentum $L = I\omega$
   - Kinetic energy $\frac{1}{2}mv^2 \leftrightarrow \frac{1}{2}I\omega^2$
   - Work $W = F\,dx \leftrightarrow W = \tau\,d\theta$
   - Power $P = Fv \leftrightarrow P = \tau\omega$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP54B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP54G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP54R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Torque Lever Arm, Rod Cut-String Instant &amp; Massive Pulley</text>
  <!-- Left: Lever arm -->
  <circle cx="52" cy="146" r="5" fill="#B8860B"/>
  <text x="44" y="166" font-size="9.5" font-weight="bold" fill="#B8860B">O</text>
  <line x1="52" y1="146" x2="178" y2="146" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
  <line x1="178" y1="146" x2="210" y2="76" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arrP54R)"/>
  <text x="206" y="70" font-size="10" font-weight="bold" fill="#DC2626">F</text>
  <line x1="178" y1="146" x2="178" y2="86" stroke="#0F9D58" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arrP54G)"/>
  <text x="150" y="102" font-size="9.5" font-weight="bold" fill="#0F9D58">F sin&#x03B8;</text>
  <text x="115" y="138" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#2563EB">r</text>
  <text x="188" y="138" font-size="9" fill="currentColor">&#x03B8;</text>
  <text x="128" y="198" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">&#x03C4; = r &#x00D7; F = r F sin&#x03B8;</text>
  <text x="128" y="218" text-anchor="middle" font-size="9.2" fill="#64748B">Unit: N&#x00B7;m (NOT joule!)</text>
  <!-- Divider 1 -->
  <line x1="232" y1="46" x2="232" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Cut-string rod -->
  <line x1="276" y1="62" x2="276" y2="112" stroke="#0F9D58" stroke-width="2"/>
  <rect x="272" y="112" width="128" height="12" rx="2" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.6"/>
  <line x1="396" y1="62" x2="396" y2="112" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="3,3"/>
  <text x="396" y="54" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">Cut!</text>
  <text x="266" y="88" text-anchor="end" font-size="9.5" font-weight="bold" fill="#0F9D58">T</text>
  <line x1="336" y1="124" x2="336" y2="162" stroke="#DC2626" stroke-width="2" marker-end="url(#arrP54R)"/>
  <text x="344" y="156" font-size="9.4" font-weight="bold" fill="#DC2626">mg</text>
  <text x="336" y="190" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">&#x03B1; = 3g / (2L), a_cm = 3g/4</text>
  <text x="336" y="210" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#0F9D58">Instant T = mg / 4</text>
  <!-- Divider 2 -->
  <line x1="436" y1="46" x2="436" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Massive Pulley -->
  <circle cx="536" cy="94" r="26" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="2.4"/>
  <circle cx="536" cy="94" r="3" fill="#B8860B"/>
  <line x1="510" y1="94" x2="510" y2="146" stroke="#2563EB" stroke-width="2"/>
  <line x1="562" y1="94" x2="562" y2="136" stroke="#2563EB" stroke-width="2"/>
  <rect x="496" y="146" width="28" height="24" rx="2" fill="#0F9D58" fill-opacity="0.15" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="510" y="162" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">m1</text>
  <rect x="548" y="136" width="28" height="30" rx="2" fill="#DC2626" fill-opacity="0.15" stroke="#DC2626" stroke-width="1.5"/>
  <text x="562" y="155" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">m2</text>
  <text x="498" y="122" text-anchor="end" font-size="9.4" font-weight="bold" fill="#2563EB">T1</text>
  <text x="572" y="122" font-size="9.4" font-weight="bold" fill="#2563EB">T2&#x2260;T1</text>
  <text x="536" y="198" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">a = (m2-m1)g / (m1+m2+I/R&#x00B2;)</text>
  <text x="536" y="218" text-anchor="middle" font-size="9.1" fill="#64748B">Disc pulley adds M/2</text>
</svg>

#### Formulas, Symbols & Conditions
- **Torque:** $\vec{\tau} = \vec{r}\times\vec{F}$; **Rotational 2nd law:** $\tau = I\alpha$
- **Equilibrium:** $\sum \vec{F} = \vec{0}$ and $\sum \vec{\tau} = \vec{0}$
- **Massive pulley Atwood:** $a = \frac{(m_2 - m_1)g}{m_1 + m_2 + I/R^2}$; **tensions are UNEQUAL** ($T_2 > T_1$)!
- **Rotational power:** $P = \tau\omega$; **Work:** $W = \int \tau\,d\theta$

#### Common Mistakes & Traps
1. **Computing $\vec{F}\times\vec{r}$ instead of $\vec{r}\times\vec{F}$:** Cross product is anti-commutative! Reversing order flips every sign!
2. **Assuming $T_1 = T_2$ over a *massive* pulley:** A heavy pulley needs net torque $(T_2 - T_1)R = I\alpha \neq 0$, so tensions on the two sides MUST differ!
3. **Writing $T = mg/2$ immediately after cutting one string of a horizontal rod:** The rod begins rotating immediately, so its COM accelerates at $\frac{3g}{4}$ downward, slashing tension instantly to **$\frac{mg}{4}$**!
4. **Assuming zero net force automatically guarantees zero net torque:** A force **couple** ($+F$ and $-F$ acting along different parallel lines) has $\vec{F}_{\text{net}} = \vec{0}$ yet $\tau = Fd \neq 0$!
5. **Forgetting to convert dyne·cm to N·m or rpm to rad/s:** $1\text{ N}\cdot\text{m} = 10^7\text{ dyne}\cdot\text{cm}$!

#### JEE Main Speed Shortcuts
- **For $\theta(t)$ power:** $\omega = \theta'$, $\alpha = \theta''$, $P = I\alpha\omega$ directly!
- **Pulley block drop speed via energy:** $(m_2 - m_1)gh = \frac{1}{2}\left(m_1 + m_2 + \frac{I}{R^2}\right)v^2$!
- **Balanced metre scale:** Always take torque directly about the knife-edge fulcrum!

---

### Solved Examples (Topic 5.4)

#### Example 1 (Class 10 Foundation — Torque Cross Product)
A force $\vec{F} = (3\hat{i} + 2\hat{j})\text{ N}$ acts at point $(2, 4, 0)\text{ m}$. Find the torque about the origin.
- **Solution:**
  $$\vec{\tau} = (2\hat{i} + 4\hat{j})\times(3\hat{i} + 2\hat{j}) = (4 - 12)\hat{k} = -8\hat{k}\text{ N}\cdot\text{m}$$
  (Magnitude $8\text{ N}\cdot\text{m}$ clockwise.)

#### Example 2 (Intermediate — Balancing a Uniform Beam on a Fulcrum)
A uniform $1\text{ m}$ stick of mass $200\text{ g}$ (COM at $50\text{ cm}$) balances on a wedge at the $30\text{ cm}$ mark when a mass $m$ hangs at the $10\text{ cm}$ mark. Find $m$.
- **Solution:**
  1. Balance torque about the $30\text{ cm}$ mark: $m(30 - 10) = 200(50 - 30) \implies 20m = 200(20) \implies m = 200\text{ g}$.

#### Example 3 (Intermediate — Couple Torque)
Two equal and opposite forces of $15\text{ N}$ act tangentially at opposite ends of a steering wheel of diameter $0.4\text{ m}$. Find the net force and net torque.
- **Solution:**
  1. Net force $= 15 - 15 = 0\text{ N}$.
  2. Couple torque $= F \times d = 15 \times 0.4 = 6\text{ N}\cdot\text{m}$.

#### Example 4 (JEE Level — Falling Mass Attached to a Heavy Disc Pulley)
A $2\text{ kg}$ mass hangs from a light cord wound around a fixed solid disc pulley ($M = 4\text{ kg}$, $R = 0.2\text{ m}$, $g = 10\text{ m/s}^2$). Find the acceleration of the mass and tension in the cord.
- **Solution:**
  1. Effective pulley inertia: $\frac{I}{R^2} = \frac{M}{2} = 2\text{ kg}$.
  2. $a = \frac{mg}{m + M/2} = \frac{20}{2 + 2} = 5\text{ m/s}^2$.
  3. Tension: $T = m(g - a) = 2(10 - 5) = 10\text{ N}$.

#### Example 5 (JEE Main Level — Leaning Ladder Equilibrium)
A uniform ladder of length $L$ and weight $W$ leans against a smooth vertical wall at angle $\theta$ with a rough horizontal floor. Find the friction force from the floor.
- **Solution:**
  1. Forces: $N_f = W$ (vertical), $f = N_w$ (horizontal).
  2. Torque about bottom contact on floor: $W\left(\frac{L}{2}\cos\theta\right) = N_w(L\sin\theta) \implies N_w = \frac{W}{2}\cot\theta$.
  3. Therefore $f = \frac{W}{2}\cot\theta$.

---

### Try These (Topic 5.4)

1. **[Conceptual]** The SI unit of torque is:
a) $\text{J}$
b) $\text{N}\cdot\text{m}$
c) $\text{N/m}$
d) $\text{kg}\cdot\text{m/s}^2$

2. **[Conceptual]** A force $\vec{F}$ passes directly through the pivot point $O$. Its torque about $O$ is:
a) Maximum
b) Half of $rF$
c) Zero
d) Negative

3. **[Conceptual]** A force couple consists of two equal and opposite forces acting along different parallel lines. For a couple:
a) Net force $\neq 0$, net torque $= 0$
b) Net force $= 0$, net torque $\neq 0$
c) Both are zero
d) Both are non-zero

4. **[Conceptual]** A uniform rod of mass $M$ and length $L$ hinged smoothly at one end is released from horizontal rest. Its initial angular acceleration is:
a) $\frac{g}{L}$
b) $\frac{3g}{2L}$
c) $\frac{2g}{3L}$
d) $\frac{3g}{L}$

5. **[Conceptual]** In Q4, the initial downward linear acceleration of the **free tip** of the rod is:
a) $\frac{g}{2}$
b) $\frac{3g}{4}$
c) $g$
d) $\frac{3g}{2}$

6. **[Conceptual]** A torque of $10\text{ N}\cdot\text{m}$ acts on a wheel of moment of inertia $2\text{ kg}\cdot\text{m}^2$. Its angular acceleration is:
a) $2\text{ rad/s}^2$
b) $5\text{ rad/s}^2$
c) $10\text{ rad/s}^2$
d) $20\text{ rad/s}^2$

7. **[Conceptual]** A cord is wound around a heavy uniform disc pulley ($M, R$) mounted on a smooth axle, and a hanging mass $m$ pulls it downward. Compared to a massless pulley, the acceleration of $m$ is:
a) Larger
b) Smaller
c) Equal
d) Zero

8. **[Conceptual]** Which quantity is the rotational analogue of **mass** in Newton's second law?
a) Angular velocity
b) Torque
c) Moment of inertia
d) Angular momentum

9. **[Conceptual]** A uniform rod of length $L$ is held horizontally by two vertical strings at its ends. The **instant** the right string is cut, the tension in the left string drops from $\frac{mg}{2}$ to:
a) $0$
b) $\frac{mg}{4}$
c) $\frac{mg}{2}$
d) $mg$

10. **[Conceptual]** A torque $\tau = 5\text{ N}\cdot\text{m}$ keeps a flywheel spinning at constant angular velocity $\omega = 20\text{ rad/s}$. The power delivered is:
a) $4\text{ W}$
b) $25\text{ W}$
c) $100\text{ W}$
d) $400\text{ W}$

11. **[JEE Main 2026 Jan — 21 January Shift 1]** A uniform rod of mass $m$ and length $l$ is suspended horizontally by two identical inextensible light vertical strings attached at its ends. The tension in one string immediately after the other string is cut is:
a) $\frac{mg}{4}$
b) $\frac{mg}{2}$
c) $\frac{mg}{3}$
d) $mg$

12. **[JEE Main 2025 Apr]** A wheel of radius $0.2\text{ m}$ rotates freely about its centre when a string wrapped over its rim is pulled by a tangential force of $10\text{ N}$. The established torque produces an angular acceleration of $2\text{ rad/s}^2$. The moment of inertia of the wheel is:
a) $0.5\text{ kg}\cdot\text{m}^2$
b) $1.0\text{ kg}\cdot\text{m}^2$
c) $2.0\text{ kg}\cdot\text{m}^2$
d) $4.0\text{ kg}\cdot\text{m}^2$

13. **[JEE Main 2025 Apr]** Which of the following are correct expressions for torque $\vec{\tau}$ acting on a body?
B. $\vec{\tau} = \frac{d}{dt}(\vec{r}\times\vec{p})$
C. $\vec{\tau} = \vec{r}\times\frac{d\vec{p}}{dt}$
D. $\vec{\tau} = I\vec{\alpha}$ (about a fixed symmetry axis)
E. $\vec{\tau} = \vec{r}\times\vec{F}$
Choose the correct answer:
a) B, D and E Only
b) C and D Only
c) B, C, D and E Only
d) D and E Only

14. **[JEE Main 2025 Jan]** The torque due to the force $(2\hat{i} + \hat{j} + 2\hat{k})\text{ N}$ about the origin, acting on a particle whose position vector is $(\hat{i} + \hat{j} + \hat{k})\text{ m}$, is:
a) $\hat{i} - \hat{k}$
b) $\hat{i} + \hat{k}$
c) $\hat{j} + \hat{k}$
d) $\hat{i} - \hat{j} + \hat{k}$

15. **[JEE Main 2025 Jan]** The coordinates of a particle with respect to the origin are $(1, 1, 1)\text{ m}$. If a force $\vec{F} = (\hat{i} - \hat{j} + \hat{k})\text{ N}$ acts on the particle, then the magnitude of the torque (with respect to the origin) in the $z$-direction (in $\text{N}\cdot\text{m}$) is:
a) $0$
b) $1$
c) $2$
d) $3$

### Answer Key (Topic 5.4)
1. b
2. c
3. b
4. b
5. d
6. b
7. b
8. c
9. b
10. c
11. a
12. b
13. c
14. a
15. c

### Step-by-Step Solutions (Topic 5.4)
1. **b:** Torque is expressed in newton-metre ($\text{N}\cdot\text{m}$); joule is reserved for energy/work.
2. **c:** Perpendicular lever arm $r_\perp = 0 \implies \tau = 0$.
3. **b:** Opposite equal forces give $\vec{F}_{\text{net}} = \vec{0}$, while offset lines produce $\tau = Fd \neq 0$.
4. **b:** $\alpha = \frac{\tau}{I} = \frac{mg(L/2)}{mL^2/3} = \frac{3g}{2L}$.
5. **d:** $a_{\text{tip}} = \alpha L = \frac{3g}{2} > g$!
6. **b:** $\alpha = \frac{\tau}{I} = \frac{10}{2} = 5\text{ rad/s}^2$.
7. **b:** Added rotational inertia $I/R^2$ in the denominator reduces $a$.
8. **c:** Moment of inertia $I$ resists angular acceleration exactly as mass $m$ resists linear acceleration.
9. **b:** Instant pivot at left end gives $\alpha = \frac{3g}{2L}$, $a_{\text{cm}} = \frac{3g}{4}$, so $T = mg - ma_{\text{cm}} = \frac{mg}{4}$.
10. **c:** $P = \tau\omega = 5 \times 20 = 100\text{ W}$.
11. **a:** About the remaining string end: $\tau = mg\frac{l}{2}$, $I = \frac{ml^2}{3} \implies \alpha = \frac{3g}{2l}$. COM acceleration is $a_{\text{cm}} = \alpha\frac{l}{2} = \frac{3g}{4}$. By Newton's 2nd law: $mg - T = m\left(\frac{3g}{4}\right) \implies T = \frac{mg}{4}$.
12. **b:** $\tau = FR = 10 \times 0.2 = 2\text{ N}\cdot\text{m}$. $I = \frac{\tau}{\alpha} = \frac{2}{2} = 1.0\text{ kg}\cdot\text{m}^2$.
13. **c:** All four expressions (B, C, D, E) are standard valid definitions/forms of torque (note $\frac{d}{dt}(\vec{r}\times\vec{p}) = \vec{v}\times m\vec{v} + \vec{r}\times\frac{d\vec{p}}{dt} = \vec{r}\times\vec{F}$).
14. **a:** $\vec{\tau} = (\hat{i}+\hat{j}+\hat{k})\times(2\hat{i}+\hat{j}+2\hat{k}) = (2-1)\hat{i} - (2-2)\hat{j} + (1-2)\hat{k} = \hat{i} - \hat{k}$.
15. **c:** $\tau_z = xF_y - yF_x = (1)(-1) - (1)(1) = -2\text{ N}\cdot\text{m} \implies |\tau_z| = 2\text{ N}\cdot\text{m}$.

---

## Topic 5.5: Angular Momentum, Conservation & Pure Rolling Motion

### Full Detailed Explanation

#### Everyday Intuition
Watch an ice skater spinning slowly with arms stretched wide: the moment she pulls her arms tightly to her chest, she turns into a dizzying blur! Nobody pushed her—she simply shrank her moment of inertia $I$, forcing her spin rate $\omega$ to skyrocket so that **$L = I\omega$ stays perfectly constant**! Now watch a bicycle wheel rolling down a street without skidding: its very *bottom* point touching the road is momentarily **dead still ($v = 0$)**, its *centre* glides at $v$, and its *top* zooms forward at **$2v$**!

#### Step-by-Step Concept Mechanism
1. **Angular Momentum ($\vec{L}$):**
   - For a particle: $\vec{L} = \vec{r}\times\vec{p} = m(\vec{r}\times\vec{v})$, magnitude $L = mvr_\perp = mvr\sin\theta$.
   - *Axial vector (pseudovector):* Under spatial inversion $\vec{r} \to -\vec{r}$ (which also sends $\vec{p} \to -\vec{p}$), $\vec{L}' = (-\vec{r})\times(-\vec{p}) = +\vec{L}$ — **does NOT flip sign**!
   - For a rigid body rotating about a symmetry axis: $L = I\omega$.
   - **Relative angular momentum:** For particle $A$ w.r.t. particle $B$: $\vec{L}_{A/B} = m_A(\vec{r}_A - \vec{r}_B)\times(\vec{v}_A - \vec{v}_B)$.
2. **Law of Conservation of Angular Momentum:**
   - Since $\vec{\tau}_{\text{ext}} = \frac{d\vec{L}}{dt}$, if net **external torque** about a fixed point/axis is zero:
     $$\vec{\tau}_{\text{ext}} = \vec{0} \implies \vec{L}_{\text{initial}} = \vec{L}_{\text{final}} \implies I_1\omega_1 = I_2\omega_2$$
   - *Examples:* Ice skater/ballet dancer, collapsing Earth/star ($T \propto R^2$ for fixed mass!), placing a second disc gently onto a spinning disc ($\omega_f = \frac{I_1\omega_1}{I_1 + I_2}$ — notice **rotational KE drops** due to friction heat, while $L$ stays conserved!).
3. **Rotational Kinetic Energy & Work–Energy:**
   $$K_{\text{rot}} = \frac{1}{2}I\omega^2 = \frac{L^2}{2I}$$
   *(If $I$ shrinks while $L$ is fixed, rotational KE **increases** because internal muscle/gravity work was done!)*
4. **Pure Rolling Motion (No Slipping: $v_{\text{cm}} = R\omega$, $a_{\text{cm}} = R\alpha$):**
   - **Velocity of any rim point** at angle $\theta$ from bottom contact: $v_P = 2v\sin(\theta/2)$!
     - **Bottom contact point ($A$):** $v_A = v - R\omega = 0$ (instantaneous centre of rotation!).
     - **Centre ($C$):** $v_C = v$.
     - **Level of centre (sides $P, Q$):** $v_P = \sqrt{v^2 + (R\omega)^2} = \sqrt{2}\,v$!
     - **Top point ($B$):** $v_B = v + R\omega = 2v$!
   - **Total Kinetic Energy in Pure Rolling:**
     $$K_{\text{total}} = \frac{1}{2}mv^2 + \frac{1}{2}I\omega^2 = \frac{1}{2}mv^2\left(1 + \frac{K^2}{R^2}\right)$$
     - Translation fraction: $\frac{K_{\text{trans}}}{K_{\text{total}}} = \frac{1}{1 + K^2/R^2}$; Rotation fraction: $\frac{K_{\text{rot}}}{K_{\text{total}}} = \frac{K^2/R^2}{1 + K^2/R^2}$.
5. **Pure Rolling Down a Rough Inclined Plane (Angle $\theta$):**
   - Acceleration, speed at bottom (height $h$, length $s$), and time:
     $$a = \frac{g\sin\theta}{1 + \frac{K^2}{R^2}}, \qquad v = \sqrt{\frac{2gh}{1 + \frac{K^2}{R^2}}}, \qquad t = \sqrt{\frac{2s}{a}}$$
   - **Race order (fastest first, independent of mass & radius!):**
     1. Sliding smooth block ($K^2/R^2 = 0$) — winner!
     2. **Solid sphere** ($K^2/R^2 = \frac{2}{5} = 0.40 \implies a = \frac{5}{7}g\sin\theta$)
     3. **Disc / solid cylinder** ($K^2/R^2 = \frac{1}{2} = 0.50 \implies a = \frac{2}{3}g\sin\theta$)
     4. **Hollow sphere** ($K^2/R^2 = \frac{2}{3} = 0.67 \implies a = \frac{3}{5}g\sin\theta$)
     5. **Ring / hollow cylinder** ($K^2/R^2 = 1.00 \implies a = \frac{1}{2}g\sin\theta$) — slowest!
   - **Minimum friction coefficient for pure rolling down incline:**
     $$\mu_{\min} = \frac{\tan\theta}{1 + \frac{R^2}{K^2}}$$
   - **Static friction work:** Zero in pure rolling (because the contact point has zero instantaneous velocity)!
6. **Horizontal Pull $F$ at Height $h$ Above Centre (Pure Rolling on Rough Floor):**
   - Torque about bottom contact point gives: $F(R + h) = (I_{\text{cm}} + mR^2)\frac{a}{R}$! (At the *top*, $h = R$, so $F(2R) = mR^2\left(1 + \frac{K^2}{R^2}\right)\frac{a}{R}$!)

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP55B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP55G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP55R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Pure Rolling Rim Speeds, Energy Split &amp; Incline Race Order</text>
  <!-- Left: Rolling wheel -->
  <line x1="28" y1="184" x2="226" y2="184" stroke="#64748B" stroke-width="2.4"/>
  <circle cx="112" cy="126" r="56" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="112" cy="126" r="3" fill="#2563EB"/>
  <!-- Top 2v -->
  <circle cx="112" cy="70" r="4" fill="#DC2626"/>
  <line x1="112" y1="70" x2="186" y2="70" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arrP55R)"/>
  <text x="192" y="74" font-size="10.2" font-weight="bold" fill="#DC2626">2v</text>
  <!-- Center v -->
  <line x1="112" y1="126" x2="152" y2="126" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP55B)"/>
  <text x="148" y="118" font-size="10" font-weight="bold" fill="#2563EB">v</text>
  <!-- Right side sqrt(2)v -->
  <circle cx="168" cy="126" r="4" fill="#0F9D58"/>
  <line x1="168" y1="126" x2="196" y2="154" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP55G)"/>
  <text x="198" y="164" font-size="9.6" font-weight="bold" fill="#0F9D58">&#x221A;2 v</text>
  <!-- Bottom v=0 -->
  <circle cx="112" cy="182" r="4.5" fill="#B8860B"/>
  <text x="112" y="201" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#B8860B">v_bottom = 0 (ICOR)</text>
  <text x="112" y="220" text-anchor="middle" font-size="9.2" fill="#64748B">No slipping: v = R&#x03C9;</text>
  <!-- Divider 1 -->
  <line x1="242" y1="46" x2="242" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Incline -->
  <polygon points="266,184 428,184 266,86" fill="#B8860B" fill-opacity="0.08" stroke="#64748B" stroke-width="1.8"/>
  <circle cx="326" cy="108" r="18" fill="#0F9D58" fill-opacity="0.2" stroke="#0F9D58" stroke-width="2"/>
  <line x1="334" y1="114" x2="378" y2="140" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP55G)"/>
  <text x="386" y="142" font-size="9.4" font-weight="bold" fill="#0F9D58">a</text>
  <text x="348" y="204" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">a = g sin&#x03B8; / (1 + K&#x00B2;/R&#x00B2;)</text>
  <text x="348" y="222" text-anchor="middle" font-size="9.2" fill="#64748B">v = &#x221A;[2gh / (1 + K&#x00B2;/R&#x00B2;)]</text>
  <!-- Divider 2 -->
  <line x1="444" y1="46" x2="444" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Race order & L -->
  <text x="536" y="64" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Race Winner Order</text>
  <text x="458" y="88" font-size="9.8" font-weight="bold" fill="#0F9D58">1. Solid Sphere (a=5/7)</text>
  <text x="458" y="110" font-size="9.8" font-weight="bold" fill="#2563EB">2. Disc/Solid Cyl (2/3)</text>
  <text x="458" y="132" font-size="9.8" font-weight="bold" fill="#B8860B">3. Hollow Sphere (3/5)</text>
  <text x="458" y="154" font-size="9.8" font-weight="bold" fill="#DC2626">4. Ring/Hollow Cyl (1/2)</text>
  <line x1="458" y1="169" x2="614" y2="169" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="536" y="191" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">L = I&#x03C9; = const (&#x03C4;_ext = 0)</text>
  <text x="536" y="211" text-anchor="middle" font-size="9.1" fill="#64748B">L is an AXIAL vector (no flip)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Angular momentum:** $\vec{L} = \vec{r}\times\vec{p}$; rigid body: $L = I\omega$
- **Conservation:** $\vec{\tau}_{\text{ext}} = \vec{0} \implies I_1\omega_1 = I_2\omega_2$
- **Pure rolling condition:** $v_{\text{cm}} = R\omega$, $a_{\text{cm}} = R\alpha$
- **Pure rolling KE:** $K = \frac{1}{2}mv^2\left(1 + \frac{K^2}{R^2}\right)$
- **Rolling down incline:** $a = \frac{g\sin\theta}{1 + K^2/R^2}$, $v = \sqrt{\frac{2gh}{1 + K^2/R^2}}$, $\mu_{\min} = \frac{\tan\theta}{1 + R^2/K^2}$

#### Common Mistakes & Traps
1. **Using $mgh = \frac{1}{2}mv^2$ for a rolling body:** You forgot the rotational KE $\frac{1}{2}I\omega^2$! Rolling speed is *slower* than sliding speed!
2. **Assuming pure rolling kinetic friction does negative work:** In pure rolling, static friction acts on a point with $v = 0$, so $W_f = 0$ (mechanical energy IS conserved!).
3. **Forgetting mass dependence when a uniform sphere loses mass with uniform density:** If $R \to R/2$ at constant density, $M \to M/8$, so $I \propto R^5$ drops by factor $32$, multiplying $\omega$ by **$32$** (NOT $4$!).
4. **Assuming "top of wheel moves at $v$":** Top moves at **$2v$**, sides at **$\sqrt{2}\,v$**, bottom at **$0$**!
5. **Assuming heavier sphere rolls faster:** Both $m$ and $R$ cancel out completely in $a = \frac{g\sin\theta}{1 + K^2/R^2}$!

#### JEE Main Speed Shortcuts
- **Earth shrinks to $kR$ (same mass):** Day length $T' = k^2 T$! (Check: $k = 3/4 \to \frac{9}{16}(24) = 13.5\text{ h}$!)
- **Height climbed rolling up at initial speed $v$:** $h = \frac{v^2}{2g}\left(1 + \frac{K^2}{R^2}\right)$ — the *higher* $K^2/R^2$, the *higher* it rolls up (ring beats sphere going uphill!).
- **Top-point tangential pull $F$ on solid sphere:** Torque about bottom gives $2FR = \frac{7}{5}mR^2\alpha \implies a = \frac{10F}{7m}$!

---

### Solved Examples (Topic 5.5)

#### Example 1 (Class 10 Foundation — Ice Skater Spin-Up)
A dancer spinning at $2\text{ rev/s}$ with $I_1 = 6\text{ kg}\cdot\text{m}^2$ pulls her arms in so $I_2 = 2\text{ kg}\cdot\text{m}^2$. Find her new spin rate.
- **Solution:**
  $$I_1\omega_1 = I_2\omega_2 \implies 6(2) = 2\omega_2 \implies \omega_2 = 6\text{ rev/s}$$

#### Example 2 (Intermediate — Angular Momentum of a Projectile)
A $2\text{ kg}$ stone is thrown from the origin at $20\text{ m/s}$ at $30^\circ$ above the horizontal ($g = 10\text{ m/s}^2$). Find the magnitude of angular momentum about the origin at the highest point.
- **Solution:**
  1. Max height: $H = \frac{u^2\sin^2 30^\circ}{2g} = \frac{400(1/4)}{20} = 5\text{ m}$.
  2. Horizontal velocity at top: $v_x = u\cos 30^\circ = 10\sqrt{3}\text{ m/s}$.
  3. $L = mv_x H = 2(10\sqrt{3})(5) = 100\sqrt{3}\text{ kg}\cdot\text{m}^2\text{/s}$.

#### Example 3 (Intermediate — Pure Rolling Kinetic Energy Split)
A solid cylinder rolls without slipping on a level road with total KE $300\text{ J}$. Find its translational KE and rotational KE.
- **Solution:**
  1. For solid cylinder, $\frac{K^2}{R^2} = \frac{1}{2}$.
  2. Ratio $K_{\text{trans}} : K_{\text{rot}} = 1 : \frac{1}{2} = 2 : 1$.
  3. $K_{\text{trans}} = \frac{2}{3}(300) = 200\text{ J}$, $K_{\text{rot}} = \frac{1}{3}(300) = 100\text{ J}$.

#### Example 4 (JEE Level — Two Co-Axial Discs Coupling)
A uniform disc ($I_1 = 4\text{ kg}\cdot\text{m}^2$) rotates at $10\text{ rad/s}$. A stationary disc ($I_2 = 6\text{ kg}\cdot\text{m}^2$) is dropped gently coaxially onto it. Find the final angular velocity and energy lost as heat.
- **Solution:**
  1. Conservation of $L$: $4(10) = (4 + 6)\omega_f \implies \omega_f = 4\text{ rad/s}$.
  2. $K_i = \frac{1}{2}(4)(100) = 200\text{ J}$; $K_f = \frac{1}{2}(10)(16) = 80\text{ J}$.
  3. Heat lost $= 200 - 80 = 120\text{ J}$.

#### Example 5 (JEE Main Level — Minimum Friction for Pure Rolling Down Incline)
Find the minimum coefficient of static friction required so a solid sphere rolls down a $37^\circ$ incline without slipping ($\tan 37^\circ = \frac{3}{4}$).
- **Solution:**
  $$\mu_{\min} = \frac{\tan\theta}{1 + \frac{R^2}{K^2}} = \frac{3/4}{1 + 5/2} = \frac{3/4}{7/2} = \frac{3}{14} \approx 0.214$$

---

### Try These (Topic 5.5)

1. **[Conceptual]** Conservation of angular momentum ($L = \text{const}$) holds strictly when:
a) Net external force is zero
b) Net external torque is zero
c) Kinetic energy is conserved
d) Body moves in a straight line

2. **[Conceptual]** A uniform sphere, disc, and ring of equal mass and radius start from rest together at the top of a rough incline and roll without slipping. Which reaches the bottom **first**?
a) Ring
b) Disc
c) Solid sphere
d) All reach simultaneously

3. **[Conceptual]** If a wheel rolls forward without slipping at centre speed $v$, the instantaneous speed of its **bottom-most** point touching the ground is:
a) $0$
b) $v$
c) $\sqrt{2}\,v$
d) $2v$

4. **[Conceptual]** A solid sphere, disc, and ring all roll *up* a rough incline starting with the **same** initial speed $v$. Which climbs to the **greatest** height?
a) Solid sphere
b) Disc
c) Ring
d) All climb equally high

5. **[Conceptual]** The fraction of total kinetic energy that is rotational for a **ring** rolling without slipping is:
a) $\frac{1}{5}$
b) $\frac{2}{7}$
c) $\frac{1}{3}$
d) $\frac{1}{2}$

6. **[Conceptual]** A planet moves in an elliptical orbit around the Sun. Which physical quantity remains strictly constant throughout its orbit?
a) Linear speed
b) Kinetic energy
c) Linear momentum
d) Angular momentum about the Sun

7. **[Conceptual]** Under spatial parity inversion $\vec{r} \to -\vec{r}$, which vector stays **unchanged**?
a) Velocity $\vec{v}$
b) Acceleration $\vec{a}$
c) Linear momentum $\vec{p}$
d) Angular momentum $\vec{L}$

8. **[Conceptual]** If Earth suddenly shrank to half its current radius keeping its mass constant, the duration of one day would become:
a) $48\text{ h}$
b) $12\text{ h}$
c) $6\text{ h}$
d) $3\text{ h}$

9. **[Conceptual]** During pure rolling of a wheel down a rough inclined plane, the work done by static friction is:
a) Negative and large
b) Positive
c) Zero
d) Equal to $mgh$

10. **[Conceptual]** A solid sphere of mass $M$ and radius $R$ rolls without slipping at speed $v$. Its total kinetic energy is:
a) $\frac{1}{2}Mv^2$
b) $\frac{3}{4}Mv^2$
c) $\frac{7}{10}Mv^2$
d) $Mv^2$

11. **[JEE Main 2026 Jan — 21 January Shift 2]** Two cars $A$ and $B$ each of mass $10^3\text{ kg}$ move on parallel tracks separated by $10\text{ m}$ in the same direction with speeds $72\text{ km/h}$ and $36\text{ km/h}$. The magnitude of angular momentum of car $A$ with respect to car $B$ is:
a) $2 \times 10^5\text{ J}\cdot\text{s}$
b) $10^5\text{ J}\cdot\text{s}$
c) $3.6 \times 10^5\text{ J}\cdot\text{s}$
d) $3 \times 10^5\text{ J}\cdot\text{s}$

12. **[JEE Main 2026 Jan — 23 January Shift 1]** Two small balls with masses $m$ and $2m$ are attached to both ends of a rigid rod of length $d$ and negligible mass. If the angular momentum of this system is $L$ about an axis $A$ passing through its centre of mass and perpendicular to the rod, then the angular velocity of the system about $A$ is:
a) $\frac{2L}{5md^2}$
b) $\frac{4L}{3md^2}$
c) $\frac{3L}{2md^2}$
d) $\frac{2L}{md^2}$

13. **[JEE Main 2026 Jan — 28 January Shift 2]** When the position vector $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$ changes sign as $-\vec{r}$, which one of the following vectors will NOT flip under the sign change?
a) Angular momentum
b) Velocity
c) Acceleration
d) Linear momentum

14. **[JEE Main 2025 Apr]** A horizontal force of $49\text{ N}$ acts tangentially at the highest point of a solid sphere of mass $20\text{ kg}$ kept on a rough horizontal plane. If the sphere rolls without slipping, then the acceleration of the centre of the sphere is:
a) $3.5\text{ m/s}^2$
b) $0.35\text{ m/s}^2$
c) $2.5\text{ m/s}^2$
d) $0.25\text{ m/s}^2$

15. **[JEE Main 2025 Apr]** A solid sphere of uniform density and radius $R$ rotates initially with constant angular velocity $\omega_1$ about its diameter. During rotation, it starts losing mass uniformly (same density, spherical shape). The angular velocity of the sphere when its radius becomes $\frac{R}{2}$ is $x\omega_1$. The value of $x$ is:
a) $4$
b) $8$
c) $16$
d) $32$

### Answer Key (Topic 5.5)
1. b
2. c
3. a
4. c
5. d
6. d
7. d
8. c
9. c
10. c
11. b
12. c
13. a
14. a
15. d

### Step-by-Step Solutions (Topic 5.5)
1. **b:** $\vec{\tau}_{\text{ext}} = \frac{d\vec{L}}{dt} = \vec{0} \implies \vec{L} = \text{const}$.
2. **c:** Solid sphere has the smallest $K^2/R^2 = 0.4$, hence the largest acceleration $a = \frac{5}{7}g\sin\theta$.
3. **a:** No slipping implies zero instantaneous velocity at the point of contact ($v - R\omega = 0$).
4. **c:** Higher $K^2/R^2$ stores more rotational KE for the same speed $v$, so the ring climbs highest ($h \propto 1 + K^2/R^2$).
5. **d:** Ring has $K^2/R^2 = 1$, so $K_{\text{rot}} / K_{\text{total}} = \frac{1}{1+1} = \frac{1}{2}$.
6. **d:** Sun's gravity is purely central (passes through Sun), so $\tau = 0$ and $L$ is conserved.
7. **d:** $\vec{L} = \vec{r}\times\vec{p} \to (-\vec{r})\times(-\vec{p}) = +\vec{L}$ (axial vector).
8. **c:** $I \propto R^2 \implies T \propto R^2 \implies T' = \frac{24}{4} = 6\text{ h}$.
9. **c:** Contact point is instantaneously at rest, so static friction performs zero work.
10. **c:** $K = \frac{1}{2}Mv^2\left(1 + \frac{2}{5}\right) = \frac{7}{10}Mv^2$.
11. **b:** $v_A = 20\text{ m/s}$, $v_B = 10\text{ m/s}$, relative velocity $v_{AB} = 10\text{ m/s}$. Perpendicular separation $d = 10\text{ m}$. $L = m v_{AB} d = 10^3 \times 10 \times 10 = 10^5\text{ J}\cdot\text{s}$.
12. **c:** COM is at $\frac{2d}{3}$ from $m$ and $\frac{d}{3}$ from $2m$. $I_{\text{cm}} = m\left(\frac{2d}{3}\right)^2 + 2m\left(\frac{d}{3}\right)^2 = \frac{6md^2}{9} = \frac{2}{3}md^2$. Hence $\omega = \frac{L}{I_{\text{cm}}} = \frac{3L}{2md^2}$.
13. **a:** Angular momentum $\vec{L} = \vec{r}\times\vec{p}$ is a pseudovector (axial vector), invariant under $\vec{r} \to -\vec{r}$ (since both $\vec{r}$ and $\vec{p}$ reverse sign).
14. **a:** Torque about instantaneous bottom contact point: $\tau = F(2R) = I_{\text{bottom}}\alpha = \left(\frac{7}{5}mR^2\right)\frac{a}{R}$. Thus $2F = \frac{7}{5}ma \implies a = \frac{10(49)}{7(20)} = \frac{490}{140} = 3.5\text{ m/s}^2$.
15. **d:** Uniform density $\implies M \propto R^3 \implies I = \frac{2}{5}MR^2 \propto R^5$. Conservation of angular momentum: $R^5\omega_1 = \left(\frac{R}{2}\right)^5\omega_2 \implies \omega_2 = 32\omega_1 \implies x = 32$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 28 January Shift 2]** A flywheel (uniform disc) of mass $3\text{ kg}$ and radius $5\text{ m}$ rotates freely about a horizontal axis. A light string wound around it carries a $3\text{ kg}$ hanging mass released from rest ($g = 10\text{ m/s}^2$). The kinetic energy of the flywheel when the hanging mass descends by $3\text{ m}$ is:
a) $20\text{ J}$
b) $30\text{ J}$
c) $45\text{ J}$
d) $60\text{ J}$

2. **[JEE Main 2026 Jan — 24 January Shift 2]** A thin uniform rod of mass $M$ and length $L$ is pivoted at a distance $\frac{L}{3}$ from one end and released from a vertical (inverted) position to swing down until horizontal. Its angular velocity when horizontal is:
a) $\frac{3}{\sqrt{2}}\sqrt{\frac{g}{L}}$
b) $\frac{1}{\sqrt{2}}\sqrt{\frac{g}{L}}$
c) $\sqrt{\frac{3g}{2L}}$
d) $\sqrt{\frac{3g}{L}}$

3. **[JEE Main 2026 Jan — 22 January Shift 2]** Two masses $m$ and $2m$ are connected by a light string passing over a disc pulley of mass $30m$ and radius $r = 0.1\text{ m}$ mounted in a vertical plane. The $2m$ mass is released from rest ($g = 10\text{ m/s}^2$, no slipping). Its speed after descending $3.6\text{ m}$ is:
a) $1\text{ m/s}$
b) $2\text{ m/s}$
c) $3\text{ m/s}$
d) $4\text{ m/s}$

4. **[JEE Main 2026 Jan — 24 January Shift 1]** Two masses $400\text{ g}$ and $350\text{ g}$ hang from the ends of a light string over a heavy pulley of radius $2\text{ cm}$. Released from rest, the heavier mass falls $81\text{ cm}$ in $9\text{ s}$ ($g = 9.8\text{ m/s}^2$). The rotational inertia of the pulley is:
a) $4.75 \times 10^{-3}\text{ kg}\cdot\text{m}^2$
b) $9.5 \times 10^{-3}\text{ kg}\cdot\text{m}^2$
c) $1.86 \times 10^{-2}\text{ kg}\cdot\text{m}^2$
d) $8.3 \times 10^{-3}\text{ kg}\cdot\text{m}^2$

5. **[JEE Main 2026 Jan — 23 January Shift 1]** In a perfectly inelastic collision, two spheres of the same material with masses $15\text{ kg}$ and $25\text{ kg}$ moving in opposite directions at $10\text{ m/s}$ and $30\text{ m/s}$ stick together. If all heat stays in the spheres ($c = 31\text{ cal/(kg}\cdot{}^\circ\text{C)}$, $1\text{ cal} = 4.2\text{ J}$), the temperature rise is:
a) $1.15^\circ\text{C}$
b) $1.75^\circ\text{C}$
c) $1.44^\circ\text{C}$
d) $1.95^\circ\text{C}$

6. **[JEE Main 2025 Apr]** Blocks $A$ ($10\text{ kg}$) and $B$ ($5\text{ kg}$) lie on a smooth table. Block $A$ moves at $3\text{ m/s}$ toward stationary $B$, which carries a massless spring ($k = 3000\text{ N/m}$). When both move together with constant maximum compression in the spring, the compression is:
a) $0.2\text{ m}$
b) $0.4\text{ m}$
c) $0.1\text{ m}$
d) $0.3\text{ m}$

7. **[JEE Main 2025 Apr]** A cord of negligible mass is wound around the rim of a wheel (mass $10\text{ kg}$, radius $10\text{ cm}$, mass concentrated at rim) supported by light spokes. Starting from rest, a steady pull of $20\text{ N}$ unwinds $1\text{ m}$ of cord. The angular velocity of the wheel is:
a) $20\text{ rad/s}$
b) $30\text{ rad/s}$
c) $10\text{ rad/s}$
d) $0\text{ rad/s}$

8. **[JEE Main 2025 Apr]** A thin solid disc of mass $1\text{ kg}$ rotates about its diameter at $1800\text{ rpm}$. An external torque of $25\pi\text{ N}\cdot\text{m}$ applied for $40\text{ s}$ raises its speed to $2100\text{ rpm}$. The diameter of the disc is:
a) $10\text{ m}$
b) $20\text{ m}$
c) $30\text{ m}$
d) $40\text{ m}$

9. **[JEE Main 2025 Apr]** A wheel rolls without slipping on a flat surface. If the speed of the highest point of the rim is $8\text{ m/s}$, the speed of a rim point at the same height as the centre of the wheel is:
a) $4\sqrt{2}\text{ m/s}$
b) $8\text{ m/s}$
c) $4\text{ m/s}$
d) $8\sqrt{2}\text{ m/s}$

10. **[JEE Main 2025 Jan]** A uniform rod of mass $250\text{ g}$ and length $100\text{ cm}$ is balanced on a sharp edge at the $40\text{ cm}$ mark. A mass of $400\text{ g}$ hangs at the $10\text{ cm}$ mark. To maintain balance, the mass to be suspended at the $90\text{ cm}$ mark is:
a) $190\text{ g}$
b) $200\text{ g}$
c) $300\text{ g}$
d) $290\text{ g}$

11. **[JEE Main 2025 Jan]** A solid sphere and a hollow sphere of equal mass and radius roll down an inclined plane from rest without slipping. If they take times $t_1$ and $t_2$ respectively to reach the bottom, then:
a) $t_1 > t_2$
b) $t_1 = t_2$
c) $t_1 < t_2$
d) $t_1 = 2t_2$

12. **[JEE Main 2025 Jan]** A uniform solid cylinder rolls from rest without slipping down a rough plane inclined at $45^\circ$. The linear acceleration of the cylinder's axis is:
a) $\frac{1}{\sqrt{2}}g$
b) $\frac{1}{3\sqrt{2}}g$
c) $\frac{\sqrt{2}}{3}g$
d) $\sqrt{2}\,g$

13. **[JEE Main 2025 Jan]** An object of mass $m$ is projected from the origin in the vertical $xy$-plane at $45^\circ$ with initial speed $v_0$. Its angular momentum about the origin when it reaches maximum height is:
a) $\frac{mv_0^3}{2\sqrt{2}g}$ along $-z$-axis
b) $\frac{mv_0^3}{4\sqrt{2}g}$ along $+z$-axis
c) $\frac{mv_0^3}{4\sqrt{2}g}$ along $-z$-axis
d) $\frac{mv_0^3}{2\sqrt{2}g}$ along $+z$-axis

14. **[JEE Main 2025 Jan]** A circular disc of radius $R$ and mass $M$ rotates about its central perpendicular axis such that $\theta(t) = 5t^2 - 8t$ (rad). The power delivered by the applied torque at $t = 2\text{ s}$ is:
a) $72\,MR^2$
b) $8\,MR^2$
c) $108\,MR^2$
d) $60\,MR^2$

15. **[JEE Main 2025 Jan]** A solid sphere rolls without slipping from the top of an incline of length $L$ at angle $30^\circ$ to reach bottom speed $v_1$. If the angle increases to $45^\circ$ keeping $L$ fixed, the bottom speed becomes $v_2$. The ratio $v_1^2 : v_2^2$ is:
a) $1 : \sqrt{2}$
b) $1 : \sqrt{3}$
c) $1 : 3$
d) $1 : 2$

16. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Two particles of masses $m_1 = 3\text{ kg}$ and $m_2 = 2\text{ kg}$ sit at a fixed distance apart. If $m_1$ is moved $2\text{ cm}$ toward the centre of mass, how far should $m_2$ be moved toward the centre of mass to keep the COM fixed?
a) $1\text{ cm}$
b) $2\text{ cm}$
c) $3\text{ cm}$
d) $4\text{ cm}$

17. **[JEE Main 2024 Apr — 04 Apr Shift 1]** A solid sphere and a hollow cylinder roll up without slipping on the same inclined plane with the same initial speed $v$, reaching heights $h_1$ and $h_2$ respectively. If $\frac{h_1}{h_2} = \frac{n}{10}$, the value of $n$ is:
a) $5$
b) $6$
c) $7$
d) $8$

18. **[JEE Main 2024 Apr — 05 Apr Shift 2]** A hollow sphere rolls without slipping on a plane surface. If the ratio of its rotational kinetic energy to its total kinetic energy is $\frac{x}{5}$, the value of $x$ is:
a) $1$
b) $2$
c) $3$
d) $4$

19. **[JEE Main 2024 Apr — 06 Apr Shift 1]** If the radius of the Earth is reduced to three-fourth of its present value without any change in its mass, the duration of one day becomes:
a) $12\text{ h}$
b) $13\text{ h }30\text{ min}$
c) $16\text{ h}$
d) $18\text{ h}$

20. **[JEE Main 2024 Apr — 08 Apr Shift 2]** A thin circular disc of mass $M$ and radius $R$ rotates about its central perpendicular axis at angular velocity $\omega$. Another identical-radius disc of mass $\frac{M}{2}$ is placed gently co-axially on top of it. The new angular velocity of the system is:
a) $\frac{3}{2}\omega$
b) $\frac{5}{3}\omega$
c) $\frac{2}{3}\omega$
d) $\frac{4}{5}\omega$

21. **[Practice]** Three particles of masses $1\text{ kg}$, $2\text{ kg}$, and $3\text{ kg}$ are placed at $(0, 0)$, $(2, 0)$, and $(0, 4)\text{ m}$ respectively. Coordinates of their COM are:
a) $\left(\frac{2}{3},\; 2\right)$
b) $\left(1,\; 2\right)$
c) $\left(\frac{2}{3},\; \frac{4}{3}\right)$
d) $\left(2,\; \frac{4}{3}\right)$

22. **[Practice]** Four identical point masses $m$ sit at vertices of a square of side $a$. The moment of inertia about an axis passing through **one side** of the square is:
a) $ma^2$
b) $2ma^2$
c) $3ma^2$
d) $4ma^2$

23. **[Practice]** A solid cylinder ($M, R$) has $I = \frac{MR^2}{2}$ about its central axis. Its radius of gyration about a generator line touching its curved surface is:
a) $R$
b) $\sqrt{\frac{3}{2}}\,R$
c) $\sqrt{2}\,R$
d) $\frac{R}{\sqrt{2}}$

24. **[Practice]** A complete thin circular ring of mass $M$ and radius $R$ has two small particles of mass $M$ each fixed opposite each other on its rim. Its $I$ about its central perpendicular axis is:
a) $MR^2$
b) $2MR^2$
c) $3MR^2$
d) $4MR^2$

25. **[Practice]** A solid sphere rolls down a $30^\circ$ rough incline without slipping ($g = 10\text{ m/s}^2$). Its linear acceleration down the slope is:
a) $2.5\text{ m/s}^2$
b) $\frac{10}{3}\text{ m/s}^2$
c) $\frac{25}{7}\text{ m/s}^2$
d) $5\text{ m/s}^2$

26. **[Practice]** A uniform disc ($I = 2\text{ kg}\cdot\text{m}^2$) starts from rest under a constant torque of $6\text{ N}\cdot\text{m}$. Its rotational kinetic energy after $4\text{ s}$ is:
a) $72\text{ J}$
b) $144\text{ J}$
c) $288\text{ J}$
d) $36\text{ J}$

27. **[Practice]** A uniform rod of mass $3\text{ kg}$ and length $2\text{ m}$ is hinged at one end and held horizontally ($g = 10\text{ m/s}^2$). If released from rest, its angular velocity when it reaches the vertical position is:
a) $\sqrt{10}\text{ rad/s}$
b) $\sqrt{15}\text{ rad/s}$
c) $\sqrt{20}\text{ rad/s}$
d) $\sqrt{30}\text{ rad/s}$

28. **[Practice]** A hollow cylinder and a solid cylinder of equal mass and radius roll without slipping with equal translational speed $v$. The ratio of their total kinetic energies ($K_{\text{hollow}} : K_{\text{solid}}$) is:
a) $2 : 3$
b) $4 : 3$
c) $3 : 4$
d) $1 : 1$

29. **[Practice]** A wheel slows uniformly from $20\text{ rad/s}$ to rest after rotating through $50\text{ rad}$. Its angular deceleration magnitude is:
a) $2\text{ rad/s}^2$
b) $4\text{ rad/s}^2$
c) $5\text{ rad/s}^2$
d) $8\text{ rad/s}^2$

30. **[Practice]** A particle of mass $2\text{ kg}$ moves with velocity $\vec{v} = (3\hat{i} + 4\hat{j})\text{ m/s}$ when at $\vec{r} = (2\hat{i})\text{ m}$. Its angular momentum about the origin is:
a) $12\hat{k}\text{ J}\cdot\text{s}$
b) $16\hat{k}\text{ J}\cdot\text{s}$
c) $-16\hat{k}\text{ J}\cdot\text{s}$
d) $20\hat{k}\text{ J}\cdot\text{s}$

31. **[Practice]** If the angular momentum of a rotating rigid body increases by $100\%$ (constant $I$), its rotational kinetic energy increases by:
a) $100\%$
b) $200\%$
c) $300\%$
d) $400\%$

32. **[Practice]** A thin circular disc ($M, R$) rotates about a tangent **perpendicular** to its plane. Its moment of inertia is:
a) $\frac{5}{4}MR^2$
b) $\frac{3}{2}MR^2$
c) $2MR^2$
d) $\frac{3}{4}MR^2$

33. **[Practice]** A $4\text{ kg}$ mass and a $1\text{ kg}$ mass lie $10\text{ m}$ apart. Their COM is located at what distance from the $4\text{ kg}$ mass?
a) $2\text{ m}$
b) $4\text{ m}$
c) $5\text{ m}$
d) $8\text{ m}$

34. **[Practice]** A force of $20\text{ N}$ acts tangentially on a flywheel of radius $0.5\text{ m}$ and $I = 2.5\text{ kg}\cdot\text{m}^2$. Starting from rest, its angular speed after $5\text{ s}$ is:
a) $10\text{ rad/s}$
b) $15\text{ rad/s}$
c) $20\text{ rad/s}$
d) $25\text{ rad/s}$

35. **[Practice]** A uniform solid sphere of mass $M$ and radius $R$ rolls down a rough $45^\circ$ incline without slipping. The minimum coefficient of static friction $\mu_s$ required is:
a) $\frac{2}{5}$
b) $\frac{2}{7}$
c) $\frac{1}{2}$
d) $\frac{1}{3}$

36. **[Practice]** A uniform semicircular disc of radius $R$ has its centre of mass at distance _____ from the centre of its flat diameter:
a) $\frac{2R}{\pi}$
b) $\frac{4R}{3\pi}$
c) $\frac{R}{2}$
d) $\frac{3R}{8}$

37. **[Practice]** A thin rod ($M, L$) is balanced at its midpoint. A particle of mass $M$ strikes one end perpendicular to the rod with speed $v$ and sticks to it. The system's initial angular speed (if the midpoint is pivoted) is:
a) $\frac{v}{L}$
b) $\frac{3v}{2L}$
c) $\frac{2v}{L}$
d) $\frac{6v}{L}$

38. **[Practice]** A uniform disc ($M, R$) has a concentric hole of radius $\frac{R}{2}$ cut out. Remaining mass is $M'$. Its moment of inertia about the central axis in terms of $M'$ and $R$ is:
a) $\frac{1}{2}M'R^2$
b) $\frac{5}{8}M'R^2$
c) $\frac{3}{4}M'R^2$
d) $\frac{15}{32}M'R^2$

39. **[Practice]** A solid cylinder rolls without slipping at $4\text{ m/s}$ on a horizontal floor. If it has mass $4\text{ kg}$, the work needed to bring it to rest is:
a) $32\text{ J}$
b) $48\text{ J}$
c) $64\text{ J}$
d) $96\text{ J}$

40. **[Practice]** A torque of $\tau = 4\text{ N}\cdot\text{m}$ turns a wheel through $10\text{ rad}$. The work done by the torque is:
a) $2.5\text{ J}$
b) $14\text{ J}$
c) $40\text{ J}$
d) $80\text{ J}$

### Answer Key (Unit-End Practice Set)
1. b
2. d
3. b
4. b
5. c
6. c
7. a
8. d
9. a
10. a
11. c
12. c
13. c
14. d
15. a
16. c
17. c
18. b
19. b
20. c
21. a
22. b
23. b
24. c
25. c
26. b
27. b
28. b
29. b
30. b
31. c
32. b
33. a
34. c
35. b
36. b
37. b
38. b
39. b
40. c

### Detailed Explanations (Unit-End Practice Set)
1. **b:** Energy conservation: $mgh = \frac{1}{2}mv^2 + \frac{1}{2}\left(\frac{1}{2}MR^2\right)\frac{v^2}{R^2} = \frac{1}{2}(3)v^2 + \frac{1}{4}(3)v^2 = \frac{9}{4}v^2$. Thus $90 = \frac{9}{4}v^2 \implies v^2 = 40$. Flywheel KE $= \frac{1}{4}Mv^2 = \frac{1}{4}(3)(40) = 30\text{ J}$.
2. **d:** Pivot is at $\frac{L}{3}$ from one end, so COM distance is $d = \frac{L}{2} - \frac{L}{3} = \frac{L}{6}$. $I = \frac{ML^2}{12} + M\left(\frac{L}{6}\right)^2 = \frac{ML^2}{9}$. Fall of COM from vertical to horizontal is $h = \frac{L}{6}$: $Mg\frac{L}{6} = \frac{1}{2}\left(\frac{ML^2}{9}\right)\omega^2 \implies \omega = \sqrt{\frac{3g}{L}}$.
3. **b:** Energy conservation: $(2m - m)gh = \frac{1}{2}(2m + m + \frac{30m}{2})v^2 = 9mv^2$. Hence $v^2 = \frac{gh}{9} = \frac{36}{9} = 4 \implies v = 2\text{ m/s}$.
4. **b:** From $s = \frac{1}{2}at^2$: $0.81 = \frac{1}{2}a(81) \implies a = 0.02\text{ m/s}^2$. Using $a = \frac{(m_1 - m_2)g}{m_1 + m_2 + I/R^2}$: $(0.05)(9.8) - (0.75)(0.02) = I\left(\frac{0.02}{0.02^2}\right) = 50I \implies 0.475 = 50I \implies I = 9.5 \times 10^{-3}\text{ kg}\cdot\text{m}^2$.
5. **c:** Momentum: $15(10) + 25(-30) = 40v_f \implies v_f = -15\text{ m/s}$. Initial KE $= 750 + 11250 = 12000\text{ J}$; final KE $= \frac{1}{2}(40)(225) = 4500\text{ J}$. Heat $= 7500\text{ J} = \frac{7500}{4.2} \approx 1785.7\text{ cal}$. $\Delta T = \frac{1785.7}{40 \times 31} \approx 1.44^\circ\text{C}$.
6. **c:** Common velocity $v_{\text{cm}} = \frac{10(3)}{15} = 2\text{ m/s}$. Energy stored: $\frac{1}{2}kx^2 = \frac{1}{2}(10)(9) - \frac{1}{2}(15)(4) = 45 - 30 = 15\text{ J} \implies 1500x^2 = 15 \implies x = 0.1\text{ m}$.
7. **a:** Work done $= F\cdot s = 20(1) = 20\text{ J}$. Ring $I = MR^2 = 10(0.1)^2 = 0.1\text{ kg}\cdot\text{m}^2$. $\frac{1}{2}(0.1)\omega^2 = 20 \implies \omega^2 = 400 \implies \omega = 20\text{ rad/s}$.
8. **d:** $\omega_i = 60\pi$, $\omega_f = 70\pi\text{ rad/s}$, so $\alpha = \frac{10\pi}{40} = \frac{\pi}{4}\text{ rad/s}^2$. About diameter, $I = \frac{MR^2}{4} = \frac{\tau}{\alpha} = \frac{25\pi}{\pi/4} = 100 \implies R^2 = 400 \implies R = 20\text{ m} \implies D = 40\text{ m}$.
9. **a:** Top speed $2v = 8 \implies v = 4\text{ m/s}$. Speed at centre height $= \sqrt{2}\,v = 4\sqrt{2}\text{ m/s}$.
10. **a:** Torque balance about $40\text{ cm}$ mark: $400(40 - 10) = 250(50 - 40) + m(90 - 40) \implies 12000 = 2500 + 50m \implies m = 190\text{ g}$.
11. **c:** $a_{\text{solid}} = \frac{5}{7}g\sin\theta > a_{\text{hollow}} = \frac{3}{5}g\sin\theta$, so solid sphere finishes first ($t_1 < t_2$).
12. **c:** Solid cylinder has $K^2/R^2 = \frac{1}{2}$, so $a = \frac{2}{3}g\sin 45^\circ = \frac{\sqrt{2}}{3}g$.
13. **c:** Max height $H = \frac{v_0^2\sin^2 45^\circ}{2g} = \frac{v_0^2}{4g}$; top speed $v_x = \frac{v_0}{\sqrt{2}}$. $L = m v_x H = \frac{mv_0^3}{4\sqrt{2}g}$, clockwise in $xy$-plane (along $-z$-axis).
14. **d:** $\omega = 10t - 8$ (at $t=2$, $\omega = 12\text{ rad/s}$); $\alpha = 10\text{ rad/s}^2$. $P = I\alpha\omega = \left(\frac{MR^2}{2}\right)(10)(12) = 60\,MR^2$.
15. **a:** $v^2 = \frac{2gL\sin\theta}{1 + K^2/R^2} \propto \sin\theta$. Ratio $\frac{v_1^2}{v_2^2} = \frac{\sin 30^\circ}{\sin 45^\circ} = \frac{1/2}{1/\sqrt{2}} = \frac{1}{\sqrt{2}}$.
16. **c:** $3(2) = 2x \implies x = 3\text{ cm}$.
17. **c:** $mgh = \frac{1}{2}mv^2(1 + K^2/R^2) \implies \frac{h_1}{h_2} = \frac{1 + 2/5}{1 + 1} = \frac{7/5}{2} = \frac{7}{10} \implies n = 7$.
18. **b:** Hollow sphere has $K^2/R^2 = \frac{2}{3}$. Fraction $= \frac{2/3}{1 + 2/3} = \frac{2}{5} \implies x = 2$.
19. **b:** $I \propto R^2 \implies T \propto R^2 \implies T_2 = \left(\frac{3}{4}\right)^2(24) = \frac{9}{16}(24) = 13.5\text{ h} = 13\text{ h }30\text{ min}$.
20. **c:** $I_1\omega = (I_1 + I_2)\omega_2 \implies M\omega = \left(M + \frac{M}{2}\right)\omega_2 \implies \omega_2 = \frac{2}{3}\omega$.
21. **a:** $x_{\text{cm}} = \frac{0 + 4 + 0}{6} = \frac{2}{3}\text{ m}$, $y_{\text{cm}} = \frac{0 + 0 + 12}{6} = 2\text{ m}$.
22. **b:** Two masses lie on the axis ($r=0$); the other two sit at distance $a$: $I = 2ma^2$.
23. **b:** $I = \frac{MR^2}{2} + MR^2 = \frac{3}{2}MR^2 \implies K = \sqrt{\frac{3}{2}}\,R$.
24. **c:** Ring $MR^2$ + two particles $2(MR^2) = 3MR^2$.
25. **c:** $a = \frac{5}{7}g\sin 30^\circ = \frac{5}{7}(10)(0.5) = \frac{25}{7}\text{ m/s}^2$.
26. **b:** $\alpha = \frac{6}{2} = 3\text{ rad/s}^2$; $\omega = 3(4) = 12\text{ rad/s}$; $K = \frac{1}{2}(2)(144) = 144\text{ J}$.
27. **b:** COM drops $\frac{L}{2} = 1\text{ m}$: $mg\frac{L}{2} = \frac{1}{2}\left(\frac{mL^2}{3}\right)\omega^2 \implies \omega = \sqrt{\frac{3g}{L}} = \sqrt{\frac{30}{2}} = \sqrt{15}\text{ rad/s}$.
28. **b:** $K_{\text{hollow}} = mv^2$, $K_{\text{solid}} = \frac{3}{4}mv^2$. Ratio $= \frac{1}{3/4} = 4 : 3$.
29. **b:** $0 = 20^2 - 2\alpha(50) \implies 100\alpha = 400 \implies \alpha = 4\text{ rad/s}^2$.
30. **b:** $\vec{L} = m(\vec{r}\times\vec{v}) = 2\bigl[(2\hat{i})\times(3\hat{i}+4\hat{j})\bigr] = 2(8\hat{k}) = 16\hat{k}\text{ J}\cdot\text{s}$.
31. **c:** $L' = 2L \implies K' = \frac{(2L)^2}{2I} = 4K \implies$ increase is $300\%$.
32. **b:** $I = \frac{MR^2}{2} + MR^2 = \frac{3}{2}MR^2$.
33. **a:** $r_1 = \frac{1}{4+1}(10) = 2\text{ m}$.
34. **c:** $\tau = 20(0.5) = 10\text{ N}\cdot\text{m}$; $\alpha = \frac{10}{2.5} = 4\text{ rad/s}^2$; $\omega = 4(5) = 20\text{ rad/s}$.
35. **b:** $\mu_{\min} = \frac{\tan 45^\circ}{1 + 5/2} = \frac{1}{7/2} = \frac{2}{7}$.
36. **b:** Standard semicircular lamina COM $= \frac{4R}{3\pi}$.
37. **b:** Angular momentum about midpoint: $mv\frac{L}{2} = \left(\frac{mL^2}{12} + m\frac{L^2}{4}\right)\omega = \frac{mL^2}{3}\omega \implies \omega = \frac{3v}{2L}$.
38. **b:** For an annular disc with inner radius $r = R/2$ and outer radius $R$: $I = \frac{1}{2}M'(R^2 + r^2) = \frac{1}{2}M'\left(R^2 + \frac{R^2}{4}\right) = \frac{5}{8}M'R^2$!
39. **b:** $W = K = \frac{3}{4}mv^2 = \frac{3}{4}(4)(16) = 48\text{ J}$.
40. **c:** $W = \tau\theta = 4 \times 10 = 40\text{ J}$.
