# Unit 14: Electromagnetic Induction and Alternating Currents (Sequence 14 of 20 — Official Unit 14)

> **Prerequisite Note:** Review **Unit 11** (electric flux and capacitor energy $\frac{1}{2}CV^2$), **Unit 12** (Kirchhoff's loop rule and resistive power $I^2 R$), and **Unit 13** (magnetic field of solenoids $B = \mu_0 n I$ and Lorentz force $q\vec v\times\vec B$).

## Complete List of JEE Main Topics in Unit 14

- Electromagnetic induction: magnetic flux, Faraday's law, induced EMF and current, Lenz's law, and eddy current qualitative ideas.
- Motional EMF in straight moving rods, rotating rods/discs, electromagnetic braking, and terminal speed on rails.
- Self-inductance and mutual inductance, magnetic energy stored in an inductor, RL transient behaviour, and LC oscillations.
- Alternating currents: peak and RMS values of alternating current and voltage (including DC+AC and multi-harmonic waves), reactance and impedance, pure R, L, C circuits, and choke coil.
- Series LCR circuit, phasor diagram, resonance, sharpness/quality factor ($Q$), power in AC circuits, wattless current, power factor, AC generator, and transformer.

---

## Topic 14.1: Magnetic Flux, Faraday's Laws & Lenz's Law

### Full Detailed Explanation

#### Everyday Intuition

Hold a copper loop near a bar magnet and *keep them both completely still*—nothing happens! Now plunge the magnet quickly into the loop, and a needle twitches with electricity; yank it back out, and the needle kicks the opposite way! Nature hates sudden changes in magnetic flux through a conducting loop: **changing flux creates an induced EMF** (**Faraday's Law**), and the induced current always spins to **oppose that exact change** (**Lenz's Law**—pure conservation of energy!).

#### Step-by-Step Concept Mechanism

1. **Magnetic Flux ($\Phi_B$):**
   $$\Phi_B = \vec B \cdot \vec A = BA\cos\theta \qquad (\text{Unit: weber, } 1\text{ Wb} = 1\text{ T}\cdot\text{m}^2)$$
   Here $\theta$ is the angle between $\vec B$ and the **area normal $\vec A$** (NOT the plane of the loop!).

2. **Faraday's Law of Electromagnetic Induction:**
   - For a coil of $N$ turns:
     $$\mathcal{E} = -N\frac{d\Phi_B}{dt}, \qquad \mathcal{E}_{\text{avg}} = -N\frac{\Phi_f - \Phi_i}{\Delta t}$$
   - Induced current in a closed loop of resistance $R$: $I = \frac{|\mathcal{E}|}{R}$.
   - **Total charge induced (INDEPENDENT of how fast the change happens!):**
     $$\Delta q = \int I\,dt = \frac{N|\Delta\Phi_B|}{R}$$
   - Notice: Flux changes only when $B$ changes, area $A$ changes (like reshaping a circle into a square!), or angle $\theta$ changes (rotating coil). Moving a loop *without rotating* inside a uniform $\vec B$ produces **$\mathcal{E} = 0$**!

3. **Lenz's Law (Direction of Induced Current):**
   - The minus sign in $\mathcal{E} = -N\frac{d\Phi}{dt}$ means the induced current creates its own magnetic field $\vec B_{\text{ind}}$ to **oppose the change** in external flux:
     - External flux **increasing** $\implies \vec B_{\text{ind}}$ points **opposite** to $\vec B_{\text{ext}}$.
     - External flux **decreasing** $\implies \vec B_{\text{ind}}$ points **along** $\vec B_{\text{ext}}$.
   - **Energy conservation link:** You must push a magnet *against* the induced opposing pole—your mechanical push pays for the electrical heat $I^2 Rt$!

4. **Rotating Coil (AC Generator Principle):**
   - Coil of $N$ turns and area $A$ rotates at angular speed $\omega$ about an axis $\perp \vec B$:
     $$\Phi(t) = NBA\cos(\omega t) \implies \mathcal{E}(t) = NAB\omega\sin(\omega t) = \mathcal{E}_0\sin(\omega t)$$
   - Peak EMF: $\mathcal{E}_0 = NAB\omega = NAB(2\pi f)$.
   - **Phase-offset alert!** When $\vec B$ is **parallel to the coil plane** ($\omega t = 90^\circ$), flux $\Phi = 0$, yet **rate of change of flux (induced EMF) is MAXIMUM** ($\mathcal{E} = NAB\omega$)! When $\vec B$ is **perpendicular to the plane** ($\omega t = 0^\circ$), $\Phi = NBA$ (max) and $\mathcal{E} = 0$!

5. **Time-Varying Sinusoidal Field Thermal Energy:**
   - If $B = B_0\sin(\omega t)$ crosses loop area $A$ perpendicularly: $\mathcal{E}(t) = -AB_0\omega\cos(\omega t)$.
   - Average power dissipated: $P_{\text{avg}} = \frac{\mathcal{E}_{\text{rms}}^2}{R} = \frac{(AB_0\omega)^2}{2R}$.
   - Energy dissipated over one period $T = \frac{2\pi}{\omega}$: $E = P_{\text{avg}} T = \frac{\pi\omega(AB_0)^2}{R}$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr141" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr141b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Lenz's Law Opposition &amp; Rotating Coil Flux vs Induced EMF</text>
  <!-- Left: Lenz's Law Magnet Approaching Loop -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LENZ'S LAW (CONSERVES ENERGY)</text>
  <rect x="44" y="106" width="66" height="30" rx="3" fill="#2563EB" fill-opacity="0.2" stroke="#2563EB" stroke-width="2"/>
  <text x="62" y="125" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">S</text>
  <text x="94" y="125" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">N</text>
  <line x1="116" y1="121" x2="154" y2="121" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr141)"/>
  <text x="135" y="112" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">v (push)</text>
  <!-- Conducting ring -->
  <ellipse cx="204" cy="121" rx="22" ry="52" fill="none" stroke="#0F9D58" stroke-width="3"/>
  <text x="204" y="61" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">Induced N-face (CCW)</text>
  <line x1="196" y1="121" x2="162" y2="121" stroke="#2563EB" stroke-width="2" marker-end="url(#arr141b)"/>
  <text x="178" y="146" text-anchor="middle" font-size="8" fill="#2563EB">B_ind opposes</text>
  <text x="150" y="196" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">ε = -N dΦ/dt | Δq = N|ΔΦ| / R</text>
  <text x="150" y="216" text-anchor="middle" font-size="8" fill="#64748B">Pull magnet away ⇒ loop shows S-face (CW)</text>
  <!-- Divider -->
  <line x1="292" y1="36" x2="292" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Flux vs EMF phase -->
  <text x="466" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Φ(t) = NBA cosωt vs ε(t) = NABω sinωt</text>
  <line x1="328" y1="126" x2="612" y2="126" stroke="currentColor" stroke-width="1.4"/>
  <line x1="328" y1="194" x2="328" y2="58" stroke="currentColor" stroke-width="1.4"/>
  <text x="612" y="142" text-anchor="end" font-size="9" font-weight="bold" fill="currentColor">ωt</text>
  <!-- Cosine (Flux) -->
  <path d="M 328 74 Q 362 74 396 126 Q 430 178 464 178 Q 498 178 532 126 Q 566 74 600 74" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="358" y="69" font-size="9" font-weight="bold" fill="#2563EB">Φ (max at 0°)</text>
  <!-- Sine (EMF) -->
  <path d="M 328 126 Q 362 70 396 70 Q 430 70 464 126 Q 498 182 532 182 Q 566 182 600 126" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <text x="424" y="68" font-size="9" font-weight="bold" fill="#DC2626">ε (max at 90°)</text>
  <text x="396" y="140" text-anchor="middle" font-size="8" fill="#64748B">π/2</text>
  <text x="464" y="140" text-anchor="middle" font-size="8" fill="#64748B">π</text>
  <text x="532" y="140" text-anchor="middle" font-size="8" fill="#64748B">3π/2</text>
  <text x="468" y="210" text-anchor="middle" font-size="9" fill="#0F9D58">B ∥ coil plane ⇒ Φ = 0 AND ε = NABω (MAX!)</text>
  <text x="468" y="226" text-anchor="middle" font-size="8" fill="#64748B">Same wire circle → square: area shrinks (A_circle &gt; A_square)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Flux:** $\Phi_B = \vec B\cdot\vec A = BA\cos\theta$. **Faraday:** $\mathcal{E} = -N\frac{d\Phi_B}{dt}$.
- **Induced charge:** $\Delta q = \frac{N|\Delta\Phi_B|}{R}$ (independent of $\Delta t$!).
- **Rotating coil:** $\mathcal{E}(t) = NAB\omega\sin(\omega t)$, $\mathcal{E}_{\max} = NAB\omega$.
- **Reshaping constant-perimeter wire:** Circle ($A = \frac{L^2}{4\pi}$) has **larger** area than square ($A = \frac{L^2}{16}$)!

#### Common Mistakes & Traps

- **Confusing plane angle with normal angle in $\Phi = BA\cos\theta$:** "Loop placed at $60^\circ$ to $\vec B$" means the **plane** makes $60^\circ$ with $\vec B$, so the **normal** makes $90^\circ - 60^\circ = 30^\circ$! (Note: carefully check wording of older exams—when $60^\circ$ is stated with field vector vs plane, re-read exact phrasing!)
- **Thinking $\Phi = 0$ implies $\mathcal{E} = 0$:** Opposite for a rotating coil! At the instant $\Phi = 0$, the sine wave of $\mathcal{E}$ is at its **peak** $NAB\omega$!
- **Forgetting number of turns $N$:** Both $\Phi_{\text{linked}} = NBA\cos\theta$ and $\mathcal{E} = -N\,d\Phi/dt$ carry factor $N$!
- **Forgetting $R$ when converting $\mathcal{E}$ to $I$:** Energy in one period is $\frac{\mathcal{E}_{\text{rms}}^2 T}{R}$, NOT $\mathcal{E}_{\text{rms}}^2 R T$!

#### JEE Main Speed Shortcuts

- **Induced charge independence:** If a problem asks for "total charge flowing when magnet flips $180^\circ$" ($\Delta\Phi = 2BA$), write $\Delta q = \frac{2NBA}{R}$ instantly—ignore time completely!
- **Energy from $B = B_0\sin\omega t$ in one full period:** $E = \frac{\pi\omega(AB_0)^2}{R}$!
- **Quick circle-to-square area:** Radius $r = 7\text{ cm}$ ($\pi = 22/7$) gives $A_c = 154\text{ cm}^2$, perimeter $= 44\text{ cm}$, square side $= 11\text{ cm}$, $A_s = 121\text{ cm}^2$, $\Delta A = 33\text{ cm}^2$!

### Solved Examples (Topic 14.1)

#### Example 1 (Class 10 Foundation — Faraday Flux Polynomial)
Flux linked with a $10\Omega$ loop varies as $\Phi = 4t^2 + 6t + 5\text{ Wb}$. Find induced current at $t = 3\text{ s}$.

- **Solution:**
  1. $|\mathcal{E}| = \left|\frac{d\Phi}{dt}\right| = 8t + 6$.
  2. At $t = 3\text{ s}$: $|\mathcal{E}| = 24 + 6 = 30\text{ V}$.
  3. $I = \frac{30}{10} = 3\text{ A}$.

#### Example 2 (Concept Check — Coil Moving Inside Uniform Field)
A square loop of side $15\text{ cm}$ enters a $50\text{ cm}$-wide uniform field at $2\text{ cm/s}$ ($t = 0$). Find induced EMF at $t = 10\text{ s}$.

- **Solution:**
  1. At $t = 10\text{ s}$, front edge is at $20\text{ cm}$ and back edge is at $5\text{ cm}$—the **entire loop sits inside** the uniform field!
  2. $\Delta\Phi/\Delta t = 0 \implies \mathcal{E} = 0$.

#### Example 3 (Intermediate — Coil Rotated at Half Revolution per Second)
A $200$-turn coil of area $0.20\text{ m}^2$ rotates at $0.5\text{ rev/s}$ in $B = 0.01\text{ T}$. Find peak EMF.

- **Solution:**
  1. $\omega = 2\pi f = 2\pi(0.5) = \pi\text{ rad/s}$.
  2. $\mathcal{E}_0 = NAB\omega = 200(0.20)(0.01)\pi = 0.4\pi = \frac{2\pi}{5}\text{ V}$.

#### Example 4 (JEE Main Level — Tilted Square Loop Flux Decay)
A square loop of side $10\text{ cm}$ sits in the vertical East-West plane (normal along North-South). A uniform $0.20\text{ T}$ field points North-East ($45^\circ$ from normal) and drops steadily to zero in $1\text{ s}$. Find $|\mathcal{E}|$.

- **Solution:**
  1. $A = (0.1)^2 = 0.01\text{ m}^2$, $\cos 45^\circ = 1/\sqrt{2}$.
  2. $\Phi_i = BA\cos 45^\circ = \frac{0.20\times 0.01}{\sqrt{2}} = \sqrt{2}\times 10^{-3}\text{ Wb}$.
  3. $|\mathcal{E}| = \frac{|\Delta\Phi|}{\Delta t} = \sqrt{2}\times 10^{-3}\text{ V}$.

#### Example 5 (JEE Main Level — Three Coaxial Coils & Lenz's Law)
Identical coaxial coils $C_1, C_2, C_3$ sit evenly spaced with $C_2$ midway. $C_1$ (left) carries $I$ anticlockwise (field right, $+z$); $C_3$ (right) carries $I$ clockwise (field left, $-z$). When does a **clockwise** current (field left, $-z$) get induced in $C_2$?

- **Solution:**
  1. Initially $B_{\text{net}}$ at $C_2$ is zero. A clockwise induced current in $C_2$ creates $\vec B_{\text{ind}}$ pointing **left** ($-z$).
  2. By Lenz's law, that opposes either **increasing rightward flux** (move $C_1$ *toward* $C_2$) OR **decreasing leftward flux** (move $C_3$ *away* from $C_2$).
  3. Moving $C_1$ toward $C_2$ and $C_3$ away from $C_2$ reinforces both effects!

### Try These (Topic 14.1)

1. **[Conceptual]** The SI unit of magnetic flux (weber) equals:
a) $\text{T/m}^2$
b) $\text{T}\cdot\text{m}^2$
c) $\text{V/s}$
d) $\text{A}\cdot\text{m}^2$

2. **[Conceptual]** Lenz's law is a direct consequence of the law of conservation of:
a) Charge
b) Linear momentum
c) Energy
d) Angular momentum

3. **[Conceptual]** A closed circular copper loop is translated uniformly without rotating inside a huge uniform magnetic field. The induced EMF is:
a) $Blv$
b) $\frac{1}{2}Blv$
c) Maximum
d) Zero

4. **[Conceptual]** When a coil spins uniformly in a uniform field, the induced EMF is **maximum** when the magnetic flux through the coil is:
a) Maximum
b) Half of maximum
c) Zero
d) Negative maximum

5. **[Conceptual]** Total charge induced in a closed loop of resistance $R$ when linked flux changes by $\Delta\Phi$ depends on:
a) Time taken $\Delta t$
b) Only $N, |\Delta\Phi|,$ and $R$
c) Only magnetic field $B$
d) Speed of magnet only

6. **[Conceptual]** A rectangular loop ($2.5\text{ m}\times 2\text{ m}$) has its normal at $60^\circ$ to a $4\text{ T}$ field. Pulled out of the field in $10\text{ s}$, the average induced EMF magnitude is:
a) $0.5\text{ V}$
b) $1.0\text{ V}$
c) $2.0\text{ V}$
d) $4.0\text{ V}$

7. **[Conceptual]** A bar magnet falls vertically through a closed copper ring (axis vertical). Its downward acceleration $a$ is:
a) $a > g$
b) $a = g$
c) $a < g$
d) Zero immediately

8. **[Conceptual]** A coil of $100$ turns and area $0.01\text{ m}^2$ rotates at $50\text{ rad/s}$ in $B = 0.2\text{ T}$. Peak induced EMF is:
a) $1\text{ V}$
b) $10\text{ V}$
c) $50\text{ V}$
d) $100\text{ V}$

9. **[Conceptual]** Which of the following actions does **NOT** induce an EMF in a stationary closed coil?
a) Changing the magnetic field strength
b) Rotating the coil in a uniform field
c) Changing the area of the coil inside a field
d) Moving the coil parallel to itself inside a large uniform field

10. **[Conceptual]** If the resistance of a closed coil is doubled while the same magnet plunges in at the same speed, the induced current and induced charge become:
a) Both double
b) Both halve
c) Current halves, charge unchanged
d) Current unchanged, charge halves

11. **[JEE Main 2026 Jan — 22 January Shift 2]** A conducting circular loop is rotated about its diameter at $100\text{ rad/s}$ in a uniform magnetic field of $0.5\text{ T}$ perpendicular to the axis of rotation. When rotated by $30^\circ$ from the position of zero EMF (giving $\sin 30^\circ$ factor), the induced EMF is $15.4\text{ mV}$. The radius of the loop is ($\pi = 22/7$):
a) $7\text{ mm}$
b) $14\text{ mm}$
c) $21\text{ mm}$
d) $28\text{ mm}$

12. **[JEE Main 2026 Jan — 23 January Shift 2]** A circular loop of radius $7\text{ cm}$ is placed perpendicular to a uniform magnetic field of $0.2\text{ T}$. The loop is converted into a square loop in $0.5\text{ s}$. The average EMF induced in the loop is ($\pi = 22/7$):
a) $13.2\text{ mV}$
b) $1.32\text{ mV}$
c) $8.25\text{ mV}$
d) $6.6\text{ mV}$

13. **[JEE Main 2026 Jan — 21 January Shift 1]** A conducting circular loop of area $1.0\text{ m}^2$ is placed perpendicular to a magnetic field varying as $B = \sin(100t)\text{ T}$. If the loop resistance is $100\Omega$, the average thermal energy dissipated in one period is:
a) $\pi^2\text{ J}$
b) $\pi\text{ J}$
c) $\pi/2\text{ J}$
d) $2\pi\text{ J}$

14. **[JEE Main 2025 Jan]** A coil of area $A$ and $N$ turns rotates with angular velocity $\omega$ in uniform magnetic field $B$ about an axis $\perp \vec B$. At the instant when $\vec B$ is **parallel to the plane** of the coil, flux $\Phi$ and induced EMF $\mathcal{E}$ are:
a) $\Phi = AB, \mathcal{E} = 0$
b) $\Phi = 0, \mathcal{E} = 0$
c) $\Phi = 0, \mathcal{E} = NAB\omega$
d) $\Phi = AB, \mathcal{E} = NAB\omega$

15. **[JEE Main 2024 Jan — 31 January Shift 2]** The magnetic flux $\Phi$ (in Wb) linked with a closed circuit of resistance $8\Omega$ varies as $\Phi = 5t^2 - 36t + 1$. The magnitude of induced current at $t = 2\text{ s}$ is:
a) $1\text{ A}$
b) $2\text{ A}$
c) $4\text{ A}$
d) $8\text{ A}$

### Answer Key (Topic 14.1)

1. b
2. c
3. d
4. c
5. b
6. b
7. c
8. b
9. d
10. b
11. b
12. b
13. b
14. c
15. b

### Step-by-Step Solutions (Topic 14.1)

1. **b:** $\Phi = BA \implies \text{T}\cdot\text{m}^2 = \text{Wb}$.
2. **c:** Opposing the motion prevents free perpetual energy creation, conserving energy.
3. **d:** Uniform translation keeps $\Phi = \vec B\cdot\vec A$ constant, so $d\Phi/dt = 0$.
4. **c:** $\Phi \propto \cos\theta$ and $\mathcal{E} \propto \sin\theta$, so $\mathcal{E}$ peaks when $\Phi = 0$.
5. **b:** $\Delta q = N|\Delta\Phi|/R$, independent of time interval $\Delta t$.
6. **b:** $\Phi_i = 4(2.5\times 2)\cos 60^\circ = 10\text{ Wb}$, $\Phi_f = 0$. $|\mathcal{E}| = 10/10 = 1.0\text{ V}$.
7. **c:** Induced current creates an upward retarding force opposing gravity while falling, so $a < g$.
8. **b:** $\mathcal{E}_0 = NAB\omega = 100(0.01)(0.2)(50) = 10\text{ V}$.
9. **d:** Translating uniformly inside a uniform field keeps linked flux unchanged ($\mathcal{E} = 0$).
10. **b:** Both $I = \mathcal{E}/R$ and $\Delta q = N\Delta\Phi/R$ vary inversely with $R$, so both halve.
11. **b:** $15.4\times 10^{-3} = (0.5)(100)\left(\frac{22}{7}r^2\right)(0.5) \implies r^2 = \frac{15.4\times 28\times 10^{-5}}{22} = 1.96\times 10^{-4}\text{ m}^2 \implies r = 0.014\text{ m} = 14\text{ mm}$.
12. **b:** $A_c = \frac{22}{7}(0.07)^2 = 0.0154\text{ m}^2$. Perimeter $= 2\frac{22}{7}(0.07) = 0.44\text{ m} \implies a = 0.11\text{ m} \implies A_s = 0.0121\text{ m}^2$. $\mathcal{E} = \frac{0.2(0.0154 - 0.0121)}{0.5} = 1.32\times 10^{-3}\text{ V} = 1.32\text{ mV}$.
13. **b:** $\mathcal{E}(t) = -100\cos(100t)\text{ V}$. $P_{\text{avg}} = \frac{\mathcal{E}_0^2}{2R} = \frac{10000}{200} = 50\text{ W}$. Period $T = \frac{2\pi}{100}\text{ s}$. Energy $= 50\times \frac{2\pi}{100} = \pi\text{ J}$.
14. **c:** $\vec B$ parallel to coil plane means $\vec B \perp \vec A$ ($\theta = 90^\circ$), so $\Phi = 0$ and $\mathcal{E} = NAB\omega\sin 90^\circ = NAB\omega$.
15. **b:** $\mathcal{E} = -d\Phi/dt = -(10t - 36)$. At $t = 2$: $|\mathcal{E}| = |20 - 36| = 16\text{ V}$. $I = 16/8 = 2\text{ A}$.

---

## Topic 14.2: Motional EMF, Rotating Rod/Disc & Electromagnetic Braking

### Full Detailed Explanation

#### Everyday Intuition

Slide a straight copper ruler sideways across the invisible vertical teeth of a magnetic field: magnetic Lorentz force pushes free electrons toward one tip and leaves positive ions behind at the other! Soon the ruler behaves just like a moving **battery**—that is **motional EMF**. Spin a metal bicycle spoke or a ceiling fan blade inside Earth's magnetic field, and the hub and rim become the two battery terminals! Connect the sliding rod to rails with a resistor and Lenz's law acts like an **invisible parachute**, slowing a falling bar until it glides at a constant **terminal velocity**!

#### Step-by-Step Concept Mechanism

1. **Straight Translating Conductor ($\vec B, \vec v, \vec L$):**
   $$\mathcal{E} = (\vec v \times \vec B)\cdot\vec L$$
   - When $\vec v, \vec B, \vec L$ are mutually perpendicular: **$\mathcal{E} = B L v$**.
   - **Arbitrarily bent wire in uniform $\vec B$:** Replace the curved/zig-zag wire with the straight **effective chord vector $\vec L_{\text{eff}}$** joining its two endpoints!
   - **Closed loop moving in uniform $\vec B$:** $\vec L_{\text{eff}} = \vec 0 \implies \mathcal{E} = 0$.

2. **Rotating Metal Rod & Faraday Disc (Angular Speed $\omega$):**
   - Rod of length $L$ pivoted at one end rotating perpendicular to uniform $\vec B$:
     $$\mathcal{E} = \int_0^L B(\omega r)\,dr = \frac{1}{2}B\omega L^2$$
   - **Rod rotating about its midpoint (bisector):** Both ends sit at identical radius $L/2$ from center, so $V_A = V_{\text{mid}} - \frac{1}{8}B\omega L^2 = V_B \implies$ **$\Delta V_{AB} = 0$**!
   - **Solid copper disc (radius $R$):** Acts like infinitely many parallel spokes from center to rim $\implies \mathcal{E}_{\text{center-rim}} = \frac{1}{2}B\omega R^2$ (independent of number of spokes on a fan!).

3. **Sliding Rod on Rails (Constant Speed vs Falling Terminal Speed):**
   - Rod of length $l$, resistance total $R$, moving at speed $v$ perpendicular to uniform $B$:
     - Induced EMF: $\mathcal{E} = Blv$. Current: $I = \frac{Blv}{R}$.
     - Opposing magnetic force: $F_B = BIl = \frac{B^2 l^2 v}{R}$.
     - External force needed for constant $v$: $F_{\text{ext}} = \frac{B^2 l^2 v}{R}$; Power $= F_{\text{ext}} v = \frac{B^2 l^2 v^2}{R} = I^2 R$!
   - **Vertical rails falling under gravity ($mg$):** Terminal velocity occurs when $F_B = mg$:
     $$v_T = \frac{mgR}{B^2 l^2}$$

4. **Pulling a Coil Out of a Uniform Field Region:**
   - Coil of $N$ turns, width $l$, resistance $R$ pulled at constant $v$ out of field $B$:
     - Force $= N(IlB) = \frac{N^2 B^2 l^2 v}{R}$.
     - Work done over distance $d$ (side length) in time $t = d/v$: $W = \frac{N^2 B^2 l^2 d^2}{Rt} = \frac{N^2 B^2 A^2}{Rt}$!

5. **Loop in Both Space- and Time-Varying Magnetic Field:**
   - If $\vec B = B(x, t)\hat k$ changes with *both* position and time while loop moves at $v$ along $x$:
     $$\mathcal{E}_{\text{total}} = \mathcal{E}_{\text{motional}} + \mathcal{E}_{\text{transformer}} = A v\left|\frac{\partial B}{\partial x}\right| \pm A\left|\frac{\partial B}{\partial t}\right|$$
     (Check Lenz's law sign carefully to see whether the two EMFs **add** or **subtract**!)

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr142" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
    <marker id="arr142r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Motional EMF on Sliding Rails &amp; Rotating Rod / Faraday Disc</text>
  <!-- Left: Sliding rod on rails -->
  <text x="155" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">SLIDING ROD ON RAILS (⊗ B)</text>
  <line x1="56" y1="82" x2="270" y2="82" stroke="currentColor" stroke-width="2.5"/>
  <line x1="56" y1="168" x2="270" y2="168" stroke="currentColor" stroke-width="2.5"/>
  <line x1="56" y1="82" x2="56" y2="108" stroke="currentColor" stroke-width="2"/>
  <rect x="46" y="108" width="20" height="34" rx="2" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="38" y="129" text-anchor="end" font-size="10" font-weight="bold" fill="#DC2626">R</text>
  <line x1="56" y1="142" x2="56" y2="168" stroke="currentColor" stroke-width="2"/>
  <!-- Rod -->
  <line x1="184" y1="74" x2="184" y2="176" stroke="#2563EB" stroke-width="5"/>
  <text x="184" y="68" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">Rod (l)</text>
  <!-- Velocity -->
  <line x1="190" y1="125" x2="246" y2="125" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arr142)"/>
  <text x="220" y="116" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">v</text>
  <!-- Braking force -->
  <line x1="178" y1="125" x2="126" y2="125" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr142r)"/>
  <text x="148" y="116" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">F_B = B²l²v/R</text>
  <text x="155" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">ε = Blv | I = Blv/R | P = B²l²v²/R</text>
  <text x="155" y="216" text-anchor="middle" font-size="8" fill="#64748B">Vertical rails terminal speed: v_T = mgR / B²l²</text>
  <!-- Divider -->
  <line x1="312" y1="36" x2="312" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Rotating Disc / Rod -->
  <text x="472" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">ROTATING ROD / DISC (⊗ B)</text>
  <circle cx="472" cy="126" r="56" fill="#2563EB" fill-opacity="0.1" stroke="#2563EB" stroke-width="2"/>
  <circle cx="472" cy="126" r="4" fill="#DC2626"/>
  <line x1="472" y1="126" x2="522" y2="100" stroke="#B8860B" stroke-width="3"/>
  <text x="504" y="124" font-size="10" font-weight="bold" fill="#B8860B">R</text>
  <path d="M 540 100 A 68 68 0 0 1 540 152" fill="none" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr142)"/>
  <text x="562" y="130" font-size="10" font-weight="bold" fill="#0F9D58">ω</text>
  <text x="472" y="200" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">ε = ½ B ω R² (center → rim)</text>
  <text x="472" y="218" text-anchor="middle" font-size="8" fill="#64748B">Independent of number of fan blades!</text>
  <text x="472" y="232" text-anchor="middle" font-size="8" fill="#DC2626">Rod pivoted at center: ΔV(end-to-end) = 0</text>
</svg>

#### Formulas, Symbols & Conditions

- **Straight moving rod:** $\mathcal{E} = (\vec v \times \vec B)\cdot\vec L_{\text{eff}}$ ($= Blv$ when mutually $\perp$).
- **Rotating rod / disc / fan blade:** $\mathcal{E} = \frac{1}{2}B\omega R^2 = B f (\pi R^2)$.
- **Rail braking force & power:** $F = \frac{B^2 l^2 v}{R}$, $P = \frac{B^2 l^2 v^2}{R}$, terminal speed $v_T = \frac{mgR}{B^2 l^2}$.
- **Pulling $N$-turn loop out in time $t$:** $W = \frac{N^2 B^2 A^2}{Rt}$.

#### Common Mistakes & Traps

- **Adding EMFs of multiple fan blades in parallel:** Fan blades share the same hub and outer tip circle—they are wired in **parallel**, so EMF stays **$\frac{1}{2}B\omega L^2$**, NOT $3 \times \frac{1}{2}B\omega L^2$!
- **Using $L$ (total rod length) instead of $l$ (rail gap):** Only the segment between the two sliding rails completes the closed loop, so $\mathcal{E} = Blv$, NOT $BLv$!
- **Using $B_H$ wrongly when rod rotates horizontally:** A **horizontal** ceiling fan cuts the **vertical** component $B_V = B\sin\delta$ of Earth's magnetic field! A horizontal rod falling vertically cuts the **horizontal** component $B_H$!
- **Forgetting to convert Gauss to Tesla:** $0.5\text{ G} = 0.5\times 10^{-4}\text{ T}$.

#### JEE Main Speed Shortcuts

- **Rotating rod potential difference from midpoint:** Ends of a rod rotating about its perpendicular bisector are at **equal potential** $\implies \Delta V_{\text{ends}} = 0$ instantly!
- **RPM to $\omega$:** $\omega = 2\pi \frac{\text{rpm}}{60}$ (e.g., $1200\text{ rpm} = 20\text{ rev/s} = 40\pi\text{ rad/s}$!).
- **Vertical fall speed:** Dropping distance $h$ gives $v = \sqrt{2gh}$, so $\mathcal{E} = Bl\sqrt{2gh}$!

### Solved Examples (Topic 14.2)

#### Example 1 (Class 10 Foundation — Horizontal Falling Rod)
A $5\text{ m}$ horizontal wire falls perpendicular to Earth's horizontal field $B_H = 0.60\times 10^{-4}\text{ T}$. At the instant its speed is $10\text{ m/s}$, find $\mathcal{E}$.

- **Solution:**
  1. $\mathcal{E} = B_H l v = (0.60\times 10^{-4})(5)(10) = 3\times 10^{-3}\text{ V}$.

#### Example 2 (Concept Check — Rod Rotating About Perpendicular Bisector)
A $60\text{ cm}$ metal rod spins at $20\text{ rad/s}$ about its center inside $B = 0.5\text{ T}$ parallel to the axis. Find the potential difference between its two ends.

- **Solution:**
  1. Center-to-end EMF is $\frac{1}{2}B\omega(L/2)^2$ for **both** ends with the same sign relative to center.
  2. Therefore $V_A = V_B \implies V_A - V_B = 0$.

#### Example 3 (Intermediate — Ceiling Fan Blades EMF)
A ceiling fan has $3$ blades each $80\text{ cm}$ long spinning at $1200\text{ rpm}$ in Earth's field $0.5\text{ G}$ at dip $30^\circ$. Find induced EMF across the blades.

- **Solution:**
  1. Vertical component cut: $B_V = 0.5\times 10^{-4}\sin 30^\circ = 0.25\times 10^{-4}\text{ T}$.
  2. $\omega = 2\pi\frac{1200}{60} = 40\pi\text{ rad/s}$.
  3. $\mathcal{E} = \frac{1}{2}B_V\omega l^2 = \frac{1}{2}(0.25\times 10^{-4})(40\pi)(0.8)^2 = 32\pi\times 10^{-5}\text{ V}$.

#### Example 4 (JEE Main Level — Pulling a Multi-Turn Loop Out of Field)
A $10$-turn square loop ($A = 3.6\times 10^{-3}\text{ m}^2$, $R = 100\Omega$) is pulled steadily out of $B = 0.5\text{ T}$ in $1.0\text{ s}$. Find work done.

- **Solution:**
  1. Shortcut: $W = \frac{N^2 B^2 A^2}{Rt} = \frac{100(0.25)(3.6\times 10^{-3})^2}{100(1.0)} = 0.25\times 12.96\times 10^{-6} = 3.24\times 10^{-6}\text{ J}$.

#### Example 5 (JEE Main Level — Combined Space & Time Variation)
A $12\text{ cm}\times 5\text{ cm}$ loop ($R = 6\text{ m}\Omega$) moves at $v = 5\text{ cm/s}$ along $+x$ while $B\hat k$ decreases along $+x$ at $10^{-3}\text{ T/cm}$ and decreases in time at $10^{-3}\text{ T/s}$. Find total heat power dissipated.

- **Solution:**
  1. Area $A = 60\times 10^{-4}\text{ m}^2 = 6\times 10^{-3}\text{ m}^2$; $\frac{\partial B}{\partial x} = -0.1\text{ T/m}$, $v = 0.05\text{ m/s}$.
  2. Motional EMF (flux drops): $\mathcal{E}_1 = Av\left|\frac{\partial B}{\partial x}\right| = (6\times 10^{-3})(0.05)(0.1) = 300\times 10^{-7}\text{ V}$.
  3. Time-varying EMF (flux also drops, so **adds**!): $\mathcal{E}_2 = A\left|\frac{\partial B}{\partial t}\right| = (6\times 10^{-3})(10^{-3}) = 60\times 10^{-7}\text{ V}$.
  4. Total $\mathcal{E} = 360\times 10^{-7}\text{ V}$. Power $= \frac{\mathcal{E}^2}{R} = \frac{12.96\times 10^{-10}}{6\times 10^{-3}} = 216\times 10^{-9}\text{ W}$.

### Try These (Topic 14.2)

1. **[Conceptual]** A metal rod of length $L$ translates with speed $v$ parallel to a uniform magnetic field $\vec B$. The induced EMF across its ends is:
a) $BLv$
b) $\frac{1}{2}BLv$
c) Zero
d) $2BLv$

2. **[Conceptual]** A conducting rod of length $L$ rotates at angular speed $\omega$ about **one end** inside a perpendicular uniform field $B$. The EMF between its ends is:
a) $B\omega L^2$
b) $\frac{1}{2}B\omega L^2$
c) $\frac{1}{4}B\omega L^2$
d) Zero

3. **[Conceptual]** A copper rod of length $2R$ rotates about its **midpoint** in a perpendicular uniform field $B$. The potential difference between its two outer tips is:
a) $B\omega R^2$
b) $2B\omega R^2$
c) $\frac{1}{2}B\omega R^2$
d) Zero

4. **[Conceptual]** Doubling the number of metal blades on a spinning ceiling fan inside Earth's magnetic field multiplies the hub-to-tip induced EMF by:
a) $1$ (unchanged)
b) $2$
c) $4$
d) $1/2$

5. **[Conceptual]** A conducting rod slides at constant speed $v$ along two smooth parallel rails separated by $l$ (total loop resistance $R$) perpendicular to field $B$. The mechanical power required to keep it moving is:
a) $Blv/R$
b) $B^2 l^2 v/R$
c) $B^2 l^2 v^2/R$
d) $B^2 l^2 v^2 R$

6. **[Conceptual]** An EMF of $0.08\text{ V}$ is induced in a $10\text{ cm}$ rod moving perpendicular to $B = 0.4\text{ T}$. Its speed is:
a) $0.5\text{ m/s}$
b) $2\text{ m/s}$
c) $5\text{ m/s}$
d) $20\text{ m/s}$

7. **[Conceptual]** A metallic disc of radius $R$ rotates at angular frequency $\omega$ in uniform field $B$ perpendicular to the disc. The EMF between rim and center is:
a) $B\omega R^2$
b) $\frac{1}{2}B\omega R^2$
c) $\pi B\omega R^2$
d) Zero

8. **[Conceptual]** If a bent V-shaped wire of angle $90^\circ$ (each arm $L$) translates at speed $v$ perpendicular to $\vec B$ and perpendicular to the line joining its open ends, the induced EMF across the open ends is:
a) $2BLv$
b) $\sqrt{2}\,BLv$
c) $BLv$
d) Zero

9. **[Conceptual]** A vertical rod sliding down frictionless vertical rails reaches terminal speed $v_T = \frac{mgR}{B^2 l^2}$. Doubling magnetic field $B$ changes $v_T$ to:
a) $2v_T$
b) $v_T/2$
c) $v_T/4$
d) $4v_T$

10. **[Conceptual]** A conducting bar moves from the vertex of two V-shaped rails at constant speed $v$ perpendicular to uniform $B$ (so active bar length grows linearly with $t$). Induced EMF varies with time as:
a) Constant
b) $\propto t$
c) $\propto t^2$
d) $\propto \sqrt{t}$

11. **[JEE Main 2026 Jan — 23 January Shift 1]** A $20\text{ m}$ long uniform copper wire held horizontally falls under gravity ($g = 10\text{ m/s}^2$) through a uniform horizontal magnetic field of $0.5\text{ G}$ perpendicular to its length. The induced EMF after falling $200\text{ m}$ is:
a) $20\sqrt{10}\text{ mV}$
b) $0.2\sqrt{10}\text{ mV}$
c) $200\sqrt{10}\text{ mV}$
d) $2\sqrt{10}\text{ mV}$

12. **[JEE Main 2026 Jan — 23 January Shift 1]** A simple pendulum of mass $10\text{ g}$ and metallic wire length $10\text{ cm}$ swings in a uniform magnetic field of $2\text{ T}$ perpendicular to its plane of oscillation. Released from $60^\circ$ with vertical ($g = 10\text{ m/s}^2$), the maximum induced EMF between pivot and bob is:
a) $50\text{ mV}$
b) $100\text{ mV}$
c) $150\text{ mV}$
d) $200\text{ mV}$

13. **[JEE Main 2026 Jan — 22 January Shift 1]** Two vertical smooth rails separated by $l$ lie in a perpendicular uniform field $B$ (total loop resistance $R$). A rod of length $L$ ($L > l$) and mass $m$ slides down from rest under gravity. Its terminal speed is:
a) $8mgR/(B^2 l^2)$
b) $2mgR/(B^2 L^2)$
c) $mgR/(B^2 l^2)$
d) $2mgR/(B^2 l^2)$

14. **[JEE Main 2026 Jan — 21 January Shift 1]** A $1\text{ m}$ long metal rod slides across rails completing a circuit of resistance $2\Omega$ perpendicular to $B = 0.10\text{ T}$. The force needed to move it at constant speed $1.5\text{ m/s}$ is:
a) $5.7\times 10^{-2}\text{ N}$
b) $7.5\times 10^{-2}\text{ N}$
c) $7.5\times 10^{-3}\text{ N}$
d) $5.7\times 10^{-3}\text{ N}$

15. **[JEE Main 2025 Jan]** A uniform magnetic field of $0.4\text{ T}$ acts perpendicular to a circular copper disc of radius $20\text{ cm}$ spinning at $10\pi\text{ rad/s}$ about its central axis. The potential difference between the axis and the rim is ($\pi = 3.14$):
a) $0.5024\text{ V}$
b) $0.1256\text{ V}$
c) $0.2512\text{ V}$
d) $0.0628\text{ V}$

### Answer Key (Topic 14.2)

1. c
2. b
3. d
4. a
5. c
6. b
7. b
8. b
9. c
10. b
11. a
12. b
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 14.2)

1. **c:** $\vec v \parallel \vec B \implies \vec v \times \vec B = \vec 0 \implies \mathcal{E} = 0$.
2. **b:** Integrating $B(\omega r)\,dr$ from $0$ to $L$ yields $\frac{1}{2}B\omega L^2$.
3. **d:** Both outer tips sit at identical distance $R$ from the pivot, so $V_1 = V_2 \implies \Delta V = 0$.
4. **a:** All blades connect center-to-rim in parallel, so EMF stays $\frac{1}{2}B\omega L^2$.
5. **c:** $P = Fv = \left(\frac{B^2 l^2 v}{R}\right)v = \frac{B^2 l^2 v^2}{R}$.
6. **b:** $v = \frac{\mathcal{E}}{Bl} = \frac{0.08}{0.4\times 0.1} = 2\text{ m/s}$.
7. **b:** Faraday disc generates $\mathcal{E} = \frac{1}{2}B\omega R^2$ between center and rim.
8. **b:** Straight chord across the two arms of length $L$ at $90^\circ$ is $L_{\text{eff}} = \sqrt{2}\,L$, so $\mathcal{E} = \sqrt{2}\,BLv$.
9. **c:** $v_T \propto 1/B^2$, so doubling $B$ reduces $v_T$ by $4\times$.
10. **b:** Active bar length $l(t) \propto vt$, so $\mathcal{E} = Bl(t)v \propto t$.
11. **a:** $v = \sqrt{2(10)(200)} = 20\sqrt{10}\text{ m/s}$; $B = 0.5\times 10^{-4}\text{ T}$. $\mathcal{E} = (0.5\times 10^{-4})(20)(20\sqrt{10}) = 20\sqrt{10}\text{ mV}$.
12. **b:** At lowest point, $v_{\max} = \sqrt{2gl(1 - \cos 60^\circ)} = \sqrt{gl} = 1\text{ m/s} \implies \omega_{\max} = v_{\max}/l = 10\text{ rad/s}$. $\mathcal{E}_{\max} = \frac{1}{2}B\omega_{\max} l^2 = \frac{1}{2}(2)(10)(0.01) = 0.1\text{ V} = 100\text{ mV}$.
13. **c:** Only rail gap $l$ forms the closed loop: $mg = \frac{B^2 l^2 v_T}{R} \implies v_T = \frac{mgR}{B^2 l^2}$.
14. **c:** $F = \frac{B^2 l^2 v}{R} = \frac{(0.01)(1)(1.5)}{2} = 7.5\times 10^{-3}\text{ N}$.
15. **c:** $\mathcal{E} = \frac{1}{2}(0.4)(10\pi)(0.2)^2 = 0.08\pi = 0.08\times 3.14 = 0.2512\text{ V}$.

---

## Topic 14.3: Self-Inductance, Mutual Inductance, Energy & LC Oscillations

### Full Detailed Explanation

#### Everyday Intuition

An **inductor** (a coiled wire) is the **flywheel / inertia** of electricity! Just as a heavy flywheel refuses to spin up instantly or stop instantly, an inductor refuses to let current jump suddenly—it pushes back with a self-induced EMF whenever you try to change its current! When you wire a charged capacitor directly across an inductor (**LC circuit**), energy sloshes smoothly back and forth between electric field (capacitor) and magnetic field (inductor)—just like a frictionless **spring-mass oscillator**!

#### Step-by-Step Concept Mechanism

1. **Self-Inductance ($L$):**
   - Flux linked with a coil is proportional to its own current: $N\Phi = LI$ (SI unit: **henry, H** $= \text{Wb/A}$).
   - Self-induced EMF: $\mathcal{E} = -L\frac{dI}{dt}$ (opposes change in $I$).
   - **Solenoid of length $l$, area $A$, $n = N/l$ turns/m, core $\mu_r$:**
     $$L = \mu_r \mu_0 n^2 A l = \frac{\mu_r \mu_0 N^2 A}{l}$$
     Notice $L$ depends strictly on **geometry and core permeability $\mu_r$**!
   - **Series / Parallel Inductors (far apart, no coupling):** $L_s = L_1 + L_2$; $\frac{1}{L_p} = \frac{1}{L_1} + \frac{1}{L_2}$.

2. **Mutual Inductance ($M$):**
   - Flux in coil 2 due to current $I_1$ in coil 1: $\Phi_2 = M I_1$ ($M_{12} = M_{21} = M$).
   - Total induced EMF in coil 1 when both currents change:
     $$\mathcal{E}_1 = -L_1\frac{dI_1}{dt} - M_{12}\frac{dI_2}{dt}$$
   - **Two concentric coplanar circular loops** (outer radius $b$, inner $a \ll b$, turns $N_2, N_1$):
     $$M = \frac{\mu_0 \pi N_1 N_2 a^2}{2b}$$
   - **Coaxial solenoids / coupling constant $k$:** $M = k\sqrt{L_1 L_2}$ ($0 \le k \le 1$; $k = 1$ ideal coupling).

3. **Magnetic Energy Stored in an Inductor:**
   - Work done establishing current $I$ against self-induced EMF:
     $$U_L = \frac{1}{2}LI^2 \qquad \left(\text{Energy density: } u_B = \frac{B^2}{2\mu_0}\right)$$

4. **LR Circuit Transients (Key Switching Facts):**
   - **At $t = 0$ (switch just closed):** Inductor opposes sudden jump $\implies$ acts as an **open switch** ($I = 0$ through inductor branch!).
   - **At $t \to \infty$ (steady state):** $dI/dt = 0 \implies$ ideal inductor acts as a **short wire** ($V_L = 0$, $I_{\max} = \mathcal{E}/R$)!
   - Current growth law (time constant $\tau = L/R$): $I(t) = I_0(1 - e^{-t/\tau})$; Decay law: $I(t) = I_0 e^{-t/\tau}$.

5. **LC Oscillations (Mass-Spring Analogue!):**
   - Connecting a charged capacitor ($Q_m, V_0$) directly to an inductor ($L$) creates pure SHM of charge:
     $$\omega = \frac{1}{\sqrt{LC}}, \qquad f = \frac{1}{2\pi\sqrt{LC}}, \qquad T = 2\pi\sqrt{LC}$$
   - Charge & current: $q(t) = Q_m\cos(\omega t)$, $I(t) = -I_m\sin(\omega t)$ with **$I_m = \omega Q_m = \frac{Q_m}{\sqrt{LC}}$**.
   - Energy exchange: $E_C(t) = E_0\cos^2(\omega t)$ and $E_L(t) = E_0\sin^2(\omega t)$ (total $\frac{1}{2}CV_0^2 = \frac{Q_m^2}{2C} = \frac{1}{2}LI_m^2$!).
   - **Analogues:** $L \leftrightarrow m$ (mass/inertia), $1/C \leftrightarrow k$ (spring), $q \leftrightarrow x$, $I \leftrightarrow v$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr143" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">LR Current Growth Curve &amp; LC Energy Oscillation Exchange</text>
  <!-- Left: LR Growth -->
  <text x="152" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LR CIRCUIT GROWTH (τ = L/R)</text>
  <line x1="50" y1="190" x2="50" y2="62" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr143)"/>
  <line x1="50" y1="190" x2="278" y2="190" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr143)"/>
  <text x="42" y="68" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">I</text>
  <text x="278" y="206" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">t</text>
  <line x1="50" y1="84" x2="272" y2="84" stroke="#B8860B" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="45" y="88" text-anchor="end" font-size="9" font-weight="bold" fill="#B8860B">I₀</text>
  <path d="M 50 190 Q 86 98 268 86" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <line x1="104" y1="123" x2="104" y2="190" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="104" y="205" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">τ</text>
  <text x="130" y="138" font-size="8" fill="#DC2626">0.63 I₀</text>
  <text x="160" y="222" text-anchor="middle" font-size="8" fill="#64748B">t=0: Open switch | t→∞: Short wire</text>
  <text x="160" y="234" text-anchor="middle" font-size="8" fill="#2563EB">U_L = ½LI² | L = μ_r μ₀ n² A l</text>
  <!-- Divider -->
  <line x1="306" y1="36" x2="306" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: LC Energy Exchange -->
  <text x="470" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LC OSCILLATIONS (ω = 1/√LC)</text>
  <line x1="340" y1="190" x2="340" y2="62" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr143)"/>
  <line x1="340" y1="190" x2="606" y2="190" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr143)"/>
  <text x="334" y="68" text-anchor="end" font-size="9" font-weight="bold" fill="currentColor">E</text>
  <text x="606" y="206" text-anchor="end" font-size="9" font-weight="bold" fill="currentColor">t</text>
  <line x1="340" y1="84" x2="596" y2="84" stroke="#B8860B" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="336" y="88" text-anchor="end" font-size="8" fill="#B8860B">E₀</text>
  <!-- Capacitor E_C = E0 cos^2 -->
  <path d="M 340 84 Q 372 84 404 137 Q 436 190 468 190 Q 500 190 532 137 Q 564 84 596 84" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <!-- Inductor E_L = E0 sin^2 -->
  <path d="M 340 190 Q 372 190 404 137 Q 436 84 468 84 Q 500 84 532 137 Q 564 190 596 190" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="5 3"/>
  <text x="468" y="207" text-anchor="middle" font-size="9" fill="#64748B">t = T/4: all in L | t = T/2: all in C</text>
  <text x="468" y="222" text-anchor="middle" font-size="9" fill="#2563EB">E_C = E₀cos²(ωt)</text>
  <text x="560" y="138" font-size="8" fill="#DC2626">E_L</text>
  <text x="468" y="234" text-anchor="middle" font-size="8" fill="#0F9D58">25% in L ⇒ sin(ωt)=½ ⇒ t = π√LC / 6</text>
</svg>

#### Formulas, Symbols & Conditions

- **Self-inductance:** $\mathcal{E} = -L\frac{dI}{dt}$; solenoid $L = \mu_r\mu_0 n^2 Al$.
- **Mutual inductance:** $\mathcal{E}_1 = -L_1\frac{dI_1}{dt} - M_{12}\frac{dI_2}{dt}$; concentric coils $M = \frac{\mu_0\pi N_1 N_2 a^2}{2b}$.
- **Inductor energy:** $U_L = \frac{1}{2}LI^2$. **Time constant:** $\tau = L/R$.
- **LC oscillator:** $\omega = \frac{1}{\sqrt{LC}}$, $I_m = \frac{Q_m}{\sqrt{LC}}$, $E_C = E_0\cos^2\omega t$, $E_L = E_0\sin^2\omega t$.

#### Common Mistakes & Traps

- **Saying $L$ is independent of core permeability:** False! $L = \mu_r \mu_0 n^2 Al$—inserting a soft iron core multiplies $L$ by hundreds!
- **Saying $t = T/8$ transfers $25\%$ energy in LC circuit:** Wrong! $E_L = E_0\sin^2(\omega t) = 0.25 E_0 \implies \sin(\omega t) = 0.5 \implies \omega t = \frac{\pi}{6} \implies t = \frac{\pi\sqrt{LC}}{6}$ ($T/12$!). Equal $50\%$–$50\%$ happens at $T/8 = \frac{\pi\sqrt{LC}}{4}$!
- **Confusing outer and inner radius in concentric coil $M$:** Bigger radius $b$ creates the uniform field ($B = \mu_0 I/(2b)$) in the **denominator**; smaller radius $a$ gives the area ($\pi a^2$) in the **numerator**: $M = \frac{\mu_0\pi a^2}{2b}$!
- **Forgetting sign flip in $\Delta I$:** Changing current from $-2\text{ A}$ to $+2\text{ A}$ gives $\Delta I = 2 - (-2) = 4\text{ A}$, NOT $0$!

#### JEE Main Speed Shortcuts

- **Quick LC energy-transfer times:**
  - $25\%$ to inductor: $\omega t = \pi/6 \implies t = \frac{\pi\sqrt{LC}}{6}$.
  - $50\%$ to inductor: $\omega t = \pi/4 \implies t = \frac{\pi\sqrt{LC}}{4}$.
  - $75\%$ to inductor: $\omega t = \pi/3 \implies t = \frac{\pi\sqrt{LC}}{3}$.
  - $100\%$ to inductor: $\omega t = \pi/2 \implies t = \frac{\pi\sqrt{LC}}{2}$.
- **Peak current in LC circuit:** $I_m = Q_m / \sqrt{LC}$ (remember to keep $\mu\text{F}, \text{mH}, \mu\text{C}$ powers of $10$ neat!).
- **Solenoid $L$ energy density:** At $I = I_0/e$, $u_B = \frac{1}{2}\mu_0 n^2 (I_0/e)^2$!

### Solved Examples (Topic 14.3)

#### Example 1 (Class 10 Foundation — Energy Stored in an Inductor)
An inductor of $4\text{ H}$ carries steady current $3\text{ A}$. Find the magnetic energy stored.

- **Solution:**
  1. $U_L = \frac{1}{2}LI^2 = \frac{1}{2}(4)(3^2) = 18\text{ J}$.

#### Example 2 (Concept Check — Concentric Coplanar Loops $M$)
Two coplanar concentric circular loops of radii $a$ and $b$ ($a \ll b$) lie in air. Find mutual inductance $M$.

- **Solution:**
  1. Pass current $I$ in outer loop $b \implies B_{\text{center}} = \frac{\mu_0 I}{2b}$.
  2. Flux linked with inner loop $a$: $\Phi = B_{\text{center}}(\pi a^2) = \frac{\mu_0\pi a^2}{2b}I$.
  3. Thus $M = \frac{\Phi}{I} = \frac{\mu_0\pi a^2}{2b}$.

#### Example 3 (Intermediate — Maximum EMF in Coupled Coils)
Two coils have $M = 0.002\text{ H}$. Primary current varies as $i = 5\sin(50\pi t)\text{ A}$. Find maximum induced EMF in the secondary coil.

- **Solution:**
  1. $\mathcal{E}_2 = -M\frac{di}{dt} = -M(5)(50\pi)\cos(50\pi t)$.
  2. $\mathcal{E}_{2,\max} = 0.002 \times 250\pi = 0.5\pi = \frac{\pi}{2}\text{ V}$.

#### Example 4 (JEE Main Level — Peak Current in LC Oscillator)
An oscillating LC circuit has $L = 75\text{ mH}$ and $C = 1.2\mu\text{F}$ with maximum capacitor charge $Q_m = 2.7\mu\text{C}$. Find peak current $I_m$.

- **Solution:**
  1. $\sqrt{LC} = \sqrt{75\times 10^{-3}\times 1.2\times 10^{-6}} = \sqrt{9\times 10^{-8}} = 3\times 10^{-4}\text{ s}$.
  2. $I_m = \frac{Q_m}{\sqrt{LC}} = \frac{2.7\times 10^{-6}}{3\times 10^{-4}} = 9\times 10^{-3}\text{ A} = 9\text{ mA}$.

#### Example 5 (JEE Main Level — LR Circuit Instant Current)
A battery of $12\text{ V}$ is connected to a $3\text{ H}$ inductor in series with a variable resistor $R$. At an instant when $R = 12\Omega$, current is falling at $8\text{ A/s}$ ($dI/dt = -8\text{ A/s}$). Find instantaneous current $I$.

- **Solution:**
  1. KVL around loop: $\mathcal{E} - L\frac{dI}{dt} - IR = 0$.
  2. Substitute: $12 - 3(-8) - 12I = 0 \implies 36 = 12I \implies I = 3\text{ A}$.

### Try These (Topic 14.3)

1. **[Conceptual]** The SI unit of self-inductance (henry) equals:
a) $\text{V}\cdot\text{s/A}$
b) $\text{A}\cdot\text{s/V}$
c) $\text{Wb}\cdot\text{A}$
d) $\text{J/A}$

2. **[Conceptual]** Self-inductance plays the electromagnetic analogue of which mechanical quantity?
a) Force
b) Displacement
c) Mass (inertia)
d) Spring constant

3. **[Conceptual]** Immediately at $t = 0$ when a DC switch closes across a series $LR$ circuit, the uncharged ideal inductor behaves as:
a) A zero-resistance short wire
b) An open circuit ($I = 0$)
c) A resistor equal to $R$
d) A battery of EMF $2\mathcal{E}$

4. **[Conceptual]** Two coils have self-inductances $L_1 = 4\text{ H}$ and $L_2 = 9\text{ H}$ with perfect magnetic coupling ($k = 1$). Their mutual inductance is:
a) $13\text{ H}$
b) $5\text{ H}$
c) $6\text{ H}$
d) $36\text{ H}$

5. **[Conceptual]** In an ideal LC circuit oscillating at angular frequency $\omega$, when $50\%$ of the total energy sits in the inductor, the first time elapsed from maximum capacitor charge is:
a) $\frac{\pi\sqrt{LC}}{6}$
b) $\frac{\pi\sqrt{LC}}{4}$
c) $\frac{\pi\sqrt{LC}}{3}$
d) $\frac{\pi\sqrt{LC}}{2}$

6. **[Conceptual]** Doubling the number of turns per unit length $n$ of a long solenoid (same $A, l$) multiplies its self-inductance $L$ by:
a) $2$
b) $4$
c) $8$
d) $1/2$

7. **[Conceptual]** An ideal inductor of $2\text{ H}$ carries steady current $5\text{ A}$. The magnetic energy stored is:
a) $5\text{ J}$
b) $10\text{ J}$
c) $25\text{ J}$
d) $50\text{ J}$

8. **[Conceptual]** In a long $LR$ circuit ($\tau = L/R$), after $t = \tau$ seconds from switch closure, the current reaches approximately what percentage of steady-state current $I_0$?
a) $37\%$
b) $50\%$
c) $63\%$
d) $99\%$

9. **[Conceptual]** Two inductors of $6\text{ H}$ and $3\text{ H}$ placed far apart are connected in **parallel**. Their equivalent inductance is:
a) $9\text{ H}$
b) $4.5\text{ H}$
c) $2\text{ H}$
d) $1.5\text{ H}$

10. **[Conceptual]** A long solenoid of $10^4$ turns has $L = 10\text{ mH}$ connected to $10\text{ V}$ with $10\Omega$ resistance. At steady state, current $I_0$ is:
a) $0.1\text{ A}$
b) $1\text{ A}$
c) $10\text{ A}$
d) $0\text{ A}$

11. **[JEE Main 2026 Jan — 21 January Shift 2]** A capacitor $C$ is charged to $V_0$, disconnected, and wired across an inductor $L$. The time $t$ in which $25\%$ of the initial energy is transferred to the inductor is:
a) $\frac{\pi\sqrt{LC}}{3}$
b) $\frac{\pi\sqrt{LC}}{6}$
c) $\frac{\pi\sqrt{LC}}{2}$
d) $\pi\sqrt{LC/2}$

12. **[JEE Main 2025 Jan]** Regarding self-inductance: (A) Depends on geometry. (B) Does NOT depend on permeability of medium. (C) Self-induced EMF opposes change in current. (D) Electromagnetic analogue of mass. (E) Work is done against self-induced EMF to establish current. Choose the correct option:
a) A, B, C, E only
b) B, C, D, E only
c) A, C, D, E only
d) A, B, C, D only

13. **[JEE Main 2025 Jan]** If $I_1$ and $I_2$ flow simultaneously in nearby coils $1$ and $2$ ($L_1$ = self-inductance of coil 1, $M_{12}$ = mutual inductance of coil 1 w.r.t. coil 2), the induced EMF in coil 1 is:
a) $\mathcal{E}_1 = -L_1\frac{dI_2}{dt} - M_{12}\frac{dI_1}{dt}$
b) $\mathcal{E}_1 = -L_1\frac{dI_1}{dt} - M_{12}\frac{dI_2}{dt}$
c) $\mathcal{E}_1 = -L_1\frac{dI_1}{dt} - M_{12}\frac{dI_1}{dt}$
d) $\mathcal{E}_1 = -L_1\frac{dI_1}{dt} + M_{12}\frac{dI_2}{dt}$

14. **[JEE Main 2024 Apr — 05 April Shift 2]** The current in an inductor is $I = 3t + 8$ ($t$ in s). The magnitude of induced EMF is $12\text{ mV}$. Its self-inductance is:
a) $2\text{ mH}$
b) $4\text{ mH}$
c) $6\text{ mH}$
d) $12\text{ mH}$

15. **[JEE Main 2024 Apr — 06 April Shift 2]** In a coil, the current changes from $-2\text{ A}$ to $+2\text{ A}$ in $0.2\text{ s}$ and induces an EMF of $0.1\text{ V}$. The self-inductance of the coil is:
a) $4\text{ mH}$
b) $1\text{ mH}$
c) $5\text{ mH}$
d) $2.5\text{ mH}$

### Answer Key (Topic 14.3)

1. a
2. c
3. b
4. c
5. b
6. b
7. c
8. c
9. c
10. b
11. b
12. c
13. b
14. b
15. c

### Step-by-Step Solutions (Topic 14.3)

1. **a:** $L = |\mathcal{E}| / (dI/dt) \implies \text{V}\cdot\text{s/A}$.
2. **c:** Self-inductance opposes change in current just as mass opposes change in velocity.
3. **b:** Preventing a sudden current jump forces $I(0^+) = 0$ (open circuit).
4. **c:** $M = k\sqrt{L_1 L_2} = 1\times \sqrt{4\times 9} = 6\text{ H}$.
5. **b:** $\sin^2(\omega t) = 0.5 \implies \omega t = \pi/4 \implies t = \frac{\pi\sqrt{LC}}{4}$.
6. **b:** $L = \mu_0 n^2 Al \propto n^2$, so doubling $n$ quadruples $L$.
7. **c:** $U_L = \frac{1}{2}(2)(5^2) = 25\text{ J}$.
8. **c:** $I(\tau) = I_0(1 - e^{-1}) \approx 0.632 I_0 \approx 63\%$.
9. **c:** Parallel non-coupled inductors add like resistors: $\frac{6\times 3}{6+3} = 2\text{ H}$.
10. **b:** Steady-state ideal inductor acts as short wire, so $I_0 = V/R = 10/10 = 1\text{ A}$.
11. **b:** $75\%$ stays in capacitor $\implies \cos^2(\omega t) = 0.75 \implies \sin(\omega t) = 0.5 \implies \omega t = \pi/6 \implies t = \frac{\pi\sqrt{LC}}{6}$.
12. **c:** Statement (B) is false because $L = \mu_r\mu_0 n^2 Al$ depends directly on permeability $\mu_r$. Statements A, C, D, E are true.
13. **b:** Total flux in coil 1 is $\Phi_1 = L_1 I_1 + M_{12} I_2$; differentiating with minus sign yields $\mathcal{E}_1 = -L_1\frac{dI_1}{dt} - M_{12}\frac{dI_2}{dt}$.
14. **b:** $dI/dt = 3\text{ A/s}$. $L = |\mathcal{E}|/(dI/dt) = 12\text{ mV}/3 = 4\text{ mH}$.
15. **c:** $\Delta I = 2 - (-2) = 4\text{ A}$. $L = \frac{0.1\times 0.2}{4} = 0.005\text{ H} = 5\text{ mH}$.

---

## Topic 14.4: Alternating Current, RMS/Peak Values & Pure R, L, C Circuits

### Full Detailed Explanation

#### Everyday Intuition

Wall sockets deliver **alternating current (AC)** that flips back and forth $50$ times every second in India ($f = 50\text{ Hz}$). Its plain arithmetic average over one full cycle is **zero**, yet it still heats up a toaster and lights up bulbs! That's why we measure AC using **RMS (Root-Mean-Square)** value—the steady DC current that produces the **exact same average heat** in a resistor! And inside pure inductors and capacitors, voltage and current run $90^\circ$ out of step—so energy merely bounces back and forth without burning a single watt of real heat!

#### Step-by-Step Concept Mechanism

1. **Standard Sinusoidal AC & RMS Definitions:**
   - $i(t) = I_0\sin(\omega t + \phi)$, $\omega = 2\pi f = \frac{2\pi}{T}$.
   - **Full-cycle average:** $\langle i \rangle_{\text{full}} = 0$. **Half-cycle average:** $\langle i \rangle_{\text{half}} = \frac{2I_0}{\pi} \approx 0.637 I_0$.
   - **RMS (effective) value (over interval $T$):**
     $$I_{\text{rms}} = \sqrt{\frac{1}{T}\int_0^T i^2(t)\,dt}$$
   - For pure sine/cosine: $I_{\text{rms}} = \frac{I_0}{\sqrt{2}} \approx 0.707 I_0$, $V_{\text{rms}} = \frac{V_0}{\sqrt{2}}$.
   - **Linear ramp wave** ($i = i_0 t/T$ from $0 \to T$): $I_{\text{rms}} = \sqrt{\frac{i_0^2}{T}\frac{T^3}{3T^2}} = \frac{i_0}{\sqrt{3}}$!
   - **DC + AC / Multi-frequency superposition:** Cross terms average to zero!
     - $i = I_{\text{dc}} + I_0\sin(\omega t + \phi) \implies I_{\text{rms}} = \sqrt{I_{\text{dc}}^2 + \frac{I_0^2}{2}}$.
     - $i = I_A\sin\omega t + I_B\cos\omega t \implies I_0 = \sqrt{I_A^2 + I_B^2} \implies I_{\text{rms}} = \sqrt{\frac{I_A^2 + I_B^2}{2}}$.

2. **Three Pure AC Elements (Remember "ELI the ICE man" or CIVIL):**
   - **Pure Resistor ($R$):** $V$ and $I$ are **in phase** ($\phi = 0^\circ$). Average power $P = V_{\text{rms}} I_{\text{rms}} = I_{\text{rms}}^2 R$.
   - **Pure Inductor ($L$):** Inductive reactance **$X_L = \omega L = 2\pi f L$** (increases linearly with $f$; $X_L = 0$ for DC!). **Voltage leads current by $90^\circ$** ($\phi = +90^\circ$). Average power $= 0$!
   - **Pure Capacitor ($C$):** Capacitive reactance **$X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$** (hyperbolic decrease with $f$; $X_C = \infty$ for DC—blocks DC!). **Current leads voltage by $90^\circ$** ($\phi = -90^\circ$). Average power $= 0$!

3. **Zero Instantaneous Power / Zero-Current Peak-Voltage Condition:**
   - Whenever instantaneous current is zero while instantaneous voltage is maximum, phase difference is $|\phi| = 90^\circ$—possible for a **pure inductor, pure capacitor, OR pure LC combination** (never a pure resistor!).

4. **Choke Coil (Fluorescent Tube Current Limiter):**
   - A coil of **large inductance $L$** and **small resistance $R$** placed in series with a tube light lowers tube voltage by $\frac{R}{\sqrt{R^2 + \omega^2 L^2}}$ without wasting much heat power (unlike a series resistor, which burns $I^2 R$ continuously!).

5. **Phasor Timing Inside One AC Cycle:**
   - For $i(t) = I_0\sin(\omega t)$:
     - $0 \to I_0$ (zero to peak): $T/4$.
     - $0 \to I_0/2$: $T/12$.
     - **$I_0/2 \to I_0$ (half-peak to peak):** $T/4 - T/12 = T/6 = \frac{\pi}{3\omega}$!
     - $0 \to I_{\text{rms}}$ ($I_0/\sqrt{2}$): $T/8$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr144" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr144r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr144b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr144g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">AC Phasor Phase Leads (R, L, C) &amp; Reactance vs Frequency (ω)</text>
  <!-- Left: 3 mini phasors -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">PHASORS (CCW ROTATION)</text>
  <!-- Pure R -->
  <line x1="40" y1="88" x2="108" y2="88" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arr144g)"/>
  <text x="74" y="79" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">R: V ∥ I (0°)</text>
  <!-- Pure L -->
  <line x1="150" y1="126" x2="212" y2="126" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr144b)"/>
  <line x1="150" y1="126" x2="150" y2="68" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr144r)"/>
  <text x="208" y="140" text-anchor="end" font-size="9" font-weight="bold" fill="#2563EB">I</text>
  <text x="142" y="74" text-anchor="end" font-size="9" font-weight="bold" fill="#DC2626">V_L</text>
  <text x="184" y="96" text-anchor="middle" font-size="8" fill="#B8860B">V leads 90°</text>
  <!-- Pure C -->
  <line x1="56" y1="168" x2="118" y2="168" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr144b)"/>
  <line x1="56" y1="168" x2="56" y2="218" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr144r)"/>
  <text x="114" y="160" text-anchor="end" font-size="9" font-weight="bold" fill="#2563EB">I</text>
  <text x="48" y="216" text-anchor="end" font-size="9" font-weight="bold" fill="#DC2626">V_C</text>
  <text x="128" y="198" text-anchor="middle" font-size="8" fill="#B8860B">I leads 90°</text>
  <text x="150" y="232" text-anchor="middle" font-size="8" fill="#64748B">Sine RMS = I₀/√2 | Ramp RMS = I₀/√3</text>
  <!-- Divider -->
  <line x1="276" y1="36" x2="276" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: X_L and X_C vs omega -->
  <text x="456" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">REACTANCE vs FREQUENCY (ω)</text>
  <line x1="318" y1="194" x2="318" y2="58" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr144)"/>
  <line x1="318" y1="194" x2="606" y2="194" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr144)"/>
  <text x="310" y="64" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">X</text>
  <text x="606" y="210" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">ω</text>
  <!-- X_L linear -->
  <line x1="318" y1="194" x2="574" y2="66" stroke="#DC2626" stroke-width="2.4"/>
  <text x="530" y="76" font-size="9" font-weight="bold" fill="#DC2626">X_L = ωL (linear)</text>
  <!-- X_C hyperbola -->
  <path d="M 332 64 Q 368 158 588 182" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <text x="532" y="170" font-size="9" font-weight="bold" fill="#2563EB">X_C = 1/ωC</text>
  <!-- Resonance crossing -->
  <circle cx="424" cy="141" r="4" fill="#0F9D58"/>
  <line x1="424" y1="141" x2="424" y2="194" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="424" y="209" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">ω₀ = 1/√LC</text>
  <text x="460" y="229" text-anchor="middle" font-size="8" fill="#64748B">DC (ω=0): X_L=0 (short), X_C=∞ (open)</text>
</svg>

#### Formulas, Symbols & Conditions

- **RMS values:** Sine $I_0/\sqrt{2}$; DC+AC $\sqrt{I_{\text{dc}}^2 + I_0^2/2}$; Sawtooth/Ramp $I_0/\sqrt{3}$.
- **Reactances:** $X_L = \omega L = 2\pi fL$; $X_C = \frac{1}{\omega C} = \frac{1}{2\pi fC}$.
- **Peak vs RMS current in pure C:** $I_{\max} = \omega C V_{\max}$, $I_{\text{rms}} = \omega C V_{\text{rms}}$.
- **Choke coil divider:** $V_R = V\frac{R}{\sqrt{R^2 + \omega^2 L^2}}$.

#### Common Mistakes & Traps

- **Reporting RMS when question asks for PEAK (or vice-versa):** Rated AC supplies ("$220\text{ V}, 50\text{ Hz}$") are ALWAYS **RMS**! Peak value is $220\sqrt{2} \approx 311\text{ V}$.
- **Adding RMS values directly for $i = I_{\text{dc}} + I_0\sin\omega t$:** Never write $I_{\text{dc}} + I_0/\sqrt{2}$! Square first, average, then take the square root: $\sqrt{I_{\text{dc}}^2 + I_0^2/2}$!
- **Saying a pure capacitor consumes real average power:** $\cos 90^\circ = 0 \implies P_{\text{avg}} = 0$! Current flowing through it is **wattless current**.
- **Assuming DC + AC cross term is non-zero:** Over a full cycle, $\langle\sin\omega t\rangle = 0$ and $\langle\sin\omega t\cos\omega t\rangle = 0$.

#### JEE Main Speed Shortcuts

- **Quick $50\text{ Hz}$ angular frequency:** $\omega = 2\pi(50) = 100\pi \approx 314\text{ rad/s}$! (So $L = 10\text{ mH} \implies X_L = 3.14\Omega$ instantly!)
- **Fast RMS of $I_A\sin\omega t + I_B\cos\omega t$:** $\sqrt{\frac{I_A^2 + I_B^2}{2}}$.
- **Half-peak to peak time:** $t = \frac{1}{6f} = \frac{\pi}{3\omega}$ (for $50\text{ Hz}$: $3.33\text{ ms}$!).

### Solved Examples (Topic 14.4)

#### Example 1 (Class 10 Foundation — Reading $I_{\text{rms}}$ and $f$)
An AC current is $i = 50\sqrt{2}\sin(100\pi t)\text{ A}$. Find $I_{\text{rms}}$ and frequency $f$.

- **Solution:**
  1. $I_0 = 50\sqrt{2}\text{ A} \implies I_{\text{rms}} = I_0/\sqrt{2} = 50\text{ A}$.
  2. $\omega = 100\pi = 2\pi f \implies f = 50\text{ Hz}$.

#### Example 2 (Concept Check — DC Plus AC RMS Current)
Current $i = 6 + \sqrt{56}\sin(100\pi t + \pi/3)\text{ A}$. Find $I_{\text{rms}}$.

- **Solution:**
  1. $I_{\text{rms}} = \sqrt{6^2 + \frac{(\sqrt{56})^2}{2}} = \sqrt{36 + 28} = \sqrt{64} = 8\text{ A}$.

#### Example 3 (Intermediate — Pure Capacitor Current)
An AC EMF $E = 110\sqrt{2}\sin(100t)\text{ V}$ drives a $2\mu\text{F}$ capacitor. Find $I_{\text{rms}}$ in mA.

- **Solution:**
  1. $V_{\text{rms}} = 110\text{ V}$, $\omega = 100\text{ rad/s}$.
  2. $I_{\text{rms}} = \omega C V_{\text{rms}} = 100(2\times 10^{-6})(110) = 22\times 10^{-3}\text{ A} = 22\text{ mA}$.

#### Example 4 (JEE Main Level — Peak Current in RL Supply)
A $1\text{ H}$ inductor in series with $R = 100\pi\Omega$ connects to $100\pi\text{ V}$ (rms), $50\text{ Hz}$. Find **maximum** current.

- **Solution:**
  1. $X_L = 2\pi(50)(1) = 100\pi\Omega$.
  2. $Z = \sqrt{(100\pi)^2 + (100\pi)^2} = 100\pi\sqrt{2}\Omega$.
  3. $I_{\text{rms}} = \frac{100\pi}{100\pi\sqrt{2}} = \frac{1}{\sqrt{2}}\text{ A} \implies I_{\max} = \sqrt{2}\,I_{\text{rms}} = 1\text{ A}$.

#### Example 5 (JEE Main Level — Ramp Wave RMS Current)
Calculate the RMS value of $i(t) = 12(t/T)\text{ A}$ over one period $0 \le t \le T$.

- **Solution:**
  1. $I_{\text{rms}} = \frac{I_0}{\sqrt{3}} = \frac{12}{\sqrt{3}} = 4\sqrt{3}\text{ A}$.

### Try These (Topic 14.4)

1. **[Conceptual]** The average value of $i = I_0\sin(\omega t)$ over one **complete** cycle is:
a) $I_0$
b) $I_0/\sqrt{2}$
c) $2I_0/\pi$
d) Zero

2. **[Conceptual]** In a purely inductive AC circuit, the phase difference between voltage and current is:
a) $0^\circ$
b) Voltage leads current by $90^\circ$
c) Current leads voltage by $90^\circ$
d) $180^\circ$

3. **[Conceptual]** For a pure capacitor $C$ connected to a DC source ($\omega = 0$), its capacitive reactance $X_C$ is:
a) $0$
b) $\infty$
c) $1/C$
d) $C$

4. **[Conceptual]** The RMS value of $i(t) = 3\sin\omega t + 4\cos\omega t$ is:
a) $5\text{ A}$
b) $7/\sqrt{2}\text{ A}$
c) $5/\sqrt{2}\text{ A}$
d) $2.5\text{ A}$

5. **[Conceptual]** A $220\text{ V}$ AC household supply has peak voltage approximately equal to:
a) $155\text{ V}$
b) $220\text{ V}$
c) $311\text{ V}$
d) $440\text{ V}$

6. **[Conceptual]** A pure inductor of reactance $50\Omega$ is wired across a $100\text{ V}$ rms AC source. The average power consumed over one cycle is:
a) $200\text{ W}$
b) $100\text{ W}$
c) $50\text{ W}$
d) Zero

7. **[Conceptual]** Doubling the frequency of an AC source causes $X_L$ and $X_C$ to change as:
a) Both double
b) $X_L$ doubles, $X_C$ halves
c) $X_L$ halves, $X_C$ doubles
d) Both halve

8. **[Conceptual]** For $V(t) = V_0\sin(100\pi t)$, the shortest time for voltage to rise from $V_0/2$ to $V_0$ is:
a) $5\text{ ms}$
b) $3.33\text{ ms}$
c) $1.67\text{ ms}$
d) $10\text{ ms}$

9. **[Conceptual]** A choke coil used in fluorescent tube fittings has:
a) High resistance, zero inductance
b) High inductance, very small resistance
c) High capacitance, high resistance
d) Zero inductance, zero resistance

10. **[Conceptual]** In a pure capacitive AC circuit with $V = 100\sin(500t)\text{ V}$ and $C = 10\mu\text{F}$, the peak current is:
a) $0.05\text{ A}$
b) $0.5\text{ A}$
c) $2\text{ A}$
d) $5\text{ A}$

11. **[JEE Main 2026 Jan — 28 January Shift 1]** The electric current in a circuit is given as $i = i_0(t/T)$. The RMS current for the period $t = 0$ to $t = T$ is:
a) $i_0/\sqrt{6}$
b) $i_0/2$
c) $i_0/\sqrt{3}$
d) $i_0/\sqrt{2}$

12. **[JEE Main 2025 Apr]** An electric bulb rated $100\text{ W}$–$220\text{ V}$ is connected to an AC source of RMS voltage $220\text{ V}$. The peak value of current through the bulb is:
a) $0.64\text{ A}$
b) $0.45\text{ A}$
c) $2.2\text{ A}$
d) $0.32\text{ A}$

13. **[JEE Main 2025 Apr]** An alternating current is represented by $i = 100\sqrt{2}\sin(100\pi t)\text{ A}$. Its RMS value and frequency are:
a) $100\sqrt{2}\text{ A}, 100\text{ Hz}$
b) $100/\sqrt{2}\text{ A}, 100\text{ Hz}$
c) $100\text{ A}, 50\text{ Hz}$
d) $50\sqrt{2}\text{ A}, 50\text{ Hz}$

14. **[JEE Main 2025 Apr]** An AC current is represented as $i = 5\sqrt{2} + 10\cos(650\pi t + \pi/3)\text{ A}$. Its RMS value is:
a) $50\text{ A}$
b) $100\text{ A}$
c) $10\text{ A}$
d) $5\sqrt{2}\text{ A}$

15. **[JEE Main 2025 Jan]** An alternating current is given by $I = I_A\sin\omega t + I_B\cos\omega t$. The RMS current will be:
a) $|I_A + I_B|/\sqrt{2}$
b) $\sqrt{(I_A^2 + I_B^2)/2}$
c) $\sqrt{I_A^2 + I_B^2}$
d) $\sqrt{I_A^2 + I_B^2}/2$

### Answer Key (Topic 14.4)

1. d
2. b
3. b
4. c
5. c
6. d
7. b
8. b
9. b
10. b
11. c
12. a
13. c
14. c
15. b

### Step-by-Step Solutions (Topic 14.4)

1. **d:** Positive and negative half-cycles cancel identically over a full period.
2. **b:** In a pure inductor, voltage leads current by $\pi/2$ ($90^\circ$).
3. **b:** $X_C = 1/(\omega C) \to \infty$ as $\omega \to 0$ (capacitor blocks steady DC).
4. **c:** Peak amplitude $I_0 = \sqrt{3^2 + 4^2} = 5\text{ A} \implies I_{\text{rms}} = 5/\sqrt{2}\text{ A}$.
5. **c:** $V_0 = 220\sqrt{2} \approx 311\text{ V}$.
6. **d:** Phase difference is $90^\circ$, so $\cos 90^\circ = 0 \implies P_{\text{avg}} = 0$.
7. **b:** $X_L = \omega L \propto f$ doubles; $X_C = 1/(\omega C) \propto 1/f$ halves.
8. **b:** $f = 50\text{ Hz}, T = 20\text{ ms}$. Time from $V_0/2$ to $V_0$ is $T/6 = 20/6 = 3.33\text{ ms}$.
9. **b:** Large $L$ limits AC current via reactance $X_L$ while small $R$ avoids wasting heat power.
10. **b:** $I_0 = \omega C V_0 = 500(10\times 10^{-6})(100) = 0.5\text{ A}$.
11. **c:** $I_{\text{rms}} = \sqrt{\frac{1}{T}\int_0^T i_0^2\frac{t^2}{T^2}\,dt} = \sqrt{\frac{i_0^2}{3}} = \frac{i_0}{\sqrt{3}}$.
12. **a:** $I_{\text{rms}} = P/V = 100/220 \approx 0.455\text{ A} \implies I_0 = 0.455\sqrt{2} \approx 0.64\text{ A}$.
13. **c:** $I_{\text{rms}} = \frac{100\sqrt{2}}{\sqrt{2}} = 100\text{ A}$; $f = \frac{100\pi}{2\pi} = 50\text{ Hz}$.
14. **c:** $I_{\text{rms}} = \sqrt{(5\sqrt{2})^2 + \frac{10^2}{2}} = \sqrt{50 + 50} = \sqrt{100} = 10\text{ A}$.
15. **b:** Peak amplitude is $\sqrt{I_A^2 + I_B^2}$, so $I_{\text{rms}} = \sqrt{\frac{I_A^2 + I_B^2}{2}}$.

---

## Topic 14.5: Series LCR Circuit, Resonance, Power Factor & Transformers

### Full Detailed Explanation

#### Everyday Intuition

Imagine tuning an old FM radio dial until your favorite station snaps in crystal clear: inside the radio sits a **series LCR circuit**! The inductor's push-ahead ($+90^\circ$) and capacitor's pull-back ($-90^\circ$) fight each other head-to-head. At one magic frequency (**resonance**, $X_L = X_C$), they **cancel out completely**, shrinking total impedance to pure resistance $R$ so current surges to its dramatic peak! Meanwhile, outside on power poles, **transformers** step voltage up or down smoothly using Faraday's mutual induction—delivering power safely across entire cities.

#### Step-by-Step Concept Mechanism

1. **Impedance ($Z$) & Phase Angle ($\phi$) of Series LCR:**
   - $V_L$ and $V_C$ point in *opposite* directions ($180^\circ$ apart), perpendicular to $V_R$:
     $$Z = \sqrt{R^2 + (X_L - X_C)^2}, \qquad V = \sqrt{V_R^2 + (V_L - V_C)^2}$$
     $$\tan\phi = \frac{X_L - X_C}{R}, \qquad \cos\phi = \frac{R}{Z} \text{ (Power Factor)}$$
   - If $X_L > X_C$: circuit is inductive ($\phi > 0$, $V$ leads $I$).
   - If $X_C > X_L$: circuit is capacitive ($\phi < 0$, $I$ leads $V$).

2. **Electrical Resonance ($X_L = X_C$):**
   - Requires **BOTH** an inductor and a capacitor!
   - Resonant angular frequency: $\omega_0 = \frac{1}{\sqrt{LC}}$ ($f_0 = \frac{1}{2\pi\sqrt{LC}}$).
   - At resonance: $Z_{\min} = R$, current is **maximum** ($I_0 = V/R$), $\phi = 0^\circ$, **power factor $\cos\phi = 1$**, power dissipation is maximum ($V_{\text{rms}}^2/R$), and $V_L = V_C$ (can exceed source voltage!).

3. **Quality Factor ($Q$ — Sharpness of Resonance):**
   $$Q = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 CR} = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{\omega_0}{\Delta\omega}$$
   Higher $Q$ (smaller $R$, larger $L/C$) means a sharper, more selective resonance peak!

4. **Average Power in AC Circuits & Wattless Current:**
   $$P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}}\cos\phi = I_{\text{rms}}^2 R = \frac{V_{\text{rms}}^2 R}{Z^2}$$
   - Active (useful) current component: $I_{\text{rms}}\cos\phi$.
   - **Wattless (reactive) current component:** $I_{\text{rms}}\sin\phi$ (zero average power!).

5. **Ideal & Real Transformers (AC Only!):**
   - Turns ratio: $\frac{V_s}{V_p} = \frac{N_s}{N_p}$ (step-up: $N_s > N_p$; step-down: $N_s < N_p$).
   - Efficiency: $\eta = \frac{P_{\text{out}}}{P_{\text{in}}} = \frac{V_s I_s}{V_p I_p}$ (for ideal transformer $\eta = 1 \implies \frac{I_s}{I_p} = \frac{N_p}{N_s}$).
   - Resistive load on secondary: $P_{\text{out}} = \frac{V_s^2}{R_s}$. (Transformers **do NOT work on steady DC** because $d\Phi/dt = 0$!)

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr145" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr145g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Series LCR Impedance Triangle &amp; Resonance Current Curve</text>
  <!-- Left: Impedance triangle -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">IMPEDANCE TRIANGLE</text>
  <line x1="60" y1="176" x2="226" y2="176" stroke="#0F9D58" stroke-width="2.6"/>
  <line x1="226" y1="176" x2="226" y2="76" stroke="#DC2626" stroke-width="2.6"/>
  <line x1="60" y1="176" x2="226" y2="76" stroke="#2563EB" stroke-width="2.6"/>
  <text x="143" y="194" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">R</text>
  <text x="234" y="128" font-size="10" font-weight="bold" fill="#DC2626">X_L - X_C</text>
  <text x="130" y="114" text-anchor="end" font-size="10" font-weight="bold" fill="#2563EB">Z = √(R² + X²)</text>
  <text x="98" y="166" font-size="10" font-weight="bold" fill="#B8860B">ϕ</text>
  <text x="150" y="216" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">cosϕ = R/Z | P_avg = V_rms I_rms cosϕ</text>
  <text x="150" y="230" text-anchor="middle" font-size="8" fill="#64748B">Transformer: V_s/V_p = N_s/N_p, η = V_sI_s / V_pI_p</text>
  <!-- Divider -->
  <line x1="306" y1="36" x2="306" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Resonance Curve -->
  <text x="468" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">RESONANCE CURVE (I_0 vs ω)</text>
  <line x1="340" y1="192" x2="340" y2="58" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr145)"/>
  <line x1="340" y1="192" x2="606" y2="192" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr145)"/>
  <text x="332" y="64" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">I₀</text>
  <text x="606" y="208" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">ω</text>
  <!-- Sharp (small R) -->
  <path d="M 352 188 Q 434 184 468 70 Q 502 184 584 188" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <!-- Broad (large R) -->
  <path d="M 352 186 Q 422 170 468 122 Q 514 170 584 186" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="468" y1="70" x2="468" y2="192" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="468" y="208" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">ω₀ = 1/√LC</text>
  <text x="492" y="82" font-size="8" font-weight="bold" fill="#0F9D58">Low R (High Q)</text>
  <text x="518" y="138" font-size="8" fill="#DC2626">High R (Low Q)</text>
  <text x="468" y="227" text-anchor="middle" font-size="8" fill="#64748B">At resonance: Z = R, cosϕ = 1, Q = (1/R)√(L/C)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Impedance & power factor:** $Z = \sqrt{R^2 + (X_L - X_C)^2}$, $\cos\phi = \frac{R}{Z}$.
- **Average power:** $P = V_{\text{rms}} I_{\text{rms}}\cos\phi = \frac{V_{\text{rms}}^2 R}{Z^2}$.
- **Resonance:** $\omega_0 = \frac{1}{\sqrt{LC}}$, $Z = R$, $\cos\phi = 1$, $Q = \frac{1}{R}\sqrt{\frac{L}{C}}$.
- **Transformer:** $\frac{V_s}{V_p} = \frac{N_s}{N_p}$, $\eta = \frac{V_s I_s}{V_p I_p}$, $P_s = \frac{V_s^2}{R_s}$.

#### Common Mistakes & Traps

- **Adding voltages $V_R + V_L + V_C$ directly:** Wrong! Always add as phasors: $V = \sqrt{V_R^2 + (V_L - V_C)^2}$!
- **Using peak $V_0, I_0$ without $\frac{1}{2}$ in $P_{\text{avg}}$:** $P_{\text{avg}} = \frac{1}{2}V_0 I_0\cos\phi = V_{\text{rms}} I_{\text{rms}}\cos\phi$!
- **Confusing $L_{\text{new}}$ change wording:** If $C \to 4C$, $L$ must become $L/4$, meaning it is **reduced BY $\frac{3}{4}L$** (NOT reduced by $\frac{1}{4}L$!).
- **Thinking a single $L$ or $C$ can resonate:** Resonance strictly requires **both** $L$ and $C$ so $X_L = X_C$!

#### JEE Main Speed Shortcuts

- **Direct $P_{\text{avg}}$ from $V_{\text{rms}}, R, Z$:** $P = \frac{V_{\text{rms}}^2 R}{Z^2}$ (saves computing $I_{\text{rms}}$ and $\cos\phi$ separately!).
- **Doubling $\omega$ in an RL circuit starting from $\cos\phi = 1/\sqrt{2}$:** $\tan\phi_1 = 1 \implies \tan\phi_2 = 2 \implies \cos\phi_2 = \frac{1}{\sqrt{1 + 4}} = \frac{1}{\sqrt{5}}$ instantly!
- **Resonant coil $R$ + $L$ DC/AC trick:** DC test gives $R = V_{\text{dc}}/I_{\text{dc}}$; AC test gives $Z = V_{\text{ac}}/I_{\text{ac}}$; then $X_L = \sqrt{Z^2 - R^2}$!

### Solved Examples (Topic 14.5)

#### Example 1 (Class 10 Foundation — Impedance & Power Factor)
A series LCR circuit has $R = 60\Omega, X_L = 70\Omega, X_C = 150\Omega$. Find $Z$ and $\cos\phi$.

- **Solution:**
  1. Net reactance $X = 150 - 70 = 80\Omega$.
  2. $Z = \sqrt{60^2 + 80^2} = 100\Omega$.
  3. Power factor $\cos\phi = R/Z = 60/100 = 0.6$.

#### Example 2 (Concept Check — Real Transformer Output Current)
A step-down transformer steps $2.3\text{ kV}$ down to $230\text{ V}$ with primary current $5\text{ A}$ and efficiency $90\%$. Find secondary current.

- **Solution:**
  1. $P_{\text{out}} = 0.9 \times 2300 \times 5 = 10350\text{ W}$.
  2. $I_s = \frac{10350}{230} = 45\text{ A}$.

#### Example 3 (Intermediate — Series RLC Power from Peak Values)
$V = 20\sin(200\pi t)\text{ V}$ drives $I = 10\sin(200\pi t + \pi/3)\text{ A}$. Find average power dissipated.

- **Solution:**
  1. $P_{\text{avg}} = \frac{1}{2}V_0 I_0\cos\phi = \frac{1}{2}(20)(10)\cos 60^\circ = 100(0.5) = 50\text{ W}$.

#### Example 4 (JEE Main Level — Coil DC + AC Test)
A coil draws $5\text{ A}$ from $20\text{ V}$ DC and $4\text{ A}$ from $20\text{ V}, 50\text{ Hz}$ AC ($\pi = 3$). Find self-inductance $L$.

- **Solution:**
  1. DC: $R = 20/5 = 4\Omega$.
  2. AC: $Z = 20/4 = 5\Omega \implies X_L = \sqrt{5^2 - 4^2} = 3\Omega$.
  3. $L = \frac{X_L}{2\pi f} = \frac{3}{2(3)(50)} = 0.01\text{ H} = 10\text{ mH}$.

#### Example 5 (JEE Main Level — Quality Factor Calculation)
Series LCR has $R = 100\Omega, L = 1\text{ H}, C = 6.25\mu\text{F}$. Find quality factor $Q$.

- **Solution:**
  1. $Q = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{1}{100}\sqrt{\frac{1}{6.25\times 10^{-6}}} = \frac{1}{100}\times \frac{10^3}{2.5} = 4$.

### Try These (Topic 14.5)

1. **[Conceptual]** At electrical resonance in a series LCR circuit, the power factor $\cos\phi$ equals:
a) $0$
b) $0.5$
c) $1/\sqrt{2}$
d) $1$

2. **[Conceptual]** A transformer works exclusively with:
a) Steady DC only
b) AC only
c) Both steady DC and AC equally
d) Electrostatic fields

3. **[Conceptual]** For a series LCR circuit to exhibit electrical resonance, it must contain:
a) Only a resistor
b) Only an inductor
c) Only a capacitor
d) Both an inductor and a capacitor

4. **[Conceptual]** The wattless component of AC current $I_{\text{rms}}$ when phase angle is $\phi$ is:
a) $I_{\text{rms}}\cos\phi$
b) $I_{\text{rms}}\sin\phi$
c) $I_{\text{rms}}\tan\phi$
d) $I_{\text{rms}}$

5. **[Conceptual]** In a series LCR circuit driven at resonance, if resistance $R$ is halved while $L, C, V$ stay fixed, the quality factor $Q$:
a) Halves
b) Stays constant
c) Doubles
d) Quadruples

6. **[Conceptual]** An ideal step-up transformer has turns ratio $N_s / N_p = 5$. If primary carries $10\text{ A}$, secondary current is:
a) $50\text{ A}$
b) $2\text{ A}$
c) $10\text{ A}$
d) $0.5\text{ A}$

7. **[Conceptual]** In a series RL circuit, at angular frequency $\omega_1$ the power factor is $1/\sqrt{2}$. If frequency doubles to $2\omega_1$, the new power factor is:
a) $1/\sqrt{2}$
b) $1/\sqrt{3}$
c) $1/\sqrt{5}$
d) $1/2$

8. **[Conceptual]** An ideal transformer feeds $60\text{ kW}$ to houses at $120\text{ V}$ secondary voltage. The equivalent resistive load $R_s$ on the secondary side is:
a) $240\text{ m}\Omega$
b) $2.4\Omega$
c) $24\Omega$
d) $500\text{ m}\Omega$

9. **[Conceptual]** In a series LCR circuit where $X_L = 40\Omega, X_C = 10\Omega, R = 40\Omega$, the impedance $Z$ is:
a) $90\Omega$
b) $50\Omega$
c) $70\Omega$
d) $10\Omega$

10. **[Conceptual]** Which quantity becomes **maximum** at resonance in a series LCR circuit?
a) Impedance $Z$
b) Phase angle $\phi$
c) Current amplitude $I_0$
d) Net reactance $|X_L - X_C|$

11. **[JEE Main 2026 Jan — 28 January Shift 2]** An inductor stores $16\text{ J}$ of magnetic energy and dissipates $32\text{ W}$ of thermal power when an AC current of $2\text{ A}$ (rms) at $50\text{ Hz}$ flows through it ($\pi = 3.14$). The ratio of inductive reactance to its resistance ($X_L/R$) is:
a) $157$
b) $314$
c) $628$
d) $100$

12. **[JEE Main 2025 Apr]** An inductor of reactance $100\Omega$, a capacitor of reactance $50\Omega$, and a resistor of $50\Omega$ are connected in series with a $10\text{ V}$ (rms), $50\text{ Hz}$ AC source. The average power dissipated is:
a) $0.5\text{ W}$
b) $1\text{ W}$
c) $2\text{ W}$
d) $4\text{ W}$

13. **[JEE Main 2025 Jan]** A series LCR circuit connects to an AC source of fixed EMF. Current amplitude at resonance is $I_0$. If resistance $R$ becomes twice its initial value, current amplitude at resonance becomes:
a) $2I_0$
b) $I_0/2$
c) $I_0$
d) $I_0/\sqrt{2}$

14. **[JEE Main 2025 Jan]** In a series LCR circuit, $R = 300\Omega, C = 25\text{ nF}, L = 100\text{ mH}$. For maximum current, the angular frequency of the AC source is $x\times 10^4\text{ rad/s}$, where $x$ is:
a) $1$
b) $2$
c) $4$
d) $5$

15. **[JEE Main 2024 Jan — 30 January Shift 2]** A power line feeds $2.3\text{ kV}$ to a step-down transformer ($N_p = 3000$ turns) delivering power at $230\text{ V}$. Primary current is $5\text{ A}$ and efficiency is $90\%$. The output (secondary) current is:
a) $50\text{ A}$
b) $45\text{ A}$
c) $40\text{ A}$
d) $25\text{ A}$

### Answer Key (Topic 14.5)

1. d
2. b
3. d
4. b
5. c
6. b
7. c
8. a
9. b
10. c
11. b
12. b
13. b
14. b
15. b

### Step-by-Step Solutions (Topic 14.5)

1. **d:** At resonance $X_L = X_C \implies Z = R \implies \cos\phi = R/Z = 1$.
2. **b:** Mutual induction needs continuously changing flux ($d\Phi/dt \neq 0$), so transformers fail on steady DC.
3. **d:** Resonance requires inductive and capacitive reactances to cancel ($X_L = X_C$).
4. **b:** Out-of-phase reactive component $I_{\text{rms}}\sin\phi$ contributes zero net average power.
5. **c:** $Q = \frac{1}{R}\sqrt{L/C} \propto 1/R$, so halving $R$ doubles $Q$.
6. **b:** Ideal transformer conserves power ($I_s/I_p = N_p/N_s = 1/5$), so $I_s = 10/5 = 2\text{ A}$.
7. **c:** Initially $\tan\phi_1 = \omega_1 L/R = 1$. Doubling $\omega$ gives $\tan\phi_2 = 2 \implies \cos\phi_2 = 1/\sqrt{1 + 4} = 1/\sqrt{5}$.
8. **a:** $R_s = \frac{V_s^2}{P} = \frac{120^2}{60000} = 0.24\Omega = 240\text{ m}\Omega$.
9. **b:** $Z = \sqrt{40^2 + (40 - 10)^2} = \sqrt{1600 + 900} = 50\Omega$.
10. **c:** Minimum impedance $Z = R$ produces maximum current amplitude $I_0 = V_0/R$.
11. **b:** $\frac{1}{2}L(2^2) = 16 \implies L = 8\text{ H}$. $2^2 R = 32 \implies R = 8\Omega$. $X_L = 2(3.14)(50)(8) = 2512\Omega$. Ratio $X_L/R = 2512/8 = 314$.
12. **b:** $Z = \sqrt{50^2 + (100 - 50)^2} = 50\sqrt{2}\Omega$. $P_{\text{avg}} = \frac{10^2\times 50}{(50\sqrt{2})^2} = \frac{5000}{5000} = 1\text{ W}$.
13. **b:** At resonance $I_0 = E_m/R$; doubling $R$ halves current to $I_0/2$.
14. **b:** $\omega_0 = \frac{1}{\sqrt{0.1\times 25\times 10^{-9}}} = \frac{1}{\sqrt{25\times 10^{-10}}} = \frac{1}{5\times 10^{-5}} = 2\times 10^4\text{ rad/s} \implies x = 2$.
15. **b:** $P_s = 0.9(2300)(5) = 230 I_s \implies I_s = 0.9(50) = 45\text{ A}$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Apr]** An inductor of self-inductance $1\text{ H}$ is connected in series with a resistor of $100\pi\Omega$ and an AC supply of $100\pi\text{ V}$ (rms), $50\text{ Hz}$. The maximum current flowing in the circuit is:
a) $0.5\text{ A}$
b) $0.707\text{ A}$
c) $1\text{ A}$
d) $1.41\text{ A}$

2. **[JEE Main 2025 Jan]** Assertion (A): Choke coil is simply a coil having large inductance and small resistance, used with fluorescent mercury tubes to prevent damage from direct mains. Reason (R): By using the choke coil, voltage across the tube drops by factor $R/\sqrt{R^2 + \omega^2 L^2}$. Choose the correct option:
a) (A) is true but (R) is false
b) Both (A) and (R) are true and (R) is the correct explanation of (A)
c) (A) is false but (R) is true
d) Both (A) and (R) are true but (R) is NOT the correct explanation of (A)

3. **[JEE Main 2025 Jan]** A conducting bar moves on two diverging V-shaped conducting rails starting from the vertex at $t = 0$ with constant velocity perpendicular to a uniform magnetic field $B$. If induced EMF scales as $\mathcal{E} \propto t^n$, then $n$ is:
a) $0$
b) $1$
c) $2$
d) $1/2$

4. **[JEE Main 2024 Apr — 04 April Shift 1]** In an AC circuit, instantaneous current is zero when instantaneous voltage is maximum. The source may be connected to: (A) pure inductor, (B) pure capacitor, (C) pure resistor, (D) combination of an inductor and capacitor. Choose the correct option:
a) A, B and C only
b) A and B only
c) B, C and D only
d) A, B and D only

5. **[JEE Main 2024 Apr — 04 April Shift 1]** An alternating current is given by $i = [6 + \sqrt{56}\sin(100\pi t + \pi/3)]\text{ A}$. The RMS value of the current is:
a) $6\text{ A}$
b) $7\text{ A}$
c) $8\text{ A}$
d) $10\text{ A}$

6. **[JEE Main 2024 Apr — 05 April Shift 2]** A series LCR circuit is subjected to an AC signal of $200\text{ V}, 50\text{ Hz}$. If voltage across the inductor ($L = 10\text{ mH}$) is $31.4\text{ V}$, the current in the circuit is:
a) $68\text{ A}$
b) $63\text{ A}$
c) $10\text{ A}$
d) $10\text{ mA}$

7. **[JEE Main 2024 Apr — 06 April Shift 1]** Statement I: In an LCR series circuit, current is maximum at resonance. Statement II: Current in a purely resistive circuit can never be less than that in a series LCR circuit connected to the same voltage source. Choose the correct option:
a) Statement I is false but Statement II is true
b) Statement I is true but Statement II is false
c) Both Statement I and Statement II are true
d) Both Statement I and Statement II are false

8. **[JEE Main 2024 Apr — 06 April Shift 1]** When $100\text{ V}$ DC is applied to an inductor, $5\text{ A}$ flows. When $200\text{ V}$ **peak** AC is applied, its inductive reactance is $20\sqrt{3}\Omega$. Power dissipated in the AC circuit is:
a) $125\text{ W}$
b) $250\text{ W}$
c) $500\text{ W}$
d) $1000\text{ W}$

9. **[JEE Main 2024 Apr — 08 April Shift 1]** An LCR circuit is at resonance with $L, C, R$. Now $R$ is halved keeping all other parameters unchanged. The current amplitude at resonance is now:
a) Zero
b) Same
c) Halved
d) Doubled

10. **[JEE Main 2024 Apr — 08 April Shift 2]** An alternating EMF $E = 110\sqrt{2}\sin(100t)\text{ V}$ is applied to a capacitor of $2\mu\text{F}$. The RMS value of current is:
a) $11\text{ mA}$
b) $22\text{ mA}$
c) $31\text{ mA}$
d) $44\text{ mA}$

11. **[JEE Main 2024 Apr — 09 April Shift 2]** A capacitor of reactance $4\sqrt{3}\Omega$ and resistor of $4\Omega$ are in series across an AC source of peak value $8\sqrt{2}\text{ V}$. Power dissipated in the circuit is:
a) $2\text{ W}$
b) $4\text{ W}$
c) $8\text{ W}$
d) $16\text{ W}$

12. **[JEE Main 2024 Apr — 04 April Shift 2]** A rod of length $60\text{ cm}$ rotates at $20\text{ rad/s}$ about its perpendicular bisector inside a uniform $0.5\text{ T}$ magnetic field parallel to the axis of rotation. Potential difference between the two ends of the rod is:
a) $0\text{ V}$
b) $0.9\text{ V}$
c) $1.8\text{ V}$
d) $3.6\text{ V}$

13. **[JEE Main 2024 Jan — 01 February Shift 1]** In a series LCR circuit, capacitance is changed from $C$ to $4C$. To keep the resonance frequency unchanged, the new inductance should be:
a) Reduced by $\frac{1}{4}L$
b) Increased by $2L$
c) Reduced by $\frac{3}{4}L$
d) Increased to $4L$

14. **[JEE Main 2024 Jan — 01 February Shift 2]** A transformer of efficiency $80\%$ draws $4\text{ kW}$ input power. If secondary voltage is $240\text{ V}$, the current in the secondary coil is:
a) $1.59\text{ A}$
b) $13.33\text{ A}$
c) $1.33\text{ A}$
d) $15.1\text{ A}$

15. **[JEE Main 2024 Jan — 27 January Shift 2]** Primary side of an ideal transformer connects to $230\text{ V}, 50\text{ Hz}$ with turns ratio $N_p : N_s = 10 : 1$. A $46\Omega$ load resistor connects to the secondary side. Power consumed by it is:
a) $12.5\text{ W}$
b) $10.0\text{ W}$
c) $11.5\text{ W}$
d) $12.0\text{ W}$

16. **[JEE Main 2024 Jan — 29 January Shift 2]** In an AC circuit, $V = 100\sin(100t)\text{ V}$ and $I = 100\sin(100t + \pi/3)\text{ mA}$. Average power dissipated in one cycle is:
a) $5\text{ W}$
b) $10\text{ W}$
c) $2.5\text{ W}$
d) $25\text{ W}$

17. **[JEE Main 2024 Jan — 30 January Shift 2]** An alternating voltage $V(t) = 220\sin(100\pi t)\text{ V}$ is applied to a purely resistive load of $50\Omega$. The time taken for the current to rise from half of the peak value to the peak value is:
a) $5\text{ ms}$
b) $3.3\text{ ms}$
c) $7.2\text{ ms}$
d) $2.2\text{ ms}$

18. **[JEE Main 2024 Jan — 31 January Shift 2]** An AC voltage $V = 20\sin(200\pi t)$ applied to a series LCR circuit drives current $I = 10\sin(200\pi t + \pi/3)$. Average power dissipated is:
a) $21.6\text{ W}$
b) $200\text{ W}$
c) $173.2\text{ W}$
d) $50\text{ W}$

19. **[JEE Main 2023 Apr — 08 April Shift 1]** An oscillating LC circuit has $L = 75\text{ mH}$ and $C = 1.2\mu\text{F}$. If maximum charge on the capacitor is $2.7\mu\text{C}$, the maximum current in the circuit is:
a) $3\text{ mA}$
b) $6\text{ mA}$
c) $9\text{ mA}$
d) $12\text{ mA}$

20. **[JEE Main 2023 Apr — 08 April Shift 2]** A series combination of $R = 100\Omega$, $L = 1\text{ H}$, and $C = 6.25\mu\text{F}$ connects to an AC source. The quality factor of the circuit is:
a) $2$
b) $4$
c) $8$
d) $10$

21. **[Practice]** A coil of $50$ turns has flux changing from $0.08\text{ Wb}$ to $0.02\text{ Wb}$ in $0.1\text{ s}$. Magnitude of induced EMF is:
a) $3\text{ V}$
b) $15\text{ V}$
c) $30\text{ V}$
d) $60\text{ V}$

22. **[Practice]** A coil has self-inductance $L = 0.4\text{ H}$. Current drops steadily from $10\text{ A}$ to $0$ in $0.2\text{ s}$. Magnitude of self-induced EMF is:
a) $2\text{ V}$
b) $8\text{ V}$
c) $20\text{ V}$
d) $40\text{ V}$

23. **[Practice]** Two identical coils of $4\text{ H}$ each sit far apart in series. Their equivalent inductance is:
a) $2\text{ H}$
b) $4\text{ H}$
c) $8\text{ H}$
d) $16\text{ H}$

24. **[Practice]** An aeroplane with wingspan $40\text{ m}$ flies horizontally at $250\text{ m/s}$ through vertical component $B_V = 4\times 10^{-5}\text{ T}$. Induced EMF across wingtips is:
a) $0.2\text{ V}$
b) $0.4\text{ V}$
c) $4\text{ V}$
d) $40\text{ V}$

25. **[Practice]** Peak value of AC is $20\text{ A}$. Its mean (average) value over one **half-cycle** is approximately:
a) $14.1\text{ A}$
b) $12.7\text{ A}$
c) $10.0\text{ A}$
d) $0\text{ A}$

26. **[Practice]** In a series LCR circuit, $V_R = 30\text{ V}, V_L = 80\text{ V}, V_C = 40\text{ V}$. The RMS source voltage is:
a) $150\text{ V}$
b) $70\text{ V}$
c) $50\text{ V}$
d) $10\text{ V}$

27. **[Practice]** Inductive reactance of a $0.5\text{ H}$ coil at $\omega = 400\text{ rad/s}$ is:
a) $20\Omega$
b) $200\Omega$
c) $800\Omega$
d) $0.005\Omega$

28. **[Practice]** Capacitive reactance of a $50\mu\text{F}$ capacitor at $\omega = 200\text{ rad/s}$ is:
a) $10\Omega$
b) $50\Omega$
c) $100\Omega$
d) $200\Omega$

29. **[Practice]** An LC circuit resonates at frequency $f$. If both $L$ and $C$ are doubled, the new resonant frequency is:
a) $2f$
b) $f$
c) $f/2$
d) $f/4$

30. **[Practice]** A square loop of resistance $5\Omega$ links flux $0.5\text{ Wb}$. When pulled abruptly out of the field, total charge passing around the loop is:
a) $0.01\text{ C}$
b) $0.1\text{ C}$
c) $1\text{ C}$
d) $2.5\text{ C}$

31. **[Practice]** Current in an $LR$ circuit ($L = 6\text{ H}, R = 3\Omega$) has time constant $\tau$ equal to:
a) $0.5\text{ s}$
b) $2\text{ s}$
c) $9\text{ s}$
d) $18\text{ s}$

32. **[Practice]** Energy stored in a $100\text{ mH}$ inductor carrying $4\text{ A}$ is:
a) $0.4\text{ J}$
b) $0.8\text{ J}$
c) $1.6\text{ J}$
d) $8\text{ J}$

33. **[Practice]** What is the phase angle $\phi$ of a series CR circuit when $R = X_C$?
a) $0^\circ$
b) $30^\circ$
c) $45^\circ$ (current leads voltage)
d) $90^\circ$

34. **[Practice]** A $2\text{ A}$ rms current passes through a series LCR circuit of power factor $0.5$ driven by $100\text{ V}$ rms. The wattless current is:
a) $1\text{ A}$
b) $\sqrt{3}\text{ A}$
c) $2\text{ A}$
d) $0\text{ A}$

35. **[Practice]** An ideal step-up transformer converts $220\text{ V}$ to $2200\text{ V}$. If primary has $100$ turns, the secondary has:
a) $10$ turns
b) $100$ turns
c) $1000$ turns
d) $10000$ turns

36. **[Practice]** Which energy loss in a transformer is minimized by using **laminated** soft-iron core sheets?
a) Copper ($I^2 R$) loss
b) Eddy current loss
c) Flux leakage
d) Mechanical vibration

37. **[Practice]** Eddy currents do NOT occur in:
a) Solid copper disc spinning near a magnet
b) Moving aluminium plate between poles
c) Thin insulating glass sheet moving in a magnetic field
d) Thick iron core of a transformer

38. **[Practice]** An AC generator coil ($100$ turns, $A = 0.02\text{ m}^2$) spins in $B = 0.5\text{ T}$ at $f = 50\text{ Hz}$. Peak EMF is:
a) $50\pi\text{ V}$
b) $100\pi\text{ V}$
c) $200\pi\text{ V}$
d) $25\pi\text{ V}$

39. **[Practice]** Two coils have $M = 0.2\text{ H}$. When current in coil 1 rises at $50\text{ A/s}$, induced EMF magnitude in coil 2 is:
a) $5\text{ V}$
b) $10\text{ V}$
c) $25\text{ V}$
d) $100\text{ V}$

40. **[Practice]** A series LCR circuit is driven below its resonant frequency ($\omega < \omega_0$). The circuit behaves as:
a) Purely resistive
b) Inductive ($V$ leads $I$)
c) Capacitive ($I$ leads $V$)
d) Open circuit with zero current always

### Answer Key (Unit-End Practice Set)

1. c
2. b
3. b
4. d
5. c
6. c
7. c
8. b
9. d
10. b
11. b
12. a
13. c
14. b
15. c
16. c
17. b
18. d
19. c
20. b
21. c
22. c
23. c
24. b
25. b
26. c
27. b
28. c
29. c
30. b
31. b
32. b
33. c
34. b
35. c
36. b
37. c
38. b
39. b
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **c:** $X_L = 2\pi(50)(1) = 100\pi\Omega$. $Z = \sqrt{(100\pi)^2 + (100\pi)^2} = 100\pi\sqrt{2}\Omega$. $I_{\text{rms}} = 1/\sqrt{2}\text{ A} \implies I_{\max} = \sqrt{2}\,I_{\text{rms}} = 1\text{ A}$.
2. **b:** Large $L$ limits current cleanly with minimal heat loss, cutting resistive voltage by $R/\sqrt{R^2 + \omega^2 L^2}$. Both true and (R) explains (A).
3. **b:** Active bar length between diverging rails grows as $l \propto vt$, so $\mathcal{E} = Blv \propto t^1 \implies n = 1$.
4. **d:** Zero $I$ at peak $V$ means $|\phi| = 90^\circ$ (pure $L$, pure $C$, or pure $LC$ combination—never pure $R$).
5. **c:** $I_{\text{rms}} = \sqrt{6^2 + 56/2} = \sqrt{36 + 28} = 8\text{ A}$.
6. **c:** $X_L = 2\pi(50)(10\times 10^{-3}) = 3.14\Omega$. $I = V_L/X_L = 31.4/3.14 = 10\text{ A}$.
7. **c:** At resonance $Z_{\min} = R$, giving maximum current (I true). Since $Z \ge R$ always, $V/R \ge V/Z$ (II true).
8. **b:** DC gives $R = 100/5 = 20\Omega$. $Z = \sqrt{20^2 + (20\sqrt{3})^2} = 40\Omega$. $V_{\text{rms}} = 200/\sqrt{2}\text{ V}$. $P = \frac{V_{\text{rms}}^2 R}{Z^2} = \frac{20000\times 20}{1600} = 250\text{ W}$.
9. **d:** At resonance $I_0 = V_0/R$; halving $R$ doubles current amplitude.
10. **b:** $V_{\text{rms}} = 110\text{ V}$. $I_{\text{rms}} = \omega C V_{\text{rms}} = 100(2\times 10^{-6})(110) = 22\text{ mA}$.
11. **b:** $Z = \sqrt{4^2 + (4\sqrt{3})^2} = 8\Omega$. $V_{\text{rms}} = 8\text{ V}$, $I_{\text{rms}} = 1\text{ A}$, $P = 1^2(4) = 4\text{ W}$.
12. **a:** Symmetrical ends sit at equal distance $L/2$ from pivot, giving equal potentials ($\Delta V = 0$).
13. **c:** Keeping $LC$ constant with $C' = 4C$ requires $L' = L/4$, i.e., reduced **by** $\frac{3}{4}L$.
14. **b:** $P_s = 0.8\times 4000 = 3200\text{ W}$. $I_s = 3200/240 = 13.33\text{ A}$.
15. **c:** $V_s = 230/10 = 23\text{ V}$. $P = V_s^2/R_s = 23^2/46 = 11.5\text{ W}$.
16. **c:** $P = \frac{1}{2}(100)(0.1)\cos 60^\circ = 5\times 0.5 = 2.5\text{ W}$.
17. **b:** $T = 1/50 = 20\text{ ms}$. Rising from $I_0/2$ to $I_0$ takes $T/6 = 20/6 \approx 3.3\text{ ms}$.
18. **d:** $P = \frac{1}{2}(20)(10)\cos 60^\circ = 50\text{ W}$.
19. **c:** $I_m = \frac{Q_m}{\sqrt{LC}} = \frac{2.7\times 10^{-6}}{\sqrt{75\times 10^{-3}\times 1.2\times 10^{-6}}} = \frac{2.7\times 10^{-6}}{3\times 10^{-4}} = 9\text{ mA}$.
20. **b:** $Q = \frac{1}{100}\sqrt{\frac{1}{6.25\times 10^{-6}}} = \frac{1000}{250} = 4$.
21. **c:** $|\mathcal{E}| = N|\Delta\Phi|/\Delta t = 50(0.06)/0.1 = 30\text{ V}$.
22. **c:** $|\mathcal{E}| = L|\Delta I/\Delta t| = 0.4(10/0.2) = 20\text{ V}$.
23. **c:** Series non-coupled inductors add: $4 + 4 = 8\text{ H}$.
24. **b:** $\mathcal{E} = B_V l v = (4\times 10^{-5})(40)(250) = 0.4\text{ V}$.
25. **b:** $I_{\text{avg, half}} = \frac{2I_0}{\pi} = \frac{40}{3.14} \approx 12.7\text{ A}$.
26. **c:** $V = \sqrt{30^2 + (80 - 40)^2} = \sqrt{900 + 1600} = 50\text{ V}$.
27. **b:** $X_L = \omega L = 400(0.5) = 200\Omega$.
28. **c:** $X_C = \frac{1}{\omega C} = \frac{1}{200\times 50\times 10^{-6}} = 100\Omega$.
29. **c:** $f_0 = \frac{1}{2\pi\sqrt{LC}}$; doubling both multiplies $\sqrt{LC}$ by $2$, halving $f_0$ to $f/2$.
30. **b:** $\Delta q = \Delta\Phi/R = 0.5/5 = 0.1\text{ C}$.
31. **b:** $\tau = L/R = 6/3 = 2\text{ s}$.
32. **b:** $U_L = \frac{1}{2}(0.1)(4^2) = 0.8\text{ J}$.
33. **c:** $\tan\phi = -X_C/R = -1 \implies |\phi| = 45^\circ$ (current leads voltage).
34. **b:** $\cos\phi = 0.5 \implies \sin\phi = \sqrt{3}/2$. Wattless current $= I_{\text{rms}}\sin\phi = 2(\sqrt{3}/2) = \sqrt{3}\text{ A}$.
35. **c:** $N_s = N_p(V_s/V_p) = 100(2200/220) = 1000$ turns.
36. **b:** Thin insulated laminations break up circulating eddy current loops, drastically reducing $I^2 R$ core heating.
37. **c:** Insulating glass allows no free-electron currents to swirl.
38. **b:** $\mathcal{E}_0 = NAB(2\pi f) = 100(0.02)(0.5)(100\pi) = 100\pi\text{ V}$.
39. **b:** $|\mathcal{E}_2| = M(dI/dt) = 0.2(50) = 10\text{ V}$.
40. **c:** Below resonance, $X_C = 1/(\omega C) > \omega L = X_L$, so capacitive reactance dominates and $I$ leads $V$.
