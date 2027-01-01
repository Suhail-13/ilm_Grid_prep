# Unit 6: Gravitation (Class 11 — Sequence 06 of 19)

## Complete List of AMUEEE Topics in Unit 6

- Topic 6.1: Kepler's laws of planetary motion. The universal law of gravitation.
- Topic 6.2: Acceleration due to gravity and its variation with altitude and depth.
- Topic 6.3: Gravitational potential energy; gravitational potential.
- Topic 6.4: Escape velocity. Orbital velocity of a satellite. Geo-stationary satellites.

---

## Topic 6.1: Kepler's Laws of Planetary Motion and the Universal Law of Gravitation

### Full Detailed Explanation

#### Everyday Intuition
Why doesn't the Moon crash into the Earth, and why doesn't it fly off into deep space? Because the Earth continuously pulls the Moon inward with an invisible tether—**Gravity**—while the Moon's sideways speed keeps it perpetually "falling around" the Earth. Before Newton discovered the formula for this invisible pull, Johannes Kepler carefully studied the sky and discovered three remarkably simple laws that every planet and satellite obeys.

#### Step-by-Step Concept Mechanism
1. **Kepler's Three Laws of Planetary Motion:**
   - **First Law (Law of Orbits):** Every planet revolves around the Sun in an **elliptical orbit**, with the Sun situated at one of the two foci of the ellipse.
     - Closest point to the Sun: **Perihelion** ($r_{\min}$, speed is **maximum**).
     - Farthest point from the Sun: **Aphelion** ($r_{\max}$, speed is **minimum**).
   - **Second Law (Law of Areas):** The line joining a planet to the Sun sweeps out **equal areas in equal intervals of time**.
     - Areal velocity is constant: $\frac{dA}{dt} = \frac{L}{2m} = \text{constant}$.
     - **Direct consequence of Conservation of Angular Momentum** ($L = mvr = \text{constant}$)! Since $r_{\min} < r_{\max}$, we have $v_{\max} > v_{\min}$ (planets move faster when closer to the Sun).
   - **Third Law (Law of Periods):** The square of the time period ($T$) of revolution of a planet is directly proportional to the cube of the semi-major axis ($a$, or orbital radius $r$ for a circle):
$$T^{2} \propto r^{3} \implies T^{2} = \left(\frac{4\pi^{2}}{GM}\right) r^{3}$$
2. **Newton's Universal Law of Gravitation:**
   - Every particle in the universe attracts every other particle with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them:
$$F = \frac{G m_1 m_2}{r^{2}}$$
   - **Universal Gravitational Constant:** $G = 6.67 \times 10^{-11}\text{ N}\cdot\text{m}^{2}/\text{kg}^{2}$.
   - **Key Properties:** Always **attractive**, acts along the line joining the two masses (central force), **independent of the medium** between the masses, and obeys Newton's third law ($\vec{F}_{12} = -\vec{F}_{21}$).
3. **Gravitational Field Intensity ($E$ or $g$):**
   - Force per unit test mass: $E = \frac{F}{m} = \frac{GM}{r^{2}}$ (pointing towards mass $M$).
   - **Inside a uniform hollow spherical shell:** Gravitational field is **ZERO** everywhere inside!
   - **Inside a uniform solid sphere (at distance $r < R$):** Field is proportional to $r$: $E = \frac{GM r}{R^{3}}$.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 380 165" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="380" height="165" fill="#ffffff"/>
  <!-- Elliptical Orbit -->
  <ellipse cx="190" cy="82" rx="145" ry="60" fill="#f8fafc" stroke="#2563eb" stroke-width="2"/>
  <!-- Sun at Focus -->
  <circle cx="110" cy="82" r="14" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <text x="110" y="112" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#b45309">Sun</text>
  <!-- Planet at Perihelion (Fast) -->
  <circle cx="45" cy="82" r="6" fill="#1d4ed8"/>
  <line x1="45" y1="82" x2="45" y2="38" stroke="#dc2626" stroke-width="2"/>
  <polygon points="45,38 41,46 49,46" fill="#dc2626"/>
  <text x="22" y="55" font-family="sans-serif" font-size="10" fill="#dc2626">v_max</text>
  <!-- Planet at Aphelion (Slow) -->
  <circle cx="335" cy="82" r="6" fill="#1d4ed8"/>
  <line x1="335" y1="82" x2="335" y2="110" stroke="#16a34a" stroke-width="2"/>
  <polygon points="335,110 331,102 339,102" fill="#16a34a"/>
  <text x="355" y="102" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#16a34a">v_min</text>
  <!-- Labels -->
  <text x="190" y="158" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">L = m v r = constant  (Kepler's 2nd Law)</text>
</svg>

#### Formulas, Symbols & SI Units
- Universal law of gravitation: $F = \frac{G m_1 m_2}{r^{2}}$
- Kepler's third law: $T^{2} = \frac{4\pi^{2}}{GM} r^{3}$
- Areal velocity: $\frac{dA}{dt} = \frac{L}{2m}$
- $F$: Gravitational force, SI unit is newton ($\text{N}$).
- $G$: Universal gravitational constant, $6.67 \times 10^{-11}\text{ N}\cdot\text{m}^{2}/\text{kg}^{2}$.
- $M, m$: Masses, SI unit is kilogram ($\text{kg}$).
- $r$: Distance between centres, SI unit is metre ($\text{m}$).
- $T$: Orbital time period, SI unit is second ($\text{s}$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking gravitational force between two masses changes if you place them inside water or oil. **Correction:** Unlike electrostatic force, gravity is **completely independent of the intervening medium**.
- **Trap 2:** In Kepler's 3rd law, using **altitude $h$** above the surface instead of **orbital radius $r = R + h$** from the planet's centre! **Correction:** Always measure $r$ from the **centre** of the planet ($r = R + h$).

#### AMUEEE Speed Shortcuts
- **Small Percentage Change in Orbit Radius:** Since $T \propto r^{3/2}$, for small changes:
$$\frac{\Delta T}{T}\% = \frac{3}{2}\left(\frac{\Delta r}{r}\%\right)$$
  (Example: If $r$ increases by $3\%$, $T$ increases by $\frac{3}{2} \times 3\% = 4.5\%$!)
- **General Power-Law Force ($F \propto \frac{1}{R^{n}}$):** If gravity varied as $1/R^{n}$, then:
$$T \propto R^{\frac{n + 1}{2}}$$
  (Check for $n = 2$: $T \propto R^{3/2}$!)

---

### Solved Examples (Topic 6.1)

#### Example 1 (Basic Foundation)
**Question:** Two spheres of masses $10\text{ kg}$ and $20\text{ kg}$ are separated by $2\text{ m}$. Find the gravitational force between them.
**Solution:**
- Step 1: $F = \frac{G m_1 m_2}{r^{2}} = \frac{6.67 \times 10^{-11} \times 10 \times 20}{2^{2}} = 6.67 \times 10^{-11} \times 50 = 3.335 \times 10^{-9}\text{ N}$.

#### Example 2 (Application)
**Question:** The distance of a planet from the Sun is $4$ times the Earth–Sun distance. What is its orbital period in Earth years?
**Solution:**
- Step 1: By Kepler's 3rd law, $\frac{T_2}{T_1} = \left(\frac{r_2}{r_1}\right)^{3/2} = (4)^{3/2} = 8$.
- Step 2: $T_2 = 8 \times 1\text{ year} = 8\text{ years}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A planet moves around the Sun in an elliptical orbit. Its speeds at perihelion ($r_1$) and aphelion ($r_2$) are $v_1$ and $v_2$. If $r_2 = 3 r_1$, find $v_1 / v_2$.
**Solution:**
- Step 1: By conservation of angular momentum, $m v_1 r_1 = m v_2 r_2 \implies \frac{v_1}{v_2} = \frac{r_2}{r_1} = 3$.

#### Example 4 (Application)
Two stars of masses $M$ and $2M$ are separated by a distance $d$ and revolve in circular orbits around their common centre of mass solely under their mutual gravitational attraction. Find the time period of revolution of the binary star system.

**Solution:**
Locate the centre of mass at distance $r_1$ from mass $M$ and $r_2$ from mass $2M$:
$$r_1 = \frac{2M}{M + 2M} d = \frac{2d}{3}, \qquad r_2 = \frac{d}{3}$$
Both stars revolve with the same angular speed $\omega$. For the star of mass $M$, the mutual gravitational force supplies the centripetal force:
$$\frac{G(M)(2M)}{d^{2}} = M \omega^{2} r_1 = M \omega^{2}\left(\frac{2d}{3}\right)$$
Cancelling $2M$:
$$\omega^{2} = \frac{3GM}{d^{3}} \implies T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{d^{3}}{3GM}}$$
*(Shortcut: for any binary system, $T = 2\pi\sqrt{\frac{d^{3}}{G(M_1 + M_2)}}$.)*

#### Example 5 (AMUEEE Entrance Level)
A planet orbits the Sun in an elliptical path with closest distance (perihelion) $r_1 = R$ and farthest distance (aphelion) $r_2 = 3R$. Find (a) the ratio of its speeds $v_1 / v_2$ at perihelion and aphelion, (b) the ratio of its kinetic energies $K_1 / K_2$, and (c) the semi-major axis $a$ of the orbit.

**Solution:**
**(a) Speed ratio:** Because the gravitational torque about the Sun is zero, angular momentum $L = m v r$ is conserved at the turning points (where $\vec{v} \perp \vec{r}$):
$$m v_1 r_1 = m v_2 r_2 \implies \frac{v_1}{v_2} = \frac{r_2}{r_1} = \frac{3R}{R} = 3$$

**(b) Kinetic energy ratio:**
$$\frac{K_1}{K_2} = \left(\frac{v_1}{v_2}\right)^{2} = 3^{2} = 9$$

**(c) Semi-major axis:**
$$a = \frac{r_1 + r_2}{2} = \frac{R + 3R}{2} = 2R$$

---

### "Try These" Questions (Topic 6.1)
1. **[AMUEEE 2015]** Suppose the gravitational force varies inversely as the $n^{\text{th}}$ power of distance. Then, the time period of a planet in a circular orbit of radius $R$ around the Sun will be proportional to:
   a) $R^{\frac{n + 1}{2}}$
   b) $R^{\frac{n - 1}{2}}$
   c) $R^{n}$
   d) $R^{\frac{n - 2}{2}}$

2. **[AMUEEE 2020]** Kepler's third law states that the square of period of revolution ($T$) of a planet around the Sun is proportional to the third power of average distance $r$ between the Sun and the planet, i.e., $T^{2} = K r^{3}$. If masses of the Sun and the planet are $M$ and $m$ respectively, then the relation between $G$ and $K$ is:
   a) $G K = 4\pi^{2}$
   b) $G M K = 4\pi^{2}$
   c) $K = G$
   d) $K = 1/G$

3. **[AMUEEE 2022]** The period of revolution of planet A round the Sun is $8$ times that of B. The distance of A from the Sun is how many times greater than that of B from the Sun?
   a) $5$
   b) $4$
   c) $3$
   d) $2$

4. **[AMUEEE 2025]** A satellite is revolving in a stable circular orbit of radius $R$ and time period is $T$. If the orbital radius of another satellite is $1.03R$, then the percentage change in time period of the second satellite as compared to the first will be:
   a) $1.5\%$
   b) $2.5\%$
   c) $3.5\%$
   d) $4.5\%$

5. **[Practice Question]** Kepler's second law (Law of Areas) is a direct consequence of the law of conservation of:
   a) Linear momentum
   b) Energy
   c) Angular momentum
   d) Mass

6. **[Practice Question]** The gravitational field intensity inside a uniform hollow spherical shell of mass $M$ and radius $R$ is:
   a) $\frac{GM}{R^{2}}$
   b) $\frac{GM}{2R^{2}}$
   c) Zero
   d) Infinite

7. **[Practice Question]** If the distance between two point masses is doubled and each mass is also doubled, the gravitational force between them:
   a) Remains unchanged
   b) Becomes 2 times
   c) Becomes 4 times
   d) Becomes half

8. **[AMUEEE 2024]** A particle is moving with uniform speed along the circumference of a circle of radius $R$ under the action of a central force $F$ which is inversely proportional to $R^{3}$. Its time period of revolution will be given by:
   a) $T \propto R^{\frac{5}{2}}$
   b) $T \propto R^{2}$
   c) $T \propto R^{\frac{4}{3}}$
   d) $T \propto R^{\frac{3}{2}}$

9. **[Practice Question]** If the distance between the Sun and the Earth increases to $4$ times its present value, the duration of one year would become:
   a) $2$ years
   b) $4$ years
   c) $8$ years
   d) $16$ years

10. **[Practice Question]** Three equal masses, each of mass $m$, are placed at the vertices of an equilateral triangle of side $a$. The net gravitational force on any one mass is:
   a) $\frac{2Gm^{2}}{a^{2}}$
   b) $\frac{\sqrt{3}\,Gm^{2}}{a^{2}}$
   c) $\frac{Gm^{2}}{a^{2}}$
   d) Zero

11. **[Practice Question]** A planet moves around the Sun with areal velocity $\frac{dA}{dt}$. If its angular momentum about the Sun is $L$ and its mass is $m$, then $\frac{dA}{dt}$ equals:
   a) $\frac{L}{m}$
   b) $\frac{L}{2m}$
   c) $\frac{2L}{m}$
   d) $\frac{mL}{2}$

12. **[Practice Question]** The gravitational force between two uniform spheres of masses $m_1$ and $m_2$ depends on the intervening medium between them as:
   a) Inversely proportional to dielectric constant
   b) Directly proportional to medium density
   c) Completely independent of the intervening medium
   d) Zero inside a metallic shell

13. **[Practice Question]** Two stars each of mass $M$ orbit their common centre of mass in a circle of separation $d$. The orbital speed of each star is:
   a) $\sqrt{\frac{GM}{d}}$
   b) $\sqrt{\frac{GM}{2d}}$
   c) $\sqrt{\frac{GM}{4d}}$
   d) $\sqrt{\frac{2GM}{d}}$

14. **[Practice Question]** A mass $M$ is split into two parts $m$ and $(M - m)$ placed a fixed distance apart. The gravitational attraction between the two parts is maximum when $\frac{m}{M}$ equals:
   a) $\frac{1}{4}$
   b) $\frac{1}{3}$
   c) $\frac{1}{2}$
   d) $\frac{2}{3}$

15. **[Practice Question]** A planet has semi-major axis $a = 4\text{ AU}$. Its orbital period around the Sun in Earth years is:
   a) $4$ years
   b) $8$ years
   c) $16$ years
   d) $64$ years

#### Answer Key (Topic 6.1)
1. a
2. b
3. b
4. d
5. c
6. c
7. a
8. b
9. c
10. b
11. b
12. c
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 6.1)
1. **a:** $\frac{mv^{2}}{R} = \frac{GMm}{R^{n}} \implies v \propto R^{\frac{1-n}{2}}$. Thus $T = \frac{2\pi R}{v} \propto \frac{R}{R^{\frac{1-n}{2}}} = R^{\frac{n + 1}{2}}$.
2. **b:** $\frac{GMm}{r^{2}} = m\left(\frac{2\pi}{T}\right)^{2} r \implies T^{2} = \left(\frac{4\pi^{2}}{GM}\right) r^{3}$. Comparing with $T^{2} = K r^{3}$ gives $K = \frac{4\pi^{2}}{GM} \implies G M K = 4\pi^{2}$.
3. **b:** $\frac{r_A}{r_B} = \left(\frac{T_A}{T_B}\right)^{2/3} = (8)^{2/3} = (2^{3})^{2/3} = 4$.
4. **d:** Radius increases by $3\%$. Since $T \propto R^{3/2}$, $\frac{\Delta T}{T}\% = \frac{3}{2}(3\%) = 4.5\%$.
5. **c:** Areal velocity $\frac{dA}{dt} = \frac{L}{2m} = \text{constant}$ follows directly from conservation of angular momentum.
6. **c:** By Newton's shell theorem, the net gravitational force (and field) inside a uniform hollow spherical shell is strictly zero.
7. **a:** $F' = \frac{G(2m_1)(2m_2)}{(2r)^{2}} = \frac{4 G m_1 m_2}{4 r^{2}} = F$.
8. **b:** Equating central force to centripetal force: $\frac{k}{R^{3}} = m\omega^{2} R = m\frac{4\pi^{2}}{T^{2}}R \implies T^{2} = \frac{4\pi^{2}m}{k}R^{4} \implies T \propto R^{2}$. (Check: $F \propto R^{-n} \implies T \propto R^{(n+1)/2}$; for $n = 3$, $T \propto R^{2}$.)
9. **c:** By Kepler third law, $T^{2} \propto r^{3} \implies T' = T(4)^{3/2} = 8T = 8$ years.
10. **b:** Two forces of magnitude $F = \frac{Gm^{2}}{a^{2}}$ act at angle $60^{\circ}$ to each other. Resultant $= 2F\cos 30^{\circ} = \sqrt{3}\,F = \frac{\sqrt{3}\,Gm^{2}}{a^{2}}$.
11. **b:** By Kepler second law, areal velocity $\frac{dA}{dt} = \frac{L}{2m}$, which stays constant.
12. **c:** Gravity is universally attractive and cannot be shielded; the force $F = \frac{Gm_1 m_2}{r^{2}}$ is completely independent of the medium.
13. **b:** Each star moves in a circle of radius $r = d/2$. Equating gravity to centripetal force: $\frac{GM^{2}}{d^{2}} = \frac{Mv^{2}}{d/2} = \frac{2Mv^{2}}{d} \implies v = \sqrt{\frac{GM}{2d}}$.
14. **c:** The force is proportional to $f(m) = m(M - m)$. Setting $\frac{df}{dm} = M - 2m = 0$ gives $m = \frac{M}{2}$, so $\frac{m}{M} = \frac{1}{2}$.
15. **b:** For orbits around the Sun, $T_{\text{yr}} = a_{\text{AU}}^{3/2} = 4^{3/2} = 8$ years.

---

## Topic 6.2: Acceleration Due to Gravity ($g$) and Its Variation with Altitude and Depth

### Full Detailed Explanation

#### Everyday Intuition
Does a $1\text{ kg}$ weight weigh the exact same at the top of Mount Everest, at sea level, and deep inside a coal mine? No! Weight ($mg$) depends on the acceleration due to gravity $g$. Interestingly, **$g$ is maximum right on the Earth's surface**—whether you climb UP a mountain (altitude) OR dig DOWN into a mine (depth), **$g$ always decreases**!

#### Step-by-Step Concept Mechanism
1. **Acceleration Due to Gravity on Surface ($g$):**
   - Equating weight $mg$ to gravitational pull $\frac{GMm}{R^{2}}$:
$$g = \frac{GM}{R^{2}}$$
   - In terms of average density $\rho$ (since $M = \frac{4}{3}\pi R^{3}\rho$):
$$g = \frac{4}{3}\pi G R \rho$$
   - Notice: For planets of the **same density**, $g \propto R$!
2. **Variation with Altitude (Height $h$ above surface):**
   - Exact formula (valid for ANY height $h$):
$$g_h = \frac{g}{\left(1 + \frac{h}{R}\right)^{2}} = g\left(\frac{R}{R + h}\right)^{2}$$
   - Binomial approximation (valid ONLY when $h \ll R$):
$$g_h \approx g\left(1 - \frac{2h}{R}\right)$$
3. **Variation with Depth ($d$ below surface):**
   - Inside the Earth (assuming uniform density), only the inner sphere of radius $(R - d)$ pulls you! The outer shell exerts zero net pull.
   - Exact formula (valid for ALL depths $0 \le d \le R$):
$$g_d = g\left(1 - \frac{d}{R}\right)$$
   - At the **centre of the Earth** ($d = R$), $g_d = 0$ (weight is zero, though mass is unchanged!).

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 165" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="165" fill="#ffffff"/>
  <line x1="45" y1="135" x2="325" y2="135" stroke="#0f172a" stroke-width="2"/>
  <line x1="45" y1="135" x2="45" y2="20" stroke="#0f172a" stroke-width="2"/>
  <!-- Linear rise inside Earth (0 to R) -->
  <line x1="45" y1="135" x2="155" y2="35" stroke="#2563eb" stroke-width="2.5"/>
  <!-- 1/r^2 drop outside Earth (r > R) -->
  <path d="M 155 35 Q 200 105 315 125" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <!-- Dashed vertical at R -->
  <line x1="155" y1="35" x2="155" y2="135" stroke="#64748b" stroke-dasharray="4"/>
  <text x="155" y="150" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">r = R</text>
  <text x="328" y="139" font-family="sans-serif" font-size="11" fill="#0f172a">r</text>
  <text x="20" y="25" font-family="sans-serif" font-size="11" fill="#0f172a">g(r)</text>
  <text x="90" y="75" font-family="sans-serif" font-size="10" fill="#2563eb">g ~ r</text>
  <text x="235" y="85" font-family="sans-serif" font-size="10" fill="#dc2626">g ~ 1/r^2</text>
</svg>

#### Formulas, Symbols & SI Units
- Surface gravity: $g = \frac{GM}{R^{2}} = \frac{4}{3}\pi G R \rho$
- Gravity at height $h$: $g_h = \frac{g}{(1 + h/R)^{2}}$
- Gravity at depth $d$: $g_d = g\left(1 - \frac{d}{R}\right)$
- $g$: Acceleration due to gravity on surface, SI unit is $\text{m/s}^{2}$.
- $R$: Radius of planet, SI unit is metre ($\text{m}$).
- $\rho$: Average density of planet, SI unit is $\text{kg/m}^{3}$.

#### Common Mistakes & Traps
- **Trap 1:** Using $g_h = g\left(1 - \frac{2h}{R}\right)$ when $h$ is large (e.g., $h = R$ or $h = R/2$). **Correction:** For $h = R$, the exact formula gives $g_h = g/4$, whereas the approximation would give an absurd $-g$! Use the exact formula whenever $h$ is comparable to $R$.
- **Trap 2:** Assuming mass changes at the centre of the Earth. **Correction:** **Weight** ($mg$) becomes zero at the centre, while **mass** ($m$) remains constant everywhere.

#### AMUEEE Speed Shortcuts
- **Small Height vs. Depth Comparison:** For small distances ($h, d \ll R$), $g$ decreases **twice as fast with height** as with depth! For equal $g_h = g_d$:
$$d = 2h$$
- **Exact Same-Weight Distance ($h = d = x$, NOT small):** Setting $\frac{g}{(1 + x/R)^{2}} = g\left(1 - \frac{x}{R}\right)$ gives the famous golden-ratio result:
$$x = \frac{(\sqrt{5} - 1)R}{2} \approx 0.618 R$$

---

### Solved Examples (Topic 6.2)

#### Example 1 (Basic Foundation)
**Question:** At what depth below the Earth's surface does the value of $g$ become half of its value on the surface?
**Solution:**
- Step 1: $g_d = g\left(1 - \frac{d}{R}\right) = \frac{g}{2} \implies 1 - \frac{d}{R} = \frac{1}{2} \implies d = \frac{R}{2}$.

#### Example 2 (Application)
**Question:** At what height above the Earth's surface does $g$ become $1/9$ of its surface value?
**Solution:**
- Step 1: $\frac{g}{(1 + h/R)^{2}} = \frac{g}{9} \implies 1 + \frac{h}{R} = 3 \implies h = 2R$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A body weighs $72\text{ N}$ on the surface of the Earth. What is its weight at a height equal to half the radius of the Earth?
**Solution:**
- Step 1: $W_h = \frac{W}{(1 + h/R)^{2}} = \frac{72}{(1 + 1/2)^{2}} = \frac{72}{(3/2)^{2}} = \frac{72 \times 4}{9} = 32\text{ N}$.

#### Example 4 (Application)
Taking Earth's radius $R = 6.4 \times 10^{6}\text{ m}$, $g = 10\text{ m/s}^{2}$, and angular speed $\omega = 7.27 \times 10^{-5}\text{ rad/s}$, calculate (a) the reduction in $g$ at the equator due to Earth's rotation, and (b) the angular speed $\omega'$ required for objects at the equator to feel weightless.

**Solution:**
**(a) Reduction at the equator ($\lambda = 0^{\circ}$):**
$$g_{\text{pole}} - g_{\text{eq}} = \omega^{2} R = (7.27 \times 10^{-5})^{2}(6.4 \times 10^{6}) \approx 0.034\text{ m/s}^{2}$$

**(b) Condition for weightlessness at the equator:**
$$g' = g - \omega'^{2} R = 0 \implies \omega' = \sqrt{\frac{g}{R}} = \sqrt{\frac{10}{6.4 \times 10^{6}}} = \frac{1}{800} = 1.25 \times 10^{-3}\text{ rad/s}$$
This is roughly $\frac{1.25 \times 10^{-3}}{7.27 \times 10^{-5}} \approx 17$ times Earth's present rotational speed.

#### Example 5 (AMUEEE Entrance Level)
Find the exact depth $d$ below the Earth's surface (in terms of Earth's radius $R$) at which the acceleration due to gravity equals its exact value at a height $h = \frac{R}{2}$ above the surface. Also compare with the small-height approximation $d \approx 2h$.

**Solution:**
Because $h = R/2$ is **not** negligible compared to $R$, we must use the exact altitude formula:
$$g_h = \frac{g}{\left(1 + \frac{h}{R}\right)^{2}} = \frac{g}{\left(1 + \frac{1}{2}\right)^{2}} = \frac{g}{9/4} = \frac{4}{9}g$$
Equating this to the depth formula $g_d = g\left(1 - \frac{d}{R}\right)$:
$$1 - \frac{d}{R} = \frac{4}{9} \implies \frac{d}{R} = \frac{5}{9} \implies d = \frac{5}{9}R$$
*(Note: the small-height formula $d = 2h$ would have wrongly predicted $d = R$, which is a huge error here! Always check whether $h \ll R$.)*

---

### "Try These" Questions (Topic 6.2)
1. **[AMUEEE 2016]** The density of a newly discovered planet is twice that of Earth. The acceleration due to gravity at the surface of the planet is equal to that at the surface of the Earth. If the radius of the Earth is $R$, the radius of the planet would be:
   a) $4R$
   b) $2R$
   c) $R/2$
   d) $R/4$

2. **[AMUEEE 2024]** At what distance above and below the surface of the Earth will a body have the same weight (take radius of Earth as $R$)?
   a) $\sqrt{5}R - R$
   b) $\frac{\sqrt{3}R - R}{2}$
   c) $\frac{R}{2}$
   d) $\frac{\sqrt{5}R - R}{2}$

3. **[AMUEEE 2025 / 2026]** Two planets have the same average density, but their radii are $R_1$ and $R_2$. If acceleration due to gravity on these planets is $g_1$ and $g_2$ respectively, then:
   a) $\frac{g_1}{g_2} = \frac{R_1}{R_2}$
   b) $\frac{g_1}{g_2} = \frac{R_2}{R_1}$
   c) $\frac{g_1}{g_2} = \frac{R_1^{2}}{R_2^{2}}$
   d) $\frac{g_1}{g_2} = \frac{R_2^{2}}{R_1^{2}}$

4. **[Practice Question]** The weight of a body at the centre of the Earth is:
   a) Infinite
   b) Zero
   c) Same as on the surface
   d) Half of that on the surface

5. **[Practice Question]** If the value of $g$ at a small height $h$ above the Earth's surface is the same as at a depth $d$ below the surface ($h, d \ll R$), then:
   a) $d = h$
   b) $d = 2h$
   c) $h = 2d$
   d) $d = 4h$

6. **[Practice Question]** If the radius of the Earth were to shrink by $1\%$ while its mass remained the same, the acceleration due to gravity on the Earth's surface would:
   a) Decrease by $1\%$
   b) Increase by $1\%$
   c) Increase by $2\%$
   d) Decrease by $2\%$

7. **[Practice Question]** At what height above the Earth's surface is the value of $g$ equal to $25\%$ of its value on the surface?
   a) $R/2$
   b) $R$
   c) $2R$
   d) $3R$

8. **[AMUEEE Pattern Practice]** If the Earth shrinks in radius by $2\%$ while keeping its mass constant, the acceleration due to gravity at its surface will:
   a) Increase by $2\%$
   b) Decrease by $2\%$
   c) Increase by $4\%$
   d) Decrease by $4\%$

9. **[AMUEEE Pattern Practice]** The acceleration due to gravity at the surface of a planet of radius $R$ and mean density $\rho$ is proportional to:
   a) $\rho R^{2}$
   b) $\rho R$
   c) $\rho / R$
   d) $\rho^{2} R$

10. **[Practice Question]** At what depth below the Earth surface (radius $R$) does the acceleration due to gravity become $\frac{1}{4}$ of its surface value?
   a) $\frac{R}{4}$
   b) $\frac{R}{2}$
   c) $\frac{3R}{4}$
   d) $R$

11. **[Practice Question]** If a body weighs $90\text{ N}$ on the Earth surface, what is its weight at a height equal to twice the Earth radius ($h = 2R$)?
   a) $10\text{ N}$
   b) $22.5\text{ N}$
   c) $30\text{ N}$
   d) $45\text{ N}$

12. **[Practice Question]** As one moves from the equator to the poles on Earth, the effective value of acceleration due to gravity $g$:
   a) Decreases monotonically
   b) Increases monotonically
   c) Remains strictly constant
   d) First increases then decreases

13. **[Practice Question]** A planet has twice the mass and twice the radius of the Earth. The acceleration due to gravity on its surface (in terms of Earth $g$) is:
   a) $2g$
   b) $g$
   c) $g/2$
   d) $g/4$

14. **[Practice Question]** The ratio of the acceleration due to gravity at a height $h = 0.01R$ above the surface to that at a depth $d = 0.01R$ below the surface is approximately:
   a) $1 : 1$
   b) $0.98 : 0.99$
   c) $0.99 : 0.98$
   d) $2 : 1$

15. **[Practice Question]** If a pendulum clock accurate on Earth surface is taken deep inside a mine (depth $d$), the clock will:
   a) Run faster
   b) Run slower
   c) Keep exact time
   d) Stop immediately

#### Answer Key (Topic 6.2)
1. c
2. d
3. a
4. b
5. b
6. c
7. b
8. c
9. b
10. c
11. a
12. b
13. c
14. b
15. b

#### Step-by-Step Solutions (Topic 6.2)
1. **c:** $g = \frac{4}{3}\pi G R \rho$. Since $g_p = g_e$, we have $R_p \rho_p = R \rho_e \implies R_p (2\rho_e) = R \rho_e \implies R_p = R/2$.
2. **d:** Setting $g_h = g_d$ for $h = d = x$: $\frac{1}{(1 + x/R)^{2}} = 1 - \frac{x}{R}$. Let $y = x/R$: $1 = (1 - y)(1 + 2y + y^{2}) = 1 + y - y^{2} - y^{3} \implies y(y^{2} + y - 1) = 0 \implies y = \frac{-1 + \sqrt{5}}{2} \implies x = \frac{\sqrt{5}R - R}{2}$.
3. **a:** Since $g = \frac{4}{3}\pi G R \rho$ and $\rho$ is the same, $g \propto R \implies \frac{g_1}{g_2} = \frac{R_1}{R_2}$.
4. **b:** At the centre ($d = R$), $g_d = g(1 - R/R) = 0$, so weight is zero.
5. **b:** $g(1 - 2h/R) = g(1 - d/R) \implies d = 2h$.
6. **c:** $g = \frac{GM}{R^{2}} \implies \frac{\Delta g}{g}\% = -2\frac{\Delta R}{R}\% = -2(-1\%) = +2\%$ (increases by $2\%$).
7. **b:** $\frac{1}{(1 + h/R)^{2}} = \frac{1}{4} \implies 1 + \frac{h}{R} = 2 \implies h = R$.
8. **c:** $g = \frac{GM}{R^{2}} \implies \frac{\Delta g}{g} = -2\frac{\Delta R}{R} = -2(-2\%) = +4\%$ (increases by $4\%$).
9. **b:** $g = \frac{GM}{R^{2}} = \frac{G\left(\frac{4}{3}\pi R^{3}\rho\right)}{R^{2}} = \frac{4}{3}\pi G \rho R \propto \rho R$.
10. **c:** $g_d = g\left(1 - \frac{d}{R}\right) = \frac{g}{4} \implies \frac{d}{R} = \frac{3}{4} \implies d = \frac{3R}{4}$.
11. **a:** $W_h = \frac{W}{(1 + h/R)^{2}} = \frac{90}{(1 + 2)^{2}} = \frac{90}{9} = 10\text{ N}$.
12. **b:** Both Earth rotation ($g_{\text{eff}} = g - \omega^{2}R\cos^{2}\lambda$) and equatorial bulging ($R_{\text{pole}} < R_{\text{eq}}$) make $g$ smallest at the equator and largest at the poles.
13. **c:** $g_p = g\frac{M_p/M_e}{(R_p/R_e)^{2}} = g\frac{2}{2^{2}} = \frac{g}{2}$.
14. **b:** For small values, $g_h \approx g(1 - 2h/R) = 0.98g$ and $g_d = g(1 - d/R) = 0.99g$. So the ratio is $0.98 : 0.99$.
15. **b:** Inside a mine, $g$ decreases. Since $T = 2\pi\sqrt{L/g}$, the time period $T$ increases, so the pendulum clock runs **slower** (loses time).

---

## Topic 6.3: Gravitational Potential Energy and Gravitational Potential

### Full Detailed Explanation

#### Everyday Intuition
Imagine gravity as a deep pit (a "gravitational well") around the Earth. Far away in outer space (at infinity), you are on flat ground where gravitational energy is **zero**. Because gravity is always attractive, you fall *down* into the pit as you approach Earth—so your gravitational potential energy becomes **negative**! To climb out of the pit back to infinity, someone has to supply positive energy to bring your energy from negative back up to zero.

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Gravitational Potential V(r) = −GM/r &amp;amp; Potential Energy U(r) = −GMm/r" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u6t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u6t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u6t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u6t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u6t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="227" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Gravitational Potential V(r) = −GM/r &amp;amp; Potential Energy U(r) = −GMm/r</text>
  <line x1="80" y1="62" x2="570" y2="62" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u6t3)"/>
  <line x1="120" y1="210" x2="120" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u6t3)"/>
  <text x="578" y="66" font-family="system-ui,sans-serif" font-size="11" fill="currentColor">r</text>
  <text x="108" y="54" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="end" fill="#64748B">0</text>
  <text x="108" y="195" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#DC2626">V(r)</text>
  <line x1="220" y1="62" x2="220" y2="195" stroke="#64748B" stroke-dasharray="4,4"/>
  <text x="220" y="54" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">r = R</text>
  <!-- Inside solid sphere (parabolic) -->
  <path d="M 120 196 Q 175 188 220 154" fill="none" stroke="#B8860B" stroke-width="2.6"/>
  <!-- Outside (-GM/r) -->
  <path d="M 220 154 Q 310 86 555 70" fill="none" stroke="#2563EB" stroke-width="2.8"/>
  <circle cx="120" cy="196" r="4" fill="#DC2626"/>
  <text x="128" y="208" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">Centre: V = −1.5 GM/R</text>
  <circle cx="220" cy="154" r="4" fill="#B8860B"/>
  <text x="232" y="160" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">Surface: V = −GM/R</text>
  <text x="435" y="102" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">V ∝ −1/r → 0 as r → ∞</text>
</svg>

1. **Gravitational Potential Energy ($U$):**
   - The work done in bringing a mass $m$ slowly from infinity to a distance $r$ from mass $M$:
$$U = -\frac{GMm}{r}$$
   - Always **negative** because gravity is attractive. At $r = \infty$, $U = 0$ (its maximum value!).
   - **Work done in raising a mass $m$ from Earth's surface ($R$) to height $h$ ($R + h$):**
$$\Delta U = U_f - U_i = -\frac{GMm}{R + h} - \left(-\frac{GMm}{R}\right) = \frac{mgh}{1 + \frac{h}{R}}$$
   - Notice: When $h \ll R$, this reduces to the familiar Class 10 formula $\Delta U = mgh$!
2. **Gravitational Potential ($V$):**
   - Gravitational potential energy per unit test mass:
$$V = \frac{U}{m} = -\frac{GM}{r}$$
   - It is a **scalar** quantity (so potentials from multiple masses simply add algebraically!).
   - Relation with field: $E = -\frac{dV}{dr}$.
   - **Inside a uniform hollow spherical shell:** Since $E = 0$, the potential is **constant** everywhere inside and equals the surface value: $V_{\text{inside}} = -\frac{GM}{R}$.

#### Formulas, Symbols & SI Units
- Gravitational potential energy: $U = -\frac{GMm}{r}$
- Gravitational potential: $V = -\frac{GM}{r}$
- Energy to lift mass $m$ to height $h$: $\Delta U = \frac{mgh}{1 + h/R}$
- $U$: Gravitational potential energy, SI unit is joule ($\text{J}$).
- $V$: Gravitational potential, SI unit is $\text{J/kg}$.

#### Common Mistakes & Traps
- **Trap 1:** Using $\Delta U = mgh$ when $h$ is large (like $h = R$)! **Correction:** For $h = R$, $\Delta U = \frac{mgR}{1 + 1} = \frac{1}{2}mgR$ (NOT $mgR$!).
- **Trap 2:** Thinking gravitational potential is zero where the gravitational field is zero! **Correction:** Field is a vector (cancels between two masses), while potential is a negative scalar (adds up, never zero between two masses!).

#### AMUEEE Speed Shortcuts
- **Null-Field Point Between $m$ and $n^2 m$:** Between mass $m$ and mass $n^2 m$ separated by $r$, the zero-field point lies at distance $x = \frac{r}{n + 1}$ from $m$.
  - For $m$ and $4m$ ($n = 2$): $x = \frac{r}{3}$ from $m$, and potential there is ALWAYS:
$$V = -\frac{Gm}{r/3} - \frac{4Gm}{2r/3} = -\frac{3Gm}{r} - \frac{6Gm}{r} = -\frac{9Gm}{r}$$
  *(This exact question appeared in BOTH AMUEEE 2017 and AMUEEE 2024!)*

---

### Solved Examples (Topic 6.3)

#### Example 1 (Basic Foundation)
**Question:** Find the gravitational potential energy of a system of two $2\text{ kg}$ masses separated by $1\text{ m}$.
**Solution:**
- Step 1: $U = -\frac{G m_1 m_2}{r} = -\frac{6.67 \times 10^{-11} \times 2 \times 2}{1} = -2.67 \times 10^{-10}\text{ J}$.

#### Example 2 (Application)
**Question:** Find the work done in lifting a body of mass $m$ from Earth's surface to a height $h = 2R$.
**Solution:**
- Step 1: $\Delta U = \frac{mgh}{1 + h/R} = \frac{mg(2R)}{1 + 2} = \frac{2}{3}mgR$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Three equal point masses $m$ are placed at the vertices of an equilateral triangle of side $a$. Find the total gravitational potential energy of the system.
**Solution:**
- Step 1: There are 3 pairs of masses, each separated by distance $a$.
- Step 2: $U_{\text{total}} = 3 \times \left(-\frac{Gm^{2}}{a}\right) = -\frac{3Gm^{2}}{a}$.

#### Example 4 (Application)
Four point particles, each of mass $m$, are situated at the corners of a square of side $a$. Find (a) the gravitational potential energy of the system, and (b) the gravitational potential at the centre of the square.

**Solution:**
**(a) Gravitational potential energy:**
There are $\binom{4}{2} = 6$ distinct pairs:
- 4 side pairs, each separated by distance $a$,
- 2 diagonal pairs, each separated by distance $a\sqrt{2}$.

Summing pairwise energies:
$$U = -4\frac{Gm^{2}}{a} - 2\frac{Gm^{2}}{a\sqrt{2}} = -\frac{Gm^{2}}{a}\left(4 + \sqrt{2}\right)$$

**(b) Gravitational potential at the centre:**
Each corner is at distance $r = \frac{a}{\sqrt{2}}$ from the centre $O$. Because potential is a scalar, the contributions add directly:
$$V_O = 4\left(-\frac{Gm}{a/\sqrt{2}}\right) = -\frac{4\sqrt{2}\,Gm}{a}$$

#### Example 5 (AMUEEE Entrance Level)
Calculate the minimum work required to transfer a satellite of mass $m$ from a circular orbit of radius $2R$ around Earth to a higher circular orbit of radius $3R$ (express your answer in terms of $m, g,$ and Earth's radius $R$).

**Solution:**
The total mechanical energy of a satellite in a circular orbit of radius $r$ is $E(r) = -\frac{GMm}{2r}$.
- Initial energy at $r_1 = 2R$: $E_1 = -\frac{GMm}{4R}$.
- Final energy at $r_2 = 3R$: $E_2 = -\frac{GMm}{6R}$.

Work required equals the increase in total mechanical energy:
$$W = E_2 - E_1 = -\frac{GMm}{6R} - \left(-\frac{GMm}{4R}\right) = \frac{GMm}{R}\left(\frac{1}{4} - \frac{1}{6}\right) = \frac{GMm}{12R}$$
Using $GM = gR^{2}$:
$$W = \frac{mgR}{12}$$

---

### "Try These" Questions (Topic 6.3)
1. **[AMUEEE 2017 / 2024]** Two bodies of masses $m$ and $4m$ are placed at a distance $r$. The gravitational potential at a point on the line joining them where the gravitational field is zero is:
   a) $-\frac{6Gm}{r}$
   b) $-\frac{9Gm}{r}$
   c) Zero
   d) $-\frac{4Gm}{r}$

2. **[AMUEEE 2021]** The gravitational potential due to a thin uniform rod of mass $M$ and length $L$ at a point distant $d$ from the centre of the rod on the axial line of the rod is:
   a) $-\frac{GM}{L}\ln\left(\frac{2d + L}{2d - L}\right)$
   b) $-\frac{GM}{L}\ln\left(\frac{2d}{2d + L}\right)$
   c) $-\frac{GM}{L}\ln\left(\frac{L}{d}\right)$
   d) $-\frac{GM}{L}\ln\left(\frac{d}{L}\right)$

3. **[AMUEEE 2022]** If $E$ be the energy required to raise a satellite to a height $h$ above the surface of the Earth and $E'$ be the energy to put the same satellite into orbit at that height, then:
   a) $E = E'$
   b) $E = mgh$ and $E' = \frac{mgR}{2(1 + h/R)}$
   c) $E = \frac{mgh}{1 + h/R}$ and $E' = \frac{mgR}{2(1 + h/R)}$
   d) $E = \frac{mgh}{1 + h/R}$ and $E' = \frac{mgR}{1 + h/R}$

4. **[Practice Question]** The gravitational potential inside a uniform hollow spherical shell of mass $M$ and radius $R$ is:
   a) Zero
   b) $-\frac{GM}{R}$
   c) $-\frac{GM}{2R}$
   d) $-\frac{3GM}{2R}$

5. **[Practice Question]** The SI unit of gravitational potential is:
   a) $\text{J}$
   b) $\text{J/kg}$
   c) $\text{N/kg}$
   d) $\text{N}\cdot\text{m}^{2}/\text{kg}^{2}$

6. **[Practice Question]** The work done in raising a mass $m$ from Earth's surface to a height equal to Earth's radius $R$ is:
   a) $mgR$
   b) $\frac{1}{2}mgR$
   c) $2mgR$
   d) $\frac{1}{4}mgR$

7. **[Practice Question]** As a body moves away from the Earth, its gravitational potential energy:
   a) Increases (becomes less negative)
   b) Decreases (becomes more negative)
   c) Remains constant
   d) Becomes zero immediately

8. **[AMUEEE Pattern Practice]** The work done in moving a particle of mass $m$ from the surface of the Earth (radius $R$) to a height $h = 2R$ above the surface is:
   a) $\frac{1}{2}mgR$
   b) $\frac{2}{3}mgR$
   c) $mgR$
   d) $\frac{3}{2}mgR$

9. **[AMUEEE Pattern Practice]** The gravitational potential at the surface of a uniform solid sphere of mass $M$ and radius $R$ is $V_s$. The gravitational potential at its centre is:
   a) $0$
   b) $V_s$
   c) $\frac{3}{2}V_s$
   d) $2V_s$

10. **[Practice Question]** Three particles each of mass $m$ lie at the corners of an equilateral triangle of side $a$. The total gravitational potential energy of the system is:
   a) $-\frac{Gm^{2}}{a}$
   b) $-\frac{2Gm^{2}}{a}$
   c) $-\frac{3Gm^{2}}{a}$
   d) $-\frac{3Gm^{2}}{2a}$

11. **[Practice Question]** If the gravitational potential in a region is constant ($V = -V_0$), the gravitational field intensity in that region is:
   a) $V_0$
   b) $-V_0$
   c) $0$
   d) Infinite

12. **[Practice Question]** The gravitational potential energy of two point masses $m_1$ and $m_2$ separated by distance $r$ is zero when:
   a) $r = 0$
   b) $r = R$
   c) $r \to \infty$
   d) $m_1 = m_2$

13. **[Practice Question]** A body of mass $m$ is lifted from the surface of the Earth to a height $h = 3R$. The change in its gravitational potential energy is:
   a) $\frac{3}{4}mgR$
   b) $3mgR$
   c) $\frac{1}{4}mgR$
   d) $\frac{4}{3}mgR$

14. **[Practice Question]** At what distance from the Earth centre (outside the Earth) is the gravitational potential half of its surface value?
   a) $1.5R$
   b) $2R$
   c) $3R$
   d) $4R$

15. **[Practice Question]** The relation between gravitational potential $V$ and gravitational field intensity $E_g$ along the $x$-axis is:
   a) $E_g = +\frac{dV}{dx}$
   b) $E_g = -\frac{dV}{dx}$
   c) $E_g = -V x$
   d) $V = -\frac{dE_g}{dx}$

#### Answer Key (Topic 6.3)
1. b
2. a
3. c
4. b
5. b
6. b
7. a
8. b
9. c
10. c
11. c
12. c
13. a
14. b
15. b

#### Step-by-Step Solutions (Topic 6.3)
1. **b:** Zero field at distance $x$ from $m$: $\frac{Gm}{x^{2}} = \frac{G(4m)}{(r - x)^{2}} \implies r - x = 2x \implies x = \frac{r}{3}$. Potential $V = -\frac{Gm}{r/3} - \frac{4Gm}{2r/3} = -\frac{9Gm}{r}$.
2. **a:** Integrate $dV = -\frac{G(M/L)dx}{x}$ from $x = d - L/2$ to $x = d + L/2$: $V = -\frac{GM}{L}\ln\left(\frac{d + L/2}{d - L/2}\right) = -\frac{GM}{L}\ln\left(\frac{2d + L}{2d - L}\right)$.
3. **c:** Energy to raise to height $h$ is $E = \Delta U = \frac{mgh}{1 + h/R}$. Kinetic energy needed to put it in circular orbit at radius $R + h$ is $E' = \frac{GMm}{2(R + h)} = \frac{gR^{2}m}{2R(1 + h/R)} = \frac{mgR}{2(1 + h/R)}$.
4. **b:** Potential inside a hollow spherical shell is constant and equal to the surface potential $-\frac{GM}{R}$.
5. **b:** $V = U/m$, so its SI unit is $\text{J/kg}$.
6. **b:** $\Delta U = \frac{mgR}{1 + R/R} = \frac{1}{2}mgR$.
7. **a:** $U = -\frac{GMm}{r}$. As $r$ increases, $U$ becomes less negative (approaches $0$), so it **increases**.
8. **b:** Using $W = \frac{mgh}{1 + h/R}$ with $h = 2R$: $W = \frac{2mgR}{1 + 2} = \frac{2}{3}mgR$.
9. **c:** For a solid sphere, $V_s = -\frac{GM}{R}$ and $V_{\text{centre}} = -\frac{3GM}{2R} = \frac{3}{2}V_s$.
10. **c:** There are 3 identical pairs each separated by $a$, so $U = -3\frac{Gm^{2}}{a}$.
11. **c:** Since $E_g = -\frac{dV}{dr}$, the derivative of a constant potential is identically zero.
12. **c:** By convention, $U(r) = -\frac{Gm_1 m_2}{r}$ takes its zero reference level at infinite separation ($r \to \infty$).
13. **a:** $\Delta U = -\frac{GMm}{4R} - \left(-\frac{GMm}{R}\right) = \frac{3GMm}{4R} = \frac{3}{4}mgR$.
14. **b:** $V(r) = -\frac{GM}{r} = \frac{1}{2}\left(-\frac{GM}{R}\right) \implies r = 2R$ (i.e., height $h = R$ above the surface).
15. **b:** The conservative gravitational field points toward decreasing potential, so $E_g = -\frac{dV}{dx}$.

---

## Topic 6.4: Escape Velocity, Orbital Velocity of a Satellite, and Geostationary Satellites

### Full Detailed Explanation

#### Everyday Intuition
Throw a ball upward—it comes back down. Throw it harder—it goes higher, then still comes back. Now imagine firing a rocket so fast that Earth's gravity can NEVER pull it back, and it escapes into outer space forever! That minimum launch speed is called **Escape Velocity** ($11.2\text{ km/s}$ on Earth). If instead you launch a satellite sideways at just the right speed (**Orbital Velocity**, $\approx 7.9\text{ km/s}$ near Earth), it stays locked in a circular orbit around Earth!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Orbital Velocity (v₀), Escape Velocity (vₑ = √2 v₀) &amp;amp; Geostationary Orbit" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u6t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u6t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u6t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u6t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u6t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="227" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Orbital Velocity (v₀), Escape Velocity (vₑ = √2 v₀) &amp;amp; Geostationary Orbit</text>
  <circle cx="215" cy="130" r="44" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="2"/>
  <text x="215" y="134" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Earth (M, R)</text>
  <circle cx="215" cy="130" r="82" fill="none" stroke="#B8860B" stroke-width="1.8" stroke-dasharray="6,4"/>
  <circle cx="297" cy="130" r="7" fill="#0F9D58"/>
  <line x1="297" y1="130" x2="297" y2="70" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u6t4)"/>
  <text x="307" y="84" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">v₀ = √(GM/r)</text>
  <path d="M 215 86 C 255 46, 330 42, 378 60" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#ar-u6t4)"/>
  <text x="320" y="45" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">Escape: vₑ = 11.2 km/s</text>
  <rect x="380" y="86" width="230" height="114" rx="8" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="495" y="108" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Key Satellite Relations</text>
  <text x="495" y="130" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#2563EB">Near Earth: v₀ ≈ 7.9 km/s</text>
  <text x="495" y="148" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#DC2626">vₑ = √2 · v₀ = √(2gR)</text>
  <text x="495" y="166" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">E_total = −GMm/(2r) = −KE</text>
  <text x="495" y="184" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Geostationary: T = 24 h, h ≈ 36,000 km</text>
</svg>

1. **Escape Velocity ($v_e$):**
   - Minimum speed needed from a planet's surface to reach infinity with zero speed ($K_i + U_i = 0 \implies \frac{1}{2}mv_e^{2} - \frac{GMm}{R} = 0$):
$$v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR}$$
   - **Independent of the mass** of the projected body AND **independent of the launch angle**!
   - If a body is projected with speed $v > v_e$, its residual speed in interstellar space (at infinity) is:
$$v_{\infty} = \sqrt{v^{2} - v_e^{2}}$$
2. **Orbital Velocity ($v_o$) & Energy of a Satellite:**
   - Centripetal force $=$ Gravitational force: $\frac{mv_o^{2}}{r} = \frac{GMm}{r^{2}}$:
$$v_o = \sqrt{\frac{GM}{r}} = \sqrt{\frac{GM}{R + h}}$$
   - For a satellite **close to Earth's surface** ($h \ll R$): $v_o = \sqrt{gR}$, and:
$$v_e = \sqrt{2}\, v_o$$
   - **Energies of an orbiting satellite:**
     - Kinetic Energy: $K = +\frac{GMm}{2r}$
     - Potential Energy: $U = -\frac{GMm}{r}$
     - Total Energy: $E = K + U = -\frac{GMm}{2r}$
     - **Golden Ratio:** $E = -K = \frac{U}{2}$ (and Binding Energy $= +K = +\frac{GMm}{2r}$).
3. **Geostationary Satellites:**
   - A satellite that appears **stationary** from a fixed point on Earth (used for TV broadcasting and communication).
   - **Conditions:**
     - Time period $T = 24\text{ hours}$ (matches Earth's rotation).
     - Orbits in the **equatorial plane** from **West to East**.
     - Height above Earth's surface $h \approx 36,000\text{ km}$ (orbital radius $r \approx 42,400\text{ km} \approx 6.6 R_e$).

#### Formulas, Symbols & SI Units
- Escape velocity: $v_e = \sqrt{\frac{2GM}{R}} = \sqrt{2gR}$
- Interstellar residual speed: $v_{\infty} = \sqrt{v^{2} - v_e^{2}}$
- Orbital velocity: $v_o = \sqrt{\frac{GM}{R + h}}$
- Satellite energy relation: $E = -K = \frac{U}{2} = -\frac{GMm}{2r}$
- $v_e$: Escape velocity, SI unit is $\text{m/s}$.
- $v_o$: Orbital velocity, SI unit is $\text{m/s}$.
- $E$: Total mechanical energy of satellite, SI unit is joule ($\text{J}$).

#### Common Mistakes & Traps
- **Trap 1:** Subtracting speeds linearly ($v_{\infty} = v - v_e$) instead of using energy conservation ($v_{\infty} = \sqrt{v^{2} - v_e^{2}}$)! **Correction:** Always use squares: if $v = 3v_e$, then $v_{\infty} = \sqrt{9 - 1}\,v_e = \sqrt{8}\,v_e \approx 2.83 v_e$ (NOT $2v_e$!).
- **Trap 2:** Forgetting that $v_e \propto \sqrt{\frac{M}{R}}$ (or $v_e \propto R\sqrt{\rho}$ when density is given).

#### AMUEEE Speed Shortcuts
- **Escape Velocity Scaling:**
$$v_e \propto \sqrt{\frac{M}{R}} \propto \sqrt{gR} \propto R\sqrt{\rho}$$
- **Percentage Increase to Escape from Orbit:** Since $v_e = \sqrt{2} v_o \approx 1.414 v_o$, an orbiting satellite needs a **$41.4\%$ increase in speed** (or **$100\%$ increase in kinetic energy**) to escape to infinity!

---

### Solved Examples (Topic 6.4)

#### Example 1 (Basic Foundation)
**Question:** If the orbital velocity of a satellite close to Earth is $8\text{ km/s}$, what is the escape velocity from Earth?
**Solution:**
- Step 1: $v_e = \sqrt{2} v_o = 1.414 \times 8 \approx 11.3\text{ km/s}$.

#### Example 2 (Application)
**Question:** A satellite has kinetic energy $K$ in a circular orbit. What is its potential energy and total mechanical energy?
**Solution:**
- Step 1: Using $E = -K = \frac{U}{2}$, we immediately get $U = -2K$ and $E = -K$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A body is projected from Earth's surface with twice the escape velocity ($2v_e$). Find its speed far away from Earth.
**Solution:**
- Step 1: $v_{\infty} = \sqrt{v^{2} - v_e^{2}} = \sqrt{(2v_e)^{2} - v_e^{2}} = \sqrt{3}\, v_e$.

#### Example 4 (Application)
A satellite of mass $m$ orbits the Earth in a circular orbit of radius $2R$ (where $R$ is Earth's radius). Find the minimum additional speed $\Delta v$ that must be imparted to it instantaneously so that it escapes to infinity.

**Solution:**
- Orbital speed at radius $r = 2R$:
  $$v_o = \sqrt{\frac{GM}{2R}}$$
- Escape speed from radius $r = 2R$:
  $$v_{\text{esc}} = \sqrt{\frac{2GM}{r}} = \sqrt{\frac{2GM}{2R}} = \sqrt{\frac{GM}{R}} = \sqrt{2}\,v_o$$
Therefore the required velocity boost is:
$$\Delta v = v_{\text{esc}} - v_o = (\sqrt{2} - 1)\sqrt{\frac{GM}{2R}} = (\sqrt{2} - 1)v_o = \left(1 - \frac{1}{\sqrt{2}}\right)\sqrt{gR}$$

#### Example 5 (AMUEEE Entrance Level)
A rocket is launched vertically upward from the Earth's surface with a speed $v$. What minimum launch speed (in terms of Earth's escape velocity $v_e = \sqrt{2gR}$) is required for the rocket to reach a maximum height $h = 3R$ above the surface?

**Solution:**
At maximum height $h = 3R$, the rocket's distance from the centre of the Earth is $r = R + 3R = 4R$ and its speed is momentarily zero. By conservation of mechanical energy:
$$\frac{1}{2}mv^{2} - \frac{GMm}{R} = 0 - \frac{GMm}{4R}$$
$$\frac{1}{2}mv^{2} = \frac{3GMm}{4R} \implies v^{2} = \frac{3GM}{2R} = \frac{3}{4}\left(\frac{2GM}{R}\right) = \frac{3}{4}v_e^{2}$$
Taking the square root:
$$v = \frac{\sqrt{3}}{2}v_e$$

---

### "Try These" Questions (Topic 6.4)
1. **[AMUEEE 2019]** A particle falls towards Earth from infinity. Its velocity on reaching the Earth would be:
   a) Infinity
   b) $\sqrt{2gR}$
   c) $2\sqrt{gR}$
   d) Zero

2. **[AMUEEE 2022]** The escape velocity of a projectile on the Earth's surface is $11.2\text{ km/s}$. A body is projected out with thrice this speed. What will be the speed of the body far away from the Earth?
   a) $11.7\text{ km/s}$
   b) $31.7\text{ km/s}$
   c) $42.4\text{ km/s}$
   d) $73.2\text{ km/s}$

3. **[AMUEEE 2024]** Escape velocity of a body from Earth is $11.2\text{ km/s}$. If the radius of a planet be one-third the radius of Earth and mass be one-sixth that of Earth, the escape velocity from the planet is:
   a) $11.2\text{ km/s}$
   b) $8.4\text{ km/s}$
   c) $4.2\text{ km/s}$
   d) $7.9\text{ km/s}$

4. **[AMUEEE 2026]** The escape velocity of a planet having mass $6$ times and radius $2$ times that of the Earth is ($v_e$ is the escape velocity of the Earth):
   a) $2\sqrt{3}\, v_e$
   b) $\sqrt{3}\, v_e$
   c) $\frac{v_e}{\sqrt{3}}$
   d) $2 v_e$

5. **[Practice Question]** The time period of a geostationary satellite is:
   a) $12\text{ hours}$
   b) $24\text{ hours}$
   c) $365\text{ days}$
   d) $84.6\text{ minutes}$

6. **[Practice Question]** The ratio of kinetic energy to the total energy of a satellite revolving in a circular orbit is:
   a) $1 : 1$
   b) $-1 : 1$
   c) $1 : 2$
   d) $-2 : 1$

7. **[Practice Question]** The escape velocity of a body from Earth's surface depends on:
   a) Mass of the body
   b) Angle of projection
   c) Mass and radius of Earth
   d) Shape of the body

8. **[AMUEEE Pattern Practice]** The percentage increase in the orbital speed of a satellite revolving close to Earth surface required to make it escape Earth gravity is approximately:
   a) $29.3\%$
   b) $41.4\%$
   c) $50.0\%$
   d) $100\%$

9. **[Practice Question]** A planet has mean density equal to that of Earth and radius twice that of Earth. If Earth escape velocity is $v_e$, the planet escape velocity is:
   a) $v_e$
   b) $\sqrt{2}\,v_e$
   c) $2v_e$
   d) $4v_e$

10. **[Practice Question]** The orbital velocity of a satellite revolving close to the Earth surface is $v_0$. What is the orbital velocity of another satellite revolving at height $h = 3R$ above the surface?
   a) $\frac{v_0}{2}$
   b) $\frac{v_0}{\sqrt{3}}$
   c) $\frac{v_0}{4}$
   d) $\frac{v_0}{\sqrt{2}}$

11. **[Practice Question]** The total mechanical energy of a satellite orbiting at radius $r$ is $-E_0$ (with $E_0 > 0$). Its kinetic energy and gravitational potential energy are respectively:
   a) $+E_0$ and $-2E_0$
   b) $+2E_0$ and $-3E_0$
   c) $+E_0/2$ and $-3E_0/2$
   d) $+2E_0$ and $-E_0$

12. **[Practice Question]** If a satellite orbits very close to a planet of mean density $\rho$, its orbital time period $T$ depends on $\rho$ as:
   a) $T \propto \rho$
   b) $T \propto \rho^{-1/2}$
   c) $T \propto \rho^{1/2}$
   d) $T \propto \rho^{-3/2}$

13. **[Practice Question]** The escape velocity from the Moon surface (roughly $g_m \approx g/6$, $R_m \approx R/4$) compared to Earth ($v_e \approx 11.2\text{ km/s}$) is approximately:
   a) $2.3\text{ km/s}$
   b) $4.6\text{ km/s}$
   c) $5.6\text{ km/s}$
   d) $7.9\text{ km/s}$

14. **[Practice Question]** A geostationary satellite must be placed above which plane of the Earth?
   a) Polar plane
   b) Equatorial plane
   c) Plane inclined at $45^{\circ}$ to the equator
   d) Any plane passing through the Earth centre

15. **[Practice Question]** A body projected vertically upward from Earth surface with speed $v_e/2$ reaches a maximum height $h$ equal to:
   a) $R/4$
   b) $R/3$
   c) $R/2$
   d) $R$

#### Answer Key (Topic 6.4)
1. b
2. b
3. d
4. b
5. b
6. b
7. c
8. b
9. c
10. a
11. a
12. b
13. a
14. b
15. b

#### Step-by-Step Solutions (Topic 6.4)
1. **b:** By conservation of energy, falling from infinity to Earth's surface is the exact reverse of escaping, so $v = \sqrt{2gR}$.
2. **b:** $v_{\infty} = \sqrt{(3v_e)^{2} - v_e^{2}} = \sqrt{8}\,v_e = 2.828 \times 11.2 \approx 31.7\text{ km/s}$.
3. **d:** $v_e \propto \sqrt{\frac{M}{R}}$. Ratio $\frac{v_p}{v_e} = \sqrt{\frac{1/6}{1/3}} = \sqrt{\frac{1}{2}} = \frac{1}{\sqrt{2}}$. Thus $v_p = \frac{11.2}{1.414} \approx 7.9\text{ km/s}$.
4. **b:** $\frac{v_p}{v_e} = \sqrt{\frac{M_p / M_e}{R_p / R_e}} = \sqrt{\frac{6}{2}} = \sqrt{3} \implies v_p = \sqrt{3}\, v_e$.
5. **b:** A geostationary satellite matches Earth's rotation period of $24\text{ hours}$.
6. **b:** Since $E = -K$, the ratio $K / E = -1 : 1$.
7. **c:** $v_e = \sqrt{2GM/R}$ depends only on Earth's mass $M$ and radius $R$.
8. **b:** $v_e = \sqrt{2}\,v_o \approx 1.414\,v_o$. Percentage increase $= \frac{v_e - v_o}{v_o} \times 100\% \approx 41.4\%$.
9. **c:** $v_e = \sqrt{\frac{2GM}{R}} = R\sqrt{\frac{8\pi G \rho}{3}} \propto R\sqrt{\rho}$. For same $\rho$ and $2R$, escape velocity becomes $2v_e$.
10. **a:** $v = \sqrt{\frac{GM}{R+h}} = \sqrt{\frac{GM}{4R}} = \frac{v_0}{2}$.
11. **a:** For a circular orbit: $K = -E_{\text{total}} = +E_0$, and $U = 2E_{\text{total}} = -2E_0$.
12. **b:** $T = 2\pi\sqrt{\frac{R^{3}}{GM}} = 2\pi\sqrt{\frac{R^{3}}{G\left(\frac{4}{3}\pi R^{3}\rho\right)}} = \sqrt{\frac{3\pi}{G\rho}} \propto \rho^{-1/2}$, independent of $R$!
13. **a:** $v_{e,m} = v_e\sqrt{\frac{1}{6}\times\frac{1}{4}} = \frac{11.2}{\sqrt{24}} \approx \frac{11.2}{4.9} \approx 2.29\text{ km/s} \approx 2.3\text{ km/s}$.
14. **b:** To remain fixed above the same point on the rotating Earth, a geostationary satellite must orbit in the equatorial plane from west to east with period $24\text{ h}$.
15. **b:** Energy conservation: $\frac{1}{2}m\left(\frac{v_e}{2}\right)^{2} = \frac{mgh}{1 + h/R}$. Since $\frac{1}{2}mv_e^{2} = mgR$, we get $\frac{mgR}{4} = \frac{mgh}{1+h/R} \implies R + h = 4h \implies h = \frac{R}{3}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** A rocket is launched vertically upward from the surface of the Earth with an initial velocity of $10\text{ km/s}$. If the radius of the Earth is $6400\text{ km}$ and atmospheric resistance is negligible, find the distance above the surface of the Earth that the rocket will go ($g = 9.8\text{ m/s}^{2}$):
   a) $2.5 \times 10^{4}\text{ km}$
   b) $3.0 \times 10^{4}\text{ km}$
   c) $4.0 \times 10^{3}\text{ km}$
   d) $3.0 \times 10^{3}\text{ km}$

2. **[AMUEEE 2015]** A geostationary satellite is in an orbit of radius $36000\text{ km}$. Approximately what would be the time period of a spy satellite orbiting a few hundred kilometres above the surface of the Earth? (Earth radius $= 6400\text{ km}$)
   a) $1\text{ h}$
   b) $2\text{ h}$
   c) $4\text{ h}$
   d) $8\text{ h}$

3. **[AMUEEE 2016]** An asteroid of mass $2 \times 10^{-4} M_e$, where $M_e$ is the mass of the Earth, revolves in a circular orbit around the Sun at a distance that is twice Earth's distance from the Sun. Find the ratio of the kinetic energy of the asteroid to that of Earth:
   a) $0.9 \times 10^{-6}$
   b) $1.6 \times 10^{-5}$
   c) $3.6 \times 10^{-5}$
   d) $1.0 \times 10^{-4}$

4. **[AMUEEE 2017]** A satellite of mass $M$ is revolving in a circular orbit of radius $r$ around the Earth. Time of revolution of the satellite is:
   a) $T \propto r^{1/2}$
   b) $T \propto r^{3/2}$
   c) $T \propto r^{-1/2}$
   d) $T \propto r^{-3/2}$

5. **[AMUEEE 2018]** A small satellite is in an elliptical orbit around the Earth. $L$ denotes the magnitude of its angular momentum and $K$ denotes its kinetic energy. If position 1 is apogee (farthest) and position 2 is perigee (closest), then:
   a) $L_2 = L_1$, $K_2 = K_1$
   b) $L_2 = L_1$, $K_2 > K_1$
   c) $L_2 > L_1$, $K_2 < K_1$
   d) $L_2 = L_1$, $K_2 < K_1$

6. **[AMUEEE 2021]** A uniform solid sphere of radius $R$ exerts gravitational force $F$ on a particle placed at $2R$ from the centre of the sphere. A spherical cavity of radius $R/2$ is made (touching the centre and the surface on the side facing the particle). The sphere with cavity now applies a force $F'$ on the same particle. The ratio $F'/F$ is:
   a) $\frac{7}{9}$
   b) $\frac{7}{8}$
   c) $\frac{4}{5}$
   d) $\frac{3}{4}$

7. **[AMUEEE 2021]** A spherical shell of uniform density and mass $M$ has inner radius $a$ and outer radius $b$. The gravitational field $g(r)$ in the region $a < r < b$ varies as:
   a) $\frac{GM}{r^{2}}\left(\frac{r^{3} - a^{3}}{b^{3} - a^{3}}\right)$
   b) $\frac{GM}{r^{3}}\left(\frac{r^{3} - a^{3}}{b^{2} - a^{2}}\right)$
   c) $\frac{GM}{r^{3}}\left(\frac{r^{3} - a^{3}}{b^{2} + a^{2}}\right)$
   d) $\frac{GM}{r^{2}}\left(\frac{b^{3} - a^{3}}{r^{3} - a^{3}}\right)$

8. **[AMUEEE 2022]** A geostationary satellite is orbiting around an arbitrary planet $P$ at a height of $11R$ above the surface of $P$, $R$ being the radius of $P$. What is the time period of another satellite (in hours) at a height of $2R$ from the surface of $P$, if the time period of the first satellite is $24\text{ hours}$?
   a) $6\sqrt{2}$
   b) $\frac{6}{\sqrt{2}}$
   c) $3$
   d) $5$

9. **[AMUEEE 2023]** A rocket is fired with a speed $v = 2\sqrt{gR}$ near the Earth's surface and directed upwards. Its speed in interstellar space is:
   a) $\sqrt{gR}$
   b) $\sqrt{2gR}$
   c) $\sqrt{3gR}$
   d) $\sqrt{5gR}$

10. **[AMUEEE 2023]** The ratio of accelerations due to gravity $g_1 : g_2$ on the surface of two planets is $5 : 2$ and the ratio of their respective average densities $\rho_1 : \rho_2$ is $2 : 1$. What is the ratio of respective escape velocities $v_1 : v_2$ from the surface of the planets?
    a) $\frac{5\sqrt{5}}{2}$
    b) $\frac{\sqrt{5}}{\sqrt{2}}$
    c) $\frac{5}{2}$
    d) $\frac{5}{2\sqrt{2}}$

11. **[AMUEEE 2024]** If the distance between the Earth and the Sun were half of its present value, the number of days in a year would have been:
    a) $79$
    b) $179$
    c) $199$
    d) $129$

12. **[AMUEEE 2019]** According to Kepler's law, the time period of a satellite varies with its orbital radius $R$ as:
    a) $T^{2} \propto R^{3}$
    b) $T^{3} \propto R^{2}$
    c) $T^{3} \propto \frac{1}{R^{2}}$
    d) $T^{2} \propto \frac{1}{R^{3}}$

13. **[Practice Question]** The orbital speed of a satellite revolving close to Earth's surface is approximately:
    a) $11.2\text{ km/s}$
    b) $7.9\text{ km/s}$
    c) $3.1\text{ km/s}$
    d) $9.8\text{ km/s}$

14. **[Practice Question]** An astronaut inside an orbiting satellite feels weightless because:
    a) Gravity is zero at that height
    b) The satellite is in continuous free fall towards Earth
    c) Air resistance balances gravity
    d) The astronaut's mass becomes zero

15. **[Practice Question]** The escape velocity from Earth is $v_e$. If a body is projected at an angle of $45^{\circ}$ with the vertical, the escape velocity will be:
    a) $v_e / \sqrt{2}$
    b) $\sqrt{2}\, v_e$
    c) $v_e$
    d) $2 v_e$

16. **[Practice Question]** Two satellites A and B of masses $m$ and $2m$ are orbiting Earth in the same circular orbit of radius $r$. The ratio of their orbital speeds $v_A / v_B$ is:
    a) $1 : 2$
    b) $2 : 1$
    c) $1 : 1$
    d) $1 : 4$

17. **[Practice Question]** The binding energy of a satellite of mass $m$ in a circular orbit of radius $r$ around a planet of mass $M$ is:
    a) $\frac{GMm}{r}$
    b) $\frac{GMm}{2r}$
    c) $-\frac{GMm}{2r}$
    d) $\frac{2GMm}{r}$

18. **[Practice Question]** If the Earth stops rotating about its axis, the value of $g$ at the equator will:
    a) Increase
    b) Decrease
    c) Remain unchanged
    d) Become zero

19. **[Practice Question]** At the poles of the Earth, the effect of Earth's rotation on the value of $g$ is:
    a) Maximum
    b) Zero
    c) Half of that at the equator
    d) Infinite

20. **[Practice Question]** A tunnel is dug along a diameter of the Earth and a ball is dropped into it. The ball will:
    a) Stop at the centre
    b) Escape from the other side
    c) Execute Simple Harmonic Motion about the centre
    d) Remain at the surface

21. **[Practice Question]** The gravitational field due to a mass distribution is $E = \frac{K}{x^{3}}$ in the x-direction. Taking potential to be zero at infinity, the gravitational potential at $x$ is:
    a) $\frac{K}{2x^{2}}$
    b) $-\frac{K}{2x^{2}}$
    c) $\frac{K}{x^{2}}$
    d) $-\frac{K}{x^{2}}$

22. **[Practice Question]** A planet has mass $M$ and radius $R$. The ratio of its escape velocity to its surface orbital velocity is:
    a) $1 : 2$
    b) $2 : 1$
    c) $\sqrt{2} : 1$
    d) $1 : \sqrt{2}$

23. **[Practice Question]** The dimensional formula of the universal gravitational constant $G$ is:
    a) $[M^{-1} L^{3} T^{-2}]$
    b) $[M L^{3} T^{-2}]$
    c) $[M^{-1} L^{2} T^{-2}]$
    d) $[M L^{-1} T^{-2}]$

24. **[Practice Question]** A geostationary satellite orbits the Earth in:
    a) The polar plane
    b) The equatorial plane
    c) Any inclined plane
    d) A plane at $45^{\circ}$ to the equator

25. **[Practice Question]** If a satellite is shifted from a lower orbit to a higher orbit, its kinetic energy:
    a) Increases
    b) Decreases
    c) Remains the same
    d) Becomes zero

26. **[AMUEEE 2018]** Three particles, two with mass $m$ and one with mass $M$, might be arranged in any of the four configurations shown below. Rank the configurations according to the magnitude of the gravitational force on $M$, least to greatest:
    a) (i), (ii), (iii), (iv)
    b) (ii), (i), (iii), (iv)
    c) (ii), (i), (iv), (iii)
    d) (ii), (iii), (iv), (i)

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 185" width="420" height="185" role="img" aria-label="Four configurations of masses M, m, m for gravitational force ranking">
  <rect x="0" y="0" width="420" height="185" fill="#f8fafc" rx="8" stroke="#cbd5e1"/>
  <!-- (i) M - d - m - d - m -->
  <line x1="35" y1="45" x2="175" y2="45" stroke="#475569" stroke-width="1.5"/>
  <circle cx="35" cy="45" r="7" fill="#dc2626"/>
  <circle cx="105" cy="45" r="5" fill="#2563eb"/>
  <circle cx="175" cy="45" r="5" fill="#2563eb"/>
  <text x="35" y="33" font-size="11" font-family="sans-serif" font-weight="bold" fill="#0f172a" text-anchor="middle">M</text>
  <text x="105" y="33" font-size="10" font-family="sans-serif" fill="#0f172a" text-anchor="middle">m</text>
  <text x="175" y="33" font-size="10" font-family="sans-serif" fill="#0f172a" text-anchor="middle">m</text>
  <text x="70" y="59" font-size="10" font-family="sans-serif" fill="#475569" text-anchor="middle">d</text>
  <text x="140" y="59" font-size="10" font-family="sans-serif" fill="#475569" text-anchor="middle">d</text>
  <text x="105" y="76" font-size="11" font-family="sans-serif" font-weight="bold" fill="#334155" text-anchor="middle">(i)</text>
  <!-- (ii) m - d - M - d - m -->
  <line x1="240" y1="45" x2="380" y2="45" stroke="#475569" stroke-width="1.5"/>
  <circle cx="240" cy="45" r="5" fill="#2563eb"/>
  <circle cx="310" cy="45" r="7" fill="#dc2626"/>
  <circle cx="380" cy="45" r="5" fill="#2563eb"/>
  <text x="240" y="33" font-size="10" font-family="sans-serif" fill="#0f172a" text-anchor="middle">m</text>
  <text x="310" y="33" font-size="11" font-family="sans-serif" font-weight="bold" fill="#0f172a" text-anchor="middle">M</text>
  <text x="380" y="33" font-size="10" font-family="sans-serif" fill="#0f172a" text-anchor="middle">m</text>
  <text x="275" y="59" font-size="10" font-family="sans-serif" fill="#475569" text-anchor="middle">d</text>
  <text x="345" y="59" font-size="10" font-family="sans-serif" fill="#475569" text-anchor="middle">d</text>
  <text x="310" y="76" font-size="11" font-family="sans-serif" font-weight="bold" fill="#334155" text-anchor="middle">(ii)</text>
  <!-- (iii) right angle -->
  <line x1="65" y1="150" x2="65" y2="98" stroke="#475569" stroke-width="1.5"/>
  <line x1="65" y1="150" x2="117" y2="150" stroke="#475569" stroke-width="1.5"/>
  <circle cx="65" cy="150" r="7" fill="#dc2626"/>
  <circle cx="65" cy="98" r="5" fill="#2563eb"/>
  <circle cx="117" cy="150" r="5" fill="#2563eb"/>
  <text x="50" y="154" font-size="11" font-family="sans-serif" font-weight="bold" fill="#0f172a" text-anchor="middle">M</text>
  <text x="50" y="102" font-size="10" font-family="sans-serif" fill="#0f172a" text-anchor="middle">m</text>
  <text x="131" y="154" font-size="10" font-family="sans-serif" fill="#0f172a" text-anchor="middle">m</text>
  <text x="54" y="128" font-size="10" font-family="sans-serif" fill="#475569">d</text>
  <text x="91" y="162" font-size="10" font-family="sans-serif" fill="#475569" text-anchor="middle">d</text>
  <text x="95" y="176" font-size="11" font-family="sans-serif" font-weight="bold" fill="#334155" text-anchor="middle">(iii) 90&#176;</text>
  <!-- (iv) acute angle -->
  <line x1="275" y1="150" x2="328" y2="150" stroke="#475569" stroke-width="1.5"/>
  <line x1="275" y1="150" x2="320" y2="118" stroke="#475569" stroke-width="1.5"/>
  <circle cx="275" cy="150" r="7" fill="#dc2626"/>
  <circle cx="328" cy="150" r="5" fill="#2563eb"/>
  <circle cx="320" cy="118" r="5" fill="#2563eb"/>
  <text x="260" y="154" font-size="11" font-family="sans-serif" font-weight="bold" fill="#0f172a" text-anchor="middle">M</text>
  <text x="341" y="154" font-size="10" font-family="sans-serif" fill="#0f172a" text-anchor="middle">m</text>
  <text x="328" y="110" font-size="10" font-family="sans-serif" fill="#0f172a" text-anchor="middle">m</text>
  <text x="292" y="128" font-size="10" font-family="sans-serif" fill="#475569">d</text>
  <text x="302" y="162" font-size="10" font-family="sans-serif" fill="#475569" text-anchor="middle">d</text>
  <text x="300" y="146" font-size="9" font-family="sans-serif" fill="#0f172a">&#952;&lt;90&#176;</text>
  <text x="305" y="176" font-size="11" font-family="sans-serif" font-weight="bold" fill="#334155" text-anchor="middle">(iv) acute</text>
</svg>

27. **[AMUEEE Pattern Practice]** The maximum and minimum distances of a comet from the Sun are $8 \times 10^{12}\text{ m}$ and $1.6 \times 10^{12}\text{ m}$. If its speed when nearest to the Sun is $60\text{ m/s}$, its speed when farthest is:
    a) $6\text{ m/s}$
    b) $12\text{ m/s}$
    c) $30\text{ m/s}$
    d) $300\text{ m/s}$

28. **[AMUEEE Pattern Practice]** A body weighs $64\text{ N}$ on the surface of the Earth. What is the gravitational force on it at a height equal to $\frac{R}{2}$ above the Earth surface?
    a) $16\text{ N}$
    b) $28.4\text{ N}$
    c) $32\text{ N}$
    d) $42.7\text{ N}$

29. **[AMUEEE Pattern Practice]** If the angular momentum of a planet of mass $m$ moving in a circular orbit of radius $r$ around the Sun (mass $M$) is $L$, its orbital kinetic energy is:
    a) $\frac{L^{2}}{2mr^{2}}$
    b) $\frac{L^{2}}{mr^{2}}$
    c) $\frac{L^{2}}{4mr^{2}}$
    d) $\frac{GMm}{r}$

30. **[AMUEEE Pattern Practice]** A satellite moves in an elliptical orbit around the Earth. At which point is its total mechanical energy maximum?
    a) At perigee (closest point)
    b) At apogee (farthest point)
    c) At the ends of the minor axis
    d) Total mechanical energy is the same at all points

31. **[AMUEEE Pattern Practice]** The potential energy of a satellite of mass $m$ orbiting at a height equal to the Earth radius $R$ above the surface is:
    a) $-mgR$
    b) $-\frac{1}{2}mgR$
    c) $-\frac{1}{4}mgR$
    d) $-2mgR$

32. **[AMUEEE Pattern Practice]** Two satellites revolve around Earth at orbital radii $R_1 = R$ and $R_2 = 4R$. The ratio of their orbital speeds $v_1 : v_2$ is:
    a) $1 : 2$
    b) $2 : 1$
    c) $1 : 4$
    d) $4 : 1$

33. **[AMUEEE Pattern Practice]** The escape velocity from a spherical planet of mass $M$ and radius $R$ does NOT depend on:
    a) Mass $M$ of the planet
    b) Radius $R$ of the planet
    c) Gravitational constant $G$
    d) Mass $m$ of the projected body

34. **[Practice Question]** Which of the following graphs best represents the variation of acceleration due to gravity $g$ with distance $r$ from the centre of a uniform solid sphere of radius $R$?
    a) Constant for $r < R$ and $\propto 1/r^{2}$ for $r > R$
    b) Increases linearly with $r$ for $r < R$ and decreases as $1/r^{2}$ for $r > R$
    c) Zero for $r < R$ and $\propto 1/r^{2}$ for $r > R$
    d) Decreases linearly everywhere

35. **[Practice Question]** The SI unit of the universal gravitational constant $G$ is:
    a) $\text{N}\cdot\text{m}^{2}\cdot\text{kg}^{-2}$
    b) $\text{N}\cdot\text{m}\cdot\text{kg}^{-2}$
    c) $\text{N}\cdot\text{m}^{2}\cdot\text{kg}^{-1}$
    d) $\text{m}^{3}\cdot\text{kg}^{-1}\cdot\text{s}^{-1}$

36. **[Practice Question]** The gravitational field intensity at the centre of a uniform solid sphere of mass $M$ and radius $R$ is:
    a) $\frac{GM}{R^{2}}$
    b) $\frac{3GM}{2R^{2}}$
    c) Zero
    d) $\infty$

37. **[Practice Question]** If the distance between two point masses is tripled, the gravitational force between them becomes:
    a) One-third
    b) One-sixth
    c) One-ninth
    d) Nine times

38. **[Practice Question]** Which physical law governs the constancy of angular momentum of a planet orbiting the Sun?
    a) Kepler first law (Orbits)
    b) Kepler second law (Areas)
    c) Kepler third law (Periods)
    d) Newton third law

39. **[Practice Question]** What is the SI unit of gravitational field intensity?
    a) $\text{J/kg}$
    b) $\text{N/kg}$ (or $\text{m/s}^{2}$)
    c) $\text{N}\cdot\text{m/kg}$
    d) $\text{kg/N}$

40. **[Practice Question]** Compared to a polar satellite, the orbital altitude of a geostationary satellite is:
    a) Much lower (about $500\text{ km}$)
    b) Equal
    c) Much higher (about $36{,}000\text{ km}$)
    d) Zero

---

### Answer Key (Unit-End Practice Set)
1. a
2. b
3. d
4. b
5. b
6. a
7. a
8. c
9. b
10. d
11. d
12. a
13. b
14. b
15. c
16. c
17. b
18. a
19. b
20. c
21. a
22. c
23. a
24. b
25. b
26. b
27. b
28. b
29. a
30. d
31. b
32. b
33. d
34. b
35. a
36. c
37. c
38. b
39. b
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **a:** By energy conservation, $\frac{1}{2}v^{2} = \frac{gh}{1 + h/R}$. With $v = 10\text{ km/s}$ and $v_e = \sqrt{2gR} \approx 11.2\text{ km/s}$, $h = \frac{R}{\frac{v_e^{2}}{v^{2}} - 1} = \frac{6400}{\frac{125.44}{100} - 1} = \frac{6400}{0.2544} \approx 2.5 \times 10^{4}\text{ km}$.
2. **b:** $\frac{T_2}{T_1} = \left(\frac{R_2}{R_1}\right)^{3/2} = \left(\frac{6400}{36000}\right)^{3/2} \approx (0.178)^{3/2} \approx 0.075$. Thus $T_2 \approx 0.075 \times 24\text{ h} \approx 1.8\text{ h} \approx 2\text{ h}$.
3. **d:** Orbital KE $K = \frac{GM_s m}{2r}$. Ratio $\frac{K_a}{K_e} = \frac{m_a}{m_e} \times \frac{r_e}{r_a} = (2 \times 10^{-4}) \times \frac{1}{2} = 1.0 \times 10^{-4}$.
4. **b:** By Kepler's third law, $T^{2} \propto r^{3} \implies T \propto r^{3/2}$.
5. **b:** Angular momentum is conserved ($L_2 = L_1$). At perigee (position 2, closer to Earth), speed is greater, so $K_2 > K_1$.
6. **a:** Full sphere force $F = \frac{GMm}{(2R)^{2}} = \frac{GMm}{4R^{2}}$. Cavity mass $m_c = M/8$ (radius $R/2$), distance from particle $= 2R - R/2 = \frac{3R}{2}$. Force due to cavity $F_c = \frac{G(M/8)m}{(3R/2)^{2}} = \frac{GMm}{18R^{2}} = \frac{2}{9}F$. Remaining force $F' = F - F_c = \frac{7}{9}F$.
7. **a:** Mass enclosed within radius $r$ ($a < r < b$) is $M_{\text{enc}} = M\left(\frac{r^{3} - a^{3}}{b^{3} - a^{3}}\right)$. Thus $g(r) = \frac{G M_{\text{enc}}}{r^{2}} = \frac{GM}{r^{2}}\left(\frac{r^{3} - a^{3}}{b^{3} - a^{3}}\right)$.
8. **c:** Orbital radii from centre: $r_1 = R + 11R = 12R$, $r_2 = R + 2R = 3R$. Ratio $\frac{T_2}{T_1} = \left(\frac{3R}{12R}\right)^{3/2} = \left(\frac{1}{4}\right)^{3/2} = \frac{1}{8}$. Thus $T_2 = \frac{24}{8} = 3\text{ hours}$.
9. **b:** $v_{\infty} = \sqrt{v^{2} - v_e^{2}} = \sqrt{(2\sqrt{gR})^{2} - (\sqrt{2gR})^{2}} = \sqrt{4gR - 2gR} = \sqrt{2gR}$.
10. **d:** Since $g = \frac{4}{3}\pi G R \rho \implies R \propto \frac{g}{\rho}$. Escape velocity $v_e = \sqrt{2gR} \propto \sqrt{\frac{g^{2}}{\rho}} = \frac{g}{\sqrt{\rho}}$. Ratio $\frac{v_1}{v_2} = \frac{5/2}{\sqrt{2/1}} = \frac{5}{2\sqrt{2}}$.
11. **d:** $T_2 = T_1 \left(\frac{1}{2}\right)^{3/2} = \frac{365}{2\sqrt{2}} \approx \frac{365}{2.828} \approx 129\text{ days}$.
12. **a:** Direct statement of Kepler's third law: $T^{2} \propto R^{3}$.
13. **b:** $v_o = \sqrt{gR} = \sqrt{9.8 \times 6.4 \times 10^{6}} \approx 7.9\text{ km/s}$.
14. **b:** Both the astronaut and the satellite fall towards Earth with the exact same centripetal acceleration $g$, making the normal reaction zero.
15. **c:** Escape velocity is independent of the angle of projection.
16. **c:** Orbital velocity $v_o = \sqrt{GM/r}$ is independent of the satellite's mass, so $v_A / v_B = 1 : 1$.
17. **b:** Binding energy $= -E = +\frac{GMm}{2r}$.
18. **a:** At the equator, $g_{\text{eff}} = g - R\omega^{2}$. If $\omega = 0$, $g_{\text{eff}}$ increases to $g$.
19. **b:** At the poles ($\lambda = 90^{\circ}$), $g_{\text{eff}} = g - R\omega^{2}\cos^{2}90^{\circ} = g$ (zero rotational effect).
20. **c:** Inside Earth, $F = -m\left(\frac{g}{R}\right)r \propto -r$, which is the exact condition for Simple Harmonic Motion.
21. **a:** $V = -\int_{\infty}^{x} E\,dx = -\int_{\infty}^{x} \frac{K}{x^{3}}\,dx = \left[\frac{K}{2x^{2}}\right]_{\infty}^{x} = \frac{K}{2x^{2}}$.
22. **c:** $v_e = \sqrt{2gR}$ and $v_o = \sqrt{gR}$, so $v_e : v_o = \sqrt{2} : 1$.
23. **a:** From $G = \frac{F r^{2}}{m_1 m_2}$, $[G] = [M^{-1} L^{3} T^{-2}]$.
24. **b:** A geostationary satellite must orbit in the equatorial plane so it stays directly above a fixed point on the equator.
25. **b:** $K = \frac{GMm}{2r}$. Increasing $r$ (higher orbit) **decreases** kinetic energy.
26. **b:** Let $F_0 = \frac{GMm}{d^{2}}$. In (ii), opposite forces cancel: $F = 0$. In (i), same-direction forces add: $F = F_0 + \frac{F_0}{4} = 1.25F_0$. In (iii), perpendicular forces give $F = \sqrt{2}\,F_0 \approx 1.414F_0$. In (iv), acute angle $\theta < 90^{\circ}$ gives $F = F_0\sqrt{2 + 2\cos\theta} > \sqrt{2}\,F_0$. Thus (ii) $<$ (i) $<$ (iii) $<$ (iv).
27. **b:** By conservation of angular momentum: $v_1 r_1 = v_2 r_2 \implies v_2 = 60 \times \frac{1.6 \times 10^{12}}{8 \times 10^{12}} = 60 \times \frac{1}{5} = 12\text{ m/s}$.
28. **b:** $F_h = \frac{F}{(1 + h/R)^{2}} = \frac{64}{(3/2)^{2}} = \frac{64 \times 4}{9} = \frac{256}{9} \approx 28.4\text{ N}$.
29. **a:** Since $L = mvr$, $K = \frac{1}{2}mv^{2} = \frac{L^{2}}{2mr^{2}}$.
30. **d:** Gravity is a conservative force and no non-conservative work acts on the satellite; therefore $E = K + U = -\frac{GMm}{2a}$ stays constant throughout the orbit.
31. **b:** Orbital radius $r = R + R = 2R$. Thus $U = -\frac{GMm}{r} = -\frac{GMm}{2R} = -\frac{1}{2}mgR$.
32. **b:** $v = \sqrt{\frac{GM}{r}} \propto r^{-1/2} \implies \frac{v_1}{v_2} = \sqrt{\frac{4R}{R}} = 2 : 1$.
33. **d:** $v_e = \sqrt{\frac{2GM}{R}}$ is independent of the mass $m$ (and launch angle) of the projectile.
34. **b:** Inside a uniform sphere ($r < R$), $g = \frac{GM}{R^{3}}r \propto r$; outside ($r \ge R$), $g = \frac{GM}{r^{2}} \propto \frac{1}{r^{2}}$.
35. **a:** From $F = \frac{Gm_1 m_2}{r^{2}}$, $G = \frac{Fr^{2}}{m_1 m_2}$ has unit $\text{N}\cdot\text{m}^{2}\cdot\text{kg}^{-2}$.
36. **c:** By spherical symmetry, gravitational pulls from all opposite elements cancel exactly at the centre, giving $g = 0$.
37. **c:** $F \propto \frac{1}{r^{2}}$, so tripling $r$ reduces $F$ to $\frac{F}{3^{2}} = \frac{F}{9}$.
38. **b:** Kepler second law states $\frac{dA}{dt} = \frac{L}{2m} = \text{constant}$, which directly reflects conservation of angular momentum.
39. **b:** Gravitational field intensity $E_g = F/m$ has SI unit $\text{N/kg} = \text{m/s}^{2}$.
40. **c:** Geostationary satellites orbit at height $\approx 35{,}800\text{ km}$ (commonly rounded to $36{,}000\text{ km}$), whereas polar satellites typically orbit at $500\text{--}800\text{ km}$.
