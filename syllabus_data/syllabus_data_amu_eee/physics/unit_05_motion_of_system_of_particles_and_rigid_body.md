# Unit 5: Motion of System of Particles and Rigid Body (Class 11 — Sequence 05 of 19)

## Complete List of AMUEEE Topics in Unit 5

- Topic 5.1: Centre of mass of a two-particle system, momentum conservation and centre of mass motion. Centre of mass of a rigid body; centre of mass of uniform rod.
- Topic 5.2: Vector product of vectors; moment of a force, torque, angular momentum, conservation of angular momentum with some examples.
- Topic 5.3: Equilibrium of rigid bodies, rigid body rotation and equations of rotational motion.
- Topic 5.4: Comparison of linear and rotational motions; moment of inertia, radius of gyration. Values of moments of inertia for simple geometrical objects (no derivation).
- Topic 5.5: Statement of parallel and perpendicular axes theorems and their applications.

---

## Topic 5.1: Centre of Mass (Two-Particle System, Rigid Body, Uniform Rod) and Momentum Conservation

### Full Detailed Explanation

#### Everyday Intuition
Try balancing a cricket bat horizontally on one finger. You will find that your finger cannot be at the exact middle of the bat—you have to slide it closer to the heavy wooden blade! That single balancing point where the entire mass of the bat behaves as if it were concentrated is called the **Centre of Mass (CM)**. Even if you throw a spinning wrench into the air, its handle and head tumble wildly, yet its Centre of Mass follows a smooth, simple parabola just like a tiny point stone.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Centre of Mass: Two-Particle System &amp;amp; Uniform Rod" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u5t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u5t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u5t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u5t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u5t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Centre of Mass: Two-Particle System &amp;amp; Uniform Rod</text>
  <line x1="65" y1="108" x2="290" y2="108" stroke="currentColor" stroke-width="2"/>
  <circle cx="95" cy="108" r="14" fill="#2563EB" fill-opacity="0.2" stroke="#2563EB" stroke-width="2"/>
  <text x="95" y="112" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">m₁</text>
  <circle cx="255" cy="108" r="22" fill="#DC2626" fill-opacity="0.2" stroke="#DC2626" stroke-width="2"/>
  <text x="255" y="112" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">m₂</text>
  <circle cx="195" cy="108" r="6" fill="#B8860B"/>
  <text x="195" y="88" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">COM</text>
  <line x1="95" y1="142" x2="195" y2="142" stroke="#2563EB" stroke-width="1.5" marker-start="url(#ab-u5t1)" marker-end="url(#ab-u5t1)"/>
  <text x="145" y="158" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">r₁</text>
  <line x1="195" y1="142" x2="255" y2="142" stroke="#DC2626" stroke-width="1.5" marker-start="url(#ar-u5t1)" marker-end="url(#ar-u5t1)"/>
  <text x="225" y="158" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">r₂</text>
  <text x="175" y="185" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">m₁r₁ = m₂r₂ (closer to heavier mass)</text>
  <line x1="330" y1="48" x2="330" y2="205" stroke="#64748B" stroke-dasharray="4,4"/>
  <rect x="370" y="96" width="220" height="22" rx="4" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2"/>
  <circle cx="480" cy="107" r="5" fill="#DC2626"/>
  <text x="480" y="84" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">COM at L/2</text>
  <text x="370" y="140" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">0</text>
  <text x="590" y="140" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">L</text>
  <text x="480" y="178" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂)</text>
  <text x="480" y="198" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">F_ext = 0 ⇒ v_cm = constant</text>
</svg>

1. **Centre of Mass of a Two-Particle System:**
   - Suppose two particles of masses $m_1$ and $m_2$ are at positions $x_1$ and $x_2$ along a straight line. Their Centre of Mass is the weighted average of their positions:
$$x_{\text{CM}} = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$$
   - In 2D or 3D, we apply the same formula separately to $x$, $y$, and $z$:
$$\vec{r}_{\text{CM}} = \frac{m_1 \vec{r}_1 + m_2 \vec{r}_2 + \dots + m_n \vec{r}_n}{m_1 + m_2 + \dots + m_n}$$
   - **Key property:** The CM always lies **closer to the heavier mass**. If $d$ is the separation between $m_1$ and $m_2$, the distances of CM from $m_1$ and $m_2$ are $r_1 = \frac{m_2 d}{m_1 + m_2}$ and $r_2 = \frac{m_1 d}{m_1 + m_2}$.
2. **Centre of Mass of Continuous Rigid Bodies:**
   - For a continuous body (like a rod with non-uniform density), we replace summation with integration:
$$x_{\text{CM}} = \frac{\int x\,dm}{\int dm}$$
   - **Uniform Rod of length $L$:** Because mass is spread evenly, the CM is at the exact geometric midpoint ($L/2$ from either end).
   - **Standard CM positions (AMUEEE Favorites):**
     * Uniform semicircular ring of radius $R$: at $\frac{2R}{\pi}$ from centre.
     * Uniform semicircular disc of radius $R$: at $\frac{4R}{3\pi}$ from centre.
     * Uniform solid hemisphere of radius $R$: at $\frac{3R}{8}$ from centre.
     * Uniform hollow hemisphere of radius $R$: at $\frac{R}{2}$ from centre.
     * Uniform solid cone of height $H$: at $\frac{H}{4}$ from the base.
     * Uniform hollow cone of height $H$: at $\frac{H}{3}$ from the base.
3. **Motion of Centre of Mass & Momentum Conservation:**
   - Velocity of CM: $\vec{v}_{\text{CM}} = \frac{m_1 \vec{v}_1 + m_2 \vec{v}_2}{m_1 + m_2} = \frac{\vec{P}_{\text{total}}}{M}$.
   - Acceleration of CM: $\vec{a}_{\text{CM}} = \frac{\vec{F}_{\text{ext}}}{M}$.
   - **Crucial Rule:** **Internal forces** (like explosions, pushes between people on ice, or gravity between two stars) **NEVER** change the velocity or path of the Centre of Mass! If $\vec{F}_{\text{ext}} = 0$ and the CM was initially at rest, the CM **stays at rest** ($m_1 \Delta x_1 + m_2 \Delta x_2 = 0$).

#### Formulas, Symbols & SI Units
- Position of CM: $x_{\text{CM}} = \frac{\sum m_i x_i}{\sum m_i}$
- Continuous body CM: $x_{\text{CM}} = \frac{\int x\,dm}{\int dm}$
- Zero external force shift rule: $m_1 \Delta x_1 + m_2 \Delta x_2 = 0$
- $x_{\text{CM}}$: Position coordinate of centre of mass, SI unit is metre ($\text{m}$).
- $m_i$: Mass of $i^{\text{th}}$ particle, SI unit is kilogram ($\text{kg}$).
- $M$: Total mass of the system, SI unit is kilogram ($\text{kg}$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking the Centre of Mass must always lie *inside* the solid material of the object. **Correction:** For a ring, hollow sphere, or boomerang, the CM lies in empty space outside the material!
- **Trap 2:** Forgetting to use a negative sign for the removed mass when solving "cavity" or "cut-out plate" CM problems. **Correction:** Treat the removed piece as a **negative mass** ($-m_{\text{removed}}$):
$$x_{\text{CM}} = \frac{M x_0 - m x_1}{M - m}$$

#### AMUEEE Speed Shortcuts
- **Two-Particle Shift Shortcut:** If $\vec{F}_{\text{ext}} = 0$ and $m_1$ moves towards CM by distance $d_1$, then $m_2$ must move towards CM by:
$$d_2 = \frac{m_1}{m_2} d_1$$
- **Mid-Air Explosion Trap:** If a falling bomb or projectile explodes in mid-air, the CM of all fragments continues along the **exact same original path** (vertical line or parabola) because gravity is the only external force!

---

### Solved Examples (Topic 5.1)

#### Example 1 (Basic Foundation)
**Question:** Two masses $2\text{ kg}$ and $6\text{ kg}$ are located at $x = 0\text{ m}$ and $x = 4\text{ m}$ respectively. Find the position of their Centre of Mass.
**Solution:**
- Step 1: $x_{\text{CM}} = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \frac{2(0) + 6(4)}{2 + 6} = \frac{24}{8} = 3\text{ m}$.

#### Example 2 (Application)
**Question:** A $40\text{ kg}$ girl stands at one end of a $60\text{ kg}$ flat boat of length $5\text{ m}$ floating on still water. If she walks to the other end of the boat, how far does the boat move?
**Solution:**
- Step 1: No external horizontal force acts on the (girl + boat) system, so the CM does not move.
- Step 2: Let the boat move backward by $x$. Then the girl's net forward displacement relative to water is $(5 - x)$.
- Step 3: $m_{\text{girl}}(5 - x) = m_{\text{boat}} x \implies 40(5 - x) = 60x \implies 200 = 100x \implies x = 2\text{ m}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A uniform circular disc of radius $R$ has a circular hole of radius $R/2$ cut out from it, such that the hole touches the rim of the original disc. Find the shift in the Centre of Mass.
**Solution:**
- Step 1: Mass is proportional to area ($\pi r^{2}$). Let original disc mass $= M$ (at $x = 0$). Removed disc has radius $R/2$, so its mass $= M/4$ and its centre is at $x = +R/2$.
- Step 2: $x_{\text{CM}} = \frac{M(0) - (M/4)(R/2)}{M - M/4} = \frac{-MR/8}{3M/4} = -\frac{R}{6}$ (i.e., $R/6$ away from the hole).

#### Example 4 (Application)
A circular hole of radius $R$ is cut out from a uniform circular disc of radius $2R$ such that the circumference of the hole touches the rim of the original disc. Find the shift in the centre of mass of the remaining lamina from the centre of the original disc.

**Solution:**
Let $\sigma$ be the uniform surface mass density and place the centre of the original disc at the origin $(0,0)$, with the centre of the hole at $(+R, 0)$.
- Mass of original disc: $M_1 = \sigma \pi (2R)^{2} = 4\sigma\pi R^{2}$, at $x_1 = 0$.
- Mass of removed hole: $M_2 = \sigma \pi R^{2}$, at $x_2 = +R$.

Using negative-mass superposition:
$$x_{\text{CM}} = \frac{M_1 x_1 - M_2 x_2}{M_1 - M_2} = \frac{0 - (\sigma\pi R^{2})(R)}{4\sigma\pi R^{2} - \sigma\pi R^{2}} = -\frac{R}{3}$$
Thus, the centre of mass shifts by a distance $\frac{R}{3}$ away from the hole (opposite to the side of the cavity).

#### Example 5 (AMUEEE Entrance Level)
A man of mass $60\text{ kg}$ stands at one end of a stationary uniform boat of mass $120\text{ kg}$ and length $6\text{ m}$ floating on calm water. Neglecting water resistance, find the displacement of the boat when the man walks to the other end of the boat.

**Solution:**
Since no external horizontal force acts on the (man + boat) system, its horizontal centre of mass remains fixed ($\Delta x_{\text{CM}} = 0$).
Let the boat shift by a distance $x$ to the left while the man walks $6\text{ m}$ to the right *relative* to the boat. Relative to the water, the man moves $(6 - x)$ to the right.
$$m_{\text{man}}(6 - x) - M_{\text{boat}} x = 0$$
$$60(6 - x) = 120 x \implies 360 - 60x = 120x \implies 180x = 360 \implies x = 2\text{ m}$$
The boat shifts by **$2\text{ m}$** opposite to the direction in which the man walks.

---

### "Try These" Questions (Topic 5.1)
1. **[AMUEEE 2015]** Consider a two-particle system with particles having masses $m_1$ and $m_2$. If the first particle is pushed towards the centre of mass through a distance $d$, by what distance should the second particle be moved so as to keep the centre of mass at the same position?
   a) $d$
   b) $\frac{m_2}{m_1} d$
   c) $\frac{m_1}{m_1 + m_2} d$
   d) $\frac{m_1}{m_2} d$

2. **[AMUEEE 2015]** A body of mass $M$ while falling vertically downwards under gravity breaks into two parts: a body B of mass $\frac{1}{3}M$ and a body C of mass $\frac{2}{3}M$. The centre of mass of bodies B and C taken together shifts compared to that of body A towards:
   a) Body C
   b) Body B
   c) Does not shift
   d) Depends on height of breaking

3. **[AMUEEE 2023]** If linear density of a rod of length $3\text{ m}$ varies as $\rho(x) = 2 + x$, then the position of the centre of gravity (centre of mass) of the rod from $x = 0$ is:
   a) $\frac{7}{8}\text{ m}$
   b) $\frac{12}{7}\text{ m}$
   c) $\frac{5}{3}\text{ m}$
   d) $\frac{9}{5}\text{ m}$

4. **[AMUEEE 2026]** Two masses, $4\text{ kg}$ and $6\text{ kg}$, are placed at distances $2\text{ m}$ and $5\text{ m}$ along a line from a fixed point, respectively. What is the centre of mass of the system from the fixed point?
   a) $2.0\text{ m}$
   b) $3.5\text{ m}$
   c) $3.8\text{ m}$
   d) $5.0\text{ m}$

5. **[Practice Question]** The centre of mass of a uniform solid cone of height $H$ lies on its axis at a distance from the vertex equal to:
   a) $H/4$
   b) $H/3$
   c) $3H/4$
   d) $2H/3$

6. **[Practice Question]** Two particles of masses $1\text{ kg}$ and $3\text{ kg}$ have velocities $\vec{v}_1 = 2\hat{i}\text{ m/s}$ and $\vec{v}_2 = 6\hat{i}\text{ m/s}$. The velocity of their centre of mass is:
   a) $4\hat{i}\text{ m/s}$
   b) $5\hat{i}\text{ m/s}$
   c) $3\hat{i}\text{ m/s}$
   d) $2\hat{i}\text{ m/s}$

7. **[Practice Question]** If the net external force acting on a system of particles is zero, then the centre of mass of the system:
   a) Must be at rest
   b) Must move with constant velocity (which may be zero)
   c) Must accelerate uniformly
   d) Must move in a circle

8. **[AMUEEE 2023]** Two blocks of equal mass are tied with a light string, which passes over a massless pulley as shown in the figure. The magnitude of acceleration of the centre of mass of both the blocks is (neglect friction everywhere):
   a) $\frac{\sqrt{3}}{2}g$
   b) $\left(\frac{\sqrt{3}-1}{\sqrt{2}}\right)g$
   c) $\left(\frac{\sqrt{3}-1}{4\sqrt{2}}\right)g$
   d) $\left(\frac{\sqrt{3}+1}{\sqrt{2}}\right)g$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 175" width="360" height="175" role="img" aria-label="Two equal blocks on a 60-30-90 triangular wedge connected over a pulley">
  <rect x="0" y="0" width="360" height="175" fill="#f8fafc" rx="8" stroke="#cbd5e1"/>
  <line x1="35" y1="145" x2="325" y2="145" stroke="#334155" stroke-width="2"/>
  <polygon points="75,145 140,35 305,145" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
  <circle cx="140" cy="30" r="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
  <line x1="140" y1="30" x2="140" y2="42" stroke="#0f172a" stroke-width="2"/>
  <rect x="92" y="88" width="28" height="22" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5" transform="rotate(-59.4 106 99)"/>
  <text x="106" y="103" font-size="11" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">m</text>
  <rect x="216" y="86" width="28" height="22" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5" transform="rotate(33.7 230 97)"/>
  <text x="230" y="101" font-size="11" font-family="sans-serif" font-weight="bold" fill="#ffffff" text-anchor="middle">m</text>
  <line x1="133" y1="26" x2="108" y2="80" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="147" y1="26" x2="220" y2="82" stroke="#0f172a" stroke-width="1.6"/>
  <text x="95" y="139" font-size="11" font-family="sans-serif" fill="#0f172a">60&#176;</text>
  <text x="266" y="139" font-size="11" font-family="sans-serif" fill="#0f172a">30&#176;</text>
  <text x="140" y="64" font-size="11" font-family="sans-serif" fill="#0f172a" text-anchor="middle">90&#176;</text>
  <text x="180" y="164" font-size="11" font-family="sans-serif" fill="#475569" text-anchor="middle">Smooth 60&#176;-30&#176; wedge (AMUEEE 2023)</text>
</svg>

9. **[Practice Question]** Four identical point masses, each of mass $m$, are placed at the vertices of a square of side $a$. If one mass is removed, the distance of the centre of mass of the remaining three masses from the centre of the square is:
   a) $\frac{a}{3\sqrt{2}}$
   b) $\frac{a}{2\sqrt{2}}$
   c) $\frac{a}{6}$
   d) $\frac{a}{3}$

10. **[Practice Question]** A uniform semicircular wire of radius $R$ lies in the $x$-$y$ plane with its diameter along the $x$-axis and centre at the origin. The $y$-coordinate of its centre of mass is:
   a) $\frac{4R}{3\pi}$
   b) $\frac{2R}{\pi}$
   c) $\frac{R}{\pi}$
   d) $\frac{R}{2}$

11. **[Practice Question]** A uniform semicircular lamina (solid plate) of radius $R$ lies above the $x$-axis with its centre at the origin. Its centre of mass lies at a distance from the centre equal to:
   a) $\frac{2R}{\pi}$
   b) $\frac{4R}{3\pi}$
   c) $\frac{3R}{4\pi}$
   d) $\frac{R}{3}$

12. **[Practice Question]** Two bodies of masses $2\text{ kg}$ and $4\text{ kg}$ start moving towards each other from rest under their mutual gravitational attraction. When the $2\text{ kg}$ body has velocity $6\text{ m/s}$, the velocity of the centre of mass of the system is:
   a) $2\text{ m/s}$
   b) $3\text{ m/s}$
   c) $0\text{ m/s}$
   d) $4\text{ m/s}$

13. **[Practice Question]** A projectile is fired at an angle $\theta$ with the horizontal and explodes in mid-air into two fragments of unequal masses. Neglecting air resistance, the centre of mass of the fragments follows:
   a) A straight line toward the heavier fragment
   b) A vertical line straight down
   c) The exact same original parabolic trajectory
   d) A circle about the point of explosion

14. **[Practice Question]** A uniform thin rod of length $L$ is bent at its midpoint into an L-shape (angle $90^{\circ}$). The distance of the centre of mass from the corner is:
   a) $\frac{L}{4}$
   b) $\frac{L}{2\sqrt{2}}$
   c) $\frac{L}{4\sqrt{2}}$
   d) $\frac{L}{2}$

15. **[Practice Question]** Two particles of masses $m_1 = 3\text{ kg}$ and $m_2 = 5\text{ kg}$ have accelerations $\vec{a}_1 = 4\hat{i}\text{ m/s}^{2}$ and $\vec{a}_2 = 8\hat{j}\text{ m/s}^{2}$. The magnitude of the acceleration of their centre of mass is:
   a) $\frac{\sqrt{1744}}{8}\text{ m/s}^{2}$
   b) $5.2\text{ m/s}^{2}$
   c) $6.0\text{ m/s}^{2}$
   d) $4.5\text{ m/s}^{2}$

#### Answer Key (Topic 5.1)
1. d
2. c
3. b
4. c
5. c
6. b
7. b
8. c
9. a
10. b
11. b
12. c
13. c
14. c
15. a

#### Step-by-Step Solutions (Topic 5.1)
1. **d:** To keep CM fixed, $m_1 d_1 = m_2 d_2 \implies d_2 = \frac{m_1}{m_2} d$.
2. **c:** Breaking apart is caused by internal forces only, so the CM continues falling along the exact same vertical line without shifting.
3. **b:** $x_{\text{CM}} = \frac{\int_0^3 x(2 + x)\,dx}{\int_0^3 (2 + x)\,dx} = \frac{[x^{2} + x^{3}/3]_0^3}{[2x + x^{2}/2]_0^3} = \frac{9 + 9}{6 + 4.5} = \frac{18}{10.5} = \frac{36}{21} = \frac{12}{7}\text{ m}$.
4. **c:** $x_{\text{CM}} = \frac{4(2) + 6(5)}{4 + 6} = \frac{8 + 30}{10} = 3.8\text{ m}$.
5. **c:** The CM of a solid cone is at $H/4$ from the **base**, which is $H - H/4 = 3H/4$ from the **vertex**.
6. **b:** $\vec{v}_{\text{CM}} = \frac{1(2\hat{i}) + 3(6\hat{i})}{1 + 3} = \frac{20\hat{i}}{4} = 5\hat{i}\text{ m/s}$.
7. **b:** $\vec{a}_{\text{CM}} = \frac{\vec{F}_{\text{ext}}}{M} = 0$, so $\vec{v}_{\text{CM}}$ is constant.
8. **c:** The net driving force along the string is $mg(\sin 60^{\circ} - \sin 30^{\circ}) = 2ma$, so $a = \frac{\sqrt{3}-1}{4}g$. Because the apex angle is $90^{\circ}$, the acceleration vectors $\vec{a}_1$ (down the $60^{\circ}$ plane) and $\vec{a}_2$ (up the $30^{\circ}$ plane) are perpendicular ($\vec{a}_1 \cdot \vec{a}_2 = 0$). Hence $|\vec{a}_{\text{CM}}| = \frac{|\vec{a}_1 + \vec{a}_2|}{2} = \frac{\sqrt{a^{2}+a^{2}}}{2} = \frac{a}{\sqrt{2}} = \left(\frac{\sqrt{3}-1}{4\sqrt{2}}\right)g$.
9. **a:** Let the square centre be the origin. Each vertex is at distance $d = \frac{a}{\sqrt{2}}$ from the centre. By negative-mass superposition, $|\vec{r}_{\text{CM}}| = \frac{0 - m d}{4m - m} = \frac{d}{3} = \frac{a}{3\sqrt{2}}$ (directed opposite to the removed mass).
10. **b:** For a uniform semicircular wire (ring arc) of radius $R$, $y_{\text{CM}} = \frac{1}{\pi R}\int_0^{\pi} (R\sin\theta)(R\,d\theta) = \frac{2R}{\pi}$. (Do not confuse with $\frac{4R}{3\pi}$, which is for a solid semicircular disc.)
11. **b:** Integrating semicircular strips gives the standard result $y_{\text{CM}} = \frac{4R}{3\pi}$ along the axis of symmetry.
12. **c:** Mutual gravitational attraction is an internal force. Since the system starts from rest and $\vec{F}_{\text{ext}} = 0$, $\vec{v}_{\text{CM}} = 0$ at all times.
13. **c:** Explosion forces are purely internal. The only external force remains gravity ($M\vec{g}$), so the centre of mass continues along the original parabolic path until fragments hit the ground.
14. **c:** Place the corner at $(0,0)$. Each arm has mass $M/2$ and length $L/2$, with centres at $(L/4, 0)$ and $(0, L/4)$. Thus $x_{\text{CM}} = y_{\text{CM}} = \frac{L}{8}$, and distance $r = \sqrt{(L/8)^{2} + (L/8)^{2}} = \frac{L\sqrt{2}}{8} = \frac{L}{4\sqrt{2}}$.
15. **a:** $\vec{a}_{\text{CM}} = \frac{3(4\hat{i}) + 5(8\hat{j})}{3+5} = \frac{12\hat{i} + 40\hat{j}}{8}$. Magnitude $= \frac{\sqrt{12^{2} + 40^{2}}}{8} = \frac{\sqrt{144 + 1600}}{8} = \frac{\sqrt{1744}}{8}\text{ m/s}^{2}$ ($\approx 5.22\text{ m/s}^{2}$).

---

## Topic 5.2: Vector Product of Vectors, Torque, Angular Momentum, and Conservation of Angular Momentum

### Full Detailed Explanation

#### Everyday Intuition
Why is a door handle always placed at the far edge of the door, as far away from the hinges as possible? Try pushing a door near its hinges—it barely moves! Push at the far edge with the same gentle force, and it swings open effortlessly. That turning effect of a force is called **Torque**, and it depends on both the force AND the distance from the hinge. Similarly, when an ice-skater spins and pulls her arms tightly to her chest, she suddenly spins much faster—that is **Conservation of Angular Momentum** in action!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Vector Product, Torque (τ = r × F) &amp;amp; Angular Momentum (L = r × p)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u5t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u5t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u5t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u5t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u5t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="227" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Vector Product, Torque (τ = r × F) &amp;amp; Angular Momentum (L = r × p)</text>
  <line x1="190" y1="175" x2="365" y2="145" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ab-u5t2)"/>
  <line x1="190" y1="175" x2="190" y2="62" stroke="#DC2626" stroke-width="2.8" marker-end="url(#ar-u5t2)"/>
  <line x1="365" y1="145" x2="435" y2="85" stroke="#B8860B" stroke-width="2.6" marker-end="url(#ag-u5t2)"/>
  <line x1="365" y1="145" x2="465" y2="128" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,4"/>
  <path d="M 402 139 A 38 38 0 0 0 393 120" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="412" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">θ</text>
  <circle cx="190" cy="175" r="5" fill="currentColor"/>
  <text x="176" y="182" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="end" fill="currentColor">O (Pivot)</text>
  <text x="275" y="178" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#2563EB">r</text>
  <text x="415" y="82" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#B8860B">F (or p)</text>
  <text x="202" y="74" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#DC2626">τ = r × F  (or L)</text>
  <text x="202" y="92" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">Right-hand thumb ⊥ plane</text>
  <rect x="65" y="196" width="510" height="28" rx="6" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="214" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">τ = rF sin θ = dL/dt   ·   τ_ext = 0 ⇒ L = Iω = constant (I₁ω₁ = I₂ω₂)</text>
</svg>

1. **Vector (Cross) Product of Two Vectors:**
   - Multiplying two vectors $\vec{A}$ and $\vec{B}$ to get a **new vector** perpendicular to both $\vec{A}$ and $\vec{B}$:
$$\vec{A} \times \vec{B} = (AB\sin\theta)\hat{n}$$
   - Direction $\hat{n}$ is given by the **Right-Hand Thumb Rule**.
   - **Anti-commutative:** $\vec{B} \times \vec{A} = -(\vec{A} \times \vec{B})$.
   - **Determinant method:**
$$\vec{A} \times \vec{B} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix}$$
   - Parallel vectors ($\theta = 0^{\circ}$ or $180^{\circ}$) have $\vec{A} \times \vec{B} = \vec{0}$.
2. **Torque (Moment of a Force, $\vec{\tau}$):**
   - The rotational equivalent of force:
$$\vec{\tau} = \vec{r} \times \vec{F} \implies |\tau| = r F \sin\theta = F \cdot r_{\perp}$$
   - where $r_{\perp}$ is the perpendicular distance (lever arm) from the axis to the line of action of force.
3. **Angular Momentum ($\vec{L}$):**
   - The rotational equivalent of linear momentum:
   - For a particle: $\vec{L} = \vec{r} \times \vec{p} = m(\vec{r} \times \vec{v}) \implies L = m v r_{\perp}$.
   - For a rigid body rotating about a fixed axis: $L = I\omega$.
   - **Newton's Second Law for Rotation:**
$$\vec{\tau}_{\text{ext}} = \frac{d\vec{L}}{dt} = I\vec{\alpha}$$
4. **Conservation of Angular Momentum:**
   - If the **net external torque is zero** ($\vec{\tau}_{\text{ext}} = 0$), then total angular momentum $\vec{L}$ remains **constant**:
$$I_1 \omega_1 = I_2 \omega_2$$
   - **Examples:** Ballet dancer/ice-skater pulling in arms ($I$ decreases $\implies \omega$ increases); collapsing star shrinking in radius ($R \to R/n \implies I \to I/n^{2} \implies \omega \to n^{2}\omega$); planets moving faster near the Sun (Kepler's 2nd law).

#### Formulas, Symbols & SI Units
- Torque: $\vec{\tau} = \vec{r} \times \vec{F}$
- Angular momentum: $\vec{L} = \vec{r} \times \vec{p} = I\vec{\omega}$
- Conservation of angular momentum: $I_1 \omega_1 = I_2 \omega_2$
- $\vec{\tau}$: Torque, SI unit is $\text{N}\cdot\text{m}$.
- $\vec{L}$: Angular momentum, SI unit is $\text{kg}\cdot\text{m}^{2}/\text{s}$ (or $\text{J}\cdot\text{s}$).
- $I$: Moment of inertia, SI unit is $\text{kg}\cdot\text{m}^{2}$.
- $\omega$: Angular velocity, SI unit is $\text{rad/s}$.

#### Common Mistakes & Traps
- **Trap 1:** Writing $\vec{\tau} = \vec{F} \times \vec{r}$ instead of $\vec{r} \times \vec{F}$! **Correction:** Order matters in cross products! Always put position vector $\vec{r}$ FIRST: $\vec{\tau} = \vec{r} \times \vec{F}$ and $\vec{L} = \vec{r} \times \vec{p}$.
- **Trap 2:** Thinking a particle moving in a straight line has zero angular momentum. **Correction:** Unless the straight line passes *directly through* the origin, $r_{\perp} \ne 0$, so $L = m v r_{\perp} \ne 0$ (and stays constant!).

#### AMUEEE Speed Shortcuts
- **Collapsing Star / Shrinking Sphere:** Since $I \propto M R^{2}$ and $I\omega = \text{constant}$:
$$\omega \propto \frac{1}{R^{2}} \quad \text{and} \quad T \propto R^{2}$$
  If radius shrinks to $1/n$ of its original value, $\omega$ becomes **$n^{2}$ times**!
- **Angular Momentum & Rotational KE:** Just like $K = \frac{p^{2}}{2m}$, we have:
$$K_{\text{rot}} = \frac{L^{2}}{2I} = \frac{1}{2} L\omega \implies L = \frac{2K}{\omega}$$

---

### Solved Examples (Topic 5.2)

#### Example 1 (Basic Foundation)
**Question:** Find the torque of a force $\vec{F} = 2\hat{i} + 3\hat{j}\text{ N}$ acting at a point $\vec{r} = 4\hat{i} + \hat{j}\text{ m}$ about the origin.
**Solution:**
- Step 1: $\vec{\tau} = \vec{r} \times \vec{F} = (4\hat{i} + \hat{j}) \times (2\hat{i} + 3\hat{j}) = (4 \times 3 - 1 \times 2)\hat{k} = 10\hat{k}\text{ N}\cdot\text{m}$.

#### Example 2 (Application)
**Question:** A rotating disc has moment of inertia $2\text{ kg}\cdot\text{m}^{2}$ and spins at $10\text{ rad/s}$. A lump of clay of mass $1\text{ kg}$ is dropped gently at a distance of $1\text{ m}$ from the axis. Find the new angular velocity.
**Solution:**
- Step 1: $I_1 = 2$, $I_2 = I_1 + m r^{2} = 2 + 1(1)^{2} = 3\text{ kg}\cdot\text{m}^{2}$.
- Step 2: $I_1 \omega_1 = I_2 \omega_2 \implies 2(10) = 3 \omega_2 \implies \omega_2 = \frac{20}{3}\text{ rad/s}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** If the Earth suddenly shrank to half its present radius without any change in mass, what would be the new duration of a day?
**Solution:**
- Step 1: Using $T \propto R^{2}$, $\frac{T_2}{T_1} = \left(\frac{R/2}{R}\right)^{2} = \frac{1}{4}$.
- Step 2: $T_2 = \frac{24\text{ hours}}{4} = 6\text{ hours}$.

#### Example 4 (Application)
A force $\vec{F} = (2\hat{i} + 3\hat{j} - \hat{k})\text{ N}$ acts at a point $\vec{r}_1 = (3\hat{i} - \hat{j} + 2\hat{k})\text{ m}$. Find the torque of this force about a reference point $\vec{r}_0 = (\hat{i} + \hat{j} + \hat{k})\text{ m}$, and compute its magnitude.

**Solution:**
First find the relative position vector from the pivot $\vec{r}_0$ to the point of application $\vec{r}_1$:
$$\vec{r} = \vec{r}_1 - \vec{r}_0 = (3 - 1)\hat{i} + (-1 - 1)\hat{j} + (2 - 1)\hat{k} = 2\hat{i} - 2\hat{j} + \hat{k}$$
Now compute $\vec{\tau} = \vec{r} \times \vec{F}$:
$$\vec{\tau} = \hat{i}[(-2)(-1) - (1)(3)] - \hat{j}[(2)(-1) - (1)(2)] + \hat{k}[(2)(3) - (-2)(2)]$$
$$\vec{\tau} = (-\hat{i} + 4\hat{j} + 10\hat{k})\text{ N}\cdot\text{m}$$
Magnitude:
$$|\vec{\tau}| = \sqrt{(-1)^{2} + 4^{2} + 10^{2}} = \sqrt{1 + 16 + 100} = \sqrt{117} = 3\sqrt{13}\text{ N}\cdot\text{m}$$

#### Example 5 (AMUEEE Entrance Level)
A horizontal turntable of moment of inertia $I_1 = 4\text{ kg}\cdot\text{m}^{2}$ rotates freely about a frictionless vertical axis at $\omega_1 = 3\text{ rad/s}$. A non-rotating uniform disc of moment of inertia $I_2 = 2\text{ kg}\cdot\text{m}^{2}$ is gently dropped coaxially onto it. Find the common final angular speed and the loss in rotational kinetic energy.

**Solution:**
Since the frictional torque between the discs is internal, total angular momentum is conserved:
$$I_1 \omega_1 = (I_1 + I_2)\omega \implies \omega = \frac{4 \times 3}{4 + 2} = 2\text{ rad/s}$$
Initial kinetic energy:
$$K_i = \frac{1}{2} I_1 \omega_1^{2} = \frac{1}{2}(4)(3)^{2} = 18\text{ J}$$
Final kinetic energy:
$$K_f = \frac{1}{2}(I_1 + I_2)\omega^{2} = \frac{1}{2}(6)(2)^{2} = 12\text{ J}$$
Loss in rotational kinetic energy $= K_i - K_f = 18 - 12 = \mathbf{6\text{ J}}$ (dissipated as heat due to sliding friction).

---

### "Try These" Questions (Topic 5.2)
1. **[AMUEEE 2015]** A particle performing uniform circular motion has angular momentum $L$. If its angular frequency is doubled and its kinetic energy halved, then the new angular momentum is:
   a) $\frac{L}{4}$
   b) $2L$
   c) $4L$
   d) $\frac{L}{2}$

2. **[AMUEEE 2017]** A thin circular ring of mass $M$ and radius $r$ is rotating about its axis at angular velocity $\omega$. Two particles, each of mass $m$, are attached gently to the ring at points which are at opposite ends of a diameter of the ring. The new angular velocity of the ring is:
   a) $\frac{M\omega}{M + 2m}$
   b) $\frac{\omega(M + 2m)}{M}$
   c) $\omega$
   d) $\frac{\omega m}{M + 2m}$

3. **[AMUEEE 2022]** A dancer has a moment of inertia of $4\text{ kg}\cdot\text{m}^{2}$ when her arms are close to her body and $16\text{ kg}\cdot\text{m}^{2}$ when her arms are stretched. When her arms are pressed against her body, the speed of rotation is $12\text{ round/s}$. When the arms are stretched, the rotation speed becomes:
   a) $1\text{ round/s}$
   b) $2\text{ round/s}$
   c) $3\text{ round/s}$
   d) $4\text{ round/s}$

4. **[AMUEEE 2025]** A force $\vec{F} = (3\hat{i} - 4\hat{j} + 2\hat{k})\text{ N}$ acts at a point $\vec{r} = (2\hat{i} + \hat{j} - \hat{k})\text{ m}$. The magnitude of the torque about the origin will be:
   a) $\sqrt{174}\text{ N}\cdot\text{m}$
   b) $\sqrt{126}\text{ N}\cdot\text{m}$
   c) $25\text{ N}\cdot\text{m}$
   d) $0$

5. **[Practice Question]** If $|\vec{A} \times \vec{B}| = \vec{A} \cdot \vec{B}$, the angle between $\vec{A}$ and $\vec{B}$ is:
   a) $0^{\circ}$
   b) $45^{\circ}$
   c) $90^{\circ}$
   d) $180^{\circ}$

6. **[Practice Question]** A planet moves around the Sun in an elliptical orbit. Which physical quantity remains conserved throughout its motion?
   a) Linear momentum
   b) Kinetic energy
   c) Angular momentum about the Sun
   d) Speed

7. **[Practice Question]** When a ballet dancer folds her arms inward while spinning on frictionless ice, her rotational kinetic energy:
   a) Increases
   b) Decreases
   c) Remains constant
   d) Becomes zero

8. **[AMUEEE Pattern Practice]** A solid disc of moment of inertia $I_1$ rotates with angular speed $\omega_0$ about a frictionless vertical axis. A second stationary disc of moment of inertia $I_2$ is dropped coaxially onto it. The fraction of initial rotational kinetic energy lost is:
   a) $\frac{I_1}{I_1 + I_2}$
   b) $\frac{I_2}{I_1 + I_2}$
   c) $\frac{I_1 I_2}{(I_1 + I_2)^{2}}$
   d) $\frac{I_2^{2}}{(I_1 + I_2)^{2}}$

9. **[Practice Question]** For any two vectors $\vec{A}$ and $\vec{B}$, the value of $\vec{A} \cdot (\vec{A} \times \vec{B})$ is:
   a) $A^{2}B$
   b) $AB$
   c) $0$
   d) $A^{2}B\sin\theta$

10. **[Practice Question]** If the angular momentum of a rotating rigid body increases from $10\text{ J}\cdot\text{s}$ to $30\text{ J}\cdot\text{s}$ in $4\text{ s}$, the average torque acting on it is:
   a) $2.5\text{ N}\cdot\text{m}$
   b) $5\text{ N}\cdot\text{m}$
   c) $7.5\text{ N}\cdot\text{m}$
   d) $10\text{ N}\cdot\text{m}$

11. **[Practice Question]** A unit vector perpendicular to both $\vec{A} = \hat{i} + \hat{j}$ and $\vec{B} = \hat{j} + \hat{k}$ is:
   a) $\frac{\hat{i} - \hat{j} + \hat{k}}{\sqrt{3}}$
   b) $\frac{\hat{i} + \hat{j} + \hat{k}}{\sqrt{3}}$
   c) $\frac{\hat{i} - \hat{j} - \hat{k}}{\sqrt{3}}$
   d) $\frac{\hat{i} + \hat{j} - \hat{k}}{\sqrt{3}}$

12. **[Practice Question]** If the Earth were to suddenly shrink to half its present radius without changing its mass, the duration of a day would become:
   a) $12\text{ hours}$
   b) $6\text{ hours}$
   c) $24\text{ hours}$
   d) $48\text{ hours}$

13. **[Practice Question]** The torque of a force $\vec{F} = -3\hat{i} + \hat{j} + 5\hat{k}\text{ N}$ acting at a point $\vec{r} = 7\hat{i} + 3\hat{j} + \hat{k}\text{ m}$ about the origin is:
   a) $14\hat{i} - 38\hat{j} + 16\hat{k}\text{ N}\cdot\text{m}$
   b) $14\hat{i} + 38\hat{j} + 16\hat{k}\text{ N}\cdot\text{m}$
   c) $-14\hat{i} + 38\hat{j} - 16\hat{k}\text{ N}\cdot\text{m}$
   d) $14\hat{i} - 32\hat{j} + 16\hat{k}\text{ N}\cdot\text{m}$

14. **[Practice Question]** If a projectile of mass $m$ is thrown with initial speed $u$ at angle $45^{\circ}$ with the horizontal, its angular momentum about the point of projection when it reaches maximum height is:
   a) $\frac{m u^{3}}{2g}$
   b) $\frac{m u^{3}}{4\sqrt{2}\,g}$
   c) $\frac{m u^{3}}{2\sqrt{2}\,g}$
   d) Zero

15. **[Practice Question]** A constant torque acts on a rigid body such that its angular momentum changes at the rate of $12\text{ kg}\cdot\text{m}^{2}/\text{s}^{2}$. What is the work done by this torque when the body rotates through an angle of $5\text{ rad}$?
   a) $2.4\text{ J}$
   b) $17\text{ J}$
   c) $60\text{ J}$
   d) $120\text{ J}$

#### Answer Key (Topic 5.2)
1. a
2. a
3. c
4. a
5. b
6. c
7. a
8. b
9. c
10. b
11. a
12. b
13. a
14. b
15. c

#### Step-by-Step Solutions (Topic 5.2)
1. **a:** $L = \frac{2K}{\omega}$. New angular momentum $L' = \frac{2(K/2)}{2\omega} = \frac{1}{4}\left(\frac{2K}{\omega}\right) = \frac{L}{4}$.
2. **a:** $I_1 = M r^{2}$, $I_2 = M r^{2} + 2m r^{2} = (M + 2m)r^{2}$. By conservation of angular momentum: $I_1 \omega = I_2 \omega' \implies \omega' = \frac{M\omega}{M + 2m}$.
3. **c:** $I_1 \omega_1 = I_2 \omega_2 \implies 4 \times 12 = 16 \times \omega_2 \implies \omega_2 = \frac{48}{16} = 3\text{ round/s}$.
4. **a:** $\vec{\tau} = \vec{r} \times \vec{F} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 1 & -1 \\ 3 & -4 & 2 \end{vmatrix} = \hat{i}(2 - 4) - \hat{j}(4 + 3) + \hat{k}(-8 - 3) = -2\hat{i} - 7\hat{j} - 11\hat{k}$. Magnitude $= \sqrt{(-2)^{2} + (-7)^{2} + (-11)^{2}} = \sqrt{4 + 49 + 121} = \sqrt{174}\text{ N}\cdot\text{m}$.
5. **b:** $AB\sin\theta = AB\cos\theta \implies \tan\theta = 1 \implies \theta = 45^{\circ}$.
6. **c:** Gravitational force passes through the Sun, so external torque about the Sun is zero; hence angular momentum is conserved.
7. **a:** $K = \frac{L^{2}}{2I}$. Since $L$ is constant and $I$ decreases, kinetic energy **increases** (the extra energy comes from internal muscular work done by the dancer).
8. **b:** By angular momentum conservation, $\omega_f = \frac{I_1 \omega_0}{I_1 + I_2}$. Thus $\frac{K_f}{K_i} = \frac{(I_1+I_2)\omega_f^{2}}{I_1\omega_0^{2}} = \frac{I_1}{I_1 + I_2}$. Fractional loss $= 1 - \frac{K_f}{K_i} = \frac{I_2}{I_1 + I_2}$.
9. **c:** The cross product $\vec{A} \times \vec{B}$ is strictly perpendicular to $\vec{A}$, so their dot product is identically $0$.
10. **b:** $\tau_{\text{avg}} = \frac{\Delta L}{\Delta t} = \frac{30 - 10}{4} = 5\text{ N}\cdot\text{m}$.
11. **a:** $\vec{A} \times \vec{B} = \hat{i}(1-0) - \hat{j}(1-0) + \hat{k}(1-0) = \hat{i} - \hat{j} + \hat{k}$. Dividing by $|\vec{A} \times \vec{B}| = \sqrt{3}$ gives $\frac{\hat{i} - \hat{j} + \hat{k}}{\sqrt{3}}$.
12. **b:** With no external torque, $I\omega = \text{const} \implies \left(\frac{2}{5}MR^{2}\right)\left(\frac{2\pi}{T}\right) = \text{const} \implies T \propto R^{2}$. Thus $T' = \frac{24}{2^{2}} = 6\text{ hours}$.
13. **a:** $\vec{\tau} = \vec{r} \times \vec{F} = \hat{i}(3\cdot 5 - 1\cdot 1) - \hat{j}(7\cdot 5 - 1\cdot(-3)) + \hat{k}(7\cdot 1 - 3\cdot(-3)) = 14\hat{i} - 38\hat{j} + 16\hat{k}\text{ N}\cdot\text{m}$.
14. **b:** At maximum height $H = \frac{u^{2}\sin^{2}45^{\circ}}{2g} = \frac{u^{2}}{4g}$, the velocity is purely horizontal: $v = u\cos 45^{\circ} = \frac{u}{\sqrt{2}}$. Thus $L = m v H = m\left(\frac{u}{\sqrt{2}}\right)\left(\frac{u^{2}}{4g}\right) = \frac{m u^{3}}{4\sqrt{2}\,g}$.
15. **c:** Since $\tau = \frac{dL}{dt} = 12\text{ N}\cdot\text{m}$, the work done is $W = \tau \theta = 12 \times 5 = 60\text{ J}$.

---

## Topic 5.3: Equilibrium of Rigid Bodies, Rigid Body Rotation, and Equations of Rotational Motion

### Full Detailed Explanation

#### Everyday Intuition
When two kids sit on a see-saw, it balances horizontally only when the clockwise turning effect of one kid equals the anticlockwise turning effect of the other—AND the pivot pushes upward enough to support both their weights. That is the complete condition for **Equilibrium of a Rigid Body**: zero net force AND zero net torque!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Rigid Body Equilibrium &amp;amp; Rotational Kinematics" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u5t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u5t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u5t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u5t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u5t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Rigid Body Equilibrium &amp;amp; Rotational Kinematics</text>
  <line x1="80" y1="125" x2="310" y2="125" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
  <polygon points="195,125 182,158 208,158" fill="#B8860B" fill-opacity="0.3" stroke="#B8860B" stroke-width="1.8"/>
  <line x1="115" y1="125" x2="115" y2="178" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-u5t3)"/>
  <text x="108" y="176" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#DC2626">F₁</text>
  <line x1="275" y1="125" x2="275" y2="178" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ab-u5t3)"/>
  <text x="284" y="176" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">F₂</text>
  <text x="155" y="114" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#64748B">d₁</text>
  <text x="235" y="114" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#64748B">d₂</text>
  <text x="195" y="198" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">ΣF = 0  &amp;  Στ = 0  (F₁d₁ = F₂d₂)</text>
  <line x1="342" y1="45" x2="342" y2="205" stroke="#64748B" stroke-dasharray="4,4"/>
  <circle cx="485" cy="108" r="42" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="2"/>
  <path d="M 520 82 A 44 44 0 0 1 524 128" fill="none" stroke="#DC2626" stroke-width="2" marker-end="url(#ar-u5t3)"/>
  <text x="542" y="108" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">ω, α</text>
  <text x="485" y="104" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">ω = ω₀ + αt</text>
  <text x="485" y="120" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">ω² = ω₀² + 2αθ</text>
  <text x="485" y="182" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">θ = ω₀t + ½αt²</text>
  <text x="485" y="200" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">v = rω · a_t = rα · a_c = rω²</text>
</svg>

1. **Complete Equilibrium of a Rigid Body:**
   - **Translational equilibrium:** $\sum \vec{F} = 0$ (no linear acceleration).
   - **Rotational equilibrium:** $\sum \vec{\tau} = 0$ about ANY axis (no angular acceleration).
   - **Principle of Moments (Lever / Meter Stick):** Clockwise torque $=$ Anticlockwise torque ($F_1 d_1 = F_2 d_2$).
2. **Equations of Rotational Motion (for constant angular acceleration $\alpha$):**
   Exact replicas of the 1D linear kinematic equations!
   - $\omega = \omega_0 + \alpha t$
   - $\theta = \omega_0 t + \frac{1}{2}\alpha t^{2}$
   - $\omega^{2} = \omega_0^{2} + 2\alpha\theta$
   - Number of revolutions $n = \frac{\theta}{2\pi}$.
3. **Pure Rolling Motion (Rolling Without Slipping):**
   - Combination of translation of CM ($v_{\text{CM}}$) and rotation about CM ($\omega$).
   - **No-slipping condition:** $v_{\text{CM}} = R\omega$ and $a_{\text{CM}} = R\alpha$.
   - **Speed of topmost point:** $v_{\text{top}} = v_{\text{CM}} + R\omega = 2v_{\text{CM}}$.
   - **Speed of bottommost point (contact point):** $v_{\text{bottom}} = v_{\text{CM}} - R\omega = 0$.
   - **Rolling down an inclined plane of angle $\theta$:**
$$a = \frac{g\sin\theta}{1 + \frac{k^{2}}{R^{2}}}$$
     where $k$ is the radius of gyration ($I = Mk^{2}$).

#### Formulas, Symbols & SI Units
- Rotational kinematics: $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \frac{1}{2}\alpha t^{2}$, $\omega^{2} - \omega_0^{2} = 2\alpha\theta$
- Torque-acceleration: $\tau = I\alpha$
- Rolling acceleration on incline: $a = \frac{g\sin\theta}{1 + k^{2}/R^{2}}$
- $\omega_0, \omega$: Initial and final angular velocities, SI unit is $\text{rad/s}$.
- $\alpha$: Angular acceleration, SI unit is $\text{rad/s}^{2}$.
- $\theta$: Angular displacement, SI unit is radian ($\text{rad}$).

#### Common Mistakes & Traps
- **Trap 1:** Forgetting to convert **rpm** (revolutions per minute) to **rad/s**! **Correction:** Always multiply rpm by $\frac{2\pi}{60}$:
$$1\text{ rpm} = \frac{2\pi}{60}\text{ rad/s} \implies 60\text{ rpm} = 2\pi\text{ rad/s}$$
- **Trap 2:** Thinking the speed of the topmost point of a larger wheel on a bicycle is faster than the smaller wheel. **Correction:** Both wheels have the same forward CM speed $v$, so the topmost point of BOTH wheels has speed $2v$!

#### AMUEEE Speed Shortcuts
- **Rolling Race Down an Incline (Fastest to Slowest):** Smaller $k^{2}/R^{2}$ means **faster** acceleration!
  - Solid sphere ($2/5 = 0.40$): $a = \frac{5}{7}g\sin\theta$ (**WINNERS!**)
  - Solid cylinder / Disc ($1/2 = 0.50$): $a = \frac{2}{3}g\sin\theta$
  - Hollow sphere ($2/3 = 0.67$): $a = \frac{3}{5}g\sin\theta$
  - Hollow cylinder / Ring ($1 = 1.00$): $a = \frac{1}{2}g\sin\theta$ (**LAST!**)
- **Max Incline Angle for Pure Rolling (Solid Cylinder):** $\tan\theta_{\max} = 3\mu$ (since $f = \frac{1}{3}mg\sin\theta \le \mu mg\cos\theta$).

---

### Solved Examples (Topic 5.3)

#### Example 1 (Basic Foundation)
**Question:** A wheel starts from rest and acquires an angular speed of $20\text{ rad/s}$ in $4\text{ s}$. Find its angular acceleration and the angle turned.
**Solution:**
- Step 1: $\alpha = \frac{\omega - \omega_0}{t} = \frac{20 - 0}{4} = 5\text{ rad/s}^{2}$.
- Step 2: $\theta = \frac{1}{2}\alpha t^{2} = \frac{1}{2}(5)(4)^{2} = 40\text{ rad}$.

#### Example 2 (Application)
**Question:** A uniform $2\text{ m}$ plank of mass $10\text{ kg}$ is balanced horizontally on a pivot at its midpoint. A $20\text{ kg}$ child sits $0.6\text{ m}$ to the left of the pivot. Where should a $30\text{ kg}$ child sit on the right to balance it?
**Solution:**
- Step 1: Clockwise torque $=$ Anticlockwise torque: $30g \cdot x = 20g \cdot (0.6) \implies x = \frac{12}{30} = 0.4\text{ m}$ to the right.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A solid cylinder rolls without slipping down a $30^{\circ}$ incline. Find its linear acceleration ($g = 10\text{ m/s}^{2}$).
**Solution:**
- Step 1: For a solid cylinder, $k^{2}/R^{2} = 1/2$.
- Step 2: $a = \frac{g\sin 30^{\circ}}{1 + 1/2} = \frac{10 \times 0.5}{1.5} = \frac{5}{1.5} = \frac{10}{3}\text{ m/s}^{2}$.

#### Example 4 (Application)
A uniform ladder of mass $m = 10\text{ kg}$ and length $L = 5\text{ m}$ rests against a smooth vertical wall with its top end $4\text{ m}$ above a rough horizontal floor (base $3\text{ m}$ from the wall). Taking $g = 10\text{ m/s}^{2}$, find the normal reaction from the wall and the minimum coefficient of static friction at the floor to keep the ladder in equilibrium.

**Solution:**
Let $N_f$ and $f$ be the normal force and friction at the floor, and $N_w$ be the normal force from the smooth wall.
- Vertical equilibrium: $N_f = mg = 10 \times 10 = 100\text{ N}$.
- Horizontal equilibrium: $f = N_w$.
- Rotational equilibrium about the base (eliminates $N_f$ and $f$):
  $$N_w (4) = mg \left(\frac{3}{2}\right) = 100 \times 1.5 = 150 \implies N_w = 37.5\text{ N}$$
Therefore $f = 37.5\text{ N}$, and for no slipping:
$$\mu_{\min} = \frac{f}{N_f} = \frac{37.5}{100} = 0.375 = \frac{3}{8}$$

#### Example 5 (AMUEEE Entrance Level)
A solid sphere rolls without slipping down a rough inclined plane making an angle $\theta$ with the horizontal. Derive the minimum coefficient of static friction $\mu_{\min}$ required to prevent slipping.

**Solution:**
For a body rolling down an incline without slipping:
$$mg\sin\theta - f = ma, \qquad f R = I \alpha = (mk^{2})\frac{a}{R} \implies f = m\frac{k^{2}}{R^{2}} a$$
Adding both equations gives $a = \frac{g\sin\theta}{1 + k^{2}/R^{2}}$. Substituting back for static friction:
$$f = \frac{mg\sin\theta}{1 + R^{2}/k^{2}}$$
For a solid sphere, $\frac{k^{2}}{R^{2}} = \frac{2}{5}$, so $\frac{R^{2}}{k^{2}} = \frac{5}{2}$:
$$f = \frac{mg\sin\theta}{1 + 5/2} = \frac{2}{7}mg\sin\theta$$
Since $f \le \mu N = \mu mg\cos\theta$:
$$\mu_{\min} = \frac{2}{7}\tan\theta$$

---

### "Try These" Questions (Topic 5.3)
1. **[AMUEEE 2015]** A meter stick is balanced on a knife edge at its centre. When two coins, each of mass $5\text{ g}$, are put one on top of the other at the $12.0\text{ cm}$ mark, the stick is found to be balanced at $45.0\text{ cm}$. The mass of the meter stick is:
   a) $13\text{ g}$
   b) $33\text{ g}$
   c) $66\text{ g}$
   d) $77\text{ g}$

2. **[AMUEEE 2019]** A sphere (solid) rolls down an inclined plane of inclination $\theta$. What is the acceleration as the sphere reaches the bottom?
   a) $\frac{5}{7}g\sin\theta$
   b) $\frac{3}{5}g\sin\theta$
   c) $\frac{2}{7}g\sin\theta$
   d) $\frac{2}{5}g\sin\theta$

<svg viewBox="0 0 640 205" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2019: Solid Sphere Rolling Down Inclined Plane (θ)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u5q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u5q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u5q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u5q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u5q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="197" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2019: Solid Sphere Rolling Down Inclined Plane (θ)</text>
  <polygon points="120,178 510,178 120,58" fill="#B8860B" fill-opacity="0.06" stroke="currentColor" stroke-width="1.8"/>
  <text x="452" y="170" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#B8860B">θ</text>
  <circle cx="290" cy="84" r="24" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="2.2"/>
  <text x="290" y="88" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#2563EB">Sphere</text>
  <line x1="312" y1="92" x2="388" y2="115" stroke="#DC2626" stroke-width="2.3" marker-end="url(#ar-u5q19)"/>
  <text x="372" y="96" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">a = g sinθ / (1 + K²/R²)</text>
  <text x="195" y="155" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#64748B">Solid sphere: K²/R² = 2/5 ⇒ a = (5/7) g sinθ</text>
</svg>


3. **[AMUEEE 2023]** A wheel of moment of inertia $2\text{ kg}\cdot\text{m}^{2}$ about its vertical axis rotates at a rate of $60\text{ rpm}$ about this axis. The torque which can stop the wheel's rotation in one minute would be:
   a) $\frac{2\pi}{30}\text{ N}\cdot\text{m}$
   b) $\frac{2\pi}{15}\text{ N}\cdot\text{m}$
   c) $\frac{2\pi}{25}\text{ N}\cdot\text{m}$
   d) $2\text{ N}\cdot\text{m}$

4. **[AMUEEE 2023]** A cylinder (solid) of mass $m$ and radius $r$ rolls without slipping down a plane inclined at angle $\theta$. The coefficient of friction is $\mu$. What is the maximum value of $\theta$ for the cylinder to roll without slipping?
   a) $\tan^{-1}(\mu)$
   b) $\tan^{-1}(3\mu)$
   c) $\tan^{-1}(\mu/2)$
   d) $\tan(3\mu)$

<svg viewBox="0 0 640 210" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2023: Solid Cylinder Pure Rolling on Incline (θ, μ)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u5q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u5q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u5q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u5q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u5q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="202" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2023: Solid Cylinder Pure Rolling on Incline (θ, μ)</text>
  <polygon points="120,180 510,180 120,58" fill="#0F9D58" fill-opacity="0.06" stroke="currentColor" stroke-width="1.8"/>
  <text x="452" y="172" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#B8860B">θ_max</text>
  <circle cx="290" cy="84" r="24" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="2.2"/>
  <circle cx="290" cy="84" r="3" fill="currentColor"/>
  <line x1="290" y1="84" x2="290" y2="152" stroke="currentColor" stroke-width="2" marker-end="url(#ak-u5q23)"/>
  <text x="300" y="148" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">mg</text>
  <line x1="282" y1="108" x2="215" y2="87" stroke="#DC2626" stroke-width="2.2" marker-end="url(#ar-u5q23)"/>
  <text x="208" y="79" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#DC2626">f ≤ μN</text>
  <text x="320" y="199" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Solid Cylinder (K²/R² = ½):  μ ≥ ⅓ tan θ</text>
</svg>


5. **[Practice Question]** A solid sphere, a hollow sphere, and a ring of the same mass and radius are released simultaneously from the top of a rough incline. Which one reaches the bottom first?
   a) Ring
   b) Hollow sphere
   c) Solid sphere
   d) All reach together

6. **[Practice Question]** A flywheel rotating at $300\text{ rpm}$ slows down uniformly and comes to rest in $10\text{ s}$. The angular deceleration is:
   a) $\pi\text{ rad/s}^{2}$
   b) $2\pi\text{ rad/s}^{2}$
   c) $0.5\pi\text{ rad/s}^{2}$
   d) $30\text{ rad/s}^{2}$

7. **[Practice Question]** In pure rolling of a wheel of radius $R$ with centre velocity $v$, the instantaneous velocity of the point of contact with the ground is:
   a) $2v$
   b) $v$
   c) $v/2$
   d) $0$

8. **[AMUEEE 2021]** A solid cylinder is loaded on a truck, with the axis of the cylinder parallel to the width of the truck, at a distance $d$ from its rear end. If the truck moves with uniform acceleration $a$, the distance travelled by the truck after which the solid cylinder falls off the rear edge rolling without slipping is:
   a) $\frac{5}{4}d$
   b) $d$
   c) $2d$
   d) $\frac{3}{2}d$

9. **[Practice Question]** A solid cylinder of radius $R$ rolls without slipping with centre-of-mass speed $v$ on a horizontal road. The instantaneous speed of the topmost point of the cylinder is:
   a) $v$
   b) $\sqrt{2}\,v$
   c) $2v$
   d) $0$

10. **[Practice Question]** A wheel starts from rest and accelerates uniformly at $4\text{ rad/s}^{2}$ for $5\text{ s}$. The total angle (in radians) turned through in this time is:
   a) $20\text{ rad}$
   b) $40\text{ rad}$
   c) $50\text{ rad}$
   d) $100\text{ rad}$

11. **[Practice Question]** A uniform hollow sphere rolls down a rough inclined plane of angle $\theta$ without slipping. Its linear acceleration down the plane is:
   a) $\frac{5}{7}g\sin\theta$
   b) $\frac{3}{5}g\sin\theta$
   c) $\frac{2}{3}g\sin\theta$
   d) $\frac{1}{2}g\sin\theta$

12. **[Practice Question]** A uniform ring rolls without slipping on a horizontal surface with speed $v$. What fraction of its total kinetic energy is rotational?
   a) $\frac{1}{2}$
   b) $\frac{1}{3}$
   c) $\frac{2}{7}$
   d) $\frac{2}{5}$

13. **[Practice Question]** A rigid body is in complete mechanical equilibrium when:
   a) Only $\sum \vec{F}_{\text{ext}} = 0$
   b) Only $\sum \vec{\tau}_{\text{ext}} = 0$
   c) Both $\sum \vec{F}_{\text{ext}} = 0$ and $\sum \vec{\tau}_{\text{ext}} = 0$
   d) Its kinetic energy is non-zero and increasing

14. **[Practice Question]** A thin ring requires a minimum static friction coefficient $\mu_{\min}$ to roll without slipping down an incline of angle $\theta$. The value of $\mu_{\min}$ is:
   a) $\tan\theta$
   b) $\frac{1}{2}\tan\theta$
   c) $\frac{1}{3}\tan\theta$
   d) $\frac{2}{7}\tan\theta$

15. **[Practice Question]** A flywheel rotating at $20\text{ rad/s}$ decelerates uniformly at $2\text{ rad/s}^{2}$ until it stops. How many revolutions (approximately) does it make before stopping?
   a) $100/\pi$
   b) $50/\pi$
   c) $25/\pi$
   d) $200/\pi$

#### Answer Key (Topic 5.3)
1. c
2. a
3. a
4. b
5. c
6. a
7. d
8. d
9. c
10. c
11. b
12. a
13. c
14. b
15. b

#### Step-by-Step Solutions (Topic 5.3)
1. **c:** Total mass of two coins $= 10\text{ g}$ at $12\text{ cm}$ (distance from new pivot $45\text{ cm}$ is $45 - 12 = 33\text{ cm}$). Mass $M$ of stick acts at $50\text{ cm}$ (distance from pivot is $50 - 45 = 5\text{ cm}$). Balancing torques: $10 \times 33 = M \times 5 \implies M = 66\text{ g}$.
2. **a:** For a solid sphere, $k^{2}/R^{2} = 2/5$. Thus $a = \frac{g\sin\theta}{1 + 2/5} = \frac{5}{7}g\sin\theta$.
3. **a:** $\omega_0 = 60\text{ rpm} = 2\pi\text{ rad/s}$, $t = 60\text{ s}$. $\alpha = \frac{2\pi}{60}\text{ rad/s}^{2}$. Torque $\tau = I\alpha = 2 \times \frac{2\pi}{60} = \frac{2\pi}{30}\text{ N}\cdot\text{m}$.
4. **b:** For a solid cylinder, $a = \frac{2}{3}g\sin\theta$, so friction $f = mg\sin\theta - ma = \frac{1}{3}mg\sin\theta$. For no slipping, $f \le \mu mg\cos\theta \implies \frac{1}{3}mg\sin\theta \le \mu mg\cos\theta \implies \tan\theta \le 3\mu \implies \theta_{\max} = \tan^{-1}(3\mu)$.
5. **c:** Solid sphere has the smallest $k^{2}/R^{2} = 2/5$, so it has the largest acceleration and reaches first.
6. **a:** $\omega_0 = 300 \times \frac{2\pi}{60} = 10\pi\text{ rad/s}$. $\alpha = \frac{10\pi}{10} = \pi\text{ rad/s}^{2}$.
7. **d:** In pure rolling without slipping, $v_{\text{contact}} = v - R\omega = 0$.
8. **d:** In the truck frame, pseudo-force $ma$ acts backward and static friction $f$ acts forward. Thus $ma - f = ma_{\text{rel}}$ and $fR = \frac{1}{2}mR^{2}(a_{\text{rel}}/R) \implies f = \frac{1}{2}ma_{\text{rel}}$. Hence $ma = \frac{3}{2}ma_{\text{rel}} \implies a_{\text{rel}} = \frac{2}{3}a$. To roll distance $d$ backward: $d = \frac{1}{2}\left(\frac{2}{3}a\right)t^{2} \implies at^{2} = 3d$. Distance moved by truck: $s = \frac{1}{2}at^{2} = \frac{3}{2}d$.
9. **c:** In pure rolling, $v_{\text{top}} = v_{\text{CM}} + R\omega = v + v = 2v$.
10. **c:** $\theta = \omega_0 t + \frac{1}{2}\alpha t^{2} = 0 + \frac{1}{2}(4)(5)^{2} = 50\text{ rad}$.
11. **b:** For a hollow sphere, $k^{2}/R^{2} = 2/3$. Thus $a = \frac{g\sin\theta}{1 + 2/3} = \frac{3}{5}g\sin\theta$.
12. **a:** For a ring, $k^{2}/R^{2} = 1$, so $K_{\text{rot}} = \frac{1}{2}Mv^{2} = K_{\text{trans}}$. Thus $\frac{K_{\text{rot}}}{K_{\text{total}}} = \frac{1}{2}$.
13. **c:** Complete equilibrium requires both translational equilibrium ($\sum \vec{F}_{\text{ext}} = 0$) and rotational equilibrium ($\sum \vec{\tau}_{\text{ext}} = 0$).
14. **b:** For a ring, $k^{2}/R^{2} = 1$, so $f = \frac{mg\sin\theta}{1 + 1} = \frac{1}{2}mg\sin\theta \le \mu mg\cos\theta \implies \mu_{\min} = \frac{1}{2}\tan\theta$.
15. **b:** Using $\omega^{2} = \omega_0^{2} - 2\alpha\theta$: $0 = 400 - 4\theta \implies \theta = 100\text{ rad}$. Number of revolutions $N = \frac{\theta}{2\pi} = \frac{100}{2\pi} = \frac{50}{\pi}$.

---

## Topic 5.4: Comparison of Linear & Rotational Motions; Moment of Inertia and Radius of Gyration

### Full Detailed Explanation

#### Everyday Intuition
In straight-line motion, **mass ($m$)** measures how hard it is to push or stop an object. In rotational motion, it is NOT just the mass that matters—it is **how far that mass is spread from the axis of rotation**! A heavy bicycle wheel (where most mass is at the outer rim) is much harder to spin up than a solid wooden disc of the exact same mass. This rotational inertia is called **Moment of Inertia ($I$)**.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Moment of Inertia (I = Σmᵢrᵢ²) of Standard Rigid Bodies" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u5t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u5t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u5t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u5t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u5t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="222" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Moment of Inertia (I = Σmᵢrᵢ²) of Standard Rigid Bodies</text>
  <!-- Ring -->
  <circle cx="96" cy="108" r="36" fill="none" stroke="#DC2626" stroke-width="6"/>
  <circle cx="96" cy="108" r="3" fill="currentColor"/>
  <text x="96" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Ring</text>
  <text x="96" y="180" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">I = MR²</text>
  <!-- Disc -->
  <circle cx="240" cy="108" r="36" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="240" cy="108" r="3" fill="currentColor"/>
  <text x="240" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Solid Disc</text>
  <text x="240" y="180" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">I = ½MR²</text>
  <!-- Hollow Sphere -->
  <circle cx="390" cy="108" r="36" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="3.2" stroke-dasharray="6,3"/>
  <ellipse cx="390" cy="108" rx="36" ry="12" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="390" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Hollow Sphere</text>
  <text x="390" y="180" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">I = ⅔MR²</text>
  <!-- Solid Sphere -->
  <circle cx="540" cy="108" r="36" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="2.2"/>
  <ellipse cx="540" cy="108" rx="36" ry="12" fill="none" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="540" y="164" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Solid Sphere</text>
  <text x="540" y="180" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">I = ⅖MR²</text>
  <text x="320" y="212" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">Radius of Gyration K = √(I/M) · Rod (COM): ML²/12 · Rod (end): ML²/3</text>
</svg>

1. **Moment of Inertia ($I$):**
   - Defined for a system of particles as:
$$I = \sum m_i r_i^{2}$$
   - Depends on: (1) Mass of the body, (2) Distribution of mass, and (3) Position and orientation of the axis of rotation.
   - **Does NOT depend on** angular velocity $\omega$ or torque $\tau$!
2. **Radius of Gyration ($k$):**
   - The effective distance from the axis where the entire mass $M$ could be concentrated to give the exact same moment of inertia:
$$I = M k^{2} \implies k = \sqrt{\frac{I}{M}}$$
3. **Standard Moments of Inertia (About Centre of Mass Axis — Memorize These!):**
   - **Thin Ring / Hollow Cylinder** (about central axis): $I = MR^{2}$
   - **Uniform Disc / Solid Cylinder** (about central axis): $I = \frac{1}{2}MR^{2}$
   - **Uniform Thin Rod of length $L$** (about centre, $\perp$ to rod): $I = \frac{1}{12}ML^{2}$
   - **Uniform Thin Rod of length $L$** (about one end, $\perp$ to rod): $I = \frac{1}{3}ML^{2}$
   - **Solid Sphere** (about diameter): $I = \frac{2}{5}MR^{2}$
   - **Hollow Sphere / Thin Spherical Shell** (about diameter): $I = \frac{2}{3}MR^{2}$
4. **One-to-One Comparison (Linear vs. Rotational):**
   - Displacement $x \leftrightarrow$ Angular displacement $\theta$
   - Velocity $v \leftrightarrow$ Angular velocity $\omega$
   - Acceleration $a \leftrightarrow$ Angular acceleration $\alpha$
   - Mass $m \leftrightarrow$ Moment of inertia $I$
   - Force $F = ma \leftrightarrow$ Torque $\tau = I\alpha$
   - Momentum $p = mv \leftrightarrow$ Angular momentum $L = I\omega$
   - Kinetic Energy $K = \frac{1}{2}mv^{2} \leftrightarrow$ Rotational KE $K_{\text{rot}} = \frac{1}{2}I\omega^{2}$
   - Power $P = Fv \leftrightarrow$ Rotational Power $P = \tau\omega$

#### Formulas, Symbols & SI Units
- Moment of inertia: $I = \sum m_i r_i^{2}$
- Radius of gyration: $k = \sqrt{\frac{I}{M}}$
- Total KE of a rolling body: $K_{\text{total}} = \frac{1}{2}mv^{2}\left(1 + \frac{k^{2}}{R^{2}}\right)$
- $I$: Moment of inertia, SI unit is $\text{kg}\cdot\text{m}^{2}$.
- $k$: Radius of gyration, SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Mixing up $\frac{2}{5}MR^{2}$ (solid sphere) and $\frac{2}{3}MR^{2}$ (hollow sphere). **Correction:** In a hollow sphere, ALL the mass is far away at the surface, so its moment of inertia MUST be larger ($\frac{2}{3} > \frac{2}{5}$)!
- **Trap 2:** Thinking $I$ changes when a wheel spins faster. $I$ is purely a geometric/mass property.

#### AMUEEE Speed Shortcuts
- **Total Rolling KE Fraction:** For any rolling body, the ratio of rotational KE to translational KE is simply $\frac{K_{\text{rot}}}{K_{\text{trans}}} = \frac{k^{2}}{R^{2}}$.

---

### Solved Examples (Topic 5.4)

#### Example 1 (Basic Foundation)
**Question:** Find the moment of inertia and radius of gyration of a solid sphere of mass $5\text{ kg}$ and radius $2\text{ m}$ about its diameter.
**Solution:**
- Step 1: $I = \frac{2}{5}MR^{2} = \frac{2}{5}(5)(2)^{2} = 8\text{ kg}\cdot\text{m}^{2}$.
- Step 2: $k = \sqrt{\frac{I}{M}} = \sqrt{\frac{8}{5}} = \sqrt{1.6}\text{ m}$.

#### Example 2 (Application)
**Question:** Four particles of mass $2\text{ kg}$ each are placed at the four corners of a square of side $2\text{ m}$. Find the moment of inertia about an axis passing through the centre perpendicular to the plane.
**Solution:**
- Step 1: Distance of each corner from centre $r = \frac{\text{diagonal}}{2} = \frac{2\sqrt{2}}{2} = \sqrt{2}\text{ m}$.
- Step 2: $I = 4 \times m r^{2} = 4 \times 2 \times (\sqrt{2})^{2} = 16\text{ kg}\cdot\text{m}^{2}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Find the ratio of the radius of gyration of a circular disc to that of a circular ring of the same radius about their central axes.
**Solution:**
- Step 1: $k_{\text{disc}} = \frac{R}{\sqrt{2}}$ and $k_{\text{ring}} = R$.
- Step 2: Ratio $\frac{k_{\text{disc}}}{k_{\text{ring}}} = \frac{1}{\sqrt{2}}$.

#### Example 4 (Application)
A uniform thin rod of mass $M$ and length $L$ is pivoted smoothly at one end and held horizontally. When released from rest, find (a) its angular speed $\omega$ when it passes through the vertical position, and (b) the linear speed of its free end at that instant.

**Solution:**
The centre of mass of the rod falls through a vertical distance $h = \frac{L}{2}$.
By conservation of mechanical energy:
$$Mg\frac{L}{2} = \frac{1}{2} I_{\text{end}} \omega^{2}$$
Since $I_{\text{end}} = \frac{1}{3}ML^{2}$:
$$\frac{MgL}{2} = \frac{1}{2}\left(\frac{ML^{2}}{3}\right)\omega^{2} \implies \omega^{2} = \frac{3g}{L} \implies \omega = \sqrt{\frac{3g}{L}}$$
The linear speed of the free end (distance $L$ from pivot) is:
$$v_{\text{tip}} = L\omega = \sqrt{3gL}$$

#### Example 5 (AMUEEE Entrance Level)
A uniform solid cylinder of mass $M$ and radius $R$ has a light string wrapped around it. The free end of the string is tied to a ceiling, and the cylinder is released from rest (like a yo-yo). Find its downward acceleration $a$ and the tension $T$ in the string.

**Solution:**
For the downward translation of the centre of mass:
$$Mg - T = Ma \qquad \text{...(1)}$$
For rotation about the centre of mass (with no slipping, $\alpha = a/R$):
$$T R = I \alpha = \left(\frac{1}{2}MR^{2}\right)\left(\frac{a}{R}\right) \implies T = \frac{1}{2}Ma \qquad \text{...(2)}$$
Substituting (2) into (1):
$$Mg - \frac{1}{2}Ma = Ma \implies \frac{3}{2}Ma = Mg \implies a = \frac{2}{3}g$$
From (2):
$$T = \frac{1}{2}M\left(\frac{2}{3}g\right) = \frac{1}{3}Mg$$

---

### "Try These" Questions (Topic 5.4)
1. **[AMUEEE 2019]** Moment of inertia of an object does NOT depend upon:
   a) Mass of object
   b) Mass distribution
   c) Angular velocity
   d) Axis of rotation

2. **[AMUEEE 2020]** Two balls of masses $m$ and $2m$ are attached to the ends of a light rod of length $L$. The rod rotates with an angular speed $\omega$ about an axis passing through the centre of mass of the system and perpendicular to the rod. Find the angular momentum of the system about the axis of rotation:
   a) $\frac{2}{3}m\omega L^{2}$
   b) $\frac{1}{3}\omega^{2} L m$
   c) $\frac{2}{3}\omega^{2} L m$
   d) $\frac{1}{3}L m$

3. **[Practice Question]** The radius of gyration of a uniform thin rod of length $L$ about an axis passing through its centre and perpendicular to its length is:
   a) $\frac{L}{\sqrt{12}}$
   b) $\frac{L}{\sqrt{3}}$
   c) $\frac{L}{2}$
   d) $\frac{L}{12}$

4. **[Practice Question]** A solid sphere of mass $M$ and radius $R$ rolls without slipping with speed $v$. Its total kinetic energy is:
   a) $\frac{1}{2}Mv^{2}$
   b) $\frac{7}{10}Mv^{2}$
   c) $\frac{3}{4}Mv^{2}$
   d) $Mv^{2}$

5. **[Practice Question]** Which of the following bodies of the same mass $M$ and radius $R$ has the largest moment of inertia about its central symmetry axis?
   a) Solid sphere
   b) Solid cylinder
   c) Hollow sphere
   d) Thin circular ring

6. **[Practice Question]** The rotational analogue of linear mass $m$ is:
   a) Torque
   b) Angular momentum
   c) Moment of inertia
   d) Angular velocity

7. **[Practice Question]** A solid cylinder of mass $2\text{ kg}$ and radius $0.5\text{ m}$ rotates at $4\text{ rad/s}$ about its central axis. Its rotational kinetic energy is:
   a) $1\text{ J}$
   b) $2\text{ J}$
   c) $4\text{ J}$
   d) $8\text{ J}$

8. **[AMUEEE Pattern Practice]** Two rigid bodies have moments of inertia $I$ and $2I$ about their respective axes of rotation. If their rotational kinetic energies are equal, the ratio of their angular momenta $L_1 : L_2$ is:
   a) $1 : 2$
   b) $2 : 1$
   c) $1 : \sqrt{2}$
   d) $\sqrt{2} : 1$

9. **[AMUEEE Pattern Practice]** The ratio of the radius of gyration of a thin circular disc to that of a solid sphere (both of the same radius $R$) about their respective diameters is:
   a) $\sqrt{5} : 2\sqrt{2}$
   b) $5 : 4$
   c) $\sqrt{5} : 2$
   d) $2 : \sqrt{5}$

10. **[AMUEEE Pattern Practice]** A solid sphere of mass $M$ and radius $R$ rolls without slipping with linear speed $v$. The ratio of its translational kinetic energy to its total kinetic energy is:
   a) $\frac{2}{5}$
   b) $\frac{2}{7}$
   c) $\frac{5}{7}$
   d) $\frac{3}{5}$

11. **[Practice Question]** The rotational analogue of linear impulse $F\,\Delta t$ is:
   a) Angular velocity $\omega$
   b) Torque $\tau$
   c) Angular impulse $\tau\,\Delta t$
   d) Moment of inertia $I$

12. **[Practice Question]** The radius of gyration of a solid cylinder of mass $M$ and radius $R$ about its central symmetry axis is:
   a) $R$
   b) $\frac{R}{\sqrt{2}}$
   c) $\frac{R}{2}$
   d) $\sqrt{\frac{2}{5}}\,R$

13. **[Practice Question]** A torque of $10\text{ N}\cdot\text{m}$ rotates a wheel of moment of inertia $2\text{ kg}\cdot\text{m}^{2}$ starting from rest. The rotational kinetic energy after $3\text{ s}$ is:
   a) $90\text{ J}$
   b) $150\text{ J}$
   c) $225\text{ J}$
   d) $450\text{ J}$

14. **[Practice Question]** If the rotational kinetic energy of a body is increased by $300\%$, its angular momentum increases by:
   a) $100\%$
   b) $150\%$
   c) $200\%$
   d) $300\%$

15. **[Practice Question]** A uniform rod of mass $2\text{ kg}$ and length $3\text{ m}$ rotates at $4\text{ rad/s}$ about a perpendicular axis through its centre. Its moment of inertia about that axis is:
   a) $1.5\text{ kg}\cdot\text{m}^{2}$
   b) $3.0\text{ kg}\cdot\text{m}^{2}$
   c) $6.0\text{ kg}\cdot\text{m}^{2}$
   d) $18.0\text{ kg}\cdot\text{m}^{2}$

#### Answer Key (Topic 5.4)
1. c
2. a
3. a
4. b
5. d
6. c
7. b
8. c
9. a
10. c
11. c
12. b
13. c
14. a
15. a

#### Step-by-Step Solutions (Topic 5.4)
1. **c:** Moment of inertia depends on mass, mass distribution, and axis of rotation, but NOT on angular velocity.
2. **a:** Distance of CM from $2m$ is $r_1 = \frac{L}{3}$ and from $m$ is $r_2 = \frac{2L}{3}$. Moment of inertia $I = 2m\left(\frac{L}{3}\right)^{2} + m\left(\frac{2L}{3}\right)^{2} = \frac{2mL^{2}}{9} + \frac{4mL^{2}}{9} = \frac{2}{3}mL^{2}$. Angular momentum $L = I\omega = \frac{2}{3}m\omega L^{2}$.
3. **a:** $I = \frac{1}{12}ML^{2} = Mk^{2} \implies k = \frac{L}{\sqrt{12}}$.
4. **b:** $K_{\text{total}} = \frac{1}{2}Mv^{2}\left(1 + \frac{2}{5}\right) = \frac{7}{10}Mv^{2}$.
5. **d:** Thin circular ring has $I = MR^{2}$, which is larger than hollow sphere ($\frac{2}{3}MR^{2}$), solid cylinder ($\frac{1}{2}MR^{2}$), and solid sphere ($\frac{2}{5}MR^{2}$).
6. **c:** Moment of inertia $I$ plays the exact role in rotation that mass $m$ plays in linear motion.
7. **b:** $I = \frac{1}{2}MR^{2} = \frac{1}{2}(2)(0.5)^{2} = 0.25\text{ kg}\cdot\text{m}^{2}$. $K_{\text{rot}} = \frac{1}{2}I\omega^{2} = \frac{1}{2}(0.25)(4)^{2} = 2\text{ J}$.
8. **c:** Since $K = \frac{L^{2}}{2I}$, we have $L = \sqrt{2IK}$. For equal $K$, $\frac{L_1}{L_2} = \sqrt{\frac{I_1}{I_2}} = \sqrt{\frac{I}{2I}} = \frac{1}{\sqrt{2}}$.
9. **a:** For a disc about a diameter, $I = \frac{1}{4}MR^{2} \implies k_1 = \frac{R}{2}$. For a solid sphere about a diameter, $I = \frac{2}{5}MR^{2} \implies k_2 = \sqrt{\frac{2}{5}}\,R$. Ratio $\frac{k_1}{k_2} = \frac{1/2}{\sqrt{2/5}} = \frac{\sqrt{5}}{2\sqrt{2}}$.
10. **c:** $K_{\text{trans}} = \frac{1}{2}Mv^{2}$ and $K_{\text{total}} = \frac{1}{2}Mv^{2}\left(1 + \frac{2}{5}\right) = \frac{7}{10}Mv^{2}$. Ratio $= \frac{1/2}{7/10} = \frac{5}{7}$.
11. **c:** From $\tau = \frac{dL}{dt}$, the rotational analogue of linear impulse $F\,\Delta t = \Delta p$ is angular impulse $\tau\,\Delta t = \Delta L$.
12. **b:** $I = \frac{1}{2}MR^{2} = Mk^{2} \implies k = \frac{R}{\sqrt{2}}$.
13. **c:** $\alpha = \frac{\tau}{I} = \frac{10}{2} = 5\text{ rad/s}^{2}$. After $3\text{ s}$, $\omega = 5 \times 3 = 15\text{ rad/s}$. Thus $K = \frac{1}{2}I\omega^{2} = \frac{1}{2}(2)(15)^{2} = 225\text{ J}$.
14. **a:** $K\prime = K + 3K = 4K$. Since $L = \sqrt{2IK}$, $L\prime = \sqrt{4}\,L = 2L$, which is a $100\%$ increase.
15. **a:** $I = \frac{ML^{2}}{12} = \frac{2 \times 3^{2}}{12} = \frac{18}{12} = 1.5\text{ kg}\cdot\text{m}^{2}$.

---

## Topic 5.5: Parallel and Perpendicular Axes Theorems and Their Applications

### Full Detailed Explanation

#### Everyday Intuition
Suppose you already know the moment of inertia of a disc spinning around its centre, and now an exam question asks for its moment of inertia about a tangent on its rim! You don't need to do any integration—two super-simple geometric shortcuts, the **Parallel Axes Theorem** and **Perpendicular Axes Theorem**, let you shift or rotate the axis in 10 seconds!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Parallel Axis (I = I_cm + Md²) &amp;amp; Perpendicular Axis (I_z = I_x + I_y)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u5t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u5t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u5t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u5t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u5t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="227" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Parallel Axis (I = I_cm + Md²) &amp;amp; Perpendicular Axis (I_z = I_x + I_y)</text>
  <!-- Parallel axis -->
  <ellipse cx="165" cy="115" rx="95" ry="48" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="165" y1="50" x2="165" y2="178" stroke="#DC2626" stroke-width="2.2" marker-end="url(#ar-u5t5)"/>
  <line x1="230" y1="50" x2="230" y2="178" stroke="#B8860B" stroke-width="2.2" marker-end="url(#ag-u5t5)"/>
  <line x1="165" y1="115" x2="230" y2="115" stroke="currentColor" stroke-width="1.6" marker-start="url(#ak-u5t5)" marker-end="url(#ak-u5t5)"/>
  <text x="197" y="107" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">d</text>
  <text x="155" y="64" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#DC2626">I_cm</text>
  <text x="238" y="64" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#B8860B">I</text>
  <text x="165" y="198" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Parallel Axis: I = I_cm + Md²</text>
  <text x="165" y="216" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Valid for ANY 3D body</text>
  <line x1="322" y1="45" x2="322" y2="220" stroke="#64748B" stroke-dasharray="4,4"/>
  <!-- Perpendicular axis -->
  <polygon points="390,145 505,115 585,145 470,175" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.8"/>
  <line x1="487" y1="145" x2="487" y2="54" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-u5t5)"/>
  <line x1="487" y1="145" x2="595" y2="145" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u5t5)"/>
  <line x1="487" y1="145" x2="405" y2="178" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u5t5)"/>
  <text x="498" y="66" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">Z (I_z)</text>
  <text x="600" y="149" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">X</text>
  <text x="394" y="182" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="end" fill="#0F9D58">Y</text>
  <text x="485" y="198" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Perp. Axis: I_z = I_x + I_y</text>
  <text x="485" y="216" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Valid for PLANAR lamina only</text>
</svg>

1. **Theorem of Parallel Axes (Valid for ANY 2D or 3D body):**
   - The moment of inertia $I$ about any axis parallel to an axis through the **Centre of Mass** at perpendicular distance $d$ is:
$$I = I_{\text{CM}} + M d^{2}$$
   - Example: For a uniform disc about a tangent **perpendicular** to its plane (parallel to central axis, $d = R$):
$$I = \frac{1}{2}MR^{2} + MR^{2} = \frac{3}{2}MR^{2}$$
2. **Theorem of Perpendicular Axes (Valid ONLY for flat 2D planar bodies / laminae):**
   - For a flat body lying in the $x$-$y$ plane, the moment of inertia about the $z$-axis ($\perp$ to the plane) equals the sum of moments of inertia about two mutually perpendicular axes $x$ and $y$ lying in the plane and intersecting on the $z$-axis:
$$I_z = I_x + I_y$$
   - Example: For a circular disc, $I_z = \frac{1}{2}MR^{2}$. By symmetry, $I_x = I_y = I_{\text{diameter}}$. So $2 I_{\text{diameter}} = \frac{1}{2}MR^{2} \implies I_{\text{diameter}} = \frac{1}{4}MR^{2}$.

#### Formulas, Symbols & SI Units
- Parallel axes theorem: $I = I_{\text{CM}} + M d^{2}$
- Perpendicular axes theorem (2D lamina only): $I_z = I_x + I_y$
- $I_{\text{CM}}$: Moment of inertia about an axis through the centre of mass, SI unit is $\text{kg}\cdot\text{m}^{2}$.
- $d$: Perpendicular distance between the two parallel axes, SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Applying the Perpendicular Axes Theorem to a **3D body** like a sphere or cylinder! **Correction:** Perpendicular axes theorem is strictly for **flat 2D bodies** (ring, disc, rectangular plate).
- **Trap 2:** Using $I_2 = I_1 + Md^{2}$ when NEITHER axis passes through the Centre of Mass. **Correction:** One of the two axes MUST pass through the **Centre of Mass**!

#### AMUEEE Speed Shortcuts
- **Disc Tangent Cheat Sheet (Huge AMUEEE Favorite):**
  - About central axis ($\perp$ to plane): $\frac{1}{2}MR^{2}$
  - About diameter (in plane): $\frac{1}{4}MR^{2}$
  - About tangent **in plane** (parallel to diameter): $\frac{1}{4}MR^{2} + MR^{2} = \frac{5}{4}MR^{2}$
  - About tangent **$\perp$ to plane** (parallel to central axis): $\frac{1}{2}MR^{2} + MR^{2} = \frac{3}{2}MR^{2}$

---

### Solved Examples (Topic 5.5)

#### Example 1 (Basic Foundation)
**Question:** Find the moment of inertia of a thin circular ring of mass $M$ and radius $R$ about its diameter.
**Solution:**
- Step 1: By perpendicular axes theorem, $I_z = I_x + I_y \implies MR^{2} = 2 I_{\text{diameter}} \implies I_{\text{diameter}} = \frac{1}{2}MR^{2}$.

#### Example 2 (Application)
**Question:** Find the moment of inertia of a solid sphere of mass $M$ and radius $R$ about a tangent to its surface.
**Solution:**
- Step 1: By parallel axes theorem ($d = R$): $I = I_{\text{CM}} + MR^{2} = \frac{2}{5}MR^{2} + MR^{2} = \frac{7}{5}MR^{2}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Find the moment of inertia of a thin rod of mass $M$ and length $L$ about an axis perpendicular to it at a distance $L/4$ from its centre.
**Solution:**
- Step 1: $I = I_{\text{CM}} + M(L/4)^{2} = \frac{1}{12}ML^{2} + \frac{1}{16}ML^{2} = \frac{4 + 3}{48}ML^{2} = \frac{7}{48}ML^{2}$.

#### Example 4 (Application)
Four identical thin uniform rods, each of mass $m$ and length $L$, are joined to form a rigid square frame. Find the moment of inertia of the frame (a) about an axis passing through its centre and perpendicular to its plane, and (b) about one of its diagonals.

**Solution:**
**(a) Axis through centre, perpendicular to the plane:**
Each rod has $I_{\text{CM}} = \frac{mL^{2}}{12}$, and its centre lies at a perpendicular distance $d = \frac{L}{2}$ from the centre of the square. By the parallel axes theorem:
$$I_{\text{one rod}} = \frac{mL^{2}}{12} + m\left(\frac{L}{2}\right)^{2} = \frac{mL^{2}}{12} + \frac{mL^{2}}{4} = \frac{mL^{2}}{3}$$
For four identical rods:
$$I_z = 4 \times \frac{mL^{2}}{3} = \frac{4}{3}mL^{2}$$

**(b) Axis along a diagonal:**
The two diagonals are mutually perpendicular in the plane of the lamina and symmetric, so $I_{\text{diag},1} = I_{\text{diag},2}$. By the perpendicular axes theorem:
$$I_z = I_{\text{diag},1} + I_{\text{diag},2} = 2 I_{\text{diag}} \implies I_{\text{diag}} = \frac{I_z}{2} = \frac{2}{3}mL^{2}$$

#### Example 5 (AMUEEE Entrance Level)
A uniform annular disc of mass $M$ has outer radius $R$ and a concentric circular hole of inner radius $R/2$. Find its moment of inertia about an axis passing through its centre and perpendicular to its plane.

**Solution:**
Let $\sigma$ be the uniform surface mass density:
$$\sigma = \frac{M}{\pi\left(R^{2} - (R/2)^{2}\right)} = \frac{M}{\frac{3}{4}\pi R^{2}} = \frac{4M}{3\pi R^{2}}$$
- Mass of complete disc of radius $R$: $M_1 = \sigma\pi R^{2} = \frac{4}{3}M$.
- Mass of removed concentric disc of radius $R/2$: $M_2 = \sigma\pi(R/2)^{2} = \frac{1}{3}M$.

Subtracting moments of inertia about the common central axis:
$$I = \frac{1}{2}M_1 R^{2} - \frac{1}{2}M_2\left(\frac{R}{2}\right)^{2} = \frac{1}{2}\left(\frac{4M}{3}\right)R^{2} - \frac{1}{2}\left(\frac{M}{3}\right)\frac{R^{2}}{4} = \frac{2}{3}MR^{2} - \frac{1}{24}MR^{2} = \frac{15}{24}MR^{2} = \frac{5}{8}MR^{2}$$
*(Quick check: using $I = \frac{1}{2}M(R_1^{2} + R_2^{2}) = \frac{1}{2}M(R^{2} + R^{2}/4) = \frac{5}{8}MR^{2}$.)*

---

### "Try These" Questions (Topic 5.5)
1. **[AMUEEE 2016]** If the moment of inertia of a disc about an axis tangential and parallel to its surface be $I$, then the moment of inertia about an axis tangential but perpendicular to the surface will be:
   a) $\frac{6}{5}I$
   b) $\frac{3}{4}I$
   c) $\frac{3}{2}I$
   d) $\frac{5}{4}I$

2. **[AMUEEE 2026]** A uniform disc of mass $M$ and radius $R$ has a moment of inertia $I$ about its central axis. The moment of inertia about a tangent to the disc that is parallel to the central axis is:
   a) $\frac{3}{2}MR^{2}$
   b) $\frac{7}{2}MR^{2}$
   c) $\frac{5}{2}MR^{2}$
   d) $\frac{2}{5}MR^{2}$

3. **[Practice Question]** The moment of inertia of a hollow sphere of mass $M$ and radius $R$ about a tangent to its surface is:
   a) $\frac{2}{3}MR^{2}$
   b) $\frac{5}{3}MR^{2}$
   c) $\frac{7}{5}MR^{2}$
   d) $\frac{3}{2}MR^{2}$

4. **[Practice Question]** The perpendicular axes theorem is applicable to:
   a) A solid sphere
   b) A solid cylinder
   c) A flat circular disc
   d) A solid cube

5. **[Practice Question]** The moment of inertia of a thin ring of mass $M$ and radius $R$ about a tangent in its own plane is:
   a) $\frac{1}{2}MR^{2}$
   b) $\frac{3}{2}MR^{2}$
   c) $2MR^{2}$
   d) $\frac{5}{4}MR^{2}$

6. **[Practice Question]** The moment of inertia of a uniform rod of mass $M$ and length $L$ about an axis passing through one end and perpendicular to its length is:
   a) $\frac{1}{12}ML^{2}$
   b) $\frac{1}{6}ML^{2}$
   c) $\frac{1}{3}ML^{2}$
   d) $\frac{1}{2}ML^{2}$

7. **[Practice Question]** For a given rigid body, the moment of inertia is **minimum** about an axis passing through:
   a) Its geometric edge
   b) Its centre of mass
   c) Any external point
   d) Its heaviest corner

8. **[AMUEEE Pattern Practice]** The moment of inertia of a uniform solid sphere of mass $M$ and radius $R$ about a tangent to its surface is:
   a) $\frac{2}{5}MR^{2}$
   b) $\frac{5}{3}MR^{2}$
   c) $\frac{7}{5}MR^{2}$
   d) $\frac{3}{2}MR^{2}$

9. **[AMUEEE Pattern Practice]** The moment of inertia of a uniform solid cylinder of mass $M$, radius $R$, and length $L$ about an axis passing through its centre and perpendicular to its symmetry axis is:
   a) $M\left(\frac{R^{2}}{4} + \frac{L^{2}}{12}\right)$
   b) $M\left(\frac{R^{2}}{2} + \frac{L^{2}}{12}\right)$
   c) $M\left(\frac{R^{2}}{4} + \frac{L^{2}}{3}\right)$
   d) $M\left(\frac{R^{2}}{2} + \frac{L^{2}}{3}\right)$

10. **[AMUEEE Pattern Practice]** Two identical uniform solid spheres, each of mass $M$ and radius $R$, are joined touching each other. Their moment of inertia about an axis passing through their point of contact and perpendicular to the line joining their centres is:
   a) $\frac{4}{5}MR^{2}$
   b) $\frac{12}{5}MR^{2}$
   c) $\frac{14}{5}MR^{2}$
   d) $\frac{7}{5}MR^{2}$

11. **[Practice Question]** The moment of inertia of a thin circular ring of mass $M$ and radius $R$ about a tangent perpendicular to its plane is:
   a) $MR^{2}$
   b) $\frac{3}{2}MR^{2}$
   c) $2MR^{2}$
   d) $\frac{5}{2}MR^{2}$

12. **[Practice Question]** The moment of inertia of a uniform circular disc of mass $M$ and radius $R$ about a diameter is:
   a) $\frac{1}{2}MR^{2}$
   b) $\frac{1}{4}MR^{2}$
   c) $\frac{5}{4}MR^{2}$
   d) $\frac{3}{2}MR^{2}$

13. **[Practice Question]** A uniform square plate of mass $M$ and side $a$ has moment of inertia $I$ about an axis through its centre parallel to one side. Its moment of inertia about an axis coinciding with one edge is:
   a) $2I$
   b) $3I$
   c) $4I$
   d) $6I$

14. **[Practice Question]** Three point masses, each of mass $m$, are placed at the corners of an equilateral triangle of side $a$. The moment of inertia of the system about an axis coinciding with one side of the triangle is:
   a) $\frac{1}{2}ma^{2}$
   b) $\frac{3}{4}ma^{2}$
   c) $ma^{2}$
   d) $\frac{3}{2}ma^{2}$

15. **[Practice Question]** The parallel axes theorem $I = I_{\text{CM}} + Md^{2}$ is valid for:
   a) Plane laminas only
   b) Spherical bodies only
   c) Any rigid body of any shape (2D or 3D)
   d) Bodies with zero mass density gradient only

#### Answer Key (Topic 5.5)
1. a
2. a
3. b
4. c
5. b
6. c
7. b
8. c
9. a
10. c
11. c
12. b
13. c
14. b
15. c

#### Step-by-Step Solutions (Topic 5.5)
1. **a:** Tangent parallel to surface (in plane): $I = \frac{5}{4}MR^{2}$. Tangent perpendicular to surface: $I' = \frac{3}{2}MR^{2} = \frac{3}{2} \times \frac{4}{5}I = \frac{6}{5}I$.
2. **a:** By parallel axes theorem, $I_{\text{tangent}} = I_{\text{central}} + MR^{2} = \frac{1}{2}MR^{2} + MR^{2} = \frac{3}{2}MR^{2}$.
3. **b:** $I = I_{\text{CM}} + MR^{2} = \frac{2}{3}MR^{2} + MR^{2} = \frac{5}{3}MR^{2}$.
4. **c:** Perpendicular axes theorem applies only to 2D planar bodies (like a flat disc).
5. **b:** $I_{\text{diameter}} = \frac{1}{2}MR^{2}$. By parallel axes theorem, $I_{\text{tangent in plane}} = \frac{1}{2}MR^{2} + MR^{2} = \frac{3}{2}MR^{2}$.
6. **c:** $I = \frac{1}{12}ML^{2} + M(L/2)^{2} = \frac{1}{12}ML^{2} + \frac{1}{4}ML^{2} = \frac{1}{3}ML^{2}$.
7. **b:** Since $I = I_{\text{CM}} + Md^{2}$ and $Md^{2} \ge 0$, $I$ is minimum when $d = 0$ (at the centre of mass).
8. **c:** By the parallel axes theorem: $I_{\text{tangent}} = I_{\text{CM}} + MR^{2} = \frac{2}{5}MR^{2} + MR^{2} = \frac{7}{5}MR^{2}$.
9. **a:** Adding the thin-disc diameter term ($R^{2}/4$) and thin-rod central term ($L^{2}/12$) gives $I = M\left(\frac{R^{2}}{4} + \frac{L^{2}}{12}\right)$.
10. **c:** The axis is tangent to each sphere. Hence $I = 2\left(\frac{2}{5}MR^{2} + MR^{2}\right) = 2\left(\frac{7}{5}MR^{2}\right) = \frac{14}{5}MR^{2}$.
11. **c:** By parallel axes theorem, $I = I_{\text{CM}} + MR^{2} = MR^{2} + MR^{2} = 2MR^{2}$.
12. **b:** By perpendicular axes theorem, $2I_d = I_z = \frac{1}{2}MR^{2} \implies I_d = \frac{1}{4}MR^{2}$.
13. **c:** $I = \frac{Ma^{2}}{12}$. Shifting by $d = \frac{a}{2}$ gives $I_{\text{edge}} = \frac{Ma^{2}}{12} + M\frac{a^{2}}{4} = \frac{Ma^{2}}{3} = 4I$.
14. **b:** Two masses lie on the axis ($r = 0$). The third mass lies at perpendicular distance $r = \frac{\sqrt{3}}{2}a$. Thus $I = m\left(\frac{\sqrt{3}}{2}a\right)^{2} = \frac{3}{4}ma^{2}$.
15. **c:** Unlike the perpendicular axes theorem (2D laminas only), the parallel axes theorem applies universally to all rigid bodies in 2D or 3D, provided one axis passes through the centre of mass.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2016]** A disc of mass $M$ and radius $R$ is rolling with angular speed $\omega$ on a horizontal surface (x-axis). The magnitude of angular momentum of the disc about the origin $O$ (on the x-axis) is (here $v$ is the linear velocity of the disc):
   a) $\frac{3}{2}MR^{2}\omega^{2}$
   b) $MR^{2}\omega$
   c) $MRv$
   d) $\frac{3}{2}MRv$

2. **[AMUEEE 2016]** The torque acting on a body about a given point is given by $\vec{\tau} = \vec{A} \times \vec{L}$, where $\vec{A}$ is a constant vector and $\vec{L}$ is the angular momentum of the body about this point. It follows that:
   a) The magnitude of $\vec{L}$ does not change with time
   b) The component of $\vec{L}$ in the direction of $\vec{A}$ does not change with time
   c) $\frac{d\vec{L}}{dt}$ is perpendicular to $\vec{L}$ at all instants of time
   d) All the above choices are correct

3. **[AMUEEE 2016]** Find the $x$ and $y$-coordinates of the centre of mass of the three-particle system: $3\text{ kg}$ at $(0,0)$, $8\text{ kg}$ at $(1\text{ m}, 2\text{ m})$, and $4\text{ kg}$ at $(2\text{ m}, 1\text{ m})$:
   a) $1.0\text{ m}, 1.0\text{ m}$
   b) $1.3\text{ m}, 0.9\text{ m}$
   c) $1.1\text{ m}, 1.3\text{ m}$
   d) $1.3\text{ m}, 1.1\text{ m}$

4. **[AMUEEE 2018]** A particle of mass $m$ is moving with a constant velocity along a line parallel to the positive direction of the x-axis. The magnitude of its angular momentum with respect to the origin:
   a) Is zero
   b) Goes on increasing as $x$ increases
   c) Goes on decreasing as $x$ increases
   d) Remains constant for all positions of the particle

5. **[AMUEEE 2018]** A rectangular copper plate has its centre of mass at the origin $O$ and sides $AB = 2BC = 2\text{ m}$ ($x$ from $-1$ to $+1$, $y$ from $-0.5$ to $+0.5$). If the third-quadrant quarter part of the plate is removed, the centre of mass of the remaining plate would lie at:
   a) $\frac{1}{12}\text{ m}, \frac{1}{6}\text{ m}$
   b) $\frac{1}{6}\text{ m}, \frac{1}{12}\text{ m}$
   c) $\frac{1}{3}\text{ m}, \frac{1}{6}\text{ m}$
   d) $\frac{1}{3}\text{ m}, \frac{1}{2}\text{ m}$

6. **[AMUEEE 2019]** In a bicycle, the radius of the rear wheel is twice the radius of the front wheel. If $r_f$ and $r_r$ are the radii, and $v_f$ and $v_r$ are the speeds of the topmost points of the front and rear wheels, then:
   a) $v_r = 2v_f$
   b) $v_f = 2v_r$
   c) $v_f = v_r$
   d) $v_f > v_r$

7. **[AMUEEE 2020]** A tangential force $F$ acts at the top of a thin spherical shell of mass $m$ and radius $R$. The acceleration of the shell, if it rolls without slipping, is:
   a) $\frac{5F}{6m}$
   b) $\frac{6F}{5m}$
   c) $\frac{7m}{2F}$
   d) $\frac{2m}{7F}$

8. **[AMUEEE 2021]** A wheel of radius $r$ and weight $W$ is to be raised over an obstacle of height $h$ ($h < r$) by a horizontal force $F$ applied to the centre. The minimum value of $F$ is:
   a) $W\frac{\sqrt{h(2r - h)}}{r - h}$
   b) $W\frac{\sqrt{h(2r + h)}}{r - h}$
   c) $W\frac{\sqrt{h(2r - h)}}{r + h}$
   d) $W\frac{\sqrt{h(2r + h)}}{r + h}$

9. **[AMUEEE 2022]** If $\vec{v}_1$ and $\vec{v}_2$ represent the velocities of two particles of masses $m_1$ and $m_2$ respectively in the centre of mass (C.M.) frame with $m_1 > m_2$, among the following which will be the correct relation between their velocities?
   a) $|\vec{v}_1| = 0$
   b) $|\vec{v}_1| = |\vec{v}_2|$
   c) $|\vec{v}_1| < |\vec{v}_2|$
   d) $|\vec{v}_1| > |\vec{v}_2|$

10. **[AMUEEE 2023]** A shell acquires the initial velocity $v = 500\text{ m/s}$, having made $n = 7$ turns inside the barrel whose length is equal to $l = 22\text{ m}$. Assuming that the shell moves inside the barrel with uniform acceleration, the angular velocity of its axial rotation at the moment when the shell escapes the barrel is:
    a) $10^{3}\text{ rad/s}$
    b) $5 \times 10^{2}\text{ rad/s}$
    c) $2\pi\text{ rad/s}$
    d) $10^{2}\text{ rad/s}$

11. **[AMUEEE 2023]** What are the coordinates of the centre of mass of a uniform solid cone of base radius $R$ and height $H$ with respect to the base corner (where the centre of the base is at $x = R, y = 0$)?
    a) $(R, 3H/4)$
    b) $(R, H/4)$
    c) $(2R, H/3)$
    d) $(R, 4H/3)$

12. **[AMUEEE 2025]** A star is situated seven light-years away from an observer on Earth. It contracts due to gravitational collapse (mass remains the same) symmetrically, reducing its radius to one-seventh of its original value. If its initial angular speed is $\omega$, its new angular speed is:
    a) $49\omega$
    b) $\frac{\omega}{7}$
    c) $7\omega$
    d) $\frac{\omega}{49}$

13. **[Practice Question]** The moment of inertia of a uniform square plate of mass $M$ and side $a$ about an axis passing through its centre and perpendicular to its plane is:
    a) $\frac{Ma^{2}}{12}$
    b) $\frac{Ma^{2}}{6}$
    c) $\frac{Ma^{2}}{3}$
    d) $\frac{Ma^{2}}{2}$

14. **[Practice Question]** A solid cylinder of mass $M$ and radius $R$ rolls down an inclined plane of height $h$ without slipping. Its speed at the bottom is:
    a) $\sqrt{2gh}$
    b) $\sqrt{\frac{4}{3}gh}$
    c) $\sqrt{\frac{10}{7}gh}$
    d) $\sqrt{gh}$

15. **[Practice Question]** Two bodies have moments of inertia $I_1$ and $I_2$ ($I_1 > I_2$) and equal angular momentum. Which body has greater rotational kinetic energy?
    a) Body with $I_1$
    b) Body with $I_2$
    c) Both have equal kinetic energy
    d) Cannot be determined

16. **[Practice Question]** A torque of $20\text{ N}\cdot\text{m}$ is applied to a flywheel of moment of inertia $5\text{ kg}\cdot\text{m}^{2}$ initially at rest. The angular velocity after $3\text{ s}$ is:
    a) $4\text{ rad/s}$
    b) $12\text{ rad/s}$
    c) $15\text{ rad/s}$
    d) $60\text{ rad/s}$

17. **[Practice Question]** If $\vec{A} = 2\hat{i} + 3\hat{j}$ and $\vec{B} = 4\hat{i} + 6\hat{j}$, then $\vec{A} \times \vec{B}$ is:
    a) $0$
    b) $12\hat{k}$
    c) $-12\hat{k}$
    d) $26\hat{k}$

18. **[Practice Question]** A couple (two equal and opposite parallel forces separated by distance $d$) produces:
    a) Purely translational motion
    b) Purely rotational motion
    c) Both translational and rotational motion
    d) No motion

19. **[Practice Question]** The angular momentum of a particle of mass $m$ moving in a circle of radius $r$ with speed $v$ about the centre is:
    a) $mv/r$
    b) $mvr$
    c) $mv^{2}r$
    d) $mr^{2}v$

20. **[Practice Question]** A hollow cylinder and a solid cylinder of the same mass and radius roll without slipping with the same linear speed $v$. The ratio of their total kinetic energies ($K_{\text{hollow}} / K_{\text{solid}}$) is:
    a) $1 : 1$
    b) $4 : 3$
    c) $3 : 4$
    d) $2 : 1$

21. **[Practice Question]** A uniform rod of length $L$ is pivoted at one end and held horizontally. When released, its initial angular acceleration is:
    a) $\frac{g}{L}$
    b) $\frac{3g}{2L}$
    c) $\frac{2g}{3L}$
    d) $\frac{g}{2L}$

22. **[Practice Question]** The power delivered by a constant torque $\tau = 10\text{ N}\cdot\text{m}$ rotating a shaft at $\omega = 5\text{ rad/s}$ is:
    a) $2\text{ W}$
    b) $15\text{ W}$
    c) $50\text{ W}$
    d) $250\text{ W}$

23. **[Practice Question]** Three point masses $1\text{ kg}, 2\text{ kg},$ and $3\text{ kg}$ lie at $(0,0)$, $(3,0)$, and $(0,4)$ respectively. The x-coordinate of their centre of mass is:
    a) $1\text{ m}$
    b) $2\text{ m}$
    c) $1.5\text{ m}$
    d) $0.5\text{ m}$

24. **[Practice Question]** If the external torque on a rotating body is zero, then:
    a) $\alpha = 0$
    b) $\vec{L} = \text{constant}$
    c) $\frac{d\vec{L}}{dt} = 0$
    d) All of the above

25. **[Practice Question]** The SI unit of radius of gyration is:
    a) $\text{kg}\cdot\text{m}^{2}$
    b) $\text{m}$
    c) $\text{m}^{2}$
    d) $\text{rad/s}$

26. **[AMUEEE Pattern Practice]** A uniform rod of length $L$ and mass $M$ is pivoted at a distance $\frac{L}{4}$ from one end. The moment of inertia of the rod about this perpendicular axis is:
    a) $\frac{ML^{2}}{12}$
    b) $\frac{7}{48}ML^{2}$
    c) $\frac{1}{3}ML^{2}$
    d) $\frac{5}{48}ML^{2}$

27. **[AMUEEE Pattern Practice]** Two particles of masses $2\text{ kg}$ and $3\text{ kg}$ move with velocities $\vec{v}_1 = (3\hat{i} + 2\hat{j})\text{ m/s}$ and $\vec{v}_2 = (\hat{i} - 3\hat{j})\text{ m/s}$. The velocity of their centre of mass is:
    a) $(1.8\hat{i} - 1.0\hat{j})\text{ m/s}$
    b) $(2.0\hat{i} - 0.5\hat{j})\text{ m/s}$
    c) $(1.8\hat{i} + 1.0\hat{j})\text{ m/s}$
    d) $(2.2\hat{i} - 1.0\hat{j})\text{ m/s}$

28. **[AMUEEE Pattern Practice]** A solid sphere, a solid cylinder, and a thin ring of equal mass and radius are released from rest from the top of a rough incline and roll without slipping. The order in which they reach the bottom (first to last) is:
    a) Ring, cylinder, sphere
    b) Sphere, cylinder, ring
    c) Cylinder, sphere, ring
    d) All reach simultaneously

29. **[AMUEEE Pattern Practice]** A circular disc of mass $M$ and radius $R$ rolls without slipping with velocity $v$. A particle of mass $m = M/4$ at the top of the disc has kinetic energy (relative to ground) equal to:
    a) $\frac{1}{8}Mv^{2}$
    b) $\frac{1}{4}Mv^{2}$
    c) $\frac{1}{2}Mv^{2}$
    d) $Mv^{2}$

30. **[AMUEEE Pattern Practice]** A constant tangential force $F = 10\text{ N}$ is applied at the rim of a uniform disc of mass $4\text{ kg}$ and radius $0.5\text{ m}$ pivoted at its centre. Its angular acceleration is:
    a) $5\text{ rad/s}^{2}$
    b) $10\text{ rad/s}^{2}$
    c) $20\text{ rad/s}^{2}$
    d) $2.5\text{ rad/s}^{2}$

31. **[AMUEEE Pattern Practice]** A uniform rectangular plate has mass $M$, length $a$, and breadth $b$. Its moment of inertia about an axis through its centre and perpendicular to its plane is:
    a) $\frac{M(a^{2} + b^{2})}{12}$
    b) $\frac{M(a^{2} + b^{2})}{3}$
    c) $\frac{M(a^{2} - b^{2})}{12}$
    d) $\frac{Ma^{2}b^{2}}{12(a^{2}+b^{2})}$

32. **[AMUEEE Pattern Practice]** A uniform horizontal turntable (disc) of mass $M = 100\text{ kg}$ and radius $R = 2\text{ m}$ is initially at rest about its smooth vertical central axis. A boy of mass $m = 25\text{ kg}$ runs tangentially at speed $v = 4\text{ m/s}$ and jumps onto the rim. The final angular speed of the system is:
    a) $\frac{1}{3}\text{ rad/s}$
    b) $\frac{2}{3}\text{ rad/s}$
    c) $1\text{ rad/s}$
    d) $\frac{4}{3}\text{ rad/s}$

33. **[AMUEEE Pattern Practice]** A particle of mass $m$ moves along the line $y = x + 4$ in the $x$-$y$ plane with constant speed $v$. Its angular momentum about the origin:
    a) Is zero everywhere
    b) Has constant magnitude $2\sqrt{2}\,mv$
    c) Increases linearly with time
    d) Has constant magnitude $4mv$

34. **[Practice Question]** A thin wire of mass $M$ and length $L$ is bent into a uniform circular ring. Its moment of inertia about an axis passing through its centre and perpendicular to its plane is:
    a) $\frac{ML^{2}}{2\pi^{2}}$
    b) $\frac{ML^{2}}{4\pi^{2}}$
    c) $\frac{ML^{2}}{8\pi^{2}}$
    d) $\frac{ML^{2}}{\pi^{2}}$

35. **[Practice Question]** The dimensional formula of angular momentum is:
    a) $[ML^{2}T^{-2}]$
    b) $[ML^{2}T^{-1}]$
    c) $[MLT^{-1}]$
    d) $[ML^{2}T^{-3}]$

36. **[Practice Question]** A body is pivoted about a fixed axis and acted upon by a force whose line of action passes directly through the pivot. The torque produced is:
    a) $Fr$
    b) $Fr/2$
    c) Zero
    d) Maximum possible

37. **[Practice Question]** A solid cone and a hollow cone (shell) have the same base radius and height $H$. The heights of their centres of mass above the base are respectively:
    a) $H/4$ and $H/3$
    b) $H/3$ and $H/4$
    c) $H/2$ and $H/3$
    d) $3H/4$ and $2H/3$

38. **[Practice Question]** For a rotating rigid body, the instantaneous rotational power $P$ equals:
    a) $\vec{\tau} \times \vec{\omega}$
    b) $\vec{\tau} \cdot \vec{\omega}$
    c) $I\omega$
    d) $\tau / \omega$

39. **[Practice Question]** If a hollow sphere rolls without slipping on a level floor with translational speed $v$, its total kinetic energy is:
    a) $\frac{1}{2}Mv^{2}$
    b) $\frac{7}{10}Mv^{2}$
    c) $\frac{5}{6}Mv^{2}$
    d) $Mv^{2}$

40. **[Practice Question]** A seesaw of length $4\text{ m}$ is balanced at its midpoint. A $30\text{ kg}$ child sits at one end. Where must a $40\text{ kg}$ child sit on the opposite side (measured from the midpoint) to balance it?
    a) $1.0\text{ m}$
    b) $1.5\text{ m}$
    c) $1.8\text{ m}$
    d) $2.0\text{ m}$

---

### Answer Key (Unit-End Practice Set)
1. d
2. d
3. c
4. d
5. b
6. c
7. b
8. a
9. c
10. a
11. b
12. a
13. b
14. b
15. b
16. b
17. a
18. b
19. b
20. b
21. b
22. c
23. a
24. d
25. b
26. b
27. a
28. b
29. c
30. b
31. a
32. b
33. b
34. b
35. b
36. c
37. a
38. b
39. c
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **d:** Total angular momentum about origin $O$ on the ground $= L_{\text{trans}} + L_{\text{rot}} = MvR + I\omega = MvR + \left(\frac{1}{2}MR^{2}\right)\left(\frac{v}{R}\right) = \frac{3}{2}MRv$.
2. **d:** Since $\frac{d\vec{L}}{dt} = \vec{\tau} = \vec{A} \times \vec{L}$, $\frac{d\vec{L}}{dt}$ is perpendicular to both $\vec{A}$ and $\vec{L}$. Thus $|\vec{L}|$ is constant and $\vec{A} \cdot \vec{L}$ (component along $\vec{A}$) is constant. All choices are correct.
3. **c:** $x_{\text{CM}} = \frac{3(0) + 8(1) + 4(2)}{3 + 8 + 4} = \frac{16}{15} \approx 1.1\text{ m}$. $y_{\text{CM}} = \frac{3(0) + 8(2) + 4(1)}{15} = \frac{20}{15} \approx 1.3\text{ m}$.
4. **d:** $\vec{L} = \vec{r} \times \vec{p} = (x\hat{i} + y\hat{j}) \times (mv\hat{i}) = -mvy\hat{k}$, which is independent of $x$ and remains constant.
5. **b:** Remaining 3 quarters have equal masses $m$ at $(0.5, 0.25)$, $(-0.5, 0.25)$, and $(0.5, -0.25)$. $x_{\text{CM}} = \frac{0.5 - 0.5 + 0.5}{3} = \frac{1}{6}\text{ m}$, $y_{\text{CM}} = \frac{0.25 + 0.25 - 0.25}{3} = \frac{1}{12}\text{ m}$.
6. **c:** Both wheels move forward with the same bicycle speed $v$, so the topmost point of both wheels moves at $2v$; hence $v_f = v_r$.
7. **b:** For a thin spherical shell ($I = \frac{2}{3}mR^{2}$): $F + f = ma$ and $(F - f)R = I\frac{a}{R} = \frac{2}{3}maR \implies F - f = \frac{2}{3}ma$. Adding both equations: $2F = \frac{5}{3}ma \implies a = \frac{6F}{5m}$.
8. **a:** Taking torque about the corner of the obstacle: $F(r - h) = W\sqrt{r^{2} - (r - h)^{2}} = W\sqrt{h(2r - h)} \implies F_{\min} = W\frac{\sqrt{h(2r - h)}}{r - h}$.
9. **c:** In the CM frame, total momentum is zero: $m_1 \vec{v}_1 + m_2 \vec{v}_2 = 0 \implies m_1 |\vec{v}_1| = m_2 |\vec{v}_2|$. Since $m_1 > m_2$, we must have $|\vec{v}_1| < |\vec{v}_2|$.
10. **a:** Average linear speed $= \frac{500}{2} = 250\text{ m/s}$, so time $t = \frac{22}{250}\text{ s}$. Total angle $\theta = 2\pi n = 2\left(\frac{22}{7}\right)(7) = 44\text{ rad}$. Average angular velocity $\frac{\omega}{2} = \frac{\theta}{t} = \frac{44}{22/250} = 500 \implies \omega = 1000 = 10^{3}\text{ rad/s}$.
11. **b:** The CM of a uniform solid cone lies on its symmetry axis ($x = R$) at height $H/4$ above the base: $(R, H/4)$.
12. **a:** By conservation of angular momentum, $\omega \propto \frac{1}{R^{2}}$. When $R \to R/7$, $\omega' = 7^{2}\omega = 49\omega$.
13. **b:** For a square plate, $I_x = I_y = \frac{Ma^{2}}{12}$, so $I_z = I_x + I_y = \frac{Ma^{2}}{6}$.
14. **b:** By energy conservation, $Mgh = \frac{1}{2}Mv^{2}\left(1 + \frac{1}{2}\right) = \frac{3}{4}Mv^{2} \implies v = \sqrt{\frac{4}{3}gh}$.
15. **b:** $K = \frac{L^{2}}{2I} \propto \frac{1}{I}$. Smaller $I_2$ means greater kinetic energy.
16. **b:** $\alpha = \frac{\tau}{I} = \frac{20}{5} = 4\text{ rad/s}^{2}$. After $3\text{ s}$, $\omega = 0 + 4(3) = 12\text{ rad/s}$.
17. **a:** Since $\vec{B} = 2\vec{A}$, they are parallel, so $\vec{A} \times \vec{B} = 0$.
18. **b:** Net force of a couple is zero ($F - F = 0$), while net torque is $Fd \ne 0$, producing purely rotational motion.
19. **b:** For circular motion, $\vec{r} \perp \vec{v}$, so $L = mvr\sin 90^{\circ} = mvr$.
20. **b:** $K_{\text{hollow}} = \frac{1}{2}mv^{2}(1 + 1) = mv^{2}$; $K_{\text{solid}} = \frac{1}{2}mv^{2}\left(1 + \frac{1}{2}\right) = \frac{3}{4}mv^{2}$. Ratio $= \frac{1}{3/4} = 4 : 3$.
21. **b:** Torque about pivot $\tau = Mg\frac{L}{2}$, $I = \frac{1}{3}ML^{2}$. Thus $\alpha = \frac{\tau}{I} = \frac{MgL/2}{ML^{2}/3} = \frac{3g}{2L}$.
22. **c:** Rotational power $P = \tau \omega = 10 \times 5 = 50\text{ W}$.
23. **a:** $x_{\text{CM}} = \frac{1(0) + 2(3) + 3(0)}{1 + 2 + 3} = \frac{6}{6} = 1\text{ m}$.
24. **d:** Zero external torque implies $\alpha = 0$, $\frac{d\vec{L}}{dt} = 0$, and $\vec{L} = \text{constant}$.
25. **b:** Radius of gyration $k = \sqrt{I/M}$ is a length, so its SI unit is metre ($\text{m}$).
26. **b:** Distance from the centre of mass is $d = \frac{L}{2} - \frac{L}{4} = \frac{L}{4}$. By parallel axes theorem, $I = \frac{ML^{2}}{12} + M\left(\frac{L}{4}\right)^{2} = ML^{2}\left(\frac{4 + 3}{48}\right) = \frac{7}{48}ML^{2}$.
27. **a:** $\vec{v}_{\text{CM}} = \frac{2(3\hat{i}+2\hat{j}) + 3(\hat{i}-3\hat{j})}{5} = \frac{9\hat{i} - 5\hat{j}}{5} = (1.8\hat{i} - 1.0\hat{j})\text{ m/s}$.
28. **b:** Rolling acceleration $a = \frac{g\sin\theta}{1 + k^{2}/R^{2}}$. Since $k^{2}/R^{2}$ is $2/5$ (sphere) $< 1/2$ (cylinder) $< 1$ (ring), sphere has the highest acceleration and finishes first, followed by cylinder, then ring.
29. **c:** In pure rolling, the top point moves at speed $v_{\text{top}} = 2v$. Hence $K = \frac{1}{2}\left(\frac{M}{4}\right)(2v)^{2} = \frac{1}{2}\left(\frac{M}{4}\right)(4v^{2}) = \frac{1}{2}Mv^{2}$.
30. **b:** $\tau = FR = 10 \times 0.5 = 5\text{ N}\cdot\text{m}$. $I = \frac{1}{2}MR^{2} = \frac{1}{2}(4)(0.25) = 0.5\text{ kg}\cdot\text{m}^{2}$. Thus $\alpha = \frac{\tau}{I} = \frac{5}{0.5} = 10\text{ rad/s}^{2}$.
31. **a:** By perpendicular axes theorem, $I_z = I_x + I_y = \frac{Mb^{2}}{12} + \frac{Ma^{2}}{12} = \frac{M(a^{2}+b^{2})}{12}$.
32. **b:** By conservation of angular momentum about the central vertical axis: $L_i = mvR = 25 \times 4 \times 2 = 200\text{ kg}\cdot\text{m}^{2}/\text{s}$. Final moment of inertia: $I_f = \frac{1}{2}MR^{2} + mR^{2} = \frac{1}{2}(100)(4) + 25(4) = 200 + 100 = 300\text{ kg}\cdot\text{m}^{2}$. Thus $\omega = \frac{L_i}{I_f} = \frac{200}{300} = \frac{2}{3}\text{ rad/s}$.
33. **b:** The perpendicular distance from $(0,0)$ to the line $x - y + 4 = 0$ is $r_\perp = \frac{|0 - 0 + 4|}{\sqrt{1^{2} + (-1)^{2}}} = \frac{4}{\sqrt{2}} = 2\sqrt{2}$. Hence $L = m v r_\perp = 2\sqrt{2}\,mv$ (constant).
34. **b:** Circumference $2\pi R = L \implies R = \frac{L}{2\pi}$. Thus $I = MR^{2} = \frac{ML^{2}}{4\pi^{2}}$.
35. **b:** $L = mvr \implies [L] = [M][LT^{-1}][L] = [ML^{2}T^{-1}]$ (same as Planck constant $h$).
36. **c:** Since the perpendicular lever arm $r_\perp = 0$, $\tau = F r_\perp = 0$.
37. **a:** Standard results from the base: solid cone $= H/4$; hollow cone (lateral surface) $= H/3$.
38. **b:** Rotational analogue of $P = \vec{F}\cdot\vec{v}$ is $P = \vec{\tau}\cdot\vec{\omega}$.
39. **c:** For a hollow sphere, $I = \frac{2}{3}MR^{2}$. Thus $K_{\text{total}} = \frac{1}{2}Mv^{2}\left(1 + \frac{2}{3}\right) = \frac{5}{6}Mv^{2}$.
40. **b:** Balancing torques about the midpoint: $30 \times 2 = 40 \times x \implies x = \frac{60}{40} = 1.5\text{ m}$.
