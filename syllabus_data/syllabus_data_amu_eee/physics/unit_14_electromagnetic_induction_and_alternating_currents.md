# Unit 14: Electromagnetic Induction and Alternating Currents (Class 12 — Sequence 14 of 19)

## Complete List of AMUEEE Topics in Unit 14

- Topic 14.1: Electromagnetic Induction; Faraday's law. Induced emf and current; Lenz's law, Eddy current, self and mutual induction.
- Topic 14.2: Alternating currents, peak and rms value of alternating current/voltage, reactance and impedance.
- Topic 14.3: LC oscillations (qualitative treatment only), LCR series circuit, resonance; power in AC circuits, wattless current.
- Topic 14.4: AC generator and transformer.

---

## Topic 14.1: Electromagnetic Induction, Faraday's Law, Lenz's Law, Eddy Currents, Self and Mutual Induction

### Full Detailed Explanation

#### Everyday Intuition
In Unit 13, Oersted showed that an electric current creates a magnetic field. Michael Faraday asked the reverse question: "Can a magnet create an electric current?" He placed a magnet inside a coil of wire—nothing happened! Then, the moment he *moved* the magnet in or out, the galvanometer needle jumped! That is the secret of **Electromagnetic Induction (EMI)**: a **changing** magnetic field (or changing magnetic flux) induces an electric voltage (emf) and current in a coil.

#### Step-by-Step Concept Mechanism
1. **Magnetic Flux ($\phi_B$):**
   - Number of magnetic field lines passing perpendicularly through a surface of area $A$:
$$\phi_B = \vec{B} \cdot \vec{A} = B A \cos\theta$$
   - SI unit: **weber ($\text{Wb}$)** ($1\text{ Wb} = 1\text{ T}\cdot\text{m}^{2}$).
2. **Faraday's Laws of Electromagnetic Induction:**
   - **First Law:** Whenever magnetic flux linked with a circuit changes, an emf is induced in it.
   - **Second Law:** The magnitude of induced emf equals the **rate of change of magnetic flux**:
$$\varepsilon = -N \frac{d\phi_B}{dt}$$
   - Induced current in a closed loop of resistance $R$: $I = \frac{|\varepsilon|}{R} = \frac{N}{R}\left|\frac{d\phi_B}{dt}\right|$.
   - **Total induced charge ($q$):** $q = \frac{N \Delta\phi_B}{R}$ (**independent of time** taken for the flux change!).
3. **Lenz's Law (The Minus Sign):**
   - The polarity of induced emf is always such that it **opposes the cause** that produces it (if flux increases, induced current tries to decrease it; if a magnet's North pole approaches, the coil creates a North pole to repel it).
   - **Based on:** **Conservation of Energy** (you must do mechanical work against the opposing magnetic force, and that work converts into electrical energy!).
4. **Motional EMF:**
   - Straight rod of length $l$ moving at velocity $v$ perpendicular to uniform magnetic field $B$: $\varepsilon = B l v$.
   - Conducting rod of length $L$ rotating with angular velocity $\omega$ in a perpendicular magnetic field $B$:
$$\varepsilon = \frac{1}{2} B \omega L^{2}$$
5. **Eddy Currents:**
   - Swirling loops of induced current produced inside **bulk pieces of metal** when exposed to changing magnetic flux. They cause heating (used in induction furnaces, magnetic braking in trains, and minimized in transformer cores by using **laminated sheets**).
6. **Self Induction ($L$) & Mutual Induction ($M$):**
   - **Self-Inductance ($L$):** $\phi = L I \implies \varepsilon = -L \frac{dI}{dt}$. SI unit: **henry ($\text{H}$)**.
     * Energy stored in an inductor: $U = \frac{1}{2} L I^{2}$.
     * Growth of current in an LR circuit: $I(t) = I_0(1 - e^{-t/\tau})$, where time constant $\tau = \frac{L}{R}$ and $I_0 = \frac{E}{R}$.
   - **Mutual Inductance ($M$):** $\phi_2 = M I_1 \implies \varepsilon_2 = -M \frac{dI_1}{dt}$.
     * For two coaxial solenoids of length $l$, area $A$, turns $N_1, N_2$: $M = \frac{\mu_0 N_1 N_2 A}{l}$.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="150" fill="#ffffff"/>
  <!-- Bar Magnet Moving Right -->
  <rect x="35" y="55" width="45" height="32" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <rect x="80" y="55" width="45" height="32" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="57" y="75" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1e3a8a" font-weight="bold">S</text>
  <text x="102" y="75" font-family="sans-serif" font-size="12" text-anchor="middle" fill="#991b1b" font-weight="bold">N</text>
  <!-- Velocity Arrow -->
  <line x1="130" y1="71" x2="175" y2="71" stroke="#0f172a" stroke-width="2.5"/>
  <polygon points="175,71 167,67 167,75" fill="#0f172a"/>
  <text x="152" y="62" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">v</text>
  <!-- Coil -->
  <ellipse cx="220" cy="71" rx="14" ry="38" fill="none" stroke="#16a34a" stroke-width="3"/>
  <ellipse cx="238" cy="71" rx="14" ry="38" fill="none" stroke="#16a34a" stroke-width="3"/>
  <ellipse cx="256" cy="71" rx="14" ry="38" fill="none" stroke="#16a34a" stroke-width="3"/>
  <text x="238" y="22" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#166534">Induced N-pole</text>
  <text x="238" y="132" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">Lenz's Law: Opposes Approach</text>
</svg>

#### Formulas, Symbols & SI Units
- Faraday-Lenz law: $\varepsilon = -N\frac{d\phi_B}{dt}$
- Rotating rod emf: $\varepsilon = \frac{1}{2}B\omega L^{2}$
- Self-induced emf: $\varepsilon = -L\frac{dI}{dt}$; Energy: $U = \frac{1}{2}LI^{2}$
- Mutual-induced emf: $\varepsilon_2 = -M\frac{dI_1}{dt}$
- $\phi_B$: Magnetic flux, SI unit is weber ($\text{Wb}$).
- $L, M$: Self and mutual inductance, SI unit is henry ($\text{H}$).

#### Common Mistakes & Traps
- **Trap 1:** Thinking a cut (incomplete) copper ring slows down a falling bar magnet. **Correction:** An incomplete loop has **no closed path**, so induced current is **zero** and the magnet falls freely with acceleration $g$!
- **Trap 2:** Forgetting that in a DC circuit after a **long time (steady state)**, an ideal inductor has $\frac{dI}{dt} = 0$, so it acts like a **plain connecting wire (zero resistance / short circuit)**!

#### AMUEEE Speed Shortcuts
- **LR Circuit Half-Life Time:** Time for current to reach $50\%$ of steady state is $t_{1/2} = \frac{L}{R}\ln 2 \approx 0.693\frac{L}{R}$.
- **LR Circuit $90\%$ Time:** Time to reach $90\%$ of steady state is $t_{90\%} = \frac{L}{R}\ln 10 \approx 2.303\frac{L}{R}$.

---

### Solved Examples (Topic 14.1)

#### Example 1 (Basic Foundation)
**Question:** Magnetic flux through a coil changes from $10\text{ Wb}$ to $2\text{ Wb}$ in $4\text{ s}$. Find the magnitude of average induced emf.
**Solution:**
- Step 1: $|\varepsilon| = \left|\frac{\Delta\phi}{\Delta t}\right| = \frac{10 - 2}{4} = 2\text{ V}$.

#### Example 2 (Application)
**Question:** A coil of self-inductance $4\text{ H}$ carries a current of $5\text{ A}$. Find the magnetic energy stored in it.
**Solution:**
- Step 1: $U = \frac{1}{2} L I^{2} = \frac{1}{2}(4)(5)^{2} = 50\text{ J}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Current in a $0.5\text{ H}$ inductor drops uniformly from $6\text{ A}$ to $2\text{ A}$ in $0.1\text{ s}$. Find the induced emf.
**Solution:**
- Step 1: $|\varepsilon| = L\left|\frac{\Delta I}{\Delta t}\right| = 0.5 \times \frac{6 - 2}{0.1} = 20\text{ V}$.

#### Example 4 (Application)
**Question:** A circular coil of $50$ turns, radius $10\text{ cm}$, and resistance $10\ \Omega$ lies in a uniform magnetic field of $0.2\text{ T}$ perpendicular to its plane. It is flipped through $180^{\circ}$ in $0.1\text{ s}$. Find the average induced emf and the total charge flown through the coil.
**Solution:**
- Step 1: Area $A = \pi r^{2} = \pi(0.1)^{2} = 0.01\pi\text{ m}^{2}$.
- Step 2: Flipping $180^{\circ}$ reverses the flux, so $|\Delta\Phi| = 2NBA = 2(50)(0.2)(0.01\pi) = 0.2\pi\text{ Wb}$.
- Step 3: Average emf: $\varepsilon_{\text{avg}} = \frac{|\Delta\Phi|}{\Delta t} = \frac{0.2\pi}{0.1} = 2\pi\text{ V} \approx 6.28\text{ V}$.
- Step 4: Total charge: $q = \frac{|\Delta\Phi|}{R} = \frac{0.2\pi}{10} \approx 0.0628\text{ C}$ (independent of $\Delta t$!).

#### Example 5 (AMUEEE Entrance Level)
**Question:** A long solenoid of length $1.0\text{ m}$ and cross-sectional area $20\text{ cm}^{2}$ has $1000$ turns. A secondary coil of $200$ turns is tightly wound around its middle. Find the mutual inductance $M$ and the emf induced in the secondary when current in the primary changes from $0$ to $5\text{ A}$ in $0.02\text{ s}$.
**Solution:**
- Step 1: Mutual inductance:
$$M = \frac{\mu_0 N_1 N_2 A}{l} = \frac{(4\pi \times 10^{-7})(1000)(200)(20 \times 10^{-4})}{1.0} = 1.6\pi \times 10^{-4}\text{ H} \approx 0.503\text{ mH}$$
- Step 2: Induced emf magnitude:
$$\varepsilon = M\frac{\Delta I}{\Delta t} = (5.03 \times 10^{-4})\left(\frac{5}{0.02}\right) \approx 0.126\text{ V}$$

---

### "Try These" Questions (Topic 14.1)
1. **[AMUEEE 2017]** A copper ring having a cut such that it does not form a complete loop is held horizontally and a bar magnet is dropped through the ring with its length along the axis of the ring. Then acceleration of the falling magnet is:
   a) $g$
   b) Less than $g$
   c) More than $g$
   d) Zero

2. **[AMUEEE 2019]** A horizontal rod of length $L$ rotates about a vertical axis passing through one end with a uniform angular velocity $\omega$. A uniform magnetic field $B$ exists parallel to the axis of rotation. Then the potential difference between the two ends of the rod is:
   a) $\omega L^{2} B$
   b) $\omega^{2} L B$
   c) $\frac{1}{2}\omega L^{2} B$
   d) $\frac{1}{2}\omega^{2} L B$

3. **[AMUEEE 2022]** The magnetic flux linked with a coil, in webers, is given by the equation $\phi = 2t^{2} + 3t + 14$. The magnitude of the induced emf at $t = 3\text{ seconds}$ is:
   a) $4\text{ V}$
   b) $9\text{ V}$
   c) $15\text{ V}$
   d) $20\text{ V}$

4. **[AMUEEE 2026]** Two coils have a mutual inductance of $0.01\text{ H}$. The current in the first coil changes according to the equation $I = 5\sin(200\pi t)$. The maximum value of emf induced in the second coil is:
   a) $10\pi\text{ V}$
   b) $\pi\text{ V}$
   c) $0.1\pi\text{ V}$
   d) $0.01\pi\text{ V}$

5. **[Practice Question]** Lenz's law is a direct consequence of the law of conservation of:
   a) Charge
   b) Momentum
   c) Energy
   d) Mass

6. **[Practice Question]** Eddy currents are minimized in transformer cores by:
   a) Using a solid iron block
   b) Using laminated thin iron sheets insulated from each other
   c) Increasing the AC frequency
   d) Using copper instead of iron

7. **[Practice Question]** The SI unit of magnetic flux is:
   a) Tesla
   b) Weber
   c) Henry
   d) Gauss

8. **[AMUEEE 2022]** A conducting square frame of side $a$ and a long straight wire carrying current $I$ are located in the same plane as shown in the figure. The frame moves to the right with a constant velocity $v$. The emf induced in the frame will be proportional to:
   a) $\frac{1}{x^{2}}$
   b) $\frac{1}{(2x - a)^{2}}$
   c) $\frac{1}{(2x + a)^{2}}$
   d) $\frac{1}{(2x - a)(2x + a)}$

<svg viewBox="0 0 540 205" width="100%" style="max-width:580px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2022 Q90: Square frame of side a moving away from current wire I" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-u14-22q90" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/>
    </marker>
    <marker id="arr-u14-22q90v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="532" height="197" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="270" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2022: Conducting Square Frame Moving Past Wire I</text>
  <!-- Long straight wire -->
  <line x1="150" y1="185" x2="150" y2="48" stroke="#2563EB" stroke-width="2.6" marker-end="url(#arr-u14-22q90)"/>
  <text x="134" y="122" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="end" fill="#2563EB">I</text>
  <!-- Square frame -->
  <rect x="270" y="75" width="90" height="90" fill="#2563EB" fill-opacity="0.08" stroke="currentColor" stroke-width="2.2"/>
  <!-- Center dotted line and x -->
  <line x1="315" y1="48" x2="315" y2="170" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="150" y1="56" x2="315" y2="56" stroke="currentColor" stroke-width="1.4" marker-start="url(#arr-u14-22q90)" marker-end="url(#arr-u14-22q90)"/>
  <text x="232" y="51" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">x</text>
  <!-- Side a label -->
  <line x1="270" y1="176" x2="360" y2="176" stroke="currentColor" stroke-width="1.3" marker-start="url(#arr-u14-22q90)" marker-end="url(#arr-u14-22q90)"/>
  <text x="315" y="191" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <!-- Velocity vector -->
  <line x1="360" y1="120" x2="418" y2="120" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr-u14-22q90v)"/>
  <text x="428" y="124" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#DC2626">v</text>
  <text x="462" y="92" font-family="system-ui,sans-serif" font-size="10.5" fill="#64748B">x₁ = x − a/2</text>
  <text x="462" y="152" font-family="system-ui,sans-serif" font-size="10.5" fill="#64748B">x₂ = x + a/2</text>
</svg>

9. **[Practice Question]** A metallic rod of length $1\text{ m}$ rotates at $10\text{ rev/s}$ about one end in a plane perpendicular to a uniform magnetic field of $0.5\text{ T}$. The induced emf between its ends is:
   a) $5\pi\text{ V}$
   b) $2.5\pi\text{ V}$
   c) $10\pi\text{ V}$
   d) $1.25\pi\text{ V}$

10. **[Practice Question]** The magnetic flux through a loop of resistance $5\ \Omega$ changes from $2\text{ Wb}$ to $12\text{ Wb}$ in $2\text{ s}$. The total charge circulated in the loop during this interval is:
   a) $1\text{ C}$
   b) $2\text{ C}$
   c) $5\text{ C}$
   d) $10\text{ C}$

11. **[Practice Question]** Two coils have self-inductances $L_1 = 4\text{ mH}$ and $L_2 = 9\text{ mH}$ with maximum magnetic coupling ($k = 1$). Their mutual inductance $M$ is:
   a) $6\text{ mH}$
   b) $13\text{ mH}$
   c) $5\text{ mH}$
   d) $36\text{ mH}$

12. **[Practice Question]** The magnetic energy density stored in a region with uniform magnetic field $B$ in free space is:
   a) $\frac{B^{2}}{\mu_0}$
   b) $\frac{B^{2}}{2\mu_0}$
   c) $\frac{1}{2}\mu_0 B^{2}$
   d) $\mu_0 B^{2}$

13. **[Practice Question]** A $2\text{ H}$ inductor carries a steady current of $3\text{ A}$. If the current drops uniformly to zero in $0.05\text{ s}$, the magnitude of the self-induced emf is:
   a) $60\text{ V}$
   b) $120\text{ V}$
   c) $30\text{ V}$
   d) $240\text{ V}$

14. **[Practice Question]** A rectangular wire loop moves completely inside a **uniform** magnetic field without rotating. The induced emf in the loop is:
   a) $Blv$
   b) $2Blv$
   c) Zero
   d) $Bv^{2}l$

15. **[Practice Question]** The self-inductance of a coil is numerically equal to:
   a) Magnetic flux linked per unit current
   b) Magnetic field per unit current
   c) Energy stored per unit current
   d) Emf induced per unit flux

#### Answer Key (Topic 14.1)
1. a
2. c
3. c
4. a
5. c
6. b
7. b
8. d
9. a
10. b
11. a
12. b
13. b
14. c
15. a

#### Step-by-Step Solutions (Topic 14.1)
1. **a:** Since the ring is cut, no induced current can flow to oppose the magnet, so it falls freely with acceleration $g$.
2. **c:** Standard rotating-rod motional emf formula: $\varepsilon = \frac{1}{2} B \omega L^{2}$.
3. **c:** $|\varepsilon| = \frac{d\phi}{dt} = 4t + 3$. At $t = 3\text{ s}$, $|\varepsilon| = 4(3) + 3 = 15\text{ V}$.
4. **a:** $|\varepsilon_2| = M\left|\frac{dI}{dt}\right| = M (5)(200\pi)\cos(200\pi t)$. Maximum value $= 0.01 \times 1000\pi = 10\pi\text{ V}$.
5. **c:** Lenz's law ensures energy conservation by requiring mechanical work to produce electrical energy.
6. **b:** Laminated sheets break up the large circular paths of eddy currents, drastically reducing heat loss.
7. **b:** Magnetic flux is measured in webers ($\text{Wb}$).
8. **d:** The left vertical arm is at distance $x_1 = x - \frac{a}{2} = \frac{2x - a}{2}$ and the right vertical arm is at $x_2 = x + \frac{a}{2} = \frac{2x + a}{2}$. Motional emfs in the two horizontal arms are zero. Net emf $= (B_1 - B_2)va = \frac{\mu_0 I v a}{2\pi}\left(\frac{1}{x - a/2} - \frac{1}{x + a/2}\right) = \frac{2\mu_0 I v a^{2}}{\pi(2x - a)(2x + a)} \propto \frac{1}{(2x - a)(2x + a)}$.
9. **a:** Angular velocity $\omega = 2\pi f = 20\pi\text{ rad/s}$. Motional emf $\varepsilon = \frac{1}{2}B\omega L^{2} = \frac{1}{2}(0.5)(20\pi)(1)^{2} = 5\pi\text{ V}$.
10. **b:** $q = \frac{|\Delta\Phi|}{R} = \frac{12 - 2}{5} = 2\text{ C}$. Note that total induced charge is independent of how fast the flux changes.
11. **a:** $M = k\sqrt{L_1 L_2} = 1 \times \sqrt{4 \times 9} = 6\text{ mH}$.
12. **b:** From solenoid energy $U = \frac{1}{2}LI^{2}$ and $B = \mu_0 n I$, energy density $u_B = \frac{U}{Al} = \frac{B^{2}}{2\mu_0}$.
13. **b:** $\varepsilon = L\left|\frac{\Delta I}{\Delta t}\right| = 2 \times \frac{3}{0.05} = 120\text{ V}$.
14. **c:** Because the field is uniform and orientation is fixed, the magnetic flux $\Phi = BA$ through the loop does not change, so $\varepsilon = -\frac{d\Phi}{dt} = 0$.
15. **a:** From $\Phi = LI$, $L = \frac{\Phi}{I}$, so self-inductance equals the magnetic flux linkage per unit current.

---

## Topic 14.2: Alternating Currents, Peak & RMS Values, Reactance, and Impedance

### Full Detailed Explanation

#### Everyday Intuition
A battery gives **Direct Current (DC)**—electrons flow steadily in one direction. Your wall socket at home gives **Alternating Current (AC)**—electrons wiggle back and forth 50 times every second ($50\text{ Hz}$)! Because AC flips direction constantly, its simple average over a full cycle is **zero**. So how do we rate a $220\text{ V}$ AC socket? We use its **RMS (Root Mean Square)** value—the equivalent DC voltage that produces the exact same heating in a resistor!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Alternating Current Waveform (I_rms = I₀/√2) &amp;amp; Reactance (X_L, X_C)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Alternating Current Waveform (I_rms = I₀/√2) &amp;amp; Reactance (X_L, X_C)</text>
  <line x1="60" y1="120" x2="345" y2="120" stroke="currentColor" stroke-width="1.5" marker-end="url(#ak-u14t2)"/>
  <line x1="70" y1="185" x2="70" y2="52" stroke="currentColor" stroke-width="1.5" marker-end="url(#ak-u14t2)"/>
  <path d="M 70 120 Q 130 48 190 120 T 310 120" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <line x1="70" y1="78" x2="325" y2="78" stroke="#DC2626" stroke-dasharray="4,4" stroke-width="1.5"/>
  <text x="330" y="82" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">I_rms = 0.707 I₀</text>
  <text x="130" y="64" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">+I₀</text>
  <text x="200" y="202" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">I_avg (half) = 2I₀/π ≈ 0.637 I₀</text>
  <rect x="372" y="56" width="232" height="142" rx="8" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="488" y="80" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Phase &amp; Reactance</text>
  <text x="488" y="106" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#B8860B">R only: V &amp; I in phase (φ = 0°)</text>
  <text x="488" y="130" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#DC2626">L only: V leads I by 90° (X_L = ωL)</text>
  <text x="488" y="154" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#2563EB">C only: I leads V by 90° (X_C = 1/ωC)</text>
  <text x="488" y="178" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">In DC (ω=0): X_L = 0, X_C = ∞</text>
</svg>

1. **Sinusoidal AC Voltage & Current:**
   - $V = V_0 \sin(\omega t)$ and $I = I_0 \sin(\omega t + \phi)$, where $V_0, I_0$ are **peak values** and $\omega = 2\pi f = \frac{2\pi}{T}$.
   - **RMS Values (What AC ammeters and voltmeters read!):**
$$V_{\text{rms}} = \frac{V_0}{\sqrt{2}} \approx 0.707 V_0, \quad I_{\text{rms}} = \frac{I_0}{\sqrt{2}} \approx 0.707 I_0$$
   - **General RMS of orthogonal harmonics** ($i = i_1\cos\omega t + i_2\sin\omega t$ or $i = i_1\sin\omega_1 t + i_2\sin\omega_2 t$):
$$I_{\text{rms}} = \sqrt{\frac{i_1^{2} + i_2^{2}}{2}}$$
2. **Pure R, Pure L, and Pure C in AC Circuits:**
   - **Pure Resistor ($R$):** Current and voltage are **in phase** ($\phi = 0^{\circ}$).
   - **Pure Inductor ($L$):** Offers **Inductive Reactance**:
$$X_L = \omega L = 2\pi f L$$
     * Voltage **leads** current by $90^{\circ}$ ($\pi/2$) — *or current lags voltage by $90^{\circ}$*.
     * For DC ($f = 0$), $X_L = 0$ (inductor passes DC easily!).
   - **Pure Capacitor ($C$):** Offers **Capacitive Reactance**:
$$X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$$
     * Current **leads** voltage by $90^{\circ}$ ($\pi/2$).
     * For DC ($f = 0$), $X_C = \infty$ (capacitor **blocks DC**!).
3. **Impedance ($Z$):**
   - The total effective opposition of an AC circuit containing $R, L,$ and $C$:
$$Z = \sqrt{R^{2} + (X_L - X_C)^{2}}$$
   - Ohm's law for AC: $I_{\text{rms}} = \frac{V_{\text{rms}}}{Z}$ and $I_0 = \frac{V_0}{Z}$.

#### Formulas, Symbols & SI Units
- RMS value: $V_{\text{rms}} = \frac{V_0}{\sqrt{2}}$, $I_{\text{rms}} = \frac{I_0}{\sqrt{2}}$
- Inductive reactance: $X_L = \omega L = 2\pi f L$
- Capacitive reactance: $X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$
- Impedance: $Z = \sqrt{R^{2} + (X_L - X_C)^{2}}$
- $X_L, X_C, Z$: Reactances and impedance, SI unit is ohm ($\Omega$).

#### Common Mistakes & Traps
- **Trap 1:** Forgetting that an AC ammeter or voltmeter ALWAYS reads the **RMS value**, NOT the peak value $I_0$!
- **Trap 2:** Adding $V_R, V_L,$ and $V_C$ algebraically! **Correction:** $V_L$ and $V_C$ are $180^{\circ}$ opposite to each other and $90^{\circ}$ to $V_R$, so:
$$V = \sqrt{V_R^{2} + (V_L - V_C)^{2}}$$

#### AMUEEE Speed Shortcuts
- **CIVIL Memory Trick:** In a **C**apacitor, **I** leads **V**; in an **I**nductor (**L**), **V** leads **I**!
- **Time from Peak to Zero:** For a sine wave of frequency $f$, going from peak to zero is one-quarter of a cycle: $t = \frac{T}{4} = \frac{1}{4f}$. (For $50\text{ Hz}$, $t = \frac{1}{200} = 5 \times 10^{-3}\text{ s}$!)

---

### Solved Examples (Topic 14.2)

#### Example 1 (Basic Foundation)
**Question:** An AC voltage is given by $V = 200\sqrt{2}\sin(100\pi t)\text{ V}$. Find its rms voltage and frequency.
**Solution:**
- Step 1: $V_0 = 200\sqrt{2}\text{ V} \implies V_{\text{rms}} = \frac{200\sqrt{2}}{\sqrt{2}} = 200\text{ V}$.
- Step 2: $\omega = 2\pi f = 100\pi \implies f = 50\text{ Hz}$.

#### Example 2 (Application)
**Question:** Find the inductive reactance of a $0.1\text{ H}$ inductor at a frequency of $50\text{ Hz}$.
**Solution:**
- Step 1: $X_L = 2\pi f L = 2 \times 3.14 \times 50 \times 0.1 = 31.4\ \Omega$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A $30\ \Omega$ resistor and an inductor of reactance $40\ \Omega$ are connected in series to a $100\text{ V}$ AC supply. Find the impedance and rms current.
**Solution:**
- Step 1: $Z = \sqrt{R^{2} + X_L^{2}} = \sqrt{30^{2} + 40^{2}} = 50\ \Omega$.
- Step 2: $I_{\text{rms}} = \frac{V_{\text{rms}}}{Z} = \frac{100}{50} = 2\text{ A}$.

#### Example 4 (Application)
**Question:** A $100\ \mu\text{F}$ capacitor is connected to a $200\text{ V}$ (rms), $50\text{ Hz}$ AC supply. Find the capacitive reactance and the rms current in the circuit.
**Solution:**
- Step 1: Angular frequency $\omega = 2\pi f = 100\pi\text{ rad/s}$.
- Step 2: Capacitive reactance:
$$X_C = \frac{1}{\omega C} = \frac{1}{100\pi \times 100 \times 10^{-6}} = \frac{100}{\pi}\ \Omega \approx 31.8\ \Omega$$
- Step 3: RMS current:
$$I_{\text{rms}} = \frac{V_{\text{rms}}}{X_C} = \frac{200}{100/\pi} = 2\pi\text{ A} \approx 6.28\text{ A}$$

#### Example 5 (AMUEEE Entrance Level)
**Question:** A $40\ \Omega$ resistor and a $\frac{1000}{3\pi}\ \mu\text{F}$ capacitor are connected in series across a $220\text{ V}, 50\text{ Hz}$ AC source. Find the impedance $Z$, rms current, and phase angle between current and voltage.
**Solution:**
- Step 1: Capacitive reactance:
$$X_C = \frac{1}{2\pi(50)\left(\frac{1000}{3\pi} \times 10^{-6}\right)} = \frac{3}{100 \times 10^{-3}} = 30\ \Omega$$
- Step 2: Impedance $Z = \sqrt{R^{2} + X_C^{2}} = \sqrt{40^{2} + 30^{2}} = 50\ \Omega$.
- Step 3: RMS current $I_{\text{rms}} = \frac{220}{50} = 4.4\text{ A}$.
- Step 4: Phase angle $\tan\phi = \frac{X_C}{R} = \frac{30}{40} = \frac{3}{4} \implies \phi = 37^{\circ}$ (current **leads** voltage by $37^{\circ}$).

---

### "Try These" Questions (Topic 14.2)
1. **[AMUEEE 2015]** An alternating current is given by $i = i_1\cos\omega t + i_2\sin\omega t$. The rms current is given by:
   a) $\frac{i_1 + i_2}{2}$
   b) $\frac{|i_1 + i_2|}{2}$
   c) $\frac{\sqrt{i_1^{2} + i_2^{2}}}{2}$
   d) $\frac{\sqrt{i_1^{2} + i_2^{2}}}{\sqrt{2}}$

2. **[AMUEEE 2018]** An alternating voltage $V = 200\sqrt{2}\sin(100t)\text{ volt}$ is connected to a $1\ \mu\text{F}$ capacitor through an AC ammeter. The reading of the ammeter is:
   a) $40\text{ mA}$
   b) $20\sqrt{2}\text{ mA}$
   c) $20\text{ mA}$
   d) $10\sqrt{2}\text{ mA}$

3. **[AMUEEE 2019]** An AC source is rated at $220\text{ V}, 50\text{ Hz}$. The time taken for voltage to change from its peak value to zero is:
   a) $50\text{ s}$
   b) $0.02\text{ s}$
   c) $5\text{ s}$
   d) $5 \times 10^{-3}\text{ s}$

4. **[AMUEEE 2024]** An alternating emf $E = 440\sin(100\pi t)$ is applied to a circuit containing an inductance of $\frac{\sqrt{2}}{\pi}\text{ H}$. If an AC ammeter is connected in the circuit, its reading will be:
   a) $4.4\text{ A}$
   b) $1.55\text{ A}$
   c) $2.2\text{ A}$
   d) $3.11\text{ A}$

5. **[Practice Question]** For a DC circuit ($f = 0$), the reactance of an ideal capacitor is:
   a) Zero
   b) Infinite
   c) $1\ \Omega$
   d) Equal to $C$

6. **[Practice Question]** In a pure inductive AC circuit, the current:
   a) Leads the voltage by $90^{\circ}$
   b) Lags behind the voltage by $90^{\circ}$
   c) Is in phase with the voltage
   d) Lags behind the voltage by $180^{\circ}$

7. **[Practice Question]** The peak value of a $220\text{ V}$ domestic AC supply is approximately:
   a) $220\text{ V}$
   b) $155\text{ V}$
   c) $311\text{ V}$
   d) $440\text{ V}$

8. **[AMUEEE 2017]** The rms value of potential difference $V_0$ shown in the figure is:
   a) $V_0$
   b) $\frac{V_0}{\sqrt{2}}$
   c) $\frac{V_0}{2}$
   d) $\frac{V_0}{\sqrt{3}}$

<svg viewBox="0 0 480 175" width="100%" style="max-width:520px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2017 Q23: Unipolar square pulse voltage waveform V0 for T/2 and 0 for T/2" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-u14-17q23" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="167" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="240" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2017: Voltage Pulse Waveform</text>
  <!-- Axes -->
  <line x1="85" y1="138" x2="410" y2="138" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-u14-17q23)"/>
  <line x1="85" y1="138" x2="85" y2="42" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr-u14-17q23)"/>
  <!-- Pulse: V0 on [0, T/2], 0 on [T/2, T], then repeats -->
  <path d="M 85 138 L 85 68 L 195 68 L 195 138 L 305 138 L 305 68 L 390 68" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <text x="72" y="50" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="end" fill="currentColor">V</text>
  <text x="72" y="73" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="end" fill="#2563EB">V₀</text>
  <text x="76" y="152" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">0</text>
  <text x="195" y="154" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">T/2</text>
  <text x="305" y="154" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">T</text>
  <text x="418" y="142" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="currentColor">t</text>
</svg>

9. **[Practice Question]** The average value of a full-wave rectified sinusoidal current $I = I_0|\sin\omega t|$ over one complete cycle is:
   a) $\frac{I_0}{\pi}$
   b) $\frac{2I_0}{\pi}$
   c) $\frac{I_0}{\sqrt{2}}$
   d) Zero

10. **[Practice Question]** The ratio of the rms value to the average value (over a half-cycle) of a sinusoidal alternating current — known as the **form factor** — is:
   a) $\frac{\pi}{2\sqrt{2}} \approx 1.11$
   b) $\frac{2\sqrt{2}}{\pi} \approx 0.90$
   c) $\sqrt{2} \approx 1.41$
   d) $1.00$

11. **[Practice Question]** If the frequency of an AC source is doubled, the inductive reactance $X_L$ and capacitive reactance $X_C$ become respectively:
   a) Half, Double
   b) Double, Half
   c) Both double
   d) Both become half

12. **[Practice Question]** An AC ammeter works on the **heating effect** of current (hot-wire instrument). It always measures the:
   a) Peak value
   b) Mean (average) value
   c) RMS value
   d) Instantaneous value

13. **[Practice Question]** In a pure capacitive AC circuit connected to $V = V_0\sin(\omega t)$, the current is given by:
   a) $I = I_0\sin(\omega t - \pi/2)$
   b) $I = I_0\sin(\omega t + \pi/2)$
   c) $I = I_0\sin(\omega t)$
   d) $I = I_0\cos(\omega t + \pi)$

14. **[Practice Question]** A $60\ \Omega$ resistor and an $80\ \Omega$ inductor (reactance) are connected in series to a $200\text{ V}$ rms AC source. The voltage across the resistor is:
   a) $100\text{ V}$
   b) $120\text{ V}$
   c) $160\text{ V}$
   d) $200\text{ V}$

15. **[Practice Question]** An AC current is given by $i = 3 + 4\sin(\omega t)\text{ A}$ (a DC offset plus a sine wave). Its rms value is:
   a) $5\text{ A}$
   b) $\sqrt{17}\text{ A}$
   c) $7\text{ A}$
   d) $\frac{7}{\sqrt{2}}\text{ A}$

#### Answer Key (Topic 14.2)
1. d
2. c
3. d
4. c
5. b
6. b
7. c
8. b
9. b
10. a
11. b
12. c
13. b
14. b
15. b

#### Step-by-Step Solutions (Topic 14.2)
1. **d:** Peak current $i_0 = \sqrt{i_1^{2} + i_2^{2}}$. Thus $i_{\text{rms}} = \frac{i_0}{\sqrt{2}} = \frac{\sqrt{i_1^{2} + i_2^{2}}}{\sqrt{2}}$.
2. **c:** $V_{\text{rms}} = 200\text{ V}$, $\omega = 100\text{ rad/s}$. $X_C = \frac{1}{\omega C} = \frac{1}{100 \times 10^{-6}} = 10^{4}\ \Omega$. Reading $I_{\text{rms}} = \frac{200}{10^{4}} = 0.02\text{ A} = 20\text{ mA}$.
3. **d:** $t = \frac{T}{4} = \frac{1}{4f} = \frac{1}{4 \times 50} = \frac{1}{200} = 5 \times 10^{-3}\text{ s}$.
4. **c:** $V_{\text{rms}} = \frac{440}{\sqrt{2}}\text{ V}$. $X_L = \omega L = (100\pi)\left(\frac{\sqrt{2}}{\pi}\right) = 100\sqrt{2}\ \Omega$. Ammeter reading $I_{\text{rms}} = \frac{440/\sqrt{2}}{100\sqrt{2}} = \frac{440}{200} = 2.2\text{ A}$.
5. **b:** $X_C = \frac{1}{2\pi(0)C} = \infty$.
6. **b:** In a pure inductor, voltage leads current by $90^{\circ}$ (current lags by $90^{\circ}$).
7. **c:** $V_0 = \sqrt{2} V_{\text{rms}} = 1.414 \times 220 \approx 311\text{ V}$.
8. **b:** The waveform equals $V_0$ for half the period ($0 \le t < T/2$) and $0$ for the remaining half ($T/2 \le t < T$). Hence $V_{\text{rms}} = \sqrt{\frac{1}{T}\int_0^{T/2} V_0^{2}\,dt} = \sqrt{\frac{V_0^{2}}{2}} = \frac{V_0}{\sqrt{2}}$.
9. **b:** Full-wave rectification folds the negative half-cycle upward, so the full-cycle average equals the half-cycle average: $I_{\text{avg}} = \frac{2I_0}{\pi}$.
10. **a:** Form factor $= \frac{I_{\text{rms}}}{I_{\text{avg}}} = \frac{I_0/\sqrt{2}}{2I_0/\pi} = \frac{\pi}{2\sqrt{2}} \approx 1.11$.
11. **b:** $X_L = 2\pi f L \propto f$ (doubles) and $X_C = \frac{1}{2\pi f C} \propto \frac{1}{f}$ (halves).
12. **c:** Since Joule heating $H \propto I^{2}$, AC ammeters and voltmeters are calibrated to read the root-mean-square (rms) value.
13. **b:** In a pure capacitor, current leads voltage by $\frac{\pi}{2}$: $I = C\frac{dV}{dt} = \omega C V_0\cos(\omega t) = I_0\sin(\omega t + \pi/2)$.
14. **b:** $Z = \sqrt{60^{2} + 80^{2}} = 100\ \Omega$, so $I = \frac{200}{100} = 2\text{ A}$. Hence $V_R = IR = 2 \times 60 = 120\text{ V}$.
15. **b:** $I_{\text{rms}} = \sqrt{I_{\text{dc}}^{2} + \frac{I_0^{2}}{2}} = \sqrt{3^{2} + \frac{4^{2}}{2}} = \sqrt{9 + 8} = \sqrt{17}\text{ A}$.

---

## Topic 14.3: LC Oscillations, LCR Series Circuit, Resonance, Power in AC Circuits, and Wattless Current

### Full Detailed Explanation

#### Everyday Intuition
When you tune an old radio dial to catch your favourite FM station, you are adjusting a variable capacitor inside an **LCR circuit** until its natural frequency matches the radio station's frequency! At that exact **Resonance** frequency, the inductor and capacitor cancel each other out completely, impedance drops to its absolute minimum ($Z = R$), and the signal current shoots to a sharp maximum!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Series LCR Phasor Diagram &amp;amp; Resonance (X_L = X_C, Z_min = R)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u14t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u14t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u14t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u14t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u14t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="217" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Series LCR Phasor Diagram &amp;amp; Resonance (X_L = X_C, Z_min = R)</text>
  <line x1="95" y1="126" x2="270" y2="126" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ab-u14t3)"/>
  <line x1="125" y1="126" x2="125" y2="54" stroke="#DC2626" stroke-width="2.4" marker-end="url(#ar-u14t3)"/>
  <line x1="125" y1="126" x2="125" y2="192" stroke="#B8860B" stroke-width="2.4" marker-end="url(#ag-u14t3)"/>
  <line x1="125" y1="126" x2="238" y2="74" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#ae-u14t3)"/>
  <text x="278" y="130" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">I, V_R</text>
  <text x="135" y="64" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">V_L</text>
  <text x="135" y="188" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#B8860B">V_C</text>
  <text x="242" y="70" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">V_net</text>
  <text x="195" y="114" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">φ</text>
  <rect x="335" y="54" width="270" height="146" rx="8" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="470" y="78" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">LCR Impedance &amp; Power</text>
  <text x="470" y="102" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#2563EB">Z = √(R² + (X_L − X_C)²)</text>
  <text x="470" y="126" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#DC2626">Resonance: f₀ = 1 / (2π√LC)</text>
  <text x="470" y="150" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#0F9D58">P_avg = V_rms I_rms cos φ (cos φ = R/Z)</text>
  <text x="470" y="176" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Q-factor = (1/R)√(L/C) · Wattless: I sin φ</text>
</svg>

1. **Series LCR Circuit & Phase Angle ($\phi$):**
   - Impedance: $Z = \sqrt{R^{2} + (X_L - X_C)^{2}}$.
   - Phase angle between voltage and current: $\tan\phi = \frac{X_L - X_C}{R}$.
2. **Resonance in Series LCR Circuit (and LC Oscillations):**
   - Occurs when **$X_L = X_C$**:
$$\omega_0 L = \frac{1}{\omega_0 C} \implies \omega_0 = \frac{1}{\sqrt{LC}} \quad \text{and} \quad f_0 = \frac{1}{2\pi\sqrt{LC}}$$
   - **At Resonance:**
     * Impedance is **minimum** ($Z_{\min} = R$).
     * Current is **maximum** ($I_{\max} = V/R$).
     * Phase difference $\phi = 0^{\circ}$ and Power Factor $\cos\phi = 1$ (behaves like a purely resistive circuit!).
     * As frequency increases from below $f_0$ to above $f_0$, impedance **first decreases** (to $R$ at $f_0$) and **then increases**!
   - **LC Oscillations:** In a resistanceless LC circuit, energy oscillates back and forth between the capacitor's electric field ($\frac{Q^{2}}{2C}$) and the inductor's magnetic field ($\frac{1}{2}LI^{2}$) at frequency $f_0 = \frac{1}{2\pi\sqrt{LC}}$.
3. **Average Power in AC Circuits & Wattless Current:**
   - Average power dissipated over a full cycle:
$$P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}} \cos\phi = \frac{V_0 I_0}{2}\cos\phi = I_{\text{rms}}^{2} R$$
   - **Power Factor:** $\cos\phi = \frac{R}{Z} = \frac{V_R}{V}$.
   - **Wattless Current:** The component of current ($I_{\text{rms}}\sin\phi$) that is $90^{\circ}$ out of phase with voltage and consumes **ZERO average power**! In a pure inductor or pure capacitor ($\phi = 90^{\circ} \implies \cos 90^{\circ} = 0$), the entire current is wattless!

#### Formulas, Symbols & SI Units
- Resonant frequency: $f_0 = \frac{1}{2\pi\sqrt{LC}}$, $\omega_0 = \frac{1}{\sqrt{LC}}$
- Average AC power: $P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}} \cos\phi = I_{\text{rms}}^{2} R$
- Power factor: $\cos\phi = \frac{R}{Z}$
- $f_0$: Resonant frequency, SI unit is hertz ($\text{Hz}$).
- $\cos\phi$: Power factor (dimensionless, $0 \le \cos\phi \le 1$).

#### Common Mistakes & Traps
- **Trap 1:** Using $P = V_0 I_0 \cos\phi$ instead of $P = \frac{V_0 I_0}{2}\cos\phi$ when peak values $V_0, I_0$ are given! **Correction:** Always divide peak product by **$2$** (because $\frac{1}{\sqrt{2}} \times \frac{1}{\sqrt{2}} = \frac{1}{2}$)!
- **Trap 2:** Thinking inductors or capacitors dissipate heat power in AC circuits. **Correction:** ONLY the **resistor ($R$)** dissipates real power ($P = I_{\text{rms}}^{2} R$).

#### AMUEEE Speed Shortcuts
- **Resonant Frequency Scaling:** Since $\omega_0 \propto \frac{1}{\sqrt{LC}}$, if $L \to a L$ and $C \to b C$, then $\omega_0$ scales by $\frac{1}{\sqrt{ab}}$.
- **Reactance Ratio Off-Resonance:** If $X_L = X_C$ at frequency $f_0$, then at any other frequency $f$:
$$\frac{X_C}{X_L} = \left(\frac{f_0}{f}\right)^{2}$$

---

### Solved Examples (Topic 14.3)

#### Example 1 (Basic Foundation)
**Question:** Find the resonant frequency of a series LCR circuit with $L = 1\text{ H}$ and $C = 1\ \mu\text{F}$.
**Solution:**
- Step 1: $\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{1 \times 10^{-6}}} = 1000\text{ rad/s}$.
- Step 2: $f_0 = \frac{1000}{2\pi} \approx 159\text{ Hz}$.

#### Example 2 (Application)
**Question:** In an AC circuit, $V = 200\sin(100t)\text{ V}$ and $I = 4\sin(100t - \pi/3)\text{ A}$. Find the average power dissipated.
**Solution:**
- Step 1: $P_{\text{avg}} = \frac{V_0 I_0}{2}\cos\phi = \frac{200 \times 4}{2}\cos 60^{\circ} = 400 \times 0.5 = 200\text{ W}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** In a series LCR circuit, $V_R = 60\text{ V}$, $V_L = 120\text{ V}$, and $V_C = 40\text{ V}$. Find the source voltage and power factor.
**Solution:**
- Step 1: $V = \sqrt{V_R^{2} + (V_L - V_C)^{2}} = \sqrt{60^{2} + (120 - 40)^{2}} = \sqrt{3600 + 6400} = 100\text{ V}$.
- Step 2: Power factor $\cos\phi = \frac{V_R}{V} = \frac{60}{100} = 0.6$.

#### Example 4 (Application)
**Question:** A series LCR circuit has $R = 10\ \Omega$, $L = 0.5\text{ H}$, and $C = 50\ \mu\text{F}$. Calculate the resonant angular frequency $\omega_0$ and the quality factor ($Q$-factor) of the circuit.
**Solution:**
- Step 1: Resonant angular frequency:
$$\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{0.5 \times 50 \times 10^{-6}}} = \frac{1}{\sqrt{25 \times 10^{-6}}} = \frac{1}{5 \times 10^{-3}} = 200\text{ rad/s}$$
- Step 2: Quality factor:
$$Q = \frac{\omega_0 L}{R} = \frac{200 \times 0.5}{10} = 10$$

#### Example 5 (AMUEEE Entrance Level)
**Question:** A series LCR circuit connected to a $220\text{ V}$ rms AC source has $R = 40\ \Omega$, $X_L = 100\ \Omega$, and $X_C = 70\ \Omega$. Find (a) the impedance, (b) the power factor, and (c) the average power dissipated.
**Solution:**
- Step 1: $Z = \sqrt{R^{2} + (X_L - X_C)^{2}} = \sqrt{40^{2} + 30^{2}} = 50\ \Omega$.
- Step 2: Power factor $\cos\phi = \frac{R}{Z} = \frac{40}{50} = 0.8$ (lagging, since $X_L > X_C$).
- Step 3: Average power:
$$P_{\text{avg}} = \frac{V_{\text{rms}}^{2}}{Z}\cos\phi = \frac{220^{2}}{50} \times 0.8 = 968 \times 0.8 = 774.4\text{ W}$$

---

### "Try These" Questions (Topic 14.3)
1. **[AMUEEE 2022]** The potential differences across the resistance, capacitance, and inductance are $80\text{ V}, 40\text{ V},$ and $100\text{ V}$ respectively in a series LCR circuit. The power factor of this circuit is:
   a) $0.4$
   b) $0.5$
   c) $0.8$
   d) $1.0$

2. **[AMUEEE 2024]** In an LC oscillator, if values of inductance and capacitance become twice and eight times respectively, then the resonant frequency of the oscillator becomes $x$ times its initial resonant frequency $\omega_0$. The value of $x$ is:
   a) $\frac{1}{4}$
   b) $16$
   c) $\frac{1}{16}$
   d) $4$

3. **[AMUEEE 2025]** In an AC circuit, voltage and current are given by $V = 100\sin(100t)\text{ V}$ and $I = 100\sin\left(100t + \frac{\pi}{3}\right)\text{ mA}$ respectively. The average power dissipated in one cycle is:
   a) $10\text{ W}$
   b) $2.5\text{ W}$
   c) $25\text{ W}$
   d) $5\text{ W}$

4. **[AMUEEE 2025]** When the frequency of the AC voltage applied to a series LCR circuit is gradually increased from a low value below resonance frequency, the impedance of the circuit will:
   a) Monotonically increase
   b) First increase and then decrease
   c) First decrease and then increase
   d) Monotonically decrease

5. **[Practice Question]** The power factor of a series LCR circuit at resonance is:
   a) $0$
   b) $0.5$
   c) $1$
   d) $\infty$

6. **[Practice Question]** Wattless current flows in an AC circuit containing:
   a) Pure resistance only
   b) Pure inductance or pure capacitance
   c) Resistance and inductance in series
   d) LCR at resonance

7. **[Practice Question]** The power dissipated in an AC circuit with $V = 300\sin(\omega t + \pi/2)$ and $I = 5\sin(\omega t)$ is:
   a) Zero
   b) $300\text{ W}$
   c) $750\text{ W}$
   d) $1500\text{ W}$

8. **[AMUEEE Pattern Practice]** In a series LCR circuit at resonance, if the resistance $R$ is doubled while $L$ and $C$ remain fixed, the resonant frequency $f_0$ and the $Q$-factor become:
   a) $f_0$ unchanged, $Q$ halved
   b) $f_0$ halved, $Q$ unchanged
   c) $f_0$ doubled, $Q$ doubled
   d) Both remain unchanged

9. **[Practice Question]** The bandwidth $\Delta\omega$ of a series LCR resonant circuit of resistance $R$ and inductance $L$ is:
   a) $\frac{R}{L}$
   b) $\frac{R}{2L}$
   c) $\frac{2R}{L}$
   d) $\frac{L}{R}$

10. **[Practice Question]** In a series LCR circuit with $L = 2\text{ H}$, $C = 32\ \mu\text{F}$, and $R = 10\ \Omega$, the quality factor $Q$ is:
   a) $10$
   b) $25$
   c) $50$
   d) $100$

11. **[Practice Question]** In an LC oscillator, energy oscillates between the capacitor and the inductor. When the charge on the capacitor is half of its maximum value ($q = q_0/2$), the fraction of total energy stored in the **inductor** is:
   a) $25\%$
   b) $50\%$
   c) $75\%$
   d) $100\%$

12. **[Practice Question]** At half-power frequencies in a series LCR circuit, the current magnitude falls to what fraction of the resonant current $I_0$, and what is the phase difference $\phi$?
   a) $\frac{I_0}{2},\ 60^{\circ}$
   b) $\frac{I_0}{\sqrt{2}},\ 45^{\circ}$
   c) $\frac{I_0}{\sqrt{2}},\ 90^{\circ}$
   d) $\frac{I_0}{2},\ 45^{\circ}$

13. **[Practice Question]** An AC source gives $V_{\text{rms}} = 100\text{ V}$ and drives $I_{\text{rms}} = 2\text{ A}$ at a phase lag of $60^{\circ}$. The **wattless component** of the rms current is:
   a) $1\text{ A}$
   b) $\sqrt{3}\text{ A}$
   c) $2\text{ A}$
   d) Zero

14. **[Practice Question]** If $X_L = 10\ \Omega$, $X_C = 10\ \Omega$, and $R = 20\ \Omega$ in a series LCR circuit across $200\text{ V}$ rms, the voltage across the **inductor** alone at resonance is:
   a) $50\text{ V}$
   b) $100\text{ V}$
   c) $200\text{ V}$
   d) Zero

15. **[Practice Question]** For frequencies strictly **above** resonance ($f > f_0$), a series LCR circuit behaves as:
   a) Purely resistive
   b) Capacitive (current leads voltage)
   c) Inductive (voltage leads current)
   d) Open circuit

#### Answer Key (Topic 14.3)
1. c
2. a
3. b
4. c
5. c
6. b
7. a
8. a
9. a
10. b
11. c
12. b
13. b
14. b
15. c

#### Step-by-Step Solutions (Topic 14.3)
1. **c:** $V = \sqrt{80^{2} + (100 - 40)^{2}} = \sqrt{6400 + 3600} = 100\text{ V}$. Power factor $\cos\phi = \frac{V_R}{V} = \frac{80}{100} = 0.8$.
2. **a:** $\omega_0' = \frac{1}{\sqrt{(2L)(8C)}} = \frac{1}{\sqrt{16 LC}} = \frac{1}{4}\omega_0 \implies x = \frac{1}{4}$.
3. **b:** $I_0 = 100\text{ mA} = 0.1\text{ A}$. $P_{\text{avg}} = \frac{V_0 I_0}{2}\cos\left(\frac{\pi}{3}\right) = \frac{100 \times 0.1}{2} \times \frac{1}{2} = 2.5\text{ W}$.
4. **c:** Impedance reaches its minimum $R$ at resonance, so as $f$ increases from below $f_0$, $Z$ **first decreases and then increases**.
5. **c:** At resonance, $\phi = 0^{\circ} \implies \cos\phi = 1$.
6. **b:** Pure $L$ or pure $C$ has $\phi = 90^{\circ} \implies P = 0$ (wattless current).
7. **a:** Phase difference $\phi = \pi/2 \implies \cos(\pi/2) = 0 \implies P = 0$.
8. **a:** $f_0 = \frac{1}{2\pi\sqrt{LC}}$ is independent of $R$. However $Q = \frac{1}{R}\sqrt{\frac{L}{C}} \propto \frac{1}{R}$, so doubling $R$ halves $Q$.
9. **a:** The full bandwidth between the two half-power frequencies ($\omega_1, \omega_2$) is $\Delta\omega = \omega_2 - \omega_1 = \frac{R}{L}$, and $Q = \frac{\omega_0}{\Delta\omega}$.
10. **b:** $Q = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{1}{10}\sqrt{\frac{2}{32 \times 10^{-6}}} = \frac{1}{10}\sqrt{\frac{10^{6}}{16}} = \frac{1}{10} \times \frac{1000}{4} = 25$.
11. **c:** Electric energy $U_E = \frac{q^{2}}{2C} = \frac{1}{4}U_{\text{total}} = 25\%$. By conservation, magnetic energy in inductor $U_B = 100\% - 25\% = 75\%$.
12. **b:** At half-power points, $P = \frac{P_0}{2} \implies I = \frac{I_0}{\sqrt{2}}$, which occurs when $|X_L - X_C| = R \implies \tan\phi = \pm 1 \implies |\phi| = 45^{\circ}$.
13. **b:** Wattless (reactive) component $= I_{\text{rms}}\sin\phi = 2\sin 60^{\circ} = 2 \times \frac{\sqrt{3}}{2} = \sqrt{3}\text{ A}$.
14. **b:** At resonance $Z = R = 20\ \Omega$, so $I = \frac{200}{20} = 10\text{ A}$. Hence $V_L = I X_L = 10 \times 10 = 100\text{ V}$ (cancelled by $V_C = 100\text{ V}$).
15. **c:** For $f > f_0$, $X_L > X_C$, so the net reactance is inductive and voltage leads current.

---

## Topic 14.4: AC Generator and Transformer

### Full Detailed Explanation

#### Everyday Intuition
Electricity is generated at massive power plants hundreds of kilometres away using **AC Generators** (which spin giant coils inside magnetic fields to convert mechanical rotation into AC electricity). To send that power across long cables without losing it as heat, we step the voltage up to $400,000\text{ V}$, and then near your neighbourhood we step it back down to $220\text{ V}$ using a **Transformer**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Ideal Transformer (V_s/V_p = N_s/N_p = I_p/I_s) &amp;amp; AC Generator" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u14t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u14t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u14t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u14t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u14t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="207" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Ideal Transformer (V_s/V_p = N_s/N_p = I_p/I_s) &amp;amp; AC Generator</text>
  <!-- Transformer iron core -->
  <rect x="195" y="60" width="160" height="110" rx="8" fill="none" stroke="currentColor" stroke-width="12" stroke-opacity="0.28"/>
  <rect x="195" y="60" width="160" height="110" rx="8" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <!-- Primary coil -->
  <path d="M 180 78 C 215 78, 215 92, 180 92 C 215 92, 215 106, 180 106 C 215 106, 215 120, 180 120 C 215 120, 215 134, 180 134" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <text x="155" y="110" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="end" fill="#2563EB">V_p, N_p</text>
  <text x="155" y="128" font-family="system-ui,sans-serif" font-size="10" text-anchor="end" fill="#64748B">Primary</text>
  <!-- Secondary coil -->
  <path d="M 370 72 C 335 72, 335 84, 370 84 C 335 84, 335 96, 370 96 C 335 96, 335 108, 370 108 C 335 108, 335 120, 370 120 C 335 120, 335 132, 370 132 C 335 132, 335 144, 370 144" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <text x="392" y="110" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">V_s, N_s</text>
  <text x="392" y="128" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">Secondary</text>
  <text x="275" y="118" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#B8860B">Φ(t) core</text>
  <text x="320" y="192" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Step-up: N_s &gt; N_p (V_s &gt; V_p, I_s &lt; I_p)   |   AC Gen: e = NBAω sin(ωt)</text>
  <text x="320" y="208" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Works on AC ONLY (Faraday mutual induction) · Efficiency η = (V_s I_s)/(V_p I_p)</text>
</svg>

1. **AC Generator (Dynamo):**
   - Converts **mechanical energy into alternating electrical energy** using Faraday's law.
   - A coil of $N$ turns and area $A$ rotating at angular speed $\omega$ in a uniform magnetic field $B$ induces:
$$\varepsilon = N B A \omega \sin(\omega t) = \varepsilon_0 \sin(\omega t)$$
     where peak emf $\varepsilon_0 = N B A \omega$.
2. **Transformer:**
   - Works on the principle of **Mutual Induction** and operates **ONLY on AC** (NEVER on DC, because steady DC gives zero $\frac{d\phi}{dt} \implies V_{\text{secondary}} = 0$!).
   - **Turns Ratio Equation (Ideal Transformer):**
$$\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s}$$
   - **Step-up Transformer:** $N_s > N_p \implies V_s > V_p$ and $I_s < I_p$ (steps UP voltage, steps DOWN current).
   - **Step-down Transformer:** $N_s < N_p \implies V_s < V_p$ and $I_s > I_p$.
   - **Efficiency ($\eta$):**
$$\eta = \frac{P_{\text{out}}}{P_{\text{in}}} = \frac{V_s I_s}{V_p I_p}$$
     (For an ideal transformer, $\eta = 100\% \implies V_s I_s = V_p I_p$.)
   - **Energy Losses in Real Transformers:** Flux leakage, copper loss ($I^{2}R$ in windings), eddy current loss (reduced by **laminated core**), and hysteresis loss (reduced by **soft iron core**).

#### Formulas, Symbols & SI Units
- AC generator peak emf: $\varepsilon_0 = N B A \omega$
- Transformer equation: $\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s}$
- Transformer efficiency: $\eta = \frac{V_s I_s}{V_p I_p}$
- $N_p, N_s$: Number of turns in primary and secondary coils (dimensionless).
- $V_p, V_s$: Primary and secondary voltages, SI unit is volt ($\text{V}$).

#### Common Mistakes & Traps
- **Trap 1 (CLASSIC AMUEEE TRAP!):** Applying $\frac{V_s}{V_p} = \frac{N_s}{N_p}$ when the primary is connected to a **DC battery**! **Correction:** A transformer does **NOT** work on DC! If a $6\text{ V}$ battery is connected to the primary, the secondary voltage is **ZERO**!
- **Trap 2:** Forgetting that stepping UP voltage steps **DOWN** current (power cannot be created!).

#### AMUEEE Speed Shortcuts
- **Real Transformer Power Formula:** $P_{\text{out}} = \eta P_{\text{in}}$, so $V_s = \frac{\eta P_{\text{in}}}{I_s}$ and $I_p = \frac{P_{\text{in}}}{V_p}$ directly!

---

### Solved Examples (Topic 14.4)

#### Example 1 (Basic Foundation)
**Question:** A step-down transformer has $1000$ turns in the primary and $100$ turns in the secondary. If the primary is connected to $220\text{ V}$ AC, find the secondary voltage.
**Solution:**
- Step 1: $V_s = V_p \frac{N_s}{N_p} = 220 \times \frac{100}{1000} = 22\text{ V}$.

#### Example 2 (Application)
**Question:** An ideal transformer steps up $200\text{ V}$ AC to $2000\text{ V}$ AC. If the secondary current is $2\text{ A}$, find the primary current.
**Solution:**
- Step 1: $V_p I_p = V_s I_s \implies 200 I_p = 2000 \times 2 \implies I_p = 20\text{ A}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** A generator coil of $100$ turns and area $0.05\text{ m}^{2}$ rotates at $60\text{ rad/s}$ in a uniform magnetic field of $0.2\text{ T}$. Find the peak induced emf.
**Solution:**
- Step 1: $\varepsilon_0 = N B A \omega = 100 \times 0.2 \times 0.05 \times 60 = 60\text{ V}$.

#### Example 4 (Application)
**Question:** A power station transmits $44\text{ kW}$ of electric power through transmission lines of total resistance $2\ \Omega$. Compare the power loss when transmitted at $220\text{ V}$ versus when stepped up to $22000\text{ V}$.
**Solution:**
- Step 1: At $220\text{ V}$: $I_1 = \frac{44000}{220} = 200\text{ A}$, so $P_{\text{loss},1} = I_1^{2}R = 200^{2} \times 2 = 80000\text{ W} = 80\text{ kW}$ (impossible!).
- Step 2: At $22000\text{ V}$: $I_2 = \frac{44000}{22000} = 2\text{ A}$, so $P_{\text{loss},2} = I_2^{2}R = 2^{2} \times 2 = 8\text{ W}$.
- Step 3: Increasing voltage by $100\times$ cuts line losses by $100^{2} = 10000\times$!

#### Example 5 (AMUEEE Entrance Level)
**Question:** An AC generator has a coil of $200$ turns and area $0.04\text{ m}^{2}$ rotating at $50\text{ Hz}$ in a uniform magnetic field of $0.05\text{ T}$. If the coil's total resistance is $10\ \Omega$, find the peak emf and the rms current supplied to an external load of $30\ \Omega$.
**Solution:**
- Step 1: Angular velocity $\omega = 2\pi f = 100\pi\text{ rad/s}$.
- Step 2: Peak emf:
$$\varepsilon_0 = NBA\omega = (200)(0.05)(0.04)(100\pi) = 40\pi\text{ V} \approx 125.7\text{ V}$$
- Step 3: Total resistance $R_{\text{tot}} = 10 + 30 = 40\ \Omega$, so peak current $I_0 = \frac{40\pi}{40} = \pi\text{ A}$.
- Step 4: RMS current $I_{\text{rms}} = \frac{I_0}{\sqrt{2}} = \frac{\pi}{\sqrt{2}}\text{ A} \approx 2.22\text{ A}$.

---

### "Try These" Questions (Topic 14.4)
1. **[AMUEEE 2019]** An ideal transformer has $500$ and $5000$ turns in primary and secondary windings respectively. If the primary is connected to a $6\text{ V}$ battery, then the secondary voltage is:
   a) Zero
   b) $60\text{ V}$
   c) $0.6\text{ V}$
   d) $6.0\text{ V}$

2. **[AMUEEE 2020]** A transformer having efficiency of $90\%$ is working on $200\text{ V}$ and $3\text{ kW}$ power supply. If the current in the secondary coil is $6\text{ A}$, the voltage across the secondary coil and the current in the primary coil respectively are:
   a) $300\text{ V}, 15\text{ A}$
   b) $450\text{ V}, 15\text{ A}$
   c) $450\text{ V}, 13.5\text{ A}$
   d) $600\text{ V}, 15\text{ A}$

3. **[Practice Question]** A transformer works on the principle of:
   a) Self induction
   b) Mutual induction
   c) Electrostatic induction
   d) Peltier effect

4. **[Practice Question]** In a step-up transformer, which of the following quantities increases in the secondary coil?
   a) Current
   b) Power
   c) Frequency
   d) Voltage

5. **[Practice Question]** The core of a transformer is made of soft iron to minimize:
   a) Copper loss
   b) Hysteresis loss
   c) Flux leakage
   d) Resistance

6. **[Practice Question]** An AC generator converts:
   a) Electrical energy into mechanical energy
   b) Mechanical energy into electrical energy
   c) Chemical energy into electrical energy
   d) Heat energy into electrical energy

7. **[Practice Question]** A transformer changes $220\text{ V}$ AC at $50\text{ Hz}$ to $110\text{ V}$ AC. The frequency of the output voltage is:
   a) $25\text{ Hz}$
   b) $50\text{ Hz}$
   c) $100\text{ Hz}$
   d) $0\text{ Hz}$

8. **[AMUEEE Pattern Practice]** A transformer with efficiency $80\%$ draws $4\text{ kW}$ from a $100\text{ V}$ AC primary supply. If the secondary voltage is $240\text{ V}$, the current in the secondary coil is approximately:
   a) $13.3\text{ A}$
   b) $16.7\text{ A}$
   c) $40.0\text{ A}$
   d) $10.0\text{ A}$

9. **[AMUEEE Pattern Practice]** The turns ratio $\frac{N_s}{N_p}$ of an ideal transformer is $10$. If a $22\ \Omega$ resistor is connected across the secondary coil, the effective resistance seen by the primary AC source is:
   a) $220\ \Omega$
   b) $2.2\ \Omega$
   c) $0.22\ \Omega$
   d) $2200\ \Omega$

10. **[AMUEEE Pattern Practice]** In an AC generator, the induced emf $\varepsilon = NBA\omega\sin(\omega t)$ reaches its **maximum** value when the plane of the coil is:
   a) Perpendicular to the magnetic field
   b) Parallel to the magnetic field
   c) At $45^{\circ}$ to the magnetic field
   d) At $30^{\circ}$ to the magnetic field

11. **[Practice Question]** Why is electric power transmitted over long distances at very high voltage and low current?
   a) To increase transformer efficiency
   b) To reduce $I^{2}R$ Joule heating losses in cables
   c) To decrease the speed of AC signals
   d) To eliminate capacitive coupling

12. **[Practice Question]** Hysteresis loss in a transformer core is minimised by choosing a core material with:
   a) High coercivity and wide $B$-$H$ loop
   b) Low coercivity and narrow $B$-$H$ loop
   c) Zero permeability
   d) High electrical conductivity

13. **[Practice Question]** Copper loss in a transformer refers to:
   a) Eddy currents in the iron core
   b) Magnetic flux leakage between coils
   c) $I^{2}R$ heating in the copper primary and secondary windings
   d) Mechanical humming vibrations

14. **[Practice Question]** In a step-up transformer with ideal $100\%$ efficiency, if voltage increases by a factor of $5$, the secondary current:
   a) Increases by a factor of $5$
   b) Decreases by a factor of $5$
   c) Increases by a factor of $25$
   d) Remains unchanged

15. **[Practice Question]** The slip rings in an AC generator are used to:
   a) Convert AC to DC in the external circuit
   b) Maintain continuous electrical contact with the rotating coil without reversing polarity
   c) Step up the generated voltage
   d) Reduce eddy currents

#### Answer Key (Topic 14.4)
1. a
2. b
3. b
4. d
5. b
6. b
7. b
8. a
9. c
10. b
11. b
12. b
13. c
14. b
15. b

#### Step-by-Step Solutions (Topic 14.4)
1. **a:** A $6\text{ V}$ battery is a DC source. Transformers do not work on DC, so secondary voltage is **zero**.
2. **b:** $P_{\text{out}} = 0.90 \times 3000 = 2700\text{ W}$. $V_s = \frac{2700}{6} = 450\text{ V}$. $I_p = \frac{P_{\text{in}}}{V_p} = \frac{3000}{200} = 15\text{ A}$.
3. **b:** Transformers operate on mutual induction between primary and secondary coils.
4. **d:** A step-up transformer increases voltage (and decreases current), while frequency stays constant.
5. **b:** Soft iron has a very narrow hysteresis loop, minimizing hysteresis energy loss.
6. **b:** AC generators convert mechanical rotation into electrical energy.
7. **b:** A transformer never changes the AC frequency, so it remains $50\text{ Hz}$.
8. **a:** Output power $P_s = \eta P_p = 0.80 \times 4000 = 3200\text{ W}$. Thus $I_s = \frac{P_s}{V_s} = \frac{3200}{240} = 13.33\text{ A}$.
9. **c:** Reflected resistance $R_{\text{in}} = \left(\frac{N_p}{N_s}\right)^{2}R_L = \left(\frac{1}{10}\right)^{2}(22) = 0.22\ \Omega$.
10. **b:** When the plane of the coil is parallel to $\vec{B}$, the normal makes $\theta = 90^{\circ}$ with $\vec{B}$, so flux $\Phi = 0$ and rate of change $|\frac{d\Phi}{dt}|$ (hence emf) is maximum.
11. **b:** Since power loss in transmission wires is $P_{\text{loss}} = I^{2}R$, stepping up $V$ reduces $I$ and slashes heating loss dramatically.
12. **b:** Soft iron (and silicon steel) has a narrow $B$-$H$ hysteresis loop, keeping energy lost per AC cycle very small.
13. **c:** Copper loss is the resistive $I^{2}R$ heat generated in the finite-resistance copper windings.
14. **b:** For an ideal transformer, $V_p I_p = V_s I_s$, so increasing $V$ by $5\times$ reduces $I$ by $5\times$.
15. **b:** Slip rings rotate with the coil ends and slide against stationary brushes so the external circuit receives the alternating emf directly.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** The self-inductance of the motor of an electric fan is $10\text{ H}$. In order to impart maximum power at $50\text{ Hz}$, it should be connected to a capacitance of:
   a) $1\ \mu\text{F}$
   b) $2\ \mu\text{F}$
   c) $3\ \mu\text{F}$
   d) $8\ \mu\text{F}$

2. **[AMUEEE 2016]** A solenoid of inductance $50\text{ mH}$ and resistance $10\ \Omega$ is connected to a battery of $6\text{ V}$. The time elapsed before the current acquires half of its steady state value is:
   a) $2\text{ ms}$
   b) $3.5\text{ ms}$
   c) $5\text{ ms}$
   d) $5.5\text{ ms}$

3. **[AMUEEE 2016]** In a series LCR circuit, the voltages across resistance, capacitance, and inductance are $20\text{ V}$ each. If the capacitance is short-circuited, the voltage across the inductance will be:
   a) $\frac{20}{\sqrt{2}}\text{ V}$
   b) $20\text{ V}$
   c) $20\sqrt{2}\text{ V}$
   d) $40\text{ V}$

4. **[AMUEEE 2017]** At $600\text{ Hz}$, an inductor and capacitor have equal reactances. The ratio of the capacitive reactance to the inductive reactance at $60\text{ Hz}$ will be:
   a) $100 : 1$
   b) $200 : 1$
   c) $300 : 1$
   d) $400 : 1$

5. **[AMUEEE 2017]** In a series LCR circuit with an alternating voltage source of frequency $f$, the current leads the voltage by $45^{\circ}$. The value of $C$ is:
   a) $\frac{1}{\pi f(2\pi f L - R)}$
   b) $\frac{1}{2\pi f(2\pi f L - R)}$
   c) $\frac{1}{\pi f(2\pi f L + R)}$
   d) $\frac{1}{2\pi f(2\pi f L + R)}$

6. **[AMUEEE 2018]** Two different coils have self-inductances $L_1 = 9\text{ mH}$ and $L_2 = 3\text{ mH}$. At a certain instant, the current in the two coils is increasing at the same rate and the power supplied to the coils is also the same. The ratio of the energy stored in the two coils ($U_1 / U_2$) at that instant is:
   a) $1/3$
   b) $1$
   c) $3$
   d) $27$

7. **[AMUEEE 2020]** A $200\text{ km}$ long telegraph wire has a capacitance of $0.014\ \mu\text{F/km}$. If it carries an alternating current of $50 \times 10^{3}\text{ Hz}$, what should be the value of an inductance required to be connected in series so that impedance is minimum?
   a) $0.48 \times 10^{-2}\text{ mH}$
   b) $0.36 \times 10^{-2}\text{ mH}$
   c) $0.52 \times 10^{-2}\text{ mH}$
   d) $0.49 \times 10^{-2}\text{ mH}$

8. **[AMUEEE 2020]** A series circuit connected across a $200\text{ V}, 60\text{ Hz}$ line consists of a capacitor of $X_C = 30\ \Omega$, a resistor $R_1 = 44\ \Omega$, a coil of $X_L = 90\ \Omega$, and another resistor $R_2 = 36\ \Omega$. The power dissipated in the circuit is:
   a) $320\text{ W}$
   b) $176\text{ W}$
   c) $144\text{ W}$
   d) $0\text{ W}$

9. **[AMUEEE 2021]** A coil with resistance of $0.01\ \Omega$ and self-inductance of $0.5\text{ mH}$ is connected across a $12\text{ V}$ battery of negligible internal resistance. The time taken for the current to reach $90\%$ of its steady value after the switch is closed is:
   a) $1.150\text{ s}$
   b) $0.115\text{ s}$
   c) $11.500\text{ s}$
   d) $1.500\text{ ms}$

10. **[AMUEEE 2021]** In a series LC circuit, $X_L = 48\ \Omega$ and $X_C = 8\ \Omega$. The emf of the source is $V = 10\sin(100\pi t)\text{ V}$. The variation of current with time $t$ in the circuit can be expressed as:
    a) $\frac{1}{4}\sin(100\pi t - \pi/2)$
    b) $\frac{1}{4}\sin(100\pi t + \pi/2)$
    c) $\frac{1}{4}\sin(100\pi t)$
    d) $\frac{1}{4}\cos(100\pi t + \pi)$

11. **[AMUEEE 2022]** A circuit when connected to an AC source of $12\text{ V}$ gives a current of $0.2\text{ A}$. The same circuit when connected to a DC source of $12\text{ V}$ gives a current of $0.4\text{ A}$. The circuit is:
    a) Series LR
    b) Series RC
    c) Series LC
    d) Series LCR

12. **[AMUEEE 2023]** A branch of a bigger circuit has a $1\ \Omega$ resistor, a $15\text{ V}$ battery, and a $5\text{ mH}$ inductor in series. If at an instant the current $i = 5\text{ A}$ is decreasing at the rate of $10^{3}\text{ A/s}$, the magnitudes of voltages across the resistance ($V_R$) and inductance ($V_L$) will be:
    a) $V_R = 15\text{ V}, V_L = 15\text{ V}$
    b) $V_R = 7.5\text{ V}, V_L = 7.5\text{ V}$
    c) $V_R = 5\text{ V}, V_L = 5\text{ V}$
    d) $V_R = 0\text{ V}, V_L = 0\text{ V}$

13. **[AMUEEE 2024]** Three identical resistors with $R = 12\ \Omega$ and two identical inductors with $L = 5\text{ mH}$ are connected in three parallel branches (Branch 1: $L + R$, Branch 2: $R$, Branch 3: $R + L$) across an ideal $12\text{ V}$ battery. What is the current through the battery long after the switch has been closed?
    a) $1\text{ A}$
    b) $2\text{ A}$
    c) $3\text{ A}$
    d) $4\text{ A}$

14. **[AMUEEE 2024]** In a series LR circuit, $X_L = R$ and power factor of the circuit is $P_1$. When a capacitor with capacitance $C$ such that $X_L = X_C$ is put in series, the power factor becomes $P_2$. The ratio $P_1 / P_2$ is:
    a) $\frac{1}{2}$
    b) $\frac{1}{\sqrt{2}}$
    c) $\frac{\sqrt{3}}{\sqrt{2}}$
    d) $2 : 1$

15. **[AMUEEE 2026]** A periodic alternating current is given by $i(t) = 5\sin(100t) + 12\sin(300t)\text{ A}$. The root-mean-square (rms) value of this current is:
    a) $\frac{13}{\sqrt{2}}\text{ A}$
    b) $\frac{12}{\sqrt{2}}\text{ A}$
    c) $\frac{17}{\sqrt{2}}\text{ A}$
    d) $\frac{30}{\sqrt{2}}\text{ A}$

16. **[Practice Question]** The average value of a sinusoidal AC current $I = I_0\sin(\omega t)$ over one complete cycle is:
    a) $I_0 / \sqrt{2}$
    b) $2I_0 / \pi$
    c) Zero
    d) $I_0 / 2$

17. **[Practice Question]** Two inductors of inductances $L_1$ and $L_2$ are connected in series (far apart, no mutual inductance). Their equivalent inductance is:
    a) $L_1 + L_2$
    b) $\frac{L_1 L_2}{L_1 + L_2}$
    c) $\sqrt{L_1 L_2}$
    d) $L_1 - L_2$

18. **[Practice Question]** The inductance of an air-core solenoid of length $l$, cross-sectional area $A$, and $N$ turns is given by:
    a) $\frac{\mu_0 N A}{l}$
    b) $\frac{\mu_0 N^{2} A}{l}$
    c) $\frac{\mu_0 N^{2} l}{A}$
    d) $\frac{\mu_0 A}{N^{2} l}$

19. **[Practice Question]** The quality factor ($Q$-factor) of a series LCR resonant circuit is given by:
    a) $\frac{1}{R}\sqrt{\frac{L}{C}}$
    b) $R\sqrt{\frac{L}{C}}$
    c) $\frac{1}{R}\sqrt{\frac{C}{L}}$
    d) $\sqrt{LC}$

20. **[Practice Question]** A choke coil is used to control current in an AC circuit because it has:
    a) High resistance and low inductance
    b) High inductance and very low resistance
    c) High capacitance and low resistance
    d) Zero inductance

21. **[Practice Question]** If the number of turns in a solenoid is doubled while keeping its length and area constant, its self-inductance $L$ becomes:
    a) Double
    b) Half
    c) Four times
    d) Unchanged

22. **[Practice Question]** A metallic rod of length $2\text{ m}$ moves at $5\text{ m/s}$ perpendicular to a uniform magnetic field of $0.4\text{ T}$. The motional emf induced across its ends is:
    a) $2\text{ V}$
    b) $4\text{ V}$
    c) $8\text{ V}$
    d) $0.4\text{ V}$

23. **[Practice Question]** The dimensional formula of mutual inductance $M$ is:
    a) $[M L^{2} T^{-2} A^{-2}]$
    b) $[M L^{2} T^{-3} A^{-2}]$
    c) $[M L T^{-2} A^{-1}]$
    d) $[M L^{2} T^{-2} A^{-1}]$

24. **[Practice Question]** In a step-down transformer, the secondary coil has:
    a) More turns of thin wire
    b) Fewer turns of thick wire
    c) More turns of thick wire
    d) Fewer turns of thin wire

25. **[Practice Question]** When an iron core is inserted inside a current-carrying solenoid, its self-inductance:
    a) Decreases
    b) Increases greatly
    c) Remains unchanged
    d) Becomes zero

26. **[AMUEEE 2022]** The current ($I$) in an inductance is varying with time according to the plot shown in the figure (rising linearly from $0$ to a peak at $t = T/2$ and falling linearly back to $0$ at $t = T$). Which one of the following is the correct variation of voltage with time in the coil?
    a) Graph (a): drops linearly from positive to negative then back to zero
    b) Graph (b): triangular positive pulse matching $I(t)$
    c) Graph (c): smooth sinusoidal full wave
    d) Graph (d): constant $+V$ from $0$ to $T/2$ and constant $-V$ from $T/2$ to $T$

<svg viewBox="0 0 600 220" width="100%" style="max-width:650px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2022 Q91: Triangular current I(t) in inductor and voltage options" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-u14-22q91" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="592" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="300" y="23" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2022: Current I(t) in Inductor &amp;amp; Voltage V(t) Options</text>
  <!-- Given I-t triangle -->
  <text x="115" y="45" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Given I(t)</text>
  <line x1="40" y1="158" x2="205" y2="158" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr-u14-22q91)"/>
  <line x1="40" y1="158" x2="40" y2="58" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr-u14-22q91)"/>
  <polyline points="40,158 115,74 190,158" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <line x1="115" y1="74" x2="115" y2="158" stroke="#94A3B8" stroke-dasharray="3,3"/>
  <text x="29" y="66" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">I</text>
  <text x="115" y="173" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">T/2</text>
  <text x="190" y="173" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">T</text>
  <text x="211" y="161" font-family="system-ui,sans-serif" font-size="10" fill="currentColor">t</text>
  <!-- Option (a): inverted V below axis -->
  <text x="255" y="54" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">(a)</text>
  <line x1="270" y1="88" x2="385" y2="88" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr-u14-22q91)"/>
  <line x1="270" y1="118" x2="270" y2="48" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr-u14-22q91)"/>
  <polyline points="270,58 320,108 370,88" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="320" y="121" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">T/2</text>
  <text x="370" y="100" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">T</text>
  <!-- Option (b): triangle above axis -->
  <text x="425" y="54" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">(b)</text>
  <line x1="440" y1="102" x2="555" y2="102" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr-u14-22q91)"/>
  <line x1="440" y1="115" x2="440" y2="48" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr-u14-22q91)"/>
  <polyline points="440,102 490,56 540,102" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="490" y="116" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">T/2</text>
  <text x="540" y="116" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">T</text>
  <!-- Option (c): curved hump + negative curve -->
  <text x="255" y="146" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">(c)</text>
  <line x1="270" y1="176" x2="385" y2="176" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr-u14-22q91)"/>
  <line x1="270" y1="205" x2="270" y2="136" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr-u14-22q91)"/>
  <path d="M 270 176 Q 295 142 320 176 Q 345 208 370 176" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="320" y="168" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">T/2</text>
  <text x="370" y="168" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">T</text>
  <!-- Option (d): bipolar square wave (+V on 0..T/2, -V on T/2..T) -->
  <text x="425" y="146" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">(d)</text>
  <line x1="440" y1="176" x2="555" y2="176" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr-u14-22q91)"/>
  <line x1="440" y1="205" x2="440" y2="136" stroke="currentColor" stroke-width="1.2" marker-end="url(#arr-u14-22q91)"/>
  <polyline points="440,148 490,148 490,200 540,200 540,176" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="478" y="191" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">T/2</text>
  <text x="540" y="168" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">T</text>
</svg>

27. **[AMUEEE Pattern Practice]** A coil of area $0.1\text{ m}^{2}$ and $100$ turns sits in a magnetic field that increases uniformly from $0$ to $0.5\text{ T}$ in $0.2\text{ s}$ perpendicular to the plane. The induced emf is:
    a) $5\text{ V}$
    b) $15\text{ V}$
    c) $25\text{ V}$
    d) $50\text{ V}$

28. **[AMUEEE Pattern Practice]** Two coils of self-inductances $L_1$ and $L_2$ are connected in **parallel** far apart (zero mutual inductance). Their equivalent inductance is:
    a) $L_1 + L_2$
    b) $\frac{L_1 L_2}{L_1 + L_2}$
    c) $\sqrt{L_1 L_2}$
    d) $\frac{L_1 + L_2}{2}$

29. **[AMUEEE Pattern Practice]** A pure inductor of self-inductance $0.2\text{ H}$ is connected to a $220\text{ V}, 50\text{ Hz}$ AC supply. The average power consumed by the inductor over a complete cycle is:
    a) $770\text{ W}$
    b) $220\text{ W}$
    c) $110\text{ W}$
    d) Zero

30. **[AMUEEE Pattern Practice]** A copper disc of radius $R$ rotates with angular speed $\omega$ in a uniform magnetic field $B$ perpendicular to its plane. The emf induced between the centre and the rim of the disc is:
    a) $B\omega R^{2}$
    b) $\frac{1}{2}B\omega R^{2}$
    c) $\frac{1}{4}B\omega R^{2}$
    d) Zero

31. **[Practice Question]** In an LR circuit connected to a DC battery of emf $E$, the time constant $\tau$ is defined as the time taken for the current to grow to approximately:
    a) $37\%$ of its steady-state value
    b) $50\%$ of its steady-state value
    c) $63.2\%$ of its steady-state value
    d) $90\%$ of its steady-state value

32. **[Practice Question]** A bar magnet is pushed rapidly into a closed conducting coil. If the coil is replaced by a coil of the same shape having **twice the resistance**, the induced emf and induced current will be:
    a) Emf same, current halved
    b) Emf halved, current halved
    c) Emf doubled, current same
    d) Both unchanged

33. **[Practice Question]** An aircraft with a wingspan of $40\text{ m}$ flies horizontally at $250\text{ m/s}$ in a region where Earth's vertical magnetic field is $4 \times 10^{-5}\text{ T}$. The potential difference developed across the wingtips is:
    a) $0.2\text{ V}$
    b) $0.4\text{ V}$
    c) $0.8\text{ V}$
    d) $4.0\text{ V}$

34. **[Practice Question]** The dimensional formula of magnetic flux $\Phi$ is:
    a) $[ML^{2}T^{-2}A^{-1}]$
    b) $[MLT^{-2}A^{-1}]$
    c) $[ML^{2}T^{-1}A^{-1}]$
    d) $[ML^{2}T^{-2}A^{-2}]$

35. **[Practice Question]** Which of the following statements about **eddy currents** is FALSE?
    a) They are used in induction furnaces for melting metals
    b) They are used in electromagnetic braking of trains
    c) They are eliminated by making the iron core a single solid block
    d) They are reduced by laminating the iron core with insulated sheets

36. **[Practice Question]** In a series RC circuit connected to an AC source, $R = 12\ \Omega$ and $X_C = 5\ \Omega$. The total impedance $Z$ is:
    a) $17\ \Omega$
    b) $7\ \Omega$
    c) $13\ \Omega$
    d) $60\ \Omega$

37. **[Practice Question]** Two coils of inductances $L_1 = 3\text{ H}$ and $L_2 = 5\text{ H}$ are coupled in **series aiding** with mutual inductance $M = 1\text{ H}$. The net inductance of the pair is:
    a) $6\text{ H}$
    b) $8\text{ H}$
    c) $10\text{ H}$
    d) $12\text{ H}$

38. **[Practice Question]** A $50\text{ Hz}$ AC current takes how much time to go from **zero to its first peak value**?
    a) $0.02\text{ s}$
    b) $0.01\text{ s}$
    c) $0.005\text{ s}$
    d) $0.0025\text{ s}$

39. **[Practice Question]** The power factor $\cos\phi$ of a purely **resistive** AC circuit is:
    a) $0$
    b) $0.5$
    c) $1/\sqrt{2}$
    d) $1$

40. **[Practice Question]** A $100\text{ mH}$ inductor carries a current of $2\text{ A}$. The energy stored in its magnetic field is:
    a) $0.1\text{ J}$
    b) $0.2\text{ J}$
    c) $0.4\text{ J}$
    d) $2.0\text{ J}$

---

### Answer Key (Unit-End Practice Set)
1. a
2. b
3. a
4. a
5. d
6. a
7. b
8. a
9. b
10. a
11. a
12. c
13. c
14. b
15. a
16. c
17. a
18. b
19. a
20. b
21. c
22. b
23. a
24. b
25. b
26. d
27. c
28. b
29. d
30. b
31. c
32. a
33. b
34. a
35. c
36. c
37. c
38. c
39. d
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **a:** Max power at resonance: $C = \frac{1}{4\pi^{2} f^{2} L} = \frac{1}{4 \times 10 \times 2500 \times 10} = \frac{1}{10^{6}}\text{ F} = 1\ \mu\text{F}$.
2. **b:** $t_{1/2} = \frac{L}{R}\ln 2 = \frac{50 \times 10^{-3}}{10} \times 0.693 = 3.465 \times 10^{-3}\text{ s} \approx 3.5\text{ ms}$.
3. **a:** Originally $V_L = V_C = V_R = 20\text{ V} \implies$ source $V = 20\text{ V}$ and $X_L = R$. When $C$ is shorted, $V_R^{2} + V_L^{2} = 20^{2}$ with $V_R = V_L \implies 2V_L^{2} = 400 \implies V_L = \frac{20}{\sqrt{2}}\text{ V}$.
4. **a:** Using the off-resonance shortcut: $\frac{X_C}{X_L} = \left(\frac{f_0}{f}\right)^{2} = \left(\frac{600}{60}\right)^{2} = 100 : 1$.
5. **d:** Current leads by $45^{\circ} \implies \tan 45^{\circ} = \frac{X_C - X_L}{R} = 1 \implies X_C = X_L + R \implies \frac{1}{2\pi f C} = 2\pi f L + R \implies C = \frac{1}{2\pi f(2\pi f L + R)}$.
6. **a:** Power $P = \varepsilon I = L\frac{dI}{dt} I$. Since $P$ and $\frac{dI}{dt}$ are equal, $L_1 I_1 = L_2 I_2 \implies \frac{I_1}{I_2} = \frac{L_2}{L_1}$. Energy ratio $\frac{U_1}{U_2} = \frac{L_1 I_1^{2}}{L_2 I_2^{2}} = \frac{L_2}{L_1} = \frac{3}{9} = \frac{1}{3}$.
7. **b:** Total $C = 200 \times 0.014\ \mu\text{F} = 2.8\ \mu\text{F}$. For minimum impedance (resonance), $L = \frac{1}{4\pi^{2} f^{2} C} = \frac{1}{4\pi^{2}(50 \times 10^{3})^{2}(2.8 \times 10^{-6})} \approx 0.36 \times 10^{-5}\text{ H} = 0.36 \times 10^{-2}\text{ mH}$.
8. **a:** $R = 44 + 36 = 80\ \Omega$, $X_L - X_C = 90 - 30 = 60\ \Omega$. $Z = \sqrt{80^{2} + 60^{2}} = 100\ \Omega$. $I = \frac{200}{100} = 2\text{ A}$. Power $P = I^{2} R = 4 \times 80 = 320\text{ W}$.
9. **b:** Time constant $\tau = \frac{L}{R} = \frac{0.5 \times 10^{-3}}{0.01} = 0.05\text{ s}$. Time for $90\%$ current $= 2.303 \tau = 2.303 \times 0.05 \approx 0.115\text{ s}$.
10. **a:** Net reactance $X = X_L - X_C = 48 - 8 = 40\ \Omega$ (inductive, so current lags by $\pi/2$). Peak current $I_0 = \frac{10}{40} = \frac{1}{4}\text{ A}$. Thus $I = \frac{1}{4}\sin(100\pi t - \pi/2)$.
11. **a:** Since DC current flows ($0.4\text{ A}$), there is NO capacitor in series (capacitor blocks DC). Since AC current is smaller ($0.2\text{ A}$), there is extra AC reactance from an inductor, so it is a **series LR** circuit.
12. **c:** $V_R = i R = 5 \times 1 = 5\text{ V}$. $V_L = L\left|\frac{di}{dt}\right| = (5 \times 10^{-3})(10^{3}) = 5\text{ V}$.
13. **c:** In steady state, ideal inductors act as short circuits (zero resistance). Thus all three parallel branches have $R = 12\ \Omega$ each, giving $R_{\text{eq}} = \frac{12}{3} = 4\ \Omega$. Current $I = \frac{12\text{ V}}{4\ \Omega} = 3\text{ A}$.
14. **b:** For LR with $X_L = R$: $P_1 = \frac{R}{\sqrt{R^{2} + R^{2}}} = \frac{1}{\sqrt{2}}$. At resonance ($X_L = X_C$): $P_2 = 1$. Ratio $P_1 / P_2 = \frac{1}{\sqrt{2}}$.
15. **a:** For orthogonal frequencies ($100t$ and $300t$), $I_{\text{rms}} = \sqrt{\frac{5^{2} + 12^{2}}{2}} = \sqrt{\frac{169}{2}} = \frac{13}{\sqrt{2}}\text{ A}$.
16. **c:** Positive and negative half-cycles cancel completely, so full-cycle average is zero.
17. **a:** Inductors in series (without mutual coupling) add directly: $L_{\text{eq}} = L_1 + L_2$.
18. **b:** Self-inductance of a long air-core solenoid is $L = \frac{\mu_0 N^{2} A}{l}$.
19. **a:** Standard Q-factor formula: $Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$.
20. **b:** A choke coil limits AC current via high inductive reactance $X_L$ while wasting almost zero heat power (very low $R$).
21. **c:** $L = \frac{\mu_0 N^{2} A}{l} \propto N^{2}$. Doubling $N$ makes $L$ **4 times** larger.
22. **b:** $\varepsilon = B l v = 0.4 \times 2 \times 5 = 4\text{ V}$.
23. **a:** From $U = \frac{1}{2}LI^{2}$, $[M] = [L] = \frac{[M L^{2} T^{-2}]}{[A^{2}]} = [M L^{2} T^{-2} A^{-2}]$.
24. **b:** Step-down has fewer secondary turns ($N_s < N_p$) and carries larger current ($I_s > I_p$), requiring **thick wire** to reduce $I^{2}R$ heating.
25. **b:** Ferromagnetic iron has high relative permeability $\mu_r \gg 1$, so $L = \mu_r L_0$ increases greatly.
26. **d:** Voltage across an inductor is $V = L\frac{dI}{dt}$. On $(0, T/2)$, the slope $\frac{dI}{dt}$ is a positive constant, so $V = +V_0$. On $(T/2, T)$, the slope is a negative constant of equal magnitude, so $V = -V_0$. Thus $V(t)$ is the bipolar rectangular pulse shown in **(d)**.
27. **c:** $\varepsilon = N A \frac{\Delta B}{\Delta t} = 100 \times 0.1 \times \frac{0.5}{0.2} = 25\text{ V}$.
28. **b:** Just like parallel resistors, $\frac{1}{L_{\text{eq}}} = \frac{1}{L_1} + \frac{1}{L_2} \implies L_{\text{eq}} = \frac{L_1 L_2}{L_1 + L_2}$.
29. **d:** For a pure inductor, voltage leads current by $\phi = 90^{\circ}$, so $\cos\phi = 0$ and average power $P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}} \cos 90^{\circ} = 0$.
30. **b:** Every radial spoke of length $R$ is in parallel across centre and rim, giving $\varepsilon = \frac{1}{2}B\omega R^{2}$.
31. **c:** At $t = \tau = L/R$, $I = I_0(1 - e^{-1}) \approx 0.632\,I_0$, i.e., $63.2\%$ of steady-state current.
32. **a:** Induced emf $\varepsilon = -N\frac{d\Phi}{dt}$ depends only on the flux change, not on resistance. By Ohm's law, $I = \varepsilon/R$ becomes halved.
33. **b:** $\varepsilon = B_V l v = (4 \times 10^{-5})(40)(250) = 0.4\text{ V}$.
34. **a:** $\Phi = BA$ and $B = \frac{F}{IL}$, so $[\Phi] = \frac{[MLT^{-2}][L^{2}]}{[AL]} = [ML^{2}T^{-2}A^{-1}]$.
35. **c:** A solid iron block **maximises** eddy currents! Laminations break the conducting paths and dramatically cut eddy current losses.
36. **c:** $Z = \sqrt{12^{2} + 5^{2}} = \sqrt{169} = 13\ \Omega$.
37. **c:** Series aiding: $L_{\text{net}} = L_1 + L_2 + 2M = 3 + 5 + 2(1) = 10\text{ H}$.
38. **c:** Time from zero to peak is $T/4 = \frac{1}{4f} = \frac{1}{4 \times 50} = 0.005\text{ s} = 5\text{ ms}$.
39. **d:** Voltage and current are in phase ($\phi = 0^{\circ}$), so $\cos\phi = 1$.
40. **b:** $U = \frac{1}{2}LI^{2} = \frac{1}{2}(0.1)(2)^{2} = 0.2\text{ J}$.
