# Unit 04: Work, Energy and Power (Sequence 04 of 20 — Official Unit 04)

> **Prerequisite Note:** Builds directly on Unit 02 (vectors, dot product $\vec{A}\cdot\vec{B} = A_x B_x + A_y B_y + A_z B_z$, basic integration $\int x^n dx = \frac{x^{n+1}}{n+1}$) and Unit 03 (FBDs, friction, springs, and vertical circle dynamics). Assumes strong Class 9–10 Work & Energy basics.

## Complete List of JEE Main Topics in Unit 04
- Work done by a constant force and a variable force, graphical meaning of work, and kinetic energy
- Work–energy theorem, average and instantaneous power, and motion under constant power
- Conservative and non-conservative forces, potential energy, relation $F = -\frac{dU}{dx}$, and equilibrium types
- Potential energy of a spring, conservation of mechanical energy, and motion in a vertical circle
- Elastic and inelastic collisions in one and two dimensions, and coefficient of restitution

---

## Topic 4.1: Work Done by Constant & Variable Forces and Kinetic Energy

### Full Detailed Explanation

#### Everyday Intuition
Hold a heavy suitcase motionless at chest height for five minutes: your arms ache terribly, yet in physics you did **ZERO work** on the suitcase because it moved zero metres! Now walk slowly *horizontally* across a flat platform while carrying that suitcase: your upward lifting force is at $90^\circ$ to the horizontal motion, so gravity and your upward hand still do **zero work**. Only the component of force *along* the direction of displacement transfers mechanical energy into (or out of) an object!

#### Step-by-Step Concept Mechanism
1. **Work Done by a Constant Force ($\vec{F}$):**
   - Defined as the dot (scalar) product of force and displacement:
     $$W = \vec{F}\cdot\vec{s} = Fs\cos\theta = F_x\Delta x + F_y\Delta y + F_z\Delta z$$
   - SI unit: **joule** ($\text{J} = \text{N}\cdot\text{m} = \text{kg}\cdot\text{m}^2\text{/s}^2$).
   - **Sign of work:**
     - **Positive** ($0^\circ \le \theta < 90^\circ$): force helps motion (e.g., gravity on a falling stone).
     - **Zero** ($\theta = 90^\circ$ or $s = 0$): force is perpendicular to motion (e.g., tension in a circular pendulum, magnetic force, normal force on a flat floor).
     - **Negative** ($90^\circ < \theta \le 180^\circ$): force opposes motion (e.g., kinetic friction on a sliding box, gravity on a rising ball).
   - **Frame dependence:** Work depends on the chosen reference frame (because displacement $\vec{s}$ depends on the frame!).
2. **Work Done by a Variable Force:**
   - Break the path into tiny steps $d\vec{r}$ and sum (integrate):
     $$W = \int_{\vec{r}_1}^{\vec{r}_2} \vec{F}\cdot d\vec{r} = \int_{x_1}^{x_2} F_x\,dx + \int_{y_1}^{y_2} F_y\,dy + \int_{z_1}^{z_2} F_z\,dz$$
   - **Graphical meaning:** The signed **area under the $F$-$x$ curve** (above the $x$-axis is $+$, below is $-$) equals the work done!
   - **Work done by a spring force** ($F_s = -kx$): from compression/extension $x_1$ to $x_2$:
     $$W_{\text{spring}} = -\int_{x_1}^{x_2} kx\,dx = -\frac{1}{2}k(x_2^2 - x_1^2)$$
     *(Always negative when stretching away from natural length $x = 0$, positive when returning toward $x = 0$.)*
3. **Kinetic Energy ($K$ or $KE$) & Link to Momentum ($p$):**
   - Energy possessed strictly by virtue of motion (always $\ge 0$, scalar):
     $$K = \frac{1}{2}mv^2 = \frac{p^2}{2m} \qquad \Longleftrightarrow \qquad p = \sqrt{2mK}$$
   - **Comparison shortcuts:**
     - Equal kinetic energies ($K_1 = K_2$): $p \propto \sqrt{m} \implies \frac{p_1}{p_2} = \sqrt{\frac{m_1}{m_2}}$ (heavier body has *more* momentum!).
     - Equal momenta ($p_1 = p_2$): $K \propto \frac{1}{m} \implies \frac{K_1}{K_2} = \frac{m_2}{m_1}$ (lighter body has *more* kinetic energy!).
   - **Percentage change:** If $p$ increases by $x\%$, $p' = p(1 + x/100)$ so $K'/K = (1 + x/100)^2$! (Always use exact squares—do NOT just double $x\%$ when $x$ is large!)

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP41B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP41G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP41R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Work as F cos&#x03B8; &#x00B7; s, Variable-Force F-x Area &amp; K-p Relations</text>
  <!-- Left: Angled force -->
  <line x1="36" y1="168" x2="212" y2="168" stroke="#64748B" stroke-width="2"/>
  <rect x="58" y="128" width="48" height="40" rx="4" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.6"/>
  <text x="82" y="152" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">m</text>
  <line x1="106" y1="148" x2="178" y2="96" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arrP41R)"/>
  <text x="166" y="88" font-size="11" font-weight="bold" fill="#DC2626">F</text>
  <line x1="106" y1="148" x2="178" y2="148" stroke="#0F9D58" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arrP41G)"/>
  <text x="164" y="140" font-size="10" font-weight="bold" fill="#0F9D58">F cos&#x03B8;</text>
  <path d="M 134 148 A 28 28 0 0 0 128 132" fill="none" stroke="#B8860B" stroke-width="1.5"/>
  <text x="140" y="138" font-size="9.8" fill="#B8860B">&#x03B8;</text>
  <line x1="82" y1="184" x2="188" y2="184" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP41B)"/>
  <text x="135" y="199" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#2563EB">Displacement s</text>
  <text x="126" y="224" text-anchor="middle" font-size="10" fill="#64748B">W = Fs cos&#x03B8; (0 if &#x03B8;=90&#x00B0;)</text>
  <!-- Divider 1 -->
  <line x1="230" y1="46" x2="230" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Signed F-x area -->
  <line x1="254" y1="138" x2="430" y2="138" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP41B)"/>
  <line x1="262" y1="196" x2="262" y2="58" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP41B)"/>
  <polygon points="262,138 292,80 338,80 358,138" fill="#0F9D58" fill-opacity="0.20" stroke="#0F9D58" stroke-width="2"/>
  <polygon points="358,138 384,180 412,138" fill="#DC2626" fill-opacity="0.20" stroke="#DC2626" stroke-width="2"/>
  <text x="312" y="114" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#0F9D58">+Area</text>
  <text x="385" y="160" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#DC2626">-Area</text>
  <text x="432" y="142" font-size="10" fill="currentColor">x</text>
  <text x="252" y="60" font-size="10" fill="currentColor">F</text>
  <text x="342" y="212" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">W = &#x222B; F dx = (+A) - (|&#x2212;A|)</text>
  <text x="342" y="229" text-anchor="middle" font-size="9.5" fill="#64748B">Signed Area under F-x</text>
  <!-- Divider 2 -->
  <line x1="448" y1="46" x2="448" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: K and p box -->
  <rect x="466" y="62" width="152" height="150" rx="8" fill="#B8860B" fill-opacity="0.06" stroke="#B8860B" stroke-width="1.4"/>
  <text x="542" y="88" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">K &#x2194; p Bridge</text>
  <text x="542" y="114" text-anchor="middle" font-size="11.2" font-weight="bold" fill="#2563EB">K = p&#x00B2; / (2m)</text>
  <text x="542" y="136" text-anchor="middle" font-size="10.4" fill="currentColor">Same p &#x21D2; K &#x221D; 1/m</text>
  <text x="542" y="154" text-anchor="middle" font-size="9.5" fill="#64748B">(Lighter has MORE KE)</text>
  <line x1="482" y1="168" x2="602" y2="168" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="542" y="186" text-anchor="middle" font-size="10.4" fill="currentColor">Same K &#x21D2; p &#x221D; &#x221A;m</text>
  <text x="542" y="203" text-anchor="middle" font-size="9.5" fill="#64748B">(Heavier has MORE p)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Constant-force work:** $W = \vec{F}\cdot\vec{s} = Fs\cos\theta$
- **Variable-force work:** $W = \int_{r_1}^{r_2} \vec{F}\cdot d\vec{r}$ (area under $F$-$x$ curve)
- **Work done by spring:** $W_s = -\frac{1}{2}k(x_2^2 - x_1^2)$ (measured from natural length $x = 0$)
- **Work against friction (constant $f_k$):** $W_{\text{against } f} = f_k \cdot d$ (depends on actual *path length* $d$!)
- **Kinetic energy:** $K = \frac{1}{2}mv^2 = \frac{p^2}{2m}$ (always $\ge 0$)

#### Common Mistakes & Traps
1. **Confusing "work done BY friction" with "work done AGAINST friction":** By friction $= -f_k d$ (negative); against friction $= +f_k d$ (positive)! Read the wording twice!
2. **Writing $W = F_0 s$ when $F$ varies with $x$:** Always integrate $\int F(x)\,dx$ or compute exact area under $F$-$x$.
3. **Subtracting areas improperly:** Region *below* the $x$-axis gives **negative** work.
4. **Assuming "doubling $p$ doubles $K$":** Since $K \propto p^2$, doubling $p$ makes $K$ **four times** larger (a $300\%$ increase, not $100\%$)!
5. **Forgetting $d\vec{r}$ component matching:** When $\vec{F} = (F_x\hat{i} + F_y\hat{j})$, integrate $F_x\,dx$ and $F_y\,dy$ separately!

#### JEE Main Speed Shortcuts
- **For $\Delta K$ from $p_i \to p_f$:** $\Delta K = \frac{p_f^2 - p_i^2}{2m}$ avoids finding $v$ altogether!
- **For $p$ raised by $50\%$:** $1.5^2 = 2.25 \implies +125\%$ KE!
- **For $K$ raised to $nK$:** $p$ becomes $\sqrt{n}\,p \implies (\sqrt{n} - 1)\times 100\%$ change!
- **For linear $F(x) = a + bx$:** Area is a trapezium: $W = \frac{F(x_1) + F(x_2)}{2}(x_2 - x_1)$!

---

### Solved Examples (Topic 4.1)

#### Example 1 (Class 10 Foundation — Work Using Dot Product)
A constant force $\vec{F} = (3\hat{i} + 4\hat{j} - 2\hat{k})\text{ N}$ displaces a particle from $\vec{r}_1 = (\hat{i} + 2\hat{j} + \hat{k})\text{ m}$ to $\vec{r}_2 = (5\hat{i} + \hat{j} + 4\hat{k})\text{ m}$. Find the work done.
- **Solution:**
  1. Displacement: $\vec{s} = \vec{r}_2 - \vec{r}_1 = (5-1)\hat{i} + (1-2)\hat{j} + (4-1)\hat{k} = (4\hat{i} - \hat{j} + 3\hat{k})\text{ m}$.
  2. Dot product: $W = \vec{F}\cdot\vec{s} = (3)(4) + (4)(-1) + (-2)(3) = 12 - 4 - 6 = 2\text{ J}$.

#### Example 2 (Intermediate — Variable Force Integration)
A force $F(x) = (4x^3 - 6x + 5)\text{ N}$ acts along the $x$-axis. Find the work done as a body moves from $x = 1\text{ m}$ to $x = 2\text{ m}$.
- **Solution:**
  $$W = \int_1^2 (4x^3 - 6x + 5)\,dx = \bigl[x^4 - 3x^2 + 5x\bigr]_1^2$$
  $$= (16 - 12 + 10) - (1 - 3 + 5) = 14 - 3 = 11\text{ J}$$

#### Example 3 (Intermediate — Kinetic Energy Percentage Change)
If the linear momentum of a body increases by $20\%$, find the percentage increase in its kinetic energy.
- **Solution:**
  1. New momentum $p' = 1.2p$.
  2. New kinetic energy $K' = \frac{(1.2p)^2}{2m} = 1.44K$.
  3. Percentage increase $= \frac{1.44K - K}{K} \times 100\% = 44\%$.

#### Example 4 (JEE Level — Work Done by Friction on a Rough Incline)
A $2\text{ kg}$ block is pushed $5\text{ m}$ up a rough $30^\circ$ incline ($\mu_k = \frac{1}{2\sqrt{3}}$, $g = 10\text{ m/s}^2$). Find the work done *by* gravity and *by* kinetic friction.
- **Solution:**
  1. Gravity work (height rise $h = 5\sin 30^\circ = 2.5\text{ m}$): $W_g = -mgh = -2(10)(2.5) = -50\text{ J}$.
  2. Friction: $f_k = \mu_k mg\cos 30^\circ = \frac{1}{2\sqrt{3}}(20)\left(\frac{\sqrt{3}}{2}\right) = 5\text{ N}$.
  3. Work by friction: $W_f = -f_k s = -5 \times 5 = -25\text{ J}$.

#### Example 5 (JEE Main Level — Work Done Along a Specific Path)
A force $\vec{F} = (2x\hat{i} + 3y^2\hat{j})\text{ N}$ moves a particle from $(0, 0)$ to $(2\text{ m}, 2\text{ m})$. Find the work done.
- **Solution:**
  $$W = \int_0^2 2x\,dx + \int_0^2 3y^2\,dy = \bigl[x^2\bigr]_0^2 + \bigl[y^3\bigr]_0^2 = 4 + 8 = 12\text{ J}$$

---

### Try These (Topic 4.1)

1. **[Conceptual]** A satellite moves in a circular orbit around Earth under gravitational attraction. In one complete revolution, the work done by gravity on the satellite is:
a) Positive and large
b) Negative
c) Zero
d) Equal to its kinetic energy

2. **[Conceptual]** If the kinetic energy of a body is doubled while its mass stays constant, its linear momentum becomes:
a) Half
b) $\sqrt{2}$ times
c) $2$ times
d) $4$ times

3. **[Conceptual]** A light body ($m$) and a heavy body ($M > m$) have the **same linear momentum**. Which one has larger kinetic energy?
a) The heavy body
b) The light body
c) Both have equal kinetic energy
d) Depends on the direction of motion

4. **[Conceptual]** A force $\vec{F} = (4\hat{i} + 3\hat{j})\text{ N}$ produces displacement $\vec{s} = (3\hat{i} - 4\hat{j})\text{ m}$. The work done is:
a) $24\text{ J}$
b) $25\text{ J}$
c) $0\text{ J}$
d) $-12\text{ J}$

5. **[Conceptual]** A spring of force constant $400\text{ N/m}$ is stretched from natural length by $5\text{ cm}$. The work done **by the spring** during this stretch is:
a) $+0.5\text{ J}$
b) $-0.5\text{ J}$
c) $+1.0\text{ J}$
d) $-1.0\text{ J}$

6. **[Conceptual]** A $2\text{ kg}$ body moves along the $x$-axis under force $F(x) = 6x\text{ N}$. The work done from $x = 1\text{ m}$ to $x = 3\text{ m}$ is:
a) $12\text{ J}$
b) $18\text{ J}$
c) $24\text{ J}$
d) $30\text{ J}$

7. **[Conceptual]** A force of $10\text{ N}$ pushes a block $6\text{ m}$ along a floor at an angle of $60^\circ$ below the horizontal. The work done by this force is:
a) $30\text{ J}$
b) $30\sqrt{3}\text{ J}$
c) $60\text{ J}$
d) $-30\text{ J}$

8. **[Conceptual]** A ball of kinetic energy $E$ is thrown at $45^\circ$ to the horizontal. Ignoring air drag, its kinetic energy at the highest point is:
a) $0$
b) $\frac{E}{4}$
c) $\frac{E}{2}$
d) $E$

9. **[Conceptual]** A $1\text{ kg}$ particle has kinetic energy $8\text{ J}$. Its linear momentum magnitude is:
a) $2\text{ kg}\cdot\text{m/s}$
b) $4\text{ kg}\cdot\text{m/s}$
c) $8\text{ kg}\cdot\text{m/s}$
d) $16\text{ kg}\cdot\text{m/s}$

10. **[Conceptual]** The area enclosed by a force–displacement ($F$-$x$) graph lying **below** the $x$-axis represents:
a) Positive work done
b) Negative work done
c) Instantaneous power
d) Momentum change

11. **[JEE Main 2025 Apr]** A block of mass $25\text{ kg}$ is pulled along a horizontal surface with constant velocity by a force at an angle $45^\circ$ above the horizontal. The friction coefficient between the block and the surface is $0.25$ ($g = 9.8\text{ m/s}^2$). The work done by the pulling force over a displacement of $5\text{ m}$ is:
a) $970\text{ J}$
b) $735\text{ J}$
c) $245\text{ J}$
d) $490\text{ J}$

12. **[JEE Main 2024 Apr — 09 Apr Shift 2]** A force $(3x^2 + 2x - 5)\text{ N}$ displaces a body from $x = 2\text{ m}$ to $x = 4\text{ m}$. Work done by this force is:
a) $50\text{ J}$
b) $54\text{ J}$
c) $58\text{ J}$
d) $62\text{ J}$

13. **[JEE Main 2024 Jan — 29 Jan Shift 1]** A block of mass $100\text{ kg}$ slides over a distance of $10\text{ m}$ on a horizontal surface. If the coefficient of friction between the surfaces is $0.4$ ($g = 10\text{ m/s}^2$), then the work done against friction (in J) is:
a) $4200$
b) $3900$
c) $4000$
d) $4500$

14. **[JEE Main 2023 Apr — 11 Apr Shift 1]** A force $\vec{F} = (2 + 3x)\hat{i}\text{ N}$ acts on a particle in the $x$-direction where $x$ is in metres. The work done by this force during a displacement from $x = 0$ to $x = 4\text{ m}$ is:
a) $24\text{ J}$
b) $28\text{ J}$
c) $32\text{ J}$
d) $40\text{ J}$

15. **[JEE Main 2021 Jul — 22 July 2021 Shift 1]** A porter lifts a heavy suitcase of mass $80\text{ kg}$ and at the destination lowers it down by a distance of $80\text{ cm}$ with a constant velocity. Calculate the work done by the porter in lowering the suitcase (take $g = 9.8\text{ m/s}^2$):
a) $-62720.0\text{ J}$
b) $-627.2\text{ J}$
c) $+627.2\text{ J}$
d) $784.0\text{ J}$

### Answer Key (Topic 4.1)
1. c
2. b
3. b
4. c
5. b
6. c
7. a
8. c
9. b
10. b
11. c
12. c
13. c
14. c
15. b

### Step-by-Step Solutions (Topic 4.1)
1. **c:** Gravitational force is radial (perpendicular to the tangential velocity), so $\theta = 90^\circ$ and $W = 0$.
2. **b:** $p = \sqrt{2mK} \implies$ doubling $K$ multiplies $p$ by $\sqrt{2}$.
3. **b:** $K = \frac{p^2}{2m}$; for equal $p$, smaller mass $m$ gives larger $K$.
4. **c:** $W = (4)(3) + (3)(-4) = 12 - 12 = 0\text{ J}$.
5. **b:** Spring pulls *opposite* to stretching: $W_s = -\frac{1}{2}(400)(0.05)^2 = -200(0.0025) = -0.5\text{ J}$.
6. **c:** $W = \int_1^3 6x\,dx = [3x^2]_1^3 = 27 - 3 = 24\text{ J}$.
7. **a:** Horizontal component does work: $W = 10(6)\cos 60^\circ = 60(0.5) = 30\text{ J}$.
8. **c:** At the top, speed is $u\cos 45^\circ = \frac{u}{\sqrt{2}}$, so $K = \frac{1}{2}m\left(\frac{u}{\sqrt{2}}\right)^2 = \frac{E}{2}$.
9. **b:** $p = \sqrt{2mK} = \sqrt{2(1)(8)} = \sqrt{16} = 4\text{ kg}\cdot\text{m/s}$.
10. **b:** $F < 0$ for $\Delta x > 0$ makes the signed area (and work) negative.
11. **c:** Constant velocity $\implies F\cos 45^\circ = \mu(mg - F\sin 45^\circ)$. Setting $F_x = F\cos 45^\circ = F\sin 45^\circ$: $F_x = 0.25(25 \times 9.8 - F_x) \implies 1.25 F_x = 61.25 \implies F_x = 49\text{ N}$. Work $= F_x \cdot d = 49 \times 5 = 245\text{ J}$.
12. **c:** $W = \int_2^4 (3x^2 + 2x - 5)\,dx = [x^3 + x^2 - 5x]_2^4 = (64 + 16 - 20) - (8 + 4 - 10) = 60 - 2 = 58\text{ J}$.
13. **c:** $f_k = \mu mg = 0.4 \times 100 \times 10 = 400\text{ N}$. Work against friction $= f_k \cdot s = 400 \times 10 = 4000\text{ J}$.
14. **c:** $W = \int_0^4 (2 + 3x)\,dx = \left[2x + \frac{3}{2}x^2\right]_0^4 = 8 + 24 = 32\text{ J}$.
15. **b:** Constant velocity $\implies \Delta K = 0$, so porter's upward force is $mg$ opposite to downward displacement $0.8\text{ m}$: $W_{\text{porter}} = -mgh = -80 \times 9.8 \times 0.8 = -627.2\text{ J}$.

---

## Topic 4.2: Work–Energy Theorem & Power

### Full Detailed Explanation

#### Everyday Intuition
Suppose you kick a football from rest across rough grass until it hits a wall: three forces acted on it—your foot, gravity, and friction. Adding up the exact work done by *every single force* gives one breathtaking shortcut: **total work equals final kinetic energy minus initial kinetic energy**! And if you climb a staircase slowly in $60\text{ s}$ vs sprinting up in $10\text{ s}$, you do the *exact same work* ($mgh$), yet sprinting requires **$6$ times the power**—because power measures *how fast* work gets done!

#### Step-by-Step Concept Mechanism
1. **Work–Energy Theorem (Universal — Works for ALL Forces!):**
   - Valid for constant, variable, conservative, AND non-conservative (friction, air drag) forces alike:
     $$W_{\text{all forces}} = W_{\text{cons}} + W_{\text{non-cons}} + W_{\text{ext}} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$$
   - *Why JEE toppers love it:* It skips time $t$ and acceleration $a$ completely—even along bumpy, curved tracks!
2. **Average Power ($P_{\text{avg}}$) & Instantaneous Power ($P$):**
   - **Average power** over interval $\Delta t$:
     $$P_{\text{avg}} = \frac{W}{\Delta t} = \frac{\Delta E}{\Delta t}$$
   - **Instantaneous power** at time $t$:
     $$P = \frac{dW}{dt} = \vec{F}\cdot\vec{v} = Fv\cos\theta$$
   - SI unit: **watt** ($\text{W} = \text{J/s}$); practical unit: **horsepower** ($1\text{ hp} = 746\text{ W}$).
   - **Water pump formula:** Lifting mass $m$ to height $h$ and ejecting at speed $v$ in time $t$:
     $$P = \frac{mgh + \frac{1}{2}mv^2}{t}$$
   - **Efficiency ($\eta$):** $\eta = \frac{P_{\text{out}}}{P_{\text{in}}} \times 100\%$.
3. **Motion Under a Constant Power Source ($P = \text{const}$, Starting from Rest):**
   - Derive it in 4 effortless lines (tested almost every year in JEE Main!):
     1. $P = Fv = mv\frac{dv}{dt} \implies \int_0^v v\,dv = \int_0^t \frac{P}{m}\,dt \implies \frac{v^2}{2} = \frac{Pt}{m} \implies v = \sqrt{\frac{2P}{m}}\,t^{1/2}$ ($v \propto t^{1/2}$!).
     2. Integrate again: $x = \int_0^t v\,dt = \sqrt{\frac{2P}{m}}\cdot\frac{2}{3}t^{3/2} = \sqrt{\frac{8P}{9m}}\,t^{3/2}$ (**$x \propto t^{3/2}$**!).
     3. Acceleration: $a = \frac{dv}{dt} \propto t^{-1/2}$ (decreases with time!).
     4. Force: $F = \frac{P}{v} \propto t^{-1/2}$.
4. **Conveyor Belt / Variable-Mass Power:**
   - Dropping sand vertically at rate $\frac{dm}{dt}$ onto a belt moving at constant speed $v$:
     - Horizontal force needed to accelerate the new sand from $0$ to $v$: $F = v\frac{dm}{dt}$.
     - Power delivered by motor: $P = Fv = v^2\frac{dm}{dt}$. *(Notice half goes to sand's KE $\frac{1}{2}v^2\frac{dm}{dt}$, and half is lost to friction heat as the sand slips up to speed $v$!)*

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP42B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP42G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP42R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Work-Energy Theorem &amp; Constant-Power Motion Curves</text>
  <!-- Left: WET flow -->
  <rect x="30" y="60" width="84" height="44" rx="6" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.6"/>
  <text x="72" y="79" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#2563EB">K_initial</text>
  <text x="72" y="95" text-anchor="middle" font-size="9.5" fill="currentColor">&#x00BD; m u&#x00B2;</text>
  <line x1="114" y1="82" x2="152" y2="82" stroke="#B8860B" stroke-width="2.2" marker-end="url(#arrP42B)"/>
  <rect x="156" y="54" width="90" height="56" rx="6" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.6"/>
  <text x="201" y="77" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">+ W_net</text>
  <text x="201" y="95" text-anchor="middle" font-size="8.8" fill="currentColor">(ALL forces!)</text>
  <line x1="134" y1="112" x2="134" y2="146" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP42G)"/>
  <rect x="66" y="150" width="136" height="44" rx="6" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="134" y="169" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#0F9D58">K_final = &#x00BD; m v&#x00B2;</text>
  <text x="134" y="185" text-anchor="middle" font-size="9.2" fill="currentColor">W_g + W_s + W_f + W_ext = &#x0394;K</text>
  <text x="134" y="218" text-anchor="middle" font-size="9.8" fill="#64748B">Works even with friction &amp; curves</text>
  <!-- Divider -->
  <line x1="274" y1="46" x2="274" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Constant Power graphs -->
  <line x1="308" y1="194" x2="594" y2="194" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP42B)"/>
  <line x1="308" y1="194" x2="308" y2="58" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP42B)"/>
  <!-- x ~ t^(3/2) curve (concave up) -->
  <path d="M 308 194 Q 440 176 566 66" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <text x="530" y="72" font-size="10.2" font-weight="bold" fill="#2563EB">x &#x221D; t&#x00B3;/&#x00B2;</text>
  <!-- v ~ t^(1/2) curve (concave down) -->
  <path d="M 308 194 Q 372 114 566 104" fill="none" stroke="#0F9D58" stroke-width="2.4"/>
  <text x="530" y="122" font-size="10.2" font-weight="bold" fill="#0F9D58">v &#x221D; t&#x00BD;</text>
  <!-- a ~ t^(-1/2) curve (falling) -->
  <path d="M 332 76 Q 370 156 566 178" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5,3"/>
  <text x="526" y="168" font-size="10" font-weight="bold" fill="#DC2626">a, F &#x221D; t&#x207B;&#x00BD;</text>
  <text x="598" y="198" font-size="10.5" fill="currentColor">t</text>
  <text x="454" y="218" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Constant Power P (from rest)</text>
  <text x="454" y="232" text-anchor="middle" font-size="9.4" fill="#64748B">x = &#x221A;(8P / 9m) &#x00B7; t&#x00B3;/&#x00B2;  |  v = &#x221A;(2Pt / m)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Work–Energy Theorem:** $W_{\text{net}} = K_f - K_i = \frac{1}{2}m(v_f^2 - v_i^2)$
- **Average power:** $P_{\text{avg}} = \frac{W_{\text{total}}}{\Delta t}$
- **Instantaneous power:** $P = \vec{F}\cdot\vec{v} = Fv\cos\theta$
- **Constant power from rest:** $v = \sqrt{\frac{2Pt}{m}}$, $x = \sqrt{\frac{8P}{9m}}\,t^{3/2}$, $a \propto t^{-1/2}$
- **Constant-speed conveyor belt:** $P = v^2\frac{dm}{dt}$
- **Elevator at constant speed $v$:** $P = (mg + f)v$ (going up)

#### Common Mistakes & Traps
1. **Confusing average power with instantaneous power:** For constant force starting from rest, $\vec{v}_{\text{avg}} = \frac{1}{2}\vec{v}_f$, so $P_{\text{avg}} = \frac{1}{2}P_{\text{inst}}(t_f)$ — ratio is **$1 : 2$**, NOT $1 : 1$!
2. **Writing $x \propto t^2$ under constant power:** Constant *acceleration* gives $x \propto t^2$; constant *power* gives **$x \propto t^{3/2}$**!
3. **Forgetting friction/drag in elevator power:** Always add resistive friction $f$ to weight $mg$ when moving *upward* at uniform speed!
4. **Assuming belt power is $\frac{1}{2}v^2\frac{dm}{dt}$:** Half is kinetic energy of sand, the other half heats the belt via slipping friction, so motor power MUST be the full **$v^2\frac{dm}{dt}$**!
5. **Omitting sign of $\vec{F}\cdot\vec{v}$:** If force opposes velocity, instantaneous power is negative (energy being removed from the body).

#### JEE Main Speed Shortcuts
- **For constant force from rest:** $P(t) = \frac{F^2}{m}t$ (linear in $t$!), and $\frac{P_{\text{avg}}}{P_{\text{inst}}} = \frac{1}{2}$!
- **For $\vec{F}(t)$ on mass $m$ from rest:** Integrate $\vec{F}/m$ to get $\vec{v}(t)$, then take dot product $\vec{F}\cdot\vec{v}$.
- **Water pump rating:** Mechanical power delivered to a horizontal jet of density $\rho$, area $A$, and speed $v$ is $P = \frac{1}{2}\rho A v^3$.

---

### Solved Examples (Topic 4.2)

#### Example 1 (Class 10 Foundation — Stopping Distance by Work–Energy Theorem)
A $2\text{ kg}$ block moving at $10\text{ m/s}$ slides onto a rough horizontal floor ($\mu_k = 0.25$, $g = 10\text{ m/s}^2$). Use the work–energy theorem to find how far it slides before stopping.
- **Solution:**
  1. Kinetic friction: $f_k = 0.25 \times 2 \times 10 = 5\text{ N}$.
  2. $W_f = K_f - K_i \implies -5s = 0 - \frac{1}{2}(2)(10^2) = -100 \implies s = 20\text{ m}$.

#### Example 2 (Intermediate — Instantaneous Power of a Car Climbing a Hill)
A $1000\text{ kg}$ car climbs a $30^\circ$ incline at a steady speed of $15\text{ m/s}$ against a total resistive drag of $1000\text{ N}$ ($g = 10\text{ m/s}^2$). Find the engine power output.
- **Solution:**
  1. Force needed along slope: $F = mg\sin 30^\circ + f = 1000(10)(0.5) + 1000 = 6000\text{ N}$.
  2. Power: $P = Fv = 6000 \times 15 = 90000\text{ W} = 90\text{ kW}$.

#### Example 3 (Intermediate — Ratio of Energies to Accelerate)
A car accelerates uniformly from rest to speed $v$, spending energy $E$. How much additional energy is needed to accelerate it from $v$ to $3v$?
- **Solution:**
  1. $E = \frac{1}{2}mv^2$.
  2. Additional energy: $\Delta K = \frac{1}{2}m\bigl[(3v)^2 - v^2\bigr] = \frac{1}{2}m(8v^2) = 8E$.

#### Example 4 (JEE Level — Constant Power Displacement Ratio)
A machine delivers constant power $P$ to a body starting from rest. Find the ratio of the distance covered during the $1\text{st}$ second to the distance covered during the next $3$ seconds (from $t = 1\text{ s}$ to $t = 4\text{ s}$).
- **Solution:**
  1. Under constant power, $x(t) = c\,t^{3/2}$.
  2. $x(1) = c(1)^{3/2} = c$; $x(4) = c(4)^{3/2} = 8c$.
  3. Distance in $t = 1\text{ s}$ to $4\text{ s}$ is $8c - c = 7c$. Ratio $= 1 : 7$.

#### Example 5 (JEE Main Level — Work–Energy Theorem With Air Drag)
A $0.5\text{ kg}$ ball is thrown vertically upward at $20\text{ m/s}$ and reaches a maximum height of $16\text{ m}$ ($g = 10\text{ m/s}^2$). Find the work done by air resistance during ascent.
- **Solution:**
  1. $W_g + W_{\text{air}} = K_f - K_i$.
  2. $-mgh + W_{\text{air}} = 0 - \frac{1}{2}mu^2 \implies -(0.5)(10)(16) + W_{\text{air}} = -\frac{1}{2}(0.5)(400)$.
  3. $-80 + W_{\text{air}} = -100 \implies W_{\text{air}} = -20\text{ J}$.

---

### Try These (Topic 4.2)

1. **[Conceptual]** The work–energy theorem ($W_{\text{net}} = \Delta K$) is valid for:
a) Conservative forces only
b) Constant forces only
c) Frictionless surfaces only
d) All forces (conservative, non-conservative, constant, or variable)

2. **[Conceptual]** A constant force $F$ accelerates a body from rest for time $t$. The ratio of average power over $[0, t]$ to instantaneous power at $t$ is:
a) $1 : 1$
b) $1 : 2$
c) $2 : 1$
d) $1 : 4$

3. **[Conceptual]** A body initially at rest is pushed by a machine supplying constant power $P$. Its velocity varies with time as:
a) $v \propto t$
b) $v \propto t^{1/2}$
c) $v \propto t^{3/2}$
d) $v \propto t^2$

4. **[Conceptual]** One kilowatt-hour ($\text{kWh}$) is equal to:
a) $3.6 \times 10^3\text{ J}$
b) $3.6 \times 10^5\text{ J}$
c) $3.6 \times 10^6\text{ J}$
d) $1000\text{ J}$

5. **[Conceptual]** A force $\vec{F} = (3\hat{i} + 4\hat{j})\text{ N}$ acts on a particle whose instantaneous velocity is $\vec{v} = (2\hat{i} - 3\hat{j})\text{ m/s}$. The instantaneous power delivered by $\vec{F}$ is:
a) $+18\text{ W}$
b) $-6\text{ W}$
c) $+6\text{ W}$
d) $0\text{ W}$

6. **[Conceptual]** Gravel falls vertically onto a horizontal conveyor belt at a constant rate of $2\text{ kg/s}$. To keep the belt moving at a steady $3\text{ m/s}$, the extra power required from the motor is:
a) $6\text{ W}$
b) $9\text{ W}$
c) $18\text{ W}$
d) $36\text{ W}$

7. **[Conceptual]** A pump lifts $200\text{ kg}$ of water per minute to a height of $15\text{ m}$ ($g = 10\text{ m/s}^2$). Its minimum power output is:
a) $300\text{ W}$
b) $500\text{ W}$
c) $1000\text{ W}$
d) $3000\text{ W}$

8. **[Conceptual]** A $2\text{ kg}$ block moving at $6\text{ m/s}$ is stopped by friction in $3\text{ m}$. The magnitude of the friction force is:
a) $6\text{ N}$
b) $12\text{ N}$
c) $18\text{ N}$
d) $24\text{ N}$

9. **[Conceptual]** Under constant power $P$ starting from rest, the acceleration $a$ of a body varies with time $t$ as:
a) $a = \text{const}$
b) $a \propto t^{1/2}$
c) $a \propto t^{-1/2}$
d) $a \propto t^{-1}$

10. **[Conceptual]** A crane raises a $100\text{ kg}$ crate by $10\text{ m}$ at constant speed in $20\text{ s}$. If the crane motor is $50\%$ efficient ($g = 10\text{ m/s}^2$), the electrical power input is:
a) $250\text{ W}$
b) $500\text{ W}$
c) $1000\text{ W}$
d) $2000\text{ W}$

11. **[JEE Main 2025 Apr]** An object of mass $1000\text{ g}$ experiences a time-dependent force $\vec{F} = (2t\hat{i} + 3t^2\hat{j})\text{ N}$ (starting from rest at $t = 0$). The power generated by the force at time $t$ is:
a) $(2t^2 + 3t^3)\text{ W}$
b) $(2t^2 + 18t^3)\text{ W}$
c) $(3t^3 + 5t^5)\text{ W}$
d) $(2t^3 + 3t^5)\text{ W}$

12. **[JEE Main 2025 Jan]** A body of mass $4\text{ kg}$ is placed on a plane at point $P(3, 4)\text{ m}$. Starting from rest under the action of force $\vec{F} = (2\hat{i} + 3\hat{j})\text{ N}$, it moves to point $Q(6, 10)\text{ m}$ in $4\text{ s}$. The average power and instantaneous power at the end of $4\text{ s}$ are in the ratio of:
a) $13 : 6$
b) $4 : 3$
c) $1 : 2$
d) $6 : 13$

13. **[JEE Main 2025 Jan]** A sand dropper drops sand of mass $m(t)$ on a conveyor belt at a rate proportional to the square root of speed $v$ of the belt, i.e., $\frac{dm}{dt} \propto \sqrt{v}$. If $P$ is the power delivered to run the belt at constant speed $v$, then which relationship is true?
a) $P \propto \sqrt{v}$
b) $P \propto v$
c) $P^2 \propto v^5$
d) $P^2 \propto v^3$

14. **[JEE Main 2024 Apr — 05 Apr Shift 2]** A body is moving unidirectionally from rest under the influence of a constant power source. Its displacement in time $t$ is proportional to:
a) $t$
b) $t^{3/2}$
c) $t^2$
d) $t^{2/3}$

15. **[JEE Main 2023 Apr — 10 Apr Shift 2]** If the maximum load carried by an elevator is $1400\text{ kg}$ ($600\text{ kg}$ passengers + $800\text{ kg}$ elevator), moving up with uniform speed $3\text{ m/s}$, and the frictional force acting on it is $2000\text{ N}$, then the maximum power used by the motor is ($g = 10\text{ m/s}^2$):
a) $42\text{ kW}$
b) $48\text{ kW}$
c) $54\text{ kW}$
d) $36\text{ kW}$

### Answer Key (Topic 4.2)
1. d
2. b
3. b
4. c
5. b
6. c
7. b
8. b
9. c
10. c
11. d
12. d
13. c
14. b
15. b

### Step-by-Step Solutions (Topic 4.2)
1. **d:** The work–energy theorem follows directly from Newton's 2nd law and applies to *all* forces regardless of nature.
2. **b:** $P_{\text{avg}} = \frac{\frac{1}{2}mv^2}{t} = \frac{1}{2}mat = \frac{1}{2}Fv = \frac{1}{2}P_{\text{inst}}$, ratio $1 : 2$.
3. **b:** $\frac{1}{2}mv^2 = Pt \implies v \propto t^{1/2}$.
4. **c:** $1\text{ kWh} = 1000\text{ J/s} \times 3600\text{ s} = 3.6 \times 10^6\text{ J}$.
5. **b:** $P = \vec{F}\cdot\vec{v} = (3)(2) + (4)(-3) = 6 - 12 = -6\text{ W}$.
6. **c:** $P = v^2\frac{dm}{dt} = 3^2 \times 2 = 18\text{ W}$.
7. **b:** $P = \frac{mgh}{t} = \frac{200 \times 10 \times 15}{60} = 500\text{ W}$.
8. **b:** $-fs = 0 - \frac{1}{2}(2)(6^2) = -36 \implies f = \frac{36}{3} = 12\text{ N}$.
9. **c:** $v \propto t^{1/2} \implies a = \frac{dv}{dt} \propto t^{-1/2}$.
10. **c:** Output power $= \frac{100 \times 10 \times 10}{20} = 500\text{ W}$. Input power $= \frac{500}{0.5} = 1000\text{ W}$.
11. **d:** $m = 1\text{ kg} \implies \vec{a} = 2t\hat{i} + 3t^2\hat{j}$. Integrating: $\vec{v} = t^2\hat{i} + t^3\hat{j}$. Power $P = \vec{F}\cdot\vec{v} = (2t)(t^2) + (3t^2)(t^3) = (2t^3 + 3t^5)\text{ W}$.
12. **d:** Displacement $\vec{s} = (6-3)\hat{i} + (10-4)\hat{j} = 3\hat{i} + 6\hat{j}$. Work $W = (2)(3) + (3)(6) = 24\text{ J}$, so $P_{\text{avg}} = \frac{24}{4} = 6\text{ W}$. Acceleration $\vec{a} = \frac{2\hat{i} + 3\hat{j}}{4}$, so at $t = 4\text{ s}$, $\vec{v} = \vec{a}(4) = 2\hat{i} + 3\hat{j}$. Instantaneous power $P_{\text{inst}} = (2\hat{i} + 3\hat{j})\cdot(2\hat{i} + 3\hat{j}) = 13\text{ W}$. Ratio $= 6 : 13$.
13. **c:** $F = v\frac{dm}{dt} \propto v \cdot v^{1/2} = v^{3/2}$. Power $P = Fv \propto v^{5/2} \implies P^2 \propto v^5$.
14. **b:** $v = \sqrt{\frac{2P}{m}}\,t^{1/2} \implies x = \int_0^t v\,dt \propto t^{3/2}$.
15. **b:** Upward force $F = Mg + f = 1400(10) + 2000 = 16000\text{ N}$. Power $P = Fv = 16000 \times 3 = 48000\text{ W} = 48\text{ kW}$.

---

## Topic 4.3: Conservative & Non-Conservative Forces, Potential Energy & Equilibrium

### Full Detailed Explanation

#### Everyday Intuition
Climb a mountain by a short steep cliff OR a long winding trail: gravity pulls the exact same energy out of you! Return to the bottom, and gravity pays *every single joule* back—because gravity is a **conservative** force. Friction is the opposite: drag a box in a circle back to its start and friction *steals* energy permanently as heat—it is **non-conservative**. Think of **potential energy $U(x)$** as a roller-coaster hill: steep slopes pull you strongly *downhill* ($F = -\frac{dU}{dx}$), valleys trap you safely (**stable equilibrium**), hilltops tip you away at the tiniest nudge (**unstable equilibrium**), and flat plateaus leave you indifferent (**neutral equilibrium**)!

#### Step-by-Step Concept Mechanism
1. **Conservative vs Non-Conservative Forces:**
   - **Conservative force** (e.g., gravity, electrostatic Coulomb force, ideal spring restoring force, central forces $\vec{F} = f(r)\hat{r}$):
     - Work done depends **only on initial and final positions** (independent of path).
     - Work done around ANY closed loop is **zero**: $\oint \vec{F}\cdot d\vec{r} = 0$.
     - Potential energy $U$ **IS defined**.
   - **Non-conservative force** (e.g., friction, air resistance, viscous drag):
     - Work done **depends on the path length**.
     - Work over a closed loop is **non-zero** (usually negative for friction).
     - Potential energy is **NOT defined**.
2. **Definition of Potential Energy ($U$):**
   - Change in potential energy equals the **negative** of work done by the *conservative* internal force:
     $$\Delta U = U_2 - U_1 = -W_{\text{cons}} = -\int_{\vec{r}_1}^{\vec{r}_2} \vec{F}_{\text{cons}}\cdot d\vec{r}$$
   - *Remember:* Only *differences* $\Delta U$ are physically meaningful; we pick any convenient reference ($U = 0$ at ground or at $r = \infty$).
3. **Finding Force From Potential Energy (Negative Gradient):**
   - In 1D: $F(x) = -\frac{dU}{dx}$ (minus the **slope** of the $U$-$x$ graph!).
   - In 3D (partial derivatives — treat the other two variables as constants!):
     $$F_x = -\frac{\partial U}{\partial x}, \qquad F_y = -\frac{\partial U}{\partial y}, \qquad F_z = -\frac{\partial U}{\partial z}$$
4. **Equilibrium Conditions ($\frac{dU}{dx} = 0 \iff F = 0$):**
   - **Stable equilibrium:** $U$ is a local **minimum** ($\frac{d^2 U}{dx^2} > 0$). Displace slightly and force pushes it *back* (ball at bottom of a bowl).
   - **Unstable equilibrium:** $U$ is a local **maximum** ($\frac{d^2 U}{dx^2} < 0$). Displace slightly and force pushes it *further away* (ball on top of a dome).
   - **Neutral equilibrium:** $U$ is **constant** ($\frac{d^2 U}{dx^2} = 0$). Displace slightly and net force stays zero (ball on a flat table).
5. **Reading $U(x)$ Energy Diagrams With Total Energy $E$:**
   - Since $K = E - U(x) \ge 0$, motion is **allowed ONLY where $U(x) \le E$**!
   - Where $U(x) = E$: $K = 0$ (**turning points** — particle momentarily stops and reverses!).
   - Where $U(x)$ is lowest: $K$ and speed $v$ are **maximum**!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP43B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP43R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Potential Energy Curve U(x), Force F = -dU/dx &amp; Equilibrium Types</text>
  <!-- Axes -->
  <line x1="48" y1="196" x2="594" y2="196" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP43B)"/>
  <line x1="48" y1="196" x2="48" y2="48" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrP43B)"/>
  <text x="602" y="200" font-size="11" fill="currentColor">x</text>
  <text x="36" y="54" font-size="11" fill="currentColor">U</text>
  <!-- U(x) curve: dips at x=165 (stable), peaks at x=315 (unstable), flat 450..560 (neutral) -->
  <path d="M 66 64 C 98 182, 134 182, 165 182 C 212 182, 260 66, 315 66 C 365 66, 398 148, 452 148 L 568 148" fill="none" stroke="#2563EB" stroke-width="2.8"/>
  <!-- Total energy line E -->
  <line x1="48" y1="108" x2="584" y2="108" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="580" y="100" text-anchor="end" font-size="10.4" font-weight="bold" fill="#DC2626">Total Energy E = K + U</text>
  <!-- Stable dot -->
  <circle cx="165" cy="182" r="5" fill="#0F9D58"/>
  <text x="165" y="214" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#0F9D58">Stable (U min)</text>
  <text x="165" y="228" text-anchor="middle" font-size="8.8" fill="#64748B">d&#x00B2;U/dx&#x00B2; &gt; 0</text>
  <!-- K double arrow at x=165 -->
  <line x1="165" y1="112" x2="165" y2="176" stroke="#0F9D58" stroke-width="2"/>
  <text x="174" y="146" font-size="9.6" font-weight="bold" fill="#0F9D58">K_max</text>
  <!-- Unstable dot -->
  <circle cx="315" cy="66" r="5" fill="#DC2626"/>
  <text x="315" y="54" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#DC2626">Unstable (U max, d&#x00B2;U/dx&#x00B2; &lt; 0)</text>
  <!-- Neutral segment label -->
  <circle cx="510" cy="148" r="5" fill="#B8860B"/>
  <text x="510" y="172" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#B8860B">Neutral (F = 0)</text>
  <text x="510" y="214" text-anchor="middle" font-size="9.2" fill="#64748B">U = const, d&#x00B2;U/dx&#x00B2; = 0</text>
  <!-- Slope arrow -->
  <line x1="226" y1="126" x2="196" y2="126" stroke="#DC2626" stroke-width="2" marker-end="url(#arrP43R)"/>
  <text x="220" y="140" font-size="8.8" fill="#DC2626">F &lt; 0 (slope &gt; 0)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Potential energy change:** $\Delta U = -W_{\text{cons}} = -\int \vec{F}_{\text{cons}}\cdot d\vec{r}$
- **Force from $U$:** $F_x = -\frac{\partial U}{\partial x}$, $F_y = -\frac{\partial U}{\partial y}$, $F_z = -\frac{\partial U}{\partial z}$
- **Equilibrium:** $\frac{dU}{dx} = 0$; **stable:** $\frac{d^2 U}{dx^2} > 0$; **unstable:** $\frac{d^2 U}{dx^2} < 0$; **neutral:** $\frac{d^2 U}{dx^2} = 0$
- **Allowed motion:** $K = E - U(x) \ge 0 \iff U(x) \le E$

#### Common Mistakes & Traps
1. **Mixing up $W = -\int \vec{F}\cdot d\vec{r}$ with $\Delta U = -\int \vec{F}\cdot d\vec{r}$:** Work *by* the force is $+\int \vec{F}\cdot d\vec{r}$; change in PE $\Delta U$ has the **minus sign**!
2. **Forgetting the minus sign in $F = -\frac{dU}{dx}$:** Force points *downhill* (toward lower $U$), NOT uphill!
3. **Treating $F = 0$ as always stable:** $F = 0$ can also be unstable (peak of $U$) or neutral (flat $U$). Always check $\frac{d^2 U}{dx^2}$!
4. **Assuming "friction is conservative if you go straight":** Friction is non-conservative along *every* path, straight or curved.
5. **Differentiating $y, z$ when computing $\frac{\partial U}{\partial x}$:** Hold $y$ and $z$ strictly constant!

#### JEE Main Speed Shortcuts
- **For molecular potential $U(r) = \frac{A}{r^m} - \frac{B}{r^n}$ ($m > n$):** Setting $\frac{dU}{dr} = 0$ immediately gives $r_{\text{eq}} = \left(\frac{mA}{nB}\right)^{\frac{1}{m-n}}$!
- **For magnitude of force from $U(x)$ graph:** $|F| = |\text{slope}| = \left\lvert\frac{\Delta U}{\Delta x}\right\rvert$ directly on straight segments!

---

### Solved Examples (Topic 4.3)

#### Example 1 (Class 10 Foundation — Equilibrium Points of a 1D Potential)
A particle has potential energy $U(x) = x^2 - 4x + 7\text{ J}$. Find its equilibrium position and state whether it is stable or unstable.
- **Solution:**
  1. $F = -\frac{dU}{dx} = -(2x - 4) = 0 \implies x = 2\text{ m}$.
  2. Second derivative: $\frac{d^2 U}{dx^2} = +2 > 0 \implies$ **stable equilibrium** at $x = 2\text{ m}$ ($U_{\min} = 3\text{ J}$).

#### Example 2 (Intermediate — 3D Force Vector From $U(x, y, z)$)
Given $U = 3x^2 y + 2yz - 4z^2\text{ J}$, find $\vec{F}$ at $(1, 2, -1)\text{ m}$.
- **Solution:**
  1. $F_x = -\frac{\partial U}{\partial x} = -6xy = -6(1)(2) = -12\text{ N}$.
  2. $F_y = -\frac{\partial U}{\partial y} = -(3x^2 + 2z) = -(3 - 2) = -1\text{ N}$.
  3. $F_z = -\frac{\partial U}{\partial z} = -(2y - 8z) = -(4 + 8) = -12\text{ N}$.
  4. So $\vec{F} = (-12\hat{i} - \hat{j} - 12\hat{k})\text{ N}$.

#### Example 3 (Intermediate — Maximum Speed From $U(x)$)
A $2\text{ kg}$ particle moves under $U(x) = 4(x - 1)^2\text{ J}$ with total mechanical energy $E = 18\text{ J}$. Find its maximum speed and turning points.
- **Solution:**
  1. Minimum $U$ occurs at $x = 1\text{ m}$, where $U_{\min} = 0$, so $K_{\max} = 18\text{ J}$.
  2. $\frac{1}{2}(2)v_{\max}^2 = 18 \implies v_{\max} = 3\sqrt{2}\text{ m/s}$.
  3. Turning points ($U = E$): $4(x - 1)^2 = 18 \implies x = 1 \pm \frac{3}{\sqrt{2}}\text{ m}$.

#### Example 4 (JEE Level — Two Equilibrium Points in Cubic Potential)
Find the stable and unstable equilibrium positions for $U(x) = \frac{x^3}{3} - 4x$.
- **Solution:**
  1. $\frac{dU}{dx} = x^2 - 4 = 0 \implies x = +2$ or $x = -2$.
  2. $\frac{d^2 U}{dx^2} = 2x$: at $x = +2$, $+4 > 0$ (**stable**); at $x = -2$, $-4 < 0$ (**unstable**).

#### Example 5 (JEE Main Level — Work Over Closed Loop Check)
Determine whether $\vec{F} = (y\hat{i} + x\hat{j})\text{ N}$ is conservative, and compute the work done from $(0,0)$ to $(1,2)$.
- **Solution:**
  1. Check exact differential: $\frac{\partial F_x}{\partial y} = 1$ and $\frac{\partial F_y}{\partial x} = 1$. Equal! Thus $\vec{F}$ IS **conservative**!
  2. Notice $y\,dx + x\,dy = d(xy)$, so $U = -xy$ and $W = [xy]_{(0,0)}^{(1,2)} = 2\text{ J}$ along *any* path!

---

### Try These (Topic 4.3)

1. **[Conceptual]** Which of the following forces is non-conservative?
a) Gravitational force
b) Electrostatic Coulomb force
c) Elastic spring force
d) Kinetic friction

2. **[Conceptual]** For any conservative force, the work done around a closed loop is always:
a) Positive
b) Negative
c) Zero
d) Equal to $mgh$

3. **[Conceptual]** A ball placed at the top of an inverted smooth bowl sits in:
a) Stable equilibrium
b) Unstable equilibrium
c) Neutral equilibrium
d) Non-equilibrium

4. **[Conceptual]** If $U(x) = 5x^2 - 20x + 8\text{ J}$, the force acting on the particle at $x = 3\text{ m}$ is:
a) $+10\text{ N}$
b) $-10\text{ N}$
c) $+30\text{ N}$
d) $-30\text{ N}$

5. **[Conceptual]** A particle moves in a 1D potential $U(x)$ with total energy $E = 10\text{ J}$. At a region where $U(x) = 14\text{ J}$, the particle:
a) Moves at maximum speed
b) Has kinetic energy $4\text{ J}$
c) Cannot enter this region classically
d) Moves with constant acceleration

6. **[Conceptual]** At a point of **stable** equilibrium on a smooth $U(x)$ curve:
a) $\frac{dU}{dx} = 0$ and $\frac{d^2 U}{dx^2} < 0$
b) $\frac{dU}{dx} = 0$ and $\frac{d^2 U}{dx^2} > 0$
c) $\frac{dU}{dx} > 0$ and $\frac{d^2 U}{dx^2} = 0$
d) $\frac{dU}{dx} = 0$ and $\frac{d^2 U}{dx^2} = 0$

7. **[Conceptual]** If the work done *by* a conservative force is $+30\text{ J}$, the change in potential energy $\Delta U$ of the system is:
a) $+30\text{ J}$
b) $-30\text{ J}$
c) $0\text{ J}$
d) $+60\text{ J}$

8. **[Conceptual]** A particle has $U(r) = \frac{a}{r^2} - \frac{b}{r}$ ($a, b > 0$). Its equilibrium separation $r_0$ is:
a) $\frac{a}{b}$
b) $\frac{2a}{b}$
c) $\frac{b}{2a}$
d) $\sqrt{\frac{a}{b}}$

9. **[Conceptual]** Which statement is TRUE about a central force $\vec{F} = f(r)\hat{r}$?
a) It is always non-conservative
b) It is always conservative
c) It produces zero force everywhere
d) Its potential energy cannot exist

10. **[Conceptual]** A flat horizontal table surface gives a resting marble what kind of gravitational equilibrium?
a) Stable
b) Unstable
c) Neutral
d) Periodic

11. **[JEE Main 2026 Jan — 22 January Shift 2]** Given below are two statements:
Statement I: An object moves from position $\vec{r}_1$ to position $\vec{r}_2$ under a conservative force field $\vec{F}$. The work done by the force is $W = -\int_{\vec{r}_1}^{\vec{r}_2} \vec{F}\cdot d\vec{r}$.
Statement II: Any object moving from one location to another can follow an infinite number of paths. Therefore, the amount of work done by the object changes with the path it follows for a conservative force.
In the light of the above statements, choose the correct answer:
a) Both Statement I and Statement II are false
b) Statement I is false but Statement II is true
c) Statement I is true but Statement II is false
d) Both Statement I and Statement II are true

12. **[JEE Main 2025 Apr]** Which one of the following forces cannot be expressed in terms of potential energy?
a) Coulomb's force
b) Gravitational force
c) Frictional force
d) Restoring force

13. **[JEE Main 2025 Jan]** Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.
Assertion A: In a central force field, the work done is independent of the path chosen.
Reason R: Every force encountered in mechanics does not have an associated potential energy.
Choose the most appropriate answer:
a) A is false but R is true
b) Both A and R are true but R is NOT the correct explanation of A
c) A is true but R is false
d) Both A and R are true and R is the correct explanation of A

14. **[JEE Main 2024 Jan — 29 Jan Shift 1]** The potential energy function (in J) of a particle in a region of space is given as $U = (2x^2 + 3y^3 + 2z)$, where $x, y, z$ are in metres. The magnitude of the $x$-component of force (in N) acting on the particle at point $P(1, 2, 3)\text{ m}$ is:
a) $2$
b) $6$
c) $4$
d) $8$

15. **[JEE Main 2021 Feb — 25 Feb Shift 1]** The potential energy $U$ of a diatomic molecule depends on interatomic distance $r$ as $U = \frac{\alpha}{r^{10}} - \frac{\beta}{r^5}$ ($\alpha, \beta > 0$). The equilibrium distance between the two atoms is $\left(\frac{2\alpha}{\beta}\right)^{a/b}$ (in lowest terms). The value of $a$ is:
a) $1$
b) $2$
c) $3$
d) $5$

### Answer Key (Topic 4.3)
1. d
2. c
3. b
4. b
5. c
6. b
7. b
8. b
9. b
10. c
11. a
12. c
13. b
14. c
15. a

### Step-by-Step Solutions (Topic 4.3)
1. **d:** Friction dissipates mechanical energy as heat and depends on path length.
2. **c:** Path independence implies $\oint \vec{F}_{\text{cons}}\cdot d\vec{r} = 0$.
3. **b:** A small nudge lowers the ball's potential energy and drives it further away—unstable equilibrium.
4. **b:** $F = -\frac{dU}{dx} = -(10x - 20)$. At $x = 3\text{ m}$: $F = -(30 - 20) = -10\text{ N}$.
5. **c:** $K = E - U = 10 - 14 = -4\text{ J} < 0$, which is impossible classically.
6. **b:** Local minimum of $U(x)$ requires first derivative $0$ and second derivative $> 0$.
7. **b:** $\Delta U = -W_{\text{cons}} = -30\text{ J}$.
8. **b:** $\frac{dU}{dr} = -\frac{2a}{r^3} + \frac{b}{r^2} = 0 \implies \frac{2a}{r} = b \implies r_0 = \frac{2a}{b}$.
9. **b:** Every position-dependent central force $\vec{F} = f(r)\hat{r}$ is conservative.
10. **c:** Moving sideways leaves gravitational potential energy unchanged—neutral equilibrium.
11. **a:** Work *by* the force is $W = +\int_{\vec{r}_1}^{\vec{r}_2}\vec{F}\cdot d\vec{r}$ (the minus sign defines $\Delta U$, so Statement I is false). For a conservative force, work is strictly path-independent (so Statement II is also false).
12. **c:** Potential energy is defined *only* for conservative forces, never for non-conservative frictional force.
13. **b:** Central forces are conservative (path-independent work) — A is true. Non-conservative forces like friction lack potential energy — R is true. However, R does not explain *why* central forces are conservative.
14. **c:** $F_x = -\frac{\partial U}{\partial x} = -4x$. At $x = 1\text{ m}$, $|F_x| = |-4(1)| = 4\text{ N}$.
15. **a:** $\frac{dU}{dr} = -\frac{10\alpha}{r^{11}} + \frac{5\beta}{r^6} = 0 \implies r^5 = \frac{2\alpha}{\beta} \implies r = \left(\frac{2\alpha}{\beta}\right)^{1/5}$, so $a = 1$ (and $b = 5$).


---

## Topic 4.4: Spring Potential Energy, Conservation of Mechanical Energy & Motion in a Vertical Circle

### Full Detailed Explanation

#### Everyday Intuition
Pull back a slingshot or compress a car shock absorber: you poured muscle work into its spring coils, and the moment you let go, it snaps all that stored **spring potential energy** ($\frac{1}{2}kx^2$) straight back into kinetic energy! Now ride a roller-coaster loop: there are no motors pulling the car up the loop—only smooth trading between height energy ($mgh$) and speed energy ($\frac{1}{2}mv^2$). Keep total energy $K + U$ fixed, and you can predict the exact speed at *every* twist, drop, and upside-down peak without touching acceleration!

#### Step-by-Step Concept Mechanism
1. **Elastic Potential Energy of an Ideal Spring:**
   - Taking $U_s = 0$ at the natural (unstretched) length ($x = 0$):
     $$U_s = \frac{1}{2}kx^2$$
   - Always $\ge 0$ whether the spring is **stretched** ($+x$) OR **compressed** ($-x$)!
   - **Maximum compression shortcut:** When a block of mass $m$ moving at speed $u$ hits a smooth horizontal spring $k$ squarely:
     $$\frac{1}{2}mu^2 = \frac{1}{2}kx_{\max}^2 \implies x_{\max} = u\sqrt{\frac{m}{k}}$$
   - **Block dropped from height $h$ onto a vertical spring $k$:** Total drop is $h + x_{\max}$, so:
     $$mg(h + x_{\max}) = \frac{1}{2}kx_{\max}^2$$
     *(Do NOT forget the extra $+x_{\max}$ drop while compressing the spring!)*
2. **Conservation of Mechanical Energy:**
   - Whenever **only conservative forces** do work (e.g., gravity + ideal springs, while smooth normal force $N \perp \vec{v}$ and string tension $T \perp \vec{v}$ do zero work!):
     $$K_i + U_i = K_f + U_f = E_{\text{const}}$$
   - **If friction or air drag also acts:**
     $$K_i + U_i + W_{\text{non-cons}} = K_f + U_f$$
     (Remember $W_{\text{friction}}$ is **negative**!)
3. **Hanging Chain Slipping Off a Smooth Table:**
   - Always place $U = 0$ at the table level and locate the **centre of mass** of the hanging segment!
   - If a uniform chain of mass $M$ and length $L$ has length $\ell$ hanging vertically below the table, the hanging part's mass is $\frac{M\ell}{L}$ and its centre of mass sits at depth $-\frac{\ell}{2}$, so:
     $$U = -\frac{M\ell}{L}\,g\,\frac{\ell}{2} = -\frac{Mg\ell^2}{2L}$$
   - Work needed to pull the hanging part slowly back onto the table $= +\frac{Mg\ell^2}{2L}$.
   - Kinetic energy as the *entire* chain leaves the table: $K_f = U_i - U_f = \frac{Mg}{2L}(L^2 - \ell^2)$.
4. **Motion in a Vertical Circle (Energy View — String vs Rigid Rod!):**
   - **String of length $R$** (can pull only, $T \ge 0$; goes slack if $T = 0$!):
     - Height above bottom at angle $\theta$ from *lowest* vertical: $h = R(1 - \cos\theta)$.
     - Energy: $v^2 = v_B^2 - 2gR(1 - \cos\theta)$.
     - Tension: $T = \frac{mv^2}{R} + mg\cos\theta$.
     - **Case A — Oscillates below horizontal ($v_B \le \sqrt{2gR}$):** Stops before $90^\circ$ and swings back like a pendulum.
     - **Case B — Leaves circular path ($\sqrt{2gR} < v_B < \sqrt{5gR}$):** Tension drops to **$0$** in the *upper half* ($90^\circ < \theta < 180^\circ$) where $\cos\phi = -\frac{v^2}{gR}$ (with $\phi$ measured from *upper* vertical: $T + mg\cos\phi = \frac{mv^2}{R} = 0$ gives $v^2 = gR\cos\phi$!), and then flies as a projectile!
     - **Case C — Completes full circle ($v_B \ge \sqrt{5gR}$):** At top $v_T \ge \sqrt{gR}$.
   - **Massless rigid rod / closed tube** (can push too, $v$ only needs to stay $> 0$ at the top!):
     - Minimum bottom speed to just complete the circle: **$v_B = \sqrt{4gR} = 2\sqrt{gR}$** (so $v_T = 0$)!
5. **Sliding Off a Smooth Sphere (Radius $R$, Starting From Rest at Top):**
   - Leaves contact where $N = 0 \implies \cos\alpha = \frac{2}{3}$ (measured from top vertical), i.e., height dropped $= \frac{R}{3}$, height above centre $= \frac{2R}{3}$, speed $v = \sqrt{\frac{2}{3}gR}$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP44B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP44G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP44R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Spring Energy Trade, Chain Slip &amp; Vertical Circle String Slack</text>
  <!-- Left: Spring compression -->
  <line x1="28" y1="156" x2="220" y2="156" stroke="#64748B" stroke-width="2"/>
  <line x1="32" y1="100" x2="32" y2="156" stroke="#64748B" stroke-width="3"/>
  <path d="M 32 132 L 42 120 L 52 144 L 62 120 L 72 144 L 82 120 L 92 144 L 102 132" fill="none" stroke="#B8860B" stroke-width="2"/>
  <rect x="102" y="112" width="38" height="44" rx="3" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.6"/>
  <text x="121" y="138" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">m</text>
  <line x1="186" y1="134" x2="148" y2="134" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP44R)"/>
  <text x="168" y="124" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">u</text>
  <line x1="102" y1="172" x2="150" y2="172" stroke="#0F9D58" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="126" y="186" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#0F9D58">x_max</text>
  <text x="124" y="212" text-anchor="middle" font-size="9.8" font-weight="bold" fill="currentColor">&#x00BD; m u&#x00B2; = &#x00BD; k x_max&#x00B2;</text>
  <text x="124" y="228" text-anchor="middle" font-size="9.2" fill="#64748B">U_s = &#x00BD;kx&#x00B2; (always &#x2265; 0)</text>
  <!-- Divider 1 -->
  <line x1="234" y1="46" x2="234" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Hanging chain -->
  <rect x="260" y="96" width="126" height="10" fill="#64748B" fill-opacity="0.35"/>
  <line x1="266" y1="92" x2="386" y2="92" stroke="#B8860B" stroke-width="4" stroke-linecap="round"/>
  <line x1="386" y1="92" x2="386" y2="168" stroke="#B8860B" stroke-width="4" stroke-linecap="round"/>
  <circle cx="386" cy="130" r="4" fill="#DC2626"/>
  <text x="376" y="133" text-anchor="end" font-size="9.4" font-weight="bold" fill="#DC2626">COM (&#x2113;/2)</text>
  <text x="322" y="82" text-anchor="middle" font-size="9.4" fill="#2563EB">U = 0 level</text>
  <text x="404" y="132" font-size="9.4" font-weight="bold" fill="currentColor">&#x2113;</text>
  <text x="336" y="206" text-anchor="middle" font-size="9.8" font-weight="bold" fill="currentColor">U = -M g &#x2113;&#x00B2; / (2L)</text>
  <text x="336" y="224" text-anchor="middle" font-size="9.2" fill="#64748B">Work to lift = +Mg&#x2113;&#x00B2;/(2L)</text>
  <!-- Divider 2 -->
  <line x1="436" y1="46" x2="436" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Vertical circle slack point -->
  <circle cx="536" cy="124" r="56" fill="none" stroke="#64748B" stroke-width="1.6" stroke-dasharray="5,3"/>
  <line x1="536" y1="62" x2="536" y2="186" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,3"/>
  <circle cx="536" cy="124" r="3" fill="#B8860B"/>
  <!-- Slack point at 60 deg from upper vertical -->
  <line x1="536" y1="124" x2="584" y2="96" stroke="#DC2626" stroke-width="2"/>
  <circle cx="584" cy="96" r="5" fill="#DC2626"/>
  <text x="592" y="92" font-size="8.8" font-weight="bold" fill="#DC2626">T=0</text>
  <text x="556" y="98" font-size="9.2" fill="currentColor">&#x03C6;</text>
  <circle cx="536" cy="180" r="5" fill="#0F9D58"/>
  <text x="536" y="198" text-anchor="middle" font-size="9.4" font-weight="bold" fill="#0F9D58">Bottom: u = &#x221A;[gR(2+3cos&#x03C6;)]</text>
  <text x="536" y="216" text-anchor="middle" font-size="9.2" fill="#2563EB">String: &#x221A;(5gR) | Rod: &#x221A;(4gR)</text>
  <text x="536" y="232" text-anchor="middle" font-size="9" fill="#64748B">Slack if &#x221A;(2gR) &lt; u &lt; &#x221A;(5gR)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Spring potential energy:** $U_s = \frac{1}{2}kx^2$
- **Mechanical energy conservation:** $K_i + U_i = K_f + U_f$ (conservative forces only)
- **Chain hanging length $\ell$ (total $L$, mass $M$):** $U = -\frac{Mg\ell^2}{2L}$
- **Vertical circle (string):** $v_{B,\min} = \sqrt{5gR}$ (full loop); slack at angle $\phi$ from top vertical gives $v^2 = gR\cos\phi$ and $v_B^2 = gR(2 + 3\cos\phi)$
- **Vertical circle (rigid rod/tube):** $v_{B,\min} = \sqrt{4gR}$
- **Smooth sphere slip-off:** $\cos\alpha = \frac{2}{3}$, vertical drop $= \frac{R}{3}$

#### Common Mistakes & Traps
1. **Using $\sqrt{5gR}$ for a massless rigid *rod*:** A rod can push to prevent collapse, so $v_T = 0$ suffices and $v_{B,\min} = \sqrt{4gR}$!
2. **Writing spring energy change as $\frac{1}{2}k(x_2 - x_1)^2$:** WRONG! It is $\frac{1}{2}k(x_2^2 - x_1^2)$!
3. **Forgetting chain centre of mass factor of $\frac{1}{2}$:** A hanging chain of length $\ell$ falls average depth $\frac{\ell}{2}$, NOT $\ell$!
4. **Assuming "zero tension" in a vertical circle means "zero speed":** If $T = 0$ at angle $\phi$ from the upper vertical ($\phi > 0$), $v^2 = gR\cos\phi \neq 0$!
5. **Measuring $\phi$ from horizontal vs vertical:** Always double-check whether $\theta = 30^\circ$ is above the horizontal ($\phi = 60^\circ$ from upper vertical)!

#### JEE Main Speed Shortcuts
- **Slack angle $\phi$ from upper vertical:** $v_B = \sqrt{gR(2 + 3\cos\phi)}$ immediately! (Check: $\phi = 0^\circ \to \sqrt{5gR}$; $\phi = 90^\circ \to \sqrt{2gR}$; $\phi = 60^\circ \to \sqrt{7gR/2}$!)
- **Released from height $S$, where $KE = n \cdot PE$:** Height from ground is $h = \frac{S}{n + 1}$ and speed is $v = \sqrt{\frac{2ngS}{n + 1}}$!

---

### Solved Examples (Topic 4.4)

#### Example 1 (Class 10 Foundation — Block Stopping Against a Horizontal Spring)
A $2\text{ kg}$ block slides on a smooth floor at $5\text{ m/s}$ and strikes a horizontal spring ($k = 200\text{ N/m}$). Find the maximum compression.
- **Solution:**
  $$\frac{1}{2}mv^2 = \frac{1}{2}kx_{\max}^2 \implies x_{\max} = v\sqrt{\frac{m}{k}} = 5\sqrt{\frac{2}{200}} = 5(0.1) = 0.5\text{ m}$$

#### Example 2 (Intermediate — Pulling a Hanging Chain Onto a Table)
A uniform chain of length $2\text{ m}$ and mass $4\text{ kg}$ rests on a smooth table with $1\text{ m}$ hanging vertically over the edge ($g = 10\text{ m/s}^2$). Find the minimum work needed to pull the hanging part completely back onto the table.
- **Solution:**
  1. Hanging mass $= \frac{4}{2} \times 1 = 2\text{ kg}$; its COM is $0.5\text{ m}$ below table.
  2. Work $= \Delta U = 2 \times 10 \times 0.5 = 10\text{ J}$. (Check formula: $\frac{Mg\ell^2}{2L} = \frac{4(10)(1)^2}{4} = 10\text{ J}$.)

#### Example 3 (Intermediate — Block Dropped Onto a Vertical Spring)
A $1\text{ kg}$ block is dropped from rest $1.5\text{ m}$ above the top of an uncompressed vertical spring ($k = 200\text{ N/m}$, $g = 10\text{ m/s}^2$). Find the maximum compression $x$.
- **Solution:**
  1. Energy conservation (lowest point is $U_g = 0$):
     $$mg(1.5 + x) = \frac{1}{2}kx^2 \implies 10(1.5 + x) = 100x^2 \implies 10x^2 - x - 1.5 = 0$$
  2. Multiply by $2$: $20x^2 - 2x - 3 = 0$. Apply the quadratic formula:
     $$x = \frac{2 + \sqrt{4 + 240}}{40} = \frac{2 + \sqrt{244}}{40} \approx \frac{2 + 15.62}{40} \approx 0.44\text{ m}$$

#### Example 4 (JEE Level — Sliding Off a Smooth Hemisphere)
A small ice cube starts from rest at the very top of a smooth fixed sphere of radius $R$. Find the vertical distance below the top where it loses contact with the sphere, and its speed at that instant.
- **Solution:**
  1. Let it drop vertical distance $h = R(1 - \cos\alpha)$. Energy gives $v^2 = 2gh = 2gR(1 - \cos\alpha)$.
  2. Radial equation: $mg\cos\alpha - N = \frac{mv^2}{R}$. At loss of contact $N = 0$:
     $$g\cos\alpha = 2g(1 - \cos\alpha) \implies 3\cos\alpha = 2 \implies \cos\alpha = \frac{2}{3}$$
  3. Vertical drop $h = R\left(1 - \frac{2}{3}\right) = \frac{R}{3}$, and speed $v = \sqrt{\frac{2}{3}gR}$.

#### Example 5 (JEE Main Level — Minimum Rod Speed vs String Speed)
A $0.5\text{ kg}$ bob is attached to a $1\text{ m}$ massless **rigid rod** and swung in a vertical circle ($g = 10\text{ m/s}^2$). Find the minimum speed at the bottom to complete the loop, and the rod's force at the top and bottom at that speed.
- **Solution:**
  1. For a rigid rod, $v_T = 0$ suffices, so $v_B = \sqrt{4gR} = \sqrt{40} = 2\sqrt{10}\text{ m/s}$.
  2. At top ($v_T = 0$): rod pushes **upward** to hold weight: $F_T = mg = 5\text{ N}$ (compression).
  3. At bottom: $T_B = mg + \frac{mv_B^2}{R} = 5 + \frac{0.5(40)}{1} = 25\text{ N}$ (tension).

---

### Try These (Topic 4.4)

1. **[Conceptual]** A spring compressed by $2\text{ cm}$ stores energy $U$. If it is instead **stretched** by $6\text{ cm}$, the stored energy becomes:
a) $3U$
b) $6U$
c) $9U$
d) $12U$

2. **[Conceptual]** A particle attached to a massless rigid **rod** of length $L$ must just complete a vertical circle. Its minimum speed at the lowest point is:
a) $\sqrt{gL}$
b) $\sqrt{2gL}$
c) $2\sqrt{gL}$
d) $\sqrt{5gL}$

3. **[Conceptual]** A block released from rest at the top of a smooth sphere of radius $R$ leaves the sphere after falling a vertical distance of:
a) $\frac{R}{2}$
b) $\frac{R}{3}$
c) $\frac{2R}{3}$
d) $\frac{R}{4}$

4. **[Conceptual]** A spring of force constant $k$ is stretched from $x_1$ to $x_2$. The increase in elastic potential energy is:
a) $\frac{1}{2}k(x_2 - x_1)^2$
b) $\frac{1}{2}k(x_2^2 - x_1^2)$
c) $k(x_2 - x_1)$
d) $kx_2^2 - kx_1^2$

5. **[Conceptual]** A simple pendulum of length $1\text{ m}$ is released from a horizontal position ($g = 10\text{ m/s}^2$). Its speed at the lowest point is:
a) $\sqrt{10}\text{ m/s}$
b) $2\sqrt{5}\text{ m/s}$
c) $5\text{ m/s}$
d) $10\text{ m/s}$

6. **[Conceptual]** A uniform chain of mass $M$ and length $L$ hangs entirely off a smooth table with its upper end held at the edge. Its gravitational potential energy relative to the table is:
a) $-MgL$
b) $-\frac{MgL}{2}$
c) $-\frac{MgL}{4}$
d) $+MgL$

7. **[Conceptual]** A bob on a string of length $R$ is given bottom speed $v_B = \sqrt{2gR}$. It will:
a) Complete the vertical circle
b) Leave the circle at $120^\circ$ from bottom
c) Just reach the horizontal level ($90^\circ$) where both $v = 0$ and $T = 0$
d) Never rise past $60^\circ$

8. **[Conceptual]** A $4\text{ kg}$ block moving at $3\text{ m/s}$ compresses a smooth spring of constant $100\text{ N/m}$. The maximum compression is:
a) $0.3\text{ m}$
b) $0.6\text{ m}$
c) $0.9\text{ m}$
d) $1.2\text{ m}$

9. **[Conceptual]** In which scenario is total mechanical energy ($K + U$) NOT conserved?
a) Planet orbiting the Sun
b) Ideal mass oscillating on a horizontal frictionless spring
c) Block sliding down a rough wooden ramp
d) Pendulum swinging in a vacuum

10. **[Conceptual]** A stone is released from rest at height $H$. At what height above the ground is its kinetic energy equal to its gravitational potential energy?
a) $\frac{H}{4}$
b) $\frac{H}{3}$
c) $\frac{H}{2}$
d) $\frac{2H}{3}$

11. **[JEE Main 2026 Jan — 24 January Shift 2]** In case of vertical circular motion of a particle by a thread of length $r$, if the tension in the thread becomes zero at an angle of $30^\circ$ above the horizontal (i.e., $60^\circ$ from the upper vertical), the velocity at the bottom point $A$ of the circular path is:
a) $\sqrt{\frac{7gr}{2}}$
b) $\sqrt{5gr}$
c) $\sqrt{4gr}$
d) $\sqrt{\frac{5gr}{2}}$

12. **[JEE Main 2025 Apr]** A particle is released from height $S$ above the surface of the Earth. At a certain height its kinetic energy is three times its potential energy. The height from the surface of the Earth and the speed of the particle at that instant are respectively:
a) $\frac{S}{2},\; \sqrt{\frac{3gS}{2}}$
b) $\frac{S}{2},\; \frac{3gS}{2}$
c) $\frac{S}{4},\; \frac{3gS}{2}$
d) $\frac{S}{4},\; \sqrt{\frac{3gS}{2}}$

13. **[JEE Main 2025 Apr]** A block of mass $2\text{ kg}$ is attached to one end of a massless spring whose other end is fixed at a wall. The system moves on a frictionless horizontal table. The spring's natural length is $2\text{ m}$ and spring constant is $200\text{ N/m}$. The block is pushed so the spring's length becomes $1\text{ m}$ and then released. At distance $x\text{ m}$ ($1 \le x < 2$) from the wall, the speed of the block is:
a) $10\bigl[1 - (2 - x)\bigr]^{3/2}\text{ m/s}$
b) $10\bigl[1 - (2 - x)^2\bigr]^{1/2}\text{ m/s}$
c) $10\bigl[1 - (2 - x)^2\bigr]\text{ m/s}$
d) $10\bigl[1 - (2 - x)^2\bigr]^2\text{ m/s}$

14. **[JEE Main 2024 Jan — 29 Jan Shift 2]** The bob of a pendulum was released from a horizontal position. The length of the pendulum is $10\text{ m}$. If it dissipates $10\%$ of its initial energy against air resistance, the speed with which the bob arrives at the lowest point is ($g = 10\text{ m/s}^2$):
a) $6\sqrt{5}\text{ m/s}$
b) $5\sqrt{6}\text{ m/s}$
c) $5\sqrt{5}\text{ m/s}$
d) $2\sqrt{5}\text{ m/s}$

15. **[JEE Main 2021 Mar — 18 March Shift 2]** A ball of mass $4\text{ kg}$ moving with a velocity of $10\text{ m/s}$ collides with a smooth horizontal spring of length $8\text{ m}$ and force constant $100\text{ N/m}$. The length of the spring at maximum compression is:
a) $2\text{ m}$
b) $4\text{ m}$
c) $6\text{ m}$
d) $7\text{ m}$

### Answer Key (Topic 4.4)
1. c
2. c
3. b
4. b
5. b
6. b
7. c
8. b
9. c
10. c
11. a
12. d
13. b
14. a
15. c

### Step-by-Step Solutions (Topic 4.4)
1. **c:** $U_s \propto x^2$, independent of sign (stretch vs compression). Ratio $= (6/2)^2 = 9 \implies 9U$.
2. **c:** For a rod, $v_T = 0$ is allowed, so $v_B = \sqrt{4gL} = 2\sqrt{gL}$.
3. **b:** Losing contact gives $\cos\alpha = \frac{2}{3}$, so drop $h = R\left(1 - \frac{2}{3}\right) = \frac{R}{3}$.
4. **b:** $\Delta U_s = \frac{1}{2}kx_2^2 - \frac{1}{2}kx_1^2 = \frac{1}{2}k(x_2^2 - x_1^2)$.
5. **b:** $v = \sqrt{2gL} = \sqrt{20} = 2\sqrt{5}\text{ m/s}$.
6. **b:** Centre of mass sits at depth $\frac{L}{2}$ below the table: $U = -\frac{MgL}{2}$.
7. **c:** Height reached is $h = \frac{v_B^2}{2g} = R$ (horizontal level), where both $v = 0$ and $T = 0$.
8. **b:** $x_{\max} = v\sqrt{\frac{m}{k}} = 3\sqrt{\frac{4}{100}} = 3(0.2) = 0.6\text{ m}$.
9. **c:** Kinetic friction removes mechanical energy as thermal energy.
10. **c:** $K = U \implies 2U = mgH \implies h = \frac{H}{2}$.
11. **a:** At $60^\circ$ from upper vertical ($T = 0$): $mg\cos 60^\circ = \frac{mv^2}{r} \implies v^2 = \frac{gr}{2}$. Height above bottom $= r + r\cos 60^\circ = \frac{3r}{2}$. By energy conservation: $\frac{1}{2}mu^2 = mg\left(\frac{3r}{2}\right) + \frac{1}{2}m\left(\frac{gr}{2}\right) \implies u^2 = 3gr + \frac{gr}{2} = \frac{7gr}{2} \implies u = \sqrt{\frac{7gr}{2}}$.
12. **d:** $K = 3U$ and $K + U = mgS \implies 4U = mgS \implies x = \frac{S}{4}$. Drop $= \frac{3S}{4}$, so $v = \sqrt{2g\left(\frac{3S}{4}\right)} = \sqrt{\frac{3gS}{2}}$.
13. **b:** Initial compression $x_i = 2 - 1 = 1\text{ m}$; compression at $x$ from wall is $x_f = 2 - x$. By energy conservation: $\frac{1}{2}(2)v^2 = \frac{1}{2}(200)\bigl[1^2 - (2 - x)^2\bigr] \implies v^2 = 100\bigl[1 - (2 - x)^2\bigr] \implies v = 10\bigl[1 - (2 - x)^2\bigr]^{1/2}\text{ m/s}$.
14. **a:** $90\%$ of initial energy converts to KE: $\frac{1}{2}mv^2 = 0.9\,mgL \implies v^2 = 1.8(10)(10) = 180 \implies v = 6\sqrt{5}\text{ m/s}$.
15. **c:** Compression $y = v\sqrt{\frac{m}{k}} = 10\sqrt{\frac{4}{100}} = 2\text{ m}$. Compressed length $= 8 - 2 = 6\text{ m}$.

---

## Topic 4.5: Elastic & Inelastic Collisions in One and Two Dimensions

### Full Detailed Explanation

#### Everyday Intuition
Play carrom or billiards: hit a stationary striker-sized coin head-on with zero spin, and the moving coin **stops dead** while the resting coin shoots off at the exact same speed! Drop a wet lump of clay onto a wooden block instead, and they **stick together**, losing energy as sound and squash-heat. Yet in *both* crashes—bouncy OR sticky—the collision lasts a tiny fraction of a second with huge internal forces, so **total linear momentum is ALWAYS conserved**!

#### Step-by-Step Concept Mechanism
1. **Universal Law of ALL Collisions:**
   - **Linear momentum** is conserved in **every** collision (elastic, inelastic, OR perfectly inelastic):
     $$m_1\vec{u}_1 + m_2\vec{u}_2 = m_1\vec{v}_1 + m_2\vec{v}_2$$
   - **Kinetic energy** is conserved **ONLY** in **elastic** collisions! (Some KE converts to heat/sound/deformation in inelastic collisions.)
2. **Coefficient of Restitution ($e$) — The Single Master Parameter:**
   - Measured strictly along the **line of impact** (common normal between surfaces):
     $$e = \frac{\text{Relative speed of separation}}{\text{Relative speed of approach}} = \frac{v_2 - v_1}{u_1 - u_2}$$
   - **Three types of collisions:**
     - **$e = 1$ (Elastic):** KE conserved, zero permanent deformation (ideal steel/glass balls, atomic hits).
     - **$0 < e < 1$ (Partially Inelastic):** Some KE lost (real tennis/rubber balls).
     - **$e = 0$ (Perfectly Inelastic):** Bodies **stick together** ($v_1 = v_2 = v$), **maximum** possible KE loss!
3. **1D Head-On Elastic Collision ($e = 1$) — Final Velocities:**
   $$v_1 = \left(\frac{m_1 - m_2}{m_1 + m_2}\right)u_1 + \left(\frac{2m_2}{m_1 + m_2}\right)u_2, \qquad v_2 = \left(\frac{2m_1}{m_1 + m_2}\right)u_1 + \left(\frac{m_2 - m_1}{m_1 + m_2}\right)u_2$$
   - **Three famous special cases (memorize these!):**
     1. **Equal masses ($m_1 = m_2$):** They **swap velocities**! ($v_1 = u_2$, $v_2 = u_1$.)
     2. **Light hits massive wall ($m_1 \ll m_2$, $u_2 = 0$):** Wall stays still ($v_2 \approx 0$), light ball bounces back ($v_1 \approx -u_1$).
     3. **Massive hits stationary light ball ($m_1 \gg m_2$, $u_2 = 0$):** Heavy keeps moving ($v_1 \approx u_1$), light rockets off at **$v_2 \approx 2u_1$**!
4. **Kinetic Energy Loss in 1D Collision (General Formula for ANY $e$!):**
   $$\Delta K_{\text{loss}} = \frac{1}{2}\left(\frac{m_1 m_2}{m_1 + m_2}\right)(1 - e^2)(u_1 - u_2)^2$$
   - *(Notice $\mu = \frac{m_1 m_2}{m_1 + m_2}$ is the **reduced mass**! Put $e = 1 \implies \Delta K = 0$; put $e = 0 \implies$ maximum loss!)*
5. **Bouncing Ball on a Fixed Floor (Coefficient $e$):**
   - Dropped from height $h_0$:
     - Rebound speed after $1$st bounce: $v_1 = e v_0 = e\sqrt{2gh_0}$.
     - Height after $n$th bounce: **$h_n = e^{2n} h_0$** (so $e = \sqrt{\frac{h_1}{h_0}} = \frac{v_1}{v_0}$!).
     - Total distance travelled before stopping: $D = h_0\frac{1 + e^2}{1 - e^2}$.
     - Total time before stopping: $T = \sqrt{\frac{2h_0}{g}}\cdot\frac{1 + e}{1 - e}$.
6. **2D (Oblique) Collision:**
   - **Line of impact** (normal axis): momentum conserved + apply $e = \frac{v_{2n} - v_{1n}}{u_{1n} - u_{2n}}$.
   - **Common tangent** (smooth surfaces): **no force acts**, so each body's *tangential velocity component stays unchanged* ($v_{1t} = u_{1t}$, $v_{2t} = u_{2t}$)!
   - **Golden theorem (2D Elastic, Equal Masses, Target at Rest):** The two spheres **always scatter at $90^\circ$ to each other** ($\theta_1 + \theta_2 = 90^\circ$)!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP45B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP45G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP45R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">1D Collision Regimes, 2D Equal-Mass 90&#x00B0; Scatter &amp; Bouncing Ball</text>
  <!-- Left: 1D head-on -->
  <text x="118" y="54" text-anchor="middle" font-size="10.8" font-weight="bold" fill="currentColor">1D Head-On (m1 = m2, e = 1)</text>
  <circle cx="58" cy="86" r="14" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.8"/>
  <text x="58" y="90" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">m</text>
  <line x1="74" y1="86" x2="112" y2="86" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP45B)"/>
  <text x="93" y="79" text-anchor="middle" font-size="9.4" fill="#2563EB">u</text>
  <circle cx="144" cy="86" r="14" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.8"/>
  <text x="144" y="90" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">m</text>
  <text x="172" y="90" font-size="9" fill="#64748B">u2=0</text>
  <text x="118" y="114" text-anchor="middle" font-size="9.5" fill="#B8860B">&#x2193; Velocity Swap! &#x2193;</text>
  <circle cx="58" cy="144" r="14" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.5"/>
  <text x="58" y="148" text-anchor="middle" font-size="8.8" fill="#64748B">v1=0</text>
  <circle cx="144" cy="144" r="14" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.8"/>
  <line x1="160" y1="144" x2="200" y2="144" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP45G)"/>
  <text x="180" y="137" text-anchor="middle" font-size="9.4" fill="#0F9D58">v2=u</text>
  <text x="118" y="182" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">e = (v2-v1)/(u1-u2)</text>
  <text x="118" y="200" text-anchor="middle" font-size="9.1" fill="#64748B">e=1 Elastic | 0&lt;e&lt;1 Inelastic</text>
  <text x="118" y="217" text-anchor="middle" font-size="9.1" fill="#64748B">e=0 Stick (Max KE Loss)</text>
  <!-- Divider 1 -->
  <line x1="224" y1="46" x2="224" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: 2D equal mass -->
  <text x="334" y="54" text-anchor="middle" font-size="10.8" font-weight="bold" fill="currentColor">2D Elastic (m1=m2, u2=0)</text>
  <line x1="246" y1="128" x2="322" y2="128" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP45B)"/>
  <text x="278" y="120" font-size="9.5" fill="#2563EB">u1</text>
  <circle cx="332" cy="128" r="10" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.6"/>
  <line x1="339" y1="121" x2="394" y2="74" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP45G)"/>
  <line x1="339" y1="135" x2="394" y2="182" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrP45R)"/>
  <text x="402" y="76" font-size="9.5" font-weight="bold" fill="#0F9D58">v1</text>
  <text x="402" y="186" font-size="9.5" font-weight="bold" fill="#DC2626">v2</text>
  <path d="M 358 106 A 32 32 0 0 1 358 150" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="378" y="132" font-size="10" font-weight="bold" fill="#B8860B">90&#x00B0;</text>
  <text x="334" y="214" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">&#x03B8;1 + &#x03B8;2 = 90&#x00B0; always!</text>
  <!-- Divider 2 -->
  <line x1="436" y1="46" x2="436" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Bouncing ball -->
  <text x="536" y="54" text-anchor="middle" font-size="10.8" font-weight="bold" fill="currentColor">Floor Bounces (e)</text>
  <line x1="454" y1="178" x2="616" y2="178" stroke="#64748B" stroke-width="2.4"/>
  <line x1="472" y1="74" x2="472" y2="172" stroke="#2563EB" stroke-width="2" marker-end="url(#arrP45B)"/>
  <circle cx="472" cy="70" r="6" fill="#2563EB"/>
  <text x="462" y="124" text-anchor="end" font-size="9.4" fill="#2563EB">h0</text>
  <path d="M 472 178 Q 502 82 532 178" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="502" y="114" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">h1 = e&#x00B2;h0</text>
  <path d="M 532 178 Q 554 120 576 178" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="556" y="140" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#DC2626">h2 = e&#x2074;h0</text>
  <text x="536" y="206" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">h_n = e^(2n) h0</text>
  <text x="536" y="224" text-anchor="middle" font-size="9.1" fill="#64748B">D = h0(1+e&#x00B2;)/(1-e&#x00B2;)</text>
</svg>

#### Formulas, Symbols & Conditions
- **Momentum conservation (ALL collisions):** $m_1\vec{u}_1 + m_2\vec{u}_2 = m_1\vec{v}_1 + m_2\vec{v}_2$
- **Coefficient of restitution:** $e = \frac{v_2 - v_1}{u_1 - u_2}$ (along common normal line of impact)
- **KE loss in 1D:** $\Delta K = \frac{1}{2}\frac{m_1 m_2}{m_1 + m_2}(1 - e^2)(u_1 - u_2)^2$
- **Elastic 1D head-on ($e = 1$):** $v_1 = \frac{(m_1-m_2)u_1 + 2m_2 u_2}{m_1+m_2}$, $v_2 = \frac{2m_1 u_1 + (m_2-m_1)u_2}{m_1+m_2}$
- **Bouncing height:** $h_n = e^{2n} h_0$, $v_n = e^n v_0$
- **Ballistic pendulum ($m$ embeds in $M$, rises $h$):** $m u = (m + M)\sqrt{2gh}$

#### Common Mistakes & Traps
1. **Writing $h_1 = e h_0$ instead of $e^2 h_0$:** Velocity scales as $e$, so height ($h = v^2/2g$) scales as **$e^2$**!
2. **Conserving KE during a bullet embedding into a block:** Completely inelastic ($e = 0$)! Conserve **momentum** *during* the hit, then conserve **energy** (or apply WET with friction) *after* the hit!
3. **Forgetting signs in $u_1 - u_2$:** For *head-on opposite* approach at speeds $3$ and $2\text{ m/s}$, $u_1 - u_2 = 3 - (-2) = 5\text{ m/s}$, NOT $1\text{ m/s}$!
4. **Assuming "zero momentum means zero KE after explosion":** A stationary bomb splits into equal opposite momenta, so $K_1 + K_2 > 0$ (chemical energy becomes KE!), and $\frac{K_1}{K_2} = \frac{m_2}{m_1} = \frac{v_1}{v_2}$!
5. **Assuming ALL energy is lost when $e = 0$:** Only the *relative* kinetic energy vanishes; the combined mass keeps moving at $v_{\text{com}}$!

#### JEE Main Speed Shortcuts
- **For $e = 0$, $m_1$ hits stationary $m_2$:** Fraction of KE *lost* $= \frac{m_2}{m_1 + m_2}$, fraction *retained* $= \frac{m_1}{m_1 + m_2}$!
- **For stationary body splitting into 2 parts:** $\frac{K_1}{K_2} = \frac{m_2}{m_1} = \frac{v_1}{v_2}$ (no algebra needed!).
- **Max fractional KE transfer in 1D elastic hit (target at rest):** $\frac{4m_1 m_2}{(m_1 + m_2)^2}$ (equals $100\%$ when $m_1 = m_2$!).

---

### Solved Examples (Topic 4.5)

#### Example 1 (Class 10 Foundation — Perfectly Inelastic Crash)
A $2\text{ kg}$ trolley moving at $6\text{ m/s}$ collides and sticks to a stationary $4\text{ kg}$ trolley. Find the common velocity and kinetic energy lost.
- **Solution:**
  1. Momentum: $2(6) + 0 = (2 + 4)v \implies v = 2\text{ m/s}$.
  2. Initial KE $= \frac{1}{2}(2)(36) = 36\text{ J}$; final KE $= \frac{1}{2}(6)(4) = 12\text{ J}$.
  3. Loss $= 36 - 12 = 24\text{ J}$. *(Check formula: $\frac{1}{2}\frac{2\times 4}{6}(1)(6^2) = 24\text{ J}$!)*

#### Example 2 (Intermediate — 1D Elastic Collision)
A $1\text{ kg}$ ball moving right at $10\text{ m/s}$ hits a $3\text{ kg}$ ball moving left at $2\text{ m/s}$ elastically ($e = 1$). Find final velocities.
- **Solution:**
  1. Take right as $+$: $u_1 = +10$, $u_2 = -2$.
  2. $v_1 = \frac{(1-3)(10) + 2(3)(-2)}{1+3} = \frac{-20 - 12}{4} = -8\text{ m/s}$ (left).
  3. $v_2 = \frac{2(1)(10) + (3-1)(-2)}{1+3} = \frac{20 - 4}{4} = +4\text{ m/s}$ (right).
  *(Check: $v_2 - v_1 = 4 - (-8) = 12 = u_1 - u_2$ ✓!)*

#### Example 3 (Intermediate — Ball Bouncing on Floor)
A rubber ball is dropped from $16\text{ m}$ onto a flat floor with $e = 0.5$. Find the height after the $2\text{nd}$ bounce and total distance before coming to rest.
- **Solution:**
  1. After $2\text{nd}$ bounce: $h_2 = e^4 h_0 = (0.5)^4(16) = \frac{16}{16} = 1\text{ m}$.
  2. Total distance: $D = h_0\frac{1 + e^2}{1 - e^2} = 16\left(\frac{1 + 0.25}{1 - 0.25}\right) = 16\left(\frac{5}{3}\right) = \frac{80}{3}\text{ m}$.

#### Example 4 (JEE Level — Ballistic Pendulum)
A $20\text{ g}$ bullet hits a $980\text{ g}$ wooden block hanging from a string and embeds inside it, swinging the block up by height $20\text{ cm}$ ($g = 10\text{ m/s}^2$). Find the bullet's initial speed.
- **Solution:**
  1. Speed of (bullet + block) right after impact: $v = \sqrt{2gh} = \sqrt{2(10)(0.2)} = 2\text{ m/s}$.
  2. Momentum during impact: $0.02\,u = (0.02 + 0.98)(2) = 2 \implies u = \frac{2}{0.02} = 100\text{ m/s}$.

#### Example 5 (JEE Main Level — 2D Elastic Oblique Collision)
A smooth ball $A$ moving along $+x$ at $10\text{ m/s}$ collides elastically with an identical stationary ball $B$. After collision, $A$ moves at $37^\circ$ above $+x$. Find the speeds of $A$ and $B$ and the direction of $B$ ($\cos 37^\circ = \frac{4}{5}$, $\sin 37^\circ = \frac{3}{5}$).
- **Solution:**
  1. Equal-mass 2D elastic hit with target at rest $\implies \theta_1 + \theta_2 = 90^\circ$, so $B$ moves at $53^\circ$ below $+x$.
  2. $x$-momentum: $10 = v_A\cos 37^\circ + v_B\cos 53^\circ$; $y$-momentum: $v_A\sin 37^\circ = v_B\sin 53^\circ$.
  3. Notice this forms a right-triangle velocity vector addition: $v_A = 10\cos 37^\circ = 8\text{ m/s}$, $v_B = 10\sin 37^\circ = 6\text{ m/s}$! *(Check: $8^2 + 6^2 = 100 = 10^2$ ✓!)*

---

### Try These (Topic 4.5)

1. **[Conceptual]** In a perfectly inelastic collision ($e = 0$), which quantity is conserved?
a) Kinetic energy only
b) Linear momentum only
c) Both kinetic energy and linear momentum
d) Neither

2. **[Conceptual]** Two identical balls undergo a 1D head-on elastic collision. If the first moves at $+8\text{ m/s}$ and the second is at rest, after collision the first ball has velocity:
a) $+8\text{ m/s}$
b) $+4\text{ m/s}$
c) $0\text{ m/s}$
d) $-8\text{ m/s}$

3. **[Conceptual]** A super-heavy truck hits a tiny stationary tennis ball head-on elastically at $20\text{ m/s}$. The ball rebounds forward at approximately:
a) $10\text{ m/s}$
b) $20\text{ m/s}$
c) $40\text{ m/s}$
d) $0\text{ m/s}$

4. **[Conceptual]** A ball dropped from height $H$ rebounds to height $h$ on a rigid floor. The coefficient of restitution $e$ is:
a) $\frac{h}{H}$
b) $\left(\frac{h}{H}\right)^2$
c) $\sqrt{\frac{h}{H}}$
d) $\frac{H}{h}$

5. **[Conceptual]** A smooth sphere collides elastically and obliquely with an identical stationary sphere. The angle between their velocity vectors after collision is:
a) $45^\circ$
b) $60^\circ$
c) $90^\circ$
d) $180^\circ$

6. **[Conceptual]** A bullet of mass $m$ moving at $u$ hits a stationary block of mass $M$ and embeds into it. The fraction of initial kinetic energy retained is:
a) $\frac{M}{m + M}$
b) $\frac{m}{m + M}$
c) $\frac{m}{M}$
d) $1$

7. **[Conceptual]** The coefficient of restitution for a completely plastic (sticky) collision is:
a) $-1$
b) $0$
c) $0.5$
d) $1$

8. **[Conceptual]** Two bodies of masses $m_1 = 1\text{ kg}$ and $m_2 = 1\text{ kg}$ approach each other at $5\text{ m/s}$ each and stick together. Their kinetic energy after collision is:
a) $0\text{ J}$
b) $12.5\text{ J}$
c) $25\text{ J}$
d) $50\text{ J}$

9. **[Conceptual]** In a 1D head-on elastic collision between a moving neutron (mass $m$) and a stationary target nucleus (mass $M$), maximum fraction of KE is transferred when:
a) $M \gg m$
b) $M \ll m$
c) $M = m$
d) $M = 2m$

10. **[Conceptual]** Two smooth balls strike obliquely. Which velocity component of each ball remains unchanged during the collision?
a) Component along the line of impact
b) Component along the common tangent
c) Both components
d) Neither component

11. **[JEE Main 2026 Jan — 23 January Shift 1]** A small bob $A$ of mass $m$ is attached to a massless rigid rod of length $1\text{ m}$ pivoted at point $P$ and released from rest at an angle of $60^\circ$ with the vertical. At distance $1\text{ m}$ below $P$, an identical bob $B$ sits at rest on a smooth horizontal surface extending onto a vertical circular track of radius $R$. If bob $B$ just manages to complete the circular path of radius $R$ after being hit elastically by bob $A$, then radius $R$ is:
a) $\frac{1}{5}\text{ m}$
b) $\frac{2 - \sqrt{3}}{5}\text{ m}$
c) $\frac{3}{5}\text{ m}$
d) $\frac{2 + \sqrt{3}}{5}\text{ m}$

12. **[JEE Main 2024 Apr — 04 Apr Shift 1]** If a rubber ball falls from a height $h$ and rebounds up to height $\frac{h}{2}$, the percentage loss of total energy of the initial system as well as velocity of the ball just before it strikes the ground, respectively, are:
a) $50\%,\; \sqrt{2gh}$
b) $50\%,\; \sqrt{gh}$
c) $40\%,\; \sqrt{2gh}$
d) $50\%,\; \sqrt{\frac{gh}{2}}$

13. **[JEE Main 2024 Apr — 08 Apr Shift 1]** A stationary particle breaks into two parts of masses $m_A$ and $m_B$ which move with velocities $v_A$ and $v_B$ respectively. The ratio of their kinetic energies $(K_B : K_A)$ is:
a) $v_B : v_A$
b) $m_B : m_A$
c) $m_B v_B : m_A v_A$
d) $1 : 1$

14. **[JEE Main 2023 Apr — 06 Apr Shift 2]** A body is dropped on the ground from a height $h_1$ and after hitting the ground, it rebounds to a height $h_2$. If the ratio of velocities of the body just before and after hitting the ground is $4$, and the percentage loss in kinetic energy is $\frac{x}{4}\%$, then the value of $x$ is:
a) $325$
b) $350$
c) $375$
d) $400$

15. **[JEE Main 2023 Apr — 08 Apr Shift 2]** A bullet of mass $0.1\text{ kg}$ moving horizontally with speed $400\text{ m/s}$ hits a wooden block of mass $3.9\text{ kg}$ kept on a horizontal rough surface. The bullet gets embedded into the block and moves $20\text{ m}$ before coming to rest ($g = 10\text{ m/s}^2$). The coefficient of friction between the block and the surface is:
a) $0.90$
b) $0.50$
c) $0.65$
d) $0.25$

### Answer Key (Topic 4.5)
1. b
2. c
3. c
4. c
5. c
6. b
7. b
8. a
9. c
10. b
11. a
12. a
13. a
14. c
15. d

### Step-by-Step Solutions (Topic 4.5)
1. **b:** Internal forces cancel so momentum is conserved; maximum KE is converted to heat/deformation.
2. **c:** Equal-mass elastic head-on collision exchanges velocities: $v_1 = 0$ and $v_2 = +8\text{ m/s}$.
3. **c:** For $m_1 \gg m_2$ and $u_2 = 0$: $v_2 \approx 2u_1 = 40\text{ m/s}$.
4. **c:** $e = \frac{v_1}{v_0} = \frac{\sqrt{2gh}}{\sqrt{2gH}} = \sqrt{\frac{h}{H}}$.
5. **c:** Identical masses in an elastic 2D hit with stationary target always scatter at $90^\circ$.
6. **b:** $v = \frac{mu}{m+M}$, so $\frac{K_f}{K_i} = \frac{\frac{1}{2}(m+M)v^2}{\frac{1}{2}mu^2} = \frac{m}{m+M}$.
7. **b:** Bodies stick together so separation speed $= 0 \implies e = 0$.
8. **a:** Total momentum $= 5 - 5 = 0$, so combined mass stops dead ($v = 0$, $K_f = 0$).
9. **c:** Fractional transfer $\frac{4mM}{(m+M)^2}$ reaches maximum ($100\%$) at $M = m$.
10. **b:** Smooth contact exerts force strictly along the common normal, leaving tangential components untouched.
11. **a:** Height drop of bob $A$: $h = 1(1 - \cos 60^\circ) = 0.5\text{ m}$, so $v_A = \sqrt{2(10)(0.5)} = \sqrt{10}\text{ m/s}$. Elastic collision between equal masses transfers full speed: $v_B = \sqrt{10}\text{ m/s}$. To just complete vertical circle of radius $R$: $v_B^2 = 5gR \implies 10 = 5(10)R \implies R = \frac{1}{5}\text{ m}$.
12. **a:** Impact speed $= \sqrt{2gh}$. Potential energy drops from $mgh$ to $mg\left(\frac{h}{2}\right)$, a $50\%$ loss!
13. **a:** Equal and opposite momenta ($|p_A| = |p_B| = p$): $\frac{K_B}{K_A} = \frac{\frac{1}{2}p v_B}{\frac{1}{2}p v_A} = \frac{v_B}{v_A}$.
14. **c:** $\frac{v_1}{v_2} = 4 \implies \frac{K_2}{K_1} = \frac{1}{16}$. Loss $= 1 - \frac{1}{16} = \frac{15}{16} = \frac{1500}{16}\% = \frac{375}{4}\% \implies x = 375$.
15. **d:** Momentum conservation: $0.1(400) = (0.1 + 3.9)v \implies 40 = 4v \implies v = 10\text{ m/s}$. By work–energy theorem: $-\mu(4)(10)(20) = -\frac{1}{2}(4)(100) \implies 200\mu = 50 \implies \mu = 0.25$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 21 January Shift 2]** A body of mass $2\text{ kg}$ moves along the $x$-direction such that $x(t) = \alpha t^2 + \beta t + \gamma$ (in m), where $\alpha = 1\text{ m/s}^2$, $\beta = 1\text{ m/s}$, and $\gamma = 1\text{ m}$. The work done on the body from $t = 2\text{ s}$ to $t = 3\text{ s}$ is:
a) $12\text{ J}$
b) $49\text{ J}$
c) $42\text{ J}$
d) $24\text{ J}$

2. **[JEE Main 2025 Apr]** A block of mass $1\text{ kg}$ moving along $x$ with speed $v_i = 10\text{ m/s}$ enters a rough region from $x = 0.1\text{ m}$ to $x = 1.9\text{ m}$. The retarding force in this range is $F_r = -kx\text{ N}$ with $k = 10\text{ N/m}$. The final speed as it crosses the rough region is:
a) $10\text{ m/s}$
b) $4\text{ m/s}$
c) $6\text{ m/s}$
d) $8\text{ m/s}$

3. **[JEE Main 2025 Jan]** A force $F = \alpha + \beta x^2$ acts on an object in the $x$-direction. The work done by the force is $5\text{ J}$ when the object is displaced from $x = 0$ to $x = 1\text{ m}$. If $\alpha = 1\text{ N}$, then $\beta$ is:
a) $15\text{ N/m}^2$
b) $12\text{ N/m}^2$
c) $8\text{ N/m}^2$
d) $10\text{ N/m}^2$

4. **[JEE Main 2025 Jan]** A body of mass $m$ connected to a massless unstretchable string goes in a vertical circle of radius $R$ under gravity $g$. If the velocity at the top of the circular path is $n\sqrt{gR}$ ($n \ge 1$), then the ratio of kinetic energy at the bottom to that at the top is:
a) $\frac{n^2}{n^2 + 4}$
b) $\frac{n^2 + 4}{n^2}$
c) $\frac{n + 4}{n}$
d) $\frac{n}{n + 4}$

5. **[JEE Main 2024 Apr — 06 Apr Shift 1]** A bullet of mass $50\text{ g}$ is fired with speed $100\text{ m/s}$ into a plywood sheet and emerges with speed $40\text{ m/s}$. The percentage loss of kinetic energy is:
a) $84\%$
b) $16\%$
c) $32\%$
d) $44\%$

6. **[JEE Main 2024 Apr — 08 Apr Shift 2]** A circular table rotates with angular velocity $\omega\text{ rad/s}$ about its vertical axis. A steel ball is gently placed at distance $1\text{ m}$ from the centre inside a smooth radial groove. If the table radius is $3\text{ m}$, the radial velocity of the ball relative to the table as it leaves is $x\sqrt{2}\,\omega\text{ m/s}$, where $x$ is:
a) $1$
b) $2$
c) $3$
d) $4$

7. **[JEE Main 2024 Apr — 09 Apr Shift 1]** A particle of mass $m$ moves on a straight line with velocity $v = \alpha\sqrt{x}$ ($\alpha$ constant). The total work done by all forces during displacement from $x = 0$ to $x = d$ is:
a) $\frac{m}{2\alpha^2 d}$
b) $\frac{md}{2\alpha^2}$
c) $2m\alpha^2 d$
d) $\frac{m\alpha^2 d}{2}$

8. **[JEE Main 2024 Jan — 27 Jan Shift 1]** Two bodies of masses $4\text{ g}$ and $25\text{ g}$ move with equal kinetic energies. The ratio of magnitudes of their linear momenta is:
a) $3 : 5$
b) $5 : 4$
c) $2 : 5$
d) $4 : 5$

9. **[JEE Main 2024 Jan — 29 Jan Shift 2]** A bob of mass $m$ suspended by a light string of length $L$ is given minimum horizontal velocity at the lowest point $A$ so that it just reaches the topmost position $B$ in a vertical circle. The ratio $\frac{(KE)_A}{(KE)_B}$ is:
a) $3 : 2$
b) $5 : 1$
c) $2 : 5$
d) $1 : 5$

10. **[JEE Main 2024 Jan — 31 Jan Shift 1]** An artillery piece of mass $M_1$ fires a shell of mass $M_2$ horizontally. Immediately after firing, the ratio of kinetic energy of the artillery piece to that of the shell is:
a) $\frac{M_1}{M_1 + M_2}$
b) $\frac{M_2}{M_1}$
c) $\frac{M_2}{M_1 + M_2}$
d) $\frac{M_1}{M_2}$

11. **[JEE Main 2024 Jan — 31 Jan Shift 2]** A body of mass $2\text{ kg}$ begins to move from rest under the action of force $\vec{F} = (6t\hat{i} + 6t^2\hat{j})\text{ N}$. The power developed by the force at time $t$ is:
a) $(6t^4 + 9t^5)\text{ W}$
b) $(3t^3 + 6t^5)\text{ W}$
c) $(9t^5 + 6t^3)\text{ W}$
d) $(9t^3 + 6t^5)\text{ W}$

12. **[JEE Main 2023 Apr — 08 Apr Shift 1]** The momentum of a body is increased by $50\%$. The percentage increase in its kinetic energy is:
a) $50\%$
b) $100\%$
c) $125\%$
d) $225\%$

13. **[JEE Main 2023 Apr — 08 Apr Shift 2]** A body of mass $5\text{ kg}$ moves with momentum $10\text{ kg}\cdot\text{m/s}$. A force of $2\text{ N}$ acts on it in the direction of motion for $5\text{ s}$. The increase in kinetic energy of the body is:
a) $10\text{ J}$
b) $20\text{ J}$
c) $30\text{ J}$
d) $40\text{ J}$

14. **[JEE Main 2023 Apr — 11 Apr Shift 2]** A block of mass $5\text{ kg}$ starting from rest is pulled up a smooth $30^\circ$ incline with effective upward acceleration $1\text{ m/s}^2$ ($g = 10\text{ m/s}^2$). The power delivered by the pulling force at $t = 10\text{ s}$ is:
a) $150\text{ W}$
b) $250\text{ W}$
c) $300\text{ W}$
d) $350\text{ W}$

15. **[JEE Main 2023 Apr — 13 Apr Shift 1]** The ratio of powers of two motors that raise $300\text{ kg}$ of water in $5\text{ min}$ and $50\text{ kg}$ of water in $2\text{ min}$, respectively, from a $100\text{ m}$ deep well is $\frac{3\sqrt{x}}{\sqrt{x} + 1}$. The value of $x$ is:
a) $16$
b) $2$
c) $2.4$
d) $4$

16. **[JEE Main 2023 Apr — 13 Apr Shift 2]** A car accelerates from rest to speed $u\text{ m/s}$, spending energy $E\text{ J}$. The additional energy required to accelerate it from $u$ to $2u$ is $nE\text{ J}$. The value of $n$ is:
a) $1$
b) $2$
c) $3$
d) $4$

17. **[JEE Main 2023 Apr — 15 Apr Shift 1]** A block of mass $10\text{ kg}$ moves along the $x$-axis under force $F = 5x\text{ N}$. The work done by the force in moving the block from $x = 2\text{ m}$ to $x = 4\text{ m}$ is:
a) $15\text{ J}$
b) $20\text{ J}$
c) $30\text{ J}$
d) $40\text{ J}$

18. **[JEE Main 2021 Aug — 01 Sep Shift 2]** A body of mass $m$ dropped from height $h$ reaches the ground with speed $0.8\sqrt{gh}$. The work done by air friction is:
a) $-0.68\,mgh$
b) $mgh$
c) $1.64\,mgh$
d) $0.64\,mgh$

19. **[JEE Main 2021 Aug — 31 Aug Shift 1]** A block moving horizontally on a smooth surface at $40\text{ m/s}$ splits into two equal parts. If one part moves at $60\text{ m/s}$ in the same direction, the fractional change in kinetic energy is $\frac{x}{4}$, where $x$ is:
a) $1$
b) $2$
c) $3$
d) $4$

20. **[JEE Main 2021 Aug — 26 Aug Shift 1]** A uniform chain of length $3\text{ m}$ and mass $3\text{ kg}$ overhangs a smooth table with $2\text{ m}$ lying on the table ($g = 10\text{ m/s}^2$). The kinetic energy of the chain as it completely slips off the table is:
a) $20\text{ J}$
b) $30\text{ J}$
c) $40\text{ J}$
d) $45\text{ J}$

21. **[Practice]** A force $\vec{F} = (2\hat{i} + 3\hat{j})\text{ N}$ acts over displacement $\vec{s} = (5\hat{i} - 2\hat{j})\text{ m}$. The work done is:
a) $4\text{ J}$
b) $10\text{ J}$
c) $16\text{ J}$
d) $-4\text{ J}$

22. **[Practice]** A $1\text{ kg}$ particle is subject to $F(x) = 3x^2\text{ N}$ and starts from rest at $x = 0$. Its speed at $x = 2\text{ m}$ is:
a) $2\text{ m/s}$
b) $4\text{ m/s}$
c) $6\text{ m/s}$
d) $8\text{ m/s}$

23. **[Practice]** A $1000\text{ kg}$ car moves up a $1$ in $10$ slope ($\sin\theta = 0.1$) at constant speed $20\text{ m/s}$ with negligible friction ($g = 10\text{ m/s}^2$). Engine power output is:
a) $2\text{ kW}$
b) $10\text{ kW}$
c) $20\text{ kW}$
d) $200\text{ kW}$

24. **[Practice]** A water pump lifts $600\text{ kg}$ of water per minute to height $20\text{ m}$ and ejects it at $10\text{ m/s}$ ($g = 10\text{ m/s}^2$). Required power is:
a) $2.0\text{ kW}$
b) $2.5\text{ kW}$
c) $3.0\text{ kW}$
d) $5.0\text{ kW}$

25. **[Practice]** A $2\text{ kg}$ mass starts from rest under constant power $P = 8\text{ W}$. Its speed at $t = 4\text{ s}$ is:
a) $4\text{ m/s}$
b) $4\sqrt{2}\text{ m/s}$
c) $8\text{ m/s}$
d) $16\text{ m/s}$

26. **[Practice]** Potential energy is $U(x) = 2x^3 - 6x\text{ J}$. Which point corresponds to **stable** equilibrium?
a) $x = -1\text{ m}$
b) $x = 0\text{ m}$
c) $x = +1\text{ m}$
d) $x = +3\text{ m}$

27. **[Practice]** For a particle under conservative force, $U = 4x^2 + 3y^2$. At $(1, 2)$, the magnitude of force is:
a) $10\text{ N}$
b) $12\text{ N}$
c) $14.4\text{ N}$
d) $20\text{ N}$

28. **[Practice]** A $1\text{ kg}$ block drops from rest down a smooth curved track from height $5\text{ m}$, runs across a $4\text{ m}$ rough flat patch ($\mu_k = 0.5$, $g = 10\text{ m/s}^2$), and then hits a horizontal spring ($k = 300\text{ N/m}$). Maximum spring compression is:
a) $0.2\text{ m}$
b) $0.45\text{ m}$
c) $0.5\text{ m}$
d) $\sqrt{0.2}\text{ m}$

29. **[Practice]** A $0.5\text{ kg}$ ball on a $1\text{ m}$ string completes a vertical circle with minimum tension $5\text{ N}$ at the top ($g = 10\text{ m/s}^2$). Its kinetic energy at the bottom is:
a) $10\text{ J}$
b) $15\text{ J}$
c) $20\text{ J}$
d) $25\text{ J}$

30. **[Practice]** A $3\text{ kg}$ ball moving right at $6\text{ m/s}$ collides head-on with a stationary $6\text{ kg}$ ball with $e = \frac{1}{2}$. The velocity of the $6\text{ kg}$ ball after collision is:
a) $1\text{ m/s}$
b) $2\text{ m/s}$
c) $3\text{ m/s}$
d) $4\text{ m/s}$

31. **[Practice]** A ball dropped from $9\text{ m}$ bounces on a floor with $e = \frac{2}{3}$. Its maximum height after the $2\text{nd}$ bounce is:
a) $1.78\text{ m}$
b) $2.0\text{ m}$
c) $4.0\text{ m}$
d) $6.0\text{ m}$

32. **[Practice]** A ball is dropped from $h_0 = 10\text{ m}$ with $e = 0.5$. The total vertical distance travelled before stopping is:
a) $15\text{ m}$
b) $16.67\text{ m}$
c) $20\text{ m}$
d) $30\text{ m}$

33. **[Practice]** A $1\text{ kg}$ block moving at $8\text{ m/s}$ hits a $3\text{ kg}$ stationary block and sticks to it. The loss in kinetic energy is:
a) $8\text{ J}$
b) $16\text{ J}$
c) $24\text{ J}$
d) $32\text{ J}$

34. **[Practice]** A $2\text{ kg}$ block at $4\text{ m/s}$ collides elastically head-on with a $2\text{ kg}$ block moving at $-6\text{ m/s}$. The velocity of the first block after impact is:
a) $+4\text{ m/s}$
b) $-4\text{ m/s}$
c) $-6\text{ m/s}$
d) $+6\text{ m/s}$

35. **[Practice]** A $10\text{ g}$ bullet moving at $500\text{ m/s}$ embeds in a $990\text{ g}$ hanging pendulum block ($g = 10\text{ m/s}^2$). Maximum height to which the block rises is:
a) $0.5\text{ m}$
b) $1.25\text{ m}$
c) $2.5\text{ m}$
d) $5.0\text{ m}$

36. **[Practice]** A force $F(x)$ increases linearly from $0$ at $x = 0$ to $20\text{ N}$ at $x = 4\text{ m}$, then stays at $20\text{ N}$ from $x = 4$ to $x = 8\text{ m}$. Work done from $x = 0$ to $8\text{ m}$ is:
a) $80\text{ J}$
b) $100\text{ J}$
c) $120\text{ J}$
d) $160\text{ J}$

37. **[Practice]** Two springs of constants $k$ and $2k$ are stretched by the **same force** $F$. Ratio of their stored potential energies ($U_1 : U_2$) is:
a) $1 : 2$
b) $2 : 1$
c) $1 : 4$
d) $4 : 1$

38. **[Practice]** Two springs of constants $k$ and $2k$ are stretched by the **same extension** $x$. Ratio of their stored potential energies ($U_1 : U_2$) is:
a) $1 : 2$
b) $2 : 1$
c) $1 : 4$
d) $4 : 1$

39. **[Practice]** A $1\text{ kg}$ block is held against a compressed spring ($k = 100\text{ N/m}$, compression $0.2\text{ m}$) on a rough floor ($\mu_k = 0.2$, $g = 10\text{ m/s}^2$). After release, total distance travelled by the block from the release point before stopping is:
a) $0.5\text{ m}$
b) $1.0\text{ m}$
c) $1.5\text{ m}$
d) $2.0\text{ m}$

40. **[Practice]** A smooth sphere of mass $m$ moving at $u$ makes a 2D elastic collision with an identical stationary sphere, scattering at $60^\circ$ from its original direction. The speed of the target sphere after collision is:
a) $\frac{u}{2}$
b) $\frac{\sqrt{3}}{2}u$
c) $u$
d) $\frac{u}{\sqrt{2}}$

### Answer Key (Unit-End Practice Set)
1. d
2. d
3. b
4. b
5. a
6. b
7. d
8. c
9. b
10. b
11. d
12. c
13. c
14. c
15. a
16. c
17. c
18. a
19. a
20. c
21. a
22. b
23. c
24. b
25. b
26. c
27. c
28. d
29. b
30. c
31. a
32. b
33. c
34. c
35. b
36. c
37. b
38. a
39. b
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **d:** $v(t) = \frac{dx}{dt} = 2t + 1$. So $v(2) = 5\text{ m/s}$ and $v(3) = 7\text{ m/s}$. By WET: $W = \frac{1}{2}(2)(7^2 - 5^2) = 49 - 25 = 24\text{ J}$.
2. **d:** $W = \int_{0.1}^{1.9} (-10x)\,dx = -5(1.9^2 - 0.1^2) = -5(3.61 - 0.01) = -18\text{ J}$. So $\frac{1}{2}(1)(v^2 - 100) = -18 \implies v^2 = 64 \implies v = 8\text{ m/s}$.
3. **b:** $W = \int_0^1 (\alpha + \beta x^2)\,dx = \alpha + \frac{\beta}{3} = 5$. With $\alpha = 1$: $\frac{\beta}{3} = 4 \implies \beta = 12\text{ N/m}^2$.
4. **b:** Energy conservation: $v_B^2 = v_T^2 + 4gR = n^2 gR + 4gR = (n^2 + 4)gR$. Hence $\frac{K_B}{K_T} = \frac{v_B^2}{v_T^2} = \frac{n^2 + 4}{n^2}$.
5. **a:** $\frac{K_f}{K_i} = \left(\frac{40}{100}\right)^2 = 0.16$, so percentage loss $= (1 - 0.16)\times 100\% = 84\%$.
6. **b:** In the rotating frame, centrifugal acceleration is $a_r = \omega^2 x = v\frac{dv}{dx}$. Integrating: $\frac{v^2}{2} = \omega^2\left[\frac{x^2}{2}\right]_1^3 = 4\omega^2 \implies v^2 = 8\omega^2 \implies v = 2\sqrt{2}\,\omega$, so $x = 2$.
7. **d:** At $x = 0$, $v = 0$; at $x = d$, $v = \alpha\sqrt{d}$. By WET: $W = \frac{1}{2}m(\alpha\sqrt{d})^2 - 0 = \frac{m\alpha^2 d}{2}$.
8. **c:** Equal KE $\implies \frac{p_1}{p_2} = \sqrt{\frac{m_1}{m_2}} = \sqrt{\frac{4}{25}} = \frac{2}{5}$.
9. **b:** Minimum speeds for full circle: $v_A = \sqrt{5gL}$, $v_B = \sqrt{gL}$. Ratio $\frac{K_A}{K_B} = \frac{5gL}{gL} = 5 : 1$.
10. **b:** Equal opposite momenta ($p_1 = p_2 = p$): $\frac{K_1}{K_2} = \frac{p^2/2M_1}{p^2/2M_2} = \frac{M_2}{M_1}$.
11. **d:** $\vec{a} = \frac{\vec{F}}{2} = 3t\hat{i} + 3t^2\hat{j}$. Integrating: $\vec{v} = \frac{3}{2}t^2\hat{i} + t^3\hat{j}$. Power $P = \vec{F}\cdot\vec{v} = 9t^3 + 6t^5\text{ W}$.
12. **c:** $p' = 1.5p \implies K' = (1.5)^2 K = 2.25K \implies$ increase is $125\%$.
13. **c:** $p_f = p_i + F\Delta t = 10 + 2(5) = 20\text{ kg}\cdot\text{m/s}$. $\Delta K = \frac{20^2 - 10^2}{2(5)} = \frac{300}{10} = 30\text{ J}$.
14. **c:** Pulling force $F = mg\sin 30^\circ + ma = 25 + 5 = 30\text{ N}$. At $t = 10\text{ s}$, $v = at = 10\text{ m/s}$. Power $P = Fv = 30 \times 10 = 300\text{ W}$.
15. **a:** $\frac{P_1}{P_2} = \frac{300/5}{50/2} = \frac{60}{25} = 2.4$. Solving $\frac{3\sqrt{x}}{\sqrt{x}+1} = 2.4 \implies 0.6\sqrt{x} = 2.4 \implies \sqrt{x} = 4 \implies x = 16$.
16. **c:** $E = \frac{1}{2}mu^2$. Additional energy $= \frac{1}{2}m(4u^2 - u^2) = 3E \implies n = 3$.
17. **c:** $W = \int_2^4 5x\,dx = \frac{5}{2}(16 - 4) = 30\text{ J}$.
18. **a:** By WET: $-mgh + W_{\text{air}} = \frac{1}{2}m(0.64gh) = 0.32mgh \implies W_{\text{air}} = -0.68mgh$.
19. **a:** Momentum: $40m = 60\left(\frac{m}{2}\right) + v\left(\frac{m}{2}\right) \implies v = 20\text{ m/s}$. Initial KE $= 800m$; final KE $= \frac{m}{4}(3600 + 400) = 1000m$. Fractional change $= \frac{200m}{800m} = \frac{1}{4} \implies x = 1$.
20. **c:** Initial hanging length $\ell = 1\text{ m}$ ($m = 1\text{ kg}$ at depth $0.5\text{ m}$): $U_i = -1(10)(0.5) = -5\text{ J}$. Fully off ($\ell = 3\text{ m}$, $m = 3\text{ kg}$ at depth $1.5\text{ m}$): $U_f = -3(10)(1.5) = -45\text{ J}$. $K_f = U_i - U_f = 40\text{ J}$.
21. **a:** $W = (2)(5) + (3)(-2) = 10 - 6 = 4\text{ J}$.
22. **b:** $W = \int_0^2 3x^2\,dx = [x^3]_0^2 = 8\text{ J} = \frac{1}{2}(1)v^2 \implies v = 4\text{ m/s}$.
23. **c:** $P = (mg\sin\theta)v = (1000 \times 10 \times 0.1)(20) = 20000\text{ W} = 20\text{ kW}$.
24. **b:** $m/t = 10\text{ kg/s}$. $P = (m/t)\left(gh + \frac{1}{2}v^2\right) = 10(200 + 50) = 2500\text{ W} = 2.5\text{ kW}$.
25. **b:** $v = \sqrt{\frac{2Pt}{m}} = \sqrt{\frac{2(8)(4)}{2}} = \sqrt{32} = 4\sqrt{2}\text{ m/s}$.
26. **c:** $\frac{dU}{dx} = 6x^2 - 6 = 0 \implies x = \pm 1$. $\frac{d^2 U}{dx^2} = 12x > 0$ at $x = +1\text{ m}$ (stable).
27. **c:** $F_x = -8x = -8\text{ N}$, $F_y = -6y = -12\text{ N}$. $|\vec{F}| = \sqrt{64 + 144} = \sqrt{208} \approx 14.4\text{ N}$.
28. **d:** Initial PE $= 1(10)(5) = 50\text{ J}$. Friction loss $= 0.5(1)(10)(4) = 20\text{ J}$. Remaining $= 30\text{ J} = \frac{1}{2}(300)x^2 \implies x^2 = 0.2 \implies x = \sqrt{0.2}\text{ m}$.
29. **b:** At top: $T_T + mg = \frac{mv_T^2}{R} \implies 5 + 5 = mv_T^2 \implies K_T = 5\text{ J}$. Bottom KE $= K_T + mg(2R) = 5 + 10 = 15\text{ J}$.
30. **c:** $3(6) = 3v_1 + 6v_2 \implies v_1 + 2v_2 = 6$. Restitution: $v_2 - v_1 = \frac{1}{2}(6) = 3$. Adding: $3v_2 = 9 \implies v_2 = 3\text{ m/s}$.
31. **a:** $h_2 = e^4 h_0 = \left(\frac{2}{3}\right)^4(9) = \frac{16}{81} \times 9 = \frac{16}{9} \approx 1.78\text{ m}$.
32. **b:** $D = h_0\frac{1 + e^2}{1 - e^2} = 10\left(\frac{1 + 0.25}{1 - 0.25}\right) = 10\left(\frac{5}{3}\right) \approx 16.67\text{ m}$.
33. **c:** $\Delta K = \frac{1}{2}\frac{1 \times 3}{4}(1)(8^2) = \frac{3}{8}(64) = 24\text{ J}$.
34. **c:** Equal masses in elastic head-on collision swap velocities: $v_1 = u_2 = -6\text{ m/s}$.
35. **b:** Momentum: $0.01(500) = 1.00\,v \implies v = 5\text{ m/s}$. Height: $h = \frac{v^2}{2g} = \frac{25}{20} = 1.25\text{ m}$.
36. **c:** Triangle area $(0 \to 4)$: $\frac{1}{2}(4)(20) = 40\text{ J}$; rectangle $(4 \to 8)$: $4 \times 20 = 80\text{ J}$. Total $= 120\text{ J}$.
37. **b:** $U = \frac{F^2}{2k}$. Same force $F \implies \frac{U_1}{U_2} = \frac{k_2}{k_1} = \frac{2}{1}$.
38. **a:** $U = \frac{1}{2}kx^2$. Same extension $x \implies \frac{U_1}{U_2} = \frac{k_1}{k_2} = \frac{1}{2}$.
39. **b:** Stored energy $= \frac{1}{2}(100)(0.04) = 2\text{ J}$. Friction $= 0.2(1)(10) = 2\text{ N}$. Distance $d = \frac{2}{2} = 1.0\text{ m}$.
40. **b:** For equal-mass 2D elastic collision with target at rest, $\theta_1 + \theta_2 = 90^\circ$ and $v_2 = u\sin\theta_1 = u\sin 60^\circ = \frac{\sqrt{3}}{2}u$.
