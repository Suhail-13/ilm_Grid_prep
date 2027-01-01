# Unit 03: Laws of Motion (Sequence 03 of 20 — Official Unit 03)

> **Prerequisite Note:** Builds directly on Unit 02 (displacement, velocity, acceleration, vectors $\hat{i}, \hat{j}, \hat{k}$, and uniform circular acceleration $a_c = \frac{v^2}{r} = \omega^2 r$). Assumes strong Class 9–10 Force & Laws of Motion basics; free-body diagrams (FBDs), pseudo forces, friction laws, and string/spring constraints are built completely from scratch.

## Complete List of JEE Main Topics in Unit 03
- Force and inertia, Newton's first law of motion, linear momentum, Newton's second law of motion, impulse, Newton's third law of motion
- Law of conservation of linear momentum and its applications, equilibrium of concurrent forces, tension in strings, and ideal springs
- Connected bodies, ideal pulleys, Atwood machine, and non-inertial frames (pseudo force)
- Static and kinetic friction, laws of friction, rolling friction, inclined planes, and angle of repose
- Dynamics of uniform circular motion, centripetal force and its applications: vehicle on a level circular road, vehicle on a banked road, conical pendulum, and vertical circle

---

## Topic 3.1: Force, Inertia, Momentum, Newton's Three Laws & Impulse

### Full Detailed Explanation

#### Everyday Intuition
When a standing bus suddenly lurches forward, your feet move ahead with the floor, yet your upper body leans backward—it stubbornly wants to stay at rest! When the driver slams the brakes, your body pitches forward—it stubbornly wants to keep moving! That stubbornness is **inertia**, and mass is the direct measure of it (it takes far more push to stop a rolling truck than a bicycle moving at the same speed). Now imagine catching a fast cricket ball: if you pull your hands *backward* while catching, the sting disappears! You did not change the ball's total drop in momentum—you simply stretched the stopping time $\Delta t$, slashing the impact force $F = \frac{\Delta p}{\Delta t}$.

#### Step-by-Step Concept Mechanism
1. **Newton's First Law (Law of Inertia):**
   - A body stays at rest or moves with **constant velocity** (same speed AND same straight-line direction) unless a **net external force** acts on it:
     $$\sum \vec{F}_{\text{ext}} = \vec{0} \iff \vec{a} = \vec{0} \iff \vec{v} = \text{constant}$$
   - **Three types of inertia:** inertia of *rest* (dust falls off a carpet when beaten), inertia of *motion* (an electric fan keeps spinning after switch-off), and inertia of *direction* (mud flies off tangentially from a spinning tyre).
   - *Important:* This law also defines an **inertial frame of reference**—a non-accelerating frame in which Newton's laws hold directly.
2. **Linear Momentum ($\vec{p}$):**
   - Measures the "quantity of motion" of an object:
     $$\vec{p} = m\vec{v}$$
   - Vector pointing along $\vec{v}$; SI unit is $\text{kg}\cdot\text{m/s}$ (equivalently $\text{N}\cdot\text{s}$).
3. **Newton's Second Law (Core Equation of Dynamics):**
   - The rate of change of linear momentum is directly proportional to the net external force and takes place in its direction:
     $$\vec{F}_{\text{net}} = \frac{d\vec{p}}{dt} = \frac{d(m\vec{v})}{dt} = m\frac{d\vec{v}}{dt} + \vec{v}\frac{dm}{dt}$$
   - **Constant-mass case** ($\frac{dm}{dt} = 0$):
     $$\vec{F}_{\text{net}} = m\vec{a}$$
   - In 3D Cartesian components, one vector equation splits into three independent scalar equations:
     $$F_x = m a_x, \qquad F_y = m a_y, \qquad F_z = m a_z$$
   - **Variable-mass case (e.g., Rocket / Sand Conveyor):** If mass exits at rate $\frac{dm}{dt}$ with relative speed $v_{\text{rel}}$ w.r.t. the body, the thrust force is $F_{\text{thrust}} = v_{\text{rel}}\left\lvert\frac{dm}{dt}\right\rvert$, so for a vertical rocket:
     $$v_{\text{rel}}\left\lvert\frac{dm}{dt}\right\rvert - mg = ma$$
4. **Impulse ($\vec{J}$) & Impulse–Momentum Theorem:**
   - A large force acting for a very short time delivers an **impulse**:
     $$\vec{J} = \int_{t_1}^{t_2} \vec{F}\,dt = \vec{F}_{\text{avg}}\,\Delta t = \vec{p}_f - \vec{p}_i = \Delta\vec{p}$$
   - **Graphical meaning:** The signed **area under the $F$-$t$ curve** equals the change in momentum $\Delta p$!
   - **Wall-bounce sign check:** A ball of mass $m$ hitting a rigid wall normally at speed $u$ and rebounding at speed $u$ undergoes $\Delta p = (-mu) - (+mu) = -2mu$, so magnitude of impulse is $2mu$ (NOT zero!). If it strikes at angle $\theta$ with the normal to the wall and rebounds symmetrically, only the *normal* component flips: $|\Delta \vec{p}| = 2mu\cos\theta$.
5. **Newton's Third Law (Action–Reaction Pairs):**
   - For every action force $\vec{F}_{AB}$ exerted by body $A$ on body $B$, there is an equal and opposite reaction force $\vec{F}_{BA}$ exerted by body $B$ on body $A$:
     $$\vec{F}_{AB} = -\vec{F}_{BA}$$
   - **Three strict tests for a true action–reaction pair:** (i) same nature (both contact normal, both gravitational, etc.), (ii) act simultaneously, and (iii) act on **two DIFFERENT bodies**—so they NEVER cancel each other when drawing the FBD of one body!
   - *Classic trap:* Weight $mg$ (Earth pulling block) and Normal $N$ (table pushing block) both act on the **same** block, so they are NOT an action–reaction pair!
6. **Normal Reaction ($N$) & Apparent Weight in a Lift:**
   - Normal reaction is always **perpendicular to the contact surface**, pushing *into* each body ($N \ge 0$; if $N$ becomes zero, the body loses contact).
   - For a person of mass $m$ on a weighing machine inside a lift:
     - Rest / constant velocity: $N = mg$.
     - Accelerating **up** at $a$: $N = m(g + a)$ (feels heavier).
     - Accelerating **down** at $a$: $N = m(g - a)$ (feels lighter).
     - Free fall ($a = g$ down): $N = 0$ (weightlessness).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP31B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP31G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP31R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Impulse (F-t Area), Lift Apparent Weight &amp; Action-Reaction</text>
  <!-- Left: F-t curve -->
  <line x1="42" y1="196" x2="220" y2="196" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP31B)"/>
  <line x1="42" y1="196" x2="42" y2="54" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP31B)"/>
  <path d="M 56 196 Q 128 56 200 196 Z" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="56" y1="146" x2="200" y2="146" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="5,3"/>
  <text x="128" y="138" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#DC2626">F_avg</text>
  <text x="128" y="176" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Area = J = &#x0394;p</text>
  <text x="224" y="200" font-size="11" fill="currentColor">t</text>
  <text x="33" y="54" font-size="11" fill="currentColor">F</text>
  <text x="130" y="220" text-anchor="middle" font-size="10.4" fill="#64748B">Longer &#x0394;t lowers F_avg</text>
  <!-- Divider 1 -->
  <line x1="244" y1="46" x2="244" y2="224" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Block in Lift -->
  <rect x="282" y="62" width="112" height="122" rx="4" fill="none" stroke="#64748B" stroke-width="1.8"/>
  <line x1="338" y1="44" x2="338" y2="62" stroke="#B8860B" stroke-width="2.2"/>
  <rect x="314" y="142" width="48" height="40" rx="3" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="338" y="166" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">m</text>
  <line x1="338" y1="142" x2="338" y2="100" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP31G)"/>
  <text x="346" y="112" font-size="10.5" font-weight="bold" fill="#0F9D58">N</text>
  <line x1="338" y1="182" x2="338" y2="218" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP31R)"/>
  <text x="346" y="214" font-size="10.5" font-weight="bold" fill="#DC2626">mg</text>
  <line x1="408" y1="138" x2="408" y2="92" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP31B)"/>
  <text x="415" y="112" font-size="10.2" font-weight="bold" fill="#2563EB">a</text>
  <text x="338" y="232" text-anchor="middle" font-size="10.2" fill="#64748B">Up: N=m(g+a) | Down: N=m(g-a)</text>
  <!-- Divider 2 -->
  <line x1="440" y1="46" x2="440" y2="224" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: True Action-Reaction -->
  <rect x="466" y="88" width="52" height="52" rx="4" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.6"/>
  <text x="492" y="118" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">A</text>
  <rect x="556" y="88" width="52" height="52" rx="4" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.6"/>
  <text x="582" y="118" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">B</text>
  <line x1="518" y1="104" x2="554" y2="104" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP31G)"/>
  <text x="536" y="97" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#0F9D58">F_AB</text>
  <line x1="556" y1="126" x2="520" y2="126" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP31R)"/>
  <text x="536" y="142" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#DC2626">F_BA</text>
  <text x="537" y="176" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">F_AB = -F_BA</text>
  <text x="537" y="196" text-anchor="middle" font-size="10.2" fill="#64748B">Act on DIFFERENT bodies</text>
  <text x="537" y="214" text-anchor="middle" font-size="10.2" fill="#64748B">So they NEVER cancel!</text>
</svg>

#### Formulas, Symbols & Conditions
- **Linear momentum:** $\vec{p} = m\vec{v}$ (kg·m/s)
- **Newton's 2nd Law (constant $m$):** $\vec{F}_{\text{net}} = m\vec{a}$; **variable $m$:** $\vec{F}_{\text{net}} = \frac{d\vec{p}}{dt} = m\vec{a} + \vec{v}_{\text{rel}}\frac{dm}{dt}$
- **Impulse:** $\vec{J} = \int_{t_1}^{t_2}\vec{F}\,dt = \vec{F}_{\text{avg}}\Delta t = m(\vec{v}_f - \vec{v}_i)$
- **Rebound impulse (elastic bounce at angle $\theta$ to normal):** $J = 2mu\cos\theta$
- **Apparent weight in vertical lift:** $N = m(g + a_{\text{up}})$ (taking $a_{\text{up}} < 0$ when accelerating downward)
- **Condition:** $\vec{F} = m\vec{a}$ applies strictly in **inertial** frames using the **net external** force on the chosen system.

#### Common Mistakes & Traps
1. **Confusing $N$ and $mg$ as an action–reaction pair:** They act on the **same** body and are not even equal when the lift accelerates! The reaction to Earth pulling you down ($mg$) is *you pulling Earth up* ($mg$).
2. **Writing $J = 0$ on an elastic rebound:** Speed is unchanged, *velocity* flips sign! So $\Delta v = (-u) - u = -2u$.
3. **Mixing mass in grams with N:** Always convert $m$ (g $\to$ kg) and $s$ (cm $\to$ m) before computing $F = ma$.
4. **Assuming "zero velocity means zero force":** At the highest point of a thrown ball, $v = 0$, yet $F_{\text{net}} = mg \neq 0$!
5. **Forgetting chain rule for $v(x)$:** When $v = k\sqrt{x}$, do NOT compute $dv/dx$ and plug it as $a$! Use $a = v\frac{dv}{dx} = \frac{1}{2}\frac{d(v^2)}{dx}$.

#### JEE Main Speed Shortcuts
- **For $v = k\sqrt{x}$:** Square immediately to get $v^2 = k^2 x$; compare with $v^2 = u^2 + 2ax$ to read $a = \frac{k^2}{2}$ in 2 seconds!
- **For $\vec{F}(t)$ from rest:** $\vec{v}(t) = \frac{1}{m}\int_0^t \vec{F}\,dt$ and $\vec{r}(t) = \int_0^t \vec{v}\,dt$ independently along $\hat{i}, \hat{j}, \hat{k}$.
- **Average impact force of $n$ bullets/balls per second rebounding elastically:** $F_{\text{avg}} = 2nmu$ (or $nmu$ if completely stopped/absorbed).
- **Direction of net force from $\vec{r}(t)$:** Differentiate twice — any linear term ($ct$) or constant term vanishes completely!

---

### Solved Examples (Topic 3.1)

#### Example 1 (Class 10 Foundation — Average Force & Stopping Distance)
A car of mass $1000\text{ kg}$ moving at $72\text{ km/h}$ is brought to rest uniformly over a distance of $50\text{ m}$. Find the magnitude of the retarding force.
- **Solution:**
  1. Convert speed: $u = 72 \times \frac{5}{18} = 20\text{ m/s}$, $v = 0$, $s = 50\text{ m}$.
  2. Use $v^2 = u^2 + 2as$:
     $$0 = 20^2 + 2a(50) \implies 100a = -400 \implies a = -4\text{ m/s}^2$$
  3. Magnitude of retarding force:
     $$F = m|a| = 1000 \times 4 = 4000\text{ N}$$

#### Example 2 (Intermediate — Impulse on Oblique Wall Bounce)
A ball of mass $0.5\text{ kg}$ moving at $10\text{ m/s}$ strikes a rigid vertical wall at an angle of $60^\circ$ with the **wall** (i.e., $30^\circ$ with the normal) and rebounds symmetrically at the same speed. Find the magnitude of impulse imparted by the wall.
- **Solution:**
  1. Careful with angle! $60^\circ$ with the *wall* means $\theta = 90^\circ - 60^\circ = 30^\circ$ with the *normal*.
  2. Take normal pointing away from the wall as $+\hat{i}$:
     $$\vec{v}_i = -10\cos 30^\circ\,\hat{i} + 10\sin 30^\circ\,\hat{j}, \qquad \vec{v}_f = +10\cos 30^\circ\,\hat{i} + 10\sin 30^\circ\,\hat{j}$$
  3. Impulse:
     $$\vec{J} = m(\vec{v}_f - \vec{v}_i) = 0.5\bigl(20\cos 30^\circ\,\hat{i}\bigr) = 10 \times \frac{\sqrt{3}}{2}\,\hat{i} = 5\sqrt{3}\,\hat{i}\text{ N}\cdot\text{s}$$
  4. Magnitude: $J = 5\sqrt{3}\text{ N}\cdot\text{s}$.

#### Example 3 (Intermediate — Apparent Weight in a Lift)
A $60\text{ kg}$ student stands on a spring weighing machine in a lift ($g = 10\text{ m/s}^2$). Find the reading when the lift (i) moves upward with uniform speed $4\text{ m/s}$, (ii) accelerates upward at $2\text{ m/s}^2$, and (iii) accelerates downward at $2\text{ m/s}^2$.
- **Solution:**
  1. Constant velocity $\implies a = 0$: $N = mg = 60 \times 10 = 600\text{ N}$ (reads $60\text{ kg}$).
  2. Accelerating up ($a = +2$): $N = m(g + a) = 60(10 + 2) = 720\text{ N}$ (reads $72\text{ kg}$).
  3. Accelerating down ($a = -2$): $N = m(g - a) = 60(10 - 2) = 480\text{ N}$ (reads $48\text{ kg}$).

#### Example 4 (JEE Level — Time-Varying Impulse from Force Graph)
A force $F(t)$ acts on a $2\text{ kg}$ block initially at rest: $F$ rises linearly from $0$ to $12\text{ N}$ during $0 \le t \le 2\text{ s}$, stays constant at $12\text{ N}$ during $2 \le t \le 4\text{ s}$, and drops linearly to $0$ during $4 \le t \le 6\text{ s}$. Find the block's speed at $t = 6\text{ s}$.
- **Solution:**
  1. The $F$-$t$ graph is a trapezium with parallel sides $b_1 = 6\text{ s}$ (base) and $b_2 = 2\text{ s}$ (top), height $h = 12\text{ N}$.
  2. Impulse = Area:
     $$J = \frac{1}{2}(b_1 + b_2)h = \frac{1}{2}(6 + 2)(12) = 48\text{ N}\cdot\text{s}$$
  3. Since $v_i = 0$: $v_f = \frac{J}{m} = \frac{48}{2} = 24\text{ m/s}$.

#### Example 5 (JEE Main Level — Vertical Rocket Thrust)
A rocket of initial mass $2000\text{ kg}$ blasts off vertically with an upward acceleration of $15\text{ m/s}^2$. Exhaust gases leave at a relative speed of $1000\text{ m/s}$ ($g = 10\text{ m/s}^2$). Find the rate of fuel consumption $\left\lvert\frac{dm}{dt}\right\rvert$.
- **Solution:**
  1. Forces on rocket: upward thrust $F_t = v_{\text{rel}}\left\lvert\frac{dm}{dt}\right\rvert$, downward weight $mg$.
  2. Newton's 2nd Law:
     $$v_{\text{rel}}\left\lvert\frac{dm}{dt}\right\rvert - mg = ma$$
     $$1000\left\lvert\frac{dm}{dt}\right\rvert = m(g + a) = 2000(10 + 15) = 50000$$
  3. Rate of burning: $\left\lvert\frac{dm}{dt}\right\rvert = 50\text{ kg/s}$.

---

### Try These (Topic 3.1)

1. **[Conceptual]** Which physical quantity is the direct measure of a body's translational inertia?
a) Velocity
b) Linear momentum
c) Mass
d) Force

2. **[Conceptual]** A passenger standing in a bus falls forward when the bus stops suddenly. This happens because of:
a) Inertia of rest
b) Inertia of motion
c) Inertia of direction
d) Newton's third law

3. **[Conceptual]** A book rests motionless on a horizontal table. Which pair forms a true Newton's third-law action–reaction pair?
a) Weight of book downward and normal force of table on book upward
b) Weight of book downward and gravitational pull of book on Earth upward
c) Normal force of table on book upward and weight of table downward
d) Friction on book and gravity on book

4. **[Conceptual]** A ball of mass $0.2\text{ kg}$ moving at $15\text{ m/s}$ hits a wall perpendicularly and rebounds straight back at $15\text{ m/s}$. The magnitude of impulse imparted by the wall is:
a) $0\text{ N}\cdot\text{s}$
b) $3\text{ N}\cdot\text{s}$
c) $6\text{ N}\cdot\text{s}$
d) $1.5\text{ N}\cdot\text{s}$

5. **[Conceptual]** A force of $20\text{ N}$ acts on a $4\text{ kg}$ block moving initially at $3\text{ m/s}$ in the same direction for $5\text{ s}$. What is its final speed?
a) $25\text{ m/s}$
b) $28\text{ m/s}$
c) $15\text{ m/s}$
d) $22\text{ m/s}$

6. **[Conceptual]** An elevator cable snaps and the cabin falls freely under gravity ($a = g$ downward). The reading of a weighing scale under a $50\text{ kg}$ passenger inside is:
a) $500\text{ N}$
b) $1000\text{ N}$
c) $250\text{ N}$
d) $0\text{ N}$

7. **[Conceptual]** The position of a $3\text{ kg}$ particle moving along the $x$-axis is $x(t) = 2t^3 - 6t + 4$ (in metres). What is the net force acting on it at $t = 2\text{ s}$?
a) $12\text{ N}$
b) $24\text{ N}$
c) $36\text{ N}$
d) $72\text{ N}$

8. **[Conceptual]** A machine gun fires $10$ bullets per second, each of mass $20\text{ g}$, at a speed of $500\text{ m/s}$. The average recoil force exerted on the gun is:
a) $10\text{ N}$
b) $50\text{ N}$
c) $100\text{ N}$
d) $1000\text{ N}$

9. **[Conceptual]** The net force on a body of mass $m$ satisfies $\vec{F} = \vec{0}$ at all instants. Which statement is ALWAYS true?
a) The body must be at rest
b) The body's velocity vector is constant
c) The body's distance from the origin is constant
d) The body moves in a circle at constant speed

10. **[Conceptual]** A $2\text{ kg}$ block is accelerated upward by a vertical rope at $4\text{ m/s}^2$ ($g = 10\text{ m/s}^2$). The tension in the rope is:
a) $8\text{ N}$
b) $12\text{ N}$
c) $20\text{ N}$
d) $28\text{ N}$

11. **[JEE Main 2026 Jan — 21 January Shift 1]** A $4\text{ kg}$ mass moves under the influence of a force $\vec{F} = (4t^3\hat{i} - 3t\hat{j})\text{ N}$ where $t$ is the time in second. If the mass starts from rest at the origin at $t = 0$, the velocity and position after $t = 2\text{ s}$ will be:
a) $\vec{v} = 4\hat{i} - \frac{3}{2}\hat{j},\; \vec{r} = \frac{6}{5}\hat{i} - \hat{j}$
b) $\vec{v} = 3\hat{i} + \frac{3}{2}\hat{j},\; \vec{r} = \frac{6}{5}\hat{i} + \hat{j}$
c) $\vec{v} = 4\hat{i} - \frac{3}{2}\hat{j},\; \vec{r} = \frac{8}{5}\hat{i} - \hat{j}$
d) $\vec{v} = 4\hat{i} + \frac{5}{2}\hat{j},\; \vec{r} = \frac{8}{5}\hat{i} + 2\hat{j}$

12. **[JEE Main 2025 Apr]** An object with mass $500\text{ g}$ moves along the $x$-axis with speed $v = 4\sqrt{x}\text{ m/s}$. The force acting on the object is:
a) $8\text{ N}$
b) $5\text{ N}$
c) $6\text{ N}$
d) $4\text{ N}$

13. **[JEE Main 2024 Jan — 01 Feb Shift 2]** A cricket player catches a ball of mass $120\text{ g}$ moving with $25\text{ m/s}$ speed. If the catching process is completed in $0.1\text{ s}$, then the magnitude of force exerted by the ball on the hand of the player will be (in SI unit):
a) $24$
b) $12$
c) $25$
d) $30$

14. **[JEE Main 2023 Apr — 10 Apr Shift 2]** Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.
Assertion A: An electric fan continues to rotate for some time after the current is switched off.
Reason R: Fan continues to rotate due to inertia of motion.
In the light of the above statements, choose the most appropriate answer from the options given below:
a) A is correct but R is not correct
b) A is not correct but R is correct
c) Both A and R are correct and R is the correct explanation of A
d) Both A and R are correct but R is NOT the correct explanation of A

15. **[JEE Main 2021 Mar — 18 March Shift 1]** A bullet of mass $0.1\text{ kg}$ is fired on a wooden block to pierce through it, but it stops after moving a distance of $50\text{ cm}$ into it. If the velocity of the bullet before hitting the wood is $10\text{ m/s}$ and it slows down with uniform deceleration, then the magnitude of effective retarding force on the bullet is:
a) $5\text{ N}$
b) $10\text{ N}$
c) $20\text{ N}$
d) $15\text{ N}$

### Answer Key (Topic 3.1)
1. c
2. b
3. b
4. c
5. b
6. d
7. d
8. c
9. b
10. d
11. c
12. d
13. d
14. c
15. b

### Step-by-Step Solutions (Topic 3.1)
1. **c:** Translational inertia is directly measured by mass ($m$).
2. **b:** When the bus brakes, the feet stop while the upper body tends to keep moving forward due to inertia of motion.
3. **b:** Action–reaction forces act on two *different* bodies: Earth pulls the book downward, and the book pulls Earth upward with equal magnitude.
4. **c:** $J = |m(v_f - v_i)| = |0.2(-15 - 15)| = 0.2 \times 30 = 6\text{ N}\cdot\text{s}$.
5. **b:** $a = \frac{20}{4} = 5\text{ m/s}^2$; $v = u + at = 3 + 5(5) = 28\text{ m/s}$.
6. **d:** During free fall ($a = g$ downward), $N = m(g - g) = 0\text{ N}$ (apparent weightlessness).
7. **d:** $v = \frac{dx}{dt} = 6t^2 - 6$, $a = \frac{dv}{dt} = 12t$. At $t = 2\text{ s}$, $a = 24\text{ m/s}^2$, so $F = ma = 3 \times 24 = 72\text{ N}$.
8. **c:** $F_{\text{avg}} = nmu = 10 \times 0.02 \times 500 = 100\text{ N}$.
9. **b:** $\vec{F} = \vec{0} \implies \vec{a} = \vec{0} \implies \vec{v}$ is constant (either zero or uniform straight-line motion).
10. **d:** $T - mg = ma \implies T = m(g + a) = 2(10 + 4) = 28\text{ N}$.
11. **c:** $\vec{a} = \frac{\vec{F}}{m} = t^3\hat{i} - \frac{3}{4}t\hat{j}$. Integrating with $\vec{v}(0) = \vec{0}$: $\vec{v} = \frac{t^4}{4}\hat{i} - \frac{3t^2}{8}\hat{j}$; at $t = 2\text{ s}$, $\vec{v} = 4\hat{i} - \frac{3}{2}\hat{j}\text{ m/s}$. Integrating with $\vec{r}(0) = \vec{0}$: $\vec{r} = \frac{t^5}{20}\hat{i} - \frac{t^3}{8}\hat{j}$; at $t = 2\text{ s}$, $\vec{r} = \frac{32}{20}\hat{i} - \frac{8}{8}\hat{j} = \frac{8}{5}\hat{i} - \hat{j}\text{ m}$.
12. **d:** $v = 4\sqrt{x} \implies v^2 = 16x$. Differentiating w.r.t. $x$: $2v\frac{dv}{dx} = 16 \implies a = v\frac{dv}{dx} = 8\text{ m/s}^2$. Hence $F = ma = 0.5 \times 8 = 4\text{ N}$.
13. **d:** $F_{\text{avg}} = \frac{|\Delta p|}{\Delta t} = \frac{0.12 \times 25}{0.1} = 30\text{ N}$.
14. **c:** Once switched off, the fan keeps spinning momentarily because of inertia of motion (until air drag and bearing friction stop it). Both A and R are true and R correctly explains A.
15. **b:** $0 = 10^2 + 2(-a)(0.5) \implies a = 100\text{ m/s}^2$. Thus $F = ma = 0.1 \times 100 = 10\text{ N}$.

---

## Topic 3.2: Conservation of Linear Momentum, Equilibrium of Concurrent Forces, Strings & Springs

### Full Detailed Explanation

#### Everyday Intuition
Fire a heavy cannon and it kicks backward! Yet before firing, both cannon and shell sat still, so total momentum was zero. Why do they move opposite each other? Because the gunpowder explosion is strictly **internal** to the (cannon + shell) system—it pushes the light shell forward *fast* and the heavy cannon backward *slow*, keeping total momentum frozen at zero! Similarly, imagine hanging a heavy chandelier from two sloped ropes: each rope must pull **upward** enough to share the weight AND pull **sideways** against the other rope so the chandelier never swings away.

#### Step-by-Step Concept Mechanism
1. **Law of Conservation of Linear Momentum:**
   - If the net **external** force on a system is zero, total linear momentum remains constant:
     $$\sum \vec{F}_{\text{ext}} = \vec{0} \implies \vec{p}_{\text{initial}} = \vec{p}_{\text{final}}$$
   - **Component-wise conservation:** Even if $F_y \neq 0$ (e.g., gravity acts vertically), if $F_x = 0$ horizontally (e.g., rain falling straight into a moving cart or a projectile exploding mid-air), momentum is strictly conserved along the **$x$-axis**!
   - **Gun–bullet recoil:** $0 = m v_b + M v_g \implies v_g = -\frac{m}{M}v_b$.
   - **Adding mass gently (vertical drop):** Moving mass $M$ at $v_0$ receives dropped mass $m$ (zero horizontal velocity): $M v_0 = (M + m)v_f \implies v_f = \frac{M v_0}{M + m}$.
2. **Equilibrium of Concurrent Forces:**
   - Concurrent forces act through a single point. For translational equilibrium ($\vec{a} = \vec{0}$):
     $$\sum F_x = 0, \qquad \sum F_y = 0, \qquad \sum F_z = 0$$
   - **Lami's Theorem (for EXACTLY 3 coplanar concurrent forces in equilibrium):**
     If three forces $F_1, F_2, F_3$ balance each other with angles $\alpha, \beta, \gamma$ opposite to $F_1, F_2, F_3$ respectively:
     $$\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}$$
   - *(Tip: Always double-check that $\alpha + \beta + \gamma = 360^\circ$! If you prefer zero memorization, simply write $\sum F_x = 0$ and $\sum F_y = 0$—works for ANY number of forces!)*
3. **Tension ($T$) in Ideal (Massless, Inextensible) Strings:**
   - Tension is a **pulling** force directed *away* from the body along the string (a string can never push!).
   - In a **single massless string** passing over a smooth, massless pulley, tension $T$ is **uniform throughout**.
   - In a **massive rope/chain** of mass $M$ and length $L$ (like a suspended heavy chain), tension varies from point to point! At a point supporting weight $W_{\text{below}}$, $T = W_{\text{below}}$.
   - For a **symmetric hanging chain** of mass $m$ inclined at $\theta$ to the horizontal at both ends, isolate *one half* (mass $m/2$):
     - Vertical: $T_{\text{end}}\sin\theta = \frac{mg}{2}$
     - Horizontal: $T_{\text{lowest}} = T_{\text{end}}\cos\theta = \frac{mg}{2}\cot\theta$
4. **Ideal Springs & Hooke's Law:**
   - A spring of stiffness (force constant) $k$ and natural length $\ell_0$ exerts a restoring force when stretched or compressed to length $\ell$:
     $$F_s = k|\ell - \ell_0| = kx$$
   - **Cutting a spring:** For a uniform spring, $k \propto \frac{1}{L}$, so **$kL = \text{constant}$**! If a spring of constant $k$ is cut in ratio $m : n$, the two pieces have constants $k_1 = k\frac{m+n}{m}$ and $k_2 = k\frac{m+n}{n}$ (shorter piece is *stiffer*!).
   - **Spring vs String right after a cut:**
     - Tension in an **ideal string** can jump/vanish *instantaneously*.
     - Force in an **ideal spring** ($kx$) **cannot change instantaneously** (unless its own attached end has zero mass), because the attached blocks cannot teleport in zero time!
   - **Combinations:**
     - Parallel: $k_{\text{eff}} = k_1 + k_2$
     - Series: $\frac{1}{k_{\text{eff}}} = \frac{1}{k_1} + \frac{1}{k_2} \implies k_{\text{eff}} = \frac{k_1 k_2}{k_1 + k_2}$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP32B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP32G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP32R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Concurrent Equilibrium (Two Strings), Hanging Chain &amp; Cutting a Spring</text>
  <!-- Left: Suspended mass -->
  <line x1="36" y1="54" x2="210" y2="54" stroke="#64748B" stroke-width="3"/>
  <line x1="60" y1="54" x2="122" y2="122" stroke="#2563EB" stroke-width="2"/>
  <line x1="186" y1="54" x2="122" y2="122" stroke="#0F9D58" stroke-width="2"/>
  <line x1="122" y1="122" x2="122" y2="152" stroke="#64748B" stroke-width="1.8"/>
  <circle cx="122" cy="122" r="3.5" fill="#B8860B"/>
  <rect x="102" y="152" width="40" height="32" rx="4" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.6"/>
  <text x="122" y="172" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">m</text>
  <line x1="122" y1="122" x2="88" y2="85" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP32B)"/>
  <line x1="122" y1="122" x2="156" y2="85" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP32G)"/>
  <line x1="122" y1="184" x2="122" y2="212" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP32R)"/>
  <text x="72" y="96" font-size="10.5" font-weight="bold" fill="#2563EB">T1</text>
  <text x="160" y="96" font-size="10.5" font-weight="bold" fill="#0F9D58">T2</text>
  <text x="64" y="68" font-size="9.5" fill="#64748B">&#x03B8;1</text>
  <text x="168" y="68" font-size="9.5" fill="#64748B">&#x03B8;2</text>
  <text x="130" y="208" font-size="10.2" font-weight="bold" fill="#DC2626">mg</text>
  <text x="123" y="230" text-anchor="middle" font-size="9.8" fill="#64748B">T1 cos&#x03B8;1 = T2 cos&#x03B8;2</text>
  <!-- Divider 1 -->
  <line x1="230" y1="46" x2="230" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Half hanging chain -->
  <path d="M 264 68 Q 290 156 342 156" fill="none" stroke="#B8860B" stroke-width="3.2"/>
  <path d="M 342 156 Q 394 156 420 68" fill="none" stroke="#64748B" stroke-width="1.8" stroke-dasharray="5,4"/>
  <circle cx="264" cy="68" r="4" fill="#64748B"/>
  <circle cx="420" cy="68" r="4" fill="#64748B"/>
  <line x1="342" y1="156" x2="392" y2="156" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP32B)"/>
  <text x="396" y="160" font-size="10.5" font-weight="bold" fill="#2563EB">T0</text>
  <line x1="296" y1="130" x2="296" y2="180" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP32R)"/>
  <text x="296" y="194" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#DC2626">mg/2</text>
  <line x1="264" y1="68" x2="246" y2="106" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP32G)"/>
  <text x="242" y="120" font-size="9.8" font-weight="bold" fill="#0F9D58">T_end</text>
  <line x1="264" y1="68" x2="302" y2="68" stroke="#64748B" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="282" y="84" font-size="9.5" fill="#64748B">&#x03B8;</text>
  <text x="342" y="218" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">T0 = (mg/2) cot &#x03B8;</text>
  <!-- Divider 2 -->
  <line x1="444" y1="46" x2="444" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Spring cutting -->
  <text x="540" y="64" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">Spring Cut (kL = const)</text>
  <path d="M 464 96 L 474 86 L 484 106 L 494 86 L 504 106 L 514 86 L 524 106 L 534 86 L 544 106 L 554 86 L 564 106 L 574 86 L 584 106 L 594 96" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="530" y="122" text-anchor="middle" font-size="10" fill="#2563EB">Length L, stiffness k</text>
  <!-- Cut pieces 1:3 -->
  <path d="M 464 162 L 472 152 L 480 172 L 488 152 L 496 162" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <path d="M 516 162 L 526 152 L 536 172 L 546 152 L 556 172 L 566 152 L 576 172 L 586 152 L 596 162" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <line x1="506" y1="142" x2="506" y2="180" stroke="#B8860B" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="480" y="190" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#DC2626">L/4 : k1=4k</text>
  <text x="558" y="190" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#0F9D58">3L/4 : k2=4k/3</text>
  <text x="535" y="218" text-anchor="middle" font-size="9.8" fill="#64748B">Shorter piece is STIFFER!</text>
</svg>

#### Formulas, Symbols & Conditions
- **Momentum conservation:** $\vec{p}_i = \vec{p}_f$ when $\sum \vec{F}_{\text{ext}} = \vec{0}$ (may hold along one axis independently!)
- **Equilibrium (3 forces, Lami's theorem):** $\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}$
- **Symmetric hanging chain (angle $\theta$ to horizontal at supports):** $T_{\text{end}} = \frac{mg}{2\sin\theta}$, $T_{\text{lowest}} = \frac{mg}{2}\cot\theta$
- **Spring law:** $T = k(\ell - \ell_0)$ (stretched length $\ell$, natural length $\ell_0$)
- **Spring cut into lengths $\ell_1, \ell_2$:** $k_1 \ell_1 = k_2 \ell_2 = k(\ell_1 + \ell_2)$
- **Effective stiffness:** $k_{\parallel} = k_1 + k_2$; $\frac{1}{k_{\text{series}}} = \frac{1}{k_1} + \frac{1}{k_2}$

#### Common Mistakes & Traps
1. **Thinking cutting a spring makes it weaker:** Cutting a spring *shortens* it, which makes it **stiffer** ($k$ increases!). Two halves of a spring $k$ each have constant $2k$.
2. **Putting $T = 2F$ when a spring is pulled by $F$ from both ends:** A spring pulled with $10\text{ N}$ left and $10\text{ N}$ right reads **$10\text{ N}$**, NOT $20\text{ N}$ (the left $10\text{ N}$ simply replaces the wall)!
3. **Confusing angle with horizontal vs vertical in chain/string problems:** Always sketch the right triangle before taking $\sin\theta$ vs $\cos\theta$!
4. **Assuming total tension at the top of a heavy hanging chain equals only the suspended block:** The support must hold *both* the block AND the entire weight of the chain!
5. **Forgetting mass added at angle / moving:** Only the horizontal momentum of the added mass contributes to horizontal momentum conservation.

#### JEE Main Speed Shortcuts
- **Linearity of Hooke's law ($T = kx$):** For ANY linear combination of elongations, $T(ax_1 + bx_2) = aT_1 + bT_2$ immediately without ever finding $k$!
- **Equilibrium of mass $m$ with two strings at angles $\theta_1, \theta_2$ to the horizontal:**
  $T_1 = \frac{mg\cos\theta_2}{\sin(\theta_1+\theta_2)}$ and $T_2 = \frac{mg\cos\theta_1}{\sin(\theta_1+\theta_2)}$; if $\theta_1 + \theta_2 = 90^\circ$, denominator is $1$, so $T_1 = mg\sin\theta_1$ and $T_2 = mg\sin\theta_2$!
- **Horizontal midpoint pull on a hanging rope of weight $mg$:** Since the upper segment makes angle $\theta$ with the vertical, $F = mg\tan\theta$ directly!

---

### Solved Examples (Topic 3.2)

#### Example 1 (Class 10 Foundation — Recoil of a Cannon)
A shell of mass $5\text{ kg}$ is fired horizontally at $400\text{ m/s}$ from a cannon of mass $1000\text{ kg}$. Find the recoil velocity of the cannon.
- **Solution:**
  1. Initial horizontal momentum of (cannon + shell) $= 0$.
  2. By conservation of linear momentum:
     $$0 = m v_{\text{shell}} + M v_{\text{cannon}} = 5(400) + 1000\,v_{\text{cannon}}$$
  3. Solving:
     $$v_{\text{cannon}} = -\frac{2000}{1000} = -2\text{ m/s}$$
     (Minus sign shows it recoils opposite to the shell.)

#### Example 2 (Intermediate — Explosion Into Three Fragments)
A bomb at rest explodes into three pieces. Two pieces of mass $1\text{ kg}$ each fly off at right angles to each other with speed $12\text{ m/s}$ each. If the third piece has mass $2\text{ kg}$, find its speed.
- **Solution:**
  1. Initial momentum $= \vec{0}$, so $\vec{p}_3 = -(\vec{p}_1 + \vec{p}_2)$.
  2. Magnitudes: $p_1 = 1 \times 12 = 12\text{ kg}\cdot\text{m/s}$ along $+\hat{i}$, $p_2 = 12\text{ kg}\cdot\text{m/s}$ along $+\hat{j}$.
  3. Resultant: $|\vec{p}_3| = \sqrt{12^2 + 12^2} = 12\sqrt{2}\text{ kg}\cdot\text{m/s}$.
  4. Speed: $v_3 = \frac{12\sqrt{2}}{2} = 6\sqrt{2}\text{ m/s}$.

#### Example 3 (Intermediate — Three-Force Equilibrium via Components)
A $2\text{ kg}$ block hangs from a ceiling by string $A$ and is pulled horizontally to the right by force $F$ until string $A$ makes $37^\circ$ with the vertical ($\tan 37^\circ = \frac{3}{4}$, $g = 10\text{ m/s}^2$). Find tension $T$ and force $F$.
- **Solution:**
  1. Vertical balance: $T\cos 37^\circ = mg = 20 \implies T\left(\frac{4}{5}\right) = 20 \implies T = 25\text{ N}$.
  2. Horizontal balance: $F = T\sin 37^\circ = 25\left(\frac{3}{5}\right) = 15\text{ N}$.

#### Example 4 (JEE Level — Tension Inside a Massive Hanging Rope)
A uniform rope of mass $6\text{ kg}$ and length $3\text{ m}$ hangs vertically from a ceiling while carrying a $4\text{ kg}$ block at its bottom end ($g = 10\text{ m/s}^2$). Find the tension at (i) the bottom end, (ii) $1\text{ m}$ above the bottom, and (iii) the top ceiling clamp.
- **Solution:**
  1. Mass per unit length of rope: $\lambda = \frac{6}{3} = 2\text{ kg/m}$.
  2. Bottom end: holds only the $4\text{ kg}$ block $\implies T = 4 \times 10 = 40\text{ N}$.
  3. $1\text{ m}$ above bottom: holds block + $1\text{ m}$ of rope ($2\text{ kg}$) $\implies T = (4 + 2) \times 10 = 60\text{ N}$.
  4. Top clamp: holds block + full rope ($6\text{ kg}$) $\implies T = (4 + 6) \times 10 = 100\text{ N}$.

#### Example 5 (JEE Main Level — Cutting a Spring & Reconnecting in Parallel)
A uniform spring of force constant $20\text{ N/m}$ is cut into two pieces in the length ratio $2 : 3$. The two pieces are then attached side-by-side (in parallel) to hold a block. Find the effective spring constant of the combination.
- **Solution:**
  1. Since $kL = \text{constant}$:
     - Shorter piece ($\frac{2}{5}L$): $k_1 = 20 \times \frac{5}{2} = 50\text{ N/m}$.
     - Longer piece ($\frac{3}{5}L$): $k_2 = 20 \times \frac{5}{3} = \frac{100}{3}\text{ N/m}$.
  2. Parallel combination:
     $$k_{\text{eff}} = k_1 + k_2 = 50 + \frac{100}{3} = \frac{250}{3}\text{ N/m} \approx 83.3\text{ N/m}$$

---

### Try These (Topic 3.2)

1. **[Conceptual]** Conservation of linear momentum along the $x$-axis holds strictly whenever:
a) No internal forces act
b) Net external force along the $x$-axis is zero
c) Kinetic energy is conserved
d) Total external force is constant and non-zero

2. **[Conceptual]** A light spring balance has its two ends pulled in opposite directions by forces of $10\text{ N}$ each. The reading of the spring balance is:
a) $0\text{ N}$
b) $5\text{ N}$
c) $10\text{ N}$
d) $20\text{ N}$

3. **[Conceptual]** A spring of constant $k$ is cut into three equal parts, and all three are connected in parallel. The effective spring constant is:
a) $k$
b) $3k$
c) $9k$
d) $\frac{k}{9}$

4. **[Conceptual]** Three identical coplanar forces of magnitude $F$ each meet at a point and keep it in equilibrium. The angle between any two adjacent forces is:
a) $60^\circ$
b) $90^\circ$
c) $120^\circ$
d) $180^\circ$

5. **[Conceptual]** A uniform chain of mass $M$ hangs symmetrically between two hooks at the same height, making $45^\circ$ with the horizontal at each hook. The tension at the lowest point is:
a) $Mg$
b) $\frac{Mg}{2}$
c) $\frac{Mg}{\sqrt{2}}$
d) $\sqrt{2}\,Mg$

6. **[Conceptual]** A $4\text{ kg}$ block hangs from a vertical spring of constant $200\text{ N/m}$ in equilibrium ($g = 10\text{ m/s}^2$). Its elongation is:
a) $0.05\text{ m}$
b) $0.10\text{ m}$
c) $0.20\text{ m}$
d) $0.50\text{ m}$

7. **[Conceptual]** A $1000\text{ kg}$ empty trolley rolls at $10\text{ m/s}$ on a smooth horizontal track. Raindrops fall vertically into it until $250\text{ kg}$ of water collects. The new speed of the trolley is:
a) $10\text{ m/s}$
b) $8\text{ m/s}$
c) $6\text{ m/s}$
d) $12.5\text{ m/s}$

8. **[Conceptual]** Two forces of magnitude $6\text{ N}$ and $8\text{ N}$ act at right angles on a point mass. What third force keeps the particle in equilibrium?
a) $14\text{ N}$
b) $2\text{ N}$
c) $10\text{ N}$ opposite to their resultant
d) $10\text{ N}$ along their resultant

9. **[Conceptual]** Two springs of constants $k_1 = 30\text{ N/m}$ and $k_2 = 60\text{ N/m}$ are joined end-to-end (in series). Their equivalent force constant is:
a) $90\text{ N/m}$
b) $45\text{ N/m}$
c) $20\text{ N/m}$
d) $15\text{ N/m}$

10. **[Conceptual]** A uniform $5\text{ m}$ rope of mass $10\text{ kg}$ hangs vertically from a hook ($g = 10\text{ m/s}^2$). The tension at a distance of $2\text{ m}$ below the top hook is:
a) $40\text{ N}$
b) $60\text{ N}$
c) $80\text{ N}$
d) $100\text{ N}$

11. **[JEE Main 2026 Jan — 24 January Shift 2]** A flexible chain of mass $m$ hangs between two fixed points at the same level. The inclination of the chain with the horizontal at the two points of support is $30^\circ$. Considering the equilibrium of each half of the chain, the tension of the chain at the lowest point is:
a) $\frac{\sqrt{3}}{2}mg$
b) $mg$
c) $\frac{1}{2}mg$
d) $\sqrt{3}\,mg$

12. **[JEE Main 2026 Jan — 24 January Shift 1]** A spring of force constant $15\text{ N/m}$ is cut into two pieces. If the ratio of their lengths is $1 : 3$, then the force constant of the smaller piece is:
a) $60\text{ N/m}$
b) $15\text{ N/m}$
c) $20\text{ N/m}$
d) $45\text{ N/m}$

13. **[JEE Main 2025 Apr]** A body of mass $m$ is suspended by two strings making angles $\theta_1$ and $\theta_2$ with the horizontal ceiling with tensions $T_1$ and $T_2$ simultaneously. If $T_1$ and $T_2$ are related by $T_1 = \sqrt{3}\,T_2$, the angles $\theta_1$ and $\theta_2$ are:
a) $\theta_1 = 30^\circ,\; \theta_2 = 60^\circ$ with $T_2 = \frac{3mg}{4}$
b) $\theta_1 = 60^\circ,\; \theta_2 = 30^\circ$ with $T_2 = \frac{mg}{2}$
c) $\theta_1 = 45^\circ,\; \theta_2 = 45^\circ$ with $T_2 = \frac{3mg}{4}$
d) $\theta_1 = 30^\circ,\; \theta_2 = 60^\circ$ with $T_2 = \frac{4mg}{5}$

14. **[JEE Main 2025 Jan]** A massless spring gets elongated by amount $x_1$ under a tension of $5\text{ N}$. Its elongation is $x_2$ under a tension of $7\text{ N}$. For the elongation of $(5x_1 - 2x_2)$, the tension in the spring will be:
a) $39\text{ N}$
b) $15\text{ N}$
c) $11\text{ N}$
d) $20\text{ N}$

15. **[JEE Main 2024 Apr — 09 Apr Shift 2]** A $1\text{ kg}$ mass is suspended from the ceiling by a rope of length $4\text{ m}$. A horizontal force $F$ is applied at the mid-point of the rope so that the upper half of the rope makes an angle of $45^\circ$ with respect to the vertical axis. The magnitude of $F$ is (assume equilibrium and $g = 10\text{ m/s}^2$):
a) $10\text{ N}$
b) $\frac{10}{\sqrt{2}}\text{ N}$
c) $1\text{ N}$
d) $\frac{1}{10\sqrt{2}}\text{ N}$

### Answer Key (Topic 3.2)
1. b
2. c
3. c
4. c
5. b
6. c
7. b
8. c
9. c
10. b
11. a
12. a
13. b
14. c
15. a

### Step-by-Step Solutions (Topic 3.2)
1. **b:** $\frac{dp_x}{dt} = F_{x,\text{ext}} = 0 \implies p_x = \text{constant}$.
2. **c:** A spring balance measures the magnitude of internal tension $T$ throughout the spring, which equals $10\text{ N}$ (the opposite $10\text{ N}$ simply prevents acceleration, like a wall).
3. **c:** Each piece of length $L/3$ has stiffness $3k$. Putting 3 in parallel gives $3k + 3k + 3k = 9k$.
4. **c:** By symmetry, three equal vectors summing to zero must be separated by $\frac{360^\circ}{3} = 120^\circ$.
5. **b:** $T_0 = \frac{Mg}{2}\cot 45^\circ = \frac{Mg}{2}(1) = \frac{Mg}{2}$.
6. **c:** $kx = mg \implies 200x = 40 \implies x = 0.20\text{ m}$.
7. **b:** Horizontal external force $= 0$: $1000(10) = (1000 + 250)v \implies v = \frac{10000}{1250} = 8\text{ m/s}$.
8. **c:** Resultant magnitude is $\sqrt{6^2 + 8^2} = 10\text{ N}$; equilibrant is equal and opposite.
9. **c:** $k_{\text{eff}} = \frac{30 \times 60}{30 + 60} = \frac{1800}{90} = 20\text{ N/m}$.
10. **b:** The length hanging *below* the point $2\text{ m}$ down is $5 - 2 = 3\text{ m}$, whose mass is $\frac{3}{5} \times 10 = 6\text{ kg}$, giving $T = 6 \times 10 = 60\text{ N}$.
11. **a:** For one half (mass $m/2$): $T_1\sin 30^\circ = \frac{mg}{2} \implies T_1 = mg$. Horizontally: $T_0 = T_1\cos 30^\circ = \frac{\sqrt{3}}{2}mg$.
12. **a:** Smaller piece has length $\frac{L}{1+3} = \frac{L}{4}$. Since $k_1\left(\frac{L}{4}\right) = 15L$, $k_1 = 60\text{ N/m}$.
13. **b:** Horizontal balance: $T_1\cos\theta_1 = T_2\cos\theta_2 \implies \sqrt{3}\cos\theta_1 = \cos\theta_2$. Checking $\theta_1 = 60^\circ, \theta_2 = 30^\circ$: $\sqrt{3}\left(\frac{1}{2}\right) = \frac{\sqrt{3}}{2}$ ✓. Vertical: $T_2(\sqrt{3}\sin 60^\circ + \sin 30^\circ) = T_2\left(\frac{3}{2} + \frac{1}{2}\right) = 2T_2 = mg \implies T_2 = \frac{mg}{2}$.
14. **c:** $kx_1 = 5$ and $kx_2 = 7$, so $T = k(5x_1 - 2x_2) = 5(kx_1) - 2(kx_2) = 5(5) - 2(7) = 25 - 14 = 11\text{ N}$.
15. **a:** At the midpoint knot, lower tension $T_2 = mg = 10\text{ N}$. Vertical equilibrium: $T_1\cos 45^\circ = T_2 = 10$. Horizontal equilibrium: $T_1\sin 45^\circ = F$. Dividing: $\tan 45^\circ = \frac{F}{10} \implies F = 10\text{ N}$.

---

## Topic 3.3: Connected Bodies, Ideal Pulleys, Atwood Machine & Pseudo Force

### Full Detailed Explanation

#### Everyday Intuition
Imagine two children sitting on a seesaw-style pulley rope: a heavier child ($m_2$) drops down while pulling a lighter child ($m_1$) upward! Neither child falls freely at $g$ because the rope shares the pull between them. Now suppose you stand inside a bus speeding forward at $a_0$ and hang a pendulum from the ceiling: from *outside*, gravity and slanted tension accelerate the bob forward; from *inside* your accelerating bus, it looks like an invisible backward wind—a **pseudo force** $-m\vec{a}_0$—is pushing the bob backward!

#### Step-by-Step Concept Mechanism
1. **Blocks in Contact / Connected by Strings (System Trick!):**
   - If blocks $m_1, m_2, m_3$ move together with common acceleration $a$ under external force $F$ on a smooth horizontal floor:
     $$a = \frac{F}{m_1 + m_2 + m_3}$$
   - Internal contact force (or string tension) pulling the *rear* group of mass $M_{\text{behind}}$ equals simply:
     $$T \text{ or } N = M_{\text{behind}} \cdot a$$
2. **Simple Atwood Machine (Two Masses Over a Fixed Smooth Light Pulley):**
   - With $m_2 > m_1$, $m_2$ moves down and $m_1$ moves up with common magnitude $a$:
     - For $m_2$: $m_2 g - T = m_2 a$
     - For $m_1$: $T - m_1 g = m_1 a$
   - Adding and solving:
     $$a = \frac{m_2 - m_1}{m_1 + m_2}\,g, \qquad T = \frac{2m_1 m_2}{m_1 + m_2}\,g$$
   - Force on pulley clamp: $F_{\text{clamp}} = 2T$.
3. **Hanging–Horizontal Table Pulley (Smooth Table):**
   - Block $m_1$ on smooth table, hanging mass $m_2$:
     $$a = \frac{m_2 g}{m_1 + m_2}, \qquad T = \frac{m_1 m_2 g}{m_1 + m_2}$$
4. **String Constraint for Movable Pulleys (Virtual Work Method — Never Fails!):**
   - If a single ideal string connects bodies with tensions $T_i$ and displacements $x_i$ (positive if along $T_i$):
     $$\sum \vec{T}_i \cdot \vec{x}_i = 0 \implies \sum \vec{T}_i \cdot \vec{a}_i = 0$$
   - *Classic 2:1 movable pulley:* If the mass on the single string segment feels $T$ and the mass on the movable pulley feels $2T$, then $T a_1 = 2T a_2 \implies a_1 = 2a_2$ (the block on the *smaller* tension moves *twice* as fast!).
5. **Non-Inertial Frames & Pseudo Force:**
   - Newton's law $\vec{F} = m\vec{a}$ fails inside an accelerating frame (acceleration $\vec{a}_{\text{frame}}$ w.r.t. ground).
   - To make it work *inside* that frame, add ONE imaginary force on the body of mass $m$:
     $$\vec{F}_{\text{pseudo}} = -m\,\vec{a}_{\text{frame}}$$
     (Always **opposite** to the frame's acceleration, using the **body's** mass $m$, NEVER the frame's mass!)
   - **Effective gravity:** $\vec{g}_{\text{eff}} = \vec{g} - \vec{a}_{\text{frame}}$.
     - Accelerating car horizontally at $a_0$: pendulum hangs backward at $\tan\theta = \frac{a_0}{g}$, tension $T = m\sqrt{g^2 + a_0^2}$.
     - Wedge moving horizontally with acceleration $a_0$ (angle $\theta$): to keep a block *stationary* on a smooth wedge, pseudo force $ma_0\cos\theta$ up the incline must balance $mg\sin\theta$ down $\implies a_0 = g\tan\theta$!
     - If the wedge moves *away* from the slope direction (so pseudo force pushes *up* the slope with $a_0 < g\tan\theta$), block slides down relative to the wedge with:
       $$a_{\text{rel}} = g\sin\theta - a_0\cos\theta$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP33B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP33G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP33R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Atwood Machine, Accelerating Wedge &amp; Pseudo Force</text>
  <!-- Left: Atwood Machine -->
  <line x1="106" y1="48" x2="106" y2="74" stroke="#64748B" stroke-width="2.5"/>
  <circle cx="106" cy="84" r="18" fill="none" stroke="#B8860B" stroke-width="2.4"/>
  <circle cx="106" cy="84" r="3" fill="#B8860B"/>
  <line x1="88" y1="84" x2="88" y2="146" stroke="#2563EB" stroke-width="2"/>
  <line x1="124" y1="84" x2="124" y2="126" stroke="#2563EB" stroke-width="2"/>
  <rect x="72" y="146" width="32" height="28" rx="3" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="88" y="164" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">m1</text>
  <rect x="108" y="126" width="32" height="36" rx="3" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="1.6"/>
  <text x="124" y="148" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">m2</text>
  <line x1="60" y1="168" x2="60" y2="142" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP33G)"/>
  <text x="51" y="156" text-anchor="end" font-size="10" font-weight="bold" fill="#0F9D58">a</text>
  <line x1="152" y1="130" x2="152" y2="158" stroke="#DC2626" stroke-width="2" marker-end="url(#arrP33R)"/>
  <text x="160" y="148" font-size="10" font-weight="bold" fill="#DC2626">a</text>
  <text x="76" y="114" text-anchor="end" font-size="10" font-weight="bold" fill="#2563EB">T</text>
  <text x="134" y="112" font-size="10" font-weight="bold" fill="#2563EB">T</text>
  <text x="106" y="206" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">a = (m2-m1)g/(m1+m2)</text>
  <text x="106" y="224" text-anchor="middle" font-size="9.8" fill="#64748B">T = 2m1m2g/(m1+m2)</text>
  <!-- Divider 1 -->
  <line x1="210" y1="46" x2="210" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Accelerating Wedge -->
  <polygon points="244,186 408,186 244,92" fill="#B8860B" fill-opacity="0.08" stroke="#64748B" stroke-width="1.8"/>
  <line x1="226" y1="186" x2="430" y2="186" stroke="#64748B" stroke-width="1.8"/>
  <text x="372" y="179" font-size="10.2" fill="currentColor">&#x03B8;</text>
  <!-- Block on slope -->
  <g transform="translate(314,124) rotate(30)">
    <rect x="-15" y="-12" width="30" height="22" rx="2" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.6"/>
    <text x="0" y="3" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">m</text>
  </g>
  <!-- Pseudo force right -->
  <line x1="318" y1="120" x2="366" y2="120" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP33R)"/>
  <text x="370" y="116" font-size="9.8" font-weight="bold" fill="#DC2626">ma0</text>
  <line x1="318" y1="120" x2="318" y2="162" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP33G)"/>
  <text x="303" y="164" font-size="9.6" font-weight="bold" fill="#0F9D58">mg</text>
  <!-- Wedge accel left -->
  <line x1="296" y1="202" x2="246" y2="202" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP33B)"/>
  <text x="302" y="206" font-size="10" font-weight="bold" fill="#2563EB">a0 (wedge)</text>
  <text x="326" y="226" text-anchor="middle" font-size="9.8" fill="#64748B">a_rel = g sin&#x03B8; - a0 cos&#x03B8;</text>
  <!-- Divider 2 -->
  <line x1="444" y1="46" x2="444" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Pendulum in accelerating car -->
  <rect x="468" y="64" width="144" height="10" fill="#64748B" fill-opacity="0.3"/>
  <line x1="540" y1="74" x2="540" y2="164" stroke="#64748B" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="540" y1="74" x2="504" y2="148" stroke="#2563EB" stroke-width="2"/>
  <circle cx="504" cy="154" r="9" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.8"/>
  <line x1="504" y1="154" x2="466" y2="154" stroke="#DC2626" stroke-width="2" marker-end="url(#arrP33R)"/>
  <text x="462" y="144" font-size="9.6" font-weight="bold" fill="#DC2626">ma0</text>
  <line x1="504" y1="163" x2="504" y2="196" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP33G)"/>
  <text x="512" y="194" font-size="9.6" font-weight="bold" fill="#0F9D58">mg</text>
  <line x1="540" y1="196" x2="594" y2="196" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP33B)"/>
  <text x="568" y="210" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#2563EB">car a0</text>
  <text x="526" y="102" font-size="9.6" fill="currentColor">&#x03B8;</text>
  <text x="540" y="226" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">tan &#x03B8; = a0 / g</text>
</svg>

#### Formulas, Symbols & Conditions
- **System acceleration:** $a = \frac{F_{\text{pull}} - F_{\text{oppose}}}{\sum m}$ (holds when all masses share the same acceleration magnitude)
- **Atwood machine ($m_2 > m_1$):** $a = \frac{m_2 - m_1}{m_1 + m_2}g$, $T = \frac{2m_1 m_2}{m_1 + m_2}g$
- **Virtual work constraint (ideal pulleys):** $\sum \vec{T}_i \cdot \vec{a}_i = 0$
- **Pseudo force (non-inertial frame):** $\vec{F}_p = -m\vec{a}_{\text{frame}}$
- **Wedge acceleration to keep block at rest (smooth):** $a_0 = g\tan\theta$
- **Bob angle in car accelerating horizontally:** $\tan\theta = \frac{a_0}{g}$, $T = m\sqrt{g^2 + a_0^2}$

#### Common Mistakes & Traps
1. **Including pseudo force in the ground (inertial) frame!** Pseudo force exists *only* when the observer stands inside the accelerating frame—never draw it together with $\vec{F}_{\text{net}} = m\vec{a}_{\text{ground}}$!
2. **Writing $T = m_2 g$ in a moving Atwood machine:** If $m_2$ accelerates downward, $T = m_2(g - a) < m_2 g$; only at $a = 0$ is $T = m_2 g$!
3. **Confusing base length $L$ with slant length $L/\cos\theta$:** On an incline of angle $\theta$ and *base* $L$, the sliding distance is $s = \frac{L}{\cos\theta}$, NOT $L$!
4. **Using wrong mass in $F_{\text{pseudo}}$:** If a block $m$ sits on a wedge $M$ moving at $a_0$, pseudo force on the block is $m a_0$, NOT $M a_0$.
5. **Assuming both sides of a movable pulley share the same acceleration:** Always check $\sum T_i a_i = 0$ first!

#### JEE Main Speed Shortcuts
- **Mass ratio from Atwood acceleration $a = \frac{g}{k}$:** $\frac{m_2}{m_1} = \frac{k + 1}{k - 1}$ in 1 second! (Check: for $a = g/8$, $\frac{8+1}{8-1} = \frac{9}{7}$!)
- **Stacked vertical blocks moving up/down at $a$:** Tension in rope $j$ $= (\text{sum of ALL masses hanging below rope } j) \times (g \pm a)$.
- **Horizontal pull of $n$ blocks on smooth surface:** $T$ at any cut $= F \times \frac{\text{mass behind cut}}{\text{total mass}}$.

---

### Solved Examples (Topic 3.3)

#### Example 1 (Class 10 Foundation — Three Blocks on a Smooth Floor)
Blocks of masses $2\text{ kg}$, $3\text{ kg}$, and $5\text{ kg}$ are tied in sequence by light strings on a smooth horizontal floor and pulled from the $5\text{ kg}$ end by $40\text{ N}$. Find acceleration and tensions $T_1$ (between $2$ and $3$) and $T_2$ (between $3$ and $5$).
- **Solution:**
  1. System acceleration: $a = \frac{40}{2 + 3 + 5} = \frac{40}{10} = 4\text{ m/s}^2$.
  2. $T_1$ pulls only $2\text{ kg}$: $T_1 = 2 \times 4 = 8\text{ N}$.
  3. $T_2$ pulls $(2 + 3) = 5\text{ kg}$: $T_2 = 5 \times 4 = 20\text{ N}$.

#### Example 2 (Intermediate — Atwood Machine & Pulley Clamp Force)
Masses $4\text{ kg}$ and $6\text{ kg}$ hang from a light string over a fixed smooth light pulley ($g = 10\text{ m/s}^2$). Find acceleration, string tension, and force on the pulley clamp.
- **Solution:**
  1. $a = \frac{6 - 4}{6 + 4}(10) = \frac{2}{10}(10) = 2\text{ m/s}^2$.
  2. $T = \frac{2 \times 4 \times 6}{4 + 6}(10) = 48\text{ N}$.
  3. Clamp holds two downward tensions: $F_{\text{clamp}} = 2T = 96\text{ N}$.

#### Example 3 (Intermediate — Movable Pulley Constraint)
A $2\text{ kg}$ block hangs from a movable light pulley while the other end of the continuous string goes over a fixed pulley to a $3\text{ kg}$ hanging block ($g = 10\text{ m/s}^2$). Find the acceleration of the $2\text{ kg}$ block.
- **Solution:**
  1. Let string tension be $T$. The $3\text{ kg}$ block feels $T$ upward; the $2\text{ kg}$ block on the movable pulley feels $2T$ upward.
  2. Constraint ($\sum T a = 0$): if $2\text{ kg}$ rises by $a$, the $3\text{ kg}$ block drops by $2a$.
  3. Equations:
     - $3\text{ kg}$: $30 - T = 3(2a) = 6a \implies 60 - 2T = 12a$.
     - $2\text{ kg}$: $2T - 20 = 2a$.
  4. Add: $40 = 14a \implies a = \frac{20}{7}\text{ m/s}^2$ upward (and $3\text{ kg}$ falls at $\frac{40}{7}\text{ m/s}^2$).

#### Example 4 (JEE Level — Wedge Acceleration for Equilibrium)
A smooth wedge of angle $37^\circ$ ($\tan 37^\circ = \frac{3}{4}$) rests on a horizontal floor ($g = 10\text{ m/s}^2$). Find the horizontal acceleration $a_0$ given to the wedge so that a block placed on its incline stays motionless relative to the wedge.
- **Solution:**
  1. In the wedge frame, pseudo force $ma_0$ acts opposite to $\vec{a}_0$ (horizontally *into* the slope).
  2. Along the incline: $ma_0\cos\theta = mg\sin\theta \implies a_0 = g\tan\theta = 10 \times \frac{3}{4} = 7.5\text{ m/s}^2$.
  3. Normal reaction from wedge: $N = mg\cos\theta + ma_0\sin\theta = \frac{mg}{\cos\theta} = \frac{m(10)}{4/5} = 12.5\,m$.

#### Example 5 (JEE Main Level — Bob Hanging in a Car Accelerating Horizontally)
A pendulum bob of mass $0.2\text{ kg}$ hangs from the ceiling of a car accelerating horizontally on a level road at $10\sqrt{3}\text{ m/s}^2$ ($g = 10\text{ m/s}^2$). Find the angle the string makes with the vertical and the tension in the string.
- **Solution:**
  1. $\tan\theta = \frac{a_0}{g} = \frac{10\sqrt{3}}{10} = \sqrt{3} \implies \theta = 60^\circ$ (tilted backward from vertical).
  2. Tension: $T = m\sqrt{g^2 + a_0^2} = 0.2\sqrt{100 + 300} = 0.2 \times 20 = 4\text{ N}$.

---

### Try These (Topic 3.3)

1. **[Conceptual]** Two blocks of masses $3\text{ kg}$ and $7\text{ kg}$ are in contact on a smooth floor. A horizontal force of $50\text{ N}$ pushes the $3\text{ kg}$ block toward the $7\text{ kg}$ block. The contact force between them is:
a) $15\text{ N}$
b) $25\text{ N}$
c) $35\text{ N}$
d) $50\text{ N}$

2. **[Conceptual]** In an Atwood machine with $m_1 = 2\text{ kg}$ and $m_2 = 6\text{ kg}$ ($g = 10\text{ m/s}^2$), the tension in the string is:
a) $20\text{ N}$
b) $30\text{ N}$
c) $40\text{ N}$
d) $60\text{ N}$

3. **[Conceptual]** A $4\text{ kg}$ block on a smooth horizontal table is linked over a light pulley to a $1\text{ kg}$ hanging mass ($g = 10\text{ m/s}^2$). The system's acceleration is:
a) $2\text{ m/s}^2$
b) $2.5\text{ m/s}^2$
c) $5\text{ m/s}^2$
d) $10\text{ m/s}^2$

4. **[Conceptual]** A pseudo force must be introduced when applying Newton's second law inside:
a) Any frame at constant velocity
b) Earth's approximate rest frame
c) An accelerating (non-inertial) frame
d) Only rotating frames

5. **[Conceptual]** A pendulum hangs from the ceiling of a train moving horizontally at constant speed $100\text{ km/h}$. The angle the string makes with the vertical is:
a) $0^\circ$
b) $30^\circ$
c) $45^\circ$
d) $90^\circ$

6. **[Conceptual]** A block rests on a smooth wedge of angle $45^\circ$. To keep the block stationary on the wedge, the wedge must be accelerated horizontally at:
a) $g/2$
b) $g/\sqrt{2}$
c) $g$
d) $\sqrt{2}\,g$

7. **[Conceptual]** Two equal masses $m$ and $m$ hang from an ideal Atwood machine. If they are given an initial push so one moves down at $2\text{ m/s}$, they will:
a) Accelerate downward at $g$
b) Come to rest immediately
c) Move with constant speed $2\text{ m/s}$
d) Oscillate harmonically

8. **[Conceptual]** In a vertical chain of two blocks ($2\text{ kg}$ above, $3\text{ kg}$ below) pulled upward by a top rope with acceleration $5\text{ m/s}^2$ ($g = 10\text{ m/s}^2$), the tension in the lower string connecting the two blocks is:
a) $15\text{ N}$
b) $30\text{ N}$
c) $45\text{ N}$
d) $75\text{ N}$

9. **[Conceptual]** A block of mass $m$ rests on the floor of a lift accelerating *downward* at $a = g/4$. The pseudo force acting on the block in the lift frame is:
a) $\frac{mg}{4}$ downward
b) $\frac{mg}{4}$ upward
c) $\frac{3mg}{4}$ upward
d) Zero

10. **[Conceptual]** A smooth pulley supports a single light string with tension $T$. A movable pulley below holds a mass $M$ on two parallel vertical segments of the same string. If the free end of the string is pulled upward with acceleration $a_0$, the acceleration of $M$ is:
a) $2a_0$
b) $a_0$
c) $a_0/2$
d) $a_0/4$

11. **[JEE Main 2026 Jan — 28 January Shift 2]** A small block of mass $m$ slides down from the top of a frictionless inclined surface, while the inclined plane is moving towards the left with constant acceleration $a_0$. The angle between the inclined plane and the ground is $\theta$ and its base length is $L$. Assuming the block starts from rest at the top, the time it takes to reach the lowest point of the inclined plane is:
a) $\sqrt{\frac{2L}{g\sin\theta - a_0\cos\theta}}$
b) $\sqrt{\frac{4L}{g\cos 2\theta - a_0\sin\theta\cos\theta}}$
c) $\sqrt{\frac{2L}{g\sin 2\theta - a_0(1 + \cos 2\theta)}}$
d) $\sqrt{\frac{4L}{g\sin 2\theta - a_0(1 + \cos 2\theta)}}$

12. **[JEE Main 2024 Apr — 05 Apr Shift 1]** A wooden block of mass $5\text{ kg}$ rests on a soft horizontal floor. When an iron cylinder of mass $25\text{ kg}$ is placed on the top of the block, the floor yields and the block and the cylinder together go down with an acceleration of $0.1\text{ m/s}^2$ ($g = 9.8\text{ m/s}^2$). The action force of the system on the floor is equal to:
a) $196\text{ N}$
b) $291\text{ N}$
c) $294\text{ N}$
d) $297\text{ N}$

13. **[JEE Main 2024 Apr — 05 Apr Shift 1]** Three blocks $M_1, M_2, M_3$ having masses $4\text{ kg}$, $6\text{ kg}$ and $10\text{ kg}$ respectively hang vertically in series from a smooth ceiling pulley via light ropes (rope $1$ is the top rope supporting all three blocks). The tension $T_1$ in rope $1$ when they are pulled upward with acceleration $2\text{ m/s}^2$ ($g = 10\text{ m/s}^2$) is:
a) $200\text{ N}$
b) $220\text{ N}$
c) $240\text{ N}$
d) $260\text{ N}$

14. **[JEE Main 2024 Apr — 06 Apr Shift 1]** A light string passing over a smooth light pulley connects two blocks of masses $m_1$ and $m_2$ (where $m_2 > m_1$). If the acceleration of the system is $\frac{g}{\sqrt{2}}$, then the ratio of the masses $\frac{m_1}{m_2}$ is:
a) $\frac{1 + \sqrt{5}}{\sqrt{5} - 1}$
b) $\frac{\sqrt{2} - 1}{\sqrt{2} + 1}$
c) $\frac{1 + \sqrt{5}}{\sqrt{2} - 1}$
d) $\frac{\sqrt{3} + 1}{\sqrt{2} - 1}$

15. **[JEE Main 2021 Aug — 31 Aug Shift 1]** A car is moving on a plane inclined at $30^\circ$ to the horizontal with an acceleration of $10\text{ m/s}^2$ parallel to the plane upward. A bob is suspended by a string from the roof of the car. The angle (in degrees) which the string makes with the vertical is (take $g = 10\text{ m/s}^2$):
a) $15^\circ$
b) $30^\circ$
c) $45^\circ$
d) $60^\circ$

### Answer Key (Topic 3.3)
1. c
2. b
3. a
4. c
5. a
6. c
7. c
8. c
9. b
10. c
11. d
12. b
13. c
14. b
15. b

### Step-by-Step Solutions (Topic 3.3)
1. **c:** $a = \frac{50}{3+7} = 5\text{ m/s}^2$. The contact force pushes only the $7\text{ kg}$ block: $N = 7 \times 5 = 35\text{ N}$.
2. **b:** $T = \frac{2(2)(6)}{2+6}(10) = \frac{240}{8} = 30\text{ N}$.
3. **a:** $a = \frac{1 \times 10}{4 + 1} = 2\text{ m/s}^2$.
4. **c:** Pseudo force $-m\vec{a}_{\text{frame}}$ is added exclusively in accelerating (non-inertial) reference frames.
5. **a:** Constant velocity means $a_0 = 0$, so $\tan\theta = 0 \implies \theta = 0^\circ$ (hangs vertically).
6. **c:** $a_0 = g\tan 45^\circ = g$.
7. **c:** Net force $= mg - mg = 0$, so $a = 0$; by Newton's first law, they keep moving at constant speed $2\text{ m/s}$.
8. **c:** Lower string supports only the $3\text{ kg}$ block: $T = 3(g + a) = 3(10 + 5) = 45\text{ N}$.
9. **b:** Frame accelerates downward, so pseudo force $-m\vec{a}_{\text{frame}}$ points **upward** with magnitude $\frac{mg}{4}$.
10. **c:** Two vertical segments pull $M$ upward ($2T$), one end moves at $a_0$ ($T$): by $\sum Ta = 0$, $2T a_M = T a_0 \implies a_M = \frac{a_0}{2}$.
11. **d:** In the wedge frame moving left at $a_0$, pseudo force $ma_0$ points right (up the incline sloping down-to-right). Along the incline: $a = g\sin\theta - a_0\cos\theta$. Slant length is $s = \frac{L}{\cos\theta}$, so $\frac{L}{\cos\theta} = \frac{1}{2}(g\sin\theta - a_0\cos\theta)t^2 \implies t = \sqrt{\frac{2L}{g\sin\theta\cos\theta - a_0\cos^2\theta}} = \sqrt{\frac{4L}{g\sin 2\theta - a_0(1 + \cos 2\theta)}}$ (using $2\cos^2\theta = 1 + \cos 2\theta$).
12. **b:** Total mass $M = 5 + 25 = 30\text{ kg}$. Downward equation: $Mg - N = Ma \implies N = 30(9.8 - 0.1) = 30 \times 9.7 = 291\text{ N}$. By Newton's 3rd law, action on floor $= 291\text{ N}$.
13. **c:** Total mass $= 4 + 6 + 10 = 20\text{ kg}$. Top rope $T_1 = M(g + a) = 20(10 + 2) = 240\text{ N}$.
14. **b:** $\frac{m_2 - m_1}{m_1 + m_2}g = \frac{g}{\sqrt{2}} \implies \sqrt{2}(m_2 - m_1) = m_1 + m_2 \implies (\sqrt{2}-1)m_2 = (\sqrt{2}+1)m_1 \implies \frac{m_1}{m_2} = \frac{\sqrt{2}-1}{\sqrt{2}+1}$.
15. **b:** Car accelerates up the $30^\circ$ incline at $a = 10\text{ m/s}^2$. Pseudo force $-m\vec{a}$ has components $a_x = -10\cos 30^\circ = -5\sqrt{3}$ and $a_y = -10\sin 30^\circ = -5$ (adding to downward $g = 10$). Net effective gravity has horizontal magnitude $5\sqrt{3}$ and vertical downward magnitude $10 + 5 = 15$. Thus angle with the vertical satisfies $\tan\phi = \frac{5\sqrt{3}}{15} = \frac{1}{\sqrt{3}} \implies \phi = 30^\circ$.


---

## Topic 3.4: Static, Kinetic & Rolling Friction, Inclined Planes & Angle of Repose

### Full Detailed Explanation

#### Everyday Intuition
Try pushing a heavy wooden cupboard across your bedroom floor: you push with $50\text{ N}$ and it stays dead still; you push with $120\text{ N}$ and it *still* stays still! The floor's **static friction** quietly matches your push ($50\text{ N}$, then $120\text{ N}$) up to its breaking limit—say $150\text{ N}$. Push just past $150\text{ N}$ and it lurches forward! Suddenly it feels *slightly easier* to keep sliding—that lower resistance is **kinetic friction**. Even better: put wheels under it and you drop into **rolling friction**, which is tens or hundreds of times smaller because surfaces peel apart instead of scraping sideways!

#### Step-by-Step Concept Mechanism
1. **Static Friction ($f_s$) — Self-Adjusting:**
   - Opposes *impending* relative slipping between two surfaces at rest w.r.t. each other.
   - Automatically matches the applied tendency force up to a maximum (limiting) value:
     $$0 \le f_s \le f_{s,\max} = \mu_s N$$
   - *Crucial rule:* If a block is NOT slipping, **do NOT blindly substitute $f_s = \mu_s N$**—use $f_s = F_{\text{applied}}$ (as long as $F_{\text{applied}} \le \mu_s N$)!
2. **Kinetic Friction ($f_k$) — Nearly Constant:**
   - Acts once relative slipping begins, opposing the *relative velocity* between surfaces:
     $$f_k = \mu_k N$$
   - Typically $\mu_k < \mu_s$ (easier to keep sliding than to start sliding).
   - **Laws of friction:** Both $f_{s,\max}$ and $f_k$ depend on the **nature/materials** and roughness of the two surfaces in contact and on $N$, and are approximately **independent of the apparent area of contact**!
3. **Rolling Friction ($f_r$):**
   - Caused mainly by tiny surface deformation ahead of a rolling wheel/ball.
   - Hierarchy: $\mu_r \ll \mu_k < \mu_s$.
4. **Angle of Friction ($\lambda$) & Angle of Repose ($\theta_r$):**
   - **Angle of friction:** Angle between the net contact force $\vec{R} = \vec{N} + \vec{f}_{s,\max}$ and the normal $\vec{N}$:
     $$\tan\lambda = \frac{f_{s,\max}}{N} = \mu_s, \qquad R = N\sqrt{1 + \mu_s^2}$$
   - **Angle of repose:** Maximum tilt angle $\theta_r$ of an incline at which a resting block is *just about* to slide:
     $$mg\sin\theta_r = \mu_s mg\cos\theta_r \implies \tan\theta_r = \mu_s \implies \theta_r = \lambda$$
   - Notice mass $m$ cancels completely—a brick and a pebble start sliding at the same angle!
   - **Curved-surface slip condition:** On a hill curve $y = f(x)$, the local slope is $\tan\theta = \frac{dy}{dx}$. Slipping starts where $\left\lvert\frac{dy}{dx}\right\rvert = \mu_s$!
5. **Inclined Plane Motion (With Friction):**
   - **Sliding DOWN:** $a_{\text{down}} = g(\sin\theta - \mu_k\cos\theta)$ (for $\tan\theta > \mu_s$).
   - **Sliding UP (decelerating):** Both gravity and friction act *down* the slope, so retardation magnitude is:
     $$a_{\text{up}} = g(\sin\theta + \mu_k\cos\theta)$$
   - Notice $a_{\text{up}} > a_{\text{down}}$, so time of ascent $t_a <$ time of descent $t_d$!
   - **Minimum force parallel to incline:**
     - To just prevent slipping *down*: $F_{\min} = mg\sin\theta - \mu_s mg\cos\theta$.
     - To just push *up*: $F_{\max} = mg\sin\theta + \mu_s mg\cos\theta$.
     - Difference: $F_{\max} - F_{\min} = 2\mu_s mg\cos\theta$!
6. **Pulling vs Pushing at Angle $\theta$ (Minimum Force Theorem):**
   - Pulling *upward* at angle $\theta$ reduces normal force ($N = mg - F\sin\theta$), lowering friction! Pushing *downward* increases $N = mg + F\sin\theta$, increasing friction!
   - **Minimum force to just move a block on a horizontal floor (any angle $\theta$):**
     $$F_{\min} = \frac{\mu_s mg}{\sqrt{1 + \mu_s^2}} = mg\sin\lambda \qquad (\text{at } \tan\theta = \mu_s)$$
7. **Two-Block Friction System (Upper Block on Smooth Table):**
   - To move upper block $m$ and lower block $M$ together by pulling $M$: maximum acceleration that friction between them can supply to $m$ is $a_{\max} = \mu_s g$, so $F_{\max} = (M + m)\mu_s g$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP34B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP34G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP34R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Friction vs Applied Force Curve &amp; Rough Inclined Plane FBD</text>
  <!-- Left: Friction vs F_app graph -->
  <line x1="48" y1="196" x2="292" y2="196" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP34B)"/>
  <line x1="48" y1="196" x2="48" y2="54" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP34B)"/>
  <!-- Static line -->
  <line x1="48" y1="196" x2="150" y2="90" stroke="#2563EB" stroke-width="2.5"/>
  <!-- Drop to kinetic -->
  <line x1="150" y1="90" x2="150" y2="116" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4,2"/>
  <line x1="150" y1="116" x2="278" y2="116" stroke="#0F9D58" stroke-width="2.5"/>
  <circle cx="150" cy="90" r="4" fill="#DC2626"/>
  <text x="150" y="78" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#DC2626">f_s,max = &#x03BC;s N</text>
  <text x="224" y="108" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#0F9D58">f_k = &#x03BC;k N</text>
  <text x="86" y="140" font-size="9.6" font-weight="bold" fill="#2563EB" transform="rotate(-46,86,140)">f_s = F</text>
  <line x1="150" y1="116" x2="150" y2="196" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <text x="98" y="214" text-anchor="middle" font-size="9.5" fill="#64748B">Static (Rest)</text>
  <text x="216" y="214" text-anchor="middle" font-size="9.5" fill="#64748B">Kinetic (Sliding)</text>
  <text x="294" y="200" font-size="10.2" fill="currentColor">F</text>
  <text x="38" y="54" font-size="10.5" fill="currentColor">f</text>
  <text x="170" y="232" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">&#x03BC;r &lt;&lt; &#x03BC;k &lt; &#x03BC;s</text>
  <!-- Divider -->
  <line x1="322" y1="46" x2="322" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Rough inclined plane -->
  <polygon points="364,196 592,196 364,74" fill="#B8860B" fill-opacity="0.08" stroke="#64748B" stroke-width="1.8"/>
  <text x="546" y="188" font-size="11" fill="currentColor">&#x03B8;</text>
  <!-- Block on slope (slope angle atan(122/228) ~ 28 deg) -->
  <g transform="translate(462,126) rotate(28)">
    <rect x="-22" y="-16" width="44" height="30" rx="3" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.6"/>
    <text x="0" y="3" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">m</text>
    <!-- Normal up -->
    <line x1="0" y1="-16" x2="0" y2="-58" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP34G)"/>
    <text x="8" y="-48" font-size="10.2" font-weight="bold" fill="#0F9D58">N</text>
    <!-- Friction up slope -->
    <line x1="-22" y1="0" x2="-66" y2="0" stroke="#B8860B" stroke-width="2.2" marker-end="url(#arrP34R)"/>
    <text x="-46" y="-8" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#B8860B">f</text>
    <!-- mg sin theta down slope -->
    <line x1="22" y1="0" x2="72" y2="0" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP34R)"/>
    <text x="48" y="-8" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#DC2626">mg sin&#x03B8;</text>
    <!-- mg cos theta into slope -->
    <line x1="0" y1="14" x2="0" y2="56" stroke="#2563EB" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arrP34B)"/>
    <text x="8" y="48" font-size="9.2" font-weight="bold" fill="#2563EB">mg cos&#x03B8;</text>
  </g>
  <text x="480" y="218" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">Angle of Repose: tan &#x03B8;r = &#x03BC;s</text>
  <text x="480" y="233" text-anchor="middle" font-size="9.5" fill="#64748B">Down: g(sin&#x03B8;-&#x03BC;cos&#x03B8;) | Up: g(sin&#x03B8;+&#x03BC;cos&#x03B8;)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Static friction:** $0 \le f_s \le \mu_s N$ (self-adjusting); **kinetic:** $f_k = \mu_k N$
- **Angle of friction / repose:** $\tan\lambda = \tan\theta_r = \mu_s$
- **Minimum force to pull a block horizontally:** $F_{\min} = \frac{\mu_s mg}{\sqrt{1 + \mu_s^2}}$ at $\theta = \tan^{-1}\mu_s$ above horizontal
- **Rough incline acceleration:** $a_{\text{down}} = g(\sin\theta - \mu_k\cos\theta)$; $a_{\text{up, retard}} = g(\sin\theta + \mu_k\cos\theta)$
- **Block pressed against vertical wall:** $\mu_s F_{\text{horiz}} \ge mg \implies F_{\min} = \frac{mg}{\mu_s}$
- **Curved slope non-slip:** $\left\lvert\frac{dy}{dx}\right\rvert \le \mu_s$

#### Common Mistakes & Traps
1. **Always writing $f_s = \mu_s N$ even when force is smaller:** If $F = 10\text{ N}$ and $\mu_s N = 40\text{ N}$, friction is **$10\text{ N}$**, NOT $40\text{ N}$ (otherwise friction would accelerate the block backward!).
2. **Assuming friction always slows things down:** Friction opposes *relative slipping*, NOT motion! Static friction is what *accelerates* your foot when you walk and *accelerates* a car forward!
3. **Forgetting to check whether $N = mg$:** Pulling upward at $\theta$ gives $N = mg - F\sin\theta$; pushing downward gives $N = mg + F\sin\theta$.
4. **Assuming friction points upward when a block slides *up* an incline:** Friction opposes velocity relative to the plane, so when moving *up*, friction points *down* (adding to $mg\sin\theta$)!
5. **Thinking $\mu$ depends on surface area:** Friction coefficient depends on surface materials/texture, not contact area.

#### JEE Main Speed Shortcuts
- **Smooth vs rough incline time ratio $t_{\text{rough}} = n\,t_{\text{smooth}}$:** $\frac{a_{\text{rough}}}{a_{\text{smooth}}} = \frac{1}{n^2} \implies \mu_k = \tan\theta\left(1 - \frac{1}{n^2}\right)$! (For $45^\circ$: $\mu_k = 1 - \frac{1}{n^2}$!)
- **Minimum force for horizontal start:** Memorize $\frac{\mu mg}{\sqrt{1+\mu^2}}$ — skips calculus completely!
- **Rough incline "just up" minus "just down":** $|F_{\text{up}}| - |F_{\text{down}}| = 2\mu mg\cos\theta$.

---

### Solved Examples (Topic 3.4)

#### Example 1 (Class 10 Foundation — Static vs Limiting Friction)
A $4\text{ kg}$ block rests on a horizontal floor with $\mu_s = 0.5$ and $\mu_k = 0.4$ ($g = 10\text{ m/s}^2$). Find the friction force and acceleration when pushed horizontally by (i) $12\text{ N}$ and (ii) $30\text{ N}$.
- **Solution:**
  1. $N = mg = 40\text{ N}$, so $f_{s,\max} = 0.5 \times 40 = 20\text{ N}$ and $f_k = 0.4 \times 40 = 16\text{ N}$.
  2. Case (i) $F = 12\text{ N} < 20\text{ N}$: block stays at rest, $a = 0$, self-adjusting $f_s = 12\text{ N}$.
  3. Case (ii) $F = 30\text{ N} > 20\text{ N}$: block slides! Friction drops to $f_k = 16\text{ N}$, so $a = \frac{30 - 16}{4} = 3.5\text{ m/s}^2$.

#### Example 2 (Intermediate — Pressing a Block Against a Vertical Wall)
A $2\text{ kg}$ block is pressed against a rough vertical wall ($\mu_s = 0.25$) by a horizontal force $F$ ($g = 10\text{ m/s}^2$). Find the minimum $F$ needed so the block does not slip down.
- **Solution:**
  1. Horizontal equilibrium: normal reaction from wall $N = F$.
  2. Vertical equilibrium: upward friction balances weight: $f_s = mg = 20\text{ N}$.
  3. Condition $f_{s,\max} \ge mg \implies \mu_s F \ge 20 \implies 0.25 F \ge 20 \implies F_{\min} = 80\text{ N}$.

#### Example 3 (Intermediate — Minimum Pulling Force at an Angle)
A $10\text{ kg}$ block rests on a horizontal surface with $\mu_s = \frac{3}{4}$ ($g = 10\text{ m/s}^2$). Find the minimum force required to just start it moving and the angle it makes with the horizontal.
- **Solution:**
  1. $\tan\theta = \mu_s = \frac{3}{4} \implies \theta = 37^\circ$.
  2. Minimum force:
     $$F_{\min} = \frac{\mu_s mg}{\sqrt{1 + \mu_s^2}} = \frac{0.75 \times 100}{\sqrt{1 + 9/16}} = \frac{75}{5/4} = 60\text{ N}$$

#### Example 4 (JEE Level — Two-Block Maximum Common Force)
A $2\text{ kg}$ block sits on top of an $8\text{ kg}$ block resting on a smooth table. If $\mu_s = 0.5$ between the two blocks ($g = 10\text{ m/s}^2$), find the maximum horizontal force $F$ applied to the $8\text{ kg}$ block so they move together without slipping.
- **Solution:**
  1. The upper $2\text{ kg}$ block is driven *only* by friction from the lower block: $f_{s,\max} = 0.5 \times 2 \times 10 = 10\text{ N}$.
  2. Maximum common acceleration: $a_{\max} = \frac{f_{s,\max}}{m} = \mu_s g = 5\text{ m/s}^2$.
  3. Maximum force on the $8\text{ kg}$ block: $F_{\max} = (8 + 2) a_{\max} = 10 \times 5 = 50\text{ N}$.

#### Example 5 (JEE Main Level — Rough Incline Time of Ascent vs Descent)
A block is projected up a rough $37^\circ$ incline ($\sin 37^\circ = \frac{3}{5}, \cos 37^\circ = \frac{4}{5}$) and returns to the starting point. If the time of descent is $2$ times the time of ascent ($t_d = 2t_a$), find $\mu_k$.
- **Solution:**
  1. Same distance $s = \frac{1}{2}a_{\text{up}} t_a^2 = \frac{1}{2}a_{\text{down}} t_d^2 \implies \frac{a_{\text{up}}}{a_{\text{down}}} = \left(\frac{t_d}{t_a}\right)^2 = 4$.
  2. Substitute $a_{\text{up}} = g(\sin\theta + \mu_k\cos\theta)$ and $a_{\text{down}} = g(\sin\theta - \mu_k\cos\theta)$:
     $$\frac{\sin\theta + \mu_k\cos\theta}{\sin\theta - \mu_k\cos\theta} = 4 \implies 3\sin\theta = 5\mu_k\cos\theta$$
  3. Therefore:
     $$\mu_k = \frac{3}{5}\tan 37^\circ = \frac{3}{5} \times \frac{3}{4} = \frac{9}{20} = 0.45$$

---

### Try These (Topic 3.4)

1. **[Conceptual]** A $5\text{ kg}$ block lies on a rough horizontal table ($\mu_s = 0.4$, $g = 10\text{ m/s}^2$). A horizontal push of $12\text{ N}$ is applied. The friction force acting on the block is:
a) $20\text{ N}$
b) $12\text{ N}$
c) $8\text{ N}$
d) $0\text{ N}$

2. **[Conceptual]** Which ordering of coefficients of friction is generally correct for the same pair of materials?
a) $\mu_s < \mu_k < \mu_r$
b) $\mu_k < \mu_s < \mu_r$
c) $\mu_r < \mu_k < \mu_s$
d) $\mu_r = \mu_k = \mu_s$

3. **[Conceptual]** If the coefficient of static friction between a block and an inclined plane is $\frac{1}{\sqrt{3}}$, the angle of repose is:
a) $30^\circ$
b) $45^\circ$
c) $60^\circ$
d) $15^\circ$

4. **[Conceptual]** Why is it usually easier to *pull* a lawn roller at an upward angle than to *push* it at the same downward angle?
a) Pulling eliminates gravity
b) Pulling reduces the normal reaction, thereby lowering friction
c) Pushing decreases the normal reaction
d) Pulling reverses the coefficient of friction

5. **[Conceptual]** A block slides down a rough $30^\circ$ incline with $\mu_k = \frac{1}{\sqrt{3}}$ ($g = 10\text{ m/s}^2$). Its acceleration down the incline is:
a) $0\text{ m/s}^2$
b) $2.5\text{ m/s}^2$
c) $5\text{ m/s}^2$
d) $10\text{ m/s}^2$

6. **[Conceptual]** A $1\text{ kg}$ block is held stationary against a rough vertical wall ($\mu_s = 0.2$, $g = 10\text{ m/s}^2$). The minimum horizontal push required is:
a) $2\text{ N}$
b) $10\text{ N}$
c) $20\text{ N}$
d) $50\text{ N}$

7. **[Conceptual]** A car starts moving forward from rest on a flat road (no slipping of tyres). The friction force pushing the car forward is:
a) Kinetic friction backward
b) Static friction forward
c) Rolling friction upward
d) Zero

8. **[Conceptual]** A $2\text{ kg}$ block slides across a horizontal floor with initial speed $6\text{ m/s}$ and $\mu_k = 0.3$ ($g = 10\text{ m/s}^2$). What distance does it travel before stopping?
a) $3\text{ m}$
b) $6\text{ m}$
c) $9\text{ m}$
d) $12\text{ m}$

9. **[Conceptual]** A force $F$ acts on a block of mass $m$ at rest on a floor with coefficient $\mu_s$. The maximum possible magnitude of the *net contact force* (resultant of $N$ and $f_s$) when $N = mg$ is:
a) $mg$
b) $\mu_s mg$
c) $mg\sqrt{1 + \mu_s^2}$
d) $mg(1 + \mu_s)$

10. **[Conceptual]** A block of mass $m$ rests on a rough floor with $\mu_s = 1$. The minimum force required (applied at any angle) to just move it is:
a) $mg$
b) $\frac{mg}{\sqrt{2}}$
c) $\frac{mg}{2}$
d) $\sqrt{2}\,mg$

11. **[JEE Main 2021 Mar — 17 March Shift 2]** A body of mass $1\text{ kg}$ rests on a horizontal floor with which it has a coefficient of static friction $\frac{1}{\sqrt{3}}$. It is desired to make the body move by applying the minimum possible force $F\text{ N}$ ($g = 10\text{ m/s}^2$). The value of $F$ is:
a) $2.5\text{ N}$
b) $10\text{ N}$
c) $5\text{ N}$
d) $\frac{10}{\sqrt{3}}\text{ N}$

12. **[JEE Main 2025 Apr]** A cubic block of mass $m$ is sliding down on an inclined plane at $60^\circ$ with an acceleration of $\frac{g}{2}$. The value of the coefficient of kinetic friction is:
a) $\sqrt{3} - 1$
b) $\sqrt{3}$
c) $\sqrt{2}$
d) $1 - \sqrt{3}$

13. **[JEE Main 2024 Apr — 04 Apr Shift 2]** A $2\text{ kg}$ brick begins to slide over a surface which is inclined at an angle of $45^\circ$ with respect to the horizontal axis. The coefficient of static friction between their surfaces is:
a) $1.7$
b) $\frac{1}{\sqrt{3}}$
c) $0.5$
d) $1$

14. **[JEE Main 2024 Apr — 08 Apr Shift 2]** A given object takes $n$ times the time to slide down a $45^\circ$ rough inclined plane as it takes to slide down an identical perfectly smooth $45^\circ$ inclined plane. The coefficient of kinetic friction between the object and the surface of the inclined plane is:
a) $\sqrt{1 - \frac{1}{n^2}}$
b) $1 - n^2$
c) $1 - \frac{1}{n^2}$
d) $\sqrt{1 - n^2}$

15. **[JEE Main 2024 Jan — 30 Jan Shift 2]** A block of mass $m$ is placed on a surface having vertical cross-section given by $y = \frac{x^2}{4}$. If the coefficient of friction is $0.5$, the maximum height above the ground at which the block can be placed without slipping is:
a) $\frac{1}{4}\text{ m}$
b) $\frac{1}{2}\text{ m}$
c) $\frac{1}{6}\text{ m}$
d) $\frac{1}{3}\text{ m}$

### Answer Key (Topic 3.4)
1. b
2. c
3. a
4. b
5. a
6. d
7. b
8. b
9. c
10. b
11. c
12. a
13. d
14. c
15. a

### Step-by-Step Solutions (Topic 3.4)
1. **b:** $f_{s,\max} = 0.4 \times 5 \times 10 = 20\text{ N}$. Since $12\text{ N} < 20\text{ N}$, the block stays at rest and static friction matches the push: $f_s = 12\text{ N}$.
2. **c:** Rolling friction is far smaller than kinetic friction, which is smaller than static friction: $\mu_r < \mu_k < \mu_s$.
3. **a:** $\tan\theta_r = \mu_s = \frac{1}{\sqrt{3}} \implies \theta_r = 30^\circ$.
4. **b:** Pulling upward at $\theta$ gives $N = mg - F\sin\theta$, reducing limiting friction $\mu N$.
5. **a:** Downward component $= mg\sin 30^\circ = 0.5mg$; kinetic friction $= \mu_k mg\cos 30^\circ = \frac{1}{\sqrt{3}}\left(\frac{\sqrt{3}}{2}\right)mg = 0.5mg$. Net force $= 0 \implies a = 0\text{ m/s}^2$.
6. **d:** $\mu_s F = mg \implies F = \frac{1 \times 10}{0.2} = 50\text{ N}$.
7. **b:** The tyre pushes the road backward; by Newton's 3rd law, static friction (no slipping) pushes the tyre forward.
8. **b:** Retardation $a = \mu_k g = 0.3 \times 10 = 3\text{ m/s}^2$. Stopping distance $s = \frac{u^2}{2a} = \frac{36}{6} = 6\text{ m}$.
9. **c:** $R = \sqrt{N^2 + f_{s,\max}^2} = \sqrt{(mg)^2 + (\mu_s mg)^2} = mg\sqrt{1 + \mu_s^2}$.
10. **b:** $F_{\min} = \frac{\mu_s mg}{\sqrt{1 + \mu_s^2}} = \frac{1 \cdot mg}{\sqrt{1 + 1}} = \frac{mg}{\sqrt{2}}$.
11. **c:** Minimum pulling force on a horizontal floor is $F_{\min} = \frac{\mu_s mg}{\sqrt{1 + \mu_s^2}} = \frac{(1/\sqrt{3})(1)(10)}{\sqrt{1 + 1/3}} = \frac{10/\sqrt{3}}{2/\sqrt{3}} = 5\text{ N}$ (applied at angle $\theta = \tan^{-1}(1/\sqrt{3}) = 30^\circ$ above horizontal).
12. **a:** $g\sin 60^\circ - \mu_k g\cos 60^\circ = \frac{g}{2} \implies \frac{\sqrt{3}}{2} - \frac{\mu_k}{2} = \frac{1}{2} \implies \mu_k = \sqrt{3} - 1$.
13. **d:** Angle of repose $\theta_r = 45^\circ \implies \mu_s = \tan 45^\circ = 1$.
14. **c:** On smooth incline $a_1 = g\sin 45^\circ$; on rough incline $a_2 = g(\sin 45^\circ - \mu_k\cos 45^\circ)$. Same distance gives $a_1 t^2 = a_2 (nt)^2 \implies 1 - \mu_k = \frac{1}{n^2} \implies \mu_k = 1 - \frac{1}{n^2}$.
15. **a:** Slope $\tan\theta = \frac{dy}{dx} = \frac{2x}{4} = \frac{x}{2}$. At the slipping limit, $\frac{x}{2} = \mu = 0.5 \implies x = 1\text{ m}$. Hence max height $y = \frac{1^2}{4} = \frac{1}{4}\text{ m}$.

---

## Topic 3.5: Dynamics of Uniform Circular Motion (Level & Banked Roads, Vertical Circle & Conical Pendulum)

### Full Detailed Explanation

#### Everyday Intuition
Swing a bucket of water in a circle overhead: you *feel* the handle tugging your hand inward constantly! Without that inward pull—the **centripetal force**—inertia would send the bucket flying off in a straight tangent line. Take a sharp turn on a flat road and **static friction** on your tyres provides that inward pull; if the road is wet (low $\mu$), you skid outward! That is why highways and railway tracks tilt (**bank**) their outer edge upward—so the *normal reaction* itself leans inward and helps turn your car safely even on slippery ice!

#### Step-by-Step Concept Mechanism
1. **Centripetal Force (NOT a New Force!):**
   - Any object moving in a circle of radius $r$ at speed $v$ (angular speed $\omega = \frac{v}{r}$) has inward acceleration $a_c = \frac{v^2}{r} = \omega^2 r$.
   - Therefore, the **net inward force** supplied by existing forces (tension, friction, normal, gravity) MUST equal:
     $$F_c = \frac{mv^2}{r} = m\omega^2 r$$
   - *(In the rotating frame, you can equivalently balance forces outward with the pseudo **centrifugal force** $m\omega^2 r$!)*
2. **Coin on a Rotating Disc / Spinning Drum ("Rotor"):**
   - **Coin on flat disc:** Friction supplies centripetal pull: $m\omega^2 r \le \mu_s mg \implies \omega_{\max} = \sqrt{\frac{\mu_s g}{r}}$ (and $r_{\max} = \frac{\mu_s g}{\omega^2}$).
   - **Body stuck to inner wall of spinning vertical drum (radius $R$):** Normal force pushes inward ($N = M\omega^2 R$), while upward static friction holds weight ($f_s = Mg \le \mu N = \mu M\omega^2 R$):
     $$\omega_{\min} = \sqrt{\frac{g}{\mu R}}$$
3. **Vehicle on a Level (Unbanked) Circular Road:**
   - Vertical: $N = mg$. Horizontal: $f_s = \frac{mv^2}{r} \le \mu_s mg$:
     $$v_{\max} = \sqrt{\mu_s r g}$$
4. **Vehicle on a Banked Road (Angle $\theta$, Radius $r$):**
   - **Optimum speed (zero friction needed, zero tyre wear!):**
     $N\cos\theta = mg$ and $N\sin\theta = \frac{mv^2}{r}$:
     $$\tan\theta = \frac{v_{\text{opt}}^2}{rg} \implies v_{\text{opt}} = \sqrt{rg\tan\theta}$$
     *(For railway rails separated by gauge distance $d$ with outer rail raised by height $h$: $\tan\theta \approx \sin\theta = \frac{h}{d} = \frac{v^2}{rg}$.)*
   - **Maximum safe speed (with friction $\mu_s$ acting *down* the bank to stop outward skid):**
     - Vertical: $N\cos\theta - f_s\sin\theta = mg$
     - Horizontal: $N\sin\theta + f_s\cos\theta = \frac{mv_{\max}^2}{r}$
     - Putting $f_s = \mu_s N$ and dividing:
       $$v_{\max} = \sqrt{rg\,\frac{\tan\theta + \mu_s}{1 - \mu_s\tan\theta}}$$
     - Solving directly for $\mu_s$:
       $$\mu_s = \frac{v_{\max}^2 - rg\tan\theta}{rg + v_{\max}^2\tan\theta}$$
   - **Minimum safe speed (if $v < v_{\text{opt}}$, car tries to slide *inward* so friction points *up* bank):**
     $$v_{\min} = \sqrt{rg\,\frac{\tan\theta - \mu_s}{1 + \mu_s\tan\theta}} \qquad (\text{if } \tan\theta > \mu_s)$$
5. **Conical Pendulum (String of Length $L$, Angle $\theta$ to Vertical):**
   - Circle radius $r = L\sin\theta$.
   - Vertical: $T\cos\theta = mg$. Horizontal: $T\sin\theta = m\omega^2(L\sin\theta) \implies T = m\omega^2 L$ (notice $\sin\theta$ cancels!).
   - Time period: $T_p = 2\pi\sqrt{\frac{L\cos\theta}{g}}$.
6. **Motion in a Vertical Circle (Mass $m$ on String of Length $l$):**
   - At **lowest point (bottom):** $T_{\max} - mg = \frac{mv_B^2}{l} \implies T_{\max} = mg + \frac{mv_B^2}{l}$.
   - At **highest point (top):** $T_{\min} + mg = \frac{mv_T^2}{l} \implies T_{\min} = \frac{mv_T^2}{l} - mg$.
   - Energy link between bottom and top: $v_B^2 = v_T^2 + 4gl$.
   - **Tension difference (always!):** $T_{\max} - T_{\min} = 6mg$.
   - **Minimum speeds to JUST complete the vertical circle ($T_{\min} = 0$):**
     $$v_{T,\min} = \sqrt{gl}, \qquad v_{\text{mid}} = \sqrt{3gl}, \qquad v_{B,\min} = \sqrt{5gl}$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP35B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP35G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP35R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Banked Road (at v_max), Conical Pendulum &amp; Vertical Circle</text>
  <!-- Left: Banked Road -->
  <polygon points="32,190 212,190 212,102" fill="#B8860B" fill-opacity="0.08" stroke="#64748B" stroke-width="1.8"/>
  <text x="72" y="183" font-size="10.2" fill="currentColor">&#x03B8;</text>
  <g transform="translate(128,136) rotate(-26)">
    <rect x="-18" y="-12" width="36" height="22" rx="3" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.6"/>
    <line x1="0" y1="-12" x2="0" y2="-56" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP35G)"/>
    <text x="8" y="-44" font-size="10" font-weight="bold" fill="#0F9D58">N</text>
    <!-- Friction down slope -->
    <line x1="-18" y1="6" x2="-58" y2="6" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP35R)"/>
    <text x="-44" y="-4" font-size="9.5" font-weight="bold" fill="#DC2626">f</text>
  </g>
  <line x1="128" y1="146" x2="128" y2="188" stroke="#2563EB" stroke-width="2" marker-end="url(#arrP35B)"/>
  <text x="135" y="180" font-size="9.6" font-weight="bold" fill="#2563EB">mg</text>
  <text x="122" y="212" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">v_max=&#x221A;[rg(tan&#x03B8;+&#x03BC;)/(1-&#x03BC;tan&#x03B8;)]</text>
  <text x="122" y="229" text-anchor="middle" font-size="9.3" fill="#64748B">Optimum (&#x03BC;=0): tan&#x03B8;=v&#x00B2;/rg</text>
  <!-- Divider 1 -->
  <line x1="234" y1="46" x2="234" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Conical Pendulum -->
  <line x1="330" y1="54" x2="330" y2="178" stroke="#64748B" stroke-width="1" stroke-dasharray="4,3"/>
  <ellipse cx="330" cy="158" rx="56" ry="14" fill="none" stroke="#B8860B" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="330" y1="58" x2="380" y2="152" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="380" cy="152" r="8" fill="#2563EB" fill-opacity="0.2" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="380" y1="152" x2="352" y2="100" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP35G)"/>
  <text x="369" y="102" font-size="10" font-weight="bold" fill="#0F9D58">T</text>
  <line x1="380" y1="160" x2="380" y2="194" stroke="#DC2626" stroke-width="2" marker-end="url(#arrP35R)"/>
  <text x="387" y="190" font-size="9.6" font-weight="bold" fill="#DC2626">mg</text>
  <text x="339" y="88" font-size="9.6" fill="currentColor">&#x03B8;</text>
  <text x="312" y="114" font-size="9.4" fill="#2563EB">L</text>
  <text x="330" y="212" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">T = m &#x03C9;&#x00B2; L</text>
  <text x="330" y="229" text-anchor="middle" font-size="9.3" fill="#64748B">r = L sin &#x03B8;, cos&#x03B8; = g/(&#x03C9;&#x00B2;L)</text>
  <!-- Divider 2 -->
  <line x1="428" y1="46" x2="428" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Vertical Circle -->
  <circle cx="534" cy="126" r="56" fill="none" stroke="#64748B" stroke-width="1.6" stroke-dasharray="5,3"/>
  <circle cx="534" cy="126" r="3" fill="#B8860B"/>
  <!-- Top -->
  <circle cx="534" cy="70" r="6" fill="#DC2626"/>
  <text x="534" y="56" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#DC2626">Top: v&#x2265;&#x221A;(gl), T_min</text>
  <!-- Mid -->
  <circle cx="590" cy="126" r="5" fill="#B8860B"/>
  <text x="598" y="129" font-size="9" font-weight="bold" fill="#B8860B">&#x221A;(3gl)</text>
  <!-- Bottom -->
  <circle cx="534" cy="182" r="6" fill="#0F9D58"/>
  <text x="534" y="200" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#0F9D58">Bottom: v&#x2265;&#x221A;(5gl), T_max</text>
  <line x1="534" y1="182" x2="534" y2="148" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP35G)"/>
  <text x="524" y="164" text-anchor="end" font-size="9" font-weight="bold" fill="#0F9D58">T</text>
  <text x="534" y="226" text-anchor="middle" font-size="9.8" font-weight="bold" fill="currentColor">T_max - T_min = 6 mg</text>
</svg>

#### Formulas, Symbols & Conditions
- **Centripetal force:** $F_c = \frac{mv^2}{r} = m\omega^2 r = m\left(\frac{2\pi}{T}\right)^2 r$
- **Unbanked flat turn:** $v_{\max} = \sqrt{\mu_s rg}$; **coin on disc:** $\omega_{\max} = \sqrt{\frac{\mu_s g}{r}}$
- **Spinning drum (radius $R$):** $\omega_{\min} = \sqrt{\frac{g}{\mu_s R}}$
- **Banked road:** $v_{\text{opt}} = \sqrt{rg\tan\theta}$; $v_{\max} = \sqrt{rg\frac{\tan\theta + \mu_s}{1 - \mu_s\tan\theta}}$
- **Conical pendulum:** $T = m\omega^2 L$, $\omega = \sqrt{\frac{g}{L\cos\theta}}$
- **Vertical circle (string length $l$):** $T_{\max} = mg + \frac{mv_B^2}{l}$, $T_{\min} = \frac{mv_T^2}{l} - mg$, $v_B^2 = v_T^2 + 4gl$

#### Common Mistakes & Traps
1. **Treating "centripetal force" as an extra arrow on the FBD:** NEVER draw $mv^2/r$ as a separate force alongside $T$ and $mg$ in the ground frame—$mv^2/r$ is the *result* ($m a_c$) of those real forces!
2. **Putting friction *up* the banked road at $v_{\max}$:** At maximum speed, the car tends to fly *up/outward*, so friction acts **downward along the slope** to pull it inward!
3. **Forgetting spring stretch in circular motion:** If a block of mass $m$ is attached to a spring of natural length $l_0$ and spins at $\omega$, the circle radius is **$l_0 + x$**, NOT $l_0$! Write $kx = m\omega^2(l_0 + x)$.
4. **Mixing rpm and rad/s:** Always convert $\omega = \frac{2\pi N}{60}\text{ rad/s}$ (where $N$ is rpm) or $\omega = 2\pi f$ (where $f$ is rev/s).
5. **Forgetting $\mu\tan\theta < 1$ denominator check:** If $\mu_s\tan\theta \ge 1$, the car theoretically cannot skid outward at *any* speed!

#### JEE Main Speed Shortcuts
- **Coin slip scaling:** Since $\omega^2 r = \mu g = \text{const}$, halving $\omega$ quadruples $r$ ($r \propto \frac{1}{\omega^2}$)!
- **Vertical circle tension ratio $\frac{T_{\max}}{T_{\min}} = k$:** Use $\frac{v_T^2 + 5gl}{v_T^2 - gl} = k$ directly to find $v_T$ in two lines!
- **Central force $F \propto R^{-n}$:** Set $m\omega^2 R \propto R^{-n} \implies \omega^2 \propto R^{-(n+1)} \implies T \propto R^{(n+1)/2}$! (For $F \propto R^{-3}$, $T \propto R^2$!)

---

### Solved Examples (Topic 3.5)

#### Example 1 (Class 10 Foundation — Flat Road Turn)
A $1000\text{ kg}$ car takes a level circular turn of radius $40\text{ m}$ where $\mu_s = 0.4$ ($g = 10\text{ m/s}^2$). Find the maximum safe speed.
- **Solution:**
  $$v_{\max} = \sqrt{\mu_s r g} = \sqrt{0.4 \times 40 \times 10} = \sqrt{160} = 4\sqrt{10}\text{ m/s} \approx 12.6\text{ m/s}$$

#### Example 2 (Intermediate — Optimum Banking Angle & Rail Elevation)
A curved track of radius $200\text{ m}$ is designed for trains travelling at $20\text{ m/s}$ with zero sideways thrust on the rails ($g = 10\text{ m/s}^2$). Find $\tan\theta$ and the elevation of the outer rail if the rails are $1.5\text{ m}$ apart.
- **Solution:**
  1. $\tan\theta = \frac{v^2}{rg} = \frac{400}{200 \times 10} = 0.2$.
  2. For small $\theta$, $\frac{h}{d} \approx \tan\theta \implies h = 1.5 \times 0.2 = 0.3\text{ m} = 30\text{ cm}$.

#### Example 3 (Intermediate — Conical Pendulum)
A $0.5\text{ kg}$ bob attached to a $1\text{ m}$ string rotates in a horizontal circle with the string making $60^\circ$ with the vertical ($g = 10\text{ m/s}^2$). Find tension $T$ and angular speed $\omega$.
- **Solution:**
  1. Vertical equilibrium: $T\cos 60^\circ = mg \implies T(0.5) = 5 \implies T = 10\text{ N}$.
  2. Since $T = m\omega^2 L$: $10 = 0.5\,\omega^2(1) \implies \omega^2 = 20 \implies \omega = 2\sqrt{5}\text{ rad/s}$.

#### Example 4 (JEE Level — Vertical Circle Tension Ratio)
A $1\text{ kg}$ stone tied to a $2\text{ m}$ string whirls in a vertical circle with speed $12\text{ m/s}$ at the lowest point ($g = 10\text{ m/s}^2$). Find the tension at the lowest point and at the highest point.
- **Solution:**
  1. Bottom tension: $T_B = mg + \frac{mv_B^2}{l} = 10 + \frac{1 \times 144}{2} = 82\text{ N}$.
  2. Top speed: $v_T^2 = v_B^2 - 4gl = 144 - 80 = 64 \implies v_T = 8\text{ m/s}$.
  3. Top tension: $T_T = \frac{mv_T^2}{l} - mg = \frac{64}{2} - 10 = 22\text{ N}$. *(Quick check: $T_B - T_T = 82 - 22 = 60\text{ N} = 6mg$ ✓!)*

#### Example 5 (JEE Main Level — Block Held by Spring in Horizontal Circle)
A $0.2\text{ kg}$ block tied to a light spring ($k = 18\text{ N/m}$, natural length $0.4\text{ m}$) moves in a horizontal circle on a smooth table at $\omega = 6\text{ rad/s}$. Find the elongation of the spring and tension.
- **Solution:**
  1. Let elongation be $x$; circle radius is $r = 0.4 + x$.
  2. Spring provides centripetal force:
     $$kx = m\omega^2(0.4 + x) \implies 18x = 0.2 \times 36(0.4 + x) = 7.2(0.4 + x)$$
  3. Solve: $10.8x = 2.88 \implies x = \frac{2.88}{10.8} = \frac{4}{15}\text{ m} \approx 0.267\text{ m}$.
  4. Tension: $T = kx = 18 \times \frac{4}{15} = 4.8\text{ N}$.

---

### Try These (Topic 3.5)

1. **[Conceptual]** A stone is whirled in a horizontal circle at constant speed by a string. If the string suddenly breaks, the stone immediately flies off:
a) Radially outward
b) Radially inward
c) Tangentially to the circle
d) Straight upward

2. **[Conceptual]** The maximum safe speed of a car taking an unbanked flat curve of radius $r$ with static friction $\mu_s$ is:
a) $\mu_s rg$
b) $\sqrt{\mu_s rg}$
c) $\sqrt{\frac{rg}{\mu_s}}$
d) $\sqrt{\frac{\mu_s g}{r}}$

3. **[Conceptual]** A highway curve of radius $100\text{ m}$ is banked for an optimum speed of $10\text{ m/s}$ ($g = 10\text{ m/s}^2$). What should $\tan\theta$ be?
a) $0.05$
b) $0.10$
c) $0.20$
d) $1.00$

4. **[Conceptual]** A particle of mass $m$ tied to a string of length $l$ just completes a vertical circle. Its minimum speed at the **lowest** point must be:
a) $\sqrt{gl}$
b) $\sqrt{2gl}$
c) $\sqrt{3gl}$
d) $\sqrt{5gl}$

5. **[Conceptual]** When a particle completes a vertical circle on a string, the difference between tension at the lowest point and highest point ($T_{\max} - T_{\min}$) is always:
a) $2mg$
b) $4mg$
c) $5mg$
d) $6mg$

6. **[Conceptual]** In a conical pendulum with string length $L$ rotating at angular speed $\omega$, the tension in the string is:
a) $m\omega^2 L\sin\theta$
b) $m\omega^2 L\cos\theta$
c) $m\omega^2 L$
d) $mg\cos\theta$

7. **[Conceptual]** A car negotiates a banked curve at speed *greater* than the optimum speed $v_{\text{opt}}$. In which direction does static friction act on the tyres (along the road surface)?
a) Up the incline
b) Down the incline
c) Tangent to the circle forward
d) Zero

8. **[Conceptual]** A $2\text{ kg}$ stone moves in a horizontal circle of radius $1\text{ m}$ at constant speed $4\text{ m/s}$. The centripetal force on it is:
a) $8\text{ N}$
b) $16\text{ N}$
c) $32\text{ N}$
d) $64\text{ N}$

9. **[Conceptual]** A coin sits on a horizontal turntable spinning at $\omega$. If its distance $r$ from the centre is doubled, the maximum angular speed before slipping changes by a factor of:
a) $\sqrt{2}$
b) $\frac{1}{\sqrt{2}}$
c) $2$
d) $\frac{1}{2}$

10. **[Conceptual]** A particle moves in a circle of radius $R$ under a central force $F \propto R^{-3}$. How does its time period $T$ depend on $R$?
a) $T \propto R$
b) $T \propto R^{3/2}$
c) $T \propto R^2$
d) $T \propto R^3$

11. **[JEE Main 2026 Jan — 21 January Shift 2]** A large drum having radius $R$ is spinning around its axis with angular velocity $\omega$. The minimum value of $\omega$ so that a body of mass $M$ remains stuck to the inner wall of the drum, taking the coefficient of friction between the drum surface and mass $M$ as $\mu$, is:
a) $\sqrt{\frac{\mu g}{R}}$
b) $\sqrt{\frac{g}{2\mu R}}$
c) $\sqrt{\frac{2g}{\mu R}}$
d) $\sqrt{\frac{g}{\mu R}}$

12. **[JEE Main 2025 Jan]** A string of length $L$ is fixed at one end and carries a mass of $M$ at the other end. The mass makes $\left(\frac{3}{\pi}\right)$ rotations per second about the vertical axis passing through the fixed end of the string (conical pendulum). The tension in the string is:
a) $9\,ML$
b) $18\,ML$
c) $36\,ML$
d) $72\,ML$

13. **[JEE Main 2025 Jan]** A car of mass $m$ moves on a banked road having radius $r$ and banking angle $\theta$. To avoid slipping from the banked road, the maximum permissible speed of the car is $v_0$. The coefficient of friction $\mu$ between the wheels of the car and the banked road is:
a) $\mu = \frac{v_0^2 + rg\tan\theta}{rg + v_0^2\tan\theta}$
b) $\mu = \frac{v_0^2 - rg\tan\theta}{rg - v_0^2\tan\theta}$
c) $\mu = \frac{v_0^2 - rg\tan\theta}{rg + v_0^2\tan\theta}$
d) $\mu = \frac{v_0^2 + rg\tan\theta}{rg - v_0^2\tan\theta}$

14. **[JEE Main 2024 Jan — 27 Jan Shift 1]** A train is moving with a speed of $12\text{ m/s}$ on rails which are $1.5\text{ m}$ apart. To negotiate a curve of radius $400\text{ m}$, the height by which the outer rail should be raised with respect to the inner rail is (given $g = 10\text{ m/s}^2$):
a) $6.0\text{ cm}$
b) $5.4\text{ cm}$
c) $4.8\text{ cm}$
d) $4.2\text{ cm}$

15. **[JEE Main 2023 Apr — 11 Apr Shift 1]** A coin placed on a rotating table just slips when it is placed at a distance of $1\text{ cm}$ from the centre. If the angular velocity of the table is halved, it will just slip when placed at a distance of _____ from the centre:
a) $8\text{ cm}$
b) $4\text{ cm}$
c) $1\text{ cm}$
d) $2\text{ cm}$

### Answer Key (Topic 3.5)
1. c
2. b
3. b
4. d
5. d
6. c
7. b
8. c
9. b
10. c
11. d
12. c
13. c
14. b
15. b

### Step-by-Step Solutions (Topic 3.5)
1. **c:** Once tension vanishes, zero net horizontal force acts; by inertia, the stone leaves along the instantaneous tangent.
2. **b:** $\frac{mv^2}{r} \le \mu_s mg \implies v_{\max} = \sqrt{\mu_s rg}$.
3. **b:** $\tan\theta = \frac{v^2}{rg} = \frac{100}{100 \times 10} = 0.10$.
4. **d:** Just completing the loop sets $T_{\text{top}} = 0 \implies v_T = \sqrt{gl}$, so $v_B = \sqrt{v_T^2 + 4gl} = \sqrt{5gl}$.
5. **d:** $T_{\max} - T_{\min} = \left(mg + \frac{mv_B^2}{l}\right) - \left(\frac{mv_T^2}{l} - mg\right) = 2mg + \frac{m(4gl)}{l} = 6mg$.
6. **c:** Horizontal equation is $T\sin\theta = m\omega^2 r = m\omega^2(L\sin\theta) \implies T = m\omega^2 L$.
7. **b:** Above optimum speed, the car tends to skid outward (up the bank), so static friction pulls inward (**down the incline**).
8. **c:** $F_c = \frac{mv^2}{r} = \frac{2 \times 16}{1} = 32\text{ N}$.
9. **b:** $\omega_{\max} = \sqrt{\frac{\mu g}{r}} \propto \frac{1}{\sqrt{r}}$; doubling $r$ divides $\omega_{\max}$ by $\sqrt{2}$.
10. **c:** $m\omega^2 R = \frac{K}{R^3} \implies \omega^2 = \frac{K}{mR^4} \implies \left(\frac{2\pi}{T}\right)^2 \propto \frac{1}{R^4} \implies T \propto R^2$.
11. **d:** Normal force provides centripetal force: $N = M\omega^2 R$. To keep the block stuck, $\mu N \ge Mg \implies \mu M\omega^2 R \ge Mg \implies \omega_{\min} = \sqrt{\frac{g}{\mu R}}$.
12. **c:** Angular speed $\omega = 2\pi f = 2\pi\left(\frac{3}{\pi}\right) = 6\text{ rad/s}$. In a conical pendulum, $T\sin\theta = M\omega^2(L\sin\theta) \implies T = M\omega^2 L = M(36)L = 36\,ML$.
13. **c:** At $v_0$, vertical: $N\cos\theta - \mu N\sin\theta = mg$; horizontal: $N\sin\theta + \mu N\cos\theta = \frac{mv_0^2}{r}$. Dividing: $\frac{\tan\theta + \mu}{1 - \mu\tan\theta} = \frac{v_0^2}{rg} \implies \mu = \frac{v_0^2 - rg\tan\theta}{rg + v_0^2\tan\theta}$.
14. **b:** $\frac{h}{1.5} = \tan\theta = \frac{v^2}{rg} = \frac{12^2}{400 \times 10} = \frac{144}{4000} = 0.036$. Hence $h = 1.5 \times 0.036 = 0.054\text{ m} = 5.4\text{ cm}$.
15. **b:** At slip limit, $\mu g = \omega^2 r$. So $\omega^2(1\text{ cm}) = \left(\frac{\omega}{2}\right)^2 R \implies R = 4\text{ cm}$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 23 January Shift 2]** A block sliding down a smooth inclined plane of slope $\theta$ is given an upward momentum at $t = 0$ so that it starts moving up the inclined surface with velocity $u$. The distance $S$ travelled by the block before its velocity becomes zero is:
a) $\frac{2u^2}{\cos\theta}$
b) $\frac{u^2}{2g\sin\theta}$
c) $\frac{u^2}{2g\cos\theta}$
d) $\frac{u^2}{\sqrt{2}g\cos\theta}$

2. **[JEE Main 2025 Apr]** The length of a light elastic string is $1.4\text{ m}$ when the tension on it is $5\text{ N}$. If the tension increases to $7\text{ N}$, the length of the string becomes $1.56\text{ m}$. The original (natural) length of the string is:
a) $0.8\text{ m}$
b) $0.9\text{ m}$
c) $1.0\text{ m}$
d) $1.2\text{ m}$

3. **[JEE Main 2024 Apr — 05 Apr Shift 2]** A heavy box of mass $50\text{ kg}$ is moving on a horizontal surface. If the coefficient of kinetic friction between the box and the horizontal surface is $0.3$, then the force of kinetic friction is ($g = 9.8\text{ m/s}^2$):
a) $1.47\text{ N}$
b) $147\text{ N}$
c) $14.7\text{ N}$
d) $1470\text{ N}$

4. **[JEE Main 2024 Apr — 06 Apr Shift 2]** A body of weight $200\text{ N}$ is suspended from a tree branch through a chain of mass $10\text{ kg}$. The branch pulls the chain by a force equal to (if $g = 10\text{ m/s}^2$):
a) $100\text{ N}$
b) $200\text{ N}$
c) $300\text{ N}$
d) $150\text{ N}$

5. **[JEE Main 2024 Apr — 06 Apr Shift 2]** A car of $800\text{ kg}$ is taking a turn on a banked road of radius $300\text{ m}$ and angle of banking $30^\circ$. If the coefficient of static friction is $0.2$, then the maximum speed with which the car can negotiate the turn safely is ($g = 10\text{ m/s}^2$, $\sqrt{3} = 1.73$):
a) $264\text{ m/s}$
b) $51.4\text{ m/s}$
c) $70.4\text{ m/s}$
d) $102.8\text{ m/s}$

6. **[JEE Main 2024 Apr — 09 Apr Shift 1]** A light unstretchable string passing over a smooth light pulley connects two blocks of masses $m_1$ and $m_2$. If the acceleration of the system is $\frac{g}{8}$, then the ratio of the masses $\frac{m_2}{m_1}$ (with $m_2 > m_1$) is:
a) $8 : 1$
b) $5 : 3$
c) $4 : 3$
d) $9 : 7$

7. **[JEE Main 2024 Jan — 01 Feb Shift 2]** A body of mass $4\text{ kg}$ experiences two forces $\vec{F}_1 = 5\hat{i} + 8\hat{j} + 7\hat{k}$ and $\vec{F}_2 = 3\hat{i} - 4\hat{j} - 3\hat{k}$ (in N). The acceleration acting on the body (in $\text{m/s}^2$) is:
a) $-2\hat{i} - \hat{j} - \hat{k}$
b) $4\hat{i} + 2\hat{j} + 2\hat{k}$
c) $2\hat{i} + \hat{j} + \hat{k}$
d) $2\hat{i} + 3\hat{j} + 3\hat{k}$

8. **[JEE Main 2024 Jan — 27 Jan Shift 1]** A body of mass $1000\text{ kg}$ is moving horizontally with a velocity of $6\text{ m/s}$. If $200\text{ kg}$ extra mass is gently added vertically, the final horizontal velocity (in m/s) is:
a) $6$
b) $2$
c) $3$
d) $5$

9. **[JEE Main 2024 Jan — 27 Jan Shift 2]** Given below are two statements:
Statement (I): The limiting force of static friction depends on the area of contact and is independent of materials.
Statement (II): The limiting force of kinetic friction is independent of the area of contact and depends on materials.
In the light of the above statements, choose the most appropriate answer:
a) Statement I is correct but Statement II is incorrect
b) Statement I is incorrect but Statement II is correct
c) Both Statement I and Statement II are incorrect
d) Both Statement I and Statement II are correct

10. **[JEE Main 2024 Jan — 29 Jan Shift 2]** A stone of mass $900\text{ g}$ is tied to a string and moved in a vertical circle of radius $1\text{ m}$ making $10\text{ rpm}$. The tension in the string when the stone is at the lowest point is (take $\pi^2 = 9.8$ and $g = 9.8\text{ m/s}^2$):
a) $97\text{ N}$
b) $9.8\text{ N}$
c) $8.82\text{ N}$
d) $17.8\text{ N}$

11. **[JEE Main 2024 Jan — 31 Jan Shift 1]** A coin is placed on a disc. The coefficient of friction between the coin and the disc is $\mu$. If the distance of the coin from the centre of the disc is $r$, the maximum angular velocity which can be given to the disc so that the coin does not slip away is:
a) $\frac{\mu g}{r}$
b) $\sqrt{\frac{r}{\mu g}}$
c) $\sqrt{\frac{\mu g}{r}}$
d) $\frac{\mu}{\sqrt{rg}}$

12. **[JEE Main 2024 Jan — 31 Jan Shift 2]** A block of mass $5\text{ kg}$ is placed on a rough inclined surface of angle $30^\circ$ with $\mu = 0.1$. If $\vec{F}_1$ is the force (parallel to the plane) required to just move the block up and $\vec{F}_2$ is the force required to just prevent it from sliding down, then $|\vec{F}_1| - |\vec{F}_2|$ is ($g = 10\text{ m/s}^2$):
a) $25\sqrt{3}\text{ N}$
b) $5\sqrt{3}\text{ N}$
c) $2.5\sqrt{3}\text{ N}$
d) $10\text{ N}$

13. **[JEE Main 2023 Apr — 06 Apr Shift 1]** A small block of mass $100\text{ g}$ is tied to a spring of spring constant $7.5\text{ N/m}$ and natural length $20\text{ cm}$. The other end of the spring is fixed at a point $A$. If the block moves in a circular path on a smooth horizontal surface with constant angular velocity $5\text{ rad/s}$ about point $A$, then tension in the spring is:
a) $0.75\text{ N}$
b) $0.25\text{ N}$
c) $0.50\text{ N}$
d) $1.5\text{ N}$

14. **[JEE Main 2023 Apr — 08 Apr Shift 1]** At any instant the velocity of a particle of mass $500\text{ g}$ is $(2t\hat{i} + 3t^2\hat{j})\text{ m/s}$. If the force acting on the particle at $t = 1\text{ s}$ is $(\hat{i} + x\hat{j})\text{ N}$, then the value of $x$ will be:
a) $3$
b) $4$
c) $2$
d) $6$

15. **[JEE Main 2023 Apr — 11 Apr Shift 2]** A body of mass $500\text{ g}$ moves along the $x$-axis such that its velocity varies with displacement $x$ according to $v = 10\sqrt{x}\text{ m/s}$. The force acting on the body is:
a) $125\text{ N}$
b) $25\text{ N}$
c) $166\text{ N}$
d) $5\text{ N}$

16. **[JEE Main 2023 Apr — 15 Apr Shift 1]** The position vector of a particle related to time $t$ is given by $\vec{r} = (10t\hat{i} + 15t^2\hat{j} + 7\hat{k})\text{ m}$. The direction of net force experienced by the particle is:
a) Positive $x$-axis
b) In $x$-$y$ plane
c) Positive $y$-axis
d) Positive $z$-axis

17. **[JEE Main 2021 Aug — 26 Aug Shift 1]** The initial mass of a rocket is $1000\text{ kg}$. At what rate should the fuel be burnt so that the rocket is given an upward acceleration of $20\text{ m/s}^2$, if exhaust gases come out at a relative speed of $500\text{ m/s}$ with respect to the rocket? ($g = 10\text{ m/s}^2$)
a) $6.0 \times 10^2\text{ kg/s}$
b) $500\text{ kg/s}$
c) $10\text{ kg/s}$
d) $60\text{ kg/s}$

18. **[JEE Main 2021 Jul — 22 July 2021 Shift 1]** A bullet of mass $4\text{ g}$ is fired from a gun of mass $4\text{ kg}$. If the bullet moves with muzzle speed $50\text{ m/s}$, the impulse imparted to the gun and velocity of recoil of the gun are:
a) $0.4\text{ kg}\cdot\text{m/s},\; 0.1\text{ m/s}$
b) $0.2\text{ kg}\cdot\text{m/s},\; 0.05\text{ m/s}$
c) $0.2\text{ kg}\cdot\text{m/s},\; 0.1\text{ m/s}$
d) $0.4\text{ kg}\cdot\text{m/s},\; 0.05\text{ m/s}$

19. **[JEE Main 2021 Mar — 16 March Shift 1]** A block of $200\text{ g}$ mass moves with a uniform speed in a horizontal circular groove with vertical side walls of radius $20\text{ cm}$. If the block takes $40\text{ s}$ to complete one round, the normal force by the side walls of the groove is:
a) $0.0314\text{ N}$
b) $9.859 \times 10^{-2}\text{ N}$
c) $6.28 \times 10^{-3}\text{ N}$
d) $9.859 \times 10^{-4}\text{ N}$

20. **[JEE Main 2021 Feb — 25 Feb Shift 1]** A small bob tied at one end of a thin string of length $1\text{ m}$ describes a vertical circle such that the maximum and minimum tensions in the string are in the ratio $5 : 1$. The velocity of the bob at the highest position is ($g = 10\text{ m/s}^2$):
a) $\sqrt{10}\text{ m/s}$
b) $5\text{ m/s}$
c) $\sqrt{5}\text{ m/s}$
d) $10\text{ m/s}$

21. **[Practice]** A $6\text{ kg}$ block rests on a horizontal floor ($\mu_s = 0.5, \mu_k = 0.4$, $g = 10\text{ m/s}^2$). A horizontal force $F = 42\text{ N}$ pushes it. What is its acceleration?
a) $2\text{ m/s}^2$
b) $3\text{ m/s}^2$
c) $4\text{ m/s}^2$
d) $7\text{ m/s}^2$

22. **[Practice]** A $0.4\text{ kg}$ ball strikes a wall at $10\text{ m/s}$ making $30^\circ$ with the **normal** and rebounds symmetrically with the same speed. The magnitude of impulse exerted by the wall is:
a) $4\text{ N}\cdot\text{s}$
b) $4\sqrt{3}\text{ N}\cdot\text{s}$
c) $8\text{ N}\cdot\text{s}$
d) $2\sqrt{3}\text{ N}\cdot\text{s}$

23. **[Practice]** A lift of total mass $800\text{ kg}$ accelerates downward at $2\text{ m/s}^2$ ($g = 10\text{ m/s}^2$). The tension in the supporting cable is:
a) $9600\text{ N}$
b) $8000\text{ N}$
c) $6400\text{ N}$
d) $1600\text{ N}$

24. **[Practice]** A block of mass $m$ rests on a smooth table and is pushed by a force $F$ at $60^\circ$ **below** the horizontal. The normal reaction from the table is:
a) $mg$
b) $mg - \frac{F}{2}$
c) $mg + \frac{\sqrt{3}}{2}F$
d) $mg + \frac{F}{2}$

25. **[Practice]** A $1\text{ kg}$ mass and a $3\text{ kg}$ mass sit in contact on a smooth horizontal floor. If $20\text{ N}$ pushes the $3\text{ kg}$ mass toward the $1\text{ kg}$ mass, the contact force between them is:
a) $5\text{ N}$
b) $10\text{ N}$
c) $15\text{ N}$
d) $20\text{ N}$

26. **[Practice]** A uniform rod of length $L$ and mass $M$ lies on a smooth table and is pulled at one end along its length by force $F$. The tension in the rod at a distance $\frac{L}{4}$ from the *pulled* end is:
a) $\frac{F}{4}$
b) $\frac{F}{2}$
c) $\frac{3F}{4}$
d) $F$

27. **[Practice]** A $3\text{ kg}$ block hangs from a vertical spring ($k = 100\text{ N/m}$) inside a lift accelerating upward at $5\text{ m/s}^2$ ($g = 10\text{ m/s}^2$). In equilibrium relative to the lift, the spring extension is:
a) $0.15\text{ m}$
b) $0.30\text{ m}$
c) $0.45\text{ m}$
d) $0.60\text{ m}$

28. **[Practice]** A $15\text{ N/m}$ spring is cut in ratio $1 : 2$. The two pieces are reconnected in **series**. The effective spring constant is:
a) $5\text{ N/m}$
b) $15\text{ N/m}$
c) $30\text{ N/m}$
d) $67.5\text{ N/m}$

29. **[Practice]** A $5\text{ kg}$ block at rest explodes into two pieces of masses $2\text{ kg}$ and $3\text{ kg}$. If the $2\text{ kg}$ piece moves at $9\text{ m/s}$, the speed of the $3\text{ kg}$ piece is:
a) $4\text{ m/s}$
b) $6\text{ m/s}$
c) $9\text{ m/s}$
d) $13.5\text{ m/s}$

30. **[Practice]** Two blocks $m = 3\text{ kg}$ (on top) and $M = 5\text{ kg}$ (below, on smooth floor) have $\mu_s = 0.4$ between them ($g = 10\text{ m/s}^2$). The maximum horizontal force applied to $M$ so both move together without slipping is:
a) $12\text{ N}$
b) $20\text{ N}$
c) $32\text{ N}$
d) $48\text{ N}$

31. **[Practice]** Same system as Q30 ($m = 3\text{ kg}$ on top of $M = 5\text{ kg}$ on smooth floor, $\mu_s = 0.4$): if the horizontal force is instead applied to the **upper** block $m$, the maximum force for no slipping is:
a) $12\text{ N}$
b) $19.2\text{ N}$
c) $32\text{ N}$
d) $24\text{ N}$

32. **[Practice]** A block of mass $m$ slides from rest on a frictionless wedge of angle $\theta$. What constant horizontal acceleration of the wedge causes the block to stay at rest relative to the wedge?
a) $g\sin\theta$
b) $g\cos\theta$
c) $g\tan\theta$
d) $g\cot\theta$

33. **[Practice]** A $2\text{ kg}$ block is pressed against a vertical wall ($\mu_s = 0.5$) by a horizontal force of $60\text{ N}$ ($g = 10\text{ m/s}^2$). The upward static friction exerted by the wall is:
a) $30\text{ N}$
b) $20\text{ N}$
c) $10\text{ N}$
d) $0\text{ N}$

34. **[Practice]** A car travels around a banked circular track ($r = 100\text{ m}$, $\theta = 45^\circ$, $\mu_s = 0.5$, $g = 10\text{ m/s}^2$). Its maximum safe speed is:
a) $\sqrt{500}\text{ m/s}$
b) $\sqrt{1000}\text{ m/s}$
c) $\sqrt{3000}\text{ m/s}$
d) $\sqrt{1500}\text{ m/s}$

35. **[Practice]** A $1\text{ kg}$ ball on a $1\text{ m}$ string rotates in a vertical circle with speed $10\text{ m/s}$ at the lowest point ($g = 10\text{ m/s}^2$). The tension at the horizontal position (when the string is level) is:
a) $60\text{ N}$
b) $80\text{ N}$
c) $90\text{ N}$
d) $110\text{ N}$

36. **[Practice]** A motorcyclist drives inside a hollow spherical globe ("well of death" sphere) of radius $R = 10\text{ m}$. The minimum speed required at the **highest** point to stay in contact with the wall is ($g = 10\text{ m/s}^2$):
a) $5\text{ m/s}$
b) $10\text{ m/s}$
c) $10\sqrt{2}\text{ m/s}$
d) $20\text{ m/s}$

37. **[Practice]** Water streams out horizontally from a nozzle of cross-section $10^{-3}\text{ m}^2$ at $10\text{ m/s}$ and strikes a vertical wall squarely, coming to rest without rebounding ($\rho = 1000\text{ kg/m}^3$). The force exerted on the wall is:
a) $10\text{ N}$
b) $50\text{ N}$
c) $100\text{ N}$
d) $200\text{ N}$

38. **[Practice]** A $4\text{ kg}$ block hangs from a ceiling by a light string; an identical $4\text{ kg}$ block hangs directly beneath it by a second spring ($k = 200\text{ N/m}$, $g = 10\text{ m/s}^2$). The **instant** the upper string is cut, the downward acceleration of the upper block is:
a) $0\text{ m/s}^2$
b) $10\text{ m/s}^2$
c) $15\text{ m/s}^2$
d) $20\text{ m/s}^2$

39. **[Practice]** A pendulum bob in a car accelerating horizontally at $a$ tilts backward by angle $\theta$ from the vertical. If the car moves with the same magnitude of deceleration $-a$, the bob tilts:
a) Backward by $\theta$
b) Forward by $\theta$
c) Vertically downward ($\theta = 0$)
d) Forward by $2\theta$

40. **[Practice]** A $500\text{ g}$ stone moves with velocity $\vec{v} = (3\hat{i} + 4\hat{j})\text{ m/s}$. A constant force acts on it for $2\text{ s}$ so its velocity becomes $(-3\hat{i} + 4\hat{j})\text{ m/s}$. The magnitude of the constant force is:
a) $1.5\text{ N}$
b) $2.0\text{ N}$
c) $2.5\text{ N}$
d) $3.0\text{ N}$

### Answer Key (Unit-End Practice Set)
1. b
2. c
3. b
4. c
5. b
6. d
7. c
8. d
9. b
10. b
11. c
12. b
13. a
14. a
15. b
16. c
17. d
18. b
19. d
20. b
21. b
22. b
23. c
24. c
25. a
26. c
27. c
28. b
29. b
30. c
31. b
32. c
33. b
34. c
35. b
36. b
37. c
38. d
39. b
40. a

### Detailed Explanations (Unit-End Practice Set)
1. **b:** Retardation along the smooth incline is $a = -g\sin\theta$. Using $v^2 = u^2 + 2as$: $0 = u^2 - 2g\sin\theta \cdot S \implies S = \frac{u^2}{2g\sin\theta}$.
2. **c:** Hooke's law: $T = k(\ell - \ell_0)$. So $\frac{5}{7} = \frac{1.4 - \ell_0}{1.56 - \ell_0} \implies 7.8 - 5\ell_0 = 9.8 - 7\ell_0 \implies 2\ell_0 = 2.0 \implies \ell_0 = 1.0\text{ m}$.
3. **b:** $f_k = \mu_k N = \mu_k mg = 0.3 \times 50 \times 9.8 = 147\text{ N}$.
4. **c:** Weight of chain $= 10 \times 10 = 100\text{ N}$. Total weight supported by branch $= 200 + 100 = 300\text{ N}$.
5. **b:** $v_{\max} = \sqrt{rg\frac{\tan 30^\circ + 0.2}{1 - 0.2\tan 30^\circ}} = \sqrt{3000 \times \frac{0.577 + 0.2}{1 - 0.115}} = \sqrt{3000 \times \frac{0.777}{0.885}} \approx \sqrt{2634} \approx 51.4\text{ m/s}$.
6. **d:** $\frac{m_2 - m_1}{m_2 + m_1}g = \frac{g}{8} \implies 8m_2 - 8m_1 = m_2 + m_1 \implies 7m_2 = 9m_1 \implies \frac{m_2}{m_1} = \frac{9}{7}$.
7. **c:** $\vec{F}_{\text{net}} = (5+3)\hat{i} + (8-4)\hat{j} + (7-3)\hat{k} = 8\hat{i} + 4\hat{j} + 4\hat{k}\text{ N}$. Thus $\vec{a} = \frac{\vec{F}_{\text{net}}}{4} = 2\hat{i} + \hat{j} + \hat{k}\text{ m/s}^2$.
8. **d:** Zero horizontal external force: $1000 \times 6 = (1000 + 200)v \implies v = \frac{6000}{1200} = 5\text{ m/s}$.
9. **b:** Both static and kinetic friction limits are independent of apparent contact area and *depend* on the nature of materials in contact. Thus Statement I is false and Statement II is true.
10. **b:** $m = 0.9\text{ kg}$, $r = 1\text{ m}$, $\omega = \frac{2\pi(10)}{60} = \frac{\pi}{3}\text{ rad/s}$, so $\omega^2 = \frac{\pi^2}{9} = \frac{9.8}{9}$. Lowest-point tension: $T = mg + m\omega^2 r = 0.9(9.8) + 0.9\left(\frac{9.8}{9}\right)(1) = 8.82 + 0.98 = 9.8\text{ N}$.
11. **c:** Static friction provides centripetal force: $m\omega^2 r \le \mu mg \implies \omega_{\max} = \sqrt{\frac{\mu g}{r}}$.
12. **b:** $f_k = \mu mg\cos 30^\circ = 0.1 \times 50 \times \frac{\sqrt{3}}{2} = 2.5\sqrt{3}\text{ N}$. Since $F_1 = mg\sin 30^\circ + f_k$ and $F_2 = mg\sin 30^\circ - f_k$, $F_1 - F_2 = 2f_k = 5\sqrt{3}\text{ N}$.
13. **a:** Radius $r = 0.2 + x$. $kx = m\omega^2(0.2 + x) \implies 7.5x = 0.1(25)(0.2 + x) = 0.5 + 2.5x \implies 5x = 0.5 \implies x = 0.1\text{ m}$. Tension $T = kx = 7.5 \times 0.1 = 0.75\text{ N}$.
14. **a:** $\vec{a} = \frac{d\vec{v}}{dt} = 2\hat{i} + 6t\hat{j}$. At $t = 1\text{ s}$, $\vec{a} = 2\hat{i} + 6\hat{j}$. So $\vec{F} = m\vec{a} = 0.5(2\hat{i} + 6\hat{j}) = \hat{i} + 3\hat{j}\text{ N} \implies x = 3$.
15. **b:** $v^2 = 100x \implies 2v\frac{dv}{dx} = 100 \implies a = v\frac{dv}{dx} = 50\text{ m/s}^2$. Hence $F = ma = 0.5 \times 50 = 25\text{ N}$.
16. **c:** $\vec{v} = \frac{d\vec{r}}{dt} = 10\hat{i} + 30t\hat{j}$, $\vec{a} = \frac{d\vec{v}}{dt} = 30\hat{j}$. Net force $\vec{F} = 30m\hat{j}$ points strictly along the positive $y$-axis.
17. **d:** $v_{\text{rel}}\left\lvert\frac{dm}{dt}\right\rvert - mg = ma \implies 500\left\lvert\frac{dm}{dt}\right\rvert = 1000(10 + 20) = 30000 \implies \left\lvert\frac{dm}{dt}\right\rvert = 60\text{ kg/s}$.
18. **b:** Bullet momentum $\approx 0.004 \times 50 = 0.2\text{ kg}\cdot\text{m/s}$ (equal to impulse imparted to gun). Gun recoil speed $v_g = \frac{0.2}{4} = 0.05\text{ m/s}$.
19. **d:** $N = m\omega^2 r = m\left(\frac{2\pi}{T}\right)^2 r = 0.2 \times \frac{4\pi^2}{1600} \times 0.2 = \frac{0.16\pi^2}{1600} = 10^{-4}\pi^2 \approx 9.859 \times 10^{-4}\text{ N}$.
20. **b:** Using $v_B^2 = v_T^2 + 4gl$, $\frac{T_{\max}}{T_{\min}} = \frac{v_T^2 + 5gl}{v_T^2 - gl} = 5 \implies v_T^2 + 50 = 5v_T^2 - 50 \implies 4v_T^2 = 100 \implies v_T = 5\text{ m/s}$.
21. **b:** $f_{s,\max} = 0.5 \times 60 = 30\text{ N}$. Since $42 > 30$, the block slides with $f_k = 0.4 \times 60 = 24\text{ N}$, so $a = \frac{42 - 24}{6} = 3\text{ m/s}^2$.
22. **b:** $J = 2mu\cos\theta = 2(0.4)(10)\cos 30^\circ = 8 \times \frac{\sqrt{3}}{2} = 4\sqrt{3}\text{ N}\cdot\text{s}$.
23. **c:** Downward acceleration: $mg - T = ma \implies T = 800(10 - 2) = 6400\text{ N}$.
24. **c:** Vertical component of push points *downward*: $F\sin 60^\circ = \frac{\sqrt{3}}{2}F$, so $N = mg + \frac{\sqrt{3}}{2}F$.
25. **a:** $a = \frac{20}{3+1} = 5\text{ m/s}^2$. Contact force accelerates the $1\text{ kg}$ block alone: $N = 1 \times 5 = 5\text{ N}$.
26. **c:** Acceleration $a = \frac{F}{M}$. Segment behind the cut has length $\frac{3L}{4}$ and mass $\frac{3M}{4}$, so $T = \frac{3M}{4} \cdot \frac{F}{M} = \frac{3F}{4}$.
27. **c:** $kx = m(g + a) = 3(10 + 5) = 45\text{ N} \implies x = \frac{45}{100} = 0.45\text{ m}$.
28. **b:** Cutting a spring and immediately rejoining the **same** pieces in series recovers the exact original length $L$, hence the exact original stiffness $15\text{ N/m}$!
29. **b:** $2(9) + 3v = 0 \implies v = -6\text{ m/s}$ (speed $6\text{ m/s}$).
30. **c:** $a_{\max} = \mu_s g = 4\text{ m/s}^2$, so $F_{\max} = (3 + 5) \times 4 = 32\text{ N}$.
31. **b:** Friction drives the *lower* $5\text{ kg}$ block: $f_{s,\max} = 0.4 \times 30 = 12\text{ N}$, so $a_{\max} = \frac{12}{5} = 2.4\text{ m/s}^2$. Hence $F_{\max} = (3 + 5) \times 2.4 = 19.2\text{ N}$!
32. **c:** Pseudo force balances down-slope weight: $ma_0\cos\theta = mg\sin\theta \implies a_0 = g\tan\theta$.
33. **b:** Maximum friction is $f_{s,\max} = 0.5 \times 60 = 30\text{ N}$, which is greater than weight $mg = 20\text{ N}$. Block does NOT move, so static friction adjusts strictly to $20\text{ N}$!
34. **c:** $v_{\max} = \sqrt{100 \times 10 \times \frac{1 + 0.5}{1 - 0.5}} = \sqrt{1000 \times 3} = \sqrt{3000}\text{ m/s}$.
35. **b:** At horizontal position (height $l$ above bottom), $v^2 = v_B^2 - 2gl = 100 - 20 = 80$. Gravity is perpendicular to string, so $T = \frac{mv^2}{l} = \frac{1 \times 80}{1} = 80\text{ N}$.
36. **b:** At the highest point, $N = 0$ gives $mg = \frac{mv^2}{R} \implies v = \sqrt{gR} = \sqrt{10 \times 10} = 10\text{ m/s}$.
37. **c:** Mass flow rate $\frac{dm}{dt} = \rho A v = 1000 \times 10^{-3} \times 10 = 10\text{ kg/s}$. Force $= v\frac{dm}{dt} = 10 \times 10 = 100\text{ N}$.
38. **d:** Before the cut, spring holds lower block so $kx = 40\text{ N}$. Right after cutting the string, spring force *cannot jump instantaneously*, so upper block feels both weight $40\text{ N}$ and spring pull $40\text{ N}$ downward: $a = \frac{40 + 40}{4} = 20\text{ m/s}^2 = 2g$!
39. **b:** Deceleration means $\vec{a}_{\text{frame}}$ points backward, so pseudo force $-m\vec{a}_{\text{frame}}$ points **forward**, tilting the bob forward by $\theta$.
40. **a:** $\Delta\vec{v} = (-3 - 3)\hat{i} + (4 - 4)\hat{j} = -6\hat{i}\text{ m/s}$. Magnitude of force $F = \frac{m|\Delta\vec{v}|}{\Delta t} = \frac{0.5 \times 6}{2} = 1.5\text{ N}$.
