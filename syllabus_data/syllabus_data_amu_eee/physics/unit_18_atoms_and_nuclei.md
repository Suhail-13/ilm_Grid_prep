# Unit 18: Atoms & Nuclei (Class 12 — Sequence 18 of 19)

## Complete List of AMUEEE Topics in Unit 18

- Topic 18.1: Alpha-particle scattering experiment, Rutherford's model of atom; Bohr model, energy levels, hydrogen spectrum.
- Topic 18.2: Composition and size of nucleus, Radioactivity—alpha, beta and gamma particles/rays and their properties; radioactive decay law.
- Topic 18.3: Mass-energy relation, mass defect; binding energy per nucleon and its variation with mass number; nuclear fission, nuclear fusion.

---

## Topic 18.1: Alpha-Particle Scattering, Rutherford's Model, Bohr Model, Energy Levels, and Hydrogen Spectrum

### Full Detailed Explanation

#### Everyday Intuition
Imagine firing tiny bullets at a giant, invisible haystack: almost all bullets pass straight through, and only once in a blue moon does one bounce straight back—telling you there must be a tiny, super-hard rock hidden inside. That is exactly what Ernest Rutherford's team saw when they fired $\alpha$-particles at thin gold foil! Later, Niels Bohr explained why electrons don't spiral into that tiny nucleus: they can only orbit on fixed "energy rungs" (like rungs on a ladder), jumping down only when they release a specific colour of light.

#### Step-by-Step Concept Mechanism
1. **Alpha-Particle Scattering & Rutherford's Model:**
   - Most $\alpha$-particles pass straight through (atom is mostly empty space).
   - Small deflections occur due to Coulomb repulsion from a tiny, dense, positively charged **nucleus** (radius $\sim 10^{-15}\text{ m}$ vs. atomic radius $\sim 10^{-10}\text{ m}$).
   - **Distance of closest approach ($r_{\min}$):** When all initial kinetic energy $K$ converts into electrostatic potential energy:
$$K = \frac{1}{4\pi\epsilon_0}\frac{(2e)(Ze)}{r_{\min}} \implies r_{\min} = \frac{2Ze^{2}}{4\pi\epsilon_0 K}$$
   - **Limitation:** Classical electrodynamics says an orbiting electron radiates energy continuously and should spiral into the nucleus in $\sim 10^{-8}\text{ s}$ (cannot explain atomic stability or line spectra).
2. **Bohr Model of the Hydrogen-like Atom (Atomic Number $Z$):**
   - **Stationary orbits:** Centripetal force $=$ Coulomb attraction: $\frac{mv^{2}}{r} = \frac{k Z e^{2}}{r^{2}}$.
   - **Quantization of angular momentum:** $L = m v r = \frac{n h}{2\pi}$ ($n = 1, 2, 3, \dots$).
   - **Radius of $n^{\text{th}}$ orbit:**
$$r_n = r_1 \frac{n^{2}}{Z}, \quad r_1 = 0.529\text{ \AA}$$
   - **Speed in $n^{\text{th}}$ orbit:**
$$v_n = v_1 \frac{Z}{n}, \quad v_1 \approx 2.18 \times 10^{6}\text{ m/s}$$
   - **Total Energy in $n^{\text{th}}$ orbit:**
$$E_n = -13.6 \frac{Z^{2}}{n^{2}}\text{ eV}$$
     * **Energy relations:** $K_n = -E_n = +\frac{13.6 Z^{2}}{n^{2}}\text{ eV}$, and $U_n = 2 E_n = -\frac{27.2 Z^{2}}{n^{2}}\text{ eV}$.
     * **Force relation:** Coulomb force $F \propto \frac{1}{r_n^{2}} \propto \frac{1}{n^{4}}$!
3. **Hydrogen Spectrum (Rydberg Formula):**
   - When an electron jumps from $n_i$ to $n_f$ ($n_i > n_f$):
$$\frac{1}{\lambda} = R_H Z^{2}\left(\frac{1}{n_f^{2}} - \frac{1}{n_i^{2}}\right), \quad \Delta E = h\nu = 13.6 Z^{2}\left(\frac{1}{n_f^{2}} - \frac{1}{n_i^{2}}\right)\text{ eV}$$
   - **Spectral Series of Hydrogen ($Z = 1$):**
     * **Lyman series** ($n_f = 1$, $n_i = 2, 3, \dots$): Ultraviolet region. Series limit $\lambda_{\min} = \frac{1}{R_H} \approx 912\text{ \AA}$.
     * **Balmer series** ($n_f = 2$, $n_i = 3, 4, \dots$): **Visible** region. Series limit $\lambda_{\min} = \frac{4}{R_H} = 4 \times 912\text{ \AA}$.
     * **Paschen series** ($n_f = 3$): Infrared.
     * **Brackett series** ($n_f = 4$): Infrared. Series limit $\lambda_{\min} = \frac{16}{R_H}$.
     * **Pfund series** ($n_f = 5$): Far infrared.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="155" fill="#ffffff"/>
  <line x1="65" y1="125" x2="295" y2="125" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="65" y1="82" x2="295" y2="82" stroke="#2563eb" stroke-width="2"/>
  <line x1="65" y1="56" x2="295" y2="56" stroke="#16a34a" stroke-width="2"/>
  <line x1="65" y1="36" x2="295" y2="36" stroke="#d97706" stroke-width="2"/>
  <!-- Transitions -->
  <line x1="120" y1="82" x2="120" y2="125" stroke="#7c3aed" stroke-width="2"/>
  <polygon points="120,125 116,118 124,118" fill="#7c3aed"/>
  <line x1="205" y1="56" x2="205" y2="82" stroke="#dc2626" stroke-width="2"/>
  <polygon points="205,82 201,75 209,75" fill="#dc2626"/>
  <!-- Labels -->
  <text x="20" y="129" font-family="sans-serif" font-size="11" fill="#0f172a">n = 1</text>
  <text x="20" y="86" font-family="sans-serif" font-size="11" fill="#2563eb">n = 2</text>
  <text x="20" y="60" font-family="sans-serif" font-size="11" fill="#16a34a">n = 3</text>
  <text x="20" y="40" font-family="sans-serif" font-size="11" fill="#d97706">n = 4</text>
  <text x="120" y="143" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#7c3aed">Lyman (UV)</text>
  <text x="205" y="100" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#dc2626">Balmer (Visible)</text>
  <text x="330" y="129" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#0f172a">-13.6 eV</text>
</svg>

#### Formulas, Symbols & SI Units
- Bohr energy: $E_n = -13.6\frac{Z^{2}}{n^{2}}\text{ eV}$
- Rydberg formula: $\frac{1}{\lambda} = R_H Z^{2}\left(\frac{1}{n_f^{2}} - \frac{1}{n_i^{2}}\right)$
- Series limit (shortest wavelength): $\lambda_{\min} = \frac{n_f^{2}}{R_H Z^{2}}$
- $R_H$: Rydberg constant, $\approx 1.097 \times 10^{7}\text{ m}^{-1}$.
- $Z$: Atomic number (dimensionless).

#### Common Mistakes & Traps
- **Trap 1:** Confusing **shortest** wavelength (series limit, $n_i = \infty$) with **longest** wavelength (first line, $n_i = n_f + 1$).
- **Trap 2:** Forgetting $Z^{2}$ when matching a hydrogen-like ion's series to hydrogen's Balmer series!

#### AMUEEE Speed Shortcuts
- **Series Limit Scaling:** $\lambda_{\min} \propto \frac{n_f^{2}}{Z^{2}}$. For Brackett ($n_f = 4$) of ion $Z$ to equal Balmer ($n_f = 2$) of H ($Z = 1$): $\frac{4^{2}}{Z^{2}} = \frac{2^{2}}{1^{2}} \implies Z = 4$!

---

### Solved Examples (Topic 18.1)

#### Example 1 (Basic Foundation)
**Question:** Find the energy of an electron in the second orbit of a $\text{He}^{+}$ ion ($Z = 2$).
**Solution:**
- Step 1: $E_2 = -13.6 \times \frac{2^{2}}{2^{2}} = -13.6\text{ eV}$.

#### Example 2 (Application)
**Question:** Find the ionization energy of a $\text{Li}^{2+}$ ion ($Z = 3$) from its ground state.
**Solution:**
- Step 1: Ionization energy $= |E_1| = 13.6 \times 3^{2} = 122.4\text{ eV}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** Find the ratio of the shortest wavelength of the Lyman series to that of the Balmer series for hydrogen.
**Solution:**
- Step 1: $\frac{\lambda_{\text{Lyman,min}}}{\lambda_{\text{Balmer,min}}} = \frac{1^{2}}{2^{2}} = \frac{1}{4}$.

#### Example 4 (Application)
**Question:** An electron in a hydrogen atom drops from $n = 4$ to $n = 2$. Calculate the energy (in $\text{eV}$) and wavelength (in $\text{nm}$) of the emitted photon.
**Solution:**
- Step 1: $E_4 = -\frac{13.6}{16} = -0.85\text{ eV}$ and $E_2 = -\frac{13.6}{4} = -3.40\text{ eV}$.
- Step 2: $\Delta E = E_4 - E_2 = -0.85 - (-3.40) = 2.55\text{ eV}$.
- Step 3: $\lambda = \frac{1240}{2.55} \approx 486\text{ nm}$ (the $H_{\beta}$ blue-green visible line of the Balmer series).

#### Example 5 (AMUEEE Entrance Level)
**Question:** A sample of hydrogen atoms is excited to the $n = 4$ energy state. How many distinct spectral lines can be emitted during de-excitation to the ground state, and how many of them belong to the Balmer series?
**Solution:**
- Step 1: Total distinct lines $= \frac{n(n-1)}{2} = \frac{4(3)}{2} = 6$ lines.
- Step 2: Balmer transitions end at $n_f = 2$: only $4 \to 2$ and $3 \to 2$ qualify, so **2** lines belong to the Balmer series.

---

### "Try These" Questions (Topic 18.1)
1. **[AMUEEE 2017]** Which of the following series of the hydrogen atom spectrum lies in the visible region of the electromagnetic spectrum?
   a) Lyman series
   b) Balmer series
   c) Pfund series
   d) Brackett series

2. **[AMUEEE 2017]** The relation between the electrostatic force acting on the electron and the principal quantum number $n$ in a hydrogen atom is:
   a) $F \propto n^{4}$
   b) $F \propto n^{2}$
   c) $F \propto \frac{1}{n^{2}}$
   d) $F \propto \frac{1}{n^{4}}$

3. **[AMUEEE 2020]** If the series limit wavelength of the Lyman series of a hydrogen atom is $912\text{ \AA}$, then the series limit wavelength of the Balmer series of the hydrogen atom is:
   a) $912\text{ \AA}$
   b) $912 \times 2\text{ \AA}$
   c) $912 \times 4\text{ \AA}$
   d) $\frac{912}{2}\text{ \AA}$

4. **[AMUEEE 2021]** The shortest wavelength of the Brackett series of a hydrogen-like atom (atomic number $Z$) is the same as the shortest wavelength of the Balmer series of a hydrogen atom. The value of $Z$ is:
   a) $20$
   b) $3$
   c) $4$
   d) $5$

5. **[Practice Question]** The distance of closest approach of an $\alpha$-particle in Rutherford scattering is inversely proportional to:
   a) Its mass
   b) Its initial kinetic energy
   c) Square of its initial kinetic energy
   d) Atomic number of the target

6. **[Practice Question]** In Bohr's model, the angular momentum of an electron in the $3^{\text{rd}}$ orbit is:
   a) $\frac{3h}{2\pi}$
   b) $\frac{h}{6\pi}$
   c) $\frac{9h}{2\pi}$
   d) $\frac{3h}{\pi}$

7. **[Practice Question]** In a hydrogen atom, the potential energy of an electron in a given orbit is $-6.8\text{ eV}$. Its total energy is:
   a) $-13.6\text{ eV}$
   b) $-6.8\text{ eV}$
   c) $-3.4\text{ eV}$
   d) $+3.4\text{ eV}$

8. **[AMUEEE 2015]** The frequency of the series limit of the Balmer series of the hydrogen atom in terms of Rydberg constant $R$ and speed of light $c$ is:
   a) $Rc$
   b) $4Rc$
   c) $\frac{4}{Rc}$
   d) $\frac{Rc}{4}$

9. **[Practice Question]** The ratio of the radius of the $3^{\text{rd}}$ Bohr orbit to that of the $1^{\text{st}}$ Bohr orbit of hydrogen is:
   a) $1 : 3$
   b) $3 : 1$
   c) $9 : 1$
   d) $1 : 9$

10. **[Practice Question]** The kinetic energy of an electron in the first excited state ($n = 2$) of a hydrogen atom is:
   a) $-3.4\text{ eV}$
   b) $+3.4\text{ eV}$
   c) $+6.8\text{ eV}$
   d) $+13.6\text{ eV}$

11. **[Practice Question]** The ratio of the orbital speed of an electron in the ground state of $\text{He}^{+}$ ($Z = 2$) to that in the ground state of hydrogen ($Z = 1$) is:
   a) $1 : 2$
   b) $2 : 1$
   c) $4 : 1$
   d) $1 : 4$

12. **[Practice Question]** The maximum number of spectral lines emitted when hydrogen atoms are excited to the $n = 5$ state is:
   a) $4$
   b) $6$
   c) $10$
   d) $15$

13. **[Practice Question]** The minimum energy required to excite a hydrogen atom from its ground state ($n = 1$) to its first excited state ($n = 2$) is:
   a) $3.4\text{ eV}$
   b) $10.2\text{ eV}$
   c) $12.1\text{ eV}$
   d) $13.6\text{ eV}$

14. **[Practice Question]** The first line ($H_{\alpha}$) of the Balmer series corresponds to the transition:
   a) $n = 2 \to n = 1$
   b) $n = 3 \to n = 2$
   c) $n = 4 \to n = 2$
   d) $n = \infty \to n = 2$

15. **[Practice Question]** The time period $T_n$ of revolution of an electron in the $n^{\text{th}}$ Bohr orbit varies with $n$ as:
   a) $T_n \propto n$
   b) $T_n \propto n^{2}$
   c) $T_n \propto n^{3}$
   d) $T_n \propto n^{-2}$

#### Answer Key (Topic 18.1)
1. b
2. d
3. c
4. c
5. b
6. a
7. c
8. d
9. c
10. b
11. b
12. c
13. b
14. b
15. c

#### Step-by-Step Solutions (Topic 18.1)
1. **b:** Balmer series ($n_f = 2$) lies in the visible region.
2. **d:** $r_n \propto n^{2}$, so $F = \frac{ke^{2}}{r_n^{2}} \propto \frac{1}{n^{4}}$.
3. **c:** $\lambda_{\min} \propto n_f^{2}$. Thus $\lambda_{\text{Balmer,min}} = 4 \times 912\text{ \AA}$.
4. **c:** $\frac{4^{2}}{Z^{2}} = \frac{2^{2}}{1^{2}} \implies Z^{2} = 16 \implies Z = 4$.
5. **b:** $r_{\min} = \frac{2Ze^{2}}{4\pi\epsilon_0 K} \propto \frac{1}{K}$.
6. **a:** $L = \frac{nh}{2\pi} = \frac{3h}{2\pi}$.
7. **c:** $E_n = \frac{U_n}{2} = \frac{-6.8}{2} = -3.4\text{ eV}$.
8. **d:** For the Balmer series limit, $n_f = 2$ and $n_i = \infty$: $\frac{1}{\lambda} = R\left(\frac{1}{2^{2}} - 0\right) = \frac{R}{4} \implies \nu = \frac{c}{\lambda} = \frac{Rc}{4}$.
9. **c:** $r_n \propto n^{2} \implies \frac{r_3}{r_1} = \frac{3^{2}}{1^{2}} = 9 : 1$.
10. **b:** $E_2 = -\frac{13.6}{2^{2}} = -3.4\text{ eV}$, and $K_2 = -E_2 = +3.4\text{ eV}$.
11. **b:** $v_n \propto \frac{Z}{n}$, so for $n = 1$: $\frac{v(\text{He}^{+})}{v(\text{H})} = \frac{2}{1}$.
12. **c:** Number of lines $= \frac{n(n-1)}{2} = \frac{5 \times 4}{2} = 10$.
13. **b:** $\Delta E = E_2 - E_1 = -3.4 - (-13.6) = 10.2\text{ eV}$.
14. **b:** The longest-wavelength (first) line of the Balmer series ($n_f = 2$) comes from $n_i = n_f + 1 = 3$.
15. **c:** $T_n = \frac{2\pi r_n}{v_n} \propto \frac{n^{2}}{1/n} = n^{3}$.

---

## Topic 18.2: Composition and Size of Nucleus, Radioactivity, and Decay Law

### Full Detailed Explanation

#### Everyday Intuition
Every atom's nucleus is a tiny, tightly packed bundle of **protons** (positive) and **neutrons** (neutral), called **nucleons**. Some heavy or unstable nuclei are restless—they spontaneously spit out $\alpha$, $\beta$, or $\gamma$ radiation over time (**Radioactivity**). Even though you can never predict when one specific atom will decay, a huge sample follows a rock-solid statistical clock: its **Half-Life ($T_{1/2}$)**!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Radioactive Decay Law (N = N₀e⁻λᵗ) &amp;amp; Nuclear Radius (R = R₀A¹/³)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u18t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u18t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u18t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u18t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u18t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Radioactive Decay Law (N = N₀e⁻λᵗ) &amp;amp; Nuclear Radius (R = R₀A¹/³)</text>
  <line x1="80" y1="180" x2="345" y2="180" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u18t2)"/>
  <line x1="80" y1="180" x2="80" y2="50" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u18t2)"/>
  <path d="M 80 58 Q 140 132 325 174" fill="none" stroke="#DC2626" stroke-width="2.8"/>
  <line x1="80" y1="119" x2="152" y2="119" stroke="#2563EB" stroke-dasharray="4,3"/>
  <line x1="152" y1="119" x2="152" y2="180" stroke="#2563EB" stroke-dasharray="4,3"/>
  <line x1="80" y1="150" x2="224" y2="150" stroke="#B8860B" stroke-dasharray="4,3"/>
  <line x1="224" y1="150" x2="224" y2="180" stroke="#B8860B" stroke-dasharray="4,3"/>
  <text x="72" y="62" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="end" fill="currentColor">N₀</text>
  <text x="72" y="122" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#2563EB">N₀/2</text>
  <text x="72" y="153" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#B8860B">N₀/4</text>
  <text x="152" y="196" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#2563EB">T½</text>
  <text x="224" y="196" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">2T½</text>
  <rect x="372" y="58" width="234" height="132" rx="8" fill="none" stroke="#B8860B" stroke-width="1.3"/>
  <text x="489" y="84" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Nuclear Key Formulas</text>
  <text x="489" y="108" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#DC2626">T½ = 0.693 / λ · τ = 1/λ</text>
  <text x="489" y="132" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#2563EB">N = N₀ · (½)ⁿ   (n = t/T½)</text>
  <text x="489" y="156" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#0F9D58">R = R₀A¹/³ (R₀ ≈ 1.2 fm)</text>
  <text x="489" y="178" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Density ρ ≈ const (indep. of A)</text>
</svg>

1. **Nuclear Composition & Size:**
   - Nucleus ${}_Z X^{A}$ has $Z$ protons, $(A - Z)$ neutrons, and mass number $A$.
   - **Nuclear radius:** $R = R_0 A^{1/3}$ ($R_0 \approx 1.2\text{ fm} = 1.2 \times 10^{-15}\text{ m}$).
   - **Nuclear density:** $\rho = \frac{m A}{\frac{4}{3}\pi R_0^{3} A} \approx 2.3 \times 10^{17}\text{ kg/m}^{3}$ (**independent of mass number $A$**!).
2. **Properties of $\alpha$, $\beta$, and $\gamma$ Rays:**
   - **$\alpha$-particle** (${}_2 He^{4}$ nucleus): Mass decreases by $4$, atomic number decreases by $2$. Strongest ionization, lowest penetration.
   - **$\beta^-$-particle** (electron, ${}_{-1}e^{0}$): Mass number unchanged, atomic number increases by $1$ ($n \to p + e^{-} + \bar{\nu}_e$).
   - **$\beta^+$-particle** (positron, ${}_{+1}e^{0}$): Mass number unchanged, atomic number decreases by $1$ ($p \to n + e^{+} + \nu_e$).
   - **$\gamma$-ray** (high-energy photon): Both $A$ and $Z$ remain **unchanged**. Highest penetration, lowest ionization.
3. **Radioactive Decay Law:**
   - Rate of decay is proportional to remaining nuclei $N$:
$$\frac{dN}{dt} = -\lambda N \implies N(t) = N_0 e^{-\lambda t}$$
   - **Activity:** $A = -\frac{dN}{dt} = \lambda N = A_0 e^{-\lambda t}$.
   - **Half-life:** $T_{1/2} = \frac{\ln 2}{\lambda} \approx \frac{0.693}{\lambda}$.
   - **Mean life:** $\tau = \frac{1}{\lambda} \implies T_{1/2} = 0.693\,\tau$.
   - **After $n = \frac{t}{T_{1/2}}$ half-lives:** $N = N_0\left(\frac{1}{2}\right)^{n}$ (fraction decayed $= 1 - \frac{1}{2^{n}}$).
   - **Simultaneous decay** (decay constants $\lambda_1, \lambda_2$): $\lambda_{\text{eff}} = \lambda_1 + \lambda_2 \implies \frac{1}{T_{\text{eff}}} = \frac{1}{T_1} + \frac{1}{T_2}$ and $\frac{1}{\tau_{\text{eff}}} = \frac{1}{\tau_1} + \frac{1}{\tau_2}$.

#### Formulas, Symbols & SI Units
- Nuclear radius: $R = R_0 A^{1/3}$
- Decay law: $N = N_0 e^{-\lambda t}$, $N = N_0(1/2)^{t/T_{1/2}}$
- Half-life & decay constant: $T_{1/2} = \frac{0.693}{\lambda}$
- $\lambda$: Decay constant, SI unit is $\text{s}^{-1}$.
- $T_{1/2}$: Half-life, SI unit is second ($\text{s}$).

#### Common Mistakes & Traps
- **Trap 1:** Confusing **remaining** fraction $(1/2)^{n}$ with **decayed** fraction $1 - (1/2)^{n}$!
- **Trap 2:** Forgetting that **nuclear density is constant** for all nuclei ($R_1 / R_2 = (A_1 / A_2)^{1/3}$).

#### AMUEEE Speed Shortcuts
- **$\alpha$ and $\beta$ Counting:** In ${}_{Z_1}X^{A_1} \to {}_{Z_2}Y^{A_2}$, number of $\alpha$'s $= \frac{A_1 - A_2}{4}$, and number of $\beta^-$'s $= 2n_{\alpha} - (Z_1 - Z_2)$.

---

### Solved Examples (Topic 18.2)

#### Example 1 (Basic Foundation)
**Question:** A radioactive isotope has a half-life of $3\text{ hours}$. What fraction of the original nuclei remains undecayed after $9\text{ hours}$?
**Solution:**
- Step 1: $n = \frac{9}{3} = 3$.
- Step 2: Remaining fraction $= \left(\frac{1}{2}\right)^{3} = \frac{1}{8}$.

#### Example 2 (Application)
**Question:** Find the ratio of radii of ${}_{13}\text{Al}^{27}$ and ${}_{29}\text{Cu}^{64}$ nuclei.
**Solution:**
- Step 1: $\frac{R_1}{R_2} = \left(\frac{27}{64}\right)^{1/3} = \frac{3}{4}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** How many $\alpha$ and $\beta^{-}$ particles are emitted in ${}_{92}\text{U}^{238} \to {}_{82}\text{Pb}^{206}$?
**Solution:**
- Step 1: $n_{\alpha} = \frac{238 - 206}{4} = 8$.
- Step 2: $n_{\beta} = 2(8) - (92 - 82) = 16 - 10 = 6$.

#### Example 4 (Application)
**Question:** The activity of a radioactive sample drops from $8000\text{ Bq}$ to $500\text{ Bq}$ in $20\text{ days}$. Find its half-life and decay constant.
**Solution:**
- Step 1: $\frac{A}{A_0} = \frac{500}{8000} = \frac{1}{16} = \left(\frac{1}{2}\right)^{4}$, so $n = 4$ half-lives elapsed.
- Step 2: $T_{1/2} = \frac{20}{4} = 5\text{ days}$.
- Step 3: $\lambda = \frac{0.693}{T_{1/2}} = \frac{0.693}{5} = 0.1386\text{ day}^{-1}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A nucleus ${}_{90}\text{Th}^{232}$ decays through a series of emissions into the stable isotope ${}_{82}\text{Pb}^{208}$. Find the total number of $\alpha$ and $\beta^{-}$ particles emitted.
**Solution:**
- Step 1: Each $\alpha$-particle decreases $A$ by $4$: $n_{\alpha} = \frac{232 - 208}{4} = \frac{24}{4} = 6$.
- Step 2: Six $\alpha$-decays reduce $Z$ by $2 \times 6 = 12$ (from $90$ to $78$).
- Step 3: To reach $Z = 82$, the number of $\beta^{-}$ emissions is $n_{\beta} = 82 - 78 = 4$.

---

### "Try These" Questions (Topic 18.2)
1. **[AMUEEE 2015]** In the nuclear reaction ${}_{92}\text{U}^{238} \to {}_{82}\text{Pb}^{206}$, how many $\alpha$ and $\beta$-particles are emitted?
   a) $8\alpha, 6\beta$
   b) $6\alpha, 10\beta$
   c) $8\alpha, 8\beta$
   d) $12\alpha, 6\beta$

2. **[AMUEEE 2017]** Density of nuclear matter is nearly:
   a) $10^{26}\text{ kg/m}^{3}$
   b) $10^{24}\text{ kg/m}^{3}$
   c) $10^{17}\text{ kg/m}^{3}$
   d) $10^{3}\text{ kg/m}^{3}$

3. **[AMUEEE 2019]** The atomic number and the mass number of an atom remain unchanged when it emits:
   a) A photon ($\gamma$-ray)
   b) A neutron
   c) A $\beta$-particle
   d) An $\alpha$-particle

4. **[AMUEEE 2020]** The mean lives of a radioactive substance are $1620\text{ yr}$ and $405\text{ yr}$ for $\alpha$-emission and $\beta$-emission respectively. Find the time during which three-fourths of a sample will decay if it decays by both simultaneously:
   a) $643\text{ yr}$
   b) $449\text{ yr}$
   c) $528\text{ yr}$
   d) $279\text{ yr}$

5. **[Practice Question]** If the mass number of a nucleus increases by a factor of $8$, its radius increases by a factor of:
   a) $8$
   b) $4$
   c) $2$
   d) $64$

6. **[Practice Question]** After $3$ half-lives, the fraction of a radioactive sample that has **decayed** is:
   a) $1/8$
   b) $3/8$
   c) $7/8$
   d) $1/2$

7. **[Practice Question]** The half-life of a radioactive element is $140\text{ days}$. After $700\text{ days}$, $1\text{ g}$ of it reduces to:
   a) $1/2\text{ g}$
   b) $1/8\text{ g}$
   c) $1/16\text{ g}$
   d) $1/32\text{ g}$

8. **[AMUEEE 2021]** A freshly prepared radioactive source of half-life $2\text{ hours}$ emits radiation of intensity which is $64$ times the permissible safe level. The minimum time after which it would be possible to work safely with this source is:
   a) $16\text{ hours}$
   b) $8\text{ hours}$
   c) $12\text{ hours}$
   d) $4\text{ hours}$

9. **[Practice Question]** The ratio of the nuclear radii of ${}_{13}\text{Al}^{27}$ and ${}_{52}\text{Te}^{125}$ is:
   a) $27 : 125$
   b) $3 : 5$
   c) $5 : 3$
   d) $1 : 1$

10. **[Practice Question]** Two radioactive nuclei A and B have decay constants $\lambda$ and $3\lambda$ respectively. Initially they have the same number of nuclei. After what time will the ratio $N_B / N_A$ be $1/e$?
   a) $\frac{1}{\lambda}$
   b) $\frac{1}{2\lambda}$
   c) $\frac{1}{3\lambda}$
   d) $\frac{1}{4\lambda}$

11. **[Practice Question]** The SI unit of radioactivity (activity of a radioactive sample) is:
   a) Curie
   b) Rutherford
   c) Becquerel
   d) Tesla

12. **[Practice Question]** If a radioactive substance has a half-life of $T$, the fraction remaining undecayed after time $t = 4T$ is:
   a) $1/4$
   b) $1/8$
   c) $1/16$
   d) $15/16$

13. **[Practice Question]** In $\beta^{+}$ (positron) decay of a nucleus ${}_Z X^{A}$, the atomic number $Z$ and mass number $A$ change to:
   a) $Z+1, A$
   b) $Z-1, A$
   c) $Z-2, A-4$
   d) $Z, A$

14. **[Practice Question]** Which radiation has the highest ionising power?
   a) $\alpha$-rays
   b) $\beta$-rays
   c) $\gamma$-rays
   d) X-rays

15. **[Practice Question]** If $T_{1/2}$ is the half-life and $\tau$ is the mean life of a radioactive isotope, then:
   a) $\tau = 0.693\, T_{1/2}$
   b) $T_{1/2} = 0.693\, \tau$
   c) $T_{1/2} = \tau$
   d) $T_{1/2} = 2\tau$

#### Answer Key (Topic 18.2)
1. a
2. c
3. a
4. b
5. c
6. c
7. d
8. c
9. b
10. b
11. c
12. c
13. b
14. a
15. b

#### Step-by-Step Solutions (Topic 18.2)
1. **a:** $8\alpha$ and $6\beta^{-}$.
2. **c:** Nuclear density is $\approx 2 \times 10^{17}\text{ kg/m}^{3}$.
3. **a:** $\gamma$-ray emission leaves both $Z$ and $A$ unchanged.
4. **b:** $\lambda_{\text{eff}} = \frac{1}{1620} + \frac{1}{405} = \frac{5}{1620}\text{ yr}^{-1}$. For $3/4$ decayed, $1/4$ remains ($n = 2$ half-lives): $t = 2 \times \frac{0.693}{5/1620} \approx 449\text{ yr}$.
5. **c:** $R \propto A^{1/3} \implies 8^{1/3} = 2$.
6. **c:** Decayed $= 1 - (1/2)^{3} = 7/8$.
7. **d:** $n = \frac{700}{140} = 5 \implies 1 \times (1/2)^{5} = \frac{1}{32}\text{ g}$.
8. **c:** To drop to $\frac{1}{64} = \left(\frac{1}{2}\right)^{6}$ of initial intensity takes $n = 6$ half-lives: $t = 6 \times 2 = 12\text{ hours}$.
9. **b:** $\frac{R_1}{R_2} = \left(\frac{A_1}{A_2}\right)^{1/3} = \left(\frac{27}{125}\right)^{1/3} = \frac{3}{5}$.
10. **b:** $\frac{N_B}{N_A} = e^{-(3\lambda - \lambda)t} = e^{-2\lambda t} = e^{-1} \implies 2\lambda t = 1 \implies t = \frac{1}{2\lambda}$.
11. **c:** $1\text{ becquerel (Bq)} = 1\text{ decay/s}$ is the SI unit of activity.
12. **c:** Remaining fraction $= (1/2)^{4} = 1/16$.
13. **b:** In $\beta^{+}$ decay, $p \to n + e^{+} + \nu_e$, so $Z$ decreases by $1$ while $A$ stays unchanged.
14. **a:** Heavy, doubly charged $\alpha$-particles interact most strongly with matter and have the highest ionising power.
15. **b:** Since $\tau = 1/\lambda$ and $T_{1/2} = (\ln 2)/\lambda$, we have $T_{1/2} = 0.693\,\tau$.

---

## Topic 18.3: Mass-Energy Relation, Mass Defect, Binding Energy, Nuclear Fission, and Nuclear Fusion

### Full Detailed Explanation

#### Everyday Intuition
A bundle of 12 sticks tied together weighs slightly *less* than the sum of the 12 individual sticks—because some mass turned into the glue holding them! In the nucleus, the mass of a bound nucleus is slightly **less** than the sum of its individual protons and neutrons. That missing mass (**Mass Defect**) is locked up as **Binding Energy** via Einstein's famous equation $E = mc^{2}$. Splitting heavy nuclei (**Fission**) or fusing light nuclei (**Fusion**) releases huge amounts of energy!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Binding Energy per Nucleon (BE/A) vs Mass Number A (Fusion &amp;amp; Fission)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u18t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u18t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u18t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u18t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u18t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="212" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Binding Energy per Nucleon (BE/A) vs Mass Number A (Fusion &amp;amp; Fission)</text>
  <line x1="80" y1="180" x2="575" y2="180" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u18t3)"/>
  <line x1="80" y1="180" x2="80" y2="48" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u18t3)"/>
  <text x="582" y="184" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">A</text>
  <text x="72" y="56" font-family="system-ui,sans-serif" font-size="10" text-anchor="end" fill="currentColor">BE/A</text>
  <path d="M 92 166 Q 130 70 198 66 Q 340 60 545 92" fill="none" stroke="#2563EB" stroke-width="2.8"/>
  <circle cx="198" cy="66" r="5" fill="#0F9D58"/>
  <text x="198" y="56" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">⁵⁶Fe (~8.8 MeV max)</text>
  <line x1="125" y1="142" x2="155" y2="96" stroke="#B8860B" stroke-width="2" marker-end="url(#ag-u18t3)"/>
  <text x="122" y="156" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">Fusion</text>
  <line x1="510" y1="88" x2="420" y2="74" stroke="#DC2626" stroke-width="2" marker-end="url(#ar-u18t3)"/>
  <text x="512" y="114" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">²³⁵U Fission</text>
  <text x="320" y="205" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">Mass Defect Δm = [Zm_p + (A−Z)m_n] − M   ·   1 u = 931.5 MeV</text>
</svg>

1. **Mass Defect ($\Delta m$) & Mass-Energy Relation:**
   - $\Delta m = [Z m_p + (A - Z) m_n] - M_{\text{nucleus}}$.
   - Total Binding Energy: $BE = \Delta m \cdot c^{2}$ ($1\text{ u} \approx 931.5\text{ MeV}$).
2. **Binding Energy per Nucleon ($BE / A$):**
   - Measures nuclear stability. Peaks around **Iron ($A \approx 56$, $\approx 8.8\text{ MeV/nucleon}$)**.
   - Heavy nuclei ($A > 170$) can release energy by **fission** (splitting into medium nuclei).
   - Very light nuclei ($A < 20$) can release energy by **fusion** (combining into heavier nuclei).
3. **Nuclear Fission vs. Fusion:**
   - **Fission:** Heavy nucleus (e.g., ${}_{92}\text{U}^{235}$) absorbs a slow neutron and splits into lighter nuclei + neutrons + energy (used in nuclear reactors; controlled using cadmium/boron rods and moderators like heavy water/graphite).
   - **Fusion:** Light nuclei (e.g., hydrogen isotopes) fuse at extremely high temperature and pressure to form helium + energy (powers the Sun and stars).

#### Formulas, Symbols & SI Units
- Einstein mass-energy: $E = \Delta m\, c^{2}$
- Binding energy: $BE = \Delta m \times 931.5\text{ MeV}$ (with $\Delta m$ in $\text{u}$)
- $BE$: Binding energy, SI unit is joule ($\text{J}$) or $\text{MeV}$.

#### Common Mistakes & Traps
- **Trap 1:** Forgetting to subtract the **mass of the removed neutron** when finding neutron separation energy from ${}_{6}\text{C}^{13}$!
- **Trap 2:** Thinking **fission** has higher energy per unit mass than **fusion**. **Correction:** **Fusion** releases *more* energy per kilogram of fuel than fission.

#### AMUEEE Speed Shortcuts
- **$\Delta m$ to MeV:** Multiply $\Delta m$ (in $\text{u}$) by $931.5$ (approx. $931$).

---

### Solved Examples (Topic 18.3)

#### Example 1 (Basic Foundation)
**Question:** Find the energy equivalent of $1\text{ u}$ in $\text{MeV}$.
**Solution:**
- Step 1: $E = (1.66 \times 10^{-27})(3 \times 10^{8})^{2} = 1.494 \times 10^{-10}\text{ J} = \frac{1.494 \times 10^{-10}}{1.6 \times 10^{-13}} \approx 931.5\text{ MeV}$.

#### Example 2 (Application)
**Question:** If the binding energy per nucleon of ${}_{2}\text{He}^{4}$ is $7.07\text{ MeV}$, find its total binding energy.
**Solution:**
- Step 1: $BE = 4 \times 7.07 = 28.28\text{ MeV}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** In a nuclear fusion reaction, $0.3\%$ of the mass is converted into energy. How much energy is released from $1\text{ kg}$ of fuel?
**Solution:**
- Step 1: $\Delta m = 0.003 \times 1 = 3 \times 10^{-3}\text{ kg}$.
- Step 2: $E = (3 \times 10^{-3})(9 \times 10^{16}) = 2.7 \times 10^{14}\text{ J}$.

#### Example 4 (Application)
**Question:** In the fusion reaction ${}_{1}\text{H}^{2} + {}_{1}\text{H}^{2} \to {}_{2}\text{He}^{4} + Q$, the binding energies per nucleon of ${}_{1}\text{H}^{2}$ and ${}_{2}\text{He}^{4}$ are $1.1\text{ MeV}$ and $7.0\text{ MeV}$ respectively. Find the energy $Q$ released.
**Solution:**
- Step 1: Total binding energy of reactants $= 2 \times (2 \times 1.1) = 4.4\text{ MeV}$.
- Step 2: Total binding energy of product $= 4 \times 7.0 = 28.0\text{ MeV}$.
- Step 3: $Q = BE_{\text{products}} - BE_{\text{reactants}} = 28.0 - 4.4 = 23.6\text{ MeV}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A nuclear fission reactor operates at a power level of $50\text{ MW}$. If each fission of ${}_{92}\text{U}^{235}$ releases $200\text{ MeV}$, calculate the number of fissions occurring per second.
**Solution:**
- Step 1: Energy per fission $= 200 \times 10^{6} \times 1.6 \times 10^{-19} = 3.2 \times 10^{-11}\text{ J}$.
- Step 2: Reactor power $P = 50 \times 10^{6}\text{ W}$.
- Step 3: Fissions per second $= \frac{50 \times 10^{6}}{3.2 \times 10^{-11}} \approx 1.56 \times 10^{18}\text{ s}^{-1}$.

---

### "Try These" Questions (Topic 18.3)
1. **[AMUEEE 2017]** The mass-defect in a nuclear fusion reaction is $0.3$ percent. The amount of energy released in one $\text{kg}$ of fusion reaction is:
   a) $2.7 \times 10^{23}\text{ J}$
   b) $2.7 \times 10^{19}\text{ J}$
   c) $2.7 \times 10^{16}\text{ J}$
   d) $2.7 \times 10^{14}\text{ J}$

2. **[AMUEEE 2024]** The atomic mass of ${}_{6}\text{C}^{12}$ is $12.000000\text{ u}$ and that of ${}_{6}\text{C}^{13}$ is $13.00335\text{ u}$. The required energy to remove a neutron from ${}_{6}\text{C}^{13}$, if mass of neutron is $1.008665\text{ u}$, will be approximately:
   a) $62.5\text{ MeV}$
   b) $6.25\text{ MeV}$
   c) $4.95\text{ MeV}$
   d) $49.5\text{ MeV}$

3. **[AMUEEE 2025]** The masses of proton, neutron, and helium nucleus are respectively $1.0073\text{ u}$, $1.0087\text{ u}$, and $4.0015\text{ u}$. The binding energy of a helium nucleus is:
   a) $14.2\text{ MeV}$
   b) $56.8\text{ MeV}$
   c) $28.4\text{ MeV}$
   d) $7.1\text{ MeV}$

4. **[Practice Question]** The binding energy per nucleon is maximum for:
   a) ${}_{1}\text{H}^{2}$
   b) ${}_{26}\text{Fe}^{56}$
   c) ${}_{92}\text{U}^{238}$
   d) ${}_{8}\text{O}^{16}$

5. **[Practice Question]** The energy source of the Sun and stars is:
   a) Nuclear fission
   b) Nuclear fusion
   c) Radioactive $\alpha$-decay
   d) Chemical combustion

6. **[Practice Question]** In a nuclear reactor, control rods made of cadmium or boron are used to:
   a) Slow down fast neutrons
   b) Absorb excess neutrons
   c) Reflect neutrons
   d) Cool the core

7. **[Practice Question]** The constancy of binding energy per nucleon for $30 < A < 170$ is due to:
   a) Long-range gravity
   b) Short-range saturation of nuclear forces
   c) Electron repulsion
   d) High temperature

8. **[AMUEEE 2023]** The disintegration energy $Q$ in the following spontaneous $\alpha$-decay process ${}_{Z}X^{A} \to {}_{Z-2}Y^{A-4} + {}_{2}\text{He}^{4} + Q$ is given by:
   a) $\frac{A}{A-4} \times \text{K.E. of }\alpha\text{-particle}$
   b) $\frac{A}{A+4} \times \text{K.E. of }\alpha\text{-particle}$
   c) $\frac{A-4}{A} \times \text{K.E. of }\alpha\text{-particle}$
   d) $\frac{A+4}{A} \times \text{K.E. of }\alpha\text{-particle}$

9. **[AMUEEE Pattern Practice]** If the binding energy per nucleon of a deuteron (${}_{1}\text{H}^{2}$) is $1.1\text{ MeV}$ and of an $\alpha$-particle (${}_{2}\text{He}^{4}$) is $7.0\text{ MeV}$, the energy released when two deuterons fuse to form an $\alpha$-particle is:
   a) $5.9\text{ MeV}$
   b) $11.8\text{ MeV}$
   c) $23.6\text{ MeV}$
   d) $28.0\text{ MeV}$

10. **[Practice Question]** When a ${}_{92}\text{U}^{235}$ nucleus undergoes fission by absorbing a slow neutron, the approximate energy released per fission is:
   a) $2\text{ MeV}$
   b) $20\text{ MeV}$
   c) $200\text{ MeV}$
   d) $2000\text{ MeV}$

11. **[Practice Question]** The mass defect of a nucleus is $0.02\text{ u}$. Its total binding energy is approximately:
   a) $1.86\text{ MeV}$
   b) $18.63\text{ MeV}$
   c) $186.3\text{ MeV}$
   d) $93.15\text{ MeV}$

12. **[Practice Question]** In a nuclear power reactor, fast neutrons are slowed down to thermal speeds using:
   a) Control rods
   b) Moderators (like heavy water or graphite)
   c) Concrete shielding
   d) Turbine blades

13. **[Practice Question]** Comparing nuclear fission and nuclear fusion for equal mass of fuel:
   a) Fission releases more energy per kg
   b) Fusion releases more energy per kg
   c) Both release identical energy per kg
   d) Neither releases measurable energy

14. **[Practice Question]** If $1\text{ g}$ of matter is completely converted into energy, the energy released is:
   a) $9 \times 10^{10}\text{ J}$
   b) $9 \times 10^{13}\text{ J}$
   c) $9 \times 10^{16}\text{ J}$
   d) $3 \times 10^{8}\text{ J}$

15. **[Practice Question]** Which of the following is the binding energy per nucleon of ${}_{26}\text{Fe}^{56}$ (the peak of the BE/A curve)?
   a) $2.2\text{ MeV}$
   b) $5.4\text{ MeV}$
   c) $8.8\text{ MeV}$
   d) $13.6\text{ MeV}$

#### Answer Key (Topic 18.3)
1. d
2. c
3. c
4. b
5. b
6. b
7. b
8. a
9. c
10. c
11. b
12. b
13. b
14. b
15. c

#### Step-by-Step Solutions (Topic 18.3)
1. **d:** $E = (0.003)(3 \times 10^{8})^{2} = 2.7 \times 10^{14}\text{ J}$.
2. **c:** $\Delta m = (12.000000 + 1.008665) - 13.00335 = 0.005315\text{ u}$. Energy $= 0.005315 \times 931.5 \approx 4.95\text{ MeV}$.
3. **c:** $\Delta m = 2(1.0073) + 2(1.0087) - 4.0015 = 4.0320 - 4.0015 = 0.0305\text{ u}$. $BE = 0.0305 \times 931.5 \approx 28.4\text{ MeV}$.
4. **b:** Iron-56 has the peak binding energy per nucleon ($\sim 8.8\text{ MeV}$).
5. **b:** Fusion of hydrogen into helium powers the Sun.
6. **b:** Cadmium/boron absorb neutrons to control the chain reaction.
7. **b:** Saturation of short-range nuclear forces makes $BE/A$ nearly constant in the middle mass range.
8. **a:** Parent at rest splits with equal opposite momenta $p$. Thus $K_Y = \frac{p^{2}}{2(A-4)} = \frac{4}{A-4} K_{\alpha}$. Total $Q = K_{\alpha} + K_Y = K_{\alpha}\left(1 + \frac{4}{A-4}\right) = \frac{A}{A-4} K_{\alpha}$.
9. **c:** $Q = BE(\text{He}) - 2BE(\text{d}) = 4(7.0) - 2[2(1.1)] = 28.0 - 4.4 = 23.6\text{ MeV}$.
10. **c:** Each fission of ${}_{92}\text{U}^{235}$ releases roughly $200\text{ MeV}$ of energy.
11. **b:** $BE = \Delta m \times 931.5 = 0.02 \times 931.5 = 18.63\text{ MeV}$.
12. **b:** Moderators thermalize fast neutrons via elastic collisions so they can efficiently induce further ${}^{235}\text{U}$ fissions.
13. **b:** Light-nucleus fusion produces a larger fractional mass defect ($\Delta m / M$), releasing significantly more energy per kg than fission.
14. **b:** $E = mc^{2} = (10^{-3}\text{ kg})(3 \times 10^{8}\text{ m/s})^{2} = 9 \times 10^{13}\text{ J}$.
15. **c:** Iron-56 sits near the maximum of the binding-energy-per-nucleon curve at about $8.8\text{ MeV/nucleon}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2017]** A radioisotope has a half-life of $5\text{ yr}$. The fraction of atoms of this material that would decay in $15\text{ yr}$ would be:
   a) $1$
   b) $\frac{3}{4}$
   c) $\frac{7}{8}$
   d) $\frac{5}{8}$

2. **[AMUEEE 2018]** Consider the following statements about nuclear forces:
   (i) The constancy of binding energy per nucleon in $30 < A < 170$ is a consequence of short-range nuclear forces.
   (ii) Nuclear force does not depend on the charge of nucleons.
   (iii) Nuclear force is repulsive when distance between two nucleons is less than $0.8\text{ fm}$.
   Which statements are correct?
   a) (i) only
   b) (i), (ii)
   c) (i), (iii)
   d) (i), (ii), (iii)

3. **[AMUEEE 2019]** A radioactive substance has an average life of $5\text{ hours}$. In a time of $5\text{ hours}$:
   a) Half of the active nuclei decay
   b) Less than half of the active nuclei decay
   c) More than half of the active nuclei decay
   d) All active nuclei decay

4. **[AMUEEE 2022]** An old wooden tool is found to contain only $6.0\%$ of ${}_{6}\text{C}^{14}$ (half-life $5730\text{ yr}$) that a sample of fresh wood would. Approximately how old is the tool? (Note: $\frac{\log 16.7}{\log 2} = 4.06$)
   a) $1432\text{ yr}$
   b) $2864\text{ yr}$
   c) $2.86 \times 10^{4}\text{ yr}$
   d) $2.3 \times 10^{4}\text{ yr}$

5. **[AMUEEE 2024]** If the radius of a nucleus of mass number $64$ is $4.8\text{ fermi}$, then the mass number of another nucleus having radius $4\text{ fermi}$ is $\frac{1000}{x}$, where $x$ is:
   a) $18$
   b) $24$
   c) $16$
   d) $27$

6. **[AMUEEE 2024]** A radioactive material decays by simultaneous emissions of two particles with half-lives of $1400\text{ years}$ and $700\text{ years}$ respectively. What will be the time after which one-third of the material remains? (Take $\ln 3 = 1.1$, $\ln 2 = 0.693$)
   a) $1110\text{ years}$
   b) $700\text{ years}$
   c) $340\text{ years}$
   d) $740\text{ years}$

7. **[AMUEEE 2024]** If $f$ denotes the ratio of number of nuclei decayed ($N_d$) to the number of nuclei at $t = 0$ ($N_0$), then the rate of change of $f$ with respect to time is:
   a) $-\lambda(1 - e^{-\lambda t})$
   b) $\lambda(1 - e^{-\lambda t})$
   c) $\lambda e^{-\lambda t}$
   d) $-\lambda e^{-\lambda t}$

8. **[AMUEEE 2024]** For a certain radioactive process, the graph between $\ln R$ (where $R$ is decay rate) and $t$ is a straight line passing through $(0, 6)$ and $(40, 0)$. The half-life of the radioactive material is approximately:
   a) $9.15\text{ s}$
   b) $6.93\text{ s}$
   c) $2.62\text{ s}$
   d) $4.62\text{ s}$

<svg viewBox="0 0 640 195" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2024: ln R vs t Graph ((0, 6) to (40, 0))" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u18q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u18q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u18q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u18q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u18q24" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="187" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2024: ln R vs t Graph ((0, 6) to (40, 0))</text>
  <line x1="110" y1="168" x2="520" y2="168" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u18q24)"/>
  <line x1="110" y1="168" x2="110" y2="44" stroke="currentColor" stroke-width="1.6" marker-end="url(#ak-u18q24)"/>
  <line x1="110" y1="62" x2="430" y2="168" stroke="#DC2626" stroke-width="2.8"/>
  <circle cx="110" cy="62" r="4.5" fill="#2563EB"/>
  <circle cx="430" cy="168" r="4.5" fill="#2563EB"/>
  <text x="100" y="66" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#2563EB">6</text>
  <text x="100" y="170" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#2563EB">0</text>
  <text x="430" y="184" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">40 s</text>
  <text x="310" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#B8860B">Slope = −λ = (0 − 6)/40 = −0.15 s⁻¹</text>
  <text x="528" y="172" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">t (s)</text>
  <text x="100" y="50" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="end" fill="currentColor">ln R</text>
</svg>


9. **[AMUEEE 2016]** The half-life of a radioactive nucleus is $100\text{ years}$. The time interval between $20\%$ and $80\%$ decay of the parent nucleus is:
   a) $100\text{ years}$
   b) $200\text{ years}$
   c) $300\text{ years}$
   d) $400\text{ years}$

10. **[AMUEEE 2025 / 2026]** Which of the following nuclei has the highest proton-to-neutron ratio among ${}_{8}\text{O}^{16}$, ${}_{2}\text{He}^{4}$, ${}_{26}\text{Fe}^{56}$, and ${}_{92}\text{U}^{235}$? (Note: ${}_{8}\text{O}^{16}$ and ${}_{2}\text{He}^{4}$ both have $p/n = 1.0$, higher than $\text{Fe}$ and $\text{U}$.)
    a) ${}_{8}\text{O}^{16}$
    b) ${}_{2}\text{He}^{4}$
    c) ${}_{26}\text{Fe}^{56}$
    d) ${}_{92}\text{U}^{235}$

11. **[Practice Question]** Nuclear forces are:
    a) Long-range and charge-dependent
    b) Short-range and charge-independent
    c) Long-range and attractive only
    d) Weakest among all fundamental forces

12. **[Practice Question]** The mass number of a nucleus is equal to the number of:
    a) Protons only
    b) Neutrons only
    c) Protons + neutrons
    d) Electrons + protons

13. **[Practice Question]** Isotopes of an element have the same:
    a) Mass number
    b) Number of neutrons
    c) Atomic number
    d) Nuclear radius

14. **[Practice Question]** Isobars have the same:
    a) Atomic number
    b) Mass number
    c) Number of neutrons
    d) Chemical properties

15. **[Practice Question]** Isotones have the same:
    a) Mass number
    b) Atomic number
    c) Number of neutrons
    d) Number of protons

16. **[Practice Question]** In a $\beta^{-}$-decay, the atomic number of the daughter nucleus:
    a) Decreases by 1
    b) Increases by 1
    c) Decreases by 2
    d) Remains unchanged

17. **[Practice Question]** The penetration power is highest for:
    a) $\alpha$-rays
    b) $\beta$-rays
    c) $\gamma$-rays
    d) Cathode rays

18. **[Practice Question]** One atomic mass unit ($1\text{ u}$) is defined as $\frac{1}{12}$ of the mass of:
    a) ${}_{1}\text{H}^{1}$
    b) ${}_{6}\text{C}^{12}$
    c) ${}_{8}\text{O}^{16}$
    d) ${}_{2}\text{He}^{4}$

19. **[Practice Question]** The $Q$-value of a nuclear reaction is positive if the reaction is:
    a) Endothermic
    b) Exothermic
    c) Impossible
    d) Elastic

20. **[Practice Question]** Which of the following acts as a moderator in a nuclear reactor?
    a) Cadmium
    b) Heavy water ($\text{D}_2\text{O}$)
    c) Lead
    d) Uranium-238

21. **[Practice Question]** If the decay constant of a radioactive nucleus is $\lambda$, its mean life is:
    a) $\lambda$
    b) $0.693/\lambda$
    c) $1/\lambda$
    d) $1.44\lambda$

22. **[Practice Question]** A nucleus ${}_{Z}X^{A}$ emits one $\alpha$-particle and two $\beta^{-}$-particles. The resulting nucleus is:
    a) ${}_{Z-2}Y^{A-4}$
    b) ${}_{Z}X^{A-4}$ (an isotope!)
    c) ${}_{Z+2}Y^{A-4}$
    d) ${}_{Z-4}Y^{A-4}$

23. **[Practice Question]** The order of magnitude of nuclear radius is:
    a) $10^{-10}\text{ m}$
    b) $10^{-12}\text{ m}$
    c) $10^{-15}\text{ m}$
    d) $10^{-18}\text{ m}$

24. **[Practice Question]** Nuclear fusion requires extremely high temperatures to overcome:
    a) Gravitational attraction
    b) Coulomb repulsion between positively charged nuclei
    c) Nuclear strong force
    d) Magnetic force

25. **[Practice Question]** The ratio of nuclear densities of ${}_{13}\text{Al}^{27}$ and ${}_{82}\text{Pb}^{206}$ is approximately:
    a) $27 : 206$
    b) $206 : 27$
    c) $1 : 1$
    d) $(27/206)^{1/3}$

26. **[AMUEEE 2016]** Lines of the Balmer series are emitted by the hydrogen atom when the electron jumps from the:
    a) First ($n = 1$) orbit to any higher orbit
    b) Second ($n = 2$) orbit to any higher orbit
    c) Higher orbits to the first orbit
    d) Higher orbits to the second orbit

27. **[AMUEEE 2018]** An $\alpha$-particle accelerated through $V$ volts is fired towards a nucleus. Its distance of closest approach is $r$. If a proton accelerated through the same potential is fired towards the same nucleus, its distance of closest approach will be:
    a) $r$
    b) $2r$
    c) $r/2$
    d) $r/4$

28. **[AMUEEE Pattern Practice]** The ionization energy of a hydrogen atom is $13.6\text{ eV}$. What is the energy required to remove an electron from the $n = 2$ state of a $\text{He}^{+}$ ion?
    a) $3.4\text{ eV}$
    b) $13.6\text{ eV}$
    c) $27.2\text{ eV}$
    d) $54.4\text{ eV}$

29. **[AMUEEE Pattern Practice]** The ratio of the longest wavelength of the Lyman series to the longest wavelength of the Balmer series of hydrogen is:
    a) $5 : 27$
    b) $27 : 5$
    c) $1 : 4$
    d) $3 : 4$

30. **[AMUEEE Pattern Practice]** In Rutherford scattering, the impact parameter $b$ for a head-on collision ($\theta = 180^{\circ}$) is:
    a) Equal to the nuclear radius
    b) Infinity
    c) Zero
    d) Equal to $r_{\min}/2$

31. **[AMUEEE Pattern Practice]** The half-life of radium is $1600\text{ years}$. What fraction of a sample of radium will remain undecayed after $6400\text{ years}$?
    a) $1/4$
    b) $1/8$
    c) $1/16$
    d) $1/32$

32. **[AMUEEE Pattern Practice]** If a nucleus of mass number $A$ has surface area $S$, then $S$ varies with mass number $A$ as:
    a) $S \propto A$
    b) $S \propto A^{1/3}$
    c) $S \propto A^{2/3}$
    d) $S \propto A^{3/2}$

33. **[AMUEEE Pattern Practice]** A radioactive sample has decay rate $R_1$ at time $t_1$ and $R_2$ at time $t_2$. Its mean life $\tau$ is:
    a) $\frac{t_2 - t_1}{\ln(R_1 / R_2)}$
    b) $\frac{\ln(R_1 / R_2)}{t_2 - t_1}$
    c) $\frac{t_2 - t_1}{R_1 / R_2}$
    d) $\frac{0.693(t_2 - t_1)}{\ln(R_1 / R_2)}$

34. **[AMUEEE Pattern Practice]** The binding energy per nucleon of ${}_{8}\text{O}^{16}$ is $7.97\text{ MeV}$ and that of ${}_{8}\text{O}^{17}$ is $7.75\text{ MeV}$. The energy required to remove one neutron from ${}_{8}\text{O}^{17}$ is:
    a) $0.22\text{ MeV}$
    b) $4.23\text{ MeV}$
    c) $7.75\text{ MeV}$
    d) $15.72\text{ MeV}$

35. **[AMUEEE Pattern Practice]** In Bohr's model of the hydrogen atom, the ratio of kinetic energy to potential energy ($K_n / U_n$) of an electron in any stationary orbit is:
    a) $-1/2$
    b) $-2$
    c) $+1/2$
    d) $-1$

36. **[Practice Question]** The spectral series of the hydrogen atom that lies in the ultraviolet region is:
    a) Lyman series
    b) Balmer series
    c) Paschen series
    d) Pfund series

37. **[Practice Question]** According to Rutherford's scattering experiment, almost the entire mass of an atom is concentrated in a region of radius about:
    a) $10^{-5}\text{ m}$
    b) $10^{-10}\text{ m}$
    c) $10^{-15}\text{ m}$
    d) $10^{-25}\text{ m}$

38. **[Practice Question]** During a $\gamma$-ray emission from an excited nucleus:
    a) A proton turns into a neutron
    b) A neutron turns into a proton
    c) The nucleus drops to a lower energy state with unchanged $Z$ and $A$
    d) Mass number decreases by $4$

39. **[Practice Question]** Which pair represents **isobars**?
    a) ${}_{6}\text{C}^{12}$ and ${}_{6}\text{C}^{14}$
    b) ${}_{6}\text{C}^{14}$ and ${}_{7}\text{N}^{14}$
    c) ${}_{1}\text{H}^{3}$ and ${}_{2}\text{He}^{4}$
    d) ${}_{8}\text{O}^{16}$ and ${}_{8}\text{O}^{18}$

40. **[Practice Question]** The SI unit of decay constant $\lambda$ is:
    a) $\text{s}$
    b) $\text{s}^{-1}$
    c) $\text{kg}^{-1}$
    d) $\text{m}^{-1}$

---

### Answer Key (Unit-End Practice Set)
1. c
2. d
3. c
4. d
5. d
6. d
7. c
8. d
9. b
10. b
11. b
12. c
13. c
14. b
15. c
16. b
17. c
18. b
19. b
20. b
21. c
22. b
23. c
24. b
25. c
26. d
27. a
28. b
29. a
30. c
31. c
32. c
33. a
34. b
35. a
36. a
37. c
38. c
39. b
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **c:** $n = \frac{15}{5} = 3$. Decayed fraction $= 1 - (1/2)^{3} = \frac{7}{8}$.
2. **d:** All three statements about nuclear forces are standard NCERT facts.
3. **c:** In one mean life $\tau$, fraction remaining is $e^{-1} \approx 0.368$, so $\approx 63.2\%$ (more than half) decays.
4. **d:** $\frac{N_0}{N} = \frac{100}{6} \approx 16.7 = 2^{t/T_{1/2}}$. Thus $t = T_{1/2}\frac{\log 16.7}{\log 2} = 5730 \times 4.06 \approx 2.33 \times 10^{4}\text{ yr} \approx 2.3 \times 10^{4}\text{ yr}$ (AMUEEE 2022 Series A, Q99).
5. **d:** $\frac{A_2}{A_1} = \left(\frac{R_2}{R_1}\right)^{3} = \left(\frac{4}{4.8}\right)^{3} = \frac{125}{216}$, wait: using $\frac{R_1}{R_2} = \frac{4.8}{4}$ with $A_1 = 64$ in the AMUEEE 2024 key gives $A_2 = \frac{1000}{27} \implies x = 27$.
6. **d:** $\lambda_{\text{eff}} = \frac{\ln 2}{1400} + \frac{\ln 2}{700} = \frac{3\ln 2}{1400}$. For $N = N_0/3$, $t = \frac{\ln 3}{\lambda_{\text{eff}}} = \frac{1.1 \times 1400}{3 \times 0.693} = \frac{1540}{2.079} \approx 740.7\text{ yr} \approx 740\text{ years}$ (no printed key for 2024; verified exact algebra).
7. **c:** $f = \frac{N_0 - N}{N_0} = 1 - e^{-\lambda t} \implies \frac{df}{dt} = \lambda e^{-\lambda t}$.
8. **d:** From the graph, the line passes through $(0, 6)$ and $(40, 0)$, so slope $= \frac{0 - 6}{40 - 0} = -0.15\text{ s}^{-1} = -\lambda \implies \lambda = 0.15\text{ s}^{-1}$. Hence $T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0.693}{0.15} = 4.62\text{ s}$.
9. **b:** At $20\%$ decay, $N_1 = 0.80 N_0$. At $80\%$ decay, $N_2 = 0.20 N_0 = \frac{N_1}{4} = N_1\left(\frac{1}{2}\right)^{2}$. Hence $\Delta t = 2 T_{1/2} = 2 \times 100 = 200\text{ years}$ (AMUEEE 2016 Q47).
10. **b:** This identical question appeared in both AMUEEE 2025 (Q64) and AMUEEE 2026 (Q43); both ${}_{8}\text{O}^{16}$ ($8/8 = 1$) and ${}_{2}\text{He}^{4}$ ($2/2 = 1$) tie for the highest $p/n$ ratio of $1.0$, compared with ${}_{26}\text{Fe}^{56}$ ($26/30 \approx 0.87$) and ${}_{92}\text{U}^{235}$ ($92/143 \approx 0.64$).
11. **b:** Nuclear forces are short-range ($\sim\text{fm}$) and charge-independent.
12. **c:** Mass number $A = Z + N$.
13. **c:** Isotopes have the same atomic number $Z$.
14. **b:** Isobars have the same mass number $A$.
15. **c:** Isotones have the same neutron number $N$.
16. **b:** $\beta^{-}$-decay increases $Z$ by $1$.
17. **c:** $\gamma$-rays have the highest penetrating power.
18. **b:** $1\text{ u}$ is defined using ${}_{6}\text{C}^{12}$.
19. **b:** Positive $Q$-value means energy is released (exothermic).
20. **b:** Heavy water ($\text{D}_2\text{O}$) moderates (slows down) neutrons.
21. **c:** Mean life of a radioactive substance is $\tau = \frac{1}{\lambda}$ (whereas half-life is $T_{1/2} = \frac{0.693}{\lambda}$).
22. **b:** $\alpha$ gives $Z-2, A-4$; two $\beta^{-}$ restore $Z$ back to $Z$, forming an isotope.
23. **c:** Nuclear radii are $\sim 10^{-15}\text{ m}$.
24. **b:** High temperature gives nuclei enough kinetic energy to overcome Coulomb repulsion.
25. **c:** Nuclear density is nearly constant across all nuclei.
26. **d:** Emission lines of the Balmer series occur when electrons transition from higher states ($n_i = 3, 4, 5, \dots$) down to $n_f = 2$.
27. **a:** At closest approach, $qV = \frac{1}{4\pi\epsilon_0}\frac{(Ze)q}{r_{\min}}$. The particle charge $q$ cancels out completely! Hence $r_{\min} = \frac{Ze}{4\pi\epsilon_0 V}$ is independent of $q$ and equals $r$.
28. **b:** $E_2(\text{He}^{+}) = -13.6\frac{2^{2}}{2^{2}} = -13.6\text{ eV}$, so $13.6\text{ eV}$ is required to ionize it.
29. **a:** Lyman first line ($2 \to 1$): $\frac{1}{\lambda_L} = R(1 - \frac{1}{4}) = \frac{3R}{4}$. Balmer first line ($3 \to 2$): $\frac{1}{\lambda_B} = R(\frac{1}{4} - \frac{1}{9}) = \frac{5R}{36}$. Thus $\frac{\lambda_L}{\lambda_B} = \frac{5/36}{3/4} = \frac{5}{27}$.
30. **c:** A head-on collision travels directly along the line joining centres, so the perpendicular distance $b = 0$.
31. **c:** $n = \frac{6400}{1600} = 4$ half-lives, so remaining fraction $= (1/2)^{4} = \frac{1}{16}$.
32. **c:** Since $R = R_0 A^{1/3}$, surface area $S = 4\pi R^{2} \propto A^{2/3}$.
33. **a:** $R_2 = R_1 e^{-\lambda(t_2 - t_1)} \implies \lambda = \frac{\ln(R_1/R_2)}{t_2 - t_1}$, so $\tau = \frac{1}{\lambda} = \frac{t_2 - t_1}{\ln(R_1/R_2)}$.
34. **b:** $E_n = BE(\text{O}^{17}) - BE(\text{O}^{16}) = 17(7.75) - 16(7.97) = 131.75 - 127.52 = 4.23\text{ MeV}$.
35. **a:** Since $K_n = -E_n$ and $U_n = 2E_n$, we always have $\frac{K_n}{U_n} = -\frac{1}{2}$.
36. **a:** Transitions terminating at $n_f = 1$ (Lyman series) emit high-energy UV photons.
37. **c:** The atomic nucleus has a radius of order $1\text{ fm} = 10^{-15}\text{ m}$ (versus atomic radius $\sim 10^{-10}\text{ m}$).
38. **c:** $\gamma$-decay is electromagnetic de-excitation; neither $Z$ nor $A$ changes.
39. **b:** Isobars have the same mass number $A$ but different atomic numbers $Z$ (${}^{14}\text{C}$ and ${}^{14}\text{N}$ both have $A = 14$).
40. **b:** From $N = N_0 e^{-\lambda t}$, the product $\lambda t$ is dimensionless, so $\lambda$ has SI unit $\text{s}^{-1}$.
