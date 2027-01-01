# Unit 02: Kinematics (Sequence 02 of 20 — Official Unit 02)

> **Prerequisite Note:** Builds directly on Unit 01 (SI units, dimensions, unit conversion like $\text{km/h} \to \text{m/s}$). Assumes strong Class 9–10 Motion basics; basic differentiation and integration ($\frac{d}{dt} t^n = nt^{n-1}$ and $\int t^n dt = \frac{t^{n+1}}{n+1}$) are introduced gently from scratch right inside Topic 2.1.

## Complete List of JEE Main Topics in Unit 02
- Frame of reference, motion in a straight line, distance and displacement, speed and velocity, uniform and non-uniform motion
- Average speed, average velocity, instantaneous velocity and acceleration (including basic calculus in 1D motion)
- Uniformly accelerated motion and relations for uniformly accelerated motion (including free fall under gravity)
- Position–time ($x$-$t$), velocity–time ($v$-$t$), and acceleration–time ($a$-$t$) graphs
- Relative velocity in one and two dimensions
- Motion in a plane, projectile motion, and uniform circular motion

---

## Topic 2.1: Frame of Reference, Distance vs Displacement, Speed, Velocity & Acceleration

### Full Detailed Explanation

#### Everyday Intuition
Imagine sitting quietly on a moving train beside your friend. To *you*, your friend is completely at rest ($v = 0$). Yet to a person standing outside on the platform, your friend is zooming past at $80\text{ km/h}$! Both of you are right—you simply chose different viewpoints. In physics, that viewpoint (a coordinate axes set + a stopwatch) is called a **frame of reference**. Now suppose you walk $4\text{ m}$ east and then $3\text{ m}$ north to reach a shop. Your shoes wore down by $7\text{ m}$ of total path length (**distance**), yet a straight ruler drawn from start to finish measures only $5\text{ m}$ (**displacement**).

#### Step-by-Step Concept Mechanism
1. **Frame of Reference & Rest/Motion:** Motion is always relative! An object is in motion relative to a chosen frame if its position coordinates $(x, y, z)$ change with time $t$.
2. **Distance vs Displacement:**
   - **Distance ($d$):** Actual total path length traveled. Scalar, always $\ge 0$, can never decrease.
   - **Displacement ($\Delta\vec{x} = \vec{x}_f - \vec{x}_i$):** Shortest straight-line vector pointing from initial position to final position. Can be positive, negative, or zero!
   - **Golden inequality:** $\lvert \text{Displacement} \rvert \le \text{Distance}$ (equality holds ONLY when moving in a single straight line without reversing direction!).
3. **Average Speed vs Average Velocity:**
   - **Average speed** (scalar): $v_{\text{avg}} = \dfrac{\text{Total distance}}{\text{Total time}}$.
   - **Average velocity** (vector): $\vec{v}_{\text{avg}} = \dfrac{\text{Total displacement}}{\text{Total time}} = \dfrac{\vec{x}_f - \vec{x}_i}{t_f - t_i}$.
   - **Equal-time shortcut:** Equal times $t$ at $v_1$ and $v_2$ $\implies$ arithmetic mean: $v_{\text{avg}} = \dfrac{v_1 + v_2}{2}$.
   - **Equal-distance shortcut:** Equal distances $x$ at $v_1$ and $v_2$ (same direction) $\implies$ harmonic mean: $\dfrac{2}{v_{\text{avg}}} = \dfrac{1}{v_1} + \dfrac{1}{v_2}$, i.e., $v_{\text{avg}} = \dfrac{2v_1 v_2}{v_1 + v_2}$.
4. **Why We Need Instantaneous Velocity (Tiny Intro to Calculus!):**
   A car's average speed over a 1-hour trip might be $50\text{ km/h}$, yet its speedometer reads $80\text{ km/h}$ at one exact instant! To capture motion at one exact instant, we shrink the time gap $\Delta t \to 0$:
   $$v(t) = \frac{dx}{dt}, \qquad a(t) = \frac{dv}{dt} = \frac{d^2 x}{dt^2}$$
   **The ONLY derivative rule you need right now (Power Rule):**
   $$\frac{d}{dt}\bigl(c\,t^n\bigr) = c \cdot n\,t^{n-1}, \qquad \frac{d}{dt}(\text{constant}) = 0$$
   For example, if $x = 5t^2 - 4t + 5$, then $v = 10t - 4$ and $a = 10$.
5. **Chain Rule for $v(x)$ (Super Useful in JEE!):**
   When velocity is given as a function of *position* $x$ instead of time $t$, multiply and divide by $dx$:
   $$a = \frac{dv}{dt} = \frac{dv}{dx}\cdot\frac{dx}{dt} = v\,\frac{dv}{dx}$$
   (Or equivalently, $a = \dfrac{d}{dx}\!\left(\dfrac{1}{2}v^2\right)$!)
6. **Going Backwards — Integration (Finding $\Delta x$ from $v(t)$):**
   $$\Delta x = \int_{t_1}^{t_2} v(t)\,dt, \qquad \Delta v = \int_{t_1}^{t_2} a(t)\,dt$$
   Reverse power rule: $\int t^n\,dt = \dfrac{t^{n+1}}{n+1}$ (for $n \neq -1$).
7. **Speeding Up vs Slowing Down (Sign Trap!):**
   - **Same sign** ($v > 0, a > 0$ OR $v < 0, a < 0$): object is **speeding up**!
   - **Opposite sign** ($v > 0, a < 0$ OR $v < 0, a > 0$): object is **slowing down (retarding)**!
   *(Negative acceleration does NOT always mean slowing down—a car speeding up in reverse has $v < 0$ and $a < 0$!)*

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP21B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP21G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP21R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Distance vs Displacement &amp; The Kinematics Calculus Bridge</text>
  <!-- Left: Curved path vs straight displacement -->
  <circle cx="56" cy="174" r="5" fill="#2563EB"/>
  <circle cx="242" cy="88" r="5" fill="#DC2626"/>
  <path d="M 56 174 Q 90 62 155 128 T 242 88" fill="none" stroke="#0F9D58" stroke-width="2.6" stroke-dasharray="6,3"/>
  <line x1="60" y1="172" x2="237" y2="91" stroke="#2563EB" stroke-width="2.8" marker-end="url(#arrP21B)"/>
  <text x="44" y="194" font-size="11" font-weight="bold" fill="#2563EB">Start A</text>
  <text x="234" y="75" font-size="11" font-weight="bold" fill="#DC2626">End B</text>
  <text x="115" y="96" font-size="11" font-weight="bold" fill="#0F9D58">Distance (path)</text>
  <text x="166" y="156" font-size="11" font-weight="bold" fill="#2563EB">Displacement (&#x0394;x)</text>
  <text x="150" y="216" text-anchor="middle" font-size="10.8" fill="#64748B">|&#x0394;x| &#x2264; Distance always</text>
  <!-- Divider -->
  <line x1="292" y1="46" x2="292" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Calculus ladder -->
  <rect x="330" y="62" width="120" height="38" rx="6" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.6"/>
  <text x="390" y="85" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">Position x(t)</text>
  <rect x="330" y="122" width="120" height="38" rx="6" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="390" y="145" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">Velocity v(t)</text>
  <rect x="330" y="182" width="120" height="38" rx="6" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.6"/>
  <text x="390" y="205" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">Accel. a(t)</text>
  <!-- Down arrows (d/dt) -->
  <line x1="362" y1="100" x2="362" y2="120" stroke="#2563EB" stroke-width="2" marker-end="url(#arrP21B)"/>
  <line x1="362" y1="160" x2="362" y2="180" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP21G)"/>
  <text x="352" y="114" text-anchor="end" font-size="10.2" font-weight="bold" fill="#2563EB">d/dt</text>
  <text x="352" y="174" text-anchor="end" font-size="10.2" font-weight="bold" fill="#0F9D58">d/dt</text>
  <!-- Up arrows (integral) -->
  <line x1="418" y1="182" x2="418" y2="162" stroke="#DC2626" stroke-width="2" marker-end="url(#arrP21R)"/>
  <line x1="418" y1="122" x2="418" y2="102" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP21G)"/>
  <text x="428" y="175" font-size="10.2" font-weight="bold" fill="#DC2626">&#x222B; dt</text>
  <text x="428" y="115" font-size="10.2" font-weight="bold" fill="#0F9D58">&#x222B; dt</text>
  <!-- Side note -->
  <rect x="478" y="74" width="142" height="128" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="549" y="96" text-anchor="middle" font-size="11.2" font-weight="bold" fill="#B8860B">Speed Rule</text>
  <text x="549" y="119" text-anchor="middle" font-size="10.2" fill="currentColor">v&#x00B7;a &gt; 0: Speeding up</text>
  <text x="549" y="140" text-anchor="middle" font-size="10.2" fill="currentColor">v&#x00B7;a &lt; 0: Slowing down</text>
  <line x1="490" y1="154" x2="608" y2="154" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="549" y="174" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">a = v (dv/dx)</text>
  <text x="549" y="191" text-anchor="middle" font-size="9.8" fill="#64748B">when v(x) is given</text>
</svg>

#### Formulas, Symbols & Conditions
- $v_{\text{avg}} = \dfrac{\text{Total distance}}{\text{Total time}}$ ($\text{m s}^{-1}$); $\vec{v}_{\text{avg}} = \dfrac{\Delta\vec{x}}{\Delta t}$ ($\text{m s}^{-1}$).
- $v = \dfrac{dx}{dt}$ ($\text{m s}^{-1}$); $a = \dfrac{dv}{dt} = \dfrac{d^2x}{dt^2} = v\dfrac{dv}{dx}$ ($\text{m s}^{-2}$).
- $\vec{a}_{\text{avg}} = \dfrac{\vec{v}_f - \vec{v}_i}{\Delta t}$ (vector difference—direction change alone produces acceleration!).
- **Turning point condition:** Particle reverses direction when $v(t) = 0$ (and $v$ changes sign across that instant).
- **Important distinction:** Distance between $t_1$ and $t_2$ equals $\lvert x(t_2) - x(t_1) \rvert$ **only if** $v(t)$ never changes sign inside $(t_1, t_2)$; otherwise split at every root of $v(t) = 0$ and add absolute displacements!

#### Common Mistakes & Traps
- **Averaging speeds blindly as $\frac{v_1 + v_2}{2}$ for equal distances:** That works ONLY for equal *times*! For equal distances, use the harmonic mean $\dfrac{2v_1 v_2}{v_1 + v_2}$.
- **Thinking distance = displacement when a particle turns back:** Always solve $v(t) = 0$ to check for turning points inside the requested time interval!
- **Saying $a = 0$ when a car turns a corner at constant speed:** Speed stays constant, yet **velocity direction changes**, so $\vec{a} \neq \vec{0}$!
- **Using $1\text{ km/h}$ directly with seconds:** Always convert $\text{km h}^{-1} \times \dfrac{5}{18} = \text{m s}^{-1}$!
- **Saying instantaneous speed $\neq$ magnitude of instantaneous velocity:** Over an infinitesimal instant, curve = straight line, so $\text{instantaneous speed} = \lvert \vec{v}_{\text{inst}} \rvert$ ALWAYS!

#### JEE Main Speed Shortcuts
- **Split-journey unit trick:** When distances are in ratio $1 : 3$ (i.e., $x$ and $3x$), cancel $x$ right away: $v_{\text{avg}} = \dfrac{1 + 3}{1/v_1 + 3/v_2}$!
- **Circle turning displacement:** On a circle of radius $R$, turning by angle $\theta$ gives chord displacement $d = 2R\sin(\theta/2)$ (e.g., $\theta = 90^\circ \to \sqrt{2}R$, $\theta = 120^\circ \to \sqrt{3}R$, $\theta = 180^\circ \to 2R$).
- **Differentiate once, solve $a = 0$:** For cubic $x(t) = At^3 + Bt^2 + Ct + D$, acceleration vanishes at $t = -B/(3A)$ instantly.

### Solved Examples (Topic 2.1)

#### Example 1 (Basic: Distance and Displacement on a Circle)
An athlete completes $1.5$ laps around a circular track of radius $14\text{ m}$. Find the distance traveled and the magnitude of displacement. (Use $\pi = 22/7$.)
- **Solution:**
  - Distance $= 1.5 \times (2\pi R) = 3\pi R = 3 \times \dfrac{22}{7} \times 14 = \mathbf{132\text{ m}}$.
  - After $1.5$ laps, the athlete stands directly opposite the starting point (diameter away): Displacement $= 2R = \mathbf{28\text{ m}}$.

#### Example 2 (Basic: Equal-Distance Average Speed)
A car travels from city A to city B at $40\text{ km/h}$ and returns along the same road at $60\text{ km/h}$. Find its average speed and average velocity for the round trip.
- **Solution:**
  - Average speed $= \dfrac{2v_1 v_2}{v_1 + v_2} = \dfrac{2(40)(60)}{40 + 60} = \dfrac{4800}{100} = \mathbf{48\text{ km/h}}$ (NOT $50$!).
  - Average velocity: final position = initial position $\implies$ displacement $= 0 \implies \mathbf{0\text{ km/h}}$.

#### Example 3 (Intermediate: Distance vs Displacement with Turning Point)
A particle moves along the $x$-axis according to $x(t) = t^2 - 6t + 5$ (in m). Find its displacement and total distance traveled between $t = 0$ and $t = 5\text{ s}$.
- **Solution:**
  Find velocity: $v(t) = \dfrac{dx}{dt} = 2t - 6$. Set $v(t) = 0 \implies t = 3\text{ s}$ (turning point lies inside $[0, 5]$!).
  Evaluate positions:
  - $x(0) = 5\text{ m}$
  - $x(3) = 9 - 18 + 5 = -4\text{ m}$
  - $x(5) = 25 - 30 + 5 = 0\text{ m}$
  Displacement $= x(5) - x(0) = 0 - 5 = \mathbf{-5\text{ m}}$.
  Total distance $= \lvert x(3) - x(0) \rvert + \lvert x(5) - x(3) \rvert = \lvert -9 \rvert + \lvert 4 \rvert = \mathbf{13\text{ m}}$.

#### Example 4 (Intermediate: Chain Rule $a = v\,dv/dx$)
A particle moves with velocity $v(x) = 3x^2 + 2\text{ m s}^{-1}$. Find its acceleration when $x = 1\text{ m}$.
- **Solution:**
  Differentiate with respect to $x$: $\dfrac{dv}{dx} = 6x$.
  $$a = v\,\frac{dv}{dx} = (3x^2 + 2)(6x)$$
  At $x = 1$: $a = (3 + 2)(6) = \mathbf{30\text{ m s}^{-2}}$.

#### Example 5 (JEE Main Level: Average Velocity Over a $120^\circ$ Circular Arc)
A particle moves with constant speed $\pi\text{ m s}^{-1}$ along a circle of radius $R$ from $A$ to $B$, subtending an angle of $120^\circ$ at the centre. Find the magnitude of its average velocity.
- **Solution:**
  - Displacement (chord $AB$) $= 2R\sin(120^\circ/2) = 2R\sin 60^\circ = \sqrt{3}\,R$.
  - Arc length $= \dfrac{120^\circ}{360^\circ}(2\pi R) = \dfrac{2\pi R}{3}$.
  - Time taken $t = \dfrac{\text{arc length}}{\text{speed}} = \dfrac{2\pi R / 3}{\pi} = \dfrac{2R}{3}\text{ s}$.
  - Average velocity $= \dfrac{\sqrt{3}\,R}{2R / 3} = \dfrac{3\sqrt{3}}{2} = \mathbf{1.5\sqrt{3}\text{ m s}^{-1}}$.

### Try These (Topic 2.1)

1. **[Conceptual]** A runner runs $3\text{ km}$ east and then $4\text{ km}$ north. The ratio of distance traveled to magnitude of displacement is:
   a) $5 : 7$
   b) $7 : 5$
   c) $1 : 1$
   d) $4 : 3$

2. **[Conceptual]** A particle moves along a straight line and returns to its starting point in $10\text{ s}$. Which statement is ALWAYS true?
   a) Average speed is zero
   b) Average velocity is zero
   c) Distance traveled is zero
   d) Acceleration was zero throughout

3. **[Conceptual]** A bus travels for the first half of the total *time* at $30\text{ km/h}$ and the second half of the total *time* at $50\text{ km/h}$. Its average speed is:
   a) $37.5\text{ km/h}$
   b) $40\text{ km/h}$
   c) $42\text{ km/h}$
   d) $45\text{ km/h}$

4. **[Conceptual]** If a car's velocity is negative ($v = -10\text{ m/s}$) and its acceleration is negative ($a = -2\text{ m/s}^2$), the car is:
   a) slowing down
   b) speeding up in the negative direction
   c) moving at constant speed
   d) at rest

5. **[Conceptual]** The numerical ratio of displacement to distance for any moving object is:
   a) always less than $1$
   b) always equal to $1$
   c) equal to or less than $1$
   d) always greater than $1$

6. **[Conceptual]** A particle's position is $x = 2t^3 - 6t + 4$. Its acceleration at $t = 2\text{ s}$ is:
   a) $12\text{ m s}^{-2}$
   b) $18\text{ m s}^{-2}$
   c) $24\text{ m s}^{-2}$
   d) $6\text{ m s}^{-2}$

7. **[Conceptual]** A particle starts from rest with $v = 3t^2\text{ m s}^{-1}$. The displacement between $t = 0$ and $t = 2\text{ s}$ is:
   a) $4\text{ m}$
   b) $6\text{ m}$
   c) $8\text{ m}$
   d) $12\text{ m}$

8. **[Conceptual]** Which of the following depends on the choice of frame of reference?
   a) Time interval (in classical physics)
   b) Mass of a rigid block
   c) Velocity of a moving train
   d) Number of atoms in a cube

9. **[Conceptual]** At a turning point of 1D motion, which quantity MUST be instantaneously zero?
   a) Position $x$
   b) Velocity $v$
   c) Acceleration $a$
   d) Distance traveled

10. **[Conceptual]** A body has speed $v = \sqrt{16 + 6x}\text{ m s}^{-1}$. Its acceleration is:
    a) $3\text{ m s}^{-2}$
    b) $6\text{ m s}^{-2}$
    c) $12\text{ m s}^{-2}$
    d) $4\text{ m s}^{-2}$

11. **[JEE Main 2025 Apr]** A sportsman runs around a circular track of radius $r$ such that he traverses the path $ABAB$ (where $A$ and $B$ are diametrically opposite points on the circle). The distance traveled and magnitude of displacement respectively are:
    a) $2r,\ 3\pi r$
    b) $3\pi r,\ \pi r$
    c) $\pi r,\ 3r$
    d) $3\pi r,\ 2r$

12. **[JEE Main 2021 Jul — 25 Jul Shift 2]** The instantaneous velocity of a particle moving in a straight line is given by $v = \alpha t + \beta t^2$, where $\alpha$ and $\beta$ are positive constants. The distance traveled by the particle between $t = 1\text{ s}$ and $t = 2\text{ s}$ is:
    a) $3\alpha + 7\beta$
    b) $\dfrac{3\alpha}{2} + \dfrac{7\beta}{3}$
    c) $\dfrac{\alpha}{2} + \dfrac{\beta}{3}$
    d) $\dfrac{3\alpha}{2} + \dfrac{7\beta}{2}$

13. **[JEE Main 2023 Apr — 10 Apr Shift 2]** A person travels distance $x$ with velocity $v_1$ and then distance $x$ with velocity $v_2$ in the same direction. If the average velocity of the person is $v$, then the relation between $v, v_1$, and $v_2$ is:
    a) $v = \dfrac{v_1 + v_2}{2}$
    b) $\dfrac{1}{v} = \dfrac{1}{v_1} + \dfrac{1}{v_2}$
    c) $v = v_1 + v_2$
    d) $\dfrac{2}{v} = \dfrac{1}{v_1} + \dfrac{1}{v_2}$

14. **[JEE Main 2023 Apr — 15 Apr Shift 1]** The position of a particle related to time is given by $x = (5t^2 - 4t + 5)\text{ m}$. The magnitude of velocity of the particle at $t = 2\text{ s}$ is:
    a) $6\text{ m s}^{-1}$
    b) $14\text{ m s}^{-1}$
    c) $10\text{ m s}^{-1}$
    d) $16\text{ m s}^{-1}$

15. **[JEE Main 2024 Jan — 29 Jan Shift 2]** A particle moves in a straight line such that its position $x$ varies with time $t$ as $x = (t^3 - 6t^2 + 20t + 15)\text{ m}$. The velocity of the body when its acceleration becomes zero is:
    a) $4\text{ m/s}$
    b) $8\text{ m/s}$
    c) $10\text{ m/s}$
    d) $6\text{ m/s}$

### Answer Key (Topic 2.1)
1. b
2. b
3. b
4. b
5. c
6. c
7. c
8. c
9. b
10. a
11. d
12. b
13. d
14. d
15. b

### Step-by-Step Solutions (Topic 2.1)
1. **b:** Distance $= 3 + 4 = 7\text{ km}$. Displacement $= \sqrt{3^2 + 4^2} = 5\text{ km}$. Ratio $= 7 : 5$.
2. **b:** Returning to the start makes total displacement zero, so $\vec{v}_{\text{avg}} = 0$.
3. **b:** For equal time intervals, average speed is the arithmetic mean: $\dfrac{30 + 50}{2} = 40\text{ km/h}$.
4. **b:** Same sign of $v$ and $a$ ($v\cdot a > 0$) means speed is increasing (in the negative direction).
5. **c:** $\lvert \Delta\vec{x} \rvert \le d$, so $\dfrac{\lvert \Delta\vec{x} \rvert}{d} \le 1$.
6. **c:** $v = 6t^2 - 6$, $a = 12t$. At $t = 2\text{ s}$, $a = 24\text{ m s}^{-2}$.
7. **c:** $\Delta x = \int_0^2 3t^2\,dt = \left[t^3\right]_0^2 = 8\text{ m}$.
8. **c:** Position and velocity change with the observer's frame of reference.
9. **b:** To reverse direction in continuous 1D motion, velocity must pass through $v = 0$.
10. **a:** Square both sides: $v^2 = 16 + 6x$. Differentiate w.r.t. $x$: $2v\dfrac{dv}{dx} = 6 \implies a = v\dfrac{dv}{dx} = 3\text{ m s}^{-2}$.
11. **d:** Path $ABAB$ covers three semicircles: $A \to B$ ($\pi r$), $B \to A$ ($\pi r$), $A \to B$ ($\pi r$).
    - Total distance $= 3\pi r$.
    - Start is $A$, end is $B$ (diametrically opposite): magnitude of displacement $= 2r$.
12. **b:** Since $\alpha, \beta > 0$, $v(t) > 0$ on $[1, 2]$ (no reversal of direction), so distance equals displacement:
    $$\int_1^2 (\alpha t + \beta t^2)\,dt = \left[\frac{\alpha t^2}{2} + \frac{\beta t^3}{3}\right]_1^2 = \frac{\alpha(4 - 1)}{2} + \frac{\beta(8 - 1)}{3} = \frac{3\alpha}{2} + \frac{7\beta}{3}$$
13. **d:** Total distance $= 2x$, total time $= \dfrac{x}{v_1} + \dfrac{x}{v_2}$.
    $$v = \frac{2x}{\frac{x}{v_1} + \frac{x}{v_2}} \implies \frac{2}{v} = \frac{1}{v_1} + \frac{1}{v_2}$$
14. **d:** Differentiate $x = 5t^2 - 4t + 5$: $v = \dfrac{dx}{dt} = 10t - 4$. At $t = 2\text{ s}$, $v = 10(2) - 4 = 16\text{ m s}^{-1}$.
15. **b:** Differentiate twice:
    $$v = 3t^2 - 12t + 20, \qquad a = 6t - 12$$
    Set $a = 0 \implies t = 2\text{ s}$. Substitute into $v$: $v(2) = 3(4) - 12(2) + 20 = 12 - 24 + 20 = 8\text{ m/s}$.

---

## Topic 2.2: Uniformly Accelerated Motion, Free Fall & Stopping Distance

### Full Detailed Explanation

#### Everyday Intuition
Drop a cricket ball from a balcony. In the first second, it falls about $5\text{ m}$. In the second second, it falls $15\text{ m}$. In the third second, it falls $25\text{ m}$! Notice how its speed grows by the *exact same chunk* ($+9.8\text{ m/s}$, roughly $+10\text{ m/s}$) every single second. That steady, unchanging rate of speed gain is **uniform acceleration**. Because the rate is constant, we don't need calculus every time—the **3 golden kinematic equations** (plus the $n$-th second formula!) handle almost every straight-line, braking, and free-fall problem in seconds!

#### Step-by-Step Concept Mechanism
1. **The 3 Golden Equations (VALID ONLY when acceleration $a$ is CONSTANT!):**
   - **Eq. 1 (velocity–time):** $v = u + at$ *(derived by integrating $dv = a\,dt$)*
   - **Eq. 2 (displacement–time):** $s = ut + \dfrac{1}{2}at^2$ *(derived from average velocity $\frac{u+v}{2}\cdot t$)*
   - **Eq. 3 (velocity–displacement):** $v^2 - u^2 = 2as$ *(eliminate $t$ between Eq. 1 and Eq. 2)*
   - **Eq. 4 (displacement in the $n$-th second alone):**
     $$s_n = s(n) - s(n - 1) = u + \frac{a}{2}(2n - 1)$$
     *(Note: numerically, $s_n$ is the displacement between $t = n - 1$ and $t = n$, e.g., $n = 3$ means from $t = 2\text{ s}$ to $t = 3\text{ s}$!)*
2. **Vertical Motion Under Gravity (Free Fall):**
   Pick ONE sign convention and stick to it for the whole question! Standard choice: **Upward $= +$, Downward $= -$** (so $a = -g \approx -9.8$ or $-10\text{ m s}^{-2}$).
   - **Dropped from rest** ($u = 0$, take downward $+$):
     - Speed after time $t$: $v = gt$.
     - Distance fallen in time $t$: $h = \dfrac{1}{2}gt^2 \implies t = \sqrt{\dfrac{2h}{g}}$.
     - Speed after falling height $h$: $v = \sqrt{2gh}$.
   - **Galileo's Odd-Number Ratio:** Equal time intervals $\Delta t$ from rest give consecutive distances in the ratio $1 : 3 : 5 : 7 : \dots$! (E.g., in $1\text{ s}, 2\text{ s}, 3\text{ s}$ from rest with $g = 10$: $5\text{ m}, 15\text{ m}, 25\text{ m}$.)
   - **Thrown vertically upward with speed $u$:**
     - Time to reach highest point: $t_{\text{up}} = \dfrac{u}{g}$.
     - Total time of flight (returning to launch height): $T = \dfrac{2u}{g}$.
     - Maximum height: $H_{\max} = \dfrac{u^2}{2g}$.
     - **Symmetry bonus:** At any intermediate height $h < H_{\max}$, the ball passes twice (at $t_1$ going up, $t_2$ coming down) with **equal speeds**, and **$t_1 + t_2 = T = \dfrac{2u}{g}$**!
3. **Stopping Distance & Reaction Time:**
   When a car moving at speed $u$ brakes with constant deceleration $a$ ($v = 0$):
   $$d_{\text{stop}} = \frac{u^2}{2a} \propto u^2$$
   Doubling your driving speed **quadruples** ($4\times$) your braking distance! And if a driver takes reaction time $t_r$ before hitting the brakes, total stopping distance $= u t_r + \dfrac{u^2}{2a}$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP22B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP22R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Free Fall Symmetry &amp; Galileo&#x2019;s Odd-Number Ratio (1 : 3 : 5)</text>
  <!-- Left: Free fall drop from rest -->
  <text x="128" y="52" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">Dropped from Rest (g = 10)</text>
  <line x1="115" y1="62" x2="115" y2="218" stroke="#64748B" stroke-width="1.5" stroke-dasharray="4,3"/>
  <circle cx="115" cy="66" r="5" fill="#B8860B"/>
  <text x="128" y="70" font-size="10.2" fill="currentColor">t = 0, u = 0</text>
  <circle cx="115" cy="83" r="5" fill="#2563EB"/>
  <text x="128" y="87" font-size="10.2" fill="currentColor">t = 1 s &#x2192; 5 m (1&#x00D7;)</text>
  <circle cx="115" cy="134" r="5" fill="#0F9D58"/>
  <text x="128" y="138" font-size="10.2" fill="currentColor">t = 2 s &#x2192; +15 m (3&#x00D7;)</text>
  <circle cx="115" cy="214" r="5" fill="#DC2626"/>
  <text x="128" y="218" font-size="10.2" fill="currentColor">t = 3 s &#x2192; +25 m (5&#x00D7;)</text>
  <!-- Bracket numbers on left -->
  <text x="98" y="78" text-anchor="end" font-size="10.5" font-weight="bold" fill="#2563EB">5 m</text>
  <text x="98" y="114" text-anchor="end" font-size="10.5" font-weight="bold" fill="#0F9D58">15 m</text>
  <text x="98" y="178" text-anchor="end" font-size="10.5" font-weight="bold" fill="#DC2626">25 m</text>
  <!-- Divider -->
  <line x1="278" y1="46" x2="278" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Vertical throw symmetry -->
  <text x="454" y="52" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0F9D58">Vertical Throw Symmetry</text>
  <line x1="330" y1="208" x2="585" y2="208" stroke="#64748B" stroke-width="1.6"/>
  <!-- Up and down arc (slightly separated horizontally for clarity) -->
  <path d="M 380 208 Q 454 20 528 208" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="340" y1="138" x2="570" y2="138" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="5,3"/>
  <text x="576" y="142" font-size="10.5" font-weight="bold" fill="#B8860B">h</text>
  <!-- Points -->
  <circle cx="454" cy="114" r="4.5" fill="#DC2626"/>
  <text x="454" y="96" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">Top: v = 0, a = -g</text>
  <text x="454" y="108" text-anchor="middle" font-size="9.8" fill="#64748B">H = u&#x00B2; / (2g)</text>
  <circle cx="408" cy="138" r="4" fill="#0F9D58"/>
  <circle cx="500" cy="138" r="4" fill="#0F9D58"/>
  <line x1="408" y1="138" x2="408" y2="112" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arrP22B)"/>
  <line x1="500" y1="138" x2="500" y2="164" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrP22R)"/>
  <text x="396" y="132" text-anchor="end" font-size="10.2" font-weight="bold" fill="#0F9D58">+v&#x2081; (t&#x2081;)</text>
  <text x="510" y="156" font-size="10.2" font-weight="bold" fill="#DC2626">-v&#x2081; (t&#x2082;)</text>
  <text x="454" y="226" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">t&#x2081; + t&#x2082; = T = 2u / g     |     h = &#x00BD; g t&#x2081; t&#x2082;</text>
</svg>

#### Formulas, Symbols & Conditions
- $v = u + at$, $s = ut + \dfrac{1}{2}at^2$, $v^2 = u^2 + 2as$, $s_n = u + \dfrac{a}{2}(2n - 1)$
  - $u$: initial velocity ($\text{m s}^{-1}$); $v$: final velocity ($\text{m s}^{-1}$); $a$: **constant** acceleration ($\text{m s}^{-2}$); $s$: **displacement** ($\text{m}$); $t$: time ($\text{s}$).
- Validity condition: Acceleration $a$ MUST be strictly constant (both magnitude AND direction!).
- Height symmetry trick: If a ball thrown upward passes height $h$ at times $t_1$ and $t_2$, then $T = t_1 + t_2$, $u = \dfrac{g(t_1 + t_2)}{2}$, and $h = \dfrac{1}{2}g t_1 t_2$.
- Stopping distance: $d_{\text{stop}} = \dfrac{u^2}{2a}$ (where $a > 0$ is the magnitude of retardation).

#### Common Mistakes & Traps
- **Using $v = u + at$ when $a$ varies with $t$ or $x$:** Whenever $a$ is a function of $t$ or $x$, you MUST integrate—never plug into $s = ut + \frac{1}{2}at^2$!
- **Saying $a = 0$ at the highest point of a vertical throw:** Velocity $v = 0$ for an instant, yet gravity STILL pulls downward, so **$a = -g \neq 0$**!
- **Forgetting that $s$ is *displacement*, not distance:** In $s = ut + \frac{1}{2}at^2$, dropping an object from a rising balloon ($u = +10\text{ m/s}$) to ground $75\text{ m}$ below gives **$s = -75\text{ m}$** (NOT $+75\text{ m}$!).
- **Confusing $s_n$ with $s(n)$:** Displacement *in the 3rd second* ($s_3$) is between $t = 2$ and $t = 3$, whereas displacement *in the first 3 seconds* ($s(3)$) is between $t = 0$ and $t = 3$.
- **Unit mismatch in bullet penetration problems:** Keep cm, mm, and m completely uniform when using $v^2 = u^2 + 2as$!

#### JEE Main Speed Shortcuts
- **Dropped-object water-tap trick:** If $N$ drops are positioned regularly when the 1st drop hits and the $N$-th just leaves, there are **$(N - 1)$ equal time gaps**! Distances fallen from top follow $1^2 : 2^2 : 3^2 : \dots : (N-1)^2$!
- **Bullet penetration fraction trick:** If a bullet loses $\frac{1}{k}$ of its speed in distance $x$, total stopping distance from start is $S_{\text{total}} = \dfrac{x}{1 - (1 - 1/k)^2}$; further distance is $S_{\text{total}} - x$. (E.g., loses $1/3$ in $4\text{ cm}$ $\implies$ speed is $2/3$, remaining KE is $4/9$, lost $5/9$ in $4\text{ cm} \implies$ remaining $4/9$ takes $4 \times \frac{4}{5} = 3.2\text{ cm}$!)
- **Time-free average-velocity check:** Under constant $a$, $s = \left(\dfrac{u + v}{2}\right)t$ often skips solving a quadratic!

### Solved Examples (Topic 2.2)

#### Example 1 (Basic: Car Braking to a Stop)
A car moving at $72\text{ km/h}$ brakes uniformly and stops in $4\text{ s}$. Find its deceleration and stopping distance.
- **Solution:**
  Convert unit first: $u = 72 \times \dfrac{5}{18} = 20\text{ m s}^{-1}$, $v = 0$, $t = 4\text{ s}$.
  - $a = \dfrac{v - u}{t} = \dfrac{0 - 20}{4} = \mathbf{-5\text{ m s}^{-2}}$ (deceleration $= 5\text{ m s}^{-2}$).
  - Stopping distance $s = \left(\dfrac{u + v}{2}\right)t = \dfrac{20 + 0}{2}\times 4 = \mathbf{40\text{ m}}$.

#### Example 2 (Basic: Ball Thrown Straight Up)
A ball is thrown vertically upward at $30\text{ m s}^{-1}$ ($g = 10\text{ m s}^{-2}$). Find (i) maximum height, (ii) total time of flight, and (iii) velocity at $t = 4\text{ s}$.
- **Solution:**
  - (i) $H_{\max} = \dfrac{u^2}{2g} = \dfrac{900}{20} = \mathbf{45\text{ m}}$.
  - (ii) $T = \dfrac{2u}{g} = \dfrac{60}{10} = \mathbf{6\text{ s}}$.
  - (iii) $v = u - gt = 30 - 10(4) = \mathbf{-10\text{ m s}^{-1}}$ ($10\text{ m s}^{-1}$ downward).

#### Example 3 (Intermediate: Dropping from a Rising Balloon)
A hot-air balloon rises steadily at $10\text{ m s}^{-1}$. When it is $75\text{ m}$ above the ground, a stone is gently released. Find the time the stone takes to hit the ground and the balloon's height then ($g = 10\text{ m s}^{-2}$).
- **Solution:**
  The stone inherits the balloon's upward velocity: $u = +10\text{ m/s}$, $a = -10\text{ m/s}^2$, displacement $s = -75\text{ m}$.
  $$-75 = 10t - 5t^2 \implies t^2 - 2t - 15 = 0 \implies (t - 5)(t + 3) = 0 \implies t = \mathbf{5\text{ s}}$$
  In those $5\text{ s}$, the balloon climbs another $10 \times 5 = 50\text{ m}$, reaching **$75 + 50 = 125\text{ m}$**!

#### Example 4 (Intermediate: Water Tap Drop Spacing)
Water drops fall at regular intervals from a tap $9.8\text{ m}$ high. When the 1st drop hits the floor, the 3rd drop just leaves the tap. Find the height of the 2nd drop above the floor ($g = 9.8\text{ m s}^{-2}$).
- **Solution:**
  Number of gaps $= 3 - 1 = 2$.
  Drop 1 fell full height $9.8\text{ m}$ in $2\Delta t$; Drop 2 has fallen for $1\Delta t$.
  Distance fallen from tap $\propto t^2$:
  $$h_2 = 9.8 \times \left(\frac{1}{2}\right)^2 = \frac{9.8}{4} = 2.45\text{ m}$$
  Height above floor $= 9.8 - 2.45 = \mathbf{7.35\text{ m}}$.

#### Example 5 (JEE Main Level: Two Balls Thrown with a Time Delay)
Two balls are thrown straight up from the same spot at $35\text{ m s}^{-1}$ with a gap of $3\text{ s}$ between throws ($g = 10\text{ m s}^{-2}$). At what height above the ground do they collide?
- **Solution:**
  Let ball 1 travel for time $t$; then ball 2 travels for $(t - 3)\text{ s}$. Equate their heights $y_1 = y_2$:
  $$35t - 5t^2 = 35(t - 3) - 5(t - 3)^2$$
  Expand RHS: $35t - 105 - 5(t^2 - 6t + 9) = 35t - 5t^2 + 30t - 150$.
  Cancel $35t - 5t^2$: $0 = 30t - 150 \implies t = 5\text{ s}$.
  Collision height: $y = 35(5) - 5(25) = 175 - 125 = \mathbf{50\text{ m}}$.

### Try These (Topic 2.2)

1. **[Conceptual]** A body starts from rest with uniform acceleration $a$. The ratio of distances covered in the 1st, 2nd, and 3rd seconds is:
   a) $1 : 2 : 3$
   b) $1 : 4 : 9$
   c) $1 : 3 : 5$
   d) $1 : 1 : 1$

2. **[Conceptual]** At the highest point of a ball thrown vertically upward, its velocity and acceleration are:
   a) $v = 0,\ a = 0$
   b) $v = 0,\ a = g$ downward
   c) $v = g,\ a = 0$
   d) $v = u,\ a = g$ upward

3. **[Conceptual]** If a car's speed is tripled, its minimum braking distance (with the same constant deceleration) becomes:
   a) $3$ times
   b) $6$ times
   c) $9$ times
   d) $\sqrt{3}$ times

4. **[Conceptual]** A stone dropped from height $h$ takes time $T$ to reach the ground. At time $T/2$, its height above the ground is:
   a) $h/2$
   b) $h/4$
   c) $3h/4$
   d) $2h/3$

5. **[Conceptual]** A body moves from rest with constant acceleration $4\text{ m s}^{-2}$. The distance covered in the **4th second** alone is:
   a) $32\text{ m}$
   b) $14\text{ m}$
   c) $18\text{ m}$
   d) $16\text{ m}$

6. **[Conceptual]** Two bodies of masses $1\text{ kg}$ and $10\text{ kg}$ are dropped from the same height in vacuum. The ratio of their times to reach the ground is:
   a) $1 : 10$
   b) $10 : 1$
   c) $1 : 1$
   d) $1 : \sqrt{10}$

7. **[Conceptual]** A ball thrown vertically upward stays in the air for $8\text{ s}$ ($g = 10\text{ m s}^{-2}$). Its initial speed was:
   a) $20\text{ m s}^{-1}$
   b) $40\text{ m s}^{-1}$
   c) $80\text{ m s}^{-1}$
   d) $10\text{ m s}^{-1}$

8. **[Conceptual]** If a particle passes a height $h$ at $t_1 = 2\text{ s}$ and $t_2 = 6\text{ s}$ during vertical throw ($g = 10\text{ m s}^{-2}$), the value of $h$ is:
   a) $40\text{ m}$
   b) $60\text{ m}$
   c) $80\text{ m}$
   d) $120\text{ m}$

9. **[Conceptual]** The constant-acceleration equations ($v = u + at$, $s = ut + \frac{1}{2}at^2$) are valid ONLY when:
   a) velocity is constant
   b) acceleration is constant in magnitude and direction
   c) speed is constant
   d) time is less than $10\text{ s}$

10. **[Conceptual]** A body starting from rest attains speed $v$ after covering distance $s$ with constant acceleration. Its speed after covering distance $4s$ from rest is:
    a) $2v$
    b) $4v$
    c) $\sqrt{2}\,v$
    d) $16v$

11. **[JEE Main 2026 Jan — 23 Jan Shift 2]** A paratrooper jumps from an aeroplane, falls freely for $2\text{ s}$, then opens a parachute and starts decelerating uniformly at $3\text{ m/s}^2$. At a height of $10\text{ m}$ from the ground, the speed of the paratrooper is $5\text{ m/s}$. The initial height of the aeroplane is ($g = 10\text{ m/s}^2$):
    a) $82.5\text{ m}$
    b) $20\text{ m}$
    c) $62.5\text{ m}$
    d) $92.5\text{ m}$

12. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Water drops fall from a tap onto the floor $5\text{ m}$ below at regular intervals of time. The first drop strikes the floor when the sixth drop begins to fall. The height of the fourth drop above the ground at that instant is ($g = 10\text{ m/s}^2$):
    a) $4.2\text{ m}$
    b) $2.5\text{ m}$
    c) $4.0\text{ m}$
    d) $3.8\text{ m}$

13. **[JEE Main 2023 Apr — 06 Apr Shift 2]** A particle starts with an initial velocity of $10.0\text{ m s}^{-1}$ along the $x$-direction and accelerates uniformly at $2.0\text{ m s}^{-2}$. The time taken to reach a velocity of $60.0\text{ m s}^{-1}$ is:
    a) $25\text{ s}$
    b) $3\text{ s}$
    c) $6\text{ s}$
    d) $30\text{ s}$

14. **[JEE Main 2024 Jan — 27 Jan Shift 2]** A body falling freely from rest under gravity passes two points $A$ and $B$ separated by $80\text{ m}$ in $2\text{ s}$. The distance of the upper point $A$ from the starting point is ($g = 10\text{ m s}^{-2}$):
    a) $35\text{ m}$
    b) $45\text{ m}$
    c) $55\text{ m}$
    d) $60\text{ m}$

15. **[JEE Main 2024 Jan — 27 Jan Shift 2]** A bullet fired into a fixed target loses one-third of its velocity after traveling $4\text{ cm}$. It penetrates a further $D \times 10^{-3}\text{ m}$ before coming to rest (assuming constant retardation). The value of $D$ is:
    a) $2$
    b) $5$
    c) $3$
    d) $32$

### Answer Key (Topic 2.2)
1. c
2. b
3. c
4. c
5. b
6. c
7. b
8. b
9. b
10. a
11. d
12. a
13. a
14. b
15. d

### Step-by-Step Solutions (Topic 2.2)
1. **c:** Galileo's odd-number rule: $s_n = \frac{a}{2}(2n - 1) \implies 1 : 3 : 5$.
2. **b:** Velocity momentarily hits $0$, while gravitational acceleration stays $g$ downward.
3. **c:** $d_{\text{stop}} = \frac{u^2}{2a} \propto u^2$, so tripling speed gives $3^2 = 9\times$ distance.
4. **c:** In time $T/2$, it falls $\frac{1}{2}g(T/2)^2 = h/4$, leaving height $h - h/4 = 3h/4$ above ground.
5. **b:** $s_4 = 0 + \frac{4}{2}(2\times 4 - 1) = 2 \times 7 = 14\text{ m}$.
6. **c:** Free fall time $T = \sqrt{2h/g}$ is completely independent of mass: $1 : 1$.
7. **b:** $T = \frac{2u}{g} \implies u = \frac{10 \times 8}{2} = 40\text{ m s}^{-1}$.
8. **b:** Use the symmetry formula $h = \frac{1}{2}g t_1 t_2 = \frac{1}{2}(10)(2)(6) = 60\text{ m}$.
9. **b:** Kinematic equations require constant acceleration vector $\vec{a}$.
10. **a:** $v^2 = 2as \implies v \propto \sqrt{s}$. At $4s$, speed is $\sqrt{4}\,v = 2v$.
11. **d:** Split into two constant-acceleration stages:
    - Stage 1 (free fall, $2\text{ s}$): $h_1 = \frac{1}{2}(10)(2)^2 = 20\text{ m}$; speed at opening $v_1 = 0 + 10(2) = 20\text{ m/s}$.
    - Stage 2 (deceleration $a = -3\text{ m/s}^2$ down to $v_2 = 5\text{ m/s}$):
      $$5^2 = 20^2 + 2(-3)h_2 \implies 6h_2 = 400 - 25 = 375 \implies h_2 = 62.5\text{ m}$$
    - Total height: $H = h_1 + h_2 + 10 = 20 + 62.5 + 10 = 92.5\text{ m}$.
12. **a:** When drop 1 hits, drop 6 starts, so there are $6 - 1 = 5$ equal time gaps!
    Drop 4 has been falling for $6 - 4 = 2$ gaps out of $5$.
    Distance fallen by drop 4 from tap: $s_4 = 5 \times \left(\frac{2}{5}\right)^2 = 5 \times \frac{4}{25} = 0.8\text{ m}$.
    Height above ground $= 5 - 0.8 = 4.2\text{ m}$.
13. **a:** $v = u + at \implies 60 = 10 + 2t \implies t = 25\text{ s}$.
14. **b:** Take downward as positive for segment $AB$ ($s = 80\text{ m}, t = 2\text{ s}, a = 10\text{ m/s}^2$):
    $$80 = v_A(2) + \frac{1}{2}(10)(2)^2 \implies 80 = 2v_A + 20 \implies v_A = 30\text{ m/s}$$
    From starting point ($u = 0$) to $A$: $v_A^2 = 2gh \implies h = \dfrac{900}{20} = 45\text{ m}$.
15. **d:** After $4\text{ cm}$, speed is $v_1 = \frac{2}{3}u$. Using $v^2 - u^2 = 2as$ (retardation magnitude $a$):
    - First $4\text{ cm}$: $\frac{4}{9}u^2 - u^2 = -2a(4) \implies \frac{5}{9}u^2 = 8a$.
    - Remaining distance $x$ to rest: $0 - \frac{4}{9}u^2 = -2ax \implies \frac{4}{9}u^2 = 2ax$.
    Divide: $\dfrac{x}{4} = \dfrac{4}{5} \implies x = 3.2\text{ cm} = 0.032\text{ m} = 32 \times 10^{-3}\text{ m}$. So $D = 32$.

---

## Topic 2.3: Position–Time, Velocity–Time & Acceleration–Time Graphs

### Full Detailed Explanation

#### Everyday Intuition
Imagine plotting your morning walk on graph paper. Instead of memorizing equations, a graph lets you *see* the entire story in a single glance: a steep uphill line means you ran fast; a flat horizontal line means you stopped to tie your shoelace; a line sloping downward means you walked back toward home! In JEE Main, graph questions are the easiest marks in Kinematics once you memorize just **two words**: **Slope** (go down the ladder $x \to v \to a$) and **Area** (go up the ladder $a \to v \to x$)!

#### Step-by-Step Concept Mechanism
1. **Position–Time ($x$-$t$) Graph:**
   - **Slope** $= \dfrac{\Delta x}{\Delta t} =$ **instantaneous velocity $v$**.
   - Horizontal line $\implies$ at rest ($v = 0$).
   - Straight tilted line $\implies$ constant velocity ($a = 0$).
   - Curve bending **upward** (concave up, smiley $\smile$) $\implies a > 0$; bending **downward** (frowny $\frown$) $\implies a < 0$.
   - **Forbidden $x$-$t$ graphs:** A vertical line (infinite speed!) or a loop that cuts a vertical time line twice (one particle cannot sit at two places at the same instant!).
2. **Velocity–Time ($v$-$t$) Graph:**
   - **Slope** $= \dfrac{\Delta v}{\Delta t} =$ **acceleration $a$**.
   - **Signed area** under curve ($A_{\text{above}} - A_{\text{below}}$) $=$ **displacement $\Delta x$**.
   - **Unsigned (total) area** ($A_{\text{above}} + A_{\text{below}}$) $=$ **distance traveled**!
   - *(This is a classic JEE statement trap: area under $v$-$t$ gives **displacement**, NOT always distance!)*
3. **Acceleration–Time ($a$-$t$) Graph:**
   - **Area** under curve $=$ **change in velocity** ($\Delta v = v_f - v_i$, NOT final velocity unless $v_i = 0$!).
4. **Special Graph — $v^2$ vs $x$ Graph:**
   Look at $v^2 = u^2 + 2ax$! Compare with $y = mx + c$:
   - It is a straight line with **$y$-intercept $= u^2$** and **slope $= 2a$**!
   - So acceleration $a = \dfrac{\text{slope of } (v^2\text{-}x)}{2}$ instantly!
5. **Reading Non-Linear $x(t)$ Equations Without Plotting:**
   - Compute $v(t) = x'(t)$ and $a(t) = x''(t)$.
   - Turning points: roots of $v(t) = 0$.
   - Zero-acceleration points (inflection points): roots of $a(t) = 0$.
   - Implicit time relation $t = \alpha x^2 + \beta x$: differentiate w.r.t. $t$ to get $1 = (2\alpha x + \beta)v \implies v = \dfrac{1}{2\alpha x + \beta}$. Differentiate again w.r.t. $t$:
     $$a = \frac{dv}{dt} = \frac{-2\alpha v}{(2\alpha x + \beta)^2} = -2\alpha v^3$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP23S" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#64748B"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">The Three Motion Graphs: Slope Goes Right, Area Goes Left</text>
  <!-- Panel 1: x-t -->
  <rect x="20" y="42" width="186" height="148" rx="6" fill="none" stroke="#2563EB" stroke-width="1.2"/>
  <text x="113" y="60" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">x - t Graph</text>
  <line x1="42" y1="164" x2="188" y2="164" stroke="#64748B" stroke-width="1.3" marker-end="url(#arrP23S)"/>
  <line x1="42" y1="164" x2="42" y2="74" stroke="#64748B" stroke-width="1.3" marker-end="url(#arrP23S)"/>
  <path d="M 42 164 Q 100 160 168 82" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <text x="184" y="177" font-size="10" fill="currentColor">t</text>
  <text x="30" y="82" font-size="10" fill="currentColor">x</text>
  <text x="113" y="183" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Slope = v</text>
  <!-- Panel 2: v-t -->
  <rect x="227" y="42" width="186" height="148" rx="6" fill="none" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="320" y="60" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0F9D58">v - t Graph</text>
  <polygon points="249,134 319,92 355,134" fill="#0F9D58" fill-opacity="0.16"/>
  <polygon points="355,134 385,158 385,134" fill="#DC2626" fill-opacity="0.18"/>
  <line x1="249" y1="134" x2="395" y2="134" stroke="#64748B" stroke-width="1.3" marker-end="url(#arrP23S)"/>
  <line x1="249" y1="166" x2="249" y2="74" stroke="#64748B" stroke-width="1.3" marker-end="url(#arrP23S)"/>
  <polyline points="249,134 319,92 385,158" fill="none" stroke="#0F9D58" stroke-width="2.4"/>
  <text x="296" y="124" font-size="10" font-weight="bold" fill="#0F9D58">+A&#x2081;</text>
  <text x="366" y="149" font-size="10" font-weight="bold" fill="#DC2626">-A&#x2082;</text>
  <text x="320" y="183" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#0F9D58">Slope = a  |  A&#x2081;-A&#x2082; = &#x0394;x</text>
  <!-- Panel 3: a-t -->
  <rect x="434" y="42" width="186" height="148" rx="6" fill="none" stroke="#DC2626" stroke-width="1.2"/>
  <text x="527" y="60" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">a - t Graph</text>
  <rect x="458" y="102" width="84" height="58" fill="#DC2626" fill-opacity="0.14"/>
  <line x1="458" y1="160" x2="602" y2="160" stroke="#64748B" stroke-width="1.3" marker-end="url(#arrP23S)"/>
  <line x1="458" y1="164" x2="458" y2="74" stroke="#64748B" stroke-width="1.3" marker-end="url(#arrP23S)"/>
  <polyline points="458,102 542,102 542,160" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <text x="500" y="135" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">&#x0394;v = Area</text>
  <text x="527" y="183" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">Area = v&#x1D4C1; - v&#x1D62;</text>
  <!-- Bottom summary bar -->
  <rect x="20" y="200" width="600" height="30" rx="6" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1"/>
  <text x="320" y="219" text-anchor="middle" font-size="10.8" font-weight="bold" fill="currentColor">Distance = |A&#x2081;| + |A&#x2082;|    |    Displacement = A&#x2081; - A&#x2082;    |    Slope of (v&#x00B2; vs x) = 2a</text>
</svg>

#### Formulas, Symbols & Conditions
- Slope of $x$-$t$ $= v$; Slope of $v$-$t$ $= a$.
- Signed area of $v$-$t$ $= \Delta x = x_f - x_i$; Total unsigned area of $v$-$t$ $= \text{distance}$.
- Signed area of $a$-$t$ $= \Delta v = v_f - v_i$.
- Straight $v^2$-$x$ graph: $v^2 = u^2 + 2ax \implies a = \frac{1}{2}\text{slope}$.
- Relation $t = \alpha x^2 + \beta x \implies a = -2\alpha v^3$ (retardation $= 2\alpha v^3$ for $\alpha > 0$).

#### Common Mistakes & Traps
- **Saying "Area under $v$-$t$ gives distance":** Strictly, signed area gives **displacement**! It equals distance *only* when the velocity graph never crosses below the time axis.
- **Saying "Area under $a$-$t$ gives velocity":** It gives **change in velocity** ($\Delta v = v_f - v_i$). Always add initial velocity $v_i$!
- **Reading $v$-$t$ zero crossing as stopping permanently:** When $v(t)$ crosses zero from $+$ to $-$, the object reverses direction at that instant—it reaches its **farthest point**!
- **Forgetting negative time is unphysical for a start at $t = 0$:** When solving $v(t) = 0$ for a particle starting at $t = 0$, ignore negative $t$ roots.
- **Misreading slope of $x$-$t$ for steeper vs flatter:** On an $x$-$t$ graph, a steeper line means *faster* speed (NOT higher acceleration!).

#### JEE Main Speed Shortcuts
- **Check $v$-$x$ linearity:** If $v = kx + c$, then $a = v\dfrac{dv}{dx} = k(kx + c)$, so the $a$-$x$ graph is also linear!
- **Count crossing points by comparing signs:** Whenever $v$-$t$ graph changes sign (from $+$ to $-$), compute displacement as $A_+ - A_-$ and distance as $A_+ + A_-$ right away.
- **For $x(t) = \alpha t^3 + \beta t^2 + \dots$**, quickly test turning points ($x' = 0$) and acceleration sign ($x''$) to eliminate 3 options in 15 seconds.

### Solved Examples (Topic 2.3)

#### Example 1 (Basic: Reading a $v$-$t$ Triangle and Rectangle)
A car accelerates uniformly from $0$ to $20\text{ m/s}$ in $4\text{ s}$, cruises at $20\text{ m/s}$ for $6\text{ s}$, and brakes uniformly to rest in $5\text{ s}$. Find total displacement using the $v$-$t$ graph.
- **Solution:**
  The $v$-$t$ graph is a trapezium with parallel sides $b_1 = 6\text{ s}$ (top) and $b_2 = 4 + 6 + 5 = 15\text{ s}$ (bottom), and height $h = 20\text{ m/s}$:
  $$\text{Area} = \frac{1}{2}(b_1 + b_2)h = \frac{1}{2}(6 + 15)(20) = \mathbf{210\text{ m}}$$

#### Example 2 (Basic: Distance vs Displacement from Signed Areas)
In a $v$-$t$ graph, a particle moves at $+10\text{ m/s}$ for $4\text{ s}$ and then at $-5\text{ m/s}$ for $4\text{ s}$. Find its displacement and total distance.
- **Solution:**
  - $A_1 = (+10)(4) = +40\text{ m}$.
  - $A_2 = (-5)(4) = -20\text{ m}$.
  - Displacement $= 40 - 20 = \mathbf{+20\text{ m}}$.
  - Total distance $= \lvert 40 \rvert + \lvert -20 \rvert = \mathbf{60\text{ m}}$.

#### Example 3 (Intermediate: Change in Velocity from an $a$-$t$ Graph)
A particle starts with $v_0 = 4\text{ m/s}$. Its acceleration increases linearly from $0$ to $6\text{ m/s}^2$ over $4\text{ s}$. Find its velocity at $t = 4\text{ s}$.
- **Solution:**
  Area under the $a$-$t$ triangle $= \dfrac{1}{2}(4)(6) = 12\text{ m/s} = \Delta v$.
  $$v(4) = v_0 + \Delta v = 4 + 12 = \mathbf{16\text{ m/s}}$$

#### Example 4 (Intermediate: Acceleration from a $v^2$-$x$ Graph)
A straight-line plot of $v^2$ (in $\text{m}^2/\text{s}^2$) versus $x$ (in m) passes through $(0, 20)$ and $(10, 40)$. Find the initial speed and acceleration.
- **Solution:**
  Compare with $v^2 = u^2 + 2ax$:
  - Intercept $u^2 = 20 \implies u = 2\sqrt{5}\text{ m/s}$.
  - Slope $= \dfrac{40 - 20}{10 - 0} = 2 = 2a \implies a = \mathbf{1\text{ m/s}^2}$.

#### Example 5 (JEE Main Level: Instantaneous Turning Point & Acceleration Analysis)
For $x(t) = 2t^3 - 9t^2 + 12t$ (for $t \ge 0$), find when the particle reverses direction and the distance traveled in the first $2\text{ s}$.
- **Solution:**
  $v(t) = 6t^2 - 18t + 12 = 6(t - 1)(t - 2)$. Turning points occur at $t = 1\text{ s}$ and $t = 2\text{ s}$.
  Positions: $x(0) = 0$, $x(1) = 2 - 9 + 12 = 5\text{ m}$, $x(2) = 16 - 36 + 24 = 4\text{ m}$.
  Distance in $[0, 2] = \lvert 5 - 0 \rvert + \lvert 4 - 5 \rvert = 5 + 1 = \mathbf{6\text{ m}}$.

### Try These (Topic 2.3)

1. **[Conceptual]** The slope of a position–time ($x$-$t$) graph at any instant represents:
   a) acceleration
   b) instantaneous velocity
   c) displacement
   d) momentum

2. **[Conceptual]** A horizontal straight line parallel to the time axis on a $v$-$t$ graph (above $v = 0$) indicates:
   a) particle at rest
   b) uniform velocity ($a = 0$)
   c) uniform acceleration
   d) decreasing velocity

3. **[Conceptual]** Which of the following graphs is physically IMPOSSIBLE for 1D motion?
   a) Straight tilted $x$-$t$ line
   b) Parabolic $x$-$t$ curve
   c) Circle in a position–time ($x$-$t$) plot
   d) Negative sloped $v$-$t$ line

4. **[Conceptual]** On a $v$-$t$ graph, a particle has area $+15\text{ m}$ above the $t$-axis and area $-10\text{ m}$ below the $t$-axis. The distance and displacement are respectively:
   a) $5\text{ m}$ and $25\text{ m}$
   b) $25\text{ m}$ and $5\text{ m}$
   c) $25\text{ m}$ and $25\text{ m}$
   d) $5\text{ m}$ and $5\text{ m}$

5. **[Conceptual]** A straight line in a $v^2$ vs $x$ graph has slope $10\text{ m s}^{-2}$. The acceleration of the particle is:
   a) $10\text{ m s}^{-2}$
   b) $20\text{ m s}^{-2}$
   c) $5\text{ m s}^{-2}$
   d) $\sqrt{10}\text{ m s}^{-2}$

6. **[Conceptual]** The area under an acceleration–time ($a$-$t$) graph between $t = 0$ and $t = 5\text{ s}$ equals $20\text{ m/s}$. If the initial velocity was $5\text{ m/s}$, the velocity at $t = 5\text{ s}$ is:
   a) $15\text{ m/s}$
   b) $20\text{ m/s}$
   c) $25\text{ m/s}$
   d) $4\text{ m/s}$

7. **[Conceptual]** A ball is thrown vertically upward and caught back at the same point. Its $v$-$t$ graph (upward $+$) is:
   a) a horizontal line
   b) a single straight line with negative slope crossing the $t$-axis once
   c) a V-shaped graph
   d) a parabola

8. **[Conceptual]** A curved $x$-$t$ graph bends downward (concave down, like an upside-down bowl). This means:
   a) velocity is constant
   b) acceleration is negative ($a < 0$)
   c) acceleration is positive ($a > 0$)
   d) particle is at rest

9. **[Conceptual]** If an object starts from rest and $a(t) = 2\text{ m/s}^2$ for $4\text{ s}$ then $a = 0$ for $6\text{ s}$, its speed at $t = 10\text{ s}$ is:
   a) $0\text{ m/s}$
   b) $8\text{ m/s}$
   c) $12\text{ m/s}$
   d) $20\text{ m/s}$

10. **[Conceptual]** The velocity–time graph of a body moving with uniform retardation and starting with $u > 0$ crosses the $t$-axis at $t_0$. At $t = t_0$:
    a) acceleration is zero
    b) displacement from start is maximum (in $+x$ direction)
    c) speed is maximum
    d) position returns to zero

11. **[JEE Main 2023 Apr — 08 Apr Shift 2]** Statement I: Area under velocity–time graph gives the distance traveled by the body in a given time.
    Statement II: Area under acceleration–time graph is equal to the change in velocity in the given time.
    Choose the correct answer:
    a) Both Statement I and Statement II are true
    b) Both Statement I and Statement II are false
    c) Statement I is correct but Statement II is false
    d) Statement I is incorrect but Statement II is true

12. **[JEE Main 2023 Apr — 12 Apr Shift 1]** Statement I: A truck and a car moving with the same kinetic energy are brought to rest by brakes providing equal retarding forces. Both come to rest in equal distances.
    Statement II: A car moving towards east takes a turn and moves towards north, with speed unchanged. The acceleration of the car is zero.
    Choose the correct answer:
    a) Statement I is correct but Statement II is incorrect
    b) Statement I is incorrect but Statement II is correct
    c) Both Statement I and Statement II are correct
    d) Both Statement I and Statement II are incorrect

13. **[JEE Main 2026 Jan — 28 Jan Shift 2]** A particle starts moving from time $t = 0$ and its coordinate is given as $x(t) = 4t^3 - 3t$.
    (A) The particle returns to the origin $0.866$ units later.
    (B) The particle is $1$ unit away from the origin at its turning point.
    (C) Acceleration of the particle is non-negative (for $t \ge 0$).
    (D) The particle is $0.5$ units away from the origin at its turning point.
    (E) Particle never turns back as acceleration is non-negative.
    Choose the correct option:
    a) A, B, C Only
    b) C, E Only
    c) A, C Only
    d) A, C, D Only

14. **[JEE Main 2024 Jan — 31 Jan Shift 1]** The relation between time $t$ and distance $x$ is $t = \alpha x^2 + \beta x$, where $\alpha$ and $\beta$ are constants. The relation between acceleration ($a$) and velocity ($v$) is:
    a) $a = -2\alpha v^3$
    b) $a = -5\alpha v^5$
    c) $a = -3\alpha v^2$
    d) $a = -4\alpha v^4$

15. **[JEE Main 2024 Jan — 01 Feb Shift 2]** A particle initially at rest starts moving from $x = 0$ along the $x$-axis with velocity varying as $v = 4\sqrt{x}\text{ m/s}$. The acceleration of the particle is:
    a) $4\text{ m s}^{-2}$
    b) $8\text{ m s}^{-2}$
    c) $12\text{ m s}^{-2}$
    d) $16\text{ m s}^{-2}$

### Answer Key (Topic 2.3)
1. b
2. b
3. c
4. b
5. c
6. c
7. b
8. b
9. b
10. b
11. d
12. a
13. a
14. a
15. b

### Step-by-Step Solutions (Topic 2.3)
1. **b:** $\dfrac{dx}{dt}$ is the slope of the $x$-$t$ graph, which equals instantaneous velocity.
2. **b:** Constant non-zero $v$ means uniform velocity and zero slope ($a = 0$).
3. **c:** A circle assigns two different positions $x$ to the same time $t$, which is physically impossible.
4. **b:** Distance $= 15 + 10 = 25\text{ m}$; Displacement $= 15 - 10 = 5\text{ m}$.
5. **c:** From $v^2 = u^2 + 2ax$, slope $= 2a = 10 \implies a = 5\text{ m s}^{-2}$.
6. **c:** $\Delta v = 20\text{ m/s}$, so $v(5) = v_0 + \Delta v = 5 + 20 = 25\text{ m/s}$.
7. **b:** $v(t) = u - gt$ is a straight line with slope $-g$ crossing zero at $t = u/g$.
8. **b:** Concave-down curve means slope $v$ is steadily decreasing, so $a = dv/dt < 0$.
9. **b:** Area under $a$-$t$ is $2(4) + 0(6) = 8\text{ m/s}$, so $v(10) = 0 + 8 = 8\text{ m/s}$.
10. **b:** Before $t_0$, $v > 0$ (moving forward); after $t_0$, $v < 0$ (reversing), so $x$ peaks at $t_0$.
11. **d:** Signed area under a $v$-$t$ graph gives **displacement**, not always distance (Statement I is false). Area under an $a$-$t$ graph equals $\int a\,dt = \Delta v$, the change in velocity (Statement II is true).
12. **a:** By stopping work $F\cdot d = \Delta K$, equal kinetic energy $K$ and equal retarding force $F$ give equal stopping distances $d$ (Statement I is true). Turning from East to North changes the **direction** of velocity, so $\vec{a} \neq \vec{0}$ even at constant speed (Statement II is false).
13. **a:** Differentiate $x(t) = 4t^3 - 3t$: $v(t) = 12t^2 - 3$, $a(t) = 24t$.
    - (A) $x(t) = t(4t^2 - 3) = 0 \implies t = \sqrt{3}/2 \approx 0.866$ units (TRUE).
    - (B) Turning point at $v = 0 \implies 12t^2 = 3 \implies t = 0.5$. Then $x(0.5) = 4(0.125) - 1.5 = -1$, so distance from origin $= 1$ unit (TRUE).
    - (C) For $t \ge 0$, $a(t) = 24t \ge 0$ (TRUE).
    - (D) Distance is $1$, not $0.5$ (FALSE).
    - (E) It *does* turn back at $t = 0.5$ (FALSE).
    Correct: A, B, C Only.
14. **a:** Differentiate $t = \alpha x^2 + \beta x$ w.r.t. $t$:
    $$1 = (2\alpha x + \beta)\frac{dx}{dt} = (2\alpha x + \beta)v \implies 2\alpha x + \beta = \frac{1}{v}$$
    Differentiate again w.r.t. $t$:
    $$2\alpha v = -\frac{1}{v^2}\frac{dv}{dt} \implies a = \frac{dv}{dt} = -2\alpha v^3$$
15. **b:** Square both sides: $v^2 = 16x$. Compare with $v^2 = u^2 + 2ax$ (or differentiate $2v\,dv/dx = 16$):
    $$2a = 16 \implies a = 8\text{ m s}^{-2}$$


---

## Topic 2.4: Relative Velocity in 1D and 2D (Trains, River–Boat & Escalator)

### Full Detailed Explanation

#### Everyday Intuition
Have you ever walked **up a moving airport escalator**? When you walk on the moving belt, the ground sees your speed equal to *your walking speed + the escalator's speed*! Now imagine swimming straight across a flowing river toward the opposite tree. Even though you keep pointing straight across, the river current pushes you sideways downstream, so you land diagonally across the bank! That simple vector addition/subtraction—comparing how one moving object looks *from another moving object*—is **relative velocity**.

#### Step-by-Step Concept Mechanism
1. **The One Master Equation (Works in 1D, 2D, and 3D!):**
   The velocity of object $A$ **with respect to (as seen by)** object $B$ is:
   $$\vec{v}_{A/B} = \vec{v}_{A/G} - \vec{v}_{B/G}$$
   (Here $G$ means the stationary ground.)
   Notice the neat **reversal rule**: $\vec{v}_{G/B} = -\vec{v}_{B/G}$!
   And to switch back to the ground frame: $\vec{v}_{A/G} = \vec{v}_{A/B} + \vec{v}_{B/G}$.
2. **1D Relative Velocity (Trains & Cars on Parallel Tracks):**
   Pick $+x$ as forward (say, North):
   - **Same direction:** Relative speed $= \lvert v_A - v_B \rvert$ (smaller!).
   - **Opposite directions:** Relative speed $= v_A + v_B$ (larger! Passing trains zoom past super fast!).
   - **Crossing length rule:**
     - Train $A$ (length $l_A$) completely passing train $B$ (length $l_B$): $t = \dfrac{l_A + l_B}{v_{\text{rel}}}$.
     - A **passenger** (point!) in train $A$ seeing train $B$ pass: $t = \dfrac{l_B}{v_{\text{rel}}}$ (only the *other* train's length!).
     - Train of length $l$ crossing a tunnel/bridge of length $L$: $t = \dfrac{l + L}{v}$.
3. **2D River–Boat Problems (River width $d$, flow $\vec{v}_r$ along $+x$, boat still-water speed $v_b$):**
   Suppose the boat points at angle $\theta$ measured from the perpendicular line across the bank (upstream):
   - Velocity **across** the river ($y$-component): $v_y = v_b \cos\theta$.
   - Crossing time: $t = \dfrac{d}{v_b \cos\theta}$.
   - Net velocity **along** the river ($x$-component): $v_x = v_r - v_b \sin\theta$.
   - **Drift** (sideways push downstream): $x = (v_r - v_b \sin\theta)\,t$.
   - **Case A — Minimum Crossing Time:** Make $\cos\theta = 1 \implies \theta = 0^\circ$ (aim **straight perpendicular** to the bank!).
     $$t_{\min} = \frac{d}{v_b}, \qquad \text{drift} = v_r \cdot \frac{d}{v_b}$$
   - **Case B — Shortest Path (Zero Drift, straight across!):** Only possible if **$v_b > v_r$**. Make $v_x = 0 \implies \sin\theta = \dfrac{v_r}{v_b}$ (aim slightly upstream!).
     $$t = \frac{d}{\sqrt{v_b^2 - v_r^2}}$$
4. **Escalator / Walking-on-Conveyor Trick:**
   If walking alone takes $t_1$ ($v_m = L/t_1$) and standing on the moving escalator takes $t_2$ ($v_e = L/t_2$), then walking *with* the moving escalator adds speeds ($v_m + v_e$), giving:
   $$t = \frac{L}{L/t_1 + L/t_2} = \frac{t_1 t_2}{t_1 + t_2}$$
5. **Relative Acceleration & Ball Dropped from Moving Plane:**
   A packet dropped from a plane flying horizontally inherits the plane's horizontal speed $u_x$. Relative to the plane, horizontal velocity cancels out ($\Delta v_x = 0$), so the pilot sees the packet fall **straight vertically downward**!

<svg viewBox="0 0 640 248" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP24B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP24G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP24R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="240" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">River&#x2013;Boat Crossing: Shortest Time vs Zero-Drift Path</text>
  <!-- Left river: Shortest time -->
  <rect x="26" y="54" width="276" height="126" fill="#2563EB" fill-opacity="0.06" stroke="#64748B" stroke-width="1.3"/>
  <line x1="26" y1="54" x2="302" y2="54" stroke="#64748B" stroke-width="2.2"/>
  <line x1="26" y1="180" x2="302" y2="180" stroke="#64748B" stroke-width="2.2"/>
  <text x="164" y="47" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">1. Minimum Time (aim 90&#x00B0; to bank)</text>
  <!-- Boat aim vb straight up -->
  <line x1="90" y1="180" x2="90" y2="62" stroke="#0F9D58" stroke-width="2.5" marker-end="url(#arrP24G)"/>
  <!-- River flow vr right -->
  <line x1="90" y1="115" x2="176" y2="115" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP24B)"/>
  <!-- Resultant path -->
  <line x1="90" y1="180" x2="195" y2="58" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5,3" marker-end="url(#arrP24R)"/>
  <text x="78" y="122" text-anchor="end" font-size="10.5" font-weight="bold" fill="#0F9D58">v&#x1D47;</text>
  <text x="135" y="132" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">v&#x02B3;</text>
  <text x="168" y="100" font-size="10.2" font-weight="bold" fill="#DC2626">v_net</text>
  <text x="142" y="198" text-anchor="middle" font-size="10.2" fill="currentColor">drift = v&#x02B3;&#x00B7;(d/v&#x1D47;)</text>
  <text x="164" y="219" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#0F9D58">t_min = d / v&#x1D47;</text>
  <!-- Right river: Zero drift -->
  <rect x="338" y="54" width="276" height="126" fill="#0F9D58" fill-opacity="0.06" stroke="#64748B" stroke-width="1.3"/>
  <line x1="338" y1="54" x2="614" y2="54" stroke="#64748B" stroke-width="2.2"/>
  <line x1="338" y1="180" x2="614" y2="180" stroke="#64748B" stroke-width="2.2"/>
  <text x="476" y="47" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0F9D58">2. Zero Drift (aim upstream, v&#x1D47; &gt; v&#x02B3;)</text>
  <!-- Boat aim upstream left -->
  <line x1="490" y1="180" x2="412" y2="62" stroke="#0F9D58" stroke-width="2.5" marker-end="url(#arrP24G)"/>
  <!-- River flow vr right from tip -->
  <line x1="412" y1="62" x2="486" y2="62" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP24B)"/>
  <!-- Net path straight across -->
  <line x1="490" y1="180" x2="490" y2="62" stroke="#DC2626" stroke-width="2.6" stroke-dasharray="5,3" marker-end="url(#arrP24R)"/>
  <text x="436" y="128" text-anchor="end" font-size="10.5" font-weight="bold" fill="#0F9D58">v&#x1D47;</text>
  <text x="450" y="76" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#2563EB">v&#x02B3;</text>
  <text x="502" y="124" font-size="10.2" font-weight="bold" fill="#DC2626">&#x221A;(v&#x1D47;&#x00B2;-v&#x02B3;&#x00B2;)</text>
  <text x="476" y="198" text-anchor="middle" font-size="10.2" fill="currentColor">sin &#x03B8; = v&#x02B3; / v&#x1D47; (from normal)</text>
  <text x="476" y="219" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#DC2626">t = d / &#x221A;(v&#x1D47;&#x00B2; - v&#x02B3;&#x00B2;)</text>
</svg>

#### Formulas, Symbols & Conditions
- $\vec{v}_{A/B} = \vec{v}_A - \vec{v}_B$ and $\vec{a}_{A/B} = \vec{a}_A - \vec{a}_B$.
- River crossing (width $d$, river speed $v_r$, boat speed $v_b$ in still water, angle $\theta$ from normal):
  - $t = \dfrac{d}{v_b\cos\theta}$ (or $t = \dfrac{d}{v_b\sin\phi}$ if angle $\phi$ is measured **from the river flow**!).
  - Drift $= (v_r - v_b\sin\theta)\,t$.
- Escalator shortcut: $t_{\text{both}} = \dfrac{t_1 t_2}{t_1 + t_2}$ (walking *against* escalator: $\dfrac{t_1 t_2}{t_2 - t_1}$).
- Round trip of minimum time (bank $\to$ bank $\to$ back): drift **adds** on both legs ($2 \times v_r t$), it does NOT cancel!

#### Common Mistakes & Traps
- **Thinking return trip cancels drift during minimum-time crossing:** On the return trip the boat aims perpendicular to the bank, and the river STILL flows east—so the boat drifts east *again*! Total drift $= 2v_r t_{\min}$.
- **Mixing up angle from bank vs angle from normal:** If a boat heads at $150^\circ$ to the river flow, its perpendicular component is $v_b \sin 150^\circ = v_b \sin 30^\circ = v_b / 2$! Always draw a quick vector sketch.
- **Adding lengths of both trains when only a *passenger* observes:** A seated passenger is a point object, so use only the *other* train's length!
- **Sign error in $\vec{v}_{G/B}$:** Velocity of *ground* with respect to *train B* is $\vec{0} - \vec{v}_B = -\vec{v}_B$ (opposite to train B's motion!).

#### JEE Main Speed Shortcuts
- **Free-fall relative acceleration = $0$:** When two objects are both in free fall (or both thrown in the air), $\vec{a}_{1/2} = \vec{g} - \vec{g} = \vec{0}$! So one object moves in a **straight line at constant relative velocity** as seen from the other!
- **Convert $\text{km/h}$ first:** $18\text{ km/h} = 5\text{ m/s}$, $36 = 10$, $54 = 15$, $72 = 20$, $90 = 25$, $108 = 30\text{ m/s}$! (Memorize this $18\text{ km/h} = 5\text{ m/s}$ ladder!)

### Solved Examples (Topic 2.4)

#### Example 1 (Basic: Trains Passing in Opposite Directions)
Train $A$ ($120\text{ m}$ long) travels east at $72\text{ km/h}$ and Train $B$ ($180\text{ m}$ long) travels west at $36\text{ km/h}$. How long do they take to completely cross each other?
- **Solution:**
  $v_A = 20\text{ m/s}$, $v_B = 10\text{ m/s}$. Opposite directions $\implies v_{\text{rel}} = 20 + 10 = 30\text{ m/s}$.
  Total distance $= 120 + 180 = 300\text{ m}$.
  $$t = \frac{300}{30} = \mathbf{10\text{ s}}$$

#### Example 2 (Basic: Velocity of Ground Seen from a Car)
A car moves north at $25\text{ m/s}$. Find the velocity of a stationary tree with respect to the car driver.
- **Solution:**
  Take north as $+$: $\vec{v}_{\text{tree/car}} = \vec{v}_{\text{tree}} - \vec{v}_{\text{car}} = 0 - 25 = \mathbf{-25\text{ m/s}}$ ($25\text{ m/s}$ south).

#### Example 3 (Intermediate: Zero-Drift River Crossing)
A river $400\text{ m}$ wide flows at $3\text{ m/s}$. A swimmer swims at $5\text{ m/s}$ in still water and wants to reach the point directly opposite. Find the angle to head upstream and the crossing time.
- **Solution:**
  - $\sin\theta = \dfrac{v_r}{v_b} = \dfrac{3}{5} \implies \theta = \mathbf{37^\circ}$ upstream of the normal.
  - Perpendicular speed $= \sqrt{5^2 - 3^2} = 4\text{ m/s}$.
  - Time $= \dfrac{400}{4} = \mathbf{100\text{ s}}$.

#### Example 4 (Intermediate: Rain–Man Problem)
Rain falls vertically at $4\text{ m/s}$. A cyclist rides east at $3\text{ m/s}$. At what angle with the vertical should the cyclist tilt their umbrella?
- **Solution:**
  Take east as $+\hat{i}$, upward as $+\hat{j}$: $\vec{v}_{\text{rain}} = -4\hat{j}$, $\vec{v}_{\text{man}} = +3\hat{i}$.
  $$\vec{v}_{\text{rain/man}} = \vec{v}_{\text{rain}} - \vec{v}_{\text{man}} = -3\hat{i} - 4\hat{j}$$
  Angle with vertical: $\tan\theta = \dfrac{3}{4} \implies \theta = \mathbf{37^\circ}$ tilted **forward (east)**!

#### Example 5 (JEE Main Level: Two Trains Crossing a Tunnel)
Two trains $A$ (length $l$, $108\text{ km/h}$) and $B$ (length $4l$, $72\text{ km/h}$) cross a tunnel of length $L = 60l$ on parallel tracks. Train $A$ takes $35\text{ s}$ less than train $B$ to cross the tunnel. Find $L$.
- **Solution:**
  Convert speeds: $v_A = 30\text{ m/s}$, $v_B = 20\text{ m/s}$.
  $$t_B - t_A = \frac{4l + 60l}{20} - \frac{l + 60l}{30} = \frac{64l}{20} - \frac{61l}{30} = \frac{192l - 122l}{60} = \frac{70l}{60} = \frac{7l}{6} = 35$$
  Solve: $l = 30\text{ m} \implies L = 60 \times 30 = \mathbf{1800\text{ m}}$.

### Try These (Topic 2.4)

1. **[Conceptual]** Car $A$ moves at $+60\text{ km/h}$ and Car $B$ moves at $+40\text{ km/h}$ on the same straight road. The velocity of $A$ relative to $B$ is:
   a) $+100\text{ km/h}$
   b) $+20\text{ km/h}$
   c) $-20\text{ km/h}$
   d) $-100\text{ km/h}$

2. **[Conceptual]** To cross a flowing river in the *minimum possible time*, a swimmer should aim:
   a) straight upstream
   b) straight downstream
   c) perpendicular to the river flow
   d) at $45^\circ$ upstream

3. **[Conceptual]** A swimmer can cross a river directly opposite (zero drift) ONLY if:
   a) $v_{\text{swimmer}} < v_{\text{river}}$
   b) $v_{\text{swimmer}} = v_{\text{river}}$
   c) $v_{\text{swimmer}} > v_{\text{river}}$
   d) the river has width $< 100\text{ m}$

4. **[Conceptual]** A bomb is dropped from an aeroplane flying horizontally at constant velocity. To the pilot sitting in the plane, the bomb appears to follow:
   a) a parabola forward
   b) a parabola backward
   c) a straight vertical line downward
   d) a horizontal circle

5. **[Conceptual]** Rain falls vertically at $10\text{ m/s}$ while a runner moves horizontally at $10\text{ m/s}$. The runner should hold an umbrella tilted at what angle to the vertical?
   a) $30^\circ$
   b) $45^\circ$
   c) $60^\circ$
   d) $90^\circ$

6. **[Conceptual]** Two objects are thrown vertically upward simultaneously with speeds $u_1$ and $u_2$. While both are in the air, the acceleration of object 1 relative to object 2 is:
   a) $2g$
   b) $g$
   c) $0$
   d) $g/2$

7. **[Conceptual]** A train $150\text{ m}$ long moves at $15\text{ m/s}$. The time it takes to cross a $300\text{ m}$ bridge completely is:
   a) $10\text{ s}$
   b) $20\text{ s}$
   c) $30\text{ s}$
   d) $45\text{ s}$

8. **[Conceptual]** The minimum time to cross a $120\text{ m}$ wide river flowing at $3\text{ m/s}$ with a boat of speed $4\text{ m/s}$ in still water is:
   a) $24\text{ s}$
   b) $30\text{ s}$
   c) $40\text{ s}$
   d) $60\text{ s}$

9. **[Conceptual]** For Q8, the downstream drift during that minimum-time crossing is:
   a) $60\text{ m}$
   b) $90\text{ m}$
   c) $120\text{ m}$
   d) $0\text{ m}$

10. **[Conceptual]** If a man rows downstream at $10\text{ km/h}$ and upstream at $6\text{ km/h}$, the speed of the river current is:
    a) $2\text{ km/h}$
    b) $4\text{ km/h}$
    c) $8\text{ km/h}$
    d) $1\text{ km/h}$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** A river of width $200\text{ m}$ flows from west to east at $18\text{ km/h}$. A boat moving at $36\text{ km/h}$ in still water makes one round trip (bank to bank and back). The minimum time taken and total displacement along the river bank are respectively:
    a) $20\text{ s}$ and $100\text{ m}$
    b) $40\text{ s}$ and $0\text{ m}$
    c) $40\text{ s}$ and $200\text{ m}$
    d) $40\text{ s}$ and $100\text{ m}$

12. **[JEE Main 2025 Apr]** A river flows from west to east at $9\text{ km h}^{-1}$. A boat capable of moving at a maximum speed of $27\text{ km h}^{-1}$ in still water crosses the river in half a minute while moving at $150^\circ$ to the direction of river flow. The width of the river is:
    a) $300\text{ m}$
    b) $112.5\text{ m}$
    c) $75\text{ m}$
    d) $112.5\sqrt{3}\text{ m}$

13. **[JEE Main 2024 Jan — 01 Feb Shift 2]** Train $A$ moves along a track towards north at $72\text{ km/h}$ and train $B$ moves on a parallel track towards south at $108\text{ km/h}$. Taking north as positive, the velocity of train $B$ with respect to $A$, and the velocity of ground with respect to $B$, are (in $\text{m s}^{-1}$):
    a) $-30$ and $50$
    b) $-50$ and $-30$
    c) $-50$ and $30$
    d) $50$ and $-30$

14. **[JEE Main 2023 Apr — 13 Apr Shift 2]** A passenger sitting in train $A$ moving at $90\text{ km h}^{-1}$ observes another train $B$ moving in the opposite direction for $8\text{ s}$. If the speed of train $B$ is $54\text{ km h}^{-1}$, then the length of train $B$ is:
    a) $120\text{ m}$
    b) $320\text{ m}$
    c) $80\text{ m}$
    d) $200\text{ m}$

15. **[JEE Main 2021 Jul — 20 Jul Shift 2]** A boy finds an airport escalator stopped and walks up it in time $t_1$. If he stands still on the moving escalator, it takes him up in time $t_2$. The time taken by him to walk up on the moving escalator is:
    a) $\dfrac{t_1 t_2}{t_2 - t_1}$
    b) $\dfrac{t_1 + t_2}{2}$
    c) $\dfrac{t_1 t_2}{t_2 + t_1}$
    d) $t_2 - t_1$

### Answer Key (Topic 2.4)
1. b
2. c
3. c
4. c
5. b
6. c
7. c
8. b
9. b
10. a
11. c
12. b
13. c
14. b
15. c

### Step-by-Step Solutions (Topic 2.4)
1. **b:** $v_{A/B} = 60 - 40 = +20\text{ km/h}$.
2. **c:** Crossing time $d/(v_b\cos\theta)$ is minimized when $\cos\theta = 1$ ($\theta = 0^\circ$, perpendicular to flow).
3. **c:** Zero drift needs $\sin\theta = v_r / v_b < 1$, so $v_b > v_r$.
4. **c:** Both share the same horizontal velocity, leaving only vertical downward acceleration $g$ relative to the plane.
5. **b:** $\tan\theta = \dfrac{v_{\text{man}}}{v_{\text{rain}}} = \dfrac{10}{10} = 1 \implies \theta = 45^\circ$.
6. **c:** Both accelerate at $-g$, so $\vec{a}_{1/2} = (-g) - (-g) = 0$.
7. **c:** Total distance $= 150 + 300 = 450\text{ m}$; $t = 450/15 = 30\text{ s}$.
8. **b:** $t_{\min} = \dfrac{d}{v_b} = \dfrac{120}{4} = 30\text{ s}$.
9. **b:** Drift $= v_r \cdot t_{\min} = 3 \times 30 = 90\text{ m}$.
10. **a:** $v_r = \dfrac{v_{\text{down}} - v_{\text{up}}}{2} = \dfrac{10 - 6}{2} = 2\text{ km/h}$.
11. **c:** Convert speeds: $v_r = 18 \times \frac{5}{18} = 5\text{ m/s}$, $v_b = 36 \times \frac{5}{18} = 10\text{ m/s}$.
    For minimum time, head perpendicular to the bank on BOTH legs:
    - One-way time $t = \dfrac{200}{10} = 20\text{ s} \implies$ round-trip time $= 40\text{ s}$.
    - Drift per leg $= v_r t = 5 \times 20 = 100\text{ m}$ east. Since the river flows east on the return trip too, total drift $= 100 + 100 = 200\text{ m}$.
12. **b:** Convert boat speed: $v_b = 27 \times \dfrac{5}{18} = 7.5\text{ m/s}$.
    At $150^\circ$ to the river flow, the component perpendicular to the bank is:
    $$v_\perp = v_b \sin 150^\circ = 7.5 \times \frac{1}{2} = 3.75\text{ m/s}$$
    In $t = 30\text{ s}$, width $d = v_\perp t = 3.75 \times 30 = 112.5\text{ m}$.
13. **c:** Take north as $+$: $v_A = 72 \times \frac{5}{18} = +20\text{ m/s}$, $v_B = -108 \times \frac{5}{18} = -30\text{ m/s}$, $v_G = 0$.
    - $v_{B/A} = v_B - v_A = -30 - 20 = -50\text{ m/s}$.
    - $v_{G/B} = v_G - v_B = 0 - (-30) = +30\text{ m/s}$.
14. **b:** Opposite directions: $v_{B/A} = 54 + 90 = 144\text{ km/h} = 144 \times \frac{5}{18} = 40\text{ m/s}$.
    Since a passenger observes train $B$, length of $B$ is $L_B = v_{B/A} \times t = 40 \times 8 = 320\text{ m}$.
15. **c:** Let escalator length be $L$. Then $v_{\text{boy}} = L/t_1$ and $v_{\text{esc}} = L/t_2$.
    Walking up the moving escalator gives combined speed $\dfrac{L}{t_1} + \dfrac{L}{t_2} = L\dfrac{t_1 + t_2}{t_1 t_2}$, so time $= \dfrac{t_1 t_2}{t_1 + t_2}$.

---

## Topic 2.5: Motion in a Plane, Projectile Motion & Uniform Circular Motion

### Full Detailed Explanation

#### Everyday Intuition
Kick a football across a field at an angle. It arcs smoothly into the sky, flattens out at the top, and drops back down to the grass. What makes projectile motion *shockingly easy*? **Gravity pulls straight down—it never pulls sideways!** So a 2D curved flight is really just **two completely independent 1D movies playing simultaneously**:
- **Horizontal movie ($x$):** Constant speed forever ($a_x = 0$, zero acceleration!).
- **Vertical movie ($y$):** Ordinary vertical ball toss under gravity ($a_y = -g$)!
And in **uniform circular motion** (like a stone whirled on a string at constant speed), the *speed* never changes, yet the *direction* turns continuously toward the centre—producing a steady inward **centripetal acceleration** $a_c = v^2/R$!

#### Step-by-Step Concept Mechanism
1. **General 2D Motion in Vectors:**
   $$\vec{r}(t) = x(t)\hat{i} + y(t)\hat{j}, \qquad \vec{v}(t) = v_x\hat{i} + v_y\hat{j}, \qquad \vec{a}(t) = a_x\hat{i} + a_y\hat{j}$$
   When $\vec{a}$ is constant, apply the 3 golden equations **separately** to $x$ and $y$!
2. **Ground-to-Ground Projectile Motion (Launch speed $u$, angle $\theta$ from horizontal):**
   Initial components: $u_x = u\cos\theta$, $u_y = u\sin\theta$. Accelerations: $a_x = 0$, $a_y = -g$.
   - **Velocity at time $t$:** $v_x = u\cos\theta$ (constant!), $v_y = u\sin\theta - gt$.
   - **Time of flight ($T$):** Set $y = u\sin\theta\,T - \frac{1}{2}gT^2 = 0$:
     $$T = \frac{2u\sin\theta}{g}$$
   - **Maximum height ($H$):** At peak, $v_y = 0$ (time $t_{\text{peak}} = \frac{u\sin\theta}{g} = \frac{T}{2}$):
     $$H = \frac{u^2\sin^2\theta}{2g}$$
     *(At the highest point, speed is NOT zero! It equals $u\cos\theta$, and KE $= K_0\cos^2\theta$!)*
   - **Horizontal range ($R$):** Distance covered horizontally during time $T$:
     $$R = (u\cos\theta)\cdot T = \frac{u^2\sin 2\theta}{g}$$
     - **Maximum range** occurs when $\sin 2\theta = 1 \implies \theta = \mathbf{45^\circ}$, giving $R_{\max} = \dfrac{u^2}{g}$.
     - **Complementary angles** $\theta$ and $(90^\circ - \theta)$ give the **exact same range** (since $\sin(2(90^\circ-\theta)) = \sin(180^\circ-2\theta) = \sin 2\theta$)!
   - **Equation of trajectory (eliminate $t = x / (u\cos\theta)$):**
     $$y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta} = x\tan\theta\left(1 - \frac{x}{R}\right)$$
     A **parabola**!
   - **Golden $R$–$H$ relation:** $\dfrac{H}{R} = \dfrac{\tan\theta}{4} \implies \mathbf{R\tan\theta = 4H}$.
     (E.g., when $R = H$, $\tan\theta = 4$ immediately!)
3. **Horizontal Projection from Tower of Height $H$ (speed $u$ horizontally):**
   - Time to hit ground: $T = \sqrt{\dfrac{2H}{g}}$ (independent of $u$!).
   - Horizontal range: $R = u\sqrt{\dfrac{2H}{g}}$.
   - Landing speed: $v = \sqrt{u^2 + 2gH}$.
4. **Uniform Circular Motion (constant speed $v$, radius $R$):**
   - Angular speed: $\omega = \dfrac{\theta}{t} = \dfrac{2\pi}{T} = 2\pi f$ ($\text{rad s}^{-1}$).
   - Speed link: $v = \omega R$.
   - **Centripetal acceleration** (always directed **radially inward toward the centre**!):
     $$a_c = \frac{v^2}{R} = \omega^2 R$$
   - If speed *also* changes, there is a tangential acceleration $a_t = \dfrac{dv}{dt}$ perpendicular to $\vec{a}_c$, so total acceleration is $a_{\text{net}} = \sqrt{a_c^2 + a_t^2}$.

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP25B" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP25G" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP25R" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="242" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="25" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Projectile Motion Parabola &amp; Uniform Circular Motion</text>
  <!-- Left: Projectile -->
  <line x1="34" y1="194" x2="352" y2="194" stroke="#64748B" stroke-width="1.6"/>
  <path d="M 48 194 Q 190 12 332 194" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <!-- Launch vector u -->
  <line x1="48" y1="194" x2="104" y2="124" stroke="#DC2626" stroke-width="2.3" marker-end="url(#arrP25R)"/>
  <line x1="48" y1="194" x2="102" y2="194" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP25G)"/>
  <text x="86" y="122" font-size="11" font-weight="bold" fill="#DC2626">u</text>
  <text x="82" y="185" font-size="10.2" fill="#B8860B">&#x03B8;</text>
  <text x="84" y="210" font-size="10" font-weight="bold" fill="#0F9D58">u cos&#x03B8;</text>
  <!-- Top point -->
  <circle cx="190" cy="103" r="4.5" fill="#DC2626"/>
  <line x1="190" y1="103" x2="242" y2="103" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP25G)"/>
  <line x1="190" y1="103" x2="190" y2="145" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#arrP25R)"/>
  <text x="216" y="96" font-size="10" font-weight="bold" fill="#0F9D58">v = u cos&#x03B8;</text>
  <text x="197" y="138" font-size="10" font-weight="bold" fill="#DC2626">g</text>
  <!-- Max height dashed -->
  <line x1="190" y1="103" x2="190" y2="194" stroke="#B8860B" stroke-width="1.1" stroke-dasharray="4,3"/>
  <text x="174" y="156" text-anchor="end" font-size="10.5" font-weight="bold" fill="#B8860B">H</text>
  <text x="190" y="226" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">Range R = u&#x00B2;sin2&#x03B8;/g  |  4H = R tan&#x03B8;</text>
  <!-- Divider -->
  <line x1="368" y1="44" x2="368" y2="232" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Circular motion -->
  <text x="502" y="50" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">Uniform Circular Motion</text>
  <circle cx="500" cy="134" r="56" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="2"/>
  <circle cx="500" cy="134" r="3.5" fill="#B8860B"/>
  <circle cx="556" cy="134" r="5" fill="#DC2626"/>
  <!-- Velocity tangent -->
  <line x1="556" y1="134" x2="556" y2="76" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arrP25G)"/>
  <text x="564" y="92" font-size="10.8" font-weight="bold" fill="#0F9D58">v (tangent)</text>
  <!-- Centripetal acceleration inward -->
  <line x1="556" y1="134" x2="512" y2="134" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arrP25R)"/>
  <text x="530" y="150" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#DC2626">a_c</text>
  <text x="488" y="138" text-anchor="end" font-size="10.5" fill="currentColor">O</text>
  <text x="502" y="210" text-anchor="middle" font-size="10.2" fill="currentColor">a_c = v&#x00B2;/R = &#x03C9;&#x00B2;R (&#x22A5; to v)</text>
  <text x="502" y="227" text-anchor="middle" font-size="10.2" fill="#64748B">&#x03C9; = 2&#x03C0;/T = v/R</text>
</svg>

#### Formulas, Symbols & Conditions
- $T = \dfrac{2u\sin\theta}{g}$, $H = \dfrac{u^2\sin^2\theta}{2g}$, $R = \dfrac{u^2\sin 2\theta}{g}$, $y = x\tan\theta\left(1 - \dfrac{x}{R}\right)$
  - Validity: negligible air resistance, flat ground, uniform downward $g$.
- **Horizontal velocity invariance:** At *any* angle $\alpha$ during flight, $v\cos\alpha = u\cos\theta$!
- **Ratio shortcuts (same $u$):** $R\tan\theta = 4H$; $T_1 / T_2 = \sin\theta_1 / \sin\theta_2$; $H_1 / H_2 = \sin^2\theta_1 / \sin^2\theta_2 = (T_1 / T_2)^2$.
- **Uniform circular motion:** $v = \omega R$, $\omega = \dfrac{2\pi}{T} = 2\pi f$, $a_c = \dfrac{v^2}{R} = \omega^2 R$, $F_c = ma_c = m\omega^2 R$.

#### Common Mistakes & Traps
- **Measuring angle $\phi$ from the *vertical* instead of horizontal:** If $\phi$ is from the vertical, swap $\sin \leftrightarrow \cos$: $H = \dfrac{u^2\cos^2\phi}{2g}$ and $T = \dfrac{2u\cos\phi}{g}$!
- **Saying speed or KE is zero at the highest point:** $v_y = 0$, NOT $v_x$! At peak, $v = u\cos\theta$ and $K_{\text{top}} = K\cos^2\theta$.
- **Calling uniform circular motion "unaccelerated":** The direction of $\vec{v}$ turns constantly, so $\lvert \vec{a}_c \rvert = v^2/R \neq 0$!
- **Forgetting $T = 2\pi/\omega$ with `rev/min` (rpm):** Always convert minutes to seconds ($1\text{ rpm} = \frac{2\pi}{60}\text{ rad/s}$)!

#### JEE Main Speed Shortcuts
- **Angle-change speed trick:** Whenever speed $v$ is asked at slope angle $\alpha$ (given launch $u, \theta$), write $v\cos\alpha = u\cos\theta$ in 1 line—zero need for $t$ or $g$!
- **Height-time relation:** $H \propto T^2$ directly (since both depend only on $u_y$)! So $H_1 = 8H_2 \implies T_1 = 2\sqrt{2}\,T_2$ in 2 seconds!
- **Trajectory coefficient trick:** Given $y = Ax - Bx^2$, immediately read $\tan\theta = A$, range $R = \dfrac{A}{B}$, and max height $H = \dfrac{A^2}{4B}$!

### Solved Examples (Topic 2.5)

#### Example 1 (Basic: Standard Projectile Quantities)
A ball is projected at $20\text{ m/s}$ at $30^\circ$ with the horizontal ($g = 10\text{ m/s}^2$). Find $T$, $H$, and $R$.
- **Solution:**
  - $T = \dfrac{2(20)\sin 30^\circ}{10} = \mathbf{2\text{ s}}$.
  - $H = \dfrac{400(1/4)}{20} = \mathbf{5\text{ m}}$.
  - $R = \dfrac{400\sin 60^\circ}{10} = \mathbf{20\sqrt{3}\text{ m}}$.

#### Example 2 (Basic: Centripetal Acceleration)
A stone tied to a $2\text{ m}$ string rotates at $30\text{ rev/min}$. Find its angular speed and centripetal acceleration.
- **Solution:**
  $\omega = \dfrac{30 \times 2\pi}{60} = \pi\text{ rad/s}$.
  $a_c = \omega^2 R = \pi^2(2) = \mathbf{2\pi^2\text{ m s}^{-2}}$.

#### Example 3 (Intermediate: Complementary Angles Ratio)
Two balls are projected with equal speed at angles $30^\circ$ and $60^\circ$. Find the ratio of their ranges and maximum heights.
- **Solution:**
  Since $30^\circ + 60^\circ = 90^\circ$, ranges are equal: $R_1 : R_2 = \mathbf{1 : 1}$.
  Heights: $\dfrac{H_1}{H_2} = \dfrac{\sin^2 30^\circ}{\sin^2 60^\circ} = \dfrac{1/4}{3/4} = \mathbf{1 : 3}$.

#### Example 4 (Intermediate: Velocity at Peak & KE Drop)
A $200\text{ g}$ ball is thrown at $20\text{ m/s}$ at $60^\circ$. Find its speed and kinetic energy at the highest point.
- **Solution:**
  - Initial KE: $K_i = \frac{1}{2}(0.2)(20)^2 = 40\text{ J}$.
  - At top: $v_{\text{top}} = 20\cos 60^\circ = \mathbf{10\text{ m/s}}$.
  - KE at top: $K_{\text{top}} = K_i\cos^2 60^\circ = 40 \times \frac{1}{4} = \mathbf{10\text{ J}}$.

#### Example 5 (JEE Main Level: Range from Trajectory Equation)
A projectile launched from ground follows $y = x - \dfrac{x^2}{20}$ (in metres). Find its launch angle, range, and maximum height.
- **Solution:**
  Compare with $y = x\tan\theta\left(1 - \dfrac{x}{R}\right)$:
  - $\tan\theta = 1 \implies \theta = \mathbf{45^\circ}$.
  - $y = x\left(1 - \dfrac{x}{20}\right) \implies R = \mathbf{20\text{ m}}$.
  - Using $4H = R\tan\theta$: $H = \dfrac{20(1)}{4} = \mathbf{5\text{ m}}$.

### Try These (Topic 2.5)

1. **[Conceptual]** For a projectile fired from level ground, the horizontal component of velocity:
   a) increases continuously
   b) decreases to zero at the top
   c) remains constant throughout the flight
   d) reverses at the highest point

2. **[Conceptual]** For a fixed launch speed, the horizontal range is maximum at launch angle:
   a) $30^\circ$
   b) $45^\circ$
   c) $60^\circ$
   d) $90^\circ$

3. **[Conceptual]** Two launch angles that give the exact same horizontal range for the same initial speed are:
   a) $20^\circ$ and $60^\circ$
   b) $35^\circ$ and $55^\circ$
   c) $30^\circ$ and $45^\circ$
   d) $15^\circ$ and $45^\circ$

4. **[Conceptual]** In uniform circular motion, the angle between the instantaneous velocity vector and the centripetal acceleration vector is:
   a) $0^\circ$
   b) $45^\circ$
   c) $90^\circ$
   d) $180^\circ$

5. **[Conceptual]** A projectile is fired with kinetic energy $K$ at $45^\circ$. Its kinetic energy at the highest point is:
   a) $0$
   b) $K/4$
   c) $K/2$
   d) $K/\sqrt{2}$

6. **[Conceptual]** If the launch speed of a projectile is doubled (same angle), its maximum height becomes:
   a) $2$ times
   b) $4$ times
   c) $\sqrt{2}$ times
   d) unchanged

7. **[Conceptual]** A stone is thrown horizontally from a $20\text{ m}$ tall tower at $15\text{ m/s}$ ($g = 10\text{ m/s}^2$). Its horizontal range is:
   a) $15\text{ m}$
   b) $20\text{ m}$
   c) $30\text{ m}$
   d) $45\text{ m}$

8. **[Conceptual]** A particle moves in a circle of radius $4\text{ m}$ at a constant speed of $8\text{ m/s}$. Its centripetal acceleration is:
   a) $2\text{ m s}^{-2}$
   b) $4\text{ m s}^{-2}$
   c) $16\text{ m s}^{-2}$
   d) $32\text{ m s}^{-2}$

9. **[Conceptual]** The time of flight of a projectile is $6\text{ s}$ ($g = 10\text{ m/s}^2$). Its maximum height is:
   a) $30\text{ m}$
   b) $45\text{ m}$
   c) $60\text{ m}$
   d) $90\text{ m}$

10. **[Conceptual]** In uniform circular motion, which quantity stays CONSTANT?
    a) Velocity vector
    b) Acceleration vector
    c) Speed
    d) Displacement vector

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** A projectile is thrown upward at an angle of $60^\circ$ with the horizontal. Its speed is $20\text{ m/s}$ when its direction of motion makes an angle of $45^\circ$ with the horizontal. The initial speed of the projectile is:
    a) $20\sqrt{2}\text{ m/s}$
    b) $40\text{ m/s}$
    c) $40\sqrt{2}\text{ m/s}$
    d) $20\sqrt{3}\text{ m/s}$

12. **[JEE Main 2026 Jan — 23 Jan Shift 1]** An object is projected with kinetic energy $K$ from a point $A$ at an angle of $60^\circ$ with the horizontal. If $B$ is the highest point and $C$ is the landing point on the same level, the ratio $\lvert K_B - K_C \rvert : K$ (neglecting air friction) is:
    a) $1 : 4$
    b) $2 : 3$
    c) $3 : 4$
    d) $1 : 2$

13. **[JEE Main 2025 Apr]** A particle is projected with velocity $u$ so that its horizontal range is three times the maximum height attained by it. If the horizontal range is $\dfrac{nu^2}{25g}$, then the value of $n$ is:
    a) $6$
    b) $18$
    c) $12$
    d) $24$

14. **[JEE Main 2023 Apr — 06 Apr Shift 1]** Assertion A: When a body is projected at an angle $45^\circ$ with the horizontal, its range is maximum.
    Reason R: For maximum range, the value of $\sin 2\theta$ should be equal to one.
    Choose the correct answer:
    a) A is false but R is true
    b) A is true but R is false
    c) Both A and R are correct and R is the correct explanation of A
    d) Both A and R are correct but R is NOT the correct explanation of A

15. **[JEE Main 2024 Apr — 05 Apr Shift 2]** A man carrying a monkey on his shoulder cycles smoothly on a circular track of radius $9\text{ m}$ and completes $120$ revolutions in $3$ minutes. The magnitude of centripetal acceleration of the monkey is:
    a) $57600\pi^2\text{ m s}^{-2}$
    b) $0$
    c) $4\pi^2\text{ m s}^{-2}$
    d) $16\pi^2\text{ m s}^{-2}$

### Answer Key (Topic 2.5)
1. c
2. b
3. b
4. c
5. c
6. b
7. c
8. c
9. b
10. c
11. a
12. c
13. d
14. c
15. d

### Step-by-Step Solutions (Topic 2.5)
1. **c:** No horizontal force acts (neglecting air drag), so $a_x = 0$ and $v_x = u\cos\theta$ stays constant.
2. **b:** $R = \frac{u^2\sin 2\theta}{g}$ peaks when $\sin 2\theta = 1 \implies \theta = 45^\circ$.
3. **b:** Complementary angles sum to $90^\circ$: $35^\circ + 55^\circ = 90^\circ$.
4. **c:** Velocity is tangent to the circle and centripetal acceleration points radially inward: always $90^\circ$.
5. **c:** $K_{\text{top}} = K\cos^2 45^\circ = K/2$.
6. **b:** $H \propto u^2 \implies (2)^2 = 4$ times.
7. **c:** $t = \sqrt{2(20)/10} = 2\text{ s}$; $R = 15 \times 2 = 30\text{ m}$.
8. **c:** $a_c = \dfrac{v^2}{R} = \dfrac{64}{4} = 16\text{ m s}^{-2}$.
9. **b:** $H = \dfrac{gT^2}{8} = \dfrac{10(36)}{8} = 45\text{ m}$.
10. **c:** Magnitude of velocity (speed) stays constant; velocity and acceleration vectors rotate continuously.
11. **a:** Horizontal velocity never changes:
    $$u\cos 60^\circ = 20\cos 45^\circ \implies \frac{u}{2} = \frac{20}{\sqrt{2}} \implies u = \frac{40}{\sqrt{2}} = 20\sqrt{2}\text{ m/s}$$
12. **c:** At launch $A$, $K_A = K$. At landing $C$ (same height), $K_C = K$. At highest point $B$:
    $$K_B = K\cos^2 60^\circ = \frac{K}{4}$$
    Thus $\lvert K_B - K_C \rvert = \left\lvert \dfrac{K}{4} - K \right\rvert = \dfrac{3K}{4}$, so the ratio is $3 : 4$.
13. **d:** Given $R = 3H$. Using $R\tan\theta = 4H$:
    $$3H\tan\theta = 4H \implies \tan\theta = \frac{4}{3} \implies \sin\theta = \frac{4}{5},\ \cos\theta = \frac{3}{5}$$
    Substitute into $R = \dfrac{2u^2\sin\theta\cos\theta}{g} = \dfrac{2u^2(4/5)(3/5)}{g} = \dfrac{24u^2}{25g}$, giving $n = 24$.
14. **c:** $R = \dfrac{u^2\sin 2\theta}{g}$ reaches its maximum value when $\sin 2\theta = 1$, i.e., $2\theta = 90^\circ \implies \theta = 45^\circ$. Both Assertion and Reason are true and R correctly explains A.
15. **d:** Convert angular speed to $\text{rad/s}$:
    $$\omega = \frac{120 \times 2\pi}{3 \times 60} = \frac{240\pi}{180} = \frac{4\pi}{3}\text{ rad/s}$$
    Centripetal acceleration:
    $$a_c = \omega^2 R = \left(\frac{4\pi}{3}\right)^2 \times 9 = \frac{16\pi^2}{9} \times 9 = 16\pi^2\text{ m s}^{-2}$$

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 24 Jan Shift 1]** A boy throws a ball into the air at $45^\circ$ from the horizontal to land it on the roof of a building of height $H$. If the ball attains maximum height in $2\text{ s}$ and lands on the building in $3\text{ s}$ after launch, then $H$ is ($g = 10\text{ m/s}^2$):
   a) $15\text{ m}$
   b) $20\text{ m}$
   c) $25\text{ m}$
   d) $10\text{ m}$

2. **[JEE Main 2025 Apr]** A helicopter flying horizontally at $360\text{ km/h}$ at an altitude of $2\text{ km}$ drops an object. It hits the ground at point $O$, $20\text{ s}$ after release. The displacement of $O$ from the release position of the helicopter is ($g = 10\text{ m/s}^2$):
   a) $2\sqrt{5}\text{ km}$
   b) $4\text{ km}$
   c) $7.2\text{ km}$
   d) $2\sqrt{2}\text{ km}$

3. **[JEE Main 2025 Apr]** A particle moves along the $x$-axis with displacement $x = c_0(t^2 - 2) + c(t - 2)^2$, where $c_0$ and $c$ are constants. Which statement is correct?
   a) The acceleration is $2c_0$
   b) The acceleration is $2c$
   c) The initial velocity is $4c$
   d) The acceleration is $2(c + c_0)$

4. **[JEE Main 2025 Apr]** Two projectiles are fired from the ground with the same initial speed from the same point at angles $(45^\circ + \alpha)$ and $(45^\circ - \alpha)$ with the horizontal. The ratio of their times of flight is:
   a) $1$
   b) $\dfrac{1 - \tan\alpha}{1 + \tan\alpha}$
   c) $\dfrac{1 + \sin 2\alpha}{1 - \sin 2\alpha}$
   d) $\dfrac{1 + \tan\alpha}{1 - \tan\alpha}$

5. **[JEE Main 2025 Apr]** Two balls with the same initial velocity are projected at different angles such that the maximum height reached by the first ball is $8$ times that of the second. The ratio of their total times of flight $T_1 : T_2$ is:
   a) $2\sqrt{2} : 1$
   b) $2 : 1$
   c) $\sqrt{2} : 1$
   d) $4 : 1$

6. **[JEE Main 2025 Jan]** A boat with speed $27\text{ km/h}$ in still water moves downstream in a river flowing at $9\text{ km/h}$. A man in the boat throws a ball vertically upward at $10\text{ m/s}$. The horizontal range of the ball as observed from the river bank is ($g = 10\text{ m/s}^2$):
   a) $1000\text{ cm}$
   b) $1500\text{ cm}$
   c) $2000\text{ cm}$
   d) $2500\text{ cm}$

7. **[JEE Main 2025 Jan]** A ball of mass $100\text{ g}$ is projected with velocity $20\text{ m/s}$ at $60^\circ$ with the horizontal. The decrease in kinetic energy of the ball from projection to the highest point is:
   a) $5\text{ J}$
   b) $15\text{ J}$
   c) $20\text{ J}$
   d) $0\text{ J}$

8. **[JEE Main 2025 Jan]** Two projectiles are fired with the same initial speed from the ground at angles $(45^\circ - \alpha)$ and $(45^\circ + \alpha)$ with the horizontal. The ratio of their maximum heights attained is:
   a) $\dfrac{1 - \tan\alpha}{1 + \tan\alpha}$
   b) $\dfrac{1 - \sin 2\alpha}{1 + \sin 2\alpha}$
   c) $\dfrac{1 + \sin 2\alpha}{1 - \sin 2\alpha}$
   d) $\dfrac{1 + \sin\alpha}{1 - \sin\alpha}$

9. **[JEE Main 2025 Jan]** The position vector of a moving body is $\vec{r} = (5t^2\hat{i} - 5t\hat{j})\text{ m}$. The magnitude and direction of velocity at $t = 2\text{ s}$ are:
   a) $5\sqrt{15}\text{ m/s}$, $\tan^{-1}(4)$ with $-y$-axis
   b) $5\sqrt{15}\text{ m/s}$, $\tan^{-1}(4)$ with $+x$-axis
   c) $5\sqrt{17}\text{ m/s}$, $\tan^{-1}(4)$ with $+x$-axis
   d) $5\sqrt{17}\text{ m/s}$, $\tan^{-1}(4)$ with $-y$-axis

10. **[JEE Main 2024 Apr — 04 Apr Shift 1]** The coordinates of a particle moving in the $xy$-plane are $x = 2 + 4t$, $y = 3t + 8t^2$. The motion of the particle is:
    a) uniformly accelerated motion along a parabolic path
    b) uniform motion along a straight line
    c) uniformly accelerated motion along a straight line
    d) non-uniformly accelerated motion

11. **[JEE Main 2024 Apr — 05 Apr Shift 2]** The maximum height reached by a projectile is $64\text{ m}$. If the initial velocity is halved (same angle), the new maximum height is:
    a) $32\text{ m}$
    b) $16\text{ m}$
    c) $8\text{ m}$
    d) $4\text{ m}$

12. **[JEE Main 2024 Apr — 08 Apr Shift 2]** The angle of projection for a projectile to have the same horizontal range and maximum height is:
    a) $\tan^{-1}(4)$
    b) $\tan^{-1}\!\left(\dfrac{1}{4}\right)$
    c) $\tan^{-1}\!\left(\dfrac{1}{2}\right)$
    d) $\tan^{-1}(2)$

13. **[JEE Main 2024 Apr — 08 Apr Shift 2]** A body of mass $M$ thrown horizontally with velocity $v$ from a tower of height $H$ lands $100\text{ m}$ from the foot. A body of mass $2M$ thrown horizontally with velocity $v/2$ from a tower of height $4H$ lands at a distance of:
    a) $50\text{ m}$
    b) $100\text{ m}$
    c) $200\text{ m}$
    d) $400\text{ m}$

14. **[JEE Main 2024 Jan — 01 Feb Shift 1]** A particle moves in 1D with position $x = -3t^3 + 18t^2 + 16t$ (in m, $t$ in s). The velocity of the particle when its acceleration becomes zero is:
    a) $36\text{ m/s}$
    b) $44\text{ m/s}$
    c) $52\text{ m/s}$
    d) $64\text{ m/s}$

15. **[JEE Main 2024 Jan — 29 Jan Shift 1]** A body starting from rest with constant acceleration covers displacement $S_1$ in the first $(p - 1)$ seconds and $S_2$ in the first $p$ seconds. The displacement $S_1 + S_2$ will be covered from rest in time:
    a) $(2p + 1)\text{ s}$
    b) $\sqrt{2p^2 - 2p + 1}\text{ s}$
    c) $(2p - 1)\text{ s}$
    d) $(2p^2 - 2p + 1)\text{ s}$

16. **[JEE Main 2024 Jan — 30 Jan Shift 1]** The displacement and the increase in velocity of a particle with constant acceleration during the time interval $t$ to $(t + 1)\text{ s}$ are $125\text{ m}$ and $50\text{ m/s}$ respectively. The distance traveled in the $(t + 2)$-th second is:
    a) $150\text{ m}$
    b) $175\text{ m}$
    c) $200\text{ m}$
    d) $225\text{ m}$

17. **[JEE Main 2024 Jan — 27 Jan Shift 1]** A particle starts from the origin at $t = 0$ with velocity $5\hat{i}\text{ m/s}$ and moves in the $xy$-plane under constant acceleration $(3\hat{i} + 2\hat{j})\text{ m/s}^2$. When its $x$-coordinate is $84\text{ m}$, its speed is $\sqrt{\alpha}\text{ m/s}$. The value of $\alpha$ is:
    a) $529$
    b) $625$
    c) $673$
    d) $721$

18. **[JEE Main 2024 Jan — 29 Jan Shift 1]** Two particles of equal mass move along curved paths whose radii of curvature are in the ratio $3 : 4$. To experience the same centripetal force, their speeds must be in the ratio:
    a) $\sqrt{3} : 2$
    b) $1 : \sqrt{3}$
    c) $\sqrt{3} : 1$
    d) $2 : \sqrt{3}$

19. **[JEE Main 2023 Apr — 06 Apr Shift 2]** A child of mass $5\text{ kg}$ rides a merry-go-round of radius $2\text{ m}$ making $1$ rotation in $3.14\text{ s}$. The magnitude of centripetal (or centrifugal in the rotating frame) force on the child is:
    a) $80\text{ N}$
    b) $40\text{ N}$
    c) $100\text{ N}$
    d) $50\text{ N}$

20. **[JEE Main 2023 Apr — 08 Apr Shift 2]** The trajectory of a projectile launched from the ground is $y = x - \dfrac{x^2}{20}$ (in metres). The maximum height attained by the projectile is:
    a) $200\text{ m}$
    b) $10\text{ m}$
    c) $5\text{ m}$
    d) $10\sqrt{2}\text{ m}$

21. **[Practice]** A particle goes $10\text{ m}$ north, then $6\text{ m}$ south, then $3\text{ m}$ east. The magnitude of its net displacement is:
    a) $19\text{ m}$
    b) $5\text{ m}$
    c) $7\text{ m}$
    d) $\sqrt{19}\text{ m}$

22. **[Practice]** A train moves at $54\text{ km/h}$. Its speed in $\text{m/s}$ is:
    a) $10\text{ m/s}$
    b) $15\text{ m/s}$
    c) $20\text{ m/s}$
    d) $25\text{ m/s}$

23. **[Practice]** A particle starts from rest with acceleration $3\text{ m s}^{-2}$. Its displacement in $4\text{ s}$ is:
    a) $12\text{ m}$
    b) $24\text{ m}$
    c) $36\text{ m}$
    d) $48\text{ m}$

24. **[Practice]** A stone is thrown straight up at $20\text{ m/s}$ ($g = 10\text{ m/s}^2$). Its total time of flight is:
    a) $1\text{ s}$
    b) $2\text{ s}$
    c) $4\text{ s}$
    d) $8\text{ s}$

25. **[Practice]** The distance traveled in the 1st second by a body dropped from rest ($g = 9.8\text{ m/s}^2$) is:
    a) $9.8\text{ m}$
    b) $4.9\text{ m}$
    c) $2.45\text{ m}$
    d) $19.6\text{ m}$

26. **[Practice]** If $x = 4t^2 - 8t + 3$, the particle momentarily stops at:
    a) $t = 0.5\text{ s}$
    b) $t = 1\text{ s}$
    c) $t = 2\text{ s}$
    d) $t = 4\text{ s}$

27. **[Practice]** On a $v$-$t$ graph, a straight line starting at $(0, 0)$ and ending at $(4\text{ s}, 20\text{ m/s})$ gives displacement equal to:
    a) $20\text{ m}$
    b) $40\text{ m}$
    c) $80\text{ m}$
    d) $5\text{ m}$

28. **[Practice]** A particle moves on a circle of radius $10\text{ m}$ with uniform angular speed $2\text{ rad/s}$. Its linear speed is:
    a) $5\text{ m/s}$
    b) $10\text{ m/s}$
    c) $20\text{ m/s}$
    d) $40\text{ m/s}$

29. **[Practice]** Two cars move directly toward each other at $15\text{ m/s}$ and $25\text{ m/s}$ from $400\text{ m}$ apart. They meet after:
    a) $10\text{ s}$
    b) $20\text{ s}$
    c) $40\text{ s}$
    d) $8\text{ s}$

30. **[Practice]** The time of flight of a projectile launched at $60^\circ$ with speed $40\text{ m/s}$ ($g = 10\text{ m/s}^2$) is:
    a) $4\text{ s}$
    b) $4\sqrt{3}\text{ s}$
    c) $2\sqrt{3}\text{ s}$
    d) $8\text{ s}$

31. **[Practice]** A body is thrown horizontally from a $45\text{ m}$ cliff ($g = 10\text{ m/s}^2$). The time to reach the ground is:
    a) $2\text{ s}$
    b) $3\text{ s}$
    c) $4.5\text{ s}$
    d) $9\text{ s}$

32. **[Practice]** A boat with still-water speed $5\text{ m/s}$ crosses a river flowing at $3\text{ m/s}$ along the shortest path (zero drift). Its effective speed across the river is:
    a) $2\text{ m/s}$
    b) $4\text{ m/s}$
    c) $8\text{ m/s}$
    d) $\sqrt{34}\text{ m/s}$

33. **[Practice]** Which quantity is ALWAYS zero at the highest point of a projectile fired at $30^\circ$?
    a) Acceleration
    b) Horizontal velocity
    c) Vertical velocity
    d) Kinetic energy

34. **[Practice]** If $a = 6t\text{ m s}^{-2}$ and $v(0) = 0$, the velocity at $t = 2\text{ s}$ is:
    a) $6\text{ m/s}$
    b) $12\text{ m/s}$
    c) $18\text{ m/s}$
    d) $24\text{ m/s}$

35. **[Practice]** A body moves at $20\text{ m/s}$ for half the distance and at $30\text{ m/s}$ for the other half of the distance (same direction). Its average speed is:
    a) $24\text{ m/s}$
    b) $25\text{ m/s}$
    c) $26\text{ m/s}$
    d) $22\text{ m/s}$

36. **[Practice]** A particle rotates uniformly on a circle of radius $R$ completing $1$ revolution in time $T$. Its centripetal acceleration is:
    a) $\dfrac{2\pi R}{T^2}$
    b) $\dfrac{4\pi^2 R}{T^2}$
    c) $\dfrac{4\pi R^2}{T}$
    d) $\dfrac{2\pi^2 R}{T}$

37. **[Practice]** A particle moves along the $x$-axis with $v = 10 - 2t$ (in m/s). The total distance traveled in the first $8\text{ s}$ is:
    a) $16\text{ m}$
    b) $25\text{ m}$
    c) $34\text{ m}$
    d) $40\text{ m}$

38. **[Practice]** A projectile fired at angle $\theta$ achieves range $R$ and maximum height $H$. If $R = 4H$, then $\theta$ equals:
    a) $30^\circ$
    b) $45^\circ$
    c) $60^\circ$
    d) $75^\circ$

39. **[Practice]** For a particle moving in a circle of radius $2\text{ m}$ with constant speed $6\text{ m/s}$, the magnitude of average acceleration over half a revolution is:
    a) $0$
    b) $\dfrac{36}{\pi}\text{ m s}^{-2}$
    c) $\dfrac{18}{\pi}\text{ m s}^{-2}$
    d) $18\text{ m s}^{-2}$

40. **[Practice]** A car accelerates from $10\text{ m/s}$ to $30\text{ m/s}$ uniformly over $80\text{ m}$. Its acceleration is:
    a) $2.5\text{ m s}^{-2}$
    b) $5\text{ m s}^{-2}$
    c) $10\text{ m s}^{-2}$
    d) $4\text{ m s}^{-2}$

### Answer Key (Unit-End Practice Set)
1. a
2. d
3. d
4. d
5. a
6. c
7. b
8. b
9. d
10. a
11. b
12. a
13. b
14. c
15. b
16. b
17. c
18. a
19. b
20. c
21. b
22. b
23. b
24. c
25. b
26. b
27. b
28. c
29. a
30. b
31. b
32. b
33. c
34. b
35. a
36. b
37. c
38. b
39. b
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **a:** Maximum height is reached at $t = 2\text{ s}$ where $v_y = 0 \implies u_y = gt = 10(2) = 20\text{ m/s}$.
   Height at landing ($t = 3\text{ s}$): $H = 20(3) - \frac{1}{2}(10)(3)^2 = 60 - 45 = 15\text{ m}$.
2. **d:** Horizontal speed $u = 360 \times \frac{5}{18} = 100\text{ m/s}$. In $20\text{ s}$, horizontal distance $x = 100 \times 20 = 2000\text{ m} = 2\text{ km}$.
   Vertical drop $H = 2\text{ km}$. Net displacement $= \sqrt{2^2 + 2^2} = 2\sqrt{2}\text{ km}$.
3. **d:** Expand/differentiate $x = c_0(t^2 - 2) + c(t - 2)^2$:
   $$v = 2c_0 t + 2c(t - 2), \qquad a = 2c_0 + 2c = 2(c + c_0)$$
4. **d:** $T = \dfrac{2u\sin\theta}{g}$, so:
   $$\frac{T_1}{T_2} = \frac{\sin(45^\circ + \alpha)}{\sin(45^\circ - \alpha)} = \frac{\cos\alpha + \sin\alpha}{\cos\alpha - \sin\alpha} = \frac{1 + \tan\alpha}{1 - \tan\alpha}$$
5. **a:** Since $H = \dfrac{gT^2}{8}$, we have $T \propto \sqrt{H}$. Thus $\dfrac{T_1}{T_2} = \sqrt{\dfrac{8}{1}} = 2\sqrt{2} : 1$.
6. **c:** Downstream boat speed $= 27 + 9 = 36\text{ km/h} = 10\text{ m/s}$ (this is the ball's horizontal speed relative to the bank!).
   Time of flight $= \dfrac{2u_y}{g} = \dfrac{2(10)}{10} = 2\text{ s}$.
   Horizontal range $= 10 \times 2 = 20\text{ m} = 2000\text{ cm}$.
7. **b:** Initial KE $K_i = \frac{1}{2}(0.1)(20)^2 = 20\text{ J}$. At top, $K_f = K_i\cos^2 60^\circ = 20/4 = 5\text{ J}$.
   Decrease in KE $= 20 - 5 = 15\text{ J}$.
8. **b:** Using $H \propto \sin^2\theta$ and $\sin^2(45^\circ \pm \alpha) = \frac{1 - \cos(90^\circ \pm 2\alpha)}{2} = \frac{1 \pm \sin 2\alpha}{2}$:
   $$\frac{H_1}{H_2} = \frac{1 - \sin 2\alpha}{1 + \sin 2\alpha}$$
9. **d:** $\vec{v} = \dfrac{d\vec{r}}{dt} = 10t\hat{i} - 5\hat{j}$. At $t = 2\text{ s}$, $\vec{v} = 20\hat{i} - 5\hat{j}$.
   Magnitude $= \sqrt{400 + 25} = \sqrt{425} = 5\sqrt{17}\text{ m/s}$.
   Angle $\theta$ with the $-y$-axis: $\tan\theta = \dfrac{\lvert v_x \rvert}{\lvert v_y \rvert} = \dfrac{20}{5} = 4 \implies \theta = \tan^{-1}(4)$ with $-y$-axis.
10. **a:** $v_x = 4,\ a_x = 0$; $v_y = 3 + 16t,\ a_y = 16$ (constant acceleration!).
    Substitute $t = \frac{x - 2}{4}$ into $y$: quadratic in $x \implies$ parabolic path.
11. **b:** $H \propto u^2 \implies H_{\text{new}} = 64 \times \left(\frac{1}{2}\right)^2 = 16\text{ m}$.
12. **a:** $R\tan\theta = 4H$. Setting $R = H$ gives $\tan\theta = 4 \implies \theta = \tan^{-1}(4)$.
13. **b:** Range $R = v\sqrt{\dfrac{2H}{g}}$ (independent of mass!). New range $= \dfrac{v}{2}\sqrt{\dfrac{2(4H)}{g}} = v\sqrt{\dfrac{2H}{g}} = 100\text{ m}$.
14. **c:** Differentiate: $v = -9t^2 + 36t + 16$, $a = -18t + 36$.
    Set $a = 0 \implies t = 2\text{ s}$. Then $v(2) = -36 + 72 + 16 = 52\text{ m/s}$.
15. **b:** $S_1 = \frac{1}{2}a(p - 1)^2$ and $S_2 = \frac{1}{2}ap^2$. Setting $\frac{1}{2}at^2 = S_1 + S_2$ gives $t^2 = (p - 1)^2 + p^2 = 2p^2 - 2p + 1$, so $t = \sqrt{2p^2 - 2p + 1}\text{ s}$.
16. **b:** Over the $1\text{ s}$ window $[t, t+1]$, $\Delta v = a(1) = 50 \implies a = 50\text{ m/s}^2$.
    Displacement in $[t, t+1]$: $125 = v_t(1) + \frac{1}{2}(50)(1)^2 \implies v_t = 100\text{ m/s}$.
    Velocity at $t + 1$ is $100 + 50 = 150\text{ m/s}$.
    Distance in next $1\text{ s}$ (the $(t+2)$-th second): $150(1) + \frac{1}{2}(50)(1)^2 = 175\text{ m}$.
17. **c:** Along $x$: $84 = 5t + \frac{3}{2}t^2 \implies 3t^2 + 10t - 168 = 0 \implies (3t + 28)(t - 6) = 0 \implies t = 6\text{ s}$.
    At $t = 6\text{ s}$: $v_x = 5 + 3(6) = 23\text{ m/s}$, $v_y = 0 + 2(6) = 12\text{ m/s}$.
    Speed squared: $\alpha = 23^2 + 12^2 = 529 + 144 = 673$.
18. **a:** $F_c = \dfrac{mv^2}{r}$ equal with equal $m$ $\implies \dfrac{v_1}{v_2} = \sqrt{\dfrac{r_1}{r_2}} = \sqrt{\dfrac{3}{4}} = \sqrt{3} : 2$.
19. **b:** $\omega = \dfrac{2\pi}{3.14} \approx 2\text{ rad/s}$. Force $= m\omega^2 R = 5(2)^2(2) = 40\text{ N}$.
20. **c:** Peak occurs where $dy/dx = 0$: $1 - \dfrac{x}{10} = 0 \implies x = 10\text{ m}$.
    Maximum height: $y(10) = 10 - \dfrac{100}{20} = 5\text{ m}$.
21. **b:** Net north $= 10 - 6 = 4\text{ m}$, east $= 3\text{ m}$. Displacement $= \sqrt{4^2 + 3^2} = 5\text{ m}$.
22. **b:** $54 \times \dfrac{5}{18} = 15\text{ m/s}$.
23. **b:** $s = \frac{1}{2}(3)(4)^2 = 24\text{ m}$.
24. **c:** $T = \dfrac{2(20)}{10} = 4\text{ s}$.
25. **b:** $s = \frac{1}{2}(9.8)(1)^2 = 4.9\text{ m}$.
26. **b:** $v = 8t - 8 = 0 \implies t = 1\text{ s}$.
27. **b:** Area of triangle $= \frac{1}{2}(4)(20) = 40\text{ m}$.
28. **c:** $v = \omega R = 2 \times 10 = 20\text{ m/s}$.
29. **a:** $v_{\text{rel}} = 15 + 25 = 40\text{ m/s} \implies t = 400/40 = 10\text{ s}$.
30. **b:** $T = \dfrac{2(40)\sin 60^\circ}{10} = 8 \times \dfrac{\sqrt{3}}{2} = 4\sqrt{3}\text{ s}$.
31. **b:** $t = \sqrt{2(45)/10} = \sqrt{9} = 3\text{ s}$.
32. **b:** $v_\perp = \sqrt{5^2 - 3^2} = 4\text{ m/s}$.
33. **c:** Vertical velocity $v_y = 0$ at peak (while $a = g$ and $v_x = u\cos 30^\circ \neq 0$).
34. **b:** $v(2) = \int_0^2 6t\,dt = [3t^2]_0^2 = 12\text{ m/s}$.
35. **a:** Harmonic mean: $\dfrac{2(20)(30)}{20 + 30} = \dfrac{1200}{50} = 24\text{ m/s}$.
36. **b:** $a_c = \omega^2 R = \left(\dfrac{2\pi}{T}\right)^2 R = \dfrac{4\pi^2 R}{T^2}$.
37. **c:** Turns at $v = 0 \implies t = 5\text{ s}$.
    - Distance in $[0, 5]$: triangle area $\frac{1}{2}(5)(10) = 25\text{ m}$.
    - Distance in $[5, 8]$: triangle area $\frac{1}{2}(3)(6) = 9\text{ m}$.
    Total distance $= 25 + 9 = 34\text{ m}$.
38. **b:** $R\tan\theta = 4H$. Given $R = 4H$, $\tan\theta = 1 \implies \theta = 45^\circ$.
39. **b:** Over half a revolution, $\lvert \Delta\vec{v} \rvert = 6 - (-6) = 12\text{ m/s}$, time $= \dfrac{\pi R}{v} = \dfrac{2\pi}{6} = \dfrac{\pi}{3}\text{ s}$.
    Average acceleration $= \dfrac{12}{\pi/3} = \dfrac{36}{\pi}\text{ m s}^{-2}$.
40. **b:** $v^2 - u^2 = 2as \implies 900 - 100 = 2a(80) \implies 800 = 160a \implies a = 5\text{ m s}^{-2}$.
