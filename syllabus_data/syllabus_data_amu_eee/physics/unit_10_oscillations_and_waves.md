# Unit 10: Oscillations and Waves (Class 11 — Sequence 10 of 19)

## Complete List of AMUEEE Topics in Unit 10

- Topic 10.1: Periodic motion—period, frequency, displacement as a function of time. Periodic functions. Simple harmonic motion (S.H.M.) and its equation; oscillations of a spring—restoring force and force constant; energy in S.H.M.—kinetic and potential energies.
- Topic 10.2: Simple pendulum—derivation of expression for its time period; free, forced and damped oscillations (qualitative ideas only), resonance.
- Topic 10.3: Wave motion. Longitudinal and transverse waves, speed of wave motion. Displacement relation for a progressive wave.
- Topic 10.4: Principle of superposition of waves, reflection of waves, standing waves in strings and organ pipes, fundamental mode and harmonics, Beats, Doppler effect.

---

## Topic 10.1: Periodic Motion, S.H.M. Equation, Oscillations of a Spring, and Energy in S.H.M.

### Full Detailed Explanation

#### Everyday Intuition
Watch a child on a playground swing or a mass bouncing up and down on a spring. It moves back and forth around a middle resting spot (**mean position**). Whenever it moves away from the middle, a pull (**restoring force**) drags it back toward the centre—and the farther it goes, the stronger that pull becomes! That smooth, rhythmic back-and-forth motion is called **Simple Harmonic Motion (S.H.M.)**.

#### Step-by-Step Concept Mechanism
1. **Periodic vs. Oscillatory Motion:**
   - **Periodic motion:** Any motion that repeats itself after a fixed interval of time $T$ (e.g., Earth orbiting the Sun, hands of a clock).
   - **Frequency ($f$ or $\nu$):** Number of complete cycles per second: $f = \frac{1}{T}$ (SI unit: hertz, $\text{Hz}$).
   - **Angular frequency ($\omega$):** $\omega = \frac{2\pi}{T} = 2\pi f$ (SI unit: $\text{rad/s}$).
   - **Oscillatory motion:** To-and-fro periodic motion about a fixed mean position. Every oscillatory motion is periodic, but every periodic motion is NOT oscillatory (e.g., circular motion is periodic, not oscillatory).
2. **Simple Harmonic Motion (S.H.M.) and Its Equation:**
   - Defined by the restoring force law:
$$F = -kx \implies a = -\omega^{2} x$$
     where $\omega = \sqrt{\frac{k}{m}}$. The minus sign means acceleration **always points towards the mean position** ($x = 0$).
   - **Displacement as a function of time:**
$$x(t) = A \sin(\omega t + \phi) \quad \text{or} \quad x(t) = A \cos(\omega t + \phi)$$
     where $A$ is the **amplitude** (maximum displacement) and $\phi$ is the initial phase.
   - **Velocity in S.H.M.:**
$$v = \omega\sqrt{A^{2} - x^{2}}$$
     * At **mean position** ($x = 0$): $v_{\max} = A\omega$ (maximum), $a = 0$.
     * At **extreme positions** ($x = \pm A$): $v = 0$, $a_{\max} = \omega^{2} A$ (maximum).
3. **Oscillations of a Spring:**
   - For a mass $m$ attached to a spring of force constant $k$:
$$T = 2\pi\sqrt{\frac{m}{k}}$$
   - **Cutting a spring:** Force constant $k$ is **inversely proportional to length** ($k \propto \frac{1}{L}$). If a spring of constant $k$ is cut into $n$ equal parts, each part has constant $nk$.
   - **Combinations of springs:**
     * **Series:** $\frac{1}{k_s} = \frac{1}{k_1} + \frac{1}{k_2} + \dots$
     * **Parallel:** $k_p = k_1 + k_2 + \dots$
4. **Energy in S.H.M.:**
   - **Potential Energy:** $U = \frac{1}{2} k x^{2} = \frac{1}{2} m \omega^{2} x^{2}$ (max at extremes, $0$ at mean).
   - **Kinetic Energy:** $K = \frac{1}{2} m \omega^{2} (A^{2} - x^{2})$ (max at mean, $0$ at extremes).
   - **Total Mechanical Energy:** $E = K + U = \frac{1}{2} k A^{2} = \frac{1}{2} m \omega^{2} A^{2}$ (constant!).

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 165" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="165" fill="#ffffff"/>
  <line x1="40" y1="135" x2="320" y2="135" stroke="#0f172a" stroke-width="2"/>
  <line x1="180" y1="135" x2="180" y2="20" stroke="#0f172a" stroke-width="2"/>
  <!-- Total Energy Line -->
  <line x1="65" y1="35" x2="295" y2="35" stroke="#0f172a" stroke-dasharray="4" stroke-width="1.5"/>
  <!-- Potential Energy U (Upward Parabola) -->
  <path d="M 65 35 Q 180 235 295 35" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <!-- Kinetic Energy K (Downward Parabola) -->
  <path d="M 65 135 Q 180 -65 295 135" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="65" y="152" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">-A</text>
  <text x="180" y="152" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">0</text>
  <text x="295" y="152" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">+A</text>
  <text x="190" y="28" font-family="sans-serif" font-size="10" fill="#0f172a">Total E = 1/2 k A^2</text>
  <text x="265" y="95" font-family="sans-serif" font-size="11" fill="#dc2626">U (PE)</text>
  <text x="145" y="65" font-family="sans-serif" font-size="11" fill="#2563eb">K (KE)</text>
</svg>

#### Formulas, Symbols & SI Units
- S.H.M. velocity: $v = \omega\sqrt{A^{2} - x^{2}}$
- S.H.M. acceleration: $a = -\omega^{2} x$
- Spring time period: $T = 2\pi\sqrt{\frac{m}{k}}$
- Total energy: $E = \frac{1}{2} m \omega^{2} A^{2}$
- $A$: Amplitude, SI unit is metre ($\text{m}$).
- $T$: Time period, SI unit is second ($\text{s}$).
- $\omega$: Angular frequency, SI unit is $\text{rad/s}$.
- $k$: Force constant, SI unit is $\text{N/m}$.

#### Common Mistakes & Traps
- **Trap 1:** Thinking the frequency of kinetic energy ($K$) or potential energy ($U$) is the same as the frequency $f$ of S.H.M. **Correction:** Both $K$ and $U$ reach their maximum **twice** in every full oscillation, so their frequency is **$2f$**!
- **Trap 2:** Forgetting that $T = 2\pi\sqrt{m/k}$ for a spring-mass system is **independent of gravity $g$**—it has the exact same time period on Earth, on the Moon, and in space!

#### AMUEEE Speed Shortcuts
- **Two-Position Velocity Formula:** If velocities are $v_1$ and $v_2$ at displacements $x_1$ and $x_2$:
$$\omega = \sqrt{\frac{v_1^{2} - v_2^{2}}{x_2^{2} - x_1^{2}}} \implies T = 2\pi\sqrt{\frac{x_2^{2} - x_1^{2}}{v_1^{2} - v_2^{2}}}$$
- **Equal KE and PE Point:** $K = U$ occurs at $x = \pm\frac{A}{\sqrt{2}} \approx 0.707 A$.

---

### Solved Examples (Topic 10.1)

#### Example 1 (Basic Foundation)
**Question:** A particle executes S.H.M. with amplitude $5\text{ cm}$ and angular frequency $4\text{ rad/s}$. Find its maximum speed and maximum acceleration.
**Solution:**
- Step 1: $v_{\max} = A\omega = 5 \times 4 = 20\text{ cm/s} = 0.2\text{ m/s}$.
- Step 2: $a_{\max} = A\omega^{2} = 5 \times 16 = 80\text{ cm/s}^{2} = 0.8\text{ m/s}^{2}$.

#### Example 2 (Application)
**Question:** A spring of force constant $k$ is cut into two equal halves. If both halves are connected in parallel, what is the new effective force constant?
**Solution:**
- Step 1: Cutting in half doubles each constant: $k_1 = k_2 = 2k$.
- Step 2: In parallel, $k_p = 2k + 2k = 4k$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** At what displacement from the mean position is the kinetic energy of a particle in S.H.M. equal to $3$ times its potential energy?
**Solution:**
- Step 1: $K = 3U \implies E - U = 3U \implies E = 4U$.
- Step 2: $\frac{1}{2}kA^{2} = 4\left(\frac{1}{2}kx^{2}\right) \implies x^{2} = \frac{A^{2}}{4} \implies x = \pm\frac{A}{2}$.

#### Example 4 (Application)
**Question:** A block of mass $0.5\text{ kg}$ is attached to a horizontal light spring of force constant $k = 200\text{ N/m}$. It is pulled $4\text{ cm}$ from its equilibrium position and released from rest. Find (a) the time period of oscillation, (b) the total mechanical energy, and (c) the speed when it passes through $x = 2\text{ cm}$.
**Solution:**
- Step 1: Angular frequency: $\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{200}{0.5}} = \sqrt{400} = 20\text{ rad/s}$.
- Step 2: Time period: $T = \frac{2\pi}{\omega} = \frac{2\pi}{20} = \frac{\pi}{10} \approx 0.314\text{ s}$.
- Step 3: Total energy ($A = 0.04\text{ m}$):
  $$E = \frac{1}{2}kA^{2} = \frac{1}{2}(200)(0.04)^{2} = 100 \times 1.6 \times 10^{-3} = 0.16\text{ J}$$
- Step 4: Speed at $x = 0.02\text{ m}$:
  $$v = \omega\sqrt{A^{2} - x^{2}} = 20\sqrt{0.04^{2} - 0.02^{2}} = 20 \times 0.02\sqrt{3} = 0.4\sqrt{3} \approx 0.693\text{ m/s}$$
- **Answer:** $T = \frac{\pi}{10}\text{ s}$, $E = 0.16\text{ J}$, $v = 0.4\sqrt{3}\text{ m/s}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A particle executes S.H.M. along the x-axis given by $x = 10\sin\!\left(\frac{\pi}{3}t + \frac{\pi}{6}\right)\text{ cm}$. Find the shortest time taken by the particle to move from $x = +5\text{ cm}$ to $x = +5\sqrt{3}\text{ cm}$ while moving in the positive x-direction.
**Solution:**
- Step 1: Here amplitude $A = 10\text{ cm}$, $\omega = \frac{\pi}{3}\text{ rad/s}$, and initial phase $\phi_0 = \frac{\pi}{6}$.
- Step 2: At $x_1 = +5\text{ cm} = \frac{A}{2}$ (moving toward $+A$): $\sin\theta_1 = \frac{1}{2} \implies \theta_1 = \frac{\pi}{6}$ (note $t_1 = 0$!).
- Step 3: At $x_2 = +5\sqrt{3}\text{ cm} = \frac{\sqrt{3}}{2}A$ (moving toward $+A$): $\sin\theta_2 = \frac{\sqrt{3}}{2} \implies \theta_2 = \frac{\pi}{3}$.
- Step 4: Phase difference $\Delta\theta = \theta_2 - \theta_1 = \frac{\pi}{3} - \frac{\pi}{6} = \frac{\pi}{6}$.
- Step 5: Shortest time $\Delta t = \frac{\Delta\theta}{\omega} = \frac{\pi/6}{\pi/3} = 0.5\text{ s}$.
- **Answer:** $0.5\text{ s}$.

---

### "Try These" Questions (Topic 10.1)
1. **[AMUEEE 2015]** The displacement of an object attached to a spring and executing simple harmonic motion is given by $x = 2 \times 10^{-2}\cos(\pi t)\text{ metre}$. The time at which the maximum speed first occurs is:
   a) $0.25\text{ s}$
   b) $0.50\text{ s}$
   c) $0.75\text{ s}$
   d) $0.125\text{ s}$

2. **[AMUEEE 2022]** A particle is executing S.H.M. along a straight line. Its velocities at distances $x_1$ and $x_2$ from the mean position are $v_1$ and $v_2$ respectively. Its time period is:
   a) $2\pi\sqrt{\frac{x_1^{2} + x_2^{2}}{v_1^{2} + v_2^{2}}}$
   b) $2\pi\sqrt{\frac{x_2^{2} - x_1^{2}}{v_1^{2} - v_2^{2}}}$
   c) $2\pi\sqrt{\frac{v_1^{2} + v_2^{2}}{x_1^{2} + x_2^{2}}}$
   d) $2\pi\sqrt{\frac{v_1^{2} - v_2^{2}}{x_1^{2} - x_2^{2}}}$

3. **[AMUEEE 2022]** A spring of force constant $K$ is cut into lengths of ratio $1 : 2 : 3$. They are connected in series and the new force constant is $K'$. If they are connected in parallel and the force constant is $K''$, then $K' : K''$ is:
   a) $1 : 6$
   b) $1 : 9$
   c) $1 : 11$
   d) $1 : 14$

4. **[AMUEEE 2024]** A point A moves with uniform speed along the circumference of a circle of radius $0.36\text{ m}$ and covers $30^{\circ}$ in $0.1\text{ s}$. The perpendicular projection P from A on the diameter MN represents the simple harmonic motion of P. The restoring force per unit mass when P touches M (the extreme) will be:
   a) $100\text{ N}$
   b) $50\text{ N}$
   c) $9.87\text{ N}$
   d) $0.49\text{ N}$

5. **[Practice Question]** If a particle executes S.H.M. with frequency $f$, the frequency of oscillation of its kinetic energy is:
   a) $f/2$
   b) $f$
   c) $2f$
   d) $4f$

6. **[Practice Question]** The phase difference between displacement and acceleration in S.H.M. is:
   a) $0$
   b) $\pi/2$
   c) $\pi$
   d) $2\pi$

7. **[Practice Question]** A spring-mass system has time period $T$ on Earth. If it is taken to the Moon (where $g_{\text{Moon}} = g/6$), its time period will be:
   a) $T$
   b) $\sqrt{6}\,T$
   c) $T/\sqrt{6}$
   d) $6T$

8. **[AMUEEE 2021]** Two point particles revolving on two different circles in clockwise and anticlockwise manner are shown in the figure. They possess different initial positions and time periods. What would be the $x$-coordinates of the particles at time $t$?
   a) $x = -3\sin\frac{\pi}{2}t\text{ cm},\ x = -2\cos\pi t\text{ m}$
   b) $x = -3\cos\frac{\pi}{3}t\text{ cm},\ x = -2\cos\frac{\pi}{4}t\text{ m}$
   c) $x = -3\cos\frac{\pi}{4}t\text{ cm},\ x = -2\sin\frac{\pi}{2}t\text{ m}$
   d) $x = -3\sin\pi t\text{ cm},\ x = -2\cos\frac{\pi}{2}t\text{ m}$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 175" width="380" height="175">
  <rect width="380" height="175" fill="#ffffff" rx="6"/>
  <!-- Circle (a): r=3 cm, T=2 s, clockwise from bottom -->
  <line x1="35" y1="80" x2="145" y2="80" stroke="#64748b" stroke-width="1"/>
  <line x1="90" y1="25" x2="90" y2="135" stroke="#64748b" stroke-width="1"/>
  <circle cx="90" cy="80" r="38" fill="none" stroke="#1e40af" stroke-width="2"/>
  <circle cx="90" cy="118" r="4" fill="#dc2626"/>
  <path d="M 76 116 A 38 38 0 0 1 56 96" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <polygon points="56,96 52,104 61,102" fill="#dc2626"/>
  <text x="90" y="133" font-size="10" text-anchor="middle" fill="#dc2626">t = 0</text>
  <text x="128" y="72" font-size="10" fill="#1e293b">r = 3 cm</text>
  <text x="90" y="150" font-size="11" text-anchor="middle" fill="#0f172a">T = 2 s (CW)</text>
  <text x="90" y="166" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">(a)</text>
  <!-- Circle (b): r=2 m, T=4 s, anticlockwise from left -->
  <line x1="205" y1="80" x2="345" y2="80" stroke="#64748b" stroke-width="1"/>
  <line x1="275" y1="15" x2="275" y2="145" stroke="#64748b" stroke-width="1"/>
  <circle cx="275" cy="80" r="52" fill="none" stroke="#1e40af" stroke-width="2"/>
  <circle cx="223" cy="80" r="4" fill="#dc2626"/>
  <path d="M 225 94 A 52 52 0 0 0 242 120" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <polygon points="242,120 233,119 239,112" fill="#dc2626"/>
  <text x="204" y="76" font-size="10" text-anchor="end" fill="#dc2626">t = 0</text>
  <text x="307" y="72" font-size="10" fill="#1e293b">r = 2 m</text>
  <text x="275" y="154" font-size="11" text-anchor="middle" fill="#0f172a">T = 4 s (ACW)</text>
  <text x="275" y="168" font-size="11" font-weight="bold" text-anchor="middle" fill="#0f172a">(b)</text>
</svg>

9. **[Practice Question]** A particle executes S.H.M. with amplitude $A$ and angular frequency $\omega$. When its displacement is $x = \frac{A}{2}$, the ratio of its potential energy to total energy is:
   a) $\frac{1}{2}$
   b) $\frac{1}{4}$
   c) $\frac{3}{4}$
   d) $\frac{1}{8}$

10. **[Practice Question]** A block of mass $m$ rests between two horizontal springs of constants $k_1$ and $k_2$ attached to rigid walls on opposite sides. The time period of horizontal oscillations of the block is:
   a) $2\pi\sqrt{\frac{m}{k_1 + k_2}}$
   b) $2\pi\sqrt{\frac{m(k_1 + k_2)}{k_1 k_2}}$
   c) $2\pi\sqrt{\frac{m}{|k_1 - k_2|}}$
   d) $2\pi\sqrt{\frac{m}{\sqrt{k_1 k_2}}}$

11. **[Practice Question]** The maximum acceleration of a particle executing S.H.M. is $24\text{ m/s}^{2}$ and its maximum velocity is $6\text{ m/s}$. The amplitude of oscillation is:
   a) $1.0\text{ m}$
   b) $1.5\text{ m}$
   c) $2.0\text{ m}$
   d) $4.0\text{ m}$

12. **[Practice Question]** Which of the following equations represents simple harmonic motion?
   a) $a = -kx^{2}$
   b) $a = +kx$
   c) $a = -kx$
   d) $a = -k/x$

13. **[Practice Question]** Two S.H.M.s of equal frequency and amplitudes $3\text{ cm}$ and $4\text{ cm}$ act along the same line with a phase difference of $\frac{\pi}{2}$. The resultant amplitude is:
   a) $1\text{ cm}$
   b) $5\text{ cm}$
   c) $7\text{ cm}$
   d) $\sqrt{7}\text{ cm}$

14. **[Practice Question]** The shape of the graph between velocity $v$ and displacement $x$ for a particle performing S.H.M. is:
   a) A circle
   b) An ellipse
   c) A parabola
   d) A straight line

15. **[Practice Question]** A vertical spring stretches by $10\text{ cm}$ when a mass $m$ is hung from it. Taking $g = 9.8\text{ m/s}^{2}$, the time period of vertical oscillations of the mass is approximately:
   a) $0.31\text{ s}$
   b) $0.63\text{ s}$
   c) $1.00\text{ s}$
   d) $1.26\text{ s}$

#### Answer Key (Topic 10.1)
1. b
2. b
3. c
4. c
5. c
6. c
7. a
8. d
9. b
10. a
11. b
12. c
13. b
14. b
15. b

#### Step-by-Step Solutions (Topic 10.1)
1. **b:** At $t = 0$, $x = +A$ (extreme). Max speed first occurs at the mean position, which takes $\frac{T}{4}$. Here $\omega = \pi \implies T = \frac{2\pi}{\pi} = 2\text{ s}$. Thus $t = \frac{2}{4} = 0.50\text{ s}$.
2. **b:** From $v_1^{2} = \omega^{2}(A^{2} - x_1^{2})$ and $v_2^{2} = \omega^{2}(A^{2} - x_2^{2})$, subtracting gives $v_1^{2} - v_2^{2} = \omega^{2}(x_2^{2} - x_1^{2}) \implies T = 2\pi\sqrt{\frac{x_2^{2} - x_1^{2}}{v_1^{2} - v_2^{2}}}$.
3. **c:** Total length $= 6$ parts. Individual constants: $k_1 = 6K$, $k_2 = 3K$, $k_3 = 2K$. In series: $K' = K$ (reconnecting the cut pieces gives back the original spring!). In parallel: $K'' = 6K + 3K + 2K = 11K$. Ratio $K' : K'' = 1 : 11$.
4. **c:** $\omega = \frac{\pi/6\text{ rad}}{0.1\text{ s}} = \frac{5\pi}{3}\text{ rad/s}$. At extreme M, restoring force per unit mass $= a_{\max} = \omega^{2} R = \left(\frac{5\pi}{3}\right)^{2}(0.36) = \frac{25\pi^{2}}{9} \times \frac{36}{100} = \pi^{2} \approx 9.87\text{ N/kg}$.
5. **c:** Kinetic energy $K \propto \cos^{2}(\omega t)$ oscillates at twice the frequency: $2f$.
6. **c:** Since $a = -\omega^{2} x$, acceleration is always opposite in direction to displacement (phase difference $= \pi$ rad).
7. **a:** $T = 2\pi\sqrt{m/k}$ is independent of $g$, so it remains $T$.
8. **d:** For circle (a), $r = 3\text{ cm}$, $T = 2\text{ s} \implies \omega_a = \frac{2\pi}{2} = \pi\text{ rad/s}$. Starting at the bottom ($-y$ axis) and rotating clockwise toward $-x$, the projection on the x-axis is $x = -3\sin(\pi t)\text{ cm}$. For circle (b), $r = 2\text{ m}$, $T = 4\text{ s} \implies \omega_b = \frac{2\pi}{4} = \frac{\pi}{2}\text{ rad/s}$. Starting on the negative x-axis ($-2, 0$) and moving anticlockwise, $x = -2\cos\!\left(\frac{\pi}{2}t\right)\text{ m}$.
9. **b:** Potential energy $U = \frac{1}{2}k x^{2}$ and total energy $E = \frac{1}{2}kA^{2}$, so $\frac{U}{E} = \frac{x^{2}}{A^{2}} = \left(\frac{1}{2}\right)^{2} = \frac{1}{4}$.
10. **a:** When displaced by $x$, one spring pushes and the other pulls with total restoring force $F = -(k_1 + k_2)x$. They act in parallel, so $k_{\text{eff}} = k_1 + k_2$ and $T = 2\pi\sqrt{\frac{m}{k_1 + k_2}}$.
11. **b:** $\omega = \frac{a_{\max}}{v_{\max}} = \frac{24}{6} = 4\text{ rad/s}$. Then $A = \frac{v_{\max}}{\omega} = \frac{6}{4} = 1.5\text{ m}$.
12. **c:** S.H.M. is defined by restoring acceleration linearly proportional to displacement and oppositely directed: $a = -\omega^{2}x$ (i.e., $a = -kx$ with $k > 0$).
13. **b:** $A = \sqrt{A_1^{2} + A_2^{2} + 2A_1 A_2\cos\phi} = \sqrt{3^{2} + 4^{2} + 0} = 5\text{ cm}$.
14. **b:** From $v^{2} = \omega^{2}(A^{2} - x^{2})$, we get $\frac{x^{2}}{A^{2}} + \frac{v^{2}}{(\omega A)^{2}} = 1$, which is an ellipse.
15. **b:** At equilibrium $mg = kx_0 \implies \frac{m}{k} = \frac{x_0}{g} = \frac{0.1}{9.8}$. Thus $T = 2\pi\sqrt{\frac{x_0}{g}} = 2\pi\sqrt{\frac{0.1}{9.8}} \approx 0.63\text{ s}$.

---

## Topic 10.2: Simple Pendulum; Free, Forced & Damped Oscillations, and Resonance

### Full Detailed Explanation

#### Everyday Intuition
When you push a child on a swing, you naturally push at the exact rhythm of the swing. If you push at that matching rhythm, the swing goes higher and higher with tiny effort—that is **Resonance**! If you stop pushing, air resistance gradually slows the swing down until it stops—that is **Damped Oscillation**.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Simple Pendulum (T = 2π√(L/g)) &amp;amp; Resonance Amplitude Curve" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u10t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u10t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u10t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u10t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u10t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="222" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Simple Pendulum (T = 2π√(L/g)) &amp;amp; Resonance Amplitude Curve</text>
  <line x1="100" y1="54" x2="220" y2="54" stroke="currentColor" stroke-width="2.5"/>
  <line x1="160" y1="54" x2="160" y2="178" stroke="#64748B" stroke-dasharray="4,4"/>
  <line x1="160" y1="54" x2="215" y2="156" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="215" cy="156" r="14" fill="#B8860B" fill-opacity="0.25" stroke="#B8860B" stroke-width="2"/>
  <line x1="215" y1="170" x2="215" y2="205" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u10t2)"/>
  <line x1="215" y1="156" x2="175" y2="176" stroke="#DC2626" stroke-width="2" marker-end="url(#ar-u10t2)"/>
  <text x="175" y="106" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#B8860B">θ</text>
  <text x="196" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">L</text>
  <text x="166" y="190" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">mg sin θ</text>
  <text x="160" y="216" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">T = 2π√(L/g) (indep. of m)</text>
  <!-- Resonance curve -->
  <line x1="330" y1="184" x2="595" y2="184" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u10t2)"/>
  <line x1="330" y1="184" x2="330" y2="52" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u10t2)"/>
  <path d="M 340 176 Q 435 168 462 66 Q 490 168 585 178" fill="none" stroke="#DC2626" stroke-width="2.5"/>
  <path d="M 340 178 Q 435 172 462 126 Q 490 172 585 180" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="5,3"/>
  <line x1="462" y1="66" x2="462" y2="184" stroke="#B8860B" stroke-dasharray="4,3"/>
  <text x="462" y="198" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">ω = ω₀ (Resonance)</text>
  <text x="515" y="78" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">Low damping</text>
  <text x="515" y="128" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">High damping</text>
  <text x="322" y="60" font-family="system-ui,sans-serif" font-size="10" text-anchor="end" fill="currentColor">Amp</text>
</svg>

1. **Simple Pendulum:**
   - For small angular displacement $\theta$, the restoring torque is $\tau = -mg L \sin\theta \approx -mg L \theta$, giving $a = -\left(\frac{g}{L}\right)x$.
   - Comparing with $a = -\omega^{2} x$ gives $\omega = \sqrt{\frac{g}{L}}$, so:
$$T = 2\pi\sqrt{\frac{L}{g}}$$
   - **Seconds Pendulum:** A pendulum whose time period is exactly **$T = 2\text{ s}$** (on Earth, $L \approx 1\text{ m}$).
2. **Pendulum in Accelerating Frames (Effective Gravity $g_{\text{eff}}$):**
   - Lift accelerating **upward** at $a$: $g_{\text{eff}} = g + a \implies T = 2\pi\sqrt{\frac{L}{g + a}}$.
   - Lift accelerating **downward** at $a$: $g_{\text{eff}} = g - a \implies T = 2\pi\sqrt{\frac{L}{g - a}}$.
   - Trolley accelerating **horizontally** at $a$: $g_{\text{eff}} = \sqrt{g^{2} + a^{2}} \implies T = 2\pi\sqrt{\frac{L}{\sqrt{g^{2} + a^{2}}}}$.
   - **Freely falling lift / Satellite:** $g_{\text{eff}} = 0 \implies T = \infty$ (pendulum does not oscillate).
3. **Free, Damped, and Forced Oscillations & Resonance:**
   - **Free oscillations:** System oscillates at its own **natural frequency** $f_0$ with constant amplitude (no friction).
   - **Damped oscillations:** Amplitude decreases exponentially with time due to resistive forces (friction/air drag).
   - **Forced oscillations:** System is driven by an external periodic force of frequency $f_d$.
   - **Resonance:** Special case of forced oscillation when **driving frequency equals natural frequency ($f_d = f_0$)**, causing the amplitude to become **maximum**!

#### Formulas, Symbols & SI Units
- Simple pendulum time period: $T = 2\pi\sqrt{\frac{L}{g_{\text{eff}}}}$
- Physical pendulum time period: $T = 2\pi\sqrt{\frac{I}{mgd}}$
- $L$: Effective length of pendulum (from pivot to centre of mass of bob), SI unit is metre ($\text{m}$).
- $g_{\text{eff}}$: Effective acceleration due to gravity, SI unit is $\text{m/s}^{2}$.

#### Common Mistakes & Traps
- **Trap 1:** Thinking a heavier bob makes a simple pendulum swing faster or slower. **Correction:** $T = 2\pi\sqrt{L/g}$ is **completely independent of the mass** of the bob!
- **Trap 2:** Forgetting to take the square root of $g^{2} + a^{2}$ in a horizontally accelerating trolley ($g_{\text{eff}} = \sqrt{g^{2} + a^{2}}$, so $T$ has a fourth root: $(g^{2} + a^{2})^{1/4}$ in the denominator!).

#### AMUEEE Speed Shortcuts
- **Moving Suspension Point ($y = c t^{2}$):** Differentiating twice gives upward acceleration $a = \frac{d^{2}y}{dt^{2}} = 2c$. Thus $g_{\text{eff}} = g + 2c$, and:
$$\frac{T_1}{T_2} = \sqrt{\frac{g + 2c}{g}}$$
  *(This exact pattern appeared in AMUEEE 2017 and AMUEEE 2021!)*

---

### Solved Examples (Topic 10.2)

#### Example 1 (Basic Foundation)
**Question:** If the length of a simple pendulum is increased by $4$ times, what happens to its time period?
**Solution:**
- Step 1: $T \propto \sqrt{L} \implies T' = \sqrt{4}\,T = 2T$ (doubles).

#### Example 2 (Application)
**Question:** A simple pendulum has a time period of $2\text{ s}$ on Earth. What will be its time period on a planet where $g$ is $1/4$ that of Earth?
**Solution:**
- Step 1: $T \propto \frac{1}{\sqrt{g}} \implies T' = T\sqrt{\frac{g}{g/4}} = 2 \times 2 = 4\text{ s}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** The length of a simple pendulum is increased by $4\%$. Find the percentage change in its time period.
**Solution:**
- Step 1: Since $T \propto L^{1/2}$, $\frac{\Delta T}{T}\% = \frac{1}{2}\left(\frac{\Delta L}{L}\%\right) = \frac{1}{2}(4\%) = +2\%$.

#### Example 4 (Application)
**Question:** A simple pendulum of length $1.0\text{ m}$ oscillates inside an elevator that accelerates downward at $a = 2.0\text{ m/s}^{2}$. Taking $g = 10\text{ m/s}^{2}$, calculate the time period of the pendulum.
**Solution:**
- Step 1: In a frame accelerating downward with magnitude $a$, the effective gravitational acceleration is:
  $$g_{\text{eff}} = g - a = 10 - 2 = 8\text{ m/s}^{2}$$
- Step 2: Substitute into the pendulum formula:
  $$T = 2\pi\sqrt{\frac{L}{g_{\text{eff}}}} = 2\pi\sqrt{\frac{1.0}{8}} = \frac{2\pi}{2\sqrt{2}} = \frac{\pi}{\sqrt{2}} \approx 2.22\text{ s}$$
- Notice the period increases relative to the stationary value ($2\pi/\sqrt{10} \approx 1.99\text{ s}$).
- **Answer:** $\frac{\pi}{\sqrt{2}}\text{ s} \approx 2.22\text{ s}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A simple pendulum has time period $2\text{ s}$ on Earth. If the temperature rises such that its metallic wire expands by $0.2\%$, how many seconds will the pendulum clock lose or gain in one day ($86400\text{ s}$)?
**Solution:**
- Step 1: For small fractional change in length $\frac{\Delta L}{L} = +0.2\% = 2 \times 10^{-3}$, since $T \propto L^{1/2}$:
  $$\frac{\Delta T}{T} = \frac{1}{2}\frac{\Delta L}{L} = +0.1\% = +10^{-3}$$
- Step 2: Since $T$ increases, each tick takes longer, so the clock runs **slow** (loses time).
- Step 3: Time lost in one day:
  $$\Delta t = \frac{\Delta T}{T} \times 86400\text{ s} = 10^{-3} \times 86400 = 86.4\text{ s}$$
- **Answer:** Loses $86.4\text{ s}$ per day.

---

### "Try These" Questions (Topic 10.2)
1. **[AMUEEE 2017]** A simple pendulum has time period $T_1$. The point of suspension is now moved upward according to the relation $y = k t^{2}$ ($k = 1\text{ m/s}^{2}$), where $y$ is the vertical displacement. The time period now becomes $T_2$. The ratio $\frac{T_1^{2}}{T_2^{2}}$ is ($g = 10\text{ m/s}^{2}$):
   a) $\frac{5}{6}$
   b) $\frac{6}{5}$
   c) $1$
   d) $\frac{4}{5}$

2. **[AMUEEE 2021]** A simple pendulum has time period $T$. The point of suspension is now moved upward according to the relation $y = c t^{2} + t$ ($c = 2\text{ m/s}^{2}$) where $y$ is the vertical displacement. The time period now is $T'$; the ratio $T / T'$ is (Take $g = 10\text{ m/s}^{2}$):
   a) $\sqrt{\frac{4}{10}}$
   b) $\sqrt{\frac{10}{4}}$
   c) $\sqrt{\frac{10}{14}}$
   d) $\sqrt{\frac{14}{10}}$

3. **[AMUEEE 2022]** A simple pendulum is suspended from the roof of a trolley which moves in a horizontal direction with an acceleration $a$. What will be the time period of the pendulum?
   a) $T = 2\pi\sqrt{\frac{l}{g}}$
   b) $T = 2\pi\sqrt{\frac{l}{g - a}}$
   c) $T = 2\pi\sqrt{\frac{l}{g + a}}$
   d) $T = 2\pi\sqrt{\frac{l}{\sqrt{g^{2} + a^{2}}}}$

4. **[AMUEEE 2023]** The length of a seconds pendulum is $1\text{ m}$ on Earth. If the mass and diameter of another planet are both doubled compared to Earth, then the length of the seconds pendulum on that planet becomes:
   a) $0.5\text{ m}$
   b) $1\text{ m}$
   c) $1.5\text{ m}$
   d) $2\text{ m}$

5. **[Practice Question]** Resonance occurs in a forced oscillation when the driving frequency is:
   a) Zero
   b) Much less than the natural frequency
   c) Equal to the natural frequency
   d) Much greater than the natural frequency

6. **[Practice Question]** A hollow metallic sphere is filled with water and hung as a simple pendulum. If water slowly leaks out from a tiny hole at the bottom, the time period of the pendulum:
   a) Continuously increases
   b) Continuously decreases
   c) First increases, then decreases back to original
   d) Remains constant

7. **[Practice Question]** The time period of a simple pendulum inside an orbiting artificial satellite is:
   a) $0$
   b) $2\text{ s}$
   c) $\infty$
   d) $1\text{ s}$

8. **[AMUEEE Pattern Practice]** A simple pendulum of length $L$ and bob mass $m$ carrying a positive charge $+q$ oscillates in a uniform vertically downward electric field $E$. Its time period is:
   a) $2\pi\sqrt{\frac{L}{g}}$
   b) $2\pi\sqrt{\frac{L}{g + qE/m}}$
   c) $2\pi\sqrt{\frac{L}{g - qE/m}}$
   d) $2\pi\sqrt{\frac{L}{\sqrt{g^{2} + (qE/m)^{2}}}}$

9. **[Practice Question]** Two simple pendulums of lengths $1\text{ m}$ and $16\text{ m}$ start oscillating in phase at $t = 0$. The ratio of their time periods $T_1 : T_2$ is:
   a) $1 : 16$
   b) $1 : 4$
   c) $4 : 1$
   d) $1 : 2$

10. **[Practice Question]** For a simple pendulum of very large length $L \to \infty$ (much greater than Earth's radius $R_E$), the maximum possible time period near Earth's surface is approximately:
   a) $42\text{ min}$
   b) $84.6\text{ min}$
   c) $24\text{ h}$
   d) $\infty$

11. **[Practice Question]** In a damped oscillation, the amplitude decreases with time $t$ as:
   a) $A_0 e^{-bt/(2m)}$
   b) $A_0 e^{+bt/(2m)}$
   c) $A_0 \sin(bt/m)$
   d) $\frac{A_0}{1 + bt}$

12. **[Practice Question]** The quality factor ($Q$-factor) of a lightly damped oscillator is larger when the damping constant $b$ is:
   a) Very large
   b) Very small
   c) Equal to $m$
   d) Independent of $b$

13. **[Practice Question]** A seconds pendulum is moved from the equator to a pole (where $g$ is slightly greater). Its time period:
   a) Increases slightly
   b) Decreases slightly
   c) Remains exactly $2\text{ s}$
   d) Becomes $4\text{ s}$

14. **[Practice Question]** The length of a simple pendulum is doubled and the mass of its bob is quadrupled. Its new time period becomes:
   a) $2\sqrt{2}\,T$
   b) $2T$
   c) $\sqrt{2}\,T$
   d) $4T$

15. **[Practice Question]** A uniform rod of length $L$ is suspended at one end as a physical pendulum. Its equivalent simple pendulum length is:
   a) $\frac{L}{2}$
   b) $\frac{2L}{3}$
   c) $\frac{3L}{4}$
   d) $L$

#### Answer Key (Topic 10.2)
1. b
2. d
3. d
4. a
5. c
6. c
7. c
8. b
9. b
10. b
11. a
12. b
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 10.2)
1. **b:** Upward acceleration $a = \frac{d^{2}y}{dt^{2}} = 2k = 2\text{ m/s}^{2}$. $g_{\text{eff}} = g + a = 12\text{ m/s}^{2}$. Thus $\frac{T_1^{2}}{T_2^{2}} = \frac{g_{\text{eff}}}{g} = \frac{12}{10} = \frac{6}{5}$.
2. **d:** Upward acceleration $a = \frac{d^{2}y}{dt^{2}} = 2c = 4\text{ m/s}^{2}$. $g_{\text{eff}} = 10 + 4 = 14\text{ m/s}^{2}$. Thus $\frac{T}{T'} = \sqrt{\frac{14}{10}}$.
3. **d:** Horizontal acceleration $a$ combines perpendicularly with $g$ to give $g_{\text{eff}} = \sqrt{g^{2} + a^{2}}$, so $T = 2\pi\sqrt{\frac{l}{\sqrt{g^{2} + a^{2}}}}$.
4. **a:** $g_p = \frac{G(2M)}{(2R)^{2}} = \frac{g}{2}$. For a seconds pendulum ($T = 2\text{ s}$ constant), $L \propto g \implies L_p = \frac{L}{2} = 0.5\text{ m}$.
5. **c:** Resonance occurs when driving frequency matches natural frequency ($f_d = f_0$).
6. **c:** As water leaks out, the centre of mass first lowers (effective length $L$ increases $\implies T$ increases). When almost empty, the CM rises back to the sphere's centre ($L$ returns to original $\implies T$ decreases back to original).
7. **c:** Inside a satellite, $g_{\text{eff}} = 0$, so $T = 2\pi\sqrt{L/0} = \infty$.
8. **b:** The downward electrostatic force $qE$ adds to weight $mg$, so effective acceleration is $g_{\text{eff}} = g + \frac{qE}{m}$. Therefore $T = 2\pi\sqrt{\frac{L}{g + qE/m}}$.
9. **b:** $T \propto \sqrt{L}$, so $\frac{T_1}{T_2} = \sqrt{\frac{1}{16}} = \frac{1}{4}$.
10. **b:** Accounting for radial gravity, $T = 2\pi\sqrt{\frac{1}{g\left(\frac{1}{L} + \frac{1}{R_E}\right)}}$. As $L \to \infty$, $T \to 2\pi\sqrt{\frac{R_E}{g}} \approx 84.6\text{ min}$.
11. **a:** For linear viscous damping $F_d = -bv$, the solution is $x(t) = A_0 e^{-bt/(2m)}\cos(\omega^{\prime}t + \phi)$, so the amplitude decays exponentially as $A_0 e^{-bt/(2m)}$.
12. **b:** $Q = \frac{\sqrt{km}}{b} = \frac{m\omega_0}{b}$; smaller damping gives a sharper resonance peak and larger $Q$-factor.
13. **b:** Since $T = 2\pi\sqrt{L/g}$ and $g_{\text{pole}} > g_{\text{equator}}$, $T$ decreases slightly (the clock runs fast).
14. **c:** Time period is independent of bob mass $m$ and proportional to $\sqrt{L}$, so doubling $L$ changes $T$ to $\sqrt{2}\,T$.
15. **b:** For a rod pivoted at one end, $I = \frac{mL^{2}}{3}$ and $d = \frac{L}{2}$. Equivalent length $L_{\text{eq}} = \frac{I}{md} = \frac{L^{2}/3}{L/2} = \frac{2L}{3}$.

---

## Topic 10.3: Wave Motion, Longitudinal & Transverse Waves, Speed of Wave Motion, and Progressive Wave Equation

### Full Detailed Explanation

#### Everyday Intuition
Drop a pebble into a quiet pond—ripples spread outward in circles. Look closely at a floating leaf on the water: the leaf simply bobs up and down in place while the wave moves forward! A **Wave** transfers **energy and momentum** from one place to another **without transferring matter**.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Transverse Progressive Wave: y = A sin(ωt − kx) &amp;amp; Wave Speed v = fλ" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u10t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u10t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u10t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u10t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u10t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Transverse Progressive Wave: y = A sin(ωt − kx) &amp;amp; Wave Speed v = fλ</text>
  <line x1="55" y1="122" x2="585" y2="122" stroke="currentColor" stroke-width="1.5" marker-end="url(#ak-u10t3)"/>
  <line x1="70" y1="190" x2="70" y2="52" stroke="currentColor" stroke-width="1.5" marker-end="url(#ak-u10t3)"/>
  <path d="M 70 122 Q 130 48 190 122 T 310 122 T 430 122 T 550 122" fill="none" stroke="#2563EB" stroke-width="2.8"/>
  <line x1="130" y1="84" x2="130" y2="122" stroke="#DC2626" stroke-width="2" marker-start="url(#ar-u10t3)" marker-end="url(#ar-u10t3)"/>
  <text x="140" y="106" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">A</text>
  <line x1="130" y1="68" x2="370" y2="68" stroke="#B8860B" stroke-width="2" marker-start="url(#ag-u10t3)" marker-end="url(#ag-u10t3)"/>
  <text x="250" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">Wavelength λ</text>
  <line x1="470" y1="90" x2="535" y2="90" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u10t3)"/>
  <text x="502" y="82" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">v = ω/k = fλ</text>
  <text x="320" y="200" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">String: v = √(T/μ)   |   Gas (Laplace): v = √(γP/ρ)   |   k = 2π/λ,  Δφ = (2π/λ)Δx</text>
</svg>

1. **Transverse vs. Longitudinal Waves:**
   - **Transverse wave:** Particles vibrate **perpendicular** to the direction of wave travel (e.g., waves on a stretched string, light/EM waves). Travels through solids and liquid surfaces.
   - **Longitudinal wave:** Particles vibrate **parallel** to the direction of wave travel, forming alternating **compressions** (high pressure) and **rarefactions** (low pressure) (e.g., **sound waves** in air). Travels through solids, liquids, and gases.
2. **Speed of Wave Motion:**
   - Universal wave relation: $v = f\lambda = \frac{\omega}{k}$.
   - **Transverse wave on a stretched string:** $v = \sqrt{\frac{T}{\mu}}$ (where $T$ = tension, $\mu$ = mass per unit length).
   - **Sound wave in a gas (Laplace's formula):**
$$v = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\frac{\gamma R T}{M}}$$
     * **Effect of Pressure:** At constant temperature, speed of sound is **independent of pressure**!
     * **Effect of Temperature:** $v \propto \sqrt{T}$ (sound travels faster on a hot day!).
3. **Displacement Relation for a Plane Progressive Wave:**
   - Travelling in the **$+x$ direction**:
$$y(x, t) = A\sin(\omega t - kx + \phi) \quad \text{or} \quad y(x, t) = A\sin\left[2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right)\right]$$
   - Travelling in the **$-x$ direction**: $y(x, t) = A\sin(\omega t + kx + \phi)$.
   - Here, angular frequency $\omega = \frac{2\pi}{T} = 2\pi f$ and wave number $k = \frac{2\pi}{\lambda}$.
   - **General condition for ANY progressive wave:** It must be a function of $(x \pm vt)$, i.e., $y = f(x - vt)$ or $f(x + vt)$.

#### Formulas, Symbols & SI Units
- Wave speed: $v = f\lambda = \frac{\omega}{k}$
- String wave speed: $v = \sqrt{\frac{T}{\mu}}$
- Sound speed in gas: $v = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\frac{\gamma RT}{M}}$
- Phase difference & path difference: $\Delta\phi = \frac{2\pi}{\lambda} \Delta x$
- $\lambda$: Wavelength, SI unit is metre ($\text{m}$).
- $k$: Propagation constant (wave number), SI unit is $\text{m}^{-1}$.

#### Common Mistakes & Traps
- **Trap 1:** Confusing **wave velocity** ($v = \omega/k$, constant) with **particle velocity** ($v_p = \frac{\partial y}{\partial t}$, varies sinusoidally up to $A\omega$).
- **Trap 2:** Forgetting that in $y = A\sin(\omega t - kx)$, a **minus sign** between $t$ and $x$ means the wave travels in the **$+x$ direction**, and a **plus sign** means the **$-x$ direction**!

#### AMUEEE Speed Shortcuts
- **Instant Wave Parameters from $y = A\sin(\omega t - kx)$:**
  - Wave speed $v = \frac{\text{coefficient of } t}{\text{coefficient of } x}$!
  - Wavelength $\lambda = \frac{2\pi}{\text{coefficient of } x}$!
  - Frequency $f = \frac{\text{coefficient of } t}{2\pi}$!

---

### Solved Examples (Topic 10.3)

#### Example 1 (Basic Foundation)
**Question:** A progressive wave is given by $y = 5\sin(100\pi t - 2\pi x)\text{ cm}$, where $x$ is in metres and $t$ in seconds. Find its frequency, wavelength, and wave speed.
**Solution:**
- Step 1: $f = \frac{100\pi}{2\pi} = 50\text{ Hz}$.
- Step 2: $\lambda = \frac{2\pi}{2\pi} = 1\text{ m}$.
- Step 3: $v = \frac{100\pi}{2\pi} = 50\text{ m/s}$.

#### Example 2 (Application)
**Question:** The speed of sound in air at $0^{\circ}\text{C}$ ($273\text{ K}$) is $332\text{ m/s}$. At what temperature will it become $664\text{ m/s}$?
**Solution:**
- Step 1: $v \propto \sqrt{T} \implies T_2 = 4 T_1 = 4 \times 273 = 1092\text{ K} = 819^{\circ}\text{C}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** What is the phase difference between two points separated by $\frac{\lambda}{4}$ along a progressive wave?
**Solution:**
- Step 1: $\Delta\phi = \frac{2\pi}{\lambda}\Delta x = \frac{2\pi}{\lambda}\left(\frac{\lambda}{4}\right) = \frac{\pi}{2}\text{ rad}$.

#### Example 4 (Application)
**Question:** A steel wire of length $2.0\text{ m}$ and mass $10\text{ g}$ is stretched under a tension of $80\text{ N}$. Calculate the speed of transverse waves along the wire.
**Solution:**
- Step 1: Linear mass density:
  $$\mu = \frac{m}{L} = \frac{10 \times 10^{-3}\text{ kg}}{2.0\text{ m}} = 5.0 \times 10^{-3}\text{ kg/m}$$
- Step 2: Speed of transverse wave on a stretched string:
  $$v = \sqrt{\frac{T}{\mu}} = \sqrt{\frac{80}{5.0 \times 10^{-3}}} = \sqrt{16000} = 40\sqrt{10} \approx 126.5\text{ m/s}$$
- **Answer:** $40\sqrt{10}\text{ m/s} \approx 126.5\text{ m/s}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A transverse wave travels along a string according to $y(x,t) = 0.04\sin(40\pi t + 2\pi x)\text{ m}$. Find (a) the direction of wave propagation, (b) the wave speed, and (c) the maximum transverse particle velocity.
**Solution:**
- Step 1: Compare with $y = A\sin(\omega t + kx)$: $A = 0.04\text{ m}$, $\omega = 40\pi\text{ rad/s}$, $k = 2\pi\text{ m}^{-1}$.
- Step 2: Because $\omega t$ and $kx$ have the **same sign** ($+$), the wave propagates in the **negative x-direction** ($-x$).
- Step 3: Wave speed: $v = \frac{\omega}{k} = \frac{40\pi}{2\pi} = 20\text{ m/s}$.
- Step 4: Maximum particle speed: $v_{p,\max} = A\omega = 0.04 \times 40\pi = 1.6\pi \approx 5.03\text{ m/s}$.
- **Answer:** $-x$ direction, $v = 20\text{ m/s}$, $v_{p,\max} = 1.6\pi\text{ m/s}$.

---

### "Try These" Questions (Topic 10.3)
1. **[AMUEEE 2018]** The air pressure at sea level is $101325\text{ Pa}$. At the centre of a rarefaction of a sound wave in air, the pressure is $91000\text{ Pa}$. Which is the most likely pressure at the centre of a compression of the same wave?
   a) $91000\text{ Pa}$
   b) $101000\text{ Pa}$
   c) $111650\text{ Pa}$
   d) $121000\text{ Pa}$

2. **[AMUEEE 2019]** It takes $2.0\text{ seconds}$ for a sound wave to travel between two fixed points when the day temperature is $10^{\circ}\text{C}$. If the temperature rises to $30^{\circ}\text{C}$, the sound wave travels between the same fixed points in:
   a) $1.9\text{ s}$
   b) $2.0\text{ s}$
   c) $2.1\text{ s}$
   d) $2.2\text{ s}$

3. **[AMUEEE 2020]** Velocity of sound in a gaseous medium is $330\text{ ms}^{-1}$. If the pressure is increased by $4$ times without change in temperature, the velocity of sound in the gas is:
   a) $330\text{ ms}^{-1}$
   b) $660\text{ ms}^{-1}$
   c) $156\text{ ms}^{-1}$
   d) $990\text{ ms}^{-1}$

4. **[AMUEEE 2026]** The equation of a progressive wave is $y = 3\sin\left[\pi\left(\frac{t}{3} - \frac{x}{5}\right) + \frac{\pi}{4}\right]$, where $x$ and $y$ are in metres and $t$ in seconds. Which of the following is correct?
   a) Velocity is $1.5\text{ m/s}$
   b) Amplitude is $3\text{ cm}$
   c) Frequency is $0.2\text{ Hz}$
   d) Wavelength is $10\text{ m}$

5. **[AMUEEE 2021]** Which of the following functions describes a progressive wave?
   a) $\psi(x, t) = (x - t)^{2}$
   b) $\psi(x, t) = \sin(x^{2} - t^{2})$
   c) $\psi(x, t) = (x + t^{2})$
   d) $\psi(x, t) = \frac{1}{x^{2} - t}$

6. **[Practice Question]** Sound waves in air are:
   a) Transverse waves
   b) Longitudinal waves
   c) Electromagnetic waves
   d) Matter waves

7. **[Practice Question]** If the tension in a stretched string is quadrupled ($4T$), the speed of transverse waves on it becomes:
   a) Half
   b) Double
   c) Four times
   d) Unchanged

8. **[Practice Question]** The ratio of the speed of sound in hydrogen ($\text{H}_2$, $\gamma = 7/5, M = 2$) to that in helium ($\text{He}$, $\gamma = 5/3, M = 4$) at the same temperature is:
   a) $\sqrt{\frac{21}{25}}$
   b) $\sqrt{\frac{42}{25}}$
   c) $\sqrt{\frac{25}{21}}$
   d) $\sqrt{\frac{7}{5}}$

9. **[Practice Question]** Two points along a wave of wavelength $6\text{ m}$ are separated by $1.5\text{ m}$. The phase difference between them is:
   a) $\frac{\pi}{4}$
   b) $\frac{\pi}{2}$
   c) $\pi$
   d) $2\pi$

10. **[Practice Question]** In a progressive sinusoidal wave $y = A\sin(\omega t - kx)$, the particle velocity $v_p$ and the wave slope $\frac{\partial y}{\partial x}$ are related by:
   a) $v_p = -v\frac{\partial y}{\partial x}$
   b) $v_p = +v\frac{\partial y}{\partial x}$
   c) $v_p = -\frac{1}{v}\frac{\partial y}{\partial x}$
   d) $v_p = \frac{\partial y}{\partial x}$

11. **[Practice Question]** According to Laplace's formula, the speed of sound in a gas of pressure $P$, density $\rho$, and adiabatic index $\gamma$ is:
   a) $\sqrt{\frac{P}{\rho}}$
   b) $\sqrt{\frac{\gamma P}{\rho}}$
   c) $\sqrt{\frac{P}{\gamma\rho}}$
   d) $\frac{\gamma P}{\rho}$

12. **[Practice Question]** The speed of sound in humid air compared to dry air at the same temperature and pressure is:
   a) Smaller
   b) Greater
   c) Equal
   d) Zero

13. **[Practice Question]** A progressive wave has frequency $500\text{ Hz}$ and speed $350\text{ m/s}$. What is the distance between two consecutive points having a phase difference of $60^{\circ}$?
   a) $0.117\text{ m}$
   b) $0.233\text{ m}$
   c) $0.350\text{ m}$
   d) $0.700\text{ m}$

14. **[Practice Question]** Which property of a wave remains unchanged when a sound wave passes from air into water?
   a) Speed
   b) Wavelength
   c) Frequency
   d) Amplitude

15. **[Practice Question]** The speed of a longitudinal wave along a thin solid rod of Young's modulus $Y$ and density $\rho$ is given by:
   a) $\sqrt{\frac{Y}{\rho}}$
   b) $\sqrt{\frac{\rho}{Y}}$
   c) $\frac{Y}{\rho}$
   d) $\sqrt{\frac{Y}{2\rho}}$

#### Answer Key (Topic 10.3)
1. c
2. a
3. a
4. d
5. a
6. b
7. b
8. b
9. b
10. a
11. b
12. b
13. a
14. c
15. a

#### Step-by-Step Solutions (Topic 10.3)
1. **c:** Pressure drop at rarefaction $\Delta P = 101325 - 91000 = 10325\text{ Pa}$. By symmetry, pressure at compression $= 101325 + 10325 = 111650\text{ Pa}$.
2. **a:** $t \propto \frac{1}{v} \propto \frac{1}{\sqrt{T}}$. $T_1 = 283\text{ K}$, $T_2 = 303\text{ K}$. $t_2 = 2.0\sqrt{\frac{283}{303}} \approx 2.0 \times 0.966 \approx 1.9\text{ s}$.
3. **a:** At constant temperature, speed of sound is independent of pressure, so it remains $330\text{ ms}^{-1}$.
4. **d:** Coefficient of $x$ is $k = \frac{\pi}{5}$. Wavelength $\lambda = \frac{2\pi}{k} = \frac{2\pi}{\pi/5} = 10\text{ m}$.
5. **a:** Only $(x - t)^{2}$ is strictly of the form $f(x - vt)$.
6. **b:** Sound waves in gases are longitudinal mechanical waves.
7. **b:** $v = \sqrt{T/\mu} \propto \sqrt{T}$. Quadrupling $T$ doubles $v$.
8. **b:** $v = \sqrt{\frac{\gamma RT}{M}}$. Thus $\frac{v_{\text{H}_2}}{v_{\text{He}}} = \sqrt{\frac{\gamma_1 M_2}{\gamma_2 M_1}} = \sqrt{\frac{(7/5)(4)}{(5/3)(2)}} = \sqrt{\frac{28/5}{10/3}} = \sqrt{\frac{84}{50}} = \sqrt{\frac{42}{25}}$.
9. **b:** $\Delta\phi = \frac{2\pi}{\lambda}\Delta x = \frac{2\pi}{6}(1.5) = \frac{\pi}{2}$.
10. **a:** $v_p = \frac{\partial y}{\partial t} = A\omega\cos(\omega t - kx)$ and $\frac{\partial y}{\partial x} = -Ak\cos(\omega t - kx)$. Since $v = \frac{\omega}{k}$, $v_p = -v\frac{\partial y}{\partial x}$.
11. **b:** Laplace treated sound compressions/rarefactions as adiabatic, replacing isothermal bulk modulus $P$ with adiabatic bulk modulus $\gamma P$, giving $v = \sqrt{\frac{\gamma P}{\rho}}$.
12. **b:** Water vapour has lower molar mass ($18\text{ g/mol}$) than dry air ($\approx 29\text{ g/mol}$), so humid air has lower density $\rho$. Since $v = \sqrt{\gamma P/\rho}$, sound travels faster in humid air.
13. **a:** Wavelength $\lambda = \frac{v}{f} = \frac{350}{500} = 0.70\text{ m}$. Phase difference $60^{\circ} = \frac{\pi}{3}$, so $\Delta x = \frac{\lambda}{2\pi}\Delta\phi = \frac{0.70}{6} \approx 0.117\text{ m}$.
14. **c:** Frequency is fixed by the source of oscillation and never changes upon refraction into another medium; speed and wavelength change proportionally.
15. **a:** The speed of a longitudinal wave along a thin solid rod is $v = \sqrt{\frac{Y}{\rho}}$.

---

## Topic 10.4: Superposition, Standing Waves (Strings & Organ Pipes), Beats, and Doppler Effect

### Full Detailed Explanation

#### Everyday Intuition
Listen to an ambulance siren zooming towards you—it sounds high-pitched (sharp). The instant it passes you and speeds away, the pitch suddenly drops to a low groan! That pitch shift is the **Doppler Effect**. And when a guitarist plucks a string, waves bounce back and forth between the two fixed ends, locking into a vibrating pattern called a **Standing Wave**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Standing Waves (Nodes/Antinodes), Organ Pipes &amp;amp; Doppler Effect" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u10t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u10t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u10t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u10t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u10t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Standing Waves (Nodes/Antinodes), Organ Pipes &amp;amp; Doppler Effect</text>
  <!-- Open vs Closed pipe -->
  <text x="175" y="54" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">String / Open Pipe (All Harmonics)</text>
  <line x1="65" y1="100" x2="285" y2="100" stroke="#64748B" stroke-dasharray="4,3"/>
  <path d="M 65 100 Q 175 56 285 100" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <path d="M 65 100 Q 175 144 285 100" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <circle cx="65" cy="100" r="4" fill="#DC2626"/><circle cx="285" cy="100" r="4" fill="#DC2626"/>
  <text x="175" y="156" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">f₁ = v/(2L) · 1 : 2 : 3 · N-A-N</text>
  <line x1="322" y1="45" x2="322" y2="170" stroke="#64748B" stroke-dasharray="4,4"/>
  <text x="480" y="54" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Closed Pipe (Odd Harmonics Only)</text>
  <line x1="370" y1="68" x2="370" y2="132" stroke="currentColor" stroke-width="3"/>
  <line x1="370" y1="100" x2="585" y2="100" stroke="#64748B" stroke-dasharray="4,3"/>
  <path d="M 370 100 Q 478 62 585 62" fill="none" stroke="#B8860B" stroke-width="2.4"/>
  <path d="M 370 100 Q 478 138 585 138" fill="none" stroke="#B8860B" stroke-width="2.4"/>
  <text x="480" y="156" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#B8860B">f₁ = v/(4L) · 1 : 3 : 5 · N-A</text>
  <rect x="48" y="172" width="544" height="40" rx="7" fill="none" stroke="#DC2626" stroke-width="1.2"/>
  <text x="320" y="196" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Beats: f_beat = |f₁ − f₂|   |   Doppler: f'' = f · (v ± v₀) / (v ∓ v_s)</text>
</svg>

1. **Principle of Superposition & Interference:**
   - Net displacement $\vec{y} = \vec{y}_1 + \vec{y}_2$.
   - Resultant intensity of two waves of amplitudes $A_1, A_2$:
$$I_{\max} \propto (A_1 + A_2)^{2}, \quad I_{\min} \propto (A_1 - A_2)^{2}$$
2. **Standing (Stationary) Waves:**
   - Formed by superposition of two identical waves travelling in **opposite directions**.
   - **Nodes (N):** Points of zero amplitude. **Antinodes (A):** Points of maximum amplitude.
   - Distance between two consecutive nodes (or two consecutive antinodes) $= \frac{\lambda}{2}$.
   - **Stretched String (fixed at both ends, length $L$):** Fundamental frequency $f_1 = \frac{v}{2L} = \frac{1}{2L}\sqrt{\frac{T}{\mu}}$. All harmonics ($1:2:3\dots$) are present.
   - **Open Organ Pipe (open at both ends, length $L$):** Fundamental $f_1 = \frac{v}{2L}$. All harmonics ($1:2:3\dots$) are present.
   - **Closed Organ Pipe (closed at one end, length $L$):** Fundamental $f_1 = \frac{v}{4L}$. Only **ODD harmonics** ($1:3:5\dots$) are present!
3. **Beats:**
   - Periodic waxing and waning of sound intensity when two waves of slightly different frequencies $f_1$ and $f_2$ interfere:
$$f_{\text{beat}} = |f_1 - f_2|$$
   - **Waxing/Filing Tuning Fork Rule:** Putting **wax** on a prong makes it heavier $\implies$ its frequency **decreases**. **Filing** a prong makes it lighter $\implies$ its frequency **increases**.
4. **Doppler Effect in Sound:**
   - Apparent frequency heard by observer ($v_o$) from source ($v_s$), with speed of sound $v$:
$$f' = f \left(\frac{v \pm v_o}{v \mp v_s}\right)$$
   - **Golden Sign Rule:**
     * If motion brings source & observer **CLOSER** $\implies$ frequency **INCREASES** (pick $+$ on top, $-$ on bottom).
     * If motion moves them **APART** $\implies$ frequency **DECREASES** (pick $-$ on top, $+$ on bottom).
   - **Note:** For sound waves, Doppler effect is **asymmetrical** (source moving at speed $u$ gives a slightly different shift than observer moving at speed $u$).

#### Formulas, Symbols & SI Units
- String / Open pipe fundamental: $f_1 = \frac{v}{2L}$
- Closed pipe fundamental: $f_1 = \frac{v}{4L}$
- Beat frequency: $f_{\text{beat}} = |f_1 - f_2|$
- Doppler effect: $f' = f\left(\frac{v \pm v_o}{v \mp v_s}\right)$
- $v$: Speed of sound in medium, SI unit is $\text{m/s}$.
- $v_o, v_s$: Speeds of observer and source, SI unit is $\text{m/s}$.

#### Common Mistakes & Traps
- **Trap 1:** Mixing up $v_o$ and $v_s$ in the Doppler formula! **Correction:** **O**bserver is always **O**n top (numerator); **S**ource is always **S**ubmerged (denominator)!
- **Trap 2:** Forgetting that the distance between two consecutive **nodes** is $\frac{\lambda}{2}$, NOT $\lambda$!

#### AMUEEE Speed Shortcuts
- **Small Tension Change on String:** Since $f \propto \sqrt{T}$, for a small percentage change in tension:
$$\frac{\Delta f}{f}\% = \frac{1}{2}\left(\frac{\Delta T}{T}\%\right)$$
  (Example: If tension increases by $1\%$, frequency increases by $0.5\%$!)
- **Echo from Stationary Wall (Source Moving at $u$):** The wall acts as a stationary observer first, then a stationary source, so the echo frequency heard by the moving source is:
$$f_{\text{echo}} = f \left(\frac{v + u}{v - u}\right)$$

---

### Solved Examples (Topic 10.4)

#### Example 1 (Basic Foundation)
**Question:** Two tuning forks of frequencies $256\text{ Hz}$ and $260\text{ Hz}$ are sounded together. How many beats are heard per second?
**Solution:**
- Step 1: $f_{\text{beat}} = |260 - 256| = 4\text{ beats/s}$.

#### Example 2 (Application)
**Question:** An open organ pipe of length $30\text{ cm}$ vibrates in its fundamental mode. Find its frequency if speed of sound is $330\text{ m/s}$.
**Solution:**
- Step 1: $f_1 = \frac{v}{2L} = \frac{330}{2 \times 0.30} = \frac{330}{0.6} = 550\text{ Hz}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A car blowing a horn of $400\text{ Hz}$ approaches a stationary listener at $20\text{ m/s}$. Find the apparent frequency heard ($v = 340\text{ m/s}$).
**Solution:**
- Step 1: Source moving closer $\implies$ minus on bottom: $f' = 400\left(\frac{340}{340 - 20}\right) = 400 \times \frac{340}{320} = 425\text{ Hz}$.

#### Example 4 (Application)
**Question:** A closed organ pipe and an open organ pipe have the same fundamental frequency of $250\text{ Hz}$. Taking speed of sound in air as $340\text{ m/s}$, find the length of each pipe.
**Solution:**
- Step 1: Closed organ pipe fundamental: $f_c = \frac{v}{4L_c} \implies L_c = \frac{v}{4f_c} = \frac{340}{4 \times 250} = 0.34\text{ m} = 34\text{ cm}$.
- Step 2: Open organ pipe fundamental: $f_o = \frac{v}{2L_o} \implies L_o = \frac{v}{2f_o} = \frac{340}{2 \times 250} = 0.68\text{ m} = 68\text{ cm}$.
- Notice that $L_o = 2L_c$ for equal fundamental frequencies.
- **Answer:** $L_c = 34\text{ cm}$ and $L_o = 68\text{ cm}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Two tuning forks A and B produce $5\text{ beats/s}$ when sounded together. Fork A has frequency $512\text{ Hz}$. When a tiny piece of wax is placed on the prongs of B, the beat frequency drops to $2\text{ beats/s}$. Determine the original frequency of B.
**Solution:**
- Step 1: Since $f_A = 512\text{ Hz}$ and beat frequency is $5\text{ Hz}$, the original frequency of B is either $512 + 5 = 517\text{ Hz}$ or $512 - 5 = 507\text{ Hz}$.
- Step 2: Adding wax increases the mass of prongs of B, so its frequency **decreases** ($f_B^{\prime} < f_B$).
- Step 3: Check both cases when $f_B$ decreases:
  - If $f_B = 517\text{ Hz}$, lowering it moves it *closer* to $512\text{ Hz}$, so beat frequency $|f_B^{\prime} - 512|$ **decreases** (e.g., to $2\text{ Hz}$). Consistent!
  - If $f_B = 507\text{ Hz}$, lowering it moves it *farther* from $512\text{ Hz}$, so beat frequency would **increase** (> 5 Hz). Inconsistent!
- **Answer:** $517\text{ Hz}$.

---

### "Try These" Questions (Topic 10.4)
1. **[AMUEEE 2015]** A whistle producing sound waves of frequency $9500\text{ Hz}$ is approaching a stationary person with speed $v\text{ m/s}$. The velocity of sound in air is $300\text{ m/s}$. If the person can hear frequencies up to a maximum of $10000\text{ Hz}$, the maximum value of $v$ up to which he can hear the whistle is:
   a) $30\text{ m/s}$
   b) $15\sqrt{2}\text{ m/s}$
   c) $\frac{15}{\sqrt{2}}\text{ m/s}$
   d) $15\text{ m/s}$

2. **[AMUEEE 2019]** An open pipe resonates with a tuning fork of frequency $500\text{ Hz}$. It is observed that two successive nodes are formed at distances $16\text{ cm}$ and $46\text{ cm}$ from the open end. The speed of sound in air in the pipe is:
   a) $230\text{ m/s}$
   b) $300\text{ m/s}$
   c) $320\text{ m/s}$
   d) $360\text{ m/s}$

3. **[AMUEEE 2020]** When a tuning fork A of frequency $100\text{ Hz}$ is sounded with a tuning fork B, the number of beats per second is $2$. On putting some wax on the prongs of B, the number of beats per second becomes $1$. The frequency of fork B is:
   a) $98\text{ Hz}$
   b) $99\text{ Hz}$
   c) $101\text{ Hz}$
   d) $102\text{ Hz}$

4. **[AMUEEE 2025]** A train is moving towards a stationary observer with a speed of $90\text{ m/s}$. The train blows a whistle of frequency $500\text{ Hz}$. If the speed of sound in air is $340\text{ m/s}$, the frequency heard by the observer is:
   a) $0.68\text{ kHz}$
   b) $0.86\text{ kHz}$
   c) $0.656\text{ kHz}$
   d) $\frac{12500}{43}\text{ Hz}$

5. **[Practice Question]** A closed organ pipe of length $L$ produces only:
   a) Even harmonics
   b) Odd harmonics
   c) All harmonics
   d) No harmonics

6. **[Practice Question]** The distance between a node and the nearest antinode in a standing wave of wavelength $\lambda$ is:
   a) $\lambda$
   b) $\lambda/2$
   c) $\lambda/4$
   d) $2\lambda$

7. **[Practice Question]** If a sound source moves away from a stationary observer, the apparent frequency heard by the observer:
   a) Increases
   b) Decreases
   c) Remains unchanged
   d) Becomes zero

8. **[AMUEEE 2022]** What speed should a galaxy move with respect to us so that the sodium line at $589.0\text{ nm}$ is observed at $589.0\text{ nm}$? [Note: The printed 2022 paper repeated $589.0\text{ nm}$ as a typo; the intended shifted wavelength is $589.6\text{ nm}$, matching official key (d).]
   a) $406\text{ km/s}$
   b) $106\text{ km/s}$
   c) $206\text{ km/s}$
   d) $306\text{ km/s}$

9. **[Practice Question]** A closed organ pipe of length $L$ has fundamental frequency $f_1$. What is the frequency of its second overtone?
   a) $2f_1$
   b) $3f_1$
   c) $5f_1$
   d) $7f_1$

10. **[Practice Question]** A stationary listener hears a whistle from an ambulance receding at $30\text{ m/s}$. Taking speed of sound as $330\text{ m/s}$ and true frequency $600\text{ Hz}$, the apparent frequency heard is:
   a) $550\text{ Hz}$
   b) $600\text{ Hz}$
   c) $660\text{ Hz}$
   d) $540\text{ Hz}$

11. **[Practice Question]** In a standing wave, the phase difference between two particles located on opposite sides of a single node (in adjacent loops) is:
   a) $0$
   b) $\frac{\pi}{2}$
   c) $\pi$
   d) $2\pi$

12. **[Practice Question]** Two coherent waves of equal frequency and intensity $I_0$ superpose with phase difference $\frac{2\pi}{3}$. The resultant intensity is:
   a) $0$
   b) $I_0$
   c) $2I_0$
   d) $4I_0$

13. **[Practice Question]** The ratio of the wavelengths of the first three harmonics produced in an open organ pipe of length $L$ is:
   a) $1 : 2 : 3$
   b) $6 : 3 : 2$
   c) $1 : 3 : 5$
   d) $5 : 3 : 1$

14. **[Practice Question]** A stretched wire of length $L$ vibrates with fundamental frequency $200\text{ Hz}$. If its length is halved and tension is kept constant, its new fundamental frequency is:
   a) $100\text{ Hz}$
   b) $200\text{ Hz}$
   c) $400\text{ Hz}$
   d) $800\text{ Hz}$

15. **[Practice Question]** For the human ear to clearly perceive distinct beats between two sound waves, the beat frequency should normally not exceed approximately:
   a) $1\text{ Hz}$
   b) $10\text{ Hz}$
   c) $50\text{ Hz}$
   d) $100\text{ Hz}$

#### Answer Key (Topic 10.4)
1. d
2. b
3. d
4. a
5. b
6. c
7. b
8. d
9. c
10. a
11. c
12. b
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 10.4)
1. **d:** $10000 = 9500\left(\frac{300}{300 - v}\right) \implies 300 - v = 285 \implies v = 15\text{ m/s}$.
2. **b:** Distance between two successive nodes $= \frac{\lambda}{2} = 46 - 16 = 30\text{ cm} \implies \lambda = 60\text{ cm} = 0.6\text{ m}$. Speed $v = f\lambda = 500 \times 0.6 = 300\text{ m/s}$.
3. **d:** Possible frequencies of B: $100 \pm 2 = 102\text{ Hz}$ or $98\text{ Hz}$. Putting wax decreases $f_B$. Since beat frequency decreases from $2$ to $1$, $f_B$ must be moving closer to $100\text{ Hz}$, so $f_B = 102\text{ Hz}$.
4. **a:** $f' = 500\left(\frac{340}{340 - 90}\right) = 500 \times \frac{340}{250} = 2 \times 340 = 680\text{ Hz} = 0.68\text{ kHz}$.
5. **b:** A closed organ pipe supports only odd harmonics ($1 : 3 : 5 \dots$).
6. **c:** Node to adjacent antinode distance is $\lambda/4$.
7. **b:** Moving away increases the effective wavelength, so apparent frequency **decreases**.
8. **d:** Using the non-relativistic Doppler redshift formula $\frac{\Delta\lambda}{\lambda} = \frac{v}{c}$ with $\Delta\lambda = 589.6 - 589.0 = 0.6\text{ nm}$: $v = c\frac{\Delta\lambda}{\lambda} = (3 \times 10^{8})\frac{0.6}{589.0} \approx 3.056 \times 10^{5}\text{ m/s} \approx 306\text{ km/s}$ (receding from us).
9. **c:** A closed pipe only emits odd harmonics: $f_1$ (fundamental), $3f_1$ (first overtone), $5f_1$ (second overtone).
10. **a:** $f^{\prime} = f\frac{v}{v + v_s} = 600 \times \frac{330}{330 + 30} = 600 \times \frac{330}{360} = 550\text{ Hz}$.
11. **c:** All particles within one loop vibrate in phase, whereas adjacent loops separated by a node vibrate strictly out of phase (phase difference $\pi$).
12. **b:** $I = 4I_0\cos^{2}\!\left(\frac{\phi}{2}\right) = 4I_0\cos^{2}\!\left(\frac{\pi}{3}\right) = 4I_0\left(\frac{1}{4}\right) = I_0$.
13. **b:** In an open pipe, $\lambda_n = \frac{2L}{n}$, so $\lambda_1 : \lambda_2 : \lambda_3 = 1 : \frac{1}{2} : \frac{1}{3} = 6 : 3 : 2$.
14. **c:** $f = \frac{1}{2L}\sqrt{\frac{T}{\mu}} \propto \frac{1}{L}$. Halving $L$ doubles the frequency to $400\text{ Hz}$.
15. **b:** Due to persistence of hearing ($\sim 0.1\text{ s}$), distinct beats are resolved only when $|f_1 - f_2| \le 10\text{ Hz}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2018]** A circular ring hangs from a nail on a wall. The mass of the ring is $3\text{ kg}$ and its radius is $20\text{ cm}$. If the ring is slightly displaced in its plane, the time period of resulting oscillations will be ($T = 2\pi\sqrt{I/mgd}$, $g = 10\text{ m/s}^{2}$):
   a) $1.0\text{ s}$
   b) $1.3\text{ s}$
   c) $1.8\text{ s}$
   d) $2.1\text{ s}$

2. **[AMUEEE 2018]** Sound waves from a loudspeaker reach a point P via two paths which differ in length by $1.8\text{ m}$. When the frequency of sound is gradually increased, the resultant intensity at P is found to be maximum at $1000\text{ Hz}$. At what next higher frequency will a maximum be detected? (Velocity of sound $= 360\text{ m/s}$)
   a) $1200\text{ Hz}$
   b) $1400\text{ Hz}$
   c) $1600\text{ Hz}$
   d) $1800\text{ Hz}$

3. **[AMUEEE 2018]** A rocket is moving at a speed of $200\text{ m/s}$ towards a stationary target. While moving, it emits a wave of frequency $1000\text{ Hz}$. Some of the sound reaching the target gets reflected back to the rocket as an echo. The frequency of the echo as detected by the rocket is (Velocity of sound $= 330\text{ m/s}$):
   a) $1000\text{ Hz}$
   b) $1580\text{ Hz}$
   c) $2540\text{ Hz}$
   d) $4080\text{ Hz}$

4. **[AMUEEE 2019]** A source emits a sound of frequency $400\text{ Hz}$, but the listener hears it to be $390\text{ Hz}$. Then:
   a) The listener is moving towards the source
   b) The source is moving towards the listener
   c) The listener is moving away from the source
   d) The listener has a defective ear

5. **[AMUEEE 2020]** A particle suspended from a vertical spring oscillates $10\text{ times per second}$. At the highest point of oscillation, the spring becomes unstretched. Find the speed when the spring is stretched by $0.20\text{ cm}$ (Take $g = \pi^{2}\text{ m/s}^{2}$):
   a) $10.25\text{ cm/s}$
   b) $12.14\text{ cm/s}$
   c) $15.4\text{ cm/s}$
   d) $16.7\text{ cm/s}$

6. **[AMUEEE 2020]** Two stretched wires are in unison. If the tension in one of the wires is increased by $1\%$, $3\text{ beats}$ are produced in $2\text{ s}$. The initial frequency of each wire is:
   a) $150\text{ Hz}$
   b) $200\text{ Hz}$
   c) $300\text{ Hz}$
   d) $450\text{ Hz}$

7. **[AMUEEE 2022]** Two open organ pipes A and B of lengths $33\text{ cm}$ and $33.5\text{ cm}$ respectively produce $3\text{ beats per second}$ when sounded together. The frequency of the larger pipe is:
   a) $223\text{ Hz}$
   b) $406\text{ Hz}$
   c) $198\text{ Hz}$
   d) $201\text{ Hz}$

8. **[AMUEEE 2023]** For sound waves, the Doppler effect is:
   a) Symmetrical
   b) Asymmetrical
   c) Superimposing
   d) Infinite

9. **[AMUEEE 2023]** A mass of $75\text{ g}$ is dropped from a height of $10\text{ cm}$ on a pan attached to a light spring. If the spring stretches by $1\text{ cm}$ when loaded with $90\text{ g}$, the resulting maximum extension of the spring will be:
   a) $2.7\text{ cm}$
   b) $5\text{ cm}$
   c) $3.3\text{ cm}$
   d) $8.3\text{ cm}$

10. **[AMUEEE 2026]** Consider superposition of two waves $y_1 = A_1\sin(\omega t - kx)$ and $y_2 = A_2\sin(\omega t - kx + \delta)$. The ratio of the minimum and maximum resultant intensities ($I_{\min} / I_{\max}$) is:
    a) $\left(\frac{A_1 + A_2}{A_1 - A_2}\right)^{2}$
    b) $\frac{A_1^{2}}{A_2^{2}}$
    c) $\sqrt{\frac{A_1 - A_2}{A_1 + A_2}}$
    d) $\left(\frac{A_1 - A_2}{A_1 + A_2}\right)^{2}$

11. **[Practice Question]** A particle executes S.H.M. with time period $T$. The time taken to go from the mean position ($x = 0$) to half the amplitude ($x = A/2$) is:
    a) $T/4$
    b) $T/6$
    c) $T/8$
    d) $T/12$

12. **[Practice Question]** The total energy of a particle executing S.H.M. is proportional to:
    a) Amplitude $A$
    b) Square of amplitude $A^{2}$
    c) $1/A$
    d) $1/A^{2}$

13. **[Practice Question]** Two springs of force constants $k_1$ and $k_2$ are connected in series. The effective force constant is:
    a) $k_1 + k_2$
    b) $\frac{k_1 k_2}{k_1 + k_2}$
    c) $\frac{k_1 + k_2}{k_1 k_2}$
    d) $\sqrt{k_1 k_2}$

14. **[Practice Question]** The fundamental frequency of a closed organ pipe of length $L$ is $f$. If both ends are opened, its new fundamental frequency becomes:
    a) $f/2$
    b) $f$
    c) $2f$
    d) $4f$

15. **[Practice Question]** In a standing wave, the energy is:
    a) Transferred continuously in the $+x$ direction
    b) Transferred continuously in the $-x$ direction
    c) Confined between adjacent nodes (no net energy transfer)
    d) Always zero

16. **[Practice Question]** A wave of frequency $200\text{ Hz}$ travels at $340\text{ m/s}$. Its wavelength is:
    a) $1.7\text{ m}$
    b) $0.58\text{ m}$
    c) $3.4\text{ m}$
    d) $17\text{ m}$

17. **[Practice Question]** For a simple harmonic oscillator, the graph between acceleration $a$ and displacement $x$ is:
    a) A parabola
    b) A circle
    c) A straight line with negative slope passing through the origin
    d) A straight line with positive slope

18. **[Practice Question]** The Laplace correction to Newton's formula for speed of sound in air assumes that sound propagation in air is:
    a) Isothermal
    b) Adiabatic
    c) Isobaric
    d) Isochoric

19. **[Practice Question]** A stretched string of length $1\text{ m}$ vibrates in its 3rd harmonic. The number of nodes (including the two fixed ends) is:
    a) $2$
    b) $3$
    c) $4$
    d) $5$

20. **[Practice Question]** Two waves of intensities $I$ and $4I$ interfere. The ratio of maximum intensity to minimum intensity is:
    a) $5 : 3$
    b) $9 : 1$
    c) $4 : 1$
    d) $25 : 9$

21. **[Practice Question]** In damped oscillations, the damping force is usually proportional to:
    a) Displacement
    b) Velocity
    c) Acceleration
    d) Square of displacement

22. **[Practice Question]** The maximum particle velocity in a wave $y = 4\sin(20t - 0.5x)\text{ cm}$ is:
    a) $20\text{ cm/s}$
    b) $40\text{ cm/s}$
    c) $80\text{ cm/s}$
    d) $4\text{ cm/s}$

23. **[Practice Question]** A tuning fork of unknown frequency gives $4\text{ beats/s}$ with a $384\text{ Hz}$ fork. When filed slightly, the beat frequency increases to $6\text{ beats/s}$. The unknown frequency is:
    a) $380\text{ Hz}$
    b) $388\text{ Hz}$
    c) $382\text{ Hz}$
    d) $386\text{ Hz}$

24. **[Practice Question]** The phase difference between velocity and displacement in S.H.M. is:
    a) $0$
    b) $\pi/2$
    c) $\pi$
    d) $\pi/4$

25. **[Practice Question]** Sound waves cannot travel through:
    a) Solids
    b) Liquids
    c) Gases
    d) Vacuum

26. **[AMUEEE 2022]** A wave is given by the equation $y = 4.5\sin\pi(200t - 0.04x) + 4.5\sin 2\pi(100t + 0.02x)\text{ cm}$. The maximum amplitude of the produced stationary wave is:
    a) $9\text{ cm}$
    b) $4.5\text{ cm}$
    c) $2.25\text{ cm}$
    d) $18\text{ cm}$

27. **[AMUEEE Pattern Practice]** A particle executing S.H.M. starts from the mean position ($x = 0$) moving positively at $t = 0$. If its time period is $12\text{ s}$, the time taken to travel from $x = \frac{A}{2}$ to $x = A$ is:
    a) $1\text{ s}$
    b) $2\text{ s}$
    c) $3\text{ s}$
    d) $4\text{ s}$

28. **[AMUEEE Pattern Practice]** A uniform rod of mass $M$ and length $L$ hangs vertically from one end and executes small oscillations. Its time period equals that of a simple pendulum of length:
    a) $L$
    b) $\frac{L}{2}$
    c) $\frac{2L}{3}$
    d) $\frac{L}{3}$

29. **[AMUEEE Pattern Practice]** A spring of force constant $k$ is cut into three equal pieces. When these three pieces are connected in parallel, the effective force constant becomes:
    a) $k$
    b) $3k$
    c) $6k$
    d) $9k$

30. **[AMUEEE Pattern Practice]** Two sound sources emit wavelengths $1.00\text{ m}$ and $1.01\text{ m}$ in air where speed of sound is $340\text{ m/s}$. The approximate number of beats produced per second is:
    a) $1$
    b) $2.5$
    c) $3.4$
    d) $5.0$

31. **[AMUEEE Pattern Practice]** An open organ pipe of length $L$ has a fundamental frequency equal to the first overtone of a closed organ pipe of length $L_c$. The ratio $\frac{L}{L_c}$ is:
    a) $\frac{2}{3}$
    b) $\frac{3}{2}$
    c) $\frac{1}{2}$
    d) $2$

32. **[AMUEEE Pattern Practice]** A standing wave on a string is given by $y = 4\sin\!\left(\frac{\pi x}{3}\right)\cos(40\pi t)\text{ cm}$. The distance between two successive nodes is:
    a) $1.5\text{ cm}$
    b) $3.0\text{ cm}$
    c) $6.0\text{ cm}$
    d) $12.0\text{ cm}$

33. **[AMUEEE Pattern Practice]** A car moving at $25\text{ m/s}$ towards a cliff blows a horn of frequency $400\text{ Hz}$. If speed of sound in air is $325\text{ m/s}$, the frequency of the reflected echo heard by the driver is:
    a) $433\text{ Hz}$
    b) $467\text{ Hz}$
    c) $400\text{ Hz}$
    d) $450\text{ Hz}$

34. **[AMUEEE Pattern Practice]** A simple harmonic oscillator has total energy $E$. At a displacement $x = \frac{A}{\sqrt{2}}$, its kinetic energy and potential energy are:
    a) $\frac{E}{4},\ \frac{3E}{4}$
    b) $\frac{E}{2},\ \frac{E}{2}$
    c) $\frac{3E}{4},\ \frac{E}{4}$
    d) $E,\ 0$

35. **[AMUEEE Pattern Practice]** A transverse wave travels along a string with linear density $\mu$ under tension $T$. If the tension is increased by $21\%$, the wave speed increases by:
    a) $10\%$
    b) $10.5\%$
    c) $21\%$
    d) $44\%$

36. **[Practice Question]** A mass $M$ on a spring oscillates with period $T$. If an extra mass $3M$ is added to it, the new time period is:
    a) $\sqrt{3}\,T$
    b) $2T$
    c) $3T$
    d) $4T$

37. **[Practice Question]** The maximum displacement of particles from their mean position in a wave is called:
    a) Wavelength
    b) Amplitude
    c) Phase
    d) Frequency

38. **[Practice Question]** If a resonance tube shows its first resonance at air-column length $16\text{ cm}$ and second resonance at $50\text{ cm}$, the end correction of the tube is:
    a) $0.5\text{ cm}$
    b) $1.0\text{ cm}$
    c) $1.5\text{ cm}$
    d) $2.0\text{ cm}$

39. **[Practice Question]** When a sound wave is reflected from a rigid fixed wall, its phase changes by:
    a) $0$
    b) $\frac{\pi}{2}$
    c) $\pi$
    d) $2\pi$

40. **[Practice Question]** The intensity of a progressive wave is directly proportional to the square of its:
    a) Wavelength
    b) Time period
    c) Amplitude
    d) Wave number

---

### Answer Key (Unit-End Practice Set)
1. b
2. a
3. d
4. c
5. c
6. c
7. c
8. b
9. b
10. d
11. d
12. b
13. b
14. c
15. c
16. a
17. c
18. b
19. c
20. b
21. b
22. c
23. b
24. b
25. d
26. a
27. b
28. c
29. d
30. c
31. a
32. b
33. b
34. b
35. a
36. b
37. b
38. b
39. c
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **b:** For a ring about a nail on its rim, $I = mR^{2} + mR^{2} = 2mR^{2}$ and $d = R$. Thus $T = 2\pi\sqrt{\frac{2mR^{2}}{mgR}} = 2\pi\sqrt{\frac{2R}{g}} = 2\pi\sqrt{\frac{0.4}{10}} = 2\pi(0.2) \approx 1.26 \approx 1.3\text{ s}$.
2. **a:** For constructive interference, $\Delta x = n\lambda = n\frac{v}{f} \implies f = n\frac{v}{\Delta x} = n\frac{360}{1.8} = 200n$. Next higher maximum after $1000\text{ Hz}$ ($n=5$) is $1000 + 200 = 1200\text{ Hz}$.
3. **d:** Using the moving-source echo shortcut: $f_{\text{echo}} = f\left(\frac{v + u}{v - u}\right) = 1000\left(\frac{330 + 200}{330 - 200}\right) = 1000 \times \frac{530}{130} \approx 4077 \approx 4080\text{ Hz}$.
4. **c:** Apparent frequency ($390\text{ Hz}$) is less than actual frequency ($400\text{ Hz}$), which means the listener is moving away from the source.
5. **c:** $\omega = 2\pi f = 20\pi\text{ rad/s}$. Equilibrium extension $=$ amplitude $A = \frac{g}{\omega^{2}} = \frac{\pi^{2}}{400\pi^{2}} = \frac{1}{400}\text{ m} = 0.25\text{ cm}$. When stretched by $0.20\text{ cm}$, displacement from mean $x = 0.25 - 0.20 = 0.05\text{ cm}$. Speed $v = \omega\sqrt{A^{2} - x^{2}} = 20\pi\sqrt{0.25^{2} - 0.05^{2}} = 2\pi\sqrt{6} \approx 15.4\text{ cm/s}$.
6. **c:** Beat frequency $\Delta f = \frac{3}{2} = 1.5\text{ Hz}$. Since $\frac{\Delta f}{f} = \frac{1}{2}\frac{\Delta T}{T} = \frac{1}{2}(0.01) = 0.005$, we get $f = \frac{1.5}{0.005} = 300\text{ Hz}$.
7. **c:** $f_A - f_B = 3 \implies \frac{v}{2(33)} - \frac{v}{2(33.5)} = 3$. Since $\frac{f_A}{f_B} = \frac{33.5}{33}$, $f_B\left(\frac{33.5}{33} - 1\right) = 3 \implies f_B\left(\frac{0.5}{33}\right) = 3 \implies f_B = 3 \times 66 = 198\text{ Hz}$.
8. **b:** Sound requires a medium, so moving source vs. moving observer yield different formulas (asymmetrical).
9. **b:** Spring constant $k = \frac{90g}{1\text{ cm}}$. By energy conservation: $m_2 g (h + x) = \frac{1}{2}k x^{2} \implies 75(10 + x) = \frac{1}{2}(90)x^{2} \implies 45 x^{2} - 75 x - 750 = 0 \implies 3x^{2} - 5x - 50 = 0 \implies (3x + 10)(x - 5) = 0 \implies x = 5\text{ cm}$.
10. **d:** $I_{\min} \propto (A_1 - A_2)^{2}$ and $I_{\max} \propto (A_1 + A_2)^{2}$, so $\frac{I_{\min}}{I_{\max}} = \left(\frac{A_1 - A_2}{A_1 + A_2}\right)^{2}$.
11. **d:** $x = A\sin(\omega t) \implies \frac{A}{2} = A\sin\left(\frac{2\pi}{T}t\right) \implies \frac{2\pi}{T}t = \frac{\pi}{6} \implies t = \frac{T}{12}$.
12. **b:** $E = \frac{1}{2}kA^{2} \propto A^{2}$.
13. **b:** For two springs in series, $\frac{1}{k_s} = \frac{1}{k_1} + \frac{1}{k_2} \implies k_s = \frac{k_1 k_2}{k_1 + k_2}$.
14. **c:** Closed pipe $f = \frac{v}{4L}$; open pipe $f' = \frac{v}{2L} = 2f$.
15. **c:** Standing waves do not transport net energy across nodes.
16. **a:** $\lambda = \frac{v}{f} = \frac{340}{200} = 1.7\text{ m}$.
17. **c:** $a = -\omega^{2} x$ is a straight line through the origin with negative slope $-\omega^{2}$.
18. **b:** Laplace showed sound compressions and rarefactions occur too rapidly for heat exchange, making the process adiabatic.
19. **c:** In the $n^{\text{th}}$ harmonic on a string, there are $n + 1$ nodes. For $n = 3$, there are $3 + 1 = 4$ nodes.
20. **b:** Amplitudes are $1$ and $\sqrt{4} = 2$. $\frac{I_{\max}}{I_{\min}} = \left(\frac{2 + 1}{2 - 1}\right)^{2} = 9 : 1$.
21. **b:** Viscous damping force $F_d = -bv$ is proportional to velocity.
22. **c:** $v_{\max} = A\omega = 4 \times 20 = 80\text{ cm/s}$.
23. **b:** Possible frequencies: $384 \pm 4 = 388\text{ Hz}$ or $380\text{ Hz}$. Filing increases frequency; since beats increase from $4$ to $6$, the frequency is moving further above $384\text{ Hz}$, so it must be $388\text{ Hz}$.
24. **b:** $x = A\sin(\omega t)$, $v = A\omega\cos(\omega t) = A\omega\sin(\omega t + \pi/2)$, so phase difference is $\pi/2$.
25. **d:** Sound is a mechanical wave and strictly requires a material medium; it cannot travel through vacuum.
26. **a:** Rewrite both terms explicitly: $y = 4.5\sin(200\pi t - 0.04\pi x) + 4.5\sin(200\pi t + 0.04\pi x) = 9\cos(0.04\pi x)\sin(200\pi t)\text{ cm}$. The maximum (antinode) amplitude is $2A = 9\text{ cm}$. [Note: The scanned AMU 2022 answer key printed (b) $4.5\text{ cm}$, which is the component amplitude rather than the resultant antinode amplitude $9\text{ cm}$.]
27. **b:** $x = A\sin\!\left(\frac{2\pi t}{12}\right)$. Time from $0$ to $\frac{A}{2}$ is $t_1 = \frac{T}{12} = 1\text{ s}$. Time from $0$ to $A$ is $t_2 = \frac{T}{4} = 3\text{ s}$. Thus time from $\frac{A}{2}$ to $A$ is $3 - 1 = 2\text{ s}$.
28. **c:** $T = 2\pi\sqrt{\frac{I}{Mgd}} = 2\pi\sqrt{\frac{ML^{2}/3}{Mg(L/2)}} = 2\pi\sqrt{\frac{2L}{3g}}$, so the equivalent length is $\frac{2L}{3}$.
29. **d:** Cutting into $3$ equal pieces gives each piece constant $3k$. Connecting all $3$ in parallel yields $k_{\text{eff}} = 3k + 3k + 3k = 9k$.
30. **c:** $f_1 - f_2 = v\left(\frac{1}{\lambda_1} - \frac{1}{\lambda_2}\right) = 340\left(\frac{1}{1.00} - \frac{1}{1.01}\right) = \frac{340 \times 0.01}{1.01} \approx 3.37 \approx 3.4\text{ beats/s}$.
31. **a:** Open pipe fundamental: $\frac{v}{2L}$. Closed pipe first overtone ($3$rd harmonic): $\frac{3v}{4L_c}$. Equating: $\frac{1}{2L} = \frac{3}{4L_c} \implies \frac{L}{L_c} = \frac{2}{3}$.
32. **b:** Here $k = \frac{\pi}{3}\text{ cm}^{-1}$, so $\lambda = \frac{2\pi}{k} = 6\text{ cm}$. Distance between adjacent nodes $= \frac{\lambda}{2} = 3.0\text{ cm}$.
33. **b:** For a moving source-observer approaching a stationary reflector: $f^{\prime} = f\frac{v + v_c}{v - v_c} = 400 \times \frac{325 + 25}{325 - 25} = 400 \times \frac{350}{300} \approx 467\text{ Hz}$.
34. **b:** $U = \frac{1}{2}kx^{2} = \frac{1}{2}k\frac{A^{2}}{2} = \frac{E}{2}$. Thus $K = E - U = \frac{E}{2}$ as well.
35. **a:** $v \propto \sqrt{T}$. So $\frac{v_2}{v_1} = \sqrt{1.21} = 1.10$, meaning the wave speed increases by $10\%$.
36. **b:** $T^{\prime} = 2\pi\sqrt{\frac{M + 3M}{k}} = 2\pi\sqrt{\frac{4M}{k}} = 2T$.
37. **b:** Amplitude is defined as the maximum magnitude of displacement from the equilibrium (mean) position.
38. **b:** End correction $e = \frac{l_2 - 3l_1}{2} = \frac{50 - 3(16)}{2} = \frac{2}{2} = 1.0\text{ cm}$.
39. **c:** Reflection of a displacement wave from a denser/rigid fixed boundary introduces a phase reversal of $\pi$ radians.
40. **c:** Wave intensity is given by $I = 2\pi^{2} f^{2} A^{2} \rho v \propto A^{2}$ (and $\propto f^{2}$).
