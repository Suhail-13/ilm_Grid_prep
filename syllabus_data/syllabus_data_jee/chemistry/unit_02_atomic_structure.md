# Unit 02: Atomic Structure (Sequence 02 of 20 — Official Unit 02 | Physical Chemistry)

> **Branch:** Physical Chemistry
> **Prerequisite Note:** Builds directly on **Unit 01 (Some Basic Concepts in Chemistry)**. Assumes **zero prior atomic theory knowledge**—we start by picturing what is inside a single atom, what light actually is, and then step smoothly to Bohr's model, wave-particle duality, quantum numbers, orbital shapes, and electronic configurations needed for Periodicity (Unit 09) and Chemical Bonding (Unit 03).

## Complete List of JEE Main Topics in Unit 02
- Nature of electromagnetic radiation, photoelectric effect, and spectrum of the hydrogen atom
- Bohr model of a hydrogen atom (postulates, derivation of radii and energies, limitations)
- Dual nature of matter, de Broglie's relationship, and Heisenberg uncertainty principle
- Elementary ideas of quantum mechanics, quantum mechanical model, atomic orbitals as one-electron wave functions, $\psi$ and $\psi^2$ vs $r$ for $1s$ and $2s$, and quantum numbers ($n, l, m_l, m_s$)
- Shapes of $s, p, d$ orbitals, Aufbau principle, Pauli's exclusion principle, Hund's rule, electronic configurations, and extra stability of half-filled and completely filled orbitals

---

## Topic 2.1: Nature of Electromagnetic Radiation, Photoelectric Effect & Hydrogen Spectrum

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
First, peek inside an atom! In Unit 01, you met atoms as tiny LEGO bricks. Actually, every atom has a tiny, heavy, positively charged center called the **nucleus** (containing positive **protons** and neutral **neutrons**), surrounded by ultra-light, negatively charged **electrons** moving around it. Almost $99.99\%$ of an atom is empty space!

Now think about sunlight or the glow from a red bulb. **Light is a wave of electric and magnetic energy** travelling through space like ripples across a pond—and at the same time, it arrives in tiny energy packets called **photons** (like raindrops falling one by one). When you shine bright **blue** light on certain metals, it pops electrons right off the metal surface (that is how solar panels and automatic doors work!). Shine dim or low-energy **red** light on the same metal, and *not a single electron* leaves, even if you shine it all day—because each red "raindrop" lacks enough punch!

#### Step-by-Step Concept Mechanism
1. **Basic Atom Numbers (Always Start Here):**
   - **Atomic number ($Z$):** Number of **protons** inside the nucleus (equals number of electrons in a neutral atom). Example: Carbon ($Z=6$) has $6$ protons and $6$ electrons.
   - **Mass number ($A$):** Total protons $+$ neutrons ($A = Z + N$). Example: $^{24}_{12}\text{Mg}$ has $Z=12$ protons, $24 - 12 = 12$ neutrons, and $12$ electrons (NOT $24$ protons!).
   - **Isoelectronic species:** Different atoms/ions holding the **exact same total number of electrons** (e.g., $\text{O}^{2-}, \text{F}^-, \text{Na}^+, \text{Mg}^{2+}, \text{Al}^{3+}$ all have $10$ electrons).
2. **Properties of Electromagnetic Waves (Light):**
   Every light wave (radio, IR, visible, UV, X-ray, gamma) travels in vacuum at the exact same speed:
   $$c = 3.0 \times 10^8\text{ m s}^{-1}$$
   - **Wavelength ($\lambda$):** Distance between two neighboring wave crests. SI unit: $\text{m}$ (often given in $\text{nm} = 10^{-9}\text{ m}$, $\text{\AA} = 10^{-10}\text{ m}$, or $\text{pm} = 10^{-12}\text{ m}$).
   - **Frequency ($\nu$):** Number of wave crests passing one point per second. SI unit: $\text{Hz}$ or $\text{s}^{-1}$.
   - **Wave number ($\bar{\nu}$):** Number of waves fitting in unit length ($\bar{\nu} = 1/\lambda$). Common chemistry unit: $\text{cm}^{-1}$ or $\text{m}^{-1}$.
   - **Golden wave relation:** $c = \nu \lambda$.
   - **Electromagnetic spectrum (Increasing energy / frequency, Decreasing $\lambda$):**
     Radio $<$ Microwave $<$ Infrared (IR) $<$ Visible (Red $\to$ Violet) $<$ Ultraviolet (UV) $<$ X-rays $<$ Gamma ($\gamma$) rays.
3. **Planck's Quantum Theory (Energy Comes in Packets!):**
   Max Planck discovered that light energy is delivered in tiny packets called **quanta** (or **photons** for light):
   $$E = h\nu = \frac{hc}{\lambda} = hc\bar{\nu}$$
   - $h = 6.626 \times 10^{-34}\text{ J s}$ (Planck's constant).
   - **Inverse rule:** Shorter wavelength $\lambda$ = higher frequency $\nu$ = **MORE energy per photon**! (Violet $\sim 400\text{ nm}$ is far more energetic than red $\sim 700\text{ nm}$.)
   - **Number of photons ($N$):** If a bulb gives total energy $E_{\text{total}} = \text{Power} \times \text{time}$, then $N = \dfrac{E_{\text{total}}}{E_{\text{1 photon}}}$.
4. **Photoelectric Effect (Einstein, 1905):**
   When light strikes a clean metal surface (like Cs, K, Na):
   - Every metal holds its electrons with a minimum glue energy called the **work function ($W_0$ or $\phi = h\nu_0 = hc/\lambda_0$)**.
   - **Threshold frequency ($\nu_0$):** Minimum frequency required to kick an electron out. If $\nu < \nu_0$ (or $\lambda > \lambda_0$), **zero electrons escape**, no matter how bright the light is!
   - **Einstein's equation (when $\nu \ge \nu_0$):**
     $$h\nu = W_0 + \text{KE}_{\max} \implies \text{KE}_{\max} = h(\nu - \nu_0) = \frac{hc}{\lambda} - \frac{hc}{\lambda_0}$$
   - **Brightness (Intensity) vs. Frequency (classic JEE trap!):**
     - Increasing **intensity/brightness** sends *more photons per second* → increases **photocurrent** (more electrons ejected per second), does **NOT** change $\text{KE}_{\max}$!
     - Increasing **frequency** ($\nu$) gives each photon *more energy* → increases **$\text{KE}_{\max}$** (and stopping potential), does **NOT** change photon count if power is adjusted.
   - Ejection happens **instantaneously** (no time lag).
5. **Spectrum of the Hydrogen Atom (Why Glowing Gases Emit Colored Lines):**
   - Pass electricity through hydrogen gas: $\text{H}_2$ splits into single H atoms, electrons jump UP to higher energy steps, then fall back DOWN, emitting sharp **colored lines** (a **line emission spectrum**, NOT a continuous rainbow!).
   - An **absorption spectrum** looks like a rainbow with dark missing lines (like a photographic negative of the emission spectrum).
   - **Rydberg Formula (Exact Wavelength of Every Hydrogen Line):**
     $$\bar{\nu} = \frac{1}{\lambda} = R_H Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) \qquad (n_2 > n_1)$$
     where $R_H = 1.097 \times 10^7\text{ m}^{-1} = 1.097 \times 10^5\text{ cm}^{-1}$ (for H, $Z = 1$).
   - **The 5 Named Series (memorize ending shell $n_1$ and region!):**
     - **Lyman ($n_1 = 1$):** $n_2 = 2, 3, 4 \dots$ → **Ultraviolet (UV)**
     - **Balmer ($n_1 = 2$):** $n_2 = 3, 4, 5 \dots$ → **Visible** (remember: Balmer = Bright colors you can see!)
     - **Paschen ($n_1 = 3$):** $n_2 = 4, 5, 6 \dots$ → **Infrared (IR)**
     - **Brackett ($n_1 = 4$):** $n_2 = 5, 6, 7 \dots$ → **Infrared (IR)**
     - **Pfund ($n_1 = 5$):** $n_2 = 6, 7, 8 \dots$ → **Infrared (IR)**
   - **Naming lines:** "First line" = smallest jump ($n_2 = n_1 + 1$, lowest energy, longest $\lambda$). "Second line" = $n_2 = n_1 + 2$. "Series limit / last line" = $n_2 = \infty$ (highest energy, shortest $\lambda$).

#### Formulas, Reactions, Symbols & Conditions
- $c = \nu \lambda$, $\bar{\nu} = \dfrac{1}{\lambda}$
  - $c = 3.0 \times 10^8\text{ m s}^{-1}$ (vacuum speed of light).
  - $1\text{ nm} = 10^{-9}\text{ m}$, $1\text{ \AA} = 10^{-10}\text{ m}$, $1\text{ pm} = 10^{-12}\text{ m}$.
- $E = h\nu = \dfrac{hc}{\lambda} = hc\bar{\nu}$, and in eV: $E(\text{eV}) \approx \dfrac{1240}{\lambda(\text{nm})} = \dfrac{12400}{\lambda(\text{\AA})}$
  - $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$; $1\text{ erg} = 10^{-7}\text{ J}$.
- $\text{KE}_{\max} = h\nu - h\nu_0 = h\nu - W_0$ (valid only when $\nu \ge \nu_0$, i.e. $\lambda \le \lambda_0$).
- $\bar{\nu} = \dfrac{1}{\lambda} = R_H Z^2 \left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$, $\Delta E = 13.6\,Z^2\left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)\text{ eV}$.

#### Common Mistakes & Traps
- **Saying brighter red light ejects electrons:** Wrong! If $\nu < \nu_0$ ($\lambda > \lambda_0$), even a trillion-watt red laser ejects zero electrons!
- **Flipping the wavelength ratio for energy:** $E \propto 1/\lambda$, so $\lambda_1 = 900\text{ nm}$ vs $\lambda_2 = 300\text{ nm}$ gives $E_1 : E_2 = 1 : 3$, NOT $3 : 1$!
- **Forgetting units in $\bar{\nu} = 1/\lambda$:** JEE asks wave number in $\text{cm}^{-1}$ while giving $\lambda$ in $\text{\AA}$ or $\text{nm}$ ($1\text{ \AA} = 10^{-8}\text{ cm}$, $1\text{ nm} = 10^{-7}\text{ cm}$).
- **Mixing up "continuous" vs "line" spectrum:** Gaseous atoms emit **discrete line spectra** with dark gaps—never a continuous red-to-violet rainbow!
- **Reading $^{24}\text{Mg}$ as 24 protons:** The top number $24$ is **mass number $A = p + n$**; magnesium always has $Z = 12$ protons!

#### JEE Main Speed Shortcuts
- **1240 eV-nm Trick:** Memorize $E(\text{eV}) = \dfrac{1240}{\lambda(\text{nm})}$! Example: $\lambda = 400\text{ nm} \implies E = 1240/400 = 3.1\text{ eV}$ in 2 seconds!
- **No-Calculator Spectral Energy Ranking:** Larger $n_1$ means smaller $1/n_1^2$, so jumps in higher series (Brackett $n_1=4$) are tiny compared to Balmer ($n_1=2$) or Lyman ($n_1=1$).
- **Common Fraction Table for $1/n_1^2 - 1/n_2^2$:**
  - Lyman $2\to 1$: $3/4 = 0.75$ ($10.2\text{ eV}$).
  - Balmer $3\to 2$: $5/36 = 0.139$ ($1.89\text{ eV}$); $4\to 2$: $3/16 = 0.1875$ ($2.55\text{ eV}$); ratio $B_2/B_1 = 27/20 = 1.35$.

#### Diagrams

<svg viewBox="0 0 680 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrC21" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
    <marker id="arrC21B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Hydrogen Energy Levels &amp; Spectral Series (Transition Arrows Downward)</text>
  <line x1="60" y1="46" x2="540" y2="46" stroke="#64748B" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="550" y="50" font-size="11" fill="#64748B">n = ∞ (0 eV)</text>
  <line x1="60" y1="74" x2="540" y2="74" stroke="currentColor" stroke-width="1.4"/>
  <text x="550" y="78" font-size="11" fill="currentColor">n = 4 (−0.85 eV)</text>
  <line x1="60" y1="104" x2="540" y2="104" stroke="currentColor" stroke-width="1.4"/>
  <text x="550" y="108" font-size="11" fill="currentColor">n = 3 (−1.51 eV)</text>
  <line x1="60" y1="146" x2="540" y2="146" stroke="currentColor" stroke-width="1.6"/>
  <text x="550" y="150" font-size="11" fill="currentColor">n = 2 (−3.40 eV)</text>
  <line x1="60" y1="204" x2="540" y2="204" stroke="#B8860B" stroke-width="2.2"/>
  <text x="550" y="208" font-size="11.5" font-weight="700" fill="#B8860B">n = 1 (−13.6 eV)</text>

  <line x1="120" y1="146" x2="120" y2="201" stroke="#2563EB" stroke-width="2" marker-end="url(#arrC21B)"/>
  <line x1="150" y1="104" x2="150" y2="201" stroke="#2563EB" stroke-width="2" marker-end="url(#arrC21B)"/>
  <line x1="180" y1="74" x2="180" y2="201" stroke="#2563EB" stroke-width="2" marker-end="url(#arrC21B)"/>
  <text x="150" y="224" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563EB">Lyman (UV) → n=1</text>

  <line x1="280" y1="104" x2="280" y2="143" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrC21)"/>
  <line x1="312" y1="74" x2="312" y2="143" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrC21)"/>
  <line x1="344" y1="46" x2="344" y2="143" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrC21)"/>
  <text x="312" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">Balmer (Visible) → n=2</text>

  <line x1="445" y1="74" x2="445" y2="101" stroke="#DC2626" stroke-width="2" marker-end="url(#arrC21)"/>
  <line x1="477" y1="46" x2="477" y2="101" stroke="#DC2626" stroke-width="2" marker-end="url(#arrC21)"/>
  <text x="461" y="125" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">Paschen (IR) → n=3</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Wavelength, Frequency & Energy)
A laser emits light of wavelength $\lambda = 620\text{ nm}$. Find its frequency ($\nu$) and photon energy in both Joules and electron-volts ($\text{eV}$).
**Solution:**
- Convert wavelength to metres: $\lambda = 620 \times 10^{-9}\text{ m} = 6.2 \times 10^{-7}\text{ m}$.
- Frequency: $\nu = \dfrac{c}{\lambda} = \dfrac{3.0 \times 10^8}{6.2 \times 10^{-7}} = \mathbf{4.84 \times 10^{14}\text{ Hz}}$.
- Energy in J: $E = h\nu = (6.626 \times 10^{-34})(4.84 \times 10^{14}) = \mathbf{3.21 \times 10^{-19}\text{ J}}$.
- Energy in eV (shortcut): $E = \dfrac{1240}{620} = \mathbf{2.0\text{ eV}}$.

#### Example 2 (Absolute Beginner Foundation — Protons, Neutrons & Isoelectronic Check)
Find the number of protons, neutrons, and electrons in $^{23}_{11}\text{Na}^+$, and name two species isoelectronic with it.
**Solution:**
- Protons $= Z = \mathbf{11}$.
- Neutrons $= A - Z = 23 - 11 = \mathbf{12}$.
- Electrons: neutral Na has $11$; charge $+1$ means **lost $1$ electron**, so $11 - 1 = \mathbf{10}$ electrons.
- Isoelectronic partners ($10\text{ e}^-$): $\text{Ne}$ ($10$), $\text{F}^-$ ($9+1=10$), $\text{O}^{2-}$ ($8+2=10$), $\text{Mg}^{2+}$ ($12-2=10$).

#### Example 3 (Application — Photoelectric Threshold & $\text{KE}_{\max}$)
A metal has work function $W_0 = 2.1\text{ eV}$. If light of wavelength $310\text{ nm}$ hits it, will electrons be ejected? If yes, find $\text{KE}_{\max}$ in eV.
**Solution:**
- Photon energy: $E = \dfrac{1240}{310} = 4.0\text{ eV}$.
- Since $E = 4.0\text{ eV} > W_0 = 2.1\text{ eV}$, electrons **ARE ejected**!
- Maximum kinetic energy: $\text{KE}_{\max} = E - W_0 = 4.0 - 2.1 = \mathbf{1.9\text{ eV}}$.

#### Example 4 (Application — Counting Photons from a Power Rating)
A $33.13\text{ W}$ bulb emits monochromatic light of wavelength $600\text{ nm}$. How many photons leave the bulb every second? ($h = 6.626 \times 10^{-34}\text{ J s}$)
**Solution:**
- Energy per second $= 33.13\text{ J}$.
- Energy of $1$ photon $= \dfrac{hc}{\lambda} = \dfrac{6.626 \times 10^{-34} \times 3 \times 10^8}{600 \times 10^{-9}} = 3.313 \times 10^{-19}\text{ J}$.
- Photons per second $= \dfrac{33.13}{3.313 \times 10^{-19}} = \mathbf{1.0 \times 10^{20}\text{ photons s}^{-1}}$.

#### Example 5 (JEE Main Level — Ratio of Work Functions & Kinetic Energies)
Two metals X and Y have work functions in the ratio $1 : 3$. When irradiated with $5.0\text{ eV}$ photons, their photoelectrons have $\text{KE}_{\max}$ in the ratio $2 : 1$. Find $W_X$ and $W_Y$.
**Solution:**
- Let $W_X = W$ and $W_Y = 3W$.
- $\text{KE}_X = 5 - W$, $\text{KE}_Y = 5 - 3W$.
- Given $\dfrac{5 - W}{5 - 3W} = 2 \implies 5 - W = 10 - 6W \implies 5W = 5 \implies W = 1.0\text{ eV}$.
- Therefore $W_X = \mathbf{1.0\text{ eV}}$ and $W_Y = \mathbf{3.0\text{ eV}}$.

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which region of the electromagnetic spectrum has the **highest energy per photon**?
   a) Microwave
   b) Infrared
   c) Ultraviolet
   d) Gamma rays

2. **[Conceptual]** The visible lines of the hydrogen emission spectrum belong to which series?
   a) Lyman
   b) Balmer
   c) Paschen
   d) Pfund

3. **[Conceptual]** Which species is **isoelectronic** with $\text{O}^{2-}$ ($Z$ of O $= 8$)?
   a) $\text{Na}$ ($Z=11$)
   b) $\text{F}^-$ ($Z=9$)
   c) $\text{Cl}^-$ ($Z=17$)
   d) $\text{O}^+$ ($Z=8$)

4. **[Conceptual]** If light of frequency **below** the threshold frequency ($\nu < \nu_0$) hits a metal plate and its brightness is doubled, the number of ejected electrons will:
   a) Double
   b) Quadruple
   c) Remain zero
   d) Decrease by half

5. **[Conceptual]** In the photoelectric effect, increasing the **intensity** (brightness) of light of fixed frequency $\nu > \nu_0$ increases:
   a) Work function
   b) Threshold frequency
   c) Maximum kinetic energy of electrons
   d) Photocurrent (electrons emitted per second)

6. **[Conceptual]** What is the energy (in eV) of a photon having wavelength $248\text{ nm}$?
   a) $2.5\text{ eV}$
   b) $5.0\text{ eV}$
   c) $10.0\text{ eV}$
   d) $12.4\text{ eV}$

7. **[Conceptual]** The "first line" of the **Lyman series** corresponds to the transition:
   a) $n = 2 \to n = 1$
   b) $n = 3 \to n = 2$
   c) $n = \infty \to n = 1$
   d) $n = 3 \to n = 1$

8. **[Conceptual]** Which statement about the **absorption spectrum** of hydrogen is true?
   a) It shows bright lines on a dark background
   b) It shows dark lines on a bright continuous background
   c) It has no relation to the emission spectrum
   d) It contains only a single line

9. **[Conceptual]** Two photons have wavelengths $\lambda_1 = 200\text{ nm}$ and $\lambda_2 = 800\text{ nm}$. The ratio of their energies $E_1 : E_2$ is:
   a) $1 : 4$
   b) $4 : 1$
   c) $1 : 2$
   d) $2 : 1$

10. **[Conceptual]** How many protons, neutrons, and electrons are in $^{37}_{17}\text{Cl}^-$?
    a) $17, 20, 17$
    b) $17, 20, 18$
    c) $17, 37, 18$
    d) $20, 17, 18$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** The wavelength of photon 'A' is $400\text{ nm}$. The frequency of photon 'B' is $10^{16}\text{ s}^{-1}$. The wave number of photon 'C' is $10^4\text{ cm}^{-1}$. The correct order of energy of these photons is:
    a) $C > B > A$
    b) $B > A > C$
    c) $A > B > C$
    d) $A > C > B$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** The work functions of two metals ($M_A$ and $M_B$) are in the $1 : 2$ ratio. When these metals are exposed to photons of energy $6\text{ eV}$, the kinetic energy of liberated electrons of $M_A : M_B$ is in the ratio of $2.642 : 1$. The work functions (in $\text{eV}$) of $M_A$ and $M_B$ are respectively:
    a) $1.4, 2.8$
    b) $2.3, 4.6$
    c) $1.5, 3.0$
    d) $3.1, 6.2$

13. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Identify the **INCORRECT** statements from the following:
    (A) Notation $^{24}\text{Mg}$ represents $24$ protons and $12$ neutrons.
    (B) Wavelength of a radiation of frequency $4.5 \times 10^{15}\text{ s}^{-1}$ is $6.7 \times 10^{-8}\text{ m}$.
    (C) One radiation has $\lambda_1 = 900\text{ nm}$ ($E_1$) and another has $\lambda_2 = 300\text{ nm}$ ($E_2$); $E_1 : E_2 = 3 : 1$.
    (D) Number of photons of light of wavelength $2000\text{ pm}$ that provides $1\text{ J}$ of energy is $1.006 \times 10^{16}$.
    a) B and C Only
    b) A and D Only
    c) A and C Only
    d) A and B Only

14. **[JEE Main 2025 Apr]** The threshold frequency of caesium is $5.16 \times 10^{14}\text{ Hz}$. Which statements are correct?
    (A) When Cs is inside a vacuum chamber with an ammeter and yellow light is focused on Cs, the ammeter shows current.
    (B) When brightness of yellow light is dimmed, the current is reduced.
    (C) When red light is used instead of yellow light, the current produced is higher.
    (D) When blue light is used, the ammeter shows current.
    (E) When white light is used, the ammeter shows current.
    a) A, D and E Only
    b) B, C and D Only
    c) A, C, D and E Only
    d) A, B, D and E Only

15. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Consider the following spectral lines for atomic hydrogen:
    (A) First line of Paschen series
    (B) Second line of Balmer series
    (C) Third line of Paschen series
    (D) Fourth line of Brackett series
    The correct arrangement in ascending order of energy is:
    a) $D < C < A < B$
    b) $D < A < C < B$
    c) $C < D < B < A$
    d) $A < B < C < D$

### Answer Key
1. d
2. b
3. b
4. c
5. d
6. b
7. a
8. b
9. b
10. b
11. b
12. b
13. c
14. d
15. b

### Step-by-Step Solutions
1. **d:** Gamma rays have the shortest wavelength and highest frequency, hence maximum photon energy ($E = h\nu$).
2. **b:** Transitions ending at $n_1 = 2$ (Balmer series) lie in the visible region.
3. **b:** $\text{O}^{2-}$ has $8 + 2 = 10$ electrons; $\text{F}^-$ has $9 + 1 = 10$ electrons.
4. **c:** Below threshold frequency ($\nu < \nu_0$), no single photon has enough energy to free an electron, regardless of brightness.
5. **d:** Higher intensity means more photons per second → more ejected electrons per second → higher photocurrent. ($\text{KE}_{\max}$ depends only on $\nu$.)
6. **b:** $E = \dfrac{1240}{248} = 5.0\text{ eV}$.
7. **a:** Lyman ends at $n_1 = 1$; the lowest-energy ("first") line starts right above it at $n_2 = 2$.
8. **b:** Atoms absorb specific wavelengths from white light, leaving dark gaps on a bright continuous spectrum.
9. **b:** $E \propto 1/\lambda \implies E_1/E_2 = \lambda_2/\lambda_1 = 800/200 = 4:1$.
10. **b:** $Z = 17$ protons; neutrons $= 37 - 17 = 20$; charge $-1$ adds one electron → $17 + 1 = 18$ electrons.
11. **b:** $E_A = \dfrac{hc}{400\times 10^{-9}} = 4.97 \times 10^{-19}\text{ J}$; $E_B = h(10^{16}) = 6.63 \times 10^{-18}\text{ J}$; $E_C = hc(10^6\text{ m}^{-1}) = 1.99 \times 10^{-19}\text{ J}$. Clearly $E_B > E_A > E_C$.
12. **b:** Let $W_A = W, W_B = 2W$. Then $\dfrac{6 - W}{6 - 2W} = 2.642 \implies 6 - W = 15.852 - 5.284W \implies 4.284W = 9.852 \implies W = 2.3\text{ eV}$. Thus $(W_A, W_B) = (2.3, 4.6)\text{ eV}$.
13. **c:** (A) is incorrect ($^{24}\text{Mg}$ has $12$ protons, $12$ neutrons, not $24$ protons). (C) is incorrect ($E_1/E_2 = 300/900 = 1:3$, not $3:1$). (B) gives $3\times 10^8/(4.5\times 10^{15}) = 6.67\times 10^{-8}\text{ m}$ (true); (D) gives $N = 2\times 10^{-9}/(6.626\times 10^{-34}\times 3\times 10^8) = 1.006\times 10^{16}$ (true).
14. **d:** $\lambda_{\text{th}} = c/\nu_0 = 581.4\text{ nm}$ (yellow border). Yellow, blue, and white light (contains blue/violet) all produce current (A, D, E true); dimming yellow reduces current (B true); red has longer wavelength/lower frequency, so zero current (C false).
15. **b:** Using $E = 13.6(1/n_1^2 - 1/n_2^2)$: (A) Paschen $4\to 3 = 13.6(7/144) \approx 0.66\text{ eV}$; (B) Balmer $4\to 2 = 13.6(3/16) = 2.55\text{ eV}$; (C) Paschen $6\to 3 = 13.6(1/12) \approx 1.13\text{ eV}$; (D) Brackett $8\to 4 = 13.6(3/64) \approx 0.64\text{ eV}$. Order: $D < A < C < B$.

---

## Topic 2.2: Bohr Model of the Hydrogen Atom

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine walking up a **staircase** versus walking up a **smooth ramp**. On a smooth ramp, you can stop at *any* height ($1.2\text{ m}, 1.23\text{ m}, 1.237\text{ m}$). On a staircase, you can ONLY stand on Step 1, Step 2, Step 3—never floating at Step 1.5! In 1913, Niels Bohr solved the mystery of why electrons don't crash into the nucleus by treating an atom's energy levels like a **staircase of fixed circular tracks** ($n = 1, 2, 3 \dots$). While riding calmly on Step $n$, the electron loses zero energy. To climb up to a higher step, it *absorbs* the exact energy gap; to drop down, it *emits* a single photon matching that exact gap!

#### Step-by-Step Concept Mechanism (With Clear Derivations)
Bohr's model works for **one-electron (hydrogen-like) species ONLY**: $\text{H}$ ($Z=1$), $\text{He}^+$ ($Z=2$), $\text{Li}^{2+}$ ($Z=3$), $\text{Be}^{3+}$ ($Z=4$).

1. **Bohr's 3 Key Postulates:**
   - **Stationary orbits:** Electron moves in fixed circular orbits around the nucleus ($+Ze$) **without radiating energy**.
   - **Quantization of angular momentum:** Only orbits whose angular momentum is a whole multiple of $\dfrac{h}{2\pi}$ are allowed:
     $$mvr = \frac{nh}{2\pi} \qquad (n = 1, 2, 3, \dots)$$
   - **Frequency rule for jumps:** Energy is absorbed/emitted ONLY when jumping between orbits:
     $$\Delta E = |E_2 - E_1| = h\nu$$
2. **Step-by-Step Derivation of Radius ($r_n$) and Velocity ($v_n$):**
   For circular motion, electrostatic pull = centripetal force:
   $$\frac{kZe^2}{r^2} = \frac{mv^2}{r} \implies mv^2 = \frac{kZe^2}{r} \quad \text{--- (Eq. 1)}$$
   From angular momentum quantization:
   $$v = \frac{nh}{2\pi mr} \quad \text{--- (Eq. 2)}$$
   Substitute Eq. 2 into Eq. 1:
   $$m\left(\frac{n^2 h^2}{4\pi^2 m^2 r^2}\right) = \frac{kZe^2}{r} \implies r_n = \frac{n^2 h^2}{4\pi^2 m k Z e^2} = a_0 \frac{n^2}{Z}$$
   - **Bohr radius:** $a_0 = 0.529\text{ \AA} = 52.9\text{ pm}$.
   - **Scaling rule:** $r_n \propto \dfrac{n^2}{Z}$ (bigger $n$ = larger orbit; bigger nuclear charge $Z$ = pulls orbit tighter!).
   Plug $r_n$ back into Eq. 2 to get speed:
   $$v_n = \frac{2\pi k Z e^2}{nh} = 2.18 \times 10^6\,\frac{Z}{n}\text{ m s}^{-1}$$
   - **Scaling rule:** $v_n \propto \dfrac{Z}{n}$ (stronger nucleus pulls electron faster; inner orbits spin faster!). Notice $v_n \cdot n \propto Z$ (NOT $Z^2$!).
3. **Step-by-Step Derivation of Total Energy ($E_n$):**
   - Kinetic energy: $\text{KE} = \dfrac{1}{2}mv^2 = +\dfrac{kZe^2}{2r}$ (always **positive**!).
   - Potential energy: $\text{PE} = -\dfrac{kZe^2}{r}$ (always **negative** — zero at $r = \infty$!).
   - Total energy:
     $$E_n = \text{KE} + \text{PE} = -\frac{kZe^2}{2r_n} = -\frac{2\pi^2 m k^2 Z^2 e^4}{n^2 h^2}$$
   - Plugging in constants:
     $$E_n = -13.6\,\frac{Z^2}{n^2}\text{ eV/atom} = -2.18 \times 10^{-18}\,\frac{Z^2}{n^2}\text{ J/atom} = -1312\,\frac{Z^2}{n^2}\text{ kJ mol}^{-1}$$
   - **Golden Energy Ratio (Virial Theorem):**
     $$\text{KE} = -E_n, \qquad \text{PE} = 2E_n, \qquad \text{PE} = -2\,\text{KE}$$
   - **Why is energy NEGATIVE?** Zero energy means the electron escaped completely ($n = \infty$). Inside the atom, the electron is trapped—lower (more negative) energy = *tighter*, more stable! So as $n$ increases, $E_n$ becomes *less negative* (energy **INCREASES** and reaches its maximum of $0$ at $n = \infty$!).
4. **Excitation State Naming & Maximum Spectral Lines:**
   - **Ground state:** $n = 1$.
   - **1st excited state:** $n = 2$ (NOT $n=1$!).
   - **2nd excited state:** $n = 3$; **$k$-th excited state:** $n = k + 1$.
   - **Ionization energy** from ground state of H-like ion: $\text{IE} = 13.6\,Z^2\text{ eV}$.
   - **Max spectral lines** when a group of atoms drops from $n_2$ down to $n_1$:
     $$N_{\max} = \frac{\Delta n(\Delta n + 1)}{2}, \qquad \Delta n = n_2 - n_1$$
5. **Key Scaling Laws (Checked Often in JEE!):**
   - Time period: $T_n = \dfrac{2\pi r_n}{v_n} \propto \dfrac{n^3}{Z^2}$.
   - Revolution frequency: $f_n = \dfrac{1}{T_n} \propto \dfrac{Z^2}{n^3}$.
   - Coulomb force: $F_n = \dfrac{kZe^2}{r_n^2} \propto \dfrac{Z^3}{n^4}$.
6. **Limitations of Bohr's Model (Must Memorize!):**
   - Fails completely for **multi-electron atoms/ions** (even $\text{He}$ or $\text{Li}^+$ with 2 electrons!).
   - Could not explain **Zeeman effect** (line splitting in a magnetic field) or **Stark effect** (splitting in an electric field).
   - Could not explain **fine structure** (closely spaced doublets in H spectrum).
   - Assumed fixed exact paths ($r$ and $v$ known simultaneously), which **violates Heisenberg's uncertainty principle** and contradicts the modern quantum mechanical cloud model!
   - Could not explain chemical bond formation / molecular shapes.

#### Formulas, Reactions, Symbols & Conditions
- $r_n = 0.529\,\dfrac{n^2}{Z}\text{ \AA} = a_0\dfrac{n^2}{Z}$ ($a_0 = 52.9\text{ pm}$).
- $v_n = 2.18 \times 10^6\,\dfrac{Z}{n}\text{ m s}^{-1}$.
- $E_n = -13.6\,\dfrac{Z^2}{n^2}\text{ eV} = -2.18 \times 10^{-18}\,\dfrac{Z^2}{n^2}\text{ J}$.
- $\text{KE} = -E_n$, $\text{PE} = 2E_n$.
- $mvr = \dfrac{nh}{2\pi}$; $N_{\text{lines}} = \dfrac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$.
- **Condition:** Strictly **one-electron species** ($\text{H}, \text{He}^+, \text{Li}^{2+}, \text{Be}^{3+}$).

#### Common Mistakes & Traps
- **Dropping the minus sign on $E_n$:** Remember $E_n$ is ALWAYS negative! Saying $E = +2.18\times 10^{-18}\text{ J}$ for a bound orbit is **FALSE**.
- **Saying $n=1$ is the "first excited state":** No! $n=1$ is the **ground state**; $n=2$ is the **1st excited state**; $n=6$ is the **5th excited state**.
- **Confusing $\text{Li}^+$ with $\text{Li}^{2+}$:** $\text{Li}$ has $3$ electrons → $\text{Li}^+$ has **$2$** electrons (Bohr FAILS!), $\text{Li}^{2+}$ has **$1$** electron (Bohr WORKS!).
- **Thinking $E_n$ is maximum at $n=1$ or $r=a_0$:** Total energy is *minimum* ($-13.6\text{ eV}$) at $n=1$ and **maximum ($0\text{ eV}$) at $r = \infty$**.
- **Erg-to-Joule trap:** $1\text{ erg} = 10^{-7}\text{ J}$, so $R_H = 2.18\times 10^{-11}\text{ erg} = 2.18\times 10^{-18}\text{ J}$.

#### JEE Main Speed Shortcuts
- **Hydrogen Energy Staircase:** Memorize $E_1 = -13.6$, $E_2 = -3.4$, $E_3 = -1.51$, $E_4 = -0.85\text{ eV}$. Then any gap is instant subtraction! ($n=2\to 1 = 10.2\text{ eV}$, $n=3\to 2 = 1.89\text{ eV}$, $n=4\to 2 = 2.55\text{ eV}$.)
- **Matching Spectra Shortcut:** Transition $n_2\to n_1$ in ion $Z$ has the exact same $\lambda$ as $n_2/Z \to n_1/Z$ in H! Example: $\text{He}^+$ ($Z=2$) $4\to 2$ equals H ($Z=1$) $2\to 1$!
- **Per-Mole Conversion Shortcut:** $1\text{ eV/atom} \approx 96.5\text{ kJ mol}^{-1}$ ($13.6\text{ eV} \approx 1312\text{ kJ mol}^{-1}$).

#### Diagrams

<svg viewBox="0 0 680 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Bohr Circular Orbits &amp; Scaling Laws (r_n ∝ n², v_n ∝ Z/n, E_n ∝ −Z²/n²)</text>
  <circle cx="170" cy="126" r="88" fill="none" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,3"/>
  <circle cx="170" cy="126" r="56" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <circle cx="170" cy="126" r="28" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <circle cx="170" cy="126" r="10" fill="#DC2626"/>
  <text x="170" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">+Z</text>
  <circle cx="198" cy="126" r="4.5" fill="#0F9D58"/>
  <text x="206" y="122" font-size="10" font-weight="700" fill="#0F9D58">n=1 (r=a0)</text>
  <circle cx="170" cy="70" r="4.5" fill="#2563EB"/>
  <text x="180" y="66" font-size="10" font-weight="700" fill="#2563EB">n=2 (4a0)</text>
  <text x="170" y="34" text-anchor="middle" font-size="10" fill="#64748B">n=3 (9a0)</text>

  <rect x="330" y="46" width="325" height="162" rx="10" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="492" y="69" text-anchor="middle" font-size="12.5" font-weight="700" fill="#B8860B">Hydrogen Atom Exact Values</text>
  <text x="350" y="94" font-size="11.5" fill="currentColor">n = 1:  r = 0.529 Å  |  E = −13.6 eV</text>
  <text x="350" y="116" font-size="11.5" fill="currentColor">n = 2:  r = 2.116 Å  |  E = −3.40 eV  (KE=+3.4, PE=−6.8)</text>
  <text x="350" y="138" font-size="11.5" fill="currentColor">n = 3:  r = 4.761 Å  |  E = −1.51 eV</text>
  <text x="350" y="160" font-size="11.5" fill="currentColor">n = ∞:  r = ∞        |  E = 0 eV  (Free electron)</text>
  <text x="492" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">mvr = nh/2π  |  Works ONLY for 1-e⁻ species!</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Radius of an Orbit)
Find the radius of the 3rd Bohr orbit of the hydrogen atom ($Z=1$) and the 2nd orbit of $\text{He}^+$ ($Z=2$) in terms of $a_0$.
**Solution:**
- Formula: $r_n = a_0 \dfrac{n^2}{Z}$.
- For H ($n=3, Z=1$): $r_3 = a_0 \dfrac{3^2}{1} = \mathbf{9a_0}$.
- For $\text{He}^+$ ($n=2, Z=2$): $r_2 = a_0 \dfrac{2^2}{2} = \mathbf{2a_0}$.

#### Example 2 (Absolute Beginner Foundation — KE and PE from Total Energy)
In the 2nd orbit of hydrogen, total energy is $E_2 = -3.4\text{ eV}$. Find its kinetic energy (KE) and potential energy (PE).
**Solution:**
- $\text{KE} = -E_2 = -(-3.4) = \mathbf{+3.4\text{ eV}}$.
- $\text{PE} = 2E_2 = 2(-3.4) = \mathbf{-6.8\text{ eV}}$.
- Check: $\text{KE} + \text{PE} = 3.4 + (-6.8) = -3.4\text{ eV}$. Correct!

#### Example 3 (Application — Ionization Energy of $\text{Li}^{2+}$)
Calculate the minimum energy required (in eV) to remove the electron from the ground state of $\text{Li}^{2+}$ ($Z=3$).
**Solution:**
- Ground state ($n=1$) energy: $E_1 = -13.6 \times \dfrac{3^2}{1^2} = -13.6 \times 9 = -122.4\text{ eV}$.
- To remove it ($n = \infty, E = 0$): $\text{IE} = 0 - (-122.4) = \mathbf{122.4\text{ eV}}$.

#### Example 4 (Application — Counting Maximum Spectral Lines)
A sample of hydrogen atoms is excited to the $n = 5$ state. How many maximum different spectral lines can be emitted as electrons return to the ground state ($n = 1$)?
**Solution:**
- $\Delta n = n_2 - n_1 = 5 - 1 = 4$.
- $N_{\max} = \dfrac{4(4 + 1)}{2} = \dfrac{20}{2} = \mathbf{10\text{ lines}}$.

#### Example 5 (JEE Main Level — Ratio of Revolution Frequencies)
Calculate the ratio of revolution frequency of an electron in the 1st orbit of $\text{He}^+$ ($Z=2, n=1$) to the 2nd orbit of hydrogen ($Z=1, n=2$).
**Solution:**
- Since $f_n \propto \dfrac{Z^2}{n^3}$:
  $$\frac{f(\text{He}^+, n=1)}{f(\text{H}, n=2)} = \frac{2^2 / 1^3}{1^2 / 2^3} = \frac{4}{1/8} = \mathbf{32 : 1}$$

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Bohr's atomic model can accurately explain the spectrum of:
   a) $\text{He}$ atom
   b) $\text{Li}^+$ ion
   c) $\text{Be}^{3+}$ ion
   d) $\text{Na}$ atom

2. **[Conceptual]** The angular momentum of an electron in the 4th Bohr orbit is:
   a) $h/\pi$
   b) $2h/\pi$
   c) $4h/\pi$
   d) $h/(2\pi)$

3. **[Conceptual]** In a hydrogen atom, the ratio of the radii of the 2nd orbit to the 1st orbit ($r_2 : r_1$) is:
   a) $1 : 2$
   b) $2 : 1$
   c) $4 : 1$
   d) $1 : 4$

4. **[Conceptual]** As the principal quantum number $n$ increases from $1$ to $4$, the total energy $E_n$ of an electron in hydrogen:
   a) Decreases (becomes more negative)
   b) Increases (becomes less negative)
   c) Remains constant
   d) Becomes infinite

5. **[Conceptual]** The ratio $\text{PE} / \text{KE}$ for an electron in any Bohr orbit is:
   a) $-1$
   b) $+2$
   c) $-2$
   d) $-1/2$

6. **[Conceptual]** Splitting of atomic spectral lines in the presence of a **magnetic field** is called the:
   a) Photoelectric effect
   b) Zeeman effect
   c) Stark effect
   d) Tyndall effect

7. **[Conceptual]** The velocity of an electron in the 1st Bohr orbit of $\text{He}^+$ ($Z=2$) compared to the 1st orbit of H ($Z=1$) is:
   a) Half as fast
   b) Equal
   c) Twice as fast
   d) Four times as fast

8. **[Conceptual]** What is the energy of the **ground state** ($n=1$) of $\text{He}^+$ ($Z=2$)?
   a) $-13.6\text{ eV}$
   b) $-27.2\text{ eV}$
   c) $-54.4\text{ eV}$
   d) $-6.8\text{ eV}$

9. **[Conceptual]** Maximum number of spectral lines emitted when electrons jump from $n = 4$ to $n = 1$ in hydrogen gas is:
   a) $3$
   b) $4$
   c) $6$
   d) $10$

10. **[Conceptual]** The **2nd excited state** of a hydrogen atom corresponds to:
    a) $n = 1$
    b) $n = 2$
    c) $n = 3$
    d) $n = 4$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Which statement regarding the energy of the stationary state is **true** in the following one-electron systems?
    a) $+2.18 \times 10^{-18}\text{ J}$ for second orbit of $\text{He}^+$ ion
    b) $-2.18 \times 10^{-18}\text{ J}$ for third orbit of $\text{Li}^{2+}$ ion
    c) $-1.09 \times 10^{-18}\text{ J}$ for second orbit of $\text{H}$ atom
    d) $+8.72 \times 10^{-18}\text{ J}$ for first orbit of $\text{He}^+$ ion

12. **[JEE Main 2026 Jan — 24 Jan Shift 2]** The wavelength of the spectral line obtained in the spectrum of $\text{Li}^{2+}$ ion ($Z=3$), when the transition takes place between two levels whose sum is $4$ and difference is $2$, is: ($R_H = 1.097 \times 10^7\text{ m}^{-1}$)
    a) $1.14 \times 10^{-7}\text{ cm}$
    b) $1.14 \times 10^{-6}\text{ cm}$
    c) $2.28 \times 10^{-7}\text{ cm}$
    d) $2.28 \times 10^{-6}\text{ cm}$

13. **[JEE Main 2026 Jan — 22 Jan Shift 2]** The energy of the first (lowest-energy) Balmer line of H atom is $x\text{ J}$. The energy (in J) of the second Balmer line of H atom is:
    a) $1.35x$
    b) $2x$
    c) $x^2$
    d) $x / 1.35$

14. **[JEE Main 2026 Jan — 22 Jan Shift 1]** The energy required by electrons in the first Bohr orbit of hydrogen atom to be excited to the second Bohr orbit (in $\text{J mol}^{-1}$) is: (Given: $R_H = 2.18 \times 10^{-11}\text{ ergs}$)
    a) $9.835 \times 10^{12}$
    b) $1.635 \times 10^{-18}$
    c) $1.635 \times 10^{-11}$
    d) $9.835 \times 10^5$

15. **[JEE Main 2025 Apr]** According to Bohr's model of hydrogen atom, which statement is **incorrect**?
    a) Radius of 3rd orbit is nine times larger than that of 1st orbit.
    b) Radius of 8th orbit is four times larger than that of 4th orbit.
    c) Radius of 6th orbit is three times larger than that of 4th orbit.
    d) Radius of 4th orbit is four times larger than that of 2nd orbit.

### Answer Key
1. c
2. b
3. c
4. b
5. c
6. b
7. c
8. c
9. c
10. c
11. b
12. b
13. a
14. d
15. c

### Step-by-Step Solutions
1. **c:** Only $\text{Be}^{3+}$ ($Z=4, 4-3=1\text{ e}^-$) is a one-electron species. $\text{He}$ and $\text{Li}^+$ each have $2$ electrons.
2. **b:** $mvr = \dfrac{nh}{2\pi} = \dfrac{4h}{2\pi} = \dfrac{2h}{\pi}$.
3. **c:** $r_n \propto n^2 \implies r_2/r_1 = 2^2/1^2 = 4:1$.
4. **b:** $E_1 = -13.6\text{ eV}$, $E_4 = -0.85\text{ eV}$. Since $-0.85 > -13.6$, energy **increases** with $n$.
5. **c:** $\text{PE} = 2E_n$ and $\text{KE} = -E_n$, so $\text{PE}/\text{KE} = -2$.
6. **b:** Magnetic field splitting = **Zeeman effect**; electric field splitting = Stark effect.
7. **c:** $v_n \propto Z/n \implies v(\text{He}^+)/v(\text{H}) = 2/1 = 2$.
8. **c:** $E_1 = -13.6 \times 2^2/1^2 = -54.4\text{ eV}$.
9. **c:** $\Delta n = 4 - 1 = 3 \implies N = 3(4)/2 = 6$ lines.
10. **c:** Ground state $= 1$, 1st excited $= 2$, **2nd excited $= 3$**.
11. **b:** Using $E_n = -2.18 \times 10^{-18} \dfrac{Z^2}{n^2}\text{ J}$: for $\text{Li}^{2+}$ ($Z=3$) in $n=3$: $E_3 = -2.18 \times 10^{-18} \times \dfrac{9}{9} = -2.18 \times 10^{-18}\text{ J}$. (Options a & d have wrong positive signs; c gives $-0.545\times 10^{-18}\text{ J}$.)
12. **b:** $n_2 + n_1 = 4$ and $n_2 - n_1 = 2 \implies n_2 = 3, n_1 = 1$. $\dfrac{1}{\lambda} = 1.097\times 10^7 \times 3^2 \times \left(1 - \dfrac{1}{9}\right) = 8.776 \times 10^7\text{ m}^{-1} \implies \lambda = 1.139 \times 10^{-8}\text{ m} = 1.14 \times 10^{-6}\text{ cm}$.
13. **a:** $E_1 = 13.6\left(\dfrac{1}{4} - \dfrac{1}{9}\right) = 13.6\left(\dfrac{5}{36}\right) = x$; $E_2 = 13.6\left(\dfrac{1}{4} - \dfrac{1}{16}\right) = 13.6\left(\dfrac{3}{16}\right)$. Ratio $\dfrac{E_2}{E_1} = \dfrac{3/16}{5/36} = \dfrac{108}{80} = 1.35 \implies E_2 = 1.35x$.
14. **d:** $R_H = 2.18\times 10^{-11}\text{ erg} = 2.18\times 10^{-18}\text{ J}$. Per atom: $\Delta E = R_H(1 - 1/4) = 0.75 \times 2.18\times 10^{-18} = 1.635\times 10^{-18}\text{ J}$. Per mole: $1.635\times 10^{-18} \times 6.022\times 10^{23} \approx 9.85\times 10^5\text{ J mol}^{-1}$ (closest option: $9.835\times 10^5$).
15. **c:** $r \propto n^2 \implies r_6/r_4 = (6/4)^2 = 9/4 = 2.25$, NOT $3$! (Options a: $9$, b: $4$, d: $4$ are all correct.)

---

## Topic 2.3: Dual Nature of Matter (de Broglie) & Heisenberg Uncertainty Principle

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
You just saw that light (a wave) can also act like tiny bullets (photons). In 1924, Louis de Broglie flipped the question around: **"If a wave can act like a particle, can a moving particle (like an electron—or even a cricket ball!) act like a wave?"** The answer is **YES!** Every moving object has a wavelength. Why don't you see a thrown cricket ball wiggle like a wave? Because a ball is way too heavy, so its wavelength is tinier than $10^{-34}\text{ m}$ (completely invisible!). An electron is ultra-light ($9.1\times 10^{-31}\text{ kg}$), so its wave nature takes over inside an atom!

Now imagine trying to take a crisp photo of a buzzing mosquito in total darkness. If you shine a super-gentle, long-wavelength flash, the mosquito looks blurry (bad **position**). If you hit it with a harsh, short-wavelength flash to see its exact spot, the flash knocks the mosquito sideways and changes its speed (bad **momentum**)! Werner Heisenberg proved this isn't a flaw in our cameras—it is a fundamental law of nature: for tiny particles like electrons, you can **never** know both exact **position** and exact **velocity/momentum** at the same instant!

#### Step-by-Step Concept Mechanism
1. **de Broglie's Equation (1924):**
   $$\lambda = \frac{h}{p} = \frac{h}{mv} = \frac{h}{\sqrt{2m\,\text{KE}}}$$
   - For a particle of charge $q$ accelerated from rest through voltage $V$, $\text{KE} = qV$:
     $$\lambda = \frac{h}{\sqrt{2mqV}}$$
   - **Handy electron shortcut:** $\lambda_e(\text{\AA}) \approx \dfrac{12.27}{\sqrt{V\text{ (volts)}}}$.
   - **$\lambda$ vs $p$ graph:** Since $\lambda p = h$ (constant), plotting $\lambda$ against $p$ gives a **rectangular hyperbola** (curves down smoothly, never hits zero).
   - **Note for photons too:** $p = h/\lambda$, so equal momentum $\implies$ equal wavelength! Decreasing $\lambda$ **increases** both momentum and energy!
2. **How de Broglie Explained Bohr's Quantized Orbits:**
   An electron wave wrapping around a circular orbit can survive *without cancelling itself* only if a **whole number of waves** fit around the circumference:
   $$2\pi r_n = n\lambda \implies 2\pi r_n = n\left(\frac{h}{mv}\right) \implies mvr_n = \frac{nh}{2\pi}$$
   That derives Bohr's mysterious postulate in one line!
   - Plug $r_n = n^2 a_0 / Z$:
     $$\lambda_n = \frac{2\pi r_n}{n} = \frac{2\pi n a_0}{Z}$$
     So for hydrogen ($Z=1$): in $n=1$, $\lambda = 2\pi a_0$; in $n=2$, $\lambda = 4\pi a_0$; in $n=3$, $\lambda = 6\pi a_0$; in $n=4$, $\lambda = 8\pi a_0$!
3. **Heisenberg's Uncertainty Principle (1927):**
   It is impossible to measure simultaneously, with exact precision, both the **position ($x$)** and **linear momentum ($p = mv$)** of a microscopic particle:
   $$\Delta x \cdot \Delta p \ge \frac{h}{4\pi} \implies \Delta x \cdot \Delta v \ge \frac{h}{4\pi m}$$
   - **Equal-uncertainty special case ($\Delta x = \Delta p$):**
     $$(\Delta p)^2 \ge \frac{h}{4\pi} \implies \Delta p \ge \frac{1}{2}\sqrt{\frac{h}{\pi}} \implies \Delta v \ge \frac{1}{2m}\sqrt{\frac{h}{\pi}}$$
   - **Why Bohr's model fails here:** Saying an electron sits at *exact* radius $r = 0.529\text{ \AA}$ ($\Delta x = 0$) with *exact* speed $2.18\times 10^6\text{ m/s}$ ($\Delta v = 0$) violates $\Delta x \cdot \Delta p \ge h/4\pi$! Therefore, we replace sharp circular orbits with 3D probability clouds called **orbitals**.

#### Formulas, Reactions, Symbols & Conditions
- $\lambda = \dfrac{h}{mv} = \dfrac{h}{p} = \dfrac{h}{\sqrt{2m\,\text{KE}}} = \dfrac{h}{\sqrt{2mqV}}$
  - $h = 6.626 \times 10^{-34}\text{ J s}$.
  - $m$: mass in **$\text{kg}$** (convert $\text{g} \to 10^{-3}\text{ kg}$!).
  - $m_e = 9.1 \times 10^{-31}\text{ kg}$, $e = 1.6 \times 10^{-19}\text{ C}$.
- Standing wave condition in Bohr orbit: $2\pi r_n = n\lambda \implies \lambda = 2\pi n a_0 / Z$ (number of de Broglie waves in $n$-th orbit $= n$).
- $\Delta x \cdot \Delta p \ge \dfrac{h}{4\pi}$ or $\Delta x \cdot (m\,\Delta v) \ge \dfrac{h}{4\pi}$ (keep $\Delta x$ in $\text{m}$, $\Delta v$ in $\text{m s}^{-1}$, $m$ in $\text{kg}$).
- **Note:** If percentage uncertainty is given (say $0.02\%$), compute $\Delta v = v \times \dfrac{0.02}{100}$ first!

#### Common Mistakes & Traps
- **Forgetting to convert grams to kg:** A $10\text{ g}$ ball is $m = 10^{-2}\text{ kg}$, NOT $10\text{ kg}$! Using grams shifts your answer by $10^3$.
- **Forgetting factor of `4` in $h/(4\pi)$:** Using $h/(2\pi)$ instead of $h/(4\pi)$ doubles your answer!
- **Confusing $\Delta v = 5\%$ with $\Delta v = 5\text{ m/s}$:** Always multiply speed $v$ by $5/100$ first!
- **Using $2\pi r_n / n$ wrongly:** Remember $r_n = n^2 a_0$, so $\lambda = 2\pi n^2 a_0 / n = \mathbf{2\pi n a_0}$ (linear in $n$, NOT $n^2$!).
- **Thinking uncertainty applies only to electrons:** The equation holds for *every* object—it just happens to be negligible for heavy macroscopic objects like cricket balls!

#### JEE Main Speed Shortcuts
- **Electron Constant $\dfrac{h}{4\pi m_e}$:** Memorize $\dfrac{6.626 \times 10^{-34}}{4\pi \times 9.1 \times 10^{-31}} \approx \mathbf{5.8 \times 10^{-5}\text{ m}^2\text{ s}^{-1}}$. (Check: inside a $10^{-15}\text{ m}$ nucleus, $\Delta v \approx 58\times 10^9\text{ m s}^{-1}$ — faster than light! Proves electrons CANNOT live inside the nucleus!)
- **Electron Voltage Shortcut:** $\lambda_e = \dfrac{12.3}{\sqrt{V}}\text{ \AA}$. At $V = 40000\text{ V}$ ($\sqrt{40000} = 200$), $\lambda = 12.3/200 = 0.0615\text{ \AA} = 6.15\text{ pm}$ in 3 seconds!
- **Same Potential Scaling:** $\lambda \propto \dfrac{1}{\sqrt{mq}}$! Same charge $\implies \lambda_1/\lambda_2 = \sqrt{m_2/m_1}$.

#### Diagrams

<svg viewBox="0 0 680 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrC23" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Wave-Particle Duality: λ vs p Graph &amp; Standing Wave in n = 3 Orbit</text>
  <line x1="60" y1="184" x2="290" y2="184" stroke="currentColor" stroke-width="1.6" marker-end="url(#arrC23)"/>
  <line x1="60" y1="184" x2="60" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#arrC23)"/>
  <text x="292" y="198" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">Momentum (p)</text>
  <text x="48" y="48" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">λ</text>
  <path d="M 78 52 Q 112 132 276 168" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <text x="195" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563EB">λ = h / p</text>
  <text x="195" y="128" text-anchor="middle" font-size="10.5" fill="#64748B">(Rectangular Hyperbola)</text>

  <circle cx="500" cy="120" r="64" fill="none" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,4"/>
  <path d="M 564 120 Q 570 92 544 76 Q 528 54 500 56 Q 470 50 456 76 Q 430 92 436 120 Q 430 148 456 164 Q 470 190 500 184 Q 528 190 544 164 Q 570 148 564 120" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <circle cx="500" cy="120" r="6" fill="#DC2626"/>
  <text x="500" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">2πr = nλ (Constructive Standing Wave)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — de Broglie Wavelength of a Ball vs. Electron)
Calculate the de Broglie wavelength of a $0.1\text{ kg}$ cricket ball thrown at $33.13\text{ m s}^{-1}$ ($h = 6.626 \times 10^{-34}\text{ J s}$).
**Solution:**
$$\lambda = \frac{h}{mv} = \frac{6.626 \times 10^{-34}}{0.1 \times 33.13} = \mathbf{2.0 \times 10^{-34}\text{ m}}$$
That is billions of billions of times smaller than a nucleus—explaining why we never see cricket balls act like waves!

#### Example 2 (Absolute Beginner Foundation — Standing Waves in Orbit)
How many full de Broglie wavelengths fit around the 4th Bohr orbit of hydrogen, and what is $\lambda$ in terms of $a_0$?
**Solution:**
- Number of full wavelengths $= n = \mathbf{4}$.
- Radius of 4th orbit $r_4 = 4^2 a_0 = 16a_0$.
- $2\pi r_4 = 4\lambda \implies 2\pi(16a_0) = 4\lambda \implies \lambda = \mathbf{8\pi a_0}$.

#### Example 3 (Application — Accelerated Electron Wavelength)
An electron is accelerated from rest through a potential difference of $100\text{ V}$. Find its de Broglie wavelength in $\text{\AA}$.
**Solution:**
- Shortcut: $\lambda = \dfrac{12.27}{\sqrt{V}}\text{ \AA} = \dfrac{12.27}{\sqrt{100}} = \mathbf{1.23\text{ \AA}}$ ($123\text{ pm}$).

#### Example 4 (Application — Heisenberg Uncertainty with Percentage Error)
An electron moves at $3.0 \times 10^6\text{ m s}^{-1}$ with a speed uncertainty of $0.1\%$. Calculate the minimum uncertainty in its position ($m_e = 9.1 \times 10^{-31}\text{ kg}$).
**Solution:**
- $\Delta v = (3.0 \times 10^6) \times \dfrac{0.1}{100} = 3.0 \times 10^3\text{ m s}^{-1}$.
- $\Delta x \ge \dfrac{h}{4\pi m_e \Delta v} \approx \dfrac{5.8 \times 10^{-5}}{3.0 \times 10^3} = \mathbf{1.93 \times 10^{-8}\text{ m}}$ ($19.3\text{ nm}$).

#### Example 5 (JEE Main Level — Photoelectric + de Broglie Combined)
Light of wavelength $248\text{ nm}$ strikes a metal of work function $3.0\text{ eV}$. Find the de Broglie wavelength (in $\text{\AA}$) of the fastest emitted photoelectron.
**Solution:**
- Photon energy: $E = \dfrac{1240}{248} = 5.0\text{ eV}$.
- $\text{KE}_{\max} = 5.0 - 3.0 = 2.0\text{ eV}$.
- Since $\text{KE} = eV$, the electron effectively accelerated through $V = 2.0\text{ V}$!
- $\lambda = \dfrac{12.27}{\sqrt{2}} = \dfrac{12.27}{1.414} = \mathbf{8.68\text{ \AA}}$ ($\approx 9\text{ \AA}$).

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** The shape of the graph plotting de Broglie wavelength ($\lambda$) against linear momentum ($p$) is a:
   a) Straight line through the origin
   b) Parabola
   c) Rectangular hyperbola
   d) Horizontal line

2. **[Conceptual]** If the kinetic energy of a particle is quadrupled ($4\times$), its de Broglie wavelength becomes:
   a) $4\times$
   b) $2\times$
   c) $1/2$
   d) $1/4$

3. **[Conceptual]** An electron, a proton, and an $\alpha$-particle all have the **same kinetic energy**. Which has the **longest** de Broglie wavelength?
   a) Electron
   b) Proton
   c) $\alpha$-particle
   d) All three are equal

4. **[Conceptual]** The number of complete de Broglie waves formed in the 5th Bohr orbit of hydrogen is:
   a) $2.5$
   b) $5$
   c) $10$
   d) $25$

5. **[Conceptual]** Heisenberg's uncertainty principle states $\Delta x \cdot \Delta p \ge$:
   a) $h$
   b) $h / \pi$
   c) $h / (2\pi)$
   d) $h / (4\pi)$

6. **[Conceptual]** If the position of an electron is measured with **zero** uncertainty ($\Delta x = 0$), the uncertainty in its velocity becomes:
   a) Zero
   b) Equal to $c$
   c) Infinite
   d) Equal to $h$

7. **[Conceptual]** Two photons have equal linear momenta. Which property must also be equal?
   a) Their wavelengths
   b) Their speeds only (not $\lambda$)
   c) Only in vacuum, never in water
   d) Their rest masses

8. **[Conceptual]** If the wavelength of a photon is **decreased**, then its momentum and energy will:
   a) Both decrease
   b) Both increase
   c) Momentum increases, energy decreases
   d) Remain unchanged

9. **[Conceptual]** Why can Heisenberg's uncertainty principle be ignored for a moving car?
   a) Cars do not obey physics
   b) Cars have zero momentum
   c) Car mass $m$ is huge, making $h/(4\pi m)$ negligibly tiny
   d) Cars have zero wavelength

10. **[Conceptual]** A proton and a deuteron ($m_d = 2m_p$, same charge) are accelerated through the same voltage $V$. The ratio $\lambda_p / \lambda_d$ is:
    a) $1 : \sqrt{2}$
    b) $\sqrt{2} : 1$
    c) $2 : 1$
    d) $1 : 2$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Two positively charged particles $m_1$ ($1\text{ amu}$) and $m_2$ ($4\text{ amu}$) carrying equal charge have been accelerated across the same potential difference of $200\text{ keV}$. The de Broglie wavelength of $m_1$ is $x$ times that of $m_2$. The nearest-integer value of $x$ is:
    a) $1$
    b) $2$
    c) $3$
    d) $4$

12. **[JEE Main 2025 Jan]** Statement (I): It is impossible to specify simultaneously with arbitrary precision both the linear momentum and the position of a particle. Statement (II): If $\Delta x = \Delta p$ for an electron, then $\Delta v \ge \dfrac{1}{2m}\sqrt{\dfrac{h}{\pi}}$. Choose the correct option:
    a) Statement I is false but Statement II is true
    b) Both Statement I and Statement II are false
    c) Both Statement I and Statement II are true
    d) Statement I is true but Statement II is false

13. **[JEE Main 2024 Apr — 09 Apr Shift 2]** Based on Heisenberg's uncertainty principle, the uncertainty in velocity of an electron confined within an atomic nucleus of diameter $10^{-15}\text{ m}$ is $x \times 10^9\text{ m s}^{-1}$. The nearest-integer value of $x$ is: ($m_e = 9.1\times 10^{-31}\text{ kg}, h = 6.626\times 10^{-34}\text{ J s}, \pi = 3.14$)
    a) $29$
    b) $46$
    c) $58$
    d) $116$

14. **[JEE Main 2023 Apr — 06 Apr Shift 2]** If the radius of the first orbit of hydrogen atom is $a_0$, then de Broglie's wavelength of the electron in the 3rd orbit is:
    a) $\pi a_0$
    b) $2\pi a_0$
    c) $6\pi a_0$
    d) $3\pi a_0$

15. **[JEE Main 2021 Feb — 26 Feb Shift 2]** A ball weighing $10\text{ g}$ is moving with a velocity of $90\text{ m s}^{-1}$. If the uncertainty in its velocity is $5\%$, then the uncertainty in its position is $x \times 10^{-33}\text{ m}$. The nearest-integer value of $x$ is: ($h = 6.63 \times 10^{-34}\text{ J s}$)
    a) $1$
    b) $5$
    c) $10$
    d) $25$

### Answer Key
1. c
2. c
3. a
4. b
5. d
6. c
7. a
8. b
9. c
10. b
11. b
12. c
13. c
14. c
15. a

### Step-by-Step Solutions
1. **c:** $\lambda p = h$ (constant) defines a rectangular hyperbola.
2. **c:** $\lambda \propto 1/\sqrt{\text{KE}}$. If $\text{KE} \to 4\text{KE}$, $\lambda \to \lambda/\sqrt{4} = \lambda/2$.
3. **a:** $\lambda \propto 1/\sqrt{m}$ for fixed KE. Electron is the lightest, so it has the longest $\lambda$.
4. **b:** Standing wave condition $2\pi r_n = n\lambda \implies 5$ complete wavelengths in $n=5$.
5. **d:** Exact Heisenberg product limit is $h/(4\pi)$.
6. **c:** $\Delta v \ge \dfrac{h}{4\pi m \Delta x} \to \infty$ as $\Delta x \to 0$.
7. **a:** Since $p = h/\lambda$, equal $p$ strictly forces equal $\lambda$.
8. **b:** Both $p = h/\lambda$ and $E = hc/\lambda$ are inversely proportional to $\lambda$.
9. **c:** Large mass $m$ sits in the denominator of $h/(4\pi m)$, shrinking uncertainty to unobservable scales.
10. **b:** $\lambda \propto 1/\sqrt{m}$ for same $q, V \implies \lambda_p/\lambda_d = \sqrt{2m_p/m_p} = \sqrt{2} : 1$.
11. **b:** $\lambda_1/\lambda_2 = \sqrt{m_2/m_1} = \sqrt{4/1} = 2 \implies x = 2$.
12. **c:** Statement I is exact Heisenberg principle. For Statement II, put $\Delta x = \Delta p$: $(\Delta p)^2 \ge h/(4\pi) \implies m\Delta v \ge \frac{1}{2}\sqrt{h/\pi} \implies \Delta v \ge \frac{1}{2m}\sqrt{h/\pi}$. Both true!
13. **c:** $\Delta v \ge \dfrac{6.626\times 10^{-34}}{4 \times 3.14 \times 9.1\times 10^{-31} \times 10^{-15}} = 57.97 \times 10^9\text{ m s}^{-1} \approx 58 \times 10^9$.
14. **c:** In $n=3$, $r_3 = 9a_0$. From $2\pi r_3 = 3\lambda$, $\lambda = \dfrac{2\pi(9a_0)}{3} = 6\pi a_0$.
15. **a:** $m = 0.01\text{ kg}$, $\Delta v = 90 \times 0.05 = 4.5\text{ m s}^{-1}$. $\Delta x \ge \dfrac{6.63\times 10^{-34}}{4\pi(0.01)(4.5)} = 1.17\times 10^{-33}\text{ m} \implies x = 1$.

---

## Topic 2.4: Quantum Mechanical Model, Atomic Orbitals, $\psi/\psi^2$ Plots & Quantum Numbers

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Since Heisenberg proved we cannot draw a sharp circle where an electron travels, Schrödinger gave us a **weather-map picture** of the atom! Instead of saying "the electron is right here," quantum mechanics draws a 3D cloud showing **where the electron is most likely to be found** ($90\%$–$95\%$ probability). That 3D probability region is called an **orbital**.

To find any student's exact seat in a giant university, you give a 4-part address: **Building $\to$ Floor $\to$ Room $\to$ Seat**. Every electron inside an atom has a unique 4-part address called the **4 Quantum Numbers ($n, l, m_l, m_s$)**!

#### Step-by-Step Concept Mechanism
1. **Orbit vs. Orbital & Schrödinger's Wave Function ($\psi$):**
   - **$\psi$ (wave function):** Mathematical amplitude of the electron wave. **Has NO direct physical meaning** by itself and can be **positive ($+$), negative ($-$), or zero**! (Those $+$ and $-$ signs on orbital lobes represent **wave phase**, NOT electric charge!)
   - **$\psi^2$ (probability density):** Always $\ge 0$. Tells you the probability of finding an electron **per unit volume** at a spot.
   - **Radial probability distribution function ($4\pi r^2 \psi^2$):** Total probability of finding the electron inside a thin spherical shell of radius $r$.
2. **Comparing $1s$ and $2s$ Radial Plots (Classic JEE Favourite!):**
   - **$1s$ orbital ($n=1, l=0$):**
     - $\psi$ and $\psi^2$ are **maximum at the nucleus ($r=0$)** and drop smoothly toward zero as $r \to \infty$ (never hit zero at finite $r$!).
     - $4\pi r^2 \psi^2$ starts at **$0$** (because $r^2 = 0$ at $r=0$), peaks at **$r = a_0 = 0.529\text{ \AA}$**, then decays smoothly! **Zero nodes.**
   - **$2s$ orbital ($n=2, l=0$):**
     - $\psi$ starts high ($+$) at $r=0$, **crosses zero once** (a **radial node**!), goes negative ($-$), then approaches $0$.
     - $\psi^2$ drops to **$0$ once** (at the radial node), rises to a second small hump, then falls to $0$.
     - $4\pi r^2 \psi^2$ shows **2 humps** with **1 zero point (radial node)** between them!
   - **Boundary surface diagram:** Encloses roughly **$90\%$–$95\%$ probability** (NOT $100\%$, because $\psi^2$ never reaches absolute zero until $r = \infty$!).
3. **Nodes Formula (Memorize — Guaranteed Free Marks!):**
   A **node** is any surface where $\psi = 0$ and $\psi^2 = 0$ (zero chance of finding the electron!).
   - **Radial (spherical) nodes:** $n - l - 1$
   - **Angular (planar) nodes:** $l$
   - **Total nodes:** $(n - l - 1) + l = \mathbf{n - 1}$
   - Examples: $1s \to (0\text{ radial}, 0\text{ angular})$; $2s \to (1, 0)$; $3s \to (2, 0)$; $3p \to (1, 1)$; $5d \to (2, 2)$; $4f \to (0, 3)$.
4. **The 4 Quantum Numbers (Your Electron's Exact Address):**
   - **1. Principal Quantum Number ($n$):** Tells **shell (size & main energy)**.
     - Allowed values: $n = 1, 2, 3, 4, \dots$ (shells K, L, M, N…).
     - Total orbitals in shell $n$ $= \mathbf{n^2}$. Max electrons in shell $n$ $= \mathbf{2n^2}$.
   - **2. Azimuthal / Subsidiary Quantum Number ($l$):** Tells **subshell (shape!)**.
     - Allowed values: $l = 0, 1, 2, \dots, (n - 1)$.
     - Code letter: $l=0 \to \mathbf{s}$, $l=1 \to \mathbf{p}$, $l=2 \to \mathbf{d}$, $l=3 \to \mathbf{f}$.
     - **Orbital angular momentum:** $L = \sqrt{l(l+1)}\,\dfrac{h}{2\pi}$. (For $s$ orbital, $l=0 \implies L = 0$! For $p$, $l=1 \implies \sqrt{2}\,h/(2\pi)$; for $d$, $l=2 \implies \sqrt{6}\,h/(2\pi)$.)
   - **3. Magnetic Quantum Number ($m_l$):** Tells **3D orientation** of the orbital in space.
     - Allowed values: integers from **$-l$ to $+l$ including $0$** (total $2l + 1$ orbitals per subshell!).
     - $s$ ($l=0$): $m_l = 0$ ($1$ orbital).
     - $p$ ($l=1$): $m_l = -1, 0, +1$ ($3$ orbitals: $p_x, p_y, p_z$).
     - $d$ ($l=2$): $m_l = -2, -1, 0, +1, +2$ ($5$ orbitals).
     - $f$ ($l=3$): $m_l = -3, \dots, +3$ ($7$ orbitals).
   - **4. Spin Quantum Number ($m_s$):** Tells **intrinsic spin direction** of the electron.
     - Allowed values: **$+1/2$ ($\uparrow$)** or **$-1/2$ ($\downarrow$)** only.
     - Each single orbital holds at most **$2$ electrons** (one $+1/2$, one $-1/2$).
     - **Note:** Only $(n, l, m_l)$ come from Schrödinger's equation; $m_s$ was added experimentally!

#### Formulas, Reactions, Symbols & Conditions
- Radial nodes $= n - l - 1$; Angular nodes $= l$; Total nodes $= n - 1$.
- Orbitals in shell $= n^2$; max electrons in shell $= 2n^2$.
- Orbitals in subshell $= 2l + 1$; max electrons in subshell $= 2(2l + 1)$.
- Orbital angular momentum $= \sqrt{l(l+1)}\,\dfrac{h}{2\pi}$.
- **Rule of existence:** Always check $n \ge 1$, $0 \le l \le n-1$, $|m_l| \le l$, $m_s = \pm 1/2$.

#### Common Mistakes & Traps
- **Saying $+$ and $-$ on $p/d$ orbitals mean positive/negative charge:** False! They indicate the mathematical **sign (phase)** of wave function $\psi$.
- **Saying boundary surface encloses $100\%$ probability:** False! It encloses roughly **$90\%$** probability.
- **Confusing $\psi^2$ at nucleus for $1s$ vs $2p$:** For $s$ orbitals, $\psi^2$ is **maximum at $r=0$**; for $p, d, f$ orbitals, $\psi^2 = \mathbf{0}$ at the nucleus!
- **Saying $n=4, l=4$ or $n=2, l=1, m_l=-2$ is allowed:** Invalid! Always enforce $l < n$ and $|m_l| \le l$.
- **Saying $2p_x \to 2p_y$ emits light:** False! They are **degenerate** (same energy), so $\Delta E = 0 \implies$ no spectral line!

#### JEE Main Speed Shortcuts
- **Counting Orbitals with a Given $m_l$ in Shell $n$:** Simply count how many $l$ values satisfy $|m_l| \le l \le n - 1$! Example: $n=5, m_l=-1 \implies l = 1, 2, 3, 4$ ($4$ orbitals $\implies 8$ electrons!).
- **Angular Momentum Memorize Trio:** $s \to 0$, $p \to \sqrt{2}\hbar$, $d \to \sqrt{6}\hbar$, $f \to \sqrt{12}\hbar$ (where $\hbar = h/2\pi$).
- **RDF Peak Count:** For any orbital, **number of humps (peaks) in $4\pi r^2\psi^2$ $= n - l$** (and dips to zero $= n - l - 1$!). Example: $3s$ has $3$ peaks and $2$ radial nodes!

#### Diagrams

<svg viewBox="0 0 680 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrC24" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">1s vs 2s Wave Function (ψ) &amp; Probability Density (ψ²) vs Distance (r)</text>

  <line x1="50" y1="150" x2="300" y2="150" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrC24)"/>
  <line x1="50" y1="196" x2="50" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrC24)"/>
  <text x="296" y="166" text-anchor="end" font-size="11" fill="currentColor">r →</text>
  <text x="42" y="50" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">ψ</text>
  <path d="M 52 60 Q 100 132 280 148" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <text x="128" y="88" font-size="11" font-weight="700" fill="#2563EB">1s (no node)</text>
  <path d="M 52 72 Q 86 144 128 150 Q 170 186 280 152" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="6,3"/>
  <circle cx="128" cy="150" r="4.5" fill="#B8860B"/>
  <text x="132" y="138" font-size="10" font-weight="700" fill="#B8860B">Node (ψ=0)</text>
  <text x="204" y="182" font-size="11" font-weight="700" fill="#DC2626">2s (1 radial node)</text>

  <line x1="380" y1="176" x2="640" y2="176" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrC24)"/>
  <line x1="380" y1="186" x2="380" y2="42" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrC24)"/>
  <text x="636" y="194" text-anchor="end" font-size="11" fill="currentColor">r →</text>
  <text x="372" y="50" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">4πr²ψ²</text>
  <path d="M 380 176 Q 418 52 462 128 Q 510 172 620 175" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <text x="424" y="72" font-size="10.5" font-weight="700" fill="#2563EB">1s: 1 peak</text>
  <path d="M 380 176 Q 406 112 436 176 Q 496 90 620 174" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <circle cx="436" cy="176" r="4.5" fill="#B8860B"/>
  <text x="524" y="114" font-size="10.5" font-weight="700" fill="#0F9D58">2s: 2 peaks, 1 node</text>
  <text x="500" y="214" text-anchor="middle" font-size="10.5" fill="#64748B">Radial nodes = n − l − 1  |  Angular nodes = l</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Valid vs. Invalid Quantum Numbers)
Which of these sets $(n, l, m_l, m_s)$ is **NOT** allowed? (i) $(2, 1, 0, +1/2)$, (ii) $(3, 3, -1, -1/2)$, (iii) $(4, 2, -2, +1/2)$.
**Solution:**
- (i) $l=1 < 2$, $|0| \le 1$, $m_s = +1/2$ → **Valid** ($2p$ electron).
- (ii) $l=3$ is **NOT** less than $n=3$! (Max $l$ for $n=3$ is $2$.) → **INVALID!**
- (iii) $l=2 < 4$, $|-2| \le 2$, $m_s = +1/2$ → **Valid** ($4d$ electron).

#### Example 2 (Absolute Beginner Foundation — Counting Nodes)
Find the number of radial, angular, and total nodes in $4p$ and $3d$ orbitals.
**Solution:**
- **$4p$** ($n=4, l=1$): Radial $= 4 - 1 - 1 = \mathbf{2}$; Angular $= l = \mathbf{1}$; Total $= 4 - 1 = \mathbf{3}$.
- **$3d$** ($n=3, l=2$): Radial $= 3 - 2 - 1 = \mathbf{0}$; Angular $= l = \mathbf{2}$; Total $= 3 - 1 = \mathbf{2}$.

#### Example 3 (Application — Orbital Angular Momentum)
Find the orbital angular momentum of an electron in a $3d$ orbital and a $4s$ orbital.
**Solution:**
- For $3d$ ($l=2$): $L = \sqrt{2(2+1)}\,\dfrac{h}{2\pi} = \mathbf{\sqrt{6}\,\dfrac{h}{2\pi}}$.
- For $4s$ ($l=0$): $L = \sqrt{0(0+1)}\,\dfrac{h}{2\pi} = \mathbf{0}$.

#### Example 4 (Application — Counting Electrons Matching Quantum Numbers)
How many electrons in an atom can have $n = 4, |m_l| = 1, m_s = -1/2$?
**Solution:**
- $|m_l| = 1$ means $m_l = +1$ or $-1$. We need $l \ge 1$ inside $n = 4$, so $l = 1, 2, 3$ ($4p, 4d, 4f$).
- Each of those $3$ subshells holds **2** orbitals with $|m_l| = 1$ (one $+1$, one $-1$) → $3 \times 2 = 6$ orbitals total.
- Each orbital holds **1** electron with $m_s = -1/2$ → **$6$ electrons**.

#### Example 5 (JEE Main Level — $n=5, m_l = +2$ Orbitals & Radial Nodes of $n=4, m_l=-3$)
(a) How many orbitals exist with $n=5, m_l=+2$? (b) How many radial nodes are in an orbital with $n=4, m_l=-3$?
**Solution:**
- (a) Need $l \ge 2$ and $l \le n-1 = 4 \implies l = 2, 3, 4$ ($5d, 5f, 5g$). Each has exactly $1$ orbital with $m_l = +2$ → **$3$ orbitals**.
- (b) $|m_l| = 3$ forces $l \ge 3$; since $l \le n-1 = 3$, $l$ MUST equal $3$ ($4f$). Radial nodes $= n - l - 1 = 4 - 3 - 1 = \mathbf{0}$.

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which quantum number determines the **shape** of an atomic orbital?
   a) Principal ($n$)
   b) Azimuthal ($l$)
   c) Magnetic ($m_l$)
   d) Spin ($m_s$)

2. **[Conceptual]** The total number of orbitals present in the $n = 3$ shell (M shell) is:
   a) $3$
   b) $6$
   c) $9$
   d) $18$

3. **[Conceptual]** The number of **radial nodes** in a $4s$ orbital is:
   a) $0$
   b) $1$
   c) $2$
   d) $3$

4. **[Conceptual]** For a $3p$ orbital, the **angular node** count is:
   a) $0$
   b) $1$
   c) $2$
   d) $3$

5. **[Conceptual]** Which set of quantum numbers $(n, l, m_l, m_s)$ is **NOT possible**?
   a) $(3, 2, -2, +1/2)$
   b) $(2, 0, 0, -1/2)$
   c) $(4, 3, +3, +1/2)$
   d) $(2, 1, -2, +1/2)$

6. **[Conceptual]** The probability density ($\psi^2$) of finding a **$p$-orbital** electron right at the nucleus ($r=0$) is:
   a) Maximum
   b) Zero
   c) $50\%$
   d) Infinite

7. **[Conceptual]** The maximum number of electrons that can fit in a subshell with $l = 3$ ($f$-subshell) is:
   a) $6$
   b) $10$
   c) $14$
   d) $18$

8. **[Conceptual]** The orbital angular momentum of an electron in a **$3d$** orbital is:
   a) $0$
   b) $\sqrt{2}\,h/(2\pi)$
   c) $\sqrt{6}\,h/(2\pi)$
   d) $\sqrt{12}\,h/(2\pi)$

9. **[Conceptual]** How many peaks (maxima) appear in the radial probability distribution plot ($4\pi r^2\psi^2$ vs $r$) of a $3s$ orbital?
   a) $1$
   b) $2$
   c) $3$
   d) $4$

10. **[Conceptual]** Which quantum number was introduced experimentally and does **NOT** come directly from Schrödinger's equation?
    a) $n$
    b) $l$
    c) $m_l$
    d) $m_s$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Given (A) $n=5, m_l = -1$ and (B) $n=3, l=2, m_l=-1, m_s=+1/2$, the maximum number of electron(s) in an atom that can have the quantum numbers in (A) and (B) respectively are:
    a) $8$ and $1$
    b) $2$ and $4$
    c) $26$ and $1$
    d) $4$ and $1$

12. **[JEE Main 2025 Apr]** For an electron in '$2s$' and '$2p$' orbitals, the orbital angular momentum values respectively are:
    a) $\sqrt{2}\,\dfrac{h}{2\pi}$ and $0$
    b) $\dfrac{h}{2\pi}$ and $\sqrt{2}\,\dfrac{h}{2\pi}$
    c) $0$ and $\sqrt{6}\,\dfrac{h}{2\pi}$
    d) $0$ and $\sqrt{2}\,\dfrac{h}{2\pi}$

13. **[JEE Main 2025 Apr]** Which statement about an electron occupying the **$1s$ orbital** in a hydrogen atom is **incorrect**? ($a_0$ = Bohr radius)
    a) The probability density of finding the electron is maximum at the nucleus
    b) The electron can be found at a distance $2a_0$ from the nucleus
    c) The $1s$ orbital is spherically symmetrical
    d) The total energy of the electron is maximum when it is at a distance $a_0$ from the nucleus

14. **[JEE Main 2025 Jan]** Statement (I): For a given shell, the total number of allowed orbitals is given by $n^2$. Statement (II): For any subshell, the spatial orientation of the orbitals is given by $-l$ to $+l$ values including zero. Choose the correct option:
    a) Both Statement I and Statement II are false
    b) Statement I is true but Statement II is false
    c) Both Statement I and Statement II are true
    d) Statement I is false but Statement II is true

15. **[JEE Main 2024 Jan — 01 Feb Shift 2]** The number of radial node/s for a $3p$ orbital is:
    a) $1$
    b) $4$
    c) $2$
    d) $3$

### Answer Key
1. b
2. c
3. d
4. b
5. d
6. b
7. c
8. c
9. c
10. d
11. a
12. d
13. d
14. c
15. a

### Step-by-Step Solutions
1. **b:** Azimuthal quantum number $l$ determines orbital shape ($s$=sphere, $p$=dumbbell, $d$=double dumbbell).
2. **c:** Orbitals in shell $n$ $= n^2 = 3^2 = 9$ ($3s$: 1, $3p$: 3, $3d$: 5).
3. **d:** Radial nodes $= n - l - 1 = 4 - 0 - 1 = 3$.
4. **b:** Angular nodes $= l = 1$ for every $p$ orbital.
5. **d:** For $l=1$, $m_l$ can only be $-1, 0, +1$, so $m_l = -2$ is illegal!
6. **b:** Only $s$ orbitals have non-zero density at the nucleus; $p, d, f$ all have $\psi^2 = 0$ at $r=0$.
7. **c:** Max electrons $= 2(2l+1) = 2(7) = 14$.
8. **c:** $L = \sqrt{2(3)}\,\dfrac{h}{2\pi} = \sqrt{6}\,\dfrac{h}{2\pi}$.
9. **c:** Number of RDF peaks $= n - l = 3 - 0 = 3$ (with $2$ radial nodes between them).
10. **d:** Spin quantum number $m_s = \pm 1/2$ was introduced beyond the non-relativistic Schrödinger equation.
11. **a:** For (A) $n=5, m_l=-1$: $l$ can be $1, 2, 3, 4$ ($4$ orbitals) $\implies 4 \times 2 = 8$ electrons. For (B) all 4 quantum numbers are fixed $\implies$ strictly $1$ electron.
12. **d:** For $2s$ ($l=0$): $L = 0$. For $2p$ ($l=1$): $L = \sqrt{1(2)}\,\dfrac{h}{2\pi} = \sqrt{2}\,\dfrac{h}{2\pi}$.
13. **d:** Total energy is **minimum** ($-13.6\text{ eV}$) in the $1s$ state and reaches its **maximum ($0\text{ eV}$)** at $r = \infty$, NOT at $a_0$.
14. **c:** Both facts are exact quantum mechanics definitions.
15. **a:** For $3p$ ($n=3, l=1$): radial nodes $= 3 - 1 - 1 = 1$.

---

## Topic 2.5: Shapes of $s, p, d$ Orbitals, Filling Rules & Electronic Configurations

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Think of filling electrons into an atom like **passengers boarding a bus with pairs of seats**:
1. **Aufbau Principle ("Lazy Seating"):** Passengers always fill the **cheapest (lowest-energy)** seats first before moving up to higher rows.
2. **Pauli Exclusion Principle ("Two per Seat, Facing Opposite Ways"):** At most **2 passengers** can share one orbital box, and they MUST have **opposite spins** ($\uparrow\downarrow$). No two electrons in an atom can ever share all 4 identical quantum numbers!
3. **Hund's Rule ("Empty-Row Rule"):** When facing 3 identical empty seats ($p_x, p_y, p_z$ — same energy!), strangers sit **one per seat first with parallel spins** ($\uparrow$ | $\uparrow$ | $\uparrow$) before anyone sits down to pair up! Because two electrons repel each other if stuffed into the same tiny room.

#### Step-by-Step Concept Mechanism
1. **Shapes of Atomic Orbitals:**
   - **$s$ orbital ($l=0$):** **Spherically symmetrical** ball centered at the nucleus (non-directional). Size grows: $1s < 2s < 3s$.
   - **$p$ orbitals ($l=1$):** **Dumbbell** shape (2 lobes separated by a flat **nodal plane** passing through the nucleus).
     - $p_x$: lobes along X-axis; nodal plane is **$yz$-plane**.
     - $p_y$: lobes along Y-axis; nodal plane is **$xz$-plane**.
     - $p_z$: lobes along Z-axis; nodal plane is **$xy$-plane**.
   - **$d$ orbitals ($l=2$, 5 orbitals):**
     - **3 non-axial ("between axes") — $t_{2g}$:** $d_{xy}, d_{yz}, d_{zx}$ — cloverleaf (4 lobes) lying **between** the axes.
     - **2 axial ("along axes") — $e_g$:** $d_{x^2-y^2}$ (4 lobes **along** X and Y axes) and $d_{z^2}$ (dumbbell along Z-axis with a **doughnut/collar ring** in the $xy$-plane!).
     - Every $d$ orbital has **$2$ angular nodes** ($d_{xy}$ has $xz$ and $yz$ planes; $d_{z^2}$ has $2$ conical nodal surfaces!).
2. **Energy Order — Hydrogen vs. Multi-Electron Atoms (HUGE JEE Trap!):**
   - **One-electron species (H, $\text{He}^+, \text{Li}^{2+}$):** Energy depends on **$n$ ONLY**!
     $$1s < 2s = 2p < 3s = 3p = 3d < 4s = 4p = 4d = 4f$$
   - **Multi-electron atoms (everything else!):** Energy follows the **$(n + l)$ Rule (Madelung / Bohr–Bury Rule)**:
     - Lower $(n + l)$ fills **FIRST** (lower energy!).
     - If two subshells have the **same $(n + l)$**, lower **$n$** fills first!
     - Example: $4s$ has $n+l = 4+0 = \mathbf{4}$; $3d$ has $n+l = 3+2 = \mathbf{5}$ → **$4s$ fills before $3d$!**
     - Example tie: $3d$ ($3+2=5$) vs $4p$ ($4+1=5$) → lower $n$ wins → **$3d < 4p$**.
   - **Official Aufbau Filling Sequence:**
     $$1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s < 5f < 6d < 7p$$
3. **Electronic Configuration Basics & Famous Exceptions:**
   - Capacities: $s^2, p^6, d^{10}, f^{14}$.
   - **When forming CATIONS from transition metals ($d$-block):** ALWAYS remove electrons from the **outermost shell ($4s$) FIRST**, NOT $3d$! Example: $\text{Fe}$ ($[\text{Ar}]3d^6 4s^2$) $\to \text{Fe}^{2+}$ ($[\text{Ar}]3d^6$) $\to \text{Fe}^{3+}$ ($[\text{Ar}]3d^5$).
   - **MUST-MEMORIZE Exceptions (Half-filled & Fully-filled Stability!):**
     - **Chromium, Cr ($Z=24$):** Expected $[\text{Ar}]3d^4 4s^2$ → **Actual: $[\text{Ar}]3d^5 4s^1$** ($p$-electrons $= 12$, $d$-electrons $= 5$, unpaired $= 6$!).
     - **Copper, Cu ($Z=29$):** Expected $[\text{Ar}]3d^9 4s^2$ → **Actual: $[\text{Ar}]3d^{10} 4s^1$**.
     - Also note: $\text{Mo}$ ($42$): $[\text{Kr}]4d^5 5s^1$; $\text{Ag}$ ($47$): $[\text{Kr}]4d^{10} 5s^1$; $\text{Pd}$ ($46$): $[\text{Kr}]4d^{10} 5s^0$!
4. **Why Are Half-Filled ($p^3, d^5, f^7$) and Fully-Filled ($p^6, d^{10}, f^{14}$) Subshells Extra Stable?**
   - **Symmetrical distribution** of electrons around the nucleus.
   - **Large exchange energy:** Electrons with the **same spin** in **degenerate** (equal-energy) orbitals can swap positions, releasing stabilizing energy! Pairs of exchanges $= \dfrac{n_{\parallel}(n_{\parallel}-1)}{2}$. ($d^5$ has $\frac{5\times 4}{2} = 10$ exchanges vs only $6$ in $d^4$!)
   - **Smaller Coulombic repulsion** between electrons.
   - **Relatively smaller shielding** of electrons by one another (nucleus holds them slightly tighter!).
5. **Spin-Only Magnetic Moment ($\mu$):**
   $$\mu = \sqrt{n(n + 2)}\text{ BM}$$
   where $n$ = number of **unpaired electrons**! (Shortcut: just read off the digit before the decimal! $1 \to 1.73$, $2 \to 2.83$, $3 \to 3.87$, $4 \to 4.90$, $5 \to 5.92\text{ BM}$.)

#### Formulas, Reactions, Symbols & Conditions
- $(n + l)$ rule: valid for **multi-electron atoms only** (NOT for H atom!).
- Spin-only magnetic moment: $\mu = \sqrt{n(n+2)}\text{ BM}$ ($n$ = unpaired electrons).
- Exchange pairs in a parallel-spin set of $k$ electrons: $\dfrac{k(k-1)}{2}$.
- Noble-gas cores: $[\text{He}]=2$, $[\text{Ne}]=10$, $[\text{Ar}]=18$, $[\text{Kr}]=36$, $[\text{Xe}]=54$, $[\text{Rn}]=86$.

#### Common Mistakes & Traps
- **Writing Cr as $[\text{Ar}]3d^4 4s^2$ or Cu as $[\text{Ar}]3d^9 4s^2$:** Classic trap! They are **$3d^5 4s^1$** and **$3d^{10} 4s^1$**!
- **Saying exchange energy comes from *non-degenerate* orbitals:** Wrong! Exchange energy occurs between parallel-spin electrons inside **degenerate (same-energy)** orbitals!
- **Using $(n+l)$ rule on Hydrogen:** Wrong! In H, $3s = 3p = 3d < 4s$!
- **Removing $3d$ before $4s$ when making $\text{Fe}^{2+}$ or $\text{Zn}^+$:** Always peel off the **highest $n$** ($4s$) first!
- **Forgetting nodal plane of $2p_x$:** $p_x$ lies along X, so it is zero in the **$yz$-plane** (NOT the $xy$-plane!).

#### JEE Main Speed Shortcuts
- **Magnetic Moment $\leftrightarrow$ Unpaired $e^-$:** $\mu \approx n.8\text{–}n.9\text{ BM}$! Just round down to get $n$: $1.73 \to 1$, $2.83 \to 2$, $3.87 \to 3$, $4.90 \to 4$, $5.92 \to 5$!
- **Subshell Electron Sum Check:** For $Z=24$ (Cr): count $p$-electrons: $2p^6 + 3p^6 = \mathbf{12}$ (always $12$ for all Period 4 $3d$ metals!).
- **Quick Noble-Gas Anchor:** $[\text{Ar}]3d^x 4s^2$ matches $Z = 20 + x$ (except Cr=24 and Cu=29!).

#### Diagrams

<svg viewBox="0 0 680 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Shapes of s, p, d Orbitals &amp; Cr (Z=24) Half-Filled Exception</text>

  <circle cx="80" cy="108" r="34" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="80" cy="108" r="3" fill="#DC2626"/>
  <text x="80" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563EB">s (l=0): Sphere</text>
  <text x="80" y="176" text-anchor="middle" font-size="10" fill="#64748B">0 angular nodes</text>

  <ellipse cx="220" cy="80" rx="18" ry="30" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <ellipse cx="220" cy="138" rx="18" ry="30" fill="none" stroke="#0F9D58" stroke-width="2" stroke-dasharray="4,2"/>
  <line x1="184" y1="109" x2="256" y2="109" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="3,3"/>
  <text x="220" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">+</text>
  <text x="220" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">−</text>
  <text x="220" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">p_z (l=1): Dumbbell</text>
  <text x="220" y="198" text-anchor="middle" font-size="10" fill="#64748B">1 nodal plane (xy)</text>

  <ellipse cx="352" cy="86" rx="14" ry="26" transform="rotate(-45 352 86)" fill="none" stroke="#B8860B" stroke-width="2"/>
  <ellipse cx="394" cy="86" rx="14" ry="26" transform="rotate(45 394 86)" fill="none" stroke="#B8860B" stroke-width="2" stroke-dasharray="4,2"/>
  <ellipse cx="352" cy="128" rx="14" ry="26" transform="rotate(45 352 128)" fill="none" stroke="#B8860B" stroke-width="2" stroke-dasharray="4,2"/>
  <ellipse cx="394" cy="128" rx="14" ry="26" transform="rotate(-45 394 128)" fill="none" stroke="#B8860B" stroke-width="2"/>
  <text x="373" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#B8860B">d_xy (l=2): Clover</text>
  <text x="373" y="198" text-anchor="middle" font-size="10" fill="#64748B">2 nodal planes (xz, yz)</text>

  <rect x="454" y="54" width="210" height="148" rx="10" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <text x="559" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Cr (Z=24) Half-Filled Rule</text>
  <text x="559" y="96" text-anchor="middle" font-size="10.5" fill="#DC2626">Wrong: [Ar] 3d⁴ 4s²</text>
  <text x="559" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">Right: [Ar] 3d⁵ 4s¹</text>
  <rect x="470" y="128" width="28" height="28" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <rect x="498" y="128" width="28" height="28" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <rect x="526" y="128" width="28" height="28" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <rect x="554" y="128" width="28" height="28" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <rect x="582" y="128" width="28" height="28" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="484" y="147" text-anchor="middle" font-size="14" fill="#0F9D58">↑</text>
  <text x="512" y="147" text-anchor="middle" font-size="14" fill="#0F9D58">↑</text>
  <text x="540" y="147" text-anchor="middle" font-size="14" fill="#0F9D58">↑</text>
  <text x="568" y="147" text-anchor="middle" font-size="14" fill="#0F9D58">↑</text>
  <text x="596" y="147" text-anchor="middle" font-size="14" fill="#0F9D58">↑</text>
  <rect x="620" y="128" width="28" height="28" fill="none" stroke="#B8860B" stroke-width="1.5"/>
  <text x="634" y="147" text-anchor="middle" font-size="14" fill="#B8860B">↑</text>
  <text x="540" y="172" text-anchor="middle" font-size="10" fill="currentColor">3d⁵ (10 exchanges)</text>
  <text x="634" y="172" text-anchor="middle" font-size="10" fill="currentColor">4s¹</text>
  <text x="559" y="190" text-anchor="middle" font-size="10" font-weight="700" fill="#B8860B">6 unpaired electrons!</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Writing Configuration from Zero)
Write the ground-state electronic configuration of oxygen ($Z=8$) and find its unpaired electrons.
**Solution:**
- Fill $8$ electrons in Aufbau order: $1s^2\,2s^2\,2p^4$.
- By Hund's rule, put $4$ electrons in the three $2p$ boxes: $[\uparrow\downarrow][\uparrow][\uparrow]$.
- Unpaired electrons $= \mathbf{2}$.

#### Example 2 (Absolute Beginner Foundation — Identifying the Violated Rule)
Which principle is violated if carbon ($Z=6$) is written as $1s^2\,2s^2\,2p_x^2\,2p_y^0\,2p_z^0$?
**Solution:**
- It paired both $2p$ electrons inside $2p_x$ while leaving $2p_y$ and $2p_z$ empty! That violates **Hund's Rule of Maximum Multiplicity**. (Correct: $2p_x^1\,2p_y^1\,2p_z^0$.)

#### Example 3 (Application — Comparing Energies via $(n+l)$ Rule)
Arrange $4s, 3d, 4p, 5s$ in increasing order of energy for a multi-electron atom.
**Solution:**
- $4s$: $n+l = 4+0 = 4$
- $3d$: $n+l = 3+2 = 5$ ($n=3$)
- $4p$: $n+l = 4+1 = 5$ ($n=4$)
- $5s$: $n+l = 5+0 = 5$ ($n=5$)
- Order: **$4s < 3d < 4p < 5s$**.

#### Example 4 (Application — Transition-Metal Cation & Magnetic Moment)
Write the configuration of $\text{Mn}^{2+}$ ($Z=25$) and calculate its spin-only magnetic moment ($\mu$).
**Solution:**
- Neutral Mn: $[\text{Ar}]3d^5 4s^2$.
- Remove $2$ electrons from **$4s$** first: $\text{Mn}^{2+} = [\text{Ar}]3d^5$.
- All $5$ electrons sit unpaired in $3d$: $n = 5$.
- $\mu = \sqrt{5(5+2)} = \sqrt{35} = \mathbf{5.92\text{ BM}}$.

#### Example 5 (JEE Main Level — Subshell Counts & Half-Filled Exchange Pairs)
How many exchange pairs exist in the $3d$ subshell of $\text{Cr}$ ($Z=24$), and compare with hypothetical $3d^4$?
**Solution:**
- Actual $\text{Cr}$: $[\text{Ar}]3d^5 4s^1$ has $5$ parallel-spin $d$ electrons → exchange pairs $= \dfrac{5(4)}{2} = \mathbf{10}$.
- Hypothetical $3d^4$ has $4$ parallel-spin $d$ electrons → exchange pairs $= \dfrac{4(3)}{2} = \mathbf{6}$.
- Extra stabilization from $4$ additional exchanges (plus spherical symmetry!) stabilizes $[\text{Ar}]3d^5 4s^1$!

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which orbital has a **dumbbell** shape with the $xz$-plane as its nodal plane?
   a) $2s$
   b) $2p_x$
   c) $2p_y$
   d) $2p_z$

2. **[Conceptual]** Which rule says: "No two electrons in the same atom can have the same set of all four quantum numbers"?
   a) Aufbau principle
   b) Pauli's exclusion principle
   c) Hund's rule
   d) Heisenberg principle

3. **[Conceptual]** Which orbital is **filled first** in a multi-electron atom according to the $(n+l)$ rule?
   a) $3d$
   b) $4s$
   c) $4p$
   d) $4d$

4. **[Conceptual]** The correct ground-state configuration of **copper** ($\text{Cu}, Z=29$) is:
   a) $[\text{Ar}]3d^9 4s^2$
   b) $[\text{Ar}]3d^{10} 4s^1$
   c) $[\text{Ar}]3d^{10} 4s^2$
   d) $[\text{Ar}]3d^8 4s^2 4p^1$

5. **[Conceptual]** Which $d$-orbital has a **doughnut (collar) ring** of electron density around the nucleus in the $xy$-plane?
   a) $d_{xy}$
   b) $d_{xz}$
   c) $d_{x^2-y^2}$
   d) $d_{z^2}$

6. **[Conceptual]** The electronic configuration of **$\text{Fe}^{3+}$** ($Z=26$) is:
   a) $[\text{Ar}]3d^3 4s^2$
   b) $[\text{Ar}]3d^4 4s^1$
   c) $[\text{Ar}]3d^5$
   d) $[\text{Ar}]3d^6$

7. **[Conceptual]** What is the spin-only magnetic moment of a metal ion with **$4$ unpaired electrons**?
   a) $2.83\text{ BM}$
   b) $3.87\text{ BM}$
   c) $4.90\text{ BM}$
   d) $5.92\text{ BM}$

8. **[Conceptual]** In a **hydrogen atom** ($1\text{ e}^-$), the correct energy order is:
   a) $3s < 3p < 3d$
   b) $4s < 3d$
   c) $3s = 3p = 3d < 4s$
   d) $3d < 3p < 3s$

9. **[Conceptual]** How many **unpaired electrons** are present in a ground-state **nitrogen atom** ($Z=7$)?
   a) $1$
   b) $2$
   c) $3$
   d) $5$

10. **[Conceptual]** The maximum number of **exchange pairs** among $7$ parallel-spin electrons in a half-filled $4f^7$ subshell is:
    a) $7$
    b) $14$
    c) $21$
    d) $28$

11. **[JEE Main 2025 Apr]** Consider the ground state of chromium atom ($Z=24$). How many electrons are present with azimuthal quantum number $l = 1$ and $l = 2$ respectively?
    a) $12$ and $4$
    b) $16$ and $4$
    c) $12$ and $5$
    d) $16$ and $5$

12. **[JEE Main 2025 Apr]** Correct statements for an element with atomic number $9$ (fluorine) are:
    (A) There can be $5$ electrons for which $m_s = +1/2$ and $4$ electrons for which $m_s = -1/2$.
    (B) There is only one electron in $p_z$ orbital.
    (C) The last electron goes to an orbital with $n = 2$ and $l = 1$.
    (D) The sum of angular nodes of all occupied atomic orbitals is $1$.
    a) C and D Only
    b) A and C Only
    c) A, C and D Only
    d) A and B Only

13. **[JEE Main 2025 Apr]** The extra stability of a half-filled subshell is due to:
    (A) Symmetrical distribution of electrons
    (B) Smaller coulombic repulsion energy
    (C) Presence of electrons with same spin in non-degenerate orbitals
    (D) Larger exchange energy
    (E) Relatively smaller shielding of electrons by one another
    a) (B), (D) and (E) only
    b) (A), (B), (D) and (E) only
    c) (B), (C) and (D) only
    d) (A), (B) and (D) only

14. **[JEE Main 2024 Apr — 09 Apr Shift 1]** Compare energies of the following sets of quantum numbers for a **multi-electron system**:
    (A) $n=4, l=1$; (B) $n=4, l=2$; (C) $n=3, l=1$; (D) $n=3, l=2$; (E) $n=4, l=0$.
    a) $B > A > C > E > D$
    b) $E < C < D < A < B$
    c) $E > C > A > D > B$
    d) $C < E < D < A < B$

15. **[JEE Main 2024 Apr — 09 Apr Shift 2]** Match List-I (Element) with List-II (Electronic Configuration):
    - List-I: (A) $\text{N}$; (B) $\text{S}$; (C) $\text{Br}$; (D) $\text{Kr}$
    - List-II: (I) $[\text{Ar}]3d^{10}4s^24p^5$; (II) $[\text{Ne}]3s^23p^4$; (III) $[\text{He}]2s^22p^3$; (IV) $[\text{Ar}]3d^{10}4s^24p^6$
    a) A-III, B-II, C-I, D-IV
    b) A-II, B-I, C-IV, D-III
    c) A-I, B-IV, C-III, D-II
    d) A-IV, B-III, C-II, D-I

### Answer Key
1. c
2. b
3. b
4. b
5. d
6. c
7. c
8. c
9. c
10. c
11. c
12. b
13. b
14. d
15. a

### Step-by-Step Solutions
1. **c:** $p_y$ lies along the Y-axis, so its wave function vanishes in the perpendicular **$xz$-plane**.
2. **b:** Pauli's Exclusion Principle ensures every electron has a unique $(n, l, m_l, m_s)$ address.
3. **b:** $4s$ has $n+l = 4$, smaller than $3d$ ($5$), $4p$ ($5$), and $4d$ ($6$).
4. **b:** Copper gains full-subshell stability by promoting one $4s$ electron to $3d$: $[\text{Ar}]3d^{10}4s^1$.
5. **d:** $d_{z^2}$ has two axial lobes along Z and a circular collar ring in the $xy$-plane.
6. **c:** $\text{Fe}$ ($[\text{Ar}]3d^6 4s^2$) loses two $4s$ electrons first, then one $3d$ electron $\to [\text{Ar}]3d^5$.
7. **c:** $\mu = \sqrt{4(4+2)} = \sqrt{24} \approx 4.90\text{ BM}$.
8. **c:** In hydrogen ($1\text{ e}^-$), energy depends strictly on $n$: $3s = 3p = 3d < 4s$.
9. **c:** $N$: $1s^2\,2s^2\,2p_x^1\,2p_y^1\,2p_z^1$ → $3$ unpaired electrons (Hund's rule).
10. **c:** $\dfrac{7 \times 6}{2} = 21$ exchange pairs.
11. **c:** $\text{Cr}$ ($Z=24$) $= 1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^5\,4s^1$. Electrons with $l=1$ ($p$): $2p^6 + 3p^6 = 12$. Electrons with $l=2$ ($d$): $3d^5 = 5$.
12. **b:** Fluorine ($Z=9$): $1s^2\,2s^2\,2p^5$. Has $5$ up-spin and $4$ down-spin electrons (A true); last electron enters $2p$ ($n=2, l=1$) (C true). (B) is not uniquely fixed because the single unpaired electron can sit in $p_x$, $p_y$, or $p_z$; (D) fails because there are three occupied $2p$ orbitals, each with $l=1$ angular node (sum $= 3 \neq 1$).
13. **b:** Statement (C) is wrong because exchange occurs in **degenerate** (NOT non-degenerate) orbitals. Statements (A), (B), (D), and (E) are all correct NCERT reasons.
14. **d:** Compute $(n+l)$: (C) $3p = 4$ ($n=3$), (E) $4s = 4$ ($n=4$), (D) $3d = 5$ ($n=3$), (A) $4p = 5$ ($n=4$), (B) $4d = 6$. Order: $C < E < D < A < B$.
15. **a:** $\text{N}$ ($Z=7$): $[\text{He}]2s^2 2p^3$ (III); $\text{S}$ ($Z=16$): $[\text{Ne}]3s^2 3p^4$ (II); $\text{Br}$ ($Z=35$): $[\text{Ar}]3d^{10}4s^2 4p^5$ (I); $\text{Kr}$ ($Z=36$): $[\text{Ar}]3d^{10}4s^2 4p^6$ (IV).

---

## Unit-End Practice Set (40 Separate Questions — 20 Verified Non-Overlapping PYQs + 20 Practice MCQs)

### Questions

1. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Statement I: When an electric discharge is passed through gaseous hydrogen, $\text{H}_2$ molecules dissociate and excited H atoms emit electromagnetic radiation of discrete frequencies. Statement II: The frequency of the second line of Balmer series from $\text{He}^+$ equals that of the first line of Lyman series from H atom.
   a) Statement I is false but Statement II is true
   b) Both Statement I and Statement II are true
   c) Statement I is true but Statement II is false
   d) Both Statement I and Statement II are false

2. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Identify the set of wave numbers belonging to the **Balmer series** of the hydrogen atom ($R$ = Rydberg constant):
   a) $\dfrac{7R}{144}, \dfrac{3R}{16}, \dfrac{16R}{255}$
   b) $\dfrac{5R}{36}, \dfrac{8R}{9}, \dfrac{15R}{16}$
   c) $\dfrac{3R}{4}, \dfrac{3R}{16}, \dfrac{7R}{144}$
   d) $\dfrac{5R}{36}, \dfrac{3R}{16}, \dfrac{21R}{100}$

3. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Let $L_1$ be the lowest-energy line of the Lyman series and $B_1$ be the lowest-energy line of the Balmer series of hydrogen. If $E(L_1) = x \cdot E(B_1)$ where $x = k \times 10^{-1}$, the nearest-integer value of $k$ is:
   a) $27$
   b) $36$
   c) $54$
   d) $72$

4. **[JEE Main 2025 Apr]** The energy of an electron in the first Bohr orbit of H atom is $-13.6\text{ eV}$. The magnitude of the energy of an electron in the **first excited state** of $\text{Be}^{3+}$ ($Z=4$) is (nearest integer, in $\text{eV}$):
   a) $14\text{ eV}$
   b) $27\text{ eV}$
   c) $54\text{ eV}$
   d) $218\text{ eV}$

5. **[JEE Main 2025 Apr]** Which postulate of Bohr's model of hydrogen atom is **NOT** in agreement with the quantum mechanical model of an atom?
   a) An atom in a stationary state does not emit radiation while staying in that state
   b) An atom can take only certain distinct energies $E_1, E_2, E_3, \dots$
   c) Transition from higher to lower stationary state emits a photon
   d) The electron in a stationary state moves in a fixed circle around the nucleus

6. **[JEE Main 2025 Jan]** The radius of the **first excited state** of $\text{He}^+$ ion ($Z=2$) in terms of Bohr radius $a_0$ is:
   a) $4a_0$
   b) $2a_0$
   c) $a_0$
   d) $a_0/2$

7. **[JEE Main 2025 Jan]** In a multi-electron atom, which of the following orbitals will have the **same energy** in the absence of electric and magnetic fields?
   (A) $n=1, l=0, m_l=0$
   (B) $n=2, l=0, m_l=0$
   (C) $n=2, l=1, m_l=1$
   (D) $n=3, l=2, m_l=1$
   (E) $n=3, l=2, m_l=0$
   a) B and C Only
   b) A and B Only
   c) C and D Only
   d) D and E Only

8. **[JEE Main 2025 Jan]** Heat treatment of muscular pain uses radiation of wavelength about $900\text{ nm}$. Which spectral line of H atom is suitable? ($R_H = 10^5\text{ cm}^{-1}$)
   a) Balmer series, $\infty \to 2$
   b) Lyman series, $\infty \to 1$
   c) Paschen series, $\infty \to 3$
   d) Paschen series, $5 \to 3$

9. **[JEE Main 2025 Jan]** For a **hydrogen atom**, the orbital(s) with the **lowest energy** is/are:
   (A) $4s$  (B) $3p_x$  (C) $3d_{x^2-y^2}$  (D) $3d_{z^2}$  (E) $4p_z$
   a) (B), (C) and (D) only
   b) (A) and (E) only
   c) (A) only
   d) (B) only

10. **[JEE Main 2025 Jan]** Statement (I): A spectral line will be observed for a $2p_x \to 2p_y$ transition. Statement (II): $2p_x$ and $2p_y$ are degenerate orbitals.
    a) Both Statement I and Statement II are true
    b) Statement I is false but Statement II is true
    c) Both Statement I and Statement II are false
    d) Statement I is true but Statement II is false

11. **[JEE Main 2024 Apr — 06 Apr Shift 2]** For hydrogen atom, the energy of an electron in the first excited state is $-3.4\text{ eV}$. The kinetic energy of the same electron is $x \times 10^{-1}\text{ eV}$. The nearest-integer value of $x$ is:
    a) $17$
    b) $34$
    c) $68$
    d) $136$

12. **[JEE Main 2024 Apr — 08 Apr Shift 2]** The wavenumber for radiation having wavelength $5800\text{ \AA}$ is $x \times 10\text{ cm}^{-1}$. The integer value of $x$ is:
    a) $172$
    b) $580$
    c) $1724$
    d) $17241$

13. **[JEE Main 2024 Apr — 09 Apr Shift 2]** The electronic configuration of Einsteinium ($Z = 99$) is:
    a) $[\text{Rn}]5f^{10}6d^07s^2$
    b) $[\text{Rn}]5f^{13}6d^07s^2$
    c) $[\text{Rn}]5f^{11}6d^07s^2$
    d) $[\text{Rn}]5f^{12}6d^07s^2$

14. **[JEE Main 2024 Jan — 27 Jan Shift 1]** The number of electrons present in all completely filled subshells having $n = 4$ and $m_s = +1/2$ is:
    a) $8$
    b) $14$
    c) $16$
    d) $32$

15. **[JEE Main 2024 Jan — 29 Jan Shift 1]** The correct set of four quantum numbers ($n, l, m_l, m_s$) for the valence electron of rubidium atom ($Z = 37$) is:
    a) $5, 0, 0, +1/2$
    b) $5, 0, 1, +1/2$
    c) $5, 1, 0, +1/2$
    d) $5, 1, 1, +1/2$

16. **[JEE Main 2024 Jan — 30 Jan Shift 2]** The maximum number of spectral lines obtained in the $\text{He}^+$ spectrum when an electron transitions from the **fifth excited state** to the **first excited state** is:
    a) $6$
    b) $10$
    c) $12$
    d) $15$

17. **[JEE Main 2024 Jan — 31 Jan Shift 1]** If electromagnetic radiation of wavelength $242\text{ nm}$ is just sufficient to ionize a sodium atom, the ionization energy of sodium in $\text{kJ mol}^{-1}$ is:
    a) $247$
    b) $380$
    c) $494$
    d) $988$

18. **[JEE Main 2023 Apr — 08 Apr Shift 2]** The number of atomic orbitals among $7s, 7p, 6s, 8p, 8d$ having exactly **$5$ radial nodes** is:
    a) $1$
    b) $2$
    c) $3$
    d) $4$

19. **[JEE Main 2021 Aug — 26 Aug Shift 1]** Statement I: According to Bohr's model, the speed of an electron increases with decrease in positive charge on the nucleus. Statement II: According to Bohr's model, the speed of an electron increases with decrease in principal quantum number $n$.
    a) Both Statement I and Statement II are false
    b) Both Statement I and Statement II are true
    c) Statement I is false but Statement II is true
    d) Statement I is true but Statement II is false

20. **[JEE Main 2021 Feb — 26 Feb Shift 1]** The orbital having **two radial nodes** as well as **two angular nodes** is:
    a) $5d$
    b) $4f$
    c) $3p$
    d) $4d$

21. **[Practice]** What is the wavelength of a photon emitted during the transition from $n = 4$ to $n = 2$ in hydrogen? ($R_H = 1.097 \times 10^7\text{ m}^{-1}$)
    a) $121.6\text{ nm}$
    b) $486.2\text{ nm}$
    c) $656.3\text{ nm}$
    d) $102.6\text{ nm}$

22. **[Practice]** The **ratio of total energies** of an electron in the 2nd orbit of H to the 1st orbit of $\text{Li}^{2+}$ is:
    a) $1 : 9$
    b) $1 : 36$
    c) $4 : 9$
    d) $9 : 4$

23. **[Practice]** The radius of the 2nd orbit of $\text{Be}^{3+}$ ($Z=4$) is:
    a) $a_0$
    b) $2a_0$
    c) $4a_0$
    d) $0.5a_0$

24. **[Practice]** How many **angular nodes** does a $4f$ orbital have?
    a) $0$
    b) $1$
    c) $2$
    d) $3$

25. **[Practice]** The **maximum number of electrons** in an atom with quantum numbers $n = 3, l = 2$ is:
    a) $2$
    b) $6$
    c) $10$
    d) $14$

26. **[Practice]** Which pair of species is **NOT** isoelectronic?
    a) $\text{CO}$ and $\text{N}_2$
    b) $\text{Na}^+$ and $\text{Mg}^{2+}$
    c) $\text{S}^{2-}$ and $\text{Cl}^-$
    d) $\text{Fe}^{2+}$ and $\text{Fe}^{3+}$

27. **[Practice]** The number of **radial nodes** in a $5f$ orbital is:
    a) $0$
    b) $1$
    c) $2$
    d) $3$

28. **[Practice]** For a $3p_z$ orbital, the **nodal plane** is the:
    a) $xy$-plane
    b) $xz$-plane
    c) $yz$-plane
    d) Both $xz$ and $yz$ planes

29. **[Practice]** How many **total electrons** in vanadium ($Z=23$) sit in $p$-orbitals?
    a) $6$
    b) $10$
    c) $12$
    d) $18$

30. **[Practice]** The work function of sodium is $2.3\text{ eV}$. What is its approximate **threshold wavelength ($\lambda_0$)**?
    a) $310\text{ nm}$
    b) $400\text{ nm}$
    c) $539\text{ nm}$
    d) $700\text{ nm}$

31. **[Practice]** A photon has frequency $5 \times 10^{14}\text{ Hz}$. Its energy in Joules is approximately ($h = 6.626 \times 10^{-34}\text{ J s}$):
    a) $1.32 \times 10^{-19}\text{ J}$
    b) $3.31 \times 10^{-19}\text{ J}$
    c) $6.63 \times 10^{-19}\text{ J}$
    d) $1.5 \times 10^{-18}\text{ J}$

32. **[Practice]** The **ratio of the shortest wavelengths** (series limits) of Lyman series to Balmer series in hydrogen is:
    a) $1 : 2$
    b) $1 : 4$
    c) $4 : 1$
    d) $3 : 4$

33. **[Practice]** If a light source has power $10\text{ W}$ and emits photons of energy $2 \times 10^{-19}\text{ J}$ each, how many photons does it emit in $4$ seconds?
    a) $2 \times 10^{19}$
    b) $5 \times 10^{19}$
    c) $2 \times 10^{20}$
    d) $4 \times 10^{20}$

34. **[Practice]** The ground-state electronic configuration of $\text{Ni}^{2+}$ ($Z=28$) and its number of unpaired electrons are:
    a) $[\text{Ar}]3d^6 4s^2$, $4$
    b) $[\text{Ar}]3d^8$, $2$
    c) $[\text{Ar}]3d^8$, $0$
    d) $[\text{Ar}]3d^7 4s^1$, $4$

35. **[Practice]** What is the **value of $l$** for the valence electrons of $\text{Ga}^+$ ($Z=31$)?
    a) $0$
    b) $1$
    c) $2$
    d) $3$

36. **[Practice]** Which subshell does **NOT exist**?
    a) $2p$
    b) $3f$
    c) $4d$
    d) $5g$

37. **[Practice]** The **de Broglie wavelength** of an electron accelerated from rest through $1600\text{ V}$ is closest to:
    a) $0.31\text{ \AA}$
    b) $1.23\text{ \AA}$
    c) $3.07\text{ \AA}$
    d) $4.90\text{ \AA}$

38. **[Practice]** Which of the following quantum transitions in hydrogen **absorbs** the **largest amount of energy**?
    a) $n=2 \to n=3$
    b) $n=1 \to n=2$
    c) $n=3 \to n=4$
    d) $n=4 \to n=\infty$

39. **[Practice]** In the **ground state** of manganese ($Z=25$), how many electrons have **$m_l = 0$**?
    a) $11$
    b) $13$
    c) $15$
    d) $9$

40. **[Practice]** Which statement correctly defines the **wave function $\psi$** in quantum mechanics?
    a) $\psi$ is always positive and equals electron charge
    b) $\psi^2$ gives the probability density of finding the electron at a point
    c) $\psi$ gives the exact circular orbit radius of the electron
    d) $\psi = 0$ means the nucleus is located at that point

### Answer Key
1. b
2. d
3. c
4. c
5. d
6. b
7. d
8. c
9. a
10. b
11. b
12. c
13. c
14. c
15. a
16. b
17. c
18. c
19. c
20. a
21. b
22. b
23. a
24. d
25. c
26. d
27. b
28. a
29. c
30. c
31. b
32. b
33. c
34. b
35. a
36. b
37. a
38. b
39. b
40. b

### Detailed Explanations
1. **b:** Statement I describes the discrete line emission spectrum of excited H atoms (true). Statement II: $\nu \propto Z^2(1/n_1^2 - 1/n_2^2)$. For $\text{He}^+$ ($Z=2$) 2nd Balmer ($4\to 2$): $4(1/4 - 1/16) = 3/4$. For H ($Z=1$) 1st Lyman ($2\to 1$): $1(1 - 1/4) = 3/4$. Equal! Both true!
2. **d:** Balmer series uses $n_1 = 2$: $n_2=3 \to R(1/4 - 1/9) = 5R/36$; $n_2=4 \to R(1/4 - 1/16) = 3R/16$; $n_2=5 \to R(1/4 - 1/25) = 21R/100$.
3. **c:** $E(L_1) = 13.6(3/4)$; $E(B_1) = 13.6(5/36)$. $x = \dfrac{3/4}{5/36} = \dfrac{27}{5} = 5.4 = 54 \times 10^{-1} \implies k = 54$.
4. **c:** First excited state means $n = 2$. $E = -13.6 \times \dfrac{4^2}{2^2} = -13.6 \times 4 = -54.4\text{ eV} \implies |E| \approx 54\text{ eV}$.
5. **d:** Quantum mechanics replaces fixed circular Bohr trajectories with 3D probability orbitals due to Heisenberg's uncertainty principle.
6. **b:** $r = a_0 \dfrac{n^2}{Z} = a_0 \dfrac{2^2}{2} = 2a_0$.
7. **d:** In a multi-electron atom, orbitals inside the same subshell ($n, l$ equal) are degenerate. Both D and E are $3d$ ($n=3, l=2$).
8. **c:** $\lambda = 900\text{ nm} = 9 \times 10^{-5}\text{ cm}$. $\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2} = \dfrac{1}{\lambda R_H} = \dfrac{1}{9 \times 10^{-5} \times 10^5} = \dfrac{1}{9}$. Exact solution: $n_1 = 3, n_2 = \infty$ (Paschen series limit!).
9. **a:** For H atom ($1\text{ e}^-$), energy depends only on $n$. Lowest $n$ among choices is $n=3$ → (B) $3p_x$, (C) $3d_{x^2-y^2}$, (D) $3d_{z^2}$.
10. **b:** $2p_x$ and $2p_y$ have equal energy (degenerate, Statement II true), so $\Delta E = 0$ and NO spectral line is emitted (Statement I false).
11. **b:** $\text{KE} = -E = -(-3.4) = 3.4\text{ eV} = 34 \times 10^{-1}\text{ eV} \implies x = 34$.
12. **c:** $\lambda = 5800\text{ \AA} = 5.8 \times 10^{-5}\text{ cm}$. $\bar{\nu} = \dfrac{1}{5.8 \times 10^{-5}} = 17241\text{ cm}^{-1} = 1724 \times 10\text{ cm}^{-1} \implies x = 1724$.
13. **c:** Einsteinium ($Z=99$) is an actinoid right after Cf ($98$): $[\text{Rn}]5f^{11}6d^07s^2$.
14. **c:** Shell $n=4$ holds $4s^2, 4p^6, 4d^{10}, 4f^{14} = 32$ electrons total. Exactly half ($16$) have $m_s = +1/2$.
15. **a:** Rb ($Z=37$) $= [\text{Kr}]5s^1$. So $n=5, l=0, m_l=0, m_s=+1/2$.
16. **b:** 5th excited state is $n_2 = 6$; 1st excited state is $n_1 = 2$. $\Delta n = 4 \implies N = 4(5)/2 = 10$ lines.
17. **c:** $E = \dfrac{1240}{242} = 5.124\text{ eV/atom}$. Multiply by $96.485\text{ kJ mol}^{-1}/\text{eV}$: $5.124 \times 96.485 \approx 494\text{ kJ mol}^{-1}$.
18. **c:** Radial nodes $= n - l - 1$: $7s \to 6$; $7p \to 5$; $6s \to 5$; $8p \to 6$; $8d \to 5$. Three orbitals ($7p, 6s, 8d$) have $5$ radial nodes.
19. **c:** $v \propto Z/n$. Smaller $Z$ *decreases* speed (Statement I false); smaller $n$ *increases* speed (Statement II true).
20. **a:** $5d$: $n=5, l=2 \implies$ angular nodes $= l = 2$, radial nodes $= 5 - 2 - 1 = 2$.
21. **b:** $\dfrac{1}{\lambda} = 1.097\times 10^7\left(\dfrac{1}{4} - \dfrac{1}{16}\right) = 2.057\times 10^6\text{ m}^{-1} \implies \lambda = 4.862\times 10^{-7}\text{ m} = 486.2\text{ nm}$ (blue-green Balmer line!).
22. **b:** $E \propto -Z^2/n^2$. Ratio $= \dfrac{1^2/2^2}{3^2/1^2} = \dfrac{1/4}{9} = 1 : 36$.
23. **a:** $r = a_0 \dfrac{2^2}{4} = a_0$.
24. **d:** Angular nodes $= l = 3$ for every $f$ orbital.
25. **c:** $n=3, l=2$ is the $3d$ subshell → $2(2l+1) = 10$ electrons.
26. **d:** $\text{Fe}^{2+}$ has $24\text{ e}^-$, $\text{Fe}^{3+}$ has $23\text{ e}^-$ (different counts!). All other pairs match ($14, 10, 18$).
27. **b:** Radial nodes of $5f$ ($n=5, l=3$) $= 5 - 3 - 1 = 1$.
28. **a:** $p_z$ lies along Z, so its nodal plane is the perpendicular **$xy$-plane**.
29. **c:** V ($Z=23$) $= 1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^3\,4s^2$. Sum of $p$ electrons $= 6 + 6 = 12$.
30. **c:** $\lambda_0 = \dfrac{1240}{2.3} \approx 539\text{ nm}$.
31. **b:** $E = h\nu = (6.626\times 10^{-34})(5\times 10^{14}) = 3.31\times 10^{-19}\text{ J}$.
32. **b:** Series limits ($n_2 = \infty$): $\dfrac{1}{\lambda_{\text{L}}} = R/1^2 = R$, $\dfrac{1}{\lambda_{\text{B}}} = R/2^2 = R/4$. So $\lambda_{\text{L}}/\lambda_{\text{B}} = 1 : 4$.
33. **c:** Total energy $= 10\text{ W} \times 4\text{ s} = 40\text{ J}$. Photons $= \dfrac{40}{2\times 10^{-19}} = 2 \times 10^{20}$.
34. **b:** Ni ($[\text{Ar}]3d^8 4s^2$) loses two $4s$ electrons $\to [\text{Ar}]3d^8$. In five $3d$ boxes: 3 paired, **$2$ unpaired**.
35. **a:** Ga ($Z=31$) $= [\text{Ar}]3d^{10}4s^2 4p^1$. Remove $4p^1$ to form $\text{Ga}^+ \to [\text{Ar}]3d^{10}4s^2$. Valence electrons are in $4s$ ($l = 0$).
36. **b:** For $n=3$, max $l$ is $n-1 = 2$ ($d$), so $f$ ($l=3$) cannot exist in shell $3$.
37. **a:** $\lambda = \dfrac{12.27}{\sqrt{1600}} = \dfrac{12.27}{40} = 0.307 \approx 0.31\text{ \AA}$.
38. **b:** Check gaps in H: $1\to 2 = 10.2\text{ eV}$; $2\to 3 = 1.89\text{ eV}$; $3\to 4 = 0.66\text{ eV}$; $4\to\infty = 0.85\text{ eV}$. Clearly **$n=1\to 2$** is by far the largest!
39. **b:** Mn ($Z=25$) $= 1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,3d^5\,4s^2$. Counting electrons with $m_l = 0$ in each subshell: $1s(2) + 2s(2) + 2p_0(2) + 3s(2) + 3p_0(2) + 3d_0(1) + 4s(2) = 13$.
40. **b:** $\psi$ itself can be $+$ or $-$ (phase) and has no direct probability meaning; **$\psi^2$** gives probability density.
