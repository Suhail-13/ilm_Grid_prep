# Unit 05: Solutions (Sequence 06 of 20 — Official Unit 05 | Physical Chemistry)

> **Branch:** Physical Chemistry
> **Prerequisite Note:** Builds directly on **Unit 01** (mole concept, molar mass, stoichiometry, and introductory molarity), **Unit 03** (intermolecular forces, hydrogen bonding, and dipole–dipole attractions), and **Unit 04** (enthalpy $\Delta H$, entropy $\Delta S$, and Gibbs energy $\Delta G$ intuition). Still, every idea here is explained from scratch using everyday kitchen and daily-life pictures—zero assumed memory required!

## Complete List of JEE Main Topics in Unit 05
- Different methods for expressing the concentration of a solution: molality ($m$), molarity ($M$), mole fraction ($x$), percentage (by mass `% w/w` and by volume `% v/v`, plus `% w/v`), and parts per million (`ppm`), along with interconversions and dilution/mixing rules
- Vapour pressure of solutions and Raoult's Law (plus Henry's Law basics for gas-in-liquid solutions) — ideal solutions, vapour pressure–composition plots, and vapour-phase composition (Dalton's law link)
- Non-ideal solutions — positive and negative deviations from Raoult's law, thermodynamic signs ($\Delta H_{\text{mix}}$, $\Delta V_{\text{mix}}$, $\Delta S_{\text{mix}}$, $\Delta G_{\text{mix}}$), vapour pressure plots, and azeotropes (minimum-boiling and maximum-boiling)
- Colligative properties of dilute solutions: relative lowering of vapour pressure (RLVP), elevation of boiling point ($\Delta T_b$), depression of freezing point ($\Delta T_f$), and osmotic pressure ($\pi$), including isotonic solutions and reverse osmosis
- Determination of molecular mass using colligative properties, abnormal molar mass, van't Hoff factor ($i$), degree of dissociation ($\alpha$), degree of association ($\alpha$), and its significance

---

## Topic 5.1: Concentration Terms (Molarity, Molality, Mole Fraction, % w/w, % v/v, ppm & Interconversions)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine making a glass of **sweet lemon water (nimbu paani)**. Two people both use sugar and water, yet one glass tastes watery and bland while the other tastes super syrupy. The difference is **concentration**—how much **solute** (the dissolved ingredient, like sugar or salt) is packed inside a given amount of **solvent** (the liquid doing the dissolving, like water) or total **solution** (solute + solvent mixed together).

Chemists simply need exact, unambiguous recipes instead of vague words like "strong" or "weak." Notice that there are **two ways** to measure the recipe base:
- **Measure by volume** (like "2 spoons per 1 litre bottle"): easy to pour in a lab, **BUT** liquids expand slightly when heated! So volume-based recipes like **Molarity ($M$)** and **`% v/v`** change slightly with temperature.
- **Measure by mass or particle count** (like "2 spoons per 1 kg of water"): weight never stretches when you warm it up! So mass-based recipes like **Molality ($m$)**, **Mole Fraction ($x$)**, **`% w/w`**, and **`ppm`** stay **100% unchanged** even if you heat the beaker from $0^\circ\text{C}$ to $80^\circ\text{C}$.

Think of a **solution** as a **homogeneous mixture**—uniform everywhere, so the first sip and the last sip taste identical. In a binary (two-component) solution, the component present in the **larger amount** (usually matching the final physical state) is the **solvent** (label `1` or `A`), and the component present in the **smaller amount** is the **solute** (label `2` or `B`).

#### Step-by-Step Concept Mechanism
1. **Quick Vocabulary Lock:**
   - **Solute (`B` or `2`):** substance being dissolved (example: sugar, $\text{NaCl}$, $\text{H}_2\text{SO}_4$). Mass $= w_B$, molar mass $= M_B$, moles $= n_B = w_B / M_B$.
   - **Solvent (`A` or `1`):** medium doing the dissolving (example: water, benzene, ethanol). Mass $= w_A$, molar mass $= M_A$, moles $= n_A = w_A / M_A$.
   - **Solution:** solute + solvent combined. Total mass $= w_{\text{sol}} = w_A + w_B$. Total volume $= V$ (in litres or $\text{mL}$). Density of solution $= d = w_{\text{sol}} / V$.
   - **Watch the mass-vs-volume rule:** Masses **always add strictly** ($w_{\text{sol}} = w_A + w_B$). Volumes do **not** always add strictly for non-ideal mixes, though ideal/dilute problems assume additivity unless a density $d$ is given!

2. **Mass Percentage (`% w/w`):**
   - Literally: *"Out of $100\text{ g}$ of final solution, how many grams are pure solute?"*
   - Example: $10\%\text{ (w/w)}$ glucose in water means **$10\text{ g}$ glucose + $90\text{ g}$ water = $100\text{ g}$ solution** (never $100\text{ g}$ water!).
   - Does NOT change with temperature (mass ÷ mass).

3. **Volume Percentage (`% v/v`) & Mass-by-Volume Percentage (`% w/v`):**
   - **`% v/v`:** *"Out of $100\text{ mL}$ of final solution, how many $\text{mL}$ are liquid solute?"* Example: $15\%\text{ (v/v)}$ ethanol solution is used to describe alcohol–water blends or antifreeze. Temperature-**dependent** (volume changes with $T$).
   - **`% w/v`:** *"Out of $100\text{ mL}$ of final solution, how many **grams** are solute?"* Very common in medicine (saline drip is $0.9\%\text{ w/v NaCl}$ = $0.9\text{ g}$ in $100\text{ mL}$ solution) and JEE problems! Temperature-**dependent**.

4. **Parts Per Million (`ppm`):**
   - Used for **super-tiny traces**—like fluoride in drinking water, dissolved $\text{O}_2$ in sea water, or air pollutants—where percentages would look ugly like $0.0005\%$.
   - Literally: *"How many grams of solute sit in **one million ($10^6$)** grams of solution?"*
   - Because $1\text{ kg} = 10^3\text{ g} = 10^6\text{ mg}$, for trace aqueous samples: **$1\text{ ppm} = 1\text{ mg solute per } 1\text{ kg solution} \approx 1\text{ mg per } 1\text{ L water}$**!
   - Mass-based `ppm` is temperature-**independent**.

5. **Mole Fraction ($x$):**
   - Literally: *"Out of every $1$ total mole of particles in the jar, what fraction belongs to this component?"* (Like calculating your slice of a pizza by counting pieces rather than grams.)
   - Unitless number strictly between $0$ and $1$.
   - For ANY number of components ($A, B, C, \dots$), the sum of all mole fractions **always equals exactly $1$**: $x_A + x_B + x_C + \dots = 1$.
   - Temperature-**independent** (moles depend only on mass, never on volume!).

6. **Molarity ($M$):**
   - Most popular lab unit: *"How many **moles of solute** sit inside **$1\text{ litre}$ ($1000\text{ mL}$) of total solution**?"*
   - Unit: $\text{mol L}^{-1}$ (written `M`, spoken "molar").
   - Also useful: **strength in $\text{g L}^{-1}$** $= M \times M_B$ (grams of solute per litre of solution).
   - **Temperature-DEPENDENT:** heating expands $V$ slightly, so $M$ **decreases** slightly when $T$ rises. *(Famous JEE twist with water between $1^\circ\text{C}$ and $4^\circ\text{C}$: water has maximum density—minimum volume—at $4^\circ\text{C}$! So as cold aqueous $\text{NaCl}$ warms from $1^\circ\text{C} \to 4^\circ\text{C}$, $V$ shrinks and $M$ **rises**; from $4^\circ\text{C} \to 25^\circ\text{C}$, $V$ expands and $M$ **falls**!)*

7. **Molality ($m$):**
   - The superstar of colligative properties (boiling & freezing points!): *"How many **moles of solute** are dissolved in **$1\text{ kg}$ ($1000\text{ g}$) of pure SOLVENT**?"*
   - **CRITICAL DIFFERENCE from Molarity:** Denominator is **mass of SOLVENT only (in $\text{kg}$)**—NOT total solution mass, and NOT volume!
   - Unit: $\text{mol kg}^{-1}$ (written `m`, spoken "molal").
   - **Temperature-INDEPENDENT:** mass of solvent stays constant at every temperature.

8. **Step-by-Step Interconversion Master Method (Zero Memorization Needed!):**
   Every conversion between `M`, `m`, `x_B`, `% w/w`, and `ppm` works in **3 easy steps** without risking a wrong memorized formula:
   - **Step 1 — Pick a Smart Starting Basis:**
     - Given **`% w/w`** $\to$ assume **$100\text{ g}$ of solution** (so $w_B = \%$, $w_A = 100 - \%$).
     - Given **`% w/v`** $\to$ assume **$100\text{ mL}$ of solution** (then $w_{\text{sol}} = 100 \times d$, and $w_A = w_{\text{sol}} - w_B$).
     - Given **Molarity ($M$)** $\to$ assume **$1\text{ L} = 1000\text{ mL}$ of solution** (so $n_B = M$, $w_B = M \times M_B$, $w_{\text{sol}} = 1000 \times d$, $w_A = 1000d - M M_B$).
     - Given **Molality ($m$)** $\to$ assume **$1\text{ kg} = 1000\text{ g}$ of solvent** (so $n_B = m$, $w_B = m \times M_B$, $w_{\text{sol}} = 1000 + m M_B$).
     - Given **Mole fraction ($x_B$)** $\to$ assume **$1\text{ mol}$ total solution** (so $n_B = x_B$, $n_A = 1 - x_B$, $w_B = x_B M_B$, $w_A = (1 - x_B) M_A$).
   - **Step 2 — Convert masses $\leftrightarrow$ moles (via $M_B, M_A$) and mass $\leftrightarrow$ volume (via $d$).**
   - **Step 3 — Plug into the target definition formula.** That single habit eliminates 100% of sign and density errors!

9. **Dilution, Mixing & Pure Water Constants:**
   - **Dilution (adding pure solvent):** moles of solute NEVER change when you pour in extra water $\implies M_1 V_1 = M_2 V_2$.
   - **Mixing two solutions of the same solute:** total moles = sum of moles $\implies M_f (V_1 + V_2) = M_1 V_1 + M_2 V_2$.
   - **Mixing two `% w/w` solutions:** add solute masses separately and total solution masses separately!
   - **Pure water benchmark (memorize!):** $1\text{ L}$ of water weighs $1000\text{ g}$, so $n_{\text{H}_2\text{O}} = 1000 / 18 = 55.56\text{ mol}$. Hence the molarity (and molality) of pure water is **$55.55\text{ M}$**!

#### Formulas, Reactions, Symbols & Conditions
- **Mass percentage:** $\%\,(w/w) = \dfrac{w_B}{w_A + w_B} \times 100$
  - $w_B$: mass of solute ($\text{g}$); $w_A$: mass of solvent ($\text{g}$). Temperature-independent.
- **Volume percentage:** $\%\,(v/v) = \dfrac{V_B}{V_{\text{sol}}} \times 100$
  - $V_B$: volume of liquid solute ($\text{mL}$); $V_{\text{sol}}$: total solution volume ($\text{mL}$). Temperature-dependent.
- **Mass-by-volume percentage:** $\%\,(w/v) = \dfrac{w_B\text{ (g)}}{V_{\text{sol}}\text{ (mL)}} \times 100$
  - Temperature-dependent.
- **Parts per million:** $\text{ppm} = \dfrac{w_B}{w_{\text{sol}}} \times 10^6$ (or $\dfrac{\text{mg solute}}{\text{kg solution}}$).
- **Mole fraction:** $x_B = \dfrac{n_B}{n_A + n_B}$, $\quad x_A = \dfrac{n_A}{n_A + n_B}$, $\quad x_A + x_B = 1$
  - For a 3-component mixture ($A, B, C$): $x_C = \dfrac{n_C}{n_A + n_B + n_C}$.
- **Molarity:** $M = \dfrac{n_B}{V\text{ (L)}} = \dfrac{w_B \times 1000}{M_B \times V\text{ (mL)}}$
  - Temperature-dependent. **Strength** $= M \times M_B$ ($\text{g L}^{-1}$).
- **Molality:** $m = \dfrac{n_B}{w_A\text{ (kg)}} = \dfrac{w_B \times 1000}{M_B \times w_A\text{ (g)}}$
  - Temperature-independent. Denominator uses **solvent mass $w_A$ only**.
- **Verified direct interconversion shortcuts** (here $d$ is density of solution in $\text{g mL}^{-1}$ or $\text{g cm}^{-3}$, and $M_B, M_A$ are molar masses in $\text{g mol}^{-1}$):
  - $M = \dfrac{10 \times (\%\,w/w) \times d}{M_B}$
  - $M = \dfrac{10 \times (\%\,w/v)}{M_B}$
  - $m = \dfrac{1000 \times M}{1000\,d - M \times M_B}$
  - $m = \dfrac{x_B \times 1000}{(1 - x_B) \times M_A}$ $\quad$ *(for aqueous solutions, $M_A = 18$, so $m = \dfrac{55.56\,x_B}{1 - x_B}$)*
  - $x_B = \dfrac{m}{m + \dfrac{1000}{M_A}}$ $\quad$ *(for aqueous solutions, $x_B = \dfrac{m}{m + 55.56}$)*
- **Dilution & Mixing:**
  - $M_1 V_1 = M_2 V_2$ (same units for $V_1, V_2$).
  - $M_{\text{mix}} = \dfrac{M_1 V_1 + M_2 V_2}{V_1 + V_2}$ (assuming additive volumes, same solute, no reaction).
- **Very dilute aqueous rule:** When $n_B \ll n_A$ and solution density $d \approx 1\text{ g mL}^{-1}$, **$M \approx m$**! (Watch out: this fails for concentrated solutions like $6\text{ M NaCl}$ or $3\text{ M H}_2\text{SO}_4$.)

#### Common Mistakes & Traps
- **Dividing molality by total solution mass:** Classic blunder! In $20\%\text{ (w/w)}$ glucose, solvent mass is $100 - 20 = 80\text{ g} = 0.080\text{ kg}$, **NOT** $100\text{ g}$!
- **Forgetting density when converting $M \leftrightarrow m$ or $\%w/w \leftrightarrow M$:** You CANNOT convert Molarity to Molality without knowing the solution density $d$ (unless told "very dilute aqueous solution").
- **Confusing `% w/v` with `% w/w`:** In $30\%\text{ (w/v)}$ glucose ($d = 1.2\text{ g mL}^{-1}$), $100\text{ mL}$ of solution weighs $120\text{ g}$ — so water is $120 - 30 = 90\text{ g}$, **NOT** $70\text{ g}$!
- **Missing water of hydration in molar mass:** For $\text{CuSO}_4\cdot 5\text{H}_2\text{O}$ ($M = 249.5\text{ g mol}^{-1}$) or oxalic acid dihydrate $\text{H}_2\text{C}_2\text{O}_4\cdot 2\text{H}_2\text{O}$ ($M = 126\text{ g mol}^{-1}$), you must include the $\text{H}_2\text{O}$ molecules inside the molar mass when weighing the solid crystal!
- **Thinking `ppm` in seawater ignores salt mass:** When finding the molality of trace $\text{O}_2$ in $6\text{ M NaCl}$ seawater ($d = 2\text{ g mL}^{-1}$), the **solvent (pure water)** mass in $1\text{ L}$ is $2000 - (6 \times 58.5) = 1649\text{ g} = 1.649\text{ kg}$, NOT $2000\text{ g}$!
- **Assuming $M$ always decreases monotonically as water warms from $0^\circ\text{C}$ to $25^\circ\text{C}$:** Remember water's anomalous contraction from $0^\circ\text{C} \to 4^\circ\text{C}$ makes $M$ **increase first** up to $4^\circ\text{C}$, then **decrease** after $4^\circ\text{C}$!

#### JEE Main Speed Shortcuts
- **Molarity from `% w/w` and density in 3 seconds:** $M = \dfrac{10 \times (\%\,w/w) \times d}{M_B}$. (Memorize the magic factor `10`!)
- **Molality $\leftrightarrow$ Mole Fraction in water:** Keep $55.56 = 1000/18$ ready! For $1\text{ m}$ aqueous solution: $x_B = \dfrac{1}{56.56} = 0.0177$. For $4.44\text{ m}$ aqueous urea: $x_B = \dfrac{4.44}{4.44 + 55.56} = \dfrac{4.44}{60} = 0.074$ — instant mental math!
- **Is $M > m$ or $m > M$ for aqueous solutions?** Check the denominator rule: $1\text{ L}$ of solution weighs $1000d\text{ g}$, of which water is $1000d - w_B$. For almost all aqueous solutions with $d \approx 1$, removing solute leaves $< 1\text{ kg}$ of water, so **$m > M$**! (Only if $d$ is significantly high, making $w_{\text{water}} > 1\text{ kg}$, does $M > m$ happen—e.g., $M > m$ holds whenever $1000d - M M_B > 1000$.)
- **Temperature-dependence filter:** Any term whose name or unit involves **Litre, $\text{mL}$, $\text{cm}^3$, `v`, or `M`** changes with temperature. Everything else (`m`, `x`, `% w/w`, mass `ppm`) is immune!

#### Diagrams

<svg viewBox="0 0 680 280" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrC51" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrC51g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Concentration Terms — Temperature Dependence &amp; Interconversion Hub</text>

  <!-- Group boxes -->
  <rect x="18" y="38" width="215" height="224" rx="10" fill="none" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6,4"/>
  <text x="125" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">TEMP-DEPENDENT (Volume-Based)</text>

  <rect x="252" y="38" width="410" height="224" rx="10" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="457" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">TEMP-INDEPENDENT (Mass / Mole-Based)</text>

  <!-- Temp-dependent nodes -->
  <rect x="38" y="74" width="175" height="52" rx="8" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="125" y="95" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Molarity (M)</text>
  <text x="125" y="114" text-anchor="middle" font-size="10.5" fill="#64748B">nB / V(L)  [mol L-1]</text>

  <rect x="38" y="140" width="175" height="48" rx="8" fill="none" stroke="#64748B" stroke-width="1.5"/>
  <text x="125" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">% (w/v)</text>
  <text x="125" y="177" text-anchor="middle" font-size="10.5" fill="#64748B">wB(g) / V(mL) x 100</text>

  <rect x="38" y="200" width="175" height="48" rx="8" fill="none" stroke="#64748B" stroke-width="1.5"/>
  <text x="125" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">% (v/v)</text>
  <text x="125" y="237" text-anchor="middle" font-size="10.5" fill="#64748B">VB(mL) / V(mL) x 100</text>

  <!-- Temp-independent nodes -->
  <rect x="285" y="74" width="165" height="52" rx="8" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="367" y="95" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Molality (m)</text>
  <text x="367" y="114" text-anchor="middle" font-size="10.5" fill="#64748B">nB / wA(kg)  [mol kg-1]</text>

  <rect x="485" y="74" width="160" height="52" rx="8" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="565" y="95" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Mole Fraction (xB)</text>
  <text x="565" y="114" text-anchor="middle" font-size="10.5" fill="#64748B">nB / (nA + nB)  [no unit]</text>

  <rect x="285" y="176" width="165" height="56" rx="8" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="367" y="198" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">% (w/w)</text>
  <text x="367" y="216" text-anchor="middle" font-size="10.5" fill="#64748B">wB / (wA + wB) x 100</text>

  <rect x="485" y="176" width="160" height="56" rx="8" fill="none" stroke="#64748B" stroke-width="1.5"/>
  <text x="565" y="198" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">ppm (trace)</text>
  <text x="565" y="216" text-anchor="middle" font-size="10.5" fill="#64748B">wB / wsol x 10^6</text>

  <!-- Bridge arrows -->
  <line x1="213" y1="100" x2="281" y2="100" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrC51)"/>
  <text x="247" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563EB">use d</text>
  <text x="247" y="114" text-anchor="middle" font-size="9" fill="#64748B">&amp; MB</text>

  <line x1="213" y1="162" x2="282" y2="196" stroke="#2563EB" stroke-width="1.5" marker-end="url(#arrC51)"/>
  <text x="244" y="192" text-anchor="middle" font-size="9" font-weight="700" fill="#2563EB">÷ d</text>

  <line x1="450" y1="100" x2="481" y2="100" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arrC51g)"/>
  <text x="466" y="91" text-anchor="middle" font-size="9" font-weight="700" fill="#0F9D58">MA</text>

  <line x1="367" y1="176" x2="367" y2="130" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#arrC51g)"/>
  <text x="400" y="156" text-anchor="middle" font-size="9.5" fill="#0F9D58">÷ MB</text>

  <line x1="450" y1="204" x2="481" y2="204" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#arrC51g)"/>
  <text x="466" y="196" text-anchor="middle" font-size="9" font-weight="700" fill="#0F9D58">×10^4</text>

  <!-- Note bar -->
  <text x="340" y="254" text-anchor="middle" font-size="10" fill="#64748B">Density (d) is the bridge between Volume-based (left) and Mass-based (right) terms. Pure water = 55.56 M.</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Molarity vs. Molality Side by Side)
$9\text{ g}$ of glucose ($\text{C}_6\text{H}_{12}\text{O}_6$, molar mass $M_B = 180\text{ g mol}^{-1}$) is dissolved in water.
(a) If the total **solution volume** is $250\text{ mL}$, find the molarity ($M$).
(b) If the **mass of water** added is $250\text{ g}$, find the molality ($m$).
**Solution:**
- First calculate moles of glucose:
  $$n_B = \frac{w_B}{M_B} = \frac{9}{180} = 0.05\text{ mol}$$
- (a) Convert solution volume to litres: $V = 250\text{ mL} = \dfrac{250}{1000} = 0.25\text{ L}$.
  $$M = \frac{n_B}{V\text{ (L)}} = \frac{0.05}{0.25} = 0.2\text{ M}$$
- (b) Convert **solvent mass** to kilograms: $w_A = 250\text{ g} = 0.25\text{ kg}$.
  $$m = \frac{n_B}{w_A\text{ (kg)}} = \frac{0.05}{0.25} = 0.2\text{ m}$$
- Notice: the numbers happen to match here only because the problem gave $250\text{ mL}$ of solution in (a) and $250\text{ g}$ of *solvent* in (b)—two different physical recipes!

#### Example 2 (Absolute Beginner Foundation — `% w/w` and Mole Fraction)
$20\text{ g}$ of sodium hydroxide ($\text{NaOH}$, $M_B = 40\text{ g mol}^{-1}$) is dissolved in $72\text{ g}$ of water ($\text{H}_2\text{O}$, $M_A = 18\text{ g mol}^{-1}$). Calculate `% w/w` of $\text{NaOH}$ and the mole fractions of both components.
**Solution:**
- Total mass of solution: $w_{\text{sol}} = w_B + w_A = 20 + 72 = 92\text{ g}$.
- Mass percentage of $\text{NaOH}$:
  $$\%\,(w/w) = \frac{20}{92} \times 100 = 21.74\%$$
- Moles of each component:
  $$n_B = \frac{20}{40} = 0.5\text{ mol}, \qquad n_A = \frac{72}{18} = 4.0\text{ mol}$$
- Total moles: $n_{\text{total}} = 0.5 + 4.0 = 4.5\text{ mol}$.
- Mole fractions:
  $$x_B = \frac{0.5}{4.5} = \frac{1}{9} = 0.111, \qquad x_A = \frac{4.0}{4.5} = \frac{8}{9} = 0.889$$
- Quick check: $0.111 + 0.889 = 1.000$!

#### Example 3 (Application — `% v/v` and `ppm`)
(a) $15\text{ mL}$ of ethanol is mixed with water to make $150\text{ mL}$ of total solution. Find `% v/v` of ethanol.
(b) A $500\text{ g}$ sample of drinking water contains $2.5\text{ mg}$ of dissolved fluoride ions ($\text{F}^-$). Find its concentration in `ppm`.
**Solution:**
- (a) Volume percentage:
  $$\%\,(v/v) = \frac{V_B}{V_{\text{sol}}} \times 100 = \frac{15}{150} \times 100 = 10\%\text{ (v/v)}$$
- (b) Convert milligrams to grams: $2.5\text{ mg} = 2.5 \times 10^{-3}\text{ g}$.
  $$\text{ppm} = \frac{w_B}{w_{\text{sol}}} \times 10^6 = \frac{2.5 \times 10^{-3}}{500} \times 10^6 = \frac{2500}{500} = 5\text{ ppm}$$
- Shortcut check: $500\text{ g} = 0.5\text{ kg}$, so $\dfrac{2.5\text{ mg}}{0.5\text{ kg}} = 5\text{ mg kg}^{-1} = 5\text{ ppm}$!

#### Example 4 (Application — Interconverting `% w/w` to Both $M$ and $m$ Using Density)
A commercial bottle of sulphuric acid ($\text{H}_2\text{SO}_4$, $M_B = 98\text{ g mol}^{-1}$) is $49\%\text{ (w/w)}$ and has a density of $1.4\text{ g mL}^{-1}$. Find its **molarity ($M$)** and **molality ($m$)**.
**Solution:**
- **Smart Basis:** Take exactly $100\text{ g}$ of solution.
  - Mass of $\text{H}_2\text{SO}_4$: $w_B = 49\text{ g} \implies n_B = \dfrac{49}{98} = 0.5\text{ mol}$.
  - Mass of water (solvent): $w_A = 100 - 49 = 51\text{ g} = 0.051\text{ kg}$.
  - Volume of $100\text{ g}$ solution: $V = \dfrac{w_{\text{sol}}}{d} = \dfrac{100}{1.4} = 71.43\text{ mL} = 0.07143\text{ L}$.
- **Molarity:**
  $$M = \frac{0.5}{0.07143} = 7.0\text{ M}$$
  *(Shortcut check: $M = \dfrac{10 \times 49 \times 1.4}{98} = \dfrac{686}{98} = 7.0\text{ M}$!)*
- **Molality:**
  $$m = \frac{0.5}{0.051} = 9.80\text{ m}$$
- Notice how far apart $M$ ($7.0$) and $m$ ($9.80$) are when a solution is concentrated!

#### Example 5 (JEE Main Level — Mixing Two Solutions + Dilution)
$200\text{ mL}$ of $0.5\text{ M HCl}$ is mixed with $300\text{ mL}$ of $1.0\text{ M HCl}$, and then $500\text{ mL}$ of pure water is added to the mixture. Find the final molarity of $\text{HCl}$ and the mass of pure $\text{HCl}$ ($M_B = 36.5\text{ g mol}^{-1}$) inside the flask.
**Solution:**
- Moles from first solution: $n_1 = M_1 V_1 = 0.5 \times 0.200 = 0.10\text{ mol}$.
- Moles from second solution: $n_2 = M_2 V_2 = 1.0 \times 0.300 = 0.30\text{ mol}$.
- Pure water adds **$0$ moles** of $\text{HCl}$.
- Total moles of $\text{HCl}$: $n_{\text{total}} = 0.10 + 0.30 = 0.40\text{ mol}$.
- Total volume: $V_{\text{total}} = 200 + 300 + 500 = 1000\text{ mL} = 1.0\text{ L}$.
- Final molarity:
  $$M_{\text{final}} = \frac{0.40}{1.0} = 0.4\text{ M}$$
- Mass of $\text{HCl}$ inside the flask:
  $$w_{\text{HCl}} = n_{\text{total}} \times M_B = 0.40 \times 36.5 = 14.6\text{ g}$$

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which set contains **only temperature-independent** concentration terms?
   a) Molarity, `% w/v`, `% v/v`
   b) Molarity, molality, mole fraction
   c) Molality, mole fraction, `% w/w`
   d) `% v/v`, mole fraction, molarity

2. **[Conceptual]** The SI-derived laboratory unit of **molality ($m$)** is:
   a) $\text{mol L}^{-1}$
   b) $\text{mol kg}^{-1}$
   c) $\text{g L}^{-1}$
   d) No unit (dimensionless)

3. **[Conceptual]** What is the molarity of a solution containing $4.0\text{ g}$ of $\text{NaOH}$ ($M = 40\text{ g mol}^{-1}$) in $500\text{ mL}$ of total solution?
   a) $0.1\text{ M}$
   b) $0.2\text{ M}$
   c) $0.4\text{ M}$
   d) $0.8\text{ M}$

4. **[Conceptual]** For a three-component liquid mixture containing $A$, $B$, and $C$, the value of $x_A + x_B + x_C$ is always:
   a) $0$
   b) $0.5$
   c) $1$
   d) $100$

5. **[Conceptual]** Taking the density of pure water as $1.0\text{ g mL}^{-1}$ and molar mass as $18\text{ g mol}^{-1}$, the molarity of pure water is closest to:
   a) $1.0\text{ M}$
   b) $18.0\text{ M}$
   c) $36.0\text{ M}$
   d) $55.56\text{ M}$

6. **[Conceptual]** $10\text{ g}$ of urea ($\text{NH}_2\text{CONH}_2$, $M = 60\text{ g mol}^{-1}$) is dissolved in $250\text{ g}$ of water. The **molality** of the solution is:
   a) $0.17\text{ m}$
   b) $0.67\text{ m}$
   c) $1.33\text{ m}$
   d) $2.50\text{ m}$

7. **[Conceptual]** A water report states that arsenic contamination is $2\text{ ppm}$ (by mass). This means there are $2\text{ g}$ of arsenic in:
   a) $10^2\text{ g}$ of water
   b) $10^4\text{ g}$ of water
   c) $10^6\text{ g}$ of solution
   d) $10^9\text{ g}$ of solution

8. **[Conceptual]** If $25\text{ mL}$ of liquid acetone is diluted with water to form $125\text{ mL}$ of total solution, what is the `% (v/v)` of acetone?
   a) $20\%$
   b) $25\%$
   c) $30\%$
   d) $40\%$

9. **[Conceptual]** When an aqueous solution of $\text{KCl}$ is diluted by adding pure water (no evaporation, no reaction), which quantity stays **strictly unchanged**?
   a) Molarity ($M$)
   b) Molality ($m$)
   c) Total number of moles of $\text{KCl}$
   d) Mole fraction of $\text{KCl}$

10. **[Conceptual]** To convert the **molarity ($M$)** of a concentrated aqueous solution accurately into its **molality ($m$)**, what additional data must be known (besides solute molar mass)?
    a) Boiling point of the solvent
    b) Density of the solution ($d$)
    c) Atmospheric pressure
    d) Vapour pressure of pure water

11. **[JEE Main 2026 Jan — 22 Jan Shift 2]** At $T\text{ (K)}$, $100\text{ g}$ of $98\%\text{ H}_2\text{SO}_4\text{ (w/w)}$ aqueous solution is mixed with $100\text{ g}$ of $49\%\text{ H}_2\text{SO}_4\text{ (w/w)}$ aqueous solution. What is the mole fraction of $\text{H}_2\text{SO}_4$ in the resultant solution? (Atomic masses: $\text{H}=1, \text{S}=32, \text{O}=16\text{ u}$)
    a) $0.663$
    b) $0.9$
    c) $0.337$
    d) $0.1$

12. **[JEE Main 2025 Apr]** Sea water, which can be considered as a $6\text{ M}$ solution of $\text{NaCl}$, has a density of $2\text{ g mL}^{-1}$. The concentration of dissolved oxygen ($\text{O}_2$) in sea water is $5.8\text{ ppm}$. The molality of dissolved oxygen ($\text{O}_2$) in sea water is $x \times 10^{-4}\text{ m}$. The nearest integer value of $x$ is: (Molar masses: $\text{NaCl} = 58.5$, $\text{O}_2 = 32\text{ g mol}^{-1}$)
    a) $1$
    b) $2$
    c) $4$
    d) $6$

13. **[JEE Main 2024 Apr — 08 Apr Shift 2]** A solution is prepared by adding $1\text{ mole}$ of ethyl alcohol ($M = 46\text{ g mol}^{-1}$) in $9\text{ moles}$ of water ($M = 18\text{ g mol}^{-1}$). The mass percent of solute in the solution (nearest integer) is:
    a) $10\%$
    b) $22\%$
    c) $28\%$
    d) $46\%$

14. **[JEE Main 2024 Jan — 27 Jan Shift 2]** The quantity which changes with temperature is:
    a) Molarity
    b) Mass percentage
    c) Molality
    d) Mole fraction

15. **[JEE Main 2024 Jan — 29 Jan Shift 1]** A solution of $\text{H}_2\text{SO}_4$ is $31.4\%\text{ H}_2\text{SO}_4$ by mass and has a density of $1.25\text{ g mL}^{-1}$. The molarity of the $\text{H}_2\text{SO}_4$ solution (nearest integer, $M_{\text{H}_2\text{SO}_4} = 98\text{ g mol}^{-1}$) is:
    a) $2\text{ M}$
    b) $3\text{ M}$
    c) $4\text{ M}$
    d) $5\text{ M}$

### Answer Key
1. c
2. b
3. b
4. c
5. d
6. b
7. c
8. a
9. c
10. b
11. c
12. b
13. b
14. a
15. c

### Step-by-Step Solutions
1. **c:** Molality ($\text{mol}/\text{kg}$), mole fraction ($\text{mol}/\text{mol}$), and `% w/w` ($\text{g}/\text{g}$) use only mass or moles, neither of which changes when temperature changes.
2. **b:** Molality is moles of solute divided by mass of solvent in kilograms, so its unit is $\text{mol kg}^{-1}$.
3. **b:** $n_{\text{NaOH}} = 4.0 / 40 = 0.1\text{ mol}$. Volume $= 500\text{ mL} = 0.5\text{ L}$. $M = 0.1 / 0.5 = 0.2\text{ M}$.
4. **c:** Mole fractions are parts of a single whole: $\dfrac{n_A + n_B + n_C}{n_A + n_B + n_C} = 1$.
5. **d:** Take $1\text{ L}$ ($1000\text{ mL}$) of water $\implies$ mass $= 1000\text{ g}$. Moles $= 1000 / 18 = 55.56\text{ mol}$. So $M = 55.56 / 1 = 55.56\text{ M}$.
6. **b:** $n_{\text{urea}} = 10 / 60 = 0.1667\text{ mol}$. Solvent mass $= 250\text{ g} = 0.25\text{ kg}$. $m = 0.1667 / 0.25 = 0.667 \approx 0.67\text{ m}$.
7. **c:** By definition, `ppm` = (mass of solute / mass of solution) $\times 10^6$, so $2\text{ ppm} = 2\text{ g}$ solute per $10^6\text{ g}$ solution.
8. **a:** $\%\,(v/v) = \dfrac{25}{125} \times 100 = 20\%$.
9. **c:** Pouring in pure solvent changes volume, solvent mass, molarity, molality, and mole fraction, but adds zero extra $\text{KCl}$ particles—so moles of $\text{KCl}$ stay strictly constant.
10. **b:** To get solvent mass from $1\text{ L}$ of solution, you compute $w_{\text{sol}} = 1000 \times d$ and subtract $w_B = M \times M_B$. Therefore density $d$ is essential.
11. **c:** $M(\text{H}_2\text{SO}_4) = 2 + 32 + 64 = 98\text{ g mol}^{-1}$. From $100\text{ g}$ of $98\%$: $n_{\text{acid},1} = 98/98 = 1.0\text{ mol}$, $w_{\text{H}_2\text{O},1} = 2\text{ g}$. From $100\text{ g}$ of $49\%$: $n_{\text{acid},2} = 49/98 = 0.5\text{ mol}$, $w_{\text{H}_2\text{O},2} = 51\text{ g}$. Combined: $n_{\text{acid}} = 1.5\text{ mol}$; $n_{\text{H}_2\text{O}} = (2 + 51)/18 = 53/18 = 2.944\text{ mol}$. $x_{\text{acid}} = \dfrac{1.5}{1.5 + 2.944} = \dfrac{1.5}{4.444} = 0.3375 \approx 0.337$.
12. **b:** Take $1\text{ L} = 1000\text{ mL}$ seawater. Total mass $= 1000 \times 2 = 2000\text{ g}$. Mass of $\text{NaCl} = 6 \times 58.5 = 351\text{ g}$. Pure water (solvent) mass $= 2000 - 351 = 1649\text{ g} = 1.649\text{ kg}$. Mass of $\text{O}_2$ at $5.8\text{ ppm}$: $w_{\text{O}_2} = \dfrac{5.8 \times 2000}{10^6} = 0.0116\text{ g}$. Moles of $\text{O}_2 = \dfrac{0.0116}{32} = 3.625 \times 10^{-4}\text{ mol}$. Molality $= \dfrac{3.625 \times 10^{-4}}{1.649} = 2.20 \times 10^{-4}\text{ m} \implies$ nearest integer $x = 2$.
13. **b:** Mass of ethyl alcohol $= 1 \times 46 = 46\text{ g}$. Mass of water $= 9 \times 18 = 162\text{ g}$. Total mass $= 46 + 162 = 208\text{ g}$. Mass percent $= \dfrac{46}{208} \times 100 = 22.11\% \approx 22\%$.
14. **a:** Molarity $= n_B / V$. Because solution volume $V$ expands or contracts with temperature, molarity changes with temperature. All mass/mole ratios stay constant.
15. **c:** Shortcut: $M = \dfrac{10 \times (\%\,w/w) \times d}{M_B} = \dfrac{10 \times 31.4 \times 1.25}{98} = \dfrac{392.5}{98} = 4.005 \approx 4\text{ M}$.

---

## Topic 5.2: Vapour Pressure, Henry's Law Basics, Raoult's Law & Ideal Solutions

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Leave a glass of water sitting inside a **sealed jar** on a warm table. Even without boiling, a few energetic water molecules at the top surface escape into the empty air space as invisible gas (evaporation). Soon, the gas gets crowded, and some gas molecules bounce back down into the liquid (condensation). Eventually, **escape speed equals return speed**—that balanced state is **dynamic equilibrium**!

The steady push that those trapped gas molecules exert on the jar walls and liquid surface is called **vapour pressure ($P^\circ$)**.
- Fast-escaping liquids like **petrol, acetone, or ether** have **weak** attractions holding molecules together, so lots of molecules escape easily $\implies$ **high vapour pressure** (called **volatile** liquids).
- Honey, salt, or sugar hold on **tightly** and barely escape at all $\implies$ almost **zero vapour pressure** (called **non-volatile** solutes).

Now picture two everyday extensions:
1. **Fizz inside a sealed soda bottle (Henry's Law):** To force carbon dioxide ($\text{CO}_2$) gas into water, factories push it in under **high pressure**. Crack the cap, pressure drops, and gas escapes as bubbles! Higher gas pressure pushes more gas into the liquid.
2. **Perfume blended with a second liquid (Raoult's Law):** Mix liquid `A` and liquid `B` in a jar where `A` and `B` get along **just like** they did with their own kind (no extra fight, no extra hug). Then `A` molecules simply take up their fair fraction ($x_A$) of the surface, so `A` contributes $x_A$ of its pure vapour pressure ($x_A P_A^\circ$). That's an **ideal solution**!

#### Step-by-Step Concept Mechanism
1. **What Vapour Pressure Depends On (and What It Does NOT!):**
   - **Depends ON:**
     - **Nature of liquid:** weaker intermolecular forces $\implies$ easier escape $\implies$ higher $P^\circ$.
     - **Temperature:** higher $T$ gives molecules more kinetic energy $\implies$ $P^\circ$ **always increases** sharply with $T$.
   - **Does NOT depend on:** size/shape of the container, total volume of liquid, or surface area! (More surface area helps reach equilibrium *faster*, NOT *higher*!)

2. **Henry's Law (Solubility of a Gas in a Liquid):**
   - At constant temperature, the solubility of a sparingly soluble gas in a liquid (expressed as mole fraction $x_{\text{gas}}$) is **directly proportional** to the **partial pressure ($p_{\text{gas}}$)** of the gas sitting above the liquid:
     $$p_{\text{gas}} = K_H \cdot x_{\text{gas}}$$
   - **Understanding $K_H$ (Henry's Law Constant):**
     - $K_H$ has the **same unit as pressure** ($\text{bar}$, $\text{atm}$, $\text{mmHg}$, or $\text{kPa}$).
     - Notice $x_{\text{gas}} = p_{\text{gas}} / K_H$. So at the same pressure, **HIGHER $K_H \implies$ LOWER solubility!**
     - $K_H$ depends on **(i) the gas**, **(ii) the solvent** (same gas has *different* $K_H$ in water vs. ethanol!), and **(iii) temperature** (does **not** depend on concentration inside the ideally dilute range!).
     - **Effect of temperature:** For most gases dissolving in water (an exothermic step), warming the water **lowers gas solubility**, so **$K_H$ increases with $T$** over normal room-temperature ranges (this is why fish thrive better in cold water with more dissolved $\text{O}_2$!). *(Note: over very wide temperature ranges for certain gases like $\text{O}_2, \text{H}_2, \text{He}$, solubility can dip and then slightly rise, giving a maximum in $K_H$.)*
   - **Logarithmic Plot (seen in JEE Main 2026!):**
     $$\log p_{\text{gas}} = \log K_H + \log x_{\text{gas}}$$
     Plotting $\log p$ ($y$-axis) vs. $\log x$ ($x$-axis) gives a **straight line** with **slope $= 1$** and **$y$-intercept $= \log K_H$**!
   - **When Henry's Law fails:** Extremely high pressure, very low temperature, or gases that **chemically react/dissociate** with the solvent (like $\text{NH}_3$ or $\text{HCl}$ in water).

3. **Raoult's Law — Case 1: Volatile Liquid + Volatile Liquid (Ideal Binary Solution):**
   - Each component contributes partial pressure equal to its **liquid mole fraction** times its **pure vapour pressure**:
     $$p_A = x_A P_A^\circ, \qquad p_B = x_B P_B^\circ$$
   - By Dalton's Law of Partial Pressures, the **total vapour pressure** above the solution is simply the sum:
     $$P_{\text{total}} = p_A + p_B = x_A P_A^\circ + x_B P_B^\circ$$
   - Since $x_B = 1 - x_A$, rewriting in terms of $x_A$ alone gives a straight-line equation:
     $$P_{\text{total}} = P_B^\circ + (P_A^\circ - P_B^\circ)\,x_A$$
   - Notice: $P_{\text{total}}$ **always lies strictly between $P_A^\circ$ and $P_B^\circ$**!

4. **Raoult's Law — Case 2: Non-Volatile Solute in a Volatile Solvent:**
   - The solute (`B`) does not evaporate ($P_B^\circ = 0$), so only solvent (`A`) generates vapour pressure:
     $$P_{\text{solution}} = x_A P_A^\circ = (1 - x_B) P_A^\circ$$
   - Since $x_A < 1$, **$P_{\text{solution}} < P_A^\circ$**! Surface crowding by non-volatile solute molecules lowers the escaping rate of solvent molecules. (We expand this into a full colligative property in Topic 5.4!)

5. **Vapour-Phase Composition ($y_A, y_B$) — Dalton's Law Link:**
   - **Common trap:** Do NOT confuse liquid mole fraction ($x_A$) with vapour mole fraction ($y_A$)!
   - In the **vapour phase** floating above the liquid, Dalton's law says:
     $$y_A = \frac{p_A}{P_{\text{total}}} = \frac{x_A P_A^\circ}{x_A P_A^\circ + x_B P_B^\circ}, \qquad y_B = \frac{p_B}{P_{\text{total}}} = 1 - y_A$$
   - **Golden Rule of Volatility:** If `B` is more volatile ($P_B^\circ > P_A^\circ$), then the **vapour phase is ALWAYS richer in `B`** than the liquid phase ($y_B > x_B$ and $y_A < x_A$)! That exact fact is why fractional distillation works!
   - **Linear Reciprocal Plot (asked in JEE Main 2025!):**
     From $P_T y_A = P_A^\circ x_A$ and $P_T = P_B^\circ + (P_A^\circ - P_B^\circ) x_A$, eliminate $P_T$ and divide by $x_A P_B^\circ$:
     $$\frac{1}{x_A} = \left(\frac{P_A^\circ}{P_B^\circ}\right)\frac{1}{y_A} + \frac{P_B^\circ - P_A^\circ}{P_B^\circ}$$
     So plotting $1/x_A$ vs. $1/y_A$ gives slope $= \dfrac{P_A^\circ}{P_B^\circ}$ and intercept $= \dfrac{P_B^\circ - P_A^\circ}{P_B^\circ}$.

6. **Characteristics & Examples of an Ideal Solution:**
   - **Microscopic condition:** Intermolecular forces between unlike molecules match pure-component forces exactly: **$A\text{–}B = A\text{–}A = B\text{–}B$**.
   - **Zero heat change on mixing:** $\Delta H_{\text{mix}} = 0$ (no warming, no cooling!).
   - **Zero volume change on mixing:** $\Delta V_{\text{mix}} = 0$ (e.g., $50\text{ mL} + 50\text{ mL} = \text{exact } 100\text{ mL}$).
   - **Entropy & Gibbs energy of mixing (CRITICAL!):** Mixing increases randomness, so **$\Delta S_{\text{mix}} > 0$** and **$\Delta G_{\text{mix}} = \Delta H_{\text{mix}} - T\Delta S_{\text{mix}} = -T\Delta S_{\text{mix}} < 0$** (spontaneous!).
   - **Classic JEE Ideal Pairs (structurally almost identical!):**
     - $n$-hexane + $n$-heptane
     - benzene + toluene (methylbenzene)
     - bromoethane ($\text{C}_2\text{H}_5\text{Br}$) + chloroethane ($\text{C}_2\text{H}_5\text{Cl}$)
     - chlorobenzene + bromobenzene
     - ethyl bromide + ethyl iodide

#### Formulas, Reactions, Symbols & Conditions
- **Henry's Law:** $p_{\text{gas}} = K_H \cdot x_{\text{gas}}$ (or $\log p = \log K_H + \log x$)
  - $p_{\text{gas}}$: partial pressure of gas above liquid; $K_H$: Henry's law constant (same unit as $p$); $x_{\text{gas}}$: mole fraction of gas in solution.
  - Note: match pressure units before dividing! ($1\text{ atm} = 760\text{ mmHg} = 760\text{ Torr} = 1.01325\text{ bar} = 101.325\text{ kPa}$.)
- **Raoult's Law (volatile binary solution):**
  - $p_A = x_A P_A^\circ$, $\quad p_B = x_B P_B^\circ$
  - $P_{\text{total}} = x_A P_A^\circ + x_B P_B^\circ = P_B^\circ + (P_A^\circ - P_B^\circ)\,x_A$
  - $P_{\text{total}}$ in terms of **vapour mole fraction $y_A, y_B$**:
    $$\frac{1}{P_{\text{total}}} = \frac{y_A}{P_A^\circ} + \frac{y_B}{P_B^\circ}$$
- **Vapour-phase mole fraction:**
  - $y_A = \dfrac{x_A P_A^\circ}{P_{\text{total}}}$, $\quad y_B = \dfrac{x_B P_B^\circ}{P_{\text{total}}}$, $\quad \dfrac{y_A}{y_B} = \dfrac{x_A}{x_B}\cdot\dfrac{P_A^\circ}{P_B^\circ}$
- **Ideal solution checklist:**
  - $\Delta H_{\text{mix}} = 0$, $\quad \Delta V_{\text{mix}} = 0$, $\quad \Delta S_{\text{mix}} > 0$, $\quad \Delta G_{\text{mix}} < 0$
  - $A\text{–}B$ attractions $\approx A\text{–}A$ and $B\text{–}B$ attractions.
- **Note:** Raoult's Law is actually a **special case of Henry's Law** in which $K_H = P_A^\circ$!

#### Common Mistakes & Traps
- **Forgetting to convert air pressure to partial pressure in Henry's Law:** If air is $80\%\text{ N}_2$ at $10\text{ atm}$, $p_{\text{N}_2} = 0.80 \times 10 = 8\text{ atm}$—and if $K_H$ is in $\text{mmHg}$, convert $8\text{ atm} \times 760 = 6080\text{ mmHg}$ before dividing!
- **Saying higher $K_H$ means higher solubility:** Completely backwards! Because $x = p/K_H$, higher $K_H$ means **lower** solubility.
- **Saying $\Delta S_{\text{mix}} = 0$ and $\Delta G_{\text{mix}} = 0$ for an ideal solution:** Classic MCQ trap! Only $\Delta H_{\text{mix}}$ and $\Delta V_{\text{mix}}$ are zero. Mixing is always disordered ($\Delta S_{\text{mix}} > 0$) and spontaneous ($\Delta G_{\text{mix}} < 0$)!
- **Swapping $x_A$ and $y_A$ in Raoult's law:** Use $P_T = x_A P_A^\circ + x_B P_B^\circ$ for **liquid** mole fractions, and $\dfrac{1}{P_T} = \dfrac{y_A}{P_A^\circ} + \dfrac{y_B}{P_B^\circ}$ for **vapour** mole fractions!
- **Thinking $P_{\text{total}}$ increases when you add a larger beaker:** Vapour pressure is an **intensive property** (depends on temperature and composition, never on amount of liquid or container size).
- **Assuming $K_H$ is the same in all solvents:** False! $K_H$ changes dramatically for the same gas in different solvents (e.g., $\text{CO}_2$ in water vs. ethanol) because solute–solvent forces differ.

#### JEE Main Speed Shortcuts
- **Vapour Ratio Shortcut:** $\dfrac{y_A}{y_B} = \dfrac{x_A P_A^\circ}{x_B P_B^\circ}$. For an **equimolar** liquid mixture ($x_A = x_B = 0.5$), $y_A = \dfrac{P_A^\circ}{P_A^\circ + P_B^\circ}$ instantly!
- **Least Volatile Component Rule:** Whichever pure liquid has the **lower $P^\circ$** is **least volatile** (and has the higher boiling point!).
- **Adding $1\text{ mol}$ of `A` Shift:** If you have $n_A, n_B$ moles and add more `A`, just write $n_{\text{total}} P_T = n_A P_A^\circ + n_B P_B^\circ$ directly to dodge fractions completely!
  - Example: $3\text{ mol A} + 1\text{ mol B}$ at $500 \implies 3P_A^\circ + P_B^\circ = 2000$.
  - $4\text{ mol A} + 1\text{ mol B}$ at $520 \implies 4P_A^\circ + P_B^\circ = 2600$. Subtract $\implies P_A^\circ = 600$, $P_B^\circ = 200$ in 5 seconds!
- **Moles of Gas Dissolved in $1\text{ L}$ Water:** Once you find $x_{\text{gas}} = p_{\text{gas}} / K_H$ (for tiny $x$), simply multiply $n_{\text{gas}} \approx 55.56 \times x_{\text{gas}}$ (or $50 \times x_{\text{gas}}$ for $0.9\text{ L}$ water)!

#### Diagrams

<svg viewBox="0 0 680 285" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Ideal Solution (Raoult's Law) &amp; Henry's Law Plots</text>

  <!-- LEFT PANEL: Raoult's Law -->
  <text x="200" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Ideal Binary Solution (A + B)</text>
  <!-- Plot box axes -->
  <line x1="65" y1="225" x2="345" y2="225" stroke="currentColor" stroke-width="1.8"/>
  <line x1="65" y1="225" x2="65" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <line x1="345" y1="225" x2="345" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <!-- Pure pressures: PB0 higher (y=80), PA0 lower (y=145) -->
  <line x1="65" y1="145" x2="345" y2="80" stroke="#7C3AED" stroke-width="2.4"/>
  <line x1="65" y1="145" x2="345" y2="225" stroke="#0F9D58" stroke-width="2"/>
  <line x1="65" y1="225" x2="345" y2="80" stroke="#DC2626" stroke-width="2"/>
  <!-- Endpoint dots -->
  <circle cx="65" cy="145" r="4" fill="#0F9D58"/>
  <circle cx="345" cy="80" r="4" fill="#DC2626"/>
  <!-- Labels -->
  <text x="58" y="149" text-anchor="end" font-size="11" font-weight="700" fill="#0F9D58">PA°</text>
  <text x="352" y="84" text-anchor="start" font-size="11" font-weight="700" fill="#DC2626">PB°</text>
  <text x="205" y="101" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7C3AED" transform="rotate(-13 205 101)">Ptotal = pA + pB</text>
  <text x="145" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">pA = xA PA°</text>
  <text x="268" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">pB = xB PB°</text>
  <text x="24" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" transform="rotate(-90 24 145)">Vapour Pressure (P)</text>
  <text x="65" y="242" text-anchor="middle" font-size="10" fill="currentColor">xA = 1</text>
  <text x="65" y="255" text-anchor="middle" font-size="10" fill="#64748B">xB = 0</text>
  <text x="205" y="247" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Mole Fraction →</text>
  <text x="345" y="242" text-anchor="middle" font-size="10" fill="currentColor">xA = 0</text>
  <text x="345" y="255" text-anchor="middle" font-size="10" fill="#64748B">xB = 1</text>
  <text x="205" y="274" text-anchor="middle" font-size="9.5" fill="#64748B">All 3 lines strictly straight; ΔHmix = 0, ΔVmix = 0</text>

  <!-- RIGHT PANEL: Henry's Law -->
  <text x="530" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#B8860B">Henry's Law (Gas in Liquid)</text>
  <line x1="425" y1="225" x2="645" y2="225" stroke="currentColor" stroke-width="1.8"/>
  <line x1="425" y1="225" x2="425" y2="62" stroke="currentColor" stroke-width="1.8"/>
  <!-- Straight line p = KH x -->
  <line x1="425" y1="225" x2="615" y2="75" stroke="#B8860B" stroke-width="2.4"/>
  <!-- Steeper line for higher KH (less soluble) -->
  <line x1="425" y1="225" x2="530" y2="75" stroke="#64748B" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Slope label -->
  <text x="556" y="135" font-size="10" font-weight="700" fill="#B8860B">Lower KH</text>
  <text x="556" y="148" font-size="9.5" fill="#B8860B">(More soluble)</text>
  <text x="480" y="102" font-size="9.5" font-weight="700" fill="#64748B">Higher KH</text>
  <text x="480" y="115" font-size="9" fill="#64748B">(Higher T)</text>
  <text x="405" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" transform="rotate(-90 405 145)">Partial Pressure (p)</text>
  <text x="535" y="247" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Mole fraction of gas (x)</text>
  <text x="535" y="274" text-anchor="middle" font-size="9.5" fill="#64748B">p = KH · x  |  Slope = KH (in pressure units)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Henry's Law in Soft Drinks)
At $298\text{ K}$, $\text{CO}_2$ gas above water exerts a partial pressure of $1.67\text{ bar}$. If Henry's law constant for $\text{CO}_2$ in water at $298\text{ K}$ is $1.67 \times 10^3\text{ bar}$, find (a) the mole fraction of $\text{CO}_2$ in water and (b) the millimoles of $\text{CO}_2$ dissolved in $1\text{ L}$ of water ($55.56\text{ mol H}_2\text{O}$).
**Solution:**
- (a) Apply Henry's law directly:
  $$x_{\text{CO}_2} = \frac{p_{\text{CO}_2}}{K_H} = \frac{1.67}{1.67 \times 10^3} = 1.0 \times 10^{-3}$$
- (b) Because the solution is dilute ($n_{\text{CO}_2} \ll n_{\text{H}_2\text{O}}$):
  $$x_{\text{CO}_2} \approx \frac{n_{\text{CO}_2}}{n_{\text{H}_2\text{O}}} \implies n_{\text{CO}_2} = 1.0 \times 10^{-3} \times 55.56 = 0.05556\text{ mol}$$
- Convert to millimoles ($\times 1000$): **$55.6\text{ mmol}$**.

#### Example 2 (Absolute Beginner Foundation — Non-Volatile Solute in Water)
The vapour pressure of pure water at $25^\circ\text{C}$ is $24.0\text{ mmHg}$. What is the vapour pressure of a solution made by dissolving $18\text{ g}$ of glucose ($M = 180\text{ g mol}^{-1}$) in $162\text{ g}$ of water ($M = 18\text{ g mol}^{-1}$)?
**Solution:**
- Moles of glucose (non-volatile solute): $n_B = \dfrac{18}{180} = 0.1\text{ mol}$.
- Moles of water (solvent): $n_A = \dfrac{162}{18} = 9.0\text{ mol}$.
- Mole fraction of water: $x_A = \dfrac{9.0}{9.0 + 0.1} = \dfrac{9.0}{9.1} = 0.9890$.
- By Raoult's law:
  $$P_{\text{solution}} = x_A P_A^\circ = 0.9890 \times 24.0 = 23.74\text{ mmHg}$$
- Notice the vapour pressure dropped by $24.0 - 23.74 = 0.26\text{ mmHg}$.

#### Example 3 (Application — Ideal Binary Liquid Mixture & Vapour Composition)
Liquids `A` ($P_A^\circ = 80\text{ mmHg}$) and `B` ($P_B^\circ = 40\text{ mmHg}$) form an ideal solution. If $1\text{ mol}$ of `A` and $3\text{ mol}$ of `B` are mixed at constant temperature, find the total vapour pressure ($P_T$) and the mole fraction of `A` and `B` in the **vapour phase** ($y_A, y_B$).
**Solution:**
- Liquid mole fractions: $x_A = \dfrac{1}{1+3} = 0.25$, $x_B = \dfrac{3}{4} = 0.75$.
- Partial pressures:
  $$p_A = 0.25 \times 80 = 20\text{ mmHg}, \qquad p_B = 0.75 \times 40 = 30\text{ mmHg}$$
- Total vapour pressure: $P_T = 20 + 30 = 50\text{ mmHg}$.
- Vapour-phase mole fractions:
  $$y_A = \frac{20}{50} = 0.40, \qquad y_B = \frac{30}{50} = 0.60$$
- Sanity check: `A` is more volatile ($80 > 40$), so `A` gets enriched in the vapour ($y_A = 0.40 > x_A = 0.25$)!

#### Example 4 (Application — Working Backwards from Vapour Phase to Liquid Phase)
An ideal solution of `A` ($P_A^\circ = 100\text{ mmHg}$) and `B` ($P_B^\circ = 50\text{ mmHg}$) is in equilibrium with a vapour containing **equal moles** of `A` and `B` ($y_A = y_B = 0.50$). Find the total vapour pressure ($P_T$) and the liquid-phase mole fraction $x_A$.
**Solution:**
- Use the vapour-phase total pressure shortcut:
  $$\frac{1}{P_T} = \frac{y_A}{P_A^\circ} + \frac{y_B}{P_B^\circ} = \frac{0.5}{100} + \frac{0.5}{50} = 0.005 + 0.010 = 0.015\text{ mmHg}^{-1}$$
  $$P_T = \frac{1}{0.015} = 66.67\text{ mmHg}$$
- Now use $p_A = y_A P_T = x_A P_A^\circ$:
  $$x_A = \frac{0.50 \times 66.67}{100} = 0.333 = \frac{1}{3}$$
- Check: $x_A = 1/3$, $x_B = 2/3 \implies P_T = \frac{1}{3}(100) + \frac{2}{3}(50) = 66.67\text{ mmHg}$! Exact!

#### Example 5 (JEE Main Level — Solving for Unknown Pure Vapour Pressures)
At constant temperature, an ideal mixture of $1\text{ mol}$ of `A` and $1\text{ mol}$ of `B` has vapour pressure $60\text{ mmHg}$. A second ideal mixture containing $1\text{ mol}$ of `A` and $2\text{ mol}$ of `B` has vapour pressure $50\text{ mmHg}$. Find $P_A^\circ$ and $P_B^\circ$.
**Solution:**
- Use the fraction-free form $n_{\text{total}} P_T = n_A P_A^\circ + n_B P_B^\circ$:
  - Mixture 1 ($n_{\text{total}} = 2$): $1 \cdot P_A^\circ + 1 \cdot P_B^\circ = 2 \times 60 = 120$ $\quad$ ...(1)
  - Mixture 2 ($n_{\text{total}} = 3$): $1 \cdot P_A^\circ + 2 \cdot P_B^\circ = 3 \times 50 = 150$ $\quad$ ...(2)
- Subtract equation (1) from equation (2):
  $$(P_A^\circ + 2P_B^\circ) - (P_A^\circ + P_B^\circ) = 150 - 120 \implies P_B^\circ = 30\text{ mmHg}$$
- Substitute into equation (1):
  $$P_A^\circ = 120 - 30 = 90\text{ mmHg}$$
- Notice: adding more `B` *lowered* the vapour pressure ($60 \to 50$), immediately confirming `B` is less volatile ($30 < 90$)!

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** The equilibrium vapour pressure of a pure liquid in a closed container increases when:
   a) Surface area of the liquid is doubled
   b) Temperature of the liquid is raised
   c) Volume of the empty space above the liquid is halved
   d) Twice as much liquid is poured in

2. **[Conceptual]** Two gases `X` and `Y` dissolve in water at $298\text{ K}$ with Henry's constants $K_H(X) = 50\text{ kbar}$ and $K_H(Y) = 1.5\text{ kbar}$. At the same partial pressure, which gas is **more soluble** in water?
   a) Gas `X`
   b) Gas `Y`
   c) Both have equal solubility
   d) Cannot be compared without molar masses

3. **[Conceptual]** Aquatic animals feel more comfortable in cold water than in warm water because, as temperature decreases:
   a) $K_H$ for $\text{O}_2$ increases, so $\text{O}_2$ solubility increases
   b) $K_H$ for $\text{O}_2$ decreases, so $\text{O}_2$ solubility decreases
   c) $K_H$ for $\text{O}_2$ decreases, so $\text{O}_2$ solubility increases
   d) Vapour pressure of water rises sharply

4. **[Conceptual]** Which liquid pair behaves closest to an **ideal solution**?
   a) $n$-hexane + $n$-heptane
   b) Ethanol + water
   c) Chloroform + acetone
   d) Acetone + carbon disulphide

5. **[Conceptual]** Which thermodynamic statement is **correct** for the formation of an ideal solution?
   a) $\Delta H_{\text{mix}} = 0$ and $\Delta S_{\text{mix}} = 0$
   b) $\Delta V_{\text{mix}} > 0$ and $\Delta G_{\text{mix}} = 0$
   c) $\Delta H_{\text{mix}} = 0$, $\Delta V_{\text{mix}} = 0$, $\Delta S_{\text{mix}} > 0$, $\Delta G_{\text{mix}} < 0$
   d) $\Delta H_{\text{mix}} < 0$ and $\Delta V_{\text{mix}} < 0$

6. **[Conceptual]** Two volatile liquids `A` ($P_A^\circ = 100\text{ mmHg}$) and `B` ($P_B^\circ = 200\text{ mmHg}$) form an ideal equimolar mixture ($x_A = x_B = 0.5$). The total vapour pressure is:
   a) $100\text{ mmHg}$
   b) $150\text{ mmHg}$
   c) $200\text{ mmHg}$
   d) $300\text{ mmHg}$

7. **[Conceptual]** For the equimolar ideal solution in Q6 ($P_A^\circ = 100\text{ mmHg}$, $P_B^\circ = 200\text{ mmHg}$), the mole fraction of `B` in the **vapour phase** ($y_B$) is:
   a) $1/3$
   b) $2/3$
   c) $1/2$
   d) $3/4$

8. **[Conceptual]** In Henry's law expressed as $p = K_H \cdot x$, the unit of $K_H$ is the same as the unit of:
   a) Pressure
   b) Molarity
   c) Temperature
   d) Mole fraction (dimensionless)

9. **[Conceptual]** Adding a non-volatile solid (like sugar) to pure water lowers the vapour pressure of water mainly because:
   a) Sugar reacts chemically with water vapour
   b) Non-volatile solute particles occupy part of the surface, reducing the escaping tendency of water molecules
   c) Sugar raises the density so water stops vibrating
   d) Sugar evaporates first and blocks the container lid

10. **[Conceptual]** For an ideal binary solution, a graph of partial vapour pressure $p_A$ ($y$-axis) versus liquid mole fraction $x_A$ ($x$-axis) is:
    a) A curve bowing upward above the diagonal
    b) A horizontal line at $P_A^\circ$
    c) A straight line passing through $(0,0)$ with slope $P_A^\circ$
    d) A parabola opening downward

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** At $298\text{ K}$, the mole percentage of $\text{N}_2\text{(g)}$ in air is $80\%$. Water is in equilibrium with air at a total pressure of $10\text{ atm}$. What is the mole fraction of $\text{N}_2\text{(g)}$ in water at $298\text{ K}$? ($K_H$ for $\text{N}_2$ is $6.5 \times 10^7\text{ mmHg}$)
    a) $1.23 \times 10^{-7}$
    b) $1.17 \times 10^{-4}$
    c) $9.35 \times 10^{5}$
    d) $9.35 \times 10^{-5}$

12. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Two liquids `A` and `B` form an ideal solution at temperature $T\text{ K}$. At $T\text{ K}$, the vapour pressures of pure `A` and `B` are $55$ and $15\text{ kN m}^{-2}$, respectively. What is the mole fraction of `A` in the **liquid solution** in equilibrium with a vapour in which the mole fraction of `A` is $0.8$?
    a) $0.340$
    b) $0.663$
    c) $0.5217$
    d) $0.480$

13. **[JEE Main 2026 Jan — 22 Jan Shift 1]** For Henry's law constant ($K_H$), evaluate the following statements:
    Statement I: The Henry's law constant $K_H$ is constant with respect to variations in solution concentration over the range for which the solution is ideally dilute.
    Statement II: $K_H$ does not differ for the same solute in different solvents.
    a) Statement I is false but Statement II is true
    b) Both Statement I and Statement II are false
    c) Statement I is true but Statement II is false
    d) Both Statement I and Statement II are true

14. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Two liquids `A` and `B` form an ideal solution. At $320\text{ K}$, the vapour pressure of the solution containing $3\text{ mol}$ of `A` and $1\text{ mol}$ of `B` is $500\text{ mmHg}$. If $1\text{ mol}$ of `A` is further added at the same temperature, the vapour pressure increases by $20\text{ mmHg}$. The vapour pressure of pure `B` (in $\text{mmHg}$) is:
    a) $150\text{ mmHg}$
    b) $200\text{ mmHg}$
    c) $400\text{ mmHg}$
    d) $600\text{ mmHg}$

15. **[JEE Main 2025 Apr]** A solution is made by mixing $1\text{ mol}$ of volatile liquid `A` with $3\text{ mol}$ of volatile liquid `B`. The vapour pressure of pure `A` is $200\text{ mmHg}$ and that of the solution is $500\text{ mmHg}$. The vapour pressure of pure `B` and the least volatile component of the solution, respectively, are:
    a) $1400\text{ mmHg}$, `A`
    b) $1400\text{ mmHg}$, `B`
    c) $600\text{ mmHg}$, `B`
    d) $600\text{ mmHg}$, `A`

### Answer Key
1. b
2. b
3. c
4. a
5. c
6. b
7. b
8. a
9. b
10. c
11. d
12. c
13. c
14. b
15. d

### Step-by-Step Solutions
1. **b:** Vapour pressure is an intensive property that depends only on the nature of the liquid and its temperature. Raising $T$ gives more molecules energy to escape, raising $P^\circ$.
2. **b:** From $x = p/K_H$, smaller $K_H$ means larger mole fraction dissolved. Since $1.5 < 50$, gas `Y` is much more soluble.
3. **c:** Lowering temperature increases gas solubility in water, which corresponds to a lower value of $K_H$ ($x = p/K_H$).
4. **a:** $n$-hexane and $n$-heptane are both non-polar alkanes of nearly identical size and forces, so $A\text{–}B \approx A\text{–}A \approx B\text{–}B$. The other three show strong deviations from Raoult's law.
5. **c:** For an ideal solution, no net heat or volume change occurs ($\Delta H_{\text{mix}} = 0$, $\Delta V_{\text{mix}} = 0$), while mixing raises disorder ($\Delta S_{\text{mix}} > 0$) and proceeds spontaneously ($\Delta G_{\text{mix}} = -T\Delta S_{\text{mix}} < 0$).
6. **b:** $P_T = (0.5)(100) + (0.5)(200) = 50 + 100 = 150\text{ mmHg}$.
7. **b:** $y_B = \dfrac{p_B}{P_T} = \dfrac{100}{150} = \dfrac{2}{3}$. (Vapour is richer in the more volatile component `B`!)
8. **a:** Since mole fraction $x$ is unitless, $K_H = p/x$ carries the exact unit of pressure $p$.
9. **b:** Non-volatile solute particles replace solvent molecules at the surface without contributing vapour of their own, cutting the escaping rate of solvent.
10. **c:** $p_A = P_A^\circ \cdot x_A$ has the form $y = mx$ with intercept $0$ and slope $P_A^\circ$.
11. **d:** Partial pressure of $\text{N}_2$: $p_{\text{N}_2} = 0.80 \times 10 = 8\text{ atm} = 8 \times 760 = 6080\text{ mmHg}$. By Henry's law: $x_{\text{N}_2} = \dfrac{6080}{6.5 \times 10^7} = 9.354 \times 10^{-5}$.
12. **c:** Use $y_A = \dfrac{55 x_A}{55 x_A + 15(1 - x_A)} = 0.8$. Simplify: $0.8(40 x_A + 15) = 55 x_A \implies 32 x_A + 12 = 55 x_A \implies 23 x_A = 12 \implies x_A = \dfrac{12}{23} = 0.5217$.
13. **c:** Statement I is true: $K_H$ depends only on gas, solvent, and temperature—not concentration—within the ideally dilute range. Statement II is false: changing the solvent changes solute–solvent interactions and therefore changes $K_H$.
14. **b:** Using $n_{\text{total}} P_T = n_A P_A^\circ + n_B P_B^\circ$: first mix ($4\text{ mol}, 500\text{ mmHg}$): $3 P_A^\circ + P_B^\circ = 2000$. Second mix ($5\text{ mol}, 520\text{ mmHg}$): $4 P_A^\circ + P_B^\circ = 2600$. Subtract: $P_A^\circ = 600\text{ mmHg}$. Then $P_B^\circ = 2000 - 1800 = 200\text{ mmHg}$.
15. **d:** $4 \times 500 = 1 \cdot P_A^\circ + 3 \cdot P_B^\circ \implies 2000 = 200 + 3 P_B^\circ \implies 3 P_B^\circ = 1800 \implies P_B^\circ = 600\text{ mmHg}$. Since $P_A^\circ\ (200) < P_B^\circ\ (600)$, liquid **`A`** is least volatile.

---

## Topic 5.3: Non-Ideal Solutions (Positive & Negative Deviations, Plots & Azeotropes)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Think of mixing two friend groups at a party:
- **Ideal Solution:** Group `A` and Group `B` treat newcomers **exactly the same** as their own old friends ($A\text{–}B = A\text{–}A = B\text{–}B$). Nobody leaves early, nobody clings tightly.
- **Positive Deviation (The "Let's Leave Early" Party):** `A` and `B` do **not** really like each other ($A\text{–}B < A\text{–}A, B\text{–}B$). When mixed, old friendships get disrupted and new attractions are weaker. Because molecules aren't held as tightly, **more molecules escape into the air** $\implies$ **vapour pressure shoots UP** above Raoult's law! The liquid mixture also loosens slightly (expands, $\Delta V_{\text{mix}} > 0$) and absorbs heat to break old bonds ($\Delta H_{\text{mix}} > 0$, beaker feels **cool**).
- **Negative Deviation (The "New Best Friends" Party):** `A` and `B` form a **brand-new strong bond** with each other—like a fresh **hydrogen bond**—that neither had alone ($A\text{–}B > A\text{–}A, B\text{–}B$). Now they cling tightly together and **refuse to escape** into the air $\implies$ **vapour pressure drops DOWN** below Raoult's law! Molecules pull closer (volume shrinks, $\Delta V_{\text{mix}} < 0$) and release heat like snapping magnets together ($\Delta H_{\text{mix}} < 0$, beaker feels **warm**).

And what is an **azeotrope**? It is a special magic percentage of `A` + `B` that boils at **one sharp, constant temperature**—just like a pure liquid—because its **vapour has the exact same composition as the liquid ($y_A = x_A$)**. At that exact composition, ordinary fractional distillation gets stuck and cannot separate `A` from `B` any further!

#### Step-by-Step Concept Mechanism
1. **Positive Deviation from Raoult's Law:**
   - **Molecular force cause:** $A\text{–}B < A\text{–}A$ and $B\text{–}B$.
   - **Vapour pressures:**
     $$p_A > x_A P_A^\circ, \qquad p_B > x_B P_B^\circ, \qquad P_{\text{total}} > x_A P_A^\circ + x_B P_B^\circ$$
   - **Graph shape:** All three curves ($p_A, p_B, P_{\text{total}}$) **bow upward** *above* the dashed straight ideal lines!
   - **Boiling point effect:** Because escaping is *easier* (higher VP), the solution reaches $1\text{ atm}$ at a **lower temperature** $\implies$ **boiling point decreases**!
   - **Thermodynamic signs:**
     - $\Delta H_{\text{mix}} > 0$ (endothermic — breaks stronger old bonds)
     - $\Delta V_{\text{mix}} > 0$ (slight expansion — molecules sit slightly farther apart)
     - $\Delta S_{\text{mix}} > 0$ and $\Delta G_{\text{mix}} < 0$ (mixing is *still* spontaneous!)
   - **Classic JEE Positive-Deviation Examples (MEMORIZE!):**
     - **Ethanol + Acetone** (acetone slips between ethanol molecules and breaks ethanol's H-bonds!)
     - **Acetone + Carbon disulphide ($\text{CS}_2$)** (polar dipole–dipole of acetone broken by non-polar $\text{CS}_2$!)
     - **Ethanol + Water** (also forms the famous $95.6\%$ ethanol minimum-boiling azeotrope!)
     - **Ethanol + Cyclohexane** (non-polar cyclohexane breaks ethanol H-bonds!)
     - **Methanol ($\text{CH}_3\text{OH}$) + Chloroform ($\text{CHCl}_3$)** / **$\text{CCl}_4$ + $\text{CHCl}_3$** / **Water + Butanone ($\text{CH}_3\text{COC}_2\text{H}_5$)**

2. **Negative Deviation from Raoult's Law:**
   - **Molecular force cause:** $A\text{–}B > A\text{–}A$ and $B\text{–}B$ (often a brand-new **H-bond** or strong acid–base / ion interaction!).
   - **Vapour pressures:**
     $$p_A < x_A P_A^\circ, \qquad p_B < x_B P_B^\circ, \qquad P_{\text{total}} < x_A P_A^\circ + x_B P_B^\circ$$
   - **Graph shape:** All three curves ($p_A, p_B, P_{\text{total}}$) **bow downward** *below* the dashed straight ideal lines!
   - **Boiling point effect:** Because escaping is *harder* (lower VP), you must heat the solution **hotter** to hit $1\text{ atm}$ $\implies$ **boiling point increases**!
   - **Thermodynamic signs:**
     - $\Delta H_{\text{mix}} < 0$ (exothermic — releases heat when stronger $A\text{–}B$ bonds form!)
     - $\Delta V_{\text{mix}} < 0$ (slight contraction — molecules pull closer together)
     - $\Delta S_{\text{mix}} > 0$ and $\Delta G_{\text{mix}} < 0$ (still spontaneous!)
   - **Classic JEE Negative-Deviation Examples (MEMORIZE!):**
     - **Chloroform ($\text{CHCl}_3$) + Acetone ($\text{CH}_3\text{COCH}_3$):** the #1 textbook example! Alone, neither forms strong H-bonds. Mixed together, the slightly positive `H` of $\text{Cl}_3\text{C–H}$ forms a **strong new H-bond** with the lone pair on acetone's `C=O` oxygen!
     - **Phenol ($\text{C}_6\text{H}_5\text{OH}$) + Aniline ($\text{C}_6\text{H}_5\text{NH}_2$):** strong acid–base H-bonding between phenolic `–OH` and amine `–NH2`!
     - **Nitric acid ($\text{HNO}_3$) + Water** (also $\text{HCl} + \text{H}_2\text{O}$, $\text{H}_2\text{SO}_4 + \text{H}_2\text{O}$ — strong ion–dipole hydration!)
     - **Chloroform + Diethyl ether** / **Pyridine + Acetic acid**

3. **Azeotropes (Constant-Boiling Mixtures):**
   - When a deviation is **large enough**, the $P_{\text{total}}$ curve develops a **hump (peak)** or a **dip (valley)**. At that exact point, the liquid composition ($x$) and vapour composition ($y$) become **identical** ($x_A = y_A$, $x_B = y_B$).
   - **Minimum-Boiling Azeotrope (from LARGE POSITIVE deviation):**
     - At the **maximum** of the $P_{\text{total}}$ curve (highest vapour pressure $\implies$ **lowest boiling point**, even lower than *both* pure liquids!).
     - **Famous example:** **$95.6\%$ ethanol + $4.4\%$ water (by mass)** boils at $351.1\text{ K}$ ($78.0^\circ\text{C}$), lower than pure ethanol ($351.5\text{ K}$) and water ($373.15\text{ K}$)! That is why ordinary distillation stops at $95.6\%$ ("rectified spirit") and cannot yield $100\%$ ethanol.
   - **Maximum-Boiling Azeotrope (from LARGE NEGATIVE deviation):**
     - At the **minimum** of the $P_{\text{total}}$ curve (lowest vapour pressure $\implies$ **highest boiling point**, higher than *both* pure liquids!).
     - **Famous example:** **$68\%\text{ HNO}_3 + 32\%\text{ H}_2\text{O}$ (by mass)** boils at $393.5\text{ K}$ ($120.4^\circ\text{C}$), hotter than both pure $\text{HNO}_3$ ($359\text{ K}$) and pure water ($373.15\text{ K}$)!
   - **Key rule:** At the azeotropic point, fractional distillation **fails**—the vapour boils off with the exact same ratio as the liquid left behind! (To separate further, chemists add a third entrainer liquid or change pressure.)

#### Formulas, Reactions, Symbols & Conditions
- **Positive Deviation (weak $A\text{–}B$):**
  - $p_A > x_A P_A^\circ$, $\quad p_B > x_B P_B^\circ$, $\quad P_T > x_A P_A^\circ + x_B P_B^\circ$
  - $\Delta H_{\text{mix}} > 0$, $\quad \Delta V_{\text{mix}} > 0$, $\quad \Delta S_{\text{mix}} > 0$, $\quad \Delta G_{\text{mix}} < 0$
  - Forms **minimum-boiling azeotrope** (at the peak of $P_T$ vs. $x$).
- **Negative Deviation (strong $A\text{–}B$):**
  - $p_A < x_A P_A^\circ$, $\quad p_B < x_B P_B^\circ$, $\quad P_T < x_A P_A^\circ + x_B P_B^\circ$
  - $\Delta H_{\text{mix}} < 0$, $\quad \Delta V_{\text{mix}} < 0$, $\quad \Delta S_{\text{mix}} > 0$, $\quad \Delta G_{\text{mix}} < 0$
  - Forms **maximum-boiling azeotrope** (at the trough/dip of $P_T$ vs. $x$).
- **Universal mixing rule (Ideal, Positive, AND Negative!):**
  - $\Delta S_{\text{mix}} > 0$ and $\Delta G_{\text{mix}} < 0$ **ALWAYS** hold for spontaneous binary liquid mixing!
- **Azeotrope condition:** $y_A = x_A$ and $y_B = x_B$ (constant boiling temperature; cannot be separated by simple fractional distillation).

#### Common Mistakes & Traps
- **Confusing "positive deviation" with "maximum-boiling azeotrope":** Backwards! Positive deviation = **HIGHER vapour pressure** = **easier to boil** = **MINIMUM-boiling** azeotrope! Negative deviation = **LOWER vapour pressure** = **harder to boil** = **MAXIMUM-boiling** azeotrope!
- **Thinking $\Delta S_{\text{mix}} < 0$ or $\Delta G_{\text{mix}} > 0$ for negative deviation:** Huge trap! Even when molecules hug tightly ($\Delta H_{\text{mix}} < 0$, $\Delta V_{\text{mix}} < 0$), mixing two different liquids still increases disorder ($\Delta S_{\text{mix}} > 0$) and is spontaneous ($\Delta G_{\text{mix}} < 0$).
- **Forgetting the H-bond trap in Acetone + Chloroform vs. Acetone + $\text{CS}_2$:**
  - $\text{CH}_3\text{COCH}_3 + \text{CHCl}_3$ $\to$ **new H-bond forms** $\to$ **NEGATIVE deviation**!
  - $\text{CH}_3\text{COCH}_3 + \text{CS}_2$ $\to$ **dipole–dipole broken, NO H-bond** $\to$ **POSITIVE deviation**!
  - Notice JEE Main tests this exact pair difference *almost every single year*!
- **Calling $\text{C}_6\text{H}_5\text{OH} + \text{C}_6\text{H}_5\text{NH}_2$ a positive deviation:** Wrong! Phenol (acidic `–OH`) and aniline (basic `–NH2`) attract strongly via H-bonding $\to$ **NEGATIVE deviation** (maximum-boiling azeotrope)!
- **Thinking $\text{CHCl}_3 + \text{CH}_3\text{OH}$ behaves like $\text{CHCl}_3 + \text{CH}_3\text{COCH}_3$:** Careful! Pure methanol ($\text{CH}_3\text{OH}$) *already* has strong self-H-bonding. Adding $\text{CHCl}_3$ breaks methanol's H-bond network, giving **positive deviation**!

#### JEE Main Speed Shortcuts
- **VP–BP Opposite Seesaw:**
  - **+** Deviation $\implies$ VP **UP** $\implies$ BP **DOWN** $\implies$ **Min**-boiling azeotrope!
  - **–** Deviation $\implies$ VP **DOWN** $\implies$ BP **UP** $\implies$ **Max**-boiling azeotrope!
- **Fast Example Classifier (New Bond vs. Broken Bond):**
  - *Does mixing CREATE a strong new H-bond / ion hydration?* (acetone + $\text{CHCl}_3$, phenol + aniline, strong acid + water) $\to$ **Negative!**
  - *Does mixing BREAK existing H-bonds or dipoles?* (alcohol + anything non-polar/acetone/water, acetone + $\text{CS}_2$) $\to$ **Positive!**
  - *Do both liquids look like identical twins?* (hexane + heptane, benzene + toluene, $\text{C}_2\text{H}_5\text{Br} + \text{C}_2\text{H}_5\text{Cl}$) $\to$ **Ideal!**
- **Single-Sentence Azeotrope Test:** If a problem asks for the mole fraction in vapour above a boiling azeotrope, simply copy the liquid mole fraction—zero calculation!

#### Diagrams

<svg viewBox="0 0 680 295" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Non-Ideal Solutions: Positive vs. Negative Deviations &amp; Azeotropes</text>

  <!-- LEFT: Positive Deviation -->
  <rect x="20" y="36" width="310" height="246" rx="10" fill="none" stroke="#DC2626" stroke-width="1.5"/>
  <text x="175" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#DC2626">Positive Deviation (A–B &lt; A–A, B–B)</text>
  <!-- Axes -->
  <line x1="60" y1="220" x2="300" y2="220" stroke="currentColor" stroke-width="1.6"/>
  <line x1="60" y1="220" x2="60" y2="75" stroke="currentColor" stroke-width="1.6"/>
  <line x1="300" y1="220" x2="300" y2="75" stroke="currentColor" stroke-width="1.6"/>
  <!-- Ideal dashed lines -->
  <line x1="60" y1="150" x2="300" y2="112" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,4"/>
  <line x1="60" y1="150" x2="300" y2="220" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4,4"/>
  <line x1="60" y1="220" x2="300" y2="112" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4,4"/>
  <!-- Positive curved lines -->
  <path d="M 60 150 Q 195 55 300 112" fill="none" stroke="#DC2626" stroke-width="2.5"/>
  <path d="M 60 150 Q 160 164 300 220" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <path d="M 60 220 Q 190 135 300 112" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <!-- Peak marker -->
  <circle cx="187" cy="91" r="4.5" fill="#DC2626"/>
  <line x1="187" y1="91" x2="187" y2="220" stroke="#DC2626" stroke-width="1.1" stroke-dasharray="3,3"/>
  <text x="187" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">Min-Boiling Azeotrope</text>
  <text x="53" y="153" text-anchor="end" font-size="10" fill="currentColor">PA°</text>
  <text x="306" y="115" text-anchor="start" font-size="10" fill="currentColor">PB°</text>
  <text x="180" y="238" text-anchor="middle" font-size="10" fill="currentColor">xA = 1  ←  Mole Fraction  →  xB = 1</text>
  <text x="175" y="256" text-anchor="middle" font-size="9.8" font-weight="700" fill="#DC2626">ΔHmix &gt; 0, ΔVmix &gt; 0 | VP UP, BP DOWN</text>
  <text x="175" y="272" text-anchor="middle" font-size="9.2" fill="#64748B">Acetone + CS2  |  Ethanol + Water</text>

  <!-- RIGHT: Negative Deviation -->
  <rect x="350" y="36" width="310" height="246" rx="10" fill="none" stroke="#2563EB" stroke-width="1.5"/>
  <text x="505" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Negative Deviation (A–B &gt; A–A, B–B)</text>
  <!-- Axes -->
  <line x1="390" y1="220" x2="630" y2="220" stroke="currentColor" stroke-width="1.6"/>
  <line x1="390" y1="220" x2="390" y2="75" stroke="currentColor" stroke-width="1.6"/>
  <line x1="630" y1="220" x2="630" y2="75" stroke="currentColor" stroke-width="1.6"/>
  <!-- Ideal dashed lines -->
  <line x1="390" y1="130" x2="630" y2="98" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4,4"/>
  <line x1="390" y1="130" x2="630" y2="220" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4,4"/>
  <line x1="390" y1="220" x2="630" y2="98" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4,4"/>
  <!-- Negative curved lines -->
  <path d="M 390 130 Q 495 202 630 98" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <path d="M 390 130 Q 515 198 630 220" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <path d="M 390 220 Q 520 185 630 98" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <!-- Valley marker -->
  <circle cx="502" cy="157" r="4.5" fill="#2563EB"/>
  <line x1="502" y1="157" x2="502" y2="220" stroke="#2563EB" stroke-width="1.1" stroke-dasharray="3,3"/>
  <text x="502" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563EB">Max-Boiling Azeotrope</text>
  <text x="383" y="133" text-anchor="end" font-size="10" fill="currentColor">PA°</text>
  <text x="636" y="101" text-anchor="start" font-size="10" fill="currentColor">PB°</text>
  <text x="510" y="238" text-anchor="middle" font-size="10" fill="currentColor">xA = 1  ←  Mole Fraction  →  xB = 1</text>
  <text x="505" y="256" text-anchor="middle" font-size="9.8" font-weight="700" fill="#2563EB">ΔHmix &lt; 0, ΔVmix &lt; 0 | VP DOWN, BP UP</text>
  <text x="505" y="272" text-anchor="middle" font-size="9.2" fill="#64748B">CHCl3 + Acetone  |  HNO3 + Water</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Why Acetone + $\text{CS}_2$ Shows Positive Deviation)
Explain in plain English what happens at the molecular level when liquid acetone ($\text{CH}_3\text{COCH}_3$) is mixed with liquid carbon disulphide ($\text{CS}_2$), and predict the signs of $\Delta H_{\text{mix}}$, $\Delta V_{\text{mix}}$, and deviation from Raoult's law.
**Solution:**
- Pure acetone is polar, so its molecules attract each other via **dipole–dipole** forces.
- Pure $\text{CS}_2$ is non-polar, holding together via weak London dispersion forces.
- When mixed, non-polar $\text{CS}_2$ slips between acetone molecules and weakens acetone's dipole–dipole attractions, creating **weaker $A\text{–}B$ attractions**.
- Therefore molecules escape more easily $\implies$ **positive deviation** ($p_A > x_A P_A^\circ$, $p_B > x_B P_B^\circ$).
- Breaking stronger attractions absorbs heat ($\Delta H_{\text{mix}} > 0$), and looser packing increases volume slightly ($\Delta V_{\text{mix}} > 0$).

#### Example 2 (Absolute Beginner Foundation — Why Chloroform + Acetone Warms Up)
When $50\text{ mL}$ of chloroform ($\text{CHCl}_3$) is mixed with $50\text{ mL}$ of acetone ($\text{CH}_3\text{COCH}_3$), the thermometer jumps up slightly. Why, and what type of azeotrope can this pair form?
**Solution:**
- A warming thermometer means mixing releases heat: **$\Delta H_{\text{mix}} < 0$** (exothermic).
- Reason: the three strongly electronegative Cl atoms pull electrons away from carbon in $\text{CHCl}_3$, leaving H slightly positive. This H forms a **new intermolecular hydrogen bond** ($\text{Cl}_3\text{C–H}\cdots\text{O=C(CH}_3)_2$) with acetone's oxygen atom!
- Stronger $A\text{–}B$ bonding traps molecules in the liquid, causing **negative deviation** (lower VP, higher BP).
- Therefore it forms a **maximum-boiling azeotrope**!

#### Example 3 (Application — Diagnosing Deviation Type from Vapour Pressure Data)
Pure liquids `A` ($P_A^\circ = 200\text{ mmHg}$) and `B` ($P_B^\circ = 400\text{ mmHg}$) are mixed in equal molar amounts ($x_A = x_B = 0.50$).
(a) Calculate the ideal Raoult's law total vapour pressure.
(b) What deviation occurs if the actual measured pressure is $340\text{ mmHg}$? What if it is $260\text{ mmHg}$?
**Solution:**
- (a) Ideal total vapour pressure:
  $$P_{\text{ideal}} = (0.50)(200) + (0.50)(400) = 100 + 200 = 300\text{ mmHg}$$
- (b) If $P_{\text{actual}} = 340\text{ mmHg} > 300\text{ mmHg}$: **positive deviation** ($\Delta H_{\text{mix}} > 0$, $\Delta V_{\text{mix}} > 0$, minimum-boiling azeotrope possible).
- If $P_{\text{actual}} = 260\text{ mmHg} < 300\text{ mmHg}$: **negative deviation** ($\Delta H_{\text{mix}} < 0$, $\Delta V_{\text{mix}} < 0$, maximum-boiling azeotrope possible).

#### Example 4 (Application — Diagnosing Deviation from $\Delta V_{\text{mix}}$)
When $50.0\text{ mL}$ of liquid `X` is poured into $50.0\text{ mL}$ of liquid `Y`, the final volume reads $98.5\text{ mL}$. State the signs of $\Delta V_{\text{mix}}$, $\Delta H_{\text{mix}}$, $\Delta S_{\text{mix}}$, and $\Delta G_{\text{mix}}$, and state whether the boiling point rises or falls relative to ideal behavior.
**Solution:**
- Volume change: $\Delta V_{\text{mix}} = 98.5 - (50.0 + 50.0) = -1.5\text{ mL} < 0$ (contraction!).
- Contraction means `X` and `Y` pull tightly together ($X\text{–}Y > X\text{–}X, Y\text{–}Y$) $\implies$ **negative deviation**.
- Signs: $\Delta V_{\text{mix}} < 0$, $\Delta H_{\text{mix}} < 0$, **$\Delta S_{\text{mix}} > 0$**, **$\Delta G_{\text{mix}} < 0$**.
- Stronger attraction lowers vapour pressure, so the solution's **boiling point rises** above the ideal prediction.

#### Example 5 (JEE Main Level — Azeotrope Distillation Limit)
A $95.6\%$ (by mass) ethanol + $4.4\%$ water solution boils steadily at $78.0^\circ\text{C}$, whereas pure ethanol boils at $78.3^\circ\text{C}$ and pure water boils at $100^\circ\text{C}$.
(a) What type of azeotrope is this, and what deviation causes it?
(b) If you distill $200\text{ g}$ of this mixture, what is the `% w/w` of ethanol in the very first drop of condensed vapour?
**Solution:**
- (a) Its boiling point ($78.0^\circ\text{C}$) is **lower** than *both* pure components $\implies$ **minimum-boiling azeotrope**, caused by **large positive deviation** from Raoult's law.
- (b) At the azeotropic composition, liquid and vapour have the **exact same composition** ($y = x$). So the first condensed drop is still exactly **$95.6\%$ ethanol and $4.4\%$ water**—no further purification is possible by simple fractional distillation!

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Positive deviation from Raoult's law occurs when intermolecular attractive forces satisfy:
   a) $A\text{–}B > A\text{–}A$ and $B\text{–}B$
   b) $A\text{–}B < A\text{–}A$ and $B\text{–}B$
   c) $A\text{–}B = A\text{–}A = B\text{–}B$
   d) Only covalent bonds break inside molecules

2. **[Conceptual]** Which thermodynamic pair holds **TRUE for ideal, positive-deviation, AND negative-deviation** solutions alike?
   a) $\Delta H_{\text{mix}} = 0$, $\Delta V_{\text{mix}} = 0$
   b) $\Delta H_{\text{mix}} > 0$, $\Delta V_{\text{mix}} > 0$
   c) $\Delta S_{\text{mix}} > 0$, $\Delta G_{\text{mix}} < 0$
   d) $\Delta S_{\text{mix}} < 0$, $\Delta G_{\text{mix}} > 0$

3. **[Conceptual]** A liquid mixture showing **negative deviation** from Raoult's law always has:
   a) $\Delta H_{\text{mix}} < 0$ and $\Delta V_{\text{mix}} < 0$
   b) $\Delta H_{\text{mix}} > 0$ and $\Delta V_{\text{mix}} < 0$
   c) $\Delta H_{\text{mix}} < 0$ and $\Delta V_{\text{mix}} > 0$
   d) $\Delta H_{\text{mix}} = 0$ and $\Delta V_{\text{mix}} < 0$

4. **[Conceptual]** Ethanol + water exhibits positive deviation from Raoult's law mainly because:
   a) Ethanol molecules chemically react to form gas
   b) Unlike mixing partially disrupts the existing hydrogen-bond network of pure components
   c) Water is non-polar while ethanol is ionic
   d) Water completely stops evaporating

5. **[Conceptual]** A mixture of $68\%\text{ HNO}_3$ and $32\%\text{ H}_2\text{O}$ (by mass) boils at $120.4^\circ\text{C}$ (higher than both pure $\text{HNO}_3$ and pure $\text{H}_2\text{O}$). It is an example of a:
   a) Ideal solution
   b) Minimum-boiling azeotrope
   c) Maximum-boiling azeotrope
   d) Saturated solid suspension

6. **[Conceptual]** At the exact azeotropic composition of a binary mixture of `A` and `B`, the relation between liquid mole fraction ($x_A$) and vapour mole fraction ($y_A$) is:
   a) $x_A = y_A$
   b) $x_A > y_A$ always
   c) $x_A < y_A$ always
   d) $x_A + y_A = 1$ always

7. **[Conceptual]** Mixing $30\text{ mL}$ of liquid `X` and $30\text{ mL}$ of liquid `Y` produces $62\text{ mL}$ of total solution. This indicates:
   a) Ideal behavior
   b) Positive deviation ($\Delta H_{\text{mix}} > 0$)
   c) Negative deviation ($\Delta H_{\text{mix}} < 0$)
   d) Formation of a maximum-boiling azeotrope

8. **[Conceptual]** Pure liquids `A` ($P_A^\circ = 120\text{ mmHg}$) and `B` ($P_B^\circ = 180\text{ mmHg}$) are mixed equimolarly ($x_A = x_B = 0.5$). If the measured total vapour pressure is $135\text{ mmHg}$, the solution exhibits:
   a) Ideal behavior
   b) Positive deviation
   c) Negative deviation
   d) Complete immiscibility

9. **[Conceptual]** Which binary mixture is known to form a **maximum-boiling azeotrope**?
   a) Ethanol + water
   b) Ethanol + acetone
   c) Acetone + $\text{CS}_2$
   d) Chloroform + acetone

10. **[Conceptual]** Can the components of a binary azeotropic mixture be completely separated into pure `A` and pure `B` using simple fractional distillation at constant pressure?
    a) Yes, by using a taller column
    b) No, because vapour and liquid share the exact same composition at the azeotropic point
    c) Yes, simply by boiling faster
    d) Yes, because azeotropes have $\Delta H_{\text{mix}} = 0$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Which curve description accurately represents the plot of partial pressure of $\text{CS}_2$ ($p_{\text{CS}_2}$, $y$-axis) versus its mole fraction ($x_{\text{CS}_2}$, $x$-axis) in a mixture of acetone and $\text{CS}_2$ at constant temperature?
    a) A curve starting at $(0,0)$ and ending at $(1, P_{\text{CS}_2}^\circ)$ that bows **upward above** the straight ideal Raoult's law line
    b) A curve starting at $(0,0)$ and ending at $(1, P_{\text{CS}_2}^\circ)$ that bows **downward below** the straight ideal Raoult's law line
    c) An exact straight line from $(0,0)$ to $(1, P_{\text{CS}_2}^\circ)$
    d) A flat horizontal line equal to $P_{\text{CS}_2}^\circ$ at all compositions

12. **[JEE Main 2025 Apr]** Which of the following binary mixtures does **NOT** show the behaviour of minimum-boiling azeotropes?
    a) $\text{H}_2\text{O} + \text{CH}_3\text{COC}_2\text{H}_5$
    b) $\text{C}_6\text{H}_5\text{OH} + \text{C}_6\text{H}_5\text{NH}_2$
    c) $\text{CS}_2 + \text{CH}_3\text{COCH}_3$
    d) $\text{CH}_3\text{OH} + \text{CHCl}_3$

13. **[JEE Main 2025 Apr]** Match List-I with List-II:
    (A) Solution of chloroform and acetone — (I) Minimum-boiling azeotrope
    (B) Solution of ethanol and water — (II) Dimerizes
    (C) Solution of benzene and toluene — (III) Maximum-boiling azeotrope
    (D) Solution of acetic acid in benzene — (IV) $\Delta V_{\text{mix}} = 0$
    a) (A)–(III), (B)–(I), (C)–(IV), (D)–(II)
    b) (A)–(II), (B)–(IV), (C)–(I), (D)–(III)
    c) (A)–(III), (B)–(IV), (C)–(I), (D)–(II)
    d) (A)–(II), (B)–(I), (C)–(IV), (D)–(III)

14. **[JEE Main 2024 Jan — 27 Jan Shift 1]** A solution of two miscible liquids showing **negative deviation** from Raoult's law will have:
    a) increased vapour pressure, increased boiling point
    b) increased vapour pressure, decreased boiling point
    c) decreased vapour pressure, decreased boiling point
    d) decreased vapour pressure, increased boiling point

15. **[JEE Main 2024 Jan — 31 Jan Shift 1]** Identify the mixture that shows **positive deviation** from Raoult's Law:
    a) $(\text{CH}_3)_2\text{CO} + \text{C}_6\text{H}_5\text{NH}_2$
    b) $\text{CHCl}_3 + \text{C}_6\text{H}_6$
    c) $\text{CHCl}_3 + (\text{CH}_3)_2\text{CO}$
    d) $(\text{CH}_3)_2\text{CO} + \text{CS}_2$

### Answer Key
1. b
2. c
3. a
4. b
5. c
6. a
7. b
8. c
9. d
10. b
11. a
12. b
13. a
14. d
15. d

### Step-by-Step Solutions
1. **b:** Weaker $A\text{–}B$ attractions allow molecules to escape into vapour more easily than predicted by Raoult's law, producing positive deviation.
2. **c:** Mixing increases randomness ($\Delta S_{\text{mix}} > 0$) and proceeds spontaneously ($\Delta G_{\text{mix}} < 0$) for ideal and non-ideal miscible solutions alike.
3. **a:** Stronger $A\text{–}B$ attractions release heat ($\Delta H_{\text{mix}} < 0$) and draw molecules closer together ($\Delta V_{\text{mix}} < 0$).
4. **b:** Disruption of pure-component hydrogen bonds yields weaker average attractions, raising escaping tendency (positive deviation).
5. **c:** Boiling at a temperature *higher* than both pure components defines a maximum-boiling azeotrope (large negative deviation).
6. **a:** Constant-boiling azeotropes boil without changing composition precisely because vapour and liquid share identical mole fractions: $x_A = y_A$.
7. **b:** $\Delta V_{\text{mix}} = 62 - 60 = +2\text{ mL} > 0$, indicating weaker unlike attractions, positive deviation, and $\Delta H_{\text{mix}} > 0$.
8. **c:** Ideal pressure $= 0.5(120) + 0.5(180) = 150\text{ mmHg}$. Since measured $135 < 150\text{ mmHg}$, the solution exhibits negative deviation.
9. **d:** Chloroform + acetone forms new intermolecular H-bonds (negative deviation), leading to lower VP and a maximum-boiling azeotrope. The other three show positive deviation.
10. **b:** Because $y_A = x_A$ at the azeotrope, boiling enriches neither component, so fractional distillation fails at constant pressure.
11. **a:** Acetone + $\text{CS}_2$ breaks acetone's dipole–dipole interactions and shows **positive deviation**, so $p_{\text{CS}_2} > x_{\text{CS}_2} P_{\text{CS}_2}^\circ$—curving upward above the dashed straight ideal line between $(0,0)$ and $(1, P_{\text{CS}_2}^\circ)$.
12. **b:** Phenol ($\text{C}_6\text{H}_5\text{OH}$) + aniline ($\text{C}_6\text{H}_5\text{NH}_2$) forms strong acid–base H-bonds (negative deviation), so it forms a **maximum-boiling** azeotrope—NOT a minimum-boiling one.
13. **a:** (A) $\text{CHCl}_3$ + acetone $\to$ negative deviation $\to$ maximum-boiling azeotrope (III); (B) ethanol + water $\to$ positive deviation $\to$ minimum-boiling azeotrope (I); (C) benzene + toluene $\to$ ideal solution $\to$ $\Delta V_{\text{mix}} = 0$ (IV); (D) acetic acid in benzene $\to$ dimerizes via H-bonds (II).
14. **d:** Negative deviation means $P_T < P_{\text{ideal}}$ (decreased vapour pressure), so more heat is required to reach $1\text{ atm}$ (increased boiling point).
15. **d:** $(\text{CH}_3)_2\text{CO} + \text{CS}_2$ exhibits positive deviation because weak non-polar $\text{CS}_2$ disrupts polar dipole–dipole interactions between acetone molecules.

---

## Topic 5.4: Colligative Properties of Dilute Solutions (RLVP, $\Delta T_b$, $\Delta T_f$ & Osmotic Pressure $\pi$)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Throw a spoonful of salt into a pot of water on the stove, scatter salt onto icy winter roads, or soak dry **raisins (kishmish)** in plain water overnight and watch them puff up like little grapes. Three completely different household tricks—yet they all obey **one single rule**:

**Colligative properties** depend **ONLY on the NUMBER of solute particles** dissolved in a fixed amount of solvent—**NEVER on what the solute chemically is** (size, color, taste, or identity don't matter at all for dilute non-electrolyte solutions)!

Think of solute particles as **bouncers standing in a doorway**:
1. **Relative Lowering of Vapour Pressure (RLVP):** Non-volatile bouncers block part of the water's surface $\implies$ fewer water molecules escape $\implies$ vapour pressure drops.
2. **Elevation of Boiling Point ($\Delta T_b$):** A liquid boils only when its vapour pressure equals outside air pressure ($1\text{ atm}$). Since solute lowered the vapour pressure, you must **heat the pot hotter** to fight back up to $1\text{ atm}$!
3. **Depression of Freezing Point ($\Delta T_f$):** Solute particles physically get in the way of water molecules trying to line up into neat ice crystals. So water stays liquid even *below* $0^\circ\text{C}$—that's why **salt melts icy roads** and **ethylene glycol antifreeze** stops car radiators from freezing!
4. **Osmotic Pressure ($\pi$):** Put a picky doorway (**semipermeable membrane**, like cellophane, parchment paper, or a cell wall—which lets tiny **solvent** molecules pass but blocks bigger **solute** particles!) between pure water and sugar water. Water rushes **into** the crowded sugar side to dilute it (so a raisin swells in plain water!). The extra pressure you must push on the sugar side *just to stop* water from rushing in is the **osmotic pressure ($\pi$)**!

#### Step-by-Step Concept Mechanism
1. **The Four Colligative Properties (for Non-Volatile, Non-Electrolyte Solutes Here):**
   *(In Topic 5.5, we simply multiply all four formulas by the van't Hoff factor $i$ for electrolytes that split or pair up!)*

2. **Property 1 — Relative Lowering of Vapour Pressure (RLVP):**
   - From Raoult's Law: $P_s = x_A P_A^\circ = (1 - x_B) P_A^\circ$.
   - Rearrange:
     $$\text{Lowering of VP: } \Delta P = P_A^\circ - P_s = x_B P_A^\circ$$
     $$\text{RLVP: } \frac{P_A^\circ - P_s}{P_A^\circ} = x_B = \frac{n_B}{n_A + n_B}$$
   - **Notice the subtle distinction!** $\Delta P$ is lowering of VP (depends on $P_A^\circ$ too); **RLVP** $= \dfrac{P_A^\circ - P_s}{P_A^\circ}$ is strictly equal to solute mole fraction $x_B$—purely colligative!
   - **Two exact vs. approximate forms (memorize both!):**
     - **Exact algebraic rewrite** (works at *every* concentration, even $25\%$ lowering!):
       $$\frac{P_A^\circ - P_s}{P_s} = \frac{n_B}{n_A} = \frac{w_B M_A}{M_B w_A}$$
       *(Why? Dividing $x_B = \frac{n_B}{n_A + n_B}$ by $1 - x_B = \frac{n_A}{n_A + n_B}$ cancels $n_A + n_B$ cleanly!)*
     - **Dilute solution approximation** (when $n_B \ll n_A$, so $n_A + n_B \approx n_A$):
       $$\frac{P_A^\circ - P_s}{P_A^\circ} \approx \frac{n_B}{n_A} = \frac{m \cdot M_A}{1000}$$

3. **Property 2 — Elevation of Boiling Point ($\Delta T_b$):**
   - Boiling point = temperature where vapour pressure equals atmospheric pressure ($1\text{ atm}$ or $1.013\text{ bar}$).
   - Adding non-volatile solute lowers VP at every $T$, shifting the VP curve downward and right $\implies$ **$T_b > T_b^\circ$**!
   - **Formula:**
     $$\Delta T_b = T_b - T_b^\circ = K_b \cdot m$$
     - **$K_b$:** *ebullioscopic constant* (molal boiling point elevation constant). Depends **ONLY on the solvent**! For water: **$K_b = 0.52\text{ K kg mol}^{-1}$** ($T_b^\circ = 100^\circ\text{C} = 373.15\text{ K}$).
     - **Thermodynamic formula for $K_b$:**
       $$K_b = \frac{M_A R (T_b^\circ)^2}{1000\,\Delta_{\text{vap}} H} \quad \text{(with } M_A \text{ in g mol}^{-1}\text{, or } \frac{M_A R (T_b^\circ)^2}{\Delta_{\text{vap}} H} \text{ with } M_A \text{ in kg mol}^{-1}\text{)}$$
       Equivalently, since $\Delta_{\text{vap}} S = \Delta_{\text{vap}} H / T_b^\circ$, $K_b \propto \dfrac{M_A (T_b^\circ)^2}{\Delta_{\text{vap}} H}$!

4. **Property 3 — Depression of Freezing Point ($\Delta T_f$):**
   - Freezing point = temperature where vapour pressure of **liquid solvent equals vapour pressure of solid solvent**.
   - Lowering the liquid's VP curve pushes its intersection with the solid curve to the **left** $\implies$ **$T_f < T_f^\circ$**!
   - **Formula:**
     $$\Delta T_f = T_f^\circ - T_f = K_f \cdot m$$
     *(Notice subtraction order! Always **positive**: **pure $-$ solution** for $\Delta T_f$, **solution $-$ pure** for $\Delta T_b$!)*
     - **$K_f$:** *cryoscopic constant* (molal freezing point depression constant). Depends **ONLY on the solvent**!
     - Memorize key $K_f$ values: **Water = $1.86\text{ K kg mol}^{-1}$** ($T_f^\circ = 0^\circ\text{C} = 273.15\text{ K}$); **Benzene = $5.12\text{ K kg mol}^{-1}$** ($T_f^\circ = 5.5^\circ\text{C}$)! Notice $K_f(\text{benzene}) > K_f(\text{water})$!
     - **Thermodynamic formula for $K_f$:**
       $$K_f = \frac{M_A R (T_f^\circ)^2}{\Delta_{\text{fus}} H} = \frac{M_A R T_f^\circ}{\Delta_{\text{fus}} S} \qquad (\text{with } M_A \text{ in kg mol}^{-1})$$
     - **Note on units of $\Delta T$:** A *difference* of $1^\circ\text{C}$ equals a *difference* of **$1\text{ K}$**! Never add $273$ to $\Delta T_b$ or $\Delta T_f$!

5. **Property 4 — Osmotic Pressure ($\pi$), Isotonic Solutions & Reverse Osmosis:**
   - **Osmosis:** Spontaneous net movement of **solvent molecules** through a **semipermeable membrane (SPM)**—such as **cellophane, parchment paper, pig's bladder, or copper ferrocyanide**—from **lower solute concentration (dilute / pure solvent)** to **higher solute concentration (concentrated solution)**.
   - **Osmotic Pressure ($\pi$):** The minimum external hydrostatic pressure applied to the **solution (more concentrated) side** required to **just stop** osmosis!
   - **van't Hoff Equation (looks just like $PV = nRT$!):**
     $$\pi = C R T = \frac{n_B}{V} R T = \frac{w_B R T}{M_B V}$$
     - Use matching **$R$** and **$\pi$** units:
       - If $\pi$ is in **`atm`**, use **$R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$** (or $0.082$ / $0.08$ if specified).
       - If $\pi$ is in **`bar`**, use **$R = 0.083\text{ L bar K}^{-1}\text{ mol}^{-1}$**.
       - If $\pi$ is in **`Pa` ($\text{N m}^{-2}$)**, use **$R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$** and $V$ in **$\text{m}^3$**!
     - **Temperature $T$** MUST always be in **Kelvin ($t^\circ\text{C} + 273$)**!
   - **Three Tonicity Terms (Cell Biology Favorites!):**
     - **Isotonic ($\pi_1 = \pi_2$):** Same effective particle concentration ($C_1 = C_2$ at same $T$). No net water flow—red blood cells keep their normal shape in $0.9\%\text{ (w/v) NaCl}$ (normal saline!).
     - **Hypertonic ($\pi_{\text{outside}} > \pi_{\text{cell}}$):** Outside is more concentrated $\implies$ water leaves the cell $\implies$ cell **shrinks (plasmolysis)**.
     - **Hypotonic ($\pi_{\text{outside}} < \pi_{\text{cell}}$):** Outside is more dilute $\implies$ water rushes into the cell $\implies$ cell **swells (and may burst!)**.
   - **Reverse Osmosis (RO — Water Purifiers & Desalination!):**
     - Apply an external pressure **$P > \pi$** on the **concentrated (salty/sugar) side** across a **semipermeable membrane** (cellophane, parchment paper, or cellulose acetate—NOT an ordinary porous sheet!). Solvent (pure water) is forced **backwards** from the concentrated side to the dilute side!
   - **Why $\pi$ Is KING for Molar Mass of Proteins & Polymers:**
     - Macromolecules (proteins, polymers, enzymes) have huge molar masses ($10^4\text{–}10^6\text{ g mol}^{-1}$), so their molarity is tiny ($\sim 10^{-4}\text{ M}$).
     - $\Delta T_b$ and $\Delta T_f$ become unmeasurably tiny ($\sim 0.0001\text{ K}$), whereas **$\pi$ is comfortably measurable** (several $\text{mbar}$ or $\text{mm}$ of column height!) right at **room temperature**—preventing heat damage (denaturation) to delicate biomolecules! Plus $\pi$ uses molarity (no tricky boiling/freezing equilibrium needed).

#### Formulas, Reactions, Symbols & Conditions
- **RLVP (non-volatile, non-electrolyte):**
  - Exact: $\dfrac{P_A^\circ - P_s}{P_A^\circ} = x_B = \dfrac{n_B}{n_A + n_B}$ $\quad \Longleftrightarrow \quad$ $\dfrac{P_A^\circ - P_s}{P_s} = \dfrac{n_B}{n_A}$
  - Dilute ($n_B \ll n_A$): $\dfrac{P_A^\circ - P_s}{P_A^\circ} \approx \dfrac{n_B}{n_A} = \dfrac{m M_A}{1000}$
- **Boiling point elevation:** $\Delta T_b = T_b - T_b^\circ = K_b m = \dfrac{K_b \times w_B \times 1000}{M_B \times w_A\text{ (g)}}$
  - Water: $K_b = 0.52\text{ K kg mol}^{-1}$, $T_b^\circ = 373.15\text{ K}$.
- **Freezing point depression:** $\Delta T_f = T_f^\circ - T_f = K_f m = \dfrac{K_f \times w_B \times 1000}{M_B \times w_A\text{ (g)}}$
  - Water: $K_f = 1.86\text{ K kg mol}^{-1}$, $T_f^\circ = 273.15\text{ K}$. Benzene: $K_f = 5.12\text{ K kg mol}^{-1}$.
- **Ratio link between $K_b$ / $K_f$ of two solvents:** $\dfrac{K_b(X)}{K_b(Y)} = \dfrac{M_X}{M_Y} \cdot \left(\dfrac{T_{b,X}^\circ}{T_{b,Y}^\circ}\right)^2 \cdot \dfrac{\Delta_{\text{vap}} H_Y}{\Delta_{\text{vap}} H_X}$
- **Osmotic pressure:** $\pi = C R T = \dfrac{w_B R T}{M_B V\text{ (L)}}$
  - **Net osmotic pressure across SPM** separating concentrations $C_1 > C_2$: $\pi_{\text{net}} = (C_1 - C_2) R T$.
  - **Multiple non-reacting solutes:** Simply add all solute particle concentrations! $\Delta T_b = K_b (m_1 + m_2)$, $\pi = (C_1 + C_2) R T$.

#### Common Mistakes & Traps
- **Calling "vapour pressure" or "boiling point" itself a colligative property:** Wrong! *Vapour pressure* and *boiling point* depend on the solvent's identity. Only the **change** (**relative lowering** of VP, **elevation** in BP, **depression** in FP, and **osmotic pressure**) are colligative!
- **Adding $273$ to $\Delta T_b$ or $\Delta T_f$:** Never! $T_b - T_b^\circ$ has the exact same value in $^\circ\text{C}$ and $\text{K}$. (Only convert single absolute temperatures like $27^\circ\text{C} \to 300\text{ K}$ inside $\pi = CRT$ or $K_b, K_f$ formulas!)
- **Picking the wrong sign for freezing point:** If $\Delta T_f = 2.5\text{ K}$ for water, the new freezing point is **$-2.5^\circ\text{C}$** ($270.65\text{ K}$), NOT $+2.5^\circ\text{C}$!
- **Mismatched units in $\pi = CRT$:** Never pair `mbar` with `0.083 L bar` without multiplying `mbar` by $10^{-3}$! Never leave $V$ in $\text{mL}$ when $R$ has `L`!
- **Confusing "porous partition" with "semipermeable membrane":** Ordinary porous paper lets *both* solute and solvent pass through—so reverse osmosis FAILS with a porous sheet! You need **cellophane, parchment paper, or cellulose acetate**.
- **Applying the dilute approximation $\Delta P / P_A^\circ \approx n_B / n_A$ when VP drops by $25\%$:** At large drops, always use the exact equation $\dfrac{\Delta P}{P_s} = \dfrac{n_B}{n_A}$ (for $25\%$ drop: $\dfrac{25}{75} = \dfrac{1}{3}$, NOT $\dfrac{25}{100} = \dfrac{1}{4}$!).

#### JEE Main Speed Shortcuts
- **Direct $\Delta T_b \leftrightarrow$ RLVP Link:** Notice both depend on molality! For dilute aqueous solutions:
  $$\text{RLVP} = \frac{P_A^\circ - P_s}{P_A^\circ} \approx \frac{\Delta T_b}{K_b} \times \frac{M_A}{1000}$$
  Saves an entire molar-mass step in 2-step JEE problems!
- **Quick Osmotic Pressure Benchmark:** Remember **$R \times 300\text{ K} = 24.6\text{ L atm mol}^{-1}$** (or **$24.9\text{ L bar mol}^{-1}$**)! So at $27^\circ\text{C}$ ($300\text{ K}$), $0.1\text{ M}$ non-electrolyte gives $\pi = 2.46\text{ atm}$ instantly!
- **$\pi$ Scales Directly with $T$ (K):** For the same solution heated from $T_1 \to T_2$, $\dfrac{\pi_2}{\pi_1} = \dfrac{T_2}{T_1}$ (in Kelvin!).
- **Ice Separated on Cooling:** Find how much liquid water $w_{\text{rem}}$ (in $\text{kg}$) can stay liquid at the new temperature: $w_{\text{rem}} = \dfrac{K_f \times n_{\text{solute}}}{\Delta T_f}$. Then **$\text{Ice separated} = w_{\text{initial water}} - w_{\text{rem}}$**!

#### Diagrams

<svg viewBox="0 0 680 300" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrC54" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrC54r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Colligative Properties: ΔP, ΔTf, ΔTb Curves &amp; Reverse Osmosis</text>

  <!-- LEFT PANEL: VP vs T plot -->
  <text x="195" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563EB">VP vs. Temperature (Pure Solvent vs. Solution)</text>
  <line x1="52" y1="245" x2="365" y2="245" stroke="currentColor" stroke-width="1.6"/>
  <line x1="52" y1="245" x2="52" y2="62" stroke="currentColor" stroke-width="1.6"/>
  <!-- 1 atm line -->
  <line x1="52" y1="98" x2="360" y2="98" stroke="#64748B" stroke-width="1.2" stroke-dasharray="5,4"/>
  <text x="58" y="92" font-size="9.5" font-weight="700" fill="#64748B">1 atm (Boiling)</text>
  <!-- Frozen solid curve -->
  <path d="M 75 232 Q 112 204 140 172" fill="none" stroke="#7C3AED" stroke-width="2.4"/>
  <text x="72" y="218" font-size="9" font-weight="700" fill="#7C3AED">Solid</text>
  <!-- Pure liquid solvent curve -->
  <path d="M 140 172 Q 230 148 292 98" fill="none" stroke="#0F9D58" stroke-width="2.3"/>
  <text x="225" y="128" font-size="9.5" font-weight="700" fill="#0F9D58">Pure Solvent</text>
  <!-- Solution curve (lowered) -->
  <path d="M 110 202 Q 230 180 330 98" fill="none" stroke="#DC2626" stroke-width="2.3"/>
  <text x="268" y="176" font-size="9.5" font-weight="700" fill="#DC2626">Solution</text>
  <!-- Drop lines for Tf, Tf0, Tb0, Tb -->
  <line x1="110" y1="202" x2="110" y2="245" stroke="#DC2626" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="140" y1="172" x2="140" y2="245" stroke="#0F9D58" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="292" y1="98" x2="292" y2="245" stroke="#0F9D58" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="330" y1="98" x2="330" y2="245" stroke="#DC2626" stroke-width="1" stroke-dasharray="3,3"/>
  <!-- Intersection dots -->
  <circle cx="110" cy="202" r="3.5" fill="#DC2626"/>
  <circle cx="140" cy="172" r="3.5" fill="#0F9D58"/>
  <circle cx="292" cy="98" r="3.5" fill="#0F9D58"/>
  <circle cx="330" cy="98" r="3.5" fill="#DC2626"/>
  <!-- Vertical ΔP indicator -->
  <line x1="215" y1="144" x2="215" y2="174" stroke="#B8860B" stroke-width="2"/>
  <text x="220" y="162" font-size="9" font-weight="700" fill="#B8860B">ΔP</text>
  <!-- Axis & ΔT labels -->
  <text x="108" y="259" text-anchor="middle" font-size="9.5" fill="#DC2626">Tf</text>
  <text x="142" y="259" text-anchor="middle" font-size="9.5" fill="#0F9D58">Tf°</text>
  <text x="125" y="274" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7C3AED">← ΔTf →</text>
  <text x="292" y="259" text-anchor="middle" font-size="9.5" fill="#0F9D58">Tb°</text>
  <text x="330" y="259" text-anchor="middle" font-size="9.5" fill="#DC2626">Tb</text>
  <text x="311" y="274" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">← ΔTb →</text>
  <text x="22" y="155" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" transform="rotate(-90 22 155)">Vapour Pressure</text>
  <text x="210" y="290" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">Temperature (K)</text>

  <!-- RIGHT PANEL: Osmosis & RO -->
  <text x="528" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">Osmosis vs. Reverse Osmosis</text>
  <!-- Chamber frame -->
  <rect x="405" y="100" width="246" height="125" rx="8" fill="none" stroke="currentColor" stroke-width="1.8"/>
  <!-- SPM divider -->
  <line x1="528" y1="100" x2="528" y2="225" stroke="#B8860B" stroke-width="3" stroke-dasharray="6,4"/>
  <text x="528" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B8860B">SPM (Cellophane)</text>
  <!-- Left: Pure solvent -->
  <text x="466" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#2563EB">Dilute / Pure</text>
  <text x="466" y="136" text-anchor="middle" font-size="9.2" fill="#64748B">Solvent (c2)</text>
  <circle cx="435" cy="175" r="4" fill="#2563EB"/>
  <circle cx="465" cy="195" r="4" fill="#2563EB"/>
  <circle cx="490" cy="165" r="4" fill="#2563EB"/>
  <circle cx="448" cy="208" r="4" fill="#2563EB"/>
  <!-- Right: Concentrated solution -->
  <text x="589" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">Concentrated</text>
  <text x="589" y="136" text-anchor="middle" font-size="9.2" fill="#64748B">Solution (c1 &gt; c2)</text>
  <circle cx="555" cy="172" r="7" fill="none" stroke="#DC2626" stroke-width="2"/>
  <circle cx="595" cy="190" r="7" fill="none" stroke="#DC2626" stroke-width="2"/>
  <circle cx="622" cy="166" r="7" fill="none" stroke="#DC2626" stroke-width="2"/>
  <circle cx="574" cy="206" r="4" fill="#2563EB"/>
  <circle cx="614" cy="205" r="4" fill="#2563EB"/>
  <!-- Pressure piston arrow -->
  <line x1="590" y1="62" x2="590" y2="96" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arrC54r)"/>
  <text x="590" y="56" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">Apply P &gt; π</text>
  <!-- Flow arrows -->
  <line x1="498" y1="158" x2="555" y2="158" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrC54)"/>
  <text x="528" y="246" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563EB">Normal Osmosis: Dilute → Conc.</text>
  <line x1="555" y1="184" x2="498" y2="184" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrC54r)"/>
  <text x="528" y="264" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">RO (when P &gt; π): Conc. → Dilute</text>
  <text x="528" y="286" text-anchor="middle" font-size="9.2" fill="#64748B">Big rings = solute (blocked) | Dots = solvent (passes)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Molar Mass from RLVP)
Pure water has a vapour pressure of $200\text{ mmHg}$ at a given temperature. Dissolving $10\text{ g}$ of a non-volatile non-electrolyte solute in $90\text{ g}$ of water ($M_A = 18\text{ g mol}^{-1}$) drops the vapour pressure to $196\text{ mmHg}$. Find the molar mass of the solute using (a) the exact Raoult's law formula and (b) the dilute approximation.
**Solution:**
- Lowering of VP: $\Delta P = 200 - 196 = 4\text{ mmHg}$.
- Moles of water: $n_A = \dfrac{90}{18} = 5.0\text{ mol}$.
- (a) **Exact form:**
  $$\frac{P_A^\circ - P_s}{P_s} = \frac{n_B}{n_A} \implies \frac{4}{196} = \frac{n_B}{5.0} \implies n_B = \frac{20}{196} = 0.1020\text{ mol}$$
  $$M_B = \frac{w_B}{n_B} = \frac{10}{0.1020} = 98.0\text{ g mol}^{-1}$$
- (b) **Dilute approximation:**
  $$\frac{4}{200} = 0.02 \approx \frac{n_B}{5.0} \implies n_B \approx 0.100\text{ mol} \implies M_B \approx \frac{10}{0.100} = 100\text{ g mol}^{-1}$$
- Notice how close $98.0$ and $100$ are for a $2\%$ drop—and why exact form matters for larger drops!

#### Example 2 (Absolute Beginner Foundation — Boiling Point Elevation)
$18\text{ g}$ of glucose ($M_B = 180\text{ g mol}^{-1}$) is dissolved in $500\text{ g}$ of water. Calculate the boiling point of the solution. ($K_b$ of water $= 0.52\text{ K kg mol}^{-1}$, $T_b^\circ = 373.15\text{ K}$.)
**Solution:**
- Moles of glucose: $n_B = \dfrac{18}{180} = 0.10\text{ mol}$.
- Mass of water in $\text{kg}$: $w_A = \dfrac{500}{1000} = 0.50\text{ kg}$.
- Molality: $m = \dfrac{0.10}{0.50} = 0.20\text{ mol kg}^{-1}$.
- Elevation: $\Delta T_b = K_b m = 0.52 \times 0.20 = 0.104\text{ K}$.
- New boiling point (add to pure boiling point!):
  $$T_b = 373.15 + 0.104 = 373.254\text{ K} \quad (100.104^\circ\text{C})$$

#### Example 3 (Application — Freezing Point Depression with Antifreeze)
$62\text{ g}$ of ethylene glycol ($\text{C}_2\text{H}_6\text{O}_2$, $M_B = 62\text{ g mol}^{-1}$) is mixed with $500\text{ g}$ of water in a car radiator. At what temperature will this solution begin to freeze? ($K_f$ of water $= 1.86\text{ K kg mol}^{-1}$.)
**Solution:**
- Moles of ethylene glycol: $n_B = \dfrac{62}{62} = 1.0\text{ mol}$.
- Molality: $m = \dfrac{1.0}{0.500} = 2.0\text{ m}$.
- Depression: $\Delta T_f = K_f m = 1.86 \times 2.0 = 3.72\text{ K}\ (3.72^\circ\text{C})$.
- New freezing point (**subtract** from $0^\circ\text{C}$!):
  $$T_f = 0 - 3.72 = -3.72^\circ\text{C} \quad (269.43\text{ K})$$

#### Example 4 (Application — Protein Molar Mass from Osmotic Pressure)
$2.0\text{ g}$ of a newly isolated protein is dissolved in water to make $200\text{ mL}$ of solution. At $300\text{ K}$, its osmotic pressure is measured as $0.0249\text{ bar}$. Find the molar mass of the protein ($R = 0.083\text{ L bar K}^{-1}\text{ mol}^{-1}$).
**Solution:**
- Convert volume to litres: $V = 200\text{ mL} = 0.200\text{ L}$.
- Rearrange $\pi = \dfrac{w_B R T}{M_B V}$ for $M_B$:
  $$M_B = \frac{w_B R T}{\pi V} = \frac{2.0 \times 0.083 \times 300}{0.0249 \times 0.200} = \frac{49.8}{0.00498} = 10{,}000\text{ g mol}^{-1}$$
- Notice: if you had tried freezing point depression instead, $m \approx 0.001\text{ m}$ would give $\Delta T_f = 0.00186\text{ K}$—almost impossible to measure accurately!

#### Example 5 (JEE Main Level — Amount of Ice Separated on Cooling)
An aqueous solution contains $1.0\text{ mol}$ of glucose dissolved in $1000\text{ g}$ of water. If it is cooled to $-3.72^\circ\text{C}$, how many grams of pure ice will freeze and separate out? ($K_f$ of water $= 1.86\text{ K kg mol}^{-1}$.)
**Solution:**
- Pure ice separates out, while **all $1.0\text{ mol}$ of glucose stays dissolved** in the remaining liquid water!
- Let $w_{\text{rem}}$ (in $\text{kg}$) be the mass of **liquid water left** at $-3.72^\circ\text{C}$ ($\Delta T_f = 3.72\text{ K}$).
  $$\Delta T_f = K_f \cdot \frac{n_{\text{solute}}}{w_{\text{rem}}} \implies 3.72 = 1.86 \times \frac{1.0}{w_{\text{rem}}}$$
  $$w_{\text{rem}} = \frac{1.86}{3.72} = 0.50\text{ kg} = 500\text{ g}$$
- Amount of ice frozen out:
  $$\text{Mass of ice} = 1000\text{ g} - 500\text{ g} = 500\text{ g}$$

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which of the following is **NOT** a colligative property?
   a) Relative lowering of vapour pressure
   b) Elevation of boiling point
   c) Vapour pressure of a pure solvent
   d) Osmotic pressure

2. **[Conceptual]** Which colligative property is **best suited** for determining the molar mass of large biomolecules like proteins and synthetic polymers?
   a) Relative lowering of vapour pressure
   b) Elevation of boiling point
   c) Depression of freezing point
   d) Osmotic pressure

3. **[Conceptual]** Dry raisins placed in plain tap water swell up overnight because:
   a) Plain water is hypotonic relative to raisin cell sap, so water enters by osmosis
   b) Plain water is hypertonic, pushing sugar out
   c) Salt enters the raisin from tap water
   d) Boiling point elevation expands the skin

4. **[Conceptual]** During normal **osmosis** through a semipermeable membrane, the net spontaneous flow of solvent molecules occurs from:
   a) Concentrated solution to dilute solution
   b) Dilute solution to concentrated solution
   c) High osmotic pressure side to low osmotic pressure side
   d) Low vapour pressure side to high vapour pressure side

5. **[Conceptual]** **Reverse osmosis** (used in home RO water purifiers) happens when:
   a) External pressure on the pure-water side exceeds $\pi$
   b) External pressure on the salt-water side equals $0$
   c) External pressure on the salt-water (concentrated) side exceeds $\pi$
   d) Temperature drops below $0^\circ\text{C}$

6. **[Conceptual]** The value of the molal boiling point elevation constant ($K_b$) depends ONLY on:
   a) Nature of the solute
   b) Nature of the solvent
   c) Concentration of the solution
   d) Mass of the solute added

7. **[Conceptual]** Two solutions having the **exact same osmotic pressure** at the same temperature are called:
   a) Isotonic solutions
   b) Hypertonic solutions
   c) Hypotonic solutions
   d) Azeotropic mixtures

8. **[Conceptual]** A $0.1\text{ m}$ aqueous glucose solution freezes at $-0.186^\circ\text{C}$ ($K_f = 1.86\text{ K kg mol}^{-1}$). At what temperature will a $0.2\text{ m}$ aqueous sucrose (also non-electrolyte) solution freeze?
   a) $-0.186^\circ\text{C}$
   b) $-0.372^\circ\text{C}$
   c) $+0.372^\circ\text{C}$
   d) $-0.093^\circ\text{C}$

9. **[Conceptual]** Comparing standard cryoscopic constants, **$K_f$ of benzene** ($5.12\text{ K kg mol}^{-1}$) versus **$K_f$ of water** ($1.86\text{ K kg mol}^{-1}$) tells you that for equal molality of a non-electrolyte solute:
   a) Benzene shows a larger freezing point depression than water
   b) Water shows a larger freezing point depression than benzene
   c) Both show the exact same $\Delta T_f$
   d) Benzene's freezing point rises

10. **[Conceptual]** What is the osmotic pressure of a $0.01\text{ M}$ aqueous urea solution at $300\text{ K}$? ($R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$)
    a) $0.0246\text{ atm}$
    b) $0.123\text{ atm}$
    c) $0.246\text{ atm}$
    d) $2.46\text{ atm}$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** A substance `X` ($1.5\text{ g}$) dissolved in $150\text{ g}$ of a solvent `Y` (molar mass $= 300\text{ g mol}^{-1}$) led to a boiling point elevation of $0.5\text{ K}$. Assume the solution is dilute with no association or dissociation of `X`. Given $K_b$ of solvent `Y` $= 5.0\text{ K kg mol}^{-1}$, the relative lowering in vapour pressure of solvent `Y` (nearest integer multiple of $10^{-2}$) is:
    a) $2 \times 10^{-2}$
    b) $3 \times 10^{-2}$
    c) $5 \times 10^{-2}$
    d) $8 \times 10^{-2}$

12. **[JEE Main 2026 Jan — 24 Jan Shift 1]** A solution is prepared by dissolving $0.3\text{ g}$ of a non-volatile non-electrolyte solute `A` (molar mass $60\text{ g mol}^{-1}$) and $0.9\text{ g}$ of a non-volatile non-electrolyte solute `B` (molar mass $180\text{ g mol}^{-1}$) in $100\text{ mL H}_2\text{O}$ at $27^\circ\text{C}$. The osmotic pressure of the solution is ($R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$):
    a) $0.82\text{ atm}$
    b) $2.46\text{ atm}$
    c) $1.23\text{ atm}$
    d) $1.47\text{ atm}$

13. **[JEE Main 2025 Apr]** $2\text{ moles}$ each of ethylene glycol and glucose are dissolved in $500\text{ g}$ of water. The boiling point of the resulting solution is ($K_b$ of water $= 0.52\text{ K kg mol}^{-1}$, $T_b^\circ = 373.15\text{ K}$):
    a) $379.2\text{ K}$
    b) $377.3\text{ K}$
    c) $375.3\text{ K}$
    d) $277.3\text{ K}$

14. **[JEE Main 2025 Apr]** `XY` is a membrane/partition between chambers 1 and 2 containing sugar solutions of concentrations $c_1$ and $c_2$ ($c_1 > c_2\text{ mol L}^{-1}$). Here $p_1$ and $p_2$ are external pressures applied on chambers 1 and 2. Identify the valid conditions for **reverse osmosis** to take place:
    (A) Membrane: Cellophane, $p_1 > \pi$
    (B) Membrane: Porous, $p_2 > \pi$
    (C) Membrane: Parchment paper, $p_1 > \pi$
    (D) Membrane: Cellophane, $p_2 > \pi$
    a) B and D only
    b) A and D only
    c) A and C only
    d) C only

15. **[JEE Main 2025 Jan]** When a non-volatile solute is added to a solvent, the vapour pressure of the solvent decreases by $10\text{ mmHg}$. The mole fraction of the solute in this solution is $0.2$. What would be the mole fraction of the **solvent** if the decrease in vapour pressure is $20\text{ mmHg}$?
    a) $0.8$
    b) $0.4$
    c) $0.2$
    d) $0.6$

### Answer Key
1. c
2. d
3. a
4. b
5. c
6. b
7. a
8. b
9. a
10. c
11. b
12. b
13. b
14. c
15. d

### Step-by-Step Solutions
1. **c:** Vapour pressure of a pure solvent depends on the chemical identity of the solvent molecules. Only *relative lowering* of VP, $\Delta T_b$, $\Delta T_f$, and $\pi$ are colligative.
2. **d:** Osmotic pressure yields comfortably measurable values even for dilute macromolecular solutions and operates at room temperature, preventing denaturation.
3. **a:** Outside tap water has lower solute concentration (hypotonic) than the sugary inside of the raisin, so water flows inward across the raisin skin by osmosis.
4. **b:** Solvent always moves spontaneously from higher solvent concentration (dilute solution, higher VP) toward lower solvent concentration (concentrated solution, lower VP).
5. **c:** Pressing harder than $\pi$ on the *concentrated* (salt-water) side reverses the natural osmotic direction, squeezing pure solvent out.
6. **b:** $K_b = \dfrac{M_A R (T_b^\circ)^2}{\Delta_{\text{vap}} H}$ depends solely on solvent properties, never on solute identity or amount.
7. **a:** Equal osmotic pressures ($\pi_1 = \pi_2$) at the same temperature define isotonic solutions—zero net solvent transfer occurs across an SPM.
8. **b:** Sucrose is also a non-electrolyte. Doubling molality from $0.1\text{ m}$ to $0.2\text{ m}$ doubles $\Delta T_f$ to $1.86 \times 0.2 = 0.372^\circ\text{C}$, so $T_f = -0.372^\circ\text{C}$.
9. **a:** Since $\Delta T_f = K_f m$, a larger $K_f$ ($5.12 > 1.86$) produces a much larger freezing point drop per unit molality.
10. **c:** $\pi = C R T = 0.01 \times 0.082 \times 300 = 0.246\text{ atm}$.
11. **b:** From $\Delta T_b = K_b m$: $0.5 = 5.0 \times m \implies m = 0.1\text{ mol kg}^{-1}$. Moles of `X` in $0.15\text{ kg}$ solvent: $n_X = 0.1 \times 0.15 = 0.015\text{ mol}$. Moles of solvent `Y`: $n_Y = \dfrac{150}{300} = 0.5\text{ mol}$. Exact RLVP $= x_X = \dfrac{0.015}{0.015 + 0.5} = \dfrac{0.015}{0.515} = 0.0291 \approx 3 \times 10^{-2}$.
12. **b:** $n_A = \dfrac{0.3}{60} = 0.005\text{ mol}$; $n_B = \dfrac{0.9}{180} = 0.005\text{ mol}$. Total $n = 0.010\text{ mol}$ in $V = 0.100\text{ L}$ at $T = 27 + 273 = 300\text{ K}$. $\pi = \dfrac{0.010 \times 0.082 \times 300}{0.100} = 2.46\text{ atm}$.
13. **b:** Both ethylene glycol and glucose are non-electrolytes. Total solute moles $= 2 + 2 = 4\text{ mol}$ in $0.5\text{ kg}$ water $\implies m_{\text{total}} = \dfrac{4}{0.5} = 8\text{ m}$. $\Delta T_b = 8 \times 0.52 = 4.16\text{ K}$. $T_b = 373.15 + 4.16 = 377.31 \approx 377.3\text{ K}$.
14. **c:** Reverse osmosis requires (1) a genuine **semipermeable membrane** (cellophane or parchment paper—NOT an ordinary porous partition!) and (2) external pressure **$p_1 > \pi$** applied to the **more concentrated chamber 1** ($c_1 > c_2$). Thus (A) and (C) only are correct.
15. **d:** By Raoult's law, $\Delta P = P_A^\circ x_{\text{solute}} \propto x_{\text{solute}}$. Since $\Delta P$ doubles from $10$ to $20\text{ mmHg}$, $x_{\text{solute}}$ doubles from $0.2$ to $0.4$. Therefore $x_{\text{solvent}} = 1 - 0.4 = 0.6$.

---

## Topic 5.5: Abnormal Molar Mass, van't Hoff Factor ($i$), Dissociation ($\alpha$) & Association

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Suppose you drop **100 sealed pairs of headphones** into a water bucket. If the boxes stay sealed (like **glucose** or **urea**), you still count **100 separate items**.
- Now imagine each box pops open and dumps out **2 separate earbuds** (like **$\text{NaCl} \to \text{Na}^+ + \text{Cl}^-$**). Suddenly you have **200 particles** floating around—even though you only bought 100 boxes! Because colligative properties care *only* about particle **count**, every colligative effect ($\text{RLVP}, \Delta T_b, \Delta T_f, \pi$) **doubles**! And when a chemist tries to calculate molar mass from that doubled effect, the answer comes out **half** of the true formula mass ($58.5 / 2 = 29.25\text{ g mol}^{-1}$)—an **abnormal molar mass**!
- Now imagine the opposite: you drop **100 single shoes** into a non-polar oil (like **acetic acid or benzoic acid in benzene**), and they **pair up** (dimerize) using hydrogen bonds into **50 pairs**! Now only **50 particles** float around—every colligative effect drops to **half**, and the measured molar mass looks **double** ($60 \times 2 = 120\text{ g mol}^{-1}$)!

In 1880, Jacobus van't Hoff invented one magic multiplier—the **van't Hoff factor ($i$)**—that tracks how many particles you *actually* end up with for every 1 molecule you dissolved!

#### Step-by-Step Concept Mechanism
1. **Definition of the van't Hoff Factor ($i$):**
   $$i = \frac{\text{Observed (actual) colligative property}}{\text{Normal (calculated) colligative property}} = \frac{\text{Total moles of particles AFTER dissociation/association}}{\text{Moles of solute initially dissolved}}$$
   Because colligative properties are **inversely proportional** to molar mass ($\Delta T \propto 1/M$):
   $$i = \frac{M_{\text{normal (theoretical)}}}{M_{\text{observed (abnormal)}}}$$
   *(Notice the **flip**! Normal on top, observed on bottom!)*

2. **Three Possible Regimes of $i$:**
   - **Non-electrolyte** (no break-up, no pairing — e.g., glucose, urea, sucrose, ethylene glycol):
     - **$i = 1$** and **$M_{\text{obs}} = M_{\text{normal}}$**.
   - **Dissociation (electrolytes splitting into ions — e.g., $\text{NaCl}$, $\text{CaCl}_2$, $\text{Al}_2(\text{SO}_4)_3$, weak acids like $\text{CH}_3\text{COOH}$ in water):**
     - Particles **increase** $\implies$ **$i > 1$** $\implies$ colligative effects are **larger** $\implies$ **$M_{\text{obs}} < M_{\text{normal}}$**.
   - **Association (molecules sticking together — e.g., $\text{CH}_3\text{COOH}$ or $\text{C}_6\text{H}_5\text{COOH}$ dimerizing in benzene):**
     - Particles **decrease** $\implies$ **$i < 1$** $\implies$ colligative effects are **smaller** $\implies$ **$M_{\text{obs}} > M_{\text{normal}}$**.

3. **All Four Modified Colligative Property Formulas:**
   Simply slip **$i$** right in front of the solute count in every formula from Topic 5.4:
   - **RLVP:** $\dfrac{P_A^\circ - P_s}{P_A^\circ} = i \cdot x_B$ *(exact general form: $\dfrac{P_A^\circ - P_s}{P_s} = \dfrac{i n_B}{n_A}$; dilute approx: $\dfrac{P_A^\circ - P_s}{P_A^\circ} \approx \dfrac{i n_B}{n_A}$)*
   - **Boiling point elevation:** $\Delta T_b = i \cdot K_b \cdot m$
   - **Freezing point depression:** $\Delta T_f = i \cdot K_f \cdot m$
   - **Osmotic pressure:** $\pi = i \cdot C \cdot R \cdot T$

4. **Derivation of $i$ for Dissociation ($\alpha$ = degree of dissociation):**
   Suppose $1\text{ mol}$ of electrolyte $A_x B_y$ splits into **$n = x + y$ ions**, and a fraction **$\alpha$** ($0 \le \alpha \le 1$, e.g. $30\% \implies \alpha = 0.30$) actually splits:
   $$A_x B_y \rightleftharpoons x A^{y+} + y B^{x-}$$
   - Initially: $1\text{ mol}$ solute, $0$ ions.
   - At equilibrium: $(1 - \alpha)\text{ mol}$ undissociated + $n\alpha\text{ mol}$ ions.
   - Total moles $= (1 - \alpha) + n\alpha = 1 + (n - 1)\alpha$.
   - Therefore:
     $$i = 1 + (n - 1)\alpha \qquad \Longleftrightarrow \qquad \alpha = \frac{i - 1}{n - 1}$$
   - **Complete ($100\%$) dissociation benchmarks ($\alpha = 1 \implies i = n$):**
     - $\text{NaCl}, \text{KCl}, \text{KI}$: **$n = 2$** *(note: $\text{KHSO}_4$ produces $\text{K}^+ + \text{HSO}_4^-$ first and further yields $\text{H}^+ + \text{SO}_4^{2-}$ in very dilute water, approaching $n = 3$!)*
     - $\text{CaCl}_2, \text{MgCl}_2, \text{K}_2\text{SO}_4, \text{Na}_2\text{SO}_4, \text{Na}_2\text{SO}_3, \text{AB}_2, \text{A}_2\text{B}$: **$n = 3$**
     - $\text{AlCl}_3, \text{FeCl}_3, \text{MX}_3, \text{K}_3[\text{Fe(CN)}_6]$: **$n = 4$** *(watch coordination complexes: $[\text{Fe(CN)}_6]^{3-}$ stays together as **1** ion!)*
     - $\text{Al}_2(\text{SO}_4)_3, \text{A}_2\text{B}_3, \text{Ba}_3(\text{PO}_4)_2, \text{K}_4[\text{Fe(CN)}_6]$: **$n = 5$** *(4 $\text{K}^+$ + 1 $[\text{Fe(CN)}_6]^{4-} = 5$ ions, NOT 11!)*

5. **Derivation of $i$ for Association ($\alpha$ = degree of association):**
   Suppose $n$ identical solute molecules glue together into 1 bigger cluster ($nA \rightleftharpoons A_n$), and a fraction **$\alpha$** associates ($n = 2$ for dimerization, $n = 3$ for trimerization):
   - Initially: $1\text{ mol}$ of $A$.
   - At equilibrium: $(1 - \alpha)\text{ mol}$ unassociated + $\dfrac{\alpha}{n}\text{ mol}$ of cluster $A_n$.
   - Total moles $= 1 - \alpha + \dfrac{\alpha}{n} = 1 - \alpha\left(1 - \dfrac{1}{n}\right) = 1 - \dfrac{(n-1)\alpha}{n}$.
   - Therefore:
     $$i = 1 - \alpha\left(1 - \frac{1}{n}\right) \qquad \Longleftrightarrow \qquad \alpha = \frac{1 - i}{1 - \frac{1}{n}} = \frac{n(1 - i)}{n - 1}$$
   - **Quick dimerization rule ($n = 2$):**
     $$i = 1 - \frac{\alpha}{2} \qquad \text{(at } 100\%\text{ dimerization, } i = 0.5\text{)}$$
   - **Why carboxylic acids dimerize in benzene (NOT in water!):** Non-polar benzene cannot form H-bonds with $\text{CH}_3\text{COOH}$ or $\text{C}_6\text{H}_5\text{COOH}$, so two acid molecules link head-to-tail into a cyclic **dimer** ($i \approx 0.5$, $M_{\text{obs}} \approx 2M_{\text{normal}}$). In polar water, they ionize slightly instead ($i = 1 + \alpha > 1$)!

6. **Effect of Dilution on $i$ for Electrolytes (JEE Main 2024 Favorite!):**
   - At finite concentration (like $0.1\text{ M NaCl}$), opposite ions pull slightly close together (Debye–Hückel interionic attractions), making effective $i$ slightly **below** $2$ (e.g., $\sim 1.87$).
   - As you dilute the solution ($0.1\text{ M} \to 0.01\text{ M} \to 0.001\text{ M}$), ions move far apart, attractions fade, and **$i$ steadily climbs toward its theoretical maximum $n$**! So **$i(0.1\text{ M}) < i(0.01\text{ M}) < i(0.001\text{ M}) \to 2$**!

7. **Linking $i$ with Weak Acid Dissociation Constant ($K_a$):**
   For a weak monobasic acid $\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$ at concentration $C$:
   - $i = 1 + \alpha \implies \alpha = i - 1$.
   - Exact: $K_a = \dfrac{C\alpha^2}{1 - \alpha}$.
   - When $\alpha \ll 1$ ($< 5\%$, i.e., $K_a / C$ tiny): $\alpha \approx \sqrt{\dfrac{K_a}{C}}$, so $i \approx 1 + \sqrt{\dfrac{K_a}{C}}$!

8. **Simultaneous Association & Dissociation (Multi-Pathway Shortcut):**
   If fraction $f_1$ dimerizes ($i_1 = 1/2$) and fraction $f_2$ dissociates into $2$ ions ($i_2 = 2$), with remaining fraction $f_3 = 1 - f_1 - f_2$ unchanged ($i_3 = 1$):
   $$i_{\text{total}} = f_1 i_1 + f_2 i_2 + f_3 i_3$$
   *(Example: $50\%$ dimerizes + $50\%$ dissociates $\implies i = 0.5(0.5) + 0.5(2) = 0.25 + 1.00 = 1.25$!)*

#### Formulas, Reactions, Symbols & Conditions
- **van't Hoff factor:**
  $$i = \frac{\text{Observed colligative property}}{\text{Theoretical colligative property}} = \frac{M_{\text{normal}}}{M_{\text{observed}}} = \frac{n_{\text{final}}}{n_{\text{initial}}}$$
- **Modified colligative equations:**
  - $\dfrac{P_A^\circ - P_s}{P_A^\circ} = i x_B$ *(dilute: $\approx \dfrac{i n_B}{n_A}$)*
  - $\Delta T_b = i K_b m$
  - $\Delta T_f = i K_f m$
  - $\pi = i C R T$
- **Dissociation ($n$ ions per unit):** $i = 1 + (n - 1)\alpha$, $\quad \alpha = \dfrac{i - 1}{n - 1}$
- **Association ($n$ molecules into $1$ cluster):** $i = 1 - \alpha\left(1 - \dfrac{1}{n}\right)$, $\quad \alpha = \dfrac{n(1 - i)}{n - 1}$
  - Dimer ($n=2$): $i = 1 - \dfrac{\alpha}{2}$. Trimer ($n=3$): $i = 1 - \dfrac{2\alpha}{3}$.
- **Weak monobasic acid $K_a$ link:** $K_a = \dfrac{C\alpha^2}{1 - \alpha}$ where $\alpha = i - 1$.
- **Isotonic condition for electrolytes:** $i_1 C_1 = i_2 C_2$ (at same temperature $T$).

#### Common Mistakes & Traps
- **Inverting $M_{\text{normal}}$ and $M_{\text{observed}}$:** Remember: $\text{NaCl}$ breaks into 2 pieces, so $i = 2 > 1$, and $M_{\text{obs}} = 29.25 < M_{\text{normal}} = 58.5$. Always check **$i = M_{\text{normal}} / M_{\text{obs}}$**!
- **Counting atoms inside coordination complexes as free ions:** $\text{K}_4[\text{Fe(CN)}_6]$ gives **$4\text{ K}^+ + 1\ [\text{Fe(CN)}_6]^{4-} = 5$ ions** ($i_{\max} = 5$), NOT $4 + 1 + 6 = 11$! The bracket stays intact!
- **Forgetting to multiply by $i$ in boiling/freezing point ORDER questions:** $0.1\text{ M Al}_2(\text{SO}_4)_3$ has effective particle molarity $5 \times 0.1 = 0.5\text{ M}$, far above $0.2\text{ M}$ glucose ($0.2\text{ M}$). Always compare **$i \times C$** (or **$i \times m$**)!
- **Mixing up "lowest freezing point" vs. "largest freezing point depression":** Good news—they mean the **exact same solution** (maximum $i \times m$)! Whereas "highest freezing point" and "highest vapour pressure" both pick the **minimum $i \times m$**!
- **Writing $i = 1 - \alpha$ instead of $i = 1 - \alpha/2$ for dimerization:** At $100\%$ dimerization ($\alpha = 1$), 2 molecules make 1 dimer, so $i = 0.5$ (NOT $0$!). Always use $i = 1 - \alpha/2$!
- **Checking whether $C\alpha^2/(1-\alpha)$ allows dropping $\alpha$:** If $\alpha$ comes out to $0.34$ (like chloroacetic acid in JEE 2021 Feb!), you **must keep $(1 - \alpha)$** in the denominator! Only drop $\alpha$ when $\alpha < 0.05$ ($5\%$).

#### JEE Main Speed Shortcuts
- **Rank Comparison Matrix (All at same $T$):**
  - **Highest $i \cdot C$** $\implies$ **Highest** RLVP, $\Delta T_b$, $\Delta T_f$, $\pi$, and **Boiling Point ($T_b$)**!
  - **Highest $i \cdot C$** $\implies$ **Lowest** **Vapour Pressure ($P_s$)** and **Freezing Point ($T_f$)**!
- **Instant "Percent Increase" in $\Delta T_f$ or $\Delta T_b$:** For a weak monobasic acid HA ($n=2$) with degree of dissociation $\alpha$: $\dfrac{\Delta T_{\text{obs}} - \Delta T_{\text{theo}}}{\Delta T_{\text{theo}}} = i - 1 = \alpha$. So $\alpha = 0.30$ means $\Delta T_f$ is **$30\%$ larger** immediately!
- **Instant `i` for Common Salts ($\alpha = 1$):** Remember `2-3-4-5`: $\text{NaCl}=2$, $\text{K}_2\text{SO}_4/\text{CaCl}_2=3$, $\text{AlCl}_3/\text{K}_3[\text{Fe(CN)}_6]=4$, $\text{Al}_2(\text{SO}_4)_3/\text{K}_4[\text{Fe(CN)}_6]=5$.

#### Diagrams

<svg viewBox="0 0 680 272" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrC55" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748B"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">van't Hoff Factor (i) — Particle Count &amp; Abnormal Molar Mass Map</text>

  <!-- Top hub -->
  <rect x="200" y="38" width="280" height="44" rx="9" fill="none" stroke="#B8860B" stroke-width="2"/>
  <text x="340" y="57" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">i = Observed Effect / Normal Effect</text>
  <text x="340" y="74" text-anchor="middle" font-size="10.5" fill="#B8860B">= M(normal) / M(observed)</text>

  <!-- Arrows down -->
  <line x1="255" y1="82" x2="115" y2="118" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrC55)"/>
  <line x1="340" y1="82" x2="340" y2="118" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrC55)"/>
  <line x1="425" y1="82" x2="565" y2="118" stroke="#64748B" stroke-width="1.6" marker-end="url(#arrC55)"/>

  <!-- Branch 1: Association -->
  <rect x="18" y="122" width="198" height="134" rx="10" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <text x="117" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">ASSOCIATION (i &lt; 1)</text>
  <text x="117" y="162" text-anchor="middle" font-size="10" fill="currentColor">nA ⇌ An  (particles combine)</text>
  <text x="117" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563EB">i = 1 − α(1 − 1/n)</text>
  <text x="117" y="198" text-anchor="middle" font-size="9.8" fill="currentColor">Dimer (n=2): i = 1 − α/2</text>
  <text x="117" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">M(obs) &gt; M(normal)</text>
  <text x="117" y="234" text-anchor="middle" font-size="9.2" fill="#64748B">CH3COOH / C6H5COOH</text>
  <text x="117" y="247" text-anchor="middle" font-size="9.2" fill="#64748B">in benzene (H-bond dimers)</text>

  <!-- Branch 2: Normal -->
  <rect x="241" y="122" width="198" height="134" rx="10" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="340" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">NO CHANGE (i = 1)</text>
  <text x="340" y="162" text-anchor="middle" font-size="10" fill="currentColor">Non-electrolyte solute</text>
  <text x="340" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F9D58">Particles in = Particles out</text>
  <text x="340" y="198" text-anchor="middle" font-size="9.8" fill="currentColor">Normal colligative laws</text>
  <text x="340" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">M(obs) = M(normal)</text>
  <text x="340" y="234" text-anchor="middle" font-size="9.2" fill="#64748B">Glucose, Urea, Sucrose,</text>
  <text x="340" y="247" text-anchor="middle" font-size="9.2" fill="#64748B">Ethylene glycol</text>

  <!-- Branch 3: Dissociation -->
  <rect x="464" y="122" width="198" height="134" rx="10" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="563" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#DC2626">DISSOCIATION (i &gt; 1)</text>
  <text x="563" y="162" text-anchor="middle" font-size="10" fill="currentColor">AB → n ions (splits apart)</text>
  <text x="563" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626">i = 1 + (n − 1)α</text>
  <text x="563" y="198" text-anchor="middle" font-size="9.8" fill="currentColor">α = 1 ⇒ i = n (2, 3, 4, 5)</text>
  <text x="563" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">M(obs) &lt; M(normal)</text>
  <text x="563" y="234" text-anchor="middle" font-size="9.2" fill="#64748B">NaCl (2), CaCl2 (3), AlCl3 (4),</text>
  <text x="563" y="247" text-anchor="middle" font-size="9.2" fill="#64748B">Al2(SO4)3 / K4[Fe(CN)6] (5)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Complete Dissociation & Observed Molar Mass)
A $0.10\text{ m}$ aqueous solution of $\text{K}_2\text{SO}_4$ ($M_{\text{normal}} = 174\text{ g mol}^{-1}$) dissociates completely in water. Find (a) $i$, (b) the boiling point of the solution ($K_b = 0.52\text{ K kg mol}^{-1}$), and (c) the abnormal (observed) molar mass.
**Solution:**
- (a) $\text{K}_2\text{SO}_4 \to 2\text{K}^+ + \text{SO}_4^{2-}$ produces $n = 2 + 1 = 3$ ions. At $100\%$ dissociation ($\alpha = 1$): **$i = 3$**.
- (b) $\Delta T_b = i K_b m = 3 \times 0.52 \times 0.10 = 0.156\text{ K}$. So $T_b = 100 + 0.156 = 100.156^\circ\text{C}$ ($373.31\text{ K}$).
- (c) $M_{\text{obs}} = \dfrac{M_{\text{normal}}}{i} = \dfrac{174}{3} = 58\text{ g mol}^{-1}$ (exactly one-third of the true molar mass!).

#### Example 2 (Absolute Beginner Foundation — Partial Dissociation of $\text{CaCl}_2$)
Calcium chloride ($\text{CaCl}_2$) is $80\%$ dissociated in a $0.50\text{ m}$ aqueous solution. Find its van't Hoff factor $i$ and freezing point ($K_f = 1.86\text{ K kg mol}^{-1}$).
**Solution:**
- $\text{CaCl}_2 \rightleftharpoons \text{Ca}^{2+} + 2\text{Cl}^- \implies n = 3$, $\alpha = 0.80$.
- $i = 1 + (n - 1)\alpha = 1 + (3 - 1)(0.80) = 1 + 1.60 = 2.60$.
- $\Delta T_f = i K_f m = 2.60 \times 1.86 \times 0.50 = 2.418\text{ K}\ (^\circ\text{C})$.
- Freezing point: $T_f = 0 - 2.418 = -2.418^\circ\text{C}$.

#### Example 3 (Application — Dimerization of Benzoic Acid in Benzene)
$1.22\text{ g}$ of benzoic acid ($\text{C}_6\text{H}_5\text{COOH}$, $M_{\text{normal}} = 122\text{ g mol}^{-1}$) dissolved in $100\text{ g}$ of benzene ($K_f = 5.12\text{ K kg mol}^{-1}$) lowers the freezing point by $0.3072\text{ K}$. Find the percentage dimerization and observed molar mass.
**Solution:**
- Moles (assuming monomer): $n_B = \dfrac{1.22}{122} = 0.010\text{ mol}$.
- Molality: $m = \dfrac{0.010}{0.100} = 0.10\text{ m}$.
- Find $i$: $\Delta T_f = i K_f m \implies 0.3072 = i \times 5.12 \times 0.10 \implies i = \dfrac{0.3072}{0.512} = 0.60$.
- For dimerization ($n = 2$): $i = 1 - \dfrac{\alpha}{2} \implies 0.60 = 1 - \dfrac{\alpha}{2} \implies \dfrac{\alpha}{2} = 0.40 \implies \alpha = 0.80$ (**$80\%$ dimerization**!).
- Observed molar mass: $M_{\text{obs}} = \dfrac{122}{0.60} = 203.3\text{ g mol}^{-1}$ (nearly double $122$!).

#### Example 4 (Application — Linking $K_a$ of a Weak Acid with $\Delta T_f$ and $\pi$)
A weak monobasic acid $\text{HA}$ has $K_a = 9.0 \times 10^{-6}$. For a $0.01\text{ M}$ ($\approx 0.01\text{ m}$) aqueous solution at $300\text{ K}$, calculate (a) $\alpha$ and $i$, (b) $\Delta T_f$ ($K_f = 1.86\text{ K kg mol}^{-1}$), and (c) $\pi$ ($R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$).
**Solution:**
- (a) Since $K_a$ is tiny, use $\alpha \approx \sqrt{\dfrac{K_a}{C}} = \sqrt{\dfrac{9.0 \times 10^{-6}}{0.01}} = \sqrt{9.0 \times 10^{-4}} = 0.030$ ($3\%$, safely under $5\%$!).
  - $i = 1 + \alpha = 1 + 0.030 = 1.030$.
- (b) $\Delta T_f = 1.030 \times 1.86 \times 0.01 = 0.0192\text{ K}$.
- (c) $\pi = i C R T = 1.030 \times 0.01 \times 0.082 \times 300 = 0.253\text{ atm}$.

#### Example 5 (JEE Main Level — Simultaneous Dimerization & Dissociation)
In a special solvent, $30\%$ of acid $\text{HA}$ dimerizes ($2\text{HA} \to \text{H}_2\text{A}_2$), $20\%$ dissociates ($\text{HA} \to \text{H}^+ + \text{A}^-$), and the remaining $50\%$ stays as intact monomer molecules. Find the net van't Hoff factor $i$.
**Solution:**
- Take $1.00\text{ mol}$ of $\text{HA}$ initially:
  - Dimerizing part ($0.30\text{ mol}$): produces $\dfrac{0.30}{2} = 0.15\text{ mol}$ of dimers.
  - Dissociating part ($0.20\text{ mol}$): produces $0.20\text{ mol H}^+ + 0.20\text{ mol A}^- = 0.40\text{ mol}$ ions.
  - Unchanged monomer part: $0.50\text{ mol}$.
- Total final moles $= 0.15 + 0.40 + 0.50 = 1.05\text{ mol}$.
- Therefore: $i = \dfrac{1.05}{1.00} = 1.05$!

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** For a dilute aqueous solution of a non-electrolyte such as glucose or urea, the van't Hoff factor ($i$) equals:
   a) $0$
   b) $1$
   c) $2$
   d) $0.5$

2. **[Conceptual]** When a solute undergoes **association** (such as dimerization) in a solvent, which pair of relations is correct?
   a) $i > 1$ and $M_{\text{obs}} < M_{\text{normal}}$
   b) $i > 1$ and $M_{\text{obs}} > M_{\text{normal}}$
   c) $i < 1$ and $M_{\text{obs}} > M_{\text{normal}}$
   d) $i < 1$ and $M_{\text{obs}} < M_{\text{normal}}$

3. **[Conceptual]** Assuming $100\%$ dissociation in dilute water, what is the maximum theoretical van't Hoff factor ($i$) of $\text{K}_4[\text{Fe(CN)}_6]$?
   a) $2$
   b) $3$
   c) $4$
   d) $5$

4. **[Conceptual]** Which of the following $0.1\text{ M}$ aqueous solutions (assuming complete dissociation) exhibits the **highest boiling point**?
   a) Glucose
   b) $\text{NaCl}$
   c) $\text{CaCl}_2$
   d) $\text{Al}_2(\text{SO}_4)_3$

5. **[Conceptual]** Which of the following $0.1\text{ M}$ aqueous solutions exhibits the **highest freezing point** (smallest depression)?
   a) Glucose
   b) $\text{KCl}$
   c) $\text{K}_2\text{SO}_4$
   d) $\text{AlCl}_3$

6. **[Conceptual]** If one formula unit of an electrolyte splits into $n$ ions with degree of dissociation $\alpha$, the van't Hoff factor ($i$) is:
   a) $i = 1 + n\alpha$
   b) $i = 1 + (n - 1)\alpha$
   c) $i = 1 - (n - 1)\alpha$
   d) $i = n\alpha$

7. **[Conceptual]** Acetic acid ($\text{CH}_3\text{COOH}$, formula mass $60\text{ g mol}^{-1}$) dissolved in benzene shows an observed molar mass close to $120\text{ g mol}^{-1}$ because:
   a) It completely dissociates into ions in benzene
   b) It evaporates instantly from benzene
   c) Two acetic acid molecules pair up via hydrogen bonding to form dimers
   d) Benzene reacts to double its carbon chain

8. **[Conceptual]** A solute undergoes $20\%$ **trimerization** ($3A \rightleftharpoons A_3$, $\alpha = 0.20$) in a solvent. What is its van't Hoff factor ($i$)?
   a) $0.800$
   b) $0.867$
   c) $0.900$
   d) $1.400$

9. **[Conceptual]** Which of the following $0.1\text{ M}$ aqueous solutions has the **highest vapour pressure** at $25^\circ\text{C}$?
   a) Urea
   b) $\text{NaCl}$
   c) $\text{MgCl}_2$
   d) $\text{FeCl}_3$

10. **[Conceptual]** The experimental van't Hoff factor of a $0.1\text{ M NaCl}$ solution is slightly less than $2$ (about $1.87$) because:
    a) $\text{NaCl}$ forms covalent dimers in water
    b) Only $87\%$ of $\text{NaCl}$ dissolves
    c) Electrostatic attractions between $\text{Na}^+$ and $\text{Cl}^-$ ions slightly restrict their independent behavior
    d) Water decomposes $\text{NaCl}$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** The osmotic pressure of a living cell is $12\text{ atm}$ at $300\text{ K}$. The strength of an aqueous $\text{NaCl}$ solution that is isotonic with the living cell at this temperature (nearest integer, in $\text{g L}^{-1}$) is: ($R = 0.08\text{ L atm K}^{-1}\text{ mol}^{-1}$; assume complete dissociation; $\text{Na}=23, \text{Cl}=35.5\text{ g mol}^{-1}$)
    a) $7\text{ g L}^{-1}$
    b) $12\text{ g L}^{-1}$
    c) $15\text{ g L}^{-1}$
    d) $29\text{ g L}^{-1}$

12. **[JEE Main 2025 Apr]** The percentage dissociation of a salt ($\text{MX}_3$) solution at a given temperature when its van't Hoff factor $i = 2$ (nearest integer) is:
    a) $25\%$
    b) $33\%$
    c) $50\%$
    d) $67\%$

13. **[JEE Main 2025 Jan]** The observed and normal molar masses of compound $\text{MX}_2$ are $65.6$ and $164\text{ g mol}^{-1}$, respectively. The percent degree of ionisation of $\text{MX}_2$ (nearest integer) is:
    a) $40\%$
    b) $50\%$
    c) $60\%$
    d) $75\%$

14. **[JEE Main 2025 Jan]** If $\text{A}_2\text{B}$ is $30\%$ ionised in an aqueous solution, then the value of its van't Hoff factor ($i$) is:
    a) $13 \times 10^{-1}$
    b) $15 \times 10^{-1}$
    c) $16 \times 10^{-1}$
    d) $19 \times 10^{-1}$

15. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Three aqueous solutions of $\text{NaCl}$ labelled `A`, `B`, and `C` have concentrations $0.1\text{ M}$, $0.01\text{ M}$, and $0.001\text{ M}$, respectively. Their van't Hoff factors ($i$) lie in the order:
    a) $i_A < i_B < i_C$
    b) $i_A < i_C < i_B$
    c) $i_A = i_B = i_C$
    d) $i_A > i_B > i_C$

### Answer Key
1. b
2. c
3. d
4. d
5. a
6. b
7. c
8. b
9. a
10. c
11. c
12. b
13. d
14. c
15. a

### Step-by-Step Solutions
1. **b:** Non-electrolytes neither break into ions nor pair up, so 1 dissolved molecule stays 1 particle ($i = 1$).
2. **c:** Association reduces particle count ($i < 1$), lowering colligative effects and making $M_{\text{obs}} = M_{\text{normal}} / i > M_{\text{normal}}$.
3. **d:** $\text{K}_4[\text{Fe(CN)}_6] \to 4\text{K}^+ + [\text{Fe(CN)}_6]^{4-}$ gives $4 + 1 = 5$ independent ions ($i = 5$).
4. **d:** Compare $i$: glucose ($1$), $\text{NaCl}$ ($2$), $\text{CaCl}_2$ ($3$), $\text{Al}_2(\text{SO}_4)_3$ ($5$). Largest $i$ gives largest $\Delta T_b$ and highest boiling point.
5. **a:** Highest freezing point means *smallest* depression $\Delta T_f$—hence smallest $i$, which is glucose ($i = 1$).
6. **b:** $1 - \alpha + n\alpha = 1 + (n - 1)\alpha$.
7. **c:** Non-polar benzene cannot hydrogen-bond with acetic acid, so pairs of acid molecules form cyclic H-bonded dimers ($i \approx 0.5$, $M_{\text{obs}} \approx 2 \times 60 = 120\text{ g mol}^{-1}$).
8. **b:** For trimerization ($n = 3$): $i = 1 - \alpha\left(1 - \dfrac{1}{3}\right) = 1 - 0.20 \times \dfrac{2}{3} = 1 - 0.1333 = 0.867$.
9. **a:** Highest vapour pressure means *smallest* lowering $\Delta P$—hence smallest $i$, which is urea ($i = 1$).
10. **c:** At finite concentrations, opposite-charge interionic attractions keep ions from acting totally independently, nudging $i$ slightly below $2$.
11. **c:** Isotonic $\implies i M R T = 12$. With $i = 2$ ($\text{NaCl}$): $2 \times M \times 0.08 \times 300 = 12 \implies 48 M = 12 \implies M = 0.25\text{ mol L}^{-1}$. Strength $= 0.25 \times (23 + 35.5) = 0.25 \times 58.5 = 14.625 \approx 15\text{ g L}^{-1}$.
12. **b:** $\text{MX}_3 \rightleftharpoons \text{M}^{3+} + 3\text{X}^-$ gives $n = 4$. $i = 1 + (4 - 1)\alpha \implies 2 = 1 + 3\alpha \implies \alpha = \dfrac{1}{3} = 33.33\% \approx 33\%$.
13. **d:** $i = \dfrac{M_{\text{normal}}}{M_{\text{obs}}} = \dfrac{164}{65.6} = 2.5$. For $\text{MX}_2$, $n = 3$, so $2.5 = 1 + 2\alpha \implies 2\alpha = 1.5 \implies \alpha = 0.75 = 75\%$.
14. **c:** For $\text{A}_2\text{B}$, $n = 3$ and $\alpha = 0.30$. $i = 1 + (3 - 1)(0.30) = 1 + 0.60 = 1.6 = 16 \times 10^{-1}$.
15. **a:** As an electrolyte solution gets more dilute ($0.1\text{ M} \to 0.01\text{ M} \to 0.001\text{ M}$), interionic attractions weaken and $i$ approaches its ideal limit ($2$). Hence $i_A < i_B < i_C$.

---

## Unit-End Practice Set (40 Separate Questions — 20 Verified Non-Overlapping PYQs + 20 Practice MCQs)

### Questions

1. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Consider the following aqueous solutions:
   I. $2.2\text{ g}$ Glucose in $125\text{ mL}$ of solution
   II. $1.9\text{ g}$ Calcium chloride ($\text{CaCl}_2$) in $250\text{ mL}$ of solution
   III. $9.0\text{ g}$ Urea in $500\text{ mL}$ of solution
   IV. $20.5\text{ g}$ Aluminium sulphate ($\text{Al}_2(\text{SO}_4)_3$) in $750\text{ mL}$ of solution
   The correct increasing order of boiling points of these solutions is: (Atomic masses: $\text{H}=1, \text{C}=12, \text{N}=14, \text{O}=16, \text{Cl}=35.5, \text{Ca}=40, \text{Al}=27, \text{S}=32$)
   a) $\text{III} < \text{I} < \text{II} < \text{IV}$
   b) $\text{I} < \text{II} < \text{III} < \text{IV}$
   c) $\text{II} < \text{III} < \text{I} < \text{IV}$
   d) $\text{II} < \text{III} < \text{IV} < \text{I}$

2. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Elements `P` and `Q` form two non-volatile, non-ionizable compounds $\text{PQ}$ and $\text{PQ}_2$. When $1\text{ g}$ of $\text{PQ}$ is dissolved in $50\text{ g}$ of solvent `A`, $\Delta T_b = 1.176\text{ K}$; when $1\text{ g}$ of $\text{PQ}_2$ is dissolved in $50\text{ g}$ of solvent `A`, $\Delta T_b = 0.689\text{ K}$. Given $K_b$ of `A` $= 5\text{ K kg mol}^{-1}$, the molar masses of elements `P` and `Q` (in $\text{g mol}^{-1}$), respectively, are:
   a) $70, 110$
   b) $65, 145$
   c) $25, 60$
   d) $60, 25$

3. **[JEE Main 2026 Jan — 28 Jan Shift 1]** At $T\text{ (K)}$, $2\text{ moles}$ of liquid `A` and $3\text{ moles}$ of liquid `B` are mixed to form an ideal solution with vapour pressure $320\text{ mmHg}$. Then $1\text{ mol}$ of `A` and $1\text{ mol}$ of `B` are added, and the vapour pressure becomes $328.6\text{ mmHg}$. The pure vapour pressures of `A` and `B` (in $\text{mmHg}$), respectively, are:
   a) $400, 300$
   b) $600, 400$
   c) $300, 200$
   d) $500, 200$

4. **[JEE Main 2026 Jan — 24 Jan Shift 1]** $W\text{ g}$ of a non-volatile electrolyte solid solute of molar mass $M\text{ g mol}^{-1}$ dissolved in $100\text{ mL}$ water decreases the vapour pressure of water from $640\text{ mmHg}$ to $600\text{ mmHg}$. If this solution boils at $375\text{ K}$ ($T_b^\circ = 373\text{ K}$, $K_b = 0.52\text{ K kg mol}^{-1}$, density of water $= 1\text{ g mL}^{-1}$), the mole fraction of the solute ($x_2$) equals:
   a) $\dfrac{2.6\,M}{16\,W}$
   b) $\dfrac{16\,W}{2.6\,M}$
   c) $\dfrac{1.3\,M}{8\,W}$
   d) $\dfrac{1.3\,W}{8\,M}$

5. **[JEE Main 2025 Apr]** Liquids `A` and `B` form an ideal solution with pure vapour pressures $P_A^\circ = 350\text{ mmHg}$ and $P_B^\circ = 750\text{ mmHg}$ at the same temperature. If $x_A, x_B$ are mole fractions in liquid and $y_A, y_B$ are mole fractions in vapour, then:
   a) $\dfrac{x_A}{x_B} < \dfrac{y_A}{y_B}$
   b) $\dfrac{x_A}{x_B} = \dfrac{y_A}{y_B}$
   c) $\dfrac{x_A}{x_B} > \dfrac{y_A}{y_B}$
   d) $(x_A - y_A) < (x_B - y_B)$

6. **[JEE Main 2025 Apr]** When $1\text{ g}$ each of non-electrolyte compounds $\text{AB}$ and $\text{AB}_2$ are dissolved separately in $15\text{ g}$ of water, the boiling point increases by $2.7\text{ K}$ and $1.5\text{ K}$, respectively. Given $K_b = 0.5\text{ K kg mol}^{-1}$, the atomic mass of `A` (in $\text{amu}$, nearest integer multiple of $10^{-1}$) is:
   a) $12 \times 10^{-1}$
   b) $25 \times 10^{-1}$
   c) $50 \times 10^{-1}$
   d) $99 \times 10^{-1}$

7. **[JEE Main 2025 Apr]** For the molal freezing point depression constant ($K_f$), evaluate the following statements:
   Statement I: Molal depression constant $K_f$ is given by $\dfrac{M_1 R T_f^\circ}{\Delta_{\text{fus}} S}$, where symbols have their usual meaning ($M_1$ in $\text{kg mol}^{-1}$).
   Statement II: $K_f$ for benzene is less than $K_f$ for water.
   a) Statement I is incorrect but Statement II is correct
   b) Both Statement I and Statement II are incorrect
   c) Both Statement I and Statement II are correct
   d) Statement I is correct but Statement II is incorrect

8. **[JEE Main 2025 Jan]** For adding salt to ice around an ice-cream box, evaluate the following statements:
   Statement I: $\text{NaCl}$ is added to the ice at $0^\circ\text{C}$ present in an ice-cream box to prevent the melting of ice cream.
   Statement II: On addition of $\text{NaCl}$ to ice at $0^\circ\text{C}$, there is a depression in freezing point.
   a) Both Statement I and Statement II are false
   b) Statement I is false but Statement II is true
   c) Statement I is true but Statement II is false
   d) Both Statement I and Statement II are true

9. **[JEE Main 2025 Jan]** Consider a binary ideal solution of volatile liquids `1` and `2`, with liquid mole fraction $x_1$ and vapour mole fraction $y_1$. The slope and $y$-intercept of the linear plot of $\dfrac{1}{x_1}$ ($y$-axis) versus $\dfrac{1}{y_1}$ ($x$-axis) are, respectively:
   a) $\dfrac{P_2^\circ}{P_1^\circ},\ \dfrac{P_2^\circ - P_1^\circ}{P_2^\circ}$
   b) $\dfrac{P_1^\circ}{P_2^\circ},\ \dfrac{P_2^\circ - P_1^\circ}{P_2^\circ}$
   c) $\dfrac{P_1^\circ}{P_2^\circ},\ \dfrac{P_1^\circ - P_2^\circ}{P_2^\circ}$
   d) $\dfrac{P_2^\circ}{P_1^\circ},\ \dfrac{P_1^\circ - P_2^\circ}{P_1^\circ}$

10. **[JEE Main 2025 Jan]** $1.24\text{ g}$ of $\text{AX}_2$ ($M = 124\text{ g mol}^{-1}$) dissolved in $1\text{ kg}$ of water boils at $100.0156^\circ\text{C}$, while $25.4\text{ g}$ of $\text{AY}_2$ ($M = 250\text{ g mol}^{-1}$) dissolved in $2\text{ kg}$ of water boils at $100.0260^\circ\text{C}$ ($K_b = 0.52\text{ K kg mol}^{-1}$). Which statement is correct?
    a) $\text{AX}_2$ is fully ionised while $\text{AY}_2$ is completely unionised
    b) $\text{AX}_2$ is completely unionised while $\text{AY}_2$ is fully ionised
    c) Both $\text{AX}_2$ and $\text{AY}_2$ are completely unionised
    d) Both $\text{AX}_2$ and $\text{AY}_2$ are fully ionised

11. **[JEE Main 2024 Apr — 04 Apr Shift 1]** $2.5\text{ g}$ of a non-volatile, non-electrolyte dissolved in $100\text{ g}$ of water shows a boiling point elevation of $2^\circ\text{C}$. Assuming a dilute solution, the vapour pressure of the resulting aqueous solution (nearest integer, in $\text{mmHg}$) is: ($K_b = 0.52\text{ K kg mol}^{-1}$, $P^\circ = 760\text{ mmHg}$, $M_{\text{H}_2\text{O}} = 18\text{ g mol}^{-1}$)
    a) $650\text{ mmHg}$
    b) $684\text{ mmHg}$
    c) $707\text{ mmHg}$
    d) $742\text{ mmHg}$

12. **[JEE Main 2024 Apr — 05 Apr Shift 1]** An artificial cell encloses a $0.2\text{ M}$ glucose solution inside a semipermeable membrane and is placed in a $0.05\text{ M NaCl}$ solution (assume complete dissociation) at $300\text{ K}$. The net osmotic pressure developed across the membrane ($R = 0.083\text{ L bar mol}^{-1}\text{ K}^{-1}$, nearest integer multiple of $10^{-1}\text{ bar}$) is:
    a) $12 \times 10^{-1}\text{ bar}$
    b) $25 \times 10^{-1}\text{ bar}$
    c) $37 \times 10^{-1}\text{ bar}$
    d) $50 \times 10^{-1}\text{ bar}$

13. **[JEE Main 2024 Apr — 06 Apr Shift 1]** A weak acid dissociates as $\text{HX(aq)} \rightleftharpoons \text{H}^+\text{(aq)} + \text{X}^-\text{(aq)}$ with $K_a = 1.2 \times 10^{-5}$. The osmotic pressure of a $0.03\text{ M}$ aqueous solution of $\text{HX}$ at $300\text{ K}$ ($R = 0.083\text{ L bar mol}^{-1}\text{ K}^{-1}$, nearest integer multiple of $10^{-2}\text{ bar}$) is:
    a) $50 \times 10^{-2}\text{ bar}$
    b) $75 \times 10^{-2}\text{ bar}$
    c) $76 \times 10^{-2}\text{ bar}$
    d) $82 \times 10^{-2}\text{ bar}$

14. **[JEE Main 2024 Apr — 08 Apr Shift 1]** A solution containing $10\text{ g}$ of an electrolyte $\text{AB}_2$ ($M = 200\text{ g mol}^{-1}$) in $100\text{ g}$ of water boils at $100.52^\circ\text{C}$. If $\text{AB}_2$ ionises as $\text{AB}_2 \to \text{A}^{2+} + 2\text{B}^-$, its degree of ionization $\alpha$ ($K_b = 0.52\text{ K kg mol}^{-1}$) is:
    a) $2.5 \times 10^{-1}$
    b) $5 \times 10^{-1}$
    c) $7.5 \times 10^{-1}$
    d) $9 \times 10^{-1}$

15. **[JEE Main 2024 Jan — 29 Jan Shift 2]** The molality of a $0.8\text{ M H}_2\text{SO}_4$ solution (density $= 1.06\text{ g cm}^{-3}$, $M = 98\text{ g mol}^{-1}$) is:
    a) $755 \times 10^{-3}\text{ m}$
    b) $800 \times 10^{-3}\text{ m}$
    c) $815 \times 10^{-3}\text{ m}$
    d) $920 \times 10^{-3}\text{ m}$

16. **[JEE Main 2024 Jan — 01 Feb Shift 2]** The mass of ethylene glycol ($M = 62\text{ g mol}^{-1}$) to be added to $18.6\text{ kg}$ of water to protect its freezing point down to $-24^\circ\text{C}$ ($K_f = 1.86\text{ K kg mol}^{-1}$, nearest integer) is:
    a) $12\text{ kg}$
    b) $15\text{ kg}$
    c) $18\text{ kg}$
    d) $24\text{ kg}$

17. **[JEE Main 2023 Apr — 06 Apr Shift 2]** Among the following four pairs of aqueous solutions at the same temperature (assuming complete dissociation of electrolytes):
    A. $1\text{ M NaCl}$ and $2\text{ M}$ urea
    B. $1\text{ M CaCl}_2$ and $1.5\text{ M KCl}$
    C. $1.5\text{ M AlCl}_3$ and $2\text{ M Na}_2\text{SO}_4$
    D. $2.5\text{ M KCl}$ and $1\text{ M Al}_2(\text{SO}_4)_3$
    How many pairs are **isotonic**?
    a) $1$
    b) $2$
    c) $3$
    d) $4$

18. **[JEE Main 2023 Apr — 08 Apr Shift 2]** Two solvents `X` and `Y` have equal molar masses. Their boiling points ($T_b^\circ$) are in the ratio $2:1$ and their enthalpies of vaporisation ($\Delta_{\text{vap}} H$) are in the ratio $1:2$. If $K_b(X) = m \cdot K_b(Y)$, the value of $m$ is:
    a) $2$
    b) $4$
    c) $8$
    d) $16$

19. **[JEE Main 2023 Apr — 11 Apr Shift 1]** A $0.004\text{ M K}_2\text{SO}_4$ solution is isotonic with a $0.01\text{ M}$ glucose solution at the same temperature. The percentage dissociation of $\text{K}_2\text{SO}_4$ (nearest integer) is:
    a) $50\%$
    b) $75\%$
    c) $85\%$
    d) $100\%$

20. **[JEE Main 2021 Jul — 27 July Shift 2]** In a solvent, $50\%$ of an acid $\text{HA}$ dimerizes and the remaining $50\%$ dissociates completely into $\text{H}^+$ and $\text{A}^-$. The van't Hoff factor of the acid is:
    a) $75 \times 10^{-2}$
    b) $100 \times 10^{-2}$
    c) $125 \times 10^{-2}$
    d) $150 \times 10^{-2}$

21. **[Practice]** A $1.5\text{ M}$ aqueous solution of glucose ($M = 180\text{ g mol}^{-1}$) has a density of $1.15\text{ g mL}^{-1}$. Its molality is closest to:
    a) $1.30\text{ m}$
    b) $1.70\text{ m}$
    c) $2.10\text{ m}$
    d) $1.50\text{ m}$

22. **[Practice]** What is the mole fraction of $\text{NaOH}$ ($M = 40\text{ g mol}^{-1}$) in a $10\%\text{ (w/w)}$ aqueous $\text{NaOH}$ solution?
    a) $0.0476$
    b) $0.0909$
    c) $0.100$
    d) $0.250$

23. **[Practice]** If $500\text{ mL}$ of $2.0\text{ M}$ aqueous urea is diluted with pure water to a final volume of $2.0\text{ L}$, the resulting molarity is:
    a) $0.25\text{ M}$
    b) $0.50\text{ M}$
    c) $1.00\text{ M}$
    d) $4.00\text{ M}$

24. **[Practice]** Pure water at $25^\circ\text{C}$ has a vapour pressure of $23.8\text{ mmHg}$. Dissolving $0.5\text{ mol}$ of a non-volatile non-electrolyte in $4.5\text{ mol}$ of water lowers the vapour pressure to:
    a) $2.38\text{ mmHg}$
    b) $19.04\text{ mmHg}$
    c) $21.42\text{ mmHg}$
    d) $23.30\text{ mmHg}$

25. **[Practice]** A gas `G` has Henry's law constant $K_H = 2.0 \times 10^4\text{ mmHg}$ in water at $298\text{ K}$. If its partial pressure above water is $400\text{ mmHg}$, its mole fraction in water is:
    a) $2 \times 10^{-3}$
    b) $2 \times 10^{-2}$
    c) $5 \times 10^{-2}$
    d) $5 \times 10^{-1}$

26. **[Practice]** Plotting $\log p_{\text{gas}}$ ($y$-axis) against $\log x_{\text{gas}}$ ($x$-axis) for a dilute gas solution obeying Henry's law yields a straight line with slope:
    a) $1$
    b) $K_H$
    c) $\log K_H$
    d) $-1$

27. **[Practice]** Ideal liquids `A` ($P_A^\circ = 300\text{ mmHg}$) and `B` ($P_B^\circ = 100\text{ mmHg}$) are mixed so that $x_A = 0.25$ and $x_B = 0.75$. What are $P_{\text{total}}$ and the vapour-phase mole fraction $y_A$?
    a) $200\text{ mmHg}$, $0.25$
    b) $250\text{ mmHg}$, $0.75$
    c) $150\text{ mmHg}$, $0.50$
    d) $150\text{ mmHg}$, $0.25$

28. **[Practice]** Mixing $100\text{ mL}$ of liquid `P` with $100\text{ mL}$ of liquid `Q` gives $203\text{ mL}$ of solution. Which set of predictions is correct?
    a) Negative deviation, $\Delta H_{\text{mix}} < 0$, max-boiling azeotrope
    b) Positive deviation, $\Delta H_{\text{mix}} > 0$, min-boiling azeotrope
    c) Ideal solution, $\Delta H_{\text{mix}} = 0$, no azeotrope
    d) Negative deviation, $\Delta H_{\text{mix}} > 0$, min-boiling azeotrope

29. **[Practice]** Which binary mixture exhibits **negative deviation** from Raoult's law?
    a) Ethanol + cyclohexane
    b) Acetone + ethanol
    c) Nitric acid + water
    d) $n$-hexane + $n$-heptane

30. **[Practice]** Which binary mixture behaves closest to an **ideal solution**?
    a) Bromoethane ($\text{C}_2\text{H}_5\text{Br}$) + chloroethane ($\text{C}_2\text{H}_5\text{Cl}$)
    b) Chloroform + acetone
    c) Phenol + aniline
    d) Ethanol + water

31. **[Practice]** A $0.5\text{ m}$ aqueous solution of a non-volatile non-electrolyte ($K_f = 1.86\text{ K kg mol}^{-1}$) freezes at:
    a) $+0.93^\circ\text{C}$
    b) $-0.93^\circ\text{C}$
    c) $-1.86^\circ\text{C}$
    d) $-3.72^\circ\text{C}$

32. **[Practice]** $6.0\text{ g}$ of urea ($M = 60\text{ g mol}^{-1}$) is dissolved in $200\text{ g}$ of water ($K_b = 0.52\text{ K kg mol}^{-1}$). The normal boiling point of the solution is:
    a) $100.05^\circ\text{C}$
    b) $100.13^\circ\text{C}$
    c) $100.26^\circ\text{C}$
    d) $100.52^\circ\text{C}$

33. **[Practice]** Pure solvent water has vapour pressure $51\text{ mmHg}$. Dissolving $10\text{ g}$ of a non-volatile non-electrolyte solute in $90\text{ g}$ of water ($M_A = 18\text{ g mol}^{-1}$) lowers the vapour pressure to $50\text{ mmHg}$. Using exact Raoult's law, the molar mass of the solute is:
    a) $50\text{ g mol}^{-1}$
    b) $100\text{ g mol}^{-1}$
    c) $150\text{ g mol}^{-1}$
    d) $200\text{ g mol}^{-1}$

34. **[Practice]** What is the osmotic pressure of a $0.2\text{ M}$ aqueous $\text{NaCl}$ solution (assuming complete dissociation) at $300\text{ K}$? ($R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$)
    a) $2.46\text{ atm}$
    b) $4.92\text{ atm}$
    c) $7.38\text{ atm}$
    d) $9.84\text{ atm}$

35. **[Practice]** A dilute solution has an osmotic pressure of $2.0\text{ atm}$ at $27^\circ\text{C}$. What will its osmotic pressure be when warmed to $57^\circ\text{C}$ (ignoring tiny volume expansion)?
    a) $2.1\text{ atm}$
    b) $2.2\text{ atm}$
    c) $4.2\text{ atm}$
    d) $1.8\text{ atm}$

36. **[Practice]** Barium chloride ($\text{BaCl}_2$) is $60\%$ dissociated in an aqueous solution. Its van't Hoff factor ($i$) is:
    a) $1.6$
    b) $1.8$
    c) $2.2$
    d) $2.6$

37. **[Practice]** If benzoic acid ($\text{C}_6\text{H}_5\text{COOH}$, formula mass $122\text{ g mol}^{-1}$) is $100\%$ dimerized in benzene, its observed molar mass determined from freezing point depression is:
    a) $61\text{ g mol}^{-1}$
    b) $122\text{ g mol}^{-1}$
    c) $183\text{ g mol}^{-1}$
    d) $244\text{ g mol}^{-1}$

38. **[Practice]** Assuming complete dissociation of $\text{K}_3[\text{Fe(CN)}_6]$ in a $0.1\text{ m}$ aqueous solution ($K_f = 1.86\text{ K kg mol}^{-1}$), its freezing point is:
    a) $-0.744^\circ\text{C}$
    b) $-0.558^\circ\text{C}$
    c) $-0.372^\circ\text{C}$
    d) $-1.860^\circ\text{C}$

39. **[Practice]** A $0.05\text{ M}$ aqueous $\text{K}_2\text{SO}_4$ solution is isotonic with an aqueous $\text{NaCl}$ solution at the same temperature (assume complete dissociation of both). The molarity of the $\text{NaCl}$ solution is:
    a) $0.050\text{ M}$
    b) $0.075\text{ M}$
    c) $0.100\text{ M}$
    d) $0.150\text{ M}$

40. **[Practice]** An aqueous solution containing $0.5\text{ mol}$ of glucose in $500\text{ g}$ of water is cooled to $-3.72^\circ\text{C}$ ($K_f = 1.86\text{ K kg mol}^{-1}$). The mass of pure ice separated out is:
    a) $100\text{ g}$
    b) $200\text{ g}$
    c) $250\text{ g}$
    d) $350\text{ g}$

### Answer Key
1. b
2. c
3. d
4. d
5. c
6. b
7. d
8. d
9. b
10. a
11. c
12. b
13. c
14. b
15. c
16. b
17. d
18. c
19. b
20. c
21. b
22. a
23. b
24. c
25. b
26. a
27. c
28. b
29. c
30. a
31. b
32. c
33. b
34. d
35. b
36. c
37. d
38. a
39. b
40. c

### Detailed Explanations
1. **b:** Compute effective molarity $i \cdot M$ (dilute $m \approx M$): I (glucose, $M=180, i=1$): $\dfrac{2.2}{180 \times 0.125} = 0.098$. II ($\text{CaCl}_2, M=111, i=3$): $3 \times \dfrac{1.9}{111 \times 0.250} = 0.205$. III (urea, $M=60, i=1$): $\dfrac{9.0}{60 \times 0.500} = 0.300$. IV ($\text{Al}_2(\text{SO}_4)_3, M=342, i=5$): $5 \times \dfrac{20.5}{342 \times 0.750} = 0.400$. Increasing order of $T_b$: $\text{I} < \text{II} < \text{III} < \text{IV}$.
2. **c:** Use $M = \dfrac{K_b w_B}{w_A \Delta T_b} = \dfrac{5 \times 1}{0.050\,\Delta T_b} = \dfrac{100}{\Delta T_b}$. Thus $M_{\text{PQ}} = \dfrac{100}{1.176} = 85.0\text{ g mol}^{-1}$ and $M_{\text{PQ}_2} = \dfrac{100}{0.689} = 145.1\text{ g mol}^{-1}$. Subtract: $Q = 145 - 85 = 60\text{ g mol}^{-1}$; $P = 85 - 60 = 25\text{ g mol}^{-1}$.
3. **d:** Using $n_{\text{total}} P_T = n_A P_A^\circ + n_B P_B^\circ$: first mix ($5\text{ mol}, 320$): $2 P_A^\circ + 3 P_B^\circ = 1600$. Second mix ($7\text{ mol}, 328.6$): $3 P_A^\circ + 4 P_B^\circ = 2300.2$. Multiply eq. 1 by $3$ ($6 P_A^\circ + 9 P_B^\circ = 4800$) and eq. 2 by $2$ ($6 P_A^\circ + 8 P_B^\circ = 4600.4$), subtract: $P_B^\circ = 199.6 \approx 200\text{ mmHg}$, then $P_A^\circ = \dfrac{1600 - 600}{2} = 500\text{ mmHg}$.
4. **d:** RLVP: $\dfrac{640 - 600}{640} = \dfrac{1}{16} = i x_2$. Elevation: $\Delta T_b = 375 - 373 = 2 = i \times 0.52 \times \dfrac{W}{0.1\,M} = \dfrac{5.2\,i W}{M} \implies i = \dfrac{2 M}{5.2 W} = \dfrac{5 M}{13 W}$. Substitute into RLVP: $\dfrac{5 M}{13 W} x_2 = \dfrac{1}{16} \implies x_2 = \dfrac{13 W}{80 M} = \dfrac{1.3\,W}{8\,M}$.
5. **c:** $\dfrac{y_A}{y_B} = \dfrac{x_A P_A^\circ}{x_B P_B^\circ} = \dfrac{350}{750}\left(\dfrac{x_A}{x_B}\right) < \dfrac{x_A}{x_B}$, so $\dfrac{x_A}{x_B} > \dfrac{y_A}{y_B}$.
6. **b:** $M = \dfrac{0.5 \times 1}{0.015\,\Delta T_b} = \dfrac{100}{3\,\Delta T_b}$. For $\text{AB}$: $M_{\text{AB}} = \dfrac{100}{8.1} = 12.35$. For $\text{AB}_2$: $M_{\text{AB}_2} = \dfrac{100}{4.5} = 22.22$. So $B = 22.22 - 12.35 = 9.88$, and $A = 12.35 - 9.88 = 2.47 \approx 25 \times 10^{-1}\text{ amu}$.
7. **d:** Statement I is true: $K_f = \dfrac{M_1 R (T_f^\circ)^2}{\Delta_{\text{fus}} H} = \dfrac{M_1 R T_f^\circ}{\Delta_{\text{fus}} S}$ (since $\Delta_{\text{fus}} S = \Delta_{\text{fus}} H / T_f^\circ$). Statement II is false: $K_f(\text{benzene}) = 5.12 > K_f(\text{water}) = 1.86\text{ K kg mol}^{-1}$.
8. **d:** Salt + ice forms a freezing mixture below $0^\circ\text{C}$ due to freezing point depression, keeping the ice-cream box colder and preventing melting. Both statements are true.
9. **b:** Equate $P_T = \dfrac{P_1^\circ x_1}{y_1} = P_2^\circ + (P_1^\circ - P_2^\circ) x_1$. Divide every term by $x_1 P_2^\circ$: $\dfrac{P_1^\circ}{P_2^\circ y_1} = \dfrac{1}{x_1} + \dfrac{P_1^\circ - P_2^\circ}{P_2^\circ}$. Rearranging: $\dfrac{1}{x_1} = \left(\dfrac{P_1^\circ}{P_2^\circ}\right)\dfrac{1}{y_1} + \dfrac{P_2^\circ - P_1^\circ}{P_2^\circ}$.
10. **a:** For $\text{AX}_2$: $m = \dfrac{1.24/124}{1} = 0.01\text{ m}$; $\Delta T_b = 0.0156 = i(0.52)(0.01) \implies i = 3$ (fully ionised!). For $\text{AY}_2$: $m = \dfrac{25.4/250}{2} = 0.0508\text{ m}$; $\Delta T_b = 0.0260 = i(0.52)(0.0508) \implies i = 0.984 \approx 1$ (completely unionised!).
11. **c:** $\Delta T_b = 2 = 0.52 m \implies m = \dfrac{2}{0.52} = 3.846\text{ m}$. Dilute RLVP: $\dfrac{\Delta P}{760} = \dfrac{m M_A}{1000} = \dfrac{3.846 \times 18}{1000} = 0.06923 \implies \Delta P = 52.62\text{ mmHg}$. Hence $P_s = 760 - 52.62 = 707.38 \approx 707\text{ mmHg}$.
12. **b:** Effective concentrations: glucose $= 0.2\text{ M}$; $\text{NaCl}$ ($i=2$) $= 2 \times 0.05 = 0.1\text{ M}$. Net $\pi = (0.2 - 0.1) \times 0.083 \times 300 = 2.49\text{ bar} \approx 25 \times 10^{-1}\text{ bar}$.
13. **c:** $[\text{H}^+] = x \approx \sqrt{K_a C} = \sqrt{1.2 \times 10^{-5} \times 0.03} = \sqrt{3.6 \times 10^{-7}} = 6 \times 10^{-4}\text{ M}$. Total particle molarity $= 0.03 + 6 \times 10^{-4} = 0.0306\text{ M}$. $\pi = 0.0306 \times 0.083 \times 300 = 0.7619\text{ bar} \approx 76 \times 10^{-2}\text{ bar}$.
14. **b:** $n_B = \dfrac{10}{200} = 0.05\text{ mol}$ in $0.1\text{ kg}$ water $\implies m = 0.5\text{ m}$. $\Delta T_b = 0.52 = i \times 0.52 \times 0.5 \implies i = 2$. For $\text{AB}_2$ ($n = 3$): $2 = 1 + 2\alpha \implies \alpha = 0.5 = 5 \times 10^{-1}$.
15. **c:** $m = \dfrac{1000 M}{1000 d - M M_B} = \dfrac{800}{1060 - 0.8(98)} = \dfrac{800}{981.6} = 0.815\text{ m} = 815 \times 10^{-3}\text{ m}$.
16. **b:** $\Delta T_f = 24 = 1.86 \times \dfrac{w / 62}{18.6} = \dfrac{w}{620} \implies w = 24 \times 620 = 14{,}880\text{ g} = 14.88\text{ kg} \approx 15\text{ kg}$.
17. **d:** Compare $i \cdot C$: (A) $2(1)=2$ vs. $1(2)=2$ (isotonic); (B) $3(1)=3$ vs. $2(1.5)=3$ (isotonic); (C) $4(1.5)=6$ vs. $3(2)=6$ (isotonic); (D) $2(2.5)=5$ vs. $5(1)=5$ (isotonic). All **4** pairs are isotonic!
18. **c:** $K_b \propto \dfrac{M (T_b^\circ)^2}{\Delta_{\text{vap}} H}$. Ratio: $\dfrac{K_b(X)}{K_b(Y)} = (1) \cdot \left(\dfrac{2}{1}\right)^2 \cdot \left(\dfrac{2}{1}\right) = 4 \times 2 = 8$.
19. **b:** Isotonic $\implies i(0.004) = 0.01 \implies i = 2.5$. For $\text{K}_2\text{SO}_4$ ($n=3$): $2.5 = 1 + 2\alpha \implies \alpha = 0.75 = 75\%$.
20. **c:** Take $1\text{ mol HA}$: $0.5\text{ mol}$ dimerizes $\to 0.25\text{ mol}$ dimers; $0.5\text{ mol}$ dissociates $\to 1.00\text{ mol}$ ions. Total $= 1.25\text{ mol} \implies i = 1.25 = 125 \times 10^{-2}$.
21. **b:** Take $1\text{ L}$: total mass $= 1150\text{ g}$; glucose mass $= 1.5 \times 180 = 270\text{ g}$; water mass $= 1150 - 270 = 880\text{ g} = 0.88\text{ kg}$. $m = \dfrac{1.5}{0.88} = 1.70\text{ m}$.
22. **a:** In $100\text{ g}$ solution: $n_{\text{NaOH}} = \dfrac{10}{40} = 0.25\text{ mol}$; $n_{\text{H}_2\text{O}} = \dfrac{90}{18} = 5.0\text{ mol}$. $x_{\text{NaOH}} = \dfrac{0.25}{5.25} = \dfrac{1}{21} = 0.0476$.
23. **b:** $M_1 V_1 = M_2 V_2 \implies 2.0 \times 0.500 = M_2 \times 2.0 \implies M_2 = 0.50\text{ M}$.
24. **c:** $P_s = x_A P_A^\circ = \dfrac{4.5}{4.5 + 0.5} \times 23.8 = 0.90 \times 23.8 = 21.42\text{ mmHg}$.
25. **b:** $x_G = \dfrac{p_G}{K_H} = \dfrac{400}{2.0 \times 10^4} = 0.02 = 2 \times 10^{-2}$.
26. **a:** $\log p_{\text{gas}} = \log K_H + 1 \cdot \log x_{\text{gas}}$ gives slope $= 1$ and $y$-intercept $= \log K_H$.
27. **c:** $P_T = 0.25(300) + 0.75(100) = 75 + 75 = 150\text{ mmHg}$. Vapour mole fraction $y_A = \dfrac{75}{150} = 0.50$.
28. **b:** $\Delta V_{\text{mix}} = +3\text{ mL} > 0$ signals weaker unlike attractions: positive deviation, $\Delta H_{\text{mix}} > 0$, higher VP, lower BP, and minimum-boiling azeotrope.
29. **c:** Strong ion–dipole hydration between $\text{HNO}_3$ and $\text{H}_2\text{O}$ creates stronger $A\text{–}B$ interactions $\implies$ negative deviation (and maximum-boiling azeotrope).
30. **a:** $\text{C}_2\text{H}_5\text{Br}$ and $\text{C}_2\text{H}_5\text{Cl}$ are structurally nearly identical haloalkanes, forming a nearly ideal solution.
31. **b:** $\Delta T_f = 1.86 \times 0.5 = 0.93^\circ\text{C} \implies T_f = 0 - 0.93 = -0.93^\circ\text{C}$.
32. **c:** $n_{\text{urea}} = \dfrac{6}{60} = 0.1\text{ mol}$ in $0.2\text{ kg}$ water $\implies m = 0.5\text{ m}$. $\Delta T_b = 0.52 \times 0.5 = 0.26^\circ\text{C} \implies T_b = 100.26^\circ\text{C}$.
33. **b:** Exact form: $\dfrac{P_A^\circ - P_s}{P_s} = \dfrac{n_B}{n_A} \implies \dfrac{51 - 50}{50} = \dfrac{n_B}{90/18} \implies \dfrac{1}{50} = \dfrac{n_B}{5} \implies n_B = 0.10\text{ mol}$. $M_B = \dfrac{10}{0.10} = 100\text{ g mol}^{-1}$.
34. **d:** $\pi = i C R T = 2 \times 0.2 \times 0.082 \times 300 = 9.84\text{ atm}$.
35. **b:** Convert to Kelvin: $T_1 = 300\text{ K}$, $T_2 = 330\text{ K}$. $\pi_2 = \pi_1 \dfrac{T_2}{T_1} = 2.0 \times \dfrac{330}{300} = 2.2\text{ atm}$.
36. **c:** $\text{BaCl}_2$ gives $n = 3$ ions. $i = 1 + (3 - 1)(0.60) = 1 + 1.2 = 2.2$.
37. **d:** Complete dimerization ($n = 2, \alpha = 1$) gives $i = 0.5$, so $M_{\text{obs}} = \dfrac{M_{\text{normal}}}{i} = \dfrac{122}{0.5} = 244\text{ g mol}^{-1}$.
38. **a:** $\text{K}_3[\text{Fe(CN)}_6] \to 3\text{K}^+ + [\text{Fe(CN)}_6]^{3-}$ ($i = 4$). $\Delta T_f = 4 \times 1.86 \times 0.1 = 0.744^\circ\text{C} \implies T_f = -0.744^\circ\text{C}$.
39. **b:** Isotonic condition: $i_1 C_1 = i_2 C_2 \implies 3(0.05) = 2 C_{\text{NaCl}} \implies C_{\text{NaCl}} = \dfrac{0.15}{2} = 0.075\text{ M}$.
40. **c:** Let $w_{\text{rem}}$ ($\text{kg}$) be liquid water left at $-3.72^\circ\text{C}$. $3.72 = 1.86 \times \dfrac{0.5}{w_{\text{rem}}} \implies w_{\text{rem}} = 0.25\text{ kg} = 250\text{ g}$. Ice separated out $= 500 - 250 = 250\text{ g}$.
