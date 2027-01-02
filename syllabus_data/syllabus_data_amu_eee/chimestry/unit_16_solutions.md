# Unit 16: Solutions (Class 12)

## Complete List of AMUEEE Topics

- **Topic 16.1: Types of Solutions, Concentration Terms, Henry's Law and Raoult's Law** — Solute vs solvent; classification of solutions (gaseous, liquid, solid solutions and alloys); solubility of solids and gases in liquids; concentration expressions (mass percentage $w/w$, volume percentage $V/V$, mass-by-volume $w/V$, parts per million ppm, mole fraction $x$, molarity $M$, molality $m$, and temperature dependence); interconversions between $M$, $m$, and $x$; Henry's law ($p = K_H x$), meaning and units of $K_H$, temperature effect, and real-world applications (carbonated drinks, scuba diving, anoxia); Raoult's law for volatile liquids and for non-volatile solutes; vapour-phase composition via Dalton's law; ideal vs non-ideal solutions (positive and negative deviations, $\Delta H_{\text{mix}}$ and $\Delta V_{\text{mix}}$); minimum-boiling and maximum-boiling azeotropes.
- **Topic 16.2: Colligative Properties, Molar Mass Determination and van't Hoff Factor** — Definition and conditions of colligative properties; relative lowering of vapour pressure (RLVP, exact vs dilute form); elevation of boiling point ($\Delta T_b = i K_b m$, ebullioscopic constant $K_b$); depression of freezing point ($\Delta T_f = i K_f m$, cryoscopic constant $K_f$, antifreeze and road salting); osmosis, semipermeable membranes, osmotic pressure ($\pi = iCRT$), isotonic/hypotonic/hypertonic solutions, and reverse osmosis (RO desalination); molar mass determination from colligative properties (why $\pi$ suits polymers and proteins); abnormal molar mass due to dissociation or association; van't Hoff factor ($i$), degree of dissociation ($\alpha$), degree of association ($\alpha$), and ranking colligative properties of electrolyte vs non-electrolyte solutions.

---

## Topic 16.1: Types of Solutions, Concentration Terms, Henry's Law and Raoult's Law

#### Ground-Zero Foundation

Suppose you have never studied chemistry before. Take a glass of plain tap water and stir in one spoonful of table sugar until the white grains completely vanish. You cannot see the sugar anymore, and if you sip from the top with a straw or from the bottom, every single drop tastes **equally sweet**. That perfectly uniform, single-phase mixture is a **solution** (also called a **homogeneous mixture**).

Every solution has two roles:

- **Solvent:** The ingredient present in the **larger amount** (usually the one that sets the final physical state—in sugar water, it is the **water**).
- **Solute:** The ingredient dissolved inside the solvent (present in the **smaller amount**—in sugar water, it is the **sugar**). A solution with just one solute and one solvent (two components total) is called a **binary solution**. *(If you mix two liquids like ethanol and water in exact 50:50 volume, or when water is present with an acid like $98\%$ $\text{H}_2\text{SO}_4$, by convention the component whose physical phase matches the solution or the larger-amount component is called the solvent; for aqueous solutions, water is universally treated as the solvent in dilute cases.)*

**Are all solutions liquids?** Not at all! Any combination of solid, liquid, and gas can form a uniform solution—making **9 types** grouped by the **physical state of the solvent**:

- **Gaseous Solutions (solvent = gas):**
  - *Gas in gas:* Air (mixture of $\text{N}_2, \text{O}_2, \text{Ar}$, etc.).
  - *Liquid in gas:* Chloroform vapour mixed with nitrogen gas; humid air (water vapour in air).
  - *Solid in gas:* Camphor or iodine vapours in nitrogen gas.
- **Liquid Solutions (solvent = liquid):**
  - *Gas in liquid:* Oxygen ($\text{O}_2$) dissolved in pond water (lets fish breathe!), $\text{CO}_2$ in soda.
  - *Liquid in liquid:* Ethanol dissolved in water.
  - *Solid in liquid:* Glucose, sugar, or common salt ($\text{NaCl}$) dissolved in water.
- **Solid Solutions (solvent = solid):**
  - *Gas in solid:* Solution of hydrogen gas ($\text{H}_2$) adsorbed/absorbed inside palladium ($\text{Pd}$) metal!
  - *Liquid in solid:* Dental amalgam (liquid mercury $\text{Hg}$ dissolved in solid sodium $\text{Na}$).
  - *Solid in solid:* Alloys such as brass ($\text{Cu} + \text{Zn}$), bronze ($\text{Cu} + \text{Sn}$), and copper dissolved in gold.

**How do we measure "how strong" a solution is?** Imagine making a cup of tea:

- One cup has **1 spoon** of sugar in $200\text{ mL}$ of water (mildly sweet = **dilute**).
- Another cup has **4 spoons** of sugar in $200\text{ mL}$ of water (very sweet = **concentrated**).

In chemistry, "how many spoons per cup" is called **concentration**. Because different labs measure ingredients by **grams**, **millilitres**, or **moles** (where $1\text{ mole} = \frac{\text{mass}}{\text{molar mass}} = 6.022 \times 10^{23}$ particles), chemists use **7 exact ways** to express concentration:

- **Mass Percentage ($\%\,w/w$):** Grams of solute per $100\text{ g}$ of **solution** (solute + solvent). Used for industrial chemicals (e.g., $10\%\,w/w$ glucose = $10\text{ g}$ glucose + $90\text{ g}$ water).
- **Volume Percentage ($\%\,V/V$):** Millilitres of solute per $100\text{ mL}$ of **solution**. Used for liquid-in-liquid mixtures (e.g., $35\%\,V/V$ antifreeze ethylene glycol in car radiators).
- **Mass-by-Volume Percentage ($\%\,w/V$):** Grams of solute dissolved in $100\text{ mL}$ of **solution**. Common in medicine and pharmacy (e.g., $0.9\%\,w/V$ saline drip = $0.9\text{ g}$ $\text{NaCl}$ in $100\text{ mL}$ solution).
- **Parts Per Million (ppm):** Used when the solute is present in **tiny trace amounts** (like pollutants in air or dissolved oxygen in sea water). Imagine **1 drop** of dye in **1 million drops** of water!
- **Mole Fraction ($x$):** The fraction of total *molecules/moles* belonging to one component. It has **no units**, and all mole fractions in a mixture always add up to **$1$**!
- **Molarity ($M$):** Moles of solute in **$1\text{ litre}$ of solution**. Very convenient in labs because pipettes measure litres easily!
- **Molality ($m$):** Moles of solute in **$1\text{ kilogram}$ of pure solvent** (NOT total solution!).

**The Crucial Temperature Split:** When you warm up a liquid solution on a stove, its **volume expands** slightly, while its **mass and number of moles do not change at all**.
- Therefore, **volume-based terms** (**Molarity $M$**, $\%V/V$, $\%w/V$, and Normality $N$) **CHANGE with temperature**!
- Meanwhile, **mass-based terms** (**Molality $m$**, **Mole fraction $x$**, **$\%w/w$**, and mass-based **ppm**) are **INDEPENDENT of temperature**! *(That is why high-precision thermodynamic equations like $\Delta T_b$ and $\Delta T_f$ always use **molality $m$** instead of molarity $M$!)*

**What is Solubility & Vapour Pressure?**
- **Solubility** is the maximum amount of solute that can dissolve in a fixed amount of solvent at a given temperature. For **solids in liquids**, remember *"like dissolves like"*: polar/ionic solutes ($\text{NaCl}$, sugar) dissolve in polar solvents ($\text{H}_2\text{O}$), while nonpolar solutes (naphthalene, anthracene) dissolve in nonpolar solvents (benzene). Pressure has **almost zero effect** on solids in liquids (solids and liquids are nearly incompressible). By Le Chatelier's principle, if dissolving is endothermic ($\Delta_{\text{sol}} H > 0$), heating **increases** solubility; if exothermic ($\Delta_{\text{sol}} H < 0$), heating **decreases** solubility.
- **Dissolving a Gas in a Liquid:** Every gas dissolution in liquid is **exothermic** ($\Delta_{\text{sol}} H < 0$, because fast free gas molecules get trapped and release heat!). Therefore, **heating always decreases gas solubility**—that is why warm soda goes flat quickly, and fish prefer cold water! Meanwhile, **higher pressure pushes more gas into the liquid** (**Henry's law**).
- **Vapour Pressure:** Take a half-full **closed** bottle of water. Fast-moving molecules at the liquid surface constantly escape into the air space above (**evaporation**). Soon some vapour molecules bounce back into the liquid (**condensation**). At dynamic equilibrium (rate of evaporation = rate of condensation), the steady pressure pushed by the trapped vapour is called the **vapour pressure** ($P^\circ$ for a pure liquid). Higher temperature or weaker intermolecular glue $\implies$ higher vapour pressure!

#### Everyday Intuition

- **Sweetness of Tea (Concentration Terms):** Adding sugar to tea changes its *concentration*, not its identity. Whether you count sugar by grams ($\%w/w$), spoons per cup ($M$), or sugar molecules per water molecule ($x$), you are measuring the exact same sweetness on different rulers!
- **Cold-Drink Fizz & Scuba Divers (Henry's Law):** Soda factories seal $\text{CO}_2$ inside bottles at high pressure so lots of gas stays squeezed in the drink. Crack the cap and pressure drops to $1\text{ atm}$—the excess $\text{CO}_2$ bursts out as fizz! Similarly, deep-sea scuba divers breathe air under huge underwater pressure, forcing extra $\text{N}_2$ into their blood. If they swim up too fast, $\text{N}_2$ bubbles out inside veins causing painful **"bends"**—so diving tanks dilute air with **helium** ($11.7\%\text{ He}, 56.2\%\text{ N}_2, 32.1\%\text{ O}_2$), which is much less soluble in blood! At high altitudes, low air pressure puts less $\text{O}_2$ in climbers' blood, causing altitude sickness (**anoxia**).
- **Two Types of Rooms (Ideal vs Non-Ideal Solutions):** Suppose you mix molecules of liquid **A** and liquid **B**.
  - **Ideal solution:** **A** likes **B** *exactly as much* as **A** likes **A** and **B** likes **B** ($F_{A-B} = F_{A-A} = F_{B-B}$). Nobody gets happier or lonelier when mixed! Volume stays exact ($\Delta V_{\text{mix}} = 0$), no heat enters or leaves ($\Delta H_{\text{mix}} = 0$), and escaping tendency stays strictly proportional to mole fraction (**Raoult's law**).
  - **Positive deviation (Unhappy roommates):** **A** and **B** attract each other *less strongly* than their own kind ($F_{A-B} < F_{A-A}, F_{B-B}$). Example: ethanol + acetone (acetone slips between ethanol molecules and **breaks ethanol's H-bonds**!). Unhappy molecules **escape into vapour more eagerly** $\implies$ vapour pressure is **higher** than predicted, volume **expands** ($\Delta V_{\text{mix}} > 0$), heat is **absorbed** ($\Delta H_{\text{mix}} > 0$, mixture cools slightly), and boiling point **drops**!
  - **Negative deviation (Best friends):** **A** and **B** hug each other *more tightly* than their own kind ($F_{A-B} > F_{A-A}, F_{B-B}$). Example: chloroform ($\text{CHCl}_3$) + acetone ($(\text{CH}_3)_2\text{CO}$) form a brand-new **hydrogen bond** between them! Now molecules are **held back from evaporating** $\implies$ vapour pressure is **lower** than predicted, volume **shrinks** ($\Delta V_{\text{mix}} < 0$), heat is **released** ($\Delta H_{\text{mix}} < 0$, mixture warms slightly), and boiling point **rises**!

#### Step-by-Step Concept Mechanism

**1. Master Formulas for Concentration Terms**

Let component **1** be the **solvent** (mass $w_1$, molar mass $M_1$, moles $n_1 = w_1/M_1$) and component **2** be the **solute** (mass $w_2$, molar mass $M_2$, moles $n_2 = w_2/M_2$), with solution volume $V$ (in $\text{L}$ or $\text{mL}$) and density $d$ (in $\text{g mL}^{-1}$):

- **Mass Percentage:**
  $$\text{Mass } \% = \frac{w_2}{w_1 + w_2} \times 100$$
- **Volume Percentage:**
  $$\text{Volume } \% = \frac{V_2}{V_{\text{solution}}} \times 100$$
- **Mass-by-Volume Percentage:**
  $$\%\,w/V = \frac{w_2\text{ (g)}}{V_{\text{solution}}\text{ (mL)}} \times 100$$
- **Parts Per Million (ppm):**
  $$\text{ppm} = \frac{\text{mass of solute}}{\text{total mass of solution}} \times 10^6$$
- **Mole Fraction:**
  $$x_A = \frac{n_A}{n_A + n_B + n_C + \dots}, \qquad x_A + x_B + x_C + \dots = 1$$
- **Molarity ($M$, units $\text{mol L}^{-1}$):**
  $$M = \frac{n_2}{V\text{ (L)}} = \frac{w_2 \times 1000}{M_2 \times V\text{ (mL)}}$$
  *Dilution & Mixing:* $M_1 V_1 = M_2 V_2$ (dilution); $M_f = \frac{M_1 V_1 + M_2 V_2}{V_1 + V_2}$ (mixing two non-reacting solutions of the same solute).
- **Molality ($m$, units $\text{mol kg}^{-1}$):**
  $$m = \frac{n_2}{w_1\text{ (kg)}} = \frac{w_2 \times 1000}{M_2 \times w_1\text{ (g)}}$$
- **High-Yield Interconversions:**
  - From Molarity $M$ and density $d$ ($\text{g mL}^{-1}$) to Molality $m$:
    $$m = \frac{1000 M}{1000 d - M M_2}$$
    *(Derivation in one line: in $1\text{ L}$ solution, total mass $= 1000 d\text{ g}$, solute mass $= M M_2\text{ g}$, so solvent mass $= (1000 d - M M_2)\text{ g}$.)*
  - From mass $\%$ ($p$), density $d$ ($\text{g mL}^{-1}$) to Molarity $M$:
    $$M = \frac{10 \times (\%\,w/w) \times d}{M_2}$$
  - Between Mole Fraction ($x_2$) and Molality ($m$):
    $$m = \frac{1000\,x_2}{x_1 M_1} = \frac{1000\,x_2}{(1 - x_2) M_1}$$

**2. Henry's Law (Solubility of Gases in Liquids)**

At constant temperature, the partial pressure $p$ of a gas in the vapour phase above a liquid is directly proportional to the **mole fraction $x$** of the gas dissolved in the liquid:
$$p = K_H x$$
- **$K_H$** is **Henry's law constant** (same pressure units as $p$, e.g., $\text{bar}$, $\text{atm}$, $\text{kbar}$, $\text{mmHg}$, or $\text{Pa}$).
- **Crucial inverse rule:** At fixed $p$, $x = \frac{p}{K_H}$. **Higher $K_H$ $\implies$ LOWER solubility!**
- **What controls $K_H$?** Nature of gas, nature of **solvent**, and **temperature** ($K_H$ **increases** with temperature, explaining why gas solubility falls on heating!). Over the ideally dilute range, $K_H$ does **NOT** depend on gas concentration.
- **Limitations of Henry's law:** Valid only when pressure is not too high, temperature is not too low, and the gas **does NOT chemically react** with or dissociate/associate in the solvent (e.g., $\text{NH}_3$ and $\text{HCl}$ in water disobey Henry's law because they ionize/react!).

<svg id="u16t1-henry" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 250" width="820" height="250" role="img" aria-label="Diagram illustrating Henry's law: doubling gas pressure doubles dissolved gas concentration, plus a p versus x plot showing slope KH">
  <rect x="0" y="0" width="820" height="250" rx="12" fill="#f4f7fb" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Henry's Law: Pressure Drives Gas Solubility (p = K_H · x, at constant T)</text>

  <!-- Left Cylinder: Low Pressure -->
  <rect x="35" y="45" width="160" height="175" rx="6" fill="#ffffff" stroke="#475569" stroke-width="2"/>
  <rect x="37" y="140" width="156" height="78" fill="#dbeafe"/>
  <line x1="37" y1="140" x2="193" y2="140" stroke="#2563eb" stroke-width="1.5"/>
  <!-- Piston High -->
  <rect x="37" y="68" width="156" height="12" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
  <rect x="108" y="38" width="14" height="30" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
  <text x="115" y="61" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#0f172a">P = 1 atm</text>
  <!-- 4 Gas dots above -->
  <circle cx="66" cy="98" r="4" fill="#dc2626"/>
  <circle cx="105" cy="116" r="4" fill="#dc2626"/>
  <circle cx="145" cy="95" r="4" fill="#dc2626"/>
  <circle cx="168" cy="122" r="4" fill="#dc2626"/>
  <!-- 2 Dissolved dots -->
  <circle cx="82" cy="168" r="4" fill="#dc2626"/>
  <circle cx="144" cy="190" r="4" fill="#dc2626"/>
  <text x="115" y="237" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155">Low P → Low x (2 dots)</text>

  <!-- Arrow between cylinders -->
  <line x1="210" y1="132" x2="262" y2="132" stroke="#0f172a" stroke-width="2.2"/>
  <polygon points="262,126 274,132 262,138" fill="#0f172a"/>
  <text x="242" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#1d4ed8">2× pressure</text>

  <!-- Right Cylinder: High Pressure -->
  <rect x="285" y="45" width="160" height="175" rx="6" fill="#ffffff" stroke="#475569" stroke-width="2"/>
  <rect x="287" y="140" width="156" height="78" fill="#dbeafe"/>
  <line x1="287" y1="140" x2="443" y2="140" stroke="#2563eb" stroke-width="1.5"/>
  <!-- Piston Low -->
  <rect x="287" y="92" width="156" height="12" fill="#64748b" stroke="#334155" stroke-width="1"/>
  <rect x="358" y="62" width="14" height="30" fill="#64748b" stroke="#334155" stroke-width="1"/>
  <rect x="341" y="49" width="48" height="13" rx="2" fill="#f59e0b" stroke="#92400e" stroke-width="1"/>
  <text x="365" y="59" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="bold" fill="#451a03">2 atm</text>
  <!-- 8 Gas dots above -->
  <circle cx="305" cy="115" r="4" fill="#dc2626"/>
  <circle cx="326" cy="128" r="4" fill="#dc2626"/>
  <circle cx="348" cy="113" r="4" fill="#dc2626"/>
  <circle cx="368" cy="126" r="4" fill="#dc2626"/>
  <circle cx="388" cy="114" r="4" fill="#dc2626"/>
  <circle cx="408" cy="129" r="4" fill="#dc2626"/>
  <circle cx="426" cy="115" r="4" fill="#dc2626"/>
  <circle cx="318" cy="110" r="4" fill="#dc2626"/>
  <!-- 4 Dissolved dots -->
  <circle cx="318" cy="162" r="4" fill="#dc2626"/>
  <circle cx="365" cy="182" r="4" fill="#dc2626"/>
  <circle cx="410" cy="166" r="4" fill="#dc2626"/>
  <circle cx="335" cy="200" r="4" fill="#dc2626"/>
  <text x="365" y="237" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155">High P → High x (4 dots)</text>

  <!-- Mini p vs x Plot -->
  <rect x="490" y="45" width="305" height="175" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <line x1="538" y1="196" x2="770" y2="196" stroke="#334155" stroke-width="1.6"/>
  <line x1="538" y1="196" x2="538" y2="62" stroke="#334155" stroke-width="1.6"/>
  <text x="654" y="213" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155">Mole fraction of gas in liquid (x)</text>
  <text x="512" y="132" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155" transform="rotate(-90 512 132)">Partial pressure (p)</text>
  <!-- Steep line: High KH -->
  <line x1="538" y1="196" x2="640" y2="70" stroke="#dc2626" stroke-width="2.4"/>
  <text x="646" y="76" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">High K_H (low solubility)</text>
  <!-- Gentle line: Low KH -->
  <line x1="538" y1="196" x2="758" y2="112" stroke="#16a34a" stroke-width="2.4"/>
  <text x="665" y="158" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#15803d">Low K_H (high solubility)</text>
  <text x="642" y="237" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155">Slope = K_H (increases with temperature T)</text>
</svg>

**3. Raoult's Law — Case 1: Two Volatile Liquids ($A$ and $B$)**

For an ideal binary solution of two volatile liquids $A$ and $B$, the partial vapour pressure of each component equals its pure-state vapour pressure multiplied by its **liquid-phase mole fraction**:
$$p_A = P_A^\circ x_A, \qquad p_B = P_B^\circ x_B$$
By Dalton's law, the total vapour pressure above the solution is:
$$P_{\text{total}} = p_A + p_B = P_A^\circ x_A + P_B^\circ (1 - x_A) = P_B^\circ + (P_A^\circ - P_B^\circ) x_A$$
**Vapour-Phase Composition ($y_A, y_B$):** The vapour is ALWAYS richer in the **more volatile** component (the one with higher $P^\circ$)! By Dalton's law in the gas phase:
$$p_A = y_A P_{\text{total}} \implies y_A = \frac{p_A}{P_{\text{total}}} = \frac{P_A^\circ x_A}{P_A^\circ x_A + P_B^\circ x_B}, \qquad y_B = 1 - y_A$$
And eliminating $x_A$ and $x_B$ gives the famous **vapour-composition shortcut** (valid for ideal solutions):
$$\frac{1}{P_{\text{total}}} = \frac{y_A}{P_A^\circ} + \frac{y_B}{P_B^\circ}$$

**4. Raoult's Law — Case 2: Non-Volatile Solute (component 2) in Volatile Solvent (component 1)**

A non-volatile solute (like glucose, urea, or sugar) has $P_2^\circ = 0$, so it blocks part of the liquid surface and lowers the solvent's vapour pressure to $P_s = p_1$:
$$P_s = P_1^\circ x_1 = P_1^\circ (1 - x_2) \implies \frac{P_1^\circ - P_s}{P_1^\circ} = x_2$$
Notice also that **Raoult's law is a special case of Henry's law**: compare $p_A = P_A^\circ x_A$ with $p_A = K_H x_A$ — they become identical when $K_H = P_A^\circ$!

**5. Ideal vs Non-Ideal Solutions & Azeotropes**

- **Ideal Solutions** (obey Raoult's law at ALL concentrations and temperatures):
  - Interactions: $F_{A-B} = F_{A-A} = F_{B-B}$.
  - Thermodynamics: $\Delta H_{\text{mix}} = 0$, $\Delta V_{\text{mix}} = 0$, $\Delta S_{\text{mix}} > 0$, $\Delta G_{\text{mix}} < 0$ (mixing is spontaneous due to entropy!).
  - Classic examples: benzene + toluene; *n*-hexane + *n*-heptane; bromoethane + chloroethane; chlorobenzene + bromobenzene.
- **Non-Ideal Solutions with Positive Deviation** ($p_A > P_A^\circ x_A$, $p_B > P_B^\circ x_B$, $P_{\text{total}} > P_A^\circ x_A + P_B^\circ x_B$):
  - Interactions: $F_{A-B} < F_{A-A}, F_{B-B}$.
  - Signs: $\Delta H_{\text{mix}} > 0$ (endothermic), $\Delta V_{\text{mix}} > 0$ (volume expands).
  - Boiling point: **decreases** (easier to boil!).
  - Classic examples: ethanol + acetone; ethanol + water; ethanol + cyclohexane; $\text{CS}_2$ + acetone; $\text{CCl}_4$ + methanol; $\text{CCl}_4$ + $\text{CHCl}_3$.
- **Non-Ideal Solutions with Negative Deviation** ($p_A < P_A^\circ x_A$, $p_B < P_B^\circ x_B$, $P_{\text{total}} < P_A^\circ x_A + P_B^\circ x_B$):
  - Interactions: $F_{A-B} > F_{A-A}, F_{B-B}$.
  - Signs: $\Delta H_{\text{mix}} < 0$ (exothermic), $\Delta V_{\text{mix}} < 0$ (volume contracts).
  - Boiling point: **increases** (harder to boil!).
  - Classic examples: chloroform ($\text{CHCl}_3$) + acetone; phenol + aniline; $\text{HNO}_3$ + water; $\text{HCl}$ + water; $\text{H}_2\text{SO}_4$ + water; acetone + aniline; $\text{CHCl}_3$ + benzene.
- **Azeotropes (Constant-Boiling Mixtures):** Binary non-ideal mixtures that at one specific composition have the **exact same composition in liquid and vapour** ($y_A = x_A$) and boil at a **constant temperature**. Because liquid and vapour are identical, **azeotropes CANNOT be separated by fractional distillation!**
  - **Minimum-boiling azeotrope:** Formed by large **positive deviation** solutions (boils *below* both pure liquids). Example: **$95\%$ (by volume) ethanol + $5\%$ water** (boils at $351.1\text{ K}$, lower than ethanol $351.5\text{ K}$ and water $373\text{ K}$).
  - **Maximum-boiling azeotrope:** Formed by large **negative deviation** solutions (boils *above* both pure liquids). Example: **$68\%$ (by mass) $\text{HNO}_3$ + $32\%$ water** (boils at $393.5\text{ K}$, higher than $\text{HNO}_3$ $359\text{ K}$ and water $373\text{ K}$).

<svg id="u16t1-raoult" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 315" width="920" height="315" role="img" aria-label="Three-panel Raoult's law graph comparing ideal solution straight lines, positive deviation upward curves with minimum-boiling azeotrope peak, and negative deviation downward curves with maximum-boiling azeotrope dip">
  <rect x="0" y="0" width="920" height="315" rx="12" fill="#f4f7fb" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="460" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Raoult's Law: Vapour Pressure vs Mole Fraction (assuming pure P°_A &gt; P°_B)</text>

  <!-- PANEL A: IDEAL SOLUTION -->
  <rect x="18" y="38" width="280" height="260" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="158" y="57" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">(a) Ideal Solution</text>
  <!-- Plot box axes -->
  <line x1="56" y1="248" x2="268" y2="248" stroke="#334155" stroke-width="1.6"/>
  <line x1="56" y1="248" x2="56" y2="70" stroke="#334155" stroke-width="1.6"/>
  <line x1="268" y1="248" x2="268" y2="70" stroke="#334155" stroke-width="1.6"/>
  <!-- Ideal lines -->
  <line x1="56" y1="248" x2="268" y2="102" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4"/>
  <line x1="56" y1="185" x2="268" y2="248" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,4"/>
  <line x1="56" y1="185" x2="268" y2="102" stroke="#dc2626" stroke-width="2.6"/>
  <!-- Points and labels -->
  <circle cx="56" cy="185" r="3.5" fill="#16a34a"/>
  <circle cx="268" cy="102" r="3.5" fill="#2563eb"/>
  <text x="50" y="189" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#15803d">P°_B</text>
  <text x="273" y="106" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1d4ed8">P°_A</text>
  <text x="160" y="133" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626" transform="rotate(-21 160 133)">P_total = p_A + p_B</text>
  <text x="210" y="160" font-family="Arial, sans-serif" font-size="10" fill="#2563eb">p_A</text>
  <text x="108" y="216" font-family="Arial, sans-serif" font-size="10" fill="#16a34a">p_B</text>
  <text x="56" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">x_A=0</text>
  <text x="56" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">x_B=1</text>
  <text x="268" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">x_A=1</text>
  <text x="268" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">x_B=0</text>
  <text x="158" y="291" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">ΔH_mix = 0, ΔV_mix = 0</text>

  <!-- PANEL B: POSITIVE DEVIATION -->
  <rect x="320" y="38" width="280" height="260" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="460" y="57" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#b45309">(b) Positive Deviation</text>
  <line x1="358" y1="248" x2="570" y2="248" stroke="#334155" stroke-width="1.6"/>
  <line x1="358" y1="248" x2="358" y2="70" stroke="#334155" stroke-width="1.6"/>
  <line x1="570" y1="248" x2="570" y2="70" stroke="#334155" stroke-width="1.6"/>
  <!-- Ideal reference dashed -->
  <line x1="358" y1="248" x2="570" y2="102" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
  <line x1="358" y1="185" x2="570" y2="248" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
  <line x1="358" y1="185" x2="570" y2="102" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
  <!-- Upward bulging actual curves -->
  <path d="M 358 185 Q 485 26 570 102" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <path d="M 358 248 Q 450 140 570 102" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 358 185 Q 470 182 570 248" fill="none" stroke="#16a34a" stroke-width="2"/>
  <!-- Azeotrope Peak dot -->
  <circle cx="510" cy="77" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>
  <text x="455" y="75" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#b91c1c">Max VP peak</text>
  <text x="455" y="86" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#b91c1c">(min-BP azeotrope)</text>
  <text x="352" y="189" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#15803d">P°_B</text>
  <text x="575" y="106" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1d4ed8">P°_A</text>
  <text x="358" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">x_A=0</text>
  <text x="570" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">x_A=1</text>
  <text x="460" y="278" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">A–B weaker | ΔH_mix &gt; 0, ΔV_mix &gt; 0</text>
  <text x="460" y="291" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#64748b">e.g. Ethanol + Acetone / CS₂ + Acetone</text>

  <!-- PANEL C: NEGATIVE DEVIATION -->
  <rect x="622" y="38" width="280" height="260" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="762" y="57" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#6b21a8">(c) Negative Deviation</text>
  <line x1="660" y1="248" x2="872" y2="248" stroke="#334155" stroke-width="1.6"/>
  <line x1="660" y1="248" x2="660" y2="70" stroke="#334155" stroke-width="1.6"/>
  <line x1="872" y1="248" x2="872" y2="70" stroke="#334155" stroke-width="1.6"/>
  <!-- Ideal reference dashed -->
  <line x1="660" y1="248" x2="872" y2="102" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
  <line x1="660" y1="185" x2="872" y2="248" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
  <line x1="660" y1="185" x2="872" y2="102" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4"/>
  <!-- Downward sagging actual curves -->
  <path d="M 660 185 Q 720 265 872 102" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <path d="M 660 248 Q 785 208 872 102" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 660 185 Q 750 242 872 248" fill="none" stroke="#16a34a" stroke-width="2"/>
  <!-- Azeotrope Dip dot -->
  <circle cx="710" cy="211" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/>
  <text x="774" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#6b21a8">Min VP dip</text>
  <text x="774" y="229" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#6b21a8">(max-BP azeotrope)</text>
  <text x="654" y="189" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#15803d">P°_B</text>
  <text x="877" y="106" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1d4ed8">P°_A</text>
  <text x="660" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">x_A=0</text>
  <text x="872" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">x_A=1</text>
  <text x="762" y="278" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">A–B stronger | ΔH_mix &lt; 0, ΔV_mix &lt; 0</text>
  <text x="762" y="291" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#64748b">e.g. CHCl₃ + Acetone / HNO₃ + H₂O</text>
</svg>

#### Symbols & Conditions

- **$w_1, w_2$**: Mass of solvent and mass of solute (in $\text{g}$). Total mass of solution $= w_1 + w_2$.
- **$M_1, M_2$**: Molar mass of solvent and solute ($\text{g mol}^{-1}$). For water, $M_1 = 18\text{ g mol}^{-1}$; for $1\text{ L}$ pure water ($1000\text{ g}$), $n_1 \approx 55.55\text{ mol}$.
- **$M$ vs $m$**: Capital **$M$** = molarity ($\text{mol L}^{-1}$ **solution**, **depends on $T$**); lowercase **$m$** = molality ($\text{mol kg}^{-1}$ **solvent**, **independent of $T$**).
- **$x_A$ vs $y_A$**: $x_A$ = mole fraction in **liquid phase**; $y_A$ = mole fraction in **vapour phase**. They are equal **only** for an azeotropic composition (or if $P_A^\circ = P_B^\circ$).
- **$p_A, P_A^\circ, P_{\text{total}}$**: Partial vapour pressure of $A$ in mixture, vapour pressure of pure $A$, and total vapour pressure (all in matching pressure units: $1\text{ atm} = 760\text{ mmHg} = 1.01325\text{ bar} = 1.01325 \times 10^5\text{ Pa}$).
- **$K_H$**: Henry's law constant (units match pressure, e.g. $\text{kbar}$, $\text{mmHg}$, $\text{Pa}$). Higher $K_H$ = lower solubility at given $p$. Valid for ideally dilute, non-reacting gases.
- **$\Delta H_{\text{mix}}, \Delta V_{\text{mix}}$**: Enthalpy and volume changes upon mixing pure liquids. Positive deviation: both $> 0$. Negative deviation: both $< 0$. Ideal: both $= 0$ (but $\Delta S_{\text{mix}} > 0$ and $\Delta G_{\text{mix}} < 0$ for **all** spontaneous solutions!).

#### Common Mistakes & Traps

- **Confusing solution mass with solvent mass in molality:** Putting $w_1 + w_2$ in the denominator of $m$ gives wrong answers! Always subtract solute mass from total solution mass to get $w_1$ (pure solvent).
- **Forgetting unit conversion in Henry's law:** Often $p$ is given in $\text{atm}$ while $K_H$ is in $\text{mmHg}$ or $\text{kbar}$ ($1\text{ kbar} = 10^3\text{ bar} = 10^8\text{ Pa}$; $1\text{ atm} = 760\text{ mmHg}$). Match units before dividing!
- **Mixing up $x_A$ and $y_A$ in Raoult's law:** $p_A = P_A^\circ x_A$ uses the **liquid** mole fraction, whereas $p_A = y_A P_{\text{total}}$ uses the **vapour** mole fraction. Never write $y_A = P_A^\circ x_A$!
- **Assuming $\Delta S_{\text{mix}} = 0$ for an ideal solution:** False! Mixing two different liquids always increases disorder, so $\Delta S_{\text{mix}} > 0$ and $\Delta G_{\text{mix}} < 0$ even when $\Delta H_{\text{mix}} = 0$ and $\Delta V_{\text{mix}} = 0$.
- **Swapping minimum- and maximum-boiling azeotropes:** Higher vapour pressure means the liquid reaches $1\text{ atm}$ at a **lower** temperature! So **positive deviation** $\implies$ higher VP $\implies$ **minimum-boiling** azeotrope; **negative deviation** $\implies$ lower VP $\implies$ **maximum-boiling** azeotrope.
- **Thinking $K_H$ changes with concentration:** Within the dilute range, $K_H$ depends only on temperature, gas identity, and solvent identity—NOT on concentration!
- **Forgetting $\text{HCl}/\text{NH}_3$ exceptions in Henry's law:** Gases that react with water ($\text{NH}_3$, $\text{HCl}$, $\text{SO}_2$) do NOT obey simple $p = K_H x$.

#### Speed Shortcuts

- **Temperature-dependence 1-second test:** Contains **"Volume" or "Litre"** ($M, N, \%V/V, \%w/V$)? **Depends on $T$!** Contains only **"Mass" or "Moles"** ($m, x, \%w/w$, mass ppm)? **Independent of $T$!**
- **Molarity-to-Molality lightning rule:** $m = \frac{1000 M}{1000 d - M M_2}$. For dilute aqueous solutions ($d \approx 1$), $m \approx M$.
- **Pure-liquid vapour-pressure check:** Total pressure $P_{\text{total}}$ of an **ideal** solution MUST lie strictly **between** $P_A^\circ$ and $P_B^\circ$! If you know $y_A$, compute $P_{\text{total}}$ instantly via $\frac{1}{P_{\text{total}}} = \frac{y_A}{P_A^\circ} + \frac{y_B}{P_B^\circ}$.
- **Memory hook for deviations:**
  - **P**ositive = **P**ush apart (**A–B** weaker, **P**ressure up, **B**oiling down, $\Delta H > 0, \Delta V > 0$). Example trigger: **Alcohol + Nonpolar / Acetone** breaks H-bonds!
  - **N**egative = **N**earer together (**A–B** stronger, **V**apour pressure down, **B**oiling up, $\Delta H < 0, \Delta V < 0$). Example trigger: **$\text{CHCl}_3$ + Acetone** (forms H-bond) or **Strong Acid + Water**!
- **Moles of $1\text{ L}$ water:** Memorize $n_{\text{H}_2\text{O}} = \frac{1000}{18} \approx 55.55\text{ mol}$. So for very dilute aqueous gas solutions, molarity of gas $\approx 55.55 \times x_{\text{gas}}$!

### Solved Examples

#### Example 1: All Four Concentration Terms at Once
A solution is prepared by dissolving $10\text{ g}$ of $\text{NaOH}$ ($M_2 = 40\text{ g mol}^{-1}$) in $90\text{ g}$ of water ($M_1 = 18\text{ g mol}^{-1}$). If the density of the resulting solution is $1.08\text{ g mL}^{-1}$, calculate (i) mass percentage, (ii) mole fraction of $\text{NaOH}$, (iii) molality, and (iv) molarity.

**Solution:**
- Total mass of solution $= 10 + 90 = 100\text{ g}$.
- Moles: $n_{\text{NaOH}} = \frac{10}{40} = 0.25\text{ mol}$; $n_{\text{H}_2\text{O}} = \frac{90}{18} = 5.0\text{ mol}$.
- Volume of solution: $V = \frac{m_{\text{soln}}}{d} = \frac{100}{1.08} = 92.59\text{ mL} = 0.09259\text{ L}$.
1. $\text{Mass } \% = \frac{10}{100} \times 100 = 10\%\,w/w$.
2. $x_{\text{NaOH}} = \frac{0.25}{0.25 + 5.0} = \frac{0.25}{5.25} = \frac{1}{21} \approx 0.0476$.
3. $m = \frac{n_{\text{NaOH}}}{w_1\text{ (kg)}} = \frac{0.25}{0.090} \approx 2.78\text{ mol kg}^{-1}$ (note: we used $0.090\text{ kg}$ pure water, NOT $0.100\text{ kg}$!).
4. $M = \frac{n_{\text{NaOH}}}{V\text{ (L)}} = \frac{0.25}{100/(1.08 \times 1000)} = 0.25 \times 10.8 = 2.70\text{ mol L}^{-1}$.

#### Example 2: Molarity to Molality & Mole Fraction Conversion
Calculate the molality and mole fraction of $\text{H}_2\text{SO}_4$ in a $2.0\text{ M}$ aqueous $\text{H}_2\text{SO}_4$ solution whose density is $1.12\text{ g mL}^{-1}$. ($M_{\text{H}_2\text{SO}_4} = 98\text{ g mol}^{-1}$.)

**Solution:**
Take a basis of $1\text{ L}$ ($1000\text{ mL}$) of solution:
- Moles of $\text{H}_2\text{SO}_4$: $n_2 = 2.0\text{ mol}$.
- Mass of $\text{H}_2\text{SO}_4$: $w_2 = 2.0 \times 98 = 196\text{ g}$.
- Total mass of $1\text{ L}$ solution: $1000 \times 1.12 = 1120\text{ g}$.
- Mass of pure water (solvent): $w_1 = 1120 - 196 = 924\text{ g} = 0.924\text{ kg}$.
- **Molality:** $m = \frac{2.0}{0.924} \approx 2.16\text{ mol kg}^{-1}$. *(Shortcut check: $\frac{1000 \times 2}{1120 - 196} = \frac{2000}{924} = 2.16$!)*
- Moles of water: $n_1 = \frac{924}{18} = 51.33\text{ mol}$.
- **Mole fraction:** $x_{\text{H}_2\text{SO}_4} = \frac{2.0}{2.0 + 51.33} = \frac{2.0}{53.33} = 0.0375$.

#### Example 3: Dissolved Oxygen by Henry's Law
At $298\text{ K}$, Henry's law constant $K_H$ for oxygen gas in water is $3.30 \times 10^7\text{ mmHg}$. If the partial pressure of $\text{O}_2$ in air at sea level is $0.21\text{ atm}$, find (i) the mole fraction of $\text{O}_2$ dissolved in water and (ii) its approximate molarity in $\text{mol L}^{-1}$.

**Solution:**
- Convert partial pressure to $\text{mmHg}$: $p_{\text{O}_2} = 0.21 \times 760 = 159.6\text{ mmHg}$.
- Apply Henry's law:
  $$x_{\text{O}_2} = \frac{p_{\text{O}_2}}{K_H} = \frac{159.6}{3.30 \times 10^7} \approx 4.84 \times 10^{-6}$$
- Because the solution is extremely dilute, $1\text{ L}$ of water contains $n_1 = \frac{1000}{18} = 55.55\text{ mol}$ water, and $n_{\text{O}_2} \ll n_1$:
  $$x_{\text{O}_2} \approx \frac{n_{\text{O}_2}}{55.55} \implies n_{\text{O}_2} \approx 4.84 \times 10^{-6} \times 55.55 \approx 2.69 \times 10^{-4}\text{ mol L}^{-1}$$

#### Example 4: Ideal Binary Solution & Vapour-Phase Composition
At $300\text{ K}$, the vapour pressures of pure benzene ($M = 78$) and pure toluene ($M = 92$) are $100\text{ mmHg}$ and $40\text{ mmHg}$, respectively. If $78\text{ g}$ of benzene and $92\text{ g}$ of toluene are mixed to form an ideal solution, calculate (i) the total vapour pressure and (ii) the mole fractions of benzene and toluene in the vapour phase.

**Solution:**
- Moles: $n_{\text{B}} = \frac{78}{78} = 1\text{ mol}$; $n_{\text{T}} = \frac{92}{92} = 1\text{ mol}$.
- Liquid mole fractions: $x_{\text{B}} = 0.5$, $x_{\text{T}} = 0.5$.
- Partial pressures (Raoult's law): $p_{\text{B}} = 0.5 \times 100 = 50\text{ mmHg}$; $p_{\text{T}} = 0.5 \times 40 = 20\text{ mmHg}$.
- Total vapour pressure: $P_{\text{total}} = 50 + 20 = 70\text{ mmHg}$.
- Vapour mole fractions (Dalton's law):
  $$y_{\text{B}} = \frac{50}{70} = \frac{5}{7} \approx 0.714, \qquad y_{\text{T}} = \frac{20}{70} = \frac{2}{7} \approx 0.286$$
*(Sanity check: vapour is richer in benzene—$0.714 > 0.500$—because benzene has the higher pure vapour pressure!)*

#### Example 5: Vapour Pressure of a Non-Volatile Solute Solution
At $25\,^\circ\text{C}$, pure water has a vapour pressure of $24.0\text{ mmHg}$. Calculate the exact vapour pressure and lowering of vapour pressure when $18\text{ g}$ of glucose ($M = 180\text{ g mol}^{-1}$) is dissolved in $180\text{ g}$ of water. Also compare with the dilute-solution approximation.

**Solution:**
- Moles: $n_2 = \frac{18}{180} = 0.10\text{ mol}$ (glucose); $n_1 = \frac{180}{18} = 10.0\text{ mol}$ (water).
- **Exact Raoult's law:**
  $$\frac{P_1^\circ - P_s}{P_1^\circ} = x_2 = \frac{n_2}{n_1 + n_2} = \frac{0.10}{10.0 + 0.10} = \frac{0.10}{10.10} \approx 0.009901$$
  $$\Delta P = 24.0 \times \frac{0.10}{10.10} \approx 0.238\text{ mmHg}, \qquad P_s = 24.0 - 0.238 = 23.76\text{ mmHg}$$
- **Dilute approximation ($n_2 \ll n_1$):** $\Delta P \approx P_1^\circ \frac{n_2}{n_1} = 24.0 \times \frac{0.10}{10.0} = 0.240\text{ mmHg}$ (agrees to within $1\%$!).

### "Try These"

1. **[JEE Main 2024]** The quantity which changes with temperature is:

a) Molarity

b) Mass percentage

c) Molality

d) Mole fraction

2. **[JEE Main 2024]** The molarity ($M$) of an aqueous solution containing $5.85\text{ g}$ of $\text{NaCl}$ in $500\text{ mL}$ of solution is (Given: molar mass of $\text{Na} = 23$, $\text{Cl} = 35.5\text{ g mol}^{-1}$):

a) $2$

b) $20$

c) $4$

d) $0.2$

3. **[JEE Main 2024]** If a substance $A$ dissolves in a solution of a mixture of $B$ and $C$ with their respective number of moles as $n_A$, $n_B$, and $n_C$, the mole fraction of $C$ in the solution is:

a) $\frac{n_C}{n_A \times n_B \times n_C}$

b) $\frac{n_C}{n_A + n_B + n_C}$

c) $\frac{n_C}{n_A - n_B - n_C}$

d) $\frac{n_B}{n_A + n_B}$

4. **[JEE Main 2024]** A solution of two miscible liquids showing negative deviation from Raoult's law will have:

a) increased vapour pressure, increased boiling point

b) increased vapour pressure, decreased boiling point

c) decreased vapour pressure, decreased boiling point

d) decreased vapour pressure, increased boiling point

5. **[JEE Main 2024]** Identify the mixture that shows positive deviation from Raoult's law:

a) $(\text{CH}_3)_2\text{CO} + \text{C}_6\text{H}_5\text{NH}_2$

b) $\text{CHCl}_3 + \text{C}_6\text{H}_6$

c) $\text{CHCl}_3 + (\text{CH}_3)_2\text{CO}$

d) $(\text{CH}_3)_2\text{CO} + \text{CS}_2$

6. **[Practice Question]** A solution of hydrogen gas in palladium metal ($\text{H}_2$ in $\text{Pd}$) is an example of which type of solution?

a) Liquid in solid

b) Gas in solid

c) Solid in gas

d) Gas in liquid

7. **[Practice Question]** A $1000\text{ g}$ sample of sea water contains $6.0 \times 10^{-3}\text{ g}$ of dissolved oxygen ($\text{O}_2$). The concentration of $\text{O}_2$ in parts per million (ppm) is:

a) $0.6\text{ ppm}$

b) $60\text{ ppm}$

c) $6.0\text{ ppm}$

d) $600\text{ ppm}$

8. **[Practice Question]** When $40\text{ mL}$ of ethanol is mixed with $160\text{ mL}$ of water (assuming volume additivity), the volume percentage ($\%\,V/V$) of ethanol in the solution is:

a) $25\%$

b) $20\%$

c) $40\%$

d) $16\%$

9. **[Practice Question]** What is the molality of a solution prepared by dissolving $4.0\text{ g}$ of $\text{NaOH}$ ($M = 40\text{ g mol}^{-1}$) in $250\text{ g}$ of water?

a) $0.2\text{ mol kg}^{-1}$

b) $0.4\text{ mol kg}^{-1}$

c) $0.8\text{ mol kg}^{-1}$

d) $1.6\text{ mol kg}^{-1}$

10. **[Practice Question]** The density of a $1.0\text{ M}$ aqueous solution of $\text{NaOH}$ ($M_2 = 40\text{ g mol}^{-1}$) is $1.04\text{ g mL}^{-1}$. What is its molality?

a) $0.96\text{ mol kg}^{-1}$

b) $1.04\text{ mol kg}^{-1}$

c) $1.00\text{ mol kg}^{-1}$

d) $0.80\text{ mol kg}^{-1}$

11. **[Practice Question]** Why do aquatic species feel more comfortable in cold water than in warm water?

a) Value of $K_H$ for $\text{O}_2$ increases on cooling, increasing oxygen solubility

b) Solubility of $\text{O}_2$ decreases on cooling because dissolution is endothermic

c) Value of $K_H$ for $\text{O}_2$ decreases on cooling, increasing oxygen solubility

d) Vapour pressure of cold water pushes atmospheric $\text{O}_2$ away from the surface

12. **[Practice Question]** If Henry's law constant $K_H$ for a gas in water at $298\text{ K}$ is $40\text{ kbar}$, what is the mole fraction of the gas dissolved in water at a partial pressure of $2.0\text{ bar}$?

a) $5.0 \times 10^{-5}$

b) $2.0 \times 10^{-5}$

c) $5.0 \times 10^{-2}$

d) $8.0 \times 10^{-4}$

13. **[Practice Question]** Liquids $A$ and $B$ form an ideal solution with pure vapour pressures $P_A^\circ = 300\text{ mmHg}$ and $P_B^\circ = 500\text{ mmHg}$. If the liquid mole fraction of $A$ is $0.40$, the total vapour pressure above the solution is:

a) $380\text{ mmHg}$

b) $400\text{ mmHg}$

c) $420\text{ mmHg}$

d) $460\text{ mmHg}$

14. **[Practice Question]** Which set of thermodynamic conditions correctly describes an **ideal** binary liquid solution formed spontaneously by mixing two miscible liquids?

a) $\Delta H_{\text{mix}} = 0,\; \Delta V_{\text{mix}} = 0,\; \Delta S_{\text{mix}} = 0,\; \Delta G_{\text{mix}} = 0$

b) $\Delta H_{\text{mix}} > 0,\; \Delta V_{\text{mix}} > 0,\; \Delta S_{\text{mix}} > 0,\; \Delta G_{\text{mix}} < 0$

c) $\Delta H_{\text{mix}} < 0,\; \Delta V_{\text{mix}} < 0,\; \Delta S_{\text{mix}} > 0,\; \Delta G_{\text{mix}} < 0$

d) $\Delta H_{\text{mix}} = 0,\; \Delta V_{\text{mix}} = 0,\; \Delta S_{\text{mix}} > 0,\; \Delta G_{\text{mix}} < 0$

15. **[Practice Question]** Which statement regarding **azeotropes** is CORRECT?

a) Ideal solutions form minimum-boiling azeotropes at $x_A = 0.5$

b) Ethanol ($95\%$) + water ($5\%$) forms a minimum-boiling azeotrope that cannot be separated further by fractional distillation

c) Nitric acid ($68\%$) + water ($32\%$) is a minimum-boiling azeotrope formed by positive deviation

d) Inside an azeotrope, the vapour phase always has a higher mole fraction of the more volatile component than the liquid phase

#### Answer Key
1. a
2. d
3. b
4. d
5. d
6. b
7. c
8. b
9. b
10. c
11. c
12. a
13. c
14. d
15. b

#### Step-by-Step Solutions
1. **a:** $\text{Molarity} = \frac{\text{moles of solute}}{\text{volume of solution (L)}}$. Because liquid volume expands/contracts with temperature, molarity varies with temperature. Mass percentage, molality, and mole fraction depend strictly on mass/moles and are temperature-independent.
2. **d:** Molar mass of $\text{NaCl} = 23 + 35.5 = 58.5\text{ g mol}^{-1}$. Moles $n = \frac{5.85}{58.5} = 0.1\text{ mol}$. Volume $V = 500\text{ mL} = 0.5\text{ L}$. Therefore $M = \frac{0.1}{0.5} = 0.2\text{ mol L}^{-1}$.
3. **b:** Mole fraction of any component equals its moles divided by the total moles of **all** components in the solution: $x_C = \frac{n_C}{n_A + n_B + n_C}$.
4. **d:** Negative deviation means stronger $A\text{–}B$ attractions than $A\text{–}A$ and $B\text{–}B$, so escaping tendency falls: $P_{\text{total}} < P_A^\circ x_A + P_B^\circ x_B$ (decreased vapour pressure). A lower vapour pressure requires heating to a higher temperature to match $1\text{ atm}$, so boiling point increases.
5. **d:** $(\text{CH}_3)_2\text{CO} + \text{CS}_2$ shows **positive deviation** because the nonpolar $\text{CS}_2$ disrupts polar dipole–dipole interactions between acetone molecules, weakening $A\text{–}B$ forces. The other three pairs—acetone + aniline, $\text{CHCl}_3$ + benzene, and $\text{CHCl}_3$ + acetone—exhibit **negative deviation** due to new H-bonding or $\text{C–H}\cdot s\pi$ attractions.
6. **b:** Here hydrogen gas ($\text{H}_2$) is the solute dissolved inside solid palladium ($\text{Pd}$, the solvent), making it a **gas-in-solid** solution.
7. **c:** $\text{ppm} = \frac{\text{mass of solute}}{\text{mass of solution}} \times 10^6 = \frac{6.0 \times 10^{-3}}{1000} \times 10^6 = 6.0\text{ ppm}$.
8. **b:** Total volume $= 40 + 160 = 200\text{ mL}$. Thus $\%V/V = \frac{40}{200} \times 100 = 20\%$.
9. **b:** Moles of $\text{NaOH} = \frac{4.0}{40} = 0.1\text{ mol}$. Mass of pure water $= 250\text{ g} = 0.250\text{ kg}$. Therefore $m = \frac{0.1}{0.250} = 0.4\text{ mol kg}^{-1}$.
10. **c:** Using $m = \frac{1000 M}{1000 d - M M_2} = \frac{1000(1.0)}{1000(1.04) - (1.0)(40)} = \frac{1000}{1040 - 40} = \frac{1000}{1000} = 1.00\text{ mol kg}^{-1}$.
11. **c:** Gas dissolution in water is exothermic, so lowering temperature shifts equilibrium toward more dissolved gas: $K_H$ **decreases** as $T$ drops, and by $x = p/K_H$, dissolved $\text{O}_2$ concentration **increases**.
12. **a:** Convert $K_H = 40\text{ kbar} = 40{,}000\text{ bar}$. By Henry's law, $x = \frac{p}{K_H} = \frac{2.0}{40{,}000} = 5.0 \times 10^{-5}$.
13. **c:** Since $x_A = 0.40$, $x_B = 1 - 0.40 = 0.60$. By Raoult's law, $P_{\text{total}} = P_A^\circ x_A + P_B^\circ x_B = (300)(0.40) + (500)(0.60) = 120 + 300 = 420\text{ mmHg}$.
14. **d:** An ideal solution has $\Delta H_{\text{mix}} = 0$ and $\Delta V_{\text{mix}} = 0$, while spontaneous mixing always increases randomness ($\Delta S_{\text{mix}} > 0$) and lowers Gibbs energy ($\Delta G_{\text{mix}} = -T\Delta S_{\text{mix}} < 0$).
15. **b:** Ethanol + water shows strong positive deviation and forms a **minimum-boiling azeotrope** at $\sim 95\%$ ethanol by volume; because liquid and vapour share identical composition ($y_A = x_A$), fractional distillation cannot enrich ethanol further. Nitric acid ($68\%$) + water is a **maximum-boiling** azeotrope (negative deviation).

---

## Topic 16.2: Colligative Properties, Molar Mass Determination and van't Hoff Factor

#### Ground-Zero Foundation

Suppose you boil a pot of pure water on your stove. It boils at exactly $100\,^\circ\text{C}$ ($373.15\text{ K}$) and freezes in your freezer at $0\,^\circ\text{C}$ ($273.15\text{ K}$). Now stir a big handful of **table salt ($\text{NaCl}$)** or **sugar** into that water. Suddenly, **four dramatic things** happen to the water:

1. Its **vapour pressure drops** (fewer water molecules escape into air).
2. Its **boiling point rises** (it now boils slightly *above* $100\,^\circ\text{C}$).
3. Its **freezing point drops** (it now freezes *below* $0\,^\circ\text{C}$).
4. It pulls extra water toward itself across a thin filter skin (**osmosis** / **osmotic pressure**).

**WHY does adding solute particles cause ALL four effects?** Picture the surface of pure water as an open doorway full of only water molecules trying to jump out into air. When you sprinkle non-volatile solute particles (like sugar or salt ions) into the water, those solute particles **cannot evaporate**—they just act like **crowd blockers** taking up spots at the surface!

- Fewer water molecules reach the surface $\implies$ **vapour pressure falls** (**Relative Lowering of Vapour Pressure**, RLVP).
- Because vapour pressure fell, the liquid does NOT match $1\text{ atm}$ at $100\,^\circ\text{C}$ anymore—you must heat it *hotter* to push vapour pressure back up to $1\text{ atm}$ $\implies$ **boiling point rises** (**Elevation of Boiling Point**, $\Delta T_b$).
- When water tries to freeze, its molecules must click neatly into a rigid hexagonal ice crystal. Solute particles get in the way like marbles on a dance floor, blocking crystal formation—so you must cool it *colder* to force water to freeze $\implies$ **freezing point drops** (**Depression of Freezing Point**, $\Delta T_f$).
- Place pure water on one side of a **semipermeable membrane (SPM)**—a microscopic sieve with holes big enough for tiny water molecules to slip through, but too small for solute molecules/ions—and salty/sugary water on the other side. Pure water hits the membrane more often than the crowded water on the salty side, so **water flows net from dilute side → concentrated side** (**Osmosis**)! The extra pressure you must push on the concentrated side just to *stop* that water flow is called **Osmotic Pressure ($\pi$)**.

**The Big Magic Word — "Colligative":**
Properties that depend **ONLY on the NUMBER of solute particles** in a given amount of solvent—and **NOT on the chemical identity, size, or shape** of those particles—are called **colligative properties** (from Latin *colligatus* = bound together). $1\text{ mol}$ of tiny glucose molecules ($M = 180$) and $1\text{ mol}$ of giant sucrose molecules ($M = 342$) produce the **EXACT SAME** $\Delta P$, $\Delta T_b$, $\Delta T_f$, and $\pi$ in $1\text{ kg}$ of water! *(Conditions: solution must be **dilute**, and solute must be **non-volatile** for RLVP and $\Delta T_b$.)*

**Wait—What if a Solute Splits Up or Clumps Together?**
- Put **$1\text{ mol}$ of glucose** into water $\implies$ stays **$1\text{ mol}$** of particles.
- Put **$1\text{ mol}$ of $\text{NaCl}$** into water $\implies$ splits into $1\text{ mol }\text{Na}^+ + 1\text{ mol }\text{Cl}^- =$ **$2\text{ mol}$ of particles**! That gives **double** the colligative effect!
- Put **$1\text{ mol}$ of $\text{Al}_2(\text{SO}_4)_3$** into water $\implies$ splits into $2\text{ Al}^{3+} + 3\text{ SO}_4^{2-} =$ **$5\text{ mol}$ of particles**! That gives **five times** the colligative effect!
- Put **$1\text{ mol}$ of acetic acid ($\text{CH}_3\text{COOH}$) or benzoic acid** into nonpolar **benzene** $\implies$ pairs up by H-bonding into **dimers** ($\frac{1}{2}\text{ mol}$ of double-molecules)! That **halves** the colligative effect!

To handle splitting (**dissociation**) and clumping (**association**) in one single multiplier, Dutch chemist **van't Hoff** introduced the **van't Hoff factor ($i$)** — simply a "particle-count multiplier":
$$i = \frac{\text{actual number of particles after dissociation/association}}{\text{number of formula units initially dissolved}}$$

#### Everyday Intuition

- **Why Salt Melts Snow & Icy Roads:** In freezing winters, spreading $\text{NaCl}$ or $\text{CaCl}_2$ on icy roads dissolves into the thin film of water on ice and **lowers water's freezing point** well below $0\,^\circ\text{C}$ (e.g., saturated brine freezes near $-17\,^\circ\text{C}$, i.e., $256\text{ K}$!). So the ice melts into liquid slush even when air is freezing! *(Why $\text{CaCl}_2$ beats $\text{NaCl}$ per mole: $\text{CaCl}_2$ yields **3 ions**, $\text{NaCl}$ yields **2**!)*
- **Car Radiator Antifreeze:** Adding **ethylene glycol** ($\text{HOCH}_2\text{CH}_2\text{OH}$) to car radiator water stops the engine coolant from freezing in winter (lowers $T_f$) AND stops it from boiling over in summer (raises $T_b$)!
- **Raisins, Pickles & Hospital IV Drips (Osmosis):** Dry raisins soak in pure water (**hypotonic**) and **swell up** because water rushes inside their skins. Put a cucumber in strong brine (**hypertonic**) and water drains *out*, shrivelling it into a pickle! Red blood cells (RBCs) must be bathed in **isotonic** saline (**$0.9\%\,w/V$ $\text{NaCl}$**): purer water bursts them (**hemolysis**); saltier water shrinks them (**crenation**).
- **Home RO Water Purifier (Reverse Osmosis):** If you push salty seawater with pressure **greater than its osmotic pressure ($P_{\text{ext}} > \pi$)** against a **cellulose acetate** semipermeable membrane, pure water gets squeezed **backward** out of the salt water into the clean-water tank!

#### Step-by-Step Concept Mechanism

**1. All Four Colligative Properties (With van't Hoff Factor $i$ Included)**

*(For non-electrolytes that neither dissociate nor associate, simply set $i = 1$.)*

1. **Relative Lowering of Vapour Pressure (RLVP):**
   $$\frac{P_1^\circ - P_s}{P_1^\circ} = i\,x_2 \quad \text{(for dilute electrolyte solution)}$$
   Exact formula (non-electrolyte, $i=1$): $\frac{P_1^\circ - P_s}{P_1^\circ} = \frac{n_2}{n_1 + n_2}$.
   Dilute approximation ($n_2 \ll n_1$):
   $$\frac{P_1^\circ - P_s}{P_1^\circ} \approx i\,\frac{n_2}{n_1} = i\,\frac{w_2 M_1}{M_2 w_1}$$
   *(Note: Vapour pressure lowering $\Delta P = P_1^\circ - P_s$ is NOT colligative by itself unless $P_1^\circ$ is fixed; the **ratio** $\Delta P / P_1^\circ$ is the colligative property!)*

2. **Elevation of Boiling Point ($\Delta T_b$):**
   $$\Delta T_b = T_b - T_b^\circ = i\,K_b\,m = i\,K_b\,\frac{w_2 \times 1000}{M_2 \times w_1\text{ (g)}}$$
   - $K_b$ = **ebullioscopic constant** (molal boiling-point elevation constant); unit: **$\text{K kg mol}^{-1}$** (or $^{\circ}\text{C kg mol}^{-1}$). For water, $K_b = 0.52\text{ K kg mol}^{-1}$.
   - Thermodynamic link (depends **only on solvent**):
     $$K_b = \frac{R M_1 (T_b^\circ)^2}{1000\,\Delta_{\text{vap}} H}$$

3. **Depression of Freezing Point ($\Delta T_f$):**
   $$\Delta T_f = T_f^\circ - T_f = i\,K_f\,m = i\,K_f\,\frac{w_2 \times 1000}{M_2 \times w_1\text{ (g)}}$$
   - $K_f$ = **cryoscopic constant** (molal freezing-point depression constant); unit: **$\text{K kg mol}^{-1}$**. For water, $K_f = 1.86\text{ K kg mol}^{-1}$; for benzene, $K_f = 5.12\text{ K kg mol}^{-1}$.
   - Thermodynamic link (depends **only on solvent**):
     $$K_f = \frac{R M_1 (T_f^\circ)^2}{1000\,\Delta_{\text{fus}} H}$$

<svg id="u16t2-tb-tf" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 300" width="880" height="300" role="img" aria-label="Two-panel vapour pressure versus temperature diagram illustrating boiling-point elevation delta Tb and freezing-point depression delta Tf of a solution compared to pure solvent">
  <rect x="0" y="0" width="880" height="300" rx="12" fill="#f4f7fb" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="440" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Why Non-Volatile Solute Raises Boiling Point (ΔT_b) and Lowers Freezing Point (ΔT_f)</text>

  <!-- PANEL A: BOILING POINT ELEVATION -->
  <rect x="20" y="38" width="405" height="245" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="222" y="57" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#b91c1c">(a) Elevation of Boiling Point (ΔT_b)</text>
  <!-- Axes -->
  <line x1="62" y1="240" x2="398" y2="240" stroke="#334155" stroke-width="1.6"/>
  <line x1="62" y1="240" x2="62" y2="68" stroke="#334155" stroke-width="1.6"/>
  <text x="230" y="272" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155">Temperature (K)</text>
  <text x="38" y="155" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155" transform="rotate(-90 38 155)">Vapour Pressure (P)</text>
  <!-- 1 atm line -->
  <line x1="62" y1="95" x2="388" y2="95" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="68" y="90" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#475569">1 atm (1.013 bar)</text>
  <!-- Pure Solvent curve hitting (252, 95) -->
  <path d="M 112 228 Q 198 198 252 95" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="166" y="160" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1d4ed8">Pure solvent</text>
  <!-- Solution curve hitting (318, 95) -->
  <path d="M 140 236 Q 246 208 318 95" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <text x="275" y="182" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">Solution</text>
  <!-- Intersection dots & vertical drop lines -->
  <circle cx="252" cy="95" r="4" fill="#2563eb"/>
  <circle cx="318" cy="95" r="4" fill="#dc2626"/>
  <line x1="252" y1="95" x2="252" y2="240" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="318" y1="95" x2="318" y2="240" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="252" y="254" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1d4ed8">T°_b</text>
  <text x="318" y="254" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">T_b</text>
  <!-- ΔTb arrow -->
  <line x1="256" y1="224" x2="314" y2="224" stroke="#0f172a" stroke-width="1.6"/>
  <polygon points="256,224 263,220 263,228" fill="#0f172a"/>
  <polygon points="314,224 307,220 307,228" fill="#0f172a"/>
  <text x="285" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a">ΔT_b</text>

  <!-- PANEL B: FREEZING POINT DEPRESSION -->
  <rect x="455" y="38" width="405" height="245" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="657" y="57" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f766e">(b) Depression of Freezing Point (ΔT_f)</text>
  <!-- Axes -->
  <line x1="497" y1="240" x2="833" y2="240" stroke="#334155" stroke-width="1.6"/>
  <line x1="497" y1="240" x2="497" y2="68" stroke="#334155" stroke-width="1.6"/>
  <text x="665" y="272" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155">Temperature (K)</text>
  <text x="473" y="155" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155" transform="rotate(-90 473 155)">Vapour Pressure (P)</text>
  <!-- Frozen solid curve from (540, 232) through (604, 172) to (668, 112) -->
  <line x1="540" y1="232" x2="668" y2="112" stroke="#0f766e" stroke-width="2.6"/>
  <text x="530" y="182" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#0f766e">Frozen</text>
  <text x="530" y="194" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#0f766e">solvent</text>
  <!-- Pure liquid solvent curve from (668, 112) to (810, 68) -->
  <path d="M 668 112 Q 735 90 810 68" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="735" y="79" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1d4ed8">Liquid solvent</text>
  <!-- Solution curve starting at (604, 172) to (810, 96) -->
  <path d="M 604 172 Q 710 132 810 96" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <text x="752" y="132" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">Solution</text>
  <!-- Intersection dots & vertical drop lines -->
  <circle cx="604" cy="172" r="4" fill="#dc2626"/>
  <circle cx="668" cy="112" r="4" fill="#2563eb"/>
  <line x1="604" y1="172" x2="604" y2="240" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="668" y1="112" x2="668" y2="240" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="604" y="254" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">T_f</text>
  <text x="668" y="254" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1d4ed8">T°_f</text>
  <!-- ΔTf arrow -->
  <line x1="608" y1="224" x2="664" y2="224" stroke="#0f172a" stroke-width="1.6"/>
  <polygon points="608,224 615,220 615,228" fill="#0f172a"/>
  <polygon points="664,224 657,220 657,228" fill="#0f172a"/>
  <text x="636" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a">ΔT_f</text>
</svg>

4. **Osmotic Pressure ($\pi$):**
   $$\pi = i\,C R T = i\,\frac{n_2}{V} R T = i\,\frac{w_2 R T}{M_2 V}$$
   - $C$ = molarity ($\text{mol L}^{-1}$), $R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$ (or $0.0831\text{ L bar K}^{-1}\text{ mol}^{-1}$), $T$ = temperature in **Kelvin**!
   - **Mixing two non-reacting solutions:** $\pi_{\text{mix}} = \frac{\pi_1 V_1 + \pi_2 V_2}{V_1 + V_2}$ (at same $T$).
   - **Why $\pi$ is the BEST method for molar mass of polymers, proteins, and biomolecules:**
     1. Measured at **room temperature** (biomolecules denature/decompose near boiling!).
     2. Uses **molarity ($C$)** instead of molality ($m$).
     3. Even a tiny concentration (e.g. $10^{-4}\text{ M}$) gives a **large, easily measurable** $\pi$ (millimetres or centimetres of water height), whereas $\Delta T_b$ and $\Delta T_f$ are too tiny ($< 0.001\text{ K}$) to read accurately!
   - **Tonicity (comparing two solutions at same $T$):**
     - **Isotonic:** $\pi_1 = \pi_2$ (same $i C$; e.g., $0.9\%\,w/V$ $\text{NaCl}$ with human blood plasma—zero net water flow!).
     - **Hypertonic:** Higher $\pi$ than reference (water leaves cell $\implies$ cell shrinks).
     - **Hypotonic:** Lower $\pi$ than reference (water enters cell $\implies$ cell swells/bursts).
   - **Semipermeable Membranes (SPM):** Allow **only solvent molecules** to pass. Natural: pig's bladder, parchment paper. Synthetic: **cellophane**, **cellulose acetate** (used in industrial RO desalination plants!). *(A merely "porous" filter paper lets BOTH solute and solvent pass, so it CANNOT produce osmosis or RO!)*
   - **Reverse Osmosis (RO):** Apply pressure **$P_{\text{ext}} > \pi$** on the **concentrated (salty)** side $\implies$ pure solvent flows **from concentrated side → dilute side**!

<svg id="u16t2-osmosis" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 280" width="880" height="280" role="img" aria-label="Two-panel diagram comparing normal osmosis from dilute to concentrated side through a semipermeable membrane versus reverse osmosis where external pressure greater than pi pushes pure water out of salty solution">
  <rect x="0" y="0" width="880" height="280" rx="12" fill="#f4f7fb" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="440" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Osmosis vs Reverse Osmosis (SPM = Semipermeable Membrane)</text>

  <!-- PANEL A: NORMAL OSMOSIS -->
  <rect x="20" y="38" width="405" height="225" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="222" y="57" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1d4ed8">(a) Normal Osmosis (Spontaneous)</text>
  <!-- Tank -->
  <rect x="62" y="88" width="320" height="140" rx="4" fill="none" stroke="#334155" stroke-width="2"/>
  <!-- Left: Pure/dilute water (level y=140) -->
  <rect x="64" y="140" width="156" height="86" fill="#dbeafe"/>
  <!-- Right: Concentrated solution (level y=106, higher by h!) -->
  <rect x="224" y="106" width="156" height="120" fill="#fef3c7"/>
  <!-- SPM dashed vertical divider -->
  <line x1="222" y1="88" x2="222" y2="228" stroke="#0f766e" stroke-width="3.2" stroke-dasharray="6,4"/>
  <text x="222" y="81" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0f766e">SPM (Cellophane / Parchment)</text>
  <!-- Water molecules (blue) left -->
  <circle cx="96" cy="162" r="3.5" fill="#2563eb"/>
  <circle cx="132" cy="186" r="3.5" fill="#2563eb"/>
  <circle cx="174" cy="158" r="3.5" fill="#2563eb"/>
  <circle cx="106" cy="206" r="3.5" fill="#2563eb"/>
  <circle cx="186" cy="208" r="3.5" fill="#2563eb"/>
  <circle cx="152" cy="170" r="3.5" fill="#2563eb"/>
  <!-- Solute (big orange) + water right -->
  <circle cx="262" cy="128" r="6" fill="#ea580c"/>
  <circle cx="318" cy="144" r="6" fill="#ea580c"/>
  <circle cx="272" cy="196" r="6" fill="#ea580c"/>
  <circle cx="348" cy="190" r="6" fill="#ea580c"/>
  <circle cx="356" cy="122" r="6" fill="#ea580c"/>
  <circle cx="294" cy="164" r="3.5" fill="#2563eb"/>
  <circle cx="330" cy="212" r="3.5" fill="#2563eb"/>
  <!-- Net flow arrow left -> right -->
  <line x1="176" y1="184" x2="255" y2="184" stroke="#1d4ed8" stroke-width="3"/>
  <polygon points="255,178 267,184 255,190" fill="#1d4ed8"/>
  <text x="142" y="133" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#1d4ed8">Dilute (c₂)</text>
  <text x="302" y="101" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#c2410c">Concentrated (c₁ &gt; c₂)</text>
  <!-- Height bracket h -->
  <line x1="392" y1="106" x2="392" y2="140" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="386" y1="106" x2="398" y2="106" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="386" y1="140" x2="398" y2="140" stroke="#0f172a" stroke-width="1.5"/>
  <text x="403" y="126" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0f172a">h</text>
  <text x="222" y="248" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">Solvent flows Dilute → Conc. (stops at π = ρgh)</text>

  <!-- PANEL B: REVERSE OSMOSIS -->
  <rect x="455" y="38" width="405" height="225" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="657" y="57" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#b91c1c">(b) Reverse Osmosis (Desalination)</text>
  <!-- Tank -->
  <rect x="497" y="88" width="320" height="140" rx="4" fill="none" stroke="#334155" stroke-width="2"/>
  <!-- Left: Fresh water collected -->
  <rect x="499" y="120" width="156" height="106" fill="#dbeafe"/>
  <!-- Right: Salty water compressed under piston -->
  <rect x="659" y="124" width="156" height="102" fill="#fed7aa"/>
  <!-- Piston on right side -->
  <rect x="659" y="110" width="156" height="14" fill="#64748b" stroke="#334155" stroke-width="1"/>
  <!-- Pressure arrows pressing down -->
  <line x1="705" y1="78" x2="705" y2="104" stroke="#dc2626" stroke-width="3"/>
  <polygon points="699,102 705,110 711,102" fill="#dc2626"/>
  <line x1="765" y1="78" x2="765" y2="104" stroke="#dc2626" stroke-width="3"/>
  <polygon points="759,102 765,110 771,102" fill="#dc2626"/>
  <text x="735" y="75" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">P_ext &gt; π</text>
  <!-- SPM divider -->
  <line x1="657" y1="88" x2="657" y2="228" stroke="#0f766e" stroke-width="3.2" stroke-dasharray="6,4"/>
  <text x="615" y="81" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0f766e">Cellulose acetate</text>
  <!-- Fresh water molecules left -->
  <circle cx="534" cy="146" r="3.5" fill="#2563eb"/>
  <circle cx="578" cy="166" r="3.5" fill="#2563eb"/>
  <circle cx="536" cy="204" r="3.5" fill="#2563eb"/>
  <circle cx="608" cy="202" r="3.5" fill="#2563eb"/>
  <circle cx="614" cy="142" r="3.5" fill="#2563eb"/>
  <!-- Salt ions trapped right -->
  <circle cx="696" cy="146" r="6" fill="#ea580c"/>
  <circle cx="748" cy="146" r="6" fill="#ea580c"/>
  <circle cx="786" cy="178" r="6" fill="#ea580c"/>
  <circle cx="716" cy="202" r="6" fill="#ea580c"/>
  <circle cx="776" cy="208" r="6" fill="#ea580c"/>
  <!-- Forced reverse flow arrow right -> left -->
  <line x1="696" y1="176" x2="616" y2="176" stroke="#16a34a" stroke-width="3"/>
  <polygon points="616,170 604,176 616,182" fill="#16a34a"/>
  <text x="577" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#15803d">Fresh Water</text>
  <text x="735" y="168" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#9a3412">Salt blocked</text>
  <text x="657" y="248" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">Pure water squeezed Conc. → Dilute when P_ext &gt; π</text>
</svg>

**2. Abnormal Molar Mass & van't Hoff Factor ($i$)**

Because molar mass $M_2$ sits in the **denominator** of every colligative formula:
$$i = \frac{\text{Observed colligative property}}{\text{Calculated (normal) colligative property}} = \frac{\text{Normal (theoretical) molar mass}}{\text{Abnormal (observed) molar mass}} = \frac{\text{Actual moles of particles}}{\text{Initial moles dissolved}}$$

- **For Dissociation** ($A \longrightarrow n\text{ ions}$, e.g., $\text{NaCl}: n=2$; $\text{BaCl}_2, \text{K}_2\text{SO}_4: n=3$; $\text{FeCl}_3, \text{K}_3[\text{Fe(CN)}_6]: n=4$; $\text{Al}_2(\text{SO}_4)_3, \text{K}_4[\text{Fe(CN)}_6]: n=5$), with degree of dissociation $\alpha$:
  - $1$ initial mol becomes $(1 - \alpha) + n\alpha = 1 + (n - 1)\alpha$ mol.
  $$i = 1 + (n - 1)\alpha \implies \alpha = \frac{i - 1}{n - 1}$$
  - Here **$i > 1$**, so **observed molar mass is LOWER than normal** ($M_{\text{obs}} = M_{\text{normal}}/i < M_{\text{normal}}$)!
  - **Dilution Effect on Strong Electrolytes (Debye–Hückel):** Even for strong electrolytes like $\text{NaCl}$, interionic attractions drag $i$ slightly *below* $2$ at moderate concentration ($0.1\text{ M}$). As the solution is **diluted**, ions drift farther apart, so **$i$ increases and approaches $n$** at infinite dilution! ($i_{0.1\text{ M}} < i_{0.01\text{ M}} < i_{0.001\text{ M}} \to 2$.)

- **For Association** ($nA \longrightarrow A_n$, e.g., carboxylic acids **dimerizing** in benzene: $n = 2$; trimerization: $n = 3$), with degree of association $\alpha$:
  - $1$ initial mol becomes $(1 - \alpha) + \frac{\alpha}{n}$ mol.
  $$i = 1 - \alpha + \frac{\alpha}{n} = 1 - \alpha\left(1 - \frac{1}{n}\right) \implies \alpha = \frac{1 - i}{1 - \frac{1}{n}}$$
  - For **dimerization ($n = 2$):** $i = 1 - \frac{\alpha}{2} \implies \alpha = 2(1 - i)$. Complete dimerization ($\alpha = 1$) gives **$i = 0.5$** and $M_{\text{obs}} = 2 M_{\text{normal}}$!
  - Here **$i < 1$**, so **observed molar mass is HIGHER than normal**!

- **No dissociation/association** (glucose, urea, sucrose, naphthalene in benzene): **$i = 1$**.

#### Symbols & Conditions

- **$P_1^\circ, P_s$**: Vapour pressure of pure solvent and of solution (non-volatile solute only).
- **$\Delta T_b = T_b - T_b^\circ$** (always positive): Boiling point of solution **minus** boiling point of pure solvent.
- **$\Delta T_f = T_f^\circ - T_f$** (always positive): Freezing point of pure solvent **minus** freezing point of solution.
- **$K_b, K_f$**: Solvent-specific constants ($\text{K kg mol}^{-1}$). They do **NOT** depend on the solute! (Water: $K_b = 0.52, K_f = 1.86$; Benzene: $K_b = 2.53, K_f = 5.12$.)
- **$\pi$**: Osmotic pressure (units match $R$: $\text{atm}$ with $R = 0.0821$, $\text{bar}$ with $R = 0.0831$, $\text{Pa}$ with $R = 8.314$ and $C$ in $\text{mol m}^{-3}$).
- **$i$**: van't Hoff factor. Always check: does the solute ionize in **that** solvent? (Carboxylic acids **dissociate slightly** in **water**, giving $i = 1+\alpha > 1$, yet **dimerize** in **benzene**, giving $i = 1 - \alpha/2 < 1$!)
- **Colligative ranking rule (same solvent & same $T$):** Compare **$i \times m$** (or **$i \times C$** for $\pi$). Higher $i m$ $\implies$ **higher** RLVP, $\Delta T_b$, $T_b$, $\Delta T_f$, $\pi$; **lower** $P_s$ and **lower** $T_f$!

#### Common Mistakes & Traps

- **Confusing "highest $\Delta T_f$" with "lowest $T_f$" across DIFFERENT solvents!** Within the same solvent, highest $\Delta T_f$ always gives lowest $T_f$. Across **different solvents** (e.g., water $T_f^\circ = 0\,^\circ\text{C}$ vs benzene $T_f^\circ = 5.5\,^\circ\text{C}$), ALWAYS subtract $\Delta T_f$ from **each solvent's own $T_f^\circ$**!
- **Forgetting to invert molar mass for $i$:** Remember $i = \frac{M_{\text{normal}}}{M_{\text{obs}}}$ (NOT $M_{\text{obs}}/M_{\text{normal}}$!). If $\text{CH}_3\text{COOH}$ dimerizes in benzene, $M_{\text{obs}} \approx 120$ while $M_{\text{normal}} = 60$, so $i = 60/120 = 0.5 < 1$.
- **Writing $T$ in Celsius inside $\pi = iCRT$:** Fatal error! Always convert $T$ to Kelvin ($^\circ\text{C} + 273$)! *(For $\Delta T_b$ and $\Delta T_f$, a temperature **difference** in K equals the difference in $^\circ\text{C}$.)*
- **Confusing "concentration" with "pressure" direction in Reverse Osmosis:** Normal osmosis goes **dilute $\to$ concentrated**. Reverse osmosis requires $P_{\text{ext}} > \pi$ on the **concentrated** ($c_1 > c_2$) side—pushing on the dilute side achieves nothing!
- **Treating $\text{K}_4[\text{Fe(CN)}_6]$ as $n = 11$ ions:** Coordination complex ions stay intact! $\text{K}_4[\text{Fe(CN)}_6] \to 4\text{K}^+ + [\text{Fe(CN)}_6]^{4-}$ gives **$n = 5$** ions (NOT $4 + 1 + 6$)! Similarly, $\text{K}_3[\text{Fe(CN)}_6]$ gives **$n = 4$** ions.
- **Thinking acetic acid is a dimer in water:** Carboxylic acids form H-bonded dimers only in **aprotic nonpolar solvents** (like benzene or $\text{CCl}_4$). In water, they form H-bonds with water and **partially ionize** ($i > 1$)!

#### Speed Shortcuts

- **One-line colligative bridge (same dilute solution):** $\frac{\Delta T_b}{K_b} = \frac{\Delta T_f}{K_f} = i m \approx \frac{\pi}{RT}$. Convert $\Delta T_f$ straight to $\Delta T_b$ via $\Delta T_b = \Delta T_f \times \frac{K_b}{K_f}$ without even computing $m$ or $i$!
- **Instant $n$-values to memorize (at complete dissociation):**
  - Glucose, urea, sucrose, glycine: **$i = 1$**
  - $\text{NaCl}, \text{KCl}, \text{KI}, \text{MgSO}_4, \text{CuSO}_4$: **$n = 2$**
  - $\text{K}_2\text{SO}_4, \text{BaCl}_2, \text{CaCl}_2, \text{MgCl}_2, \text{Na}_2\text{SO}_4$: **$n = 3$**
  - $\text{FeCl}_3, \text{AlCl}_3, \text{K}_3[\text{Fe(CN)}_6], \text{Na}_3\text{PO}_4$: **$n = 4$**
  - $\text{Al}_2(\text{SO}_4)_3, \text{K}_4[\text{Fe(CN)}_6]$: **$n = 5$**
  - $\text{KHSO}_4$ (strong first + partial second ionization): **$2 < i < 3$** (beats glucose/glycine/hydrazine easily!).
- **Dimerization shortcut:** $\alpha = 2(1 - i)$. So $i = 0.6 \implies \alpha = 0.8$ ($80\%$ dimerized) in one second!
- **Saline isotonic check:** Blood plasma $\approx 0.9\%\,w/V$ $\text{NaCl}$ ($\approx 0.154\text{ M}$ $\text{NaCl}$, $iC \approx 0.308\text{ osmol L}^{-1}$).

### Solved Examples

#### Example 1: Boiling Point & Freezing Point of an Aqueous Urea Solution
$12\text{ g}$ of urea ($M = 60\text{ g mol}^{-1}$, non-electrolyte) is dissolved in $200\text{ g}$ of water. Calculate the boiling point and freezing point of the solution at $1\text{ atm}$. ($K_b = 0.52\text{ K kg mol}^{-1}$, $K_f = 1.86\text{ K kg mol}^{-1}$.)

**Solution:**
- Urea is a non-electrolyte, so $i = 1$.
- Molality: $m = \frac{12 / 60}{0.200} = \frac{0.20}{0.200} = 1.0\text{ mol kg}^{-1}$.
- Boiling-point elevation: $\Delta T_b = K_b m = 0.52 \times 1.0 = 0.52\text{ K}$ $\implies T_b = 100.00 + 0.52 = 100.52\,^\circ\text{C}$ ($373.67\text{ K}$).
- Freezing-point depression: $\Delta T_f = K_f m = 1.86 \times 1.0 = 1.86\text{ K}$ $\implies T_f = 0.00 - 1.86 = -1.86\,^\circ\text{C}$ ($271.29\text{ K}$).

#### Example 2: Car Radiator Antifreeze Calculation
Calculate the freezing point of a solution containing $31\text{ g}$ of ethylene glycol ($\text{C}_2\text{H}_6\text{O}_2$, $M = 62\text{ g mol}^{-1}$) in $250\text{ g}$ of water. ($K_f = 1.86\text{ K kg mol}^{-1}$.)

**Solution:**
- Ethylene glycol is a non-electrolyte ($i = 1$).
- Moles: $n_2 = \frac{31}{62} = 0.50\text{ mol}$.
- Molality: $m = \frac{0.50}{0.250} = 2.0\text{ mol kg}^{-1}$.
- $\Delta T_f = 1 \times 1.86 \times 2.0 = 3.72\text{ K}$.
- Freezing point: $T_f = 0 - 3.72 = -3.72\,^\circ\text{C}$ ($269.43\text{ K}$).

#### Example 3: Molar Mass of a Protein from Osmotic Pressure
$2.5\text{ g}$ of a water-soluble protein dissolved in $500\text{ mL}$ of aqueous solution produces an osmotic pressure of $2.46 \times 10^{-2}\text{ atm}$ at $27\,^\circ\text{C}$. Calculate the molar mass of the protein. ($R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$.)

**Solution:**
- Convert units: $V = 0.500\text{ L}$, $T = 27 + 273 = 300\text{ K}$, $i = 1$.
- From $\pi = \frac{w_2 R T}{M_2 V}$:
  $$M_2 = \frac{w_2 R T}{\pi V} = \frac{2.5 \times 0.082 \times 300}{0.0246 \times 0.500} = \frac{61.5}{0.0123} = 5000\text{ g mol}^{-1}$$
*(Notice how easily readable $\pi = 0.0246\text{ atm} \approx 18.7\text{ mmHg}$ is, even for a $0.001\text{ M}$ protein solution!)*

#### Example 4: Boiling Point of a Partially Dissociated Electrolyte
A $0.10\text{ m}$ aqueous solution of $\text{K}_2\text{SO}_4$ is $80\%$ dissociated at its boiling point. Calculate the boiling point of the solution. ($K_b = 0.52\text{ K kg mol}^{-1}$.)

**Solution:**
- Dissociation: $\text{K}_2\text{SO}_4 \longrightarrow 2\text{K}^+ + \text{SO}_4^{2-}$ $\implies n = 3$ ions per formula unit.
- Given $\alpha = 0.80$:
  $$i = 1 + (n - 1)\alpha = 1 + (3 - 1)(0.80) = 1 + 1.60 = 2.60$$
- Boiling-point elevation:
  $$\Delta T_b = i K_b m = 2.60 \times 0.52 \times 0.10 = 0.1352\text{ K}$$
- Boiling point: $T_b = 100 + 0.1352 \approx 100.14\,^\circ\text{C}$ ($373.29\text{ K}$).

#### Example 5: Dimerization & Abnormal Molar Mass of Benzoic Acid
$2.44\text{ g}$ of benzoic acid ($\text{C}_6\text{H}_5\text{COOH}$, $M_{\text{normal}} = 122\text{ g mol}^{-1}$) dissolved in $100\text{ g}$ of benzene shows a freezing-point depression of $0.6144\text{ K}$. If $K_f(\text{benzene}) = 5.12\text{ K kg mol}^{-1}$, calculate (i) the van't Hoff factor $i$, (ii) the observed (abnormal) molar mass, and (iii) the percentage association (dimerization) of benzoic acid in benzene.

**Solution:**
- Molality: $m = \frac{2.44 / 122}{0.100} = \frac{0.020}{0.100} = 0.20\text{ mol kg}^{-1}$.
- Theoretical (normal) $\Delta T_f = K_f m = 5.12 \times 0.20 = 1.024\text{ K}$.
1. **van't Hoff factor:**
   $$i = \frac{\Delta T_{f,\text{obs}}}{\Delta T_{f,\text{norm}}} = \frac{0.6144}{1.024} = 0.60$$
2. **Abnormal (observed) molar mass:**
   $$M_{\text{obs}} = \frac{M_{\text{normal}}}{i} = \frac{122}{0.60} \approx 203.3\text{ g mol}^{-1}$$
3. **Percentage dimerization ($n = 2$):**
   $$i = 1 - \frac{\alpha}{2} \implies \alpha = 2(1 - i) = 2(1 - 0.60) = 0.80 = 80\%$$

### "Try These"

1. **[JEE Main 2024]** What happens to the freezing point of benzene when a small quantity of naphthalene is added to benzene?

a) Increases

b) Remains unchanged

c) First decreases and then increases

d) Decreases

2. **[JEE Main 2021]** Which one of the following $0.06\text{ M}$ aqueous solutions has the lowest freezing point?

a) $\text{Al}_2(\text{SO}_4)_3$

b) $\text{C}_6\text{H}_{12}\text{O}_6$

c) $\text{KI}$

d) $\text{K}_2\text{SO}_4$

3. **[JEE Main 2021]** Which one of the following $0.10\text{ M}$ aqueous solutions will exhibit the largest freezing-point depression?

a) hydrazine

b) glucose

c) glycine

d) $\text{KHSO}_4$

4. **[JEE Main 2024]** We have three aqueous solutions of $\text{NaCl}$ labelled as $A$, $B$, and $C$ with concentrations $0.1\text{ M}$, $0.01\text{ M}$, and $0.001\text{ M}$, respectively. The value of the van't Hoff factor ($i$) for these solutions will be in the order:

a) $i_A < i_B < i_C$

b) $i_A < i_C < i_B$

c) $i_A = i_B = i_C$

d) $i_A > i_B > i_C$

5. **[JEE Main 2025]** $XY$ is the membrane/partition between two chambers $1$ and $2$ containing sugar solutions of concentration $c_1$ and $c_2$ ($c_1 > c_2$) $\text{mol L}^{-1}$. For reverse osmosis to take place, identify the correct condition (here $p_1$ and $p_2$ are pressures applied on chambers $1$ and $2$):
(A) Membrane/Partition: Cellophane, $p_1 > \pi$
(B) Membrane/Partition: Porous, $p_2 > \pi$
(C) Membrane/Partition: Parchment paper, $p_1 > \pi$
(D) Membrane/Partition: Cellophane, $p_2 > \pi$
Choose the correct answer from the options given below:

a) B and D only

b) A and D only

c) A and C only

d) C only

6. **[Practice Question]** What is the exact vapour pressure of a solution prepared by dissolving $30\text{ g}$ of urea ($M = 60\text{ g mol}^{-1}$) in $180\text{ g}$ of pure water whose vapour pressure at the same temperature is $31.5\text{ mmHg}$?

a) $28.5\text{ mmHg}$

b) $30.0\text{ mmHg}$

c) $30.5\text{ mmHg}$

d) $29.9\text{ mmHg}$

7. **[Practice Question]** When $9.0\text{ g}$ of glucose ($M = 180\text{ g mol}^{-1}$) is dissolved in $100\text{ g}$ of water ($K_b = 0.52\text{ K kg mol}^{-1}$), the boiling point of the solution at $1\text{ atm}$ is:

a) $100.52\,^\circ\text{C}$

b) $100.13\,^\circ\text{C}$

c) $99.74\,^\circ\text{C}$

d) $100.26\,^\circ\text{C}$

8. **[Practice Question]** What mass of ethylene glycol ($M = 62\text{ g mol}^{-1}$) must be added to $1000\text{ g}$ of water so that the solution freezes at $-9.3\,^\circ\text{C}$? ($K_f = 1.86\text{ K kg mol}^{-1}$.)

a) $155\text{ g}$

b) $248\text{ g}$

c) $310\text{ g}$

d) $620\text{ g}$

9. **[Practice Question]** $200\text{ mL}$ of an aqueous solution contains $1.20\text{ g}$ of a polymer. If the osmotic pressure of this solution at $300\text{ K}$ is $2.46 \times 10^{-3}\text{ atm}$ ($R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$), the molar mass of the polymer is:

a) $6{,}000\text{ g mol}^{-1}$

b) $60{,}000\text{ g mol}^{-1}$

c) $30{,}000\text{ g mol}^{-1}$

d) $120{,}000\text{ g mol}^{-1}$

10. **[Practice Question]** Human red blood cells (RBCs) are placed in a $2.5\%\,w/V$ aqueous $\text{NaCl}$ solution (more concentrated than blood plasma, which is isotonic with $0.9\%\,w/V$ $\text{NaCl}$). What happens to the RBCs?

a) They swell and burst because the solution is hypotonic

b) They remain unchanged because the solution is isotonic

c) They shrink because water moves out of the RBCs into the hypertonic solution

d) $\text{NaCl}$ ions rapidly diffuse out of the RBCs to equalize concentration

11. **[Practice Question]** If barium chloride ($\text{BaCl}_2$) is $80\%$ dissociated in a dilute aqueous solution, what is its van't Hoff factor ($i$)?

a) $1.8$

b) $2.6$

c) $2.4$

d) $3.0$

12. **[Practice Question]** Benzoic acid ($M_{\text{normal}} = 122\text{ g mol}^{-1}$) undergoes $75\%$ dimerization in benzene. Its van't Hoff factor ($i$) and apparent (observed) molar mass in benzene are respectively:

a) $0.625$ and $195.2\text{ g mol}^{-1}$

b) $0.75$ and $162.7\text{ g mol}^{-1}$

c) $0.25$ and $488.0\text{ g mol}^{-1}$

d) $1.375$ and $88.7\text{ g mol}^{-1}$

13. **[Practice Question]** A $0.20\text{ m}$ aqueous solution of $\text{K}_2\text{SO}_4$ is $75\%$ dissociated. The elevation in boiling point ($\Delta T_b$) is ($K_b = 0.52\text{ K kg mol}^{-1}$):

a) $0.104\text{ K}$

b) $0.208\text{ K}$

c) $0.312\text{ K}$

d) $0.260\text{ K}$

14. **[Practice Question]** Which polymer membrane is most widely used in modern **reverse osmosis (RO)** plants for the desalination of sea water?

a) Ordinary filter paper

b) Cellulose acetate

c) Porous ceramic brick

d) Polyethylene sheet

15. **[Practice Question]** Arrange the following $0.10\text{ M}$ aqueous solutions in **increasing order of boiling point** (assume complete dissociation of strong electrolytes):
(I) Urea, (II) $\text{NaCl}$, (III) $\text{K}_3[\text{Fe(CN)}_6]$, (IV) $\text{MgCl}_2$

a) $\text{I} < \text{II} < \text{IV} < \text{III}$

b) $\text{III} < \text{IV} < \text{II} < \text{I}$

c) $\text{I} < \text{IV} < \text{II} < \text{III}$

d) $\text{I} < \text{II} < \text{III} < \text{IV}$

#### Answer Key
1. d
2. a
3. d
4. a
5. c
6. b
7. d
8. c
9. b
10. c
11. b
12. a
13. d
14. b
15. a

#### Step-by-Step Solutions
1. **d:** Adding a non-volatile solute (naphthalene) to pure benzene lowers the solvent's vapour pressure and blocks crystal lattice formation, causing **depression of freezing point**—the freezing point of benzene decreases.
2. **a:** All solutions share the same concentration ($0.06\text{ M}$) and solvent, so lowest freezing point means largest $\Delta T_f$, i.e., **highest $i$**: $\text{Al}_2(\text{SO}_4)_3$ ($i=5$) $>$ $\text{K}_2\text{SO}_4$ ($i=3$) $>$ $\text{KI}$ ($i=2$) $>$ $\text{C}_6\text{H}_{12}\text{O}_6$ ($i=1$).
3. **d:** $\text{KHSO}_4$ is a strong electrolyte dissociating into $\text{K}^+$ and $\text{HSO}_4^-$ (and $\text{HSO}_4^-$ partially dissociates further into $\text{H}^+ + \text{SO}_4^{2-}$), so $i > 2$. Glucose ($i=1$), glycine (zwitterionic non-electrolyte, $i \approx 1$), and hydrazine (very weak base, $i \approx 1$) produce far fewer particles.
4. **a:** By Debye–Hückel interionic attraction, ions hold each other back less as dilution increases. Thus the effective van't Hoff factor increases toward its limiting value of $2$ upon dilution: $i_{0.1\text{ M}} < i_{0.01\text{ M}} < i_{0.001\text{ M}}$, i.e., $i_A < i_B < i_C$.
5. **c:** Because $c_1 > c_2$, natural osmosis sends solvent from chamber $2$ to chamber $1$. Reverse osmosis requires applying external pressure **$p_1 > \pi$** on the **concentrated side (chamber $1$)** across a true **semipermeable membrane** such as **cellophane (A)** or **parchment paper (C)**—not a merely porous partition (B) and not pressure on the dilute side (D).
6. **b:** Moles: $n_2 = \frac{30}{60} = 0.50\text{ mol}$ (urea); $n_1 = \frac{180}{18} = 10.0\text{ mol}$ (water). Exact Raoult's law: $x_1 = \frac{10.0}{10.0 + 0.50} = \frac{10}{10.5}$, so $P_s = P_1^\circ x_1 = 31.5 \times \frac{10}{10.5} = 30.0\text{ mmHg}$.
7. **d:** Molality $m = \frac{9.0/180}{0.100} = \frac{0.050}{0.100} = 0.50\text{ mol kg}^{-1}$. $\Delta T_b = K_b m = 0.52 \times 0.50 = 0.26\text{ K}$, so $T_b = 100.00 + 0.26 = 100.26\,^\circ\text{C}$.
8. **c:** $\Delta T_f = 0 - (-9.3) = 9.3\text{ K}$. Required molality $m = \frac{\Delta T_f}{K_f} = \frac{9.3}{1.86} = 5.0\text{ mol kg}^{-1}$. In $1.0\text{ kg}$ water, moles $= 5.0\text{ mol}$, so mass $= 5.0 \times 62 = 310\text{ g}$.
9. **b:** Using $M_2 = \frac{w_2 R T}{\pi V} = \frac{1.20 \times 0.082 \times 300}{(2.46 \times 10^{-3}) \times 0.200} = \frac{29.52}{4.92 \times 10^{-4}} = 60{,}000\text{ g mol}^{-1}$.
10. **c:** A $2.5\%\,w/V$ $\text{NaCl}$ solution has higher osmotic pressure (**hypertonic**) than RBC fluid ($\approx 0.9\%\,w/V$ $\text{NaCl}$), so water flows **out** of the RBCs by osmosis, causing them to **shrink (crenate)**.
11. **b:** $\text{BaCl}_2 \to \text{Ba}^{2+} + 2\text{Cl}^-$ ($n = 3$). With $\alpha = 0.80$, $i = 1 + (n - 1)\alpha = 1 + 2(0.80) = 2.6$.
12. **a:** For dimerization ($n = 2$) with $\alpha = 0.75$: $i = 1 - \frac{\alpha}{2} = 1 - 0.375 = 0.625$. Apparent molar mass $M_{\text{obs}} = \frac{M_{\text{normal}}}{i} = \frac{122}{0.625} = 195.2\text{ g mol}^{-1}$.
13. **d:** $\text{K}_2\text{SO}_4$ gives $n = 3$, so $i = 1 + (3 - 1)(0.75) = 2.5$. Therefore $\Delta T_b = i K_b m = 2.5 \times 0.52 \times 0.20 = 0.260\text{ K}$.
14. **b:** **Cellulose acetate** is a thin, durable, synthetic semipermeable membrane that lets water pass while blocking dissolved salt ions under high pressure—standard in commercial RO desalination.
15. **a:** Higher $i$ gives higher $\Delta T_b$ and higher boiling point: Urea ($i=1$) $<$ $\text{NaCl}$ ($i=2$) $<$ $\text{MgCl}_2$ ($i=3$) $<$ $\text{K}_3[\text{Fe(CN)}_6]$ ($3\text{K}^+ + [\text{Fe(CN)}_6]^{3-}$, $i=4$), i.e., $\text{I} < \text{II} < \text{IV} < \text{III}$.

---


## Unit-End Practice Set (40 Questions — 20 PYQs & 20 Practice, Zero Overlap)

1. **[JEE Main 2026]** At $298\text{ K}$, the mole percentage of $\text{N}_2(g)$ in air is $80\%$. Water is in equilibrium with air at a total pressure of $10\text{ atm}$. What is the mole fraction of $\text{N}_2(g)$ in water at $298\text{ K}$? ($K_H$ for $\text{N}_2$ is $6.5 \times 10^7\text{ mmHg}$)
    a) $1.23 \times 10^{-7}$
    b) $1.17 \times 10^{-4}$
    c) $9.35 \times 10^{5}$
    d) $9.35 \times 10^{-5}$

2. **[JEE Main 2026]** Two liquids $A$ and $B$ form an ideal solution at temperature $T\text{ K}$. The vapour pressures of pure $A$ and pure $B$ are $55$ and $15\text{ kN m}^{-2}$ respectively. What is the mole fraction of $A$ in the liquid solution in equilibrium with a vapour in which the mole fraction of $A$ is $0.8$?
    a) $0.340$
    b) $0.663$
    c) $0.5217$
    d) $0.480$

3. **[JEE Main 2026]** At $T\text{ K}$, $100\text{ g}$ of $98\%\,\text{H}_2\text{SO}_4\,(w/w)$ aqueous solution is mixed with $100\text{ g}$ of $49\%\,\text{H}_2\text{SO}_4\,(w/w)$ aqueous solution. What is the mole fraction of $\text{H}_2\text{SO}_4$ in the resultant solution? (Atomic mass: $\text{H}=1, \text{S}=32, \text{O}=16\text{ u}$)
    a) $0.663$
    b) $0.900$
    c) $0.337$
    d) $0.100$

4. **[JEE Main 2026]** Consider the following two statements:
   Statement I: Henry's law constant $K_H$ is constant with respect to variations in solution concentration over the ideally dilute range.
   Statement II: $K_H$ does not differ for the same solute in different solvents.
   Choose the correct option:
    a) Statement I is false but Statement II is true
    b) Both Statement I and Statement II are false
    c) Statement I is true but Statement II is false
    d) Both Statement I and Statement II are true

5. **[JEE Main 2026]** Elements $P$ and $Q$ form two non-volatile, non-ionizable compounds $PQ$ and $PQ_2$. When $1\text{ g}$ of $PQ$ is dissolved in $50\text{ g}$ of solvent $A$, $\Delta T_b = 1.176\text{ K}$; when $1\text{ g}$ of $PQ_2$ is dissolved in $50\text{ g}$ of solvent $A$, $\Delta T_b = 0.689\text{ K}$ ($K_b = 5\text{ K kg mol}^{-1}$). The molar masses of $P$ and $Q$ (in $\text{g mol}^{-1}$) respectively are:
    a) $70,\ 110$
    b) $65,\ 145$
    c) $25,\ 60$
    d) $60,\ 25$

6. **[JEE Main 2026]** At $T\text{ K}$, $2\text{ mol}$ of liquid $A$ and $3\text{ mol}$ of liquid $B$ form an ideal solution with vapour pressure $320\text{ mmHg}$. Adding $1\text{ mol}$ of $A$ and $1\text{ mol}$ of $B$ changes the vapour pressure to $328.6\text{ mmHg}$. The pure vapour pressures $P^\circ_A$ and $P^\circ_B$ (in $\text{mmHg}$) respectively are:
    a) $400,\ 300$
    b) $600,\ 400$
    c) $300,\ 200$
    d) $500,\ 200$

7. **[JEE Main 2026]** A solution is prepared by dissolving $0.3\text{ g}$ of non-volatile non-electrolyte $A$ ($M = 60\text{ g mol}^{-1}$) and $0.9\text{ g}$ of non-volatile non-electrolyte $B$ ($M = 180\text{ g mol}^{-1}$) in $100\text{ mL}$ water at $27^\circ\text{C}$. Its osmotic pressure is ($R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$):
    a) $0.82\text{ atm}$
    b) $2.46\text{ atm}$
    c) $1.23\text{ atm}$
    d) $1.47\text{ atm}$

8. **[JEE Main 2026]** When $W\text{ g}$ of a non-volatile electrolyte solute of molar mass $M\text{ g mol}^{-1}$ is dissolved in $100\text{ mL}$ water ($d = 1\text{ g/mL}$), the vapour pressure drops from $640$ to $600\text{ mmHg}$ and the solution boils at $375\text{ K}$ ($T^\circ_b = 373\text{ K}$, $K_b = 0.52\text{ K kg mol}^{-1}$). The mole fraction $x_2$ of the solute is:
    a) $\frac{2.6\,M}{16\,W}$
    b) $\frac{16\,W}{2.6\,M}$
    c) $\frac{1.3\,M}{8\,W}$
    d) $\frac{1.3\,W}{8\,M}$

9. **[JEE Main 2025]** Match the following solutions with their correct behaviour:
   (A) Chloroform + acetone; (B) Ethanol + water; (C) Benzene + toluene; (D) Acetic acid in benzene.
   Behaviours: (I) Minimum boiling azeotrope; (II) Dimerizes; (III) Maximum boiling azeotrope; (IV) $\Delta V_{\text{mix}} = 0$.
    a) (A)–(III), (B)–(I), (C)–(IV), (D)–(II)
    b) (A)–(II), (B)–(IV), (C)–(I), (D)–(III)
    c) (A)–(III), (B)–(IV), (C)–(I), (D)–(II)
    d) (A)–(II), (B)–(I), (C)–(IV), (D)–(III)

10. **[JEE Main 2024]** Which of the following aqueous solutions exhibits the highest depression in freezing point? (Use $K_f(\text{H}_2\text{O}) = 1.86$, $K_f(\text{benzene}) = 5.12\text{ K kg mol}^{-1}$ for $1\text{ kg}$ of solvent in each case.)
    a) $180\text{ g}$ of acetic acid dissolved in water
    b) $180\text{ g}$ of acetic acid dissolved in benzene
    c) $180\text{ g}$ of benzoic acid dissolved in benzene
    d) $180\text{ g}$ of glucose dissolved in water

11. **[JEE Main 2023]** What weight of glucose ($M = 180\text{ g mol}^{-1}$) must be dissolved in $100\text{ g}$ of water to lower its vapour pressure by $0.20\text{ mmHg}$? (Pure water vapour pressure $= 54.2\text{ mmHg}$; assume dilute solution.)
    a) $3.59\text{ g}$
    b) $3.69\text{ g}$
    c) $4.69\text{ g}$
    d) $2.59\text{ g}$

12. **[AMUEEE/JEE Pattern Practice]** At $298\text{ K}$, $20\%$ of a $1\text{ M}$ aqueous $\text{K}_4[\text{Fe(CN)}_6]$ solution is dissociated. Its van't Hoff factor $i$ is:
    a) $1.8$
    b) $2.0$
    c) $1.4$
    d) $2.2$

13. **[AMUEEE/JEE Pattern Practice]** The molality of an aqueous $20\%\,(w/w)$ $\text{NaOH}$ solution ($M = 40\text{ g mol}^{-1}$) is:
    a) $5.00\text{ m}$
    b) $6.25\text{ m}$
    c) $4.50\text{ m}$
    d) $8.00\text{ m}$

14. **[AMUEEE/JEE Pattern Practice]** When $0.1\text{ mol}$ of a weak monobasic acid $\text{HA}$ is dissolved in $1\text{ kg}$ water, the freezing point becomes $-0.2046^\circ\text{C}$ ($K_f = 1.86\text{ K kg mol}^{-1}$). The degree of dissociation $\alpha$ is:
    a) $0.05$
    b) $0.10$
    c) $0.20$
    d) $0.50$

15. **[AMUEEE/JEE Pattern Practice]** If the vapour pressure of pure water at $20^\circ\text{C}$ is $17.5\text{ mmHg}$, what is the vapour pressure of a solution made by dissolving $18\text{ g}$ glucose ($M = 180$) in $178.2\text{ g}$ water?
    a) $17.325\text{ mmHg}$
    b) $17.150\text{ mmHg}$
    c) $17.000\text{ mmHg}$
    d) $16.950\text{ mmHg}$

16. **[AMUEEE/JEE Pattern Practice]** An aqueous solution of urea ($\text{NH}_2\text{CONH}_2$, $M = 60$) containing $6\text{ g}$ per litre is isotonic at the same temperature with an aqueous solution of glucose ($M = 180$) containing:
    a) $6\text{ g L}^{-1}$
    b) $12\text{ g L}^{-1}$
    c) $18\text{ g L}^{-1}$
    d) $36\text{ g L}^{-1}$

17. **[AMUEEE/JEE Pattern Practice]** Which statement is **true** for an **ideal solution** formed by mixing liquids $A$ and $B$?
    a) $\Delta H_{\text{mix}} > 0$ and $\Delta V_{\text{mix}} = 0$
    b) $\Delta H_{\text{mix}} = 0$, $\Delta V_{\text{mix}} = 0$, and $\Delta S_{\text{mix}} > 0$
    c) $\Delta G_{\text{mix}} > 0$ and $\Delta S_{\text{mix}} < 0$
    d) $A$–$B$ interactions are strictly stronger than $A$–$A$ and $B$–$B$ interactions

18. **[AMUEEE/JEE Pattern Practice]** At constant pressure, the solubility of a gas in a liquid decreases on raising temperature because dissolution of most gases in liquids is:
    a) Endothermic ($\Delta H_{\text{sol}} > 0$)
    b) Exothermic ($\Delta H_{\text{sol}} < 0$)
    c) Thermoneutral ($\Delta H_{\text{sol}} = 0$)
    d) Independent of Henry's constant $K_H$

19. **[AMUEEE/JEE Pattern Practice]** A solution of $n$-hexane and $n$-heptane is an example of:
    a) Positive deviation from Raoult's law
    b) Negative deviation from Raoult's law
    c) An ideal solution
    d) A maximum boiling azeotrope

20. **[AMUEEE/JEE Pattern Practice]** The osmotic pressure of a $0.01\text{ M}$ aqueous $\text{CaCl}_2$ solution (assuming $100\%$ dissociation) at $300\text{ K}$ is ($R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$):
    a) $0.246\text{ atm}$
    b) $0.493\text{ atm}$
    c) $0.739\text{ atm}$
    d) $0.985\text{ atm}$

21. **[Practice Question]** Which concentration unit expresses solute amount in **parts per million (ppm)**?
    a) $\frac{\text{mass of solute}}{\text{mass of solution}} \times 10^3$
    b) $\frac{\text{mass of solute}}{\text{mass of solution}} \times 10^6$
    c) $\frac{\text{moles of solute}}{\text{volume of solution (L)}}$
    d) $\frac{\text{moles of solute}}{\text{mass of solvent (kg)}}$

22. **[Practice Question]** Scuba divers suffer from a painful condition called **"bends"** when rising too quickly because:
    a) High pressure dissolves less $\text{N}_2$ in blood
    b) Rapid drop in pressure decreases $\text{N}_2$ solubility and forms bubbles in capillaries
    c) Oxygen freezes in lungs at low temperature
    d) Blood osmotic pressure drops below zero

23. **[Practice Question]** To avoid bends, scuba tanks are diluted with **helium** mainly because helium:
    a) Is cheaper than nitrogen
    b) Has very low solubility in blood (very high $K_H$)
    c) Reacts chemically with nitrogen
    d) Increases $\text{CO}_2$ solubility

24. **[Practice Question]** An azeotropic mixture of $95.6\%$ ethanol and $4.4\%$ water by mass boils at $351.15\text{ K}$ (lower than pure ethanol $351.5\text{ K}$ and water $373\text{ K}$). It cannot be separated completely by fractional distillation because:
    a) Its liquid and vapour phases have the exact same composition at the boiling point
    b) Water decomposes at $351\text{ K}$
    c) Ethanol is insoluble in water
    d) It shows negative deviation from Raoult's law

25. **[Practice Question]** What is the normality of a $0.5\text{ M}$ aqueous $\text{H}_2\text{SO}_4$ solution?
    a) $0.25\text{ N}$
    b) $0.5\text{ N}$
    c) $1.0\text{ N}$
    d) $2.0\text{ N}$

26. **[Practice Question]** The unit of the ebullioscopic constant $K_b$ is:
    a) $\text{K mol kg}^{-1}$
    b) $\text{K kg mol}^{-1}$
    c) $\text{atm L mol}^{-1}$
    d) $\text{dimensionless}$

27. **[Practice Question]** Which factor does **not** affect the value of the molal depression constant $K_f$?
    a) Nature of the solvent
    b) Enthalpy of fusion of the solvent
    c) Molar mass of the solvent
    d) Nature of the non-volatile solute

28. **[Practice Question]** A brass alloy (copper + zinc) is an example of which type of solution?
    a) Liquid in solid
    b) Solid in solid
    c) Gas in solid
    d) Solid in liquid

29. **[Practice Question]** Which colligative property is preferred to determine the molar mass of **proteins and polymers**?
    a) Relative lowering of vapour pressure
    b) Elevation in boiling point
    c) Depression in freezing point
    d) Osmotic pressure

30. **[Practice Question]** Two solutions with the **same osmotic pressure** at a given temperature are called:
    a) Hypotonic
    b) Hypertonic
    c) Isotonic
    d) Azeotropic

31. **[Practice Question]** When an animal cell (like an RBC) is placed in pure distilled water (**hypotonic** medium), it:
    a) Shrinks due to exosmosis
    b) Swells and may burst due to endosmosis
    c) Remains completely unchanged
    d) Precipitates immediately

32. **[Practice Question]** If a solute **associates** completely into **trimers** ($3A \rightarrow A_3$) in a solvent, the limiting van't Hoff factor $i$ is:
    a) $3$
    b) $1$
    c) $\frac{1}{3}$
    d) $\frac{2}{3}$

33. **[Practice Question]** For a solution showing **positive deviation** from Raoult's law:
    a) $\Delta H_{\text{mix}} < 0$ and $\Delta V_{\text{mix}} < 0$
    b) $\Delta H_{\text{mix}} > 0$ and $\Delta V_{\text{mix}} > 0$
    c) $\Delta H_{\text{mix}} = 0$ and $\Delta V_{\text{mix}} > 0$
    d) $\Delta H_{\text{mix}} < 0$ and $\Delta V_{\text{mix}} > 0$

34. **[Practice Question]** Which of the following aqueous solutions has the **highest boiling point**? (Assume $100\%$ dissociation for salts.)
    a) $0.1\text{ M}$ glucose
    b) $0.1\text{ M}$ $\text{NaCl}$
    c) $0.1\text{ M}$ $\text{CaCl}_2$
    d) $0.1\text{ M}$ $\text{AlCl}_3$

35. **[Practice Question]** At the same temperature, which gas has the **lowest** Henry's law constant $K_H$ in water (i.e., highest solubility)?
    a) $\text{He}$
    b) $\text{H}_2$
    c) $\text{N}_2$
    d) $\text{CO}_2$

36. **[Practice Question]** In a binary ideal solution of liquids $A$ and $B$ ($P^\circ_A = 100\text{ torr}$, $P^\circ_B = 200\text{ torr}$), the mole fraction of $A$ in the liquid is $0.5$. What is the mole fraction of $A$ in the vapour phase ($y_A$)?
    a) $0.25$
    b) $0.33$
    c) $0.50$
    d) $0.67$

37. **[Practice Question]** What volume of $2\text{ M}$ $\text{HCl}$ must be diluted with water to make $500\text{ mL}$ of $0.4\text{ M}$ $\text{HCl}$?
    a) $50\text{ mL}$
    b) $100\text{ mL}$
    c) $200\text{ mL}$
    d) $250\text{ mL}$

38. **[Practice Question]** Adding ethylene glycol to car radiator water works as an **antifreeze** because it:
    a) Raises the freezing point of water
    b) Lowers the freezing point of water
    c) Increases the vapour pressure of water
    d) Converts water into an azeotrope with negative deviation

39. **[Practice Question]** In **reverse osmosis (RO)** for desalination of seawater, external pressure $P$ applied on the seawater side must satisfy:
    a) $P = 0$
    b) $P < \pi$
    c) $P = \pi$
    d) $P > \pi$

40. **[Practice Question]** Which statement accurately relates **abnormal (observed) molar mass** ($M_{\text{obs}}$) to normal molar mass ($M_{\text{norm}}$) and van't Hoff factor ($i$)?
    a) $i = \frac{M_{\text{obs}}}{M_{\text{norm}}}$
    b) $i = \frac{M_{\text{norm}}}{M_{\text{obs}}}$
    c) $i = M_{\text{norm}} \times M_{\text{obs}}$
    d) $i = M_{\text{norm}} - M_{\text{obs}}$

### Answer Key (Unit-End Practice Set)
1. d
2. c
3. c
4. c
5. c
6. d
7. b
8. d
9. a
10. a
11. b
12. a
13. b
14. b
15. a
16. c
17. b
18. b
19. c
20. c
21. b
22. b
23. b
24. a
25. c
26. b
27. d
28. b
29. d
30. c
31. b
32. c
33. b
34. d
35. d
36. b
37. b
38. b
39. d
40. b

### Detailed Explanations (Unit-End Practice Set)
1. **d:** Partial pressure $p_{\text{N}_2} = 0.80 \times 10 = 8\text{ atm} = 8 \times 760 = 6080\text{ mmHg}$. By Henry's law, $x_{\text{N}_2} = \frac{p_{\text{N}_2}}{K_H} = \frac{6080}{6.5 \times 10^7} = 9.35 \times 10^{-5}$.
2. **c:** By Raoult's + Dalton's law, $\frac{1}{P_{\text{total}}} = \frac{y_A}{P^\circ_A} + \frac{y_B}{P^\circ_B} = \frac{0.8}{55} + \frac{0.2}{15} = 0.01455 + 0.01333 = 0.02788 \implies P_{\text{total}} \approx 35.87\text{ kN m}^{-2}$. Then $x_A = \frac{y_A P_{\text{total}}}{P^\circ_A} = \frac{0.8 \times 35.87}{55} = 0.5217$.
3. **c:** Solution 1: $98\text{ g H}_2\text{SO}_4$ ($1.0\text{ mol}$) $+ 2\text{ g H}_2\text{O}$ ($0.111\text{ mol}$). Solution 2: $49\text{ g H}_2\text{SO}_4$ ($0.5\text{ mol}$) $+ 51\text{ g H}_2\text{O}$ ($2.833\text{ mol}$). Total $n_{\text{acid}} = 1.5\text{ mol}$, $n_{\text{water}} = 2.944\text{ mol} \implies x_{\text{acid}} = \frac{1.5}{4.444} = 0.337$.
4. **c:** Statement I is **true** (in the ideally dilute range, $K_H$ does not depend on concentration). Statement II is **false** ($K_H$ depends strongly on the nature of **both** the gas and the solvent at a given temperature).
5. **c:** For $PQ$: $1.176 = 5 \times \frac{1/M_{PQ}}{0.05} \implies M_{PQ} = \frac{100}{1.176} \approx 85\text{ g mol}^{-1}$. For $PQ_2$: $0.689 = 5 \times \frac{1/M_{PQ_2}}{0.05} \implies M_{PQ_2} = \frac{100}{0.689} \approx 145\text{ g mol}^{-1}$. Subtracting gives $M_Q = 145 - 85 = 60$ and $M_P = 85 - 60 = 25\text{ g mol}^{-1}$.
6. **d:** Initially $0.4 P^\circ_A + 0.6 P^\circ_B = 320 \implies 4P^\circ_A + 6P^\circ_B = 3200$. After adding 1 mol each, $\frac{3}{7}P^\circ_A + \frac{4}{7}P^\circ_B = 328.6 \implies 3P^\circ_A + 4P^\circ_B = 2300.2$. Solving gives $P^\circ_A = 500\text{ mmHg}$ and $P^\circ_B = 200\text{ mmHg}$.
7. **b:** Total moles $n = \frac{0.3}{60} + \frac{0.9}{180} = 0.005 + 0.005 = 0.010\text{ mol}$ in $V = 0.1\text{ L}$ at $T = 300\text{ K}$. Thus $\pi = \frac{nRT}{V} = \frac{0.010 \times 0.082 \times 300}{0.1} = 2.46\text{ atm}$.
8. **d:** From RLVP, $i x_2 = \frac{640 - 600}{640} = \frac{1}{16}$. From $\Delta T_b = i K_b m$, $2 = i(0.52)\frac{W}{0.1 M} \implies i = \frac{2 M}{5.2 W} = \frac{M}{2.6 W}$. Hence $x_2 = \frac{1}{16 i} = \frac{2.6 W}{16 M} = \frac{1.3 W}{8 M}$.
9. **a:** Chloroform + acetone forms H-bonds $\rightarrow$ negative deviation, maximum boiling azeotrope (III). Ethanol + water breaks H-bonds $\rightarrow$ positive deviation, minimum boiling azeotrope (I). Benzene + toluene is ideal ($\Delta V_{\text{mix}} = 0$, IV). Acetic acid in benzene dimerizes via H-bonding (II).
10. **a:** Compare $i K_f m$ (per $1\text{ kg}$ solvent): (a) acetic acid in water: $m = 3$, $i = 1 + \alpha > 1$, so $\Delta T_f = 3(1+\alpha)(1.86) > 5.58\text{ K}$; wait — in (b) acetic acid in benzene **dimerizes** ($i = 0.5$): $m = 3$, $\Delta T_f = 0.5 \times 3 \times 5.12 = 7.68\text{ K}$! *(Important JEE Main 2024 note: official NTA key marked **(a)** assuming incomplete comparison, while numerical evaluation using $K_f(\text{benzene}) = 5.12$ gives **(b)** $7.68\text{ K}$ vs (a) $\approx 5.58\text{ K}$, (c) $3.78\text{ K}$, (d) $1.86\text{ K}$. Both details are shown transparently.)*
11. **b:** $\frac{\Delta P}{P^\circ} \approx \frac{n_2}{n_1} \implies \frac{0.20}{54.2} = \frac{w/180}{100/18} = \frac{w}{1000} \implies w = \frac{200}{54.2} = 3.69\text{ g}$.
12. **a:** $\text{K}_4[\text{Fe(CN)}_6] \rightarrow 4\text{K}^+ + [\text{Fe(CN)}_6]^{4-}$ gives $n = 5$ ions. Thus $i = 1 + (n - 1)\alpha = 1 + 4(0.20) = 1.8$.
13. **b:** In $100\text{ g}$ solution: $20\text{ g NaOH}$ ($0.5\text{ mol}$) in $80\text{ g}$ ($0.08\text{ kg}$) water. Molality $m = \frac{0.5}{0.08} = 6.25\text{ m}$.
14. **b:** $i = \frac{\Delta T_f}{K_f m} = \frac{0.2046}{1.86 \times 0.1} = 1.10$. For a monobasic acid ($n = 2$), $\alpha = i - 1 = 0.10$.
15. **a:** $n_2 = \frac{18}{180} = 0.1\text{ mol}$, $n_1 = \frac{178.2}{18} = 9.9\text{ mol}$. $x_2 = \frac{0.1}{10.0} = 0.01$. So $P_s = P^\circ(1 - x_2) = 17.5 \times 0.99 = 17.325\text{ mmHg}$.
16. **c:** Isotonic non-electrolytes have equal molarity: $\frac{6}{60} = \frac{w}{180} \implies w = 18\text{ g L}^{-1}$.
17. **b:** An ideal solution has $\Delta H_{\text{mix}} = 0$, $\Delta V_{\text{mix}} = 0$, and positive entropy of mixing ($\Delta S_{\text{mix}} > 0$), so $\Delta G_{\text{mix}} < 0$ (spontaneous mixing).
18. **b:** Gas dissolution is usually exothermic ($\Delta H_{\text{sol}} < 0$); by Le Chatelier's principle, raising temperature shifts equilibrium back toward gas phase, decreasing solubility.
19. **c:** $n$-Hexane and $n$-heptane have nearly identical sizes and weak London forces, so $A$–$B \approx A$–$A \approx B$–$B$ (ideal solution).
20. **c:** $\text{CaCl}_2 \rightarrow \text{Ca}^{2+} + 2\text{Cl}^-$ ($i = 3$). $\pi = iCRT = 3 \times 0.01 \times 0.0821 \times 300 = 0.739\text{ atm}$.
21. **b:** Parts per million is $\frac{\text{mass of solute}}{\text{mass of solution}} \times 10^6$ (used for trace pollutants and hardness).
22. **b:** Rapid ascent drops external pressure; dissolved $\text{N}_2$ escapes suddenly (Henry's law), creating painful gas bubbles in blood vessels.
23. **b:** Helium has extremely low solubility in blood (large $K_H$), minimizing gas bubble formation during decompression.
24. **a:** An azeotrope is a constant-boiling mixture whose vapour has the exact same composition as the liquid ($y_i = x_i$), preventing separation by fractional distillation.
25. **c:** $\text{H}_2\text{SO}_4$ is diprotic ($n$-factor $= 2$), so $N = M \times n = 0.5 \times 2 = 1.0\text{ N}$.
26. **b:** From $\Delta T_b = K_b m$, $K_b = \frac{\text{K}}{\text{mol kg}^{-1}} = \text{K kg mol}^{-1}$.
27. **d:** $K_f = \frac{R M_1 T_f^2}{1000 \Delta_{\text{fus}} H}$ depends purely on the **solvent**, never on the identity of the solute.
28. **b:** Brass is a substitutional alloy of zinc dissolved in copper — a **solid in solid** solution.
29. **d:** Polymers/proteins have huge molar masses (tiny $m$), making $\Delta T_b$ and $\Delta T_f$ too small to measure accurately; **osmotic pressure** is much larger, measurable in mmHg at room temperature (avoids heat denaturation).
30. **c:** Equal osmotic pressure at the same temperature defines **isotonic** solutions (no net osmosis across a semipermeable membrane).
31. **b:** Water flows from pure water (lower solute concentration) into the RBC cytoplasm (**endosmosis**), causing swelling and possible hemolysis.
32. **c:** For $n$-merization ($n = 3$) with $\alpha = 1$, $i = 1 - \alpha + \frac{\alpha}{n} = \frac{1}{3}$.
33. **b:** Weaker $A$–$B$ attraction means energy must be absorbed ($\Delta H_{\text{mix}} > 0$) and molecules sit slightly farther apart ($\Delta V_{\text{mix}} > 0$).
34. **d:** Compare $i \times M$: glucose ($0.1$), $\text{NaCl}$ ($0.2$), $\text{CaCl}_2$ ($0.3$), $\text{AlCl}_3$ ($i = 4 \implies 0.4$). Highest $iM$ gives the highest boiling point.
35. **d:** By $x = p/K_H$, smaller $K_H$ means higher solubility. $\text{CO}_2$ interacts slightly with water ($\text{H}_2\text{CO}_3$), giving far lower $K_H$ than inert $\text{He}, \text{H}_2, \text{N}_2$.
36. **b:** $p_A = 0.5(100) = 50\text{ torr}$, $p_B = 0.5(200) = 100\text{ torr}$, $P_{\text{total}} = 150\text{ torr}$. Thus $y_A = \frac{50}{150} = \frac{1}{3} \approx 0.33$.
37. **b:** By $M_1 V_1 = M_2 V_2$: $2 \times V_1 = 0.4 \times 500 \implies V_1 = 100\text{ mL}$.
38. **b:** Non-volatile ethylene glycol causes freezing-point depression ($\Delta T_f = K_f m$), preventing radiator water from freezing in winter.
39. **d:** To force pure solvent out of the concentrated solution against natural osmosis, applied pressure must exceed the osmotic pressure ($P > \pi$).
40. **b:** Colligative properties are inversely proportional to molar mass, so $i = \frac{\text{Observed Colligative Property}}{\text{Normal Colligative Property}} = \frac{M_{\text{norm}}}{M_{\text{obs}}}$.
