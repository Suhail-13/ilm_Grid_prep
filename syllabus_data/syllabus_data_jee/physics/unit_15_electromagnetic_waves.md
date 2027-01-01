# Unit 15: Electromagnetic Waves (Sequence 15 of 20 — Official Unit 15)

> **Prerequisite Note:** This unit brings together electrostatics (Unit 11), magnetism (Unit 13), and electromagnetic induction (Unit 14), along with mechanical wave notation from oscillations and waves (Unit 10). All definitions and equations are built cleanly from first principles with zero skipped algebra steps.

## Complete List of JEE Main Topics in Unit 15

- **Topic 15.1:** Displacement Current, Conduction Current & Maxwell's Four Equations
- **Topic 15.2:** Transverse Nature of Electromagnetic Waves, $\vec E$–$\vec B$–$\vec c$ Relations & Wave Equations
- **Topic 15.3:** Speed of EM Waves, Refractive Index, Energy Density & Intensity
- **Topic 15.4:** Linear Momentum, Radiation Pressure & Interaction of EM Waves with Charges
- **Topic 15.5:** Electromagnetic Spectrum (Radio, Microwaves, Infrared, Visible, UV, X-rays, Gamma Rays) — Wavelengths, Sources & Uses

*(Syllabus Scope Note: Strictly aligned to the official JEE Main 2027 Physics syllabus. All calculations use standard SI units and vacuum speed $c = 3 \times 10^8\ \text{m/s}$ unless stated otherwise.)*

---

## Topic 15.1: Displacement Current, Conduction Current & Maxwell's Four Equations

### Full Detailed Explanation

#### Everyday Intuition

When you plug your phone charger into an AC wall socket, electric charge flows through the copper wire into one metal plate of a capacitor inside the charger, piles up there, and drains off the opposite plate. Yet **no electrons actually jump across the insulating air or dielectric gap** between the two plates!

If you hold a tiny magnetic compass next to the copper wire, it deflects because real moving charges (conduction current $I_c$) produce a magnetic field. Remarkably, if you could slide that compass right into the empty gap between the plates while the capacitor is charging, it would **still deflect by the exact same amount**. Maxwell realized that a **changing electric field** inside the gap plays the same magnetic role as a real flowing current. He named this equivalent current the **displacement current** ($I_d$).

#### Step-by-Step Concept Mechanism

1. **Why Ampere's Original Law Needed Fixing:**
   - Original Ampere's circuital law stated $\oint \vec B \cdot d\vec l = \mu_0 I_c$.
   - Draw a closed circular loop $C$ around the wire leading into a charging parallel-plate capacitor.
   - Surface $S_1$ (a flat disk pierced by the wire) gives enclosed conduction current $I_c = I$.
   - Surface $S_2$ (a balloon-like bag sharing the same rim $C$, bulging through the empty gap between the plates) is pierced by **no wire**, giving $I_c = 0$.
   - One loop $C$ cannot produce two contradictory values of $\oint \vec B \cdot d\vec l$. Maxwell resolved this paradox by adding the changing electric flux term inside the gap.

2. **Deriving Displacement Current ($I_d$):**
   - For a parallel-plate capacitor of plate area $A$ holding charge $q$, the uniform electric field between the plates is:
     $$E = \frac{\sigma}{\epsilon_0} = \frac{q}{\epsilon_0 A}$$
   - The electric flux through the entire cross-sectional area $A$ is:
     $$\Phi_E = E A = \frac{q}{\epsilon_0} \implies q = \epsilon_0 \Phi_E$$
   - Differentiate both sides with respect to time $t$:
     $$\frac{dq}{dt} = \epsilon_0 \frac{d\Phi_E}{dt}$$
   - On the left side, $dq/dt$ is the conduction current $I_c$ in the wire. Define the **displacement current** as:
     $$I_d = \epsilon_0 \frac{d\Phi_E}{dt}$$
   - In a medium of permittivity $\epsilon = \epsilon_0 \epsilon_r$, replace $\epsilon_0$ with $\epsilon$: $I_d = \epsilon \frac{d\Phi_E}{dt}$.
   - **Continuity of total current:** Inside the connecting wires, $I_c = I$ and $I_d = 0$. Inside the capacitor gap, $I_c = 0$ and $I_d = I$. Thus the sum $I_c + I_d$ is continuous everywhere around the loop.

3. **Partial-Area Displacement Current Inside a Capacitor:**
   - Because the electric field $E$ is uniform across the entire plate area $A$, the displacement current density $J_d = I_d / A = \epsilon_0 \frac{dE}{dt}$ is uniform.
   - Therefore, through a smaller parallel hypothetical patch of area $A_0$ placed strictly inside the plates:
     $$I_{d,\text{patch}} = \left(\frac{A_0}{A}\right) I_d = \left(\frac{A_0}{A}\right) I_c$$

4. **Conduction vs Displacement Current Density in a Medium:**
   - Suppose a sinusoidal electric field $E = E_0 \sin(\omega t)$ acts inside a weakly conducting medium of conductivity $\sigma$ and permittivity $\epsilon_0$ (with $\epsilon_r \approx 1$).
   - By Ohm's law, conduction current density is $J_c = \sigma E = \sigma E_0 \sin(\omega t)$, so $J_{c,\max} = \sigma E_0$.
   - Displacement current density is $J_d = \epsilon_0 \frac{dE}{dt} = \epsilon_0 \omega E_0 \cos(\omega t)$, so $J_{d,\max} = \epsilon_0 \omega E_0$.
   - Their peak ratio is:
     $$\frac{J_{c,\max}}{J_{d,\max}} = \frac{\sigma}{\epsilon_0 \omega}$$
   - Notice $J_c$ and $J_d$ are **$90^\circ$ out of phase** with each other for a sinusoidal field.

5. **Maxwell's Four Fundamental Equations (Integral Form):**
   - **Gauss's Law for Electrostatics:** $\oint \vec E \cdot d\vec A = \frac{q_{\text{enc}}}{\epsilon_0} = \frac{1}{\epsilon_0}\int_V \rho\, dV$ (electric field lines originate on positive charges and end on negative charges).
   - **Gauss's Law for Magnetism:** $\oint \vec B \cdot d\vec A = 0$ (no isolated magnetic monopoles exist; magnetic field lines always form closed loops).
   - **Faraday's Law of Electromagnetic Induction:** $\oint \vec E \cdot d\vec l = -\frac{d\Phi_B}{dt} = -\frac{d}{dt}\int \vec B \cdot d\vec A$ (a time-varying magnetic field induces a circulating electric field; for static conditions the RHS becomes $0$).
   - **Ampere-Maxwell Law:** $\oint \vec B \cdot d\vec l = \mu_0\left(I_c + \epsilon_0\frac{d\Phi_E}{dt}\right) = \mu_0(I_c + I_d)$ (both steady/varying conduction currents and changing electric flux create circulating magnetic fields).

6. **Symmetry That Predicts Light:**
   - Faraday's law shows a changing $\vec B$ generates $\vec E$. Ampere-Maxwell's law shows a changing $\vec E$ generates $\vec B$. Together in empty space ($q_{\text{enc}} = 0, I_c = 0$), they sustain each other indefinitely and travel outward as a self-propagating electromagnetic wave!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr151b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr151r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Charging Capacitor: Conduction Current (Ic) &amp; Displacement Current (Id)</text>
  <!-- Left wire and plate -->
  <line x1="60" y1="125" x2="215" y2="125" stroke="#B8860B" stroke-width="4"/>
  <line x1="115" y1="125" x2="155" y2="125" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr151r)"/>
  <text x="135" y="108" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Ic = dq/dt</text>
  <rect x="215" y="55" width="14" height="140" fill="#B8860B" fill-opacity="0.25" stroke="#B8860B" stroke-width="2"/>
  <text x="206" y="72" text-anchor="end" font-size="11" font-weight="bold" fill="#DC2626">+q(t)</text>
  <!-- Right plate and wire -->
  <rect x="411" y="55" width="14" height="140" fill="#B8860B" fill-opacity="0.25" stroke="#B8860B" stroke-width="2"/>
  <text x="434" y="72" text-anchor="start" font-size="11" font-weight="bold" fill="#2563EB">-q(t)</text>
  <line x1="425" y1="125" x2="580" y2="125" stroke="#B8860B" stroke-width="4"/>
  <line x1="485" y1="125" x2="525" y2="125" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr151r)"/>
  <text x="505" y="108" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Ic = dq/dt</text>
  <!-- Electric field lines inside gap -->
  <line x1="234" y1="78" x2="404" y2="78" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arr151b)"/>
  <line x1="234" y1="108" x2="404" y2="108" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arr151b)"/>
  <line x1="234" y1="142" x2="404" y2="142" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arr151b)"/>
  <line x1="234" y1="172" x2="404" y2="172" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arr151b)"/>
  <text x="320" y="66" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563EB">Changing E(t) -&gt; Id = ε0 dΦE/dt</text>
  <!-- Amperian loop & B ring inside gap -->
  <ellipse cx="320" cy="125" rx="22" ry="62" fill="none" stroke="#0F9D58" stroke-width="2" stroke-dasharray="5,4"/>
  <text x="320" y="206" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Amperian loop inside gap still feels B!</text>
  <text x="320" y="226" text-anchor="middle" font-size="10.5" fill="#64748B">Total current Ic + Id is continuous; inside capacitor gap Ic = 0 and Id = Ic(wire)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Displacement current (vacuum/air):** $I_d = \epsilon_0 \frac{d\Phi_E}{dt} = \epsilon_0 A \frac{dE}{dt} = C \frac{dV}{dt}$.
  - Units: Ampere ($\text{A}$). Valid for any capacitor with uniform field $E = V/d$.
- **Displacement current for AC across capacitor $C$:** If $V = V_0 \sin(\omega t)$, then $I_{d,\max} = I_{c,\max} = \frac{V_0}{X_C} = V_0 \omega C = 2\pi f C V_0$.
- **Displacement current through partial area $A_0$ (inside plate area $A$):** $I_{d,0} = \frac{A_0}{A} I_d$.
- **Displacement current density:** $J_d = \epsilon_0 \frac{dE}{dt}$ (in medium: $J_d = \epsilon \frac{dE}{dt}$).
- **Conduction-to-displacement density ratio (sinusoidal field in conductor):** $\frac{J_{c,\max}}{J_{d,\max}} = \frac{\sigma}{\epsilon_0 \omega}$.
  - Note: $\epsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N}\cdot\text{m}^2) \approx \frac{10^{-9}}{36\pi}\ \text{F/m}$.
- **Magnetic field inside circular plates of radius $R$ at radial distance $r$:**
  - Inside ($r \le R$): $B = \frac{\mu_0 I_d r}{2\pi R^2} \propto r$.
  - Outside ($r \ge R$): $B = \frac{\mu_0 I_d}{2\pi r} \propto \frac{1}{r}$.
- **Ampere-Maxwell Law:** $\oint \vec B \cdot d\vec l = \mu_0\left(I_c + \epsilon_0 \frac{d\Phi_E}{dt}\right)$.

#### Common Mistakes & Traps

- **Trap 1: Confusing $I_d$ with physical electron flow.** No charges cross the vacuum/dielectric gap; $I_d$ is strictly produced by the *rate of change* of electric flux. If a capacitor is *fully charged* under DC, $dE/dt = 0$, so $I_d = 0$.
- **Trap 2: Using $V_{\text{rms}}$ instead of $V_0$ for maximum displacement current.** Always check whether the question gives amplitude ($V_0$) or rms voltage ($V_{\text{rms}}$).
- **Trap 3: Forgetting the area ratio $A_0 / A$** when asked for displacement current through a smaller hypothetical surface inside the plates.
- **Trap 4: Mixing up Faraday's and Ampere-Maxwell's static limits.** Under strictly static fields, $\oint \vec E \cdot d\vec l = 0$ (conservative electrostatic field), whereas for time-varying fields $\oint \vec E \cdot d\vec l = -\partial\Phi_B/\partial t \neq 0$.

#### JEE Main Speed Shortcuts

- **Direct AC cap link:** Don't compute $q(t)$ and differentiate every time—simply write $I_{d,\max} = I_{c,\max} = \omega C V_0 = 2\pi f C V_0$.
- **Quick $\epsilon_0$ substitution:** Whenever $\pi$ appears alongside $\omega = 2\pi f$, substitute $\epsilon_0 = \frac{1}{4\pi \times 9 \times 10^9} = \frac{10^{-9}}{36\pi}\ \text{F/m}$ so $\pi$ cancels instantly!
- **Circular plate $B$-field peak:** $B$ is strictly **maximum at the plate rim $r = R$**, zero at the center $r = 0$.

### Solved Examples (Topic 15.1)

#### Example 1
A parallel-plate capacitor with plate area $A = 0.2\ \text{m}^2$ has an electric field between its plates increasing uniformly at $\frac{dE}{dt} = 5 \times 10^6\ \text{V/(m}\cdot\text{s)}$. Calculate the displacement current between the plates. ($\epsilon_0 = 8.85 \times 10^{-12}\ \text{F/m}$)

**Solution:**
1. Electric flux is $\Phi_E = EA$, so $\frac{d\Phi_E}{dt} = A \frac{dE}{dt}$.
2. Displacement current:
   $$I_d = \epsilon_0 A \frac{dE}{dt} = (8.85 \times 10^{-12})(0.2)(5 \times 10^6)$$
3. Since $0.2 \times 5 = 1$, we get:
   $$I_d = 8.85 \times 10^{-6}\ \text{A} = 8.85\ \mu\text{A}$$

#### Example 2
A $5\ \mu\text{F}$ parallel-plate capacitor is connected to an AC source of $V = 100\sin(400 t)\ \text{V}$. Find the instantaneous and maximum displacement current between the plates.

**Solution:**
1. In a series capacitor branch, $I_d(t) = I_c(t) = C \frac{dV}{dt}$.
2. Differentiate $V(t)$: $\frac{dV}{dt} = 100 \times 400 \cos(400 t) = 4 \times 10^4 \cos(400 t)\ \text{V/s}$.
3. Multiply by $C = 5 \times 10^{-6}\ \text{F}$:
   $$I_d(t) = (5 \times 10^{-6})(4 \times 10^4)\cos(400 t) = 0.2\cos(400 t)\ \text{A}$$
4. Hence $I_{d,\max} = 0.2\ \text{A}$.

#### Example 3
A circular parallel-plate capacitor of plate radius $R = 10\ \text{cm}$ carries a charging current $I = 2\ \text{A}$. Find the magnetic field at radial distances (a) $r = 5\ \text{cm}$ and (b) $r = 20\ \text{cm}$ from the central axis inside the gap region.

**Solution:**
1. Inside the gap, total $I_d = I = 2\ \text{A}$.
2. (a) For $r = 5\ \text{cm} < R = 10\ \text{cm}$, the enclosed displacement current is $I_{d,\text{enc}} = I_d \frac{r^2}{R^2}$.
   $$B = \frac{\mu_0 I_d r}{2\pi R^2} = \frac{(4\pi \times 10^{-7})(2)(0.05)}{2\pi(0.10)^2} = \frac{2 \times 10^{-7} \times 0.10}{0.01} = 2 \times 10^{-6}\ \text{T}$$
3. (b) For $r = 20\ \text{cm} > R$, the loop encloses the entire $I_d$:
   $$B = \frac{\mu_0 I_d}{2\pi r} = \frac{(2 \times 10^{-7})(2)}{0.20} = 2 \times 10^{-6}\ \text{T}$$
   (Notice $r/R = 1/2$ and $R/r = 1/2$, so both give $2\ \mu\text{T}$!)

#### Example 4
At what rate must the potential difference across a $2\ \mu\text{F}$ parallel-plate capacitor change to produce a displacement current of $1.5\ \text{A}$ inside the gap?

**Solution:**
1. Use $I_d = \epsilon_0 A \frac{dE}{dt} = \epsilon_0 A \frac{d(V/d)}{dt} = \left(\frac{\epsilon_0 A}{d}\right)\frac{dV}{dt} = C \frac{dV}{dt}$.
2. Substitute $I_d = 1.5\ \text{A}$ and $C = 2 \times 10^{-6}\ \text{F}$:
   $$\frac{dV}{dt} = \frac{1.5}{2 \times 10^{-6}} = 7.5 \times 10^5\ \text{V/s}$$

#### Example 5
Sea water has conductivity $\sigma = 4\ \text{S/m}$ and dielectric constant $\epsilon_r = 81$. At what frequency $f$ does the maximum conduction current density equal the maximum displacement current density? (Use $\frac{1}{4\pi\epsilon_0} = 9 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$)

**Solution:**
1. Condition for equal amplitudes: $J_{c,\max} = J_{d,\max} \implies \sigma = \epsilon_0 \epsilon_r \omega = \epsilon_0 \epsilon_r (2\pi f)$.
2. Substitute $\epsilon_0 = \frac{10^{-9}}{36\pi}\ \text{F/m}$:
   $$4 = \left(\frac{10^{-9}}{36\pi}\right)(81)(2\pi f) = \frac{162 \times 10^{-9}}{36} f = 4.5 \times 10^{-9} f$$
3. Solve for $f$:
   $$f = \frac{4}{4.5 \times 10^{-9}} = \frac{8}{9} \times 10^9\ \text{Hz} \approx 8.89 \times 10^8\ \text{Hz} = 889\ \text{MHz}$$

### Try These (Topic 15.1)

1. **[Conceptual]** Inside the air gap of a parallel-plate capacitor while it is being charged by a steady current $I$, which currents are non-zero?
a) Only conduction current $I_c$
b) Only displacement current $I_d$
c) Both $I_c$ and $I_d$ equally
d) Neither $I_c$ nor $I_d$

2. **[Conceptual]** Which of the following SI units correctly represents the product $\epsilon_0 \frac{d\Phi_E}{dt}$?
a) $\text{V/m}$
b) $\text{A}$
c) $\text{T}\cdot\text{m}$
d) $\text{W/m}^2$

3. **[Conceptual]** When a parallel-plate capacitor is completely charged by a DC battery and reaches steady state, the displacement current inside the gap is:
a) Equal to $CV$
b) Maximum
c) Zero
d) Infinite

4. **[Conceptual]** Which of Maxwell's equations mathematically expresses the non-existence of isolated magnetic monopoles?
a) $\oint \vec E \cdot d\vec A = q_{\text{enc}}/\epsilon_0$
b) $\oint \vec B \cdot d\vec A = 0$
c) $\oint \vec E \cdot d\vec l = -d\Phi_B/dt$
d) $\oint \vec B \cdot d\vec l = \mu_0(I_c + I_d)$

5. **[Conceptual]** If the electric field between the plates of a $4\ \mu\text{F}$ capacitor causes the plate voltage to rise at $2.5 \times 10^4\ \text{V/s}$, the displacement current is:
a) $0.01\ \text{A}$
b) $0.1\ \text{A}$
c) $1.0\ \text{A}$
d) $10\ \text{A}$

6. **[Conceptual]** Between the circular plates (radius $R$) of a charging capacitor carrying current $I$, the magnetic field $B$ as a function of distance $r$ from the center is:
a) Constant for $r < R$ and zero for $r > R$
b) Proportional to $r$ for $r < R$ and proportional to $1/r$ for $r > R$
c) Proportional to $1/r$ for $r < R$ and proportional to $1/r^2$ for $r > R$
d) Zero everywhere inside $r < R$

7. **[Conceptual]** A parallel-plate capacitor of plate area $10\ \text{cm}^2$ is charged by a current of $5\ \text{A}$. The displacement current passing through a parallel concentric circle of area $2\ \text{cm}^2$ strictly between the plates is:
a) $5\ \text{A}$
b) $2.5\ \text{A}$
c) $1\ \text{A}$
d) $0.5\ \text{A}$

8. **[Conceptual]** For a sinusoidal electric field $E = E_0 \sin(\omega t)$ in a uniform dielectric medium, the phase difference between the electric field $E$ and the displacement current density $J_d$ is:
a) $0$
b) $\pi/4$
c) $\pi/2$
d) $\pi$

9. **[Conceptual]** What physical inconsistency in Ampere's original circuital law led Maxwell to introduce displacement current?
a) Failure inside a permanent magnet
b) Violation of Gauss's law for static charges
c) Different enclosed currents for two surfaces sharing the same Amperian loop around a charging capacitor wire
d) Inability to explain Ohm's law in metals

10. **[Conceptual]** A charging capacitor has a voltage $V(t) = V_0 (1 - e^{-t/RC})$. The displacement current inside the capacitor gap:
a) Increases exponentially with time
b) Remains constant at $V_0/R$
c) Decreases exponentially from $V_0/R$ to $0$
d) Oscillates sinusoidally

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** An electromagnetic wave of frequency $100\ \text{MHz}$ propagates through a medium of conductivity $\sigma = 10\ \text{mho/m}$. The ratio of maximum conduction current density to maximum displacement current density is ____. [Take $\frac{1}{4\pi\epsilon_0} = 9 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$]
a) $180$
b) $900$
c) $1800$
d) $3600$

12. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Match List-I with List-II:
    List-I (Relation) vs List-II (Law):
    A. $\oint \vec E \cdot d\vec l = -\frac{d}{dt}\oint \vec B \cdot d\vec a$ — I. Ampere's circuital law
    B. $\oint \vec B \cdot d\vec l = \mu_0\left(I + \epsilon_0 \frac{d\phi_E}{dt}\right)$ — II. Faraday's law of electromagnetic induction
    C. $\oint \vec E \cdot d\vec a = \frac{1}{\epsilon_0}\int_V \rho\, dV$ — III. Ampere-Maxwell law
    D. $\oint \vec B \cdot d\vec l = \mu_0 I$ — IV. Gauss's law of electrostatics
    Choose the correct answer from the options given below:
a) A-II, B-III, C-I, D-IV
b) A-II, B-III, C-IV, D-I
c) A-I, B-IV, C-III, D-II
d) A-IV, B-I, C-II, D-III

13. **[JEE Main 2025 Jan]** A parallel plate capacitor of area $A = 16\ \text{cm}^2$ and separation between the plates $10\ \text{cm}$ is charged by a DC current. Consider a hypothetical plane surface of area $A_0 = 3.2\ \text{cm}^2$ inside the capacitor and parallel to the plates. At an instant, the current through the circuit is $6\ \text{A}$. At the same instant the displacement current through $A_0$ is:
a) $600\ \text{mA}$
b) $1200\ \text{mA}$
c) $1800\ \text{mA}$
d) $2400\ \text{mA}$

14. **[JEE Main 2024 Apr — 05 Apr Shift 1]** An alternating voltage of amplitude $40\ \text{V}$ and frequency $4\ \text{kHz}$ is applied directly across a capacitor of $12\ \mu\text{F}$. The maximum displacement current between the plates of the capacitor is nearly:
a) $10\ \text{A}$
b) $12\ \text{A}$
c) $8\ \text{A}$
d) $13\ \text{A}$

15. **[JEE Main 2023 Apr — 13 Apr Shift 1]** Which of the following Maxwell's equations is valid for time-varying conditions but not valid for static conditions?
a) $\oint \vec B \cdot d\vec l = \mu_0 I$
b) $\oint \vec E \cdot d\vec l = 0$
c) $\oint \vec D \cdot d\vec A = Q$
d) $\oint \vec E \cdot d\vec l = -\frac{\partial\phi_B}{\partial t}$

### Answer Key (Topic 15.1)

1. b
2. b
3. c
4. b
5. b
6. b
7. c
8. c
9. c
10. c
11. c
12. b
13. b
14. b
15. d

### Step-by-Step Solutions (Topic 15.1)

1. **b:** No charge crosses the insulating air gap, so $I_c = 0$, while the changing electric field creates $I_d = I \neq 0$.
2. **b:** By definition, $I_d = \epsilon_0 \frac{d\Phi_E}{dt}$ is a current, so its SI unit is Ampere ($\text{A}$).
3. **c:** In DC steady state, voltage and electric field are constant ($d\Phi_E/dt = 0$), so $I_d = 0$.
4. **b:** $\oint \vec B \cdot d\vec A = 0$ ensures net magnetic flux through any closed surface is zero, proving monopoles do not exist.
5. **b:** $I_d = C \frac{dV}{dt} = (4 \times 10^{-6})(2.5 \times 10^4) = 0.1\ \text{A}$.
6. **b:** Inside the plates ($r < R$), enclosed $I_d \propto r^2$, so $B = \frac{\mu_0 I_d r}{2\pi R^2} \propto r$. Outside ($r > R$), $B = \frac{\mu_0 I_d}{2\pi r} \propto 1/r$.
7. **c:** By uniform field distribution, $I_{d,0} = \frac{A_0}{A} I = \frac{2}{10}(5) = 1\ \text{A}$.
8. **c:** $J_d = \epsilon_0 \frac{d}{dt}(E_0 \sin\omega t) = \epsilon_0 \omega E_0 \cos\omega t = \epsilon_0 \omega E_0 \sin(\omega t + \pi/2)$, so phase difference is $\pi/2$.
9. **c:** A flat surface pierced by the wire gave $I_c = I$, while a bulging surface passing between the plates gave $I_c = 0$ for the exact same boundary loop.
10. **c:** $I_d = C \frac{dV}{dt} = C \cdot \frac{V_0}{RC} e^{-t/RC} = \frac{V_0}{R} e^{-t/RC}$, decaying exponentially from $V_0/R$ to $0$.
11. **c:** $J_{c,\max} = \sigma E_0$ and $J_{d,\max} = \epsilon_0 \omega E_0$. Thus $\frac{J_{c,\max}}{J_{d,\max}} = \frac{\sigma}{\epsilon_0 \omega}$. With $\sigma = 10$, $\omega = 2\pi(10^8)$, and $\epsilon_0 = \frac{10^{-9}}{36\pi}$: $\frac{10 \times 36\pi}{10^{-9} \times 2\pi \times 10^8} = \frac{360}{0.2} = 1800$.
12. **b:** A matches Faraday's law (II), B matches Ampere-Maxwell law (III), C matches Gauss's law of electrostatics (IV), and D matches Ampere's circuital law (I).
13. **b:** Total displacement current equals conduction current $I_d = 6\ \text{A}$. Through area $A_0 = 3.2\ \text{cm}^2$: $I_{d,0} = \frac{A_0}{A} I = \frac{3.2}{16} \times 6 = 1.2\ \text{A} = 1200\ \text{mA}$.
14. **b:** $I_{d,\max} = I_{c,\max} = \frac{V_0}{X_C} = 2\pi f C V_0 = 2\pi (4 \times 10^3)(12 \times 10^{-6})(40) \approx 12.06\ \text{A} \approx 12\ \text{A}$.
15. **d:** Under static conditions $\partial\phi_B/\partial t = 0$, reducing Faraday's law to $\oint \vec E \cdot d\vec l = 0$. Equation (d) specifically describes time-varying magnetic induction.

---

## Topic 15.2: Transverse Nature of Electromagnetic Waves, $\vec E$–$\vec B$–$\vec c$ Relations & Wave Equations

### Full Detailed Explanation

#### Everyday Intuition

Picture shaking one end of a tight rope up and down (say, vertically along the $y$-axis): the wave travels forward horizontally (along the $x$-axis), while every bit of rope moves *perpendicular* to the direction of travel. That is a transverse wave.

An electromagnetic wave is like **two synchronized transverse waves locked together** at right angles: an electric field $\vec E$ oscillating up and down (along $y$), and a magnetic field $\vec B$ oscillating sideways in and out (along $z$), both racing forward together along the $x$-axis at the speed of light! Crucially, unlike sound or rope waves, they **do not need any air, water, or rope** to travel—they fly cleanly through the vacuum of space.

#### Step-by-Step Concept Mechanism

1. **Mutually Perpendicular Geometry (Transverse Nature):**
   - For a plane EM wave travelling in direction $\hat k$ (or $\hat c$):
     $$\vec E \perp \vec B, \quad \vec E \perp \hat k, \quad \vec B \perp \hat k$$
   - Thus, if a wave propagates along $+x$, $\vec E$ can only have $y$ or $z$ components (never $E_x$!), and $\vec B$ must be perpendicular to both $x$ and $\vec E$.

2. **The Golden Direction Rule ($\vec E \times \vec B$):**
   - The direction of propagation $\hat c$ (or $\hat k$) is ALWAYS along the vector cross product:
     $$\hat c = \hat E \times \hat B$$
   - Using cyclic right-hand triad $(\hat i, \hat j, \hat k)$:
     - $\hat i \times \hat j = +\hat k$
     - $\hat j \times \hat k = +\hat i$
     - $\hat k \times \hat i = +\hat j$
   - Reversing the order reverses the sign: e.g., $\hat k \times \hat i = +\hat j$ gives $\hat i \times \hat k = -\hat j$.
   - Two handy corollaries for instant field lookup:
     $$\hat B = \hat c \times \hat E \quad \text{and} \quad \hat E = \hat B \times \hat c$$

3. **Standard Sinusoidal Plane Wave Equations:**
   - Travelling along $+x$:
     $$E_y(x,t) = E_0 \sin(kx - \omega t), \quad B_z(x,t) = B_0 \sin(kx - \omega t)$$
     (Equivalently written with $\sin(\omega t - kx)$ or $\cos(\omega t - kx)$!)
   - **Propagation sign rule:**
     - Opposite signs between $kx$ and $\omega t$ (like $kx - \omega t$ or $\omega t - kx$) $\implies$ wave travels in the **$+x$ direction**.
     - Same signs between $kx$ and $\omega t$ (like $kx + \omega t$ or $\omega t + kx$) $\implies$ wave travels in the **$-x$ direction**.
   - **Zero phase difference:** In vacuum (and lossless dielectrics), $\vec E$ and $\vec B$ are strictly **in phase**—they hit zero together and hit their maxima together!

4. **Amplitude & Frequency Relations:**
   - At every instant and every position in vacuum:
     $$\frac{E}{B} = \frac{E_0}{B_0} = c = 3 \times 10^8\ \text{m/s}$$
   - In any medium where the wave speed is $v$:
     $$\frac{E_0}{B_0} = v = \frac{\omega}{k}$$
   - Wave number $k = \frac{2\pi}{\lambda}$, angular frequency $\omega = 2\pi f = \frac{2\pi}{T}$, and $\frac{\omega}{k} = \lambda f = v$.

5. **Wave Travelling Along an Arbitrary Vector $\vec k$:**
   - If the phase is $(\omega t - \vec k \cdot \vec r)$, then the propagation direction vector is $\vec k = k_x \hat i + k_y \hat j + k_z \hat k$.
   - Normalize $\hat k = \vec k / |\vec k|$ and $\hat E = \vec E / |\vec E|$; then $\hat B = \hat k \times \hat E$ and $B_0 = E_0 / c$ (in vacuum). Always verify $\vec E \cdot \vec k = 0$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr152" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr152r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr152b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Plane EM Wave: E (y-axis), B (z-axis) &amp; Propagation c = E × B (+x-axis)</text>
  <!-- Axes -->
  <line x1="75" y1="130" x2="570" y2="130" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr152)"/>
  <text x="582" y="134" font-size="12" font-weight="bold" fill="currentColor">+x (c)</text>
  <line x1="90" y1="205" x2="90" y2="45" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arr152r)"/>
  <text x="90" y="38" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">+y (E)</text>
  <line x1="125" y1="95" x2="55" y2="165" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arr152b)"/>
  <text x="48" y="178" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">+z (B)</text>
  <!-- E wave (vertical sinusoidal) -->
  <path d="M 90 130 Q 145 35, 200 130 T 310 130 T 420 130 T 530 130" fill="none" stroke="#DC2626" stroke-width="2.5"/>
  <!-- E arrows -->
  <line x1="145" y1="130" x2="145" y2="85" stroke="#DC2626" stroke-width="1.4" marker-end="url(#arr152r)"/>
  <line x1="255" y1="130" x2="255" y2="175" stroke="#DC2626" stroke-width="1.4" marker-end="url(#arr152r)"/>
  <line x1="365" y1="130" x2="365" y2="85" stroke="#DC2626" stroke-width="1.4" marker-end="url(#arr152r)"/>
  <line x1="475" y1="130" x2="475" y2="175" stroke="#DC2626" stroke-width="1.4" marker-end="url(#arr152r)"/>
  <!-- B wave (slanted pseudo-3D sinusoidal) -->
  <path d="M 90 130 Q 125 178, 200 130 Q 275 82, 310 130 Q 345 178, 420 130 Q 495 82, 530 130" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="6,3"/>
  <line x1="145" y1="130" x2="132" y2="152" stroke="#2563EB" stroke-width="1.4" marker-end="url(#arr152b)"/>
  <line x1="255" y1="130" x2="268" y2="108" stroke="#2563EB" stroke-width="1.4" marker-end="url(#arr152b)"/>
  <line x1="365" y1="130" x2="352" y2="152" stroke="#2563EB" stroke-width="1.4" marker-end="url(#arr152b)"/>
  <line x1="475" y1="130" x2="488" y2="108" stroke="#2563EB" stroke-width="1.4" marker-end="url(#arr152b)"/>
  <!-- Wavelength marker -->
  <line x1="90" y1="205" x2="310" y2="205" stroke="#B8860B" stroke-width="1.8" marker-start="url(#arr152)" marker-end="url(#arr152)"/>
  <text x="200" y="220" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">1 wavelength λ = 2π / k</text>
  <text x="455" y="220" text-anchor="middle" font-size="10.5" fill="#0F9D58">E and B are IN PHASE | E0 / B0 = c</text>
</svg>

#### Formulas, Symbols & Conditions

- **Cross-product direction relations:** $\hat c = \hat E \times \hat B$, $\hat B = \hat c \times \hat E$, $\hat E = \hat B \times \hat c$.
- **Field magnitude ratio:** $E_0 = c B_0$ (in vacuum); $E_0 = v B_0$ (in a medium of speed $v$).
- **Wave parameters:** $k = \frac{2\pi}{\lambda}\ (\text{rad/m})$, $\omega = 2\pi f = \frac{2\pi}{T}\ (\text{rad/s})$, $v = \frac{\omega}{k} = f\lambda$.
- **Orthogonality conditions:** $\vec E \cdot \vec B = 0$, $\vec E \cdot \vec k = 0$, $\vec B \cdot \vec k = 0$.
- **In-phase property:** Both $\vec E$ and $\vec B$ share the exact same phase argument $(kx \mp \omega t)$ or $(\omega t \mp kx)$.

#### Common Mistakes & Traps

- **Trap 1: Sign error in cross products.** Remember $\hat j \times \hat i = -\hat k$ (not $+\hat k$!). Always verify by writing out the cyclic triangle $\hat i \to \hat j \to \hat k \to \hat i$.
- **Trap 2: Confusing propagation sign.** $\sin(kx - \omega t)$ and $\sin(\omega t - kx)$ represent the **same** $+x$ propagation direction! Only matching signs ($kx + \omega t$) mean $-x$.
- **Trap 3: Writing $B_0 = c E_0$ instead of $E_0 / c$.** Magnetic field in Tesla is ALWAYS tiny compared to electric field in V/m ($10^{-8}\ \text{T}$ corresponds to $3\ \text{V/m}$!).
- **Trap 4: Assuming $\vec E$ and $\vec B$ are $90^\circ$ out of phase in time.** They are $90^\circ$ apart in **space** (perpendicular vectors), NOT in **phase** (phase difference is $0$!).

#### JEE Main Speed Shortcuts

- **3-second unit vector check:** Write $\hat i \to \hat j \to \hat k$ in a circle. Moving clockwise yields $+$; moving counterclockwise yields $-$. For $\vec c \parallel +z$ ($\hat k$) and $\vec E \parallel +\hat j$, $\hat B = \hat k \times \hat j = -\hat i$ instantly!
- **Instant option killer:** Eliminate any option where the phase argument changes sign (e.g., $-\omega t$ turned into $+\omega t$) or where $B_0$ is not $E_0 / (3 \times 10^8)$!

### Solved Examples (Topic 15.2)

#### Example 1
A plane EM wave in vacuum has electric field $\vec E = 120 \sin(6 \times 10^2 y - 1.8 \times 10^{11} t)\hat k\ \text{V/m}$. Find (a) direction of propagation, (b) frequency and wavelength, and (c) the magnetic field vector $\vec B$.

**Solution:**
1. Phase is $(ky - \omega t)$ with opposite signs $\implies$ wave propagates along **$+y$** ($\hat c = +\hat j$).
2. $k = 600\ \text{rad/m} \implies \lambda = \frac{2\pi}{600} = \frac{\pi}{300}\ \text{m} \approx 1.05\ \text{cm}$.
   $\omega = 1.8 \times 10^{11}\ \text{rad/s} \implies f = \frac{\omega}{2\pi} \approx 2.86 \times 10^{10}\ \text{Hz}$.
3. Amplitude: $B_0 = \frac{E_0}{c} = \frac{120}{3 \times 10^8} = 4 \times 10^{-7}\ \text{T}$.
4. Direction: $\hat B = \hat c \times \hat E = \hat j \times \hat k = +\hat i$.
5. Therefore, $\vec B = 4 \times 10^{-7} \sin(6 \times 10^2 y - 1.8 \times 10^{11} t)\hat i\ \text{T}$.

#### Example 2
A plane EM wave travels along the $-z$ direction. If at a point and instant $\vec B = 5 \times 10^{-8}\hat i\ \text{T}$, find $\vec E$ at that exact point and instant.

**Solution:**
1. Propagation direction $\hat c = -\hat k$; magnetic direction $\hat B = +\hat i$.
2. $\hat E = \hat B \times \hat c = \hat i \times (-\hat k) = -(\hat i \times \hat k) = -(-\hat j) = +\hat j$.
3. Magnitude: $E = cB = (3 \times 10^8)(5 \times 10^{-8}) = 15\ \text{V/m}$.
4. Hence $\vec E = +15\hat j\ \text{V/m}$.

#### Example 3
A wave propagates with electric field $\vec E = 60 \cos[3 \times 10^8 t - (x/\sqrt{2} + y/\sqrt{2})]\hat k\ \text{V/m}$. Find the unit vector along $\vec B$ and its peak magnitude $B_0$.

**Solution:**
1. From $-(x/\sqrt{2} + y/\sqrt{2})$, the propagation unit vector is $\hat c = \frac{\hat i + \hat j}{\sqrt{2}}$.
2. Electric field unit vector is $\hat E = \hat k$.
3. Cross product: $\hat B = \hat c \times \hat E = \frac{\hat i + \hat j}{\sqrt{2}} \times \hat k = \frac{-\hat j + \hat i}{\sqrt{2}} = \frac{\hat i - \hat j}{\sqrt{2}}$.
4. Peak magnitude: $B_0 = \frac{E_0}{c} = \frac{60}{3 \times 10^8} = 2 \times 10^{-7}\ \text{T}$.

#### Example 4
Verify that a wave with $E_z = 30 \sin(200 x + 6 \times 10^{10} t)\ \text{V/m}$ travels in vacuum, and find $B_y$ (magnitude and sign).

**Solution:**
1. Wave speed: $v = \frac{\omega}{k} = \frac{6 \times 10^{10}}{200} = 3 \times 10^8\ \text{m/s} = c$ (indeed in vacuum!).
2. Same signs ($kx + \omega t$) $\implies$ propagation along **$-x$** ($\hat c = -\hat i$).
3. $\hat E = +\hat k \implies \hat B = \hat c \times \hat E = (-\hat i) \times \hat k = -(-\hat j) = +\hat j$.
4. $B_0 = \frac{30}{3 \times 10^8} = 10^{-7}\ \text{T}$, so $B_y = +10^{-7}\sin(200 x + 6 \times 10^{10} t)\ \text{T}$.

#### Example 5
An electromagnetic wave has $\vec B = 4 \times 10^{-7}\cos(4\pi \times 10^6 x - 1.2\pi \times 10^{15} t)\hat j\ \text{T}$. Find its wavelength, period, and electric field vector $\vec E$.

**Solution:**
1. $k = 4\pi \times 10^6\ \text{m}^{-1} \implies \lambda = \frac{2\pi}{k} = 0.5 \times 10^{-6}\ \text{m} = 500\ \text{nm}$.
2. $\omega = 1.2\pi \times 10^{15}\ \text{rad/s} \implies T = \frac{2\pi}{\omega} = \frac{2}{1.2} \times 10^{-15} = 1.67 \times 10^{-15}\ \text{s}$.
3. Propagation is along $+x$ ($\hat c = +\hat i$), $\hat B = +\hat j$.
4. $\hat E = \hat B \times \hat c = \hat j \times \hat i = -\hat k$.
5. $E_0 = c B_0 = (3 \times 10^8)(4 \times 10^{-7}) = 120\ \text{V/m}$.
6. Hence $\vec E = -120\cos(4\pi \times 10^6 x - 1.2\pi \times 10^{15} t)\hat k\ \text{V/m}$.

### Try These (Topic 15.2)

1. **[Conceptual]** In a plane electromagnetic wave travelling through free space, the phase difference between the oscillating electric field $\vec E$ and magnetic field $\vec B$ is:
a) $0$
b) $\pi/4$
c) $\pi/2$
d) $\pi$

2. **[Conceptual]** An electromagnetic wave propagates along the $-y$ axis. If its magnetic field oscillates along the $+x$ axis, its electric field oscillates along:
a) $+z$
b) $-z$
c) $+y$
d) $-x$

3. **[Conceptual]** The wave expression $E_x = E_0 \sin(500 z + 1.5 \times 10^{11} t)$ represents a wave travelling along:
a) $+x$
b) $-x$
c) $+z$
d) $-z$

4. **[Conceptual]** Which of the following pairs of field vectors cannot exist together in a plane EM wave travelling along the $+z$ direction?
a) $(E_x, B_y)$
b) $(E_y, B_x)$
c) $(E_z, B_y)$
d) $(E_x \cos\theta + E_y\sin\theta, -B_x\sin\theta + B_y\cos\theta)$

5. **[Conceptual]** A plane EM wave in vacuum has peak magnetic field $B_0 = 2 \times 10^{-8}\ \text{T}$. The peak electric field $E_0$ is:
a) $0.6\ \text{V/m}$
b) $6\ \text{V/m}$
c) $60\ \text{V/m}$
d) $6.67 \times 10^{-17}\ \text{V/m}$

6. **[Conceptual]** The vector product $\vec E \times \vec B$ for a plane EM wave always points:
a) Along $\vec E$
b) Opposite to $\vec B$
c) Along the direction of wave propagation
d) Perpendicular to the direction of wave propagation

7. **[Conceptual]** For a plane EM wave described by $E_y = 30 \sin(\omega t - 2\pi x)$ (in SI units), the wavelength of the wave is:
a) $0.5\ \text{m}$
b) $1\ \text{m}$
c) $2\ \text{m}$
d) $2\pi\ \text{m}$

8. **[Conceptual]** If $\vec E \cdot \vec B$ is computed at any point in a plane EM wave in vacuum, its value is:
a) $E_0 B_0$
b) $E_0 B_0 / 2$
c) Zero
d) $c B_0^2$

9. **[Conceptual]** An EM wave has $\vec k = 3\hat i + 4\hat j$ (in suitable units). Which of the following can be a valid direction of its electric field $\vec E$?
a) $3\hat i + 4\hat j$
b) $4\hat i - 3\hat j$
c) $3\hat i - 4\hat j$
d) $\hat i + \hat j$

10. **[Conceptual]** In a plane EM wave travelling in vacuum, if the electric field at an instant is $E = 0$, the magnetic field at the exact same instant and point is:
a) Maximum
b) Half maximum
c) Zero
d) Equal to $E_0 / c$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** A plane electromagnetic wave is moving in free space with velocity $c = 3 \times 10^8\ \text{m/s}$ and its electric field is given as $\vec E = 54\sin(kz - \omega t)\hat j\ \text{V/m}$, where $\hat j$ is the unit vector along the $y$-axis. The magnetic field vector $\vec B$ of the wave is:
a) $+1.8 \times 10^{-7}\sin(kz - \omega t)\hat i\ \text{T}$
b) $1.4 \times 10^{-7}\sin(kz - \omega t)\hat k\ \text{T}$
c) $-1.8 \times 10^{-7}\sin(kz - \omega t)\hat i\ \text{T}$
d) $1.4 \times 10^{-7}\sin(kz - \omega t)\hat i\ \text{T}$

12. **[JEE Main 2026 Jan — 21 Jan Shift 1]** The electric field in a plane electromagnetic wave is given by $E_y = 69\sin[0.6 \times 10^3 x - 1.8 \times 10^{11} t]\ \text{V/m}$. The expression for the magnetic field associated with this electromagnetic wave is ____ T.
a) $B_z = 2.3 \times 10^{-7}\sin[0.6 \times 10^3 x - 1.8 \times 10^{11} t]$
b) $B_z = 2.3 \times 10^{-7}\sin[0.6 \times 10^3 x + 1.8 \times 10^{11} t]$
c) $B_y = 69\sin[0.6 \times 10^3 x + 1.8 \times 10^{11} t]$
d) $B_y = 2.3 \times 10^{-7}\sin[0.6 \times 10^3 x - 1.8 \times 10^{11} t]$

13. **[JEE Main 2025 Jan]** A plane electromagnetic wave of frequency $20\ \text{MHz}$ travels in free space along the $+x$ direction. At a particular point in space and time, the electric field vector of the wave is $E_y = 9.3\ \text{V m}^{-1}$. Then, the magnetic field vector of the wave at that point is:
a) $B_z = 6.2 \times 10^{-8}\ \text{T}$
b) $B_z = 3.1 \times 10^{-8}\ \text{T}$
c) $B_z = 1.55 \times 10^{-8}\ \text{T}$
d) $B_z = 9.3 \times 10^{-8}\ \text{T}$

14. **[JEE Main 2025 Jan]** A plane electromagnetic wave propagates along the $+x$ direction in free space. The components of the electric field $\vec E$ and magnetic field $\vec B$ vectors associated with the wave in Cartesian frame are:
a) $E_x, B_y$
b) $E_y, B_z$
c) $E_z, B_y$
d) $E_y, B_x$

15. **[JEE Main 2025 Jan]** The magnetic field of an E.M. wave is given by $\vec B = \left(\frac{\sqrt{3}}{2}\hat i + \frac{1}{2}\hat j\right)30\sin\left[\omega\left(t - \frac{z}{c}\right)\right]$ (S.I. units). The corresponding electric field in S.I. units is:
a) $\vec E = \left(\frac{1}{2}\hat i - \frac{\sqrt{3}}{2}\hat j\right)30c\sin\left[\omega\left(t - \frac{z}{c}\right)\right]$
b) $\vec E = \left(\frac{3}{4}\hat i + \frac{1}{4}\hat j\right)30c\cos\left[\omega\left(t - \frac{z}{c}\right)\right]$
c) $\vec E = \left(\frac{1}{2}\hat i + \frac{\sqrt{3}}{2}\hat j\right)30c\sin\left[\omega\left(t + \frac{z}{c}\right)\right]$
d) $\vec E = \left(\frac{\sqrt{3}}{2}\hat i - \frac{1}{2}\hat j\right)30c\sin\left[\omega\left(t + \frac{z}{c}\right)\right]$

### Answer Key (Topic 15.2)

1. a
2. b
3. d
4. c
5. b
6. c
7. b
8. c
9. b
10. c
11. c
12. a
13. b
14. b
15. a

### Step-by-Step Solutions (Topic 15.2)

1. **a:** In free space, $\vec E$ and $\vec B$ oscillate strictly in phase (phase difference $= 0$).
2. **b:** $\hat E = \hat B \times \hat c = \hat i \times (-\hat j) = -\hat k$ (along $-z$).
3. **d:** Same sign between $500z$ and $1.5 \times 10^{11}t$ implies propagation in the negative $z$-direction ($-z$).
4. **c:** A transverse wave propagating along $+z$ cannot have any $z$-component ($E_z = 0$).
5. **b:** $E_0 = c B_0 = (3 \times 10^8)(2 \times 10^{-8}) = 6\ \text{V/m}$.
6. **c:** By Poynting's rule, $\vec E \times \vec B$ points along the direction of propagation $\hat c$.
7. **b:** Comparing with $\sin(\omega t - kx)$, $k = 2\pi\ \text{m}^{-1} \implies \lambda = \frac{2\pi}{k} = 1\ \text{m}$.
8. **c:** Because $\vec E \perp \vec B$ at every point and instant, their dot product is strictly zero.
9. **b:** $\vec E$ must satisfy $\vec E \cdot \vec k = 0$. Checking: $(4)(3) + (-3)(4) = 12 - 12 = 0$.
10. **c:** Because $\vec E$ and $\vec B$ are in phase, $E = cB$, so $E = 0 \implies B = 0$.
11. **c:** $B_0 = \frac{E_0}{c} = \frac{54}{3 \times 10^8} = 1.8 \times 10^{-7}\ \text{T}$. Wave moves along $+z$ ($\hat c = \hat k$) with $\hat E = \hat j$. Thus $\hat B = \hat c \times \hat E = \hat k \times \hat j = -\hat i$, giving $\vec B = -1.8 \times 10^{-7}\sin(kz - \omega t)\hat i\ \text{T}$.
12. **a:** Wave travels along $+x$ ($kx - \omega t$), $\hat E = \hat j \implies \hat B = \hat i \times \hat j = +\hat k$. Amplitude $B_0 = 69 / (3 \times 10^8) = 2.3 \times 10^{-7}\ \text{T}$, same phase argument.
13. **b:** $B_z = \frac{E_y}{c} = \frac{9.3}{3 \times 10^8} = 3.1 \times 10^{-8}\ \text{T}$ (and $\hat i \times \hat j = +\hat k$).
14. **b:** Along $+x$, valid orthogonal transverse pairs are $(E_y, B_z)$ or $(E_z, B_y)$ with $\hat E \times \hat B = +\hat i$; checking: $\hat j \times \hat k = +\hat i$ matches $(E_y, B_z)$.
15. **a:** Wave moves along $+z$ ($\hat c = \hat k$), $E_0 = 30c$, same $\sin[\omega(t-z/c)]$ phase. Direction: $\hat E = \hat B \times \hat c = \left(\frac{\sqrt{3}}{2}\hat i + \frac{1}{2}\hat j\right) \times \hat k = \frac{\sqrt{3}}{2}(-\hat j) + \frac{1}{2}\hat i = \frac{1}{2}\hat i - \frac{\sqrt{3}}{2}\hat j$.

---

## Topic 15.3: Speed of EM Waves, Refractive Index, Energy Density & Intensity

### Full Detailed Explanation

#### Everyday Intuition

Why does sunlight warm your skin across 150 million km of empty space? Because every cubic metre of sunlight contains stored electrical and magnetic energy moving at $3 \times 10^8\ \text{m/s}$! Think of an EM wave like a fast freight train carrying **two identical cargo boxes** in every metre of track: one box holds electric energy ($u_E$) and the second box holds magnetic energy ($u_B$). Both boxes are **always equal in size**.

And when that light beam enters glass or water instead of vacuum, the material's atoms tug on the electric and magnetic fields, increasing $\epsilon$ and $\mu$—which slows the train down by the refractive index $n$!

#### Step-by-Step Concept Mechanism

1. **Speed of EM Waves in Vacuum & Material Media:**
   - Maxwell combined Faraday's and Ampere-Maxwell's laws to derive the exact wave speed in vacuum:
     $$c = \frac{1}{\sqrt{\mu_0 \epsilon_0}} = 3 \times 10^8\ \text{m/s}$$
     where $\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$ and $\epsilon_0 = 8.85 \times 10^{-12}\ \text{F/m}$.
   - In a linear homogeneous medium with permeability $\mu = \mu_0 \mu_r$ and permittivity $\epsilon = \epsilon_0 \epsilon_r$:
     $$v = \frac{1}{\sqrt{\mu \epsilon}} = \frac{1}{\sqrt{\mu_0 \mu_r \epsilon_0 \epsilon_r}} = \frac{c}{\sqrt{\mu_r \epsilon_r}}$$
   - Comparing with $v = c/n$, the **refractive index** of the medium is:
     $$n = \frac{c}{v} = \sqrt{\mu_r \epsilon_r}$$
   - For a **non-magnetic** medium ($\mu_r = 1$), $n = \sqrt{\epsilon_r} = \sqrt{K}$, so dielectric constant $K = \epsilon_r = n^2$.
   - When an EM wave enters a medium from vacuum, its **frequency $f$ stays constant**, while speed and wavelength scale down: $\lambda_{\text{med}} = \frac{\lambda_0}{n}$.

2. **Electric & Magnetic Energy Density (Equal Sharing!):**
   - Instantaneous energy densities (energy per unit volume, $\text{J/m}^3$):
     $$u_E = \frac{1}{2}\epsilon_0 E^2, \qquad u_B = \frac{B^2}{2\mu_0}$$
   - Substitute $E = cB$ and $c^2 = \frac{1}{\mu_0 \epsilon_0}$:
     $$u_E = \frac{1}{2}\epsilon_0 (c^2 B^2) = \frac{1}{2}\epsilon_0 \frac{B^2}{\mu_0 \epsilon_0} = \frac{B^2}{2\mu_0} = u_B$$
   - Thus electric and magnetic fields share the wave's energy **strictly equally** ($50\%$ each) both instantaneously and on average!
   - **Time-averaged energy densities** (since $\langle \sin^2 \rangle = \frac{1}{2}$ and $E_{\text{rms}} = E_0/\sqrt{2}$):
     $$\langle u_E \rangle = \frac{1}{4}\epsilon_0 E_0^2 = \frac{1}{2}\epsilon_0 E_{\text{rms}}^2, \qquad \langle u_B \rangle = \frac{B_0^2}{4\mu_0} = \frac{B_{\text{rms}}^2}{2\mu_0}$$
   - **Total average energy density:**
     $$u_{\text{avg}} = \langle u_E \rangle + \langle u_B \rangle = \frac{1}{2}\epsilon_0 E_0^2 = \epsilon_0 E_{\text{rms}}^2 = \frac{B_0^2}{2\mu_0} = \frac{B_{\text{rms}}^2}{\mu_0}$$
   - Notice: total energy inside a cylinder of cross-section $A$ and length $L$ (volume $V = AL$) is $U = u_{\text{avg}} V = \frac{1}{2}\epsilon_0 E_0^2 \cdot \pi R^2 L$.

3. **Intensity ($I$) & Poynting Vector ($\vec S$):**
   - Intensity is the average power crossing unit area perpendicular to wave propagation ($\text{W/m}^2$):
     $$I = u_{\text{avg}} \cdot c = \frac{1}{2}\epsilon_0 c E_0^2 = \epsilon_0 c E_{\text{rms}}^2 = \frac{c B_0^2}{2\mu_0} = \frac{1}{2}\epsilon_0 c^3 B_0^2 = \frac{E_0 B_0}{2\mu_0}$$
   - Introducing the **impedance of free space** $Z_0 = \sqrt{\frac{\mu_0}{\epsilon_0}} \approx 377\ \Omega$ ($\approx 120\pi\ \Omega$):
     $$I = \frac{E_0^2}{2 Z_0} = \frac{E_{\text{rms}}^2}{Z_0}$$
   - Instantaneous energy flux density is given by the **Poynting vector**:
     $$\vec S = \frac{1}{\mu_0}(\vec E \times \vec B), \qquad I = \langle |\vec S| \rangle$$
   - For an isotropic **point source** of total power $P$ and efficiency $\eta$ at distance $r$:
     $$I = \frac{\eta P}{4\pi r^2} \implies E_0 \propto \frac{\sqrt{\eta P}}{r}$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr153" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">EM Wave Energy Cylinder &amp; Equal Electric-Magnetic Energy Partition</text>
  <!-- Left: Energy density pie/bar split -->
  <rect x="48" y="60" width="110" height="60" rx="4" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="2"/>
  <text x="103" y="86" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">&lt;uE&gt; = 50%</text>
  <text x="103" y="106" text-anchor="middle" font-size="10.5" fill="currentColor">(1/4) ε0 E0²</text>
  <rect x="48" y="128" width="110" height="60" rx="4" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="2"/>
  <text x="103" y="154" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563EB">&lt;uB&gt; = 50%</text>
  <text x="103" y="174" text-anchor="middle" font-size="10.5" fill="currentColor">B0² / (4μ0)</text>
  <text x="103" y="210" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">u_avg = (1/2) ε0 E0²</text>
  <!-- Right: Swept cylinder of volume A * c dt -->
  <ellipse cx="290" cy="122" rx="22" ry="52" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="2"/>
  <line x1="290" y1="70" x2="530" y2="70" stroke="#B8860B" stroke-width="2"/>
  <line x1="290" y1="174" x2="530" y2="174" stroke="#B8860B" stroke-width="2"/>
  <ellipse cx="530" cy="122" rx="22" ry="52" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="2"/>
  <text x="290" y="126" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">Area A</text>
  <line x1="355" y1="122" x2="480" y2="122" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr153)"/>
  <text x="418" y="112" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Speed c = 1/√(μ0 ε0)</text>
  <text x="410" y="192" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">Length = c · Δt  =&gt;  Volume = A · c · Δt</text>
  <text x="410" y="212" text-anchor="middle" font-size="10.5" fill="#64748B">Intensity I = Energy / (A · Δt) = u_avg · c = (1/2) ε0 c E0² = E0² / (2 Z0)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Vacuum speed & free-space impedance:** $c = \frac{1}{\sqrt{\mu_0 \epsilon_0}} \approx 3 \times 10^8\ \text{m/s}$, $Z_0 = \sqrt{\frac{\mu_0}{\epsilon_0}} \approx 377\ \Omega$.
- **Medium speed & refractive index:** $v = \frac{c}{\sqrt{\mu_r \epsilon_r}}$, $n = \sqrt{\mu_r \epsilon_r}$ (for non-magnetic media, $n = \sqrt{\epsilon_r}$).
- **Average electric / magnetic / total energy density:**
  $$\langle u_E \rangle = \langle u_B \rangle = \frac{1}{4}\epsilon_0 E_0^2 = \frac{B_0^2}{4\mu_0}, \qquad u_{\text{avg}} = \frac{1}{2}\epsilon_0 E_0^2 = \frac{B_0^2}{2\mu_0}$$
- **Intensity:** $I = \frac{1}{2}\epsilon_0 c E_0^2 = \frac{1}{2}\epsilon_0 c^3 B_0^2 = \frac{E_0^2}{2 Z_0} = \frac{P_{\text{eff}}}{4\pi r^2}$ (point source).
- **Extracting $E_0$ from $I$:** $E_0 = \sqrt{\frac{2I}{\epsilon_0 c}}$, unit $\text{N C}^{-1}$ (or $\text{V m}^{-1}$).

#### Common Mistakes & Traps

- **Trap 1: Factor of 2 mistake between $\langle u_E \rangle$ and $u_{\text{avg}}$.** Total average energy density is $\frac{1}{2}\epsilon_0 E_0^2$ (NOT $\frac{1}{4}\epsilon_0 E_0^2$, which is only the electric half; and NOT $\epsilon_0 E_0^2$, which forgets the average of $\sin^2$!).
- **Trap 2: Forgetting $\mu_r$ in refractive index.** Only assume $n = \sqrt{\epsilon_r}$ when the problem explicitly says non-magnetic ($\mu_r = 1$).
- **Trap 3: Mixing $E_{\text{rms}}$ and $E_0$ in intensity.** Use $\frac{1}{2}\epsilon_0 c E_0^2$ for peak $E_0$, and $\epsilon_0 c E_{\text{rms}}^2$ (no $1/2$!) for rms $E_{\text{rms}}$.
- **Trap 4: Forgetting bulb efficiency $\eta$.** If a $1000\ \text{W}$ bulb has $1.25\%$ efficiency, only $P_{\text{eff}} = 12.5\ \text{W}$ becomes EM radiation!

#### JEE Main Speed Shortcuts

- **Direct $B_0$ from $I$:** Remember $\frac{1}{\mu_0} = \epsilon_0 c^2$, so $I = \frac{c B_0^2}{2\mu_0} = \frac{1}{2}\epsilon_0 c^3 B_0^2$. Computing $\frac{1}{2}\epsilon_0 c \approx 1.327 \times 10^{-3}\ \Omega^{-1} = \frac{1}{754}$ makes $E_0 = \sqrt{754\, I}$ super fast!
- **Cylinder energy scaling:** For constant total energy in a cylinder of fixed length $L$, $E_0^2 R^2 = \text{constant} \implies E_0 \propto 1/R \propto 1/d$. Half the diameter $\implies$ double $E_0$!

### Solved Examples (Topic 15.3)

#### Example 1
Find the average energy density and intensity of a plane EM wave in vacuum whose peak electric field is $E_0 = 100\ \text{V/m}$. ($\epsilon_0 = 8.85 \times 10^{-12}\ \text{F/m}$)

**Solution:**
1. Total average energy density:
   $$u_{\text{avg}} = \frac{1}{2}\epsilon_0 E_0^2 = \frac{1}{2}(8.85 \times 10^{-12})(100)^2 = 4.425 \times 10^{-8}\ \text{J/m}^3$$
2. Intensity:
   $$I = u_{\text{avg}} \cdot c = (4.425 \times 10^{-8})(3 \times 10^8) = 13.275\ \text{W/m}^2$$

#### Example 2
An EM wave of frequency $10\ \text{GHz}$ travels in a medium with $\epsilon_r = 4$ and $\mu_r = 2.25$. Calculate its speed and wavelength inside the medium.

**Solution:**
1. Refractive index: $n = \sqrt{\mu_r \epsilon_r} = \sqrt{2.25 \times 4} = \sqrt{9} = 3$.
2. Speed in medium: $v = \frac{c}{n} = \frac{3 \times 10^8}{3} = 10^8\ \text{m/s}$.
3. Wavelength: $\lambda = \frac{v}{f} = \frac{10^8}{10 \times 10^9} = 10^{-2}\ \text{m} = 1\ \text{cm}$.

#### Example 3
A $100\ \text{W}$ isotropic point source converts $5\%$ of its electrical power into visible light. Find the peak electric field at a distance of $2\ \text{m}$ from the source. (Use $\frac{1}{4\pi\epsilon_0} = 9 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$)

**Solution:**
1. Effective radiated power: $P_{\text{eff}} = 0.05 \times 100 = 5\ \text{W}$.
2. Intensity at $r = 2\ \text{m}$: $I = \frac{P_{\text{eff}}}{4\pi r^2} = \frac{1}{2}\epsilon_0 c E_0^2$.
3. Rearrange: $E_0^2 = \frac{2 P_{\text{eff}}}{4\pi \epsilon_0 c r^2} = \frac{2(5)(9 \times 10^9)}{(3 \times 10^8)(4)} = \frac{90 \times 10^9}{1.2 \times 10^9} = 75$.
4. Thus $E_0 = \sqrt{75} = 5\sqrt{3} \approx 8.66\ \text{V/m}$.

#### Example 4
The electric field amplitude of sunlight hitting Earth's upper atmosphere is about $1000\ \text{V/m}$. Find the rms magnetic field and the solar intensity (solar constant estimate). ($\epsilon_0 = 8.85 \times 10^{-12}\ \text{F/m}$)

**Solution:**
1. $B_0 = \frac{E_0}{c} = \frac{1000}{3 \times 10^8} = 3.33 \times 10^{-6}\ \text{T}$.
2. $B_{\text{rms}} = \frac{B_0}{\sqrt{2}} = \frac{3.33}{\sqrt{2}} \times 10^{-6} \approx 2.36 \times 10^{-6}\ \text{T}$.
3. Intensity: $I = \frac{1}{2}\epsilon_0 c E_0^2 = \frac{1}{2}(8.85 \times 10^{-12})(3 \times 10^8)(10^6) \approx 1327.5\ \text{W/m}^2$.

#### Example 5
Inside a vacuum tube, a plane EM wave carries $1.106 \times 10^{-10}\ \text{J}$ of total energy in a volume of $20\ \text{cm}^3$. Find the amplitude of the oscillating magnetic field. ($\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$)

**Solution:**
1. Volume $V = 20 \times 10^{-6}\ \text{m}^3 = 2 \times 10^{-5}\ \text{m}^3$.
2. Average energy density: $u_{\text{avg}} = \frac{U}{V} = \frac{1.106 \times 10^{-10}}{2 \times 10^{-5}} = 5.53 \times 10^{-6}\ \text{J/m}^3$.
3. Use $u_{\text{avg}} = \frac{B_0^2}{2\mu_0}$:
   $$B_0^2 = 2\mu_0 u_{\text{avg}} = 2(4\pi \times 10^{-7})(5.53 \times 10^{-6}) \approx 1.39 \times 10^{-11}$$
4. Therefore $B_0 \approx 3.73 \times 10^{-6}\ \text{T}$.

### Try These (Topic 15.3)

1. **[Conceptual]** The dimensional formula of $\frac{1}{\sqrt{\mu_0 \epsilon_0}}$ is identical to that of:
a) Acceleration
b) Velocity
c) Frequency
d) Impedance

2. **[Conceptual]** The ratio of average electric energy density to average magnetic energy density in a plane EM wave travelling in vacuum is:
a) $1 : 1$
b) $c : 1$
c) $1 : c$
d) $2 : 1$

3. **[Conceptual]** The SI unit of the impedance of free space $\sqrt{\mu_0 / \epsilon_0}$ is:
a) Tesla
b) Henry
c) Ohm
d) Farad

4. **[Conceptual]** When an electromagnetic wave moves from vacuum into a transparent dielectric medium of refractive index $n = 2$, which quantity remains unchanged?
a) Speed
b) Wavelength
c) Frequency
d) Amplitude of $\vec E$ for fixed $I$

5. **[Conceptual]** If the peak electric field of an EM wave is doubled, its average intensity increases by a factor of:
a) $\sqrt{2}$
b) $2$
c) $4$
d) $8$

6. **[Conceptual]** The intensity of radiation from an isotropic point source at distance $r$ falls off as $1/r^2$. The amplitude of the electric field $E_0$ therefore varies as:
a) $1/r^2$
b) $1/r$
c) $1/\sqrt{r}$
d) Constant

7. **[Conceptual]** What is the approximate numerical value of the impedance of free space $Z_0 = \sqrt{\mu_0 / \epsilon_0}$?
a) $120\ \Omega$
b) $377\ \Omega$
c) $8.85\ \Omega$
d) $3 \times 10^8\ \Omega$

8. **[Conceptual]** A non-magnetic dielectric has relative permittivity $\epsilon_r = 2.25$. The speed of light in this medium is:
a) $1.33 \times 10^8\ \text{m/s}$
b) $2.0 \times 10^8\ \text{m/s}$
c) $2.25 \times 10^8\ \text{m/s}$
d) $4.5 \times 10^8\ \text{m/s}$

9. **[Conceptual]** The Poynting vector $\vec S = \frac{1}{\mu_0}(\vec E \times \vec B)$ has SI units of:
a) $\text{J/m}^3$
b) $\text{W/m}^2$
c) $\text{N/m}^2$
d) $\text{V/m}$

10. **[Conceptual]** If the rms value of the electric field in a laser beam is $E_{\text{rms}} = 300\ \text{V/m}$, the rms magnetic field is:
a) $10^{-6}\ \text{T}$
b) $1.41 \times 10^{-6}\ \text{T}$
c) $0.71 \times 10^{-6}\ \text{T}$
d) $9 \times 10^{10}\ \text{T}$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** The equation of the electric field of an electromagnetic wave propagating through free space is given by $E = \sqrt{377}\sin(6.27 \times 10^3 t - 2.09 \times 10^{-5} x)\ \text{N/C}$. The average power (intensity) of the electromagnetic wave is $\left(\frac{1}{\alpha}\right)\ \text{W/m}^2$. The value of $\alpha$ is ____. (Take $\sqrt{\mu_0/\epsilon_0} = 377$ in SI units)
a) $1$
b) $2$
c) $4$
d) $377$

12. **[JEE Main 2026 Jan — 22 Jan Shift 2]** A laser beam has intensity of $4.0 \times 10^{14}\ \text{W/m}^2$. The amplitude of the magnetic field associated with the beam is ____ T. (Take $\epsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N}\cdot\text{m}^2)$ and $c = 3 \times 10^8\ \text{m/s}$)
a) $18.3$
b) $1.83$
c) $5.5$
d) $2.0$

13. **[JEE Main 2026 Jan — 22 Jan Shift 1]** The electric field of a plane electromagnetic wave, travelling in an unknown non-magnetic medium, is given by $E_y = 20\sin(3 \times 10^6 x - 4.5 \times 10^{14} t)\ \text{V/m}$ (in SI units). The dielectric constant of the medium is ____. (speed of light in free space is $3 \times 10^8\ \text{m/s}$)
a) $1.5$
b) $2$
c) $4$
d) $9$

14. **[JEE Main 2026 Jan — 23 Jan Shift 2]** The ratio of speeds of electromagnetic waves in vacuum and a medium having dielectric constant $k = 3$ and permeability $\mu = 2\mu_0$ is ($\mu_0 =$ permeability of vacuum):
a) $36 : 1$
b) $3 : 2$
c) $6 : 1$
d) $\sqrt{6} : 1$

15. **[JEE Main 2026 Jan — 28 Jan Shift 1]** The electric field of an electromagnetic wave travelling through a medium is given by $\vec E(x,t) = 25\sin(2.0 \times 10^{15} t - 10^7 x)\hat n$. Then the refractive index of the medium is ____. (All measurements are in SI units)
a) $1.5$
b) $1.2$
c) $1.7$
d) $2$

### Answer Key (Topic 15.3)

1. b
2. a
3. c
4. c
5. c
6. b
7. b
8. b
9. b
10. a
11. b
12. b
13. c
14. d
15. a

### Step-by-Step Solutions (Topic 15.3)

1. **b:** $c = 1/\sqrt{\mu_0 \epsilon_0}$, which is the speed of light in vacuum ($[LT^{-1}]$).
2. **a:** $\langle u_E \rangle = \langle u_B \rangle$, so their ratio is strictly $1 : 1$.
3. **c:** $\sqrt{\mu_0/\epsilon_0} = E/H$ has unit $(\text{V/m})/(\text{A/m}) = \text{V/A} = \Omega$ (Ohm).
4. **c:** Frequency is fixed by the source and never changes on refraction across a boundary.
5. **c:** Since $I \propto E_0^2$, doubling $E_0$ multiplies $I$ by $2^2 = 4$.
6. **b:** $I \propto E_0^2$ and $I \propto 1/r^2$, giving $E_0 \propto 1/r$.
7. **b:** $\sqrt{(4\pi \times 10^{-7})/(8.85 \times 10^{-12})} \approx 120\pi \approx 377\ \Omega$.
8. **b:** $n = \sqrt{2.25} = 1.5 \implies v = c/1.5 = (3 \times 10^8)/1.5 = 2.0 \times 10^8\ \text{m/s}$.
9. **b:** Poynting vector represents power per unit area (energy flux density), measured in $\text{W/m}^2$.
10. **a:** $B_{\text{rms}} = E_{\text{rms}}/c = 300/(3 \times 10^8) = 10^{-6}\ \text{T}$.
11. **b:** $E_0 = \sqrt{377}\ \text{N/C}$ and $Z_0 = 377\ \Omega$. Thus $I_{\text{avg}} = \frac{E_0^2}{2 Z_0} = \frac{377}{2 \times 377} = \frac{1}{2}\ \text{W/m}^2$, giving $\alpha = 2$.
12. **b:** $I = \frac{1}{2}\epsilon_0 c^3 B_0^2 \implies B_0 = \sqrt{\frac{2I}{\epsilon_0 c^3}} = \sqrt{\frac{8.0 \times 10^{14}}{8.85 \times 10^{-12} \times 2.7 \times 10^{25}}} = \sqrt{\frac{8.0}{2.39}} \approx \sqrt{3.35} \approx 1.83\ \text{T}$.
13. **c:** $k = 3 \times 10^6$, $\omega = 4.5 \times 10^{14}$, so $v = \frac{\omega}{k} = 1.5 \times 10^8\ \text{m/s}$. Refractive index $n = c/v = 2$. For non-magnetic medium, $\epsilon_r = n^2 = 4$.
14. **d:** $v = \frac{1}{\sqrt{\mu\epsilon}} = \frac{1}{\sqrt{2\mu_0 \cdot 3\epsilon_0}} = \frac{c}{\sqrt{6}} \implies c : v = \sqrt{6} : 1$.
15. **a:** $v = \frac{\omega}{k} = \frac{2.0 \times 10^{15}}{10^7} = 2.0 \times 10^8\ \text{m/s}$. Thus $n = \frac{c}{v} = \frac{3.0 \times 10^8}{2.0 \times 10^8} = 1.5$.

---
## Topic 15.4: Linear Momentum, Radiation Pressure & Interaction of EM Waves with Charges

### Full Detailed Explanation

#### Everyday Intuition

Light has **zero rest mass**, so students are often surprised to learn that sunlight actually **pushes** on things! A comet's glowing tail always curves *away* from the Sun because sunlight continuously hits tiny dust grains and shoves them outward. Space agencies even build giant mirror-like **solar sails** that surf purely on the gentle push of sunlight with zero rocket fuel!

Why can massless light push you? Because an electromagnetic wave carries **linear momentum** $p = U/c$. Whenever it slams into a wall and gets absorbed (like a lump of clay stopping on a wall) or bounces back (like a rubber ball rebounding off a wall), momentum changes—and Newton's second law guarantees a force $F = \Delta p / \Delta t$, creating **radiation pressure**!

#### Step-by-Step Concept Mechanism

1. **Momentum Carried by an EM Wave:**
   - Although a photon has **zero rest mass** ($m_0 = 0$), relativity links energy $U$ and momentum $p$ for massless radiation as:
     $$p = \frac{U}{c}$$
   - For a single photon of frequency $f$ and wavelength $\lambda$, $U = hf = \frac{hc}{\lambda}$, so $p = \frac{h}{\lambda}$.
   - In a transparent medium of refractive index $n$ where wave speed is $v = c/n$, the momentum delivered by energy $U$ is:
     $$p_{\text{med}} = \frac{U}{v} = \frac{n U}{c}$$

2. **Force & Radiation Pressure at Normal Incidence:**
   - Consider a parallel beam of intensity $I$ falling **normally** on a flat area $A$ for time $\Delta t$. Total incident energy is $U = I A \Delta t$.
   - **Case A — Completely Absorbing Surface** (black body, reflectance $R = 0$):
     - Wave stops dead: $\Delta p = p_i = \frac{U}{c} = \frac{I A \Delta t}{c}$.
     - Force: $F = \frac{\Delta p}{\Delta t} = \frac{IA}{c}$.
     - Radiation pressure:
       $$P_{\text{abs}} = \frac{F}{A} = \frac{I}{c} = u_{\text{avg}} = \frac{1}{2}\epsilon_0 E_0^2$$
     - In a medium of refractive index $n$: $P_{\text{abs}} = \frac{I}{v} = \frac{n I}{c}$.
   - **Case B — Perfectly Reflecting Surface** (ideal mirror, reflectance $R = 1$):
     - Wave reverses direction from $+p_i$ to $-p_i$: $\Delta p = 2 p_i = \frac{2U}{c}$.
     - Force: $F = \frac{2IA}{c}$.
     - Radiation pressure:
       $$P_{\text{ref}} = \frac{2I}{c} = 2 u_{\text{avg}} = \epsilon_0 E_0^2$$
     - In a medium of refractive index $n$: $P_{\text{ref}} = \frac{2nI}{c}$.
   - **Case C — Partially Reflecting Surface** (reflectance $R$, absorptance $1 - R$):
     $$P = (1 + R)\frac{I}{c}$$

3. **Force & Radiation Pressure at Oblique Incidence (Angle $\theta$ with Normal):**
   - Only the component of momentum perpendicular to the surface changes, and the intercepted beam area shrinks to $A_{\perp} = A\cos\theta$:
     $$P_{\text{abs}} = \frac{I}{c}\cos^2\theta, \qquad P_{\text{ref}} = \frac{2I}{c}\cos^2\theta$$

4. **Lorentz Force on a Charge Inside an EM Wave:**
   - A charge $q$ moving at velocity $\vec v$ inside a plane EM wave feels the full Lorentz force:
     $$\vec F = q\vec E + q(\vec v \times \vec B)$$
   - Electric force amplitude: $F_E = q E_0$.
   - Maximum magnetic force amplitude (when $\vec v \perp \vec B$): $F_{B,\max} = q v B_0 = q \left(\frac{v}{c}\right) E_0$.
   - **Key comparison:** Because ordinary particle speeds satisfy $v \ll c$, the magnetic force $F_B$ is tiny compared to the electric force $F_E$—so electric field drives almost all light-matter oscillation! Still, $\vec F_B = q(\vec v \times \vec B)$ is exactly what pushes electrons *forward* along $\vec c$ to generate radiation pressure!

5. **Reflecting a Plane EM Wave Off a Perfect Conductor:**
   - When $\vec E_i = E_0 \cos(kz - \omega t)\hat i$ hits a perfectly reflecting wall at $z = a$, the boundary condition $E_{\text{total}} = 0$ flips the electric field phase by $\pi$ and reverses propagation direction:
     $$\vec E_r = -E_0 \cos(kz + \omega t)\hat i \quad (\text{magnitude } E_0, \text{ travelling along } -z)$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr154r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr154b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr154g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Radiation Pressure: Complete Absorption vs Perfect Reflection</text>
  <!-- Left panel: Absorber -->
  <text x="160" y="48" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Black Absorber (R = 0)</text>
  <rect x="200" y="65" width="22" height="115" fill="#64748B" fill-opacity="0.6" stroke="currentColor" stroke-width="2"/>
  <line x1="65" y1="95" x2="195" y2="95" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr154r)"/>
  <line x1="65" y1="125" x2="195" y2="125" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr154r)"/>
  <line x1="65" y1="155" x2="195" y2="155" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr154r)"/>
  <text x="128" y="84" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">pi = U / c</text>
  <line x1="226" y1="122" x2="262" y2="122" stroke="#0F9D58" stroke-width="2.5" marker-end="url(#arr154g)"/>
  <text x="160" y="202" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">Δp = U/c  =&gt;  P_abs = I / c</text>
  <text x="160" y="220" text-anchor="middle" font-size="10.5" fill="#64748B">(In medium n: P_abs = nI / c)</text>
  <!-- Divider -->
  <line x1="320" y1="45" x2="320" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right panel: Mirror -->
  <text x="480" y="48" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Ideal Mirror (R = 1)</text>
  <rect x="520" y="65" width="16" height="115" fill="#B8860B" fill-opacity="0.35" stroke="#B8860B" stroke-width="2"/>
  <line x1="380" y1="98" x2="515" y2="98" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr154r)"/>
  <text x="442" y="88" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">pi = +U / c</text>
  <line x1="515" y1="145" x2="380" y2="145" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr154b)"/>
  <text x="442" y="164" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">pf = -U / c</text>
  <line x1="540" y1="122" x2="590" y2="122" stroke="#0F9D58" stroke-width="2.5" marker-end="url(#arr154g)"/>
  <text x="480" y="202" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">Δp = 2U/c  =&gt;  P_ref = 2I / c</text>
  <text x="480" y="220" text-anchor="middle" font-size="10.5" fill="#64748B">(Also P_ref = ε0 E0² in vacuum)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Momentum of EM wave energy $U$:** $p = \frac{U}{c}$ (vacuum), $p = \frac{U}{v} = \frac{nU}{c}$ (medium of refractive index $n$).
- **Radiation pressure (normal incidence):**
  - Complete absorption: $P_{\text{abs}} = \frac{I}{c} = \frac{1}{2}\epsilon_0 E_0^2$ (in medium $n$: $\frac{nI}{c}$).
  - Perfect reflection: $P_{\text{ref}} = \frac{2I}{c} = \epsilon_0 E_0^2$ (in medium $n$: $\frac{2nI}{c}$).
  - Partial reflection (reflectance $R$): $P = (1 + R)\frac{I}{c}$.
- **Radiation force on flat area $A$ (normal):** $F = P A$.
- **Oblique incidence ($\theta$ from normal):** multiply normal pressure by $\cos^2\theta$.
- **Maximum magnetic force on moving charge $q$:** $F_{B,\max} = q v B_0 = \frac{q v E_0}{c}$.

#### Common Mistakes & Traps

- **Trap 1: Thinking massless waves have zero momentum.** Rest mass is zero, NOT momentum! Always remember $p = U/c$.
- **Trap 2: Mixing up radiation pressure and force.** Notice radiation *pressure* $P = 2I/c$ does **NOT** depend on area $A$ or exposure time $t$ (as long as the beam intensity is steady)! Questions often give area $100\ \text{cm}^2$ and time $10\ \text{min}$ as pure distractors when asking for pressure.
- **Trap 3: Forgetting the refractive index $n$** when an object is submerged in a medium of index $n$ ($P = nI/c$, not $I/c$).
- **Trap 4: Using $2I/c$ for absorption or $I/c$ for reflection.** Always check the surface keyword: *absorbed* ($\times 1$) vs *perfectly reflecting* ($\times 2$).

#### JEE Main Speed Shortcuts

- **Mirror shortcut:** For a perfectly reflecting wall in vacuum, $P = \frac{2I}{c} = \frac{2}{c}\left(\frac{1}{2}\epsilon_0 c E_0^2\right) = \epsilon_0 E_0^2$ — $c$ cancels out completely!
- **Charge magnetic force shortcut:** Never forget $B_0 = E_0/c$, so $F_{B,\max} = q E_0 \cdot (v/c)$ in one single fraction.

### Solved Examples (Topic 15.4)

#### Example 1
A laser beam of power $30\ \text{mW}$ falls normally on a perfectly absorbing black disc for $10\ \text{s}$. Find the total momentum transferred to the disc and the average force exerted.

**Solution:**
1. Total energy transferred: $U = P \cdot t = (30 \times 10^{-3})(10) = 0.3\ \text{J}$.
2. Total momentum transferred: $p = \frac{U}{c} = \frac{0.3}{3 \times 10^8} = 10^{-9}\ \text{kg}\cdot\text{m/s}$.
3. Average force: $F = \frac{P}{c} = \frac{30 \times 10^{-3}}{3 \times 10^8} = 10^{-10}\ \text{N}$.

#### Example 2
Sunlight of intensity $1350\ \text{W/m}^2$ falls normally on a perfectly reflecting solar sail of area $20\ \text{m}^2$. Find the radiation pressure and total thrust on the sail.

**Solution:**
1. Radiation pressure: $P_{\text{ref}} = \frac{2I}{c} = \frac{2(1350)}{3 \times 10^8} = 9 \times 10^{-6}\ \text{N/m}^2$.
2. Total thrust: $F = P_{\text{ref}} A = (9 \times 10^{-6})(20) = 1.8 \times 10^{-4}\ \text{N}$.

#### Example 3
A flat surface reflects $40\%$ of incident light of intensity $I = 600\ \text{W/m}^2$ and absorbs the remaining $60\%$ at normal incidence in air. Calculate the radiation pressure on the surface.

**Solution:**
1. Reflectance $R = 0.4$.
2. $P = (1 + R)\frac{I}{c} = (1.4)\frac{600}{3 \times 10^8} = 1.4 \times 2 \times 10^{-6} = 2.8 \times 10^{-6}\ \text{N/m}^2$.

#### Example 4
A plane light beam of intensity $I = 900\ \text{W/m}^2$ strikes a perfectly reflecting mirror at an angle of $60^\circ$ with the normal. Find the radiation pressure exerted on the mirror.

**Solution:**
1. Oblique reflection pressure: $P = \frac{2I}{c}\cos^2\theta$.
2. With $\theta = 60^\circ$, $\cos 60^\circ = \frac{1}{2} \implies \cos^2 60^\circ = \frac{1}{4}$.
3. $P = \frac{2(900)}{3 \times 10^8}\left(\frac{1}{4}\right) = 6 \times 10^{-6} \times 0.25 = 1.5 \times 10^{-6}\ \text{N/m}^2$.

#### Example 5
A proton moves perpendicular to the direction of propagation of an EM wave ($E_0 = 600\ \text{V/m}$) with speed $v = 1.5 \times 10^6\ \text{m/s}$. Find the ratio of maximum magnetic force to maximum electric force on the proton, and the value of $F_{B,\max}$.

**Solution:**
1. Ratio: $\frac{F_{B,\max}}{F_{E,\max}} = \frac{q v B_0}{q E_0} = \frac{v}{c} = \frac{1.5 \times 10^6}{3 \times 10^8} = 5 \times 10^{-3} = \frac{1}{200}$.
2. $F_{E,\max} = e E_0 = (1.6 \times 10^{-19})(600) = 9.6 \times 10^{-17}\ \text{N}$.
3. $F_{B,\max} = \frac{F_{E,\max}}{200} = 4.8 \times 10^{-19}\ \text{N}$.

### Try These (Topic 15.4)

1. **[Conceptual]** The linear momentum carried by an electromagnetic wave of energy $U$ travelling in vacuum is:
a) $U c$
b) $U / c$
c) $U / c^2$
d) Zero, because photons have zero rest mass

2. **[Conceptual]** If an electromagnetic wave of intensity $I$ is completely absorbed by a surface at normal incidence in vacuum, the radiation pressure is:
a) $I/c$
b) $2I/c$
c) $I/(2c)$
d) $I c$

3. **[Conceptual]** A perfectly reflecting mirror receives light of intensity $I$ at normal incidence in air. Compared to a black absorber under identical light, the force on the mirror is:
a) Half as large
b) Equal
c) Twice as large
d) Four times as large

4. **[Conceptual]** What is the ratio of the radiation force on a perfectly reflecting mirror to that on a surface that reflects $50\%$ and absorbs $50\%$ of the same normally incident beam?
a) $2 : 1$
b) $4 : 3$
c) $3 : 2$
d) $1 : 1$

5. **[Conceptual]** In vacuum, a steady EM wave beam of intensity $I$ hits a black disc of area $A$ normally for time $t$. If the exposure time $t$ is doubled while $I$ and $A$ remain fixed, the radiation pressure on the disc:
a) Doubles
b) Halves
c) Quadruples
d) Remains unchanged

6. **[Conceptual]** Radiation pressure exerted by a plane EM wave in vacuum on a perfectly reflecting surface at normal incidence equals:
a) $\frac{1}{4}\epsilon_0 E_0^2$
b) $\frac{1}{2}\epsilon_0 E_0^2$
c) $\epsilon_0 E_0^2$
d) $2\epsilon_0 E_0^2$

7. **[Conceptual]** When a beam of light hits a perfectly absorbing plate at an angle of incidence $\theta$ (measured from the normal), the radiation pressure is proportional to:
a) $\sin\theta$
b) $\cos\theta$
c) $\cos^2\theta$
d) $\sin^2\theta$

8. **[Conceptual]** The SI unit of radiation pressure $\frac{I}{c}$ is:
a) $\text{J/m}^2$
b) $\text{N/m}^2$
c) $\text{kg}\cdot\text{m/s}$
d) $\text{W/m}$

9. **[Conceptual]** A charge $q$ moves with speed $v$ inside a plane EM wave in vacuum. The ratio of maximum magnetic force to maximum electric force on the charge is:
a) $v/c$
b) $c/v$
c) $v^2/c^2$
d) $1$

10. **[Conceptual]** Electromagnetic energy $U$ is emitted as a beam from a laser pointer in vacuum. By Newton's third law, the recoil momentum gained by the laser pointer is:
a) Zero
b) $U/c$ opposite to the beam
c) $2U/c$ opposite to the beam
d) $U/c$ along the beam

11. **[JEE Main 2025 Jan]** Given below are two statements: one is labelled as Assertion (A) and the other is labelled as Reason (R).
    Assertion (A): Electromagnetic waves carry energy but not momentum.
    Reason (R): Mass of a photon is zero.
    In the light of the above statements, choose the most appropriate answer from the options given below:
a) Both (A) and (R) are true and (R) is the correct explanation of (A)
b) Both (A) and (R) are true but (R) is not the correct explanation of (A)
c) (A) is false but (R) is true
d) (A) is true but (R) is false

12. **[JEE Main 2024 Jan — 27 Jan Shift 2]** An object is placed in a medium of refractive index $3$. An electromagnetic wave of intensity $6 \times 10^8\ \text{W/m}^2$ falls normally on the object and it is absorbed completely. The radiation pressure on the object would be (speed of light in free space $= 3 \times 10^8\ \text{m/s}$):
a) $36\ \text{N m}^{-2}$
b) $18\ \text{N m}^{-2}$
c) $6\ \text{N m}^{-2}$
d) $2\ \text{N m}^{-2}$

13. **[JEE Main 2024 Jan — 31 Jan Shift 2]** Given below are two statements:
    Statement I: Electromagnetic waves carry energy as they travel through space and this energy is equally shared by the electric and magnetic fields.
    Statement II: When electromagnetic waves strike a surface, a pressure is exerted on the surface.
    In the light of the above statements, choose the most appropriate answer from the options given below:
a) Statement I is incorrect but Statement II is correct
b) Both Statement I and Statement II are correct
c) Both Statement I and Statement II are incorrect
d) Statement I is correct but Statement II is incorrect

14. **[JEE Main 2021 Aug — 26 Aug Shift 2]** A light beam is described by $E = 800\sin\omega\left(t - \frac{x}{c}\right)$. An electron is allowed to move normal to the propagation of the light beam with a speed of $3 \times 10^7\ \text{m s}^{-1}$. What is the maximum magnetic force exerted on the electron?
a) $1.28 \times 10^{-18}\ \text{N}$
b) $1.28 \times 10^{-21}\ \text{N}$
c) $12.8 \times 10^{-17}\ \text{N}$
d) $12.8 \times 10^{-18}\ \text{N}$

15. **[JEE Main 2021 Aug — 26 Aug Shift 1]** The electric field in a plane electromagnetic wave is given by $\vec E = 200\cos\left[(0.5 \times 10^3\ \text{m}^{-1})x - (1.5 \times 10^{11}\ \text{s}^{-1})t\right]\hat j\ \text{V/m}$. If this wave falls normally on a perfectly reflecting surface having an area of $100\ \text{cm}^2$, the radiation pressure exerted by the EM wave on the surface during a $10$-minute exposure is $\frac{x}{10^9}\ \text{N/m}^2$. Find the value of $x$.
a) $177$
b) $354$
c) $708$
d) $88.5$

### Answer Key (Topic 15.4)

1. b
2. a
3. c
4. b
5. d
6. c
7. c
8. b
9. a
10. b
11. c
12. c
13. b
14. d
15. b

### Step-by-Step Solutions (Topic 15.4)

1. **b:** Despite zero rest mass, EM radiation carries linear momentum $p = U/c$.
2. **a:** Complete absorption transfers momentum $U/c$ per unit area per unit time, giving $P_{\text{abs}} = I/c$.
3. **c:** Reflection reverses momentum ($\Delta p = 2p_i$), doubling the force compared to absorption.
4. **b:** Reflecting gives $P_1 = 2I/c$; $50\%$ reflection gives $P_2 = (1 + 0.5)I/c = 1.5I/c$. Ratio $P_1 : P_2 = 2 : 1.5 = 4 : 3$.
5. **d:** Pressure is force per unit area ($P = I/c$), which is independent of exposure duration $t$.
6. **c:** $P_{\text{ref}} = \frac{2I}{c} = \frac{2}{c}\left(\frac{1}{2}\epsilon_0 c E_0^2\right) = \epsilon_0 E_0^2$.
7. **c:** One $\cos\theta$ comes from the normal momentum component, and the second $\cos\theta$ comes from the projected beam area, yielding $P \propto \cos^2\theta$.
8. **b:** Radiation pressure has units of force per unit area, i.e., $\text{N/m}^2$ ($\text{Pa}$).
9. **a:** $F_{B,\max}/F_{E,\max} = (qvB_0)/(qE_0) = vB_0/(cB_0) = v/c$.
10. **b:** By conservation of linear momentum, emitting momentum $U/c$ forward imparts recoil momentum $U/c$ backward.
11. **c:** EM waves carry **both** energy and momentum ($p = U/c$), so (A) is false. Rest mass of a photon is indeed zero, so (R) is true.
12. **c:** In a medium of refractive index $n = 3$, speed is $v = c/n$. For complete absorption: $P = \frac{I}{v} = \frac{nI}{c} = \frac{3 \times 6 \times 10^8}{3 \times 10^8} = 6\ \text{N/m}^2$.
13. **b:** Average electric and magnetic energy densities are equal ($u_E = u_B$), and EM waves exert radiation pressure upon striking any surface; both statements are correct.
14. **d:** $B_0 = E_0/c = 800/(3 \times 10^8)\ \text{T}$. Maximum magnetic force: $F_{\max} = e v B_0 = (1.6 \times 10^{-19})(3 \times 10^7)\frac{800}{3 \times 10^8} = 1.6 \times 8 \times 10^{-18} = 12.8 \times 10^{-18}\ \text{N}$.
15. **b:** Area and time are irrelevant to pressure. For perfect reflection in vacuum: $P = \frac{2I}{c} = \epsilon_0 E_0^2 = (8.85 \times 10^{-12})(200)^2 = 8.85 \times 4 \times 10^{-8} = 354 \times 10^{-9}\ \text{N/m}^2$, giving $x = 354$.

---

## Topic 15.5: Electromagnetic Spectrum — Wavelengths, Sources & Uses

### Full Detailed Explanation

#### Everyday Intuition

Imagine a giant piano keyboard stretching far past what your eyes can see. Visible rainbow light (violet to red) is just **one tiny single key** in the middle of an enormous invisible keyboard! To the right (longer wavelength, lower energy) sit **infrared** (TV remotes & heat lamps), **microwaves** (ovens & radar), and **radio waves** (FM/Wi-Fi). To the left (shorter wavelength, higher energy) sit **ultraviolet** (tanning & water purification), **X-rays** (bone scans), and **gamma rays** (nuclear medicine).

Every single one of these seven families travels at the **exact same speed $c = 3 \times 10^8\ \text{m/s}$ in vacuum**—they differ only in frequency $f$, wavelength $\lambda$, photon energy $E = hf$, and the physical source that creates them!

#### Step-by-Step Concept Mechanism

1. **Order of the EM Spectrum (Shortest $\lambda$ / Highest $f, E$ → Longest $\lambda$ / Lowest $f, E$):**
   - **Gamma ($\gamma$) rays:** $\lambda < 10^{-3}\ \text{nm}$ ($< 10^{-12}\ \text{m}$), $f > 3 \times 10^{20}\ \text{Hz}$.
   - **X-rays:** $\lambda \approx 10^{-3}\ \text{nm}$ to $1\ \text{nm}$ ($10^{-12}\ \text{m}$ to $10^{-9}\ \text{m}$).
   - **Ultraviolet (UV):** $\lambda \approx 1\ \text{nm}$ to $400\ \text{nm}$.
   - **Visible Light:** $\lambda \approx 400\ \text{nm}$ (violet) to $700\ \text{nm}$ (red).
   - **Infrared (IR):** $\lambda \approx 700\ \text{nm}$ to $1\ \text{mm}$.
   - **Microwaves:** $\lambda \approx 1\ \text{mm}$ to $0.1\ \text{m}$ ($10\ \text{cm}$).
   - **Radio Waves:** $\lambda > 0.1\ \text{m}$ (up to kilometres).
   - **Mnemonic (Decreasing $\lambda$ / Increasing $f$ & Energy):** **R**adio – **M**icrowave – **I**nfrared – **V**isible – **U**V – **X**-ray – **G**amma (*"Rich Men In Vegas Use X-ray Gadgets"*).

2. **How Each EM Wave Is Produced (Top JEE Match-List Topic!):**
   - **Radio waves:** Rapid acceleration and deceleration of electrons inside conducting aerials/antennas and oscillating LC circuits.
   - **Microwaves:** Special vacuum tubes such as **magnetrons**, klystrons, and Gunn diodes.
   - **Infrared (IR) waves:** Hot bodies and changes in the **vibrational/rotational modes** of atoms and molecules (known as heat waves).
   - **Visible light:** Valence (outer-shell) electronic transitions in atoms and molecules.
   - **Ultraviolet (UV) rays:** Inner-valence transitions in very hot objects (Sun, welding arcs, mercury vapour lamps).
   - **X-rays:** High-energy fast electrons bombarding a heavy metal target (inner-shell electronic transitions & sudden deceleration / bremsstrahlung).
   - **Gamma ($\gamma$) rays:** **Radioactive decay / transitions of atomic nuclei** (highest energy photons).

3. **Key Practical Uses & Properties:**
   - **Radio waves:** AM/FM broadcasting, TV, cellular & radio astronomy.
   - **Microwaves:** Radar speed guns/aircraft navigation (short $\lambda$, low diffraction), satellite communication, microwave ovens (resonates with water molecule rotation).
   - **Infrared:** Physical therapy, night-vision goggles, TV remote controls, greenhouse heating of Earth, optical-fibre communication (near-IR wavelengths).
   - **Visible:** Human vision, optical microscopes, photography.
   - **UV:** LASIK eye surgery, germicidal water sterilization (destroys bacterial DNA), detecting counterfeit currency, strong photoelectric emission from metals.
   - **X-rays:** Medical radiography of bones/fractures, crystal structure analysis (Bragg diffraction), airport luggage scanning.
   - **Gamma rays:** Destroying cancer cells (radiotherapy), sterilizing medical equipment.

4. **Important Comparisons Tested Frequently:**
   - **Optical communication vs Radar:** Optical communication uses visible/near-IR ($\lambda \sim 10^{-6}\ \text{m}$), which is MUCH **shorter** than microwave radar ($\lambda \sim 10^{-2}\ \text{m}$) — and far higher energy!
   - **Colour difference:** Red ($\sim 700\ \text{nm}$) and blue ($\sim 450\ \text{nm}$) differ in **both** frequency and wavelength, yet share identical speed $c$ in vacuum.
   - **Photoelectric effectiveness:** Because $E = hf$, among microwaves, IR, and UV, **UV rays** have the highest frequency and are most effective at ejecting photoelectrons from metals.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr155" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr155b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">The Electromagnetic Spectrum (Ordered by Wavelength λ &amp; Energy E = hf)</text>
  <!-- 7 clean horizontal bands -->
  <rect x="28" y="65" width="80" height="72" rx="4" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.5"/>
  <text x="68" y="92" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">Gamma</text>
  <text x="68" y="109" text-anchor="middle" font-size="9" fill="currentColor">&lt; 10⁻³ nm</text>
  <text x="68" y="125" text-anchor="middle" font-size="8.5" fill="#64748B">Nucleus</text>

  <rect x="112" y="65" width="80" height="72" rx="4" fill="#DC2626" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.5"/>
  <text x="152" y="92" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">X-Rays</text>
  <text x="152" y="109" text-anchor="middle" font-size="9" fill="currentColor">10⁻³–1 nm</text>
  <text x="152" y="125" text-anchor="middle" font-size="8.5" fill="#64748B">Inner e⁻</text>

  <rect x="196" y="65" width="80" height="72" rx="4" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.5"/>
  <text x="236" y="92" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">UV</text>
  <text x="236" y="109" text-anchor="middle" font-size="9" fill="currentColor">1–400 nm</text>
  <text x="236" y="125" text-anchor="middle" font-size="8.5" fill="#64748B">Hot Arcs</text>

  <rect x="280" y="65" width="80" height="72" rx="4" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="2"/>
  <text x="320" y="92" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Visible</text>
  <text x="320" y="109" text-anchor="middle" font-size="9" fill="currentColor">400–700 nm</text>
  <text x="320" y="125" text-anchor="middle" font-size="8.5" fill="#64748B">Outer e⁻</text>

  <rect x="364" y="65" width="80" height="72" rx="4" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.5"/>
  <text x="404" y="92" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">Infrared</text>
  <text x="404" y="109" text-anchor="middle" font-size="9" fill="currentColor">700 nm–1 mm</text>
  <text x="404" y="125" text-anchor="middle" font-size="8.5" fill="#64748B">Mol. Vibr.</text>

  <rect x="448" y="65" width="80" height="72" rx="4" fill="#2563EB" fill-opacity="0.10" stroke="#64748B" stroke-width="1.5"/>
  <text x="488" y="92" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">Microwave</text>
  <text x="488" y="109" text-anchor="middle" font-size="9" fill="currentColor">1 mm–0.1 m</text>
  <text x="488" y="125" text-anchor="middle" font-size="8.5" fill="#64748B">Magnetron</text>

  <rect x="532" y="65" width="80" height="72" rx="4" fill="#64748B" fill-opacity="0.16" stroke="#64748B" stroke-width="1.5"/>
  <text x="572" y="92" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">Radio</text>
  <text x="572" y="109" text-anchor="middle" font-size="9" fill="currentColor">&gt; 0.1 m</text>
  <text x="572" y="125" text-anchor="middle" font-size="8.5" fill="#64748B">Antenna LC</text>

  <!-- Direction arrows -->
  <line x1="600" y1="168" x2="45" y2="168" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr155)"/>
  <text x="320" y="160" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Increasing Frequency f  &amp;  Photon Energy E = hf</text>
  <line x1="45" y1="196" x2="600" y2="196" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr155b)"/>
  <text x="320" y="216" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563EB">Increasing Wavelength λ = c / f  (All travel at c = 3×10⁸ m/s in vacuum)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Universal wave equation (vacuum):** $c = f\lambda = 3 \times 10^8\ \text{m/s}$.
- **Photon energy:** $E = hf = \frac{hc}{\lambda} \approx \frac{1240\ \text{eV}\cdot\text{nm}}{\lambda\ (\text{nm})}$.
- **Wavelength ordering:** $\lambda_\gamma < \lambda_X < \lambda_{\text{UV}} < \lambda_{\text{vis}} < \lambda_{\text{IR}} < \lambda_{\text{MW}} < \lambda_{\text{radio}}$.
- **Frequency / energy ordering:** $f_\gamma > f_X > f_{\text{UV}} > f_{\text{vis}} > f_{\text{IR}} > f_{\text{MW}} > f_{\text{radio}}$.

#### Common Mistakes & Traps

- **Trap 1: Thinking gamma rays travel faster than radio waves in vacuum.** ALL EM waves travel at the exact same speed $c$ in vacuum!
- **Trap 2: Mixing up X-ray and gamma-ray origins.** X-rays come from *inner-shell electron transitions / fast electron deceleration*; gamma rays come from *nuclear transitions/decay*.
- **Trap 3: Reversing ascending vs descending wavelength order.** Read the word carefully: *ascending* wavelength goes from $\gamma$ (smallest) to radio (largest).
- **Trap 4: Thinking optical communication uses longer $\lambda$ than radar.** Optical fibre light ($\sim 1\ \mu\text{m}$) is $10^4\times$ *shorter* than microwave radar ($\sim 1\ \text{cm}$)!

#### JEE Main Speed Shortcuts

- **Boundary anchor numbers:** Just memorize 4 numbers: $400\ \text{nm}$–$700\ \text{nm}$ (visible), $1\ \text{nm}$ (X-ray/UV boundary), $10^{-3}\ \text{nm}$ ($\gamma$/X-ray boundary), $1\ \text{mm}$ (IR/microwave boundary). Every JEE match-the-following falls out in 5 seconds!
- **Quick frequency conversion:** $f(\text{MHz}) \times \lambda(\text{m}) = 300$. So $60\ \text{MHz} \implies \lambda = 300/60 = 5\ \text{m}$ instantly!

### Solved Examples (Topic 15.5)

#### Example 1
Calculate the wavelength and photon energy (in eV) of a radio wave broadcasting at $100\ \text{MHz}$ and of an X-ray of frequency $3 \times 10^{18}\ \text{Hz}$.

**Solution:**
1. Radio wave: $\lambda = \frac{3 \times 10^8}{100 \times 10^6} = 3\ \text{m}$. Energy $E = \frac{1240}{3 \times 10^9} \approx 4.13 \times 10^{-7}\ \text{eV}$.
2. X-ray: $\lambda = \frac{3 \times 10^8}{3 \times 10^{18}} = 10^{-10}\ \text{m} = 0.1\ \text{nm} = 1\ \text{\AA}$. Energy $E = \frac{1240}{0.1} = 12{,}400\ \text{eV} = 12.4\ \text{keV}$.

#### Example 2
Identify the EM wave band corresponding to: (a) $\lambda = 5\ \text{cm}$, (b) $\lambda = 10\ \mu\text{m}$, (c) $\lambda = 250\ \text{nm}$, (d) $\lambda = 0.05\ \text{nm}$.

**Solution:**
- (a) $5\ \text{cm} = 0.05\ \text{m}$ lies in $1\ \text{mm}$–$0.1\ \text{m}$ $\implies$ **Microwaves**.
- (b) $10\ \mu\text{m} = 10{,}000\ \text{nm}$ lies in $700\ \text{nm}$–$1\ \text{mm}$ $\implies$ **Infrared**.
- (c) $250\ \text{nm}$ lies in $1\ \text{nm}$–$400\ \text{nm}$ $\implies$ **Ultraviolet**.
- (d) $0.05\ \text{nm}$ lies in $10^{-3}\ \text{nm}$–$1\ \text{nm}$ $\implies$ **X-rays**.

#### Example 3
A medical microwave oven operates at $2.45\ \text{GHz}$. Find the wavelength of these waves in air and verify why they cannot diffract noticeably around a $20\ \text{cm}$ oven door.

**Solution:**
1. $\lambda = \frac{c}{f} = \frac{3 \times 10^8}{2.45 \times 10^9} \approx 0.122\ \text{m} = 12.2\ \text{cm}$.
2. Metal mesh holes in the door are only $\sim 1\ \text{mm} \ll 12.2\ \text{cm}$, so waves reflect back inside the cavity instead of escaping!

#### Example 4
Arrange the following photon energies in increasing order: infrared, ultraviolet, microwave, and gamma ray.

**Solution:**
Since photon energy $E = hf \propto 1/\lambda$, from lowest to highest:
$$\text{Microwave} < \text{Infrared} < \text{Ultraviolet} < \text{Gamma ray}$$

#### Example 5
Name the primary source/device for producing (a) microwaves in radar, (b) radio waves in an FM station, and (c) gamma rays from Cobalt-60.

**Solution:**
- (a) **Magnetron / klystron vacuum tube**.
- (b) **Rapidly accelerating electrons in an oscillating LC circuit and transmitting antenna**.
- (c) **Nuclear energy-level transition during radioactive decay**.

### Try These (Topic 15.5)

1. **[Conceptual]** Which electromagnetic wave has the shortest wavelength?
a) Radio waves
b) Ultraviolet rays
c) X-rays
d) Gamma rays

2. **[Conceptual]** In vacuum, the ratio of the speed of X-rays to the speed of radio waves is:
a) Greater than $1$
b) Less than $1$
c) Equal to $1$
d) Dependent on intensity

3. **[Conceptual]** Which electromagnetic radiation is produced by a **magnetron** valve?
a) Radio waves
b) Microwaves
c) Infrared rays
d) Gamma rays

4. **[Conceptual]** Which waves are commonly called **heat waves** because water and $\text{CO}_2$ molecules readily absorb them into vibrational modes?
a) Ultraviolet
b) X-rays
c) Infrared
d) Microwaves

5. **[Conceptual]** The wavelength range of the visible spectrum in vacuum is approximately:
a) $1\ \text{nm}$ to $400\ \text{nm}$
b) $400\ \text{nm}$ to $700\ \text{nm}$
c) $700\ \text{nm}$ to $1\ \text{mm}$
d) $1\ \text{mm}$ to $10\ \text{cm}$

6. **[Conceptual]** Gamma rays originate from:
a) Vibrations of atoms and molecules
b) Transitions of outer valence electrons
c) Fast electrons stopped by heavy metals
d) Radioactive decay of atomic nuclei

7. **[Conceptual]** Which EM band is most widely used in germicidal water purifiers and LASIK eye surgery?
a) Infrared
b) Ultraviolet
c) Microwaves
d) Radio waves

8. **[Conceptual]** A wave of wavelength $0.5\ \text{nm}$ belongs to which region of the electromagnetic spectrum?
a) Visible light
b) Ultraviolet
c) X-rays
d) Microwaves

9. **[Conceptual]** Which of the following bands has the **highest** photon frequency?
a) Microwaves
b) Visible light
c) Infrared
d) Ultraviolet

10. **[Conceptual]** The greenhouse effect that keeps Earth's surface warm is primarily caused by the trapping of which outgoing radiation from the ground?
a) Ultraviolet rays
b) Infrared radiation
c) X-rays
d) Gamma rays

11. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Match each electromagnetic radiation in List-I with its production mechanism in List-II:
    List-I:
    A. Radio-wave
    B. Micro-wave
    C. Infrared-wave
    D. X-ray
    List-II:
    I. Produced by Magnetron valve
    II. Due to change in the vibrational modes of atoms
    III. Due to inner shell electrons moving from higher to lower energy level
    IV. Due to rapid acceleration of electrons
    Choose the correct answer from the options given below:
a) A-IV, B-II, C-I, D-III
b) A-IV, B-I, C-II, D-III
c) A-IV, B-III, C-I, D-II
d) A-II, B-IV, C-III, D-I

12. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Arrange the following in ascending order of wavelength:
    A. Gamma rays ($\lambda_1$)
    B. X-rays ($\lambda_2$)
    C. Infrared waves ($\lambda_3$)
    D. Microwaves ($\lambda_4$)
    Choose the most appropriate answer from the options given below:
a) $\lambda_4 < \lambda_3 < \lambda_1 < \lambda_2$
b) $\lambda_2 < \lambda_1 < \lambda_4 < \lambda_3$
c) $\lambda_1 < \lambda_2 < \lambda_3 < \lambda_4$
d) $\lambda_4 < \lambda_3 < \lambda_2 < \lambda_1$

13. **[JEE Main 2024 Apr — 05 Apr Shift 2]** Match each electromagnetic wave in List-I with its wavelength range in List-II:
    List-I (EM Wave): (A) Infra-red, (B) Ultraviolet, (C) X-rays, (D) Gamma rays
    List-II (Wavelength Range): (I) $< 10^{-3}\ \text{nm}$, (II) $400\ \text{nm}$ to $1\ \text{nm}$, (III) $1\ \text{mm}$ to $700\ \text{nm}$, (IV) $1\ \text{nm}$ to $10^{-3}\ \text{nm}$
    Choose the correct option:
a) (A)-(III), (B)-(II), (C)-(IV), (D)-(I)
b) (A)-(II), (B)-(I), (C)-(IV), (D)-(III)
c) (A)-(IV), (B)-(III), (C)-(II), (D)-(I)
d) (A)-(I), (B)-(III), (C)-(II), (D)-(IV)

14. **[JEE Main 2023 Apr — 08 Apr Shift 2]** The waves emitted when a metal target is bombarded with high-energy electrons are:
a) Microwaves
b) Infrared rays
c) X-rays
d) Radio waves

15. **[JEE Main 2023 Apr — 12 Apr Shift 1]** Assertion A: EM waves used for optical communication have longer wavelengths than that of microwaves employed in Radar technology.
    Reason R: Infrared EM waves are more energetic than microwaves (used in Radar).
    Choose the correct answer from the options given below:
a) Both A and R are true but R is NOT the correct explanation of A
b) A is false but R is true
c) A is true but R is false
d) Both A and R are true and R is the correct explanation of A

### Answer Key (Topic 15.5)

1. d
2. c
3. b
4. c
5. b
6. d
7. b
8. c
9. d
10. b
11. b
12. c
13. a
14. c
15. b

### Step-by-Step Solutions (Topic 15.5)

1. **d:** Gamma rays have $\lambda < 10^{-3}\ \text{nm}$, the shortest wavelength in the EM spectrum.
2. **c:** Every electromagnetic wave travels at speed $c = 3 \times 10^8\ \text{m/s}$ in vacuum, so the ratio is $1$.
3. **b:** Magnetrons (and klystrons) generate high-frequency microwaves.
4. **c:** Infrared radiation excites molecular vibrational modes and produces thermal heating.
5. **b:** Human vision covers roughly $400\ \text{nm}$ (violet) to $700\ \text{nm}$ (red).
6. **d:** Gamma photons are emitted from atomic nuclei during nuclear decay or de-excitation.
7. **b:** Short-wavelength UV rays sterilize water and perform precise corneal ablation in LASIK surgery.
8. **c:** $0.5\ \text{nm}$ falls squarely in the X-ray region ($10^{-3}\ \text{nm}$ to $1\ \text{nm}$).
9. **d:** Comparing MW, IR, Visible, and UV, ultraviolet has the shortest wavelength and therefore highest frequency.
10. **b:** Earth radiates long-wavelength infrared heat, which atmospheric greenhouse gases trap and re-radiate.
11. **b:** Radio-wave $\to$ rapid acceleration of electrons (IV); Micro-wave $\to$ magnetron valve (I); Infrared $\to$ vibrational modes of atoms (II); X-ray $\to$ inner-shell electron transitions (III).
12. **c:** Ascending order of wavelength is $\gamma$ ($\lambda_1$) $< X$ ($\lambda_2$) $<$ IR ($\lambda_3$) $<$ MW ($\lambda_4$).
13. **a:** IR: $1\ \text{mm}$ to $700\ \text{nm}$ (III); UV: $400\ \text{nm}$ to $1\ \text{nm}$ (II); X-rays: $1\ \text{nm}$ to $10^{-3}\ \text{nm}$ (IV); Gamma: $< 10^{-3}\ \text{nm}$ (I).
14. **c:** Fast electrons hitting a metal target eject inner-shell electrons and undergo sudden deceleration, emitting X-rays.
15. **b:** Optical communication uses visible/near-IR wavelengths ($\sim 1\ \mu\text{m}$), which are much *shorter* than radar microwaves ($\sim \text{cm}$), so A is false. Since $\lambda_{\text{IR}} < \lambda_{\text{MW}}$, IR photons carry higher energy than microwaves, so R is true.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Apr]** If an optical medium possesses a relative permeability of $\frac{10}{\pi}$ and relative permittivity of $\frac{1}{0.0885}$, then the velocity of light is greater in vacuum than that in this medium by ____ times. ($\mu_0 = 4\pi \times 10^{-7}\ \text{H/m}$, $\epsilon_0 = 8.85 \times 10^{-12}\ \text{F/m}$, $c = 3 \times 10^8\ \text{m/s}$)
a) $3$
b) $4$
c) $6$
d) $12$

2. **[JEE Main 2025 Apr]** Two plane polarized light waves combine at a certain point whose electric field components are $E_1 = E_0 \sin\omega t$ and $E_2 = E_0 \sin(\omega t + \pi/3)$. Find the amplitude of the resultant wave.
a) $0.9 E_0$
b) $E_0$
c) $1.7 E_0$
d) $3.4 E_0$

3. **[JEE Main 2025 Apr]** The unit of $\sqrt{\frac{2I}{\epsilon_0 c}}$ is ($I =$ intensity of an electromagnetic wave, $c$: speed of light):
a) $\text{V m}$
b) $\text{N C}$
c) $\text{N m}$
d) $\text{N C}^{-1}$

4. **[JEE Main 2025 Jan]** Due to the presence of an EM wave whose electric component is given by $E = 100\sin(\omega t - kx)\ \text{N C}^{-1}$, a cylinder of length $200\ \text{cm}$ holds a certain amount of EM energy inside it. If another cylinder of the same length but half the diameter holds the same amount of EM energy, the electric field of the corresponding EM wave should be modified as:
a) $400\sin(\omega t - kx)\ \text{N C}^{-1}$
b) $200\sin(\omega t - kx)\ \text{N C}^{-1}$
c) $50\sin(\omega t - kx)\ \text{N C}^{-1}$
d) $25\sin(\omega t - kx)\ \text{N C}^{-1}$

5. **[JEE Main 2024 Apr — 04 Apr Shift 1]** The electric field in an electromagnetic wave is given by $\vec E = 40\hat i\cos\omega(t - z/c)\ \text{N C}^{-1}$. The magnetic field induction of this wave is (in SI units):
a) $\vec B = \frac{40}{c}\hat k\cos\omega(t - z/c)$
b) $\vec B = 40\hat j\cos\omega(t - z/c)$
c) $\vec B = \frac{40}{c}\hat i\cos\omega(t - z/c)$
d) $\vec B = \frac{40}{c}\hat j\cos\omega(t - z/c)$

6. **[JEE Main 2024 Apr — 06 Apr Shift 1]** Electromagnetic waves travel in a medium with speed of $1.5 \times 10^8\ \text{m s}^{-1}$. The relative permeability of the medium is $2.0$. The relative permittivity will be:
a) $2$
b) $4$
c) $5$
d) $1$

7. **[JEE Main 2024 Apr — 06 Apr Shift 2]** In the given electromagnetic wave $E_y = 600\sin(\omega t - kx)\ \text{V m}^{-1}$, the intensity of the associated light beam is (in $\text{W/m}^2$): (Given $\epsilon_0 = 9 \times 10^{-12}\ \text{C}^2 \text{N}^{-1} \text{m}^{-2}$)
a) $243$
b) $729$
c) $972$
d) $486$

8. **[JEE Main 2024 Jan — 01 Feb Shift 2]** If the frequency of an electromagnetic wave is $60\ \text{MHz}$ and it travels in air along the $z$-direction, then the corresponding electric and magnetic field vectors will be mutually perpendicular to each other and the wavelength of the wave (in m) is:
a) $2.5$
b) $10$
c) $5$
d) $2$

9. **[JEE Main 2024 Jan — 27 Jan Shift 1]** A plane electromagnetic wave propagating in the $x$-direction is described by $E_y = (200\ \text{V m}^{-1})\sin[1.5 \times 10^7 t - 0.05 x]$. The intensity of the wave is: (Use $\epsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2 \text{N}^{-1} \text{m}^{-2}$)
a) $35.4\ \text{W m}^{-2}$
b) $53.1\ \text{W m}^{-2}$
c) $26.6\ \text{W m}^{-2}$
d) $106.2\ \text{W m}^{-2}$

10. **[JEE Main 2024 Jan — 30 Jan Shift 1]** The electric field of an electromagnetic wave in free space is represented as $\vec E = E_0 \cos(\omega t - kz)\hat i$. The corresponding magnetic induction vector will be:
a) $\vec B = E_0 c\cos(\omega t - kz)\hat j$
b) $\vec B = \frac{E_0}{c}\cos(\omega t - kz)\hat j$
c) $\vec B = E_0 \cos(\omega t + kz)\hat j$
d) $\vec B = \frac{E_0}{c}\cos(\omega t + kz)\hat j$

11. **[JEE Main 2024 Jan — 31 Jan Shift 1]** In a plane EM wave, the electric field oscillates sinusoidally at a frequency of $5 \times 10^{10}\ \text{Hz}$ and an amplitude of $50\ \text{V m}^{-1}$. The total average energy density of the electromagnetic field of the wave is: [Use $\epsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N}\cdot\text{m}^2)$]
a) $1.106 \times 10^{-8}\ \text{J m}^{-3}$
b) $4.425 \times 10^{-8}\ \text{J m}^{-3}$
c) $2.212 \times 10^{-8}\ \text{J m}^{-3}$
d) $2.212 \times 10^{-10}\ \text{J m}^{-3}$

12. **[JEE Main 2023 Apr — 06 Apr Shift 2]** The energy density associated with electric field $\vec E$ and magnetic field $\vec B$ of an electromagnetic wave in free space is given by ($\epsilon_0 =$ permittivity of free space, $\mu_0 =$ permeability of free space):
a) $U_E = \frac{E^2}{2\epsilon_0},\ U_B = \frac{B^2}{2\mu_0}$
b) $U_E = \frac{\epsilon_0 E^2}{2},\ U_B = \frac{B^2}{2\mu_0}$
c) $U_E = \frac{\epsilon_0 E^2}{2},\ U_B = \frac{\mu_0 B^2}{2}$
d) $U_E = \frac{E^2}{2\epsilon_0},\ U_B = \frac{\mu_0 B^2}{2}$

13. **[JEE Main 2023 Apr — 10 Apr Shift 2]** The amplitude of the magnetic field in an electromagnetic wave propagating along the $y$-axis is $6.0 \times 10^{-7}\ \text{T}$. The maximum value of the electric field in the electromagnetic wave is:
a) $2 \times 10^{15}\ \text{V m}^{-1}$
b) $180\ \text{V m}^{-1}$
c) $6.0 \times 10^{-7}\ \text{V m}^{-1}$
d) $5 \times 10^{14}\ \text{V m}^{-1}$

14. **[JEE Main 2023 Apr — 13 Apr Shift 2]** In an electromagnetic wave, at an instant and at a particular position, the electric field is along the negative $z$-axis and magnetic field is along the positive $x$-axis. Then the direction of propagation of the electromagnetic wave is:
a) positive $z$-axis
b) positive $y$-axis
c) at $45^\circ$ angle from positive $y$-axis
d) negative $y$-axis

15. **[JEE Main 2021 Aug — 01 Sep Shift 2]** Electric field of a plane electromagnetic wave propagating through a non-magnetic medium is given by $E = 20\cos(2 \times 10^{10} t - 200 x)\ \text{V/m}$. The dielectric constant of the medium is equal to: (Take $\mu_r = 1$)
a) $9$
b) $2$
c) $1$
d) $3$

16. **[JEE Main 2021 Aug — 31 Aug Shift 1]** The electric field in an electromagnetic wave is given by $E = (50\ \text{N C}^{-1})\sin\omega(t - x/c)$. The energy contained in a cylinder of volume $V$ is $5.5 \times 10^{-12}\ \text{J}$. The value of $V$ (in $\text{cm}^3$) is: (Given $\epsilon_0 = 8.8 \times 10^{-12}\ \text{C}^2 \text{N}^{-1} \text{m}^{-2}$)
a) $250$
b) $500$
c) $1000$
d) $50$

17. **[JEE Main 2021 Jul — 22 Jul Shift 1]** Intensity of sunlight is observed as $0.092\ \text{W m}^{-2}$ at a point in free space. What will be the peak value of the magnetic field at that point? ($\epsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2 \text{N}^{-1} \text{m}^{-2}$)
a) $2.77 \times 10^{-8}\ \text{T}$
b) $1.96 \times 10^{-8}\ \text{T}$
c) $8.31\ \text{T}$
d) $5.88\ \text{T}$

18. **[JEE Main 2021 Mar — 16 Mar Shift 1]** A plane electromagnetic wave of frequency $500\ \text{MHz}$ is travelling in vacuum along the $y$-direction. At a particular point in space and time, $\vec B = 8.0 \times 10^{-8}\hat z\ \text{T}$. The value of the electric field at this point is: ($c = 3 \times 10^8\ \text{m s}^{-1}$)
a) $-24\hat x\ \text{V/m}$
b) $2.6\hat x\ \text{V/m}$
c) $24\hat x\ \text{V/m}$
d) $-2.6\hat y\ \text{V/m}$

19. **[JEE Main 2021 Feb — 24 Feb Shift 2]** An electromagnetic wave of frequency $3\ \text{GHz}$ enters a dielectric medium of relative electric permittivity $2.25$ from vacuum. The wavelength of this wave in that medium will be ____ $\times 10^{-2}\ \text{cm}$.
a) $333$
b) $500$
c) $667$
d) $1000$

20. **[JEE Main 2021 Feb — 26 Feb Shift 1]** A radiation is emitted by a $1000\ \text{W}$ bulb and it generates an electric field and magnetic field at a point $P$ placed at a distance of $2\ \text{m}$. The efficiency of the bulb is $1.25\%$. The value of peak electric field at $P$ is $x \times 10^{-1}\ \text{V/m}$. The value of $x$ (rounded to nearest integer) is: ($\epsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2 \text{N}^{-1} \text{m}^{-2}$, $c = 3 \times 10^8\ \text{m s}^{-1}$)
a) $68$
b) $97$
c) $137$
d) $194$

21. **[Practice]** A parallel-plate capacitor with circular plates of radius $R = 5\ \text{cm}$ is charged by a steady current of $4\ \text{A}$. What is the magnetic field at a point inside the gap at $r = 2.5\ \text{cm}$ from the axis?
a) $4 \times 10^{-6}\ \text{T}$
b) $8 \times 10^{-6}\ \text{T}$
c) $1.6 \times 10^{-5}\ \text{T}$
d) $3.2 \times 10^{-5}\ \text{T}$

22. **[Practice]** Between the circular plates of a charging capacitor of radius $R = 8\ \text{cm}$ carrying $I = 5\ \text{A}$, at what radial distance $r$ inside the gap does $B$ equal half of its maximum value at the rim?
a) $2\ \text{cm}$
b) $4\ \text{cm}$
c) $4\sqrt{2}\ \text{cm}$
d) $8\ \text{cm}$

23. **[Practice]** A plane EM wave in vacuum carries an electric field amplitude $E_0 = 150\ \text{V/m}$. What is the peak energy density of the magnetic field alone? ($\epsilon_0 = 8.85 \times 10^{-12}\ \text{F/m}$)
a) $4.98 \times 10^{-8}\ \text{J/m}^3$
b) $9.96 \times 10^{-8}\ \text{J/m}^3$
c) $1.99 \times 10^{-7}\ \text{J/m}^3$
d) $2.49 \times 10^{-8}\ \text{J/m}^3$

24. **[Practice]** A $50\ \text{W}$ laser beam has a circular cross-section of diameter $2\ \text{mm}$. Assuming uniform intensity, what is its approximate intensity?
a) $1.59 \times 10^6\ \text{W/m}^2$
b) $1.59 \times 10^7\ \text{W/m}^2$
c) $3.98 \times 10^6\ \text{W/m}^2$
d) $5.0 \times 10^7\ \text{W/m}^2$

25. **[Practice]** A parallel beam of light of intensity $I = 1200\ \text{W/m}^2$ hits a flat black disc of radius $10\ \text{cm}$ at normal incidence. What is the force exerted on the disc?
a) $4\pi \times 10^{-8}\ \text{N}$
b) $8\pi \times 10^{-8}\ \text{N}$
c) $4 \times 10^{-6}\ \text{N}$
d) $2\pi \times 10^{-8}\ \text{N}$

26. **[Practice]** A plane EM wave hits a surface of reflectance $R = 0.6$ normally in air. If the beam has total power $15\ \text{W}$, what is the radiation force on the surface?
a) $5 \times 10^{-8}\ \text{N}$
b) $8 \times 10^{-8}\ \text{N}$
c) $1.0 \times 10^{-7}\ \text{N}$
d) $1.6 \times 10^{-7}\ \text{N}$

27. **[Practice]** A beam of light of intensity $I = 900\ \text{W/m}^2$ strikes a perfectly absorbing plate at an angle of $30^\circ$ with the plate surface (so $\theta = 60^\circ$ with the normal). The radiation pressure is:
a) $3.0 \times 10^{-6}\ \text{N/m}^2$
b) $2.25 \times 10^{-6}\ \text{N/m}^2$
c) $0.75 \times 10^{-6}\ \text{N/m}^2$
d) $1.5 \times 10^{-6}\ \text{N/m}^2$

28. **[Practice]** A tiny spherical dust grain of radius $r$ and density $\rho$ floats motionless in space at distance $d$ from a star of luminosity $L$. Assuming complete absorption, the critical radius $r$ for radiation force to balance gravity ($GMm/d^2$) depends on distance $d$ as:
a) Independent of $d$
b) Proportional to $1/d$
c) Proportional to $1/d^2$
d) Proportional to $d$

29. **[Practice]** An EM wave has magnetic field $\vec B = 3 \times 10^{-7}\sin(400 y + 1.2 \times 10^{11} t)\hat i\ \text{T}$ in vacuum. The electric field vector $\vec E$ is:
a) $-90\sin(400 y + 1.2 \times 10^{11} t)\hat k\ \text{V/m}$
b) $+90\sin(400 y + 1.2 \times 10^{11} t)\hat k\ \text{V/m}$
c) $+90\sin(400 y - 1.2 \times 10^{11} t)\hat k\ \text{V/m}$
d) $-90\sin(400 y + 1.2 \times 10^{11} t)\hat j\ \text{V/m}$

30. **[Practice]** An EM wave passes from vacuum into glass ($\mu_r = 1, \epsilon_r = 2.25$). The ratio of the electric field amplitude in glass to that in vacuum (for the same beam intensity $I$) is:
a) $1.5$
b) $2.25$
c) $1/\sqrt{1.5}$
d) $2/3$

31. **[Practice]** A capacitor of capacitance $10\ \mu\text{F}$ is charged across a $200\ \text{V}$ DC battery through a $100\ \Omega$ resistor. What is the displacement current inside the capacitor at $t = 0$ (the instant the switch closes)?
a) $0\ \text{A}$
b) $1\ \text{A}$
c) $2\ \text{A}$
d) $20\ \text{A}$

32. **[Practice]** What is the rms electric field of a plane EM wave in vacuum whose average intensity is $1.5\ \text{W/m}^2$? ($\epsilon_0 c \approx 2.65 \times 10^{-3}\ \Omega^{-1}$)
a) $16.8\ \text{V/m}$
b) $23.8\ \text{V/m}$
c) $33.6\ \text{V/m}$
d) $47.5\ \text{V/m}$

33. **[Practice]** A radio station transmits isotropically with power $12\pi\ \text{kW}$. Find the peak electric field at a receiving antenna $10\ \text{km}$ away. ($\epsilon_0 c = \frac{1}{120\pi}\ \Omega^{-1}$)
a) $0.06\ \text{V/m}$
b) $0.12\ \text{V/m}$
c) $0.15\ \text{V/m}$
d) $0.24\ \text{V/m}$

34. **[Practice]** Which of the following dimensional formulas matches the product $\mu_0 \epsilon_0$?
a) $[L^2 T^{-2}]$
b) $[L^{-2} T^2]$
c) $[L T^{-1}]$
d) $[L^{-1} T]$

35. **[Practice]** The photon wavelength corresponding to an energy of $2.48\ \text{eV}$ lies in which band of the EM spectrum? ($hc \approx 1240\ \text{eV}\cdot\text{nm}$)
a) Infrared
b) Visible (green)
c) Ultraviolet
d) X-ray

36. **[Practice]** Two plane EM waves travel along $+x$: $\vec E_1 = E_0 \sin(\omega t - kx)\hat j$ and $\vec E_2 = E_0 \sin(\omega t - kx)\hat k$. Their superposition is:
a) Linearly polarized along $\hat j + \hat k$ with amplitude $2E_0$
b) Linearly polarized along $\hat j + \hat k$ with amplitude $\sqrt{2}E_0$
c) Unpolarized with amplitude $E_0$
d) Circularly polarized with amplitude $\sqrt{2}E_0$

37. **[Practice]** If the plate separation $d$ of an isolated charged parallel-plate capacitor is slowly doubled while charge $q$ remains constant, the displacement current inside the gap during the process is:
a) Positive and constant
b) Zero
c) Negative and non-zero
d) Equal to $q/d$

38. **[Practice]** A wave has phase $\phi = 3\pi \times 10^6 x + 4\pi \times 10^6 y - 10\pi \times 10^{14} t$ (SI units). What is the speed of this EM wave?
a) $1.5 \times 10^8\ \text{m/s}$
b) $2.0 \times 10^8\ \text{m/s}$
c) $2.5 \times 10^8\ \text{m/s}$
d) $3.0 \times 10^8\ \text{m/s}$

39. **[Practice]** Which statement correctly compares X-rays and gamma rays produced at the exact same photon wavelength $\lambda = 10^{-11}\ \text{m}$?
a) Gamma rays have higher energy than X-rays
b) X-rays travel slower than gamma rays in vacuum
c) They have identical speed, frequency, and photon energy; they differ only in their origin
d) X-rays are longitudinal while gamma rays are transverse

40. **[Practice]** A $60\ \text{W}$ lamp radiates $10\%$ of its power uniformly in all directions. At what distance $r$ from the lamp is the average radiation pressure on a small black speck equal to $1.0 \times 10^{-9}\ \text{N/m}^2$?
a) $1.26\ \text{m}$
b) $1.78\ \text{m}$
c) $2.52\ \text{m}$
d) $3.99\ \text{m}$

### Answer Key (Unit-End Practice Set)

1. c
2. c
3. d
4. b
5. d
6. a
7. d
8. c
9. b
10. b
11. a
12. b
13. b
14. d
15. a
16. b
17. a
18. a
19. c
20. c
21. b
22. b
23. b
24. b
25. a
26. b
27. c
28. a
29. b
30. c
31. c
32. b
33. c
34. b
35. b
36. b
37. b
38. b
39. c
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **c:** $v = \frac{c}{\sqrt{\mu_r \epsilon_r}}$. Here $\mu_r \epsilon_r = \frac{10}{\pi} \times \frac{1}{0.0885} \approx \frac{10}{0.2780} \approx 36$. Thus $\frac{c}{v} = \sqrt{36} = 6$.
2. **c:** Resultant amplitude for phase difference $\phi = \pi/3$: $E_R = \sqrt{E_0^2 + E_0^2 + 2E_0^2\cos(\pi/3)} = \sqrt{2E_0^2 + E_0^2} = \sqrt{3}E_0 \approx 1.73 E_0 \approx 1.7 E_0$.
3. **d:** Since $I = \frac{1}{2}\epsilon_0 c E_0^2$, we have $\sqrt{\frac{2I}{\epsilon_0 c}} = E_0$, which is electric field with SI unit $\text{N C}^{-1}$.
4. **b:** Energy $U = \left(\frac{1}{2}\epsilon_0 E_0^2\right)\pi R^2 L$. For fixed $U$ and $L$, $E_0 R = \text{constant}$. Halving diameter halves $R$, so $E_0$ doubles from $100$ to $200\ \text{N C}^{-1}$.
5. **d:** Wave travels along $+z$ ($\hat c = \hat k$) with $\hat E = \hat i$. Thus $\hat B = \hat k \times \hat i = +\hat j$, and $B_0 = 40/c$, giving $\vec B = \frac{40}{c}\hat j\cos\omega(t-z/c)$.
6. **a:** $n = c/v = (3 \times 10^8)/(1.5 \times 10^8) = 2$. Since $n^2 = \mu_r \epsilon_r$, $4 = 2.0 \cdot \epsilon_r \implies \epsilon_r = 2$.
7. **d:** $I = \frac{1}{2}\epsilon_0 c E_0^2 = \frac{1}{2}(9 \times 10^{-12})(3 \times 10^8)(600)^2 = \frac{1}{2}(9)(3)(36) = 486\ \text{W/m}^2$.
8. **c:** $\lambda = \frac{c}{f} = \frac{3 \times 10^8}{60 \times 10^6} = 5\ \text{m}$.
9. **b:** $E_0 = 200\ \text{V/m}$. $I = \frac{1}{2}(8.85 \times 10^{-12})(3 \times 10^8)(4 \times 10^4) = 53.1\ \text{W/m}^2$.
10. **b:** Phase $(\omega t - kz)$ moves along $+z$ ($\hat c = \hat k$), $\hat E = \hat i \implies \hat B = \hat k \times \hat i = +\hat j$, magnitude $B_0 = E_0/c$.
11. **a:** Total average energy density $u_{\text{avg}} = \frac{1}{2}\epsilon_0 E_0^2 = \frac{1}{2}(8.85 \times 10^{-12})(2500) = 1.106 \times 10^{-8}\ \text{J m}^{-3}$.
12. **b:** Standard energy densities in vacuum are $U_E = \frac{\epsilon_0 E^2}{2}$ and $U_B = \frac{B^2}{2\mu_0}$.
13. **b:** $E_0 = c B_0 = (3 \times 10^8)(6.0 \times 10^{-7}) = 180\ \text{V m}^{-1}$.
14. **d:** $\hat c = \hat E \times \hat B = (-\hat k) \times \hat i = -\hat j$ (negative $y$-axis).
15. **a:** $v = \frac{\omega}{k} = \frac{2 \times 10^{10}}{200} = 10^8\ \text{m/s} \implies n = \frac{c}{v} = 3$. For $\mu_r = 1$, $\epsilon_r = n^2 = 9$.
16. **b:** $u_{\text{avg}} = \frac{1}{2}(8.8 \times 10^{-12})(2500) = 1.1 \times 10^{-8}\ \text{J/m}^3$. Volume $V = \frac{5.5 \times 10^{-12}}{1.1 \times 10^{-8}} = 5 \times 10^{-4}\ \text{m}^3 = 500\ \text{cm}^3$.
17. **a:** $B_0 = \sqrt{\frac{2I}{\epsilon_0 c^3}} = \sqrt{\frac{0.184}{8.85 \times 10^{-12} \times 2.7 \times 10^{25}}} = \sqrt{7.70 \times 10^{-16}} \approx 2.77 \times 10^{-8}\ \text{T}$.
18. **a:** $\hat c = +\hat j$, $\hat B = +\hat z$ ($\hat k$). $\hat E = \hat B \times \hat c = \hat k \times \hat j = -\hat i$ ($-\hat x$). Magnitude $E = cB = (3 \times 10^8)(8.0 \times 10^{-8}) = 24\ \text{V/m}$.
19. **c:** $n = \sqrt{2.25} = 1.5$. $\lambda = \frac{c}{nf} = \frac{3 \times 10^8}{1.5 \times 3 \times 10^9} = \frac{1}{15}\ \text{m} \approx 6.67\ \text{cm} = 667 \times 10^{-2}\ \text{cm}$.
20. **c:** Radiated power $P_{\text{eff}} = 1000 \times 0.0125 = 12.5\ \text{W}$. $E_0^2 = \frac{2 P_{\text{eff}}}{4\pi\epsilon_0 c r^2} = \frac{2(12.5)(9 \times 10^9)}{(3 \times 10^8)(4)} = 187.5 \implies E_0 \approx 13.69\ \text{V/m} \approx 137 \times 10^{-1}\ \text{V/m}$, so $x = 137$.
21. **b:** Inside circular plates ($r < R$), $B = \frac{\mu_0 I r}{2\pi R^2} = \frac{(2 \times 10^{-7})(4)(0.025)}{(0.05)^2} = \frac{2 \times 10^{-8}}{2.5 \times 10^{-3}} = 8 \times 10^{-6}\ \text{T}$.
22. **b:** Since $B \propto r$ inside $r \le R$, half of the rim maximum occurs at $r = R/2 = 4\ \text{cm}$.
23. **b:** Peak magnetic energy density equals peak electric energy density: $\frac{B_0^2}{2\mu_0} = \frac{1}{2}\epsilon_0 E_0^2 = \frac{1}{2}(8.85 \times 10^{-12})(150)^2 = 9.96 \times 10^{-8}\ \text{J/m}^3$.
24. **b:** Area $A = \pi (10^{-3})^2 = \pi \times 10^{-6}\ \text{m}^2$. $I = \frac{50}{\pi \times 10^{-6}} \approx 1.59 \times 10^7\ \text{W/m}^2$.
25. **a:** $F = \frac{IA}{c} = \frac{1200 \times \pi(0.1)^2}{3 \times 10^8} = \frac{12\pi}{3 \times 10^8} = 4\pi \times 10^{-8}\ \text{N}$.
26. **b:** $F = (1 + R)\frac{P}{c} = (1.6)\frac{15}{3 \times 10^8} = 8 \times 10^{-8}\ \text{N}$.
27. **c:** Angle from normal is $\theta = 60^\circ$, $\cos^2 60^\circ = 1/4$. $P = \frac{I}{c}\cos^2 60^\circ = \frac{900}{3 \times 10^8} \times \frac{1}{4} = 0.75 \times 10^{-6}\ \text{N/m}^2$.
28. **a:** Radiation force $F_r = \frac{L}{4\pi d^2 c}(\pi r^2) \propto \frac{r^2}{d^2}$ and gravity $F_g = \frac{GM(\frac{4}{3}\pi r^3\rho)}{d^2} \propto \frac{r^3}{d^2}$. The $d^2$ cancels completely, so critical radius $r$ is independent of $d$!
29. **b:** Same signs ($400y + 1.2\times 10^{11}t$) $\implies$ propagation along $-y$ ($\hat c = -\hat j$), $\hat B = +\hat i$. Thus $\hat E = \hat B \times \hat c = \hat i \times (-\hat j) = +\hat k$. Amplitude $E_0 = cB_0 = (3\times 10^8)(3\times 10^{-7}) = 90\ \text{V/m}$.
30. **c:** In a non-magnetic medium, $I = \frac{1}{2}\epsilon_0 \epsilon_r v E_0^2 = \frac{1}{2}\epsilon_0 n^2 (c/n) E_0^2 = \frac{1}{2}\epsilon_0 c n E_0^2$. For fixed $I$, $E_0 \propto 1/\sqrt{n} = 1/\sqrt{1.5}$.
31. **c:** At $t = 0$, the uncharged capacitor acts like a short circuit, so initial conduction current (and hence displacement current inside the gap) is $I_d = V/R = 200/100 = 2\ \text{A}$.
32. **b:** $I = \epsilon_0 c E_{\text{rms}}^2 \implies E_{\text{rms}} = \sqrt{\frac{1.5}{2.65 \times 10^{-3}}} = \sqrt{566} \approx 23.8\ \text{V/m}$.
33. **c:** $I = \frac{12\pi \times 10^3}{4\pi (10^4)^2} = 3 \times 10^{-5}\ \text{W/m}^2$. Since $I = \frac{1}{2}\epsilon_0 c E_0^2 = \frac{E_0^2}{240\pi}$, we get $E_0 = \sqrt{240\pi \times 3 \times 10^{-5}} = \sqrt{720\pi \times 10^{-5}} = \sqrt{0.02262} \approx 0.15\ \text{V/m}$.
34. **b:** Since $c = 1/\sqrt{\mu_0 \epsilon_0}$, $\mu_0 \epsilon_0 = 1/c^2$, whose dimensions are $[L^{-2} T^2]$.
35. **b:** $\lambda = \frac{1240}{2.48} = 500\ \text{nm}$, which lies squarely in the green visible spectrum ($400$–$700\ \text{nm}$).
36. **b:** Both waves are in phase along orthogonal axes $\hat j$ and $\hat k$, so $\vec E = E_0(\hat j + \hat k)\sin(\omega t - kx)$, linearly polarized at $45^\circ$ with magnitude $\sqrt{2}E_0$.
37. **b:** For an isolated capacitor, charge $q$ is constant, so $E = \frac{q}{\epsilon_0 A}$ and $\Phi_E = \frac{q}{\epsilon_0}$ remain strictly constant even as $d$ changes! Hence $I_d = \epsilon_0 d\Phi_E/dt = 0$.
38. **b:** Magnitude of wavevector $k = \sqrt{(3\pi)^2 + (4\pi)^2} \times 10^6 = 5\pi \times 10^6\ \text{m}^{-1}$. Speed $v = \frac{\omega}{k} = \frac{10\pi \times 10^{14}}{5\pi \times 10^6} = 2.0 \times 10^8\ \text{m/s}$.
39. **c:** At the same wavelength $\lambda$ in vacuum, frequency $f = c/\lambda$ and energy $E = hc/\lambda$ are identical; the only distinction is whether the photon originated from electron deceleration/shells (X-ray) or a nucleus (gamma ray).
40. **a:** $P_{\text{eff}} = 0.10 \times 60 = 6\ \text{W}$. Pressure $P = \frac{I}{c} = \frac{P_{\text{eff}}}{4\pi r^2 c} \implies r^2 = \frac{6}{4\pi(3 \times 10^8)(10^{-9})} = \frac{6}{1.2\pi} = \frac{5}{\pi} \approx 1.592 \implies r \approx 1.26\ \text{m}$.
