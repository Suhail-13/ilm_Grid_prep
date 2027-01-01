# Unit 19: Electronic Devices (Class 12 — Sequence 19 of 19)

## Complete List of AMUEEE Topics in Unit 19

- Topic 19.1: Semiconductors; semiconductor diode—I-V characteristics in forward and reverse bias, diode as a rectifier.
- Topic 19.2: I-V characteristics of LED, photodiode, solar cell and Zener diode; Zener diode as a voltage regulator.

---

## Topic 19.1: Semiconductors, p-n Junction Diode, I-V Characteristics, and Rectifiers

### Full Detailed Explanation

#### Everyday Intuition
Copper lets electricity rush through effortlessly (**conductor**), while glass blocks it completely (**insulator**). A **Semiconductor** (like silicon or germanium) sits right in the middle: when you join a p-type and an n-type semiconductor, you get a **p-n junction diode**—a one-way electrical valve that lets current flow easily in one direction (**forward bias**) and blocks it in the opposite direction (**reverse bias**). That one-way valve turns AC wall power into DC power (**rectification**) for your phone charger!

#### Step-by-Step Concept Mechanism
1. **Types of Semiconductors:**
   - **Intrinsic Semiconductors:** Pure $\text{Si}$ or $\text{Ge}$ ($n_e = n_h = n_i$). At $T = 0\text{ K}$, behaves as a **perfect insulator** (valence band full, conduction band empty).
   - **Extrinsic Semiconductors:** Doped with impurity atoms to boost conductivity:
     * **n-type:** Doped with pentavalent atoms ($\text{P, As, Sb}$). Majority carriers = **electrons** ($n_e \gg n_h$).
     * **p-type:** Doped with trivalent atoms ($\text{B, Al, In}$). Majority carriers = **holes** ($n_h \gg n_e$).
   - **Mass Action Law:** $n_e n_h = n_i^{2}$.
   - **Band Gaps (at room temperature):** $\text{Ge} \approx 0.7\text{ eV}$, $\text{Si} \approx 1.1\text{ eV}$.
2. **p-n Junction Biasing & I-V Characteristics:**
   - **Depletion Region:** Thin layer near the junction stripped of free carriers; contains fixed immobile ions creating a **barrier potential** ($\sim 0.7\text{ V}$ for $\text{Si}$, $\sim 0.3\text{ V}$ for $\text{Ge}$).
   - **Forward Bias** ($p$ to $+$, $n$ to $-$): Depletion layer narrows, resistance drops, current rises sharply (in $\text{mA}$) after the **knee voltage**.
   - **Reverse Bias** ($p$ to $-$, $n$ to $+$): Depletion layer widens, resistance becomes very high, tiny leakage current (in $\mu\text{A}$) flows until **breakdown voltage**.
3. **Diode as a Rectifier:**
   - **Half-Wave Rectifier:** Uses **1 diode**. Conducts only during one half-cycle of AC.
     * Ripple frequency: $f_{\text{out}} = f_{\text{in}}$ (for $50\text{ Hz}$ AC, output is $50\text{ Hz}$).
     * Maximum efficiency: $\eta_{\max} \approx 40.6\%$.
   - **Full-Wave Rectifier** (Centre-tap or Bridge): Uses **2 or 4 diodes**. Conducts during BOTH half-cycles.
     * Ripple frequency: $f_{\text{out}} = 2 f_{\text{in}}$ (for $50\text{ Hz}$ AC, output is $100\text{ Hz}$).
     * Maximum efficiency: $\eta_{\max} \approx 81.2\%$.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 155" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="155" fill="#ffffff"/>
  <line x1="180" y1="15" x2="180" y2="140" stroke="#0f172a" stroke-width="2"/>
  <line x1="30" y1="95" x2="330" y2="95" stroke="#0f172a" stroke-width="2"/>
  <!-- Forward bias curve -->
  <path d="M 180 95 L 225 95 Q 245 92 265 25" fill="none" stroke="#16a34a" stroke-width="2.5"/>
  <!-- Reverse bias leakage + breakdown -->
  <path d="M 180 95 L 110 98 L 85 138" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <text x="268" y="32" font-family="sans-serif" font-size="11" fill="#16a34a">Forward (mA)</text>
  <text x="45" y="128" font-family="sans-serif" font-size="11" fill="#dc2626">Breakdown</text>
  <text x="225" y="112" font-family="sans-serif" font-size="10" fill="#0f172a">Knee V</text>
  <text x="180" y="151" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">p-n Junction Diode I-V Characteristic</text>
</svg>

#### Formulas, Symbols & SI Units
- Mass action law: $n_e n_h = n_i^{2}$
- Half-wave ripple frequency: $f_{\text{out}} = f_{\text{in}}$
- Full-wave ripple frequency: $f_{\text{out}} = 2 f_{\text{in}}$
- $n_e, n_h, n_i$: Carrier concentrations, SI unit is $\text{m}^{-3}$.

#### Common Mistakes & Traps
- **Trap 1:** Confusing half-wave and full-wave rectifier output frequencies. Remember: full-wave **doubles** the frequency ($2f_{\text{in}}$).
- **Trap 2:** Forgetting that an ideal diode in forward bias is a short circuit ($0\ \Omega$) and in reverse bias is an open circuit ($\infty\ \Omega$).

#### AMUEEE Speed Shortcuts
- **Bridge Rectifier Output:** For a full-wave bridge with AC across opposite corners, both half-cycles drive load current in the same direction, giving $f_{\text{out}} = 2f_{\text{in}}$.

---

### Solved Examples (Topic 19.1)

#### Example 1 (Basic Foundation)
**Question:** A $50\text{ Hz}$ AC mains is fed into a full-wave rectifier. What is the ripple frequency of the DC output?
**Solution:**
- Step 1: $f_{\text{out}} = 2 f_{\text{in}} = 2 \times 50 = 100\text{ Hz}$.

#### Example 2 (Application)
**Question:** In an intrinsic semiconductor, $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$. After doping, $n_e = 4.5 \times 10^{22}\text{ m}^{-3}$. Find $n_h$.
**Solution:**
- Step 1: $n_h = \frac{n_i^{2}}{n_e} = \frac{(1.5 \times 10^{16})^{2}}{4.5 \times 10^{22}} = \frac{2.25 \times 10^{32}}{4.5 \times 10^{22}} = 5 \times 10^{9}\text{ m}^{-3}$.

#### Example 3 (AMUEEE Entrance Level)
**Question:** An ideal diode is connected in series with a $100\ \Omega$ resistor across a $10\text{ V}$ DC supply. Find the current when (a) forward biased and (b) reverse biased.
**Solution:**
- Step 1: (a) Forward biased: $I = \frac{10}{100} = 0.1\text{ A}$. (b) Reverse biased: $I = 0\text{ A}$.

#### Example 4 (Application)
**Question:** A sinusoidal voltage $V = 20\sin(100\pi t)\text{ V}$ is applied to an ideal half-wave rectifier with a load resistor $R_L = 100\ \Omega$. Find (a) peak current, (b) average DC load current, and (c) ripple frequency.
**Solution:**
- Step 1: Peak current $I_0 = \frac{V_0}{R_L} = \frac{20}{100} = 0.2\text{ A}$.
- Step 2: Average DC current $I_{\text{dc}} = \frac{I_0}{\pi} = \frac{0.2}{3.14} \approx 0.064\text{ A} = 64\text{ mA}$.
- Step 3: Input frequency $f_{\text{in}} = \frac{100\pi}{2\pi} = 50\text{ Hz}$. For a half-wave rectifier, $f_{\text{out}} = f_{\text{in}} = 50\text{ Hz}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** Two ideal silicon diodes (each with forward knee drop $0.7\text{ V}$ and zero forward resistance) are connected in **parallel** in opposite directions, in series with a $430\ \Omega$ resistor across a $5.0\text{ V}$ DC battery. Find the current through the resistor.
**Solution:**
- Step 1: Because the diodes are anti-parallel, one diode is forward biased (drop $0.7\text{ V}$) and the other is reverse biased (open circuit).
- Step 2: Voltage across the resistor $= 5.0 - 0.7 = 4.3\text{ V}$.
- Step 3: Current $I = \frac{4.3\text{ V}}{430\ \Omega} = 0.01\text{ A} = 10\text{ mA}$.

---

### "Try These" Questions (Topic 19.1)
1. **[AMUEEE 2017]** The band gap in $\text{Ge}$ and $\text{Si}$ in $\text{eV}$ respectively is:
   a) $0.7, 1.1$
   b) $1.1, 0.7$
   c) $1.1, 0$
   d) $0, 1.1$

2. **[AMUEEE 2017]** In a semiconductor crystal, if the current flows due to breakage of crystal bonds, then the semiconductor is called:
   a) Donor
   b) Acceptor
   c) Intrinsic semiconductor
   d) Extrinsic semiconductor

3. **[AMUEEE Pattern Practice]** In a half-wave rectifier, the alternating current is supplied at $50\text{ cycles/s}$. The number of pulses of rectified current obtained in one second is:
   a) $25$
   b) $50$
   c) $100$
   d) $200$

4. **[AMUEEE Pattern Practice]** At absolute zero ($T = 0\text{ K}$), an intrinsic semiconductor behaves as:
   a) A super-conductor
   b) A perfect insulator
   c) An n-type semiconductor
   d) A p-type semiconductor

5. **[Practice Question]** In an n-type semiconductor, majority charge carriers are:
   a) Holes
   b) Electrons
   c) Protons
   d) Neutrons

6. **[Practice Question]** The maximum theoretical efficiency of a full-wave rectifier is approximately:
   a) $40.6\%$
   b) $50\%$
   c) $81.2\%$
   d) $100\%$

7. **[Practice Question]** In reverse bias, the width of the depletion layer:
   a) Increases
   b) Decreases
   c) Remains unchanged
   d) Becomes zero

8. **[AMUEEE 2015]** The circuit shown in the figure contains two diodes, each with a forward resistance of $50\ \Omega$ and infinite reverse resistance. If the battery voltage is $6\text{ V}$, the current through the $100\ \Omega$ resistance is:
   a) zero
   b) $0.02\text{ A}$
   c) $0.03\text{ A}$
   d) $0.036\text{ A}$

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2015: Two Diodes Parallel Branch Circuit (6 V)" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="207" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2015: Two-Diode Circuit (R_f = 50 Ω, R_r = ∞)</text>
  <!-- Left and right vertical rails -->
  <line x1="140" y1="55" x2="140" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <line x1="500" y1="55" x2="500" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <!-- Top branch: D1 forward (pointing right) + 150 ohm -->
  <line x1="140" y1="55" x2="215" y2="55" stroke="#0F9D58" stroke-width="2.2"/>
  <polygon points="215,43 215,67 242,55" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="2"/>
  <line x1="242" y1="43" x2="242" y2="67" stroke="#0F9D58" stroke-width="2.4"/>
  <text x="228" y="38" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">D₁ (FB)</text>
  <line x1="242" y1="55" x2="315" y2="55" stroke="#0F9D58" stroke-width="2.2"/>
  <polyline points="315,55 323,46 335,64 347,46 359,64 371,46 383,64 391,55" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="353" y="40" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">150 Ω</text>
  <line x1="391" y1="55" x2="500" y2="55" stroke="#0F9D58" stroke-width="2.2"/>
  <!-- Middle branch: D2 reverse (pointing left) + 50 ohm -->
  <line x1="140" y1="112" x2="215" y2="112" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
  <line x1="215" y1="100" x2="215" y2="124" stroke="#DC2626" stroke-width="2.4"/>
  <polygon points="242,100 242,124 215,112" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="2"/>
  <text x="228" y="95" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">D₂ (RB: open)</text>
  <line x1="242" y1="112" x2="315" y2="112" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
  <polyline points="315,112 323,103 335,121 347,103 359,121 371,103 383,121 391,112" fill="none" stroke="#64748B" stroke-width="2"/>
  <text x="353" y="97" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748B">50 Ω</text>
  <line x1="391" y1="112" x2="500" y2="112" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Bottom branch: 6 V battery (+ on left) + 100 ohm -->
  <line x1="140" y1="175" x2="225" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <line x1="225" y1="158" x2="225" y2="192" stroke="#2563EB" stroke-width="2.8"/>
  <line x1="238" y1="166" x2="238" y2="184" stroke="#2563EB" stroke-width="4.2"/>
  <text x="214" y="160" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">+</text>
  <text x="246" y="162" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#2563EB">−</text>
  <text x="232" y="203" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">6 V</text>
  <line x1="238" y1="175" x2="315" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <polyline points="315,175 323,166 335,184 347,166 359,184 371,166 383,184 391,175" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="353" y="203" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">100 Ω</text>
  <line x1="391" y1="175" x2="500" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <!-- Junction dots -->
  <circle cx="140" cy="112" r="3.5" fill="currentColor"/>
  <circle cx="500" cy="112" r="3.5" fill="currentColor"/>
</svg>

9. **[Practice Question]** The depletion region of an unbiased p-n junction contains:
   a) Mobile electrons only
   b) Mobile holes only
   c) Immobile ionized donor and acceptor atoms
   d) Neutral dopant atoms only

10. **[Practice Question]** The forbidden energy gap in a typical insulator (like diamond) is:
   a) $0\text{ eV}$
   b) $0.7\text{ eV}$
   c) $1.1\text{ eV}$
   d) $> 3\text{ eV}$

11. **[Practice Question]** In a p-type semiconductor, the electrical neutrality of the crystal as a whole is:
   a) Positively charged
   b) Negatively charged
   c) Electrically neutral
   d) Dependent on temperature

12. **[Practice Question]** When a silicon p-n junction is doped more heavily, the width of its depletion layer:
   a) Increases
   b) Decreases
   c) Remains unchanged
   d) Becomes infinite

13. **[Practice Question]** The dynamic resistance of a forward-biased p-n junction diode is defined as:
   a) $\frac{V}{I}$
   b) $\frac{\Delta V}{\Delta I}$
   c) $\frac{\Delta I}{\Delta V}$
   d) $V \cdot I$

14. **[Practice Question]** A $100\text{ Hz}$ sinusoidal AC is fed to a centre-tapped full-wave rectifier. The fundamental ripple frequency of the output is:
   a) $50\text{ Hz}$
   b) $100\text{ Hz}$
   c) $200\text{ Hz}$
   d) $400\text{ Hz}$

15. **[Practice Question]** The resistance of a pure semiconductor when its temperature is increased from $300\text{ K}$ to $400\text{ K}$:
   a) Increases
   b) Decreases
   c) Remains constant
   d) Becomes infinite

#### Answer Key (Topic 19.1)
1. a
2. c
3. b
4. b
5. b
6. c
7. a
8. b
9. c
10. d
11. c
12. b
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 19.1)
1. **a:** Band gap is $\approx 0.7\text{ eV}$ for $\text{Ge}$ and $\approx 1.1\text{ eV}$ for $\text{Si}$.
2. **c:** Bond breakage generates equal electron-hole pairs—intrinsic conduction.
3. **b:** Half-wave rectification passes one pulse per cycle, so $50\text{ pulses/s}$.
4. **b:** At $0\text{ K}$, no thermal excitation occurs, so no free carriers exist.
5. **b:** Pentavalent doping supplies excess electrons as majority carriers.
6. **c:** Full-wave rectification has $\eta_{\max} \approx 81.2\%$.
7. **a:** Reverse bias pulls carriers away from the junction, widening the depletion region.
8. **b:** Diode $D_1$ (top branch) is forward biased ($50\ \Omega$ internal resistance) in series with $150\ \Omega$, giving $200\ \Omega$. Diode $D_2$ (middle branch) is reverse biased (open circuit). Total resistance $= 200 + 100 = 300\ \Omega$, so $I = \frac{6}{300} = 0.02\text{ A}$.
9. **c:** Diffusion leaves behind fixed positively charged donor ions on the n-side and fixed negatively charged acceptor ions on the p-side.
10. **d:** Insulators have large band gaps ($E_g > 3\text{ eV}$; diamond $\approx 5.4\text{ eV}$), preventing thermal excitation at room temperature.
11. **c:** Every trivalent acceptor atom is initially neutral, so a doped p-type semiconductor remains electrically neutral overall.
12. **b:** Higher dopant density provides the same balancing space charge in a narrower depletion region.
13. **b:** Because the $I$–$V$ curve is non-linear, dynamic (AC) resistance is the reciprocal slope $r_d = \frac{\Delta V}{\Delta I}$.
14. **c:** Full-wave rectification produces two output pulses per AC cycle: $f_{\text{out}} = 2 f_{\text{in}} = 200\text{ Hz}$.
15. **b:** Semiconductors have a negative temperature coefficient of resistance because thermal generation rapidly increases carrier concentration.

---

## Topic 19.2: I-V Characteristics of LED, Photodiode, Solar Cell, and Zener Diode (Voltage Regulator)

### Full Detailed Explanation

#### Everyday Intuition
Special diodes are built for specific jobs: **LEDs** glow when forward-biased (indicators, bulbs); **photodiodes** act as light sensors (operated in reverse bias); **solar cells** generate voltage from sunlight with zero external battery; and **Zener diodes** act like pressure-relief valves for voltage—holding the output steady even if the input fluctuates (**voltage regulator**)!

#### Step-by-Step Concept Mechanism
1. **LED (Light Emitting Diode):**
   - Heavily doped p-n junction operated in **forward bias**.
   - Radiative recombination of electrons and holes emits photons; band gap sets the colour ($E_g = \frac{hc}{\lambda}$).
2. **Photodiode:**
   - Operated in **reverse bias** so illumination increases reverse saturation current proportionally to light intensity.
   - Used in optical receivers and light meters.
3. **Solar Cell (Photovoltaic Cell):**
   - Unbiased p-n junction that converts light directly into electrical energy via photovoltaic effect.
   - Quadrant IV of I-V plot: open-circuit voltage $V_{oc}$ and short-circuit current $I_{sc}$.
4. **Zener Diode & Voltage Regulator:**
   - Heavily doped p-n junction with a very thin depletion layer, designed to operate safely in the **reverse breakdown region**.
   - Holds voltage constant at $V_Z$ across the load $R_L$:
     * Series current: $I_S = \frac{V_{\text{in}} - V_Z}{R_S}$.
     * Load current: $I_L = \frac{V_Z}{R_L}$.
     * Zener current: $I_Z = I_S - I_L$.

<svg width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="360" height="150" fill="#ffffff"/>
  <!-- Input Supply -->
  <line x1="30" y1="45" x2="70" y2="45" stroke="#0f172a" stroke-width="2"/>
  <line x1="30" y1="120" x2="310" y2="120" stroke="#0f172a" stroke-width="2"/>
  <text x="25" y="86" font-family="sans-serif" font-size="11" fill="#0f172a">Vin</text>
  <!-- Series Resistor Rs -->
  <rect x="70" y="37" width="60" height="16" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="100" y="28" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#b45309">Rs</text>
  <line x1="130" y1="45" x2="210" y2="45" stroke="#0f172a" stroke-width="2"/>
  <!-- Zener Branch -->
  <line x1="210" y1="45" x2="210" y2="120" stroke="#2563eb" stroke-width="2"/>
  <circle cx="210" cy="82" r="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="210" y="86" font-family="sans-serif" font-size="10" text-anchor="middle" fill="#1e3a8a">Z</text>
  <!-- Load RL Branch -->
  <line x1="210" y1="45" x2="310" y2="45" stroke="#0f172a" stroke-width="2"/>
  <rect x="302" y="62" width="16" height="42" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="335" y="86" font-family="sans-serif" font-size="11" fill="#166534">RL</text>
  <line x1="310" y1="104" x2="310" y2="120" stroke="#0f172a" stroke-width="2"/>
  <text x="180" y="142" font-family="sans-serif" font-size="11" text-anchor="middle" fill="#0f172a">I_S = I_Z + I_L  (V_L = V_Z)</text>
</svg>

#### Formulas, Symbols & SI Units
- Series current: $I_S = \frac{V_{\text{in}} - V_Z}{R_S}$
- Load current: $I_L = \frac{V_Z}{R_L}$
- Zener current: $I_Z = I_S - I_L$
- $V_Z$: Zener breakdown voltage, SI unit is volt ($\text{V}$).

#### Common Mistakes & Traps
- **Trap 1:** Forgetting to subtract $I_L$ from $I_S$ when finding Zener current $I_Z$!
- **Trap 2:** Operating an LED in reverse bias (it does not emit light and can be damaged).

#### AMUEEE Speed Shortcuts
- **Nodal Zener Check:** Compute $I_S = \frac{V_{\text{in}} - V_Z}{R_S}$ and $I_L = \frac{V_Z}{R_L}$ separately, then $I_Z = I_S - I_L$.

---

### Solved Examples (Topic 19.2)

#### Example 1 (Basic Foundation)
**Question:** A Zener diode has $V_Z = 6\text{ V}$ in a regulator with $V_{\text{in}} = 10\text{ V}$, $R_S = 200\ \Omega$, and $R_L = 600\ \Omega$. Find $I_S$, $I_L$, and $I_Z$.
**Solution:**
- Step 1: $I_S = \frac{10 - 6}{200} = 0.02\text{ A} = 20\text{ mA}$.
- Step 2: $I_L = \frac{6}{600} = 0.01\text{ A} = 10\text{ mA}$.
- Step 3: $I_Z = 20 - 10 = 10\text{ mA}$.

#### Example 2 (Application)
**Question:** Which bias is normally used for (a) LED and (b) photodiode?
**Solution:**
- Step 1: (a) Forward bias; (b) Reverse bias.

#### Example 3 (AMUEEE Entrance Level)
**Question:** In a Zener regulator with $R_S = 100\ \Omega$, $R_L = 400\ \Omega$, $V_Z = 8\text{ V}$, and $V_{\text{in}} = 12\text{ V}$, find the Zener current.
**Solution:**
- Step 1: $I_S = \frac{12 - 8}{100} = 40\text{ mA}$, $I_L = \frac{8}{400} = 20\text{ mA} \implies I_Z = 20\text{ mA}$.

#### Example 4 (Application)
**Question:** What is the maximum wavelength of light that a photodiode fabricated from a semiconductor with band gap $E_g = 2.48\text{ eV}$ can detect?
**Solution:**
- Step 1: For electron-hole pair creation, photon energy must satisfy $E = \frac{hc}{\lambda} \ge E_g$.
- Step 2: $\lambda_{\max} = \frac{hc}{E_g} \approx \frac{1240\text{ eV}\cdot\text{nm}}{2.48\text{ eV}} = 500\text{ nm}$.

#### Example 5 (AMUEEE Entrance Level)
**Question:** A $10\text{ V}$ Zener diode regulates voltage across a fixed $1\text{ k}\Omega$ load with a series resistor $R_S = 200\ \Omega$. If the unregulated input voltage varies from $14\text{ V}$ to $18\text{ V}$, find the minimum and maximum Zener currents.
**Solution:**
- Step 1: Constant load current $I_L = \frac{V_Z}{R_L} = \frac{10}{1000} = 10\text{ mA}$.
- Step 2: At $V_{\text{in}} = 14\text{ V}$: $I_{S,\min} = \frac{14 - 10}{200} = 20\text{ mA} \implies I_{Z,\min} = 20 - 10 = 10\text{ mA}$.
- Step 3: At $V_{\text{in}} = 18\text{ V}$: $I_{S,\max} = \frac{18 - 10}{200} = 40\text{ mA} \implies I_{Z,\max} = 40 - 10 = 30\text{ mA}$.

---

### "Try These" Questions (Topic 19.2)
1. **[AMUEEE 2015]** Which of the following statements is NOT true for a Zener diode?
   a) It is used as a voltage regulator
   b) It is fabricated by heavily doping both p and n sides of the junction
   c) Its depletion region is very thin
   d) The electric field of the junction is very low

2. **[AMUEEE Pattern Practice]** In a Zener diode voltage regulator, the unregulated input voltage is $15\text{ V}$, series resistor $R_S = 1\text{ k}\Omega$, load resistor $R_L = 2\text{ k}\Omega$, and $V_Z = 10\text{ V}$. What is the current through the Zener diode?
   a) $0\text{ mA}$
   b) $5\text{ mA}$
   c) $10\text{ mA}$
   d) $15\text{ mA}$

3. **[AMUEEE 2025]** What is the current through the Zener diode for the circuit with $9\text{ V}$ source, $R_S = 200\ \Omega$, $R_L = 800\ \Omega$, and $V_Z = 5.6\text{ V}$?
   a) $7\text{ mA}$
   b) $15\text{ mA}$
   c) $17\text{ mA}$
   d) $10\text{ mA}$

4. **[AMUEEE 2026]** Over what range of input voltage will a Zener circuit maintain $30\text{ V}$ across a $2000\ \Omega$ load, assuming $R_S = 200\ \Omega$ and Zener maximum current rating $I_{Z,\max} = 25\text{ mA}$?
   a) $13\text{ V}$ to $18\text{ V}$
   b) $23\text{ V}$ to $28\text{ V}$
   c) $33\text{ V}$ to $38\text{ V}$
   d) $43\text{ V}$ to $48\text{ V}$

5. **[Practice Question]** A solar cell operates primarily in:
   a) Forward bias with external battery
   b) Reverse bias with external battery
   c) Unbiased photovoltaic mode
   d) Avalanche breakdown mode

6. **[Practice Question]** A photodiode is usually operated in:
   a) Forward bias
   b) Reverse bias
   c) Open circuit
   d) Short circuit

7. **[Practice Question]** The colour of light emitted by an LED depends mainly on:
   a) Forward current magnitude
   b) Semiconductor material / band gap
   c) Ambient temperature only
   d) Junction area

8. **[AMUEEE 2022]** A $7.2\text{ V}$ Zener is used in the circuit shown in the figure below and the load current is to vary from $12\text{ mA}$ to $100\text{ mA}$. Find the value of series resistance $R$ to maintain a voltage of $7.2\text{ V}$ across the load. The input voltage is constant at $12\text{ V}$ and the minimum Zener current is $10\text{ mA}$:
   a) $13.5\ \Omega$
   b) $23.5\ \Omega$
   c) $33.5\ \Omega$
   d) $43.5\ \Omega$

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2022: 7.2 V Zener Voltage Regulator Circuit" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="207" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2022: 7.2 V Zener Regulator (E_i = 12 V, i_L = 12–100 mA)</text>
  <!-- Source -->
  <line x1="110" y1="60" x2="110" y2="108" stroke="currentColor" stroke-width="2.2"/>
  <line x1="94" y1="108" x2="126" y2="108" stroke="#2563EB" stroke-width="2.8"/>
  <line x1="101" y1="120" x2="119" y2="120" stroke="#2563EB" stroke-width="4"/>
  <line x1="110" y1="120" x2="110" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <text x="86" y="119" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#2563EB">E_i = 12 V</text>
  <!-- Top rail and series resistor R -->
  <line x1="110" y1="60" x2="195" y2="60" stroke="currentColor" stroke-width="2.2"/>
  <text x="165" y="51" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">I →</text>
  <polyline points="195,60 203,51 215,69 227,51 239,69 251,51 263,69 271,60" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="233" y="45" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">R = ?</text>
  <line x1="271" y1="60" x2="520" y2="60" stroke="currentColor" stroke-width="2.2"/>
  <text x="392" y="51" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">i_L →</text>
  <!-- Bottom rail -->
  <line x1="110" y1="175" x2="520" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <!-- Zener branch (pointing up = reverse biased) -->
  <line x1="330" y1="60" x2="330" y2="105" stroke="#DC2626" stroke-width="2.2"/>
  <polyline points="315,109 320,105 340,105 345,101" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <polygon points="318,128 342,128 330,105" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="2"/>
  <line x1="330" y1="128" x2="330" y2="175" stroke="#DC2626" stroke-width="2.2"/>
  <text x="352" y="102" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">I_Z ↓</text>
  <text x="352" y="124" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">V_Z = 7.2 V</text>
  <!-- Load RL branch -->
  <line x1="455" y1="60" x2="455" y2="85" stroke="#0F9D58" stroke-width="2.2"/>
  <polyline points="455,85 446,93 464,105 446,117 464,129 446,141 464,151 455,157" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <line x1="455" y1="157" x2="455" y2="175" stroke="#0F9D58" stroke-width="2.2"/>
  <line x1="438" y1="145" x2="474" y2="95" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="480" y="122" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">R_L</text>
  <!-- Output Eo -->
  <circle cx="520" cy="60" r="3.5" fill="currentColor"/>
  <circle cx="520" cy="175" r="3.5" fill="currentColor"/>
  <text x="536" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="currentColor">E_o = 7.2 V</text>
  <circle cx="330" cy="60" r="3.5" fill="currentColor"/>
  <circle cx="330" cy="175" r="3.5" fill="currentColor"/>
  <circle cx="455" cy="60" r="3.5" fill="currentColor"/>
  <circle cx="455" cy="175" r="3.5" fill="currentColor"/>
</svg>

9. **[Practice Question]** A photodiode is operated in reverse bias rather than forward bias primarily because:
   a) Reverse current is always larger than forward current
   b) Fractional change in minority-carrier current due to illumination is much easier to detect
   c) Forward bias destroys light photons
   d) Reverse bias needs no semiconductor

10. **[Practice Question]** In the $I$–$V$ characteristic of a solar cell, the power-generating operating curve lies in which quadrant?
   a) First quadrant
   b) Second quadrant
   c) Third quadrant
   d) Fourth quadrant

11. **[Practice Question]** An LED emits visible red light of wavelength $620\text{ nm}$. The band gap of the semiconductor used is approximately:
   a) $1.0\text{ eV}$
   b) $1.5\text{ eV}$
   c) $2.0\text{ eV}$
   d) $3.1\text{ eV}$

12. **[Practice Question]** In a Zener voltage regulator ($V_Z = 5\text{ V}$, $V_{\text{in}} = 15\text{ V}$, $R_S = 500\ \Omega$), if the load resistor is removed (open circuit, $I_L = 0$), the power dissipated in the Zener diode is:
   a) $0\text{ mW}$
   b) $50\text{ mW}$
   c) $100\text{ mW}$
   d) $200\text{ mW}$

13. **[Practice Question]** Which of the following statements about a light-emitting diode (LED) is **correct**?
   a) It requires reverse bias to emit light
   b) It uses heavily doped direct band-gap semiconductor under forward bias
   c) It has a very high reverse breakdown voltage
   d) It converts light into DC voltage

14. **[Practice Question]** For a solar cell, the voltage across its terminals when no external load is connected ($I = 0$) is called:
   a) Short-circuit current $I_{sc}$
   b) Knee voltage $V_k$
   c) Open-circuit voltage $V_{oc}$
   d) Zener voltage $V_Z$

15. **[Practice Question]** In a Zener regulator, the maximum power rating of a $6\text{ V}$ Zener diode is $300\text{ mW}$. The maximum safe Zener current is:
   a) $20\text{ mA}$
   b) $50\text{ mA}$
   c) $100\text{ mA}$
   d) $180\text{ mA}$

#### Answer Key (Topic 19.2)
1. d
2. a
3. d
4. c
5. c
6. b
7. b
8. d
9. b
10. d
11. c
12. c
13. b
14. c
15. b

#### Step-by-Step Solutions (Topic 19.2)
1. **d:** Thin depletion layer under reverse bias creates a **very high** junction electric field, not low.
2. **a:** $I_S = \frac{15 - 10}{1000} = 5\text{ mA}$, $I_L = \frac{10}{2000} = 5\text{ mA} \implies I_Z = 5 - 5 = 0\text{ mA}$.
3. **d:** $I_S = \frac{9 - 5.6}{200} = 17\text{ mA}$, $I_L = \frac{5.6}{800} = 7\text{ mA} \implies I_Z = 17 - 7 = 10\text{ mA}$.
4. **c:** $I_L = \frac{30}{2000} = 15\text{ mA}$. Minimum $V_{\text{in}}$ (when $I_Z = 0$): $V_{\min} = V_Z + I_L R_S = 30 + 0.015(200) = 33\text{ V}$. Maximum $V_{\text{in}}$ (when $I_Z = 25\text{ mA}$, $I_S = 40\text{ mA}$): $V_{\max} = 30 + 0.040(200) = 38\text{ V}$.
5. **c:** Solar cells generate EMF directly from incident light without an external bias supply.
6. **b:** Photodiodes are reverse-biased for fast light-induced current response.
7. **b:** Photon energy matches the band gap $E_g = hc/\lambda$, determining the colour.
8. **d:** Zener current is minimum ($I_{Z,\min} = 10\text{ mA}$) when load current is maximum ($I_{L,\max} = 100\text{ mA}$). Total current $I = 100 + 10 = 110\text{ mA} = 0.11\text{ A}$. Hence $R = \frac{E_i - V_Z}{I} = \frac{12 - 7.2}{0.11} = \frac{4.8}{0.11} \approx 43.6\ \Omega \approx 43.5\ \Omega$.
9. **b:** In reverse bias, the dark current is tiny ($\mu\text{A}$), so optically generated carriers produce a large, easily measured fractional change in current.
10. **d:** A solar cell supplies current while sustaining positive voltage ($V > 0, I < 0$ relative to diode convention), placing its curve in the IV quadrant.
11. **c:** $E_g \approx \frac{1240}{620} = 2.0\text{ eV}$.
12. **c:** $I_Z = I_S = \frac{15 - 5}{500} = 20\text{ mA}$. Power $P_Z = V_Z I_Z = 5 \times 0.02 = 0.1\text{ W} = 100\text{ mW}$.
13. **b:** LEDs rely on radiative electron-hole recombination in forward-biased direct band-gap semiconductors (e.g., $\text{GaAsP}$).
14. **c:** Setting $I = 0$ on the solar cell $I$–$V$ curve gives the open-circuit voltage $V_{oc}$.
15. **b:** $I_{Z,\max} = \frac{P_{Z,\max}}{V_Z} = \frac{0.300}{6} = 0.05\text{ A} = 50\text{ mA}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2016]** The diagram shows two inputs A and B into an XOR gate ($X_1$) and an AND gate ($X_2$), whose outputs feed an OR gate ($Y$). This combination is equivalent to:
   a) OR
   b) AND
   c) NAND
   d) XOR

<svg viewBox="0 0 640 195" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2016: XOR (X₁) + AND (X₂) → OR Gate (Y)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u19q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u19q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
    <marker id="ag-u19q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
    <marker id="ae-u19q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ak-u19q16" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="632" height="187" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2016: XOR (X₁) + AND (X₂) → OR Gate (Y)</text>
  <text x="72" y="76" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="currentColor">A</text>
  <text x="72" y="142" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="currentColor">B</text>
  <line x1="90" y1="72" x2="218" y2="72" stroke="#2563EB" stroke-width="2"/>
  <line x1="90" y1="138" x2="148" y2="138" stroke="#DC2626" stroke-width="2"/>
  <line x1="148" y1="138" x2="148" y2="90" stroke="#DC2626" stroke-width="2"/>
  <line x1="148" y1="90" x2="218" y2="90" stroke="#DC2626" stroke-width="2"/>
  <line x1="176" y1="72" x2="176" y2="124" stroke="#2563EB" stroke-width="2"/>
  <line x1="176" y1="124" x2="222" y2="124" stroke="#2563EB" stroke-width="2"/>
  <line x1="148" y1="138" x2="222" y2="138" stroke="#DC2626" stroke-width="2"/>
  <!-- XOR X1 -->
  <path d="M 212 58 Q 224 81 212 104" fill="none" stroke="currentColor" stroke-width="2"/>
  <path d="M 220 58 Q 232 81 220 104 Q 262 104 282 81 Q 262 58 220 58 Z" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="2"/>
  <text x="248" y="85" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">XOR</text>
  <!-- AND X2 -->
  <path d="M 222 114 L 252 114 A 20 20 0 0 1 252 154 L 222 154 Z" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="2"/>
  <text x="246" y="138" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#B8860B">AND</text>
  <!-- Wires to OR -->
  <line x1="282" y1="81" x2="365" y2="81" stroke="currentColor" stroke-width="2"/>
  <line x1="365" y1="81" x2="365" y2="98" stroke="currentColor" stroke-width="2"/>
  <line x1="365" y1="98" x2="412" y2="98" stroke="currentColor" stroke-width="2"/>
  <text x="320" y="74" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#64748B">X₁ = A⊕B</text>
  <line x1="272" y1="134" x2="365" y2="134" stroke="currentColor" stroke-width="2"/>
  <line x1="365" y1="134" x2="365" y2="118" stroke="currentColor" stroke-width="2"/>
  <line x1="365" y1="118" x2="412" y2="118" stroke="currentColor" stroke-width="2"/>
  <text x="320" y="149" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#64748B">X₂ = A·B</text>
  <!-- OR Y -->
  <path d="M 408 85 Q 422 108 408 131 Q 452 131 474 108 Q 452 85 408 85 Z" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="2"/>
  <text x="438" y="112" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">OR</text>
  <line x1="474" y1="108" x2="545" y2="108" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#ae-u19q16)"/>
  <text x="556" y="112" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#0F9D58">Y = A + B</text>
</svg>


2. **[AMUEEE 2016]** In an n-p-n transistor circuit, the collector current is $10\text{ mA}$. If $90\%$ of the electrons emitted reach the collector, then:
   a) The emitter current will be nearly $9\text{ mA}$
   b) The emitter current will be nearly $11.1\text{ mA}$
   c) The base current will be nearly $0.9\text{ mA}$
   d) The base current will be nearly $0.3\text{ mA}$

3. **[AMUEEE Pattern Practice]** In a transistor, the collector current is $8\text{ mA}$. If $80\%$ of the electrons from emitter reach the collector, then:
   a) Base current is $2\text{ mA}$ and emitter current is $10\text{ mA}$
   b) Base current is $1.6\text{ mA}$ and emitter current is $9.6\text{ mA}$
   c) Base current is $1.6\text{ mA}$ and emitter current is $6.4\text{ mA}$
   d) Base current is $6.4\text{ mA}$ and emitter current is $8.0\text{ mA}$

4. **[AMUEEE Pattern Practice]** A Zener diode is used as a voltage regulator. When input voltage varies, the output voltage remains constant because:
   a) Its dynamic resistance in breakdown is very small
   b) It acts as a rectifier
   c) It has large forward drop
   d) It blocks all current

5. **[AMUEEE Pattern Practice]** Which of the following is true for a p-n junction diode in forward bias?
   a) Barrier potential increases
   b) Depletion width increases
   c) Diffusion current dominates over drift current
   d) Drift current dominates over diffusion current

6. **[AMUEEE Pattern Practice]** For a full-wave rectifier with input frequency $60\text{ Hz}$, the output ripple frequency is:
   a) $30\text{ Hz}$
   b) $60\text{ Hz}$
   c) $120\text{ Hz}$
   d) $240\text{ Hz}$

7. **[AMUEEE Pattern Practice]** In a Zener voltage regulator, if $R_S$ is increased while $V_{\text{in}} > V_Z$ remains fixed, the Zener current:
   a) Increases
   b) Decreases
   c) Remains unchanged
   d) Becomes infinite

8. **[AMUEEE Pattern Practice]** A photodiode is fabricated from a semiconductor with band gap $2.8\text{ eV}$. Can it detect a wavelength of $6000\text{ nm}$?
   a) Yes
   b) No, photon energy is much smaller than $2.8\text{ eV}$
   c) Only at high temperature
   d) Only in forward bias

9. **[AMUEEE Pattern Practice]** In a half-wave rectifier, if peak AC input is $V_0$, the DC output voltage is approximately:
   a) $V_0 / \pi$
   b) $2V_0 / \pi$
   c) $V_0 / \sqrt{2}$
   d) $V_0$

10. **[AMUEEE Pattern Practice]** A Zener diode breakdown is mainly due to:
    a) Thermionic emission
    b) Zener tunnelling in a heavily doped thin junction
    c) Photoelectric effect
    d) Compton scattering

11. **[Practice Question]** Adding pentavalent impurity to pure silicon produces:
    a) p-type semiconductor
    b) n-type semiconductor
    c) Insulator
    d) Superconductor

12. **[Practice Question]** Adding trivalent impurity to pure germanium produces:
    a) p-type semiconductor
    b) n-type semiconductor
    c) Insulator
    d) Metallic alloy

13. **[Practice Question]** In an intrinsic semiconductor, the number of electrons is:
    a) Greater than number of holes
    b) Less than number of holes
    c) Equal to number of holes
    d) Zero

14. **[Practice Question]** A diode conducts heavily when:
    a) Reverse biased above knee voltage
    b) Forward biased above knee voltage
    c) Unbiased
    d) Shorted across both terminals

15. **[Practice Question]** The knee voltage of a silicon diode at room temperature is about:
    a) $0.1\text{ V}$
    b) $0.3\text{ V}$
    c) $0.7\text{ V}$
    d) $2.0\text{ V}$

16. **[Practice Question]** The knee voltage of a germanium diode at room temperature is about:
    a) $0.3\text{ V}$
    b) $0.7\text{ V}$
    c) $1.5\text{ V}$
    d) $5.0\text{ V}$

17. **[Practice Question]** In a half-wave rectifier, the load current flows for:
    a) Full cycle
    b) Half cycle
    c) One-fourth cycle
    d) Zero time

18. **[Practice Question]** A Zener diode is normally connected in:
    a) Forward bias
    b) Reverse bias
    c) Series with load
    d) Parallel with AC source only

19. **[Practice Question]** Which pair consists of **universal** logic gates (each alone can implement any Boolean function)?
    a) AND and OR
    b) NAND and NOR
    c) XOR and XNOR
    d) NOT and AND

20. **[Practice Question]** Thermal generation of electron-hole pairs increases with:
    a) Decreasing temperature
    b) Increasing temperature
    c) Constant magnetic field
    d) Decreasing doping

21. **[Practice Question]** A solar cell converts:
    a) Electrical energy into light
    b) Light energy into electrical energy
    c) Chemical energy into heat
    d) AC into DC

22. **[Practice Question]** In the mass action law $n_e n_h = n_i^{2}$, doping with donors causes:
    a) $n_e$ to increase and $n_h$ to decrease
    b) Both $n_e$ and $n_h$ to increase equally
    c) $n_i$ to increase
    d) $n_e$ to decrease

23. **[Practice Question]** The reverse saturation current of a p-n junction is primarily due to:
    a) Majority carriers
    b) Minority carriers
    c) Valence electrons in bonds
    d) Core protons

24. **[Practice Question]** A diode has a forward voltage drop of $0.7\text{ V}$. If connected to a $5.7\text{ V}$ battery through a $500\ \Omega$ resistor, the current is:
    a) $10\text{ mA}$
    b) $11.4\text{ mA}$
    c) $1.4\text{ mA}$
    d) $5\text{ mA}$

25. **[Practice Question]** LEDs are made using direct band-gap compound semiconductors such as:
    a) $\text{GaAsP}$
    b) Pure $\text{Si}$ only
    c) Pure $\text{Ge}$ only
    d) $\text{NaCl}$

26. **[AMUEEE 2017]** In the adjoining figure, the input (A.C.) is across the terminals A and C and the output is across B and D. Then the output is:
    a) zero
    b) the same as input
    c) half wave rectified
    d) full wave rectified

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2017: Four-Diode Bridge Rectifier ABCD" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="207" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2017: Input AC Across A–C, Output Across B–D</text>
  <!-- Rectangle A(200,165), B(200,65), C(440,65), D(440,165) -->
  <!-- Top wire B to C: diode pointing LEFT (anode C -> cathode B) -->
  <line x1="200" y1="65" x2="305" y2="65" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="305" y1="53" x2="305" y2="77" stroke="#2563EB" stroke-width="2.4"/>
  <polygon points="332,53 332,77 305,65" fill="#2563EB" fill-opacity="0.2" stroke="#2563EB" stroke-width="2"/>
  <line x1="332" y1="65" x2="440" y2="65" stroke="#2563EB" stroke-width="2.2"/>
  <!-- Bottom wire A to D: diode pointing LEFT (anode D -> cathode A) -->
  <line x1="200" y1="165" x2="305" y2="165" stroke="#DC2626" stroke-width="2.2"/>
  <line x1="305" y1="153" x2="305" y2="177" stroke="#DC2626" stroke-width="2.4"/>
  <polygon points="332,153 332,177 305,165" fill="#DC2626" fill-opacity="0.2" stroke="#DC2626" stroke-width="2"/>
  <line x1="332" y1="165" x2="440" y2="165" stroke="#DC2626" stroke-width="2.2"/>
  <!-- Left wire A to B: diode pointing UP (anode A -> cathode B) -->
  <line x1="200" y1="165" x2="200" y2="128" stroke="#0F9D58" stroke-width="2.2"/>
  <polygon points="188,128 212,128 200,102" fill="#0F9D58" fill-opacity="0.2" stroke="#0F9D58" stroke-width="2"/>
  <line x1="188" y1="102" x2="212" y2="102" stroke="#0F9D58" stroke-width="2.4"/>
  <line x1="200" y1="102" x2="200" y2="65" stroke="#0F9D58" stroke-width="2.2"/>
  <!-- Right wire D to C: diode pointing UP (anode D -> cathode C) -->
  <line x1="440" y1="165" x2="440" y2="128" stroke="#B8860B" stroke-width="2.2"/>
  <polygon points="428,128 452,128 440,102" fill="#B8860B" fill-opacity="0.2" stroke="#B8860B" stroke-width="2"/>
  <line x1="428" y1="102" x2="452" y2="102" stroke="#B8860B" stroke-width="2.4"/>
  <line x1="440" y1="102" x2="440" y2="65" stroke="#B8860B" stroke-width="2.2"/>
  <!-- Nodes & Labels -->
  <circle cx="200" cy="65" r="4" fill="currentColor"/>
  <circle cx="440" cy="65" r="4" fill="currentColor"/>
  <circle cx="200" cy="165" r="4" fill="currentColor"/>
  <circle cx="440" cy="165" r="4" fill="currentColor"/>
  <text x="184" y="60" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="end" fill="#0F9D58">B (+ Out)</text>
  <text x="456" y="60" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="start" fill="#2563EB">C (AC In)</text>
  <text x="184" y="172" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="end" fill="#2563EB">A (AC In)</text>
  <text x="456" y="172" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="start" fill="#DC2626">D (− Out)</text>
  <text x="320" y="198" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">Current always leaves B (+) and returns to D (−) in both AC half-cycles</text>
</svg>

27. **[AMUEEE 2018]** The combination of logic gates shown in the figure yields:
    a) NAND gate
    b) OR gate
    c) NOT gate
    d) XOR gate

<svg viewBox="0 0 640 185" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2018: Two NOT Gates Feeding a NAND Gate" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="177" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2018: Bubbled-Input AND (Two NOTs → NAND Gate)</text>
  <!-- Input labels and lines -->
  <text x="115" y="74" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="currentColor">A</text>
  <text x="115" y="138" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="currentColor">B</text>
  <line x1="134" y1="70" x2="195" y2="70" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="134" y1="134" x2="195" y2="134" stroke="#DC2626" stroke-width="2.2"/>
  <!-- NOT gate A -->
  <polygon points="195,54 195,86 230,70" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="2"/>
  <circle cx="236" cy="70" r="5.5" fill="none" stroke="#2563EB" stroke-width="2"/>
  <!-- NOT gate B -->
  <polygon points="195,118 195,150 230,134" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="2"/>
  <circle cx="236" cy="134" r="5.5" fill="none" stroke="#DC2626" stroke-width="2"/>
  <!-- Connecting wires to NAND -->
  <polyline points="242,70 310,70 310,88 355,88" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <polyline points="242,134 310,134 310,116 355,116" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="278" y="61" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Ā</text>
  <text x="278" y="150" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">B̄</text>
  <!-- NAND gate -->
  <path d="M 355 72 L 395 72 A 30 30 0 0 1 395 132 L 355 132 Z" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="2.2"/>
  <circle cx="431" cy="102" r="6" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <text x="385" y="106" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">NAND</text>
  <!-- Output -->
  <line x1="437" y1="102" x2="508" y2="102" stroke="#0F9D58" stroke-width="2.4"/>
  <text x="520" y="106" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#0F9D58">X = A + B</text>
</svg>

28. **[AMUEEE 2018]** For a CE transistor amplifier, the audio signal voltage across the collector resistance of $2\text{ k}\Omega$ is $2\text{ V}$. The current amplification factor ($\beta$) of the transistor is $100$. If the base resistance is $1\text{ k}\Omega$, the input signal voltage and base current are respectively:
    a) $0.01\text{ V},\ 10\ \mu\text{A}$
    b) $0.04\text{ V},\ 10\ \mu\text{A}$
    c) $0.01\text{ V},\ 10\text{ mA}$
    d) $0.04\text{ V},\ 10\text{ mA}$

29. **[AMUEEE 2019]** Which of the energy band diagrams shown in the figure corresponds to that of a semiconductor?
    a) Diagram (a)
    b) Diagram (b)
    c) Diagram (c)
    d) Diagram (d)

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2019: Four Energy Band Diagrams (a), (b), (c), (d)" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="207" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="24" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2019: Energy Band Diagrams (CB = Conduction, VB = Valence)</text>
  <!-- (a) Large empty gap (unlabeled) -->
  <rect x="36" y="48" width="110" height="36" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <rect x="36" y="132" width="110" height="36" fill="#94A3B8" fill-opacity="0.55" stroke="currentColor" stroke-width="1.6"/>
  <text x="151" y="70" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">CB</text>
  <text x="151" y="154" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">VB</text>
  <text x="91" y="191" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">(a)</text>
  <!-- (b) Overlapping bands (metal) -->
  <rect x="190" y="48" width="110" height="72" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <rect x="190" y="96" width="110" height="72" fill="#2563EB" fill-opacity="0.28" stroke="#2563EB" stroke-width="1.6"/>
  <text x="305" y="70" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">CB</text>
  <text x="305" y="150" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">VB</text>
  <text x="245" y="191" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">(b)</text>
  <!-- (c) Wide gap Eg >> kT (insulator) -->
  <rect x="344" y="48" width="110" height="34" fill="none" stroke="#DC2626" stroke-width="1.6"/>
  <rect x="344" y="134" width="110" height="34" fill="#DC2626" fill-opacity="0.28" stroke="#DC2626" stroke-width="1.6"/>
  <text x="399" y="112" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">E_g &gt;&gt; kT</text>
  <text x="459" y="69" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">CB</text>
  <text x="459" y="155" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">VB</text>
  <text x="399" y="191" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">(c)</text>
  <!-- (d) Small gap Eg = kT (semiconductor) -->
  <rect x="498" y="48" width="110" height="48" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <rect x="498" y="120" width="110" height="48" fill="#0F9D58" fill-opacity="0.28" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="553" y="112" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">E_g = kT</text>
  <text x="613" y="75" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">CB</text>
  <text x="613" y="148" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">VB</text>
  <text x="553" y="191" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">(d)</text>
</svg>

30. **[AMUEEE 2019]** Let $i_e$, $i_c$, and $i_b$ represent the emitter current, collector current, and base current of a transistor, then:
    a) $i_c > i_e$
    b) $i_b > i_c$
    c) $i_b > i_e$
    d) $i_e > i_c$

31. **[AMUEEE 2020]** Which logic gate is represented by the following combination of logic gates?
    a) OR
    b) NAND
    c) AND
    d) NOR

<svg viewBox="0 0 640 185" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2020: Two NOT Gates Feeding a NOR Gate" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="177" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2020: Two NOT Gates → NOR Gate Combination</text>
  <text x="115" y="74" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="currentColor">A</text>
  <text x="115" y="138" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="currentColor">B</text>
  <line x1="134" y1="70" x2="195" y2="70" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="134" y1="134" x2="195" y2="134" stroke="#DC2626" stroke-width="2.2"/>
  <polygon points="195,54 195,86 230,70" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="2"/>
  <circle cx="236" cy="70" r="5.5" fill="none" stroke="#2563EB" stroke-width="2"/>
  <polygon points="195,118 195,150 230,134" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="2"/>
  <circle cx="236" cy="134" r="5.5" fill="none" stroke="#DC2626" stroke-width="2"/>
  <polyline points="242,70 310,70 310,88 358,88" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <polyline points="242,134 310,134 310,116 358,116" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="278" y="61" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Ā</text>
  <text x="278" y="150" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">B̄</text>
  <!-- NOR gate -->
  <path d="M 350 72 Q 368 102 350 132 Q 402 132 426 102 Q 402 72 350 72 Z" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="2.2"/>
  <circle cx="432" cy="102" r="6" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <text x="387" y="106" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">NOR</text>
  <line x1="438" y1="102" x2="508" y2="102" stroke="#0F9D58" stroke-width="2.4"/>
  <text x="520" y="106" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#0F9D58">Y = A · B</text>
</svg>

32. **[AMUEEE 2021]** Two NAND gates can be combined to form a:
    a) NOT gate
    b) AND gate
    c) OR gate
    d) NOR gate

33. **[AMUEEE 2023]** Assume that each diode shown in the figure has a forward bias resistance of $50\ \Omega$ and an infinite reverse bias resistance. The current through the $150\ \Omega$ resistance is:
    a) $0.66\text{ A}$
    b) $0.50\text{ A}$
    c) zero
    d) $0.04\text{ A}$

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Figure — AMUEEE 2023: Two Diodes with 50 Ω and 150 Ω Resistors (10 V)" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="207" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="25" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">Figure — AMUEEE 2023: Two-Diode Network (R_f = 50 Ω, R_r = ∞)</text>
  <!-- Left and right rails -->
  <line x1="140" y1="55" x2="140" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <line x1="500" y1="55" x2="500" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <!-- Top branch: D1 forward (right) + 50 ohm -->
  <line x1="140" y1="55" x2="215" y2="55" stroke="#0F9D58" stroke-width="2.2"/>
  <polygon points="215,43 215,67 242,55" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="2"/>
  <line x1="242" y1="43" x2="242" y2="67" stroke="#0F9D58" stroke-width="2.4"/>
  <text x="228" y="38" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">D₁ (FB)</text>
  <line x1="242" y1="55" x2="325" y2="55" stroke="#0F9D58" stroke-width="2.2"/>
  <polyline points="325,55 333,46 345,64 357,46 369,64 381,46 393,64 401,55" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="363" y="40" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">50 Ω</text>
  <line x1="401" y1="55" x2="500" y2="55" stroke="#0F9D58" stroke-width="2.2"/>
  <!-- Middle branch: 50 ohm + D2 reverse (left) -->
  <line x1="140" y1="112" x2="210" y2="112" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
  <polyline points="210,112 218,103 230,121 242,103 254,121 266,103 278,121 286,112" fill="none" stroke="#64748B" stroke-width="2"/>
  <text x="248" y="97" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748B">50 Ω</text>
  <line x1="286" y1="112" x2="355" y2="112" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
  <line x1="355" y1="100" x2="355" y2="124" stroke="#DC2626" stroke-width="2.4"/>
  <polygon points="382,100 382,124 355,112" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="2"/>
  <text x="368" y="95" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">D₂ (RB: open)</text>
  <line x1="382" y1="112" x2="500" y2="112" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Bottom branch: 10 V battery (+ left) + 150 ohm -->
  <line x1="140" y1="175" x2="225" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <line x1="225" y1="158" x2="225" y2="192" stroke="#2563EB" stroke-width="2.8"/>
  <line x1="238" y1="166" x2="238" y2="184" stroke="#2563EB" stroke-width="4.2"/>
  <text x="214" y="160" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">+</text>
  <text x="246" y="162" font-family="system-ui,sans-serif" font-size="12" font-weight="700" fill="#2563EB">−</text>
  <text x="232" y="203" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">10 V</text>
  <line x1="238" y1="175" x2="325" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <polyline points="325,175 333,166 345,184 357,166 369,184 381,166 393,184 401,175" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="363" y="203" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">150 Ω</text>
  <line x1="401" y1="175" x2="500" y2="175" stroke="currentColor" stroke-width="2.2"/>
  <circle cx="140" cy="112" r="3.5" fill="currentColor"/>
  <circle cx="500" cy="112" r="3.5" fill="currentColor"/>
</svg>

34. **[AMUEEE 2023]** In a transistor, a change of $8.0\text{ mA}$ in the emitter current produces a change of $7.8\text{ mA}$ in the collector current. What change in the base current is necessary to produce the same change in the collector current?
    a) $50\ \mu\text{A}$
    b) $100\ \mu\text{A}$
    c) $150\ \mu\text{A}$
    d) $200\ \mu\text{A}$

35. **[AMUEEE 2023]** The function of a frequency mixer in a superheterodyne receiver is:
    a) Filtering
    b) Amplification
    c) Multiplication of incoming signal and the locally generated carrier
    d) Attenuation

36. **[Practice Question]** What is the Boolean output of a 2-input NOR gate when $A = 0$ and $B = 0$?
    a) $0$
    b) $1$
    c) Undefined
    d) Equal to $A + B$

37. **[Practice Question]** The current gain $\alpha$ and $\beta$ of a bipolar junction transistor are related by:
    a) $\beta = \frac{\alpha}{1 + \alpha}$
    b) $\beta = \frac{\alpha}{1 - \alpha}$
    c) $\alpha = \frac{\beta}{1 - \beta}$
    d) $\alpha \beta = 1$

38. **[Practice Question]** The barrier potential across an unbiased silicon p-n junction at room temperature is approximately:
    a) $0.07\text{ V}$
    b) $0.3\text{ V}$
    c) $0.7\text{ V}$
    d) $2.5\text{ V}$

39. **[Practice Question]** A capacitor connected in parallel across the load resistor of a rectifier acts as a:
    a) Voltage multiplier
    b) Filter to reduce AC ripple
    c) Current amplifier
    d) Inverter

40. **[Practice Question]** By De Morgan's theorem, $\overline{A \cdot B}$ is logically equivalent to:
    a) $\bar{A} \cdot \bar{B}$
    b) $\bar{A} + \bar{B}$
    c) $A + B$
    d) $A \oplus B$

---

### Answer Key (Unit-End Practice Set)
1. a
2. b
3. a
4. a
5. c
6. c
7. b
8. b
9. a
10. b
11. b
12. a
13. c
14. b
15. c
16. a
17. b
18. b
19. b
20. b
21. b
22. a
23. b
24. a
25. a
26. d
27. b
28. a
29. d
30. d
31. c
32. b
33. d
34. d
35. c
36. b
37. b
38. c
39. b
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **a:** $Y = (A\bar{B} + \bar{A}B) + AB = A + B$, which is an **OR** gate.
2. **b:** $I_C = 0.90 I_E \implies I_E = \frac{10}{0.9} \approx 11.1\text{ mA}$.
3. **a:** $I_C = 0.80 I_E \implies I_E = \frac{8}{0.8} = 10\text{ mA}$, $I_B = I_E - I_C = 2\text{ mA}$.
4. **a:** Low incremental resistance in breakdown keeps $V_Z$ nearly constant.
5. **c:** Forward bias reduces the barrier, allowing majority diffusion to dominate.
6. **c:** Full-wave output frequency is $2 f_{\text{in}} = 120\text{ Hz}$.
7. **b:** Increasing $R_S$ lowers $I_S = \frac{V_{\text{in}} - V_Z}{R_S}$, reducing $I_Z = I_S - I_L$.
8. **b:** Photon energy for $6000\text{ nm}$ is $\approx 0.21\text{ eV} \ll 2.8\text{ eV}$, so no electron-hole pair is excited.
9. **a:** Half-wave average DC voltage is $V_0 / \pi$.
10. **b:** Quantum tunnelling across the thin depletion layer drives Zener breakdown.
11. **b:** Group 15 donors create an n-type semiconductor.
12. **a:** Group 13 acceptors create a p-type semiconductor.
13. **c:** Intrinsic semiconductors have $n_e = n_h = n_i$.
14. **b:** Above the knee voltage in forward bias, dynamic resistance drops sharply.
15. **c:** Silicon knee voltage is $\approx 0.7\text{ V}$.
16. **a:** Germanium knee voltage is $\approx 0.3\text{ V}$.
17. **b:** Only one half-cycle conducts in half-wave rectification.
18. **b:** Zener regulators operate in the reverse breakdown region.
19. **b:** NAND and NOR are universal logic gates because NOT, AND, OR, and any combinational circuit can be built using only NAND gates or only NOR gates.
20. **b:** Higher temperature increases thermal carrier generation.
21. **b:** Photovoltaic conversion of light to electricity.
22. **a:** Mass action keeps $n_e n_h = n_i^{2}$ constant at fixed $T$.
23. **b:** Minority carriers drift across the junction in reverse bias.
24. **a:** $I = \frac{5.7 - 0.7}{500} = \frac{5}{500} = 0.01\text{ A} = 10\text{ mA}$.
25. **a:** Direct band-gap materials like $\text{GaAsP}$ are used for efficient LEDs.
26. **d:** This is a four-diode bridge rectifier. When A is positive and C is negative, current flows via A $\to$ B $\to$ load $\to$ D $\to$ C; when C is positive and A is negative, current flows via C $\to$ B $\to$ load $\to$ D $\to$ A. Thus the output across B–D is full-wave rectified.
27. **b:** The two NOT gates invert A and B into $\bar{A}$ and $\bar{B}$. The NAND gate outputs $X = \overline{\bar{A}\cdot\bar{B}}$. By De Morgan's law, $X = \overline{\bar{A}} + \overline{\bar{B}} = A + B$, which is an **OR gate**.
28. **a:** Collector current $I_C = \frac{V_C}{R_C} = \frac{2}{2000} = 1\text{ mA}$. Base current $I_B = \frac{I_C}{\beta} = \frac{10^{-3}}{100} = 10\ \mu\text{A}$. Input signal voltage $V_{\text{in}} = I_B R_B = (10 \times 10^{-6})(1000) = 0.01\text{ V}$. (AMUEEE 2018 Q49 on question sheet.)
29. **d:** Diagram (b) shows overlapping bands (metal/conductor); diagram (c) shows a wide forbidden gap $E_g \gg kT$ (insulator); diagram (d) shows a small forbidden gap comparable to thermal energy ($E_g = kT$ in the printed paper), representing a **semiconductor**.
30. **d:** In a transistor, $i_e = i_c + i_b$ with positive $i_b \ll i_c$. Therefore $i_e > i_c$ always holds. (Note: the printed 2019 paper duplicated $i_b > i_c$ in options b and c; both are false.)
31. **c:** The two NOT gates output $\bar{A}$ and $\bar{B}$ into the NOR gate, yielding $Y = \overline{\bar{A} + \bar{B}}$. By De Morgan's law, $Y = A \cdot B$, which is an **AND gate**.
32. **b:** Feeding the output $\overline{A\cdot B}$ of the first NAND gate into a second NAND gate with both inputs tied together (acting as a NOT gate) gives $\overline{\overline{A\cdot B}} = A\cdot B$, which is an **AND gate**.
33. **d:** With the $+10\text{ V}$ terminal on the left, top diode $D_1$ is forward biased ($50 + 50 = 100\ \Omega$) while middle diode $D_2$ is reverse biased (open circuit). Total loop resistance $= 100 + 150 = 250\ \Omega$, so $I = \frac{10}{250} = 0.04\text{ A}$.
34. **d:** Using $\Delta I_E = \Delta I_B + \Delta I_C$: $\Delta I_B = 8.0 - 7.8 = 0.2\text{ mA} = 200\ \mu\text{A}$.
35. **c:** A nonlinear diode/transistor mixer multiplies the incoming RF signal with the local oscillator carrier to produce sum and difference frequencies (including the intermediate frequency IF).
36. **b:** For a NOR gate, $Y = \overline{A + B} = \overline{0 + 0} = \overline{0} = 1$.
37. **b:** Since $I_E = I_B + I_C$, $\frac{1}{\alpha} = \frac{1}{\beta} + 1 \implies \beta = \frac{\alpha}{1 - \alpha}$.
38. **c:** Silicon has a built-in barrier potential of about $0.7\text{ V}$ (germanium $\approx 0.3\text{ V}$).
39. **b:** A shunt capacitor charges near peak voltage and discharges slowly through $R_L$, smoothing out the pulsating DC output.
40. **b:** De Morgan's first theorem states that the complement of a product equals the sum of the complements: $\overline{A \cdot B} = \bar{A} + \bar{B}$.
