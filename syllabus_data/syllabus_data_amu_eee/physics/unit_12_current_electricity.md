# Unit 12: Current Electricity (Class 12 — Sequence 12 of 19)

## Complete List of AMUEEE Topics in Unit 12

- Topic 12.1: Electric current, flow of electric charges in a metallic conductor, drift velocity, mobility and their relation with electric current.
- Topic 12.2: Ohm's Law, electrical resistance, V-I characteristics (linear and non-linear), electrical energy and power, electrical resistivity and conductivity.
- Topic 12.3: Carbon resistors, colour code for carbon resistors; series and parallel combinations of resistors; temperature dependence of resistance.
- Topic 12.4: Internal resistance of a cell, potential difference and emf of a cell, combination of cells in series and in parallel.
- Topic 12.5: Kirchhoff's laws and simple applications. Wheatstone bridge and metre bridge.
- Topic 12.6: Potentiometer—principle and its applications to measure potential difference and for comparing emf of two cells; measurement of internal resistance of a cell.

---

## Topic 12.1: Electric Current, Drift Velocity, Mobility, and Relation with Current

### Full Detailed Explanation

#### Everyday Intuition
Inside a copper wire sitting on a table, billions of free electrons are zipping around randomly in all directions at huge speeds ($\sim 10^{5}\text{ m/s}$), like bees inside a hive—so their average movement is zero. The moment you connect a battery, an electric field gently nudges the whole swarm in one direction at a tiny snail-like average speed ($\sim 10^{-4}\text{ m/s}$). That tiny net forward speed is **Drift Velocity**, and the steady flow of charge it produces is **Electric Current**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 205" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Drift Velocity (v_d) &amp;amp; Microscopic Current (I = n e A v_d)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u12t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u12t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u12t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u12t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="197" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Drift Velocity (v_d) &amp;amp; Microscopic Current (I = n e A v_d)</text>
  <rect x="110" y="76" width="420" height="72" rx="18" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="2"/>
  <line x1="150" y1="54" x2="490" y2="54" stroke="#DC2626" stroke-width="2" marker-end="url(#ar-u12t1)"/>
  <text x="320" y="47" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Electric Field E  &amp;  Conventional Current I</text>
  <circle cx="200" cy="112" r="9" fill="#2563EB"/><text x="200" y="116" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#FFFFFF">e⁻</text>
  <circle cx="320" cy="100" r="9" fill="#2563EB"/><text x="320" y="104" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#FFFFFF">e⁻</text>
  <circle cx="440" cy="122" r="9" fill="#2563EB"/><text x="440" y="126" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#FFFFFF">e⁻</text>
  <line x1="428" y1="122" x2="365" y2="122" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u12t1)"/>
  <text x="396" y="140" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">v_d (opp. to E)</text>
  <text x="320" y="176" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">I = neAv_d   ·   v_d = eEτ / m   ·   Mobility μ = v_d / E = eτ / m</text>
  <text x="320" y="194" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Current density J = I/A = σE = ne v_d</text>
</svg>

1. **Electric Current ($I$):**
   - Rate of flow of electric charge through any cross-section of a conductor:
$$I = \frac{dq}{dt} \quad \text{and} \quad q = \int_{t_1}^{t_2} I\,dt$$
   - If $n$ electrons pass through a cross-section in time $t$, then $q = n e$, so $I = \frac{ne}{t}$.
   - **Scalar quantity:** Even though current has a direction (from $+$ to $-$ terminal, opposite to electron flow), it adds algebraically (does NOT obey vector addition), so it is a **scalar**.
2. **Drift Velocity ($v_d$) & Relaxation Time ($\tau$):**
   - In an electric field $E = V/l$, each electron experiences acceleration $a = \frac{eE}{m}$. Between collisions with fixed metal ions (average time $\tau$, called **relaxation time**), it gains a steady average drift speed:
$$v_d = \frac{e E \tau}{m} = \frac{e V \tau}{m l}$$
   - **Crucial Observation:** For a fixed voltage $V$ across a wire of length $l$, $v_d = \frac{e V \tau}{m l}$ is **INDEPENDENT of the wire's diameter or cross-sectional area**!
3. **Relation Between Current and Drift Velocity:**
$$I = n e A v_d$$
   - where $n$ is the free electron number density (electrons per $\text{m}^{3}$) and $A$ is the cross-sectional area.
   - **Current Density ($J$):** Current per unit area ($J = \frac{I}{A} = n e v_d$). Unlike current, $\vec{J}$ is a **vector**!
4. **Mobility ($\mu$):**
   - Drift velocity acquired per unit electric field:
$$\mu = \frac{v_d}{E} = \frac{e\tau}{m}$$
   - SI unit: $\text{m}^{2}\cdot\text{V}^{-1}\cdot\text{s}^{-1}$.

#### Formulas, Symbols & SI Units
- Electric current: $I = \frac{dq}{dt} = n e A v_d$
- Drift velocity: $v_d = \frac{e E \tau}{m} = \frac{e V \tau}{m l}$
- Mobility: $\mu = \frac{v_d}{E} = \frac{e\tau}{m}$
- $I$: Electric current, SI unit is ampere ($\text{A} = \text{C/s}$).
- $v_d$: Drift velocity, SI unit is $\text{m/s}$.
- $n$: Number density of free electrons, SI unit is $\text{m}^{-3}$.
- $\tau$: Relaxation time, SI unit is second ($\text{s}$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking that doubling the diameter of a wire connected to a **constant voltage $V$** changes the drift velocity $v_d$. **Correction:** Since $v_d = \frac{e V \tau}{m l}$ does not contain $A$ or $d$, **$v_d$ does NOT change**! (Only if *current $I$* is kept constant does $v_d \propto 1/A$.)
- **Trap 2:** Mixing up the direction of conventional current (positive charge flow) with electron drift (opposite to $\vec{E}$).

#### AMUEEE Speed Shortcuts
- **Variable Current Charge Shortcut:** If $I(t)$ is given as a polynomial in $t$, integrate $q = \int_{t_1}^{t_2} I(t)\,dt$ to get charge, then divide by $e = 1.6 \times 10^{-19}\text{ C}$ to get the number of electrons!

---

### Solved Examples (Topic 12.1)

#### Example 1 (Basic Foundation)
**Question:** A steady current of $3.2\text{ A}$ flows through a wire. How many electrons pass through a cross-section of the wire in $1\text{ second}$?
**Solution:**
- Step 1: $n = \frac{I t}{e} = \frac{3.2 \times 1}{1.6 \times 10^{-19}} = 2 \times 10^{19}$ electrons.

#### Example 2 (Application)
**Question:** A current of $2\text{ A}$ flows in a copper wire of cross-sectional area $1\text{ mm}^{2}$. If free electron density is $8 \times 10^{28}\text{ m}^{-3}$, find the drift velocity.
**Solution:**
- Step 1: $v_d = \frac{I}{n e A} = \frac{2}{(8 \times 10^{28})(1.6 \times 10^{-19})(10^{-6})} = \frac{2}{1.28 \times 10^{4}} = 1.56 \times 10^{-4}\text{ m/s}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** The current in a wire varies with time as $I = 3 + 2t\text{ A}$. Find the total charge flowing through a cross-section from $t = 0$ to $t = 4\text{ s}$.
**Solution:**
- Step 1: $q = \int_0^4 (3 + 2t)\,dt = [3t + t^{2}]_0^4 = 12 + 16 = 28\text{ C}$.

#### Example 4 (Application)
**Question:** Two copper wires A and B of equal length are connected in series across a battery. Wire A has radius $r$ and wire B has radius $2r$. Find the ratio of drift velocities $\frac{v_{d,A}}{v_{d,B}}$ in the two wires.
**Solution:**
- Step 1: Because A and B are in series, the steady current $I$ is identical in both wires.
- Step 2: Both wires are copper, so free electron density $n$ is the same.
- Step 3: From $I = n e A v_d$, we have $v_d \propto \frac{1}{A} \propto \frac{1}{r^{2}}$.
- Step 4: Therefore:
  $$\frac{v_{d,A}}{v_{d,B}} = \left(\frac{r_B}{r_A}\right)^{2} = \left(\frac{2r}{r}\right)^{2} = 4 : 1$$
- **Answer:** $4 : 1$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** In a hydrogen atom, the electron revolves in a circular orbit of radius $r = 5.3 \times 10^{-11}\text{ m}$ at a speed of $v = 2.2 \times 10^{6}\text{ m/s}$. Calculate the equivalent electric current associated with the orbiting electron.
**Solution:**
- Step 1: Time period of revolution: $T = \frac{2\pi r}{v}$.
- Step 2: Equivalent current:
  $$I = \frac{e}{T} = \frac{ev}{2\pi r}$$
- Step 3: Substitute numerical values ($e = 1.6 \times 10^{-19}\text{ C}$):
  $$I = \frac{1.6 \times 10^{-19} \times 2.2 \times 10^{6}}{2 \times 3.14 \times 5.3 \times 10^{-11}} = \frac{3.52 \times 10^{-13}}{3.33 \times 10^{-10}} \approx 1.06 \times 10^{-3}\text{ A} = 1.06\text{ mA}$$
- **Answer:** $\approx 1.06\text{ mA}$.

---

### "Try These" Questions (Topic 12.1)
1. **[AMUEEE 2019]** The current in a conductor varies with time $t$ as $I = 2t + 3t^{2}$, where $I$ is in ampere and $t$ in seconds. Electric charge flowing through a section of the conductor during $t = 2\text{ s}$ to $t = 3\text{ s}$ is:
   a) $10\text{ C}$
   b) $24\text{ C}$
   c) $33\text{ C}$
   d) $44\text{ C}$

2. **[AMUEEE 2021]** A potential difference $V$ is applied at the ends of a copper wire of length $l$ and diameter $d$. On doubling $d$, the drift velocity:
   a) Becomes two times
   b) Becomes half
   c) Does not change
   d) Becomes one-fourth

3. **[AMUEEE 2021]** In a closed circuit, the current $I$ (in ampere) at an instant of time $t$ (in second) is given by $I = 8 - 0.08t$. The number of electrons flowing in $25\text{ seconds}$ through the cross-section of the conductor is:
   a) $33.5 \times 10^{21}$
   b) $21.5 \times 10^{21}$
   c) $10.9 \times 10^{20}$
   d) $6.25 \times 10^{20}$

4. **[Practice Question]** The SI unit of mobility $\mu$ of charge carriers is:
   a) $\text{m}^{2}\cdot\text{V}^{-1}\cdot\text{s}^{-1}$
   b) $\text{m}\cdot\text{V}^{-1}\cdot\text{s}^{-1}$
   c) $\text{V}\cdot\text{m}^{-1}\cdot\text{s}^{-1}$
   d) $\text{A}\cdot\text{m}^{-2}$

5. **[Practice Question]** A steady current flows in a metallic conductor of non-uniform cross-section. Which of the following quantities is constant along the conductor?
   a) Current density
   b) Drift speed
   c) Electric field
   d) Current

6. **[Practice Question]** If the relaxation time $\tau$ of electrons in a metal decreases with increasing temperature, the drift velocity for a given electric field:
   a) Increases
   b) Decreases
   c) Remains constant
   d) Becomes zero

7. **[Practice Question]** Electric current is a:
   a) Vector quantity
   b) Scalar quantity
   c) Tensor quantity
   d) Dimensionless quantity

8. **[AMUEEE Pattern Practice]** A steady current $I$ flows through a copper wire of radius $r$, free electron density $n$, and drift velocity $v_d$. If the same current flows through another copper wire of radius $2r$, the drift velocity in the second wire is:
   a) $4v_d$
   b) $2v_d$
   c) $\frac{v_d}{2}$
   d) $\frac{v_d}{4}$

9. **[AMUEEE Pattern Practice]** The charge flowing through a cross-section of a wire varies with time as $q = 4t^{2} + 3t + 5$ (in coulomb, $t$ in seconds). The instantaneous current at $t = 2\text{ s}$ is:
   a) $11\text{ A}$
   b) $16\text{ A}$
   c) $19\text{ A}$
   d) $27\text{ A}$

10. **[Practice Question]** The relation between current density $\vec{J}$, conductivity $\sigma$, and electric field $\vec{E}$ (vector form of Ohm's law) is:
   a) $\vec{J} = \frac{\vec{E}}{\sigma}$
   b) $\vec{J} = \sigma \vec{E}$
   c) $\vec{E} = \sigma \vec{J}$
   d) $\vec{J} = \sigma^{2}\vec{E}$

11. **[Practice Question]** If the drift velocity of electrons under an electric field $E = 2\text{ V/m}$ is $1.0 \times 10^{-3}\text{ m/s}$, the electron mobility $\mu$ is:
   a) $2.0 \times 10^{-3}\text{ m}^{2}/(\text{V}\cdot\text{s})$
   b) $5.0 \times 10^{-4}\text{ m}^{2}/(\text{V}\cdot\text{s})$
   c) $4.0 \times 10^{-3}\text{ m}^{2}/(\text{V}\cdot\text{s})$
   d) $1.0 \times 10^{-3}\text{ m}^{2}/(\text{V}\cdot\text{s})$

12. **[Practice Question]** How many electrons flow per second through a wire carrying a steady current of $1\text{ A}$?
   a) $1.6 \times 10^{19}$
   b) $6.25 \times 10^{18}$
   c) $6.25 \times 10^{19}$
   d) $3.12 \times 10^{18}$

13. **[Practice Question]** Which formula correctly expresses drift velocity $v_d$ in terms of electron charge $e$, mass $m$, electric field $E$, and relaxation time $\tau$?
   a) $v_d = \frac{eE}{m\tau}$
   b) $v_d = \frac{eE\tau}{m}$
   c) $v_d = \frac{m\tau}{eE}$
   d) $v_d = \frac{e\tau}{mE}$

14. **[Practice Question]** The SI unit of current density $J$ is:
   a) $\text{A}/\text{m}$
   b) $\text{A}/\text{m}^{2}$
   c) $\text{A}\cdot\text{m}^{2}$
   d) $\text{C}/\text{m}^{2}$

15. **[Practice Question]** In a current-carrying metallic wire with zero applied electric field, the average thermal velocity and average drift velocity of free electrons are respectively:
   a) Zero, zero
   b) Non-zero, zero
   c) Zero, non-zero
   d) Non-zero, non-zero

#### Answer Key (Topic 12.1)
1. b
2. c
3. c
4. a
5. d
6. b
7. b
8. d
9. c
10. b
11. b
12. b
13. b
14. b
15. a

#### Step-by-Step Solutions (Topic 12.1)
1. **b:** $q = \int_2^3 (2t + 3t^{2})\,dt = [t^{2} + t^{3}]_2^3 = (9 + 27) - (4 + 8) = 36 - 12 = 24\text{ C}$.
2. **c:** $v_d = \frac{e V \tau}{m l}$ is independent of diameter $d$, so it **does not change**.
3. **c:** $q = \int_0^{25} (8 - 0.08t)\,dt = [8t - 0.04t^{2}]_0^{25} = 200 - 25 = 175\text{ C}$. Number of electrons $N = \frac{q}{e} = \frac{175}{1.6 \times 10^{-19}} = 1.094 \times 10^{21} = 10.9 \times 10^{20}$.
4. **a:** $\mu = v_d / E = (\text{m/s}) / (\text{V/m}) = \text{m}^{2}\cdot\text{V}^{-1}\cdot\text{s}^{-1}$.
5. **d:** By conservation of charge, the total current $I$ entering must equal the current leaving every cross-section.
6. **b:** $v_d = \frac{e E \tau}{m} \propto \tau$, so decreasing $\tau$ decreases $v_d$.
7. **b:** Electric current adds algebraically and is a scalar quantity.
8. **d:** $I = ne(\pi r^{2})v_d$. For the same $I$ and $n$, $v_d \propto \frac{1}{r^{2}}$. Doubling $r$ reduces $v_d$ to $\frac{v_d}{4}$.
9. **c:** $I = \frac{dq}{dt} = 8t + 3$. At $t = 2\text{ s}$, $I = 8(2) + 3 = 19\text{ A}$.
10. **b:** The microscopic (vector) form of Ohm's law is $\vec{J} = \sigma\vec{E} = \frac{\vec{E}}{\rho}$.
11. **b:** Mobility $\mu = \frac{v_d}{E} = \frac{1.0 \times 10^{-3}}{2} = 5.0 \times 10^{-4}\text{ m}^{2}/(\text{V}\cdot\text{s})$.
12. **b:** $n = \frac{I t}{e} = \frac{1 \times 1}{1.6 \times 10^{-19}} = 6.25 \times 10^{18}\text{ electrons/s}$.
13. **b:** Acceleration $a = \frac{eE}{m}$ over average collision time $\tau$ gives drift speed $v_d = a\tau = \frac{eE\tau}{m}$.
14. **b:** Current density $J = \frac{I}{A}$ has SI unit $\text{A}/\text{m}^{2}$.
15. **a:** Random thermal motion averages vectorially to zero velocity (even though thermal *speed* is $\sim 10^{5}\text{ m/s}$), and with $E = 0$, drift velocity is also zero.

---

## Topic 12.2: Ohm's Law, Resistance, V-I Characteristics, Electrical Energy & Power, Resistivity & Conductivity

### Full Detailed Explanation

#### Everyday Intuition
Think of a water pipe: the water pressure is **Voltage ($V$)**, the water flow rate is **Current ($I$)**, and the narrowness/roughness of the pipe is **Resistance ($R$)**. Higher voltage pushes more current through, while higher resistance restricts it! When current squeezes through a resistor, it generates heat—just like a room heater or electric iron (**Joule Heating**).

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Ohm&apos;s Law (V = IR), Ohmic vs Non-Ohmic V-I &amp;amp; Electric Power" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u12t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u12t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u12t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u12t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Ohm&apos;s Law (V = IR), Ohmic vs Non-Ohmic V-I &amp;amp; Electric Power</text>
  <line x1="85" y1="175" x2="295" y2="175" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u12t2)"/>
  <line x1="85" y1="175" x2="85" y2="50" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u12t2)"/>
  <line x1="85" y1="175" x2="265" y2="62" stroke="#2563EB" stroke-width="2.6"/>
  <path d="M 85 175 Q 190 165 255 68" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5,3"/>
  <text x="200" y="72" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">Ohmic (slope = R)</text>
  <text x="242" y="138" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">Diode / non-Ohmic</text>
  <text x="300" y="179" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">I</text>
  <text x="76" y="58" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="end" fill="currentColor">V</text>
  <rect x="335" y="58" width="270" height="128" rx="8" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="470" y="84" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Resistance &amp; Power</text>
  <text x="470" y="110" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#2563EB">R = ρL / A  (stretched n× ⇒ n²R)</text>
  <text x="470" y="134" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#DC2626">P = VI = I²R = V²/R</text>
  <text x="470" y="158" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">ρ = m/(ne²τ) · σ = 1/ρ · 1 kWh = 3.6 MJ</text>
</svg>

1. **Ohm's Law & Resistance ($R$):**
   - At constant physical conditions (temperature, strain), $V \propto I \implies V = I R$.
   - **Ohmic (Linear) conductors:** Obey Ohm's law ($V$-$I$ graph is a straight line through the origin—e.g., metals like copper).
   - **Non-ohmic (Non-linear) devices:** $V$-$I$ graph is curved (e.g., p-n junction diode, LED, thermistor).
   - **Slope of graphs:**
     * Slope of **$V$-$I$** graph $= R$.
     * Slope of **$I$-$V$** graph $= \frac{1}{R}$ (conductance).
2. **Resistivity ($\rho$) & Conductivity ($\sigma$):**
   - Resistance of a wire of length $l$ and area $A$:
$$R = \rho \frac{l}{A}$$
   - **Resistivity ($\rho$)** depends ONLY on the **material and temperature**, NOT on length or area!
   - **Conductivity:** $\sigma = \frac{1}{\rho}$ (SI unit: $\text{S/m}$ or $\Omega^{-1}\text{m}^{-1}$).
   - **Vector form of Ohm's Law:** $\vec{J} = \sigma \vec{E}$.
3. **Stretching / Drawing a Wire (AMUEEE SUPER-FAVORITE):**
   - When a wire is stretched or drawn thinner, its **volume ($V = A l$) stays constant**!
   - Therefore:
$$R = \rho\frac{l^{2}}{V} \propto l^{2} \quad \text{and} \quad R = \rho\frac{V}{A^{2}} \propto \frac{1}{A^{2}} \propto \frac{1}{r^{4}} \propto \frac{1}{d^{4}}$$
4. **Electrical Energy ($H$) and Power ($P$):**
   - Power dissipated in a resistor:
$$P = V I = I^{2} R = \frac{V^{2}}{R}$$
   - Heat produced in time $t$: $H = \int I^{2} R\,dt$ (for constant $I$: $H = I^{2} R t$).
   - **Bulb Rating ($P_{\text{rated}}, V_{\text{rated}}$):** Resistance of a bulb is fixed: $R = \frac{V_{\text{rated}}^{2}}{P_{\text{rated}}}$.

#### Formulas, Symbols & SI Units
- Ohm's law: $V = I R$
- Resistance: $R = \rho \frac{l}{A}$
- Stretching wire: $R \propto l^{2} \propto \frac{1}{r^{4}}$
- Electrical power: $P = V I = I^{2} R = \frac{V^{2}}{R}$
- $R$: Resistance, SI unit is ohm ($\Omega$).
- $\rho$: Resistivity, SI unit is $\Omega\cdot\text{m}$.
- $P$: Electrical power, SI unit is watt ($\text{W}$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking that stretching a wire to double its length only doubles its resistance! **Correction:** Stretching also halves its cross-sectional area, so $R \propto l^{2}$ becomes **$4$ times**!
- **Trap 2:** Confusing **$I$-$V$ graph slope** ($\frac{1}{R}$) with **$V$-$I$ graph slope** ($R$)! Always check which axis is $I$ and which is $V$!

#### AMUEEE Speed Shortcuts
- **Small Stretch Percentage:** If a wire is stretched by a small percentage $x\%$ (e.g., $0.2\%$), since $R \propto l^{2}$, resistance increases by **$2x\%$** ($0.4\%$)!
- **Bulbs in Series vs. Parallel (Same Rated Voltage):**
  - In **Series** (same current $I$): $P_{\text{actual}} = I^{2} R \implies$ **Lower wattage bulb has higher $R$ and glows BRIGHTER!**
  - In **Parallel** (same voltage $V$): $P_{\text{actual}} = V^{2}/R \implies$ **Higher wattage bulb glows BRIGHTER!**

---

### Solved Examples (Topic 12.2)

#### Example 1 (Basic Foundation)
**Question:** A $100\text{ W}, 220\text{ V}$ bulb is connected to a $220\text{ V}$ supply. Find its resistance and the current drawn.
**Solution:**
- Step 1: $R = \frac{V^{2}}{P} = \frac{220^{2}}{100} = 484\ \Omega$.
- Step 2: $I = \frac{P}{V} = \frac{100}{220} = 0.45\text{ A}$.

#### Example 2 (Application)
**Question:** A wire of resistance $4\ \Omega$ is stretched to three times its original length. Find its new resistance.
**Solution:**
- Step 1: Since $R \propto l^{2}$, $R_{\text{new}} = 3^{2} \times 4 = 36\ \Omega$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A wire of resistance $10\ \Omega$ is melted and recast into a wire of half its original radius. Find its new resistance.
**Solution:**
- Step 1: Since $R \propto \frac{1}{r^{4}}$, $R_{\text{new}} = \frac{1}{(1/2)^{4}} \times 10 = 16 \times 10 = 160\ \Omega$.

#### Example 4 (Application)
**Question:** An electric heater rated $1000\text{ W}, 220\text{ V}$ is operated at $110\text{ V}$. Find (a) the resistance of its heating coil and (b) the actual power consumed at $110\text{ V}$.
**Solution:**
- Step 1: Coil resistance (assumed constant):
  $$R = \frac{V_{\text{rated}}^{2}}{P_{\text{rated}}} = \frac{220^{2}}{1000} = 48.4\ \Omega$$
- Step 2: Actual power at $V = 110\text{ V}$:
  $$P_{\text{actual}} = \frac{V^{2}}{R} = \frac{110^{2}}{48.4} = \left(\frac{110}{220}\right)^{2} \times 1000 = \frac{1000}{4} = 250\text{ W}$$
- **Answer:** $R = 48.4\ \Omega$ and $P_{\text{actual}} = 250\text{ W}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A uniform wire of resistance $R$ is stretched uniformly so that its length increases by $25\%$ (with volume remaining constant). Find the percentage increase in its resistance.
**Solution:**
- Step 1: New length $L^{\prime} = 1.25\,L = \frac{5}{4}L$.
- Step 2: Because volume $AL$ is constant, $R = \frac{\rho L^{2}}{V} \propto L^{2}$.
- Step 3: New resistance:
  $$R^{\prime} = \left(\frac{L^{\prime}}{L}\right)^{2} R = (1.25)^{2} R = 1.5625\,R$$
- Step 4: Percentage increase $= (1.5625 - 1) \times 100\% = 56.25\%$.
- **Answer:** $56.25\%$.

---

### "Try These" Questions (Topic 12.2)
1. **[AMUEEE 2016]** A wire is being drawn to make it thinner such that the length of the wire $l$ increases and radius $r$ decreases. Its resistance $R$ will finally be proportional to:
   a) $\frac{1}{r}$
   b) $\frac{1}{r^{2}}$
   c) $\frac{1}{r^{3}}$
   d) $\frac{1}{r^{4}}$

2. **[AMUEEE 2017]** On stretching a wire its length is increased by $0.2\%$. Its resistance will:
   a) Increase by $0.1\%$
   b) Decrease by $0.1\%$
   c) Increase by $0.2\%$
   d) Increase by $0.4\%$

3. **[AMUEEE 2019]** The $I$-$V$ characteristic of a copper wire of length $L$ and area of cross-section $A$ is a straight line through the origin. The slope of the curve is:
   a) More, if the experiment is performed at higher temperature
   b) More, if a wire of steel of same dimension is used
   c) More, if the length of the wire is increased
   d) Less, if the length of the wire is increased

4. **[AMUEEE 2022]** A copper wire of diameter $1\text{ mm}$ has a resistance of $0.25\ \Omega$. It is drawn under pressure so that its diameter is reduced to $50\%$. The new resistance of the wire will be:
   a) $2\ \Omega$
   b) $4\ \Omega$
   c) $6\ \Omega$
   d) $8\ \Omega$

5. **[Practice Question]** The resistivity of a wire depends on:
   a) Length of the wire
   b) Area of cross-section
   c) Material and temperature
   d) Shape of the wire

6. **[Practice Question]** Two electric bulbs rated $40\text{ W}, 220\text{ V}$ and $100\text{ W}, 220\text{ V}$ are connected in series across a $220\text{ V}$ supply. Which bulb will glow brighter?
   a) $40\text{ W}$ bulb
   b) $100\text{ W}$ bulb
   c) Both glow equally brightly
   d) Neither glows

7. **[Practice Question]** The SI unit of electrical conductivity $\sigma$ is:
   a) $\Omega\cdot\text{m}$
   b) $\Omega^{-1}\cdot\text{m}^{-1}$
   c) $\Omega\cdot\text{m}^{-1}$
   d) $\text{V/m}$

8. **[AMUEEE Pattern Practice]** Three identical heating coils each of resistance $R$ boil a kettle of water in time $t_1$ when connected in series and in time $t_2$ when connected in parallel across the same constant voltage supply. The ratio $\frac{t_1}{t_2}$ is:
   a) $3 : 1$
   b) $6 : 1$
   c) $9 : 1$
   d) $1 : 9$

9. **[Practice Question]** Two electric bulbs rated $60\text{ W}, 220\text{ V}$ and $100\text{ W}, 220\text{ V}$ are connected in **parallel** across a $220\text{ V}$ supply. Which bulb glows brighter?
   a) $60\text{ W}$ bulb
   b) $100\text{ W}$ bulb
   c) Both glow equally bright
   d) Neither glows

10. **[Practice Question]** The resistivity $\rho$ of a metal in terms of electron density $n$ and relaxation time $\tau$ is:
   a) $\frac{m}{ne^{2}\tau}$
   b) $\frac{ne^{2}\tau}{m}$
   c) $\frac{m\tau}{ne^{2}}$
   d) $\frac{ne\tau}{m}$

11. **[Practice Question]** An electric iron draws $5\text{ A}$ from a $220\text{ V}$ supply. How much electrical energy (in $\text{kWh}$) does it consume in $2\text{ hours}$?
   a) $1.1\text{ kWh}$
   b) $2.2\text{ kWh}$
   c) $4.4\text{ kWh}$
   d) $0.55\text{ kWh}$

12. **[Practice Question]** A solid rectangular block has dimensions $l \times b \times h$ with $l > b > h$. Its resistance is minimum when current flows between the faces separated by:
   a) Length $l$
   b) Breadth $b$
   c) Height $h$
   d) Same in all directions

13. **[Practice Question]** One kilowatt-hour ($1\text{ kWh}$) is equal to:
   a) $3.6 \times 10^{3}\text{ J}$
   b) $3.6 \times 10^{5}\text{ J}$
   c) $3.6 \times 10^{6}\text{ J}$
   d) $3.6 \times 10^{7}\text{ J}$

14. **[Practice Question]** Which material is preferred for making standard resistance coils because of its high resistivity and nearly zero temperature coefficient?
   a) Copper
   b) Aluminium
   c) Manganin
   d) Silver

15. **[Practice Question]** If the slope of a $V$-$I$ graph (with $V$ on y-axis and $I$ on x-axis) is higher for temperature $T_1$ than for $T_2$ for a metal conductor, then:
   a) $T_1 > T_2$
   b) $T_1 < T_2$
   c) $T_1 = T_2$
   d) Cannot be determined

#### Answer Key (Topic 12.2)
1. d
2. d
3. d
4. b
5. c
6. a
7. b
8. c
9. b
10. a
11. b
12. c
13. c
14. c
15. a

#### Step-by-Step Solutions (Topic 12.2)
1. **d:** Constant volume gives $R \propto \frac{1}{A^{2}} \propto \frac{1}{r^{4}}$.
2. **d:** Since $R \propto l^{2}$, $\frac{\Delta R}{R}\% = 2\left(\frac{\Delta l}{l}\%\right) = 2(0.2\%) = +0.4\%$.
3. **d:** Slope of $I$-$V$ graph $= \frac{I}{V} = \frac{1}{R}$. Increasing length $L$ increases $R$, so the slope $\frac{1}{R}$ becomes **less**.
4. **b:** Diameter is reduced to $1/2$. Since $R \propto \frac{1}{d^{4}}$, $R' = \frac{1}{(1/2)^{4}} \times 0.25 = 16 \times 0.25 = 4\ \Omega$.
5. **c:** Resistivity is an intrinsic property of the material and temperature.
6. **a:** In series, same current flows through both, so $P = I^{2}R$. The $40\text{ W}$ bulb has higher resistance ($R = V^{2}/P$), so it dissipates more power and glows brighter.
7. **b:** $\sigma = 1/\rho$, so SI unit is $\Omega^{-1}\cdot\text{m}^{-1}$ (or $\text{S/m}$).
8. **c:** Heat required $H = \frac{V^{2} t}{R_{\text{eq}}}$ is fixed, so $t \propto R_{\text{eq}}$. In series $R_s = 3R$, in parallel $R_p = \frac{R}{3}$. Hence $\frac{t_1}{t_2} = \frac{3R}{R/3} = 9 : 1$.
9. **b:** In parallel across the rated voltage $220\text{ V}$, each receives its rated power, so the $100\text{ W}$ bulb dissipates more power and glows brighter.
10. **a:** From $\vec{J} = \frac{ne^{2}\tau}{m}\vec{E} = \sigma\vec{E}$, resistivity $\rho = \frac{1}{\sigma} = \frac{m}{ne^{2}\tau}$.
11. **b:** Power $P = VI = 220 \times 5 = 1100\text{ W} = 1.1\text{ kW}$. Energy $= 1.1\text{ kW} \times 2\text{ h} = 2.2\text{ kWh}$.
12. **c:** Since $R = \rho\frac{L}{A}$, minimum resistance occurs when length is smallest ($h$) and cross-sectional area is largest ($l \times b$).
13. **c:** $1\text{ kWh} = 1000\text{ W} \times 3600\text{ s} = 3.6 \times 10^{6}\text{ J}$.
14. **c:** Alloys like manganin and constantan have very small $\alpha$ and high resistivity, keeping their resistance nearly constant with temperature.
15. **a:** Slope of $V$ vs $I$ equals resistance $R$. For metals, resistance increases with temperature, so higher resistance means $T_1 > T_2$.

---

## Topic 12.3: Carbon Resistors, Colour Code, Series & Parallel Combinations, and Temperature Dependence of Resistance

### Full Detailed Explanation

#### Everyday Intuition
Open any radio or circuit board and you will see tiny striped cylinders—those are **Carbon Resistors**. Instead of printing microscopic numbers on them, engineers paint 4 coloured rings (**Colour Code**) to tell you their exact resistance! And when you connect resistors in a circuit, putting them end-to-end (**Series**) makes the path harder (resistance adds up), while putting them side-by-side (**Parallel**) opens extra lanes for current (resistance drops).

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Resistor Colour Code (BB ROY) &amp;amp; Series / Parallel Combinations" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u12t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u12t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u12t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u12t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Resistor Colour Code (BB ROY) &amp;amp; Series / Parallel Combinations</text>
  <!-- Carbon resistor with 4 bands -->
  <line x1="65" y1="90" x2="120" y2="90" stroke="currentColor" stroke-width="3"/>
  <rect x="120" y="64" width="165" height="52" rx="14" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2"/>
  <rect x="142" y="64" width="14" height="52" fill="#DC2626"/>
  <rect x="170" y="64" width="14" height="52" fill="#0F9D58"/>
  <rect x="198" y="64" width="14" height="52" fill="#2563EB"/>
  <rect x="242" y="64" width="12" height="52" fill="#C59B27"/>
  <line x1="285" y1="90" x2="340" y2="90" stroke="currentColor" stroke-width="3"/>
  <text x="149" y="132" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">d₁</text>
  <text x="177" y="132" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#0F9D58">d₂</text>
  <text x="205" y="132" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#2563EB">10ᵐ</text>
  <text x="248" y="132" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#B8860B">±%</text>
  <text x="202" y="156" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">R = (d₁d₂ × 10ᵐ) ± tol.</text>
  <text x="202" y="176" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Gold ±5% · Silver ±10% · None ±20%</text>
  <rect x="360" y="54" width="248" height="140" rx="8" fill="none" stroke="#2563EB" stroke-width="1.4"/>
  <text x="484" y="78" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Combinations &amp; Temp</text>
  <text x="484" y="104" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Series: R_s = R₁ + R₂ (same I)</text>
  <text x="484" y="128" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Parallel: 1/R_p = 1/R₁ + 1/R₂</text>
  <text x="484" y="152" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#DC2626">R_T = R₀(1 + αΔT)</text>
  <text x="484" y="174" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Metals: α &gt; 0 · Semicond.: α &lt; 0</text>
</svg>

1. **Carbon Resistor Colour Code:**
   - **Memory Mnemonic:** **B B R O Y** of **G**reat **B**ritain has a **V**ery **G**ood **W**ife:
     * Black = 0, Brown = 1, Red = 2, Orange = 3, Yellow = 4
     * Green = 5, Blue = 6, Violet = 7, Grey = 8, White = 9
   - **4-Band Reading:** $R = (AB \times 10^{C}) \pm D\%$
     * Band 1 ($A$): 1st digit; Band 2 ($B$): 2nd digit; Band 3 ($C$): multiplier ($10^{C}$); Band 4 ($D$): tolerance (Gold $= \pm 5\%$, Silver $= \pm 10\%$, No colour $= \pm 20\%$).
2. **Series and Parallel Combinations:**
   - **Series** (same current $I$): $R_s = R_1 + R_2 + \dots + R_n$.
   - **Parallel** (same voltage $V$): $\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n}$.
   - For two resistors in parallel: $R_p = \frac{R_1 R_2}{R_1 + R_2}$.
3. **Temperature Dependence of Resistance:**
   - $R_T = R_0 (1 + \alpha \Delta T)$, where $\alpha$ is the **temperature coefficient of resistance** (SI unit: $\text{K}^{-1}$ or $^{\circ}\text{C}^{-1}$).
   - **Metals (Conductors):** $\alpha > 0$ (resistance **increases** with temperature).
   - **Semiconductors (Si, Ge) & Carbon:** $\alpha < 0$ (resistance **decreases** with temperature).
   - **Alloys (Manganin, Constantan):** $\alpha \approx 0$ (almost independent of temperature—used for standard resistors!).
   - **Effective $\alpha$ of two resistors in series:**
$$\alpha_{\text{eff}} = \frac{R_1 \alpha_1 + R_2 \alpha_2}{R_1 + R_2}$$

#### Formulas, Symbols & SI Units
- Series: $R_s = R_1 + R_2 + \dots$
- Parallel: $\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$
- Temperature dependence: $R_2 = R_1[1 + \alpha(T_2 - T_1)]$
- Series effective $\alpha$: $\alpha_{\text{eff}} = \frac{R_1\alpha_1 + R_2\alpha_2}{R_1 + R_2}$
- $\alpha$: Temperature coefficient of resistance, SI unit is $\text{K}^{-1}$ (or $^{\circ}\text{C}^{-1}$).

#### Common Mistakes & Traps
- **Trap 1:** Confusing $R_s = n r$ and $R_p = r/n$ for $n$ identical resistors. Remember: $\frac{R_{\text{series}}}{R_{\text{parallel}}} = n^{2}$!
- **Trap 2:** Assuming $\alpha_{\text{eff}}$ in series is simply $\frac{\alpha_1 + \alpha_2}{2}$. **Correction:** It is the **weighted average** $\frac{R_1\alpha_1 + R_2\alpha_2}{R_1 + R_2}$!

#### AMUEEE Speed Shortcuts
- **Tetrahedron of 6 Equal Resistors ($r$):** Equivalent resistance between ANY two corners is always **$r/2$** (by symmetry, the opposite edge carries zero current!).
- **Infinite Ladder Network** (series $R_1$, parallel $R_2$ repeating): Let total resistance be $X$, then $X = R_1 + \frac{R_2 X}{R_2 + X}$.

---

### Solved Examples (Topic 12.3)

#### Example 1 (Basic Foundation)
**Question:** A carbon resistor has colour bands: Red, Violet, Orange, Gold. Find its resistance.
**Solution:**
- Step 1: Red = 2, Violet = 7, Orange = $10^{3}$, Gold = $\pm 5\%$.
- Step 2: $R = 27 \times 10^{3}\ \Omega \pm 5\% = 27\text{ k}\Omega \pm 5\%$.

#### Example 2 (Application)
**Question:** Three resistors $2\ \Omega, 3\ \Omega,$ and $6\ \Omega$ are connected in parallel. Find their equivalent resistance.
**Solution:**
- Step 1: $\frac{1}{R_p} = \frac{1}{2} + \frac{1}{3} + \frac{1}{6} = \frac{3 + 2 + 1}{6} = 1 \implies R_p = 1\ \Omega$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A wire has resistance $10\ \Omega$ at $20^{\circ}\text{C}$ and $12\ \Omega$ at $120^{\circ}\text{C}$. Find its temperature coefficient of resistance $\alpha$.
**Solution:**
- Step 1: $12 = 10[1 + \alpha(120 - 20)] \implies 1.2 = 1 + 100\alpha \implies \alpha = 0.002\ ^{\circ}\text{C}^{-1}$.

#### Example 4 (Application)
**Question:** Three resistors $R_1 = 6\ \Omega$, $R_2 = 12\ \Omega$, and $R_3 = 4\ \Omega$ are connected in parallel across a $24\text{ V}$ battery. Find the equivalent resistance and the current flowing through the $12\ \Omega$ resistor.
**Solution:**
- Step 1: Equivalent resistance:
  $$\frac{1}{R_{\text{eq}}} = \frac{1}{6} + \frac{1}{12} + \frac{1}{4} = \frac{2 + 1 + 3}{12} = \frac{6}{12} = \frac{1}{2} \implies R_{\text{eq}} = 2\ \Omega$$
- Step 2: In a parallel network, every resistor sees the full supply voltage $24\text{ V}$:
  $$I_{12} = \frac{24}{12} = 2\text{ A}$$
- **Answer:** $R_{\text{eq}} = 2\ \Omega$ and $I_{12} = 2\text{ A}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A resistance of $2\ \Omega$ is in series with a parallel combination of $6\ \Omega$ and $R$. Across a $12\text{ V}$ supply, the total power dissipated is $36\text{ W}$. Determine the unknown resistance $R$.
**Solution:**
- Step 1: Total equivalent resistance:
  $$R_{\text{eq}} = \frac{V^{2}}{P} = \frac{144}{36} = 4\ \Omega$$
- Step 2: Since $2\ \Omega$ is in series with the parallel group, the parallel group must have resistance:
  $$R_p = 4 - 2 = 2\ \Omega$$
- Step 3: Solve $\frac{6R}{6 + R} = 2 \implies 6R = 12 + 2R \implies 4R = 12 \implies R = 3\ \Omega$.
- **Answer:** $R = 3\ \Omega$.

---

### "Try These" Questions (Topic 12.3)
1. **[AMUEEE 2015]** The resistance of the series combination of two resistors is $S$. When they are joined in parallel, the total resistance is $P$. If $S = nP$, then the minimum possible value of $n$ is:
   a) $4$
   b) $3$
   c) $2$
   d) $1$

2. **[AMUEEE 2021]** Two wires of resistances $4\ \Omega$ and $6\ \Omega$ have temperature coefficients of resistance $1.5 \times 10^{-3}\ /^{\circ}\text{C}$ and $3.0 \times 10^{-3}\ /^{\circ}\text{C}$ respectively. These are joined in series. The effective temperature coefficient of resistance is:
   a) $1.4 \times 10^{-3}\ /^{\circ}\text{C}$
   b) $2.4 \times 10^{-3}\ /^{\circ}\text{C}$
   c) $3.4 \times 10^{-3}\ /^{\circ}\text{C}$
   d) $4.4 \times 10^{-3}\ /^{\circ}\text{C}$

3. **[AMUEEE 2022]** $n$ number of resistances, each of $r\ \Omega$, when connected in parallel give an equivalent resistance of $R\ \Omega$. If these resistances were connected in series, the combination would have a resistance in ohm equal to:
   a) $n^{2} R$
   b) $\frac{R}{n^{2}}$
   c) $\frac{R}{n}$
   d) $n R$

4. **[AMUEEE 2025]** A wire has resistance $R_1$ at $27^{\circ}\text{C}$ and $3R_1$ at $127^{\circ}\text{C}$. The temperature coefficient of resistance ($\alpha$) is:
   a) $0.02\text{ per degree Celsius}$
   b) $0.02\text{ per degree Kelvin}$ (Note: $1\text{ K} = 1^{\circ}\text{C}$ for $\Delta T$, both (a) and (b) are numerically identical; official key marks (a))
   c) $0.01\text{ per degree Celsius}$
   d) $0.03\text{ per degree Celsius}$

5. **[Practice Question]** A carbon resistor has bands Yellow, Violet, Brown, Silver. Its resistance is:
   a) $470\ \Omega \pm 10\%$
   b) $47\ \Omega \pm 5\%$
   c) $4.7\text{ k}\Omega \pm 10\%$
   d) $470\ \Omega \pm 5\%$

6. **[Practice Question]** For a semiconductor like silicon, as temperature increases, its electrical resistance:
   a) Increases
   b) Decreases
   c) Remains constant
   d) First increases then decreases

7. **[AMUEEE 2025]** Six wires, each of resistance $r$, are connected to form a tetrahedron. The equivalent resistance between any two corners is:
   a) $r$
   b) $2r$
   c) $\frac{r}{2}$
   d) $\frac{r}{3}$

8. **[Practice Question]** A resistor has colour bands Brown, Black, Red, Gold. Its resistance with tolerance is:
   a) $1\text{ k}\Omega \pm 5\%$
   b) $10\text{ k}\Omega \pm 5\%$
   c) $1\text{ k}\Omega \pm 10\%$
   d) $100\ \Omega \pm 5\%$

9. **[Practice Question]** The equivalent resistance of a cube formed by $12$ identical wires each of resistance $r$, measured between two diagonally opposite corners, is:
   a) $\frac{5}{6}r$
   b) $\frac{3}{4}r$
   c) $\frac{7}{12}r$
   d) $r$

10. **[Practice Question]** Two resistors $R_1$ and $R_2$ give equivalent resistance $16\ \Omega$ in series and $3\ \Omega$ in parallel. Their values are:
   a) $10\ \Omega, 6\ \Omega$
   b) $12\ \Omega, 4\ \Omega$
   c) $8\ \Omega, 8\ \Omega$
   d) $14\ \Omega, 2\ \Omega$

11. **[Practice Question]** A wire of resistance $18\ \Omega$ is cut into three equal parts, and those three parts are connected in parallel. The equivalent resistance is:
   a) $6\ \Omega$
   b) $3\ \Omega$
   c) $2\ \Omega$
   d) $1\ \Omega$

12. **[Practice Question]** Two resistors $3\ \Omega$ and $6\ \Omega$ are connected in parallel. If the total current entering the combination is $6\text{ A}$, the current through the $3\ \Omega$ resistor is:
   a) $2\text{ A}$
   b) $3\text{ A}$
   c) $4\text{ A}$
   d) $6\text{ A}$

13. **[Practice Question]** A metallic coil has resistance $10\ \Omega$ at $0^{\circ}\text{C}$ and temperature coefficient $\alpha = 4 \times 10^{-3}\ /^{\circ}\text{C}$. Its resistance at $50^{\circ}\text{C}$ is:
   a) $10.2\ \Omega$
   b) $12.0\ \Omega$
   c) $14.0\ \Omega$
   d) $11.0\ \Omega$

14. **[Practice Question]** For a resistor with **no fourth colour band** (only three bands), the standard tolerance is:
   a) $\pm 5\%$
   b) $\pm 10\%$
   c) $\pm 20\%$
   d) $\pm 1\%$

15. **[Practice Question]** For two resistors $R_1$ and $R_2$ connected in series across voltage $V$, the ratio of power dissipated in them $\frac{P_1}{P_2}$ is:
   a) $\frac{R_1}{R_2}$
   b) $\frac{R_2}{R_1}$
   c) $\frac{R_1^{2}}{R_2^{2}}$
   d) $1$

#### Answer Key (Topic 12.3)
1. a
2. b
3. a
4. a
5. a
6. b
7. c
8. a
9. a
10. b
11. c
12. c
13. b
14. c
15. a

#### Step-by-Step Solutions (Topic 12.3)
1. **a:** $S = R_1 + R_2$, $P = \frac{R_1 R_2}{R_1 + R_2}$. Thus $n = \frac{S}{P} = \frac{(R_1 + R_2)^{2}}{R_1 R_2} = \frac{R_1}{R_2} + \frac{R_2}{R_1} + 2$. By AM-GM, $\frac{R_1}{R_2} + \frac{R_2}{R_1} \ge 2$, so $n_{\min} = 4$ (when $R_1 = R_2$).
2. **b:** $\alpha_{\text{eff}} = \frac{4(1.5 \times 10^{-3}) + 6(3.0 \times 10^{-3})}{4 + 6} = \frac{6 + 18}{10} \times 10^{-3} = 2.4 \times 10^{-3}\ /^{\circ}\text{C}$.
3. **a:** Parallel: $R = r/n \implies r = nR$. Series: $R_s = n r = n(nR) = n^{2} R$.
4. **a:** $3R_1 = R_1[1 + \alpha(127 - 27)] \implies 3 = 1 + 100\alpha \implies 100\alpha = 2 \implies \alpha = 0.02\ /^{\circ}\text{C}$.
5. **a:** Yellow = 4, Violet = 7, Brown = $10^{1}$, Silver = $\pm 10\% \implies 470\ \Omega \pm 10\%$.
6. **b:** Semiconductors have negative $\alpha$; heating releases more charge carriers, so resistance decreases.
7. **c:** By symmetry, the edge opposite to the two terminals is at equal potential (zero current). Removing it leaves three parallel branches: $r$, $2r$, and $2r$. $\frac{1}{R_{\text{eq}}} = \frac{1}{r} + \frac{1}{2r} + \frac{1}{2r} = \frac{2}{r} \implies R_{\text{eq}} = \frac{r}{2}$.
8. **a:** Brown ($1$), Black ($0$), Red ($\times 10^{2}$), Gold ($\pm 5\%$) gives $10 \times 100 = 1000\ \Omega \pm 5\% = 1\text{ k}\Omega \pm 5\%$.
9. **a:** By symmetry, current splits into $3$ paths of $r$, then $6$ paths of $r$, then $3$ paths of $r$: $R_{\text{eq}} = \frac{r}{3} + \frac{r}{6} + \frac{r}{3} = \frac{5}{6}r$.
10. **b:** $R_1 + R_2 = 16$ and $\frac{R_1 R_2}{16} = 3 \implies R_1 R_2 = 48$. Solving gives $12\ \Omega$ and $4\ \Omega$.
11. **c:** Each part has resistance $\frac{18}{3} = 6\ \Omega$. Three $6\ \Omega$ resistors in parallel give $\frac{6}{3} = 2\ \Omega$.
12. **c:** By the current divider rule: $I_3 = 6 \times \frac{6}{3 + 6} = 4\text{ A}$.
13. **b:** $R_t = R_0(1 + \alpha t) = 10(1 + 4 \times 10^{-3} \times 50) = 10(1.2) = 12.0\ \Omega$.
14. **c:** Gold = $\pm 5\%$, Silver = $\pm 10\%$, and no tolerance band = $\pm 20\%$.
15. **a:** In series, current $I$ is identical, so $P = I^{2}R \propto R$, giving $\frac{P_1}{P_2} = \frac{R_1}{R_2}$.

---

## Topic 12.4: Internal Resistance of a Cell, EMF, Terminal Potential Difference, and Combination of Cells

### Full Detailed Explanation

#### Everyday Intuition
A new $1.5\text{ V}$ AA battery reads $1.5\text{ V}$ when nothing is connected to it (**EMF, $E$**). The moment you put it inside a bright flashlight and turn it on, the voltage across its ends drops slightly to say $1.4\text{ V}$ (**Terminal Potential Difference, $V$**). Why? Because the chemicals *inside* the battery offer a small resistance of their own (**Internal Resistance, $r$**), which eats up a tiny voltage $Ir$!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Cell EMF (E), Internal Resistance (r) &amp;amp; Terminal Voltage (V = E − Ir)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u12t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u12t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u12t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u12t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Cell EMF (E), Internal Resistance (r) &amp;amp; Terminal Voltage (V = E − Ir)</text>
  <rect x="115" y="64" width="165" height="90" rx="8" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.8" stroke-dasharray="5,3"/>
  <line x1="168" y1="90" x2="168" y2="128" stroke="#DC2626" stroke-width="3.5"/>
  <line x1="184" y1="99" x2="184" y2="119" stroke="#2563EB" stroke-width="3.5"/>
  <line x1="184" y1="109" x2="210" y2="109" stroke="currentColor" stroke-width="2"/>
  <rect x="210" y="99" width="44" height="20" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="232" y="113" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">r</text>
  <text x="176" y="84" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">E</text>
  <line x1="168" y1="109" x2="78" y2="109" stroke="currentColor" stroke-width="2"/>
  <line x1="254" y1="109" x2="325" y2="109" stroke="currentColor" stroke-width="2"/>
  <line x1="78" y1="109" x2="78" y2="184" stroke="currentColor" stroke-width="2"/>
  <line x1="325" y1="109" x2="325" y2="184" stroke="currentColor" stroke-width="2"/>
  <line x1="78" y1="184" x2="170" y2="184" stroke="currentColor" stroke-width="2"/>
  <rect x="170" y="172" width="66" height="24" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="203" y="188" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">R (Load)</text>
  <line x1="236" y1="184" x2="325" y2="184" stroke="currentColor" stroke-width="2"/>
  <line x1="265" y1="184" x2="295" y2="184" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ae-u12t4)"/>
  <text x="485" y="96" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">I = E / (R + r)</text>
  <text x="485" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Discharging: V = E − Ir</text>
  <text x="485" y="146" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Charging: V = E + Ir</text>
  <text x="485" y="172" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Max power transfer when R = r</text>
</svg>

1. **EMF ($E$), Terminal Voltage ($V$), and Internal Resistance ($r$):**
   - **Discharging a cell** (normal use): $V = E - I r$, where $I = \frac{E}{R + r}$.
   - **Charging a cell** (current forced into $+$ terminal): $V = E + I r$.
   - **Open circuit** ($I = 0$): $V = E$.
   - **Internal resistance formula:** $r = \left(\frac{E - V}{V}\right) R$.
2. **Combination of Cells:**
   - **Series** (same polarity): $E_{\text{eq}} = E_1 + E_2$, $r_{\text{eq}} = r_1 + r_2$.
   - **Parallel:**
$$E_{\text{eq}} = \frac{\frac{E_1}{r_1} + \frac{E_2}{r_2}}{\frac{1}{r_1} + \frac{1}{r_2}} = \frac{E_1 r_2 + E_2 r_1}{r_1 + r_2}, \quad \frac{1}{r_{\text{eq}}} = \frac{1}{r_1} + \frac{1}{r_2}$$
3. **Maximum Power Transfer Theorem:**
   - A cell of internal resistance $r$ delivers **maximum power** to an external load $R$ when **$R = r$**, and $P_{\max} = \frac{E^{2}}{4r}$.

#### Formulas, Symbols & SI Units
- Discharging: $V = E - I r$
- Charging: $V = E + I r$
- Current in simple loop: $I = \frac{E}{R + r}$
- $E$: Electromotive force (emf), SI unit is volt ($\text{V}$).
- $V$: Terminal potential difference, SI unit is volt ($\text{V}$).
- $r$: Internal resistance of cell, SI unit is ohm ($\Omega$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking $V$ is always less than $E$. **Correction:** During **charging**, $V = E + Ir > E$!
- **Trap 2:** Forgetting that in a series circuit of two cells with equal emf $E$ and internal resistances $r_1 > r_2$, the terminal PD across the first cell ($V_1 = E - Ir_1$) can become **zero** when $R = r_1 - r_2$!

#### AMUEEE Speed Shortcuts
- **Zero Terminal PD Shortcut (AMUEEE 2020 & 2021 Repeat!):** Two cells of equal emf $E$ and internal resistances $r_1, r_2$ ($r_1 > r_2$) in series with $R$: PD across first cell is zero when:
$$R = r_1 - r_2$$

---

### Solved Examples (Topic 12.4)

#### Example 1 (Basic Foundation)
**Question:** A cell of emf $6\text{ V}$ and internal resistance $1\ \Omega$ is connected to a $5\ \Omega$ resistor. Find the current and terminal potential difference.
**Solution:**
- Step 1: $I = \frac{E}{R + r} = \frac{6}{5 + 1} = 1\text{ A}$.
- Step 2: $V = E - Ir = 6 - 1(1) = 5\text{ V}$.

#### Example 2 (Application)
**Question:** Two cells of emf $2\text{ V}$ ($r = 1\ \Omega$) and $4\text{ V}$ ($r = 2\ \Omega$) are connected in parallel. Find their equivalent emf.
**Solution:**
- Step 1: $E_{\text{eq}} = \frac{E_1 r_2 + E_2 r_1}{r_1 + r_2} = \frac{2(2) + 4(1)}{1 + 2} = \frac{8}{3}\text{ V}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A battery of emf $12\text{ V}$ and internal resistance $2\ \Omega$ is connected to a variable resistor $R$. Find the maximum power that can be delivered to $R$.
**Solution:**
- Step 1: Maximum power occurs at $R = r = 2\ \Omega$: $P_{\max} = \frac{E^{2}}{4r} = \frac{12^{2}}{4(2)} = \frac{144}{8} = 18\text{ W}$.

#### Example 4 (Application)
**Question:** A cell of emf $E$ gives a current of $0.5\text{ A}$ when connected to a $4\ \Omega$ resistor, and $0.25\text{ A}$ when connected to a $9\ \Omega$ resistor. Find the internal resistance $r$ and emf $E$ of the cell.
**Solution:**
- Step 1: Write $E = I(R + r)$ for both cases:
  $$E = 0.5(4 + r) \qquad \text{and} \qquad E = 0.25(9 + r)$$
- Step 2: Equate the two expressions for $E$:
  $$2 + 0.5r = 2.25 + 0.25r \implies 0.25r = 0.25 \implies r = 1\ \Omega$$
- Step 3: Substitute back: $E = 0.5(4 + 1) = 2.5\text{ V}$.
- **Answer:** $r = 1\ \Omega$ and $E = 2.5\text{ V}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** You are given $24$ identical cells, each of emf $1.5\text{ V}$ and internal resistance $0.5\ \Omega$. How should they be arranged in $m$ identical rows of $n$ series cells each to send the **maximum current** through an external resistor $R = 3\ \Omega$? Find that maximum current.
**Solution:**
- Step 1: Mixed grouping constraint: $mn = 24$.
- Step 2: Condition for maximum current: external resistance equals total internal resistance:
  $$R = \frac{nr}{m} \implies 3 = \frac{0.5n}{m} \implies n = 6m$$
- Step 3: Substitute into $mn = 24$: $6m^{2} = 24 \implies m^{2} = 4 \implies m = 2$ rows, $n = 12$ cells per row.
- Step 4: Maximum current:
  $$I_{\max} = \frac{nE}{R + nr/m} = \frac{12 \times 1.5}{3 + 3} = \frac{18}{6} = 3\text{ A}$$
- **Answer:** $2$ parallel rows of $12$ cells each; $I_{\max} = 3\text{ A}$.

---

### "Try These" Questions (Topic 12.4)
1. **[AMUEEE 2015]** In a parallel two-branch circuit between A and B: the top branch has a $10\ \Omega$ resistor and a $5\text{ V}$ battery; the bottom branch has a $2\text{ V}$ battery (same polarity) and an unknown resistor $X$. If $V_{AB} = 4\text{ V}$, then the value of $X$ will be:
   a) $5\ \Omega$
   b) $10\ \Omega$
   c) $15\ \Omega$
   d) $20\ \Omega$

2. **[AMUEEE 2016]** Three batteries of emf $1\text{ V}$ and internal resistance $1\ \Omega$ each are connected in a closed triangle PQR (all in the same cyclic sense). The effective emf of the combination between points P and Q is:
   a) Zero
   b) $1\text{ V}$
   c) $2\text{ V}$
   d) $\frac{2}{3}\text{ V}$

3. **[AMUEEE 2020 / 2021]** Two cells of equal emf $E$ and internal resistances $r_1$ and $r_2$ ($r_1 > r_2$) are connected in series to an external resistance $R$. It is observed that the potential difference across the first cell becomes zero. The value of $R$ will be:
   a) $r_1 + r_2$
   b) $r_1 - r_2$
   c) $\frac{r_1 + r_2}{2}$
   d) $\frac{r_1 - r_2}{2}$

4. **[AMUEEE 2022]** The internal resistance of a $2.1\text{ V}$ cell which gives a current of $0.2\text{ A}$ through a resistance of $10\ \Omega$ is:
   a) $0.8\ \Omega$
   b) $1.0\ \Omega$
   c) $0.2\ \Omega$
   d) $0.5\ \Omega$

5. **[Practice Question]** When a cell is being charged by an external charger, its terminal potential difference $V$ is:
   a) Less than $E$
   b) Equal to $E$
   c) Greater than $E$
   d) Zero

6. **[Practice Question]** The internal resistance of an ideal cell is:
   a) Infinite
   b) Zero
   c) $1\ \Omega$
   d) Equal to external resistance

7. **[Practice Question]** Maximum power is transferred from a cell of internal resistance $r$ to an external load $R$ when:
   a) $R = 0$
   b) $R = r$
   c) $R = 2r$
   d) $R = \infty$

8. **[AMUEEE Pattern Practice]** A battery of emf $E$ and internal resistance $r$ is connected to an external resistor $R$. If $P$ is the power delivered to $R$, then $P$ is maximum when $R = r$, and the efficiency of power transfer at that point is:
   a) $25\%$
   b) $50\%$
   c) $75\%$
   d) $100\%$

9. **[Practice Question]** A cell of emf $2\text{ V}$ and internal resistance $0.5\ \Omega$ is short-circuited by a thick copper wire of negligible resistance. The short-circuit current is:
   a) $1\text{ A}$
   b) $2\text{ A}$
   c) $4\text{ A}$
   d) $0\text{ A}$

10. **[Practice Question]** Two cells of emf $10\text{ V}$ ($r = 1\ \Omega$) and $4\text{ V}$ ($r = 2\ \Omega$) are connected in **opposition** (positive to positive) in series with a $3\ \Omega$ resistor. The current in the circuit is:
   a) $1\text{ A}$
   b) $2\text{ A}$
   c) $2.33\text{ A}$
   d) $0.5\text{ A}$

11. **[Practice Question]** On a graph of terminal potential difference $V$ (y-axis) versus current $I$ (x-axis) for a discharging cell, the y-intercept and slope are respectively:
   a) $E,\ +r$
   b) $E,\ -r$
   c) $r,\ -E$
   d) $E/r,\ -r$

12. **[Practice Question]** When a cell of emf $E$ is on **open circuit** ($I = 0$), its terminal potential difference $V$ equals:
   a) $0$
   b) Less than $E$
   c) Equal to $E$
   d) Greater than $E$

13. **[Practice Question]** Three identical cells each of emf $1.5\text{ V}$ and internal resistance $0.6\ \Omega$ are connected in **parallel**. The equivalent emf and internal resistance are:
   a) $4.5\text{ V},\ 1.8\ \Omega$
   b) $1.5\text{ V},\ 0.2\ \Omega$
   c) $1.5\text{ V},\ 0.6\ \Omega$
   d) $4.5\text{ V},\ 0.2\ \Omega$

14. **[Practice Question]** In a group of $n$ identical cells connected in series, one cell is accidentally reversed. The net emf of the combination becomes:
   a) $nE$
   b) $(n - 1)E$
   c) $(n - 2)E$
   d) $(n + 1)E$

15. **[Practice Question]** To obtain maximum current from $n$ identical cells connected in series across external resistor $R$ when $r \gg R$, it is better to connect them in:
   a) Series
   b) Parallel
   c) Either gives same current
   d) Zero current

#### Answer Key (Topic 12.4)
1. d
2. a
3. b
4. d
5. c
6. b
7. b
8. b
9. c
10. a
11. b
12. c
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 12.4)
1. **d:** Current in the loop $I = \frac{5 - 2}{10 + X} = \frac{3}{10 + X}$ (flowing out of $5\text{ V}$ into $2\text{ V}$). Thus $V_{AB} = 2 + IX = 4 \implies \frac{3X}{10 + X} = 2 \implies 3X = 20 + 2X \implies X = 20\ \Omega$.
2. **a:** Current in the closed loop $I = \frac{1 + 1 + 1}{1 + 1 + 1} = 1\text{ A}$. Potential difference across any single cell (say PQ) $= E - Ir = 1 - 1(1) = 0\text{ V}$.
3. **b:** $I = \frac{2E}{R + r_1 + r_2}$. Setting $V_1 = E - I r_1 = 0 \implies E = \frac{2E r_1}{R + r_1 + r_2} \implies R + r_1 + r_2 = 2r_1 \implies R = r_1 - r_2$.
4. **d:** $I = \frac{E}{R + r} \implies 0.2 = \frac{2.1}{10 + r} \implies 10 + r = 10.5 \implies r = 0.5\ \Omega$.
5. **c:** During charging, $V = E + Ir > E$.
6. **b:** An ideal cell has zero internal resistance.
7. **b:** By the maximum power transfer theorem, $R = r$.
8. **b:** Efficiency $\eta = \frac{R}{R + r}$. At maximum power transfer $R = r$, so $\eta = \frac{r}{2r} = 50\%$.
9. **c:** $I_{\text{sc}} = \frac{E}{r} = \frac{2}{0.5} = 4\text{ A}$.
10. **a:** Net emf $E_{\text{net}} = 10 - 4 = 6\text{ V}$; total resistance $R_{\text{tot}} = 1 + 2 + 3 = 6\ \Omega$. So $I = \frac{6}{6} = 1\text{ A}$.
11. **b:** Since $V = E - Ir$, comparing with $y = c + mx$ gives y-intercept $= E$ and slope $= -r$.
12. **c:** $V = E - Ir = E - 0 = E$ in open circuit.
13. **b:** For $m$ identical cells in parallel: $E_{\text{eq}} = E = 1.5\text{ V}$ and $r_{\text{eq}} = \frac{r}{m} = \frac{0.6}{3} = 0.2\ \Omega$.
14. **c:** One reversed cell not only fails to contribute $+E$, it subtracts $-E$, so $E_{\text{net}} = (n - 1)E - E = (n - 2)E$.
15. **b:** Series gives $\frac{nE}{R + nr} \approx \frac{E}{r}$, whereas parallel gives $\frac{E}{R + r/n} \approx \frac{nE}{r}$ ($n$ times larger!).

---

## Topic 12.5: Kirchhoff's Laws, Wheatstone Bridge, and Metre Bridge

### Full Detailed Explanation

#### Everyday Intuition
Complex electrical networks with multiple batteries and loops cannot be solved by simple series-parallel rules. **Kirchhoff's Two Laws** are the master rules for ANY circuit: (1) Whatever current flows into a wire junction MUST flow out (just like traffic at a roundabout—cars don't vanish!), and (2) If you walk around any closed loop in a circuit and return to your starting point, your total voltage rise equals your total voltage drop!

#### Step-by-Step Concept Mechanism
1. **Kirchhoff's First Law (Junction Rule / KCL):**
   - The algebraic sum of currents meeting at any junction is zero: $\sum I = 0$ (i.e., $\sum I_{\text{in}} = \sum I_{\text{out}}$).
   - **Based on:** Conservation of **Electric Charge**.
2. **Kirchhoff's Second Law (Loop Rule / KVL):**
   - The algebraic sum of all potential differences (emfs and $IR$ drops) around any closed loop is zero: $\sum \Delta V = 0$.
   - **Based on:** Conservation of **Energy**.
3. **Wheatstone Bridge:**
   - Four resistors $P, Q, R, S$ arranged in a diamond with a galvanometer $G$ across the middle diagonal.
   - **Balanced condition (Zero current through $G$):**
$$\frac{P}{Q} = \frac{R}{S}$$
   - When balanced, the middle resistor/galvanometer carries **zero current** and can be completely **removed** from the circuit!
4. **Metre Bridge:**
   - Practical form of a balanced Wheatstone bridge using a $100\text{ cm}$ uniform wire.
   - If the null point (zero galvanometer deflection) is at length $l$ (in $\text{cm}$) from the left end:
$$\frac{R_1}{R_2} = \frac{l}{100 - l}$$

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="170" fill="#ffffff"/>
  <!-- Diamond Wheatstone Bridge -->
  <line x1="70" y1="85" x2="180" y2="25" stroke="#0f172a" stroke-width="2"/>
  <line x1="180" y1="25" x2="290" y2="85" stroke="#0f172a" stroke-width="2"/>
  <line x1="70" y1="85" x2="180" y2="145" stroke="#0f172a" stroke-width="2"/>
  <line x1="180" y1="145" x2="290" y2="85" stroke="#0f172a" stroke-width="2"/>
  <!-- Galvanometer in Middle -->
  <line x1="180" y1="25" x2="180" y2="145" stroke="#2563eb" stroke-width="2"/>
  <circle cx="180" cy="85" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="180" y="89" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1e3a8a" font-weight="bold">G</text>
  <!-- Labels -->
  <text x="112" y="47" font-family="sans-serif" font-size="12" fill="#dc2626" font-weight="bold">P</text>
  <text x="242" y="47" font-family="sans-serif" font-size="12" fill="#dc2626" font-weight="bold">Q</text>
  <text x="112" y="132" font-family="sans-serif" font-size="12" fill="#16a34a" font-weight="bold">R</text>
  <text x="242" y="132" font-family="sans-serif" font-size="12" fill="#16a34a" font-weight="bold">S</text>
  <text x="180" y="165" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">Balanced: P / Q = R / S  (Ig = 0)</text>
</svg>

#### Formulas, Symbols & SI Units
- Balanced Wheatstone bridge: $\frac{P}{Q} = \frac{R}{S}$
- Metre bridge: $\frac{R_1}{R_2} = \frac{l}{100 - l}$
- $l$: Balance length from left end of metre bridge, in $\text{cm}$.

#### Common Mistakes & Traps
- **Trap 1:** Forgetting which conservation law corresponds to which Kirchhoff's law! **Correction:** **1st Law (Junction)** = Conservation of **Charge**; **2nd Law (Loop)** = Conservation of **Energy**.
- **Trap 2:** When $R_1$ and $R_2$ are interchanged in a metre bridge, the new balance length becomes $l' = 100 - l$, so the shift is $|100 - 2l|$.

#### AMUEEE Speed Shortcuts
- **Nodal Analysis Shortcut:** For two-battery circuits with a middle resistor $R_m$ (like $V_1, R_1$ on left and $V_2, R_2$ on right), find the node voltage $V$ directly:
$$\frac{V - V_1}{R_1} + \frac{V}{R_m} + \frac{V - V_2}{R_2} = 0$$
  Then $I_m = V / R_m$ in 20 seconds!

---

### Solved Examples (Topic 12.5)

#### Example 1 (Basic Foundation)
**Question:** At a circuit junction, currents $5\text{ A}$ and $3\text{ A}$ enter, while $2\text{ A}$ and $I$ leave. Find $I$.
**Solution:**
- Step 1: $\sum I_{\text{in}} = \sum I_{\text{out}} \implies 5 + 3 = 2 + I \implies I = 6\text{ A}$.

#### Example 2 (Application)
**Question:** In a metre bridge, the null point is found at $40\text{ cm}$ when a $12\ \Omega$ resistor is in the right gap. Find the unknown resistance in the left gap.
**Solution:**
- Step 1: $\frac{R}{12} = \frac{40}{100 - 40} = \frac{40}{60} = \frac{2}{3} \implies R = 8\ \Omega$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Four resistors $10\ \Omega, 20\ \Omega, 30\ \Omega,$ and $60\ \Omega$ form a Wheatstone bridge with a $50\ \Omega$ galvanometer in the middle. Find the equivalent resistance across the battery diagonal.
**Solution:**
- Step 1: Check balance: $\frac{10}{20} = \frac{30}{60} = \frac{1}{2}$ (Balanced!). Remove the $50\ \Omega$ middle resistor.
- Step 2: Top branch $= 10 + 20 = 30\ \Omega$; Bottom branch $= 30 + 60 = 90\ \Omega$.
- Step 3: $R_{\text{eq}} = \frac{30 \times 90}{30 + 90} = \frac{2700}{120} = 22.5\ \Omega$.

#### Example 4 (Application)
**Question:** In a metre bridge experiment, the null point is found at $l = 30\text{ cm}$ from the left end. When a $10\ \Omega$ resistor is connected in **series** with the left-gap resistor $R$, the null point shifts to $l^{\prime} = 50\text{ cm}$. Find $R$ and the right-gap resistor $S$.
**Solution:**
- Step 1: Initially: $\frac{R}{S} = \frac{30}{70} = \frac{3}{7} \implies R = \frac{3}{7}S$.
- Step 2: After adding $10\ \Omega$ in series with $R$: $\frac{R + 10}{S} = \frac{50}{50} = 1 \implies R + 10 = S$.
- Step 3: Substitute $R = \frac{3}{7}S$:
  $$\frac{3}{7}S + 10 = S \implies \frac{4}{7}S = 10 \implies S = 17.5\ \Omega$$
- Step 4: Therefore $R = S - 10 = 7.5\ \Omega$.
- **Answer:** $R = 7.5\ \Omega$ and $S = 17.5\ \Omega$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Using Kirchhoff's voltage law (or nodal analysis), find the potential $V_P$ at a junction $P$ connected to a $20\text{ V}$ source through $2\ \Omega$, a $5\text{ V}$ source through $1\ \Omega$, and ground ($0\text{ V}$) through $2\ \Omega$.
**Solution:**
- Step 1: Apply KCL (sum of currents leaving node $P$ is zero):
  $$\frac{V_P - 20}{2} + \frac{V_P - 5}{1} + \frac{V_P - 0}{2} = 0$$
- Step 2: Multiply throughout by $2$:
  $$(V_P - 20) + 2(V_P - 5) + V_P = 0$$
  $$4V_P - 30 = 0 \implies V_P = 7.5\text{ V}$$
- Step 3: Check currents leaving $P$: $\frac{7.5 - 20}{2} = -6.25\text{ A}$, $\frac{7.5 - 5}{1} = +2.5\text{ A}$, $\frac{7.5}{2} = +3.75\text{ A}$. Sum $= -6.25 + 2.5 + 3.75 = 0$. Exact!
- **Answer:** $V_P = 7.5\text{ V}$.

---

### "Try These" Questions (Topic 12.5)
1. **[AMUEEE 2016]** Three resistances $P, Q,$ and $R$ each of $2\ \Omega$ and an unknown resistance $S$ form the four arms of a Wheatstone bridge circuit. When a resistance of $6\ \Omega$ is connected in parallel to $S$, the bridge gets balanced. The value of $S$ is:
   a) $3\ \Omega$
   b) $6\ \Omega$
   c) $12\ \Omega$
   d) $2\ \Omega$

<svg viewBox="0 0 640 200" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2016: Wheatstone Bridge (P=Q=R=2 Ω, S || 6 Ω)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u12q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u12q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u12q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u12q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="192" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2016: Wheatstone Bridge (P=Q=R=2 Ω, S || 6 Ω)</text>
  <polygon points="180,104 320,52 460,104 320,156" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="320" y1="52" x2="320" y2="156" stroke="#0F9D58" stroke-width="1.8"/>
  <circle cx="320" cy="104" r="14" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="320" y="108" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">G</text>
  <text x="232" y="70" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">P = 2 Ω</text>
  <text x="410" y="70" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Q = 2 Ω</text>
  <text x="232" y="148" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">R = 2 Ω</text>
  <text x="415" y="148" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">S || 6 Ω</text>
  <text x="320" y="186" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Balance: P/Q = R/S_eq ⇒ S_eq = 2 Ω</text>
</svg>


2. **[AMUEEE 2019]** Resistances in the two gaps of a metre bridge are $10\ \Omega$ and $30\ \Omega$ respectively. If the resistances are interchanged, the balance point shifts by:
   a) $33.3\text{ cm}$
   b) $66.67\text{ cm}$
   c) $25\text{ cm}$
   d) $50\text{ cm}$

<svg viewBox="0 0 640 190" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2019: Metre Bridge (10 Ω and 30 Ω Interchanged)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u12q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u12q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u12q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u12q19" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="182" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2019: Metre Bridge (10 Ω and 30 Ω Interchanged)</text>
  <rect x="120" y="64" width="110" height="28" rx="4" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.8"/>
  <text x="175" y="82" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">10 Ω</text>
  <rect x="410" y="64" width="110" height="28" rx="4" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.8"/>
  <text x="465" y="82" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">30 Ω</text>
  <line x1="80" y1="138" x2="560" y2="138" stroke="#B8860B" stroke-width="4.2"/>
  <circle cx="200" cy="138" r="5" fill="#0F9D58"/>
  <text x="200" y="160" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">l₁ = 25 cm</text>
  <circle cx="440" cy="138" r="5" fill="#B8860B"/>
  <text x="440" y="160" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">l₂ = 75 cm (swapped)</text>
  <line x1="200" y1="138" x2="440" y2="138" stroke="#DC2626" stroke-width="2" marker-start="url(#ar-u12q19)" marker-end="url(#ar-u12q19)"/>
  <text x="320" y="126" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Shift Δl = 50 cm</text>
</svg>


3. **[AMUEEE 2024]** Four resistors of $15\ \Omega, 12\ \Omega, 4\ \Omega,$ and $10\ \Omega$ are arranged in cyclic order to form a Wheatstone bridge (with $15\ \Omega$ and $12\ \Omega$ on top, $10\ \Omega$ and $4\ \Omega$ on bottom). What resistance should be connected in parallel across the $10\ \Omega$ resistor to balance the Wheatstone bridge?
   a) $5\ \Omega$
   b) $10\ \Omega$
   c) $15\ \Omega$
   d) $20\ \Omega$

<svg viewBox="0 0 640 200" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2024: Wheatstone Bridge (15 Ω, 12 Ω, 10 Ω, 4 Ω)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u12q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u12q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u12q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u12q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="192" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2024: Wheatstone Bridge (15 Ω, 12 Ω, 10 Ω, 4 Ω)</text>
  <polygon points="180,104 320,52 460,104 320,156" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="320" y1="52" x2="320" y2="156" stroke="#0F9D58" stroke-width="1.8"/>
  <circle cx="320" cy="104" r="14" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="320" y="108" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">G</text>
  <text x="232" y="70" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">15 Ω</text>
  <text x="410" y="70" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">12 Ω</text>
  <text x="232" y="148" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">10 Ω || X</text>
  <text x="410" y="148" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">4 Ω</text>
  <text x="320" y="186" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Balance: 15/12 = (10 || X) / 4 ⇒ 10 || X = 5 Ω</text>
</svg>


4. **[AMUEEE 2024]** In a two-loop circuit, a $140\text{ V}$ battery is connected via a $20\ \Omega$ resistor to a central node, a $90\text{ V}$ battery is connected via a $5\ \Omega$ resistor to the same node, and a $6\ \Omega$ resistor connects the central node to the common ground. The value of current in the $6\ \Omega$ resistance is:
   a) $4\text{ A}$
   b) $8\text{ A}$
   c) $10\text{ A}$
   d) $6\text{ A}$

5. **[Practice Question]** Kirchhoff's junction rule and loop rule are based respectively on the conservation of:
   a) Energy and charge
   b) Charge and energy
   c) Mass and charge
   d) Momentum and energy

6. **[Practice Question]** In a balanced Wheatstone bridge, if the positions of the battery and galvanometer are interchanged, the bridge:
   a) Becomes unbalanced
   b) Remains balanced
   c) Short-circuits
   d) Draws infinite current

7. **[Practice Question]** The wire of a metre bridge is generally made of manganin or constantan because they have:
   a) Very low resistivity
   b) Very high temperature coefficient of resistance
   c) Very low temperature coefficient of resistance
   d) Zero resistance

8. **[AMUEEE 2017]** The strength of current $i$ in the given figure is:
   a) $1.7\text{ A}$
   b) $1.3\text{ A}$
   c) $3.7\text{ A}$
   d) $1.0\text{ A}$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 155" width="320" height="155">
  <rect width="320" height="155" fill="#ffffff" rx="6"/>
  <!-- Left entering branches -->
  <line x1="30" y1="28" x2="90" y2="75" stroke="#1e293b" stroke-width="2"/>
  <polygon points="62,53 53,51 58,44" fill="#1e293b"/>
  <text x="68" y="38" font-size="12" font-weight="bold" fill="#0f172a">2 A</text>
  <line x1="30" y1="122" x2="90" y2="75" stroke="#1e293b" stroke-width="2"/>
  <polygon points="62,97 58,106 53,99" fill="#1e293b"/>
  <text x="68" y="122" font-size="12" font-weight="bold" fill="#0f172a">2 A</text>
  <!-- Horizontal middle segment -->
  <line x1="90" y1="75" x2="215" y2="75" stroke="#1e293b" stroke-width="2"/>
  <polygon points="130,75 122,71 122,79" fill="#1e293b"/>
  <circle cx="90" cy="75" r="3" fill="#0f172a"/>
  <circle cx="155" cy="75" r="3" fill="#0f172a"/>
  <circle cx="215" cy="75" r="3" fill="#0f172a"/>
  <!-- Upward 1A branch -->
  <line x1="155" y1="75" x2="188" y2="25" stroke="#1e293b" stroke-width="2"/>
  <polygon points="175,45 168,49 175,53" fill="#1e293b"/>
  <text x="190" y="38" font-size="12" font-weight="bold" fill="#0f172a">1 A</text>
  <!-- Right leaving branches -->
  <line x1="215" y1="75" x2="265" y2="35" stroke="#1e293b" stroke-width="2"/>
  <polygon points="244,52 236,53 241,60" fill="#1e293b"/>
  <text x="262" y="54" font-size="12" font-weight="bold" fill="#0f172a">1.3 A</text>
  <line x1="215" y1="75" x2="268" y2="128" stroke="#dc2626" stroke-width="2"/>
  <polygon points="245,105 242,96 236,102" fill="#dc2626"/>
  <text x="264" y="114" font-size="13" font-weight="bold" fill="#dc2626">i A</text>
</svg>

9. **[Practice Question]** A Wheatstone bridge has four arms $P = 2\ \Omega$, $Q = 4\ \Omega$, $R = 3\ \Omega$, and $S = 6\ \Omega$, with a $100\ \Omega$ galvanometer across the middle. The current through the galvanometer is:
   a) $0\text{ A}$
   b) $0.1\text{ A}$
   c) $0.5\text{ A}$
   d) $1.0\text{ A}$

10. **[Practice Question]** A metre bridge is most sensitive (least percentage error in finding unknown resistance) when the balance point lies near:
   a) $10\text{ cm}$
   b) $25\text{ cm}$
   c) $50\text{ cm}$
   d) $90\text{ cm}$

11. **[Practice Question]** In a metre bridge, a $20\ \Omega$ resistor is in the left gap and an unknown resistor $X$ is in the right gap. If the null point is at $40\text{ cm}$ from the left end, $X$ equals:
   a) $13.3\ \Omega$
   b) $20\ \Omega$
   c) $30\ \Omega$
   d) $50\ \Omega$

12. **[Practice Question]** Kirchhoff's first law ($\sum I = 0$ at any junction) is a direct consequence of conservation of:
   a) Energy
   b) Electric charge
   c) Linear momentum
   d) Mass

13. **[Practice Question]** The algebraic sum of changes in potential around any closed loop in a circuit is zero. This statement is:
   a) Ohm's law
   b) Kirchhoff's junction rule
   c) Kirchhoff's loop rule (KVL)
   d) Joule's law

14. **[Practice Question]** End correction error in a metre bridge experiment can be eliminated by:
   a) Increasing battery emf
   b) Interchanging the resistances in the two gaps and taking the mean
   c) Using a thinner wire
   d) Replacing galvanometer with voltmeter

15. **[Practice Question]** In an unbalanced Wheatstone bridge (positive terminal at the $(P,R)$ junction) with top arms $P = 10\ \Omega$, $Q = 10\ \Omega$ and bottom arms $R = 10\ \Omega$, $S = 20\ \Omega$, current through a galvanometer bridging the $(P,Q)$ and $(R,S)$ midpoints flows:
   a) From $(P,Q)$ junction to $(R,S)$ junction
   b) From $(R,S)$ junction to $(P,Q)$ junction
   c) Zero current
   d) Alternating

#### Answer Key (Topic 12.5)
1. a
2. d
3. b
4. c
5. b
6. b
7. c
8. a
9. a
10. c
11. c
12. b
13. c
14. b
15. b

#### Step-by-Step Solutions (Topic 12.5)
1. **a:** For balance, $\frac{2}{2} = \frac{2}{S_{\text{eff}}} \implies S_{\text{eff}} = 2\ \Omega$. Since $S$ and $6\ \Omega$ are in parallel: $\frac{1}{S} + \frac{1}{6} = \frac{1}{2} \implies \frac{1}{S} = \frac{1}{3} \implies S = 3\ \Omega$.
2. **d:** Initially $\frac{10}{30} = \frac{l}{100 - l} \implies l = 25\text{ cm}$. After interchanging, $l' = 100 - 25 = 75\text{ cm}$. Shift $= 75 - 25 = 50\text{ cm}$.
3. **b:** For balance, $\frac{15}{12} = \frac{R_{\text{eff}}}{4} \implies R_{\text{eff}} = 5\ \Omega$. To reduce $10\ \Omega$ to $5\ \Omega$ in parallel, connect another $10\ \Omega$ resistor in parallel!
4. **c:** Using nodal analysis at central node voltage $V$: $\frac{V - 140}{20} + \frac{V}{6} + \frac{V - 90}{5} = 0$. Multiply by $60$: $3(V - 140) + 10V + 12(V - 90) = 0 \implies 25V = 420 + 1080 = 1500 \implies V = 60\text{ V}$. Current in $6\ \Omega$: $I = \frac{60}{6} = 10\text{ A}$.
5. **b:** KCL = charge conservation; KVL = energy conservation.
6. **b:** The balance condition $PS = QR$ is symmetric under swapping battery and galvanometer, so it remains balanced.
7. **c:** Manganin/constantan have very low $\alpha$ so their resistance does not drift with heating.
8. **a:** Applying Kirchhoff's junction rule from left to right: first node receives $2 + 2 = 4\text{ A}$ so sends $4\text{ A}$ right; second node sends $1\text{ A}$ upward so sends $4 - 1 = 3\text{ A}$ right; third node splits $3\text{ A}$ into $1.3\text{ A}$ and $i$, giving $i = 3 - 1.3 = 1.7\text{ A}$.
9. **a:** Check balance: $\frac{P}{Q} = \frac{2}{4} = \frac{1}{2}$ and $\frac{R}{S} = \frac{3}{6} = \frac{1}{2}$. The bridge is balanced, so zero current passes through the galvanometer.
10. **c:** Fractional error $\frac{\Delta R}{R}$ is minimized when $l = 100 - l$, i.e., near the middle ($50\text{ cm}$).
11. **c:** $\frac{20}{X} = \frac{40}{100 - 40} = \frac{40}{60} = \frac{2}{3} \implies X = 30\ \Omega$.
12. **b:** Since charge cannot accumulate at a junction in steady state, total incoming current equals total outgoing current.
13. **c:** Kirchhoff's Voltage Law (loop rule) expresses conservation of energy around any closed loop.
14. **b:** Swapping the left and right gap resistances cancels systematic contact/end resistance offsets when averaged.
15. **b:** Let the positive rail be at $V$ and negative rail at $0$. Then $V_{PQ} = V\frac{Q}{P + Q} = 0.5V$ and $V_{RS} = V\frac{S}{R + S} = \frac{2}{3}V \approx 0.67V$. Since $V_{RS} > V_{PQ}$, current flows from $(R,S)$ to $(P,Q)$.

---

## Topic 12.6: Potentiometer—Principle and Applications

### Full Detailed Explanation

#### Everyday Intuition
Why do scientists prefer a **Potentiometer** over a normal voltmeter to measure the exact emf of a battery? Because a normal voltmeter draws a tiny current from the battery, which slightly lowers the voltage it is trying to measure! A potentiometer uses a **null-deflection method**—it draws **ZERO current** from the test cell at the balance point, acting like an **ideal voltmeter of infinite resistance**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Potentiometer: Principle (V = kL) &amp;amp; Comparing Two EMFs (E₁/E₂ = l₁/l₂)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u12t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u12t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u12t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u12t6" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Potentiometer: Principle (V = kL) &amp;amp; Comparing Two EMFs (E₁/E₂ = l₁/l₂)</text>
  <line x1="120" y1="68" x2="480" y2="68" stroke="currentColor" stroke-width="2"/>
  <line x1="285" y1="54" x2="285" y2="82" stroke="#DC2626" stroke-width="3.5"/>
  <line x1="298" y1="60" x2="298" y2="76" stroke="#2563EB" stroke-width="3.5"/>
  <text x="291" y="48" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">Driver Cell E₀</text>
  <line x1="120" y1="68" x2="120" y2="128" stroke="currentColor" stroke-width="2"/>
  <line x1="480" y1="68" x2="480" y2="128" stroke="currentColor" stroke-width="2"/>
  <line x1="120" y1="128" x2="480" y2="128" stroke="#B8860B" stroke-width="4"/>
  <text x="108" y="132" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="end" fill="currentColor">A</text>
  <text x="492" y="132" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor">B</text>
  <line x1="120" y1="128" x2="120" y2="178" stroke="#2563EB" stroke-width="2"/>
  <line x1="120" y1="178" x2="240" y2="178" stroke="#2563EB" stroke-width="2"/>
  <rect x="240" y="164" width="48" height="26" rx="4" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.8"/>
  <text x="264" y="181" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Eₓ</text>
  <line x1="288" y1="178" x2="345" y2="178" stroke="#2563EB" stroke-width="2"/>
  <circle cx="358" cy="178" r="13" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="358" y="182" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">G</text>
  <line x1="358" y1="165" x2="358" y2="132" stroke="#0F9D58" stroke-width="2" marker-end="url(#ae-u12t6)"/>
  <text x="238" y="118" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">Null point J (length l)</text>
  <text x="320" y="210" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">k = V_AB/L · E₁/E₂ = l₁/l₂ · Internal r = R(l₁/l₂ − 1)</text>
</svg>

1. **Principle of a Potentiometer:**
   - When a constant current $I$ flows through a uniform wire of length $L$ and resistance $R_w$, the potential drop across any length $l$ of the wire is **directly proportional to its length $l$**:
$$V = k l$$
   - where $k = \frac{V_{\text{wire}}}{L} = \frac{I R_w}{L}$ is the **Potential Gradient** (SI unit: $\text{V/m}$).
   - **Sensitivity:** Smaller potential gradient $k$ $\implies$ **higher sensitivity** (achieved by increasing wire length $L$ or adding a series resistance $R$ in the primary circuit).
2. **Application 1: Comparing EMFs of Two Cells ($E_1, E_2$):**
   - If cell 1 balances at length $l_1$ and cell 2 balances at length $l_2$:
$$\frac{E_1}{E_2} = \frac{l_1}{l_2}$$
3. **Application 2: Measuring Internal Resistance ($r$) of a Cell:**
   - Open circuit (key open, measures $E$): balance length $= l_1$.
   - Closed circuit with known shunt resistance $R$ (measures $V$): balance length $= l_2$.
$$r = \left(\frac{l_1 - l_2}{l_2}\right) R$$

#### Formulas, Symbols & SI Units
- Potential gradient: $k = \frac{V_{\text{wire}}}{L} = \frac{E_{\text{driver}} R_w}{(R_w + R_{\text{ext}}) L}$
- Comparing emfs: $\frac{E_1}{E_2} = \frac{l_1}{l_2}$
- Internal resistance: $r = \left(\frac{l_1 - l_2}{l_2}\right) R$
- $k$: Potential gradient, SI unit is $\text{V/m}$.

#### Common Mistakes & Traps
- **Trap 1:** Forgetting that the driver cell's voltage across the wire MUST be **greater** than the unknown emf being measured—otherwise a balance point will NEVER be found!
- **Trap 2:** Forgetting to convert $\text{mV/cm}$ to $\text{V/m}$ (note: $1\text{ mV/cm} = 0.1\text{ V/m}$).

#### AMUEEE Speed Shortcuts
- **Series Resistance in Primary Circuit:** If driver emf is $E$, wire resistance is $R_w$, and desired total voltage across the wire is $V_w$:
$$R_{\text{series}} = R_w \left(\frac{E - V_w}{V_w}\right)$$

---

### Solved Examples (Topic 12.6)

#### Example 1 (Basic Foundation)
**Question:** A $4\text{ m}$ long potentiometer wire has a potential drop of $2\text{ V}$ across it. Find its potential gradient.
**Solution:**
- Step 1: $k = \frac{V}{L} = \frac{2}{4} = 0.5\text{ V/m}$.

#### Example 2 (Application)
**Question:** Two cells balance at lengths $60\text{ cm}$ and $90\text{ cm}$ on a potentiometer. If the first cell has emf $1.2\text{ V}$, find the emf of the second cell.
**Solution:**
- Step 1: $\frac{E_2}{E_1} = \frac{l_2}{l_1} \implies E_2 = 1.2 \times \frac{90}{60} = 1.8\text{ V}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A cell balances at $120\text{ cm}$ in open circuit and at $100\text{ cm}$ when shunted by a $5\ \Omega$ resistor. Find its internal resistance.
**Solution:**
- Step 1: $r = \left(\frac{l_1 - l_2}{l_2}\right) R = \left(\frac{120 - 100}{100}\right) \times 5 = 0.2 \times 5 = 1\ \Omega$.

#### Example 4 (Application)
**Question:** A potentiometer wire of length $10\text{ m}$ and resistance $15\ \Omega$ is connected in series with a $5\ \Omega$ external resistor and a $4\text{ V}$ driver battery (negligible internal resistance). Find the potential gradient along the potentiometer wire in $\text{mV/cm}$.
**Solution:**
- Step 1: Total resistance: $R_{\text{tot}} = 15 + 5 = 20\ \Omega$.
- Step 2: Current in wire: $I = \frac{4}{20} = 0.2\text{ A}$.
- Step 3: Potential drop across the $10\text{ m}$ wire: $V_{\text{wire}} = I R_{\text{wire}} = 0.2 \times 15 = 3.0\text{ V}$.
- Step 4: Potential gradient:
  $$k = \frac{V_{\text{wire}}}{L} = \frac{3.0\text{ V}}{1000\text{ cm}} = 3.0\text{ mV/cm}$$
- **Answer:** $3.0\text{ mV/cm}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** In a potentiometer experiment comparing two cells of emf $E_1$ and $E_2$ ($E_1 > E_2$), the null point is at $l_1 = 60\text{ cm}$ when they are connected in aiding series ($E_1 + E_2$), and at $l_2 = 20\text{ cm}$ when connected in opposing series ($E_1 - E_2$). Find the ratio $\frac{E_1}{E_2}$.
**Solution:**
- Step 1: By potentiometer principle, $\frac{E_1 + E_2}{E_1 - E_2} = \frac{l_1}{l_2} = \frac{60}{20} = 3$.
- Step 2: Apply componendo and dividendo:
  $$\frac{E_1}{E_2} = \frac{l_1 + l_2}{l_1 - l_2} = \frac{60 + 20}{60 - 20} = \frac{80}{40} = 2 : 1$$
- **Answer:** $2 : 1$.

---

### "Try These" Questions (Topic 12.6)
1. **[AMUEEE 2015]** A potentiometer wire of length $100\text{ cm}$ is connected to a cell of emf $2\text{ V}$ and negligible internal resistance. The resistance of the wire is $3\ \Omega$. The additional resistance required to produce a potential gradient of $1\text{ mV/cm}$ on the wire is:
   a) $297\ \Omega$
   b) $60\ \Omega$
   c) $57\ \Omega$
   d) $35\ \Omega$

2. **[AMUEEE 2018]** Length of a potentiometer wire AB is $100\text{ cm}$ and its resistance is $100\ \Omega$. EMF of the driver battery is $2\text{ V}$. A resistance $R = 50\ \Omega$ draws current from the potentiometer between A and the sliding contact C at the midpoint of AB. What is the voltage across $R$?
   a) $\frac{2}{3}\text{ V}$
   b) $1\text{ V}$
   c) $\frac{4}{3}\text{ V}$
   d) $\frac{3}{2}\text{ V}$

3. **[AMUEEE 2020]** A metre potentiometer wire PQ has a resistance of $5\ \Omega$ and the driver cell has an emf of $2.00\text{ V}$ (with a series resistor $R$). If a balance point is obtained at $0.600\text{ m}$ along PQ when measuring a thermocouple emf of $6.00\text{ mV}$, what is the value of resistance $R$?
   a) $95\ \Omega$
   b) $995\ \Omega$
   c) $195\ \Omega$
   d) $1995\ \Omega$

4. **[AMUEEE 2023]** A $6\text{ V}$ supply from a $9\text{ V}$ battery is provided using a $270^{\circ}$ single-turn $1.5\text{ k}\Omega$ carbon track rotary potentiometer. The angular position of the wiper on the track is:
   a) $\frac{1}{3}$ rd rotation
   b) $\frac{2}{3}$ rd rotation
   c) Full rotation
   d) $\frac{1}{4}$ th rotation

5. **[Practice Question]** A potentiometer measures the emf of a cell accurately because at the null point it draws:
   a) Maximum current
   b) Zero current from the cell
   c) Half of maximum current
   d) Infinite current

6. **[Practice Question]** The sensitivity of a potentiometer can be increased by:
   a) Decreasing the length of the wire
   b) Increasing the length of the wire
   c) Increasing the current in the primary circuit
   d) Removing the series rheostat

7. **[Practice Question]** In a potentiometer experiment, a cell of emf $1.5\text{ V}$ gives a balance length of $30\text{ cm}$. If the cell is replaced by another cell, the balance length becomes $45\text{ cm}$. The emf of the second cell is:
   a) $1.0\text{ V}$
   b) $2.0\text{ V}$
   c) $2.25\text{ V}$
   d) $3.0\text{ V}$

8. **[AMUEEE Pattern Practice]** A potentiometer wire of length $400\text{ cm}$ has a resistance of $8\ \Omega$. If a driver cell of emf $2\text{ V}$ and internal resistance $2\ \Omega$ drives the wire, the balance length for a test cell of emf $1.2\text{ V}$ is:
   a) $240\text{ cm}$
   b) $300\text{ cm}$
   c) $180\text{ cm}$
   d) $320\text{ cm}$

9. **[Practice Question]** If the driver cell emf in a potentiometer is smaller than the emf of the test cell to be measured, then:
   a) Null point is obtained near the middle
   b) Null point is obtained near the zero end
   c) No null point can be obtained on the wire
   d) Current in the wire reverses

10. **[Practice Question]** The SI unit of potential gradient along a potentiometer wire is:
   a) $\text{V}\cdot\text{m}$
   b) $\text{V}/\text{m}$
   c) $\text{A}/\text{m}$
   d) $\Omega/\text{m}$

11. **[Practice Question]** A potentiometer behaves like an ideal voltmeter of:
   a) Zero resistance
   b) Infinite resistance
   c) Unit resistance
   d) $100\ \Omega$ resistance

12. **[Practice Question]** To determine the internal resistance $r$ of a cell using a potentiometer with shunt resistance $R$, open-circuit balance length $l_1$, and closed-circuit balance length $l_2$, the correct formula is:
   a) $r = R\left(\frac{l_1}{l_2} - 1\right)$
   b) $r = R\left(\frac{l_2}{l_1} - 1\right)$
   c) $r = R\left(\frac{l_1 + l_2}{l_1 - l_2}\right)$
   d) $r = R\frac{l_1}{l_2}$

13. **[Practice Question]** Which of the following does **NOT** increase the sensitivity of a potentiometer?
   a) Increasing the length of the potentiometer wire
   b) Decreasing the current in the wire using a series rheostat
   c) Reducing the potential gradient $k$
   d) Increasing the current in the primary circuit

14. **[Practice Question]** Why must the cross-sectional area of a potentiometer wire be strictly uniform along its length?
   a) To maximize heating
   b) To ensure constant resistance per unit length and constant potential gradient $k$
   c) To reduce emf of driver cell
   d) To make it flexible

15. **[Practice Question]** Two cells of emfs $E_1$ and $E_2$ are balanced at $l_1 = 45\text{ cm}$ and $l_2 = 75\text{ cm}$ on the same potentiometer wire. The ratio $E_1 : E_2$ is:
   a) $3 : 5$
   b) $5 : 3$
   c) $9 : 25$
   d) $1 : 2$

#### Answer Key (Topic 12.6)
1. c
2. a
3. b
4. b
5. b
6. b
7. c
8. b
9. c
10. b
11. b
12. a
13. d
14. b
15. a

#### Step-by-Step Solutions (Topic 12.6)
1. **c:** Desired voltage across $100\text{ cm}$ wire: $V_w = 1\text{ mV/cm} \times 100\text{ cm} = 100\text{ mV} = 0.1\text{ V}$. Using shortcut: $R = R_w\left(\frac{E - V_w}{V_w}\right) = 3\left(\frac{2 - 0.1}{0.1}\right) = 3 \times 19 = 57\ \Omega$.
2. **a:** $R_{AC} = R_{CB} = 50\ \Omega$. $R = 50\ \Omega$ in parallel with $R_{AC} = 50\ \Omega$ gives $25\ \Omega$. Total resistance $= 25 + 50 = 75\ \Omega$. Voltage across $R$: $V_R = 2\text{ V} \times \frac{25}{75} = \frac{2}{3}\text{ V}$.
3. **b:** Potential gradient $k = \frac{6.00\text{ mV}}{0.600\text{ m}} = 10\text{ mV/m}$. Voltage across $1\text{ m}$ wire $V_w = 10\text{ mV} = 0.01\text{ V}$. $R = 5\left(\frac{2.00 - 0.01}{0.01}\right) = 5 \times 199 = 995\ \Omega$.
4. **b:** Fraction of voltage $= \frac{6\text{ V}}{9\text{ V}} = \frac{2}{3}$, so wiper is at $\frac{2}{3}$ of the track rotation.
5. **b:** At the null point, zero current is drawn from the test cell, so $V = E$.
6. **b:** Increasing wire length decreases the potential gradient $k = V/L$, increasing sensitivity.
7. **c:** $E_2 = 1.5 \times \frac{45}{30} = 2.25\text{ V}$.
8. **b:** Current $I = \frac{2}{8 + 2} = 0.2\text{ A}$. Drop across wire $V_{\text{wire}} = 0.2 \times 8 = 1.6\text{ V}$. Gradient $k = \frac{1.6}{400} = 0.004\text{ V/cm}$. Balance length $l = \frac{1.2}{0.004} = 300\text{ cm}$.
9. **c:** For a balance point to exist on the wire, the potential drop across the entire wire must strictly exceed the test cell emf.
10. **b:** Potential gradient $k = \frac{V}{L}$ has SI unit $\text{V}/\text{m}$.
11. **b:** At the null point, the potentiometer draws zero current from the measured cell, corresponding to infinite effective resistance.
12. **a:** Since $E = kl_1$ and $V = kl_2$, $r = R\left(\frac{E}{V} - 1\right) = R\left(\frac{l_1}{l_2} - 1\right)$.
13. **d:** Increasing the primary current raises the potential gradient $k = I\rho/A$, which *decreases* the balance length per volt and lowers sensitivity.
14. **b:** Uniform area ensures $R/L$ is constant, so $V \propto l$ holds linearly everywhere along the wire.
15. **a:** $\frac{E_1}{E_2} = \frac{l_1}{l_2} = \frac{45}{75} = \frac{3}{5}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** A wire when connected to $220\text{ V}$ mains supply has power dissipation $P_1$. Now the wire is cut into two equal pieces which are connected in parallel to the same supply. Power dissipation in this case is $P_2$. Then $P_2 / P_1$ is:
   a) $1$
   b) $4$
   c) $2$
   d) $3$

2. **[AMUEEE 2016]** Two bulbs consume the same power when operated at $200\text{ V}$ and $300\text{ V}$ respectively. When these bulbs are connected in series across a DC source of $500\text{ V}$, then the ratio of potential difference across them is:
   a) $\frac{2}{3}$
   b) $\frac{4}{9}$
   c) $\frac{6}{27}$
   d) $\frac{8}{24}$

3. **[AMUEEE 2017]** Two identical cells are first connected in series and then in parallel (short-circuited / across their own internal resistance). The ratio of power consumed by them is:
   a) $1 : 1$
   b) $1 : 2$
   c) $1 : 3$
   d) $1 : 4$

4. **[AMUEEE 2017]** In a ladder circuit, a battery $E$ connects through $2\ \Omega$ to a $6\ \Omega$ vertical branch, then through $2\ \Omega$ to a $2\ \Omega$ vertical branch, then through $1\ \Omega$ and $1\ \Omega$ in series at the far right. If the current in the far-right branch is $1\text{ A}$, the emf $E$ of the battery is:
   a) $4\text{ V}$
   b) $6\text{ V}$
   c) $12\text{ V}$
   d) $8\text{ V}$

5. **[AMUEEE 2018]** An inverter battery operates on $24\text{ V}$ and has negligible internal resistance. It is rated at $140\text{ ampere-hour}$. What external resistance would have to be connected to the battery if it were to be discharged in $14\text{ hours}$?
   a) $1.6\ \Omega$
   b) $2.4\ \Omega$
   c) $5.9\ \Omega$
   d) $10.0\ \Omega$

6. **[AMUEEE 2018]** In a two-loop circuit, a $12\text{ V}$ battery is in series with $500\ \Omega$ and a resistor $R$. Across $R$ is connected a $2\text{ V}$ battery in series with a galvanometer $G$. If $G$ shows zero deflection, the value of $R$ is:
   a) $100\ \Omega$
   b) $200\ \Omega$
   c) $500\ \Omega$
   d) $1000\ \Omega$

7. **[AMUEEE 2019]** A $3\ \Omega$ and a $6\ \Omega$ resistor are connected in parallel, and this combination is connected in series with a resistor $R$, an ammeter, and a $6\text{ V}$ battery. If the ammeter reads $2\text{ A}$, the resistance $R$ is:
   a) $1\ \Omega$
   b) $2\ \Omega$
   c) $3\ \Omega$
   d) $4\ \Omega$

8. **[AMUEEE 2020]** Thirteen resistances each of resistance $R\ \Omega$ are connected in a symmetric square-with-inner-diamond Wheatstone bridge between A and B. The effective resistance between A and B is:
   a) $R\ \Omega$
   b) $\frac{2R}{3}\ \Omega$
   c) $\frac{4R}{3}\ \Omega$
   d) $2R\ \Omega$

<svg viewBox="0 0 640 205" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2020: Symmetric 13-Resistor Bridge (A to B, each R Ω)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u12q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u12q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u12q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u12q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u12q20" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="197" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2020: Symmetric 13-Resistor Bridge (A to B, each R Ω)</text>
  <rect x="200" y="54" width="240" height="120" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <polygon points="320,54 440,114 320,174 200,114" fill="none" stroke="#B8860B" stroke-width="2"/>
  <line x1="200" y1="114" x2="440" y2="114" stroke="#DC2626" stroke-width="1.8"/>
  <line x1="320" y1="54" x2="320" y2="174" stroke="#0F9D58" stroke-width="1.8"/>
  <circle cx="200" cy="114" r="5" fill="currentColor"/><text x="184" y="118" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="end" fill="currentColor">A</text>
  <circle cx="440" cy="114" r="5" fill="currentColor"/><text x="456" y="118" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">B</text>
  <text x="320" y="194" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Symmetry line (vertical) is equipotential ⇒ simplify into balanced bridge branches</text>
</svg>


9. **[AMUEEE 2022]** The charge flowing through a resistance $R$ varies with time $t$ as $Q = at - bt^{2}$, where $a$ and $b$ are positive constants. The total heat produced in $R$ between $t = 0$ and $t = \frac{a}{2b}$ is:
   a) $\frac{a^{3} R}{2b}$
   b) $\frac{a^{3} R}{b}$
   c) $\frac{a^{3} R}{6b}$
   d) $\frac{a^{3} R}{3b}$

10. **[AMUEEE 2023]** What will be the equivalent resistance between terminals A and B of an infinite ladder network having $2R$ in each top series arm and $R$ in each vertical shunt arm?
    a) $\frac{\sqrt{3} + 1}{2}R$
    b) $\frac{\sqrt{3} - 1}{2}R$
    c) $\frac{3}{2}R$
    d) $(1 + \sqrt{3})R$

11. **[AMUEEE 2023]** Three resistor configurations $R_1$ (balanced bridge of five $1\ \Omega$ resistors, $R_{\text{eq}} = 1\ \Omega$), $R_2$ (two $2\ \Omega$ branches in parallel with a $1\ \Omega$ middle branch, $R_{\text{eq}} = 0.5\ \Omega$), and $R_3$ (diamond of four $1\ \Omega$ resistors in series with $1\ \Omega$, $R_{\text{eq}} = 2\ \Omega$) are each connected to a $3\text{ V}$ battery. Their powers $P_1, P_2, P_3$ satisfy:
    a) $P_1 > P_2 > P_3$
    b) $P_1 > P_3 > P_2$
    c) $P_2 > P_1 > P_3$
    d) $P_3 > P_2 > P_1$

12. **[AMUEEE 2024]** A circuit has a variable voltage source $V(t)$ opposing a $5\text{ V}$ battery across a $1\ \Omega$ resistor. $V(t)$ rises from $0$ to $5\text{ V}$ ($0$ to $2\text{ s}$), stays at $5\text{ V}$ ($2$ to $3\text{ s}$), and rises linearly from $5\text{ V}$ to $10\text{ V}$ ($3$ to $4\text{ s}$). What is the current at $t = 3.2\text{ s}$?
    a) $1\text{ A}$
    b) $2\text{ A}$
    c) $3\text{ A}$
    d) $4\text{ A}$

13. **[AMUEEE 2026]** Two identical $60\text{ W}, 120\text{ V}$ bulbs are connected in series across a $240\text{ V}$ supply. The total power consumed will be:
    a) $60\text{ W}$
    b) $240\text{ W}$
    c) $120\text{ W}$
    d) $480\text{ W}$

14. **[Practice Question]** A wire of resistance $12\ \Omega$ is bent into the form of a closed circle. The effective resistance between two diametrically opposite points is:
    a) $6\ \Omega$
    b) $3\ \Omega$
    c) $12\ \Omega$
    d) $24\ \Omega$

15. **[Practice Question]** The colour code for a $1\text{ k}\Omega \pm 5\%$ carbon resistor is:
    a) Brown, Black, Red, Gold
    b) Brown, Black, Orange, Gold
    c) Black, Brown, Red, Silver
    d) Red, Black, Brown, Gold

16. **[Practice Question]** Specific resistance (resistivity) of a wire is $\rho$. If its length is doubled and radius is halved, its new resistivity is:
    a) $8\rho$
    b) $4\rho$
    c) $2\rho$
    d) $\rho$

17. **[Practice Question]** The drift velocity of electrons in a metal is typically of the order of:
    a) $10^{8}\text{ m/s}$
    b) $10^{5}\text{ m/s}$
    c) $10^{-4}\text{ m/s}$
    d) $10^{2}\text{ m/s}$

18. **[Practice Question]** A $5\text{ V}$ battery with internal resistance $2\ \Omega$ and a $2\text{ V}$ battery with internal resistance $1\ \Omega$ are connected in parallel (same polarity). The equivalent emf is:
    a) $3.5\text{ V}$
    b) $3.0\text{ V}$
    c) $4.0\text{ V}$
    d) $7.0\text{ V}$

19. **[Practice Question]** Which of the following devices is non-ohmic?
    a) Copper wire
    b) Manganin wire
    c) Semiconductor diode
    d) Nichrome wire

20. **[Practice Question]** In a circuit, $10\text{ C}$ of charge flows through a resistor in $5\text{ s}$ across a potential difference of $20\text{ V}$. The power dissipated is:
    a) $10\text{ W}$
    b) $20\text{ W}$
    c) $40\text{ W}$
    d) $200\text{ W}$

21. **[Practice Question]** Five resistors each of $10\ \Omega$ are connected in parallel. Their equivalent resistance is:
    a) $50\ \Omega$
    b) $2\ \Omega$
    c) $5\ \Omega$
    d) $0.5\ \Omega$

22. **[Practice Question]** In a Wheatstone bridge, all four arms have equal resistance $R$. If the resistance of the galvanometer is also $R$, the equivalent resistance of the combination across the battery is:
    a) $R/2$
    b) $R$
    c) $2R$
    d) $4R$

23. **[Practice Question]** The temperature coefficient of resistance $\alpha$ is negative for:
    a) Copper
    b) Silver
    c) Germanium
    d) Tungsten

24. **[Practice Question]** A potentiometer wire of length $10\text{ m}$ has a resistance of $20\ \Omega$. It is connected in series with a $3\text{ V}$ battery and a $10\ \Omega$ resistor. The potential gradient along the wire is:
    a) $0.1\text{ V/m}$
    b) $0.2\text{ V/m}$
    c) $0.3\text{ V/m}$
    d) $0.5\text{ V/m}$

25. **[Practice Question]** If $I = 2\text{ A}$ flows through a $5\ \Omega$ resistor for $10\text{ s}$, the heat generated is:
    a) $100\text{ J}$
    b) $200\text{ J}$
    c) $50\text{ J}$
    d) $500\text{ J}$

26. **[AMUEEE 2021]** In the network shown below, the equivalent resistance between points A and D will be:
    a) $5\ \Omega$
    b) $10\ \Omega$
    c) $15\ \Omega$
    d) $30\ \Omega$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 145" width="380" height="145">
  <rect width="380" height="145" fill="#ffffff" rx="6"/>
  <!-- Top rail A - 5 - N1 - 5 - N2 - 5 - B -->
  <line x1="35" y1="38" x2="68" y2="38" stroke="#1e293b" stroke-width="2"/>
  <polyline points="68,38 73,30 81,46 89,30 97,46 105,30 110,38" fill="none" stroke="#1e40af" stroke-width="2"/>
  <text x="89" y="23" font-size="11" text-anchor="middle" fill="#0f172a">5 &#937;</text>
  <line x1="110" y1="38" x2="170" y2="38" stroke="#1e293b" stroke-width="2"/>
  <polyline points="170,38 175,30 183,46 191,30 199,46 207,30 212,38" fill="none" stroke="#1e40af" stroke-width="2"/>
  <text x="191" y="23" font-size="11" text-anchor="middle" fill="#0f172a">5 &#937;</text>
  <line x1="212" y1="38" x2="272" y2="38" stroke="#1e293b" stroke-width="2"/>
  <polyline points="272,38 277,30 285,46 293,30 301,46 309,30 314,38" fill="none" stroke="#64748b" stroke-width="2"/>
  <text x="293" y="23" font-size="11" text-anchor="middle" fill="#64748b">5 &#937;</text>
  <line x1="314" y1="38" x2="345" y2="38" stroke="#1e293b" stroke-width="2"/>
  <!-- Bottom rail C - 5 - M1 - 5 - M2 - 5 - D -->
  <line x1="35" y1="108" x2="68" y2="108" stroke="#1e293b" stroke-width="2"/>
  <polyline points="68,108 73,100 81,116 89,100 97,116 105,100 110,108" fill="none" stroke="#64748b" stroke-width="2"/>
  <text x="89" y="131" font-size="11" text-anchor="middle" fill="#64748b">5 &#937;</text>
  <line x1="110" y1="108" x2="170" y2="108" stroke="#1e293b" stroke-width="2"/>
  <polyline points="170,108 175,100 183,116 191,100 199,116 207,100 212,108" fill="none" stroke="#1e40af" stroke-width="2"/>
  <text x="191" y="131" font-size="11" text-anchor="middle" fill="#0f172a">5 &#937;</text>
  <line x1="212" y1="108" x2="272" y2="108" stroke="#1e293b" stroke-width="2"/>
  <polyline points="272,108 277,100 285,116 293,100 301,116 309,100 314,108" fill="none" stroke="#1e40af" stroke-width="2"/>
  <text x="293" y="131" font-size="11" text-anchor="middle" fill="#0f172a">5 &#937;</text>
  <line x1="314" y1="108" x2="345" y2="108" stroke="#1e293b" stroke-width="2"/>
  <!-- Vertical branch 1 at x=140 -->
  <line x1="140" y1="38" x2="140" y2="54" stroke="#1e293b" stroke-width="2"/>
  <polyline points="140,54 132,59 148,66 132,73 148,80 132,87 140,92" fill="none" stroke="#1e40af" stroke-width="2"/>
  <line x1="140" y1="92" x2="140" y2="108" stroke="#1e293b" stroke-width="2"/>
  <text x="118" y="77" font-size="11" text-anchor="middle" fill="#0f172a">5 &#937;</text>
  <!-- Vertical branch 2 at x=242 -->
  <line x1="242" y1="38" x2="242" y2="54" stroke="#1e293b" stroke-width="2"/>
  <polyline points="242,54 234,59 250,66 234,73 250,80 234,87 242,92" fill="none" stroke="#1e40af" stroke-width="2"/>
  <line x1="242" y1="92" x2="242" y2="108" stroke="#1e293b" stroke-width="2"/>
  <text x="264" y="77" font-size="11" text-anchor="middle" fill="#0f172a">5 &#937;</text>
  <!-- Nodes A, B, C, D -->
  <circle cx="35" cy="38" r="3.5" fill="#dc2626"/>
  <text x="20" y="42" font-size="12" font-weight="bold" fill="#dc2626">A</text>
  <circle cx="345" cy="38" r="3" fill="#64748b"/>
  <text x="357" y="42" font-size="12" fill="#64748b">B</text>
  <circle cx="35" cy="108" r="3" fill="#64748b"/>
  <text x="20" y="112" font-size="12" fill="#64748b">C</text>
  <circle cx="345" cy="108" r="3.5" fill="#dc2626"/>
  <text x="357" y="112" font-size="12" font-weight="bold" fill="#dc2626">D</text>
</svg>

27. **[AMUEEE 2022]** In the network shown in figure each resistance is $1\ \Omega$. The effective resistance between A and B is:
    a) $\frac{4}{3}\ \Omega$
    b) $\frac{3}{2}\ \Omega$
    c) $7\ \Omega$
    d) $\frac{8}{7}\ \Omega$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 145" width="320" height="145">
  <rect width="320" height="145" fill="#ffffff" rx="6"/>
  <!-- Outer vertices: A(55,108), P1(115,38), P2(205,38), B(265,108), M(160,108) -->
  <!-- Lines representing 7 equal 1 ohm resistors -->
  <line x1="55" y1="108" x2="115" y2="38" stroke="#1e40af" stroke-width="2.5"/>
  <line x1="115" y1="38" x2="205" y2="38" stroke="#1e40af" stroke-width="2.5"/>
  <line x1="205" y1="38" x2="265" y2="108" stroke="#1e40af" stroke-width="2.5"/>
  <line x1="55" y1="108" x2="160" y2="108" stroke="#1e40af" stroke-width="2.5"/>
  <line x1="160" y1="108" x2="265" y2="108" stroke="#1e40af" stroke-width="2.5"/>
  <line x1="115" y1="38" x2="160" y2="108" stroke="#1e40af" stroke-width="2.5"/>
  <line x1="205" y1="38" x2="160" y2="108" stroke="#1e40af" stroke-width="2.5"/>
  <!-- Terminal dots -->
  <circle cx="55" cy="108" r="4" fill="#dc2626"/>
  <circle cx="265" cy="108" r="4" fill="#dc2626"/>
  <circle cx="160" cy="108" r="3" fill="#0f172a"/>
  <circle cx="115" cy="38" r="3" fill="#0f172a"/>
  <circle cx="205" cy="38" r="3" fill="#0f172a"/>
  <!-- Labels -->
  <text x="38" y="113" font-size="13" font-weight="bold" fill="#dc2626">A</text>
  <text x="276" y="113" font-size="13" font-weight="bold" fill="#dc2626">B</text>
  <text x="160" y="128" font-size="11" text-anchor="middle" fill="#475569">M</text>
  <text x="108" y="29" font-size="10" text-anchor="middle" fill="#475569">P1</text>
  <text x="212" y="29" font-size="10" text-anchor="middle" fill="#475569">P2</text>
  <text x="160" y="28" font-size="11" text-anchor="middle" fill="#0f172a">1 &#937;</text>
  <text x="72" y="68" font-size="11" text-anchor="middle" fill="#0f172a">1 &#937;</text>
  <text x="248" y="68" font-size="11" text-anchor="middle" fill="#0f172a">1 &#937;</text>
  <text x="125" y="80" font-size="10" text-anchor="middle" fill="#0f172a">1 &#937;</text>
  <text x="195" y="80" font-size="10" text-anchor="middle" fill="#0f172a">1 &#937;</text>
  <text x="107" y="123" font-size="11" text-anchor="middle" fill="#0f172a">1 &#937;</text>
  <text x="213" y="123" font-size="11" text-anchor="middle" fill="#0f172a">1 &#937;</text>
</svg>

28. **[AMUEEE Pattern Practice]** A uniform wire of resistance $R$ is cut into $n$ equal parts. If these parts are connected in parallel, the effective resistance is $R_p$. The ratio $\frac{R}{R_p}$ is:
    a) $n$
    b) $n^{2}$
    c) $\frac{1}{n}$
    d) $\frac{1}{n^{2}}$

29. **[AMUEEE Pattern Practice]** Two electric bulbs are rated $40\text{ W}, 200\text{ V}$ and $60\text{ W}, 200\text{ V}$. If connected in series across a $200\text{ V}$ line, the total power drawn from the supply is:
    a) $24\text{ W}$
    b) $50\text{ W}$
    c) $100\text{ W}$
    d) $120\text{ W}$

30. **[AMUEEE Pattern Practice]** A galvanometer of resistance $G = 25\ \Omega$ gives full-scale deflection for a current $I_g = 2\text{ mA}$. The shunt resistance required to convert it into an ammeter of range $0$ to $1\text{ A}$ is approximately:
    a) $0.05\ \Omega$
    b) $0.5\ \Omega$
    c) $5.0\ \Omega$
    d) $0.02\ \Omega$

31. **[AMUEEE Pattern Practice]** A wire has resistance $R_1$ at $20^{\circ}\text{C}$ and $2R_1$ at $220^{\circ}\text{C}$. Assuming linear temperature variation, its temperature coefficient of resistance $\alpha$ is:
    a) $2.5 \times 10^{-3}\ /^{\circ}\text{C}$
    b) $5.0 \times 10^{-3}\ /^{\circ}\text{C}$
    c) $1.0 \times 10^{-2}\ /^{\circ}\text{C}$
    d) $4.0 \times 10^{-3}\ /^{\circ}\text{C}$

32. **[AMUEEE Pattern Practice]** Three resistors of $2\ \Omega$, $3\ \Omega$, and $6\ \Omega$ are connected in a closed triangle ABC ($AB = 2\ \Omega$, $BC = 3\ \Omega$, $CA = 6\ \Omega$). The equivalent resistance between vertices A and B is:
    a) $\frac{18}{11}\ \Omega$
    b) $2\ \Omega$
    c) $\frac{9}{5}\ \Omega$
    d) $\frac{3}{2}\ \Omega$

33. **[Practice Question]** A wire of resistance $R$ is bent into a closed equilateral triangle. The equivalent resistance between any two vertices is:
    a) $\frac{R}{3}$
    b) $\frac{2R}{9}$
    c) $\frac{R}{2}$
    d) $\frac{4R}{9}$

34. **[Practice Question]** The SI unit of electrical resistance ($1\text{ ohm}$) is equal to:
    a) $1\text{ V}\cdot\text{A}$
    b) $1\text{ V}/\text{A}$
    c) $1\text{ A}/\text{V}$
    d) $1\text{ W}/\text{V}$

35. **[Practice Question]** A toaster of resistance $44\ \Omega$ is plugged into a $220\text{ V}$ outlet. The power consumed by it is:
    a) $550\text{ W}$
    b) $1100\text{ W}$
    c) $2200\text{ W}$
    d) $440\text{ W}$

36. **[Practice Question]** In a conductor, electric current flows from:
    a) Lower potential to higher potential (conventional current)
    b) Higher potential to lower potential (conventional current)
    c) Positive to negative for electrons
    d) Zero potential only

37. **[Practice Question]** Which of the following is a unit of electromotive force (emf)?
    a) Newton
    b) Volt
    c) Ampere
    d) Ohm

38. **[Practice Question]** A fuse wire should always have:
    a) Low resistance and high melting point
    b) High resistance and low melting point
    c) Low resistance and low melting point
    d) High resistance and high melting point

39. **[Practice Question]** If a $100\ \Omega$ wire is connected in parallel with a $10\text{ k}\Omega$ wire, the equivalent resistance is closest to:
    a) $99\ \Omega$
    b) $101\ \Omega$
    c) $5050\ \Omega$
    d) $10100\ \Omega$

40. **[Practice Question]** Ohm's law ($V = IR$) is valid only when:
    a) Current is alternating
    b) Temperature and physical state remain constant
    c) Voltage is very high
    d) The conductor is a semiconductor diode

---

### Answer Key (Unit-End Practice Set)
1. b
2. b
3. a
4. c
5. b
6. a
7. a
8. b
9. c
10. d
11. c
12. a
13. c
14. b
15. a
16. d
17. c
18. b
19. c
20. c
21. b
22. b
23. c
24. b
25. b
26. c
27. d
28. b
29. a
30. a
31. b
32. a
33. b
34. b
35. b
36. b
37. b
38. b
39. a
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **b:** Original $P_1 = V^{2}/R$. Each half has $R/2$; in parallel $R_{\text{eq}} = R/4$. Thus $P_2 = V^{2}/(R/4) = 4P_1 \implies P_2/P_1 = 4$.
2. **b:** $P_1 = P_2 \implies \frac{V_1^{2}}{R_1} = \frac{V_2^{2}}{R_2} \implies \frac{R_1}{R_2} = \left(\frac{200}{300}\right)^{2} = \frac{4}{9}$. In series, $V \propto R$, so $\frac{V'_1}{V'_2} = \frac{4}{9}$.
3. **a:** Series: $P_s = \frac{(2E)^{2}}{2r} = \frac{2E^{2}}{r}$. Parallel: $P_p = \frac{E^{2}}{r/2} = \frac{2E^{2}}{r}$. Ratio $= 1 : 1$.
4. **c:** Working from right to left: $(1 + 1) = 2\ \Omega$ in parallel with $2\ \Omega \implies 1\ \Omega$ (current $2\text{ A}$). In series with $2\ \Omega \implies 3\ \Omega$ in parallel with $6\ \Omega \implies 2\ \Omega$ (total current $3\text{ A}$). In series with $2\ \Omega \implies R_{\text{total}} = 4\ \Omega$. $E = I R_{\text{total}} = 3 \times 4 = 12\text{ V}$.
5. **b:** Discharge current $I = \frac{140\text{ Ah}}{14\text{ h}} = 10\text{ A}$. External resistance $R = \frac{V}{I} = \frac{24}{10} = 2.4\ \Omega$.
6. **a:** Zero deflection means voltage across $R$ equals $2\text{ V}$. Voltage across $500\ \Omega$ is $12 - 2 = 10\text{ V}$. Thus $\frac{R}{500} = \frac{2}{10} \implies R = 100\ \Omega$.
7. **a:** $3\ \Omega \parallel 6\ \Omega = 2\ \Omega$. Total resistance $= 2 + R = \frac{6\text{ V}}{2\text{ A}} = 3\ \Omega \implies R = 1\ \Omega$.
8. **b:** Each of the 4 arms has $2R \parallel R = \frac{2R}{3}$, forming a balanced Wheatstone bridge. Equivalent resistance $= \frac{2R}{3}$.
9. **c:** $I = \frac{dQ}{dt} = a - 2bt$. Heat $H = \int_0^{a/2b} (a - 2bt)^{2} R\,dt = R\left[\frac{(a - 2bt)^{3}}{-6b}\right]_0^{a/2b} = \frac{a^{3} R}{6b}$.
10. **d:** $X = 2R + \frac{RX}{R + X} \implies X^{2} - 2RX - 2R^{2} = 0 \implies X = \frac{2R + \sqrt{4R^{2} + 8R^{2}}}{2} = (1 + \sqrt{3})R$.
11. **c:** $P = V^{2}/R_{\text{eq}} \propto 1/R_{\text{eq}}$. Since $R_2 (0.5\ \Omega) < R_1 (1\ \Omega) < R_3 (2\ \Omega)$, we have $P_2 > P_1 > P_3$.
12. **a:** From $t = 3$ to $4\text{ s}$, $V(t)$ rises at $5\text{ V/s}$. At $t = 3.2\text{ s}$, $V = 5 + 5(0.2) = 6\text{ V}$. Net voltage $= 6 - 5 = 1\text{ V}$. Current $I = \frac{1\text{ V}}{1\ \Omega} = 1\text{ A}$.
13. **c:** Each bulb gets $240 / 2 = 120\text{ V}$ (its exact rated voltage!), so each consumes $60\text{ W}$. Total power $= 60 + 60 = 120\text{ W}$.
14. **b:** Two semicircular halves of $6\ \Omega$ each are in parallel: $R_{\text{eq}} = 6/2 = 3\ \Omega$.
15. **a:** Brown (1), Black (0), Red ($10^{2}$), Gold ($\pm 5\%$) $= 10 \times 10^{2} = 1000\ \Omega = 1\text{ k}\Omega \pm 5\%$.
16. **d:** Resistivity depends only on the material and temperature, so it stays $\rho$.
17. **c:** Drift velocity in metals is very small, typically $\sim 10^{-4}\text{ m/s}$.
18. **b:** $E_{\text{eq}} = \frac{5(1) + 2(2)}{2 + 1} = \frac{9}{3} = 3.0\text{ V}$.
19. **c:** A semiconductor diode has a non-linear $V$-$I$ curve (non-ohmic).
20. **c:** $I = q/t = 10/5 = 2\text{ A}$. $P = V I = 20 \times 2 = 40\text{ W}$.
21. **b:** $R_p = R/n = 10/5 = 2\ \Omega$.
22. **b:** Balanced bridge removes the middle resistor; top $2R$ in parallel with bottom $2R$ gives $R$.
23. **c:** Germanium is a semiconductor, so $\alpha < 0$.
24. **b:** Current $I = \frac{3}{20 + 10} = 0.1\text{ A}$. Voltage across wire $V_w = 0.1 \times 20 = 2\text{ V}$. Gradient $k = \frac{2\text{ V}}{10\text{ m}} = 0.2\text{ V/m}$.
25. **b:** $H = I^{2} R t = (2)^{2}(5)(10) = 200\text{ J}$.
26. **c:** Terminals B and C are open-ended, so the two dangling $5\ \Omega$ resistors attached to B and C carry zero current and can be removed. Between the two internal nodes of the loop remain two parallel paths of $(5 + 5) = 10\ \Omega$ each, giving $\frac{10 \times 10}{10 + 10} = 5\ \Omega$. Adding the $5\ \Omega$ entry resistor from A and the $5\ \Omega$ exit resistor to D in series gives $R_{AD} = 5 + 5 + 5 = 15\ \Omega$.
27. **d:** Let $V_A = 1\text{ V}$ and $V_B = 0\text{ V}$. By left-right symmetry, bottom midpoint M has $V_M = \frac{1}{2}\text{ V}$ and top nodes satisfy $V_{P2} = 1 - V_{P1}$. Applying KCL at $P_1$: $(V_{P1} - 1) + (V_{P1} - \frac{1}{2}) + (V_{P1} - (1 - V_{P1})) = 0 \implies 4V_{P1} = \frac{5}{2} \implies V_{P1} = \frac{5}{8}\text{ V}$. Total current leaving A: $I = \frac{1 - 5/8}{1} + \frac{1 - 1/2}{1} = \frac{3}{8} + \frac{4}{8} = \frac{7}{8}\text{ A}$. Thus $R_{AB} = \frac{V_A - V_B}{I} = \frac{8}{7}\ \Omega$.
28. **b:** Each cut segment has resistance $\frac{R}{n}$. Connecting $n$ such segments in parallel yields $R_p = \frac{R/n}{n} = \frac{R}{n^{2}}$, so $\frac{R}{R_p} = n^{2}$.
29. **a:** For bulbs of the same voltage rating connected in series across that rated voltage, $P_{\text{total}} = \frac{P_1 P_2}{P_1 + P_2} = \frac{40 \times 60}{40 + 60} = 24\text{ W}$.
30. **a:** $S = \frac{I_g G}{I - I_g} = \frac{(2 \times 10^{-3})(25)}{1 - 0.002} \approx 0.05\ \Omega$.
31. **b:** Using $R_2 = R_1[1 + \alpha(T_2 - T_1)]$: $2 = 1 + 200\alpha \implies \alpha = \frac{1}{200} = 5.0 \times 10^{-3}\ /^{\circ}\text{C}$.
32. **a:** Between A and B, the $2\ \Omega$ side is in parallel with the series path $A$-$C$-$B = 6 + 3 = 9\ \Omega$. Thus $R_{AB} = \frac{2 \times 9}{2 + 9} = \frac{18}{11}\ \Omega$.
33. **b:** Each side has resistance $\frac{R}{3}$. Between two corners, $\frac{R}{3}$ is in parallel with $\frac{2R}{3}$: $R_{\text{eq}} = \frac{(R/3)(2R/3)}{R} = \frac{2R}{9}$.
34. **b:** From Ohm's law $R = \frac{V}{I}$, $1\ \Omega = 1\text{ V}/\text{A}$.
35. **b:** $P = \frac{V^{2}}{R} = \frac{220^{2}}{44} = \frac{48400}{44} = 1100\text{ W}$.
36. **b:** Conventional current is directed from higher electric potential to lower electric potential (opposite to electron drift).
37. **b:** Emf is work done per unit charge ($\text{J/C}$), whose SI unit is the volt ($\text{V}$).
38. **b:** High resistance ensures rapid Joule heating ($I^{2}R$) during overload, and low melting point ensures it melts promptly to break the circuit.
39. **a:** For parallel resistors, $R_{\text{eq}}$ is always slightly less than the smallest resistor: $\frac{100 \times 10000}{10100} \approx 99.0\ \Omega$.
40. **b:** Metallic conductors obey Ohm's law strictly when physical conditions such as temperature and mechanical strain remain unchanged.
