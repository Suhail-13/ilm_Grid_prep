# Unit 06: Equilibrium (Sequence 07 of 20 — Official Unit 06 | Physical Chemistry)

> **Branch:** Physical Chemistry
> **Prerequisite Note:** Builds directly on **Unit 01** (moles, molarity, stoichiometry), **Unit 04** (ideal gas law $PV = nRT$, partial pressure), and **Unit 05** (enthalpy $\Delta H$, entropy $\Delta S$, Gibbs free energy $\Delta G$ and $\Delta G^\circ$). Even if you feel rusty on those—or are starting Chemistry with **zero prior background**—every single idea, ICE-box step, exponent, and $\log_{10}$ rule used here is explained from scratch in everyday English.

## Complete List of JEE Main Topics in Unit 06
- Meaning of equilibrium, concept of dynamic equilibrium, and general characteristics of equilibrium
- Equilibria involving physical processes: solid–liquid, liquid–gas, gas–gas (dissolution of gases in liquids / Henry's law), and solid–gas equilibria
- Equilibria involving chemical processes: Law of chemical equilibrium, equilibrium constants ($K_p$ and $K_c$) and their significance, relationship between $K_p$ and $K_c$, reaction quotient ($Q$), and $\Delta G$ and $\Delta G^\circ$ in chemical equilibrium
- Factors affecting equilibrium concentration, pressure, temperature, inert gas addition, and catalyst; Le Chatelier's principle
- Ionic equilibrium: weak and strong electrolytes, ionization of electrolytes, various concepts of acids and bases (Arrhenius, Brønsted–Lowry, and Lewis) and their ionization
- Acid–base equilibria (including multistage ionization) and ionization constants ($K_a, K_b$), ionization of water ($K_w$), and the pH scale
- Common ion effect, buffer solutions (Henderson–Hasselbalch equation), hydrolysis of salts and pH of their solutions (all four salt types)
- Solubility of sparingly soluble salts, solubility product ($K_{sp}$), precipitation criterion, and common-ion solubility suppression

---

## Topic 6.1: Dynamic Equilibrium, Physical Equilibria, Henry's Law, $K_p$, $K_c$, Reaction Quotient ($Q$) & $\Delta G^\circ$

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine walking **up** a moving **downward escalator** at exactly the same speed the escalator carries you down. Someone watching from across the mall sees you standing completely frozen at the same height—it *looks* like nothing is happening! Yet your legs are working hard every second, and the motor is moving steps continuously downward. That exact balance—**two opposite actions running at equal speed so nothing looks like it is changing from the outside**—is called **dynamic equilibrium**.

A sealed bottle of fizzy cola sitting on a table is the same story. At first glance, the liquid level and the fizz inside look calm and unchanged. Inside the bottle, however, millions of gas molecules ($\text{CO}_2$) are leaping out of the drink into the empty neck space every second, while the *exact same number* of $\text{CO}_2$ molecules are diving back into the drink every second! Now twist open the cap: the gas escapes into the room, the reverse diving stops, and the soda goes flat. That simple picture immediately teaches you the first golden rule of equilibrium: **it only works inside a closed container where nothing can escape**.

#### Step-by-Step Concept Mechanism
1. **Static vs. Dynamic Equilibrium (Zero-Confusion Test):**
   - **Reversible process** (double half-arrow $\rightleftharpoons$): Can go forward *and* backward (melting ice $\rightleftharpoons$ water; $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$).
   - **Irreversible process** (single arrow $\to$): Runs basically one way to completion (burning wood into ash; mixing a strong acid with a strong base in an open beaker).
   - **Dynamic equilibrium** (chemical & physical): Both opposing processes **never stop**; they simply match speeds:
     $$\text{Rate of forward process } (r_f) = \text{Rate of backward process } (r_b)$$
   - Because $r_f = r_b$, observable properties—concentration, pressure, color intensity, density—become **constant** with time. Notice the word: **constant, NOT necessarily equal!** (A rich shopkeeper earning ₹10,000/day and spending ₹10,000/day keeps a *constant* bank balance of ₹50 lakh, not ₹0!)

2. **Physical Equilibria — Four Classic Types (No Bonds Broken/Made):**
   - **Solid $\rightleftharpoons$ Liquid** (e.g., $\text{Ice}(s) \rightleftharpoons \text{Water}(l)$ at $0^\circ\text{C}$ and $1\text{ atm}$):
     - In a perfectly insulated thermos, mass of ice and mass of liquid water stay constant because molecules melt and freeze at the same rate.
     - The fixed temperature at which solid and liquid coexist at $1\text{ atm}$ is the **normal melting point** (or freezing point).
   - **Liquid $\rightleftharpoons$ Gas** (e.g., $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$ in a closed flask at fixed $T$):
     - Rate of evaporation $=$ Rate of condensation.
     - The constant pressure exerted by the vapor at that temperature is called the **equilibrium vapor pressure**. It depends *only* on temperature (and the liquid's nature), **never** on the volume of the container or the amount of liquid left!
   - **Solid $\rightleftharpoons$ Gas** (sublimation, e.g., $\text{I}_2(s) \rightleftharpoons \text{I}_2(g)$, camphor, dry ice $\text{CO}_2(s)$):
     - In a closed jar containing purple iodine crystals, the purple vapor intensity stops darkening once sublimation rate $=$ deposition rate.
   - **Gas $\rightleftharpoons$ Gas** (and **Gas in Liquid** / **Solid in Liquid**):
     - **Gas–gas physical mixing:** Two non-reacting gases in a closed chamber diffuse back and forth across a connecting tube until their partial pressures and composition stay uniform and constant everywhere (equal diffusion rate in both directions).
     - **Solid dissolved in liquid:** In a saturated sugar solution with extra crystals sitting at the bottom, sugar dissolves and crystallizes back at equal rates; **solubility** stays strictly constant at a given temperature.
     - **Gas dissolved in liquid — Henry's Law:** Ever notice cold soda stays fizzy longer than warm soda, and opening the cap creates a hiss of bubbles? That is **Henry's Law**: at a constant temperature, **the mass (or mole fraction) of a gas dissolved in a fixed volume of liquid is directly proportional to the partial pressure of that gas above the liquid.**
       - Higher pressure pushes *more* gas molecules into the drink (factory bottling uses high-pressure $\text{CO}_2$).
       - Higher temperature makes gas molecules jumpy so they escape faster — solubility of a gas in a liquid **decreases** as temperature rises (meaning $K_H$ in $p = K_H x$ **increases** with temperature!).

3. **General Characteristics of Equilibrium (JEE Statement-MCQ Favorites!):**
   - Attained **only in a closed system** at a given temperature.
   - **Dynamic** in nature: both opposing rates remain non-zero and strictly equal ($r_f = r_b$).
   - All measurable macroscopic properties (pressure, concentration, density, color) become **constant** (not equal!).
   - Equilibrium can be approached from **either side** (start with pure reactants $\text{H}_2 + \text{I}_2$, or pure product $\text{HI}$ — you land at the same ratio!).
   - A **catalyst** speeds up both $r_f$ and $r_b$ equally, so equilibrium arrives **sooner**, but the equilibrium state and $K$ stay **unchanged**.

4. **Law of Chemical Equilibrium (Law of Mass Action) & Equilibrium Constants ($K_c, K_p$):**
   Consider a balanced reversible reaction at constant temperature $T$:
   $$aA + bB \rightleftharpoons cC + dD$$
   At equilibrium, the product of product-concentrations divided by reactant-concentrations (each raised to its balancing coefficient!) equals a fixed constant **$K_c$**:
   $$K_c = \frac{[C]^c [D]^d}{[A]^a [B]^b}$$
   - Here $[A]$ means **molar concentration** ($\text{mol L}^{-1}$).
   - **Why pure solids $(s)$ and pure liquids $(l)$ are LEFT OUT (replaced by $1$):** A block of solid $\text{CaCO}_3$ has a fixed density whether you have $1\text{ g}$ or $10\text{ kg}$ of it—its "concentration" (moles per liter of solid) does not change! So for $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$, we simply write:
     $$K_c = [\text{CO}_2] \qquad \text{and} \qquad K_p = P_{\text{CO}_2}$$
   - Similarly, for dilute reactions in water, pure liquid water $\text{H}_2\text{O}(l)$ has nearly constant concentration ($\approx 55.5\text{ M}$) and is absorbed into $K_c$ (replaced by $1$). **Watch out:** gaseous steam $\text{H}_2\text{O}(g)$ *IS* included!
   - For **gaseous** reactions, using partial pressures $P_i$ (in $\text{atm}$ or $\text{bar}$) gives **$K_p$**:
     $$K_p = \frac{(P_C)^c (P_D)^d}{(P_A)^a (P_B)^b}$$
   - **Connecting $K_p$ and $K_c$** (from ideal gas law $P_i = \frac{n_i}{V}RT = [i]RT$):
     $$K_p = K_c (RT)^{\Delta n_g}$$
     where **$\Delta n_g = (\text{moles of gaseous products}) - (\text{moles of gaseous reactants})$**.
     - **CRITICAL:** Count **ONLY gas $(g)$** coefficients—ignore $(s)$ and $(l)$!
     - If $\Delta n_g = 0$ (e.g., $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$): $K_p = K_c$ (and both are dimensionless!).
     - If $\Delta n_g > 0$: $K_p > K_c$ (whenever $RT > 1$, which is true for all $T > 12.2\text{ K}$!).
     - If $\Delta n_g < 0$: $K_p < K_c$ (whenever $RT > 1$).

5. **How $K$ Transforms When You Rewrite an Equation (Algebra Rules!):**
   - **Reverse the reaction:** $K_{\text{new}} = \dfrac{1}{K}$.
   - **Multiply the entire equation by $n$:** $K_{\text{new}} = K^n$ (if you halve it, $n = \tfrac{1}{2}$, so $K_{\text{new}} = \sqrt{K}$!).
   - **Add two (or more) reactions together:** $K_{\text{overall}} = K_1 \times K_2 \times K_3$ (multiply, never add!).

6. **How to Build an ICE Box (Zero-Fear Step-by-Step Numerical Tool!):**
   **I** = Initial moles (or M / atm), **C** = Change (using $-ax, -bx, +cx, +dx$ following stoichiometry!), **E** = Equilibrium amount ($I + C$).
   - **Example:** For $A(g) \rightleftharpoons 2B(g)$ starting with $1\text{ mol } A$ in a vessel of total equilibrium pressure $P$:
     - **I:** $A = 1$, $B = 0$
     - **C:** $A = -\alpha$, $B = +2\alpha$ (where **degree of dissociation $\alpha = \frac{\text{moles dissociated}}{\text{initial moles}}$**, always $0 \le \alpha \le 1$)
     - **E:** $A = 1 - \alpha$, $B = 2\alpha$ → **Total moles $n_T = (1-\alpha) + 2\alpha = 1 + \alpha$**
     - Partial pressures: $P_A = \frac{1-\alpha}{1+\alpha} P$, $P_B = \frac{2\alpha}{1+\alpha} P$
     - Plug into $K_p = \frac{P_B^2}{P_A} = \frac{4\alpha^2 P}{1 - \alpha^2}$!
   - **Note on Vapor Density (bonus JEE link):** When 1 mol gas gives $n$ moles of gas products, average molar mass drops as $n_T$ rises: $\alpha = \dfrac{D - d}{(n - 1)d}$ (where $D$ = initial theoretical vapor density $= M_0/2$, $d$ = observed equilibrium vapor density).

7. **Reaction Quotient ($Q$) — The Equilibrium GPS:**
   $Q$ has the **exact same formula** as $K$, except you plug in the **current (right-now) concentrations or pressures**, not equilibrium ones!
   - **$Q < K$:** Too little product → reaction moves **forward** ($\to$) to make more product until $Q$ climbs up to $K$.
   - **$Q = K$:** System is **at equilibrium** (no net change).
   - **$Q > K$:** Too much product → reaction moves **backward** ($\leftarrow$) to consume excess product until $Q$ drops down to $K$.
   - **Magnitude of $K$ (significance!):**
     - $K_c > 10^3$: Products dominate heavily (reaction goes almost to completion).
     - $10^{-3} \le K_c \le 10^3$: Both reactants and products present in comparable amounts.
     - $K_c < 10^{-3}$: Reactants dominate (reaction barely proceeds forward).

8. **Thermodynamic Link: $\Delta G$, $\Delta G^\circ$, and $K$ (Connecting Unit 05!):**
   From thermodynamics, Gibbs free energy change $\Delta G$ tells you whether a reaction runs spontaneously ($\Delta G < 0$ forward, $\Delta G = 0$ equilibrium, $\Delta G > 0$ backward):
   $$\Delta G = \Delta G^\circ + RT \ln Q$$
   At equilibrium, **$\Delta G = 0$** AND **$Q = K$**! Substituting those two facts immediately gives the famous master equation:
   $$\Delta G^\circ = -RT \ln K = -2.303\,RT \log_{10} K$$
   (Remember: **$K$ is strictly $K_p$** for gas-phase standard state of $1\text{ bar}$, or $K_c$ for $1\text{ M}$ solution standard state! Always keep $\Delta G^\circ$ in **Joules** when using $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$, because $\text{kJ}$ vs. $\text{J}$ is the #1 sign/power-of-10 error!)
   - If **$\Delta G^\circ < 0$**: $\ln K > 0 \implies K > 1$ (products favored at equilibrium).
   - If **$\Delta G^\circ = 0$**: $K = 1$.
   - If **$\Delta G^\circ > 0$**: $\ln K < 0 \implies K < 1$ (reactants favored at equilibrium—*still* partially dissociates! Never say "does not occur at all"!).
   - Also note: **$K = \dfrac{k_f}{k_b}$** (forward rate constant divided by backward rate constant, for elementary reversible reactions).

#### Formulas, Reactions, Symbols & Conditions
- **Henry's Law:** $p = K_H \, x_{\text{gas}}$ (also written $m = k_H' \, p$)
  - $p$: partial pressure of gas above liquid; $x_{\text{gas}}$: mole fraction of dissolved gas; $K_H$: Henry's law constant (units of pressure; *higher $K_H$ means lower solubility*).
  - Valid for dilute solutions, moderate pressures, non-reacting gases (fails for $\text{NH}_3$ or $\text{HCl}$ reacting with water).
- **Equilibrium constants:** $K_c = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}$ (units: $(\text{mol L}^{-1})^{\Delta n}$), $\; K_p = \dfrac{P_C^c P_D^d}{P_A^a P_B^b}$ (units: $\text{atm}^{\Delta n_g}$ or $\text{bar}^{\Delta n_g}$).
  - Pure $(s)$ and pure $(l)$ omitted (activity $= 1$).
- **Master Bridge:** $K_p = K_c (RT)^{\Delta n_g}$
  - $R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$ (when $P$ in $\text{atm}$) or $0.0831\text{ L bar mol}^{-1}\text{ K}^{-1}$ (when $P$ in $\text{bar}$); $T$ strictly in **Kelvin ($\text{K}$)**.
  - $\Delta n_g = n_p(\text{gas}) - n_r(\text{gas})$.
- **Reaction manipulation:** Reverse $\to 1/K$; Multiply by $n \to K^n$; Add reactions $\to K_1 K_2 \cdots K_m$.
- **Gibbs–Equilibrium Link:** $\Delta G = \Delta G^\circ + RT \ln Q$ and $\Delta G^\circ = -RT \ln K = -2.303\,RT \log_{10} K$
  - $\ln x = 2.303 \log_{10} x$; $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$; convert $\Delta G^\circ$ from $\text{kJ}$ to $\text{J}$ ($\times 1000$)!
- **Degree of dissociation (vapor density):** $\alpha = \dfrac{D - d}{(n - 1)d}$
  - $D$: initial vapor density ($M_{\text{reactant}}/2$); $d$: equilibrium vapor density ($M_{\text{mix}}/2$); $n$: moles of gaseous products per 1 mol gaseous reactant.
- **Kinetic link:** $K_{\text{eq}} = \dfrac{k_f}{k_b}$ (valid for single-step / elementary reversible reactions).

#### Common Mistakes & Traps
- **Saying reactant and product concentrations are "equal" at equilibrium:** NO! They are **constant**, while the forward and backward **rates** are equal.
- **Including solids or pure liquids in $K_p, K_c$, or $\Delta n_g$:** For $\text{C}(s) + \text{CO}_2(g) \rightleftharpoons 2\text{CO}(g)$, $\Delta n_g = 2 - 1 = +1$ (NOT $2 - 2 = 0$!).
- **Adding $K$ values when adding equations:** Adding reactions **multiplies** their $K$ values (because $\Delta G^\circ$ adds, and $K = e^{-\Delta G^\circ/RT}$ turns addition in exponents into multiplication!).
- **Forgetting $\text{kJ} \to \text{J}$ or $^{\circ}\text{C} \to \text{K}$:** Using $\Delta G^\circ = -9.478$ directly with $R = 8.314$ produces a $1000\times$ error! Always write $-9478\text{ J mol}^{-1}$.
- **Confusing $\Delta G$ with $\Delta G^\circ$:** At equilibrium, **$\Delta G = 0$**, NOT $\Delta G^\circ = 0$! $\Delta G^\circ$ is a fixed number at a given $T$ (it equals $0$ only if $K = 1$).
- **Forgetting to divide moles by flask volume $V$ for $K_c$:** When $\Delta n_g = 0$, $V$ cancels out, so moles work. Whenever $\Delta n_g \neq 0$, forgetting $/V$ destroys the answer!
- **Assuming positive $\Delta G^\circ$ means "zero reaction":** Even if $\Delta G^\circ = +5.4\text{ kJ mol}^{-1}$, $K_p = e^{-\Delta G^\circ/RT} > 0$, so partial dissociation still reaches equilibrium!

#### JEE Main Speed Shortcuts
- **Quick $RT$ Benchmark at $300\text{ K}$ and $400\text{ K}$:** At $300\text{ K}$, $RT \approx 24.6\text{ L atm mol}^{-1}$; at $400\text{ K}$, $RT \approx 32.84\text{ L atm mol}^{-1}$. Divide $K_p / K_c$ immediately to read $\Delta n_g$ in 3 seconds!
- **Unit-Check Shortcut for $\Delta n_g$:** If $K_p$ has units of $\text{atm}^{-2}$, then $\Delta n_g = -2$ immediately!
- **Small-$\alpha$ Dissociation Trick ($\alpha \ll 1$, typically $\alpha < 0.05$):** For $A(g) \rightleftharpoons B(g) + C(g)$, $K_p = \dfrac{\alpha^2 P}{1 - \alpha^2} \approx \alpha^2 P \implies \alpha \approx \sqrt{K_p / P}$. For $A(g) \rightleftharpoons B(g) + \frac{1}{2}C(g)$, $K_p \approx \dfrac{\alpha^{3/2} P^{1/2}}{\sqrt{2}} \implies \alpha \approx \left(\dfrac{2 K_p^2}{P}\right)^{1/3}$. Always verify $\alpha \ll 1$ afterward!
- **$\ln 2 \approx 0.693$ and $\ln 10 \approx 2.303$:** Recognizing $1664/2400 = 0.6933 \approx \ln 2$ instantly tells you $K = 2$ without any calculator!
- **Equal Molar Equilibrium for $A + B \rightleftharpoons 2C$:** Since $\Delta n_g = 0$, ignore $V$ completely and plug equilibrium *moles* straight into $K_c = n_C^2 / (n_A n_B)$.

#### Diagrams

<svg viewBox="0 0 680 310" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrE1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.8 L6,3.5 L0,6.2 Z" fill="#64748B"/>
    </marker>
    <marker id="arrE1b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.8 L6,3.5 L0,6.2 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Dynamic Equilibrium: Rates Equal vs. Concentrations Constant</text>

  <!-- Left Panel: Rate vs Time -->
  <rect x="24" y="38" width="298" height="178" rx="8" fill="none" stroke="#64748B" stroke-width="1.2"/>
  <text x="173" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">(A) Rate vs. Time</text>
  <line x1="60" y1="186" x2="298" y2="186" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrE1)"/>
  <line x1="60" y1="186" x2="60" y2="68" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrE1)"/>
  <text x="295" y="203" text-anchor="end" font-size="10.5" fill="currentColor">Time (t)</text>
  <text x="48" y="130" text-anchor="middle" font-size="10.5" fill="currentColor" transform="rotate(-90 48 130)">Reaction Rate</text>
  <!-- Forward rate curve -->
  <path d="M60,80 Q115,126 190,128 L292,128" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <!-- Backward rate curve -->
  <path d="M60,185 Q115,131 190,128 L292,128" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <!-- Equilibrium vertical dashed line -->
  <line x1="190" y1="72" x2="190" y2="186" stroke="#0F9D58" stroke-width="1.4" stroke-dasharray="4,3"/>
  <text x="190" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">t_eq</text>
  <text x="108" y="88" font-size="10.5" font-weight="700" fill="#2563EB">Forward (r_f)</text>
  <text x="108" y="176" font-size="10.5" font-weight="700" fill="#DC2626">Backward (r_b)</text>
  <text x="241" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F9D58">r_f = r_b (equal!)</text>

  <!-- Right Panel: Concentration vs Time -->
  <rect x="358" y="38" width="298" height="178" rx="8" fill="none" stroke="#64748B" stroke-width="1.2"/>
  <text x="507" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">(B) Concentration vs. Time</text>
  <line x1="394" y1="186" x2="632" y2="186" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrE1)"/>
  <line x1="394" y1="186" x2="394" y2="68" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrE1)"/>
  <text x="629" y="203" text-anchor="end" font-size="10.5" fill="currentColor">Time (t)</text>
  <text x="382" y="130" text-anchor="middle" font-size="10.5" fill="currentColor" transform="rotate(-90 382 130)">Concentration [ ]</text>
  <!-- Reactant curve stays HIGHER (not equal!) -->
  <path d="M394,80 Q445,108 524,110 L626,110" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <!-- Product curve stays LOWER (constant!) -->
  <path d="M394,185 Q445,146 524,144 L626,144" fill="none" stroke="#B8860B" stroke-width="2.4"/>
  <line x1="524" y1="72" x2="524" y2="186" stroke="#0F9D58" stroke-width="1.4" stroke-dasharray="4,3"/>
  <text x="524" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">t_eq</text>
  <text x="436" y="83" font-size="10.5" font-weight="700" fill="#2563EB">[Reactant]</text>
  <text x="436" y="176" font-size="10.5" font-weight="700" fill="#B8860B">[Product]</text>
  <text x="577" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">Constant</text>
  <text x="577" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">(not equal!)</text>

  <!-- Bottom Strip: Q vs K GPS -->
  <rect x="24" y="232" width="632" height="64" rx="8" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="340" y="250" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Reaction Quotient (Q) vs. Equilibrium Constant (K) — Direction GPS</text>
  <rect x="44" y="260" width="178" height="26" rx="5" fill="none" stroke="#2563EB" stroke-width="1.5"/>
  <text x="133" y="277" text-anchor="middle" font-size="11" font-weight="700" fill="#2563EB">Q &lt; K : Forward (-&gt;)</text>
  <rect x="251" y="260" width="178" height="26" rx="5" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="340" y="277" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">Q = K : At Equilibrium</text>
  <rect x="458" y="260" width="178" height="26" rx="5" fill="none" stroke="#DC2626" stroke-width="1.5"/>
  <text x="547" y="277" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Q &gt; K : Backward (&lt;-)</text>
  <line x1="224" y1="273" x2="249" y2="273" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrE1b)"/>
  <line x1="456" y1="273" x2="431" y2="273" stroke="#64748B" stroke-width="1.8" marker-end="url(#arrE1)"/>
</svg>

### Solved Examples

#### Example 1 (Beginner — Writing $K_c, K_p$ and Finding $\Delta n_g$)
Write $K_p$, $K_c$, and the relation between them for $\text{NH}_4\text{HS}(s) \rightleftharpoons \text{NH}_3(g) + \text{H}_2\text{S}(g)$.
- **Step 1:** Exclude the pure solid $\text{NH}_4\text{HS}(s)$ (replaced by $1$).
- **Step 2:** $K_c = [\text{NH}_3][\text{H}_2\text{S}]$ and $K_p = P_{\text{NH}_3} P_{\text{H}_2\text{S}}$.
- **Step 3:** Count *only* gaseous moles: $\Delta n_g = (1 + 1) - 0 = +2$.
- **Answer:** $K_p = K_c (RT)^2$, with units $\text{atm}^2$ (for $K_p$) and $\text{mol}^2\text{ L}^{-2}$ (for $K_c$).

#### Example 2 (Intermediate — Henry's Law Calculation)
At $298\text{ K}$, Henry's constant for $\text{O}_2$ in water is $K_H = 4.3 \times 10^4\text{ atm}$. If the partial pressure of $\text{O}_2$ in air is $0.215\text{ atm}$, find the mole fraction of dissolved $\text{O}_2$ in water.
- **Step 1:** Apply Henry's law: $p = K_H \, x_{\text{O}_2}$.
- **Step 2:** Solve for $x_{\text{O}_2} = \dfrac{p}{K_H} = \dfrac{0.215}{4.3 \times 10^4} = \dfrac{0.05}{10^4} = 5.0 \times 10^{-6}$.
- **Answer:** $x_{\text{O}_2} = 5.0 \times 10^{-6}$ (showing why aquatic oxygen concentration is small—about a few $\text{mg L}^{-1}$!).

#### Example 3 (Intermediate — ICE Box in a Gas Dissociation)
$2.0\text{ mol}$ of $\text{PCl}_5(g)$ is heated in a $2\text{ L}$ closed flask at $T$. At equilibrium, $40\%$ of $\text{PCl}_5$ has dissociated: $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$. Find $K_c$.
- **Step 1 (ICE in moles):** Initial: $(2.0, 0, 0)$. Change ($40\%$ of $2.0 = 0.8\text{ mol}$): $(-0.8, +0.8, +0.8)$. Equilibrium: $(1.2, 0.8, 0.8)$.
- **Step 2 (Convert to molarity using $V = 2\text{ L}$!):** $[\text{PCl}_5] = 0.6\text{ M}$, $[\text{PCl}_3] = 0.4\text{ M}$, $[\text{Cl}_2] = 0.4\text{ M}$.
- **Step 3:** $K_c = \dfrac{[\text{PCl}_3][\text{Cl}_2]}{[\text{PCl}_5]} = \dfrac{0.4 \times 0.4}{0.6} = \dfrac{0.16}{0.6} = 0.267\text{ mol L}^{-1}$.
- **Answer:** $K_c = 0.267\text{ M}$.

#### Example 4 (JEE Level — Combining Equilibrium Constants)
Given: (i) $2\text{A} \rightleftharpoons \text{B}$ ($K_1 = 4$) and (ii) $\text{B} \rightleftharpoons 2\text{C}$ ($K_2 = 9$). Find $K$ for $\text{C} \rightleftharpoons \text{A}$.
- **Step 1:** Add (i) and (ii) to eliminate B: $2\text{A} \rightleftharpoons 2\text{C}$ with $K_3 = K_1 K_2 = 4 \times 9 = 36$.
- **Step 2:** Divide by $2$ (raise to power $1/2$): $\text{A} \rightleftharpoons \text{C}$ with $K_4 = \sqrt{36} = 6$.
- **Step 3:** Reverse to get $\text{C} \rightleftharpoons \text{A}$: $K = \dfrac{1}{K_4} = \dfrac{1}{6} \approx 0.167$.
- **Answer:** $K = 1/6$.

#### Example 5 (JEE Level — $\Delta G^\circ$ to $K$ and Direction via $Q$)
For $\text{A}(g) \rightleftharpoons \text{B}(g)$ at $300\text{ K}$, $\Delta G^\circ = -5.744\text{ kJ mol}^{-1}$ ($R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$, $\ln 10 = 2.303$). If a flask currently has $P_A = 1\text{ atm}$ and $P_B = 20\text{ atm}$, find $K_p$ and predict the reaction direction.
- **Step 1:** Convert $\Delta G^\circ$ to Joules: $-5744\text{ J mol}^{-1}$. Compute $2.303 RT = 2.303 \times 8.314 \times 300 = 5744.1\text{ J mol}^{-1}$. So $\log_{10} K_p = \dfrac{5744}{5744.1} \approx 1.00 \implies K_p \approx 10$.
- **Step 2:** Compute reaction quotient: $Q_p = \dfrac{P_B}{P_A} = \dfrac{20}{1} = 20$.
- **Step 3:** Compare: $Q_p = 20 > K_p = 10$, so the reaction runs **backward** ($\text{B} \to \text{A}$) until $P_B/P_A = 10$!
- **Answer:** $K_p \approx 10$; net reaction proceeds **backward**.

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** At dynamic equilibrium in a closed container, which quantity is strictly **equal** for the forward and backward reactions?
   a) Molar concentrations of reactants and products
   b) Total mass of reactants and total mass of products
   c) Rates of the forward and backward reactions
   d) Equilibrium constants $K_p$ and $K_c$

2. **[Conceptual]** According to Henry's law, when the temperature of a carbonated soft drink increases (at constant $\text{CO}_2$ pressure above it), Henry's constant $K_H$ (in $p = K_H x$) and the solubility of $\text{CO}_2$:
   a) Both increase
   b) Both decrease
   c) $K_H$ increases and solubility decreases
   d) $K_H$ decreases and solubility increases

3. **[Conceptual]** Which equilibrium is an example of a **heterogeneous solid–gas equilibrium**?
   a) $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$
   b) $\text{N}_2\text{O}_4(g) \rightleftharpoons 2\text{NO}_2(g)$
   c) $\text{I}_2(s) \rightleftharpoons \text{I}_2(g)$
   d) $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$

4. **[Conceptual]** For the reaction $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$, what is $\Delta n_g$ and the correct $K_p$ expression?
   a) $\Delta n_g = 0$; $K_p = P_{\text{CO}_2} P_{\text{CaO}} / P_{\text{CaCO}_3}$
   b) $\Delta n_g = +1$; $K_p = P_{\text{CO}_2}$
   c) $\Delta n_g = +2$; $K_p = P_{\text{CO}_2}$
   d) $\Delta n_g = -1$; $K_p = 1/P_{\text{CO}_2}$

5. **[Conceptual]** For a gaseous reaction at $500\text{ K}$, $K_p = K_c$ whenever:
   a) $\Delta G^\circ = 0$
   b) $K_c = 1$
   c) $\Delta n_g = 0$
   d) Pressure is $1\text{ atm}$

6. **[Conceptual]** If the equilibrium constant for $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ is $K$, then the equilibrium constant for $\text{NH}_3(g) \rightleftharpoons \frac{1}{2}\text{N}_2(g) + \frac{3}{2}\text{H}_2(g)$ is:
   a) $1/\sqrt{K}$
   b) $-K/2$
   c) $1/(2K)$
   d) $\sqrt{K}$

7. **[Conceptual]** A reaction has $K_c = 4.0$ at $T$. Right now in a $1\text{ L}$ flask, $[A] = 1\text{ M}, [B] = 1\text{ M}, [C] = 3\text{ M}$ for $A(g) + B(g) \rightleftharpoons 2C(g)$. What happens next?
   a) Reaction moves forward to form more $C$
   b) Reaction is already at equilibrium
   c) Reaction moves backward to form more $A$ and $B$
   d) $K_c$ increases to $9.0$

8. **[Conceptual]** Which statement about $\Delta G$ and $\Delta G^\circ$ at chemical equilibrium is **correct**?
   a) $\Delta G^\circ = 0$ always, and $\Delta G = -RT \ln K$
   b) $\Delta G = 0$ always, and $\Delta G^\circ = -RT \ln K$
   c) Both $\Delta G$ and $\Delta G^\circ$ are always positive
   d) Both $\Delta G$ and $\Delta G^\circ$ are always zero

9. **[Conceptual]** A reaction has $K_p = 10^{-5}$ at $300\text{ K}$. This indicates that:
   a) $\Delta G^\circ < 0$ and products dominate
   b) $\Delta G^\circ > 0$ and reactants dominate at equilibrium
   c) Reaction stops completely with zero product molecules
   d) Forward rate constant $k_f$ equals backward rate constant $k_b$

10. **[Conceptual]** At a fixed temperature, vapor pressure of pure water in a closed jar:
    a) Doubles if the jar's volume is halved (with liquid still present)
    b) Halves if the jar's volume is doubled (with liquid still present)
    c) Remains constant as long as liquid water and vapor coexist
    d) Increases when more liquid water is poured into the same jar

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** Consider the general reaction $xA(g) \rightleftharpoons yB(g)$ at $400\text{ K}$ ($R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$). Under the same temperature: (i) $K_p = 85.87, K_c = 2.586$; (ii) $K_p = 0.862, K_c = 28.62$ (in appropriate units). The values of $(x, y)$ in (i) and (ii) respectively are:
    a) $(1, 3)$ and $(2, 1)$
    b) $(4, 1)$ and $(4, 1)$
    c) $(3, 1)$ and $(3, 1)$
    d) $(1, 2)$ and $(2, 1)$

12. **[JEE Main 2026 Jan — 23 Jan Shift 1]** For the gas-phase equilibrium $\text{NH}_3(g) \rightleftharpoons \frac{1}{2}\text{N}_2(g) + \frac{3}{2}\text{H}_2(g)$ at constant temperature, if total pressure is $\sqrt{3}\text{ atm}$ and $K_p = 9\text{ atm}$, then the degree of dissociation $\alpha$ equals $(x \times 10^{-2})^{-1/2}$. The nearest integer value of $x$ is:
    a) $80$
    b) $100$
    c) $125$
    d) $150$

13. **[JEE Main 2025 Jan]** A vessel at $1000\text{ K}$ contains $\text{CO}_2(g)$ at a pressure of $0.5\text{ atm}$. Some of the $\text{CO}_2$ converts into $\text{CO}(g)$ on addition of solid graphite: $\text{CO}_2(g) + \text{C}(s) \rightleftharpoons 2\text{CO}(g)$. If the total pressure at equilibrium is $0.8\text{ atm}$, then $K_p$ is:
    a) $1.8\text{ atm}$
    b) $0.3\text{ atm}$
    c) $3.0\text{ atm}$
    d) $0.18\text{ atm}$

14. **[JEE Main 2024 Apr — 08 Apr Shift 1]** For the hypothetical reactions $X \rightleftharpoons Y\ (K_1 = 1.0)$, $Y \rightleftharpoons Z\ (K_2 = 2.0)$, and $Z \rightleftharpoons W\ (K_3 = 4.0)$, the equilibrium constant for $X \rightleftharpoons W$ is:
    a) $6.0$
    b) $12.0$
    c) $7.0$
    d) $8.0$

15. **[JEE Main 2023 Apr — 10 Apr Shift 1]** How many of the following statements about equilibria in physical processes are correct?
    (A) Equilibrium is possible only in a closed system at a given temperature.
    (B) Both the opposing processes occur at the same rate.
    (C) When equilibrium is attained at a given temperature, the values of all its parameters become equal.
    (D) For dissolution of solids in liquids, the solubility is constant at a given temperature.
    a) $1$
    b) $2$
    c) $3$
    d) $4$

### Answer Key
1. c
2. c
3. c
4. b
5. c
6. a
7. c
8. b
9. b
10. c
11. d
12. c
13. a
14. d
15. c

### Step-by-Step Solutions
1. **c:** Dynamic equilibrium means $r_f = r_b$. Concentrations and masses stay *constant*, not equal; $K_p$ and $K_c$ are equal only if $\Delta n_g = 0$.
2. **c:** Warm liquid holds *less* dissolved gas (solubility drops). Since $x = p/K_H$, lower $x$ at fixed $p$ means $K_H$ **increases** with temperature.
3. **c:** $\text{I}_2(s) \rightleftharpoons \text{I}_2(g)$ is sublimation equilibrium between a solid phase and a gas phase. (a) and (b) are homogeneous gas–gas; (d) is liquid–gas.
4. **b:** Solids $\text{CaCO}_3(s)$ and $\text{CaO}(s)$ are omitted (activity $= 1$). Only $1\text{ mol CO}_2(g)$ is on the right and $0$ gas on the left, so $\Delta n_g = 1 - 0 = +1$ and $K_p = P_{\text{CO}_2}$.
5. **c:** $K_p = K_c(RT)^{\Delta n_g}$. Since $RT \neq 1$ at $500\text{ K}$, $K_p = K_c$ requires $\Delta n_g = 0$.
6. **a:** Reversing the equation inverts $K$ ($\to 1/K$); halving all coefficients takes the square root ($\to 1/\sqrt{K}$).
7. **c:** $Q_c = \dfrac{[C]^2}{[A][B]} = \dfrac{3^2}{1 \times 1} = 9 > K_c = 4$. Too much product, so reaction shifts **backward**.
8. **b:** At equilibrium, the system sits at the minimum of Gibbs free energy so $\Delta G = 0$ and $Q = K$, giving $\Delta G^\circ = -RT\ln K$.
9. **b:** Since $K_p = 10^{-5} < 1$, $\ln K_p < 0 \implies \Delta G^\circ = -RT\ln K_p > 0$. Reactants dominate at equilibrium, though tiny amounts of product still exist.
10. **c:** Equilibrium vapor pressure depends *only* on temperature (and identity of liquid), never on vessel volume or liquid quantity as long as both phases coexist.
11. **d:** $RT = 0.0821 \times 400 = 32.84$. For (i): $K_p/K_c = 85.87/2.586 \approx 33.2 \approx 32.84^{+1} \implies y - x = +1 \implies (x, y) = (1, 2)$. For (ii): $K_p/K_c = 0.862/28.62 \approx 0.0301 \approx 32.84^{-1} \implies y - x = -1 \implies (x, y) = (2, 1)$.
12. **c:** Start with $1\text{ mol NH}_3$; at equilibrium: $1-\alpha$, $\alpha/2$, $3\alpha/2$; total moles $= 1 + \alpha$.
    $$K_p = \frac{(\alpha/2)^{1/2}(3\alpha/2)^{3/2}}{1-\alpha} \cdot \frac{P_T}{1+\alpha} = \frac{3\sqrt{3}\alpha^2}{4(1-\alpha^2)} \cdot \sqrt{3} = \frac{9\alpha^2}{4(1-\alpha^2)} = 9$$
    Hence $\alpha^2 = 4(1 - \alpha^2) \implies 5\alpha^2 = 4 \implies \alpha^2 = 0.8 = \dfrac{1}{1.25} = (125 \times 10^{-2})^{-1}$. Taking square root gives $\alpha = (125 \times 10^{-2})^{-1/2}$, so $x = 125$.
13. **a:** Ignore solid $\text{C}(s)$. Initial $P_{\text{CO}_2} = 0.5\text{ atm}$. At eq: $P_{\text{CO}_2} = 0.5 - x$, $P_{\text{CO}} = 2x$. Total $P = (0.5 - x) + 2x = 0.5 + x = 0.8 \implies x = 0.3\text{ atm}$. Thus $P_{\text{CO}_2} = 0.2\text{ atm}$, $P_{\text{CO}} = 0.6\text{ atm}$, and $K_p = \dfrac{0.6^2}{0.2} = \dfrac{0.36}{0.2} = 1.8\text{ atm}$.
14. **d:** Adding $X \rightleftharpoons Y \rightleftharpoons Z \rightleftharpoons W$ multiplies the constants: $K = K_1 K_2 K_3 = 1.0 \times 2.0 \times 4.0 = 8.0$.
15. **c:** Statements (A), (B), and (D) are true. Statement (C) is false because macroscopic parameters become **constant**, not equal! So $3$ statements are correct.

---

## Topic 6.2: Le Chatelier's Principle & Factors Affecting Equilibrium (Concentration, Pressure, Temperature, Inert Gas, Catalyst)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine sitting peacefully on a seesaw that is perfectly level. Suddenly, a friend drops a heavy backpack on the **left** side (a disturbance!). What does your body naturally do to get back to balance? You lean—or shift weight—toward the **right** side to **undo** what your friend just did! Or suppose a room gets uncomfortably crowded (high pressure): everyone squeezes closer together or steps out to free up space. Suppose a kitchen turns freezing cold: you switch on a heater to produce heat.

That single human instinct is **Le Chatelier's Principle**:
> *If you disturb a system already at equilibrium (by changing concentration, pressure, or temperature), the system automatically shifts in whichever direction **partially cancels (undoes)** the change you made!*

Notice the word **partially**—the system fights back against the push, reducing the disturbance, without erasing it completely (unless pure solid/liquid/catalyst is involved, or an inert gas at constant volume!).

#### Step-by-Step Concept Mechanism
1. **Factor 1 — Change in Concentration (Adding or Removing Substance):**
   - **Add a reactant** (gas or aqueous): $Q$ drops below $K$ $\implies$ equilibrium shifts **forward** ($\to$) to use up some of the extra reactant and form more product.
   - **Remove a product** (e.g., condensing $\text{NH}_3(g)$ to liquid in the Haber process): $Q$ drops below $K$ $\implies$ shifts **forward** ($\to$) to replace what was taken!
   - **Add a product** (or remove a reactant): $Q > K$ $\implies$ shifts **backward** ($\leftarrow$).
   - **Pure solid $(s)$ or pure liquid $(l)$ added/removed:** **NO effect** on equilibrium (as long as some solid/liquid remains), because its concentration/activity is fixed at $1$!
   - **Does $K$ change?** **NO!** ($K$ depends *only* on temperature!)

2. **Factor 2 — Change in Pressure (or Container Volume) at Constant Temperature:**
   Think of pressure as **crowd density** of gas molecules!
   - **Increase pressure** (by **shrinking volume $V$**): The chamber gets crowded. To relieve the crowd, the equilibrium shifts toward the side with **FEWER moles of gas**!
     - Example (Haber process): $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$. Left side $= 4$ gas moles; right side $= 2$ gas moles. High pressure pushes **forward** ($\to$), boosting $\text{NH}_3$ yield!
     - **Important nuance (JEE 2025 trap!):** Shrinking volume instantly *increases* the molar concentration ($n/V$) of **both reactants and products**! Product rises *more* because of the forward shift, while $K_c$ and $K_p$ remain completely **unchanged**!
   - **Decrease pressure** (by **expanding volume $V$**): Shifts toward the side with **MORE moles of gas** (e.g., $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$ shifts forward when $P$ decreases!).
   - **If $\Delta n_g = 0$** (e.g., $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$): Both sides have the **same** number of gas moles, so pressure/volume change causes **NO shift** in equilibrium composition!
   - **Does $K$ change?** **NO!**

3. **Factor 3 — Change in Temperature (The ONLY Factor That Changes $K$!):**
   Treat **"Heat"** just like a chemical reactant or product!
   - **Endothermic reaction ($\Delta H > 0$, absorbs heat):** $\text{Reactants} + \textbf{Heat} \rightleftharpoons \text{Products}$.
     - **Raise $T$ (add heat):** Shifts **forward** ($\to$) to absorb the extra heat $\implies$ **$K$ increases!**
     - **Lower $T$:** Shifts **backward** ($\leftarrow$) $\implies$ **$K$ decreases!**
   - **Exothermic reaction ($\Delta H < 0$, releases heat):** $\text{Reactants} \rightleftharpoons \text{Products} + \textbf{Heat}$.
     - **Raise $T$ (add heat):** Shifts **backward** ($\leftarrow$) to absorb heat $\implies$ **$K$ decreases!** (That is why the Haber process, with $\Delta H = -92.4\text{ kJ mol}^{-1}$, *prefers* lower $T$ thermodynamically, using $\sim 700\text{ K}$ only as a practical compromise so the reaction isn't painfully slow!)
     - **Lower $T$:** Shifts **forward** ($\to$) $\implies$ **$K$ increases!**
   - **Mathematical proof — van 't Hoff Equation** (connects $K$ at two temperatures $T_1, T_2$):
     $$\log_{10}\!\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303\,R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{\Delta H^\circ}{2.303\,R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$$
     Check the sign! If $T_2 > T_1$ and $\Delta H^\circ > 0$ (endo), right side is positive $\implies \log(K_2/K_1) > 0 \implies K_2 > K_1$!

4. **Factor 4 — Adding an Inert Gas (like $\text{He}, \text{Ar}, \text{Ne}, \text{Xe}$) — Two Classic Cases!**
   This is one of JEE's all-time favorite questions. Ask ONE question first: **Is Volume constant, or is Pressure constant?**
   - **Case A: Constant Volume ($V$ fixed, rigid steel tank):**
     - Adding $\text{He}$ raises total pressure, **BUT** molar concentrations $n_i/V$ and partial pressures $P_i = n_i RT/V$ of every *reacting* gas stay **100% unchanged**!
     - So $Q$ does not budge $\implies$ **NO shift ever** (regardless of $\Delta n_g$)!
   - **Case B: Constant Pressure ($P$ fixed, movable piston):**
     - Adding $\text{He}$ forces the piston outward so **volume $V$ increases**!
     - Every reacting gas is now diluted (lower partial pressure, lower $n_i/V$), exactly like *lowering the pressure*!
     - Therefore, equilibrium shifts toward the side with **MORE moles of gas**:
       - $\Delta n_g > 0$ (e.g., $\text{PCl}_5 \rightleftharpoons \text{PCl}_3 + \text{Cl}_2$): shifts **forward** ($\to$)!
       - $\Delta n_g < 0$ (e.g., $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$): shifts **backward** ($\leftarrow$)!
       - $\Delta n_g = 0$: **NO shift!**

5. **Factor 5 — Adding a Catalyst:**
   - A catalyst provides a lower-energy pathway, lowering activation energy **$E_a$ equally for both forward AND backward reactions**!
   - Both $r_f$ and $r_b$ speed up by the exact same factor.
   - Result: Equilibrium is reached **faster**, while the **equilibrium position, equilibrium composition, and $K$ ($K_p, K_c$) all stay completely unchanged**!

6. **Real-World Industrial Applications (Classic NCERT / JEE Examples):**
   - **Haber Process (Ammonia):** $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$, $\Delta H = -92.4\text{ kJ mol}^{-1}$ ($\Delta n_g = -2$). Favored by **high pressure** ($\sim 200\text{ atm}$), **moderate-low temperature** ($\sim 700\text{ K}$), **continuous removal of $\text{NH}_3$**, and **iron catalyst** (with $\text{Mo}/\text{K}_2\text{O}$ promoter).
   - **Contact Process ($\text{SO}_3$):** $2\text{SO}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{SO}_3(g)$, $\Delta H = -197\text{ kJ mol}^{-1}$ ($\Delta n_g = -1$). Favored by **high pressure** (in practice $\sim 2\text{ bar}$ suffices because yield is already $>98\%$), **moderate temperature** ($\sim 720\text{ K}$), **$\text{V}_2\text{O}_5$ catalyst**.
   - **Chromate–Dichromate Color Switch (Aqueous pH Shift!):**
     $$\text{Cr}_2\text{O}_7^{2-}(aq,\text{ orange}) + \text{H}_2\text{O}(l) \rightleftharpoons 2\text{CrO}_4^{2-}(aq,\text{ yellow}) + 2\text{H}^+(aq)$$
     Adding **acid ($\text{H}^+$)** pushes **left** (orange dichromate dominates). Adding **base ($\text{OH}^-$)** consumes $\text{H}^+$ and pushes **right** (yellow chromate dominates)!
   - **Pressure effect on ice melting (bonus physical equilibrium!):** Ice is *less dense* than liquid water (ice floats!), so $V_{\text{water}} < V_{\text{ice}}$. Squeezing ice (raising pressure) shifts $\text{Ice} \rightleftharpoons \text{Water}$ **forward** toward the smaller volume—so ice melts at a slightly *lower* temperature under high pressure!

#### Formulas, Reactions, Symbols & Conditions
- **van 't Hoff Equation:** $\log_{10}\!\left(\dfrac{K_2}{K_1}\right) = \dfrac{\Delta H^\circ}{2.303\,R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right)$
  - $T_1, T_2$ in **Kelvin**; $\Delta H^\circ$ in $\text{J mol}^{-1}$ when $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$.
  - Assumes $\Delta H^\circ$ is constant over the range $T_1$ to $T_2$.
- **Effect of Pressure on Degree of Dissociation $\alpha$ (for $A(g) \rightleftharpoons B(g) + C(g)$):**
  $$K_p = \frac{\alpha^2 P}{1 - \alpha^2} \implies \text{As } P \uparrow,\; \alpha \downarrow \text{ (since } K_p \text{ is fixed at fixed } T\text{!)}$$
- **Color-switch ionic equilibrium:** $\text{Cr}_2\text{O}_7^{2-} + 2\text{OH}^- \rightleftharpoons 2\text{CrO}_4^{2-} + \text{H}_2\text{O}$ (basic $\to$ right, yellow; acidic $\to$ left, orange).

#### Common Mistakes & Traps
- **Thinking high pressure or adding reactant changes $K$:** NEVER! **Only temperature** changes $K_p$ and $K_c$!
- **Saying "adding inert gas always shifts toward more moles":** That is true **ONLY at constant pressure**! At constant volume, adding an inert gas does **nothing** to the equilibrium.
- **Thinking adding a solid shifts the equilibrium:** Pouring more $\text{Fe}_2\text{O}_3(s)$ or $\text{CaCO}_3(s)$ into a furnace does **not** shift the reaction at all!
- **Forgetting that compressing a gas raises *both* reactant and product concentrations initially:** When volume shrinks by half, every gas concentration jumps up $2\times$ instantly; the shift then adjusts the *ratio* back to $K_c$.
- **Mixing up exothermic vs. endothermic on heating:** Heating *always* favors the **endothermic** (heat-absorbing) direction! If the forward reaction is exothermic, heating shifts it **backward** (so $K$ drops).

#### JEE Main Speed Shortcuts
- **Two-Word Inert Gas Rule:** `"Const V = Zero"` | `"Const P = More Moles"`.
- **Two-Word Pressure Rule:** `"High P = Few Moles"` (think: squeeze into a small box = pack into fewer molecules!).
- **Two-Word Temperature Rule:** `"Heat = Endo"` (raising $T$ always pushes whichever direction absorbs heat!).
- **Only-Temperature Rule:** Whenever a JEE option says *"equilibrium constant increases when pressure/concentration/catalyst increases"*, cross it out immediately in 0.5 seconds!
- **New Equilibrium ICE Shortcut (when $\Delta n_g = 0$):** If $P_2 + Q_2 \rightleftharpoons 2PQ$ has $K = 1$ and you add equal moles of $P_2, Q_2$, set $(2+2x) = (3-x)$ directly by taking the square root of both sides—zero quadratic equation!

#### Diagrams

<svg viewBox="0 0 680 315" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrE2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.8 L6,3.5 L0,6.2 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Le Chatelier's Principle — 5-Disturbance Decision Map</text>

  <!-- Central Node -->
  <rect x="240" y="38" width="200" height="36" rx="8" fill="none" stroke="#B8860B" stroke-width="2"/>
  <text x="340" y="61" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">System at Equilibrium (Q = K)</text>

  <!-- 5 Branches -->
  <line x1="270" y1="74" x2="78" y2="112" stroke="#2563EB" stroke-width="1.4" marker-end="url(#arrE2)"/>
  <line x1="305" y1="74" x2="209" y2="112" stroke="#2563EB" stroke-width="1.4" marker-end="url(#arrE2)"/>
  <line x1="340" y1="74" x2="340" y2="112" stroke="#2563EB" stroke-width="1.4" marker-end="url(#arrE2)"/>
  <line x1="375" y1="74" x2="471" y2="112" stroke="#2563EB" stroke-width="1.4" marker-end="url(#arrE2)"/>
  <line x1="410" y1="74" x2="602" y2="112" stroke="#2563EB" stroke-width="1.4" marker-end="url(#arrE2)"/>

  <!-- Card 1: Concentration -->
  <rect x="18" y="116" width="120" height="142" rx="8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="78" y="135" text-anchor="middle" font-size="11.2" font-weight="700" fill="#0F9D58">Concentration</text>
  <text x="78" y="156" text-anchor="middle" font-size="10" fill="currentColor">+Reactant:</text>
  <text x="78" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#2563EB">Forward (-&gt;)</text>
  <text x="78" y="191" text-anchor="middle" font-size="10" fill="currentColor">+Product:</text>
  <text x="78" y="205" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">Backward (&lt;-)</text>
  <text x="78" y="226" text-anchor="middle" font-size="9.5" fill="#64748B">Pure (s) or (l):</text>
  <text x="78" y="240" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">No effect</text>

  <!-- Card 2: Pressure / V -->
  <rect x="149" y="116" width="120" height="142" rx="8" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <text x="209" y="135" text-anchor="middle" font-size="11.2" font-weight="700" fill="#2563EB">Pressure (V)</text>
  <text x="209" y="156" text-anchor="middle" font-size="10" fill="currentColor">P up (V down):</text>
  <text x="209" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#2563EB">Fewer gas moles</text>
  <text x="209" y="191" text-anchor="middle" font-size="10" fill="currentColor">P down (V up):</text>
  <text x="209" y="205" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">More gas moles</text>
  <text x="209" y="226" text-anchor="middle" font-size="9.5" fill="#64748B">If dn_g = 0:</text>
  <text x="209" y="240" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">No shift</text>

  <!-- Card 3: Temperature -->
  <rect x="280" y="116" width="120" height="142" rx="8" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="340" y="135" text-anchor="middle" font-size="11.2" font-weight="700" fill="#DC2626">Temperature</text>
  <text x="340" y="156" text-anchor="middle" font-size="10" fill="currentColor">Endo (dH &gt; 0), T up:</text>
  <text x="340" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">Fwd, K INCREASES</text>
  <text x="340" y="191" text-anchor="middle" font-size="10" fill="currentColor">Exo (dH &lt; 0), T up:</text>
  <text x="340" y="205" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">Bwd, K DECREASES</text>
  <text x="340" y="226" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">ONLY factor</text>
  <text x="340" y="240" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">that changes K!</text>

  <!-- Card 4: Inert Gas -->
  <rect x="411" y="116" width="120" height="142" rx="8" fill="none" stroke="#7C3AED" stroke-width="1.6"/>
  <text x="471" y="135" text-anchor="middle" font-size="11.2" font-weight="700" fill="#7C3AED">Inert Gas (He)</text>
  <text x="471" y="156" text-anchor="middle" font-size="10" fill="currentColor">At Constant V:</text>
  <text x="471" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">NO shift ever</text>
  <text x="471" y="191" text-anchor="middle" font-size="10" fill="currentColor">At Constant P:</text>
  <text x="471" y="205" text-anchor="middle" font-size="10" font-weight="700" fill="#7C3AED">More gas moles</text>
  <text x="471" y="226" text-anchor="middle" font-size="9.5" fill="#64748B">(if dn_g = 0:</text>
  <text x="471" y="240" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">no shift)</text>

  <!-- Card 5: Catalyst -->
  <rect x="542" y="116" width="120" height="142" rx="8" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="602" y="135" text-anchor="middle" font-size="11.2" font-weight="700" fill="#B8860B">Catalyst</text>
  <text x="602" y="156" text-anchor="middle" font-size="10" fill="currentColor">Speeds r_f &amp; r_b</text>
  <text x="602" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#B8860B">equally</text>
  <text x="602" y="194" text-anchor="middle" font-size="10" fill="currentColor">Reaches eq faster</text>
  <text x="602" y="218" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">NO shift in</text>
  <text x="602" y="232" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">position or K</text>

  <!-- Bottom note -->
  <rect x="18" y="272" width="644" height="30" rx="6" fill="none" stroke="#64748B" stroke-width="1.1"/>
  <text x="340" y="291" text-anchor="middle" font-size="10.8" fill="currentColor">Note: K_p and K_c stay STRICTLY CONSTANT under Concentration, Pressure, Inert Gas, and Catalyst changes!</text>
</svg>

### Solved Examples

#### Example 1 (Beginner — Predicting Shift Direction)
For $2\text{SO}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{SO}_3(g)$, $\Delta H = -197\text{ kJ mol}^{-1}$, predict the shift on: (a) removing $\text{SO}_3$, (b) decreasing volume, (c) raising temperature.
- **(a) Remove $\text{SO}_3$:** System replaces lost product $\implies$ shifts **forward** ($\to$).
- **(b) Decrease volume (increase pressure):** Left has $3$ gas moles, right has $2$. Shifts toward fewer moles $\implies$ **forward** ($\to$).
- **(c) Raise temperature:** Reaction is exothermic ($\Delta H < 0$, heat is on the right). Adding heat pushes away from heat $\implies$ **backward** ($\leftarrow$), and **$K_p$ decreases**.

#### Example 2 (Intermediate — Inert Gas Comparison)
For $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$, argon gas is pumped in (a) at constant volume, (b) at constant pressure. What happens to the moles of $\text{Cl}_2$?
- **(a) Constant volume:** Partial pressures of $\text{PCl}_5, \text{PCl}_3, \text{Cl}_2$ are unchanged $\implies$ **no shift**; moles of $\text{Cl}_2$ stay the **same**.
- **(b) Constant pressure:** Container expands; reaction shifts toward more gas moles ($\Delta n_g = 2 - 1 = +1 > 0$) $\implies$ shifts **forward**; moles of $\text{Cl}_2$ **increase**!

#### Example 3 (Intermediate — Quantitative Concentration Disturbance)
In a $1\text{ L}$ flask at $T$, $A(g) + B(g) \rightleftharpoons 2C(g)$ is at equilibrium with $[A] = 1\text{ M}, [B] = 1\text{ M}, [C] = 2\text{ M}$. Now $1\text{ mol}$ of $C$ is added. Find the new $[C]$.
- **Step 1:** $K_c = \dfrac{2^2}{1 \times 1} = 4$.
- **Step 2:** After adding $1\text{ mol } C$, concentrations are $(1, 1, 3)$. $Q_c = 9/1 = 9 > K_c$, so reaction shifts **backward**.
- **Step 3:** Let $x\text{ mol}$ of $A$ and $B$ form (so $2x\text{ mol}$ of $C$ react): $\dfrac{(3 - 2x)^2}{(1 + x)^2} = 4$.
- **Step 4:** Take square root (positive root): $\dfrac{3 - 2x}{1 + x} = 2 \implies 3 - 2x = 2 + 2x \implies 4x = 1 \implies x = 0.25\text{ M}$.
- **Answer:** New $[C] = 3 - 2(0.25) = 2.5\text{ M}$ (notice: higher than original $2\text{ M}$, lower than spiked $3\text{ M}$ — *partial* cancellation!).

#### Example 4 (JEE Level — van 't Hoff Equation)
An endothermic reaction has $K_p = 1.0$ at $300\text{ K}$ and $\Delta H^\circ = +38.3\text{ kJ mol}^{-1}$. Find $K_p$ at $400\text{ K}$. (Use $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$, $2.303 \times 8.314 = 19.15$.)
- **Step 1:** $\log_{10}\!\left(\dfrac{K_2}{1.0}\right) = \dfrac{38300}{19.15}\left(\dfrac{1}{300} - \dfrac{1}{400}\right) = 2000 \times \dfrac{100}{120000} = 2000 \times \dfrac{1}{1200} = 1.667$.
- **Step 2:** Exponentiating both sides: $K_2 = 10^{1.667} = 10^{5/3} \approx 46.4$.
- **Answer:** $K_p$ at $400\text{ K}$ is $\approx 46.4$ (confirming endothermic $K_p$ jumps upward on heating!).

#### Example 5 (JEE Level — Pressure Dependence of Degree of Dissociation $\alpha$)
For $A(g) \rightleftharpoons B(g) + C(g)$, at temperature $T$ and pressure $P = 1\text{ atm}$, $\alpha = 0.5$. If the pressure is increased to $4\text{ atm}$ at the same $T$, find the new $\alpha$.
- **Step 1:** $K_p = \dfrac{\alpha^2 P}{1 - \alpha^2} = \dfrac{(0.5)^2 (1)}{1 - 0.25} = \dfrac{0.25}{0.75} = \dfrac{1}{3}\text{ atm}$.
- **Step 2:** Since $T$ is constant, $K_p = \dfrac{1}{3}$ stays fixed at $P = 4\text{ atm}$:
  $$\frac{4\alpha_2^2}{1 - \alpha_2^2} = \frac{1}{3} \implies 12\alpha_2^2 = 1 - \alpha_2^2 \implies 13\alpha_2^2 = 1 \implies \alpha_2 = \frac{1}{\sqrt{13}} \approx 0.277$$
- **Answer:** $\alpha_2 \approx 0.28$ (higher pressure suppressed dissociation from $50\%$ down to $28\%$!).

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** In the exothermic Haber synthesis $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$, which condition **increases the equilibrium yield** of $\text{NH}_3$?
   a) Adding a catalyst
   b) Increasing temperature
   c) Decreasing pressure
   d) Removing $\text{NH}_3$ continuously as it forms

2. **[Conceptual]** Adding helium gas to an equilibrium mixture of $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ inside a **rigid sealed steel cylinder (constant volume)** at constant $T$ will:
   a) Shift the reaction forward
   b) Shift the reaction backward
   c) Cause no shift in the equilibrium
   d) Increase $K_p$

3. **[Conceptual]** Adding argon gas at **constant pressure and temperature** to $\text{N}_2\text{O}_4(g) \rightleftharpoons 2\text{NO}_2(g)$ will:
   a) Shift equilibrium backward toward $\text{N}_2\text{O}_4$
   b) Shift equilibrium forward toward $\text{NO}_2$
   c) Produce zero change in moles of $\text{NO}_2$
   d) Increase $K_c$

4. **[Conceptual]** For an **exothermic** reaction ($\Delta H < 0$), raising the temperature causes $K_p$ to:
   a) Increase
   b) Decrease
   c) Stay unchanged
   d) Become zero

5. **[Conceptual]** For $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$, doubling the container volume at constant temperature will:
   a) Shift equilibrium forward
   b) Shift equilibrium backward
   c) Leave the equilibrium moles unchanged
   d) Double $K_c$

6. **[Conceptual]** Which change alters the **numerical value** of $K_p$ for a gaseous equilibrium?
   a) Increasing total pressure
   b) Adding more reactant gas
   c) Changing the temperature
   d) Adding a solid catalyst

7. **[Conceptual]** An iron catalyst in the Haber process works by:
   a) Shifting equilibrium permanently toward $\text{NH}_3$
   b) Raising $K_c$ without affecting $K_p$
   c) Lowering activation energy of both forward and backward steps equally
   d) Lowering $\Delta H$ of the reaction

8. **[Conceptual]** In $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$, doubling the mass of solid $\text{CaCO}_3$ present at equilibrium (keeping $T$ and $V$ fixed) will:
   a) Double $P_{\text{CO}_2}$
   b) Halve $P_{\text{CO}_2}$
   c) Leave $P_{\text{CO}_2}$ unchanged
   d) Double $K_p$

9. **[Conceptual]** For the physical equilibrium $\text{Ice}(s) \rightleftharpoons \text{Water}(l)$ (where liquid water is denser than ice), increasing the external pressure favors:
   a) Freezing of water into ice
   b) Melting of ice into water
   c) No change because both are condensed phases
   d) Formation of steam

10. **[Conceptual]** In the equilibrium $\text{Cr}_2\text{O}_7^{2-}(\text{orange}) + \text{H}_2\text{O} \rightleftharpoons 2\text{CrO}_4^{2-}(\text{yellow}) + 2\text{H}^+$, adding a few drops of concentrated $\text{HCl}$ turns the solution:
    a) Bright yellow
    b) Deep orange
    c) Colorless
    d) Deep green

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Observe the equilibrium $A(g) \rightleftharpoons B(g)$ in a $1\text{ L}$ flask. At $T(\text{K})$, the equilibrium concentrations of $A$ and $B$ are $0.5\text{ M}$ and $0.375\text{ M}$ respectively. Then $0.1\text{ mol}$ of $A$ is added and the system re-attains equilibrium at $T(\text{K})$. The new equilibrium concentrations (in $\text{M}$) of $A$ and $B$ respectively are:
    a) $0.53,\ 0.40$
    b) $0.742,\ 0.557$
    c) $0.557,\ 0.418$
    d) $0.367,\ 0.275$

12. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Consider the gaseous equilibrium $P_2(g) + Q_2(g) \rightleftharpoons 2PQ(g)$ in a closed container of volume $V$ at $T(\text{K})$. Initially $2\text{ mol}$ each of $P_2$, $Q_2$, and $PQ$ are present at equilibrium. Now $1\text{ mol}$ each of $P_2$ and $Q_2$ are added at the same $T(\text{K})$. The moles of $P_2$, $Q_2$, and $PQ$ at the new equilibrium respectively are:
    a) $1.66,\ 1.66,\ 1.66$
    b) $2.56,\ 1.62,\ 2.24$
    c) $2.67,\ 2.67,\ 2.67$
    d) $1.21,\ 2.24,\ 1.56$

13. **[JEE Main 2025 Jan]** Consider $\text{CO}(g) + 3\text{H}_2(g) \rightleftharpoons \text{CH}_4(g) + \text{H}_2\text{O}(g)$. If the pressure applied over the system increases twofold at constant temperature, which statements are correct?
    (A) Concentration of reactants and products increases.
    (B) Equilibrium will shift in forward direction.
    (C) Equilibrium constant increases since concentration of products increases.
    (D) Equilibrium constant remains unchanged as concentration of reactants and products remains same.
    a) (A), (B) and (C) only
    b) (A) and (B) only
    c) (A), (B) and (D) only
    d) (B) and (C) only

14. **[JEE Main 2024 Apr — 05 Apr Shift 1]** In the blast furnace reaction $\text{Fe}_2\text{O}_3(s) + 3\text{CO}(g) \rightleftharpoons 2\text{Fe}(l) + 3\text{CO}_2(g)$, which one of the following will **not** disturb the equilibrium according to Le Chatelier's principle?
    a) Addition of $\text{CO}_2$
    b) Removal of $\text{CO}_2$
    c) Addition of $\text{Fe}_2\text{O}_3(s)$
    d) Removal of $\text{CO}$

15. **[JEE Main 2024 Apr — 08 Apr Shift 2]** The equilibrium $\text{Cr}_2\text{O}_7^{2-} \rightleftharpoons 2\text{CrO}_4^{2-}$ is shifted to the right in:
    a) An acidic medium
    b) A basic medium
    c) A neutral medium
    d) A weakly acidic medium

### Answer Key
1. d
2. c
3. b
4. b
5. c
6. c
7. c
8. c
9. b
10. b
11. c
12. c
13. b
14. c
15. b

### Step-by-Step Solutions
1. **d:** Removing $\text{NH}_3$ lowers $Q$, pulling equilibrium forward. A catalyst gives zero yield shift; higher $T$ shifts an exothermic reaction backward; lower $P$ shifts toward 4 gas moles (backward).
2. **c:** At constant volume, adding inert He does not change $n_i/V$ or partial pressure of any reacting gas, so zero shift occurs.
3. **b:** At constant pressure, adding Ar forces volume to expand, diluting reacting gases. Reaction shifts toward *more* gas moles ($\Delta n_g = 2 - 1 = +1 > 0$), i.e., forward toward $\text{NO}_2$.
4. **b:** For $\Delta H < 0$, raising $T$ pushes the reaction backward (heat-absorbing side), lowering the ratio of products to reactants, so $K_p$ decreases.
5. **c:** $\Delta n_g = 2 - (1 + 1) = 0$. Changing volume changes all concentrations equally, so $Q$ remains equal to $K_c$ and moles stay unchanged.
6. **c:** Only **temperature** changes the numerical value of $K_p$ or $K_c$. Pressure, concentration, and catalysts leave $K$ fixed.
7. **c:** A catalyst lowers $E_a$ equally for both forward and reverse directions, speeding attainment of equilibrium without shifting composition or $K$.
8. **c:** $\text{CaCO}_3(s)$ is a pure solid with activity $= 1$. Adding more solid does not alter $K_p = P_{\text{CO}_2}$.
9. **b:** Higher pressure favors the phase occupying *smaller* volume. Liquid water is denser than ice ($V_{\text{liq}} < V_{\text{ice}}$), so ice melts.
10. **b:** Concentrated $\text{HCl}$ supplies $\text{H}^+$ (a product on the right), shifting equilibrium backward (left) to produce more orange $\text{Cr}_2\text{O}_7^{2-}$.
11. **c:** Initial $K_c = \dfrac{0.375}{0.5} = 0.75$. After adding $0.1\text{ mol } A$ in $1\text{ L}$: $[A]=0.6, [B]=0.375$, $Q_c = 0.625 < 0.75 \implies$ shifts forward. Set $\dfrac{0.375 + x}{0.6 - x} = 0.75 \implies 0.375 + x = 0.45 - 0.75x \implies 1.75x = 0.075 \implies x \approx 0.0429$. New $[A] = 0.6 - 0.0429 = 0.557\text{ M}$; new $[B] = 0.375 + 0.0429 = 0.418\text{ M}$.
12. **c:** Since $\Delta n_g = 0$, $V$ cancels: $K_c = \dfrac{2^2}{2 \times 2} = 1$. After adding $1\text{ mol}$ each of $P_2, Q_2$: moles are $(3, 3, 2)$, $Q = 4/9 < 1 \implies$ shifts forward. Let $x$ mol of $P_2$ react: $\dfrac{(2 + 2x)^2}{(3 - x)^2} = 1 \implies 2 + 2x = 3 - x \implies 3x = 1 \implies x = \dfrac{1}{3}$. Final moles: $P_2 = 3 - \frac{1}{3} = 2.67$, $Q_2 = 2.67$, $PQ = 2 + \frac{2}{3} = 2.67$.
13. **b:** Doubling pressure halves volume initially, increasing molar concentrations of *all* gases (A true). Since $\Delta n_g = 2 - 4 = -2 < 0$, equilibrium shifts forward toward fewer gas moles (B true). $K$ stays constant *because $T$ is constant*, NOT because concentrations stay unchanged — so (C) and (D) are false!
14. **c:** $\text{Fe}_2\text{O}_3(s)$ is a pure solid with unit activity, so adding more of it does not disturb the equilibrium.
15. **b:** $\text{Cr}_2\text{O}_7^{2-} + 2\text{OH}^- \rightleftharpoons 2\text{CrO}_4^{2-} + \text{H}_2\text{O}$. In a **basic medium**, $\text{OH}^-$ removes $\text{H}^+$ and shifts the equilibrium to the right (orange $\to$ yellow).

---

## Topic 6.3: Acids, Bases (Arrhenius, Brønsted–Lowry, Lewis), Weak/Strong Electrolytes, $K_w$, pH Scale & Multistage Ionization

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Taste a tiny drop of lemon juice: sharply sour! Rub soapy water between your fingers: slippery and bitter! Those are everyday **acids** (lemon juice, vinegar, stomach acid) and **bases** (soap, baking soda, antacid tablets). When you dissolve table salt ($\text{NaCl}$) or lemon juice in water, something invisible happens: molecules split into **electrically charged swimmers called ions** ($+$ cations and $-$ anions). That ion-rich water conducts electricity—we call those dissolved substances **electrolytes**.

Think of **strong** vs. **weak** electrolytes like two kinds of teams entering a swimming pool:
- A **strong electrolyte** (like $\text{HCl}, \text{NaOH}, \text{NaCl}$) is an *all-in* team: $100\%$ of molecules jump in and split completely into ions ($\alpha \approx 1$).
- A **weak electrolyte** (like vinegar/acetic acid $\text{CH}_3\text{COOH}$, or $\text{NH}_4\text{OH}$) is a *shy* team: only about $1$ out of every $100$ molecules splits into ions ($\alpha \ll 1$), while $99$ stay intact—setting up a dynamic **ionic equilibrium**!

And what about the word **pH**? Because actual $[\text{H}^+]$ numbers in water are painfully tiny (like $0.0000001\text{ M} = 10^{-7}\text{ M}$), chemists invented a friendly **0-to-14 label** using base-10 logarithms ($\log_{10}$) to turn ugly negative exponents into neat everyday numbers!

#### Step-by-Step Concept Mechanism
1. **Your Zero-Knowledge $\log_{10}$ Toolkit (Master This in 2 Minutes!):**
   - **What does $\log_{10}(x)$ ask?** *"10 raised to what power gives $x$?"*
     - $\log_{10}(100) = \log_{10}(10^2) = 2$
     - $\log_{10}(10^{-5}) = -5 \implies -\log_{10}(10^{-5}) = +5$
   - **Three Golden Log Rules:**
     - **Product:** $\log(a \cdot b) = \log a + \log b$ (e.g., $\log 6 = \log 2 + \log 3 = 0.30 + 0.48 = 0.78$)
     - **Quotient:** $\log(a / b) = \log a - \log b$ (e.g., $\log(2/3) = 0.30 - 0.48 = -0.18$)
     - **Power:** $\log(a^n) = n \log a$ (e.g., $\log 8 = \log(2^3) = 3(0.30) = 0.90$; $\log 4 = 2(0.30) = 0.60$)
   - **Memorize just four values** (derive everything else from them!):
     - $\log 1 = 0$, $\;\log 2 \approx 0.301$ (use $0.30$), $\;\log 3 \approx 0.477$ (use $0.48$), $\;\log 10 = 1$
     - Derived: $\log 5 = \log(10/2) = 1 - 0.30 = 0.70$; $\;\log 7 \approx 0.85$; $\;\log 9 = 2(0.48) = 0.95$.
   - **Instant pH Formula:**
     $$-\log_{10}(a \times 10^{-n}) = n - \log_{10} a$$
     Example: $[\text{H}^+] = 2 \times 10^{-4}\text{ M} \implies \text{pH} = 4 - \log 2 = 4 - 0.30 = 3.70$!

2. **Three Acid–Base Theories (From Narrowest to Broadest!):**
   - **Arrhenius Concept (1884 — water only):**
     - **Acid:** Releases $\text{H}^+$ (really hydrated as $\text{H}_3\text{O}^+$) in water. Examples: $\text{HCl}, \text{HNO}_3, \text{CH}_3\text{COOH}$.
     - **Base:** Releases $\text{OH}^-$ in water. Examples: $\text{NaOH}, \text{KOH}, \text{Ba(OH)}_2$.
     - *Limitation:* Fails to explain $\text{NH}_3$ (has no $\text{OH}^-$ in its formula, yet turns red litmus blue!) or reactions without water.
   - **Brønsted–Lowry Concept (1923 — proton $\text{H}^+$ transfer!):**
     - **Acid:** **Proton ($\text{H}^+$) donor**.
     - **Base:** **Proton ($\text{H}^+$) acceptor**.
     - **Conjugate Acid–Base Pairs** (differ by **exactly ONE $\text{H}^+$**!):
       - Remove one $\text{H}^+$ from an acid $\to$ its **conjugate base** (e.g., $\text{H}_2\text{PO}_4^- \to \text{HPO}_4^{2-} + \text{H}^+$).
       - Add one $\text{H}^+$ to a base $\to$ its **conjugate acid** (e.g., $\text{NH}_3 + \text{H}^+ \to \text{NH}_4^+$).
     - **Amphoteric (Amphiprotic) species** can act as *either* acid or base: $\text{H}_2\text{O}, \text{HCO}_3^-, \text{HSO}_4^-, \text{H}_2\text{PO}_4^-$.
     - **Golden Seesaw Rule:** Strong acid $\leftrightarrow$ **weak** conjugate base! Weak acid $\leftrightarrow$ **strong** conjugate base!
   - **Lewis Concept (1923 — electron-pair transfer, broadest of all!):**
     - **Lewis Acid:** **Electron-pair acceptor** (electron-deficient species, empty orbitals, or positive ions). Examples: $\text{BF}_3, \text{AlCl}_3, \text{BCl}_3, \text{H}^+, \text{Ag}^+, \text{Fe}^{3+}, \text{SO}_3, \text{CO}_2$.
     - **Lewis Base:** **Electron-pair donor** (lone pair or negative charge). Examples: $\text{NH}_3, \text{H}_2\text{O}, \text{OH}^-, \text{Cl}^-, \text{CN}^-, \text{F}^-$.
     - **Key hierarchy:** Every Brønsted base is a Lewis base (needs a lone pair to grab $\text{H}^+$), and $\text{H}^+$ is a Lewis acid—**but** $\text{BF}_3$ and $\text{AlCl}_3$ are Lewis acids *without* being Brønsted acids (they have no proton to donate!).

3. **Autoionization (Self-Ionization) of Pure Water & $K_w$:**
   Even ultra-pure water lightly splits into ions:
   $$\text{H}_2\text{O}(l) + \text{H}_2\text{O}(l) \rightleftharpoons \text{H}_3\text{O}^+(aq) + \text{OH}^-(aq)$$
   The **ionic product of water** is:
   $$K_w = [\text{H}^+][\text{OH}^-]$$
   - At **$25^\circ\text{C}$ ($298\text{ K}$):** $K_w = 1.0 \times 10^{-14}\text{ M}^2$, so in pure water $[\text{H}^+] = [\text{OH}^-] = 10^{-7}\text{ M}$ ($\text{pH} = 7, \text{pOH} = 7$).
   - **What happens when you heat water? (Classic JEE trap!):** Breaking $\text{O–H}$ bonds is **endothermic ($\Delta H > 0$)**! By Le Chatelier's principle, heating shifts water ionization forward $\implies$ **$K_w$ increases**!
     - Example: At $80^\circ\text{C}$–$90^\circ\text{C}$, $K_w$ rises (around $10^{-12}$ near $90^\circ\text{C}$), so pure water has $[\text{H}^+] = [\text{OH}^-] = 10^{-6}\text{ M} \implies \text{pH} = 6$!
     - **Critical:** Heated pure water has **pH $< 7$**, yet it is **still strictly NEUTRAL** because $[\text{H}^+] = [\text{OH}^-]$! (Neutral means $[\text{H}^+] = [\text{OH}^-]$, *not* "pH equals 7 at every temperature"!)

4. **The pH and pOH Scale (at $298\text{ K}$):**
   $$\text{pH} = -\log_{10}[\text{H}^+], \qquad \text{pOH} = -\log_{10}[\text{OH}^-], \qquad \text{pH} + \text{pOH} = pK_w = 14$$
   - **Acidic:** $[\text{H}^+] > [\text{OH}^-]$ ($\text{pH} < 7$ at $298\text{ K}$).
   - **Neutral:** $[\text{H}^+] = [\text{OH}^-]$ ($\text{pH} = 7$ at $298\text{ K}$).
   - **Basic:** $[\text{OH}^-] > [\text{H}^+]$ ($\text{pH} > 7$ at $298\text{ K}$).
   - **Strong Acid / Base Dilution:**
     - Using $M_1 V_1 = M_2 V_2$: diluting a strong acid $10\times$ raises pH by $+1$; diluting $2\times$ (equal volume of water) raises pH by $+\log 2 \approx +0.30$!
     - **Strong acid + Strong base mixture:** Compute millimoles of $\text{H}^+$ and millimoles of $\text{OH}^-$ (remember $\text{H}_2\text{SO}_4$ gives $2\text{H}^+$, $\text{Ba(OH)}_2$ gives $2\text{OH}^-$!). Subtract smaller from larger and divide by **total volume $V_1 + V_2$**!
   - **Ultra-Dilute Strong Acid Trap ($10^{-8}\text{ M HCl}$):** You can *never* get pH $= 8$ (basic!) by dissolving acid in water! When $[\text{H}^+]_{\text{acid}} \le 10^{-6}\text{ M}$, water's own $\text{H}^+$ cannot be ignored: solve $[\text{H}^+]_{\text{total}} = C_{\text{acid}} + [\text{OH}^-] = C_{\text{acid}} + \dfrac{K_w}{[\text{H}^+]_{\text{total}}}$, giving $[\text{H}^+] \approx 1.05 \times 10^{-7}\text{ M} \implies \text{pH} \approx \mathbf{6.98}$!

5. **Weak Acids, Weak Bases & Ostwald's Dilution Law:**
   For a weak monoprotic acid $\text{HA}(aq) \rightleftharpoons \text{H}^+(aq) + \text{A}^-(aq)$ with initial molarity $C$ and degree of dissociation $\alpha$:
   - **ICE Box:** Equilibrium values are $[\text{HA}] = C(1 - \alpha)$, $[\text{H}^+] = C\alpha$, $[\text{A}^-] = C\alpha$.
   - **Acid ionization constant $K_a$:**
     $$K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]} = \frac{C\alpha^2}{1 - \alpha}$$
   - **When $\alpha \ll 1$** (safe whenever $\alpha \le 0.05$, i.e., $C / K_a \ge 400$): $1 - \alpha \approx 1$, giving **Ostwald's Dilution Law**:
     $$K_a \approx C\alpha^2 \implies \alpha \approx \sqrt{\frac{K_a}{C}}, \qquad [\text{H}^+] = C\alpha \approx \sqrt{K_a \cdot C}$$
     $$\text{pH} = \frac{1}{2}(pK_a - \log_{10} C)$$
   - Look at what Ostwald's law says in plain English: **diluting a weak acid (lowering $C$) INCREASES its degree of ionization $\alpha$** ($\alpha \propto 1/\sqrt{C}$)! Yet $[\text{H}^+] = \sqrt{K_a C}$ still *drops* (so pH still rises).
   - **Weak base $\text{BOH} \rightleftharpoons \text{B}^+ + \text{OH}^-$:** Exactly parallel!
     $$K_b = \frac{C\alpha^2}{1 - \alpha} \approx C\alpha^2, \qquad [\text{OH}^-] \approx \sqrt{K_b \cdot C}, \qquad \text{pOH} = \frac{1}{2}(pK_b - \log_{10} C)$$
   - **Conjugate pair bridge:** For ANY weak acid HA and its conjugate base $\text{A}^-$ (e.g., $\text{CH}_3\text{COOH}$ and $\text{CH}_3\text{COO}^-$), adding their two reactions gives water autoionization:
     $$K_a \times K_b = K_w \qquad \Longleftrightarrow \qquad pK_a + pK_b = pK_w = 14 \text{ (at } 298\text{ K)}$$
   - **Strength scale:** **Larger $K_a$ $\Longleftrightarrow$ Smaller $pK_a$ $\Longleftrightarrow$ Stronger acid!**

6. **Multistage (Polyprotic) Ionization — e.g., $\text{H}_2\text{S}, \text{H}_2\text{SO}_3, \text{H}_2\text{CO}_3, \text{H}_3\text{PO}_4$:**
   Polyprotic acids lose protons **one step at a time**:
   - Step 1: $\text{H}_2\text{X} \rightleftharpoons \text{H}^+ + \text{HX}^-$ ($K_{a1}$)
   - Step 2: $\text{HX}^- \rightleftharpoons \text{H}^+ + \text{X}^{2-}$ ($K_{a2}$)
   - **Why is $K_{a1} \gg K_{a2} \gg K_{a3}$ always?** Pulling the second $\text{H}^+$ off a *negatively charged* ion ($\text{HX}^-$) is much harder because opposite charges attract strongly!
   - **Overall constant:** Adding Step 1 + Step 2 gives $\text{H}_2\text{X} \rightleftharpoons 2\text{H}^+ + \text{X}^{2-}$ with **$K_{\text{overall}} = K_{a1} \times K_{a2}$**.
   - **Two Golden JEE Shortcuts for a diprotic weak acid $\text{H}_2\text{X}$ (when $K_{a1} \gg K_{a2}$):**
     1. **$[\text{H}^+]$ (and pH)** comes practically $100\%$ from **Step 1 alone**: $[\text{H}^+] \approx [\text{HX}^-] \approx \sqrt{K_{a1} C}$ (use exact quadratic if $K_{a1}$ is large, like $\text{H}_2\text{SO}_3$!).
     2. **Dianion concentration $[\text{X}^{2-}]$ equals $K_{a2}$ directly!** Proof: $K_{a2} = \dfrac{[\text{H}^+][\text{X}^{2-}]}{[\text{HX}^-]}$; since $[\text{H}^+] \approx [\text{HX}^-]$, they cancel out, leaving **$[\text{X}^{2-}] \approx K_{a2}$** (independent of initial molarity $C$!).

#### Formulas, Reactions, Symbols & Conditions
- **Log identities:** $pX = -\log_{10} X$; $-\log(a \times 10^{-n}) = n - \log a$; $\log(ab) = \log a + \log b$; $\log(a/b) = \log a - \log b$.
- **Water ionic product:** $K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}\text{ M}^2$ at $298\text{ K}$; $\text{pH} + \text{pOH} = pK_w$ ($= 14$ at $298\text{ K}$).
- **Ostwald's Dilution Law (weak acid):** $K_a = \dfrac{C\alpha^2}{1 - \alpha}$; for $\alpha \ll 1$: $\alpha \approx \sqrt{K_a/C}$, $[\text{H}^+] \approx \sqrt{K_a C}$, $\text{pH} = \frac{1}{2}(pK_a - \log C)$.
- **Exact degree-of-dissociation relation:** $\text{pH} - pK_a = \log_{10}\!\left(\dfrac{\alpha}{1 - \alpha}\right)$ (always true, even when $\alpha$ is NOT small!).
- **Conjugate pair:** $K_a \cdot K_b = K_w$ and $pK_a + pK_b = pK_w$.
- **Polyprotic diprotic acid ($\text{H}_2\text{X}$, $K_{a1} \gg K_{a2}$):** $K_{\text{net}} = K_{a1} K_{a2}$; $[\text{H}^+] \approx [\text{HX}^-] \approx \sqrt{K_{a1} C}$; $[\text{X}^{2-}] \approx K_{a2}$.
- **Strong acid/base mixing:** Excess $[\text{H}^+]$ or $[\text{OH}^-] = \dfrac{|n_{\text{H}^+} - n_{\text{OH}^-}|}{V_{\text{total}}}$.

#### Common Mistakes & Traps
- **Saying $10^{-8}\text{ M HCl}$ has $\text{pH} = 8$:** An acid in water can NEVER produce an alkaline pH ($>7$)! Including water's $\text{H}^+$ gives $\text{pH} \approx 6.98$.
- **Thinking hot pure water ($\text{pH} = 6.5$ at $60^\circ\text{C}$) is acidic:** Wrong! $[\text{H}^+] = [\text{OH}^-]$, so it is completely **neutral**!
- **Forgetting factor of 2 for diprotic/diacidic strong species:** $0.005\text{ M Ba(OH)}_2$ yields $2 \times 0.005 = 0.01\text{ M OH}^-$ ($\text{pOH} = 2, \text{pH} = 12$)!
- **Confusing conjugate pairs that differ by $2\text{H}^+$:** $\text{H}_2\text{SO}_4$ and $\text{SO}_4^{2-}$ are NOT a conjugate pair! Conjugate pairs differ by **exactly ONE proton** ($\text{H}_2\text{SO}_4 / \text{HSO}_4^-$ and $\text{HSO}_4^- / \text{SO}_4^{2-}$).
- **Forgetting to check $\alpha$ validity when $K_a$ is fairly large:** For $0.588\text{ M H}_2\text{SO}_3$ ($K_{a1} = 1.7 \times 10^{-2}$), $\sqrt{K_{a1}/C} = 0.17$ (NOT $\ll 1$!), so solving the quadratic $x^2 + K_{a1}x - K_{a1}C = 0$ is mandatory!
- **Applying $\text{pH} = -\log[\text{H}^+]$ to weak acids directly:** $0.01\text{ M CH}_3\text{COOH}$ does NOT have $\text{pH} = 2$; only a *strong* acid ionizes $100\%$!

#### JEE Main Speed Shortcuts
- **Dianion Instant Answer:** Whenever a diprotic weak acid problem asks for $[\text{X}^{2-}]$ (with $K_{a1} \gg K_{a2}$ and no extra strong acid added), write $[\text{X}^{2-}] = K_{a2}$ immediately—saves 2 minutes!
- **Half-Unit Rule for Strong Acid Dilution:** Doubling volume adds $+0.30$ to pH; $10\times$ volume adds $+1.00$; $100\times$ volume adds $+2.00$ (stopping just below $7.0$!).
- **Strong Acid $K_a$ Order Trick:** Bigger negative exponent in $K_a$ = *weaker* acid ($10^{-4}$ is stronger than $10^{-5}$). For $pK_a$, **smaller number = stronger acid** ($pK_a = 3.8$ is stronger than $pK_a = 4.8$).
- **Weak Acid $\text{pH}$ Formula Shortcut:** $\text{pH} = \frac{1}{2}(pK_a - \log C)$. For $10\text{ mM}$ ($10^{-2}\text{ M}$) with $pK_a = 4$: $\frac{1}{2}(4 - (-2)) = \frac{6}{2} = 3$ in 2 seconds!
- **Lewis Acid Radar:** Any electron-deficient Group 13 halide ($\text{BF}_3, \text{AlCl}_3, \text{BCl}_3$) or bare metal cation ($\text{Ag}^+, \text{Cu}^{2+}, \text{Fe}^{3+}$) is instantly a **Lewis acid**.

#### Diagrams

<svg viewBox="0 0 680 285" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">The pH / pOH Scale (at 298 K) &amp; Evolution of Acid–Base Theories</text>

  <!-- pH Scale Bar -->
  <rect x="40" y="54" width="214" height="32" rx="4" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="1.4"/>
  <rect x="254" y="54" width="76" height="32" rx="0" fill="#B8860B" fill-opacity="0.20" stroke="#B8860B" stroke-width="1.4"/>
  <rect x="330" y="54" width="20" height="32" rx="0" fill="#0F9D58" fill-opacity="0.35" stroke="#0F9D58" stroke-width="1.8"/>
  <rect x="350" y="54" width="76" height="32" rx="0" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.4"/>
  <rect x="426" y="54" width="214" height="32" rx="4" fill="#7C3AED" fill-opacity="0.22" stroke="#7C3AED" stroke-width="1.4"/>

  <text x="147" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Strong Acid</text>
  <text x="292" y="74" text-anchor="middle" font-size="10.2" font-weight="700" fill="#B8860B">Weak Acid</text>
  <text x="340" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F9D58">N</text>
  <text x="388" y="74" text-anchor="middle" font-size="10.2" font-weight="700" fill="#2563EB">Weak Base</text>
  <text x="533" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#7C3AED">Strong Base</text>

  <!-- pH labels above -->
  <text x="40" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">pH 0</text>
  <text x="168" y="47" text-anchor="middle" font-size="10" fill="currentColor">3</text>
  <text x="254" y="47" text-anchor="middle" font-size="10" fill="currentColor">5</text>
  <text x="340" y="47" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F9D58">7 (Water)</text>
  <text x="426" y="47" text-anchor="middle" font-size="10" fill="currentColor">9</text>
  <text x="512" y="47" text-anchor="middle" font-size="10" fill="currentColor">11</text>
  <text x="640" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">14</text>

  <!-- pOH labels below -->
  <text x="40" y="102" text-anchor="middle" font-size="9.8" fill="#64748B">pOH 14</text>
  <text x="168" y="102" text-anchor="middle" font-size="9.8" fill="#64748B">11</text>
  <text x="254" y="102" text-anchor="middle" font-size="9.8" fill="#64748B">9</text>
  <text x="340" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">7</text>
  <text x="426" y="102" text-anchor="middle" font-size="9.8" fill="#64748B">5</text>
  <text x="512" y="102" text-anchor="middle" font-size="9.8" fill="#64748B">3</text>
  <text x="640" y="102" text-anchor="middle" font-size="9.8" fill="#64748B">0</text>
  <text x="340" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">pH + pOH = 14   |   [H+] = 10^(-pH)   |   At 298 K: K_w = [H+][OH-] = 10^(-14) M^2</text>
  <text x="135" y="136" text-anchor="middle" font-size="9.8" fill="#DC2626">[H+] &gt; [OH-]  (e.g., HCl, lemon)</text>
  <text x="340" y="136" text-anchor="middle" font-size="9.8" fill="#0F9D58">[H+] = [OH-] (always neutral!)</text>
  <text x="545" y="136" text-anchor="middle" font-size="9.8" fill="#7C3AED">[OH-] &gt; [H+]  (e.g., NaOH, soap)</text>

  <!-- 3 Acid-Base Theories Nested Hierarchy -->
  <rect x="28" y="156" width="624" height="114" rx="10" fill="none" stroke="#7C3AED" stroke-width="1.8"/>
  <text x="50" y="176" font-size="11.5" font-weight="700" fill="#7C3AED">3. Lewis Theory (BROADEST): Acid = e- pair acceptor (BF3, AlCl3, Ag+, H+)  |  Base = e- pair donor (NH3, Cl-, OH-)</text>

  <rect x="52" y="186" width="576" height="74" rx="8" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <text x="72" y="206" font-size="11" font-weight="700" fill="#2563EB">2. Bronsted-Lowry: Acid = H+ donor  |  Base = H+ acceptor  (conjugate pair differs by 1 H+)</text>

  <rect x="76" y="216" width="528" height="34" rx="6" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="340" y="237" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0F9D58">1. Arrhenius (water only): Acid gives H+ (HCl)  |  Base gives OH- (NaOH)</text>
</svg>

### Solved Examples

#### Example 1 (Beginner — Using the $\log_{10}$ Toolkit)
Find the pH of: (a) $0.002\text{ M HCl}$, (b) $0.005\text{ M Ba(OH)}_2$ at $298\text{ K}$. ($\log 2 = 0.30$.)
- **(a) $\text{HCl}$:** Strong monoprotic acid $\implies [\text{H}^+] = 2 \times 10^{-3}\text{ M}$. Using $-\log(a \times 10^{-n}) = n - \log a$: $\text{pH} = 3 - \log 2 = 3 - 0.30 = \mathbf{2.70}$.
- **(b) $\text{Ba(OH)}_2$:** Strong base releasing **$2\text{ OH}^-$ per formula unit**! $[\text{OH}^-] = 2 \times 0.005 = 0.01 = 10^{-2}\text{ M} \implies \text{pOH} = 2 \implies \text{pH} = 14 - 2 = \mathbf{12.0}$.

#### Example 2 (Intermediate — Mixing Strong Acid & Strong Base)
$50\text{ mL}$ of $1\text{ M HCl}$ is mixed with $30\text{ mL}$ of $1\text{ M NaOH}$. Find the resulting pH. ($\log 2.5 = 0.40$.)
- **Step 1:** $\text{mmol H}^+ = 50 \times 1 = 50$; $\text{mmol OH}^- = 30 \times 1 = 30$.
- **Step 2:** Excess $\text{H}^+ = 50 - 30 = 20\text{ mmol}$ in total volume $50 + 30 = 80\text{ mL}$.
- **Step 3:** $[\text{H}^+] = \dfrac{20}{80} = 0.25\text{ M} = 2.5 \times 10^{-1}\text{ M}$.
- **Step 4:** $\text{pH} = 1 - \log 2.5 = 1 - 0.40 = \mathbf{0.60}$.

#### Example 3 (Intermediate — Weak Base pH & Degree of Ionization)
Find the $\alpha$ and pH of a $0.1\text{ M NH}_3$ solution ($K_b = 1.8 \times 10^{-5}$, $\log 1.34 = 0.13$).
- **Step 1:** $\alpha = \sqrt{\dfrac{K_b}{C}} = \sqrt{\dfrac{1.8 \times 10^{-5}}{0.1}} = \sqrt{1.8 \times 10^{-4}} = 1.34 \times 10^{-2}$ ($1.34\% \ll 5\%$, valid!).
- **Step 2:** $[\text{OH}^-] = C\alpha = 1.34 \times 10^{-3}\text{ M}$.
- **Step 3:** $\text{pOH} = 3 - \log 1.34 = 3 - 0.13 = 2.87 \implies \text{pH} = 14 - 2.87 = \mathbf{11.13}$.

#### Example 4 (JEE Level — Ultra-Dilute Strong Acid)
Calculate the approximate pH of a $1.0 \times 10^{-8}\text{ M HCl}$ aqueous solution at $298\text{ K}$.
- **Step 1:** Acid alone gives $10^{-8}\text{ M H}^+$, which is smaller than water's own $10^{-7}\text{ M H}^+$. Include water: let $[\text{OH}^-] = x$ (from water). Then $[\text{H}^+]_{\text{total}} = x + 10^{-8}$.
- **Step 2:** $K_w = x(x + 10^{-8}) = 10^{-14} \implies x^2 + 10^{-8}x - 10^{-14} = 0$.
- **Step 3:** Quadratic formula: $x = \dfrac{-10^{-8} + \sqrt{10^{-16} + 4 \times 10^{-14}}}{2} \approx \dfrac{-0.1 + \sqrt{4.01}}{2} \times 10^{-7} \approx 0.951 \times 10^{-7}\text{ M}$.
- **Step 4:** $[\text{H}^+]_{\text{total}} = 0.951 \times 10^{-7} + 0.1 \times 10^{-7} = 1.051 \times 10^{-7}\text{ M} \implies \text{pH} = 7 - \log(1.051) \approx \mathbf{6.98}$!

#### Example 5 (JEE Level — Diprotic Acid with Significant $K_{a1}$)
For $0.588\text{ M H}_2\text{SO}_3$ ($K_{a1} = 1.7 \times 10^{-2}$, $K_{a2} = 6.4 \times 10^{-8}$), find its pH and $[\text{SO}_3^{2-}]$.
- **Step 1:** Since $K_{a1} \gg K_{a2}$, only Step 1 sets pH. Check validity: $\sqrt{K_{a1}/C} = \sqrt{1.7\times 10^{-2}/0.588} = 0.17 > 0.05$, so use the exact quadratic!
- **Step 2:** $\dfrac{x^2}{0.588 - x} = 0.017 \implies x^2 + 0.017x - 0.010 = 0$. (Notice $0.017 \times 0.588 = 0.0100$!)
- **Step 3:** $x = \dfrac{-0.017 + \sqrt{0.000289 + 0.040}}{2} = \dfrac{-0.017 + 0.2007}{2} = 0.0919\text{ M}$.
- **Step 4:** $\text{pH} = -\log(0.0919) \approx \mathbf{1.04}$. And since $[\text{H}^+] \approx [\text{HSO}_3^-]$, $[\text{SO}_3^{2-}] \approx K_{a2} = \mathbf{6.4 \times 10^{-8}\text{ M}}$!

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which of the following is a **strong electrolyte** in aqueous solution?
   a) $\text{CH}_3\text{COOH}$ (acetic acid)
   b) $\text{NH}_4\text{OH}$
   c) $\text{HCN}$
   d) $\text{HCl}$

2. **[Conceptual]** Which pair represents a valid **Brønsted–Lowry conjugate acid–base pair**?
   a) $\text{H}_2\text{SO}_4$ and $\text{SO}_4^{2-}$
   b) $\text{H}_2\text{PO}_4^-$ and $\text{HPO}_4^{2-}$
   c) $\text{H}_3\text{O}^+$ and $\text{OH}^-$
   d) $\text{H}_2\text{CO}_3$ and $\text{CO}_3^{2-}$

3. **[Conceptual]** Which species acts as a **Lewis acid** even though it contains NO hydrogen atom to donate?
   a) $\text{NH}_3$
   b) $\text{BF}_3$
   c) $\text{Cl}^-$
   d) $\text{H}_2\text{O}$

4. **[Conceptual]** If $[\text{H}^+] = 3 \times 10^{-5}\text{ M}$ at $298\text{ K}$, what is the pH of the solution? ($\log 3 = 0.48$.)
   a) $5.48$
   b) $4.52$
   c) $3.48$
   d) $4.70$

5. **[Conceptual]** According to Ostwald's dilution law, when a weak acid solution ($\alpha \ll 1$) is diluted to **4 times** its original volume at constant $T$:
   a) $\alpha$ doubles and $[\text{H}^+]$ halves
   b) $\alpha$ halves and $[\text{H}^+]$ doubles
   c) Both $\alpha$ and $[\text{H}^+]$ double
   d) $\alpha$ increases $4\times$ and pH decreases

6. **[Conceptual]** The $pK_a$ of acetic acid is $4.76$ at $298\text{ K}$. What is the $pK_b$ of its conjugate base, the acetate ion ($\text{CH}_3\text{COO}^-$)?
   a) $4.76$
   b) $9.24$
   c) $18.76$
   d) $2.38$

7. **[Conceptual]** At $298\text{ K}$, the pH of a $10^{-8}\text{ M}$ aqueous $\text{HCl}$ solution is closest to:
   a) $8.00$
   b) $7.02$
   c) $6.98$
   d) $6.00$

8. **[Conceptual]** For a polyprotic acid like $\text{H}_3\text{PO}_4$, the correct order of its three stepwise ionization constants is:
   a) $K_{a1} < K_{a2} < K_{a3}$
   b) $K_{a1} = K_{a2} = K_{a3}$
   c) $K_{a1} \gg K_{a2} \gg K_{a3}$
   d) $K_{a2} > K_{a1} > K_{a3}$

9. **[Conceptual]** What is the pH of a $0.005\text{ M Ba(OH)}_2$ solution at $298\text{ K}$ (assuming complete dissociation)?
   a) $2.0$
   b) $2.3$
   c) $11.7$
   d) $12.0$

10. **[Conceptual]** Comparing weak acids $P\ (pK_a = 3.2)$, $Q\ (pK_a = 4.8)$, and $R\ (pK_a = 2.1)$, the **strongest** acid and the **strongest** conjugate base belong respectively to:
    a) $Q$ and $R$
    b) $R$ and $Q$
    c) $R$ and $R$
    d) $Q$ and $Q$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** The first and second ionization constants of $\text{H}_2X$ are $K_{a1} = 2.5 \times 10^{-8}$ and $K_{a2} = 1.0 \times 10^{-13}$ respectively. The concentration of $X^{2-}$ in a $0.1\text{ M H}_2X$ solution is $k \times 10^{-15}\text{ M}$. The nearest integer value of $k$ is:
    a) $1$
    b) $10$
    c) $100$
    d) $250$

12. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Consider the dissociation equilibrium $\text{HA} \rightleftharpoons \text{H}^+(aq) + \text{A}^-(aq)$. If the $pK_a$ of the acid is $4$, then the pH of a $10\text{ mM HA}$ solution (neglecting degree of dissociation compared to unity) is:
    a) $2$
    b) $3$
    c) $4$
    d) $5$

13. **[JEE Main 2025 Jan]** A weak acid $\text{HA}$ has degree of dissociation $x$. Which option gives the correct expression for $(\text{pH} - pK_a)$?
    a) $0$
    b) $\log(1 + 2x)$
    c) $\log\!\left(\dfrac{1 - x}{x}\right)$
    d) $\log\!\left(\dfrac{x}{1 - x}\right)$

14. **[JEE Main 2025 Jan]** The pH of pure water is $7$ at $25^\circ\text{C}$. If water is heated to $80^\circ\text{C}$, its pH will:
    a) Decrease
    b) Increase $[\text{H}^+]$ while decreasing $[\text{OH}^-]$
    c) Remain the same
    d) Increase

15. **[JEE Main 2025 Apr]** An aqueous solution of $\text{HCl}$ with $\text{pH} = 1.0$ is diluted by adding an equal volume of water (ignoring dissociation of water). The new pH of the $\text{HCl}$ solution will ($\log 2 = 0.30$):
    a) Reduce to $0.5$
    b) Increase to $1.3$
    c) Remain the same
    d) Increase to $2.0$

### Answer Key
1. d
2. b
3. b
4. b
5. a
6. b
7. c
8. c
9. d
10. b
11. c
12. b
13. d
14. a
15. b

### Step-by-Step Solutions
1. **d:** $\text{HCl}$ is a strong acid that ionizes $\sim 100\%$ in water. Acetic acid, $\text{NH}_4\text{OH}$, and $\text{HCN}$ are all weak electrolytes.
2. **b:** Conjugate acid–base pairs differ by **one $\text{H}^+$**. $\text{H}_2\text{PO}_4^- - \text{H}^+ = \text{HPO}_4^{2-}$. (a), (c), and (d) all differ by $2\text{H}^+$.
3. **b:** Boron in $\text{BF}_3$ has only $6$ valence electrons (an empty $2p$ orbital) and accepts a lone pair, making it a Lewis acid. $\text{NH}_3, \text{Cl}^-, \text{H}_2\text{O}$ are Lewis bases (electron-pair donors).
4. **b:** $\text{pH} = -\log(3 \times 10^{-5}) = 5 - \log 3 = 5 - 0.48 = 4.52$.
5. **a:** $C_2 = C_1/4$. Since $\alpha = \sqrt{K_a/C}$, $\alpha_2 = \sqrt{4}\,\alpha_1 = 2\alpha_1$ (doubles!). Since $[\text{H}^+] = \sqrt{K_a C}$, $[\text{H}^+]_2 = \frac{1}{2}[\text{H}^+]_1$ (halves!).
6. **b:** For a conjugate pair at $298\text{ K}$, $pK_a + pK_b = 14 \implies pK_b = 14 - 4.76 = 9.24$.
7. **c:** Water contributes $\sim 0.95 \times 10^{-7}\text{ M H}^+$ alongside $0.10 \times 10^{-7}\text{ M}$ from $\text{HCl}$, totaling $1.05 \times 10^{-7}\text{ M} \implies \text{pH} \approx 6.98$. (Never $8$!)
8. **c:** Removing each successive $\text{H}^+$ from an increasingly negative anion ($\text{H}_2\text{PO}_4^-$, then $\text{HPO}_4^{2-}$) becomes drastically harder, so $K_{a1} \gg K_{a2} \gg K_{a3}$.
9. **d:** $[\text{OH}^-] = 2 \times 0.005 = 0.01 = 10^{-2}\text{ M} \implies \text{pOH} = 2 \implies \text{pH} = 14 - 2 = 12.0$.
10. **b:** Smallest $pK_a$ means strongest acid ($R$, $pK_a = 2.1$). Largest $pK_a$ means weakest acid ($Q$, $pK_a = 4.8$), whose conjugate base is the **strongest**!
11. **c:** Since $K_{a1} \gg K_{a2}$, $[\text{H}^+] \approx [\text{HX}^-] \approx \sqrt{K_{a1}C} = \sqrt{2.5\times 10^{-9}} = 5\times 10^{-5}\text{ M}$. From $K_{a2} = \dfrac{[\text{H}^+][X^{2-}]}{[\text{HX}^-]}$, $[\text{H}^+]$ and $[\text{HX}^-]$ cancel out, giving $[X^{2-}] = K_{a2} = 1.0 \times 10^{-13}\text{ M} = 100 \times 10^{-15}\text{ M} \implies k = 100$.
12. **b:** $C = 10\text{ mM} = 10^{-2}\text{ M}$, $K_a = 10^{-4}$. $[\text{H}^+] = \sqrt{K_a C} = \sqrt{10^{-4} \times 10^{-2}} = 10^{-3}\text{ M} \implies \text{pH} = -\log(10^{-3}) = 3$.
13. **d:** $K_a = \dfrac{[\text{H}^+](Cx)}{C(1 - x)} = [\text{H}^+]\dfrac{x}{1 - x}$. Take $-\log_{10}$ of both sides: $pK_a = \text{pH} - \log\!\left(\dfrac{x}{1 - x}\right) \implies \text{pH} - pK_a = \log\!\left(\dfrac{x}{1 - x}\right)$.
14. **a:** Water self-ionization is endothermic. Heating from $25^\circ\text{C}$ to $80^\circ\text{C}$ increases $K_w$, so $[\text{H}^+] = [\text{OH}^-] = \sqrt{K_w}$ both **increase** equally, causing pH to **decrease** (while remaining neutral!).
15. **b:** Initially $[\text{H}^+] = 10^{-1}\text{ M}$. Adding an equal volume of water doubles volume, halving concentration: $[\text{H}^+]_{\text{new}} = \frac{10^{-1}}{2} = 5 \times 10^{-2}\text{ M}$. Thus $\text{pH} = 1 + \log 2 = 1 + 0.30 = 1.30$.

---

## Topic 6.4: Common Ion Effect, Buffer Solutions & Hydrolysis of Salts (All 4 Salt Types + pH Formulas)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine trying to squeeze into a crowded elevator that is already packed with people wearing red shirts. It is much harder to get in! Now imagine a weak acid like acetic acid ($\text{CH}_3\text{COOH}$) trying to split into $\text{H}^+$ and $\text{CH}_3\text{COO}^-$ inside a beaker that is *already flooded* with extra $\text{CH}_3\text{COO}^-$ (from dissolved $\text{CH}_3\text{COONa}$) or extra $\text{H}^+$ (from $\text{HCl}$). Because that shared "common ion" crowds the right side of the equilibrium, Le Chatelier's principle pushes the weak acid **backward** so it dissociates *even less*! That crowding-out effect is the **Common Ion Effect**.

Now build one floor higher: what happens when you keep *both* the weak acid ($\text{CH}_3\text{COOH}$) **and** a healthy crowd of its salt ($\text{CH}_3\text{COO}^-$) together in the same bottle? You just created a **Buffer Solution**—a chemical **shock absorber** for pH! Just like car shock absorbers smooth out bumpy roads so passengers barely feel a jolt, a buffer quietly swallows extra acid ($\text{H}^+$) or extra base ($\text{OH}^-$) so the pH barely budges! Your own blood is a natural buffer ($\text{H}_2\text{CO}_3 / \text{HCO}_3^-$) keeping blood pH rock-steady near $7.4$—even a drop of $0.4$ pH units can be life-threatening!

Finally, what happens when you stir an ordinary salt into pure water? Not all salts give pH $= 7$! **Baking soda** ($\text{NaHCO}_3$) and **sodium acetate** ($\text{CH}_3\text{COONa}$) make water **basic**, while **ammonium chloride** ($\text{NH}_4\text{Cl}$) makes water **acidic**—because one of their ions steals $\text{H}^+$ or $\text{OH}^-$ from water! That reaction of a salt's ion with water is **Salt Hydrolysis**.

#### Step-by-Step Concept Mechanism
1. **The Common Ion Effect (Direct Application of Le Chatelier!):**
   - Dissolve a **weak electrolyte** together with a **strong electrolyte sharing one ion**:
     - Example A: $\text{CH}_3\text{COOH} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}^+$ + strong acid $\text{HCl}$ ($\to \text{H}^+ + \text{Cl}^-$). Extra $\text{H}^+$ suppresses ionization of $\text{CH}_3\text{COOH}$!
     - Example B: $\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$ + strong salt $\text{NH}_4\text{Cl}$ ($\to \text{NH}_4^+ + \text{Cl}^-$). Extra $\text{NH}_4^+$ suppresses ionization of $\text{NH}_4\text{OH}$!
   - **Rule of thumb for numericals:** In a mixture of weak acid $\text{HA}$ (conc $C_a$) and strong acid $\text{HCl}$ (conc $C_s$), set $[\text{H}^+] \approx C_s$ (ignore tiny $C_a\alpha$ from the weak acid!), so:
     $$K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]} \approx \frac{C_s \cdot (C_a \alpha)}{C_a} = C_s \alpha \implies \alpha \approx \frac{K_a}{C_s}$$
     Notice how drastically $\alpha$ collapses compared to pure $\text{HA}$ ($\sqrt{K_a/C_a}$)!

2. **Buffer Solutions — Types, Mechanism & Henderson–Hasselbalch Equation:**
   - **Definition:** A solution that resists large changes in pH upon adding small amounts of strong acid, strong base, or upon **dilution**.
   - **Two Buffer Types (Crucial: MUST involve a *weak* acid or *weak* base!):**
     - **Acidic Buffer ($\text{pH} \approx pK_a \pm 1$):** Weak acid + its salt with a strong base. Example: $\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$, or $\text{H}_2\text{CO}_3 + \text{NaHCO}_3$ (human blood!).
     - **Basic Buffer ($\text{pOH} \approx pK_b \pm 1$):** Weak base + its salt with a strong acid. Example: $\text{NH}_4\text{OH} + \text{NH}_4\text{Cl}$.
     - *(Note: A salt of a weak acid and weak base like $\text{CH}_3\text{COONH}_4$ also acts as a simple single-salt buffer! Mixing a strong acid like $\text{HCl}$ with $\text{NaCl}$ is **NOT** a buffer!)*
   - **How a buffer absorbs shock (using $\text{CH}_3\text{COOH} / \text{CH}_3\text{COO}^-$):**
     - **Add a little $\text{H}^+$ (strong acid):** $\text{CH}_3\text{COO}^- + \text{H}^+ \to \text{CH}_3\text{COOH}$ (extra $\text{H}^+$ gets locked up into weak acid!).
     - **Add a little $\text{OH}^-$ (strong base):** $\text{CH}_3\text{COOH} + \text{OH}^- \to \text{CH}_3\text{COO}^- + \text{H}_2\text{O}$ (extra $\text{OH}^-$ turns into harmless water!).
   - **Preparing a buffer by *partial neutralization* (JEE's #1 trick!):**
     - Take **excess** weak acid (say $5\text{ mmol CH}_3\text{COOH}$) + **smaller** strong base (say $2\text{ mmol NaOH}$). The $\text{NaOH}$ converts $2\text{ mmol}$ acid into $2\text{ mmol}$ salt, leaving **$3\text{ mmol}$ weak acid + $2\text{ mmol}$ salt** — an automatic **acidic buffer**!
     - Take **excess** weak base (say $100\text{ mmol NH}_4\text{OH}$) + **smaller** strong acid (say $50\text{ mmol HCl}$) $\implies$ **$50\text{ mmol NH}_4\text{OH} + 50\text{ mmol NH}_4\text{Cl}$** — an automatic **half-neutralized basic buffer** with $\text{pOH} = pK_b$!
   - **Henderson–Hasselbalch Equation** (derived straight from $K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}$ by taking $-\log_{10}$!):
     - **Acidic Buffer:**
       $$\text{pH} = pK_a + \log_{10}\!\left(\frac{[\text{Salt}]}{[\text{Acid}]}\right) = pK_a + \log_{10}\!\left(\frac{\text{moles of Salt}}{\text{moles of Acid}}\right)$$
       *(Notice total volume $V$ cancels out in the ratio! That also explains why **diluting** a buffer does not change its pH!)*
     - **Basic Buffer:**
       $$\text{pOH} = pK_b + \log_{10}\!\left(\frac{[\text{Salt}]}{[\text{Base}]}\right), \qquad \text{pH} = pK_w - \text{pOH}$$
   - **Maximum Buffer Capacity:** Achieved when $[\text{Salt}] = [\text{Acid}]$ (at half-neutralization point!), where $\text{pH} = pK_a$ (or $\text{pOH} = pK_b$). Effective buffer working range: **$pK_a \pm 1$** (i.e., ratio $[\text{Salt}]/[\text{Acid}]$ between $0.1$ and $10$).

3. **Hydrolysis of Salts — All 4 Salt Types (Easy Rule: "Strong Parent Wins the pH!"):**
   When a salt dissolves, it splits into a cation (from the parent **base**) and an anion (from the parent **acid**). **Only the ion from a WEAK parent reacts with water (hydrolyzes)!**
   - **Type 1: Salt of Strong Acid + Strong Base (SA + SB)** — e.g., $\text{NaCl}, \text{KNO}_3, \text{Na}_2\text{SO}_4$.
     - Neither $\text{Na}^+$ nor $\text{Cl}^-$ hydrolyzes (their parent base/acid are both strong).
     - **Solution:** **Neutral**! $\;\text{pH} = \mathbf{7.0}$ (at $298\text{ K}$), independent of concentration $C$.
   - **Type 2: Salt of Strong Acid + Weak Base (SA + WB)** — e.g., $\text{NH}_4\text{Cl}, (\text{NH}_4)_2\text{SO}_4, \text{CuSO}_4$.
     - **Cationic hydrolysis:** $\text{NH}_4^+ + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4\text{OH} + \mathbf{H^+}$. Extra $\text{H}^+$ makes the solution **acidic ($\text{pH} < 7$)**!
     - Hydrolysis constant: $K_h = \dfrac{K_w}{K_b}$; degree of hydrolysis: $h = \sqrt{\dfrac{K_h}{C}} = \sqrt{\dfrac{K_w}{K_b \cdot C}}$ (assuming $h \ll 1$).
     - **pH Formula:**
       $$\text{pH} = \frac{1}{2}\!\left(pK_w - pK_b - \log_{10} C\right) = 7 - \frac{1}{2}(pK_b + \log_{10} C)$$
   - **Type 3: Salt of Weak Acid + Strong Base (WA + SB)** — e.g., $\text{CH}_3\text{COONa}, \text{NaCN}, \text{Na}_2\text{CO}_3$.
     - **Anionic hydrolysis:** $\text{CH}_3\text{COO}^- + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COOH} + \mathbf{OH^-}$. Extra $\text{OH}^-$ makes the solution **basic ($\text{pH} > 7$)**!
     - Hydrolysis constant: $K_h = \dfrac{K_w}{K_a}$; degree of hydrolysis: $h = \sqrt{\dfrac{K_w}{K_a \cdot C}}$ (assuming $h \ll 1$).
     - **pH Formula:**
       $$\text{pH} = \frac{1}{2}\!\left(pK_w + pK_a + \log_{10} C\right) = 7 + \frac{1}{2}(pK_a + \log_{10} C)$$
   - **Type 4: Salt of Weak Acid + Weak Base (WA + WB)** — e.g., $\text{CH}_3\text{COONH}_4, (\text{NH}_4)_2\text{CO}_3, \text{NH}_4\text{CN}$.
     - **Both** cation and anion hydrolyze!
     - Hydrolysis constant: $K_h = \dfrac{K_w}{K_a \cdot K_b}$; degree of hydrolysis: $h \approx \sqrt{\dfrac{K_w}{K_a \cdot K_b}}$ (**independent of concentration $C$!**).
     - **pH Formula (also independent of $C$!):**
       $$\text{pH} = \frac{1}{2}\!\left(pK_w + pK_a - pK_b\right) = 7 + \frac{1}{2}(pK_a - pK_b)$$
     - **Quick nature check:**
       - If $K_a = K_b$ ($pK_a = pK_b$, e.g., $\text{CH}_3\text{COONH}_4$): **Neutral ($\text{pH} = 7$)**!
       - If $K_a > K_b$ ($pK_a < pK_b$): **Acidic ($\text{pH} < 7$)**!
       - If $K_b > K_a$ ($pK_b < pK_a$, e.g., $(\text{NH}_4)_2\text{CO}_3$): **Basic ($\text{pH} > 7$)**!

4. **Quick Exam Link — Acid–Base Indicators in Titrations:**
   An indicator ($\text{HIn}$) is itself a weak organic acid/base whose neutral and ionized forms have *different colors* ($\text{HIn} \rightleftharpoons \text{H}^+ + \text{In}^-$). It changes color across $\text{pH} \approx pK_{\text{In}} \pm 1$:
   - **Methyl orange** (weak base/acid transition range $\text{pH } 3.2\text{–}4.4$; red in acid [quinonoid] $\leftrightarrow$ yellow in base [benzenoid]): used for **Strong Acid vs. Weak Base** (equivalence point is acidic, $\text{pH} < 7$) and SA vs. SB.
   - **Phenolphthalein** (weak organic acid $\text{HPh}$; range $\text{pH } 8.2\text{–}10.0$; colorless in acid $\leftrightarrow$ pink in base): used for **Weak Acid vs. Strong Base** (equivalence point is basic, $\text{pH} > 7$) and SA vs. SB.
   - **Weak Acid vs. Weak Base:** No sharp pH jump, so neither indicator works well!

#### Formulas, Reactions, Symbols & Conditions
- **Common-ion suppression (weak acid HA + strong acid $C_s$):** $\alpha \approx \dfrac{K_a}{C_s}$ (valid when $C_s \gg C_a \alpha$).
- **Henderson–Hasselbalch (Acidic Buffer):** $\text{pH} = pK_a + \log_{10}\!\left(\dfrac{[\text{Salt}]}{[\text{Acid}]}\right)$.
- **Henderson–Hasselbalch (Basic Buffer):** $\text{pOH} = pK_b + \log_{10}\!\left(\dfrac{[\text{Salt}]}{[\text{Base}]}\right)$; $\;\text{pH} = pK_w - \text{pOH}$.
- **Salt Hydrolysis (at $298\text{ K}$, $pK_w = 14$, assuming $h \ll 1$):**
  - **SA + SB:** $\text{pH} = 7$ (no hydrolysis).
  - **SA + WB:** $K_h = K_w/K_b$, $\;h = \sqrt{K_w/(K_b C)}$, $\;\text{pH} = 7 - \frac{1}{2}(pK_b + \log C)$.
  - **WA + SB:** $K_h = K_w/K_a$, $\;h = \sqrt{K_w/(K_a C)}$, $\;\text{pH} = 7 + \frac{1}{2}(pK_a + \log C)$.
  - **WA + WB:** $K_h = K_w/(K_a K_b)$, $\;h = \sqrt{K_w/(K_a K_b)}$, $\;\text{pH} = 7 + \frac{1}{2}(pK_a - pK_b)$.
- *(Note on polyprotic salt factor: for salts like $\text{CH}_3\text{COONa}$ or $\text{NH}_4\text{Cl}$ the stoichiometry is $1:1$. Remember for **buffer** with **strong acid added to weak base**, convert moles using stoichiometry before plugging into Henderson–Hasselbalch!)*

#### Common Mistakes & Traps
- **Calling $\text{HCl} + \text{NaCl}$ or equal-moles $\text{NH}_4\text{OH} + \text{HCl}$ a buffer:** NO! Strong acids cannot make buffers, and equal moles of $\text{NH}_4\text{OH} + \text{HCl}$ react completely into *pure* $\text{NH}_4\text{Cl}$ salt (hydrolysis problem, NOT a buffer!).
- **Writing $\text{pH} = pK_b + \log([\text{Salt}]/[\text{Base}])$ for a basic buffer:** Fatal error! That formula gives **$\text{pOH}$**! Always subtract from $14$ to get **$\text{pH}$**!
- **Flipping the ratio inside the log:** It is always **$\dfrac{[\text{Salt}]}{[\text{Acid}]}$** (conjugate base on top!), *not* acid on top. Quick sanity check: more *salt* (basic partner) $\implies$ higher $\text{pH}$!
- **Forgetting to double-check $\text{pH}$ sign for salt hydrolysis:** SA + WB has **acidic** pH ($7$ **minus** $\dots$); WA + SB has **basic** pH ($7$ **plus** $\dots$)!
- **Saying WA + WB salt pH depends on concentration $C$:** It does NOT (in the standard $\text{pH} = 7 + \frac{1}{2}(pK_a - pK_b)$ formula, $C$ cancels out completely!).
- **Forgetting to convert added strong acid/base into Salt and Acid/Base first:** When $0.05\text{ mol HCl}$ is added to a $\text{NH}_3/\text{NH}_4\text{Cl}$ buffer, $\text{NH}_3$ goes *down* by $0.05$ and $\text{NH}_4^+$ goes *up* by $0.05$!

#### JEE Main Speed Shortcuts
- **Half-Neutralization 1-Second Rule:** Half the weak acid neutralized by strong base $\implies$ $\text{pH} = pK_a$ directly! Half the weak base neutralized by strong acid $\implies$ $\text{pOH} = pK_b$ (so $\text{pH} = 14 - pK_b$)!
- **Factor-of-10 Ratio Trick:** $[\text{Salt}]/[\text{Acid}] = 10 \implies \text{pH} = pK_a + 1$; ratio $= 2 \implies pK_a + 0.30$; ratio $= 1/2 \implies pK_a - 0.30$; ratio $= 1/5 \implies pK_a - 0.70$.
- **Strong Parent Wins:** To classify any salt in 1 second, add $\text{H}^+$ to the anion and $\text{OH}^-$ to the cation! E.g., $\text{Na}_2\text{CO}_3 \to \text{NaOH}$ (strong!) $+ \text{H}_2\text{CO}_3$ (weak!) $\implies$ **Basic ($\text{pH} > 7$)**!
- **Indicator Match Trick:** `"Weak Acid + Strong Base -> Basic eq pt -> Phenolphthalein (Pink)"`; `"Strong Acid + Weak Base -> Acidic eq pt -> Methyl Orange"`.

#### Diagrams

<svg viewBox="0 0 680 315" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrE4" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.8 L6,3.5 L0,6.2 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrE4r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.8 L6,3.5 L0,6.2 Z" fill="#DC2626"/>
    </marker>
    <marker id="arrE4b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.8 L6,3.5 L0,6.2 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Buffer Shock-Absorber Mechanism &amp; 4 Salt Hydrolysis Types</text>

  <!-- Top: Buffer Mechanism -->
  <rect x="24" y="38" width="632" height="114" rx="10" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="340" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#B8860B">Acidic Buffer: CH3COOH (Weak Acid) + CH3COO- (Conjugate Base Reservoir)</text>

  <!-- Add H+ -->
  <rect x="44" y="72" width="118" height="44" rx="6" fill="none" stroke="#DC2626" stroke-width="1.6"/>
  <text x="103" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">+ Small H+ added</text>
  <text x="103" y="106" text-anchor="middle" font-size="9.8" fill="currentColor">(from strong acid)</text>
  <line x1="164" y1="94" x2="212" y2="94" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrE4r)"/>

  <!-- Center Buffer Reservoir -->
  <rect x="216" y="68" width="248" height="54" rx="8" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="340" y="87" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0F9D58">CH3COO- + H+  -&gt;  CH3COOH</text>
  <text x="340" y="103" text-anchor="middle" font-size="10.8" font-weight="700" fill="#2563EB">CH3COOH + OH-  -&gt;  CH3COO- + H2O</text>
  <text x="340" y="117" text-anchor="middle" font-size="9.5" fill="currentColor">pH stays nearly constant (~ pK_a)!</text>

  <!-- Add OH- -->
  <line x1="516" y1="94" x2="468" y2="94" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrE4b)"/>
  <rect x="518" y="72" width="118" height="44" rx="6" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <text x="577" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#2563EB">+ Small OH- added</text>
  <text x="577" y="106" text-anchor="middle" font-size="9.8" fill="currentColor">(from strong base)</text>
  <text x="340" y="141" text-anchor="middle" font-size="10.3" font-weight="700" fill="currentColor">Henderson-Hasselbalch:  pH = pK_a + log10([Salt] / [Acid])   (Optimal range: pK_a +/- 1)</text>

  <!-- Bottom: 4 Salt Hydrolysis Cards -->
  <text x="340" y="176" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Hydrolysis of Salts at 298 K — "Strong Parent Wins the pH!"</text>

  <rect x="24" y="188" width="149" height="114" rx="8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="98" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">1. SA + SB</text>
  <text x="98" y="224" text-anchor="middle" font-size="10" fill="currentColor">e.g., NaCl, KNO3</text>
  <text x="98" y="242" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0F9D58">No hydrolysis</text>
  <text x="98" y="262" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">pH = 7 (Neutral)</text>
  <text x="98" y="283" text-anchor="middle" font-size="9.2" fill="#64748B">Independent of C</text>

  <rect x="185" y="188" width="149" height="114" rx="8" fill="none" stroke="#DC2626" stroke-width="1.6"/>
  <text x="259" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">2. SA + WB</text>
  <text x="259" y="224" text-anchor="middle" font-size="10" fill="currentColor">e.g., NH4Cl, CuSO4</text>
  <text x="259" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">Cation hydrolyzes</text>
  <text x="259" y="262" text-anchor="middle" font-size="10.8" font-weight="700" fill="currentColor">pH &lt; 7 (Acidic)</text>
  <text x="259" y="282" text-anchor="middle" font-size="9.1" fill="#64748B">7 - 0.5(pK_b + log C)</text>
  <text x="259" y="294" text-anchor="middle" font-size="9" fill="#64748B">K_h = K_w / K_b</text>

  <rect x="346" y="188" width="149" height="114" rx="8" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <text x="420" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#2563EB">3. WA + SB</text>
  <text x="420" y="224" text-anchor="middle" font-size="10" fill="currentColor">e.g., CH3COONa, NaCN</text>
  <text x="420" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="#2563EB">Anion hydrolyzes</text>
  <text x="420" y="262" text-anchor="middle" font-size="10.8" font-weight="700" fill="currentColor">pH &gt; 7 (Basic)</text>
  <text x="420" y="282" text-anchor="middle" font-size="9.1" fill="#64748B">7 + 0.5(pK_a + log C)</text>
  <text x="420" y="294" text-anchor="middle" font-size="9" fill="#64748B">K_h = K_w / K_a</text>

  <rect x="507" y="188" width="149" height="114" rx="8" fill="none" stroke="#7C3AED" stroke-width="1.6"/>
  <text x="581" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#7C3AED">4. WA + WB</text>
  <text x="581" y="224" text-anchor="middle" font-size="10" fill="currentColor">e.g., CH3COONH4</text>
  <text x="581" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="#7C3AED">Both hydrolyze</text>
  <text x="581" y="262" text-anchor="middle" font-size="10.3" font-weight="700" fill="currentColor">Compare K_a vs K_b</text>
  <text x="581" y="282" text-anchor="middle" font-size="9.1" fill="#64748B">7 + 0.5(pK_a - pK_b)</text>
  <text x="581" y="294" text-anchor="middle" font-size="9" fill="#64748B">Independent of C!</text>
</svg>

### Solved Examples

#### Example 1 (Beginner — Buffer pH with Henderson–Hasselbalch)
Find the pH of a buffer containing $0.1\text{ M CH}_3\text{COOH}$ ($pK_a = 4.74$) and $1.0\text{ M CH}_3\text{COONa}$.
- **Step 1:** Identify buffer type: weak acid + its strong-base salt = **acidic buffer**.
- **Step 2:** $\text{pH} = pK_a + \log_{10}\!\left(\dfrac{[\text{Salt}]}{[\text{Acid}]}\right) = 4.74 + \log_{10}\!\left(\dfrac{1.0}{0.1}\right) = 4.74 + \log_{10}(10) = 4.74 + 1 = \mathbf{5.74}$.

#### Example 2 (Intermediate — Common Ion Suppression)
Calculate $\alpha$ of $0.05\text{ M CH}_3\text{COOH}$ ($K_a = 1.8 \times 10^{-5}$) when placed inside $0.1\text{ M HCl}$.
- **Step 1:** Strong acid $\text{HCl}$ floods the solution with $[\text{H}^+] \approx 0.1\text{ M}$.
- **Step 2:** $K_a = \dfrac{[\text{H}^+][\text{CH}_3\text{COO}^-]}{[\text{CH}_3\text{COOH}]} \approx \dfrac{(0.1)(0.05\alpha)}{0.05} = 0.1\alpha$.
- **Step 3:** $\alpha = \dfrac{1.8 \times 10^{-5}}{0.1} = \mathbf{1.8 \times 10^{-4}}$ (compare to pure $0.05\text{ M}$ acid, where $\alpha = \sqrt{3.6 \times 10^{-4}} = 1.9 \times 10^{-2}$ — suppressed by over **$100\times$**!).

#### Example 3 (Intermediate — Salt Hydrolysis: WA + SB)
Find the pH of a $0.1\text{ M CH}_3\text{COONa}$ solution at $298\text{ K}$, given $pK_a(\text{CH}_3\text{COOH}) = 4.76$.
- **Step 1:** Classify salt: $\text{CH}_3\text{COOH}$ (weak) + $\text{NaOH}$ (strong) = **WA + SB** (expect basic, $\text{pH} > 7$!).
- **Step 2:** $\text{pH} = 7 + \frac{1}{2}(pK_a + \log_{10} C) = 7 + \frac{1}{2}(4.76 + \log 0.1) = 7 + \frac{1}{2}(4.76 - 1) = 7 + 1.88 = \mathbf{8.88}$.

#### Example 4 (JEE Level — Salt Hydrolysis: SA + WB)
Calculate $h$ and pH of a $0.01\text{ M NH}_4\text{Cl}$ solution at $298\text{ K}$ ($K_b(\text{NH}_4\text{OH}) = 1.0 \times 10^{-5}$, $pK_b = 5$).
- **Step 1:** $\text{NH}_4\text{Cl}$ = **SA + WB** (expect acidic, $\text{pH} < 7$!).
- **Step 2:** $K_h = \dfrac{K_w}{K_b} = \dfrac{10^{-14}}{10^{-5}} = 10^{-9}$; $\;h = \sqrt{\dfrac{K_h}{C}} = \sqrt{\dfrac{10^{-9}}{10^{-2}}} = \sqrt{10^{-7}} = 3.16 \times 10^{-4}$ ($\ll 1$, valid!).
- **Step 3:** $\text{pH} = 7 - \frac{1}{2}(pK_b + \log C) = 7 - \frac{1}{2}(5 + (-2)) = 7 - 1.5 = \mathbf{5.50}$.

#### Example 5 (JEE Level — Basic Buffer Change on Adding Strong Acid)
A $1\text{ L}$ buffer holds $0.20\text{ mol NH}_3$ and $0.20\text{ mol NH}_4\text{Cl}$ ($pK_b = 4.75, \log 3 = 0.48$). Find the new pH after adding $0.10\text{ mol HCl}$.
- **Step 1:** Initial $\text{pOH} = 4.75 + \log(0.20/0.20) = 4.75 \implies \text{pH}_{\text{init}} = 14 - 4.75 = 9.25$.
- **Step 2:** Strong acid reacts completely with the weak base: $\text{NH}_3 + \text{H}^+ \to \text{NH}_4^+$.
  - Remaining $\text{NH}_3 = 0.20 - 0.10 = 0.10\text{ mol}$.
  - New $\text{NH}_4^+ = 0.20 + 0.10 = 0.30\text{ mol}$.
- **Step 3:** $\text{pOH}_{\text{new}} = 4.75 + \log(0.30/0.10) = 4.75 + \log 3 = 4.75 + 0.48 = 5.23$.
- **Answer:** $\text{pH}_{\text{new}} = 14 - 5.23 = \mathbf{8.77}$ (dropped by only $0.48$ units, whereas adding $0.10\text{ mol HCl}$ to pure water drops pH from $7$ to $1$!).

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** When $\text{NH}_4\text{Cl}$ is added to an aqueous solution of $\text{NH}_4\text{OH}$, the degree of ionization of $\text{NH}_4\text{OH}$ decreases and the pH of the solution:
   a) Increases
   b) Decreases
   c) Remains constant
   d) First decreases then increases

2. **[Conceptual]** Which pair forms an **acidic buffer** solution in water?
   a) $\text{HCl} + \text{NaCl}$
   b) $\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$
   c) $\text{NH}_4\text{OH} + \text{NH}_4\text{Cl}$
   d) $\text{NaOH} + \text{NaCl}$

3. **[Conceptual]** What is the pH of an aqueous solution of **$\text{Na}_2\text{CO}_3$** at $298\text{ K}$?
   a) Equal to $7$
   b) Less than $7$
   c) Greater than $7$
   d) Equal to $0$

4. **[Conceptual]** For a salt of a weak acid and a weak base ($\text{CH}_3\text{COONH}_4$), if $K_a(\text{CH}_3\text{COOH}) = 1.8 \times 10^{-5}$ and $K_b(\text{NH}_4\text{OH}) = 1.8 \times 10^{-5}$, the pH of a $0.5\text{ M}$ aqueous solution at $298\text{ K}$ is:
   a) $4.74$
   b) $7.00$
   c) $9.26$
   d) Depends on concentration

5. **[Conceptual]** If you dilute an acidic buffer ($\text{CH}_3\text{COOH}/\text{CH}_3\text{COONa}$) with an equal volume of pure water, its pH:
   a) Increases by $0.30$
   b) Decreases by $0.30$
   c) Remains practically unchanged
   d) Becomes $7.0$

6. **[Conceptual]** The pH of a salt of a weak acid and a weak base ($\text{WA} + \text{WB}$) is **acidic** when:
   a) $K_a > K_b$
   b) $K_a < K_b$
   c) $K_a = K_b$
   d) $pK_a > pK_b$

7. **[Conceptual]** For a $1:1$ salt of a **strong acid and weak base** (such as $\text{NH}_4\text{Cl}$), the hydrolysis constant $K_h$ equals:
   a) $K_w / K_a$
   b) $K_w / K_b$
   c) $K_w / (K_a K_b)$
   d) $K_w \cdot K_b$

8. **[Conceptual]** Which indicator is best suited for titrating **acetic acid ($\text{CH}_3\text{COOH}$)** against **sodium hydroxide ($\text{NaOH}$)**?
   a) Methyl orange ($\text{pH } 3.2\text{–}4.4$)
   b) Phenolphthalein ($\text{pH } 8.2\text{–}10.0$)
   c) Neither indicator works
   d) Litmus only at $\text{pH } 2$

9. **[Conceptual]** In an acidic buffer of $\text{HA}$ and $\text{NaA}$, maximum buffer capacity occurs when:
   a) $[\text{HA}] = 10\,[\text{A}^-]$
   b) $[\text{A}^-] = 10\,[\text{HA}]$
   c) $[\text{HA}] = [\text{A}^-]$ (so $\text{pH} = pK_a$)
   d) $[\text{A}^-] = 0$

10. **[Conceptual]** The degree of hydrolysis $h$ of a salt of a weak acid and weak base ($\text{WA}+\text{WB}$):
    a) Increases linearly with concentration $C$
    b) Is proportional to $1/\sqrt{C}$
    c) Is independent of concentration $C$
    d) Equals $1$ for all salts

11. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Which of the following mixtures gives a buffer solution with $\text{pH} = 9.25$? (Given: $pK_b(\text{NH}_4\text{OH}) = 4.75$.)
    a) $0.2\text{ M NH}_4\text{OH}\ (0.5\text{ L}) + 0.1\text{ M HCl}\ (0.5\text{ L})$
    b) $0.2\text{ M NH}_4\text{OH}\ (0.4\text{ L}) + 0.1\text{ M HCl}\ (1.0\text{ L})$
    c) $0.4\text{ M NH}_4\text{OH}\ (1.0\text{ L}) + 0.1\text{ M HCl}\ (1.0\text{ L})$
    d) $0.5\text{ M NH}_4\text{OH}\ (0.2\text{ L}) + 0.2\text{ M HCl}\ (0.5\text{ L})$

12. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Consider a weak base '$B$' of $pK_b = 5.699$. Then '$x$' $\text{mL}$ of $0.02\text{ M HCl}$ and '$y$' $\text{mL}$ of $0.02\text{ M}$ weak base '$B$' are mixed to make $100\text{ mL}$ of a buffer of $\text{pH} = 9$ at $25^\circ\text{C}$. The values of $x$ and $y$ respectively are ($\log 5 = 0.699$):
    a) $85.7,\ 14.3$
    b) $14.3,\ 85.7$
    c) $11.1,\ 88.9$
    d) $42.7,\ 57.3$

13. **[JEE Main 2025 Apr]** A $1\text{ L}$ buffer solution was prepared by adding $0.10\text{ mol}$ each of $\text{NH}_3$ and $\text{NH}_4\text{Cl}$ in deionised water. The magnitude of change in pH on addition of $0.05\text{ mol}$ of $\text{HCl}$ to the above solution is $k \times 10^{-2}$ (nearest integer). Given: $pK_b(\text{NH}_3) = 4.745$ and $\log_{10} 3 = 0.477$. The value of $k$ is:
    a) $24$
    b) $30$
    c) $48$
    d) $70$

14. **[JEE Main 2024 Jan — 30 Jan Shift 2]** The pH of an aqueous solution containing $1\text{ M}$ benzoic acid ($pK_a = 4.20$) and $1\text{ M}$ sodium benzoate is $4.5$. The volume of benzoic acid solution in $300\text{ mL}$ of this buffer solution is ($\log 2 = 0.30$):
    a) $100\text{ mL}$
    b) $150\text{ mL}$
    c) $200\text{ mL}$
    d) $250\text{ mL}$

15. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Consider two statements:
    Statement (I): A buffer solution is the mixture of a salt and an acid or a base mixed in any particular quantities.
    Statement (II): Blood is a naturally occurring buffer solution whose pH is maintained by $\text{H}_2\text{CO}_3 / \text{HCO}_3^-$ concentrations.
    Choose the correct option:
    a) Statement I is true but Statement II is false
    b) Both Statement I and Statement II are true
    c) Statement I is false but Statement II is true
    d) Both Statement I and Statement II are false

### Answer Key
1. b
2. b
3. c
4. b
5. c
6. a
7. b
8. b
9. c
10. c
11. a
12. b
13. c
14. a
15. c

### Step-by-Step Solutions
1. **b:** $\text{NH}_4\text{Cl}$ supplies common ion $\text{NH}_4^+$, pushing $\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$ backward. Thus $[\text{OH}^-]$ drops, so pH **decreases**.
2. **b:** Weak acid ($\text{CH}_3\text{COOH}$) + its salt with a strong base ($\text{CH}_3\text{COONa}$) forms an acidic buffer. (a) and (d) involve strong acid/base (not buffers); (c) is a *basic* buffer.
3. **c:** $\text{Na}_2\text{CO}_3$ is a salt of weak acid ($\text{H}_2\text{CO}_3$) and strong base ($\text{NaOH}$). Anionic hydrolysis produces $\text{OH}^-$, so $\text{pH} > 7$.
4. **b:** For WA + WB salt, $\text{pH} = 7 + \frac{1}{2}(pK_a - pK_b)$. Since $K_a = K_b$, $pK_a = pK_b$, so $\text{pH} = 7.00$ regardless of $C$.
5. **c:** Dilution halves *both* $[\text{Salt}]$ and $[\text{Acid}]$, so the ratio $[\text{Salt}]/[\text{Acid}]$ inside $\log_{10}$ stays identical and pH remains unchanged!
6. **a:** $K_a > K_b \implies pK_a < pK_b \implies \text{pH} = 7 + \frac{1}{2}(pK_a - pK_b) < 7$ (acidic!).
7. **b:** Cationic hydrolysis of a weak base's conjugate acid follows $K_h = K_w / K_b$.
8. **b:** Weak acid + strong base yields a basic salt ($\text{CH}_3\text{COONa}$) at equivalence, so the pH jumps sharply across $\text{pH } 7\text{–}10$, matching phenolphthalein ($8.2\text{–}10.0$).
9. **c:** Buffer capacity peaks when weak acid and conjugate base are present in equal concentrations ($[\text{HA}] = [\text{A}^-]$), giving $\text{pH} = pK_a$.
10. **c:** For WA + WB, $h \approx \sqrt{K_w/(K_a K_b)}$ — concentration $C$ cancels completely!
11. **a:** Target $\text{pOH} = 14 - 9.25 = 4.75 = pK_b$, so we need remaining $[\text{Base}] = [\text{Salt}]$. Checking option (a): $\text{mmol NH}_4\text{OH} = 0.2 \times 500 = 100$; $\text{mmol HCl} = 0.1 \times 500 = 50$. Reaction leaves $50\text{ mmol NH}_4\text{OH}$ and forms $50\text{ mmol NH}_4\text{Cl}$ $\implies [\text{Salt}]/[\text{Base}] = 1 \implies \text{pOH} = 4.75 \implies \text{pH} = 9.25$!
12. **b:** Target $\text{pOH} = 14 - 9 = 5$. Both solutions are $0.02\text{ M}$, so moles are proportional to volumes: $\text{HCl} = x$ converts $x$ of base $B$ into $x$ of salt, leaving $(y - x)$ of base.
    $$5 = 5.699 + \log\!\left(\frac{x}{y - x}\right) \implies \log\!\left(\frac{x}{y - x}\right) = -0.699 = -\log 5 = \log\!\left(\frac{1}{5}\right)$$
    So $\dfrac{x}{y - x} = \dfrac{1}{5} \implies 5x = y - x \implies y = 6x$. With $x + y = 100$: $7x = 100 \implies x = 14.3\text{ mL}$ and $y = 85.7\text{ mL}$.
13. **c:** Initial $\text{pOH}_1 = 4.745 + \log(0.10/0.10) = 4.745$. Adding $0.05\text{ mol HCl}$ converts $0.05\text{ mol NH}_3$ to $\text{NH}_4^+$: $[\text{NH}_3] = 0.05$, $[\text{NH}_4^+] = 0.15$. Thus $\text{pOH}_2 = 4.745 + \log(0.15/0.05) = 4.745 + \log 3 = 4.745 + 0.477$. So $|\Delta\text{pH}| = |\Delta\text{pOH}| = 0.477 = 47.7 \times 10^{-2} \implies k = 48$.
14. **a:** Let volumes be $V_a$ (benzoic acid) and $V_s$ (sodium benzoate), with $V_a + V_s = 300\text{ mL}$. Both are $1\text{ M}$: $4.5 = 4.2 + \log(V_s/V_a) \implies \log(V_s/V_a) = 0.30 \implies V_s/V_a = 2 \implies V_s = 2V_a$. Thus $3V_a = 300 \implies V_a = 100\text{ mL}$.
15. **c:** Statement (I) is false because a buffer specifically requires a **weak** acid/base paired with its **conjugate salt** (not any acid/base and salt in arbitrary combination, e.g., $\text{HCl} + \text{NaCl}$ is NOT a buffer!). Statement (II) is true: human blood is buffered by $\text{H}_2\text{CO}_3 / \text{HCO}_3^-$.

---

## Topic 6.5: Solubility Equilibria, Solubility Product ($K_{sp}$), Precipitation Criterion & Common-Ion Solubility Suppression

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Keep stirring spoonful after spoonful of sugar into a glass of iced tea. At first, every spoonful vanishes completely (**unsaturated**). Soon, the tea refuses to dissolve a single extra crystal—extra sugar piles up stubbornly at the bottom (**saturated**). Most people think the sugar sitting at the bottom is "dead" and frozen. Chemists know better! Just like our moving escalator in Topic 6.1, sugar molecules are still leaping off the crystals into the liquid, while *equally fast* dissolved sugar molecules are snapping back onto the crystals!

Now imagine a "barely soluble" ionic salt like chalk ($\text{CaCO}_3$), silver chloride ($\text{AgCl}$), or barium sulfate ($\text{BaSO}_4$ — used in medical X-rays because it dissolves so little that toxic $\text{Ba}^{2+}$ stays locked harmlessly in solid form!). Even when you drop solid $\text{AgCl}$ into pure water and it looks $100\%$ undissolved, a tiny trace dissolves into $\text{Ag}^+$ and $\text{Cl}^-$ ions—and sets up a dynamic equilibrium whose strict "ion-product ceiling" is called **$K_{sp}$**!

#### Step-by-Step Concept Mechanism
1. **Solubility vs. Solubility Product ($K_{sp}$):**
   - **Molar solubility ($s$):** Maximum number of moles of a salt that dissolve in **$1\text{ L}$ of solution** at a fixed temperature (unit: $\text{mol L}^{-1}$). If given in $\text{g L}^{-1}$, divide by molar mass $M$ to get $s$:
     $$s\ (\text{mol L}^{-1}) = \frac{\text{solubility in g L}^{-1}}{M}$$
     *(Careful: if given in **$\text{g per } 100\text{ mL}$**, multiply by $10$ first to convert to $\text{g L}^{-1}$, then divide by $M$!)*
   - **Solubility Product Constant ($K_{sp}$):** For a sparingly soluble salt dissolving into ions:
     $$A_x B_y(s) \rightleftharpoons x\,A^{y+}(aq) + y\,B^{x-}(aq)$$
     Remember Topic 6.1: **pure solid $A_x B_y(s)$ is omitted (activity $= 1$)!** So:
     $$K_{sp} = [A^{y+}]^x [B^{x-}]^y$$
   - **Master Formula Connecting $K_{sp}$ and Pure-Water Molar Solubility $s$:**
     If $s\text{ mol L}^{-1}$ of $A_x B_y$ dissolves in pure water, it releases **$x s$** mol/L of $A^{y+}$ and **$y s$** mol/L of $B^{x-}$. Plug both straight in:
     $$K_{sp} = (xs)^x (ys)^y = x^x \, y^y \, s^{(x + y)} \qquad \Longrightarrow \qquad s = \left(\frac{K_{sp}}{x^x \, y^y}\right)^{\frac{1}{x+y}}$$

2. **All 6 Classic Salt Patterns (Memorize the Coefficient Instantly!):**
   - **$AB$ type ($1:1$)** — e.g., $\text{AgCl}, \text{BaSO}_4, \text{PbS}, \text{HgS}$: $K_{sp} = s \cdot s = \mathbf{s^2} \implies s = \sqrt{K_{sp}}$.
   - **$AB_2$ or $A_2B$ type ($1:2$ or $2:1$)** — e.g., $\text{PbI}_2, \text{Mg(OH)}_2, \text{Ca(OH)}_2, \text{Ag}_2\text{CrO}_4$: $K_{sp} = (s)(2s)^2 = \mathbf{4s^3} \implies s = (K_{sp}/4)^{1/3}$.
   - **$AB_3$ or $A_3B$ type ($1:3$ or $3:1$)** — e.g., $\text{Cr(OH)}_3, \text{Fe(OH)}_3, \text{Al(OH)}_3$: $K_{sp} = (s)(3s)^3 = \mathbf{27s^4} \implies s = (K_{sp}/27)^{1/4}$.
   - **$A_2B_3$ or $A_3B_2$ type ($2:3$ or $3:2$)** — e.g., $\text{Ca}_3(\text{PO}_4)_2, \text{Bi}_2\text{S}_3$: $K_{sp} = (2s)^2(3s)^3 = 4 \times 27 \, s^5 = \mathbf{108s^5} \implies s = (K_{sp}/108)^{1/5}$.
   - **$A_3B_4$ type ($3:4$)** — e.g., $\text{Zr}_3(\text{PO}_4)_4$: $K_{sp} = (3s)^3(4s)^4 = 27 \times 256 \, s^7 = \mathbf{6912s^7} \implies s = (K_{sp}/6912)^{1/7}$.
   - **Giant trap!** You can compare solubilities directly from $K_{sp}$ values **ONLY for salts with the same stoichiometry type!** (Comparing $AB$ vs. $A_2B$ using $K_{sp}$ alone fails completely—always compute actual **$s$**!)

3. **Precipitation Criterion — Ionic Product ($Q_{sp}$ or $IP$) vs. $K_{sp}$:**
   Just like $Q$ vs. $K$ in Topic 6.1, plug the **current (immediately after mixing!)** ion concentrations into the $K_{sp}$ expression to get the **ionic product $Q_{sp}$**:
   - **$Q_{sp} < K_{sp}$:** **Unsaturated** — NO precipitate forms (more solid could still dissolve).
   - **$Q_{sp} = K_{sp}$:** **Just saturated** — dynamic equilibrium; **precipitation is on the exact threshold of starting**.
   - **$Q_{sp} > K_{sp}$:** **Supersaturated** — **precipitate forms** until $Q_{sp}$ drops back down to $K_{sp}$!
   - **Always halve concentrations when mixing equal volumes!** When you mix $50\text{ mL}$ of solution A + $50\text{ mL}$ of solution B, total volume becomes $100\text{ mL}$, so $[A]_{\text{mix}} = [A]_0 / 2$ and $[B]_{\text{mix}} = [B]_0 / 2$!

4. **Selective (Fractional) Precipitation — Which Salt Drops Out First?**
   Suppose a beaker holds two cations (say $1\text{ M } A^{2+}$ and $1\text{ M } B^{3+}$) or two anions (say $0.1\text{ M Cl}^-$ and $0.001\text{ M CrO}_4^{2-}$), and you slowly drip in a precipitating reagent ($\text{OH}^-$ or $\text{Ag}^+$).
   - **Rule:** Calculate the **minimum reagent concentration** needed to make $Q_{sp} = K_{sp}$ for *each* salt separately!
   - Whichever salt requires the **SMALLER concentration** of added ion **precipitates FIRST**! (Do NOT blindly pick the smaller $K_{sp}$ — stoichiometry exponents and initial concentrations matter hugely!)

5. **Common-Ion Solubility Suppression (Quantitative!):**
   Drop solid $\text{AgCl}$ into $0.1\text{ M NaCl}$ instead of pure water. The $\text{Cl}^-$ already flooding the water pushes $\text{AgCl}(s) \rightleftharpoons \text{Ag}^+ + \text{Cl}^-$ **backward**, slashing solubility drastically!
   - Let $s'$ be the new molar solubility in $0.1\text{ M NaCl}$:
     - $[\text{Ag}^+] = s'$, $\;[\text{Cl}^-] = 0.1 + s' \approx 0.1\text{ M}$ (since $s' \ll 0.1$!).
     - $K_{sp} = s'(0.1) \implies s' = \dfrac{K_{sp}}{0.1}$!
   - **Example check ($\text{BaSO}_4$, $K_{sp} = 10^{-10}$):**
     - In pure water: $s = \sqrt{10^{-10}} = 10^{-5}\text{ M}$.
     - In $0.1\text{ M K}_2\text{SO}_4$ ($[\text{SO}_4^{2-}] = 0.1\text{ M}$): $s' = \dfrac{10^{-10}}{0.1} = 10^{-9}\text{ M}$ — **$10,000\times$ less soluble!**
   - **Careful with $2$-ion common salts!** In $0.1\text{ M Pb(NO}_3)_2$, $\text{PbI}_2$ has $[\text{Pb}^{2+}] = 0.1 + s' \approx 0.1$ and $[\text{I}^-] = \mathbf{2s'}$! So $K_{sp} = (0.1)(2s')^2 = 0.4(s')^2$ (never forget the factor of $2$ inside the square!).

6. **Two Classic JEE Extensions of $K_{sp}$:**
   - **$\text{H}_2\text{S}$ Sulfide Precipitation Controlled by pH (Qualitative Analysis Link!):**
     $$\text{H}_2\text{S}(aq) \rightleftharpoons 2\text{H}^+(aq) + \text{S}^{2-}(aq), \qquad K_{a1} K_{a2} = \frac{[\text{H}^+]^2[\text{S}^{2-}]}{[\text{H}_2\text{S}]}$$
     - Rearranging: **$[\text{S}^{2-}] = \dfrac{K_{a1} K_{a2} [\text{H}_2\text{S}]}{[\text{H}^+]^2}$**. (Saturated aqueous $\text{H}_2\text{S}$ is commonly taken as $\sim 0.1\text{ M}$!)
     - In **acidic medium** (high $[\text{H}^+]$), common-ion effect crushes $[\text{S}^{2-}]$ to ultra-low levels—only ultra-insoluble **Group II** sulfides ($\text{HgS}, \text{PbS}, \text{CuS}$) precipitate!
     - In **basic medium** (low $[\text{H}^+]$), $[\text{S}^{2-}]$ shoots up—allowing **Group IV** sulfides ($\text{ZnS}, \text{MnS}, \text{NiS}, \text{CoS}$) to precipitate!
   - **Salt of a Weak Acid in Acidic Buffer (Solubility *Increases*!):**
     For $\text{AgCN}(s) \rightleftharpoons \text{Ag}^+ + \text{CN}^-$ at fixed $[\text{H}^+]$, $\text{CN}^-$ reacts with $\text{H}^+$ to form weak $\text{HCN}$ ($\text{H}^+ + \text{CN}^- \rightleftharpoons \text{HCN}$, constant $1/K_a$). Multiplying both gives net $K = K_{sp}/K_a$. Since $[\text{Ag}^+] = s$ and $[\text{HCN}] + [\text{CN}^-] = s$:
     $$s = \sqrt{K_{sp}\!\left(1 + \frac{[\text{H}^+]}{K_a}\right)}$$
     When $[\text{H}^+] \gg K_a$ (acidic pH), this simplifies to $s \approx \sqrt{\dfrac{K_{sp}[\text{H}^+]}{K_a}}$ — lowering pH *dissolves* salts of weak acids (like $\text{AgCN}, \text{CaCO}_3, \text{CaC}_2\text{O}_4$)!

#### Formulas, Reactions, Symbols & Conditions
- **General $K_{sp}$–$s$ link:** $A_x B_y(s) \rightleftharpoons x A^{y+} + y B^{x-}$; $\;K_{sp} = x^x y^y s^{x+y}$.
- **Quick coefficients:** $AB \to s^2$; $\;A_2B / AB_2 \to 4s^3$; $\;AB_3 \to 27s^4$; $\;A_2B_3 / A_3B_2 \to 108s^5$; $\;A_3B_4 \to 6912s^7$.
- **Unit conversion:** $s\ (\text{mol L}^{-1}) = \dfrac{W\ (\text{g per } 100\text{ mL}) \times 10}{M\ (\text{g mol}^{-1})}$.
- **Precipitation rule:** $Q_{sp} < K_{sp}$ (no ppt); $Q_{sp} = K_{sp}$ (threshold); $Q_{sp} > K_{sp}$ (precipitate forms!).
- **pH-dependent sulfide ion:** $[\text{S}^{2-}] = \dfrac{K_{a1} K_{a2} [\text{H}_2\text{S}]}{[\text{H}^+]^2}$ (where $K_{a1}K_{a2} = K_{\text{overall}}(\text{H}_2\text{S})$).
- **Solubility of weak-acid salt $\text{MA}$ at fixed $[\text{H}^+]$:** $s = \sqrt{K_{sp}\!\left(1 + \dfrac{[\text{H}^+]}{K_a}\right)}$.
- **Typical $K_{sp}$ order (qualitative analysis):** $\text{HgS}\ (\sim 10^{-53}) < \text{PbS}\ (\sim 10^{-28}) < \text{AgBr}\ (\sim 10^{-13}) < \text{Ca(OH)}_2\ (\sim 10^{-6})$.

#### Common Mistakes & Traps
- **Comparing $K_{sp}$ directly across different salt types:** $\text{AgCl}$ ($K_{sp} = 1.7 \times 10^{-10}$) has a *larger* $K_{sp}$ than $\text{Ag}_2\text{CrO}_4$ ($1.9 \times 10^{-12}$), yet $\text{AgCl}$ is **less** soluble in pure water ($1.3\times 10^{-5}\text{ M}$ vs. $7.8\times 10^{-5}\text{ M}$) and precipitates *first* with $0.1\text{ M Cl}^-$! Always calculate $s$ or required reagent ion!
- **Forgetting to divide initial concentrations after mixing:** Equal volumes $\implies$ divide every concentration by $2$! General volumes $V_1, V_2 \implies [i]_{\text{mix}} = \dfrac{M_1 V_1}{V_1 + V_2}$.
- **Replacing $2s'$ with $s'$ when the salt has stoichiometry $AB_2$ in a common-ion solution:** In $0.1\text{ M Pb(NO}_3)_2$, $\text{PbI}_2$ yields $[\text{I}^-] = \mathbf{2s'}$, so $(0.1)(2s')^2 = 0.4(s')^2$, NOT $0.1(s')^2$!
- **Forgetting the $\times 10$ factor for $\text{g per } 100\text{ mL}$:** Solubility in $\text{mol L}^{-1}$ requires $\text{g per } 1000\text{ mL}$!
- **Forgetting to report $\text{g L}^{-1}$ instead of $\text{mol L}^{-1}$:** If the prompt asks for $\text{g L}^{-1}$, multiply $s$ by molar mass $M$ at the very end!
- **Dropping the `1 + ` term wrongly:** In $0.1\text{ M K}_2\text{SO}_4$, $s' + 0.1 \approx 0.1$ works because $s' \ll 0.1$, whereas in $10^{-8}\text{ M}$ common ion you cannot drop $s'$!

#### JEE Main Speed Shortcuts
- **Common-Ion Instant Ratio:** For $1:1$ salt $AB$ in $C\text{ M}$ common ion, $s' = K_{sp}/C$ in 1 second! (For $AB_2$ with common $A^{2+}$ of conc $C$, $s' = \sqrt{K_{sp}/(4C)}$; with common $B^-$ of conc $C$, $s' = K_{sp}/C^2$!)
- **Memorize the 5 Magic Numbers:** `1, 4, 27, 108, 6912` — for $1:1$, $1:2$, $1:3$, $2:3$, and $3:4$ salts!
- **Quick $\text{OH}^-$ Precipitation pH:** For $\text{M(OH)}_2$, $[\text{OH}^-] = \sqrt{K_{sp}/[\text{M}^{2+}]}$, then $\text{pOH} = -\log[\text{OH}^-]$, and $\text{pH} = 14 - \text{pOH}$.
- **Notice "g/L" vs "mol/L":** When $\text{BaSO}_4$ ($M = 233$) gives $s = 10^{-9}\text{ M}$, multiplying by $233$ gives $233 \times 10^{-9}\text{ g L}^{-1}$ straightaway!

#### Diagrams

<svg viewBox="0 0 680 295" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Precipitation Criterion (Q_sp vs. K_sp) &amp; Common-Ion Solubility Suppression</text>

  <!-- Left Panel: Q_sp vs K_sp Spectrum -->
  <rect x="24" y="42" width="322" height="238" rx="8" fill="none" stroke="#64748B" stroke-width="1.2"/>
  <text x="185" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">(A) Precipitation Decision Line</text>

  <rect x="42" y="84" width="286" height="44" rx="6" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="185" y="103" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">Q_sp &lt; K_sp  (Unsaturated)</text>
  <text x="185" y="119" text-anchor="middle" font-size="10" fill="currentColor">No precipitate; more solid dissolves</text>

  <rect x="42" y="142" width="286" height="44" rx="6" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.7"/>
  <text x="185" y="161" text-anchor="middle" font-size="11.5" font-weight="700" fill="#B8860B">Q_sp = K_sp  (Saturated Equilibrium)</text>
  <text x="185" y="177" text-anchor="middle" font-size="10" fill="currentColor">Exact threshold where precipitation begins</text>

  <rect x="42" y="200" width="286" height="44" rx="6" fill="#DC2626" fill-opacity="0.15" stroke="#DC2626" stroke-width="1.6"/>
  <text x="185" y="219" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">Q_sp &gt; K_sp  (Supersaturated)</text>
  <text x="185" y="235" text-anchor="middle" font-size="10" fill="currentColor">PRECIPITATE forms until Q_sp = K_sp</text>

  <text x="185" y="266" text-anchor="middle" font-size="9.6" fill="#64748B">Tip: Always dilute [ion] after mixing volumes!</text>

  <!-- Right Panel: Common-Ion Suppression Visual (Log Scale Concept) -->
  <rect x="364" y="42" width="292" height="238" rx="8" fill="none" stroke="#64748B" stroke-width="1.2"/>
  <text x="510" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">(B) AgCl Solubility (K_sp = 1.8 x 10^-10)</text>

  <!-- Baseline -->
  <line x1="398" y1="224" x2="634" y2="224" stroke="#64748B" stroke-width="1.5"/>

  <!-- Bar 1: Pure Water -->
  <rect x="422" y="96" width="66" height="128" rx="5" fill="#2563EB" fill-opacity="0.30" stroke="#2563EB" stroke-width="1.8"/>
  <text x="455" y="88" text-anchor="middle" font-size="10.2" font-weight="700" fill="#2563EB">1.34 x 10^-5 M</text>
  <text x="455" y="241" text-anchor="middle" font-size="10.2" font-weight="700" fill="currentColor">Pure Water</text>
  <text x="455" y="255" text-anchor="middle" font-size="9.3" fill="#64748B">(s = sqrt(K_sp))</text>

  <!-- Bar 2: 0.1 M NaCl (visually compressed log representation) -->
  <rect x="538" y="206" width="66" height="18" rx="4" fill="#DC2626" fill-opacity="0.30" stroke="#DC2626" stroke-width="1.8"/>
  <text x="571" y="196" text-anchor="middle" font-size="10.2" font-weight="700" fill="#DC2626">1.8 x 10^-9 M</text>
  <text x="571" y="241" text-anchor="middle" font-size="10.2" font-weight="700" fill="currentColor">0.1 M NaCl</text>
  <text x="571" y="255" text-anchor="middle" font-size="9.3" fill="#64748B">(s' = K_sp / 0.1)</text>

  <!-- Drop arrow callout -->
  <text x="513" y="148" text-anchor="middle" font-size="10.8" font-weight="700" fill="#DC2626">~7,400x</text>
  <text x="513" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">LOWER!</text>
  <text x="510" y="272" text-anchor="middle" font-size="9" fill="#64748B">(Bar heights illustrative; not linear to scale)</text>
</svg>

### Solved Examples

#### Example 1 (Beginner — $K_{sp}$ from Solubility)
The molar solubility of $\text{Ag}_2\text{CrO}_4$ in pure water is $1.0 \times 10^{-4}\text{ M}$. Find its $K_{sp}$.
- **Step 1:** Dissociation: $\text{Ag}_2\text{CrO}_4(s) \rightleftharpoons 2\text{Ag}^+(aq) + \text{CrO}_4^{2-}(aq)$ ($A_2B$ type!).
- **Step 2:** $[\text{Ag}^+] = 2s = 2.0 \times 10^{-4}\text{ M}$, $[\text{CrO}_4^{2-}] = s = 1.0 \times 10^{-4}\text{ M}$.
- **Step 3:** $K_{sp} = [\text{Ag}^+]^2[\text{CrO}_4^{2-}] = (2 \times 10^{-4})^2 (1 \times 10^{-4}) = 4s^3 = \mathbf{4.0 \times 10^{-12}\text{ M}^3}$.

#### Example 2 (Intermediate — Common-Ion Solubility Suppression)
Find the molar solubility of $\text{Mg(OH)}_2$ ($K_{sp} = 4.0 \times 10^{-12}$) in (a) pure water, (b) a buffer of $\text{pH} = 12.0$ at $298\text{ K}$.
- **(a) Pure water:** $K_{sp} = 4s^3 = 4 \times 10^{-12} \implies s^3 = 10^{-12} \implies s = \mathbf{1.0 \times 10^{-4}\text{ M}}$.
- **(b) At $\text{pH} = 12.0$:** $\text{pOH} = 2 \implies [\text{OH}^-] = 10^{-2}\text{ M}$ (fixed by buffer!).
  $$K_{sp} = [\text{Mg}^{2+}][\text{OH}^-]^2 = s' (10^{-2})^2 = 4.0 \times 10^{-12} \implies s' = \mathbf{4.0 \times 10^{-8}\text{ M}}$$
  (Solubility plunged by **$2500\times$**!)

#### Example 3 (Intermediate — Precipitation Check After Mixing Equal Volumes)
$50\text{ mL}$ of $2.0 \times 10^{-4}\text{ M AgNO}_3$ is mixed with $50\text{ mL}$ of $2.0 \times 10^{-5}\text{ M NaCl}$. Does $\text{AgCl}$ ($K_{sp} = 1.8 \times 10^{-10}$) precipitate?
- **Step 1 (Halve concentrations for equal volumes!):** $[\text{Ag}^+] = 1.0 \times 10^{-4}\text{ M}$; $[\text{Cl}^-] = 1.0 \times 10^{-5}\text{ M}$.
- **Step 2:** $Q_{sp} = [\text{Ag}^+][\text{Cl}^-] = (1.0 \times 10^{-4})(1.0 \times 10^{-5}) = 1.0 \times 10^{-9}$.
- **Step 3:** Compare: $Q_{sp} = 1.0 \times 10^{-9} > K_{sp} = 1.8 \times 10^{-10} \implies$ **YES, white $\text{AgCl}$ precipitate forms!**

#### Example 4 (JEE Level — Comparing Pure-Water Solubilities Across Salt Types)
Which salt has the **higher** molar solubility in pure water: $MX\ (K_{sp} = 4.0 \times 10^{-12})$ or $A_2X\ (K_{sp} = 4.0 \times 10^{-12})$? Also find the ratio $s(A_2X) / s(MX)$.
- **Step 1 ($MX$, $1:1$):** $s(MX) = \sqrt{4.0 \times 10^{-12}} = 2.0 \times 10^{-6}\text{ M}$.
- **Step 2 ($A_2X$, $2:1$):** $4s^3 = 4.0 \times 10^{-12} \implies s^3 = 1.0 \times 10^{-12} \implies s(A_2X) = 1.0 \times 10^{-4}\text{ M}$.
- **Step 3:** Ratio $= \dfrac{1.0 \times 10^{-4}}{2.0 \times 10^{-6}} = \mathbf{50}$! ($A_2X$ is $50\times$ more soluble despite the *identical* $K_{sp}$!)

#### Example 5 (JEE Level — Solubility of a Weak-Acid Salt in Acidic Buffer)
Find the molar solubility of $\text{AgCN}$ ($K_{sp} = 2.2 \times 10^{-16}$) in a buffer of $\text{pH} = 3$, given $K_a(\text{HCN}) = 6.2 \times 10^{-10}$ (ignore cyano complex formation).
- **Step 1:** At $\text{pH} = 3$, $[\text{H}^+] = 10^{-3}\text{ M}$. Notice $[\text{H}^+]/K_a = 10^{-3}/(6.2 \times 10^{-10}) \approx 1.61 \times 10^6 \gg 1$!
- **Step 2:** Apply $s = \sqrt{K_{sp}\!\left(1 + \dfrac{[\text{H}^+]}{K_a}\right)} \approx \sqrt{\dfrac{K_{sp}[\text{H}^+]}{K_a}}$:
  $$s \approx \sqrt{\frac{2.2 \times 10^{-16} \times 10^{-3}}{6.2 \times 10^{-10}}} = \sqrt{3.55 \times 10^{-10}} \approx \mathbf{1.9 \times 10^{-5}\text{ M}}$$
  (Compare to pure water, where $\sqrt{2.2\times 10^{-16}} = 1.5\times 10^{-8}\text{ M}$ — over **$1200\times$ more soluble** in acid!)

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** For a sparingly soluble salt of type **$A_2B_3$**, the relationship between $K_{sp}$ and molar solubility $s$ in pure water is:
   a) $K_{sp} = 6s^5$
   b) $K_{sp} = 27s^4$
   c) $K_{sp} = 108s^5$
   d) $K_{sp} = 36s^5$

2. **[Conceptual]** A precipitate of a sparingly soluble salt forms immediately upon mixing two ion solutions **when**:
   a) $Q_{sp} < K_{sp}$
   b) $Q_{sp} = K_{sp}$
   c) $Q_{sp} > K_{sp}$
   d) $K_{sp} = 0$

3. **[Conceptual]** Comparing molar solubility of $\text{AgCl}$ in pure water ($s_1$), $0.1\text{ M NaCl}$ ($s_2$), and $0.1\text{ M CaCl}_2$ ($s_3$), the correct order is:
   a) $s_1 < s_2 < s_3$
   b) $s_3 < s_2 < s_1$
   c) $s_2 < s_3 < s_1$
   d) $s_1 = s_2 = s_3$

4. **[Conceptual]** If the molar solubility of $\text{CaF}_2$ in pure water is $s\text{ mol L}^{-1}$, then its $K_{sp}$ is:
   a) $s^2$
   b) $2s^3$
   c) $4s^3$
   d) $27s^4$

5. **[Conceptual]** Why is dilute $\text{HCl}$ added before passing $\text{H}_2\text{S}$ gas during **Group II** cation precipitation in qualitative salt analysis?
   a) To increase $[\text{S}^{2-}]$ by shifting $\text{H}_2\text{S}$ forward
   b) To suppress $[\text{S}^{2-}]$ via the common-ion effect so only low-$K_{sp}$ Group II sulfides precipitate
   c) To oxidize $\text{H}_2\text{S}$ into $\text{SO}_2$
   d) To dissolve all Group II sulfides completely

6. **[Conceptual]** What is the $K_{sp}$ of $\text{BaSO}_4$ if its solubility in pure water at $298\text{ K}$ is $1.0 \times 10^{-5}\text{ mol L}^{-1}$?
   a) $1.0 \times 10^{-5}$
   b) $2.0 \times 10^{-10}$
   c) $1.0 \times 10^{-10}$
   d) $4.0 \times 10^{-15}$

7. **[Conceptual]** The solubility of $\text{CaCO}_3$ (a salt of weak carbonic acid) in water **increases** when you:
   a) Add $\text{Na}_2\text{CO}_3$
   b) Add $\text{CaCl}_2$
   c) Lower the pH by adding acid
   d) Make the solution strongly alkaline with $\text{NaOH}$

8. **[Conceptual]** The solubility of $\text{PbCl}_2$ ($K_{sp} = 4 \times 10^{-6}$) in $0.1\text{ M NaCl}$ solution (assuming $s \ll 0.1$) is:
   a) $4 \times 10^{-4}\text{ M}$
   b) $4 \times 10^{-5}\text{ M}$
   c) $2 \times 10^{-4}\text{ M}$
   d) $1 \times 10^{-2}\text{ M}$

9. **[Conceptual]** In $100\text{ mL}$ of saturated aqueous solution, $W\text{ g}$ of a $1:1$ salt $MX$ (molar mass $M$) dissolves. Its $K_{sp}$ is:
   a) $(W/M)^2$
   b) $10\,(W/M)^2$
   c) $100\,(W/M)^2$
   d) $4\,(W/M)^3$

10. **[Conceptual]** Two sparingly soluble salts $\text{AgCl}$ ($K_{sp} = 1.8 \times 10^{-10}$) and $\text{AgI}$ ($K_{sp} = 8.3 \times 10^{-17}$) are compared. If $\text{Ag}^+$ is slowly added to a mixture containing $0.1\text{ M Cl}^-$ and $0.1\text{ M I}^-$, which precipitates first?
    a) $\text{AgCl}$
    b) $\text{AgI}$
    c) Both precipitate simultaneously
    d) Neither precipitates

11. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Consider two Group IV metal ions $X^{2+}$ and $Y^{2+}$. A solution containing $0.01\text{ M } X^{2+}$ and $0.01\text{ M } Y^{2+}$ is saturated with $\text{H}_2\text{S}$ ($[\text{H}_2\text{S}] = 0.1\text{ M}$). Given: $K_{sp}(XS) = 1 \times 10^{-22}$, $K_{sp}(YS) = 4 \times 10^{-16}$, $K_{a1} \times K_{a2}(\text{H}_2\text{S}) = 1.0 \times 10^{-21}$, $\log 2 = 0.30, \log 5 = 0.70$. The pH at which $YS$ starts to precipitate is (nearest integer):
    a) $1$
    b) $2$
    c) $4$
    d) $7$

12. **[JEE Main 2025 Apr]** If equal volumes of $AB_2$ and $XY$ (both soluble salts) aqueous solutions are mixed, which combination will give a precipitate of $AY_2$ at $300\text{ K}$? (Given: $K_{sp}(AY_2) = 5.2 \times 10^{-7}$ at $300\text{ K}$.)
    a) $3.6 \times 10^{-3}\text{ M } AB_2,\ 5.0 \times 10^{-4}\text{ M } XY$
    b) $2.0 \times 10^{-4}\text{ M } AB_2,\ 0.8 \times 10^{-3}\text{ M } XY$
    c) $2.0 \times 10^{-2}\text{ M } AB_2,\ 2.0 \times 10^{-2}\text{ M } XY$
    d) $1.5 \times 10^{-4}\text{ M } AB_2,\ 1.5 \times 10^{-3}\text{ M } XY$

13. **[JEE Main 2025 Jan]** The molar solubility ($s$) of zirconium phosphate, $(\text{Zr}^{4+})_3(\text{PO}_4^{3-})_4$, is given in terms of $K_{sp}$ by:
    a) $(K_{sp}/9612)^{1/3}$
    b) $(K_{sp}/6912)^{1/7}$
    c) $(K_{sp}/8435)^{1/7}$
    d) $(K_{sp}/5348)^{1/6}$

14. **[JEE Main 2025 Jan]** Which happens when $\text{NH}_4\text{OH}$ is added gradually to a solution containing $1\text{ M } A^{2+}$ and $1\text{ M } B^{3+}$ ions? (Given: $K_{sp}[A(\text{OH})_2] = 9 \times 10^{-10}$ and $K_{sp}[B(\text{OH})_3] = 27 \times 10^{-18}$ at $298\text{ K}$.)
    a) Neither $A(\text{OH})_2$ nor $B(\text{OH})_3$ precipitates
    b) $A(\text{OH})_2$ precipitates before $B(\text{OH})_3$
    c) $B(\text{OH})_3$ precipitates before $A(\text{OH})_2$
    d) Both precipitate together

15. **[JEE Main 2023 Apr — 08 Apr Shift 2]** The solubility product of $\text{BaSO}_4$ is $1 \times 10^{-10}$ at $298\text{ K}$. The solubility of $\text{BaSO}_4$ in $0.1\text{ M K}_2\text{SO}_4(aq)$ solution is $k \times 10^{-9}\text{ g L}^{-1}$ (molar mass of $\text{BaSO}_4 = 233\text{ g mol}^{-1}$). The nearest integer value of $k$ is:
    a) $1$
    b) $100$
    c) $233$
    d) $2330$

### Answer Key
1. c
2. c
3. b
4. c
5. b
6. c
7. c
8. a
9. c
10. b
11. c
12. c
13. b
14. c
15. c

### Step-by-Step Solutions
1. **c:** $A_2B_3 \rightleftharpoons 2A^{3+} + 3B^{2-}$. $K_{sp} = (2s)^2(3s)^3 = 4 \times 27 \, s^5 = 108s^5$.
2. **c:** Precipitation requires a supersaturated state: $Q_{sp} > K_{sp}$.
3. **b:** Common ion $[\text{Cl}^-]$ is $0$ (pure water), $0.1\text{ M}$ ($\text{NaCl}$), and $0.2\text{ M}$ ($\text{CaCl}_2$). Higher $[\text{Cl}^-]$ suppresses solubility more, so $s_3 < s_2 < s_1$.
4. **c:** $\text{CaF}_2 \rightleftharpoons \text{Ca}^{2+} + 2\text{F}^-$. $K_{sp} = s(2s)^2 = 4s^3$.
5. **b:** $\text{HCl}$ adds common ion $\text{H}^+$, shifting $\text{H}_2\text{S} \rightleftharpoons 2\text{H}^+ + \text{S}^{2-}$ backward to keep $[\text{S}^{2-}]$ very low—precipitating only low-$K_{sp}$ Group II sulfides!
6. **c:** $1:1$ salt: $K_{sp} = s^2 = (1.0 \times 10^{-5})^2 = 1.0 \times 10^{-10}$.
7. **c:** $\text{H}^+$ removes $\text{CO}_3^{2-}$ (forming $\text{HCO}_3^-$ / $\text{H}_2\text{CO}_3$), pulling $\text{CaCO}_3(s) \rightleftharpoons \text{Ca}^{2+} + \text{CO}_3^{2-}$ forward and dissolving more salt! (a) and (b) suppress solubility via common ions.
8. **a:** $\text{PbCl}_2 \rightleftharpoons \text{Pb}^{2+} + 2\text{Cl}^-$. With $[\text{Cl}^-] \approx 0.1\text{ M}$: $K_{sp} = s'(0.1)^2 = 4 \times 10^{-6} \implies s' = \dfrac{4 \times 10^{-6}}{10^{-2}} = 4 \times 10^{-4}\text{ M}$.
9. **c:** Solubility in $\text{g L}^{-1} = 10W$, so $s = \dfrac{10W}{M}\text{ mol L}^{-1}$. Thus $K_{sp} = s^2 = 100\,(W/M)^2$.
10. **b:** Both are $1:1$ salts with equal anion concentrations ($0.1\text{ M}$). $\text{AgI}$ has vastly smaller $K_{sp}$, needing only $[\text{Ag}^+] = 8.3 \times 10^{-16}\text{ M}$ vs. $1.8 \times 10^{-9}\text{ M}$ for $\text{AgCl}$, so $\text{AgI}$ precipitates first!
11. **c:** For $YS$ to precipitate: $[\text{S}^{2-}] \ge \dfrac{K_{sp}(YS)}{[Y^{2+}]} = \dfrac{4 \times 10^{-16}}{0.01} = 4 \times 10^{-14}\text{ M}$.
    From $\text{H}_2\text{S}$: $[\text{S}^{2-}] = \dfrac{K_{a1}K_{a2}[\text{H}_2\text{S}]}{[\text{H}^+]^2} = \dfrac{1.0 \times 10^{-21} \times 0.1}{[\text{H}^+]^2} \ge 4 \times 10^{-14}$.
    Solving: $[\text{H}^+]^2 \le \dfrac{10^{-22}}{4 \times 10^{-14}} = 0.25 \times 10^{-8} \implies [\text{H}^+] \le 0.5 \times 10^{-4} = 5 \times 10^{-5}\text{ M}$.
    Therefore $\text{pH} \ge 5 - \log 5 = 5 - 0.70 = 4.30$ (nearest integer: **$4$**).
12. **c:** Equal volumes halve every concentration!
    - (a) $Q_{sp} = (1.8\times 10^{-3})(2.5\times 10^{-4})^2 = 1.13\times 10^{-10} < K_{sp}$.
    - (b) $Q_{sp} = (1.0\times 10^{-4})(4.0\times 10^{-4})^2 = 1.60\times 10^{-11} < K_{sp}$.
    - (c) $Q_{sp} = (1.0\times 10^{-2})(1.0\times 10^{-2})^2 = 1.0\times 10^{-6} > 5.2\times 10^{-7}$! **Precipitates!**
    - (d) $Q_{sp} = (7.5\times 10^{-5})(7.5\times 10^{-4})^2 = 4.22\times 10^{-11} < K_{sp}$.
13. **b:** $\text{Zr}_3(\text{PO}_4)_4(s) \rightleftharpoons 3\text{Zr}^{4+} + 4\text{PO}_4^{3-}$. $K_{sp} = (3s)^3(4s)^4 = 27 \times 256 \, s^7 = 6912s^7 \implies s = (K_{sp}/6912)^{1/7}$.
14. **c:** Minimum $[\text{OH}^-]$ needed:
    - For $A(\text{OH})_2$: $[\text{OH}^-] = \sqrt{\dfrac{9 \times 10^{-10}}{1}} = 3 \times 10^{-5}\text{ M}$.
    - For $B(\text{OH})_3$: $[\text{OH}^-] = \left(\dfrac{27 \times 10^{-18}}{1}\right)^{1/3} = 3 \times 10^{-6}\text{ M}$ ($10\times$ smaller!).
    Since $B(\text{OH})_3$ reaches saturation at a *lower* $[\text{OH}^-]$, **$B(\text{OH})_3$ precipitates first**!
15. **c:** In $0.1\text{ M K}_2\text{SO}_4$, $[\text{SO}_4^{2-}] = 0.1 + s \approx 0.1\text{ M}$. So $1 \times 10^{-10} = s(0.1) \implies s = 10^{-9}\text{ mol L}^{-1}$. Convert to $\text{g L}^{-1}$: $10^{-9} \times 233 = 233 \times 10^{-9}\text{ g L}^{-1} \implies k = 233$.

---

## Unit-End Practice Set (40 Separate Questions — 20 Verified Non-Overlapping PYQs + 20 Practice MCQs)

### Questions

1. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Dissociation $A_2(g) \rightleftharpoons 2A(g)$ reaches equilibrium at $300\text{ K}$ and total pressure $1\text{ bar}$. Given $\Delta G_f^\circ(A_2) = -100.00\text{ kJ mol}^{-1}$, $\Delta G_f^\circ(A) = -50.832\text{ kJ mol}^{-1}$, $R = 8\text{ J mol}^{-1}\text{ K}^{-1}$, and $\ln 2 = 0.693$. The degree of dissociation of $A_2(g)$ equals $(x \times 10^{-2})^{1/2}$, where nearest integer $x$ is:
   a) $25$
   b) $33$
   c) $50$
   d) $67$

2. **[JEE Main 2026 Jan — 23 Jan Shift 2]** In a $1\text{ L}$ flask, $X_2(g) + Y_2(g) \rightleftharpoons 2Z(g)$ attains equilibrium at $T(\text{K})$ with moles of $X_2$, $Y_2$, and $Z$ equal to $3$, $3$, and $9\text{ mol}$ respectively. Then $10\text{ mol}$ of $Z(g)$ is added at the same temperature $T(\text{K})$. The number of moles of $Z(g)$ at the new equilibrium is (nearest integer):
   a) $13$
   b) $15$
   c) $17$
   d) $19$

3. **[JEE Main 2025 Apr]** For $\text{CO}(g) + 2\text{H}_2(g) \rightleftharpoons \text{CH}_3\text{OH}(g)$, $0.1\text{ mol CO}$ is placed in a $2\text{ dm}^3$ flask at $500\text{ K}$ with a catalyst. Hydrogen is added until total equilibrium pressure is $5\text{ bar}$ and $0.04\text{ mol CH}_3\text{OH}$ forms. Taking $R = 0.08\text{ dm}^3\text{ bar K}^{-1}\text{ mol}^{-1}$, $K_p$ equals $k \times 10^{-3}\text{ bar}^{-2}$, where nearest integer $k$ is:
   a) $37$
   b) $74$
   c) $148$
   d) $250$

4. **[JEE Main 2025 Apr]** What mass $x$ (in $\text{mg}$, nearest integer) of $\text{Mg(OH)}_2$ (molar mass $= 58\text{ g mol}^{-1}$, assumed completely dissociated) must be dissolved in $1.0\text{ L}$ of water to produce $\text{pH} = 10.0$ at $298\text{ K}$?
   a) $2$
   b) $3$
   c) $6$
   d) $12$

5. **[JEE Main 2025 Apr]** For $\text{H}_2\text{O}(g) \rightleftharpoons \text{H}_2(g) + \frac{1}{2}\text{O}_2(g)$ at $2300\text{ K}$ and total pressure $1\text{ bar}$, $K_p = 8.0 \times 10^{-3}$. Assuming $\alpha \ll 1$, the degree of dissociation $\alpha$ is $k \times 10^{-2}$, where nearest integer $k$ is:
   a) $2$
   b) $5$
   c) $8$
   d) $12$

6. **[JEE Main 2025 Jan]** For the reaction $X_2Y(g) \rightleftharpoons X_2(g) + \frac{1}{2}Y_2(g)$, assuming the degree of dissociation $x$ is very small compared to unity, the correct relation between $x$, $K_p$, and total pressure $p$ is:
   a) $x = \left(\dfrac{2K_p}{p}\right)^{1/3}$
   b) $x = \left(\dfrac{2K_p^2}{p}\right)^{1/3}$
   c) $x = \left(\dfrac{K_p}{p}\right)^{1/3}$
   d) $x = \left(\dfrac{K_p}{2p}\right)^{1/3}$

7. **[JEE Main 2025 Jan]** If a $1\text{ mM}$ aqueous solution of ethylamine produces $\text{pH} = 9$ at $298\text{ K}$, then its ionization constant $K_b$ equals $10^{-x}$ (neglecting degree of ionization compared to unity). The value of $x$ is:
   a) $5$
   b) $6$
   c) $7$
   d) $9$

8. **[JEE Main 2025 Jan]** Given $K_{sp}[\text{Cr(OH)}_3] = 1.6 \times 10^{-30}$, the molar solubility of $\text{Cr(OH)}_3$ in pure water is:
   a) $\dfrac{1.6 \times 10^{-30}}{27}$
   b) $(1.6 \times 10^{-30})^{1/5}$
   c) $\left(\dfrac{1.6 \times 10^{-30}}{27}\right)^{1/4}$
   d) $(1.6 \times 10^{-30})^{1/2}$

9. **[JEE Main 2024 Apr — 04 Apr Shift 2]** The equilibrium constant for $\text{SO}_3(g) \rightleftharpoons \text{SO}_2(g) + \frac{1}{2}\text{O}_2(g)$ is $K_c = 4.9 \times 10^{-2}$. The value of $K_c$ for $2\text{SO}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{SO}_3(g)$ is:
   a) $4.9$
   b) $49$
   c) $41.6$
   d) $416$

10. **[JEE Main 2024 Apr — 09 Apr Shift 2]** For a sparingly soluble salt $AB_2$, the equilibrium concentrations of $A^{2+}$ and $B^-$ ions are $1.2 \times 10^{-4}\text{ M}$ and $0.24 \times 10^{-3}\text{ M}$ respectively. The solubility product $K_{sp}$ of $AB_2$ is:
    a) $6.91 \times 10^{-12}$
    b) $0.276 \times 10^{-12}$
    c) $27.65 \times 10^{-12}$
    d) $0.069 \times 10^{-12}$

11. **[JEE Main 2024 Jan — 29 Jan Shift 1]** For $\text{N}_2\text{O}_4(g) \rightleftharpoons 2\text{NO}_2(g)$, $K_p = 0.492\text{ atm}$ at $300\text{ K}$ ($R = 0.082\text{ L atm mol}^{-1}\text{ K}^{-1}$). Then $K_c$ equals $k \times 10^{-2}\text{ mol L}^{-1}$, where $k$ is:
    a) $1$
    b) $2$
    c) $4$
    d) $20$

12. **[JEE Main 2024 Jan — 29 Jan Shift 2]** For $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ at $500\text{ K}$, equilibrium concentrations are $[\text{N}_2] = 2 \times 10^{-2}\text{ M}$, $[\text{H}_2] = 3 \times 10^{-2}\text{ M}$, and $[\text{NH}_3] = 1.5 \times 10^{-2}\text{ M}$. The equilibrium constant $K_c$ (nearest integer) is:
    a) $139$
    b) $278$
    c) $417$
    d) $833$

13. **[JEE Main 2024 Jan — 30 Jan Shift 1]** The pH at which $\text{Mg(OH)}_2$ ($K_{sp} = 1 \times 10^{-11}$) begins to precipitate from a solution containing $0.10\text{ M Mg}^{2+}$ ions at $298\text{ K}$ is:
    a) $5$
    b) $8$
    c) $9$
    d) $10$

14. **[JEE Main 2023 Apr — 11 Apr Shift 1]** A mixture of $1\text{ mol H}_2\text{O}(g)$ and $1\text{ mol CO}(g)$ in a $10\text{ L}$ vessel is heated to $725\text{ K}$. At equilibrium, $40\%$ of water reacts: $\text{CO}(g) + \text{H}_2\text{O}(g) \rightleftharpoons \text{CO}_2(g) + \text{H}_2(g)$. The nearest integer value of $K_c \times 10^2$ is:
    a) $22$
    b) $44$
    c) $67$
    d) $89$

15. **[JEE Main 2023 Apr — 13 Apr Shift 2]** When $20\text{ mL}$ of $0.1\text{ M NaOH}$ is added to $50\text{ mL}$ of $0.1\text{ M CH}_3\text{COOH}$ ($pK_a = 4.76$, $\log 2 = 0.30, \log 3 = 0.48$), the pH of the resulting solution is $k \times 10^{-2}$, where $k$ is:
    a) $436$
    b) $458$
    c) $476$
    d) $494$

16. **[JEE Main 2021 Aug — 27 Aug Shift 2]** When $5.1\text{ g}$ of solid $\text{NH}_4\text{HS}$ ($M = 51\text{ g mol}^{-1}$) is placed in a $2\text{ L}$ evacuated flask at $27^\circ\text{C}$, $20\%$ decomposes into gaseous $\text{NH}_3$ and $\text{H}_2\text{S}$. Using $R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$, $K_p$ equals $x \times 10^{-2}\text{ atm}^2$, where integer $x$ is:
    a) $3$
    b) $6$
    c) $12$
    d) $25$

17. **[JEE Main 2021 Jul — 20 Jul Shift 2]** A solution contains $0.1\text{ M Cl}^-$ and $0.001\text{ M CrO}_4^{2-}$. Solid $\text{AgNO}_3$ is gradually added (no volume change). Given $K_{sp}(\text{AgCl}) = 1.7 \times 10^{-10}\text{ M}^2$ and $K_{sp}(\text{Ag}_2\text{CrO}_4) = 1.9 \times 10^{-12}\text{ M}^3$, choose the correct statement:
    a) $\text{AgCl}$ precipitates first because its $K_{sp}$ is high
    b) $\text{Ag}_2\text{CrO}_4$ precipitates first because its $K_{sp}$ is low
    c) $\text{Ag}_2\text{CrO}_4$ precipitates first because the amount of $\text{Ag}^+$ needed is low
    d) $\text{AgCl}$ precipitates first because the amount of $\text{Ag}^+$ needed is low

18. **[JEE Main 2021 Mar — 16 Mar Shift 1]** For $A(g) \rightleftharpoons B(g)$ at $495\text{ K}$, $\Delta_r G^\circ = -9.478\text{ kJ mol}^{-1}$ ($R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$, $\ln 10 = 2.303$). Starting with $22\text{ mmol}$ of $A$, the equilibrium amount of $B$ (nearest integer) is:
    a) $10\text{ mmol}$
    b) $18\text{ mmol}$
    c) $20\text{ mmol}$
    d) $21\text{ mmol}$

19. **[JEE Main 2021 Mar — 17 Mar Shift 1]** $0.01\text{ mol}$ of a weak acid $\text{HA}$ ($K_a = 2.0 \times 10^{-6}$) is dissolved in $1.0\text{ L}$ of $0.1\text{ M HCl}$ (no volume change; $\alpha \ll 1$). The degree of dissociation $\alpha$ of $\text{HA}$ is $k \times 10^{-5}$, where integer $k$ is:
    a) $1$
    b) $2$
    c) $4$
    d) $20$

20. **[JEE Main 2021 Feb — 24 Feb Shift 2]** Given $K_{sp}(\text{PbI}_2) = 8.0 \times 10^{-9}$ and $\sqrt{2} = 1.41$, the molar solubility of $\text{PbI}_2$ in $0.1\text{ M Pb(NO}_3)_2$ is $x \times 10^{-6}\text{ mol L}^{-1}$, where nearest integer $x$ is:
    a) $71$
    b) $100$
    c) $141$
    d) $282$

21. **[Practice]** Which of the following equilibria represents a **gas-in-liquid physical equilibrium** governed by Henry's law?
    a) $\text{I}_2(s) \rightleftharpoons \text{I}_2(g)$
    b) $\text{CO}_2(g) \rightleftharpoons \text{CO}_2(\text{dissolved in soda})$
    c) $\text{Ice}(s) \rightleftharpoons \text{Water}(l)$
    d) $\text{NaCl}(s) \rightleftharpoons \text{NaCl}(aq)$

22. **[Practice]** For a gas dissociating as $A(g) \rightleftharpoons 2B(g)$, the initial vapor density is $D = 46$ and observed equilibrium vapor density is $d = 30.67$. The degree of dissociation $\alpha$ is closest to:
    a) $0.25$
    b) $0.50$
    c) $0.67$
    d) $0.75$

23. **[Practice]** What are the units of $K_p$ for the Haber process $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$?
    a) $\text{atm}^2$
    b) $\text{atm}^{-2}$
    c) $\text{atm}^{-1}$
    d) Dimensionless

24. **[Practice]** Given $\text{A} \rightleftharpoons \text{B}$ ($K = 0.25$), what is the equilibrium constant for $2\text{B} \rightleftharpoons 2\text{A}$?
    a) $0.0625$
    b) $4$
    c) $8$
    d) $16$

25. **[Practice]** In the reaction $2\text{HI}(g) \rightleftharpoons \text{H}_2(g) + \text{I}_2(g)$, adding helium gas at **constant pressure** will:
    a) Shift the reaction forward
    b) Shift the reaction backward
    c) Leave equilibrium composition unchanged
    d) Increase $K_p$

26. **[Practice]** Which statement correctly describes the **Arrhenius** vs. **Brønsted–Lowry** vs. **Lewis** classification of $\text{AlCl}_3$?
    a) Arrhenius acid only
    b) Brønsted–Lowry acid only
    c) Lewis acid (not Arrhenius or Brønsted acid)
    d) Lewis base

27. **[Practice]** What is the conjugate **acid** of the hydrogen phosphate ion $\text{HPO}_4^{2-}$?
    a) $\text{PO}_4^{3-}$
    b) $\text{H}_2\text{PO}_4^-$
    c) $\text{H}_3\text{PO}_4$
    d) $\text{OH}^-$

28. **[Practice]** Which species is **amphiprotic** (can act as both a Brønsted–Lowry acid and base)?
    a) $\text{Cl}^-$
    b) $\text{CO}_3^{2-}$
    c) $\text{HCO}_3^-$
    d) $\text{NH}_4^+$

29. **[Practice]** Calculate the pH of a $0.004\text{ M HNO}_3$ solution at $298\text{ K}$. ($\log 2 = 0.30$.)
    a) $2.40$
    b) $2.60$
    c) $3.40$
    d) $3.60$

30. **[Practice]** At $90^\circ\text{C}$, pure water has $K_w = 10^{-12}\text{ M}^2$. Pure water at $90^\circ\text{C}$ is:
    a) Acidic with $\text{pH} = 6$
    b) Neutral with $\text{pH} = 6$
    c) Basic with $\text{pH} = 8$
    d) Neutral with $\text{pH} = 7$

31. **[Practice]** A $0.01\text{ M}$ aqueous solution of a weak monoprotic acid $\text{HA}$ is $1\%$ ionized ($\alpha = 0.01$). Its $pK_a$ is:
    a) $4$
    b) $5$
    c) $6$
    d) $7$

32. **[Practice]** For a $0.1\text{ M H}_2\text{S}$ solution ($K_{a1} = 1.0 \times 10^{-7}$, $K_{a2} = 1.0 \times 10^{-14}$), the concentration of $\text{S}^{2-}$ ions is approximately:
    a) $1.0 \times 10^{-4}\text{ M}$
    b) $1.0 \times 10^{-7}\text{ M}$
    c) $1.0 \times 10^{-14}\text{ M}$
    d) $1.0 \times 10^{-21}\text{ M}$

33. **[Practice]** Calculate the pH of a solution formed by mixing $100\text{ mL}$ of $0.1\text{ M HCl}$ and $100\text{ mL}$ of $0.05\text{ M Ba(OH)}_2$ at $298\text{ K}$.
    a) $1.0$
    b) $2.0$
    c) $7.0$
    d) $12.0$

34. **[Practice]** Which aqueous salt solution has the **highest pH** (assuming equal $0.1\text{ M}$ concentrations at $298\text{ K}$)?
    a) $\text{NH}_4\text{Cl}$
    b) $\text{NaCl}$
    c) $\text{CH}_3\text{COONH}_4$ ($pK_a = pK_b$)
    d) $\text{NaCN}$ ($pK_a(\text{HCN}) = 9.2$)

35. **[Practice]** Calculate the pH of a $0.1\text{ M NH}_4\text{Cl}$ solution at $298\text{ K}$, given $pK_b(\text{NH}_4\text{OH}) = 4.76$.
    a) $5.12$
    b) $5.62$
    c) $8.88$
    d) $9.24$

36. **[Practice]** An acidic buffer contains $0.2\text{ M}$ formic acid ($pK_a = 3.75$) and $0.02\text{ M}$ sodium formate. Its pH is:
    a) $2.75$
    b) $3.75$
    c) $4.75$
    d) $5.75$

37. **[Practice]** Which indicator is best suited for titrating a **strong acid ($\text{HCl}$)** against a **weak base ($\text{NH}_4\text{OH}$)**?
    a) Phenolphthalein ($\text{pH } 8.2\text{–}10.0$)
    b) Methyl orange ($\text{pH } 3.2\text{–}4.4$)
    c) Neither works
    d) Both change at $\text{pH } 7$

38. **[Practice]** The solubility of $\text{AgBr}$ in pure water at $298\text{ K}$ is $7.0 \times 10^{-7}\text{ M}$. What is its $K_{sp}$?
    a) $7.0 \times 10^{-7}$
    b) $4.9 \times 10^{-13}$
    c) $1.4 \times 10^{-12}$
    d) $1.96 \times 10^{-18}$

39. **[Practice]** What is the molar solubility of $\text{Fe(OH)}_3$ ($K_{sp} = 2.7 \times 10^{-39}$) in a buffer maintained at $\text{pH} = 11.0$?
    a) $2.7 \times 10^{-30}\text{ M}$
    b) $2.7 \times 10^{-33}\text{ M}$
    c) $2.7 \times 10^{-36}\text{ M}$
    d) $1.0 \times 10^{-10}\text{ M}$

40. **[Practice]** If $K_p$ for an endothermic reaction doubles when temperature is raised from $T_1$ to $T_2$ ($T_2 > T_1$), which statement about $\Delta H^\circ$ and the equilibrium shift is correct?
    a) $\Delta H^\circ < 0$; shifts backward
    b) $\Delta H^\circ > 0$; shifts forward
    c) $\Delta H^\circ = 0$; no shift
    d) Catalyst lowered $T_2$

### Answer Key
1. b
2. b
3. b
4. b
5. b
6. b
7. c
8. c
9. d
10. a
11. b
12. c
13. c
14. b
15. b
16. b
17. d
18. c
19. b
20. c
21. b
22. b
23. b
24. d
25. c
26. c
27. b
28. c
29. a
30. b
31. c
32. c
33. c
34. d
35. a
36. a
37. b
38. b
39. a
40. b

### Detailed Explanations
1. **b:** $\Delta G^\circ = 2(-50.832) - (-100.00) = -1.664\text{ kJ mol}^{-1} = -1664\text{ J mol}^{-1}$. Using $\Delta G^\circ = -RT\ln K_p$: $\ln K_p = \dfrac{1664}{8 \times 300} = 0.6933 \approx \ln 2 \implies K_p = 2$. At $P_T = 1\text{ bar}$: $K_p = \dfrac{4\alpha^2}{1 - \alpha^2} = 2 \implies 2\alpha^2 = 1 - \alpha^2 \implies \alpha^2 = \frac{1}{3} = 33.3 \times 10^{-2} \implies x = 33$.
2. **b:** Initial $K_c = \dfrac{9^2}{3 \times 3} = 9$. After adding $10\text{ mol } Z$, moles are $(3, 3, 19)$, $Q_c = \dfrac{361}{9} > 9 \implies$ shifts backward. Set $\dfrac{(19 - 2x)^2}{(3 + x)^2} = 9 \implies \dfrac{19 - 2x}{3 + x} = 3 \implies 19 - 2x = 9 + 3x \implies 5x = 10 \implies x = 2$. New moles of $Z = 19 - 2(2) = 15\text{ mol}$.
3. **b:** Total moles at equilibrium: $n_T = \dfrac{PV}{RT} = \dfrac{5 \times 2}{0.08 \times 500} = \dfrac{10}{40} = 0.25\text{ mol}$. Equilibrium moles: $\text{CO} = 0.1 - 0.04 = 0.06$, $\text{CH}_3\text{OH} = 0.04$, so $\text{H}_2 = 0.25 - 0.10 = 0.15\text{ mol}$. Since $RT/V = 40/2 = 20$: $P_{\text{CO}} = 1.2\text{ bar}$, $P_{\text{H}_2} = 3.0\text{ bar}$, $P_{\text{CH}_3\text{OH}} = 0.8\text{ bar}$. Thus $K_p = \dfrac{0.8}{1.2 \times 3.0^2} = \dfrac{0.8}{10.8} = 0.0741 = 74 \times 10^{-3}\text{ bar}^{-2} \implies k = 74$.
4. **b:** $\text{pH} = 10 \implies \text{pOH} = 4 \implies [\text{OH}^-] = 10^{-4}\text{ M}$. In $1\text{ L}$, $n_{\text{OH}^-} = 10^{-4}\text{ mol} \implies n_{\text{Mg(OH)}_2} = 5 \times 10^{-5}\text{ mol}$. Mass $= 5 \times 10^{-5} \times 58 = 2.9 \times 10^{-3}\text{ g} = 2.9\text{ mg} \approx 3\text{ mg}$.
5. **b:** For $1\text{ mol H}_2\text{O}$, eq moles: $1-\alpha$, $\alpha$, $\alpha/2$; $n_T \approx 1$ (since $\alpha \ll 1$). At $P_T = 1\text{ bar}$: $K_p \approx \dfrac{\alpha (\alpha/2)^{1/2}}{1} = \dfrac{\alpha^{3/2}}{\sqrt{2}} = 8.0 \times 10^{-3}$. Thus $\alpha^{3/2} = 8\sqrt{2} \times 10^{-3} \implies \alpha^3 = 128 \times 10^{-6} \implies \alpha = (128)^{1/3} \times 10^{-2} = 5.04 \times 10^{-2} \implies k = 5$.
6. **b:** Identical stoichiometry to Q5: $K_p \approx \dfrac{x (x/2)^{1/2}}{1} p^{1/2} = \dfrac{x^{3/2} p^{1/2}}{\sqrt{2}}$. Squaring gives $K_p^2 = \dfrac{x^3 p}{2} \implies x^3 = \dfrac{2K_p^2}{p} \implies x = \left(\dfrac{2K_p^2}{p}\right)^{1/3}$.
7. **c:** $\text{pH} = 9 \implies \text{pOH} = 5 \implies [\text{OH}^-] = 10^{-5}\text{ M}$. With $C = 1\text{ mM} = 10^{-3}\text{ M}$: $K_b = \dfrac{[\text{OH}^-]^2}{C} = \dfrac{(10^{-5})^2}{10^{-3}} = 10^{-7} \implies x = 7$.
8. **c:** $\text{Cr(OH)}_3(s) \rightleftharpoons \text{Cr}^{3+} + 3\text{OH}^-$. $K_{sp} = s(3s)^3 = 27s^4 \implies s = \left(\dfrac{1.6 \times 10^{-30}}{27}\right)^{1/4}$.
9. **d:** Reversing inverts $K_c$ and doubling squares it: $K_c' = \left(\dfrac{1}{4.9 \times 10^{-2}}\right)^2 = (20.41)^2 = 416.5 \approx 416$.
10. **a:** $K_{sp} = [A^{2+}][B^-]^2 = (1.2 \times 10^{-4})(2.4 \times 10^{-4})^2 = 1.2 \times 5.76 \times 10^{-12} = 6.91 \times 10^{-12}$.
11. **b:** $\Delta n_g = 2 - 1 = +1$. $RT = 0.082 \times 300 = 24.6$. $K_c = \dfrac{K_p}{RT} = \dfrac{0.492}{24.6} = 0.02 = 2 \times 10^{-2} \implies k = 2$.
12. **c:** $K_c = \dfrac{[\text{NH}_3]^2}{[\text{N}_2][\text{H}_2]^3} = \dfrac{(1.5 \times 10^{-2})^2}{(2 \times 10^{-2})(3 \times 10^{-2})^3} = \dfrac{2.25 \times 10^{-4}}{54 \times 10^{-8}} = \dfrac{22500}{54} = 416.7 \approx 417$.
13. **c:** At onset, $[\text{Mg}^{2+}][\text{OH}^-]^2 = K_{sp} \implies (0.10)[\text{OH}^-]^2 = 10^{-11} \implies [\text{OH}^-] = 10^{-5}\text{ M} \implies \text{pOH} = 5 \implies \text{pH} = 9$.
14. **b:** Eq moles: $\text{CO} = 0.6$, $\text{H}_2\text{O} = 0.6$, $\text{CO}_2 = 0.4$, $\text{H}_2 = 0.4$ ($\Delta n_g = 0$, $V$ cancels!). $K_c = \dfrac{0.4 \times 0.4}{0.6 \times 0.6} = \dfrac{4}{9} = 0.444 \implies K_c \times 10^2 = 44$.
15. **b:** $\text{mmol CH}_3\text{COOH} = 50 \times 0.1 = 5$; $\text{mmol NaOH} = 20 \times 0.1 = 2$. Left: $3\text{ mmol}$ acid + $2\text{ mmol}$ salt. $\text{pH} = 4.76 + \log(2/3) = 4.76 + 0.30 - 0.48 = 4.58 = 458 \times 10^{-2} \implies k = 458$.
16. **b:** Initial moles $\text{NH}_4\text{HS} = 5.1/51 = 0.1\text{ mol}$. Decomposed $= 20\% = 0.02\text{ mol}$, so $n_{\text{NH}_3} = n_{\text{H}_2\text{S}} = 0.02\text{ mol}$ at $T = 300\text{ K}, V = 2\text{ L}$. $P_i = \dfrac{0.02 \times 0.082 \times 300}{2} = 0.246\text{ atm}$. $K_p = (0.246)^2 = 0.0605 = 6.05 \times 10^{-2}\text{ atm}^2 \implies x = 6$.
17. **d:** $[\text{Ag}^+]$ needed for $\text{AgCl} = \dfrac{1.7 \times 10^{-10}}{0.1} = 1.7 \times 10^{-9}\text{ M}$. $[\text{Ag}^+]$ needed for $\text{Ag}_2\text{CrO}_4 = \sqrt{\dfrac{1.9 \times 10^{-12}}{10^{-3}}} = 4.36 \times 10^{-5}\text{ M}$. $\text{AgCl}$ needs far less $\text{Ag}^+$, so it precipitates first!
18. **c:** $\Delta_r G^\circ = -9478\text{ J mol}^{-1}$. $\ln K = \dfrac{9478}{8.314 \times 495} = \dfrac{9478}{4115.43} = 2.303 = \ln 10 \implies K = 10$. Then $\dfrac{x}{22 - x} = 10 \implies 11x = 220 \implies x = 20\text{ mmol}$.
19. **b:** In $0.1\text{ M HCl}$, $[\text{H}^+] \approx 0.1\text{ M}$. Using $\alpha \approx \dfrac{K_a}{C_s} = \dfrac{2.0 \times 10^{-6}}{0.1} = 2.0 \times 10^{-5} \implies k = 2$.
20. **c:** In $0.1\text{ M Pb(NO}_3)_2$, $[\text{Pb}^{2+}] = 0.1 + s \approx 0.1\text{ M}$ and $[\text{I}^-] = 2s$. Thus $0.1(2s)^2 = 8.0 \times 10^{-9} \implies 0.4s^2 = 8.0 \times 10^{-9} \implies s^2 = 2.0 \times 10^{-8} \implies s = 1.41 \times 10^{-4}\text{ M} = 141 \times 10^{-6}\text{ mol L}^{-1} \implies x = 141$.
21. **b:** $\text{CO}_2$ gas dissolving in liquid soda obeys Henry's law ($p = K_H x$). (a) is solid–gas, (c) is solid–liquid, (d) is solid-in-liquid.
22. **b:** $n = 2$ gas moles per mole of $A$. $\alpha = \dfrac{D - d}{(n - 1)d} = \dfrac{46 - 30.67}{(2 - 1)(30.67)} = \dfrac{15.33}{30.67} = 0.50$.
23. **b:** $\Delta n_g = 2 - (1 + 3) = -2$. Units of $K_p$ are $\text{atm}^{\Delta n_g} = \text{atm}^{-2}$.
24. **d:** Reversing gives $1/0.25 = 4$; doubling squares it: $4^2 = 16$.
25. **c:** $\Delta n_g = (1 + 1) - 2 = 0$, so even at constant pressure, adding inert He causes zero shift in equilibrium composition!
26. **c:** $\text{AlCl}_3$ has an incomplete octet (empty $3p$ orbital) and accepts an electron pair—it is a Lewis acid, with no $\text{H}^+$ to donate.
27. **b:** Conjugate **acid** means add **one $\text{H}^+$**: $\text{HPO}_4^{2-} + \text{H}^+ \to \text{H}_2\text{PO}_4^-$.
28. **c:** $\text{HCO}_3^-$ can donate $\text{H}^+$ (to form $\text{CO}_3^{2-}$) OR accept $\text{H}^+$ (to form $\text{H}_2\text{CO}_3$).
29. **a:** Strong acid: $[\text{H}^+] = 4 \times 10^{-3}\text{ M}$. $\text{pH} = 3 - \log 4 = 3 - 2(0.30) = 3 - 0.60 = 2.40$.
30. **b:** Pure water always has $[\text{H}^+] = [\text{OH}^-] = \sqrt{10^{-12}} = 10^{-6}\text{ M}$, so it is **neutral** with $\text{pH} = 6$!
31. **c:** $K_a \approx C\alpha^2 = (10^{-2})(10^{-2})^2 = 10^{-6} \implies pK_a = -\log(10^{-6}) = 6$.
32. **c:** Diprotic acid shortcut (since $K_{a1} \gg K_{a2}$): $[\text{S}^{2-}] \approx K_{a2} = 1.0 \times 10^{-14}\text{ M}$.
33. **c:** $\text{mmol H}^+ = 100 \times 0.1 = 10$; $\text{mmol OH}^- = 100 \times (2 \times 0.05) = 10$ (factor of 2 for $\text{Ba(OH)}_2$!). Exact neutralization $\implies \text{pH} = 7.0$!
34. **d:** $\text{NH}_4\text{Cl}$ is acidic; $\text{NaCl}$ and $\text{CH}_3\text{COONH}_4$ ($pK_a = pK_b$) are neutral ($\text{pH}=7$); $\text{NaCN}$ is WA + SB (**basic**, $\text{pH} = 7 + \frac{1}{2}(9.2 - 1) = 11.1$!).
35. **a:** SA + WB salt: $\text{pH} = 7 - \frac{1}{2}(pK_b + \log C) = 7 - \frac{1}{2}(4.76 + (-1)) = 7 - 1.88 = 5.12$.
36. **a:** $\text{pH} = pK_a + \log\!\left(\dfrac{[\text{Salt}]}{[\text{Acid}]}\right) = 3.75 + \log\!\left(\dfrac{0.02}{0.2}\right) = 3.75 + \log(10^{-1}) = 3.75 - 1 = 2.75$.
37. **b:** SA vs. WB produces an acidic salt ($\text{NH}_4\text{Cl}$) at equivalence ($\text{pH} < 7$), so methyl orange ($\text{pH } 3.2\text{–}4.4$) matches the sharp jump!
38. **b:** $1:1$ salt: $K_{sp} = s^2 = (7.0 \times 10^{-7})^2 = 49 \times 10^{-14} = 4.9 \times 10^{-13}$.
39. **a:** At $\text{pH} = 11$, $\text{pOH} = 3 \implies [\text{OH}^-] = 10^{-3}\text{ M}$. $K_{sp} = s'(10^{-3})^3 = 2.7 \times 10^{-39} \implies s' = 2.7 \times 10^{-30}\text{ M}$.
40. **b:** By the van 't Hoff equation, $K_2 > K_1$ when $T_2 > T_1$ implies $\Delta H^\circ > 0$ (endothermic), meaning heating shifts equilibrium forward toward products!
