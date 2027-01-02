# Unit 4: Work, Energy and Power (Class 11 — Sequence 04 of 19)

## Complete List of AMUEEE Topics in Unit 4

- Topic 4.1: Scalar product of vectors. Work done by a constant force and a variable force; kinetic energy, work-energy theorem, power.
- Topic 4.2: Notion of potential energy, potential energy of a spring, conservative forces: conservation of mechanical energy (kinetic and potential energies); non-conservative forces.
- Topic 4.3: Elastic and inelastic collisions in one and two dimensions.

---

## Topic 4.1: Scalar Product of Vectors, Work Done by Constant & Variable Force, Kinetic Energy, Work-Energy Theorem, and Power

### Full Detailed Explanation

#### Everyday Intuition
Suppose you hold a heavy $20\text{ kg}$ suitcase on your head and stand still at a railway station for 30 minutes. Your muscles will ache, and you will feel exhausted—yet in Physics, you have done **zero work**! Why? Because Physics defines **Work** strictly as a force causing **displacement** in its own direction. If there is no displacement, or if the force is perpendicular to the displacement (like carrying a suitcase horizontally while gravity pulls straight down), the work done is zero.

#### Step-by-Step Concept Mechanism
1. **Scalar (Dot) Product of Two Vectors:**
   - Multiplying two vectors $\vec{A}$ and $\vec{B}$ to get a **scalar** (a single number):
$$\vec{A} \cdot \vec{B} = A B \cos\theta$$
   - In component form: if $\vec{A} = A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$ and $\vec{B} = B_x\hat{i} + B_y\hat{j} + B_z\hat{k}$, then:
$$\vec{A} \cdot \vec{B} = A_x B_x + A_y B_y + A_z B_z$$
   - **Perpendicularity test:** Two non-zero vectors are perpendicular ($\theta = 90^{\circ}$) if and only if $\vec{A} \cdot \vec{B} = 0$.
2. **Work Done by a Constant Force:**
   - $W = \vec{F} \cdot \vec{s} = F s \cos\theta$.
   - **Positive work** ($0^{\circ} \le \theta < 90^{\circ}$): Force helps motion (speed increases).
   - **Zero work** ($\theta = 90^{\circ}$ or $s = 0$): Centripetal force in circular motion, normal force on a flat floor.
   - **Negative work** ($90^{\circ} < \theta \le 180^{\circ}$): Force opposes motion (like kinetic friction or brakes).
3. **Work Done by a Variable Force:**
   - When force $F(x)$ changes with position $x$, we slice the path into tiny steps $dx$ and integrate:
$$W = \int_{x_1}^{x_2} F(x)\,dx$$
   - **Graphically:** The **Area under the Force-Displacement ($F$-$x$) graph** equals the **Work done**!
4. **Kinetic Energy ($K$) and Work-Energy Theorem:**
   - **Kinetic Energy** is the energy of motion: $K = \frac{1}{2} m v^{2} = \frac{p^{2}}{2m}$ (where $p = mv$ is linear momentum).
   - **Work-Energy Theorem:** The total work done by **ALL forces** (conservative, non-conservative, external, internal) acting on a body equals the **change in its kinetic energy**:
$$W_{\text{net}} = \Delta K = K_f - K_i = \frac{1}{2} m v^{2} - \frac{1}{2} m u^{2}$$
5. **Power ($P$):**
   - Power is the **rate of doing work**:
   - Average power: $P_{\text{avg}} = \frac{W}{t}$.
   - Instantaneous power: $P = \frac{dW}{dt} = \vec{F} \cdot \vec{v} = F v \cos\theta$.
   - Commercial/Engineering unit: $1\text{ Horsepower (HP)} = 746\text{ W}$.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 165" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="165" fill="#ffffff"/>
  <line x1="45" y1="135" x2="320" y2="135" stroke="#0f172a" stroke-width="2"/>
  <line x1="45" y1="135" x2="45" y2="20" stroke="#0f172a" stroke-width="2"/>
  <polygon points="45,135 105,50 225,50 285,135" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
  <line x1="105" y1="50" x2="105" y2="135" stroke="#64748b" stroke-dasharray="4"/>
  <line x1="225" y1="50" x2="225" y2="135" stroke="#64748b" stroke-dasharray="4"/>
  <text x="20" y="54" font-family="sans-serif" font-size="11" fill="#0f172a">F_0</text>
  <text x="15" y="25" font-family="sans-serif" font-size="11" fill="#0f172a">F(N)</text>
  <text x="322" y="139" font-family="sans-serif" font-size="11" fill="#0f172a">x(m)</text>
  <text x="102" y="150" font-family="sans-serif" font-size="11" fill="#0f172a">x1</text>
  <text x="222" y="150" font-family="sans-serif" font-size="11" fill="#0f172a">x2</text>
  <text x="282" y="150" font-family="sans-serif" font-size="11" fill="#0f172a">x3</text>
  <text x="165" y="98" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#166534" font-weight="bold">Work = Shaded Area</text>
</svg>

#### Formulas, Symbols & SI Units
- Work by constant force: $W = \vec{F} \cdot \vec{s} = F s \cos\theta$
- Work by variable force: $W = \int_{x_1}^{x_2} F_x\,dx + \int_{y_1}^{y_2} F_y\,dy$
- Kinetic energy & momentum relation: $K = \frac{1}{2}mv^{2} = \frac{p^{2}}{2m}$
- Work-energy theorem: $W_{\text{net}} = \frac{1}{2}mv^{2} - \frac{1}{2}mu^{2}$
- Power: $P = \frac{W}{t} = \vec{F} \cdot \vec{v}$
- $W$: Work done, SI unit is joule ($\text{J}$).
- $K$: Kinetic energy, SI unit is joule ($\text{J}$).
- $p$: Linear momentum, SI unit is $\text{kg}\cdot\text{m/s}$.
- $P$: Power, SI unit is watt ($\text{W} = \text{J/s}$).

#### Common Mistakes & Traps
- **Trap 1:** Using $p = \sqrt{2mK}$ incorrectly when percentage change in $p$ is $10\%$ or $20\%$. **Correction:** For a $10\%$ increase in $p$, $p' = 1.1p \implies K' = (1.1)^{2}K = 1.21K$, which is a **$21\%$** increase (NOT $20\%$!).
- **Trap 2:** Forgetting that in a **$F$-$x$ graph**, area **below** the x-axis is **negative work**.

#### AMUEEE Speed Shortcuts
- **Constant Power Machine Shortcut:** If a body starts from rest under constant power $P$:
$$v \propto t^{1/2} \quad \text{and} \quad s \propto t^{3/2}$$
- **Equal KE Momentum Ratio:** If two bodies of masses $m_1$ and $m_2$ have equal kinetic energy, $\frac{p_1}{p_2} = \sqrt{\frac{m_1}{m_2}}$.
- **Equal Momentum KE Ratio:** If they have equal momentum, $\frac{K_1}{K_2} = \frac{m_2}{m_1}$ (lighter body has MORE kinetic energy).

---

### Solved Examples (Topic 4.1)

#### Example 1 (Basic Foundation)
**Question:** A force $\vec{F} = (4\hat{i} + 3\hat{j})\text{ N}$ displaces a particle by $\vec{s} = (2\hat{i} - \hat{j})\text{ m}$. Find the work done.
**Solution:**
- Step 1: $W = \vec{F} \cdot \vec{s} = (4)(2) + (3)(-1) = 8 - 3 = 5\text{ J}$.

#### Example 2 (Application)
**Question:** A bullet of mass $20\text{ g}$ moving at $200\text{ m/s}$ penetrates $10\text{ cm}$ into a wooden block and stops. Find the average resistive force offered by the wood.
**Solution:**
- Step 1: By Work-Energy Theorem, $W = \Delta K \implies -F \cdot s = 0 - \frac{1}{2}mu^{2}$.
- Step 2: $F(0.1) = \frac{1}{2}(0.02)(200)^{2} = 400 \implies F = 4000\text{ N}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A pump lifts $200\text{ kg}$ of water per minute from a well $15\text{ m}$ deep and ejects it at $10\text{ m/s}$. Find the power of the pump ($g = 10\text{ m/s}^{2}$).
**Solution:**
- Step 1: Work done per minute $= mgh + \frac{1}{2}mv^{2} = (200)(10)(15) + \frac{1}{2}(200)(10)^{2} = 30000 + 10000 = 40000\text{ J}$.
- Step 2: Power $P = \frac{40000\text{ J}}{60\text{ s}} = 666.7\text{ W}$.

#### Example 4 (Application)
**Question:** A car of mass $1000\text{ kg}$ climbs a straight road inclined at $\sin\theta = \frac{1}{10}$ against a constant frictional resistance of $500\text{ N}$ (take $g = 10\text{ m/s}^{2}$). If its engine delivers a steady power of $20\text{ kW}$, find the maximum constant speed the car can maintain uphill.

**Solution:**
- Step 1: At constant speed, driving force equals total opposing force:
  $$F = mg\sin\theta + f = (1000)(10)(0.1) + 500 = 1000 + 500 = 1500\text{ N}$$
- Step 2: Using $P = Fv$:
  $$v_{\max} = \frac{P}{F} = \frac{20000}{1500} = \frac{40}{3}\text{ m/s} \approx 13.33\text{ m/s}$$
- **Answer:** $\frac{40}{3}\text{ m/s} \approx 13.33\text{ m/s}$ ($48\text{ km/h}$).

#### Example 5 (AMUEEE Entrance Level)
**Question:** A variable force $F(x) = (3x^{2} - 2x + 4)\text{ N}$ acts along the x-axis on a $2\text{ kg}$ particle. If the particle passes $x = 0$ with speed $2\text{ m/s}$, find its speed at $x = 2\text{ m}$ using the work-energy theorem.

**Solution:**
- Step 1: Compute work done from $x = 0$ to $x = 2\text{ m}$:
  $$W = \int_0^{2} (3x^{2} - 2x + 4)\,dx = \left[x^{3} - x^{2} + 4x\right]_0^{2} = 8 - 4 + 8 = 12\text{ J}$$
- Step 2: Initial kinetic energy $K_i = \frac{1}{2}(2)(2)^{2} = 4\text{ J}$.
- Step 3: Apply work-energy theorem:
  $$K_f = K_i + W = 4 + 12 = 16\text{ J} \implies \frac{1}{2}(2)v_f^{2} = 16 \implies v_f = 4\text{ m/s}$$
- **Answer:** $v_f = 4\text{ m/s}$.

---

### "Try These" Questions (Topic 4.1)
1. **[AMUEEE 2018]** The only force acting on a $2\text{ kg}$ body that is moving in the xy-plane has a magnitude of $5\text{ N}$. The body initially has a velocity of $4\text{ m/s}$ in the positive x-direction. Some time later, the body has a velocity of $6\text{ m/s}$ in the positive y-direction. The work done on the body by the $5\text{ N}$ force during this time is:
   a) $20\text{ J}$
   b) $40\text{ J}$
   c) $52\text{ J}$
   d) $72\text{ J}$

2. **[AMUEEE 2023]** The momentum of a body is increased by $10\%$. What will be the percentage change in kinetic energy?
   a) $11\%$
   b) $21\%$
   c) $31\%$
   d) $41\%$

3. **[AMUEEE 2024]** A body at rest is moved along a horizontal straight line by a machine delivering a constant power. The distance moved by the body in time $t$ is proportional to:
   a) $t^{3/2}$
   b) $t^{1/2}$
   c) $t^{1/4}$
   d) $t^{3/4}$

4. **[AMUEEE 2025]** A force $F$ acts on a particle such that its position $x$ changes as a trapezium: $F$ rises linearly from $0$ at $x=0$ to $3\text{ N}$ at $x=5\text{ m}$, stays constant at $3\text{ N}$ from $x=5\text{ m}$ to $x=15\text{ m}$, and drops linearly to $0$ at $x=20\text{ m}$. The work done as it moves from $x=0$ to $x=20\text{ m}$ is:
   a) $37.5\text{ J}$
   b) $15\text{ J}$
   c) $22.5\text{ J}$
   d) $45\text{ J}$

5. **[Practice Question]** The angle between $\vec{A} = \hat{i} + \hat{j}$ and $\vec{B} = \hat{i} - \hat{j}$ is:
   a) $0^{\circ}$
   b) $45^{\circ}$
   c) $90^{\circ}$
   d) $180^{\circ}$

6. **[Practice Question]** A body of mass $2\text{ kg}$ is moving with velocity $v = 3\text{ m/s}$ under a constant force of $4\text{ N}$ in the same direction. The instantaneous power delivered is:
   a) $6\text{ W}$
   b) $12\text{ W}$
   c) $24\text{ W}$
   d) $8\text{ W}$

7. **[Practice Question]** If the kinetic energy of a body becomes $4$ times its initial value, its linear momentum becomes:
   a) $2$ times
   b) $4$ times
   c) $8$ times
   d) $16$ times

8. **[AMUEEE 2016]** The kinetic energy of a particle of mass $m\text{ kg}$ is half of that of another particle of mass $m/2\text{ kg}$. If the speed of the heavier particle is increased by $3\text{ m/s}$, its kinetic energy becomes equal to the original kinetic energy of the lighter particle. The original speeds of the heavier and lighter particles are:
   a) $3\text{ m/s},\ 6\text{ m/s}$
   b) $2\text{ m/s},\ 4\text{ m/s}$
   c) $2\text{ m/s},\ 6\text{ m/s}$
   d) $4\text{ m/s},\ 8\text{ m/s}$

9. **[Practice Question]** If the vectors $\vec{A} = 2\hat{i} + 3\hat{j} - \hat{k}$ and $\vec{B} = 4\hat{i} - 2\hat{j} + \lambda\hat{k}$ are perpendicular to each other, the value of $\lambda$ is:
   a) $-2$
   b) $2$
   c) $4$
   d) $6$

10. **[Practice Question]** A force $\vec{F} = (5\hat{i} + 3\hat{j})\text{ N}$ acts on a body moving with instantaneous velocity $\vec{v} = (2\hat{i} - \hat{j})\text{ m/s}$. The instantaneous power delivered by the force is:
   a) $13\text{ W}$
   b) $10\text{ W}$
   c) $7\text{ W}$
   d) $3\text{ W}$

11. **[Practice Question]** A $2\text{ kg}$ body falls freely from rest under gravity (take $g = 10\text{ m/s}^{2}$). The instantaneous power delivered by gravity at $t = 3\text{ s}$ is:
   a) $200\text{ W}$
   b) $300\text{ W}$
   c) $400\text{ W}$
   d) $600\text{ W}$

12. **[Practice Question]** Work done by a constant force $\vec{F}$ during displacement $\vec{s}$ is negative when the angle $\theta$ between $\vec{F}$ and $\vec{s}$ satisfies:
   a) $90^{\circ} < \theta \le 180^{\circ}$
   b) $0^{\circ} \le \theta < 90^{\circ}$
   c) $\theta = 90^{\circ}$
   d) $\theta = 0^{\circ}$

13. **[Practice Question]** According to the work-energy theorem, the net work done on a particle by all forces (conservative and non-conservative) equals the change in its:
   a) Potential energy
   b) Linear momentum
   c) Kinetic energy
   d) Power

14. **[Practice Question]** A light body and a heavy body have the same kinetic energy. Which one has the greater magnitude of linear momentum?
   a) The light body
   b) The heavy body
   c) Both have equal momentum
   d) Depends on the direction

15. **[Practice Question]** One horsepower ($1\text{ HP}$) in the SI unit of power equals:
   a) $1000\text{ W}$
   b) $550\text{ W}$
   c) $3600\text{ W}$
   d) $746\text{ W}$

#### Answer Key (Topic 4.1)
1. a
2. b
3. a
4. d
5. c
6. b
7. a
8. a
9. b
10. c
11. d
12. a
13. c
14. b
15. d

#### Step-by-Step Solutions (Topic 4.1)
1. **a:** By Work-Energy Theorem, $W = \Delta K = \frac{1}{2}m(v_f^{2} - v_i^{2}) = \frac{1}{2}(2)(6^{2} - 4^{2}) = 36 - 16 = 20\text{ J}$. (Note: the $5\text{ N}$ value is extra data!)
2. **b:** $p' = 1.1 p \implies K' = \frac{p'^{2}}{2m} = 1.21 K$. Percentage increase $= (1.21 - 1) \times 100\% = 21\%$.
3. **a:** Constant power $P = Fv = m v \frac{dv}{dt} \implies v^{2} = \frac{2Pt}{m} \implies v \propto t^{1/2}$. Integrating, $s = \int v\,dt \propto t^{3/2}$.
4. **d:** Work $=$ Area of trapezium $= \frac{1}{2}(\text{sum of parallel sides}) \times \text{height} = \frac{1}{2}(20 + 10) \times 3 = 45\text{ J}$.
5. **c:** $\vec{A} \cdot \vec{B} = (1)(1) + (1)(-1) = 0 \implies \theta = 90^{\circ}$.
6. **b:** $P = F v = 4 \times 3 = 12\text{ W}$.
7. **a:** $p = \sqrt{2mK} \implies p \propto \sqrt{K}$. When $K$ becomes $4K$, $p$ becomes $\sqrt{4}p = 2p$.
8. **a:** From $\frac{1}{2}mv_1^{2} = \frac{1}{2}\left[\frac{1}{2}\left(\frac{m}{2}\right)v_2^{2}\right]$, we get $v_2 = 2v_1$. Note on the AMUEEE 2016 official paper: its printed key gives **a)** ($3\text{ m/s}, 6\text{ m/s}$) from solving $(v_1 + 3)^{2} = 4v_1^{2} \implies v_1 = 3\text{ m/s}, v_2 = 6\text{ m/s}$. Strictly algebraically, $\frac{1}{2}m(v_1 + 3)^{2} = \frac{1}{4}mv_2^{2} = mv_1^{2}$ yields $(v_1 + 3)^{2} = 2v_1^{2} \implies v_1 = 3(\sqrt{2} + 1) \approx 7.24\text{ m/s}$ (due to a factor-of-$2$ misprint in the 2016 exam solution).
9. **b:** $\vec{A} \cdot \vec{B} = 0 \implies 2(4) + 3(-2) + (-1)\lambda = 0 \implies 8 - 6 - \lambda = 0 \implies \lambda = 2$.
10. **c:** $P = \vec{F} \cdot \vec{v} = (5)(2) + (3)(-1) = 10 - 3 = 7\text{ W}$.
11. **d:** At $t = 3\text{ s}$, $v = gt = 30\text{ m/s}$. Thus $P = mgv = 2(10)(30) = 600\text{ W}$.
12. **a:** $W = Fs\cos\theta < 0$ whenever $\cos\theta < 0$, i.e. obtuse or straight angles ($90^{\circ} < \theta \le 180^{\circ}$).
13. **c:** $W_{\text{net}} = \Delta K = \frac{1}{2}mv_f^{2} - \frac{1}{2}mv_i^{2}$.
14. **b:** Since $p = \sqrt{2mK}$, for equal $K$ we have $p \propto \sqrt{m}$, so the heavy body has larger momentum.
15. **d:** By standard mechanical definition, $1\text{ HP} = 746\text{ W}$.

---

## Topic 4.2: Potential Energy, Potential Energy of a Spring, Conservative & Non-Conservative Forces, Conservation of Mechanical Energy

### Full Detailed Explanation

#### Everyday Intuition
When you compress the spring inside a ballpoint pen, you do work against the spring, and that work gets stored inside the spring like money in a savings account. The moment you release the button, the spring gives all that stored energy back as kinetic energy! This stored energy due to position or shape is **Potential Energy**. Forces that let you get 100% of your energy back (like gravity and springs) are **Conservative Forces**. Forces that waste energy as heat (like friction and air drag) are **Non-Conservative Forces**.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Spring Potential Energy Curve (U = ½kx²) &amp;amp; Mechanical Energy Conservation" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u4t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u4t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u4t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u4t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u4t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="227" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Spring Potential Energy Curve (U = ½kx²) &amp;amp; Mechanical Energy Conservation</text>
  <line x1="90" y1="185" x2="555" y2="185" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u4t2)"/>
  <line x1="320" y1="196" x2="320" y2="48" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u4t2)"/>
  <text x="562" y="189" font-family="system-ui,sans-serif" font-size="11" fill="currentColor">x</text>
  <text x="330" y="55" font-family="system-ui,sans-serif" font-size="11" fill="currentColor">Energy</text>
  <path d="M 155 62 Q 320 308 485 62" fill="none" stroke="#2563EB" stroke-width="2.8"/>
  <line x1="165" y1="88" x2="475" y2="88" stroke="#DC2626" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="482" y="92" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">Total E = K + U</text>
  <line x1="250" y1="88" x2="250" y2="152" stroke="#0F9D58" stroke-width="2" marker-end="url(#ae-u4t2)" marker-start="url(#ae-u4t2)"/>
  <text x="242" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#0F9D58">K</text>
  <line x1="250" y1="152" x2="250" y2="185" stroke="#B8860B" stroke-width="2" marker-end="url(#ag-u4t2)" marker-start="url(#ag-u4t2)"/>
  <text x="242" y="172" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#B8860B">U</text>
  <text x="172" y="201" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">−xₘ</text>
  <text x="320" y="208" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">0 (max K)</text>
  <text x="468" y="201" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">+xₘ</text>
  <text x="320" y="224" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">U = ½kx² · F = −dU/dx = −kx · Conservative forces preserve E = K + U</text>
</svg>

1. **Conservative vs. Non-Conservative Forces:**
   - **Conservative Force** (gravity, spring force, electrostatic force):
     - Work done depends **ONLY on initial and final positions**, NOT on the path taken.
     - Work done around any **closed loop is zero** ($\oint \vec{F} \cdot d\vec{r} = 0$).
     - Potential energy $U$ is defined ONLY for conservative forces:
$$dU = -F\,dx \implies F = -\frac{dU}{dx}$$
   - **Non-Conservative Force** (friction, viscous drag):
     - Work done depends on the path length.
     - Work done around a closed loop is NOT zero.
2. **Types of Potential Energy:**
   - **Gravitational Potential Energy (near Earth):** $U = mgh$.
   - **Elastic Potential Energy of a Spring:** For a spring of force constant $k$ stretched or compressed by $x$:
$$U = \frac{1}{2} k x^{2}$$
3. **Equilibrium from Potential Energy ($U$-$x$ graph):**
   - Equilibrium occurs where $F = -\frac{dU}{dx} = 0$.
   - **Stable equilibrium:** $U$ is minimum ($\frac{d^{2}U}{dx^{2}} > 0$).
   - **Unstable equilibrium:** $U$ is maximum ($\frac{d^{2}U}{dx^{2}} < 0$).
   - **Neutral equilibrium:** $U$ is constant ($\frac{d^{2}U}{dx^{2}} = 0$).
4. **Conservation of Mechanical Energy:**
   - If only conservative forces do work, total mechanical energy $E = K + U$ remains constant:
$$K_i + U_i = K_f + U_f$$
5. **Motion in a Vertical Circle (AMUEEE Classic):**
   - To just complete a vertical circle of radius $R$ tied to a string:
     - Minimum speed at **lowest point**: $v_L = \sqrt{5gR}$ (Tension $T_L = 6mg$).
     - Minimum speed at **horizontal (mid) point**: $v_M = \sqrt{3gR}$ (Tension $T_M = 3mg$).
     - Minimum speed at **highest point**: $v_H = \sqrt{gR}$ (Tension $T_H = 0$).

#### Formulas, Symbols & SI Units
- Force from potential energy: $F = -\frac{dU}{dx}$
- Spring potential energy: $U = \frac{1}{2} k x^{2}$
- Mechanical energy conservation: $\frac{1}{2}mv_1^{2} + U_1 = \frac{1}{2}mv_2^{2} + U_2$
- Vertical circle minimum speeds: $v_{\text{bottom}} = \sqrt{5gR}$, $v_{\text{top}} = \sqrt{gR}$
- $U$: Potential energy, SI unit is joule ($\text{J}$).
- $k$: Spring constant (force constant), SI unit is $\text{N/m}$.
- $x$: Extension or compression of spring, SI unit is metre ($\text{m}$).

#### Common Mistakes & Traps
- **Trap 1:** Forgetting the **minus sign** in $\Delta U = -W_{\text{conservative}}$! If a conservative force does **positive** work, potential energy **decreases** ($\Delta U < 0$).
- **Trap 2:** Assuming $U$ of a spring stretched from $x_1$ to $x_2$ is $\frac{1}{2}k(x_2 - x_1)^{2}$. **Correction:** It is $\frac{1}{2}k(x_2^{2} - x_1^{2})$!

#### AMUEEE Speed Shortcuts
- **Spring Stretch Ratio:** Since $U \propto x^{2}$, if stretching by $x_1$ stores energy $U$, stretching by $n x_1$ stores **$n^{2} U$**!
- **Vertical Circle Tension Difference:** At any speed, the difference between tension at the bottom and tension at the top is ALWAYS:
$$T_{\text{bottom}} - T_{\text{top}} = 6mg$$

---

### Solved Examples (Topic 4.2)

#### Example 1 (Basic Foundation)
**Question:** A spring of force constant $200\text{ N/m}$ is compressed by $5\text{ cm}$. Find the elastic potential energy stored in it.
**Solution:**
- Step 1: $x = 5\text{ cm} = 0.05\text{ m}$.
- Step 2: $U = \frac{1}{2} k x^{2} = \frac{1}{2}(200)(0.05)^{2} = 100 \times 0.0025 = 0.25\text{ J}$.

#### Example 2 (Application)
**Question:** The potential energy of a particle is $U(x) = \frac{a}{x^{2}} - \frac{b}{x}$. Find the equilibrium position.
**Solution:**
- Step 1: At equilibrium, $F = -\frac{dU}{dx} = 0$.
- Step 2: $\frac{dU}{dx} = -\frac{2a}{x^{3}} + \frac{b}{x^{2}} = 0 \implies \frac{2a}{x^{3}} = \frac{b}{x^{2}} \implies x = \frac{2a}{b}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A $1\text{ kg}$ block is dropped from a height of $0.4\text{ m}$ onto a vertical spring of constant $k = 1000\text{ N/m}$. Find the maximum compression of the spring ($g = 10\text{ m/s}^{2}$).
**Solution:**
- Step 1: Loss in gravitational PE $=$ Gain in spring PE: $mg(h + x) = \frac{1}{2} k x^{2}$.
- Step 2: $10(0.4 + x) = 500 x^{2} \implies 50 x^{2} - x - 0.4 = 0 \implies x \approx 0.1\text{ m} = 10\text{ cm}$.

#### Example 4 (Application)
**Question:** A horizontal spring gun of force constant $k = 400\text{ N/m}$ is compressed by $10\text{ cm}$ and fires a $100\text{ g}$ ball horizontally from the edge of a table $1.25\text{ m}$ above the floor (take $g = 10\text{ m/s}^{2}$). Find the horizontal distance covered by the ball before striking the floor.

**Solution:**
- Step 1: Elastic PE converts completely into kinetic energy:
  $$\frac{1}{2}kx^{2} = \frac{1}{2}mv^{2} \implies \frac{1}{2}(400)(0.1)^{2} = \frac{1}{2}(0.1)v^{2} \implies v^{2} = 40 \implies v = 2\sqrt{10}\text{ m/s}$$
- Step 2: Time to fall $h = 1.25\text{ m}$:
  $$1.25 = \frac{1}{2}(10)t^{2} \implies t^{2} = 0.25 \implies t = 0.5\text{ s}$$
- Step 3: Horizontal distance $R = v t = 2\sqrt{10} \times 0.5 = \sqrt{10}\text{ m} \approx 3.16\text{ m}$.
- **Answer:** $\sqrt{10}\text{ m} \approx 3.16\text{ m}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A small bob of mass $m$ tied to a light string of length $L$ is projected horizontally from the lowest point with speed $u = \sqrt{3gL}$. Find the angle $\theta$ from the downward vertical and the height above the lowest point at which the string goes slack.

**Solution:**
- Step 1: At height $h = L(1 + \sin\phi)$, where $\phi$ is the angle above the horizontal ($\theta = 90^{\circ} + \phi$), string slackness sets $T = 0$:
  $$\frac{mv^{2}}{L} = mg\sin\phi \implies v^{2} = gL\sin\phi$$
- Step 2: Apply conservation of mechanical energy from the bottom ($u^{2} = 3gL$):
  $$\frac{1}{2}m(3gL) = mgL(1 + \sin\phi) + \frac{1}{2}mgL\sin\phi$$
- Step 3: Simplify:
  $$\frac{3}{2} = 1 + \frac{3}{2}\sin\phi \implies \sin\phi = \frac{1}{3}$$
- Step 4: Height $h = L\left(1 + \frac{1}{3}\right) = \frac{4L}{3}$, and angle from downward vertical $\theta = \cos^{-1}\left(-\frac{1}{3}\right)$.
- **Answer:** $h = \frac{4L}{3}$ and $\theta = \cos^{-1}\left(-\frac{1}{3}\right)$.

---

### "Try These" Questions (Topic 4.2)
1. **[AMUEEE 2018]** Three graphs show a conservative force $F$ along $+x$ from $0$ to $X_1$: (i) $F$ drops linearly from $+F_1$ to $0$; (ii) $F$ stays constant at $+F_1$; (iii) $F$ rises linearly from $-F_1$ to $0$. Rank the situations according to the change in potential energy $\Delta U$, from least (most negative) to greatest (most positive):
   a) (i), (ii), (iii)
   b) (i), (iii), (ii)
   c) (iii), (ii), (i)
   d) (ii), (i), (iii)

2. **[AMUEEE 2022]** When a long spring is stretched by $2\text{ cm}$, its potential energy is $U$. If the spring is stretched by $10\text{ cm}$, the potential energy stored in it will be:
   a) $U/5$
   b) $5U$
   c) $10U$
   d) $25U$

3. **[AMUEEE 2024]** The potential energy ($U$) of a diatomic molecule is a function dependent on $r$ (interatomic distance) as $U = \frac{\alpha}{r^{10}} - \frac{\beta}{r^{5}} - 3$, where $\alpha$ and $\beta$ are positive constants. What is the equilibrium distance between two atoms?
   a) $\left(\frac{2\alpha}{\beta}\right)^{1/2}$
   b) $\left(\frac{2\alpha}{\beta}\right)^{1/3}$
   c) $\left(\frac{2\alpha}{\beta}\right)^{1/4}$
   d) $\left(\frac{2\alpha}{\beta}\right)^{1/5}$

4. **[AMUEEE 2024]** A small bob tied at one end of a thin string of length $1\text{ m}$ is describing a vertical circle so that the maximum and minimum tensions in the string are in the ratio $5 : 1$. The velocity of the bob at the highest position in $\text{m/s}$ is (Take $g = 10\text{ m/s}^{2}$):
   a) $2\text{ m/s}$
   b) $6\text{ m/s}$
   c) $5\text{ m/s}$
   d) $7\text{ m/s}$

5. **[Practice Question]** Which of the following is a non-conservative force?
   a) Gravitational force
   b) Electrostatic force
   c) Spring force
   d) Frictional force

6. **[Practice Question]** A particle is in stable equilibrium when its potential energy is:
   a) Maximum
   b) Minimum
   c) Zero
   d) Infinite

7. **[Practice Question]** A ball of mass $m$ is tied to a string of length $L$ and whirled in a vertical circle. The minimum speed at the lowest point to just complete the circle is:
   a) $\sqrt{gL}$
   b) $\sqrt{2gL}$
   c) $\sqrt{3gL}$
   d) $\sqrt{5gL}$

8. **[AMUEEE 2025]** The particle shown in the figure below is just able to complete the vertical circular motion. What is the ratio of kinetic energy at A to the kinetic energy at B?
   a) $3 : 2$
   b) $4 : 3$
   c) $3 : 1$
   d) $2 : 1$

<svg viewBox="0 0 260 220" width="260" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vertical circle with points A and B at 60 degrees from the vertical diameter">
  <rect x="0" y="0" width="260" height="220" fill="#F8FAFC" rx="8"/>
  <circle cx="130" cy="110" r="80" fill="none" stroke="#1E293B" stroke-width="2.2"/>
  <!-- vertical and horizontal diameters -->
  <line x1="130" y1="30" x2="130" y2="190" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="50" y1="110" x2="210" y2="110" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>
  <!-- radii to B (60 deg from +y) and A (60 deg from -y) -->
  <!-- B = (130 + 80*sin60, 110 - 80*cos60) = (199.3, 70) -->
  <!-- A = (130 + 80*sin60, 110 + 80*cos60) = (199.3, 150) -->
  <line x1="130" y1="110" x2="199.3" y2="70" stroke="#2563EB" stroke-width="2"/>
  <line x1="130" y1="110" x2="199.3" y2="150" stroke="#DC2626" stroke-width="2"/>
  <circle cx="130" cy="110" r="3" fill="#0F172A"/>
  <circle cx="199.3" cy="70" r="5" fill="#2563EB"/>
  <circle cx="199.3" cy="150" r="5" fill="#DC2626"/>
  <text x="212" y="68" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#1D4ED8">B</text>
  <text x="212" y="158" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#B91C1C">A</text>
  <!-- angle arcs -->
  <path d="M 130,86 A 24,24 0 0 1 150.8,98" fill="none" stroke="#2563EB" stroke-width="1.3"/>
  <text x="148" y="81" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#1D4ED8">60°</text>
  <path d="M 130,134 A 24,24 0 0 0 150.8,122" fill="none" stroke="#DC2626" stroke-width="1.3"/>
  <text x="148" y="148" font-family="system-ui,sans-serif" font-size="11" font-weight="600" fill="#B91C1C">60°</text>
  <text x="130" y="20" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#475569">Top (v² = gR)</text>
  <text x="130" y="209" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#475569">Bottom (v² = 5gR)</text>
</svg>

9. **[Practice Question]** A $2\text{ kg}$ block slides from rest down a smooth track from height $5\text{ m}$ onto a rough horizontal surface with $\mu_k = 0.25$ (take $g = 10\text{ m/s}^{2}$). How far does it travel on the rough surface before stopping?
   a) $10\text{ m}$
   b) $15\text{ m}$
   c) $20\text{ m}$
   d) $25\text{ m}$

10. **[Practice Question]** The potential energy of a particle moving along the x-axis is $U(x) = 3x^{2} - 6x$ (in joules). Its equilibrium position is at:
   a) $x = 1\text{ m}$ (stable)
   b) $x = 1\text{ m}$ (unstable)
   c) $x = -1\text{ m}$ (stable)
   d) $x = 2\text{ m}$ (unstable)

11. **[Practice Question]** A spring requires work $U$ to be stretched by an amount $x$ from its natural length. The additional work required to stretch it from $x$ to $2x$ is:
   a) $U$
   b) $2U$
   c) $4U$
   d) $3U$

12. **[Practice Question]** A bob of mass $m$ tied to a light string just completes a vertical circle. The tension in the string at the lowest point is:
   a) $5mg$
   b) $6mg$
   c) $4mg$
   d) $3mg$

13. **[Practice Question]** The potential energy of a particle in a central field is $U(r) = \frac{k}{r^{2}}$. The corresponding conservative force $F(r)$ is:
   a) $-\frac{2k}{r^{3}}$
   b) $\frac{k}{r^{3}}$
   c) $+\frac{2k}{r^{3}}$
   d) $-\frac{k}{r}$

14. **[Practice Question]** A small bob is attached to a **light rigid rod** of length $L$. The minimum speed at the lowest point needed to just complete a full vertical circle is:
   a) $2\sqrt{gL}$
   b) $\sqrt{5gL}$
   c) $\sqrt{3gL}$
   d) $\sqrt{2gL}$

15. **[Practice Question]** If a uniform helical spring of force constant $k$ is cut into two equal halves, the force constant of each half becomes:
   a) $\frac{k}{2}$
   b) $k$
   c) $4k$
   d) $2k$

#### Answer Key (Topic 4.2)
1. d
2. d
3. d
4. c
5. d
6. b
7. d
8. d
9. c
10. a
11. d
12. b
13. c
14. a
15. d

#### Step-by-Step Solutions (Topic 4.2)
1. **d:** $\Delta U = -W = -\text{Area under } F\text{-}x\text{ graph}$. Area(ii) $= +F_1 X_1 \implies \Delta U_2 = -F_1 X_1$. Area(i) $= +\frac{1}{2}F_1 X_1 \implies \Delta U_1 = -\frac{1}{2}F_1 X_1$. Area(iii) $= -\frac{1}{2}F_1 X_1 \implies \Delta U_3 = +\frac{1}{2}F_1 X_1$. Thus $\Delta U_2 < \Delta U_1 < \Delta U_3$, i.e., **(ii), (i), (iii)**.
2. **d:** $U \propto x^{2}$. Stretch increases by a factor of $\frac{10}{2} = 5$. Thus $U' = 5^{2} U = 25U$.
3. **d:** At equilibrium, $\frac{dU}{dr} = 0 \implies -\frac{10\alpha}{r^{11}} + \frac{5\beta}{r^{6}} = 0 \implies \frac{10\alpha}{r^{11}} = \frac{5\beta}{r^{6}} \implies r^{5} = \frac{2\alpha}{\beta} \implies r = \left(\frac{2\alpha}{\beta}\right)^{1/5}$.
4. **c:** Let $v_T$ be speed at top and $v_B$ at bottom. By energy conservation, $v_B^{2} = v_T^{2} + 4gL$. $T_{\max} = \frac{mv_B^{2}}{L} + mg = m\left(\frac{v_T^{2}}{L} + 5g\right)$ and $T_{\min} = m\left(\frac{v_T^{2}}{L} - g\right)$. Given $\frac{T_{\max}}{T_{\min}} = 5 \implies \frac{v_T^{2}/L + 5g}{v_T^{2}/L - g} = 5 \implies \frac{4v_T^{2}}{L} = 10g \implies v_T^{2} = 2.5 g L = 2.5(10)(1) = 25 \implies v_T = 5\text{ m/s}$.
5. **d:** Frictional force is path-dependent and dissipates mechanical energy as heat, so it is non-conservative.
6. **b:** Stable equilibrium corresponds to a local minimum of potential energy.
7. **d:** Standard vertical circular motion result: $v_{\min,\text{bottom}} = \sqrt{5gL}$.
8. **d:** To just complete the vertical circle, at the top $v_{\text{top}}^{2} = gR \implies K_{\text{top}} = \frac{1}{2}mgR$. Point B lies $R - R\cos 60^{\circ} = \frac{R}{2}$ below the top, so $K_B = \frac{1}{2}mgR + mg\left(\frac{R}{2}\right) = mgR$. Point A lies $R + R\cos 60^{\circ} = \frac{3R}{2}$ below the top, so $K_A = \frac{1}{2}mgR + mg\left(\frac{3R}{2}\right) = 2mgR$. Therefore $K_A : K_B = 2 : 1$.
9. **c:** Initial gravitational PE is dissipated by friction: $mgh = \mu_k mg d \implies d = \frac{h}{\mu_k} = \frac{5}{0.25} = 20\text{ m}$.
10. **a:** $F = -\frac{dU}{dx} = -(6x - 6) = 0 \implies x = 1\text{ m}$. Since $\frac{d^{2}U}{dx^{2}} = 6 > 0$, it is a stable equilibrium.
11. **d:** $U = \frac{1}{2}kx^{2}$. At stretch $2x$, total energy is $\frac{1}{2}k(2x)^{2} = 4U$, so additional work $= 4U - U = 3U$.
12. **b:** At the lowest point, $v^{2} = 5gL$, so $T_{\text{bot}} = mg + \frac{mv^{2}}{L} = mg + 5mg = 6mg$.
13. **c:** $F(r) = -\frac{dU}{dr} = -\left(-\frac{2k}{r^{3}}\right) = +\frac{2k}{r^{3}}$ (repulsive for $k > 0$).
14. **a:** A rigid rod can provide compression at the top, so $v_{\text{top}} = 0$ suffices. By energy conservation, $\frac{1}{2}mu^{2} = mg(2L) \implies u = \sqrt{4gL} = 2\sqrt{gL}$.
15. **d:** Since $k \propto \frac{1}{L}$, halving the length doubles the spring constant to $2k$.

---

## Topic 4.3: Elastic and Inelastic Collisions in One and Two Dimensions

### Full Detailed Explanation

#### Everyday Intuition
Compare two collisions: (1) Two glass marbles clacking together on a smooth floor—they bounce cleanly off each other with almost no energy lost (**Elastic Collision**). (2) A lump of wet mud hitting a wall and sticking to it—they move together (or stop) and kinetic energy is lost as heat and deformation (**Completely Inelastic Collision**). In **EVERY** collision (elastic or inelastic), **linear momentum is ALWAYS conserved**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="1D Elastic vs Perfectly Inelastic Collisions (e = 1, 0 &amp;lt; e &amp;lt; 1, e = 0)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u4t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u4t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u4t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u4t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u4t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">1D Elastic vs Perfectly Inelastic Collisions (e = 1, 0 &amp;lt; e &amp;lt; 1, e = 0)</text>
  <text x="165" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Before Collision</text>
  <circle cx="95" cy="96" r="20" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.8"/>
  <text x="95" y="100" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">m₁</text>
  <line x1="116" y1="96" x2="162" y2="96" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u4t3)"/>
  <text x="139" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">u₁</text>
  <circle cx="220" cy="96" r="20" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.8"/>
  <text x="220" y="100" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">m₂</text>
  <line x1="241" y1="96" x2="275" y2="96" stroke="#B8860B" stroke-width="2.2" marker-end="url(#ag-u4t3)"/>
  <text x="258" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">u₂</text>
  <line x1="315" y1="44" x2="315" y2="145" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <text x="480" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">After (e = 0: Stuck Together)</text>
  <circle cx="436" cy="96" r="19" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.8"/>
  <text x="436" y="100" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">m₁</text>
  <circle cx="472" cy="96" r="19" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.8"/>
  <text x="472" y="100" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">m₂</text>
  <line x1="493" y1="96" x2="545" y2="96" stroke="#DC2626" stroke-width="2.3" marker-end="url(#ar-u4t3)"/>
  <text x="520" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">v_common</text>
  <rect x="48" y="144" width="544" height="62" rx="8" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="320" y="166" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Coefficient of Restitution:  e = (v₂ − v₁) / (u₁ − u₂)</text>
  <text x="320" y="186" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">Elastic (e = 1): p &amp; KE conserved · Equal masses swap v   |   Inelastic (e = 0): max KE loss = ½·μ·(u₁−u₂)²</text>
</svg>

1. **Coefficient of Restitution ($e$):**
   Measures how "bouncy" a collision is:
$$e = \frac{\text{Velocity of separation}}{\text{Velocity of approach}} = \frac{v_2 - v_1}{u_1 - u_2}$$
   - **Elastic collision:** $e = 1$ (Both momentum AND kinetic energy are conserved).
   - **Inelastic collision:** $0 < e < 1$ (Momentum conserved, KE lost).
   - **Perfectly inelastic collision:** $e = 0$ (Bodies stick together after collision; maximum KE lost).
2. **1D Elastic Head-On Collision Formulas:**
   For two bodies of masses $m_1, m_2$ with initial velocities $u_1, u_2$:
$$v_1 = \left(\frac{m_1 - m_2}{m_1 + m_2}\right) u_1 + \left(\frac{2 m_2}{m_1 + m_2}\right) u_2$$
$$v_2 = \left(\frac{2 m_1}{m_1 + m_2}\right) u_1 + \left(\frac{m_2 - m_1}{m_1 + m_2}\right) u_2$$
   - **Special Case 1 (Equal masses, $m_1 = m_2$):** They simply **exchange their velocities** ($v_1 = u_2$, $v_2 = u_1$)!
   - **Special Case 2 (Target at rest, $u_2 = 0$):** $v_1 = \left(\frac{m_1 - m_2}{m_1 + m_2}\right) u_1$.
3. **Bouncing Ball on a Fixed Floor:**
   If a ball is dropped from height $h$ onto a floor with coefficient of restitution $e$:
   - Speed after $n^{\text{th}}$ rebound: $v_n = e^{n} v_0$.
   - Height after $n^{\text{th}}$ rebound: $h_n = e^{2n} h$.
4. **2D (Oblique) Elastic Collision:**
   - Momentum is conserved separately along x-axis and y-axis.
   - **Famous Result:** When a moving ball hits an **identical** ball ($m_1 = m_2$) at rest obliquely (glancing collision), the two balls always fly off at **$90^{\circ}$** to each other!

#### Formulas, Symbols & SI Units
- Coefficient of restitution: $e = \frac{v_2 - v_1}{u_1 - u_2}$
- Height after $n^{\text{th}}$ bounce: $h_n = e^{2n} h$
- Loss of KE in perfectly inelastic collision ($e = 0$):
$$\Delta K_{\text{loss}} = \frac{1}{2}\left(\frac{m_1 m_2}{m_1 + m_2}\right)(u_1 - u_2)^{2}$$
- $e$: Coefficient of restitution (dimensionless).
- $u_1, u_2$: Initial velocities before collision, SI unit is $\text{m/s}$.
- $v_1, v_2$: Final velocities after collision, SI unit is $\text{m/s}$.

#### Common Mistakes & Traps
- **Trap 1:** Thinking kinetic energy is conserved *during* the exact instant of an elastic collision. **Correction:** At the instant of maximum compression, some KE is temporarily stored as elastic PE; KE is equal **before and after** the collision.
- **Trap 2:** Forgetting the minus sign when a ball **rebounds** (reverses direction) in $v_1 = \left(\frac{m_1 - m_2}{m_1 + m_2}\right)u_1$. If it rebounds at $u_1/3$, put $v_1 = -u_1/3$!

#### AMUEEE Speed Shortcuts
- **Equal Mass 1D Elastic:** Instant velocity swap! No formula needed.
- **Rebound Height Shortcut:** After 1st bounce $h_1 = e^{2}h$; after $n^{\text{th}}$ bounce $h_n = e^{2n}h$.

---

### Solved Examples (Topic 4.3)

#### Example 1 (Basic Foundation)
**Question:** A $2\text{ kg}$ ball moving at $6\text{ m/s}$ collides head-on and sticks to a stationary $4\text{ kg}$ ball. Find their common velocity after collision.
**Solution:**
- Step 1: By momentum conservation: $m_1 u_1 + 0 = (m_1 + m_2) v \implies 2(6) = (2 + 4)v \implies v = 2\text{ m/s}$.

#### Example 2 (Application)
**Question:** A ball is dropped from a height of $16\text{ m}$ onto a floor with $e = 0.5$. Find the height it reaches after the 2nd bounce.
**Solution:**
- Step 1: $h_2 = e^{2(2)} h = e^{4} h = (0.5)^{4} \times 16 = \frac{1}{16} \times 16 = 1\text{ m}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A $4\text{ kg}$ block moving at $10\text{ m/s}$ collides head-on elastically with a stationary $4\text{ kg}$ block. What are their velocities after collision?
**Solution:**
- Step 1: Since masses are equal and collision is 1D elastic, they exchange velocities: $v_1 = 0\text{ m/s}$ and $v_2 = 10\text{ m/s}$.

#### Example 4 (Application)
**Question:** A $2\text{ kg}$ ball moving right at $5\text{ m/s}$ undergoes a head-on elastic collision with a $3\text{ kg}$ ball moving left at $5\text{ m/s}$. Find the velocities of both balls immediately after the collision.

**Solution:**
- Step 1: Take right as positive: $m_1 = 2\text{ kg}, u_1 = +5\text{ m/s}$; $m_2 = 3\text{ kg}, u_2 = -5\text{ m/s}$.
- Step 2: Apply 1D elastic collision formulas:
  $$v_1 = \frac{(m_1 - m_2)u_1 + 2m_2 u_2}{m_1 + m_2} = \frac{(2 - 3)(5) + 2(3)(-5)}{5} = \frac{-35}{5} = -7\text{ m/s}$$
  $$v_2 = \frac{2m_1 u_1 + (m_2 - m_1)u_2}{m_1 + m_2} = \frac{2(2)(5) + (3 - 2)(-5)}{5} = \frac{15}{5} = +3\text{ m/s}$$
- Step 3: Check: $v_2 - v_1 = 3 - (-7) = 10 = -(u_2 - u_1)$ and total momentum $= 2(-7) + 3(3) = -5 = 2(5) + 3(-5)$.
- **Answer:** $v_1 = 7\text{ m/s}$ (left) and $v_2 = 3\text{ m/s}$ (right).

#### Example 5 (AMUEEE Entrance Level)
**Question:** A ball A of mass $m$ moving at speed $u$ along the $+x$ axis collides elastically and obliquely with an identical stationary ball B. After the collision, ball A moves at $30^{\circ}$ above the $+x$ axis. Find the speeds of A and B after the collision and the direction of motion of B.

**Solution:**
- Step 1: For an oblique elastic collision of equal masses (one initially at rest), the two balls fly off at right angles: $\theta_A + \theta_B = 90^{\circ} \implies \theta_B = 60^{\circ}$ below the $+x$ axis.
- Step 2: Momentum conservation along $y$:
  $$0 = v_A\sin 30^{\circ} - v_B\sin 60^{\circ} \implies \frac{v_A}{2} = \frac{\sqrt{3}v_B}{2} \implies v_A = \sqrt{3}\,v_B$$
- Step 3: Momentum conservation along $x$:
  $$u = v_A\cos 30^{\circ} + v_B\cos 60^{\circ} = \sqrt{3}v_B\left(\frac{\sqrt{3}}{2}\right) + \frac{v_B}{2} = 2v_B$$
  $$v_B = \frac{u}{2}, \qquad v_A = \frac{\sqrt{3}u}{2}$$
- **Answer:** $v_A = \frac{\sqrt{3}u}{2}$, $v_B = \frac{u}{2}$, at $60^{\circ}$ below the $+x$ axis.

---

### "Try These" Questions (Topic 4.3)
1. **[AMUEEE 2017]** Two small particles of equal masses start moving in opposite directions from a point A in a horizontal circular orbit. Their tangential velocities are $v$ and $2v$ respectively. Between collisions, the particles move with constant speeds. After making how many elastic collisions, other than that at A, will these two particles again reach the point A?
   a) $4$
   b) $3$
   c) $2$
   d) $1$

2. **[AMUEEE 2020]** A bullet of mass $10\text{ g}$ moving horizontally at a speed of $140\text{ m/s}$ strikes a block of mass $100\text{ g}$ attached to a string like a simple pendulum. The bullet penetrates the block and emerges on the other side. If the block rises by $80\text{ cm}$, then find the final velocity of the bullet ($g = 10\text{ m/s}^{2}$):
   a) $80\text{ m/s}$
   b) $100\text{ m/s}$
   c) $120\text{ m/s}$
   d) $140\text{ m/s}$

3. **[AMUEEE 2021]** A ball is dropped from a height $h$ onto a fixed horizontal plane. If the coefficient of restitution is $f$, the height to which the ball goes up just after it rebounds the $n^{\text{th}}$ time is:
   a) $f^{n} h$
   b) $f^{2n} h$
   c) $f h$
   d) $h$

4. **[AMUEEE 2023]** A ball of $0.1\text{ kg}$ makes an elastic head-on collision with a ball of unknown mass that is initially at rest. If the $0.1\text{ kg}$ ball rebounds at one-third of its original speed, then the mass of the other ball will be:
   a) $0.1\text{ kg}$
   b) $0.2\text{ kg}$
   c) $0.4\text{ kg}$
   d) $0.8\text{ kg}$

5. **[Practice Question]** In a perfectly inelastic collision between two bodies, which of the following is conserved?
   a) Kinetic energy only
   b) Linear momentum only
   c) Both kinetic energy and linear momentum
   d) Neither kinetic energy nor linear momentum

6. **[Practice Question]** A moving billiard ball hits an identical stationary billiard ball obliquely (2D elastic collision). The angle between their velocities after collision is:
   a) $30^{\circ}$
   b) $45^{\circ}$
   c) $60^{\circ}$
   d) $90^{\circ}$

7. **[AMUEEE 2026]** A ball of mass $m$ moving with speed $v$ strikes a fixed smooth horizontal surface at an angle $\theta$ and rebounds elastically. The coefficient of restitution $e$ for this collision is:
   a) $0$
   b) $\sin\theta$
   c) $\cos\theta$
   d) $1$

8. **[Practice Question]** The coefficient of restitution $e$ for a perfectly inelastic collision is:
   a) $0$
   b) $0.5$
   c) $1$
   d) $\infty$

9. **[Practice Question]** A $2\text{ kg}$ ball moving at $8\text{ m/s}$ collides head-on elastically with an identical stationary $2\text{ kg}$ ball. Immediately after collision, their speeds are respectively:
   a) $4\text{ m/s},\ 4\text{ m/s}$
   b) $8\text{ m/s},\ 0\text{ m/s}$
   c) $0\text{ m/s},\ 8\text{ m/s}$
   d) $2\text{ m/s},\ 6\text{ m/s}$

10. **[Practice Question]** A body of mass $m_1$ moving with speed $u$ collides head-on and sticks to a stationary body of mass $m_2$. The fraction of initial kinetic energy lost is:
   a) $\frac{m_1}{m_1 + m_2}$
   b) $\frac{m_2}{m_1 + m_2}$
   c) $\frac{m_1 m_2}{(m_1 + m_2)^{2}}$
   d) $\frac{m_2^{2}}{(m_1 + m_2)^{2}}$

11. **[Practice Question]** A neutron (mass $1\text{ u}$) makes a head-on elastic collision with a stationary carbon-12 nucleus (mass $12\text{ u}$). The fraction of the neutron's kinetic energy transferred to the carbon nucleus is:
   a) $\frac{12}{13}$
   b) $\frac{24}{169}$
   c) $\frac{121}{169}$
   d) $\frac{48}{169}$

12. **[Practice Question]** A ball is dropped from a height of $10\text{ m}$ onto a horizontal floor with coefficient of restitution $e = 0.5$. The total vertical distance travelled before it comes to rest is:
   a) $\frac{50}{3}\text{ m}$
   b) $15\text{ m}$
   c) $20\text{ m}$
   d) $25\text{ m}$

13. **[Practice Question]** A ball dropped from height $h$ rebounds repeatedly from a fixed floor with coefficient of restitution $e$. The total time elapsed until it stops bouncing is:
   a) $\sqrt{\frac{2h}{g}}\left(\frac{1 + e^{2}}{1 - e^{2}}\right)$
   b) $\sqrt{\frac{2h}{g}}\left(\frac{1}{1 - e}\right)$
   c) $\sqrt{\frac{2h}{g}}\left(\frac{1 + e}{1 - e}\right)$
   d) $\sqrt{\frac{2h}{g}}\left(\frac{1 - e}{1 + e}\right)$

14. **[Practice Question]** A ball of mass $m$ strikes a fixed rigid wall normally with speed $u$ and rebounds elastically with the same speed $u$. The magnitude of change in linear momentum of the ball is:
   a) $mu$
   b) $2mu$
   c) $0$
   d) $\frac{1}{2}mu$

15. **[Practice Question]** In any head-on partially inelastic collision ($0 < e < 1$) between two isolated bodies, which quantity is strictly conserved?
   a) Kinetic energy
   b) Relative velocity of approach and separation
   c) Mechanical energy
   d) Total linear momentum

#### Answer Key (Topic 4.3)
1. c
2. b
3. b
4. b
5. b
6. d
7. d
8. a
9. c
10. b
11. d
12. a
13. c
14. b
15. d

#### Step-by-Step Solutions (Topic 4.3)
1. **c:** Since masses are equal, they exchange speeds ($v \leftrightarrow 2v$) at every elastic collision. First collision occurs at $120^{\circ}$ (1/3 of circle), second at $240^{\circ}$ (2/3 of circle), and the third meeting brings them back to A. Thus **2** collisions other than at A.
2. **b:** Speed gained by block $v_1 = \sqrt{2gh} = \sqrt{2 \times 10 \times 0.8} = 4\text{ m/s}$. By momentum conservation: $10(140) = 100(4) + 10 v_2 \implies 1400 = 400 + 10 v_2 \implies v_2 = 100\text{ m/s}$.
3. **b:** Standard rebound formula: $h_n = f^{2n} h$.
4. **b:** Using $v_1 = \left(\frac{m_1 - m_2}{m_1 + m_2}\right)u_1$ with $v_1 = -\frac{u_1}{3}$ (rebounds): $-\frac{1}{3} = \frac{0.1 - m_2}{0.1 + m_2} \implies -0.1 - m_2 = 0.3 - 3m_2 \implies 2m_2 = 0.4 \implies m_2 = 0.2\text{ kg}$.
5. **b:** Momentum is always conserved in any isolated collision, whereas kinetic energy is lost in an inelastic collision.
6. **d:** Equal-mass 2D elastic collision with one at rest always results in a $90^{\circ}$ separation angle.
7. **d:** For any elastic collision, the coefficient of restitution $e$ is strictly $1$.
8. **a:** In a perfectly inelastic collision, the bodies stick together so velocity of separation is zero: $e = 0$.
9. **c:** In a head-on elastic collision between equal masses, they exchange velocities completely: $v_1 = 0, v_2 = 8\text{ m/s}$.
10. **b:** Loss $\Delta K = \frac{1}{2}\frac{m_1 m_2}{m_1 + m_2}u^{2}$, and $K_i = \frac{1}{2}m_1 u^{2}$. Thus $\frac{\Delta K}{K_i} = \frac{m_2}{m_1 + m_2}$.
11. **d:** Fractional KE transferred $= \frac{4 m_1 m_2}{(m_1 + m_2)^{2}} = \frac{4(1)(12)}{(1 + 12)^{2}} = \frac{48}{169}$.
12. **a:** Total distance $D = h\left(\frac{1 + e^{2}}{1 - e^{2}}\right) = 10\left(\frac{1 + 0.25}{1 - 0.25}\right) = 10 \times \frac{5}{3} = \frac{50}{3}\text{ m}$.
13. **c:** $T = t_0 + 2e t_0 + 2e^{2} t_0 + \cdot s = t_0\left(1 + \frac{2e}{1 - e}\right) = \sqrt{\frac{2h}{g}}\left(\frac{1 + e}{1 - e}\right)$.
14. **b:** $|\Delta\vec{p}| = |m(-u) - mu| = 2mu$.
15. **d:** With no external impulse, total linear momentum is always conserved, while kinetic energy partially dissipates into heat/sound.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** The only force acting on a $2.0\text{ kg}$ body as it moves along a positive x-axis has an x-component $F_x = -6x$ with $x$ in metres. The velocity at $x = 3.0\text{ m}$ is $8.0\text{ m/s}$. The velocity of the body at $x = 4.0\text{ m}$ is:
   a) $6.6\text{ m/s}$
   b) $46.6\text{ m/s}$
   c) $60\text{ m/s}$
   d) $96.6\text{ m/s}$

2. **[AMUEEE 2015]** A quarter horse power motor runs at a speed of $600\text{ rpm}$. Assuming $40\%$ efficiency, the work done by the motor in one rotation will be ($1\text{ HP} = 746\text{ W}$):
   a) $7.46\text{ J}$
   b) $74.6\text{ J}$
   c) $7400\text{ J}$
   d) $7.46\text{ erg}$

3. **[AMUEEE 2016]** A man who weighs $670\text{ N}$ runs the first $7.0\text{ m}$ in $1.6\text{ s}$, starting from rest and accelerating uniformly. What average power does the man generate during the $1.6\text{ s}$ time interval? (Take $g = 10\text{ m/s}^{2}$)
   a) $3.2\text{ kW}$
   b) $1.6\text{ kW}$
   c) $0.9\text{ kW}$
   d) None of these

4. **[AMUEEE 2017]** If reaction is $R$ and coefficient of friction is $\mu_r$, what is the work done against friction in moving a body by distance $d$?
   a) $\frac{\mu_r R d}{4}$
   b) $2\mu_r R d$
   c) $\mu_r R d$
   d) $\frac{\mu_r R d}{2}$

5. **[AMUEEE 2017]** A body of mass $m$ accelerates uniformly from rest to $v_1$ in time $t_1$. The instantaneous power delivered to the body as a function of time $t$ is:
   a) $\frac{m v_1^{2} t}{t_1}$
   b) $\frac{m v_1 t}{t_1}$
   c) $\frac{m v_1^{2}}{t_1}$
   d) $\frac{m v_1^{2} t}{t_1^{2}}$

6. **[AMUEEE 2019]** Two bodies of mass $m$ and $4m$ have equal kinetic energy. What is the ratio of their momentum?
   a) $1 : 4$
   b) $1 : 2$
   c) $1 : 1$
   d) $2 : 1$

7. **[AMUEEE 2024]** Two particles having masses $4\text{ g}$ and $16\text{ g}$ respectively are moving with equal kinetic energies. The ratio of the magnitudes of their linear momentum is $n : 2$. The value of $n$ will be:
   a) $1$
   b) $2$
   c) $3$
   d) $4$

8. **[AMUEEE 2024]** A $60\text{ HP}$ electric motor lifts an elevator having a maximum total load capacity of $2000\text{ kg}$. If the frictional force on the elevator is $4000\text{ N}$, the speed of the elevator at full load is close to ($1\text{ HP} = 746\text{ W}, g = 10\text{ ms}^{-2}$):
   a) $1.9\text{ m/s}$
   b) $1.7\text{ m/s}$
   c) $2\text{ m/s}$
   d) $1.5\text{ m/s}$

9. **[AMUEEE 2024]** A particle moves from point $A(1,0)$ to point $B(0,1)$ along a straight line under the action of force $\vec{F} = -x\hat{i} + y\hat{j}$. Determine the work done on the particle by $\vec{F}$ in moving the particle from $A$ to $B$:
   a) $1\text{ J}$
   b) $\frac{1}{2}\text{ J}$
   c) $2\text{ J}$
   d) $3\text{ J}$

10. **[AMUEEE 2025]** A body with a mass of $10\text{ kg}$ is initially at rest. A force of $100\text{ N}$ is applied to it for $10\text{ seconds}$. What will be the resulting maximum kinetic energy?
    a) $10^{5}\text{ J}$
    b) $5 \times 10^{5}\text{ J}$
    c) $10^{4}\text{ J}$
    d) $5 \times 10^{4}\text{ J}$

11. **[AMUEEE 2026]** A rolling sphere moves on a rough horizontal surface without slipping. The work done by friction is:
    a) Zero
    b) Mass $\times$ $g$ $\times$ height
    c) Always negative
    d) Depends on the radius of the sphere

12. **[AMUEEE 2026]** A person lifts a $100\text{ kg}$ box to a height of $7.46\text{ metres}$ in $1\text{ minute and } 40\text{ seconds}$. What is the power used? (Take $g = 10\text{ m/s}^{2}$)
    a) $746\text{ W}$
    b) $100\text{ W}$
    c) $74.6\text{ W}$
    d) $10\text{ HP}$

13. **[Practice Question]** A particle moves under a force $\vec{F} = (2x + 3)\hat{i}\text{ N}$ from $x = 0$ to $x = 2\text{ m}$. The work done is:
    a) $5\text{ J}$
    b) $8\text{ J}$
    c) $10\text{ J}$
    d) $12\text{ J}$

14. **[Practice Question]** Two springs of spring constants $k_1$ and $k_2$ ($k_1 > k_2$) are stretched by the **same force**. The ratio of work done $W_1 / W_2$ is:
    a) $k_1 / k_2$
    b) $k_2 / k_1$
    c) $k_1^{2} / k_2^{2}$
    d) $1 : 1$

15. **[Practice Question]** Two springs of spring constants $k_1$ and $k_2$ ($k_1 > k_2$) are stretched by the **same distance**. The ratio of work done $W_1 / W_2$ is:
    a) $k_1 / k_2$
    b) $k_2 / k_1$
    c) $k_1^{2} / k_2^{2}$
    d) $1 : 1$

16. **[Practice Question]** A $4\text{ kg}$ mass and a $1\text{ kg}$ mass are moving with equal linear momentum. The ratio of their kinetic energies is:
    a) $4 : 1$
    b) $1 : 4$
    c) $1 : 2$
    d) $2 : 1$

17. **[Practice Question]** A body of mass $2\text{ kg}$ is thrown up vertically with a kinetic energy of $490\text{ J}$. If $g = 9.8\text{ m/s}^{2}$, the height at which the kinetic energy becomes half its original value is:
    a) $10\text{ m}$
    b) $12.5\text{ m}$
    c) $25\text{ m}$
    d) $50\text{ m}$

18. **[Practice Question]** A $1\text{ kg}$ ball moving at $10\text{ m/s}$ collides head-on and sticks to a $1\text{ kg}$ stationary ball. The loss of kinetic energy in the collision is:
    a) $0\text{ J}$
    b) $25\text{ J}$
    c) $50\text{ J}$
    d) $100\text{ J}$

19. **[AMUEEE 2017]** A particle of mass $m$ is moving in a horizontal circle of radius $r$ under a centripetal force equal to $-K/r^{2}$. Its total mechanical energy is:
    a) $-\frac{K}{2r}$
    b) $-\frac{K}{r}$
    c) $+\frac{K}{2r}$
    d) Zero

20. **[Practice Question]** If the kinetic energy of a body increases by $300\%$, its momentum increases by:
    a) $100\%$
    b) $150\%$
    c) $200\%$
    d) $300\%$

21. **[Practice Question]** A body of mass $m$ slides down a smooth curved track of height $h$ from rest. Its speed at the bottom is:
    a) $\sqrt{gh}$
    b) $\sqrt{2gh}$
    c) $2\sqrt{gh}$
    d) $gh$

22. **[Practice Question]** Work done by a conservative force around a closed path is always:
    a) Positive
    b) Negative
    c) Zero
    d) Infinite

23. **[Practice Question]** A uniform chain of length $L$ and mass $M$ lies on a smooth table with one-third of its length hanging over the edge. The work required to pull the hanging part back onto the table is:
    a) $MgL/3$
    b) $MgL/6$
    c) $MgL/9$
    d) $MgL/18$

24. **[Practice Question]** A body of mass $m$ is moving in a vertical circle of radius $R$. The difference between its kinetic energy at the lowest point and the highest point is:
    a) $mgR$
    b) $2mgR$
    c) $4mgR$
    d) $6mgR$

25. **[Practice Question]** The unit "kilowatt-hour" ($\text{kWh}$) is a unit of:
    a) Power
    b) Force
    c) Energy
    d) Momentum

26. **[AMUEEE 2021]** A body of mass $2\text{ kg}$ is thrown at an angle $45^{\circ}$ with the horizontal and an explosion occurs after $1\text{ second}$ breaking the body into two equal pieces such that one part comes to rest after explosion. If the initial velocity of the body is $20\sqrt{2}\text{ m/s}$, the maximum height attained by the second part is (take $g = 10\text{ m/s}^{2}$):
    a) $45\text{ m}$
    b) $40\text{ m}$
    c) $30\text{ m}$
    d) $35\text{ m}$

27. **[AMUEEE Pattern Practice]** A constant force $\vec{F} = (4\hat{i} + \hat{j})\text{ N}$ displaces a particle from $\vec{r}_1 = (2\hat{i} - 3\hat{j})\text{ m}$ to $\vec{r}_2 = (6\hat{i} + 5\hat{j})\text{ m}$. The work done by the force is:
    a) $16\text{ J}$
    b) $24\text{ J}$
    c) $20\text{ J}$
    d) $28\text{ J}$

28. **[AMUEEE Pattern Practice]** An engine lifts $600\text{ kg}$ of coal per minute from a mine $40\text{ m}$ deep at constant speed (take $g = 10\text{ m/s}^{2}$). The useful output power of the engine is:
    a) $2\text{ kW}$
    b) $24\text{ kW}$
    c) $4\text{ kW}$
    d) $6\text{ kW}$

29. **[AMUEEE Pattern Practice]** A $2\text{ kg}$ particle moves along the x-axis such that its position varies with time as $x = t^{2}$ (in metres). The work done by the net force during the first $3\text{ seconds}$ is:
    a) $36\text{ J}$
    b) $18\text{ J}$
    c) $72\text{ J}$
    d) $9\text{ J}$

30. **[AMUEEE Pattern Practice]** A $0.5\text{ kg}$ block moving at $4\text{ m/s}$ on a smooth horizontal floor strikes a light horizontal spring of force constant $200\text{ N/m}$. The maximum compression of the spring is:
    a) $5\text{ cm}$
    b) $10\text{ cm}$
    c) $40\text{ cm}$
    d) $20\text{ cm}$

31. **[AMUEEE Pattern Practice]** A ball of mass $m$ moving at speed $u$ collides head-on with a stationary ball of mass $2m$ with coefficient of restitution $e = 0.5$. The speed of the first ball immediately after collision is:
    a) $0$
    b) $\frac{u}{2}$
    c) $\frac{u}{3}$
    d) $\frac{u}{4}$

32. **[AMUEEE Pattern Practice]** A force $F(x) = 3x^{2}\text{ N}$ acts along the x-axis. The work done in moving a particle from $x = 1\text{ m}$ to $x = 3\text{ m}$ is:
    a) $27\text{ J}$
    b) $26\text{ J}$
    c) $24\text{ J}$
    d) $18\text{ J}$

33. **[Practice Question]** The work done in raising a $5\text{ kg}$ bucket vertically through $4\text{ m}$ at constant velocity (take $g = 10\text{ m/s}^{2}$) is:
    a) $20\text{ J}$
    b) $100\text{ J}$
    c) $200\text{ J}$
    d) $400\text{ J}$

34. **[Practice Question]** If $2\text{ J}$ of work is needed to stretch a spring by $1\text{ cm}$ from its natural length, the total work required to stretch it by $3\text{ cm}$ from its natural length is:
    a) $6\text{ J}$
    b) $18\text{ J}$
    c) $9\text{ J}$
    d) $12\text{ J}$

35. **[Practice Question]** When a constant force acts perpendicular to the displacement of a particle, the work done by the force is:
    a) Zero
    b) Positive
    c) Negative
    d) Infinite

36. **[Practice Question]** A $2\text{ kg}$ block slides from rest down a rough $30^{\circ}$ incline of length $4\text{ m}$ and reaches the bottom at $4\text{ m/s}$ (take $g = 10\text{ m/s}^{2}$). The work done by friction is:
    a) $-8\text{ J}$
    b) $-16\text{ J}$
    c) $-40\text{ J}$
    d) $-24\text{ J}$

37. **[Practice Question]** The potential energy of a particle as a function of separation $r$ is $U(r) = \frac{A}{r^{2}} - \frac{B}{r}$ ($A, B > 0$). Its minimum potential energy at equilibrium is:
    a) $-\frac{B^{2}}{A}$
    b) $-\frac{B^{2}}{2A}$
    c) $-\frac{B^{2}}{4A}$
    d) $+\frac{B^{2}}{4A}$

38. **[Practice Question]** A body of mass $1\text{ kg}$ moves with a speed of $6\text{ m/s}$. Its kinetic energy is:
    a) $6\text{ J}$
    b) $18\text{ J}$
    c) $12\text{ J}$
    d) $36\text{ J}$

39. **[Practice Question]** A simple pendulum bob with string length $0.8\text{ m}$ is released from rest from the horizontal position (take $g = 10\text{ m/s}^{2}$). Its speed at the lowest point is:
    a) $4\text{ m/s}$
    b) $2\sqrt{2}\text{ m/s}$
    c) $8\text{ m/s}$
    d) $2\text{ m/s}$

40. **[Practice Question]** The dimensional formula of mechanical power is:
    a) $[ML^{2}T^{-2}]$
    b) $[MLT^{-3}]$
    c) $[MLT^{-2}]$
    d) $[ML^{2}T^{-3}]$

---

### Answer Key (Unit-End Practice Set)
1. a
2. a
3. b
4. c
5. d
6. b
7. a
8. a
9. a
10. d
11. a
12. c
13. c
14. b
15. a
16. b
17. b
18. b
19. a
20. a
21. b
22. c
23. d
24. b
25. c
26. d
27. b
28. c
29. a
30. d
31. a
32. b
33. c
34. b
35. a
36. d
37. c
38. b
39. a
40. d

### Detailed Explanations (Unit-End Practice Set)

1. **a:** $W = \int_3^4 (-6x)\,dx = [-3x^{2}]_3^4 = -3(16 - 9) = -21\text{ J}$. By Work-Energy Theorem, $\frac{1}{2}(2)(v_f^{2} - 8^{2}) = -21 \implies v_f^{2} = 64 - 21 = 43 \implies v_f = \sqrt{43} \approx 6.6\text{ m/s}$.
2. **a:** Useful power $P = 0.40 \times \frac{746}{4} = 74.6\text{ W}$. Frequency $f = \frac{600}{60} = 10\text{ rev/s}$, so time for 1 rotation $T = 0.1\text{ s}$. Work in 1 rotation $= P \times T = 74.6 \times 0.1 = 7.46\text{ J}$.
3. **b:** $s = \frac{1}{2}at^{2} \implies 7 = \frac{1}{2}a(1.6)^{2} \implies a = 5.47\text{ m/s}^{2}$. Final speed $v = at = 8.75\text{ m/s}$. Mass $m = \frac{670}{10} = 67\text{ kg}$. Average power $= \frac{\frac{1}{2}mv^{2}}{t} = \frac{0.5 \times 67 \times 76.56}{1.6} \approx 1603\text{ W} \approx 1.6\text{ kW}$.
4. **c:** Friction force $f = \mu_r R$. Work done against friction $= f \cdot d = \mu_r R d$.
5. **d:** Acceleration $a = \frac{v_1}{t_1}$, Force $F = ma = \frac{mv_1}{t_1}$, velocity at time $t$ is $v = at = \frac{v_1 t}{t_1}$. Instantaneous power $P = Fv = \frac{m v_1^{2} t}{t_1^{2}}$.
6. **b:** $p = \sqrt{2mK} \implies \frac{p_1}{p_2} = \sqrt{\frac{m}{4m}} = 1 : 2$.
7. **a:** $\frac{p_1}{p_2} = \sqrt{\frac{4}{16}} = \frac{1}{2} = \frac{n}{2} \implies n = 1$.
8. **a:** Total force $F = mg + f = 2000(10) + 4000 = 24000\text{ N}$. Power $P = 60 \times 746 = 44760\text{ W}$. Speed $v = \frac{P}{F} = \frac{44760}{24000} \approx 1.87 \approx 1.9\text{ m/s}$.
9. **a:** $W = \int_1^0 (-x)\,dx + \int_0^1 y\,dy = \left[-\frac{x^{2}}{2}\right]_1^0 + \left[\frac{y^{2}}{2}\right]_0^1 = \frac{1}{2} + \frac{1}{2} = 1\text{ J}$.
10. **d:** $a = \frac{F}{m} = \frac{100}{10} = 10\text{ m/s}^{2}$. Speed after $10\text{ s}$ is $v = 10 \times 10 = 100\text{ m/s}$. $K = \frac{1}{2}(10)(100)^{2} = 5 \times 10^{4}\text{ J}$.
11. **a:** In pure rolling without slipping, the point of contact is instantaneously at rest, so displacement of the point of application of static friction is zero; hence work done by friction is **zero**.
12. **c:** Time $t = 60 + 40 = 100\text{ s}$. Power $P = \frac{mgh}{t} = \frac{100 \times 10 \times 7.46}{100} = 74.6\text{ W}$.
13. **c:** $W = \int_0^2 (2x + 3)\,dx = [x^{2} + 3x]_0^2 = 4 + 6 = 10\text{ J}$.
14. **b:** For same force $F$, $W = \frac{F^{2}}{2k} \implies W \propto \frac{1}{k} \implies \frac{W_1}{W_2} = \frac{k_2}{k_1}$.
15. **a:** For same extension $x$, $W = \frac{1}{2}kx^{2} \implies W \propto k \implies \frac{W_1}{W_2} = \frac{k_1}{k_2}$.
16. **b:** For equal momentum, $K = \frac{p^{2}}{2m} \propto \frac{1}{m} \implies \frac{K_1}{K_2} = \frac{1}{4}$.
17. **b:** Half KE ($245\text{ J}$) converts to PE ($mgh$): $2 \times 9.8 \times h = 245 \implies h = \frac{245}{19.6} = 12.5\text{ m}$.
18. **b:** $\Delta K_{\text{loss}} = \frac{1}{2}\left(\frac{1 \times 1}{1 + 1}\right)(10 - 0)^{2} = \frac{1}{4}(100) = 25\text{ J}$.
19. **a:** $K = \frac{1}{2}mv^{2} = \frac{K}{2r}$, $U = -\frac{K}{r}$, so Total Energy $E = K + U = -\frac{K}{2r}$.
20. **a:** $K' = K + 3K = 4K \implies p' = \sqrt{4}p = 2p$, which is a $100\%$ increase.
21. **b:** By conservation of energy, $\frac{1}{2}mv^{2} = mgh \implies v = \sqrt{2gh}$.
22. **c:** Defining property of a conservative force: closed-loop work is zero.
23. **d:** Hanging mass $= M/3$, centre of mass of hanging part is at depth $L/6$. Work $= (M/3)g(L/6) = \frac{MgL}{18}$.
24. **b:** Height difference between bottom and top is $2R$. Thus $K_{\text{bottom}} - K_{\text{top}} = mg(2R) = 2mgR$.
25. **c:** $\text{kWh} = \text{Power} \times \text{Time} = \text{Energy}$ ($1\text{ kWh} = 3.6 \times 10^{6}\text{ J}$).
26. **d:** Initial components: $u_x = u_y = 20\sqrt{2}\cos 45^{\circ} = 20\text{ m/s}$. At $t = 1\text{ s}$: height $y_1 = 20(1) - \frac{1}{2}(10)(1)^{2} = 15\text{ m}$, and vertical velocity $v_y = 20 - 10(1) = 10\text{ m/s}$. By momentum conservation ($m_1 = m_2 = 1\text{ kg}$, $v_{1y} = 0$): $2(10) = 1(0) + 1(v_{2y}) \implies v_{2y} = 20\text{ m/s}$. Additional height $\Delta h = \frac{v_{2y}^{2}}{2g} = \frac{400}{20} = 20\text{ m}$. Maximum height $H_{\max} = 15 + 20 = 35\text{ m}$.
27. **b:** $\vec{s} = \vec{r}_2 - \vec{r}_1 = (4\hat{i} + 8\hat{j})\text{ m}$. $W = \vec{F} \cdot \vec{s} = 4(4) + 1(8) = 24\text{ J}$.
28. **c:** $P = \frac{mgh}{t} = \frac{600 \times 10 \times 40}{60} = 4000\text{ W} = 4\text{ kW}$.
29. **a:** $v(t) = 2t \implies v(0) = 0,\ v(3) = 6\text{ m/s}$. By work-energy theorem, $W = \frac{1}{2}(2)(6^{2} - 0^{2}) = 36\text{ J}$.
30. **d:** $\frac{1}{2}kx^{2} = \frac{1}{2}mv^{2} \implies x^{2} = \frac{0.5 \times 16}{200} = 0.04 \implies x = 0.2\text{ m} = 20\text{ cm}$.
31. **a:** $v_1 = \frac{(m_1 - e m_2)u}{m_1 + m_2} = \frac{(m - 0.5 \times 2m)u}{3m} = 0$. (All momentum transfers to the $2m$ ball, which moves off at $u/2$.)
32. **b:** $W = \int_1^{3} 3x^{2}\,dx = [x^{3}]_1^{3} = 27 - 1 = 26\text{ J}$.
33. **c:** $W = mgh = 5 \times 10 \times 4 = 200\text{ J}$.
34. **b:** $W \propto x^{2} \implies \frac{W_2}{W_1} = \left(\frac{3}{1}\right)^{2} = 9 \implies W_2 = 9 \times 2 = 18\text{ J}$.
35. **a:** $W = Fs\cos 90^{\circ} = 0$.
36. **d:** Vertical drop $h = 4\sin 30^{\circ} = 2\text{ m}$. $W_f = \Delta K + \Delta U = \frac{1}{2}(2)(16) - 2(10)(2) = 16 - 40 = -24\text{ J}$.
37. **c:** $\frac{dU}{dr} = -\frac{2A}{r^{3}} + \frac{B}{r^{2}} = 0 \implies r_0 = \frac{2A}{B}$. Substituting gives $U(r_0) = A\left(\frac{B^{2}}{4A^{2}}\right) - B\left(\frac{B}{2A}\right) = -\frac{B^{2}}{4A}$.
38. **b:** $K = \frac{1}{2}mv^{2} = \frac{1}{2}(1)(6)^{2} = 18\text{ J}$.
39. **a:** $v = \sqrt{2gL} = \sqrt{2 \times 10 \times 0.8} = \sqrt{16} = 4\text{ m/s}$.
40. **d:** Power $= \frac{\text{Work}}{\text{Time}} = \frac{[ML^{2}T^{-2}]}{[T]} = [ML^{2}T^{-3}]$.
