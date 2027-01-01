# Unit 19: Electronic Devices (Sequence 19 of 20 — Official Unit 19)

> **Prerequisite Note:** This unit applies Ohm's law & circuit analysis (Unit 12), energy quantization $E = hc/\lambda$ (Unit 17), and atomic energy levels (Unit 18) to explain semiconductors, diodes, voltage regulators, and digital logic gates. Every concept is built from Class 10 fundamentals up to JEE Main level with zero skipped steps.

## Complete List of JEE Main Topics in Unit 19

- **Topic 19.1:** Energy Bands, Intrinsic & Extrinsic Semiconductors ($n$-type, $p$-type, Doping & Mass-Action Law)
- **Topic 19.2:** $p$-$n$ Junction Diode, Depletion Region, Biasing, $I$-$V$ Characteristics & Diode Circuits
- **Topic 19.3:** Half-Wave & Full-Wave Rectifiers, Filters & Special Purpose Diodes (LED, Photodiode & Solar Cell)
- **Topic 19.4:** Zener Diode, Breakdown Characteristics & Zener Voltage Regulator Circuits
- **Topic 19.5:** Logic Gates (OR, AND, NOT, NAND, NOR), Universal Gates & De Morgan's Theorems

*(Syllabus Scope Note: Strictly aligned to the official JEE Main 2027 Physics syllabus. Bipolar junction transistors [BJT], amplifiers, switches, and oscillators are excluded per the trimmed JEE Main syllabus.)*

---

## Topic 19.1: Energy Bands, Intrinsic & Extrinsic Semiconductors

### Full Detailed Explanation

#### Everyday Intuition

Picture an apartment building where electrons live on two floors: the **valence band** (ground floor, tightly held in chemical bonds) and the **conduction band** (upper floor, free to wander and carry electric current).

- In a **conductor** (copper), both floors overlap—electrons stroll freely with zero effort!
- In an **insulator** (glass/diamond), there is a massive missing stairwell (**band gap $E_g > 3\ \text{eV}$**)—practically zero electrons can jump upstairs.
- In a **semiconductor** (Silicon $E_g \approx 1.1\ \text{eV}$, Germanium $E_g \approx 0.7\ \text{eV}$), the stairwell gap is modest! Warm it up or shine light on it, and electrons hop upstairs, leaving behind empty mobile seats called **holes**! Even better: sprinkle in one impurity atom per million Silicon atoms (**doping**), and you boost conductivity by a million times!

#### Step-by-Step Concept Mechanism

1. **Conductors, Insulators & Semiconductors (Band Gap $E_g$):**
   - **Metals:** $E_g = 0$ (valence & conduction bands overlap); resistivity $\rho$ **increases** with temperature $T$.
   - **Semiconductors:** $0 < E_g < 3\ \text{eV}$ (Si: $1.1\ \text{eV}$, Ge: $0.7\ \text{eV}$, GaAs: $1.42\ \text{eV}$); resistivity $\rho$ **decreases exponentially** with rising $T$! (At $T = 0\ \text{K}$, a pure semiconductor behaves as a perfect insulator!)
   - **Insulators:** $E_g > 3\ \text{eV}$ (e.g., diamond $\sim 5.4\ \text{eV}$).

2. **Intrinsic Semiconductors (Pure Si or Ge):**
   - Every thermally broken bond generates one free **electron** and one **hole** in pairs:
     $$n_e = n_h = n_i$$
   - **Mass-Action Law (holds for BOTH intrinsic AND extrinsic semiconductors at thermal equilibrium!):**
     $$n_e \cdot n_h = n_i^2$$
   - Total current: $I = I_e + I_h = e A (n_e v_e + n_h v_h)$. Note electrons have higher mobility than holes ($\mu_e > \mu_h$).

3. **Extrinsic Semiconductors (Controlled Doping):**
   - **$n$-type Semiconductor:** Dope Si/Ge (Group 14) with **pentavalent** donor impurities (Group 15: **P, As, Sb**).
     - Each donor atom contributes $1$ free electron ($n_e \approx N_d \gg n_h$).
     - **Majority carriers:** electrons; **minority carriers:** holes (generated thermally, NOT by donors!).
     - **Fermi level** shifts **upward**, closer to the conduction band.
   - **$p$-type Semiconductor:** Dope Si/Ge with **trivalent** acceptor impurities (Group 13: **B, Al, Ga, In**).
     - Each acceptor creates $1$ hole ($n_h \approx N_a \gg n_e$).
     - **Majority carriers:** holes; **minority carriers:** electrons.
     - **Fermi level** shifts **downward**, closer to the valence band.
   - **CRITICAL RULE — Overall Electrical Neutrality:** Both $n$-type and $p$-type crystals remain **100% electrically neutral**! Extra free electrons are balanced strictly by fixed positive donor ions ($+$); extra holes are balanced by fixed negative acceptor ions ($-$).

4. **Threshold Wavelength for Optical Carrier Generation:**
   - A photon can excite an electron across band gap $E_g$ (or acceptor level) only if $E_{\text{ph}} \ge E_g$:
     $$\lambda_{\max} = \frac{hc}{E_g} \approx \frac{1240\ \text{eV}\cdot\text{nm}}{E_g(\text{eV})}$$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr191" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#B8860B"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Energy Band Diagrams: Conductor vs Semiconductor vs Insulator</text>
  <!-- Conductor -->
  <rect x="45" y="65" width="150" height="58" rx="4" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.6"/>
  <rect x="45" y="108" width="150" height="58" rx="4" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="120" y="88" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Conduction Band</text>
  <text x="120" y="119" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#DC2626">Overlap (Eg = 0)</text>
  <text x="120" y="148" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Valence Band</text>
  <text x="120" y="190" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">Conductor (Metal)</text>
  <text x="120" y="209" text-anchor="middle" font-size="9.5" fill="#64748B">ρ increases with T</text>
  <!-- Semiconductor -->
  <rect x="245" y="55" width="150" height="44" rx="4" fill="#2563EB" fill-opacity="0.20" stroke="#2563EB" stroke-width="1.6"/>
  <text x="320" y="81" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Conduction Band</text>
  <line x1="320" y1="101" x2="320" y2="128" stroke="#B8860B" stroke-width="1.8" marker-end="url(#arr191)"/>
  <text x="332" y="119" font-size="10" font-weight="bold" fill="#B8860B">Eg ≈ 1.1 eV (Si)</text>
  <rect x="245" y="130" width="150" height="44" rx="4" fill="#0F9D58" fill-opacity="0.20" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="320" y="156" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Valence Band</text>
  <text x="320" y="190" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">Semiconductor</text>
  <text x="320" y="209" text-anchor="middle" font-size="9.5" fill="#64748B">ρ decreases with T</text>
  <!-- Insulator -->
  <rect x="445" y="46" width="150" height="36" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.6"/>
  <text x="520" y="68" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Conduction Band</text>
  <line x1="520" y1="84" x2="520" y2="136" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="520" y="115" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">Eg &gt; 3 eV (Large)</text>
  <rect x="445" y="138" width="150" height="36" rx="4" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="520" y="160" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Valence Band</text>
  <text x="520" y="190" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">Insulator</text>
  <text x="520" y="209" text-anchor="middle" font-size="9.5" fill="#64748B">Negligible carriers</text>
  <text x="320" y="232" text-anchor="middle" font-size="10" fill="#64748B">Mass-Action Law: ne · nh = ni²   |   Both n-type and p-type semiconductors are electrically NEUTRAL</text>
</svg>

#### Formulas, Symbols & Conditions

- **Mass-action law:** $n_e n_h = n_i^2$.
- **Intrinsic silicon / germanium gaps:** $E_g(\text{Si}) \approx 1.1\ \text{eV}$, $E_g(\text{Ge}) \approx 0.7\ \text{eV}$.
- **Minimum photon energy / max wavelength:** $\lambda_{\max} = \frac{hc}{E_g} = \frac{1240\ \text{eV}\cdot\text{nm}}{E_g(\text{eV})}$.
- **Conductivity:** $\sigma = e(n_e \mu_e + n_h \mu_h) = 1/\rho$.

#### Common Mistakes & Traps

- **Trap 1: Thinking an $n$-type semiconductor carries a net negative charge.** It is **strictly neutral**! Every added electron comes from a neutral donor atom that becomes a fixed positive ion.
- **Trap 2: Forgetting $n_e n_h = n_i^2$ still holds when doped!** Increasing $n_h$ by $10^6\times$ forces $n_e$ to drop by $10^6\times$ via recombination.
- **Trap 3: Mixing up Group 13 ($p$-type) and Group 15 ($n$-type).** Remember **P**entavalent (5) $\to$ **n**egative majority ($n$-type); **T**rivalent (3) $\to$ **p**ositive majority holes ($p$-type).

#### JEE Main Speed Shortcuts

- **Quick dopant memory:** **B-Al-Ga-In** (3 valence electrons $\to$ **p**-type acceptors); **P-As-Sb** (5 valence electrons $\to$ **n**-type donors).
- **Mass-action powers of 10:** Compute $n_i^2$ first, then divide cleanly by the majority density (e.g., $(1.5\times 10^{16})^2 / (4.5\times 10^{22}) = 2.25/4.5 \times 10^{10} = 5\times 10^9\ \text{m}^{-3}$ in 4 seconds!).

### Solved Examples (Topic 19.1)

#### Example 1
Pure silicon at $300\ \text{K}$ has intrinsic carrier concentration $n_i = 1.5 \times 10^{16}\ \text{m}^{-3}$. It is doped with phosphorus donors at $N_d = 5 \times 10^{22}\ \text{m}^{-3}$. Find the electron and hole densities.

**Solution:**
1. Electron density (majority): $n_e \approx N_d = 5 \times 10^{22}\ \text{m}^{-3}$.
2. Hole density (minority): $n_h = \frac{n_i^2}{n_e} = \frac{(1.5 \times 10^{16})^2}{5 \times 10^{22}} = \frac{2.25 \times 10^{32}}{5 \times 10^{22}} = 4.5 \times 10^9\ \text{m}^{-3}$.

#### Example 2
Calculate the conductivity of pure germanium at $300\ \text{K}$ if $n_i = 2.4 \times 10^{19}\ \text{m}^{-3}$, $\mu_e = 0.39\ \text{m}^2/(\text{V}\cdot\text{s})$, and $\mu_h = 0.19\ \text{m}^2/(\text{V}\cdot\text{s})$.

**Solution:**
1. $\sigma = e n_i (\mu_e + \mu_h) = (1.6 \times 10^{-19})(2.4 \times 10^{19})(0.39 + 0.19)$.
2. $\sigma = 3.84 \times 0.58 \approx 2.23\ \text{S/m}$.

#### Example 3
What is the longest wavelength of light capable of breaking covalent bonds in pure silicon ($E_g = 1.1\ \text{eV}$)? ($hc = 1240\ \text{eV}\cdot\text{nm}$)

**Solution:**
1. $\lambda_{\max} = \frac{1240}{1.1} \approx 1127\ \text{nm}$ (near infrared!).

#### Example 4
Explain what happens to the resistance of a pure silicon rod and a pure copper rod when both are cooled from $300\ \text{K}$ to $77\ \text{K}$.

**Solution:**
1. Copper (metal): lattice vibrations shrink, so resistance **decreases**.
2. Silicon (semiconductor): fewer electrons can jump the band gap $E_g$, so carrier density drops sharply and resistance **increases exponentially**.

#### Example 5
Determine whether doping pure silicon with Indium ($\text{In}$, Group 13) produces $n$-type or $p$-type material, and describe how its Fermi level moves.

**Solution:**
1. Indium is trivalent ($3$ valence electrons), creating missing bonds (holes) $\implies$ **$p$-type semiconductor**.
2. Its Fermi level shifts **downward**, closer to the top of the valence band.

### Try These (Topic 19.1)

1. **[Conceptual]** At absolute zero ($T = 0\ \text{K}$), a pure (intrinsic) semiconductor behaves as:
a) A superconductor
b) A good conductor
c) A perfect insulator
d) An $n$-type semiconductor

2. **[Conceptual]** Which element is added to pure silicon to form a **$p$-type** semiconductor?
a) Phosphorus
b) Arsenic
c) Antimony
d) Boron

3. **[Conceptual]** In an $n$-type silicon crystal, the net electric charge on the crystal as a whole is:
a) Negative
b) Positive
c) Zero (electrically neutral)
d) Dependent on doping concentration

4. **[Conceptual]** For a pure silicon crystal ($E_g \approx 1.1\ \text{eV}$), the ratio $n_e / n_h$ equals:
a) $0$
b) $1$
c) $1.1$
d) $\infty$

5. **[Conceptual]** As the temperature of a pure semiconductor increases, its electrical resistivity $\rho$:
a) Increases linearly
b) Decreases exponentially
c) Remains constant
d) Drops immediately to zero

6. **[Conceptual]** The approximate energy band gap of pure germanium at room temperature is:
a) $0\ \text{eV}$
b) $0.7\ \text{eV}$
c) $1.1\ \text{eV}$
d) $5.4\ \text{eV}$

7. **[Conceptual]** Which charge carriers are **minority** carriers in a $p$-type semiconductor?
a) Holes
b) Electrons
c) Acceptor ions
d) Donor ions

8. **[Conceptual]** In a pure semiconductor, comparing drift mobilities of electrons ($\mu_e$) and holes ($\mu_h$):
a) $\mu_e > \mu_h$
b) $\mu_e < \mu_h$
c) $\mu_e = \mu_h$
d) $\mu_h = 0$

9. **[Conceptual]** If intrinsic density is $n_i = 10^{16}\ \text{m}^{-3}$ and doping raises electron density to $10^{22}\ \text{m}^{-3}$, the hole density becomes:
a) $10^{10}\ \text{m}^{-3}$
b) $10^{16}\ \text{m}^{-3}$
c) $10^{22}\ \text{m}^{-3}$
d) $10^{6}\ \text{m}^{-3}$

10. **[Conceptual]** Carbon (diamond), Silicon, and Germanium all share $4$ valence electrons. Which has the **largest** energy band gap?
a) Germanium
b) Silicon
c) Diamond (Carbon)
d) All three are equal

11. **[JEE Main 2025 Apr]** Consider an $n$-type semiconductor in which $n_e$ and $n_h$ are the number densities of electrons and holes respectively:
    (A) Holes are minority carriers
    (B) The dopant is a pentavalent atom
    (C) $n_e n_h \neq n_i^2$
    (D) $n_e n_h \ge n_i^2$
    (E) The holes are not generated due to the donors
    Choose the correct answer:
a) (A), (C), (D) only
b) (A), (C), (E) only
c) (A), (B), (E) only
d) (A), (B), (C) only

12. **[JEE Main 2024 Apr — 06 Apr Shift 2]** The energy required to excite a hole from an acceptor level is given as $6\ \text{eV}$. The maximum wavelength of light that can cause this transition is: (Given $hc = 1242\ \text{eV}\cdot\text{nm}$)
a) $414\ \text{nm}$
b) $103.5\ \text{nm}$
c) $207\ \text{nm}$
d) $407\ \text{nm}$

13. **[JEE Main 2021 Aug — 26 Aug Shift 1]** Statement-I: By doping a silicon semiconductor with pentavalent material, the electron density increases.
    Statement-II: The $n$-type semiconductor has a net negative charge.
    Choose the most appropriate answer:
a) Statement-I is true but Statement-II is false
b) Statement-I is false but Statement-II is true
c) Both Statement-I and Statement-II are true
d) Both Statement-I and Statement-II are false

14. **[JEE Main 2021 Jul — 25 Jul Shift 2]** In a semiconductor, the number density of intrinsic charge carriers at $27^\circ\text{C}$ is $1.5 \times 10^{16}\ \text{m}^{-3}$. If the semiconductor is doped with an impurity atom, the hole density increases to $4.5 \times 10^{22}\ \text{m}^{-3}$. The electron density in the doped semiconductor is ____ $\times 10^9\ \text{m}^{-3}$.
a) $1.5$
b) $3.0$
c) $5.0$
d) $9.0$

15. **[JEE Main 2021 Feb — 25 Feb Shift 2]** For extrinsic semiconductors, when the doping level is increased:
a) Fermi-level of $p$ and $n$-type semiconductors will not be affected.
b) Fermi-level of $p$-type semiconductor goes downward and Fermi-level of $n$-type semiconductor goes upward.
c) Fermi-level of both goes upward for $T > T_F$.
d) Fermi-level of $p$-type goes upward and Fermi-level of $n$-type goes downward.

### Answer Key (Topic 19.1)

1. c
2. d
3. c
4. b
5. b
6. b
7. b
8. a
9. a
10. c
11. c
12. c
13. a
14. c
15. b

### Step-by-Step Solutions (Topic 19.1)

1. **c:** At $0\ \text{K}$, zero thermal energy exists to lift valence electrons into the conduction band.
2. **d:** Boron is trivalent (Group 13) and introduces holes ($p$-type).
3. **c:** Added electrons balance fixed positive donor nuclei, preserving overall neutrality.
4. **b:** Intrinsic semiconductors generate electrons and holes strictly in equal pairs ($n_e = n_h$).
5. **b:** Thermal carrier density rises sharply with $T$, slashing resistivity exponentially.
6. **b:** Germanium has band gap $E_g \approx 0.7\ \text{eV}$ (Si is $1.1\ \text{eV}$).
7. **b:** Holes dominate in $p$-type material, making electrons the minority carriers.
8. **a:** Free conduction electrons move more easily than valence-band hole vacancies ($\mu_e > \mu_h$).
9. **a:** $n_h = n_i^2 / n_e = (10^{16})^2 / 10^{22} = 10^{10}\ \text{m}^{-3}$.
10. **c:** Diamond has $E_g \approx 5.4\ \text{eV}$ (insulator), vs Si ($1.1\ \text{eV}$) and Ge ($0.7\ \text{eV}$).
11. **c:** In $n$-type, holes are minority carriers (A), pentavalent dopants donate electrons (B), and holes arise from thermal pair breaking rather than donors (E). Mass-action law $n_e n_h = n_i^2$ holds, making C false.
12. **c:** $\lambda_{\max} = \frac{1242}{6} = 207\ \text{nm}$.
13. **a:** Pentavalent doping increases free electron density (I true), yet the overall crystal remains electrically neutral (II false).
14. **c:** $n_e = \frac{n_i^2}{n_h} = \frac{(1.5\times 10^{16})^2}{4.5\times 10^{22}} = \frac{2.25\times 10^{32}}{4.5\times 10^{22}} = 5.0 \times 10^9\ \text{m}^{-3}$.
15. **b:** Higher donor doping pulls the $n$-type Fermi level upward toward the conduction band; higher acceptor doping pulls the $p$-type Fermi level downward toward the valence band.

---

## Topic 19.2: $p$-$n$ Junction Diode, Depletion Layer, Biasing & $I$-$V$ Characteristics

### Full Detailed Explanation

#### Everyday Intuition

A $p$-$n$ junction diode is electricity's **one-way check valve**! Join a $p$-type block (rich in holes) smoothly to an $n$-type block (rich in electrons). Instantly, a few electrons drift across to fill nearby holes, leaving behind a tiny empty no-man's-land called the **depletion layer** with a built-in electric field ("barrier potential" $V_B \approx 0.7\ \text{V}$ for Si, $0.3\ \text{V}$ for Ge).

- Push current in the **forward direction** ($p$ higher than $n$): you shrink the barrier wall and flood current flows effortlessly!
- Push current in the **reverse direction** ($n$ higher than $p$): you build the wall **taller** and block current almost completely (just a tiny microampere leakage)!

#### Step-by-Step Concept Mechanism

1. **Equilibrium $p$-$n$ Junction (Zero Bias):**
   - **Diffusion current:** Driven by concentration gradient—majority holes diffuse from $p \to n$, majority electrons from $n \to p$ (**conventional diffusion current flows $p \to n$**!).
   - **Depletion region:** Contains immobile **positive donor ions** on the $n$-side and **negative acceptor ions** on the $p$-side (zero mobile charge carriers inside!).
   - Built-in electric field points **$n \to p$**, driving a small **drift current** from **$n \to p$**.
   - At zero bias equilibrium: $I_{\text{diffusion}} = I_{\text{drift}}$ (net current $= 0$).

2. **Forward Bias ($V_p > V_n$):**
   - Applied voltage opposes the built-in barrier: barrier shrinks to $(V_B - V)$ and **depletion width decreases**.
   - **Diffusion current skyrockets** ($I_{\text{diff}} \gg I_{\text{drift}}$), conducting milliampere currents once $V$ exceeds the **knee / cut-in voltage** ($0.7\ \text{V}$ for Si, $0.3\ \text{V}$ for Ge).
   - **Ideal diode approximation:** Acts as a **closed switch (zero resistance)** when $V_p > V_n$ (or battery of $0.7\ \text{V}$ for practical Si diode!).

3. **Reverse Bias ($V_p < V_n$):**
   - Applied voltage aids the barrier: barrier rises to $(V_B + V)$ and **depletion width increases**.
   - Majority carriers are blocked; only a tiny temperature-sensitive **reverse saturation current** ($\mu\text{A}$ in Si, driven by minority carriers) flows until **breakdown voltage** is reached.
   - **Ideal diode approximation:** Acts as an **open switch (infinite resistance, $I = 0$)**!

4. **Dynamic (AC) Resistance of a Forward-Biased Diode:**
   $$r_d = \frac{\Delta V}{\Delta I}$$
   Measured along the forward-bias $I$-$V$ curve (typically a few tens of ohms!).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr192" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">p-n Junction Depletion Layer (Left) &amp; Diode I-V Characteristic (Right)</text>
  <!-- Left: p-n junction block -->
  <rect x="42" y="75" width="88" height="90" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.8"/>
  <rect x="130" y="75" width="54" height="90" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.6" stroke-dasharray="4,2"/>
  <rect x="184" y="75" width="88" height="90" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.8"/>
  <text x="86" y="106" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">p-side</text>
  <text x="86" y="128" text-anchor="middle" font-size="9.5" fill="currentColor">Holes (+)</text>
  <text x="157" y="106" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#B8860B">− | +</text>
  <text x="157" y="126" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#B8860B">− | +</text>
  <text x="157" y="146" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#B8860B">Depletion</text>
  <text x="228" y="106" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">n-side</text>
  <text x="228" y="128" text-anchor="middle" font-size="9.5" fill="currentColor">e⁻ (−)</text>
  <text x="157" y="188" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Idiff: p→n | E-field: n→p</text>
  <text x="157" y="208" text-anchor="middle" font-size="9.5" fill="#64748B">Knee: 0.7 V (Si), 0.3 V (Ge)</text>
  <!-- Divider -->
  <line x1="305" y1="45" x2="305" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: I-V Curve -->
  <line x1="330" y1="152" x2="602" y2="152" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr192)"/>
  <line x1="468" y1="215" x2="468" y2="45" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr192)"/>
  <text x="588" y="144" font-size="10" font-weight="bold" fill="currentColor">+V (F.B.)</text>
  <text x="336" y="144" font-size="10" font-weight="bold" fill="currentColor">-V (R.B.)</text>
  <text x="478" y="54" font-size="10" font-weight="bold" fill="#0F9D58">I (mA)</text>
  <text x="478" y="210" font-size="10" font-weight="bold" fill="#DC2626">-I (μA)</text>
  <!-- Forward curve -->
  <path d="M 468 152 L 508 150 Q 528 148, 538 118 L 552 54" fill="none" stroke="#0F9D58" stroke-width="2.6"/>
  <text x="520" y="167" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0F9D58">0.7 V</text>
  <!-- Reverse curve with breakdown -->
  <path d="M 468 152 L 375 156 L 368 205" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <text x="368" y="170" text-anchor="end" font-size="9.5" font-weight="bold" fill="#DC2626">-Vbr</text>
  <text x="468" y="232" text-anchor="middle" font-size="9.5" fill="#64748B">Forward: low r_d = ΔV/ΔI  |  Reverse: open circuit until breakdown</text>
</svg>

#### Formulas, Symbols & Conditions

- **Forward bias rule:** $V_p > V_n$ (current flows $p \to n$; check **relative** potentials, e.g., $-2\ \text{V}$ on $p$ vs $-5\ \text{V}$ on $n$ IS forward biased!).
- **Practical Si diode circuit current:** $I = \frac{V_{\text{supply}} - 0.7\ \text{V}}{R}$.
- **Dynamic resistance:** $r_d = \frac{\Delta V}{\Delta I}$.

#### Common Mistakes & Traps

- **Trap 1: Thinking $-2\ \text{V}$ on $p$ means reverse bias!** Compare $V_p - V_n$: if $V_p = -2\ \text{V}$ and $V_n = -5\ \text{V}$, then $V_p - V_n = +3\ \text{V} > 0$, so the diode IS **forward biased**!
- **Trap 2: Reversing the direction of diffusion current.** Holes carry $+$ charge from $p \to n$, and electrons carry $-$ charge from $n \to p$ — both produce conventional diffusion current from **$p \to n$**!
- **Trap 3: Forgetting to drop a reverse-biased branch completely** when calculating equivalent circuit resistance.

#### JEE Main Speed Shortcuts

- **Circuit solver habit:** First label every diode as **F** ($V_p > V_n$, short or $0.7\ \text{V}$ drop + $r_f$) or **R** ($V_p < V_n$, erase that wire!). Then apply simple Ohm's law!

### Solved Examples (Topic 19.2)

#### Example 1
A silicon diode (threshold $0.7\ \text{V}$) is connected in series with a $100\ \Omega$ resistor and a $5.7\ \text{V}$ DC battery in forward bias. Find the current through the resistor.

**Solution:**
1. $I = \frac{V - V_{\text{knee}}}{R} = \frac{5.7 - 0.7}{100} = \frac{5.0}{100} = 0.05\ \text{A} = 50\ \text{mA}$.

#### Example 2
Across a forward-biased diode, raising voltage from $0.65\ \text{V}$ to $0.75\ \text{V}$ raises current from $1\ \text{mA}$ to $5\ \text{mA}$. Calculate the dynamic resistance $r_d$.

**Solution:**
1. $r_d = \frac{\Delta V}{\Delta I} = \frac{0.75 - 0.65}{(5 - 1)\times 10^{-3}} = \frac{0.10}{4\times 10^{-3}} = 25\ \Omega$.

#### Example 3
A diode connects $p$-side to $-3\ \text{V}$ and $n$-side to $-1\ \text{V}$. Is it forward biased or reverse biased?

**Solution:**
1. $V_p - V_n = (-3) - (-1) = -2\ \text{V} < 0 \implies$ **reverse biased** (blocks current).

#### Example 4
Two parallel branches sit across a $6\ \text{V}$ battery: Branch 1 holds a forward-biased diode ($r_f = 50\ \Omega$) in series with $100\ \Omega$; Branch 2 holds a reverse-biased diode in series with $50\ \Omega$. Find the total battery current.

**Solution:**
1. Branch 2 is reverse biased $\implies$ open circuit ($I_2 = 0$).
2. Branch 1 total resistance $= 50 + 100 = 150\ \Omega \implies I_1 = \frac{6}{150} = 0.04\ \text{A} = 40\ \text{mA}$.

#### Example 5
Explain why the depletion layer becomes **wider** under reverse bias.

**Solution:**
1. Negative terminal on $p$-side pulls mobile holes away from the junction; positive terminal on $n$-side pulls mobile electrons away. This uncovers extra fixed donor/acceptor ions, widening the carrier-free depletion zone!

### Try These (Topic 19.2)

1. **[Conceptual]** When a $p$-$n$ junction diode is **forward biased**, the width of its depletion layer:
a) Increases
b) Decreases
c) Remains unchanged
d) Doubles

2. **[Conceptual]** The approximate cut-in (knee) voltage for a standard **silicon** $p$-$n$ junction diode is:
a) $0.1\ \text{V}$
b) $0.3\ \text{V}$
c) $0.7\ \text{V}$
d) $2.5\ \text{V}$

3. **[Conceptual]** Which of the following terminal potentials forward-biases a $p$-$n$ junction diode?
a) $V_p = -5\ \text{V},\ V_n = -2\ \text{V}$
b) $V_p = 0\ \text{V},\ V_n = +3\ \text{V}$
c) $V_p = -2\ \text{V},\ V_n = -5\ \text{V}$
d) $V_p = +2\ \text{V},\ V_n = +4\ \text{V}$

4. **[Conceptual]** In an unbiased $p$-$n$ junction at equilibrium, the built-in electric field inside the depletion region points:
a) From $p$-side to $n$-side
b) From $n$-side to $p$-side
c) Perpendicular to the junction
d) Zero everywhere

5. **[Conceptual]** Under reverse bias (below breakdown), the tiny leakage current flowing through a diode is caused by:
a) Majority carriers
b) Minority carriers
c) Donor ions moving
d) Acceptor ions moving

6. **[Conceptual]** An ideal $p$-$n$ diode in **reverse bias** behaves equivalent to:
a) A zero-resistance short circuit
b) A $0.7\ \text{V}$ battery
c) An open switch (infinite resistance)
d) A capacitor of $1\ \text{F}$

7. **[Conceptual]** If voltage across a forward-biased diode rises from $0.7\ \text{V}$ to $0.8\ \text{V}$ and current rises from $10\ \text{mA}$ to $20\ \text{mA}$, its dynamic resistance is:
a) $1\ \Omega$
b) $5\ \Omega$
c) $10\ \Omega$
d) $100\ \Omega$

8. **[Conceptual]** Conventional **diffusion current** inside a $p$-$n$ junction flows:
a) From $p$-side to $n$-side
b) From $n$-side to $p$-side
c) Parallel to the junction plane
d) Only under reverse bias

9. **[Conceptual]** Two identical ideal diodes are connected in series with opposite polarities (back-to-back) across a $10\ \text{V}$ DC battery and $100\ \Omega$ resistor. The current is:
a) $0.1\ \text{A}$
b) $0.2\ \text{A}$
c) Zero
d) $0.05\ \text{A}$

10. **[Conceptual]** Which carriers occupy the depletion region of an unbiased $p$-$n$ junction?
a) Only free electrons
b) Only mobile holes
c) Both electrons and holes abundantly
d) Immobile ionized donor and acceptor atoms (almost no free carriers)

11. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Assuming in forward-bias condition there is a voltage drop of $0.7\ \text{V}$ across a silicon diode, two identical forward-biased diodes $D_1$ and $D_2$ sit in parallel feeding a common $300\ \Omega$ resistor from a $12\ \text{V}$ supply. The current through diode $D_1$ is:
a) $17.6\ \text{mA}$
b) $18.8\ \text{mA}$
c) $11.7\ \text{mA}$
d) $20.15\ \text{mA}$

12. **[JEE Main 2025 Apr]** Two ideal diodes sit at a junction connected to a $5\ \text{V}$ source through a series resistor: $D_1$ is reverse biased and $D_2$ is forward biased to ground ($0\ \text{V}$). The output voltage at the node between the resistor and $D_2$ is:
a) $10\ \text{V}$
b) $0\ \text{V}$
c) $+5\ \text{V}$
d) $-5\ \text{V}$

13. **[JEE Main 2023 Apr — 06 Apr Shift 2]** Assertion A: Diffusion current in a $p$-$n$ junction is greater than drift current in magnitude if the junction is forward biased.
    Reason R: Diffusion current in a $p$-$n$ junction is from the $n$-side to the $p$-side if the junction is forward biased.
    Choose the most appropriate answer:
a) Both A and R are correct but R is NOT the correct explanation of A
b) A is correct but R is not correct
c) A is not correct but R is correct
d) Both A and R are correct and R is the correct explanation of A

14. **[JEE Main 2021 Feb — 25 Feb Shift 1]** A $5\ \text{V}$ battery is connected across a silicon diode $D_1$ (forward drop $0.7\ \text{V}$) in series with a $10\ \Omega$ resistor, while a second parallel diode $D_2$ is reverse biased. The current supplied by the battery is approximately:
a) $0.86\ \text{A}$
b) $0.5\ \text{A}$
c) $0.43\ \text{A}$
d) $1.5\ \text{A}$

15. **[JEE Main 2021 Feb — 26 Feb Shift 1]** A circuit has two parallel branches across a $6\ \text{V}$ battery: Branch 1 contains diode $D_1$ (forward resistance $50\ \Omega$) in series with $120\ \Omega$ and $130\ \Omega$ resistors; Branch 2 contains reverse-biased diode $D_2$ (infinite reverse resistance) in series with a resistor. The current through the $120\ \Omega$ resistance is:
a) $10\ \text{mA}$
b) $20\ \text{mA}$
c) $30\ \text{mA}$
d) $40\ \text{mA}$

### Answer Key (Topic 19.2)

1. b
2. c
3. c
4. b
5. b
6. c
7. c
8. a
9. c
10. d
11. b
12. b
13. b
14. c
15. b

### Step-by-Step Solutions (Topic 19.2)

1. **b:** Forward bias opposes the barrier potential, narrowing the depletion zone.
2. **c:** Cut-in knee voltage is $\sim 0.7\ \text{V}$ for Si and $\sim 0.3\ \text{V}$ for Ge.
3. **c:** $V_p - V_n = (-2) - (-5) = +3\ \text{V} > 0$, forward biasing the junction.
4. **b:** Exposed positive donors on $n$-side and negative acceptors on $p$-side direct $\vec E$ from $n \to p$.
5. **b:** Thermal minority carriers are swept across the junction, creating tiny leakage current.
6. **c:** An ideal reverse-biased diode blocks all current (infinite resistance).
7. **c:** $r_d = \frac{0.8 - 0.7}{(20 - 10)\times 10^{-3}} = \frac{0.1}{0.01} = 10\ \Omega$.
8. **a:** Majority holes diffuse $p \to n$ (and electrons $n \to p$), giving net conventional diffusion current $p \to n$.
9. **c:** In any polarity, one of the two opposing diodes is reverse biased and blocks current completely.
10. **d:** Diffusion empties free carriers, leaving immobile fixed ions that create the barrier field.
11. **b:** Total current $I = \frac{12 - 0.7}{300} = \frac{11.3}{300} = 37.67\ \text{mA}$. Splitting equally between identical parallel diodes $D_1, D_2$: $I_1 = I/2 = 18.8\ \text{mA}$.
12. **b:** $D_1$ acts open while ideal $D_2$ shorts the output node straight to ground ($0\ \text{V}$); full $5\ \text{V}$ drops across the series resistor.
13. **b:** In forward bias, diffusion overwhelms drift (A correct). Conventional diffusion current flows from **$p$-side to $n$-side**, not $n \to p$ (R incorrect).
14. **c:** Only $D_1$ conducts: $I = \frac{5 - 0.7}{10} = 0.43\ \text{A}$.
15. **b:** Branch 2 is open ($D_2$ reverse biased). Branch 1 total resistance $= 50 + 120 + 130 = 300\ \Omega$. Current $= \frac{6}{300} = 0.02\ \text{A} = 20\ \text{mA}$.

---

## Topic 19.3: Half-Wave & Full-Wave Rectifiers, Filters & Special Diodes (LED, Photodiode, Solar Cell)

### Full Detailed Explanation

#### Everyday Intuition

Wall sockets deliver **alternating current (AC)** that flips back and forth $50$ times every second—useless for charging a phone battery, which needs steady one-way **DC**! Inside every charger sits a team of $p$-$n$ diodes acting as **rectifiers** (chopping or flipping the negative half-waves into positive bumps), followed by a **capacitor/inductor filter** that irons out the bumps into flat DC!

And tweak the $p$-$n$ junction slightly to get three iconic optoelectronic devices: **LED** (electricity $\to$ light), **Photodiode** (light $\to$ current sensor), and **Solar Cell** (sunlight $\to$ free power with ZERO battery!).

#### Step-by-Step Concept Mechanism

1. **Half-Wave vs Full-Wave Rectifier:**
   - **Half-wave rectifier (1 diode):** Conducts only during positive half-cycles (blocks negative half-cycles). Output ripple frequency equals input frequency ($f_{\text{out}} = f_{\text{in}}$).
   - **Full-wave rectifier (2 diodes + centre-tapped transformer, or 4-diode bridge):** Both positive and negative half-cycles pass in the **same direction** through load $R_L$. Output ripple frequency **doubles** ($f_{\text{out}} = 2 f_{\text{in}}$!).
   - **Smoothing Filters:**
     - Connect a **capacitor $C$ in parallel** with load $R_L$ (shunts AC ripples to ground / holds voltage steady between peaks).
     - Connect an **inductor $L$ in series** with load $R_L$ (opposes sudden changes in current, smoothing ripple!).

2. **The Three Optoelectronic Special Diodes (Master Biasing & Quadrant!):**
   - **LED (Light Emitting Diode):**
     - Operated in **forward bias**.
     - Heavily doped direct-band-gap semiconductor (e.g., $\text{GaAs}, \text{GaAsP}$).
     - Recombination of injected electrons and holes emits photons of energy $h\nu \approx E_g$, wavelength $\lambda = \frac{hc}{E_g}$!
     - Emitted intensity rises with forward current *up to a safe maximum*, after which it saturates/overheats.
   - **Photodiode (Light Sensor):**
     - Operated in **reverse bias**! Why? Because fractional change in tiny reverse minority current ($\Delta I_r / I_r$) under light illumination is **vastly easier to detect** than a tiny change on top of a huge forward current!
     - Photons with $E_{\text{ph}} \ge E_g$ ($\lambda \le hc/E_g$) generate electron-hole pairs inside the depletion layer, increasing reverse current linearly with light intensity.
     - Works in the **3rd quadrant** of the $I$-$V$ plot.
   - **Solar Cell (Photovoltaic Generator):**
     - Operated with **NO external bias** (zero battery connected!).
     - Built with a **very large (wide) junction area** to capture maximum sunlight (unlike a tiny-aperture photodiode).
     - Works in the **4th quadrant** of the $I$-$V$ plot (delivers electric power: open-circuit voltage $V_{oc}$, short-circuit current $I_{sc}$).

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr193" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Rectifier Waveforms (Left) &amp; Special Diode Operating Quadrants (Right)</text>
  <!-- Left: Full-wave rectified + C filter -->
  <line x1="45" y1="158" x2="295" y2="158" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr193)"/>
  <line x1="55" y1="175" x2="55" y2="52" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr193)"/>
  <text x="64" y="60" font-size="10" font-weight="bold" fill="currentColor">V_out</text>
  <!-- Full-wave bumps -->
  <path d="M 55 158 Q 82 55, 110 158 Q 138 55, 166 158 Q 194 55, 222 158 Q 250 55, 278 158" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Smoothed DC with parallel C -->
  <path d="M 55 158 L 82 106 L 110 120 L 138 106 L 166 120 L 194 106 L 222 120 L 250 106 L 278 120" fill="none" stroke="#0F9D58" stroke-width="2.6"/>
  <text x="170" y="182" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Full-wave: f_out = 2 f_in</text>
  <text x="170" y="200" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Green = With C (parallel) filter</text>
  <!-- Divider -->
  <line x1="315" y1="45" x2="315" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: I-V Quadrants summary -->
  <line x1="340" y1="128" x2="600" y2="128" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr193)"/>
  <line x1="470" y1="210" x2="470" y2="48" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr193)"/>
  <!-- Q1 LED -->
  <text x="536" y="88" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">LED (Q1)</text>
  <text x="536" y="106" text-anchor="middle" font-size="9" fill="currentColor">Forward Bias</text>
  <!-- Q3 Photodiode -->
  <text x="404" y="162" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Photodiode (Q3)</text>
  <text x="404" y="180" text-anchor="middle" font-size="9" fill="currentColor">Reverse Bias</text>
  <!-- Q4 Solar cell curve -->
  <path d="M 470 182 Q 528 182, 548 128" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <text x="546" y="168" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">Solar Cell (Q4)</text>
  <text x="546" y="184" text-anchor="middle" font-size="9" fill="currentColor">No External Bias</text>
  <text x="470" y="228" text-anchor="middle" font-size="9.5" fill="#64748B">LED wavelength: λ = hc / Eg ≈ 1240 / Eg(eV) nm</text>
</svg>

#### Formulas, Symbols & Conditions

- **Half-wave ripple frequency:** $f_{\text{out}} = f_{\text{in}}$; **Full-wave ripple frequency:** $f_{\text{out}} = 2 f_{\text{in}}$.
- **LED emitted wavelength / Photodiode cutoff:** $\lambda = \frac{hc}{E_g} \approx \frac{1240\ \text{eV}\cdot\text{nm}}{E_g(\text{eV})}$.
- **Biasing table:** LED = Forward; Photodiode = Reverse; Solar Cell = Unbiased (4th quadrant).

#### Common Mistakes & Traps

- **Trap 1: Saying photodiode is forward biased!** Photodiodes operate in **reverse bias** for high fractional sensitivity.
- **Trap 2: Saying solar cell has a tiny junction area.** Solar cells need a **large/wide** surface junction area to harvest maximum sunlight!
- **Trap 3: Confusing parallel vs series filter elements.** Capacitor $C$ goes **parallel** to $R_L$; inductor $L$ goes **in series** with $R_L$!

#### JEE Main Speed Shortcuts

- **Quick LED colour map:** $E_g \approx 1.8$–$2.0\ \text{eV} \implies 620$–$690\ \text{nm}$ (**Red**); $1.42\ \text{eV}$ ($\text{GaAs}$) $\implies 875\ \text{nm}$ (**Infrared** — TV remotes!); $> 2.5\ \text{eV} \implies$ Blue/UV!

### Solved Examples (Topic 19.3)

#### Example 1
A $50\ \text{Hz}$ AC mains supply feeds (a) a half-wave rectifier and (b) a full-wave rectifier. What is the fundamental ripple frequency of the output voltage in each case?

**Solution:**
- (a) Half-wave rectifier: $f_{\text{out}} = f_{\text{in}} = 50\ \text{Hz}$.
- (b) Full-wave rectifier: $f_{\text{out}} = 2 f_{\text{in}} = 100\ \text{Hz}$.

#### Example 2
An LED is made of a semiconductor with band gap $E_g = 2.0\ \text{eV}$. Calculate the wavelength of the emitted light and identify its colour. ($hc = 1240\ \text{eV}\cdot\text{nm}$)

**Solution:**
1. $\lambda = \frac{1240}{2.0} = 620\ \text{nm}$ (**Red-Orange** visible light).

#### Example 3
A photodiode has band gap $E_g = 2.5\ \text{eV}$. Can it detect green light of wavelength $550\ \text{nm}$?

**Solution:**
1. Photon energy: $E = \frac{1240}{550} \approx 2.25\ \text{eV}$.
2. Since $2.25 < 2.5\ \text{eV}$, photons lack enough energy to create electron-hole pairs — **No!**

#### Example 4
A half-wave rectifier drives a $1\ \text{k}\Omega$ load from a sinusoidal AC source of peak voltage $V_m = 20\ \text{V}$. Assuming an ideal diode, find the peak load current and the average DC output voltage ($V_{\text{dc}} = V_m/\pi$).

**Solution:**
1. Peak current: $I_m = \frac{20}{1000} = 20\ \text{mA}$.
2. Average DC voltage: $V_{\text{dc}} = \frac{20}{\pi} \approx 6.37\ \text{V}$.

#### Example 5
State why a solar cell draws zero external bias yet operates in the 4th quadrant of the $I$-$V$ curve.

**Solution:**
1. Sunlight directly generates electron-hole pairs; the built-in junction field separates them to opposite contacts, establishing voltage $V > 0$ while current $I < 0$ flows **out** of the device to supply power ($P = VI < 0$, i.e., power delivered to an external load in the 4th quadrant!).

### Try These (Topic 19.3)

1. **[Conceptual]** The fundamental frequency of the pulsating DC output of a full-wave rectifier fed by $60\ \text{Hz}$ AC is:
a) $30\ \text{Hz}$
b) $60\ \text{Hz}$
c) $120\ \text{Hz}$
d) $240\ \text{Hz}$

2. **[Conceptual]** In which biasing mode is a **photodiode** normally operated to detect optical signals?
a) Forward bias
b) Reverse bias
c) Zero external bias
d) Breakdown short circuit

3. **[Conceptual]** A **solar cell** is represented in which quadrant of the diode $I$-$V$ characteristic curve?
a) 1st quadrant
b) 2nd quadrant
c) 3rd quadrant
d) 4th quadrant

4. **[Conceptual]** Which semiconductor property is essential for fabricating a visible-light **LED**?
a) Indirect tiny band gap ($< 0.5\ \text{eV}$)
b) Band gap matching visible photon energy ($\sim 1.8$–$3.1\ \text{eV}$)
c) Pure intrinsic silicon
d) Zero depletion region

5. **[Conceptual]** To convert pulsating DC from a rectifier into smooth DC, a filter capacitor is connected:
a) In series with the load resistor
b) In parallel with the load resistor
c) Across the transformer primary
d) In series with the diode

6. **[Conceptual]** A photodiode has band gap $2.8\ \text{eV}$. What is the longest wavelength it can detect? ($hc = 1240\ \text{eV}\cdot\text{nm}$)
a) $310\ \text{nm}$
b) $443\ \text{nm}$
c) $620\ \text{nm}$
d) $880\ \text{nm}$

7. **[Conceptual]** How many $p$-$n$ junction diodes are needed in a centre-tapped full-wave rectifier?
a) $1$
b) $2$
c) $3$
d) $4$

8. **[Conceptual]** An LED works by:
a) Absorbing light to lower resistance
b) Spontaneous emission of photons when electrons and holes recombine under forward bias
c) Avalanche breakdown under reverse bias
d) Blocking AC ripples

9. **[Conceptual]** Why is a photodiode used in reverse bias rather than forward bias?
a) Reverse current is much larger
b) Fractional change in small reverse current due to illumination is much larger and easier to measure
c) Forward bias destroys photons
d) Forward current ignores electrons

10. **[Conceptual]** Which of the following devices requires **no external battery bias** during normal operation?
a) LED
b) Photodiode
c) Zener voltage regulator
d) Solar cell

11. **[JEE Main 2025 Jan]** Consider the following statements:
    A. The junction area of a solar cell is made very narrow compared to a photodiode.
    B. Solar cells are not connected with any external bias.
    C. LED is made of a lightly doped $p$-$n$ junction.
    D. Increase of forward current results in continuous unlimited increase of LED light intensity.
    E. LEDs have to be connected in forward bias for emission of light.
    Choose the correct answer:
a) B, E Only
b) B, D, E Only
c) A, C Only
d) A, C, E Only

12. **[JEE Main 2024 Apr — 09 Apr Shift 1]** A light-emitting diode (LED) is fabricated using $\text{GaAs}$ semiconducting material whose band gap is $1.42\ \text{eV}$. The wavelength of light emitted from the LED is:
a) $1400\ \text{nm}$
b) $650\ \text{nm}$
c) $875\ \text{nm}$
d) $1243\ \text{nm}$

13. **[JEE Main 2021 Aug — 31 Aug Shift 2]** Statement-I: To get a steady DC output from the pulsating voltage received from a full-wave rectifier, we can connect a capacitor across the output parallel to the load $R_L$.
    Statement-II: To get a steady DC output from the pulsating voltage received from a full-wave rectifier, we can connect an inductor in series with $R_L$.
    Choose the most appropriate answer:
a) Statement I is true but Statement II is false
b) Statement I is false but Statement II is true
c) Both Statement I and Statement II are false
d) Both Statement I and Statement II are true

14. **[JEE Main 2021 Jul — 22 Jul Shift 1]** Reverse-biased current of a particular $p$-$n$ junction increases when it is exposed to light of wavelength $\le 621\ \text{nm}$. The value of the band gap is nearly:
a) $2\ \text{eV}$
b) $4\ \text{eV}$
c) $1\ \text{eV}$
d) $0.5\ \text{eV}$

15. **[JEE Main 2021 Feb — 26 Feb Shift 1]** An LED is constructed from $\text{Ga-As-P}$ semiconducting material with energy gap $1.9\ \text{eV}$. The wavelength of light emitted and its colour are: ($h = 6.63 \times 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3 \times 10^8\ \text{m/s}$)
a) $654\ \text{nm}$ and red colour
b) $1046\ \text{nm}$ and blue colour
c) $1046\ \text{nm}$ and red colour
d) $654\ \text{nm}$ and orange colour

### Answer Key (Topic 19.3)

1. c
2. b
3. d
4. b
5. b
6. b
7. b
8. b
9. b
10. d
11. a
12. c
13. d
14. a
15. a

### Step-by-Step Solutions (Topic 19.3)

1. **c:** Full-wave rectification flips the negative half-cycles, doubling ripple frequency to $2 \times 60 = 120\ \text{Hz}$.
2. **b:** Photodiodes are reverse biased for clear detection of light-induced minority carrier changes.
3. **d:** Solar cells generate power ($V > 0, I < 0$), plotting in the 4th quadrant.
4. **b:** Visible photons ($400$–$700\ \text{nm}$) correspond to $1.8$–$3.1\ \text{eV}$ band gaps.
5. **b:** A parallel shunt capacitor charges at peaks and feeds $R_L$ during troughs.
6. **b:** $\lambda_{\max} = \frac{1240}{2.8} \approx 443\ \text{nm}$.
7. **b:** A centre-tapped full-wave rectifier uses exactly $2$ diodes (a bridge uses $4$).
8. **b:** Forward bias injects minority carriers across the junction; their recombination radiates photons of energy $\sim E_g$.
9. **b:** Adding $\Delta I$ to a tiny $\mu\text{A}$ dark current produces a huge measurable percentage change.
10. **d:** Solar cells produce their own emf purely from incident light with zero external battery.
11. **a:** Solar cells have **wide** area (A false), LEDs are **heavily** doped (C false), and LED light intensity saturates rather than growing indefinitely (D false). Only B and E are true!
12. **c:** $\lambda = \frac{1240}{1.42} \approx 873$–$875\ \text{nm}$ (infrared).
13. **d:** Both a parallel capacitor (shunts AC ripple) and a series inductor (blocks sudden current change) smooth pulsating DC.
14. **a:** $E_g = \frac{1242}{621} = 2.0\ \text{eV}$.
15. **a:** $\lambda = \frac{1242}{1.9} \approx 654\ \text{nm}$, which falls in the red visible band ($620$–$750\ \text{nm}$).

---
## Topic 19.4: Zener Diode, Breakdown Characteristics & Voltage Regulator Circuits

### Full Detailed Explanation

#### Everyday Intuition

Imagine a delicate laptop motherboard that expects **exactly $5\ \text{V}$**—yet your cheap power brick fluctuates wildly between $8\ \text{V}$ and $25\ \text{V}$! Connect a **Zener diode** backwards (**reverse biased**) in parallel with the laptop behind a protective series resistor $R_s$.

Once voltage hits the Zener breakdown rating ($V_Z = 5\ \text{V}$), the Zener opens smoothly like a smart pressure-relief valve: it **clamps the laptop strictly at $5.0\ \text{V}$**, soaking up all excess current while $R_s$ absorbs the entire extra voltage $(V_{\text{in}} - V_Z)$!

#### Step-by-Step Concept Mechanism

1. **Zener vs Ordinary Diode:**
   - **Zener diode:** **Heavily doped** $p$-$n$ junction designed specifically to operate safely in **reverse breakdown**! Heavy doping creates an ultra-**narrow depletion layer** and intense electric field ($\sim 10^6\ \text{V/cm}$), pulling valence electrons directly from covalent bonds (**Zener breakdown**).
   - Beyond $V_Z$, the voltage across the Zener stays **razor-constant at $V_Z$** over a wide range of reverse currents!

2. **Standard Zener Voltage Regulator Equations (Circuit Laws!):**
   - Supply $V_{\text{in}}$ feeds series resistor $R_s$, which branches into parallel Zener ($V_Z$) and load resistor ($R_L$).
   - **Step 1 — Check whether breakdown actually happens!** Disconnect the Zener mentally and compute open-circuit divider voltage:
     $$V_{\text{open}} = V_{\text{in}}\frac{R_L}{R_s + R_L}$$
     - If $V_{\text{open}} < V_Z$: Zener is **OFF** ($I_Z = 0$), and $V_L = V_{\text{open}}$.
     - If $V_{\text{open}} \ge V_Z$: Zener is **ON in breakdown**, clamping **$V_L = V_Z$** strictly!
   - **Step 2 — Apply Ohm's law & KCL (when ON):**
     - Current through series resistor: $I_s = \frac{V_{\text{in}} - V_Z}{R_s}$.
     - Current through load resistor: $I_L = \frac{V_Z}{R_L}$.
     - Current through Zener diode: $I_Z = I_s - I_L$.
   - **Power rating & safe protective resistance $R_s$:**
     - Maximum safe Zener current: $I_{Z,\max} = \frac{P_{Z,\max}}{V_Z}$.
     - Safe minimum protective resistor (worst case = max $V_{\text{in}}$ and zero load $I_L = 0$):
       $$R_{s,\min} = \frac{V_{\text{in},\max} - V_Z}{I_{Z,\max}}$$
     - Power dissipated in Zener: $P_Z = V_Z I_Z$.

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr194" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Zener Diode Voltage Regulator Circuit &amp; KCL Current Split</text>
  <!-- Input loop -->
  <line x1="70" y1="78" x2="180" y2="78" stroke="currentColor" stroke-width="2.2"/>
  <rect x="180" y="64" width="110" height="28" rx="4" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2"/>
  <text x="235" y="83" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Rs</text>
  <line x1="290" y1="78" x2="520" y2="78" stroke="currentColor" stroke-width="2.2"/>
  <!-- Current Is arrow -->
  <line x1="115" y1="62" x2="160" y2="62" stroke="#DC2626" stroke-width="2" marker-end="url(#arr194)"/>
  <text x="138" y="55" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">Is</text>
  <!-- Vin & GND terminals -->
  <circle cx="70" cy="78" r="5" fill="#DC2626"/>
  <text x="62" y="72" text-anchor="end" font-size="10.5" font-weight="bold" fill="#DC2626">+Vin</text>
  <line x1="70" y1="178" x2="520" y2="178" stroke="currentColor" stroke-width="2.2"/>
  <circle cx="70" cy="178" r="5" fill="#64748B"/>
  <text x="62" y="182" text-anchor="end" font-size="10.5" font-weight="bold" fill="#64748B">0 V</text>
  <!-- Zener branch (pointing UP = reverse bias) -->
  <line x1="385" y1="78" x2="385" y2="112" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="385" y1="144" x2="385" y2="178" stroke="#2563EB" stroke-width="2.2"/>
  <polygon points="365,144 405,144 385,114" fill="#2563EB" fill-opacity="0.25" stroke="#2563EB" stroke-width="2"/>
  <polyline points="360,118 366,112 404,112 410,106" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <text x="352" y="132" text-anchor="end" font-size="10.5" font-weight="bold" fill="#2563EB">VZ (Rev)</text>
  <text x="385" y="196" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">IZ = Is − IL</text>
  <!-- Load RL branch -->
  <line x1="520" y1="78" x2="520" y2="104" stroke="currentColor" stroke-width="2.2"/>
  <rect x="502" y="104" width="36" height="48" rx="4" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="2"/>
  <text x="520" y="132" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">RL</text>
  <line x1="520" y1="152" x2="520" y2="178" stroke="currentColor" stroke-width="2.2"/>
  <text x="550" y="132" font-size="10.5" font-weight="bold" fill="#0F9D58">Vout = VZ</text>
  <text x="520" y="196" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">IL = VZ / RL</text>
  <!-- Bottom equation bar -->
  <text x="320" y="226" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#64748B">Is = (Vin − VZ) / Rs   |   IZ,max = Pmax / VZ   |   Heavy doping =&gt; narrow depletion layer</text>
</svg>

#### Formulas, Symbols & Conditions

- **Series current:** $I_s = \frac{V_{\text{in}} - V_Z}{R_s}$.
- **Load current:** $I_L = \frac{V_Z}{R_L}$.
- **Zener current (KCL):** $I_Z = I_s - I_L$.
- **Max Zener current:** $I_{Z,\max} = \frac{P_{Z,\max}}{V_Z}$.
- **Protective series resistor (no load):** $R_s = \frac{V_{\text{in},\max} - V_Z}{I_{Z,\max}}$.

#### Common Mistakes & Traps

- **Trap 1: Connecting the Zener in forward bias.** A Zener regulator works **only in reverse bias** (cathode stripe to $+V_{\text{in}}$!).
- **Trap 2: Dividing $V_{\text{in}}$ by $R_s$ instead of $(V_{\text{in}} - V_Z)$!** Always subtract $V_Z$ across $R_s$.
- **Trap 3: Assuming Zener is ALWAYS in breakdown.** Always check $V_{\text{open}} = V_{\text{in}} \frac{R_L}{R_s + R_L} \ge V_Z$ first!

#### JEE Main Speed Shortcuts

- **Given $I_Z = k I_L$:** Immediately write $I_s = I_Z + I_L = (k + 1)I_L = \frac{V_{\text{in}} - V_Z}{R_s}$, solving $I_L$ and $R_L = V_Z / I_L$ in 5 seconds!

### Solved Examples (Topic 19.4)

#### Example 1
A $6\ \text{V}$ Zener diode regulates a $12\ \text{V}$ source through $R_s = 200\ \Omega$ feeding load $R_L = 400\ \Omega$. Find $I_s$, $I_L$, $I_Z$, and power dissipated in the Zener.

**Solution:**
1. Check breakdown: $V_{\text{open}} = 12 \times \frac{400}{600} = 8\ \text{V} > 6\ \text{V}$ (ON!).
2. $I_s = \frac{12 - 6}{200} = 30\ \text{mA}$; $I_L = \frac{6}{400} = 15\ \text{mA}$.
3. $I_Z = 30 - 15 = 15\ \text{mA}$. Power $P_Z = 6 \times 0.015 = 90\ \text{mW}$.

#### Example 2
A Zener diode rated $V_Z = 9\ \text{V}$, $P_{\max} = 0.45\ \text{W}$ operates from an unregulated supply up to $18\ \text{V}$. Find the minimum safe protective resistance $R_s$.

**Solution:**
1. $I_{Z,\max} = \frac{0.45}{9} = 0.05\ \text{A} = 50\ \text{mA}$.
2. $R_{s,\min} = \frac{18 - 9}{0.05} = 180\ \Omega$.

#### Example 3
In a Zener circuit ($V_{\text{in}} = 10\ \text{V}, R_s = 1\ \text{k}\Omega, R_L = 1\ \text{k}\Omega$), a Zener rated $V_Z = 8\ \text{V}$ is attached across $R_L$. Find the voltage across $R_L$ and the Zener current.

**Solution:**
1. Check breakdown: $V_{\text{open}} = 10 \times \frac{1}{1 + 1} = 5\ \text{V} < 8\ \text{V}$!
2. Zener stays **OFF** ($I_Z = 0$), and $V_L = 5\ \text{V}$!

#### Example 4
State how doping level and depletion layer width of a Zener diode compare to a standard rectifier diode.

**Solution:**
1. Zener diode is **heavily doped** with a **very narrow** depletion region so high internal electric field triggers clean Zener breakdown at a sharp chosen voltage.

#### Example 5
If $V_{\text{in}} = 22\ \text{V}, V_Z = 15\ \text{V}, R_s = 35\ \Omega$, and $R_L = 90\ \Omega$, compute the power dissipated in the Zener diode.

**Solution:**
1. $I_s = \frac{22 - 15}{35} = 0.2\ \text{A}$; $I_L = \frac{15}{90} = \frac{1}{6}\ \text{A}$.
2. $I_Z = \frac{1}{5} - \frac{1}{6} = \frac{1}{30}\ \text{A}$.
3. $P_Z = 15 \times \frac{1}{30} = 0.5\ \text{W}$.

### Try These (Topic 19.4)

1. **[Conceptual]** A Zener diode used as a voltage regulator is always connected in:
a) Forward bias in series with load
b) Reverse bias in parallel with load
c) Forward bias in parallel with load
d) Reverse bias in series with load

2. **[Conceptual]** Compared to a normal rectifier diode, a Zener diode is:
a) Lightly doped with a wide depletion layer
b) Heavily doped with a narrow depletion layer
c) Heavily doped with a wide depletion layer
d) Undoped intrinsic silicon

3. **[Conceptual]** If a Zener diode is rated $V_Z = 10\ \text{V}$ and $P_{\max} = 0.5\ \text{W}$, its maximum safe current $I_{Z,\max}$ is:
a) $5\ \text{mA}$
b) $20\ \text{mA}$
c) $50\ \text{mA}$
d) $500\ \text{mA}$

4. **[Conceptual]** In an active Zener regulator ($V_{\text{in}} > V_Z$), if the input voltage $V_{\text{in}}$ rises slightly while load $R_L$ stays fixed:
a) $I_L$ rises sharply and $I_Z$ stays constant
b) $V_L$ rises above $V_Z$
c) $I_L$ stays constant and the extra current passes through the Zener ($I_Z$ rises)
d) Zener turns off completely

5. **[Conceptual]** If $R_s = 100\ \Omega$, $V_{\text{in}} = 14\ \text{V}$, and $V_Z = 10\ \text{V}$, the series current $I_s$ is:
a) $40\ \text{mA}$
b) $100\ \text{mA}$
c) $140\ \text{mA}$
d) $240\ \text{mA}$

6. **[Conceptual]** If the load resistor $R_L$ is disconnected ($R_L \to \infty$, open circuit), the Zener current $I_Z$ becomes:
a) Zero
b) Equal to $I_s$ (maximum!)
c) Half of $I_s$
d) Negative

7. **[Conceptual]** When $V_{\text{open}} = V_{\text{in}}\frac{R_L}{R_s + R_L}$ is **less than** $V_Z$, the Zener current is:
a) $I_s$
b) $V_Z / R_L$
c) Zero
d) Infinite

8. **[Conceptual]** What is the primary role of the series resistor $R_s$ in a Zener voltage regulator?
a) To generate AC ripples
b) To drop excess voltage $(V_{\text{in}} - V_Z)$ and limit current safely
c) To double output voltage
d) To filter optical light

9. **[Conceptual]** A $5\ \text{V}$ Zener holds $I_Z = 20\ \text{mA}$. The power dissipated inside the Zener is:
a) $10\ \text{mW}$
b) $50\ \text{mW}$
c) $100\ \text{mW}$
d) $250\ \text{mW}$

10. **[Conceptual]** In a Zener regulator, $I_s = 50\ \text{mA}$ and $I_L = 30\ \text{mA}$. The Zener current $I_Z$ is:
a) $80\ \text{mA}$
b) $20\ \text{mA}$
c) $30\ \text{mA}$
d) $15\ \text{mA}$

11. **[JEE Main 2026 Jan — 24 Jan Shift 1]** A voltage regulating circuit consisting of a Zener diode having breakdown voltage $10\ \text{V}$ and maximum power dissipation $0.4\ \text{W}$ is operated at $15\ \text{V}$. The approximate value of protective resistance $R_s$ is:
a) $50\ \Omega$
b) $100\ \Omega$
c) $125\ \Omega$
d) $250\ \Omega$

12. **[JEE Main 2025 Apr]** A Zener diode with $5\ \text{V}$ Zener voltage regulates an unregulated DC input of $25\ \text{V}$. For a $400\ \Omega$ resistor connected in series, the Zener current is found to be $4$ times the load current. The load current ($I_L$) and load resistance ($R_L$) are:
a) $I_L = 20\ \text{mA};\ R_L = 250\ \Omega$
b) $I_L = 10\ \text{A};\ R_L = 0.5\ \Omega$
c) $I_L = 0.02\ \text{mA};\ R_L = 250\ \Omega$
d) $I_L = 10\ \text{mA};\ R_L = 500\ \Omega$

13. **[JEE Main 2023 Apr — 10 Apr Shift 1]** A Zener diode of power rating $1.6\ \text{W}$ is used as a voltage regulator with breakdown voltage $8\ \text{V}$ to regulate voltage fluctuating between $3\ \text{V}$ and $10\ \text{V}$. The value of series resistance $R_s$ for safe operation is:
a) $10\ \Omega$
b) $12\ \Omega$
c) $13.3\ \Omega$
d) $13\ \Omega$

14. **[JEE Main 2021 Aug — 27 Aug Shift 2]** A Zener diode of power rating $2\ \text{W}$ with breakdown voltage $10\ \text{V}$ regulates a voltage fluctuating between $6\ \text{V}$ and $14\ \text{V}$. The value of $R_s$ for safe operation is:
a) $10\ \Omega$
b) $20\ \Omega$
c) $40\ \text{m}\Omega$
d) $50\ \Omega$

15. **[JEE Main 2021 Jul — 22 Jul Shift 1]** A $5\ \text{V}$ Zener diode along with a series resistance $R_s$ is connected across a $50\ \text{V}$ power supply. The minimum value of $R_s$ required if maximum Zener current is $90\ \text{mA}$ is:
a) $250\ \Omega$
b) $450\ \Omega$
c) $500\ \Omega$
d) $900\ \Omega$

### Answer Key (Topic 19.4)

1. b
2. b
3. c
4. c
5. a
6. b
7. c
8. b
9. c
10. b
11. c
12. d
13. a
14. b
15. c

### Step-by-Step Solutions (Topic 19.4)

1. **b:** Zener clamps voltage in reverse breakdown in parallel with $R_L$.
2. **b:** Heavy doping yields a sharp narrow depletion zone suitable for Zener breakdown.
3. **c:** $I_{Z,\max} = P_{\max}/V_Z = 0.5/10 = 0.05\ \text{A} = 50\ \text{mA}$.
4. **c:** Fixed $V_Z$ holds $I_L = V_Z/R_L$ steady; excess $I_s$ diverts through the Zener.
5. **a:** $I_s = (14 - 10)/100 = 0.04\ \text{A} = 40\ \text{mA}$.
6. **b:** With $I_L = 0$, the entire series current $I_s$ passes through the Zener (worst-case heating!).
7. **c:** Voltage never reaches breakdown threshold $V_Z$, so Zener remains open ($I_Z = 0$).
8. **b:** $R_s$ drops $(V_{\text{in}} - V_Z)$ and protects the Zener from over-current.
9. **c:** $P_Z = V_Z I_Z = 5 \times 0.02 = 0.1\ \text{W} = 100\ \text{mW}$.
10. **b:** $I_Z = I_s - I_L = 50 - 30 = 20\ \text{mA}$.
11. **c:** $I_{Z,\max} = 0.4/10 = 0.04\ \text{A}$. $R_s = (15 - 10)/0.04 = 5/0.04 = 125\ \Omega$.
12. **d:** $I_s = (25 - 5)/400 = 50\ \text{mA}$. Since $I_Z = 4I_L$, $I_s = 5I_L = 50\ \text{mA} \implies I_L = 10\ \text{mA}$. $R_L = 5 / 0.01 = 500\ \Omega$.
13. **a:** $I_{Z,\max} = 1.6/8 = 0.2\ \text{A}$. Max drop across $R_s$ is $10 - 8 = 2\ \text{V}$. $R_s = 2/0.2 = 10\ \Omega$.
14. **b:** $I_{Z,\max} = 2/10 = 0.2\ \text{A}$. Max drop across $R_s$ is $14 - 10 = 4\ \text{V}$. $R_s = 4/0.2 = 20\ \Omega$.
15. **c:** $R_s = (50 - 5)/0.09 = 45/0.09 = 500\ \Omega$.

---

## Topic 19.5: Digital Logic Gates (OR, AND, NOT, NAND, NOR) & De Morgan's Laws

### Full Detailed Explanation

#### Everyday Intuition

Every smartphone, calculator, and supercomputer speaks just two letters: **0 (LOW / $0\ \text{V}$ / False)** and **1 (HIGH / $5\ \text{V}$ / True)**! Millions of microscopic switches called **logic gates** combine these 0s and 1s using three tiny everyday rules:
- **OR ($A + B$):** Output is 1 if *at least one* switch is ON.
- **AND ($A \cdot B$):** Output is 1 *only if ALL* switches are ON.
- **NOT ($\bar A$):** Simply *flips* 0 $\leftrightarrow$ 1!

Put a tiny bubble (NOT) on the output of AND or OR to get **NAND** and **NOR**—the two **Universal Gates**, because you can build *every possible logic circuit on Earth* using only NANDs or only NORs!

#### Step-by-Step Concept Mechanism

1. **The Five Prescribed Logic Gates (Truth Rules):**
   - **OR ($Y = A + B$):** $0$ only when $A = 0, B = 0$; otherwise $1$.
   - **AND ($Y = A \cdot B$):** $1$ only when $A = 1, B = 1$; otherwise $0$.
   - **NOT ($Y = \bar A$):** $0 \to 1$, $1 \to 0$.
   - **NAND ($Y = \overline{A \cdot B}$):** $0$ **only** when $A = 1, B = 1$; otherwise $1$.
   - **NOR ($Y = \overline{A + B}$):** $1$ **only** when $A = 0, B = 0$; otherwise $0$.

2. **De Morgan's Two Golden Laws (Break the Bar, Flip the Sign!):**
   $$\overline{A \cdot B} = \bar A + \bar B \qquad \text{and} \qquad \overline{A + B} = \bar A \cdot \bar B$$
   - Also essential Boolean rules:
     - Double negation: $\overline{\bar A} = A$.
     - Idempotent: $A + A = A$, $A \cdot A = A$.
     - Complement: $A + \bar A = 1$, $A \cdot \bar A = 0$.
     - Absorption: $A + A\cdot B = A$, $A\cdot(A + B) = A$.

3. **Universal Gate Realizations (Top JEE Question Pattern!):**
   - **Using NAND gates:**
     - $1$ NAND (inputs tied) $\to$ **NOT** ($\overline{A\cdot A} = \bar A$).
     - $2$ NANDs $\to$ **AND** ($\overline{\overline{AB}} = AB$).
     - $3$ NANDs (invert both inputs, then NAND) $\to$ **OR** ($\overline{\bar A\cdot\bar B} = A + B$).
     - $4$ NANDs $\to$ **NOR**.
   - **Using NOR gates:**
     - $1$ NOR (inputs tied) $\to$ **NOT** ($\overline{A + A} = \bar A$).
     - $2$ NORs $\to$ **OR** ($\overline{\overline{A + B}} = A + B$).
     - $3$ NORs (invert both inputs, then NOR) $\to$ **AND** ($\overline{\bar A + \bar B} = AB$).
     - $4$ NORs (invert both $\to$ NOR $\to$ NOT) $\to$ **NAND** ($\overline{AB}$)!

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Standard Logic Gate Symbols &amp; De Morgan's Equivalence</text>
  <!-- AND -->
  <path d="M 60 55 L 95 55 A 25 25 0 0 1 95 105 L 60 105 Z" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="2"/>
  <text x="86" y="84" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">AND</text>
  <text x="88" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">Y = A·B</text>
  <!-- OR -->
  <path d="M 185 55 Q 210 80, 185 105 Q 225 105, 250 80 Q 225 55, 185 55 Z" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="2"/>
  <text x="215" y="84" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">OR</text>
  <text x="216" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">Y = A+B</text>
  <!-- NOT -->
  <polygon points="308,58 308,102 350,80" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="2"/>
  <circle cx="355" cy="80" r="5" fill="none" stroke="#B8860B" stroke-width="2"/>
  <text x="330" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">NOT: Ā</text>
  <!-- NAND -->
  <path d="M 412 55 L 447 55 A 25 25 0 0 1 447 105 L 412 105 Z" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="2"/>
  <circle cx="477" cy="80" r="5" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="442" y="84" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#DC2626">NAND</text>
  <text x="444" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">Y = (A·B)'</text>
  <!-- NOR -->
  <path d="M 526 55 Q 548 80, 526 105 Q 564 105, 588 80 Q 564 55, 526 55 Z" fill="#64748B" fill-opacity="0.18" stroke="currentColor" stroke-width="2"/>
  <circle cx="593" cy="80" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="556" y="84" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">NOR</text>
  <text x="558" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">Y = (A+B)'</text>
  <!-- De Morgan box -->
  <rect x="65" y="148" width="510" height="68" rx="6" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.5"/>
  <text x="320" y="172" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">De Morgan's Laws ("Break the Bar, Flip the Operator")</text>
  <text x="320" y="198" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">NOT(A · B) = NOT(A) + NOT(B)     |     NOT(A + B) = NOT(A) · NOT(B)</text>
</svg>

#### Formulas, Symbols & Conditions

- **De Morgan's theorems:** $\overline{A\cdot B} = \bar A + \bar B$ and $\overline{A + B} = \bar A \cdot \bar B$.
- **Universal gates:** NAND and NOR alone can construct NOT, AND, OR, and each other.
- **Double negation:** $\overline{\bar X} = X$.

#### Common Mistakes & Traps

- **Trap 1: Confusing $\overline{A \cdot B}$ with $\bar A \cdot \bar B$!** Breaking the overbar ALWAYS flips $\cdot \leftrightarrow +$!
- **Trap 2: Forgetting that diode-OR vs diode-AND depends on pull-up vs pull-down resistor.** If two diodes tie cathodes together with pull-up to $+5\ \text{V}$, **either** input at $0\ \text{V}$ pulls output to $0\ \text{V}$ $\implies$ **AND gate**!

#### JEE Main Speed Shortcuts

- **3-second truth-table check:** Don't get lost in giant Boolean trees—plug $(A, B) = (0,0), (0,1), (1,0), (1,1)$ directly into the expression and match the 4-bit column!

### Solved Examples (Topic 19.5)

#### Example 1
Simplify the Boolean expression $Y = \overline{\bar A \cdot \bar B}$ and identify the equivalent single gate.

**Solution:**
1. Apply De Morgan's law: $\overline{\bar A \cdot \bar B} = \overline{\bar A} + \overline{\bar B} = A + B$ (**OR gate**).

#### Example 2
Identify the output of $Y = A \cdot (\overline{A \cdot B})$ for all four $(A, B)$ pairs.

**Solution:**
1. De Morgan: $\overline{A\cdot B} = \bar A + \bar B$.
2. Distribute: $Y = A(\bar A + \bar B) = A\bar A + A\bar B = 0 + A\bar B = A\bar B$.
3. Outputs: $(0,0)\to 0$, $(0,1)\to 0$, $(1,0)\to 1$, $(1,1)\to 0$.

#### Example 3
If $A = 1, B = 0$ enter a 2-input NOR gate whose output feeds a NOT gate, find the final output $Y$.

**Solution:**
1. $\text{NOR}(1, 0) = \overline{1 + 0} = \bar 1 = 0$.
2. $\text{NOT}(0) = 1$ (combined circuit is simply an OR gate!).

#### Example 4
Simplify $Y = \overline{A \cdot (A + B)}$ using Boolean algebra.

**Solution:**
1. Absorption: $A(A + B) = AA + AB = A(1 + B) = A$.
2. Invert: $Y = \bar A$ (**NOT gate**!).

#### Example 5
How many minimum 2-input NAND gates are needed to realize an OR gate?

**Solution:**
1. Use 2 NANDs as NOT gates ($\bar A, \bar B$), then feed both into a 3rd NAND: $\overline{\bar A\cdot\bar B} = A + B$ $\implies$ **$3$ NAND gates**.

### Try These (Topic 19.5)

1. **[Conceptual]** Which two logic gates are known as **universal gates**?
a) AND and OR
b) OR and NOT
c) NAND and NOR
d) AND and NOT

2. **[Conceptual]** The output of a 2-input **NAND** gate is $0$ only when:
a) $A = 0, B = 0$
b) $A = 0, B = 1$
c) $A = 1, B = 0$
d) $A = 1, B = 1$

3. **[Conceptual]** The output of a 2-input **NOR** gate is $1$ only when:
a) $A = 0, B = 0$
b) $A = 0, B = 1$
c) $A = 1, B = 0$
d) $A = 1, B = 1$

4. **[Conceptual]** By De Morgan's theorem, $\overline{A + B}$ is identically equal to:
a) $\bar A + \bar B$
b) $\bar A \cdot \bar B$
c) $A \cdot B$
d) $A + \bar B$

5. **[Conceptual]** Connecting both inputs of a single 2-input NAND gate together turns it into a:
a) OR gate
b) AND gate
c) NOT gate
d) NOR gate

6. **[Conceptual]** What is the simplified form of $Y = A\cdot B + \bar A\cdot B$?
a) $A$
b) $B$
c) $A + B$
d) $0$

7. **[Conceptual]** Which logic gate yields $1$ if and only if at least one input is $1$?
a) AND
b) OR
c) NOR
d) NOT

8. **[Conceptual]** The Boolean expression $\overline{\bar A + \bar B}$ simplifies to:
a) $A + B$
b) $A \cdot B$
c) $\overline{A\cdot B}$
d) $\bar A$

9. **[Conceptual]** What is the output of $Y = \overline{1 \cdot 0}$?
a) $0$
b) $1$
c) $2$
d) Undefined

10. **[Conceptual]** A 2-input AND gate followed by a NOT gate forms a:
a) NOR gate
b) OR gate
c) NAND gate
d) Buffer

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Two diodes $D_1, D_2$ have their cathodes tied to inputs $A, B$ and anodes tied together to output node $C$ pulled up through resistor $R$ to $+5\ \text{V}$. The circuit pulls $C$ to $0\ \text{V}$ whenever either diode conducts (input $0$), and leaves $C = 5\ \text{V}$ only when both inputs are $5\ \text{V}$. This circuit functions as a:
a) NOR Gate
b) NAND Gate
c) OR Gate
d) AND Gate

12. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Inputs $A$ and $B$ each feed a NOR gate with tied inputs (producing $\bar A$ and $\bar B$); these enter a 3rd NOR gate, whose output feeds a 4th NOR gate wired as a NOT gate. This entire circuit works as:
a) AND gate
b) NAND gate
c) NOR gate
d) OR gate

13. **[JEE Main 2025 Apr]** Consider the Boolean expression $Y = \bar A\bar B C + \bar A\bar C$. Which of the following gate configurations can realise $Y$?
    A. One 3-input AND gate, 3 NOT gates, one 2-input OR gate, and one 2-input AND gate.
    B. One 3-input AND gate, 1 NOT gate, one 2-input NOR gate, and one 2-input OR gate.
    C. One 3-input OR gate, 3 NOT gates, and one 2-input AND gate.
a) B, C Only
b) A, B Only
c) A, B, C Only
d) A, C Only

14. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Identify the logic gate represented by the Boolean expression $Y = \overline{\bar A \cdot \bar B}$:
a) NAND gate
b) AND gate
c) NOR gate
d) OR gate

15. **[JEE Main 2024 Jan — 31 Jan Shift 1]** Identify the logic operation performed by a circuit whose output obeys $Y = \overline{\bar A \cdot \bar B}$:
a) NAND
b) NOR
c) OR
d) AND

### Answer Key (Topic 19.5)

1. c
2. d
3. a
4. b
5. c
6. b
7. b
8. b
9. b
10. c
11. d
12. b
13. b
14. d
15. c

### Step-by-Step Solutions (Topic 19.5)

1. **c:** NAND and NOR alone can construct every Boolean logic function.
2. **d:** $\text{NAND}(1,1) = \overline{1\cdot 1} = 0$; all other input pairs give $1$.
3. **a:** $\text{NOR}(0,0) = \overline{0+0} = 1$; all other input pairs give $0$.
4. **b:** De Morgan's law breaks the bar and switches $+$ to $\cdot$.
5. **c:** $\overline{A\cdot A} = \bar A$ (inverter / NOT gate).
6. **b:** Factor $B$: $(A + \bar A)B = 1\cdot B = B$.
7. **b:** Standard definition of inclusive OR ($Y = A + B$).
8. **b:** De Morgan: $\overline{\bar A}\cdot\overline{\bar B} = A\cdot B$ (AND gate).
9. **b:** $1 \cdot 0 = 0$, inverted becomes $1$.
10. **c:** AND followed by NOT defines NAND ($\overline{A\cdot B}$).
11. **d:** Truth table: $(0,0)\to 0, (0,1)\to 0, (1,0)\to 0, (1,1)\to 1$, which is an **AND gate** ($C = A\cdot B$).
12. **b:** 3rd NOR yields $\overline{\bar A + \bar B} = AB$. 4th NOR inverts to $\overline{AB}$ (**NAND gate**).
13. **b:** Both A (using $\bar A\bar C$ with 2 NOTs + 2-input AND) and B (using $\bar A\bar C = \overline{A + C}$ via a single 2-input NOR!) realize $Y$ cleanly; C cannot produce the sum-of-products term.
14. **d:** De Morgan: $\overline{\bar A\cdot\bar B} = A + B$ (**OR gate**).
15. **c:** $\overline{\bar A\cdot\bar B} = A + B$, which is the **OR** operation.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2026 Jan — 24 Jan Shift 2]** A logic circuit implements $Y = A\cdot(\overline{A\cdot B})$. What is its output sequence $(Y)$ for inputs $(A, B) = (0,0), (0,1), (1,0), (1,1)$?
a) $1, 0, 1, 0$
b) $1, 1, 1, 0$
c) $0, 1, 1, 0$
d) $0, 0, 1, 0$

2. **[JEE Main 2026 Jan — 22 Jan Shift 1]** An LED glows when its $p$-side $Y_1 = \overline{\bar A\cdot\bar B}$ is $1$ and its $n$-side $Y_2 = \overline{C + D}$ is $0$. Which input combination $(ABCD)$ makes the LED glow?
a) $1101$
b) $0011$
c) $1000$
d) $0100$

3. **[JEE Main 2026 Jan — 23 Jan Shift 2]** A logic circuit computes $z = \overline{n \cdot (n + m)}$. What is the output sequence $(z)$ for $(n,m) = (0,0), (0,1), (1,1), (1,0)$?
a) $0, 1, 0, 1$
b) $1, 0, 1, 0$
c) $1, 0, 0, 0$
d) $1, 1, 0, 0$

4. **[JEE Main 2025 Apr]** A logic circuit computes $Y = \overline{(A\cdot B)\cdot(\overline{A + B})}$. The output is $Y = 0$ when:
a) $A = 1$ and $B = 1$
b) $A = 0$ and $B = 1$
c) $A = 1$ and $B = 0$
d) $A = 0$ and $B = 0$

5. **[JEE Main 2025 Jan]** A logic gate outputs $Y = \overline{A\cdot\bar B}$. Check its truth table: $(0,0)\to 1, (0,1)\to 1, (1,0)\to 0, (1,1)\to 1$. This expression simplifies to:
a) $A + B$
b) $\bar A + B$
c) $A\cdot B$
d) $\overline{A + B}$

6. **[JEE Main 2024 Jan — 27 Jan Shift 2]** Which truth table corresponds to $Y = A\bar B + \bar A B$ (XOR)?
a) $(0,0)\to 1, (0,1)\to 0, (1,0)\to 0, (1,1)\to 1$
b) $(0,0)\to 0, (0,1)\to 1, (1,0)\to 1, (1,1)\to 0$
c) $(0,0)\to 0, (0,1)\to 0, (1,0)\to 0, (1,1)\to 1$
d) $(0,0)\to 1, (0,1)\to 1, (1,0)\to 1, (1,1)\to 0$

7. **[JEE Main 2024 Jan — 29 Jan Shift 1]** In a Zener regulator circuit ($V_Z = 3.0\ \text{V}$), supply is $10\ \text{V}$ via series resistor $1\ \text{k}\Omega$, feeding load resistor $2\ \text{k}\Omega$. What is the current through the Zener diode?
a) $3.3\ \text{mA}$
b) $5.5\ \text{mA}$
c) $10\ \text{mA}$
d) $7\ \text{mA}$

8. **[JEE Main 2024 Jan — 29 Jan Shift 2]** A logic circuit implements $Y = A\cdot B + \bar A\cdot B$. Its output matches which single input/gate?
a) $A$
b) $B$
c) $A + B$
d) $\bar B$

9. **[JEE Main 2024 Jan — 30 Jan Shift 1]** A Zener diode of breakdown voltage $10\ \text{V}$ sits in parallel with a $500\ \Omega$ load resistor, fed by a $20\ \text{V}$ supply via a $200\ \Omega$ series resistor. The current through the Zener diode is:
a) $50\ \text{mA}$
b) $0$
c) $30\ \text{mA}$
d) $20\ \text{mA}$

10. **[JEE Main 2024 Jan — 31 Jan Shift 2]** Simplify the Boolean expression $Y = \overline{(A + B) + (\bar A + \bar B)}$:
a) $1$
b) $A$
c) $0$
d) $A\cdot B$

11. **[JEE Main 2023 Apr — 08 Apr Shift 1]** All gates in a 3-gate logic network perform NOR operations yielding $Y = \overline{\bar A + \bar B}$. This equals:
a) AND
b) NOR
c) OR
d) NAND

12. **[JEE Main 2023 Apr — 11 Apr Shift 2]** A logic circuit yields $Y = \overline{(A + B)\cdot(\overline{A\cdot B})}$? Specifically: $Y = \overline{\overline{(A + B)} + \overline{(A\cdot B)}}$. Simplifying gives:
a) NOR
b) AND
c) OR
d) NAND

13. **[JEE Main 2023 Apr — 13 Apr Shift 2]** A 2-input NAND gate receives $(A, B) = (0,0), (0,1), (1,0), (1,1)$ in sequence. The output $Y$ sequence is:
a) $0, 0, 0, 1$
b) $1, 1, 1, 0$
c) $1, 0, 0, 0$
d) $0, 1, 1, 1$

14. **[JEE Main 2021 Aug — 31 Aug Shift 1]** A logic circuit outputs $Y = \overline{(A\cdot B)\cdot(A + B)}$. For inputs $(0,0), (0,1), (1,0), (1,1)$, the output $Y$ sequence is:
a) $1, 0, 1, 0$
b) $0, 1, 0, 1$
c) $1, 1, 1, 0$
d) $0, 0, 1, 1$

15. **[JEE Main 2021 Aug — 26 Aug Shift 2]** A $10\ \text{V}$ Zener diode is connected in parallel with a $5\ \text{k}\Omega$ load resistor and fed from a $24\ \text{V}$ supply via a $1\ \text{k}\Omega$ series resistor. The power dissipated across the Zener diode is:
a) $60\ \text{mW}$
b) $100\ \text{mW}$
c) $120\ \text{mW}$
d) $140\ \text{mW}$

16. **[JEE Main 2021 Jul — 20 Jul Shift 1]** A $50\ \text{V}$ drop sits across a $1\ \text{k}\Omega$ series resistor feeding a Zener diode in breakdown in parallel with a $2\ \text{k}\Omega$ load carrying $50\ \text{V}$ across it. The Zener current $I_Z$ is:
a) $25\ \text{mA}$
b) $0.15\ \text{A}$
c) $0.1\ \text{A}$
d) $0.05\ \text{A}$

17. **[JEE Main 2021 Jul — 20 Jul Shift 2]** A Zener diode having $V_Z = 8\ \text{V}$ and power rating $0.5\ \text{W}$ operates from a $20\ \text{V}$ maximum source. The value of protective series resistance $R_p$ is:
a) $96\ \Omega$
b) $192\ \Omega$
c) $256\ \Omega$
d) $384\ \Omega$

18. **[JEE Main 2021 Mar — 16 Mar Shift 1]** A Zener diode ($V_Z = 15\ \text{V}$) sits in parallel with a $90\ \Omega$ load resistor across a $22\ \text{V}$ source via a $35\ \Omega$ series resistor. The power dissipated across the Zener is $x \times 10^{-1}\ \text{W}$. The value of $x$ is:
a) $2$
b) $5$
c) $10$
d) $15$

19. **[JEE Main 2021 Feb — 24 Feb Shift 2]** Zener breakdown occurs in a $p$-$n$ junction having $p$ and $n$ sides both:
a) lightly doped with a wide depletion layer
b) heavily doped with a narrow depletion layer
c) heavily doped with a wide depletion layer
d) lightly doped with a narrow depletion layer

20. **[JEE Main 2021 Feb — 26 Feb Shift 2]** A Zener diode with $V_Z = 30\ \text{V}$ sits in parallel with a $5\ \text{k}\Omega$ load across a $90\ \text{V}$ source through a $4\ \text{k}\Omega$ series resistor. The current passing through the Zener diode is:
a) $6\ \text{mA}$
b) $9\ \text{mA}$
c) $12\ \text{mA}$
d) $15\ \text{mA}$

21. **[Practice]** A pure Ge crystal has $n_i = 2 \times 10^{19}\ \text{m}^{-3}$. After doping with Aluminium ($N_a = 4 \times 10^{22}\ \text{m}^{-3}$), the electron concentration becomes:
a) $10^{16}\ \text{m}^{-3}$
b) $10^{15}\ \text{m}^{-3}$
c) $4 \times 10^{16}\ \text{m}^{-3}$
d) $2 \times 10^{19}\ \text{m}^{-3}$

22. **[Practice]** Two identical silicon diodes ($V_{\text{knee}} = 0.7\ \text{V}$) are connected in series with the same polarity across a $10\ \text{V}$ battery and a $430\ \Omega$ resistor. Find the circuit current.
a) $10\ \text{mA}$
b) $20\ \text{mA}$
c) $21.6\ \text{mA}$
d) $23.3\ \text{mA}$

23. **[Practice]** In a full-wave bridge rectifier fed by $50\ \text{Hz}$ AC mains, how many diodes conduct simultaneously during each half-cycle?
a) $1$
b) $2$
c) $3$
d) $4$

24. **[Practice]** A blue LED emits light at $465\ \text{nm}$. Estimate the semiconductor band gap $E_g$ used. ($hc = 1240\ \text{eV}\cdot\text{nm}$)
a) $1.4\ \text{eV}$
b) $2.0\ \text{eV}$
c) $2.67\ \text{eV}$
d) $3.8\ \text{eV}$

25. **[Practice]** In a half-wave rectifier with a $50\ \text{Hz}$ input, the output voltage drops to zero during every negative half-cycle. The ripple frequency is:
a) $25\ \text{Hz}$
b) $50\ \text{Hz}$
c) $100\ \text{Hz}$
d) $200\ \text{Hz}$

26. **[Practice]** A diode shows forward current $4\ \text{mA}$ at $0.68\ \text{V}$ and $12\ \text{mA}$ at $0.84\ \text{V}$. Its dynamic resistance $r_d$ is:
a) $10\ \Omega$
b) $15\ \Omega$
c) $20\ \Omega$
d) $25\ \text{m}\Omega$

27. **[Practice]** A Zener diode ($V_Z = 6\ \text{V}, R_s = 100\ \Omega, R_L = 200\ \Omega$) is connected to a $7.5\ \text{V}$ supply. What is the voltage across $R_L$?
a) $4\ \text{V}$
b) $5\ \text{V}$
c) $6\ \text{V}$
d) $7.5\ \text{V}$

28. **[Practice]** Which Boolean law states $A + AB = A$?
a) De Morgan's law
b) Commutative law
c) Absorption law
d) Associative law

29. **[Practice]** A 2-input logic gate gives $Y = 1$ for $(0,0)$, $(0,1)$, and $(1,0)$, and $Y = 0$ for $(1,1)$. It is:
a) AND
b) OR
c) NAND
d) NOR

30. **[Practice]** Which doping impurity turns pure Germanium into an **$n$-type** semiconductor?
a) Gallium
b) Indium
c) Antimony
d) Boron

31. **[Practice]** In a solar cell $I$-$V$ curve, the intercept on the voltage axis ($I = 0$) is called:
a) Short-circuit current $I_{sc}$
b) Open-circuit voltage $V_{oc}$
c) Knee voltage
d) Breakdown voltage

32. **[Practice]** When a $p$-$n$ junction diode is reverse biased, the potential barrier height across the depletion region:
a) Decreases
b) Increases
c) Becomes zero
d) Reverses sign

33. **[Practice]** An ideal diode connects a $+3\ \text{V}$ terminal ($p$-side) to a $+5\ \text{V}$ terminal ($n$-side) through a $100\ \Omega$ resistor. Current through the resistor is:
a) $20\ \text{mA}$
b) $30\ \text{mA}$
c) $50\ \text{mA}$
d) $0\ \text{mA}$

34. **[Practice]** How many minimum 2-input **NOR** gates are needed to realize an **AND** gate?
a) $1$
b) $2$
c) $3$
d) $4$

35. **[Practice]** The output of a NOT gate feeding a second NOT gate is always:
a) $0$
b) $1$
c) Equal to the original input $A$
d) Equal to $\bar A$

36. **[Practice]** In an unbiased $p$-$n$ junction, net current across the junction at room temperature equals zero because:
a) All charges stop moving
b) Diffusion current equals drift current in opposite directions
c) Resistance is strictly zero
d) Electrons annihilate holes

37. **[Practice]** Which semiconductor device converts **optical energy directly into electrical power** without external bias?
a) LED
b) Zener diode
c) Solar cell
d) Rectifier diode

38. **[Practice]** Evaluate $Y = \overline{A + \bar B}$ when $A = 0$ and $B = 1$:
a) $0$
b) $1$
c) Undefined
d) $A$

39. **[Practice]** A diode rated forward drop $0.7\ \text{V}$ and maximum power $0.35\ \text{W}$ can safely carry a maximum continuous forward current of:
a) $0.25\ \text{A}$
b) $0.5\ \text{A}$
c) $1.0\ \text{A}$
d) $2.0\ \text{A}$

40. **[Practice]** Two inputs $A = 1, B = 1$ pass through an OR gate, then a NAND gate together with $C = 0$. What is the final output?
a) $0$
b) $1$
c) $A$
d) $C$

### Answer Key (Unit-End Practice Set)

1. d
2. a
3. d
4. a
5. b
6. b
7. b
8. b
9. c
10. c
11. a
12. b
13. b
14. c
15. c
16. a
17. b
18. b
19. b
20. b
21. a
22. b
23. b
24. c
25. b
26. c
27. b
28. c
29. c
30. c
31. b
32. b
33. d
34. c
35. c
36. b
37. c
38. b
39. b
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **d:** $Y = A(\bar A + \bar B) = A\bar B$, which equals $1$ ONLY for $(A, B) = (1, 0)$: sequence $0, 0, 1, 0$.
2. **a:** $Y_1 = A + B = 1$ and $Y_2 = \overline{C + D} = 0 \implies C + D = 1$. Checking `1101`: $A+B = 1+1 = 1$, $C+D = 0+1 = 1$ (valid!).
3. **d:** By absorption, $n(n + m) = n \implies z = \bar n$. For $n = 0, 0, 1, 1$, output is $1, 1, 0, 0$.
4. **a:** De Morgan expansion of the circuit yields $Y = \overline{(AB)\cdot(\bar A + B)} = \overline{AB} + \overline{\bar A + B} = \bar A + \bar B + A\bar B = \overline{AB}$, which equals $0$ ONLY when $A = 1$ and $B = 1$.
5. **b:** By De Morgan's law, $\overline{A\cdot\bar B} = \bar A + \overline{\bar B} = \bar A + B$.
6. **b:** XOR yields $1$ when inputs differ ($0,1$ and $1,0$) and $0$ when inputs match.
7. **b:** $I_s = (10 - 3)/1000 = 7\ \text{mA}$; $I_L = 3/2000 = 1.5\ \text{mA}$. Thus $I_Z = 7 - 1.5 = 5.5\ \text{mA}$.
8. **b:** $(A + \bar A)B = 1\cdot B = B$.
9. **c:** $I_s = (20 - 10)/200 = 50\ \text{mA}$; $I_L = 10/500 = 20\ \text{mA}$. Thus $I_Z = 50 - 20 = 30\ \text{mA}$.
10. **c:** Notice $(A + \bar A) + (B + \bar B) = 1 + 1 = 1$; inverting yields $\bar 1 = 0$ always!
11. **a:** By De Morgan, $\overline{\bar A + \bar B} = \overline{\bar A}\cdot\overline{\bar B} = A\cdot B$ (**AND gate**).
12. **b:** $\overline{\overline{A + B} + \overline{A\cdot B}} = (A + B)(A\cdot B) = A\cdot B$ (**AND gate**).
13. **b:** NAND gives $0$ only when both inputs are $1$: sequence $1, 1, 1, 0$.
14. **c:** Since $AB(A+B) = AB$, $Y = \overline{AB}$ (**NAND**): sequence $1, 1, 1, 0$.
15. **c:** $I_s = (24 - 10)/1000 = 14\ \text{mA}$; $I_L = 10/5000 = 2\ \text{mA}$. $I_Z = 12\ \text{mA}$, so $P_Z = 10 \times 0.012 = 120\ \text{mW}$.
16. **a:** $I_s = 50/1000 = 50\ \text{mA}$; $I_L = 50/2000 = 25\ \text{mA}$. $I_Z = 50 - 25 = 25\ \text{mA}$.
17. **b:** $I_{Z,\max} = 0.5/8 = 0.0625\ \text{A}$. $R_p = (20 - 8)/0.0625 = 12 \times 16 = 192\ \Omega$.
18. **b:** $I_s = (22 - 15)/35 = 0.2\ \text{A}$; $I_L = 15/90 = 1/6\ \text{A}$. $I_Z = 1/5 - 1/6 = 1/30\ \text{A}$. $P_Z = 15/30 = 0.5\ \text{W} = 5 \times 10^{-1}\ \text{W} \implies x = 5$.
19. **b:** Heavy doping creates a narrow depletion layer yielding high electric field for Zener breakdown.
20. **b:** $I_s = (90 - 30)/4000 = 15\ \text{mA}$; $I_L = 30/5000 = 6\ \text{mA}$. $I_Z = 15 - 6 = 9\ \text{mA}$.
21. **a:** $n_e = n_i^2 / N_a = (4 \times 10^{38}) / (4 \times 10^{22}) = 10^{16}\ \text{m}^{-3}$.
22. **b:** $I = (10 - 2\times 0.7)/430 = 8.6 / 430 = 0.02\ \text{A} = 20\ \text{mA}$.
23. **b:** In a 4-diode bridge rectifier, two diagonally opposite diodes conduct together in each half-cycle.
24. **c:** $E_g = 1240 / 465 \approx 2.67\ \text{eV}$.
25. **b:** Half-wave rectification preserves input frequency ($50\ \text{Hz}$).
26. **c:** $r_d = (0.84 - 0.68) / (8 \times 10^{-3}) = 0.16 / 0.008 = 20\ \Omega$.
27. **b:** Open-circuit divider check: $V_{\text{open}} = 7.5 \times \frac{200}{300} = 5\ \text{V} < 6\ \text{V}$. Zener stays OFF, so $V_L = 5\ \text{V}$!
28. **c:** $A + AB = A(1 + B) = A$ is the Boolean absorption law.
29. **c:** Output $0$ exclusively at $(1,1)$ defines the NAND gate.
30. **c:** Antimony ($\text{Sb}$, Group 15) is pentavalent and creates $n$-type semiconductor.
31. **b:** At $I = 0$ (open circuit), the voltage across the solar cell is $V_{oc}$.
32. **b:** Reverse bias adds to the built-in barrier ($V_B + V$).
33. **d:** $V_p = 3\ \text{V} < V_n = 5\ \text{V}$ means reverse bias $\implies I = 0$.
34. **c:** Two NORs invert $A, B$ to $\bar A, \bar B$, and a 3rd NOR outputs $\overline{\bar A + \bar B} = A\cdot B$ ($3$ gates).
35. **c:** Double complement restores original input: $\overline{\bar A} = A$.
36. **b:** Dynamic equilibrium balances opposing diffusion ($p\to n$) and drift ($n\to p$) currents.
37. **c:** Solar cell converts photons directly into DC power without any external bias supply.
38. **b:** $\bar B = \bar 1 = 0$, $A + \bar B = 0 + 0 = 0$, inverted yields $1$.
39. **b:** $I_{\max} = P_{\max}/V_f = 0.35 / 0.7 = 0.5\ \text{A}$.
40. **b:** $\text{OR}(1,1) = 1$; $\text{NAND}(1,0) = \overline{1\cdot 0} = 1$.
