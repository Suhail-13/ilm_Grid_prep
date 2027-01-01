# Unit 2: Kinematics (Class 11 — Sequence 02 of 19)

## Complete List of AMUEEE Topics in Unit 2

* Topic 2.1: Frame of reference. Motion in a straight line: Position-time graph, speed and velocity. Uniform and non-uniform motion, average speed and instantaneous velocity.

* Topic 2.2: Uniformly accelerated motion, velocity-time, position-time graphs, relations for uniformly accelerated motion (graphical treatment).

* Topic 2.3: Elementary concepts of differentiation and integration for describing motion.

* Topic 2.4: Scalar and vector quantities: Position and displacement vectors, general vectors and notation, equality of vectors, multiplication of vectors by a real number; addition and subtraction of vectors.

* Topic 2.5: Relative velocity. Unit vector; Resolution of a vector in a plane—rectangular components.

* Topic 2.6: Motion in a plane. Cases of uniform velocity and uniform acceleration—projectile motion. Uniform circular motion.

## Topic 2.1: Frame of Reference, Motion in a Straight Line, Position-Time Graph, Speed and Velocity

### Full Detailed Explanation

#### Everyday Intuition

Imagine you are sitting inside a moving train and looking at a water bottle placed on your tray. To you, the bottle is completely at rest. To your friend standing on the railway platform outside, the exact same bottle is moving at $80\text{ km/h}$! Who is right? Both are right—because **rest and motion are relative**. To describe motion properly, we must first choose a fixed viewpoint (a coordinate system with a clock), called a **Frame of Reference**.

#### Step-by-Step Concept Mechanism

1. **Frame of Reference:** A set of coordinate axes ($x, y, z$) attached to an observer, along with a clock to measure time. If an object's position coordinates change with time in that frame, it is in motion; otherwise, it is at rest.

2. **Distance vs. Displacement:**

   * **Distance ($d$):** The total actual path length travelled by an object. It is a **scalar** (only magnitude), always positive or zero, and never decreases with time.

   * **Displacement ($\Delta x$):** The shortest straight-line vector from the initial position ($x_1$) to the final position ($x_2$): $\Delta x = x_2 - x_1$. It is a **vector**, and can be positive, negative, or zero.

   * Always remember: $\text{Distance} \ge |\text{Displacement}|$. Equality holds only when the object moves in a straight line without reversing direction.

3. **Speed vs. Velocity:**

   * **Average Speed:** $\frac{\text{Total Distance}}{\text{Total Time}}$.

   * **Average Velocity:** $\frac{\text{Total Displacement}}{\text{Total Time}} = \frac{x_2 - x_1}{t_2 - t_1}$.

   * **Instantaneous Velocity ($v$):** The velocity at a specific instant of time, obtained by shrinking the time interval $\Delta t \to 0$: $v = \lim_{\Delta t \to 0} \frac{\Delta x}{\Delta t} = \frac{dx}{dt}$.

   * **Uniform Motion:** Constant velocity (equal displacements in equal intervals of time, zero acceleration).

   * **Non-Uniform Motion:** Velocity changes with time (either speed changes, direction changes, or both).

4. **Position-Time ($x$-$t$) Graph:**

   * The **slope** ($\tan\theta = \frac{\Delta x}{\Delta t}$) of an $x$-$t$ graph gives the **velocity**.

   * A horizontal line means the object is at **rest** (slope $= 0$).

   * A straight slanted line means **uniform velocity** (constant slope).

   * A curved line means **accelerated motion** (changing slope).

```
<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 520 160" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="520" height="160" fill="#ffffff" />
  
  <line x1="25" y1="125" x2="145" y2="125" stroke="#0f172a" stroke-width="2" />
  <line x1="25" y1="125" x2="25" y2="25" stroke="#0f172a" stroke-width="2" />
  <line x1="25" y1="70" x2="135" y2="70" stroke="#2563eb" stroke-width="2.5" />
  <text x="148" y="129" font-family="sans-serif" font-size="11" fill="#0f172a">t</text>
  <text x="15" y="25" font-family="sans-serif" font-size="11" fill="#0f172a">x</text>
  <text x="85" y="148" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">At Rest (v = 0)</text>
  
  <line x1="195" y1="125" x2="315" y2="125" stroke="#0f172a" stroke-width="2" />
  <line x1="195" y1="125" x2="195" y2="25" stroke="#0f172a" stroke-width="2" />
  <line x1="195" y1="125" x2="305" y2="35" stroke="#16a34a" stroke-width="2.5" />
  <text x="318" y="129" font-family="sans-serif" font-size="11" fill="#0f172a">t</text>
  <text x="185" y="25" font-family="sans-serif" font-size="11" fill="#0f172a">x</text>
  <text x="255" y="148" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">Uniform Velocity</text>
  
  <line x1="365" y1="125" x2="485" y2="125" stroke="#0f172a" stroke-width="2" />
  <line x1="365" y1="125" x2="365" y2="25" stroke="#0f172a" stroke-width="2" />
  <path d="M 365 125 Q 430 120 475 30" fill="none" stroke="#dc2626" stroke-width="2.5" />
  <text x="488" y="129" font-family="sans-serif" font-size="11" fill="#0f172a">t</text>
  <text x="355" y="25" font-family="sans-serif" font-size="11" fill="#0f172a">x</text>
  <text x="425" y="148" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">Accelerated (a &gt; 0)</text>
</svg>
```

#### Formulas, Symbols & SI Units

* Average speed:
  

  $$
  v_{\text{avg}} = \frac{\text{Total Distance}}{\text{Total Time}}
  $$

* Average velocity:
  

  $$
  \vec{v}_{\text{avg}} = \frac{\Delta \vec{x}}{\Delta t} = \frac{\vec{x}_2 - \vec{x}_1}{t_2 - t_1}
  $$

* Instantaneous velocity:
  

  $$
  v = \frac{dx}{dt}
  $$

* $d$: Distance travelled, SI unit is metre ($\text{m}$).

* $\Delta x$: Displacement, SI unit is metre ($\text{m}$).

* $t$: Time, SI unit is second ($\text{s}$).

* $v$: Speed or velocity, SI unit is $\text{m/s}$.

#### Common Mistakes & Traps

* **Trap 1:** Taking the simple arithmetic average $\frac{v_1 + v_2}{2}$ for average speed when a body covers two equal **distances** at speeds $v_1$ and $v_2$. **Correction:** $\frac{v_1 + v_2}{2}$ works ONLY for equal **time** intervals! For equal **distances**, use the harmonic mean $\frac{2 v_1 v_2}{v_1 + v_2}$.

* **Trap 2:** Forgetting that the magnitude of instantaneous velocity is ALWAYS equal to instantaneous speed ($|\vec{v}| = \text{speed}$), even though average velocity can be smaller than average speed.

#### AMUEEE Speed Shortcuts

* **Equal Distance Shortcut:** If a body travels half the distance at $v_1$ and the other half at $v_2$:
  

  $$
  v_{\text{avg}} = \frac{2 v_1 v_2}{v_1 + v_2}
  $$

* **Equal Time Shortcut:** If a body travels for half the time at $v_1$ and the other half at $v_2$:
  

  $$
  v_{\text{avg}} = \frac{v_1 + v_2}{2}
  $$

* **Speed Unit Conversion:** To convert $\text{km/h}$ to $\text{m/s}$, multiply by $\frac{5}{18}$. To convert $\text{m/s}$ to $\text{km/h}$, multiply by $\frac{18}{5}$.

### Solved Examples (Topic 2.1)

#### Example 1 (Basic Foundation)

**Question:** A car goes from city A to city B at $40\text{ km/h}$ and returns from B to A along the same road at $60\text{ km/h}$. Find its average speed and average velocity.
**Solution:**

* Step 1: Since the car covers equal distances ($d$ going and $d$ returning), use the harmonic mean:
  

  $$
  v_{\text{avg}} = \frac{2 v_1 v_2}{v_1 + v_2} = \frac{2 \times 40 \times 60}{40 + 60} = \frac{4800}{100} = 48\text{ km/h}
  $$

* Step 2: The car returns to its starting point A, so total displacement $= 0$. Therefore, **average velocity** $= 0$.

#### Example 2 (Application)

**Question:** A particle moves along a semicircular track of radius $R = 7\text{ m}$ from one end of a diameter to the other in $11\text{ s}$. Find its average speed and the magnitude of its average velocity.
**Solution:**

* Step 1: Distance travelled $= \pi R = \frac{22}{7} \times 7 = 22\text{ m}$.
  

  $$
  \text{Average speed} = \frac{22}{11} = 2\text{ m/s}
  $$

* Step 2: Magnitude of displacement $= 2R = 14\text{ m}$.
  

  $$
  |\text{Average velocity}| = \frac{14}{11} \approx 1.27\text{ m/s}
  $$

#### Example 3 (AMUEEE Entrance Level)

**Question:** A body covers one-third of its total distance at $v_1 = 10\text{ m/s}$, the next one-third at $v_2 = 20\text{ m/s}$, and the last one-third at $v_3 = 60\text{ m/s}$. Find the average speed for the entire journey.
**Solution:**

* Step 1: Let total distance be $3d$. Times taken for each part are $t_1 = \frac{d}{10}$, $t_2 = \frac{d}{20}$, $t_3 = \frac{d}{60}$.

* Step 2: Total time $T = d\left(\frac{1}{10} + \frac{1}{20} + \frac{1}{60}\right) = d\left(\frac{6 + 3 + 1}{60}\right) = \frac{10d}{60} = \frac{d}{6}$.

* Step 3: Average speed $= \frac{3d}{d/6} = 18\text{ m/s}$.

#### Example 4 (Application)
**Question:** A particle moves along the x-axis from $x = -4\text{ m}$ to $x = +8\text{ m}$ in $3\text{ s}$, and then moves back to $x = +2\text{ m}$ in the next $3\text{ s}$. Find its (i) total distance, (ii) displacement, (iii) average speed, and (iv) average velocity over the $6\text{ s}$ interval.

**Solution:**
- Step 1: First leg: $+8 - (-4) = +12\text{ m}$ (distance $12\text{ m}$). Second leg: $+2 - 8 = -6\text{ m}$ (distance $6\text{ m}$).
- Step 2: Total distance $= 12 + 6 = 18\text{ m}$. Net displacement $= x_f - x_i = 2 - (-4) = +6\text{ m}$.
- Step 3: Average speed $= \frac{18\text{ m}}{6\text{ s}} = 3\text{ m/s}$. Average velocity $= \frac{+6\text{ m}}{6\text{ s}} = +1\text{ m/s}$.
- **Answer:** Distance $= 18\text{ m}$, displacement $= +6\text{ m}$, average speed $= 3\text{ m/s}$, average velocity $= +1\text{ m/s}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A man walks on a straight road from his home to a market $2.5\text{ km}$ away at $5\text{ km/h}$. Finding the market closed, he immediately turns back and walks at $7.5\text{ km/h}$. Find his average speed and magnitude of average velocity over the interval $t = 0$ to $t = 40\text{ min}$.

**Solution:**
- Step 1: Time to reach market: $t_1 = \frac{2.5}{5} = 0.5\text{ h} = 30\text{ min}$.
- Step 2: Remaining time returning home: $t_2 = 40 - 30 = 10\text{ min} = \frac{1}{6}\text{ h}$. Distance walked back: $d_2 = 7.5 \times \frac{1}{6} = 1.25\text{ km}$.
- Step 3: Over total time $t = \frac{40}{60} = \frac{2}{3}\text{ h}$:
  - Total distance $= 2.5 + 1.25 = 3.75\text{ km} \implies v_{\text{avg}} = \frac{3.75}{2/3} = 5.625\text{ km/h}$.
  - Net displacement $= 2.5 - 1.25 = 1.25\text{ km} \implies |\vec{v}_{\text{avg}}| = \frac{1.25}{2/3} = 1.875\text{ km/h}$.
- **Answer:** Average speed $= 5.625\text{ km/h}$ ($\frac{45}{8}\text{ km/h}$); average velocity $= 1.875\text{ km/h}$ ($\frac{15}{8}\text{ km/h}$).

### "Try These" Questions (Topic 2.1)
1. **[AMUEEE 2016]** A drunkard walking in a narrow lane takes 5 steps forward and 3 steps backward, followed again by 5 steps forward and 3 steps backward and so on. Each step is $1\text{ m}$ long and requires $1\text{ s}$. Determine how long the drunkard takes to fall in a pit $13\text{ m}$ away from the starting point:
   a) $37\text{ s}$
   b) $13\text{ s}$
   c) $49\text{ s}$
   d) $18\text{ s}$

2. **[AMUEEE 2018]** The displacement of a body is given by $x = 4t + 5t^{3}$, where $x$ is in metre and $t$ is in second. The difference between the average velocity of the body in the time-interval $t = 1\text{ s}$ to $t = 2\text{ s}$ and its instantaneous velocity at $t = 1\text{ s}$ is:
   a) $20.0\text{ m/s}$
   b) $22.5\text{ m/s}$
   c) $27.0\text{ m/s}$
   d) $39.0\text{ m/s}$

3. **[AMUEEE 2022]** A rubber ball is released from a height of $5\text{ m}$ above the floor. It bounces back repeatedly, always rising to $\frac{81}{100}$ of the height through which it falls again. What is the average speed of the ball? (Take $g = 10\text{ ms}^{-2}$)
   a) $3.0\text{ ms}^{-1}$
   b) $3.5\text{ ms}^{-1}$
   c) $2.0\text{ ms}^{-1}$
   d) $2.5\text{ ms}^{-1}$

4. **[Practice Question]** A car travels for half the total time at $30\text{ km/h}$ and for the remaining half time at $50\text{ km/h}$. Its average speed is:
   a) $37.5\text{ km/h}$
   b) $40\text{ km/h}$
   c) $42\text{ km/h}$
   d) $45\text{ km/h}$

5. **[Practice Question]** The numerical ratio of displacement to distance for a moving object is:
   a) Always less than 1
   b) Always equal to 1
   c) Always more than 1
   d) Equal to or less than 1

6. **[Practice Question]** The $x$-$t$ graphs of two particles A and B are straight lines making angles $30^{\circ}$ and $60^{\circ}$ with the time axis. The ratio of their velocities $v_A / v_B$ is:
   a) $1 : 3$
   b) $1 : \sqrt{3}$
   c) $\sqrt{3} : 1$
   d) $3 : 1$

7. **[Practice Question]** Which of the following $x$-$t$ graphs is NOT physically possible for a 1D motion?
   a) A straight line with negative slope
   b) A horizontal straight line
   c) A vertical straight line parallel to the position axis
   d) A downward-opening parabola

8. **[AMUEEE Pattern Practice]** A car travels the first half of a straight journey at $40\text{ km/h}$ and the second half of the distance at $60\text{ km/h}$. Its average speed is:
   a) $50\text{ km/h}$
   b) $48\text{ km/h}$
   c) $45\text{ km/h}$
   d) $52\text{ km/h}$

9. **[AMUEEE Pattern Practice]** A particle moves along a circle of radius $R$ and completes three-quarters of a revolution in time $t$. The ratio of its average speed to the magnitude of its average velocity is:
   a) $\frac{3\pi}{4}$
   b) $\frac{\pi}{2\sqrt{2}}$
   c) $\frac{3\pi}{2}$
   d) $\frac{3\pi}{2\sqrt{2}}$

10. **[Practice Question]** The position of a particle moving along the x-axis is $x = 2t^{2} + 3t + 1$ (in metres). Its average velocity between $t = 1\text{ s}$ and $t = 3\text{ s}$ is:
   a) $7\text{ m/s}$
   b) $9\text{ m/s}$
   c) $11\text{ m/s}$
   d) $14\text{ m/s}$

11. **[Practice Question]** If the position-time ($x$-$t$) graph of a particle is curved and concave downward, then the particle has:
   a) Negative acceleration
   b) Zero acceleration
   c) Positive acceleration
   d) Constant velocity

12. **[Practice Question]** An athlete completes one round of a circular track of radius $100\text{ m}$ in $40\text{ s}$. What is the magnitude of displacement at the end of $2\text{ min } 20\text{ s}$?
   a) $0\text{ m}$
   b) $100\text{ m}$
   c) $200\text{ m}$
   d) $700\text{ m}$

13. **[Practice Question]** Which of the following statements is TRUE for one-dimensional motion?
   a) Zero instantaneous velocity guarantees zero acceleration
   b) A particle can have zero instantaneous velocity and non-zero acceleration
   c) Average speed is always equal to magnitude of average velocity
   d) Negative slope on an $x$-$t$ graph means negative acceleration

14. **[Practice Question]** A train moves at $36\text{ km/h}$ for $10\text{ s}$ and then at $72\text{ km/h}$ for $20\text{ s}$ along a straight track. Its average speed is:
   a) $50\text{ km/h}$
   b) $54\text{ km/h}$
   c) $48\text{ km/h}$
   d) $60\text{ km/h}$

15. **[Practice Question]** The signed area enclosed between a velocity-time ($v$-$t$) curve and the time axis represents:
   a) Displacement
   b) Acceleration
   c) Distance per unit time
   d) Impulse

#### Answer Key (Topic 2.1)
1. a

2. a

3. d

4. b

5. d

6. a

7. c
8. b
9. d
10. c
11. a
12. c
13. b
14. d
15. a

#### Step-by-Step Solutions (Topic 2.1)
1. **a:** In each cycle of $8\text{ s}$ (5 forward + 3 backward), net forward progress $= 5 - 3 = 2\text{ m}$. After 4 cycles ($32\text{ s}$), he is at $8\text{ m}$. In the next 5 forward steps ($5\text{ s}$), he reaches $8 + 5 = 13\text{ m}$ and falls into the pit. Total time $= 32 + 5 = 37\text{ s}$.

2. **a:** At $t=1$, $x_1 = 4(1) + 5(1)^{3} = 9\text{ m}$. At $t=2$, $x_2 = 4(2) + 5(2)^{3} = 48\text{ m}$. $v_{\text{avg}} = \frac{48 - 9}{2 - 1} = 39\text{ m/s}$. Instantaneous velocity $v = \frac{dx}{dt} = 4 + 15t^{2}$; at $t=1$, $v_{\text{inst}} = 4 + 15 = 19\text{ m/s}$. Difference $= 39 - 19 = 20.0\text{ m/s}$.

3. **d:** Coefficient of restitution $e = \sqrt{81/100} = 0.9$. Total distance $D = h\left(\frac{1 + e^{2}}{1 - e^{2}}\right) = 5\left(\frac{1 + 0.81}{1 - 0.81}\right) = 5 \times \frac{1.81}{0.19}$. Total time $T = \sqrt{\frac{2h}{g}}\left(\frac{1 + e}{1 - e}\right) = \sqrt{\frac{10}{10}}\left(\frac{1.9}{0.1}\right) = 19\text{ s}$. Average speed $= \frac{D}{T} = \frac{5 \times 1.81}{0.19 \times 19} = \frac{9.05}{3.61} \approx 2.5\text{ m/s}$.

4. **b:** For equal time intervals, $v_{\text{avg}} = \frac{v_1 + v_2}{2} = \frac{30 + 50}{2} = 40\text{ km/h}$.

5. **d:** Since $|\text{Displacement}| \le \text{Distance}$, their ratio is always $\le 1$.

6. **a:** Velocity $=$ slope $= \tan\theta$. Thus $\frac{v_A}{v_B} = \frac{\tan 30^{\circ}}{\tan 60^{\circ}} = \frac{1/\sqrt{3}}{\sqrt{3}} = \frac{1}{3}$.

7. **c:** A vertical line means the particle is at infinitely many positions at the exact same instant of time (infinite speed), which is impossible.
8. **b:** For equal distances, $v_{\text{avg}} = \frac{2v_1 v_2}{v_1 + v_2} = \frac{2 \times 40 \times 60}{40 + 60} = 48\text{ km/h}$.
9. **d:** Distance $= \frac{3}{4}(2\pi R) = \frac{3\pi R}{2}$. Displacement (chord of $270^{\circ}$) $= \sqrt{R^{2} + R^{2}} = \sqrt{2}R$. Ratio $= \frac{3\pi R/2}{\sqrt{2}R} = \frac{3\pi}{2\sqrt{2}}$.
10. **c:** $x(1) = 2 + 3 + 1 = 6\text{ m}$; $x(3) = 18 + 9 + 1 = 28\text{ m}$. Average velocity $= \frac{28 - 6}{3 - 1} = 11\text{ m/s}$.
11. **a:** Concave downward means the slope ($v = dx/dt$) is decreasing with time, so $\frac{d^{2}x}{dt^{2}} < 0$ (negative acceleration).
12. **c:** Total time $= 140\text{ s} = 3.5$ rounds. After $3.5$ revolutions, the athlete is diametrically opposite the starting point, so displacement $= 2R = 200\text{ m}$.
13. **b:** At the highest point of a ball thrown vertically upward, $v = 0$ momentarily while $a = -g \neq 0$.
14. **d:** $36\text{ km/h} = 10\text{ m/s}$ and $72\text{ km/h} = 20\text{ m/s}$. Total distance $= 10(10) + 20(20) = 500\text{ m}$ in $30\text{ s}$. $v_{\text{avg}} = \frac{50}{3}\text{ m/s} = 60\text{ km/h}$.
15. **a:** Since $dx = v\,dt$, integrating gives $\Delta x = \int_{t_1}^{t_2} v\,dt$, which is the signed area under the $v$-$t$ graph.

## Topic 2.2: Uniformly Accelerated Motion, Velocity-Time & Position-Time Graphs, Kinematic Equations

### Full Detailed Explanation

#### Everyday Intuition

When you drop a stone from a balcony, it starts from rest ($0\text{ m/s}$), reaches $9.8\text{ m/s}$ after 1 second, $19.6\text{ m/s}$ after 2 seconds, and $29.4\text{ m/s}$ after 3 seconds. Its velocity increases by the exact same amount every second. This is **uniformly accelerated motion**.

#### Step-by-Step Concept Mechanism

1. **Acceleration ($a$):** Rate of change of velocity with time: $a = \frac{v - u}{t}$. If acceleration is constant in both magnitude and direction, we can use the three famous kinematic equations.

2. **Velocity-Time ($v$-$t$) Graph (Graphical Treatment):**

   * **Slope** of the $v$-$t$ graph gives **acceleration** ($a = \frac{v - u}{t} \implies v = u + at$).

   * **Area** under the $v$-$t$ graph gives **displacement** (if we keep signs) or **distance** (if we add absolute areas).

   * For uniform acceleration from $u$ to $v$ in time $t$, the $v$-$t$ graph is a trapezium:
     

     $$
     s = \text{Area of trapezium} = \frac{1}{2}(u + v)t
     $$

   * Substituting $v = u + at$ gives $s = ut + \frac{1}{2}at^{2}$.

   * Eliminating $t = \frac{v - u}{a}$ gives $v^{2} - u^{2} = 2as$.

```
<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="170" fill="#ffffff" />
  <line x1="50" y1="140" x2="310" y2="140" stroke="#0f172a" stroke-width="2" />
  <line x1="50" y1="140" x2="50" y2="20" stroke="#0f172a" stroke-width="2" />
  <polygon points="50,140 50,95 250,35 250,140" fill="#dbeafe" opacity="0.7" />
  <line x1="50" y1="95" x2="250" y2="35" stroke="#2563eb" stroke-width="2.5" />
  <line x1="50" y1="95" x2="250" y2="95" stroke="#64748b" stroke-dasharray="4" />
  <line x1="250" y1="35" x2="250" y2="140" stroke="#64748b" stroke-dasharray="4" />
  <text x="38" y="99" font-family="sans-serif" font-size="12" fill="#0f172a">u</text>
  <text x="38" y="39" font-family="sans-serif" font-size="12" fill="#0f172a">v</text>
  <text x="247" y="155" font-family="sans-serif" font-size="12" fill="#0f172a">t</text>
  <text x="315" y="144" font-family="sans-serif" font-size="12" fill="#0f172a">Time</text>
  <text x="15" y="25" font-family="sans-serif" font-size="12" fill="#0f172a">Vel</text>
  <text x="150" y="122" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#1e3a8a">Area = ut</text>
  <text x="185" y="82" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#1e3a8a">Area = 1/2 a t^2</text>
</svg>
```

3. **Acceleration-Time ($a$-$t$) Graph:**

   * **Area** under the $a$-$t$ graph gives **change in velocity** ($\Delta v = v - u$).

4. **Motion Under Gravity (Free Fall):**

   * Near Earth's surface, all bodies fall with constant downward acceleration $g \approx 9.8\text{ m/s}^{2}$ (or $10\text{ m/s}^{2}$).

   * Choose upward as positive ($a = -g$) or downward as positive ($a = +g$) and stick to it consistently.

#### Formulas, Symbols & SI Units

* First equation: $v = u + at$

* Second equation: $s = ut + \frac{1}{2}at^{2}$

* Third equation: $v^{2} - u^{2} = 2as$

* Distance travelled in the $n^{\text{th}}$ second:
  

  $$
  s_n = u + \frac{a}{2}(2n - 1)
  $$

* $u$: Initial velocity, SI unit is $\text{m/s}$.

* $v$: Final velocity, SI unit is $\text{m/s}$.

* $a$: Constant acceleration, SI unit is $\text{m/s}^{2}$.

* $s$: Displacement, SI unit is $\text{m}$.

* $t$: Time interval, SI unit is $\text{s}$.

#### Common Mistakes & Traps

* **Trap 1:** Using $v = u + at$ when acceleration is NOT constant (e.g., $a = 2t$). **Correction:** Kinematic equations are strictly valid ONLY for **constant acceleration**. If $a$ varies, use calculus!

* **Trap 2:** Confusing "displacement in $n$ seconds" ($s = ut + \frac{1}{2}an^{2}$) with "distance in the $n^{\text{th}}$ second" ($s_n = u + \frac{a}{2}(2n-1)$).

* **Trap 3:** Forgetting to check if a decelerating body reverses direction during the $n^{\text{th}}$ second. If it stops and turns around, split the motion at $v = 0$.

#### AMUEEE Speed Shortcuts

* **Galileo's Law of Odd Numbers:** A body starting from rest ($u = 0$) with constant acceleration covers distances in consecutive equal time intervals in the ratio **$1 : 3 : 5 : 7 : \dots$**

* **Accelerate-then-Decelerate Shortcut:** If a car starts from rest, accelerates at $\alpha$, then decelerates at $\beta$ to come to rest in total time $t$:
  

  $$
  v_{\max} = \frac{\alpha\beta}{\alpha + \beta} t \quad \text{and} \quad s_{\text{total}} = \frac{\alpha\beta}{2(\alpha + \beta)} t^{2}
  $$

* **Stopping Distance:** $s_{\text{stop}} = \frac{u^{2}}{2a} \implies s_{\text{stop}} \propto u^{2}$. Doubling speed makes stopping distance **4 times** larger!

### Solved Examples (Topic 2.2)

#### Example 1 (Basic Foundation)

**Question:** A car moving at $20\text{ m/s}$ applies brakes and comes to rest in $4\text{ s}$. Find its deceleration and stopping distance.
**Solution:**

* Step 1: $u = 20\text{ m/s}$, $v = 0$, $t = 4\text{ s}$. Using $v = u + at$: $0 = 20 + 4a \implies a = -5\text{ m/s}^{2}$.

* Step 2: Stopping distance $s = \frac{u + v}{2} \times t = \frac{20 + 0}{2} \times 4 = 40\text{ m}$.

#### Example 2 (Application)

**Question:** A stone is thrown vertically upward with a speed of $20\text{ m/s}$ from the top of a tower of height $25\text{ m}$. Find the time taken to hit the ground ($g = 10\text{ m/s}^{2}$).
**Solution:**

* Step 1: Take upward as positive: $u = +20\text{ m/s}$, $a = -10\text{ m/s}^{2}$, displacement $s = -25\text{ m}$.

* Step 2: Use $s = ut + \frac{1}{2}at^{2}$:
  

  $$
  -25 = 20t - 5t^{2} \implies t^{2} - 4t - 5 = 0 \implies (t - 5)(t + 1) = 0
  $$

* Step 3: Since $t > 0$, $t = 5\text{ s}$.

#### Example 3 (AMUEEE Entrance Level)

**Question:** A body starting from rest moves with constant acceleration. It covers $10\text{ m}$ in the first $2\text{ s}$. How much distance will it cover in the next $2\text{ s}$?
**Solution:**

* Step 1: By Galileo's odd-number ratio, distances in equal time intervals starting from rest are in the ratio $1 : 3 : 5$.

* Step 2: First $2\text{ s}$ distance $= 10\text{ m}$. Next $2\text{ s}$ distance $= 3 \times 10\text{ m} = 30\text{ m}$.

#### Example 4 (Application)
**Question:** A ball thrown vertically upward passes a height $h$ at $t_1 = 2\text{ s}$ while going up and at $t_2 = 6\text{ s}$ while coming down (take $g = 10\text{ m/s}^{2}$). Find the initial speed $u$, the height $h$, and the maximum height $H$.

**Solution:**
- Step 1: Since $h = ut - \frac{1}{2}gt^{2} \implies gt^{2} - 2ut + 2h = 0$, the roots $t_1, t_2$ satisfy:
  $$t_1 + t_2 = \frac{2u}{g}, \qquad t_1 t_2 = \frac{2h}{g}$$
- Step 2: Calculate $u$ and $h$:
  $$u = \frac{g(t_1 + t_2)}{2} = \frac{10(2 + 6)}{2} = 40\text{ m/s}$$
  $$h = \frac{g t_1 t_2}{2} = \frac{10(2)(6)}{2} = 60\text{ m}$$
- Step 3: Maximum height $H = \frac{u^{2}}{2g} = \frac{40^{2}}{20} = 80\text{ m}$.
- **Answer:** $u = 40\text{ m/s}$, $h = 60\text{ m}$, $H = 80\text{ m}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Water drops fall at regular intervals from a tap $5\text{ m}$ above the floor. At the instant the first drop strikes the floor, the third drop is just leaving the tap. Find the height of the second drop above the floor (take $g = 10\text{ m/s}^{2}$).

**Solution:**
- Step 1: Time taken by the first drop to hit the floor:
  $$5 = \frac{1}{2}(10)T^{2} \implies T = 1\text{ s}$$
- Step 2: Between the 1st and 3rd drop there are $2$ equal time intervals, so each interval is $\Delta t = \frac{T}{2} = 0.5\text{ s}$.
- Step 3: Thus the 2nd drop has fallen for $0.5\text{ s}$. Its distance below the tap is:
  $$s_2 = \frac{1}{2}(10)(0.5)^{2} = 1.25\text{ m}$$
- Step 4: Height above the floor $= 5 - 1.25 = 3.75\text{ m}$.
- **Answer:** $3.75\text{ m}$ above the floor.

### "Try These" Questions (Topic 2.2)
1. **[AMUEEE 2018]** Acceleration-time graph of a body moving in a straight line starts from $0$ at $t=0$, rises linearly to peak at point 1, falls linearly to $0$ at point 2, goes negative to a minimum at point 3, and returns to $0$ at point 4. The body started its motion from rest. At which point is the body moving with the largest speed?
   a) 1
   b) 2
   c) 3
   d) 4

2. **[AMUEEE 2021]** Two trains A and B, $100\text{ km}$ apart, are travelling towards each other with starting speeds of $50\text{ km/h}$ for both, train A accelerating at $18\text{ km/h}^{2}$ and B decelerating at $18\text{ km/h}^{2}$. The distance from the initial position of A where the engines cross each other is:
   a) $50\text{ km}$
   b) $68\text{ km}$
   c) $32\text{ km}$
   d) $59\text{ km}$

3. **[AMUEEE 2022]** A car accelerates from rest at a constant rate $\alpha$ for some time after which it decelerates at a constant rate $\beta$ to come to rest. If the total time elapsed is $t$ seconds, the total distance travelled is:
   a) $\frac{4\alpha\beta}{(\alpha + \beta)} t^{2}$
   b) $\frac{2\alpha\beta}{(\alpha + \beta)} t^{2}$
   c) $\frac{\alpha\beta}{2(\alpha + \beta)} t^{2}$
   d) $\frac{\alpha\beta}{4(\alpha + \beta)} t^{2}$

4. **[AMUEEE 2025]** The velocity vs. time graph of a particle moving along the x-axis rises linearly from $0$ at $t=0$ to $10\text{ m/s}$ at $t=2\text{ s}$, remains constant at $10\text{ m/s}$ from $t=2\text{ s}$ to $t=4\text{ s}$, and then drops. The distance travelled by the particle in the interval $t = 0\text{ s}$ to $t = 4\text{ s}$ is:
   a) $20\text{ m}$
   b) $30\text{ m}$
   c) $40\text{ m}$
   d) $50\text{ m}$

5. **[Practice Question]** A car moving at $50\text{ km/h}$ can be stopped by brakes in at least $6\text{ m}$. If the same car is moving at $100\text{ km/h}$, the minimum stopping distance is:
   a) $12\text{ m}$
   b) $18\text{ m}$
   c) $24\text{ m}$
   d) $6\text{ m}$

6. **[Practice Question]** A body is dropped from a height $h$. The ratio of distances travelled by it in the 1st, 2nd, and 3rd seconds of its fall is:
   a) $1 : 2 : 3$
   b) $1 : 4 : 9$
   c) $1 : 3 : 5$
   d) $1 : 1 : 1$

7. **[Practice Question]** A ball is thrown vertically upward with speed $u$. The distance covered by it in the last $t$ seconds of its ascent is:
   a) $ut$
   b) $\frac{1}{2}gt^{2}$
   c) $ut - \frac{1}{2}gt^{2}$
   d) $(u + gt)t$

8. **[AMUEEE Pattern Practice]** A ball projected vertically upward passes a certain height at $t_1 = 1\text{ s}$ and $t_2 = 5\text{ s}$ (take $g = 10\text{ m/s}^{2}$). The maximum height reached by the ball is:
   a) $30\text{ m}$
   b) $35\text{ m}$
   c) $45\text{ m}$
   d) $60\text{ m}$

9. **[Practice Question]** A bullet loses half of its velocity after penetrating $3\text{ cm}$ into a fixed wooden block under uniform retardation. How much further will it penetrate before coming to rest?
   a) $1\text{ cm}$
   b) $1.5\text{ cm}$
   c) $2\text{ cm}$
   d) $3\text{ cm}$

10. **[Practice Question]** A particle starts from rest with a uniform acceleration of $4\text{ m/s}^{2}$. The distance travelled by it in the $5^{\text{th}}$ second is:
   a) $16\text{ m}$
   b) $18\text{ m}$
   c) $20\text{ m}$
   d) $50\text{ m}$

11. **[Practice Question]** A stone dropped from rest from a height $H$ travels $\frac{9}{25}H$ in the last second of its fall (take $g = 10\text{ m/s}^{2}$). The height $H$ is:
   a) $45\text{ m}$
   b) $80\text{ m}$
   c) $100\text{ m}$
   d) $125\text{ m}$

12. **[Practice Question]** A train moving with constant acceleration passes point A at $10\text{ m/s}$ and point B at $20\text{ m/s}$. Its speed at the midpoint between A and B is:
   a) $15\text{ m/s}$
   b) $10\sqrt{2}\text{ m/s}$
   c) $5\sqrt{10}\text{ m/s}$
   d) $12.5\text{ m/s}$

13. **[Practice Question]** The slope of a velocity-time ($v$-$t$) graph at any instant equals the:
   a) Displacement
   b) Instantaneous acceleration
   c) Average speed
   d) Jerk

14. **[Practice Question]** A ball is thrown vertically upward with a speed of $25\text{ m/s}$ (take $g = 10\text{ m/s}^{2}$). Its total time of flight is:
   a) $5\text{ s}$
   b) $2.5\text{ s}$
   c) $10\text{ s}$
   d) $4\text{ s}$

15. **[Practice Question]** A car accelerates uniformly from $18\text{ km/h}$ to $54\text{ km/h}$ in $5\text{ s}$. The distance covered during this time is:
   a) $25\text{ m}$
   b) $35\text{ m}$
   c) $40\text{ m}$
   d) $50\text{ m}$

#### Answer Key (Topic 2.2)
1. b

2. d

3. c

4. b

5. c

6. c

7. b
8. c
9. a
10. b
11. d
12. c
13. b
14. a
15. d

#### Step-by-Step Solutions (Topic 2.2)
1. **b:** Area under the $a$-$t$ graph gives change in velocity. From $0$ to point 2, acceleration is positive, so speed keeps increasing. After point 2, acceleration becomes negative, so speed decreases. Hence speed is largest at **point 2**.

2. **d:** Relative initial velocity $u_{\text{rel}} = 50 + 50 = 100\text{ km/h}$. Relative acceleration $a_{\text{rel}} = 18 - 18 = 0$ (since A accelerates and B decelerates by the same amount). Time to meet $t = \frac{100}{100} = 1\text{ h}$. Distance from A $= u_A t + \frac{1}{2} a_A t^{2} = 50(1) + \frac{1}{2}(18)(1)^{2} = 50 + 9 = 59\text{ km}$.

3. **c:** Using the accelerate-then-decelerate shortcut, $s_{\text{total}} = \frac{\alpha\beta}{2(\alpha + \beta)} t^{2}$.

4. **b:** Distance $=$ Area under $v$-$t$ graph from $0$ to $4\text{ s}$ $= \text{Area of triangle (0 to 2 s)} + \text{Area of rectangle (2 to 4 s)} = \frac{1}{2}(2)(10) + (2)(10) = 10 + 20 = 30\text{ m}$.

5. **c:** Stopping distance $s \propto u^{2}$. Doubling speed ($50 \to 100$) multiplies stopping distance by $2^{2} = 4$: $4 \times 6 = 24\text{ m}$.

6. **c:** By Galileo's law of odd numbers, $s_1 : s_2 : s_3 = 1 : 3 : 5$.

7. **b:** By symmetry of upward and downward motion, the last $t$ seconds of ascent (ending at $v=0$) covers the exact same distance as the first $t$ seconds of free fall from rest: $\frac{1}{2}gt^{2}$.
8. **c:** Total time of flight $T = t_1 + t_2 = 6\text{ s} \implies u = \frac{gT}{2} = 30\text{ m/s}$. Thus $H = \frac{u^{2}}{2g} = \frac{900}{20} = 45\text{ m}$.
9. **a:** $(u/2)^{2} = u^{2} - 2a(3) \implies 2a = \frac{u^{2}}{4}$. Further distance $x$ satisfies $0 = (u/2)^{2} - 2ax \implies x = 1\text{ cm}$.
10. **b:** $s_n = u + \frac{a}{2}(2n - 1) = 0 + \frac{4}{2}(2 \times 5 - 1) = 2 \times 9 = 18\text{ m}$.
11. **d:** $\frac{s_n}{H} = \frac{2n - 1}{n^{2}} = \frac{9}{25} \implies n = 5\text{ s}$. Thus $H = \frac{1}{2}(10)(5)^{2} = 125\text{ m}$.
12. **c:** $v_{\text{mid}} = \sqrt{\frac{u^{2} + v^{2}}{2}} = \sqrt{\frac{100 + 400}{2}} = \sqrt{250} = 5\sqrt{10}\text{ m/s}$.
13. **b:** By definition, $a = \frac{dv}{dt}$, which is the tangent slope of the $v$-$t$ graph.
14. **a:** $T = \frac{2u}{g} = \frac{2 \times 25}{10} = 5\text{ s}$.
15. **d:** $u = 5\text{ m/s}$, $v = 15\text{ m/s}$. $s = \frac{u + v}{2} t = \frac{5 + 15}{2} \times 5 = 50\text{ m}$.

## Topic 2.3: Elementary Concepts of Differentiation and Integration for Describing Motion

### Full Detailed Explanation

#### Everyday Intuition

When a car's acceleration is not constant—say the driver presses the accelerator pedal harder and harder—the basic formulas like $v = u + at$ break down. **Differentiation** is like a magnifying glass that zooms into a single instant to find the exact slope (velocity from position, acceleration from velocity). **Integration** is the exact reverse: it adds up tiny slices to find the total area (displacement from velocity, velocity change from acceleration).

#### Step-by-Step Concept Mechanism


<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Calculus in Kinematics: Slope (Differentiation) vs Area (Integration)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u2t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u2t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u2t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u2t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u2t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="227" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Calculus in Kinematics: Slope (Differentiation) vs Area (Integration)</text>
  <rect x="55" y="72" width="120" height="58" rx="10" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.8"/>
  <text x="115" y="96" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2563EB">Position x(t)</text>
  <text x="115" y="114" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">unit: m</text>
  <rect x="260" y="72" width="120" height="58" rx="10" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.8"/>
  <text x="320" y="96" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#B8860B">Velocity v(t)</text>
  <text x="320" y="114" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">unit: m/s</text>
  <rect x="465" y="72" width="120" height="58" rx="10" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.8"/>
  <text x="525" y="96" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#DC2626">Accel. a(t)</text>
  <text x="525" y="114" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">unit: m/s²</text>
  <line x1="178" y1="86" x2="256" y2="86" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t3)"/>
  <text x="217" y="77" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">d/dt (slope)</text>
  <line x1="383" y1="86" x2="461" y2="86" stroke="#DC2626" stroke-width="2" marker-end="url(#ar-u2t3)"/>
  <text x="422" y="77" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">d/dt (slope)</text>
  <line x1="461" y1="118" x2="383" y2="118" stroke="#0F9D58" stroke-width="2" marker-end="url(#ae-u2t3)"/>
  <text x="422" y="140" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">∫a dt (area)</text>
  <line x1="256" y1="118" x2="178" y2="118" stroke="#0F9D58" stroke-width="2" marker-end="url(#ae-u2t3)"/>
  <text x="217" y="140" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">∫v dt (area)</text>
  <path d="M 115 134 C 115 186, 525 186, 525 134" fill="none" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="320" y="198" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Chain Rule: a = dv/dt = d²x/dt² = v·(dv/dx)</text>
  <text x="320" y="216" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">d(tⁿ)/dt = n·tⁿ⁻¹   ·   ∫tⁿ dt = tⁿ⁺¹/(n+1) + C</text>
</svg>

1. **The Kinematics Calculus Ladder:**

   * Going **down** (Differentiation $\frac{d}{dt}$):
     

     $$
     x(t) \xrightarrow{\frac{d}{dt}} v(t) \xrightarrow{\frac{d}{dt}} a(t)
     $$

   * Going **up** (Integration $\int dt$):
     

     $$
     a(t) \xrightarrow{\int dt} \Delta v \xrightarrow{\int dt} \Delta x
     $$

2. **Essential Differentiation Rules for Physics:**

   * Power rule: $\frac{d}{dt}(t^{n}) = n t^{n-1}$

   * Constant rule: $\frac{d}{dt}(\text{constant}) = 0$

   * Chain rule for acceleration as a function of position $x$:
     

     $$
     a = \frac{dv}{dt} = \frac{dv}{dx} \cdot \frac{dx}{dt} = v \frac{dv}{dx}
     $$

3. **Essential Integration Rules for Physics:**

   * Power rule: $\int t^{n}\,dt = \frac{t^{n+1}}{n + 1} + C$ (for $n \ne -1$)

   * Definite integral: $\int_{t_1}^{t_2} v(t)\,dt = x(t_2) - x(t_1) = \text{Displacement}$

#### Formulas, Symbols & SI Units

* Velocity: $v = \frac{dx}{dt}$

* Acceleration: $a = \frac{dv}{dt} = \frac{d^{2}x}{dt^{2}} = v\frac{dv}{dx}$

* Displacement: $\Delta x = \int_{t_1}^{t_2} v\,dt$

* Change in velocity: $\Delta v = \int_{t_1}^{t_2} a\,dt$

* $x$: Position, SI unit is $\text{m}$.

* $v$: Instantaneous velocity, SI unit is $\text{m/s}$.

* $a$: Instantaneous acceleration, SI unit is $\text{m/s}^{2}$.

* $t$: Time, SI unit is $\text{s}$.

#### Common Mistakes & Traps

* **Trap 1:** Using $\int_{t_1}^{t_2} v\,dt$ directly to find **distance** when $v(t)$ changes sign (reverses direction). **Correction:** $\int v\,dt$ gives **displacement**. To get **distance**, find where $v = 0$, split the integral there, and add the absolute values!

* **Trap 2:** Forgetting the chain rule $a = v\frac{dv}{dx}$ when velocity is given as a function of $x$ (like $v = 2x^{2}$). Students mistakenly write $a = \frac{dv}{dx} = 4x$, forgetting to multiply by $v$!

#### AMUEEE Speed Shortcuts

* **Classic AMUEEE Favorite ($t = \alpha x^{2} + \beta x$):** Whenever time is a quadratic function of position $t = \alpha x^{2} + \beta x$, the **retardation** is ALWAYS:
  

  $$
  a = -2\alpha v^{3} \implies \text{Retardation} = 2\alpha v^{3}
  $$

  
  (Notice it does NOT even depend on $\beta$!)

* **Velocity as $\sqrt{x}$:** If $v = \alpha\sqrt{x}$, then squaring gives $v^{2} = \alpha^{2} x$, which matches $v^{2} = 2ax$ with constant acceleration $a = \frac{\alpha^{2}}{2}$, so $x \propto t^{2}$ immediately!

### Solved Examples (Topic 2.3)

#### Example 1 (Basic Foundation)

**Question:** The position of a particle is $x(t) = 3t^{2} - 6t + 2$ (in metres). Find its velocity at $t = 2\text{ s}$ and its acceleration.
**Solution:**

* Step 1: Differentiate to get velocity: $v = \frac{dx}{dt} = 6t - 6$. At $t = 2\text{ s}$, $v = 6(2) - 6 = 6\text{ m/s}$.

* Step 2: Differentiate again to get acceleration: $a = \frac{dv}{dt} = 6\text{ m/s}^{2}$ (constant).

#### Example 2 (Application)

**Question:** A particle's velocity depends on position as $v = 4x\text{ m/s}$. Find its acceleration at $x = 2\text{ m}$.
**Solution:**

* Step 1: Use $a = v\frac{dv}{dx}$.

* Step 2: $\frac{dv}{dx} = 4$, so $a = (4x)(4) = 16x$.

* Step 3: At $x = 2\text{ m}$, $a = 16(2) = 32\text{ m/s}^{2}$.

#### Example 3 (AMUEEE Entrance Level)

**Question:** The acceleration of a particle starting from rest is $a = 6t\text{ m/s}^{2}$. Find its displacement in the first $2\text{ s}$.
**Solution:**

* Step 1: Integrate $a$ to find $v$: $v = \int_0^t 6t\,dt = 3t^{2}$.

* Step 2: Integrate $v$ to find $x$: $x = \int_0^2 3t^{2}\,dt = [t^{3}]_0^2 = 8\text{ m}$.

#### Example 4 (Application)
**Question:** The position of a particle moving along the x-axis is $x(t) = 2t^{3} - 9t^{2} + 12t + 5$ (in metres). Find the total **distance** travelled and net **displacement** between $t = 0$ and $t = 3\text{ s}$.

**Solution:**
- Step 1: Differentiate to find velocity and locate turning points ($v = 0$):
  $$v(t) = \frac{dx}{dt} = 6t^{2} - 18t + 12 = 6(t - 1)(t - 2) = 0 \implies t = 1\text{ s},\ 2\text{ s}$$
- Step 2: Evaluate $x$ at endpoints and turning points:
  - $x(0) = 5\text{ m}$
  - $x(1) = 2 - 9 + 12 + 5 = 10\text{ m}$
  - $x(2) = 16 - 36 + 24 + 5 = 9\text{ m}$
  - $x(3) = 54 - 81 + 36 + 5 = 14\text{ m}$
- Step 3: Distance $= |10 - 5| + |9 - 10| + |14 - 9| = 5 + 1 + 5 = 11\text{ m}$; displacement $= x(3) - x(0) = 14 - 5 = 9\text{ m}$.
- **Answer:** Distance $= 11\text{ m}$, displacement $= 9\text{ m}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A particle starts at $x = 0$ at $t = 0$ with velocity $v_0$ and experiences a resistive deceleration $a = -\beta v^{2}$, where $\beta > 0$ is a constant. Derive (i) $v$ as a function of time $t$, and (ii) $v$ as a function of position $x$.

**Solution:**
- Step 1: For $v(t)$, separate variables in $\frac{dv}{dt} = -\beta v^{2}$:
  $$\int_{v_0}^{v} \frac{dv}{v^{2}} = -\beta \int_0^{t} dt \implies -\frac{1}{v} + \frac{1}{v_0} = -\beta t \implies v(t) = \frac{v_0}{1 + \beta v_0 t}$$
- Step 2: For $v(x)$, use $a = v\frac{dv}{dx} = -\beta v^{2} \implies \frac{dv}{v} = -\beta\,dx$:
  $$\int_{v_0}^{v} \frac{dv}{v} = -\beta \int_0^{x} dx \implies \ln\left(\frac{v}{v_0}\right) = -\beta x \implies v(x) = v_0 e^{-\beta x}$$
- **Answer:** $v(t) = \frac{v_0}{1 + \beta v_0 t}$ and $v(x) = v_0 e^{-\beta x}$.

### "Try These" Questions (Topic 2.3)
1. **[AMUEEE 2015]** A particle located at $x = 0$ at time $t = 0$, starts moving along the positive x-direction with a velocity $v$ that varies as $v = \alpha\sqrt{x}$, where $\alpha$ is a constant. The displacement of the particle varies with time as:
   a) $t^{3}$
   b) $t^{2}$
   c) $t$
   d) $t^{1/2}$

2. **[AMUEEE 2016]** A particle moving with an initial velocity $u\text{ ms}^{-1}$ is retarded by a force at the rate of $a = -k\sqrt{v}$, where $k$ is a positive constant and $v$ is the instantaneous velocity. The particle comes to rest in a time given by:
   a) $\frac{2\sqrt{u}}{k}$
   b) $k\sqrt{u}$
   c) $\frac{\sqrt{2u}}{k}$
   d) $\frac{\sqrt{u}}{2k}$

3. **[AMUEEE 2016]** The displacement $x$ of a body varies with time as $x = -\frac{1}{3}t^{2} + 16t + 3$, where $x$ is in metres and $t$ is in seconds. The time taken by the body to come to rest is:
   a) $12\text{ s}$
   b) $24\text{ s}$
   c) $30\text{ s}$
   d) $36\text{ s}$

4. **[AMUEEE 2017]** If a particle's position is given by $x = 4 - 12t + 3t^{2}$ where $t$ is in seconds and $x$ in metres. What is its velocity at $t = 1\text{ s}$ and in which direction is it moving?
   a) $6\text{ m/s}$, $+x$ direction
   b) $-6\text{ m/s}$, $-x$ direction
   c) $6\text{ m/s}$, $-x$ direction
   d) $4\text{ m/s}$, $-x$ direction

5. **[Practice Question]** The position of a particle is $x = t^{3} - 6t^{2} + 9t + 5$. Its acceleration becomes zero at time $t$ equal to:
   a) $1\text{ s}$
   b) $2\text{ s}$
   c) $3\text{ s}$
   d) $4\text{ s}$

6. **[Practice Question]** If the velocity of a particle is $v = 2t + 3\text{ m/s}$, the distance travelled by it between $t = 0$ and $t = 3\text{ s}$ is:
   a) $9\text{ m}$
   b) $15\text{ m}$
   c) $18\text{ m}$
   d) $24\text{ m}$

7. **[Practice Question]** A particle's velocity is given by $v = \sqrt{25 - 4x}$. Its acceleration is:
   a) $-2\text{ m/s}^{2}$
   b) $-4\text{ m/s}^{2}$
   c) $+2\text{ m/s}^{2}$
   d) $+4\text{ m/s}^{2}$

8. **[AMUEEE Pattern Practice]** The acceleration of a particle moving in a straight line is $a = (3t^{2} + 2t + 2)\text{ m/s}^{2}$. If it starts with velocity $2\text{ m/s}$ at $t = 0$, its velocity at $t = 2\text{ s}$ is:
   a) $12\text{ m/s}$
   b) $16\text{ m/s}$
   c) $18\text{ m/s}$
   d) $20\text{ m/s}$

9. **[Practice Question]** The position of a particle is $x = a + bt + ct^{2}$, where $a = 2\text{ m}$, $b = 3\text{ m/s}$, and $c = 4\text{ m/s}^{2}$. Its acceleration is:
   a) $4\text{ m/s}^{2}$
   b) $8\text{ m/s}^{2}$
   c) $10\text{ m/s}^{2}$
   d) $16\text{ m/s}^{2}$

10. **[Practice Question]** A particle moves along the x-axis with velocity $v = (3t^{2} - 6t)\text{ m/s}$. Its net displacement from $t = 0$ to $t = 2\text{ s}$ is:
   a) $-4\text{ m}$
   b) $0\text{ m}$
   c) $4\text{ m}$
   d) $8\text{ m}$

11. **[Practice Question]** If the position of a particle varies with time as $x = \sqrt{t + 5}$, its acceleration is proportional to:
   a) $v$
   b) $v^{2}$
   c) $v^{-2}$
   d) $v^{3}$

12. **[Practice Question]** A particle moves along a straight line such that $x = 12t - t^{3}$ (in metres). The distance it travels before coming momentarily to rest ($t > 0$) is:
   a) $8\text{ m}$
   b) $12\text{ m}$
   c) $16\text{ m}$
   d) $24\text{ m}$

13. **[Practice Question]** The velocity of a particle attains a local maximum at an instant when:
   a) $v = 0$
   b) $a = 0$ and $\frac{da}{dt} < 0$
   c) $a = 0$ and $\frac{da}{dt} > 0$
   d) $a$ is maximum

14. **[Practice Question]** The acceleration of a particle varies with position as $a = -4x$. If it is momentarily at rest at $x = 5\text{ m}$, its speed at $x = 3\text{ m}$ is:
   a) $4\text{ m/s}$
   b) $6\text{ m/s}$
   c) $2\sqrt{10}\text{ m/s}$
   d) $8\text{ m/s}$

15. **[Practice Question]** A particle starts at rest and moves along a straight line with $v = 2t\text{ m/s}$. The distance covered between $t = 0$ and $t = 4\text{ s}$ is:
   a) $16\text{ m}$
   b) $8\text{ m}$
   c) $32\text{ m}$
   d) $12\text{ m}$

#### Answer Key (Topic 2.3)
1. b

2. a

3. b

4. b

5. b

6. c

7. a
8. c
9. b
10. a
11. d
12. c
13. b
14. d
15. a

#### Step-by-Step Solutions (Topic 2.3)
1. **b:** $\frac{dx}{dt} = \alpha\sqrt{x} \implies \int_0^x x^{-1/2}\,dx = \int_0^t \alpha\,dt \implies 2\sqrt{x} = \alpha t \implies x = \frac{\alpha^{2}}{4}t^{2} \implies x \propto t^{2}$.

2. **a:** $\frac{dv}{dt} = -k\sqrt{v} \implies \int_u^0 v^{-1/2}\,dv = -k\int_0^t dt \implies [2\sqrt{v}]_u^0 = -kt \implies -2\sqrt{u} = -kt \implies t = \frac{2\sqrt{u}}{k}$.

3. **b:** $v = \frac{dx}{dt} = -\frac{2}{3}t + 16$. At rest, $v = 0 \implies \frac{2}{3}t = 16 \implies t = 24\text{ s}$.

4. **b:** $v = \frac{dx}{dt} = -12 + 6t$. At $t = 1\text{ s}$, $v = -12 + 6(1) = -6\text{ m/s}$. The negative sign means it is moving in the **$-x$ direction**.

5. **b:** $v = 3t^{2} - 12t + 9$, $a = 6t - 12$. Setting $a = 0 \implies 6t = 12 \implies t = 2\text{ s}$.

6. **c:** Since $v > 0$ throughout, distance $= \int_0^3 (2t + 3)\,dt = [t^{2} + 3t]_0^3 = 9 + 9 = 18\text{ m}$.

7. **a:** Square both sides: $v^{2} = 25 - 4x$. Differentiate w.r.t. $x$: $2v\frac{dv}{dx} = -4 \implies a = v\frac{dv}{dx} = -2\text{ m/s}^{2}$.
8. **c:** $v(2) - v(0) = \int_0^{2}(3t^{2} + 2t + 2)\,dt = [t^{3} + t^{2} + 2t]_0^{2} = 8 + 4 + 4 = 16\text{ m/s}$. Hence $v(2) = 2 + 16 = 18\text{ m/s}$.
9. **b:** $v = b + 2ct \implies a = 2c = 2(4) = 8\text{ m/s}^{2}$.
10. **a:** $\Delta x = \int_0^{2}(3t^{2} - 6t)\,dt = [t^{3} - 3t^{2}]_0^{2} = 8 - 12 = -4\text{ m}$.
11. **d:** $t + 5 = x^{2} \implies 1 = 2x\,v \implies v = \frac{1}{2x}$. Thus $a = v\frac{dv}{dx} = \frac{1}{2x}\left(-\frac{1}{2x^{2}}\right) = -\frac{1}{4x^{3}} = -2v^{3}$, so $a \propto v^{3}$.
12. **c:** $v = 12 - 3t^{2} = 0 \implies t = 2\text{ s}$. Since $v > 0$ on $(0, 2)$, distance $= x(2) - x(0) = 24 - 8 = 16\text{ m}$.
13. **b:** By calculus, $v$ has a local maximum where $\frac{dv}{dt} = a = 0$ and $\frac{d^{2}v}{dt^{2}} = \frac{da}{dt} < 0$.
14. **d:** $\int_0^{v} v\,dv = \int_5^{3}(-4x)\,dx \implies \frac{v^{2}}{2} = -2(9 - 25) = 32 \implies v^{2} = 64 \implies v = 8\text{ m/s}$.
15. **a:** Since $v \ge 0$ for $t \ge 0$, distance $= \int_0^{4} 2t\,dt = [t^{2}]_0^{4} = 16\text{ m}$.

## Topic 2.4: Scalar and Vector Quantities; Vector Algebra (Addition, Subtraction, Multiplication by Real Number)

### Full Detailed Explanation

#### Everyday Intuition

If you walk $3\text{ m}$ East and then $4\text{ m}$ North, your total distance is $3 + 4 = 7\text{ m}$, but you are only $5\text{ m}$ away from your starting point! Quantities like mass and temperature only have size (**scalars**) and add like ordinary numbers. Quantities like displacement, velocity, and force have both size AND direction (**vectors**), and must be added using geometry (the triangle or parallelogram law).

#### Step-by-Step Concept Mechanism

1. **Scalars vs. Vectors:**

   * **Scalar:** Magnitude only (mass, time, speed, distance, energy, temperature).

   * **Vector:** Magnitude + direction + obeys vector law of addition (displacement, velocity, acceleration, force, momentum).

2. **Key Vector Concepts:**

   * **Position vector ($\vec{r}$):** Drawn from the origin $O$ to a point $P(x, y, z)$: $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$.

   * **Displacement vector:** $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$.

   * **Equality of vectors:** Two vectors are equal if and only if they have the same magnitude AND the same direction.

   * **Multiplication by a real number ($\lambda$):** $\lambda\vec{A}$ has magnitude $|\lambda|A$; same direction if $\lambda > 0$, opposite direction if $\lambda < 0$.

3. **Parallelogram Law of Vector Addition:**
   If two vectors $\vec{A}$ and $\vec{B}$ act at an angle $\theta$ to each other, their resultant $\vec{R} = \vec{A} + \vec{B}$ has:

   * Magnitude: $R = \sqrt{A^{2} + B^{2} + 2AB\cos\theta}$

   * Direction (angle $\alpha$ with $\vec{A}$): $\tan\alpha = \frac{B\sin\theta}{A + B\cos\theta}$

4. **Vector Subtraction:**
   $\vec{A} - \vec{B} = \vec{A} + (-\vec{B})$. The angle between $\vec{A}$ and $-\vec{B}$ is $(180^{\circ} - \theta)$, so:
   

   $$
   |\vec{A} - \vec{B}| = \sqrt{A^{2} + B^{2} - 2AB\cos\theta}
   $$

```
<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 340 160" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="340" height="160" fill="#ffffff" />
  <line x1="40" y1="130" x2="210" y2="130" stroke="#2563eb" stroke-width="2.5" />
  <polygon points="210,130 200,125 200,135" fill="#2563eb" />
  <line x1="40" y1="130" x2="110" y2="40" stroke="#16a34a" stroke-width="2.5" />
  <polygon points="110,40 100,45 108,51" fill="#16a34a" />
  <line x1="210" y1="130" x2="280" y2="40" stroke="#94a3b8" stroke-dasharray="4" />
  <line x1="110" y1="40" x2="280" y2="40" stroke="#94a3b8" stroke-dasharray="4" />
  <line x1="40" y1="130" x2="280" y2="40" stroke="#dc2626" stroke-width="2.5" />
  <polygon points="280,40 269,40 273,49" fill="#dc2626" />
  <text x="125" y="148" font-family="sans-serif" font-size="12" fill="#2563eb">A</text>
  <text x="60" y="80" font-family="sans-serif" font-size="12" fill="#16a34a">B</text>
  <text x="175" y="75" font-family="sans-serif" font-size="12" fill="#dc2626">R = A + B</text>
  <text x="72" y="124" font-family="sans-serif" font-size="11" fill="#0f172a">alpha</text>
</svg>
```

#### Formulas, Symbols & SI Units

* Resultant magnitude:
  

  $$
  R = \sqrt{A^{2} + B^{2} + 2AB\cos\theta}
  $$

* Subtraction magnitude:
  

  $$
  |\vec{A} - \vec{B}| = \sqrt{A^{2} + B^{2} - 2AB\cos\theta}
  $$

* Range of resultant:
  

  $$
  |A - B| \le R \le A + B
  $$

* $A, B$: Magnitudes of the two vectors.

* $\theta$: Angle between the tails of $\vec{A}$ and $\vec{B}$, SI unit is radian ($\text{rad}$).

* $R$: Magnitude of resultant vector.

#### Common Mistakes & Traps

* **Trap 1:** Taking the angle between two vectors when they are joined head-to-tail instead of tail-to-tail. **Correction:** Always place vectors **tail-to-tail** to measure $\theta$.

* **Trap 2:** Thinking electric current is a vector because it has a direction. **Correction:** Electric current does NOT obey vector addition; it is a **scalar**.

#### AMUEEE Speed Shortcuts

* **Two Equal Vectors ($A = B = P$):**
  

  $$
  |\vec{A} + \vec{B}| = 2P\cos\left(\frac{\theta}{2}\right) \quad \text{and} \quad |\vec{A} - \vec{B}| = 2P\sin\left(\frac{\theta}{2}\right)
  $$

* **Magic Angles for Equal Vectors:**

  * $\theta = 60^{\circ} \implies R = \sqrt{3}P$

  * $\theta = 90^{\circ} \implies R = \sqrt{2}P$

  * $\theta = 120^{\circ} \implies R = P$ (Resultant equals each vector!)

* **Minimum vectors for zero resultant:** 2 equal vectors (opposite) or 3 unequal coplanar vectors (if they form a triangle, i.e., sum of any two $\ge$ third).

### Solved Examples (Topic 2.4)

#### Example 1 (Basic Foundation)

**Question:** Two forces of $6\text{ N}$ and $8\text{ N}$ act at $90^{\circ}$ to each other. Find the magnitude of their resultant.
**Solution:**

* Step 1: $R = \sqrt{6^{2} + 8^{2} + 2(6)(8)\cos 90^{\circ}} = \sqrt{36 + 64 + 0} = \sqrt{100} = 10\text{ N}$.

#### Example 2 (Application)

**Question:** The sum of two unit vectors is also a unit vector. Find the magnitude of their difference.
**Solution:**

* Step 1: Since $|\hat{a} + \hat{b}| = 1$ and $a = b = 1$, using the magic angle shortcut, $\theta = 120^{\circ}$.

* Step 2: $|\hat{a} - \hat{b}| = 2(1)\sin(120^{\circ}/2) = 2\sin 60^{\circ} = \sqrt{3}$.

#### Example 3 (AMUEEE Entrance Level)

**Question:** Can three forces of magnitudes $3\text{ N}, 4\text{ N},$ and $8\text{ N}$ keep a body in equilibrium (zero resultant)?
**Solution:**

* Step 1: For zero resultant, the sum of the two smaller forces must be $\ge$ the largest force.

* Step 2: Here $3 + 4 = 7 < 8$. Since $7 < 8$, they **cannot** give zero resultant.

#### Example 4 (Application)
**Question:** Two forces of magnitudes $5\text{ N}$ and $12\text{ N}$ act at a point making an angle of $60^{\circ}$ with each other. Find the magnitude and direction of their resultant relative to the $5\text{ N}$ force.

**Solution:**
- Step 1: Magnitude by parallelogram law:
  $$R = \sqrt{F_1^{2} + F_2^{2} + 2 F_1 F_2 \cos 60^{\circ}} = \sqrt{25 + 144 + 2(5)(12)(0.5)} = \sqrt{229} \approx 15.13\text{ N}$$
- Step 2: Direction angle $\alpha$ with the $5\text{ N}$ force:
  $$\tan\alpha = \frac{F_2 \sin 60^{\circ}}{F_1 + F_2 \cos 60^{\circ}} = \frac{12(\sqrt{3}/2)}{5 + 12(1/2)} = \frac{6\sqrt{3}}{11}$$
- **Answer:** $R = \sqrt{229}\text{ N} \approx 15.13\text{ N}$ at $\alpha = \tan^{-1}\left(\frac{6\sqrt{3}}{11}\right)$ to the $5\text{ N}$ force.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Two forces $P$ and $Q$ produce a resultant of magnitude $R$. When $Q$ is doubled, the resultant becomes $2R$; when $Q$ is reversed (without changing its magnitude), the resultant also becomes $2R$. Find the ratio $P : Q : R$.

**Solution:**
- Step 1: Write the three equations:
  1. $P^{2} + Q^{2} + 2PQ\cos\theta = R^{2}$
  2. $P^{2} + 4Q^{2} + 4PQ\cos\theta = 4R^{2}$
  3. $P^{2} + Q^{2} - 2PQ\cos\theta = 4R^{2}$
- Step 2: Add (1) and (3): $2P^{2} + 2Q^{2} = 5R^{2}$.
- Step 3: Multiply (3) by $2$ and add to (2): $3P^{2} + 6Q^{2} = 12R^{2} \implies P^{2} + 2Q^{2} = 4R^{2}$.
- Step 4: Subtract $P^{2} + Q^{2} = \frac{5}{2}R^{2}$ from $P^{2} + 2Q^{2} = 4R^{2}$:
  $$Q^{2} = \frac{3}{2}R^{2}, \qquad P^{2} = \frac{5}{2}R^{2} - \frac{3}{2}R^{2} = R^{2}$$
- **Answer:** $P : Q : R = \sqrt{2} : \sqrt{3} : \sqrt{2}$.

### "Try These" Questions (Topic 2.4)
1. **[AMUEEE 2017]** A particle has initial velocity $(2\hat{i} + 3\hat{j})$ and acceleration $(0.3\hat{i} + 0.2\hat{j})$. The magnitude of velocity after $10\text{ seconds}$ will be:
   a) $5\sqrt{2}\text{ units}$
   b) $7\sqrt{2}\text{ units}$
   c) $9\sqrt{2}\text{ units}$
   d) $9\text{ units}$

2. **[AMUEEE 2023]** Two particles 1 and 2 move with constant velocities $\vec{v}_1$ and $\vec{v}_2$. At the initial moment their radius vectors are equal to $\vec{r}_1$ and $\vec{r}_2$. How must these four vectors be inter-related for the particles to collide?
   a) $\frac{\vec{r}_1 - \vec{r}_2}{|\vec{r}_1 + \vec{r}_2|} = \frac{\vec{v}_2 - \vec{v}_1}{|\vec{v}_2 + \vec{v}_1|}$
   b) $\frac{\vec{r}_1 - \vec{r}_2}{|\vec{r}_1 - \vec{r}_2|} = \frac{\vec{v}_2 - \vec{v}_1}{|\vec{v}_2 - \vec{v}_1|}$
   c) $\frac{\vec{r}_1 + \vec{r}_2}{|\vec{r}_1 + \vec{r}_2|} = \frac{\vec{v}_1 + \vec{v}_2}{|\vec{v}_1 + \vec{v}_2|}$
   d) $\frac{|\vec{r}_1 - \vec{r}_2|}{|\vec{v}_1 - \vec{v}_2|} = \frac{|\vec{r}_1 - \vec{r}_2|}{\vec{v}_1 + \vec{v}_2}$

3. **[Practice Question]** If $|\vec{A} + \vec{B}| = |\vec{A} - \vec{B}|$, then the angle between $\vec{A}$ and $\vec{B}$ is:
   a) $0^{\circ}$
   b) $45^{\circ}$
   c) $90^{\circ}$
   d) $180^{\circ}$

4. **[Practice Question]** Which of the following sets of forces CANNOT give a zero resultant?
   a) $10\text{ N}, 10\text{ N}, 10\text{ N}$
   b) $10\text{ N}, 10\text{ N}, 20\text{ N}$
   c) $10\text{ N}, 20\text{ N}, 20\text{ N}$
   d) $10\text{ N}, 20\text{ N}, 40\text{ N}$

5. **[Practice Question]** Two equal forces $P$ each act at an angle of $120^{\circ}$. Their resultant has magnitude:
   a) $2P$
   b) $\sqrt{2}P$
   c) $P$
   d) $0$

6. **[Practice Question]** Which of the following is a vector quantity?
   a) Electric current
   b) Pressure
   c) Impulse
   d) Work

7. **[Practice Question]** A particle moves from position $\vec{r}_1 = 3\hat{i} + 2\hat{j} - 6\hat{k}$ to $\vec{r}_2 = 14\hat{i} + 13\hat{j} + 9\hat{k}$. Its displacement vector is:
   a) $11\hat{i} + 11\hat{j} + 15\hat{k}$
   b) $17\hat{i} + 15\hat{j} + 3\hat{k}$
   c) $11\hat{i} + 11\hat{j} + 3\hat{k}$
   d) $-11\hat{i} - 11\hat{j} - 15\hat{k}$

8. **[AMUEEE Pattern Practice]** The sum of the magnitudes of two forces acting at a point is $18\text{ N}$, and the magnitude of their resultant is $12\text{ N}$. If the resultant is perpendicular to the smaller force, the two forces are:
   a) $6\text{ N}, 12\text{ N}$
   b) $8\text{ N}, 10\text{ N}$
   c) $5\text{ N}, 13\text{ N}$
   d) $7\text{ N}, 11\text{ N}$

9. **[AMUEEE Pattern Practice]** The minimum number of coplanar vectors of unequal magnitudes whose vector sum can be zero is:
   a) $2$
   b) $3$
   c) $4$
   d) $5$

10. **[AMUEEE Pattern Practice]** Two vectors of equal magnitude $A$ have a resultant of magnitude $A$. The angle between the two vectors is:
   a) $60^{\circ}$
   b) $90^{\circ}$
   c) $150^{\circ}$
   d) $120^{\circ}$

11. **[Practice Question]** The minimum number of non-coplanar vectors whose resultant can be zero is:
   a) $2$
   b) $3$
   c) $4$
   d) $6$

12. **[Practice Question]** The resultant of two forces $3P$ and $2P$ is $R$. If the first force is doubled, the resultant becomes $2R$. The angle between the forces is:
   a) $60^{\circ}$
   b) $120^{\circ}$
   c) $90^{\circ}$
   d) $150^{\circ}$

13. **[Practice Question]** If $\vec{A} + \vec{B} = \vec{C}$ and $A^{2} + B^{2} = C^{2}$ (for non-zero vectors), the angle between $\vec{A}$ and $\vec{B}$ is:
   a) $90^{\circ}$
   b) $0^{\circ}$
   c) $60^{\circ}$
   d) $180^{\circ}$

14. **[Practice Question]** The magnitude of the vector $\vec{V} = 3\hat{i} - 4\hat{j} + 12\hat{k}$ is:
   a) $11$
   b) $15$
   c) $19$
   d) $13$

15. **[Practice Question]** If $|\vec{A}| = 2$, $|\vec{B}| = 3$, and the angle between them is $60^{\circ}$, then $|\vec{A} - \vec{B}|$ equals:
   a) $\sqrt{19}$
   b) $\sqrt{13}$
   c) $\sqrt{7}$
   d) $1$

#### Answer Key (Topic 2.4)
1. a

2. b

3. c

4. d

5. c

6. c

7. a
8. c
9. b
10. d
11. c
12. b
13. a
14. d
15. c

#### Step-by-Step Solutions (Topic 2.4)
1. **a:** $\vec{v} = \vec{u} + \vec{a}t = (2\hat{i} + 3\hat{j}) + (0.3\hat{i} + 0.2\hat{j})(10) = (2 + 3)\hat{i} + (3 + 2)\hat{j} = 5\hat{i} + 5\hat{j}$. Magnitude $= \sqrt{5^{2} + 5^{2}} = 5\sqrt{2}\text{ units}$.

2. **b:** For collision at time $t$, $\vec{r}_1 + \vec{v}_1 t = \vec{r}_2 + \vec{v}_2 t \implies \vec{r}_1 - \vec{r}_2 = (\vec{v}_2 - \vec{v}_1)t$. Since $t > 0$, the unit vectors of $(\vec{r}_1 - \vec{r}_2)$ and $(\vec{v}_2 - \vec{v}_1)$ must be identical: $\frac{\vec{r}_1 - \vec{r}_2}{|\vec{r}_1 - \vec{r}_2|} = \frac{\vec{v}_2 - \vec{v}_1}{|\vec{v}_2 - \vec{v}_1|}$.

3. **c:** Squaring both sides: $A^{2} + B^{2} + 2AB\cos\theta = A^{2} + B^{2} - 2AB\cos\theta \implies 4AB\cos\theta = 0 \implies \cos\theta = 0 \implies \theta = 90^{\circ}$.

4. **d:** In $10, 20, 40$, the sum of the two smaller forces is $10 + 20 = 30 < 40$, so they cannot form a closed triangle.

5. **c:** By the magic angle shortcut, two equal vectors at $120^{\circ}$ give a resultant equal to $P$.

6. **c:** Impulse ($\vec{J} = \vec{F}\Delta t = \Delta\vec{p}$) is a vector; current, pressure, and work are scalars.

7. **a:** $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1 = (14 - 3)\hat{i} + (13 - 2)\hat{j} + (9 - (-6))\hat{k} = 11\hat{i} + 11\hat{j} + 15\hat{k}$.
8. **c:** Let smaller force be $F_1$ and larger $F_2$. By Pythagoras, $F_2^{2} - F_1^{2} = 12^{2} = 144$. With $F_1 + F_2 = 18$, dividing gives $F_2 - F_1 = 8$. Solving yields $F_1 = 5\text{ N}$, $F_2 = 13\text{ N}$.
9. **b:** Two unequal vectors can never cancel. Three unequal coplanar vectors can form a closed triangle, giving zero resultant.
10. **d:** $R = 2A\cos(\theta/2) = A \implies \cos(\theta/2) = \frac{1}{2} \implies \frac{\theta}{2} = 60^{\circ} \implies \theta = 120^{\circ}$.
11. **c:** Any three vectors whose sum is zero must lie in one plane (forming a triangle). Thus at least $4$ non-coplanar vectors are needed (forming a closed skew quadrilateral / tetrahedron edges).
12. **b:** $R^{2} = 13P^{2} + 12P^{2}\cos\theta$ and $4R^{2} = 40P^{2} + 24P^{2}\cos\theta$. Equating $4(13 + 12\cos\theta) = 40 + 24\cos\theta \implies 24\cos\theta = -12 \implies \cos\theta = -\frac{1}{2} \implies \theta = 120^{\circ}$.
13. **a:** $C^{2} = A^{2} + B^{2} + 2AB\cos\theta = A^{2} + B^{2} \implies \cos\theta = 0 \implies \theta = 90^{\circ}$.
14. **d:** $|\vec{V}| = \sqrt{3^{2} + (-4)^{2} + 12^{2}} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$.
15. **c:** $|\vec{A} - \vec{B}| = \sqrt{2^{2} + 3^{2} - 2(2)(3)\cos 60^{\circ}} = \sqrt{4 + 9 - 6} = \sqrt{7}$.

## Topic 2.5: Relative Velocity, Unit Vector, and Resolution of a Vector in a Plane

### Full Detailed Explanation

#### Everyday Intuition

When you overtake a slower car on a highway, it looks like it is moving backward slowly. When a car comes toward you from the opposite lane, it zooms past super fast! That apparent velocity is **Relative Velocity**. Similarly, when you pull a suitcase handle at an angle, part of your pull lifts the suitcase up (vertical component) and part pulls it forward (horizontal component)—this splitting is **Resolution of a Vector**.

#### Step-by-Step Concept Mechanism


<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Vector Resolution in 2D Plane &amp;amp; Relative Velocity Triangle" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u2t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u2t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u2t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u2t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u2t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="242" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Vector Resolution in 2D Plane &amp;amp; Relative Velocity Triangle</text>
  <!-- Left: Resolution -->
  <line x1="65" y1="195" x2="275" y2="195" stroke="currentColor" stroke-width="1.5" marker-end="url(#ak-u2t5)"/>
  <line x1="65" y1="195" x2="65" y2="55" stroke="currentColor" stroke-width="1.5" marker-end="url(#ak-u2t5)"/>
  <text x="282" y="199" font-family="system-ui,sans-serif" font-size="11" fill="currentColor">x (î)</text>
  <text x="65" y="48" font-family="system-ui,sans-serif" font-size="11" text-anchor="middle" fill="currentColor">y (ĵ)</text>
  <line x1="65" y1="195" x2="225" y2="90" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-u2t5)"/>
  <line x1="225" y1="90" x2="225" y2="195" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4,4"/>
  <line x1="225" y1="90" x2="65" y2="90" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4,4"/>
  <path d="M 110 195 A 45 45 0 0 0 102 170" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="118" y="182" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">θ</text>
  <text x="145" y="128" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#DC2626">A</text>
  <text x="148" y="213" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Aₓ = A cos θ</text>
  <text x="58" y="140" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#B8860B">Aᵧ = A sin θ</text>
  <text x="165" y="232" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">â = A / |A| · A = √(Aₓ² + Aᵧ²)</text>
  <!-- Divider -->
  <line x1="315" y1="45" x2="315" y2="230" stroke="#64748B" stroke-opacity="0.4" stroke-width="1" stroke-dasharray="4,4"/>
  <!-- Right: Rain-man relative velocity -->
  <line x1="470" y1="70" x2="470" y2="178" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ab-u2t5)"/>
  <line x1="470" y1="70" x2="390" y2="70" stroke="#B8860B" stroke-width="2.2" marker-end="url(#ag-u2t5)"/>
  <line x1="470" y1="70" x2="390" y2="178" stroke="#DC2626" stroke-width="2.6" marker-end="url(#ar-u2t5)"/>
  <line x1="390" y1="70" x2="390" y2="178" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <text x="480" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">v_rain</text>
  <text x="430" y="60" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">−v_man</text>
  <text x="415" y="140" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#DC2626">v_r,m</text>
  <text x="458" y="108" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">α</text>
  <text x="475" y="213" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">v_AB = v_A − v_B</text>
  <text x="475" y="232" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Umbrella tilt: tan α = v_man / v_rain</text>
</svg>

1. **Unit Vector ($\hat{A}$):** A vector of magnitude 1 that only specifies direction:
   

   $$
   \hat{A} = \frac{\vec{A}}{|\vec{A}|}
   $$

   
   Along the $x, y, z$ axes, the unit vectors are $\hat{i}, \hat{j}, \hat{k}$.

2. **Resolution of a Vector in a Plane:**
   A vector $\vec{A}$ making angle $\theta$ with the x-axis splits into two perpendicular (rectangular) components:

   * Horizontal component: $A_x = A\cos\theta$

   * Vertical component: $A_y = A\sin\theta$

   * Magnitude: $A = \sqrt{A_x^{2} + A_y^{2}}$ and direction: $\tan\theta = \frac{A_y}{A_x}$.

3. **Relative Velocity:**
   Velocity of object A with respect to object B is:
   

   $$
   \vec{v}_{AB} = \vec{v}_A - \vec{v}_B
   $$

   * Moving in **same direction**: $v_{AB} = v_A - v_B$.

   * Moving in **opposite directions**: $v_{AB} = v_A + v_B$.

4. **River-Boat Problems (AMUEEE Classic):**
   Let $v_b$ = speed of boat in still water, $v_r$ = speed of river, $d$ = width of river.

   * **Shortest Time:** Point the boat straight across ($\perp$ to river flow). Time $t_{\min} = \frac{d}{v_b}$.

   * **Shortest Path (Zero Drift):** Point the boat upstream at angle $\theta$ such that $v_b\sin\theta = v_r$. Resultant velocity across river $= \sqrt{v_b^{2} - v_r^{2}}$, so $t = \frac{d}{\sqrt{v_b^{2} - v_r^{2}}}$.

#### Formulas, Symbols & SI Units

* Relative velocity: $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$

* Shortest path river crossing time: $t = \frac{d}{\sqrt{v_b^{2} - v_r^{2}}}$

* Rain-umbrella angle with vertical: $\tan\theta = \frac{v_{\text{man}}}{v_{\text{rain}}}$

* $\vec{v}_{AB}$: Velocity of A relative to B, SI unit is $\text{m/s}$.

* $d$: River width, SI unit is $\text{m}$.

* $v_b, v_r$: Boat speed in still water and river speed, SI unit is $\text{m/s}$.

#### Common Mistakes & Traps

* **Trap 1:** Confusing "shortest time" with "shortest path" in river-boat problems. **Correction:** Shortest time uses $v_b$ alone ($t = d/v_b$), whereas shortest path uses $\sqrt{v_b^{2} - v_r^{2}}$ and requires $v_b > v_r$.

* **Trap 2:** Forgetting that the angle of a vector from the **East** ($x$-axis) is $\tan^{-1}(v_y / v_x)$, whereas from the **North** ($y$-axis) it is $\tan^{-1}(v_x / v_y)$.

#### AMUEEE Speed Shortcuts

* **3-4-5 / 5-12-13 Pythagorean Triplets:** AMUEEE loves clean numbers like $v_b = 5, v_r = 3 \implies v_{\text{net}} = 4$, or $12\text{ N}$ and $5\text{ E} \implies 13\text{ m/s}$. Spot these triplets to save 40 seconds!

* **Symmetric Chase Problem ($n$-gon):** If $n$ particles at the corners of a regular polygon of side $s$ chase each other at speed $v$:
  

  $$
  t = \frac{s}{v\left(1 - \cos\frac{2\pi}{n}\right)}
  $$

  
  For an equilateral triangle ($n=3$), $t = \frac{2s}{3v}$. For a square ($n=4$), $t = \frac{s}{v}$.

### Solved Examples (Topic 2.5)

#### Example 1 (Basic Foundation)

**Question:** Find the unit vector in the direction of $\vec{A} = 3\hat{i} + 4\hat{j}$.
**Solution:**

* Step 1: $|\vec{A}| = \sqrt{3^{2} + 4^{2}} = 5$.

* Step 2: $\hat{A} = \frac{3\hat{i} + 4\hat{j}}{5} = 0.6\hat{i} + 0.8\hat{j}$.

#### Example 2 (Application)

**Question:** Rain is falling vertically downward at $10\text{ m/s}$. A man walks horizontally at $10\text{ m/s}$. At what angle to the vertical should he hold his umbrella?
**Solution:**

* Step 1: $\tan\theta = \frac{v_{\text{man}}}{v_{\text{rain}}} = \frac{10}{10} = 1$.

* Step 2: $\theta = 45^{\circ}$ with the vertical, tilted forward in the direction of motion.

#### Example 3 (AMUEEE Entrance Level)

**Question:** A swimmer can swim at $10\text{ km/h}$ in still water. He wants to cross a $2\text{ km}$ wide river flowing at $6\text{ km/h}$ in the shortest possible time. Find the time taken and the downstream drift.
**Solution:**

* Step 1: Shortest time $t_{\min} = \frac{d}{v_b} = \frac{2}{10} = 0.2\text{ h} = 12\text{ min}$.

* Step 2: Downstream drift $= v_r \times t_{\min} = 6 \times 0.2 = 1.2\text{ km}$.

#### Example 4 (Application)
**Question:** A police van moving on a highway at $30\text{ km/h}$ fires a bullet at a thief's car speeding away in the same direction at $192\text{ km/h}$. If the muzzle speed of the bullet is $150\text{ m/s}$, with what speed does the bullet hit the thief's car?

**Solution:**
- Step 1: Convert speeds to $\text{m/s}$:
  - $v_{\text{van}} = 30 \times \frac{5}{18} = \frac{25}{3}\text{ m/s}$
  - $v_{\text{thief}} = 192 \times \frac{5}{18} = \frac{160}{3}\text{ m/s}$
- Step 2: Bullet speed relative to ground:
  $$v_{\text{bullet}} = v_{\text{muzzle}} + v_{\text{van}} = 150 + \frac{25}{3} = \frac{475}{3}\text{ m/s}$$
- Step 3: Relative speed of bullet hitting thief's car:
  $$v_{\text{bullet, thief}} = \frac{475}{3} - \frac{160}{3} = \frac{315}{3} = 105\text{ m/s}$$
- **Answer:** $105\text{ m/s}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Ship A moves due west at $20\text{ km/h}$. At $t = 0$, ship B is $100\text{ km}$ due south of A and moves due north at $20\text{ km/h}$. Find the shortest distance between the two ships and the time when it occurs.

**Solution:**
- Step 1: Choose East as $+\hat{i}$ and North as $+\hat{j}$, with A at origin at $t = 0$.
  - $\vec{r}_{BA}(0) = -100\hat{j}\text{ km}$
  - $\vec{v}_{BA} = \vec{v}_B - \vec{v}_A = 20\hat{j} - (-20\hat{i}) = (20\hat{i} + 20\hat{j})\text{ km/h}$
- Step 2: Time of closest approach ($\vec{r}_{BA} \perp \vec{v}_{BA}$):
  $$t_{\min} = -\frac{\vec{r}_{BA}(0) \cdot \vec{v}_{BA}}{|\vec{v}_{BA}|^{2}} = -\frac{(-100)(20)}{20^{2} + 20^{2}} = \frac{2000}{800} = 2.5\text{ h}$$
- Step 3: Relative position at $t = 2.5\text{ h}$:
  $$\vec{r}_{BA}(2.5) = -100\hat{j} + (50\hat{i} + 50\hat{j}) = (50\hat{i} - 50\hat{j})\text{ km}$$
  $$d_{\min} = \sqrt{50^{2} + (-50)^{2}} = 50\sqrt{2}\text{ km}$$
- **Answer:** $d_{\min} = 50\sqrt{2}\text{ km}$ at $t = 2.5\text{ h}$.

### "Try These" Questions (Topic 2.5)
1. **[AMUEEE 2016]** Three particles P, Q and R are at rest at the vertices of an equilateral triangle of side $s$. Each of the particles starts moving with constant speed $v\text{ ms}^{-1}$. P is moving along PQ, Q along QR and R along RP. The particles will meet each other at time $t$ given by:
   a) $\frac{s}{v}$
   b) $\frac{3s}{v}$
   c) $\frac{3s}{2v}$
   d) $\frac{2s}{3v}$

2. **[AMUEEE 2020]** A train of $150\text{ m}$ length is going towards North direction at a speed of $10\text{ ms}^{-1}$. A parrot flies at a speed of $5\text{ ms}^{-1}$ towards South direction parallel to the railway track. The time taken by the parrot to cross the train is equal to:
   a) $12\text{ s}$
   b) $8\text{ s}$
   c) $15\text{ s}$
   d) $10\text{ s}$

3. **[AMUEEE 2021]** A boat which has a speed of $5\text{ km/hr}$ in still water crosses a river of width $1\text{ km}$ along the shortest possible path in $15\text{ minutes}$. The velocity of the river in $\text{km/hr}$ is:
   a) $1$
   b) $\sqrt{41}$
   c) $3$
   d) $\sqrt{12}$

4. **[AMUEEE 2026]** A boat is moving at a velocity of $12\text{ m/s}$ towards north, while the river flows at $5\text{ m/s}$ towards east. The resultant velocity is:
   a) $13\text{ m/s}$ at $\tan^{-1}\left(\frac{5}{12}\right)$ from east
   b) $13\text{ m/s}$ at $\tan^{-1}\left(\frac{12}{5}\right)$ from east
   c) $13\text{ m/s}$ at $\tan^{-1}\left(\frac{12}{13}\right)$ from east
   d) $13\text{ m/s}$ at $\tan^{-1}\left(\frac{5}{13}\right)$ from east

5. **[Practice Question]** A force of $10\text{ N}$ makes an angle of $60^{\circ}$ with the x-axis. Its vertical ($y$) component is:
   a) $5\text{ N}$
   b) $5\sqrt{3}\text{ N}$
   c) $10\text{ N}$
   d) $5\sqrt{2}\text{ N}$

6. **[Practice Question]** If $\vec{A} = 0.6\hat{i} + b\hat{j}$ is a unit vector, the value of $b$ is:
   a) $0.4$
   b) $0.6$
   c) $0.8$
   d) $1.0$

7. **[Practice Question]** Two trains each of length $100\text{ m}$ are moving in the same direction at $25\text{ m/s}$ and $15\text{ m/s}$. The time taken by the faster train to completely overtake the slower train is:
   a) $10\text{ s}$
   b) $20\text{ s}$
   c) $5\text{ s}$
   d) $40\text{ s}$

8. **[AMUEEE Pattern Practice]** Rain is falling vertically at $30\text{ m/s}$. A woman rides a bicycle at $10\text{ m/s}$ from north to south. To protect herself from the rain, she should hold her umbrella at an angle of:
   a) $\tan^{-1}(3)$ from vertical towards south
   b) $\tan^{-1}(1/3)$ from vertical towards south
   c) $\tan^{-1}(1/3)$ from vertical towards north
   d) $\tan^{-1}(3)$ from vertical towards north

9. **[Practice Question]** The unit vector along $\vec{A} = 2\hat{i} - 2\hat{j} + \hat{k}$ is:
   a) $\frac{1}{3}(2\hat{i} - 2\hat{j} + \hat{k})$
   b) $\frac{1}{9}(2\hat{i} - 2\hat{j} + \hat{k})$
   c) $\frac{1}{\sqrt{5}}(2\hat{i} - 2\hat{j} + \hat{k})$
   d) $2\hat{i} - 2\hat{j} + \hat{k}$

10. **[Practice Question]** A river flows at $3\text{ km/h}$ and a boat can move at $6\text{ km/h}$ in still water. To cross the river along the shortest path, the boat should be steered upstream at what angle to the normal (line straight across)?
   a) $60^{\circ}$
   b) $45^{\circ}$
   c) $30^{\circ}$
   d) $15^{\circ}$

11. **[Practice Question]** The angle that the vector $\vec{P} = 5\hat{i} + 5\hat{j}$ makes with the positive x-axis is:
   a) $30^{\circ}$
   b) $45^{\circ}$
   c) $60^{\circ}$
   d) $90^{\circ}$

12. **[Practice Question]** The direction cosines $(\cos\alpha, \cos\beta, \cos\gamma)$ of the vector $\hat{i} + \hat{j} + \hat{k}$ are:
   a) $(1, 1, 1)$
   b) $(\frac{1}{3}, \frac{1}{3}, \frac{1}{3})$
   c) $(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}})$
   d) $(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}})$

13. **[Practice Question]** A car moves due east at $40\text{ km/h}$ while a truck moves due north at $30\text{ km/h}$. The speed of the truck relative to the car is:
   a) $10\text{ km/h}$
   b) $70\text{ km/h}$
   c) $50\text{ km/h}$
   d) $35\text{ km/h}$

14. **[Practice Question]** The scalar component of the force $\vec{F} = (8\hat{i} + 6\hat{j})\text{ N}$ along the x-axis is:
   a) $8\text{ N}$
   b) $6\text{ N}$
   c) $10\text{ N}$
   d) $14\text{ N}$

15. **[Practice Question]** A river $400\text{ m}$ wide flows at $3\text{ m/s}$. A swimmer swims perpendicular to the banks at $4\text{ m/s}$ relative to water. How far downstream does he land?
   a) $100\text{ m}$
   b) $200\text{ m}$
   c) $500\text{ m}$
   d) $300\text{ m}$

#### Answer Key (Topic 2.5)
1. d

2. d

3. c

4. b

5. b

6. c

7. b
8. b
9. a
10. c
11. b
12. d
13. c
14. a
15. d

#### Step-by-Step Solutions (Topic 2.5)
1. **d:** Relative approach speed between any two particles along the side $= v + v\cos 60^{\circ} = v + \frac{v}{2} = \frac{3v}{2}$. Time to meet $= \frac{s}{3v/2} = \frac{2s}{3v}$.

2. **d:** Since they move in opposite directions (North and South), $v_{\text{rel}} = 10 + 5 = 15\text{ m/s}$. Time $= \frac{150}{15} = 10\text{ s}$.

3. **c:** Time $t = 15\text{ min} = \frac{1}{4}\text{ h}$. Resultant speed across river $= \frac{d}{t} = \frac{1}{1/4} = 4\text{ km/h}$. Since $v_{\text{net}} = \sqrt{v_b^{2} - v_r^{2}}$, we have $4 = \sqrt{5^{2} - v_r^{2}} \implies v_r = 3\text{ km/h}$.

4. **b:** Magnitude $= \sqrt{12^{2} + 5^{2}} = 13\text{ m/s}$. Angle from East ($x$-axis) $= \tan^{-1}\left(\frac{v_{\text{north}}}{v_{\text{east}}}\right) = \tan^{-1}\left(\frac{12}{5}\right)$.

5. **b:** $F_y = F\sin 60^{\circ} = 10 \times \frac{\sqrt{3}}{2} = 5\sqrt{3}\text{ N}$.

6. **c:** For a unit vector, $0.6^{2} + b^{2} = 1 \implies b^{2} = 1 - 0.36 = 0.64 \implies b = 0.8$.

7. **b:** Total relative distance $= 100 + 100 = 200\text{ m}$. Relative speed $= 25 - 15 = 10\text{ m/s}$. Time $= \frac{200}{10} = 20\text{ s}$.
8. **b:** Take North as $+\hat{i}$ and Down as $+\hat{j}$. $\vec{v}_{r,w} = \vec{v}_r - \vec{v}_w = 30\hat{j} - (-10\hat{i}) = 10\hat{i} + 30\hat{j}$, which tilts towards south by $\theta = \tan^{-1}(10/30) = \tan^{-1}(1/3)$ from the vertical.
9. **a:** $|\vec{A}| = \sqrt{4 + 4 + 1} = 3$, so $\hat{A} = \frac{\vec{A}}{|\vec{A}|} = \frac{1}{3}(2\hat{i} - 2\hat{j} + \hat{k})$.
10. **c:** To cancel drift, $v_b \sin\theta = v_r \implies \sin\theta = \frac{3}{6} = \frac{1}{2} \implies \theta = 30^{\circ}$ upstream from the normal.
11. **b:** $\tan\theta = \frac{P_y}{P_x} = \frac{5}{5} = 1 \implies \theta = 45^{\circ}$.
12. **d:** Magnitude $= \sqrt{1^{2} + 1^{2} + 1^{2}} = \sqrt{3}$, so each direction cosine is $\frac{1}{\sqrt{3}}$.
13. **c:** $\vec{v}_{T,C} = 30\hat{j} - 40\hat{i} \implies |\vec{v}_{T,C}| = \sqrt{30^{2} + 40^{2}} = 50\text{ km/h}$.
14. **a:** The x-component is $\vec{F} \cdot \hat{i} = 8\text{ N}$.
15. **d:** Crossing time $t = \frac{400}{4} = 100\text{ s}$. Drift $= v_r \cdot t = 3 \times 100 = 300\text{ m}$.

## Topic 2.6: Motion in a Plane—Projectile Motion and Uniform Circular Motion

### Full Detailed Explanation

#### Everyday Intuition

When a cricketer hits a six, the ball flies forward while also rising and falling in a smooth arch (a **parabola**). The secret to understanding this 2D motion is that **horizontal motion and vertical motion are completely independent**! Gravity pulls the ball vertically down, while horizontally there is no force (ignoring air resistance), so the horizontal speed stays constant throughout the flight.

#### Step-by-Step Concept Mechanism

1. **Projectile Motion (Launched at speed $u$, angle $\theta$ with horizontal):**

   * **Horizontal motion ($a_x = 0$):** $u_x = u\cos\theta$ (remains constant everywhere, even at the highest point!). Position: $x = (u\cos\theta)t$.

   * **Vertical motion ($a_y = -g$):** $u_y = u\sin\theta$. At the highest point, $v_y = 0$, so velocity is purely horizontal ($u\cos\theta$).

   * **Equation of Trajectory:** Eliminating $t = \frac{x}{u\cos\theta}$ gives a parabola:
     

     $$
     y = x\tan\theta - \frac{g x^{2}}{2 u^{2}\cos^{2}\theta}
     $$

2. **Uniform Circular Motion (UCM):**

   * A particle moves in a circle of radius $r$ with **constant speed** $v$, but its **velocity changes continuously** because its direction changes.

   * Therefore, UCM is an **accelerated motion**! The acceleration always points toward the centre (**centripetal acceleration**):
     

     $$
     a_c = \frac{v^{2}}{r} = \omega^{2} r
     $$

   * Angular speed: $\omega = \frac{2\pi}{T} = 2\pi f$, and linear speed: $v = r\omega$.

```
<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="380" height="155" fill="#ffffff" />
  <line x1="30" y1="130" x2="350" y2="130" stroke="#0f172a" stroke-width="2" />
  <line x1="30" y1="130" x2="30" y2="15" stroke="#0f172a" stroke-width="2" />
  <path d="M 30 130 Q 180 -20 330 130" fill="none" stroke="#2563eb" stroke-width="2.5" />
  <line x1="180" y1="55" x2="180" y2="130" stroke="#dc2626" stroke-dasharray="4" />
  <line x1="180" y1="55" x2="230" y2="55" stroke="#16a34a" stroke-width="2" />
  <polygon points="230,55 222,51 222,59" fill="#16a34a" />
  <text x="190" y="95" font-family="sans-serif" font-size="11" fill="#dc2626">H_max</text>
  <text x="205" y="47" font-family="sans-serif" font-size="11" fill="#16a34a">v = u cos(theta)</text>
  <text x="180" y="146" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">Range R</text>
</svg>
```

#### Formulas, Symbols & SI Units

* Time of flight: $T = \frac{2 u\sin\theta}{g}$

* Maximum height: $H = \frac{u^{2}\sin^{2}\theta}{2g}$

* Horizontal range: $R = \frac{u^{2}\sin 2\theta}{g}$

* Maximum range (at $\theta = 45^{\circ}$): $R_{\max} = \frac{u^{2}}{g}$

* Centripetal acceleration: $a_c = \frac{v^{2}}{r} = \omega^{2} r$

* $u$: Initial projection speed, SI unit is $\text{m/s}$.

* $\theta$: Angle of projection with horizontal, SI unit is $\text{rad}$ (or degrees).

* $T$: Time of flight, SI unit is $\text{s}$.

* $H$: Maximum height, SI unit is $\text{m}$.

* $R$: Horizontal range, SI unit is $\text{m}$.

* $\omega$: Angular velocity, SI unit is $\text{rad/s}$.

#### Common Mistakes & Traps

* **Trap 1:** Thinking velocity is zero at the highest point of a projectile. **Correction:** Only the vertical component $v_y = 0$; the speed at the top is $u\cos\theta \ne 0$!

* **Trap 2:** Assuming a horizontally fired faster bullet takes longer to hit the ground than a slower one. **Correction:** Time of fall $t = \sqrt{\frac{2h}{g}}$ depends ONLY on height $h$, NOT on horizontal speed!

#### AMUEEE Speed Shortcuts

* **Complementary Angles ($\theta$ and $90^{\circ} - \theta$):** Give the **same horizontal range** $R$, while their maximum heights satisfy $\frac{H_1}{H_2} = \tan^{2}\theta$ and $R = 4\sqrt{H_1 H_2}$.

* **Range-Height Relation:** $R\tan\theta = 4H$. At $\theta = 45^{\circ}$, $R_{\max} = 4H$.

* **Trajectory Shortcut ($y = px - qx^{2}$):** Comparing with $y = x\tan\theta - \frac{g x^{2}}{2 u^{2}\cos^{2}\theta}$ immediately gives:
  

  $$
  \tan\theta = p, \quad R = \frac{p}{q}, \quad H = \frac{p^{2}}{4q}, \quad T = p\sqrt{\frac{2}{qg}}
  $$

### Solved Examples (Topic 2.6)

#### Example 1 (Basic Foundation)

**Question:** A ball is projected at $20\text{ m/s}$ at an angle of $30^{\circ}$ with the horizontal. Find its time of flight and maximum height ($g = 10\text{ m/s}^{2}$).
**Solution:**

* Step 1: $T = \frac{2 u\sin 30^{\circ}}{g} = \frac{2 \times 20 \times 0.5}{10} = 2\text{ s}$.

* Step 2: $H = \frac{u^{2}\sin^{2} 30^{\circ}}{2g} = \frac{400 \times 0.25}{20} = 5\text{ m}$.

#### Example 2 (Application)

**Question:** At what angle of projection is the horizontal range of a projectile equal to its maximum height?
**Solution:**

* Step 1: Use the shortcut $R\tan\theta = 4H$.

* Step 2: Since $R = H$, $\tan\theta = 4 \implies \theta = \tan^{-1}(4) \approx 76^{\circ}$.

#### Example 3 (AMUEEE Entrance Level)

**Question:** A stone tied to a string of length $1\text{ m}$ is whirled in a horizontal circle at $2\text{ revolutions per second}$. Find its centripetal acceleration.
**Solution:**

* Step 1: Angular speed $\omega = 2\pi f = 2\pi(2) = 4\pi\text{ rad/s}$.

* Step 2: Centripetal acceleration $a_c = \omega^{2} r = (4\pi)^{2}(1) = 16\pi^{2} \approx 157.9\text{ m/s}^{2}$.

#### Example 4 (Application)
**Question:** A stone is thrown horizontally at $30\text{ m/s}$ from the top of an $80\text{ m}$ high cliff (take $g = 10\text{ m/s}^{2}$). Find (i) time to hit the ground, (ii) horizontal distance from the cliff base, and (iii) speed on hitting the ground.

**Solution:**
- Step 1: Vertical motion ($u_y = 0$):
  $$80 = \frac{1}{2}(10)t^{2} \implies t^{2} = 16 \implies t = 4\text{ s}$$
- Step 2: Horizontal range:
  $$x = u_x t = 30 \times 4 = 120\text{ m}$$
- Step 3: Landing velocity components: $v_x = 30\text{ m/s}$ and $v_y = gt = 40\text{ m/s}$:
  $$v = \sqrt{30^{2} + 40^{2}} = 50\text{ m/s}$$
- **Answer:** $t = 4\text{ s}$, $x = 120\text{ m}$, $v = 50\text{ m/s}$ (at $\tan^{-1}(4/3)$ below horizontal).

#### Example 5 (AMUEEE Entrance Level)
**Question:** The ceiling of a long hall is $25\text{ m}$ high. What is the maximum horizontal distance that a ball thrown with a speed of $40\text{ m/s}$ can go without hitting the ceiling of the hall? (Take $g = 10\text{ m/s}^{2}$.)

**Solution:**
- Step 1: Maximum height cannot exceed $H = 25\text{ m}$:
  $$\frac{u^{2}\sin^{2}\theta}{2g} = 25 \implies \sin^{2}\theta = \frac{2 \times 10 \times 25}{40^{2}} = \frac{500}{1600} = \frac{5}{16}$$
- Step 2: Find $\sin\theta$ and $\cos\theta$:
  $$\sin\theta = \frac{\sqrt{5}}{4}, \qquad \cos\theta = \sqrt{1 - \frac{5}{16}} = \frac{\sqrt{11}}{4}$$
- Step 3: Compute horizontal range:
  $$R = \frac{2 u^{2}\sin\theta\cos\theta}{g} = \frac{2(1600)}{10} \cdot \frac{\sqrt{5}}{4} \cdot \frac{\sqrt{11}}{4} = 20\sqrt{55}\text{ m} \approx 148.3\text{ m}$$
- **Answer:** $20\sqrt{55}\text{ m} \approx 148.3\text{ m}$.

### "Try These" Questions (Topic 2.6)
1. **[AMUEEE 2015]** Two racing cars of masses $m_1$ and $m_2$ are moving in circles of radii $r_1$ and $r_2$ respectively. Their speeds are such that each makes a complete circle in the same time $t$. The ratio of the angular speeds of the first to the second car is:
   a) $r_1 : r_2$
   b) $m_1 : m_2$
   c) $1 : 1$
   d) $m_1 m_2 : r_1 r_2$

2. **[AMUEEE 2016]** The expression of the trajectory of a projectile is given as $y = px - qx^{2}$, where $y$ and $x$ are respectively the vertical and horizontal displacements and $p$ and $q$ are constants. The time of flight of the projectile is:
   a) $\frac{p^{2}}{4q}$
   b) $\frac{p^{2}}{2q}$
   c) $\sqrt{\frac{2p}{qg}}$
   d) $p\sqrt{\frac{2}{qg}}$

3. **[AMUEEE 2018]** Two seconds after projection, a projectile is moving at $30^{\circ}$ above the horizontal; after one more second, it is moving horizontally. The initial speed of the projectile is (Take $g = 10\text{ ms}^{-2}$):
   a) $10\text{ m/s}$
   b) $10\sqrt{3}\text{ m/s}$
   c) $20\text{ m/s}$
   d) $20\sqrt{3}\text{ m/s}$

4. **[AMUEEE 2026]** Two projectiles are projected at $30^{\circ}$ and $60^{\circ}$ with the horizontal with the same speed. The ratio of the maximum height attained by the two projectiles respectively is:
   a) $3 : 1$
   b) $\sqrt{3} : 1$
   c) $1 : 3$
   d) $1 : \sqrt{3}$

5. **[Practice Question]** At the highest point of a projectile's path, the angle between its velocity and acceleration is:
   a) $0^{\circ}$
   b) $45^{\circ}$
   c) $90^{\circ}$
   d) $180^{\circ}$

6. **[Practice Question]** If the maximum horizontal range of a projectile is $100\text{ m}$, the maximum height attained by it for that same projection angle is:
   a) $25\text{ m}$
   b) $50\text{ m}$
   c) $75\text{ m}$
   d) $100\text{ m}$

7. **[Practice Question]** In uniform circular motion, which of the following quantities remains constant?
   a) Velocity
   b) Acceleration
   c) Kinetic energy
   d) Linear momentum

8. **[AMUEEE 2015]** A shell fired from a gun at sea level rises to a maximum height of $5\text{ km}$ when fired at a ship $20\text{ km}$ away. The muzzle velocity should be (take $g = 10\text{ m/s}^{2}$; note: official 2015 key marks `*` — none of the printed options is correct):
   a) $7\text{ m/s}$
   b) $14\text{ m/s}$
   c) $28\text{ m/s}$
   d) $200\sqrt{5}\text{ m/s}$ (printed as $56\text{ m/s}$; official key: `*`)

9. **[Practice Question]** At the highest point of its trajectory, the speed of a projectile is half of its initial speed. The angle of projection with the horizontal is:
   a) $30^{\circ}$
   b) $45^{\circ}$
   c) $60^{\circ}$
   d) $75^{\circ}$

10. **[Practice Question]** If the horizontal range of a projectile is $4\sqrt{3}$ times its maximum height, the angle of projection is:
   a) $30^{\circ}$
   b) $45^{\circ}$
   c) $60^{\circ}$
   d) $15^{\circ}$

11. **[Practice Question]** A particle moves with constant speed $6\text{ m/s}$ in a circle of radius $2\text{ m}$. Its centripetal acceleration is:
   a) $3\text{ m/s}^{2}$
   b) $18\text{ m/s}^{2}$
   c) $12\text{ m/s}^{2}$
   d) $36\text{ m/s}^{2}$

12. **[Practice Question]** Two projectiles are thrown with the same speed at angles $\theta$ and $(90^{\circ} - \theta)$ to the horizontal. The ratio of their times of flight $T_1 : T_2$ is:
   a) $1 : 1$
   b) $\tan^{2}\theta$
   c) $\cot\theta$
   d) $\tan\theta$

13. **[Practice Question]** The minute hand of a wall clock is $7\text{ cm}$ long. The linear speed of its tip is (take $\pi = \frac{22}{7}$):
   a) $\frac{11}{15}\text{ cm/s}$
   b) $\frac{11}{90}\text{ cm/s}$
   c) $\frac{11}{900}\text{ cm/s}$
   d) $\frac{22}{900}\text{ cm/s}$

14. **[Practice Question]** If the speed of a particle in uniform circular motion is doubled and the radius of the circle is halved, its centripetal acceleration becomes:
   a) $2$ times
   b) $4$ times
   c) $6$ times
   d) $8$ times

15. **[Practice Question]** Neglecting air resistance, the path of a projectile fired obliquely near the Earth's surface is a:
   a) Parabola
   b) Straight line
   c) Circle
   d) Hyperbola

#### Answer Key (Topic 2.6)
1. c

2. d

3. d

4. c

5. c

6. a

7. c
8. d
9. c
10. a
11. b
12. d
13. c
14. d
15. a

#### Step-by-Step Solutions (Topic 2.6)
1. **c:** Angular speed $\omega = \frac{2\pi}{t}$. Since both cars complete one circle in the same time $t$, $\omega_1 : \omega_2 = 1 : 1$.

2. **d:** Maximum height $H = \frac{p^{2}}{4q}$ (at $x = \frac{p}{2q}$). Since $H = \frac{u_y^{2}}{2g}$, we get $u_y = p\sqrt{\frac{g}{2q}}$. Time of flight $T = \frac{2u_y}{g} = p\sqrt{\frac{2}{qg}}$.

3. **d:** It reaches the highest point (moving horizontally) at $t = 2 + 1 = 3\text{ s}$. Thus $u_y = g t = 10 \times 3 = 30\text{ m/s}$. At $t = 2\text{ s}$, $v_y = u_y - gt = 30 - 20 = 10\text{ m/s}$. Since $\tan 30^{\circ} = \frac{v_y}{u_x} = \frac{10}{u_x}$, we get $u_x = 10\sqrt{3}\text{ m/s}$. Initial speed $u = \sqrt{u_x^{2} + u_y^{2}} = \sqrt{300 + 900} = \sqrt{1200} = 20\sqrt{3}\text{ m/s}$.

4. **c:** $H \propto \sin^{2}\theta$. Thus $\frac{H_1}{H_2} = \frac{\sin^{2} 30^{\circ}}{\sin^{2} 60^{\circ}} = \frac{1/4}{3/4} = 1 : 3$.

5. **c:** At the top, velocity is horizontal and acceleration ($g$) is vertically downward, so the angle is $90^{\circ}$.

6. **a:** At maximum range ($\theta = 45^{\circ}$), $H = \frac{R_{\max}}{4} = \frac{100}{4} = 25\text{ m}$.

7. **c:** Speed is constant in UCM, so kinetic energy ($\frac{1}{2}mv^{2}$) is constant, while velocity, acceleration, and momentum change direction continuously.
8. **d:** From $H = \frac{u_y^{2}}{2g} = 5000\text{ m} \implies u_y^{2} = 10^{5} \implies u_y = 100\sqrt{10}\text{ m/s}$. From $R = \frac{2 u_x u_y}{g} = 20000\text{ m} \implies u_x = 100\sqrt{10}\text{ m/s}$. Thus $u = \sqrt{u_x^{2} + u_y^{2}} = 100\sqrt{20} = 200\sqrt{5}\text{ m/s} \approx 447.2\text{ m/s}$. (The official AMUEEE 2015 paper printed $7, 14, 28, 56\text{ m/s}$ and marked key `(*)` None option is correct.)
9. **c:** At the peak, $v = u\cos\theta = \frac{u}{2} \implies \cos\theta = \frac{1}{2} \implies \theta = 60^{\circ}$.
10. **a:** Using $\frac{H}{R} = \frac{\tan\theta}{4}$, we get $\tan\theta = \frac{4H}{R} = \frac{4}{4\sqrt{3}} = \frac{1}{\sqrt{3}} \implies \theta = 30^{\circ}$.
11. **b:** $a_c = \frac{v^{2}}{r} = \frac{6^{2}}{2} = 18\text{ m/s}^{2}$.
12. **d:** $T_1 = \frac{2u\sin\theta}{g}$ and $T_2 = \frac{2u\sin(90^{\circ}-\theta)}{g} = \frac{2u\cos\theta}{g}$. Hence $\frac{T_1}{T_2} = \tan\theta$.
13. **c:** Time period $T = 60\text{ min} = 3600\text{ s}$. $v = \frac{2\pi r}{T} = \frac{2 \times (22/7) \times 7}{3600} = \frac{44}{3600} = \frac{11}{900}\text{ cm/s}$.
14. **d:** $a_c' = \frac{(2v)^{2}}{r/2} = 8\frac{v^{2}}{r} = 8a_c$.
15. **a:** $y = x\tan\theta - \frac{gx^{2}}{2u^{2}\cos^{2}\theta}$ is quadratic in $x$, which represents a parabola.

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

 1. **[AMUEEE 2015]** From a building, two balls A and B are thrown such that A is thrown upwards and B downwards with the same speed (both vertically). If $v_A$ and $v_B$ are their respective velocities on reaching the ground, then:
    a) $v_B > v_A$
    b) $v_A = v_B$
    c) $v_A > v_B$
    d) Their velocities depend on their masses

 2. **[AMUEEE 2016]** Two cars are in a race. The white car passed the finishing point with a velocity $v\text{ ms}^{-1}$ more and took time $t\text{ s}$ less than the red car. If both the cars start from rest and travel with constant accelerations $a_w$ and $a_r$ respectively, the ratio $\frac{v}{t}$ is given by:
    a) $a_w a_r$
    b) $\sqrt{\frac{a_w}{a_r}}$
    c) $\sqrt{a_w a_r}$
    d) $\sqrt{\frac{a_r}{a_w}}$

 3. **[AMUEEE 2016]** Starting from origin, a body moves along x-axis. Its velocity at any time is given by $v = 4t^{3} - 2t\text{ m/s}$. Acceleration of the particle when it is $2\text{ m}$ away from the origin is:
    a) $28\text{ ms}^{-2}$
    b) $12\text{ ms}^{-2}$
    c) $22\text{ ms}^{-2}$
    d) $14\text{ ms}^{-2}$

 4. **[AMUEEE 2018]** The relation between time $t$ and distance $x$ for a moving particle is $t = \alpha x^{2} + \beta x$, where $\alpha$ and $\beta$ are constants. If $v$ is the velocity at distance $x$, then the retardation of the particle is:
    a) $2\alpha v^{3}$
    b) $2\beta v^{3}$
    c) $2\alpha\beta v^{3}$
    d) $2\beta^{2} v^{2}$

 5. **[AMUEEE 2019]** Two bullets are fired simultaneously, horizontally and with different speeds from the same place. Which bullet will hit the ground first?
    a) The faster one
    b) Depends on their mass
    c) The slower one
    d) Both will reach simultaneously

 6. **[AMUEEE 2019]** A particle is moving in a circle with uniform speed $v$. In moving from a point to another diametrically opposite point:
    a) The momentum changes by $mv$
    b) The momentum changes by $2mv$
    c) The kinetic energy changes by $\frac{1}{2}mv^{2}$
    d) The kinetic energy changes by $mv^{2}$

 7. **[AMUEEE 2020]** A shell bursts on contact with the ground and pieces from it fly in all directions with velocities up to $60\text{ m/s}$. Find the time for which a man $180\text{ m}$ away is in danger ($g = 10\text{ m/s}^{2}$):
    a) $2\sqrt{3}\text{ s}$
    b) $6\sqrt{2}\text{ s}$
    c) $4\sqrt{3}\text{ s}$
    d) None of these

 8. **[AMUEEE 2021]** An object of mass $m$ is thrown vertically up. In the presence of heavy air resistance, the time of ascent $t_1$ is no longer equal to the time of descent $t_2$. Assuming air resistance $F$ to be constant, the ratio $t_1 / t_2$ is given by:
    a) $\sqrt{\frac{g + F/m}{g - F/m}}$
    b) $\sqrt{\frac{g - F/m}{g + F/m}}$
    c) $\sqrt{\frac{F}{mg}}$
    d) $\sqrt{\frac{mg}{F}}$

 9. **[AMUEEE 2022]** The velocity of a particle is $v = v_0 + gt + Ft^{2}$. Its position is $x = 0$ at $t = 0$; then its displacement after unit time ($t = 1$) would be:
    a) $v_0 + g + F$
    b) $v_0 + \frac{g}{2} + \frac{F}{3}$
    c) $v_0 + g^{2} + F^{3}$
    d) $v_0 + 2g + 3F$

10. **[AMUEEE 2022]** A body travels for $15\text{ s}$ starting from rest with constant acceleration. If it travels distances $S_1, S_2$ and $S_3$ in the first five seconds, second five seconds and next five seconds respectively, the relation between $S_1, S_2$ and $S_3$ will be:
    a) $S_1 = S_2 = S_3$
    b) $5S_1 = 3S_2 = S_3$
    c) $S_1 = \frac{1}{3}S_2 = \frac{1}{5}S_3$
    d) $S_1 = \frac{1}{5}S_2 = \frac{1}{3}S_3$

11. **[AMUEEE 2022]** The velocity-displacement ($v$-$x$) graph of a particle is a straight line dropping from $v_0$ at $x=0$ to $0$ at $x=x_0$. The acceleration-displacement ($a$-$x$) graph of the same particle is:
    a) A horizontal line below the x-axis
    b) A straight line with negative slope above the x-axis
    c) A straight line with positive slope starting below the x-axis and reaching $0$ at $x_0$
    d) A parabola

12. **[AMUEEE 2023]** The distance travelled by a particle is given by $\vec{s} = (t^{2} - 6t + 5)\hat{i}\text{ m}$ in $t$ seconds. The net displacement of the particle before it stops (at $t=3\text{ s}$, measured from $t=0$ where $\vec{s} = 5\hat{i}$ to $t=3\text{ s}$) or its position at stopping is:
    a) $4\hat{i}$
    b) $-9\hat{i}$
    c) $-5\hat{i}$
    d) $-4\hat{i}$

13. **[AMUEEE 2024]** The instantaneous velocity of a particle moving in a straight line is given as $v = \alpha t + \beta t^{2}$, where $\alpha$ and $\beta$ are constants. The distance travelled by the particle between $1\text{ s}$ and $2\text{ s}$ is:
    a) $3\alpha + 7\beta$
    b) $\frac{3}{2}\alpha + \frac{7}{3}\beta$
    c) $\frac{\alpha}{2} + \frac{\beta}{3}$
    d) $\frac{3}{2}\alpha + \frac{7}{2}\beta$

14. **[AMUEEE 2024]** The relation between time $t$ and distance $x$ for a moving body is given as $t = mx^{2} + nx$, where $m$ and $n$ are constants. The retardation of the motion is:
    a) $2m v^{3}$
    b) $2mn v^{3}$
    c) $2n v^{3}$
    d) $2n^{2} v^{3}$

15. **[AMUEEE 2017]** A ball is dropped vertically from a height $d$ above the ground. It hits the ground and bounces up vertically to a height $d/2$. Neglecting subsequent motion and air resistance, how does its velocity $v$ vary with height $h$ above the ground?
    a) Two positive parabolic curves
    b) A negative parabolic curve from $d$ to $0$ (falling) and a positive parabolic curve from $0$ to $d/2$ (rising)
    c) Two straight lines
    d) Two negative parabolic curves

16. **[Practice Question]** A ball is thrown vertically upward with a velocity of $40\text{ m/s}$. The total distance covered by it in $6\text{ s}$ is ($g = 10\text{ m/s}^{2}$):
    a) $60\text{ m}$
    b) $80\text{ m}$
    c) $100\text{ m}$
    d) $120\text{ m}$

17. **[Practice Question]** A projectile has the same horizontal range $R$ for two angles of projection. If $T_1$ and $T_2$ are the times of flight in the two cases, then $T_1 T_2$ is proportional to:
    a) $R$
    b) $R^{2}$
    c) $1/R$
    d) $1/R^{2}$

18. **[Practice Question]** The equation of a projectile is $y = \sqrt{3}x - \frac{g x^{2}}{2}$. The angle of projection is:
    a) $30^{\circ}$
    b) $45^{\circ}$
    c) $60^{\circ}$
    d) $90^{\circ}$

19. **[Practice Question]** A particle moves along a straight line such that its displacement is $s = t^{3} - 3t^{2} + 2$. The velocity of the particle when its acceleration is zero is:
    a) $3\text{ m/s}$
    b) $-3\text{ m/s}$
    c) $0\text{ m/s}$
    d) $-6\text{ m/s}$

20. **[Practice Question]** A stone is dropped from a balloon rising upward with a uniform velocity of $10\text{ m/s}$. The velocity of the stone after $2\text{ s}$ will be ($g = 10\text{ m/s}^{2}$):
    a) $10\text{ m/s}$ upward
    b) $10\text{ m/s}$ downward
    c) $20\text{ m/s}$ downward
    d) $30\text{ m/s}$ downward

21. **[Practice Question]** Two vectors $\vec{A} = 2\hat{i} + 3\hat{j} + 8\hat{k}$ and $\vec{B} = 4\hat{j} - 4\hat{i} + \alpha\hat{k}$ are perpendicular to each other. The value of $\alpha$ is:
    a) $-1$
    b) $1/2$
    c) $-1/2$
    d) $1$

22. **[Practice Question]** A man can throw a stone to a maximum horizontal distance of $80\text{ m}$. The maximum height to which he can throw the same stone vertically upward is:
    a) $20\text{ m}$
    b) $40\text{ m}$
    c) $80\text{ m}$
    d) $160\text{ m}$

23. **[Practice Question]** The angle between $(\vec{A} + \vec{B})$ and $(\vec{A} - \vec{B})$ can be $90^{\circ}$ if:
    a) $|\vec{A}| = |\vec{B}|$
    b) $|\vec{A}| > |\vec{B}|$
    c) $|\vec{A}| < |\vec{B}|$
    d) $\vec{A} \perp \vec{B}$

24. **[Practice Question]** A particle moves in a circle of radius $5\text{ cm}$ with constant speed and time period $0.2\pi\text{ s}$. The acceleration of the particle is:
    a) $5\text{ m/s}^{2}$
    b) $15\text{ m/s}^{2}$
    c) $25\text{ m/s}^{2}$
    d) $36\text{ m/s}^{2}$

25. **[Practice Question]** A body starts from rest and moves with uniform acceleration. The ratio of the distance covered in the $n^{\text{th}}$ second to the total distance covered in $n$ seconds is:
    a) $\frac{2}{n} - \frac{1}{n^{2}}$
    b) $\frac{1}{n^{2}} - \frac{2}{n}$
    c) $\frac{2}{n^{2}} - \frac{1}{n}$
    d) $\frac{2}{n} + \frac{1}{n^{2}}$

26. **[AMUEEE Pattern Practice]** A car starts from rest, accelerates uniformly at $2\text{ m/s}^{2}$ for $10\text{ s}$, moves with constant speed for $30\text{ s}$, and finally decelerates at $4\text{ m/s}^{2}$ to rest. The total distance covered is:
    a) $650\text{ m}$
    b) $750\text{ m}$
    c) $800\text{ m}$
    d) $900\text{ m}$

27. **[AMUEEE Pattern Practice]** A projectile is launched from level ground with initial velocity $\vec{u} = (6\hat{i} + 8\hat{j})\text{ m/s}$ (take $g = 10\text{ m/s}^{2}$). Its horizontal range is:
    a) $4.8\text{ m}$
    b) $8.0\text{ m}$
    c) $9.6\text{ m}$
    d) $12.0\text{ m}$

28. **[AMUEEE Pattern Practice]** A stone dropped from a bridge hits the water in $2\text{ s}$. Another stone is thrown vertically downward from the same bridge $1\text{ s}$ after the first, and both hit the water simultaneously. The initial speed of the second stone is (take $g = 10\text{ m/s}^{2}$):
    a) $15\text{ m/s}$
    b) $10\text{ m/s}$
    c) $20\text{ m/s}$
    d) $25\text{ m/s}$

29. **[AMUEEE Pattern Practice]** A particle moves along the x-axis with constant acceleration. Its velocity is $10\text{ m/s}$ at $t = 2\text{ s}$ and $25\text{ m/s}$ at $t = 5\text{ s}$. Its initial velocity ($t = 0$) and acceleration are respectively:
    a) $5\text{ m/s},\ 5\text{ m/s}^{2}$
    b) $2\text{ m/s},\ 4\text{ m/s}^{2}$
    c) $0\text{ m/s},\ 3\text{ m/s}^{2}$
    d) $0\text{ m/s},\ 5\text{ m/s}^{2}$

30. **[AMUEEE Pattern Practice]** A particle moves along a circle of radius $4\text{ m}$ with its speed increasing at a constant rate of $3\text{ m/s}^{2}$. At the instant its speed is $4\text{ m/s}$, the magnitude of its net acceleration is:
    a) $7\text{ m/s}^{2}$
    b) $5\text{ m/s}^{2}$
    c) $4\text{ m/s}^{2}$
    d) $1\text{ m/s}^{2}$

31. **[Practice Question]** The time $t$ and position $x$ of a particle are related by $t = \sqrt{x} + 3$ ($x$ in metres, $t$ in seconds). Its displacement when its velocity is zero is:
    a) $0\text{ m}$
    b) $3\text{ m}$
    c) $6\text{ m}$
    d) $9\text{ m}$

32. **[Practice Question]** If the total time of flight of a projectile over level ground is $4\text{ s}$ (take $g = 10\text{ m/s}^{2}$), the maximum height attained by the projectile is:
    a) $10\text{ m}$
    b) $15\text{ m}$
    c) $20\text{ m}$
    d) $40\text{ m}$

33. **[Practice Question]** Two cars start simultaneously from the same point, one heading east at $60\text{ km/h}$ and the other heading west at $60\text{ km/h}$. After $30\text{ minutes}$, the distance between them is:
    a) $30\text{ km}$
    b) $60\text{ km}$
    c) $90\text{ km}$
    d) $120\text{ km}$

34. **[Practice Question]** If $\vec{A} = 4\hat{i} - 3\hat{j}$ and $\vec{B} = 8\hat{i} + 6\hat{j}$, the magnitude of $\vec{A} + \vec{B}$ is:
    a) $15$
    b) $12$
    c) $5\sqrt{5}$
    d) $3\sqrt{17}$

35. **[Practice Question]** A particle revolves uniformly in a circle of radius $0.2\text{ m}$ at $5$ revolutions per second. Its linear speed is:
    a) $2\pi\text{ m/s}$
    b) $\pi\text{ m/s}$
    c) $4\pi\text{ m/s}$
    d) $0.5\pi\text{ m/s}$

36. **[Practice Question]** A ball thrown vertically upward reaches a maximum height $H$ in time $T$. Its height at time $\frac{T}{2}$ is:
    a) $\frac{H}{2}$
    b) $\frac{H}{4}$
    c) $\frac{3H}{4}$
    d) $\frac{2H}{3}$

37. **[Practice Question]** A particle starts from the origin with velocity $v(t) = (6t - 3t^{2})\text{ m/s}$. At what time $t > 0$ does it return to the origin?
    a) $2\text{ s}$
    b) $3\text{ s}$
    c) $4\text{ s}$
    d) $6\text{ s}$

38. **[Practice Question]** Two vectors of equal magnitude $F$ have a resultant of magnitude $\sqrt{2}F$. The angle between them is:
    a) $90^{\circ}$
    b) $45^{\circ}$
    c) $60^{\circ}$
    d) $120^{\circ}$

39. **[Practice Question]** The radius of curvature of the trajectory at the highest point of a projectile launched with speed $u$ at angle $\theta$ to the horizontal is:
    a) $\frac{u^{2}}{g}$
    b) $\frac{u^{2}\sin^{2}\theta}{g}$
    c) $\frac{u^{2}\cos\theta}{g}$
    d) $\frac{u^{2}\cos^{2}\theta}{g}$

40. **[Practice Question]** An aeroplane flies $300\text{ km}$ due north and then $400\text{ km}$ due east in a total time of $2\text{ hours}$. The magnitude of its average velocity is:
    a) $350\text{ km/h}$
    b) $200\text{ km/h}$
    c) $250\text{ km/h}$
    d) $500\text{ km/h}$

### Answer Key (Unit-End Practice Set)
1. b
2. c
3. c
4. a
5. d
6. b
7. b
8. b
9. b
10. c
11. c
12. d
13. b
14. a
15. b
16. c
17. a
18. c
19. b
20. b
21. c
22. b
23. a
24. a
25. a
26. b
27. c
28. a
29. d
30. b
31. a
32. c
33. b
34. d
35. a
36. c
37. b
38. a
39. d
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **b:** When ball A returns to the building's roof level, its downward speed is equal to its initial upward speed $u$—identical to ball B. Hence both hit the ground with the exact same speed $v_A = v_B = \sqrt{u^{2} + 2gh}$.
2. **c:** Let race distance be $s$. $v_w = \sqrt{2 a_w s}$, $v_r = \sqrt{2 a_r s}$; $t_w = \sqrt{\frac{2s}{a_w}}$, $t_r = \sqrt{\frac{2s}{a_r}}$. Then $\frac{v}{t} = \frac{v_w - v_r}{t_r - t_w} = \frac{\sqrt{2s}(\sqrt{a_w} - \sqrt{a_r})}{\sqrt{2s}\left(\frac{1}{\sqrt{a_r}} - \frac{1}{\sqrt{a_w}}\right)} = \sqrt{a_w a_r}$.
3. **c:** $x = \int_0^t (4t^{3} - 2t)\,dt = t^{4} - t^{2}$. Setting $x = 2 \implies t^{4} - t^{2} - 2 = 0 \implies (t^{2} - 2)(t^{2} + 1) = 0 \implies t^{2} = 2$. Acceleration $a = \frac{dv}{dt} = 12t^{2} - 2 = 12(2) - 2 = 22\text{ m/s}^{2}$.
4. **a:** Differentiate $t = \alpha x^{2} + \beta x$ w.r.t. $t$: $1 = (2\alpha x + \beta)v \implies v = (2\alpha x + \beta)^{-1}$. Differentiate again: $a = -(2\alpha x + \beta)^{-2}(2\alpha v) = -2\alpha v^{3}$. Retardation $= 2\alpha v^{3}$.
5. **d:** Both have zero initial vertical velocity and fall through the same height $h$, so $t = \sqrt{2h/g}$ is identical for both.
6. **b:** At diametrically opposite points, $\vec{p}_1 = m\vec{v}$ and $\vec{p}_2 = -m\vec{v}$. Magnitude of change $= |\vec{p}_2 - \vec{p}_1| = 2mv$.
7. **b:** Range $R = \frac{u^{2}\sin 2\theta}{g} \implies 180 = \frac{3600\sin 2\theta}{10} \implies \sin 2\theta = \frac{1}{2} \implies \theta = 15^{\circ}$ or $75^{\circ}$. Danger time $= T_2 - T_1 = \frac{2u}{g}(\sin 75^{\circ} - \sin 15^{\circ}) = \frac{120}{10}\left(2\cos 45^{\circ}\sin 30^{\circ}\right) = 12\left(\frac{1}{\sqrt{2}}\right) = 6\sqrt{2}\text{ s}$.
8. **b:** During ascent, $a_1 = g + F/m$. During descent, $a_2 = g - F/m$. Since $h = \frac{1}{2} a_1 t_1^{2} = \frac{1}{2} a_2 t_2^{2}$, we get $\frac{t_1}{t_2} = \sqrt{\frac{a_2}{a_1}} = \sqrt{\frac{g - F/m}{g + F/m}}$.
9. **b:** $x = \int_0^1 (v_0 + gt + Ft^{2})\,dt = \left[v_0 t + \frac{gt^{2}}{2} + \frac{Ft^{3}}{3}\right]_0^1 = v_0 + \frac{g}{2} + \frac{F}{3}$.
10. **c:** By Galileo's odd-number rule, $S_1 : S_2 : S_3 = 1 : 3 : 5 \implies S_1 = \frac{1}{3}S_2 = \frac{1}{5}S_3$.
11. **c:** From the graph, $v = v_0 - \frac{v_0}{x_0}x$ (slope $m = -v_0/x_0 < 0$). Since $a = v\frac{dv}{dx} = m\left(v_0 + mx\right) = m v_0 + m^{2}x$. At $x=0$, $a = -v_0^{2}/x_0$ (negative); as $x$ increases, $a$ increases linearly with positive slope $m^{2}$ and reaches $0$ at $x = x_0$.
12. **d:** $v = \frac{ds}{dt} = 2t - 6 = 0 \implies t = 3\text{ s}$. Position at $t=3\text{ s}$ is $\vec{s}(3) = (9 - 18 + 5)\hat{i} = -4\hat{i}$.
13. **b:** $s = \int_1^2 (\alpha t + \beta t^{2})\,dt = \left[\frac{\alpha t^{2}}{2} + \frac{\beta t^{3}}{3}\right]_1^2 = \frac{\alpha(4 - 1)}{2} + \frac{\beta(8 - 1)}{3} = \frac{3}{2}\alpha + \frac{7}{3}\beta$.
14. **a:** Exact same calculus derivation as Question 4: retardation $= 2m v^{3}$.
15. **b:** $v^{2} = u^{2} \pm 2gh$ is a parabola. While falling from $d$ to $0$, velocity is negative (downward). After bouncing, velocity reverses to positive (upward) and drops to $0$ at $d/2$.
16. **c:** Time to reach top $= \frac{40}{10} = 4\text{ s}$, height $= \frac{40^{2}}{20} = 80\text{ m}$. In the next $2\text{ s}$, it falls $\frac{1}{2}(10)(2)^{2} = 20\text{ m}$. Total distance $= 80 + 20 = 100\text{ m}$.
17. **a:** For complementary angles, $T_1 = \frac{2u\sin\theta}{g}$ and $T_2 = \frac{2u\cos\theta}{g}$. Thus $T_1 T_2 = \frac{2u^{2}\sin 2\theta}{g^{2}} = \frac{2R}{g} \propto R$.
18. **c:** Comparing with $y = x\tan\theta - \frac{gx^{2}}{2u^{2}\cos^{2}\theta}$, we get $\tan\theta = \sqrt{3} \implies \theta = 60^{\circ}$.
19. **b:** $v = 3t^{2} - 6t$, $a = 6t - 6 = 0 \implies t = 1\text{ s}$. At $t = 1\text{ s}$, $v = 3(1) - 6(1) = -3\text{ m/s}$.
20. **b:** Initial velocity of stone $= +10\text{ m/s}$ (upward). After $2\text{ s}$, $v = u - gt = 10 - 10(2) = -10\text{ m/s}$ (i.e. $10\text{ m/s}$ downward).
21. **c:** For perpendicular vectors, $\vec{A}\cdot\vec{B} = 0 \implies (2)(-4) + (3)(4) + (8)(\alpha) = 0 \implies -8 + 12 + 8\alpha = 0 \implies \alpha = -\frac{1}{2}$.
22. **b:** $R_{\max} = \frac{u^{2}}{g} = 80\text{ m}$. Vertical maximum height $H_{\max} = \frac{u^{2}}{2g} = \frac{80}{2} = 40\text{ m}$.
23. **a:** $(\vec{A} + \vec{B})\cdot(\vec{A} - \vec{B}) = 0 \implies A^{2} - B^{2} = 0 \implies |\vec{A}| = |\vec{B}|$.
24. **a:** $\omega = \frac{2\pi}{T} = \frac{2\pi}{0.2\pi} = 10\text{ rad/s}$. $a_c = \omega^{2} r = (10)^{2}(0.05\text{ m}) = 5\text{ m/s}^{2}$.
25. **a:** $s_n = \frac{a}{2}(2n - 1)$ and $s = \frac{a}{2}n^{2}$. Ratio $= \frac{2n - 1}{n^{2}} = \frac{2}{n} - \frac{1}{n^{2}}$.
26. **b:** Peak speed $v = 2(10) = 20\text{ m/s}$. Phase 1: $s_1 = \frac{1}{2}(2)(10^{2}) = 100\text{ m}$. Phase 2: $s_2 = 20 \times 30 = 600\text{ m}$. Phase 3: $s_3 = \frac{v^{2}}{2(4)} = \frac{400}{8} = 50\text{ m}$. Total $= 750\text{ m}$.
27. **c:** $R = \frac{2 u_x u_y}{g} = \frac{2 \times 6 \times 8}{10} = 9.6\text{ m}$.
28. **a:** Height $H = \frac{1}{2}(10)(2)^{2} = 20\text{ m}$. The second stone falls for $1\text{ s}$: $20 = u(1) + \frac{1}{2}(10)(1)^{2} \implies u = 15\text{ m/s}$.
29. **d:** $a = \frac{25 - 10}{5 - 2} = 5\text{ m/s}^{2}$. Then $10 = u + 5(2) \implies u = 0\text{ m/s}$.
30. **b:** Tangential $a_t = 3\text{ m/s}^{2}$; centripetal $a_c = \frac{v^{2}}{r} = \frac{16}{4} = 4\text{ m/s}^{2}$. Net $a = \sqrt{3^{2} + 4^{2}} = 5\text{ m/s}^{2}$.
31. **a:** $x = (t - 3)^{2} \implies v = 2(t - 3) = 0$ at $t = 3\text{ s}$, where $x = (3 - 3)^{2} = 0\text{ m}$.
32. **c:** Using $H = \frac{gT^{2}}{8} = \frac{10 \times 4^{2}}{8} = 20\text{ m}$.
33. **b:** Relative speed $= 60 + 60 = 120\text{ km/h}$. Distance $= 120 \times 0.5\text{ h} = 60\text{ km}$.
34. **d:** $\vec{A} + \vec{B} = 12\hat{i} + 3\hat{j} \implies |\vec{A} + \vec{B}| = \sqrt{144 + 9} = \sqrt{153} = 3\sqrt{17}$.
35. **a:** $v = 2\pi f r = 2\pi (5)(0.2) = 2\pi\text{ m/s}$.
36. **c:** Since $H = \frac{1}{2}gT^{2}$ and $u = gT$, at $t = T/2$: $y = gT(T/2) - \frac{1}{2}g(T^{2}/4) = \frac{3}{8}gT^{2} = \frac{3H}{4}$.
37. **b:** $x(t) = \int_0^{t}(6t - 3t^{2})\,dt = 3t^{2} - t^{3} = t^{2}(3 - t)$. Setting $x = 0$ for $t > 0$ gives $t = 3\text{ s}$.
38. **a:** $R = 2F\cos(\theta/2) = \sqrt{2}F \implies \cos(\theta/2) = \frac{1}{\sqrt{2}} \implies \frac{\theta}{2} = 45^{\circ} \implies \theta = 90^{\circ}$.
39. **d:** At the peak, speed is $v = u\cos\theta$ and normal acceleration is $a_n = g$. Thus $R_c = \frac{v^{2}}{a_n} = \frac{u^{2}\cos^{2}\theta}{g}$.
40. **c:** Displacement $= \sqrt{300^{2} + 400^{2}} = 500\text{ km}$. Average velocity magnitude $= \frac{500\text{ km}}{2\text{ h}} = 250\text{ km/h}$.
