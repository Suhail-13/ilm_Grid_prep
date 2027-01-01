# Unit 04: Chemical Thermodynamics (Sequence 05 of 20 — Official Unit 04 | Physical Chemistry)

> **Branch:** Physical Chemistry
> **Prerequisite Note:** Builds directly on **Unit 01 (Some Basic Concepts in Chemistry)** for moles and balanced chemical equations, **Unit 02 (Atomic Structure)** for kinetic and potential energy ideas, **Unit 09 (Periodicity)** for ionization and electron gain enthalpies, and **Unit 03 (Chemical Bonding)** for bond strength and lattice enthalpy. Now you will discover the universal *rules of energy and direction* that decide **how much heat** a reaction gives or absorbs and **whether a process happens on its own**!

## Complete List of JEE Main Topics in Unit 04
- Fundamentals of thermodynamics: System and surroundings, extensive and intensive properties, state functions, entropy, types of processes
- First law of thermodynamics: Concept of work, heat, internal energy and enthalpy, heat capacity, molar heat capacity, Hess's law of constant heat summation, Enthalpies of bond dissociation, combustion, formation, atomization, sublimation, phase transition, hydration, ionization and solution
- Second law of thermodynamics: Spontaneity of processes, $\Delta S$ of the universe and $\Delta G$ of the system as criteria for spontaneity, $\Delta G^\circ$ (Standard Gibbs energy change) and equilibrium constant

---

## Topic 4.1: System, Surroundings, Extensive/Intensive Properties, State Functions & Types of Processes

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine sitting in your kitchen holding a hot mug of chai (tea). You are about to think like a thermodynamicist without even knowing it!
- **System:** The hot chai *inside* the mug — the exact piece of the world you are studying.
- **Surroundings:** Literally *everything else* — the air in the room, the table, your hands, the entire planet outside the mug!
- **Boundary:** The ceramic wall and open top surface of the mug separating the chai from the room.
- **Universe:** System $+$ Surroundings together!

Now try a quick mental experiment with that chai: **pour it equally into two smaller cups.**
- Does the **volume** cut in half? **YES** ($200\text{ mL} \to 100\text{ mL}$). Any property that changes when you cut the sample in half is **extensive** (it depends on *how much* stuff is present).
- Does the **mass** cut in half? **YES**. Extensive!
- Does the **temperature** cut in half? **NO!** If the mug was at $70^\circ\text{C}$, each smaller cup is *still* at $70^\circ\text{C}$! Any property that stays the same when you split the sample is **intensive** (it depends on the *kind/state* of matter, NOT the amount).

And what about **climbing a mountain**? Your house is at height $0\text{ m}$; the summit is at height $1000\text{ m}$.
- **Change in height ($\Delta h = +1000\text{ m}$):** Same whether you took a steep straight trail or a long winding road! That is a **state function** (depends *only* on starting and ending points).
- **Total distance walked / fuel spent:** Way bigger on the winding road! That is a **path function** (depends on *which route* you took).

#### Step-by-Step Concept Mechanism
1. **Types of Systems (Classified by What Crosses the Boundary):**
   - **Open system:** *Both* **matter** and **energy** can cross the boundary. *Example:* Chai in an uncovered cup (steam escapes AND heat escapes), living cells, an open beaker of boiling water.
   - **Closed system:** **Energy** can cross (as heat or work), **matter cannot**! *Example:* Chai inside a sealed steel bottle (cools down over time, no steam leaves), a gas sealed inside a cylinder with a movable piston, ice + water in a sealed container.
   - **Isolated system:** *Neither* **matter** nor **energy** can cross! *Example:* Hot coffee inside an *ideal* thermos flask (rigid, thermally insulated, sealed). The entire universe is treated as an isolated system!
   - **Boundary types:**
     - **Diathermal (conducting) wall:** Lets **heat** pass freely (like copper or thin glass).
     - **Adiabatic (insulating) wall:** Blocks **heat** completely (like thick foam or vacuum thermos walls).
     - **Rigid wall:** Cannot move, so volume stays fixed ($\Delta V = 0$).
2. **Extensive vs Intensive Properties (The "Cut-in-Half" Test):**
   - **Extensive properties** *(depend on quantity/size — ADDITIVE when you combine two identical copies)*: Mass ($m$), Volume ($V$), Number of moles ($n$), Internal energy ($U$), Enthalpy ($H$), Entropy ($S$), Gibbs free energy ($G$), Heat capacity ($C$), Surface area, Length, Total electrical charge.
   - **Intensive properties** *(independent of quantity — UNCHANGED when you cut in half)*: Temperature ($T$), Pressure ($P$), Density ($\rho = m/V$), Concentration / Molarity ($M$), Boiling point, Melting point, Freezing point, Viscosity, Surface tension, Refractive index, pH, Specific heat capacity ($c$), **Molar** heat capacity ($C_m$), **Molar** mass ($M$), **Molar** volume ($V_m$), **Standard cell potential ($E^\circ_{\text{cell}}$)**, **$\Delta_r H^\circ_m$ / $\Delta_r G^\circ_m$ per mole**!
   - **Golden Ratio Rule:** The ratio of **any two extensive properties** is **always intensive**!
     - $\text{Density} = \frac{\text{mass (ext.)}}{\text{volume (ext.)}} = \text{intensive!}$
     - $\text{Molarity} = \frac{\text{moles (ext.)}}{\text{volume (ext.)}} = \text{intensive!}$
     - $\text{Molar enthalpy} = \frac{H\text{ (ext.)}}{n\text{ (ext.)}} = \text{intensive!}$
     - $\text{Molar heat capacity} = \frac{C\text{ (ext.)}}{n\text{ (ext.)}} = \text{intensive!}$
   - **Extensive + Extensive = Extensive**, and **Extensive $\times$ Intensive = Extensive** (e.g., $G = n\mu$).
3. **State Functions vs Path Functions (And Thermodynamic State Variables):**
   - A **state** of a gas/system is completely described by macroscopic measurable properties called **state variables** (like $P, V, T, n$).
   - **State functions** *(exact differentials $dX$; cyclic change $\oint dX = 0$)*: $P, V, T, U, H, S, G$ (and $\Delta U, \Delta H, \Delta S, \Delta G$). Think capital single letters for energy/state! If a system goes around *any* loop and comes right back to its starting state **A $\to$ B $\to$ C $\to$ A**, every state function has **net change $= 0$**!
     - $\Delta U_{\text{cycle}} = 0$, $\Delta H_{\text{cycle}} = 0$, $\Delta S_{\text{cycle}} = 0$, $\Delta G_{\text{cycle}} = 0$.
   - **Path functions** *(NOT exact differentials; written $\delta q, \delta w$ or just $q, w$)*: **Heat ($q$)** and **Work ($w$)**! You can never say "a glass of water contains $50\text{ J}$ of heat" or "$20\text{ J}$ of work" — heat and work exist *only* while energy is **moving across a boundary** during a process!
   - **Special trick:** Although $q$ and $w$ individually depend on the path, their **sum** $q + w = \Delta U$ is a **state function**! Also, under *specific locked conditions*:
     - At **constant volume** ($V$ constant): $q_V = \Delta U$ (acts like a state function!).
     - At **constant pressure** ($P$ constant): $q_P = \Delta H$ (acts like a state function!).
4. **The Five Core Thermodynamic Processes:**
   - **Isothermal process:** Constant **temperature** ($\Delta T = 0$, $dT = 0$). Requires diathermal walls in contact with a large constant-temperature bath. For an *ideal gas*, internal energy depends only on temperature, so **$\Delta U = 0$** and **$\Delta H = 0$**! *(Note: heat $q$ is usually NOT zero — heat flows in or out to keep $T$ steady!)*
   - **Adiabatic process:** **No heat** enters or leaves the system (**$q = 0$**, $\delta q = 0$). Happens inside thermally insulated (thermos) walls OR so fast that heat has no time to escape (like a tire bursting). *(Note: temperature usually DOES change here!)*
   - **Isobaric process:** Constant **pressure** ($\Delta P = 0$, $dP = 0$). Most open-beaker chemistry reactions at $1\text{ atm}$ air pressure are isobaric!
   - **Isochoric process:** Constant **volume** ($\Delta V = 0$, $dV = 0$). Reactions inside a rigid sealed steel tank (bomb calorimeter). Because volume cannot change, $P\text{–}V$ work is **zero ($w = 0$)**!
   - **Cyclic process:** System goes through one or more steps and returns to its exact **initial state** ($P_f = P_i, V_f = V_i, T_f = T_i$). Therefore $\Delta U = 0, \Delta H = 0, \Delta S = 0, \Delta G = 0$, **but $q \neq 0$ and $w \neq 0$ in general** ($q_{\text{cycle}} = -w_{\text{cycle}}$).
5. **Reversible vs Irreversible Processes (Crucial Difference!):**
   - **Reversible process:** Carried out **infinitely slowly** through an unbroken chain of **equilibrium states**, so at every single instant the external pressure differs from the internal gas pressure by only an infinitesimal amount ($P_{\text{ext}} = P_{\text{int}} \pm dP$). Imagine adding tiny grains of sand one at a time on a piston! You can reverse the direction anytime by removing a single grain.
     - Takes *infinite* time; idealized limit; extracts **maximum expansion work** (and needs **minimum compression work**).
   - **Irreversible process:** Carried out **rapidly / in a finite number of steps** against a noticeable pressure gap (e.g., yanking off a heavy brick from a piston in one go, or free expansion into vacuum). The system passes through non-equilibrium states. **Every real, natural process is irreversible!**
6. **Heat vs Temperature (Zero-Confusion Distinction):**
   - **Temperature ($T$):** Measures how fast molecules jitter on average (average kinetic energy per molecule). Units: $\text{K}$ (Kelvin, always use Kelvin in formulas!) or $^\circ\text{C}$, where $T(\text{K}) = t(^\circ\text{C}) + 273.15$ (often rounded to $+273$ in JEE numericals unless stated).
   - **Heat ($q$):** Energy that **flows** from a hotter object to a colder object purely because of a temperature difference! Units: Joule ($\text{J}$) or $\text{kJ}$ ($1\text{ cal} = 4.184\text{ J}$).
   - *Key insight during a **phase change** (like ice melting at $0^\circ\text{C}$):* You keep supplying heat ($q > 0$), yet the thermometer **stays stuck at $0^\circ\text{C}$** ($\Delta T = 0$)! Why? Because that absorbed heat breaks **intermolecular attractions** (raises **potential energy**), NOT molecular speed (**kinetic energy**)!
7. **Free Expansion (The JEE Favourite!):**
   - A gas stored in vessel A opens into an evacuated vessel B (**vacuum**, so **$P_{\text{ext}} = 0$**!).
   - Because there is zero opposing force to push against, **$w = -P_{\text{ext}}\Delta V = 0$** always!
   - For an **ideal gas** undergoing free expansion:
     - **Adiabatic** ($q = 0$): $\Delta U = q + w = 0 \implies \Delta T = 0$! *(Simultaneously adiabatic AND isothermal!)*
     - **Isothermal** ($\Delta T = 0$, diathermal bath): $\Delta U = 0$ and $w = 0 \implies q = 0$!
8. **Macroscopic vs Microscopic View (Bonus Clarity):**
   - Classical thermodynamics deals with **macroscopic** bulk properties ($P, V, T$, energy of $10^{23}$ molecules) — it cares *nothing* about individual electron spins or reaction rates (**how fast** a reaction occurs is Chemical Kinetics, Unit 08!).

#### Formulas, Reactions, Symbols & Conditions
- **Kelvin conversion:** $T(\text{K}) = t(^\circ\text{C}) + 273.15$ (use $273$ if the question implies clean integer values, or $273.15$ if explicitly specified).
- **Cyclic state-function law:** $\Delta X_{\text{cycle}} = \oint dX = 0$ for any state function $X \in \{P, V, T, U, H, S, G\}$.
- **Extensive-ratio rule:** $\dfrac{\text{Extensive}_1}{\text{Extensive}_2} = \text{Intensive}$ (e.g., $\rho = m/V$, $V_m = V/n$, $C_m = C/n$, $M = m/n$).
- **Reversible condition:** $P_{\text{ext}} = P_{\text{gas}} \pm dP$ (quasi-static, infinite stages, equilibrium at every step).
- **Free expansion of ideal gas:** $P_{\text{ext}} = 0 \implies w = 0,\; q = 0,\; \Delta U = 0,\; \Delta H = 0,\; \Delta T = 0$.
- **Unit conversions to memorize:**
  - $1\text{ kJ} = 1000\text{ J}$
  - $1\text{ cal} = 4.184\text{ J}$ (approx $4.2\text{ J}$)
  - $1\text{ L}\cdot\text{atm} = 101.325\text{ J} \approx 101.3\text{ J}$
  - $1\text{ L}\cdot\text{bar} = 100\text{ J}$ (exact! Because $1\text{ bar} = 10^5\text{ Pa}$ and $1\text{ L} = 10^{-3}\text{ m}^3$, so $10^5 \times 10^{-3} = 100\text{ J}$)
  - $1\text{ kPa}\cdot\text{dm}^3 = 1\text{ J}$ (exact! $10^3\text{ Pa} \times 10^{-3}\text{ m}^3 = 1\text{ J}$)
  - $R = 8.314\text{ J K}^{-1}\text{ mol}^{-1} = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1} = 0.0831\text{ L bar K}^{-1}\text{ mol}^{-1} \approx 2\text{ cal K}^{-1}\text{ mol}^{-1}$.
- **Phase-change effect of pressure (quick link to Ice–Water):** Ice occupies *more* volume than liquid water ($\rho_{\text{ice}} < \rho_{\text{water}}$). Increasing pressure at $273.15\text{ K}$ squeezes the mixture toward the smaller-volume (denser) phase — **liquid water** — so **ice melts**!

#### Common Mistakes & Traps
- **Calling "Gibbs free energy ($G$)" or "Heat capacity ($C$)" intensive:** Both depend on sample size — **extensive**! Only *molar* Gibbs energy ($G_m = G/n$), *molar* heat capacity ($C_m = C/n$), and *specific* heat capacity ($c = C/m$) are **intensive**!
- **Calling "Heat" or "Work" state functions:** **False!** Both $q$ and $w$ are **path functions**. Only $\Delta U = q + w$ is a state function.
- **Confusing "Adiabatic" with "Isothermal":** Adiabatic means **$q = 0$** (no heat transfer; $T$ *usually changes*!). Isothermal means **$\Delta T = 0$** (constant $T$; heat *usually flows* to keep $T$ constant!).
- **Thinking "Isochoric" has zero $\Delta U$:** No! At constant volume, **$w = 0$**, so $\Delta U = q_V$ (can be huge positive or negative!).
- **Forgetting `Molar mass` and `$E^\circ_{\text{cell}}$` are intensive:** Does $10\text{ g}$ of water have a different molar mass than $1000\text{ g}$ of water? No, both are $18\text{ g mol}^{-1}$! Does a bigger AA battery have a higher voltage than a small AA battery? No, both are $1.5\text{ V}$! So both $M$ and $E^\circ_{\text{cell}}$ are **intensive**!
- **Assuming ice melts by raising KE at $0^\circ\text{C}$:** At the melting point, added heat breaks hydrogen bonds (**potential energy** rises, **kinetic energy** and temperature stay constant!).

#### JEE Main Speed Shortcuts
- **Cut-in-Half Test (2 Seconds!):** Ask *"If I double the sample size in an identical container, does this number double?"* **YES $\to$ Extensive** ($V, m, n, U, H, S, G, C$). **NO $\to$ Intensive** ($T, P, \rho, M, C_m, c, \text{molarity}, E^\circ_{\text{cell}}, \text{pH}$, boiling point).
- **Prefix Trigger Word:** Almost anything starting with **"molar"** or **"specific"** (molar volume, molar enthalpy, molar heat capacity, specific heat) is automatically **INTENSIVE**!
- **Loop Zero Rule:** See *any* closed triangle, rectangle, or oval loop on a $P\text{–}V$ graph returning to starting point A? Immediately write **$\Delta U = 0,\; \Delta H = 0,\; \Delta S = 0,\; \Delta G = 0$** without computing a single number!
- **Unit Converter Trick:** Memorize **$1\text{ L}\cdot\text{bar} = 100\text{ J}$** and **$1\text{ L}\cdot\text{atm} = 101.3\text{ J}$** — saves 30 seconds in every numerical!

#### Diagrams

<svg viewBox="0 0 680 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrE41" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#DC2626"/>
    </marker>
    <marker id="arrM41" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Types of Systems &amp; The "Cut-in-Half" Test (Extensive vs Intensive)</text>

  <!-- Open System -->
  <rect x="24" y="36" width="196" height="118" rx="10" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <text x="122" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">OPEN SYSTEM</text>
  <line x1="88" y1="84" x2="88" y2="128" stroke="currentColor" stroke-width="2.2"/>
  <line x1="88" y1="128" x2="156" y2="128" stroke="currentColor" stroke-width="2.2"/>
  <line x1="156" y1="128" x2="156" y2="84" stroke="currentColor" stroke-width="2.2"/>
  <rect x="90" y="102" width="64" height="24" fill="#2563EB" fill-opacity="0.18"/>
  <line x1="110" y1="98" x2="110" y2="66" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrM41)"/>
  <line x1="136" y1="98" x2="136" y2="66" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrE41)"/>
  <text x="122" y="145" text-anchor="middle" font-size="10.2" fill="currentColor">Matter ✓ &amp; Energy ✓ cross</text>

  <!-- Closed System -->
  <rect x="242" y="36" width="196" height="118" rx="10" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="340" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#B8860B">CLOSED SYSTEM</text>
  <rect x="306" y="84" width="68" height="44" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <rect x="308" y="102" width="64" height="24" fill="#B8860B" fill-opacity="0.18"/>
  <line x1="340" y1="80" x2="340" y2="60" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrE41)"/>
  <line x1="378" y1="106" x2="404" y2="106" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrE41)"/>
  <text x="340" y="145" text-anchor="middle" font-size="10.2" fill="currentColor">Matter ✗ · Energy ✓ crosses</text>

  <!-- Isolated System -->
  <rect x="460" y="36" width="196" height="118" rx="10" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="558" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">ISOLATED SYSTEM</text>
  <rect x="518" y="78" width="80" height="54" rx="4" fill="none" stroke="#0F9D58" stroke-width="3.2" stroke-dasharray="5,2"/>
  <rect x="526" y="86" width="64" height="38" fill="none" stroke="currentColor" stroke-width="2"/>
  <rect x="528" y="102" width="60" height="20" fill="#0F9D58" fill-opacity="0.18"/>
  <text x="558" y="145" text-anchor="middle" font-size="10.2" fill="currentColor">Matter ✗ &amp; Energy ✗ blocked</text>

  <!-- Bottom: Extensive vs Intensive split beaker -->
  <rect x="24" y="168" width="632" height="84" rx="10" fill="none" stroke="#64748B" stroke-width="1.5"/>
  <text x="340" y="187" text-anchor="middle" font-size="11.8" font-weight="700" fill="currentColor">Split a Box in Half (V, m, T, P, ρ)</text>

  <rect x="64" y="198" width="160" height="42" rx="4" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.6"/>
  <text x="144" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">m, V, n, U, H, S, G, C</text>
  <text x="144" y="232" text-anchor="middle" font-size="10.5" fill="currentColor">T, P, ρ, Molarity, C_m, E°</text>

  <text x="274" y="224" text-anchor="middle" font-size="13" font-weight="700" fill="#B8860B">Cut in 2 →</text>

  <rect x="330" y="198" width="142" height="42" rx="4" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.6"/>
  <text x="401" y="215" text-anchor="middle" font-size="10.3" font-weight="700" fill="#DC2626">EXTENSIVE (halved!)</text>
  <text x="401" y="231" text-anchor="middle" font-size="10" fill="currentColor">m/2, V/2, U/2, G/2, C/2</text>

  <rect x="488" y="198" width="146" height="42" rx="4" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="561" y="215" text-anchor="middle" font-size="10.3" font-weight="700" fill="#0F9D58">INTENSIVE (unchanged!)</text>
  <text x="561" y="231" text-anchor="middle" font-size="10" fill="currentColor">T, P, ρ, Molarity, C_m, E°</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Classifying Systems)
Classify each as open, closed, or isolated: (i) boiling water in an uncovered pot, (ii) hot tea in a tightly capped glass flask, (iii) gas inside an ideal sealed rigid insulated thermos.
**Solution:**
- (i) **Open system** — steam (matter) and heat (energy) both escape freely.
- (ii) **Closed system** — cap blocks matter, glass conducts heat (energy crosses).
- (iii) **Isolated system** — rigid insulated sealed walls block both matter and energy.

#### Example 2 (Absolute Beginner Foundation — Sorting Extensive vs Intensive)
Classify these properties into extensive and intensive: mass, temperature, density, internal energy, molar heat capacity, volume, refractive index, Gibbs free energy.
**Solution:**
- **Extensive** (scale with amount): mass, internal energy ($U$), volume ($V$), Gibbs free energy ($G$).
- **Intensive** (independent of amount): temperature ($T$), density ($\rho = m/V$), molar heat capacity ($C_m = C/n$), refractive index.

#### Example 3 (Application — State Function in a Cyclic Process)
An ideal gas starts at state A ($300\text{ K}, 10\text{ L}$), is heated to B ($600\text{ K}, 10\text{ L}$), expanded to C ($600\text{ K}, 20\text{ L}$), cooled to D ($300\text{ K}, 20\text{ L}$), and compressed back to A ($300\text{ K}, 10\text{ L}$). During this cycle the gas absorbs $+1500\text{ J}$ of net heat. Find $\Delta U, \Delta H, \Delta S$, and net work $w$ for the complete cycle.
**Solution:**
- Because the gas returns to its exact starting state A, every **state function** has zero net change: $\Delta U = 0$, $\Delta H = 0$, $\Delta S = 0$.
- By the First Law, $\Delta U = q + w \implies 0 = (+1500) + w \implies w = \mathbf{-1500\text{ J}}$ (the gas performed $1500\text{ J}$ of net work on the surroundings!).

#### Example 4 (Application — Unit Conversion Check for Pressure–Volume Work)
Convert $4.5\text{ L}\cdot\text{bar}$ and $2.0\text{ L}\cdot\text{atm}$ into Joules ($\text{J}$).
**Solution:**
- $1\text{ L}\cdot\text{bar} = 10^{-3}\text{ m}^3 \times 10^5\text{ Pa} = 100\text{ J} \implies 4.5\text{ L}\cdot\text{bar} = 4.5 \times 100 = \mathbf{450\text{ J}}$.
- $1\text{ L}\cdot\text{atm} = 101.325\text{ J} \implies 2.0\text{ L}\cdot\text{atm} = 2.0 \times 101.325 = \mathbf{202.65\text{ J}}$ ($\approx 203\text{ J}$).

#### Example 5 (JEE Main Level — Ratio Rule & Subtle Intensive Properties)
From the list `{heat capacity, specific heat, molar entropy, enthalpy, cell EMF (E°cell), surface tension, pressure, mole fraction}`, how many are **intensive**?
**Solution:**
- **Extensive:** heat capacity ($C$), enthalpy ($H$) — $2$ properties.
- **Intensive:** specific heat ($C/m$), molar entropy ($S/n$), cell EMF ($E^\circ_{\text{cell}}$), surface tension, pressure, mole fraction ($n_A/n_{\text{total}}$) — **$6$ properties**!

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Hot coffee sealed tightly inside a stainless-steel flask (which conducts heat slowly) is an example of a/an:
   a) Open system
   b) Closed system
   c) Isolated system
   d) Adiabatic system

2. **[Conceptual]** Which of the following sets contains **only intensive** properties?
   a) Volume, mass, density
   b) Enthalpy, entropy, temperature
   c) Pressure, molarity, molar heat capacity
   d) Heat capacity, density, boiling point

3. **[Conceptual]** Which property is a **path function** (NOT a state function)?
   a) Internal energy ($U$)
   b) Enthalpy ($H$)
   c) Entropy ($S$)
   d) Work ($w$)

4. **[Conceptual]** The ratio of any two extensive properties (such as mass divided by volume) always produces a/an:
   a) Extensive property
   b) Intensive property
   c) Path function
   d) Adiabatic constant

5. **[Conceptual]** In an **isochoric** process carried out in a rigid sealed container, which quantity is strictly zero?
   a) Heat exchanged ($q$)
   b) Internal energy change ($\Delta U$)
   c) Pressure–volume work ($w$)
   d) Temperature change ($\Delta T$)

6. **[Conceptual]** A thermally insulated process where **no heat** enters or leaves the system is called:
   a) Isothermal
   b) Isobaric
   c) Isochoric
   d) Adiabatic

7. **[Conceptual]** For an ideal gas undergoing **one complete cyclic process**, which statement is **always true**?
   a) $q = 0$ and $w = 0$
   b) $\Delta U = 0$ and $\Delta H = 0$
   c) $\Delta U = q$ and $w = 0$
   d) $\Delta S > 0$

8. **[Conceptual]** The energy equivalent of **$1\text{ L}\cdot\text{bar}$** in Joules is exactly:
   a) $1\text{ J}$
   b) $10\text{ J}$
   c) $100\text{ J}$
   d) $101.3\text{ J}$

9. **[Conceptual]** Which statement accurately describes a **thermodynamically reversible** process?
   a) It occurs instantaneously in one step against constant pressure
   b) It proceeds infinitely slowly through continuous equilibrium states
   c) It always produces zero work
   d) It happens only in an isolated vacuum

10. **[Conceptual]** Ice and liquid water coexist at equilibrium at $1\text{ atm}$ and $273.15\text{ K}$. If external pressure is **doubled** at constant temperature, what happens?
    a) More ice forms because ice has lower density
    b) Ice melts toward liquid water because liquid water has smaller volume
    c) Nothing changes because temperature is fixed
    d) Liquid water boils into steam

11. **[JEE Main 2025 Apr]** Two samples, solution 1 (larger total volume) and solution 2 (smaller total volume), have the **exact same composition** of $1\text{ mol}$ of solute X per $1\text{ L}$ of water. Which property changes on going from solution 1 to solution 2?
    a) Molar heat capacity
    b) Density
    c) Concentration
    d) Gibbs free energy

12. **[JEE Main 2023 Apr — 11 Apr Shift 2]** The total number of **intensive properties** from the following list is: Volume, Molar heat capacity, molarity, $E^\circ_{\text{cell}}$, Gibbs free energy change, Molar mass, Mole.
    a) $2$
    b) $3$
    c) $4$
    d) $5$

13. **[JEE Main 2025 Jan]** An ideal gas undergoes three different cyclic paths A $\to$ B $\to$ C $\to$ D $\to$ A (Case-I, Case-II, and Case-III, each enclosing a different area on a $P\text{–}V$ graph). Choose the correct relation for $\Delta U$ over one complete cycle:
    a) $\Delta U(\text{Case-I}) = \Delta U(\text{Case-II}) = \Delta U(\text{Case-III})$
    b) $\Delta U(\text{Case-I}) > \Delta U(\text{Case-III}) > \Delta U(\text{Case-II})$
    c) $\Delta U(\text{Case-III}) > \Delta U(\text{Case-II}) > \Delta U(\text{Case-I})$
    d) $\Delta U(\text{Case-I}) > \Delta U(\text{Case-II}) > \Delta U(\text{Case-III})$

14. **[JEE Main 2025 Apr]** Vessels A and B are connected via a stopcock and immersed in a water bath at thermal equilibrium. Vessel A contains gas; after opening the stopcock, the gas expands into B and the thermometer shows zero temperature change. Which statement is true?
    a) $dw \neq 0$
    b) $dq \neq 0$
    c) $dU \neq 0$
    d) The pressure in vessel B before opening the stopcock is zero

15. **[JEE Main 2025 Apr]** Evaluate these two statements about melting ice:
    Statement I: When a system containing ice in equilibrium with liquid water is heated, heat is absorbed and the temperature does not change until all the ice has melted.
    Statement II: At the melting point of ice, absorbed heat overcomes intermolecular attractions within ice and the kinetic energy of molecules does not increase.
    a) Statement I is true but Statement II is false
    b) Both Statement I and Statement II are false
    c) Both Statement I and Statement II are true
    d) Statement I is false but Statement II is true

### Answer Key
1. b
2. c
3. d
4. b
5. c
6. d
7. b
8. c
9. b
10. b
11. d
12. c
13. a
14. d
15. c

### Step-by-Step Solutions
1. **b:** Tight cap stops matter from entering/leaving, while steel conducts heat (energy crosses) → **closed system**.
2. **c:** Pressure, molarity ($n/V$), and molar heat capacity ($C/n$) are all independent of sample size.
3. **d:** Work ($w$) and heat ($q$) depend on the path taken; $U, H, S$ are state functions.
4. **b:** Extensive divided by extensive cancels the size factor, yielding an **intensive** property (like $\rho = m/V$).
5. **c:** Constant volume gives $\Delta V = 0$, so expansion work $w = -P_{\text{ext}}\Delta V = 0$.
6. **d:** Adiabatic means zero heat exchange ($q = 0$) across the boundary.
7. **b:** After returning to the initial state, every state function has zero net change ($\Delta U = 0, \Delta H = 0$), though $q = -w$ need not be zero.
8. **c:** $1\text{ L}\cdot\text{bar} = 10^{-3}\text{ m}^3 \times 10^5\text{ Pa} = 100\text{ J}$ exactly.
9. **b:** Quasi-static equilibrium at every infinitesimal step defines a reversible process ($P_{\text{ext}} = P_{\text{gas}} \pm dP$).
10. **b:** Liquid water is denser (smaller volume per gram) than ice, so doubling pressure shifts equilibrium toward liquid water, melting the ice.
11. **d:** Both solutions share the same concentration, so all intensive properties ($C_m$, density, concentration) stay identical; only **extensive** **Gibbs free energy** changes with total amount!
12. **c:** Intensive: **molar heat capacity, molarity, $E^\circ_{\text{cell}}$, molar mass** = **$4$**. (Volume, $\Delta G$, and moles are extensive.)
13. **a:** Internal energy $U$ is a state function, so $\Delta U_{\text{cycle}} = 0$ for **all three** cyclic paths regardless of enclosed area!
14. **d:** Free expansion of an ideal gas into vacuum ($P_B = 0$) gives $w = 0, dU = 0$ (no $\Delta T$), and hence $q = 0$. So vessel B was evacuated ($P_B = 0$)!
15. **c:** Both statements are true! During the melting plateau, heat supplies potential energy to break hydrogen bonds in ice while molecular kinetic energy (and temperature) remains constant.

---

## Topic 4.2: First Law of Thermodynamics, Work, Heat, Internal Energy, Enthalpy & Heat Capacity

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Think of a gas inside a closed cylinder as **your bank account**!
- The **bank balance** inside the cylinder is **Internal Energy ($U$)** — the sum of ALL microscopic energies (kinetic energy of molecules zooming/spinning/vibrating + potential energy of attractions and chemical bonds).
- How can your bank balance change? In ONLY two ways:
  1. **Heat ($q$)** — bank transfer by temperature difference!
     - Heat **enters** the system (absorbed, endothermic) $\to$ **$q > 0$** (money deposited into your account!).
     - Heat **leaves** the system (released, exothermic) $\to$ **$q < 0$** (money withdrawn!).
  2. **Work ($w$)** — energy moved by pushing/squeezing!
     - Work done **ON** the system (you **compress** the gas, pushing the piston inward!) $\to$ **$w > 0$** (deposit!).
     - Work done **BY** the system (the gas **expands**, pushing the piston outward!) $\to$ **$w < 0$** (withdrawal — the gas spent its own energy pushing the room air back!).
- Put both together: **New Balance $-$ Old Balance = Deposits + Withdrawals**:
  $$\Delta U = q + w$$
  *(This is the IUPAC Chemistry sign convention used in NCERT and ALL JEE Main Chemistry papers! Watch out: Physics sometimes defines $w$ with the opposite sign as $\Delta U = q - W_{\text{by}}$ — always use **$\Delta U = q + w$** in Chemistry!)*

And what is **Enthalpy ($H$)**? Most chemistry happens in **open beakers** at constant room pressure ($1\text{ atm}$). When a reaction makes gas, it has to spend a small slice of energy ($P\Delta V$) just to shove the atmosphere out of the way! So chemists invented a super handy upgraded account called **Enthalpy**: $H = U + PV$. Under constant pressure, the heat you measure on the thermometer equals **$\Delta H$** directly — zero extra $P\Delta V$ fuss!

#### Step-by-Step Concept Mechanism
1. **The First Law of Thermodynamics (Conservation of Energy):**
   - *"Energy can neither be created nor destroyed; it can only convert from one form to another. The total energy of an isolated system (or the universe) is constant."*
   - Mathematical form:
     $$\Delta U = q + w \qquad (\text{infinitesimal: } dU = \delta q + \delta w)$$
   - **Internal energy ($U$) of an ideal gas:** Depends **only on temperature ($T$)** (zero intermolecular potential energy!). So:
     $$\Delta U = n C_V \Delta T \quad (\text{true for ALL processes of an ideal gas — even non-isochoric!})$$
2. **Pressure–Volume ($P\text{–}V$) Work Formula (Every Single Case!):**
   - General definition: $w = -\int_{V_i}^{V_f} P_{\text{ext}}\,dV$.
   - Notice the **minus sign**:
     - If gas **expands** ($V_f > V_i$, $\Delta V > 0$), $w$ is **negative** (work done *by* system).
     - If gas **compresses** ($V_f < V_i$, $\Delta V < 0$), $w$ is **positive** (work done *on* system).
   - **Case A — Irreversible process (constant external pressure $P_{\text{ext}}$):**
     $$w_{\text{irr}} = -P_{\text{ext}}(V_f - V_i) = -P_{\text{ext}}\Delta V$$
   - **Case B — Free expansion (vacuum, $P_{\text{ext}} = 0$):**
     $$w = 0$$
   - **Case C — Isothermal Reversible process (ideal gas, $T$ constant, $P_{\text{ext}} = P_{\text{gas}} = nRT/V$):**
     $$w_{\text{rev}} = -\int_{V_i}^{V_f} \frac{nRT}{V}\,dV = -nRT \ln\left(\frac{V_f}{V_i}\right) = -2.303\,nRT \log_{10}\left(\frac{V_f}{V_i}\right)$$
     Since Boyle's law at constant $T$ gives $P_i V_i = P_f V_f$, we can replace $\frac{V_f}{V_i} = \frac{P_i}{P_f}$ and $nRT = P_i V_i$:
     $$w_{\text{rev}} = -2.303\,nRT \log_{10}\left(\frac{P_i}{P_f}\right) = -2.303\,P_i V_i \log_{10}\left(\frac{P_i}{P_f}\right)$$
     And because $T$ is constant for an ideal gas: **$\Delta U = 0$, $\Delta H = 0$, and $q = -w$**!
   - **Key Natural-Log Rule (No Prior Math Needed!):**
     $$\ln x = 2.303 \log_{10} x$$
     - $\log_{10}(10) = 1 \implies \ln 10 = 2.303$.
     - $\log_{10}(2) = 0.3010 \implies \ln 2 = 2.303 \times 0.3010 = 0.693$.
     - $\log_{10}(3) = 0.4771 \implies \ln 3 = 1.099$.
     - $\log_{10}(a/b) = \log_{10} a - \log_{10} b$.
     - $\log_{10}(a^b) = b\log_{10} a$.
   - **Comparing Reversible vs Irreversible Work Magnitude (Between Same $V_1$ and $V_2$):**
     - Look at the area under the $P\text{–}V$ curve!
     - **Expansion ($V_1 \to V_2$):** Gas pushes against $P_{\text{ext}} = P_2$ (low constant floor) in single-step irreversible expansion, so rectangle area is *smaller* than the full curved area: **$|w_{\text{rev, exp}}| > |w_{\text{irr, exp}}|$**.
     - **Compression ($V_2 \to V_1$):** To crush gas in one single irreversible shove, you must slam down $P_{\text{ext}} = P_1$ (high constant ceiling!), so rectangle area is *bigger* than the curved area: **$|w_{\text{irr, comp}}| > |w_{\text{rev, comp}}|$**.
     - Putting expansion and compression together (same endpoints):
       $$|w_{\text{irr, comp}}| > |w_{\text{rev, comp}}| = |w_{\text{rev, exp}}| > |w_{\text{irr, exp}}|$$
   - **Work from a $P\text{–}V$ Graph:**
     - Area under the curve = magnitude of work!
     - For a **cyclic loop** on a **$P$ (y-axis) vs $V$ (x-axis)** graph: **Clockwise** loop $\implies$ net expansion work done *by* system ($w_{\text{net}} < 0$). **Anticlockwise** loop $\implies$ $w_{\text{net}} > 0$. *(Check which axis is $P$ and which is $V$ — if $V$ is on the y-axis and $P$ on the x-axis, the sign flips!)*
3. **Adiabatic Processes ($q = 0$) — Reversible AND Irreversible:**
   - First Law gives: **$\Delta U = w$**, so **$n C_V (T_2 - T_1) = w$**!
   - **Adiabatic Expansion:** gas spends its *own* internal energy to expand ($w < 0$), so $\Delta U < 0$ and **the gas cools down ($T_2 < T_1$)**!
   - **Adiabatic Compression:** work is forced in ($w > 0$), so $\Delta U > 0$ and **the gas heats up ($T_2 > T_1$)**!
   - **For Adiabatic *Reversible* process of an ideal gas (Poisson's Equations):**
     $$PV^\gamma = \text{const}, \qquad TV^{\gamma - 1} = \text{const}, \qquad T^\gamma P^{1-\gamma} = \text{const}, \qquad \gamma = \frac{C_p}{C_V}$$
     and $w = n C_V (T_2 - T_1) = \dfrac{P_2 V_2 - P_1 V_1}{\gamma - 1}$.
   - **For Adiabatic *Irreversible* process against constant $P_{\text{ext}}$:**
     **DO NOT use $PV^\gamma = \text{const}$!** Instead equate the two expressions for $\Delta U = w$:
     $$n C_V (T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1) = -P_{\text{ext}}\left(\frac{nRT_2}{P_2} - \frac{nRT_1}{P_1}\right)$$
   - **Steepness rule:** On a $P\text{–}V$ graph, an adiabatic curve has slope $-\gamma P/V$, which is **$\gamma$ times steeper** than an isothermal curve (slope $-P/V$)!
4. **Enthalpy ($H$) and the Golden $\Delta H \leftrightarrow \Delta U$ Formula:**
   - Definition: **$H = U + PV$**. (State function, extensive!)
   - At constant pressure: $\Delta H = \Delta U + P\Delta V = q_P$! *(Heat transferred at constant pressure = $\Delta H$; heat transferred at constant volume = $\Delta U$!)*
   - For chemical reactions involving **ideal gases** (ignoring tiny volumes of solids and liquids!):
     $$P\Delta V = \Delta n_g RT \implies \boxed{\Delta H = \Delta U + \Delta n_g RT}$$
   - **CRITICAL:** What is $\Delta n_g$?
     $$\Delta n_g = (\text{total moles of **gaseous** products}) - (\text{total moles of **gaseous** reactants})$$
     *(Never count solids `(s)` or liquids `(l)` in $\Delta n_g$!)*
   - **Units check!** $\Delta H$ and $\Delta U$ are almost always in **$\text{kJ mol}^{-1}$**, while $R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$ is in **Joules**! ALWAYS divide $RT$ by **$1000$** (use $R = 8.314 \times 10^{-3}\text{ kJ K}^{-1}\text{ mol}^{-1}$) before adding to $\Delta U$ in $\text{kJ}$!
5. **Heat Capacity ($C$), Specific Heat ($c$), Molar Heat Capacity ($C_m$) & Mayer's Relation:**
   - **Heat capacity ($C$):** Heat needed to raise the temperature of the *entire object* by $1\text{ K}$ (or $1^\circ\text{C}$): $q = C\Delta T$. Units: $\text{J K}^{-1}$. *(Extensive!)*
   - **Specific heat capacity ($c$):** Heat needed to raise **$1\text{ g}$** (or $1\text{ kg}$) by $1\text{ K}$: $q = m c \Delta T$. Units: $\text{J g}^{-1}\text{ K}^{-1}$. *(Intensive! Water: $c = 4.18\text{ J g}^{-1}\text{ K}^{-1}$.)*
   - **Molar heat capacity ($C_m$):** Heat needed to raise **$1\text{ mol}$** by $1\text{ K}$: $q = n C_m \Delta T$. Units: $\text{J mol}^{-1}\text{ K}^{-1}$. *(Intensive!)*
   - **Constant volume vs constant pressure (for 1 mol ideal gas):**
     - $C_V = \left(\dfrac{\partial U}{\partial T}\right)_V \implies \Delta U = n C_V \Delta T$
     - $C_p = \left(\dfrac{\partial H}{\partial T}\right)_P \implies \Delta H = n C_p \Delta T$
     - **Mayer's Relation:** $\boxed{C_p - C_V = R}$ *(per mole! For $n$ moles: $C_{p,\text{total}} - C_{V,\text{total}} = nR$.)*
   - **Standard Ideal-Gas Values to Memorize:**
     - **Monatomic** ($\text{He, Ne, Ar}$): $C_V = \frac{3}{2}R,\; C_p = \frac{5}{2}R,\; \gamma = \frac{5}{3} = 1.67$.
     - **Diatomic / Linear** ($\text{H}_2, \text{N}_2, \text{O}_2, \text{CO}_2$): $C_V = \frac{5}{2}R,\; C_p = \frac{7}{2}R,\; \gamma = \frac{7}{5} = 1.40$.
     - **Non-linear polyatomic** ($\text{CH}_4, \text{NH}_3, \text{H}_2\text{O}$ vapor): $C_V = 3R,\; C_p = 4R,\; \gamma = \frac{4}{3} = 1.33$.
   - **Quick ratio trick at constant $P$:**
     $$\frac{\Delta U}{\Delta H} = \frac{n C_V \Delta T}{n C_p \Delta T} = \frac{C_V}{C_p} = \frac{1}{\gamma}$$
     *(For monatomic gas heated at constant $P$, $\frac{3}{5}$ = 60% of the heat raises $\Delta U$, and $\frac{2}{5}$ = 40% goes into expansion work!)*
6. **Electrical Work in a Heater / Calorimeter:**
   - Power in Watts ($1\text{ W} = 1\text{ J s}^{-1}$) $\implies q_{\text{in}} = \text{Power} \times \text{time (s)} = V I t$.
   - Heat capacity of calorimeter or gas: $C = \dfrac{q}{\Delta T}$.

#### Formulas, Reactions, Symbols & Conditions
- First Law (Chemistry IUPAC): $\Delta U = q + w$ ($q>0$: absorbed; $w>0$: work done *on* system).
- $P\text{–}V$ work (irreversible, constant $P_{\text{ext}}$): $w = -P_{\text{ext}}(V_f - V_i)$.
- $P\text{–}V$ work (isothermal reversible, ideal gas): $w = -2.303\,nRT\log_{10}\dfrac{V_f}{V_i} = -2.303\,nRT\log_{10}\dfrac{P_i}{P_f}$, $\Delta U = \Delta H = 0$, $q = -w$.
- Adiabatic ($q=0$): $\Delta U = w = nC_V(T_2 - T_1)$; reversible: $TV^{\gamma-1}=\text{const},\; PV^\gamma = \text{const},\; w = \dfrac{P_2V_2 - P_1V_1}{\gamma - 1}$.
- Enthalpy: $H = U + PV$; $\Delta H = \Delta U + \Delta n_g RT$ (ideal gas, $\Delta n_g = n_p(\text{gas}) - n_r(\text{gas})$).
- Heat capacities: $q_V = \Delta U = nC_V\Delta T$; $q_P = \Delta H = nC_p\Delta T$; $C_p - C_V = R$; $\gamma = C_p/C_V$.
- Thermodynamic partial derivatives: $\left(\dfrac{\partial U}{\partial T}\right)_V = C_V$, $\left(\dfrac{\partial H}{\partial T}\right)_P = C_p$.

#### Common Mistakes & Traps
- **Forgetting to divide $RT$ by $1000$ in $\Delta H = \Delta U + \Delta n_g RT$:** Adds $\sim 2500$ (J) to $-800$ (kJ) — instant disaster!
- **Counting solids or liquids in $\Delta n_g$:** For $\text{H}_2\text{O}(l) \to \text{H}_2\text{O}(g)$, $\Delta n_g = 1 - 0 = +1$ (NOT $0$!). For $\text{C}(s) + \text{O}_2(g) \to \text{CO}_2(g)$, $\Delta n_g = 1 - 1 = 0$.
- **Mixing up Chemistry vs Physics sign of work:** Chemistry says expansion work by gas is **$w < 0$** ($\Delta U = q + w$); if a question says *"a system does $200\text{ J}$ of work"*, plug **$w = -200\text{ J}$**!
- **Using $P_1 V_1^\gamma = P_2 V_2^\gamma$ for *irreversible* adiabatic expansion:** Never! That equation works ONLY for *reversible* adiabatic paths. For irreversible adiabatic expansion, always use $nC_V(T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1)$!
- **Using $^\circ\text{C}$ instead of Kelvin for $T$:** For $\Delta T$, $^\circ\text{C}$ and $\text{K}$ differences are identical ($20^\circ\text{C} \to 50^\circ\text{C}$ gives $\Delta T = 30\text{ K}$), **but** for standalone $T$ in $nRT$ or $T_2/T_1$, you MUST use Kelvin!

#### JEE Main Speed Shortcuts
- **Instant $RT$ Values:** At $300\text{ K}$, $RT \approx 2.5\text{ kJ mol}^{-1}$ ($8.314 \times 300 = 2494\text{ J}$)! At $298\text{ K}$, $RT \approx 2.48\text{ kJ mol}^{-1}$! At $373\text{ K}$ ($100^\circ\text{C}$), $RT \approx 3.1\text{ kJ mol}^{-1}$! Memorizing those three solves $\Delta H \leftrightarrow \Delta U$ in 5 seconds!
- **Instant Monatomic Split:** Monatomic gas heated at constant $P$ ($\gamma = 5/3$): $\Delta U = \frac{3}{5} q_P$, $w = -\frac{2}{5} q_P$.
- **Reversible Work Shortcut for $10\times$ Expansion:** $\log_{10}(10) = 1$, so $w = -2.303\,nRT$. At $300\text{ K}$ and $1\text{ mol}$, $w = -5744\text{ J} \approx -5.74\text{ kJ}$!
- **Sign Check on $\Delta H$ vs $\Delta U$:** If gas moles *increase* ($\Delta n_g > 0$), $\Delta H > \Delta U$. If gas moles *decrease* ($\Delta n_g < 0$), $\Delta H < \Delta U$ (on the number line, e.g., $-1411 < -1406$!).

#### Diagrams

<svg viewBox="0 0 680 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrAx42" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="currentColor"/>
    </marker>
    <marker id="arrIn42" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrOut42" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">First Law Bank-Account Sign Rule &amp; P–V Work Comparison</text>

  <!-- Left panel: Bank Account Sign Box -->
  <rect x="20" y="38" width="286" height="208" rx="10" fill="none" stroke="#64748B" stroke-width="1.5"/>
  <text x="163" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">IUPAC Sign Convention (ΔU = q + w)</text>

  <rect x="108" y="102" width="110" height="72" rx="10" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="2.2"/>
  <text x="163" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">SYSTEM</text>
  <text x="163" y="151" text-anchor="middle" font-size="10.5" fill="currentColor">Internal Energy U</text>

  <!-- q IN -->
  <line x1="36" y1="120" x2="104" y2="120" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrIn42)"/>
  <text x="68" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">q &gt; 0 (in)</text>
  <!-- q OUT -->
  <line x1="108" y1="156" x2="40" y2="156" stroke="#DC2626" stroke-width="2" marker-end="url(#arrOut42)"/>
  <text x="72" y="171" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">q &lt; 0 (out)</text>

  <!-- w ON -->
  <line x1="290" y1="120" x2="222" y2="120" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrIn42)"/>
  <text x="256" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">w &gt; 0 (on)</text>
  <!-- w BY -->
  <line x1="218" y1="156" x2="286" y2="156" stroke="#DC2626" stroke-width="2" marker-end="url(#arrOut42)"/>
  <text x="254" y="171" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">w &lt; 0 (by)</text>

  <text x="163" y="205" text-anchor="middle" font-size="10.2" fill="currentColor">Compression → w &gt; 0 · Expansion → w &lt; 0</text>
  <text x="163" y="224" text-anchor="middle" font-size="10.2" fill="currentColor">Endothermic → q &gt; 0 · Exothermic → q &lt; 0</text>

  <!-- Right panel: P-V Graph -->
  <rect x="326" y="38" width="334" height="208" rx="10" fill="none" stroke="#64748B" stroke-width="1.5"/>
  <text x="493" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Isothermal Expansion: |w_rev| &gt; |w_irr|</text>

  <!-- Axes -->
  <line x1="366" y1="208" x2="634" y2="208" stroke="currentColor" stroke-width="1.8" marker-end="url(#arrAx42)"/>
  <line x1="366" y1="208" x2="366" y2="74" stroke="currentColor" stroke-width="1.8" marker-end="url(#arrAx42)"/>
  <text x="352" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">P</text>
  <text x="630" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">V</text>

  <!-- Shaded area under curve (reversible) -->
  <path d="M 412 96 Q 470 156 592 174 L 592 208 L 412 208 Z" fill="#2563EB" fill-opacity="0.16"/>
  <!-- Shaded area rectangle (irreversible at P2) -->
  <rect x="412" y="174" width="180" height="34" fill="#B8860B" fill-opacity="0.24" stroke="#B8860B" stroke-width="1.4" stroke-dasharray="4,2"/>
  <!-- Curve -->
  <path d="M 412 96 Q 470 156 592 174" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <circle cx="412" cy="96" r="4" fill="#2563EB"/>
  <circle cx="592" cy="174" r="4" fill="#DC2626"/>
  <text x="412" y="222" text-anchor="middle" font-size="10" fill="currentColor">V₁</text>
  <text x="592" y="222" text-anchor="middle" font-size="10" fill="currentColor">V₂</text>
  <text x="352" y="100" text-anchor="middle" font-size="10" fill="currentColor">P₁</text>
  <text x="352" y="177" text-anchor="middle" font-size="10" fill="currentColor">P₂</text>
  <text x="498" y="138" text-anchor="middle" font-size="10.2" font-weight="700" fill="#2563EB">Extra area = rev advantage</text>
  <text x="502" y="195" text-anchor="middle" font-size="10.2" font-weight="700" fill="#B8860B">|w_irr| = P₂(V₂−V₁)</text>
  <text x="493" y="238" text-anchor="middle" font-size="9.8" fill="currentColor">Note: For compression V₂→V₁ against P₁, |w_irr,comp| &gt; |w_rev|</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Bank-Account First Law)
A gas inside a piston absorbs $450\text{ J}$ of heat from a burner and expands, doing $300\text{ J}$ of work on the surroundings. Calculate $\Delta U$.
**Solution:**
- Heat absorbed $\implies q = +450\text{ J}$.
- Work done *by* the system $\implies w = -300\text{ J}$.
- $\Delta U = q + w = (+450) + (-300) = \mathbf{+150\text{ J}}$ (internal energy increased by $150\text{ J}$!).

#### Example 2 (Absolute Beginner Foundation — Irreversible Expansion Work)
$2\text{ mol}$ of an ideal gas expand from $5\text{ L}$ to $15\text{ L}$ against a constant external pressure of $2\text{ bar}$. Find work done in Joules.
**Solution:**
- $w = -P_{\text{ext}}(V_f - V_i) = -2\text{ bar} \times (15 - 5)\text{ L} = -20\text{ L}\cdot\text{bar}$.
- Since $1\text{ L}\cdot\text{bar} = 100\text{ J}$: $w = -20 \times 100 = \mathbf{-2000\text{ J} = -2\text{ kJ}}$.

#### Example 3 (Application — Isothermal Reversible Expansion)
Calculate $w, q, \Delta U$, and $\Delta H$ when $2\text{ mol}$ of an ideal gas expand isothermally and reversibly from $10\text{ L}$ to $100\text{ L}$ at $300\text{ K}$. ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)
**Solution:**
- Because $T$ is constant for an ideal gas: **$\Delta U = 0$** and **$\Delta H = 0$**.
- $w = -2.303\,nRT\log_{10}(V_f/V_i) = -2.303 \times 2 \times 8.314 \times 300 \times \log_{10}(100/10)$.
- $\log_{10}(10) = 1 \implies w = -2.303 \times 4988.4 = \mathbf{-11488\text{ J} \approx -11.49\text{ kJ}}$.
- Since $\Delta U = 0 = q + w \implies q = -w = \mathbf{+11.49\text{ kJ}}$.

#### Example 4 (Application — Relating $\Delta H$ and $\Delta U$)
For the Haber reaction $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$ at $300\text{ K}$, $\Delta U = -87.4\text{ kJ mol}^{-1}$. Calculate $\Delta H$ (take $R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$).
**Solution:**
- Count gaseous moles: products $= 2$; reactants $= 1 + 3 = 4$.
- $\Delta n_g = 2 - 4 = -2$.
- $\Delta n_g RT = (-2) \times 8.3 \times 300\text{ J} = -4980\text{ J} = -4.98\text{ kJ}$.
- $\Delta H = \Delta U + \Delta n_g RT = -87.4 + (-4.98) = \mathbf{-92.38\text{ kJ mol}^{-1}}$.

#### Example 5 (JEE Main Level — Reversible Adiabatic Expansion Temperature Drop)
$1\text{ mol}$ of a monatomic ideal gas ($\gamma = 5/3$) at $600\text{ K}$ expands **reversibly and adiabatically** until its volume becomes **$8$ times** the initial volume. Find its final temperature $T_2$ and work done $w$. ($R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$)
**Solution:**
- For reversible adiabatic: $T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1}$.
- $\gamma - 1 = \frac{5}{3} - 1 = \frac{2}{3}$.
- $T_2 = T_1\left(\frac{V_1}{V_2}\right)^{2/3} = 600 \times \left(\frac{1}{8}\right)^{2/3} = 600 \times \left(\frac{1}{2}\right)^2 = 600 \times \frac{1}{4} = \mathbf{150\text{ K}}$.
- Work: $q = 0 \implies w = \Delta U = n C_V (T_2 - T_1) = 1 \times \frac{3}{2}(8.3) \times (150 - 600) = 12.45 \times (-450) = \mathbf{-5602.5\text{ J} \approx -5.60\text{ kJ}}$.

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Under the IUPAC Chemistry sign convention ($\Delta U = q + w$), when heat is **released** by the system and work is done **on** the system, the signs are:
   a) $q > 0,\; w > 0$
   b) $q < 0,\; w > 0$
   c) $q < 0,\; w < 0$
   d) $q > 0,\; w < 0$

2. **[Conceptual]** A gas absorbs $250\text{ J}$ of heat and expands against a constant external pressure of $1\text{ bar}$ from $2\text{ L}$ to $4\text{ L}$. What is $\Delta U$?
   a) $+50\text{ J}$
   b) $+450\text{ J}$
   c) $-50\text{ J}$
   d) $+248\text{ J}$

3. **[Conceptual]** For an **isothermal** expansion of an ideal gas, which statement is **always true**?
   a) $q = 0$
   b) $w = 0$
   c) $\Delta U = 0$ and $\Delta H = 0$
   d) $\Delta U = q$

4. **[Conceptual]** For which chemical reaction is **$\Delta H = \Delta U$**?
   a) $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$
   b) $\text{PCl}_5(g) \to \text{PCl}_3(g) + \text{Cl}_2(g)$
   c) $\text{C}(s) + \text{O}_2(g) \to \text{CO}_2(g)$
   d) $\text{H}_2\text{O}(l) \to \text{H}_2\text{O}(g)$

5. **[Conceptual]** During an **adiabatic expansion** of an ideal gas against an external pressure (non-vacuum), the temperature of the gas:
   a) Increases
   b) Decreases
   c) Remains constant
   d) First increases then returns to initial

6. **[Conceptual]** For $1\text{ mol}$ of a **diatomic** ideal gas ($\text{N}_2$), Mayer's relation gives $C_p - C_V$ equal to:
   a) $\frac{2}{5}R$
   b) $\frac{3}{2}R$
   c) $R$
   d) $2R$

7. **[Conceptual]** A **$50\text{ W}$** electric heater runs for **$40\text{ s}$** inside a rigid insulated vessel holding a gas. If temperature rises by **$4\text{ K}$**, the heat capacity $C$ of the gas is:
   a) $500\text{ J K}^{-1}$
   b) $200\text{ J K}^{-1}$
   c) $50\text{ J K}^{-1}$
   d) $8000\text{ J K}^{-1}$

8. **[Conceptual]** When $1\text{ mol}$ of a **monatomic** ideal gas is heated at **constant pressure** by absorbing $1000\text{ J}$ of heat, how much goes into raising its internal energy ($\Delta U$)?
   a) $1000\text{ J}$
   b) $600\text{ J}$
   c) $400\text{ J}$
   d) $333\text{ J}$

9. **[Conceptual]** Which equation correctly represents a **reversible adiabatic** process for an ideal gas?
   a) $PV = \text{constant}$
   b) $PV^\gamma = \text{constant}$
   c) $P/T = \text{constant}$
   d) $w = -P_{\text{ext}}(V_f - V_i)$

10. **[Conceptual]** For an ideal gas at constant temperature expanding from $V_1$ to $V_2$, which expression gives the **maximum magnitude** of expansion work?
    a) $P_{\text{ext}}(V_2 - V_1)$ with $P_{\text{ext}} = P_2$
    b) $0$ (expansion into vacuum)
    c) $nRT\ln(V_2/V_1)$ (reversible expansion)
    d) $nC_V(T_2 - T_1)$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** A cup of water at $5^\circ\text{C}$ (system) is placed in a microwave oven and heated for one minute until the water begins to boil. Which option is true?
    a) $q = +\text{ve},\; w = 0,\; \Delta U = -\text{ve}$
    b) $q = +\text{ve},\; w = -\text{ve},\; \Delta U = -\text{ve}$
    c) $q = -\text{ve},\; w = -\text{ve},\; \Delta U = -\text{ve}$
    d) $q = +\text{ve},\; w = -\text{ve},\; \Delta U = +\text{ve}$

12. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Match List-I (thermodynamic process) with List-II (magnitude in $\text{kJ}$):
    (A) Reversible isothermal expansion of $2\text{ mol}$ ideal gas from $2\text{ dm}^3$ to $20\text{ dm}^3$ at $300\text{ K}$ — (I) $4$
    (B) Irreversible isothermal expansion of $1\text{ mol}$ ideal gas from $1\text{ m}^3$ to $3\text{ m}^3$ against constant $3\text{ kPa}$ — (II) $11.5$
    (C) Adiabatic expansion of $1\text{ mol}$ ideal gas with $|\Delta T| = 320\text{ K},\; C_V = \frac{3}{2}R$ ($\Delta U$ magnitude) — (III) $6$
    (D) Constant-pressure change of $1\text{ mol}$ ideal gas with $\Delta T = 337\text{ K},\; C_p = \frac{5}{2}R$ ($\Delta H$ magnitude) — (IV) $7$
    a) A-II, B-III, C-I, D-IV
    b) A-III, B-II, C-IV, D-I
    c) A-II, B-I, C-III, D-IV
    d) A-I, B-II, C-III, D-IV

13. **[JEE Main 2026 Jan — 28 Jan Shift 1]** $20.0\text{ dm}^3$ of an ideal gas 'X' at $600\text{ K}$ and $0.5\text{ MPa}$ undergoes isothermal reversible expansion until pressure drops to $0.2\text{ MPa}$. Which option is correct? ($\log 2 = 0.3010,\; \log 5 = 0.6989$)
    a) $w = -9.1\text{ kJ},\; \Delta U = 0,\; \Delta H = 0,\; q = +9.1\text{ kJ}$
    b) $w = +4.1\text{ kJ},\; \Delta U = 0,\; \Delta H = 0,\; q = -4.1\text{ kJ}$
    c) $w = +9.1\text{ J},\; \Delta U = +9.1\text{ J},\; \Delta H = 0,\; q = 0$
    d) $w = -3.9\text{ kJ},\; \Delta U = 0,\; \Delta H = 0,\; q = +3.9\text{ kJ}$

14. **[JEE Main 2025 Apr]** Arrange the following magnitudes of work done at constant temperature between the same two volumes:
    (A) $|w_{\text{reversible}}|$ for infinite-stage expansion
    (B) $|w_{\text{irreversible}}|$ for single-stage expansion
    (C) $|w_{\text{reversible}}|$ for infinite-stage compression
    (D) $|w_{\text{irreversible}}|$ for single-stage compression
    a) A $>$ B $>$ C $>$ D
    b) D $>$ C $=$ A $>$ B
    c) C $=$ A $>$ D $>$ B
    d) A $>$ C $>$ B $>$ D

15. **[JEE Main 2024 Apr — 08 Apr Shift 2]** Standard enthalpy of vaporisation $\Delta_{\text{vap}}H^\circ$ for water is $+40.79\text{ kJ mol}^{-1}$ at $1\text{ bar}$ and $100^\circ\text{C}$. The change in internal energy ($\Delta U$) for this vaporisation under the same condition is (nearest integer, $R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$):
    a) $44\text{ kJ mol}^{-1}$
    b) $41\text{ kJ mol}^{-1}$
    c) $38\text{ kJ mol}^{-1}$
    d) $35\text{ kJ mol}^{-1}$

### Answer Key
1. b
2. a
3. c
4. c
5. b
6. c
7. a
8. b
9. b
10. c
11. d
12. a
13. a
14. b
15. c

### Step-by-Step Solutions
1. **b:** Heat released by system $\to q < 0$. Work done *on* system (compression) $\to w > 0$.
2. **a:** $w = -1\text{ bar} \times (4-2)\text{ L} = -2\text{ L}\cdot\text{bar} = -200\text{ J}$. $\Delta U = q + w = +250 + (-200) = +50\text{ J}$.
3. **c:** For an ideal gas, $U$ and $H$ depend solely on $T$. Constant $T$ ($\Delta T = 0$) gives $\Delta U = 0$ and $\Delta H = 0$.
4. **c:** For $\text{C}(s) + \text{O}_2(g) \to \text{CO}_2(g)$, $\Delta n_g = 1 - 1 = 0$, so $\Delta H = \Delta U + 0 = \Delta U$.
5. **b:** Adiabatic ($q=0$) gives $\Delta U = w < 0$ during expansion, so the gas cools ($T$ decreases).
6. **c:** Mayer's relation $C_p - C_V = R$ holds for $1\text{ mol}$ of *any* ideal gas (monatomic, diatomic, or polyatomic!).
7. **a:** $q = P \times t = 50 \times 40 = 2000\text{ J}$. Heat capacity $C = q/\Delta T = 2000/4 = 500\text{ J K}^{-1}$.
8. **b:** $\Delta U/\Delta H = C_V/C_p = \frac{3/2}{5/2} = \frac{3}{5}$, so $\Delta U = \frac{3}{5} \times 1000 = 600\text{ J}$.
9. **b:** Reversible adiabatic expansion/compression follows Poisson's equation $PV^\gamma = \text{constant}$.
10. **c:** Reversible expansion keeps $P_{\text{ext}}$ infinitesimally close to $P_{\text{gas}}$ at all points, maximizing the area under the $P\text{–}V$ curve.
11. **d:** Microwave supplies heat ($q = +\text{ve}$); hot boiling water/steam expands pushing air away ($w = -\text{ve}$); temperature rises sharply from $5^\circ\text{C}$ to $100^\circ\text{C}$ ($\Delta U = +\text{ve}$).
12. **a:** A: $2\times 8.314\times 300\times 2.303\log(10) = 11.49\text{ kJ} \approx 11.5\text{ kJ}$ (II). B: $3\text{ kPa}\times 2\text{ m}^3 = 6\text{ kJ}$ (III). C: $1\times 1.5\times 8.314\times 320 = 3.99\text{ kJ} \approx 4\text{ kJ}$ (I). D: $1\times 2.5\times 8.314\times 337 = 7.00\text{ kJ} \approx 7\text{ kJ}$ (IV). Matches **A-II, B-III, C-I, D-IV**.
13. **a:** $P_1 V_1 = (0.5\times 10^6\text{ Pa})(20\times 10^{-3}\text{ m}^3) = 10000\text{ J} = 10\text{ kJ}$. $w = -10\times 2.303\log_{10}(0.5/0.2) = -23.03\times(0.6989 - 0.3010) = -23.03\times 0.3979 = -9.16\text{ kJ} \approx -9.1\text{ kJ}$. Isothermal: $\Delta U = \Delta H = 0$, $q = -w = +9.1\text{ kJ}$.
14. **b:** Single-stage compression slams down $P_1$ (largest area, D); reversible compression and expansion share the exact same curve area (C $=$ A); single-stage expansion stays at lower floor $P_2$ (smallest area, B). Hence **D $>$ C $=$ A $>$ B**.
15. **c:** $\text{H}_2\text{O}(l) \to \text{H}_2\text{O}(g)$ has $\Delta n_g = 1 - 0 = 1$, $T = 373.15\text{ K}$. $\Delta U = \Delta H - \Delta n_g RT = 40.79 - \frac{1\times 8.3\times 373.15}{1000} = 40.79 - 3.097 = 37.69\text{ kJ mol}^{-1} \approx \mathbf{38\text{ kJ mol}^{-1}}$.

---

## Topic 4.3: Hess's Law of Constant Heat Summation & All Enthalpy Types

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Suppose you travel from **Delhi to Mumbai** by train, paying ₹2,000 for the ticket — or suppose you split the journey into **Delhi $\to$ Jaipur** (₹700) plus **Jaipur $\to$ Mumbai** (₹1,300). Notice that **$700 + 1300 = 2000$**! Your total fare change depends *only* on where you started and ended, NOT on whether you stopped at Jaipur!

That is **Hess's Law** in one sentence! Because **enthalpy ($H$)** is a **state function**, if a chemical reaction can happen in **one direct step** OR through a **chain of smaller steps**, the **total enthalpy change is identical either way!**
- That lets chemists find heat changes of *impossible-to-measure* reactions (like graphite turning into diamond, or forming benzene directly from carbon and hydrogen) simply by adding, subtracting, and reversing easy combustion reactions like algebra equations!

#### Step-by-Step Concept Mechanism
1. **Thermochemical Equations & The Three Algebra Rules:**
   A **thermochemical equation** writes the balanced reaction WITH physical states `(s), (l), (g), (aq)` and its $\Delta H$ (standard symbol $\Delta H^\circ$ means pressure $= 1\text{ bar}$ at a **specified temperature**, typically $298\text{ K}$ — *NOT* locked to $0^\circ\text{C}$!).
   - **Rule 1 (Multiply):** If you multiply a reaction by $n$, multiply $\Delta H$ by $n$ (enthalpy is extensive!).
   - **Rule 2 (Reverse):** If you flip products $\leftrightarrow$ reactants, **flip the sign** of $\Delta H$ ($-\Delta H$).
   - **Rule 3 (Add / Subtract):** Add two equations $\implies$ add their $\Delta H$ values!
   - **Standard State & Reference Elements ($\Delta_f H^\circ = 0$):** Every pure element in its **most stable physical form** at $1\text{ bar}$ and specified $T$ (usually $298\text{ K}$) is assigned **$\Delta_f H^\circ = 0$**:
     - $\text{C(graphite, s)} = 0$ *(NOT diamond!)*
     - $\text{S(rhombic, s)} = 0$ *(NOT monoclinic!)*
     - $\text{P(white, s)} = 0$ *(NCERT convention!)*
     - $\text{O}_2(g) = 0$ *(NOT $\text{O}(g)$ or $\text{O}_3(g)$!)*
     - $\text{H}_2(g) = 0,\; \text{N}_2(g) = 0,\; \text{Cl}_2(g) = 0,\; \text{Br}_2(l) = 0,\; \text{I}_2(s) = 0,\; \text{Hg}(l) = 0,\; \text{Na}(s) = 0$.
   - *Writing convention alert:* Older exams sometimes write `"A + B → C + X kJ"` (heat evolved = product side $\implies \Delta H = -X\text{ kJ}$!). Always convert `+ X kJ` on the right side to **$\Delta H = -X$** before applying Hess's law!
2. **Hess's Law of Constant Heat Summation:**
   $$\Delta_r H = \Delta H_1 + \Delta H_2 + \Delta H_3 + \dots$$
   - **Master Shortcut 1 (Using Formation Enthalpies — Products minus Reactants):**
     $$\Delta_r H^\circ = \sum \nu_p\,\Delta_f H^\circ(\text{products}) - \sum \nu_r\,\Delta_f H^\circ(\text{reactants})$$
   - **Master Shortcut 2 (Using Combustion Enthalpies — Reactants minus Products!):**
     $$\Delta_r H^\circ = \sum \nu_r\,\Delta_c H^\circ(\text{reactants}) - \sum \nu_p\,\Delta_c H^\circ(\text{products})$$
     *(Notice why combustion flips the order! Combustion breaks reactants down into $\text{CO}_2$ and $\text{H}_2\text{O}$ on the way to products.)*
   - **Master Shortcut 3 (Using Bond Enthalpies — Broken minus Formed!):**
     $$\Delta_r H^\circ \approx \sum \text{BE}(\text{bonds broken in reactants}) - \sum \text{BE}(\text{bonds formed in products})$$
     *(Works strictly for **gaseous** reactants and products! If a reactant like $\text{C(graphite, s)}$ is solid, first **sublimate/atomize** it into gas atoms!)*
3. **Complete Encyclopedia of All JEE-Syllabus Enthalpy Types:**
   - **Enthalpy of Formation ($\Delta_f H^\circ$):** Enthalpy change when **exactly $1\text{ mol}$** of a compound forms from its **constituent elements in their standard reference states**.
     - *Example:* $\text{C(graphite)} + 2\text{H}_2(g) \to \text{CH}_4(g)$.
     - *Trap:* $\text{CaO}(s) + \text{CO}_2(g) \to \text{CaCO}_3(s)$ is **NOT** $\Delta_f H^\circ(\text{CaCO}_3)$ because $\text{CaO}$ and $\text{CO}_2$ are compounds, not elements! And $\text{H}_2 + \text{Cl}_2 \to 2\text{HCl}$ gives **$2\,\Delta_f H^\circ(\text{HCl})$** (divide by $2$!).
   - **Enthalpy of Combustion ($\Delta_c H^\circ$):** Enthalpy change when **exactly $1\text{ mol}$** of a substance burns **completely** in excess $\text{O}_2$ (always **exothermic, $\Delta_c H^\circ < 0$**!).
     - Carbon $\to \text{CO}_2(g)$, Hydrogen $\to \text{H}_2\text{O}(l)$ (or $(g)$ if stated).
     - Measured inside a **bomb calorimeter** (rigid steel container $\implies$ constant volume $\implies$ measures **$\Delta U$**, then convert using $\Delta H = \Delta U + \Delta n_g RT$!).
     - *Calorimeter heat:* $q_{\text{evolved}} = C_{\text{cal}} \times \Delta T$ (divide by **moles** burned to get molar $\Delta_c U$!).
   - **Bond Dissociation Enthalpy ($\Delta_{\text{bond}}H^\circ$):** Energy **required** (always **positive, endothermic**) to break **$1\text{ mol}$** of a specific covalent bond in the **gaseous state**.
     - In polyatomic molecules like $\text{CH}_4$, breaking the 1st, 2nd, 3rd, and 4th $\text{C–H}$ bonds takes *slightly different* energies, so chemists report the **mean (average) bond enthalpy** $= \frac{1}{4}\Delta_a H^\circ(\text{CH}_4)$.
     - *Isotope note:* $\text{D–D}$ bond is slightly stronger than $\text{H–H}$ due to lower zero-point vibrational energy: $D(\text{H–H}) \approx 436\text{ kJ mol}^{-1}$ vs $D(\text{D–D}) \approx 443.4\text{ kJ mol}^{-1}$ ($E_H \approx E_D - 7.5\text{ kJ mol}^{-1}$)!
   - **Enthalpy of Atomization ($\Delta_a H^\circ$):** Enthalpy change on breaking **$1\text{ mol}$** of bonds completely into **gaseous atoms**.
     - For $\text{H}_2(g) \to 2\text{H}(g)$: $\Delta_a H^\circ = \text{BE}(\text{H–H}) = 2\,\Delta_f H^\circ(\text{H}, g)$.
     - For a solid metal like $\text{Na}(s) \to \text{Na}(g)$: $\Delta_a H^\circ = \Delta_{\text{sub}}H^\circ(\text{Na})$.
     - For $\text{CH}_4(g) \to \text{C}(g) + 4\text{H}(g)$: $\Delta_a H^\circ = 4 \times \text{BE}(\text{C–H})$.
     - For $\text{C}_2\text{H}_6(g) \to 2\text{C}(g) + 6\text{H}(g)$: $\Delta_a H^\circ = \text{BE}(\text{C–C}) + 6 \times \text{BE}(\text{C–H})$.
   - **Phase Transition Enthalpies (Always per $1\text{ mol}$!):**
     - **Fusion ($\Delta_{\text{fus}}H^\circ$):** Solid $\to$ Liquid (endothermic, $>0$). Freezing = $-\Delta_{\text{fus}}H^\circ$.
     - **Vaporization ($\Delta_{\text{vap}}H^\circ$):** Liquid $\to$ Gas (endothermic, $>0$). Condensation = $-\Delta_{\text{vap}}H^\circ$.
     - **Sublimation ($\Delta_{\text{sub}}H^\circ$):** Solid $\to$ Gas directly (endothermic, $>0$).
     - **Hess's Law Link:** $\boxed{\Delta_{\text{sub}}H^\circ = \Delta_{\text{fus}}H^\circ + \Delta_{\text{vap}}H^\circ}$ (at the same temperature!).
   - **Ionization Enthalpy ($\Delta_i H^\circ$ or IE):** Energy required to remove $1\text{ mol}$ of outermost electrons from isolated **gaseous** atoms ($\text{M}(g) \to \text{M}^+(g) + e^-$; always $>0$).
   - **Electron Gain Enthalpy ($\Delta_{eg}H^\circ$):** Enthalpy change when $1\text{ mol}$ of electrons attaches to isolated **gaseous** atoms ($\text{X}(g) + e^- \to \text{X}^-(g)$; usually negative for halogens!).
   - **Lattice Enthalpy ($\Delta_{\text{lattice}}H^\circ$ or $U$) & Born–Haber Cycle:**
     - Watch the sign convention carefully!
       - **Lattice dissociation:** $\text{MX}(s) \to \text{M}^+(g) + \text{X}^-(g)$ ($\Delta H = +U_{\text{diss}} > 0$).
       - **Lattice formation:** $\text{M}^+(g) + \text{X}^-(g) \to \text{MX}(s)$ ($\Delta H = -U_{\text{diss}} < 0$).
     - **Born–Haber Equation for $\text{MX}(s)$** (e.g., $\text{NaCl, KCl, LiF}$):
       $$\Delta_f H^\circ(\text{MX}) = \Delta_{\text{sub}}H^\circ(\text{M}) + \text{IE}_1(\text{M}) + \frac{1}{2}D(\text{X–X}) + \Delta_{eg}H^\circ(\text{X}) - U_{\text{diss}}$$
       *(For $\text{MgCl}_2(s)$: add $\text{IE}_1 + \text{IE}_2$ and use full $1 \times D(\text{Cl–Cl})$ because there are $2$ Cl atoms!)*
   - **Enthalpy of Hydration ($\Delta_{\text{hyd}}H^\circ$):** Energy **released** (always **negative, exothermic!**) when $1\text{ mol}$ of **gaseous** ions gets surrounded by water molecules: $\text{M}^+(g) + \text{aq} \to \text{M}^+(aq)$. *(Also describes hydration of an anhydrous salt: $\text{CuSO}_4(s) + 5\text{H}_2\text{O}(l) \to \text{CuSO}_4\cdot 5\text{H}_2\text{O}(s)$!)*
   - **Enthalpy of Solution ($\Delta_{\text{sol}}H^\circ$):** Enthalpy change when $1\text{ mol}$ of substance dissolves in a specified (often infinite) amount of solvent!
     - **Master Link (Ionic Crystal):**
       $$\boxed{\Delta_{\text{sol}}H^\circ = \Delta_{\text{lattice}}H^\circ_{\text{diss}} + \Delta_{\text{hyd}}H^\circ}$$
       *(Breaks crystal apart $= +U_{\text{diss}}$; wraps ions in water $= \Delta_{\text{hyd}}H_{\text{cation}} + \Delta_{\text{hyd}}H_{\text{anion}} < 0$!)*
     - If $|\Delta_{\text{hyd}}H| > U_{\text{diss}}$, dissolving is **exothermic** ($\Delta_{\text{sol}}H < 0$, e.g., anhydrous $\text{CuSO}_4$ warms the water!). If $|\Delta_{\text{hyd}}H| < U_{\text{diss}}$, dissolving is **endothermic** ($\Delta_{\text{sol}}H > 0$, e.g., $\text{NH}_4\text{Cl}$ cools the water!).
     - **Enthalpy of Dilution:** Heat change when extra solvent is added to an already-made solution. Depends on solvent amount! Example: $\text{HCl}(g)$ in $10\text{ H}_2\text{O}$ ($\Delta H_1 = -69.01$) vs $40\text{ H}_2\text{O}$ ($\Delta H_2 = -72.79$) $\implies \Delta_{\text{dil}}H = \Delta H_2 - \Delta H_1 = -3.78\text{ kJ mol}^{-1}$.
   - **Enthalpy of Neutralization ($\Delta_{\text{neut}}H^\circ$):** Heat released when **$1\text{ mol}$ of $\text{H}^+(aq)$** neutralizes **$1\text{ mol}$ of $\text{OH}^-(aq)$** to form **$1\text{ mol}$ of $\text{H}_2\text{O}(l)$**.
     - For **ANY strong acid + strong base** (dilute): **$\Delta_{\text{neut}}H^\circ \approx -57.1\text{ kJ mol}^{-1}$** ($-13.7\text{ kcal mol}^{-1}$) — always constant because the net reaction is simply $\text{H}^+(aq) + \text{OH}^-(aq) \to \text{H}_2\text{O}(l)$!
     - If **either acid or base is weak** (e.g., $\text{CH}_3\text{COOH}, \text{NH}_4\text{OH}$), some heat is used up to ionize the weak electrolyte, so **magnitude $< 57.1\text{ kJ mol}^{-1}$** (e.g., $-55.2\text{ kJ mol}^{-1}$)! *(Exception: $\text{HF}$ releases $\approx -68.6\text{ kJ mol}^{-1}$ because tiny $\text{F}^-$ has huge hydration enthalpy!)*
     - **Calorimetry temperature rise:** $\Delta T = \dfrac{n_{\text{lim}} \times 57.1 \times 1000}{m_{\text{total}} \times c}$ (where $n_{\text{lim}}$ is the **limiting moles** of $\text{H}^+$ or $\text{OH}^-$!).
   - **Enthalpy of Cooling/Heating Across Phase Changes:** Break the journey into pieces (cool liquid $\to$ freeze $\to$ cool solid), remembering $\Delta H = n C_p \Delta T$ (in **J**!) vs $\Delta_{\text{fus}}H$ (often in **kJ** — multiply by $1000$!).

#### Formulas, Reactions, Symbols & Conditions
- Formation shortcut: $\Delta_r H^\circ = \sum \nu_p \Delta_f H^\circ(P) - \sum \nu_r \Delta_f H^\circ(R)$.
- Combustion shortcut: $\Delta_r H^\circ = \sum \nu_r \Delta_c H^\circ(R) - \sum \nu_p \Delta_c H^\circ(P)$.
- Bond enthalpy shortcut (gases only!): $\Delta_r H^\circ \approx \sum \text{BE}(\text{broken}) - \sum \text{BE}(\text{formed})$.
- Phase link: $\Delta_{\text{sub}}H^\circ = \Delta_{\text{fus}}H^\circ + \Delta_{\text{vap}}H^\circ$.
- Solution link: $\Delta_{\text{sol}}H^\circ = U_{\text{diss}} + \Delta_{\text{hyd}}H^\circ(\text{cation}) + \Delta_{\text{hyd}}H^\circ(\text{anion})$.
- Anhydrous-to-hydrated salt link: $\Delta_{\text{sol}}H(\text{anhydrous}) = \Delta_{\text{hyd}}H(\text{salt}) + \Delta_{\text{sol}}H(\text{hydrate})$.
- Born–Haber ($\text{MX}$): $\Delta_f H^\circ = \Delta_{\text{sub}}H + \text{IE} + \frac{1}{2}D(\text{X}_2) + \Delta_{eg}H - U_{\text{diss}}$.
- Neutralization temperature rise: $q_{\text{released}} = n_{\text{lim}} \times |\Delta_{\text{neut}}H| = m_{\text{total}} c \Delta T$.
- Bomb calorimeter: $q_V = -C_{\text{cal}}\Delta T$; $\Delta_c U = \dfrac{q_V}{n_{\text{burned}}}$; $\Delta_c H = \Delta_c U + \Delta n_g RT$.

#### Common Mistakes & Traps
- **Reversing Products $-$ Reactants vs Reactants $-$ Products:** Memorize **`F-P-R`** (**F**ormation: **P**roducts minus **R**eactants), **`C-R-P`** (**C**ombustion: **R**eactants minus **P**roducts), **`B-B-F`** (**B**onds: **B**roken minus **F**ormed)!
- **Forgetting $\Delta_{\text{sub}}H(\text{C, graphite})$ when using bond enthalpies for formation:** Carbon starts as a **solid** (`graphite`), NOT gaseous `C(g)`! To form $\text{CH}_4$ or $\text{C}_2\text{H}_4$, you MUST add $\Delta_{\text{sub}}H(\text{C})$ for every carbon atom!
- **Mixing J and kJ in cooling + freezing sums:** $C_p$ is usually in $\text{J mol}^{-1}\text{ K}^{-1}$ while $\Delta_{\text{fus}}H$ is in $\text{kJ mol}^{-1}$ — convert $\text{kJ} \to \text{J}$ by multiplying by $1000$!
- **Forgetting $\frac{1}{2}$ in $\frac{1}{2}D(\text{X}_2)$ in Born–Haber:** $1\text{ mol}$ of $\text{LiF}$ needs only $1\text{ mol}$ of $\text{F}$ atoms, coming from $\frac{1}{2}\text{ mol}$ of $\text{F}_2$!
- **Confusing heat of lattice *formation* ($-z$) vs lattice *dissociation* ($+z$):** In $\Delta_{\text{sol}}H = U_{\text{diss}} + \Delta_{\text{hyd}}H$, lattice **dissociation** enters as **positive**! If a question states *"lattice energy is $-z$"*, then dissociation is **$+z$**, giving $\Delta_{\text{sol}}H = z + (-x) + (-y) = z - (x+y)$!
- **Writing $\Delta_f H^\circ(\text{O}, g) = 0$:** False! The standard elemental form of oxygen is diatomic **$\text{O}_2(g)$**, NOT monatomic $\text{O}(g)$!

#### JEE Main Speed Shortcuts
- **Three Mnemonic Trios (Unbreakable!):**
  - **Formation:** **P $-$ R** (Products minus Reactants)
  - **Combustion:** **R $-$ P** (Reactants minus Products)
  - **Bond Energy:** **B $-$ F** (Broken minus Formed)
- **Hydration of Anhydrous Salt (3-Second Formula):** $\Delta_{\text{hyd}}H = \Delta_{\text{sol}}H(\text{anhydrous}) - \Delta_{\text{sol}}H(\text{hydrate})$. *(For $\text{CuSO}_4$: $-70 - (+12) = -82\text{ kJ mol}^{-1}$!)*
- **Neutralization Ratio Shortcut:** Same volume and molarity of $\text{HCl}$ (monobasic, $1\,\text{H}^+$) vs $\text{H}_2\text{SO}_4$ (dibasic, $2\,\text{H}^+$) with excess $\text{NaOH}$ gives exact ratio $y/x = 2$!
- **C–C Bond from Atomization of $\text{CH}_4$ and $\text{C}_2\text{H}_6$:** $\text{BE}(\text{C–H}) = x/4$, so $\text{BE}(\text{C–C}) = y - 6(x/4) = \frac{4y - 6x}{4}$!

#### Diagrams

<svg viewBox="0 0 680 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrB43" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrR43" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#DC2626"/>
    </marker>
    <marker id="arrG43" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Hess's Law in Action: Born–Haber Cycle for MX(s)</text>

  <!-- Step boxes -->
  <!-- Bottom Left: Elements -->
  <rect x="34" y="182" width="196" height="44" rx="8" fill="#64748B" fill-opacity="0.14" stroke="currentColor" stroke-width="1.8"/>
  <text x="132" y="201" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">M(s) + ½ X₂(g)</text>
  <text x="132" y="217" text-anchor="middle" font-size="9.5" fill="currentColor">Standard Elements</text>

  <!-- Bottom Right: Crystal -->
  <rect x="446" y="182" width="196" height="44" rx="8" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="2"/>
  <text x="544" y="201" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">M⁺X⁻(s) crystal</text>
  <text x="544" y="217" text-anchor="middle" font-size="9.5" fill="currentColor">Stable Ionic Solid</text>

  <!-- Direct path arrow -->
  <line x1="234" y1="204" x2="440" y2="204" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arrG43)"/>
  <text x="338" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">Direct: Δf H°(MX)</text>
  <text x="338" y="220" text-anchor="middle" font-size="9.8" fill="currentColor">(usually negative / exothermic)</text>

  <!-- Mid Left: M(g) + ½ X₂(g) -->
  <rect x="34" y="106" width="196" height="40" rx="8" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.6"/>
  <text x="132" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">M(g) + ½ X₂(g)</text>
  <line x1="132" y1="180" x2="132" y2="151" stroke="#DC2626" stroke-width="2" marker-end="url(#arrR43)"/>
  <text x="80" y="169" text-anchor="middle" font-size="9.8" font-weight="700" fill="#DC2626">+Δsub H(M)</text>

  <!-- Top Left: M⁺(g) + e⁻ + X(g) -->
  <rect x="34" y="38" width="212" height="40" rx="8" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.6"/>
  <text x="140" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">M⁺(g) + e⁻ + X(g)</text>
  <line x1="132" y1="104" x2="132" y2="83" stroke="#DC2626" stroke-width="2" marker-end="url(#arrR43)"/>
  <text x="72" y="96" text-anchor="middle" font-size="9.4" font-weight="700" fill="#DC2626">+IE + ½D(X₂)</text>

  <!-- Top Right: M⁺(g) + X⁻(g) -->
  <rect x="438" y="38" width="204" height="40" rx="8" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.8"/>
  <text x="540" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563EB">M⁺(g) + X⁻(g)</text>
  <line x1="250" y1="58" x2="432" y2="58" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrB43)"/>
  <text x="341" y="50" text-anchor="middle" font-size="10.2" font-weight="700" fill="#2563EB">Δeg H(X) (usually −ve)</text>

  <!-- Down Right: Lattice formation -->
  <line x1="544" y1="80" x2="544" y2="177" stroke="#2563EB" stroke-width="2.4" marker-end="url(#arrB43)"/>
  <text x="610" y="124" text-anchor="middle" font-size="10.2" font-weight="700" fill="#2563EB">−U_lattice</text>
  <text x="610" y="139" text-anchor="middle" font-size="9.4" fill="currentColor">(formation, −ve)</text>

  <!-- Bottom equation bar -->
  <text x="340" y="250" text-anchor="middle" font-size="11" font-weight="700" fill="#B8860B">Hess's Law: Δf H°(MX) = Δsub H(M) + IE(M) + ½D(X₂) + Δeg H(X) − U_diss</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Reversing and Scaling Equations)
Given: (1) $\text{C(s)} + \text{O}_2(g) \to \text{CO}_2(g),\; \Delta H = -393.5\text{ kJ mol}^{-1}$; (2) $\text{CO}(g) + \frac{1}{2}\text{O}_2(g) \to \text{CO}_2(g),\; \Delta H = -283.0\text{ kJ mol}^{-1}$. Find $\Delta_f H^\circ(\text{CO}, g)$.
**Solution:**
- Target: $\text{C(s)} + \frac{1}{2}\text{O}_2(g) \to \text{CO}(g)$.
- Keep (1), **reverse (2)** ($\Delta H = +283.0\text{ kJ}$), and add!
- $\text{CO}_2$ cancels; $\frac{1}{2}\text{O}_2$ cancels, leaving $\text{C(s)} + \frac{1}{2}\text{O}_2(g) \to \text{CO}(g)$.
- $\Delta_f H^\circ(\text{CO}) = -393.5 + 283.0 = \mathbf{-110.5\text{ kJ mol}^{-1}}$.

#### Example 2 (Absolute Beginner Foundation — Sublimation from Fusion & Vaporization)
For solid iodine, $\Delta_{\text{fus}}H = 15.6\text{ kJ mol}^{-1}$ and $\Delta_{\text{vap}}H = 41.8\text{ kJ mol}^{-1}$. Find $\Delta_{\text{sub}}H$.
**Solution:**
- By Hess's Law: $\Delta_{\text{sub}}H = \Delta_{\text{fus}}H + \Delta_{\text{vap}}H = 15.6 + 41.8 = \mathbf{57.4\text{ kJ mol}^{-1}}$.

#### Example 3 (Application — Bomb Calorimetry Combustion)
When $0.5\text{ mol}$ of liquid benzene burns in excess $\text{O}_2$ inside a bomb calorimeter (constant $V$) at $300\text{ K}$, $1632\text{ kJ}$ of heat is released. Find $\Delta_c H$ per mole of benzene ($\text{C}_6\text{H}_6(l) + \frac{15}{2}\text{O}_2(g) \to 6\text{CO}_2(g) + 3\text{H}_2\text{O}(l)$). ($R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$)
**Solution:**
- Per $1\text{ mol}$ benzene: $\Delta_c U = \frac{-1632}{0.5} = -3264\text{ kJ mol}^{-1}$.
- $\Delta n_g = 6 - \frac{15}{2} = -1.5$.
- $\Delta_c H = \Delta_c U + \Delta n_g RT = -3264 + \frac{(-1.5)(8.3)(300)}{1000} = -3264 - 3.74 = \mathbf{-3267.7\text{ kJ mol}^{-1}}$.

#### Example 4 (Application — Enthalpy of Solution vs Lattice & Hydration)
Lattice dissociation enthalpy of $\text{NaCl}(s)$ is $+788\text{ kJ mol}^{-1}$, and hydration enthalpies of $\text{Na}^+(g)$ and $\text{Cl}^-(g)$ are $-406$ and $-378\text{ kJ mol}^{-1}$. Calculate $\Delta_{\text{sol}}H$ of $\text{NaCl}$.
**Solution:**
- $\Delta_{\text{sol}}H = U_{\text{diss}} + \Delta_{\text{hyd}}H(\text{Na}^+) + \Delta_{\text{hyd}}H(\text{Cl}^-)$.
- $\Delta_{\text{sol}}H = +788 + (-406) + (-378) = 788 - 784 = \mathbf{+4\text{ kJ mol}^{-1}}$ (slightly endothermic — dissolving table salt cools water slightly!).

#### Example 5 (JEE Main Level — Mean Bond Enthalpy from Formation & Sublimation)
Given $\Delta_f H^\circ(\text{CH}_4, g) = -75\text{ kJ mol}^{-1}$, $\Delta_{\text{sub}}H^\circ(\text{C, graphite}) = +715\text{ kJ mol}^{-1}$, and $D(\text{H–H}) = +436\text{ kJ mol}^{-1}$. Find the average $\text{C–H}$ bond enthalpy.
**Solution:**
- Formation reaction: $\text{C(graphite)} + 2\text{H}_2(g) \to \text{CH}_4(g)$, $\Delta H = -75$.
- Energy to break reactants into gaseous atoms: $\Delta_{\text{sub}}H(\text{C}) + 2D(\text{H–H}) = 715 + 2(436) = +1587\text{ kJ}$.
- Bonds formed: $4\text{ C–H}$ bonds $\implies -4\,\text{BE}(\text{C–H})$.
- Hess's Law: $-75 = 1587 - 4\,\text{BE}(\text{C–H}) \implies 4\,\text{BE}(\text{C–H}) = 1587 + 75 = 1662$.
- $\text{BE}(\text{C–H}) = \frac{1662}{4} = \mathbf{415.5\text{ kJ mol}^{-1}}$.

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Hess's Law works strictly because **enthalpy ($H$)** is a/an:
   a) Intensive property
   b) Path function
   c) State function
   d) Adiabatic variable

2. **[Conceptual]** Which species has standard enthalpy of formation **$\Delta_f H^\circ = 0$** at $298\text{ K}$ and $1\text{ bar}$?
   a) $\text{C(diamond)}$
   b) $\text{O}(g)$
   c) $\text{Br}_2(l)$
   d) $\text{O}_3(g)$

3. **[Conceptual]** When estimating $\Delta_r H^\circ$ from **enthalpies of combustion** of reactants and products, the correct formula is:
   a) $\sum \Delta_c H^\circ(\text{products}) - \sum \Delta_c H^\circ(\text{reactants})$
   b) $\sum \Delta_c H^\circ(\text{reactants}) - \sum \Delta_c H^\circ(\text{products})$
   c) $\sum \Delta_c H^\circ(\text{reactants}) + \sum \Delta_c H^\circ(\text{products})$
   d) $\frac{1}{2}\sum \Delta_c H^\circ(\text{products})$

4. **[Conceptual]** Which relation correctly links the three phase-transition enthalpies at the same temperature?
   a) $\Delta_{\text{vap}}H = \Delta_{\text{fus}}H + \Delta_{\text{sub}}H$
   b) $\Delta_{\text{sub}}H = \Delta_{\text{fus}}H + \Delta_{\text{vap}}H$
   c) $\Delta_{\text{fus}}H = \Delta_{\text{sub}}H + \Delta_{\text{vap}}H$
   d) $\Delta_{\text{sub}}H = \Delta_{\text{vap}}H - \Delta_{\text{fus}}H$

5. **[Conceptual]** A **bomb calorimeter** measures heat of combustion directly at:
   a) Constant pressure ($\Delta H$)
   b) Constant volume ($\Delta U$)
   c) Constant temperature ($\Delta T = 0$)
   d) Constant entropy ($\Delta S = 0$)

6. **[Conceptual]** The enthalpy of neutralization of a **weak acid** ($\text{CH}_3\text{COOH}$) with a strong base ($\text{NaOH}$) has magnitude:
   a) Equal to $57.1\text{ kJ mol}^{-1}$
   b) Less than $57.1\text{ kJ mol}^{-1}$
   c) Double $57.1\text{ kJ mol}^{-1}$
   d) Strictly zero

7. **[Conceptual]** If lattice dissociation enthalpy of solid AB is $+750\text{ kJ mol}^{-1}$ and total hydration enthalpy of $\text{A}^+(g) + \text{B}^-(g)$ is $-780\text{ kJ mol}^{-1}$, then $\Delta_{\text{sol}}H^\circ(\text{AB})$ is:
   a) $-30\text{ kJ mol}^{-1}$ (exothermic)
   b) $+30\text{ kJ mol}^{-1}$ (endothermic)
   c) $-1530\text{ kJ mol}^{-1}$
   d) $+1530\text{ kJ mol}^{-1}$

8. **[Conceptual]** Given the bond dissociation reaction $\text{H}_2(g) \to 2\text{H}(g)$ with $\Delta H^\circ = +436\text{ kJ mol}^{-1}$, what is the standard enthalpy of formation $\Delta_f H^\circ(\text{H}, g)$?
   a) $+436\text{ kJ mol}^{-1}$
   b) $-436\text{ kJ mol}^{-1}$
   c) $+218\text{ kJ mol}^{-1}$
   d) $-218\text{ kJ mol}^{-1}$

9. **[Conceptual]** Which of the following processes is **exothermic** ($\Delta H < 0$)?
   a) $\text{I}_2(g) \to 2\text{I}(g)$
   b) $\text{H}_2\text{O}(l) \to \text{H}_2\text{O}(g)$
   c) $\text{NH}_4\text{Cl}(s) + \text{aq} \to \text{NH}_4^+(aq) + \text{Cl}^-(aq)$
   d) $\text{C(s)} + \text{O}_2(g) \to \text{CO}_2(g)$

10. **[Conceptual]** For a reaction with bond-breaking energy $+1200\text{ kJ}$ and bond-forming energy $-1450\text{ kJ}$, the reaction enthalpy $\Delta_r H^\circ$ is:
    a) $+250\text{ kJ}$
    b) $-250\text{ kJ}$
    c) $+2650\text{ kJ}$
    d) $-2650\text{ kJ}$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Given: $\Delta_f H^\circ(\text{CH}_4, g) = -X\text{ kJ mol}^{-1}$, enthalpy of sublimation of graphite $= Y\text{ kJ mol}^{-1}$, and dissociation enthalpy of $\text{H}_2(g) = Z\text{ kJ mol}^{-1}$. The bond enthalpy of the $\text{C–H}$ bond is:
    a) $\dfrac{-X + Y}{4} + Z$
    b) $\dfrac{X + Y}{4} + 4Z$
    c) $\dfrac{X + Y}{4} + \dfrac{Z}{2}$
    d) $X + Y + Z$

12. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Given: $\Delta_{\text{sub}}H(\text{Li}) = 155$, $D(\text{F}_2) = 150$, $\text{IE}_1(\text{Li}) = 520$, $\Delta_{eg}H(\text{F}) = -313$, and $\Delta_f H^\circ(\text{LiF}) = -594\text{ kJ mol}^{-1}$. The magnitude of lattice enthalpy of $\text{LiF}$ is:
    a) $1031\text{ kJ mol}^{-1}$
    b) $1106\text{ kJ mol}^{-1}$
    c) $956\text{ kJ mol}^{-1}$
    d) $157\text{ kJ mol}^{-1}$

13. **[JEE Main 2025 Apr]** The hydration energies of $\text{K}^+$ and $\text{Cl}^-$ are $-x$ and $-y\text{ kJ mol}^{-1}$ respectively. If the lattice energy (formation) of $\text{KCl}$ is $-z\text{ kJ mol}^{-1}$, then the heat of solution of $\text{KCl}$ is:
    a) $+x - y - z$
    b) $x + y + z$
    c) $z - (x + y)$
    d) $-z - (x + y)$

14. **[JEE Main 2025 Apr]** Choose the **correct** statement regarding standard states and standard enthalpy of formation:
    a) The term 'standard state' implies that the temperature is $0^\circ\text{C}$
    b) The standard state of a pure gas is the pure gas at $1\text{ bar}$ and $273\text{ K}$ only
    c) $\Delta_f H^\circ$ is zero for $\text{O}(g)$
    d) $\Delta_f H^\circ$ is zero for $\text{O}_2(g)$

15. **[JEE Main 2025 Apr]** Total enthalpy change for freezing $1\text{ mol}$ of liquid water at $10^\circ\text{C}$ to ice at $-10^\circ\text{C}$ is: (Given: $\Delta_{\text{fus}}H = x\text{ kJ mol}^{-1}$, $C_p[\text{H}_2\text{O}(l)] = y\text{ J mol}^{-1}\text{ K}^{-1}$, $C_p[\text{H}_2\text{O}(s)] = z\text{ J mol}^{-1}\text{ K}^{-1}$)
    a) $(-x - 10y - 10z)\text{ J}$
    b) $-10(100x + y + z)\text{ J}$
    c) $+10(100x + y + z)\text{ J}$
    d) $(x - 10y - 10z)\text{ J}$

### Answer Key
1. c
2. c
3. b
4. b
5. b
6. b
7. a
8. c
9. d
10. b
11. c
12. a
13. c
14. d
15. b

### Step-by-Step Solutions
1. **c:** Because enthalpy is a state function, total $\Delta H$ depends only on initial and final states, not intermediate steps.
2. **c:** Bromine's most stable form at $298\text{ K}, 1\text{ bar}$ is liquid **$\text{Br}_2(l)$** ($\Delta_f H^\circ = 0$). Carbon reference is graphite, oxygen is $\text{O}_2(g)$.
3. **b:** Combustion enthalpies use **Reactants minus Products**: $\sum \nu_r \Delta_c H^\circ(R) - \sum \nu_p \Delta_c H^\circ(P)$.
4. **b:** Solid $\to$ liquid ($\Delta_{\text{fus}}H$) followed by liquid $\to$ gas ($\Delta_{\text{vap}}H$) equals solid $\to$ gas ($\Delta_{\text{sub}}H$).
5. **b:** Rigid steel walls lock the volume constant ($\Delta V = 0$), so $q_V = \Delta U$.
6. **b:** Part of the $57.1\text{ kJ mol}^{-1}$ heat is consumed to ionize the weak acid ($\text{CH}_3\text{COOH}$), reducing the heat released below $57.1\text{ kJ mol}^{-1}$.
7. **a:** $\Delta_{\text{sol}}H^\circ = +750 + (-780) = -30\text{ kJ mol}^{-1}$ (exothermic).
8. **c:** Forming $1\text{ mol}$ of $\text{H}(g)$ comes from $\frac{1}{2}\text{ mol }\text{H}_2(g)$, so $\Delta_f H^\circ(\text{H}, g) = \frac{+436}{2} = +218\text{ kJ mol}^{-1}$.
9. **d:** Combustion of carbon releases large heat ($\Delta H \approx -393.5\text{ kJ mol}^{-1}$). Dissociation, boiling, and $\text{NH}_4\text{Cl}$ dissolution are all endothermic!
10. **b:** $\Delta_r H^\circ = +1200 - 1450 = -250\text{ kJ}$.
11. **c:** For $\text{C(graphite)} + 2\text{H}_2(g) \to \text{CH}_4(g)$: $-X = Y + 2Z - 4\,\text{BE}(\text{C–H}) \implies 4\,\text{BE}(\text{C–H}) = X + Y + 2Z \implies \text{BE}(\text{C–H}) = \dfrac{X + Y}{4} + \dfrac{Z}{2}$.
12. **a:** $-594 = 155 + 520 + \frac{1}{2}(150) + (-313) - U_{\text{diss}} = 155 + 520 + 75 - 313 - U_{\text{diss}} = 437 - U_{\text{diss}} \implies U_{\text{diss}} = 437 + 594 = \mathbf{1031\text{ kJ mol}^{-1}}$.
13. **c:** Breaking the $\text{KCl}$ lattice requires $+z$; hydrating $\text{K}^+$ and $\text{Cl}^-$ releases $-x - y$. Total $\Delta_{\text{sol}}H = z - x - y = \mathbf{z - (x + y)}$.
14. **d:** Standard state means **$1\text{ bar}$ pressure** at a specified temperature (not necessarily $0^\circ\text{C}$). Pure elemental reference form of oxygen is **$\text{O}_2(g)$**, so $\Delta_f H^\circ(\text{O}_2, g) = 0$.
15. **b:** Step 1 (cool liquid $10 \to 0^\circ\text{C}$): $1\times y \times (0 - 10) = -10y\text{ J}$. Step 2 (freeze at $0^\circ\text{C}$): $-x\text{ kJ} = -1000x\text{ J}$. Step 3 (cool ice $0 \to -10^\circ\text{C}$): $1\times z \times (-10 - 0) = -10z\text{ J}$. Total $= -1000x - 10y - 10z = \mathbf{-10(100x + y + z)\text{ J}}$.

---

## Topic 4.4: Entropy, Second Law of Thermodynamics & Spontaneity ($\Delta S_{\text{univ}}$ and $\Delta G$)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Suppose you drop an ice cube into warm water on your table. It melts *all by itself* (**spontaneous**!). Has anyone ever seen lukewarm water spontaneously freeze back into a neat ice cube in a hot room? **NO!** Yet the **First Law of Thermodynamics** (energy conservation) would be perfectly happy with either direction!

Why does nature have a **one-way arrow of time**? Because of **Entropy ($S$)** — a measure of **disorder, randomness, or the number of ways energy and particles can spread out**!
- Think of your bedroom: clean bed + books stacked neatly = **low entropy** (few ways to arrange it). Clothes scattered, books everywhere = **high entropy** (millions of ways to arrange it!). Without effort, rooms naturally go toward **higher disorder** ($\Delta S > 0$)!
- **Entropy in chemistry:**
  - **Solid** (locked in rigid 3D lattice) $\implies$ **lowest entropy**.
  - **Liquid** (molecules slide freely) $\implies$ **medium entropy**.
  - **Gas** (molecules zip everywhere!) $\implies$ **HUGE entropy!**
  $$S_{\text{solid}} \ll S_{\text{liquid}} \ll S_{\text{gas}}$$

Now imagine one more catch: freezing water into ice *lowers* the water's own entropy ($\Delta S_{\text{sys}} < 0$), yet at $-10^\circ\text{C}$ water **does** freeze on its own! Why? Because freezing **releases heat** into the cold room, boosting the room's entropy ($\Delta S_{\text{surr}}$) *even more* than the water lost! To check spontaneity accurately, you must add **both** — **$\Delta S_{\text{total}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} > 0$** — OR use Josiah Willard Gibbs's genius shortcut (**$\Delta G = \Delta H - T\Delta S < 0$**), which puts *both* system and surroundings inside ONE single system equation!

#### Step-by-Step Concept Mechanism
1. **Entropy ($S$) — State Function & Extensive Property:**
   - Mathematical definition (for heat added **reversibly** at absolute temperature $T$ in **Kelvin**!):
     $$\Delta S = \frac{q_{\text{rev}}}{T} \qquad \left(\text{Units: } \text{J K}^{-1}\text{ mol}^{-1}\right)$$
   - **Intuition for dividing by $T$:** Dropping a loud firecracker in a quiet library creates huge extra disorder; dropping the same firecracker at a noisy rock concert barely changes anything! Likewise, adding $100\text{ J}$ of heat to a **cold** object (low $T$) creates a **much bigger $\Delta S$** than adding $100\text{ J}$ to a **hot** object (high $T$)!
   - **Quick Sign Checklist for $\Delta S_{\text{sys}}$ (NO math needed!):**
     - **Increases ($\Delta S > 0$):** Melting (fusion), boiling (vaporization), sublimation, expanding a gas, heating any substance, dissolving an ionic salt ($\text{NaCl}(s) \to \text{Na}^+(aq) + \text{Cl}^-(aq)$), or a reaction producing **more gas moles ($\Delta n_g > 0$)** (e.g., $\text{CaCO}_3(s) \to \text{CaO}(s) + \text{CO}_2(g)$, $\text{N}_2\text{O}_4(g) \to 2\text{NO}_2(g)$).
     - **Decreases ($\Delta S < 0$):** Freezing (even supercooled water at $-10^\circ\text{C}$!), condensation, compressing a gas, cooling, crystallization, **adsorption** of a gas onto a solid surface (locks free gas molecules down!), or **fewer gas moles ($\Delta n_g < 0$)** (e.g., $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$).
2. **Entropy Formulas You Actually Use in JEE Main:**
   - **Standard reaction entropy (Products minus Reactants!):**
     $$\Delta_r S^\circ = \sum \nu_p S^\circ(\text{products}) - \sum \nu_r S^\circ(\text{reactants})$$
     *(Note: Unlike $\Delta_f H^\circ$, absolute molar entropy **$S^\circ$ of pure elements is NOT zero** at $298\text{ K}$! By the **Third Law of Thermodynamics**, the entropy of a **perfectly crystalline pure substance at $0\text{ K}$ (absolute zero)** is $0$!)*
   - **Phase-transition entropy (at equilibrium melting/boiling point $T$):**
     $$\Delta_{\text{fus}}S = \frac{\Delta_{\text{fus}}H}{T_m}, \qquad \Delta_{\text{vap}}S = \frac{\Delta_{\text{vap}}H}{T_b}$$
     *(Remember: $\Delta H$ in **J**, $T$ in **K**!)*
   - **Entropy change of heating a substance (constant $P$ or $V$, from $T_1$ to $T_2$):**
     $$\Delta S = \int_{T_1}^{T_2} \frac{n C_{p,m}\,dT}{T} = 2.303\,n C_{p,m} \log_{10}\left(\frac{T_2}{T_1}\right)$$
     *(When heating ice at $-5^\circ\text{C}$ to steam at $110^\circ\text{C}$, sum ALL 5 stages: warm ice $\int_{268}^{273} \frac{C_p}{T}dT$ $+$ melt $\frac{\Delta_{\text{fus}}H}{273}$ $+$ warm water $\int_{273}^{373} \frac{C_p}{T}dT$ $+$ boil $\frac{\Delta_{\text{vap}}H}{373}$ $+$ warm steam $\int_{373}^{383} \frac{C_p}{T}dT$!)*
   - **Entropy change of an ideal gas (combined general formula):**
     $$\Delta S = n C_V \ln\left(\frac{T_2}{T_1}\right) + nR \ln\left(\frac{V_2}{V_1}\right) = n C_p \ln\left(\frac{T_2}{T_1}\right) - nR \ln\left(\frac{P_2}{P_1}\right)$$
     - **Isothermal ($T_1 = T_2$):** $\Delta S = nR\ln(V_2/V_1) = 2.303\,nR\log_{10}(V_2/V_1)$.
     - **Reversible adiabatic ($q_{\text{rev}} = 0$):** $\Delta S_{\text{sys}} = 0$ (**isentropic!**).
   - **Entropy change of the surroundings (at constant $T$ and $P$):**
     $$\Delta S_{\text{surr}} = \frac{q_{\text{surr}}}{T} = \frac{-q_{\text{sys}}}{T} = \frac{-\Delta H_{\text{sys}}}{T}$$
3. **Second Law of Thermodynamics (The Universal Direction Criterion):**
   - *"For any spontaneous (irreversible) process occurring in an isolated system (or the universe), the total entropy **increases**:"*
     $$\Delta S_{\text{universe}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} > 0 \quad (\text{Spontaneous / Irreversible})$$
     $$\Delta S_{\text{universe}} = 0 \quad (\text{Equilibrium / Reversible})$$
     $$\Delta S_{\text{universe}} < 0 \quad (\text{Non-spontaneous in forward direction})$$
   - *(Notice why **spontaneous** does NOT mean **fast**! Diamond turning into graphite is thermodynamically spontaneous ($\Delta G < 0$), yet takes millions of years because its activation energy is huge!)*
4. **Gibbs Free Energy ($G$) — The Ultimate Single-System Criterion!**
   Start from the Second Law at constant $T$ and $P$:
   $$\Delta S_{\text{total}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} = \Delta S_{\text{sys}} - \frac{\Delta H_{\text{sys}}}{T}$$
   Multiply both sides by **$-T$**:
   $$-T\Delta S_{\text{total}} = \Delta H_{\text{sys}} - T\Delta S_{\text{sys}}$$
   Define **Gibbs Energy** as **$G = H - TS$** (state function, **extensive**!). At constant $T$ and $P$:
   $$\boxed{\Delta G = \Delta H - T\Delta S = -T\Delta S_{\text{universe}}}$$
   - **$\Delta G < 0$** ($\Delta G$ negative) $\iff \Delta S_{\text{univ}} > 0$ $\implies$ **SPONTANEOUS**!
   - **$\Delta G = 0$** $\iff \Delta S_{\text{univ}} = 0$ $\implies$ **EQUILIBRIUM** (reversible)!
   - **$\Delta G > 0$** ($\Delta G$ positive) $\iff \Delta S_{\text{univ}} < 0$ $\implies$ **NON-SPONTANEOUS** (reverse direction is spontaneous!).
   - **Physical meaning of $\Delta G$:** $-\Delta G$ is the **maximum useful non-expansion work** (like electrical energy in a battery: $\Delta G = -nFE_{\text{cell}}$!) a system can deliver at constant $T$ and $P$.
   - **Key differential equation:** $dG = V\,dP - S\,dT \implies \left(\dfrac{\partial G}{\partial T}\right)_P = -S$ and $\left(\dfrac{\partial G}{\partial P}\right)_T = V$.
5. **The Four Spontaneity Cases (Temperature Control via $\Delta G = \Delta H - T\Delta S$):**
   Let the **crossover (equilibrium) temperature** be $T_e = \dfrac{\Delta H}{\Delta S}$ (when $\Delta H$ and $\Delta S$ share the same sign!).
   - **Case 1: $\Delta H < 0$ (exothermic) and $\Delta S > 0$ (more disorder):** $\Delta H - T\Delta S = (-)-(+) < 0$ **ALWAYS** $\implies$ **Spontaneous at ALL temperatures!** *(Example: combustion of wood or petrol.)*
   - **Case 2: $\Delta H > 0$ (endothermic) and $\Delta S < 0$ (less disorder):** $\Delta H - T\Delta S = (+)-(-) > 0$ **ALWAYS** $\implies$ **NON-spontaneous at ALL temperatures!** *(Reverse reaction is always spontaneous!)*
   - **Case 3: $\Delta H < 0$ (exothermic) and $\Delta S < 0$ (less disorder):** The enthalpy term drives forward; $-T\Delta S$ is positive (opposes!). So **$\Delta G < 0$ only at LOW temperatures ($T < T_e$)**! *(Example: freezing water below $0^\circ\text{C}$, Haber synthesis of $\text{NH}_3$.)*
   - **Case 4: $\Delta H > 0$ (endothermic) and $\Delta S > 0$ (more disorder):** Enthalpy opposes; $-T\Delta S$ is negative (drives forward!). So **$\Delta G < 0$ only at HIGH temperatures ($T > T_e$)**! *(Example: melting ice above $0^\circ\text{C}$, boiling water above $100^\circ\text{C}$, $\text{CaCO}_3$ decomposition, micelle formation.)*

#### Formulas, Reactions, Symbols & Conditions
- Entropy definition: $\Delta S = \dfrac{q_{\text{rev}}}{T}$ ($\text{J K}^{-1}\text{ mol}^{-1}$).
- Reaction entropy: $\Delta_r S^\circ = \sum \nu_p S^\circ(P) - \sum \nu_r S^\circ(R)$ (pure elements have $S^\circ > 0$!).
- Phase equilibrium: $\Delta S_{\text{tr}} = \dfrac{\Delta H_{\text{tr}}}{T_{\text{tr}}}$ ($T_m = \Delta_{\text{fus}}H/\Delta_{\text{fus}}S$, $T_b = \Delta_{\text{vap}}H/\Delta_{\text{vap}}S$).
- Ideal gas entropy: $\Delta S = nC_V\ln(T_2/T_1) + nR\ln(V_2/V_1) = nC_p\ln(T_2/T_1) - nR\ln(P_2/P_1)$.
- Second Law: $\Delta S_{\text{univ}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} > 0$ (spontaneous).
- Gibbs–Helmholtz relation: $\Delta G = \Delta H - T\Delta S = -T\Delta S_{\text{univ}}$ (constant $T, P$).
- Equilibrium / crossover temperature: $T_e = \dfrac{\Delta H}{\Delta S}$ (remember: convert $\Delta H$ from $\text{kJ}$ to **$\text{J}$** if $\Delta S$ is in **$\text{J K}^{-1}$**!).
- Exact differential of $G$: $dG = V\,dP - S\,dT$, giving $\left(\dfrac{\partial G}{\partial T}\right)_P = -S$ and $\left(\dfrac{\partial G}{\partial P}\right)_T = V$.
- Note on Adsorption vs Micelle formation (NCERT surface link tested in JEE!): Adsorption has $\Delta H < 0, \Delta S < 0$; micelle formation has $\Delta H > 0, \Delta S > 0$ (entropy-driven!).

#### Common Mistakes & Traps
- **Unit mismatch in $\Delta G = \Delta H - T\Delta S$:** $\Delta H$ is given in **$\text{kJ mol}^{-1}$**, $\Delta S$ in **$\text{J K}^{-1}\text{ mol}^{-1}$**! Divide $\Delta S$ by $1000$ (or multiply $\Delta H$ by $1000$) **EVERY single time** — forgetting this shifts answers by a factor of $1000$!
- **Saying "All exothermic reactions are spontaneous":** **FALSE!** Freezing water at $+20^\circ\text{C}$ or $\text{N}_2 + 3\text{H}_2 \to 2\text{NH}_3$ at $5000\text{ K}$ are exothermic yet non-spontaneous because $T\Delta S$ wins!
- **Saying "$\Delta S_{\text{sys}}$ alone decides spontaneity":** **FALSE!** $\Delta S_{\text{sys}} > 0$ only guarantees spontaneity in an **isolated system** (where $\Delta S_{\text{surr}} = 0$). For ordinary open/closed systems, you need **$\Delta S_{\text{universe}} > 0$** (or $\Delta G_{\text{sys}} < 0$ at constant $T, P$)!
- **Assuming $S^\circ = 0$ for elements at $298\text{ K}$:** **FALSE!** Only $\Delta_f H^\circ$ and $\Delta_f G^\circ$ are zero for standard elements at $298\text{ K}$! Entropy $S^\circ$ is **zero only for a perfect crystal at $0\text{ K}$**!
- **Swapping low-$T$ and high-$T$ for $(+,+)$ vs $(-,-)$:** Remember the sign of $-T\Delta S$! If $\Delta S > 0$, rising $T$ makes $-T\Delta S$ **more negative** (helps spontaneity $\implies$ high $T$!). If $\Delta S < 0$, rising $T$ makes $-T\Delta S$ **more positive** (hurts spontaneity $\implies$ low $T$!).

#### JEE Main Speed Shortcuts
- **Unit-Safe $T_e$ Trick:** Always compute $T_e = \dfrac{\Delta H(\text{in kJ}) \times 1000}{\Delta S(\text{in J K}^{-1})}$ — instant Kelvin answer!
- **Endothermic + Spontaneous = $\Delta S$ MUST Be Positive!** Whenever a problem says *"an endothermic process happens spontaneously at high $T$"*, instantly lock **$\Delta H > 0, \Delta S > 0$**!
- **Gas-Mole Entropy Glance:** Compute $\Delta n_g = n_p(\text{gas}) - n_r(\text{gas})$: $\Delta n_g > 0 \implies \Delta S > 0$; $\Delta n_g < 0 \implies \Delta S < 0$!
- **$\Delta G$ Sign at $T > T_e$ vs $T < T_e$:** Plug $T = 0$ mentally! At $T = 0$, $\Delta G = \Delta H$. So **low $T$ always follows $\Delta H$** (exothermic wins!), while **high $T$ always follows $-\Delta S$** ($\Delta S > 0$ wins!)!

#### Diagrams

<svg viewBox="0 0 680 260" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="21" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">The 4-Quadrant Spontaneity Compass: ΔG = ΔH − TΔS</text>

  <!-- Axis Headers -->
  <text x="242" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">ΔS &gt; 0 (Disorder Increases)</text>
  <text x="502" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#DC2626">ΔS &lt; 0 (Disorder Decreases)</text>

  <!-- Left Row Headers -->
  <text x="64" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">ΔH &lt; 0</text>
  <text x="64" y="113" text-anchor="middle" font-size="10" fill="currentColor">(Exothermic)</text>
  <text x="64" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#DC2626">ΔH &gt; 0</text>
  <text x="64" y="207" text-anchor="middle" font-size="10" fill="currentColor">(Endothermic)</text>

  <!-- Q1: ΔH<0, ΔS>0 (Always Spontaneous) -->
  <rect x="118" y="56" width="248" height="84" rx="10" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="2"/>
  <text x="242" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">ALWAYS SPONTANEOUS</text>
  <text x="242" y="98" text-anchor="middle" font-size="10.8" fill="currentColor">ΔG = (−) − (+) &lt; 0 at ALL T</text>
  <text x="242" y="118" text-anchor="middle" font-size="9.8" fill="currentColor">e.g. Combustion of fuels, 2H₂O₂ → 2H₂O + O₂</text>

  <!-- Q2: ΔH<0, ΔS<0 (Low T) -->
  <rect x="378" y="56" width="248" height="84" rx="10" fill="#B8860B" fill-opacity="0.15" stroke="#B8860B" stroke-width="2"/>
  <text x="502" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#B8860B">SPONTANEOUS AT LOW T</text>
  <text x="502" y="98" text-anchor="middle" font-size="10.8" fill="currentColor">ΔG &lt; 0 when T &lt; Tₑ (ΔH / ΔS)</text>
  <text x="502" y="118" text-anchor="middle" font-size="9.8" fill="currentColor">e.g. Freezing water, N₂ + 3H₂ → 2NH₃</text>

  <!-- Q3: ΔH>0, ΔS>0 (High T) -->
  <rect x="118" y="152" width="248" height="84" rx="10" fill="#2563EB" fill-opacity="0.15" stroke="#2563EB" stroke-width="2"/>
  <text x="242" y="175" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">SPONTANEOUS AT HIGH T</text>
  <text x="242" y="194" text-anchor="middle" font-size="10.8" fill="currentColor">ΔG &lt; 0 when T &gt; Tₑ (ΔH / ΔS)</text>
  <text x="242" y="214" text-anchor="middle" font-size="9.8" fill="currentColor">e.g. Melting ice, Boiling, CaCO₃ → CaO + CO₂</text>

  <!-- Q4: ΔH>0, ΔS<0 (Never Spontaneous) -->
  <rect x="378" y="152" width="248" height="84" rx="10" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="2"/>
  <text x="502" y="175" text-anchor="middle" font-size="12" font-weight="700" fill="#DC2626">NEVER SPONTANEOUS</text>
  <text x="502" y="194" text-anchor="middle" font-size="10.8" fill="currentColor">ΔG = (+) − (−) &gt; 0 at ALL T</text>
  <text x="502" y="214" text-anchor="middle" font-size="9.8" fill="currentColor">e.g. 3O₂ → 2O₃ (needs external energy!)</text>

  <text x="340" y="252" text-anchor="middle" font-size="10.4" font-weight="700" fill="currentColor">Golden Rule: Low T follows ΔH · High T follows −ΔS · At T = Tₑ = ΔH/ΔS, ΔG = 0 (Equilibrium!)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Predicting Sign of $\Delta S$)
Predict whether $\Delta S$ is positive or negative: (i) boiling ethanol, (ii) $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$, (iii) $\text{NH}_4\text{NO}_3(s)$ dissolving in water.
**Solution:**
- (i) **Positive ($\Delta S > 0$):** Liquid $\to$ gas (huge increase in randomness).
- (ii) **Negative ($\Delta S < 0$):** Gas moles drop from $4$ to $2$ ($\Delta n_g = -2$).
- (iii) **Positive ($\Delta S > 0$):** Rigid crystal breaks into mobile hydrated ions!

#### Example 2 (Absolute Beginner Foundation — Entropy of Vaporization)
Liquid benzene boils at $353\text{ K}$ with $\Delta_{\text{vap}}H = 30.8\text{ kJ mol}^{-1}$. Calculate $\Delta_{\text{vap}}S$.
**Solution:**
- Convert $\Delta_{\text{vap}}H$ to Joules: $30.8 \times 1000 = 30800\text{ J mol}^{-1}$.
- $\Delta_{\text{vap}}S = \frac{\Delta_{\text{vap}}H}{T_b} = \frac{30800}{353} = \mathbf{+87.25\text{ J K}^{-1}\text{ mol}^{-1}}$.

#### Example 3 (Application — Computing $\Delta G$ with Unit Conversion)
For $2\text{NO}_2(g) \rightleftharpoons \text{N}_2\text{O}_4(g)$, $\Delta H = -57.8\text{ kJ mol}^{-1}$ and $\Delta S = -176.0\text{ J K}^{-1}\text{ mol}^{-1}$. Calculate $\Delta G$ at $298\text{ K}$ and state if it is spontaneous.
**Solution:**
- Convert $\Delta S$ to $\text{kJ K}^{-1}\text{ mol}^{-1}$: $-176.0 / 1000 = -0.176\text{ kJ K}^{-1}\text{ mol}^{-1}$.
- $\Delta G = \Delta H - T\Delta S = -57.8 - 298(-0.176) = -57.8 + 52.448 = \mathbf{-5.35\text{ kJ mol}^{-1}}$.
- Since $\Delta G < 0$, the reaction is **spontaneous** at $298\text{ K}$!

#### Example 4 (Application — Entropy Change in Isothermal Expansion)
Calculate $\Delta S_{\text{sys}}$ when $2\text{ mol}$ of an ideal gas expand isothermally from $5\text{ L}$ to $50\text{ L}$ at $300\text{ K}$. ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)
**Solution:**
- $\Delta S_{\text{sys}} = 2.303\,nR\log_{10}\left(\frac{V_2}{V_1}\right) = 2.303 \times 2 \times 8.314 \times \log_{10}(10) = 2.303 \times 16.628 \times 1 = \mathbf{+38.29\text{ J K}^{-1}}$.
- *(Notice: $\Delta S$ for isothermal ideal-gas expansion doesn't even depend on $T$!)*

#### Example 5 (JEE Main Level — Crossover Temperature from Standard Data)
For $\text{CaCO}_3(s) \rightleftharpoons \text{CaO}(s) + \text{CO}_2(g)$, $\Delta_r H^\circ = +178.3\text{ kJ mol}^{-1}$ and $\Delta_r S^\circ = +160.5\text{ J K}^{-1}\text{ mol}^{-1}$. Above what temperature does decomposition become spontaneous?
**Solution:**
- Both $\Delta H > 0$ and $\Delta S > 0$ $\implies$ spontaneous at **high $T$** ($T > T_e$).
- $T_e = \frac{\Delta_r H^\circ}{\Delta_r S^\circ} = \frac{178.3 \times 1000}{160.5} = \mathbf{1110.9\text{ K} \approx 1111\text{ K}}$ ($838^\circ\text{C}$!).

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** According to the **Third Law of Thermodynamics**, entropy is strictly zero for a:
   a) Pure ideal gas at $298\text{ K}$
   b) Perfectly crystalline pure substance at $0\text{ K}$
   c) Pure liquid water at $0^\circ\text{C}$
   d) Any element at $1\text{ bar}$ and $298\text{ K}$

2. **[Conceptual]** Which phase order lists molar entropy from **lowest to highest**?
   a) Gas $<$ Liquid $<$ Solid
   b) Liquid $<$ Solid $<$ Gas
   c) Solid $<$ Liquid $<$ Gas
   d) Solid $<$ Gas $<$ Liquid

3. **[Conceptual]** For a process at constant temperature and pressure to be **spontaneous**, the universal condition is:
   a) $\Delta S_{\text{sys}} > 0$ alone
   b) $\Delta H_{\text{sys}} < 0$ alone
   c) $\Delta G_{\text{sys}} < 0$ (equivalently $\Delta S_{\text{univ}} > 0$)
   d) $\Delta G_{\text{sys}} > 0$

4. **[Conceptual]** A reaction with **$\Delta H < 0$** and **$\Delta S > 0$** is spontaneous at:
   a) Low temperatures only
   b) High temperatures only
   c) All temperatures
   d) No temperature

5. **[Conceptual]** A reaction with **$\Delta H > 0$** and **$\Delta S < 0$** is:
   a) Spontaneous at all temperatures
   b) Spontaneous at high temperatures
   c) Spontaneous at low temperatures
   d) Non-spontaneous at all temperatures

6. **[Conceptual]** For $2\text{A}(g) \to \text{B}(g) + \text{C}(g)$, if $\Delta S_{\text{sys}} = 0$, the reaction is spontaneous only if:
   a) $\Delta H < 0$
   b) $\Delta H > 0$
   c) $T = 0$
   d) $\Delta H = 0$

7. **[Conceptual]** What is $\Delta S_{\text{sys}}$ for a **reversible adiabatic** expansion of an ideal gas?
   a) $> 0$
   b) $< 0$
   c) $0$
   d) Equal to $nR\ln(V_2/V_1)$

8. **[Conceptual]** From the fundamental differential equation $dG = V\,dP - S\,dT$, the partial derivative $\left(\dfrac{\partial G}{\partial T}\right)_P$ equals:
   a) $+S$
   b) $-S$
   c) $+V$
   d) $-V$

9. **[Conceptual]** An endothermic reaction is non-spontaneous at $0^\circ\text{C}$ ($273\text{ K}$) but becomes spontaneous at $100^\circ\text{C}$ ($373\text{ K}$). What must be the signs of $\Delta H$ and $\Delta S$?
   a) Both negative
   b) $\Delta H < 0,\; \Delta S > 0$
   c) $\Delta H > 0,\; \Delta S < 0$
   d) Both positive

10. **[Conceptual]** What is the entropy change when $1\text{ mol}$ of ice melts at $273\text{ K}$ given $\Delta_{\text{fus}}H = 6.006\text{ kJ mol}^{-1}$?
    a) $+22.0\text{ J K}^{-1}\text{ mol}^{-1}$
    b) $-22.0\text{ J K}^{-1}\text{ mol}^{-1}$
    c) $+0.022\text{ J K}^{-1}\text{ mol}^{-1}$
    d) $+1640\text{ J K}^{-1}\text{ mol}^{-1}$

11. **[JEE Main 2025 Jan]** Temperature effects on spontaneity are listed below:
    (A) $\Delta H = +,\; \Delta S = -$, any $T$: Non-spontaneous
    (B) $\Delta H = +,\; \Delta S = +$, low $T$: Spontaneous
    (C) $\Delta H = -,\; \Delta S = -$, low $T$: Non-spontaneous
    (D) $\Delta H = -,\; \Delta S = +$, any $T$: Spontaneous
    The **incorrect** combinations are:
    a) (B) and (C) only
    b) (B) and (D) only
    c) (A) and (D) only
    d) (A) and (C) only

12. **[JEE Main 2025 Apr]** For a reversible reaction at temperature $T$, both $\Delta H$ and $\Delta S$ are **positive**. If the equilibrium temperature is $T_e$, the reaction becomes **spontaneous** when:
    a) $T = T_e$
    b) $T_e > T$
    c) $T > T_e$
    d) $T_e = 5T$

13. **[JEE Main 2025 Jan]** Standard entropies of $\text{X}_2$, $\text{Y}_2$, and $\text{XY}_5$ are $70$, $50$, and $110\text{ J K}^{-1}\text{ mol}^{-1}$ respectively. For $\frac{1}{2}\text{X}_2 + \frac{5}{2}\text{Y}_2 \rightleftharpoons \text{XY}_5$ with $\Delta H^\circ = -35\text{ kJ mol}^{-1}$, the equilibrium temperature in Kelvin is:
    a) $350\text{ K}$
    b) $500\text{ K}$
    c) $700\text{ K}$
    d) $1000\text{ K}$

14. **[JEE Main 2021 Mar — 17 Mar Shift 2]** During which of the following processes does **entropy decrease**?
    (A) Freezing of water to ice at $0^\circ\text{C}$
    (B) Freezing of water to ice at $-10^\circ\text{C}$
    (C) $\text{N}_2(g) + 3\text{H}_2(g) \to 2\text{NH}_3(g)$
    (D) Adsorption of $\text{CO}(g)$ on a lead surface
    (E) Dissolution of $\text{NaCl}$ in water
    a) (A), (B), (C) and (D) only
    b) (B) and (C) only
    c) (A) and (E) only
    d) (A), (C) and (E) only

15. **[JEE Main 2024 Apr — 09 Apr Shift 2]** When $\Delta H_{\text{vap}} = 30\text{ kJ mol}^{-1}$ and $\Delta S_{\text{vap}} = 75\text{ J mol}^{-1}\text{ K}^{-1}$, the temperature of vapour at equilibrium (1 atm) is:
    a) $250\text{ K}$
    b) $300\text{ K}$
    c) $400\text{ K}$
    d) $450\text{ K}$

### Answer Key
1. b
2. c
3. c
4. c
5. d
6. a
7. c
8. b
9. d
10. a
11. a
12. c
13. c
14. a
15. c

### Step-by-Step Solutions
1. **b:** Third Law: $S = 0$ exclusively for a perfect crystal at absolute zero ($0\text{ K}$).
2. **c:** Freedom of motion increases sharply from solid (fixed lattice) $\to$ liquid (sliding) $\to$ gas (unrestricted!).
3. **c:** $\Delta G = -T\Delta S_{\text{univ}} < 0$ is the exact constant-$T, P$ spontaneity criterion.
4. **c:** $\Delta G = (-)-(+) < 0$ at every temperature $T > 0\text{ K}$.
5. **d:** $\Delta G = (+)-(-) > 0$ at every temperature — never spontaneous forward!
6. **a:** $\Delta G = \Delta H - 0 = \Delta H$, so spontaneity requires $\Delta H < 0$.
7. **c:** Reversible adiabatic has $q_{\text{rev}} = 0$, so $\Delta S_{\text{sys}} = q_{\text{rev}}/T = 0$ (isentropic).
8. **b:** At constant $P$ ($dP = 0$), $dG = -S\,dT \implies (\partial G/\partial T)_P = -S$.
9. **d:** Endothermic means $\Delta H > 0$. To become spontaneous at *higher* $T$, $-T\Delta S$ must grow more negative, so **$\Delta S > 0$**!
10. **a:** $\Delta_{\text{fus}}S = \frac{6006\text{ J mol}^{-1}}{273\text{ K}} = +22.0\text{ J K}^{-1}\text{ mol}^{-1}$.
11. **a:** (B) is spontaneous at **high** $T$ (not low $T$); (C) is spontaneous at **low** $T$ (not non-spontaneous). Hence **(B) and (C) only** are incorrect.
12. **c:** $\Delta G = \Delta H - T\Delta S < 0 \implies T\Delta S > \Delta H \implies T > \frac{\Delta H}{\Delta S} = T_e$.
13. **c:** $\Delta S^\circ = 110 - [\frac{1}{2}(70) + \frac{5}{2}(50)] = 110 - (35 + 125) = -50\text{ J K}^{-1}\text{ mol}^{-1}$. At equilibrium ($\Delta G^\circ = 0$): $T = \frac{-35000}{-50} = \mathbf{700\text{ K}}$.
14. **a:** Freezing (A, B), decreasing gas moles (C), and gas adsorption (D) all restrict motion ($\Delta S < 0$). Only dissolving $\text{NaCl}(s)$ (E) increases disorder ($\Delta S > 0$).
15. **c:** At boiling equilibrium, $\Delta G = 0 \implies T = \frac{\Delta H_{\text{vap}}}{\Delta S_{\text{vap}}} = \frac{30000\text{ J mol}^{-1}}{75\text{ J mol}^{-1}\text{ K}^{-1}} = \mathbf{400\text{ K}}$.

---

## Topic 4.5: Standard Gibbs Energy ($\Delta G^\circ$), Equilibrium Constant ($K$), Temperature Dependence & Reaction Coupling

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine pouring water between two connected tanks until both sit at the **exact same level** — **chemical equilibrium!**
- A ball rolling downhill toward the valley bottom represents a spontaneous reaction ($\Delta G < 0$).
- Once the ball reaches the **lowest bottom of the valley**, it stops moving forward or backward on balance ($\Delta G = 0$, slope $= 0$!).
- Now ask: *does that valley sit mostly near the reactants (left side) or mostly near the products (right side)?*
  - That is measured by the **equilibrium constant ($K$)**!
  - If **products are way lower in energy than reactants** ($\Delta_r G^\circ$ is **strongly negative**), the valley sits way to the right $\implies$ **$K \gg 1$** (reaction practically finishes!).
  - If **products are way higher than reactants** ($\Delta_r G^\circ$ is **strongly positive**), the valley sits way to the left $\implies$ **$K \ll 1$** (barely any product forms!).

And notice the genius trick of **reaction coupling**: if you need to push a stubborn uphill box ($\Delta G_1 > 0$), tie it with a rope to a heavier boulder tumbling downhill ($\Delta G_2 < 0$)! As long as **$\Delta G_1 + \Delta G_2 < 0$**, *both* move together! That is literally how furnaces smelt iron ore using carbon AND how your body cells run on ATP!

#### Step-by-Step Concept Mechanism
1. **$\Delta_r G$ vs $\Delta_r G^\circ$ (Know the Crucial Difference!):**
   - **$\Delta_r G^\circ$ (Standard Gibbs energy change):** Energy difference when *all* reactants and products sit in their pure **standard states** ($1\text{ bar}$ gas pressure, $1\text{ M}$ solution concentration) at specified $T$. It is a **constant number** for a given reaction and temperature!
     $$\Delta_r G^\circ = \sum \nu_p\,\Delta_f G^\circ(\text{products}) - \sum \nu_r\,\Delta_f G^\circ(\text{reactants})$$
     *(Standard reference elements in stable forms have **$\Delta_f G^\circ = 0$**, just like $\Delta_f H^\circ = 0$!)*
   - **$\Delta_r G$ (Actual Gibbs energy change at any composition $Q$):** Depends on the current **reaction quotient $Q$**:
     $$\Delta_r G = \Delta_r G^\circ + RT \ln Q$$
   - **Setting Equilibrium ($\Delta_r G = 0$ and $Q = K$):**
     $$0 = \Delta_r G^\circ + RT \ln K \implies \boxed{\Delta_r G^\circ = -RT \ln K = -2.303\,RT \log_{10} K}$$
     *(And solving for $K$ directly gives the exponential form:)*
     $$\boxed{K = e^{-\Delta_r G^\circ / RT} = 10^{-\Delta_r G^\circ / (2.303\,RT)}}$$
2. **Reading the Sign of $\Delta_r G^\circ$ Instantly:**
   - **$\Delta_r G^\circ < 0$** $\implies \ln K > 0 \implies$ **$K > 1$** (products favoured at equilibrium!).
   - **$\Delta_r G^\circ = 0$** $\implies \ln K = 0 \implies$ **$K = 1$** (balanced mixture!).
   - **$\Delta_r G^\circ > 0$** $\implies \ln K < 0 \implies$ **$K < 1$** (reactants favoured at equilibrium! *(Note: even when $\Delta_r G^\circ > 0$, a small amount of product can still form spontaneously when $Q < K$!)*).
3. **Connecting $\Delta_r G^\circ$, $\Delta_r H^\circ$, $\Delta_r S^\circ$, and $K$ (The van 't Hoff Straight Line!):**
   Combine $\Delta_r G^\circ = \Delta_r H^\circ - T\Delta_r S^\circ$ with $\Delta_r G^\circ = -RT \ln K$:
   $$-RT \ln K = \Delta_r H^\circ - T\Delta_r S^\circ$$
   Divide every term by **$-RT$**:
   $$\ln K = -\frac{\Delta_r H^\circ}{RT} + \frac{\Delta_r S^\circ}{R}$$
   Convert natural log to base-$10$ log ($\ln K = 2.303 \log_{10} K$):
   $$\boxed{\log_{10} K = \left(-\frac{\Delta_r H^\circ}{2.303\,R}\right)\cdot\frac{1}{T} + \frac{\Delta_r S^\circ}{2.303\,R}}$$
   Compare directly with a straight line **$y = mx + c$** (where **$y = \log_{10} K$** and **$x = \frac{1}{T}$**):
   - **Slope ($m$):** $-\dfrac{\Delta_r H^\circ}{2.303\,R}$
     - **Endothermic ($\Delta H^\circ > 0$):** slope is **negative** ($\log K$ rises as $T$ rises — heating boosts $K$!).
     - **Exothermic ($\Delta H^\circ < 0$):** slope is **positive** ($\log K$ drops as $T$ rises — heating shrinks $K$, just like Haber's process $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$!).
   - **y-Intercept ($c$):** $+\dfrac{\Delta_r S^\circ}{2.303\,R}$!
   - **Two-Temperature van 't Hoff Equation** (subtracting $T_1$ from $T_2$, assuming $\Delta H^\circ$ constant over small range):
     $$\boxed{\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{\Delta_r H^\circ}{2.303\,R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{\Delta_r H^\circ}{2.303\,R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)}$$
4. **Gibbs Energy vs Extent of Reaction ($\xi$) Curve:**
   - Plot total Gibbs energy **$G$** (y-axis) against **extent of reaction $\xi$** (x-axis, going from pure reactants on the left to pure products on the right).
   - At any point, **$\Delta_r G = \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} =$ slope of the curve!**
     - **Left of minimum (downward slope):** $\Delta_r G < 0$ ($Q < K$) $\implies$ **spontaneous forward**!
     - **Exact bottom minimum (flat tangent):** $\Delta_r G = 0$ ($Q = K$) $\implies$ **equilibrium**!
     - **Right of minimum (upward slope):** $\Delta_r G > 0$ ($Q > K$) $\implies$ **non-spontaneous forward** (spontaneous backward!).
5. **Reaction Coupling (Adding $\Delta G$ Like Hess's Law!) & Temperature-Dependent $\Delta S$:**
   - Because **$G$ is a state function**, you can add, subtract, and scale $\Delta_r G^\circ$ values for coupled steps:
     - **Reversing** a reaction flips the sign of $\Delta G^\circ$.
     - **Multiplying** by $n$ multiplies $\Delta G^\circ$ by $n$.
     - *Example — Smelting $\text{FeO}$ with $\text{C}$:* Reduction $\text{FeO} \to \text{Fe} + \frac{1}{2}\text{O}_2$ is non-spontaneous ($\Delta G^\circ > 0$), while oxidizing $\text{C} + \frac{1}{2}\text{O}_2 \to \text{CO}$ is strongly spontaneous ($\Delta G^\circ \ll 0$). Adding them gives net $\Delta G^\circ < 0$ at high $T$! *(Shown visually in Ellingham diagrams: the lower line reduces the oxide above it!)*
   - **Temperature-dependent $\Delta S^\circ$:** Sometimes $\Delta_r S^\circ$ is given as a function of $T$ (e.g., $\Delta_r S^\circ = 2T\text{ J K}^{-1}\text{ mol}^{-1}$). Plug it straight into $\Delta_r G^\circ = \Delta_r H^\circ - T\Delta_r S^\circ < 0$ and solve for $T$!
6. **Link to Electrochemistry (High-Yield JEE Bridge!):**
   - For a galvanic cell, useful electrical work equals $-\Delta_r G$:
     $$\Delta_r G^\circ = -nFE^\circ_{\text{cell}} = -RT \ln K$$
     *(Remember: **$E^\circ_{\text{cell}}$ is intensive** — do NOT add $E^\circ$ values directly when combining half-cells with different electron counts $n$! ALWAYS add **$\Delta G^\circ = -nFE^\circ$** first, then divide by total $nF$!)*
   - Temperature derivative of cell EMF: $\left(\dfrac{\partial E^\circ_{\text{cell}}}{\partial T}\right)_P = \dfrac{\Delta_r S^\circ}{nF}$.

#### Formulas, Reactions, Symbols & Conditions
- Actual vs standard Gibbs energy: $\Delta_r G = \Delta_r G^\circ + RT\ln Q$.
- Equilibrium link: $\Delta_r G^\circ = -RT\ln K = -2.303\,RT\log_{10} K \iff K = e^{-\Delta_r G^\circ / RT}$.
- Magic room-temperature constant ($T = 298\text{ K},\; R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$):
  $$2.303\,RT = 2.303 \times 8.314 \times 298 = \mathbf{5705\text{ J mol}^{-1} = 5.705\text{ kJ mol}^{-1}}$$
  *(At $T = 300\text{ K}$: $2.303\,RT = \mathbf{5744\text{ J mol}^{-1} = 5.744\text{ kJ mol}^{-1}}$!)*
- van 't Hoff linear form: $\log_{10} K = \left(-\dfrac{\Delta_r H^\circ}{2.303\,R}\right)\dfrac{1}{T} + \dfrac{\Delta_r S^\circ}{2.303\,R}$.
- Two-point van 't Hoff form: $\log_{10}\left(\dfrac{K_2}{K_1}\right) = \dfrac{\Delta_r H^\circ}{2.303\,R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right)$.
- Reaction formation rule: $\Delta_r G^\circ = \sum \nu_p \Delta_f G^\circ(P) - \sum \nu_r \Delta_f G^\circ(R)$.
- Electrochemical bridge: $\Delta_r G^\circ = -nFE^\circ_{\text{cell}}$ ($F = 96500\text{ C mol}^{-1}$), $\left(\dfrac{\partial E^\circ_{\text{cell}}}{\partial T}\right)_P = \dfrac{\Delta_r S^\circ}{nF}$.

#### Common Mistakes & Traps
- **Forgetting the MINUS sign in $\Delta_r G^\circ = -RT\ln K$:** Writing $\ln K = +\dfrac{\Delta H^\circ - T\Delta S^\circ}{RT}$ is a classic JEE trap! The correct expression is $\ln K = -\dfrac{\Delta H^\circ - T\Delta S^\circ}{RT} = -\dfrac{\Delta H^\circ}{RT} + \dfrac{\Delta S^\circ}{R}$!
- **Confusing $\Delta_r G = 0$ with $\Delta_r G^\circ = 0$:** At equilibrium, **$\Delta_r G$ (actual) is ALWAYS $0$**, whereas **$\Delta_r G^\circ$ is $0$ ONLY if $K = 1$**!
- **Forgetting `2.303` when switching from $\ln K$ to $\log_{10} K$:** Using $\Delta G^\circ = -RT\log_{10} K$ drops a factor of $2.303$!
- **Mixing J and kJ in $\log_{10} K = -\dfrac{\Delta G^\circ}{2.303\,RT}$:** Both numerator and denominator MUST be in **Joules** (or both in **kJ**)!
- **Swapping slope and intercept in $\log_{10} K$ vs $1/T$:** Remember $y = mx + c$ where $x = 1/T$: **intercept** $= +\frac{\Delta S^\circ}{2.303R}$ (no $T$!), **slope** $= -\frac{\Delta H^\circ}{2.303R}$ (the coefficient of $1/T$!).
- **Adding $E^\circ$ values directly for coupled half-cells:** Always convert to $\Delta G^\circ = -nFE^\circ$ first!

#### JEE Main Speed Shortcuts
- **The `$5705$` Rule at $298\text{ K}$!** Every **$-5.705\text{ kJ mol}^{-1}$** drop in $\Delta_r G^\circ$ boosts $K$ by **$10\times$**!
  - $\Delta_r G^\circ = -5.705\text{ kJ mol}^{-1} \implies K = 10^1$.
  - $\Delta_r G^\circ = -57.05\text{ kJ mol}^{-1} \implies K = 10^{10}$!
  - $\Delta_r G^\circ = +11.41\text{ kJ mol}^{-1} \implies K = 10^{-2}$!
- **Instant Exothermic vs Endothermic Graph Read:** On $\log_{10} K$ vs $1/T$: **downhill `/` $\to$ `\`? Check carefully!**
  - Slope **negative (`\`)** $\implies \Delta H^\circ > 0$ (**endothermic**!).
  - Slope **positive (`/`)** $\implies \Delta H^\circ < 0$ (**exothermic**!).
- **Check Units Twice at $T = 400\text{ K}$:** $2.303 \times 8.314 \times 400 = 7659\text{ J mol}^{-1} \approx 7.66\text{ kJ mol}^{-1}$. At $T = 500\text{ K}$ ($R=8.3$): $2.303 \times 8.3 \times 500 = 9557\text{ J mol}^{-1} \approx 9.56\text{ kJ mol}^{-1}$.

#### Diagrams

<svg viewBox="0 0 680 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrAx45" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="340" y="20" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Gibbs Energy Valley (G vs ξ) &amp; van 't Hoff Plot (log₁₀ K vs 1/T)</text>

  <!-- Left panel: G vs Extent of reaction -->
  <rect x="20" y="38" width="310" height="208" rx="10" fill="none" stroke="#64748B" stroke-width="1.5"/>
  <text x="175" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">G vs Extent of Reaction (ξ)</text>

  <line x1="56" y1="208" x2="312" y2="208" stroke="currentColor" stroke-width="1.8" marker-end="url(#arrAx45)"/>
  <line x1="56" y1="208" x2="56" y2="74" stroke="currentColor" stroke-width="1.8" marker-end="url(#arrAx45)"/>
  <text x="42" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">G</text>
  <text x="275" y="225" text-anchor="middle" font-size="10.2" fill="currentColor">Progress ξ →</text>

  <!-- U-shaped valley shifted slightly right (K > 1) -->
  <path d="M 74 96 Q 178 260 294 128" fill="none" stroke="#2563EB" stroke-width="2.6"/>
  <!-- Point (a) -->
  <circle cx="108" cy="144" r="4.5" fill="#0F9D58"/>
  <text x="90" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">(a)</text>
  <text x="108" y="166" text-anchor="middle" font-size="9" fill="#0F9D58">ΔrG &lt; 0</text>
  <text x="108" y="177" text-anchor="middle" font-size="8.6" fill="currentColor">(fwd spont.)</text>
  <!-- Point (b) minimum -->
  <line x1="164" y1="186" x2="226" y2="186" stroke="#B8860B" stroke-width="1.8" stroke-dasharray="4,2"/>
  <circle cx="195" cy="186" r="5" fill="#B8860B"/>
  <text x="195" y="201" text-anchor="middle" font-size="9.6" font-weight="700" fill="#B8860B">(b) ΔrG = 0 (Eqm)</text>
  <!-- Point (c) -->
  <circle cx="272" cy="151" r="4.5" fill="#DC2626"/>
  <text x="288" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">(c)</text>
  <text x="266" y="171" text-anchor="middle" font-size="9" fill="#DC2626">ΔrG &gt; 0</text>
  <text x="266" y="182" text-anchor="middle" font-size="8.6" fill="currentColor">(rev spont.)</text>
  <text x="175" y="238" text-anchor="middle" font-size="9.4" fill="currentColor">Pure Reactants (left) · Products favoured (K &gt; 1)</text>

  <!-- Right panel: van 't Hoff plot -->
  <rect x="350" y="38" width="310" height="208" rx="10" fill="none" stroke="#64748B" stroke-width="1.5"/>
  <text x="505" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">van 't Hoff: log₁₀ K vs 1/T</text>

  <line x1="392" y1="204" x2="640" y2="204" stroke="currentColor" stroke-width="1.8" marker-end="url(#arrAx45)"/>
  <line x1="392" y1="204" x2="392" y2="74" stroke="currentColor" stroke-width="1.8" marker-end="url(#arrAx45)"/>
  <text x="374" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">log K</text>
  <text x="626" y="220" text-anchor="middle" font-size="10.2" fill="currentColor">1 / T →</text>

  <!-- Exothermic line (positive slope) -->
  <line x1="392" y1="168" x2="612" y2="90" stroke="#0F9D58" stroke-width="2.5"/>
  <text x="556" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#0F9D58">Exothermic (ΔH° &lt; 0)</text>
  <text x="556" y="109" text-anchor="middle" font-size="9" fill="#0F9D58">slope = +|ΔH°| / 2.303R</text>

  <!-- Endothermic line (negative slope) -->
  <line x1="392" y1="106" x2="612" y2="188" stroke="#DC2626" stroke-width="2.5"/>
  <text x="550" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#DC2626">Endothermic (ΔH° &gt; 0)</text>
  <text x="550" y="169" text-anchor="middle" font-size="9" fill="#DC2626">slope = −ΔH° / 2.303R</text>

  <!-- Intercept dot -->
  <circle cx="392" cy="137" r="3.5" fill="#B8860B"/>
  <text x="454" y="138" text-anchor="middle" font-size="8.9" font-weight="700" fill="#B8860B">Intercept = ΔS° / 2.303R</text>
  <text x="505" y="238" text-anchor="middle" font-size="9.4" fill="currentColor">Left side = High T · Right side = Low T</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — $\Delta_r G^\circ$ from $K$)
At $300\text{ K}$, a reaction has equilibrium constant $K = 100$. Calculate $\Delta_r G^\circ$ in $\text{kJ mol}^{-1}$. ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)
**Solution:**
- $\Delta_r G^\circ = -2.303\,RT\log_{10} K$.
- $\log_{10}(100) = 2$.
- $\Delta_r G^\circ = -2.303 \times 8.314 \times 300 \times 2 = -11488.3\text{ J mol}^{-1} = \mathbf{-11.49\text{ kJ mol}^{-1}}$.

#### Example 2 (Absolute Beginner Foundation — $K$ from $\Delta_r G^\circ$ at $298\text{ K}$)
For a reaction at $298\text{ K}$, $\Delta_r G^\circ = -17.115\text{ kJ mol}^{-1}$. Find $K$. (Take $2.303 \times 8.314 \times 298 = 5705\text{ J mol}^{-1}$)
**Solution:**
- Convert to Joules: $\Delta_r G^\circ = -17115\text{ J mol}^{-1}$.
- $\log_{10} K = -\dfrac{\Delta_r G^\circ}{2.303\,RT} = -\dfrac{-17115}{5705} = +3$.
- $K = 10^3 = \mathbf{1000}$.

#### Example 3 (Application — Computing $\Delta_r G^\circ$ from $\Delta_f G^\circ$ Data)
For $3\text{HC}\equiv\text{CH}(g) \rightleftharpoons \text{C}_6\text{H}_6(l)$ at $298\text{ K}$, $\Delta_f G^\circ(\text{C}_2\text{H}_2) = -2.04 \times 10^5\text{ J mol}^{-1}$ and $\Delta_f G^\circ(\text{C}_6\text{H}_6) = -1.24 \times 10^5\text{ J mol}^{-1}$. Compute $\Delta_r G^\circ$ and $\log_{10} K$.
**Solution:**
- $\Delta_r G^\circ = \Delta_f G^\circ(\text{C}_6\text{H}_6) - 3\,\Delta_f G^\circ(\text{C}_2\text{H}_2) = (-1.24 \times 10^5) - 3(-2.04 \times 10^5) = (-1.24 + 6.12)\times 10^5 = \mathbf{+4.88 \times 10^5\text{ J mol}^{-1}}$.
- $\log_{10} K = \dfrac{-4.88 \times 10^5}{5705.8} = \mathbf{-85.53}$ (magnitude $85.5 = 855 \times 10^{-1}$).

#### Example 4 (Application — Two-Temperature van 't Hoff Equation)
An endothermic reaction has $\Delta_r H^\circ = +57.44\text{ kJ mol}^{-1}$ and $K_1 = 10$ at $300\text{ K}$. Find $K_2$ at $330\text{ K}$ ($\approx$ use $2.303R = 19.15\text{ J K}^{-1}\text{ mol}^{-1}$).
**Solution:**
- $\log_{10}\left(\frac{K_2}{K_1}\right) = \frac{57440}{19.15}\left(\frac{330 - 300}{300 \times 330}\right) = 3000 \times \frac{30}{99000} = 0.909$.
- $\log_{10} K_2 = \log_{10}(10) + 0.909 = 1 + 0.909 = 1.909 \implies K_2 = 10^{1.909} \approx \mathbf{81.1}$. *(Heating boosted an endothermic $K$ by over $8\times$!)*

#### Example 5 (JEE Main Level — Coupling Half-Cell $\Delta G^\circ$ Values)
Given $\text{Fe}^{3+} \xrightarrow{+0.77\text{ V}} \text{Fe}^{2+}$ ($1e^-$) and $\text{Fe}^{2+} \xrightarrow{-0.44\text{ V}} \text{Fe}(s)$ ($2e^-$), calculate $E^\circ$ for $\text{Fe}^{3+} + 3e^- \to \text{Fe}(s)$ using reaction coupling.
**Solution:**
- Do **NOT** add $+0.77 + (-0.44)$ directly! Convert to $\Delta G^\circ = -nFE^\circ$:
  - Step 1: $\Delta G^\circ_1 = -(1)(F)(+0.77) = -0.77F$.
  - Step 2: $\Delta G^\circ_2 = -(2)(F)(-0.44) = +0.88F$.
- Sum: $\Delta G^\circ_3 = -0.77F + 0.88F = +0.11F$.
- Overall $n = 3$: $-3FE^\circ_3 = +0.11F \implies E^\circ_3 = -\frac{0.11}{3} = \mathbf{-0.037\text{ V}}$.

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which relation correctly connects standard Gibbs energy change ($\Delta_r G^\circ$) and equilibrium constant ($K$)?
   a) $\Delta_r G^\circ = +RT\ln K$
   b) $\Delta_r G^\circ = -RT\ln K$
   c) $\Delta_r G^\circ = -RT\log_{10} K$
   d) $\Delta_r G^\circ = -K/(RT)$

2. **[Conceptual]** If a chemical reaction has **$\Delta_r G^\circ = -20\text{ kJ mol}^{-1}$** at $298\text{ K}$, which statement about its equilibrium constant $K$ is true?
   a) $K < 1$
   b) $K = 0$
   c) $K = 1$
   d) $K > 1$

3. **[Conceptual]** At dynamic chemical equilibrium, which quantity is **always zero** regardless of the value of $K$?
   a) $\Delta_r G^\circ$
   b) $\Delta_r H^\circ$
   c) $\Delta_r G$ (actual)
   d) $\Delta_r S^\circ$

4. **[Conceptual]** On a plot of **Gibbs energy ($G$) vs extent of reaction ($\xi$)**, the equilibrium point sits at the:
   a) Maximum peak (slope $= 0$)
   b) Steepest negative slope ($\Delta_r G \ll 0$)
   c) Global minimum (slope $= 0$)
   d) Steepest positive slope ($\Delta_r G \gg 0$)

5. **[Conceptual]** In a **van 't Hoff plot** of $\log_{10} K$ (y-axis) vs $1/T$ (x-axis), an **exothermic** reaction ($\Delta_r H^\circ < 0$) produces a straight line with:
   a) Positive slope
   b) Negative slope
   c) Zero slope
   d) Vertical slope

6. **[Conceptual]** At $298\text{ K}$, the value of $2.303\,RT$ (taking $R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$) is approximately:
   a) $2.48\text{ kJ mol}^{-1}$
   b) $5.71\text{ kJ mol}^{-1}$
   c) $8.31\text{ kJ mol}^{-1}$
   d) $24.8\text{ kJ mol}^{-1}$

7. **[Conceptual]** For a reaction at $298\text{ K}$ with $\Delta_r G^\circ = +11.41\text{ kJ mol}^{-1}$, what is the equilibrium constant $K$? (Take $2.303\,RT = 5.705\text{ kJ mol}^{-1}$)
   a) $100$
   b) $10$
   c) $0.1$
   d) $0.01$

8. **[Conceptual]** If an unfavourable reaction ($\Delta G^\circ_1 = +18\text{ kJ mol}^{-1}$) is coupled with a favourable reaction ($\Delta G^\circ_2 = -30\text{ kJ mol}^{-1}$), the overall coupled process is:
   a) Non-spontaneous with $\Delta G^\circ_{\text{net}} = +12\text{ kJ mol}^{-1}$
   b) Spontaneous with $\Delta G^\circ_{\text{net}} = -12\text{ kJ mol}^{-1}$
   c) At equilibrium with $\Delta G^\circ_{\text{net}} = 0$
   d) Spontaneous with $\Delta G^\circ_{\text{net}} = -48\text{ kJ mol}^{-1}$

9. **[Conceptual]** Why can standard cell potentials ($E^\circ$) **NOT** be added directly when combining two half-reactions of different electron counts ($n_1 \neq n_2$)?
   a) $E^\circ$ is extensive, while $\Delta G^\circ$ is intensive
   b) $E^\circ$ is intensive, while $\Delta G^\circ = -nFE^\circ$ is extensive (additive!)
   c) Faraday's constant $F$ changes with temperature
   d) Electrons are not conserved

10. **[Conceptual]** When $\Delta_r G^\circ = 0$ for a reversible reaction at temperature $T$, the equilibrium constant $K$ equals:
    a) $0$
    b) $1$
    c) $2.303$
    d) $\infty$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** The plot of $\log_{10} K$ vs $\dfrac{1}{T}$ gives a straight line. The **intercept** and **slope** respectively are (where $K$ is the equilibrium constant):
    a) $\dfrac{\Delta S^\circ}{2.303\,R},\; -\dfrac{\Delta H^\circ}{2.303\,R}$
    b) $-\dfrac{\Delta S^\circ}{2.303\,R},\; \dfrac{\Delta H^\circ}{2.303\,R}$
    c) $\dfrac{2.303\,R}{\Delta H^\circ},\; \dfrac{2.303\,R}{\Delta S^\circ}$
    d) $-\dfrac{\Delta H^\circ}{2.303\,R},\; \dfrac{\Delta S^\circ}{2.303\,R}$

12. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Consider $\text{A}_2(g) + \text{B}_2(g) \rightleftharpoons 2\text{AB}(g)$ at $500\text{ K}$ with $\log_{10} K = 2.2$ and $R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$. Data at $500\text{ K}$:
    - $\text{AB}(g)$: $\Delta_f H^\circ = 32\text{ kJ mol}^{-1},\; S^\circ = 222\text{ J K}^{-1}\text{ mol}^{-1}$
    - $\text{A}_2(g)$: $\Delta_f H^\circ = 6\text{ kJ mol}^{-1},\; S^\circ = 146\text{ J K}^{-1}\text{ mol}^{-1}$
    - $\text{B}_2(g)$: $\Delta_f H^\circ = x\text{ kJ mol}^{-1},\; S^\circ = 280\text{ J K}^{-1}\text{ mol}^{-1}$
    The value of $x$ (in $\text{kJ mol}^{-1}$, nearest integer) is:
    a) $28$
    b) $49$
    c) $70$
    d) $91$

13. **[JEE Main 2024 Jan — 27 Jan Shift 2]** For a thermochemical reaction $\text{M} \to \text{N}$ at $T = 400\text{ K}$, $\Delta H^\circ = 77.2\text{ kJ mol}^{-1}$ and $\Delta S^\circ = 122\text{ J K}^{-1}\text{ mol}^{-1}$. The value of $\log_{10} K$ is approximately ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$):
    a) $-37 \times 10^{-1}$
    b) $+37 \times 10^{-1}$
    c) $-15 \times 10^{-1}$
    d) $-85 \times 10^{-1}$

14. **[JEE Main 2023 Apr — 06 Apr Shift 1]** The value of $\log_{10} K$ for the reaction $\text{A} \rightleftharpoons \text{B}$ at $298\text{ K}$ is (nearest integer):
    (Given: $\Delta H^\circ = -54.07\text{ kJ mol}^{-1},\; \Delta S^\circ = +10\text{ J K}^{-1}\text{ mol}^{-1},\; 2.303 \times 8.314 \times 298 = 5705\text{ J mol}^{-1}$)
    a) $5$
    b) $8$
    c) $10$
    d) $12$

15. **[JEE Main 2021 Aug — 31 Aug Shift 2]** Which of the following thermodynamic expressions is **incorrect**?
    a) $\Delta G_{\text{system}} = -T\Delta S_{\text{total}}$ (at constant $T, P$)
    b) $\ln K = \dfrac{\Delta H^\circ - T\Delta S^\circ}{RT}$
    c) $K = e^{-\Delta G^\circ / RT}$
    d) For isothermal reversible process, $w_{\text{rev}} = -nRT\ln\left(\dfrac{V_f}{V_i}\right)$

### Answer Key
1. b
2. d
3. c
4. c
5. a
6. b
7. d
8. b
9. b
10. b
11. a
12. c
13. a
14. c
15. b

### Step-by-Step Solutions
1. **b:** $\Delta_r G^\circ = -RT\ln K = -2.303\,RT\log_{10} K$.
2. **d:** Negative $\Delta_r G^\circ$ gives positive $\ln K$, so $K = e^{-\Delta G^\circ/RT} > 1$ (products favoured!).
3. **c:** Actual **$\Delta_r G = 0$** at equilibrium; $\Delta_r G^\circ$ equals $0$ only when $K = 1$.
4. **c:** Spontaneous change lowers $G$ until it settles at the **minimum** of the curve, where slope $= \Delta_r G = 0$.
5. **a:** Slope $= -\dfrac{\Delta_r H^\circ}{2.303\,R}$. When $\Delta_r H^\circ < 0$, the two minus signs cancel, giving a **positive** slope!
6. **b:** $2.303 \times 8.314 \times 298 = 5705\text{ J mol}^{-1} \approx \mathbf{5.71\text{ kJ mol}^{-1}}$.
7. **d:** $\log_{10} K = -\dfrac{11.41}{5.705} = -2 \implies K = 10^{-2} = \mathbf{0.01}$.
8. **b:** Coupling adds state functions: $\Delta G^\circ_{\text{net}} = +18 + (-30) = -12\text{ kJ mol}^{-1} < 0$ (spontaneous!).
9. **b:** Cell potential $E^\circ$ is intensive (non-additive); Gibbs energy $\Delta G^\circ = -nFE^\circ$ is extensive (additive!).
10. **b:** $\Delta_r G^\circ = -RT\ln K = 0 \implies \ln K = 0 \implies K = e^0 = \mathbf{1}$.
11. **a:** $\log_{10} K = \left(-\dfrac{\Delta H^\circ}{2.303\,R}\right)\dfrac{1}{T} + \dfrac{\Delta S^\circ}{2.303\,R}$, matching $y = mx + c$. Intercept $= \dfrac{\Delta S^\circ}{2.303\,R}$, slope $= -\dfrac{\Delta H^\circ}{2.303\,R}$.
12. **c:** $\Delta G^\circ = -2.303 \times 8.3 \times 500 \times 2.2 = -21026\text{ J} = -21.03\text{ kJ}$. $\Delta S^\circ = 2(222) - (146 + 280) = 444 - 426 = +18\text{ J K}^{-1}$. $\Delta H^\circ = 2(32) - (6 + x) = 58 - x\text{ kJ}$. Using $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$: $-21.03 = (58 - x) - 500(0.018) = 49 - x \implies x = 49 + 21.03 = 70.03 \approx \mathbf{70\text{ kJ mol}^{-1}}$.
13. **a:** $\Delta G^\circ = 77200 - 400(122) = 77200 - 48800 = +28400\text{ J}$. $\log_{10} K = \dfrac{-28400}{2.303 \times 8.314 \times 400} = \dfrac{-28400}{7658.9} = -3.708 \approx \mathbf{-37 \times 10^{-1}}$.
14. **c:** $\Delta G^\circ = -54.07 - 298(0.010) = -57.05\text{ kJ} = -57050\text{ J}$. $\log_{10} K = \dfrac{-(-57050)}{5705} = \mathbf{10}$.
15. **b:** Correct formula is $\ln K = -\dfrac{\Delta G^\circ}{RT} = -\dfrac{\Delta H^\circ - T\Delta S^\circ}{RT}$ — option **b** misses the leading minus sign!

---

## Unit-End Practice Set (40 Separate Questions — 20 Verified Non-Overlapping PYQs + 20 Practice MCQs)

### Questions

1. **[JEE Main 2026 Jan — 24 Jan Shift 2]** The heats of atomisation of methane ($\text{CH}_4$) and ethane ($\text{C}_2\text{H}_6$) are $x\text{ kJ mol}^{-1}$ and $y\text{ kJ mol}^{-1}$ respectively. The longest wavelength ($\lambda$) of light capable of breaking one $\text{C–C}$ bond in SI units is:
   a) $\dfrac{N_A hc}{250(4y - 6x)}$
   b) $\dfrac{hc}{1000\left(y - \frac{6x}{4}\right)}$
   c) $\dfrac{N_A hc}{250(y - 6x)}$
   d) $N_A hc\left(y - \dfrac{6x}{4}\right)^{-1}$

2. **[JEE Main 2025 Apr]** A sample of *n*-octane ($\text{C}_8\text{H}_{18}$, molar mass $114\text{ g mol}^{-1}$) weighing $1.14\text{ g}$ was completely burnt in excess oxygen inside a bomb calorimeter of heat capacity $5\text{ kJ K}^{-1}$. The temperature rose by $5\text{ K}$. The magnitude of heat of combustion of *n*-octane at constant volume is:
   a) $250\text{ kJ mol}^{-1}$
   b) $1250\text{ kJ mol}^{-1}$
   c) $2500\text{ kJ mol}^{-1}$
   d) $5000\text{ kJ mol}^{-1}$

3. **[JEE Main 2025 Apr]** Given $\Delta_{\text{sub}}H^\circ[\text{C(graphite)}] = 710$, $\Delta_{\text{C–H}}H^\circ = 414$, $\Delta_{\text{H–H}}H^\circ = 436$, and $\Delta_{\text{C=C}}H^\circ = 611\text{ kJ mol}^{-1}$. The standard enthalpy of formation $\Delta_f H^\circ$ of ethene ($\text{CH}_2\text{=CH}_2, g$) is:
   a) $-25\text{ kJ mol}^{-1}$
   b) $+25\text{ kJ mol}^{-1}$
   c) $+52\text{ kJ mol}^{-1}$
   d) $+125\text{ kJ mol}^{-1}$

4. **[JEE Main 2025 Apr]** Analyze the dissolution data for $\text{HCl}(g)$:
   (I) $\text{HCl}(g) + 10\text{H}_2\text{O}(l) \to \text{HCl}\cdot 10\text{H}_2\text{O}$, $\Delta H = -69.01\text{ kJ mol}^{-1}$
   (II) $\text{HCl}(g) + 40\text{H}_2\text{O}(l) \to \text{HCl}\cdot 40\text{H}_2\text{O}$, $\Delta H = -72.79\text{ kJ mol}^{-1}$
   Choose the **correct** statement:
   a) Dissolution of $\text{HCl}(g)$ in water is an endothermic process
   b) The heat of solution depends on the amount of solvent
   c) The heat of dilution from $\text{HCl}\cdot 10\text{H}_2\text{O}$ to $\text{HCl}\cdot 40\text{H}_2\text{O}$ is $+3.78\text{ kJ mol}^{-1}$
   d) Both (I) and (II) represent the standard enthalpy of formation of $\text{HCl}$ solution

5. **[JEE Main 2025 Apr]** One mole of an ideal gas expands isothermally and reversibly from $10\text{ dm}^3$ to $20\text{ dm}^3$ at $300\text{ K}$. Given $R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$, $\ln 10 = 2.3$, $\log_{10} 2 = 0.30$, the values of $\Delta U$, $q$, and $w$ respectively are:
   a) $0,\; +21.84\text{ kJ},\; -1.26\text{ kJ}$
   b) $0,\; -1.718\text{ kJ},\; +1.718\text{ kJ}$
   c) $0,\; +21.84\text{ kJ},\; +21.84\text{ kJ}$
   d) $0,\; +1.718\text{ kJ},\; -1.718\text{ kJ}$

6. **[JEE Main 2025 Jan]** A liquid kept inside a thermally insulated closed vessel at $25^\circ\text{C}$ is mechanically stirred from outside. Which combination of thermodynamic signs is correct?
   a) $\Delta U < 0,\; q = 0,\; w > 0$
   b) $\Delta U = 0,\; q = 0,\; w = 0$
   c) $\Delta U > 0,\; q = 0,\; w > 0$
   d) $\Delta U = 0,\; q < 0,\; w > 0$

7. **[JEE Main 2025 Jan]** At constant temperature:
   $\text{C(diamond)} \to \text{C(graphite)} + X\text{ kJ mol}^{-1}$
   $\text{C(diamond)} + \text{O}_2(g) \to \text{CO}_2(g) + Y\text{ kJ mol}^{-1}$
   $\text{C(graphite)} + \text{O}_2(g) \to \text{CO}_2(g) + Z\text{ kJ mol}^{-1}$
   Which relation is correct?
   a) $X = -Y + Z$
   b) $-X = Y + Z$
   c) $X = Y + Z$
   d) $X = Y - Z$

8. **[JEE Main 2025 Jan]** $500\text{ J}$ of energy is transferred as heat to $0.5\text{ mol}$ of Argon (monatomic ideal gas) at $298\text{ K}$ and constant pressure $1.00\text{ atm}$. Taking $R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$, the final temperature and internal energy change $\Delta U$ respectively are closest to:
   a) $378\text{ K}$ and $500\text{ J}$
   b) $368\text{ K}$ and $500\text{ J}$
   c) $348\text{ K}$ and $300\text{ J}$
   d) $378\text{ K}$ and $300\text{ J}$

9. **[JEE Main 2025 Jan]** The standard enthalpy and standard entropy of decomposition of $\text{N}_2\text{O}_4(g)$ into $2\text{NO}_2(g)$ are $+55.0\text{ kJ mol}^{-1}$ and $+175.0\text{ J K}^{-1}\text{ mol}^{-1}$ respectively. The standard Gibbs free energy change $\Delta_r G^\circ$ at $25^\circ\text{C}$ ($298\text{ K}$) is:
   a) $+2850\text{ J mol}^{-1}$
   b) $-2850\text{ J mol}^{-1}$
   c) $+50625\text{ J mol}^{-1}$
   d) $+107150\text{ J mol}^{-1}$

10. **[JEE Main 2025 Jan]** Which mixing of $1\text{ M}$ acid and $1\text{ M}$ base produces the **largest increase in temperature**?
    a) $30\text{ mL CH}_3\text{COOH} + 30\text{ mL NaOH}$
    b) $45\text{ mL CH}_3\text{COOH} + 25\text{ mL NaOH}$
    c) $30\text{ mL HCl} + 30\text{ mL NaOH}$
    d) $50\text{ mL HCl} + 20\text{ mL NaOH}$

11. **[JEE Main 2025 Jan]** Standard enthalpies of combustion/reaction ($\text{kJ mol}^{-1}$):
    $\text{C}_2\text{H}_6(g) + \frac{7}{2}\text{O}_2(g) \to 2\text{CO}_2(g) + 3\text{H}_2\text{O}(l)$, $\Delta H^\circ_1 = -1550$
    $\text{C(graphite)} + \text{O}_2(g) \to \text{CO}_2(g)$, $\Delta H^\circ_2 = -393.5$
    $\text{H}_2(g) + \frac{1}{2}\text{O}_2(g) \to \text{H}_2\text{O}(l)$, $\Delta H^\circ_3 = -286$
    The **magnitude** of $\Delta_f H^\circ(\text{C}_2\text{H}_6, g)$ is:
    a) $85\text{ kJ mol}^{-1}$
    b) $95\text{ kJ mol}^{-1}$
    c) $105\text{ kJ mol}^{-1}$
    d) $190\text{ kJ mol}^{-1}$

12. **[JEE Main 2025 Jan]** Formation enthalpies $\Delta_f H^\circ$ for $\text{H}(g)$ and $\text{O}(g)$ are $+220.0$ and $+250.0\text{ kJ mol}^{-1}$ respectively at $298.15\text{ K}$, and $\Delta_f H^\circ[\text{H}_2\text{O}(g)] = -242.0\text{ kJ mol}^{-1}$. The average bond enthalpy of the $\text{O–H}$ bond in water vapour is:
    a) $356\text{ kJ mol}^{-1}$
    b) $466\text{ kJ mol}^{-1}$
    c) $498\text{ kJ mol}^{-1}$
    d) $932\text{ kJ mol}^{-1}$

13. **[JEE Main 2025 Jan]** Given $\Delta_f H^\circ[\text{CO}_2(g)] = -393.5\text{ kJ mol}^{-1}$, $\Delta_f H^\circ[\text{H}_2\text{O}(l)] = -286.0\text{ kJ mol}^{-1}$, and heat of combustion of benzene $\Delta_c H^\circ[\text{C}_6\text{H}_6(l)] = -3267.0\text{ kJ mol}^{-1}$. The enthalpy of formation $\Delta_f H^\circ$ of benzene is:
    a) $-48\text{ kJ mol}^{-1}$
    b) $+48\text{ kJ mol}^{-1}$
    c) $+96\text{ kJ mol}^{-1}$
    d) $-96\text{ kJ mol}^{-1}$

14. **[JEE Main 2024 Apr — 04 Apr Shift 1]** The enthalpy change for hydrogenation of ethene ($\text{C}_2\text{H}_4 + \text{H}_2 \to \text{C}_2\text{H}_6$) using bond energies $\text{C–H} = 414$, $\text{C–C} = 347$, $\text{C=C} = 615$, and $\text{H–H} = 435\text{ kJ mol}^{-1}$ is:
    a) $+125\text{ kJ}$
    b) $-125\text{ kJ}$
    c) $-250\text{ kJ}$
    d) $+250\text{ kJ}$

15. **[JEE Main 2024 Apr — 06 Apr Shift 1]** An ideal gas ($C_{V,m} = \frac{5}{2}R$) initially at $298\text{ K}$ and $5\text{ atm}$ expands **adiabatically against a constant external pressure of $1\text{ atm}$** until its volume doubles ($V_2 = 2V_1$). The final temperature (nearest integer) is:
    a) $250\text{ K}$
    b) $274\text{ K}$
    c) $286\text{ K}$
    d) $298\text{ K}$

16. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Choose the correct option for **free expansion of an ideal gas under adiabatic conditions**:
    a) $q = 0,\; \Delta T \neq 0,\; w = 0$
    b) $q = 0,\; \Delta T < 0,\; w \neq 0$
    c) $q \neq 0,\; \Delta T = 0,\; w = 0$
    d) $q = 0,\; \Delta T = 0,\; w = 0$

17. **[JEE Main 2024 Jan — 30 Jan Shift 2]** Given $2\text{Fe}(s) + \frac{3}{2}\text{O}_2(g) \to \text{Fe}_2\text{O}_3(s)$, $\Delta H^\circ = -822\text{ kJ mol}^{-1}$ and $\text{C}(s) + \frac{1}{2}\text{O}_2(g) \to \text{CO}(g)$, $\Delta H^\circ = -110\text{ kJ mol}^{-1}$. The enthalpy change for $3\text{C}(s) + \text{Fe}_2\text{O}_3(s) \to 2\text{Fe}(s) + 3\text{CO}(g)$ is:
    a) $-492\text{ kJ mol}^{-1}$
    b) $+492\text{ kJ mol}^{-1}$
    c) $+712\text{ kJ mol}^{-1}$
    d) $+1152\text{ kJ mol}^{-1}$

18. **[JEE Main 2023 Apr — 11 Apr Shift 1]** Solid thermite fuel contains $\text{Fe}_2\text{O}_3$ and $\text{Al}$ in molar ratio $1:2$ ($\text{Fe}_2\text{O}_3 + 2\text{Al} \to 2\text{Fe} + \text{Al}_2\text{O}_3$). Given $\Delta_f H^\circ(\text{Al}_2\text{O}_3) = -1700$, $\Delta_f H^\circ(\text{Fe}_2\text{O}_3) = -840\text{ kJ mol}^{-1}$ and molar masses $\text{Fe}=56,\; \text{Al}=27,\; \text{O}=16\text{ g mol}^{-1}$, the heat evolved per gram of mixture (nearest integer) is:
    a) $2\text{ kJ g}^{-1}$
    b) $4\text{ kJ g}^{-1}$
    c) $8\text{ kJ g}^{-1}$
    d) $16\text{ kJ g}^{-1}$

19. **[JEE Main 2021 Jul — 20 Jul Shift 2]** For a reaction $\text{A} \to \text{B}$ at $300\text{ K}$, $\Delta G = -49.4\text{ kJ mol}^{-1}$ and $\Delta H = +51.4\text{ kJ mol}^{-1}$. The entropy change $\Delta S$ of the reaction is:
    a) $+6.7\text{ J K}^{-1}\text{ mol}^{-1}$
    b) $+336\text{ J K}^{-1}\text{ mol}^{-1}$
    c) $-336\text{ J K}^{-1}\text{ mol}^{-1}$
    d) $+100.8\text{ J K}^{-1}\text{ mol}^{-1}$

20. **[JEE Main 2021 Feb — 26 Feb Shift 1]** For a reaction $\text{A} + \text{B} \rightleftharpoons \text{C} + \text{D}$, $\Delta_r H^\circ = +80\text{ kJ mol}^{-1}$ and $\Delta_r S^\circ = 2T\text{ J K}^{-1}\text{ mol}^{-1}$. The minimum temperature at which the reaction becomes spontaneous is:
    a) $100\text{ K}$
    b) $141\text{ K}$
    c) $200\text{ K}$
    d) $400\text{ K}$

21. **[Practice]** A gas expands from $2\text{ L}$ to $6\text{ L}$ against a constant opposing pressure of $3\text{ bar}$ while absorbing $800\text{ J}$ of heat. What is $\Delta U$?
    a) $-400\text{ J}$
    b) $+400\text{ J}$
    c) $+2000\text{ J}$
    d) $+788\text{ J}$

22. **[Practice]** Which of the following sets consists purely of **state functions**?
    a) $q,\; w,\; U$
    b) $P,\; V,\; q$
    c) $U,\; H,\; S,\; G$
    d) $H,\; S,\; w$

23. **[Practice]** For a **monatomic** ideal gas, the heat capacity ratio $\gamma = C_p / C_V$ equals:
    a) $1.33$
    b) $1.40$
    c) $1.50$
    d) $1.67$

24. **[Practice]** When $1\text{ mol}$ of solid **$\text{X}$** has $\Delta_{\text{sub}}H = 101\text{ kJ mol}^{-1}$ and $\Delta_{\text{fus}}H = 2.8\text{ kJ mol}^{-1}$, its $\Delta_{\text{vap}}H$ at the same temperature is:
    a) $98.2\text{ kJ mol}^{-1}$
    b) $103.8\text{ kJ mol}^{-1}$
    c) $50.5\text{ kJ mol}^{-1}$
    d) $2.8\text{ kJ mol}^{-1}$

25. **[Practice]** Which species has the **highest** standard molar entropy $S^\circ$ at $298\text{ K}$ and $1\text{ bar}$?
    a) $\text{H}_2\text{O}(s)$
    b) $\text{H}_2\text{O}(l)$
    c) $\text{H}_2\text{O}(g)$
    d) $\text{C(diamond)}$

26. **[Practice]** Calculate $\Delta_c H^\circ - \Delta_c U^\circ$ for $\text{C}_2\text{H}_4(g) + 3\text{O}_2(g) \to 2\text{CO}_2(g) + 2\text{H}_2\text{O}(l)$ at $300\text{ K}$. ($R = 8.3\text{ J K}^{-1}\text{ mol}^{-1}$)
    a) $+4.98\text{ kJ mol}^{-1}$
    b) $-4.98\text{ kJ mol}^{-1}$
    c) $-2.49\text{ kJ mol}^{-1}$
    d) $0$

27. **[Practice]** If $200\text{ mL}$ of $0.2\text{ M HCl}$ is mixed with $300\text{ mL}$ of $0.1\text{ M NaOH}$ ($\Delta_{\text{neut}}H = -57.1\text{ kJ mol}^{-1}$, $c = 4.18\text{ J g}^{-1}\text{ K}^{-1}$, $\rho = 1\text{ g mL}^{-1}$), the temperature rise is closest to:
    a) $0.41^\circ\text{C}$
    b) $0.82^\circ\text{C}$
    c) $1.64^\circ\text{C}$
    d) $2.73^\circ\text{C}$

28. **[Practice]** For a reaction at $298\text{ K}$, $K = 10^{-5}$. What is $\Delta_r G^\circ$? (Take $2.303\,RT = 5.705\text{ kJ mol}^{-1}$)
    a) $-28.53\text{ kJ mol}^{-1}$
    b) $+28.53\text{ kJ mol}^{-1}$
    c) $+5.71\text{ kJ mol}^{-1}$
    d) $-5.71\text{ kJ mol}^{-1}$

29. **[Practice]** In a cyclic process on a $P$ (y-axis) vs $V$ (x-axis) graph, a rectangular loop runs **clockwise** between $P = 1\text{ bar}, 3\text{ bar}$ and $V = 2\text{ L}, 7\text{ L}$. What is the net work done $w$?
    a) $+1000\text{ J}$
    b) $-1000\text{ J}$
    c) $-10\text{ J}$
    d) $0$

30. **[Practice]** The enthalpy of hydration of anhydrous $\text{CuSO}_4(s)$ to $\text{CuSO}_4\cdot 5\text{H}_2\text{O}(s)$, given $\Delta_{\text{sol}}H(\text{CuSO}_4) = -70\text{ kJ mol}^{-1}$ and $\Delta_{\text{sol}}H(\text{CuSO}_4\cdot 5\text{H}_2\text{O}) = +12\text{ kJ mol}^{-1}$, is:
    a) $-58\text{ kJ mol}^{-1}$
    b) $+58\text{ kJ mol}^{-1}$
    c) $-82\text{ kJ mol}^{-1}$
    d) $+82\text{ kJ mol}^{-1}$

31. **[Practice]** For $\text{A}(g) \to 2\text{B}(g)$, which signs of $\Delta H$ and $\Delta S$ guarantee spontaneity at **high temperature only**?
    a) $\Delta H < 0,\; \Delta S > 0$
    b) $\Delta H > 0,\; \Delta S > 0$
    c) $\Delta H < 0,\; \Delta S < 0$
    d) $\Delta H > 0,\; \Delta S < 0$

32. **[Practice]** Calculate $\Delta S_{\text{sys}}$ when $1\text{ mol}$ of an ideal gas expands isothermally from $4\text{ L}$ to $40\text{ L}$. ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)
    a) $+19.15\text{ J K}^{-1}$
    b) $-19.15\text{ J K}^{-1}$
    c) $+8.31\text{ J K}^{-1}$
    d) $0$

33. **[Practice]** For $\text{S}(g) + \frac{3}{2}\text{O}_2(g) \to \text{SO}_3(g) + 2x\text{ kcal}$ and $\text{SO}_2(g) + \frac{1}{2}\text{O}_2(g) \to \text{SO}_3(g) + y\text{ kcal}$, the heat of formation of $\text{SO}_2(g)$ is:
    a) $(2x + y)\text{ kcal}$
    b) $(y - 2x)\text{ kcal}$
    c) $(x + y)\text{ kcal}$
    d) $(2x - y)\text{ kcal}$

34. **[Practice]** Which intensive property does **NOT** change when you double the quantity of a gas at fixed $T$ and $V$?
    a) Total pressure $P$
    b) Number of moles $n$
    c) Total internal energy $U$
    d) Molar mass $M$

35. **[Practice]** Calculate the standard enthalpy of reaction $\text{FeO}(s) + \text{C(graphite)} \to \text{Fe}(s) + \text{CO}(g)$ using $\Delta_f H^\circ(\text{CO}) = -110.5\text{ kJ mol}^{-1}$ and $\Delta_f H^\circ(\text{FeO}) = -266.3\text{ kJ mol}^{-1}$.
    a) $-376.8\text{ kJ mol}^{-1}$
    b) $+376.8\text{ kJ mol}^{-1}$
    c) $+155.8\text{ kJ mol}^{-1}$
    d) $-155.8\text{ kJ mol}^{-1}$

36. **[Practice]** The **average** heat released when $1\text{ mol}$ of $\text{H}^+(aq)$ reacts with $1\text{ mol}$ of $\text{OH}^-(aq)$ from strong acid + strong base is:
    a) $-13.7\text{ kJ mol}^{-1}$
    b) $-57.1\text{ kJ mol}^{-1}$
    c) $-114.2\text{ kJ mol}^{-1}$
    d) $+57.1\text{ kJ mol}^{-1}$

37. **[Practice]** For a reversible reaction at equilibrium at $400\text{ K}$, if $\Delta H^\circ = +60\text{ kJ mol}^{-1}$, then $\Delta S^\circ$ must equal:
    a) $+150\text{ J K}^{-1}\text{ mol}^{-1}$
    b) $-150\text{ J K}^{-1}\text{ mol}^{-1}$
    c) $+0.15\text{ J K}^{-1}\text{ mol}^{-1}$
    d) $+240\text{ J K}^{-1}\text{ mol}^{-1}$

38. **[Practice]** Compare bond dissociation energies of $\text{H}_2$ ($E_H$) and $\text{D}_2$ ($E_D$) at $298\text{ K}$:
    a) $E_H = 2E_D$
    b) $E_H = E_D$
    c) $E_H \approx E_D - 7.5\text{ kJ mol}^{-1}$
    d) $E_H \approx E_D + 7.5\text{ kJ mol}^{-1}$

39. **[Practice]** When $1\text{ mol}$ of liquid $\text{CCl}_4$ ($M = 154\text{ g mol}^{-1}$) has $\Delta_{\text{vap}}H^\circ = 30.5\text{ kJ mol}^{-1}$, the heat needed to vaporize $77\text{ g}$ of $\text{CCl}_4$ at its boiling point is:
    a) $7.63\text{ kJ}$
    b) $15.25\text{ kJ}$
    c) $30.50\text{ kJ}$
    d) $61.00\text{ kJ}$

40. **[Practice]** If a galvanic cell delivers $E^\circ_{\text{cell}} = +1.10\text{ V}$ with $n = 2\text{ mol }e^-$ transferred ($F = 96500\text{ C mol}^{-1}$), then $\Delta_r G^\circ$ is:
    a) $-106.15\text{ kJ mol}^{-1}$
    b) $-212.3\text{ kJ mol}^{-1}$
    c) $+212.3\text{ kJ mol}^{-1}$
    d) $-53.08\text{ kJ mol}^{-1}$

### Answer Key
1. a
2. c
3. b
4. b
5. d
6. c
7. d
8. c
9. a
10. c
11. b
12. b
13. b
14. b
15. b
16. d
17. b
18. b
19. b
20. c
21. a
22. c
23. d
24. a
25. c
26. b
27. b
28. b
29. b
30. c
31. b
32. a
33. b
34. d
35. c
36. b
37. a
38. c
39. b
40. b

### Detailed Explanations
1. **a:** $\text{CH}_4$ has $4\,\text{C–H}$ bonds: $E_{\text{C–H}} = x/4$. $\text{C}_2\text{H}_6$ has $1\,\text{C–C} + 6\,\text{C–H}$ bonds: $E_{\text{C–C}} = y - \frac{6x}{4} = \frac{4y - 6x}{4}\text{ kJ mol}^{-1} = 250(4y - 6x)\text{ J mol}^{-1}$. Energy per single bond $= \frac{250(4y - 6x)}{N_A}\text{ J}$. Thus $\lambda = \frac{hc}{E} = \dfrac{N_A hc}{250(4y - 6x)}$.
2. **c:** Moles of *n*-octane $= 1.14 / 114 = 0.01\text{ mol}$. Heat evolved $= C\Delta T = 5 \times 5 = 25\text{ kJ}$. Per mole: $25 / 0.01 = \mathbf{2500\text{ kJ mol}^{-1}}$.
3. **b:** $2\text{C(graphite)} + 2\text{H}_2(g) \to \text{CH}_2\text{=CH}_2(g)$. Energy required to atomize reactants $= 2(710) + 2(436) = 1420 + 872 = 2292\text{ kJ}$. Bonds formed in $\text{C}_2\text{H}_4$: $1\,\text{C=C} + 4\,\text{C–H} = 611 + 4(414) = 611 + 1656 = 2267\text{ kJ}$. Thus $\Delta_f H^\circ = 2292 - 2267 = \mathbf{+25\text{ kJ mol}^{-1}}$.
4. **b:** Both $\Delta H$ values are negative (exothermic, eliminating a). Dilution enthalpy is $-72.79 - (-69.01) = -3.78\text{ kJ mol}^{-1}$ (not $+3.78$, eliminating c). Formation requires elements (eliminating d). Clearly, **heat of solution depends on the amount of solvent**!
5. **d:** Isothermal ideal gas $\implies \Delta U = 0$. $\ln 2 = 2.3 \times 0.30 = 0.69$. $w = -nRT\ln(V_2/V_1) = -1 \times 8.3 \times 300 \times 0.69 = -1718.1\text{ J} = \mathbf{-1.718\text{ kJ}}$; $q = -w = \mathbf{+1.718\text{ kJ}}$.
6. **c:** Thermally insulated $\implies q = 0$. Mechanical stirring does work *on* the liquid $\implies w > 0$. By First Law, $\Delta U = q + w = w > 0$!
7. **d:** Rewrite with $\Delta H$: (1) $\Delta H_1 = -X$, (2) $\Delta H_2 = -Y$, (3) $\Delta H_3 = -Z$. Equation (2) $-$ Equation (3) gives Equation (1): $-X = -Y - (-Z) = Z - Y \implies \mathbf{X = Y - Z}$.
8. **c:** At constant pressure ($1.00\text{ atm}$), monatomic Ar has $C_p = \frac{5}{2}R$ and $C_V = \frac{3}{2}R$. $\Delta U = \frac{C_V}{C_p}q_P = \frac{3}{5}(500) = \mathbf{300\text{ J}}$. And $500 = 0.5 \times \frac{5}{2}(8.3)\Delta T \implies \Delta T = 48.2\text{ K} \implies T_f = 298 + 48.2 \approx 346.2\text{ K}$ (matches the official JEE option **348 K and 300 J**!).
9. **a:** $\Delta_r G^\circ = \Delta H^\circ - T\Delta S^\circ = 55000 - 298 \times 175 = 55000 - 52150 = \mathbf{+2850\text{ J mol}^{-1}}$.
10. **c:** Largest $\Delta T$ needs strong acid + strong base (full $-57.1\text{ kJ mol}^{-1}$!) with maximum mmol neutralized per minimum total volume: `c` gives $30\text{ mmol}$ in $60\text{ mL}$ ($0.50\text{ mmol mL}^{-1}$), beating `d` ($20\text{ mmol}/70\text{ mL}$) and weak-acid mixtures `a`, `b`.
11. **b:** Target: $2\text{C(s)} + 3\text{H}_2(g) \to \text{C}_2\text{H}_6(g)$. Apply $2(2) + 3(3) - (1)$: $2(-393.5) + 3(-286) - (-1550) = -787 - 858 + 1550 = -95\text{ kJ mol}^{-1}$. Magnitude $= \mathbf{95\text{ kJ mol}^{-1}}$.
12. **b:** $\text{H}_2(g) + \frac{1}{2}\text{O}_2(g) \to \text{H}_2\text{O}(g)$: breaking into $2\text{H}(g) + \text{O}(g)$ needs $2(220) + 250 = 690\text{ kJ}$. Thus $-242 = 690 - 2\,\text{BE}(\text{O–H}) \implies 2\,\text{BE}(\text{O–H}) = 932 \implies \text{BE}(\text{O–H}) = \mathbf{466\text{ kJ mol}^{-1}}$.
13. **b:** $\text{C}_6\text{H}_6 + \frac{15}{2}\text{O}_2 \to 6\text{CO}_2 + 3\text{H}_2\text{O}$: $-3267 = 6(-393.5) + 3(-286.0) - \Delta_f H^\circ(\text{C}_6\text{H}_6) = -2361 - 858 - \Delta_f H^\circ = -3219 - \Delta_f H^\circ \implies \Delta_f H^\circ = 3267 - 3219 = \mathbf{+48\text{ kJ mol}^{-1}}$.
14. **b:** Broken: $1\,\text{C=C} + 1\,\text{H–H} = 615 + 435 = 1050\text{ kJ}$. Formed: $1\,\text{C–C} + 2\,\text{C–H}$ (net new!) $= 347 + 2(414) = 1175\text{ kJ}$. $\Delta H = 1050 - 1175 = \mathbf{-125\text{ kJ}}$.
15. **b:** Adiabatic irreversible ($q=0$): $nC_V(T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1)$. Since $V_2 = 2V_1$, $V_2 - V_1 = V_1 = \frac{nRT_1}{P_1}$. Cancel $nR$: $\frac{5}{2}(T_2 - 298) = -1\cdot\frac{298}{5} \implies T_2 - 298 = -\frac{2}{5}\times\frac{298}{5} = -23.84 \implies T_2 = 274.16 \approx \mathbf{274\text{ K}}$.
16. **d:** Vacuum gives $P_{\text{ext}} = 0 \implies w = 0$. Adiabatic gives $q = 0$. First Law gives $\Delta U = 0$, and for an ideal gas $\Delta U = 0 \implies \Delta T = 0$!
17. **b:** Target $= 3\times(2) - (1) = 3(-110) - (-822) = -330 + 822 = \mathbf{+492\text{ kJ mol}^{-1}}$.
18. **b:** $\Delta_r H^\circ = -1700 - (-840) = -860\text{ kJ}$. Mass of $1\text{ mol Fe}_2\text{O}_3 + 2\text{ mol Al} = [2(56)+3(16)] + 2(27) = 160 + 54 = 214\text{ g}$. Heat per gram $= 860/214 = 4.02 \approx \mathbf{4\text{ kJ g}^{-1}}$.
19. **b:** $\Delta G = \Delta H - T\Delta S \implies \Delta S = \dfrac{\Delta H - \Delta G}{T} = \dfrac{[51.4 - (-49.4)] \times 1000}{300} = \dfrac{100800}{300} = \mathbf{+336\text{ J K}^{-1}\text{ mol}^{-1}}$.
20. **c:** Spontaneous when $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ < 0 \implies 80000 - T(2T) < 0 \implies 2T^2 > 80000 \implies T^2 > 40000 \implies T > \mathbf{200\text{ K}}$.
21. **a:** $w = -3\text{ bar} \times (6-2)\text{ L} = -12\text{ L}\cdot\text{bar} = -1200\text{ J}$. $\Delta U = +800 + (-1200) = \mathbf{-400\text{ J}}$.
22. **c:** $U, H, S$, and $G$ depend strictly on initial and final states (all state functions!).
23. **d:** Monatomic ideal gas: $C_p = \frac{5}{2}R, C_V = \frac{3}{2}R \implies \gamma = 5/3 \approx \mathbf{1.67}$.
24. **a:** $\Delta_{\text{vap}}H = \Delta_{\text{sub}}H - \Delta_{\text{fus}}H = 101 - 2.8 = \mathbf{98.2\text{ kJ mol}^{-1}}$.
25. **c:** Gas phase ($\text{H}_2\text{O}(g)$) possesses dramatically greater freedom of motion than liquids or crystalline solids.
26. **b:** $\Delta n_g = 2 - (1+3) = -2$. $\Delta H - \Delta U = \Delta n_g RT = (-2)(8.3)(300)/1000 = \mathbf{-4.98\text{ kJ mol}^{-1}}$.
27. **b:** $\text{HCl} = 40\text{ mmol}$, $\text{NaOH} = 30\text{ mmol}$ (limiting!). $q = 0.030 \times 57100 = 1713\text{ J}$. Total mass $= 500\text{ g}$. $\Delta T = 1713/(500 \times 4.18) = \mathbf{0.82^\circ\text{C}}$.
28. **b:** $\Delta_r G^\circ = -5.705 \times \log_{10}(10^{-5}) = -5.705 \times (-5) = \mathbf{+28.53\text{ kJ mol}^{-1}}$.
29. **b:** Area $= \Delta P \times \Delta V = (3-1)\text{ bar} \times (7-2)\text{ L} = 10\text{ L}\cdot\text{bar} = 1000\text{ J}$. Clockwise $P\text{–}V$ loop = net work done *by* system $\implies \mathbf{-1000\text{ J}}$.
30. **c:** $\Delta_{\text{hyd}}H = \Delta_{\text{sol}}H(\text{anhydrous}) - \Delta_{\text{sol}}H(\text{hydrate}) = -70 - (+12) = \mathbf{-82\text{ kJ mol}^{-1}}$.
31. **b:** Both $\Delta H > 0$ and $\Delta S > 0$ make $-T\Delta S$ dominate only at **high $T$** ($T > \Delta H/\Delta S$).
32. **a:** $\Delta S_{\text{sys}} = 2.303 \times 1 \times 8.314 \times \log_{10}(40/4) = 2.303 \times 8.314 \times 1 = \mathbf{+19.15\text{ J K}^{-1}}$.
33. **b:** Eq(1): $\Delta H_1 = -2x$; Eq(2): $\Delta H_2 = -y$. Subtract Eq(1) $-$ Eq(2): $\text{S} + \text{O}_2 \to \text{SO}_2$, $\Delta H = -2x - (-y) = \mathbf{(y - 2x)\text{ kcal}}$.
34. **d:** Doubling $n$ at constant $T, V$ doubles $P$ and $U$, but **molar mass $M$** stays completely unchanged!
35. **c:** $\Delta_r H^\circ = [0 + (-110.5)] - [-266.3 + 0] = -110.5 + 266.3 = \mathbf{+155.8\text{ kJ mol}^{-1}}$.
36. **b:** Universal neutralization enthalpy of $1\text{ mol H}^+ + 1\text{ mol OH}^-$ is **$-57.1\text{ kJ mol}^{-1}$** ($-13.7\text{ kcal mol}^{-1}$).
37. **a:** $\Delta S^\circ = \frac{\Delta H^\circ}{T} = \frac{60000}{400} = \mathbf{+150\text{ J K}^{-1}\text{ mol}^{-1}}$.
38. **c:** Heavier isotope deuterium gives a slightly stronger bond ($443.4$ vs $435.9\text{ kJ mol}^{-1}$), so $E_H \approx E_D - 7.5\text{ kJ mol}^{-1}$.
39. **b:** Moles $= 77/154 = 0.5\text{ mol}$. Heat $= 0.5 \times 30.5 = \mathbf{15.25\text{ kJ}}$.
40. **b:** $\Delta_r G^\circ = -nFE^\circ_{\text{cell}} = -2 \times 96500 \times 1.10 = -212300\text{ J} = \mathbf{-212.3\text{ kJ mol}^{-1}}$.
