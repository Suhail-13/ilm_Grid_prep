# Unit 18: Atoms and Nuclei (Sequence 18 of 20 — Official Unit 18)

> **Prerequisite Note:** This unit applies circular motion & Coulomb force (Unit 11), angular momentum (Unit 05), and photon energy $E = hf = hc/\lambda$ (Unit 17) to explain the internal structure of atoms and atomic nuclei. Every formula is derived step-by-step from Class 10 fundamentals up to JEE Main level.

## Complete List of JEE Main Topics in Unit 18

- **Topic 18.1:** Alpha-Particle Scattering Experiment, Distance of Closest Approach & Rutherford's Nuclear Model
- **Topic 18.2:** Bohr's Atomic Model — Radius, Velocity, Frequency, Angular Momentum & Energy Levels
- **Topic 18.3:** Hydrogen Emission Spectrum, Rydberg Formula, Spectral Series & Number of Transitions
- **Topic 18.4:** Nuclear Composition, Size, Radius-Area-Volume Scaling & Constant Nuclear Density
- **Topic 18.5:** Mass-Energy Relation, Mass Defect, Binding Energy per Nucleon, Nuclear Fission & Fusion

*(Syllabus Scope Note: Strictly aligned to the official JEE Main 2027 Physics syllabus. Radioactivity decay law, half-life, mean life, and $\alpha/\beta/\gamma$ emission equations are excluded per the trimmed JEE Main syllabus.)*

---

## Topic 18.1: Alpha-Particle Scattering Experiment, Distance of Closest Approach & Rutherford's Model

### Full Detailed Explanation

#### Everyday Intuition

Imagine firing thousands of tiny marbles straight at a hanging sheet of paper—and expecting every marble to punch cleanly right through. Suddenly, one marble out of 8,000 bounces straight **back** in your face! You would immediately realize there must be a tiny, rock-hard, super-heavy pebble hidden inside that paper!

That was exactly Ernest Rutherford's shock in 1911 when he fired positively charged **alpha ($\alpha$) particles** ($^4_2\text{He}$ nuclei) at ultra-thin gold foil. Almost all sailed straight through (proving atoms are **mostly empty space**), while a rare few bounced straight back—proving nearly all mass and positive charge sit packed inside a tiny central **nucleus**!

#### Step-by-Step Concept Mechanism

1. **Key Observations vs Conclusions (Gold-Foil Experiment):**
   - **Most $\alpha$-particles pass straight through undeflected** $\implies$ most of the atom is empty space.
   - **A small fraction deflects by small angles; ~1 in 8,000 bounces back ($\theta \approx 180^\circ$)** $\implies$ all positive charge and almost all atomic mass concentrate inside a tiny central nucleus (size $\sim 10^{-15}\ \text{m}$ vs atom $\sim 10^{-10}\ \text{m}$).
   - **Contrast with Thomson's model:** Thomson pictured positive charge smeared across the whole atom ("plum pudding"); that model cannot produce sharp $180^\circ$ backscattering!

2. **Distance of Closest Approach ($r_{\min}$):**
   - Fire an $\alpha$-particle (charge $q_1 = +2e$, mass $m_\alpha$, initial kinetic energy $K = \frac{1}{2}m_\alpha v^2$) head-on toward a stationary target nucleus (charge $q_2 = +Ze$).
   - Electrostatic repulsion slows the $\alpha$-particle down until it momentarily **stops** at distance $r_{\min}$ from the centre of the nucleus.
   - By conservation of mechanical energy ($K_{\text{initial}} = U_{\text{closest}}$):
     $$K = \frac{1}{4\pi\epsilon_0}\frac{(2e)(Ze)}{r_{\min}} \implies r_{\min} = \frac{2kZe^2}{K} = \frac{4kZe^2}{m_\alpha v^2}$$
     where $k = \frac{1}{4\pi\epsilon_0} = 9 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$.
   - Note: $r_{\min}$ sets an **upper bound** on the nuclear radius (and if asked for estimated nuclear **diameter**, multiply by $2$: $d = 2r_{\min}$ — watch the exact question wording!).

3. **Impact Parameter ($b$) & Scattering Angle ($\theta$):**
   - Impact parameter $b$ is the perpendicular distance between the initial velocity line and the nucleus centre.
   - Smaller $b \implies$ larger scattering angle $\theta$. Head-on collision ($b = 0$) gives maximum deflection ($\theta = 180^\circ$).
   - Rutherford formula: $b = \frac{kZe^2 \cot(\theta/2)}{K}$.

4. **Why Rutherford's Classical Model Failed:**
   - According to Maxwell's electromagnetism, an orbiting electron undergoes centripetal acceleration and must radiate energy continuously, spiraling into the nucleus in $\sim 10^{-8}\ \text{s}$—predicting unstable atoms and a continuous spectrum instead of sharp line spectra! Niels Bohr solved this in 1913.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr181r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr181b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Rutherford α-Scattering: Head-On Closest Approach (r_min) &amp; Impact Parameter (b)</text>
  <!-- Nucleus -->
  <circle cx="485" cy="128" r="14" fill="#DC2626"/>
  <text x="485" y="132" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#FFFFFF">+Ze</text>
  <!-- Central axis -->
  <line x1="55" y1="128" x2="575" y2="128" stroke="#64748B" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- Head-on alpha particle turning back -->
  <line x1="75" y1="128" x2="365" y2="128" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr181r)"/>
  <circle cx="380" cy="128" r="5" fill="#B8860B"/>
  <text x="380" y="114" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">v = 0 stop</text>
  <!-- r_min bracket -->
  <line x1="380" y1="150" x2="485" y2="150" stroke="#0F9D58" stroke-width="2"/>
  <text x="432" y="166" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">r_min</text>
  <!-- Deflected trajectory (small b) -->
  <path d="M 75 88 Q 370 88, 430 62 L 495 36" fill="none" stroke="#2563EB" stroke-width="2.1" marker-end="url(#arr181b)"/>
  <!-- Nearly straight trajectory (large b) -->
  <path d="M 75 186 Q 380 186, 560 202" fill="none" stroke="#0F9D58" stroke-width="1.9" marker-end="url(#arr181b)"/>
  <line x1="185" y1="88" x2="185" y2="128" stroke="#B8860B" stroke-width="1.5" stroke-dasharray="2,2"/>
  <text x="176" y="112" text-anchor="end" font-size="10" font-weight="bold" fill="#B8860B">b</text>
  <text x="200" y="79" font-size="10" font-weight="bold" fill="#2563EB">Small b =&gt; large angle θ</text>
  <text x="200" y="202" font-size="10" font-weight="bold" fill="#0F9D58">Large b =&gt; tiny deflection</text>
  <text x="320" y="228" text-anchor="middle" font-size="10.5" fill="#64748B">K = (1/4πε0)(2Ze² / r_min)   |   Convert K from MeV to Joules: 1 MeV = 1.6×10⁻¹³ J</text>
</svg>

#### Formulas, Symbols & Conditions

- **Distance of closest approach ($\alpha$-particle):** $r_{\min} = \frac{1}{4\pi\epsilon_0}\frac{2Ze^2}{K} = \frac{2kZe^2}{K}$.
- **Maximum velocity from $r_{\min}$:** $v = \sqrt{\frac{4kZe^2}{m_\alpha r_{\min}}}$.
- **In terms of MeV energy ($K_{\text{MeV}}$):** Notice one $e$ cancels cleanly! $r_{\min} = \frac{2(9\times 10^9)Z(1.6\times 10^{-19})}{K_{\text{MeV}} \times 10^6}\ \text{m} = \frac{2.88\, Z}{K_{\text{MeV}}}\times 10^{-15}\ \text{m}$.
- **Impact parameter:** $b \propto \cot(\theta/2)$.

#### Common Mistakes & Traps

- **Trap 1: Forgetting the factor of $2$ for alpha-particle charge ($q_\alpha = +2e$).** Writing $kZe^2/K$ cuts $r_{\min}$ in half!
- **Trap 2: Confusing radius $r_{\min}$ with diameter $2r_{\min}$.** Always re-read the final line of the question!
- **Trap 3: Unit mistake between MeV and eV.** $1\ \text{MeV} = 10^6\ \text{eV} = 1.6 \times 10^{-13}\ \text{J}$.

#### JEE Main Speed Shortcuts

- **Golden $r_{\min}$ shortcut:** Memorize $r_{\min} = \frac{2.88\, Z}{K(\text{MeV})}\ \text{fm}$ (where $1\ \text{fm} = 10^{-15}\ \text{m}$)!
  - Check on gold ($Z = 79, K = 7.7\ \text{MeV}$): $\frac{2.88 \times 79}{7.7} \approx 29.5\ \text{fm} = 2.95 \times 10^{-14}\ \text{m}$ in **3 seconds flat**!

### Solved Examples (Topic 18.1)

#### Example 1
A $5.0\ \text{MeV}$ $\alpha$-particle approaches a stationary copper nucleus ($Z = 29$) head-on. Calculate its distance of closest approach.

**Solution:**
1. Use $r_{\min} = \frac{2.88\, Z}{K(\text{MeV})}\ \text{fm}$.
2. $r_{\min} = \frac{2.88 \times 29}{5.0} = \frac{83.52}{5} \approx 16.7\ \text{fm} = 1.67 \times 10^{-14}\ \text{m}$.

#### Example 2
If a proton ($q = e$) and an $\alpha$-particle ($q = 2e$) carry the same kinetic energy $K$ toward the same gold foil, find the ratio of their distances of closest approach $r_{\min,p} : r_{\min,\alpha}$.

**Solution:**
1. $r_{\min} \propto q_1$ for identical $K$ and $Z$.
2. $\frac{r_{\min,p}}{r_{\min,\alpha}} = \frac{e}{2e} = \frac{1}{2}$.

#### Example 3
An $\alpha$-particle approaches a silver nucleus ($Z = 47$) head-on and turns back at $r_{\min} = 2.0 \times 10^{-14}\ \text{m}$. Find its initial kinetic energy in MeV.

**Solution:**
1. $K(\text{MeV}) = \frac{2.88 \times 47}{20\ \text{fm}} = \frac{135.36}{20} \approx 6.77\ \text{MeV}$.

#### Example 4
For what impact parameter $b$ is an $\alpha$-particle scattered by $90^\circ$ off a nucleus of atomic number $Z$ at kinetic energy $K$?

**Solution:**
1. $b = \frac{kZe^2 \cot(90^\circ/2)}{K} = \frac{kZe^2 \cot 45^\circ}{K} = \frac{kZe^2}{K}$ (exactly half of $r_{\min}$!).

#### Example 5
Explain why doubling the initial speed $v$ of an $\alpha$-particle reduces its distance of closest approach by a factor of $4$.

**Solution:**
1. Kinetic energy is $K = \frac{1}{2}mv^2$, so doubling $v$ quadruples $K$.
2. Since $r_{\min} = \frac{2kZe^2}{K} \propto \frac{1}{K}$, $r_{\min}$ drops to one-fourth of its previous value!

### Try These (Topic 18.1)

1. **[Conceptual]** Rutherford's alpha-particle scattering experiment demonstrated that:
a) Positive charge is spread uniformly across the atom
b) Nearly all mass and positive charge sit in a tiny central nucleus
c) Electrons reside inside the nucleus
d) Atoms cannot deflect heavy particles

2. **[Conceptual]** A head-on collision of an $\alpha$-particle with a stationary nucleus corresponds to an impact parameter $b$ equal to:
a) $\infty$
b) Nuclear diameter
c) Zero
d) Atomic radius

3. **[Conceptual]** If the kinetic energy of an incoming $\alpha$-particle is doubled, its distance of closest approach to the same target nucleus becomes:
a) $2r_{\min}$
b) $r_{\min}/2$
c) $r_{\min}/4$
d) $4r_{\min}$

4. **[Conceptual]** Which atomic model pictured positive charge as a uniform sphere with electrons embedded inside it?
a) Bohr model
b) Rutherford model
c) Thomson model
d) Quantum mechanical model

5. **[Conceptual]** At the distance of closest approach in a head-on $\alpha$-nucleus collision, what happens to the initial kinetic energy of the $\alpha$-particle?
a) Converted to light
b) Entirely converted into electrostatic potential energy
c) Half remains kinetic
d) Absorbed as thermal heat

6. **[Conceptual]** The typical order of magnitude of atomic radius compared to nuclear radius is:
a) $10^{-10}\ \text{m}$ vs $10^{-15}\ \text{m}$
b) $10^{-8}\ \text{m}$ vs $10^{-10}\ \text{m}$
c) $10^{-15}\ \text{m}$ vs $10^{-10}\ \text{m}$
d) Both are $10^{-12}\ \text{m}$

7. **[Conceptual]** If the scattering angle is $\theta = 180^\circ$, the value of $\cot(\theta/2)$ is:
a) $\infty$
b) $1$
c) $0$
d) $-1$

8. **[Conceptual]** Which force deflects the $\alpha$-particles in Rutherford's gold-foil experiment?
a) Gravitational force
b) Electrostatic Coulomb repulsion
c) Magnetic Lorentz force
d) Weak nuclear force

9. **[Conceptual]** What major flaw prevented Rutherford's classical planetary atom from being stable?
a) Electrons have zero mass
b) Accelerating orbiting electrons would continuously radiate energy and collapse into the nucleus
c) Neutrons repel electrons
d) Gravity pulls the nucleus apart

10. **[Conceptual]** For fixed incoming particle energy $K$, distance of closest approach $r_{\min}$ varies with target atomic number $Z$ as:
a) $1/Z$
b) $1/Z^2$
c) $Z$
d) $Z^2$

11. **[JEE Main 2026 Jan — 21 Jan Shift 1]** If an alpha particle with energy $7.7\ \text{MeV}$ is bombarded on a thin gold foil, the closest distance from the nucleus it can reach is: (Atomic number of gold $= 79$, $\frac{1}{4\pi\epsilon_0} = 9 \times 10^9$ SI units)
a) $3.85 \times 10^{-16}\ \text{m}$
b) $3.85 \times 10^{-14}\ \text{m}$
c) $2.95 \times 10^{-16}\ \text{m}$
d) $2.95 \times 10^{-14}\ \text{m}$

12. **[JEE Main 2026 Jan — 22 Jan Shift 1]** A $7.9\ \text{MeV}$ $\alpha$-particle scatters from a target material of atomic number $79$. From the given data the estimated **diameter** of nuclei of the target material is (approximately): ($\frac{1}{4\pi\epsilon_0} = 9 \times 10^9\ \text{N m}^2/\text{C}^2$, $e = 1.6 \times 10^{-19}\ \text{C}$)
a) $1.44 \times 10^{-13}\ \text{m}$
b) $5.76 \times 10^{-14}\ \text{m}$
c) $2.88 \times 10^{-14}\ \text{m}$
d) $1.69 \times 10^{-12}\ \text{m}$

13. **[JEE Main 2024 Apr — 08 Apr Shift 1]** In an alpha-particle scattering experiment, distance of closest approach for the $\alpha$-particle is $4.5 \times 10^{-14}\ \text{m}$. If the target nucleus has atomic number $80$, then the maximum velocity of the $\alpha$-particle is approximately ____ $\times 10^5\ \text{m/s}$. ($\frac{1}{4\pi\epsilon_0} = 9 \times 10^9$ SI units, mass of $\alpha$-particle $= 6.72 \times 10^{-27}\ \text{kg}$)
a) $78$
b) $110$
c) $156$
d) $220$

14. **[JEE Main 2024 Jan — 29 Jan Shift 2]** Given below are two statements:
    Statement I: Most of the mass of the atom and all its positive charge are concentrated in a tiny nucleus and the electrons revolve around it, is Rutherford's model.
    Statement II: An atom is a spherical cloud of positive charges with electrons embedded in it, is a special case of Rutherford's model.
    Choose the most appropriate answer:
a) Both Statement I and Statement II are false
b) Statement I is false but Statement II is true
c) Statement I is true but Statement II is false
d) Both Statement I and Statement II are true

15. **[JEE Main 2025 Apr]** Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.
    Assertion A: The Bohr model is applicable to hydrogen and hydrogen-like atoms only.
    Reason R: The formulation of the Bohr model does not include repulsive force between electrons.
    Choose the correct answer:
a) Both A and R are true but R is NOT the correct explanation of A.
b) A is false but R is true.
c) Both A and R are true and R is the correct explanation of A.
d) A is true but R is false.

### Answer Key (Topic 18.1)

1. b
2. c
3. b
4. c
5. b
6. a
7. c
8. b
9. b
10. c
11. d
12. b
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 18.1)

1. **b:** Rare large-angle deflections revealed a dense, tiny, positively charged nucleus.
2. **c:** Zero impact parameter ($b = 0$) aims straight at the centre, causing $180^\circ$ rebound.
3. **b:** $r_{\min} = \frac{2kZe^2}{K} \propto 1/K$, so doubling $K$ halves $r_{\min}$.
4. **c:** Thomson's plum-pudding model posited positive charge spread throughout the atom.
5. **b:** At turnaround velocity $v = 0$, all initial KE converts to Coulomb potential energy $U = 2kZe^2/r_{\min}$.
6. **a:** Atom size is $\sim 10^{-10}\ \text{m}$ ($\sim 1\ \text{\AA}$); nuclear size is $\sim 10^{-15}\ \text{m}$ ($\sim 1\ \text{fm}$).
7. **c:** $\cot(180^\circ/2) = \cot 90^\circ = 0$, giving $b = 0$.
8. **b:** Repulsive electrostatic force between $+2e$ and $+Ze$ causes Rutherford scattering.
9. **b:** Classical electrodynamics requires accelerating charges to lose energy continuously, causing spiral collapse.
10. **c:** $r_{\min} = 2kZe^2/K \propto Z$.
11. **d:** $r_{\min} = \frac{2.88 \times 79}{7.7}\ \text{fm} = 29.55\ \text{fm} = 2.95 \times 10^{-14}\ \text{m}$.
12. **b:** $r_{\min} = \frac{2.88 \times 79}{7.9}\ \text{fm} = 28.8\ \text{fm} = 2.88 \times 10^{-14}\ \text{m}$. Estimated **diameter** $= 2 r_{\min} = 5.76 \times 10^{-14}\ \text{m}$.
13. **c:** $v = \sqrt{\frac{4kZe^2}{m_\alpha r_{\min}}} = \sqrt{\frac{4(9\times 10^9)(80)(1.6\times 10^{-19})^2}{(6.72\times 10^{-27})(4.5\times 10^{-14})}} = \sqrt{2.438 \times 10^{14}} \approx 1.56 \times 10^7\ \text{m/s} = 156 \times 10^5\ \text{m/s}$.
14. **c:** Statement I accurately defines Rutherford's model; Statement II describes **Thomson's** model (distinct, not a special case of Rutherford's).
15. **c:** Bohr's single-electron formulation ignores electron-electron repulsion, which restricts it strictly to one-electron systems ($\text{H}, \text{He}^+, \text{Li}^{2+}, \text{Be}^{3+}$).

---

## Topic 18.2: Bohr's Atomic Model — Radius, Velocity, Frequency & Energy Levels

### Full Detailed Explanation

#### Everyday Intuition

Imagine an atom as a miniature circular staircase rather than a smooth ramp! An electron cannot hover halfway between steps—it can only stand on **exact quantized orbits** labeled $n = 1, 2, 3, \dots$ where its angular momentum equals an exact integer multiple of $\hbar = \frac{h}{2\pi}$.

While standing on any allowed step, it radiates **zero energy** (solving Rutherford's collapse puzzle!). It emits or absorbs a photon only when it **jumps** cleanly from one step to another!

#### Step-by-Step Concept Mechanism

1. **Bohr's Two Dynamical Equations (Single-Electron Ion, Charge $+Ze$):**
   - Centripetal force = Coulomb attraction:
     $$\frac{mv^2}{r} = \frac{kZe^2}{r^2}$$
   - Quantized angular momentum:
     $$L = mvr = \frac{nh}{2\pi} = n\hbar \qquad (n = 1, 2, 3, \dots)$$

2. **Exact Scaling Laws (Memorize the Exponents of $n$ and $Z$!):**
   - **Radius of $n$-th orbit:**
     $$r_n = \frac{\epsilon_0 h^2}{\pi m e^2}\cdot\frac{n^2}{Z} = 0.529\,\frac{n^2}{Z}\ \text{\AA} = a_0\frac{n^2}{Z}$$
     Scaling: **$r_n \propto \frac{n^2}{Z}$**.
   - **Speed of electron:**
     $$v_n = \frac{e^2}{2\epsilon_0 h}\cdot\frac{Z}{n} = 2.18 \times 10^6\,\frac{Z}{n}\ \text{m/s} \approx \frac{c}{137}\frac{Z}{n}$$
     Scaling: **$v_n \propto \frac{Z}{n}$**.
   - **Time period ($T_n = 2\pi r_n / v_n$) & Frequency of revolution ($f_n = 1/T_n$):**
     $$T_n \propto \frac{n^3}{Z^2}, \qquad f_n \propto \frac{Z^2}{n^3}$$
   - **Magnetic dipole moment ($\mu_n = I A = \frac{ev_n}{2\pi r_n}\pi r_n^2 = \frac{ev_n r_n}{2}$):**
     $$\mu_n = \frac{e}{2m}L_n = n\frac{eh}{4\pi m} \implies \mu_n \propto n$$
   - **Angular momentum vs radius:** Since $v \propto 1/\sqrt{r}$, $L = mvr \propto \sqrt{r}$!

3. **Kinetic, Potential & Total Energy (Virial Ratio!):**
   - Kinetic energy: $K_n = +\frac{kZe^2}{2r_n} = +13.6\,\frac{Z^2}{n^2}\ \text{eV}$.
   - Potential energy: $U_n = -\frac{kZe^2}{r_n} = -27.2\,\frac{Z^2}{n^2}\ \text{eV}$.
   - Total energy:
     $$E_n = K_n + U_n = -\frac{kZe^2}{2r_n} = -13.6\,\frac{Z^2}{n^2}\ \text{eV}$$
   - **Golden Virial Identity (valid for EVERY orbit $n$ & ion $Z$):**
     $$E_n = -K_n = \frac{U_n}{2} \implies |K_n| : |U_n| : |E_n| = 1 : 2 : 1$$

4. **First Four Energy Levels of Hydrogen ($Z = 1$):**
   - $n = 1$ (Ground state): $E_1 = -13.6\ \text{eV}$.
   - $n = 2$ (**1st excited state**): $E_2 = -3.4\ \text{eV}$ (gap from ground $= 10.2\ \text{eV}$).
   - $n = 3$ (**2nd excited state**): $E_3 = -1.51\ \text{eV}$ (gap from ground $= 12.09\ \text{eV}$).
   - $n = 4$ (**3rd excited state**): $E_4 = -0.85\ \text{eV}$ (gap from ground $= 12.75\ \text{eV}$).
   - $n = \infty$ (Ionised free electron): $E_\infty = 0\ \text{eV}$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr182r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr182b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Hydrogen Atom Energy Levels (En = -13.6 / n² eV) &amp; Series Transitions</text>
  <!-- Energy level lines -->
  <line x1="90" y1="50" x2="540" y2="50" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="80" y="54" text-anchor="end" font-size="10.5" font-weight="bold" fill="currentColor">n = ∞</text>
  <text x="550" y="54" font-size="10.5" fill="currentColor">0.00 eV</text>

  <line x1="90" y1="74" x2="540" y2="74" stroke="#B8860B" stroke-width="1.8"/>
  <text x="80" y="78" text-anchor="end" font-size="10.5" font-weight="bold" fill="currentColor">n = 4</text>
  <text x="550" y="78" font-size="10.5" fill="currentColor">-0.85 eV</text>

  <line x1="90" y1="98" x2="540" y2="98" stroke="#B8860B" stroke-width="1.8"/>
  <text x="80" y="102" text-anchor="end" font-size="10.5" font-weight="bold" fill="currentColor">n = 3</text>
  <text x="550" y="102" font-size="10.5" fill="currentColor">-1.51 eV</text>

  <line x1="90" y1="136" x2="540" y2="136" stroke="#2563EB" stroke-width="2.2"/>
  <text x="80" y="140" text-anchor="end" font-size="10.5" font-weight="bold" fill="#2563EB">n = 2</text>
  <text x="550" y="140" font-size="10.5" fill="#2563EB">-3.40 eV</text>

  <line x1="90" y1="205" x2="540" y2="205" stroke="#DC2626" stroke-width="2.8"/>
  <text x="80" y="209" text-anchor="end" font-size="10.5" font-weight="bold" fill="#DC2626">n = 1</text>
  <text x="550" y="209" font-size="10.5" fill="#DC2626">-13.6 eV</text>

  <!-- Lyman arrows (to n=1) -->
  <line x1="150" y1="136" x2="150" y2="200" stroke="#DC2626" stroke-width="2" marker-end="url(#arr182r)"/>
  <line x1="185" y1="98" x2="185" y2="200" stroke="#DC2626" stroke-width="2" marker-end="url(#arr182r)"/>
  <line x1="220" y1="50" x2="220" y2="200" stroke="#DC2626" stroke-width="2" marker-end="url(#arr182r)"/>
  <text x="185" y="225" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">Lyman (UV)</text>

  <!-- Balmer arrows (to n=2) -->
  <line x1="305" y1="98" x2="305" y2="131" stroke="#2563EB" stroke-width="2" marker-end="url(#arr182b)"/>
  <line x1="340" y1="74" x2="340" y2="131" stroke="#2563EB" stroke-width="2" marker-end="url(#arr182b)"/>
  <line x1="375" y1="50" x2="375" y2="131" stroke="#2563EB" stroke-width="2" marker-end="url(#arr182b)"/>
  <text x="340" y="156" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Balmer (Visible)</text>

  <!-- Paschen arrows (to n=3) -->
  <line x1="455" y1="74" x2="455" y2="93" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr182b)"/>
  <line x1="490" y1="50" x2="490" y2="93" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr182b)"/>
  <text x="472" y="116" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Paschen (IR)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Quantized angular momentum:** $L_n = \frac{nh}{2\pi}$ ($n = 1, 2, 3, \dots$).
- **Radius:** $r_n = 0.529\,\frac{n^2}{Z}\ \text{\AA}$.
- **Speed:** $v_n = 2.18 \times 10^6\,\frac{Z}{n}\ \text{m/s}$.
- **Revolution frequency:** $f_n \propto \frac{Z^2}{n^3}$.
- **Energy:** $E_n = -13.6\,\frac{Z^2}{n^2}\ \text{eV}$; $E_n = -K_n = U_n / 2$.
- **Magnetic moment:** $\mu_n \propto n$.

#### Common Mistakes & Traps

- **Trap 1: Off-by-one error on "excited state".** Ground state $= n = 1$; *1st excited state* $= n = 2$; *2nd excited state* $= n = 3$; *5th excited state* $= n = 6$!
- **Trap 2: Forgetting $E_n \propto Z^2/n^2$ equality trick.** Hydrogen ground ($Z=1, n=1$) has the **exact same energy** ($-13.6\ \text{eV}$) as $\text{He}^+$ 1st excited ($Z=2, n=2$) and $\text{Li}^{2+}$ 2nd excited ($Z=3, n=3$)!
- **Trap 3: Confusing $L \propto n$ with $L \propto r$.** Since $r \propto n^2$, $L \propto \sqrt{r}$!

#### JEE Main Speed Shortcuts

- **Quick $n$ lookup from $r_n$:** Divide $r_n$ (in Å) by $0.53$: $8.48 / 0.53 = 16 \implies n = 4 \implies E_4 = E_1 / 16$ instantly!
- **Quick $n$ lookup from energy ratio:** If $E = -0.04 E_0 = -E_0/25$, then $n = \sqrt{25} = 5 \implies \frac{2\pi L}{h} = n = 5$ in 2 seconds!

### Solved Examples (Topic 18.2)

#### Example 1
Calculate the radius, angular momentum, and total energy of an electron in the 2nd excited state ($n = 3$) of a $\text{Li}^{2+}$ ion ($Z = 3$). ($a_0 = 0.529\ \text{\AA}$)

**Solution:**
1. Radius: $r_3 = 0.529 \times \frac{3^2}{3} = 3 \times 0.529 = 1.587\ \text{\AA}$.
2. Angular momentum: $L_3 = \frac{3h}{2\pi} \approx 3.16 \times 10^{-34}\ \text{J}\cdot\text{s}$.
3. Total energy: $E_3 = -13.6 \times \frac{3^2}{3^2} = -13.6\ \text{eV}$.

#### Example 2
If an electron in a hydrogen atom jumps from $n = 1$ to $n = 3$, find the ratio of its final revolution frequency to its initial frequency ($f_3 / f_1$).

**Solution:**
1. Since $f_n \propto 1/n^3$, $\frac{f_3}{f_1} = \left(\frac{1}{3}\right)^3 = \frac{1}{27}$.

#### Example 3
In a hydrogen-like ion, the electron's kinetic energy in its 1st orbit is $54.4\ \text{eV}$. Identify the ion and find its potential energy in the $n = 2$ orbit.

**Solution:**
1. $K_1 = 13.6 Z^2 = 54.4 \implies Z^2 = 4 \implies Z = 2$ ($\text{He}^+$ ion!).
2. In $n = 2$: $E_2 = -13.6 \frac{4}{4} = -13.6\ \text{eV} \implies U_2 = 2 E_2 = -27.2\ \text{eV}$.

#### Example 4
Calculate the ratio of the radius of the 3rd orbit of $\text{He}^+$ ($Z = 2$) to the 2nd orbit of $\text{Li}^{2+}$ ($Z = 3$).

**Solution:**
1. $r_n \propto n^2 / Z \implies \frac{r_{\text{He}^+,3}}{r_{\text{Li}^{2+},2}} = \frac{3^2/2}{2^2/3} = \frac{9/2}{4/3} = \frac{27}{8}$.

#### Example 5
Find the change in orbital angular momentum when an electron in a hydrogen atom drops from $n = 5$ to $n = 2$.

**Solution:**
1. $\Delta L = L_2 - L_5 = (2 - 5)\frac{h}{2\pi} = -\frac{3h}{2\pi}$ (magnitude $\frac{3h}{2\pi}$).

### Try These (Topic 18.2)

1. **[Conceptual]** In Bohr's model, the radius of the $n$-th orbit of hydrogen ($Z = 1$) varies as:
a) $n$
b) $n^2$
c) $1/n$
d) $1/n^2$

2. **[Conceptual]** The ratio of kinetic energy to potential energy ($K/U$) for an electron in any Bohr orbit is:
a) $-2$
b) $+2$
c) $-1/2$
d) $+1/2$

3. **[Conceptual]** The total energy of an electron in the first excited state ($n = 2$) of hydrogen is:
a) $-13.6\ \text{eV}$
b) $-3.4\ \text{eV}$
c) $-1.51\ \text{eV}$
d) $-0.85\ \text{eV}$

4. **[Conceptual]** The ground-state energy of a $\text{He}^+$ ion ($Z = 2, n = 1$) is:
a) $-13.6\ \text{eV}$
b) $-27.2\ \text{eV}$
c) $-54.4\ \text{eV}$
d) $-6.8\ \text{eV}$

5. **[Conceptual]** If the speed of an electron in the ground state of hydrogen is $v_0$, its speed in the $n = 4$ orbit is:
a) $4v_0$
b) $v_0/2$
c) $v_0/4$
d) $v_0/16$

6. **[Conceptual]** According to Bohr's postulate, the angular momentum of an electron in the $n = 2$ orbit is:
a) $h/(2\pi)$
b) $h/\pi$
c) $2h/\pi$
d) $h$

7. **[Conceptual]** The ionisation energy of a hydrogen atom in its ground state is:
a) $3.4\ \text{eV}$
b) $10.2\ \text{eV}$
c) $12.09\ \text{eV}$
d) $13.6\ \text{eV}$

8. **[Conceptual]** The time period $T_n$ of revolution of an electron in the $n$-th Bohr orbit of hydrogen is proportional to:
a) $n$
b) $n^2$
c) $n^3$
d) $1/n^3$

9. **[Conceptual]** Which hydrogen-like ion has the exact same radius in its $n = 2$ orbit as the $n = 1$ orbit of hydrogen?
a) $\text{He}^+$ ($Z = 2$)
b) $\text{Li}^{2+}$ ($Z = 3$)
c) $\text{Be}^{3+}$ ($Z = 4$)
d) None

10. **[Conceptual]** The energy required to excite a hydrogen atom from $n = 1$ to $n = 2$ is:
a) $1.89\ \text{eV}$
b) $3.4\ \text{eV}$
c) $10.2\ \text{eV}$
d) $13.6\ \text{eV}$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** The energy of an electron in an orbit of Bohr's atom is $-0.04 E_0$, where $E_0$ is the magnitude of the ground-state energy. If $L$ is the angular momentum of the electron in this orbit and $h$ is Planck's constant, then $\frac{2\pi L}{h}$ is:
a) $5$
b) $6$
c) $2$
d) $4$

12. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Two electrons are moving in orbits of two hydrogen-like atoms with speeds $3 \times 10^5\ \text{m/s}$ and $2.5 \times 10^5\ \text{m/s}$ respectively. If the radii of these orbits are nearly the same, then the possible orders of energy states ($n_1$ and $n_2$) are:
a) $8$ and $10$
b) $9$ and $8$
c) $10$ and $12$
d) $6$ and $5$

13. **[JEE Main 2025 Apr]** Considering Bohr's atomic model:
    (A) Energy of H atom in ground state is same as energy of $\text{He}^+$ ion in its first excited state.
    (B) Energy of H atom in ground state is same as that for $\text{Li}^{2+}$ ion in its second excited state.
    (C) Energy of H atom in ground state is same as that of $\text{He}^+$ ion in its ground state.
    (D) Energy of $\text{He}^+$ ion in its first excited state is same as that for $\text{Li}^{2+}$ ion in its ground state.
    Choose the correct answer:
a) (B), (D) only
b) (A), (B) only
c) (A), (D) only
d) (A), (C) only

14. **[JEE Main 2025 Apr]** Assuming the validity of Bohr's atomic model for hydrogen-like ions, the radius of $\text{Li}^{2+}$ ion in its ground state is $\frac{1}{X}a_0$, where $a_0$ is the first Bohr radius. The value of $X$ is:
a) $2$
b) $1$
c) $3$
d) $9$

15. **[JEE Main 2025 Apr]** In a hydrogen-like ion, the energy difference between the 2nd excited state and ground state is $108.8\ \text{eV}$. The atomic number of the ion is:
a) $4$
b) $2$
c) $1$
d) $3$

### Answer Key (Topic 18.2)

1. b
2. c
3. b
4. c
5. c
6. b
7. d
8. c
9. c
10. c
11. a
12. d
13. b
14. c
15. d

### Step-by-Step Solutions (Topic 18.2)

1. **b:** $r_n = a_0 n^2 \propto n^2$.
2. **c:** $K = +E_0/n^2$ and $U = -2E_0/n^2$, so $K/U = -1/2$.
3. **b:** $E_2 = -13.6/2^2 = -3.4\ \text{eV}$.
4. **c:** $E_1(\text{He}^+) = -13.6 \times 2^2 = -54.4\ \text{eV}$.
5. **c:** $v_n = v_0 / n \implies v_4 = v_0 / 4$.
6. **b:** $L_2 = \frac{2h}{2\pi} = \frac{h}{\pi}$.
7. **d:** Ionisation takes $n = 1$ ($-13.6\ \text{eV}$) to $n = \infty$ ($0\ \text{eV}$), requiring $+13.6\ \text{eV}$.
8. **c:** $T_n = 2\pi r_n / v_n \propto n^2 / (1/n) = n^3$.
9. **c:** $n^2 / Z = 1 \implies 4/Z = 1 \implies Z = 4$ ($\text{Be}^{3+}$).
10. **c:** $\Delta E = E_2 - E_1 = -3.4 - (-13.6) = 10.2\ \text{eV}$.
11. **a:** $E_n = -E_0/n^2 = -0.04 E_0 \implies n^2 = 25 \implies n = 5$. Thus $\frac{2\pi L}{h} = n = 5$.
12. **d:** $v \propto Z/n$ and $r \propto n^2/Z$. Multiplying gives $vr \propto n$, so for equal $r$, $n \propto v \implies n_1/n_2 = 3.0/2.5 = 6/5$.
13. **b:** Check $Z/n$: H ground $= 1/1 = 1$; $\text{He}^+$ 1st excited ($n=2$) $= 2/2 = 1$ (matches A); $\text{Li}^{2+}$ 2nd excited ($n=3$) $= 3/3 = 1$ (matches B). C and D fail.
14. **c:** $r_1(\text{Li}^{2+}) = a_0 (1^2 / 3) = a_0 / 3 \implies X = 3$.
15. **d:** $\Delta E = 13.6 Z^2(1 - 1/9) = 13.6 Z^2(8/9) = 108.8 \implies Z^2 = \frac{108.8 \times 9}{108.8} = 9 \implies Z = 3$.

---

## Topic 18.3: Hydrogen Emission Spectrum, Rydberg Formula & Spectral Series

### Full Detailed Explanation

#### Everyday Intuition

When electric current passes through hydrogen gas inside a glass tube, the gas glows pink-purple. Pass that glow through a prism and instead of a smeared rainbow you see razor-sharp glowing barcode lines—each atom's unique fingerprint! Every line corresponds to an electron leaping **down** from a higher staircase step ($n_2$) to a lower step ($n_1$), releasing a photon whose colour/wavelength matches the exact step height $\Delta E = E_{n_2} - E_{n_1}$.

#### Step-by-Step Concept Mechanism

1. **The Rydberg Wavelength Formula:**
   $$\frac{1}{\lambda} = R Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) \qquad (n_2 > n_1)$$
   where Rydberg constant $R = 1.097 \times 10^7\ \text{m}^{-1}$, and $\frac{1}{R} \approx 91.2\ \text{nm} \approx 912\ \text{\AA}$.

2. **The Five Hydrogen Spectral Series ($Z = 1$):**
   - **Lyman Series ($n_1 = 1$, $n_2 = 2, 3, \dots$):** Lies in **Ultraviolet (UV)**.
     - Longest ($\alpha$, $2 \to 1$): $\lambda_{\max} = \frac{4}{3R} \approx 121.6\ \text{nm}$.
     - Shortest (series limit, $\infty \to 1$): $\lambda_{\min} = \frac{1}{R} \approx 91.2\ \text{nm}$.
   - **Balmer Series ($n_1 = 2$, $n_2 = 3, 4, \dots$):** Lies mainly in **Visible light** ($H_\alpha$ red $656\ \text{nm}$, $H_\beta$ blue-green $486\ \text{nm}$, etc.).
     - Longest ($H_\alpha$, $3 \to 2$): $\lambda_{\max} = \frac{36}{5R} \approx 656\ \text{nm}$.
     - Shortest (limit, $\infty \to 2$): $\lambda_{\min} = \frac{4}{R} \approx 365\ \text{nm}$.
   - **Paschen Series ($n_1 = 3$, $n_2 = 4, 5, \dots$):** Lies in **Infrared (IR)**.
     - Longest ($4 \to 3$): $\lambda_{\max} = \frac{144}{7R} \approx 1875\ \text{nm}$.
     - Shortest (limit, $\infty \to 3$): $\lambda_{\min} = \frac{9}{R}$.
   - **Brackett Series ($n_1 = 4$, $n_2 = 5, 6, \dots$):** **Infrared (IR)**.
   - **Pfund Series ($n_1 = 5$, $n_2 = 6, 7, \dots$):** **Far Infrared (IR)**.

3. **Maximum Number of Distinct Emission Lines:**
   - A **large sample** of hydrogen atoms excited to level $n$ emits at most:
     $$N_{\text{lines}} = \binom{n}{2} = \frac{n(n - 1)}{2}$$
     (Quick numbers: $n = 2 \implies 1$, $n = 3 \implies 3$, $n = 4 \implies 6$, $n = 5 \implies 10$!)

4. **Ritz Combination Rule (Adding Two Jumps):**
   - For transitions $A \to B \to C$, energy adds: $\Delta E_{AC} = \Delta E_{AB} + \Delta E_{BC} \implies$:
     $$\frac{1}{\lambda_{AC}} = \frac{1}{\lambda_{AB}} + \frac{1}{\lambda_{BC}}$$

5. **Photon Recoil Speed of a Stationary Atom:**
   - Emitting a photon of energy $\Delta E$ carries momentum $p = \frac{\Delta E}{c}$, so by momentum conservation an atom of mass $M$ recoils at speed:
     $$v_{\text{recoil}} = \frac{\Delta E}{Mc}$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr183" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Rydberg Wavelength Ratios &amp; All 6 Emission Transitions from n = 4</text>
  <!-- Left: n=4 -> 6 lines -->
  <line x1="60" y1="62" x2="290" y2="62" stroke="#B8860B" stroke-width="2"/>
  <text x="50" y="66" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">n=4</text>
  <line x1="60" y1="102" x2="290" y2="102" stroke="#B8860B" stroke-width="2"/>
  <text x="50" y="106" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">n=3</text>
  <line x1="60" y1="148" x2="290" y2="148" stroke="#2563EB" stroke-width="2"/>
  <text x="50" y="152" text-anchor="end" font-size="10" font-weight="bold" fill="#2563EB">n=2</text>
  <line x1="60" y1="196" x2="290" y2="196" stroke="#DC2626" stroke-width="2.5"/>
  <text x="50" y="200" text-anchor="end" font-size="10" font-weight="bold" fill="#DC2626">n=1</text>
  <!-- 6 arrows -->
  <line x1="90" y1="62" x2="90" y2="191" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arr183)"/>
  <line x1="125" y1="102" x2="125" y2="191" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arr183)"/>
  <line x1="160" y1="148" x2="160" y2="191" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arr183)"/>
  <line x1="200" y1="62" x2="200" y2="143" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arr183)"/>
  <line x1="235" y1="102" x2="235" y2="143" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arr183)"/>
  <line x1="268" y1="62" x2="268" y2="97" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arr183)"/>
  <text x="175" y="220" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">n(n-1)/2 = 4×3/2 = 6 lines</text>
  <!-- Right: Key wavelength summary -->
  <rect x="330" y="54" width="280" height="156" rx="6" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.4"/>
  <text x="470" y="77" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">Series Limits (Z = 1, 1/R ≈ 91.2 nm)</text>
  <text x="348" y="102" font-size="10.5" fill="currentColor">Lyman (n1=1, UV):  1/R  to  4/(3R)</text>
  <text x="348" y="128" font-size="10.5" fill="currentColor">Balmer (n1=2, Vis): 4/R  to  36/(5R)</text>
  <text x="348" y="154" font-size="10.5" fill="currentColor">Paschen (n1=3, IR): 9/R  to  144/(7R)</text>
  <text x="348" y="182" font-size="10" font-weight="bold" fill="#B8860B">Ritz Rule: 1/λAC = 1/λAB + 1/λBC</text>
  <text x="348" y="200" font-size="9.5" fill="#64748B">Recoil speed: v = ΔE / (Mc)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Rydberg formula:** $\frac{1}{\lambda} = R Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$, $R \approx 1.097 \times 10^7\ \text{m}^{-1}$.
- **Series limit (shortest $\lambda$):** $\lambda_{\min} = \frac{n_1^2}{R Z^2}$ (taking $n_2 = \infty$).
- **Longest $\lambda$ in series:** take $n_2 = n_1 + 1$.
- **Maximum spectral lines:** $N = \frac{n(n - 1)}{2}$.
- **Ritz combination law:** $\frac{1}{\lambda_{AC}} = \frac{1}{\lambda_{AB}} + \frac{1}{\lambda_{BC}}$.

#### Common Mistakes & Traps

- **Trap 1: Confusing "longest wavelength" with "largest energy gap".** Longest wavelength $\iff$ **smallest** energy gap ($n_2 = n_1 + 1$); shortest wavelength $\iff$ **largest** energy gap ($n_2 = \infty$).
- **Trap 2: Minimum excitation to see ANY Balmer line.** To emit a Balmer line ($3 \to 2$), ground-state hydrogen must FIRST reach **$n = 3$** ($12.1\ \text{eV}$), NOT $n = 2$ ($10.2\ \text{eV}$)!
- **Trap 3: Inverting ratios of wavelengths vs frequencies.** $\lambda_1/\lambda_2 = \Delta E_2/\Delta E_1$!

#### JEE Main Speed Shortcuts

- **Classic ratio checks:**
  - $\frac{\lambda_{\min,\text{Balmer}}}{\lambda_{\min,\text{Lyman}}} = \frac{4/R}{1/R} = 4 : 1$.
  - $\frac{\lambda_{\max,\text{Lyman}}}{\lambda_{\max,\text{Balmer}}} = \frac{4/(3R)}{36/(5R)} = \frac{5}{27}$.
  - If $\lambda_{\min,\text{Lyman}} = \lambda_0$, replace $1/R$ directly with $\lambda_0$ everywhere!

### Solved Examples (Topic 18.3)

#### Example 1
Find the wavelength of the $H_\alpha$ line ($n = 3 \to n = 2$) of hydrogen. ($R = 1.097 \times 10^7\ \text{m}^{-1}$)

**Solution:**
1. $\frac{1}{\lambda} = R\left(\frac{1}{4} - \frac{1}{9}\right) = \frac{5R}{36} \implies \lambda = \frac{36}{5(1.097 \times 10^7)} \approx 6.56 \times 10^{-7}\ \text{m} = 656\ \text{nm}$ (red!).

#### Example 2
A large sample of hydrogen atoms in the ground state is excited by $12.75\ \text{eV}$ photons. How many distinct spectral lines can be emitted during de-excitation?

**Solution:**
1. $E_n = -13.6 + 12.75 = -0.85\ \text{eV} \implies n^2 = 13.6/0.85 = 16 \implies n = 4$.
2. Number of lines $= \frac{4(4 - 1)}{2} = 6$.

#### Example 3
Find the ratio of wavelengths of the 1st member ($H_\alpha$: $3 \to 2$) to the 2nd member ($H_\beta$: $4 \to 2$) of the Balmer series.

**Solution:**
1. $1/\lambda_\alpha = R(1/4 - 1/9) = 5R/36$; $1/\lambda_\beta = R(1/4 - 1/16) = 3R/16$.
2. $\frac{\lambda_\alpha}{\lambda_\beta} = \frac{3/16}{5/36} = \frac{3 \times 36}{5 \times 16} = \frac{27}{20}$.

#### Example 4
What is the minimum energy needed to excite a hydrogen atom from ground state so that it can emit the first line of the **Paschen** series?

**Solution:**
1. First Paschen line is $4 \to 3$, so the atom must first reach $n = 4$ from $n = 1$.
2. Energy $= E_4 - E_1 = -0.85 - (-13.6) = 12.75\ \text{eV}$.

#### Example 5
An electron transitions from level $A \to B$ emitting $600\ \text{nm}$, and from $B \to C$ emitting $300\ \text{nm}$. Find the wavelength emitted in the direct transition $A \to C$.

**Solution:**
1. $\frac{1}{\lambda_{AC}} = \frac{1}{600} + \frac{1}{300} = \frac{3}{600} = \frac{1}{200} \implies \lambda_{AC} = 200\ \text{nm}$.

### Try These (Topic 18.3)

1. **[Conceptual]** The Balmer series of the hydrogen emission spectrum lies mainly in which region of the electromagnetic spectrum?
a) X-rays
b) Ultraviolet
c) Visible
d) Far infrared

2. **[Conceptual]** The shortest wavelength of the Lyman series (series limit) in terms of Rydberg constant $R$ is:
a) $1/R$
b) $4/(3R)$
c) $4/R$
d) $9/R$

3. **[Conceptual]** How many maximum distinct emission lines can a sample of hydrogen atoms emit starting from the $n = 5$ energy level?
a) $4$
b) $6$
c) $10$
d) $15$

4. **[Conceptual]** The ratio of the longest wavelength to the shortest wavelength in the Lyman series of hydrogen is:
a) $3 : 4$
b) $4 : 3$
c) $9 : 8$
d) $36 : 5$

5. **[Conceptual]** Transitions ending at $n_1 = 3$ form the:
a) Lyman series
b) Balmer series
c) Paschen series
d) Brackett series

6. **[Conceptual]** If an electron in hydrogen jumps from $n = 3$ to $n = 1$, it emits a photon in the:
a) Ultraviolet region
b) Visible region
c) Infrared region
d) Microwave region

7. **[Conceptual]** What is the minimum kinetic energy of bombarding electrons needed to make ground-state hydrogen emit a Balmer line?
a) $1.89\ \text{eV}$
b) $10.2\ \text{eV}$
c) $12.1\ \text{eV}$
d) $13.6\ \text{eV}$

8. **[Conceptual]** For a hydrogen-like ion of atomic number $Z$, the wavelength of any given spectral line varies with $Z$ as:
a) $Z$
b) $Z^2$
c) $1/Z$
d) $1/Z^2$

9. **[Conceptual]** By Ritz's combination principle, if $\lambda_{3\to 2} = 656\ \text{nm}$ and $\lambda_{2\to 1} = 121.6\ \text{nm}$, then $\lambda_{3\to 1}$ satisfies:
a) $\lambda_{3\to 1} = \lambda_{3\to 2} + \lambda_{2\to 1}$
b) $\lambda_{3\to 1} = \lambda_{3\to 2} - \lambda_{2\to 1}$
c) $1/\lambda_{3\to 1} = 1/\lambda_{3\to 2} + 1/\lambda_{2\to 1}$
d) $\lambda_{3\to 1} = \sqrt{\lambda_{3\to 2}\lambda_{2\to 1}}$

10. **[Conceptual]** When a stationary hydrogen atom emits a photon of energy $10.2\ \text{eV}$, the atom recoils with linear momentum equal to:
a) Zero
b) $(10.2\ \text{eV})/c$ opposite to the photon
c) $(10.2\ \text{eV})c$ opposite to the photon
d) $(10.2\ \text{eV})/c$ along the photon

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** In the hydrogen atom spectrum ($R =$ Rydberg constant):
    A. Maximum wavelength of Lyman series is $\frac{4}{3R}$.
    B. Balmer series lies in the visible region of the spectrum.
    C. Minimum wavelength of Paschen series is $\frac{9}{R}$.
    D. Minimum wavelength of Lyman series is $\frac{5}{4R}$.
    Choose the correct answer:
a) B, D Only
b) A, B and C Only
c) A, B and D Only
d) A, B Only

12. **[JEE Main 2026 Jan — 22 Jan Shift 2]** The smallest wavelength of the Lyman series is $91\ \text{nm}$. The difference between the largest wavelengths of the Paschen and Balmer series is nearly:
a) $1550\ \text{nm}$
b) $1217\ \text{nm}$
c) $1875\ \text{nm}$
d) $1784\ \text{nm}$

13. **[JEE Main 2025 Apr]** For a hydrogen atom, the ratio of the largest wavelength of the Lyman series to that of the Balmer series is:
a) $5 : 36$
b) $5 : 27$
c) $3 : 4$
d) $27 : 5$

14. **[JEE Main 2025 Jan]** The number of spectral lines emitted by atomic hydrogen that is in the 4th energy level is:
a) $3$
b) $1$
c) $6$
d) $0$

15. **[JEE Main 2025 Jan]** During the transition of an electron from state $A$ to state $C$ of a Bohr atom, the wavelength of emitted radiation is $2000\ \text{\AA}$, and it becomes $6000\ \text{\AA}$ when the electron jumps from state $B$ to state $C$. Then the wavelength of radiation emitted during the transition from state $A$ to state $B$ is:
a) $4000\ \text{\AA}$
b) $2000\ \text{\AA}$
c) $3000\ \text{\AA}$
d) $6000\ \text{\AA}$

### Answer Key (Topic 18.3)

1. c
2. a
3. c
4. b
5. c
6. a
7. c
8. d
9. c
10. b
11. b
12. b
13. b
14. c
15. c

### Step-by-Step Solutions (Topic 18.3)

1. **c:** Balmer series transitions end at $n_1 = 2$ and lie in the visible spectrum.
2. **a:** Taking $n_1 = 1, n_2 = \infty$ gives $1/\lambda_{\min} = R \implies \lambda_{\min} = 1/R$.
3. **c:** $N = n(n - 1)/2 = 5(4)/2 = 10$.
4. **b:** $\lambda_{\max}/\lambda_{\min} = \frac{4/(3R)}{1/R} = 4 : 3$.
5. **c:** $n_1 = 3$ defines the infrared Paschen series.
6. **a:** All transitions ending at $n_1 = 1$ belong to the UV Lyman series.
7. **c:** Ground-state atoms must reach $n = 3$ first: $E_3 - E_1 = 13.6(1 - 1/9) = 12.09\ \text{eV} \approx 12.1\ \text{eV}$.
8. **d:** $1/\lambda \propto Z^2 \implies \lambda \propto 1/Z^2$.
9. **c:** Energy adds ($\Delta E_{3\to 1} = \Delta E_{3\to 2} + \Delta E_{2\to 1}$), so inverse wavelengths add.
10. **b:** Momentum conservation gives $p_{\text{atom}} = -p_{\text{photon}} = -E/c$.
11. **b:** A ($4/(3R)$), B (Balmer visible), and C ($9/R$) are all true. D is false because Lyman minimum wavelength is $1/R$.
12. **b:** $1/R = 91\ \text{nm}$. $\lambda_{\max,\text{Balmer}} = \frac{36}{5}(91) = 655.2\ \text{nm}$. $\lambda_{\max,\text{Paschen}} = \frac{144}{7}(91) = 1872\ \text{nm}$. Difference $= 1872 - 655.2 = 1216.8 \approx 1217\ \text{nm}$.
13. **b:** $\frac{\lambda_{\max,\text{Lyman}}}{\lambda_{\max,\text{Balmer}}} = \frac{4/(3R)}{36/(5R)} = \frac{5}{27}$.
14. **c:** For $n = 4$: $N = 4(3)/2 = 6$.
15. **c:** $\frac{1}{\lambda_{AB}} = \frac{1}{\lambda_{AC}} - \frac{1}{\lambda_{BC}} = \frac{1}{2000} - \frac{1}{6000} = \frac{2}{6000} = \frac{1}{3000} \implies \lambda_{AB} = 3000\ \text{\AA}$.

---
## Topic 18.4: Nuclear Composition, Size, Scaling & Constant Nuclear Density

### Full Detailed Explanation

#### Everyday Intuition

Pack marbles tightly inside a cardboard box so every marble touches its neighbours with zero wasted gaps. Double the number of marbles and the **volume** doubles—yet the **density** (marbles per cubic centimetre) stays exactly the same!

Atomic nuclei behave like tiny incompressible liquid droplets of protons and neutrons (**nucleons**). Whether it is tiny Carbon-$12$ ($12$ nucleons) or massive Uranium-$238$ ($238$ nucleons), every nucleus has virtually the **exact same staggering density**—roughly $2.3 \times 10^{17}\ \text{kg/m}^3$ (about $230$ million tonnes per cubic centimetre)!

#### Step-by-Step Concept Mechanism

1. **Nuclear Notation & Families:**
   - A nucleus is denoted $^A_Z X$, where:
     - $Z =$ **atomic number** (number of protons).
     - $A =$ **mass number** (total nucleons $= Z + N$).
     - $N = A - Z =$ number of neutrons.
   - **Isotopes:** Same $Z$, different $A$ (e.g., $^2_1\text{H}$ and $^3_1\text{H}$; $^{236}_{92}\text{U}$ and $^{238}_{92}\text{U}$).
   - **Isobars:** Same $A$, different $Z$ (e.g., $^3_1\text{H}$ and $^3_2\text{He}$).
   - **Isotones:** Same $N = A - Z$, different $Z$ and $A$ (e.g., $^{14}_6\text{C}$ and $^{16}_8\text{O}$).

2. **Empirical Nuclear Size Law (Volume $\propto A$):**
   - Experimental scattering confirms nuclear volume $V$ grows linearly with mass number $A$:
     $$V = \frac{4}{3}\pi R^3 = \frac{4}{3}\pi R_0^3 A \implies V \propto A$$
   - Taking the cube root yields the famous **nuclear radius formula**:
     $$R = R_0 A^{1/3}$$
     where $R_0 \approx 1.2 \times 10^{-15}\ \text{m} = 1.2\ \text{fm}$ (fermi).
   - **Nuclear surface area scaling:**
     $$S = 4\pi R^2 = 4\pi R_0^2 A^{2/3} \implies S \propto A^{2/3}$$

3. **Constant Nuclear Density (Independent of $A$!):**
   - Mass of nucleus: $M \approx A \cdot m_u$ (where $1\ \text{u} \approx 1.66 \times 10^{-27}\ \text{kg}$).
   - Nuclear density:
     $$\rho = \frac{M}{V} = \frac{A m_u}{\frac{4}{3}\pi R_0^3 A} = \frac{3 m_u}{4\pi R_0^3} \approx 2.3 \times 10^{17}\ \text{kg/m}^3$$
   - **$A$ cancels strictly out!** Hence $\rho_{\text{Copper}} = \rho_{\text{Carbon}} = \rho_{\text{Uranium}}$ (ratio always $1 : 1$)!

4. **Properties of the Strong Nuclear Force:**
   - **Strongest** fundamental force in nature (overcomes huge proton-proton electrostatic repulsion inside $\sim 10^{-15}\ \text{m}$).
   - **Very short-range** (~$1$–$2\ \text{fm}$); drops rapidly to zero beyond a few femtometres (**does NOT obey inverse-square law!**).
   - **Charge-independent:** $p$-$p$, $n$-$n$, and $p$-$n$ strong attractions are nearly equal.
   - **Spin-dependent** and **non-central** (does not act strictly along the line joining two nucleons, unlike gravity/Coulomb force).
   - **Saturation property:** Each nucleon only attracts its immediate neighbours—this is precisely why binding energy per nucleon stays roughly constant across $30 < A < 170$!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr184" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Nuclear Scaling (R = R0 A^(1/3)) &amp; Nuclear Force vs Separation Curve</text>
  <!-- Left: Small vs Big nucleus with same density -->
  <circle cx="100" cy="112" r="22" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="2.2"/>
  <text x="100" y="116" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">A = 8</text>
  <text x="100" y="152" text-anchor="middle" font-size="9.5" fill="currentColor">R = 2 R0</text>
  <circle cx="215" cy="112" r="44" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="2.2"/>
  <text x="215" y="116" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">A = 64</text>
  <text x="215" y="172" text-anchor="middle" font-size="9.5" fill="currentColor">R = 4 R0 (8× Vol!)</text>
  <text x="158" y="205" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Same ρ ≈ 2.3×10¹⁷ kg/m³</text>
  <text x="158" y="223" text-anchor="middle" font-size="9.5" fill="#64748B">Area S ∝ A^(2/3)  |  V ∝ A</text>
  <!-- Divider -->
  <line x1="312" y1="45" x2="312" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: Nuclear force / PE curve vs r -->
  <line x1="345" y1="126" x2="600" y2="126" stroke="currentColor" stroke-width="1.5"/>
  <line x1="358" y1="205" x2="358" y2="48" stroke="currentColor" stroke-width="1.5"/>
  <text x="606" y="130" font-size="10" font-weight="bold" fill="currentColor">r (fm)</text>
  <text x="366" y="56" font-size="9.5" font-weight="bold" fill="currentColor">U(r)</text>
  <path d="M 382 54 Q 396 196, 422 182 Q 460 158, 510 132 L 585 127" fill="none" stroke="#B8860B" stroke-width="2.6"/>
  <circle cx="412" cy="184" r="3.5" fill="#0F9D58"/>
  <text x="415" y="203" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0F9D58">r0 ≈ 0.8 fm</text>
  <text x="440" y="76" font-size="9.5" font-weight="bold" fill="#DC2626">Repulsive (&lt;0.8 fm)</text>
  <text x="530" y="160" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#2563EB">Attractive (~1-2 fm)</text>
  <text x="480" y="223" text-anchor="middle" font-size="9.5" fill="#64748B">Drops to 0 quickly (Short-range, non-central)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Nuclear radius:** $R = R_0 A^{1/3}$ ($R_0 \approx 1.2\ \text{fm}$).
- **Surface area:** $S \propto A^{2/3}$.
- **Volume:** $V \propto A$.
- **Nuclear density:** $\rho = \frac{3m_u}{4\pi R_0^3} \approx 2.3 \times 10^{17}\ \text{kg/m}^3$ (independent of $A$!).
- **Families:** Isotopes ($=Z$), Isobars ($=A$), Isotones ($=N$).

#### Common Mistakes & Traps

- **Trap 1: Thinking heavier nuclei are denser.** Density is strictly **constant** ($\propto A^0$) across the periodic table!
- **Trap 2: Confusing radius ratio with volume or area ratio.** If $A_2 = 8A_1$: $R_2/R_1 = 8^{1/3} = 2$, $S_2/S_1 = 8^{2/3} = 4$, and $V_2/V_1 = 8$!
- **Trap 3: Calling nuclear force "central" or "long-range".** It is strictly **non-central** and **short-range**!

#### JEE Main Speed Shortcuts

- **Cube-root pairs to memorize:** $8^{1/3} = 2$, $27^{1/3} = 3$, $64^{1/3} = 4$, $125^{1/3} = 5$, $216^{1/3} = 6$. For percentage area growth: $(A_f/A_i)^{2/3} - 1$ times $100\%$! (e.g., $8 \to 27$: $8^{2/3}=4, 27^{2/3}=9 \implies \frac{9-4}{4}\times 100\% = 125\%$!)

### Solved Examples (Topic 18.4)

#### Example 1
Find the ratio of the nuclear radii and surface areas of $^{27}_{13}\text{Al}$ and $^{125}_{52}\text{Te}$.

**Solution:**
1. Radius ratio: $\frac{R_1}{R_2} = \left(\frac{27}{125}\right)^{1/3} = \frac{3}{5}$.
2. Area ratio: $\frac{S_1}{S_2} = \left(\frac{3}{5}\right)^2 = \frac{9}{25}$.

#### Example 2
If the nuclear radius of $^{12}_6\text{C}$ is about $2.75\ \text{fm}$, estimate the nuclear radius of $^{96}_{42}\text{Mo}$.

**Solution:**
1. $\frac{R_{\text{Mo}}}{R_{\text{C}}} = \left(\frac{96}{12}\right)^{1/3} = 8^{1/3} = 2$.
2. $R_{\text{Mo}} = 2 \times 2.75 = 5.5\ \text{fm}$.

#### Example 3
Calculate the density ratio of a Gold nucleus ($A = 197$) to an Oxygen nucleus ($A = 16$).

**Solution:**
1. Nuclear density is independent of mass number $A$ ($\rho \propto A^0$).
2. Ratio $\rho_{\text{Au}} : \rho_{\text{O}} = 1 : 1$.

#### Example 4
Classify each pair as isotopes, isobars, or isotones: (a) $^{14}_6\text{C}, ^{14}_7\text{N}$, (b) $^{14}_6\text{C}, ^{15}_7\text{N}$, (c) $^{35}_{17}\text{Cl}, ^{37}_{17}\text{Cl}$.

**Solution:**
- (a) Same $A = 14$, different $Z$ $\implies$ **Isobars**.
- (b) Same $N = 14 - 6 = 8 = 15 - 7$ $\implies$ **Isotones**.
- (c) Same $Z = 17$, different $A$ $\implies$ **Isotopes**.

#### Example 5
Estimate the mass number $A$ of a nucleus whose radius is one-third the radius of a nucleus with mass number $A_0 = 216$.

**Solution:**
1. $\frac{A}{216} = \left(\frac{1}{3}\right)^3 = \frac{1}{27} \implies A = \frac{216}{27} = 8$.

### Try These (Topic 18.4)

1. **[Conceptual]** The nuclear radius $R$ of a nucleus with mass number $A$ is proportional to:
a) $A$
b) $A^{1/2}$
c) $A^{1/3}$
d) $A^{2/3}$

2. **[Conceptual]** Nuclei having the same mass number $A$ but different atomic numbers $Z$ are called:
a) Isotopes
b) Isobars
c) Isotones
d) Isomers

3. **[Conceptual]** The ratio of the nuclear volume of $^{64}\text{Cu}$ to $^{8}\text{Be}$ is:
a) $2 : 1$
b) $4 : 1$
c) $8 : 1$
d) $64 : 1$

4. **[Conceptual]** The nuclear density of a heavy nucleus like Uranium-$238$ compared to Helium-$4$ is:
a) About $60\times$ larger
b) About $4\times$ larger
c) Almost equal ($1 : 1$)
d) About $60\times$ smaller

5. **[Conceptual]** Which of the following is NOT a property of the strong nuclear force?
a) Short-range ($\sim 1$–$2\ \text{fm}$)
b) Charge-independent
c) Obeys inverse-square law like gravity
d) Spin-dependent

6. **[Conceptual]** If a nucleus absorbs nucleons such that its mass number grows from $27$ to $64$, its nuclear radius increases by a factor of:
a) $64/27$
b) $16/9$
c) $4/3$
d) $2$

7. **[Conceptual]** The approximate order of magnitude of nuclear mass density is:
a) $10^3\ \text{kg/m}^3$
b) $10^9\ \text{kg/m}^3$
c) $10^{17}\ \text{kg/m}^3$
d) $10^{25}\ \text{kg/m}^3$

8. **[Conceptual]** How many neutrons are present inside a $^{235}_{92}\text{U}$ nucleus?
a) $92$
b) $143$
c) $235$
d) $327$

9. **[Conceptual]** The pair $^{14}_6\text{C}$ and $^{16}_8\text{O}$ are examples of:
a) Isotopes
b) Isobars
c) Isotones
d) Mirror nuclei

10. **[Conceptual]** Two nuclei have radii in the ratio $1 : 3$. The ratio of their nuclear surface areas is:
a) $1 : 3$
b) $1 : 9$
c) $1 : 27$
d) $1 : \sqrt{3}$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** A nucleus has mass number $\alpha$ and radius $R_\alpha$. Another nucleus has mass number $\beta$ and radius $R_\beta$. If $\beta = 8\alpha$, then $R_\alpha / R_\beta$ is:
a) $8$
b) $0.5$
c) $2$
d) $1$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Which of the following pairs of nuclei are isobars?
a) $^3_1\text{H}$ and $^3_2\text{He}$
b) $^2_1\text{H}$ and $^3_1\text{H}$
c) $^{198}_{80}\text{Hg}$ and $^{197}_{79}\text{Au}$
d) $^{236}_{92}\text{U}$ and $^{238}_{92}\text{U}$

13. **[JEE Main 2026 Jan — 28 Jan Shift 1]** An atom with mass number $8$ ($8X$) is bombarded by a shower of fundamental particles and in $10\ \text{s}$ this nucleus absorbed $10$ electrons, $10$ protons, and $9$ neutrons. The percentage growth in the surface area of the nucleus is:
a) $250\%$
b) $150\%$
c) $900\%$
d) $125\%$

14. **[JEE Main 2025 Apr]** Assertion (A): The density of the copper ($^{64}_{29}\text{Cu}$) nucleus is greater than that of the carbon ($^{12}_6\text{C}$) nucleus.
    Reason (R): The nucleus of mass number $A$ has a radius proportional to $A^{1/3}$.
    Choose the most appropriate answer:
a) (A) is correct but (R) is not correct
b) (A) is not correct but (R) is correct
c) Both (A) and (R) are correct and (R) is the correct explanation of (A)
d) Both (A) and (R) are correct but (R) is not the correct explanation of (A)

15. **[JEE Main 2025 Apr]** For a nucleus of mass number $A$ and radius $R$, the mass density of the nucleus is:
a) Proportional to $A^3$
b) Proportional to $A^{1/3}$
c) Proportional to $A^{-1/3}$
d) Independent of $A$

### Answer Key (Topic 18.4)

1. c
2. b
3. c
4. c
5. c
6. c
7. c
8. b
9. c
10. b
11. b
12. a
13. d
14. b
15. d

### Step-by-Step Solutions (Topic 18.4)

1. **c:** Empirical law $R = R_0 A^{1/3}$.
2. **b:** Same mass number $A$ and different atomic number $Z$ define isobars.
3. **c:** $V \propto A \implies V_{\text{Cu}}/V_{\text{Be}} = 64/8 = 8 : 1$.
4. **c:** Nuclear density is practically constant for all nuclei ($\approx 2.3 \times 10^{17}\ \text{kg/m}^3$).
5. **c:** Nuclear forces are short-range and fall exponentially, never obeying an inverse-square law.
6. **c:** $R_f/R_i = (64/27)^{1/3} = 4/3$.
7. **c:** $\rho = \frac{3m_u}{4\pi R_0^3} \approx 2.3 \times 10^{17}\ \text{kg/m}^3$.
8. **b:** $N = A - Z = 235 - 92 = 143$.
9. **c:** Both hold $N = 14 - 6 = 8$ and $16 - 8 = 8$ neutrons (isotones).
10. **b:** Surface area $S = 4\pi R^2 \propto R^2$, so $(1/3)^2 = 1 : 9$.
11. **b:** $R_\alpha/R_\beta = (\alpha / 8\alpha)^{1/3} = 1/2 = 0.5$.
12. **a:** $^3_1\text{H}$ and $^3_2\text{He}$ share $A = 3$ with different $Z = 1, 2$ (isobars).
13. **d:** Absorbed electrons do not enter nuclear mass number $A$. New $A_f = 8 + 10 + 9 = 27$. Surface area $S \propto A^{2/3}$: $S_i \propto 8^{2/3} = 4$, $S_f \propto 27^{2/3} = 9$. Percentage growth $= \frac{9 - 4}{4}\times 100\% = 125\%$.
14. **b:** Nuclear density is independent of $A$, so (A) is false. Radius does obey $R \propto A^{1/3}$, so (R) is true.
15. **d:** $A$ cancels between numerator $Am_u$ and denominator $\frac{4}{3}\pi R_0^3 A$, so $\rho$ is independent of $A$.

---

## Topic 18.5: Mass-Energy Relation, Mass Defect, Binding Energy, Fission & Fusion

### Full Detailed Explanation

#### Everyday Intuition

Weigh $2$ free protons and $2$ free neutrons separately, then snap them together to build a Helium-$4$ nucleus ($^4_2\text{He}$). Shockingly, the assembled Helium nucleus is **lighter** than its 4 separate parts! Where did that missing mass ($\Delta m$, the **mass defect**) vanish?

Einstein's most famous equation $E = \Delta m\, c^2$ explains it: that tiny slice of mass transformed straight into the **glue energy (Binding Energy)** holding the nucleus fiercely together! Both splitting huge heavy nuclei (**fission**) and squeezing tiny light nuclei together (**fusion**) move nucleons toward higher stability (near Iron-$56$), converting mass directly into gigantic bursts of clean energy!

#### Step-by-Step Concept Mechanism

1. **Einstein's Mass-Energy Equivalence:**
   $$E = \Delta m\, c^2$$
   - **Atomic mass unit conversion (Memorize!):**
     $$1\ \text{u} = 1.6605 \times 10^{-27}\ \text{kg} \equiv 931.5\ \text{MeV}/c^2 \quad (\text{often rounded to } 931\ \text{MeV})$$
   - **Energy equivalent of $1\ \text{g}$ of matter:** $E = 10^{-3}(3\times 10^8)^2 = 9\times 10^{13}\ \text{J} \approx 5.6 \times 10^{26}\ \text{MeV}$!

2. **Mass Defect ($\Delta m$) & Binding Energy ($BE$):**
   - For a nucleus $^A_Z X$ containing $Z$ protons and $N = A - Z$ neutrons:
     $$\Delta m = \left[Z m_p + (A - Z) m_n\right] - M_{\text{nucleus}}$$
   - Binding energy:
     $$BE = \Delta m \cdot c^2 = \Delta m(\text{u}) \times 931.5\ \text{MeV}$$
   - **Binding energy per nucleon:** $\frac{BE}{A}$ (measures **true nuclear stability**!).

3. **The $BE/A$ vs Mass Number $A$ Curve:**
   - Rises sharply from light nuclei ($^2\text{H} \approx 1.1\ \text{MeV}$, spike at $^4\text{He} \approx 7.07\ \text{MeV}$!).
   - **Practically flat plateau (~$8.0$–$8.7\ \text{MeV/nucleon}$) for $30 < A < 170$** (direct result of **short-range saturation** of nuclear force!).
   - **Maximum peak at $^{56}\text{Fe}$ (~$8.75\ \text{MeV/nucleon}$)** — most stable nucleus!
   - Drops gently to ~$7.6\ \text{MeV/nucleon}$ for heavy Uranium ($^{238}\text{U}$).

4. **$Q$-Value of Any Nuclear Reaction (Fission or Fusion):**
   - Using **masses** (reactants minus products!):
     $$Q = (M_{\text{reactants}} - M_{\text{products}}) c^2$$
   - Using **binding energies** (products minus reactants!):
     $$Q = BE_{\text{products}} - BE_{\text{reactants}}$$
   - $Q > 0 \implies$ **Exothermic** (energy released, more tightly bound products!).
   - $Q < 0 \implies$ **Endothermic** (energy absorbed).
   - **Nuclear Fission:** Splitting a heavy nucleus (low $BE/A$) into two medium nuclei (higher $BE/A$), e.g., $^1_0 n + ^{235}_{92}\text{U} \to ^{144}_{56}\text{Ba} + ^{89}_{36}\text{Kr} + 3^1_0 n + \sim 200\ \text{MeV}$. (Balance **both** $\sum Z$ and $\sum A$!)
   - **Nuclear Fusion:** Merging light nuclei (low $BE/A$) into heavier ones (higher $BE/A$), e.g., Sun's proton-proton cycle ($4^1_1\text{H} \to ^4_2\text{He} + \dots + 26.7\ \text{MeV}$). Per **kilogram** of fuel, fusion releases roughly **$7$–$8\times$ more energy** than fission!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr185" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr185g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Binding Energy per Nucleon (BE/A) Curve: Fusion &amp; Fission Energy Release</text>
  <!-- Axes -->
  <line x1="72" y1="192" x2="585" y2="192" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr185)"/>
  <line x1="72" y1="192" x2="72" y2="42" stroke="currentColor" stroke-width="1.8" marker-end="url(#arr185)"/>
  <text x="592" y="196" font-size="11" font-weight="bold" fill="currentColor">A</text>
  <text x="82" y="50" font-size="10.5" font-weight="bold" fill="currentColor">BE/A (MeV)</text>
  <!-- Curve -->
  <path d="M 78 175 L 92 104 L 106 116 L 122 86 L 152 72 Q 210 62, 260 60 Q 345 62, 435 72 L 545 86" fill="none" stroke="#2563EB" stroke-width="2.8"/>
  <!-- Key points -->
  <circle cx="92" cy="104" r="3.5" fill="#DC2626"/>
  <text x="108" y="102" font-size="9.5" font-weight="bold" fill="#DC2626">⁴He (~7.1)</text>
  <circle cx="218" cy="63" r="4.5" fill="#0F9D58"/>
  <text x="218" y="52" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">⁵⁶Fe Peak (~8.75 MeV)</text>
  <circle cx="545" cy="86" r="4" fill="#B8860B"/>
  <text x="540" y="75" text-anchor="end" font-size="9.5" font-weight="bold" fill="#B8860B">²³⁸U (~7.6)</text>
  <!-- Fusion & Fission arrows -->
  <line x1="86" y1="145" x2="155" y2="90" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr185g)"/>
  <text x="148" y="138" font-size="10" font-weight="bold" fill="#0F9D58">FUSION (Q &gt; 0)</text>
  <line x1="518" y1="112" x2="360" y2="82" stroke="#DC2626" stroke-width="2" marker-end="url(#arr185)"/>
  <text x="455" y="124" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">FISSION (Q &gt; 0)</text>
  <!-- Flat plateau brace -->
  <text x="330" y="176" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">Nearly flat (8.0–8.7 MeV) for 30 &lt; A &lt; 170 (Short-range force!)</text>
  <text x="320" y="218" text-anchor="middle" font-size="10.5" fill="#64748B">Q = (M_reactants - M_products)c² = BE_products - BE_reactants   |   1 u ≈ 931.5 MeV</text>
</svg>

#### Formulas, Symbols & Conditions

- **Mass-energy equivalence:** $E = \Delta m c^2$; $1\ \text{u} \approx 931.5\ \text{MeV}$.
- **Mass defect & BE:** $\Delta m = [Zm_p + (A-Z)m_n] - M$, $BE = \Delta m c^2$.
- **Reaction $Q$-value:** $Q = (M_R - M_P)c^2 = BE_P - BE_R$.
- **Energy from $m$ grams of fissionable fuel (molar mass $M_g$):** $E_{\text{total}} = \left(\frac{m}{M_g}\right) N_A \cdot Q_{\text{per atom}}$.
- **Momentum recoil in rest split ($M \to m_1 + m_2$):** $m_1 v_1 = m_2 v_2 \implies \frac{v_1}{v_2} = \frac{m_2}{m_1}$ (opposite directions).

#### Common Mistakes & Traps

- **Trap 1: Reversing reactants and products in $Q$!**
  - With **masses**: $Q = (\text{Reactants} - \text{Products})c^2$.
  - With **binding energies**: $Q = (\text{Products} - \text{Reactants})$!
- **Trap 2: Confusing $BE/A$ with total $BE$** when multiplying! In fission of $A = 236$ ($7.6\ \text{MeV/nucleon}$) into two $A = 118$ ($8.6\ \text{MeV/nucleon}$), multiply by **$236$** total nucleons: $Q = 236(8.6 - 7.6) = 236\ \text{MeV}$!
- **Trap 3: Saying $BE/A$ grows monotonically with mass number.** False—it peaks around Iron-$56$ and **declines** for heavy nuclei!

#### JEE Main Speed Shortcuts

- **Direct nucleon gain trick:** When total nucleon number $A$ is unchanged and all products share one $BE/A$, $Q = A \times \Delta(BE/A)$ instantly!
- **Three-way symmetric split speed:** If mass $M$ splits into 3 equal daughters ($M/3$ each) with mass defect $\Delta M$: $\Delta M c^2 = 3 \times \frac{1}{2}(M/3)v^2 = \frac{1}{2}Mv^2 \implies v = c\sqrt{\frac{2\Delta M}{M}}$!

### Solved Examples (Topic 18.5)

#### Example 1
Calculate the binding energy of an $\alpha$-particle ($^4_2\text{He}$) given $m_p = 1.0073\ \text{u}$, $m_n = 1.0087\ \text{u}$, and $M_\alpha = 4.0015\ \text{u}$. ($1\ \text{u} = 931.5\ \text{MeV}$)

**Solution:**
1. Mass of nucleons: $2(1.0073) + 2(1.0087) = 4.0320\ \text{u}$.
2. Mass defect: $\Delta m = 4.0320 - 4.0015 = 0.0305\ \text{u}$.
3. Binding energy: $BE = 0.0305 \times 931.5 \approx 28.4\ \text{MeV}$ ($BE/A \approx 7.1\ \text{MeV/nucleon}$).

#### Example 2
If $2\ \text{mg}$ of matter were converted completely into electrical energy, how many joules would be released?

**Solution:**
1. $m = 2 \times 10^{-6}\ \text{kg}$.
2. $E = mc^2 = (2 \times 10^{-6})(3 \times 10^8)^2 = 1.8 \times 10^{11}\ \text{J}$.

#### Example 3
A heavy nucleus ($A = 240$, $BE/A = 7.5\ \text{MeV}$) splits into two equal fragments ($A = 120$, $BE/A = 8.5\ \text{MeV}$). Find the energy released $Q$.

**Solution:**
1. $Q = 2(120 \times 8.5) - 240(7.5) = 240(8.5 - 7.5) = 240\ \text{MeV}$.

#### Example 4
Balance the fission reaction $^{235}_{92}\text{U} + ^1_0 n \to ^{141}_{56}\text{Ba} + ^A_Z X + 3^1_0 n$ and identify $X$.

**Solution:**
1. Atomic number: $92 + 0 = 56 + Z + 0 \implies Z = 36$ (Krypton, **Kr**).
2. Mass number: $235 + 1 = 141 + A + 3 \implies A = 92$.
3. Fragment is $^{92}_{36}\text{Kr}$.

#### Example 5
How much energy (in MeV) is released in $10\ \text{g}$ of pure $^{235}\text{U}$ if each fission yields $200\ \text{MeV}$? ($N_A = 6 \times 10^{23}\ \text{mol}^{-1}$)

**Solution:**
1. Moles $= 10/235$; atoms $N = \frac{10}{235}(6 \times 10^{23}) \approx 2.55 \times 10^{22}$.
2. Total energy $= N \times 200\ \text{MeV} \approx 5.1 \times 10^{24}\ \text{MeV}$.

### Try These (Topic 18.5)

1. **[Conceptual]** The energy equivalent of $1\ \text{atomic mass unit (u)}$ is approximately:
a) $0.511\ \text{MeV}$
b) $93.15\ \text{MeV}$
c) $931.5\ \text{MeV}$
d) $9.315\ \text{GeV}$

2. **[Conceptual]** Which element sits near the **maximum** of the binding-energy-per-nucleon ($BE/A$) curve and is therefore among the most stable nuclei?
a) Hydrogen ($^1\text{H}$)
b) Helium ($^4\text{He}$)
c) Iron ($^{56}\text{Fe}$)
d) Uranium ($^{238}\text{U}$)

3. **[Conceptual]** Why is the binding energy per nucleon nearly constant (~$8$–$8.7\ \text{MeV}$) for mass numbers $30 < A < 170$?
a) Gravity balances electricity
b) Nuclear forces are long-range
c) Strong nuclear force is short-range and saturates
d) Protons attract protons electrostatically

4. **[Conceptual]** In an exothermic nuclear reaction ($Q > 0$), the total mass of the products compared to the reactants is:
a) Larger
b) Smaller
c) Strictly equal
d) Zero

5. **[Conceptual]** For nuclear fusion of two light nuclei to release energy, the binding energy per nucleon of the fused nucleus must be:
a) Smaller than that of the reactants
b) Equal to that of the reactants
c) Greater than that of the reactants
d) Negative

6. **[Conceptual]** In a nuclear reactor, the reaction $^{235}_{92}\text{U} + ^1_0 n \to ^{144}_{56}\text{Ba} + ^{89}_{36}\text{Kr} + x\,^1_0 n$ releases how many neutrons ($x$)?
a) $1$
b) $2$
c) $3$
d) $4$

7. **[Conceptual]** The energy released by the Sun and stars is powered primarily by:
a) Chemical combustion
b) Nuclear fission of uranium
c) Nuclear fusion of light hydrogen nuclei into helium
d) Gravitational sparking

8. **[Conceptual]** If mass defect of a nucleus is $\Delta m$, its total binding energy equals:
a) $\Delta m / c^2$
b) $\Delta m c$
c) $\Delta m c^2$
d) $2 \Delta m c^2$

9. **[Conceptual]** Compared per unit mass (per kg) of fuel, the energy released by nuclear fusion of hydrogen compared to fission of Uranium-$235$ is:
a) About $100\times$ smaller
b) Equal
c) About $7$–$8\times$ larger
d) Zero

10. **[Conceptual]** A stationary nucleus splits into two fragments of masses $M_1$ and $M_2$ ($M_1 = 3M_2$). Their kinetic energies $K_1 : K_2$ are in the ratio:
a) $3 : 1$
b) $1 : 3$
c) $9 : 1$
d) $1 : 9$

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** The binding energies for the following nuclear reactions are:
    $^3_2\text{He} + ^1_0 n \to ^4_2\text{He} + 20\ \text{MeV}$
    $^4_2\text{He} + ^1_0 n \to ^5_2\text{He} - 0.9\ \text{MeV}$
    If $X_3, X_4, X_5$ denote the stability (binding energy) of $^3_2\text{He}, ^4_2\text{He}$, and $^5_2\text{He}$ respectively, then the correct order is:
a) $X_4 < X_5 < X_3$
b) $X_4 > X_5 > X_3$
c) $X_4 > X_5 < X_3$
d) $X_4 = X_5 = X_3$

12. **[JEE Main 2026 Jan — 22 Jan Shift 1]** The minimum frequency of a photon required to break a particle of mass $15.348\ \text{amu}$ into $4$ $\alpha$-particles is ____ $\text{kHz}$. [mass of $\text{He}$ nucleus $= 4.002\ \text{amu}$, $1\ \text{amu} = 1.66 \times 10^{-27}\ \text{kg}$, $h = 6.6 \times 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3 \times 10^8\ \text{m/s}$]
a) $14.94 \times 10^{19}$
b) $9 \times 10^{20}$
c) $14.94 \times 10^{20}$
d) $9 \times 10^{19}$

13. **[JEE Main 2026 Jan — 23 Jan Shift 2]** The average energy released per fission for the nucleus of $^{235}_{92}\text{U}$ is $190\ \text{MeV}$. When all atoms of $47\ \text{g}$ pure $^{235}_{92}\text{U}$ undergo fission, the energy released is $\alpha \times 10^{23}\ \text{MeV}$. The value of $\alpha$ is: ($N_A = 6 \times 10^{23}\ \text{mol}^{-1}$)
a) $114$
b) $190$
c) $228$
d) $380$

14. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Statement I: For all elements, greater the mass of the nucleus, greater is the binding energy per nucleon.
    Statement II: For all elements, nuclei with less binding energy per nucleon transform to nuclei with greater binding energy per nucleon.
    Choose the correct answer:
a) Statement I is true but Statement II is false
b) Both Statement I and Statement II are true
c) Both Statement I and Statement II are false
d) Statement I is false but Statement II is true

15. **[JEE Main 2025 Apr]** Energy released when two deuterons ($^2_1\text{H}$) fuse to form a helium nucleus ($^4_2\text{He}$) is: (Binding energy per nucleon of $^2_1\text{H} = 1.1\ \text{MeV}$ and of $^4_2\text{He} = 7.0\ \text{MeV}$)
a) $8.1\ \text{MeV}$
b) $5.9\ \text{MeV}$
c) $23.6\ \text{MeV}$
d) $26.8\ \text{MeV}$

### Answer Key (Topic 18.5)

1. c
2. c
3. c
4. b
5. c
6. c
7. c
8. c
9. c
10. b
11. b
12. a
13. c
14. d
15. c

### Step-by-Step Solutions (Topic 18.5)

1. **c:** $1\ \text{u} \cdot c^2 = 1.6605\times 10^{-27} \times (3\times 10^8)^2 / (1.6\times 10^{-19}) \approx 931.5\ \text{MeV}$.
2. **c:** The $BE/A$ curve reaches its global maximum near $^{56}\text{Fe}$ (~$8.75\ \text{MeV/nucleon}$).
3. **c:** Short-range saturation ensures each nucleon binds only to immediate neighbours, keeping $BE/A$ flat.
4. **b:** Released energy $Q = (M_R - M_P)c^2 > 0$ requires $M_P < M_R$.
5. **c:** Greater $BE/A$ in products releases positive $Q = BE_P - BE_R$.
6. **c:** Mass balance: $235 + 1 = 144 + 89 + x \implies 236 = 233 + x \implies x = 3$.
7. **c:** Solar energy stems from hydrogen fusing into helium via the proton-proton chain.
8. **c:** Einstein's mass-energy relation gives $BE = \Delta m c^2$.
9. **c:** $26.7\ \text{MeV}$ per $4\ \text{g}$ of H beats $200\ \text{MeV}$ per $235\ \text{g}$ of U by nearly $8\times$!
10. **b:** Equal momenta $p_1 = p_2 \implies K = p^2/(2m) \propto 1/m \implies K_1/K_2 = M_2/M_1 = 1 : 3$.
11. **b:** First reaction: $BE(\text{He}^4) - BE(\text{He}^3) = 20\ \text{MeV}$. Second reaction: $BE(\text{He}^5) - BE(\text{He}^4) = -0.9\ \text{MeV}$. Hence $BE(\text{He}^4) > BE(\text{He}^5) > BE(\text{He}^3)$, so $X_4 > X_5 > X_3$.
12. **a:** $\Delta m = 4(4.002) - 15.348 = 16.008 - 15.348 = 0.66\ \text{amu}$. Frequency $f = \frac{\Delta m c^2}{h} = \frac{0.66 \times 1.66 \times 10^{-27} \times 9 \times 10^{16}}{6.6 \times 10^{-34}} = 1.494 \times 10^{23}\ \text{Hz} = 14.94 \times 10^{19}\ \text{kHz}$.
13. **c:** $N = \frac{47}{235} \times 6 \times 10^{23} = \frac{1}{5} \times 6 \times 10^{23}$. Energy $= \frac{6}{5} \times 190 \times 10^{23} = 228 \times 10^{23}\ \text{MeV} \implies \alpha = 228$.
14. **d:** $BE/A$ peaks at $^{56}\text{Fe}$ and falls afterward (I false). Both fission and fusion spontaneously raise $BE/A$ (II true).
15. **c:** $Q = BE(\text{He}^4) - 2 BE(\text{H}^2) = 4(7.0) - 2(2 \times 1.1) = 28.0 - 4.4 = 23.6\ \text{MeV}$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Apr]** Considering the Bohr model of hydrogen-like atoms, the ratio of the radius of the 5th orbit of the electron in $\text{Li}^{2+}$ and $\text{He}^+$ is:
a) $3 : 2$
b) $4 : 9$
c) $9 : 4$
d) $2 : 3$

2. **[JEE Main 2025 Apr]** An electron in the hydrogen atom initially in the fourth excited state makes a transition to the $n$-th energy state by emitting a photon of energy $2.86\ \text{eV}$. The integer value of $n$ will be:
a) $1$
b) $2$
c) $3$
d) $4$

3. **[JEE Main 2025 Apr]** Match List-I with List-II:
    List-I (Process):
    A. $^1_0 n + ^{235}_{92}\text{U} \to ^{140}_{54}\text{Xe} + ^{94}_{38}\text{Sr} + 2^1_0 n$
    B. $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$
    C. $^2_1\text{H} + ^2_1\text{H} \to ^3_2\text{He} + ^1_0 n$
    D. $^1_1\text{H} + ^3_1\text{H} \to ^2_1\text{H} + ^2_1\text{H}$
    List-II (Type): I. Chemical reaction, II. Fusion with $+ve$ $Q$ value, III. Fission, IV. Fusion with $-ve$ $Q$ value.
a) A-II, B-I, C-III, D-IV
b) A-III, B-I, C-II, D-IV
c) A-II, B-I, C-IV, D-III
d) A-III, B-I, C-IV, D-II

4. **[JEE Main 2025 Jan]** The frequency of revolution of the electron in Bohr's orbit varies with $n$, the principal quantum number, as:
a) $1/n^4$
b) $1/n^2$
c) $1/n$
d) $1/n^3$

5. **[JEE Main 2025 Jan]** Assertion (A): The binding energy per nucleon is practically independent of mass number $A$ for nuclei with $30 < A < 170$.
    Reason (R): Nuclear force is long range.
    Choose the correct option:
a) (A) is true but (R) is false
b) (A) is false but (R) is true
c) Both (A) and (R) are true and (R) is the correct explanation of (A)
d) Both (A) and (R) are true but (R) is NOT the correct explanation of (A)

6. **[JEE Main 2024 Apr — 04 Apr Shift 2]** According to Bohr's theory, the moment of momentum (angular momentum) of an electron revolving in the 4th orbit of a hydrogen atom is:
a) $h/\pi$
b) $h/(2\pi)$
c) $8h/\pi$
d) $2h/\pi$

7. **[JEE Main 2024 Apr — 05 Apr Shift 1]** An electron rotates in a circle around a nucleus having positive charge $Ze$. The correct relation between total energy ($E$) of the electron and its potential energy ($U$) is:
a) $E = U$
b) $2E = U$
c) $2E = 3U$
d) $E = 2U$

8. **[JEE Main 2024 Apr — 05 Apr Shift 2]** The angular momentum of an electron in a hydrogen atom is proportional to (where $r$ is the radius of orbit):
a) $r$
b) $\sqrt{r}$
c) $1/\sqrt{r}$
d) $1/r$

9. **[JEE Main 2024 Apr — 05 Apr Shift 2]** The shortest wavelength of the spectral lines in the Lyman series of the hydrogen spectrum is $915\ \text{\AA}$. The longest wavelength of the spectral lines in the Balmer series will be:
a) $3660\ \text{\AA}$
b) $4860\ \text{\AA}$
c) $6588\ \text{\AA}$
d) $7320\ \text{\AA}$

10. **[JEE Main 2024 Apr — 06 Apr Shift 1]** The ratio of the shortest wavelength of the Balmer series to the shortest wavelength of the Lyman series for a hydrogen atom is:
a) $4 : 1$
b) $1 : 4$
c) $2 : 1$
d) $1 : 2$

11. **[JEE Main 2024 Apr — 06 Apr Shift 1]** Radius of a certain orbit of hydrogen atom is $8.48\ \text{\AA}$. If the energy of the electron in this orbit is $E/x$, then $x$ equals: ($a_0 = 0.529\ \text{\AA}$, $E =$ ground-state energy)
a) $4$
b) $9$
c) $16$
d) $25$

12. **[JEE Main 2024 Apr — 06 Apr Shift 2]** The longest wavelength associated with the Paschen series is: ($R_H = 1.097 \times 10^7\ \text{m}^{-1}$)
a) $3.646 \times 10^{-6}\ \text{m}$
b) $1.876 \times 10^{-6}\ \text{m}$
c) $2.973 \times 10^{-6}\ \text{m}$
d) $1.094 \times 10^{-6}\ \text{m}$

13. **[JEE Main 2024 Apr — 06 Apr Shift 2]** In the Franck-Hertz experiment, the first dip in the current-voltage graph for hydrogen is observed at $10.2\ \text{V}$. The wavelength of light emitted when excited to the first excitation level is: ($hc = 1245\ \text{eV}\cdot\text{nm}$)
a) $91\ \text{nm}$
b) $122\ \text{nm}$
c) $244\ \text{nm}$
d) $656\ \text{nm}$

14. **[JEE Main 2024 Apr — 09 Apr Shift 2]** A hydrogen atom in the ground state is given an energy of $10.2\ \text{eV}$. How many spectral lines will be emitted due to transition of electrons?
a) $6$
b) $3$
c) $10$
d) $1$

15. **[JEE Main 2024 Apr — 04 Apr Shift 1]** Which of the following nuclear fragments corresponds to nuclear fission between a neutron ($^1_0 n$) and Uranium ($^{235}_{92}\text{U}$)?
a) $^{144}_{56}\text{Ba} + ^{89}_{36}\text{Kr} + 4^1_0 n$
b) $^{144}_{56}\text{Ba} + ^{89}_{36}\text{Kr} + 3^1_0 n$
c) $^{140}_{56}\text{Xe} + ^{94}_{38}\text{Sr} + 3^1_0 n$
d) $^{153}_{51}\text{Sb} + ^{99}_{41}\text{Nb} + 3^1_0 n$

16. **[JEE Main 2024 Apr — 04 Apr Shift 2]** The disintegration energy $Q$ for the nuclear fission $^{235}\text{U} \to ^{140}\text{Ce} + ^{94}\text{Zr} + n$ is (nearest integer MeV): [$^{235}\text{U}: 235.0439\ \text{u}$; $^{140}\text{Ce}: 139.9054\ \text{u}$; $^{94}\text{Zr}: 93.9063\ \text{u}$; $n: 1.0086\ \text{u}$; $c^2 = 931\ \text{MeV/u}$]
a) $104\ \text{MeV}$
b) $185\ \text{MeV}$
c) $208\ \text{MeV}$
d) $236\ \text{MeV}$

17. **[JEE Main 2024 Apr — 05 Apr Shift 1]** If three helium nuclei combine to form one carbon nucleus ($^{12}\text{C} = 12\ \text{u}$), the energy released is ____ $\times 10^{-2}\ \text{MeV}$. ($1\ \text{u} = 931\ \text{MeV}/c^2$, atomic mass of $^4\text{He} = 4.002603\ \text{u}$)
a) $363$
b) $727$
c) $845$
d) $912$

18. **[JEE Main 2024 Apr — 08 Apr Shift 1]** Binding energy of a certain nucleus is $18 \times 10^8\ \text{J}$. The mass defect (difference between total mass of nucleons and nuclear mass) is:
a) $10\ \mu\text{g}$
b) $20\ \mu\text{g}$
c) $0.2\ \mu\text{g}$
d) $2\ \mu\text{g}$

19. **[JEE Main 2024 Apr — 09 Apr Shift 1]** The energy equivalent of $1\ \text{g}$ of substance is:
a) $5.6 \times 10^{12}\ \text{MeV}$
b) $5.6 \times 10^{26}\ \text{MeV}$
c) $11.2 \times 10^{24}\ \text{MeV}$
d) $5.6\ \text{eV}$

20. **[JEE Main 2024 Apr — 09 Apr Shift 2]** A nucleus at rest disintegrates into two smaller nuclei with their masses in the ratio $2 : 1$. After disintegration they will move:
a) in the same direction with the same speed
b) in opposite directions with the same speed
c) in opposite directions with speeds in the ratio $2 : 1$ respectively
d) in opposite directions with speeds in the ratio $1 : 2$ respectively

21. **[Practice]** Calculate the orbital speed of an electron in the 2nd orbit ($n = 2$) of a $\text{He}^+$ ion ($Z = 2$). (Ground-state hydrogen speed $v_1 \approx 2.18 \times 10^6\ \text{m/s}$)
a) $1.09 \times 10^6\ \text{m/s}$
b) $2.18 \times 10^6\ \text{m/s}$
c) $4.36 \times 10^6\ \text{m/s}$
d) $8.72 \times 10^6\ \text{m/s}$

22. **[Practice]** What is the radius of the 3rd stationary orbit of a $\text{Li}^{2+}$ ion ($Z = 3$) in terms of the Bohr radius $a_0$?
a) $a_0$
b) $3a_0$
c) $9a_0$
d) $a_0/3$

23. **[Practice]** What is the **ionisation energy** of a $\text{He}^+$ ion starting from its 1st excited state ($n = 2$)?
a) $3.4\ \text{eV}$
b) $13.6\ \text{eV}$
c) $27.2\ \text{eV}$
d) $54.4\ \text{eV}$

24. **[Practice]** An electron in a hydrogen atom transitions from $n = 4$ to $n = 2$. What is the energy of the emitted photon?
a) $1.89\ \text{eV}$
b) $2.55\ \text{eV}$
c) $10.2\ \text{eV}$
d) $12.75\ \text{eV}$

25. **[Practice]** The ratio of the magnetic dipole moment of an electron in the $n = 3$ orbit to the $n = 1$ orbit of hydrogen is:
a) $1 : 3$
b) $3 : 1$
c) $9 : 1$
d) $27 : 1$

26. **[Practice]** If a hydrogen atom in its ground state absorbs a photon of wavelength $102.6\ \text{nm}$ ($12.09\ \text{eV}$), to which orbit does its electron jump?
a) $n = 2$
b) $n = 3$
c) $n = 4$
d) $n = 5$

27. **[Practice]** The wavelength of the $H_\beta$ line ($4 \to 2$) in the Balmer series is approximately: ($1/R = 91.2\ \text{nm}$)
a) $365\ \text{nm}$
b) $434\ \text{nm}$
c) $486\ \text{nm}$
d) $656\ \text{nm}$

28. **[Practice]** For a **single** hydrogen atom initially in the $n = 4$ state, what is the maximum number of emission photons it can emit while cascading to the ground state?
a) $1$
b) $3$
c) $4$
d) $6$

29. **[Practice]** The ratio of the longest wavelength of the Balmer series to the longest wavelength of the Paschen series is:
a) $7 : 20$
b) $36 : 144$
c) $20 : 7$
d) $5 : 7$

30. **[Practice]** An $\alpha$-particle of energy $4\ \text{MeV}$ approaches a platinum nucleus ($Z = 78$). If we replace the $\alpha$-particle by a proton ($q = e$) of energy $4\ \text{MeV}$, the distance of closest approach:
a) Doubles
b) Halves
c) Stays the same
d) Quarters

31. **[Practice]** If the mass number of a nucleus is $A = 27$ and $R_0 = 1.2\ \text{fm}$, its nuclear radius is:
a) $2.4\ \text{fm}$
b) $3.6\ \text{fm}$
c) $4.8\ \text{fm}$
d) $6.0\ \text{fm}$

32. **[Practice]** How many protons and neutrons are inside $^{56}_{26}\text{Fe}$?
a) $26$ protons, $56$ neutrons
b) $26$ protons, $30$ neutrons
c) $30$ protons, $26$ neutrons
d) $56$ protons, $26$ neutrons

33. **[Practice]** A nucleus of mass number $216$ splits into two nuclei with mass numbers $64$ and $125$ plus some emitted nucleons. The ratio of the radii of the two daughter nuclei ($64 : 125$) is:
a) $4 : 5$
b) $16 : 25$
c) $64 : 125$
d) $2 : 5$

34. **[Practice]** What is the binding energy of a deuteron ($^2_1\text{H}$) given $m_p = 1.00728\ \text{u}$, $m_n = 1.00866\ \text{u}$, $M_d = 2.01355\ \text{u}$, and $1\ \text{u} = 931.5\ \text{MeV}$?
a) $1.11\ \text{MeV}$
b) $2.23\ \text{MeV}$
c) $4.46\ \text{MeV}$
d) $7.07\ \text{MeV}$

35. **[Practice]** A nuclear power plant produces $900\ \text{MW}$ of electrical power at $30\%$ thermal-to-electrical efficiency. What rate of mass is converted to nuclear energy inside the reactor? ($c = 3 \times 10^8\ \text{m/s}$)
a) $1.0 \times 10^{-8}\ \text{kg/s}$
b) $3.33 \times 10^{-8}\ \text{kg/s}$
c) $3.0 \times 10^{-8}\ \text{kg/s}$
d) $1.0 \times 10^{-7}\ \text{kg/s}$

36. **[Practice]** A fission reaction turns a mass $M$ nucleus at rest into two fragments of masses $M_1$ and $M_2$ releasing total energy $Q$. The kinetic energy carried away by fragment $M_1$ is:
a) $\frac{M_1}{M_1 + M_2} Q$
b) $\frac{M_2}{M_1 + M_2} Q$
c) $\frac{Q}{2}$
d) $\frac{M_2^2}{M_1^2 + M_2^2} Q$

37. **[Practice]** In the nuclear reaction $^9_4\text{Be} + ^4_2\text{He} \to ^{12}_6\text{C} + X$, the unknown particle $X$ is:
a) Proton ($^1_1 p$)
b) Electron ($^0_{-1} e$)
c) Neutron ($^1_0 n$)
d) Positron ($^0_{+1} e$)

38. **[Practice]** If the binding energy per nucleon of $^{12}\text{C}$ is $7.68\ \text{MeV}$, what is the total energy required to completely separate all $12$ nucleons of one $^{12}\text{C}$ nucleus?
a) $7.68\ \text{MeV}$
b) $46.08\ \text{MeV}$
c) $92.16\ \text{MeV}$
d) $184.3\ \text{MeV}$

39. **[Practice]** Which Bohr orbit quantity scales as $n^3$ for a fixed atomic number $Z$?
a) Orbital radius
b) Electron speed
c) Angular momentum
d) Time period of revolution

40. **[Practice]** What is the ratio of the **frequency** of the first line of the Lyman series ($2 \to 1$) to the first line of the Balmer series ($3 \to 2$) in hydrogen?
a) $5 : 27$
b) $27 : 5$
c) $4 : 9$
d) $9 : 4$

### Answer Key (Unit-End Practice Set)

1. d
2. b
3. b
4. d
5. a
6. d
7. b
8. b
9. c
10. a
11. c
12. b
13. b
14. d
15. b
16. c
17. b
18. b
19. b
20. d
21. b
22. b
23. b
24. b
25. b
26. b
27. c
28. b
29. a
30. b
31. b
32. b
33. a
34. b
35. b
36. b
37. c
38. c
39. d
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **d:** $r_n \propto n^2/Z$. At same $n = 5$: $r_{\text{Li}^{2+}}/r_{\text{He}^+} = Z_{\text{He}}/Z_{\text{Li}} = 2 : 3$.
2. **b:** Fourth excited state is $n_i = 5$ ($E_5 = -13.6/25 = -0.544\ \text{eV}$). Final energy $E_n = -0.544 - 2.86 = -3.40\ \text{eV} \implies n = 2$.
3. **b:** A is Uranium fission (III), B is combustion chemical reaction (I), C is D+D fusion releasing energy (II), D is endothermic H+T fusion (IV).
4. **d:** $f = v/(2\pi r) \propto (1/n)/(n^2) = 1/n^3$.
5. **a:** $BE/A$ stays flat between $A = 30$ and $170$ (A true), because strong nuclear force is **short-range**, NOT long-range (R false).
6. **d:** $L_4 = \frac{4h}{2\pi} = \frac{2h}{\pi}$.
7. **b:** Virial identity: $E = -K = U/2 \implies 2E = U$.
8. **b:** Since $r \propto n^2$ and $L \propto n$, we get $L \propto \sqrt{r}$.
9. **c:** $\lambda_{\min,\text{Lyman}} = 1/R = 915\ \text{\AA}$. Longest Balmer ($3 \to 2$) $= \frac{36}{5R} = \frac{36}{5}(915) = 6588\ \text{\AA}$.
10. **a:** $\frac{4/R}{1/R} = 4 : 1$.
11. **c:** $n^2 = 8.48 / 0.529 \approx 16 \implies E_n = E/16 \implies x = 16$.
12. **b:** Longest Paschen ($4 \to 3$): $\lambda = \frac{144}{7R_H} = \frac{144}{7(1.097\times 10^7)} \approx 1.876 \times 10^{-6}\ \text{m}$.
13. **b:** $\lambda = \frac{hc}{\Delta E} = \frac{1245}{10.2} \approx 122\ \text{nm}$.
14. **d:** $10.2\ \text{eV}$ excites hydrogen from $n = 1$ to $n = 2$, leaving only $1$ possible return line ($2 \to 1$).
15. **b:** Balance $Z$: $92 = 56 + 36$. Balance $A$: $235 + 1 = 144 + 89 + 3 \implies 3^1_0 n$.
16. **c:** $\Delta m = 235.0439 - (139.9054 + 93.9063 + 1.0086) = 0.2236\ \text{u}$. $Q = 0.2236 \times 931 \approx 208\ \text{MeV}$.
17. **b:** $\Delta m = 3(4.002603) - 12 = 0.007809\ \text{u}$. $Q = 0.007809 \times 931 \approx 7.27\ \text{MeV} = 727 \times 10^{-2}\ \text{MeV}$.
18. **b:** $\Delta m = \frac{BE}{c^2} = \frac{18 \times 10^8}{9 \times 10^{16}} = 2 \times 10^{-8}\ \text{kg} = 20\ \mu\text{g}$.
19. **b:** $E = 10^{-3}(9 \times 10^{16}) = 9 \times 10^{13}\ \text{J} = \frac{9 \times 10^{13}}{1.6 \times 10^{-19}}\ \text{eV} \approx 5.6 \times 10^{26}\ \text{MeV}$.
20. **d:** Momentum conservation: $m_1 v_1 = -m_2 v_2 \implies \frac{v_1}{v_2} = -\frac{m_2}{m_1} = -\frac{1}{2}$ (opposite directions, speed ratio $1 : 2$).
21. **b:** $v = v_1(Z/n) = 2.18 \times 10^6 \times (2/2) = 2.18 \times 10^6\ \text{m/s}$.
22. **b:** $r_3 = a_0 (3^2 / 3) = 3a_0$.
23. **b:** $E_2(\text{He}^+) = -13.6(2^2 / 2^2) = -13.6\ \text{eV}$, so ionisation takes $+13.6\ \text{eV}$.
24. **b:** $E_4 - E_2 = -0.85 - (-3.40) = 2.55\ \text{eV}$.
25. **b:** Orbital magnetic moment $\mu_n \propto n \implies \mu_3 / \mu_1 = 3 : 1$.
26. **b:** $-13.6 + 12.09 = -1.51\ \text{eV} \implies n = 3$.
27. **c:** $\frac{1}{\lambda} = R\left(\frac{1}{4} - \frac{1}{16}\right) = \frac{3R}{16} \implies \lambda = \frac{16}{3}(91.2\ \text{nm}) \approx 486\ \text{nm}$.
28. **b:** A *single* atom cascading down $4 \to 3 \to 2 \to 1$ can emit at most $n - 1 = 3$ sequential photons (unlike a sample of many atoms, which emits $\binom{4}{2} = 6$ lines!).
29. **a:** $\frac{\lambda_{\max,\text{Balmer}}}{\lambda_{\max,\text{Paschen}}} = \frac{36/(5R)}{144/(7R)} = \frac{7}{20}$.
30. **b:** Halving projectile charge from $2e$ ($\alpha$) to $e$ (proton) at the same energy halves $r_{\min}$.
31. **b:** $R = 1.2 \times 27^{1/3} = 1.2 \times 3 = 3.6\ \text{fm}$.
32. **b:** $Z = 26$ protons; $N = 56 - 26 = 30$ neutrons.
33. **a:** $R_1/R_2 = (64/125)^{1/3} = 4 : 5$.
34. **b:** $\Delta m = (1.00728 + 1.00866) - 2.01355 = 0.00239\ \text{u}$. $BE = 0.00239 \times 931.5 \approx 2.23\ \text{MeV}$.
35. **b:** Thermal power required $= \frac{900}{0.30} = 3000\ \text{MW} = 3 \times 10^9\ \text{W}$. Rate of mass loss $\frac{dm}{dt} = \frac{P}{c^2} = \frac{3 \times 10^9}{9 \times 10^{16}} = 3.33 \times 10^{-8}\ \text{kg/s}$.
36. **b:** Equal momenta give $K \propto 1/m$, so $K_1 = \frac{M_2}{M_1 + M_2}Q$.
37. **c:** Balance $Z$: $4 + 2 = 6 + 0$; balance $A$: $9 + 4 = 12 + 1 \implies X = ^1_0 n$ (neutron).
38. **c:** Total $BE = A \times (BE/A) = 12 \times 7.68 = 92.16\ \text{MeV}$.
39. **d:** $T_n \propto n^3 / Z^2$.
40. **b:** Frequency is inverse wavelength: $\frac{f_{L1}}{f_{B1}} = \frac{\lambda_{B1}}{\lambda_{L1}} = \frac{36/(5R)}{4/(3R)} = \frac{27}{5}$.
