# Unit 17: Dual Nature of Matter and Radiation (Sequence 17 of 20 — Official Unit 17)

> **Prerequisite Note:** This unit connects electromagnetic waves ($c = f\lambda$, $E = hf$, radiation pressure from Unit 15) with basic mechanics ($K = p^2/2m$ from Unit 04) and moving charges in electric/magnetic fields (Unit 13). Every concept is built from Class 10 fundamentals up to JEE Main level with zero skipped algebra steps.

## Complete List of JEE Main Topics in Unit 17

- **Topic 17.1:** Dual Nature of Radiation, Photons, Energy, Momentum, Photon Flux & Radiation Pressure
- **Topic 17.2:** Photoelectric Effect Experiment, Work Function, Threshold Frequency & Threshold Wavelength
- **Topic 17.3:** Einstein's Photoelectric Equation, Intensity vs Frequency Laws & Stopping-Potential Graphs
- **Topic 17.4:** de Broglie Hypothesis, Matter Waves of Particles, Thermal Gases & Accelerated Charges
- **Topic 17.5:** Matter Waves in Fields & Atoms, Relativistic Energy-Momentum Relation & Particle Comparisons

*(Syllabus Scope Note: Strictly aligned to the official JEE Main 2027 Physics syllabus. Davisson-Germer experiment is excluded per the trimmed JEE Main syllabus.)*

---

## Topic 17.1: Dual Nature of Radiation, Photons, Energy, Momentum, Photon Flux & Radiation Pressure

### Full Detailed Explanation

#### Everyday Intuition

Think of a beam of red laser light. In Young's double-slit experiment (Unit 16), it acts unmistakably like a continuous **wave** spreading through two slits. Yet when that same laser beam hits a sensitive solar sensor or metal plate, it acts like a **hailstorm of tiny energy bullets** called **photons**!

Each bullet carries an exact packet (quantum) of energy $E = hf$. Making the laser brighter (**higher intensity**) does *not* make each individual bullet hit harder—it simply fires **more bullets every second**! Only changing the colour to higher frequency (red $\to$ blue $\to$ UV) packs more punch into each single photon.

#### Step-by-Step Concept Mechanism

1. **Core Properties of a Photon:**
   - Travels in vacuum at $c = 3 \times 10^8\ \text{m/s}$; **rest mass $m_0 = 0$**.
   - Electrically **neutral** (not deflected by $\vec E$ or $\vec B$ fields).
   - **Energy of one photon:**
     $$E = hf = \frac{hc}{\lambda}$$
     where Planck's constant $h = 6.626 \times 10^{-34}\ \text{J}\cdot\text{s} \approx 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$.
   - **Ultra-fast eV shortcut:**
     $$hc \approx 1240\ \text{eV}\cdot\text{nm} = 12400\ \text{eV}\cdot\text{\AA} \quad (\text{sometimes given as } 1242\ \text{eV}\cdot\text{nm})$$
     Recall $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$.
   - **Momentum of one photon:**
     $$p = \frac{E}{c} = \frac{hf}{c} = \frac{h}{\lambda}$$
   - In a transparent medium of refractive index $n$, photon frequency $f$ and energy $E$ stay **constant**, while wavelength shrinks to $\lambda / n$.

2. **Photon Flux & Power of a Monochromatic Source:**
   - If a source of total radiated power $P$ emits $n$ identical photons per second of wavelength $\lambda$:
     $$P = n \cdot E = n \frac{hc}{\lambda} \implies n = \frac{P}{hf} = \frac{P\lambda}{hc}$$
   - **Notice the inverse frequency law:** At fixed source power $P$, higher frequency (shorter $\lambda$) means **fewer** photons per second ($n \propto \lambda$)!
   - Intensity at distance $r$ from an isotropic point source of power $P$:
     $$I = \frac{P}{4\pi r^2} = \left(\frac{n}{A}\right) hf$$

3. **Radiation Force & Recoil Impulse from a Photon Beam:**
   - **Complete absorption:** each photon loses momentum $p = E/c$, so $F_{\text{abs}} = \frac{P}{c} = \frac{IA}{c}$, pressure $P_{\text{abs}} = \frac{I}{c}$.
   - **Perfect reflection (normal):** each photon changes momentum by $2p = 2E/c$, so $F_{\text{ref}} = \frac{2P}{c} = \frac{2IA}{c}$, pressure $P_{\text{ref}} = \frac{2I}{c}$.
   - **Short laser pulse of total energy $E$ hitting a suspended mirror (mass $m$, length $l$) normally:**
     - Impulse: $mv = \frac{2E}{c} \implies v = \frac{2E}{mc}$.
     - Energy conservation for small angle $\theta$: $\frac{1}{2}mv^2 = mgl(1 - \cos\theta) \approx mgl\frac{\theta^2}{2} \implies \theta = \frac{v}{\sqrt{gl}} = \frac{2E}{mc\sqrt{gl}}$.

4. **Limits of Wave Theory:**
   - Wave theory cleanly explains **reflection, refraction, interference, diffraction, and polarisation**.
   - Wave theory **fails** to explain **photoelectric effect** and **Compton effect**, both of which prove the particle (photon) nature of light!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr171r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr171b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Photon Quantization: Power P = n · (hc / λ) &amp; Fixed-Power Flux Comparison</text>
  <!-- Left: Red beam (more photons, lower E each) -->
  <text x="165" y="50" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">Red Laser (600 nm, 10 mW)</text>
  <circle cx="80" cy="82" r="7" fill="#DC2626" fill-opacity="0.75"/>
  <circle cx="115" cy="82" r="7" fill="#DC2626" fill-opacity="0.75"/>
  <circle cx="150" cy="82" r="7" fill="#DC2626" fill-opacity="0.75"/>
  <circle cx="185" cy="82" r="7" fill="#DC2626" fill-opacity="0.75"/>
  <circle cx="80" cy="112" r="7" fill="#DC2626" fill-opacity="0.75"/>
  <circle cx="115" cy="112" r="7" fill="#DC2626" fill-opacity="0.75"/>
  <circle cx="150" cy="112" r="7" fill="#DC2626" fill-opacity="0.75"/>
  <circle cx="185" cy="112" r="7" fill="#DC2626" fill-opacity="0.75"/>
  <line x1="205" y1="97" x2="265" y2="97" stroke="#DC2626" stroke-width="2" marker-end="url(#arr171r)"/>
  <text x="165" y="148" text-anchor="middle" font-size="10.5" fill="currentColor">E = 2.07 eV per photon</text>
  <text x="165" y="168" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">2× more photons/sec (n ∝ λ)</text>
  <!-- Divider -->
  <line x1="320" y1="44" x2="320" y2="195" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: UV beam (fewer photons, higher E each) -->
  <text x="475" y="50" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">UV Laser (300 nm, 10 mW)</text>
  <circle cx="410" cy="97" r="12" fill="#2563EB" fill-opacity="0.75"/>
  <circle cx="458" cy="97" r="12" fill="#2563EB" fill-opacity="0.75"/>
  <circle cx="506" cy="97" r="12" fill="#2563EB" fill-opacity="0.75"/>
  <circle cx="554" cy="97" r="12" fill="#2563EB" fill-opacity="0.75"/>
  <line x1="572" y1="97" x2="612" y2="97" stroke="#2563EB" stroke-width="2" marker-end="url(#arr171b)"/>
  <text x="475" y="148" text-anchor="middle" font-size="10.5" fill="currentColor">E = 4.13 eV per photon</text>
  <text x="475" y="168" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Half the photons/sec (same P)</text>
  <!-- Bottom bar -->
  <rect x="65" y="192" width="510" height="34" rx="5" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="213" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">hc ≈ 1240 eV·nm  |  p = h/λ = E/c  |  m0 = 0  |  P_abs = I/c,  P_ref = 2I/c</text>
</svg>

#### Formulas, Symbols & Conditions

- **Photon energy:** $E = hf = \frac{hc}{\lambda} = \frac{1240\ \text{eV}\cdot\text{nm}}{\lambda(\text{nm})}$.
- **Photon momentum:** $p = \frac{E}{c} = \frac{h}{\lambda}$.
- **Photon emission rate:** $n = \frac{P}{hf} = \frac{P\lambda}{hc}$ (photons per second).
- **Radiation pressure (normal):** $P_{\text{abs}} = \frac{I}{c}$, $P_{\text{ref}} = \frac{2I}{c}$; force $F = P A$.
- **Wave vs particle:** Compton effect and photoelectric effect confirm particle nature.

#### Common Mistakes & Traps

- **Trap 1: Thinking higher frequency gives more photons at constant intensity.** Since $I = (n/A)hf$, increasing $f$ at constant $I$ **decreases** the photon count $n \propto 1/f$!
- **Trap 2: Converting $\text{W/cm}^2$ incorrectly to $\text{W/m}^2$.** $1\ \text{W/cm}^2 = 10^4\ \text{W/m}^2$ (NOT $10^2$ or $10^{-4}$!).
- **Trap 3: Confusing angular frequency $\omega$ with linear frequency $f$.** $E = \hbar\omega = \frac{h\omega}{2\pi}$ (always divide $\omega$ by $2\pi$ before multiplying by $h$!).
- **Trap 4: Forgetting $2\times$ in reflection impulse on a hanging mirror.**

#### JEE Main Speed Shortcuts

- **Instant eV trick:** Divide $1240$ (or $1242$) by wavelength in **nm**. Example: $300\ \text{nm} \implies 1240/300 = 4.13\ \text{eV}$ in 2 seconds!
- **Unit trick for photon number:** Remember $1\ \text{eV} = 1.6 \times 10^{-19}\ \text{J}$, and for $P = 1\ \text{mW}$ of $663\ \text{nm}$ light ($E = 3 \times 10^{-19}\ \text{J}$), $n = \frac{10^{-3}}{3 \times 10^{-19}} = \frac{1}{3} \times 10^{16}\ \text{s}^{-1}$!

### Solved Examples (Topic 17.1)

#### Example 1
Find the energy (in eV) and linear momentum of a single photon of wavelength $400\ \text{nm}$. ($h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$, $hc = 1240\ \text{eV}\cdot\text{nm}$)

**Solution:**
1. Energy: $E = \frac{1240}{400} = 3.1\ \text{eV}$.
2. Momentum: $p = \frac{h}{\lambda} = \frac{6.63 \times 10^{-34}}{400 \times 10^{-9}} = 1.66 \times 10^{-27}\ \text{kg}\cdot\text{m/s}$.

#### Example 2
A $10\ \text{W}$ green LED emits monochromatic light of wavelength $500\ \text{nm}$ with $100\%$ optical efficiency. Calculate the number of photons emitted per second.

**Solution:**
1. $E_{\text{photon}} = \frac{hc}{\lambda} = \frac{6.63 \times 10^{-34} \times 3 \times 10^8}{5 \times 10^{-7}} = 3.98 \times 10^{-19}\ \text{J}$.
2. $n = \frac{P}{E_{\text{photon}}} = \frac{10}{3.98 \times 10^{-19}} \approx 2.51 \times 10^{19}\ \text{photons/s}$.

#### Example 3
Two sources each radiate $100\ \text{W}$ at wavelengths $400\ \text{nm}$ and $600\ \text{nm}$. Find the ratio of their photon emission rates $n_1 : n_2$.

**Solution:**
1. Since $P = n hc / \lambda$ is equal for both, $n \propto \lambda$.
2. $\frac{n_1}{n_2} = \frac{\lambda_1}{\lambda_2} = \frac{400}{600} = \frac{2}{3}$.

#### Example 4
A $60\ \text{mW}$ beam hits a perfectly reflecting flat mirror normally. Calculate the force exerted on the mirror and the number of photons reflected per second if $\lambda = 663\ \text{nm}$.

**Solution:**
1. Force: $F = \frac{2P}{c} = \frac{2(0.06)}{3 \times 10^8} = 4 \times 10^{-10}\ \text{N}$.
2. Energy per photon $= 3 \times 10^{-19}\ \text{J} \implies n = \frac{0.06}{3 \times 10^{-19}} = 2 \times 10^{17}\ \text{s}^{-1}$.

#### Example 5
A light beam of intensity $300\ \text{W/m}^2$ falls normally on a black absorber of area $0.5\ \text{m}^2$ for $20\ \text{s}$. Find the total momentum transferred to the plate.

**Solution:**
1. Total energy: $U = I A t = 300 \times 0.5 \times 20 = 3000\ \text{J}$.
2. Momentum transferred (absorption): $\Delta p = \frac{U}{c} = \frac{3000}{3 \times 10^8} = 10^{-5}\ \text{kg}\cdot\text{m/s}$.

### Try These (Topic 17.1)

1. **[Conceptual]** The rest mass of a photon is:
a) $h/c$
b) $hf/c^2$
c) Zero
d) $9.1 \times 10^{-31}\ \text{kg}$

2. **[Conceptual]** When a beam of photons enters a glass slab from air, what happens to the energy of each photon?
a) Increases by factor $n$
b) Decreases by factor $n$
c) Remains unchanged
d) Becomes zero

3. **[Conceptual]** Which of the following particles/rays is **NOT** deflected by uniform electric and magnetic fields?
a) Electron
b) Proton
c) Alpha particle
d) Photon

4. **[Conceptual]** The linear momentum of a photon of wavelength $\lambda$ is:
a) $h\lambda$
b) $h/\lambda$
c) $hc/\lambda$
d) $\lambda/h$

5. **[Conceptual]** Two beams of identical intensity have wavelengths $\lambda_1 = 400\ \text{nm}$ and $\lambda_2 = 800\ \text{nm}$. The ratio of photon flux (number per unit area per second) $n_1 / n_2$ is:
a) $2 : 1$
b) $1 : 2$
c) $4 : 1$
d) $1 : 4$

6. **[Conceptual]** What is the approximate energy (in eV) of a photon of wavelength $620\ \text{nm}$? ($hc = 1240\ \text{eV}\cdot\text{nm}$)
a) $1.0\ \text{eV}$
b) $2.0\ \text{eV}$
c) $3.1\ \text{eV}$
d) $4.0\ \text{eV}$

7. **[Conceptual]** Which phenomenon proves the **particle** nature of light?
a) Interference
b) Diffraction
c) Polarisation
d) Compton effect

8. **[Conceptual]** Doubling the intensity of a monochromatic red light beam at fixed frequency:
a) Doubles the energy of each photon
b) Doubles the number of photons arriving per second
c) Halves the wavelength of each photon
d) Doubles the momentum of each photon

9. **[Conceptual]** A perfectly absorbing surface receives a beam of power $P$ normally in vacuum. The force exerted on the surface is:
a) $P c$
b) $P / c$
c) $2P / c$
d) $P / (2c)$

10. **[Conceptual]** The SI unit of Planck's constant $h$ is identical to that of:
a) Energy
b) Linear momentum
c) Angular momentum
d) Power

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Number of photons of equal energy emitted per second by a $6\ \text{mW}$ laser source operating at $663\ \text{nm}$ is: (Given $h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$ and $c = 3 \times 10^8\ \text{m/s}$)
a) $2 \times 10^{16}$
b) $10 \times 10^{15}$
c) $5 \times 10^{15}$
d) $5 \times 10^{16}$

12. **[JEE Main 2025 Apr]** The radiation pressure exerted by a $450\ \text{W}$ light source on a perfectly reflecting surface placed $2\ \text{m}$ away from it is:
a) $1.5 \times 10^{-8}\ \text{Pa}$
b) $0$
c) $6 \times 10^{-8}\ \text{Pa}$
d) $3 \times 10^{-8}\ \text{Pa}$

13. **[JEE Main 2025 Apr]** A small mirror of mass $m$ is suspended by a massless thread of length $l$. Then the small angle through which the thread will be deflected when a short pulse of laser of energy $E$ falls normally on the mirror ($c =$ speed of light in vacuum, $g =$ acceleration due to gravity) is:
a) $\theta = \frac{3E}{4mc\sqrt{gl}}$
b) $\theta = \frac{E}{mc\sqrt{gl}}$
c) $\theta = \frac{E}{2mc\sqrt{gl}}$
d) $\theta = \frac{2E}{mc\sqrt{gl}}$

14. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.
    Assertion A: Number of photons increases with increase in frequency of light.
    Reason R: Maximum kinetic energy of emitted electrons increases with the frequency of incident radiation.
    Choose the most appropriate answer:
a) Both A and R are correct and R is the correct explanation of A.
b) Both A and R are correct and R is NOT the correct explanation of A.
c) A is not correct but R is correct.
d) A is correct but R is not correct.

15. **[JEE Main 2024 Jan — 01 Feb Shift 2]** Monochromatic light of frequency $6 \times 10^{14}\ \text{Hz}$ is produced by a laser. The power emitted is $2 \times 10^{-3}\ \text{W}$. How many photons per second on average are emitted by the source? (Given $h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$)
a) $9 \times 10^{18}$
b) $6 \times 10^{15}$
c) $5 \times 10^{15}$
d) $7 \times 10^{16}$

### Answer Key (Topic 17.1)

1. c
2. c
3. d
4. b
5. b
6. b
7. d
8. b
9. b
10. c
11. a
12. c
13. d
14. c
15. c

### Step-by-Step Solutions (Topic 17.1)

1. **c:** A photon travels always at $c$ and possesses zero rest mass.
2. **c:** Frequency $f$ stays unchanged across boundaries, so photon energy $E = hf$ stays unchanged.
3. **d:** Photons carry zero electric charge, so $\vec E$ and $\vec B$ exert no Lorentz force on them.
4. **b:** $p = E/c = (hc/\lambda)/c = h/\lambda$.
5. **b:** At fixed intensity $I = (n/A)(hc/\lambda)$, $n \propto \lambda \implies n_1/n_2 = 400/800 = 1/2$.
6. **b:** $E = 1240 / 620 = 2.0\ \text{eV}$.
7. **d:** Compton scattering and photoelectric effect both demand quantized light particles (photons).
8. **b:** Intensity scales with photon count per second while individual photon energy $hf$ stays fixed.
9. **b:** Complete absorption changes momentum per second by $P/c$, giving $F = P/c$.
10. **c:** $h = E/f$ has unit $\text{J}\cdot\text{s} = \text{kg}\cdot\text{m}^2/\text{s}$, identical to angular momentum ($mvr$).
11. **a:** $E_{\text{photon}} = \frac{6.63 \times 10^{-34} \times 3 \times 10^8}{663 \times 10^{-9}} = 3 \times 10^{-19}\ \text{J}$. Thus $n = \frac{6 \times 10^{-3}}{3 \times 10^{-19}} = 2 \times 10^{16}\ \text{s}^{-1}$.
12. **c:** $I = \frac{450}{4\pi (2)^2} = \frac{450}{16\pi}\ \text{W/m}^2$. For perfect reflection: $P_{\text{rad}} = \frac{2I}{c} = \frac{900}{16\pi \times 3 \times 10^8} = \frac{300}{16\pi \times 10^8} \approx 5.97 \times 10^{-8} \approx 6 \times 10^{-8}\ \text{Pa}$.
13. **d:** Total reflection transfers impulse $mv = \frac{2E}{c} \implies v = \frac{2E}{mc}$. Equating KE to rise $\frac{1}{2}mv^2 = mgl(1 - \cos\theta) \approx \frac{1}{2}mgl\theta^2 \implies \theta = \frac{v}{\sqrt{gl}} = \frac{2E}{mc\sqrt{gl}}$.
14. **c:** At fixed intensity, $n = IA/(hf)$ *decreases* as frequency increases (A false). By Einstein's equation, $K_{\max} = hf - \phi$ rises with frequency (R true).
15. **c:** $n = \frac{P}{hf} = \frac{2 \times 10^{-3}}{6.63 \times 10^{-34} \times 6 \times 10^{14}} = \frac{2}{39.78} \times 10^{17} \approx 5.03 \times 10^{15}\ \text{s}^{-1}$.

---

## Topic 17.2: Photoelectric Effect Experiment, Work Function, Threshold Frequency & Wavelength

### Full Detailed Explanation

#### Everyday Intuition

Imagine an electron sitting inside a piece of zinc metal like a ball sitting at the bottom of a smooth pit. To lift the ball straight out of the pit, you must supply a minimum escape energy called the **work function ($\phi_0$)**. Every metal has its own pit depth: cesium has a very shallow pit ($1.9\ \text{eV}$—even orange/green light frees electrons!), while zinc or platinum have deep pits requiring high-energy ultraviolet photons.

Now suppose you throw weak red ping-pong balls at the ball in a deep pit. Even if you throw a **billion** ping-pong balls per second, *not a single electron climbs out*, because one electron absorbs **one single photon** instantaneously! Only a photon whose energy $hf \ge \phi_0$ can pop the electron free.

#### Step-by-Step Concept Mechanism

1. **The Photoelectric Setup:**
   - Inside an evacuated quartz tube sit a photosensitive **emitter (cathode)** and a **collector (anode)** connected to a variable battery and microammeter.
   - Light above the threshold hits the cathode $\to$ photoelectrons leap out instantaneously (time lag $< 10^{-9}\ \text{s}$!) $\to$ collected at the anode to register **photocurrent ($I$)**.

2. **Work Function ($\phi_0$), Threshold Frequency ($f_0$) & Threshold Wavelength ($\lambda_0$):**
   - **Work function ($\phi_0$):** Minimum energy needed to eject an electron from the metal surface (depends strictly on the **nature of the metal** and surface cleanliness, measured in eV).
   - **Threshold frequency ($f_0$):** Minimum frequency required for emission:
     $$\phi_0 = h f_0 = \hbar \omega_0 \implies f_0 = \frac{\phi_0}{h}, \quad \omega_0 = \frac{2\pi \phi_0}{h}$$
   - **Threshold wavelength ($\lambda_0$):** **Maximum** wavelength that can eject photoelectrons:
     $$\lambda_0 = \frac{hc}{\phi_0} \approx \frac{1240\ \text{eV}\cdot\text{nm}}{\phi_0(\text{eV})}$$
   - **Emission condition:**
     $$f \ge f_0 \quad \Longleftrightarrow \quad \lambda \le \lambda_0 \quad \Longleftrightarrow \quad E_{\text{photon}} \ge \phi_0$$
   - If $f < f_0$ (even at massive laser intensity!), **zero photoelectrons are emitted**!

3. **Saturation Current & Stopping Potential ($V_0$):**
   - Increasing positive anode potential attracts more ejected electrons until **all** emitted electrons reach the anode: current levels off at **saturation current ($I_{\text{sat}}$)**, which is strictly **proportional to intensity** ($I_{\text{sat}} \propto I$).
   - Making the anode **negative** repels electrons. The minimum magnitude of negative retarding potential that stops even the fastest photoelectron ($I = 0$) is the **stopping potential ($V_0$ or $V_s$)**:
     $$K_{\max} = e V_0$$
   - Stopping potential depends on **frequency $f$** and **work function $\phi_0$**, and is **completely independent of intensity**!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr172" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Photoelectric Current (I) vs Collector Potential (V): Intensity Effect</text>
  <!-- Axes -->
  <line x1="80" y1="185" x2="570" y2="185" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr172)"/>
  <line x1="250" y1="210" x2="250" y2="42" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr172)"/>
  <text x="580" y="189" font-size="11" font-weight="bold" fill="currentColor">+V</text>
  <text x="68" y="189" font-size="11" font-weight="bold" fill="currentColor">-V</text>
  <text x="260" y="50" font-size="11" font-weight="bold" fill="currentColor">Current I</text>
  <!-- Stopping potential point -->
  <circle cx="145" cy="185" r="4" fill="#DC2626"/>
  <text x="145" y="206" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">-V0 (same!)</text>
  <!-- Curve I2 (higher intensity) -->
  <path d="M 145 185 Q 200 176, 250 108 Q 290 74, 535 74" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <text x="515" y="64" text-anchor="end" font-size="10.5" font-weight="bold" fill="#DC2626">I2 (Higher Intensity)</text>
  <!-- Curve I1 (lower intensity) -->
  <path d="M 145 185 Q 205 180, 250 138 Q 295 118, 535 118" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <text x="515" y="135" text-anchor="end" font-size="10.5" font-weight="bold" fill="#2563EB">I1 (Lower Intensity)</text>
  <!-- Key callout -->
  <rect x="65" y="218" width="510" height="22" rx="4" fill="#0F9D58" fill-opacity="0.12"/>
  <text x="320" y="233" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Same frequency f &gt; f0  =&gt;  Identical -V0  |  Higher intensity  =&gt;  Higher saturation current I_sat</text>
</svg>

#### Formulas, Symbols & Conditions

- **Work function:** $\phi_0 = h f_0 = \frac{hc}{\lambda_0} = \hbar\omega_0$.
- **Threshold wavelength:** $\lambda_0 = \frac{hc}{\phi_0} \approx \frac{1240}{\phi_0(\text{eV})}\ \text{nm}$.
- **Difference between two metals' thresholds:** $\lambda_{0,B} - \lambda_{0,A} = hc\left(\frac{1}{\phi_B} - \frac{1}{\phi_A}\right)$.
- **Stopping potential:** $V_0 = \frac{K_{\max}}{e}$.
- **Visible colour order (energy):** Red ($\sim 1.8\ \text{eV}$) $<$ Yellow ($\sim 2.1\ \text{eV}$) $<$ Green ($\sim 2.3\ \text{eV}$) $<$ Blue ($\sim 2.7$–$3.1\ \text{eV}$) $<$ Violet ($\sim 3.1\ \text{eV}$).

#### Common Mistakes & Traps

- **Trap 1: Confusing "threshold wavelength" with minimum wavelength.** $\lambda_0$ is the **maximum** (longest) wavelength that still works! Shorter wavelengths ($\lambda < \lambda_0$) carry *more* energy and eject electrons easily.
- **Trap 2: Forgetting to divide $\omega_0$ by $2\pi$** when $\phi_0$ is given and the question asks for *angular* frequency $\omega_0 = \phi_0 / \hbar = 2\pi\phi_0 / h$!
- **Trap 3: Assuming doubling intensity fixes $f < f_0$.** Zero emission stays strictly zero regardless of brightness!
- **Trap 4: Thinking work function changes with intensity or frequency.** $\phi_0$ is a fixed material property.

#### JEE Main Speed Shortcuts

- **Visible-light quick check:** A metal with $\phi_0 = 3.0\ \text{eV}$ needs $\lambda \le 1240/3 \approx 413\ \text{nm}$ — immediately **Blue/Violet**! Red ($\sim 650\ \text{nm}$), Yellow ($\sim 580\ \text{nm}$), and Green ($\sim 540\ \text{nm}$) are all eliminated instantly!

### Solved Examples (Topic 17.2)

#### Example 1
Sodium has a work function of $2.28\ \text{eV}$. Calculate its threshold wavelength and threshold frequency. ($hc = 1240\ \text{eV}\cdot\text{nm}$, $h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$)

**Solution:**
1. Threshold wavelength: $\lambda_0 = \frac{1240}{2.28} \approx 544\ \text{nm}$.
2. Threshold frequency: $f_0 = \frac{c}{\lambda_0} = \frac{3 \times 10^8}{544 \times 10^{-9}} \approx 5.51 \times 10^{14}\ \text{Hz}$.

#### Example 2
Three metals $A$ ($\phi = 1.8\ \text{eV}$), $B$ ($2.4\ \text{eV}$), and $C$ ($3.2\ \text{eV}$) are illuminated by green light of wavelength $520\ \text{nm}$. Which metal(s) emit photoelectrons?

**Solution:**
1. Photon energy: $E = \frac{1240}{520} \approx 2.38\ \text{eV}$.
2. Comparing with work functions: $2.38 > 1.8$ (Metal A emits), $2.38 < 2.4$ (B does not), $2.38 < 3.2$ (C does not). Only **Metal A** emits.

#### Example 3
A photocathode has threshold frequency $5 \times 10^{14}\ \text{Hz}$. Calculate its work function in both joules and electron-volts.

**Solution:**
1. $\phi_0 = hf_0 = (6.63 \times 10^{-34})(5 \times 10^{14}) = 3.315 \times 10^{-19}\ \text{J}$.
2. In eV: $\frac{3.315 \times 10^{-19}}{1.6 \times 10^{-19}} \approx 2.07\ \text{eV}$.

#### Example 4
The stopping potential for a certain emitter is $1.5\ \text{V}$. What is the maximum speed of the emitted photoelectrons? ($m_e = 9.0 \times 10^{-31}\ \text{kg}$, $e = 1.6 \times 10^{-19}\ \text{C}$)

**Solution:**
1. $\frac{1}{2}m_e v_{\max}^2 = e V_0 \implies v_{\max} = \sqrt{\frac{2(1.6 \times 10^{-19})(1.5)}{9.0 \times 10^{-31}}} = \sqrt{5.33 \times 10^{11}} \approx 7.3 \times 10^5\ \text{m/s}$.

#### Example 5
Find the difference between the threshold wavelengths of potassium ($\phi = 2.0\ \text{eV}$) and platinum ($\phi = 6.2\ \text{eV}$). Use $hc = 1240\ \text{eV}\cdot\text{nm}$.

**Solution:**
1. $\lambda_K = 1240 / 2.0 = 620\ \text{nm}$.
2. $\lambda_{\text{Pt}} = 1240 / 6.2 = 200\ \text{nm}$.
3. Difference: $620 - 200 = 420\ \text{nm}$.

### Try These (Topic 17.2)

1. **[Conceptual]** The minimum energy required to remove an electron from the surface of a metal is called:
a) Stopping potential
b) Ionisation energy
c) Work function
d) Excitation potential

2. **[Conceptual]** For photoelectric emission to occur, the wavelength $\lambda$ of incident light must satisfy:
a) $\lambda > \lambda_0$
b) $\lambda \le \lambda_0$
c) $\lambda = 2\lambda_0$
d) Any $\lambda$ at high intensity

3. **[Conceptual]** The typical time lag between incidence of light ($f > f_0$) and ejection of the first photoelectron is:
a) About $1\ \text{s}$
b) About $1\ \text{ms}$
c) About $1\ \mu\text{s}$
d) Less than $10^{-9}\ \text{s}$ (essentially instantaneous)

4. **[Conceptual]** The saturation photoelectric current is directly proportional to:
a) Frequency of light
b) Work function of the metal
c) Intensity of incident light (for $f > f_0$)
d) Stopping potential

5. **[Conceptual]** If the stopping potential of photoelectrons is $2.5\ \text{V}$, their maximum kinetic energy is:
a) $1.25\ \text{eV}$
b) $2.5\ \text{eV}$
c) $5.0\ \text{eV}$
d) $2.5\ \text{J}$

6. **[Conceptual]** A metal has work function $4.1\ \text{eV}$. Its threshold wavelength lies in which region of the EM spectrum?
a) Infrared
b) Visible (red)
c) Ultraviolet
d) Radio waves

7. **[Conceptual]** What is the work function of a metal whose threshold wavelength is $310\ \text{nm}$? ($hc = 1240\ \text{eV}\cdot\text{nm}$)
a) $2.0\ \text{eV}$
b) $3.0\ \text{eV}$
c) $4.0\ \text{eV}$
d) $6.0\ \text{eV}$

8. **[Conceptual]** Increasing the distance of a point light source from a photocell (keeping $f > f_0$ constant) from $1\ \text{m}$ to $2\ \text{m}$ causes the saturation photocurrent to:
a) Double
b) Halve
c) Become one-fourth
d) Stay unchanged

9. **[Conceptual]** Which property of incident light governs whether photoelectric emission happens at all?
a) Intensity
b) Amplitude
c) Frequency (or wavelength)
d) Beam diameter

10. **[Conceptual]** When collector plate potential is made equal to $-V_0$ (stopping potential), which quantity becomes zero?
a) Photon energy
b) Work function
c) Photoelectric current
d) Threshold frequency

11. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Light is incident on a metallic plate having work function $110 \times 10^{-20}\ \text{J}$. If the produced photoelectrons have zero kinetic energy, then the angular frequency of the incident light is: ($h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$)
a) $1.04 \times 10^{13}\ \text{rad/s}$
b) $1.04 \times 10^{16}\ \text{rad/s}$
c) $1.66 \times 10^{16}\ \text{rad/s}$
d) $1.66 \times 10^{15}\ \text{rad/s}$

12. **[JEE Main 2025 Apr]** The work function of a metal is $3\ \text{eV}$. The colour of visible light that is required to cause emission of photoelectrons is:
a) Green
b) Blue
c) Red
d) Yellow

13. **[JEE Main 2025 Jan]** The work functions of cesium ($\text{Cs}$) and lithium ($\text{Li}$) metals are $1.9\ \text{eV}$ and $2.5\ \text{eV}$ respectively. If light of wavelength $550\ \text{nm}$ is incident on these two metal surfaces, photoelectric effect is possible for:
a) Both Cs and Li
b) Neither Cs nor Li
c) Cs only
d) Li only

14. **[JEE Main 2024 Jan — 27 Jan Shift 2]** The threshold frequency of a metal with work function $6.63\ \text{eV}$ is:
a) $16 \times 10^{15}\ \text{Hz}$
b) $16 \times 10^{12}\ \text{Hz}$
c) $1.6 \times 10^{12}\ \text{Hz}$
d) $1.6 \times 10^{15}\ \text{Hz}$

15. **[JEE Main 2024 Jan — 30 Jan Shift 1]** The work function of a substance is $3.0\ \text{eV}$. The longest wavelength of light that can cause the emission of photoelectrons from this substance is approximately:
a) $215\ \text{nm}$
b) $414\ \text{nm}$
c) $400\ \text{nm}$
d) $200\ \text{nm}$

### Answer Key (Topic 17.2)

1. c
2. b
3. d
4. c
5. b
6. c
7. c
8. c
9. c
10. c
11. b
12. b
13. c
14. d
15. b

### Step-by-Step Solutions (Topic 17.2)

1. **c:** Work function $\phi_0$ is the minimum energy required to free a surface electron.
2. **b:** $E = hc/\lambda \ge hc/\lambda_0 \iff \lambda \le \lambda_0$.
3. **d:** One-to-one photon-electron energy transfer occurs practically instantaneously ($< 10^{-9}\ \text{s}$).
4. **c:** Higher intensity sends more photons per second, freeing more electrons per second ($I_{\text{sat}} \propto I$).
5. **b:** $K_{\max} = e V_0 = e(2.5\ \text{V}) = 2.5\ \text{eV}$.
6. **c:** $\lambda_0 = 1240 / 4.1 \approx 302\ \text{nm}$, which lies in the ultraviolet band.
7. **c:** $\phi_0 = 1240 / 310 = 4.0\ \text{eV}$.
8. **c:** Intensity from a point source obeys $I \propto 1/r^2$, so doubling $r$ quarters intensity and photocurrent.
9. **c:** Only photon energy $hf$ (set by frequency/wavelength) decides whether $hf \ge \phi_0$.
10. **c:** At $-V_0$, even the fastest electron stops just short of the anode, making photocurrent zero.
11. **b:** Zero KE $\implies f = \phi_0/h = \frac{110 \times 10^{-20}}{6.63 \times 10^{-34}} = 1.659 \times 10^{15}\ \text{Hz}$. Angular frequency $\omega = 2\pi f = 2\pi(1.659 \times 10^{15}) \approx 1.04 \times 10^{16}\ \text{rad/s}$.
12. **b:** $\lambda < \frac{1242}{3} = 414\ \text{nm}$, corresponding to blue/violet light (green, yellow, and red all have $\lambda > 500\ \text{nm}$).
13. **c:** $E = \frac{1242}{550} \approx 2.26\ \text{eV}$. Since $1.9 < 2.26 < 2.5$, emission occurs for **Cs only**.
14. **d:** $f_0 = \frac{6.63 \times 1.6 \times 10^{-19}}{6.63 \times 10^{-34}} = 1.6 \times 10^{15}\ \text{Hz}$.
15. **b:** $\lambda_0 = \frac{1242}{3.0} = 414\ \text{nm}$.

---

## Topic 17.3: Einstein's Photoelectric Equation, Intensity/Frequency Laws & Graphs

### Full Detailed Explanation

#### Everyday Intuition

Think of a photon hitting a metal surface like paying for a movie ticket at the box office. Suppose you hand over an amount of energy $E = hf$, and the "exit ticket" cost (work function) is $\phi_0$. Whatever cash is left over, $K_{\max} = hf - \phi_0$, becomes the **maximum kinetic energy** of the escaping electron! (Electrons buried slightly deeper lose extra energy bumping into atoms on the way out, so emitted electrons have speeds anywhere from $0$ up to $v_{\max}$.)

Plot that leftover energy (or stopping potential $V_0$) against frequency $f$, and you get a razor-straight line—whose **slope is universal for every metal in the universe**!

#### Step-by-Step Concept Mechanism

1. **Einstein's Photoelectric Equation (1921 Nobel Prize):**
   $$K_{\max} = \frac{1}{2}m_e v_{\max}^2 = e V_0 = hf - \phi_0 = \frac{hc}{\lambda} - \frac{hc}{\lambda_0}$$
   - If the incident light contains **multiple frequencies** (e.g., $E = 60[\sin(\omega_1 t) + \sin(\omega_2 t)]$), **always pick the highest frequency $\omega_{\max}$** to calculate $K_{\max}$!

2. **Two Crucial Straight-Line Graphs:**
   - **Graph 1: $K_{\max}$ vs frequency $f$:**
     $$K_{\max} = h f - \phi_0 \qquad (\text{compare } y = mx + c)$$
     - **Slope $= h$** (Planck's constant — identical parallel lines for ALL metals!).
     - **$x$-intercept $= f_0$** (threshold frequency).
     - **$y$-intercept $= -\phi_0$** (negative of work function).
   - **Graph 2: Stopping potential $V_0$ vs frequency $f$:**
     $$V_0 = \left(\frac{h}{e}\right) f - \frac{\phi_0}{e}$$
     - **Slope $= \frac{h}{e}$** (strictly **independent of the metal**! Ratio of slopes for Gold and Aluminium is **$1 : 1$**!).
     - **$x$-intercept $= f_0$** (gives $\phi_0 = h f_0$ — notice you *cannot* measure $h$ from slope without knowing $e$, while $\phi_0/e$ is read straight off the $y$-intercept!).

3. **Two-Wavelength Elimination Trick (Super Frequent JEE Pattern!):**
   - Suppose wavelength $\lambda$ gives stopping potential $V_1$, and wavelength $k\lambda$ gives $V_2$:
     $$eV_1 = \frac{hc}{\lambda} - \phi_0, \qquad eV_2 = \frac{hc}{k\lambda} - \phi_0$$
   - Subtracting cancels $\phi_0$ instantly:
     $$e(V_1 - V_2) = \frac{hc}{\lambda}\left(1 - \frac{1}{k}\right)$$
   - Dividing (to find threshold $\lambda_0$ without knowing $h$ or $c$!):
     $$\frac{V_1}{V_2} = \frac{\frac{1}{\lambda} - \frac{1}{\lambda_0}}{\frac{1}{k\lambda} - \frac{1}{\lambda_0}}$$

4. **Kinetic Energy vs Wavelength Change:**
   - Notice: **halving $\lambda$ doubles $hf$, NOT $K_{\max}$!** Because $\phi_0$ is subtracted only once:
     $$K_1 = E - \phi_0 \implies E = K_1 + \phi_0 \implies K_2 = 2E - \phi_0 = 2K_1 + \phi_0 > 2K_1$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr173" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Stopping Potential (V0) vs Frequency (f) for Two Metals (Parallel Slopes = h/e)</text>
  <!-- Axes -->
  <line x1="80" y1="150" x2="555" y2="150" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr173)"/>
  <line x1="120" y1="220" x2="120" y2="42" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr173)"/>
  <text x="565" y="154" font-size="11" font-weight="bold" fill="currentColor">f (Hz)</text>
  <text x="130" y="50" font-size="11" font-weight="bold" fill="currentColor">V0 (V)</text>
  <!-- Metal A line (lower work function) -->
  <line x1="120" y1="184" x2="210" y2="150" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="5,3"/>
  <line x1="210" y1="150" x2="465" y2="54" stroke="#2563EB" stroke-width="2.6"/>
  <circle cx="210" cy="150" r="3.5" fill="#2563EB"/>
  <text x="210" y="168" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">f0,A</text>
  <text x="415" y="64" font-size="10.5" font-weight="bold" fill="#2563EB">Metal A (smaller φA)</text>
  <!-- Metal B line (higher work function) -->
  <line x1="120" y1="214" x2="290" y2="150" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5,3"/>
  <line x1="290" y1="150" x2="520" y2="63" stroke="#DC2626" stroke-width="2.6"/>
  <circle cx="290" cy="150" r="3.5" fill="#DC2626"/>
  <text x="290" y="168" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">f0,B</text>
  <text x="455" y="112" font-size="10.5" font-weight="bold" fill="#DC2626">Metal B (larger φB)</text>
  <!-- Intercept labels -->
  <text x="112" y="186" text-anchor="end" font-size="9.5" fill="#2563EB">-φA/e</text>
  <text x="112" y="216" text-anchor="end" font-size="9.5" fill="#DC2626">-φB/e</text>
  <!-- Slope triangle -->
  <path d="M 330 105 L 405 105 L 405 77" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="392" y="121" font-size="10" font-weight="bold" fill="#0F9D58">slope = h / e</text>
  <text x="340" y="226" text-anchor="middle" font-size="10.5" fill="#64748B">Both lines are STRICTLY PARALLEL because h/e is a universal constant!</text>
</svg>

#### Formulas, Symbols & Conditions

- **Einstein's equation:** $eV_0 = K_{\max} = hf - \phi_0 = \frac{hc}{\lambda} - \frac{hc}{\lambda_0}$.
- **Graph slopes:** $K_{\max}$ vs $f$ has slope $h$; $V_0$ vs $f$ has slope $h/e$ (same for all metals!).
- **Dual-frequency wave:** Use $\omega_{\max} \implies E_{\max} = \frac{h\omega_{\max}}{2\pi}$.
- **Two-frequency velocity difference:** $v_1^2 - v_2^2 = \frac{2h}{m}(f_1 - f_2)$.

#### Common Mistakes & Traps

- **Trap 1: Claiming $K_{\max}$ doubles when wavelength halves.** Wrong—it becomes $2K_{\max} + \phi_0$ (strictly *more* than double!).
- **Trap 2: Confusing slope of $K_{\max}$-vs-$f$ ($h$) with slope of $V_0$-vs-$f$ ($h/e$).**
- **Trap 3: Saying $V_0$-vs-$f$ slope equals $\phi_0/h$.** No! Slope is $h/e$, and $y$-intercept is $-\phi_0/e$.
- **Trap 4: Forgetting to pick the higher frequency in a superposition light wave.**

#### JEE Main Speed Shortcuts

- **Ratio shortcut for $\lambda_0$:** If $\lambda$ gives $V_0$ and $2\lambda$ gives $V_0/4$, cross-multiply $4(\frac{1}{2\lambda} - \frac{1}{\lambda_0}) = \frac{1}{\lambda} - \frac{1}{\lambda_0} \implies \frac{1}{\lambda} = \frac{3}{\lambda_0} \implies \lambda_0 = 3\lambda$ in 5 seconds!

### Solved Examples (Topic 17.3)

#### Example 1
When light of wavelength $400\ \text{nm}$ hits a metal, stopping potential is $1.1\ \text{V}$. Find the metal's work function and threshold wavelength. ($hc = 1240\ \text{eV}\cdot\text{nm}$)

**Solution:**
1. Photon energy: $E = \frac{1240}{400} = 3.1\ \text{eV}$.
2. Work function: $\phi_0 = E - eV_0 = 3.1 - 1.1 = 2.0\ \text{eV}$.
3. Threshold wavelength: $\lambda_0 = \frac{1240}{2.0} = 620\ \text{nm}$.

#### Example 2
When light of wavelength $\lambda$ shines on a metal plate, stopping potential is $3.0\ \text{V}$; at wavelength $2\lambda$, stopping potential drops to $1.0\ \text{V}$. Find the threshold wavelength $\lambda_0$.

**Solution:**
1. $\frac{3.0}{1.0} = \frac{1/\lambda - 1/\lambda_0}{1/(2\lambda) - 1/\lambda_0}$.
2. $\frac{3}{2\lambda} - \frac{3}{\lambda_0} = \frac{1}{\lambda} - \frac{1}{\lambda_0} \implies \frac{1}{2\lambda} = \frac{2}{\lambda_0} \implies \lambda_0 = 4\lambda$.

#### Example 3
Light of frequency $1.0 \times 10^{15}\ \text{Hz}$ illuminates a photocathode, giving $K_{\max} = 1.5\ \text{eV}$. If the frequency is raised to $1.5 \times 10^{15}\ \text{Hz}$, find the new $K_{\max}$. ($h = 4.14 \times 10^{-15}\ \text{eV}\cdot\text{s}$)

**Solution:**
1. $\Delta K_{\max} = h\Delta f = (4.14 \times 10^{-15})(0.5 \times 10^{15}) = 2.07\ \text{eV}$.
2. New $K_{\max} = 1.5 + 2.07 = 3.57\ \text{eV}$.

#### Example 4
From a $V_0$-vs-$f$ graph, the line cuts the frequency axis at $f_0 = 5 \times 10^{14}\ \text{Hz}$ and has slope $4.14 \times 10^{-15}\ \text{V}\cdot\text{s}$. Find the work function $\phi_0$ (in eV) and the stopping potential at $f = 1.0 \times 10^{15}\ \text{Hz}$.

**Solution:**
1. Slope $= h/e = 4.14 \times 10^{-15}\ \text{eV}\cdot\text{s}/e$.
2. $\phi_0 = (h f_0) = (4.14 \times 10^{-15})(5 \times 10^{14})\ \text{eV} = 2.07\ \text{eV}$.
3. At $f = 10^{15}\ \text{Hz}$: $V_0 = (4.14 \times 10^{-15})(10^{15} - 5 \times 10^{14}) = 2.07\ \text{V}$.

#### Example 5
A metal has work function $2.0\ \text{eV}$. When illuminated by $\lambda$, $K_{\max} = 1.5\ \text{eV}$. What will $K_{\max}$ become if the wavelength is cut to $\lambda / 2$?

**Solution:**
1. Original photon energy: $E = K_{\max} + \phi_0 = 1.5 + 2.0 = 3.5\ \text{eV}$.
2. Halving wavelength doubles photon energy to $2E = 7.0\ \text{eV}$.
3. New $K_{\max} = 7.0 - 2.0 = 5.0\ \text{eV}$ (note: much more than $2 \times 1.5 = 3.0\ \text{eV}$!).

### Try These (Topic 17.3)

1. **[Conceptual]** In a plot of maximum kinetic energy $K_{\max}$ against incident frequency $f$, the slope of the straight line equals:
a) $e$
b) $h$
c) $h/e$
d) $\phi_0$

2. **[Conceptual]** The $V_0$-versus-$f$ graphs for two different metals Sodium ($\phi = 2.3\ \text{eV}$) and Copper ($\phi = 4.7\ \text{eV}$) are:
a) Perpendicular straight lines
b) Intersecting at the origin
c) Parallel straight lines with slope $h/e$
d) Parabolas

3. **[Conceptual]** If wavelength $\lambda$ ejects photoelectrons with $K_{\max} = 1\ \text{eV}$ from a metal of work function $2\ \text{eV}$, then wavelength $\lambda/2$ will eject electrons with $K_{\max}$ equal to:
a) $2\ \text{eV}$
b) $3\ \text{eV}$
c) $4\ \text{eV}$
d) $5\ \text{eV}$

4. **[Conceptual]** In a photoelectric experiment, increasing the intensity of light of fixed frequency $f > f_0$ changes which quantity?
a) Stopping potential
b) Maximum kinetic energy
c) Threshold frequency
d) Saturation photocurrent

5. **[Conceptual]** The $y$-intercept (at $f = 0$) of the extrapolated stopping potential $V_0$ vs frequency $f$ line is:
a) $-\phi_0$
b) $-\phi_0 / e$
c) $-h/e$
d) $-f_0$

6. **[Conceptual]** Which equation correctly relates maximum photoelectron speed $v_{\max}$ to incident wavelength $\lambda$ and threshold wavelength $\lambda_0$?
a) $\frac{1}{2}mv_{\max}^2 = hc(\lambda - \lambda_0)$
b) $\frac{1}{2}mv_{\max}^2 = hc\left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right)$
c) $mv_{\max} = hc\left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right)$
d) $\frac{1}{2}mv_{\max}^2 = \frac{hc}{\lambda + \lambda_0}$

7. **[Conceptual]** If $f_1 = 2f_0$ produces maximum KE equal to $K$, then $f_2 = 3f_0$ produces maximum KE equal to:
a) $1.5K$
b) $2K$
c) $3K$
d) $4K$

8. **[Conceptual]** A light beam containing two wavelengths $400\ \text{nm}$ and $600\ \text{nm}$ strikes a metal with $\phi_0 = 2.0\ \text{eV}$. The maximum kinetic energy of emitted photoelectrons is determined by: ($hc = 1240\ \text{eV}\cdot\text{nm}$)
a) $600\ \text{nm}$ ($0.07\ \text{eV}$)
b) $400\ \text{nm}$ ($1.1\ \text{eV}$)
c) The average $500\ \text{nm}$ ($0.48\ \text{eV}$)
d) Sum of both energies ($3.17\ \text{eV}$)

9. **[Conceptual]** In a $K_{\max}$-versus-$f$ plot, the $x$-intercept represents:
a) Work function
b) Stopping potential
c) Threshold frequency
d) Planck's constant

10. **[Conceptual]** For a fixed metal, doubling the incident photon frequency (from $f$ to $2f$, where $f > f_0$) makes the stopping potential:
a) Exactly double
b) Less than double
c) More than double
d) Unchanged

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** When light of a given wavelength falls on a metallic surface the stopping potential for photoelectrons is $3.2\ \text{V}$. If a second light having wavelength twice that of the first light is used, the stopping potential drops to $0.7\ \text{V}$. The wavelength of the first light is: ($h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$, $e = 1.6 \times 10^{-19}\ \text{C}$, $c = 3 \times 10^8\ \text{m/s}$)
a) $2.5 \times 10^{-7}\ \text{m}$
b) $2.2 \times 10^{-8}\ \text{m}$
c) $3.1 \times 10^{-7}\ \text{m}$
d) $2.9 \times 10^{-8}\ \text{m}$

12. **[JEE Main 2026 Jan — 21 Jan Shift 1]** A light wave described by $E = 60[\sin(3 \times 10^{15})t + \sin(12 \times 10^{15})t]$ (in SI units) falls on a metal surface of work function $2.8\ \text{eV}$. The maximum kinetic energy of the ejected photoelectron is (approximately): ($h = 6.6 \times 10^{-34}\ \text{J}\cdot\text{s}$, $e = 1.6 \times 10^{-19}\ \text{C}$)
a) $7.8\ \text{eV}$
b) $6.0\ \text{eV}$
c) $5.1\ \text{eV}$
d) $3.8\ \text{eV}$

13. **[JEE Main 2025 Apr]** Assertion A: In photoelectric effect, on increasing the intensity of incident light the stopping potential increases.
    Reason R: Increase in intensity of light increases the rate of photoelectrons emitted, provided the frequency of incident light is greater than threshold frequency.
    Choose the correct answer:
a) Both A and R are true but R is NOT the correct explanation of A
b) A is false but R is true
c) A is true but R is false
d) Both A and R are true and R is the correct explanation of A

14. **[JEE Main 2025 Jan]** In photoelectric effect an EM wave is incident on a metal surface and electrons are ejected from the surface. If the work function of the metal is $2.14\ \text{eV}$ and stopping potential is $2\ \text{V}$, what is the wavelength of the EM wave? (Given $hc = 1242\ \text{eV}\cdot\text{nm}$)
a) $300\ \text{nm}$
b) $400\ \text{nm}$
c) $600\ \text{nm}$
d) $200\ \text{nm}$

15. **[JEE Main 2023 Apr — 06 Apr Shift 2]** The work functions of Aluminium and Gold are $4.1\ \text{eV}$ and $5.1\ \text{eV}$ respectively. The ratio of the slope of the stopping potential versus frequency plot for Gold to that of Aluminium is:
a) $1.24$
b) $2$
c) $1$
d) $1.5$

### Answer Key (Topic 17.3)

1. b
2. c
3. c
4. d
5. b
6. b
7. b
8. b
9. c
10. c
11. a
12. c
13. b
14. a
15. c

### Step-by-Step Solutions (Topic 17.3)

1. **b:** $K_{\max} = hf - \phi_0$ is linear in $f$ with slope $h$.
2. **c:** $V_0 = (h/e)f - \phi_0/e$, giving parallel lines of universal slope $h/e$.
3. **c:** $E = 1 + 2 = 3\ \text{eV}$. At $\lambda/2$, $E' = 6\ \text{eV} \implies K'_{\max} = 6 - 2 = 4\ \text{eV}$.
4. **d:** Intensity sets photon count per second, so saturation current increases while $V_0$, $K_{\max}$, and $f_0$ stay unchanged.
5. **b:** Setting $f = 0$ in $V_0 = (h/e)f - \phi_0/e$ yields $-\phi_0/e$.
6. **b:** $\frac{1}{2}mv_{\max}^2 = \frac{hc}{\lambda} - \frac{hc}{\lambda_0} = hc\left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right)$.
7. **b:** $K = h(2f_0) - hf_0 = hf_0$. For $3f_0$: $K_2 = h(3f_0) - hf_0 = 2hf_0 = 2K$.
8. **b:** Fastest electrons come from the highest-energy photon ($400\ \text{nm}$): $E = 1240/400 = 3.1\ \text{eV} \implies K_{\max} = 3.1 - 2.0 = 1.1\ \text{eV}$.
9. **c:** Setting $K_{\max} = 0$ gives $f = f_0$ (threshold frequency).
10. **c:** $eV_1 = hf - \phi_0$; $eV_2 = 2hf - \phi_0 = 2eV_1 + \phi_0 > 2eV_1$.
11. **a:** Subtracting $e(3.2) = E_1 - \phi_0$ and $e(0.7) = E_1/2 - \phi_0$ gives $E_1/2 = 2.5\ \text{eV} \implies E_1 = 5.0\ \text{eV}$. Thus $\lambda_1 = \frac{hc}{5e} = \frac{6.63 \times 10^{-34} \times 3 \times 10^8}{5 \times 1.6 \times 10^{-19}} \approx 2.5 \times 10^{-7}\ \text{m}$.
12. **c:** Maximum angular frequency is $\omega_2 = 12 \times 10^{15}\ \text{rad/s}$. Photon energy $E_2 = \frac{h\omega_2}{2\pi} = \frac{6.6 \times 10^{-34} \times 12 \times 10^{15}}{2\pi} = 1.26 \times 10^{-18}\ \text{J} \approx 7.9\ \text{eV}$. Thus $K_{\max} = 7.9 - 2.8 = 5.1\ \text{eV}$.
13. **b:** Stopping potential depends on frequency, NOT intensity (A false). Higher intensity increases photon arrival rate and hence photoelectron emission rate (R true).
14. **a:** $E = \phi_0 + eV_s = 2.14 + 2 = 4.14\ \text{eV}$. Thus $\lambda = \frac{1242}{4.14} = 300\ \text{nm}$.
15. **c:** The slope of $V_0$ vs $f$ is $h/e$, independent of work function, so the ratio is $1$.

---
## Topic 17.4: de Broglie Hypothesis, Matter Waves, Thermal Gases & Accelerated Charges

### Full Detailed Explanation

#### Everyday Intuition

If waves (light) can sometimes behave like particles (photons), Louis de Broglie asked in 1924: *"Why shouldn't particles (electrons, protons, atoms, even baseballs) also behave like waves?"*

Every moving object of momentum $p = mv$ carries a **matter wave** of wavelength $\lambda = h/p$. Because Planck's constant $h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$ is fantastically tiny, a cricket ball's wavelength is smaller than $10^{-34}\ \text{m}$—completely invisible! An electron, however, is $10^{29}$ times lighter, so its wavelength is roughly **one atomic diameter** ($\sim 1\ \text{\AA}$)—right in the X-ray range—making electron microscopes possible!

#### Step-by-Step Concept Mechanism

1. **The Universal de Broglie Formula:**
   $$\lambda = \frac{h}{p} = \frac{h}{mv} = \frac{h}{\sqrt{2mK}}$$
   where $K = \frac{p^2}{2m}$ is the non-relativistic kinetic energy.
   - **Same $\lambda \iff$ Same momentum $p$!** (Regardless of mass $m$!)
   - **Same $\lambda$, comparing $K$:** Since $K = \frac{p^2}{2m}$, $K \propto \frac{1}{m}$ (the lighter particle carries **more** kinetic energy!).
   - **Same $K$, comparing $\lambda$:** $\lambda \propto \frac{1}{\sqrt{m}}$ (the heavier particle has **shorter** $\lambda$!).
   - **Particle disintegrating at rest ($M_0 \to m_1 + m_2$):** Momentum conservation forces $|\vec p_1| = |\vec p_2| \implies \lambda_1 = \lambda_2$ (**ratio always $1 : 1$**!).

2. **Charged Particle Accelerated Through Potential Difference $V$:**
   - Kinetic energy gained from rest: $K = qV$.
   - Substitute into $\lambda = h / \sqrt{2mK}$:
     $$\lambda = \frac{h}{\sqrt{2 m q V}}$$
   - **Useful shortcut values (in Angstroms, $1\ \text{\AA} = 10^{-10}\ \text{m}$):**
     - **Electron** ($m_e = 9.11 \times 10^{-31}\ \text{kg}, q = e$): $\lambda_e = \frac{12.27}{\sqrt{V}}\ \text{\AA} = \frac{1.227}{\sqrt{V}}\ \text{nm}$.
     - **Proton** ($m_p \approx 1836\, m_e, q = e$): $\lambda_p = \frac{0.286}{\sqrt{V}}\ \text{\AA}$.
     - **Alpha particle** ($m_\alpha = 4 m_p, q_\alpha = 2e$): $\lambda_\alpha = \frac{0.101}{\sqrt{V}}\ \text{\AA}$.
   - **Masses & charges quick table (bullet form):**
     - Proton ($p$): mass $m_p$, charge $e$.
     - Deuteron ($d$): mass $2 m_p$, charge $e$.
     - Alpha ($\alpha$): mass $4 m_p$, charge $2e$.
     - Notice: for the **same** $V$, $\lambda_d / \lambda_\alpha = \sqrt{\frac{4 m_p \cdot 2e}{2 m_p \cdot e}} = \sqrt{4} = 2$!

3. **Thermal Matter Waves (Gas Molecules & Neutrons at Temperature $T$):**
   - Average translational kinetic energy in 3D at absolute temperature $T$ (in Kelvin!): $K = \frac{3}{2} k_B T$, where $k_B = 1.38 \times 10^{-23}\ \text{J/K}$.
   - Substitute $2mK = 3 m k_B T$:
     $$\lambda_{\text{thermal}} = \frac{h}{\sqrt{3 m k_B T}} \propto \frac{1}{\sqrt{mT}}$$
   - Always convert Celsius to Kelvin first: $T(\text{K}) = T(^\circ\text{C}) + 273$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr174" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">de Broglie Matter Wave: λ = h / √(2mK) Curve &amp; Key Scaling Laws</text>
  <!-- Axes -->
  <line x1="75" y1="185" x2="365" y2="185" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr174)"/>
  <line x1="95" y1="205" x2="95" y2="42" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr174)"/>
  <text x="374" y="189" font-size="11" font-weight="bold" fill="currentColor">K (or V)</text>
  <text x="104" y="50" font-size="11" font-weight="bold" fill="currentColor">λ</text>
  <!-- Electron curve (top, smallest mass) -->
  <path d="M 112 52 Q 130 108, 195 130 Q 260 146, 345 152" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <text x="330" y="143" text-anchor="end" font-size="10" font-weight="bold" fill="#2563EB">Electron (λe largest)</text>
  <!-- Proton curve (middle) -->
  <path d="M 112 88 Q 135 134, 195 152 Q 260 163, 345 167" fill="none" stroke="#B8860B" stroke-width="2.3"/>
  <text x="330" y="162" text-anchor="end" font-size="10" font-weight="bold" fill="#B8860B">Proton (λp)</text>
  <!-- Alpha curve (bottom, largest mass) -->
  <path d="M 112 122 Q 140 156, 195 169 Q 260 175, 345 178" fill="none" stroke="#DC2626" stroke-width="2.3"/>
  <text x="330" y="179" text-anchor="end" font-size="10" font-weight="bold" fill="#DC2626">Alpha (λα smallest)</text>
  <!-- Right summary card -->
  <rect x="400" y="52" width="215" height="145" rx="6" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="507" y="75" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0F9D58">4 Essential Ratios</text>
  <text x="415" y="100" font-size="10" fill="currentColor">1. Same λ =&gt; p1 = p2</text>
  <text x="415" y="122" font-size="10" fill="currentColor">2. Same K =&gt; λ ∝ 1/√m</text>
  <text x="415" y="144" font-size="10" fill="currentColor">3. Same V =&gt; λ ∝ 1/√(mq)</text>
  <text x="415" y="166" font-size="10" fill="currentColor">4. Thermal =&gt; λ = h/√(3mkBT)</text>
  <text x="415" y="186" font-size="9.5" fill="#64748B">λe ≈ 12.27 / √V (Å)</text>
  <text x="320" y="222" text-anchor="middle" font-size="10.5" fill="#64748B">At equal kinetic energy: λe &gt; λp &gt; λd &gt; λα  (mass increases: me &lt; mp &lt; md &lt; mα)</text>
</svg>

#### Formulas, Symbols & Conditions

- **General de Broglie wavelength:** $\lambda = \frac{h}{p} = \frac{h}{mv} = \frac{h}{\sqrt{2mK}}$.
- **Accelerated charge:** $\lambda = \frac{h}{\sqrt{2mqV}}$; electron $\lambda_e = \frac{12.27}{\sqrt{V}}\ \text{\AA}$.
- **Thermal particle:** $\lambda = \frac{h}{\sqrt{3mk_B T}}$ (with $T$ in Kelvin).
- **Fractional energy-wavelength change:** If $\lambda_2 = f\lambda_1$, then $K_2 = K_1 / f^2$.

#### Common Mistakes & Traps

- **Trap 1: Using Celsius instead of Kelvin** in $\lambda = h/\sqrt{3mk_B T}$. Always add $273$!
- **Trap 2: Confusing $\lambda \propto 1/\sqrt{E}$ with $\lambda \propto 1/E$.** Photons satisfy $\lambda = hc/E \propto 1/E$, whereas massive non-relativistic particles satisfy $\lambda = h/\sqrt{2mE} \propto 1/\sqrt{E}$!
- **Trap 3: Forgetting the charge $q_\alpha = 2e$** when accelerating an $\alpha$-particle through potential $V$!
- **Trap 4: Calculating $\lambda_e/\lambda_p$ at equal $V$ vs equal $K$.** Since both have $|q| = e$, $\lambda_e/\lambda_p = \sqrt{m_p/m_e} \approx \sqrt{1836} \approx 42.8 \approx 43$ in both cases.

#### JEE Main Speed Shortcuts

- **Quick percentage change:** If $\lambda$ decreases to $75\% = \frac{3}{4}$ of original, $K \propto 1/\lambda^2$ jumps to $(4/3)^2 = \frac{16}{9}K$, so **extra** energy needed $= \frac{7}{9}K$ in 4 seconds!
- **Rest explosion rule:** Any stationary nucleus/body splitting into two fragments ALWAYS emits two fragments with identical de Broglie wavelength ($\lambda_1 : \lambda_2 = 1 : 1$)!

### Solved Examples (Topic 17.4)

#### Example 1
Find the de Broglie wavelength of an electron accelerated from rest through a potential difference of $144\ \text{V}$.

**Solution:**
1. Use $\lambda_e = \frac{12.27}{\sqrt{V}}\ \text{\AA}$.
2. $\sqrt{144} = 12 \implies \lambda_e = \frac{12.27}{12} \approx 1.02\ \text{\AA} = 0.102\ \text{nm}$.

#### Example 2
Calculate the de Broglie wavelength of a thermal neutron ($m_n = 1.67 \times 10^{-27}\ \text{kg}$) at room temperature $T = 300\ \text{K}$. ($h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$, $k_B = 1.38 \times 10^{-23}\ \text{J/K}$)

**Solution:**
1. $3 m_n k_B T = 3(1.67 \times 10^{-27})(1.38 \times 10^{-23})(300) = 2.074 \times 10^{-47}$.
2. $\sqrt{2.074 \times 10^{-47}} \approx 4.55 \times 10^{-24}$.
3. $\lambda = \frac{6.63 \times 10^{-34}}{4.55 \times 10^{-24}} \approx 1.46 \times 10^{-10}\ \text{m} = 1.46\ \text{\AA}$.

#### Example 3
A proton and an $\alpha$-particle are accelerated through the same potential difference $V$. Find the ratio $\lambda_p : \lambda_\alpha$.

**Solution:**
1. $\frac{\lambda_p}{\lambda_\alpha} = \sqrt{\frac{m_\alpha q_\alpha}{m_p q_p}} = \sqrt{\frac{4 m_p \cdot 2e}{m_p \cdot e}} = \sqrt{8} = 2\sqrt{2} : 1$.

#### Example 4
An electron moves at kinetic energy $E$ with de Broglie wavelength $\lambda$. If its kinetic energy is reduced to $E/4$, what does its de Broglie wavelength become?

**Solution:**
1. $\lambda \propto 1/\sqrt{E} \implies \lambda' = \lambda\sqrt{\frac{E}{E/4}} = 2\lambda$.

#### Example 5
Calculate the de Broglie wavelength of a $0.15\ \text{kg}$ cricket ball thrown at $40\ \text{m/s}$, and explain why wave effects are unobservable.

**Solution:**
1. $p = mv = 0.15 \times 40 = 6.0\ \text{kg}\cdot\text{m/s}$.
2. $\lambda = \frac{6.63 \times 10^{-34}}{6.0} = 1.105 \times 10^{-34}\ \text{m}$ — unimaginably smaller than a proton ($\sim 10^{-15}\ \text{m}$), so diffraction cannot ever be observed.

### Try These (Topic 17.4)

1. **[Conceptual]** The de Broglie wavelength of a particle of mass $m$ and kinetic energy $K$ is:
a) $h / (2mK)$
b) $h / \sqrt{2mK}$
c) $\sqrt{2mK} / h$
d) $h\sqrt{2mK}$

2. **[Conceptual]** An electron is accelerated from rest through $100\ \text{V}$. Its approximate de Broglie wavelength is:
a) $12.27\ \text{\AA}$
b) $1.227\ \text{\AA}$
c) $0.123\ \text{\AA}$
d) $122.7\ \text{\AA}$

3. **[Conceptual]** A proton and an electron have identical de Broglie wavelengths. What is the ratio of their linear momenta $p_p : p_e$?
a) $1836 : 1$
b) $1 : 1836$
c) $1 : 1$
d) $43 : 1$

4. **[Conceptual]** For a gas molecule at absolute temperature $T$, its thermal de Broglie wavelength varies with $T$ as:
a) $T$
b) $\sqrt{T}$
c) $1/\sqrt{T}$
d) $1/T$

5. **[Conceptual]** An electron, a proton, and a deuteron all travel with the **same speed** $v$. Which has the longest de Broglie wavelength?
a) Electron
b) Proton
c) Deuteron
d) All three are equal

6. **[Conceptual]** If the momentum of a moving electron is tripled, its de Broglie wavelength:
a) Becomes $3\lambda$
b) Becomes $\lambda/3$
c) Becomes $\lambda/9$
d) Remains unchanged

7. **[Conceptual]** A proton and an $\alpha$-particle are accelerated through $2\ \text{V}$ and $4\ \text{V}$ respectively. The ratio $\lambda_p : \lambda_\alpha$ is:
a) $2 : 1$
b) $4 : 1$
c) $8 : 1$
d) $16 : 1$

8. **[Conceptual]** What is the approximate de Broglie wavelength ratio $\lambda_e / \lambda_p$ when both electron and proton are accelerated through the same $100\ \text{V}$? ($m_p \approx 1836\, m_e$)
a) $1 : 43$
b) $43 : 1$
c) $1836 : 1$
d) $1 : 1$

9. **[Conceptual]** A particle of mass $m$ moving at kinetic energy $E$ has wavelength $\lambda$. If its kinetic energy is increased to $4E$, its wavelength becomes:
a) $4\lambda$
b) $2\lambda$
c) $\lambda/2$
d) $\lambda/4$

10. **[Conceptual]** Matter waves (de Broglie waves) are classified as:
a) Electromagnetic waves
b) Mechanical sound waves
c) Probability waves associated with moving mass/momentum
d) Longitudinal pressure waves

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** A particle having electric charge $3 \times 10^{-19}\ \text{C}$ and mass $6 \times 10^{-27}\ \text{kg}$ is accelerated by applying an electric potential of $1.21\ \text{V}$. Wavelength of the matter wave associated with the particle is $\alpha \times 10^{-12}\ \text{m}$. The value of $\alpha$ is: (Take $h = 6.6 \times 10^{-34}\ \text{J}\cdot\text{s}$)
a) $5$
b) $10$
c) $11$
d) $20$

12. **[JEE Main 2026 Jan — 23 Jan Shift 1]** The de Broglie wavelength of an oxygen molecule at $27^\circ\text{C}$ is $x \times 10^{-12}\ \text{m}$. The value of $x$ is: ($h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$, $k_B = 1.38 \times 10^{-23}\ \text{J/K}$, mass of oxygen molecule $= 5.31 \times 10^{-26}\ \text{kg}$)
a) $24$
b) $26$
c) $30$
d) $20$

13. **[JEE Main 2026 Jan — 28 Jan Shift 1]** The ratio of the de Broglie wavelength of a deuteron with kinetic energy $E$ to that of an alpha particle with kinetic energy $2E$ is $n : 1$. The value of $n$ is: (Assume mass of proton $=$ mass of neutron)
a) $1$
b) $2$
c) $4$
d) $\sqrt{2}$

14. **[JEE Main 2025 Jan]** A sub-atomic particle of mass $10^{-30}\ \text{kg}$ is moving with a velocity $2.21 \times 10^6\ \text{m/s}$. Under the matter wave consideration, the particle will behave closely like: ($h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$)
a) Visible radiation
b) Gamma rays
c) Infra-red radiation
d) X-rays

15. **[JEE Main 2023 Apr — 10 Apr Shift 1]** The de Broglie wavelength of a molecule in a gas at room temperature ($300\ \text{K}$) is $\lambda_1$. If the temperature of the gas is increased to $600\ \text{K}$, then the de Broglie wavelength of the same gas molecule becomes:
a) $\lambda_1 / 2$
b) $\sqrt{2}\lambda_1$
c) $\lambda_1 / \sqrt{2}$
d) $2\lambda_1$

### Answer Key (Topic 17.4)

1. b
2. b
3. c
4. c
5. a
6. b
7. b
8. b
9. c
10. c
11. b
12. b
13. b
14. d
15. c

### Step-by-Step Solutions (Topic 17.4)

1. **b:** Since $p = \sqrt{2mK}$, $\lambda = h / \sqrt{2mK}$.
2. **b:** $\lambda_e = 12.27 / \sqrt{100} = 1.227\ \text{\AA}$.
3. **c:** $\lambda = h/p$, so equal wavelengths guarantee strictly equal momenta ($1 : 1$).
4. **c:** $\lambda = h/\sqrt{3mk_B T} \propto 1/\sqrt{T}$.
5. **a:** At equal speed $v$, $\lambda = h/(mv) \propto 1/m$, so the lightest particle (electron) has the longest $\lambda$.
6. **b:** $\lambda \propto 1/p$, so tripling $p$ yields $\lambda/3$.
7. **b:** $\frac{\lambda_p}{\lambda_\alpha} = \sqrt{\frac{m_\alpha q_\alpha V_\alpha}{m_p q_p V_p}} = \sqrt{\frac{4 \cdot 2 \cdot 4}{1 \cdot 1 \cdot 2}} = \sqrt{16} = 4 : 1$.
8. **b:** $\lambda_e / \lambda_p = \sqrt{m_p/m_e} = \sqrt{1836} \approx 42.8 \approx 43 : 1$.
9. **c:** $\lambda' = \lambda / \sqrt{4} = \lambda/2$.
10. **c:** de Broglie waves are non-electromagnetic quantum probability waves tied to momentum $p$.
11. **b:** $v = \sqrt{\frac{2qV}{m}} = \sqrt{\frac{2(3\times 10^{-19})(1.21)}{6\times 10^{-27}}} = \sqrt{1.21 \times 10^8} = 1.1 \times 10^4\ \text{m/s}$. Then $\lambda = \frac{6.6 \times 10^{-34}}{(6\times 10^{-27})(1.1\times 10^4)} = 10^{-11}\ \text{m} = 10 \times 10^{-12}\ \text{m} \implies \alpha = 10$.
12. **b:** $T = 27 + 273 = 300\ \text{K}$. $\lambda = \frac{6.63 \times 10^{-34}}{\sqrt{3(5.31\times 10^{-26})(1.38\times 10^{-23})(300)}} = \frac{6.63\times 10^{-34}}{2.57\times 10^{-23}} = 2.58 \times 10^{-11}\ \text{m} \approx 26 \times 10^{-12}\ \text{m} \implies x = 26$.
13. **b:** $\lambda_d = \frac{h}{\sqrt{2(2m_p)E}} = \frac{h}{\sqrt{4m_p E}}$; $\lambda_\alpha = \frac{h}{\sqrt{2(4m_p)(2E)}} = \frac{h}{\sqrt{16m_p E}}$. Ratio $\lambda_d/\lambda_\alpha = \sqrt{16/4} = 2$.
14. **d:** $\lambda = \frac{6.63 \times 10^{-34}}{10^{-30} \times 2.21 \times 10^6} = 3 \times 10^{-10}\ \text{m} = 0.3\ \text{nm}$, squarely in the X-ray band ($10^{-3}$–$1\ \text{nm}$).
15. **c:** $\lambda_2 / \lambda_1 = \sqrt{T_1/T_2} = \sqrt{300/600} = 1/\sqrt{2} \implies \lambda_2 = \lambda_1/\sqrt{2}$.

---

## Topic 17.5: Matter Waves in Fields & Atoms, Relativistic Energy-Momentum & Comparisons

### Full Detailed Explanation

#### Everyday Intuition

Picture an electron skating across a glassy rink with initial momentum $mv_0$ along the $x$-axis. Turn on a **uniform magnetic field** $\vec B$ sideways: the magnetic force always pushes *perpendicular* to the electron's motion, bending its path into a circle **without speeding it up or slowing it down**. So its de Broglie wavelength **never changes**!

Now turn on a **uniform electric field** $\vec E$ perpendicular to the initial velocity instead: the electric force pulls relentlessly sideways, growing $v_\perp(t)$, increasing the total speed $\sqrt{v_0^2 + v_\perp^2}$—so the de Broglie wavelength **shrinks steadily over time**!

#### Step-by-Step Concept Mechanism

1. **Time Evolution of $\lambda$ in Uniform Fields:**
   - **Pure uniform magnetic field $\vec B$ (any angle!):**
     - Work done by magnetic force is strictly **zero** ($W = 0$), so speed $|\vec v(t)| = v_0$ stays constant $\implies$ **$\lambda(t) = \lambda_0$ (unchanged!)**.
   - **Uniform electric field $\vec E = -E_0\hat k$ perpendicular to initial $\vec v_0 = v_0\hat i$:**
     - Velocity of electron ($q = -e$): $\vec v(t) = v_0\hat i + \frac{e E_0 t}{m}\hat k$.
     - Speed: $v(t) = \sqrt{v_0^2 + \frac{e^2 E_0^2 t^2}{m^2}} = v_0\sqrt{1 + \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}$.
     - Wavelength at time $t$:
       $$\lambda(t) = \frac{\lambda_0}{\sqrt{1 + \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}}$$

2. **de Broglie Standing Waves in Bohr Orbits:**
   - For a stable circular orbit of radius $r$ to avoid cancelling itself out, its circumference must hold an exact integer number of electron wavelengths:
     $$2\pi r = n\lambda \implies \lambda = \frac{2\pi r}{n}$$
   - Since in hydrogen-like Bohr orbits $r_n \propto n^2$, we immediately get:
     $$\lambda_n \propto \frac{n^2}{n} = n$$
   - Example: Ground state ($n = 1$) vs 3rd excited state ($n = 4$) $\implies \lambda_4 / \lambda_1 = 4$!

3. **Relativistic Energy-Momentum Relation:**
   - Einstein's exact total energy relation for a particle of rest mass $m$ and momentum $p$:
     $$E^2 = p^2 c^2 + m^2 c^4$$
   - Special cases:
     - **At rest ($p = 0$):** $E = mc^2$ (rest-mass energy).
     - **Massless photon ($m = 0$):** $E = pc$.

4. **Comparing Particle $\lambda$ vs Photon $\lambda$:**
   - **Case A — Same Energy $E$:**
     - Photon: $\lambda_{\text{ph}} = \frac{hc}{E}$.
     - Non-relativistic particle (mass $m$): $\lambda_p = \frac{h}{\sqrt{2mE}}$.
     - Ratio:
       $$\frac{\lambda_p}{\lambda_{\text{ph}}} = \frac{1}{c}\sqrt{\frac{E}{2m}}$$
   - **Case B — Same de Broglie Wavelength $\lambda$:**
     - Same $\lambda \implies$ same momentum $p = mv = E_{\text{ph}}/c$.
     - Particle KE $= \frac{1}{2}mv^2 = \frac{pv}{2}$, while photon energy $= pc$.
     - Ratio:
       $$\frac{K_{\text{particle}}}{E_{\text{photon}}} = \frac{v}{2c}$$

5. **Photoelectron Bent into a Semicircle by Transverse $\vec B$:**
   - Emitted normally from a plate with $K_{\max} = \frac{hc}{\lambda} - \phi_0 \implies p_{\max} = \sqrt{2m\left(\frac{hc}{\lambda} - \phi_0\right)}$.
   - Circular radius $R = \frac{p_{\max}}{eB}$; distance along the plate from emission point $A$ to impact point $B$ is the **diameter**:
     $$d_{AB} = 2R = \frac{\sqrt{8m\left(\frac{hc}{\lambda} - \phi_0\right)}}{eB}$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr175r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr175b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Bohr Orbit Standing Matter Wave (Left) &amp; Particle in B vs E Field (Right)</text>
  <!-- Left: Bohr orbit standing wave n=4 -->
  <circle cx="155" cy="128" r="62" fill="none" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4,3"/>
  <path d="M 217 128 C 228 104, 212 72, 186 74 C 170 76, 165 56, 155 56 C 145 56, 140 76, 124 74 C 98 72, 82 104, 93 128 C 104 152, 88 184, 124 182 C 140 180, 145 200, 155 200 C 165 200, 170 180, 186 182 C 222 184, 206 152, 217 128 Z" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="155" cy="128" r="8" fill="#DC2626"/>
  <text x="155" y="132" text-anchor="middle" font-size="9" font-weight="bold" fill="#FFFFFF">+</text>
  <text x="155" y="218" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">2πr = nλ (here n = 4 =&gt; λ ∝ n)</text>
  <!-- Divider -->
  <line x1="315" y1="45" x2="315" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right top: Pure B field -->
  <rect x="342" y="52" width="268" height="72" rx="6" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.4"/>
  <text x="358" y="75" font-size="11" font-weight="bold" fill="#0F9D58">Uniform B-Field (No Work Done)</text>
  <text x="358" y="96" font-size="10.5" fill="currentColor">Speed |v| stays v0  =&gt;  λ(t) = λ0</text>
  <text x="358" y="114" font-size="9.5" fill="#64748B">Direction bends, kinetic energy unchanged</text>
  <!-- Right bottom: Perpendicular E field -->
  <rect x="342" y="138" width="268" height="82" rx="6" fill="#DC2626" fill-opacity="0.09" stroke="#DC2626" stroke-width="1.4"/>
  <text x="358" y="160" font-size="11" font-weight="bold" fill="#DC2626">Perpendicular E-Field (Accelerates)</text>
  <text x="358" y="182" font-size="10.5" fill="currentColor">v(t) = √(v0² + (eE0t/m)²)</text>
  <text x="358" y="203" font-size="10" fill="#64748B">λ(t) = λ0 / √(1 + e²E0²t² / m²v0²)  (shrinks!)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Magnetic field ($\vec B$):** $\lambda(t) = \lambda_0$ (constant).
- **Perpendicular electric field ($\vec E \perp \vec v_0$):** $\lambda(t) = \frac{\lambda_0}{\sqrt{1 + \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}}$.
- **Bohr orbit quantization:** $2\pi r_n = n\lambda_n \implies \lambda_n \propto n$ (for same $Z$).
- **Relativistic energy-momentum:** $E^2 = p^2 c^2 + m^2 c^4$.
- **Same-energy ratio (particle to photon):** $\frac{\lambda_p}{\lambda_{\text{ph}}} = \frac{1}{c}\sqrt{\frac{E}{2m}}$.
- **Same-$\lambda$ energy ratio (electron to photon):** $\frac{K_e}{E_{\text{ph}}} = \frac{v}{2c}$.

#### Common Mistakes & Traps

- **Trap 1: Thinking magnetic field bends speed and changes $\lambda$.** Magnetic force is always perpendicular to $\vec v$, so $dK/dt = 0$ and $\lambda$ is strictly **constant**!
- **Trap 2: Writing $E^2 = p^2 c^2 + m^2 c^2$ instead of $m^2 c^4$.** Always check dimensions: $mc^2$ is energy, so its square is $m^2 c^4$!
- **Trap 3: Putting $\sqrt{1 + \dots}$ in the numerator** for $\lambda(t)$ in a perpendicular $\vec E$-field! Speed grows, so $\lambda = h/(mv)$ must **decrease** (square root goes in the denominator!).
- **Trap 4: Confusing Bohr orbit index ($n = 4$ for 3rd excited state).** Ground is $n = 1$, 1st excited is $n = 2$, 2nd excited is $n = 3$, **3rd excited is $n = 4$**!

#### JEE Main Speed Shortcuts

- **Dimension-check killer:** Eliminate any relativistic formula options without $m^2 c^4$ in 2 seconds!
- **Bohr wavelength ratio:** Forget dividing $r_4 / r_1$ numerically — simply recall $\lambda_n = \frac{2\pi r_n}{n} \propto n$, so 3rd excited ($n = 4$) to ground ($n = 1$) is immediately **$4$**!

### Solved Examples (Topic 17.5)

#### Example 1
An electron in the ground state ($n = 1$) of hydrogen has de Broglie wavelength $\lambda_1$. Find the ratio of its de Broglie wavelength in the 2nd excited state to the ground state.

**Solution:**
1. 2nd excited state means $n = 3$.
2. Since $r_n = n^2 a_0$ and $2\pi r_n = n\lambda_n$, $\lambda_n = 2\pi n a_0 \propto n$.
3. Ratio $\lambda_3 / \lambda_1 = 3 / 1 = 3$.

#### Example 2
An electron enters a uniform magnetic field $\vec B = 0.05\hat j\ \text{T}$ with velocity $\vec v = 2 \times 10^6\hat i\ \text{m/s}$. What is its de Broglie wavelength after $5\ \text{s}$?

**Solution:**
1. A pure magnetic field does zero work, leaving speed $v = 2 \times 10^6\ \text{m/s}$ constant.
2. $\lambda = \frac{h}{mv} = \frac{6.63 \times 10^{-34}}{(9.11 \times 10^{-31})(2 \times 10^6)} \approx 3.64 \times 10^{-10}\ \text{m} = 3.64\ \text{\AA}$ (identical to $t = 0$!).

#### Example 3
An electron moving at $v = 3 \times 10^6\ \text{m/s}$ and a photon have the exact same wavelength $\lambda$. Find the ratio of the electron's kinetic energy to the photon's energy.

**Solution:**
1. $\frac{K_e}{E_{\text{ph}}} = \frac{v}{2c} = \frac{3 \times 10^6}{2(3 \times 10^8)} = \frac{1}{200} = 0.005$.

#### Example 4
Find the cut-off wavelength $\lambda_c$ of X-rays produced when electrons of de Broglie wavelength $\lambda$ strike a heavy metal target.

**Solution:**
1. Electron kinetic energy: $K = \frac{p^2}{2m} = \frac{h^2}{2m\lambda^2}$.
2. All KE converts into the shortest-wavelength photon: $\frac{hc}{\lambda_c} = \frac{h^2}{2m\lambda^2} \implies \lambda_c = \frac{2mc\lambda^2}{h}$.

#### Example 5
An electron initially moves along $+x$ with velocity $v_0$ and enters a uniform electric field $\vec E = +E_0\hat j$. Write its de Broglie wavelength at time $t$ and verify the $t = 0$ limit.

**Solution:**
1. Acceleration $\vec a = -\frac{eE_0}{m}\hat j \implies v_y(t) = -\frac{eE_0 t}{m}$.
2. Speed $v(t) = \sqrt{v_0^2 + \frac{e^2 E_0^2 t^2}{m^2}} = v_0\sqrt{1 + \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}$.
3. $\lambda(t) = \frac{\lambda_0}{\sqrt{1 + \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}}$. At $t = 0$, the denominator becomes $1$, recovering $\lambda(0) = \lambda_0$.

### Try These (Topic 17.5)

1. **[Conceptual]** How many complete de Broglie wavelengths fit along the circumference of the $n = 4$ Bohr orbit of a hydrogen atom?
a) $1$
b) $2$
c) $4$
d) $16$

2. **[Conceptual]** A proton initially at $\vec v = v_0\hat i$ enters a uniform magnetic field $\vec B = B_0\hat k$. After time $t$, its de Broglie wavelength:
a) Increases linearly with $t$
b) Decreases as $1/t$
c) Oscillates sinusoidally
d) Remains constant at $\lambda_0$

3. **[Conceptual]** A proton moving at speed $v \ll c$ and a photon share the same wavelength $\lambda$. The ratio of the proton's kinetic energy to the photon's energy is:
a) $v/c$
b) $v/(2c)$
c) $2c/v$
d) $v^2/c^2$

4. **[Conceptual]** In a hydrogen atom, the de Broglie wavelength of the electron in the $n$-th Bohr orbit scales with principal quantum number $n$ as:
a) $n^2$
b) $n$
c) $1/n$
d) $1/n^2$

5. **[Conceptual]** The dimension of $m^2 c^4$ matches that of:
a) Energy
b) Energy squared ($E^2$)
c) Momentum squared ($p^2$)
d) Force

6. **[Conceptual]** If an electron moves along $+x$ and enters an electric field along $-x$ (opposing its motion initially), its de Broglie wavelength immediately after entering:
a) Decreases
b) Increases
c) Remains constant
d) Immediately drops to zero

7. **[Conceptual]** Which equation relates the shortest (cut-off) X-ray wavelength $\lambda_c$ produced by an electron of de Broglie wavelength $\lambda$?
a) $\lambda_c = \lambda$
b) $\lambda_c = \frac{2mc\lambda^2}{h}$
c) $\lambda_c = \frac{h}{2mc\lambda}$
d) $\lambda_c = \frac{h\lambda}{mc}$

8. **[Conceptual]** A particle of mass $m$ accelerated through potential $V$ enters a uniform perpendicular field $B$ and bends into a semicircle of radius $R$. Its de Broglie wavelength is:
a) $h / (qBR)$
b) $hqBR$
c) $hR / (qB)$
d) $qBR / h$

9. **[Conceptual]** In the Bohr model, setting $2\pi r = n\lambda$ with $\lambda = h/(mv)$ directly reproduces:
a) Coulomb's law
b) Quantization of angular momentum $mvr = nh/(2\pi)$
c) Newton's law of gravitation
d) Einstein's photoelectric equation

10. **[Conceptual]** A massless photon of energy $E$ satisfies $E^2 = p^2 c^2 + m^2 c^4$ with $m = 0$, giving:
a) $E = p c^2$
b) $E = p / c$
c) $E = p c$
d) $E = p^2 c$

11. **[JEE Main 2025 Apr]** An electron of mass $m$ with initial velocity (at $t = 0$) $\vec v = v_0\hat i$ ($v_0 > 0$) enters a magnetic field $\vec B = B_0\hat j$. If the initial de Broglie wavelength at $t = 0$ is $\lambda_0$, then its value after time $t$ would be:
a) $\frac{\lambda_0}{\sqrt{1 - e^2 B_0^2 t^2 / m^2}}$
b) $\frac{\lambda_0}{\sqrt{1 + e^2 B_0^2 t^2 / m^2}}$
c) $\lambda_0\sqrt{1 + e^2 B_0^2 t^2 / m^2}$
d) $\lambda_0$

12. **[JEE Main 2025 Jan]** The energy $E$ and momentum $p$ of a moving body of mass $m$ are related by some equation. Given that $c$ represents the speed of light, identify the correct equation:
a) $E^2 = pc^2 + m^2 c^2$
b) $E^2 = p^2 c^2 + m^2 c^2$
c) $E^2 = pc^2 + m^2 c^4$
d) $E^2 = p^2 c^2 + m^2 c^4$

13. **[JEE Main 2025 Jan]** An electron in the ground state of the hydrogen atom has an orbital radius of $5.3 \times 10^{-11}\ \text{m}$, while that for the electron in the third excited state is $8.48 \times 10^{-10}\ \text{m}$. The ratio of the de Broglie wavelengths of the electron in the excited state to that in the ground state is:
a) $3$
b) $16$
c) $9$
d) $4$

14. **[JEE Main 2025 Jan]** An electron of mass $m$ with initial velocity $\vec v = v_0\hat i$ ($v_0 > 0$) enters an electric field $\vec E = -E_0\hat k$. If the initial de Broglie wavelength is $\lambda_0$, the value after time $t$ would be:
a) $\frac{\lambda_0}{\sqrt{1 + \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}}$
b) $\lambda_0\sqrt{1 + \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}$
c) $\frac{\lambda_0}{\sqrt{1 - \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}}$
d) $\lambda_0$

15. **[JEE Main 2025 Jan]** A proton of mass $m_p$ has the same energy $E$ as that of a photon of wavelength $\lambda$. If the proton is moving at non-relativistic speed, then the ratio of its de Broglie wavelength to the wavelength of the photon is:
a) $\frac{1}{c}\sqrt{\frac{E}{m_p}}$
b) $\frac{1}{c}\sqrt{\frac{2E}{m_p}}$
c) $\frac{1}{2c}\sqrt{\frac{E}{m_p}}$
d) $\frac{1}{c}\sqrt{\frac{E}{2m_p}}$

### Answer Key (Topic 17.5)

1. c
2. d
3. b
4. b
5. b
6. b
7. b
8. a
9. b
10. c
11. d
12. d
13. d
14. a
15. d

### Step-by-Step Solutions (Topic 17.5)

1. **c:** Bohr's standing-wave condition $2\pi r_n = n\lambda$ places exactly $4$ full wavelengths on $n = 4$.
2. **d:** Magnetic force does zero work, leaving speed and hence $\lambda_0$ strictly unchanged.
3. **b:** $p = mv = E_{\text{ph}}/c \implies K_p/E_{\text{ph}} = (pv/2)/(pc) = v/(2c)$.
4. **b:** Since $r_n \propto n^2$ and $2\pi r_n = n\lambda_n$, we get $\lambda_n \propto n$.
5. **b:** $mc^2$ is rest energy, so $(mc^2)^2 = m^2 c^4$ has dimensions of $E^2$.
6. **b:** Electric field slows the electron down initially, lowering $p$ and therefore increasing $\lambda = h/p$.
7. **b:** $hc/\lambda_c = p^2/(2m) = h^2/(2m\lambda^2) \implies \lambda_c = \frac{2mc\lambda^2}{h}$.
8. **a:** In a magnetic field, momentum $p = qBR$, so $\lambda = h/p = h/(qBR)$.
9. **b:** $2\pi r = n(h/mv) \implies mvr = nh/(2\pi)$, Bohr's exact postulate!
10. **c:** Setting $m = 0$ leaves $E^2 = p^2 c^2 \implies E = pc$.
11. **d:** Magnetic force is always perpendicular to velocity and performs zero work. Speed remains $v_0$, so $\lambda$ stays $\lambda_0$.
12. **d:** Einstein's relativistic energy-momentum invariant is $E^2 = p^2 c^2 + m^2 c^4$.
13. **d:** Third excited state is $n = 4$. Using $\lambda = \frac{2\pi r}{n}$: $\frac{\lambda_4}{\lambda_1} = \frac{r_4/4}{r_1/1} = \frac{8.48\times 10^{-10}}{4 \times 5.3\times 10^{-11}} = \frac{16}{4} = 4$.
14. **a:** Force $\vec F = -e(-E_0\hat k) = +eE_0\hat k \implies v(t) = v_0\sqrt{1 + \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}$, so $\lambda(t) = \frac{h}{mv(t)} = \frac{\lambda_0}{\sqrt{1 + \frac{e^2 E_0^2 t^2}{m^2 v_0^2}}}$.
15. **d:** $\lambda_p = h/\sqrt{2m_p E}$ and $\lambda_{\text{ph}} = hc/E$. Ratio $\frac{\lambda_p}{\lambda_{\text{ph}}} = \frac{E}{c\sqrt{2m_p E}} = \frac{1}{c}\sqrt{\frac{E}{2m_p}}$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Apr]** A photo-emissive substance is illuminated with radiation of wavelength $\lambda_i$ so that it releases electrons with de Broglie wavelength $\lambda_e$. The longest wavelength of radiation that can emit photoelectrons is $\lambda_0$. Expression for $\lambda_e$ is:
a) $\frac{h}{\sqrt{2mc\left(\frac{1}{\lambda_i} - \frac{1}{\lambda_0}\right)}}$
b) $\sqrt{\frac{h\lambda_0}{2mc}}$
c) $\frac{h}{\sqrt{2mc(\lambda_i - \lambda_0)}}$
d) $\sqrt{\frac{h\lambda_i}{2mc}}$

2. **[JEE Main 2025 Apr]** A monochromatic light is incident on a metallic plate having work function $\phi$. An electron emitted normally from point $A$ with maximum kinetic energy enters a constant magnetic field perpendicular to its velocity, curves, and hits back the plate at point $B$. The distance $AB$ is:
a) $\frac{\sqrt{2m\left(\frac{hc}{\lambda} - \phi\right)}}{eB}$
b) $\frac{\sqrt{m\left(\frac{hc}{\lambda} - \phi\right)}}{eB}$
c) $\frac{\sqrt{8m\left(\frac{hc}{\lambda} - \phi\right)}}{eB}$
d) $\frac{2\sqrt{m\left(\frac{hc}{\lambda} - \phi\right)}}{eB}$

3. **[JEE Main 2025 Jan]** Assertion (A): Emission of electrons in photoelectric effect can be suppressed by applying a sufficiently negative collector potential.
    Reason (R): The negative electric potential which stops emission varies linearly with the frequency of incident radiation.
    Choose the most appropriate answer:
a) (A) is false but (R) is true
b) (A) is true but (R) is false
c) Both (A) and (R) are true and (R) is the correct explanation of (A)
d) Both (A) and (R) are true but (R) is not the correct explanation of (A)

4. **[JEE Main 2025 Jan]** A light source of wavelength $\lambda$ illuminates a metal surface and electrons are ejected with maximum kinetic energy $2\ \text{eV}$. If the same surface is illuminated by light of wavelength $\lambda/2$, the maximum kinetic energy of ejected electrons will be (work function $= 1\ \text{eV}$):
a) $3\ \text{eV}$
b) $2\ \text{eV}$
c) $6\ \text{eV}$
d) $5\ \text{eV}$

5. **[JEE Main 2025 Jan]** In an experiment with photoelectric effect, the stopping potential:
a) increases with increase in the intensity of incident light
b) decreases with increase in the intensity of incident light
c) increases with increase in the wavelength of incident light
d) is $(1/e)$ times the maximum kinetic energy of the emitted photoelectrons

6. **[JEE Main 2024 Apr — 05 Apr Shift 2]** Which of the following statements is NOT true about stopping potential ($V_0$)?
a) It is $1/e$ times the maximum kinetic energy of electrons emitted.
b) It increases with increase in intensity of the incident light.
c) It depends on the nature of emitter material.
d) It depends upon frequency of the incident light.

7. **[JEE Main 2024 Apr — 06 Apr Shift 1]** In a photoelectric experiment, energy of $2.48\ \text{eV}$ irradiates a photosensitive material. The stopping potential was measured to be $0.5\ \text{V}$. Work function of the photosensitive material is:
a) $1.68\ \text{eV}$
b) $2.48\ \text{eV}$
c) $1.98\ \text{eV}$
d) $0.5\ \text{eV}$

8. **[JEE Main 2024 Apr — 06 Apr Shift 1]** Which of the following phenomena is NOT explained by the wave nature of light?
    A. reflection, B. diffraction, C. photoelectric effect, D. interference, E. polarization.
a) E only
b) B, D only
c) C only
d) A, C only

9. **[JEE Main 2024 Apr — 06 Apr Shift 2]** When UV light of wavelength $300\ \text{nm}$ is incident on a metal surface having work function $2.13\ \text{eV}$, electron emission takes place. The stopping potential is: (Given $hc = 1240\ \text{eV}\cdot\text{nm}$)
a) $1.5\ \text{V}$
b) $4.1\ \text{V}$
c) $2\ \text{V}$
d) $4\ \text{V}$

10. **[JEE Main 2024 Apr — 08 Apr Shift 1]** A proton and an electron are associated with the same de Broglie wavelength. The ratio of their kinetic energies $K_p : K_e$ is: (Assume $m_p = 1836\, m_e$)
a) $1 : \sqrt{1836}$
b) $1 : 1836$
c) $\sqrt{1836} : 1$
d) $1836 : 1$

11. **[JEE Main 2024 Apr — 08 Apr Shift 1]** Average force exerted on a non-reflecting surface at normal incidence is $2.4 \times 10^{-4}\ \text{N}$. If $360\ \text{W/cm}^2$ is the light energy flux during a span of $1$ hour $30$ minutes, then the area of the surface is:
a) $0.2\ \text{m}^2$
b) $20\ \text{m}^2$
c) $0.1\ \text{m}^2$
d) $0.02\ \text{m}^2$

12. **[JEE Main 2024 Apr — 09 Apr Shift 1]** A proton, an electron, and an alpha particle have the same kinetic energies. Their de Broglie wavelengths compare as:
a) $\lambda_\alpha < \lambda_p < \lambda_e$
b) $\lambda_e > \lambda_\alpha > \lambda_p$
c) $\lambda_p > \lambda_e > \lambda_\alpha$
d) $\lambda_p < \lambda_e < \lambda_\alpha$

13. **[JEE Main 2024 Apr — 09 Apr Shift 2]** UV light of $4.13\ \text{eV}$ is incident on a photosensitive metal surface having work function $3.13\ \text{eV}$. The maximum kinetic energy of ejected photoelectrons will be:
a) $4.13\ \text{eV}$
b) $3.13\ \text{eV}$
c) $1\ \text{eV}$
d) $7.26\ \text{eV}$

14. **[JEE Main 2024 Jan — 01 Feb Shift 1]** The de Broglie wavelengths of a proton and an $\alpha$-particle are $\lambda$ and $2\lambda$ respectively. The ratio of the velocities of proton and $\alpha$-particle ($v_p : v_\alpha$) will be:
a) $1 : 8$
b) $1 : 2$
c) $4 : 1$
d) $8 : 1$

15. **[JEE Main 2024 Jan — 29 Jan Shift 2]** Two sources of light each emit with a power of $200\ \text{W}$. The ratio of the number of photons emitted per second by each source having wavelengths $300\ \text{nm}$ and $500\ \text{nm}$ respectively will be:
a) $1 : 5$
b) $1 : 3$
c) $5 : 3$
d) $3 : 5$

16. **[JEE Main 2024 Jan — 31 Jan Shift 2]** In a photoelectric effect experiment, light of frequency $1.5$ times the threshold frequency falls on a photosensitive material. If the frequency is halved and intensity is doubled, the number of photoelectrons emitted will be:
a) Doubled
b) Quadrupled
c) Zero
d) Halved

17. **[JEE Main 2023 Apr — 13 Apr Shift 1]** The difference between threshold wavelengths for two metal surfaces $A$ and $B$ having work functions $\phi_A = 9\ \text{eV}$ and $\phi_B = 4.5\ \text{eV}$ in nm is: ($hc = 1242\ \text{eV}\cdot\text{nm}$)
a) $540$
b) $276$
c) $264$
d) $138$

18. **[JEE Main 2021 Aug — 26 Aug Shift 2]** The de Broglie wavelength of a particle having kinetic energy $E$ is $\lambda$. How much extra energy must be given to this particle so that its de Broglie wavelength reduces to $75\%$ of the initial value?
a) $\frac{1}{9}E$
b) $\frac{7}{9}E$
c) $E$
d) $\frac{16}{9}E$

19. **[JEE Main 2021 Jul — 25 Jul Shift 1]** A particle of mass $4M$ at rest disintegrates into two particles of masses $M$ and $3M$ respectively having non-zero velocities. The ratio of de Broglie wavelength of particle of mass $M$ to that of mass $3M$ will be:
a) $1 : 3$
b) $3 : 1$
c) $1 : \sqrt{3}$
d) $1 : 1$

20. **[JEE Main 2021 Mar — 17 Mar Shift 2]** Two identical photocathodes receive light of frequencies $f_1$ and $f_2$ respectively. If the maximum velocities of photoelectrons coming out are $v_1$ and $v_2$ respectively, then:
a) $v_1^2 - v_2^2 = \frac{2h}{m}(f_1 - f_2)$
b) $v_1^2 + v_2^2 = \frac{2h}{m}(f_1 + f_2)$
c) $v_1 + v_2 = \left[\frac{2h}{m}(f_1 + f_2)\right]^{1/2}$
d) $v_1 - v_2 = \left[\frac{2h}{m}(f_1 - f_2)\right]^{1/2}$

21. **[Practice]** A photon has wavelength $500\ \text{nm}$. If $10^{18}$ such photons strike a black absorbing surface every second, what is the radiation force on the surface? ($h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$)
a) $1.33 \times 10^{-9}\ \text{N}$
b) $2.65 \times 10^{-9}\ \text{N}$
c) $3.98 \times 10^{-9}\ \text{N}$
d) $6.63 \times 10^{-10}\ \text{N}$

22. **[Practice]** A $200\ \text{W}$ sodium lamp ($\lambda = 589\ \text{nm}$) radiates isotropically with $25\%$ efficiency. Approximately how many photons pass per second through a $1\ \text{cm}^2$ window located $10\ \text{m}$ away? ($hc = 1240\ \text{eV}\cdot\text{nm}$)
a) $1.18 \times 10^{12}$
b) $1.18 \times 10^{13}$
c) $4.71 \times 10^{13}$
d) $2.36 \times 10^{14}$

23. **[Practice]** A photosensitive plate has work function $\phi_0 = 2.0\ \text{eV}$. When light of wavelength $310\ \text{nm}$ hits it, what is the maximum speed of the emitted electrons? ($m_e = 9.1 \times 10^{-31}\ \text{kg}$, $hc = 1240\ \text{eV}\cdot\text{nm}$)
a) $4.2 \times 10^5\ \text{m/s}$
b) $5.9 \times 10^5\ \text{m/s}$
c) $8.4 \times 10^5\ \text{m/s}$
d) $1.2 \times 10^6\ \text{m/s}$

24. **[Practice]** In a photoelectric cell, stopping potential is $1.5\ \text{V}$ for $\lambda = 400\ \text{nm}$ and $0.5\ \text{V}$ for $\lambda = 600\ \text{nm}$. From this data, the estimated value of Planck's constant $h$ is approximately: ($e = 1.6 \times 10^{-19}\ \text{C}$, $c = 3 \times 10^8\ \text{m/s}$)
a) $6.0 \times 10^{-34}\ \text{J}\cdot\text{s}$
b) $6.4 \times 10^{-34}\ \text{J}\cdot\text{s}$
c) $6.8 \times 10^{-34}\ \text{J}\cdot\text{s}$
d) $7.2 \times 10^{-34}\ \text{J}\cdot\text{s}$

25. **[Practice]** A metal emits photoelectrons when illuminated by violet light ($400\ \text{nm}$) but NOT by green light ($540\ \text{nm}$). Which of the following could be the metal's work function?
a) $1.8\ \text{eV}$
b) $2.2\ \text{eV}$
c) $2.7\ \text{eV}$
d) $3.4\ \text{eV}$

26. **[Practice]** Only $1\%$ of incident photons of wavelength $310\ \text{nm}$ succeed in ejecting photoelectrons from a plate. If the incident beam power is $1.6\ \text{mW}$, what is the saturation photoelectric current? ($hc = 1240\ \text{eV}\cdot\text{nm}$)
a) $0.4\ \mu\text{A}$
b) $4.0\ \mu\text{A}$
c) $40\ \mu\text{A}$
d) $400\ \mu\text{A}$

27. **[Practice]** An electron is accelerated from rest through $25\ \text{V}$. What is its approximate de Broglie wavelength?
a) $0.245\ \text{nm}$
b) $0.49\ \text{nm}$
c) $2.45\ \text{nm}$
d) $1.23\ \text{nm}$

28. **[Practice]** What accelerating potential is needed to give a proton a de Broglie wavelength of $0.0286\ \text{\AA}$? (Use $\lambda_p \approx 0.286/\sqrt{V}\ \text{\AA}$)
a) $10\ \text{V}$
b) $50\ \text{V}$
c) $100\ \text{V}$
d) $1000\ \text{V}$

29. **[Practice]** An electron of mass $m_e$ and a neutron of mass $m_n$ have the same de Broglie wavelength of $1\ \text{\AA}$. Which particle has the higher velocity, and by what approximate factor? ($m_n \approx 1838\, m_e$)
a) Neutron, $1838\times$
b) Electron, $1838\times$
c) Electron, $43\times$
d) Both have equal velocity

30. **[Practice]** Helium gas atoms ($\text{He}$, mass $4\ \text{u}$) and Neon gas atoms ($\text{Ne}$, mass $20\ \text{u}$) are in thermal equilibrium at the same temperature $T$. The ratio $\lambda_{\text{He}} / \lambda_{\text{Ne}}$ is:
a) $5$
b) $\sqrt{5}$
c) $1/\sqrt{5}$
d) $1/5$

31. **[Practice]** A particle of mass $m$ has wavelength $\lambda_1$ when its kinetic energy is $K_1$ and wavelength $\lambda_2$ when its kinetic energy increases by $3K_1$ (to $4K_1$). The ratio $\lambda_1 / \lambda_2$ is:
a) $1/2$
b) $2$
c) $4$
d) $\sqrt{3}$

32. **[Practice]** A beam of UV light ejects electrons of $K_{\max} = 3.0\ \text{eV}$ from a metal plate. A second beam ejects electrons with half the maximum speed. The value of $K_{\max}$ for the second beam is:
a) $1.5\ \text{eV}$
b) $0.75\ \text{eV}$
c) $6.0\ \text{eV}$
d) $0.5\ \text{eV}$

33. **[Practice]** A $1\ \text{keV}$ electron and a $1\ \text{keV}$ photon travel in vacuum. Which has the shorter wavelength?
a) The photon
b) The electron
c) Both have identical wavelengths
d) Cannot be compared

34. **[Practice]** If a metal surface absorbs $10^{16}$ photons/s of energy $5\ \text{eV}$ and emits $5 \times 10^{15}$ electrons/s with average KE $1\ \text{eV}$, how much power is dissipated as heat in the plate? ($e = 1.6 \times 10^{-19}\ \text{C}$)
a) $7.2\ \text{mW}$
b) $8.0\ \text{mW}$
c) $0.8\ \text{mW}$
d) $4.0\ \text{mW}$

35. **[Practice]** If the work function of a metal is doubled, its threshold frequency:
a) Halves
b) Doubles
c) Quadruples
d) Remains unchanged

36. **[Practice]** When a photon hits a metal surface and ejects a photoelectron, the wavelength $\lambda$ of the photon relates to the threshold wavelength $\lambda_0$ and maximum electron speed $v_{\max}$ via a linear plot of $v_{\max}^2$ vs $1/\lambda$. The slope of this line equals:
a) $hc / m$
b) $2hc / m$
c) $h / m$
d) $2h / (mc)$

37. **[Practice]** A metallic sphere of radius $R$ isolated in space is illuminated by UV light of wavelength $\lambda < \lambda_0$. The sphere loses photoelectrons until its positive potential rises to a steady limit $V_{\max}$. That steady potential equals:
a) $\frac{\phi_0}{e}$
b) $\frac{hc}{e\lambda}$
c) $\frac{1}{e}\left(\frac{hc}{\lambda} - \phi_0\right)$
d) $\infty$

38. **[Practice]** An $\alpha$-particle ($m = 4m_p, q = 2e$) enters a uniform perpendicular electric field $\vec E$ with velocity $\vec v_0$. Compared to a proton entering with identical $\vec v_0$, after the same time $t$, which particle experiences a smaller fractional drop in de Broglie wavelength?
a) Proton
b) $\alpha$-particle
c) Both experience identical drop
d) Neither changes wavelength

39. **[Practice]** A $400\ \text{nm}$ light beam illuminates a photocell at intensity $I$. If the intensity is doubled and the wavelength is reduced to $300\ \text{nm}$ (both above threshold), then:
a) Both $V_0$ and $I_{\text{sat}}$ double
b) $V_0$ increases and $I_{\text{sat}}$ becomes $1.5\times$
c) $V_0$ decreases and $I_{\text{sat}}$ doubles
d) $V_0$ increases and $I_{\text{sat}}$ doubles

40. **[Practice]** A dust grain of mass $1\ \mu\text{g}$ moves at speed $1\ \text{mm/s}$. Its de Broglie wavelength is approximately: ($h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$)
a) $6.63 \times 10^{-22}\ \text{m}$
b) $6.63 \times 10^{-25}\ \text{m}$
c) $6.63 \times 10^{-28}\ \text{m}$
d) $6.63 \times 10^{-31}\ \text{m}$

### Answer Key (Unit-End Practice Set)

1. a
2. c
3. d
4. d
5. d
6. b
7. c
8. c
9. c
10. b
11. d
12. a
13. c
14. d
15. d
16. c
17. d
18. b
19. d
20. a
21. a
22. b
23. c
24. b
25. c
26. b
27. a
28. c
29. b
30. b
31. b
32. b
33. b
34. a
35. b
36. b
37. c
38. b
39. b
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **a:** $K_{\max} = hc\left(\frac{1}{\lambda_i} - \frac{1}{\lambda_0}\right)$, so $\lambda_e = \frac{h}{\sqrt{2mK_{\max}}} = \frac{h}{\sqrt{2mc\left(\frac{1}{\lambda_i} - \frac{1}{\lambda_0}\right)}}$.
2. **c:** $p_{\max} = \sqrt{2m\left(\frac{hc}{\lambda} - \phi\right)}$. Electron returns after a semicircle, so distance $d_{AB} = 2R = \frac{2p_{\max}}{eB} = \frac{\sqrt{8m\left(\frac{hc}{\lambda} - \phi\right)}}{eB}$.
3. **d:** Sufficient negative potential repels all photoelectrons (A true), and $V_0 = (h/e)f - \phi_0/e$ varies linearly with $f$ (R true), though R does not explain the mechanism of repulsion in A.
4. **d:** $hc/\lambda = K_1 + \phi_0 = 2 + 1 = 3\ \text{eV}$. At $\lambda/2$, photon energy doubles to $6\ \text{eV}$, so $K_2 = 6 - 1 = 5\ \text{eV}$.
5. **d:** By definition, $eV_0 = K_{\max} \implies V_0 = \frac{1}{e}K_{\max}$.
6. **b:** Stopping potential depends on frequency and emitter material, NOT on light intensity.
7. **c:** $\phi_0 = E - eV_0 = 2.48 - 0.5 = 1.98\ \text{eV}$.
8. **c:** Photoelectric effect requires particle (photon) quantization; wave theory fails to explain it.
9. **c:** $E = \frac{1240}{300} = 4.13\ \text{eV} \implies eV_0 = 4.13 - 2.13 = 2.0\ \text{eV} \implies V_0 = 2\ \text{V}$.
10. **b:** Same $\lambda \implies$ same $p$. Since $K = p^2/(2m)$, $K_p/K_e = m_e/m_p = 1/1836$.
11. **d:** $I = 360\ \text{W/cm}^2 = 3.6 \times 10^6\ \text{W/m}^2$. For non-reflecting absorption: $F = \frac{IA}{c} \implies A = \frac{Fc}{I} = \frac{2.4 \times 10^{-4} \times 3 \times 10^8}{3.6 \times 10^6} = 0.02\ \text{m}^2$.
12. **a:** Equal $K \implies \lambda \propto 1/\sqrt{m}$. Since $m_\alpha > m_p > m_e$, we get $\lambda_\alpha < \lambda_p < \lambda_e$.
13. **c:** $K_{\max} = 4.13 - 3.13 = 1\ \text{eV}$.
14. **d:** $v = \frac{h}{m\lambda} \implies \frac{v_p}{v_\alpha} = \frac{m_\alpha \lambda_\alpha}{m_p \lambda_p} = \frac{4}{1} \cdot \frac{2}{1} = 8 : 1$.
15. **d:** Fixed power $P \implies n \propto \lambda$. Ratio $n_1/n_2 = 300/500 = 3 : 5$.
16. **c:** Halving $1.5 f_0$ gives $0.75 f_0 < f_0$, below threshold — so zero photoelectrons are emitted regardless of intensity!
17. **d:** $\lambda_B - \lambda_A = \frac{1242}{4.5} - \frac{1242}{9} = 276 - 138 = 138\ \text{nm}$.
18. **b:** $\lambda_2 = \frac{3}{4}\lambda_1 \implies K_2 = \left(\frac{4}{3}\right)^2 E = \frac{16}{9}E$. Extra energy $= \frac{16}{9}E - E = \frac{7}{9}E$.
19. **d:** Initial momentum $= 0 \implies$ fragments move with equal and opposite momenta ($p_1 = p_2$), so $\lambda_1 : \lambda_2 = 1 : 1$.
20. **a:** $\frac{1}{2}mv_1^2 = hf_1 - \phi_0$ and $\frac{1}{2}mv_2^2 = hf_2 - \phi_0$. Subtracting yields $v_1^2 - v_2^2 = \frac{2h}{m}(f_1 - f_2)$.
21. **a:** $F = n\frac{h}{\lambda} = 10^{18}\frac{6.63 \times 10^{-34}}{500 \times 10^{-9}} = 1.326 \times 10^{-9}\ \text{N} \approx 1.33 \times 10^{-9}\ \text{N}$.
22. **b:** Radiated power $P_{\text{eff}} = 50\ \text{W}$. Photon energy $= \frac{1240}{589} = 2.105\ \text{eV} = 3.368 \times 10^{-19}\ \text{J}$. Total photons/s $= \frac{50}{3.368\times 10^{-19}} = 1.484 \times 10^{20}$. Through $10^{-4}\ \text{m}^2$ at $r = 10\ \text{m}$: $1.484 \times 10^{20} \times \frac{10^{-4}}{4\pi(100)} \approx 1.18 \times 10^{13}\ \text{s}^{-1}$.
23. **c:** $E = 1240/310 = 4.0\ \text{eV} \implies K_{\max} = 4.0 - 2.0 = 2.0\ \text{eV} = 3.2 \times 10^{-19}\ \text{J}$. $v_{\max} = \sqrt{\frac{2(3.2\times 10^{-19})}{9.1\times 10^{-31}}} \approx 8.4 \times 10^5\ \text{m/s}$.
24. **b:** $e(1.5 - 0.5) = hc\left(\frac{1}{400} - \frac{1}{600}\right)\text{nm}^{-1} = \frac{hc}{1200\times 10^{-9}}$. Thus $h = \frac{1.6\times 10^{-19}\times 1.2\times 10^{-6}}{3\times 10^8} = 6.4 \times 10^{-34}\ \text{J}\cdot\text{s}$.
25. **c:** $E(400\ \text{nm}) = 3.1\ \text{eV}$ and $E(540\ \text{nm}) = 2.3\ \text{eV}$. Thus $2.3 < \phi_0 \le 3.1\ \text{eV}$; only $2.7\ \text{eV}$ fits!
26. **b:** Photon energy $= 4.0\ \text{eV} = 6.4 \times 10^{-19}\ \text{J}$. Incident photons/s $= \frac{1.6\times 10^{-3}}{6.4\times 10^{-19}} = 2.5 \times 10^{15}$. Electrons/s $= 0.01 \times 2.5\times 10^{15} = 2.5 \times 10^{13}$. Current $= (2.5\times 10^{13})(1.6\times 10^{-19}) = 4.0 \times 10^{-6}\ \text{A} = 4.0\ \mu\text{A}$.
27. **a:** $\lambda_e = 12.27/\sqrt{25} = 2.454\ \text{\AA} = 0.245\ \text{nm}$.
28. **c:** $0.0286 = 0.286/\sqrt{V} \implies \sqrt{V} = 10 \implies V = 100\ \text{V}$.
29. **b:** Same $\lambda \implies m_e v_e = m_n v_n \implies v_e / v_n = m_n / m_e \approx 1838$.
30. **b:** $\lambda \propto 1/\sqrt{m}$ at fixed $T$, so $\lambda_{\text{He}}/\lambda_{\text{Ne}} = \sqrt{20/4} = \sqrt{5}$.
31. **b:** $\lambda_1/\lambda_2 = \sqrt{K_2/K_1} = \sqrt{4} = 2$.
32. **b:** $K \propto v_{\max}^2$, so halving speed quarters $K_{\max}$ to $3.0/4 = 0.75\ \text{eV}$.
33. **b:** $\lambda_e = 12.27/\sqrt{1000} \approx 0.39\ \text{\AA}$, while $\lambda_{\text{ph}} = 12400/1000 = 12.4\ \text{\AA}$. The electron has a much shorter wavelength!
34. **a:** Incident power $= 10^{16} \times 5\ \text{eV} = 5\times 10^{16}\ \text{eV/s} = 8.0\ \text{mW}$. Power carried away by electrons $= 5\times 10^{15}\times 1\ \text{eV} = 0.8\ \text{mW}$. Heat dissipated $= 8.0 - 0.8 = 7.2\ \text{mW}$.
35. **b:** Since $\phi_0 = hf_0$, doubling $\phi_0$ doubles $f_0$.
36. **b:** $\frac{1}{2}mv_{\max}^2 = \frac{hc}{\lambda} - \phi_0 \implies v_{\max}^2 = \left(\frac{2hc}{m}\right)\frac{1}{\lambda} - \frac{2\phi_0}{m}$, giving slope $2hc/m$.
37. **c:** Emission ceases when rising positive sphere potential $V_{\max}$ stops the fastest electron: $eV_{\max} = K_{\max} = \frac{hc}{\lambda} - \phi_0$.
38. **b:** Acceleration $a = qE/m$. For $\alpha$, $q/m = \frac{2e}{4m_p} = \frac{1}{2}(e/m_p)$ — half the acceleration of a proton! Thus $v(t)/v_0$ grows less, producing a smaller fractional drop in $\lambda$.
39. **b:** Shorter $\lambda$ increases $V_0$. For fixed intensity $I = (n/A)(hc/\lambda)$, reducing $\lambda$ from $400$ to $300\ \text{nm}$ scales photon count by $\frac{3}{4}$; doubling $I$ multiplies by $2$, giving net $2 \times \frac{3}{4} = 1.5\times$ saturation current!
40. **a:** $p = mv = (10^{-9}\ \text{kg})(10^{-3}\ \text{m/s}) = 10^{-12}\ \text{kg}\cdot\text{m/s}$. $\lambda = \frac{6.63 \times 10^{-34}}{10^{-12}} = 6.63 \times 10^{-22}\ \text{m}$.
