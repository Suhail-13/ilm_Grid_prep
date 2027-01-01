# Unit 05: States of Matter: Gases and Liquids (Class 11)

## Complete List of AMUEEE Topics

- **Topic 5.1: Gas Laws, Ideal & Real Gases and Molecular Speeds** — Three states of matter; intermolecular interactions (London dispersion, dipole–dipole, dipole–induced dipole, hydrogen bonding) and role in melting and boiling points; pressure, temperature (Kelvin scale), volume, mole and Avogadro's number; Boyle's law, Charles's law, Gay-Lussac's law and Avogadro's law; combined gas law, ideal gas equation ($PV = nRT$), density form, ideal-gas isothermal work bridge, Dalton's law of partial pressures and Graham's law (shortcut); elementary kinetic molecular theory, average translational kinetic energy and molecular speeds ($v_{mp}$, $v_{avg}$, $v_{rms}$); deviation from ideal behaviour, compressibility factor ($Z$), van der Waals equation, Boyle temperature, liquefaction of gases and critical constants ($T_c, P_c, V_c$).
- **Topic 5.2: Liquid State — Vapour Pressure, Viscosity and Surface Tension** — Qualitative treatment (no heavy derivations): structure of the liquid state; evaporation versus boiling and equilibrium vapour pressure; boiling point versus external pressure (normal vs standard boiling point, altitude, pressure cooker, vacuum distillation); surface tension and surface energy (inward pull vs balanced bulk pull, spherical drops, meniscus, capillary action, detergents, temperature and $T_c$); viscosity (internal friction, laminar flow, units including poise and $\text{Pa s}$, H-bonding and molecular size effects, opposite temperature effects in liquids versus gases).

---

## Topic 5.1: Gas Laws, Ideal & Real Gases and Molecular Speeds

#### Ground-Zero Foundation

Suppose you have never studied chemistry before. Look around your room at three familiar things: an **ice cube** (solid), **drinking water** (liquid), and the **air** you breathe (gas). All three are made of invisibly tiny particles (atoms or molecules) that are **always moving and jiggling**. The single battle that decides whether a substance is a solid, a liquid, or a gas is a **tug-of-war between two things**:

1. **Intermolecular glue (Intermolecular forces):** Weak electrical pulls between neighboring molecules trying to hold them together.
2. **Thermal energy (Jiggling / kinetic energy):** Heat energy making molecules fly apart. Heating always increases this jiggling.

- **Solid:** Glue easily beats jiggling. Particles are locked tightly in place (only vibrate). Fixed shape, fixed volume, practically incompressible.
- **Liquid:** Glue and jiggling are roughly matched. Particles stay close and slide past one another. No fixed shape (takes container shape), fixed volume, very hard to compress.
- **Gas:** Jiggling crushes glue. Particles zoom far apart in empty space, hitting walls randomly. No fixed shape, no fixed volume, **highly compressible**!

Before touching any gas equation, you must know **four basic physical quantities** used to describe a gas in a box:

1. **Volume ($V$):** How much 3D space the gas can roam in (equal to the container's volume!).
   - $1\text{ L} = 1\text{ dm}^3 = 1000\text{ mL} = 1000\text{ cm}^3 = 10^{-3}\text{ m}^3$
   - $1\text{ m}^3 = 1000\text{ L}$
2. **Pressure ($P$):** When billions of invisible gas particles slam into the walls of a balloon or tyre every second, the steady push they create per unit area is called **pressure** ($P = F/A$). More hits, or harder hits, means higher pressure.
   - SI unit: **pascal** ($\text{Pa} = \text{N m}^{-2}$).
   - Standard sea-level atmosphere: $1\text{ atm} = 1.01325\text{ bar} = 1.01325 \times 10^5\text{ Pa} = 760\text{ mmHg} = 760\text{ torr}$.
   - IUPAC standard bar: $1\text{ bar} = 10^5\text{ Pa} = 750\text{ mmHg}$ (approximately $0.987\text{ atm}$).
3. **Temperature ($T$) and the Kelvin Scale:** Temperature measures the **average kinetic energy (speediness)** of the molecules. Why does Celsius fail inside gas law ratios? Because $0\,^\circ\text{C}$ does **not** mean "zero particle motion"—ice melts there and air particles still fly at hundreds of metres per second! If you doubled $10\,^\circ\text{C}$ to $20\,^\circ\text{C}$, the molecules do NOT double their energy. To fix this, scientists use the **Kelvin (absolute) scale**, where $0\text{ K}$ (**absolute zero**, $-273.15\,^\circ\text{C}$) truly represents the lowest possible thermal motion:
   $$T(\text{K}) = t(^\circ\text{C}) + 273.15 \quad (\text{usually } +273 \text{ in fast exam calculations})$$
   **Golden rule:** Always convert Celsius to Kelvin **before** plugging $T$ into any gas formula!
4. **Amount of Gas — Mole ($n$) and Avogadro's Number ($N_A$):** Individual molecules are ridiculously tiny, so chemists count them in giant packets called **moles**, just like buying eggs by the dozen. One mole always contains **Avogadro's number** of particles:
   $$N_A = 6.022 \times 10^{23}\text{ particles mol}^{-1}$$
   $$n = \frac{\text{mass }(m)}{\text{molar mass }(M)} = \frac{\text{number of molecules }(N)}{N_A}$$

**What holds molecules together? The Intermolecular Forces (van der Waals + Hydrogen Bonding):**
These forces are much weaker than true chemical bonds inside a molecule (covalent or ionic bonds), yet they control **melting point**, **boiling point**, and **how easily a gas turns into a liquid**:

- **London Dispersion Forces (Instantaneous dipole–induced dipole):** Present in **every** atom and molecule on Earth, even completely nonpolar ones like $\text{He}, \text{Ar}, \text{N}_2, \text{CH}_4$. Electrons slosh around randomly; for an instant, one side of an atom has slightly more electron cloud ($\delta^-$) and the other has less ($\delta^+$). That momentary tilt nudges a neighbour's electrons to tilt too, creating a tiny attraction ($E \propto 1/r^6$). **Bigger electron cloud (higher molar mass / larger surface area / greater polarizability) means stronger London forces and higher boiling point** ($\text{He} < \text{Ne} < \text{Ar} < \text{Kr} < \text{Xe}$).
- **Dipole–Dipole Forces (Keesom forces):** Between permanently **polar** molecules (like $\text{HCl}, \text{SO}_2, \text{CHCl}_3$) where one end is permanently $\delta^+$ and the other is permanently $\delta^-$. Opposite ends attract! Stronger than London forces for molecules of similar size. ($E \propto 1/r^3$ for fixed dipoles, $1/r^6$ for rotating dipoles.)
- **Dipole–Induced Dipole Forces (Debye forces):** Between one **polar** molecule and one **nonpolar** molecule (for example, $\text{HCl}$ next to $\text{Ar}$, or polar $\text{H}_2\text{O}$ interacting with nonpolar $\text{O}_2$ dissolved in pond water so fish can breathe!). The permanent dipole temporarily shifts the neighbour's electron cloud ($E \propto 1/r^6$).
- **Hydrogen Bonding (H-Bond):** A supercharged special case of dipole–dipole attraction! It occurs **only** when a hydrogen atom is covalently bonded to one of the three tiny, strongly electronegative atoms **F, O, or N**, and that $\delta^+$ hydrogen is pulled toward a lone pair on **another F, O, or N** atom (remember **"FON"**!).
  - *Intermolecular H-bonding* (between separate molecules, as in $\text{H}_2\text{O}, \text{HF}, \text{NH}_3$, *p*-nitrophenol) holds neighbours tightly, **dramatically raising boiling points**! That is why $\text{H}_2\text{O}$ boils at $100\,^\circ\text{C}$ while heavier $\text{H}_2\text{S}$ boils at $-60\,^\circ\text{C}$.
  - *Intramolecular H-bonding* (inside the **same** molecule, as in *o*-nitrophenol) folds the molecule onto itself, reducing attraction to neighbours and keeping its boiling point **lower** than its *para* isomer.
- **Melting and Boiling Points as "Glue Meters":** A higher melting point or boiling point simply means you must supply more thermal energy (higher temperature) to pull the particles apart against their intermolecular glue! (Brief scale check: intramolecular covalent/ionic bonds $\gg$ ion–dipole $>$ H-bond $>$ dipole–dipole $>$ dipole–induced dipole $\approx$ London dispersion for small molecules.)

#### Everyday Intuition

- **Boyle's Law (Bicycle Pump):** Block the nozzle of a syringe and push the plunger down to half its volume. It gets twice as hard to hold! Why? Same number of air particles squeezed into half the space means **twice as many wall hits per second** — pressure doubles ($P \propto 1/V$).
- **Charles's Law (Hot Air Balloon & Sunlit Balloon):** Leave a party balloon inside a hot parked car and it swells up; put it in a freezer and it shrinks. Heating makes molecules hit the rubber faster, so at steady outside air pressure, the balloon expands until collisions spread out again ($V \propto T$).
- **Gay-Lussac's Law (Aerosol Can / Pressure Cooker / Tyre in Summer):** Throw a sealed spray can near a fire and it can burst! Volume is locked rigid, so heating raises particle speed, hammering the steel walls harder and harder ($P \propto T$).
- **Avogadro's Law (Inflating a Tyre):** Blow twice as many moles of air into a stretchy balloon at the same room temperature and pressure—its volume doubles ($V \propto n$). At the same $T$ and $P$, **a million tiny helium atoms take the exact same room as a million chunky $\text{CO}_2$ molecules**, because almost all of a gas is empty space!
- **Dalton's Law (Air Around Us):** Air is roughly $78\%$ $\text{N}_2$, $21\%$ $\text{O}_2$, and $1\%$ $\text{Ar}$ + others. If you removed all $\text{N}_2$ from a room, the remaining $\text{O}_2$ would still exert about $0.21\text{ atm}$ all by itself! Every non-reacting gas acts like an independent roommate paying pressure rent proportional to its mole share.
- **Real Gases (Crowded Bus vs Empty Park):** At low pressure and high temperature, gas molecules behave like a few joggers in a vast park—they never touch and barely notice each other (**ideal gas**). Cram them into a tiny high-pressure tank or cool them nearly to freezing, and now they are like rush-hour commuters on a packed bus: their **actual body size** takes up space ($b$) and **stickiness between neighbours** slows their hits on the walls ($a$)!

#### Step-by-Step Concept Mechanism

**1. The Four Fundamental Gas Laws**

- **Boyle's Law (constant $T, n$):** $P \propto \frac{1}{V} \implies PV = k \implies P_1 V_1 = P_2 V_2$. Curves of $P$ vs $V$ at fixed temperature are called **isotherms** (rectangular hyperbolas; higher $T$ lies farther from the origin). Plot of $P$ vs $1/V$ is a straight line through the origin; $PV$ vs $P$ is a horizontal straight line.
- **Charles's Law (constant $P, n$):** $V \propto T(\text{K}) \implies \frac{V_1}{T_1} = \frac{V_2}{T_2}$. In Celsius: $V_t = V_0\left(1 + \frac{t}{273.15}\right)$. Straight lines of $V$ vs $t(^\circ\text{C})$ at fixed $P$ are called **isobars**; extending them backward hits $V = 0$ at $-273.15\,^\circ\text{C}$ ($0\text{ K}$). Higher pressure gives a **smaller** slope.
- **Gay-Lussac's (Amontons') Law (constant $V, n$):** $P \propto T(\text{K}) \implies \frac{P_1}{T_1} = \frac{P_2}{T_2}$. Lines of $P$ vs $T$ at fixed $V$ are **isochores**; larger volume gives a **smaller** slope.
- **Avogadro's Law (constant $T, P$):** $V \propto n \implies \frac{V_1}{n_1} = \frac{V_2}{n_2}$.
  - **Old STP** ($273.15\text{ K}, 1\text{ atm}$): $1\text{ mol}$ of ideal gas occupies $22.4\text{ L}$.
  - **New IUPAC STP** ($273.15\text{ K}, 1\text{ bar}$): $1\text{ mol}$ occupies **$22.7\text{ L}$** (modern JEE Main standard!).
  - **SATP** ($298.15\text{ K}, 1\text{ bar}$): $1\text{ mol}$ occupies $24.8\text{ L}$.

**2. Combined Gas Law, Ideal Gas Equation & Density Form**

Combining Boyle's, Charles's, and Avogadro's laws yields the **Ideal Gas Equation**:
$$PV = nRT$$
For a fixed amount of gas ($n$ constant), this immediately gives the **Combined Gas Law**:
$$\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$$
Substitute $n = m/M$ and density $d = m/V$:
$$PV = \frac{m}{M}RT \implies PM = dRT \implies d = \frac{PM}{RT}, \quad M = \frac{dRT}{P}$$
*Physical meaning:* Heavier molar mass ($M$) or higher pressure ($P$) packs more mass into each litre; higher temperature ($T$) expands the gas and lowers density!

*Thermodynamics Bridge Note (for JEE Main ideal-gas work PYQs in this unit):* When an ideal gas changes volume at constant temperature ($T$, so $\Delta U = 0$ and $\Delta H = 0$), the IUPAC work done on the gas is:
- Reversible isothermal process: $w_{\text{rev}} = -nRT \ln\left(\frac{V_f}{V_i}\right) = -P_1 V_1 \ln\left(\frac{P_1}{P_2}\right) = -2.303\,nRT\log\left(\frac{V_f}{V_i}\right)$
- Irreversible isothermal process against constant external pressure $p_{\text{ex}}$: $w_{\text{irrev}} = -p_{\text{ex}}(V_f - V_i)$
- Free expansion into vacuum ($p_{\text{ex}} = 0$): $w = 0$. Under adiabatic condition ($q = 0$), $\Delta U = q + w = 0$, so for an ideal gas $\Delta T = 0$.

**3. Dalton's Law of Partial Pressures & Graham's Law**

For a mixture of **non-reacting** gases sharing the same vessel of volume $V$ at temperature $T$:
$$P_{\text{total}} = p_1 + p_2 + p_3 + \dots, \quad p_i = x_i P_{\text{total}}, \quad x_i = \frac{n_i}{n_{\text{total}}}$$
When a gas is collected over water, water vapour mixes in (**aqueous tension**), so:
$$P_{\text{dry gas}} = P_{\text{total}} - P_{\text{water vapour (aqueous tension)}}$$
*(Note: Dalton's law fails for reacting pairs such as $\text{NH}_3 + \text{HCl}$ or $\text{NO} + \text{O}_2$.)*
And for gas escaping through a tiny pinhole at identical $T$ and $P$ (**Graham's Law of Diffusion/Effusion**):
$$\frac{r_1}{r_2} = \frac{t_2}{t_1} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{d_2}{d_1}}$$
Lighter gas molecules move faster and escape sooner!

**4. Graphical Panel: Boyle's Law, Charles's Law & Compressibility Factor $Z$**

<svg id="u05t1-panel" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 315" width="920" height="315" role="img" aria-label="Three-panel plot showing Boyle's Law isotherms, Charles's Law isobars extrapolating to absolute zero, and real gas compressibility factor Z versus pressure">
  <rect x="0" y="0" width="920" height="315" rx="12" fill="#f4f7fb" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="460" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Gas Law Graphs &amp; Real Gas Deviation Panel (Topic 5.1)</text>

  <!-- Panel A: Boyle's Law -->
  <rect x="16" y="40" width="284" height="258" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="158" y="61" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">(A) Boyle's Law: P vs V (n fixed)</text>
  <line x1="56" y1="252" x2="280" y2="252" stroke="#334155" stroke-width="1.6"/>
  <line x1="56" y1="252" x2="56" y2="78" stroke="#334155" stroke-width="1.6"/>
  <polygon points="280,252 272,248 272,256" fill="#334155"/>
  <polygon points="56,78 52,86 60,86" fill="#334155"/>
  <text x="275" y="270" text-anchor="end" font-family="Arial, sans-serif" font-size="11" fill="#334155">Volume (V)</text>
  <text x="42" y="92" text-anchor="end" font-family="Arial, sans-serif" font-size="11" fill="#334155">P</text>
  <!-- Gridlines -->
  <line x1="56" y1="194" x2="270" y2="194" stroke="#f1f5f9" stroke-width="1"/>
  <line x1="56" y1="136" x2="270" y2="136" stroke="#f1f5f9" stroke-width="1"/>
  <!-- T1 = 200 K (lowest) -->
  <path d="M 70,180 Q 82,216 112,231 T 264,244" fill="none" stroke="#0284c7" stroke-width="2.2"/>
  <text x="215" y="236" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#0284c7">T₁ = 200 K</text>
  <!-- T2 = 400 K (middle) -->
  <path d="M 74,126 Q 94,184 134,207 T 266,227" fill="none" stroke="#16a34a" stroke-width="2.2"/>
  <text x="206" y="211" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#16a34a">T₂ = 400 K</text>
  <!-- T3 = 600 K (highest) -->
  <path d="M 86,86 Q 112,150 156,178 T 268,205" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="198" y="176" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#dc2626">T₃ = 600 K</text>
  <text x="158" y="286" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">PV = const; T₃ &gt; T₂ &gt; T₁ (isotherms)</text>

  <!-- Panel B: Charles's Law -->
  <rect x="318" y="40" width="284" height="258" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="460" y="61" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">(B) Charles's Law: V vs t (°C)</text>
  <line x1="336" y1="250" x2="584" y2="250" stroke="#334155" stroke-width="1.6"/>
  <line x1="464" y1="256" x2="464" y2="78" stroke="#334155" stroke-width="1.6"/>
  <polygon points="584,250 576,246 576,254" fill="#334155"/>
  <polygon points="464,78 460,86 468,86" fill="#334155"/>
  <text x="582" y="267" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">t (°C)</text>
  <text x="458" y="90" text-anchor="end" font-family="Arial, sans-serif" font-size="11" fill="#334155">V</text>
  <text x="464" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#334155">0 °C</text>
  <!-- Extrapolated absolute zero point -->
  <circle cx="352" cy="250" r="4" fill="#dc2626"/>
  <text x="366" y="267" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#dc2626">−273.15 °C (0 K)</text>
  <!-- Dashed extrapolation segments from (352,250) -->
  <line x1="352" y1="250" x2="464" y2="162" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>
  <line x1="464" y1="162" x2="564" y2="83" stroke="#dc2626" stroke-width="2.2"/>
  <text x="556" y="106" text-anchor="end" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#dc2626">P₁</text>
  <line x1="352" y1="250" x2="464" y2="188" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/>
  <line x1="464" y1="188" x2="568" y2="131" stroke="#16a34a" stroke-width="2.2"/>
  <text x="564" y="150" text-anchor="end" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#16a34a">P₂</text>
  <line x1="352" y1="250" x2="464" y2="212" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4,3"/>
  <line x1="464" y1="212" x2="572" y2="175" stroke="#0284c7" stroke-width="2.2"/>
  <text x="568" y="196" text-anchor="end" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#0284c7">P₃</text>
  <text x="394" y="154" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#64748b">Dashed =</text>
  <text x="394" y="166" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#64748b">extrapolated</text>
  <text x="460" y="286" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Isobars: P₁ &lt; P₂ &lt; P₃ (higher P, lower slope)</text>

  <!-- Panel C: Z vs P -->
  <rect x="620" y="40" width="284" height="258" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="762" y="61" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">(C) Compressibility Factor: Z vs P</text>
  <!-- Shaded bands -->
  <rect x="660" y="80" width="224" height="90" fill="#fee2e2" opacity="0.35"/>
  <rect x="660" y="170" width="224" height="80" fill="#dbeafe" opacity="0.45"/>
  <line x1="660" y1="250" x2="886" y2="250" stroke="#334155" stroke-width="1.6"/>
  <line x1="660" y1="250" x2="660" y2="78" stroke="#334155" stroke-width="1.6"/>
  <polygon points="886,250 878,246 878,254" fill="#334155"/>
  <polygon points="660,78 656,86 664,86" fill="#334155"/>
  <text x="884" y="267" text-anchor="end" font-family="Arial, sans-serif" font-size="11" fill="#334155">Pressure (P)</text>
  <text x="652" y="174" text-anchor="end" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#334155">1.0</text>
  <text x="646" y="92" text-anchor="end" font-family="Arial, sans-serif" font-size="11" fill="#334155">Z</text>
  <!-- Ideal gas line Z = 1 -->
  <line x1="660" y1="170" x2="880" y2="170" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="5,4"/>
  <text x="878" y="164" text-anchor="end" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0f172a">Ideal (Z = 1)</text>
  <!-- H2 / He (always Z > 1) -->
  <path d="M 660,170 Q 740,148 876,120" fill="none" stroke="#9333ea" stroke-width="2.1"/>
  <text x="852" y="114" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#9333ea">H₂ / He</text>
  <!-- N2 (small dip then rise) -->
  <path d="M 660,170 Q 690,185 730,170 T 832,88" fill="none" stroke="#0284c7" stroke-width="2"/>
  <text x="815" y="92" text-anchor="end" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0284c7">N₂</text>
  <!-- CH4 (medium dip then rise) -->
  <path d="M 660,170 Q 702,216 746,192 T 862,92" fill="none" stroke="#16a34a" stroke-width="2"/>
  <text x="722" y="206" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#16a34a">CH₄</text>
  <!-- CO2 (deep dip then rise) -->
  <path d="M 660,170 Q 716,256 768,214 T 876,104" fill="none" stroke="#dc2626" stroke-width="2.1"/>
  <text x="748" y="241" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#dc2626">CO₂</text>
  <!-- Region tags -->
  <text x="668" y="96" font-family="Arial, sans-serif" font-size="9" fill="#991b1b">Z &gt; 1: repulsion / size (b)</text>
  <text x="668" y="243" font-family="Arial, sans-serif" font-size="9" fill="#1e40af">Z &lt; 1: attraction (a)</text>
  <text x="762" y="286" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Z = PV / (nRT); all converge to 1 as P → 0</text>
</svg>

**5. Elementary Kinetic Molecular Theory (KMT), Kinetic Energy & Molecular Speeds**

Key assumptions of an **ideal gas** in KMT: (i) molecules occupy **negligible volume** compared to container volume; (ii) **zero intermolecular attraction or repulsion**; (iii) continuous random straight-line motion with **perfectly elastic collisions** (no KE lost); (iv) average translational kinetic energy depends **only on absolute temperature $T$**.

From KMT pressure equation $PV = \frac{1}{3}mNu_{rms}^2 = \frac{1}{3}Mv_{rms}^2$ (for 1 mole):
- **Average translational kinetic energy per mole:** $KE_{\text{mol}} = \frac{3}{2}RT$ (for $n$ moles: $\frac{3}{2}nRT$)
- **Average translational kinetic energy per molecule:** $KE_{\text{molecule}} = \frac{3}{2}k_B T$, where Boltzmann constant $k_B = \frac{R}{N_A} = 1.38 \times 10^{-23}\text{ J K}^{-1}$.
- *Notice:* At the same temperature, $1\text{ mol}$ of light $\text{He}$ and $1\text{ mol}$ of heavy $\text{CO}_2$ have the **exact same average kinetic energy** ($\frac{3}{2}RT$)! To keep $\frac{1}{2}mv^2$ equal, lighter molecules simply move much **faster**!

**The Three Characteristic Molecular Speeds:**
- **Most Probable Speed ($v_{mp}$):** Speed possessed by the **largest fraction** of molecules (peak of the curve):
  $$v_{mp} = \sqrt{\frac{2RT}{M}}$$
- **Average (Mean) Speed ($v_{avg}$):** Arithmetic average speed of all molecules:
  $$v_{avg} = \sqrt{\frac{8RT}{\pi M}}$$
- **Root-Mean-Square Speed ($v_{rms}$):** Square root of the average of squared speeds (linked directly to pressure and KE):
  $$v_{rms} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3PV}{M}} = \sqrt{\frac{3P}{d}}$$
- **Permanent ordering & ratio (at same $T$ and $M$):**
  $$v_{mp} < v_{avg} < v_{rms}, \qquad v_{mp} : v_{avg} : v_{rms} = \sqrt{2} : \sqrt{\frac{8}{\pi}} : \sqrt{3} \approx 1 : 1.128 : 1.224$$

<svg id="u05t1-mb" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 260" width="920" height="260" role="img" aria-label="Maxwell-Boltzmann speed distribution showing v_mp, v_avg, v_rms and temperature shift alongside intermolecular force strength ladder">
  <rect x="0" y="0" width="920" height="260" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- Left panel: Maxwell-Boltzmann -->
  <rect x="16" y="16" width="510" height="228" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="271" y="38" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#1e3a8a">(A) Maxwell–Boltzmann Speed Distribution (Same Gas)</text>
  <line x1="62" y1="204" x2="500" y2="204" stroke="#334155" stroke-width="1.6"/>
  <line x1="62" y1="204" x2="62" y2="54" stroke="#334155" stroke-width="1.6"/>
  <polygon points="500,204 492,200 492,208" fill="#334155"/>
  <polygon points="62,54 58,62 66,62" fill="#334155"/>
  <text x="498" y="222" text-anchor="end" font-family="Arial, sans-serif" font-size="11" fill="#334155">Molecular speed (v)</text>
  <text x="48" y="130" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#334155" transform="rotate(-90 48 130)">Fraction of molecules</text>

  <!-- T1 curve (lower T, taller/narrower) -->
  <path d="M 62,204 C 95,204 128,68 186,68 C 244,68 292,190 400,204" fill="#dbeafe" fill-opacity="0.45" stroke="#0284c7" stroke-width="2.4"/>
  <text x="150" y="64" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#0284c7">T₁ (cooler)</text>

  <!-- T2 curve (higher T, shorter/broader/right shifted) -->
  <path d="M 62,204 C 122,204 176,112 268,112 C 350,112 406,188 492,203" fill="#fee2e2" fill-opacity="0.32" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,3"/>
  <text x="342" y="108" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">T₂ &gt; T₁ (hotter: flatter &amp; right)</text>

  <!-- Vertical speed markers on T1 -->
  <line x1="186" y1="68" x2="186" y2="204" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="3,3"/>
  <text x="186" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0284c7">v_mp</text>
  <line x1="210" y1="79" x2="210" y2="204" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="3,3"/>
  <text x="216" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#16a34a">v_avg</text>
  <line x1="229" y1="100" x2="229" y2="204" stroke="#9333ea" stroke-width="1.3" stroke-dasharray="3,3"/>
  <text x="242" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#9333ea">v_rms</text>
  <text x="385" y="236" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">Ratio = 1 : 1.128 : 1.224</text>

  <!-- Right panel: Intermolecular Forces Ladder -->
  <rect x="542" y="16" width="362" height="228" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="723" y="38" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#1e3a8a">(B) Intermolecular Forces Strength Ladder</text>

  <rect x="562" y="54" width="276" height="34" rx="6" fill="#fef2f2" stroke="#ef4444" stroke-width="1.3"/>
  <text x="574" y="70" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">Hydrogen Bonding (H with F, O, N)</text>
  <text x="574" y="82" font-family="Arial, sans-serif" font-size="9.2" fill="#7f1d1d">e.g. H₂O, HF, NH₃  →  highest b.p. jump</text>

  <rect x="562" y="96" width="276" height="34" rx="6" fill="#fff7ed" stroke="#f97316" stroke-width="1.3"/>
  <text x="574" y="112" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#9a3412">Dipole–Dipole (Keesom)</text>
  <text x="574" y="124" font-family="Arial, sans-serif" font-size="9.2" fill="#7c2d12">e.g. HCl–HCl, SO₂–SO₂  (polar + polar)</text>

  <rect x="562" y="138" width="276" height="34" rx="6" fill="#fefce8" stroke="#eab308" stroke-width="1.3"/>
  <text x="574" y="154" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#854d0e">Dipole–Induced Dipole (Debye)</text>
  <text x="574" y="166" font-family="Arial, sans-serif" font-size="9.2" fill="#713f12">e.g. H₂O–O₂, HCl–Ar  (polar + nonpolar)</text>

  <rect x="562" y="180" width="276" height="34" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
  <text x="574" y="196" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af">London Dispersion (all molecules)</text>
  <text x="574" y="208" font-family="Arial, sans-serif" font-size="9.2" fill="#1e3a8a">e.g. He, CH₄, Cl₂  (grows with molar mass)</text>

  <!-- Upward arrow indicating strength -->
  <line x1="862" y1="208" x2="862" y2="62" stroke="#0f172a" stroke-width="2.2"/>
  <polygon points="862,54 856,66 868,66" fill="#0f172a"/>
  <text x="875" y="136" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0f172a" transform="rotate(-90 875 136)">Stronger glue → higher b.p. &amp; easier liquefaction</text>
  <text x="700" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.3" fill="#64748b">Note: Large molecules can have very strong London forces!</text>
</svg>

**6. Deviation from Ideality, van der Waals Equation & Liquefaction**

Real gases match $PV = nRT$ well only at **low pressure and high temperature**. At **high pressure** (molecules crowded close) and **low temperature** (molecules move slowly enough to stick), two KMT assumptions fail: molecules **do have volume** and **do attract each other**.

We measure deviation with the **Compressibility Factor ($Z$)**:
$$Z = \frac{PV}{nRT} = \frac{V_{\text{real}}}{V_{\text{ideal}}}$$
- $Z = 1$: Ideal behaviour.
- $Z < 1$: **Negative deviation** — attractive forces win ($V_{\text{real}} < V_{\text{ideal}}$); gas is **more compressible** than ideal.
- $Z > 1$: **Positive deviation** — finite-size repulsion wins ($V_{\text{real}} > V_{\text{ideal}}$); gas is **less compressible** than ideal.
- **$\text{H}_2$ and $\text{He}$** have tiny intermolecular attraction ($a$), so at $0\,^\circ\text{C}$ and room temperature they show **$Z > 1$ at all pressures**!
- **Boyle Temperature ($T_B = \frac{a}{Rb}$):** Temperature at which a real gas behaves ideally ($Z \approx 1$) over an appreciable low-pressure range.

**The van der Waals Equation** fixes both failed assumptions:
$$\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT$$
- **Volume correction ($V - nb$):** Molecules exclude space for others. $b$ = **excluded (co-)volume per mole** $= 4 \times N_A \times \left(\frac{4}{3}\pi r^3\right)$ = **$4 \times$ actual volume of 1 mol of spherical molecules**. Larger molecules $\implies$ larger $b$. Units: $\text{L mol}^{-1}$ (or $\text{m}^3\text{ mol}^{-1}$).
- **Pressure correction ($P + \frac{an^2}{V^2}$):** Neighbours behind a molecule pull it backward right as it hits the wall, lowering measured $P$! So $P_{\text{ideal}} = P_{\text{real}} + \frac{an^2}{V^2}$. Constant **$a$ measures intermolecular attraction** — larger $a$ means **stronger glue and easier liquefaction**! Units: $\text{atm L}^2\text{ mol}^{-2}$ (or $\text{Pa m}^6\text{ mol}^{-2}$).
- **Limiting cases (for $n = 1\text{ mol}$):**
  - *Moderately low $P$ ($V$ large, neglect $b$):* $Z \approx 1 - \frac{a}{RTV} < 1$ (dip below 1!).
  - *High $P$ (neglect $a/V^2$ vs $P$):* $Z \approx 1 + \frac{Pb}{RT} > 1$ (straight upward climb!).
  - *Very low $P$ ($P \to 0$) or very high $T$:* $Z \to 1$.

**Liquefaction of Gases & Critical Constants:**
From Thomas Andrews' experiments on $\text{CO}_2$, there is a strict ceiling temperature called the **Critical Temperature ($T_c$)** above which a gas **cannot be liquefied by pressure alone**, no matter how hard you squeeze it!
- **Critical temperature:** $T_c = \frac{8a}{27Rb}$ (higher $T_c \implies$ easier to liquefy! E.g. $\text{He}$: $5.2\text{ K}$, $\text{H}_2$: $33\text{ K}$, $\text{N}_2$: $126\text{ K}$, $\text{CO}_2$: $304\text{ K}$ / $30.98\,^\circ\text{C}$, $\text{NH}_3$: $405.5\text{ K}$, $\text{H}_2\text{O}$: $647\text{ K}$).
- **Critical pressure** (minimum pressure needed to liquefy at $T_c$): $P_c = \frac{a}{27b^2}$.
- **Critical volume** (molar volume at $T_c, P_c$): $V_c = 3b$.
- **Universal van der Waals critical compressibility factor:** $Z_c = \frac{P_c V_c}{RT_c} = \frac{3}{8} = 0.375$.
- **Boyle vs Critical temperature link:** $T_B = \frac{27}{8}T_c = 3.375\,T_c$.

#### Symbols & Conditions

- $P$: Pressure ($\text{atm, bar, Pa, mmHg/torr}$); match unit with $R$!
- $V$: Volume ($\text{L = dm}^3$ with $0.0821/0.08314$, or $\text{m}^3$ with $8.314$).
- $n$: Moles of gas ($\text{mol}$); $N_A = 6.022 \times 10^{23}\text{ mol}^{-1}$.
- $T$: **Absolute temperature in Kelvin** ($\text{K}$). Never Celsius!
- $R$ (Universal Gas Constant):
  - $0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$ (use with $\text{L}$ and $\text{atm}$)
  - $0.08314\text{ L bar K}^{-1}\text{ mol}^{-1}$ (use with $\text{L}$ and $\text{bar}$)
  - $8.314\text{ J K}^{-1}\text{ mol}^{-1}$ (SI; use for energy, work, and molecular speeds!)
  - $1.987 \approx 2\text{ cal K}^{-1}\text{ mol}^{-1}$ (calorie problems)
- $k_B$: Boltzmann constant $= R/N_A = 1.38 \times 10^{-23}\text{ J K}^{-1}$.
- $M$: Molar mass ($\text{g mol}^{-1}$ in $PM = dRT$ when $d$ is in $\text{g L}^{-1}$; **MUST be in $\text{kg mol}^{-1}$** in $v_{mp}, v_{avg}, v_{rms}$ with $R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$!).
- $a, b$: van der Waals constants for attraction and excluded volume ($b = 4 \times$ actual molecular volume per mol).
- $Z$: Compressibility factor ($PV/nRT$); ideal $= 1$.
- $T_c, P_c, V_c$: Critical constants valid for a van der Waals gas.
- Validity: Dalton's law requires **non-reacting** gases at common $T, V$; Ideal gas law works best at **low $P$, high $T$**.

#### Common Mistakes & Traps

1. **Forgetting to convert $^\circ\text{C}$ to $\text{K}$:** Using $27$ instead of $300$ in Charles's, Gay-Lussac's, or $PV = nRT$ ruins the answer instantly.
2. **Putting $M$ in $\text{g mol}^{-1}$ inside speed formulas:** For $\text{O}_2$, $M = 0.032\text{ kg mol}^{-1}$, NOT $32$! Forgetting $10^{-3}$ makes your speed $\sqrt{1000} \approx 31.6$ times too small.
3. **Confusing old STP ($22.4\text{ L}$) vs new IUPAC STP ($22.7\text{ L}$):** $1\text{ atm}$ gives $22.4\text{ L mol}^{-1}$; $1\text{ bar}$ gives **$22.7\text{ L mol}^{-1}$**. Check whether the options divide neatly by $22.7$ (modern JEE Main)!
4. **Thinking $v_{rms}$ is identical for $\text{He}$ and $\text{O}_2$ at the same $T$:** Only **average kinetic energy** ($\frac{3}{2}RT$ per mol) is equal! Speed scales as $1/\sqrt{M}$, so $\text{He}$ zooms $\sqrt{32/4} = 2\sqrt{2}$ times faster.
5. **Assuming $b$ equals the actual volume of 1 mol of gas molecules:** Wrong! $b$ equals **four times** the actual molecular volume of 1 mol of spheres.
6. **Reading $Z > 1$ as "more compressible":** Backward! $Z = V_{\text{real}}/V_{\text{ideal}} > 1$ means $V_{\text{real}} > V_{\text{ideal}}$ — the gas resists squeezing (**less compressible**, repulsion dominates).
7. **Forgetting to subtract aqueous tension:** Gas collected over water always includes water vapour pressure; subtract it first!
8. **Mixing up $R$ units:** Never pair $\text{bar}$ with $0.0821$ or $\text{atm}$ with $8.314$.

#### Speed Shortcuts

- **Quick $RT$ check at $300\text{ K}$:** $0.0821 \times 300 = 24.63\text{ L atm mol}^{-1}$ (nearly $24.6$); $8.314 \times 300 \approx 2494\text{ J mol}^{-1} \approx 2.5\text{ kJ mol}^{-1}$.
- **Speed ratio shortcut:** Same speed for two gases $\implies \frac{T_1}{M_1} = \frac{T_2}{M_2}$. Instant one-liner!
- **Partial pressure from equal masses:** $n_i \propto 1/M_i$, so mole fraction (and partial pressure!) share is proportional to $1/M_i$.
- **Interconnected bulbs (constant $T$):** $P_{\text{final}} = \frac{P_1 V_1 + P_2 V_2}{V_1 + V_2}$ (valid for non-reacting gases at same $T$).
- **Speed triplet ratios:** Given $v_{mp}$, multiply by $1.128$ for $v_{avg}$ and $1.224$ ($\sqrt{3/2}$) for $v_{rms}$.
- **Liquefaction ranking:** Highest $a$ (and highest $T_c$) = easiest to liquefy. Polar/H-bonded gases ($\text{NH}_3, \text{H}_2\text{O}, \text{SO}_2$) beat nonpolar ($\text{CO}_2, \text{CH}_4$) which beat tiny noble/diatomic ($\text{N}_2, \text{H}_2, \text{He}$).
- **Quick van der Waals limit rule:** Curve dips down ($Z < 1$) $\implies$ $a$ dominates (low $P$); curve slopes up ($Z > 1$) $\implies$ $b$ dominates (high $P$). Remember **"L-A-H-B"** (Low $P$ = $a$, High $P$ = $b$).

---

### Solved Examples

#### Example 1: Rising Weather Balloon (Combined Gas Law)
A weather balloon holds $4.0\text{ L}$ of helium at sea level where $P_1 = 1.0\text{ atm}$ and temperature is $27\,^\circ\text{C}$. It rises high into the sky where pressure drops to $0.50\text{ atm}$ and temperature falls to $-23\,^\circ\text{C}$. What is its new volume?

**Solution:**
- Step 1 (Convert to Kelvin!): $T_1 = 27 + 273 = 300\text{ K}$, $T_2 = -23 + 273 = 250\text{ K}$.
- Step 2 (Fixed helium moles $\implies$ Combined Gas Law):
  $$\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2} \implies V_2 = \frac{P_1 V_1 T_2}{P_2 T_1}$$
- Step 3 (Substitute):
  $$V_2 = \frac{1.0 \times 4.0 \times 250}{0.50 \times 300} = \frac{1000}{150} = 6.67\text{ L}$$
- *Sanity check:* Halving pressure wants to double $V$ to $8.0\text{ L}$, while cooling pulls it back slightly to $6.67\text{ L}$ — makes complete physical sense!

#### Example 2: Molar Mass from Gas Density ($PM = dRT$)
A colourless gas has a density of $1.25\text{ g L}^{-1}$ at $0\,^\circ\text{C}$ and $1.0\text{ atm}$. Calculate its molar mass and suggest a likely identity.

**Solution:**
- Given: $d = 1.25\text{ g L}^{-1}$, $P = 1.0\text{ atm}$, $T = 273.15\text{ K}$, $R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$.
- Use the density form of the ideal gas equation:
  $$M = \frac{dRT}{P} = \frac{1.25 \times 0.0821 \times 273.15}{1.0} = 28.03\text{ g mol}^{-1} \approx 28\text{ g mol}^{-1}$$
- *Cross-check via molar volume:* At old STP ($0\,^\circ\text{C}, 1\text{ atm}$), $1\text{ mol} = 22.4\text{ L}$, so $M = 1.25 \times 22.4 = 28.0\text{ g mol}^{-1}$! Likely gases: $\text{N}_2$ ($28$) or $\text{CO}$ ($28$).

#### Example 3: Interconnected Flasks & Partial Pressures (Dalton's Law)
Flask A ($2.0\text{ L}$) contains $\text{N}_2$ at $3.0\text{ atm}$, and Flask B ($4.0\text{ L}$) contains $\text{O}_2$ at $6.0\text{ atm}$. Both are at $300\text{ K}$. The connecting stopcock (negligible volume) is opened. Find the partial pressure of each gas and the final total pressure (assume $\text{N}_2$ and $\text{O}_2$ do not react at $300\text{ K}$).

**Solution:**
- Total final volume: $V_{\text{total}} = 2.0 + 4.0 = 6.0\text{ L}$.
- Each gas expands isothermally (Boyle's law $P_1 V_1 = p_i V_{\text{total}}$):
  - $p_{\text{N}_2} = \frac{3.0 \times 2.0}{6.0} = 1.0\text{ atm}$
  - $p_{\text{O}_2} = \frac{6.0 \times 4.0}{6.0} = 4.0\text{ atm}$
- By Dalton's law:
  $$P_{\text{total}} = p_{\text{N}_2} + p_{\text{O}_2} = 1.0 + 4.0 = 5.0\text{ atm}$$
- *Quick note:* If a gas had been collected over water at $300\text{ K}$ with aqueous tension $26.7\text{ mmHg}$, we would subtract $26.7\text{ mmHg}$ from the barometric reading before applying any gas law.

#### Example 4: Molecular Speeds of $\text{O}_2$ & Matching $v_{rms}$
(a) Calculate $v_{mp}$, $v_{avg}$, and $v_{rms}$ for $\text{O}_2$ at $300\text{ K}$. (b) At what temperature does $\text{SO}_2$ ($M = 64\text{ g mol}^{-1}$) have the same $v_{rms}$ as $\text{CH}_4$ ($M = 16\text{ g mol}^{-1}$) at $300\text{ K}$?

**Solution:**
- **(a)** Convert molar mass to **SI units**: $M = 32\text{ g mol}^{-1} = 0.032\text{ kg mol}^{-1}$, $R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$, $T = 300\text{ K}$.
  - $v_{mp} = \sqrt{\frac{2 \times 8.314 \times 300}{0.032}} = \sqrt{155887.5} \approx 394.8\text{ m s}^{-1}$
  - $v_{avg} = 1.128 \times 394.8 \approx 445.5\text{ m s}^{-1}$ (or $\sqrt{\frac{8RT}{\pi M}} = 445.5\text{ m s}^{-1}$)
  - $v_{rms} = \sqrt{\frac{3 \times 8.314 \times 300}{0.032}} = \sqrt{233831.25} \approx 483.6\text{ m s}^{-1}$
  - Notice $v_{mp} < v_{avg} < v_{rms}$!
- **(b)** Use the speed shortcut $\frac{T_{\text{SO}_2}}{M_{\text{SO}_2}} = \frac{T_{\text{CH}_4}}{M_{\text{CH}_4}}$:
  $$T_{\text{SO}_2} = 300 \times \frac{64}{16} = 1200\text{ K} \ (927\,^\circ\text{C})$$
  Heavy $\text{SO}_2$ ($4\times$ heavier) needs $4\times$ higher Kelvin temperature to match $\text{CH}_4$'s speed!

#### Example 5: Real Gas Pressure, $Z$, and Critical Temperature of $\text{CO}_2$
For $1.0\text{ mol}$ of $\text{CO}_2$ ($a = 3.59\text{ atm L}^2\text{ mol}^{-2}$, $b = 0.0427\text{ L mol}^{-1}$) placed in a $1.0\text{ L}$ flask at $300\text{ K}$ ($R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$): (a) compare ideal pressure and van der Waals pressure, (b) find $Z$ and state which force dominates, (c) calculate $T_c$.

**Solution:**
- **(a)** Ideal pressure: $P_{\text{ideal}} = \frac{1.0 \times 0.0821 \times 300}{1.0} = 24.63\text{ atm}$.
  van der Waals pressure:
  $$P_{\text{vdW}} = \frac{nRT}{V - nb} - \frac{an^2}{V^2} = \frac{24.63}{1.0 - 0.0427} - \frac{3.59}{1.0^2} = \frac{24.63}{0.9573} - 3.59 = 25.73 - 3.59 = 22.14\text{ atm}$$
- **(b)** Compressibility factor: $Z = \frac{P_{\text{vdW}} V}{nRT} = \frac{22.14 \times 1.0}{24.63} \approx 0.899 < 1$. Because $Z < 1$ and $P_{\text{vdW}} < P_{\text{ideal}}$, **intermolecular attractive forces ($a$)** dominate!
- **(c)** Critical temperature:
  $$T_c = \frac{8a}{27Rb} = \frac{8 \times 3.59}{27 \times 0.0821 \times 0.0427} = \frac{28.72}{0.09465} \approx 303.4\text{ K} \ (30.3\,^\circ\text{C})$$
  (Experimental value for $\text{CO}_2$ is $304.1\text{ K}$ — remarkably close!)

---

### "Try These"

1. **[JEE Main 2023]** The number of molecules and moles in $2.8375\text{ L}$ of $\text{O}_2$ at STP are respectively:

a) $7.527 \times 10^{23}$ and $0.125\text{ mol}$

b) $7.527 \times 10^{22}$ and $0.250\text{ mol}$

c) $1.505 \times 10^{23}$ and $0.250\text{ mol}$

d) $7.527 \times 10^{22}$ and $0.125\text{ mol}$

2. **[AMUEEE/JEE Pattern Practice]** Which of the following correctly lists the boiling points of Group 16 hydrides in increasing order, and gives the primary reason why $\text{H}_2\text{O}$ breaks the mass trend?

a) $\text{H}_2\text{S} < \text{H}_2\text{Se} < \text{H}_2\text{Te} < \text{H}_2\text{O}$; intermolecular hydrogen bonding in $\text{H}_2\text{O}$

b) $\text{H}_2\text{O} < \text{H}_2\text{S} < \text{H}_2\text{Se} < \text{H}_2\text{Te}$; smallest molar mass of $\text{H}_2\text{O}$

c) $\text{H}_2\text{S} < \text{H}_2\text{Se} < \text{H}_2\text{O} < \text{H}_2\text{Te}$; strong covalent $\text{O–H}$ bonds inside $\text{H}_2\text{O}$

d) $\text{H}_2\text{Te} < \text{H}_2\text{Se} < \text{H}_2\text{S} < \text{H}_2\text{O}$; dipole–induced dipole forces in $\text{H}_2\text{O}$

3. **[AMUEEE/JEE Pattern Practice]** For $1\text{ mol}$ of a real gas obeying the van der Waals equation, what does the compressibility factor $Z$ reduce to in the **high-pressure** region (where $a/V^2$ is negligible compared to $P$)?

a) $Z = 1 - \frac{a}{RTV}$

b) $Z = 1 + \frac{Pb}{RT}$

c) $Z = 1 - \frac{Pb}{RT}$

d) $Z = 1 + \frac{a}{RTV}$

4. **[AMUEEE/JEE Pattern Practice]** Equal masses of $\text{H}_2$, $\text{O}_2$, and $\text{CH}_4$ are placed together in an evacuated flask at constant temperature $T$. What fraction of the total pressure is exerted by hydrogen ($\text{H}_2$)?

a) $\frac{1}{3}$

b) $\frac{8}{19}$

c) $\frac{16}{19}$

d) $\frac{2}{19}$

5. **[AMUEEE/JEE Pattern Practice]** If the root-mean-square speed of $\text{CH}_4$ at $300\text{ K}$ equals the root-mean-square speed of gas X at $600\text{ K}$, what is the molar mass of gas X?

a) $8\text{ g mol}^{-1}$

b) $16\text{ g mol}^{-1}$

c) $32\text{ g mol}^{-1}$

d) $64\text{ g mol}^{-1}$

6. **[Practice Question]** Identify the pair of species whose dominant intermolecular attraction is **dipole–induced dipole** interaction:

a) $\text{Ar}$ and $\text{Ar}$

b) $\text{HCl}$ and $\text{Ar}$

c) $\text{HCl}$ and $\text{HCl}$

d) $\text{NH}_3$ and $\text{H}_2\text{O}$

7. **[Practice Question]** For a fixed amount of an ideal gas, a graph of $PV$ (y-axis) versus $P$ (x-axis) plotted at two constant temperatures $T_1$ and $T_2$ ($T_2 > T_1$) consists of:

a) Two parallel horizontal lines, with the $T_2$ line above the $T_1$ line

b) Two straight lines passing through the origin with positive slopes

c) Two downward-sloping hyperbolas intersecting at $P = 1\text{ atm}$

d) Two parallel horizontal lines, with the $T_1$ line above the $T_2$ line

8. **[Practice Question]** A fixed mass of gas occupies $2.0\text{ L}$ at $27\,^\circ\text{C}$ and constant pressure. To what temperature must it be heated so that its volume doubles to $4.0\text{ L}$?

a) $54\,^\circ\text{C}$

b) $300\,^\circ\text{C}$

c) $600\,^\circ\text{C}$

d) $327\,^\circ\text{C}$

9. **[Practice Question]** A rigid steel cylinder safely holds dry air at $2.0\text{ atm}$ and $27\,^\circ\text{C}$. If the cylinder is accidentally heated to $177\,^\circ\text{C}$, what is the new pressure inside?

a) $3.0\text{ atm}$

b) $4.0\text{ atm}$

c) $1.33\text{ atm}$

d) $13.1\text{ atm}$

10. **[Practice Question]** Calculate the density of $\text{CO}_2$ ($M = 44\text{ g mol}^{-1}$) at $300\text{ K}$ and $2.0\text{ atm}$ ($R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$):

a) $1.79\text{ g L}^{-1}$

b) $3.57\text{ g L}^{-1}$

c) $5.12\text{ g L}^{-1}$

d) $0.89\text{ g L}^{-1}$

11. **[Practice Question]** Moist nitrogen gas is collected over water at $26\,^\circ\text{C}$ at a total barometric pressure of $758\text{ mmHg}$. If the aqueous tension of water at $26\,^\circ\text{C}$ is $25\text{ mmHg}$, what is the pressure of **dry** nitrogen gas?

a) $783\text{ mmHg}$

b) $758\text{ mmHg}$

c) $725\text{ mmHg}$

d) $733\text{ mmHg}$

12. **[Practice Question]** What is the total average translational kinetic energy of $2.0\text{ mol}$ of $\text{N}_2$ gas at $300\text{ K}$ ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$)?

a) $3.74\text{ kJ}$

b) $4.99\text{ kJ}$

c) $7.48\text{ kJ}$

d) $14.97\text{ kJ}$

13. **[Practice Question]** For any ideal gas at a given temperature $T$, the exact ratio of root-mean-square speed to most probable speed ($v_{rms} / v_{mp}$) is:

a) $\sqrt{\frac{2}{3}} \approx 0.816$

b) $\sqrt{\frac{8}{3\pi}} \approx 0.921$

c) $\sqrt{\frac{4}{\pi}} \approx 1.128$

d) $\sqrt{\frac{3}{2}} \approx 1.224$

14. **[Practice Question]** The correct units of the van der Waals constants $a$ and $b$ in the litre–atmosphere system are respectively:

a) $\text{atm L}^2\text{ mol}^{-2}$ and $\text{L mol}^{-1}$

b) $\text{atm L mol}^{-1}$ and $\text{L}^2\text{ mol}^{-2}$

c) $\text{atm}^{-1}\text{ L}^2\text{ mol}^{-1}$ and $\text{L mol}$

d) $\text{atm L}^2\text{ mol}^{-1}$ and $\text{L}^{-1}\text{ mol}$

15. **[Practice Question]** For ammonia ($\text{NH}_3$), $a = 4.17\text{ atm L}^2\text{ mol}^{-2}$ and $b = 0.037\text{ L mol}^{-1}$. Using $R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$, its calculated critical temperature $T_c$ is closest to:

a) $129\text{ K}$

b) $273\text{ K}$

c) $407\text{ K}$

d) $647\text{ K}$

#### Answer Key
1. d
2. a
3. b
4. c
5. c
6. b
7. a
8. d
9. a
10. b
11. d
12. c
13. d
14. a
15. c

#### Step-by-Step Solutions
1. **d:** At modern IUPAC STP ($273.15\text{ K}, 1\text{ bar}$), molar volume of an ideal gas is $22.7\text{ L mol}^{-1}$. Therefore, moles $n = \frac{2.8375}{22.7} = 0.125\text{ mol}$. Number of molecules $N = n N_A = 0.125 \times 6.022 \times 10^{23} = 7.5275 \times 10^{22} \approx 7.527 \times 10^{22}$.
2. **a:** Down Group 16 ($\text{H}_2\text{S}, \text{H}_2\text{Se}, \text{H}_2\text{Te}$), molar mass and electron cloud size grow, strengthening London dispersion forces so boiling point rises. However, $\text{H}_2\text{O}$ forms strong **intermolecular hydrogen bonds** (O–H···O), shooting its boiling point ($100\,^\circ\text{C}$) far above all three heavier hydrides.
3. **b:** For $n = 1\text{ mol}$, $(P + a/V^2)(V - b) = RT$. At high pressure, neglect $a/V^2$ compared to $P$: $P(V - b) = RT \implies PV - Pb = RT$. Divide throughout by $RT$: $Z = \frac{PV}{RT} = 1 + \frac{Pb}{RT}$.
4. **c:** Take an equal mass $w$ of each gas. Moles are $n_{\text{H}_2} = w/2$, $n_{\text{O}_2} = w/32$, $n_{\text{CH}_4} = w/16$. Multiplying by $32/w$ gives mole ratio $16 : 1 : 2$, total $= 19$ parts. By Dalton's law, $p_{\text{H}_2}/P_{\text{total}} = x_{\text{H}_2} = 16/19$.
5. **c:** Equal $v_{rms}$ gives $\frac{T_{\text{CH}_4}}{M_{\text{CH}_4}} = \frac{T_X}{M_X} \implies \frac{300}{16} = \frac{600}{M_X} \implies M_X = 16 \times 2 = 32\text{ g mol}^{-1}$.
6. **b:** $\text{HCl}$ is permanently polar (dipole) and $\text{Ar}$ is nonpolar (can have an induced dipole), giving dipole–induced dipole forces. $\text{Ar–Ar}$ is pure London; $\text{HCl–HCl}$ is dipole–dipole; $\text{NH}_3\text{–H}_2\text{O}$ is hydrogen bonding.
7. **a:** By Boyle's law and $PV = nRT$, at constant $T$ and $n$, the product $PV$ is constant regardless of $P$, producing horizontal lines. Since $T_2 > T_1$, $nRT_2 > nRT_1$, so the $T_2$ line sits higher.
8. **d:** Convert to Kelvin first: $T_1 = 27 + 273 = 300\text{ K}$. By Charles's law, $T_2 = T_1 \frac{V_2}{V_1} = 300 \times \frac{4.0}{2.0} = 600\text{ K} = 600 - 273 = 327\,^\circ\text{C}$.
9. **a:** Constant volume $\implies$ Gay-Lussac's law: $T_1 = 27 + 273 = 300\text{ K}$, $T_2 = 177 + 273 = 450\text{ K}$. Thus $P_2 = P_1 \frac{T_2}{T_1} = 2.0 \times \frac{450}{300} = 3.0\text{ atm}$.
10. **b:** Using $d = \frac{PM}{RT} = \frac{2.0 \times 44}{0.0821 \times 300} = \frac{88}{24.63} \approx 3.57\text{ g L}^{-1}$.
11. **d:** By Dalton's law for gas collected over water, $P_{\text{dry}} = P_{\text{total}} - \text{aqueous tension} = 758 - 25 = 733\text{ mmHg}$.
12. **c:** $KE = \frac{3}{2}nRT = 1.5 \times 2.0 \times 8.314 \times 300 = 7482.6\text{ J} \approx 7.48\text{ kJ}$.
13. **d:** $v_{rms}/v_{mp} = \sqrt{3RT/M} / \sqrt{2RT/M} = \sqrt{3/2} \approx 1.224$.
14. **a:** From $P + an^2/V^2$, $a$ must have units of $P V^2 / n^2 = \text{atm L}^2\text{ mol}^{-2}$. From $V - nb$, $b$ has units of $V/n = \text{L mol}^{-1}$.
15. **c:** $T_c = \frac{8a}{27Rb} = \frac{8 \times 4.17}{27 \times 0.0821 \times 0.037} = \frac{33.36}{0.08202} \approx 406.7\text{ K} \approx 407\text{ K}$.

---

## Topic 5.2: Liquid State — Vapour Pressure, Viscosity and Surface Tension

*(AMUEEE / NCERT Syllabus note: This topic requires a **clear qualitative understanding**—physical picture, trends, units, and everyday effects—with no heavy mathematical derivations!)*

#### Ground-Zero Foundation

In a liquid, molecules are packed almost as tightly as in a solid, so you cannot easily squish a bottle of water smaller (**nearly incompressible**, **definite volume**). Yet their intermolecular glue is just loose enough for molecules to roll and slide over one another (**fluid**, **no definite shape**). That delicate balance gives liquids three signature physical properties tested constantly in AMUEEE:

1. **Vapour Pressure (VP):** The pushing pressure built up by gas molecules escaping from a liquid inside a **closed** container once escaping and returning happen at the same speed (**dynamic equilibrium**).
2. **Surface Tension ($\gamma$):** The invisible elastic "skin" on a liquid's surface caused by surface molecules being pulled **only inward and sideways** (never upward by missing liquid neighbours above!).
3. **Viscosity ($\eta$):** A liquid's internal "thickness" or **resistance to flowing** (honey has high viscosity; petrol has low viscosity), caused by rubbing friction between sliding molecular layers.

Notice the single master key behind ALL three properties: **stronger intermolecular glue** makes molecules stick tighter together, so:
- **Harder to escape** into vapour $\implies$ **lower vapour pressure** and **higher boiling point**!
- **Stronger inward pull** at the surface $\implies$ **higher surface tension**!
- **More drag** when layers try to slide past each other $\implies$ **higher viscosity**!

And what does **heating (increasing temperature)** do to a liquid? Higher thermal jiggling weakens the grip of intermolecular glue, so:
- **Vapour pressure increases** (more fast molecules escape).
- **Surface tension decreases** (inward pull fights faster jiggling; vanishes to **$0$** at critical temperature $T_c$!).
- **Viscosity of liquids decreases** (layers slide more easily — warm honey pours fast!).

#### Everyday Intuition

- **Evaporation Cools You Down:** After a shower or when you rub sanitizer on your wrist, your skin feels chilly. Only the **fastest, hottest** molecules at the surface break free into the air—taking energy with them—so the average energy (temperature) of the remaining liquid drops!
- **Mountain Cooking vs Pressure Cooker:** Why do mountaineers struggle to boil potatoes quickly in Shimla or Leh? High up, air pressure is lower, so water boils at roughly $85\text{–}92\,^\circ\text{C}$ instead of $100\,^\circ\text{C}$—the food cooks in cooler water! A **pressure cooker** does the opposite: it traps steam to raise external pressure above $1\text{ atm}$, forcing water to stay liquid until $115\text{–}121\,^\circ\text{C}$ so dal and meat cook super fast!
- **Raindrops & Water Striders:** A tiny falling raindrop pulls itself into a **sphere** because a sphere packs a given volume inside the **smallest possible surface area** (lowest surface energy!). That same elastic skin lets light insects walk on a pond without sinking.
- **Why Soap Washes Oily Clothes:** Plain water has high surface tension—it beads up instead of soaking deeply into cloth fibres. Soap/detergent molecules break the surface glue (**surfactants**), sharply **lowering surface tension** so water wets fabric thoroughly and lifts dirt!
- **Pouring Honey vs Water:** Drop a marble into a jar of water and a jar of honey. Water layers glide effortlessly (low viscosity); honey's thick syrup molecules tangle and form multiple H-bonds, grabbing the moving layers back (high viscosity).

#### Step-by-Step Concept Mechanism

**1. Evaporation, Vapour Pressure & Boiling Point**

- **Evaporation vs Boiling:**
  - *Evaporation:* Occurs **only at the surface**, happens at **all temperatures**, silent (no bubbles), causes **cooling**.
  - *Boiling:* Occurs throughout the **entire bulk** of the liquid (bubbles form inside!), happens only at a **fixed temperature** for a given external pressure, where **vapour pressure of the liquid = external pressure**.
- **Dynamic Equilibrium & Vapour Pressure:** Put liquid water in a **closed** jar. At first, fast molecules only evaporate (rate of evaporation $>$ rate of condensation). Vapour collects in the headspace and starts colliding back into the liquid. Eventually:
  $$\text{Rate of evaporation} = \text{Rate of condensation}$$
  The steady pressure exerted by that vapour is the **equilibrium vapour pressure**.
  - **What changes VP?** (i) **Nature of liquid** — weaker IMF means **more volatile** liquid and **higher VP** at a given $T$ (e.g., at $298\text{ K}$: $\text{diethyl ether} > \text{acetone} > \text{ethanol} > \text{water} > \text{glycerol}$). (ii) **Temperature** — raising $T$ exponentially raises VP.
  - **What does NOT change VP?** Surface area, container shape, or volume/mass of liquid (as long as some liquid remains in equilibrium!).
- **Normal vs Standard Boiling Point:**
  - *Normal boiling point:* Temperature at which VP $= 1\text{ atm}$ (for water: **$100\,^\circ\text{C}$**).
  - *Standard boiling point:* Temperature at which VP $= 1\text{ bar}$ (slightly lower than $1\text{ atm}$, so standard b.p. is slightly **lower**! For water: **$99.6\,^\circ\text{C}$**).
- **Vacuum Distillation:** Lowering external pressure with a vacuum pump makes heat-sensitive liquids (like glycerol) boil at low temperatures without decomposing.

**2. Surface Tension ($\gamma$) & Surface Energy**

- **Origin:** Look at Panel (A) of the diagram below. A molecule deep inside the **bulk** is tugged equally in every direction (up, down, left, right, front, back) $\implies$ **net force $= 0$**. A molecule sitting on the **surface** has neighbours below and beside it, **none above** (air is practically empty!) $\implies$ it feels a **net inward downward pull**.
- To push a bulk molecule up to create new surface area, you must do **work against that inward pull**. Thus the surface carries extra potential energy (**surface energy** = energy required to increase surface area by $1\text{ m}^2$, unit $\text{J m}^{-2}$).
- **Surface tension ($\gamma$)** is the tangential force per unit length acting perpendicular to an imaginary line on the surface (unit $\text{N m}^{-1}$). Notice $\text{J m}^{-2} = (\text{N m})\text{ m}^{-2} = \text{N m}^{-1}$ — **surface tension and surface energy are numerically and dimensionally identical!**
- **Key Qualitative Effects:**
  - **Spherical drops & bubbles:** Minimizing surface area minimizes surface energy! Splitting one big drop into many tiny droplets **increases** total surface area, so it **requires work / absorbs energy**.
  - **Meniscus & Capillary Action (Panel B):** Compare **adhesive force** (liquid attracted to glass wall) vs **cohesive force** (liquid attracted to itself):
    - *Water in clean glass:* Adhesive $>$ Cohesive $\implies$ water wets glass, **concave meniscus** (edges curl up), contact angle $< 90^\circ$, **rises** inside a narrow capillary tube! (Narrower tube = **higher** rise.)
    - *Mercury in glass:* Cohesive $>$ Adhesive $\implies$ mercury does NOT wet glass, **convex meniscus** (bulges up in middle), contact angle $> 90^\circ$, **depressed** below outside level inside a narrow tube!
  - **Temperature & $T_c$:** Higher $T$ lowers $\gamma$. At the **critical temperature ($T_c$)**, the boundary between liquid and vapour disappears completely, so **$\gamma = 0$**!
  - **Surfactants (soaps, detergents):** Lower water's surface tension dramatically (while dissolved non-volatile ionic salts like $\text{NaCl}$ slightly raise it).

<svg id="u05t2-st" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 330" width="920" height="330" role="img" aria-label="Three-panel liquid state diagram showing surface tension inward pull versus balanced bulk pull, capillary rise and depression, and vapour pressure dynamic equilibrium">
  <defs>
    <marker id="u05t2-arr-red" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <polygon points="0,0 7,3.5 0,7" fill="#dc2626"/>
    </marker>
    <marker id="u05t2-arr-blue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <polygon points="0,0 6,3 0,6" fill="#0369a1"/>
    </marker>
    <marker id="u05t2-arr-org" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <polygon points="0,0 6,3 0,6" fill="#ea580c"/>
    </marker>
    <marker id="u05t2-arr-grn" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <polygon points="0,0 6,3 0,6" fill="#16a34a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="920" height="330" rx="12" fill="#f4f7fb" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="460" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Liquid State: Surface Tension, Capillarity &amp; Vapour Pressure (Topic 5.2)</text>

  <!-- Panel A: Surface Tension -->
  <rect x="16" y="40" width="318" height="274" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="175" y="61" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">(A) Surface Tension: Inward vs Bulk Pull</text>
  <!-- Beaker -->
  <rect x="44" y="108" width="204" height="164" rx="4" fill="#dbeafe" opacity="0.65"/>
  <line x1="44" y1="108" x2="248" y2="108" stroke="#0284c7" stroke-width="2.5"/>
  <path d="M 44,86 L 44,272 L 248,272 L 248,86" fill="none" stroke="#334155" stroke-width="2.5"/>
  <text x="236" y="99" text-anchor="end" font-family="Arial, sans-serif" font-size="10" fill="#64748b">Air / vapour (sparse)</text>

  <!-- Surface molecule -->
  <circle cx="136" cy="111" r="11" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.6"/>
  <!-- Sideways + diagonal downward arrows -->
  <line x1="125" y1="111" x2="94" y2="111" stroke="#0369a1" stroke-width="1.9" marker-end="url(#u05t2-arr-blue)"/>
  <line x1="147" y1="111" x2="178" y2="111" stroke="#0369a1" stroke-width="1.9" marker-end="url(#u05t2-arr-blue)"/>
  <line x1="128" y1="119" x2="108" y2="142" stroke="#0369a1" stroke-width="1.9" marker-end="url(#u05t2-arr-blue)"/>
  <line x1="144" y1="119" x2="164" y2="142" stroke="#0369a1" stroke-width="1.9" marker-end="url(#u05t2-arr-blue)"/>
  <!-- Bold red net inward pull -->
  <line x1="136" y1="122" x2="136" y2="171" stroke="#dc2626" stroke-width="3.2" marker-end="url(#u05t2-arr-red)"/>
  <text x="136" y="83" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#dc2626">Surface molecule (NO pull up!)</text>
  <text x="148" y="164" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#dc2626">Net inward pull</text>

  <!-- Bulk molecule -->
  <circle cx="136" cy="222" r="11" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="1.6"/>
  <line x1="136" y1="211" x2="136" y2="184" stroke="#0369a1" stroke-width="1.8" marker-end="url(#u05t2-arr-blue)"/>
  <line x1="136" y1="233" x2="136" y2="260" stroke="#0369a1" stroke-width="1.8" marker-end="url(#u05t2-arr-blue)"/>
  <line x1="125" y1="222" x2="98" y2="222" stroke="#0369a1" stroke-width="1.8" marker-end="url(#u05t2-arr-blue)"/>
  <line x1="147" y1="222" x2="174" y2="222" stroke="#0369a1" stroke-width="1.8" marker-end="url(#u05t2-arr-blue)"/>
  <line x1="128" y1="214" x2="109" y2="195" stroke="#0369a1" stroke-width="1.5" marker-end="url(#u05t2-arr-blue)"/>
  <line x1="144" y1="230" x2="163" y2="249" stroke="#0369a1" stroke-width="1.5" marker-end="url(#u05t2-arr-blue)"/>
  <text x="208" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0c4a6e">Bulk molecule</text>
  <text x="208" y="231" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.2" fill="#0c4a6e">F_net = 0</text>
  <text x="208" y="243" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.8" fill="#475569">(balanced pull)</text>

  <!-- Spherical droplet inset -->
  <circle cx="290" cy="148" r="24" fill="#38bdf8" opacity="0.85" stroke="#0284c7" stroke-width="1.8"/>
  <line x1="290" y1="126" x2="290" y2="137" stroke="#dc2626" stroke-width="1.5" marker-end="url(#u05t2-arr-red)"/>
  <line x1="290" y1="170" x2="290" y2="159" stroke="#dc2626" stroke-width="1.5" marker-end="url(#u05t2-arr-red)"/>
  <line x1="268" y1="148" x2="279" y2="148" stroke="#dc2626" stroke-width="1.5" marker-end="url(#u05t2-arr-red)"/>
  <line x1="312" y1="148" x2="301" y2="148" stroke="#dc2626" stroke-width="1.5" marker-end="url(#u05t2-arr-red)"/>
  <text x="290" y="186" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0f172a">Drop = sphere</text>
  <text x="290" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.8" fill="#475569">(min. surface area)</text>
  <text x="175" y="299" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.8" fill="#475569">Higher T → lower γ; at T_c, γ = 0</text>

  <!-- Panel B: Meniscus & Capillary Action -->
  <rect x="350" y="40" width="276" height="274" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="488" y="61" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">(B) Meniscus &amp; Capillary Action</text>

  <!-- Left dish: Water -->
  <rect x="372" y="192" width="102" height="72" fill="#bae6fd" opacity="0.7"/>
  <line x1="372" y1="192" x2="474" y2="192" stroke="#0284c7" stroke-width="1.8"/>
  <path d="M 372,182 L 372,264 L 474,264 L 474,182" fill="none" stroke="#475569" stroke-width="1.8"/>
  <!-- Capillary tube inside water -->
  <rect x="411" y="128" width="24" height="106" fill="#e0f2fe"/>
  <path d="M 411,128 Q 423,144 435,128 L 435,234 L 411,234 Z" fill="#38bdf8"/>
  <path d="M 411,128 Q 423,144 435,128" fill="none" stroke="#0369a1" stroke-width="2"/>
  <line x1="411" y1="92" x2="411" y2="234" stroke="#334155" stroke-width="1.8"/>
  <line x1="435" y1="92" x2="435" y2="234" stroke="#334155" stroke-width="1.8"/>
  <text x="423" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" font-weight="bold" fill="#0369a1">Water in glass</text>
  <text x="423" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.8" fill="#0369a1">concave (rises)</text>
  <text x="423" y="280" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.2" font-weight="bold" fill="#0369a1">Adhesive &gt; Cohesive</text>
  <text x="423" y="294" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.8" fill="#475569">Wets glass (θ &lt; 90°)</text>

  <!-- Right dish: Mercury -->
  <rect x="502" y="192" width="102" height="72" fill="#cbd5e1" opacity="0.8"/>
  <line x1="502" y1="192" x2="604" y2="192" stroke="#475569" stroke-width="1.8"/>
  <path d="M 502,182 L 502,264 L 604,264 L 604,182" fill="none" stroke="#475569" stroke-width="1.8"/>
  <!-- Capillary tube inside mercury (depressed below 192) -->
  <rect x="541" y="92" width="24" height="142" fill="#f8fafc"/>
  <path d="M 541,222 Q 553,206 565,222 L 565,236 L 541,236 Z" fill="#64748b"/>
  <path d="M 541,222 Q 553,206 565,222" fill="none" stroke="#1e293b" stroke-width="2"/>
  <line x1="541" y1="92" x2="541" y2="236" stroke="#334155" stroke-width="1.8"/>
  <line x1="565" y1="92" x2="565" y2="236" stroke="#334155" stroke-width="1.8"/>
  <text x="553" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" font-weight="bold" fill="#334155">Mercury in glass</text>
  <text x="553" y="178" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.8" fill="#334155">convex (drops)</text>
  <text x="553" y="280" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.2" font-weight="bold" fill="#334155">Cohesive &gt; Adhesive</text>
  <text x="553" y="294" text-anchor="middle" font-family="Arial, sans-serif" font-size="8.8" fill="#475569">No wetting (θ &gt; 90°)</text>

  <!-- Panel C: Vapour Pressure Equilibrium -->
  <rect x="642" y="40" width="262" height="274" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="773" y="61" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">(C) Closed Vessel: Vapour Pressure</text>
  <!-- Sealed vessel -->
  <rect x="688" y="96" width="170" height="162" rx="10" fill="#fef3c7" fill-opacity="0.28" stroke="#334155" stroke-width="2.2"/>
  <!-- Stopper -->
  <rect x="742" y="80" width="62" height="18" rx="4" fill="#64748b"/>
  <!-- Liquid pool -->
  <rect x="690" y="188" width="166" height="68" rx="8" fill="#bae6fd" opacity="0.8"/>
  <line x1="690" y1="188" x2="856" y2="188" stroke="#0284c7" stroke-width="2.2"/>
  <!-- Vapour particles -->
  <circle cx="718" cy="126" r="5" fill="#ea580c"/>
  <circle cx="764" cy="116" r="5" fill="#ea580c"/>
  <circle cx="818" cy="134" r="5" fill="#ea580c"/>
  <circle cx="742" cy="148" r="5" fill="#ea580c"/>
  <circle cx="798" cy="156" r="5" fill="#ea580c"/>
  <!-- Evaporation arrows (up) -->
  <line x1="726" y1="196" x2="726" y2="152" stroke="#ea580c" stroke-width="2.1" marker-end="url(#u05t2-arr-org)"/>
  <line x1="756" y1="196" x2="756" y2="156" stroke="#ea580c" stroke-width="2.1" marker-end="url(#u05t2-arr-org)"/>
  <!-- Condensation arrows (down) -->
  <line x1="794" y1="150" x2="794" y2="194" stroke="#16a34a" stroke-width="2.1" marker-end="url(#u05t2-arr-grn)"/>
  <line x1="824" y1="150" x2="824" y2="194" stroke="#16a34a" stroke-width="2.1" marker-end="url(#u05t2-arr-grn)"/>
  <text x="738" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#c2410c">Evaporate ↑</text>
  <text x="812" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#15803d">Condense ↓</text>
  <text x="773" y="244" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#0f172a">Rate(evap) = Rate(cond)</text>
  <text x="773" y="280" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#1e3a8a">Boiling: VP = P_ext</text>
  <text x="773" y="296" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#475569">VP independent of vessel area/volume</text>
</svg>

**3. Viscosity ($\eta$) — Internal Friction of Flowing Layers**

When a liquid flows smoothly over a glass sheet or through a narrow pipe without swirling, it moves in thin parallel sheets called **laminar flow**:
- The layer touching the **solid wall is stationary** ($v = 0$).
- Each next layer slides slightly faster, reaching **maximum speed right down the centre of the pipe**!
- Neighboring layers drag against each other via intermolecular forces. That internal resistance to flow is **viscosity**.

Qualitative relation (just to clarify meaning and units—no derivation needed): $F = \eta A \frac{du}{dz}$, where $\eta$ is the **coefficient of viscosity**.
- **SI unit:** $\text{N s m}^{-2} = \text{Pa s} = \text{kg m}^{-1}\text{ s}^{-1}$.
- **CGS unit:** **poise** ($\text{g cm}^{-1}\text{ s}^{-1}$). Conversion: **$1\text{ Pa s} = 10\text{ poise}$**, **$1\text{ poise} = 0.1\text{ Pa s}$** ($1\text{ cP} = 10^{-3}\text{ Pa s}$; water at $20\,^\circ\text{C}$ is about $1\text{ cP}$).
- **Factors increasing liquid viscosity:**
  1. **Stronger intermolecular forces, especially extensive H-bonding:** Glycerol (3 `–OH` groups, 3D H-bond network) $\gg$ ethylene glycol (2 `–OH`) $>$ water / ethanol $>$ diethyl ether / hexane!
  2. **Larger, longer, entangled molecules:** $\text{C}_{16}\text{H}_{34} > \text{C}_8\text{H}_{18} > \text{C}_5\text{H}_{12}$ (straight chains tangle more easily than compact spheres).
- **Critical temperature contrast (AMUEEE favourite trap!):**
  - **Liquids:** Heating **decreases** viscosity (molecules gain KE to slip free of intermolecular drag!).
  - **Gases:** Heating **increases** viscosity (faster gas molecules collide more often and transfer more momentum between moving layers!).
- *NCERT qualitative note:* Window glass is sometimes described as an extremely viscous liquid (amorphous solid) because its flow is imperceptibly slow.

#### Symbols & Conditions

- $\text{VP}$ (or $P^\circ$): Equilibrium vapour pressure of a pure liquid at temperature $T$ (closed vessel, liquid–vapour equilibrium).
- $P_{\text{ext}}$: External atmospheric/headspace pressure pushing down on the liquid surface.
- $\gamma$: Surface tension ($\text{N m}^{-1}$) = surface energy ($\text{J m}^{-2}$).
- $\theta$: Contact angle between liquid meniscus and solid wall ($\theta < 90^\circ$ wets/concave; $\theta > 90^\circ$ non-wetting/convex).
- $\eta$: Coefficient of viscosity ($\text{Pa s}$ in SI; **poise** in CGS; $1\text{ Pa s} = 10\text{ poise} = 1000\text{ cP}$).
- Summary trend when **temperature increases**:
  - Vapour pressure: **increases** ($\uparrow$)
  - Surface tension: **decreases** ($\downarrow$; hits $0$ at $T_c$)
  - Viscosity of **liquids**: **decreases** ($\downarrow$)
  - Viscosity of **gases**: **increases** ($\uparrow$)

#### Common Mistakes & Traps

1. **Thinking a wider pan has higher equilibrium vapour pressure:** False! A wider pan only makes evaporation reach equilibrium **faster** — the final equilibrium **vapour pressure** at a given $T$ is **identical**!
2. **Confusing normal boiling point ($1\text{ atm}$) with standard boiling point ($1\text{ bar}$):** Since $1\text{ bar} < 1\text{ atm}$, standard b.p. is **slightly lower** ($99.6\,^\circ\text{C}$ vs $100\,^\circ\text{C}$ for water).
3. **Forgetting that water rises higher in a narrower capillary tube:** Surface tension pulls the perimeter up, and a narrower tube holds less weight of water per unit perimeter — so narrower = **higher** rise!
4. **Saying "viscosity always decreases on heating":** Only true for **liquids**! For **gases**, viscosity **increases** with temperature.
5. **Forgetting liquid mercury's extraordinarily high surface tension:** Water beats organic liquids due to H-bonds, yet **mercury ($\text{Hg}$)** beats water by more than $6\times$ ($\sim 0.48\text{ N m}^{-1}$ vs $0.073\text{ N m}^{-1}$) because of strong **metallic bonding**!
6. **Getting the poise conversion backward:** Remember SI unit ($\text{Pa s}$) is **10 times larger** than CGS unit ($\text{poise}$): $1\text{ Pa s} = 10\text{ poise}$.

#### Speed Shortcuts

- **Volatility flip rule:** Highest IMF $\implies$ highest b.p., highest $\gamma$, highest $\eta$, and **LOWEST** vapour pressure!
- **Count the `–OH` groups for viscosity/b.p.:** Glycerol (3) $>$ Ethylene glycol (2) $>$ Ethanol (1) $>$ Diethyl ether (0). Instant ranking in 2 seconds!
- **Shape rule for drops:** Always pick **"minimum surface area for given volume"**.
- **Wetting rule:** **"A-C-R"** — **A**dhesive $>$ **C**ohesive $\implies$ **R**ises (concave, wets, $\theta < 90^\circ$).
- **Poise quick shift:** $\text{Pa s} \xrightarrow{\times 10} \text{poise} \xrightarrow{\times 100} \text{cP}$.
- **Altitude rule:** Higher mountain $\implies$ lower $P_{\text{ext}} \implies$ lower b.p. $\implies$ longer cooking time!

---

### Solved Examples

#### Example 1: Ranking Vapour Pressure & Boiling Points
Arrange **diethyl ether** ($\text{C}_2\text{H}_5\text{OC}_2\text{H}_5$), **ethanol** ($\text{C}_2\text{H}_5\text{OH}$), **water** ($\text{H}_2\text{O}$), and **glycerol** ($\text{HOCH}_2\text{CH(OH)CH}_2\text{OH}$) in order of **increasing vapour pressure** at $298\text{ K}$.

**Solution:**
- Count intermolecular glue strength:
  - **Glycerol:** 3 `–OH` groups $\implies$ massive 3D H-bond network (strongest glue).
  - **Water:** 2 `O–H` bonds per tiny molecule, up to 4 H-bonds per molecule (very strong).
  - **Ethanol:** 1 `–OH` group (moderate H-bonding).
  - **Diethyl ether:** No `O–H` bond (only weak dipole–dipole + London forces; weakest glue).
- Remember: **strongest glue = lowest vapour pressure**.
- Increasing vapour pressure: $\text{glycerol} < \text{water} < \text{ethanol} < \text{diethyl ether}$ (b.p. runs in the exact reverse order: $290\,^\circ\text{C} > 100\,^\circ\text{C} > 78\,^\circ\text{C} > 35\,^\circ\text{C}$).

#### Example 2: Boiling Point Under Changing External Pressure
At sea level water boils at $100\,^\circ\text{C}$. Explain qualitatively what happens to the boiling point of water: (a) on top of a high Himalayan peak, (b) inside a sealed pressure cooker, and (c) inside a vacuum distillation flask.

**Solution:**
- Boiling always begins the moment $\text{VP}_{\text{water}} = P_{\text{ext}}$.
- **(a) High peak:** Lower atmospheric pressure $\implies$ water's VP matches $P_{\text{ext}}$ at a **lower temperature** (e.g., $\sim 85\text{–}90\,^\circ\text{C}$). Food cooks more slowly.
- **(b) Pressure cooker:** Trapped steam raises $P_{\text{ext}}$ above $1\text{ atm}$ $\implies$ water must get hotter ($\sim 115\text{–}121\,^\circ\text{C}$) before its VP matches $P_{\text{ext}}$. Food cooks faster!
- **(c) Vacuum flask:** Vacuum pump sharply reduces $P_{\text{ext}}$ $\implies$ water boils at a much **lower temperature** (even room temperature if pumped hard enough!). Used to distill heat-sensitive liquids without breaking them down.

#### Example 3: Drops, Soap & Capillary Action
State clearly why: (a) small droplets of mercury on a glass plate roll around as almost perfect spheres, (b) adding detergent helps cold water remove grease from a cotton shirt, and (c) water climbs inside a glass capillary tube while mercury drops.

**Solution:**
- **(a)** Surface tension tries to pull the surface into the **minimum surface area for a given volume**, which is a **sphere**. Mercury also has extremely strong metallic cohesion and does not wet glass.
- **(b)** Detergent molecules act as **surfactants**, disrupting hydrogen bonding at the air–water interface and sharply **lowering surface tension**. This lets water wet fabric pores cleanly and carry away trapped oily dirt.
- **(c)** For water in glass, **adhesive forces** (water–glass attraction) exceed **cohesive forces** (water–water), giving a concave meniscus and **capillary rise**. For mercury in glass, **cohesive forces** dominate adhesive forces, giving a convex meniscus and **capillary depression**.

#### Example 4: Viscosity Ranking & Heating Effect
(a) Rank hexane ($\text{C}_6\text{H}_{14}$), ethanol ($\text{C}_2\text{H}_5\text{OH}$), ethylene glycol ($\text{HOCH}_2\text{CH}_2\text{OH}$), and glycerol in **increasing order of viscosity** at $25\,^\circ\text{C}$. (b) Compare how viscosity changes when you heat **liquid engine oil** versus **helium gas**.

**Solution:**
- **(a)** More H-bonding sites lock sliding layers together more tightly:
  $$\text{hexane (0 –OH)} < \text{ethanol (1 –OH)} < \text{ethylene glycol (2 –OH)} < \text{glycerol (3 –OH)}$$
- **(b)** Heating **liquid engine oil** supplies kinetic energy that overcomes intermolecular attractions between layers, so its **viscosity decreases** (flows faster). Heating **helium gas** speeds up atoms so they collide more vigorously and transfer momentum across adjacent gas layers, so its **viscosity increases**!

#### Example 5: Integrated Units, Surface Energy & Critical Point
(a) Show that $\text{N m}^{-1}$ and $\text{J m}^{-2}$ represent the exact same physical quantity. (b) Convert a viscosity of $0.08\text{ Pa s}$ to poise and centipoise. (c) What happens to the surface tension of liquid $\text{CO}_2$ as it is warmed to $31\,^\circ\text{C}$ (near $T_c$)?

**Solution:**
- **(a)** Since $1\text{ joule (J)} = 1\text{ newton metre (N m)}$, dividing both sides by $\text{m}^2$ gives:
  $$1\text{ J m}^{-2} = \frac{1\text{ N m}}{\text{m}^2} = 1\text{ N m}^{-1}$$
  Thus surface energy per unit area equals surface tension.
- **(b)** Since $1\text{ Pa s} = 10\text{ poise} = 1000\text{ cP}$:
  $$0.08\text{ Pa s} = 0.08 \times 10 = 0.8\text{ poise} = 80\text{ cP}$$
- **(c)** As temperature approaches critical temperature $T_c$ ($30.98\,^\circ\text{C}$ for $\text{CO}_2$), the liquid and vapour phases become indistinguishable and the meniscus vanishes; therefore **surface tension drops to zero** ($\gamma = 0$).

---

### "Try These"

1. **[AMUEEE/JEE Pattern Practice]** Pure water is placed in two closed vessels at $300\text{ K}$: Vessel X is a wide flat dish holding $50\text{ mL}$, and Vessel Y is a narrow tall cylinder holding $200\text{ mL}$. Once equilibrium is reached, how do their equilibrium vapour pressures compare?

a) $VP_X > VP_Y$ because Vessel X has larger surface area

b) $VP_Y > VP_X$ because Vessel Y holds more water

c) $VP_X = VP_Y$ because equilibrium vapour pressure depends only on temperature and nature of liquid

d) $VP_X = 4\,VP_Y$ because pressure is proportional to exposed surface area

2. **[AMUEEE/JEE Pattern Practice]** Compare the **normal boiling point** ($P_{\text{ext}} = 1\text{ atm}$) and **standard boiling point** ($P_{\text{ext}} = 1\text{ bar}$) of pure water:

a) Both are exactly $100\,^\circ\text{C}$

b) Standard boiling point ($99.6\,^\circ\text{C}$) is slightly lower than normal boiling point ($100\,^\circ\text{C}$)

c) Standard boiling point ($100.4\,^\circ\text{C}$) is slightly higher than normal boiling point ($100\,^\circ\text{C}$)

d) Standard boiling point is measured at $0\,^\circ\text{C}$

3. **[AMUEEE/JEE Pattern Practice]** Small falling raindrops naturally take a spherical shape because:

a) Gravity flattens only large drops into spheres

b) Air pressure pushes them uniformly into maximum surface area

c) Surface tension minimizes surface area for a fixed volume

d) High viscosity locks water molecules into a rigid spherical crystal

4. **[AMUEEE/JEE Pattern Practice]** Which of the following sequences represents the correct **decreasing** order of viscosity at $25\,^\circ\text{C}$?

a) $\text{Glycerol} > \text{Ethylene glycol} > \text{Ethanol} > \text{Diethyl ether}$

b) $\text{Ethanol} > \text{Ethylene glycol} > \text{Glycerol} > \text{Diethyl ether}$

c) $\text{Diethyl ether} > \text{Ethanol} > \text{Ethylene glycol} > \text{Glycerol}$

d) $\text{Ethylene glycol} > \text{Glycerol} > \text{Diethyl ether} > \text{Ethanol}$

5. **[AMUEEE/JEE Pattern Practice]** On increasing the temperature from $20\,^\circ\text{C}$ to $60\,^\circ\text{C}$, the **surface tension** and **viscosity** of liquid water respectively:

a) Increase and increase

b) Increase and decrease

c) Decrease and increase

d) Decrease and decrease

6. **[Practice Question]** Which statement accurately distinguishes **evaporation** from **boiling**?

a) Evaporation occurs throughout the liquid bulk; boiling occurs only at the surface

b) Evaporation takes place at all temperatures; boiling occurs at a fixed temperature where vapour pressure equals external pressure

c) Evaporation requires external bubbles to form; boiling is completely silent

d) Boiling causes cooling of the liquid while evaporation always heats the liquid

7. **[Practice Question]** Sprinkling water on a courtyard floor cools the surroundings on a hot summer afternoon primarily because:

a) Only the slowest water molecules escape, raising the average energy

b) Surface tension absorbs heat without any molecules leaving the liquid

c) Water freezes momentarily on warm tiles

d) High-kinetic-energy water molecules escape during evaporation, lowering the average kinetic energy of remaining water

8. **[Practice Question]** Choose the correct order of **increasing volatility (vapour pressure)** at room temperature:

a) $\text{Diethyl ether} < \text{Acetone} < \text{Ethanol} < \text{Water}$

b) $\text{Water} < \text{Ethanol} < \text{Acetone} < \text{Diethyl ether}$

c) $\text{Ethanol} < \text{Water} < \text{Diethyl ether} < \text{Acetone}$

d) $\text{Acetone} < \text{Diethyl ether} < \text{Water} < \text{Ethanol}$

9. **[Practice Question]** Why does cooking rice take longer at a high-altitude hill station compared to sea level in an open pot?

a) Lower atmospheric pressure lowers the boiling point of water below $100\,^\circ\text{C}$

b) Higher atmospheric pressure raises the boiling point of water above $100\,^\circ\text{C}$

c) Water's surface tension becomes zero at high altitude

d) Water becomes too viscous to enter rice grains

10. **[Practice Question]** Which pair of units correctly represents **surface tension** and **surface energy** respectively?

a) $\text{N m}$ and $\text{J m}^{-1}$

b) $\text{N m}^{-1}$ and $\text{J m}^{-2}$

c) $\text{N s m}^{-2}$ and $\text{Pa s}$

d) $\text{N m}^{-2}$ and $\text{J m}^{-3}$

11. **[Practice Question]** When a clean glass capillary tube is dipped vertically into liquid mercury, the meniscus inside the tube is:

a) Concave and higher than the outside level because adhesive forces exceed cohesive forces

b) Flat and level with the outside surface

c) Convex and depressed below the outside level because cohesive forces exceed adhesive forces

d) Convex and higher than the outside level because mercury wets glass strongly

12. **[Practice Question]** Adding a spoonful of detergent to water improves its ability to clean greasy fabric mainly because detergent:

a) Lowers surface tension so water wets the fibres easily

b) Increases surface tension so water beads off the shirt

c) Increases water's boiling point to $150\,^\circ\text{C}$

d) Freezes oil droplets on contact

13. **[Practice Question]** At the **critical temperature ($T_c$)** of a pure liquid, its surface tension becomes:

a) Infinite

b) Maximum

c) Half of its value at $0\,^\circ\text{C}$

d) Zero

14. **[Practice Question]** The CGS unit of coefficient of viscosity is **poise**. Which relation with the SI unit ($\text{Pa s}$) is exact?

a) $1\text{ Pa s} = 10\text{ poise}$

b) $1\text{ poise} = 10\text{ Pa s}$

c) $1\text{ Pa s} = 100\text{ poise}$

d) $1\text{ Pa s} = 0.1\text{ poise}$

15. **[Practice Question]** During steady laminar flow of a viscous liquid through a straight cylindrical pipe, where is the liquid speed **maximum** and where is it **minimum**?

a) Maximum at the pipe wall; minimum at the centre

b) Uniform everywhere across the cross-section

c) Maximum along the centre axis; virtually zero at the pipe wall

d) Maximum halfway to the wall; zero at both the centre and wall

#### Answer Key
1. c
2. b
3. c
4. a
5. d
6. b
7. d
8. b
9. a
10. b
11. c
12. a
13. d
14. a
15. c

#### Step-by-Step Solutions
1. **c:** Equilibrium vapour pressure depends only on the **nature of the liquid** and **temperature**. Surface area and volume only affect how quickly equilibrium is reached, not the final VP.
2. **b:** Since $1\text{ bar} = 0.987\text{ atm} < 1\text{ atm}$, water's vapour pressure reaches $1\text{ bar}$ slightly before reaching $1\text{ atm}$, giving a standard b.p. of $99.6\,^\circ\text{C}$ vs normal b.p. $100\,^\circ\text{C}$.
3. **c:** Surface tension pulls surface molecules inward to achieve the lowest surface energy; for any fixed volume, a **sphere** has the minimum possible surface area.
4. **a:** Viscosity grows with hydrogen-bonding capacity: glycerol (3 `–OH`) $>$ ethylene glycol (2 `–OH`) $>$ ethanol (1 `–OH`) $>$ diethyl ether (0 `–OH`).
5. **d:** Raising temperature increases molecular kinetic energy, weakening intermolecular glue, so both **surface tension** and **liquid viscosity** decrease.
6. **b:** Evaporation is a surface phenomenon occurring at all temperatures; boiling is a bulk phenomenon occurring only when $\text{VP} = P_{\text{ext}}$.
7. **d:** Only molecules possessing higher-than-average kinetic energy escape from the liquid surface, removing energy and dropping the average KE (temperature) of the remaining liquid.
8. **b:** Intermolecular attraction runs $\text{water} > \text{ethanol} > \text{acetone} > \text{diethyl ether}$. Volatility (vapour pressure) runs in the reverse order.
9. **a:** High altitude means thinner air and lower external pressure $P_{\text{ext}}$, so water reaches $\text{VP} = P_{\text{ext}}$ below $100\,^\circ\text{C}$; cooler boiling water cooks food more slowly.
10. **b:** Surface tension is force per unit length ($\text{N m}^{-1}$), and surface energy is work per unit area ($\text{J m}^{-2}$); both are dimensionally identical ($M T^{-2}$).
11. **c:** Mercury–mercury metallic cohesion is much stronger than mercury–glass adhesion, so mercury avoids wetting glass, forms a convex meniscus, and drops below the reservoir level inside the tube.
12. **a:** Surfactants such as soaps and detergents reduce water's surface tension, enabling water to spread and penetrate fine cloth fibres to lift grease.
13. **d:** At $T_c$, the meniscus separating liquid and vapour vanishes completely as both phases merge; without an interface, surface tension equals zero.
14. **a:** $1\text{ poise} = 1\text{ g cm}^{-1}\text{ s}^{-1} = \frac{10^{-3}\text{ kg}}{10^{-2}\text{ m}\cdot\text{s}} = 0.1\text{ kg m}^{-1}\text{ s}^{-1} = 0.1\text{ Pa s}$, hence $1\text{ Pa s} = 10\text{ poise}$.
15. **c:** Friction holds the outermost layer touching the stationary pipe wall at rest ($v \approx 0$). Layers move progressively faster toward the axis, reaching maximum speed right along the centre.

---

## Unit-End Practice Set

1. **[JEE Main 2026]** Match the LIST-I with LIST-II:
   - **LIST-I (Thermodynamic Process)**
     - A. Magnitude of work done in reversible isothermal expansion of $2\text{ mol}$ ideal gas from $2\text{ dm}^3$ to $20\text{ dm}^3$ at $300\text{ K}$
     - B. Magnitude of work done in irreversible isothermal expansion of $1\text{ mol}$ ideal gas from $1\text{ m}^3$ to $3\text{ m}^3$ at $300\text{ K}$ against constant pressure $3\text{ kPa}$
     - C. Magnitude of change in internal energy for adiabatic expansion of $1\text{ mol}$ ideal gas, $|\Delta T| = 320\text{ K}$, $C_V = \frac{3}{2}R$
     - D. Magnitude of change in enthalpy at constant pressure of $1\text{ mol}$ ideal gas, $|\Delta T| = 337\text{ K}$, $C_p = \frac{5}{2}R$
   - **LIST-II (Magnitude in kJ)**
     - I. $4$
     - II. $11.5$
     - III. $6$
     - IV. $7$

   Choose the correct answer from the options given below:

a) A-II, B-III, C-I, D-IV

b) A-III, B-II, C-IV, D-I

c) A-II, B-I, C-III, D-IV

d) A-I, B-II, C-III, D-IV

2. **[JEE Main 2026]** $20.0\text{ dm}^3$ of an ideal gas 'X' at $600\text{ K}$ and $0.5\text{ MPa}$ undergoes isothermal reversible expansion until pressure of the gas is $0.2\text{ MPa}$. Which of the following option is correct? (Given: $\log 2 = 0.3010$ and $\log 5 = 0.6989$)

a) $w = -9.1\text{ kJ}$, $\Delta U = 0$, $\Delta H = 0$, $q = 9.1\text{ kJ}$

b) $w = +4.1\text{ kJ}$, $\Delta U = 0$, $\Delta H = 0$, $q = -4.1\text{ kJ}$

c) $w = 9.1\text{ J}$, $\Delta U = 9.1\text{ J}$, $\Delta H = 0$, $q = 0$

d) $w = -3.9\text{ kJ}$, $\Delta U = 0$, $\Delta H = 0$, $q = 3.9\text{ kJ}$

3. **[JEE Main 2026]** Match the LIST-I with LIST-II:
   - **LIST-I (Isothermal process for ideal gas system)**
     - A. Reversible expansion
     - B. Free expansion
     - C. Irreversible expansion
     - D. Irreversible compression
   - **LIST-II (Work done, given $V_f > V_i$)**
     - I. $w = 0$
     - II. $w = -nRT \ln\left(\frac{V_f}{V_i}\right)$
     - III. $w = -p_{\text{ex}}(V_f - V_i)$
     - IV. $w = -p_{\text{ex}}(V_i - V_f)$

   Choose the correct answer from the options given below:

a) A-I, B-III, C-II, D-IV

b) A-II, B-I, C-III, D-IV

c) A-IV, B-I, C-III, D-II

d) A-IV, B-II, C-III, D-I

4. **[JEE Main 2024]** Choose the correct option for free expansion of an ideal gas under adiabatic condition from the following:

a) $q = 0, \Delta T \neq 0, w = 0$

b) $q = 0, \Delta T < 0, w \neq 0$

c) $q \neq 0, \Delta T = 0, w = 0$

d) $q = 0, \Delta T = 0, w = 0$

5. **[AMUEEE/JEE Pattern Practice]** Under identical temperature and pressure, an unknown gas X takes $4$ times longer to effuse through a pinhole than an equal volume of helium ($\text{He}$, $M = 4\text{ g mol}^{-1}$). The molar mass of X is:

a) $16\text{ g mol}^{-1}$

b) $32\text{ g mol}^{-1}$

c) $48\text{ g mol}^{-1}$

d) $64\text{ g mol}^{-1}$

6. **[AMUEEE/JEE Pattern Practice]** Among the following gases, which one has the **largest** van der Waals constant $a$ and is therefore the **most easily liquefied**?

a) $\text{H}_2$

b) $\text{N}_2$

c) $\text{CO}_2$

d) $\text{NH}_3$

7. **[AMUEEE/JEE Pattern Practice]** The value of the critical compressibility factor $Z_c = \frac{P_c V_c}{RT_c}$ predicted universally for any real gas obeying the van der Waals equation is:

a) $0.250$

b) $0.375$

c) $0.500$

d) $1.000$

8. **[AMUEEE/JEE Pattern Practice]** For a van der Waals gas, the exact ratio of its Boyle temperature ($T_B$) to its critical temperature ($T_c$) is:

a) $\frac{8}{27}$

b) $\frac{27}{8}$

c) $\frac{3}{8}$

d) $4$

9. **[AMUEEE/JEE Pattern Practice]** A $3.0\text{ L}$ bulb containing argon at $2.0\text{ atm}$ is connected via a narrow valve to a $5.0\text{ L}$ bulb containing neon at $4.0\text{ atm}$ at the same temperature. After opening the valve, the final equilibrium pressure is:

a) $3.00\text{ atm}$

b) $6.00\text{ atm}$

c) $3.50\text{ atm}$

d) $3.25\text{ atm}$

10. **[AMUEEE/JEE Pattern Practice]** Why does *p*-nitrophenol have a significantly **higher** boiling point than *o*-nitrophenol?

a) *p*-Nitrophenol forms **intermolecular** H-bonds, whereas *o*-nitrophenol forms **intramolecular** H-bonds

b) *o*-Nitrophenol has a much lower molar mass

c) *p*-Nitrophenol is nonpolar and held by stronger London forces

d) *o*-Nitrophenol cannot form any hydrogen bond at all

11. **[AMUEEE/JEE Pattern Practice]** On a compressibility factor ($Z$) versus pressure ($P$) plot at $273\text{ K}$, helium and hydrogen remain strictly above $Z = 1$ because:

a) Their intermolecular attraction constant $a$ is negligibly small, so finite-size repulsion dominates

b) Their molecules attract each other very strongly

c) They obey Charles's law even at $1000\text{ atm}$

d) They undergo condensation at $273\text{ K}$

12. **[AMUEEE/JEE Pattern Practice]** If the absolute temperature of an ideal gas is doubled and its pressure is halved, how does its density change?

a) Doubles

b) Remains unchanged

c) Becomes one-half

d) Becomes one-fourth

13. **[AMUEEE/JEE Pattern Practice]** When a sample of $\text{N}_2$ gas is replaced by the same number of moles of heavier $\text{CO}_2$ gas at the **same temperature**, the Maxwell–Boltzmann speed distribution curve:

a) Flattens and shifts its peak to the right (higher speed)

b) Remains completely unchanged because $T$ is identical

c) Sharpens (taller peak) and shifts its peak to the left (lower speed)

d) Splits into two separate peaks

14. **[AMUEEE/JEE Pattern Practice]** Calculate the pressure exerted by $1.0\text{ mol}$ of $\text{NH}_3$ ($a = 4.17\text{ atm L}^2\text{ mol}^{-2}$, $b = 0.037\text{ L mol}^{-1}$) in a $2.0\text{ L}$ vessel at $300\text{ K}$ using the van der Waals equation ($R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$):

a) $12.32\text{ atm}$

b) $11.50\text{ atm}$

c) $13.60\text{ atm}$

d) $10.12\text{ atm}$

15. **[AMUEEE/JEE Pattern Practice]** Select the hydrides that show anomalously **high** boiling points compared to their heavier group members due to hydrogen bonding:

a) $\text{CH}_4, \text{SiH}_4, \text{GeH}_4$

b) $\text{HCl}, \text{HBr}, \text{HI}$

c) $\text{NH}_3, \text{H}_2\text{O}, \text{HF}$

d) $\text{PH}_3, \text{H}_2\text{S}, \text{HCl}$

16. **[AMUEEE/JEE Pattern Practice]** A beaker of lukewarm water at $45\,^\circ\text{C}$ is placed under a bell jar connected to a vacuum pump. As air is pumped out, bubbles begin vigorously boiling across the entire liquid because:

a) Pumping adds heat directly into the water

b) Water's surface tension jumps sharply under vacuum

c) Vacuum turns water into an ideal gas immediately

d) The external pressure drops until it equals water's vapour pressure at $45\,^\circ\text{C}$

17. **[AMUEEE/JEE Pattern Practice]** A single spherical liquid drop of radius $R$ is broken into $8$ identical smaller spherical droplets at constant temperature. What happens to the **total surface area** and energy?

a) Surface area halves; energy is released

b) Surface area stays the same; zero energy change

c) Surface area doubles; work must be done (energy absorbed)

d) Surface area quadruples; energy is released

18. **[AMUEEE/JEE Pattern Practice]** Water droplets bead up into near-spheres on a waxy lotus leaf but spread flat across clean glass because:

a) On lotus leaf, cohesive forces exceed adhesive forces ($\theta > 90^\circ$); on glass, adhesive forces exceed cohesive forces ($\theta < 90^\circ$)

b) Water has zero surface tension on glass

c) Lotus leaves repel oxygen atoms magnetically

d) Glass melts water's hydrogen bonds chemically

19. **[AMUEEE/JEE Pattern Practice]** Read Statement I and Statement II carefully:
   - **Statement I:** The viscosity of a liquid decreases with increase in temperature.
   - **Statement II:** The viscosity of a gas also decreases with increase in temperature.

   Choose the correct option:

a) Both Statement I and Statement II are correct

b) Statement I is incorrect but Statement II is correct

c) Statement I is correct but Statement II is incorrect

d) Both Statement I and Statement II are incorrect

20. **[AMUEEE/JEE Pattern Practice]** Among the following liquids at $25\,^\circ\text{C}$, which one exhibits the **highest** surface tension?

a) Benzene

b) Water

c) Ethanol

d) Mercury

21. **[Practice Question]** Express a pressure of $380\text{ torr}$ and a temperature of $27\,^\circ\text{C}$ in SI units ($\text{Pa}$ and $\text{K}$):

a) $5.07 \times 10^4\text{ Pa}$ and $300\text{ K}$

b) $1.01 \times 10^5\text{ Pa}$ and $300\text{ K}$

c) $3.80 \times 10^5\text{ Pa}$ and $27\text{ K}$

d) $5.07 \times 10^4\text{ Pa}$ and $246\text{ K}$

22. **[Practice Question]** An elastic balloon contains $6.0\text{ L}$ of helium at $300\text{ K}$ and steady atmospheric pressure. When cooled to $200\text{ K}$ at constant pressure, its new volume becomes:

a) $9.0\text{ L}$

b) $4.5\text{ L}$

c) $4.0\text{ L}$

d) $3.0\text{ L}$

23. **[Practice Question]** Three straight-line isochores ($P$ versus $T$ plots for $1\text{ mol}$ of an ideal gas) are drawn for fixed volumes $V_1, V_2, V_3$. If the slopes obey $\text{slope}_1 > \text{slope}_2 > \text{slope}_3$, then:

a) $V_1 > V_2 > V_3$

b) $V_1 < V_2 < V_3$

c) $V_1 = V_2 = V_3$

d) $V_2 > V_1 > V_3$

24. **[Practice Question]** How many moles of an ideal gas occupy a $24.63\text{ L}$ flask at $1.0\text{ atm}$ and $300\text{ K}$ ($R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$)?

a) $0.50\text{ mol}$

b) $2.00\text{ mol}$

c) $1.50\text{ mol}$

d) $1.00\text{ mol}$

25. **[Practice Question]** At old STP ($0\,^\circ\text{C}, 1\text{ atm}$, molar volume $22.4\text{ L}$), $1.6\text{ g}$ of a pure diatomic gas occupies $1.12\text{ L}$. The gas is likely:

a) $\text{H}_2$

b) $\text{N}_2$

c) $\text{O}_2$

d) $\text{Cl}_2$

26. **[Practice Question]** A gas tank holds $0.5\text{ mol}$ of $\text{He}$ and $1.5\text{ mol}$ of $\text{Ne}$ at a total pressure of $4.0\text{ atm}$. The partial pressure of $\text{Ne}$ is:

a) $1.0\text{ atm}$

b) $2.0\text{ atm}$

c) $3.0\text{ atm}$

d) $3.5\text{ atm}$

27. **[Practice Question]** Dalton's law of partial pressures **cannot** be applied directly to which gas mixture at room temperature?

a) $\text{N}_2$ and $\text{O}_2$

b) $\text{He}$ and $\text{Ar}$

c) $\text{NH}_3$ and $\text{HCl}$

d) $\text{CH}_4$ and $\text{N}_2$

28. **[Practice Question]** In terms of gas pressure $P$ and density $d$, the root-mean-square speed ($v_{rms}$) of gas molecules equals:

a) $\sqrt{\frac{2P}{d}}$

b) $\sqrt{\frac{8P}{\pi d}}$

c) $\sqrt{\frac{P}{3d}}$

d) $\sqrt{\frac{3P}{d}}$

29. **[Practice Question]** Calculate the root-mean-square speed of hydrogen gas ($\text{H}_2$, $M = 2\text{ g mol}^{-1}$) at $300\text{ K}$ ($R = 8.314\text{ J K}^{-1}\text{ mol}^{-1}$):

a) $484\text{ m s}^{-1}$

b) $1120\text{ m s}^{-1}$

c) $1934\text{ m s}^{-1}$

d) $61.2\text{ m s}^{-1}$

30. **[Practice Question]** The ratio of the average translational kinetic energy of $1\text{ mol}$ of $\text{He}$ to that of $1\text{ mol}$ of $\text{CH}_4$ both kept at $350\text{ K}$ is:

a) $1 : 1$

b) $1 : 4$

c) $4 : 1$

d) $2 : 1$

31. **[Practice Question]** If the actual volume occupied by $1\text{ mol}$ of spherical molecules is $v_m$, then the van der Waals excluded-volume constant $b$ equals:

a) $v_m$

b) $2v_m$

c) $3v_m$

d) $4v_m$

32. **[Practice Question]** Which condition helps a real gas behave most closely like an **ideal gas**?

a) High pressure and low temperature

b) Low pressure and high temperature

c) High pressure and high temperature

d) Near its critical temperature and pressure

33. **[Practice Question]** A van der Waals gas has $a = 2.16\text{ atm L}^2\text{ mol}^{-2}$ and $b = 0.04\text{ L mol}^{-1}$. Its critical pressure $P_c$ and critical volume $V_c$ are respectively:

a) $50\text{ atm}$ and $0.12\text{ L mol}^{-1}$

b) $25\text{ atm}$ and $0.08\text{ L mol}^{-1}$

c) $75\text{ atm}$ and $0.16\text{ L mol}^{-1}$

d) $50\text{ atm}$ and $0.04\text{ L mol}^{-1}$

34. **[Practice Question]** Which order of boiling points of noble gases correctly reflects increasing London dispersion forces?

a) $\text{Xe} < \text{Kr} < \text{Ar} < \text{Ne} < \text{He}$

b) $\text{He} < \text{Ne} < \text{Ar} < \text{Kr} < \text{Xe}$

c) $\text{Ar} < \text{He} < \text{Ne} < \text{Xe} < \text{Kr}$

d) $\text{He} = \text{Ne} = \text{Ar} = \text{Kr} = \text{Xe}$

35. **[Practice Question]** Thermal energy completely dominates over intermolecular attractive forces in which state of matter?

a) Crystalline solid

b) Liquid

c) Gas

d) Amorphous solid

36. **[Practice Question]** On a plot of equilibrium vapour pressure (y-axis) versus temperature (x-axis) for three pure liquids A, B, and C, Curve A sits **highest** (reaches $1\text{ atm}$ at the lowest temperature). Which conclusion is true?

a) Liquid A is the least volatile and has the strongest intermolecular forces

b) Liquid A is the most volatile and has the lowest normal boiling point

c) Liquid A has the highest surface tension

d) Liquid A has the highest viscosity

37. **[Practice Question]** Convert a measured oil viscosity of $0.05\text{ Pa s}$ into **poise** and **centipoise** ($\text{cP}$):

a) $5.0\text{ poise}$ and $500\text{ cP}$

b) $0.5\text{ poise}$ and $50\text{ cP}$

c) $0.005\text{ poise}$ and $0.5\text{ cP}$

d) $50\text{ poise}$ and $5000\text{ cP}$

38. **[Practice Question]** Two clean glass capillary tubes of inner radii $0.2\text{ mm}$ (Tube 1) and $0.8\text{ mm}$ (Tube 2) are dipped upright into pure water. How do the water column heights compare?

a) Water rises higher in Tube 1 (narrower)

b) Water rises higher in Tube 2 (wider)

c) Water rises equally in both tubes

d) Water drops below the surface in Tube 1

39. **[Practice Question]** Why does warm honey pour smoothly off a spoon while chilled honey of the exact same composition flows sluggishly?

a) Heating decreases intermolecular drag by raising molecular kinetic energy

b) Heating destroys covalent bonds inside every molecule

c) Heating multiplies the cohesive forces fourfold

d) Heating turns laminar flow into zero-pressure vacuum

40. **[Practice Question]** Compare the viscosities of the straight-chain liquid alkanes $\text{C}_5\text{H}_{12}$ (pentane), $\text{C}_8\text{H}_{18}$ (octane), and $\text{C}_{16}\text{H}_{34}$ (hexadecane) at $25\,^\circ\text{C}$:

a) $\text{C}_{16}\text{H}_{34} < \text{C}_8\text{H}_{18} < \text{C}_5\text{H}_{12}$

b) $\text{C}_5\text{H}_{12} < \text{C}_8\text{H}_{18} < \text{C}_{16}\text{H}_{34}$

c) All three have identical viscosity because they are nonpolar

d) $\text{C}_8\text{H}_{18} < \text{C}_5\text{H}_{12} < \text{C}_{16}\text{H}_{34}$

### Answer Key
1. a
2. a
3. b
4. d
5. d
6. d
7. b
8. b
9. d
10. a
11. a
12. d
13. c
14. b
15. c
16. d
17. c
18. a
19. c
20. d
21. a
22. c
23. b
24. d
25. c
26. c
27. c
28. d
29. c
30. a
31. d
32. b
33. a
34. b
35. c
36. b
37. b
38. a
39. a
40. b

### Detailed Explanations
1. **a:** Calculate each magnitude carefully:
   - **A:** $|w| = nRT\ln(V_2/V_1) = 2 \times 8.314 \times 300 \times 2.303 \log(20/2) = 4988.4 \times 2.303 = 11488\text{ J} \approx 11.5\text{ kJ}$ $\to$ **II**.
   - **B:** $|w| = p_{\text{ex}}\Delta V = 3000\text{ Pa} \times (3 - 1)\text{ m}^3 = 6000\text{ J} = 6\text{ kJ}$ $\to$ **III**.
   - **C:** $|\Delta U| = n C_V |\Delta T| = 1 \times \frac{3}{2} \times 8.314 \times 320 = 3991\text{ J} \approx 4\text{ kJ}$ $\to$ **I**.
   - **D:** $|\Delta H| = n C_p |\Delta T| = 1 \times \frac{5}{2} \times 8.314 \times 337 = 7005\text{ J} \approx 7\text{ kJ}$ $\to$ **IV**.
2. **a:** For an isothermal process of an ideal gas, $\Delta U = 0$ and $\Delta H = 0$. Work done:
   $$w = -P_1 V_1 \ln\left(\frac{P_1}{P_2}\right) = -(0.5 \times 10^6\text{ Pa})(20.0 \times 10^{-3}\text{ m}^3) \times 2.303 \log\left(\frac{0.5}{0.2}\right)$$
   $$w = -10000 \times 2.303 \times (0.6989 - 0.3010) \approx -9163\text{ J} \approx -9.1\text{ kJ}$$
   Since $\Delta U = q + w = 0$, heat absorbed is $q = -w = +9.1\text{ kJ}$.
3. **b:** Given $V_f > V_i$:
   - **A** Reversible isothermal expansion: $w = -nRT\ln(V_f/V_i)$ $\to$ **II**.
   - **B** Free expansion ($p_{\text{ex}} = 0$): $w = 0$ $\to$ **I**.
   - **C** Irreversible expansion ($V_i \to V_f$): $w = -p_{\text{ex}}(V_f - V_i)$ $\to$ **III**.
   - **D** Irreversible compression ($V_f \to V_i$): $w = -p_{\text{ex}}(V_i - V_f) > 0$ $\to$ **IV**.
4. **d:** Adiabatic means $q = 0$. Free expansion (into vacuum, $p_{\text{ex}} = 0$) means $w = 0$. By first law, $\Delta U = q + w = 0$. Because internal energy of an ideal gas depends only on temperature, $\Delta T = 0$.
5. **d:** By Graham's law, $\frac{t_X}{t_{\text{He}}} = \sqrt{\frac{M_X}{M_{\text{He}}}} \implies 4 = \sqrt{\frac{M_X}{4}} \implies 16 = \frac{M_X}{4} \implies M_X = 64\text{ g mol}^{-1}$ (e.g., $\text{SO}_2$).
6. **d:** Van der Waals constant $a$ measures intermolecular attraction. Polar $\text{NH}_3$ forms strong hydrogen bonds, giving the highest $a$ ($\sim 4.17\text{ atm L}^2\text{ mol}^{-2}$) and easiest liquefaction among $\text{H}_2, \text{N}_2, \text{CO}_2, \text{NH}_3$.
7. **b:** Substitute $T_c = \frac{8a}{27Rb}$, $P_c = \frac{a}{27b^2}$, $V_c = 3b$:
   $$Z_c = \frac{\left(\frac{a}{27b^2}\right)(3b)}{R\left(\frac{8a}{27Rb}\right)} = \frac{3}{8} = 0.375$$
8. **b:** $T_B = \frac{a}{Rb}$ and $T_c = \frac{8a}{27Rb}$. Dividing gives $\frac{T_B}{T_c} = \frac{27}{8} = 3.375$.
9. **d:** Non-reacting noble gases at constant $T$: $P_{\text{final}} = \frac{P_1 V_1 + P_2 V_2}{V_1 + V_2} = \frac{2.0(3.0) + 4.0(5.0)}{3.0 + 5.0} = \frac{26.0}{8.0} = 3.25\text{ atm}$.
10. **a:** In *p*-nitrophenol, the `–OH` and `–NO2` groups sit far apart, so neighbouring molecules link via **intermolecular H-bonding**, raising boiling point sharply. In *o*-nitrophenol, those groups are adjacent and form **intramolecular H-bonding** (chelation), weakening attraction between separate molecules.
11. **a:** $\text{H}_2$ and $\text{He}$ are tiny and nonpolar with extremely small London forces (tiny $a$). Thus the negative dip term $-a/(RTV)$ is negligible at $273\text{ K}$, leaving $Z \approx 1 + Pb/RT > 1$.
12. **d:** From $d = \frac{PM}{RT}$, halving $P$ multiplies $d$ by $1/2$ and doubling $T$ multiplies $d$ by $1/2$. Combined factor $= \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.
13. **c:** At fixed $T$, $v_{mp} = \sqrt{2RT/M}$. Replacing $\text{N}_2$ ($28$) with heavier $\text{CO}_2$ ($44$) decreases average speed, crowding more molecules near lower speeds so the curve gets **taller/narrower and shifts left**.
14. **b:** $P = \frac{nRT}{V - nb} - \frac{an^2}{V^2} = \frac{1.0 \times 0.0821 \times 300}{2.0 - 0.037} - \frac{4.17 \times 1^2}{2.0^2} = \frac{24.63}{1.963} - 1.0425 = 12.547 - 1.0425 \approx 11.50\text{ atm}$ (vs ideal $12.32\text{ atm}$).
15. **c:** Hydrogen bonding occurs when H is bonded to tiny electronegative **N, O, or F**, giving $\text{NH}_3, \text{H}_2\text{O}, \text{HF}$ abnormally high boiling points compared to heavier group hydrides.
16. **d:** Boiling occurs whenever a liquid's vapour pressure equals external pressure. Removing air drops $P_{\text{ext}}$ down to water's VP at $45\,^\circ\text{C}$ ($\approx 72\text{ mmHg}$), initiating bulk boiling without heating!
17. **c:** Volume is conserved: $8 \times \frac{4}{3}\pi r^3 = \frac{4}{3}\pi R^3 \implies r = R/2$. New total surface area $= 8 \times 4\pi (R/2)^2 = 8\pi R^2 = 2 \times (4\pi R^2)$. Surface area **doubles**, requiring positive work (energy absorbed) against surface tension.
18. **a:** Wax/lotus surface is hydrophobic (water cohesion $>$ water–wax adhesion, $\theta > 90^\circ$, beads up). Clean glass is polar/hydrophilic (water–glass adhesion $>$ water cohesion, $\theta < 90^\circ$, spreads/wets).
19. **c:** In liquids, heating lowers intermolecular drag, so viscosity **decreases** (Statement I true). In gases, heating increases molecular collision speed and momentum transfer between layers, so viscosity **increases** (Statement II false).
20. **d:** Liquid mercury ($\text{Hg}$) has strong metallic bonding giving it a surface tension of $\sim 0.48\text{ N m}^{-1}$, vastly higher than water ($\sim 0.073\text{ N m}^{-1}$), benzene ($\sim 0.029$), or ethanol ($\sim 0.022$).
21. **a:** $380\text{ torr} = \frac{380}{760}\text{ atm} = 0.5\text{ atm} = 0.5 \times 1.01325 \times 10^5\text{ Pa} \approx 5.07 \times 10^4\text{ Pa}$. $T = 27 + 273 = 300\text{ K}$.
22. **c:** Charles's law at constant $P$: $V_2 = V_1 \frac{T_2}{T_1} = 6.0 \times \frac{200}{300} = 4.0\text{ L}$.
23. **b:** From $PV = nRT$ ($n = 1$), $P = \left(\frac{R}{V}\right)T$. Slope $= R/V$, which is **inversely** proportional to $V$. Largest slope means smallest volume: $V_1 < V_2 < V_3$.
24. **d:** $n = \frac{PV}{RT} = \frac{1.0 \times 24.63}{0.0821 \times 300} = \frac{24.63}{24.63} = 1.00\text{ mol}$.
25. **c:** Moles $n = \frac{1.12}{22.4} = 0.05\text{ mol}$. Molar mass $M = \frac{1.6}{0.05} = 32\text{ g mol}^{-1}$, which matches diatomic $\text{O}_2$.
26. **c:** Total moles $= 0.5 + 1.5 = 2.0\text{ mol}$. Mole fraction $x_{\text{Ne}} = \frac{1.5}{2.0} = 0.75$. Partial pressure $p_{\text{Ne}} = 0.75 \times 4.0 = 3.0\text{ atm}$.
27. **c:** Dalton's law requires **non-reacting** gases. $\text{NH}_3$ and $\text{HCl}$ react instantaneously at room temperature to form solid $\text{NH}_4\text{Cl}$.
28. **d:** Since $M/V = d$ for 1 mol, $v_{rms} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3PV}{M}} = \sqrt{\frac{3P}{d}}$.
29. **c:** Convert $M = 2\text{ g mol}^{-1} = 0.002\text{ kg mol}^{-1}$! Then $v_{rms} = \sqrt{\frac{3 \times 8.314 \times 300}{0.002}} = \sqrt{3741300} \approx 1934\text{ m s}^{-1}$.
30. **a:** Average translational kinetic energy per mole is $\frac{3}{2}RT$, which depends **only on temperature** (not molar mass). Same $T$ $\implies 1 : 1$.
31. **d:** Due to pairwise sphere collisions, the excluded volume per mole of molecules is four times their actual geometric volume: $b = 4v_m$.
32. **b:** At **low pressure**, molecules stay far apart (size $b$ negligible); at **high temperature**, fast molecules shrug off weak attraction ($a$ negligible). Hence $Z \to 1$.
33. **a:** $V_c = 3b = 3 \times 0.04 = 0.12\text{ L mol}^{-1}$. $P_c = \frac{a}{27b^2} = \frac{2.16}{27 \times 0.0016} = \frac{2.16}{0.0432} = 50\text{ atm}$.
34. **b:** Going down Group 18 ($\text{He} \to \text{Xe}$), atomic size and electron count rise, strengthening polarizability and London dispersion forces, so boiling point climbs steadily.
35. **c:** In gases, thermal kinetic energy overwhelms weak intermolecular forces, letting particles fly far apart to fill any container.
36. **b:** Higher vapour pressure at every temperature means molecules escape easily (**weakest IMF**, **most volatile**), hitting $P_{\text{ext}} = 1\text{ atm}$ earliest (**lowest normal boiling point**).
37. **b:** Multiply by $10$ to convert $\text{Pa s}$ to poise: $0.05 \times 10 = 0.5\text{ poise}$. Multiply poise by $100$ to get centipoise: $0.5 \times 100 = 50\text{ cP}$.
38. **a:** In capillary rise (for wetting liquids like water in glass), height is inversely proportional to tube radius ($h \propto 1/r$), so water climbs $4\times$ higher in the narrower $0.2\text{ mm}$ tube.
39. **a:** Higher temperature supplies more kinetic energy to liquid molecules, letting them overcome intermolecular drag between sliding layers and reducing viscosity.
40. **b:** Among homologous straight-chain alkanes, longer chains experience stronger London dispersion forces and greater physical entanglement, so viscosity increases steadily with chain length: $\text{C}_5\text{H}_{12} < \text{C}_8\text{H}_{18} < \text{C}_{16}\text{H}_{34}$.
