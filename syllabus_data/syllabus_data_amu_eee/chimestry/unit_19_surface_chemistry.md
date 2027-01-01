# Unit 19: Surface Chemistry (Class 12)

## Complete List of AMUEEE Topics

- Adsorption vs absorption, sorption, desorption, occlusion, and positive vs negative adsorption
- Mechanism and thermodynamics of adsorption ($\Delta H < 0$, $\Delta S < 0$, $\Delta G = \Delta H - T\Delta S < 0$)
- Physisorption vs chemisorption: forces, enthalpy, specificity, reversibility, layers, activation energy, and temperature dependence (adsorption isobars)
- Factors affecting adsorption of gases on solids: nature of adsorbate (critical temperature $T_c$), surface area of adsorbent, pressure, and temperature
- Freundlich adsorption isotherm ($\frac{x}{m} = kP^{1/n}$), logarithmic straight-line plot, low/moderate/high-pressure regimes, solution-phase analogue ($\frac{x}{m} = kC^{1/n}$), and brief idea of monolayer Langmuir isotherm
- Homogeneous vs heterogeneous catalysis, promoters, catalytic poisons, autocatalysis, and adsorption theory of heterogeneous catalysis
- Activity and selectivity of solid catalysts (including $\text{CO} + \text{H}_2$ product selectivity) and shape-selective catalysis by zeolites (ZSM-5)
- Enzyme catalysis: biological examples, optimum temperature/pH, specificity, cofactors, and Emil Fischer's lock-and-key mechanism
- Colloidal state: dispersed phase vs dispersion medium, true solutions vs colloids vs suspensions ($1\text{–}1000\text{ nm}$), and the eight types of colloidal systems
- Classification by interaction (lyophilic vs lyophobic) and by particle type (multimolecular, macromolecular, and associated colloids/micelles, CMC, Kraft temperature, cleansing action of soap)
- Preparation (chemical methods, Bredig's arc, peptization) and purification (dialysis, electrodialysis, ultrafiltration) of colloids
- Properties of colloids: colligative properties, Tyndall effect, Brownian motion, charge on colloidal particles (preferential adsorption), Helmholtz electrical double layer, zeta potential, electrophoresis, and electro-osmosis
- Coagulation/flocculation, Hardy–Schulze rule, flocculation value, protective colloids, gold number (Zsigmondy), protein denaturation/coagulation, and real-world applications (deltas, Cottrell precipitator, purification)
- Emulsions: oil-in-water (O/W) and water-in-oil (W/O) types, emulsifying agents, identification tests (dilution, dye, conductance), and demulsification

---

## Topic 19.1: Adsorption and Catalysis

#### Ground-Zero Foundation (Class 8–10 Refresher)

- **What is a "surface" vs "bulk"?** Take a cube of sugar. The outside walls you can touch are its **surface**. The crowded sugar crystals packed deep inside the cube are its **bulk**.
- **Balanced vs unbalanced pulls:** A molecule sitting deep *inside* a solid or liquid is surrounded equally on all sides — pulls cancel out, so it feels relaxed. A molecule sitting *on the surface* has neighbours below and beside it, **NOT above it**! That creates leftover, unbalanced inward pull (**residual force**). To calm down this leftover pull, the surface grabs passing gas or liquid molecules and holds them on top — that is **surface chemistry**!
- **Three quick symbols you must know:**
  - **Enthalpy change ($\Delta H$):** Heat energy change. If $\Delta H < 0$ (negative), **heat is released** (**exothermic** — feels warm).
  - **Entropy change ($\Delta S$):** Measure of randomness/freedom. Free gas molecules zooming around have high entropy; when pinned onto a solid surface, they lose freedom, so $\Delta S < 0$ (negative).
  - **Gibbs free energy ($\Delta G = \Delta H - T\Delta S$):** A process happens **spontaneously** (on its own) only when **$\Delta G < 0$**.
- **Pressure ($P$) and Temperature ($T$):** Pressure measures how hard gas molecules collide with a surface (measured in $\text{atm}$, $\text{bar}$, or $\text{mmHg}$). Temperature (always in **kelvin**, $T\text{(K)} = t(^\circ\text{C}) + 273$) measures how fast molecules jiggle.
- **Straight-line equation & log rule:** Any equation written as $y = mx + c$ plots as a straight line with **slope $m$** and **$y$-intercept $c$**. Also remember $\log_{10}(ab) = \log_{10} a + \log_{10} b$ and $\log_{10}(a^b) = b\log_{10} a$, plus $\log_{10} 2 \approx 0.3010$, $\log_{10} 3 \approx 0.4771$, $\log_{10} 10 = 1$.

#### Everyday Intuition

- **Chalk in ink vs Sponge in water (Adsorption vs Absorption):**
  - Dip a white **chalk stick** into blue ink and snap it in half! The **outside ring** is dark blue (coloured pigment molecules only stuck to the chalk's outer **surface**), while the **inside core** is still white (only colourless water soaked inward). The pigment underwent **adsorption**!
  - Now drop a dry **kitchen sponge** into a bowl of blue water and slice it open! Every single corner — outside AND deep inside — is evenly soaked with blue water. That uniform soaking throughout the whole volume is **absorption**!
- **Sticky tape vs Super-glue (Physisorption vs Chemisorption):**
  - **Physisorption** is like a weak **sticky note or fridge magnet**: you can stick several layers on top of one another, peel them off easily (reversible!), and very little heat is released. Heating makes them wiggle loose and fall off!
  - **Chemisorption** is like **epoxy super-glue or welding**: a real chemical bond locks onto the surface. It is super picky (only compatible surfaces bond), forms **only one tight layer** (once every bare spot is glued, extra gas cannot glue directly to metal!), releases lots of heat, and is nearly impossible to reverse.
- **A shortcut mountain pass (Catalysis):** Imagine walking from Village A to Village B over a tall mountain (**activation energy $E_a$**). A **catalyst** is like a friendly guide who shows you a **low tunnel** through the mountain! You start at the exact same Village A and finish at the exact same Village B (total height difference $\Delta H$ and destination don't change), yet your trip becomes vastly faster!
- **Lock and key (Enzyme catalysis):** Your house key only opens *your* door lock, never your neighbour's. In your body, every **enzyme** has a custom-shaped pocket (the "lock") that accepts only one matching food molecule (the "key"), snaps it into pieces effortlessly, and pops out ready to work on the next molecule!

#### Step-by-Step Concept Mechanism

##### 1. Adsorption, Absorption, Sorption and Key Terms

- **Adsorbate:** The substance (gas, vapour, or dissolved solute) that gets stuck **on the surface** (e.g., $\text{NH}_3$ gas, dye molecules, $\text{H}_2$ gas).
- **Adsorbent:** The solid (or liquid) providing the surface where adsorption happens (e.g., activated charcoal, silica gel, alumina gel, clay, finely divided $\text{Ni, Pt, Pd}$).
- **Adsorption:** Accumulation of molecular species **at the surface** rather than in the bulk of a solid or liquid. (Example: **silica gel** packets in new shoe boxes trap moisture on their surface; **activated charcoal** decolorizes raw sugar syrup and traps poison gases in gas masks.)
- **Absorption:** Uniform distribution of a substance **throughout the entire bulk** of a solid or liquid. (Example: **anhydrous $\text{CaCl}_2$** absorbs water vapour all the way through its bulk!)
- **Sorption:** When adsorption and absorption happen **simultaneously** (e.g., dyeing cotton fibres; gases soaking into certain porous solids).
- **Desorption:** The **reverse** of adsorption — removing adsorbed molecules from the surface (usually by heating or lowering pressure).
- **Occlusion:** Specific name for **adsorption of gases on metal surfaces** (famously, $\text{H}_2$ occluded on palladium $\text{Pd}$ or platinum $\text{Pt}$).
- **Positive vs Negative Adsorption:**
  - *Positive adsorption:* Concentration of adsorbate is **higher at the surface** than in the bulk (e.g., concentrated $\text{KCl}$ solution shaken with charcoal).
  - *Negative adsorption:* Concentration of adsorbate is **lower at the surface** than in the bulk (e.g., very *dilute* $\text{KCl}$ solution shaken with blood charcoal — solvent $\text{H}_2\text{O}$ gets adsorbed preferentially, slightly raising bulk $\text{KCl}$ concentration!).

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 250" width="100%" role="img" aria-label="Comparison of adsorption on a solid surface like chalk dipped in ink versus uniform absorption into the bulk like a sponge soaked in water">
  <text x="390" y="23" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Adsorption (Surface Only) vs Absorption (Whole Bulk)</text>

  <!-- Left panel: Adsorption -->
  <rect x="20" y="38" width="355" height="198" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="197" y="60" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563EB">ADSORPTION — Like Chalk Dipped in Ink</text>
  <!-- Chalk cross-section -->
  <rect x="112" y="88" width="170" height="86" rx="12" fill="#E5E7EB" fill-opacity="0.45" stroke="currentColor" stroke-width="1.8"/>
  <text x="197" y="130" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">Clean White Interior</text>
  <text x="197" y="145" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">(bulk untouched by pigment)</text>
  <!-- Adsorbate dots ONLY on outer surface -->
  <circle cx="122" cy="82" r="5.5" fill="#2563EB"/><circle cx="144" cy="82" r="5.5" fill="#2563EB"/>
  <circle cx="166" cy="82" r="5.5" fill="#2563EB"/><circle cx="188" cy="82" r="5.5" fill="#2563EB"/>
  <circle cx="210" cy="82" r="5.5" fill="#2563EB"/><circle cx="232" cy="82" r="5.5" fill="#2563EB"/>
  <circle cx="254" cy="82" r="5.5" fill="#2563EB"/><circle cx="272" cy="82" r="5.5" fill="#2563EB"/>
  <circle cx="105" cy="105" r="5.5" fill="#2563EB"/><circle cx="105" cy="128" r="5.5" fill="#2563EB"/><circle cx="105" cy="151" r="5.5" fill="#2563EB"/>
  <circle cx="289" cy="105" r="5.5" fill="#2563EB"/><circle cx="289" cy="128" r="5.5" fill="#2563EB"/><circle cx="289" cy="151" r="5.5" fill="#2563EB"/>
  <circle cx="122" cy="180" r="5.5" fill="#2563EB"/><circle cx="144" cy="180" r="5.5" fill="#2563EB"/>
  <circle cx="166" cy="180" r="5.5" fill="#2563EB"/><circle cx="188" cy="180" r="5.5" fill="#2563EB"/>
  <circle cx="210" cy="180" r="5.5" fill="#2563EB"/><circle cx="232" cy="180" r="5.5" fill="#2563EB"/>
  <circle cx="254" cy="180" r="5.5" fill="#2563EB"/><circle cx="272" cy="180" r="5.5" fill="#2563EB"/>
  <text x="197" y="205" text-anchor="middle" font-size="10.2" fill="#2563EB" font-weight="600">High concentration on surface only</text>
  <text x="197" y="222" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">Example: silica gel + H₂O vapour, dye + charcoal</text>

  <!-- Right panel: Absorption -->
  <rect x="405" y="38" width="355" height="198" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="582" y="60" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F9D58">ABSORPTION — Like Sponge in Water</text>
  <!-- Sponge cross-section -->
  <rect x="497" y="88" width="170" height="86" rx="12" fill="#0F9D58" fill-opacity="0.18" stroke="currentColor" stroke-width="1.8"/>
  <!-- Dots evenly throughout bulk -->
  <circle cx="520" cy="105" r="5" fill="#0F9D58"/><circle cx="552" cy="105" r="5" fill="#0F9D58"/>
  <circle cx="584" cy="105" r="5" fill="#0F9D58"/><circle cx="616" cy="105" r="5" fill="#0F9D58"/><circle cx="646" cy="105" r="5" fill="#0F9D58"/>
  <circle cx="536" cy="131" r="5" fill="#0F9D58"/><circle cx="568" cy="131" r="5" fill="#0F9D58"/>
  <circle cx="600" cy="131" r="5" fill="#0F9D58"/><circle cx="632" cy="131" r="5" fill="#0F9D58"/>
  <circle cx="520" cy="157" r="5" fill="#0F9D58"/><circle cx="552" cy="157" r="5" fill="#0F9D58"/>
  <circle cx="584" cy="157" r="5" fill="#0F9D58"/><circle cx="616" cy="157" r="5" fill="#0F9D58"/><circle cx="646" cy="157" r="5" fill="#0F9D58"/>
  <text x="582" y="205" text-anchor="middle" font-size="10.2" fill="#0F9D58" font-weight="600">Uniform concentration throughout entire bulk</text>
  <text x="582" y="222" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">Example: anhydrous CaCl₂ + H₂O vapour</text>
</svg>

##### 2. Mechanism & Thermodynamics of Adsorption

Why does adsorption happen on its own?

1. **Surface force drops:** Unbalanced surface forces grab adsorbate molecules → **surface energy decreases** → heat is given out, so **$\Delta H < 0$ (exothermic)**.
2. **Freedom drops:** Gas molecules stop flying freely and settle on the surface → **$\Delta S < 0$**.
3. **Spontaneity test:**
   $$\Delta G = \Delta H - T\Delta S$$
   Since $-T\Delta S$ is **positive** (because $\Delta S < 0$), $\Delta G$ can only be **negative** when **$\Delta H$ is sufficiently negative** so that **$|\Delta H| > |T\Delta S|$**.
4. **Reaching adsorption equilibrium:** As more surface gets covered, fewer bare sites remain, so $\Delta H$ becomes less negative. Eventually $\Delta H = T\Delta S \implies \Delta G = 0$ — dynamic equilibrium (rate of adsorption = rate of desorption)!

##### 3. Physisorption vs Chemisorption

Compare every single property side by side (a favourite AMUEEE direct MCQ zone!):

- **Forces acting:**
  - *Physisorption:* Weak **van der Waals forces**.
  - *Chemisorption:* Strong **chemical bonds** (covalent or ionic).
- **Specificity:**
  - *Physisorption:* **Not specific** — virtually any gas sticks to any solid surface to some extent.
  - *Chemisorption:* **Highly specific** — occurs only if adsorbate and adsorbent can form a chemical bond (e.g., $\text{O}_2$ on metals forming oxides, $\text{H}_2$ on $\text{Ni/Pd/Pt}$ forming hydrides).
- **Reversibility:**
  - *Physisorption:* **Reversible** (raising $T$ or lowering $P$ releases the gas easily).
  - *Chemisorption:* Usually **irreversible** (strong bonds don't break cleanly on mere pressure drop).
- **Nature of gas:**
  - *Physisorption:* Depends strongly on **ease of liquefaction** (higher critical temperature $T_c$ → stronger van der Waals pulls → MORE adsorption!).
  - *Chemisorption:* Depends on **chemical reactivity**, NOT critical temperature.
- **Enthalpy of adsorption ($\Delta H$):**
  - *Physisorption:* Low, **$-20\text{ to }-40\text{ kJ mol}^{-1}$** (magnitude $20\text{–}40\text{ kJ mol}^{-1}$).
  - *Chemisorption:* High, **$-80\text{ to }-240\text{ kJ mol}^{-1}$** (magnitude $80\text{–}240\text{ kJ mol}^{-1}$).
- **Activation energy ($E_a$):**
  - *Physisorption:* **No appreciable $E_a$ needed** (fast even at low temperature).
  - *Chemisorption:* **High $E_a$ needed** — therefore called **activated adsorption**!
- **Number of layers:**
  - *Physisorption:* Forms **multimolecular layers** (stacks of gas molecules under high pressure).
  - *Chemisorption:* Forms **unimolecular layer (monolayer)** only!
- **Effect of temperature (at constant $P$ — Adsorption Isobar):**
  - *Physisorption:* **Decreases continuously** as $T$ rises (Le Chatelier's principle: exothermic process is suppressed by heating).
  - *Chemisorption:* **First increases** with $T$ (extra heat supplies $E_a$ to form chemical bonds!), reaches a **maximum**, and **then decreases** (at very high $T$, bonds break and desorption wins).
- **Effect of surface area:** Both **increase** with increasing surface area of adsorbent (finely powdered or porous solid adsorbs much more than one solid lump!).

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 280" width="100%" role="img" aria-label="Potential energy diagram comparing shallow physisorption well and deep chemisorption well with activation energy hump, alongside adsorption isobars showing extent of adsorption versus temperature">
  <defs>
    <marker id="u19t1-arr-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Physisorption vs Chemisorption: Energy Curve &amp; Temperature Isobars</text>

  <!-- Left panel: Potential Energy Curve -->
  <rect x="20" y="36" width="365" height="230" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="202" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Potential Energy vs Distance from Surface</text>
  <!-- Zero energy line & Axes -->
  <line x1="64" y1="240" x2="64" y2="70" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-1)"/>
  <line x1="64" y1="120" x2="365" y2="120" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#u19t1-arr-1)"/>
  <text x="58" y="75" text-anchor="end" font-size="9.5" font-weight="600" fill="currentColor">PE</text>
  <text x="58" y="123" text-anchor="end" font-size="9.5" fill="currentColor">0</text>
  <text x="366" y="133" text-anchor="end" font-size="9.2" fill="currentColor">Distance r</text>
  <!-- Physisorption shallow curve (blue) -->
  <path d="M 192 78 C 205 140, 226 152, 244 152 C 272 152, 300 124, 352 121" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <!-- Chemisorption deep curve with Ea hump (red) -->
  <path d="M 96 78 C 110 198, 128 220, 146 220 C 170 220, 184 95, 206 90 C 228 85, 250 116, 302 119" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <!-- Depth brackets -->
  <line x1="244" y1="120" x2="244" y2="152" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="2,2"/>
  <text x="250" y="143" font-size="9.2" font-weight="600" fill="#2563EB">ΔH ≈ −20 to −40</text>
  <text x="250" y="155" font-size="9" fill="#2563EB">kJ/mol (Physisorption)</text>
  <line x1="146" y1="120" x2="146" y2="220" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="2,2"/>
  <text x="152" y="210" font-size="9.2" font-weight="600" fill="#DC2626">ΔH ≈ −80 to −240</text>
  <text x="152" y="222" font-size="9" fill="#DC2626">kJ/mol (Chemisorption)</text>
  <!-- Ea arrow -->
  <line x1="206" y1="120" x2="206" y2="90" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="211" y="101" font-size="9.5" font-weight="700" fill="#0F9D58">Eₐ hump</text>
  <text x="146" y="246" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.8">Closer bond (short r)</text>
  <text x="275" y="246" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.8">Looser van der Waals (larger r)</text>

  <!-- Right panel: Isobars (x/m vs T at constant P) -->
  <rect x="400" y="36" width="360" height="230" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="580" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Adsorption Isobars (Constant P)</text>
  <!-- Mini top-left label: Physisorption vs Chemisorption -->
  <line x1="450" y1="230" x2="736" y2="230" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-1)"/>
  <line x1="450" y1="230" x2="450" y2="76" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-1)"/>
  <text x="740" y="234" font-size="10.5" font-weight="600" fill="currentColor">T</text>
  <text x="444" y="82" text-anchor="end" font-size="10.5" font-weight="600" fill="currentColor">x/m</text>
  <!-- Physisorption isobar: strictly falling -->
  <path d="M 456 90 Q 520 156, 720 206" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <text x="466" y="89" font-size="9.8" font-weight="700" fill="#2563EB">Physisorption (falls with T)</text>
  <!-- Chemisorption isobar: rises to peak then falls -->
  <path d="M 456 212 Q 535 122, 578 122 Q 625 122, 720 186" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <circle cx="578" cy="122" r="3.8" fill="#DC2626"/>
  <line x1="578" y1="122" x2="578" y2="230" stroke="#DC2626" stroke-width="1.1" stroke-dasharray="3,3"/>
  <text x="580" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">Peak (Eₐ supplied)</text>
  <text x="646" y="152" font-size="9.5" font-weight="600" fill="#DC2626">Chemisorption</text>
  <text x="578" y="247" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.8">Optimal T (then desorption wins)</text>
</svg>

##### 4. Factors Affecting Adsorption of Gases on Solids

1. **Nature of gas (Adsorbate):** For physisorption, gases that are **more easily liquefied** (higher critical temperature **$T_c$**) are adsorbed much more strongly! Standard order on $1\text{ g}$ of activated charcoal:
   $$\text{SO}_2\;(430\text{ K}) > \text{NH}_3\;(406\text{ K}) > \text{CO}_2\;(304\text{ K}) > \text{CH}_4\;(190\text{ K}) > \text{CO}\;(134\text{ K}) > \text{N}_2\;(126\text{ K}) > \text{H}_2\;(33\text{ K})$$
   (Why? Higher $T_c$ means stronger intermolecular van der Waals forces between gas molecules and the solid!)
2. **Nature and surface area of solid (Adsorbent):** Larger specific surface area ($\text{m}^2\text{ g}^{-1}$) → more adsorption! Porous/powdered solids (activated charcoal, silica gel, finely divided metals) have enormous surface areas.
3. **Pressure ($P$):** At constant $T$, increasing pressure squeezes more gas molecules onto the surface until saturation is reached.
4. **Temperature ($T$):** At constant $P$, physisorption falls steadily with rising $T$, while chemisorption rises to a peak then falls.

##### 5. Freundlich Adsorption Isotherm (The Core Equation!)

In 1909, **Freundlich** gave an empirical (experiment-based) formula relating the mass of gas adsorbed (**$x$**) per unit mass of adsorbent (**$m$**) to equilibrium pressure (**$P$**) at **constant temperature**:

$$\frac{x}{m} = kP^{1/n} \qquad (n > 1)$$

- **$k$ and $n$** are positive constants that depend on the nature of the gas, nature of the solid, and temperature ($T$).
- **Three Pressure Regimes (memorize this graph!):**
  1. **Low pressure:** $\frac{1}{n} = 1 \implies \frac{x}{m} = kP$ (straight-line increase; directly proportional to $P$).
  2. **Moderate (intermediate) pressure:** $0 < \frac{1}{n} < 1$ (typically $0.1\text{–}0.5$) $\implies \frac{x}{m} = kP^{1/n}$ (curved rise; rises slower than $P$).
  3. **High pressure (saturation):** $\frac{1}{n} = 0 \implies \frac{x}{m} = kP^0 = k$ (flat horizontal plateau — surface is full, so adding more pressure gives **zero** extra adsorption!).
- **Logarithmic straight-line form** (take $\log_{10}$ of both sides):
  $$\log_{10}\left(\frac{x}{m}\right) = \log_{10} k + \frac{1}{n}\log_{10} P$$
  Compare with $y = mx + c$:
  - **Slope** $= \frac{1}{n}$ (lies between $0$ and $1$!)
  - **$y$-intercept** $= \log_{10} k$
- **Effect of temperature on isotherm curves:** At constant $P$, a **lower temperature** curve sits **HIGHER** on a physisorption isotherm graph ($x/m$ at $195\text{ K} > 244\text{ K} > 273\text{ K}$)!
- **Limitation of Freundlich isotherm:** Purely empirical; fails at very high pressures (cannot mathematically predict the plateau smoothly from a single constant $n$). *Note:* Irving **Langmuir** later derived a theoretical equation assuming a **uniform monolayer** of localized chemisorption sites with dynamic equilibrium: $\theta = \frac{KP}{1+KP}$ (where $\theta$ is fraction of surface covered; at low $P$, $\theta \approx KP$, and at high $P$, $\theta \to 1$ naturally!).
- **Adsorption from solution phase:** Replace pressure $P$ by equilibrium molar concentration $C$:
  $$\frac{x}{m} = kC^{1/n} \quad \Longleftrightarrow \quad \log_{10}\left(\frac{x}{m}\right) = \log_{10} k + \frac{1}{n}\log_{10} C$$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 278" width="100%" role="img" aria-label="Freundlich adsorption isotherm showing curved x over m versus pressure P with three pressure regimes and lower-temperature curves sitting higher, alongside the linear log x over m versus log P plot">
  <defs>
    <marker id="u19t1-arr-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Freundlich Adsorption Isotherm: x/m = kP^(1/n)</text>

  <!-- Left panel: x/m vs P -->
  <rect x="20" y="36" width="375" height="228" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="207" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Direct Plot: x/m vs P (at 3 Temperatures)</text>
  <line x1="66" y1="226" x2="366" y2="226" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-2)"/>
  <line x1="66" y1="226" x2="66" y2="74" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-2)"/>
  <text x="370" y="230" font-size="10.5" font-weight="600" fill="currentColor">P</text>
  <text x="58" y="80" text-anchor="end" font-size="10.5" font-weight="600" fill="currentColor">x/m</text>
  <!-- Zone dividers -->
  <line x1="138" y1="84" x2="138" y2="226" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3,3"/>
  <line x1="258" y1="84" x2="258" y2="226" stroke="currentColor" stroke-opacity="0.3" stroke-dasharray="3,3"/>
  <text x="102" y="242" text-anchor="middle" font-size="8.8" fill="currentColor" opacity="0.85">Low P (1/n = 1)</text>
  <text x="198" y="242" text-anchor="middle" font-size="8.8" fill="currentColor" opacity="0.85">Mid P (0 &lt; 1/n &lt; 1)</text>
  <text x="312" y="242" text-anchor="middle" font-size="8.8" fill="currentColor" opacity="0.85">High P (1/n = 0)</text>
  <!-- Three isotherm curves (lower T higher!) -->
  <path d="M 66 226 L 116 142 Q 168 92, 258 92 L 352 92" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <text x="355" y="96" text-anchor="end" font-size="9.5" font-weight="700" fill="#0F9D58">195 K</text>
  <path d="M 66 226 L 122 162 Q 174 128, 258 128 L 352 128" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <text x="355" y="132" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563EB">244 K</text>
  <path d="M 66 226 L 130 182 Q 182 162, 258 162 L 352 162" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="355" y="166" text-anchor="end" font-size="9.5" font-weight="700" fill="#DC2626">273 K</text>
  <!-- Saturation annotation -->
  <text x="292" y="83" text-anchor="middle" font-size="9" font-weight="600" fill="#0F9D58">Saturation (x/m = const)</text>
  <text x="207" y="256" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.8">Physisorption: lower T gives HIGHER adsorption!</text>

  <!-- Right panel: log(x/m) vs log P -->
  <rect x="415" y="36" width="345" height="228" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="587" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Log–Log Plot: Straight Line Verification</text>
  <line x1="478" y1="226" x2="736" y2="226" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-2)"/>
  <line x1="478" y1="226" x2="478" y2="76" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-2)"/>
  <text x="738" y="242" text-anchor="end" font-size="10" font-weight="600" fill="currentColor">log₁₀ P</text>
  <text x="471" y="84" text-anchor="end" font-size="9.8" font-weight="600" fill="currentColor">log₁₀(x/m)</text>
  <!-- Straight line from y=184 at x=478 to y=96 at x=698 -->
  <line x1="478" y1="184" x2="698" y2="96" stroke="#2563EB" stroke-width="2.6"/>
  <circle cx="478" cy="184" r="4" fill="#DC2626"/>
  <text x="472" y="187" text-anchor="end" font-size="9.5" font-weight="700" fill="#DC2626">log k</text>
  <!-- Slope triangle -->
  <line x1="544" y1="158" x2="644" y2="158" stroke="#0F9D58" stroke-width="1.5" stroke-dasharray="4,2"/>
  <line x1="644" y1="158" x2="644" y2="118" stroke="#0F9D58" stroke-width="1.5" stroke-dasharray="4,2"/>
  <text x="594" y="171" text-anchor="middle" font-size="9.2" font-weight="600" fill="#0F9D58">Δ log P</text>
  <text x="650" y="142" font-size="9.2" font-weight="600" fill="#0F9D58">Δ log(x/m)</text>
  <text x="592" y="106" text-anchor="middle" font-size="10.2" font-weight="700" fill="#2563EB">Slope = 1/n (0 to 1)</text>
  <text x="587" y="256" text-anchor="middle" font-size="9.3" fill="currentColor" opacity="0.85">log₁₀(x/m) = log₁₀ k + (1/n) log₁₀ P</text>
</svg>

##### 6. Catalysis: Homogeneous, Heterogeneous, Promoters, Poisons & Autocatalysis

A **catalyst** speeds up (positive catalyst) or slows down (negative catalyst / inhibitor) a chemical reaction without itself undergoing permanent chemical change in mass or composition. It provides an **alternative pathway with lower activation energy ($E_a$)** — it does **NOT** alter $\Delta H$, $\Delta G$, or the equilibrium constant $K$!

- **Homogeneous catalysis:** Reactants and catalyst are in the **same phase** (all gas, or all aqueous solution).
  - Lead-chamber process: $2\text{SO}_2(g) + \text{O}_2(g) \xrightarrow{\text{NO}(g)} 2\text{SO}_3(g)$
  - Acid hydrolysis of ester: $\text{CH}_3\text{COOC}_2\text{H}_5(l) + \text{H}_2\text{O}(l) \xrightarrow{\text{HCl}(aq)} \text{CH}_3\text{COOH}(aq) + \text{C}_2\text{H}_5\text{OH}(aq)$
  - Inversion of cane sugar: $\text{C}_{12}\text{H}_{22}\text{O}_{11}(aq) + \text{H}_2\text{O}(l) \xrightarrow{\text{H}_2\text{SO}_4(aq)} \text{C}_6\text{H}_{12}\text{O}_6 + \text{C}_6\text{H}_{12}\text{O}_6$
- **Heterogeneous catalysis:** Reactants and catalyst are in **different phases** (commonly gas/liquid reactants over a solid catalyst!).
  - Haber's process: $\text{N}_2(g) + 3\text{H}_2(g) \xrightarrow{\text{Fe}(s),\;\text{Mo promoter}} 2\text{NH}_3(g)$
  - Contact process: $2\text{SO}_2(g) + \text{O}_2(g) \xrightarrow{\text{V}_2\text{O}_5(s)\text{ or }\text{Pt}(s)} 2\text{SO}_3(g)$
  - Ostwald's process: $4\text{NH}_3(g) + 5\text{O}_2(g) \xrightarrow{\text{Pt}(s)\text{ gauze}} 4\text{NO}(g) + 6\text{H}_2\text{O}(g)$
  - Hydrogenation of vegetable oil: $\text{Vegetable oil}(l) + \text{H}_2(g) \xrightarrow{\text{Ni}(s)} \text{Vanaspati ghee}(s)$
  - Deacon's process: $4\text{HCl}(g) + \text{O}_2(g) \xrightarrow{\text{CuCl}_2(s)} 2\text{Cl}_2(g) + 2\text{H}_2\text{O}(g)$
- **Promoters vs Poisons:**
  - *Promoter:* Substance that **increases** catalyst activity (e.g., **$\text{Mo}$** promotes **$\text{Fe}$** in Haber's process).
  - *Poison:* Substance that **decreases/destroys** catalyst activity by blocking active sites (e.g., **$\text{As}_2\text{O}_3$** poisons **$\text{Pt}$** in the Contact process; $\text{CO}$ or $\text{H}_2\text{S}$ poisons $\text{Fe}$ in Haber's).
- **Autocatalysis:** One of the **products itself** acts as a catalyst, making the reaction start slowly and then suddenly accelerate! Classic example: in the titration of oxalic acid with acidified $\text{KMnO}_4$, the initial colour fades slowly, but once **$\text{Mn}^{2+}$ ions** form, they **autocatalyse** the reaction so decolorization becomes rapid!

##### 7. Modern Adsorption Theory of Heterogeneous Catalysis (5 Steps!)

1. **Diffusion** of reactants to the solid catalyst's surface.
2. **Adsorption** (chemisorption) of reactant molecules onto active sites of the surface.
3. **Chemical reaction** on the catalyst surface forming an intermediate complex.
4. **Desorption** of product molecules off the surface (freeing active sites for the next cycle!).
5. **Diffusion** of product molecules away from the surface.

(This explains why **even a tiny amount of solid catalyst** can convert tonnes of reactants — active sites keep getting freed and reused! It also explains why *finely divided* solids work faster — more active sites — and why poisons shut it down — they refuse to desorb!)

##### 8. Activity, Selectivity & Shape-Selective Catalysis (Zeolites)

- **Activity:** The power of a catalyst to accelerate a reaction (some reactions speed up by $10^{10}$ times!). It depends on the **strength of chemisorption**: reactants must bind *moderately strongly* — strong enough to weaken bonds, **NOT so strongly** that products cannot detach! Activity of transition metals peaks in **Groups 7–9** (e.g., $\text{Fe, Co, Ni, Pt, Pd}$).
- **Selectivity:** The ability of a catalyst to steer the **same reactants** toward a **specific desired product**! Memorize the classic $\text{CO} + \text{H}_2$ trio:
  - $\text{CO}(g) + 3\text{H}_2(g) \xrightarrow{\text{Ni}} \text{CH}_4(g) + \text{H}_2\text{O}(g)$
  - $\text{CO}(g) + 2\text{H}_2(g) \xrightarrow{\text{Cu/ZnO}-\text{Cr}_2\text{O}_3} \text{CH}_3\text{OH}(g)$
  - $\text{CO}(g) + \text{H}_2(g) \xrightarrow{\text{Cu}} \text{HCHO}(g)$
- **Shape-selective catalysis (Zeolites):** Catalytic reaction depending on the **pore size** of the catalyst and the **size/shape** of reactant and product molecules. **Zeolites** are microporous, honeycomb-like **aluminosilicates** ($\text{Al}-\text{O}-\text{Si}$ 3D network; pore size $260\text{–}740\text{ pm}$). Famous industrial example: **ZSM-5** converts **alcohols directly into gasoline** (petrol/hydrocarbons) by dehydrating them inside its exact-sized cages!

##### 9. Enzyme Catalysis & Lock-and-Key Mechanism

**Enzymes** are complex nitrogenous biological polymers (proteins) that catalyse biochemical reactions in living organisms:

- **Key characteristics:**
  - *Extraordinary efficiency:* 1 enzyme molecule can transform up to a million reactant molecules per minute (speed-up by $10^8\text{ to }10^{20}$ times!).
  - *Highest specificity:* One enzyme catalyses only one specific reaction (e.g., **urease** hydrolyses urea, NOT methylurea!).
  - *Optimum temperature:* Works fastest around **$298\text{–}310\text{ K}$** (human body temperature **$37\,^\circ\text{C} = 310\text{ K}$**). Above this, enzymes **denature** and stop working!
  - *Optimum pH:* Most enzymes peak at **pH $5\text{–}7$** (slightly acidic to neutral).
  - *Activators / Coenzymes:* Vitamins (non-protein organic coenzymes) and metal ions ($\text{Na}^+, \text{Mn}^{2+}, \text{Co}^{2+}, \text{Cu}^{2+}$) boost enzyme activity; heavy-metal poisons inhibit enzymes.
- **Must-know enzyme reactions:**
  - **Invertase:** Sucrose $\xrightarrow{\text{invertase}}$ Glucose + Fructose
  - **Zymase:** Glucose $\xrightarrow{\text{zymase}}$ Ethanol ($2\text{C}_2\text{H}_5\text{OH}$) + $2\text{CO}_2$
  - **Diastase:** Starch $\xrightarrow{\text{diastase}}$ Maltose
  - **Maltase:** Maltose $\xrightarrow{\text{maltase}}$ Glucose
  - **Urease:** Urea ($\text{NH}_2\text{CONH}_2 + \text{H}_2\text{O}$) $\xrightarrow{\text{urease}}$ $2\text{NH}_3 + \text{CO}_2$
  - **Pepsin** (stomach) / **Trypsin** (intestine): Proteins $\to$ Peptides / Amino acids
- **Lock-and-Key Mechanism (Emil Fischer):**
  - **Step 1 (Binding):** Substrate **$\text{S}$** ("key") fits snugly into the uniquely shaped active cavity of enzyme **$\text{E}$** ("lock") to form an **enzyme–substrate complex ($\text{ES}$)**: $\text{E} + \text{S} \rightleftharpoons \text{ES}$ (fast and reversible).
  - **Step 2 (Decomposition):** $\text{ES}$ converts into products **$\text{P}$** and releases unchanged enzyme **$\text{E}$**: $\text{ES} \to \text{E} + \text{P}$ (rate-determining step).

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 238" width="100%" role="img" aria-label="Side by side diagrams of heterogeneous catalysis on a solid metal surface and the lock-and-key mechanism of enzyme catalysis">
  <defs>
    <marker id="u19t1-arr-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Heterogeneous Surface Catalysis &amp; Enzyme Lock-and-Key Model</text>

  <!-- Left panel: Heterogeneous catalysis -->
  <rect x="20" y="36" width="360" height="190" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="200" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Solid Catalyst Surface (Active Sites)</text>
  <!-- Metal slab -->
  <rect x="44" y="146" width="84" height="32" rx="4" fill="#64748B" fill-opacity="0.35" stroke="currentColor" stroke-width="1.4"/>
  <text x="86" y="166" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">Catalyst</text>
  <!-- Step 1: Adsorbing A and B -->
  <circle cx="66" cy="134" r="9" fill="#2563EB"/><text x="66" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">A</text>
  <circle cx="106" cy="134" r="9" fill="#0F9D58"/><text x="106" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">B</text>
  <text x="86" y="196" text-anchor="middle" font-size="9" fill="currentColor">1. Chemisorption</text>
  <!-- Arrow 1 -->
  <line x1="136" y1="158" x2="152" y2="158" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-3)"/>
  <!-- Step 2: Intermediate bond -->
  <rect x="158" y="146" width="84" height="32" rx="4" fill="#64748B" fill-opacity="0.35" stroke="currentColor" stroke-width="1.4"/>
  <line x1="192" y1="134" x2="208" y2="134" stroke="#DC2626" stroke-width="2.5"/>
  <circle cx="183" cy="134" r="9" fill="#2563EB"/><text x="183" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">A</text>
  <circle cx="217" cy="134" r="9" fill="#0F9D58"/><text x="217" y="138" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">B</text>
  <text x="200" y="196" text-anchor="middle" font-size="9" fill="currentColor">2. Surface reaction</text>
  <!-- Arrow 2 -->
  <line x1="250" y1="158" x2="266" y2="158" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-3)"/>
  <!-- Step 3: Desorption -->
  <rect x="272" y="146" width="84" height="32" rx="4" fill="#64748B" fill-opacity="0.35" stroke="currentColor" stroke-width="1.4"/>
  <line x1="305" y1="100" x2="323" y2="100" stroke="#DC2626" stroke-width="2.5"/>
  <circle cx="297" cy="100" r="9" fill="#2563EB"/><text x="297" y="104" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">A</text>
  <circle cx="331" cy="100" r="9" fill="#0F9D58"/><text x="331" y="104" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">B</text>
  <line x1="314" y1="138" x2="314" y2="117" stroke="#DC2626" stroke-width="1.5" marker-end="url(#u19t1-arr-3)"/>
  <text x="314" y="196" text-anchor="middle" font-size="9" fill="currentColor">3. Desorption (site free!)</text>
  <text x="200" y="214" text-anchor="middle" font-size="8.8" fill="currentColor" opacity="0.8">Example: Haber's Fe(s) + Mo promoter; Contact V₂O₅(s)</text>

  <!-- Right panel: Lock and Key -->
  <rect x="400" y="36" width="360" height="190" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="580" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">Enzyme Lock-and-Key Mechanism</text>
  <!-- Enzyme 1 with triangular notch -->
  <path d="M 424 114 L 478 114 L 478 134 L 458 148 L 478 162 L 478 180 L 424 180 Z" fill="#0F9D58" fill-opacity="0.25" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="444" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">E</text>
  <!-- Substrate key approaching -->
  <polygon points="488,148 508,134 508,162" fill="#DC2626" fill-opacity="0.85"/>
  <text x="502" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">S (key)</text>
  <text x="462" y="198" text-anchor="middle" font-size="8.9" fill="currentColor">E + S</text>
  <!-- Arrow -->
  <line x1="520" y1="148" x2="536" y2="148" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-3)"/>
  <!-- ES Complex -->
  <path d="M 544 114 L 598 114 L 598 134 L 578 148 L 598 162 L 598 180 L 544 180 Z" fill="#0F9D58" fill-opacity="0.25" stroke="#0F9D58" stroke-width="1.8"/>
  <polygon points="578,148 598,134 598,162" fill="#DC2626" fill-opacity="0.85"/>
  <text x="564" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">ES</text>
  <text x="572" y="198" text-anchor="middle" font-size="8.9" fill="currentColor">Complex</text>
  <!-- Arrow -->
  <line x1="608" y1="148" x2="624" y2="148" stroke="currentColor" stroke-width="1.5" marker-end="url(#u19t1-arr-3)"/>
  <!-- Regenerated E + split Products P -->
  <path d="M 634 114 L 686 114 L 686 134 L 666 148 L 686 162 L 686 180 L 634 180 Z" fill="#0F9D58" fill-opacity="0.25" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="653" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">E</text>
  <polygon points="700,132 720,120 720,142" fill="#2563EB" fill-opacity="0.85"/>
  <polygon points="700,164 720,152 720,174" fill="#F59E0B" fill-opacity="0.9"/>
  <text x="729" y="136" font-size="9" font-weight="700" fill="#2563EB">P₁</text>
  <text x="729" y="168" font-size="9" font-weight="700" fill="#D97706">P₂</text>
  <text x="688" y="198" text-anchor="middle" font-size="8.9" fill="currentColor">E + P (unchanged!)</text>
  <text x="580" y="214" text-anchor="middle" font-size="8.8" fill="currentColor" opacity="0.8">Optimum: T = 298–310 K, pH = 5–7</text>
</svg>

#### Symbols & Conditions

- **$x$:** Mass of adsorbate (gas or solute) adsorbed (usually in $\text{g}$ or $\text{mg}$).
- **$m$:** Mass of solid adsorbent (usually in $\text{g}$).
- **$x/m$:** Extent of adsorption (dimensionless if same units, e.g., $\text{g gas per g solid}$).
- **$P$:** Equilibrium pressure of gas ($\text{atm}$, $\text{bar}$, $\text{mmHg}$, or $\text{torr}$); replaced by **$C$** ($\text{mol L}^{-1}$) for adsorption from solution.
- **$k, n$:** Freundlich constants depending on gas, solid, and $T$; valid range in mid-pressure region is **$n > 1 \implies 0 < 1/n < 1$**.
- **$T_c$:** Critical temperature of a gas (in $\text{K}$); higher $T_c$ = more easily liquefiable = greater physisorption.
- **$\theta$ (Langmuir):** Fraction of monolayer surface sites covered ($0 \le \theta \le 1$), $\theta = \frac{KP}{1+KP}$.
- **$\Delta H, \Delta S, \Delta G$:** Always $\Delta H < 0$ and $\Delta S < 0$ for spontaneous adsorption; $\Delta G < 0$ requires $|\Delta H| > |T\Delta S|$.
- **Surface area from monolayer adsorption:** If $N$ molecules each of cross-sectional area $a$ cover $1\text{ g}$ of solid in a tight monolayer, specific surface area $S = N \cdot a$ (use $N = n_{\text{ads}} \times N_A$ with $N_A = 6.022 \times 10^{23}\text{ mol}^{-1}$!).

#### Common Mistakes & Traps

- **Trap 1 — Saying "$\Delta S > 0$" for adsorption:** Wrong! Gas molecules get *immobilized* on the surface, so randomness **decreases** ($\Delta S < 0$). That is why adsorption MUST be exothermic ($\Delta H < 0$) to stay spontaneous!
- **Trap 2 — Confusing the slope of the Freundlich log plot:** The slope of $\log(x/m)$ vs $\log P$ is **$1/n$**, NOT $n$! And because $n > 1$, the slope $1/n$ is ALWAYS between **$0$ and $1$** (never $> 1$ in the moderate pressure region).
- **Trap 3 — Writing chemisorption falls continuously with $T$:** Only **physisorption** falls monotonically with $T$. **Chemisorption** first **increases** (needs $E_a$!), hits a maximum, and only then decreases!
- **Trap 4 — Thinking higher $P$ always increases $x/m$:** At **high pressure** (saturation), all surface sites are occupied, so $1/n = 0$ and $x/m$ becomes **constant**!
- **Trap 5 — Mixing up Freundlich isotherms at different temperatures:** On an $x/m$ vs $P$ plot for physisorption, the **LOWEST temperature** curve is at the **TOP** (more gas sticks when it's cold!).
- **Trap 6 — Saying a catalyst changes $\Delta H$ or $K_{\text{eq}}$:** Never! A catalyst only lowers $E_a$ for **both** forward and backward reactions by the same amount, so it speeds up reaching equilibrium without shifting the equilibrium position.
- **Trap 7 — Calling $\text{As}_2\text{O}_3$ a promoter or $\text{Mo}$ a poison:** Exact opposite! **$\text{Mo}$** = **promoter** (Haber's $\text{Fe}$); **$\text{As}_2\text{O}_3$** = **poison** (Contact process $\text{Pt}$).
- **Trap 8 — Mixing up `Invertase` and `Zymase`:** **Invertase** turns sucrose $\to$ glucose + fructose; **Zymase** turns glucose $\to$ ethanol + $\text{CO}_2$.

#### Speed Shortcuts

- **Gas adsorption order flashcard:** *"Easy to liquefy = Easy to stick!"* Highest $T_c$ wins: **$\text{SO}_2 > \text{NH}_3 > \text{CO}_2 > \text{CH}_4 > \text{CO} > \text{N}_2 > \text{H}_2$**.
- **Two-point Freundlich ratio shortcut:** Eliminates $k$ in 2 seconds!
  $$\frac{(x/m)_2}{(x/m)_1} = \left(\frac{P_2}{P_1}\right)^{1/n} \quad \text{and} \quad \frac{1}{n} = \frac{\log_{10}[(x/m)_2/(x/m)_1]}{\log_{10}(P_2/P_1)}$$
- **Log-plot instant read:** Given $\log_{10}(x/m) = 0.5\log_{10} P + 0.3010$, immediately read $1/n = 0.5 \implies n = 2$, and $\log_{10} k = 0.3010 \implies k = 10^{0.3010} = 2$!
- **Layer rule:** **P**hysisorption = **P**iles of layers (multilayer); **C**hemisorption = **C**omplete single coat (monolayer).
- **$\text{CO} + \text{H}_2$ selectivity mnemonic:** **$\text{Ni} \to \text{CH}_4$** (most reduced, $3\text{H}_2$), **$\text{Cu/ZnO}-\text{Cr}_2\text{O}_3 \to \text{CH}_3\text{OH}$** ($2\text{H}_2$), **$\text{Cu} \to \text{HCHO}$** ($1\text{H}_2$). Notice $3, 2, 1$ molecules of $\text{H}_2$!
- **Starch-to-ethanol chain:** Starch $\xrightarrow{\text{diastase}}$ Maltose $\xrightarrow{\text{maltase}}$ Glucose $\xrightarrow{\text{zymase}}$ Ethanol + $\text{CO}_2$.

---

### Solved Examples (Topic 19.1 — 5 Questions)

#### Example 1 (Beginner — Physisorption vs Chemisorption & Temperature)
A gas $\text{X}$ is adsorbed on a solid metal surface with an enthalpy of adsorption $\Delta H = -190\text{ kJ mol}^{-1}$. On raising the temperature from $300\text{ K}$ to $500\text{ K}$ at constant pressure, the amount of gas adsorbed first increases and then decreases. Identify the type of adsorption, number of layers formed, and reversibility.

**Solution:**
- **Enthalpy check:** $|\Delta H| = 190\text{ kJ mol}^{-1}$ falls right inside the **$80\text{–}240\text{ kJ mol}^{-1}$** range (far stronger than van der Waals forces of $20\text{–}40\text{ kJ mol}^{-1}$).
- **Isobar check:** Rising to a peak and then falling with increasing temperature is the signature of **activated adsorption** (initial heating supplies the activation energy $E_a$!).
- **Conclusion:** The process is **chemisorption**, forms a **unimolecular layer (monolayer)**, is **highly specific**, and is generally **irreversible**.

#### Example 2 (Beginner — Freundlich Parameters from a Linear Plot)
A plot of $\log_{10}(x/m)$ versus $\log_{10} P$ for the adsorption of a gas on activated charcoal gives a straight line with intercept $0.3010$ and an angle of inclination of $45^\circ$ with the $\log_{10} P$ axis. Write the Freundlich equation and find $x/m$ when $P = 4\text{ atm}$.

**Solution:**
- Compare $\log_{10}(x/m) = \frac{1}{n}\log_{10} P + \log_{10} k$ with $y = mx + c$.
- **Slope:** $\frac{1}{n} = \tan 45^\circ = 1 \implies n = 1$ (low-pressure limit!).
- **Intercept:** $\log_{10} k = 0.3010 \implies k = 10^{0.3010} = 2$.
- **Freundlich equation:** $\frac{x}{m} = 2P^{1} = 2P$.
- At $P = 4\text{ atm}$:
  $$\frac{x}{m} = 2 \times 4 = \mathbf{8}$$

#### Example 3 (Intermediate — Finding $x/m$ with Fractional $1/n$)
For the adsorption of $\text{CO}_2$ on charcoal at $273\text{ K}$, Freundlich constants are $k = 0.40$ and $n = 2$ (when $P$ is in $\text{bar}$ and $x/m$ is in $\text{g gas}/\text{g charcoal}$). What mass of $\text{CO}_2$ is adsorbed by $5.0\text{ g}$ of charcoal at $P = 9.0\text{ bar}$?

**Solution:**
- Apply $\frac{x}{m} = kP^{1/n}$:
  $$\frac{x}{m} = 0.40 \times (9.0)^{1/2} = 0.40 \times 3.0 = 1.20\text{ g CO}_2/\text{g charcoal}$$
- Total mass adsorbed by $m = 5.0\text{ g}$ charcoal:
  $$x = 1.20 \times 5.0 = \mathbf{6.0\text{ g}}$$

#### Example 4 (Intermediate — Two-Point Freundlich Ratio & Solution Adsorption)
When $10\text{ g}$ of charcoal is shaken with $100\text{ mL}$ of acetic acid solution, $x = 1.0\text{ g}$ is adsorbed at equilibrium concentration $C_1 = 0.2\text{ M}$ and $x = 2.0\text{ g}$ is adsorbed at $C_2 = 0.8\text{ M}$. Find the Freundlich exponent $n$ and the value of $k$ (in $\text{g g}^{-1}\text{ M}^{-1/n}$).

**Solution:**
- Calculate $(x/m)_1 = 1.0/10 = 0.10$ and $(x/m)_2 = 2.0/10 = 0.20$.
- Divide the two Freundlich equations:
  $$\frac{(x/m)_2}{(x/m)_1} = \left(\frac{C_2}{C_1}\right)^{1/n} \implies \frac{0.20}{0.10} = \left(\frac{0.8}{0.2}\right)^{1/n} \implies 2 = 4^{1/n} = 2^{2/n}$$
- Equate exponents: $\frac{2}{n} = 1 \implies \mathbf{n = 2}$ (so $\frac{1}{n} = 0.5$).
- Substitute back to find $k$:
  $$0.10 = k(0.2)^{1/2} \implies k = \frac{0.10}{\sqrt{0.2}} = \frac{0.10}{0.4472} \approx \mathbf{0.224}$$

#### Example 5 (AMUEEE-Level — Surface Area from Monolayer Adsorption)
$1.0\text{ g}$ of activated charcoal adsorbs $2.24\text{ mL}$ of $\text{N}_2$ gas (measured at STP, molar volume $= 22.4\text{ L mol}^{-1}$) to form a complete unimolecular layer. If each $\text{N}_2$ molecule occupies a cross-sectional area of $1.6 \times 10^{-19}\text{ m}^2$, calculate the specific surface area of the charcoal in $\text{m}^2\text{ g}^{-1}$. ($N_A = 6.0 \times 10^{23}\text{ mol}^{-1}$)

**Solution:**
- **Step 1 (Moles of $\text{N}_2$):**
  $$n_{\text{N}_2} = \frac{2.24 \times 10^{-3}\text{ L}}{22.4\text{ L mol}^{-1}} = 1.0 \times 10^{-4}\text{ mol}$$
- **Step 2 (Number of $\text{N}_2$ molecules):**
  $$N = n_{\text{N}_2} \times N_A = (1.0 \times 10^{-4})(6.0 \times 10^{23}) = 6.0 \times 10^{19}\text{ molecules}$$
- **Step 3 (Total monolayer surface area per gram):**
  $$S = N \times a = (6.0 \times 10^{19})(1.6 \times 10^{-19}\text{ m}^2) = \mathbf{9.6\text{ m}^2\text{ g}^{-1}}$$

---

### "Try These" (Topic 19.1 — 15 Questions)

1. **[AMUEEE/JEE Pattern Practice]** Which of the following statements is INCORRECT regarding physisorption?
a) It arises due to weak van der Waals forces between adsorbate and adsorbent
b) It is highly specific and always forms a unimolecular layer
c) Its enthalpy of adsorption lies in the range $-20\text{ to }-40\text{ kJ mol}^{-1}$
d) It is reversible and decreases with increase in temperature at constant pressure

2. **[AMUEEE/JEE Pattern Practice]** According to the Freundlich adsorption isotherm, a straight line is obtained by plotting $\log_{10}(x/m)$ on the $y$-axis against $\log_{10} P$ on the $x$-axis. Its slope and $y$-intercept are respectively:
a) $n$ and $k$
b) $k$ and $1/n$
c) $1/n$ and $\log_{10} k$
d) $\log_{10} k$ and $1/n$

3. **[AMUEEE/JEE Pattern Practice]** The critical temperatures ($T_c$) of $\text{SO}_2$, $\text{NH}_3$, $\text{CO}_2$, and $\text{H}_2$ are $430\text{ K}$, $406\text{ K}$, $304\text{ K}$, and $33\text{ K}$ respectively. Which order correctly represents the extent of their physisorption on $1\text{ g}$ of activated charcoal under identical conditions?
a) $\text{SO}_2 > \text{NH}_3 > \text{CO}_2 > \text{H}_2$
b) $\text{H}_2 > \text{CO}_2 > \text{NH}_3 > \text{SO}_2$
c) $\text{NH}_3 > \text{SO}_2 > \text{CO}_2 > \text{H}_2$
d) $\text{CO}_2 > \text{SO}_2 > \text{NH}_3 > \text{H}_2$

4. **[AMUEEE/JEE Pattern Practice]** Synthesis gas ($\text{CO} + \text{H}_2$) produces $\text{CH}_4$, $\text{CH}_3\text{OH}$, and $\text{HCHO}$ when passed over three different solid catalysts $X$, $Y$, and $Z$ respectively. Catalysts $X$, $Y$, and $Z$ are:
a) $\text{Cu}$, $\text{Ni}$, $\text{Cu/ZnO}-\text{Cr}_2\text{O}_3$
b) $\text{Cu/ZnO}-\text{Cr}_2\text{O}_3$, $\text{Cu}$, $\text{Ni}$
c) $\text{Ni}$, $\text{Cu}$, $\text{Cu/ZnO}-\text{Cr}_2\text{O}_3$
d) $\text{Ni}$, $\text{Cu/ZnO}-\text{Cr}_2\text{O}_3$, $\text{Cu}$

5. **[AMUEEE/JEE Pattern Practice]** For a gas obeying Freundlich isotherm $\frac{x}{m} = kP^{1/n}$ with $k = 0.25$ and $n = 3$, the mass of gas adsorbed by $4.0\text{ g}$ of adsorbent at $P = 27\text{ bar}$ is:
a) $1.0\text{ g}$
b) $3.0\text{ g}$
c) $0.75\text{ g}$
d) $9.0\text{ g}$

6. **[Practice Question]** For a spontaneous adsorption of a gas onto a solid surface at constant temperature and pressure, the correct signs of $\Delta H$, $\Delta S$, and $\Delta G$ are:
a) $\Delta H > 0,\;\Delta S > 0,\;\Delta G < 0$
b) $\Delta H < 0,\;\Delta S > 0,\;\Delta G < 0$
c) $\Delta H < 0,\;\Delta S < 0,\;\Delta G < 0$
d) $\Delta H > 0,\;\Delta S < 0,\;\Delta G > 0$

7. **[Practice Question]** Which shape-selective zeolite catalyst is widely used in the petrochemical industry to convert alcohols directly into gasoline (petrol)?
a) ZSM-5
b) Raney Ni
c) $\text{V}_2\text{O}_5$
d) $\text{CuCl}_2$

8. **[Practice Question]** Why does the adsorption isobar of chemisorption first rise with increasing temperature before falling at higher temperatures?
a) Surface area suddenly doubles when heated
b) van der Waals forces grow stronger at moderate temperatures
c) Chemisorption changes from exothermic to endothermic at low temperatures
d) Initial heat supplies the required activation energy ($E_a$) to form chemical bonds, and at high $T$ desorption dominates

9. **[Practice Question]** Which of the following industrial or laboratory reactions is an example of **homogeneous catalysis**?
a) $\text{N}_2(g) + 3\text{H}_2(g) \xrightarrow{\text{Fe}(s)} 2\text{NH}_3(g)$
b) $2\text{SO}_2(g) + \text{O}_2(g) \xrightarrow{\text{NO}(g)} 2\text{SO}_3(g)$
c) $2\text{SO}_2(g) + \text{O}_2(g) \xrightarrow{\text{V}_2\text{O}_5(s)} 2\text{SO}_3(g)$
d) $4\text{NH}_3(g) + 5\text{O}_2(g) \xrightarrow{\text{Pt}(s)} 4\text{NO}(g) + 6\text{H}_2\text{O}(g)$

10. **[Practice Question]** In Haber's synthesis of $\text{NH}_3$ and the Contact process for $\text{SO}_3$, the **promoter** for $\text{Fe}$ and the **poison** for $\text{Pt}$ are respectively:
a) $\text{As}_2\text{O}_3$ and $\text{Mo}$
b) $\text{V}_2\text{O}_5$ and $\text{Ni}$
c) $\text{Mo}$ and $\text{As}_2\text{O}_3$
d) $\text{H}_2\text{S}$ and $\text{Cu}$

11. **[Practice Question]** Which enzyme specifically catalyses the conversion of cane sugar (sucrose) into glucose and fructose?
a) Zymase
b) Diastase
c) Urease
d) Invertase

12. **[Practice Question]** At very **high pressure** (saturation limit), the value of $1/n$ in the Freundlich equation $\frac{x}{m} = kP^{1/n}$ approaches:
a) $0$, making $x/m$ independent of pressure
b) $1$, making $x/m$ directly proportional to pressure
c) $\infty$, making adsorption infinitely large
d) $-1$, making $x/m$ inversely proportional to pressure

13. **[Practice Question]** Which quantity is actually altered when a solid catalyst is introduced into a reversible reaction?
a) Enthalpy change ($\Delta H$) of the reaction
b) Activation energy ($E_a$) of both forward and reverse pathways
c) Equilibrium constant ($K_c$) of the reaction
d) Standard Gibbs free energy change ($\Delta G^\circ$)

14. **[Practice Question]** On doubling the equilibrium pressure of a gas from $2\text{ atm}$ to $4\text{ atm}$ (within the moderate-pressure Freundlich regime), the mass adsorbed per gram of solid increases by a factor of $2^{1/4}$. The value of $n$ is:
a) $1/4$
b) $2$
c) $1/2$
d) $4$

15. **[Practice Question]** The process of adsorption of hydrogen gas onto the surface of solid palladium ($\text{Pd}$) metal is specifically known as:
a) Occlusion
b) Peptization
c) Dialysis
d) Demulsification

#### Answer Key (Topic 19.1)

1. b
2. c
3. a
4. d
5. b
6. c
7. a
8. d
9. b
10. c
11. d
12. a
13. b
14. d
15. a

#### Step-by-Step Solutions (Topic 19.1)

1. **b:** Physisorption is **non-specific** and forms **multimolecular layers** at high pressure. Specificity and unimolecular layers characterize *chemisorption*.
2. **c:** Taking $\log_{10}$ of $\frac{x}{m} = kP^{1/n}$ yields $\log_{10}(x/m) = \frac{1}{n}\log_{10} P + \log_{10} k$. Comparing with $y = mx + c$, slope $= 1/n$ and $y$-intercept $= \log_{10} k$.
3. **a:** Physisorption increases with ease of liquefaction of a gas, i.e., higher critical temperature $T_c$. Since $430 > 406 > 304 > 33\text{ K}$, the order is $\text{SO}_2 > \text{NH}_3 > \text{CO}_2 > \text{H}_2$.
4. **d:** Classic catalyst selectivity: $\text{Ni}$ yields $\text{CH}_4$, $\text{Cu/ZnO}-\text{Cr}_2\text{O}_3$ yields $\text{CH}_3\text{OH}$, and $\text{Cu}$ yields $\text{HCHO}$.
5. **b:** $\frac{x}{m} = 0.25 \times (27)^{1/3} = 0.25 \times 3 = 0.75\text{ g g}^{-1}$. For $m = 4.0\text{ g}$, $x = 0.75 \times 4.0 = 3.0\text{ g}$.
6. **c:** Adsorption lowers surface energy ($\Delta H < 0$, exothermic), restricts molecular freedom ($\Delta S < 0$), and occurs spontaneously when $\Delta G = \Delta H - T\Delta S < 0$ (requires $|\Delta H| > |T\Delta S|$).
7. **a:** **ZSM-5** is a microporous aluminosilicate zeolite whose exact pore dimensions enable shape-selective dehydration of alcohols into gasoline hydrocarbons.
8. **d:** Chemisorption needs appreciable activation energy ($E_a$, "activated adsorption"), so moderate heating speeds bond formation and raises $x/m$; past the peak, exothermic bond breaking/desorption lowers $x/m$.
9. **b:** In the lead-chamber process, reactants ($\text{SO}_2, \text{O}_2$) and catalyst ($\text{NO}$) are ALL gases (single phase) — **homogeneous catalysis**. Options a, c, and d use solid catalysts with gaseous reactants (heterogeneous).
10. **c:** **$\text{Mo}$** (molybdenum) promotes the iron catalyst in Haber's process, while **$\text{As}_2\text{O}_3$** (arsenic oxide) strongly poisons the platinum catalyst in the Contact process.
11. **d:** **Invertase** hydrolyses sucrose into glucose + fructose. (Zymase converts glucose to ethanol; diastase turns starch to maltose; urease hydrolyses urea.)
12. **a:** When the adsorbent surface is completely saturated at high $P$, $x/m$ reaches a constant plateau independent of $P$, corresponding to $1/n = 0$ ($P^0 = 1$).
13. **b:** A catalyst lowers the activation energy ($E_a$) of both forward and backward directions equally via an alternative mechanism. It leaves $\Delta H$, $\Delta G^\circ$, and $K_c$ strictly unchanged.
14. **d:** Using $\frac{(x/m)_2}{(x/m)_1} = \left(\frac{P_2}{P_1}\right)^{1/n}$, we get $2^{1/4} = \left(\frac{4}{2}\right)^{1/n} = 2^{1/n} \implies \frac{1}{n} = \frac{1}{4} \implies n = 4$.
15. **a:** Adsorption of gases onto solid metal surfaces (especially $\text{H}_2$ on $\text{Pd/Pt}$) is termed **occlusion**.

---

## Topic 19.2: Colloidal State and Emulsions

#### Ground-Zero Foundation (Class 8–10 Refresher)

- **Three kinds of mixtures (zooming in with a microscope):**
  1. **True solution:** Sugar completely dissolved in water. Particles are tiny single molecules/ions ($< 1\text{ nm}$). Clear, transparent, passes through ordinary *and* fine filter paper, never settles!
  2. **Suspension:** Chalk powder or mud stirred in water. Particles are huge clumps ($> 1000\text{ nm}$). Cloudy, visible to the naked eye, blocked by ordinary filter paper, settles quickly under gravity!
  3. **Colloid (the "in-between" hero!):** Milk, fog, smoke, blood, paint! Particles are **$1\text{–}1000\text{ nm}$** — big enough to scatter light, small enough to stay floating without settling! *(Note: $1\text{ nm} = 10^{-9}\text{ m} = 10\text{ \AA}$; so $1\text{–}1000\text{ nm} = 10^{-9}\text{–}10^{-6}\text{ m} = 10\text{–}10^4\text{ \AA}$.)*
- **Dispersed phase & Dispersion medium:** Just like "solute" and "solvent" in a true solution, a colloid is a **heterogeneous** two-phase system:
  - **Dispersed phase** = the suspended particles (smaller part, like fat droplets in milk).
  - **Dispersion medium** = the continuous background liquid/solid/gas (larger part, like water in milk).
- **Hydrophilic vs Hydrophobic:** *Hydro* = water; *philic* = loving; *phobic* = fearing (hating)! Think of sugar/salt (water-loving) vs cooking oil (water-fearing).
- **Charge & Valency (recap):** Opposite charges attract ($+$ pulls $-$); like charges repel ($+$ pushes $+$ away). The **valency** of $\text{Na}^+$, $\text{Ba}^{2+}$, $\text{Al}^{3+}$ is $1, 2, 3$; of $\text{Cl}^-$, $\text{SO}_4^{2-}$, $\text{PO}_4^{3-}$, $[\text{Fe(CN)}_6]^{4-}$ is $1, 2, 3, 4$.

#### Everyday Intuition

- **Car headlights in fog (Tyndall effect):** Shine a torch through clean air — you don't see the beam in mid-air. Now step outside on a **foggy winter morning** and switch on car headlights — you instantly see a bright, glowing **cone of light** slicing through the mist! Tiny water droplets ($1\text{–}1000\text{ nm}$) in fog **scatter** the light straight into your eyes. Same magic happens with a sunbeam streaming into a dusty room!
- **Dust dancing in a sunbeam (Brownian motion):** Look closely at a sunlit dust speck — it jitters wildly in a drunken **zigzag** path! Why? Invisible air molecules keep smacking it unevenly from all sides like a beach ball bounced by a crowd. In a colloid, this constant kick-boxing prevents heavy particles from sinking to the bottom!
- **Soap washing grease off a plate (Micelles):** Plain water rolls right off oily fingers because water and oil refuse to mix. Soap molecules have two personalities — a **water-loving head** and an **oil-loving tail**. When you add enough soap, hundreds of soap molecules team up into a tiny ball (**micelle**) with all tails plunged *inside* the grease drop and all heads smiling *outward* toward the water — lifting the grease clean away!
- **Milk vs Butter (O/W vs W/O Emulsions):** Stir a splash of water into **milk** — it mixes effortlessly, because milk is tiny oil/fat droplets swimming inside a **water pool (O/W)**! Now stir water into **butter** — the water just rolls off, because butter is tiny water droplets trapped inside a **solidified oil/fat pool (W/O)**!

#### Step-by-Step Concept Mechanism

##### 1. Particle Size Scale & The Eight Types of Colloids

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 198" width="100%" role="img" aria-label="Horizontal particle size scale comparing true solutions under 1 nm, colloids between 1 and 1000 nm, and suspensions above 1000 nm">
  <text x="390" y="23" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Particle Size Comparison: True Solution vs Colloid vs Suspension</text>

  <!-- True solution box -->
  <rect x="24" y="42" width="222" height="140" rx="10" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.6"/>
  <text x="135" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563EB">True Solution</text>
  <text x="135" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">&lt; 1 nm (&lt; 10 Å)</text>
  <circle cx="96" cy="108" r="2.2" fill="#2563EB"/><circle cx="116" cy="104" r="2.2" fill="#2563EB"/>
  <circle cx="136" cy="112" r="2.2" fill="#2563EB"/><circle cx="158" cy="105" r="2.2" fill="#2563EB"/>
  <circle cx="174" cy="114" r="2.2" fill="#2563EB"/>
  <text x="135" y="136" text-anchor="middle" font-size="9.5" fill="currentColor">Homogeneous • No Tyndall effect</text>
  <text x="135" y="151" text-anchor="middle" font-size="9.5" fill="currentColor">Passes filter &amp; parchment</text>
  <text x="135" y="168" text-anchor="middle" font-size="9.5" font-weight="600" fill="#2563EB">e.g., NaCl in water, sugar syrup</text>

  <!-- Colloid box -->
  <rect x="266" y="42" width="248" height="140" rx="10" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="2"/>
  <text x="390" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F9D58">Colloidal Solution (Sol)</text>
  <text x="390" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">1 – 1000 nm (10 – 10⁴ Å)</text>
  <circle cx="336" cy="108" r="6" fill="#0F9D58"/><circle cx="370" cy="104" r="7" fill="#0F9D58"/>
  <circle cx="406" cy="110" r="5.5" fill="#0F9D58"/><circle cx="442" cy="106" r="6.5" fill="#0F9D58"/>
  <text x="390" y="136" text-anchor="middle" font-size="9.5" fill="currentColor">Heterogeneous • Shows Tyndall effect</text>
  <text x="390" y="151" text-anchor="middle" font-size="9.5" fill="currentColor">Passes filter; blocked by parchment</text>
  <text x="390" y="168" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0F9D58">e.g., milk, fog, blood, gold sol</text>

  <!-- Suspension box -->
  <rect x="534" y="42" width="222" height="140" rx="10" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.6"/>
  <text x="645" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">Suspension</text>
  <text x="645" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">&gt; 1000 nm (&gt; 10⁴ Å)</text>
  <circle cx="602" cy="108" r="12" fill="#DC2626" fill-opacity="0.8"/>
  <circle cx="645" cy="109" r="13.5" fill="#DC2626" fill-opacity="0.8"/>
  <circle cx="690" cy="107" r="11.5" fill="#DC2626" fill-opacity="0.8"/>
  <text x="645" y="136" text-anchor="middle" font-size="9.5" fill="currentColor">Heterogeneous • Settles on standing</text>
  <text x="645" y="151" text-anchor="middle" font-size="9.5" fill="currentColor">Blocked by ordinary filter paper</text>
  <text x="645" y="168" text-anchor="middle" font-size="9.5" font-weight="600" fill="#DC2626">e.g., muddy water, chalk in water</text>
</svg>

Because each phase can be solid, liquid, or gas, there are $3 \times 3 = 9$ combinations — **minus one**! Two gases ALWAYS mix uniformly to form a **homogeneous true solution**, NEVER a colloid. Thus there are exactly **8 types of colloidal systems**:

- **Solid sol** (Solid in Solid): coloured/ruby glass, gemstones, alloys.
- **Sol** (Solid in Liquid): paints, cell fluids, gold sol, $\text{As}_2\text{S}_3$ sol.
- **Aerosol** (Solid in Gas): smoke, dust storm.
- **Gel** (Liquid in Solid): cheese, butter, jellies, boot polish.
- **Emulsion** (Liquid in Liquid): milk, hair cream, vanishing cream, cold cream.
- **Aerosol** (Liquid in Gas): fog, mist, cloud, insecticide sprays.
- **Solid foam** (Gas in Solid): pumice stone, foam rubber, sponge.
- **Foam** (Gas in Liquid): whipped cream, froth, soap lather.

##### 2. Classification of Colloids

**(A) Based on Interaction Between Dispersed Phase & Medium:**

- **Lyophilic colloids ("solvent-loving"):** *(called **hydrophilic** if water is the medium)*
  - Prepared simply by **direct mixing/shaking** with the liquid (intrinsic colloids).
  - **Reversible sols** (evaporate to dryness → add medium back → colloid reforms!).
  - **Very stable** (protected by a heavy solvent sheath), **NOT** easily coagulated by small amounts of electrolytes.
  - Viscosity is **much higher** and surface tension is **lower** than the pure medium; weak Tyndall effect.
  - Examples: **starch, gum, gelatin, egg albumin, rubber**.
- **Lyophobic colloids ("solvent-hating"):** *(called **hydrophobic** if water is the medium)*
  - **Cannot** be made by direct mixing; need special chemical or electrical methods (extrinsic colloids).
  - **Irreversible sols** (once precipitated, they do not redisperse by simply adding water).
  - **Unstable** — stabilized only by electric charge; **easily coagulated** by adding a small amount of electrolyte, heating, or shaking!
  - Viscosity and surface tension are nearly the **same** as the pure medium; **strong Tyndall effect**.
  - Examples: **metal sols ($\text{Au, Ag, Pt}$), metal sulphides ($\text{As}_2\text{S}_3, \text{CdS}$), metal hydroxides ($\text{Fe(OH)}_3$)**.

**(B) Based on Type of Particles of the Dispersed Phase:**

- **Multimolecular colloids:** Many tiny atoms or molecules ($< 1\text{ nm}$) clump together by **van der Waals forces** to reach $1\text{–}1000\text{ nm}$ (e.g., **gold sol**, **sulphur $\text{S}_8$ sol**).
- **Macromolecular colloids:** Individual giant molecules (polymers) naturally have sizes in the colloidal range $1\text{–}1000\text{ nm}$ (e.g., natural: **starch, cellulose, proteins, enzymes**; synthetic: **polythene, nylon, polystyrene, synthetic rubber**).
- **Associated colloids (Micelles):** Substances that act as **normal strong electrolytes at low concentration**, but aggregate into colloidal-sized clusters (**micelles**, often $\ge 100$ ions) at higher concentration!
  - **CMC (Critical Micelle Concentration):** The **minimum concentration** above which micelle formation begins (for soaps, typically **$10^{-4}\text{ to }10^{-3}\text{ mol L}^{-1}$**).
  - **Kraft temperature ($T_k$):** The **minimum temperature** above which micelle formation takes place.
  - Example: **Sodium stearate (soap)**, $\text{C}_{17}\text{H}_{35}\text{COO}^-\text{Na}^+$, splits into $\text{Na}^+$ and the amphiphilic stearate ion: a **hydrophobic nonpolar hydrocarbon tail** ($\text{C}_{17}\text{H}_{35}-$) and a **hydrophilic polar ionic head** ($-\text{COO}^-$).
  - **Cleansing action of soap:** Oil/grease droplets on clothes are hydrophobic; the stearate tails dip right into the oil droplet while the charged $-\text{COO}^-$ heads point outward into water, forming a spherical **micelle** (with a net negative surface) that lifts and suspends the grease in water so it rinses away cleanly!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 246" width="100%" role="img" aria-label="Structure of a spherical soap micelle trapping a hydrophobic oil droplet inside nonpolar hydrocarbon tails with hydrophilic negatively charged carboxylate heads facing outward into water">
  <text x="390" y="23" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Associated Colloid: Spherical Soap Micelle &amp; Cleansing Action</text>

  <!-- Left: Single soap ion -->
  <rect x="20" y="40" width="270" height="192" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="155" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">One Soap Ion (Stearate)</text>
  <text x="155" y="79" text-anchor="middle" font-size="10" fill="currentColor">C₁₇H₃₅COO⁻ Na⁺</text>
  <!-- Zigzag hydrophobic tail -->
  <polyline points="50,126 68,116 86,126 104,116 122,126 140,116 158,126 176,116 192,126" fill="none" stroke="#D97706" stroke-width="3"/>
  <!-- Hydrophilic head -->
  <circle cx="204" cy="126" r="14" fill="#2563EB"/>
  <text x="204" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">−</text>
  <!-- Labels -->
  <text x="120" y="152" text-anchor="middle" font-size="9.8" font-weight="700" fill="#D97706">Hydrophobic tail</text>
  <text x="120" y="165" text-anchor="middle" font-size="9" fill="currentColor">(oil-loving, C₁₇H₃₅–)</text>
  <text x="218" y="152" text-anchor="middle" font-size="9.8" font-weight="700" fill="#2563EB">Hydrophilic head</text>
  <text x="218" y="165" text-anchor="middle" font-size="9" fill="currentColor">(water-loving, –COO⁻)</text>
  <!-- Conditions box -->
  <rect x="36" y="182" width="238" height="38" rx="6" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1"/>
  <text x="155" y="198" text-anchor="middle" font-size="9.3" font-weight="700" fill="#0F9D58">Micelle forms ONLY when:</text>
  <text x="155" y="212" text-anchor="middle" font-size="9.1" fill="currentColor">C ≥ CMC (10⁻⁴–10⁻³ M)  &amp;  T ≥ Tₖ (Kraft temp)</text>

  <!-- Right: Spherical micelle trapping oil -->
  <rect x="310" y="40" width="450" height="192" rx="10" fill="#2563EB" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="535" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Oil Droplet Trapped Inside a Soap Micelle (in Water)</text>
  <!-- Water context labels -->
  <text x="352" y="92" font-size="9.5" font-weight="600" fill="#2563EB">H₂O</text>
  <text x="706" y="92" font-size="9.5" font-weight="600" fill="#2563EB">H₂O</text>
  <text x="352" y="208" font-size="9.5" font-weight="600" fill="#2563EB">H₂O</text>
  <text x="706" y="208" font-size="9.5" font-weight="600" fill="#2563EB">H₂O</text>
  <!-- Central grease droplet -->
  <circle cx="535" cy="142" r="24" fill="#F59E0B" fill-opacity="0.85" stroke="#B45309" stroke-width="1.4"/>
  <text x="535" y="139" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">OIL /</text>
  <text x="535" y="150" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">GREASE</text>
  <!-- 12 radial tails and heads -->
  <line x1="535" y1="118" x2="535" y2="85" stroke="#D97706" stroke-width="2.4"/><circle cx="535" cy="81" r="6.5" fill="#2563EB"/><text x="535" y="84" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="547" y1="121" x2="564" y2="92" stroke="#D97706" stroke-width="2.4"/><circle cx="566" cy="88" r="6.5" fill="#2563EB"/><text x="566" y="91" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="556" y1="130" x2="585" y2="113" stroke="#D97706" stroke-width="2.4"/><circle cx="589" cy="111" r="6.5" fill="#2563EB"/><text x="589" y="114" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="559" y1="142" x2="592" y2="142" stroke="#D97706" stroke-width="2.4"/><circle cx="596" cy="142" r="6.5" fill="#2563EB"/><text x="596" y="145" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="556" y1="154" x2="585" y2="171" stroke="#D97706" stroke-width="2.4"/><circle cx="589" cy="173" r="6.5" fill="#2563EB"/><text x="589" y="176" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="547" y1="163" x2="564" y2="192" stroke="#D97706" stroke-width="2.4"/><circle cx="566" cy="196" r="6.5" fill="#2563EB"/><text x="566" y="199" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="535" y1="166" x2="535" y2="199" stroke="#D97706" stroke-width="2.4"/><circle cx="535" cy="203" r="6.5" fill="#2563EB"/><text x="535" y="206" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="523" y1="163" x2="506" y2="192" stroke="#D97706" stroke-width="2.4"/><circle cx="504" cy="196" r="6.5" fill="#2563EB"/><text x="504" y="199" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="514" y1="154" x2="485" y2="171" stroke="#D97706" stroke-width="2.4"/><circle cx="481" cy="173" r="6.5" fill="#2563EB"/><text x="481" y="176" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="511" y1="142" x2="478" y2="142" stroke="#D97706" stroke-width="2.4"/><circle cx="474" cy="142" r="6.5" fill="#2563EB"/><text x="474" y="145" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="514" y1="130" x2="485" y2="113" stroke="#D97706" stroke-width="2.4"/><circle cx="481" cy="111" r="6.5" fill="#2563EB"/><text x="481" y="114" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="523" y1="121" x2="506" y2="92" stroke="#D97706" stroke-width="2.4"/><circle cx="504" cy="88" r="6.5" fill="#2563EB"/><text x="504" y="91" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">−</text>
  <!-- Side callouts -->
  <text x="682" y="138" text-anchor="middle" font-size="9.2" font-weight="600" fill="#2563EB">Ionic heads</text>
  <text x="682" y="150" text-anchor="middle" font-size="9" fill="currentColor">repel → stable</text>
  <text x="394" y="138" text-anchor="middle" font-size="9.2" font-weight="600" fill="#D97706">Nonpolar tails</text>
  <text x="394" y="150" text-anchor="middle" font-size="9" fill="currentColor">dissolve grease</text>
</svg>

##### 3. Preparation & Purification of Colloids (Key AMUEEE Methods)

- **Chemical methods:**
  - *Double decomposition:* $\text{As}_2\text{O}_3 + 3\text{H}_2\text{S} \longrightarrow \text{As}_2\text{S}_3(\text{yellow sol}) + 3\text{H}_2\text{O}$
  - *Hydrolysis:* $\text{FeCl}_3 + 3\text{H}_2\text{O} \xrightarrow{\text{boil}} \text{Fe(OH)}_3(\text{red sol}) + 3\text{HCl}$
  - *Prussian blue colloidal species:* Acidic $\text{FeCl}_3$ + **excess** $\text{K}_4[\text{Fe(CN)}_6]$ gives soluble/colloidal Prussian blue **$\text{KFe}[\text{Fe(CN)}_6]$**! *(Contrast with stoichiometric/excess $\text{Fe}^{3+}$, which gives insoluble precipitate $\text{Fe}_4[\text{Fe(CN)}_6]_3$!)*
- **Bredig's arc method (electrical disintegration):** Strikes an electric arc between two metal electrodes submerged in an ice-cooled water bath containing a trace of alkali ($\text{KOH}$). Metal vaporizes and condenses directly into a colloidal sol — best for **$\text{Au, Ag, Pt}$** (precious metals).
- **Peptization:** Converting a **freshly prepared precipitate** into a colloidal sol by shaking it with a dispersion medium in the presence of a **small amount of a suitable electrolyte** (called a **peptizing agent**, which supplies a common ion that adsorbs onto the precipitate and splits it via repulsion!).
- **Purification (removing excess dissolved electrolyte ions):**
  - **Dialysis:** Dissolved ions pass through a semipermeable **parchment/animal membrane** (or cellophane), while larger colloidal particles stay trapped inside! *(Used in artificial kidney machines to purify blood!)*
  - **Electrodialysis:** Dialysis accelerated by applying an electric field across electrodes.
  - **Ultrafiltration:** Uses specially treated filter paper (**collodion-soaked**, i.e., $4\%$ nitrocellulose in alcohol-ether, shrinking pore sizes) to retain colloids while passing true-solution impurities.

##### 4. Key Properties of Colloids

- **Colligative properties:** Because colloidal particles are huge aggregates of many molecules, the *number of particles* per litre is **much smaller** than in a true solution of the same mass concentration. Therefore, osmotic pressure, $\Delta T_b$, $\Delta T_f$, and relative lowering of vapour pressure are **all much smaller** (only osmotic pressure is measurable accurately!).
- **Tyndall effect (Optical property):** Scattering of a light beam by colloidal particles so the path of light lights up as a bright cone (**Tyndall cone**). Basis of Zsigmondy's **ultramicroscope**. Occurs ONLY when two conditions hold:
  1. The **diameter** of dispersed particles is **not much smaller** than the wavelength of the light used.
  2. There is a **large difference** in the **refractive indices** of the dispersed phase and the dispersion medium.
  *(Lyophobic sols have a big refractive-index gap → bright Tyndall cone!)*
- **Brownian motion (Kinetic property):** Continuous, rapid, **zigzag motion** of colloidal particles caused by **unbalanced bombardment** by the fast-moving molecules of the dispersion medium.
  - **Independent** of the nature of the colloid.
  - **Faster** when particle size is **smaller** and viscosity of medium is **lower** (and at higher $T$).
  - Keeps colloidal particles suspended against gravity!
- **Charge on colloidal particles (Preferential Adsorption):** All particles of a given sol carry the **same sign of charge** (that mutual repulsion prevents clumping!). Charge arises mainly from **preferential adsorption of a common ion** from the solution:
  - $\text{AgNO}_3 + \text{KI (excess)} \longrightarrow [\text{AgI}]\text{I}^-$ (**negative sol**)
  - $\text{KI} + \text{AgNO}_3\text{ (excess)} \longrightarrow [\text{AgI}]\text{Ag}^+$ (**positive sol**)
  - $\text{FeCl}_3 + \text{excess hot H}_2\text{O} \longrightarrow [\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}]\text{Fe}^{3+}$ (**positive sol**)
  - $\text{FeCl}_3 + \text{excess NaOH} \longrightarrow [\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}]\text{OH}^-$ (**negative sol**)
  - **Common positive sols:** Hydrated metal oxides ($\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$, $\text{Al}_2\text{O}_3\cdot x\text{H}_2\text{O}$, $\text{TiO}_2$), basic dyes (**methylene blue**), **haemoglobin (blood)**.
  - **Common negative sols:** Metals (**$\text{Cu, Ag, Au}$**), metal sulphides (**$\text{As}_2\text{S}_3, \text{Sb}_2\text{S}_3, \text{CdS}$**), acid dyes (**eosin, congo red**), **starch, gum, gelatin, clay, charcoal**.
- **Helmholtz Electrical Double Layer & Zeta Potential:** The fixed layer of preferentially adsorbed ions attracts a loose, mobile **diffused layer** of opposite counter-ions around it. The potential difference between this **fixed layer** and the **diffused layer** is called the **electrokinetic potential** or **zeta potential**.
- **Electrophoresis & Electro-osmosis:**
  - **Electrophoresis:** Under an applied electric field, charged **colloidal particles migrate** toward the oppositely charged electrode (e.g., negative $\text{As}_2\text{S}_3$ sol moves to the **anode $+$**!). Confirms the exact sign of sol charge!
  - **Electro-osmosis:** When colloidal particles are held stationary by a membrane, the **dispersion medium** moves under the electric field.
  - **Industrial application:** **Cottrell smoke precipitator** uses high-voltage charged plates ($>30,000\text{ V}$) to neutralize and precipitate charged carbon/dust smoke particles before exhaust exits factory chimneys!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 248" width="100%" role="img" aria-label="Tyndall effect light cone passing invisible through a true solution and scattering brightly in a colloid, beside a U-tube electrophoresis experiment showing negative colloidal particles moving toward the positive anode">
  <defs>
    <marker id="u19t2-arr-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Key Colloid Properties: Tyndall Effect &amp; Electrophoresis</text>

  <!-- Left panel: Tyndall effect -->
  <rect x="20" y="38" width="380" height="196" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="210" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#D97706">Tyndall Effect (Scattering of Light)</text>
  <!-- Torch -->
  <rect x="36" y="122" width="44" height="24" rx="4" fill="#475569" stroke="currentColor" stroke-width="1.2"/>
  <polygon points="80,122 92,116 92,152 80,146" fill="#64748B"/>
  <text x="58" y="160" text-anchor="middle" font-size="8.8" fill="currentColor">Light beam</text>
  <!-- Invisible beam into true solution -->
  <line x1="92" y1="128" x2="122" y2="128" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>
  <line x1="92" y1="140" x2="122" y2="140" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>
  <!-- Beaker 1: True solution -->
  <rect x="122" y="92" width="90" height="84" rx="4" fill="#2563EB" fill-opacity="0.08" stroke="currentColor" stroke-width="1.6"/>
  <text x="167" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563EB">True Solution</text>
  <text x="167" y="204" text-anchor="middle" font-size="8.6" fill="currentColor">(beam invisible)</text>
  <!-- Gap beam -->
  <line x1="212" y1="128" x2="246" y2="128" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>
  <line x1="212" y1="140" x2="246" y2="140" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="3,2"/>
  <!-- Beaker 2: Colloid with bright Tyndall cone -->
  <rect x="246" y="92" width="110" height="84" rx="4" fill="#0F9D58" fill-opacity="0.10" stroke="currentColor" stroke-width="1.6"/>
  <polygon points="246,126 356,110 356,158 246,142" fill="#F59E0B" fill-opacity="0.52"/>
  <!-- Scattered dots -->
  <circle cx="272" cy="133" r="3" fill="#0F9D58"/><circle cx="298" cy="126" r="3.2" fill="#0F9D58"/>
  <circle cx="318" cy="142" r="2.8" fill="#0F9D58"/><circle cx="338" cy="129" r="3.1" fill="#0F9D58"/>
  <text x="301" y="191" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F9D58">Colloidal Sol</text>
  <text x="301" y="204" text-anchor="middle" font-size="8.6" fill="currentColor">(bright Tyndall cone!)</text>
  <text x="210" y="223" text-anchor="middle" font-size="8.7" fill="currentColor" opacity="0.8">Analogy: car headlights slicing through morning fog</text>

  <!-- Right panel: Electrophoresis U-tube -->
  <rect x="420" y="38" width="340" height="196" rx="10" fill="none" stroke="currentColor" stroke-opacity="0.25" stroke-width="1.3"/>
  <text x="590" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Electrophoresis (Proof of Sol Charge)</text>
  <!-- U-tube outer and inner walls -->
  <path d="M 488 86 L 488 164 Q 488 198, 522 198 L 658 198 Q 692 198, 692 164 L 692 86" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <path d="M 526 86 L 526 156 Q 526 164, 534 164 L 646 164 Q 654 164, 654 156 L 654 86" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <!-- Electrodes -->
  <rect x="502" y="74" width="10" height="44" fill="#DC2626"/>
  <text x="480" y="84" text-anchor="end" font-size="10.5" font-weight="700" fill="#DC2626">+ Anode</text>
  <rect x="668" y="74" width="10" height="44" fill="#2563EB"/>
  <text x="698" y="84" font-size="10.5" font-weight="700" fill="#2563EB">− Cathode</text>
  <!-- Colloidal sol level (higher on anode side for negative sol) -->
  <rect x="490" y="114" width="34" height="50" fill="#F59E0B" fill-opacity="0.45"/>
  <rect x="526" y="166" width="128" height="30" fill="#F59E0B" fill-opacity="0.30"/>
  <rect x="656" y="144" width="34" height="20" fill="#2563EB" fill-opacity="0.16"/>
  <!-- Negative sol particles migrating LEFT toward + anode -->
  <circle cx="507" cy="128" r="5" fill="#DC2626"/><text x="507" y="131" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF">−</text>
  <circle cx="507" cy="148" r="5" fill="#DC2626"/><text x="507" y="151" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF">−</text>
  <circle cx="556" cy="181" r="5" fill="#DC2626"/><text x="556" y="184" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF">−</text>
  <circle cx="592" cy="181" r="5" fill="#DC2626"/><text x="592" y="184" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FFFFFF">−</text>
  <line x1="628" y1="181" x2="544" y2="181" stroke="#DC2626" stroke-width="1.6" marker-end="url(#u19t2-arr-1)"/>
  <text x="590" y="134" text-anchor="middle" font-size="9.2" font-weight="600" fill="#DC2626">Negative As₂S₃ sol</text>
  <text x="590" y="147" text-anchor="middle" font-size="8.8" fill="currentColor">migrates to (+) anode</text>
  <text x="590" y="220" text-anchor="middle" font-size="8.7" fill="currentColor" opacity="0.8">High-voltage version: Cottrell smoke precipitator</text>
</svg>

##### 5. Coagulation, Hardy–Schulze Rule, Flocculation Value & Gold Number

**Coagulation (Flocculation)** is the settling/precipitation of a lyophobic colloidal sol once its stabilizing electric charge is neutralized. Five ways to coagulate a sol: (1) electrophoresis, (2) **mixing two oppositely charged sols** (mutual coagulation, e.g., $+\text{Fe(OH)}_3$ + $-\text{As}_2\text{S}_3$), (3) boiling, (4) **persistent dialysis** (removes the trace stabilizing electrolyte!), and (5) **adding an electrolyte**.

- **Hardy–Schulze Rule (Guaranteed AMUEEE Favourite!):**
  1. Only the ion carrying the charge **OPPOSITE** to that of the colloidal particle causes coagulation (called the **coagulating / flocculating ion**).
  2. Greater the **valency (charge magnitude)** of the flocculating ion, the **greater** its coagulating power!
     - For a **negative sol** (e.g., $\text{As}_2\text{S}_3$, $\text{Au}$, $\text{AgI/I}^-$): look at **cations!**
       $$\text{Al}^{3+} > \text{Ba}^{2+} \approx \text{Mg}^{2+} > \text{Na}^+ \approx \text{K}^+$$
     - For a **positive sol** (e.g., $\text{Fe(OH)}_3$, $\text{Al(OH)}_3$, $\text{AgI/Ag}^+$): look at **anions!**
       $$[\text{Fe(CN)}_6]^{4-} > \text{PO}_4^{3-} > \text{SO}_4^{2-} > \text{Cl}^-$$
- **Flocculation (Coagulation) Value:** The **minimum concentration in millimoles per litre ($\text{mmol L}^{-1}$)** of an electrolyte required to completely coagulate a sol within **2 hours**.
  $$\text{Coagulating power} \propto \frac{1}{\text{Flocculation value}}$$
  *(Lower flocculation value = LESS electrolyte needed = STRONGER coagulating power!)*
- **Real-world coagulation:**
  - **Formation of river deltas:** Negatively charged colloidal clay in river water hits positively charged electrolytes ($\text{Na}^+, \text{Mg}^{2+}, \text{Ca}^{2+}$) in seawater → clay coagulates and builds a triangular delta!
  - **Stoppage of bleeding by alum / $\text{FeCl}_3$:** Blood is a colloidal sol; $\text{Al}^{3+}$ / $\text{Fe}^{3+}$ rapidly coagulates it into a protective clot.
  - **Coagulation of egg white (protein denaturation):** Heating egg white disrupts the protein's **secondary, tertiary, and quaternary** structures (**denaturation**), turning the clear liquid albumin sol into solid white coagulated egg while leaving its **primary structure** (peptide bond sequence) completely **intact**!
- **Protection of Colloids & Gold Number (Zsigmondy):** Adding a lyophilic sol wraps a protective shield around a lyophobic sol, preventing electrolyte coagulation.
  - **Gold number definition:** The **minimum mass in milligrams ($\text{mg}$)** of a dry protective lyophilic colloid that must be added to **$10\text{ mL}$ of a standard red gold sol** to just prevent its coagulation (colour change from red to blue) on adding **$1\text{ mL}$ of $10\%\text{ NaCl}$ solution**.
  - **Golden rule:**
    $$\text{Protective power} \propto \frac{1}{\text{Gold number}}$$
    **Smaller gold number = STRONGER protective colloid!**
  - Classic reference values ($\text{mg}$): **Gelatin** ($0.005\text{–}0.01$, *best!*), **Casein** ($0.01\text{–}0.02$), **Haemoglobin** ($0.03\text{–}0.07$), **Gum arabic** ($0.15\text{–}0.25$), **Sodium oleate** ($0.4\text{–}1.0$), **Dextrin** ($6\text{–}20$), **Potato starch** ($20\text{–}25$, *weakest!*).

##### 6. Emulsions: O/W vs W/O

An **emulsion** is a colloid where **both** dispersed phase and dispersion medium are **liquids** (usually two immiscible liquids like oil and water). They are stabilized by a third substance called an **emulsifying agent (emulsifier)**, which forms a protective film at the oil–water interface.

- **Type 1 — Oil-in-Water (O/W):** Tiny **oil droplets** dispersed in a continuous **water medium**.
  - Examples: **milk** (liquid fat in water), **vanishing cream**.
  - Emulsifiers: **proteins, gums, natural/synthetic soaps** (hydrophilic!).
- **Type 2 — Water-in-Oil (W/O):** Tiny **water droplets** dispersed in a continuous **oil medium**.
  - Examples: **butter, cold cream, cod liver oil**.
  - Emulsifiers: **heavy metal salts of fatty acids, long-chain alcohols, lampblack** (hydrophobic!).
- **Three Quick Tests to Distinguish O/W vs W/O:**
  1. **Dilution test:** Add **water** — O/W dilutes cleanly (no separate layer); W/O refuses to mix. Add **oil** — W/O dilutes cleanly!
  2. **Dye test:** Add an **oil-soluble dye** — O/W shows coloured *droplets* on a clear background; W/O shows a uniformly coloured *background* with clear droplets!
  3. **Conductance test:** O/W conducts electricity **much better** (continuous phase is water, especially with trace electrolyte!).
- **Demulsification:** Breaking an emulsion back into two separate liquid layers — achieved by **heating, freezing, centrifuging** (how cream/butter separates from milk!), adding an electrolyte, or chemically destroying the emulsifier.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 780 230" width="100%" role="img" aria-label="Comparison of oil-in-water emulsion droplets like milk and vanishing cream versus water-in-oil emulsion droplets like butter and cold cream">
  <text x="390" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Emulsions: Oil-in-Water (O/W) vs Water-in-Oil (W/O)</text>

  <!-- Left panel: O/W -->
  <rect x="24" y="38" width="352" height="178" rx="10" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.8"/>
  <text x="200" y="60" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563EB">O/W — Oil-in-Water</text>
  <text x="200" y="76" text-anchor="middle" font-size="9.5" fill="currentColor">Continuous Medium: WATER (blue)</text>
  <!-- Oil droplets -->
  <circle cx="102" cy="126" r="24" fill="#F59E0B" fill-opacity="0.9" stroke="#B45309" stroke-width="2"/>
  <text x="102" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">Oil</text>
  <circle cx="182" cy="112" r="18" fill="#F59E0B" fill-opacity="0.9" stroke="#B45309" stroke-width="2"/>
  <text x="182" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">Oil</text>
  <circle cx="242" cy="142" r="22" fill="#F59E0B" fill-opacity="0.9" stroke="#B45309" stroke-width="2"/>
  <text x="242" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">Oil</text>
  <circle cx="312" cy="116" r="16" fill="#F59E0B" fill-opacity="0.9" stroke="#B45309" stroke-width="2"/>
  <text x="312" y="120" text-anchor="middle" font-size="8.8" font-weight="700" fill="#FFFFFF">Oil</text>
  <circle cx="152" cy="154" r="13" fill="#F59E0B" fill-opacity="0.9" stroke="#B45309" stroke-width="1.6"/>
  <text x="200" y="186" text-anchor="middle" font-size="9.8" font-weight="700" fill="#2563EB">Examples: Milk, Vanishing cream</text>
  <text x="200" y="203" text-anchor="middle" font-size="9" fill="currentColor">Mixes with water • Higher conductivity</text>

  <!-- Right panel: W/O -->
  <rect x="404" y="38" width="352" height="178" rx="10" fill="#F59E0B" fill-opacity="0.22" stroke="#D97706" stroke-width="1.8"/>
  <text x="580" y="60" text-anchor="middle" font-size="12.5" font-weight="700" fill="#B45309">W/O — Water-in-Oil</text>
  <text x="580" y="76" text-anchor="middle" font-size="9.5" fill="currentColor">Continuous Medium: OIL (amber)</text>
  <!-- Water droplets -->
  <circle cx="486" cy="126" r="24" fill="#2563EB" fill-opacity="0.88" stroke="#1E40AF" stroke-width="2"/>
  <text x="486" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">H₂O</text>
  <circle cx="566" cy="112" r="18" fill="#2563EB" fill-opacity="0.88" stroke="#1E40AF" stroke-width="2"/>
  <text x="566" y="116" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">H₂O</text>
  <circle cx="628" cy="142" r="22" fill="#2563EB" fill-opacity="0.88" stroke="#1E40AF" stroke-width="2"/>
  <text x="628" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">H₂O</text>
  <circle cx="694" cy="116" r="16" fill="#2563EB" fill-opacity="0.88" stroke="#1E40AF" stroke-width="2"/>
  <text x="694" y="120" text-anchor="middle" font-size="8.2" font-weight="700" fill="#FFFFFF">H₂O</text>
  <circle cx="536" cy="154" r="13" fill="#2563EB" fill-opacity="0.88" stroke="#1E40AF" stroke-width="1.6"/>
  <text x="580" y="186" text-anchor="middle" font-size="9.8" font-weight="700" fill="#B45309">Examples: Butter, Cold cream, Cod liver oil</text>
  <text x="580" y="203" text-anchor="middle" font-size="9" fill="currentColor">Mixes with oil • Lower conductivity</text>
</svg>

#### Symbols & Conditions

- **Colloidal particle diameter ($d$):** $1\text{ nm} \le d \le 1000\text{ nm}$ ($10^{-9}\text{–}10^{-6}\text{ m}$, $10\text{–}10^4\text{ \AA}$).
- **CMC:** Critical Micelle Concentration ($\text{mol L}^{-1}$); micelles form **only** at $C \ge \text{CMC}$ and $T \ge T_k$ (Kraft temperature).
- **Flocculation value:** Minimum **millimoles** of electrolyte per **1 litre** of sol to coagulate in $2\text{ h}$; $\text{Coagulating power} = \frac{1}{\text{Flocculation value}}$ (inverse relation!).
- **Gold number ($G$):** Mass in **mg** of dry protective colloid needed to protect **$10\text{ mL}$ standard red gold sol** against **$1\text{ mL}$ of $10\%\text{ NaCl}$**. To scale to $V\text{ mL}$ of gold sol: $\text{mass needed} = G \times \frac{V}{10}\text{ mg}$.
- **Zeta potential ($\zeta$):** Electrokinetic potential difference between the **fixed layer** and the **diffused layer** of the Helmholtz electrical double layer.
- **Note on Hardy–Schulze:** Match the **opposite-charged ion** only; the co-ion (same sign as sol) does not control coagulation power!

#### Common Mistakes & Traps

- **Trap 1 — Saying "higher gold number = better protector":** Backwards! Smaller gold number means just a tiny pinch (like $0.005\text{ mg}$ gelatin!) saves the gold sol — so **SMALLEST gold number = BEST protective power**!
- **Trap 2 — Checking the WRONG ion in Hardy–Schulze:** For a **negative** sol ($\text{As}_2\text{S}_3$), compare **cations** ($\text{Al}^{3+} > \text{Ba}^{2+} > \text{Na}^+$), ignoring $\text{Cl}^-$ or $\text{SO}_4^{2-}$! For a **positive** sol ($\text{Fe(OH)}_3$), compare **anions** ($[\text{Fe(CN)}_6]^{4-} > \text{PO}_4^{3-} > \text{SO}_4^{2-} > \text{Cl}^-$)!
- **Trap 3 — Writing flocculation value in moles instead of millimoles:** Flocculation value is ALWAYS in **$\text{mmol L}^{-1}$**! Convert moles $\to$ millimoles ($\times 1000$) and divide by sol volume in **litres**!
- **Trap 4 — Forgetting the "per $10\text{ mL}$" in gold number problems:** Gold number is defined for **$10\text{ mL}$** of gold sol, NOT $1\text{ mL}$ and NOT $100\text{ mL}$! (For $100\text{ mL}$, multiply the gold number by $10$!)
- **Trap 5 — Mixing up `vanishing cream` and `cold cream`:** **Vanishing cream** = **O/W** (washes off easily with water); **Cold cream** = **W/O** (greasy oil outside keeps skin moist!).
- **Trap 6 — Calling gas-in-gas a colloid:** Never! Gases are completely miscible in all proportions → homogeneous true solution!
- **Trap 7 — Forgetting which ion is in excess for $\text{AgI}$ sol:** $\text{AgNO}_3 + \text{KI (excess)} \to [\text{AgI}]\text{I}^-$ (**negative**); $\text{KI} + \text{AgNO}_3\text{ (excess)} \to [\text{AgI}]\text{Ag}^+$ (**positive**)! The ion **in excess** gets adsorbed!
- **Trap 8 — Confusing Prussian blue formulas:** Excess $\text{Fe}^{3+}$ / stoichiometric gives insoluble **$\text{Fe}_4[\text{Fe(CN)}_6]_3$**, while $\text{FeCl}_3$ + **excess $\text{K}_4[\text{Fe(CN)}_6]$** produces the colloidal **$\text{KFe}[\text{Fe(CN)}_6]$**!

#### Speed Shortcuts

- **Inverse twin rules:**
  - **Flocculation value** ↓ $\implies$ **Coagulating power** ↑ (higher valency of opposite ion!)
  - **Gold number** ↓ $\implies$ **Protective power** ↑ (**Gelatin** wins: $0.005\text{–}0.01\text{ mg}$; **Starch** loses: $20\text{–}25\text{ mg}$!)
- **Charge memory trick:** **O**xides & **B**lood = **Positive** (hydrated oxides $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$, haemoglobin, basic dyes). **M**etals & **S**ulphides = **Negative** ($\text{Au, Ag, As}_2\text{S}_3, \text{CdS}$, starch, clay, acid dyes)!
- **Excess-reagent shortcut:** *"Whoever is in EXCESS stamps its charge onto the sol!"*
- **Emulsion quick split:** **M**ilk & **V**anishing cream = **O/W** (water outside, conducts electricity). **B**utter & **C**old cream = **W/O** (oil outside, repels water).
- **Egg boiling rule:** Heating breaks **2°, 3°, 4°** structures (**denaturation** → coagulation), leaving **1°** (peptide chain sequence) untouched!

---

### Solved Examples (Topic 19.2 — 5 Questions)

#### Example 1 (Beginner — Applying the Hardy–Schulze Rule)
Arrange the following electrolytes in **increasing order of their coagulating power** toward a freshly prepared negatively charged **$\text{As}_2\text{S}_3$ sol**: $\text{NaCl}$, $\text{AlCl}_3$, $\text{BaCl}_2$, $\text{Na}_3\text{PO}_4$.

**Solution:**
- **Step 1:** $\text{As}_2\text{S}_3$ is a **negatively charged** sol → only the **cations** cause coagulation!
- **Step 2:** List the active cations and their charges:
  - $\text{NaCl} \to \text{Na}^+$ (valency $1$)
  - $\text{Na}_3\text{PO}_4 \to \text{Na}^+$ (valency $1$ — ignore $\text{PO}_4^{3-}$, it's a negative co-ion!)
  - $\text{BaCl}_2 \to \text{Ba}^{2+}$ (valency $2$)
  - $\text{AlCl}_3 \to \text{Al}^{3+}$ (valency $3$)
- **Step 3:** By Hardy–Schulze rule, higher valency → stronger coagulating power:
  $$\mathbf{\text{NaCl} \approx \text{Na}_3\text{PO}_4 < \text{BaCl}_2 < \text{AlCl}_3}$$

#### Example 2 (Beginner — Charge on Sol by Preferential Adsorption)
Predict the charge on the colloidal sol obtained when: (i) dilute $\text{KI}$ solution is added to **excess** $\text{AgNO}_3$ solution, and (ii) dilute $\text{FeCl}_3$ solution is added to **excess** hot water.

**Solution:**
- **(i) $\text{KI} + \text{AgNO}_3\text{ (excess)}$:** Precipitated $\text{AgI}$ preferentially adsorbs the common ion present in excess, which is **$\text{Ag}^+$**, yielding **$[\text{AgI}]\text{Ag}^+$ — positively charged sol**.
- **(ii) $\text{FeCl}_3 + \text{excess hot H}_2\text{O}$:** Hydrolysis forms $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$, which preferentially adsorbs excess **$\text{Fe}^{3+}$** ions, giving **$[\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}]\text{Fe}^{3+}$ — positively charged sol**.

#### Example 3 (Intermediate — Calculating Flocculation Value)
$5.0\text{ mL}$ of a $0.10\text{ M}$ $\text{MgCl}_2$ solution is just sufficient to coagulate $250\text{ mL}$ of a negative colloidal sol within 2 hours. Calculate the **flocculation value** of $\text{MgCl}_2$ (in $\text{mmol L}^{-1}$).

**Solution:**
- **Step 1 (Millimoles of $\text{MgCl}_2$ added):**
  $$\text{mmol} = M \times V_{\text{mL}} = 0.10 \times 5.0 = 0.50\text{ mmol}$$
- **Step 2 (Volume of sol in litres):**
  $$V_{\text{sol}} = \frac{250}{1000} = 0.250\text{ L}$$
  *(Strictly, total volume $\approx 0.255\text{ L}$, or per litre of sol $= 0.250\text{ L}$; standard textbook formula divides by sol volume in litres.)*
- **Step 3 (Flocculation value):**
  $$\text{Flocculation value} = \frac{0.50\text{ mmol}}{0.250\text{ L}} = \mathbf{2.0\text{ mmol L}^{-1}}$$

#### Example 4 (Intermediate — Gold Number Scaling & Protective Power)
The gold numbers of three protective colloids $A$, $B$, and $C$ are $0.005$, $0.15$, and $20$ respectively. (a) Arrange them in **decreasing order of protective power**. (b) What mass of colloid $B$ (in $\text{mg}$) is needed to just prevent coagulation of **$40\text{ mL}$** of a standard red gold sol upon adding $4\text{ mL}$ of $10\%\text{ NaCl}$?

**Solution:**
- **(a) Protective power $\propto 1/(\text{Gold number})$:** Smaller gold number = better protector!
  $$A\;(0.005) > B\;(0.15) > C\;(20)$$
- **(b) Scaling from $10\text{ mL}$ to $40\text{ mL}$:** By definition, $0.15\text{ mg}$ of $B$ protects $10\text{ mL}$ of standard red gold sol (against $1\text{ mL}$ of $10\%\text{ NaCl}$).
  $$\text{Mass of } B = 0.15 \times \frac{40}{10} = \mathbf{0.60\text{ mg}}$$

#### Example 5 (AMUEEE-Level — Flocculation Value Ratio & Coagulating Power)
The flocculation values of $\text{NaCl}$, $\text{BaCl}_2$, and $\text{AlCl}_3$ for a negative $\text{As}_2\text{S}_3$ sol are $52\text{ mmol L}^{-1}$, $0.69\text{ mmol L}^{-1}$, and $0.093\text{ mmol L}^{-1}$ respectively. Calculate the approximate **relative coagulating power** of $\text{AlCl}_3$ compared to $\text{NaCl}$, and explain why the ratio deviates dramatically from $3:1$.

**Solution:**
- Since $\text{Coagulating power} \propto \frac{1}{\text{Flocculation value}}$:
  $$\frac{\text{Power}(\text{AlCl}_3)}{\text{Power}(\text{NaCl})} = \frac{\text{FV}(\text{NaCl})}{\text{FV}(\text{AlCl}_3)} = \frac{52}{0.093} \approx \mathbf{559}$$
- **Why so much larger than $3:1$?** Empirically, coagulating power rises roughly as a high power of ion valency ($z^6$ in the classic DLVO approximation, though real values also depend on hydration and specific adsorption): $(3/1)^6 = 729$, which explains why trivalent $\text{Al}^{3+}$ is **hundreds of times** more effective than monovalent $\text{Na}^+$!

---

### "Try These" (Topic 19.2 — 15 Questions)

1. **[JEE Main 2024]** Coagulation of egg, on heating is because of :
a) The secondary structure of protein remains unchanged
b) Denaturation of protein occurs
c) Biological property of protein remains unchanged
d) Breaking of the peptide linkage in the primary structure of protein occurs

2. **[JEE Main 2021]** Acidic ferric chloride solution on treatment with excess of potassium ferrocyanide gives a Prussian blue coloured colloidal species. It is :
a) $\text{Fe}_4[\text{Fe(CN)}_6]_3$
b) $\text{K}_5\text{Fe}[\text{Fe(CN)}_6]_2$
c) $\text{HFe}[\text{Fe(CN)}_6]$
d) $\text{KFe}[\text{Fe(CN)}_6]$

3. **[AMUEEE/JEE Pattern Practice]** According to the Hardy–Schulze rule, which of the following electrolytes has the **HIGHEST** coagulating power for a **negatively charged** $\text{As}_2\text{S}_3$ sol?
a) $\text{NaCl}$
b) $\text{K}_3[\text{Fe(CN)}_6]$
c) $\text{Al}_2(\text{SO}_4)_3$
d) $\text{BaCl}_2$

4. **[AMUEEE/JEE Pattern Practice]** The gold numbers of gelatin, haemoglobin, gum arabic, and potato starch are approximately $0.005$, $0.03$, $0.15$, and $20$ respectively. Which one has the **maximum protective power** for a lyophobic gold sol?
a) Gelatin
b) Haemoglobin
c) Gum arabic
d) Potato starch

5. **[AMUEEE/JEE Pattern Practice]** When dilute $\text{AgNO}_3$ solution is added to an **excess** of $\text{KI}$ solution, the colloidal sol formed and the charge on its particles are respectively:
a) $[\text{AgI}]\text{Ag}^+$, positively charged
b) $[\text{AgI}]\text{I}^-$, negatively charged
c) $[\text{AgI}]\text{NO}_3^-$, negatively charged
d) $[\text{AgI}]\text{K}^+$, positively charged

6. **[Practice Question]** The characteristic diameter range of particles in a colloidal dispersion is:
a) $10^{-10}\text{ m to }10^{-9}\text{ m}$
b) $10^{-12}\text{ m to }10^{-10}\text{ m}$
c) $10^{-6}\text{ m to }10^{-3}\text{ m}$
d) $10^{-9}\text{ m to }10^{-6}\text{ m}$

7. **[Practice Question]** Fog and mist are classified as colloidal systems of which type?
a) Solid dispersed in gas (aerosol)
b) Gas dispersed in liquid (foam)
c) Liquid dispersed in gas (aerosol)
d) Liquid dispersed in solid (gel)

8. **[Practice Question]** Which property correctly describes a **lyophilic sol** compared to a lyophobic sol?
a) Easily prepared by direct mixing, reversible, and highly stable
b) Irreversible and rapidly coagulated by a tiny trace of electrolyte
c) Always exhibits surface tension identical to pure dispersion medium
d) Always requires Bredig's arc method for preparation

9. **[Practice Question]** Micelle formation by soaps (such as sodium stearate) takes place only:
a) Below the CMC and below the Kraft temperature ($T_k$)
b) Above the CMC and above the Kraft temperature ($T_k$)
c) Above the CMC and below the Kraft temperature ($T_k$)
d) At infinite dilution regardless of temperature

10. **[Practice Question]** Which condition is **essential** for a colloidal dispersion to display a distinct Tyndall effect?
a) The particle diameter must be much smaller than the wavelength of incident light
b) The dispersed phase and medium must have identical refractive indices
c) The system must be a homogeneous true solution of ions
d) The particle diameter is not much smaller than the wavelength of light, and the two phases have a large difference in refractive index

11. **[Practice Question]** The continuous zigzag Brownian motion of colloidal particles becomes **FASTER** when:
a) Particle size decreases and viscosity of dispersion medium decreases
b) Particle size increases and viscosity of dispersion medium increases
c) Temperature decreases and particles aggregate into bigger clumps
d) A strong electrolyte causes coagulation of the sol

12. **[Practice Question]** If a colloidal sol is placed in an electric field and the **dispersion medium** migrates while the colloidal particles are prevented from moving by a membrane, the phenomenon is called:
a) Electrophoresis
b) Peptization
c) Electro-osmosis
d) Ultrafiltration

13. **[Practice Question]** The flocculation values of electrolytes $X$ and $Y$ for the same sol are $4.0\text{ mmol L}^{-1}$ and $0.20\text{ mmol L}^{-1}$ respectively. How many times stronger is $Y$ as a coagulant compared to $X$?
a) $0.05$ times
b) $20$ times
c) $2$ times
d) $4$ times

14. **[Practice Question]** Which statement correctly distinguishes **milk** from **butter**?
a) Both are W/O emulsions that dilute easily with oil
b) Milk is W/O and butter is O/W
c) Milk shows lower electrical conductivity than butter because it contains more water
d) Milk is an O/W emulsion (dilutes with water), whereas butter is a W/O emulsion (dilutes with oil)

15. **[Practice Question]** Shaking a freshly prepared precipitate with a dispersion medium and a small amount of suitable electrolyte to convert it into a colloidal sol is called:
a) Peptization
b) Dialysis
c) Coagulation
d) Flocculation

#### Answer Key (Topic 19.2)

1. b
2. d
3. c
4. a
5. b
6. d
7. c
8. a
9. b
10. d
11. a
12. c
13. b
14. d
15. a

#### Step-by-Step Solutions (Topic 19.2)

1. **b:** Heating egg white (colloidal albumin protein) causes **denaturation**, disrupting its secondary, tertiary, and quaternary structures (and biological activity) while leaving the primary peptide chain intact — resulting in coagulation.
2. **d:** When acidic $\text{FeCl}_3$ reacts with **excess** $\text{K}_4[\text{Fe(CN)}_6]$, it forms the soluble/colloidal Prussian blue species **$\text{KFe}[\text{Fe(CN)}_6]$** (with $\text{Fe}^{3+}$ outside and $[\text{Fe}^{\text{II}}(\text{CN})_6]^{4-}$ inside, balanced by $\text{K}^+$). Insoluble $\text{Fe}_4[\text{Fe(CN)}_6]_3$ forms only when $\text{K}_4[\text{Fe(CN)}_6]$ is *not* in excess.
3. **c:** $\text{As}_2\text{S}_3$ is a **negative** sol, so cations govern coagulation. Among $\text{Na}^+$, $\text{K}^+$, $\text{Al}^{3+}$, and $\text{Ba}^{2+}$, **$\text{Al}^{3+}$** (in $\text{Al}_2(\text{SO}_4)_3$) has the highest positive valency ($+3$), giving the greatest coagulating power!
4. **a:** $\text{Protective power} \propto 1/(\text{Gold number})$. **Gelatin** has the lowest gold number ($0.005\text{ mg}$), so it offers the highest protective power!
5. **b:** By preferential adsorption of the common ion present **in excess**, $\text{AgI}$ adsorbs **$\text{I}^-$** ions from excess $\text{KI}$, forming negatively charged **$[\text{AgI}]\text{I}^-$**.
6. **d:** Colloidal particle size lies between **$1\text{ nm}$ and $1000\text{ nm}$**. Since $1\text{ nm} = 10^{-9}\text{ m}$, this equals **$10^{-9}\text{ m to }10^{-6}\text{ m}$** ($10\text{–}10^4\text{ \AA}$).
7. **c:** Fog and mist consist of tiny **liquid water droplets** dispersed in **air (gas)** — a liquid-in-gas **aerosol**.
8. **a:** Lyophilic ("solvent-loving") sols form directly on mixing, are **reversible**, have a stabilizing solvation layer, and resist small additions of electrolyte.
9. **b:** Associated colloids (micelles) require BOTH a concentration **above the CMC** ($10^{-4}\text{–}10^{-3}\text{ M}$ for soaps) AND a temperature **above the Kraft temperature ($T_k$)**.
10. **d:** Tyndall scattering requires particle size not much smaller than the light's wavelength AND a **large refractive-index difference** between dispersed phase and dispersion medium.
11. **a:** Smaller particles recoil farther from each solvent-molecule collision, and lower viscosity offers less drag — making Brownian motion **faster**.
12. **c:** Migration of colloidal *particles* is electrophoresis; migration of the *dispersion medium* when particles are fixed is **electro-osmosis**.
13. **b:** $\text{Power}(Y)/\text{Power}(X) = \text{FV}(X)/\text{FV}(Y) = 4.0 / 0.20 = 20$ times stronger!
14. **d:** Milk has fat droplets dispersed in continuous water (**O/W**, dilutes cleanly with water, conducts better); butter has water droplets dispersed in continuous fat/oil (**W/O**, dilutes with oil).
15. **a:** Converting a fresh precipitate back into a colloidal sol using a small amount of electrolyte (peptizing agent) is **peptization** — the exact opposite of coagulation!

---
## Unit-End Practice Set (40 Questions — 20 PYQ/Pattern & 20 Practice, Zero Overlap)

1. **[JEE Main 2024]** Which structure of protein remains intact after coagulation of egg white on boiling?
a) Primary
b) Tertiary
c) Secondary
d) Quaternary

2. **[AMUEEE/JEE Pattern Practice]** In the intermediate-pressure region where the Freundlich isotherm $\frac{x}{m} = kP^{1/n}$ fits experimental data accurately, the value of the exponent $\frac{1}{n}$ lies strictly between:
a) $1$ and $2$
b) $-1$ and $0$
c) $0$ and $1$
d) $2$ and $10$

3. **[AMUEEE/JEE Pattern Practice]** Which enthalpy range ($\Delta H$) correctly distinguishes chemisorption from physisorption?
a) Chemisorption: $-5\text{ to }-10\text{ kJ mol}^{-1}$; Physisorption: $-100\text{ to }-200\text{ kJ mol}^{-1}$
b) Chemisorption: $+80\text{ to }+240\text{ kJ mol}^{-1}$; Physisorption: $+20\text{ to }+40\text{ kJ mol}^{-1}$
c) Both lie between $-20\text{ and }-40\text{ kJ mol}^{-1}$
d) Chemisorption: $-80\text{ to }-240\text{ kJ mol}^{-1}$; Physisorption: $-20\text{ to }-40\text{ kJ mol}^{-1}$

4. **[AMUEEE/JEE Pattern Practice]** Plotting $\log_{10}(x/m)$ versus $\log_{10} P$ gives a straight line with slope $0.5$ and $y$-intercept $0.6020$ ($\log_{10} 4 = 0.6020$). What is the value of $x/m$ when $P = 9\text{ atm}$?
a) $6$
b) $12$
c) $18$
d) $36$

5. **[AMUEEE/JEE Pattern Practice]** Consider two statements about a solid catalyst in a reversible gaseous reaction:
Statement I: A catalyst speeds up both forward and reverse reactions to the same extent.
Statement II: A catalyst increases the equilibrium constant $K_p$ and produces a higher equilibrium yield.
Select the correct choice:
a) Both Statement I and Statement II are true
b) Statement I is false, Statement II is true
c) Statement I is true, Statement II is false
d) Both Statement I and Statement II are false

6. **[AMUEEE/JEE Pattern Practice]** Four gases $\text{H}_2$, $\text{CO}_2$, $\text{CH}_4$, and $\text{NH}_3$ have volumes adsorbed on $1\text{ g}$ of activated charcoal at $298\text{ K}$ equal to $4.7\text{ mL}$, $48\text{ mL}$, $16.2\text{ mL}$, and $181\text{ mL}$ (in random order). Which gas corresponds to $181\text{ mL}$ adsorbed?
a) $\text{NH}_3$ ($T_c = 406\text{ K}$)
b) $\text{CO}_2$ ($T_c = 304\text{ K}$)
c) $\text{CH}_4$ ($T_c = 190\text{ K}$)
d) $\text{H}_2$ ($T_c = 33\text{ K}$)

7. **[AMUEEE/JEE Pattern Practice]** Most biochemical enzyme-catalysed reactions inside the human body attain maximum catalytic speed around:
a) $T = 200\text{ K}$ and $\text{pH} = 1\text{–}2$
b) $T = 373\text{ K}$ and $\text{pH} = 12\text{–}13$
c) $T = 273\text{ K}$ and $\text{pH} = 9\text{–}11$
d) $T = 298\text{–}310\text{ K}$ and $\text{pH} = 5\text{–}7$

8. **[AMUEEE/JEE Pattern Practice]** Identify the reaction among the following that proceeds via **homogeneous catalysis**:
a) $4\text{HCl}(g) + \text{O}_2(g) \xrightarrow{\text{CuCl}_2(s)} 2\text{Cl}_2(g) + 2\text{H}_2\text{O}(g)$
b) $\text{CH}_3\text{COOC}_2\text{H}_5(l) + \text{H}_2\text{O}(l) \xrightarrow{\text{HCl}(aq)} \text{CH}_3\text{COOH}(aq) + \text{C}_2\text{H}_5\text{OH}(aq)$
c) $\text{Vegetable oil}(l) + \text{H}_2(g) \xrightarrow{\text{Ni}(s)} \text{Vanaspati ghee}(s)$
d) $2\text{SO}_2(g) + \text{O}_2(g) \xrightarrow{\text{Pt}(s)} 2\text{SO}_3(g)$

9. **[AMUEEE/JEE Pattern Practice]** Even trace impurities of arsenic oxide ($\text{As}_2\text{O}_3$) completely halt the oxidation of $\text{SO}_2$ over a platinum catalyst in the Contact process because $\text{As}_2\text{O}_3$ acts as a:
a) Shape-selective zeolite
b) Homogeneous promoter
c) Catalytic poison that irreversibly blocks active sites
d) Protective lyophilic colloid

10. **[AMUEEE/JEE Pattern Practice]** How do the adsorption isobars ($x/m$ vs $T$ at constant $P$) differ between physisorption and chemisorption?
a) Physisorption decreases monotonically with $T$; chemisorption rises to a maximum and then decreases
b) Physisorption increases monotonically with $T$; chemisorption decreases monotonically with $T$
c) Both stay completely flat and independent of $T$
d) Physisorption shows a sharp peak; chemisorption shows a sharp minimum

11. **[AMUEEE/JEE Pattern Practice]** Which electrolyte is MOST effective in coagulating a **positively charged** hydrated ferric oxide sol ($\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$)?
a) $\text{KCl}$
b) $\text{K}_2\text{SO}_4$
c) $\text{K}_3\text{PO}_4$
d) $\text{K}_4[\text{Fe(CN)}_6]$

12. **[AMUEEE/JEE Pattern Practice]** If $10\text{ mL}$ of $0.05\text{ M NaCl}$ solution is just required to completely coagulate $100\text{ mL}$ of a negative colloidal sol in $2\text{ hours}$, what is the flocculation value of $\text{NaCl}$?
a) $0.50\text{ mmol L}^{-1}$
b) $5.0\text{ mmol L}^{-1}$
c) $50\text{ mmol L}^{-1}$
d) $0.05\text{ mmol L}^{-1}$

13. **[AMUEEE/JEE Pattern Practice]** Gum arabic has a gold number of $0.15$. What minimum mass of gum arabic (in $\text{mg}$) prevents coagulation of **$100\text{ mL}$** of a standard red gold sol on adding $10\text{ mL}$ of $10\%\text{ NaCl}$ solution?
a) $0.015\text{ mg}$
b) $0.15\text{ mg}$
c) $1.5\text{ mg}$
d) $15\text{ mg}$

14. **[AMUEEE/JEE Pattern Practice]** During cleansing of greasy fabric with sodium stearate ($\text{C}_{17}\text{H}_{35}\text{COO}^-\text{Na}^+$) above its CMC, the structural orientation inside the spherical micelle is:
a) Hydrophobic hydrocarbon tails directed inward into grease; hydrophilic $-\text{COO}^-$ heads facing outward into water
b) Hydrophilic $-\text{COO}^-$ heads directed inward into grease; hydrophobic tails facing outward into water
c) All $\text{Na}^+$ ions trapped inside the oil core forming a neutral salt crystal
d) Random alignment with no distinction between head and tail

15. **[AMUEEE/JEE Pattern Practice]** Choose the option that lists ONLY **positively charged** colloidal sols:
a) $\text{As}_2\text{S}_3$, $\text{CdS}$, gold sol
b) Starch, gum, eosin dye
c) Clay, charcoal, congo red
d) $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$, haemoglobin, methylene blue

16. **[AMUEEE/JEE Pattern Practice]** Bredig's electrical arc method is best suited for preparing colloidal sols of:
a) Starch, gelatin, and egg albumin
b) Gold ($\text{Au}$), silver ($\text{Ag}$), and platinum ($\text{Pt}$)
c) Sodium chloride and cane sugar
d) $\text{As}_2\text{S}_3$ and $\text{Fe(OH)}_3$

17. **[AMUEEE/JEE Pattern Practice]** Compared to a true solution having the same mass of solute per litre, a colloidal dispersion shows:
a) Much higher osmotic pressure and freezing-point depression
b) Identical boiling-point elevation and no light scattering
c) Much lower colligative properties and a distinct Tyndall cone
d) Zero Tyndall effect and zero Brownian movement

18. **[AMUEEE/JEE Pattern Practice]** Which group lists typical emulsifying agents used to stabilize **W/O (water-in-oil)** emulsions?
a) Heavy metal salts of fatty acids, long-chain alcohols, and lampblack
b) Soluble soaps, proteins, and natural gums
c) Mineral acids like $\text{HCl}$ and $\text{H}_2\text{SO}_4$
d) Highly soluble ionic salts like $\text{NaCl}$ and $\text{KNO}_3$

19. **[AMUEEE/JEE Pattern Practice]** Triangular deltas form where muddy rivers meet the sea primarily because:
a) Sea water dilutes the clay particles into a true solution
b) River water evaporates instantly leaving sand mountains behind
c) Warm ocean currents convert clay into gas-in-liquid foam
d) Electrolytes present in sea water neutralize and coagulate the negatively charged colloidal clay

20. **[AMUEEE/JEE Pattern Practice]** What happens when a positively charged $\text{Fe(OH)}_3$ sol and a negatively charged $\text{As}_2\text{S}_3$ sol are mixed in approximately equal effective charge proportions?
a) Both sols become twice as stable due to double-layer expansion
b) Mutual coagulation occurs and both sols precipitate together
c) A homogeneous true solution of iron arsenite is formed
d) Gas evolution occurs vigorously

21. **[Practice Question]** For adsorption of a dissolved organic acid from aqueous solution onto charcoal, the Freundlich equation is modified by replacing equilibrium pressure $P$ with:
a) Volume of solution $V$
b) Viscosity of solvent $\eta$
c) Equilibrium molar concentration $C$
d) Molar mass of charcoal $M$

22. **[Practice Question]** A gas obeys the linear low-pressure Freundlich limit ($1/n = 1$). If $x/m = 0.04\text{ g g}^{-1}$ at $P = 0.10\text{ atm}$, what is $x/m$ at $P = 0.25\text{ atm}$ (still in the low-pressure region)?
a) $0.10\text{ g g}^{-1}$
b) $0.06\text{ g g}^{-1}$
c) $0.016\text{ g g}^{-1}$
d) $0.25\text{ g g}^{-1}$

23. **[Practice Question]** A powdered sample of activated charcoal adsorbs vastly more colour from raw sugar solution than an equal mass of charcoal kept as one solid lump because:
a) Powdering reverses $\Delta H$ from positive to negative
b) Powdering converts physisorption into a nuclear reaction
c) Solid lumps cannot touch liquid molecules at all
d) Powdering enormously increases the exposed surface area and residual surface forces

24. **[Practice Question]** When blood charcoal is shaken with a **very dilute** $\text{KCl}$ solution, the bulk concentration of $\text{KCl}$ slightly *increases* because the solvent water is preferentially adsorbed over the solute. This phenomenon is termed:
a) Occlusion
b) Negative adsorption
c) Positive adsorption
d) Chemisorption

25. **[Practice Question]** Why is chemisorption frequently referred to in physical chemistry as **activated adsorption**?
a) It proceeds only under radioactive irradiation
b) It requires no energy input whatsoever
c) It requires a definite activation energy ($E_a$) to initiate chemical bond formation on the surface
d) It occurs exclusively on activated carbon

26. **[Practice Question]** In brewing and carbohydrate hydrolysis, the enzyme **diastase** specifically converts:
a) Starch into maltose
b) Maltose into glucose
c) Sucrose into glucose and fructose
d) Urea into ammonia and carbon dioxide

27. **[Practice Question]** Unlike the purely empirical Freundlich isotherm, the theoretical **Langmuir adsorption isotherm** $\theta = \frac{KP}{1+KP}$ assumes:
a) Unlimited multilayer condensation at every pressure
b) Irreversible dissolution of gas into the metal bulk
c) Increasing enthalpy of adsorption as coverage rises
d) Uniform localized surface sites forming strictly a single monolayer at dynamic equilibrium

28. **[Practice Question]** During the titration of warm acidified oxalic acid with $\text{KMnO}_4$, the purple colour disappears slowly at first and then decolorizes almost instantly. This rate surge is due to **autocatalysis** by:
a) $\text{K}^+$ ions
b) $\text{Mn}^{2+}$ ions produced in the reaction
c) $\text{SO}_4^{2-}$ ions from $\text{H}_2\text{SO}_4$
d) Dissolved $\text{O}_2$ gas

29. **[Practice Question]** $1.0\text{ g}$ of a porous solid adsorbs $4.48\text{ mL}$ of $\text{N}_2$ gas at STP ($22.4\text{ L mol}^{-1}$) to build a complete monolayer. Given $N_A = 6.0 \times 10^{23}\text{ mol}^{-1}$ and cross-sectional area of one $\text{N}_2$ molecule $= 1.6 \times 10^{-19}\text{ m}^2$, the specific surface area of the solid is:
a) $9.6\text{ m}^2\text{ g}^{-1}$
b) $1.92\text{ m}^2\text{ g}^{-1}$
c) $19.2\text{ m}^2\text{ g}^{-1}$
d) $48.0\text{ m}^2\text{ g}^{-1}$

30. **[Practice Question]** Select the option that pairs each industrial process with its CORRECT heterogeneous catalyst:
a) Ostwald's process → $\text{Pt}$; Deacon's process → $\text{CuCl}_2$; Haber's process → $\text{Fe}$
b) Ostwald's process → $\text{Fe}$; Deacon's process → $\text{Ni}$; Haber's process → $\text{V}_2\text{O}_5$
c) Ostwald's process → $\text{CuCl}_2$; Deacon's process → $\text{Pt}$; Haber's process → $\text{Mo}$
d) Ostwald's process → $\text{Ni}$; Deacon's process → $\text{Fe}$; Haber's process → $\text{Cu}$

31. **[Practice Question]** Why are there only **8** types of colloidal dispersions instead of $3 \times 3 = 9$?
a) Solid-in-solid mixtures cannot exist stably
b) Liquid-in-liquid mixtures are always true solutions
c) Gas-in-solid foams violate Boyle's law
d) Gas-in-gas mixtures are always completely miscible homogeneous true solutions

32. **[Practice Question]** Match the everyday colloids with their exact class — **smoke**, **cheese**, and **ruby glass** are respectively:
a) Gel, foam, aerosol
b) Aerosol (solid in gas), gel (liquid in solid), solid sol (solid in solid)
c) Emulsion, solid sol, aerosol
d) Sol, emulsion, solid foam

33. **[Practice Question]** Choose the pairing that correctly classifies **gold sol**, **starch in water**, and **concentrated soap solution** respectively:
a) Macromolecular, associated, multimolecular
b) Associated, multimolecular, macromolecular
c) Multimolecular, macromolecular, associated (micelle)
d) Multimolecular, associated, macromolecular

34. **[Practice Question]** The potential difference established between the **fixed layer** of preferentially adsorbed ions and the **diffused layer** of counter-ions surrounding a colloidal particle is known as:
a) Zeta potential (electrokinetic potential)
b) Standard electrode potential
c) Activation energy barrier
d) Critical micelle potential

35. **[Practice Question]** Why does **ultrafiltration** retain colloidal particles while ordinary filter paper lets them pass right through?
a) Ultrafilter paper carries a strong magnetic charge
b) Ultrafilter paper is boiled in concentrated $\text{H}_2\text{SO}_4$
c) Ordinary filter paper dissolves colloidal particles
d) Soaking filter paper in **collodion** ($4\%$ nitrocellulose) shrinks its pores small enough to block colloids while passing tiny ions

36. **[Practice Question]** Separating cream or butterfat from milk inside a high-speed centrifuge is a classic application of:
a) Peptization
b) Demulsification
c) Electrodialysis
d) Chemisorption

37. **[Practice Question]** An unknown emulsion mixes smoothly with added oil, shows a uniformly tinted background with an oil-soluble dye, and conducts electricity very poorly. It is most likely:
a) Vanishing cream (O/W)
b) Fresh milk (O/W)
c) Cold cream or butter (W/O)
d) Soap lather (foam)

38. **[Practice Question]** Adding dilute $\text{FeCl}_3$ to **excess hot water** versus adding it to **excess $\text{NaOH}$** yields hydrated $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$ sols carrying which charges respectively?
a) Positive ($[\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}]\text{Fe}^{3+}$) and Negative ($[\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}]\text{OH}^-$)
b) Both positive
c) Negative and Positive
d) Both neutral

39. **[Practice Question]** A protective lyophilic colloid has a gold number of $0.04$. What minimum mass of this colloid is required to protect **$50\text{ mL}$** of a standard red gold sol from coagulation when $5\text{ mL}$ of $10\%\text{ NaCl}$ is added?
a) $0.008\text{ mg}$
b) $0.04\text{ mg}$
c) $0.40\text{ mg}$
d) $0.20\text{ mg}$

40. **[Practice Question]** Factory chimneys remove hazardous charged carbon smoke particles using a **Cottrell smoke precipitator**, which directly works on the principle of:
a) Dialysis through parchment membrane
b) Electrophoretic neutralization and precipitation by high-voltage electrodes
c) Reverse osmosis
d) Homogeneous acid catalysis

### Answer Key (Unit-End Practice Set)

1. a
2. c
3. d
4. b
5. c
6. a
7. d
8. b
9. c
10. a
11. d
12. b
13. c
14. a
15. d
16. b
17. c
18. a
19. d
20. b
21. c
22. a
23. d
24. b
25. c
26. a
27. d
28. b
29. c
30. a
31. d
32. b
33. c
34. a
35. d
36. b
37. c
38. a
39. d
40. b

### Detailed Explanations (Unit-End Practice Set)

1. **a:** Boiling egg white denatures the protein, destroying its quaternary, tertiary, and secondary structures (coagulating the colloidal albumin), while the **primary structure** (sequence of amino acids linked by peptide bonds) remains completely **intact**.
2. **c:** In the moderate-pressure Freundlich region, $n > 1$, so the fractional exponent **$1/n$** strictly obeys **$0 < 1/n < 1$** (typically $0.1\text{–}0.5$).
3. **d:** Both processes are **exothermic** ($\Delta H < 0$). Chemisorption forms strong chemical bonds ($-80\text{ to }-240\text{ kJ mol}^{-1}$), whereas physisorption involves weak van der Waals pulls ($-20\text{ to }-40\text{ kJ mol}^{-1}$).
4. **b:** Slope $= 1/n = 0.5$ and intercept $= \log_{10} k = 0.6020 \implies k = 4$. Thus $\frac{x}{m} = 4P^{0.5} = 4 \times 9^{1/2} = 4 \times 3 = 12$.
5. **c:** A catalyst lowers $E_a$ equally for forward and reverse directions (Statement I is **true**), helping equilibrium arrive faster without altering $K_p$ or equilibrium yield (Statement II is **false**).
6. **a:** Under identical conditions, the most easily liquefiable gas (highest critical temperature $T_c$) is physisorbed the most. **$\text{NH}_3$** ($T_c = 406\text{ K}$) has the highest $T_c$ among the four, matching $181\text{ mL}$.
7. **d:** Enzymes function optimally near human physiological conditions: **$T = 298\text{–}310\text{ K}$** ($25\text{–}37\,^\circ\text{C}$) and **$\text{pH} = 5\text{–}7$**. Higher temperature denatures the protein enzyme.
8. **b:** In acid-catalysed ester hydrolysis, reactants ($\text{CH}_3\text{COOC}_2\text{H}_5$, $\text{H}_2\text{O}$) and catalyst ($\text{HCl}$) all occupy a single liquid/aqueous phase (**homogeneous catalysis**). Options a, c, and d use solid catalysts.
9. **c:** **$\text{As}_2\text{O}_3$** adsorbs irreversibly onto platinum's active sites, preventing $\text{SO}_2$ and $\text{O}_2$ from reacting — textbook **catalytic poisoning**.
10. **a:** Physisorption needs no $E_a$ and is exothermic, so $x/m$ **drops continuously** as $T$ increases. Chemisorption needs $E_a$, so $x/m$ **rises initially**, peaks, and then drops as desorption takes over.
11. **d:** $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$ is a **positively charged** sol, so **anions** cause coagulation. By Hardy–Schulze rule, **$[\text{Fe(CN)}_6]^{4-}$** (valency $4$) outperforms $\text{PO}_4^{3-}$, $\text{SO}_4^{2-}$, and $\text{Cl}^-$.
12. **b:** Millimoles of $\text{NaCl} = 0.05\text{ M} \times 10\text{ mL} = 0.50\text{ mmol}$. Volume of sol $= 100\text{ mL} = 0.100\text{ L}$. Flocculation value $= \frac{0.50\text{ mmol}}{0.100\text{ L}} = 5.0\text{ mmol L}^{-1}$.
13. **c:** By definition, $0.15\text{ mg}$ of gum arabic protects **$10\text{ mL}$** of red gold sol (against $1\text{ mL}$ of $10\%\text{ NaCl}$). Scaling to $100\text{ mL}$ gives $0.15 \times \frac{100}{10} = 1.5\text{ mg}$.
14. **a:** In an aqueous micelle around grease, the nonpolar **hydrophobic $\text{C}_{17}\text{H}_{35}-$ tails** dissolve inside the oil droplet while the polar **hydrophilic $-\text{COO}^-$ heads** face outward into water.
15. **d:** Hydrated metallic oxides (**$\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$**), **haemoglobin (blood)**, and basic dyes (**methylene blue**) are all classic **positively charged sols**. All others listed are negative.
16. **b:** **Bredig's arc** vaporizes and condenses metals between submerged electrodes to yield noble-metal sols such as **$\text{Au, Ag, and Pt}$**.
17. **c:** Because many molecules aggregate into fewer colloidal particles, colloids exhibit **much smaller colligative properties** than true solutions of equal mass concentration, yet scatter light brightly (**Tyndall cone**).
18. **a:** Hydrophobic emulsifiers — **heavy metal salts of fatty acids, long-chain alcohols, and lampblack** — dissolve better in oil and stabilize **W/O** emulsions (whereas soluble soaps/proteins/gums stabilize O/W).
19. **d:** River water carries negatively charged colloidal clay particles. On mixing with salty seawater (rich in $\text{Na}^+, \text{Mg}^{2+}, \text{Ca}^{2+}$), the charges neutralize and clay **coagulates** to deposit a delta.
20. **b:** Mixing a **positive** sol ($\text{Fe(OH)}_3$) and a **negative** sol ($\text{As}_2\text{S}_3$) neutralizes both charges simultaneously, causing **mutual coagulation** and precipitation.
21. **c:** For adsorption of solutes from solution, Freundlich's law replaces equilibrium gas pressure $P$ by equilibrium molar concentration $C$: $\frac{x}{m} = kC^{1/n}$.
22. **a:** At low pressure ($1/n = 1$), $\frac{x}{m} = kP \implies \frac{x}{m} \propto P$. Thus at $P = 0.25\text{ atm}$, $\frac{x}{m} = 0.04 \times \frac{0.25}{0.10} = 0.10\text{ g g}^{-1}$.
23. **d:** Breaking a solid into fine powder multiplies its **exposed surface area** dramatically, exposing vastly more unbalanced surface sites for adsorption.
24. **b:** When solvent adsorbs preferentially over solute so the surface solute concentration falls below bulk concentration, the process is **negative adsorption**.
25. **c:** Unlike physisorption (nearly zero barrier), chemisorption requires overcoming an **activation energy ($E_a$)** to rearrange bonds with the solid surface — hence called **activated adsorption**.
26. **a:** **Diastase** hydrolyses starch into maltose. (Maltase converts maltose to glucose; invertase converts sucrose to glucose + fructose; urease converts urea to $\text{NH}_3 + \text{CO}_2$.)
27. **d:** **Langmuir's theory** models a homogeneous solid surface with identical localized sites that adsorb gas dynamically into a **strict monolayer** ($\theta = \frac{KP}{1+KP}$).
28. **b:** In the $\text{KMnO}_4$–oxalic acid redox reaction, the product **$\text{Mn}^{2+}$** acts as a catalyst for the same reaction (**autocatalysis**), accelerating decolorization once formed.
29. **c:** Moles of $\text{N}_2 = \frac{4.48 \times 10^{-3}}{22.4} = 2.0 \times 10^{-4}\text{ mol}$. Molecules $= (2.0 \times 10^{-4})(6.0 \times 10^{23}) = 1.2 \times 10^{20}$. Specific area $= (1.2 \times 10^{20})(1.6 \times 10^{-19}) = 19.2\text{ m}^2\text{ g}^{-1}$.
30. **a:** Classic textbook pairings: **Ostwald's process** ($\text{NH}_3 \to \text{NO}$) uses **$\text{Pt}$ gauze**; **Deacon's process** ($\text{HCl} \to \text{Cl}_2$) uses **$\text{CuCl}_2$**; **Haber's process** ($\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$) uses **$\text{Fe}$** (with $\text{Mo}$ promoter).
31. **d:** Two gases always intermix uniformly at the molecular level to form a **homogeneous true solution**, never a heterogeneous colloidal two-phase dispersion.
32. **b:** **Smoke** = solid carbon in air (aerosol); **cheese** = liquid fat/water trapped in solid protein network (gel); **ruby glass** = trace solid gold/colourant in solid glass (solid sol).
33. **c:** **Gold sol** = aggregated atoms (**multimolecular**); **starch** = giant polymer molecules (**macromolecular**); **soap above CMC** = ion clusters (**associated colloid / micelle**).
34. **a:** The potential difference between the **fixed adsorbed layer** and the **diffused counter-ion layer** in the Helmholtz electrical double layer is the **zeta (electrokinetic) potential**.
35. **d:** Treating ordinary filter paper with **collodion** ($4\%$ nitrocellulose in alcohol–ether) reduces its pore diameter so colloidal particles are retained while tiny dissolved ions pass through.
36. **b:** Centrifuging breaks the emulsion (milk) into separated fat (cream/butter) and watery layers — classic **demulsification**.
37. **c:** Mixing with oil, dissolving an oil-soluble dye continuously, and low electrical conductance are all diagnostic signatures of a **W/O (water-in-oil)** emulsion like **butter or cold cream**.
38. **a:** In **excess hot water**, hydrated oxide adsorbs excess **$\text{Fe}^{3+}$** (positive sol); in **excess $\text{NaOH}$**, it adsorbs excess **$\text{OH}^-$** (negative sol).
39. **d:** Scaling from the standard $10\text{ mL}$ volume: $\text{mass} = 0.04\text{ mg} \times \frac{50\text{ mL}}{10\text{ mL}} = 0.20\text{ mg}$.
40. **b:** A **Cottrell smoke precipitator** passes smoke past high-voltage charged plates ($> 30{,}000\text{ V}$); charged carbon/dust particles migrate, discharge, and settle (**electrophoresis**).
