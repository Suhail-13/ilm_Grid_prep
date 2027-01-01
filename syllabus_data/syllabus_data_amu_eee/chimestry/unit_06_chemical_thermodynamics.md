# Unit 06: Chemical Thermodynamics (Class 11)

## Complete List of AMUEEE Topics

- **Topic 6.1: Systems, Properties, Work, Heat and First Law of Thermodynamics** — Open, closed, and isolated systems; surroundings and boundary; extensive vs intensive properties; state vs path functions; IUPAC Chemistry sign convention; First Law ($\Delta U = q + w$); expansion work (reversible and irreversible isothermal expansion, free expansion, adiabatic process); enthalpy ($H = U + PV$) and $\Delta H = \Delta U + \Delta n_g RT$; heat capacity ($C_p$, $C_v$, molar vs specific, Mayer's relation).
- **Topic 6.2: Calorimetry, Enthalpy Types and Hess's Law** — Measurement of $\Delta U$ (bomb calorimeter) and $\Delta H$ (coffee-cup calorimeter); Hess's law of constant heat summation; Kirchhoff's relation; standard enthalpies of formation, combustion, bond dissociation (and mean bond enthalpy), atomization, sublimation, fusion, vaporization, ionization, lattice, hydration, solution, dilution, and neutralization.
- **Topic 6.3: Entropy, Second Law and Gibbs Free Energy** — Spontaneity; entropy ($S$) as a measure of disorder and state function; entropy change of ideal gases and phase transitions; Second Law and $\Delta S_{\text{total}}$; Third Law (brief); Gibbs free energy ($G = H - TS$, $\Delta G = \Delta H - T\Delta S$); four spontaneity sign cases and crossover temperature; standard Gibbs energy and equilibrium constant ($\Delta G^\circ = -RT\ln K$); van't Hoff plot ($\log_{10} K$ vs $1/T$) and equilibrium criteria (including pressure effect on phase equilibrium).

---

## Topic 6.1: Systems, Properties, Work, Heat and First Law of Thermodynamics

#### 1. Ground-Zero Foundation

Imagine you are totally new to thermodynamics. Let's build every idea from scratch:

- **What is Thermodynamics?** Literally *heat-power* (*therme* = heat, *dynamis* = power). In chemistry, it answers two life-or-death questions about any reaction: (1) *How much energy is absorbed or released?* and (2) *Will the reaction happen on its own?* (Notice: it says **nothing** about *how fast* a reaction happens — that belongs to Chemical Kinetics.)
- **Energy:** The capacity to do work or transfer heat. SI unit: **joule (J)**. Commonly in chemistry we use **kilojoule (kJ)** where $1\text{ kJ} = 1000\text{ J}$, and $1\text{ L}\cdot\text{atm} = 101.325\text{ J}$ (or $1\text{ L}\cdot\text{bar} = 100\text{ J}$).
- **Heat ($q$) vs Temperature ($T$):** Students constantly mix these up!
  - **Temperature ($T$)** measures the *average kinetic energy* of molecules — basically how "hot" something is (intensity). Unit: Kelvin ($\text{K} = {}^\circ\text{C} + 273.15$).
  - **Heat ($q$)** is energy *in transit* flowing from a hotter object to a colder object purely because of a temperature difference. Think of temperature like the *height of water* in a tank, and heat like the *flow of water* moving from a higher tank to a lower one. A bathtub at $40^\circ\text{C}$ holds far more thermal energy than a single cup of coffee at $90^\circ\text{C}$!
- **Internal Energy ($U$):** The *total* energy stored inside a chemical substance — translational, rotational, and vibrational kinetic energies of molecules, plus electronic, bond, and intermolecular potential energies. We can never measure absolute $U$, only its *change* $\Delta U = U_{\text{final}} - U_{\text{initial}}$.
- **System, Boundary, and Surroundings:**
  - **System:** The exact portion of the universe we choose to study (e.g., reactants inside a beaker).
  - **Surroundings:** Everything *outside* the system that can interact with it.
  - **Universe:** $\text{Universe} = \text{System} + \text{Surroundings}$.
  - **Boundary:** The real or imaginary wall separating the system from the surroundings (it can be rigid or movable, conducting/diathermal or insulating/adiabatic).
- **Three Types of Systems:**
  - **Open system:** Exchanges **both matter and energy** with surroundings (e.g., hot tea in an open cup — steam escapes and heat escapes).
  - **Closed system:** Exchanges **energy only**, **no matter** (e.g., boiling water in a sealed rigid flask or capped metal kettle).
  - **Isolated system:** Exchanges **neither matter nor energy** (e.g., an ideal sealed thermos flask; the entire universe itself is isolated).
- **IUPAC Chemistry Sign Convention (The Bank Account Rule!):**
  Before touching a single formula, lock this rule in your head forever: **Treat the system as your personal bank account!**
  - Energy **entering** the system = **positive ($+$)** (a deposit!).
    - Heat absorbed by the system (endothermic): $q > 0$.
    - Work done **on** the system (compression, volume shrinks): $w > 0$.
  - Energy **leaving** the system = **negative ($-$)** (a withdrawal!).
    - Heat lost/released by the system (exothermic): $q < 0$.
    - Work done **by** the system (expansion, volume grows): $w < 0$.
  - *Physics Warning!* In Physics textbooks, work done *by* the gas is taken as positive ($W_{\text{by}} > 0$) and the First Law is written $\Delta U = Q - W$. In **Chemistry (IUPAC)**, $w$ is work done *on* the system, so expansion work is **negative** and the First Law is $\Delta U = q + w$. Both mean the exact same physical truth: if the gas pushes a piston out, it spends its own energy!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 340" width="820" height="340" role="img" aria-label="Open, closed, and isolated systems with IUPAC Chemistry sign convention box">
  <defs>
    <marker id="u06t1-arr-red" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
    <marker id="u06t1-arr-blue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/>
    </marker>
    <marker id="u06t1-arr-green" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="820" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">Three Types of Thermodynamic Systems &amp; IUPAC Chemistry Sign Convention</text>

  <!-- Open System -->
  <rect x="28" y="48" width="160" height="175" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="108" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0369a1">OPEN SYSTEM</text>
  <rect x="68" y="112" width="80" height="68" rx="4" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <line x1="68" y1="112" x2="148" y2="112" stroke="#f8fafc" stroke-width="3"/>
  <rect x="70" y="138" width="76" height="40" fill="#7dd3fc" opacity="0.8"/>
  <line x1="96" y1="128" x2="96" y2="85" stroke="#2563eb" stroke-width="2" marker-end="url(#u06t1-arr-blue)"/>
  <line x1="120" y1="88" x2="120" y2="126" stroke="#2563eb" stroke-width="2" marker-end="url(#u06t1-arr-blue)"/>
  <line x1="150" y1="150" x2="176" y2="150" stroke="#dc2626" stroke-width="2" marker-end="url(#u06t1-arr-red)"/>
  <line x1="40" y1="150" x2="66" y2="150" stroke="#dc2626" stroke-width="2" marker-end="url(#u06t1-arr-red)"/>
  <text x="108" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#0f172a">Matter: YES (blue)</text>
  <text x="108" y="213" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#dc2626">Energy: YES (red)</text>

  <!-- Closed System -->
  <rect x="206" y="48" width="160" height="175" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="286" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#7c2d12">CLOSED SYSTEM</text>
  <rect x="246" y="112" width="80" height="68" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
  <rect x="244" y="106" width="84" height="8" rx="2" fill="#78350f"/>
  <rect x="248" y="138" width="76" height="40" fill="#fcd34d" opacity="0.8"/>
  <text x="286" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">Sealed lid</text>
  <line x1="328" y1="150" x2="354" y2="150" stroke="#dc2626" stroke-width="2" marker-end="url(#u06t1-arr-red)"/>
  <line x1="218" y1="150" x2="244" y2="150" stroke="#dc2626" stroke-width="2" marker-end="url(#u06t1-arr-red)"/>
  <text x="286" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#64748b">Matter: NO</text>
  <text x="286" y="213" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#dc2626">Energy: YES (red)</text>

  <!-- Isolated System -->
  <rect x="384" y="48" width="160" height="175" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="464" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#065f46">ISOLATED SYSTEM</text>
  <rect x="416" y="104" width="96" height="82" rx="6" fill="#d1fae5" stroke="#065f46" stroke-width="6"/>
  <rect x="424" y="112" width="80" height="66" rx="3" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <rect x="426" y="138" width="76" height="38" fill="#6ee7b7" opacity="0.75"/>
  <text x="464" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#065f46">Insulated + sealed</text>
  <text x="464" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#64748b">Matter: NO</text>
  <text x="464" y="213" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#64748b">Energy: NO</text>

  <!-- IUPAC Sign Convention Box -->
  <rect x="564" y="48" width="230" height="270" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="679" y="70" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#9a3412">IUPAC SIGN CONVENTION</text>
  <text x="679" y="86" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#7c2d12">(Bank Account Rule: ΔU = q + w)</text>

  <rect x="619" y="118" width="120" height="86" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
  <text x="679" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">SYSTEM</text>
  <text x="679" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">Internal Energy U</text>

  <!-- Arrows IN (positive) -->
  <line x1="572" y1="142" x2="616" y2="142" stroke="#059669" stroke-width="2.5" marker-end="url(#u06t1-arr-green)"/>
  <text x="594" y="135" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#059669">q &gt; 0</text>
  <line x1="572" y1="180" x2="616" y2="180" stroke="#059669" stroke-width="2.5" marker-end="url(#u06t1-arr-green)"/>
  <text x="594" y="173" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#059669">w &gt; 0</text>

  <!-- Arrows OUT (negative) -->
  <line x1="741" y1="142" x2="786" y2="142" stroke="#dc2626" stroke-width="2.5" marker-end="url(#u06t1-arr-red)"/>
  <text x="764" y="135" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">q &lt; 0</text>
  <line x1="741" y1="180" x2="786" y2="180" stroke="#dc2626" stroke-width="2.5" marker-end="url(#u06t1-arr-red)"/>
  <text x="764" y="173" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">w &lt; 0</text>

  <text x="679" y="226" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#059669">IN (deposit): +q absorbed, +w on sys</text>
  <text x="679" y="244" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#dc2626">OUT (spend): −q released, −w by sys</text>
  <rect x="580" y="256" width="198" height="48" rx="6" fill="#ffedd5" stroke="#fb923c" stroke-width="1"/>
  <text x="679" y="275" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#9a3412">Expansion: ΔV &gt; 0 ⇒ w = −PΔV &lt; 0</text>
  <text x="679" y="292" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#9a3412">Compression: ΔV &lt; 0 ⇒ w &gt; 0</text>

  <!-- Bottom note strip -->
  <rect x="28" y="238" width="516" height="80" rx="8" fill="#eef2ff" stroke="#818cf8" stroke-width="1.2"/>
  <text x="44" y="260" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#312e81">Quick Comparison vs Physics Convention:</text>
  <text x="44" y="280" font-family="Arial, sans-serif" font-size="11.5" fill="#1e1b4b">• Chemistry (IUPAC):  ΔU = q + w   (w = work done ON system; expansion w &lt; 0)</text>
  <text x="44" y="299" font-family="Arial, sans-serif" font-size="11.5" fill="#1e1b4b">• Physics textbooks:  ΔU = Q − W   (W = work done BY system; expansion W &gt; 0)</text>
</svg>

#### 2. Everyday Intuition

- **Extensive vs Intensive Properties (The "Cut It in Half" Test):** Take a glass of water at $30^\circ\text{C}$ and pour half into another glass.
  - Quantities that drop to **half** depend on amount → **Extensive** (mass $m$, volume $V$, moles $n$, internal energy $U$, enthalpy $H$, entropy $S$, Gibbs energy $G$, total heat capacity $C$).
  - Quantities that stay the **same** are independent of amount → **Intensive** (temperature $T$, pressure $P$, density $\rho$, viscosity, surface tension, refractive index, boiling point, pH, concentration/molarity, specific heat capacity $c$, molar quantities like $V_m$, $U_m$, $H_m$, $\Delta_f H^\ominus$).
  - *Ratio rule:* $\dfrac{\text{Extensive}}{\text{Extensive}} = \text{Intensive}$ (e.g., $\rho = \dfrac{m}{V}$, $M = \dfrac{m}{n}$, $P = \dfrac{F}{A}$).
- **State Functions vs Path Functions (The Mountain Climb Analogy):** Two hikers start at base camp ($1000\text{ m}$) and reach the summit ($2500\text{ m}$). One takes a short steep cliff; the other takes a long zigzag trail.
  - **Change in altitude** ($2500 - 1000 = 1500\text{ m}$) is identical for both → **State function** (depends *only* on initial and final states, NOT the route!). In thermodynamics: $P, V, T, U, H, S, G$ are state functions. Around any complete round trip (cyclic process), $\Delta(\text{state function}) = 0$.
  - **Distance walked and calories burned** depend heavily on the zigzag trail → **Path functions**. In thermodynamics: **heat ($q$) and work ($w$)** are path functions!
- **Why Enthalpy ($H$) Exists:** Most chemistry happens in **open beakers** at constant atmospheric pressure ($P \approx 1\text{ atm}$), where gases expand slightly and push back the atmosphere. Instead of tracking both $\Delta U$ and that annoying $P\Delta V$ work every time, chemists bundle them into one convenient state function: $H = U + PV$.

#### 3. Step-by-Step Concept Mechanism

1. **First Law of Thermodynamics (Conservation of Energy):**
   Energy can neither be created nor destroyed, only converted between forms. For any closed system:
   $$\Delta U = q + w$$
   For an isolated system ($q = 0, w = 0$), $\Delta U = 0$ (total energy of the universe is constant). For any cyclic process, $\Delta U = 0 \implies q = -w$.

2. **Pressure–Volume Work ($P$–$V$ work):**
   When a gas moves a piston of area $A$ by distance $dl$ against external pressure $P_{\text{ext}}$, the volume changes by $dV = A\,dl$, and:
   $$\delta w = -P_{\text{ext}}\,dV \implies w = -\int_{V_i}^{V_f} P_{\text{ext}}\,dV$$
   - **Case A — Constant external pressure (irreversible expansion/compression):**
     $$w_{\text{irrev}} = -P_{\text{ext}}(V_f - V_i) = -P_{\text{ext}}\Delta V$$
   - **Case B — Free expansion into vacuum ($P_{\text{ext}} = 0$):**
     $$w = 0$$
     (If the process is also isothermal for an ideal gas, $\Delta U = 0 \implies q = 0$.)
   - **Case C — Reversible isothermal expansion/compression of an ideal gas:**
     The process runs infinitely slowly through equilibrium states, so $P_{\text{ext}} = P_{\text{gas}} = \dfrac{nRT}{V}$ at every instant (and since $T$ is constant for an ideal gas, $\Delta U = 0 \implies q = -w$):
     $$w_{\text{rev}} = -\int_{V_i}^{V_f} \frac{nRT}{V}\,dV = -nRT\ln\left(\frac{V_f}{V_i}\right) = -2.303\,nRT\log_{10}\left(\frac{V_f}{V_i}\right)$$
     Using Boyle's law ($P_i V_i = P_f V_f \implies V_f / V_i = P_i / P_f$):
     $$w_{\text{rev}} = -2.303\,nRT\log_{10}\left(\frac{P_i}{P_f}\right)$$
     Notice: For expansion between the same $V_i$ and $V_f$, $|w_{\text{rev}}| > |w_{\text{irrev}}|$ (a reversible process extracts the *maximum* expansion work!). For compression, $w_{\text{rev}} < w_{\text{irrev}}$ (minimum work needed to compress reversibly).
   - **Case D — Constant volume (isochoric, $\Delta V = 0$):**
     $$w = 0 \implies q_V = \Delta U$$
   - **Case E — Adiabatic process ($q = 0$, no heat crosses boundary):**
     $$\Delta U = w = n C_v \Delta T$$

3. **Enthalpy ($H$) and the Link Between $\Delta H$ and $\Delta U$:**
   Define $H = U + PV$. Because $U, P, V$ are all state functions, $H$ is also a **state function** and an **extensive property**.
   At constant pressure ($P_{\text{ext}} = P = \text{const}$):
   $$\Delta H = \Delta U + P\Delta V$$
   Substituting $\Delta U = q_P + w = q_P - P\Delta V$:
   $$\Delta H = q_P$$
   *(Key magic: $q$ and $w$ are normally path functions, yet $q_V = \Delta U$ and $q_P = \Delta H$ behave like state functions!)*
   For a chemical reaction involving ideal gases at constant $T$ and $P$, $P\Delta V = \Delta n_g RT$, giving the famous bridge equation:
   $$\Delta H = \Delta U + \Delta n_g RT$$
   where $\Delta n_g = (\text{total moles of gaseous products}) - (\text{total moles of gaseous reactants})$. Ignore solids ($s$), liquids ($l$), and aqueous species ($aq$)!

4. **Work in an Open Chemical Reaction:**
   At constant $T$ and $P$, if gas moles change:
   $$w = -P\Delta V = -\Delta n_g RT$$
   (In a closed rigid vessel, $\Delta V = 0$, so $w = 0$.)

5. **Heat Capacity ($C$, $c$, $C_m$, $C_p$, $C_v$):**
   The heat required to raise the temperature of a sample by $1\text{ K}$ (or $1^\circ\text{C}$):
   $$q = C\Delta T = m c \Delta T = n C_m \Delta T$$
   - Total heat capacity $C$ (extensive, $\text{J K}^{-1}$); specific heat capacity $c = C/m$ (intensive, $\text{J g}^{-1}\text{K}^{-1}$); molar heat capacity $C_m = C/n = M \cdot c$ (intensive, $\text{J mol}^{-1}\text{K}^{-1}$).
   - At constant volume: $q_V = \Delta U = n C_v \Delta T$, so $C_v = \left(\dfrac{\partial U}{\partial T}\right)_V$.
   - At constant pressure: $q_P = \Delta H = n C_p \Delta T$, so $C_p = \left(\dfrac{\partial H}{\partial T}\right)_P$.
   - **Mayer's relation (for 1 mol ideal gas):** Since $H - U = PV = RT$, differentiating with respect to $T$ gives:
     $$C_p - C_v = R$$
   - Standard ideal-gas values:
     - Monatomic (He, Ne, Ar): $C_v = \frac{3}{2}R$, $C_p = \frac{5}{2}R$, $\gamma = C_p/C_v = \frac{5}{3} \approx 1.67$.
     - Diatomic (rigid rotor: $\text{H}_2, \text{N}_2, \text{O}_2$): $C_v = \frac{5}{2}R$, $C_p = \frac{7}{2}R$, $\gamma = \frac{7}{5} = 1.40$.
     - Non-linear polyatomic (rigid): $C_v = 3R$, $C_p = 4R$, $\gamma = \frac{4}{3} \approx 1.33$.

#### 4. Symbols & Conditions

- $U$, $\Delta U$ — Internal energy / change (extensive, state function; units: J or kJ).
- $H$, $\Delta H$ — Enthalpy / change, $H = U + PV$ (extensive, state function; $\Delta H = q_P$ at constant $P$).
- $q$ — Heat transferred (path function; $+q$ absorbed, $-q$ released; $q_V = \Delta U$, $q_P = \Delta H$).
- $w$ — Work done *on* the system (path function; $+w$ compression, $-w$ expansion; $1\text{ L}\cdot\text{atm} = 101.325\text{ J}$).
- $R$ — Universal gas constant: $8.314\text{ J mol}^{-1}\text{K}^{-1} = 0.0821\text{ L}\cdot\text{atm mol}^{-1}\text{K}^{-1} = 1.987\text{ cal mol}^{-1}\text{K}^{-1}$.
- $T$ — Absolute temperature in **Kelvin** ($\text{K} = {}^\circ\text{C} + 273.15$); note $\Delta T(\text{K}) = \Delta T({}^\circ\text{C})$.
- $\Delta n_g$ — $(\text{moles of gaseous products}) - (\text{moles of gaseous reactants})$ **only**; never count $(s)$, $(l)$, or $(aq)$.
- $C_p, C_v$ — Molar heat capacities at constant $P$ and $V$ (valid as $C_p - C_v = R$ specifically for an **ideal gas**; for solids/liquids $C_p \approx C_v$).

#### 5. Common Mistakes & Traps

- **Mixing Chemistry and Physics sign conventions:** In Chemistry, expansion gives **$w = -\text{ve}$** and $\Delta U = q + w$. Always re-read "work done *by* the gas = $200\text{ J}$" and translate immediately to $w = -200\text{ J}$.
- **Counting solids or liquids in $\Delta n_g$:** For $\text{CaCO}_3(s) \to \text{CaO}(s) + \text{CO}_2(g)$, $\Delta n_g = 1 - 0 = +1$ (NOT $2 - 1$).
- **Forgetting J vs kJ in $\Delta H = \Delta U + \Delta n_g RT$:** $\Delta U$ is almost always given in **kJ**, while $R = 8.314$ produces **J**! Always divide $\Delta n_g RT$ by $1000$ before adding to kJ.
- **Using $\log_{10}$ without the $2.303$ factor:** $\ln x = 2.303\log_{10} x$. Never write $w_{\text{rev}} = -nRT\log_{10}(V_f/V_i)$!
- **Flipping $P_i/P_f$ in isothermal work:** Since $V_f/V_i = P_i/P_f$, expansion means $V_f > V_i$ and $P_i > P_f$, so $\log_{10}(P_i/P_f) > 0$ and $w_{\text{rev}} < 0$.
- **Assuming $q = w$ in a cyclic process:** Since $\Delta U = 0 = q + w$, the true relation is **$q = -w$**, not $q = w$.
- **Calling $\Delta_f H^\ominus$ or $C_m$ extensive:** Standard *molar* quantities (per mole) are **intensive**! Only total $H, U, S, G, C$ are extensive.

#### 6. Speed Shortcuts

- **Quick $RT$ values:** At $T = 298\text{ K}$, $RT \approx 2.48\text{ kJ mol}^{-1}$; at $T = 300\text{ K}$, $RT \approx 2.494 \approx 2.5\text{ kJ mol}^{-1}$. At $T = 298\text{ K}$, $2.303 RT \approx 5.71\text{ kJ mol}^{-1}$.
- **Compare $\Delta H$ and $\Delta U$ instantly:**
  - $\Delta n_g > 0 \implies \Delta H > \Delta U$ (algebraically; watch signs when both are negative!).
  - $\Delta n_g = 0 \implies \Delta H = \Delta U$.
  - $\Delta n_g < 0 \implies \Delta H < \Delta U$.
- **Logarithm mental table:** $\log_{10} 2 = 0.301$, $\log_{10} 3 = 0.477$, $\log_{10} 5 = 0.699$, $\log_{10} 10 = 1$.
- **Unit trap check:** $1\text{ L}\cdot\text{atm} = 101.3\text{ J} \approx 0.1\text{ kJ}$ (specifically $101.325\text{ J}$). $1\text{ cal} = 4.184\text{ J}$.
- **Free expansion / isothermal ideal gas:** Ideal gas + constant $T \implies \Delta U = 0$ and $\Delta H = 0$ *always* (whether reversible, irreversible, or free expansion!).

### Solved Examples

#### Example 1: First Law and Sign Convention (Ground-Zero)
A gas inside a cylinder absorbs $450\text{ J}$ of heat from its surroundings and expands, doing $180\text{ J}$ of work on the surroundings. Calculate $\Delta U$.

**Solution:**
1. Apply the IUPAC Chemistry bank-account rule:
   - Heat absorbed enters the system: $q = +450\text{ J}$.
   - Expansion work is done *by* the system (leaves it): $w = -180\text{ J}$.
2. Apply the First Law:
   $$\Delta U = q + w = (+450\text{ J}) + (-180\text{ J}) = +270\text{ J}$$
The internal energy of the gas **increases by $270\text{ J}$**.

#### Example 2: Reversible vs Irreversible Isothermal Expansion
Calculate the work done when $2\text{ mol}$ of an ideal gas expands isothermally at $300\text{ K}$ from $5\text{ L}$ to $50\text{ L}$: (a) reversibly, and (b) irreversibly against a constant external pressure of $1\text{ atm}$. ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$, $1\text{ L}\cdot\text{atm} = 101.325\text{ J}$.)

**Solution:**
- **(a) Reversible isothermal expansion:**
  $$w_{\text{rev}} = -2.303\,nRT\log_{10}\left(\frac{V_f}{V_i}\right)$$
  $$w_{\text{rev}} = -2.303 \times 2 \times 8.314 \times 300 \times \log_{10}\left(\frac{50}{5}\right) = -2.303 \times 4988.4 \times 1 = -11488.3\text{ J} \approx -11.49\text{ kJ}$$
- **(b) Irreversible isothermal expansion:**
  $$w_{\text{irrev}} = -P_{\text{ext}}(V_f - V_i) = -1\text{ atm} \times (50 - 5)\text{ L} = -45\text{ L}\cdot\text{atm}$$
  Convert to Joules:
  $$w_{\text{irrev}} = -45 \times 101.325 = -4559.6\text{ J} \approx -4.56\text{ kJ}$$
Notice $|w_{\text{rev}}| = 11.49\text{ kJ} > |w_{\text{irrev}}| = 4.56\text{ kJ}$: reversible expansion delivers maximum work output!

#### Example 3: Converting $\Delta U$ to $\Delta H$ for Benzene Combustion
The complete combustion of $1\text{ mol}$ of liquid benzene at $298\text{ K}$ gives $\Delta U = -3263.9\text{ kJ mol}^{-1}$:
$$\text{C}_6\text{H}_6(l) + \frac{15}{2}\text{O}_2(g) \longrightarrow 6\text{CO}_2(g) + 3\text{H}_2\text{O}(l)$$
Calculate $\Delta H$ at $298\text{ K}$ ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$).

**Solution:**
1. Compute $\Delta n_g$ counting **only gases** (ignore liquid $\text{C}_6\text{H}_6$ and liquid $\text{H}_2\text{O}$):
   $$\Delta n_g = 6 - \frac{15}{2} = 6 - 7.5 = -1.5$$
2. Convert $\Delta n_g RT$ from Joules to kilojoules:
   $$\Delta n_g RT = (-1.5)(8.314)(298)\text{ J} = -3716.4\text{ J} \approx -3.72\text{ kJ mol}^{-1}$$
3. Substitute into $\Delta H = \Delta U + \Delta n_g RT$:
   $$\Delta H = -3263.9 + (-3.72) = -3267.62\text{ kJ mol}^{-1}$$

#### Example 4: Work Done by an Open Chemical Reaction
Calculate the work done when $1\text{ mol}$ of iron dissolves in excess dilute $\text{HCl}$ at $300\text{ K}$: (a) in an open beaker, and (b) in a sealed rigid flask.
$$\text{Fe}(s) + 2\text{HCl}(aq) \longrightarrow \text{FeCl}_2(aq) + \text{H}_2(g)$$

**Solution:**
- **(a) Open beaker (constant pressure):** Here $\Delta n_g = 1 - 0 = +1\text{ mol}$ (only $\text{H}_2(g)$ is gaseous).
  $$w = -P\Delta V = -\Delta n_g RT = -(1)(8.314)(300) = -2494.2\text{ J} \approx -2.49\text{ kJ}$$
  The negative sign shows the expanding $\text{H}_2$ gas does $2.49\text{ kJ}$ of work pushing back the atmosphere.
- **(b) Sealed rigid flask (constant volume):** $\Delta V = 0 \implies w = 0$.

#### Example 5: $\Delta U$ and $\Delta H$ Using $C_v$ and $C_p$
When $3\text{ mol}$ of a monatomic ideal gas ($C_v = \frac{3}{2}R$, $C_p = \frac{5}{2}R$) is heated from $300\text{ K}$ to $400\text{ K}$, calculate $\Delta U$ and $\Delta H$ ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$).

**Solution:**
Given $n = 3\text{ mol}$ and $\Delta T = 400 - 300 = 100\text{ K}$:
1. Change in internal energy (depends only on $T$ for an ideal gas):
   $$\Delta U = n C_v \Delta T = 3 \times \frac{3}{2}(8.314) \times 100 = 4.5 \times 831.4 = 3741.3\text{ J} \approx 3.74\text{ kJ}$$
2. Change in enthalpy:
   $$\Delta H = n C_p \Delta T = 3 \times \frac{5}{2}(8.314) \times 100 = 7.5 \times 831.4 = 6235.5\text{ J} \approx 6.24\text{ kJ}$$
*Cross-check:* $\Delta H - \Delta U = nR\Delta T = 3(8.314)(100) = 2494.2\text{ J}$, and $6235.5 - 3741.3 = 2494.2\text{ J}$! Exact match.

### "Try These" Practice Questions

1. **[JEE Main 2026]** A cup of water at $5^\circ\text{C}$ (system) is placed in a microwave oven and the oven is turned on for one minute during which the water begins to boil. Which of the following options is true?
a) $q = +\text{ve},\; w = 0,\; \Delta U = -\text{ve}$
b) $q = +\text{ve},\; w = -\text{ve},\; \Delta U = -\text{ve}$
c) $q = -\text{ve},\; w = -\text{ve},\; \Delta U = -\text{ve}$
d) $q = +\text{ve},\; w = -\text{ve},\; \Delta U = +\text{ve}$

2. **[AMUEEE/JEE Pattern Practice]** $2\text{ mol}$ of an ideal gas expands reversibly and isothermally at $300\text{ K}$ from a pressure of $10\text{ atm}$ to $1\text{ atm}$. The work done is ($R = 8.3\text{ J mol}^{-1}\text{K}^{-1}$):
a) $+11.47\text{ kJ}$
b) $-11.47\text{ kJ}$
c) $-4.98\text{ kJ}$
d) $-22.94\text{ kJ}$

3. **[AMUEEE/JEE Pattern Practice]** For the gas-phase synthesis $\text{N}_2(g) + 3\text{H}_2(g) \longrightarrow 2\text{NH}_3(g)$, the value of $\Delta H - \Delta U$ at temperature $T$ is:
a) $+2RT$
b) $-RT$
c) $-2RT$
d) $0$

4. **[AMUEEE/JEE Pattern Practice]** Which set contains **only intensive** properties?
a) Mass, density, temperature
b) Density, molar enthalpy, refractive index
c) Volume, heat capacity, internal energy
d) Enthalpy, entropy, pressure

5. **[AMUEEE/JEE Pattern Practice]** For $1\text{ mol}$ of a diatomic ideal gas (rigid rotor, no vibration), the ratio $\gamma = C_p / C_v$ and the difference $C_p - C_v$ are respectively:
a) $1.4,\; R$
b) $1.67,\; R$
c) $1.4,\; 2R$
d) $1.33,\; R$

6. **[Practice Question]** Hot coffee kept inside a perfectly sealed and perfectly insulated thermos flask represents:
a) An open system
b) A closed system
c) An isolated system
d) A diathermal system

7. **[Practice Question]** A gas is compressed isothermally from $8\text{ L}$ to $3\text{ L}$ against a constant external pressure of $2\text{ atm}$. The work done **on** the gas is:
a) $-10\text{ L}\cdot\text{atm}$
b) $+10\text{ L}\cdot\text{atm}$
c) $-6\text{ L}\cdot\text{atm}$
d) $+6\text{ L}\cdot\text{atm}$

8. **[Practice Question]** During an isothermal free expansion of an ideal gas into vacuum ($P_{\text{ext}} = 0$), which set of values holds?
a) $q = 0,\; w = 0,\; \Delta U = 0$
b) $q > 0,\; w < 0,\; \Delta U = 0$
c) $q = 0,\; w > 0,\; \Delta U > 0$
d) $q < 0,\; w = 0,\; \Delta U < 0$

9. **[Practice Question]** For which of the following reactions is $\Delta H$ equal to $\Delta U$?
a) $\text{PCl}_5(g) \longrightarrow \text{PCl}_3(g) + \text{Cl}_2(g)$
b) $\text{CaCO}_3(s) \longrightarrow \text{CaO}(s) + \text{CO}_2(g)$
c) $\text{H}_2(g) + \text{I}_2(g) \longrightarrow 2\text{HI}(g)$
d) $2\text{SO}_2(g) + \text{O}_2(g) \longrightarrow 2\text{SO}_3(g)$

10. **[Practice Question]** Which of the following thermodynamic quantities is a **path function**?
a) Enthalpy ($H$)
b) Internal energy ($U$)
c) Work ($w$)
d) Gibbs energy ($G$)

11. **[Practice Question]** During an adiabatic expansion of an ideal gas, $w = -600\text{ J}$. What are $q$ and $\Delta U$?
a) $q = +600\text{ J},\; \Delta U = 0$
b) $q = 0,\; \Delta U = +600\text{ J}$
c) $q = -600\text{ J},\; \Delta U = 0$
d) $q = 0,\; \Delta U = -600\text{ J}$

12. **[Practice Question]** For any cyclic process performed on an ideal gas, which statement is always true?
a) $q = 0$
b) $w = 0$
c) $q = w$
d) $\Delta U = 0$ and $\Delta H = 0$

13. **[Practice Question]** Calculate $\Delta H - \Delta U$ for $2\text{CO}(g) + \text{O}_2(g) \longrightarrow 2\text{CO}_2(g)$ at $300\text{ K}$ ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$):
a) $+2.49\text{ kJ}$
b) $-2.49\text{ kJ}$
c) $-4.99\text{ kJ}$
d) $+4.99\text{ kJ}$

14. **[Practice Question]** Which expression correctly connects molar heat capacity ($C_m$) and specific heat capacity ($c$) for a pure substance of molar mass $M$?
a) $C_m = c \cdot M$
b) $C_m = c / M$
c) $C_m = c + M$
d) $C_m = M / c$

15. **[Practice Question]** A closed system releases $320\text{ J}$ of heat to the surroundings while $500\text{ J}$ of work is done **on** the system. What is $\Delta U$?
a) $+180\text{ J}$
b) $-180\text{ J}$
c) $+820\text{ J}$
d) $-820\text{ J}$

#### Answer Key
1. d
2. b
3. c
4. b
5. a
6. c
7. b
8. a
9. c
10. c
11. d
12. d
13. b
14. a
15. a

#### Step-by-Step Solutions
1. **d:** Microwave energy enters the water, so $q = +\text{ve}$. As water heats and boils, expanding steam pushes back the atmosphere, so the system does work and $w = -\text{ve}$. Because $q$ absorbed greatly exceeds the expansion work $|w|$ (and temperature rises from $5^\circ\text{C}$ to boiling), $\Delta U = q + w = +\text{ve}$.
2. **b:** $w_{\text{rev}} = -2.303\,nRT\log_{10}(P_i/P_f) = -2.303 \times 2 \times 8.3 \times 300 \times \log_{10}(10/1) = -2.303 \times 4980 = -11468.9\text{ J} \approx -11.47\text{ kJ}$.
3. **c:** $\Delta n_g = n_p - n_r = 2 - (1 + 3) = -2$. Hence $\Delta H - \Delta U = \Delta n_g RT = -2RT$.
4. **b:** Density, molar enthalpy (per mole), and refractive index are independent of sample size, so all three are intensive. The other options include extensive properties (mass, volume, heat capacity, $U$, $H$, $S$).
5. **a:** For a rigid diatomic ideal gas, $C_v = \frac{5}{2}R$ and $C_p = \frac{7}{2}R$, giving $\gamma = C_p/C_v = 7/5 = 1.4$ and $C_p - C_v = R$.
6. **c:** A perfectly sealed and insulated thermos flask prevents exchange of both matter and energy, defining an isolated system.
7. **b:** Compression has $\Delta V = 3 - 8 = -5\text{ L}$. Thus $w = -P_{\text{ext}}\Delta V = -2(-5) = +10\text{ L}\cdot\text{atm}$ (positive because work enters the system).
8. **a:** In vacuum $P_{\text{ext}} = 0 \implies w = 0$. For an ideal gas at constant $T$, $\Delta U = 0$. By the First Law, $q = \Delta U - w = 0$.
9. **c:** $\Delta H = \Delta U$ when $\Delta n_g = 0$. For $\text{H}_2(g) + \text{I}_2(g) \to 2\text{HI}(g)$, $\Delta n_g = 2 - 2 = 0$. (Options a, b, d have $\Delta n_g = +1, +1, -1$.)
10. **c:** $H$, $U$, and $G$ are state functions. Work ($w$) and heat ($q$) depend on the path taken between states.
11. **d:** Adiabatic means no heat transfer ($q = 0$). From $\Delta U = q + w$, we get $\Delta U = 0 + (-600) = -600\text{ J}$.
12. **d:** In a cyclic process, initial and final states coincide, so every state function has zero net change: $\Delta U = 0$ and $\Delta H = 0$ (while $q = -w$, not $q = w$).
13. **b:** $\Delta n_g = 2 - (2 + 1) = -1$. Thus $\Delta H - \Delta U = (-1)(8.314)(300) = -2494.2\text{ J} \approx -2.49\text{ kJ}$.
14. **a:** Molar heat capacity is heat capacity per mole: $C_m = c \times M$ (check units: $\text{J g}^{-1}\text{K}^{-1} \times \text{g mol}^{-1} = \text{J mol}^{-1}\text{K}^{-1}$).
15. **a:** Heat released means $q = -320\text{ J}$; work done *on* the system means $w = +500\text{ J}$. Therefore $\Delta U = -320 + 500 = +180\text{ J}$.

---

## Topic 6.2: Calorimetry, Enthalpy Types and Hess's Law

#### 1. Ground-Zero Foundation

In Topic 6.1 we met $\Delta U = q_V$ and $\Delta H = q_P$. Now a natural question arises: **How do chemists actually measure the heat of a reaction in the laboratory?** That technique is called **calorimetry** (measuring heat via temperature change in an insulated container):

- **Bomb Calorimeter (measures $\Delta U$):** A reaction (usually combustion) occurs inside a thick, sealed **steel bomb** submerged in water. Because the steel walls cannot expand, **volume is constant ($\Delta V = 0, w = 0$)**, so the heat transferred equals $q_V = \Delta U$.
- **Coffee-Cup Calorimeter (measures $\Delta H$):** Two nested polystyrene cups open to atmospheric pressure hold an aqueous reaction (like acid–base neutralization or dissolving a salt). Because **pressure is constant ($P \approx 1\text{ atm}$)**, the heat transferred equals $q_P = \Delta H$.
- **The Calorimetry Conservation Principle:** Whatever heat the reaction *releases*, the calorimeter and water *absorb* (and vice versa):
  $$q_{\text{rxn}} = -q_{\text{cal}} = -C_{\text{cal}}\Delta T = -m c \Delta T$$
  Notice the minus sign! If the thermometer reading **rises** ($\Delta T > 0$), the water gained heat, meaning the reaction *lost* heat → **exothermic** ($\Delta H < 0$ or $\Delta U < 0$). If the cup feels **cold** ($\Delta T < 0$), the reaction absorbed heat → **endothermic** ($\Delta H > 0$).
- **Standard State Reference:** Chemists compare reactions fairly by picking one universal reference state: **pure substance at $P = 1\text{ bar}$** (and usually $T = 298\text{ K}$). Every **element in its most stable physical form (allotrope)** at $1\text{ bar}$ and $298\text{ K}$ is assigned zero standard enthalpy of formation ($\Delta_f H^\ominus = 0$): e.g., $\text{C(graphite)}$, $\text{H}_2(g)$, $\text{O}_2(g)$, $\text{N}_2(g)$, $\text{Cl}_2(g)$, $\text{Br}_2(l)$, $\text{I}_2(s)$, $\text{S(rhombic)}$, $\text{Hg}(l)$, $\text{Fe}(s)$. *(Warning: $\text{C(diamond)}$, $\text{O}_3(g)$, and white/red vs black phosphorus exceptions are tested heavily — diamond and ozone do NOT have $\Delta_f H^\ominus = 0$!)*

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 330" width="820" height="330" role="img" aria-label="Hess law energy triangle cycle and exothermic vs endothermic enthalpy profiles">
  <defs>
    <marker id="u06t2-arr-dk" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0f172a"/>
    </marker>
    <marker id="u06t2-arr-bl" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/>
    </marker>
    <marker id="u06t2-arr-rd" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
    <marker id="u06t2-arr-gr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="820" height="330" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">Hess's Law Triangle Energy Cycle &amp; Reaction Enthalpy Profiles</text>

  <!-- Left panel: Hess's Law Triangle -->
  <rect x="24" y="46" width="370" height="264" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="209" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1e3a8a">Hess's Law: Same Start, Same Finish ⇒ Same ΔH</text>

  <!-- Nodes -->
  <rect x="52" y="106" width="126" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="115" y="125" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">A: C(s) + O₂(g)</text>
  <text x="115" y="141" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e40af">Initial State</text>

  <rect x="250" y="106" width="118" height="44" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="2"/>
  <text x="309" y="125" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#065f46">C: CO₂(g)</text>
  <text x="309" y="141" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#047857">Final State</text>

  <rect x="136" y="218" width="150" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="211" y="237" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#92400e">B: CO(g) + ½O₂(g)</text>
  <text x="211" y="253" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#b45309">Intermediate State</text>

  <!-- Direct route A -> C -->
  <line x1="180" y1="128" x2="246" y2="128" stroke="#0f172a" stroke-width="2.5" marker-end="url(#u06t2-arr-dk)"/>
  <text x="213" y="99" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0f172a">Direct: ΔH₁</text>
  <text x="213" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">−393.5 kJ</text>

  <!-- Detour A -> B -> C -->
  <line x1="115" y1="152" x2="174" y2="215" stroke="#2563eb" stroke-width="2.2" marker-end="url(#u06t2-arr-bl)"/>
  <text x="108" y="192" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#2563eb">ΔH₂ = −110.5 kJ</text>

  <line x1="252" y1="216" x2="306" y2="153" stroke="#2563eb" stroke-width="2.2" marker-end="url(#u06t2-arr-bl)"/>
  <text x="322" y="192" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#2563eb">ΔH₃ = −283.0 kJ</text>

  <rect x="64" y="272" width="290" height="28" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <text x="209" y="290" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#1e3a8a">ΔH₁ = ΔH₂ + ΔH₃   (−393.5 = −110.5 − 283.0)</text>

  <!-- Right panel: Exothermic vs Endothermic profiles -->
  <rect x="414" y="46" width="382" height="264" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3"/>
  <text x="605" y="68" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">Enthalpy Profiles vs Reaction Coordinate</text>

  <!-- Exothermic sub-plot -->
  <text x="510" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">EXOTHERMIC (ΔH &lt; 0)</text>
  <line x1="436" y1="242" x2="436" y2="104" stroke="#334155" stroke-width="1.5" marker-end="url(#u06t2-arr-dk)"/>
  <line x1="436" y1="242" x2="588" y2="242" stroke="#334155" stroke-width="1.5" marker-end="url(#u06t2-arr-dk)"/>
  <text x="427" y="114" text-anchor="end" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#334155">H</text>
  <line x1="446" y1="150" x2="486" y2="150" stroke="#dc2626" stroke-width="3"/>
  <text x="478" y="143" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#7f1d1d">Reactants (H_R)</text>
  <line x1="538" y1="214" x2="580" y2="214" stroke="#059669" stroke-width="3"/>
  <text x="559" y="230" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#065f46">Products (H_P)</text>
  <path d="M486,150 Q512,98 538,214" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="510" y1="150" x2="510" y2="211" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#u06t2-arr-rd)"/>
  <line x1="486" y1="214" x2="538" y2="214" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="512" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#dc2626">H_P &lt; H_R  ⇒  heat released</text>
  <text x="512" y="280" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Cup feels HOT (e.g. combustion)</text>

  <!-- Divider -->
  <line x1="604" y1="88" x2="604" y2="294" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Endothermic sub-plot -->
  <text x="699" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#2563eb">ENDOTHERMIC (ΔH &gt; 0)</text>
  <line x1="624" y1="242" x2="624" y2="104" stroke="#334155" stroke-width="1.5" marker-end="url(#u06t2-arr-dk)"/>
  <line x1="624" y1="242" x2="778" y2="242" stroke="#334155" stroke-width="1.5" marker-end="url(#u06t2-arr-dk)"/>
  <text x="615" y="114" text-anchor="end" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#334155">H</text>
  <line x1="634" y1="212" x2="676" y2="212" stroke="#059669" stroke-width="3"/>
  <text x="668" y="228" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#065f46">Reactants (H_R)</text>
  <line x1="726" y1="146" x2="768" y2="146" stroke="#2563eb" stroke-width="3"/>
  <text x="747" y="139" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e3a8a">Products (H_P)</text>
  <path d="M676,212 Q704,96 726,146" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="702" y1="212" x2="702" y2="149" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#u06t2-arr-bl)"/>
  <line x1="676" y1="146" x2="726" y2="146" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="702" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#2563eb">H_P &gt; H_R  ⇒  heat absorbed</text>
  <text x="702" y="280" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Cup feels COLD (e.g. ice melting)</text>

  <text x="605" y="300" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#64748b">Reaction Coordinate (progress →)</text>
</svg>

#### 2. Everyday Intuition

- **Hess's Law (The Elevator vs Stairs Rule):** Suppose you ride an elevator straight from Floor 1 to Floor 5 (direct path), or you take the stairs Floor 1 → Floor 3 → Floor 5 (two-step detour). Your total vertical climb is **identical** either way! Because enthalpy $H$ is a state function, the total $\Delta H$ of a reaction is **the same** whether it happens in one step or five steps. That lets chemists calculate $\Delta H$ for impossible-to-measure reactions (like $\text{C(diamond)} \to \text{C(graphite)}$ or forming $\text{CH}_4$ directly from graphite and hydrogen!).
- **Breaking vs Making Bonds (The Magnet Analogy):** Pulling two stuck magnets *apart* costs energy (breaking bonds is **always endothermic**, $+$). Snapping two magnets *together* releases energy with a loud click (forming bonds is **always exothermic**, $-$). A reaction is exothermic overall when the new bonds formed are **stronger** (release more energy) than the old bonds broken!
- **Enthalpy of Solution (Salt Dissolving):** To dissolve solid $\text{KCl}$ in water, you first pay an energy *fee* to smash the crystal into gaseous ions ($\Delta_{\text{lattice}} H_{\text{diss}} > 0$), and then collect a *cashback* when water molecules hug those ions ($\Delta_{\text{hyd}} H < 0$). Whether dissolving feels hot or cold depends on which number is bigger!

#### 3. Step-by-Step Concept Mechanism

1. **Hess's Law of Constant Heat Summation:**
   If reaction $A \to C$ equals $A \to B$ followed by $B \to C$, then $\Delta H_1 = \Delta H_2 + \Delta H_3$.
   **Three algebraic rules for manipulating thermochemical equations:**
   - **Reverse** an equation $\implies$ **flip the sign** of $\Delta H$.
   - **Multiply/divide** all coefficients by $n$ $\implies$ **multiply/divide** $\Delta H$ by $n$.
   - **Add/subtract** equations $\implies$ **add/subtract** their $\Delta H$ values (cancel species appearing identically on both sides, matching physical states!).

2. **Standard Enthalpy Types (Watch the "1 Mole" Definition!):**
   - **Enthalpy of formation ($\Delta_f H^\ominus$):** Enthalpy change when **1 mol** of a compound forms from its constituent **elements in their standard states**.
     $$\Delta_r H^\ominus = \sum \nu_p\,\Delta_f H^\ominus(\text{products}) - \sum \nu_r\,\Delta_f H^\ominus(\text{reactants})$$
   - **Enthalpy of combustion ($\Delta_c H^\ominus$):** Enthalpy change when **1 mol** of a substance undergoes **complete** combustion in excess $\text{O}_2$ (always **negative / exothermic**!).
     $$\Delta_r H^\ominus = \sum \nu_r\,\Delta_c H^\ominus(\text{reactants}) - \sum \nu_p\,\Delta_c H^\ominus(\text{products})$$
   - **Bond dissociation enthalpy ($\Delta_{\text{bond}} H^\ominus$) & mean bond enthalpy:** Energy needed to break **1 mol** of a specific covalent bond in the **gaseous** state (always positive). For gaseous reactions:
     $$\Delta_r H^\ominus \approx \sum \text{BE}(\text{bonds broken in reactants}) - \sum \text{BE}(\text{bonds formed in products})$$
     *(For polyatomic molecules like $\text{CH}_4$, the 4 successive $\text{C}-\text{H}$ cleavage steps have slightly different energies, so we use the **mean/average** bond enthalpy $= \frac{1}{4}\Delta_a H^\ominus(\text{CH}_4)$.)*
   - **Enthalpy of atomization ($\Delta_a H^\ominus$):** Enthalpy change to break **1 mol** of a substance into isolated **gaseous atoms** (e.g., $\text{H}_2(g) \to 2\text{H}(g)$; $\text{CH}_4(g) \to \text{C}(g) + 4\text{H}(g)$). Note for a solid metal or graphite, $\Delta_a H^\ominus = \Delta_{\text{sub}} H^\ominus$.
   - **Phase transition enthalpies (for 1 mol at transition temperature):**
     - **Fusion:** solid $\to$ liquid ($\Delta_{\text{fus}} H^\ominus > 0$; freezing is $-\Delta_{\text{fus}} H^\ominus$).
     - **Vaporization:** liquid $\to$ gas ($\Delta_{\text{vap}} H^\ominus > 0$; condensation is $-\Delta_{\text{vap}} H^\ominus$).
     - **Sublimation:** solid $\to$ gas ($\Delta_{\text{sub}} H^\ominus = \Delta_{\text{fus}} H^\ominus + \Delta_{\text{vap}} H^\ominus$ at the same $T$).
   - **Enthalpy of ionization ($\Delta_i H^\ominus$):** Energy required to remove an electron from 1 mol of isolated gaseous atoms (always $> 0$).
   - **Lattice enthalpy ($\Delta_{\text{lattice}} H^\ominus$):** Energy needed to separate 1 mol of an ionic solid into gaseous ions (endothermic, $+$) — *Watch out!* Some exams define lattice energy as the *formation* of 1 mol crystal from gaseous ions (exothermic, $-$, e.g., $-z$ in a problem statement). Always read the sign given in the question!
   - **Hydration enthalpy ($\Delta_{\text{hyd}} H^\ominus$):** Heat released when 1 mol of gaseous ions becomes infinitely diluted in water (always $< 0$).
   - **Enthalpy of solution ($\Delta_{\text{sol}} H^\ominus$):** Dissolving 1 mol of solute in excess/infinite solvent:
     $$\Delta_{\text{sol}} H^\ominus = \Delta_{\text{lattice}} H^\ominus(\text{dissociation, }+ve) + \Delta_{\text{hyd}} H^\ominus(-ve)$$
     *(For finite solvent, $\Delta_{\text{sol}} H$ depends on the exact number of solvent moles added!)*
   - **Enthalpy of dilution ($\Delta_{\text{dil}} H^\ominus$):** Enthalpy change when a concentrated solution is diluted further with more solvent:
     $$\Delta_{\text{dil}} H = \Delta_{\text{sol}} H(\text{more dilute}) - \Delta_{\text{sol}} H(\text{less dilute})$$
   - **Enthalpy of neutralization ($\Delta_{\text{neut}} H^\ominus$):** Heat released when **1 mol of $\text{H}^+$** reacts with **1 mol of $\text{OH}^-$** to form **1 mol of $\text{H}_2\text{O}(l)$**. For *any* strong acid + strong base in dilute solution: $\Delta_{\text{neut}} H^\ominus \approx -57.3\text{ kJ mol}^{-1}$ ($-13.7\text{ kcal mol}^{-1}$). If either acid or base is weak, $|\Delta_{\text{neut}} H| < 57.3\text{ kJ mol}^{-1}$ because some heat is used up to ionize the weak electrolyte:
     $$\Delta_{\text{neut}} H(\text{weak}) = \Delta_{\text{ion}} H + (-57.3\text{ kJ mol}^{-1})$$

3. **Born–Haber Cycle (Conceptual Chain for $\text{MX}(s)$):**
   To form $1\text{ mol}$ of ionic solid $\text{NaCl}(s)$ from $\text{Na}(s) + \frac{1}{2}\text{Cl}_2(g)$, Hess's law links five steps: sublimation of $\text{Na}(s)$ + ionization of $\text{Na}(g)$ + $\frac{1}{2}$ dissociation of $\text{Cl}_2(g)$ + electron gain of $\text{Cl}(g)$ + lattice formation $\text{Na}^+(g) + \text{Cl}^-(g) \to \text{NaCl}(s)$ = $\Delta_f H^\ominus(\text{NaCl}, s)$.

4. **Kirchhoff's Law (Temperature Dependence of $\Delta_r H$):**
   When $\Delta C_p = \sum C_p(\text{products}) - \sum C_p(\text{reactants})$ is approximately constant over $[T_1, T_2]$:
   $$\Delta_r H(T_2) - \Delta_r H(T_1) = \Delta C_p\,(T_2 - T_1)$$
   *(For multi-step cooling/freezing, add $n C_p \Delta T$ for each phase segment plus $\pm n\Delta_{\text{phase}} H$ at the transition temperature!)*

#### 4. Symbols & Conditions

- $C_{\text{cal}}$ — Total heat capacity of calorimeter (units: $\text{J K}^{-1}$ or $\text{kJ K}^{-1}$); $q_V = -C_{\text{cal}}\Delta T$ (bomb), $q_P = -m c \Delta T$ (coffee cup).
- $\Delta_f H^\ominus$ — Standard enthalpy of formation (**1 mol product**, from standard-state **elements**; zero for standard elements).
- $\Delta_c H^\ominus$ — Standard enthalpy of combustion (**1 mol reactant** burned completely in $\text{O}_2$; always $< 0$).
- $\text{BE}$ / $\Delta_{\text{bond}} H^\ominus$ — Bond dissociation / mean bond enthalpy (**gaseous** bonds only; always $> 0$).
- $\Delta_{\text{sub}} H^\ominus$, $\Delta_{\text{fus}} H^\ominus$, $\Delta_{\text{vap}} H^\ominus$ — Sublimation, fusion, vaporization enthalpies (always $> 0$ for solid→liquid→gas; reverse signs for freezing/condensation!).
- $\Delta_{\text{sol}} H^\ominus$, $\Delta_{\text{dil}} H^\ominus$ — Enthalpies of solution and dilution (depend on amount of solvent unless at infinite dilution).
- $\nu_p, \nu_r$ — Stoichiometric coefficients of products and reactants in the balanced equation.
- Standard state: $P = 1\text{ bar}$, typically $T = 298\text{ K}$ ($25^\circ\text{C}$).

#### 5. Common Mistakes & Traps

- **Flipping "Products − Reactants" vs "Reactants − Products":**
  - **Formation ($\Delta_f H^\ominus$):** **Products − Reactants**.
  - **Combustion ($\Delta_c H^\ominus$)** and **Bond Enthalpies ($\text{BE}$):** **Reactants − Products**! (Easy check: breaking reactant bonds costs $+$, forming product bonds releases $-$.)
- **Forgetting the "per 1 mole" check:** $\text{H}_2(g) + \text{Cl}_2(g) \to 2\text{HCl}(g)$ gives $\Delta_r H^\ominus = -184\text{ kJ}$, so $\Delta_f H^\ominus(\text{HCl}) = -92\text{ kJ mol}^{-1}$ (divide by 2!).
- **Treating heat written on the RHS as positive $\Delta H$:** In $A \to B + 50\text{ kJ}$, heat is *released* (exothermic!), so $\Delta H = -50\text{ kJ}$. In $A + 50\text{ kJ} \to B$, heat is *absorbed* ($\Delta H = +50\text{ kJ}$).
- **Forgetting solid/liquid sublimation before bond enthalpy:** Bond enthalpies apply to **gaseous** atoms/molecules only — graphite must first be sublimed ($\Delta_{\text{sub}} H(\text{C})$) before forming $\text{C}-\text{H}$ bonds!
- **Mixing J and kJ in freezing/heating sums:** $\Delta_{\text{fus}} H$ is usually in **kJ mol$^{-1}$** while $C_p$ is in **J mol$^{-1}$K$^{-1}$**! Convert both to Joules (multiply kJ by $1000$) or both to kJ.
- **Misreading lattice energy sign:** If a question says "lattice energy of $\text{KCl}$ is $-z$" (formation from ions), the energy required to *break* the crystal during dissolution is **$+z$**, so $\Delta_{\text{sol}} H = z - (x + y)$.

#### 6. Speed Shortcuts

- **One-word formula memory:** "**F**ormation = **P** minus **R**" (F→P–R); "**B**ond & **C**ombustion = **R** minus **P**" (BC→R–P).
- **Cancel identical spectator bonds:** When finding $\Delta_r H$ of hydrogenation/substitution using bond enthalpies, only count bonds that actually *change* (e.g., $\text{C}=\text{C} + \text{H}-\text{H} \to \text{C}-\text{C} + 2\text{C}-\text{H}$).
- **Isotope bond strength fact:** Heavier isotope bonds (like $\text{D}-\text{D}$ vs $\text{H}-\text{H}$) have lower zero-point vibrational energy, so they are slightly *stronger* ($E_D - E_H \approx 7.5\text{ kJ mol}^{-1}$).
- **Largest $\Delta T$ on acid–base mixing:** Pick the pair with (1) **strong** acid + **strong** base, (2) **maximum millimoles** neutralized (limited by the limiting reagent!), and (3) **smallest total final volume** (since $\Delta T = q/(mc)$).
- **Phase heating shortcut:** Cooling/freezing gives **all negative** $\Delta H$ terms; heating/melting/boiling gives **all positive** $\Delta H$ terms.

### Solved Examples

#### Example 1: Bomb Calorimeter Calculation ($\Delta U$ and $\Delta H$)
When $0.5\text{ g}$ of graphite ($M = 12\text{ g mol}^{-1}$) is completely burned in a bomb calorimeter of heat capacity $20.7\text{ kJ K}^{-1}$, the temperature rises by $0.79\text{ K}$. Find $\Delta U$ and $\Delta H$ per mole of graphite burned.

**Solution:**
1. Heat absorbed by the calorimeter:
   $$q_{\text{cal}} = C_{\text{cal}}\Delta T = 20.7 \times 0.79 = 16.353\text{ kJ}$$
2. Heat released by reaction at constant volume: $q_V = -16.353\text{ kJ}$.
3. Moles of graphite burned: $n = \dfrac{0.5}{12} = \dfrac{1}{24}\text{ mol}$.
4. Molar internal energy change:
   $$\Delta U = \frac{-16.353}{1/24} = -16.353 \times 24 = -392.47\text{ kJ mol}^{-1}$$
5. For $\text{C}(s) + \text{O}_2(g) \to \text{CO}_2(g)$, $\Delta n_g = 1 - 1 = 0$, so:
   $$\Delta H = \Delta U + 0 = -392.5\text{ kJ mol}^{-1}$$

#### Example 2: Coffee-Cup Calorimeter (Enthalpy of Neutralization)
$50\text{ mL}$ of $1.0\text{ M HCl}$ is mixed with $50\text{ mL}$ of $1.0\text{ M NaOH}$ in a coffee-cup calorimeter. The temperature rises by $6.85\text{ K}$. Assume total solution mass $= 100\text{ g}$ and $c = 4.18\text{ J g}^{-1}\text{K}^{-1}$. Find $\Delta_{\text{neut}} H$ per mole of water formed.

**Solution:**
1. Heat gained by solution:
   $$q_{\text{soln}} = m c \Delta T = 100 \times 4.18 \times 6.85 = 2863.3\text{ J}$$
2. Heat released by neutralization at constant pressure: $q_P = -2863.3\text{ J}$.
3. Moles of $\text{H}_2\text{O}$ formed: $n = 0.050\text{ L} \times 1.0\text{ mol L}^{-1} = 0.050\text{ mol}$.
4. Enthalpy of neutralization:
   $$\Delta_{\text{neut}} H = \frac{-2863.3\text{ J}}{0.050\text{ mol}} = -57266\text{ J mol}^{-1} \approx -57.27\text{ kJ mol}^{-1}$$

#### Example 3: Reaction Enthalpy from $\Delta_f H^\ominus$
Calculate $\Delta_r H^\ominus$ for the blast-furnace reduction $\text{Fe}_2\text{O}_3(s) + 3\text{CO}(g) \to 2\text{Fe}(s) + 3\text{CO}_2(g)$, given $\Delta_f H^\ominus$ ($\text{kJ mol}^{-1}$): $\text{Fe}_2\text{O}_3(s) = -824.2$, $\text{CO}(g) = -110.5$, $\text{CO}_2(g) = -393.5$.

**Solution:**
Remember $\Delta_f H^\ominus(\text{Fe}, s) = 0$ (element in standard state). Using **Products − Reactants**:
$$\sum \Delta_f H^\ominus(\text{products}) = 2(0) + 3(-393.5) = -1180.5\text{ kJ}$$
$$\sum \Delta_f H^\ominus(\text{reactants}) = 1(-824.2) + 3(-110.5) = -824.2 - 331.5 = -1155.7\text{ kJ}$$
$$\Delta_r H^\ominus = -1180.5 - (-1155.7) = -24.8\text{ kJ mol}^{-1}$$

#### Example 4: Hess's Law for $\Delta_f H^\ominus(\text{CH}_4, g)$
Given:
(i) $\text{C}(s) + \text{O}_2(g) \to \text{CO}_2(g)$, $\Delta H_1 = -393.5\text{ kJ mol}^{-1}$
(ii) $\text{H}_2(g) + \frac{1}{2}\text{O}_2(g) \to \text{H}_2\text{O}(l)$, $\Delta H_2 = -285.8\text{ kJ mol}^{-1}$
(iii) $\text{CH}_4(g) + 2\text{O}_2(g) \to \text{CO}_2(g) + 2\text{H}_2\text{O}(l)$, $\Delta H_3 = -890.3\text{ kJ mol}^{-1}$
Find $\Delta_f H^\ominus(\text{CH}_4, g)$.

**Solution:**
Target equation: $\text{C}(s) + 2\text{H}_2(g) \to \text{CH}_4(g)$.
Construct it as **(i) + 2 × (ii) − (iii)**:
- $\text{C}(s) + \text{O}_2(g) \to \text{CO}_2(g)$ ($\Delta H = -393.5$)
- $2\text{H}_2(g) + \text{O}_2(g) \to 2\text{H}_2\text{O}(l)$ ($\Delta H = 2 \times (-285.8) = -571.6$)
- $\text{CO}_2(g) + 2\text{H}_2\text{O}(l) \to \text{CH}_4(g) + 2\text{O}_2(g)$ ($\Delta H = +890.3$, reversed!)

Adding gives $\text{C}(s) + 2\text{H}_2(g) \to \text{CH}_4(g)$ with:
$$\Delta_f H^\ominus(\text{CH}_4) = -393.5 - 571.6 + 890.3 = -965.1 + 890.3 = -74.8\text{ kJ mol}^{-1}$$

#### Example 5: Estimating $\Delta_r H^\ominus$ from Bond Enthalpies
Estimate $\Delta_r H^\ominus$ for $\text{C}_2\text{H}_4(g) + \text{H}_2(g) \to \text{C}_2\text{H}_6(g)$ using bond enthalpies ($\text{kJ mol}^{-1}$): $\text{C}=\text{C} = 614$, $\text{C}-\text{C} = 348$, $\text{C}-\text{H} = 413$, $\text{H}-\text{H} = 436$.

**Solution:**
Using **Bonds Broken (Reactants) − Bonds Formed (Products)**:
- **Broken:** $1(\text{C}=\text{C}) + 4(\text{C}-\text{H}) + 1(\text{H}-\text{H}) = 614 + 4(413) + 436 = 614 + 1652 + 436 = 2702\text{ kJ}$.
- **Formed:** $1(\text{C}-\text{C}) + 6(\text{C}-\text{H}) = 348 + 6(413) = 348 + 2478 = 2826\text{ kJ}$.
$$\Delta_r H^\ominus = 2702 - 2826 = -124\text{ kJ mol}^{-1}$$
*(Speed shortcut canceling the 4 unchanged $\text{C}-\text{H}$ bonds: $614 + 436 - 348 - 2(413) = -124\text{ kJ mol}^{-1}$.)*

### "Try These" Practice Questions

1. **[JEE Main 2025]** If:
   $\text{C(diamond)} \longrightarrow \text{C(graphite)} + X\text{ kJ mol}^{-1}$
   $\text{C(diamond)} + \text{O}_2(g) \longrightarrow \text{CO}_2(g) + Y\text{ kJ mol}^{-1}$
   $\text{C(graphite)} + \text{O}_2(g) \longrightarrow \text{CO}_2(g) + Z\text{ kJ mol}^{-1}$
   at constant temperature, then:
a) $X = -Y + Z$
b) $-X = Y + Z$
c) $X = Y + Z$
d) $X = Y - Z$

2. **[JEE Main 2026]** Consider the following data: $\Delta_f H^\ominus(\text{CH}_4, g) = -X\text{ kJ mol}^{-1}$, enthalpy of sublimation of graphite $= Y\text{ kJ mol}^{-1}$, and bond dissociation enthalpy of $\text{H}_2(g) = Z\text{ kJ mol}^{-1}$. The mean bond enthalpy of the $\text{C}-\text{H}$ bond (in $\text{kJ mol}^{-1}$) is given by:
a) $\dfrac{-X + Y + Z}{4}$
b) $\dfrac{X + Y + 4Z}{2}$
c) $\dfrac{X + Y + 2Z}{4}$
d) $X + Y + Z$

3. **[JEE Main 2025]** The hydration energies of $\text{K}^+$ and $\text{Cl}^-$ are $-x$ and $-y\text{ kJ mol}^{-1}$ respectively. If the lattice energy of $\text{KCl}$ is $-z\text{ kJ mol}^{-1}$, then the heat of solution of $\text{KCl}$ is:
a) $+x - y - z$
b) $x + y + z$
c) $z - (x + y)$
d) $-z - (x + y)$

4. **[JEE Main 2025]** Total enthalpy change (in $\text{J}$) for freezing of $1\text{ mol}$ of water at $10^\circ\text{C}$ to ice at $-10^\circ\text{C}$ is (Given: $\Delta_{\text{fus}} H = x\text{ kJ mol}^{-1}$, $C_p[\text{H}_2\text{O}(l)] = y\text{ J mol}^{-1}\text{K}^{-1}$, $C_p[\text{H}_2\text{O}(s)] = z\text{ J mol}^{-1}\text{K}^{-1}$):
a) $-x - 10y - 10z$
b) $-10(100x + y + z)$
c) $10(100x + y + z)$
d) $x - 10y - 10z$

5. **[AMUEEE/JEE Pattern Practice]** In a bomb calorimeter, combustion of $2\text{ g}$ of a compound ($M = 40\text{ g mol}^{-1}$) releases $15\text{ kJ}$ of heat at constant volume. If $\Delta n_g = +1$ at $300\text{ K}$ ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$), then $\Delta H$ per mole is:
a) $-297.5\text{ kJ mol}^{-1}$
b) $-302.5\text{ kJ mol}^{-1}$
c) $-300.0\text{ kJ mol}^{-1}$
d) $-15.0\text{ kJ mol}^{-1}$

6. **[Practice Question]** Which equation correctly represents the standard enthalpy of formation ($\Delta_f H^\ominus$) of $\text{CO}_2(g)$?
a) $\text{CO}(g) + \frac{1}{2}\text{O}_2(g) \longrightarrow \text{CO}_2(g)$
b) $\text{C(diamond)} + \text{O}_2(g) \longrightarrow \text{CO}_2(g)$
c) $\text{C(graphite)} + \text{O}_2(g) \longrightarrow \text{CO}_2(g)$
d) $2\text{C(graphite)} + 2\text{O}_2(g) \longrightarrow 2\text{CO}_2(g)$

7. **[Practice Question]** Calculate $\Delta_r H^\ominus$ for $\text{C}_2\text{H}_4(g) + 3\text{O}_2(g) \to 2\text{CO}_2(g) + 2\text{H}_2\text{O}(l)$, given $\Delta_f H^\ominus$ ($\text{kJ mol}^{-1}$): $\text{C}_2\text{H}_4(g) = +52$, $\text{CO}_2(g) = -393.5$, $\text{H}_2\text{O}(l) = -286$.
a) $-1307\text{ kJ mol}^{-1}$
b) $-1411\text{ kJ mol}^{-1}$
c) $+1411\text{ kJ mol}^{-1}$
d) $-627.5\text{ kJ mol}^{-1}$

8. **[Practice Question]** Given $\Delta_{\text{fus}} H^\ominus = 6.0\text{ kJ mol}^{-1}$ and $\Delta_{\text{vap}} H^\ominus = 40.7\text{ kJ mol}^{-1}$ for water, the approximate enthalpy of sublimation ($\Delta_{\text{sub}} H^\ominus$) of ice is:
a) $34.7\text{ kJ mol}^{-1}$
b) $-46.7\text{ kJ mol}^{-1}$
c) $23.35\text{ kJ mol}^{-1}$
d) $46.7\text{ kJ mol}^{-1}$

9. **[Practice Question]** A bomb calorimeter directly measures:
a) $\Delta U$ at constant volume
b) $\Delta H$ at constant pressure
c) $\Delta G$ at constant temperature
d) $\Delta S$ at constant volume

10. **[Practice Question]** The standard enthalpy of combustion of $\text{CH}_4(g)$ is $-890\text{ kJ mol}^{-1}$. How much heat is released when $4.0\text{ g}$ of $\text{CH}_4$ ($M = 16\text{ g mol}^{-1}$) is completely burned?
a) $445\text{ kJ}$
b) $222.5\text{ kJ}$
c) $890\text{ kJ}$
d) $3560\text{ kJ}$

11. **[Practice Question]** The enthalpy of neutralization of $\text{CH}_3\text{COOH}$ by $\text{NaOH}$ is $-55.4\text{ kJ mol}^{-1}$, whereas for $\text{HCl}$ by $\text{NaOH}$ it is $-57.3\text{ kJ mol}^{-1}$. The enthalpy of ionization of $\text{CH}_3\text{COOH}$ is:
a) $-1.9\text{ kJ mol}^{-1}$
b) $-112.7\text{ kJ mol}^{-1}$
c) $+112.7\text{ kJ mol}^{-1}$
d) $+1.9\text{ kJ mol}^{-1}$

12. **[Practice Question]** Given $A \to B$ ($\Delta H = +40\text{ kJ}$) and $C \to B$ ($\Delta H = -25\text{ kJ}$), what is $\Delta H$ for $A \to C$?
a) $+15\text{ kJ}$
b) $-15\text{ kJ}$
c) $+65\text{ kJ}$
d) $-65\text{ kJ}$

13. **[Practice Question]** Which species has $\Delta_f H^\ominus = 0$ at $298\text{ K}$ and $1\text{ bar}$?
a) $\text{Br}_2(g)$
b) $\text{C(diamond)}$
c) $\text{O}_3(g)$
d) $\text{S(rhombic)}$

14. **[Practice Question]** For $\text{H}_2(g) + \text{Cl}_2(g) \to 2\text{HCl}(g)$, the bond enthalpies ($\text{kJ mol}^{-1}$) are $\text{H}-\text{H} = 436$, $\text{Cl}-\text{Cl} = 242$, and $\text{H}-\text{Cl} = 431$. The standard enthalpy of formation of $\text{HCl}(g)$ is:
a) $-92\text{ kJ mol}^{-1}$
b) $-184\text{ kJ mol}^{-1}$
c) $+92\text{ kJ mol}^{-1}$
d) $+184\text{ kJ mol}^{-1}$

15. **[Practice Question]** By Kirchhoff's law, if $\Delta C_p = +20\text{ J K}^{-1}\text{mol}^{-1}$ is constant and $\Delta_r H = -50.0\text{ kJ mol}^{-1}$ at $300\text{ K}$, then $\Delta_r H$ at $400\text{ K}$ is:
a) $-52.0\text{ kJ mol}^{-1}$
b) $-48.0\text{ kJ mol}^{-1}$
c) $-30.0\text{ kJ mol}^{-1}$
d) $+1950\text{ kJ mol}^{-1}$

#### Answer Key
1. d
2. c
3. c
4. b
5. a
6. c
7. b
8. d
9. a
10. b
11. d
12. c
13. d
14. a
15. b

#### Step-by-Step Solutions
1. **d:** Heat written on the RHS means heat evolved, so $\Delta H_1 = -X$, $\Delta H_2 = -Y$, $\Delta H_3 = -Z$. Subtracting equation (3) from equation (2) yields $\text{C(diamond)} \to \text{C(graphite)}$ with $\Delta H_1 = \Delta H_2 - \Delta H_3$, i.e., $-X = -Y - (-Z) = -Y + Z \implies X = Y - Z$.
2. **c:** For $\text{C(graphite)} + 2\text{H}_2(g) \to \text{CH}_4(g)$, $\Delta_f H^\ominus = (\Delta_{\text{sub}} H + 2\Delta_{\text{diss}} H) - 4B_{\text{C}-\text{H}}$, where $B$ is mean $\text{C}-\text{H}$ bond enthalpy. Thus $-X = Y + 2Z - 4B \implies 4B = X + Y + 2Z \implies B = \dfrac{X + Y + 2Z}{4}$.
3. **c:** Lattice energy of $-z\text{ kJ mol}^{-1}$ refers to crystal formation from gaseous ions, so breaking $\text{KCl}(s) \to \text{K}^+(g) + \text{Cl}^-(g)$ requires $+z\text{ kJ mol}^{-1}$. Adding hydration enthalpies gives $\Delta_{\text{sol}} H = +z + (-x) + (-y) = z - (x + y)$.
4. **b:** Break freezing into three steps (all in Joules): cool water $10^\circ\text{C} \to 0^\circ\text{C}$: $1 \cdot y \cdot (0 - 10) = -10y\text{ J}$; freeze water at $0^\circ\text{C}$: $-x\text{ kJ} = -1000x\text{ J}$; cool ice $0^\circ\text{C} \to -10^\circ\text{C}$: $1 \cdot z \cdot (-10 - 0) = -10z\text{ J}$. Total $\Delta H = -1000x - 10y - 10z = -10(100x + y + z)\text{ J}$.
5. **a:** Moles $= 2/40 = 0.05\text{ mol}$, so $\Delta U = -15/0.05 = -300\text{ kJ mol}^{-1}$. Then $\Delta H = \Delta U + \Delta n_g RT = -300 + \dfrac{(1)(8.314)(300)}{1000} = -300 + 2.494 \approx -297.5\text{ kJ mol}^{-1}$.
6. **c:** Standard enthalpy of formation requires forming **1 mol** of compound from its **elements in their standard states**. Graphite is carbon's standard allotrope (not diamond, and not $\text{CO}$), and option d forms $2\text{ mol}$.
7. **b:** $\Delta_r H^\ominus = \sum \Delta_f H^\ominus(\text{products}) - \sum \Delta_f H^\ominus(\text{reactants}) = [2(-393.5) + 2(-286)] - [52 + 0] = (-787 - 572) - 52 = -1359 - 52 = -1411\text{ kJ mol}^{-1}$.
8. **d:** By Hess's law, solid $\to$ gas equals (solid $\to$ liquid) + (liquid $\to$ gas): $\Delta_{\text{sub}} H^\ominus = 6.0 + 40.7 = 46.7\text{ kJ mol}^{-1}$.
9. **a:** A bomb calorimeter is a rigid sealed container ($\Delta V = 0$), so $w = 0$ and the measured heat equals $q_V = \Delta U$.
10. **b:** Moles of $\text{CH}_4 = 4.0/16 = 0.25\text{ mol}$. Heat released $= 0.25 \times 890 = 222.5\text{ kJ}$.
11. **d:** $\Delta_{\text{neut}} H(\text{CH}_3\text{COOH}) = \Delta_{\text{ion}} H + \Delta_{\text{neut}} H(\text{strong}) \implies -55.4 = \Delta_{\text{ion}} H - 57.3 \implies \Delta_{\text{ion}} H = +1.9\text{ kJ mol}^{-1}$.
12. **c:** Reverse $C \to B$ to get $B \to C$ ($\Delta H = +25\text{ kJ}$). Add to $A \to B$ ($\Delta H = +40\text{ kJ}$): $A \to C$ has $\Delta H = 40 + 25 = +65\text{ kJ}$.
13. **d:** At $298\text{ K}$ and $1\text{ bar}$, standard states are $\text{Br}_2(l)$ (not gas), $\text{C(graphite)}$ (not diamond), $\text{O}_2(g)$ (not $\text{O}_3$), and $\text{S(rhombic)}$ (most stable allotrope of sulfur, so $\Delta_f H^\ominus = 0$).
14. **a:** For $2\text{ mol HCl}$, $\Delta_r H^\ominus = (436 + 242) - 2(431) = 678 - 862 = -184\text{ kJ}$. Per **1 mol** $\text{HCl}$, $\Delta_f H^\ominus(\text{HCl}) = -184/2 = -92\text{ kJ mol}^{-1}$.
15. **b:** $\Delta_r H(400) = \Delta_r H(300) + \Delta C_p(400 - 300) = -50.0 + \dfrac{20 \times 100}{1000} = -50.0 + 2.0 = -48.0\text{ kJ mol}^{-1}$.

---

## Topic 6.3: Entropy, Second Law and Gibbs Free Energy

#### 1. Ground-Zero Foundation

In Topic 6.2 we learned how to calculate $\Delta H$. You might guess that *every* spontaneous process (one that happens on its own without continuous outside push) must be **exothermic** ($\Delta H < 0$) — like a ball rolling downhill to lower energy.

**Wait — surprise!** An ice cube melts *on its own* in a warm room ($\Delta_{\text{fus}} H = +6.0\text{ kJ mol}^{-1}$, **endothermic!**). Ammonium nitrate ($\text{NH}_4\text{NO}_3$) dissolves *on its own* inside an instant cold pack (the bag turns icy cold, **endothermic!**). Perfume sprayed in one corner spreads across the entire room with $\Delta H \approx 0$!

So **lowering energy ($\Delta H < 0$) is NOT the whole story!** Nature has a *second* powerful driving force: **spreading out of matter and energy**, measured by **Entropy ($S$)**.

- **What is Entropy ($S$)?** Entropy is a measure of the **randomness, disorder, or number of ways particles and energy can be arranged** (microstates). More freedom to move and scatter = higher entropy!
  - Solid (rigidly locked in a lattice): **lowest $S$**.
  - Liquid (particles slide past each other): **medium $S$**.
  - Gas (particles fly freely everywhere): **highest $S$** ($S_{\text{solid}} < S_{\text{liquid}} \ll S_{\text{gas}}$).
- **Entropy is an Extensive State Function:** Doubling the sample doubles $S$, and $\Delta S = S_{\text{final}} - S_{\text{initial}}$ depends *only* on initial and final states. SI unit: **$\text{J K}^{-1}$** (molar entropy $S_m$: **$\text{J K}^{-1}\text{mol}^{-1}$** — notice **Joules**, NOT kilojoules!).
- **Thermodynamic Definition:**
  $$\Delta S = \frac{q_{\text{rev}}}{T}$$
  *(Think of a library vs a playground: whispering the same tiny energy $q$ at a very low temperature $T$ causes a huge relative disruption — big $\Delta S$! Adding that same $q$ at a very high $T$ barely changes the chaos — smaller $\Delta S$!)*
- **Third Law of Thermodynamics (Bonus Foundation):** The entropy of a **perfectly crystalline substance at absolute zero ($0\text{ K}$)** is taken as **zero** ($S = 0$ at $T = 0\text{ K}$). Unlike $U$ and $H$, this gives chemists *absolute* values of standard molar entropy $S^\ominus$!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 355" width="820" height="355" role="img" aria-label="Four-quadrant spontaneity map for Gibbs free energy delta G equals delta H minus T delta S">
  <defs>
    <marker id="u06t3-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0f172a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="820" height="355" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">4-Quadrant Spontaneity Map:  ΔG = ΔH − TΔS   (constant T, P)</text>
  <text x="410" y="47" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" fill="#475569">Spontaneous when ΔG &lt; 0   |   Equilibrium when ΔG = 0 (at T = ΔH / ΔS)   |   Non-spontaneous when ΔG &gt; 0</text>

  <!-- Quadrant Grid Box -->
  <!-- Top-Left: ΔH < 0, ΔS > 0 -->
  <rect x="92" y="76" width="320" height="122" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="252" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#14532d">ALWAYS SPONTANEOUS</text>
  <text x="252" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#166534">ΔH &lt; 0 (−)  and  ΔS &gt; 0 (+)</text>
  <text x="252" y="143" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#15803d">ΔG = (−) − (+) = ALWAYS (−)</text>
  <text x="252" y="164" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">Both driving forces agree!</text>
  <text x="252" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Ex: 2H₂O₂(l) → 2H₂O(l) + O₂(g)</text>

  <!-- Top-Right: ΔH > 0, ΔS > 0 -->
  <rect x="430" y="76" width="320" height="122" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="590" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#78350f">SPONTANEOUS AT HIGH T</text>
  <text x="590" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#92400e">ΔH &gt; 0 (+)  and  ΔS &gt; 0 (+)</text>
  <text x="590" y="143" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#b45309">ΔG &lt; 0 when T &gt; ΔH / ΔS</text>
  <text x="590" y="164" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">Entropy term (−TΔS) wins at high T</text>
  <text x="590" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Ex: Ice melting; CaCO₃(s) → CaO(s) + CO₂(g)</text>

  <!-- Bottom-Left: ΔH < 0, ΔS < 0 -->
  <rect x="92" y="214" width="320" height="122" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="252" y="240" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#1e3a8a">SPONTANEOUS AT LOW T</text>
  <text x="252" y="260" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#1d4ed8">ΔH &lt; 0 (−)  and  ΔS &lt; 0 (−)</text>
  <text x="252" y="281" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1e40af">ΔG &lt; 0 when T &lt; ΔH / ΔS</text>
  <text x="252" y="302" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">Enthalpy term (ΔH) wins at low T</text>
  <text x="252" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Ex: Water freezing; N₂ + 3H₂ → 2NH₃</text>

  <!-- Bottom-Right: ΔH > 0, ΔS < 0 -->
  <rect x="430" y="214" width="320" height="122" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="590" y="240" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#7f1d1d">NEVER SPONTANEOUS</text>
  <text x="590" y="260" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#b91c1c">ΔH &gt; 0 (+)  and  ΔS &lt; 0 (−)</text>
  <text x="590" y="281" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#dc2626">ΔG = (+) + (+) = ALWAYS (+)</text>
  <text x="590" y="302" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">Reverse reaction is always spontaneous!</text>
  <text x="590" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Ex: 3O₂(g) → 2O₃(g) (forward at any T)</text>

  <!-- Axes Labels -->
  <text x="252" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">← Exothermic (ΔH &lt; 0)</text>
  <text x="590" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">Endothermic (ΔH &gt; 0) →</text>

  <text x="48" y="137" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a" transform="rotate(-90 48 137)">ΔS &gt; 0 (More disorder)</text>
  <text x="48" y="275" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a" transform="rotate(-90 48 275)">ΔS &lt; 0 (Less disorder)</text>

  <!-- Center Badge -->
  <rect x="357" y="189" width="128" height="34" rx="17" fill="#0f172a"/>
  <text x="421" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#f8fafc">T_eq = ΔH / ΔS</text>

  <!-- Vertical & Horizontal axis divider lines -->
  <line x1="421" y1="68" x2="421" y2="188" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="421" y1="224" x2="421" y2="344" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="80" y1="206" x2="356" y2="206" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="486" y1="206" x2="764" y2="206" stroke="#0f172a" stroke-width="1.6" marker-end="url(#u06t3-arr)"/>
</svg>

#### 2. Everyday Intuition

- **Entropy = Messiness of a Bedroom:** Left alone, your tidy room naturally gets messy (entropy increases, $\Delta S > 0$). It *never* cleans itself! Tidying it back up requires spending energy (your effort lowers the room's entropy while releasing heat to the air, so the **universe's** total entropy still goes up!).
- **Why Ice Melts at $25^\circ\text{C}$:** Melting absorbs heat ($\Delta H > 0$, unfavorable), *but* frees water molecules from a rigid crystal into a sloshing liquid ($\Delta S > 0$, favorable!). At $25^\circ\text{C}$ ($298\text{ K}$), the entropy prize ($T\Delta S$) beats the heat penalty ($\Delta H$), so $\Delta G < 0$ and ice melts spontaneously. Below $0^\circ\text{C}$ ($273\text{ K}$), $\Delta H$ wins, so freezing happens spontaneously!
- **Why Gibbs Free Energy ($G$) is a Lifesaver:** The Second Law demands we check $\Delta S_{\text{total}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}}$ every time — annoying! Josiah Willard Gibbs combined both into one single **system-only** property: $\Delta G = \Delta H - T\Delta S$. Just think of $G$ as **"usable chemical potential energy"**: reactions roll downhill toward *lower* $G$ ($\Delta G < 0$) until they hit the bottom of the valley (equilibrium, $\Delta G = 0$).

#### 3. Step-by-Step Concept Mechanism

1. **Predicting the Sign of $\Delta S$ Quickly:**
   - **$\Delta S > 0$ (increase in disorder):** melting ($s \to l$), boiling ($l \to g$), sublimation ($s \to g$), heating a substance ($\Delta T > 0$), expanding a gas ($\Delta V > 0$), dissolving most ionic solids in water ($\text{NaCl}(s) \to \text{Na}^+(aq) + \text{Cl}^-(aq)$), or any reaction where **gas moles increase** ($\Delta n_g > 0$).
   - **$\Delta S < 0$ (decrease in disorder):** freezing ($l \to s$), condensation ($g \to l$), adsorption of a gas on a solid surface (loses translational motion!), cooling, compressing a gas, or any reaction where **gas moles decrease** ($\Delta n_g < 0$, e.g., $\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$).

2. **Key Entropy Formulas:**
   - **Phase transition at constant $T$ and $P$:**
     $$\Delta S_{\text{fus}} = \frac{\Delta_{\text{fus}} H}{T_m}, \qquad \Delta S_{\text{vap}} = \frac{\Delta_{\text{vap}} H}{T_b}$$
     (For freezing/condensation, simply reverse the sign: $\Delta S_{\text{freeze}} = -\Delta_{\text{fus}} H / T_m$!)
   - **Ideal gas undergoing $(T_1, V_1) \to (T_2, V_2)$ or $(T_1, P_1) \to (T_2, P_2)$:**
     $$\Delta S = n C_v \ln\left(\frac{T_2}{T_1}\right) + n R \ln\left(\frac{V_2}{V_1}\right) = n C_p \ln\left(\frac{T_2}{T_1}\right) + n R \ln\left(\frac{P_1}{P_2}\right)$$
     At **constant $T$** (isothermal): $\Delta S = 2.303\,nR\log_{10}\!\left(\dfrac{V_2}{V_1}\right) = 2.303\,nR\log_{10}\!\left(\dfrac{P_1}{P_2}\right)$.
   - **Reaction entropy from standard molar entropies:**
     $$\Delta_r S^\ominus = \sum \nu_p S_m^\ominus(\text{products}) - \sum \nu_r S_m^\ominus(\text{reactants})$$

3. **Second Law of Thermodynamics:**
   $$\Delta S_{\text{total}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}}$$
   - $\Delta S_{\text{total}} > 0 \implies$ **Spontaneous (irreversible)** process.
   - $\Delta S_{\text{total}} = 0 \implies$ **Reversible process / Equilibrium**.
   - $\Delta S_{\text{total}} < 0 \implies$ **Non-spontaneous** (reverse process is spontaneous!).
   *(For an isolated system, $\Delta S_{\text{surr}} = 0$, so simply $\Delta S_{\text{sys}} > 0$ for spontaneity.)*

4. **Deriving Gibbs Free Energy ($G = H - TS$):**
   At constant $T$ and $P$, the surroundings exchange heat $q_{\text{surr}} = -q_{\text{sys}} = -\Delta H_{\text{sys}}$ reversibly, so $\Delta S_{\text{surr}} = -\dfrac{\Delta H_{\text{sys}}}{T}$.
   Plug into $\Delta S_{\text{total}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}}$ and multiply by $-T$:
   $$-T\Delta S_{\text{total}} = \Delta H_{\text{sys}} - T\Delta S_{\text{sys}} = \Delta G_{\text{sys}}$$
   Therefore, **at constant $T$ and $P$**:
   - **$\Delta G < 0$:** Spontaneous (forward direction).
   - **$\Delta G = 0$:** Reversible / Dynamic equilibrium.
   - **$\Delta G > 0$:** Non-spontaneous (forward direction; reverse is spontaneous!).
   - Physical meaning: $-\Delta G$ equals the **maximum useful (non-$P$–$V$) work** extractable (e.g., electrical work in a battery: $\Delta G^\circ = -nFE^\circ_{\text{cell}}$).

5. **Crossover (Equilibrium) Temperature ($T_{\text{eq}}$):**
   When $\Delta H$ and $\Delta S$ have the *same sign* (both $+$ or both $-$), set $\Delta G = 0$:
   $$T_{\text{eq}} = \frac{\Delta H}{\Delta S}$$
   *(Assuming $\Delta H$ and $\Delta S$ stay nearly constant with $T$; always match J with J or kJ with kJ!)*

6. **Standard Gibbs Energy, Equilibrium Constant ($K$), and van't Hoff Plot:**
   For any non-equilibrium composition with reaction quotient $Q$:
   $$\Delta G = \Delta G^\circ + RT\ln Q$$
   At equilibrium, $\Delta G = 0$ and $Q = K$, so:
   $$\Delta G^\circ = -RT\ln K = -2.303\,RT\log_{10} K \qquad \Longleftrightarrow \qquad K = e^{-\Delta G^\circ / RT}$$
   - If $\Delta G^\circ < 0 \implies K > 1$ (products favored at equilibrium).
   - If $\Delta G^\circ = 0 \implies K = 1$.
   - If $\Delta G^\circ > 0 \implies K < 1$ (reactants favored at equilibrium).
   Equating $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ = -RT\ln K$:
   $$\ln K = -\frac{\Delta H^\circ}{RT} + \frac{\Delta S^\circ}{R}$$
   Converting to base-10 logarithm ($\ln K = 2.303\log_{10} K$):
   $$\log_{10} K = \left(-\frac{\Delta H^\circ}{2.303 R}\right)\frac{1}{T} + \frac{\Delta S^\circ}{2.303 R}$$
   Compare with straight line $y = mx + c$ (plotting $\log_{10} K$ on $y$-axis vs $1/T$ on $x$-axis):
   - **Slope ($m$):** $-\dfrac{\Delta H^\circ}{2.303 R}$ (negative slope for endothermic $\Delta H^\circ > 0$; positive slope for exothermic $\Delta H^\circ < 0$).
   - **Intercept ($c$):** $+\dfrac{\Delta S^\circ}{2.303 R}$.
   For two temperatures $T_1$ and $T_2$ (**van't Hoff equation**):
   $$\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta H^\circ}{2.303 R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$

7. **Pressure Effect on Phase Equilibrium (Ice–Water System):**
   For $\text{H}_2\text{O}(s) \rightleftharpoons \text{H}_2\text{O}(l)$, **ice is less dense than liquid water** ($V_{m,\text{ice}} > V_{m,\text{water}}$). Increasing pressure at constant $T = 273.15\text{ K}$ lowers the melting point of ice slightly below $273.15\text{ K}$, making $\mu_{\text{liquid}} < \mu_{\text{ice}}$ ($\Delta G_{\text{fus}} < 0$), so **the solid phase (ice) melts completely into liquid water**.

#### 4. Symbols & Conditions

- $S$, $\Delta S$ — Entropy / change (extensive state function; SI units: $\text{J K}^{-1}$ or $\text{J K}^{-1}\text{mol}^{-1}$).
- $\Delta S_{\text{total}}$ — $\Delta S_{\text{sys}} + \Delta S_{\text{surr}}$; must be $> 0$ for any spontaneous process (Second Law).
- $G$, $\Delta G$ — Gibbs free energy / change, $G = H - TS$; spontaneity criterion ($\Delta G < 0$) holds specifically at **constant $T$ and $P$**.
- $\Delta G^\circ$ — Standard Gibbs energy change (at $1\text{ bar}$, usually $298\text{ K}$); $\Delta G^\circ = \sum \nu_p \Delta_f G^\circ(\text{products}) - \sum \nu_r \Delta_f G^\circ(\text{reactants})$.
- $K$ — Thermodynamic equilibrium constant (dimensionless); $Q$ — reaction quotient.
- $2.303 RT$ — Equals $5.706\text{ kJ mol}^{-1}$ at $298\text{ K}$ ($5.744\text{ kJ mol}^{-1}$ at $300\text{ K}$).

#### 5. Common Mistakes & Traps

- **The #1 Unit Trap (kJ vs J in $\Delta G = \Delta H - T\Delta S$):** $\Delta H$ is given in **kJ**, while $\Delta S$ is given in **J K$^{-1}$**! Always divide $\Delta S$ by $1000$ (or multiply $\Delta H$ by $1000$) before combining or dividing for $T_{\text{eq}} = \Delta H / \Delta S$.
- **Missing the minus sign in $\ln K = -\dfrac{\Delta G^\circ}{RT}$:** A very popular exam distractor writes $\ln K = \dfrac{\Delta H^\circ - T\Delta S^\circ}{RT}$ without the minus sign — FALSE! Correct is $\ln K = -\dfrac{\Delta H^\circ - T\Delta S^\circ}{RT} = -\dfrac{\Delta H^\circ}{RT} + \dfrac{\Delta S^\circ}{R}$.
- **Confusing $\Delta G$ with $\Delta G^\circ$:** Equilibrium means **$\Delta G = 0$**, NOT $\Delta G^\circ = 0$! ($\Delta G^\circ = 0$ only in the rare case $K = 1$.)
- **Thinking "endothermic = non-spontaneous":** False! Endothermic reactions with $\Delta S > 0$ are spontaneous whenever $T > \Delta H/\Delta S$ (e.g., ice melting at $25^\circ\text{C}$).
- **Forgetting $\Delta S_{\text{sys}} < 0$ can still be spontaneous:** Water freezes spontaneously at $-10^\circ\text{C}$ even though $\Delta S_{\text{sys}} < 0$, because heat dumped into the cold surroundings makes $\Delta S_{\text{surr}}$ even *more* positive, so $\Delta S_{\text{total}} > 0$!
- **Swapping slope and intercept on the $\log_{10} K$ vs $1/T$ plot:** Read the question carefully! Often exams ask "intercept and slope **respectively**" — intercept is $\dfrac{\Delta S^\circ}{2.303 R}$, slope is $-\dfrac{\Delta H^\circ}{2.303 R}$.

#### 6. Speed Shortcuts

- **Quick $K$ estimator at $298\text{ K}$:** Since $2.303 RT \approx 5.71\text{ kJ mol}^{-1}$ at $298\text{ K}$, every **$-5.71\text{ kJ mol}^{-1}$** change in $\Delta G^\circ$ multiplies $K$ by **$10$**! (e.g., $\Delta G^\circ = -11.4\text{ kJ mol}^{-1} \implies K \approx 10^2$; $\Delta G^\circ = +17.1\text{ kJ mol}^{-1} \implies K \approx 10^{-3}$.)
- **Fast $\Delta S$ sign check:** Count gaseous moles! If $\Delta n_g > 0$, $\Delta S$ is almost certainly **positive**; if $\Delta n_g < 0$, $\Delta S$ is **negative**.
- **Spontaneity memory:** "**G**ibbs **G**oes **N**egative" ($\Delta G < 0$ = Go!). And "**H**appy **H**igh, **L**ow **L**ove": both $(+, +)$ works at **H**igh $T$; both $(-, -)$ works at **L**ow $T$!
- **Thermodynamic reversibility link:** Whenever you see "$\Delta S_{\text{total}} = 0$" or "at constant $T, P$, $\Delta G = 0$" → system is in equilibrium / reversible.

### Solved Examples

#### Example 1: Entropy Change of Melting and Boiling Water
Given $\Delta_{\text{fus}} H = 6.01\text{ kJ mol}^{-1}$ at $273\text{ K}$ and $\Delta_{\text{vap}} H = 40.7\text{ kJ mol}^{-1}$ at $373\text{ K}$, calculate $\Delta S_{\text{fus}}$ and $\Delta S_{\text{vap}}$ for $1\text{ mol}$ of water.

**Solution:**
Convert $\Delta H$ from kJ to J first!
1. Fusion (melting at $273\text{ K}$):
   $$\Delta S_{\text{fus}} = \frac{\Delta_{\text{fus}} H}{T_m} = \frac{6010\text{ J mol}^{-1}}{273\text{ K}} = +22.01\text{ J K}^{-1}\text{mol}^{-1}$$
2. Vaporization (boiling at $373\text{ K}$):
   $$\Delta S_{\text{vap}} = \frac{\Delta_{\text{vap}} H}{T_b} = \frac{40700\text{ J mol}^{-1}}{373\text{ K}} = +109.12\text{ J K}^{-1}\text{mol}^{-1}$$
Boiling produces roughly **5 times** more entropy than melting because gaseous molecules spread vastly farther apart than liquid molecules.

#### Example 2: Connecting $\Delta S_{\text{total}}$ and $\Delta G_{\text{sys}}$
A reaction at $300\text{ K}$ and constant pressure has $\Delta H_{\text{sys}} = -40.0\text{ kJ mol}^{-1}$ and $\Delta S_{\text{sys}} = -100\text{ J K}^{-1}\text{mol}^{-1}$. Find $\Delta S_{\text{surr}}$, $\Delta S_{\text{total}}$, and $\Delta G_{\text{sys}}$, and predict spontaneity.

**Solution:**
1. Surroundings absorb the heat released by the system ($q_{\text{surr}} = -\Delta H_{\text{sys}} = +40000\text{ J mol}^{-1}$):
   $$\Delta S_{\text{surr}} = \frac{+40000}{300} = +133.33\text{ J K}^{-1}\text{mol}^{-1}$$
2. Total entropy change:
   $$\Delta S_{\text{total}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} = -100 + 133.33 = +33.33\text{ J K}^{-1}\text{mol}^{-1} > 0$$
3. Gibbs free energy change (converting $\Delta S_{\text{sys}}$ to $-0.100\text{ kJ K}^{-1}\text{mol}^{-1}$):
   $$\Delta G_{\text{sys}} = \Delta H_{\text{sys}} - T\Delta S_{\text{sys}} = -40.0 - 300(-0.100) = -40.0 + 30.0 = -10.0\text{ kJ mol}^{-1} < 0$$
*Cross-check:* $-T\Delta S_{\text{total}} = -300 \times 33.333\text{ J} = -10000\text{ J} = -10.0\text{ kJ mol}^{-1}$! Both criteria confirm the reaction is **spontaneous** at $300\text{ K}$.

#### Example 3: Crossover Temperature for $\text{CaCO}_3$ Decomposition
For $\text{CaCO}_3(s) \to \text{CaO}(s) + \text{CO}_2(g)$, $\Delta H^\circ = +178.3\text{ kJ mol}^{-1}$ and $\Delta S^\circ = +160.5\text{ J K}^{-1}\text{mol}^{-1}$. Assuming both remain constant, above what temperature does decomposition become spontaneous?

**Solution:**
Convert $\Delta H^\circ$ to Joules ($178300\text{ J mol}^{-1}$) and set $\Delta G^\circ = 0$:
$$T_{\text{eq}} = \frac{\Delta H^\circ}{\Delta S^\circ} = \frac{178300}{160.5} = 1110.9\text{ K} \approx 1111\text{ K}\; (838^\circ\text{C})$$
Because both $\Delta H^\circ > 0$ and $\Delta S^\circ > 0$, the reaction is **spontaneous above $1111\text{ K}$**.

#### Example 4: Equilibrium Constant $K$ from $\Delta G^\circ$
At $298\text{ K}$, a chemical equilibrium has $\Delta G^\circ = -11.41\text{ kJ mol}^{-1}$. Calculate $K$ ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$).

**Solution:**
Using $\Delta G^\circ = -2.303\,RT\log_{10} K$:
$$\log_{10} K = \frac{-\Delta G^\circ}{2.303\,RT} = \frac{-(-11412\text{ J mol}^{-1})}{2.303 \times 8.314 \times 298} = \frac{11412}{5705.9} \approx 2.00$$
Therefore $K = 10^{2} = 100$. (Because $\Delta G^\circ < 0$, products strongly dominate at equilibrium!)

#### Example 5: Entropy Change in Reversible vs Free Isothermal Expansion
$2\text{ mol}$ of an ideal gas expands isothermally at $300\text{ K}$ from $2\text{ L}$ to $20\text{ L}$. Find $\Delta S_{\text{sys}}$ and $\Delta S_{\text{total}}$ for: (a) reversible expansion, and (b) free expansion into vacuum.

**Solution:**
Because $S$ is a **state function**, $\Delta S_{\text{sys}}$ is identical for *both* paths:
$$\Delta S_{\text{sys}} = 2.303\,nR\log_{10}\!\left(\frac{V_f}{V_i}\right) = 2.303 \times 2 \times 8.314 \times \log_{10}\!\left(\frac{20}{2}\right) = +38.29\text{ J K}^{-1}$$
- **(a) Reversible expansion:** $q_{\text{surr}} = -q_{\text{rev}} = -T\Delta S_{\text{sys}}$, so $\Delta S_{\text{surr}} = -38.29\text{ J K}^{-1}$ and $\Delta S_{\text{total}} = 0$.
- **(b) Free expansion into vacuum:** $w = 0, \Delta U = 0 \implies q = 0$, so $\Delta S_{\text{surr}} = 0$ and $\Delta S_{\text{total}} = +38.29\text{ J K}^{-1} > 0$ (irreversible and spontaneous!).

### "Try These" Practice Questions

1. **[JEE Main 2024]** Which of the following statements is **not** correct (at constant $T$ and $P$)?
a) $\Delta G$ is negative for a spontaneous reaction
b) $\Delta G$ is positive for a spontaneous reaction
c) $\Delta G$ is zero for a reversible reaction
d) $\Delta G$ is positive for a non-spontaneous reaction

2. **[JEE Main 2021]** During which of the following processes does entropy decrease?
   (A) Freezing of water to ice at $0^\circ\text{C}$
   (B) Freezing of water to ice at $-10^\circ\text{C}$
   (C) $\text{N}_2(g) + 3\text{H}_2(g) \longrightarrow 2\text{NH}_3(g)$
   (D) Adsorption of $\text{CO}(g)$ on a lead surface
   (E) Dissolution of $\text{NaCl}$ in water
a) (A), (B), (C) and (D) only
b) (B) and (C) only
c) (A) and (E) only
d) (A), (C) and (E) only

3. **[JEE Main 2026]** The plot of $\log_{10} K$ vs $\dfrac{1}{T}$ gives a straight line. The intercept and slope respectively are (where $K$ is the equilibrium constant):
a) $\dfrac{\Delta S^\circ}{2.303 R},\; -\dfrac{\Delta H^\circ}{2.303 R}$
b) $-\dfrac{\Delta S^\circ}{2.303 R},\; \dfrac{\Delta H^\circ}{2.303 R}$
c) $\dfrac{\Delta H^\circ}{2.303 R},\; \dfrac{\Delta S^\circ}{2.303 R}$
d) $-\dfrac{\Delta H^\circ}{2.303 R},\; \dfrac{\Delta S^\circ}{2.303 R}$

4. **[JEE Main 2021]** The **incorrect** expression among the following is:
a) $\Delta G_{\text{system}} = -T\Delta S_{\text{total}}$ (at constant $T$ and $P$)
b) $\ln K = \dfrac{\Delta H^\circ - T\Delta S^\circ}{RT}$
c) $K = e^{-\Delta G^\circ / RT}$
d) For an isothermal reversible process, $w_{\text{rev}} = -nRT\ln\dfrac{V_f}{V_i}$

5. **[AMUEEE/JEE Pattern Practice]** For a reaction with $\Delta H = +30.0\text{ kJ mol}^{-1}$ and $\Delta S = +100\text{ J K}^{-1}\text{mol}^{-1}$, the reaction becomes spontaneous when:
a) $T < 300\text{ K}$
b) $T = 300\text{ K}$
c) $T > 300\text{ K}$
d) At all temperatures

6. **[Practice Question]** A chemical reaction with $\Delta H < 0$ and $\Delta S > 0$ is spontaneous:
a) Only at high temperature
b) Only at low temperature
c) Never at any temperature
d) At all temperatures

7. **[Practice Question]** If a reaction has $\Delta H > 0$ and $\Delta S < 0$ at all temperatures, then:
a) $\Delta G < 0$ at all $T$
b) $\Delta G > 0$ at all $T$ (non-spontaneous)
c) Spontaneous at high $T$
d) Spontaneous at low $T$

8. **[Practice Question]** What is the entropy change when $1\text{ mol}$ of liquid water freezes to ice at $0^\circ\text{C}$ ($273\text{ K}$), given $\Delta_{\text{fus}} H = 6.0\text{ kJ mol}^{-1}$?
a) $+21.98\text{ J K}^{-1}\text{mol}^{-1}$
b) $-6.0\text{ J K}^{-1}\text{mol}^{-1}$
c) $+6.0\text{ J K}^{-1}\text{mol}^{-1}$
d) $-21.98\text{ J K}^{-1}\text{mol}^{-1}$

9. **[Practice Question]** For a reversible reaction at equilibrium with $K = 1$, what is the value of $\Delta G^\circ$?
a) $+RT$
b) $-RT$
c) $0$
d) $1$

10. **[Practice Question]** Which statement expresses the **Third Law of Thermodynamics**?
a) Total energy of the universe is constant
b) Total entropy of the universe increases in every spontaneous process
c) Entropy of a perfectly crystalline solid is zero at $0\text{ K}$
d) $\Delta G = 0$ at chemical equilibrium

11. **[Practice Question]** $1\text{ mol}$ of an ideal gas expands isothermally from $1\text{ L}$ to $10\text{ L}$. What is $\Delta S_{\text{sys}}$ ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$)?
a) $+19.15\text{ J K}^{-1}$
b) $-19.15\text{ J K}^{-1}$
c) $+8.31\text{ J K}^{-1}$
d) $0$

12. **[Practice Question]** At constant $T = 300\text{ K}$ and constant $P$, a process has $\Delta S_{\text{total}} = +20\text{ J K}^{-1}$. What is $\Delta G_{\text{sys}}$?
a) $+6.0\text{ kJ}$
b) $-60.0\text{ kJ}$
c) $+0.06\text{ kJ}$
d) $-6.0\text{ kJ}$

13. **[Practice Question]** In which of the following reactions is $\Delta S > 0$?
a) $2\text{SO}_2(g) + \text{O}_2(g) \longrightarrow 2\text{SO}_3(g)$
b) $\text{H}_2\text{O}(g) \longrightarrow \text{H}_2\text{O}(l)$
c) $2\text{KClO}_3(s) \longrightarrow 2\text{KCl}(s) + 3\text{O}_2(g)$
d) $\text{NH}_3(g) + \text{HCl}(g) \longrightarrow \text{NH}_4\text{Cl}(s)$

14. **[Practice Question]** At $298\text{ K}$ ($2.303 RT \approx 5.7\text{ kJ mol}^{-1}$), if $\Delta G^\circ = +17.1\text{ kJ mol}^{-1}$, the equilibrium constant $K$ is closest to:
a) $10^{-3}$
b) $10^{3}$
c) $3$
d) $10^{-1}$

15. **[Practice Question]** The SI unit of **molar entropy** ($S_m$) is:
a) $\text{kJ mol}^{-1}$
b) $\text{J mol}^{-1}$
c) $\text{J K mol}^{-1}$
d) $\text{J K}^{-1}\text{mol}^{-1}$

#### Answer Key
1. b
2. a
3. a
4. b
5. c
6. d
7. b
8. d
9. c
10. c
11. a
12. d
13. c
14. a
15. d

#### Step-by-Step Solutions
1. **b:** At constant $T$ and $P$, a spontaneous process always has **$\Delta G < 0$** (negative), not positive. Options a, c, and d are all correct.
2. **a:** Freezing liquid to ice at $0^\circ\text{C}$ (A) or $-10^\circ\text{C}$ (B) increases order ($\Delta S < 0$). Reaction (C) drops gas moles from $4$ to $2$ ($\Delta S < 0$). Adsorption (D) traps free gas molecules onto a solid surface ($\Delta S < 0$). Dissolution of $\text{NaCl}$ (E) splits the crystal into freely moving ions ($\Delta S > 0$). Thus (A), (B), (C), and (D) only.
3. **a:** From $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ = -RT\ln K$, dividing by $-RT$ gives $\ln K = -\dfrac{\Delta H^\circ}{RT} + \dfrac{\Delta S^\circ}{R}$. Since $\ln K = 2.303\log_{10} K$, we obtain $\log_{10} K = \dfrac{\Delta S^\circ}{2.303 R} - \dfrac{\Delta H^\circ}{2.303 R}\left(\dfrac{1}{T}\right)$. Hence intercept $= \dfrac{\Delta S^\circ}{2.303 R}$ and slope $= -\dfrac{\Delta H^\circ}{2.303 R}$.
4. **b:** Because $\Delta G^\circ = -RT\ln K = \Delta H^\circ - T\Delta S^\circ$, solving for $\ln K$ requires a **minus sign**: $\ln K = -\dfrac{\Delta H^\circ - T\Delta S^\circ}{RT}$. Option b omits the minus sign and is therefore incorrect.
5. **c:** $T_{\text{eq}} = \dfrac{\Delta H}{\Delta S} = \dfrac{30000\text{ J mol}^{-1}}{100\text{ J K}^{-1}\text{mol}^{-1}} = 300\text{ K}$. Since $\Delta H > 0$ and $\Delta S > 0$, $\Delta G = \Delta H - T\Delta S < 0$ when $T > 300\text{ K}$.
6. **d:** With $\Delta H < 0$ and $\Delta S > 0$, $\Delta G = (-ve) - T(+ve)$ is negative at every temperature $T > 0\text{ K}$, so it is spontaneous at all temperatures.
7. **b:** With $\Delta H > 0$ and $\Delta S < 0$, $\Delta G = (+ve) - T(-ve) = (+ve) + (+ve) > 0$ at every temperature, so the forward reaction is never spontaneous.
8. **d:** Freezing is the reverse of fusion, so $\Delta_{\text{freeze}} H = -6000\text{ J mol}^{-1}$. Therefore $\Delta S = \dfrac{-6000}{273} \approx -21.98\text{ J K}^{-1}\text{mol}^{-1}$.
9. **c:** $\Delta G^\circ = -RT\ln K = -RT\ln(1) = 0$.
10. **c:** The Third Law states that a perfectly crystalline substance has zero entropy at $0\text{ K}$. (Option a is First Law; option b is Second Law.)
11. **a:** $\Delta S_{\text{sys}} = 2.303\,nR\log_{10}(V_f/V_i) = 2.303(1)(8.314)\log_{10}(10/1) = +19.15\text{ J K}^{-1}$.
12. **d:** $\Delta G_{\text{sys}} = -T\Delta S_{\text{total}} = -300 \times 20 = -6000\text{ J} = -6.0\text{ kJ}$.
13. **c:** Only $2\text{KClO}_3(s) \to 2\text{KCl}(s) + 3\text{O}_2(g)$ increases the number of gaseous moles ($\Delta n_g = +3 > 0$), giving $\Delta S > 0$. Options a, b, and d all have $\Delta n_g < 0$.
14. **a:** $\log_{10} K = \dfrac{-\Delta G^\circ}{2.303 RT} = \dfrac{-17.1}{5.7} = -3 \implies K = 10^{-3}$.
15. **d:** Since $\Delta S = q_{\text{rev}}/T$, entropy has units $\text{J K}^{-1}$; per mole gives $\text{J K}^{-1}\text{mol}^{-1}$.

---

## Unit-End Practice Set (40 Questions)

1. **[JEE Main 2026]** The heats of atomisation of methane and ethane are $x\text{ kJ mol}^{-1}$ and $y\text{ kJ mol}^{-1}$ respectively. The longest wavelength ($\lambda$) of light capable of breaking the $\text{C}-\text{C}$ bond can be expressed in SI units as:
a) $\dfrac{N_A hc}{250(4y - 6x)}$
b) $\dfrac{hc}{1000\left(y - \frac{6x}{4}\right)}$
c) $\dfrac{N_A hc}{250(y - 6x)}$
d) $N_A hc\left(y - \frac{6x}{4}\right)^{-1}$

2. **[JEE Main 2025]** Consider the given data:
   (i) $\text{HCl}(g) + 10\text{H}_2\text{O}(l) \longrightarrow \text{HCl}\cdot 10\text{H}_2\text{O}$, $\quad \Delta H = -69.01\text{ kJ mol}^{-1}$
   (ii) $\text{HCl}(g) + 40\text{H}_2\text{O}(l) \longrightarrow \text{HCl}\cdot 40\text{H}_2\text{O}$, $\quad \Delta H = -72.79\text{ kJ mol}^{-1}$
   Choose the **correct** statement:
a) Dissolution of $\text{HCl}(g)$ in water is an endothermic process.
b) The heat of solution depends on the amount of solvent.
c) The heat of dilution from $\text{HCl}\cdot 10\text{H}_2\text{O}$ to $\text{HCl}\cdot 40\text{H}_2\text{O}$ is $+3.78\text{ kJ mol}^{-1}$.
d) The heat of formation of $\text{HCl}$ solution is represented by both (i) and (ii).

3. **[JEE Main 2025]** Ice and water are placed in a closed container at a pressure of $1\text{ atm}$ and temperature $273.15\text{ K}$. If the pressure of the system is increased $2$ times while keeping the temperature constant, identify the correct observation:
a) Volume of the system increases.
b) The solid phase (ice) disappears completely.
c) The liquid phase disappears completely.
d) The amount of ice increases.

4. **[JEE Main 2025]** Which of the following mixings of $1\text{ M}$ acid and $1\text{ M}$ base leads to the **largest increase in temperature**?
a) $30\text{ mL CH}_3\text{COOH}$ and $30\text{ mL NaOH}$
b) $45\text{ mL CH}_3\text{COOH}$ and $25\text{ mL NaOH}$
c) $30\text{ mL HCl}$ and $30\text{ mL NaOH}$
d) $50\text{ mL HCl}$ and $20\text{ mL NaOH}$

5. **[JEE Main 2021]** At $298.2\text{ K}$, the relationship between enthalpy of bond dissociation (in $\text{kJ mol}^{-1}$) for hydrogen ($E_H$) and its isotope deuterium ($E_D$) is best described by:
a) $E_H = \frac{1}{2} E_D$
b) $E_H = E_D$
c) $E_H = E_D - 7.5$
d) $E_H = 2 E_D$

6. **[AMUEEE/JEE Pattern Practice]** $1\text{ mol}$ of a monatomic ideal gas ($C_v = 12.5\text{ J mol}^{-1}\text{K}^{-1}$) initially at $300\text{ K}$ is compressed adiabatically by doing $750\text{ J}$ of work on it. Its final temperature is:
a) $240\text{ K}$
b) $300\text{ K}$
c) $330\text{ K}$
d) $360\text{ K}$

7. **[AMUEEE/JEE Pattern Practice]** $1\text{ mol}$ of an ideal gas expands isothermally at temperature $T$ from volume $V$ to $2V$. What is the ratio $w_{\text{rev}} / w_{\text{irrev}}$ if the irreversible expansion takes place against a constant external pressure equal to the final gas pressure $P_f = RT/(2V)$?
a) $2\ln 2 \approx 1.386$
b) $\ln 2 \approx 0.693$
c) $0.5$
d) $2.0$

8. **[AMUEEE/JEE Pattern Practice]** Calculate $\Delta H - \Delta U$ at $298\text{ K}$ for $2\text{C}_6\text{H}_6(l) + 15\text{O}_2(g) \to 12\text{CO}_2(g) + 6\text{H}_2\text{O}(l)$ ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$):
a) $+7.43\text{ kJ}$
b) $-3.72\text{ kJ}$
c) $-7.43\text{ kJ}$
d) $+3.72\text{ kJ}$

9. **[AMUEEE/JEE Pattern Practice]** $2\text{ mol}$ of an ideal gas expands reversibly and isothermally at $300\text{ K}$ from $1\text{ L}$ to $4\text{ L}$. The heat absorbed ($q$) by the gas is ($R = 8.3\text{ J mol}^{-1}\text{K}^{-1}$, $\log_{10} 2 = 0.301$):
a) $+3.45\text{ kJ}$
b) $+6.90\text{ kJ}$
c) $-6.90\text{ kJ}$
d) $+11.47\text{ kJ}$

10. **[AMUEEE/JEE Pattern Practice]** Standard enthalpies of combustion ($\text{kJ mol}^{-1}$) of $\text{C(graphite)}$, $\text{H}_2(g)$, and $\text{C}_2\text{H}_6(g)$ are $-393.5$, $-285.8$, and $-1560.0$ respectively. The standard enthalpy of formation of $\text{C}_2\text{H}_6(g)$ is:
a) $+84.4\text{ kJ mol}^{-1}$
b) $-222.8\text{ kJ mol}^{-1}$
c) $-880.7\text{ kJ mol}^{-1}$
d) $-84.4\text{ kJ mol}^{-1}$

11. **[AMUEEE/JEE Pattern Practice]** When $1.5\text{ g}$ of urea ($M = 60\text{ g mol}^{-1}$) is burned in a bomb calorimeter of heat capacity $2.5\text{ kJ K}^{-1}$, the temperature rises by $6.3\text{ K}$. The molar internal energy of combustion ($\Delta U$) is:
a) $-630\text{ kJ mol}^{-1}$
b) $-15.75\text{ kJ mol}^{-1}$
c) $+630\text{ kJ mol}^{-1}$
d) $-315\text{ kJ mol}^{-1}$

12. **[AMUEEE/JEE Pattern Practice]** Using mean bond enthalpies ($\text{kJ mol}^{-1}$): $\text{N}\equiv\text{N} = 945$, $\text{H}-\text{H} = 436$, and $\text{N}-\text{H} = 391$, calculate $\Delta_r H^\ominus$ for $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$:
a) $+93\text{ kJ mol}^{-1}$
b) $-46.5\text{ kJ mol}^{-1}$
c) $-93\text{ kJ mol}^{-1}$
d) $-186\text{ kJ mol}^{-1}$

13. **[AMUEEE/JEE Pattern Practice]** Given $\Delta_f H^\ominus$ ($\text{kJ mol}^{-1}$): $\text{CH}_4(g) = -75$, $\text{CO}_2(g) = -393$, $\text{H}_2\text{O}(l) = -286$, calculate $\Delta_c H^\ominus(\text{CH}_4, g)$:
a) $-604\text{ kJ mol}^{-1}$
b) $-890\text{ kJ mol}^{-1}$
c) $-1040\text{ kJ mol}^{-1}$
d) $+890\text{ kJ mol}^{-1}$

14. **[AMUEEE/JEE Pattern Practice]** In a Born–Haber cycle for $\text{NaCl}(s)$ (values in $\text{kJ mol}^{-1}$): $\Delta_{\text{sub}} H(\text{Na}) = +108$, $\Delta_i H(\text{Na}) = +496$, $\Delta_{\text{diss}} H(\text{Cl}_2) = +242$, $\Delta_{eg} H(\text{Cl}) = -349$, and $\Delta_f H^\ominus(\text{NaCl}, s) = -411$. The lattice formation enthalpy $\text{Na}^+(g) + \text{Cl}^-(g) \to \text{NaCl}(s)$ is:
a) $+787\text{ kJ mol}^{-1}$
b) $-908\text{ kJ mol}^{-1}$
c) $-666\text{ kJ mol}^{-1}$
d) $-787\text{ kJ mol}^{-1}$

15. **[AMUEEE/JEE Pattern Practice]** The enthalpy of atomization of gaseous white phosphorus ($\text{P}_4$) is $1200\text{ kJ mol}^{-1}$. Since tetrahedral $\text{P}_4$ contains six identical $\text{P}-\text{P}$ single bonds, the mean $\text{P}-\text{P}$ bond enthalpy is:
a) $200\text{ kJ mol}^{-1}$
b) $300\text{ kJ mol}^{-1}$
c) $400\text{ kJ mol}^{-1}$
d) $600\text{ kJ mol}^{-1}$

16. **[AMUEEE/JEE Pattern Practice]** A reaction has $\Delta H^\circ = -50.0\text{ kJ mol}^{-1}$ and $\Delta S^\circ = -150\text{ J K}^{-1}\text{mol}^{-1}$. Its $\Delta G^\circ$ at $300\text{ K}$ and its equilibrium temperature $T_{\text{eq}}$ are respectively:
a) $+5.0\text{ kJ mol}^{-1},\; 333.3\text{ K}$
b) $-95.0\text{ kJ mol}^{-1},\; 300\text{ K}$
c) $-5.0\text{ kJ mol}^{-1},\; 333.3\text{ K}$
d) $-5.0\text{ kJ mol}^{-1},\; 3.0\text{ K}$

17. **[AMUEEE/JEE Pattern Practice]** Calculate the entropy change when $1\text{ mol}$ of a monatomic ideal gas ($C_p = \frac{5}{2}R$) is heated at constant pressure from $300\text{ K}$ to $600\text{ K}$ ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$, $\ln 2 = 0.693$):
a) $+8.64\text{ J K}^{-1}$
b) $+14.40\text{ J K}^{-1}$
c) $+28.81\text{ J K}^{-1}$
d) $-14.40\text{ J K}^{-1}$

18. **[AMUEEE/JEE Pattern Practice]** For an equilibrium with $K_1 = 10$ at $300\text{ K}$ and $\Delta H^\circ = +57.45\text{ kJ mol}^{-1}$ ($2.303 R = 19.15\text{ J mol}^{-1}\text{K}^{-1}$), the value of $\log_{10} K_2$ at $600\text{ K}$ is:
a) $4.0$
b) $-4.0$
c) $5.0$
d) $6.0$

19. **[AMUEEE/JEE Pattern Practice]** At $298\text{ K}$ ($2.303 RT = 5.71\text{ kJ mol}^{-1}$), if an equilibrium has $K = 10^{-4}$, then $\Delta G^\circ$ equals:
a) $+22.84\text{ kJ mol}^{-1}$
b) $-22.84\text{ kJ mol}^{-1}$
c) $+5.71\text{ kJ mol}^{-1}$
d) $-5.71\text{ kJ mol}^{-1}$

20. **[AMUEEE/JEE Pattern Practice]** For vaporization of a pure liquid, $\Delta_{\text{vap}} H = 30.0\text{ kJ mol}^{-1}$ and $\Delta_{\text{vap}} S = 75.0\text{ J K}^{-1}\text{mol}^{-1}$. Its normal boiling point (in $^\circ\text{C}$) is closest to:
a) $400^\circ\text{C}$
b) $273^\circ\text{C}$
c) $127^\circ\text{C}$
d) $0.4^\circ\text{C}$

21. **[Practice Question]** Which of the following is an **extensive** property?
a) Molar volume
b) Specific heat capacity
c) Internal energy
d) Viscosity

22. **[Practice Question]** A rigid sealed steel tank holding hot steam allows heat to escape into the room but prevents steam from leaving. It is classified as:
a) An open system
b) A closed system
c) An isolated system
d) An adiabatic system

23. **[Practice Question]** During an isothermal expansion, an ideal gas absorbs $250\text{ J}$ of heat. What is the work $w$ done on the gas (IUPAC Chemistry convention)?
a) $-250\text{ J}$
b) $+250\text{ J}$
c) $0$
d) $-500\text{ J}$

24. **[Practice Question]** For the water-gas reaction $\text{C}(s) + \text{H}_2\text{O}(g) \longrightarrow \text{CO}(g) + \text{H}_2(g)$, what is $\Delta n_g$?
a) $0$
b) $+2$
c) $-1$
d) $+1$

25. **[Practice Question]** A gas expands from $5\text{ L}$ to $15\text{ L}$ against a constant external pressure of $3\text{ atm}$. Taking $1\text{ L}\cdot\text{atm} = 101.3\text{ J}$, the work done is:
a) $-3.04\text{ kJ}$
b) $+3.04\text{ kJ}$
c) $-1.01\text{ kJ}$
d) $-4.56\text{ kJ}$

26. **[Practice Question]** If $C_p = 29.1\text{ J mol}^{-1}\text{K}^{-1}$ for ideal $\text{N}_2(g)$, its molar heat capacity at constant volume ($C_v$) is closest to:
a) $37.4\text{ J mol}^{-1}\text{K}^{-1}$
b) $20.8\text{ J mol}^{-1}\text{K}^{-1}$
c) $12.5\text{ J mol}^{-1}\text{K}^{-1}$
d) $3.5\text{ J mol}^{-1}\text{K}^{-1}$

27. **[Practice Question]** Heat transferred during a chemical reaction carried out at constant pressure ($q_P$) equals:
a) $\Delta U$
b) $w$
c) $\Delta H$
d) $\Delta S$

28. **[Practice Question]** When $100\text{ g}$ of liquid water ($c = 4.18\text{ J g}^{-1}\text{K}^{-1}$) absorbs $2090\text{ J}$ of heat, its temperature increases by:
a) $2.5\text{ K}$
b) $10.0\text{ K}$
c) $20.0\text{ K}$
d) $5.0\text{ K}$

29. **[Practice Question]** Given $2A \to B$ has $\Delta H = -120\text{ kJ}$, what is $\Delta H$ for $\frac{1}{2}B \to A$?
a) $+60\text{ kJ}$
b) $-60\text{ kJ}$
c) $+240\text{ kJ}$
d) $+120\text{ kJ}$

30. **[Practice Question]** Given $\Delta_f H^\ominus(\text{CO}, g) = -110.5\text{ kJ mol}^{-1}$ and $\Delta_f H^\ominus(\text{CO}_2, g) = -393.5\text{ kJ mol}^{-1}$, the standard enthalpy of combustion of $\text{CO}(g)$ is:
a) $-504.0\text{ kJ mol}^{-1}$
b) $-283.0\text{ kJ mol}^{-1}$
c) $+283.0\text{ kJ mol}^{-1}$
d) $+504.0\text{ kJ mol}^{-1}$

31. **[Practice Question]** Which substance has the **largest** standard molar entropy $S_m^\ominus$ at $298\text{ K}$ and $1\text{ bar}$?
a) $\text{H}_2\text{O}(s)$
b) $\text{H}_2\text{O}(l)$
c) $\text{C(diamond)}$
d) $\text{CO}_2(g)$

32. **[Practice Question]** Given $\Delta_f H^\ominus(\text{SO}_2, g) = -297\text{ kJ mol}^{-1}$ and $\Delta_f H^\ominus(\text{SO}_3, g) = -396\text{ kJ mol}^{-1}$, what is $\Delta_r H^\ominus$ for $2\text{SO}_2(g) + \text{O}_2(g) \to 2\text{SO}_3(g)$?
a) $-99\text{ kJ}$
b) $+99\text{ kJ}$
c) $-198\text{ kJ}$
d) $+198\text{ kJ}$

33. **[Practice Question]** When liquid acetone evaporates into acetone vapor, the signs of $\Delta_{\text{vap}} H$ and $\Delta_{\text{vap}} S$ are:
a) $\Delta H < 0,\; \Delta S > 0$
b) $\Delta H > 0,\; \Delta S > 0$
c) $\Delta H > 0,\; \Delta S < 0$
d) $\Delta H < 0,\; \Delta S < 0$

34. **[Practice Question]** For a reaction mixture away from equilibrium with reaction quotient $Q$, which equation correctly gives $\Delta G$?
a) $\Delta G = \Delta G^\circ - RT\ln Q$
b) $\Delta G = RT\ln(Q / \Delta G^\circ)$
c) $\Delta G = \Delta G^\circ + RT\ln Q$
d) $\Delta G = \Delta G^\circ + RT\log_{10} Q$

35. **[Practice Question]** According to the Second Law of Thermodynamics, any spontaneous process inside an **isolated** system must satisfy:
a) $\Delta S_{\text{sys}} > 0$
b) $\Delta S_{\text{sys}} = 0$
c) $\Delta S_{\text{sys}} < 0$
d) $\Delta H_{\text{sys}} < 0$

36. **[Practice Question]** For an exothermic reaction ($\Delta H^\circ < 0$), a straight-line plot of $\log_{10} K$ against $1/T$ has:
a) Zero slope
b) Negative slope
c) Vertical slope
d) Positive slope

37. **[Practice Question]** Compare complete neutralization of $1\text{ mol H}_2\text{SO}_4$ (strong diprotic acid) vs $1\text{ mol HCl}$ (strong monoprotic acid) with excess dilute $\text{NaOH}$:
a) Both release about $57.3\text{ kJ}$
b) $\text{H}_2\text{SO}_4$ releases about $114.6\text{ kJ}$, twice that of $\text{HCl}$
c) $\text{HCl}$ releases twice as much heat as $\text{H}_2\text{SO}_4$
d) Both processes are endothermic

38. **[Practice Question]** $1\text{ mol}$ of an ideal gas expands isothermally from $P_1 = 5\text{ atm}$ to $P_2 = 1\text{ atm}$. Its entropy change $\Delta S$ is ($R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$, $\log_{10} 5 = 0.699$):
a) $-13.38\text{ J K}^{-1}$
b) $+5.81\text{ J K}^{-1}$
c) $+13.38\text{ J K}^{-1}$
d) $+8.31\text{ J K}^{-1}$

39. **[Practice Question]** A reaction with $\Delta H = -20\text{ kJ}$ and $\Delta S = -50\text{ J K}^{-1}$ is spontaneous when:
a) $T < 400\text{ K}$
b) $T > 400\text{ K}$
c) $T = 400\text{ K}$
d) Never spontaneous

40. **[Practice Question]** For $\text{C(graphite)} + \text{O}_2(g) \longrightarrow \text{CO}_2(g)$, $\Delta_r H^\ominus = -393.5\text{ kJ mol}^{-1}$. This enthalpy value simultaneously represents:
a) Only $\Delta_c H^\ominus(\text{C, graphite})$
b) Only $\Delta_f H^\ominus(\text{CO}_2, g)$
c) $\Delta_a H^\ominus(\text{CO}_2, g)$
d) Both $\Delta_c H^\ominus(\text{C, graphite})$ and $\Delta_f H^\ominus(\text{CO}_2, g)$

### Answer Key
1. a
2. b
3. b
4. c
5. c
6. d
7. a
8. c
9. b
10. d
11. a
12. c
13. b
14. d
15. a
16. c
17. b
18. d
19. a
20. c
21. c
22. b
23. a
24. d
25. a
26. b
27. c
28. d
29. a
30. b
31. d
32. c
33. b
34. c
35. a
36. d
37. b
38. c
39. a
40. d

### Detailed Explanations
1. **a:** In $\text{CH}_4$, $4E_{\text{C}-\text{H}} = x \implies E_{\text{C}-\text{H}} = x/4\text{ kJ mol}^{-1}$. In $\text{C}_2\text{H}_6$, $E_{\text{C}-\text{C}} + 6E_{\text{C}-\text{H}} = y \implies E_{\text{C}-\text{C}} = y - \frac{6x}{4} = \frac{4y - 6x}{4}\text{ kJ mol}^{-1}$. Converting to $\text{J mol}^{-1}$ multiplies by $1000$, giving $250(4y - 6x)\text{ J mol}^{-1}$. Energy of **one** $\text{C}-\text{C}$ bond is $\dfrac{250(4y - 6x)}{N_A} = \dfrac{hc}{\lambda}$, so $\lambda = \dfrac{N_A hc}{250(4y - 6x)}\text{ m}$.
2. **b:** Comparing (i) and (ii), $\Delta H$ changes from $-69.01$ to $-72.79\text{ kJ mol}^{-1}$ when more water is added, proving heat of solution depends on the amount of solvent. (Option a is false because $\Delta H < 0$ is exothermic; option c is false because subtracting (i) from (ii) gives $\Delta_{\text{dil}} H = -72.79 - (-69.01) = -3.78\text{ kJ mol}^{-1}$, not $+3.78$; option d is false because reactants are not standard-state elements $\text{H}_2$ and $\text{Cl}_2$.)
3. **b:** Liquid water is denser than ice ($V_{m,\text{liquid}} < V_{m,\text{ice}}$). Increasing pressure at constant $T = 273.15\text{ K}$ lowers the melting point of ice slightly below $273.15\text{ K}$, placing the pure substance firmly inside the single-phase liquid region. Hence the solid phase (ice) disappears completely.
4. **c:** Maximum temperature rise requires (i) strong acid + strong base (full $\approx 57.3\text{ kJ mol}^{-1}$ neutralization enthalpy, unlike weak $\text{CH}_3\text{COOH}$ in a and b), (ii) largest number of millimoles neutralized, and (iii) smallest total volume. Option c neutralizes $30\text{ mmol}$ $\text{HCl}$ + $30\text{ mmol}$ $\text{NaOH}$ in $60\text{ mL}$ total volume, clearly beating option d ($20\text{ mmol}$ neutralized in $70\text{ mL}$).
5. **c:** Because deuterium ($\text{D}$) is heavier than hydrogen ($\text{H}$), $\text{D}_2$ has lower zero-point vibrational energy and a stronger bond: at $298.2\text{ K}$, $E_H = 435.88\text{ kJ mol}^{-1}$ and $E_D = 443.35\text{ kJ mol}^{-1}$, so $E_H \approx E_D - 7.5\text{ kJ mol}^{-1}$.
6. **d:** Adiabatic means $q = 0$, so $\Delta U = w = +750\text{ J}$. Using $\Delta U = n C_v \Delta T$: $750 = (1)(12.5)\Delta T \implies \Delta T = 60\text{ K}$. Thus $T_f = 300 + 60 = 360\text{ K}$.
7. **a:** $w_{\text{rev}} = -RT\ln(2V/V) = -RT\ln 2$. For constant $P_f = RT/(2V)$, $w_{\text{irrev}} = -P_f(2V - V) = -\frac{RT}{2}$. Thus $\dfrac{w_{\text{rev}}}{w_{\text{irrev}}} = \dfrac{-RT\ln 2}{-RT/2} = 2\ln 2 \approx 1.386$.
8. **c:** Counting only gaseous species, $\Delta n_g = 12 - 15 = -3$. Therefore $\Delta H - \Delta U = \Delta n_g RT = \dfrac{(-3)(8.314)(298)}{1000} = -7.433\text{ kJ} \approx -7.43\text{ kJ}$.
9. **b:** For an isothermal ideal-gas expansion, $\Delta U = 0$, so $q = -w_{\text{rev}} = 2.303\,nRT\log_{10}(V_f/V_i)$. With $\log_{10}(4) = 2\log_{10}(2) = 0.602$: $q = 2.303 \times 2 \times 8.3 \times 300 \times 0.602 = 6904.3\text{ J} \approx +6.90\text{ kJ}$.
10. **d:** Target: $2\text{C(graphite)} + 3\text{H}_2(g) \to \text{C}_2\text{H}_6(g)$. Using **Combustion = Reactants − Products**: $\Delta_f H^\ominus(\text{C}_2\text{H}_6) = [2(-393.5) + 3(-285.8)] - (-1560.0) = (-787.0 - 857.4) + 1560.0 = -1644.4 + 1560.0 = -84.4\text{ kJ mol}^{-1}$.
11. **a:** $q_{\text{cal}} = C_{\text{cal}}\Delta T = 2.5 \times 6.3 = 15.75\text{ kJ}$. Moles of urea $= 1.5/60 = 0.025\text{ mol}$. At constant volume, $\Delta U = q_V / n = -15.75 / 0.025 = -630\text{ kJ mol}^{-1}$.
12. **c:** Bonds broken: $1(\text{N}\equiv\text{N}) + 3(\text{H}-\text{H}) = 945 + 3(436) = 2253\text{ kJ}$. Bonds formed: $6(\text{N}-\text{H}) = 6(391) = 2346\text{ kJ}$. Therefore $\Delta_r H^\ominus = 2253 - 2346 = -93\text{ kJ mol}^{-1}$.
13. **b:** $\text{CH}_4(g) + 2\text{O}_2(g) \to \text{CO}_2(g) + 2\text{H}_2\text{O}(l)$. Using **Formation = Products − Reactants**: $\Delta_c H^\ominus = [-393 + 2(-286)] - [-75 + 0] = -965 + 75 = -890\text{ kJ mol}^{-1}$.
14. **d:** By Hess's law (Born–Haber cycle), $\Delta_f H^\ominus(\text{NaCl}) = \Delta_{\text{sub}} H(\text{Na}) + \Delta_i H(\text{Na}) + \frac{1}{2}\Delta_{\text{diss}} H(\text{Cl}_2) + \Delta_{eg} H(\text{Cl}) + \Delta_{\text{lat}} H$. Substituting: $-411 = 108 + 496 + 121 - 349 + \Delta_{\text{lat}} H = 376 + \Delta_{\text{lat}} H \implies \Delta_{\text{lat}} H = -411 - 376 = -787\text{ kJ mol}^{-1}$.
15. **a:** Atomization of $1\text{ mol}$ $\text{P}_4(g)$ breaks all $6$ identical $\text{P}-\text{P}$ bonds, so mean bond enthalpy $= 1200/6 = 200\text{ kJ mol}^{-1}$.
16. **c:** Converting $\Delta S^\circ = -0.150\text{ kJ K}^{-1}\text{mol}^{-1}$: $\Delta G^\circ = -50.0 - 300(-0.150) = -50.0 + 45.0 = -5.0\text{ kJ mol}^{-1}$. Equilibrium temperature: $T_{\text{eq}} = \dfrac{-50000}{-150} = 333.3\text{ K}$.
17. **b:** At constant pressure, $\Delta S = n C_p \ln(T_2/T_1) = 1 \times \frac{5}{2}(8.314)\ln(600/300) = 20.785 \times 0.693 = +14.40\text{ J K}^{-1}$.
18. **d:** By van't Hoff equation: $\log_{10}(K_2/K_1) = \dfrac{\Delta H^\circ}{2.303 R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right) = \dfrac{57450}{19.15}\left(\dfrac{1}{300} - \dfrac{1}{600}\right) = 3000 \times \dfrac{1}{600} = 5.0$. Therefore $\log_{10} K_2 = \log_{10}(10) + 5.0 = 1 + 5 = 6.0$.
19. **a:** $\Delta G^\circ = -2.303\,RT\log_{10} K = -5.71 \times \log_{10}(10^{-4}) = -5.71(-4) = +22.84\text{ kJ mol}^{-1}$.
20. **c:** At normal boiling point, $\Delta_{\text{vap}} G = 0 \implies T_b = \dfrac{\Delta_{\text{vap}} H}{\Delta_{\text{vap}} S} = \dfrac{30000}{75.0} = 400\text{ K}$. Convert to Celsius: $400 - 273.15 = 126.85^\circ\text{C} \approx 127^\circ\text{C}$.
21. **c:** Internal energy ($U$) scales directly with sample amount, so it is extensive. Molar volume, specific heat capacity, and viscosity are independent of amount (intensive).
22. **b:** Heat (energy) crosses the walls while steam (matter) cannot escape — this defines a closed system.
23. **a:** For an ideal gas in an isothermal process, $\Delta U = 0$. From $\Delta U = q + w$, we obtain $w = -q = -250\text{ J}$.
24. **d:** Ignore solid $\text{C}(s)$. Gaseous products: $1\text{ mol CO} + 1\text{ mol H}_2 = 2\text{ mol}$; gaseous reactants: $1\text{ mol H}_2\text{O} = 1\text{ mol}$. Thus $\Delta n_g = 2 - 1 = +1$.
25. **a:** $w = -P_{\text{ext}}(V_f - V_i) = -3(15 - 5) = -30\text{ L}\cdot\text{atm} = -30 \times 101.3\text{ J} = -3039\text{ J} \approx -3.04\text{ kJ}$.
26. **b:** By Mayer's relation for $1\text{ mol}$ ideal gas, $C_v = C_p - R = 29.1 - 8.314 \approx 20.8\text{ J mol}^{-1}\text{K}^{-1}$.
27. **c:** At constant pressure (with $P$–$V$ work only), $q_P = \Delta U + P\Delta V = \Delta H$.
28. **d:** From $q = mc\Delta T$, $\Delta T = \dfrac{2090}{100 \times 4.18} = \dfrac{2090}{418} = 5.0\text{ K}$.
29. **a:** Reversing $2A \to B$ flips the sign to $+120\text{ kJ}$ (for $B \to 2A$); dividing all coefficients by $2$ gives $\frac{1}{2}B \to A$ with $\Delta H = +60\text{ kJ}$.
30. **b:** For $\text{CO}(g) + \frac{1}{2}\text{O}_2(g) \to \text{CO}_2(g)$, $\Delta_c H^\ominus(\text{CO}) = \Delta_f H^\ominus(\text{CO}_2) - \Delta_f H^\ominus(\text{CO}) = -393.5 - (-110.5) = -283.0\text{ kJ mol}^{-1}$.
31. **d:** Gases possess vastly greater translational freedom and disorder than liquids or solids, so $\text{CO}_2(g)$ has the highest $S_m^\ominus$.
32. **c:** $\Delta_r H^\ominus = 2\Delta_f H^\ominus(\text{SO}_3) - 2\Delta_f H^\ominus(\text{SO}_2) = 2(-396) - 2(-297) = -792 + 594 = -198\text{ kJ}$.
33. **b:** Evaporation requires absorbing heat ($\Delta_{\text{vap}} H > 0$) and converts a liquid to a much more disordered gas ($\Delta_{\text{vap}} S > 0$).
34. **c:** The exact non-equilibrium Gibbs energy relation uses natural logarithm: $\Delta G = \Delta G^\circ + RT\ln Q$.
35. **a:** For an isolated system, $\Delta S_{\text{surr}} = 0$, so the Second Law ($\Delta S_{\text{total}} > 0$) reduces to $\Delta S_{\text{sys}} > 0$.
36. **d:** Slope of $\log_{10} K$ vs $1/T$ equals $-\dfrac{\Delta H^\circ}{2.303 R}$. When $\Delta H^\circ < 0$, the negative of a negative is **positive**, giving a positive slope.
37. **b:** $1\text{ mol H}_2\text{SO}_4$ produces $2\text{ mol H}^+$, forming $2\text{ mol H}_2\text{O}$ on complete neutralization ($2 \times 57.3 = 114.6\text{ kJ}$ released), twice the heat from $1\text{ mol HCl}$.
38. **c:** For isothermal expansion from $P_1$ to $P_2$, $\Delta S = 2.303\,nR\log_{10}(P_1/P_2) = 2.303(1)(8.314)\log_{10}(5/1) = 19.147 \times 0.699 \approx +13.38\text{ J K}^{-1}$.
39. **a:** $T_{\text{eq}} = \dfrac{-20000}{-50} = 400\text{ K}$. Since both $\Delta H < 0$ and $\Delta S < 0$, enthalpy dominates at **low** temperature, making $\Delta G < 0$ for $T < 400\text{ K}$.
40. **d:** The equation both completely burns $1\text{ mol}$ of standard-state graphite in $\text{O}_2$ ($\Delta_c H^\ominus(\text{C, graphite})$) and forms $1\text{ mol}$ of $\text{CO}_2(g)$ from its standard-state elements ($\Delta_f H^\ominus(\text{CO}_2, g)$).
