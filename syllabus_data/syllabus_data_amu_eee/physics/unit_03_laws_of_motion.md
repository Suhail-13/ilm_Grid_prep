# Unit 3: Laws of Motion (Class 11 — Sequence 03 of 19)

## Complete List of AMUEEE Topics in Unit 3

- Topic 3.1: Intuitive concepts of force. Inertia, Newton's first law of motion; momentum and Newton's second law of motion; impulse; Newton's third law of motion.
- Topic 3.2: Law of conservation of linear momentum and its applications. Equilibrium of concurrent forces.
- Topic 3.3: Static and kinetic friction, laws of friction, rolling friction. Lubrication.
- Topic 3.4: Dynamics of uniform circular motion: Centripetal force, examples of circular motion (vehicle on level circular road, vehicle on banked road).

---

## Topic 3.1: Force, Inertia, Newton's Three Laws of Motion, Momentum, and Impulse

### Full Detailed Explanation

#### Everyday Intuition
When a bus suddenly starts moving forward, you feel thrown backward. When it suddenly brakes, you lurch forward. Why? Because your body is "lazy"—it wants to keep doing whatever it was already doing (staying at rest or keeping moving). This natural resistance to any change in motion is called **Inertia**. To overcome inertia and change an object's motion, you must push or pull it—that push or pull is a **Force**.

#### Step-by-Step Concept Mechanism
1. **Newton's First Law (Law of Inertia):**
   - An object stays at rest, or continues moving with constant velocity in a straight line, unless acted upon by a net external unbalanced force.
   - **Mass** is the measure of inertia: a heavy truck has much more inertia than a bicycle, so it is much harder to start or stop.
2. **Linear Momentum ($\vec{p}$):**
   - Momentum measures the "quantity of motion" in a body: $\vec{p} = m\vec{v}$.
   - A fast cricket ball and a slow heavy truck can both be hard to stop because both have large momentum.
3. **Newton's Second Law:**
   - The net external force acting on a body equals the rate of change of its linear momentum:
$$\vec{F}_{\text{net}} = \frac{d\vec{p}}{dt} = \frac{d(m\vec{v})}{dt}$$
   - For a constant mass $m$: $\vec{F}_{\text{net}} = m\vec{a}$.
   - For a variable mass system (like a rocket or leaking balloon where velocity $v$ is constant): $F = v\frac{dm}{dt}$.
4. **Impulse ($\vec{J}$):**
   - When a very large force acts for a very short time (like a bat hitting a ball), we measure its total effect using **Impulse**:
$$\vec{J} = \vec{F}_{\text{avg}} \Delta t = \int \vec{F}\,dt = \Delta\vec{p} = m(\vec{v} - \vec{u})$$
   - **Area under the Force-Time ($F$-$t$) graph** gives the **Impulse** (change in momentum).
5. **Newton's Third Law:**
   - For every action force, there is an equal and opposite reaction force: $\vec{F}_{AB} = -\vec{F}_{BA}$.
   - **Crucial fact:** Action and reaction ALWAYS act on **two different bodies**, so they NEVER cancel each other out!
6. **Apparent Weight in a Lift (Elevator) & Pseudo Force:**
   - When a lift of mass $m$ accelerates **upward** with acceleration $a$, the normal reaction (apparent weight) is $N = m(g + a)$.
   - When it accelerates **downward** with acceleration $a$, $N = m(g - a)$.
   - In **free fall** ($a = g$ downward), $N = 0$ (weightlessness).
   - **Pseudo Force:** Inside an accelerating (non-inertial) frame (like an accelerating car or lift), we apply an imaginary force $\vec{F}_{\text{pseudo}} = -m\vec{a}_{\text{frame}}$ in the opposite direction of the frame's acceleration so we can use Newton's laws normally.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 380 175" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="380" height="175" fill="#ffffff"/>
  <!-- Atwood Machine Pulley -->
  <line x1="80" y1="15" x2="180" y2="15" stroke="#0f172a" stroke-width="3"/>
  <line x1="130" y1="15" x2="130" y2="45" stroke="#0f172a" stroke-width="2"/>
  <circle cx="130" cy="45" r="18" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
  <line x1="112" y1="45" x2="112" y2="105" stroke="#0f172a" stroke-width="2"/>
  <line x1="148" y1="45" x2="148" y2="120" stroke="#0f172a" stroke-width="2"/>
  <rect x="97" y="105" width="30" height="28" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
  <text x="112" y="123" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#1e3a8a">m1</text>
  <rect x="133" y="120" width="30" height="32" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
  <text x="148" y="140" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#991b1b">m2</text>
  <text x="90" y="85" font-family="sans-serif" font-size="11" fill="#16a34a">T</text>
  <text x="160" y="85" font-family="sans-serif" font-size="11" fill="#16a34a">T</text>
  <!-- Formula Box -->
  <text x="275" y="65" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#0f172a" font-weight="bold">Atwood Machine</text>
  <text x="275" y="90" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#1d4ed8">a = (m2 - m1)g / (m1 + m2)</text>
  <text x="275" y="115" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#dc2626">T = 2 m1 m2 g / (m1 + m2)</text>
  <text x="275" y="140" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#475569">(for m2 &gt; m1)</text>
</svg>

#### Formulas, Symbols & SI Units
- Linear momentum: $\vec{p} = m\vec{v}$
- Newton's second law: $\vec{F}_{\text{net}} = m\vec{a} = \frac{d\vec{p}}{dt}$
- Impulse-momentum theorem: $\vec{J} = \vec{F}_{\text{avg}} \Delta t = \Delta\vec{p}$
- Apparent weight in lift: $N = m(g \pm a)$
- $m$: Mass of the body, SI unit is kilogram ($\text{kg}$).
- $\vec{v}$: Velocity, SI unit is $\text{m/s}$.
- $\vec{p}$: Linear momentum, SI unit is $\text{kg}\cdot\text{m/s}$.
- $\vec{F}$: Force, SI unit is newton ($\text{N}$).
- $\vec{J}$: Impulse, SI unit is $\text{N}\cdot\text{s}$ (or $\text{kg}\cdot\text{m/s}$).

#### Common Mistakes & Traps
- **Trap 1:** Forgetting vector signs when calculating impulse of a rebounding ball. If a ball hits a wall at $+v$ and rebounds at $-v$, $\Delta p = m(-v) - m(+v) = -2mv$ (magnitude $2mv$, NOT $0$!).
- **Trap 2:** Confusing upward **velocity** with upward **acceleration** in a lift. If a lift moves upward at **constant velocity**, $a = 0$, so apparent weight is simply $mg$!

#### AMUEEE Speed Shortcuts
- **System Acceleration Shortcut:** For connected blocks (pulleys, strings, ropes), first treat everything as one system:
$$a = \frac{\text{Net Pulling Force}}{\text{Total Mass}}$$
  Then isolate one block to find tension $T$ in 10 seconds!
- **Plumb Line in Accelerating Car:** A pendulum hanging in a car accelerating horizontally at $a$ tilts backward by angle $\theta$ where:
$$\tan\theta = \frac{a}{g}$$

---

### Solved Examples (Topic 3.1)

#### Example 1 (Basic Foundation)
**Question:** A cricket ball of mass $0.15\text{ kg}$ moving at $20\text{ m/s}$ is caught by a fielder and brought to rest in $0.1\text{ s}$. Find the average force exerted by the ball on the fielder's hands.
**Solution:**
- Step 1: Change in momentum $\Delta p = m(v - u) = 0.15(0 - 20) = -3\text{ kg}\cdot\text{m/s}$.
- Step 2: Magnitude of average force $F = \frac{|\Delta p|}{\Delta t} = \frac{3}{0.1} = 30\text{ N}$.

#### Example 2 (Application)
**Question:** Two masses $m_1 = 4\text{ kg}$ and $m_2 = 6\text{ kg}$ are connected by a light string passing over a frictionless pulley. Find the acceleration of the system and tension in the string ($g = 10\text{ m/s}^{2}$).
**Solution:**
- Step 1: $a = \frac{(m_2 - m_1)g}{m_1 + m_2} = \frac{(6 - 4)(10)}{6 + 4} = \frac{20}{10} = 2\text{ m/s}^{2}$.
- Step 2: $T = \frac{2 m_1 m_2 g}{m_1 + m_2} = \frac{2 \times 4 \times 6 \times 10}{10} = 48\text{ N}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Three blocks of masses $2\text{ kg}, 3\text{ kg},$ and $5\text{ kg}$ are kept in contact on a smooth horizontal table. A horizontal force of $50\text{ N}$ pushes the $2\text{ kg}$ block. Find the contact force between the $3\text{ kg}$ and $5\text{ kg}$ blocks.
**Solution:**
- Step 1: Common acceleration $a = \frac{F_{\text{net}}}{m_{\text{total}}} = \frac{50}{2 + 3 + 5} = 5\text{ m/s}^{2}$.
- Step 2: The contact force between the $3\text{ kg}$ and $5\text{ kg}$ blocks pushes only the $5\text{ kg}$ block: $N = m_3 a = 5 \times 5 = 25\text{ N}$.

#### Example 4 (Application)
**Question:** A man of mass $60\text{ kg}$ stands on a weighing machine inside an elevator (take $g = 10\text{ m/s}^{2}$). Find the reading of the machine in newtons and $\text{kgf}$ when the elevator (i) accelerates downward at $2\text{ m/s}^{2}$, and (ii) falls freely after its cable snaps.

**Solution:**
- Step 1: When accelerating downward at $a$, the net downward force gives $mg - N = ma \implies N = m(g - a)$.
- Step 2: Case (i), $a = 2\text{ m/s}^{2}$:
  $$N = 60(10 - 2) = 480\text{ N} = 48\text{ kgf}$$
- Step 3: Case (ii), free fall ($a = g = 10\text{ m/s}^{2}$):
  $$N = 60(10 - 10) = 0\text{ N} \text{ (apparent weightlessness)}$$
- **Answer:** (i) $480\text{ N}$ ($48\text{ kgf}$); (ii) $0\text{ N}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A variable force $F(t) = (6t^{2} - 4t + 2)\text{ N}$ acts on a $2\text{ kg}$ particle initially at rest along a straight line from $t = 0$ to $t = 3\text{ s}$. Find (i) the total impulse delivered, (ii) the final velocity at $t = 3\text{ s}$, and (iii) the average force over the interval.

**Solution:**
- Step 1: Impulse equals the time integral of force:
  $$J = \int_0^{3} (6t^{2} - 4t + 2)\,dt = \left[2t^{3} - 2t^{2} + 2t\right]_0^{3} = 54 - 18 + 6 = 42\text{ N}\cdot\text{s}$$
- Step 2: By impulse-momentum theorem ($u = 0$):
  $$J = m(v - u) \implies v = \frac{42}{2} = 21\text{ m/s}$$
- Step 3: Average force:
  $$F_{\text{avg}} = \frac{J}{\Delta t} = \frac{42}{3} = 14\text{ N}$$
- **Answer:** $J = 42\text{ N}\cdot\text{s}$, $v = 21\text{ m/s}$, $F_{\text{avg}} = 14\text{ N}$.

---

### "Try These" Questions (Topic 3.1)
1. **[AMUEEE 2015]** A block of mass $M$ is pulled along a horizontal frictionless surface by a rope of mass $m$. If a force $P$ is applied at the free end of the rope, the force exerted by the rope on the block is:
   a) $\frac{Pm}{M + m}$
   b) $\frac{Pm}{M - m}$
   c) $P$
   d) $\frac{PM}{M + m}$

2. **[AMUEEE 2015]** A man weighs $80\text{ kg}$. He stands on a weighing scale in a lift which is moving upwards with a uniform acceleration of $5\text{ m/s}^{2}$. What would be the reading on the scale? ($g = 10\text{ m/s}^{2}$)
   a) Zero
   b) $400\text{ N}$
   c) $800\text{ N}$
   d) $1200\text{ N}$

3. **[AMUEEE 2017]** A balloon has a mass of $10\text{ gram}$ in air. The air escapes from the balloon at a uniform rate with a velocity of $5\text{ cm/s}$ and the balloon shrinks completely in $2.5\text{ s}$. The average force acting on the balloon will be:
   a) $200\text{ dyne}$
   b) $20\text{ dyne}$
   c) $20\text{ newton}$
   d) $2000\text{ dyne}$

4. **[AMUEEE 2018]** A man throws a ball of mass $3.0\text{ kg}$ with a speed of $5.0\text{ m/s}$. His hand is in contact with the ball for $0.2\text{ s}$. If he throws 4 balls in $2\text{ seconds}$, the average force exerted by him in $1\text{ second}$ is:
   a) $15\text{ N}$
   b) $30\text{ N}$
   c) $150\text{ N}$
   d) $75\text{ N}$

5. **[Practice Question]** A ball of mass $0.5\text{ kg}$ moving at $10\text{ m/s}$ hits a rigid wall perpendicularly and rebounds with the same speed. The magnitude of impulse imparted by the wall is:
   a) $0\text{ N}\cdot\text{s}$
   b) $5\text{ N}\cdot\text{s}$
   c) $10\text{ N}\cdot\text{s}$
   d) $20\text{ N}\cdot\text{s}$

6. **[Practice Question]** A lift is descending with a uniform deceleration of $2\text{ m/s}^{2}$. The apparent weight of a $50\text{ kg}$ person inside the lift is ($g = 10\text{ m/s}^{2}$):
   a) $400\text{ N}$
   b) $500\text{ N}$
   c) $600\text{ N}$
   d) $100\text{ N}$

7. **[Practice Question]** Action and reaction forces:
   a) Act on the same body and cancel each other
   b) Act on two different bodies
   c) Are unequal in magnitude
   d) Act in the same direction

8. **[AMUEEE 2023]** A kite of mass $5.0\text{ g}$ has a velocity of $4.00\hat{j}\text{ cm/s}$ at $t = 0$. It is accelerated at a constant rate for $2.0\text{ s}$ after which it has a velocity of $(6.00\hat{i} + 12.00\hat{j})\text{ cm/s}$. The magnitude of the resultant force acting on the kite during this time interval is:
   a) $25\text{ dyne}$
   b) $20\text{ N}$
   c) $15\text{ dyne}$
   d) $15\text{ N}$

9. **[Practice Question]** A constant force of $20\text{ N}$ acts on a body of mass $5\text{ kg}$ initially at rest for $4\text{ s}$. The magnitude of linear momentum gained by the body is:
   a) $20\text{ kg}\cdot\text{m/s}$
   b) $80\text{ kg}\cdot\text{m/s}$
   c) $40\text{ kg}\cdot\text{m/s}$
   d) $160\text{ kg}\cdot\text{m/s}$

10. **[Practice Question]** Which law of motion defines the concept of inertia and gives a qualitative definition of force?
   a) Newton's third law
   b) Newton's second law
   c) Newton's first law
   d) Law of conservation of energy

11. **[Practice Question]** A horizontal jet of water of cross-sectional area $10\text{ cm}^{2}$ strikes a fixed vertical wall normally at $10\text{ m/s}$ and comes to rest (without rebounding). Taking $\rho = 1000\text{ kg/m}^{3}$, the force exerted on the wall is:
   a) $10\text{ N}$
   b) $50\text{ N}$
   c) $200\text{ N}$
   d) $100\text{ N}$

12. **[Practice Question]** Gravel falls vertically onto a horizontal conveyor belt moving at a constant speed of $4\text{ m/s}$ at a rate of $2\text{ kg/s}$. The extra horizontal force needed to keep the belt moving at constant speed is:
   a) $8\text{ N}$
   b) $2\text{ N}$
   c) $4\text{ N}$
   d) $16\text{ N}$

13. **[Practice Question]** Two masses $m_1 = 3\text{ kg}$ and $m_2 = 7\text{ kg}$ are connected by a light string passing over a fixed smooth pulley (take $g = 10\text{ m/s}^{2}$). The tension in the string is:
   a) $30\text{ N}$
   b) $70\text{ N}$
   c) $42\text{ N}$
   d) $50\text{ N}$

14. **[Practice Question]** A $10\text{ kg}$ block rests on the floor of a lift accelerating upward at $4\text{ m/s}^{2}$ (take $g = 10\text{ m/s}^{2}$). The normal reaction exerted by the floor on the block is:
   a) $60\text{ N}$
   b) $140\text{ N}$
   c) $100\text{ N}$
   d) $40\text{ N}$

15. **[Practice Question]** Newton's second law is most generally written as:
   a) $\vec{F} = m\vec{v}$
   b) $\vec{F} = \frac{1}{2}m\vec{v}^{2}$
   c) $\vec{F} = -k\vec{x}$
   d) $\vec{F} = \frac{d\vec{p}}{dt}$

#### Answer Key (Topic 3.1)
1. d
2. d
3. b
4. b
5. c
6. c
7. b
8. a
9. b
10. c
11. d
12. a
13. c
14. b
15. d

#### Step-by-Step Solutions (Topic 3.1)
1. **d:** Acceleration of (block + rope) system $a = \frac{P}{M + m}$. The force exerted by the rope on the block accelerates only the block of mass $M$: $F = Ma = \frac{PM}{M + m}$.
2. **d:** Moving upward with acceleration $a = 5\text{ m/s}^{2}$ gives $N = m(g + a) = 80(10 + 5) = 1200\text{ N}$.
3. **b:** Variable mass force $F = v\frac{dm}{dt} = 5\text{ cm/s} \times \frac{10\text{ g}}{2.5\text{ s}} = 20\text{ g}\cdot\text{cm/s}^{2} = 20\text{ dyne}$.
4. **b:** Number of balls thrown per second $= \frac{4}{2} = 2\text{ balls/s}$. Momentum imparted per ball $= mv = 3 \times 5 = 15\text{ N}\cdot\text{s}$. Average force over 1 second $= 2 \times 15 = 30\text{ N}$.
5. **c:** Magnitude of impulse $= 2mv = 2(0.5)(10) = 10\text{ N}\cdot\text{s}$.
6. **c:** Descending with **deceleration** means acceleration is **upward** ($a = +2\text{ m/s}^{2}$). Thus $N = m(g + a) = 50(10 + 2) = 600\text{ N}$.
7. **b:** By Newton's third law, action and reaction always act on two different bodies.
8. **a:** $\Delta\vec{v} = (6.00\hat{i} + 12.00\hat{j}) - 4.00\hat{j} = (6.00\hat{i} + 8.00\hat{j})\text{ cm/s}$. Acceleration $\vec{a} = \frac{\Delta\vec{v}}{2.0} = (3.00\hat{i} + 4.00\hat{j})\text{ cm/s}^{2} \implies |\vec{a}| = 5.0\text{ cm/s}^{2}$. In CGS units, $F = ma = 5.0 \times 5.0 = 25\text{ dyne}$.
9. **b:** $\Delta p = F \cdot \Delta t = 20 \times 4 = 80\text{ kg}\cdot\text{m/s}$.
10. **c:** Newton's first law states that every body persists in its state of rest or uniform motion unless compelled to change by an external force—defining both inertia and force qualitatively.
11. **d:** $F = \rho A v^{2} = 1000 \times (10 \times 10^{-4}) \times 10^{2} = 100\text{ N}$.
12. **a:** $F = v\frac{dm}{dt} = 4 \times 2 = 8\text{ N}$.
13. **c:** For an Atwood machine, $T = \frac{2 m_1 m_2 g}{m_1 + m_2} = \frac{2 \times 3 \times 7 \times 10}{3 + 7} = 42\text{ N}$.
14. **b:** $N = m(g + a) = 10(10 + 4) = 140\text{ N}$.
15. **d:** $\vec{F} = \frac{d\vec{p}}{dt}$ holds even for variable-mass systems; it simplifies to $\vec{F} = m\vec{a}$ when $m$ is constant.

---

## Topic 3.2: Law of Conservation of Linear Momentum and Equilibrium of Concurrent Forces

### Full Detailed Explanation

#### Everyday Intuition
When a soldier fires a rifle, the bullet shoots forward at high speed, and the rifle kicks backward into the soldier's shoulder. Before firing, both were at rest (total momentum $= 0$). Because no external horizontal force acted on the (gun + bullet) system, the total momentum after firing MUST still be zero—so the backward momentum of the gun exactly balances the forward momentum of the bullet!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Conservation of Linear Momentum &amp;amp; Lami&apos;s Theorem (Equilibrium)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u3t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u3t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u3t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u3t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u3t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="242" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Conservation of Linear Momentum &amp;amp; Lami&apos;s Theorem (Equilibrium)</text>
  <!-- Left: Recoil / Collision -->
  <text x="160" y="52" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Isolated System: p_initial = p_final</text>
  <rect x="65" y="92" width="54" height="44" rx="6" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.8"/>
  <text x="92" y="118" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">M (gun)</text>
  <line x1="65" y1="114" x2="26" y2="114" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u3t2)"/>
  <text x="46" y="106" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">V</text>
  <circle cx="195" cy="114" r="14" fill="#DC2626" fill-opacity="0.2" stroke="#DC2626" stroke-width="1.8"/>
  <text x="195" y="118" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">m</text>
  <line x1="210" y1="114" x2="268" y2="114" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-u3t2)"/>
  <text x="238" y="104" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">v</text>
  <text x="160" y="168" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">MV + mv = 0  ⇒  V = −(m/M)v</text>
  <text x="160" y="190" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">F_ext = 0 ⇒ dp/dt = 0</text>
  <line x1="318" y1="44" x2="318" y2="228" stroke="#64748B" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4,4"/>
  <!-- Right: Lami's theorem -->
  <text x="480" y="52" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">3 Concurrent Forces (ΣF = 0)</text>
  <circle cx="480" cy="126" r="5" fill="currentColor"/>
  <line x1="480" y1="126" x2="480" y2="66" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ab-u3t2)"/>
  <line x1="480" y1="126" x2="405" y2="176" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-u3t2)"/>
  <line x1="480" y1="126" x2="555" y2="176" stroke="#B8860B" stroke-width="2.4" marker-end="url(#ag-u3t2)"/>
  <text x="492" y="76" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">F₁</text>
  <text x="394" y="180" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="end" fill="#DC2626">F₂</text>
  <text x="566" y="180" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">F₃</text>
  <text x="480" y="156" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">α</text>
  <text x="506" y="114" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">β</text>
  <text x="454" y="114" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#0F9D58">γ</text>
  <text x="480" y="218" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">F₁/sin α = F₂/sin β = F₃/sin γ</text>
</svg>

1. **Law of Conservation of Linear Momentum:**
   - From Newton's second law, $\vec{F}_{\text{ext}} = \frac{d\vec{P}_{\text{total}}}{dt}$.
   - If the **net external force is zero** ($\vec{F}_{\text{ext}} = 0$), then the total linear momentum of the system remains **constant** (conserved):
$$\vec{P}_{\text{initial}} = \vec{P}_{\text{final}}$$
   - **Key Applications:**
     * **Recoil of a gun:** $0 = m_b v_b + m_g v_g \implies v_g = -\frac{m_b v_b}{m_g}$.
     * **Explosion of a stationary bomb:** If a bomb at rest explodes into two fragments, they move in opposite directions with equal and opposite momenta: $m_1 v_1 = m_2 v_2$.
     * **Rocket propulsion:** Exhaust gases shoot downward, pushing the rocket upward with thrust $F = v_{\text{rel}}\frac{dm}{dt}$.
2. **Equilibrium of Concurrent Forces:**
   - Forces whose lines of action pass through a single common point are called **concurrent forces**.
   - A particle is in **translational equilibrium** if the vector sum of all forces acting on it is zero:
$$\sum \vec{F} = 0 \implies \sum F_x = 0 \quad \text{and} \quad \sum F_y = 0$$
   - **Lami's Theorem (for 3 coplanar concurrent forces in equilibrium):**
$$\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}$$
     where $\alpha, \beta, \gamma$ are the angles opposite to forces $F_1, F_2, F_3$ respectively.

#### Formulas, Symbols & SI Units
- Conservation of momentum: $m_1 \vec{u}_1 + m_2 \vec{u}_2 = m_1 \vec{v}_1 + m_2 \vec{v}_2$
- Gun recoil speed: $v_g = \frac{m_b v_b}{m_g}$
- Lami's Theorem: $\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}$
- $m_b, m_g$: Mass of bullet and gun, SI unit is $\text{kg}$.
- $v_b, v_g$: Speed of bullet and recoil speed of gun, SI unit is $\text{m/s}$.
- $F_1, F_2, F_3$: Three concurrent forces in equilibrium, SI unit is $\text{N}$.

#### Common Mistakes & Traps
- **Trap 1:** Applying momentum conservation when an external force IS acting along that axis. **Correction:** Momentum is conserved ONLY along the direction where $F_{\text{ext}} = 0$ (for example, during a mid-air explosion, horizontal momentum is conserved, and total momentum is conserved *just before and just after* the instant of explosion).
- **Trap 2:** In Lami's theorem, dividing $F_1$ by the sine of the adjacent angle instead of the **opposite** angle.

#### AMUEEE Speed Shortcuts
- **2-Piece Explosion Ratio:** When a stationary bomb splits into $m_1$ and $m_2$, since $p_1 = p_2$:
$$\frac{v_1}{v_2} = \frac{m_2}{m_1} \quad \text{and} \quad \frac{K_1}{K_2} = \frac{m_2}{m_1}$$
  (The lighter fragment moves faster and gets more kinetic energy!)
- **3-String Hanging Weight:** If a weight $W$ is held by a horizontal pull $F$ and an inclined string at angle $\theta$ with the **vertical**:
$$T\sin\theta = F, \quad T\cos\theta = W \implies F = W\tan\theta$$

---

### Solved Examples (Topic 3.2)

#### Example 1 (Basic Foundation)
**Question:** A $4\text{ kg}$ rifle fires a $20\text{ g}$ bullet at $400\text{ m/s}$. Find the recoil velocity of the rifle.
**Solution:**
- Step 1: Convert mass: $m_b = 20\text{ g} = 0.02\text{ kg}$.
- Step 2: By conservation of momentum, $m_g v_g = m_b v_b \implies v_g = \frac{0.02 \times 400}{4} = 2\text{ m/s}$ (backward).

#### Example 2 (Application)
**Question:** A stationary bomb of mass $12\text{ kg}$ explodes into two pieces of masses $4\text{ kg}$ and $8\text{ kg}$. If the $8\text{ kg}$ piece moves at $6\text{ m/s}$, find the velocity of the $4\text{ kg}$ piece.
**Solution:**
- Step 1: $m_1 v_1 = m_2 v_2 \implies 4 \times v_1 = 8 \times 6 \implies v_1 = 12\text{ m/s}$ (in the opposite direction).

#### Example 3 (AMUEEE Entrance Level)
**Question:** A body of mass $10\text{ kg}$ is suspended by a string. A horizontal force $F$ pulls it aside until the string makes an angle of $30^{\circ}$ with the vertical. Find $F$ and the tension $T$ ($g = 10\text{ m/s}^{2}$).
**Solution:**
- Step 1: Weight $W = mg = 10 \times 10 = 100\text{ N}$.
- Step 2: $T\cos 30^{\circ} = 100 \implies T = \frac{100}{\sqrt{3}/2} = \frac{200}{\sqrt{3}}\text{ N}$.
- Step 3: $F = W\tan 30^{\circ} = \frac{100}{\sqrt{3}}\text{ N}$.

#### Example 4 (Application)
**Question:** A body of weight $100\text{ N}$ is suspended at rest by two light strings inclined at $30^{\circ}$ and $60^{\circ}$ to the horizontal ceiling. Find the tensions $T_1$ and $T_2$ in the two strings using Lami's theorem.

**Solution:**
- Step 1: The two strings meet at $180^{\circ} - (30^{\circ} + 60^{\circ}) = 90^{\circ}$. The angles opposite $T_1$ (at $30^{\circ}$ to ceiling), $T_2$ (at $60^{\circ}$ to ceiling), and $W = 100\text{ N}$ are $90^{\circ} + 60^{\circ} = 150^{\circ}$, $90^{\circ} + 30^{\circ} = 120^{\circ}$, and $90^{\circ}$ respectively.
- Step 2: Apply Lami's theorem:
  $$\frac{T_1}{\sin 150^{\circ}} = \frac{T_2}{\sin 120^{\circ}} = \frac{100}{\sin 90^{\circ}}$$
- Step 3: Solve for $T_1$ and $T_2$:
  $$T_1 = 100 \times \frac{1}{2} = 50\text{ N}, \qquad T_2 = 100 \times \frac{\sqrt{3}}{2} = 50\sqrt{3}\text{ N}$$
- **Answer:** $T_1 = 50\text{ N}$ and $T_2 = 50\sqrt{3}\text{ N}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A shell of mass $5\text{ kg}$ moving horizontally at $10\text{ m/s}$ explodes into two fragments of masses $2\text{ kg}$ and $3\text{ kg}$. If the $2\text{ kg}$ fragment immediately comes to rest, find the velocity of the $3\text{ kg}$ fragment and the kinetic energy released in the explosion.

**Solution:**
- Step 1: By conservation of horizontal linear momentum:
  $$5(10) = 2(0) + 3v_2 \implies v_2 = \frac{50}{3}\text{ m/s} \approx 16.67\text{ m/s}$$
- Step 2: Initial and final kinetic energies:
  $$K_i = \frac{1}{2}(5)(10)^{2} = 250\text{ J}$$
  $$K_f = \frac{1}{2}(3)\left(\frac{50}{3}\right)^{2} = \frac{1250}{3}\text{ J} \approx 416.7\text{ J}$$
- Step 3: Energy released $\Delta K = K_f - K_i = \frac{1250}{3} - 250 = \frac{500}{3}\text{ J} \approx 166.7\text{ J}$.
- **Answer:** $v_2 = \frac{50}{3}\text{ m/s}$ and energy released $= \frac{500}{3}\text{ J} \approx 166.7\text{ J}$.

---

### "Try These" Questions (Topic 3.2)
1. **[AMUEEE 2015]** A man fires a bullet of mass $200\text{ g}$ at a speed of $5\text{ m/s}$. The gun is of $1\text{ kg}$ mass. By what velocity does the gun rebound backward?
   a) $1\text{ m/s}$
   b) $0.01\text{ m/s}$
   c) $0.1\text{ m/s}$
   d) $10\text{ m/s}$

2. **[AMUEEE 2020]** A weight $W$ is suspended at point $O$ by a string $OA$ making $30^{\circ}$ with the vertical ceiling and a horizontal cord attached to a wall. The tension in the horizontal cord is $30\text{ N}$. The weight $W$ and tension in the string $OA$ in newton are:
   a) $30, 30\sqrt{3}$
   b) $30\sqrt{3}, 60$
   c) $60\sqrt{3}, 30$
   d) None of these

3. **[AMUEEE 2025]** A stationary bomb of mass $M$ explodes into two fragments of masses $m_a$ and $m_b$, moving in opposite directions without acceleration. If the speed of the first fragment is $v_a$, after time $t$, the distance travelled by the second fragment is:
   a) $\frac{m_a v_a t}{M}$
   b) $\frac{m_a v_a}{m_b}$
   c) $\frac{(m_a + m_b) v_a t}{m_b}$
   d) $\frac{m_a v_a t}{m_b}$

4. **[Practice Question]** A bomb at rest explodes into three equal pieces. Two pieces fly off at right angles to each other with speeds $3\text{ m/s}$ and $4\text{ m/s}$. The speed of the third piece is:
   a) $5\text{ m/s}$
   b) $7\text{ m/s}$
   c) $1\text{ m/s}$
   d) $12\text{ m/s}$

5. **[Practice Question]** Three concurrent forces of magnitudes $F_1, F_2,$ and $F_3$ are in equilibrium. If the angle between $F_1$ and $F_2$ is $90^{\circ}$, and $F_1 = F_2 = 10\text{ N}$, then $F_3$ is:
   a) $10\text{ N}$
   b) $10\sqrt{2}\text{ N}$
   c) $20\text{ N}$
   d) $5\sqrt{2}\text{ N}$

6. **[Practice Question]** Rocket propulsion works on the principle of conservation of:
   a) Mass
   b) Energy
   c) Linear momentum
   d) Angular momentum

7. **[Practice Question]** A $50\text{ kg}$ boy jumps horizontally with a speed of $2\text{ m/s}$ from a stationary $200\text{ kg}$ boat. The recoil speed of the boat is:
   a) $0.5\text{ m/s}$
   b) $1.0\text{ m/s}$
   c) $2.0\text{ m/s}$
   d) $0.25\text{ m/s}$

8. **[AMUEEE Pattern Practice]** Two blocks of equal mass $m$ are connected by a light inextensible string passing over a smooth massless pulley fixed at the top of a frictionless $30^{\circ}$ inclined plane. One block rests on the incline and the other hangs vertically. The tension in the string during motion is:
   a) $\frac{1}{2}mg$
   b) $\frac{3}{4}mg$
   c) $\frac{1}{4}mg$
   d) $mg$

9. **[AMUEEE Pattern Practice]** Two blocks of masses $2\text{ kg}$ and $3\text{ kg}$ are pressed together on a smooth horizontal floor with a compressed light spring between them. On release, the $2\text{ kg}$ block flies off at $6\text{ m/s}$. The speed of the $3\text{ kg}$ block is:
   a) $2\text{ m/s}$
   b) $4\text{ m/s}$
   c) $6\text{ m/s}$
   d) $9\text{ m/s}$

10. **[Practice Question]** Two mutually perpendicular concurrent forces of $6\text{ N}$ and $8\text{ N}$ act on a particle. What magnitude of a third force $\vec{F}_3$ will keep the particle in equilibrium?
   a) $10\text{ N}$
   b) $14\text{ N}$
   c) $2\text{ N}$
   d) $7\text{ N}$

11. **[Practice Question]** A $2\text{ kg}$ bomb initially at rest explodes into two fragments of masses $0.5\text{ kg}$ and $1.5\text{ kg}$. The ratio of the kinetic energies $K_1 : K_2$ of the lighter to the heavier fragment is:
   a) $1 : 3$
   b) $1 : 9$
   c) $9 : 1$
   d) $3 : 1$

12. **[Practice Question]** A $60\text{ kg}$ ice skater standing at rest on frictionless ice throws a $5\text{ kg}$ medicine ball horizontally at $12\text{ m/s}$. The skater's recoil speed is:
   a) $0.5\text{ m/s}$
   b) $2.0\text{ m/s}$
   c) $1.0\text{ m/s}$
   d) $1.5\text{ m/s}$

13. **[Practice Question]** Three concurrent coplanar forces $F_1, F_2, F_3$ are in equilibrium with angles $\alpha, \beta, \gamma$ opposite to them respectively. By Lami's theorem:
   a) $F_1\sin\alpha = F_2\sin\beta = F_3\sin\gamma$
   b) $\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}$
   c) $\frac{F_1}{\cos\alpha} = \frac{F_2}{\cos\beta} = \frac{F_3}{\cos\gamma}$
   d) $F_1 + F_2 + F_3 = 0$

14. **[Practice Question]** A $1000\text{ kg}$ rocket ejects exhaust gas vertically downward at $500\text{ m/s}$ relative to the rocket (take $g = 10\text{ m/s}^{2}$). The minimum rate of fuel consumption required to just lift off is:
   a) $20\text{ kg/s}$
   b) $10\text{ kg/s}$
   c) $50\text{ kg/s}$
   d) $5\text{ kg/s}$

15. **[Practice Question]** The total linear momentum of an isolated system of interacting particles remains constant because:
   a) Internal forces are always zero
   b) Every particle has constant velocity
   c) Kinetic energy cannot change
   d) Net external force is zero and internal forces cancel in action-reaction pairs

#### Answer Key (Topic 3.2)
1. a
2. b
3. d
4. a
5. b
6. c
7. a
8. b
9. b
10. a
11. d
12. c
13. b
14. a
15. d

#### Step-by-Step Solutions (Topic 3.2)
1. **a:** $m_b = 200\text{ g} = 0.2\text{ kg}$. $v_g = \frac{m_b v_b}{m_g} = \frac{0.2 \times 5}{1} = 1\text{ m/s}$.
2. **b:** Horizontal equilibrium: $T\sin 30^{\circ} = 30 \implies T(0.5) = 30 \implies T = 60\text{ N}$. Vertical equilibrium: $W = T\cos 30^{\circ} = 60 \times \frac{\sqrt{3}}{2} = 30\sqrt{3}\text{ N}$.
3. **d:** By momentum conservation, $m_a v_a = m_b v_b \implies v_b = \frac{m_a v_a}{m_b}$. Since it moves without acceleration, distance in time $t$ is $s = v_b t = \frac{m_a v_a t}{m_b}$.
4. **a:** Resultant momentum of first two pieces $= \sqrt{(3m)^{2} + (4m)^{2}} = 5m$. For zero total momentum, the third piece must have momentum $5m$, so $v_3 = 5\text{ m/s}$.
5. **b:** For equilibrium, $F_3$ must balance the resultant of $F_1$ and $F_2$: $F_3 = \sqrt{10^{2} + 10^{2}} = 10\sqrt{2}\text{ N}$.
6. **c:** Rocket propulsion is a direct application of conservation of linear momentum.
7. **a:** $m_{\text{boat}} v_{\text{boat}} = m_{\text{boy}} v_{\text{boy}} \implies 200 v_{\text{boat}} = 50 \times 2 \implies v_{\text{boat}} = 0.5\text{ m/s}$.
8. **b:** Acceleration $a = \frac{mg - mg\sin 30^{\circ}}{2m} = \frac{g - g/2}{2} = \frac{g}{4}$. For the hanging block, $mg - T = ma \implies T = m\left(g - \frac{g}{4}\right) = \frac{3}{4}mg$.
9. **b:** Momentum is conserved (initially zero): $2(6) + 3v = 0 \implies v = -4\text{ m/s}$ (speed $4\text{ m/s}$ in the opposite direction).
10. **a:** Resultant of $6\text{ N}$ and $8\text{ N}$ at $90^{\circ}$ is $\sqrt{6^{2} + 8^{2}} = 10\text{ N}$, so $F_3 = 10\text{ N}$ opposite to their resultant maintains equilibrium.
11. **d:** Both carry equal magnitude of momentum $p$. Using $K = \frac{p^{2}}{2m}$, $\frac{K_1}{K_2} = \frac{m_2}{m_1} = \frac{1.5}{0.5} = 3 : 1$.
12. **c:** $60 v_s = 5 \times 12 \implies v_s = 1.0\text{ m/s}$.
13. **b:** Lami's theorem states each force magnitude is proportional to the sine of the angle between the other two forces.
14. **a:** Thrust $v_r \frac{dm}{dt} = mg \implies 500 \frac{dm}{dt} = 1000 \times 10 \implies \frac{dm}{dt} = 20\text{ kg/s}$.
15. **d:** By Newton's third law, all internal forces sum to zero; thus $\frac{d\vec{P}}{dt} = \vec{F}_{\text{ext}} = 0 \implies \vec{P} = \text{constant}$.

---

## Topic 3.3: Static and Kinetic Friction, Laws of Friction, Rolling Friction, and Lubrication

### Full Detailed Explanation

#### Everyday Intuition
Try pushing a heavy wooden almirah across the floor. First, you push gently—it doesn't move (friction pushes back just as hard as you push). You push harder—still doesn't move (friction increases to match you!). Finally, at a maximum push, it suddenly breaks free and starts sliding, and once it is sliding, it feels slightly *easier* to keep it moving. That entire experience explains **Static Friction**, **Limiting Friction**, and **Kinetic Friction**!

#### Step-by-Step Concept Mechanism
1. **Static Friction ($f_s$):**
   - Acts when there is **no relative slipping** between two surfaces.
   - It is a **self-adjusting force**: it automatically equals the applied force ($f_s = F_{\text{applied}}$) up to a maximum limit called **Limiting Friction** ($f_{s,\max}$).
   - Formula: $f_s \le \mu_s N$, where $f_{s,\max} = \mu_s N$.
2. **Kinetic Friction ($f_k$):**
   - Acts when the object is **actually sliding** over the surface.
   - It has a constant value: $f_k = \mu_k N$.
   - Usually, $\mu_k < \mu_s$ (which is why it is slightly easier to keep a box sliding than to start it moving).
3. **Laws of Limiting Friction:**
   - Directly proportional to the normal reaction $N$.
   - **Independent of the apparent area of contact** (as long as $N$ is the same).
   - Depends on the nature and roughness of the two surfaces in contact.
4. **Angle of Friction ($\lambda$) and Angle of Repose ($\theta_r$):**
   - **Angle of Repose:** The maximum angle of an inclined plane at which a block just begins to slide down:
$$\tan\theta_r = \mu_s$$
5. **Rolling Friction & Lubrication:**
   - When a wheel or ball rolls without slipping, the tiny deformation at the contact point causes **rolling friction** ($f_r = \mu_r N$).
   - **Order of friction:** $\text{Static} > \text{Kinetic (Sliding)} > \text{Rolling}$. This is why ball bearings are used in bicycles and machines!
   - **Lubrication:** Applying oil, grease, or graphite creates a thin layer between surfaces, drastically reducing friction and wear.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="175" fill="#ffffff"/>
  <!-- Inclined Plane -->
  <polygon points="40,150 310,150 310,45" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/>
  <!-- Block on Incline -->
  <g transform="translate(195,90) rotate(-21.2)">
    <rect x="-22" y="-26" width="44" height="26" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
    <!-- Normal Force -->
    <line x1="0" y1="-26" x2="0" y2="-65" stroke="#16a34a" stroke-width="2"/>
    <polygon points="0,-65 -4,-57 4,-57" fill="#16a34a"/>
    <text x="8" y="-55" font-family="sans-serif" font-size="11" fill="#16a34a">N = mg cos(theta)</text>
    <!-- Friction up the plane -->
    <line x1="22" y1="-13" x2="62" y2="-13" stroke="#dc2626" stroke-width="2"/>
    <polygon points="62,-13 54,-17 54,-9" fill="#dc2626"/>
    <text x="38" y="-20" font-family="sans-serif" font-size="11" fill="#dc2626">f</text>
    <!-- mg sin theta down the plane -->
    <line x1="-22" y1="-13" x2="-65" y2="-13" stroke="#7c3aed" stroke-width="2"/>
    <polygon points="-65,-13 -57,-17 -57,-9" fill="#7c3aed"/>
    <text x="-85" y="-20" font-family="sans-serif" font-size="11" fill="#7c3aed">mg sin(theta)</text>
  </g>
  <text x="85" y="143" font-family="sans-serif" font-size="11" fill="#0f172a">theta</text>
</svg>

#### Formulas, Symbols & SI Units
- Limiting static friction: $f_{s,\max} = \mu_s N$
- Kinetic friction: $f_k = \mu_k N$
- Acceleration down a rough incline: $a = g(\sin\theta - \mu_k\cos\theta)$
- Angle of repose: $\tan\theta_r = \mu_s$
- $f_s, f_k$: Static and kinetic friction forces, SI unit is newton ($\text{N}$).
- $N$: Normal reaction force, SI unit is newton ($\text{N}$).
- $\mu_s, \mu_k$: Coefficients of static and kinetic friction (dimensionless).

#### Common Mistakes & Traps
- **Trap 1 (THE #1 FRICTION TRAP IN AMUEEE):** Blindly setting static friction equal to $\mu_s N$! **Correction:** First calculate the driving force (like weight $mg$ on a wall). If $F_{\text{driving}} < \mu_s N$, the block does NOT move, and the actual friction is simply $f = F_{\text{driving}}$, NOT $\mu_s N$!
- **Trap 2:** Thinking friction always opposes motion. **Correction:** Friction opposes **relative slipping** between surfaces—it can actually *cause* forward motion (like when you walk, or when a box accelerates on a truck bed).

#### AMUEEE Speed Shortcuts
- **Smooth vs. Rough Incline Time Ratio:** If a block takes $n$ times as long to slide down a rough incline of angle $\theta$ as a smooth incline of the same angle $\theta$:
$$\mu_k = \tan\theta \left(1 - \frac{1}{n^{2}}\right)$$
  For $\theta = 45^{\circ}$ ($\tan 45^{\circ} = 1$), this simplifies instantly to: $\mu_k = 1 - \frac{1}{n^{2}}$!
- **Block Held Against Vertical Cart Wall:** Minimum forward acceleration of cart to prevent block from falling:
$$a_{\min} = \frac{g}{\mu_s}$$

---

### Solved Examples (Topic 3.3)

#### Example 1 (Basic Foundation)
**Question:** A $5\text{ kg}$ block rests on a horizontal floor with $\mu_s = 0.4$. A horizontal force of $12\text{ N}$ is applied to it. Find the frictional force acting on the block ($g = 10\text{ m/s}^{2}$).
**Solution:**
- Step 1: Maximum static friction $f_{s,\max} = \mu_s N = 0.4 \times (5 \times 10) = 20\text{ N}$.
- Step 2: Applied force $= 12\text{ N} < 20\text{ N}$. The block does NOT move!
- Step 3: Therefore, actual static friction $= 12\text{ N}$.

#### Example 2 (Application)
**Question:** A block slides down a rough inclined plane of angle $37^{\circ}$ with $\mu_k = 0.25$. Find its acceleration ($g = 10\text{ m/s}^{2}$, $\sin 37^{\circ} = 0.6$, $\cos 37^{\circ} = 0.8$).
**Solution:**
- Step 1: $a = g(\sin\theta - \mu_k\cos\theta) = 10(0.6 - 0.25 \times 0.8) = 10(0.6 - 0.2) = 4\text{ m/s}^{2}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A block is placed on a rough horizontal surface ($\mu_s = 0.5$). What is the minimum horizontal acceleration of the surface at which the block will start slipping? ($g = 10\text{ m/s}^{2}$)
**Solution:**
- Step 1: Maximum friction available to accelerate the block $= \mu_s mg$.
- Step 2: Maximum acceleration of block $a_{\max} = \mu_s g = 0.5 \times 10 = 5\text{ m/s}^{2}$. Above $5\text{ m/s}^{2}$, it slips.

#### Example 4 (Application)
**Question:** A $10\text{ kg}$ block rests on a rough horizontal floor with coefficient of static friction $\mu_s = 0.75$ (take $g = 10\text{ m/s}^{2}$). Find the minimum force required to just slide the block and the angle above the horizontal at which it must be applied.

**Solution:**
- Step 1: Resolve pulling force $F$ at angle $\theta$ above horizontal: $N = mg - F\sin\theta$ and $F\cos\theta = \mu_s N$.
- Step 2: Solve for $F$:
  $$F = \frac{\mu_s mg}{\cos\theta + \mu_s\sin\theta}$$
- Step 3: The denominator reaches its maximum $\sqrt{1 + \mu_s^{2}}$ when $\tan\theta = \mu_s = 0.75 = \frac{3}{4}$ ($\theta \approx 37^{\circ}$):
  $$F_{\min} = \frac{0.75 \times 10 \times 10}{\sqrt{1 + 0.75^{2}}} = \frac{75}{1.25} = 60\text{ N}$$
- **Answer:** $F_{\min} = 60\text{ N}$ at $\theta = \tan^{-1}(0.75) \approx 37^{\circ}$ above the horizontal (less than the $75\text{ N}$ horizontal pull!).

#### Example 5 (AMUEEE Entrance Level)
**Question:** Block A of mass $2\text{ kg}$ rests on top of block B of mass $4\text{ kg}$, which lies on a smooth horizontal floor. The coefficient of friction between A and B is $\mu = 0.5$ (take $g = 10\text{ m/s}^{2}$). Find the maximum horizontal force $F$ that can be applied without slipping between A and B when $F$ pulls (i) lower block B, and (ii) upper block A.

**Solution:**
- Step 1: Limiting friction between A and B: $f_{\max} = \mu m_A g = 0.5 \times 2 \times 10 = 10\text{ N}$.
- Step 2: Case (i), force applied on lower block B: friction accelerates A forward, so $a_{\max} = \frac{f_{\max}}{m_A} = \frac{10}{2} = 5\text{ m/s}^{2}$.
  $$F_{\max} = (m_A + m_B) a_{\max} = (2 + 4) \times 5 = 30\text{ N}$$
- Step 3: Case (ii), force applied on upper block A: friction accelerates B forward, so $a_{\max} = \frac{f_{\max}}{m_B} = \frac{10}{4} = 2.5\text{ m/s}^{2}$.
  $$F_{\max} = (m_A + m_B) a_{\max} = (2 + 4) \times 2.5 = 15\text{ N}$$
- **Answer:** (i) $30\text{ N}$ on lower block B; (ii) $15\text{ N}$ on upper block A.

---

### "Try These" Questions (Topic 3.3)
1. **[AMUEEE 2018]** A block is released from rest on a $45^{\circ}$ smooth incline and slides a distance $d$. The time taken to slide the same distance is $n$ times as much to slide on a $45^{\circ}$ rough incline than on the smooth incline. The coefficient of friction for the rough incline is:
   a) $\sqrt{1 - \frac{1}{n^{2}}}$
   b) $1 - \frac{1}{n^{2}}$
   c) $\sqrt{1 - \frac{1}{2n^{2}}}$
   d) $1 - \frac{1}{2n^{2}}$

2. **[AMUEEE 2019]** A body of mass $2\text{ kg}$ is kept by pressing it to a vertical wall by a force of $100\text{ N}$. The coefficient of friction between wall and body is $0.3$. Then the frictional force is equal to ($g = 10\text{ m/s}^{2}$):
   a) $6\text{ N}$
   b) $20\text{ N}$
   c) $600\text{ N}$
   d) $700\text{ N}$

3. **[AMUEEE 2020]** A block of mass $m$ is in contact with the front vertical face of a cart $C$. The coefficient of static friction between the block and the cart is $\mu$. The acceleration $\alpha$ of the cart that will prevent the block from falling satisfies:
   a) $\alpha > \frac{mg}{\mu}$
   b) $\alpha > \frac{g}{2\mu}$
   c) $\alpha \ge \frac{g}{\mu}$
   d) $\alpha < \frac{g}{\mu}$

4. **[AMUEEE 2026]** A body of mass $10\text{ kg}$ is placed on a rough horizontal surface with a coefficient of kinetic friction $0.4$. What is the force of kinetic friction acting on the body? (Take $g = 10\text{ m/s}^{2}$)
   a) $4 \times 10^{6}\text{ dyne}$
   b) $3.92 \times 10^{6}\text{ dyne}$
   c) $4 \times 10^{5}\text{ dyne}$
   d) $3.92 \times 10^{3}\text{ dyne}$

5. **[Practice Question]** A block of mass $m$ rests on a rough inclined plane making an angle $\theta$ with the horizontal. If the block is at rest, the frictional force acting on it is:
   a) $\mu_s mg\cos\theta$
   b) $mg\sin\theta$
   c) $mg\cos\theta$
   d) $\mu_s mg\sin\theta$

6. **[Practice Question]** Which of the following is the correct order of friction coefficients for the same pair of surfaces?
   a) $\mu_{\text{rolling}} > \mu_{\text{kinetic}} > \mu_{\text{static}}$
   b) $\mu_{\text{static}} > \mu_{\text{kinetic}} > \mu_{\text{rolling}}$
   c) $\mu_{\text{kinetic}} > \mu_{\text{static}} > \mu_{\text{rolling}}$
   d) $\mu_{\text{static}} = \mu_{\text{kinetic}} = \mu_{\text{rolling}}$

7. **[Practice Question]** The angle of repose for a rough surface with $\mu_s = \frac{1}{\sqrt{3}}$ is:
   a) $30^{\circ}$
   b) $45^{\circ}$
   c) $60^{\circ}$
   d) $90^{\circ}$

8. **[AMUEEE Pattern Practice]** A $4\text{ kg}$ block rests on a rough horizontal table with $\mu_s = 0.6$ and $\mu_k = 0.4$ (take $g = 10\text{ m/s}^{2}$). If a horizontal force of $20\text{ N}$ is applied to the block, the magnitude of the frictional force acting on it is:
   a) $16\text{ N}$
   b) $24\text{ N}$
   c) $20\text{ N}$
   d) $4\text{ N}$

9. **[Practice Question]** The minimum force required to just pull a block of weight $W$ along a rough horizontal plane having angle of friction $\lambda$ is:
   a) $W\sin\lambda$
   b) $W\cos\lambda$
   c) $W\tan\lambda$
   d) $W\sec\lambda$

10. **[Practice Question]** A car moves at $72\text{ km/h}$ on a horizontal road where the coefficient of friction between tyres and road is $0.5$ (take $g = 10\text{ m/s}^{2}$). The minimum stopping distance is:
   a) $20\text{ m}$
   b) $40\text{ m}$
   c) $60\text{ m}$
   d) $80\text{ m}$

11. **[Practice Question]** A block slides down a rough inclined plane of angle $45^{\circ}$ with acceleration $\frac{g}{2\sqrt{2}}$. The coefficient of kinetic friction is:
   a) $0.25$
   b) $0.35$
   c) $0.75$
   d) $0.5$

12. **[Practice Question]** If $\lambda$ is the angle of friction and $\alpha$ is the angle of repose for the same pair of rough surfaces, then:
   a) $\lambda = 2\alpha$
   b) $\lambda = \frac{\alpha}{2}$
   c) $\lambda = \alpha$
   d) $\lambda + \alpha = 90^{\circ}$

13. **[Practice Question]** A $5\text{ kg}$ block is held against a rough vertical wall ($\mu_s = 0.5$) by a horizontal force $F$ (take $g = 10\text{ m/s}^{2}$). The minimum value of $F$ to keep the block from slipping down is:
   a) $100\text{ N}$
   b) $50\text{ N}$
   c) $25\text{ N}$
   d) $200\text{ N}$

14. **[Practice Question]** If the apparent area of contact between a rectangular brick and a rough horizontal floor is doubled (keeping the brick's weight unchanged), the limiting static friction:
   a) Becomes double
   b) Remains unchanged
   c) Becomes half
   d) Becomes four times

15. **[Practice Question]** Ball bearings are used in bicycle hubs and motors primarily because they:
   a) Increase normal reaction
   b) Eliminate gravity
   c) Double static friction
   d) Replace sliding friction with much smaller rolling friction

#### Answer Key (Topic 3.3)
1. b
2. b
3. c
4. a
5. b
6. b
7. a
8. c
9. a
10. b
11. d
12. c
13. a
14. b
15. d

#### Step-by-Step Solutions (Topic 3.3)
1. **b:** Using the incline time-ratio shortcut for $\theta = 45^{\circ}$: $\mu = \tan 45^{\circ}\left(1 - \frac{1}{n^{2}}\right) = 1 - \frac{1}{n^{2}}$.
2. **b:** Limiting friction $f_{\max} = \mu N = 0.3 \times 100 = 30\text{ N}$. Downward weight $W = mg = 2 \times 10 = 20\text{ N}$. Since $20\text{ N} < 30\text{ N}$, the block stays at rest and actual friction $= 20\text{ N}$.
3. **c:** Pseudo force gives normal reaction $N = m\alpha$. To prevent falling, $\mu N \ge mg \implies \mu m\alpha \ge mg \implies \alpha \ge \frac{g}{\mu}$.
4. **a:** $f_k = \mu_k mg = 0.4 \times 10 \times 10 = 40\text{ N}$. Since $1\text{ N} = 10^{5}\text{ dyne}$, $40\text{ N} = 40 \times 10^{5} = 4 \times 10^{6}\text{ dyne}$.
5. **b:** Since the block is at rest, static friction balances the component of weight along the incline: $f_s = mg\sin\theta$.
6. **b:** Static friction is highest, followed by kinetic (sliding) friction, and rolling friction is the smallest.
7. **a:** $\tan\theta_r = \mu_s = \frac{1}{\sqrt{3}} \implies \theta_r = 30^{\circ}$.
8. **c:** Limiting static friction $f_{s,\max} = \mu_s mg = 0.6(4)(10) = 24\text{ N}$. Since applied force $20\text{ N} < 24\text{ N}$, the block remains at rest and static friction matches the applied force: $f = 20\text{ N}$.
9. **a:** $F_{\min} = \frac{\mu_s W}{\sqrt{1 + \mu_s^{2}}} = \frac{\tan\lambda}{\sec\lambda} W = W\sin\lambda$.
10. **b:** $v = 72 \times \frac{5}{18} = 20\text{ m/s}$. Stopping distance $s = \frac{v^{2}}{2\mu g} = \frac{400}{2 \times 0.5 \times 10} = 40\text{ m}$.
11. **d:** $a = g(\sin 45^{\circ} - \mu_k\cos 45^{\circ}) = \frac{g}{\sqrt{2}}(1 - \mu_k) = \frac{g}{2\sqrt{2}} \implies 1 - \mu_k = \frac{1}{2} \implies \mu_k = 0.5$.
12. **c:** Both satisfy $\tan\lambda = \mu_s$ and $\tan\alpha = \mu_s$, so $\lambda = \alpha$.
13. **a:** Upward friction must balance weight: $\mu_s F \ge mg \implies F_{\min} = \frac{50}{0.5} = 100\text{ N}$.
14. **b:** By the laws of dry friction, limiting friction $f_{s,\max} = \mu_s N$ is independent of the apparent area of contact.
15. **d:** Rolling friction is typically two to three orders of magnitude smaller than sliding friction.

---

## Topic 3.4: Dynamics of Uniform Circular Motion—Centripetal Force, Level Road, and Banked Road

### Full Detailed Explanation

#### Everyday Intuition
When you sit in a car taking a sharp turn, you feel pushed outward against the door. What actually keeps the car moving in a circle instead of flying off straight? A real inward force called **Centripetal Force**! On a flat road, friction between the tyres and the asphalt provides this inward pull. On a race track or highway curve, the road is tilted (**banked**) so that even the normal force helps push the car inward, allowing much safer high-speed turns.

#### Step-by-Step Concept Mechanism
1. **Centripetal Force ($F_c$):**
   - Not a new type of force! It is simply the name for whatever real net force (tension, friction, gravity, normal force) points toward the centre of the circle to keep a body in circular motion:
$$F_c = \frac{mv^{2}}{r} = m\omega^{2} r$$
2. **Vehicle on a Level (Flat) Circular Road:**
   - Vertical balance: $N = mg$.
   - Horizontal centripetal force is provided by static friction: $f_s = \frac{mv^{2}}{r} \le \mu_s N = \mu_s mg$.
   - Maximum safe speed without skidding:
$$v_{\max} = \sqrt{\mu_s r g}$$
3. **Vehicle on a Banked Road (Tilted at angle $\theta$):**
   - **Without friction (ideal banking speed):** The horizontal component of normal force ($N\sin\theta$) provides the centripetal force, while $N\cos\theta = mg$:
$$\tan\theta = \frac{v^{2}}{rg} \implies v_{\text{ideal}} = \sqrt{r g \tan\theta}$$
   - **With friction ($\mu_s$):**
$$v_{\max} = \sqrt{r g \left(\frac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}\right)}$$

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="175" fill="#ffffff"/>
  <!-- Banked Road -->
  <polygon points="50,150 310,150 310,60" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/>
  <g transform="translate(200,98) rotate(-19.1)">
    <rect x="-24" y="-22" width="48" height="22" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
  </g>
  <!-- Forces on Car -->
  <line x1="196" y1="88" x2="173" y2="25" stroke="#16a34a" stroke-width="2.5"/>
  <polygon points="173,25 171,34 179,31" fill="#16a34a"/>
  <text x="163" y="25" font-family="sans-serif" font-size="11" fill="#16a34a">N</text>
  <!-- N cos theta -->
  <line x1="196" y1="88" x2="196" y2="25" stroke="#64748b" stroke-dasharray="3"/>
  <text x="200" y="38" font-family="sans-serif" font-size="10" fill="#475569">N cos(theta)</text>
  <!-- N sin theta -->
  <line x1="196" y1="88" x2="135" y2="88" stroke="#2563eb" stroke-width="2"/>
  <polygon points="135,88 143,84 143,92" fill="#2563eb"/>
  <text x="95" y="83" font-family="sans-serif" font-size="10" fill="#2563eb">N sin(theta) = mv^2/r</text>
  <!-- mg downward -->
  <line x1="196" y1="88" x2="196" y2="145" stroke="#dc2626" stroke-width="2.5"/>
  <polygon points="196,145 192,137 200,137" fill="#dc2626"/>
  <text x="202" y="138" font-family="sans-serif" font-size="11" fill="#dc2626">mg</text>
  <text x="95" y="143" font-family="sans-serif" font-size="11" fill="#0f172a">theta</text>
</svg>

#### Formulas, Symbols & SI Units
- Centripetal force: $F_c = \frac{mv^{2}}{r} = m\omega^{2} r$
- Max safe speed on flat road: $v_{\max} = \sqrt{\mu_s r g}$
- Ideal banking angle: $\tan\theta = \frac{v^{2}}{rg}$
- $F_c$: Centripetal force, SI unit is newton ($\text{N}$).
- $r$: Radius of circular path, SI unit is metre ($\text{m}$).
- $\theta$: Banking angle, SI unit is radian ($\text{rad}$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking a heavier car can take a flat turn faster than a lighter car. **Correction:** In $v_{\max} = \sqrt{\mu_s r g}$, mass $m$ **cancels out**! Maximum safe turning speed is independent of mass.
- **Trap 2:** Forgetting that in a rotating turntable, $r \omega^{2} = \mu_s g \implies r \propto \frac{1}{\omega^{2}}$. If $\omega$ doubles, the maximum safe radius becomes **one-fourth**, not half!

#### AMUEEE Speed Shortcuts
- **Turntable Slipping Ratio:** Since $r \omega^{2} = \mu g = \text{constant}$, we have $r_1 \omega_1^{2} = r_2 \omega_2^{2}$.
- **Minimum Radius of Turn:** On a flat road at speed $v$, $r_{\min} = \frac{v^{2}}{\mu g}$.

---

### Solved Examples (Topic 3.4)

#### Example 1 (Basic Foundation)
**Question:** A $1000\text{ kg}$ car takes a flat circular turn of radius $40\text{ m}$ at $20\text{ m/s}$. Find the centripetal force required.
**Solution:**
- Step 1: $F_c = \frac{mv^{2}}{r} = \frac{1000 \times 20^{2}}{40} = \frac{400000}{40} = 10000\text{ N}$.

#### Example 2 (Application)
**Question:** A cyclist takes a circular turn of radius $10\text{ m}$ at $10\text{ m/s}$. At what angle should he lean from the vertical to avoid falling? ($g = 10\text{ m/s}^{2}$)
**Solution:**
- Step 1: $\tan\theta = \frac{v^{2}}{rg} = \frac{10^{2}}{10 \times 10} = 1 \implies \theta = 45^{\circ}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A circular race track of radius $300\text{ m}$ is banked at an angle of $15^{\circ}$. If the coefficient of friction is ignored, what is the optimum speed to avoid wear and tear on tyres? ($\tan 15^{\circ} = 0.27$, $g = 10\text{ m/s}^{2}$)
**Solution:**
- Step 1: $v = \sqrt{rg\tan\theta} = \sqrt{300 \times 10 \times 0.27} = \sqrt{810} \approx 28.5\text{ m/s}$.

#### Example 4 (Application)
**Question:** A conical pendulum has a bob of mass $0.5\text{ kg}$ tied to a $1.0\text{ m}$ string revolving in a horizontal circle with the string making $60^{\circ}$ with the vertical (take $g = 10\text{ m/s}^{2}$). Find (i) the tension in the string, (ii) the speed of the bob, and (iii) the time period.

**Solution:**
- Step 1: Vertical equilibrium: $T\cos 60^{\circ} = mg \implies T = \frac{0.5 \times 10}{0.5} = 10\text{ N}$.
- Step 2: Radius $r = L\sin 60^{\circ} = \frac{\sqrt{3}}{2}\text{ m}$. Horizontal centripetal force:
  $$\frac{mv^{2}}{r} = T\sin 60^{\circ} \implies v^{2} = gr\tan 60^{\circ} = 10\left(\frac{\sqrt{3}}{2}\right)\sqrt{3} = 15 \implies v = \sqrt{15}\text{ m/s}$$
- Step 3: Time period:
  $$T_p = 2\pi\sqrt{\frac{L\cos 60^{\circ}}{g}} = 2\pi\sqrt{\frac{0.5}{10}} = 2\pi\sqrt{0.05} \approx 1.40\text{ s}$$
- **Answer:** $T = 10\text{ N}$, $v = \sqrt{15}\text{ m/s} \approx 3.87\text{ m/s}$, $T_p \approx 1.40\text{ s}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A circular race track of radius $R = 100\text{ m}$ is banked at $45^{\circ}$, with coefficient of static friction $\mu_s = 0.2$ between the tyres and road (take $g = 10\text{ m/s}^{2}$). Find the maximum and minimum safe speeds to negotiate the curve without skidding.

**Solution:**
- Step 1: Maximum safe speed (friction acts down the slope):
  $$v_{\max} = \sqrt{Rg\frac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}} = \sqrt{1000\left(\frac{0.2 + 1}{1 - 0.2}\right)} = \sqrt{1500} = 10\sqrt{15}\text{ m/s} \approx 38.7\text{ m/s}$$
- Step 2: Minimum safe speed (friction acts up the slope):
  $$v_{\min} = \sqrt{Rg\frac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta}} = \sqrt{1000\left(\frac{1 - 0.2}{1 + 0.2}\right)} = \sqrt{\frac{2000}{3}}\text{ m/s} \approx 25.8\text{ m/s}$$
- **Answer:** $v_{\min} \approx 25.8\text{ m/s}$ and $v_{\max} \approx 38.7\text{ m/s}$.

---

### "Try These" Questions (Topic 3.4)
1. **[AMUEEE 2018]** One end of a massless spring of spring constant $100\text{ N/m}$ and natural length $0.49\text{ m}$ is fixed and the other end is connected to a body of mass $0.5\text{ kg}$ lying on a frictionless horizontal table. The spring remains horizontal. If the body is made to rotate at an angular velocity of $2\text{ rad/s}$, then the elongation of the spring will be:
   a) $2\text{ cm}$
   b) $1\text{ cm}$
   c) $0.5\text{ cm}$
   d) $0.25\text{ cm}$

2. **[AMUEEE 2019]** A small object placed on a rotating horizontal turntable just slips when it is placed at a distance of $4\text{ cm}$ from the axis of rotation. If the angular velocity of the turntable is doubled, the object slips when its distance from the axis of rotation is:
   a) $1\text{ cm}$
   b) $2\text{ cm}$
   c) $4\text{ cm}$
   d) $8\text{ cm}$

3. **[AMUEEE 2020]** A car turns a corner on a slippery road at a constant speed of $10\text{ m/s}$. If the coefficient of friction is $0.5$, the minimum radius of the arc in metres in which the car turns is ($g = 10\text{ m/s}^{2}$):
   a) $20$
   b) $10$
   c) $5$
   d) $4$

4. **[Practice Question]** A car of mass $m$ moves on a banked road of radius $R$ and banking angle $\theta$ without friction. The normal reaction of the road on the car is:
   a) $mg\cos\theta$
   b) $\frac{mg}{\cos\theta}$
   c) $mg\sin\theta$
   d) $mg\tan\theta$

5. **[Practice Question]** A stone of mass $0.2\text{ kg}$ is tied to a string of length $0.5\text{ m}$ and whirled in a horizontal circle. If the string can withstand a maximum tension of $10\text{ N}$, the maximum speed of the stone is:
   a) $2\text{ m/s}$
   b) $5\text{ m/s}$
   c) $10\text{ m/s}$
   d) $25\text{ m/s}$

6. **[Practice Question]** A road is banked for a speed of $20\text{ m/s}$ around a curve of radius $40\text{ m}$. The banking angle is ($g = 10\text{ m/s}^{2}$):
   a) $30^{\circ}$
   b) $45^{\circ}$
   c) $60^{\circ}$
   d) $15^{\circ}$

7. **[Practice Question]** When a car takes a circular turn on a level road, the centripetal force is provided by:
   a) Normal reaction
   b) Weight of the car
   c) Static friction between tyres and road
   d) Kinetic friction between tyres and road

8. **[AMUEEE Pattern Practice]** A body of mass $2\text{ kg}$ tied to a string of length $1\text{ m}$ is whirled in a horizontal circle with angular speed $4\text{ rad/s}$ on a smooth table. The tension in the string is:
   a) $16\text{ N}$
   b) $32\text{ N}$
   c) $8\text{ N}$
   d) $64\text{ N}$

9. **[AMUEEE Pattern Practice]** A coin rests at a distance of $10\text{ cm}$ from the axis of a horizontal turntable rotating at $5\text{ rad/s}$ (take $g = 10\text{ m/s}^{2}$). The minimum coefficient of static friction needed so the coin does not slip is:
   a) $0.10$
   b) $0.50$
   c) $0.25$
   d) $0.40$

10. **[Practice Question]** A motorcyclist drives around the inner vertical wall of a cylindrical "well of death" of radius $5\text{ m}$ with $\mu_s = 0.5$ (take $g = 10\text{ m/s}^{2}$). The minimum speed required to avoid slipping down is:
   a) $10\text{ m/s}$
   b) $5\text{ m/s}$
   c) $7.1\text{ m/s}$
   d) $20\text{ m/s}$

11. **[Practice Question]** The maximum safe speed of a vehicle rounding an unbanked flat circular road of radius $r$ with static friction coefficient $\mu_s$ is:
   a) $\mu_s r g$
   b) $\sqrt{\frac{rg}{\mu_s}}$
   c) $\sqrt{\frac{\mu_s g}{r}}$
   d) $\sqrt{\mu_s r g}$

12. **[Practice Question]** The optimum banking angle for a frictionless curved road of radius $100\text{ m}$ designed for a speed of $10\text{ m/s}$ (take $g = 10\text{ m/s}^{2}$) is:
   a) $\tan^{-1}(1)$
   b) $\tan^{-1}(0.1)$
   c) $\tan^{-1}(0.5)$
   d) $\tan^{-1}(10)$

13. **[Practice Question]** A light string of length $0.8\text{ m}$ can withstand a maximum tension of $40\text{ N}$. A $0.5\text{ kg}$ stone tied to it is whirled in a horizontal circle on a smooth table. The maximum safe speed of the stone is:
   a) $4\text{ m/s}$
   b) $6\text{ m/s}$
   c) $8\text{ m/s}$
   d) $10\text{ m/s}$

14. **[Practice Question]** A cyclist leans inward while turning on a flat circular road so that:
   a) The resultant of normal reaction and friction passes through the centre of mass, preventing overturning
   b) Gravity is completely cancelled
   c) Centrifugal force pushes him inward
   d) Friction increases above $\mu_s mg$

15. **[Practice Question]** When a car negotiates a frictionless banked curve of angle $\theta$ at its optimum design speed, the normal reaction $N$ on the car equals:
   a) $mg$
   b) $mg\cos\theta$
   c) $mg\sin\theta$
   d) $\frac{mg}{\cos\theta}$

#### Answer Key (Topic 3.4)
1. b
2. a
3. a
4. b
5. b
6. b
7. c
8. b
9. c
10. a
11. d
12. b
13. c
14. a
15. d

#### Step-by-Step Solutions (Topic 3.4)
1. **b:** Spring force provides centripetal force: $k x = m(l + x)\omega^{2}$. Substituting values: $100x = 0.5(0.49 + x)(2)^{2} \implies 100x = 2(0.49 + x) \implies 98x = 0.98 \implies x = 0.01\text{ m} = 1\text{ cm}$.
2. **a:** $r_1 \omega_1^{2} = r_2 \omega_2^{2} \implies 4(\omega)^{2} = r_2(2\omega)^{2} \implies r_2 = \frac{4}{4} = 1\text{ cm}$.
3. **a:** $r_{\min} = \frac{v^{2}}{\mu g} = \frac{10^{2}}{0.5 \times 10} = \frac{100}{5} = 20\text{ m}$.
4. **b:** Vertical equilibrium gives $N\cos\theta = mg \implies N = \frac{mg}{\cos\theta}$.
5. **b:** $T_{\max} = \frac{mv_{\max}^{2}}{r} \implies 10 = \frac{0.2 v_{\max}^{2}}{0.5} \implies v_{\max}^{2} = 25 \implies v_{\max} = 5\text{ m/s}$.
6. **b:** $\tan\theta = \frac{v^{2}}{rg} = \frac{400}{40 \times 10} = 1 \implies \theta = 45^{\circ}$.
7. **c:** Since the tyres roll without slipping sideways, **static friction** provides the inward centripetal force.
8. **b:** Tension supplies the centripetal force: $T = m\omega^{2} r = 2 \times 4^{2} \times 1 = 32\text{ N}$.
9. **c:** Static friction supplies centripetal force: $\mu_s mg \ge m\omega^{2} r \implies \mu_s \ge \frac{\omega^{2} r}{g} = \frac{25 \times 0.1}{10} = 0.25$.
10. **a:** Normal force $N = \frac{mv^{2}}{r}$ and friction $\mu_s N \ge mg \implies v_{\min} = \sqrt{\frac{rg}{\mu_s}} = \sqrt{\frac{5 \times 10}{0.5}} = 10\text{ m/s}$.
11. **d:** $\frac{mv^{2}}{r} \le \mu_s mg \implies v_{\max} = \sqrt{\mu_s r g}$.
12. **b:** $\tan\theta = \frac{v^{2}}{Rg} = \frac{100}{100 \times 10} = 0.1 \implies \theta = \tan^{-1}(0.1)$.
13. **c:** $T_{\max} = \frac{mv_{\max}^{2}}{L} \implies v_{\max} = \sqrt{\frac{40 \times 0.8}{0.5}} = \sqrt{64} = 8\text{ m/s}$.
14. **a:** Leaning at angle $\theta = \tan^{-1}(v^{2}/rg)$ aligns the net contact force line of action through the cyclist's centre of mass, ensuring zero net torque about the COM.
15. **d:** Vertical equilibrium gives $N\cos\theta = mg \implies N = \frac{mg}{\cos\theta} > mg$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2018]** The position-time ($x$-$t$) graph of a body of mass $4\text{ kg}$ is a straight line rising from $0$ at $t = 0$ to $3\text{ m}$ at $t = 2\text{ s}$, and then remaining constant at $3\text{ m}$ for $t > 2\text{ s}$. The impulse imparted to the body at $t = 0$ is (in $\text{kg}\cdot\text{ms}^{-1}$):
   a) $6$
   b) $4$
   c) $3$
   d) $0$

<svg viewBox="0 0 640 200" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2018: Position-Time (x-t) Graph (m = 4 kg)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u3q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u3q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u3q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u3q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u3q18" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="192" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2018: Position-Time (x-t) Graph (m = 4 kg)</text>
  <line x1="90" y1="160" x2="560" y2="160" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u3q18)"/>
  <line x1="90" y1="160" x2="90" y2="48" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u3q18)"/>
  <text x="568" y="164" font-family="system-ui,sans-serif" font-size="11" fill="currentColor">t (s)</text>
  <text x="80" y="56" font-family="system-ui,sans-serif" font-size="11" text-anchor="end" fill="currentColor">x (m)</text>
  <line x1="90" y1="160" x2="290" y2="70" stroke="#2563EB" stroke-width="3"/>
  <line x1="290" y1="70" x2="520" y2="70" stroke="#2563EB" stroke-width="3"/>
  <line x1="290" y1="70" x2="290" y2="160" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <line x1="90" y1="70" x2="290" y2="70" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <circle cx="90" cy="160" r="4" fill="#DC2626"/>
  <circle cx="290" cy="70" r="4" fill="#B8860B"/>
  <text x="82" y="74" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="end" fill="currentColor">3</text>
  <text x="82" y="164" font-family="system-ui,sans-serif" font-size="11" text-anchor="end" fill="currentColor">0</text>
  <text x="290" y="177" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">2</text>
  <text x="175" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">v = 3/2 = 1.5 m/s</text>
  <text x="410" y="62" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748B">x = 3 m (v = 0 for t &gt; 2 s)</text>
</svg>


2. **[AMUEEE 2019]** A plumb line is suspended from the ceiling of a car moving with a horizontal acceleration of $a$. What will be the angle of inclination with the vertical?
   a) $\tan^{-1}\left(\frac{a}{g}\right)$
   b) $\tan^{-1}\left(\frac{g}{a}\right)$
   c) $\cos^{-1}\left(\frac{a}{g}\right)$
   d) $\cos^{-1}\left(\frac{g}{a}\right)$

3. **[AMUEEE 2020]** The rear side of a truck is open and a box of mass $2\text{ kg}$ is placed on the truck $8\text{ m}$ away from the open end. The truck starts from rest with an acceleration of $2\text{ m/s}^{2}$ on a straight road. The box will fall off the truck when the truck is at a distance from the starting point equal to (Given $\mu = 0.1$ and $g = 10\text{ m/s}^{2}$):
   a) $4\text{ m}$
   b) $8\text{ m}$
   c) $12\text{ m}$
   d) $16\text{ m}$

4. **[AMUEEE 2020]** Three blocks A, B and C each of mass $2\text{ kg}$ are hanging over a fixed frictionless pulley (block A on the left side, blocks B and C tied one below the other on the right side). The tension in the string connecting B and C is ($g = 10\text{ m/s}^{2}$):
   a) Zero
   b) $3.3\text{ N}$
   c) $13.3\text{ N}$
   d) $19.6\text{ N}$

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2020: Three Blocks A, B, C (2 kg each) on Frictionless Pulley" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u3q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u3q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u3q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u3q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u3q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="227" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2020: Three Blocks A, B, C (2 kg each) on Frictionless Pulley</text>
  <line x1="250" y1="42" x2="390" y2="42" stroke="currentColor" stroke-width="2.5"/>
  <line x1="320" y1="42" x2="320" y2="74" stroke="currentColor" stroke-width="2"/>
  <circle cx="320" cy="86" r="24" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="2.2"/>
  <circle cx="320" cy="86" r="4" fill="#B8860B"/>
  <!-- Left string + A -->
  <line x1="296" y1="86" x2="296" y2="148" stroke="currentColor" stroke-width="2"/>
  <rect x="274" y="148" width="44" height="36" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.8"/>
  <text x="296" y="170" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">A (2kg)</text>
  <line x1="262" y1="168" x2="262" y2="132" stroke="#0F9D58" stroke-width="2" marker-end="url(#ae-u3q20)"/>
  <text x="252" y="152" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="end" fill="#0F9D58">a</text>
  <!-- Right string + B + C -->
  <line x1="344" y1="86" x2="344" y2="122" stroke="currentColor" stroke-width="2"/>
  <rect x="322" y="122" width="44" height="34" rx="4" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.8"/>
  <text x="344" y="143" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">B (2kg)</text>
  <line x1="344" y1="156" x2="344" y2="180" stroke="#B8860B" stroke-width="2.2"/>
  <text x="358" y="172" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#B8860B">T₂ = ?</text>
  <rect x="322" y="180" width="44" height="34" rx="4" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.8"/>
  <text x="344" y="201" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">C (2kg)</text>
  <line x1="380" y1="150" x2="380" y2="188" stroke="#0F9D58" stroke-width="2" marker-end="url(#ae-u3q20)"/>
  <text x="390" y="172" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">a</text>
  <text x="276" y="114" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#64748B">T₁</text>
  <text x="360" y="106" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#64748B">T₁</text>
</svg>


5. **[AMUEEE 2021]** An insect is moving up from the bottom of a semicircular bowl of radius $r$. If the coefficient of friction is $\mu$, the maximum height $h$ up to which it can crawl without sliding down is:
   a) $\frac{r}{\sqrt{1 + \mu^{2}}}$
   b) $r\sqrt{1 - \mu^{2}}$
   c) $r\left[1 - \frac{1}{\sqrt{1 + \mu^{2}}}\right]$
   d) $r\left[\sqrt{1 + \mu^{2}} - 1\right]$

6. **[AMUEEE 2021]** Two blocks are released from rest, one on a $30^{\circ}$ smooth incline and the other on a $45^{\circ}$ rough incline. Both the blocks slide a distance $d$. If time taken to slide on the rough incline is $n$ times as large as that to slide on the smooth incline, the coefficient of friction will be:
   a) $1 - \frac{1}{n^{2}}$
   b) $\sqrt{3} - \frac{1}{n^{2}}$
   c) $1 - \frac{1}{\sqrt{2}n^{2}}$
   d) $\sqrt{2} - \frac{1}{n^{2}}$

7. **[AMUEEE 2023]** A skier with a mass of $60\text{ kg}$ is sliding down a snowy slope, inclined at $25^{\circ}$ to the horizontal, at a constant acceleration. The coefficient of kinetic friction for the skier, if friction is $48\text{ N}$, will be (Take $g = 9.8\text{ m/s}^{2}$, $\cos 25^{\circ} \approx 0.906$):
   a) $0.06$
   b) $0.082$
   c) $0.92$
   d) $0.09$

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2023: Skier FBD on 25° Inclined Slope (m = 60 kg, f = 48 N)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u3q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u3q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u3q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u3q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u3q23" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2023: Skier FBD on 25° Inclined Slope (m = 60 kg, f = 48 N)</text>
  <polygon points="120,192 510,192 120,62" fill="#2563EB" fill-opacity="0.06" stroke="currentColor" stroke-width="1.8"/>
  <text x="455" y="185" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">25°</text>
  <g transform="translate(290,118) rotate(18.4)">
    <rect x="-24" y="-22" width="48" height="22" rx="4" fill="#B8860B" fill-opacity="0.24" stroke="#B8860B" stroke-width="1.8"/>
    <text x="0" y="-7" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">60 kg</text>
    <!-- Normal N -->
    <line x1="0" y1="-22" x2="0" y2="-70" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u3q23)"/>
    <text x="10" y="-60" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">N = mg cos 25°</text>
    <!-- Friction f up slope -->
    <line x1="-24" y1="-8" x2="-85" y2="-8" stroke="#DC2626" stroke-width="2.2" marker-end="url(#ar-u3q23)"/>
    <text x="-55" y="-15" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">f = 48 N</text>
    <!-- mg sin 25 down slope -->
    <line x1="24" y1="-8" x2="88" y2="-8" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u3q23)"/>
    <text x="64" y="-15" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">mg sin 25°</text>
  </g>
  <line x1="290" y1="112" x2="290" y2="180" stroke="currentColor" stroke-width="2" marker-end="url(#ak-u3q23)"/>
  <text x="300" y="176" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">mg</text>
</svg>


8. **[AMUEEE 2023]** The velocity $v$ of a particle (under a force $F$) depends on its distance $x$ from the origin as $v(x) \propto \frac{1}{\sqrt{x}}$ (with $x > 0$). How does the magnitude of force $F$ on the particle depend on $x$?
   a) $F \propto \left(\frac{1}{x}\right)^{3/2}$
   b) $F \propto \left(\frac{1}{x}\right)^{2}$
   c) $F \propto \frac{1}{x}$
   d) $F \propto x$

9. **[Practice Question]** A force of $10\text{ N}$ acts on a body of mass $2\text{ kg}$ for $3\text{ s}$, initially at rest. The final momentum of the body is:
   a) $15\text{ kg}\cdot\text{m/s}$
   b) $30\text{ kg}\cdot\text{m/s}$
   c) $60\text{ kg}\cdot\text{m/s}$
   d) $6\text{ kg}\cdot\text{m/s}$

10. **[Practice Question]** A machine gun fires bullets of mass $40\text{ g}$ each at a speed of $1200\text{ m/s}$. The man holding it can exert a maximum force of $144\text{ N}$ on the gun. How many bullets can he fire per second at most?
    a) $1$
    b) $2$
    c) $3$
    d) $4$

11. **[Practice Question]** Two blocks of masses $2\text{ kg}$ and $4\text{ kg}$ are connected by a light string and pulled on a smooth horizontal floor by a force of $18\text{ N}$ applied to the $4\text{ kg}$ block. The tension in the string between them is:
    a) $6\text{ N}$
    b) $12\text{ N}$
    c) $18\text{ N}$
    d) $9\text{ N}$

12. **[Practice Question]** A block of mass $10\text{ kg}$ is placed on a rough horizontal table ($\mu_s = 0.5, \mu_k = 0.4$). A horizontal force of $60\text{ N}$ is applied to it. The acceleration of the block is ($g = 10\text{ m/s}^{2}$):
    a) $1\text{ m/s}^{2}$
    b) $2\text{ m/s}^{2}$
    c) $4\text{ m/s}^{2}$
    d) $6\text{ m/s}^{2}$

13. **[Practice Question]** A body of mass $m$ is placed on a rough horizontal surface with coefficient of friction $\mu$. The minimum force required to just pull the body (applied at an optimum angle) is:
    a) $\mu mg$
    b) $\frac{\mu mg}{\sqrt{1 + \mu^{2}}}$
    c) $\mu mg\sqrt{1 + \mu^{2}}$
    d) $mg$

14. **[Practice Question]** A monkey of mass $20\text{ kg}$ is holding a vertical rope. The rope will not break when a mass of $25\text{ kg}$ is suspended from it, but will break if the mass exceeds $25\text{ kg}$. What is the maximum acceleration with which the monkey can climb up along the rope? ($g = 10\text{ m/s}^{2}$)
    a) $2.5\text{ m/s}^{2}$
    b) $5\text{ m/s}^{2}$
    c) $10\text{ m/s}^{2}$
    d) $25\text{ m/s}^{2}$

15. **[Practice Question]** A block of mass $4\text{ kg}$ rests on a $30^{\circ}$ incline. If $\mu_s = 0.8$, the frictional force on the block is ($g = 10\text{ m/s}^{2}$):
    a) $20\text{ N}$
    b) $20\sqrt{3}\text{ N}$
    c) $16\sqrt{3}\text{ N}$
    d) $32\text{ N}$

16. **[Practice Question]** A $1000\text{ kg}$ car is moving at $30\text{ m/s}$ on a flat circular track of radius $150\text{ m}$. The minimum coefficient of friction required to prevent skidding is ($g = 10\text{ m/s}^{2}$):
    a) $0.3$
    b) $0.6$
    c) $0.9$
    d) $0.15$

17. **[Practice Question]** A force-time ($F$-$t$) graph of a particle is a triangle of base $4\text{ s}$ and peak height $10\text{ N}$. The change in momentum of the particle is:
    a) $10\text{ kg}\cdot\text{m/s}$
    b) $20\text{ kg}\cdot\text{m/s}$
    c) $40\text{ kg}\cdot\text{m/s}$
    d) $5\text{ kg}\cdot\text{m/s}$

18. **[Practice Question]** Two masses $m_1 = 5\text{ kg}$ and $m_2 = 10\text{ kg}$ are connected by a string over a smooth pulley. $m_1$ lies on a smooth horizontal table and $m_2$ hangs vertically. The acceleration of the system is ($g = 10\text{ m/s}^{2}$):
    a) $\frac{10}{3}\text{ m/s}^{2}$
    b) $\frac{20}{3}\text{ m/s}^{2}$
    c) $5\text{ m/s}^{2}$
    d) $10\text{ m/s}^{2}$

19. **[Practice Question]** A passenger in a moving train tosses a coin which falls behind him. This means the train is moving with:
    a) Uniform velocity
    b) Uniform acceleration
    c) Uniform retardation
    d) Circular motion

20. **[Practice Question]** A body of mass $5\text{ kg}$ is acted upon by two perpendicular forces $8\text{ N}$ and $6\text{ N}$. The magnitude of acceleration of the body is:
    a) $1\text{ m/s}^{2}$
    b) $2\text{ m/s}^{2}$
    c) $2.8\text{ m/s}^{2}$
    d) $10\text{ m/s}^{2}$

21. **[Practice Question]** A rocket of mass $5000\text{ kg}$ is set for vertical firing. The exhaust speed is $800\text{ m/s}$. To give an initial upward acceleration of $20\text{ m/s}^{2}$, the amount of gas ejected per second is ($g = 10\text{ m/s}^{2}$):
    a) $187.5\text{ kg/s}$
    b) $125\text{ kg/s}$
    c) $62.5\text{ kg/s}$
    d) $250\text{ kg/s}$

22. **[Practice Question]** If a ladder is resting against a smooth vertical wall and a rough horizontal floor, the friction force at the floor acts:
    a) Away from the wall
    b) Towards the wall
    c) Vertically upward
    d) Vertically downward

23. **[Practice Question]** A block of mass $m$ is pushed up a smooth incline of angle $\theta$ with a horizontal force $F$. The normal reaction on the block is:
    a) $mg\cos\theta + F\sin\theta$
    b) $mg\cos\theta - F\sin\theta$
    c) $mg\sin\theta + F\cos\theta$
    d) $mg\cos\theta$

24. **[Practice Question]** A string of length $L$ is fixed at one end and carries a mass $M$ at the other end. The string makes $\frac{2}{\pi}$ revolutions per second around the vertical axis through the fixed end (conical pendulum). The tension in the string is:
    a) $ML$
    b) $4ML$
    c) $16ML$
    d) $2ML$

25. **[Practice Question]** Lubrication reduces friction primarily because:
    a) It increases the mass of the object
    b) It converts sliding friction into fluid friction
    c) It increases the normal reaction
    d) It increases surface roughness

26. **[AMUEEE Pattern Practice]** Two blocks of masses $2\text{ kg}$ and $8\text{ kg}$ are in contact on a smooth horizontal floor. A horizontal force of $20\text{ N}$ pushes the $2\text{ kg}$ block toward the $8\text{ kg}$ block. The contact force between the blocks is:
    a) $4\text{ N}$
    b) $10\text{ N}$
    c) $16\text{ N}$
    d) $20\text{ N}$

27. **[AMUEEE Pattern Practice]** A block of mass $5\text{ kg}$ rests on a smooth wedge of inclination $30^{\circ}$. What horizontal acceleration $a$ must be given to the wedge so that the block stays stationary relative to the wedge?
    a) $g\sqrt{3}$
    b) $\frac{g}{\sqrt{3}}$
    c) $\frac{g}{2}$
    d) $g$

28. **[AMUEEE Pattern Practice]** Two blocks of masses $3\text{ kg}$ (upper) and $6\text{ kg}$ (lower) connected by a light vertical string are pulled upward by another string attached to the $3\text{ kg}$ block with acceleration $2\text{ m/s}^{2}$ (take $g = 10\text{ m/s}^{2}$). The tension in the upper pulling string is:
    a) $108\text{ N}$
    b) $90\text{ N}$
    c) $72\text{ N}$
    d) $36\text{ N}$

29. **[AMUEEE Pattern Practice]** The linear momentum of a $4\text{ kg}$ body varies with time as $p(t) = (3t^{2} + 4t)\text{ kg}\cdot\text{m/s}$. The net force acting on the body at $t = 2\text{ s}$ is:
    a) $10\text{ N}$
    b) $12\text{ N}$
    c) $20\text{ N}$
    d) $16\text{ N}$

30. **[AMUEEE Pattern Practice]** A block is projected up a rough $45^{\circ}$ incline with $\mu_k = 0.5$. The ratio of the magnitude of its retardation while moving up to its acceleration while sliding down is:
    a) $1 : 1$
    b) $2 : 1$
    c) $3 : 1$
    d) $3 : 2$

31. **[AMUEEE Pattern Practice]** A uniform chain of length $L$ lies on a rough horizontal table with coefficient of static friction $\mu$. The maximum fraction of its length that can hang vertically over the edge without slipping is:
    a) $\frac{1}{1 + \mu}$
    b) $\frac{\mu}{1 + \mu}$
    c) $\frac{\mu}{1 - \mu}$
    d) $\mu$

32. **[AMUEEE Pattern Practice]** A $50\text{ kg}$ man stands on a weighing machine inside a lift moving upward with a constant velocity of $5\text{ m/s}$ (take $g = 10\text{ m/s}^{2}$). The scale reading is:
    a) $500\text{ N}$
    b) $250\text{ N}$
    c) $750\text{ N}$
    d) $0\text{ N}$

33. **[AMUEEE Pattern Practice]** A $50\text{ g}$ bullet hits a wooden plank at $200\text{ m/s}$ and emerges at $100\text{ m/s}$ after $0.005\text{ s}$. The average retarding force exerted by the plank is:
    a) $500\text{ N}$
    b) $2000\text{ N}$
    c) $1500\text{ N}$
    d) $1000\text{ N}$

34. **[AMUEEE Pattern Practice]** A $2\text{ kg}$ block hangs from a spring balance inside a lift accelerating upward at $\frac{g}{2}$ (take $g = 10\text{ m/s}^{2}$). The reading of the spring balance is:
    a) $10\text{ N}$
    b) $30\text{ N}$
    c) $20\text{ N}$
    d) $40\text{ N}$

35. **[AMUEEE Pattern Practice]** A particle of mass $m$ moves in a horizontal circle of radius $r$ on a smooth table, tied to a string passing through a small central hole to a hanging mass $M$ in equilibrium. The speed $v$ of the orbiting mass $m$ is:
    a) $\sqrt{\frac{mgr}{M}}$
    b) $\sqrt{\frac{2Mgr}{m}}$
    c) $\sqrt{\frac{Mgr}{m}}$
    d) $\frac{Mgr}{m}$

36. **[AMUEEE Pattern Practice]** A block rests on the horizontal floor of a truck with $\mu_s = 0.4$ (take $g = 10\text{ m/s}^{2}$). The maximum forward acceleration of the truck before the block begins to slip is:
    a) $4\text{ m/s}^{2}$
    b) $2\text{ m/s}^{2}$
    c) $6\text{ m/s}^{2}$
    d) $10\text{ m/s}^{2}$

37. **[AMUEEE Pattern Practice]** A force $\vec{F} = (6\hat{i} - 8\hat{j} + 10\hat{k})\text{ N}$ produces an acceleration of $2\text{ m/s}^{2}$ in a body. The mass of the body is:
    a) $10\text{ kg}$
    b) $5\text{ kg}$
    c) $10\sqrt{2}\text{ kg}$
    d) $5\sqrt{2}\text{ kg}$

38. **[Practice Question]** A book lies at rest on a horizontal table. Its downward weight and the upward normal reaction from the table are NOT a Newton's third-law pair because:
    a) They are unequal in magnitude
    b) They act on the same body
    c) They are not collinear
    d) Gravity is not a contact force

39. **[Practice Question]** Which of the following is an example of a pseudo (fictitious) force?
    a) Gravitational pull of Earth
    b) Static friction on tyres
    c) Centrifugal force in a rotating frame
    d) Electrostatic attraction

40. **[Practice Question]** A body of mass $m$ moves in a horizontal circle of radius $R$ at constant speed $v$. The work done by the centripetal force in half a revolution is:
    a) Zero
    b) $\pi m v^{2}$
    c) $2 m v^{2}$
    d) $\frac{\pi m v^{2}}{2}$

---

### Answer Key (Unit-End Practice Set)
1. a
2. a
3. d
4. c
5. c
6. c
7. d
8. b
9. b
10. c
11. a
12. b
13. b
14. a
15. a
16. b
17. b
18. b
19. b
20. b
21. a
22. b
23. a
24. c
25. b
26. c
27. b
28. a
29. d
30. c
31. b
32. a
33. d
34. b
35. c
36. a
37. d
38. b
39. c
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **a:** Velocity for $0 < t < 2\text{ s}$ is slope $= \frac{3}{2} = 1.5\text{ m/s}$. Before $t = 0$, $v = 0$. Impulse at $t = 0$ is $\Delta p = m(v - 0) = 4 \times 1.5 = 6\text{ kg}\cdot\text{m/s}$.
2. **a:** In the car's frame, pseudo force $ma$ acts backward and $mg$ acts downward. Equilibrium gives $\tan\theta = \frac{ma}{mg} = \frac{a}{g} \implies \theta = \tan^{-1}\left(\frac{a}{g}\right)$.
3. **d:** Relative backward acceleration of box on truck: $a_{\text{rel}} = a_{\text{truck}} - \mu g = 2 - (0.1)(10) = 1\text{ m/s}^{2}$. Time to slide $8\text{ m}$: $8 = \frac{1}{2}(1)t^{2} \implies t = 4\text{ s}$. Distance travelled by truck in $4\text{ s}$: $s = \frac{1}{2}a_{\text{truck}} t^{2} = \frac{1}{2}(2)(16) = 16\text{ m}$.
4. **c:** Total mass on right $= 4\text{ kg}$, on left $= 2\text{ kg}$. Acceleration $a = \frac{(4 - 2)g}{4 + 2} = \frac{g}{3}$. For block C alone: $mg - T = ma \implies T = m(g - g/3) = \frac{2}{3}mg = \frac{2}{3}(2)(10) = 13.3\text{ N}$.
5. **c:** At max height, the tangent makes angle $\theta$ with horizontal where $\tan\theta = \mu \implies \cos\theta = \frac{1}{\sqrt{1 + \mu^{2}}}$. Height $h = r(1 - \cos\theta) = r\left[1 - \frac{1}{\sqrt{1 + \mu^{2}}}\right]$.
6. **c:** On $30^{\circ}$ smooth incline, $a_1 = g\sin 30^{\circ} = \frac{g}{2}$. On $45^{\circ}$ rough incline, $a_2 = g(\sin 45^{\circ} - \mu\cos 45^{\circ}) = \frac{g}{\sqrt{2}}(1 - \mu)$. Since $t_2 = n t_1$ for same distance $d$, $a_1 = n^{2} a_2 \implies \frac{g}{2} = n^{2}\frac{g}{\sqrt{2}}(1 - \mu) \implies 1 - \mu = \frac{1}{\sqrt{2}n^{2}} \implies \mu = 1 - \frac{1}{\sqrt{2}n^{2}}$.
7. **d:** Normal reaction $N = mg\cos 25^{\circ} = 60 \times 9.8 \times 0.906 \approx 533\text{ N}$. Coefficient $\mu_k = \frac{f_k}{N} = \frac{48}{533} \approx 0.09$.
8. **b:** Given $v = k x^{-1/2}$. Acceleration $a = v\frac{dv}{dx} = (k x^{-1/2})\left(-\frac{1}{2}k x^{-3/2}\right) = -\frac{k^{2}}{2} x^{-2}$. Hence $F = m|a| \propto \frac{1}{x^{2}}$.
9. **b:** Final momentum $=$ Impulse $= F \times t = 10 \times 3 = 30\text{ kg}\cdot\text{m/s}$.
10. **c:** Force $= n (mv) \implies 144 = n (0.04 \times 1200) \implies 144 = 48n \implies n = 3\text{ bullets/s}$.
11. **a:** $a = \frac{18}{2 + 4} = 3\text{ m/s}^{2}$. Tension pulls the $2\text{ kg}$ block: $T = 2 \times 3 = 6\text{ N}$.
12. **b:** $f_{s,\max} = 0.5 \times 100 = 50\text{ N}$. Since $60\text{ N} > 50\text{ N}$, the block slides, so kinetic friction acts: $f_k = 0.4 \times 100 = 40\text{ N}$. Acceleration $a = \frac{60 - 40}{10} = 2\text{ m/s}^{2}$.
13. **b:** Standard result: pulling at angle $\theta = \tan^{-1}(\mu)$ minimizes the force to $F_{\min} = \frac{\mu mg}{\sqrt{1 + \mu^{2}}}$.
14. **a:** Max tension $T_{\max} = 25g = 250\text{ N}$. For monkey climbing up: $T_{\max} = m(g + a_{\max}) \implies 250 = 20(10 + a_{\max}) \implies 12.5 = 10 + a_{\max} \implies a_{\max} = 2.5\text{ m/s}^{2}$.
15. **a:** $f_{\max} = \mu_s mg\cos 30^{\circ} = 0.8(40)\frac{\sqrt{3}}{2} \approx 27.7\text{ N}$. Driving force $mg\sin 30^{\circ} = 40(0.5) = 20\text{ N} < 27.7\text{ N}$. So block stays at rest and $f = 20\text{ N}$.
16. **b:** $\mu_{\min} = \frac{v^{2}}{rg} = \frac{30^{2}}{150 \times 10} = \frac{900}{1500} = 0.6$.
17. **b:** Change in momentum $=$ Area of $F$-$t$ triangle $= \frac{1}{2} \times 4 \times 10 = 20\text{ kg}\cdot\text{m/s}$.
18. **b:** Pulling force $= m_2 g = 100\text{ N}$. Total mass $= 5 + 10 = 15\text{ kg}$. Acceleration $a = \frac{100}{15} = \frac{20}{3}\text{ m/s}^{2}$.
19. **b:** When the coin is in the air, it keeps the train's old horizontal speed while the train accelerates forward, so the coin falls behind the passenger.
20. **b:** Net force $F = \sqrt{8^{2} + 6^{2}} = 10\text{ N}$. Acceleration $a = \frac{10}{5} = 2\text{ m/s}^{2}$.
21. **a:** Thrust $v_{\text{rel}}\frac{dm}{dt} = m(g + a) \implies 800\frac{dm}{dt} = 5000(10 + 20) = 150000 \implies \frac{dm}{dt} = 187.5\text{ kg/s}$.
22. **b:** The bottom of the ladder tends to slip outward (away from the wall), so static friction acts inward (**towards the wall**).
23. **a:** Resolving perpendicular to the incline: $N = mg\cos\theta + F\sin\theta$.
24. **c:** In a conical pendulum, $T\sin\theta = M\omega^{2}(L\sin\theta) \implies T = M\omega^{2} L$. Here $\omega = 2\pi f = 2\pi\left(\frac{2}{\pi}\right) = 4\text{ rad/s}$, so $T = M(4)^{2} L = 16ML$.
25. **b:** A lubricant forms a thin fluid film between solid surfaces, replacing high dry sliding friction with much lower fluid friction.
26. **c:** Common acceleration $a = \frac{20}{2 + 8} = 2\text{ m/s}^{2}$. Contact force pushes the $8\text{ kg}$ block: $N = 8 \times 2 = 16\text{ N}$.
27. **b:** In the wedge's frame, pseudo force $ma$ balances gravity down the slope: $ma\cos 30^{\circ} = mg\sin 30^{\circ} \implies a = g\tan 30^{\circ} = \frac{g}{\sqrt{3}}$.
28. **a:** Both blocks accelerate upward together: $T = (m_1 + m_2)(g + a) = (3 + 6)(10 + 2) = 108\text{ N}$.
29. **d:** $F = \frac{dp}{dt} = 6t + 4$. At $t = 2\text{ s}$, $F = 6(2) + 4 = 16\text{ N}$.
30. **c:** $\frac{a_{\text{up}}}{a_{\text{down}}} = \frac{\sin 45^{\circ} + \mu_k\cos 45^{\circ}}{\sin 45^{\circ} - \mu_k\cos 45^{\circ}} = \frac{1 + 0.5}{1 - 0.5} = 3 : 1$.
31. **b:** If hanging length is $x$, then hanging weight balances friction on the remaining $(L - x)$: $\frac{x}{L}Mg = \mu\frac{L - x}{L}Mg \implies x = \mu(L - x) \implies \frac{x}{L} = \frac{\mu}{1 + \mu}$.
32. **a:** Constant velocity means zero acceleration ($a = 0$), so $N = mg = 50 \times 10 = 500\text{ N}$.
33. **d:** $F_{\text{avg}} = \frac{m(u - v)}{\Delta t} = \frac{0.05(200 - 100)}{0.005} = \frac{5}{0.005} = 1000\text{ N}$.
34. **b:** $T = m\left(g + \frac{g}{2}\right) = \frac{3}{2}(2)(10) = 30\text{ N}$.
35. **c:** Tension $T = Mg$ provides centripetal force: $\frac{mv^{2}}{r} = Mg \implies v = \sqrt{\frac{Mgr}{m}}$.
36. **a:** Static friction provides forward acceleration: $a_{\max} = \mu_s g = 0.4 \times 10 = 4\text{ m/s}^{2}$.
37. **d:** $|\vec{F}| = \sqrt{36 + 64 + 100} = \sqrt{200} = 10\sqrt{2}\text{ N}$. Thus $m = \frac{|\vec{F}|}{a} = 5\sqrt{2}\text{ kg}$.
38. **b:** Action-reaction pairs always act on two **different** bodies. Weight and normal force both act on the book, so they balance each other by Newton's second law (equilibrium), not the third law.
39. **c:** Centrifugal force appears only when observing motion from a non-inertial (rotating) reference frame.
40. **a:** Centripetal force is always perpendicular to the instantaneous velocity (displacement), so $W = \int \vec{F}_c \cdot d\vec{r} = 0$.
