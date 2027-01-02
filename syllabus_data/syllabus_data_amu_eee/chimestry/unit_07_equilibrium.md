# Unit 07: Equilibrium (Class 11)

## Complete List of AMUEEE Topics

- **Topic 7.1: Physical and Chemical Equilibrium, $K_p$/$K_c$ and Le Chatelier's Principle** — Physical equilibrium (solid–liquid, liquid–gas, solid–gas, dissolution of solids and gases/Henry's law); chemical equilibrium and its dynamic nature; reversible vs irreversible reactions; Law of Mass Action and equilibrium constants ($K_c$, $K_p$); units and relation $K_p = K_c(RT)^{\Delta n_g}$; manipulating equilibrium equations (reversing, multiplying, adding); reaction quotient ($Q$) vs equilibrium constant ($K$) and predicting direction; degree of dissociation ($\alpha$) and vapor density; Le Chatelier's principle (effect of concentration, pressure/volume, temperature, inert gas, and catalyst).
- **Topic 7.2: Acids, Bases, Electrolytes, Degree of Ionization, Polybasic Acids and pH** — Strong and weak electrolytes; Arrhenius, Bronsted–Lowry (conjugate acid–base pairs, amphoterism), and Lewis concepts of acids and bases; ionic product of water ($K_w$) and temperature effect; Ostwald's dilution law and degree of ionization ($\alpha$); ionization constants ($K_a$, $K_b$, $\text{p}K_a$, $\text{p}K_b$); polybasic (diprotic and triprotic) acids ($K_{a1} \gg K_{a2} \gg K_{a3}$); factors affecting acid and base strength; pH and pOH scale, $\log$ shortcuts, and pH calculations for strong acids/bases, very dilute solutions, weak acids/bases, dilution, and acid–base mixing.
- **Topic 7.3: Salt Hydrolysis, Buffer Solutions, Henderson Equation, Common Ion Effect and Solubility Product ($K_{sp}$)** — Four types of salt hydrolysis (SA+SB, SA+WB, WA+SB, WA+WB), hydrolysis constant ($K_h$), degree of hydrolysis ($h$), and pH formulas; acidic and basic buffer solutions (including blood buffer); Henderson–Hasselbalch equation and buffer capacity; acid–base indicators (phenolphthalein, methyl orange) and titration curve matching; common ion effect; solubility product ($K_{sp}$), relation with molar solubility ($s$) for various salt types, common ion and pH effect on solubility, and precipitation condition ($Q_{sp}$ vs $K_{sp}$, selective precipitation).

---

## Topic 7.1: Physical and Chemical Equilibrium, $K_p$/$K_c$ and Le Chatelier's Principle

#### 1. Ground-Zero Foundation

Suppose you have never studied equilibrium before. Let's build every piece from zero:

- **Reversible vs Irreversible Reactions:**
  - An **irreversible reaction** goes only one way ($\longrightarrow$), like burning paper into ash: you cannot turn ash and smoke back into a fresh notebook page.
  - A **reversible reaction** goes **both ways** ($\rightleftharpoons$): reactants turn into products (the **forward reaction**) *and* products turn back into reactants (the **reverse/backward reaction**). Example: nitrogen and hydrogen forming ammonia inside a closed vessel:
    $$\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$$
- **What Does "Dynamic Equilibrium" Mean?**
  - When a reversible reaction starts with only reactants, the forward rate ($r_f$) is high and the reverse rate ($r_r$) is zero.
  - As products pile up, $r_f$ slows down (fewer reactants left) and $r_r$ speeds up (more products collide).
  - Eventually, **$r_f = r_r$**. That state is **chemical equilibrium**.
  - **Crucial truth:** *The reaction does NOT stop!* Both directions keep running at the exact same speed, so net concentrations look frozen on the outside — just like running up a downward escalator at the same speed it moves down. That is why it is called **dynamic** equilibrium.
  - **Wait — are reactant and product concentrations equal at equilibrium?** **NO!** *Rates* are equal ($r_f = r_r$). Concentrations simply become **constant** (they might be $1\text{ M}$ vs $99\text{ M}$, or $0.5\text{ M}$ vs $0.375\text{ M}$).
- **Physical Equilibrium (No New Substance Formed):**
  When two physical states or phases exchange molecules at equal rates inside a **closed container**:
  - **Solid $\rightleftharpoons$ Liquid:** e.g., $\text{H}_2\text{O}(s) \rightleftharpoons \text{H}_2\text{O}(l)$ at $0^\circ\text{C}$, $1\text{ atm}$. Melting rate = freezing rate. Mass of ice and water stay constant. (Since ice is less dense than liquid water, increasing pressure lowers the melting point and shifts equilibrium toward liquid!)
  - **Liquid $\rightleftharpoons$ Gas:** e.g., $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$ in a sealed bottle. Evaporation rate = condensation rate. The equilibrium pressure of vapor is constant at a given temperature (**equilibrium vapor pressure**).
  - **Solid $\rightleftharpoons$ Gas (Sublimation):** e.g., $\text{I}_2(s) \rightleftharpoons \text{I}_2(g)$ or camphor in a sealed jar.
  - **Solid in Liquid (Dissolution):** At saturation, rate of dissolving = rate of crystallizing (dynamic, even though total dissolved mass is constant).
  - **Gas in Liquid (Henry's Law):** Like $\text{CO}_2$ inside a sealed soda bottle. Mass of dissolved gas is directly proportional to its pressure above the liquid: $P = K_H x$ (higher pressure pushes more gas in; higher temperature drives gas out!).
- **Law of Mass Action & Equilibrium Constant ($K_c$ and $K_p$):**
  For a balanced reversible reaction at constant temperature:
  $$a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$$
  - **Active mass** means molar concentration (mol/L) for gases/aqueous species, or partial pressure (atm/bar) for gases.
  - **Pure solids $(s)$ and pure liquids $(l)$ have constant concentration (taken as activity $= 1$), so they are NEVER written in $K_c$ or $K_p$!**
  - **Concentration equilibrium constant ($K_c$):**
    $$K_c = \frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b} \quad (\text{equilibrium concentrations only!})$$
  - **Pressure equilibrium constant ($K_p$):** written using partial pressures of **gaseous species only**:
    $$K_p = \frac{(P_{\text{C}})^c(P_{\text{D}})^d}{(P_{\text{A}})^a(P_{\text{B}})^b}$$
  - **Golden Link Between $K_p$ and $K_c$:**
    Since $P_i = [i]RT$ for ideal gases:
    $$K_p = K_c(RT)^{\Delta n_g}$$
    where **$\Delta n_g = (\text{total moles of gaseous products}) - (\text{total moles of gaseous reactants})$**, $R = 0.0821\text{ L}\cdot\text{atm K}^{-1}\text{mol}^{-1}$ (or $0.0831\text{ L}\cdot\text{bar K}^{-1}\text{mol}^{-1}$), and $T$ is **always in Kelvin**!
  - **Units:** $K_c$ has units $(\text{mol L}^{-1})^{\Delta n_g}$; $K_p$ has units $(\text{atm})^{\Delta n_g}$ (or dimensionless in strict thermodynamic activity form).
  - **Temperature is the ONLY thing that changes the numerical value of $K$!** Changing pressure, volume, concentration, or adding a catalyst never changes $K$!
- **Reaction Quotient ($Q$):**
  Plug in the *current* (not necessarily equilibrium) concentrations into the exact same products-over-reactants ratio to get $Q_c$ (or $Q_p$):
  - If **$Q < K$:** Too few products! Reaction shifts **forward (left $\to$ right)** until $Q$ climbs to $K$.
  - If **$Q = K$:** System is **at equilibrium**! No net shift.
  - If **$Q > K$:** Too many products! Reaction shifts **backward (right $\to$ left)** until $Q$ drops to $K$.
- **Le Chatelier's Principle (The "Stubborn System" Rule):**
  If you disturb a system at equilibrium (by changing concentration, pressure, volume, or temperature), the system shifts in the direction that **partially cancels (undoes)** your disturbance!

#### 2. Everyday Intuition

- **Running up a downward escalator:** You take $2$ steps up per second; the escalator drops $2$ steps per second. People watching from the side see you frozen at one spot — just like constant concentrations at dynamic equilibrium!
- **Sealed fizz bottle:** Open a chilled soda bottle and hear *pssst!* High $\text{CO}_2$ pressure above the liquid kept lots of $\text{CO}_2$ dissolved ($\text{CO}_2(g) \rightleftharpoons \text{CO}_2(aq)$). Opening the cap drops the pressure; by Le Chatelier's principle, equilibrium shifts left toward gas, making bubbles rush out! Leave it warm and it goes flat faster because gas solubility drops at higher $T$.
- **Shopkeeper balancing inventory:** Imagine $Q$ is your current ratio of apples to oranges on display, and $K$ is your target ideal ratio. Too few apples ($Q < K$)? Make more apples (shift right). Too many apples ($Q > K$)? Turn apples back into oranges (shift left).
- **Crowded bus (pressure change):** If a container gets squeezed (volume shrinks, pressure jumps up), the gases feel crowded — so equilibrium shifts toward the side with **fewer moles of gas** to relieve the crowding!

#### 3. Step-by-Step Concept Mechanism

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 330" width="820" height="330" role="img" aria-label="Rate versus time graph reaching dynamic equilibrium and Q versus K seesaw showing reaction shift direction">
  <defs>
    <marker id="u07t1-arr-dark" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#334155"/>
    </marker>
    <marker id="u07t1-arr-blue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/>
    </marker>
    <marker id="u07t1-arr-red" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
    <marker id="u07t1-arr-green" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="820" height="330" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">Dynamic Equilibrium: Equal Rates (Not Equal Concentrations) &amp; Q vs K Seesaw</text>

  <!-- Left Panel: Rate vs Time -->
  <rect x="24" y="46" width="380" height="262" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="214" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">1. Rate vs Time Graph (Dynamic State)</text>

  <!-- Axes -->
  <line x1="68" y1="254" x2="378" y2="254" stroke="#334155" stroke-width="2" marker-end="url(#u07t1-arr-dark)"/>
  <line x1="68" y1="254" x2="68" y2="90" stroke="#334155" stroke-width="2" marker-end="url(#u07t1-arr-dark)"/>
  <text x="225" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#334155">Time (t)</text>
  <text x="44" y="172" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#334155" transform="rotate(-90 44 172)">Reaction Rate</text>

  <!-- Equilibrium zone shading -->
  <rect x="234" y="96" width="136" height="157" fill="#ecfdf5" opacity="0.65"/>
  <line x1="234" y1="96" x2="234" y2="254" stroke="#059669" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="302" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#065f46">EQUILIBRIUM</text>
  <text x="302" y="128" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#047857">r_f = r_r &gt; 0</text>
  <text x="234" y="268" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#059669">t_eq</text>

  <!-- Forward rate curve -->
  <path d="M 68,108 Q 130,174 234,178 L 368,178" fill="none" stroke="#2563eb" stroke-width="3"/>
  <text x="118" y="118" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#2563eb">Forward (r_f)</text>
  <text x="118" y="131" font-family="Arial, sans-serif" font-size="9.5" fill="#1d4ed8">starts high, falls</text>

  <!-- Reverse rate curve -->
  <path d="M 68,254 Q 130,188 234,182 L 368,182" fill="none" stroke="#dc2626" stroke-width="3"/>
  <text x="122" y="226" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">Reverse (r_r)</text>
  <text x="122" y="239" font-family="Arial, sans-serif" font-size="9.5" fill="#b91c1c">starts 0, rises</text>

  <!-- Equal rates label -->
  <text x="302" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#0f172a">Rates merge (equal)</text>
  <text x="214" y="295" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">Concentrations stay constant, NOT necessarily equal!</text>

  <!-- Right Panel: Q vs K Seesaw -->
  <rect x="420" y="46" width="376" height="262" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="608" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">2. Q vs K Seesaw (Direction Predictor)</text>

  <!-- Case A: Q < K -->
  <rect x="440" y="84" width="336" height="62" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <polygon points="562,138 552,126 572,126" fill="#1e40af"/>
  <line x1="478" y1="132" x2="646" y2="112" stroke="#1e3a8a" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="490" cy="121" r="10" fill="#2563eb"/>
  <text x="490" y="125" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#ffffff">R</text>
  <circle cx="634" cy="103" r="10" fill="#60a5fa"/>
  <text x="634" y="107" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#ffffff">P</text>
  <text x="714" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1d4ed8">Q &lt; K</text>
  <line x1="670" y1="118" x2="754" y2="118" stroke="#2563eb" stroke-width="2.5" marker-end="url(#u07t1-arr-blue)"/>
  <text x="714" y="135" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#1e40af">Shift FORWARD</text>

  <!-- Case B: Q = K -->
  <rect x="440" y="156" width="336" height="62" rx="6" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.2"/>
  <polygon points="562,210 552,198 572,198" fill="#047857"/>
  <line x1="478" y1="194" x2="646" y2="194" stroke="#065f46" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="490" cy="184" r="10" fill="#059669"/>
  <text x="490" y="188" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#ffffff">R</text>
  <circle cx="634" cy="184" r="10" fill="#059669"/>
  <text x="634" y="188" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#ffffff">P</text>
  <text x="714" y="178" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#047857">Q = K</text>
  <text x="714" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#065f46">⇌ BALANCED</text>
  <text x="714" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#047857">No net shift</text>

  <!-- Case C: Q > K -->
  <rect x="440" y="228" width="336" height="62" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
  <polygon points="562,282 552,270 572,270" fill="#b91c1c"/>
  <line x1="478" y1="256" x2="646" y2="276" stroke="#991b1b" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="490" cy="247" r="10" fill="#f87171"/>
  <text x="490" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#ffffff">R</text>
  <circle cx="634" cy="265" r="10" fill="#dc2626"/>
  <text x="634" y="269" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#ffffff">P</text>
  <text x="714" y="250" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#b91c1c">Q &gt; K</text>
  <line x1="754" y1="262" x2="670" y2="262" stroke="#dc2626" stroke-width="2.5" marker-end="url(#u07t1-arr-red)"/>
  <text x="714" y="279" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#991b1b">Shift REVERSE</text>

  <text x="608" y="302" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">R = Reactants, P = Products | System chases K automatically</text>
</svg>

**Step-by-step mastery of Chemical Equilibrium calculations:**

1. **Manipulating Equilibrium Constants ($K$ Rules):**
   - **Reverse the reaction:** $K' = \frac{1}{K}$
   - **Multiply coefficients by $n$:** $K' = K^n$ (halving $\implies \sqrt{K}$; doubling $\implies K^2$)
   - **Add two (or more) reactions:** $K_{\text{net}} = K_1 \times K_2 \times K_3 \cdot s$ (multiply, never add!)
2. **Connecting $K_p$ and $K_c$:**
   $$K_p = K_c(RT)^{\Delta n_g}$$
   - If $\Delta n_g = 0$ (e.g., $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$): $K_p = K_c$, dimensionless!
   - If $\Delta n_g > 0$ (e.g., $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$): $K_p > K_c$ (when $RT > 1$, i.e., $T > 12.2\text{ K}$).
   - If $\Delta n_g < 0$ (e.g., $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$): $K_p < K_c$.
   - *Heterogeneous example:* $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$ has $\Delta n_g = 1 - 0 = +1$, $K_c = [\text{CO}_2]$, and $K_p = P_{\text{CO}_2}$.
3. **ICE Table Method (Initial – Change – Equilibrium):**
   - Write the balanced equation.
   - Row **I**: initial moles (or molarity / pressure).
   - Row **C**: change in stoichiometry (e.g., $-x$, $-3x$, $+2x$, or using degree of dissociation $\alpha$: $-a\alpha$, $+a\alpha$).
   - Row **E**: $\text{I} + \text{C}$. Convert moles to molarity ($n/V$) for $K_c$, or partial pressure ($P_i = x_i P_{\text{total}}$) for $K_p$.
   - Solve for $x$ or $\alpha$. Check if $\alpha \ll 1$ (usually valid when $K$ is very small, e.g., $K/C < 10^{-3}$).
4. **Degree of Dissociation ($\alpha$) from Vapor Density:**
   For a gas dissociating as $\text{A}(g) \rightleftharpoons n\text{B}(g)$, initial vapor density is $D = \frac{M_{\text{initial}}}{2}$ and equilibrium vapor density is $d = \frac{M_{\text{mix}}}{2}$. Because total moles multiply by $[1 + (n-1)\alpha]$:
   $$\alpha = \frac{D - d}{(n - 1)d}$$
   (For $n = 2$ like $\text{PCl}_5$ or $\text{N}_2\text{O}_4$, $\alpha = \frac{D - d}{d}$!)
5. **Complete Le Chatelier's Checklist:**
   - **Adding reactant / removing product:** Shifts **forward** ($\to$). *(Adding a pure solid or liquid does NOTHING!)*
   - **Adding product / removing reactant:** Shifts **backward** ($\leftarrow$).
   - **Increasing pressure (decreasing volume):** Shifts toward **fewer moles of gas** (smaller $n_g$). No effect if $\Delta n_g = 0$.
   - **Increasing temperature:** Shifts in the **endothermic direction** ($\Delta H > 0$).
     - Endothermic ($\Delta H > 0$): $T \uparrow \implies K \uparrow$ (shifts forward).
     - Exothermic ($\Delta H < 0$): $T \uparrow \implies K \downarrow$ (shifts backward).
     - Exact link (van't Hoff equation): $\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$.
   - **Adding inert gas (e.g., Ar, He):**
     - At **constant volume ($V$)**: **No shift!** (Partial pressures and molar concentrations of reacting gases do not change!)
     - At **constant pressure ($P$)**: Volume *expands*, so partial pressures drop $\implies$ shifts toward **more moles of gas** (larger $n_g$). No effect if $\Delta n_g = 0$.
   - **Adding a catalyst:** Increases $r_f$ and $r_r$ **equally** (lowers activation energy for both). Reaches equilibrium **faster**, but **NO change** in $K$ or equilibrium composition!
6. **Physical Magnitude of $K$:**
   - $K > 10^3$: Products dominate (reaction nearly complete).
   - $K < 10^{-3}$: Reactants dominate (reaction barely proceeds).
   - $10^{-3} \le K \le 10^3$: Comparable amounts of reactants and products.

#### 4. Symbols & Conditions

- $K_c$: Concentration equilibrium constant — gases and aqueous solutes only; units $(\text{mol L}^{-1})^{\Delta n_g}$.
- $K_p$: Pressure equilibrium constant — gases only; units $(\text{atm})^{\Delta n_g}$ or $(\text{bar})^{\Delta n_g}$.
- $\Delta n_g$: $(\text{moles of gaseous products}) - (\text{moles of gaseous reactants})$ from the *balanced* equation (exclude $s$, $l$, $aq$).
- $R$: Universal gas constant — $0.0821\text{ L}\cdot\text{atm K}^{-1}\text{mol}^{-1}$ (with $P$ in atm), $0.0831\text{ L}\cdot\text{bar K}^{-1}\text{mol}^{-1}$ (with $P$ in bar), $8.314\text{ J K}^{-1}\text{mol}^{-1}$ (in $\Delta G^\circ = -RT\ln K$).
- $T$: Absolute temperature in Kelvin ($\text{K} = {}^\circ\text{C} + 273.15$).
- $Q_c, Q_p$: Reaction quotients evaluated at *any* instant (not just equilibrium).
- $\alpha$: Degree of dissociation $= \frac{\text{moles dissociated}}{\text{initial moles}}$ ($0 \le \alpha \le 1$; multiply by $100$ for percentage).
- $D, d$: Theoretical (undissociated) and observed (equilibrium) vapor density, respectively ($M = 2\times \text{VD}$).

#### 5. Common Mistakes & Traps

- **Trap 1 — Including pure solids/liquids in $K$ or Le Chatelier:** In $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$, dumping more $\text{CaCO}_3(s)$ or $\text{CaO}(s)$ does **zero** to equilibrium position or $P_{\text{CO}_2}$!
- **Trap 2 — Thinking "equal rates = equal concentrations":** Only $r_f = r_r$ is required; concentrations are constant, rarely equal.
- **Trap 3 — Adding $K$ values when adding equations:** Adding reactions **multiplies** $K$'s ($K = K_1 K_2$). (It is $\Delta G^\circ$ and $\Delta H^\circ$ that add — because $\Delta G^\circ = -RT\ln K$!)
- **Trap 4 — Forgetting the vessel volume $V$ in $K_c$:** Always plug in **molarity ($n/V$)**, not raw moles $n$ — *unless* $\Delta n_g = 0$, where $V$ cancels out!
- **Trap 5 — Confusing inert gas at constant $V$ vs constant $P$:** Constant $V$ = zero shift always. Constant $P$ = shifts toward *more* gas moles (same effect as reducing pressure!).
- **Trap 6 — Thinking a catalyst shifts equilibrium toward products:** Never! It only cuts waiting time.
- **Trap 7 — Using $^\circ\text{C}$ instead of K in $K_p = K_c(RT)^{\Delta n_g}$:** At $27^\circ\text{C}$, use $T = 300\text{ K}$, NOT $27$!
- **Trap 8 — Assuming $K_p$ always depends on $P$:** $K_p$ depends **only on $T$**. If $P$ rises in $\text{A}(g) \rightleftharpoons \text{B}(g)+\text{C}(g)$, $\alpha$ adjusts *so that* $K_p$ stays constant!

#### 6. Speed Shortcuts

- **Quick $RT$ at common exam temperatures ($R = 0.0821$):** At $300\text{ K}$ ($27^\circ\text{C}$), $RT \approx 24.63$; at $400\text{ K}$, $RT \approx 32.84$; at $500\text{ K}$, $RT \approx 41.05$. Just divide $K_p / K_c$ and match the power of $RT$!
- **Ratio $K_p / K_c = (RT)^{\Delta n_g}$:** Count gas coefficients in 2 seconds: Products $-$ Reactants.
- **When $\Delta n_g = 0$:** Ignore volume $V$ AND total pressure $P$ completely — use moles directly in $K_c$ and $K_p$!
- **Classic $\text{A}(g) \rightleftharpoons 2\text{B}(g)$ (or $\text{N}_2\text{O}_4 \rightleftharpoons 2\text{NO}_2$):** $K_p = \frac{4\alpha^2 P}{1 - \alpha^2}$; if $\alpha \ll 1$, $\alpha \propto \frac{1}{\sqrt{P}}$.
- **Classic $\text{AB}(g) \rightleftharpoons \text{A}(g) + \text{B}(g)$ (or $\text{PCl}_5 \rightleftharpoons \text{PCl}_3 + \text{Cl}_2$):** $K_p = \frac{\alpha^2 P}{1 - \alpha^2}$.
- **Reverse-and-scale shortcut:** Reversing + multiplying by $n$ gives $K_{\text{new}} = K^{-n}$ in one step!

### Solved Examples

#### Example 1: Writing $K_c$, $K_p$ and Finding $K_p$ from $K_c$ (Ground-Zero)
For the decomposition $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$ at $500\text{ K}$, $K_c = 0.04\text{ mol L}^{-1}$. Write the $K_c$ expression and calculate $K_p$ ($R = 0.082\text{ L}\cdot\text{atm K}^{-1}\text{mol}^{-1}$).

**Solution:**
1. Products over reactants (all gases):
   $$K_c = \frac{[\text{PCl}_3][\text{Cl}_2]}{[\text{PCl}_5]}$$
2. Find $\Delta n_g = (1 + 1) - 1 = +1$.
3. Apply $K_p = K_c(RT)^{\Delta n_g}$:
   $$K_p = 0.04 \times (0.082 \times 500)^1 = 0.04 \times 41 = 1.64\text{ atm}$$

#### Example 2: Manipulating Equilibrium Constants
Given at $1000\text{ K}$:
- Reaction (i): $2\text{NO}(g) + \text{O}_2(g) \rightleftharpoons 2\text{NO}_2(g)$, $K_1 = 4.0$
- Reaction (ii): $\text{NO}_2(g) \rightleftharpoons \text{NO}(g) + \frac{1}{2}\text{O}_2(g)$ — find $K_2$.

**Solution:**
1. Notice Reaction (ii) is obtained by **reversing** Reaction (i) and **multiplying by $\frac{1}{2}$** (dividing coefficients by $2$).
2. Reversing gives $\frac{1}{K_1} = \frac{1}{4.0} = 0.25$.
3. Multiplying by $\frac{1}{2}$ raises to the power $\frac{1}{2}$ (square root):
   $$K_2 = \left(\frac{1}{K_1}\right)^{1/2} = \frac{1}{\sqrt{4.0}} = 0.5$$

#### Example 3: Predicting Direction Using $Q_c$ vs $K_c$
For $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$, $K_c = 50$ at $448^\circ\text{C}$. Inside a $2\text{ L}$ flask we place $2\text{ mol}$ $\text{H}_2$, $2\text{ mol}$ $\text{I}_2$, and $10\text{ mol}$ $\text{HI}$. Which way will the reaction shift?

**Solution:**
1. Convert moles to molarity ($V = 2\text{ L}$): $[\text{H}_2] = 1\text{ M}$, $[\text{I}_2] = 1\text{ M}$, $[\text{HI}] = 5\text{ M}$.
2. Compute $Q_c$:
   $$Q_c = \frac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]} = \frac{5^2}{1 \times 1} = 25$$
3. Compare: $Q_c = 25 < K_c = 50$. Therefore, there are too few products, so the reaction shifts **forward (left to right)** to produce more $\text{HI}$.

#### Example 4: ICE Table for $\text{PCl}_5$ Dissociation (Partial Pressures)
At $2\text{ atm}$ total equilibrium pressure, $\text{PCl}_5(g)$ is $50\%$ dissociated ($\alpha = 0.5$) as $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$. Find $K_p$.

**Solution:**
1. Start with $1\text{ mol}$ $\text{PCl}_5$:
   - Equilibrium moles: $n_{\text{PCl}_5} = 1 - \alpha = 0.5$, $n_{\text{PCl}_3} = \alpha = 0.5$, $n_{\text{Cl}_2} = \alpha = 0.5$.
   - Total moles $n_T = 1 + \alpha = 1.5$.
2. Shortcut formula:
   $$K_p = \frac{\alpha^2 P}{1 - \alpha^2} = \frac{(0.5)^2 \times 2}{1 - (0.5)^2} = \frac{0.5}{0.75} = \frac{2}{3} \approx 0.67\text{ atm}$$
   *(Check via partial pressures: $P_{\text{PCl}_5} = P_{\text{PCl}_3} = P_{\text{Cl}_2} = \frac{0.5}{1.5}\times 2 = \frac{2}{3}\text{ atm}$, so $K_p = \frac{(2/3)(2/3)}{2/3} = \frac{2}{3}\text{ atm}$!)*

#### Example 5: Le Chatelier's Principle on Haber Synthesis
For $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$, $\Delta H = -92.4\text{ kJ mol}^{-1}$. Predict the effect on $\text{NH}_3$ yield of: (i) raising $P$, (ii) raising $T$, (iii) adding Ar at constant $V$, (iv) adding Fe catalyst.

**Solution:**
- **(i) Raising $P$:** Gas moles go from $4$ (left) to $2$ (right). Higher pressure shifts toward **fewer gas moles** $\implies$ **forward**, $\text{NH}_3$ yield **increases**.
- **(ii) Raising $T$:** Reaction is exothermic ($\Delta H < 0$). Raising $T$ favors the endothermic direction (reverse) $\implies$ shifts **backward**, $\text{NH}_3$ yield **decreases** (and $K_p$ drops).
- **(iii) Adding Ar at constant $V$:** Partial pressures of $\text{N}_2, \text{H}_2, \text{NH}_3$ do not change $\implies$ **no effect**.
- **(iv) Adding Fe catalyst:** Speeds up both forward and reverse rates equally $\implies$ equilibrium reached faster, **no change** in $\text{NH}_3$ yield.

### "Try These" Practice Questions

1. **[JEE Main 2026]** Consider the general reaction given below at $400\text{ K}$: $x\text{A}(g) \rightleftharpoons y\text{B}(g)$. The values of $K_p$ and $K_c$ are studied under the same temperature condition for two variations in $x$ and $y$: (i) $K_p = 85.87$ and $K_c = 2.586$ (appropriate units); (ii) $K_p = 0.862$ and $K_c = 28.62$ (appropriate units). The values of $(x, y)$ in (i) and (ii) respectively are:
a) (i) $1, 3$; (ii) $2, 1$
b) (i) $4, 1$; (ii) $4, 1$
c) (i) $3, 1$; (ii) $1, 3$
d) (i) $1, 2$; (ii) $2, 1$

2. **[JEE Main 2024]** The following reaction occurs in the blast furnace where iron ore is reduced to iron metal: $\text{Fe}_2\text{O}_3(s) + 3\text{CO}(g) \rightleftharpoons 2\text{Fe}(l) + 3\text{CO}_2(g)$. Using Le Chatelier's principle, predict which one of the following will **not** disturb the equilibrium:
a) Addition of $\text{CO}_2$
b) Removal of $\text{CO}_2$
c) Addition of $\text{Fe}_2\text{O}_3$
d) Removal of $\text{CO}$

3. **[JEE Main 2024]** The ratio $\frac{K_p}{K_c}$ for the reaction $\text{CO}(g) + \frac{1}{2}\text{O}_2(g) \rightleftharpoons \text{CO}_2(g)$ is:
a) $\frac{1}{\sqrt{RT}}$
b) $(RT)^{1/2}$
c) $RT$
d) $1$

4. **[JEE Main 2024]** For the given hypothetical reactions, the equilibrium constants are: $\text{X} \rightleftharpoons \text{Y}$ ($K_1 = 1.0$), $\text{Y} \rightleftharpoons \text{Z}$ ($K_2 = 2.0$), $\text{Z} \rightleftharpoons \text{W}$ ($K_3 = 4.0$). The equilibrium constant for the reaction $\text{X} \rightleftharpoons \text{W}$ is:
a) $6.0$
b) $12.0$
c) $7.0$
d) $8.0$

5. **[AMUEEE/JEE Pattern Practice]** In the Contact process equilibrium $2\text{SO}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{SO}_3(g)$ with $\Delta H = -196\text{ kJ mol}^{-1}$, the yield of $\text{SO}_3$ at equilibrium is favored by:
a) High temperature and low pressure
b) Low temperature and high pressure
c) High temperature and high pressure
d) Low temperature and addition of $\text{V}_2\text{O}_5$ catalyst only

6. **[Practice Question]** Which statement accurately describes a reversible chemical reaction at **dynamic equilibrium**?
a) Both forward and reverse reactions have completely stopped
b) Concentrations of reactants and products must be strictly equal
c) Rate of forward reaction equals rate of reverse reaction, and macroscopic properties stay constant
d) The equilibrium constant changes continuously with pressure

7. **[Practice Question]** For which physical equilibrium does increasing the external pressure shift the equilibrium toward the **liquid** phase (favoring melting)?
a) $\text{H}_2\text{O}(s) \rightleftharpoons \text{H}_2\text{O}(l)$
b) $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$
c) $\text{CO}_2(s) \rightleftharpoons \text{CO}_2(g)$
d) $\text{I}_2(s) \rightleftharpoons \text{I}_2(g)$

8. **[Practice Question]** What are the units of $K_c$ for the equilibrium $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$?
a) $\text{mol L}^{-1}$
b) $\text{mol}^2\text{ L}^{-2}$
c) $\text{L}^2\text{ mol}^{-2}$
d) Dimensionless

9. **[Practice Question]** For the decomposition $\text{NH}_4\text{HS}(s) \rightleftharpoons \text{NH}_3(g) + \text{H}_2\text{S}(g)$, the total equilibrium pressure is $0.6\text{ atm}$ when pure solid $\text{NH}_4\text{HS}$ decomposes in an evacuated vessel. What is $K_p$?
a) $0.09\text{ atm}^2$
b) $0.36\text{ atm}^2$
c) $0.18\text{ atm}^2$
d) $0.60\text{ atm}^2$

10. **[Practice Question]** For the reaction $\text{N}_2\text{O}_4(g) \rightleftharpoons 2\text{NO}_2(g)$ at $T$, the theoretical vapor density of $\text{N}_2\text{O}_4$ is $46$ and the equilibrium mixture has vapor density $36.8$. What is the degree of dissociation $\alpha$?
a) $0.20$
b) $0.25$
c) $0.40$
d) $0.50$

11. **[Practice Question]** For the reaction $\text{A}(g) + \text{B}(g) \rightleftharpoons 2\text{C}(g)$, $K_c = 4.0$. At a given moment in a $1\text{ L}$ flask, $[\text{A}] = 1\text{ M}$, $[\text{B}] = 1\text{ M}$, and $[\text{C}] = 3\text{ M}$. Which statement is true?
a) $Q_c = 9 > K_c$; reaction shifts backward
b) $Q_c = 3 < K_c$; reaction shifts forward
c) $Q_c = 9 > K_c$; reaction shifts forward
d) System is already at equilibrium

12. **[Practice Question]** Adding neon (an inert gas) at **constant pressure** to the equilibrium $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$ will:
a) Shift equilibrium backward toward $\text{PCl}_5$
b) Shift equilibrium forward toward $\text{PCl}_3$ and $\text{Cl}_2$
c) Cause no shift in equilibrium
d) Increase the value of $K_p$

13. **[Practice Question]** What is the equilibrium constant $K_c$ for the reaction $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$?
a) $\frac{[\text{CaO}][\text{CO}_2]}{[\text{CaCO}_3]}$
b) $[\text{CaO}][\text{CO}_2]$
c) $[\text{CO}_2]$
d) $\frac{1}{[\text{CO}_2]}$

14. **[Practice Question]** For an endothermic reversible reaction ($\Delta H^\circ > 0$), increasing the temperature causes:
a) $K$ to increase and equilibrium to shift forward
b) $K$ to decrease and equilibrium to shift backward
c) $K$ to stay constant and equilibrium to shift forward
d) $K$ to increase and equilibrium to shift backward

15. **[Practice Question]** At $300\text{ K}$, if $K_c = 2.0$ for a gas reaction with $\Delta n_g = +1$, what is the approximate value of $K_p$? (Use $R = 0.082\text{ L}\cdot\text{atm K}^{-1}\text{mol}^{-1}$.)
a) $0.081\text{ atm}$
b) $2.0\text{ atm}$
c) $24.6\text{ atm}$
d) $49.2\text{ atm}$

#### Answer Key
1. d
2. c
3. a
4. d
5. b
6. c
7. a
8. c
9. a
10. b
11. a
12. b
13. c
14. a
15. d

#### Step-by-Step Solutions
1. **d:** $K_p = K_c(RT)^{\Delta n_g}$ with $\Delta n_g = y - x$ and $RT = 0.0821 \times 400 = 32.84$. For (i): $K_p/K_c = 85.87/2.586 \approx 33.2 \approx (32.84)^1 \implies y - x = +1$, matching $(x, y) = (1, 2)$. For (ii): $K_p/K_c = 0.862/28.62 \approx 0.0301 \approx (32.84)^{-1} \implies y - x = -1$, matching $(x, y) = (2, 1)$.
2. **c:** $\text{Fe}_2\text{O}_3(s)$ is a pure solid, so its active mass is constant ($1$). Adding or removing a pure solid does not change $Q_p$ or disturb equilibrium.
3. **a:** $\Delta n_g = n_p - n_r = 1 - \left(1 + \frac{1}{2}\right) = -\frac{1}{2}$. Therefore $\frac{K_p}{K_c} = (RT)^{-1/2} = \frac{1}{\sqrt{RT}}$.
4. **d:** Adding $\text{X} \rightleftharpoons \text{Y}$, $\text{Y} \rightleftharpoons \text{Z}$, and $\text{Z} \rightleftharpoons \text{W}$ gives $\text{X} \rightleftharpoons \text{W}$. When reactions are added, equilibrium constants multiply: $K = K_1 K_2 K_3 = 1.0 \times 2.0 \times 4.0 = 8.0$.
5. **b:** $\Delta H < 0$ (exothermic), so **low temperature** shifts equilibrium right. Gas moles drop from $3$ to $2$ ($\Delta n_g = -1$), so **high pressure** also shifts equilibrium right. A catalyst ($\text{V}_2\text{O}_5$) does not alter the equilibrium yield.
6. **c:** At dynamic equilibrium, $r_f = r_r > 0$ so microscopic reactions continue, while macroscopic properties (concentration, pressure, color) remain constant.
7. **a:** Ice ($\text{H}_2\text{O}(s)$) has a larger volume (lower density) than liquid water. Higher pressure shifts equilibrium toward the **smaller volume** side, i.e., liquid water. (For options b, c, d, gases have far larger volume, so higher pressure shifts left toward solid/liquid.)
8. **c:** $\Delta n_g = 2 - (1 + 3) = -2$. Units of $K_c = (\text{mol L}^{-1})^{\Delta n_g} = (\text{mol L}^{-1})^{-2} = \text{L}^2\text{ mol}^{-2}$.
9. **a:** Equal moles of $\text{NH}_3$ and $\text{H}_2\text{S}$ form, so $P_{\text{NH}_3} = P_{\text{H}_2\text{S}} = \frac{0.6}{2} = 0.3\text{ atm}$. Solid $\text{NH}_4\text{HS}$ is excluded: $K_p = P_{\text{NH}_3} P_{\text{H}_2\text{S}} = 0.3 \times 0.3 = 0.09\text{ atm}^2$.
10. **b:** For $n = 2$, $\alpha = \frac{D - d}{(n - 1)d} = \frac{46 - 36.8}{1 \times 36.8} = \frac{9.2}{36.8} = 0.25$.
11. **a:** $Q_c = \frac{[\text{C}]^2}{[\text{A}][\text{B}]} = \frac{3^2}{1 \times 1} = 9$. Because $Q_c = 9 > K_c = 4$, excess product exists and the reaction shifts backward (right to left).
12. **b:** Adding inert gas at **constant pressure** expands total volume and lowers partial pressures of reacting gases — shifting equilibrium toward **more moles of gas** ($1 \to 2$), i.e., forward.
13. **c:** Pure solids ($\text{CaCO}_3(s)$ and $\text{CaO}(s)$) have unit activity and are omitted, leaving $K_c = [\text{CO}_2]$.
14. **a:** By Le Chatelier's principle and van't Hoff's equation, raising $T$ favors the endothermic (forward) direction and increases $K$.
15. **d:** $K_p = K_c(RT)^{\Delta n_g} = 2.0 \times (0.082 \times 300)^1 = 2.0 \times 24.6 = 49.2\text{ atm}$.

---

## Topic 7.2: Acids, Bases, Electrolytes, Degree of Ionization, Polybasic Acids and pH

#### 1. Ground-Zero Foundation

Starting from absolute zero — what happens when chemicals dissolve in water?

- **Electrolytes vs Non-Electrolytes:**
  - **Electrolyte:** A substance that splits into mobile ions in water and **conducts electricity** (acids, bases, salts).
  - **Non-electrolyte:** Dissolves as intact neutral molecules and does **not** conduct electricity (sugar, urea, glucose).
  - **Strong electrolyte:** Breaks apart **~100%** into ions ($\alpha \approx 1$), e.g., $\text{HCl}, \text{HNO}_3, \text{H}_2\text{SO}_4, \text{NaOH}, \text{KOH}, \text{NaCl}$. Written with a single arrow ($\longrightarrow$).
  - **Weak electrolyte:** Breaks apart **only slightly** ($\alpha \ll 1$, often $1\%$–$5\%$), establishing an **ionic equilibrium** between ions and intact molecules! Examples: $\text{CH}_3\text{COOH}, \text{HCN}, \text{NH}_4\text{OH}, \text{HF}$. Written with $\rightleftharpoons$.
- **Three Definitions of Acids and Bases (from Narrowest to Broadest):**
  1. **Arrhenius Concept (water only):**
     - **Acid:** Releases $\text{H}^+$ ions in water (e.g., $\text{HCl} \to \text{H}^+ + \text{Cl}^-$).
     - **Base:** Releases $\text{OH}^-$ ions in water (e.g., $\text{NaOH} \to \text{Na}^+ + \text{OH}^-$).
     - *Limit:* Cannot explain $\text{NH}_3$ acting as a base (it has no $\text{OH}^-$!) or non-aqueous reactions.
  2. **Bronsted–Lowry Concept (proton game!):**
     - **Acid:** Proton ($\text{H}^+$) **donor**.
     - **Base:** Proton ($\text{H}^+$) **acceptor**.
     - **Conjugate Acid–Base Pair:** Two species differing by **exactly ONE $\text{H}^+$**!
       - Remove one $\text{H}^+$ from an acid $\to$ its **conjugate base** (e.g., $\text{CH}_3\text{COOH} \to \text{CH}_3\text{COO}^-$).
       - Add one $\text{H}^+$ to a base $\to$ its **conjugate acid** (e.g., $\text{NH}_3 \to \text{NH}_4^+$).
       - **Strong acid $\longleftrightarrow$ VERY weak conjugate base** (and vice versa!).
     - **Amphoteric (Amphiprotic) species:** Can act as *both* acid and base, e.g., $\text{H}_2\text{O}, \text{HCO}_3^-, \text{HSO}_4^-, \text{H}_2\text{PO}_4^-$.
  3. **Lewis Concept (electron-pair game — broadest!):**
     - **Lewis Acid:** Electron-pair **acceptor** (electron-deficient: $\text{BF}_3, \text{AlCl}_3, \text{H}^+, \text{Fe}^{3+}, \text{CO}_2$).
     - **Lewis Base:** Electron-pair **donor** (lone-pair rich or negative ion: $\text{NH}_3, \text{H}_2\text{O}, \text{OH}^-, \text{Cl}^-, \text{CN}^-$).
- **Water's Own Tiny Ionization ($K_w$):**
  Pure water splits slightly: $2\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_3\text{O}^+(aq) + \text{OH}^-(aq)$ (often shortened to $\text{H}_2\text{O} \rightleftharpoons \text{H}^+ + \text{OH}^-$).
  $$K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}\text{ M}^2 \quad (\text{at } 25^\circ\text{C / } 298\text{ K})$$
  - In **neutral water at $25^\circ\text{C}$:** $[\text{H}^+] = [\text{OH}^-] = 10^{-7}\text{ M}$, so $\text{pH} = 7$ and $\text{pOH} = 7$.
  - **Self-ionization is ENDOTHERMIC ($\Delta H > 0$)!** When you heat pure water (say from $25^\circ\text{C}$ to $80^\circ\text{C}$), $K_w$ **increases**, so *both* $[\text{H}^+]$ and $[\text{OH}^-]$ rise equally — therefore **pH drops below $7$**, yet the water is **still 100% neutral**!
- **What is pH (Power of Hydrogen)?**
  Working with tiny numbers like $0.0000001\text{ M}$ is ugly, so chemists invented the logarithmic "p-scale" ($\text{p}X = -\log_{10} X$):
  $$\text{pH} = -\log_{10}[\text{H}^+], \qquad \text{pOH} = -\log_{10}[\text{OH}^-], \qquad \text{p}K_w = -\log_{10}K_w$$
  $$\text{pH} + \text{pOH} = \text{p}K_w = 14 \quad (\text{at } 25^\circ\text{C})$$
  - **Acidic:** $\text{pH} < 7$ ($[\text{H}^+] > 10^{-7}\text{ M}$)
  - **Neutral:** $\text{pH} = 7$ ($[\text{H}^+] = 10^{-7}\text{ M}$, at $25^\circ\text{C}$)
  - **Basic (Alkaline):** $\text{pH} > 7$ ($[\text{H}^+] < 10^{-7}\text{ M}$)
  - *Each drop of $1$ pH unit means **$10\times$ more acidic** ($10\times$ higher $[\text{H}^+]$)!*

#### 2. Everyday Intuition

- **pH is a backwards ruler:** Think of pH like *golf scores* — the **lower** the number, the stronger the acid! Stomach acid ($\text{pH} \approx 1.5$) is roughly $10{,}000\times$ more acidic than black coffee ($\text{pH} \approx 5.5$) — NOT $4\times$!
- **Strong vs weak acid = sprint vs shy crowd:** Put $100$ molecules of $\text{HCl}$ in water and all $100$ immediately split into $\text{H}^+$ + $\text{Cl}^-$ (total commitment). Put $100$ molecules of vinegar ($\text{CH}_3\text{COOH}$) in water and only ~$1$ splits while $99$ stay stuck together! That is why you can safely put vinegar on salad, never $\text{HCl}$!
- **Ostwald Dilution Law = elbow room effect:** In a packed subway car, molecules bump and recombine back into intact acid. Move to a spacious empty field (add water, lower $C$), and the ions drift apart so easily that a *higher fraction* ($\alpha$) ionizes! (Yet total $[\text{H}^+]$ still drops, so pH still rises toward $7$.)
- **Peeling an onion (polybasic acid):** Pulling the first $\text{H}^+$ off neutral $\text{H}_3\text{PO}_4$ is easy ($K_{a1}$ is large). Pulling the second $\text{H}^+$ off *negatively charged* $\text{H}_2\text{PO}_4^-$ is much harder because opposite charges attract! Pulling the third $\text{H}^+$ off $\text{HPO}_4^{2-}$ is hardest of all ($K_{a1} \gg K_{a2} \gg K_{a3}$).

#### 3. Step-by-Step Concept Mechanism

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 350" width="820" height="350" role="img" aria-label="0 to 14 pH ladder with everyday items, hydrogen ion powers of 10, and fast log shortcut box">
  <defs>
    <linearGradient id="u07t2-phgrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="22%" stop-color="#f97316"/>
      <stop offset="40%" stop-color="#eab308"/>
      <stop offset="50%" stop-color="#22c55e"/>
      <stop offset="68%" stop-color="#0ea5e9"/>
      <stop offset="85%" stop-color="#4f46e5"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </linearGradient>
    <marker id="u07t2-arr-red" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#b91c1c"/>
    </marker>
    <marker id="u07t2-arr-pur" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#6d28d9"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="820" height="350" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">The 0–14 pH Ladder (at 25°C), Everyday Items &amp; Fast log₁₀ Shortcut</text>

  <!-- Main spectrum bar -->
  <rect x="44" y="136" width="732" height="32" rx="8" fill="url(#u07t2-phgrad)" stroke="#334155" stroke-width="1.5"/>

  <!-- Acidity / Basicity arrows above -->
  <line x1="396" y1="120" x2="60" y2="120" stroke="#b91c1c" stroke-width="2" marker-end="url(#u07t2-arr-red)"/>
  <text x="228" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#b91c1c">More ACIDIC ([H⁺] ×10 per step left)</text>
  <line x1="424" y1="120" x2="760" y2="120" stroke="#6d28d9" stroke-width="2" marker-end="url(#u07t2-arr-pur)"/>
  <text x="592" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#6d28d9">More BASIC ([OH⁻] ×10 per step right)</text>

  <!-- Tick marks & numbers 0..14 (width 732 / 14 = 52.28 px per unit) -->
  <g font-family="Arial, sans-serif" text-anchor="middle">
    <!-- 0 -->
    <line x1="44" y1="136" x2="44" y2="176" stroke="#0f172a" stroke-width="1.5"/>
    <text x="44" y="157" font-size="12" font-weight="bold" fill="#ffffff">0</text>
    <text x="44" y="191" font-size="9.5" fill="#334155">10⁰</text>
    <text x="54" y="70" font-size="9.5" font-weight="bold" fill="#991b1b">Battery</text>
    <text x="54" y="81" font-size="9.5" fill="#991b1b">acid</text>
    <line x1="44" y1="86" x2="44" y2="132" stroke="#991b1b" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- 1 -->
    <text x="96" y="157" font-size="12" font-weight="bold" fill="#ffffff">1</text>
    <text x="96" y="191" font-size="9.5" fill="#334155">10⁻¹</text>

    <!-- 2 -->
    <text x="149" y="157" font-size="12" font-weight="bold" fill="#ffffff">2</text>
    <text x="149" y="191" font-size="9.5" fill="#334155">10⁻²</text>
    <text x="132" y="54" font-size="9.5" font-weight="bold" fill="#c2410c">Stomach (1.5)</text>
    <line x1="122" y1="59" x2="122" y2="132" stroke="#c2410c" stroke-width="1" stroke-dasharray="2,2"/>
    <text x="170" y="92" font-size="9.5" font-weight="bold" fill="#c2410c">Lemon (2.4)</text>
    <line x1="170" y1="97" x2="170" y2="132" stroke="#c2410c" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- 3 -->
    <text x="201" y="157" font-size="12" font-weight="bold" fill="#0f172a">3</text>
    <text x="201" y="191" font-size="9.5" fill="#334155">10⁻³</text>
    <text x="205" y="70" font-size="9.5" font-weight="bold" fill="#b45309">Vinegar</text>
    <line x1="201" y1="75" x2="201" y2="132" stroke="#b45309" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- 4 -->
    <text x="253" y="157" font-size="12" font-weight="bold" fill="#0f172a">4</text>
    <text x="253" y="191" font-size="9.5" fill="#334155">10⁻⁴</text>

    <!-- 5 -->
    <text x="305" y="157" font-size="12" font-weight="bold" fill="#0f172a">5</text>
    <text x="305" y="191" font-size="9.5" fill="#334155">10⁻⁵</text>
    <text x="305" y="88" font-size="9.5" font-weight="bold" fill="#854d0e">Black coffee</text>
    <line x1="305" y1="93" x2="305" y2="132" stroke="#854d0e" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- 6 -->
    <text x="358" y="157" font-size="12" font-weight="bold" fill="#0f172a">6</text>
    <text x="358" y="191" font-size="9.5" fill="#334155">10⁻⁶</text>
    <text x="378" y="62" font-size="9.5" font-weight="bold" fill="#15803d">Milk (6.5)</text>
    <line x1="384" y1="67" x2="384" y2="132" stroke="#15803d" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- 7 Neutral -->
    <line x1="410" y1="130" x2="410" y2="176" stroke="#0f172a" stroke-width="2.5"/>
    <text x="410" y="157" font-size="13" font-weight="bold" fill="#0f172a">7</text>
    <text x="410" y="191" font-size="9.5" font-weight="bold" fill="#047857">10⁻⁷</text>
    <text x="410" y="206" font-size="10" font-weight="bold" fill="#047857">Pure Water</text>

    <!-- 8 -->
    <text x="462" y="157" font-size="12" font-weight="bold" fill="#ffffff">8</text>
    <text x="462" y="191" font-size="9.5" fill="#334155">10⁻⁸</text>
    <text x="438" y="88" font-size="9.5" font-weight="bold" fill="#0369a1">Blood (7.4)</text>
    <line x1="431" y1="93" x2="431" y2="132" stroke="#0369a1" stroke-width="1" stroke-dasharray="2,2"/>
    <text x="492" y="62" font-size="9.5" font-weight="bold" fill="#0369a1">Baking soda (8.5)</text>
    <line x1="488" y1="67" x2="488" y2="132" stroke="#0369a1" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- 9 -->
    <text x="515" y="157" font-size="12" font-weight="bold" fill="#ffffff">9</text>
    <text x="515" y="191" font-size="9.5" fill="#334155">10⁻⁹</text>

    <!-- 10 -->
    <text x="567" y="157" font-size="12" font-weight="bold" fill="#ffffff">10</text>
    <text x="567" y="191" font-size="9.5" fill="#334155">10⁻¹⁰</text>
    <text x="588" y="88" font-size="9.5" font-weight="bold" fill="#3730a3">Magnesia (10.5)</text>
    <line x1="593" y1="93" x2="593" y2="132" stroke="#3730a3" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- 11 -->
    <text x="619" y="157" font-size="12" font-weight="bold" fill="#ffffff">11</text>
    <text x="619" y="191" font-size="9.5" fill="#334155">10⁻¹¹</text>

    <!-- 12 -->
    <text x="671" y="157" font-size="12" font-weight="bold" fill="#ffffff">12</text>
    <text x="671" y="191" font-size="9.5" fill="#334155">10⁻¹²</text>
    <text x="650" y="62" font-size="9.5" font-weight="bold" fill="#5b21b6">Ammonia (11.5)</text>
    <line x1="645" y1="67" x2="645" y2="132" stroke="#5b21b6" stroke-width="1" stroke-dasharray="2,2"/>
    <text x="698" y="88" font-size="9.5" font-weight="bold" fill="#5b21b6">Bleach (12.5)</text>
    <line x1="698" y1="93" x2="698" y2="132" stroke="#5b21b6" stroke-width="1" stroke-dasharray="2,2"/>

    <!-- 13 -->
    <text x="724" y="157" font-size="12" font-weight="bold" fill="#ffffff">13</text>
    <text x="724" y="191" font-size="9.5" fill="#334155">10⁻¹³</text>

    <!-- 14 -->
    <line x1="776" y1="136" x2="776" y2="176" stroke="#0f172a" stroke-width="1.5"/>
    <text x="776" y="157" font-size="12" font-weight="bold" fill="#ffffff">14</text>
    <text x="776" y="191" font-size="9.5" fill="#334155">10⁻¹⁴</text>
    <text x="760" y="70" font-size="9.5" font-weight="bold" fill="#6d28d9">NaOH</text>
    <text x="760" y="81" font-size="9.5" fill="#6d28d9">(1 M)</text>
    <line x1="776" y1="86" x2="776" y2="132" stroke="#6d28d9" stroke-width="1" stroke-dasharray="2,2"/>
  </g>

  <text x="410" y="222" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">[H⁺] in mol/L shown below bar   |   At 25°C: pH + pOH = 14   |   Heating pure water raises K_w → pH &lt; 7 (still neutral!)</text>

  <!-- Fast log trick box -->
  <rect x="44" y="236" width="732" height="96" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
  <text x="410" y="257" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#854d0e">ZERO-CALCULATOR log₁₀ TRICK: If [H⁺] = a × 10⁻ⁿ  ⇒  pH = n − log₁₀(a)</text>

  <rect x="64" y="268" width="218" height="52" rx="6" fill="#ffffff" stroke="#eab308" stroke-width="1"/>
  <text x="173" y="287" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0f172a">Example: [H⁺] = 2 × 10⁻³ M</text>
  <text x="173" y="306" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#854d0e">pH = 3 − log 2 = 3 − 0.30 = 2.70</text>

  <rect x="301" y="268" width="224" height="52" rx="6" fill="#ffffff" stroke="#eab308" stroke-width="1"/>
  <text x="413" y="287" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0f172a">Must-Memorize log Values</text>
  <text x="413" y="306" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">log 2=0.30 | log 3=0.48 | log 5=0.70 | log 7=0.85</text>

  <rect x="544" y="268" width="212" height="52" rx="6" fill="#ffffff" stroke="#eab308" stroke-width="1"/>
  <text x="650" y="287" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0f172a">Also Works for pKₐ, pK_b, pOH!</text>
  <text x="650" y="306" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#854d0e">Kₐ = 1.8 × 10⁻⁵ ⇒ pKₐ ≈ 5 − 0.26 = 4.74</text>
</svg>

**Core Equilibrium Laws & pH Formulas (Step-by-Step):**

1. **Ostwald's Dilution Law (Weak Acids & Bases):**
   For a weak monoprotic acid $\text{HA}(aq) \rightleftharpoons \text{H}^+(aq) + \text{A}^-(aq)$ of initial concentration $C$:
   - Equilibrium concentrations: $[\text{HA}] = C(1 - \alpha)$, $[\text{H}^+] = C\alpha$, $[\text{A}^-] = C\alpha$.
   - Acid dissociation constant:
     $$K_a = \frac{C\alpha \cdot C\alpha}{C(1 - \alpha)} = \frac{C\alpha^2}{1 - \alpha}$$
   - When $\alpha \ll 1$ (valid roughly when $\alpha < 0.05$, i.e., $K_a / C < 2.5 \times 10^{-3}$), $1 - \alpha \approx 1$:
     $$\alpha = \sqrt{\frac{K_a}{C}}, \qquad [\text{H}^+] = C\alpha = \sqrt{K_a C}, \qquad \text{pH} = \frac{1}{2}(\text{p}K_a - \log_{10}C)$$
   - Analogously for a weak base $\text{BOH}$: $K_b = \frac{C\alpha^2}{1-\alpha} \approx C\alpha^2$, $[\text{OH}^-] = \sqrt{K_b C}$, $\text{pOH} = \frac{1}{2}(\text{p}K_b - \log_{10}C)$.
   - For a general weak electrolyte $\text{A}_x\text{B}_y \rightleftharpoons x\text{A}^{y+} + y\text{B}^{x-}$ at concentration $C$:
     $$K_{\text{eq}} = \frac{(xC\alpha)^x (yC\alpha)^y}{C(1-\alpha)} = \frac{x^x y^y C^{x+y-1}\alpha^{x+y}}{1 - \alpha}$$
2. **Link Between Conjugate Acid and Base:**
   For *any* conjugate pair (like $\text{CH}_3\text{COOH}/\text{CH}_3\text{COO}^-$ or $\text{NH}_4^+/\text{NH}_3$):
   $$K_a \times K_b = K_w = 10^{-14} \quad (25^\circ\text{C}) \qquad \Longrightarrow \qquad \text{p}K_a + \text{p}K_b = 14$$
3. **Polybasic (Polyprotic) Acids (e.g., $\text{H}_2\text{S}, \text{H}_2\text{CO}_3, \text{H}_3\text{PO}_4$):**
   Ionize stepwise:
   - $\text{H}_2\text{A} \rightleftharpoons \text{H}^+ + \text{HA}^-$ ($K_{a1}$)
   - $\text{HA}^- \rightleftharpoons \text{H}^+ + \text{A}^{2-}$ ($K_{a2}$)
   - **Rule:** $K_{a1} \gg K_{a2} \gg K_{a3}$ (overall $K_a = K_{a1} K_{a2}$ for $\text{H}_2\text{A} \rightleftharpoons 2\text{H}^+ + \text{A}^{2-}$).
   - Because the first step supplies almost all $\text{H}^+$ and suppresses the second step via common ion effect:
     $$[\text{H}^+] \approx [\text{HA}^-] \approx \sqrt{K_{a1} C}, \qquad [\text{A}^{2-}] \approx K_{a2}$$
     *(Amazing result: for a weak diprotic acid, the concentration of the divalent anion $[\text{A}^{2-}]$ equals $K_{a2}$, independent of $C$!)*
4. **Trends in Acid & Base Strength:**
   - **Binary acids ($\text{H}-\text{X}$):**
     - *Down a group:* Bond strength drops sharply as atom size grows $\implies$ **$\text{HF} < \text{HCl} < \text{HBr} < \text{HI}$** (strongest!).
     - *Across a period:* Electronegativity increases $\implies$ **$\text{CH}_4 < \text{NH}_3 < \text{H}_2\text{O} < \text{HF}$**.
   - **Oxoacids:** Higher oxidation state / more electronegative central atom pulls electrons away, making $\text{O}-\text{H}$ weaker $\implies$ **$\text{HClO} < \text{HClO}_2 < \text{HClO}_3 < \text{HClO}_4$**, and **$\text{H}_2\text{SO}_4 > \text{H}_2\text{SO}_3$**.
   - Higher $K_a$ (or **lower $\text{p}K_a$**) = **stronger acid**. Higher $K_b$ (or **lower $\text{p}K_b$**) = **stronger base**.
5. **All 5 Exam Cases of pH Calculation:**
   - **Case A — Strong acid/base:** $[\text{H}^+] = n \cdot M$ (where $n$ = basicity, e.g., $n = 2$ for $\text{H}_2\text{SO}_4$); for base $[\text{OH}^-] = n \cdot M$, then $\text{pH} = 14 - \text{pOH}$.
   - **Case B — Dilution:** Use $M_1 V_1 = M_2 V_2$. Diluting a strong acid by factor $10$ increases pH by $+1$; diluting by factor $2$ increases pH by $+\log 2 \approx +0.30$! *(Never crosses $7$!)*
   - **Case C — Very dilute strong acid/base (e.g., $10^{-8}\text{ M HCl}$):** Water's own $[\text{H}^+] = 10^{-7}\text{ M}$ cannot be ignored! Total $[\text{H}^+] \approx 10^{-8} + 10^{-7} = 1.1 \times 10^{-7}\text{ M} \implies \text{pH} \approx 6.96$ (strictly quadratic gives $6.98$; **always $< 7$ for acid, $> 7$ for base!**).
   - **Case D — Mixing strong acid + strong base:** Compute milliequivalents ($N_1 V_1$ and $N_2 V_2$). Whichever is larger wins:
     - Excess acid: $[\text{H}^+] = \frac{N_a V_a - N_b V_b}{V_a + V_b}$
     - Excess base: $[\text{OH}^-] = \frac{N_b V_b - N_a V_a}{V_a + V_b}$, then $\text{pH} = 14 - \text{pOH}$.
     - Equal ($N_a V_a = N_b V_b$): Neutral, $\text{pH} = 7$ (at $25^\circ\text{C}$).
   - **Case E — Weak acid / weak base:** Use $[\text{H}^+] = \sqrt{K_a C}$ (or solve quadratic $x^2 + K_a x - K_a C = 0$ if $\alpha > 0.05$).

#### 4. Symbols & Conditions

- $\alpha$: Degree of ionization ($0 < \alpha \le 1$). Increases on dilution ($\alpha \propto 1/\sqrt{C}$).
- $K_a, K_b$: Acid and base dissociation constants (depend only on $T$). $\text{p}K_a = -\log_{10}K_a$, $\text{p}K_b = -\log_{10}K_b$.
- $K_w$: Ionic product of water $= [\text{H}^+][\text{OH}^-] = 10^{-14}\text{ M}^2$ at $25^\circ\text{C}$ (increases as $T$ rises!).
- $K_{a1}, K_{a2}, K_{a3}$: First, second, and third stepwise dissociation constants of a polybasic acid.
- $N = n \cdot M$: Normality ($n$ = number of replaceable $\text{H}^+$ or $\text{OH}^-$ per formula unit).
- Validity of $\text{pH} + \text{pOH} = 14$: **Only at $25^\circ\text{C}$!** At another temperature, $\text{pH} + \text{pOH} = \text{p}K_w(T)$.

#### 5. Common Mistakes & Traps

- **Trap 1 — Saying $10^{-8}\text{ M HCl}$ has $\text{pH} = 8$:** An acid can NEVER be basic! Add water's $\text{H}^+$ ($\approx 10^{-7}\text{ M}$) $\implies \text{pH} \approx 6.96$–$6.98$ (just below $7$). Similarly, $10^{-8}\text{ M NaOH}$ has $\text{pH} \approx 7.02$–$7.04$ (just above $7$).
- **Trap 2 — Thinking heated pure water ($\text{pH} < 7$) is acidic:** False! Both $[\text{H}^+]$ and $[\text{OH}^-]$ increase together when $K_w$ grows, so $[\text{H}^+] = [\text{OH}^-]$ — heated pure water is still **neutral**!
- **Trap 3 — Forgetting factor $2$ in diprotic strong acid/base:** $0.005\text{ M Ba(OH)}_2$ gives $[\text{OH}^-] = 2 \times 0.005 = 0.01\text{ M} \implies \text{pOH} = 2 \implies \text{pH} = 12$ (not $11.7$!).
- **Trap 4 — Using $\text{pH} = -\log[\text{OH}^-]$ for a base:** That gives **pOH**! Always finish with $\text{pH} = 14 - \text{pOH}$!
- **Trap 5 — Mixing up conjugate pair vs $K_a \cdot K_b = K_w$:** $K_a \cdot K_b = K_w$ applies to a **conjugate pair** (e.g., $\text{NH}_4^+$ and $\text{NH}_3$), NOT an unrelated pair like $\text{CH}_3\text{COOH}$ and $\text{NH}_4\text{OH}$.
- **Trap 6 — Thinking $\text{BF}_3$ is a Bronsted acid:** $\text{BF}_3$ has zero $\text{H}$ atoms! It is a **Lewis acid** (incomplete octet, accepts an electron pair).
- **Trap 7 — Forgetting to check $1 - \alpha \approx 1$:** When $K_a$ is comparable to $C$ (e.g., $K_a = 10^{-2}, C = 0.01\text{ M}$), $\alpha$ is NOT tiny — solve the quadratic!

#### 6. Speed Shortcuts

- **pH of $a \times 10^{-n}\text{ M H}^+$:** $\text{pH} = n - \log_{10}a$. Memorize $\log 2 = 0.30, \log 3 = 0.48, \log 4 = 0.60, \log 5 = 0.70, \log 6 = 0.78, \log 7 = 0.85, \log 8 = 0.90, \log 9 = 0.95$.
- **Diluting strong acid by $2\times$:** $\text{pH}$ goes **up by $+0.30$** (e.g., $1.0 \to 1.3$). Diluting by $10\times$: goes **up by $+1.0$**. Diluting strong base by $2\times$: $\text{pH}$ goes **down by $-0.30$**.
- **Exact relation without $C$:** For weak acid $\text{HA}$, $K_a = \frac{[\text{H}^+]\alpha}{1 - \alpha} \implies \text{pH} - \text{p}K_a = \log_{10}\left(\frac{\alpha}{1 - \alpha}\right)$.
- **When $pH$ of weak acid doubles dilution ($C \to C/4$):** $\alpha$ doubles ($\alpha \propto 1/\sqrt{C}$), $[\text{H}^+]$ halves, and pH rises by $+0.30$!
- **Mix equal volumes of $\text{pH} = 1$ and $\text{pH} = 2$ strong acids:** Average the $[\text{H}^+]$ ($0.1$ and $0.01 \to 0.055\text{ M}$), NEVER average the pH! (Quick rule: for two strong acids differing by $1$ pH unit in equal volumes, $\text{pH} \approx \text{smaller pH} + 0.26 \approx 1.26$!)

### Solved Examples

#### Example 1: Conjugate Pairs & $\text{p}K_a + \text{p}K_b = 14$ (Ground-Zero)
Identify the conjugate acid and conjugate base of $\text{HCO}_3^-$, and given $K_a(\text{CH}_3\text{COOH}) = 1.8 \times 10^{-5}$, find $K_b$ of its conjugate base $\text{CH}_3\text{COO}^-$ at $25^\circ\text{C}$.

**Solution:**
1. **Conjugate acid** of $\text{HCO}_3^-$ (add one $\text{H}^+$): $\text{H}_2\text{CO}_3$.
2. **Conjugate base** of $\text{HCO}_3^-$ (remove one $\text{H}^+$): $\text{CO}_3^{2-}$. (So $\text{HCO}_3^-$ is amphoteric!)
3. For the conjugate pair $\text{CH}_3\text{COOH} / \text{CH}_3\text{COO}^-$:
   $$K_b(\text{CH}_3\text{COO}^-) = \frac{K_w}{K_a(\text{CH}_3\text{COOH})} = \frac{1.0 \times 10^{-14}}{1.8 \times 10^{-5}} \approx 5.56 \times 10^{-10}$$

#### Example 2: Ostwald Dilution Law for Acetic Acid
Calculate the degree of ionization ($\alpha$), $[\text{H}^+]$, and pH of a $0.1\text{ M}$ $\text{CH}_3\text{COOH}$ solution ($K_a = 1.8 \times 10^{-5}$, $\log 1.34 \approx 0.13$).

**Solution:**
1. Check validity: $K_a / C = 1.8 \times 10^{-5} / 0.1 = 1.8 \times 10^{-4} \ll 1$, so $1 - \alpha \approx 1$.
2. Degree of ionization:
   $$\alpha = \sqrt{\frac{K_a}{C}} = \sqrt{\frac{1.8 \times 10^{-5}}{10^{-1}}} = \sqrt{1.8 \times 10^{-4}} = 1.34 \times 10^{-2} = 1.34\%$$
3. Hydrogen ion concentration:
   $$[\text{H}^+] = C\alpha = 0.1 \times 1.34 \times 10^{-2} = 1.34 \times 10^{-3}\text{ M}$$
4. pH using shortcut:
   $$\text{pH} = 3 - \log(1.34) \approx 3 - 0.13 = 2.87$$

#### Example 3: Diprotic Acid ($\text{H}_2\text{S}$) Concentrations
For $0.1\text{ M}$ aqueous $\text{H}_2\text{S}$, $K_{a1} = 1.0 \times 10^{-7}$ and $K_{a2} = 1.0 \times 10^{-14}$. Calculate $[\text{H}^+]$, $[\text{HS}^-]$, and $[\text{S}^{2-}]$.

**Solution:**
1. Since $K_{a1} \gg K_{a2}$ (by $10^7$ times!), virtually all $\text{H}^+$ comes from Step 1: $\text{H}_2\text{S} \rightleftharpoons \text{H}^+ + \text{HS}^-$.
   $$[\text{H}^+] \approx [\text{HS}^-] \approx \sqrt{K_{a1} C} = \sqrt{10^{-7} \times 0.1} = \sqrt{10^{-8}} = 10^{-4}\text{ M}$$
2. Plug $[\text{H}^+] \approx [\text{HS}^-] = 10^{-4}\text{ M}$ into Step 2:
   $$K_{a2} = \frac{[\text{H}^+][\text{S}^{2-}]}{[\text{HS}^-]} \implies [\text{S}^{2-}] \approx K_{a2} = 1.0 \times 10^{-14}\text{ M}$$

#### Example 4: pH of Mixing a Strong Acid and a Strong Base
Find the pH of the mixture formed by adding $100\text{ mL}$ of $0.2\text{ M}$ $\text{HCl}$ to $100\text{ mL}$ of $0.1\text{ M}$ $\text{NaOH}$.

**Solution:**
1. Milliequivalents (or millimoles) of acid: $100 \times 0.2 = 20\text{ mmol H}^+$.
2. Millimoles of base: $100 \times 0.1 = 10\text{ mmol OH}^-$.
3. After neutralization, excess $\text{H}^+ = 20 - 10 = 10\text{ mmol}$ in total volume $V = 100 + 100 = 200\text{ mL}$.
4. Resulting $[\text{H}^+] = \frac{10}{200} = 0.05\text{ M} = 5 \times 10^{-2}\text{ M}$.
5. Shortcut: $\text{pH} = 2 - \log 5 = 2 - 0.70 = 1.30$.

#### Example 5: Very Dilute Strong Acid ($10^{-8}\text{ M HCl}$)
Calculate the approximate pH of a $10^{-8}\text{ M}$ $\text{HCl}$ solution at $25^\circ\text{C}$ ($\log 1.1 \approx 0.04$).

**Solution:**
1. Wrong reflex: $-\log(10^{-8}) = 8$ (impossible — an acid cannot be alkaline!).
2. Include water's contribution: $[\text{H}^+]_{\text{total}} \approx [\text{H}^+]_{\text{HCl}} + [\text{H}^+]_{\text{water}} \approx 10^{-8} + 10^{-7} = 1.1 \times 10^{-7}\text{ M}$.
3. Therefore:
   $$\text{pH} = 7 - \log(1.1) \approx 7 - 0.04 = 6.96$$
   *(Exact quadratic gives $[\text{H}^+] = 1.05 \times 10^{-7}\text{ M}$ and $\text{pH} = 6.98$ — still strictly below $7$!)*

### "Try These" Practice Questions

1. **[JEE Main 2025]** An aqueous solution of $\text{HCl}$ with $\text{pH} = 1.0$ is diluted by adding an equal volume of water (ignoring dissociation of water). The pH of the $\text{HCl}$ solution would (given $\log 2 = 0.30$):
a) reduce to $0.5$
b) increase to $1.3$
c) remain the same
d) increase to $2.0$

2. **[JEE Main 2025]** A weak acid $\text{HA}$ has degree of dissociation $x$. Which option gives the correct expression of $(\text{pH} - \text{p}K_a)$?
a) $0$
b) $\log(1 + 2x)$
c) $\log\left(\frac{1 - x}{x}\right)$
d) $\log\left(\frac{x}{1 - x}\right)$

3. **[JEE Main 2025]** The pH of pure water is $7$ at $25^\circ\text{C}$. If pure water is heated to $80^\circ\text{C}$, its pH will:
a) decrease
b) show $[\text{H}^+]$ increasing and $[\text{OH}^-]$ decreasing
c) remain the same
d) increase

4. **[JEE Main 2023]** For a concentrated solution of a weak electrolyte $\text{A}_2\text{B}_3$ (equilibrium constant $K_{\text{eq}}$) of concentration $C$, the degree of dissociation $\alpha$ (assuming $\alpha \ll 1$) is:
a) $\left(\frac{K_{\text{eq}}}{5C^4}\right)^{1/5}$
b) $\left(\frac{K_{\text{eq}}}{108C^4}\right)^{1/5}$
c) $\left(\frac{K_{\text{eq}}}{25C^2}\right)^{1/5}$
d) $\left(\frac{K_{\text{eq}}}{6C^5}\right)^{1/5}$

5. **[AMUEEE/JEE Pattern Practice]** For a tribasic weak acid $\text{H}_3\text{PO}_4$ ionizing stepwise with constants $K_{a1}, K_{a2}, K_{a3}$, which relation is always true?
a) $K_{a1} = K_{a2} = K_{a3}$
b) $K_{a1} < K_{a2} < K_{a3}$
c) $K_{a1} > K_{a2} > K_{a3}$
d) $K_{a1} + K_{a2} + K_{a3} = K_w$

6. **[Practice Question]** Which species acts as a **Lewis acid** (electron-pair acceptor) but NOT as a Bronsted–Lowry acid?
a) $\text{HCl}$
b) $\text{NH}_3$
c) $\text{BF}_3$
d) $\text{H}_2\text{SO}_4$

7. **[Practice Question]** What is the conjugate base of $\text{H}_2\text{PO}_4^-$?
a) $\text{H}_3\text{PO}_4$
b) $\text{HPO}_4^{2-}$
c) $\text{PO}_4^{3-}$
d) $\text{OH}^-$

8. **[Practice Question]** A weak monobasic acid has $K_a = 10^{-5}$. What is the degree of ionization ($\alpha$) in a $0.001\text{ M}$ aqueous solution?
a) $0.01$
b) $0.10$
c) $0.001$
d) $1.0$

9. **[Practice Question]** What is the pH of a $0.005\text{ M}$ $\text{Ca(OH)}_2$ solution at $25^\circ\text{C}$ (assuming complete dissociation)?
a) $2.0$
b) $11.7$
c) $12.0$
d) $12.3$

10. **[Practice Question]** If the concentration of a weak monoprotic acid $\text{HA}$ is diluted by a factor of $100$ (keeping $\alpha \ll 1$), how does its degree of ionization ($\alpha$) change?
a) Decreases by a factor of $10$
b) Remains constant
c) Increases by a factor of $10$
d) Increases by a factor of $100$

11. **[Practice Question]** If the $\text{p}K_a$ values of four weak acids A, B, C, D are $2.1, 4.7, 9.2$, and $1.3$ respectively, which acid is the **strongest**?
a) A ($\text{p}K_a = 2.1$)
b) B ($\text{p}K_a = 4.7$)
c) C ($\text{p}K_a = 9.2$)
d) D ($\text{p}K_a = 1.3$)

12. **[Practice Question]** Arrange the hydrogen halides in **increasing order of acidic strength** in aqueous solution:
a) $\text{HI} < \text{HBr} < \text{HCl} < \text{HF}$
b) $\text{HF} < \text{HCl} < \text{HBr} < \text{HI}$
c) $\text{HCl} < \text{HF} < \text{HBr} < \text{HI}$
d) $\text{HF} < \text{HI} < \text{HCl} < \text{HBr}$

13. **[Practice Question]** If $K_b$ for $\text{NH}_3$ is $1.8 \times 10^{-5}$ at $25^\circ\text{C}$, what is $\text{p}K_a$ for its conjugate acid $\text{NH}_4^+$? (Given $\log 1.8 = 0.255$.)
a) $4.745$
b) $9.255$
c) $5.255$
d) $8.745$

14. **[Practice Question]** What is the pH of a $0.1\text{ M}$ weak acid $\text{HA}$ with $K_a = 1.0 \times 10^{-7}$ at $25^\circ\text{C}$?
a) $1.0$
b) $4.0$
c) $7.0$
d) $8.0$

15. **[Practice Question]** What happens to the $[\text{H}^+]$ concentration when the pH of a solution decreases from $6$ to $3$?
a) Increases by a factor of $2$
b) Increases by a factor of $3$
c) Increases by a factor of $1000$
d) Decreases by a factor of $1000$

#### Answer Key
1. b
2. d
3. a
4. b
5. c
6. c
7. b
8. b
9. c
10. c
11. d
12. b
13. b
14. b
15. c

#### Step-by-Step Solutions
1. **b:** $\text{pH} = 1.0 \implies [\text{H}^+] = 10^{-1} = 0.1\text{ M}$. Adding an equal volume of water doubles $V$, so $[\text{H}^+]_{\text{new}} = 0.05 = 5 \times 10^{-2}\text{ M}$. Thus $\text{pH} = 2 - \log 5 = 2 - 0.70 = 1.3$ (equivalently $1.0 + \log 2 = 1.3$).
2. **d:** $K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]} = \frac{[\text{H}^+](Cx)}{C(1 - x)} = [\text{H}^+]\frac{x}{1 - x}$. Taking $-\log_{10}$ gives $\text{p}K_a = \text{pH} - \log\left(\frac{x}{1 - x}\right)$, hence $\text{pH} - \text{p}K_a = \log\left(\frac{x}{1 - x}\right)$.
3. **a:** Autoionization of water is endothermic. Heating from $25^\circ\text{C}$ to $80^\circ\text{C}$ raises $K_w$, increasing *both* $[\text{H}^+]$ and $[\text{OH}^-]$ equally. Therefore pH decreases below $7$, even though pure water remains strictly neutral.
4. **b:** $\text{A}_2\text{B}_3 \rightleftharpoons 2\text{A}^{3+} + 3\text{B}^{2-}$. At equilibrium: $[\text{A}_2\text{B}_3] = C(1-\alpha) \approx C$, $[\text{A}^{3+}] = 2C\alpha$, $[\text{B}^{2-}] = 3C\alpha$. Thus $K_{\text{eq}} = \frac{(2C\alpha)^2(3C\alpha)^3}{C} = 108C^4\alpha^5 \implies \alpha = \left(\frac{K_{\text{eq}}}{108C^4}\right)^{1/5}$.
5. **c:** Removing the first $\text{H}^+$ from neutral $\text{H}_3\text{PO}_4$ is easiest; removing the second $\text{H}^+$ from $\text{H}_2\text{PO}_4^-$ (negative charge) is harder; removing the third from $\text{HPO}_4^{2-}$ ($-2$ charge) is hardest. Hence $K_{a1} > K_{a2} > K_{a3}$.
6. **c:** $\text{BF}_3$ has only $6$ valence electrons on boron (empty $p$-orbital), so it accepts an electron pair (Lewis acid). It has no hydrogen to donate, so it is not a Bronsted–Lowry acid.
7. **b:** To get the conjugate base, remove **one** $\text{H}^+$ (and lower charge by $1$): $\text{H}_2\text{PO}_4^- - \text{H}^+ \to \text{HPO}_4^{2-}$.
8. **b:** $\alpha = \sqrt{\frac{K_a}{C}} = \sqrt{\frac{10^{-5}}{10^{-3}}} = \sqrt{10^{-2}} = 0.10$. (Note: exact quadratic gives $\alpha = 0.095 \approx 0.10$.)
9. **c:** Each $\text{Ca(OH)}_2$ yields $2\text{ OH}^-$, so $[\text{OH}^-] = 2 \times 0.005 = 0.01 = 10^{-2}\text{ M}$. Thus $\text{pOH} = 2.0$ and $\text{pH} = 14 - 2.0 = 12.0$.
10. **c:** From Ostwald's dilution law, $\alpha = \sqrt{K_a/C}$. Dividing $C$ by $100$ multiplies $\alpha$ by $\sqrt{100} = 10$.
11. **d:** Acid strength increases as $K_a$ increases, which means $\text{p}K_a = -\log K_a$ **decreases**. Lowest $\text{p}K_a = 1.3$ (D) is the strongest acid.
12. **b:** Down Group 17, halogen radius grows and $\text{H}-\text{X}$ bond enthalpy decreases dramatically, making $\text{H}^+$ easiest to release from $\text{HI}$: $\text{HF} < \text{HCl} < \text{HBr} < \text{HI}$.
13. **b:** $\text{p}K_b = 5 - \log 1.8 = 5 - 0.255 = 4.745$. For the conjugate pair $\text{NH}_4^+/\text{NH}_3$: $\text{p}K_a = 14 - \text{p}K_b = 14 - 4.745 = 9.255$.
14. **b:** $[\text{H}^+] = \sqrt{K_a C} = \sqrt{10^{-7} \times 10^{-1}} = \sqrt{10^{-8}} = 10^{-4}\text{ M} \implies \text{pH} = 4.0$.
15. **c:** Each decrease of $1$ pH unit multiplies $[\text{H}^+]$ by $10$. A drop of $3$ units ($6 \to 3$) multiplies $[\text{H}^+]$ by $10^3 = 1000$.

---

## Topic 7.3: Salt Hydrolysis, Buffer Solutions, Henderson Equation, Common Ion Effect and Solubility Product ($K_{sp}$)

#### 1. Ground-Zero Foundation

When an acid and a base neutralize each other, they form a **salt** + water. You might expect every salt solution to be neutral ($\text{pH} = 7$) — **surprise, many are NOT!** Let's build everything from zero:

- **Salt Hydrolysis (Ions Reacting With Water):**
  *Hydrolysis* literally means "splitting by water" — the **weak** ion(s) of a dissolved salt react with water to regenerate a tiny amount of the weak acid or weak base, releasing extra $\text{OH}^-$ or $\text{H}^+$!
  - **Strong ions ($\text{Na}^+, \text{K}^+, \text{Cl}^-, \text{NO}_3^-, \text{SO}_4^{2-}$) NEVER hydrolyze!** Only ions coming from a **weak** acid or **weak** base hydrolyze!
  - **Memory Rule ("Strong Side Wins!"):**
    1. **SA + SB (e.g., $\text{NaCl}, \text{KNO}_3$):** Neither ion hydrolyzes. Solution is **Neutral ($\text{pH} = 7$)**.
    2. **WA + SB (e.g., $\text{CH}_3\text{COONa}, \text{NaCN}, \text{Na}_2\text{CO}_3$):** *Anion* hydrolyzes ($\text{A}^- + \text{H}_2\text{O} \rightleftharpoons \text{HA} + \text{OH}^-$). Produces $\text{OH}^-$ $\implies$ **Basic ($\text{pH} > 7$)**.
    3. **SA + WB (e.g., $\text{NH}_4\text{Cl}, \text{FeCl}_3, \text{CuSO}_4$):** *Cation* hydrolyzes ($\text{B}^+ + \text{H}_2\text{O} \rightleftharpoons \text{BOH} + \text{H}^+$). Produces $\text{H}^+$ $\implies$ **Acidic ($\text{pH} < 7$)**.
    4. **WA + WB (e.g., $\text{CH}_3\text{COONH}_4, \text{NH}_4\text{CN}, (\text{NH}_4)_2\text{CO}_3$):** *Both* cation and anion hydrolyze!
       - If $K_a > K_b \implies$ **Acidic** ($\text{pH} < 7$).
       - If $K_a < K_b \implies$ **Basic** ($\text{pH} > 7$).
       - If $K_a = K_b$ (like $\text{CH}_3\text{COONH}_4$!) $\implies$ **Neutral** ($\text{pH} = 7$).
- **Common Ion Effect (Le Chatelier Applied to Ions!):**
  Suppose a weak electrolyte $\text{CH}_3\text{COOH} \rightleftharpoons \text{H}^+ + \text{CH}_3\text{COO}^-$ is sitting at equilibrium, and you drop in $\text{CH}_3\text{COONa}$ (a strong electrolyte containing the **common ion** $\text{CH}_3\text{COO}^-$).
  - By Le Chatelier's principle, the sudden spike in $[\text{CH}_3\text{COO}^-]$ pushes the equilibrium **backward (left)**!
  - Result: dissociation of the weak acid (or solubility of a sparingly soluble salt) is **strongly suppressed**!
- **Buffer Solutions (The pH Bodyguards!):**
  A **buffer solution** resists big changes in pH when you add *small* amounts of strong acid, strong base, or dilute it with water.
  - **Acidic buffer ($\text{pH} < 7$):** Weak acid + its salt with a strong base (conjugate base), e.g., **$\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$** or **$\text{H}_2\text{CO}_3 + \text{NaHCO}_3$** (human blood buffer, $\text{pH} \approx 7.4$!).
  - **Basic buffer ($\text{pH} > 7$):** Weak base + its salt with a strong acid (conjugate acid), e.g., **$\text{NH}_4\text{OH} + \text{NH}_4\text{Cl}$**.
  - **Simple salt buffer:** A salt of a weak acid and weak base (like $\text{CH}_3\text{COONH}_4$).
  - *Notice:* A mixture of strong acid + its salt (like $\text{HCl} + \text{NaCl}$) is **NOT** a buffer!
- **Solubility Product ($K_{sp}$) — Why Some Salts Barely Dissolve:**
  "Insoluble" salts like $\text{AgCl}$ actually dissolve a *tiny* bit, forming a dynamic equilibrium between solid and ions:
  $$\text{A}_x\text{B}_y(s) \rightleftharpoons x\text{A}^{y+}(aq) + y\text{B}^{x-}(aq)$$
  Since the pure solid is omitted (activity $= 1$):
  $$K_{sp} = [\text{A}^{y+}]^x[\text{B}^{x-}]^y \quad (\text{constant at fixed } T!)$$
  If the **molar solubility** is $s\text{ mol L}^{-1}$, then $[\text{A}^{y+}] = xs$ and $[\text{B}^{x-}] = ys$, giving:
  $$K_{sp} = x^x y^y s^{x+y}$$
- **Ionic Product ($Q_{sp}$) vs $K_{sp}$ (The Precipitation Rule!):**
  Plug the *actual* ion concentrations into the exact same product to get $Q_{sp}$ (or IP):
  - **$Q_{sp} < K_{sp}$:** Unsaturated — **NO precipitate** (more solid can still dissolve!).
  - **$Q_{sp} = K_{sp}$:** Saturated — equilibrium (borderline of precipitation).
  - **$Q_{sp} > K_{sp}$:** Supersaturated — **PRECIPITATE forms** until $Q_{sp}$ drops back to $K_{sp}$!

#### 2. Everyday Intuition

- **Car shock absorber (Buffer solution):** When your car hits a small pothole (drop of $\text{HCl}$) or a speed bump (drop of $\text{NaOH}$), the spring and damper soak up the energy so passengers barely feel a jolt. Inside a $\text{CH}_3\text{COOH}/\text{CH}_3\text{COONa}$ buffer, excess $\text{CH}_3\text{COO}^-$ gobbles up added $\text{H}^+$, while excess $\text{CH}_3\text{COOH}$ neutralizes added $\text{OH}^-$ — keeping pH rock steady!
- **Your own blood:** If blood pH drifts by even $0.4$ units (away from $7.35$–$7.45$), it becomes life-threatening. The natural **$\text{H}_2\text{CO}_3 / \text{HCO}_3^-$ buffer** keeps your blood pH steady every time you drink orange juice or exercise!
- **Overcrowded sugar water vs table salt purification:** Passing $\text{HCl}(g)$ into saturated $\text{NaCl}(aq)$ floods the water with $\text{Cl}^-$ ions (common ion effect!). Suddenly $[\text{Na}^+][\text{Cl}^-] > K_{sp}$, so pure white $\text{NaCl}$ crystals drop right out — a real industrial trick to purify rock salt!
- **Group analysis in the lab (Selective Precipitation):** Why does $\text{H}_2\text{S}$ in acidic medium ($\text{HCl}$) precipitate only Group II sulfides ($\text{CuS}, \text{PbS}$), while $\text{ZnS}$ stays dissolved? Common ion $\text{H}^+$ from $\text{HCl}$ suppresses $\text{H}_2\text{S}$ ionization so $[\text{S}^{2-}]$ stays low enough to beat only the tiny $K_{sp}$ of $\text{CuS}$, not the larger $K_{sp}$ of $\text{ZnS}$!

#### 3. Step-by-Step Concept Mechanism

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 340" width="820" height="340" role="img" aria-label="Buffer shock absorber mechanism and solubility product Ksp precipitation schematic">
  <defs>
    <marker id="u07t3-arr-red" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
    <marker id="u07t3-arr-blue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/>
    </marker>
    <marker id="u07t3-arr-green" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
    </marker>
    <marker id="u07t3-arr-amber" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#d97706"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="820" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">Buffer "Shock Absorber" Mechanism &amp; Solubility Product (K_sp) Precipitation</text>

  <!-- Left Panel: Buffer Shock Absorber -->
  <rect x="24" y="46" width="380" height="272" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="214" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">1. Acidic Buffer (HA / A⁻) Shock Absorber</text>
  <text x="214" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">pH = pKₐ + log₁₀([Salt] / [Acid])</text>

  <!-- Central Buffer Reservoir -->
  <rect x="94" y="138" width="240" height="106" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="214" y="160" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#1e40af">BUFFER TANK (pH ≈ steady!)</text>
  <!-- Acid box -->
  <rect x="110" y="172" width="94" height="58" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="157" y="194" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#991b1b">Reserve HA</text>
  <text x="157" y="211" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#b91c1c">(Weak acid)</text>
  <text x="157" y="223" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#7f1d1d">absorbs OH⁻</text>
  <!-- Conjugate base box -->
  <rect x="224" y="172" width="94" height="58" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="271" y="194" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#1e3a8a">Reserve A⁻</text>
  <text x="271" y="211" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#1d4ed8">(From salt)</text>
  <text x="271" y="223" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#1e3a8a">absorbs H⁺</text>

  <!-- Incoming OH- arrow (left) -->
  <rect x="34" y="100" width="110" height="28" rx="14" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.2"/>
  <text x="89" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#5b21b6">Add OH⁻ (base)</text>
  <path d="M 110,128 L 146,168" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#u07t3-arr-red)"/>

  <!-- Incoming H+ arrow (right) -->
  <rect x="284" y="100" width="106" height="28" rx="14" fill="#ffedd5" stroke="#ea580c" stroke-width="1.2"/>
  <text x="337" y="118" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#9a3412">Add H⁺ (acid)</text>
  <path d="M 316,128 L 280,168" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#u07t3-arr-blue)"/>

  <!-- Neutralization reaction captions -->
  <rect x="42" y="258" width="344" height="46" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="214" y="276" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#166534">HA + OH⁻ → A⁻ + H₂O   |   A⁻ + H⁺ → HA</text>
  <text x="214" y="294" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#15803d">Max capacity when [Salt] = [Acid] (pH = pKₐ) | Range: pKₐ ± 1</text>

  <!-- Right Panel: Ksp Dissolution & Precipitation -->
  <rect x="420" y="46" width="376" height="272" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="608" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">2. Dissolution Equilibrium &amp; Q_sp vs K_sp</text>
  <text x="608" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">MX(s) ⇌ M⁺(aq) + X⁻(aq)   |   K_sp = [M⁺][X⁻]</text>

  <!-- Beaker schematic -->
  <path d="M 488,104 L 488,214 Q 488,224 498,224 L 618,224 Q 628,224 628,214 L 628,104" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
  <line x1="488" y1="126" x2="628" y2="126" stroke="#38bdf8" stroke-width="2"/>
  <!-- Solid crystals at bottom -->
  <rect x="498" y="200" width="120" height="20" rx="3" fill="#b45309"/>
  <text x="558" y="214" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">Solid MX(s)</text>
  <!-- Ions floating -->
  <circle cx="518" cy="148" r="11" fill="#2563eb"/>
  <text x="518" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="bold" fill="#ffffff">M⁺</text>
  <circle cx="598" cy="148" r="11" fill="#059669"/>
  <text x="598" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="bold" fill="#ffffff">X⁻</text>
  <circle cx="558" cy="142" r="11" fill="#2563eb"/>
  <text x="558" y="146" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="bold" fill="#ffffff">M⁺</text>
  <!-- Up/down dynamic arrows -->
  <line x1="538" y1="196" x2="538" y2="164" stroke="#059669" stroke-width="2" marker-end="url(#u07t3-arr-green)"/>
  <text x="512" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="#047857">Dissolve</text>
  <line x1="578" y1="164" x2="578" y2="196" stroke="#d97706" stroke-width="2" marker-end="url(#u07t3-arr-amber)"/>
  <text x="604" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.5" font-weight="bold" fill="#b45309">Ppt.</text>

  <!-- Common ion note next to beaker -->
  <rect x="646" y="114" width="134" height="96" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="713" y="134" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#92400e">Common Ion Effect</text>
  <text x="713" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#78350f">Add extra X⁻ (e.g.</text>
  <text x="713" y="166" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#78350f">NaCl to AgCl)</text>
  <text x="713" y="183" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#b45309">→ pushes LEFT</text>
  <text x="713" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#991b1b">Solubility s DROPS!</text>

  <!-- 3-state comparison strip -->
  <rect x="440" y="242" width="108" height="62" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
  <text x="494" y="261" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0369a1">Q_sp &lt; K_sp</text>
  <text x="494" y="277" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#0c4a6e">Unsaturated</text>
  <text x="494" y="292" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0369a1">No precipitate</text>

  <rect x="556" y="242" width="108" height="62" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="610" y="261" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#047857">Q_sp = K_sp</text>
  <text x="610" y="277" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#065f46">Saturated</text>
  <text x="610" y="292" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#047857">Equilibrium</text>

  <rect x="672" y="242" width="108" height="62" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="726" y="261" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#b91c1c">Q_sp &gt; K_sp</text>
  <text x="726" y="277" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#7f1d1d">Supersaturated</text>
  <text x="726" y="292" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#dc2626">PRECIPITATES!</text>
</svg>

**Complete Formula Toolkit (All 4 Hydrolysis Types, Henderson, Indicators, $K_{sp}$):**

1. **Four Salt Hydrolysis Formulas (at $25^\circ\text{C}$, $C$ = salt molarity, $h$ = degree of hydrolysis $\ll 1$):**
   - **Type 1 — Strong Acid + Strong Base ($\text{NaCl}$):** No hydrolysis; $\text{pH} = 7$.
   - **Type 2 — Weak Acid + Strong Base ($\text{CH}_3\text{COONa}$, Basic):**
     $$K_h = \frac{K_w}{K_a}, \qquad h = \sqrt{\frac{K_h}{C}} = \sqrt{\frac{K_w}{K_a C}}, \qquad \text{pH} = 7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log_{10}C$$
   - **Type 3 — Strong Acid + Weak Base ($\text{NH}_4\text{Cl}$, Acidic):**
     $$K_h = \frac{K_w}{K_b}, \qquad h = \sqrt{\frac{K_h}{C}} = \sqrt{\frac{K_w}{K_b C}}, \qquad \text{pH} = 7 - \frac{1}{2}\text{p}K_b - \frac{1}{2}\log_{10}C$$
   - **Type 4 — Weak Acid + Weak Base ($\text{CH}_3\text{COONH}_4$, $(\text{NH}_4)_2\text{CO}_3$):**
     $$K_h = \frac{K_w}{K_a K_b}, \qquad h = \sqrt{K_h} = \sqrt{\frac{K_w}{K_a K_b}} \;\;(\text{independent of } C!), \qquad \text{pH} = 7 + \frac{1}{2}\text{p}K_a - \frac{1}{2}\text{p}K_b$$
     *(Notice: $\text{pH}$ is **independent of concentration $C$** for Type 4 salts!)*
2. **Henderson–Hasselbalch Equation (Buffers):**
   - **Acidic Buffer (HA + NaA):**
     $$\text{pH} = \text{p}K_a + \log_{10}\left(\frac{[\text{Salt}]}{[\text{Acid}]}\right)$$
   - **Basic Buffer (BOH + BCl):**
     $$\text{pOH} = \text{p}K_b + \log_{10}\left(\frac{[\text{Salt}]}{[\text{Base}]}\right), \qquad \text{pH} = 14 - \text{pOH}$$
   - **Buffer Capacity:** Highest when **$[\text{Salt}] = [\text{Acid}]$** (so $\text{pH} = \text{p}K_a$) or **$[\text{Salt}] = [\text{Base}]$** (so $\text{pOH} = \text{p}K_b$), and when absolute concentrations are high. Effective buffer range: $\text{p}K_a \pm 1$ (ratio $0.1$ to $10$).
   - **Partial Neutralization Trick (Very Common in JEE!):** Mixing a weak base $\text{B}$ (excess) with a strong acid $\text{HCl}$ produces salt ($\text{BH}^+$ = moles of $\text{HCl}$) and leftover weak base ($\text{B}$ = moles of $\text{B} - \text{HCl}$)! Because total volume $V$ cancels inside the ratio, plug **millimoles directly** into $\log_{10}\left(\frac{n_{\text{salt}}}{n_{\text{base}}}\right)$!
3. **Acid–Base Indicators & Titration Choice:**
   Indicators are weak organic acids/bases whose unionized and ionized forms have **different colors**:
   - **Methyl Orange** (weak acid; pH range **$3.1$–$4.4$**): Acidic **quinonoid form = red** (deeper/more intense); basic **benzenoid form = yellow**. Best for **Strong Acid + Weak Base** (sharp pH drop across $3$–$7$).
   - **Phenolphthalein** (weak acid; pH range **$8.2$–$10.0$**): Acidic form = colorless; basic form = pink. Best for **Weak Acid + Strong Base** (sharp pH jump across $6$–$11$).
   - **Strong Acid + Strong Base:** *Either* indicator works (huge vertical jump from pH $3$ to $11$).
   - **Weak Acid + Weak Base:** *No* single indicator works cleanly (no sharp jump).
4. **Solubility Product ($K_{sp}$) Cheat List by Salt Type:**
   - **$\text{AB}$ type** ($\text{AgCl}, \text{BaSO}_4, \text{CaCO}_3$): $K_{sp} = s^2 \implies s = \sqrt{K_{sp}}$
   - **$\text{AB}_2$ or $\text{A}_2\text{B}$ type** ($\text{Ca(OH)}_2, \text{Ag}_2\text{CrO}_4, \text{PbCl}_2$): $K_{sp} = s(2s)^2 = 4s^3 \implies s = \left(\frac{K_{sp}}{4}\right)^{1/3}$
   - **$\text{AB}_3$ or $\text{A}_3\text{B}$ type** ($\text{Cr(OH)}_3, \text{Al(OH)}_3, \text{Fe(OH)}_3$): $K_{sp} = s(3s)^3 = 27s^4 \implies s = \left(\frac{K_{sp}}{27}\right)^{1/4}$
   - **$\text{A}_3\text{B}_2$ or $\text{A}_2\text{B}_3$ type** ($\text{Ca}_3(\text{PO}_4)_2$): $K_{sp} = (3s)^3(2s)^2 = 108s^5 \implies s = \left(\frac{K_{sp}}{108}\right)^{1/5}$
5. **Common Ion Effect & pH Effect on Solubility:**
   - **Common ion:** Dissolve $\text{AgCl}$ in $C\text{ M NaCl}$: $[\text{Ag}^+] = s'$, $[\text{Cl}^-] = s' + C \approx C \implies K_{sp} = s' \cdot C \implies s' = \frac{K_{sp}}{C}$ (drastically lower than $\sqrt{K_{sp}}$!).
   - **Salt of a weak acid in acidic buffer (e.g., $\text{AgCN}$ at fixed pH):** $\text{CN}^-$ grabs $\text{H}^+$ to form $\text{HCN}$, pulling dissolution **right** (increasing solubility!):
     $$s = \sqrt{K_{sp}\left(1 + \frac{[\text{H}^+]}{K_a(\text{HCN})}\right)}$$
6. **Selective Precipitation Rule:**
   Never compare raw $K_{sp}$ values unless salts have the **exact same stoichiometry** (like $\text{AgCl}$ vs $\text{AgBr}$)! Always calculate the **exact $[\text{Ag}^+]$ (or reagent concentration) required** to make $Q_{sp} = K_{sp}$ for *each* ion — the salt requiring the **SMALLEST $[\text{Ag}^+]$** precipitates **FIRST**!

#### 4. Symbols & Conditions

- $K_h$: Hydrolysis constant of a salt ($K_w/K_a$, $K_w/K_b$, or $K_w/(K_a K_b)$).
- $h$: Degree of hydrolysis (fraction of salt hydrolyzed; $h \ll 1$ required for the simple pH formulas above).
- $K_{sp}$: Solubility product constant (temperature-dependent **only**; pure solid excluded).
- $s$: Molar solubility ($\text{mol L}^{-1}$). If given in $\text{g}/100\text{ mL}$ as $W$, convert: $s = \frac{W \times 10}{M}$ mol/L!
- $Q_{sp}$ (or IP): Ionic product at any given concentrations (compared with $K_{sp}$ to predict precipitation).
- Note on $\text{Ca}_3(\text{PO}_4)_2$ vs polyvalent salt ratios: When writing $K_{sp}$, put the **stoichiometric coefficient** BOTH inside the term ($2s$) AND as the exponent ($(2s)^2$)!

#### 5. Common Mistakes & Traps

- **Trap 1 — Comparing $K_{sp}$ directly for different salt types:** Comparing $K_{sp}(\text{AgCl}) = 1.7\times 10^{-10}$ ($\text{AB}$) with $K_{sp}(\text{Ag}_2\text{CrO}_4) = 1.9\times 10^{-12}$ ($\text{A}_2\text{B}$) makes people wrongly pick $\text{Ag}_2\text{CrO}_4$! Actually $\text{AgCl}$ is **less soluble** and precipitates **first** because it needs lower $[\text{Ag}^+]$!
- **Trap 2 — Doubling the already-given ion concentration in $K_{sp}$:** If a problem says "$[\text{B}^-] = 2.4 \times 10^{-4}\text{ M}$ at equilibrium", plug $2.4 \times 10^{-4}$ directly into $[\text{B}^-]^2$ — do **NOT** multiply it by $2$ again! (Only multiply $s$ by $2$ when converting from *molar solubility $s$*!)
- **Trap 3 — Forgetting to halve concentrations when mixing equal volumes:** Mixing $50\text{ mL}$ of $2\times 10^{-4}\text{ M AgNO}_3$ with $50\text{ mL}$ of $2\times 10^{-4}\text{ M NaCl}$ makes total volume $100\text{ mL}$, so each ion concentration becomes **$1 \times 10^{-4}\text{ M}$** before computing $Q_{sp}$!
- **Trap 4 — Thinking ANY salt + acid makes a buffer:** No! Buffers need a **weak** acid/base + its **conjugate** salt in comparable amounts (not $\text{HCl} + \text{NaCl}$).
- **Trap 5 — Writing $\text{pH} = \text{p}K_b + \log([\text{salt}]/[\text{base}])$ for a basic buffer:** That gives **pOH**, NOT pH! Always finish with $\text{pH} = 14 - \text{pOH}$!
- **Trap 6 — Sign mistake in hydrolysis pH:** Basic salt (WA+SB) has **both $+$ signs**: $7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log C$. Acidic salt (SA+WB) has **both $-$ signs**: $7 - \frac{1}{2}\text{p}K_b - \frac{1}{2}\log C$.
- **Trap 7 — Forgetting unit conversion from $\text{g}/100\text{ mL}$ to $\text{mol L}^{-1}$:** $W\text{ g}$ per $100\text{ mL}$ means $10W\text{ g}$ per $1000\text{ mL}$ ($1\text{ L}$), so $s = \frac{10W}{M}$!

#### 6. Speed Shortcuts

- **Half-equivalence point shortcut:** When strong acid neutralizes **exactly half** of a weak base ($\text{B} + \text{HCl}$), $[\text{Salt}] = [\text{Base}] \implies \text{pOH} = \text{p}K_b \implies \text{pH} = 14 - \text{p}K_b$ instantly! (And similarly for weak acid + half NaOH: $\text{pH} = \text{p}K_a$!)
- **Cancel volume in Henderson equation:** Inside $\log_{10}\left(\frac{[\text{Salt}]}{[\text{Acid}]}\right)$, use **moles (or millimoles)** directly — total volume $V$ always cancels!
- **$K_{sp}$ powers pattern:** Sum the subscripts $n = x + y$:
  - $1:1$ ($n=2$) $\to 1\cdot s^2$
  - $1:2$ ($n=3$) $\to 4\cdot s^3$
  - $1:3$ ($n=4$) $\to 27\cdot s^4$
  - $2:3$ ($n=5$) $\to 108\cdot s^5$
- **Hydrolysis sign check:** Is it basic? Then $\text{pH} > 7$, so use $7 + \dots$. Is it acidic? Then $\text{pH} < 7$, so use $7 - \dots$.

### Solved Examples

#### Example 1: Hydrolysis pH of Sodium Acetate (Ground-Zero)
Calculate the pH of a $0.1\text{ M}$ $\text{CH}_3\text{COONa}$ solution at $25^\circ\text{C}$, given $\text{p}K_a(\text{CH}_3\text{COOH}) = 4.76$.

**Solution:**
1. Identify the salt type: $\text{CH}_3\text{COONa}$ comes from weak acid ($\text{CH}_3\text{COOH}$) + strong base ($\text{NaOH}$) $\implies$ **WA + SB (Basic, $\text{pH} > 7$)**.
2. Apply formula (both $+$ signs):
   $$\text{pH} = 7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log_{10}C = 7 + \frac{4.76}{2} + \frac{\log_{10}(10^{-1})}{2}$$
   $$\text{pH} = 7 + 2.38 - 0.50 = 8.88$$

#### Example 2: Acidic Buffer Using Henderson–Hasselbalch
What is the pH of a buffer containing $0.2\text{ M}$ $\text{CH}_3\text{COOH}$ and $0.4\text{ M}$ $\text{CH}_3\text{COONa}$? ($\text{p}K_a = 4.76$, $\log 2 = 0.30$.)

**Solution:**
$$\text{pH} = \text{p}K_a + \log_{10}\left(\frac{[\text{Salt}]}{[\text{Acid}]}\right) = 4.76 + \log_{10}\left(\frac{0.4}{0.2}\right) = 4.76 + \log 2 = 4.76 + 0.30 = 5.06$$
*(Intuition check: more salt than acid, so pH is slightly higher/more basic than $\text{p}K_a$!)*

#### Example 3: Solubility Product of $\text{AgCl}$ in Pure Water vs Common Ion Solution
Given $K_{sp}(\text{AgCl}) = 1.8 \times 10^{-10}\text{ M}^2$ at $25^\circ\text{C}$, compare its molar solubility in (a) pure water and (b) $0.1\text{ M NaCl}$.

**Solution:**
- **(a) Pure water:** $\text{AgCl}(s) \rightleftharpoons \text{Ag}^+ + \text{Cl}^-$, so $K_{sp} = s^2$:
  $$s = \sqrt{1.8 \times 10^{-10}} \approx 1.34 \times 10^{-5}\text{ M}$$
- **(b) In $0.1\text{ M NaCl}$:** $[\text{Cl}^-] = 0.1 + s' \approx 0.1\text{ M}$ (common ion effect!):
  $$s' = \frac{K_{sp}}{[\text{Cl}^-]} = \frac{1.8 \times 10^{-10}}{0.1} = 1.8 \times 10^{-9}\text{ M}$$
  Solubility drops by a factor of nearly **$7{,}500\times$**!

#### Example 4: Predicting Precipitation ($Q_{sp}$ vs $K_{sp}$)
If $50\text{ mL}$ of $10^{-3}\text{ M}$ $\text{BaCl}_2$ is mixed with $50\text{ mL}$ of $10^{-3}\text{ M}$ $\text{Na}_2\text{SO}_4$, will $\text{BaSO}_4$ precipitate? ($K_{sp}(\text{BaSO}_4) = 1.1 \times 10^{-10}$.)

**Solution:**
1. Mixing equal volumes doubles total volume ($100\text{ mL}$), so both concentrations **halve**:
   $$[\text{Ba}^{2+}] = 5 \times 10^{-4}\text{ M}, \qquad [\text{SO}_4^{2-}] = 5 \times 10^{-4}\text{ M}$$
2. Compute ionic product:
   $$Q_{sp} = [\text{Ba}^{2+}][\text{SO}_4^{2-}] = (5 \times 10^{-4})(5 \times 10^{-4}) = 2.5 \times 10^{-7}$$
3. Compare: $Q_{sp} = 2.5 \times 10^{-7} \gg K_{sp} = 1.1 \times 10^{-10}$. **YES, a white precipitate of $\text{BaSO}_4$ forms!**

#### Example 5: Salt of Weak Acid + Weak Base ($\text{CH}_3\text{COONH}_4$)
Find the pH of $0.05\text{ M}$ ammonium acetate ($\text{p}K_a(\text{CH}_3\text{COOH}) = 4.76$, $\text{p}K_b(\text{NH}_4\text{OH}) = 4.75$).

**Solution:**
1. Type 4 salt (WA + WB): pH is **independent of concentration $C$**!
2. Apply formula:
   $$\text{pH} = 7 + \frac{1}{2}(\text{p}K_a - \text{p}K_b) = 7 + \frac{1}{2}(4.76 - 4.75) = 7 + 0.005 = 7.005 \approx 7.0$$

### "Try These" Practice Questions

1. **[JEE Main 2026]** Which of the following mixtures gives a buffer solution with $\text{pH} = 9.25$? (Given: $\text{p}K_b(\text{NH}_4\text{OH}) = 4.75$.)
a) $0.2\text{ M NH}_4\text{OH}\;(0.5\text{ L}) + 0.1\text{ M HCl}\;(0.5\text{ L})$
b) $0.2\text{ M NH}_4\text{OH}\;(0.4\text{ L}) + 0.1\text{ M HCl}\;(1.0\text{ L})$
c) $0.4\text{ M NH}_4\text{OH}\;(1.0\text{ L}) + 0.1\text{ M HCl}\;(1.0\text{ L})$
d) $0.5\text{ M NH}_4\text{OH}\;(0.2\text{ L}) + 0.2\text{ M HCl}\;(0.5\text{ L})$

2. **[JEE Main 2025]** $K_{sp}$ for $\text{Cr(OH)}_3$ is $1.6 \times 10^{-30}$. What is the molar solubility of this salt in water?
a) $\left(\frac{1.8 \times 10^{-30}}{27}\right)^{1/3}$
b) $\left(1.8 \times 10^{-30}\right)^{1/5}$
c) $\left(\frac{1.6 \times 10^{-30}}{27}\right)^{1/4}$
d) $\left(1.6 \times 10^{-30}\right)^{1/2}$

3. **[JEE Main 2024]** Given below are two statements:
   - **Statement I:** A buffer solution is the mixture of a salt and an acid or a base mixed in any particular quantities.
   - **Statement II:** Blood is a naturally occurring buffer solution whose pH is maintained by $\text{H}_2\text{CO}_3 / \text{HCO}_3^-$ concentrations.
   In the light of the above statements, choose the correct answer:
a) Statement I is true but Statement II is false
b) Both Statement I and Statement II are true
c) Statement I is false but Statement II is true
d) Both Statement I and Statement II are false

4. **[JEE Main 2024]** For a sparingly soluble salt $\text{AB}_2$, the equilibrium concentrations of $\text{A}^{2+}$ ions and $\text{B}^-$ ions are $1.2 \times 10^{-4}\text{ M}$ and $0.24 \times 10^{-3}\text{ M}$, respectively. The solubility product ($K_{sp}$) of $\text{AB}_2$ is:
a) $6.91 \times 10^{-12}$
b) $0.276 \times 10^{-12}$
c) $27.65 \times 10^{-12}$
d) $0.069 \times 10^{-12}$

5. **[AMUEEE/JEE Pattern Practice]** What is the pH of a $0.1\text{ M}$ aqueous solution of $\text{NH}_4\text{Cl}$ at $25^\circ\text{C}$? (Given: $\text{p}K_b(\text{NH}_4\text{OH}) = 4.74$.)
a) $9.26$
b) $5.13$
c) $7.00$
d) $4.63$

6. **[Practice Question]** Which aqueous salt solution is **acidic** ($\text{pH} < 7$) at $25^\circ\text{C}$?
a) $\text{KNO}_3$
b) $\text{CH}_3\text{COONa}$
c) $\text{FeCl}_3$
d) $\text{Na}_2\text{CO}_3$

7. **[Practice Question]** For a salt of a weak acid and a weak base (such as $\text{CH}_3\text{COONH}_4$), the pH of its aqueous solution:
a) Increases sharply with dilution
b) Decreases sharply with dilution
c) Is independent of salt concentration $C$
d) Always equals $14 - \text{p}K_a$

8. **[Practice Question]** Which of the following pairs forms an **acidic buffer** solution in water?
a) $\text{HCl} + \text{NaCl}$
b) $\text{CH}_3\text{COOH} + \text{CH}_3\text{COONa}$
c) $\text{NaOH} + \text{NaCl}$
d) $\text{NH}_4\text{OH} + \text{NH}_4\text{Cl}$

9. **[Practice Question]** A buffer mixture contains $0.1\text{ M}$ weak acid $\text{HA}$ ($\text{p}K_a = 5.0$) and $1.0\text{ M}$ $\text{NaA}$. What is the pH of the buffer?
a) $4.0$
b) $5.0$
c) $6.0$
d) $7.0$

10. **[Practice Question]** An acidic buffer exhibits its **maximum buffer capacity** when:
a) $[\text{Salt}] = 10[\text{Acid}]$
b) $[\text{Salt}] = 0.1[\text{Acid}]$
c) $[\text{Salt}] = [\text{Acid}]$ (so $\text{pH} = \text{p}K_a$)
d) $[\text{Acid}] = 0$

11. **[Practice Question]** Adding solid $\text{NH}_4\text{Cl}$ to a dilute aqueous solution of $\text{NH}_4\text{OH}$ will cause:
a) An increase in $\text{OH}^-$ concentration and an increase in pH
b) A decrease in $\text{OH}^-$ concentration and a decrease in pH
c) Complete neutralization to $\text{pH} = 7$
d) No change in degree of dissociation of $\text{NH}_4\text{OH}$

12. **[Practice Question]** For a sparingly soluble salt of type $\text{A}_2\text{B}$ (such as $\text{Ag}_2\text{CrO}_4$) with molar solubility $s$, the expression for $K_{sp}$ is:
a) $s^2$
b) $2s^3$
c) $4s^3$
d) $27s^4$

13. **[Practice Question]** Given $K_{sp}(\text{BaSO}_4) = 1.0 \times 10^{-10}$, what is the molar solubility of $\text{BaSO}_4$ in $0.01\text{ M}$ $\text{Na}_2\text{SO}_4$?
a) $1.0 \times 10^{-5}\text{ M}$
b) $1.0 \times 10^{-8}\text{ M}$
c) $1.0 \times 10^{-10}\text{ M}$
d) $1.0 \times 10^{-12}\text{ M}$

14. **[Practice Question]** A precipitate of a sparingly soluble salt forms in solution when:
a) $Q_{sp} < K_{sp}$
b) $Q_{sp} = K_{sp}$
c) $Q_{sp} > K_{sp}$
d) $K_{sp} = 0$ only

15. **[Practice Question]** In which titration is **phenolphthalein** (pH range $8.2$–$10.0$) a suitable indicator, while methyl orange is NOT?
a) $\text{HCl}$ vs $\text{NH}_4\text{OH}$
b) $\text{CH}_3\text{COOH}$ vs $\text{NaOH}$
c) $\text{H}_2\text{SO}_4$ vs $\text{Na}_2\text{CO}_3$
d) $\text{CH}_3\text{COOH}$ vs $\text{NH}_4\text{OH}$

#### Answer Key
1. a
2. c
3. c
4. a
5. b
6. c
7. c
8. b
9. c
10. c
11. b
12. c
13. b
14. c
15. b

#### Step-by-Step Solutions
1. **a:** Desired $\text{pOH} = 14 - 9.25 = 4.75 = \text{p}K_b$, which requires $[\text{Salt}] = [\text{Base}]$ (exact half-neutralization). In (a): $n(\text{NH}_4\text{OH}) = 0.2 \times 0.5 = 0.10\text{ mol}$, $n(\text{HCl}) = 0.1 \times 0.5 = 0.05\text{ mol}$. After reaction: $0.05\text{ mol NH}_4\text{Cl}$ and $0.05\text{ mol NH}_4\text{OH}$ remain $\implies \text{pOH} = 4.75 \implies \text{pH} = 9.25$.
2. **c:** $\text{Cr(OH)}_3(s) \rightleftharpoons \text{Cr}^{3+}(aq) + 3\text{OH}^-(aq)$. Hence $K_{sp} = s(3s)^3 = 27s^4 \implies s = \left(\frac{K_{sp}}{27}\right)^{1/4} = \left(\frac{1.6 \times 10^{-30}}{27}\right)^{1/4}$.
3. **c:** Statement I is false because a buffer specifically requires a **weak** acid (or weak base) paired with its conjugate salt in appropriate ratio — not *any* acid/base and salt in arbitrary quantities. Statement II is true: human blood is buffered by $\text{H}_2\text{CO}_3/\text{HCO}_3^-$.
4. **a:** $\text{AB}_2(s) \rightleftharpoons \text{A}^{2+} + 2\text{B}^-$. Plug the given equilibrium ion concentrations directly (convert $0.24 \times 10^{-3} = 2.4 \times 10^{-4}\text{ M}$): $K_{sp} = [\text{A}^{2+}][\text{B}^-]^2 = (1.2 \times 10^{-4})(2.4 \times 10^{-4})^2 = 1.2 \times 5.76 \times 10^{-12} = 6.912 \times 10^{-12} \approx 6.91 \times 10^{-12}$.
5. **b:** $\text{NH}_4\text{Cl}$ is an SA+WB salt (acidic, $\text{pH} < 7$). Using $\text{pH} = 7 - \frac{1}{2}\text{p}K_b - \frac{1}{2}\log C = 7 - \frac{4.74}{2} - \frac{\log(10^{-1})}{2} = 7 - 2.37 + 0.50 = 5.13$.
6. **c:** $\text{FeCl}_3$ is a salt of strong acid ($\text{HCl}$) and weak base ($\text{Fe(OH)}_3$), so cationic hydrolysis releases $\text{H}^+$ making it acidic. ($\text{KNO}_3$ is neutral; $\text{CH}_3\text{COONa}$ and $\text{Na}_2\text{CO}_3$ are basic.)
7. **c:** For WA+WB salts, $\text{pH} = 7 + \frac{1}{2}\text{p}K_a - \frac{1}{2}\text{p}K_b$, which has no $C$ term — completely independent of concentration!
8. **b:** An acidic buffer consists of a weak acid ($\text{CH}_3\text{COOH}$) and its salt with a strong base ($\text{CH}_3\text{COONa}$). ($\text{HCl}+\text{NaCl}$ is a strong acid mix; $\text{NH}_4\text{OH}+\text{NH}_4\text{Cl}$ is a *basic* buffer.)
9. **c:** $\text{pH} = \text{p}K_a + \log\left(\frac{[\text{Salt}]}{[\text{Acid}]}\right) = 5.0 + \log\left(\frac{1.0}{0.1}\right) = 5.0 + \log 10 = 6.0$.
10. **c:** Buffer capacity peaks when the weak acid and its conjugate base are present in **equal concentrations** ($[\text{Salt}] = [\text{Acid}]$, giving $\text{pH} = \text{p}K_a$).
11. **b:** Common ion $\text{NH}_4^+$ from $\text{NH}_4\text{Cl}$ shifts $\text{NH}_4\text{OH} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-$ to the left, lowering $[\text{OH}^-]$ and therefore decreasing pH.
12. **c:** $\text{A}_2\text{B}(s) \rightleftharpoons 2\text{A}^+ + \text{B}^{2-}$. So $[\text{A}^+] = 2s$, $[\text{B}^{2-}] = s$, and $K_{sp} = (2s)^2(s) = 4s^3$.
13. **b:** Common ion $[\text{SO}_4^{2-}] \approx 0.01 = 10^{-2}\text{ M}$ (from $\text{Na}_2\text{SO}_4$). Thus $s' = \frac{K_{sp}}{[\text{SO}_4^{2-}]} = \frac{1.0 \times 10^{-10}}{10^{-2}} = 1.0 \times 10^{-8}\text{ M}$.
14. **c:** When the ionic product $Q_{sp}$ exceeds the solubility product $K_{sp}$, the solution is supersaturated and excess ions precipitate until $Q_{sp} = K_{sp}$.
15. **b:** In a weak acid ($\text{CH}_3\text{COOH}$) vs strong base ($\text{NaOH}$) titration, the equivalence point is **basic** ($\text{pH} \approx 8.8$ due to $\text{CH}_3\text{COO}^-$ hydrolysis), squarely inside phenolphthalein's color-change range ($8.2$–$10.0$).

---

## Unit-End Practice Set (40 Questions)

1. **[JEE Main 2026]** Observe the following equilibrium in a $1\text{ L}$ flask: $\text{A}(g) \rightleftharpoons \text{B}(g)$. At $T\text{ K}$, the equilibrium concentrations of $\text{A}$ and $\text{B}$ are $0.5\text{ M}$ and $0.375\text{ M}$ respectively. Now $0.1\text{ mol}$ of $\text{A}$ is added into the flask and the system is kept at $T\text{ K}$ to re-establish equilibrium. The new equilibrium concentrations (in M) of $\text{A}$ and $\text{B}$ are respectively:
a) $0.53,\; 0.40$
b) $0.742,\; 0.557$
c) $0.557,\; 0.418$
d) $0.367,\; 0.275$

2. **[JEE Main 2026]** Consider the following gaseous equilibrium in a closed container of volume $V$ at $T\text{ K}$: $\text{P}_2(g) + \text{Q}_2(g) \rightleftharpoons 2\text{PQ}(g)$. Initially, $2\text{ mol}$ each of $\text{P}_2(g)$, $\text{Q}_2(g)$, and $\text{PQ}(g)$ are present at equilibrium. Now $1\text{ mol}$ each of $\text{P}_2$ and $\text{Q}_2$ are added keeping the temperature constant at $T\text{ K}$. The numbers of moles of $\text{P}_2$, $\text{Q}_2$, and $\text{PQ}$ at the new equilibrium, respectively, are:
a) $1.66,\; 1.66,\; 1.66$
b) $2.56,\; 1.62,\; 2.24$
c) $2.67,\; 2.67,\; 2.67$
d) $1.21,\; 2.24,\; 1.56$

3. **[JEE Main 2026]** Consider a weak base $\text{B}$ with $\text{p}K_b = 5.699$. When $x\text{ mL}$ of $0.02\text{ M HCl}$ and $y\text{ mL}$ of $0.02\text{ M}$ weak base $\text{B}$ are mixed to make $100\text{ mL}$ of a buffer of $\text{pH} = 9$ at $25^\circ\text{C}$, the values of $x$ and $y$ respectively are (given $\log 2 = 0.3010$, $\log 3 = 0.4771$, $\log 5 = 0.699$):
a) $x = 85.7,\; y = 14.3$
b) $x = 14.3,\; y = 85.7$
c) $x = 11.1,\; y = 88.9$
d) $x = 42.7,\; y = 57.3$

4. **[JEE Main 2025]** Consider the gas-phase chemical equilibrium at constant temperature: $\text{A}(g) \rightleftharpoons \text{B}(g) + \text{C}(g)$. If $p$ is the total pressure, $K_p$ is the pressure equilibrium constant, and $\alpha$ is the degree of dissociation, then which of the following is true at equilibrium?
a) If $p$ is extremely high compared to $K_p$, then $\alpha \approx 1$
b) When $p$ increases, $\alpha$ decreases
c) If $K_p$ is extremely high compared to $p$, then $\alpha$ becomes much less than unity
d) When $p$ increases, $\alpha$ increases

5. **[JEE Main 2025]** At temperature $T$, compound $\text{AB}_2(g)$ dissociates as $\text{AB}_2(g) \rightleftharpoons \text{AB}(g) + \frac{1}{2}\text{B}_2(g)$ with degree of dissociation $x$ (small compared to unity). The correct expression for $x$ in terms of $K_p$ and total pressure $p$ is:
a) $\left(\frac{2K_p^2}{p}\right)^{1/4}$
b) $\left(\frac{2K_p}{p}\right)^{1/3}$
c) $\left(\frac{2K_p^2}{p}\right)^{1/3}$
d) $\left(\frac{K_p}{p}\right)^{1/3}$

6. **[JEE Main 2024]** The equilibrium constant for $\text{SO}_3(g) \rightleftharpoons \text{SO}_2(g) + \frac{1}{2}\text{O}_2(g)$ is $K_c = 4.9 \times 10^{-2}$. The value of $K_c$ for the reaction $2\text{SO}_2(g) + \text{O}_2(g) \rightleftharpoons 2\text{SO}_3(g)$ is:
a) $4.9$
b) $49$
c) $41.6$
d) $416$

7. **[JEE Main 2024]** At $-20^\circ\text{C}$ and $1\text{ atm}$ pressure, a cylinder contains equal numbers of $\text{H}_2$, $\text{I}_2$, and $\text{HI}$ molecules at equilibrium for $\text{H}_2(g) + \text{I}_2(g) \rightleftharpoons 2\text{HI}(g)$. If $K_p$ for the process is $x \times 10^{-1}$, then $x$ equals (given $R = 0.082\text{ L}\cdot\text{atm K}^{-1}\text{mol}^{-1}$):
a) $0.01$
b) $10$
c) $2$
d) $1$

8. **[JEE Main 2024]** The equilibrium $\text{Cr}_2\text{O}_7^{2-} \rightleftharpoons 2\text{CrO}_4^{2-}$ is shifted to the right in:
a) an acidic medium
b) a basic medium
c) a neutral medium
d) a weakly acidic medium

9. **[JEE Main 2024]** Given below are two statements:
   - **Statement I:** On passing $\text{HCl}(g)$ through a saturated solution of $\text{BaCl}_2$ at room temperature, white turbidity appears.
   - **Statement II:** When $\text{HCl}$ gas is passed through a saturated solution of $\text{NaCl}$, sodium chloride is precipitated due to the common ion effect.
   Choose the most appropriate answer:
a) Both Statement I and Statement II are correct
b) Statement I is correct but Statement II is incorrect
c) Both Statement I and Statement II are incorrect
d) Statement I is incorrect but Statement II is correct

10. **[JEE Main 2024]** For the given reaction $\text{Fe}^{3+}(aq) + \text{SCN}^-(aq) \rightleftharpoons [\text{FeSCN}]^{2+}(aq)$, choose the correct expression of $K_c$:
a) $K_c = \frac{[\text{FeSCN}^{2+}]}{[\text{Fe}^{3+}][\text{SCN}^-]}$
b) $K_c = \frac{[\text{Fe}^{3+}][\text{SCN}^-]}{[\text{FeSCN}^{2+}]}$
c) $K_c = \frac{[\text{FeSCN}^{2+}]}{[\text{Fe}^{3+}]^2[\text{SCN}^-]^2}$
d) $K_c = \frac{[\text{FeSCN}^{2+}]^2}{[\text{Fe}^{3+}][\text{SCN}^-]}$

11. **[JEE Main 2024]** For the gas-phase equilibrium $\text{A}(g) \rightleftharpoons \text{B}(g) + \frac{1}{2}\text{C}(g)$, the correct relationship between $K_p$, degree of dissociation $\alpha$, and equilibrium total pressure $P$ is:
a) $K_p = \frac{\alpha^{1/2}P^{1/2}}{(2 + \alpha)^{1/2}}$
b) $K_p = \frac{\alpha^{3/2}P^{1/2}}{(2 + \alpha)^{1/2}(1 - \alpha)}$
c) $K_p = \frac{\alpha^{1/2}P^{3/2}}{(2 + \alpha)^{3/2}}$
d) $K_p = \frac{\alpha^{1/2}P^{1/2}}{(2 + \alpha)^{3/2}}$

12. **[JEE Main 2024]** The solubility of calcium phosphate, $\text{Ca}_3(\text{PO}_4)_2$ (molar mass $M$), in water is $W\text{ g}$ per $100\text{ mL}$ at $25^\circ\text{C}$. Its solubility product ($K_{sp}$) at $25^\circ\text{C}$ will be approximately:
a) $10^7\left(\frac{W}{M}\right)^3$
b) $10^7\left(\frac{W}{M}\right)^5$
c) $10^3\left(\frac{W}{M}\right)^5$
d) $10^5\left(\frac{W}{M}\right)^5$

13. **[JEE Main 2024]** Given below are two statements:
   - **Statement I:** Aqueous solution of ammonium carbonate is basic.
   - **Statement II:** The acidic/basic nature of an aqueous solution of a salt of a weak acid and a weak base depends on the $K_a$ and $K_b$ values of the acid and base forming it.
   Choose the most appropriate answer:
a) Both Statement I and Statement II are correct
b) Statement I is correct but Statement II is incorrect
c) Both Statement I and Statement II are incorrect
d) Statement I is incorrect but Statement II is correct

14. **[JEE Main 2023]** Given below are two statements:
   - **Statement I:** Methyl orange is a weak acid.
   - **Statement II:** The benzenoid form of methyl orange is more intense/deeply colored than the quinonoid form.
   Choose the most appropriate answer:
a) Both Statement I and Statement II are incorrect
b) Statement I is incorrect but Statement II is correct
c) Both Statement I and Statement II are correct
d) Statement I is correct but Statement II is incorrect

15. **[JEE Main 2021]** Given below are two statements:
   - **Statement I:** In the titration between a strong acid and a weak base, methyl orange is suitable as an indicator.
   - **Statement II:** For the titration of acetic acid with $\text{NaOH}$, phenolphthalein is not a suitable indicator.
   Choose the most appropriate answer:
a) Statement I is false but Statement II is true
b) Statement I is true but Statement II is false
c) Both Statement I and Statement II are true
d) Both Statement I and Statement II are false

16. **[JEE Main 2021]** A solution is $0.1\text{ M}$ in $\text{Cl}^-$ and $0.001\text{ M}$ in $\text{CrO}_4^{2-}$. Solid $\text{AgNO}_3$ is gradually added assuming no change in volume. Given $K_{sp}(\text{AgCl}) = 1.7 \times 10^{-10}\text{ M}^2$ and $K_{sp}(\text{Ag}_2\text{CrO}_4) = 1.9 \times 10^{-12}\text{ M}^3$, select the correct statement:
a) $\text{AgCl}$ precipitates first because its $K_{sp}$ is high
b) $\text{Ag}_2\text{CrO}_4$ precipitates first because its $K_{sp}$ is low
c) $\text{Ag}_2\text{CrO}_4$ precipitates first because the amount of $\text{Ag}^+$ needed is low
d) $\text{AgCl}$ precipitates first because the amount of $\text{Ag}^+$ needed to precipitate it is low

17. **[JEE Main 2021]** The solubility of $\text{AgCN}$ in a buffer solution of $\text{pH} = 3$ is $x\text{ mol L}^{-1}$. The value of $x$ is (assume no cyano complex forms; $K_{sp}(\text{AgCN}) = 2.2 \times 10^{-16}$ and $K_a(\text{HCN}) = 6.2 \times 10^{-10}$):
a) $0.625 \times 10^{-6}$
b) $1.6 \times 10^{-6}$
c) $2.2 \times 10^{-16}$
d) $1.9 \times 10^{-5}$

18. **[JEE Main 2021]** The molar solubility of $\text{Ca(OH)}_2$ in water is (given $K_{sp}(\text{Ca(OH)}_2) = 5.5 \times 10^{-6}$):
a) $1.11 \times 10^{-6}\text{ M}$
b) $1.77 \times 10^{-6}\text{ M}$
c) $1.77 \times 10^{-2}\text{ M}$
d) $1.11 \times 10^{-2}\text{ M}$

19. **[AMUEEE/JEE Pattern Practice]** When $50\text{ mL}$ of $0.2\text{ M HCl}$ is mixed with $50\text{ mL}$ of $0.4\text{ M NaOH}$ at $25^\circ\text{C}$, the pH of the resulting solution is:
a) $1.0$
b) $7.0$
c) $12.0$
d) $13.0$

20. **[AMUEEE/JEE Pattern Practice]** Equal volumes of $2.0 \times 10^{-4}\text{ M AgNO}_3$ and $2.0 \times 10^{-4}\text{ M NaCl}$ are mixed at $25^\circ\text{C}$. Given $K_{sp}(\text{AgCl}) = 1.8 \times 10^{-10}$, which statement is true?
a) $Q_{sp} = 4.0 \times 10^{-8} < K_{sp}$; no precipitate forms
b) $Q_{sp} = 1.0 \times 10^{-8} > K_{sp}$; $\text{AgCl}$ precipitates
c) $Q_{sp} = 1.0 \times 10^{-10} < K_{sp}$; solution is unsaturated
d) $Q_{sp} = K_{sp}$; exact saturation occurs

21. **[Practice Question]** For a reversible reaction at equilibrium, which of the following statements about a **catalyst** is correct?
a) It increases $K_p$ and shifts equilibrium toward products
b) It increases the forward rate constant more than the reverse rate constant
c) It lowers activation energies of both forward and reverse steps equally without altering $K$
d) It decreases the equilibrium concentration of reactants

22. **[Practice Question]** Introducing helium (inert gas) at **constant volume** into a rigid flask holding $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ at equilibrium will:
a) Shift equilibrium toward $\text{NH}_3$
b) Shift equilibrium toward $\text{N}_2$ and $\text{H}_2$
c) Produce no shift in equilibrium
d) Decrease $K_c$

23. **[Practice Question]** For the equilibrium $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$, $K_p$ is related to $K_c$ by:
a) $K_p = K_c$
b) $K_p = K_c(RT)$
c) $K_p = K_c(RT)^{-1}$
d) $K_p = K_c(RT)^2$

24. **[Practice Question]** At equilibrium for $\text{SO}_2(g) + \text{NO}_2(g) \rightleftharpoons \text{SO}_3(g) + \text{NO}(g)$, $K_c = 16$. If a reaction mixture has $[\text{SO}_2] = [\text{NO}_2] = 0.5\text{ M}$ and $[\text{SO}_3] = [\text{NO}] = 1.0\text{ M}$, the reaction will:
a) Shift forward because $Q_c = 4 < K_c$
b) Shift backward because $Q_c = 4 > K_c$
c) Remain unchanged because $Q_c = K_c$
d) Stop completely

25. **[Practice Question]** In which physical equilibrium does increasing temperature cause **less** gas to remain dissolved in liquid water (per Henry's law and Le Chatelier's principle)?
a) $\text{CO}_2(g) \rightleftharpoons \text{CO}_2(aq)$, $\Delta H < 0$
b) $\text{NaCl}(s) \rightleftharpoons \text{Na}^+(aq) + \text{Cl}^-(aq)$, $\Delta H > 0$
c) $\text{H}_2\text{O}(s) \rightleftharpoons \text{H}_2\text{O}(l)$, $\Delta H > 0$
d) $\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_2\text{O}(g)$, $\Delta H > 0$

26. **[Practice Question]** A gas dissociates as $\text{PCl}_5(g) \rightleftharpoons \text{PCl}_3(g) + \text{Cl}_2(g)$. If the equilibrium pressure is $P$ and degree of dissociation is $\alpha$, what is $K_p$?
a) $\frac{\alpha^2 P}{1 - \alpha}$
b) $\frac{\alpha^2 P}{1 - \alpha^2}$
c) $\frac{4\alpha^2 P}{1 - \alpha^2}$
d) $\frac{\alpha P}{1 + \alpha}$

27. **[Practice Question]** Which species is **amphiprotic** (can act as both a Bronsted–Lowry acid and a Bronsted–Lowry base)?
a) $\text{CO}_3^{2-}$
b) $\text{HCO}_3^-$
c) $\text{NH}_4^+$
d) $\text{Cl}^-$

28. **[Practice Question]** Which of the following is a **Lewis base**?
a) $\text{AlCl}_3$
b) $\text{BF}_3$
c) $\text{NH}_3$
d) $\text{H}^+$

29. **[Practice Question]** What is the approximate pH of a $10^{-8}\text{ M HCl}$ solution in water at $25^\circ\text{C}$? (Given $\log 1.1 = 0.04$.)
a) $8.00$
b) $7.00$
c) $6.96$
d) $6.00$

30. **[Practice Question]** What is the pH of a $0.005\text{ M}$ $\text{H}_2\text{SO}_4$ solution (assuming complete ionization of both protons) at $25^\circ\text{C}$?
a) $1.0$
b) $2.0$
c) $2.3$
d) $3.0$

31. **[Practice Question]** For a weak diprotic acid $\text{H}_2\text{A}$ of concentration $0.1\text{ M}$ with $K_{a1} = 10^{-5}$ and $K_{a2} = 10^{-11}$, what is the approximate concentration of the divalent anion $[\text{A}^{2-}]$?
a) $10^{-3}\text{ M}$
b) $10^{-5}\text{ M}$
c) $10^{-8}\text{ M}$
d) $10^{-11}\text{ M}$

32. **[Practice Question]** Which oxoacid of chlorine is the **strongest** acid?
a) $\text{HClO}$
b) $\text{HClO}_2$
c) $\text{HClO}_3$
d) $\text{HClO}_4$

33. **[Practice Question]** A weak base $\text{BOH}$ ($K_b = 4 \times 10^{-5}$) is dissolved to form a $0.1\text{ M}$ solution. What is its degree of ionization $\alpha$?
a) $0.02$
b) $0.04$
c) $0.20$
d) $0.002$

34. **[Practice Question]** If the $\text{p}K_a$ of $\text{HCN}$ is $9.2$ at $25^\circ\text{C}$, what is the $\text{p}K_b$ of its conjugate base $\text{CN}^-$?
a) $9.2$
b) $4.8$
c) $7.0$
d) $2.8$

35. **[Practice Question]** Match the four salt types with their aqueous pH at $25^\circ\text{C}$: (i) $\text{NaCl}$, (ii) $\text{NH}_4\text{Cl}$, (iii) $\text{CH}_3\text{COONa}$, (iv) $\text{CH}_3\text{COONH}_4$ (given $K_a = K_b$). Respectively, their pH values are:
a) $7,\; <7,\; >7,\; 7$
b) $7,\; >7,\; <7,\; 7$
c) $<7,\; 7,\; >7,\; >7$
d) $7,\; <7,\; <7,\; >7$

36. **[Practice Question]** What is the pH of a $0.01\text{ M}$ aqueous solution of $\text{CH}_3\text{COONa}$ at $25^\circ\text{C}$? (Given $\text{p}K_a(\text{CH}_3\text{COOH}) = 4.74$.)
a) $8.37$
b) $9.37$
c) $5.63$
d) $7.00$

37. **[Practice Question]** A buffer is prepared with $0.3\text{ M}$ $\text{CH}_3\text{COOH}$ and $0.3\text{ M}$ $\text{CH}_3\text{COONa}$ ($\text{p}K_a = 4.76$). What happens to the pH if the buffer is diluted to **twice** its original volume with pure water?
a) Increases by $0.30$
b) Decreases by $0.30$
c) Remains essentially constant at $4.76$
d) Jumps immediately to $7.00$

38. **[Practice Question]** What is the pH of a basic buffer containing $0.1\text{ M}$ $\text{NH}_4\text{OH}$ ($\text{p}K_b = 4.74$) and $1.0\text{ M}$ $\text{NH}_4\text{Cl}$ at $25^\circ\text{C}$?
a) $5.74$
b) $8.26$
c) $9.26$
d) $10.26$

39. **[Practice Question]** Which statement best explains why $\text{NaCl}$ precipitates when $\text{HCl}(g)$ is bubbled into a saturated brine solution?
a) $\text{HCl}$ reacts chemically with $\text{Na}^+$ to form solid $\text{NaH}$
b) Excess $\text{Cl}^-$ shifts $\text{NaCl}(s) \rightleftharpoons \text{Na}^+ + \text{Cl}^-$ backward (common ion effect)
c) $\text{HCl}$ lowers $K_{sp}$ of $\text{NaCl}$ directly
d) $\text{H}^+$ removes water molecules by oxidizing them

40. **[Practice Question]** What is the expression for $K_{sp}$ of $\text{Al(OH)}_3$ in terms of its molar solubility $s$ in pure water?
a) $s^4$
b) $3s^4$
c) $9s^4$
d) $27s^4$

### Answer Key
1. c
2. c
3. b
4. b
5. c
6. d
7. b
8. b
9. a
10. a
11. b
12. b
13. a
14. d
15. b
16. d
17. d
18. d
19. d
20. b
21. c
22. c
23. b
24. a
25. a
26. b
27. b
28. c
29. c
30. b
31. d
32. d
33. a
34. b
35. a
36. a
37. c
38. b
39. b
40. d

### Detailed Explanations
1. **c:** Initial equilibrium: $K_c = \frac{[\text{B}]}{[\text{A}]} = \frac{0.375}{0.5} = 0.75$. After adding $0.1\text{ mol A}$ in $1\text{ L}$: $[\text{A}]_0 = 0.6$, $[\text{B}]_0 = 0.375$. Let $x$ react forward: $\frac{0.375 + x}{0.6 - x} = 0.75 \implies 0.375 + x = 0.45 - 0.75x \implies 1.75x = 0.075 \implies x \approx 0.0429\text{ M}$. New values: $[\text{A}] = 0.6 - 0.0429 = 0.557\text{ M}$, $[\text{B}] = 0.375 + 0.0429 = 0.418\text{ M}$.
2. **c:** $\Delta n_g = 0$, so $V$ cancels: $K_c = \frac{2^2}{2 \times 2} = 1$. After adding $1\text{ mol}$ each of $\text{P}_2$ and $\text{Q}_2$: moles are $(3, 3, 2)$. Let $x$ of each react: $\frac{(2 + 2x)^2}{(3 - x)^2} = 1 \implies \frac{2 + 2x}{3 - x} = 1 \implies 3x = 1 \implies x = \frac{1}{3} \approx 0.333$. New moles: $\text{P}_2 = \text{Q}_2 = 3 - 0.333 = 2.67$, $\text{PQ} = 2 + 0.667 = 2.67$.
3. **b:** Desired $\text{pOH} = 14 - 9 = 5.0$. Using Henderson equation: $5.0 = 5.699 + \log\left(\frac{[\text{Salt}]}{[\text{Base}]}\right) \implies \log\left(\frac{[\text{Salt}]}{[\text{Base}]}\right) = -0.699 = -\log 5 \implies \frac{[\text{Salt}]}{[\text{Base}]} = \frac{1}{5}$. Because $\text{HCl}$ and $\text{B}$ have equal molarity ($0.02\text{ M}$), $\text{salt} \propto x$ and leftover $\text{base} \propto (y - x)$. Hence $\frac{x}{y - x} = \frac{1}{5} \implies y = 6x$. With $x + y = 100\text{ mL}$: $7x = 100 \implies x = 14.3\text{ mL}$, $y = 85.7\text{ mL}$.
4. **b:** For $\text{A}(g) \rightleftharpoons \text{B}(g) + \text{C}(g)$, $K_p = \frac{\alpha^2 p}{1 - \alpha^2}$. Since $K_p$ depends *only* on temperature, raising total pressure $p$ forces $\alpha$ to **decrease** (matching Le Chatelier's principle: fewer gas moles lie on the left).
5. **c:** Start with $1\text{ mol AB}_2$: at equilibrium, $n_{\text{AB}_2} = 1 - x$, $n_{\text{AB}} = x$, $n_{\text{B}_2} = x/2$, total moles $n_T = 1 + x/2$. Since $x \ll 1$, $n_T \approx 1$ and $1 - x \approx 1$. Thus $K_p = \frac{(x p)(x p/2)^{1/2}}{p} = \frac{x^{3/2} p^{1/2}}{\sqrt{2}}$. Squaring: $K_p^2 = \frac{x^3 p}{2} \implies x = \left(\frac{2K_p^2}{p}\right)^{1/3}$.
6. **d:** The target equation is obtained by **reversing** the given reaction and **multiplying by $2$**. Therefore $K_c' = \left(\frac{1}{K_c}\right)^2 = \left(\frac{1}{4.9 \times 10^{-2}}\right)^2 = (20.41)^2 \approx 416.5 \approx 416$.
7. **b:** Here $\Delta n_g = 2 - (1 + 1) = 0$, so $K_p = \frac{n_{\text{HI}}^2}{n_{\text{H}_2} n_{\text{I}_2}}$. With equal moles ($n_{\text{HI}} = n_{\text{H}_2} = n_{\text{I}_2}$), $K_p = 1 = 10 \times 10^{-1} \implies x = 10$.
8. **b:** In aqueous solution, the equilibrium is $\text{Cr}_2\text{O}_7^{2-} + 2\text{OH}^- \rightleftharpoons 2\text{CrO}_4^{2-} + \text{H}_2\text{O}$ (orange dichromate $\to$ yellow chromate). Adding $\text{OH}^-$ (**basic medium**) shifts equilibrium to the **right**.
9. **a:** Both statements are correct! Passing $\text{HCl}(g)$ sharply boosts $[\text{Cl}^-]$ (common ion effect), causing the ionic product to exceed $K_{sp}$ so that white crystalline turbidity of $\text{BaCl}_2$ appears in saturated $\text{BaCl}_2$ (Statement I) and pure $\text{NaCl}$ precipitates in saturated $\text{NaCl}$ (Statement II).
10. **a:** All species are aqueous with stoichiometric coefficient $1$, so $K_c = \frac{[\text{FeSCN}^{2+}]}{[\text{Fe}^{3+}][\text{SCN}^-]}$ (products over reactants).
11. **b:** For $1\text{ mol A}$ initially: equilibrium moles are $1 - \alpha$, $\alpha$, and $\frac{\alpha}{2}$, giving $n_T = 1 + \frac{\alpha}{2} = \frac{2 + \alpha}{2}$. Partial pressures: $P_A = \frac{2(1 - \alpha)P}{2 + \alpha}$, $P_B = \frac{2\alpha P}{2 + \alpha}$, $P_C = \frac{\alpha P}{2 + \alpha}$. Therefore $K_p = \frac{P_B P_C^{1/2}}{P_A} = \frac{\alpha P \cdot (\alpha P)^{1/2}}{(1 - \alpha)(2 + \alpha)^{1/2}} = \frac{\alpha^{3/2} P^{1/2}}{(2 + \alpha)^{1/2}(1 - \alpha)}$.
12. **b:** Convert solubility from $\text{g}/100\text{ mL}$ to $\text{mol L}^{-1}$: $s = \frac{W \times 1000}{M \times 100} = \frac{10W}{M}$. For $\text{Ca}_3(\text{PO}_4)_2$: $K_{sp} = (3s)^3(2s)^2 = 108s^5 = 108 \times 10^5\left(\frac{W}{M}\right)^5 = 1.08 \times 10^7\left(\frac{W}{M}\right)^5 \approx 10^7\left(\frac{W}{M}\right)^5$.
13. **a:** Both statements are correct! The acid/base nature of a WA+WB salt depends on the relative strengths of $K_a$ and $K_b$ (Statement II). For $(\text{NH}_4)_2\text{CO}_3$, $K_b(\text{NH}_4\text{OH}) \approx 1.8 \times 10^{-5}$ is vastly greater than $K_{a2}(\text{H}_2\text{CO}_3) \approx 4.7 \times 10^{-11}$, so $\text{CO}_3^{2-}$ hydrolyzes much more strongly than $\text{NH}_4^+$, making the solution basic (Statement I).
14. **d:** Methyl orange is indeed a weak organic acid indicator (Statement I true). However, in acidic medium it adopts the **red quinonoid** form, which is **more deeply colored** than the **yellow benzenoid** form present in basic medium (Statement II false).
15. **b:** Methyl orange (pH $3.1$–$4.4$) suits strong acid vs weak base titrations where the equivalence point is acidic (Statement I true). For acetic acid (weak acid) vs $\text{NaOH}$ (strong base), the equivalence point is basic ($\text{pH} \approx 8.8$), so phenolphthalein ($8.2$–$10.0$) **IS** suitable — making Statement II false.
16. **d:** Calculate $[\text{Ag}^+]$ needed to start precipitation of each salt:
    - For $\text{AgCl}$: $[\text{Ag}^+] = \frac{K_{sp}}{[\text{Cl}^-]} = \frac{1.7 \times 10^{-10}}{0.1} = 1.7 \times 10^{-9}\text{ M}$.
    - For $\text{Ag}_2\text{CrO}_4$: $[\text{Ag}^+] = \sqrt{\frac{K_{sp}}{[\text{CrO}_4^{2-}]}} = \sqrt{\frac{1.9 \times 10^{-12}}{10^{-3}}} \approx 4.36 \times 10^{-5}\text{ M}$.
    Since $\text{AgCl}$ requires a far lower $[\text{Ag}^+]$ ($1.7 \times 10^{-9} \ll 4.36 \times 10^{-5}$), **$\text{AgCl}$ precipitates first**.
17. **d:** At $\text{pH} = 3$, $[\text{H}^+] = 10^{-3}\text{ M}$. Cyanide ions react with $\text{H}^+$ to form weak acid $\text{HCN}$, boosting solubility: $s = \sqrt{K_{sp}\left(1 + \frac{[\text{H}^+]}{K_a}\right)} = \sqrt{2.2 \times 10^{-16}\left(1 + \frac{10^{-3}}{6.2 \times 10^{-10}}\right)} \approx \sqrt{3.55 \times 10^{-10}} \approx 1.88 \times 10^{-5} \approx 1.9 \times 10^{-5}\text{ M}$.
18. **d:** $\text{Ca(OH)}_2(s) \rightleftharpoons \text{Ca}^{2+} + 2\text{OH}^- \implies K_{sp} = 4s^3 = 5.5 \times 10^{-6} \implies s^3 = 1.375 \times 10^{-6} \implies s = (1.375)^{1/3} \times 10^{-2} \approx 1.11 \times 10^{-2}\text{ M}$.
19. **d:** Acid $= 50 \times 0.2 = 10\text{ mmol H}^+$; base $= 50 \times 0.4 = 20\text{ mmol OH}^-$. Excess $\text{OH}^- = 10\text{ mmol}$ in total volume $100\text{ mL}$, so $[\text{OH}^-] = \frac{10}{100} = 0.1 = 10^{-1}\text{ M} \implies \text{pOH} = 1.0 \implies \text{pH} = 14 - 1.0 = 13.0$.
20. **b:** Mixing equal volumes halves each ion concentration: $[\text{Ag}^+] = [\text{Cl}^-] = 1.0 \times 10^{-4}\text{ M}$. Thus $Q_{sp} = (1.0 \times 10^{-4})^2 = 1.0 \times 10^{-8}$. Since $Q_{sp} = 1.0 \times 10^{-8} > K_{sp} = 1.8 \times 10^{-10}$, **$\text{AgCl}$ precipitates**.
21. **c:** A catalyst lowers the activation energy of both forward and reverse pathways by the exact same amount, speeding up attainment of equilibrium without changing $K$ or equilibrium concentrations.
22. **c:** At **constant volume**, adding an inert gas increases total pressure but leaves the partial pressures and molar concentrations of $\text{N}_2, \text{H}_2$, and $\text{NH}_3$ completely unchanged $\implies$ no shift!
23. **b:** $\Delta n_g = (1 + 1) - 1 = +1$. Thus $K_p = K_c(RT)^1 = K_c(RT)$.
24. **a:** $Q_c = \frac{1.0 \times 1.0}{0.5 \times 0.5} = \frac{1.0}{0.25} = 4$. Because $Q_c = 4 < K_c = 16$, the reaction shifts **forward** to produce more products.
25. **a:** Dissolving gas in water ($\text{CO}_2(g) \rightleftharpoons \text{CO}_2(aq)$) is exothermic ($\Delta H < 0$). Raising temperature shifts equilibrium backward (endothermic direction), expelling dissolved gas.
26. **b:** For $\text{PCl}_5 \rightleftharpoons \text{PCl}_3 + \text{Cl}_2$, equilibrium moles are $1 - \alpha, \alpha, \alpha$ ($n_T = 1 + \alpha$), giving $K_p = \frac{(\alpha P/(1+\alpha))^2}{(1-\alpha)P/(1+\alpha)} = \frac{\alpha^2 P}{1 - \alpha^2}$.
27. **b:** $\text{HCO}_3^-$ can donate a proton (to give $\text{CO}_3^{2-}$) OR accept a proton (to give $\text{H}_2\text{CO}_3$), making it amphiprotic.
28. **c:** $\text{NH}_3$ has a lone pair of electrons on nitrogen ready to donate, making it a Lewis base. ($\text{AlCl}_3, \text{BF}_3, \text{H}^+$ are all electron-pair acceptors = Lewis acids.)
29. **c:** Including water's autoionization: $[\text{H}^+]_{\text{total}} \approx 10^{-8} + 10^{-7} = 1.1 \times 10^{-7}\text{ M} \implies \text{pH} = 7 - \log(1.1) = 7 - 0.04 = 6.96$ (acidic, strictly $< 7$).
30. **b:** $\text{H}_2\text{SO}_4$ is diprotic, yielding $[\text{H}^+] = 2 \times 0.005 = 0.01 = 10^{-2}\text{ M} \implies \text{pH} = 2.0$.
31. **d:** For a weak diprotic acid with $K_{a1} \gg K_{a2}$, $[\text{H}^+] \approx [\text{HA}^-] \approx \sqrt{K_{a1} C}$, so $[\text{A}^{2-}] \approx K_{a2} = 10^{-11}\text{ M}$.
32. **d:** Acid strength of chlorine oxoacids rises with the oxidation state of Cl (more terminal O atoms withdraw electron density, weakening $\text{O}-\text{H}$): $\text{HClO} < \text{HClO}_2 < \text{HClO}_3 < \text{HClO}_4$.
33. **a:** $\alpha = \sqrt{\frac{K_b}{C}} = \sqrt{\frac{4 \times 10^{-5}}{10^{-1}}} = \sqrt{4 \times 10^{-4}} = 2 \times 10^{-2} = 0.02$.
34. **b:** For any conjugate acid–base pair at $25^\circ\text{C}$, $\text{p}K_a + \text{p}K_b = 14$. Hence $\text{p}K_b(\text{CN}^-) = 14 - 9.2 = 4.8$.
35. **a:** $\text{NaCl}$ (SA+SB) $= 7$; $\text{NH}_4\text{Cl}$ (SA+WB) $< 7$; $\text{CH}_3\text{COONa}$ (WA+SB) $> 7$; $\text{CH}_3\text{COONH}_4$ (WA+WB with $K_a = K_b$) $= 7$.
36. **a:** WA+SB salt (basic): $\text{pH} = 7 + \frac{1}{2}\text{p}K_a + \frac{1}{2}\log C = 7 + \frac{4.74}{2} + \frac{\log(10^{-2})}{2} = 7 + 2.37 - 1.00 = 8.37$.
37. **c:** Dilution changes $[\text{Salt}]$ and $[\text{Acid}]$ by the exact same factor, so the ratio $[\text{Salt}]/[\text{Acid}]$ stays $1$ and $\text{pH} = \text{p}K_a = 4.76$ remains essentially unchanged!
38. **b:** For a basic buffer, $\text{pOH} = \text{p}K_b + \log\left(\frac{[\text{Salt}]}{[\text{Base}]}\right) = 4.74 + \log\left(\frac{1.0}{0.1}\right) = 4.74 + 1 = 5.74$. Therefore $\text{pH} = 14 - 5.74 = 8.26$.
39. **b:** HCl supplies a huge surge of the common ion $\text{Cl}^-$, pushing $\text{NaCl}(s) \rightleftharpoons \text{Na}^+ + \text{Cl}^-$ backward until $Q_{sp}$ returns to $K_{sp}$, precipitating pure $\text{NaCl}$.
40. **d:** $\text{Al(OH)}_3(s) \rightleftharpoons \text{Al}^{3+} + 3\text{OH}^- \implies K_{sp} = (s)(3s)^3 = 27s^4$.
