# Unit 17: Electrochemistry (Class 12)

## Complete List of AMUEEE Topics

- **Topic 17.1: Electrolytic Conductance, Kohlrausch's Law and Faraday's Laws of Electrolysis** — Metallic (electronic) vs electrolytic (ionic) conduction; factors affecting electrolytic conductance; resistance ($R$), resistivity ($\rho$), conductance ($G$), conductivity/specific conductance ($\kappa$), cell constant ($G^* = l/A$), molar conductivity ($\Lambda_m = \frac{1000\kappa}{M}$); equivalent conductivity ($\Lambda_{\text{eq}}$); variation of $\kappa$ and $\Lambda_m$ with dilution for strong and weak electrolytes (Debye–Hückel–Onsager equation); Kohlrausch's law of independent migration of ions, calculation of $\Lambda_m^\circ$, degree of dissociation ($\alpha$), dissociation constant ($K_a$), and solubility of sparingly soluble salts; Faraday's first and second laws of electrolysis ($m = ZIt$, equivalent weight, $1\text{ F} = 96500\text{ C mol}^{-1}$); qualitative products of electrolysis (molten vs aqueous NaCl, $\text{CuSO}_4$, $\text{H}_2\text{SO}_4$, preferential discharge, overpotential).
- **Topic 17.2: Galvanic Cells, Electrode Potential, Nernst Equation and Gibbs Energy** — Electrochemical vs electrolytic cells and external opposing potential ($E_{\text{ext}}$); Daniell cell, salt bridge (function and electrolyte choice), anode/cathode sign rules (LOAN mnemonic), cell representation; electrode potential, Standard Hydrogen Electrode (SHE), reference electrodes (calomel electrode), types of electrodes; electrochemical series (oxidizing/reducing strength, metal displacement, reactivity with acids, Born–Haber factors for $E^\circ$); standard cell EMF ($E^\circ_{\text{cell}} = E^\circ_R - E^\circ_L$); Nernst equation ($E = E^\circ - \frac{RT}{nF}\ln Q = E^\circ - \frac{0.0591}{n}\log Q$ at $298\text{ K}$), concentration cells, pH via hydrogen electrode; equilibrium constant ($K_c$) from $E^\circ_{\text{cell}}$; Gibbs free energy ($\Delta G = -nFE_{\text{cell}}$, $\Delta G^\circ = -nFE^\circ_{\text{cell}} = -RT\ln K_c$), non-additivity of $E^\circ$ (Latimer diagrams).
- **Topic 17.3: Commercial Cells, Fuel Cells and Corrosion** — Primary batteries: dry cell (Leclanche cell) and mercury cell (constant voltage, no ions in net reaction); secondary batteries: lead storage accumulator (discharging vs charging reactions, ~38% $\text{H}_2\text{SO}_4$ electrolyte) and nickel–cadmium (Ni–Cd) cell; fuel cells ($\text{H}_2\text{–O}_2$ fuel cell, high efficiency, eco-friendly, Apollo missions); electrochemical mechanism of corrosion (rusting of iron as miniature galvanic cell), factors promoting rusting (acidic gases, moisture, pH, electrolytes), and prevention methods (barrier coating, galvanization vs tin plating, sacrificial/cathodic protection, anti-rust solutions).

---

## Topic 17.1: Electrolytic Conductance, Kohlrausch's Law and Faraday's Laws of Electrolysis

#### 1. Ground-Zero Foundation

Suppose you have never studied electrochemistry before. Start with one simple question: **How does electricity travel through a chemical solution?**

- **Electrochemistry** connects **electrical energy** and **chemical reactions**. It works in **two opposite directions**:
  1. **Electrolysis (Electrical $\to$ Chemical):** You push electricity through a solution or molten salt to *force* a chemical reaction to happen (like electroplating silver on a spoon or splitting water into $\text{H}_2$ and $\text{O}_2$).
  2. **Galvanic / Voltaic Cell (Chemical $\to$ Electrical):** A spontaneous chemical reaction produces electricity on its own (like the AA battery inside your TV remote).
- **Two Ways Electricity Travels Through Matter:**
  - **Metallic (Electronic) Conduction:** Electricity flows through solid metals (copper wire, iron rod) via moving **electrons ($e^-$)**. *No matter moves* and *no chemical change* occurs. When you heat a metal, atoms vibrate more violently and block electrons — so **resistance increases** and **conductance decreases** as temperature rises.
  - **Electrolytic (Ionic) Conduction:** Electricity flows through aqueous solutions or molten salts via moving **ions (cations $+$ and anions $-$)**. *Matter actually moves* and *chemical reactions happen* at the electrodes. When you heat a solution, ions move faster and viscosity drops — so **resistance decreases** and **conductance increases** as temperature rises!
- **Electrolytes (Ion Makers):**
  - **Strong electrolytes** split almost **100%** into ions in water (e.g., $\text{NaCl}$, $\text{KCl}$, $\text{HCl}$, $\text{NaOH}$, $\text{H}_2\text{SO}_4$, $\text{K}_2\text{SO}_4$).
  - **Weak electrolytes** split only **partially** (often 1–5%) into ions in water (e.g., $\text{CH}_3\text{COOH}$, $\text{NH}_4\text{OH}$, $\text{HCN}$, $\text{HF}$).
  - **Non-electrolytes** do NOT form ions at all (e.g., sugar, urea, glucose, pure ethanol), so they do not conduct electricity.
- **What Changes Electrolytic Conductance?**
  1. **Nature of electrolyte:** Strong $>$ Weak (more free ions = better conduction).
  2. **Inter-ionic attractions:** Stronger solute–solute pull slows ions down.
  3. **Solvation (hydration) of ions:** Tiny bare ions like $\text{Li}^+$ grab a *huge* coat of water molecules and become bulky swimmers, moving *slower* than $\text{K}^+$ or $\text{Cs}^+$!
  4. **Nature of solvent & viscosity:** Higher dielectric constant (like water) separates ions better; higher viscosity slows ions down (like swimming in honey vs water).
  5. **Concentration:** Affects both conductivity ($\kappa$) and molar conductivity ($\Lambda_m$), explained below.
  6. **Temperature:** Higher $T$ gives ions more kinetic energy and lowers viscosity $\implies$ conductance **increases**.
  7. **Crucial Exam Fact — Nature of the Electrodes:** The metal used to make the electrodes (say Pt vs graphite) does **NOT** affect the electrolytic conductance of the bulk solution itself!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 350" width="840" height="350" role="img" aria-label="Electrolytic cell showing battery, inert electrodes, ion migration, and electrode reactions">
  <defs>
    <marker id="u17t1-arr-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
    <marker id="u17t1-arr-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/>
    </marker>
    <marker id="u17t1-arr-g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="840" height="350" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="420" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">Electrolytic Cell: Using Electricity to Drive a Chemical Reaction</text>

  <!-- Tank -->
  <rect x="170" y="132" width="380" height="170" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>
  <rect x="173" y="160" width="374" height="139" rx="3" fill="#bae6fd" opacity="0.75"/>
  <line x1="173" y1="160" x2="547" y2="160" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="6,4"/>
  <text x="360" y="288" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0c4a6e">Molten Salt or Aqueous Electrolyte (e.g., NaCl)</text>

  <!-- Anode (Left, +) -->
  <rect x="235" y="102" width="26" height="145" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
  <text x="248" y="95" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">ANODE (+)</text>

  <!-- Cathode (Right, -) -->
  <rect x="459" y="102" width="26" height="145" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
  <text x="472" y="95" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#2563eb">CATHODE (−)</text>

  <!-- Wires + Battery -->
  <polyline points="248,102 248,60 335,60" fill="none" stroke="#1e293b" stroke-width="2.5"/>
  <polyline points="472,102 472,60 385,60" fill="none" stroke="#1e293b" stroke-width="2.5"/>
  <line x1="335" y1="45" x2="335" y2="75" stroke="#dc2626" stroke-width="3.5"/>
  <text x="325" y="54" text-anchor="end" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">+</text>
  <line x1="350" y1="51" x2="350" y2="69" stroke="#2563eb" stroke-width="3.5"/>
  <line x1="370" y1="45" x2="370" y2="75" stroke="#dc2626" stroke-width="3.5"/>
  <line x1="385" y1="51" x2="385" y2="69" stroke="#2563eb" stroke-width="3.5"/>
  <text x="395" y="54" text-anchor="start" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#2563eb">−</text>
  <line x1="335" y1="60" x2="385" y2="60" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="360" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0f172a">DC Battery (External Source)</text>

  <!-- Electron flow arrows -->
  <line x1="275" y1="53" x2="315" y2="53" stroke="#059669" stroke-width="2" marker-end="url(#u17t1-arr-g)"/>
  <text x="295" y="47" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#059669">e⁻ out</text>
  <line x1="405" y1="53" x2="445" y2="53" stroke="#059669" stroke-width="2" marker-end="url(#u17t1-arr-g)"/>
  <text x="425" y="47" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#059669">e⁻ in</text>

  <!-- Ions moving -->
  <circle cx="330" cy="196" r="15" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="330" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#991b1b">Cl⁻</text>
  <line x1="313" y1="196" x2="266" y2="196" stroke="#dc2626" stroke-width="2" marker-end="url(#u17t1-arr-r)"/>
  <text x="292" y="187" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#991b1b">Anions</text>

  <circle cx="390" cy="236" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="390" y="240" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#1e40af">Na⁺</text>
  <line x1="407" y1="236" x2="454" y2="236" stroke="#2563eb" stroke-width="2" marker-end="url(#u17t1-arr-b)"/>
  <text x="429" y="227" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#1e40af">Cations</text>

  <!-- Callout Boxes Left & Right -->
  <rect x="20" y="128" width="136" height="106" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="88" y="149" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#991b1b">At ANODE (+)</text>
  <text x="88" y="167" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#7f1d1d">OXIDATION (loss of e⁻)</text>
  <text x="88" y="186" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a">2Cl⁻ → Cl₂ + 2e⁻</text>
  <text x="88" y="205" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Anions migrate here</text>
  <text x="88" y="221" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Positive terminal</text>

  <rect x="564" y="128" width="256" height="106" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="692" y="149" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#1e40af">At CATHODE (−)</text>
  <text x="692" y="167" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e3a8a">REDUCTION (gain of e⁻)</text>
  <text x="692" y="186" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a">Molten: Na⁺ + e⁻ → Na(l)</text>
  <text x="692" y="204" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a">Aqueous: 2H₂O + 2e⁻ → H₂ + 2OH⁻</text>
  <text x="692" y="221" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#475569">Cations migrate here (Negative terminal)</text>

  <!-- Memory tip bar -->
  <rect x="20" y="314" width="800" height="26" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="420" y="331" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#92400e">Universal Rule (Works in EVERY Cell): AN-OX (Oxidation at Anode)  |  RED-CAT (Reduction at Cathode) — Only +/− signs flip!</text>
</svg>

#### 2. Everyday Intuition

- **Water-Pipe / Toll-Booth Analogy for Resistance ($R$) vs Conductance ($G$):**
  Imagine electricity (moving ions) is **traffic flowing down a highway through toll booths**:
  - **Resistance ($R$):** How many **toll booths / obstacles** block the cars. A **longer** highway (larger distance $l$ between electrodes) has more toll booths ($R \propto l$). A **wider** highway (larger plate area $A$) lets more lanes pass simultaneously ($R \propto 1/A$).
    $$R = \rho \frac{l}{A}$$
  - **Resistivity ($\rho$):** The "bumpiness" of the road surface itself (depends on the material/solution, NOT the pipe's shape).
  - **Conductance ($G = 1/R$):** How **easily** traffic flows! Think of it as the inverse of blockage (unit: **siemens, S**, where $1\text{ S} = 1\ \Omega^{-1} = 1\text{ mho}$).
  - **Conductivity / Specific Conductance ($\kappa = 1/\rho$):** How smoothly **one unit cube** ($1\text{ cm} \times 1\text{ cm} \times 1\text{ cm}$, or $1\text{ m}^3$) of the highway conducts traffic!
  - **Cell Constant ($G^* = l/A$):** The fixed **shape factor** of the conductivity cell (length of pipe divided by lane width). Once you build the cell, $G^*$ stays locked forever — so you measure it once using a standard KCl solution, and then $\kappa = G \times G^* = G^*/R$ for *any* unknown solution!
- **Why $\kappa$ Drops When You Add Water, Yet $\Lambda_m$ Rises (The Crowded Room Analogy):**
  - Pour $1\text{ L}$ of water into a salty glass. Each $1\text{ cm}^3$ cube now contains **fewer ions** $\implies$ **conductivity ($\kappa$) ALWAYS decreases** on dilution!
  - Now ask: "How well does **1 full mole** of salt conduct across the *entire* enlarged tank?" You spread the same mole into a bigger pool where ions stop bumping into each other (strong electrolyte) **and** more neutral molecules break apart into fresh ions (weak electrolyte)! That total conducting power per mole is **molar conductivity ($\Lambda_m$)**, so **$\Lambda_m$ ALWAYS increases** on dilution!

#### 3. Step-by-Step Concept Mechanism

1. **Fundamental Conductance Formulas:**
   - Ohm's law: $V = IR$, where $R$ is in $\Omega$.
   - Resistance and resistivity: $R = \rho\dfrac{l}{A}$.
   - Conductance: $G = \dfrac{1}{R}$ (unit: $\text{S}$ or $\Omega^{-1}$).
   - Cell constant: $G^* = \dfrac{l}{A}$ (unit: $\text{cm}^{-1}$ or $\text{m}^{-1}$).
   - Conductivity (specific conductance):
     $$\kappa = \frac{1}{\rho} = \frac{1}{R} \cdot \frac{l}{A} = G \cdot G^* = \frac{G^*}{R}$$
     *(Common unit: $\text{S cm}^{-1}$; SI unit: $\text{S m}^{-1}$, with $1\text{ S cm}^{-1} = 100\text{ S m}^{-1}$.)*

2. **Molar Conductivity ($\Lambda_m$) and Equivalent Conductivity ($\Lambda_{\text{eq}}$):**
   - If $M$ (or $c$) is molarity in $\text{mol L}^{-1}$, the volume containing $1\text{ mol}$ is $\frac{1000}{M}\text{ cm}^3$:
     $$\Lambda_m = \frac{\kappa \times 1000}{M}\quad (\text{when }\kappa\text{ is in }\text{S cm}^{-1},\; M\text{ in mol L}^{-1}\implies \Lambda_m\text{ in S cm}^2\text{ mol}^{-1})$$
   - In pure SI units ($\kappa$ in $\text{S m}^{-1}$, $c$ in $\text{mol m}^{-3}$): $\Lambda_m = \dfrac{\kappa}{c}$ (unit: $\text{S m}^2\text{ mol}^{-1}$; note $1\text{ S m}^2\text{ mol}^{-1} = 10^4\text{ S cm}^2\text{ mol}^{-1}$).
   - If $\kappa$ is in $\text{S m}^{-1}$ and $M$ is in $\text{mol L}^{-1}$: $\Lambda_m = \dfrac{\kappa}{1000\,M}\text{ S m}^2\text{ mol}^{-1}$.
   - **Equivalent conductivity:** Replace molarity $M$ by normality $N = M \times n\text{-factor}$:
     $$\Lambda_{\text{eq}} = \frac{\kappa \times 1000}{N} = \frac{\Lambda_m}{n\text{-factor}}$$
     *(For $\text{MgCl}_2$ or $\text{CaSO}_4$, $n\text{-factor} = 2$; for $\text{Al}_2(\text{SO}_4)_3$, $n\text{-factor} = 6$!)*

3. **Variation of $\Lambda_m$ with Concentration ($c$):**
   - **Strong electrolytes (e.g., $\text{KCl}$, $\text{NaCl}$, $\text{HCl}$):** Already ~100% ionized! Dilution merely separates ions so inter-ionic drag fades. $\Lambda_m$ increases **slowly and linearly** with decreasing $\sqrt{c}$ following the **Debye–Hückel–Onsager equation**:
     $$\Lambda_m = \Lambda_m^\circ - A\sqrt{c}$$
     Here $\Lambda_m^\circ$ (limiting molar conductivity at infinite dilution, $c \to 0$) is found directly by **extrapolating the straight line to the $y$-axis**. Note: $A$ depends on the *type* of electrolyte (e.g., $1:1$ like $\text{NaCl}/\text{KCl}$, $2:1$ like $\text{CaCl}_2$, $2:2$ like $\text{MgSO}_4$), NOT the specific ion identity!
   - **Weak electrolytes (e.g., $\text{CH}_3\text{COOH}$, $\text{NH}_4\text{OH}$):** Mostly undissociated molecules at normal concentration. On dilution, **degree of dissociation ($\alpha$) jumps steeply** (Ostwald's dilution law), so $\Lambda_m$ **rises sharply as $c \to 0$** (or equivalently **decreases sharply as concentration increases**). Because the curve becomes nearly vertical near $c = 0$, you **cannot** extrapolate it to get $\Lambda_m^\circ$!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 330" width="820" height="330" role="img" aria-label="Plot of molar conductivity versus square root of concentration for strong and weak electrolytes">
  <defs>
    <marker id="u17t1-axis" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0f172a"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="820" height="330" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">Molar Conductivity (Λₘ) vs √c: Strong vs Weak Electrolytes</text>

  <!-- Plot background -->
  <rect x="92" y="50" width="430" height="225" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
  <!-- Grid lines -->
  <line x1="92" y1="106" x2="522" y2="106" stroke="#f1f5f9" stroke-width="1"/>
  <line x1="92" y1="162" x2="522" y2="162" stroke="#f1f5f9" stroke-width="1"/>
  <line x1="92" y1="218" x2="522" y2="218" stroke="#f1f5f9" stroke-width="1"/>
  <line x1="200" y1="50" x2="200" y2="275" stroke="#f1f5f9" stroke-width="1"/>
  <line x1="308" y1="50" x2="308" y2="275" stroke="#f1f5f9" stroke-width="1"/>
  <line x1="415" y1="50" x2="415" y2="275" stroke="#f1f5f9" stroke-width="1"/>

  <!-- Axes -->
  <line x1="92" y1="275" x2="536" y2="275" stroke="#0f172a" stroke-width="2" marker-end="url(#u17t1-axis)"/>
  <line x1="92" y1="275" x2="92" y2="42" stroke="#0f172a" stroke-width="2" marker-end="url(#u17t1-axis)"/>
  <text x="307" y="302" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#0f172a">c¹/² (mol¹/² L⁻¹/²)</text>
  <text x="84" y="292" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#475569">0</text>
  <text x="28" y="165" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a" transform="rotate(-90 28 165)">Λₘ (S cm² mol⁻¹)</text>

  <!-- Y-axis ticks -->
  <text x="84" y="222" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">100</text>
  <text x="84" y="166" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">200</text>
  <text x="84" y="110" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">300</text>
  <text x="84" y="60" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" fill="#475569">400</text>

  <!-- Weak electrolyte curve: CH3COOH (steeply curving up to ~390 at c=0) -->
  <path d="M 102,64 C 106,125 112,188 135,220 C 170,252 250,259 495,264" fill="none" stroke="#dc2626" stroke-width="3"/>
  <!-- Dashed vertical guide showing cannot extrapolate cleanly -->
  <circle cx="92" cy="56" r="4.5" fill="#dc2626"/>
  <text x="115" y="75" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626">CH₃COOH (Weak)</text>
  <text x="115" y="90" font-family="Arial, sans-serif" font-size="10" fill="#991b1b">Λₘ° = 390.5 (via Kohlrausch!)</text>

  <!-- Strong electrolyte line: KCl (linear from ~150 at c=0 to ~128 at right) -->
  <line x1="92" y1="190" x2="175" y2="195" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,4"/>
  <line x1="175" y1="195" x2="495" y2="215" stroke="#2563eb" stroke-width="3"/>
  <circle cx="92" cy="190" r="4.5" fill="#2563eb"/>
  <text x="84" y="193" text-anchor="end" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#2563eb">150</text>
  <text x="330" y="195" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#2563eb">KCl (Strong: Λₘ = Λₘ° − A√c)</text>

  <!-- Slope callout -->
  <text x="370" y="242" font-family="Arial, sans-serif" font-size="10.5" fill="#1e40af">Gentle linear slope = −A</text>
  <text x="370" y="256" font-family="Arial, sans-serif" font-size="10" fill="#991b1b">Steep drop as √c grows</text>

  <!-- Legend / Key Insights Panel -->
  <rect x="546" y="50" width="254" height="225" rx="8" fill="#eef2ff" stroke="#818cf8" stroke-width="1.5"/>
  <text x="673" y="73" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#312e81">Key Graph Takeaways</text>
  <text x="560" y="98" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#2563eb">● Strong (KCl, NaCl, HCl):</text>
  <text x="568" y="114" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">Straight line with slope = −A.</text>
  <text x="568" y="129" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">Extrapolate straight to c = 0</text>
  <text x="568" y="144" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">to read Λₘ° directly.</text>

  <text x="560" y="170" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#dc2626">● Weak (CH₃COOH, NH₄OH):</text>
  <text x="568" y="186" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">Steep upward curve as c → 0.</text>
  <text x="568" y="201" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">Cannot extrapolate to y-axis!</text>
  <text x="568" y="216" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">Must use Kohlrausch's Law.</text>

  <rect x="558" y="229" width="230" height="36" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
  <text x="673" y="245" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#92400e">JEE Trap: Λₘ°(CH₃COOH) ≈ 390.5</text>
  <text x="673" y="259" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#92400e">&gt; Λₘ°(KCl) ≈ 149.8 (fast H⁺ ion!)</text>
</svg>

4. **Kohlrausch's Law of Independent Migration of Ions:**
   At infinite dilution ($c \to 0$), ions are so far apart that they **do not interact at all**. Each ion contributes its own fixed limiting molar ionic conductivity ($\lambda_+^\circ$ or $\lambda_-^\circ$), regardless of its partner ion:
   $$\Lambda_m^\circ(A_\nu^+ B_\nu^-) = \nu_+ \lambda_+^\circ + \nu_- \lambda_-^\circ$$
   - For $\text{NaCl}$: $\Lambda_m^\circ(\text{NaCl}) = \lambda^\circ_{\text{Na}^+} + \lambda^\circ_{\text{Cl}^-}$.
   - For $\text{CaCl}_2$: $\Lambda_m^\circ(\text{CaCl}_2) = \lambda^\circ_{\text{Ca}^{2+}} + 2\lambda^\circ_{\text{Cl}^-}$.
   - For $\text{Al}_2(\text{SO}_4)_3$: $\Lambda_m^\circ = 2\lambda^\circ_{\text{Al}^{3+}} + 3\lambda^\circ_{\text{SO}_4^{2-}}$.
   - *Note:* In **equivalent** form, stoichiometric coefficients disappear: $\Lambda_{\text{eq}}^\circ = \lambda_{\text{eq},+}^\circ + \lambda_{\text{eq},-}^\circ$!
   - **Four High-Yield Applications:**
     1. Finding $\Lambda_m^\circ$ of a weak electrolyte from strong electrolytes:
        $$\Lambda_m^\circ(\text{CH}_3\text{COOH}) = \Lambda_m^\circ(\text{CH}_3\text{COONa}) + \Lambda_m^\circ(\text{HCl}) - \Lambda_m^\circ(\text{NaCl})$$
     2. **Degree of dissociation ($\alpha$):** $\alpha = \dfrac{\Lambda_m}{\Lambda_m^\circ}$.
     3. **Dissociation constant ($K_a$ or $K_b$):**
        $$K_a = \frac{c\alpha^2}{1 - \alpha} = \frac{c\Lambda_m^2}{\Lambda_m^\circ(\Lambda_m^\circ - \Lambda_m)}$$
     4. **Solubility ($s$) & $K_{sp}$ of sparingly soluble salts** (e.g., $\text{AgCl}$, $\text{BaSO}_4$): Saturated solution is so dilute that $\Lambda_m \approx \Lambda_m^\circ$, and $M = s$:
        $$s = \frac{\kappa_{\text{salt}} \times 1000}{\Lambda_m^\circ}\quad (\text{in mol L}^{-1}), \qquad \kappa_{\text{salt}} = \kappa_{\text{solution}} - \kappa_{\text{water}}$$

5. **Faraday's Laws of Electrolysis:**
   - **Charge of 1 mole of electrons (1 Faraday):**
     $$1\text{ F} = N_A \cdot e = 6.022 \times 10^{23} \times 1.602 \times 10^{-19}\text{ C} \approx 96487\text{ C mol}^{-1} \approx 96500\text{ C mol}^{-1}$$
   - **Faraday's First Law:** Mass ($m$) deposited or liberated at an electrode is directly proportional to charge passed ($Q = It$):
     $$m = ZQ = ZIt = \frac{E}{96500} \cdot I \cdot t = \frac{M \cdot I \cdot t}{n \cdot F}$$
     where $Z = \dfrac{E}{F} = \dfrac{M}{nF}$ is the **electrochemical equivalent** (mass deposited by **1 coulomb** of charge!), $E = \dfrac{M}{n}$ is the chemical equivalent weight, and $n$ is the number of electrons transferred per formula unit/atom in the half-reaction.
   - **Stoichiometry Shortcut (Mole Method):** Moles of electrons passed $= \dfrac{It}{F}$; moles of substance formed $= \dfrac{It}{nF}$!
   - **Faraday's Second Law:** When the **same charge ($Q$)** passes through different electrolytic cells connected **in series**, the masses deposited are proportional to their **equivalent weights ($E_1, E_2$)**:
     $$\frac{m_1}{m_2} = \frac{E_1}{E_2} = \frac{Z_1}{Z_2} \iff \text{equivalents of } 1 = \text{equivalents of } 2$$

6. **Products of Electrolysis (Who Wins at Each Electrode?):**
   - **Cathode (Reduction — highest $E^\circ_{\text{red}}$ wins!):**
     - Active metals ($\text{Na}^+, \text{K}^+, \text{Mg}^{2+}, \text{Ca}^{2+}, \text{Al}^{3+}$) have very negative $E^\circ_{\text{red}}$ (e.g., $\text{Na}^+: -2.71\text{ V}$, $\text{Mg}^{2+}: -2.37\text{ V}$). In **aqueous** solution, **water gets reduced instead**, liberating **$\text{H}_2(g)$**:
       $$2\text{H}_2\text{O}(l) + 2e^- \longrightarrow \text{H}_2(g) + 2\text{OH}^-(aq) \quad (E^\circ = -0.83\text{ V at pH } 14,\; -0.41\text{ V at pH } 7)$$
     - Less reactive metals ($\text{Ag}^+ (+0.80\text{ V}), \text{Hg}_2^{2+} (+0.79\text{ V}), \text{Cu}^{2+} (+0.34\text{ V})$) beat water and **deposit as metals**!
   - **Anode (Oxidation — lowest $E^\circ_{\text{red}}$ wins, EXCEPT overpotential!):**
     - **Water oxidation:** $2\text{H}_2\text{O}(l) \to \text{O}_2(g) + 4\text{H}^+(aq) + 4e^-$ ($E^\circ = +1.23\text{ V}$) vs **Chloride oxidation:** $2\text{Cl}^- \to \text{Cl}_2(g) + 2e^-$ ($E^\circ = +1.36\text{ V}$). Even though $\text{O}_2$ is thermodynamically easier, evolving $\text{O}_2$ needs a large **overpotential (extra kinetic push)** — so in concentrated aqueous NaCl (brine), **$\text{Cl}_2(g)$ wins at the anode!**
     - **Oxoanions** ($\text{SO}_4^{2-}, \text{NO}_3^-, \text{CO}_3^{2-}, \text{PO}_4^{3-}$) are almost impossible to oxidize in dilute water, so **$\text{O}_2(g)$** evolves from water (exception: very concentrated cold $\text{H}_2\text{SO}_4$ gives $\text{S}_2\text{O}_8^{2-}$).
     - **Active electrodes** (like Cu anode in $\text{CuSO}_4$ or Ag anode in $\text{AgNO}_3$): The metal anode itself **dissolves** ($\text{Cu} \to \text{Cu}^{2+} + 2e^-$) rather than oxidizing water!

   **Classic Cases to Remember:**
   - **Molten $\text{NaCl}$ (inert Pt):** Cathode $\to \text{Na}(l)$; Anode $\to \text{Cl}_2(g)$.
   - **Aqueous $\text{NaCl}$ / brine (inert Pt):** Cathode $\to \text{H}_2(g)$; Anode $\to \text{Cl}_2(g)$; Solution $\to \text{NaOH}$ (becomes **basic**!). No $\text{HCl}$ is formed!
   - **Aqueous $\text{CuSO}_4$ (inert Pt):** Cathode $\to \text{Cu}(s)$; Anode $\to \text{O}_2(g)$; Solution $\to \text{H}_2\text{SO}_4$ (becomes **acidic**!).
   - **Aqueous $\text{CuSO}_4$ (Cu electrodes):** Cathode $\to \text{Cu}(s)$ deposits; Anode $\to \text{Cu}(s)$ dissolves (electrorefining!).
   - **Dilute $\text{H}_2\text{SO}_4$ (Pt):** Cathode $\to \text{H}_2(g)$; Anode $\to \text{O}_2(g)$ (volume ratio $\text{H}_2 : \text{O}_2 = 2 : 1$!).
   - **Concentrated $\text{H}_2\text{SO}_4$ (Pt):** Cathode $\to \text{H}_2(g)$; Anode $\to \text{H}_2\text{S}_2\text{O}_8$ (peroxodisulphuric acid, $2\text{SO}_4^{2-} \to \text{S}_2\text{O}_8^{2-} + 2e^-$).

#### 4. Symbols & Conditions

- $R$ — electrical resistance ($\Omega$)
- $\rho$ — resistivity ($\Omega\cdot\text{cm}$ or $\Omega\cdot\text{m}$)
- $G = 1/R$ — conductance ($\text{S}$ or $\Omega^{-1}$)
- $G^* = l/A$ — cell constant ($\text{cm}^{-1}$ or $\text{m}^{-1}$); constant for a fixed cell geometry
- $\kappa = G^*/R$ — conductivity ($\text{S cm}^{-1}$ or $\text{S m}^{-1}$)
- $\Lambda_m = 1000\kappa / M$ — molar conductivity ($\text{S cm}^2\text{ mol}^{-1}$ when $\kappa$ in $\text{S cm}^{-1}$ and $M$ in $\text{mol L}^{-1}$)
- $\Lambda_m^\circ$ — limiting molar conductivity at infinite dilution ($c \to 0$)
- $A$ — Debye–Hückel–Onsager slope constant; unit $\text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{1/2}$ (when $c$ is in $\text{mol L}^{-1}$ and $\Lambda_m$ in $\text{S cm}^2\text{ mol}^{-1}$)
- $\lambda_+^\circ, \lambda_-^\circ$ — limiting molar ionic conductivities of cation and anion
- $\alpha$ — degree of dissociation ($0 < \alpha \le 1$, valid for weak electrolytes)
- $F \approx 96500\text{ C mol}^{-1}$ — Faraday constant (charge of $1\text{ mol}$ of electrons)
- $Z = M/(nF)$ — electrochemical equivalent ($\text{g C}^{-1}$); valid for 100% current efficiency unless stated otherwise

#### 5. Common Mistakes & Traps

- **Confusing $\kappa$ and $\Lambda_m$ on dilution:** Dilution *always decreases* $\kappa$ (fewer ions per unit volume), while it *always increases* $\Lambda_m$ (more mobility and/or higher $\alpha$ per mole).
- **Thinking $\Lambda_m^\circ(\text{KCl}) > \Lambda_m^\circ(\text{CH}_3\text{COOH})$:** At moderate concentration KCl conducts far better, **but at infinite dilution** $\Lambda_m^\circ(\text{CH}_3\text{COOH}) \approx 390.5 > 149.8 \approx \Lambda_m^\circ(\text{KCl})$ because $\text{H}^+$ moves extraordinarily fast via proton-hopping (Grotthuss mechanism)!
- **Multiplying by valence when ionic conductivity is already molar:** For divalent salt $M^{2+}A^{2-}$ (formula $MA$, 1:1), $\Lambda_m^\circ = \lambda_{M^{2+}}^\circ + \lambda_{A^{2-}}^\circ$ — do **NOT** multiply by $2$! You only multiply by the stoichiometric subscript ($\nu_+$ or $\nu_-$), e.g., $2$ for $\text{Cl}^-$ in $\text{CaCl}_2$.
- **Mixing $\text{cm}^{-1}$ and $\text{m}^{-1}$:** Check units! $\frac{1000\kappa}{M}$ is strictly for $\kappa$ in $\text{S cm}^{-1}$ and $M$ in $\text{mol L}^{-1}$.
- **Assuming $\text{Na}$ or $\text{Mg}$ deposits from aqueous solution:** Never! Water reduces first to give $\text{H}_2(g)$ (NOT $\text{O}_2(g)$!) at the cathode.
- **Forgetting $n$ in Faraday's law:** $\text{Al}^{3+} \to \text{Al}$ needs $3\text{ F mol}^{-1}$; $\text{Cr}_2\text{O}_7^{2-} \to 2\text{Cr}^{3+}$ needs **$6\text{ F mol}^{-1}$**; $2\text{H}_2\text{O} \to \text{O}_2 + 4\text{H}^+ + 4e^-$ needs **$4\text{ F}$ per mol $\text{O}_2$**!
- **Current efficiency $< 100\%$:** Always multiply total charge $Q = It$ by efficiency fraction (e.g., $0.80$ for $80\%$) before dividing by $F$.

#### 6. Speed Shortcuts

- **Quick Unit Check for $A$:** Since $\Lambda_m$ and $A\sqrt{c}$ have the same unit, just divide the unit of $\Lambda_m$ by $\sqrt{c}$:
  $$\frac{\text{S cm}^2\text{ mol}^{-1}}{\text{mol}^{1/2}\text{ L}^{-1/2}} = \text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{1/2}$$
- **Fast $96500$ Cancellations in AMUEEE:** Notice $96500 = 965 \times 100$! Exam questions love currents like $I = 0.965\text{ A}$, $1.93\text{ A}$ ($= 2 \times 0.965$), $9.65\text{ A}$, or times like $t = 965\text{ s}$, $193\text{ s}$. Immediately compute $\text{mol } e^- = \frac{It}{96500}$ first!
- **$\text{H}_2$ and $\text{O}_2$ Gas Volumes per Faraday at STP ($22.4\text{ L mol}^{-1}$):**
  - $1\text{ F}$ gives $\frac{1}{2}\text{ mol }\text{H}_2 = 11.2\text{ L}$ at STP.
  - $1\text{ F}$ gives $\frac{1}{4}\text{ mol }\text{O}_2 = 5.6\text{ L}$ at STP.
  - Always $V(\text{H}_2) = 2 \times V(\text{O}_2)$ for the same charge!
- **Series-Cell Mass Shortcut:** $m_1 : m_2 : m_3 = \frac{M_1}{n_1} : \frac{M_2}{n_2} : \frac{M_3}{n_3}$. For $\text{Ag}^+$ ($108/1$), $\text{Cu}^{2+}$ ($63.5/2$), $\text{Al}^{3+}$ ($27/3$): ratio $= 108 : 31.75 : 9$!
- **Kohlrausch Balance Check:** To build $\text{X}^+\text{Y}^-$ from strong salts, add the salt containing $\text{X}^+$ and the salt containing $\text{Y}^-$, then subtract the leftover spectator salt (e.g., $\Lambda_m^\circ(\text{NH}_4\text{OH}) = \Lambda_m^\circ(\text{NH}_4\text{Cl}) + \Lambda_m^\circ(\text{NaOH}) - \Lambda_m^\circ(\text{NaCl})$).

### Solved Examples

#### Example 1: Cell Constant, Conductivity ($\kappa$), and Molar Conductivity ($\Lambda_m$)
A conductivity cell filled with $0.1\text{ M KCl}$ solution at $298\text{ K}$ has a resistance of $100\ \Omega$. When the same cell is filled with $0.02\text{ M KCl}$ solution, its resistance is $520\ \Omega$. If conductivity of $0.1\text{ M KCl}$ is $1.29\text{ S m}^{-1}$, find the cell constant, conductivity, and molar conductivity of $0.02\text{ M KCl}$.

**Solution:**
1. Find cell constant $G^*$ using $0.1\text{ M KCl}$:
   $$G^* = \kappa \times R = 1.29\text{ S m}^{-1} \times 100\ \Omega = 129\text{ m}^{-1} = 1.29\text{ cm}^{-1}$$
2. Conductivity of $0.02\text{ M KCl}$ (same cell, same $G^*$):
   $$\kappa = \frac{G^*}{R} = \frac{1.29\text{ cm}^{-1}}{520\ \Omega} = 2.48 \times 10^{-3}\text{ S cm}^{-1} = 0.248\text{ S m}^{-1}$$
3. Molar conductivity of $0.02\text{ M KCl}$:
   $$\Lambda_m = \frac{1000\kappa}{M} = \frac{1000 \times 2.48 \times 10^{-3}}{0.02} = 124\text{ S cm}^2\text{ mol}^{-1}$$
   *(Equivalently, in SI units: $124 \times 10^{-4} = 0.0124\text{ S m}^2\text{ mol}^{-1}$.)*

#### Example 2: Kohlrausch's Law, Degree of Dissociation ($\alpha$), and $K_a$
The conductivity of $0.001028\text{ mol L}^{-1}$ acetic acid is $4.95 \times 10^{-5}\text{ S cm}^{-1}$. Given $\Lambda_m^\circ(\text{CH}_3\text{COOH}) = 390.5\text{ S cm}^2\text{ mol}^{-1}$, calculate $\Lambda_m$, $\alpha$, and $K_a$.

**Solution:**
1. Calculate molar conductivity $\Lambda_m$:
   $$\Lambda_m = \frac{1000\kappa}{M} = \frac{1000 \times 4.95 \times 10^{-5}}{0.001028} = 48.15\text{ S cm}^2\text{ mol}^{-1}$$
2. Degree of dissociation $\alpha$:
   $$\alpha = \frac{\Lambda_m}{\Lambda_m^\circ} = \frac{48.15}{390.5} = 0.1233\quad (12.33\%)$$
3. Acid dissociation constant $K_a$:
   $$K_a = \frac{c\alpha^2}{1 - \alpha} = \frac{0.001028 \times (0.1233)^2}{1 - 0.1233} = \frac{1.563 \times 10^{-5}}{0.8767} \approx 1.78 \times 10^{-5}\text{ mol L}^{-1}$$

#### Example 3: Faraday's First Law (Copper Deposition & Charge Needed)
A current of $1.5\text{ A}$ is passed through aqueous $\text{CuSO}_4$ solution for $10\text{ min}$. Calculate the mass of copper deposited at the cathode ($\text{Cu} = 63.5\text{ g mol}^{-1}$, $F = 96500\text{ C mol}^{-1}$).

**Solution:**
1. Cathode reaction: $\text{Cu}^{2+}(aq) + 2e^- \to \text{Cu}(s) \implies n = 2$.
2. Total charge passed:
   $$Q = I \times t = 1.5\text{ A} \times (10 \times 60\text{ s}) = 900\text{ C}$$
3. Mass deposited:
   $$m = \frac{M \cdot Q}{n \cdot F} = \frac{63.5 \times 900}{2 \times 96500} = \frac{57150}{193000} \approx 0.296\text{ g}$$

#### Example 4: Faraday's Second Law (Cells in Series)
Three electrolytic cells A, B, and C containing solutions of $\text{ZnSO}_4$, $\text{AgNO}_3$, and $\text{CuSO}_4$ respectively are connected in series. A steady current of $1.5\text{ A}$ is passed until $1.45\text{ g}$ of silver is deposited at the cathode of cell B. Find the time taken and the masses of Cu and Zn deposited ($\text{Ag} = 108$, $\text{Cu} = 63.5$, $\text{Zn} = 65.4$).

**Solution:**
1. Moles of $\text{Ag}$ deposited $= \dfrac{1.45}{108} = 0.01343\text{ mol}$. Since $\text{Ag}^+ + e^- \to \text{Ag}$ ($n = 1$), charge passed:
   $$Q = 0.01343 \times 96500 = 1295.6\text{ C}$$
2. Time taken:
   $$t = \frac{Q}{I} = \frac{1295.6}{1.5} \approx 863.7\text{ s} \approx 14.4\text{ min}$$
3. By Faraday's Second Law (same charge, equal equivalents):
   - For $\text{Cu}$ ($E = 63.5/2 = 31.75$): $m_{\text{Cu}} = 1.45 \times \dfrac{31.75}{108} \approx 0.426\text{ g}$.
   - For $\text{Zn}$ ($E = 65.4/2 = 32.7$): $m_{\text{Zn}} = 1.45 \times \dfrac{32.7}{108} \approx 0.439\text{ g}$.

#### Example 5: Volume of Gases in Electrolysis of Acidulated Water
How many minutes will it take to liberate $5.6\text{ L}$ of $\text{O}_2(g)$ at STP from dilute $\text{H}_2\text{SO}_4$ using a current of $9.65\text{ A}$? Also find the volume of $\text{H}_2(g)$ formed simultaneously at STP.

**Solution:**
1. Moles of $\text{O}_2$ at STP $= \dfrac{5.6}{22.4} = 0.25\text{ mol}$.
2. Anode half-reaction: $2\text{H}_2\text{O} \to \text{O}_2(g) + 4\text{H}^+ + 4e^- \implies n = 4\text{ mol }e^-$ per mol $\text{O}_2$.
3. Charge needed: $Q = 0.25 \times 4 \times 96500 = 1 \times 96500 = 96500\text{ C}$.
4. Time needed:
   $$t = \frac{Q}{I} = \frac{96500}{9.65} = 10000\text{ s} = \frac{10000}{60} \approx 166.7\text{ min}$$
5. Simultaneously at the cathode ($2\text{H}^+ + 2e^- \to \text{H}_2$), $1\text{ F}$ liberates $\frac{1}{2}\text{ mol }\text{H}_2 = 11.2\text{ L}$ at STP!

### "Try These" Practice Questions

1. **[JEE Main 2025]** The molar conductivity of a weak electrolyte when plotted against the square root of its concentration, which of the following is expected to be observed?
a) A small decrease in molar conductivity is observed at infinite dilution.
b) Molar conductivity decreases sharply with increase in concentration.
c) A small increase in molar conductivity is observed at infinite dilution.
d) Molar conductivity increases sharply with increase in concentration.

2. **[JEE Main 2024]** For a strong electrolyte, a plot of molar conductivity against $(\text{concentration})^{1/2}$ is a straight line with a negative slope. The correct unit for the slope is:
a) $\text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{-1/2}$
b) $\text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{1/2}$
c) $\text{S cm}^2\text{ mol}^{-3/2}\text{ L}$
d) $\text{S cm}^2\text{ mol}^{-1}\text{ L}^{1/2}$

3. **[JEE Main 2024]** Molar ionic conductivities of a divalent cation and a divalent anion are $57\text{ S cm}^2\text{ mol}^{-1}$ and $73\text{ S cm}^2\text{ mol}^{-1}$ respectively. The molar conductivity of a solution of an electrolyte with the above cation and anion at infinite dilution will be:
a) $187\text{ S cm}^2\text{ mol}^{-1}$
b) $260\text{ S cm}^2\text{ mol}^{-1}$
c) $130\text{ S cm}^2\text{ mol}^{-1}$
d) $65\text{ S cm}^2\text{ mol}^{-1}$

4. **[JEE Main 2024]** The quantity of silver deposited when one coulomb of charge is passed through $\text{AgNO}_3$ solution is:
a) $1\text{ g}$ of silver
b) $1$ electrochemical equivalent of silver
c) $1$ chemical equivalent of silver
d) $0.1\text{ g}$-atom of silver

5. **[JEE Main 2021]** Given below are two statements:
Statement I: The limiting molar conductivity of $\text{KCl}$ (strong electrolyte) is higher compared to that of $\text{CH}_3\text{COOH}$ (weak electrolyte).
Statement II: Molar conductivity decreases with decrease in concentration of electrolyte.
Choose the most appropriate answer from the options given below:
a) Statement I is true but Statement II is false.
b) Statement I is false but Statement II is true.
c) Both Statement I and Statement II are true.
d) Both Statement I and Statement II are false.

6. **[Practice Question]** How does electrical conductance change when temperature rises for a metallic conductor and for an electrolytic solution respectively?
a) Increases for both
b) Decreases for both
c) Decreases for metal, increases for electrolyte
d) Increases for metal, decreases for electrolyte

7. **[Practice Question]** The resistance of a $0.05\text{ M}$ electrolyte solution in a cell with cell constant $0.8\text{ cm}^{-1}$ is $200\ \Omega$. Its molar conductivity ($\text{S cm}^2\text{ mol}^{-1}$) is:
a) $40$
b) $80$
c) $160$
d) $8$

8. **[Practice Question]** Given $\Lambda_m^\circ(\text{NaCl}) = 126.4$, $\Lambda_m^\circ(\text{HCl}) = 425.9$, and $\Lambda_m^\circ(\text{CH}_3\text{COONa}) = 91.0\text{ S cm}^2\text{ mol}^{-1}$, calculate $\Lambda_m^\circ(\text{CH}_3\text{COOH})$:
a) $390.5\text{ S cm}^2\text{ mol}^{-1}$
b) $461.3\text{ S cm}^2\text{ mol}^{-1}$
c) $208.5\text{ S cm}^2\text{ mol}^{-1}$
d) $643.3\text{ S cm}^2\text{ mol}^{-1}$

9. **[Practice Question]** Which statement accurately describes the effect of dilution on conductivity ($\kappa$) and molar conductivity ($\Lambda_m$)?
a) Both $\kappa$ and $\Lambda_m$ increase on dilution.
b) Both $\kappa$ and $\Lambda_m$ decrease on dilution.
c) $\kappa$ decreases and $\Lambda_m$ increases on dilution.
d) $\kappa$ increases and $\Lambda_m$ decreases on dilution.

10. **[Practice Question]** How many Faradays of electricity are required to reduce $1\text{ mol}$ of $\text{Cr}_2\text{O}_7^{2-}$ to $\text{Cr}^{3+}$ in acidic medium?
a) $2\text{ F}$
b) $3\text{ F}$
c) $5\text{ F}$
d) $6\text{ F}$

11. **[Practice Question]** For the salt $\text{Al}_2(\text{SO}_4)_3$, the relation between molar conductivity ($\Lambda_m$) and equivalent conductivity ($\Lambda_{\text{eq}}$) is:
a) $\Lambda_m = \Lambda_{\text{eq}}$
b) $\Lambda_m = 2\Lambda_{\text{eq}}$
c) $\Lambda_m = 3\Lambda_{\text{eq}}$
d) $\Lambda_m = 6\Lambda_{\text{eq}}$

12. **[Practice Question]** A current of $9.65\text{ A}$ flows for $100\text{ s}$ through molten $\text{Al}_2\text{O}_3$. Mass of $\text{Al}$ deposited at the cathode is ($\text{Al} = 27\text{ g mol}^{-1}$, $F = 96500\text{ C mol}^{-1}$):
a) $0.09\text{ g}$
b) $0.27\text{ g}$
c) $0.90\text{ g}$
d) $0.03\text{ g}$

13. **[Practice Question]** Which pair of aqueous alkali metal ions shows the **higher** limiting molar ionic conductivity in water at $298\text{ K}$?
a) $\text{Li}^+ > \text{Cs}^+$ because $\text{Li}^+$ is smaller
b) $\text{Cs}^+ > \text{Li}^+$ because $\text{Li}^+$ is more heavily hydrated
c) $\text{Na}^+ > \text{K}^+$ because $\text{Na}^+$ has lower molar mass
d) All alkali cations have identical $\lambda_+^\circ$

14. **[Practice Question]** The conductivity of a saturated aqueous solution of sparingly soluble salt $\text{AgCl}$ (after subtracting water's conductivity) is $1.38 \times 10^{-6}\text{ S cm}^{-1}$. If $\Lambda_m^\circ(\text{AgCl}) = 138\text{ S cm}^2\text{ mol}^{-1}$, what is the solubility of $\text{AgCl}$ in $\text{mol L}^{-1}$?
a) $10^{-4}$
b) $10^{-5}$
c) $10^{-6}$
d) $10^{-3}$

15. **[Practice Question]** During electrolysis of dilute aqueous $\text{CuSO}_4$ using **inert platinum** electrodes, the products at the cathode and anode respectively are:
a) $\text{Cu}$ and $\text{SO}_2$
b) $\text{H}_2$ and $\text{O}_2$
c) $\text{Cu}$ and $\text{O}_2$
d) $\text{Cu}$ and $\text{Cu}^{2+}$ dissolution

#### Answer Key
1. b
2. b
3. c
4. b
5. d
6. c
7. b
8. a
9. c
10. d
11. d
12. a
13. b
14. b
15. c

#### Step-by-Step Solutions
1. **b:** Weak electrolytes dissociate much more extensively as concentration drops (Ostwald's dilution law), so $\Lambda_m$ shoots up sharply as $c \to 0$ — equivalently, $\Lambda_m$ decreases sharply with increasing concentration.
2. **b:** In $\Lambda_m = \Lambda_m^\circ - A c^{1/2}$, $A = (\Lambda_m^\circ - \Lambda_m)/c^{1/2}$. Dividing $\text{S cm}^2\text{ mol}^{-1}$ by $\text{mol}^{1/2}\text{ L}^{-1/2}$ gives $\text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{1/2}$.
3. **c:** A divalent cation ($M^{2+}$) and divalent anion ($A^{2-}$) form a $1:1$ salt $MA$. By Kohlrausch's law, $\Lambda_m^\circ(MA) = \lambda^\circ_{M^{2+}} + \lambda^\circ_{A^{2-}} = 57 + 73 = 130\text{ S cm}^2\text{ mol}^{-1}$.
4. **b:** From Faraday's first law, $m = ZQ$. Putting $Q = 1\text{ C}$ gives $m = Z$, which is by definition $1$ electrochemical equivalent of silver.
5. **d:** Statement I is **false**: at $298\text{ K}$, $\Lambda_m^\circ(\text{CH}_3\text{COOH}) \approx 390.5\text{ S cm}^2\text{ mol}^{-1}$ is much *higher* than $\Lambda_m^\circ(\text{KCl}) \approx 149.8\text{ S cm}^2\text{ mol}^{-1}$ due to the abnormally high mobility of $\text{H}^+$ ions. Statement II is **false**: $\Lambda_m$ *increases* (not decreases) with decrease in concentration (dilution).
6. **c:** Heating a metal raises lattice vibrations that scatter electrons, so metallic conductance decreases. Heating an electrolyte lowers viscosity and increases ionic speed (and dissociation), so electrolytic conductance increases.
7. **b:** First compute $\kappa = G^*/R = 0.8/200 = 0.004\text{ S cm}^{-1}$. Then $\Lambda_m = 1000\kappa/M = (1000 \times 0.004)/0.05 = 4/0.05 = 80\text{ S cm}^2\text{ mol}^{-1}$.
8. **a:** By Kohlrausch's law, $\Lambda_m^\circ(\text{CH}_3\text{COOH}) = \Lambda_m^\circ(\text{CH}_3\text{COONa}) + \Lambda_m^\circ(\text{HCl}) - \Lambda_m^\circ(\text{NaCl}) = 91.0 + 425.9 - 126.4 = 390.5\text{ S cm}^2\text{ mol}^{-1}$.
9. **c:** Adding solvent lowers the number of ions per unit volume, so specific conductance $\kappa$ always decreases. Meanwhile, inter-ionic attraction drops (and $\alpha$ increases for weak electrolytes), so $\Lambda_m$ always increases.
10. **d:** Balancing $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \to 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$ shows each mole of dichromate requires $6\text{ mol}$ of electrons $= 6\text{ F}$.
11. **d:** Total positive (or negative) charge per formula unit of $\text{Al}_2(\text{SO}_4)_3$ is $2 \times 3 = 6$. Therefore $n\text{-factor} = 6$, and $\Lambda_m = 6\Lambda_{\text{eq}}$.
12. **a:** $Q = It = 9.65 \times 100 = 965\text{ C} = 0.01\text{ F}$. Since $\text{Al}^{3+} + 3e^- \to \text{Al}$ ($n = 3$), moles of $\text{Al} = 0.01/3\text{ mol}$, so mass $= (0.01/3) \times 27 = 0.09\text{ g}$.
13. **b:** $\text{Li}^+$ has the highest charge density and attracts the largest hydration shell in water, making hydrated $\text{Li}^+$ bulkier and slower than hydrated $\text{Cs}^+$. Thus $\lambda^\circ_{\text{Cs}^+} > \lambda^\circ_{\text{Li}^+}$.
14. **b:** For a saturated solution of a sparingly soluble salt, $s = 1000\kappa_{\text{salt}}/\Lambda_m^\circ = (1000 \times 1.38 \times 10^{-6})/138 = 10^{-5}\text{ mol L}^{-1}$.
15. **c:** With inert Pt electrodes, $\text{Cu}^{2+}$ ($+0.34\text{ V}$) reduces more easily than water, depositing $\text{Cu}(s)$ at the cathode. At the anode, water oxidizes more easily than $\text{SO}_4^{2-}$, liberating $\text{O}_2(g)$.

---

## Topic 17.2: Galvanic Cells, Electrode Potential, Nernst Equation and Gibbs Energy

#### 1. Ground-Zero Foundation

In Topic 17.1 we used electricity to *force* a chemical reaction. Now flip the switch! **Can a spontaneous chemical reaction push electrons through a wire and power a bulb?** YES — that device is a **galvanic cell** (also called a **voltaic cell** or **electrochemical cell**).

- **The Classic Example — Daniell Cell:**
  Drop a strip of **zinc ($\text{Zn}$)** directly into blue **copper sulphate ($\text{CuSO}_4$)** solution. Zinc dissolves, copper coats it, and the blue color fades — releasing heat! Why? Because $\text{Zn}$ loves losing electrons far more than $\text{Cu}$ does:
  $$\text{Zn}(s) + \text{Cu}^{2+}(aq) \longrightarrow \text{Zn}^{2+}(aq) + \text{Cu}(s)$$
  If you do this inside *one* beaker, electrons jump directly from $\text{Zn}$ to $\text{Cu}^{2+}$ and waste all their energy as heat. **Genius trick:** Put $\text{Zn}/\text{ZnSO}_4$ in one beaker, $\text{Cu}/\text{CuSO}_4$ in a second beaker, connect the two metal rods by an external **copper wire**, and connect the two solutions by a **salt bridge**! Now electrons *must* march through the wire — producing usable electricity ($1.10\text{ V}$ at $1\text{ M}$, $298\text{ K}$)!

- **Memorize the Golden Rule for Galvanic Cells — "LOAN":**
  - **L** = **Left** half-cell (in standard cell notation)
  - **O** = **Oxidation** occurs here ($\text{Zn} \to \text{Zn}^{2+} + 2e^-$)
  - **A** = **Anode**
  - **N** = **Negative** terminal (source of electrons!)
  - Naturally, the **Right** half-cell is **Reduction, Cathode, Positive (RCP)**.
  - *Don't confuse with Electrolytic Cells!* Oxidation is **always** at the anode and reduction is **always** at the cathode in *every* cell — only the **sign ($+$/$-$)** flips: Anode is **negative** in a galvanic cell (spontaneously pumps $e^-$ out) and **positive** in an electrolytic cell (forced by external battery)!

- **The Salt Bridge (Why the Cell Dies Without It!):**
  An inverted U-tube packed with an inert electrolyte ($\text{KCl}$, $\text{KNO}_3$, or $\text{NH}_4\text{NO}_3$) mixed in **agar-agar** gel (so liquid doesn't pour out). It does **two vital jobs**:
  1. Completes the **internal electrical circuit** so current flows continuously.
  2. Maintains **electrical neutrality** in both beakers! (As $\text{Zn}^{2+}$ builds up on the left, **anions** like $\text{NO}_3^-$ migrate into the anode beaker; as $\text{Cu}^{2+}$ gets used up on the right, **cations** like $\text{K}^+$ migrate into the cathode beaker.)
  - *Rule for choosing the salt bridge electrolyte:* Both ions must have nearly **equal mobility/speed** (e.g., $\text{K}^+$ and $\text{Cl}^-$ or $\text{NO}_3^-$) so no extra liquid junction potential builds up, AND they must **not react** with the cell solutions (never use $\text{KCl}$ with $\text{AgNO}_3$, because $\text{AgCl}$ precipitates!).

- **IUPAC Cell Notation (Shorthand Blueprint):**
  Write the anode on the left, cathode on the right, use a single vertical bar (`|`) for a **phase boundary** (solid/solution), and a double vertical bar (`||`) for the **salt bridge**:
  $$\underbrace{\text{Zn}(s) \mid \text{Zn}^{2+}(c_1)}_{\text{Anode (Oxidation)}} \;\Big\|\; \underbrace{\text{Cu}^{2+}(c_2) \mid \text{Cu}(s)}_{\text{Cathode (Reduction)}}$$

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 365" width="840" height="365" role="img" aria-label="Daniell galvanic cell with zinc anode, copper cathode, salt bridge, electron flow, and LOAN mnemonic">
  <defs>
    <marker id="u17t2-arr-g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
    </marker>
    <marker id="u17t2-arr-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
    <marker id="u17t2-arr-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="840" height="365" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="420" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#0f172a">Daniell Galvanic Cell: Zn(s) | Zn²⁺(1 M) || Cu²⁺(1 M) | Cu(s)   [E°cell = +1.10 V]</text>

  <!-- Left Beaker (ZnSO4) -->
  <rect x="130" y="160" width="190" height="145" rx="6" fill="#f1f5f9" stroke="#334155" stroke-width="2.5"/>
  <rect x="133" y="185" width="184" height="117" rx="3" fill="#e2e8f0" opacity="0.8"/>
  <line x1="133" y1="185" x2="317" y2="185" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="225" y="292" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#334155">1 M ZnSO₄(aq)</text>

  <!-- Zinc Rod -->
  <rect x="172" y="112" width="28" height="142" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
  <text x="186" y="103" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">Zn (−)</text>
  <text x="186" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#0f172a" transform="rotate(-90 186 218)">Anode (shrinks)</text>

  <!-- Zn -> Zn2+ -->
  <text x="218" y="250" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">Zn → Zn²⁺ + 2e⁻</text>

  <!-- Right Beaker (CuSO4) -->
  <rect x="520" y="160" width="190" height="145" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/>
  <rect x="523" y="185" width="184" height="117" rx="3" fill="#7dd3fc" opacity="0.65"/>
  <line x1="523" y1="185" x2="707" y2="185" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="615" y="292" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#0c4a6e">1 M CuSO₄(aq)</text>

  <!-- Copper Rod -->
  <rect x="640" y="112" width="28" height="142" rx="2" fill="#d97706" stroke="#78350f" stroke-width="2"/>
  <text x="654" y="103" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#92400e">Cu (+)</text>
  <text x="654" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#ffffff" transform="rotate(-90 654 218)">Cathode (grows)</text>
  <text x="530" y="250" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af">Cu²⁺ + 2e⁻ → Cu</text>

  <!-- Salt Bridge -->
  <path d="M 278,225 L 278,136 Q 278,118 298,118 L 542,118 Q 562,118 562,136 L 562,225" fill="none" stroke="#d97706" stroke-width="22" stroke-linecap="round"/>
  <path d="M 278,225 L 278,136 Q 278,118 298,118 L 542,118 Q 562,118 562,136 L 562,225" fill="none" stroke="#fef3c7" stroke-width="17" stroke-linecap="round"/>
  <text x="420" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#78350f">Salt Bridge (KNO₃ + agar-agar)</text>

  <!-- Ion movement inside salt bridge -->
  <line x1="350" y1="138" x2="298" y2="138" stroke="#dc2626" stroke-width="2" marker-end="url(#u17t2-arr-r)"/>
  <text x="325" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#dc2626">NO₃⁻ → Anode</text>

  <line x1="490" y1="138" x2="542" y2="138" stroke="#2563eb" stroke-width="2" marker-end="url(#u17t2-arr-b)"/>
  <text x="515" y="152" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#2563eb">K⁺ → Cathode</text>

  <!-- External Wire & Voltmeter -->
  <polyline points="186,112 186,62 386,62" fill="none" stroke="#1e293b" stroke-width="2.5"/>
  <polyline points="654,112 654,62 454,62" fill="none" stroke="#1e293b" stroke-width="2.5"/>
  <circle cx="420" cy="62" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
  <text x="420" y="59" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0f172a">V</text>
  <text x="420" y="73" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#059669">1.10 V</text>

  <!-- Electron flow (green, L->R) -->
  <line x1="255" y1="53" x2="345" y2="53" stroke="#059669" stroke-width="2.3" marker-end="url(#u17t2-arr-g)"/>
  <text x="300" y="47" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#059669">e⁻ flow (Zn → Cu)</text>
  <line x1="495" y1="53" x2="585" y2="53" stroke="#059669" stroke-width="2.3" marker-end="url(#u17t2-arr-g)"/>
  <text x="540" y="47" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#059669">e⁻ enter Cu</text>

  <!-- Conventional current (dashed, R->L) -->
  <line x1="560" y1="74" x2="475" y2="74" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#u17t2-arr-r)"/>
  <text x="518" y="88" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">Conventional I (Cu → Zn)</text>

  <!-- Side Notes: LOAN & RCP -->
  <rect x="18" y="160" width="102" height="145" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="69" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#991b1b">LOAN</text>
  <text x="69" y="205" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#7f1d1d">L = Left</text>
  <text x="69" y="226" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#7f1d1d">O = Oxidation</text>
  <text x="69" y="247" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#7f1d1d">A = Anode</text>
  <text x="69" y="268" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#7f1d1d">N = Negative</text>
  <text x="69" y="290" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#991b1b">E° = −0.76 V</text>

  <rect x="720" y="160" width="102" height="145" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="771" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#1e40af">RCP</text>
  <text x="771" y="205" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e3a8a">R = Right</text>
  <text x="771" y="226" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e3a8a">C = Cathode</text>
  <text x="771" y="247" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e3a8a">P = Positive</text>
  <text x="771" y="268" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e3a8a">(Reduction)</text>
  <text x="771" y="290" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#1e40af">E° = +0.34 V</text>

  <!-- Bottom formula bar -->
  <rect x="18" y="318" width="804" height="32" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="420" y="339" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#065f46">E°cell = E°cathode (Right) − E°anode (Left) = +0.34 − (−0.76) = +1.10 V   |   Net: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)</text>
</svg>

#### 2. Everyday Intuition

- **The "Battery Pump" Analogy for EMF ($E_{\text{cell}}$):**
  Think of a galvanic cell as a **water pump** lifting water up a hill and letting it spin a waterwheel:
  - **Electromotive Force (EMF, $E_{\text{cell}}$)** is the *maximum push (pressure difference)* the chemical pump can create when **no current is drawn** (measured by a potentiometer or high-resistance voltmeter). It is an **intensive property** — two bigger beakers of Daniell cell still give $1.10\text{ V}$, NOT $2.20\text{ V}$!
  - **Single Electrode Potential ($E$):** Just like you can't measure "absolute altitude" without choosing **sea level = 0 m**, you can't measure the potential of a single beaker alone! So chemists define **sea level = Standard Hydrogen Electrode (SHE)** and assign it $E^\circ_{\text{H}^+/\text{H}_2} = \mathbf{0.00\text{ V}}$ at every temperature!
  - **Opposing External Battery ($E_{\text{ext}}$):** Imagine two kids pushing a heavy door from opposite sides! If the Daniell cell pushes at $1.10\text{ V}$ and you hook up an opposing DC battery ($E_{\text{ext}}$):
    - If **$E_{\text{ext}} < 1.10\text{ V}$:** Daniell cell wins $\implies$ works normally as a **galvanic cell** ($e^-$ flow $\text{Zn} \to \text{Cu}$).
    - If **$E_{\text{ext}} = 1.10\text{ V}$:** Deadlock! **Zero current**, zero reaction (**equilibrium**).
    - If **$E_{\text{ext}} > 1.10\text{ V}$:** External battery wins $\implies$ cell flips into an **electrolytic cell** ($e^-$ forced $\text{Cu} \to \text{Zn}$, $\text{Cu}$ dissolves, $\text{Zn}$ deposits!).

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 205" width="820" height="205" role="img" aria-label="Effect of external opposing potential on Daniell cell across three regimes">
  <defs>
    <marker id="u17t2-arr-k" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="820" height="205" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="14.5" font-weight="bold" fill="#0f172a">Converting a Galvanic Cell into an Electrolytic Cell Using External Potential (Eext)</text>

  <!-- Panel 1 -->
  <rect x="20" y="42" width="248" height="145" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
  <text x="144" y="64" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#065f46">1. Eext &lt; 1.10 V (Galvanic)</text>
  <text x="144" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">Zn  ─── e⁻ ──▶  Cu</text>
  <line x1="88" y1="102" x2="200" y2="102" stroke="#059669" stroke-width="2" marker-end="url(#u17t2-arr-k)"/>
  <text x="144" y="124" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">Zn dissolves at anode (−)</text>
  <text x="144" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">Cu deposits at cathode (+)</text>
  <text x="144" y="166" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#059669">Conventional I: Cu → Zn</text>

  <!-- Panel 2 -->
  <rect x="286" y="42" width="248" height="145" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="410" y="64" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#92400e">2. Eext = 1.10 V (Stopped)</text>
  <text x="410" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">Zn   (no flow)   Cu</text>
  <line x1="355" y1="102" x2="465" y2="102" stroke="#b45309" stroke-width="2" stroke-dasharray="4,4"/>
  <text x="410" y="124" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">No current flows (I = 0)</text>
  <text x="410" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">No chemical reaction occurs</text>
  <text x="410" y="166" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#92400e">Exact opposing balance</text>

  <!-- Panel 3 -->
  <rect x="552" y="42" width="248" height="145" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="676" y="64" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="bold" fill="#991b1b">3. Eext &gt; 1.10 V (Electrolytic)</text>
  <text x="676" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">Zn  ◀── e⁻ ───  Cu</text>
  <line x1="732" y1="102" x2="620" y2="102" stroke="#dc2626" stroke-width="2" marker-end="url(#u17t2-arr-k)"/>
  <text x="676" y="124" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">Cu dissolves (now anode +)</text>
  <text x="676" y="142" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#1e293b">Zn deposits (now cathode −)</text>
  <text x="676" y="166" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#dc2626">Reaction reverses completely!</text>
</svg>

#### 3. Step-by-Step Concept Mechanism

1. **Types of Electrodes (Common JEE Classification):**
   - **Metal–Metal Ion:** $\text{Zn}(s) \mid \text{Zn}^{2+}(aq)$, $\text{Cu}(s) \mid \text{Cu}^{2+}(aq)$.
   - **Gas–Ion:** **Standard Hydrogen Electrode (SHE):** $\text{Pt}(s) \mid \text{H}_2(g,\; 1\text{ bar}) \mid \text{H}^+(aq,\; 1\text{ M})$, with $2\text{H}^+ + 2e^- \rightleftharpoons \text{H}_2(g)$ and $E^\circ \equiv 0.00\text{ V}$.
   - **Metal–Insoluble Salt–Anion:** **Calomel electrode** ($\text{Hg}(l) \mid \text{Hg}_2\text{Cl}_2(s) \mid \text{Cl}^-(aq)$) and silver–silver chloride electrode ($\text{Ag}(s) \mid \text{AgCl}(s) \mid \text{Cl}^-(aq)$).
   - **Oxidation–Reduction (Redox):** Inert Pt dipped in two oxidation states of an element, e.g., $\text{Pt} \mid \text{Fe}^{2+}(aq), \text{Fe}^{3+}(aq)$.

2. **Standard Electrode Potential ($E^\circ$) & Electrochemical Series:**
   By **IUPAC convention**, every tabulated $E^\circ$ is a **standard reduction potential (SRP)** ($298\text{ K}$, $1\text{ M}$ ion concentration, $1\text{ bar}$ gas pressure):
   $$E^\circ_{\text{ox}} = -E^\circ_{\text{red}}$$
   - **What determines $E^\circ_{M^+/M}$ in water?** A three-step Born–Haber cycle:
     1. $\text{M}(s) \to \text{M}(g)$ (**sublimation / atomization enthalpy**, $+$ endothermic)
     2. $\text{M}(g) \to \text{M}^+(g) + e^-$ (**ionization enthalpy of a *gaseous* atom**, $+$ endothermic — *NOT* ionization of solid metal!)
     3. $\text{M}^+(g) + aq \to \text{M}^+(aq)$ (**hydration enthalpy**, $-$ exothermic)
   - **Standard Cell EMF:** Always plug **SRP** values into:
     $$E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = E^\circ_R - E^\circ_L$$
     *(Remember: If $E^\circ_{\text{cell}} > 0$, the cell reaction as written is **spontaneous**. If $E^\circ_{\text{cell}} < 0$, the **reverse** reaction is spontaneous!)*
   - **Reading the Electrochemical Series (Ranked by SRP):**
     - **Strongest oxidizing agents (top, most positive $E^\circ$):** $\text{F}_2$ ($+2.87\text{ V}$), $\text{Co}^{3+}$ ($+1.81\text{ V}$), $\text{MnO}_4^-$ ($+1.51\text{ V}$), $\text{Cl}_2$ ($+1.36\text{ V}$), $\text{Ag}^+$ ($+0.80\text{ V}$), $\text{Cu}^{2+}$ ($+0.34\text{ V}$).
     - **Reference:** $\text{H}^+/\text{H}_2$ ($0.00\text{ V}$).
     - **Strongest reducing agents (bottom, most negative $E^\circ$):** $\text{Fe}$ ($-0.44\text{ V}$), $\text{Cr}$ ($-0.74\text{ V}$), $\text{Zn}$ ($-0.76\text{ V}$), $\text{Al}$ ($-1.66\text{ V}$), $\text{Mg}$ ($-2.37\text{ V}$), $\text{Na}$ ($-2.71\text{ V}$), $\text{K}$ ($-2.93\text{ V}$), $\text{Li}$ ($-3.05\text{ V}$).
     - **3d-Series Highlight:** Among $M^{2+}/M$ for 3d transition metals, **copper ($\text{Cu}^{2+}/\text{Cu} = +0.34\text{ V}$)** is the **ONLY** one with a positive value (because its high atomization + ionization enthalpies are NOT compensated by hydration enthalpy), so $\text{Cu}$ cannot liberate $\text{H}_2$ from dilute $\text{HCl}$ or $\text{H}_2\text{SO}_4$!

3. **The Nernst Equation (Non-Standard Concentrations & Pressures):**
   Real batteries don't stay at $1\text{ M}$! For any balanced redox reaction $aA + bB \xrightarrow{ne^-} cC + dD$:
   $$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{RT}{nF}\ln Q = E^\circ_{\text{cell}} - \frac{2.303\,RT}{nF}\log_{10} Q, \qquad Q = \frac{[C]^c[D]^d}{[A]^a[B]^b}$$
   At **$T = 298\text{ K}$**, $\dfrac{2.303\,RT}{F} = \dfrac{2.303 \times 8.314 \times 298}{96487} \approx \mathbf{0.0591\text{ V}}$ (often rounded to $0.059\text{ V}$):
   $$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{n}\log_{10} Q$$
   *(Pure solids and pure liquids like $\text{Zn}(s), \text{Cu}(s), \text{H}_2\text{O}(l)$ have activity $= 1$, so leave them OUT of $Q$!)*
   - **Hydrogen electrode at any pH and pressure:** For $2\text{H}^+ + 2e^- \to \text{H}_2(g)$ ($n = 2$):
     $$E_{\text{H}^+/\text{H}_2} = 0 - \frac{0.0591}{2}\log\frac{p_{\text{H}_2}}{[\text{H}^+]^2} = -0.0591\,\text{pH} - \frac{0.0591}{2}\log p_{\text{H}_2}$$
     At $p_{\text{H}_2} = 1\text{ bar}$: $E = -0.0591\,\text{pH}$! (In pure water at $25^\circ\text{C}$, $\text{pH} = 7 \implies E = -0.414\text{ V}$.)
   - **Concentration Cell:** Two identical electrodes dipped in different concentrations ($c_1, c_2$) of the same ion $\implies \mathbf{E^\circ_{\text{cell}} = 0}$!
     $$E_{\text{cell}} = -\frac{0.0591}{n}\log\frac{c_{\text{anode}}}{c_{\text{cathode}}} = +\frac{0.0591}{n}\log\frac{c_{\text{cathode}}}{c_{\text{anode}}}$$
     So $E_{\text{cell}} > 0$ **only when $c_{\text{cathode}} > c_{\text{anode}}$**!

4. **Equilibrium Constant ($K_c$) & Gibbs Free Energy ($\Delta G^\circ$):**
   The electrical work done by a cell equals the decrease in Gibbs free energy:
   $$\Delta G = -nFE_{\text{cell}}, \qquad \Delta G^\circ = -nFE^\circ_{\text{cell}}$$
   At **equilibrium**, $E_{\text{cell}} = 0$ and $Q = K_c$, so the Nernst equation collapses to:
   $$E^\circ_{\text{cell}} = \frac{0.0591}{n}\log_{10} K_c \quad (\text{at } 298\text{ K}), \qquad \Delta G^\circ = -2.303\,RT\log_{10} K_c$$
   - **CRITICAL RULE — Why You CANNOT Add/Subtract $E^\circ$ Values for Half-Reactions!**
     $E^\circ$ is an **intensive** property, whereas $\Delta G^\circ$ is an **extensive** property! To find an unknown $E_3^\circ$ from two known half-reactions (Latimer diagram):
     $$\Delta G_3^\circ = \Delta G_1^\circ + \Delta G_2^\circ \implies -n_3 F E_3^\circ = -n_1 F E_1^\circ - n_2 F E_2^\circ \implies E_3^\circ = \frac{n_1 E_1^\circ + n_2 E_2^\circ}{n_3}$$
     *(Only when combining an oxidation + reduction into a complete cell where $n_{\text{ox}} = n_{\text{red}} = n_{\text{cell}}$ does $n$ cancel to give $E^\circ_{\text{cell}} = E^\circ_R - E^\circ_L$!)*

#### 4. Symbols & Conditions

- $E^\circ_{\text{cell}}$ — standard cell potential ($\text{V}$) at $298\text{ K}$, $1\text{ M}$ solutes, $1\text{ bar}$ gases
- $E^\circ_R, E^\circ_L$ — standard **reduction** potentials of right (cathode) and left (anode) half-cells
- $n$ — moles of electrons transferred per mole of balanced cell equation
- $Q$ — reaction quotient (products over reactants raised to stoichiometric powers; omit pure solids/liquids)
- $R = 8.314\text{ J mol}^{-1}\text{K}^{-1}$; $T$ in Kelvin ($298\text{ K}$ for $0.0591$)
- $F = 96500\text{ C mol}^{-1}$ (exact $96487\text{ C mol}^{-1}$)
- $K_c$ — equilibrium constant when $E_{\text{cell}} = 0$
- $\Delta G, \Delta G^\circ$ — Gibbs free energy change ($\text{J mol}^{-1}$ or $\text{kJ mol}^{-1}$); **negative** $\implies$ spontaneous!

#### 5. Common Mistakes & Traps

- **Flipping signs in $E^\circ_{\text{cell}} = E^\circ_R - E^\circ_L$:** If both values are given as SRPs, *subtract* (never add!). If one is given as oxidation potential and one as reduction potential, convert the oxidation potential to SRP first by flipping its sign.
- **Doubling a half-reaction and doubling $E^\circ$:** NEVER! $E^\circ$ is intensive. Multiplying $\text{Ag}^+ + e^- \to \text{Ag}$ by $2$ keeps $E^\circ = +0.80\text{ V}$ unchanged!
- **Adding $E^\circ$ directly in Latimer diagrams ($\text{Fe}^{3+} \to \text{Fe}^{2+} \to \text{Fe}$):** Always weight each $E^\circ$ by its $n$ via $\Delta G^\circ = -nFE^\circ$!
- **Forgetting stoichiometric exponents in $Q$:** In $\text{Mg} + 2\text{Ag}^+ \to \text{Mg}^{2+} + 2\text{Ag}$, $[\text{Ag}^+]$ MUST be **squared** ($[\text{Ag}^+]^2$), and $n = 2$!
- **Sign error when flipping fraction inside $\log$:** $-\ln(a/b) = +\ln(b/a)$. Check with Le Chatelier: **increasing reactant concentration** pushes forward and **increases $E_{\text{cell}}$**; increasing product concentration decreases $E_{\text{cell}}$!
- **Thinking "most negative $E^\circ$" means strongest oxidizing agent:** Backwards! **Most positive $E^\circ_{\text{red}}$** = loves gaining $e^-$ = strongest **oxidizing agent** (e.g., $\text{F}_2$). **Most negative $E^\circ_{\text{red}}$** = reduced metal loves losing $e^-$ = strongest **reducing agent** (e.g., $\text{Li}$).
- **Forgetting $\Delta G^\circ = -nFE^\circ$ needs Joules $\to$ kJ:** $nFE^\circ$ gives **Joules** ($\text{C}\cdot\text{V} = \text{J}$). Divide by $1000$ for $\text{kJ}$!

#### 6. Speed Shortcuts

- **Log-Power Equilibrium Trick:** At $298\text{ K}$, $K_c = 10^{\,n E^\circ / 0.0591}$. Every $+0.059\text{ V}$ (for $n = 1$) multiplies $K_c$ by $10$! For $n = 2$, $E^\circ = 0.295\text{ V} \implies K_c = 10^{10}$; $E^\circ = 1.10\text{ V} \implies K_c \approx 10^{37.2}$.
- **Decade Rule for Nernst Equation:** Changing $Q$ by a factor of $10$ changes $E_{\text{cell}}$ by $\dfrac{0.0591}{n}\text{ V}$ (at $n=1$: $59\text{ mV}$; at $n=2$: $29.5\text{ mV}$; at $n=3$: $19.7\text{ mV}$).
- **Quick $\Delta G^\circ$ Comparison:** Ignore $F$! Just compute the largest **positive** product $n \times E^\circ_{\text{cell}}$ — that cell has the **most negative $\Delta G^\circ$**!
- **Oxidizing/Reducing Power Check:** Line up species by SRP. Highest SRP $\to$ best oxidizer (left side of reduction arrow, e.g., $\text{Pb}^{4+}, \text{BrO}_4^-$). Lowest SRP $\to$ best reducer (right side of reduction arrow, e.g., $\text{Al}, \text{Zn}, \text{Li}$).

### Solved Examples

#### Example 1: Cell Notation, Half-Reactions, and $E^\circ_{\text{cell}}$
Construct the galvanic cell using $E^\circ_{\text{Al}^{3+}/\text{Al}} = -1.66\text{ V}$ and $E^\circ_{\text{Ni}^{2+}/\text{Ni}} = -0.25\text{ V}$. Write the net balanced reaction, cell representation, and $E^\circ_{\text{cell}}$.

**Solution:**
1. Higher SRP is cathode ($\text{Ni}^{2+}/\text{Ni} = -0.25\text{ V} > -1.66\text{ V}$). Lower SRP is anode ($\text{Al}$).
2. Balance electrons ($n = \text{LCM}(3, 2) = 6$):
   - Anode: $2\text{Al}(s) \to 2\text{Al}^{3+}(aq) + 6e^-$
   - Cathode: $3\text{Ni}^{2+}(aq) + 6e^- \to 3\text{Ni}(s)$
   - Net: $2\text{Al}(s) + 3\text{Ni}^{2+}(aq) \to 2\text{Al}^{3+}(aq) + 3\text{Ni}(s)$
3. Cell notation: $\text{Al}(s) \mid \text{Al}^{3+}(aq) \parallel \text{Ni}^{2+}(aq) \mid \text{Ni}(s)$.
4. Standard EMF (do NOT multiply $E^\circ$ by 2 or 3!):
   $$E^\circ_{\text{cell}} = E^\circ_R - E^\circ_L = (-0.25) - (-1.66) = +1.41\text{ V}$$

#### Example 2: Nernst Equation Calculation at $298\text{ K}$
Calculate the EMF of the cell $\text{Mg}(s) \mid \text{Mg}^{2+}(0.001\text{ M}) \parallel \text{Cu}^{2+}(0.0001\text{ M}) \mid \text{Cu}(s)$ at $298\text{ K}$, given $E^\circ_{\text{Mg}^{2+}/\text{Mg}} = -2.37\text{ V}$ and $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$.

**Solution:**
1. Net reaction: $\text{Mg}(s) + \text{Cu}^{2+}(aq) \to \text{Mg}^{2+}(aq) + \text{Cu}(s)$, so $n = 2$.
2. $E^\circ_{\text{cell}} = 0.34 - (-2.37) = +2.71\text{ V}$.
3. Reaction quotient: $Q = \dfrac{[\text{Mg}^{2+}]}{[\text{Cu}^{2+}]} = \dfrac{10^{-3}}{10^{-4}} = 10$.
4. Apply Nernst equation:
   $$E_{\text{cell}} = 2.71 - \frac{0.0591}{2}\log_{10}(10) = 2.71 - 0.02955 \times 1 \approx 2.68\text{ V}$$

#### Example 3: Concentration Cell and pH Determination
A hydrogen electrode dipping into a buffer solution of unknown pH at $p_{\text{H}_2} = 1\text{ bar}$ is coupled with a SHE ($1\text{ M H}^+$, $1\text{ bar H}_2$) as cathode. If $E_{\text{cell}} = +0.2955\text{ V}$ at $298\text{ K}$, calculate the pH of the buffer.

**Solution:**
Since it is a hydrogen concentration cell, $E^\circ_{\text{cell}} = 0$, and the unknown solution is at the **anode**:
- Anode: $\frac{1}{2}\text{H}_2(1\text{ bar}) \to \text{H}^+_{\text{unknown}} + e^-$
- Cathode: $\text{H}^+(1\text{ M}) + e^- \to \frac{1}{2}\text{H}_2(1\text{ bar})$
- $n = 1$, $Q = \dfrac{[\text{H}^+]_{\text{unknown}}}{1}$:
$$E_{\text{cell}} = 0 - 0.0591\log_{10}[\text{H}^+]_{\text{unknown}} = +0.0591\,\text{pH}$$
$$\text{pH} = \frac{0.2955}{0.0591} = 5.0$$

#### Example 4: Gibbs Energy ($\Delta G^\circ$) and Equilibrium Constant ($K_c$)
For the Daniell cell, $\text{Zn}(s) + \text{Cu}^{2+}(aq) \to \text{Zn}^{2+}(aq) + \text{Cu}(s)$, $E^\circ_{\text{cell}} = +1.10\text{ V}$ at $298\text{ K}$. Calculate $\Delta G^\circ$ (in $\text{kJ mol}^{-1}$) and $\log_{10} K_c$.

**Solution:**
Here $n = 2$ and $F = 96500\text{ C mol}^{-1}$:
1. Standard Gibbs energy:
   $$\Delta G^\circ = -nFE^\circ_{\text{cell}} = -2 \times 96500 \times 1.10 = -212300\text{ J mol}^{-1} = -212.3\text{ kJ mol}^{-1}$$
2. Equilibrium constant:
   $$\log_{10} K_c = \frac{n E^\circ_{\text{cell}}}{0.0591} = \frac{2 \times 1.10}{0.0591} = \frac{2.20}{0.0591} \approx 37.23 \implies K_c \approx 1.7 \times 10^{37}$$
   *(Huge $K_c$ means the reaction goes essentially to completion!)*

#### Example 5: Non-Additivity of $E^\circ$ (Using $\Delta G^\circ = -nFE^\circ$)
Given $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$ and $E^\circ_{\text{Cu}^{2+}/\text{Cu}^+} = +0.15\text{ V}$, calculate $E^\circ_{\text{Cu}^+/\text{Cu}}$.

**Solution:**
Write out the three reduction half-reactions:
- (1) $\text{Cu}^{2+} + 2e^- \to \text{Cu}$, $n_1 = 2$, $E_1^\circ = +0.34\text{ V}$ $\implies \Delta G_1^\circ = -2(0.34)F = -0.68F$
- (2) $\text{Cu}^{2+} + e^- \to \text{Cu}^+$, $n_2 = 1$, $E_2^\circ = +0.15\text{ V}$ $\implies \Delta G_2^\circ = -1(0.15)F = -0.15F$
- (3) Needed: $\text{Cu}^+ + e^- \to \text{Cu} = (1) - (2)$, $n_3 = 1$:
  $$\Delta G_3^\circ = \Delta G_1^\circ - \Delta G_2^\circ = -0.68F - (-0.15F) = -0.53F$$
  $$-1 \cdot F \cdot E_3^\circ = -0.53F \implies E^\circ_{\text{Cu}^+/\text{Cu}} = +0.53\text{ V}$$
*(Notice: NOT $0.34 - 0.15 = 0.19\text{ V}$! Because $E^\circ_{\text{Cu}^+/\text{Cu}} = +0.53\text{ V} > +0.15\text{ V} = E^\circ_{\text{Cu}^{2+}/\text{Cu}^+}$, $\text{Cu}^+$ **disproportionates** spontaneously in water into $\text{Cu}^{2+} + \text{Cu}$!)*

### "Try These" Practice Questions

1. **[JEE Main 2026]** Consider the following reduction processes:
   - $\text{Al}^{3+} + 3e^- \longrightarrow \text{Al}(s),\; E^\circ = -1.66\text{ V}$
   - $\text{Fe}^{3+} + e^- \longrightarrow \text{Fe}^{2+},\; E^\circ = +0.77\text{ V}$
   - $\text{Co}^{3+} + e^- \longrightarrow \text{Co}^{2+},\; E^\circ = +1.81\text{ V}$
   - $\text{Cr}^{3+} + 3e^- \longrightarrow \text{Cr}(s),\; E^\circ = -0.74\text{ V}$
   The tendency to act as a **reducing agent** decreases in the order:
a) $\text{Al} > \text{Cr} > \text{Fe}^{2+} > \text{Co}^{2+}$
b) $\text{Cr} > \text{Fe}^{2+} > \text{Al} > \text{Co}^{2+}$
c) $\text{Al} > \text{Fe}^{2+} > \text{Cr} > \text{Co}^{2+}$
d) $\text{Al} > \text{Cr} > \text{Co}^{2+} > \text{Fe}^{2+}$

2. **[JEE Main 2025]** For the cell $\text{Mg} \mid \text{Mg}^{2+}(aq) \parallel \text{Ag}^+(aq) \mid \text{Ag}$, the correct Nernst equation is:
a) $E_{\text{cell}} = E^\circ_{\text{cell}} - \dfrac{RT}{2F}\ln\dfrac{[\text{Ag}^+]}{[\text{Mg}^{2+}]}$
b) $E_{\text{cell}} = E^\circ_{\text{cell}} + \dfrac{RT}{2F}\ln\dfrac{[\text{Ag}^+]^2}{[\text{Mg}^{2+}]}$
c) $E_{\text{cell}} = E^\circ_{\text{cell}} - \dfrac{RT}{2F}\ln\dfrac{[\text{Ag}^+]^2}{[\text{Mg}^{2+}]}$
d) $E_{\text{cell}} = E^\circ_{\text{cell}} - \dfrac{RT}{2F}\ln\dfrac{[\text{Mg}^{2+}]}{[\text{Ag}^+]}$

3. **[JEE Main 2025]** Given the Latimer diagram $\text{FeO}_4^{2-} \xrightarrow{+2.0\text{ V}} \text{Fe}^{3+} \xrightarrow{+0.8\text{ V}} \text{Fe}^{2+} \xrightarrow{-0.5\text{ V}} \text{Fe}^0$, the value of $E^\circ_{\text{FeO}_4^{2-}/\text{Fe}^{2+}}$ is:
a) $2.1\text{ V}$
b) $1.7\text{ V}$
c) $1.4\text{ V}$
d) $1.2\text{ V}$

4. **[JEE Main 2024]** What pressure (in bar) of $\text{H}_2$ would be required to make the EMF of a hydrogen electrode zero in pure water at $25^\circ\text{C}$?
a) $10^{-7}$
b) $0.5$
c) $1$
d) $10^{-14}$

5. **[JEE Main 2025]** Standard electrode potentials for a few half-cells are: $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$, $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V}$, $E^\circ_{\text{Ag}^+/\text{Ag}} = +0.80\text{ V}$, and $E^\circ_{\text{Mg}^{2+}/\text{Mg}} = -2.37\text{ V}$. Which one of the following cells gives the **most negative** value of $\Delta G^\circ$?
a) $\text{Zn} \mid \text{Zn}^{2+}(1\text{ M}) \parallel \text{Ag}^+(1\text{ M}) \mid \text{Ag}$
b) $\text{Zn} \mid \text{Zn}^{2+}(1\text{ M}) \parallel \text{Mg}^{2+}(1\text{ M}) \mid \text{Mg}$
c) $\text{Ag} \mid \text{Ag}^+(1\text{ M}) \parallel \text{Mg}^{2+}(1\text{ M}) \mid \text{Mg}$
d) $\text{Cu} \mid \text{Cu}^{2+}(1\text{ M}) \parallel \text{Ag}^+(1\text{ M}) \mid \text{Ag}$

6. **[Practice Question]** In a galvanic cell operating spontaneously, which statement correctly describes the **anode**?
a) Positive terminal; reduction occurs here
b) Negative terminal; oxidation occurs here
c) Positive terminal; oxidation occurs here
d) Negative terminal; reduction occurs here

7. **[Practice Question]** Why is $\text{KCl}$ NOT used as the salt bridge electrolyte when one half-cell contains $\text{AgNO}_3(aq)$?
a) $\text{K}^+$ oxidizes $\text{Ag}$ metal
b) $\text{K}^+$ and $\text{Cl}^-$ have very different ionic mobilities
c) $\text{Cl}^-$ reacts with $\text{Ag}^+$ to precipitate insoluble $\text{AgCl}$
d) $\text{KCl}$ cannot dissolve in agar-agar gel

8. **[Practice Question]** Calculate $E_{\text{cell}}$ at $298\text{ K}$ for $\text{Zn}(s) \mid \text{Zn}^{2+}(0.1\text{ M}) \parallel \text{Cu}^{2+}(0.001\text{ M}) \mid \text{Cu}(s)$, given $E^\circ_{\text{cell}} = 1.10\text{ V}$:
a) $1.159\text{ V}$
b) $1.041\text{ V}$
c) $0.982\text{ V}$
d) $1.100\text{ V}$

9. **[Practice Question]** A cell reaction with $n = 2$ has $E^\circ_{\text{cell}} = 0.2955\text{ V}$ at $298\text{ K}$. Its equilibrium constant $K_c$ is:
a) $10^5$
b) $10^{10}$
c) $10^{20}$
d) $10^{2}$

10. **[Practice Question]** At $298\text{ K}$, the reduction potential of a standard hydrogen electrode dipped in a solution of $\text{pH} = 3$ (with $p_{\text{H}_2} = 1\text{ bar}$) is:
a) $+0.177\text{ V}$
b) $-0.177\text{ V}$
c) $-0.059\text{ V}$
d) $-0.354\text{ V}$

11. **[Practice Question]** What happens to the EMF of a galvanic cell when all its stoichiometric coefficients are multiplied by $2$?
a) $E^\circ_{\text{cell}}$ doubles and $\Delta G^\circ$ doubles
b) $E^\circ_{\text{cell}}$ halves and $\Delta G^\circ$ remains constant
c) $E^\circ_{\text{cell}}$ remains constant and $\Delta G^\circ$ doubles
d) Both $E^\circ_{\text{cell}}$ and $\Delta G^\circ$ remain constant

12. **[Practice Question]** If a reaction has $\Delta G^\circ = 0$, then $E^\circ_{\text{cell}}$ and $K_c$ must satisfy:
a) $E^\circ_{\text{cell}} = 0$ and $K_c = 0$
b) $E^\circ_{\text{cell}} = 1$ and $K_c = 1$
c) $E^\circ_{\text{cell}} = 0$ and $K_c = 1$
d) $E^\circ_{\text{cell}} = -1$ and $K_c < 1$

13. **[Practice Question]** For a concentration cell $\text{Ag}(s) \mid \text{Ag}^+(0.01\text{ M}) \parallel \text{Ag}^+(1\text{ M}) \mid \text{Ag}(s)$ at $298\text{ K}$, the EMF is:
a) $+0.118\text{ V}$
b) $-0.118\text{ V}$
c) $+0.059\text{ V}$
d) $0\text{ V}$

14. **[Practice Question]** Which metal can displace $\text{H}_2$ gas from dilute $\text{H}_2\text{SO}_4$? ($E^\circ$: $\text{Fe}^{2+}/\text{Fe} = -0.44\text{ V}$, $\text{Cu}^{2+}/\text{Cu} = +0.34\text{ V}$, $\text{Ag}^+/\text{Ag} = +0.80\text{ V}$, $\text{Hg}^{2+}/\text{Hg} = +0.85\text{ V}$)
a) $\text{Cu}$
b) $\text{Ag}$
c) $\text{Hg}$
d) $\text{Fe}$

15. **[Practice Question]** If a reaction $\text{A} + \text{B}^{2+} \to \text{A}^{2+} + \text{B}$ has $E^\circ_{\text{cell}} = +0.50\text{ V}$, its $\Delta G^\circ$ ($F = 96500\text{ C mol}^{-1}$) is:
a) $-48.25\text{ kJ mol}^{-1}$
b) $-96.5\text{ kJ mol}^{-1}$
c) $+96.5\text{ kJ mol}^{-1}$
d) $-193.0\text{ kJ mol}^{-1}$

#### Answer Key
1. a
2. b
3. b
4. d
5. a
6. b
7. c
8. b
9. b
10. b
11. c
12. c
13. a
14. d
15. b

#### Step-by-Step Solutions
1. **a:** Reducing agent strength increases as **oxidation potential** becomes more positive (equivalently, as **reduction potential** becomes more negative). Oxidation potentials: $\text{Al} = +1.66\text{ V}$, $\text{Cr} = +0.74\text{ V}$, $\text{Fe}^{2+} = -0.77\text{ V}$, $\text{Co}^{2+} = -1.81\text{ V}$. Order: $\text{Al} > \text{Cr} > \text{Fe}^{2+} > \text{Co}^{2+}$.
2. **b:** Overall balanced reaction: $\text{Mg}(s) + 2\text{Ag}^+(aq) \to \text{Mg}^{2+}(aq) + 2\text{Ag}(s)$, with $n = 2$. Thus $E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{RT}{2F}\ln\frac{[\text{Mg}^{2+}]}{[\text{Ag}^+]^2} = E^\circ_{\text{cell}} + \frac{RT}{2F}\ln\frac{[\text{Ag}^+]^2}{[\text{Mg}^{2+}]}$.
3. **b:** In $\text{FeO}_4^{2-}$, Fe is $+6$. Step 1 ($\text{Fe}^{6+} \to \text{Fe}^{3+}$): $n_1 = 3, E_1^\circ = +2.0\text{ V}$. Step 2 ($\text{Fe}^{3+} \to \text{Fe}^{2+}$): $n_2 = 1, E_2^\circ = +0.8\text{ V}$. Total ($\text{Fe}^{6+} \to \text{Fe}^{2+}$): $n_3 = 4$. From $\Delta G_3^\circ = \Delta G_1^\circ + \Delta G_2^\circ$, $4E_3^\circ = 3(2.0) + 1(0.8) = 6.8 \implies E_3^\circ = 1.7\text{ V}$.
4. **d:** For $2\text{H}^+ + 2e^- \to \text{H}_2(g)$, $E = 0 - \frac{0.0591}{2}\log\frac{p_{\text{H}_2}}{[\text{H}^+]^2} = 0 \implies \frac{p_{\text{H}_2}}{[\text{H}^+]^2} = 1$. In pure water at $25^\circ\text{C}$, $[\text{H}^+] = 10^{-7}\text{ M}$, so $p_{\text{H}_2} = (10^{-7})^2 = 10^{-14}\text{ bar}$.
5. **a:** Compute $E^\circ_{\text{cell}} = E^\circ_R - E^\circ_L$ and $\Delta G^\circ = -nFE^\circ_{\text{cell}}$: (a) $\text{Zn}|\text{Zn}^{2+}||\text{Ag}^+|\text{Ag}$: $E^\circ = 0.80 - (-0.76) = +1.56\text{ V}$, $n = 2 \implies \Delta G^\circ = -3.12F$; (b) and (c) have negative $E^\circ$ ($\Delta G^\circ > 0$); (d) $E^\circ = 0.80 - 0.34 = +0.46\text{ V}$, $n = 2 \implies \Delta G^\circ = -0.92F$. Most negative is **(a)**.
6. **b:** Remember **LOAN** for galvanic cells: Left, Oxidation, Anode, Negative.
7. **c:** $\text{Cl}^-$ reacts with $\text{Ag}^+$ forming a white precipitate of $\text{AgCl}$, contaminating the cell and blocking ion flow. $\text{KNO}_3$ or $\text{NH}_4\text{NO}_3$ should be used instead.
8. **b:** $Q = [\text{Zn}^{2+}]/[\text{Cu}^{2+}] = 0.1/0.001 = 10^2$, $n = 2$. $E_{\text{cell}} = 1.10 - \frac{0.0591}{2}\log(10^2) = 1.10 - 0.0591 \approx 1.041\text{ V}$.
9. **b:** $\log_{10} K_c = \frac{n E^\circ_{\text{cell}}}{0.0591} = \frac{2 \times 0.2955}{0.0591} = \frac{0.591}{0.0591} = 10 \implies K_c = 10^{10}$.
10. **b:** At $p_{\text{H}_2} = 1\text{ bar}$ and $298\text{ K}$, $E_{\text{H}^+/\text{H}_2} = -0.0591 \times \text{pH} = -0.0591 \times 3 = -0.177\text{ V}$.
11. **c:** EMF ($E^\circ_{\text{cell}}$) is an **intensive** property, so it stays unchanged. Gibbs energy ($\Delta G^\circ = -nFE^\circ_{\text{cell}}$) is an **extensive** property; since $n$ doubles, $\Delta G^\circ$ doubles.
12. **c:** From $\Delta G^\circ = -nFE^\circ_{\text{cell}} = -RT\ln K_c$, $\Delta G^\circ = 0$ gives $E^\circ_{\text{cell}} = 0$ and $\ln K_c = 0 \implies K_c = 1$.
13. **a:** $E_{\text{cell}} = 0 + \frac{0.0591}{1}\log\frac{c_{\text{cathode}}}{c_{\text{anode}}} = 0.0591 \log\frac{1}{0.01} = 0.0591 \times 2 \approx +0.118\text{ V}$.
14. **d:** Only metals with negative $E^\circ_{\text{red}}$ (below $\text{H}_2$ in reactivity / above it in oxidation ease) can reduce $\text{H}^+$ to $\text{H}_2$. Among the choices, only $\text{Fe}$ ($-0.44\text{ V}$) can.
15. **b:** Here $n = 2$. $\Delta G^\circ = -nFE^\circ_{\text{cell}} = -2 \times 96500 \times 0.50 = -96500\text{ J mol}^{-1} = -96.5\text{ kJ mol}^{-1}$.

---


## Topic 17.3: Commercial Cells, Fuel Cells and Corrosion

#### 1. Ground-Zero Foundation

In Topic 17.2 we saw how a Daniell cell creates electricity from two beakers and a salt bridge. Carrying glass beakers inside your wristwatch, car, or rocket would be absurd! Engineers pack those exact same galvanic reactions into compact, leak-proof, portable devices called **commercial cells (batteries)** — and the very same galvanic principle also explains **corrosion (rusting of iron)**!

- **What Is a Battery?** One or more **galvanic cells connected in series** (so their voltages add up: e.g., six $2\text{ V}$ cells $= 12\text{ V}$ car battery!).
- **Three Families of Commercial Cells:**
  1. **Primary Batteries (Use Once & Discard):** The redox reaction runs in **only one direction** and cannot be reversed by pushing electricity back in. Once the chemicals are spent, the cell dies.
     - *Examples:* **Dry cell (Leclanche cell)** (clocks, flashlights, remotes) and **mercury cell** (hearing aids, wristwatches).
  2. **Secondary Batteries (Rechargeable):** After discharging, you can hook them up to an **external DC charger** and force the chemical reaction **backwards** (turning the cell temporarily into an **electrolytic cell**!). That regenerates the original reactants so you can use it hundreds of times.
     - *Examples:* **Lead storage battery / accumulator** (cars, inverters) and **nickel–cadmium (Ni–Cd) cell** (cordless power tools, rechargeable appliances).
  3. **Fuel Cells (Continuous-Feed Generators):** Unlike normal batteries that store a fixed fuel packet inside, a **fuel cell** is a galvanic cell that *continuously* receives fuel ($\text{H}_2$, $\text{CH}_4$, $\text{CH}_3\text{OH}$) and oxidant ($\text{O}_2$) from outside, converting the **energy of combustion directly into electrical energy** — with no flames, huge efficiency, and zero soot!
     - *Example:* **$\text{H}_2\text{–O}_2$ fuel cell** (famous for powering the **Apollo spacecraft**, where the product water was condensed for astronauts to drink!).
- **Key Battery Metals in Industry:** **$\text{Mn}$** (as $\text{MnO}_2$ in dry cells), **$\text{Ni}$** and **$\text{Cd}$** (in Ni–Cd rechargeable cells), alongside $\text{Zn}$ and $\text{Pb}$.
- **What Is Corrosion?** The slow, unwanted **oxidation (eating away)** of a metal by atmospheric oxygen, moisture, and acidic gases. Familiar examples:
  - **Iron:** Reddish-brown **rust** ($\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$).
  - **Copper:** Green **basic copper carbonate** patina ($\text{CuCO}_3\cdot\text{Cu(OH)}_2$).
  - **Silver:** Black **silver sulphide** tarnish ($\text{Ag}_2\text{S}$).
  - Surprisingly, **rusting of iron is just a miniature galvanic cell** sitting right inside a single drop of rainwater on an iron nail!

#### 2. Everyday Intuition

- **Single-Use Cup vs Refillable Bottle vs Running Tap:**
  - **Primary battery** = a disposable paper cup of coffee — drink it once, toss it.
  - **Secondary battery** = a refillable thermos — empty it while driving (discharge = galvanic), refill it from the alternator or wall charger (charge = electrolytic).
  - **Fuel cell** = a running water tap — as long as you keep piping $\text{H}_2$ and $\text{O}_2$ in, clean electricity pours out endlessly!
- **Why Your Wall Clock Works on a Dry Cell, While a Hearing Aid Needs a Mercury Cell:**
  - A **dry cell** contains dissolved ions ($\text{NH}_4^+$, $\text{Zn}^{2+}$) whose concentrations shift as it runs, so its voltage *sags slowly* from $1.5\text{ V}$ down to dead (and acidic $\text{NH}_4\text{Cl}$ even eats the zinc shell slowly on the shelf!).
  - A **mercury cell** has **zero dissolved ions in its net equation** ($\text{Zn(Hg)} + \text{HgO} \to \text{ZnO} + \text{Hg}$), so its voltage stays rock-steady at **$\mathbf{1.35\text{ V}}$** right up to the final moment — critical for precision watches and hearing aids!
- **Why a Scratched Zinc Gate Stays Safe, While a Scratched Tin Can Rusts *Faster*:**
  - Imagine two bodyguards standing next to iron: **Zinc ($\text{Zn}$, $E^\circ = -0.76\text{ V}$)** is braver at losing electrons than iron ($-0.44\text{ V}$), so if scratched, zinc jumps in front and sacrifices itself (**galvanization** / **sacrificial protection**)!
  - **Tin ($\text{Sn}$, $E^\circ = -0.14\text{ V}$)** is *less* eager to lose electrons than iron. It hides iron like a raincoat — fine until ripped! Once scratched, tin forces **iron** to become the anode, making iron rust **faster** than an uncoated piece!

#### 3. Step-by-Step Concept Mechanism

1. **Primary Cell A — Dry Cell (Leclanche Cell):**
   - **Construction:** Outer **zinc container** acts as **anode ($-$)**; central **carbon (graphite) rod** surrounded by powdered **$\text{MnO}_2$ + carbon** acts as **cathode ($+$)**; space filled with a **moist paste of $\text{NH}_4\text{Cl}$ and $\text{ZnCl}_2$**.
   - **Anode ($-$):** $\text{Zn}(s) \longrightarrow \text{Zn}^{2+}(aq) + 2e^-$
   - **Cathode ($+$):** $\text{MnO}_2(s) + \text{NH}_4^+(aq) + e^- \longrightarrow \text{MnO(OH)}(s) + \text{NH}_3(g)$
     *(Oxidation state of **Mn drops from $+4$ to $+3$**!)*
   - **Role of $\text{ZnCl}_2$:** Released $\text{NH}_3$ gas is trapped by $\text{Zn}^{2+}$ to form the stable complex **$[\text{Zn(NH}_3)_4]^{2+}$** (preventing gas pressure buildup that would swell/burst the cell).
   - **Potential:** $\approx 1.5\text{ V}$ (does not stay constant; shorter shelf life because acidic $\text{NH}_4\text{Cl}$ corrodes $\text{Zn}$).

2. **Primary Cell B — Mercury Cell:**
   - **Construction:** **Zinc–mercury amalgam ($\text{Zn–Hg}$)** as **anode ($-$)**; paste of **$\text{HgO}$ and carbon** as **cathode ($+$)**; paste of **$\text{KOH}$ and $\text{ZnO}$** as electrolyte.
   - **Anode ($-$):** $\text{Zn(Hg)} + 2\text{OH}^- \longrightarrow \text{ZnO}(s) + \text{H}_2\text{O}(l) + 2e^-$
   - **Cathode ($+$):** $\text{HgO}(s) + \text{H}_2\text{O}(l) + 2e^- \longrightarrow \text{Hg}(l) + 2\text{OH}^-$
   - **Overall reaction:**
     $$\text{Zn(Hg)} + \text{HgO}(s) \longrightarrow \text{ZnO}(s) + \text{Hg}(l)$$
   - **Key Exam Fact:** Voltage remains **constant ($\approx 1.35\text{ V}$)** throughout its lifetime because the **overall reaction involves no ions in solution** whose concentration can change!

3. **Secondary Cell A — Lead Storage Battery (Lead Accumulator):**
   - **Construction:** **Anode ($-$)** = spongy **lead ($\text{Pb}$)**; **Cathode ($+$)** = lead grid packed with **lead dioxide ($\text{PbO}_2$)**; **Electrolyte** = **$\approx 38\%$ (by mass) aqueous $\text{H}_2\text{SO}_4$** (density $\approx 1.28\text{–}1.30\text{ g cm}^{-3}$ when fully charged). Typically **6 cells of $2\text{ V}$ in series $= 12\text{ V}$**.
   - **During Discharging (Galvanic Mode):**
     - Anode ($-$): $\text{Pb}(s) + \text{SO}_4^{2-}(aq) \longrightarrow \text{PbSO}_4(s) + 2e^-$
     - Cathode ($+$): $\text{PbO}_2(s) + \text{SO}_4^{2-}(aq) + 4\text{H}^+(aq) + 2e^- \longrightarrow \text{PbSO}_4(s) + 2\text{H}_2\text{O}(l)$
     - Net discharge:
       $$\text{Pb}(s) + \text{PbO}_2(s) + 2\text{H}_2\text{SO}_4(aq) \longrightarrow 2\text{PbSO}_4(s) + 2\text{H}_2\text{O}(l)$$
     - *Notice:* **$\text{PbSO}_4(s)$** coats **both** electrodes, **$\text{H}_2\text{SO}_4$ is consumed**, and $\text{H}_2\text{O}$ is formed — so both **concentration and density** of $\text{H}_2\text{SO}_4$ **fall** (down to $\sim 1.10\text{–}1.15\text{ g cm}^{-3}$). Stoichiometry: **$1\text{ mol }\text{H}_2\text{SO}_4$ ($98\text{ g}$) consumed per $1\text{ F}$!**
   - **During Charging (Electrolytic Mode — Reverse!):**
     - At the original **anode ($\text{Pb}$ plate, now negative cathode)**: $\text{PbSO}_4(s) + 2e^- \longrightarrow \text{Pb}(s) + \text{SO}_4^{2-}(aq)$
     - At the original **cathode ($\text{PbO}_2$ plate, now positive anode)**: $\text{PbSO}_4(s) + 2\text{H}_2\text{O}(l) \longrightarrow \text{PbO}_2(s) + \text{SO}_4^{2-}(aq) + 4\text{H}^+(aq) + 2e^-$
     - Net charging:
       $$2\text{PbSO}_4(s) + 2\text{H}_2\text{O}(l) \longrightarrow \text{Pb}(s) + \text{PbO}_2(s) + 2\text{H}_2\text{SO}_4(aq)$$
     - $\text{H}_2\text{SO}_4$ is **regenerated** and density climbs back up!

4. **Secondary Cell B — Nickel–Cadmium (Ni–Cd) Cell:**
   - **Construction:** **Anode ($-$)** = cadmium ($\text{Cd}$); **Cathode ($+$)** = $\text{NiO(OH)}$ / $\text{Ni(OH)}_3$; **Electrolyte** = aqueous **$\text{KOH}$**.
   - **Overall discharge reaction (NCERT):**
     $$\text{Cd}(s) + 2\text{Ni(OH)}_3(s) \longrightarrow \text{CdO}(s) + 2\text{Ni(OH)}_2(s) + \text{H}_2\text{O}(l)$$
   - Longer life than lead storage battery, smaller/lighter, **$E_{\text{cell}} \approx 1.4\text{ V}$**, though costlier to manufacture.

5. **Hydrogen–Oxygen ($\text{H}_2\text{–O}_2$) Fuel Cell:**
   - **Construction:** **Porous carbon electrodes** embedded with finely divided **$\text{Pt}$ or $\text{Pd}$ catalysts**; **concentrated aqueous $\text{NaOH}$ or $\text{KOH}$** between them. $\text{H}_2$ and $\text{O}_2$ gases bubble continuously through the porous electrodes.
   - **Anode ($-$):** $2\text{H}_2(g) + 4\text{OH}^-(aq) \longrightarrow 4\text{H}_2\text{O}(l) + 4e^-$
   - **Cathode ($+$):** $\text{O}_2(g) + 2\text{H}_2\text{O}(l) + 4e^- \longrightarrow 4\text{OH}^-(aq)$
   - **Overall reaction:** $2\text{H}_2(g) + \text{O}_2(g) \longrightarrow 2\text{H}_2\text{O}(l)$ ($E^\circ_{\text{cell}} \approx +1.23\text{ V}$, $n = 4$ for $2\text{ mol }\text{H}_2$ or $n = 2$ per mol $\text{H}_2$).
   - **Why It Beats Thermal Power Plants:** Practical efficiency is **$\sim 70\%$** (vs only **$\sim 40\%$** for thermal plants burning coal/oil!). Maximum theoretical thermodynamic efficiency:
     $$\eta = \frac{\Delta G^\circ}{\Delta H^\circ} \times 100\% = \frac{-nFE^\circ_{\text{cell}}}{\Delta H^\circ} \times 100\% \approx \frac{-237.2}{-285.8} \times 100\% \approx 83\%$$
   - **Eco-friendly:** Only by-product is pure **water** (used as drinking water on Apollo missions!).

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 345" width="840" height="345" role="img" aria-label="Comparison diagram of lead storage battery and hydrogen oxygen fuel cell">
  <defs>
    <marker id="u17t3-arr-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/>
    </marker>
    <marker id="u17t3-arr-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
    <marker id="u17t3-arr-g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="840" height="345" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="420" y="26" text-anchor="middle" font-family="Arial, sans-serif" font-size="15.5" font-weight="bold" fill="#0f172a">Two High-Yield Commercial Cells: Lead Storage Battery vs H₂–O₂ Fuel Cell</text>

  <!-- LEFT PANEL: Lead Storage Battery -->
  <rect x="18" y="42" width="392" height="286" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
  <text x="214" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#1e293b">Lead Storage Accumulator (Secondary, ~12 V)</text>

  <!-- Battery Tank -->
  <rect x="74" y="96" width="280" height="142" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
  <rect x="77" y="122" width="274" height="113" rx="3" fill="#fde68a" opacity="0.72"/>
  <line x1="77" y1="122" x2="351" y2="122" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5,3"/>
  <text x="214" y="227" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#78350f">~38% H₂SO₄(aq)  [ρ ≈ 1.28 g cm⁻³ charged]</text>

  <!-- Pb Anode plates -->
  <rect x="112" y="106" width="22" height="96" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="152" y="106" width="22" height="96" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="1.8"/>
  <line x1="123" y1="106" x2="123" y2="86" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="163" y1="106" x2="163" y2="86" stroke="#0f172a" stroke-width="2.5"/>
  <line x1="123" y1="86" x2="163" y2="86" stroke="#0f172a" stroke-width="3"/>
  <text x="143" y="81" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">Pb (−) Anode</text>

  <!-- PbO2 Cathode plates -->
  <rect x="254" y="106" width="22" height="96" rx="2" fill="#7c2d12" stroke="#431407" stroke-width="1.8"/>
  <rect x="294" y="106" width="22" height="96" rx="2" fill="#7c2d12" stroke="#431407" stroke-width="1.8"/>
  <line x1="265" y1="106" x2="265" y2="86" stroke="#431407" stroke-width="2.5"/>
  <line x1="305" y1="106" x2="305" y2="86" stroke="#431407" stroke-width="2.5"/>
  <line x1="265" y1="86" x2="305" y2="86" stroke="#431407" stroke-width="3"/>
  <text x="285" y="81" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1d4ed8">PbO₂ (+) Cathode</text>

  <!-- Electron flow arrow for discharge -->
  <line x1="176" y1="86" x2="250" y2="86" stroke="#059669" stroke-width="2.2" marker-end="url(#u17t3-arr-g)"/>
  <text x="214" y="116" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#065f46">discharge e⁻</text>

  <!-- Reaction box inside left panel -->
  <rect x="34" y="248" width="360" height="68" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="214" y="266" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a">Pb + PbO₂ + 2H₂SO₄  ⇌  2PbSO₄(s) + 2H₂O(l)</text>
  <text x="214" y="285" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#dc2626">→ Discharge: both turn into PbSO₄; H₂SO₄ drops (ρ falls)</text>
  <text x="214" y="303" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#2563eb">← Charge: PbSO₄(anode)→Pb; PbSO₄(cathode)→PbO₂</text>

  <!-- RIGHT PANEL: H2-O2 Fuel Cell -->
  <rect x="430" y="42" width="392" height="286" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
  <text x="626" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="bold" fill="#0c4a6e">H₂–O₂ Fuel Cell (Continuous, ~70% Efficient)</text>

  <!-- Fuel cell body -->
  <rect x="498" y="96" width="256" height="142" rx="6" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.2"/>
  <!-- Left porous C/Pt anode -->
  <rect x="540" y="102" width="24" height="130" rx="2" fill="#334155" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,2"/>
  <text x="552" y="90" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#dc2626">Anode (−) Pt/C</text>
  <!-- Right porous C/Pt cathode -->
  <rect x="688" y="102" width="24" height="130" rx="2" fill="#334155" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,2"/>
  <text x="700" y="90" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#1d4ed8">Cathode (+) Pt/C</text>

  <!-- Electrolyte center -->
  <text x="626" y="155" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0c4a6e">Conc. KOH</text>
  <text x="626" y="170" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#0369a1">or NaOH(aq)</text>
  <line x1="668" y1="196" x2="584" y2="196" stroke="#dc2626" stroke-width="2" marker-end="url(#u17t3-arr-r)"/>
  <text x="626" y="189" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#991b1b">OH⁻ migrates</text>

  <!-- External wire e- -->
  <polyline points="552,102 552,78 700,78 700,102" fill="none" stroke="#0f172a" stroke-width="2"/>
  <line x1="585" y1="78" x2="665" y2="78" stroke="#059669" stroke-width="2.2" marker-end="url(#u17t3-arr-g)"/>
  <text x="626" y="73" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#059669">e⁻ load (~1.23 V)</text>

  <!-- Gas inlets and H2O outlet -->
  <line x1="448" y1="168" x2="494" y2="168" stroke="#059669" stroke-width="2.5" marker-end="url(#u17t3-arr-g)"/>
  <text x="470" y="158" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#065f46">H₂(g) in</text>

  <line x1="804" y1="168" x2="758" y2="168" stroke="#2563eb" stroke-width="2.5" marker-end="url(#u17t3-arr-b)"/>
  <text x="782" y="158" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#1e40af">O₂(g) in</text>

  <line x1="626" y1="210" x2="626" y2="236" stroke="#0284c7" stroke-width="2.2" marker-end="url(#u17t3-arr-b)"/>
  <text x="626" y="226" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="bold" fill="#0c4a6e">H₂O(l) out</text>

  <!-- Reaction box inside right panel -->
  <rect x="446" y="248" width="360" height="68" rx="6" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.2"/>
  <text x="626" y="266" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#065f46">Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻</text>
  <text x="626" y="284" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af">Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻</text>
  <text x="626" y="303" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#0f172a">Net: 2H₂ + O₂ → 2H₂O  (Apollo missions; zero pollution!)</text>
</svg>

6. **Electrochemical Mechanism of Corrosion (Rusting of Iron):**
   When moisture containing dissolved $\text{CO}_2$ (forming weak $\text{H}_2\text{CO}_3$), $\text{SO}_2$, or $\text{NO}_2$ sits on an iron surface, it sets up a **miniature galvanic cell**:
   - **Anode Spot ($-$):** Iron atoms oxidize and dissolve as $\text{Fe}^{2+}$:
     $$2\text{Fe}(s) \longrightarrow 2\text{Fe}^{2+}(aq) + 4e^- \quad (E^\circ_{\text{Fe}^{2+}/\text{Fe}} = -0.44\text{ V})$$
   - **Cathode Spot ($+$):** Released electrons travel through the solid iron to another spot on the droplet edge rich in dissolved $\text{O}_2$, where $\text{O}_2$ gets reduced using $\text{H}^+$:
     $$\text{O}_2(g) + 4\text{H}^+(aq) + 4e^- \longrightarrow 2\text{H}_2\text{O}(l) \quad (E^\circ = +1.23\text{ V})$$
   - **Overall Electrochemical Reaction:**
     $$2\text{Fe}(s) + \text{O}_2(g) + 4\text{H}^+(aq) \longrightarrow 2\text{Fe}^{2+}(aq) + 2\text{H}_2\text{O}(l) \quad (E^\circ_{\text{cell}} = +1.67\text{ V})$$
   - **Rust Formation (Secondary Oxidation in Air):**
     $$4\text{Fe}^{2+}(aq) + \text{O}_2(g) + (4 + 2x)\text{H}_2\text{O}(l) \longrightarrow 2\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}(s) + 8\text{H}^+(aq)$$
     *Notice:* **$\text{H}^+$ is regenerated** at the end — acidic gases act as **catalysts** that accelerate rusting!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 295" width="840" height="295" role="img" aria-label="Electrochemical mechanism of rusting of iron inside a water droplet">
  <defs>
    <marker id="u17t3-rarr-g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#059669"/>
    </marker>
    <marker id="u17t3-rarr-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
    <marker id="u17t3-rarr-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="840" height="295" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="420" y="27" text-anchor="middle" font-family="Arial, sans-serif" font-size="15.5" font-weight="bold" fill="#0f172a">Rusting of Iron as a Miniature Galvanic Cell (E°cell = +1.67 V)</text>

  <!-- Iron bar -->
  <rect x="110" y="185" width="620" height="58" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2.2"/>
  <text x="420" y="232" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a">IRON METAL (Fe) — acts as both anode, cathode, and external wire for e⁻!</text>

  <!-- Water droplet dome -->
  <path d="M 190,185 Q 420,42 650,185 Z" fill="#bae6fd" opacity="0.72" stroke="#0284c7" stroke-width="2.2"/>
  <text x="420" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#0c4a6e">Water Droplet (with dissolved O₂, CO₂ / SO₂ / NO₂)</text>

  <!-- Anode pit in center-left -->
  <ellipse cx="320" cy="186" rx="34" ry="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
  <text x="320" y="171" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#991b1b">ANODE SPOT (−)</text>
  <line x1="320" y1="162" x2="320" y2="128" stroke="#dc2626" stroke-width="2.2" marker-end="url(#u17t3-rarr-r)"/>
  <text x="320" y="121" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#991b1b">Fe²⁺(aq)</text>

  <!-- Electron flow through Fe bar from anode to cathode -->
  <line x1="340" y1="205" x2="520" y2="205" stroke="#059669" stroke-width="2.8" marker-end="url(#u17t3-rarr-g)"/>
  <text x="430" y="199" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#065f46">e⁻ travel through iron</text>

  <!-- Cathode spot at droplet edge -->
  <text x="556" y="171" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#1e40af">CATHODE SPOT (+)</text>
  <line x1="595" y1="115" x2="565" y2="150" stroke="#2563eb" stroke-width="2.2" marker-end="url(#u17t3-rarr-b)"/>
  <text x="646" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af">O₂(air) + 4H⁺ + 4e⁻ → 2H₂O</text>

  <!-- Rust pile forming -->
  <path d="M 225,185 Q 245,158 272,185 Z" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
  <path d="M 595,185 Q 618,160 640,185 Z" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
  <text x="192" y="160" text-anchor="end" font-family="Arial, sans-serif" font-size="10.5" font-weight="bold" fill="#92400e">Rust Deposit</text>
  <text x="192" y="174" text-anchor="end" font-family="Arial, sans-serif" font-size="10" fill="#78350f">Fe₂O₃·xH₂O(s)</text>

  <!-- Callout notes left/right -->
  <text x="60" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#991b1b">Fe → Fe²⁺ + 2e⁻</text>
  <text x="60" y="112" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">E° = −0.44 V</text>

  <text x="772" y="160" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#92400e">Stops if pH &gt; 9–10</text>
  <text x="772" y="176" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">(alkaline removes H⁺)</text>

  <!-- Bottom summary bar -->
  <rect x="24" y="256" width="792" height="28" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="420" y="274" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#92400e">Speeds Up Rust: Moisture, O₂, Acidic oxides (CO₂/SO₂/NO₂), NaCl (electrolyte), Scratches   |   Prevents: Paint, Zn Galvanization, Mg/Zn Sacrificial Anode, pH &gt; 9–10</text>
</svg>

7. **Factors Controlling & Methods Preventing Corrosion:**
   - **Accelerators:** Moisture + $\text{O}_2$, dissolved acidic gases ($\text{CO}_2, \text{SO}_2, \text{NO}_2$), low pH, salts/electrolytes (seawater $\text{NaCl}$ increases droplet conductivity!), scratches/strains, less-reactive impurities in contact with iron.
   - **pH Threshold:** When **$\text{pH} > 9\text{–}10$** (alkaline medium), rusting of iron **does not take place** because $[\text{H}^+]$ is practically zero!
   - **Five Key Prevention Methods:**
     1. **Barrier protection:** Paint, oil, grease, varnish, plastic/enamel coating.
     2. **Galvanization (Zn coating):** $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V} < -0.44\text{ V}$ — zinc protects iron **even when scratched** (sacrificial anode!).
     3. **Tin plating (Sn coating):** $E^\circ_{\text{Sn}^{2+}/\text{Sn}} = -0.14\text{ V} > -0.44\text{ V}$ — protects *only while intact*; once scratched/peeled, **iron rusts faster**!
     4. **Sacrificial (cathodic) protection:** Bolting **$\text{Mg}$ ($-2.37\text{ V}$)**, **$\text{Zn}$**, or **$\text{Al}$** blocks to iron pipes, boilers, or ship hulls.
     5. **Anti-rust solutions:** **Alkaline phosphate** or **alkaline chromate** solutions (raise pH and form a thin insoluble passive protective layer of $\text{FePO}_4$).

#### 4. Formulas, Key Reactions, Symbols & Conditions

- **Dry cell (Leclanche):** $\text{Zn} + 2\text{MnO}_2 + 2\text{NH}_4^+ \to \text{Zn}^{2+} + \text{Mn}_2\text{O}_3\text{/2MnO(OH)} + 2\text{NH}_3$ ($\text{Mn}: +4 \to +3$; $\text{NH}_3$ forms $[\text{Zn(NH}_3)_4]^{2+}$; $E \approx 1.5\text{ V}$).
- **Mercury cell:** $\text{Zn(Hg)} + \text{HgO}(s) \to \text{ZnO}(s) + \text{Hg}(l)$ (no solution ions; constant $E \approx 1.35\text{ V}$).
- **Lead storage battery (38% $\text{H}_2\text{SO}_4$ by mass; ~12 V from 6 cells in series):**
  $$\text{Pb}(s) + \text{PbO}_2(s) + 2\text{H}_2\text{SO}_4(aq) \underset{\text{charge}}{\overset{\text{discharge}}{\rightleftharpoons}} 2\text{PbSO}_4(s) + 2\text{H}_2\text{O}(l)$$
  ($2\text{ mol }e^-$ transfer $\implies 1\text{ mol }\text{H}_2\text{SO}_4$ consumed/regenerated per $1\text{ F}$.)
- **Ni–Cd cell:** $\text{Cd}(s) + 2\text{Ni(OH)}_3(s) \to \text{CdO}(s) + 2\text{Ni(OH)}_2(s) + \text{H}_2\text{O}(l)$ ($\text{KOH}$ electrolyte; $E \approx 1.4\text{ V}$).
- **$\text{H}_2\text{–O}_2$ fuel cell:** $2\text{H}_2(g) + \text{O}_2(g) \to 2\text{H}_2\text{O}(l)$ (alkaline $\text{KOH/NaOH}$, porous C with Pt/Pd catalyst; $E^\circ \approx 1.23\text{ V}$; practical $\eta \approx 70\%$).
- **Theoretical fuel-cell efficiency:**
  $$\eta = \frac{\Delta G^\circ}{\Delta H^\circ} \times 100\% = \frac{-nFE^\circ_{\text{cell}}}{\Delta H^\circ} \times 100\%$$
  - $\Delta G^\circ$ — standard Gibbs energy change ($\text{kJ mol}^{-1}$, maximum electrical work)
  - $\Delta H^\circ$ — standard enthalpy of combustion ($\text{kJ mol}^{-1}$, same mole basis as $\Delta G^\circ$)
- **Rusting of iron ($E^\circ_{\text{cell}} = +1.67\text{ V}$):** $2\text{Fe} + \text{O}_2 + 4\text{H}^+ \to 2\text{Fe}^{2+} + 2\text{H}_2\text{O}$, followed by rust $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$ (stopped when $\text{pH} > 9\text{–}10$).
- **Condition for sacrificial protection:** Coating/connected metal $M$ protects iron only if $E^\circ_{M^{n+}/M} < E^\circ_{\text{Fe}^{2+}/\text{Fe}} = -0.44\text{ V}$.

#### 5. Common Mistakes & Traps

- **Swapping anode & cathode in lead storage charging vs discharging:** In standard textbook wording, the battery's **anode** is **$\text{Pb}$** and **cathode** is **$\text{PbO}_2$** (named from discharging). During **charging**, $\text{PbSO}_4$ on the **cathode ($\text{PbO}_2$ plate)** turns back into **$\text{PbO}_2$**, and $\text{PbSO}_4$ on the **anode ($\text{Pb}$ plate)** turns back into **$\text{Pb}$**!
- **Saying fuel cell efficiency is 40% or catalyst is Al:** False! Thermal power plants are ~40%; **fuel cells are ~70%** (theoretically ~83% for $\text{H}_2\text{–O}_2$), and catalysts are **$\text{Pt}$ or $\text{Pd}$** (NOT $\text{Al}$).
- **Saying $\text{Sn}$ (tin) plating protects scratched iron:** Wrong! Because $E^\circ_{\text{Sn}^{2+}/\text{Sn}} = -0.14\text{ V} > -0.44\text{ V}$, scratched tin plating **accelerates** rusting of exposed iron. Only **$\text{Zn}$, $\text{Mg}$, $\text{Al}$** protect when scratched!
- **Thinking $\text{Mn}$ reduces from $+7$ to $+2$ in a dry cell:** That's $\text{KMnO}_4$ in acidic titration! In a **Leclanche/dry cell**, $\text{MnO}_2 \to \text{MnO(OH)}$, so $\text{Mn}$ goes from **$+4$ to $+3$**.
- **Forgetting $1\text{ mol }\text{H}_2\text{SO}_4$ per $1\text{ F}$ in lead storage batteries:** Two moles of $\text{H}_2\text{SO}_4$ appear alongside $2e^-$ — so the ratio is **$1 : 1$**, NOT $2 : 1$!
- **Mixing units in $\eta = \Delta G^\circ / \Delta H^\circ$:** Both must be in $\text{kJ mol}^{-1}$ (or both in $\text{J mol}^{-1}$) and for the **same** stoichiometry (e.g., per $1\text{ mol }\text{H}_2$ or per $2\text{ mol }\text{H}_2$).

#### 6. AMUEEE / JEE Speed Shortcuts

- **Constant-Voltage Instant Flag:** Whenever a question asks *"which cell maintains constant voltage throughout its life?"* $\implies$ immediately pick **Mercury cell** (no ions in net reaction!).
- **Lead-Battery 1-to-1 Faraday Trick:** Every **$1\text{ F}$ ($96500\text{ C}$)** flowing through a lead storage battery consumes/regenerates **$1\text{ mol }\text{H}_2\text{SO}_4 = 98\text{ g}$**, deposits/converts **$1\text{ mol }\text{PbSO}_4 = 303\text{ g}$**, and forms/consumes **$1\text{ mol }\text{H}_2\text{O} = 18\text{ g}$**!
- **Anti-Rust Metal Test (2 Seconds):** Compare $E^\circ_{\text{red}}$ to iron ($-0.44\text{ V}$). **More negative than $-0.44\text{ V}$** ($\text{Mg}, \text{Al}, \text{Zn}$) = safe sacrificial bodyguard! **Less negative than $-0.44\text{ V}$** ($\text{Sn}, \text{Cu}, \text{Ag}$) = dangerous if scratched!
- **Battery Industry Metal Triad:** **M-N-C** $\implies$ **$\text{Mn}$** (dry cell), **$\text{Ni}$ & $\text{Cd}$** (Ni–Cd cell)!
- **Cell-Type Mnemonic:** *Primary = "D-M"* (Dry, Mercury); *Secondary = "L-N"* (Lead storage, Ni–Cd); *Fuel = "H–O"* ($\text{H}_2\text{–O}_2$, Apollo drinking water!).

### Solved Examples

#### Example 1: Oxidation State Change in a Dry Cell vs Voltage Stability of a Mercury Cell
(a) Determine the oxidation state change of manganese at the cathode of a Leclanche (dry) cell.
(b) Explain mathematically using the Nernst equation why a mercury cell supplies a constant potential of $1.35\text{ V}$.

**Solution:**
1. **(a)** Cathode reaction: $\text{MnO}_2 + \text{NH}_4^+ + e^- \to \text{MnO(OH)} + \text{NH}_3$.
   - In $\text{MnO}_2$: $x + 2(-2) = 0 \implies x = +4$.
   - In $\text{MnO(OH)}$: $x + (-2) + (-1) = 0 \implies x = +3$.
   - Hence **Mn is reduced from $+4$ to $+3$** (gaining $1\text{ mol }e^-$ per mol $\text{MnO}_2$).
2. **(b)** Overall mercury cell reaction: $\text{Zn(Hg)} + \text{HgO}(s) \to \text{ZnO}(s) + \text{Hg}(l)$. Every species is a pure solid or liquid (activity $= 1$), with **no ions in solution**. Hence $Q = 1$, $\log_{10} Q = 0$, so:
   $$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{2}\log_{10}(1) = E^\circ_{\text{cell}} = 1.35\text{ V (constant!)}$$

#### Example 2: Lead Storage Battery — Mass Changes During Discharging
A lead storage battery supplies a steady current of $9.65\text{ A}$ for $1000\text{ s}$. Calculate: (i) mass of $\text{H}_2\text{SO}_4$ consumed, (ii) mass of $\text{Pb}$ oxidized, and (iii) net gain in mass of the lead anode plate. ($\text{Pb} = 207$, $\text{S} = 32$, $\text{O} = 16$, $\text{H} = 1$, $F = 96500\text{ C mol}^{-1}$)

**Solution:**
1. Charge passed: $Q = It = 9.65 \times 1000 = 9650\text{ C} \implies \text{moles of }e^- = \dfrac{9650}{96500} = 0.10\text{ F}$.
2. From $\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \xrightarrow{2e^-} 2\text{PbSO}_4 + 2\text{H}_2\text{O}$:
   - **(i)** $\text{H}_2\text{SO}_4$ consumed $= 0.10\text{ mol} \times 98\text{ g mol}^{-1} = \mathbf{9.8\text{ g}}$.
   - **(ii)** $\text{Pb}$ oxidized $= \frac{1}{2} \times 0.10\text{ mol} = 0.05\text{ mol} \implies 0.05 \times 207 = \mathbf{10.35\text{ g}}$.
   - **(iii)** Each $1\text{ mol Pb}$ ($207\text{ g}$) turns into $1\text{ mol PbSO}_4$ ($303\text{ g}$), gaining $96\text{ g}$ (mass of $\text{SO}_4^{2-}$ attached). For $0.05\text{ mol}$:
     $$\Delta m_{\text{anode}} = 0.05 \times 96 = \mathbf{4.80\text{ g increase}}$$

#### Example 3: Time Required to Recharge a Lead Storage Battery
During discharge, $49\text{ g}$ of $\text{H}_2\text{SO}_4$ ($M = 98\text{ g mol}^{-1}$) is consumed inside a lead storage battery. How long will it take to fully recharge the battery using a steady current of $5.0\text{ A}$ at $100\%$ current efficiency?

**Solution:**
1. Moles of $\text{H}_2\text{SO}_4$ to be regenerated $= \dfrac{49}{98} = 0.50\text{ mol}$.
2. Since charging regenerates $2\text{ mol }\text{H}_2\text{SO}_4$ per $2\text{ F}$ ($1 : 1$ ratio), required charge is:
   $$Q = 0.50\text{ F} = 0.50 \times 96500 = 48250\text{ C}$$
3. Charging time:
   $$t = \frac{Q}{I} = \frac{48250}{5.0} = 9650\text{ s} \approx 160.8\text{ min} \approx \mathbf{2.68\text{ h}}$$

#### Example 4: $\text{H}_2\text{–O}_2$ Fuel Cell — $E^\circ_{\text{cell}}$ and Thermodynamic Efficiency
For the reaction $\text{H}_2(g) + \frac{1}{2}\text{O}_2(g) \to \text{H}_2\text{O}(l)$ at $298\text{ K}$, $\Delta H^\circ = -285.8\text{ kJ mol}^{-1}$ and $\Delta G^\circ = -237.2\text{ kJ mol}^{-1}$. Calculate $E^\circ_{\text{cell}}$ and the maximum theoretical efficiency $\eta$ of the fuel cell.

**Solution:**
1. Here $1\text{ mol }\text{H}_2$ transfers $n = 2\text{ mol }e^-$. From $\Delta G^\circ = -nFE^\circ_{\text{cell}}$:
   $$E^\circ_{\text{cell}} = \frac{-\Delta G^\circ}{nF} = \frac{237200\text{ J mol}^{-1}}{2 \times 96500\text{ C mol}^{-1}} = \frac{237200}{193000} \approx \mathbf{1.23\text{ V}}$$
2. Maximum theoretical efficiency:
   $$\eta = \frac{\Delta G^\circ}{\Delta H^\circ} \times 100\% = \frac{-237.2}{-285.8} \times 100\% \approx \mathbf{83.0\%}$$

#### Example 5: Predicting Corrosion Protection from $E^\circ$ Values
Given $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V}$, $E^\circ_{\text{Fe}^{2+}/\text{Fe}} = -0.44\text{ V}$, and $E^\circ_{\text{Sn}^{2+}/\text{Sn}} = -0.14\text{ V}$, find which metal acts as the anode and calculate $E^\circ_{\text{cell}}$ if a scratch exposes bare iron in: (i) galvanized iron, and (ii) tin-plated iron.

**Solution:**
1. **(i) Galvanized iron ($\text{Zn–Fe}$):** $\text{Zn}$ has the more negative SRP ($-0.76 < -0.44$), so **$\text{Zn}$ is the anode** (corrodes sacrificially) and $\text{Fe}$ is the **cathode (protected!)**.
   $$E^\circ_{\text{cell}} = (-0.44) - (-0.76) = \mathbf{+0.32\text{ V}}$$
2. **(ii) Tin-plated iron ($\text{Sn–Fe}$):** $\text{Fe}$ has the more negative SRP ($-0.44 < -0.14$), so **$\text{Fe}$ becomes the anode** and **rusts rapidly**, while $\text{Sn}$ stays protected as the cathode!
   $$E^\circ_{\text{cell}} = (-0.14) - (-0.44) = \mathbf{+0.30\text{ V}}$$

### "Try These" Practice Questions

1. **[JEE Main 2024]** Fuel cell, using hydrogen and oxygen as fuels:
   A. has been used in spaceship
   B. has an efficiency of $40\%$ to produce electricity
   C. uses aluminium as catalyst
   D. is eco-friendly
   E. is actually a type of Galvanic cell only
   Choose the correct answer from the options given below:
a) A, B, D, E only
b) A, D, E only
c) A, B, D only
d) A, B, C only

2. **[JEE Main 2024]** The reaction at cathode in the cells commonly used in clocks involves:
a) reduction of $\text{Mn}$ from $+7$ to $+2$
b) reduction of $\text{Mn}$ from $+4$ to $+3$
c) oxidation of $\text{Mn}$ from $+3$ to $+4$
d) oxidation of $\text{Mn}$ from $+2$ to $+7$

3. **[JEE Main 2024]** Match List I with List II:
   List-I (Cell):
   A. Leclanche cell  |  B. $\text{Ni–Cd}$ cell  |  C. Fuel cell  |  D. Mercury cell
   List-II (Use/Property/Reaction):
   I. Converts energy of combustion into electrical energy
   II. Does not involve any ion in solution and is used in hearing aids
   III. Rechargeable
   IV. Reaction at anode: $\text{Zn} \to \text{Zn}^{2+} + 2e^-$
   Choose the correct answer from the options given below:
a) A-II, B-III, C-IV, D-I
b) A-I, B-II, C-III, D-IV
c) A-III, B-I, C-IV, D-II
d) A-IV, B-III, C-I, D-II

4. **[JEE Main 2023]** For lead storage battery pick the correct statements:
   A. During charging of battery, $\text{PbSO}_4$ on anode is converted into $\text{PbO}_2$
   B. During charging of battery, $\text{PbSO}_4$ on cathode is converted into $\text{PbO}_2$
   C. Lead storage battery consists of grid of lead packed with $\text{PbO}_2$ as anode
   D. Lead storage battery has $\sim 38\%$ solution of sulphuric acid as an electrolyte
   Choose the correct answer from the options given below:
a) A, B, D only
b) B, C, D only
c) B, C only
d) B, D only

5. **[JEE Main 2024]** Which of the following statements is **not correct** about rusting of iron?
a) Coating of iron surface by tin prevents rusting, even if the tin coating is peeling off.
b) When pH lies above $9$ or $10$, rusting of iron does not take place.
c) Dissolved acidic oxides $\text{SO}_2, \text{NO}_2$ in water act as catalyst in the process of rusting.
d) Rusting of iron is envisaged as setting up of electrochemical cell on the surface of iron object.

6. **[Practice Question]** Why does a mercury cell provide a nearly constant cell potential of $1.35\text{ V}$ throughout its working life?
a) It uses an acidic electrolyte that maintains constant pH
b) It can be continuously recharged by ambient light
c) Its overall reaction does not involve any ions in solution whose concentration changes
d) It operates using a continuous external supply of $\text{Hg}$ and $\text{O}_2$

7. **[Practice Question]** In a dry cell (Leclanche cell), the moist electrolyte paste packed between the zinc container and $\text{MnO}_2\text{/C}$ mixture consists of:
a) $\text{NH}_4\text{Cl}$ and $\text{ZnCl}_2$
b) $\text{KOH}$ and $\text{ZnO}$
c) $\text{H}_2\text{SO}_4$ and $\text{PbSO}_4$
d) $\text{NaOH}$ and $\text{NaCl}$

8. **[Practice Question]** As a lead storage battery undergoes **discharging**, how do the concentration and density of its $\text{H}_2\text{SO}_4$ electrolyte change?
a) Both increase
b) Both decrease
c) Concentration decreases while density increases
d) Both remain strictly constant

9. **[Practice Question]** A standard $12\text{ V}$ automotive lead storage battery is constructed from $2\text{ V}$ cells arranged as:
a) $6$ cells connected in parallel
b) $4$ cells connected in series
c) $12$ cells connected in parallel
d) $6$ cells connected in series

10. **[Practice Question]** How many grams of $\text{H}_2\text{SO}_4$ ($M = 98\text{ g mol}^{-1}$) are consumed when a lead storage battery delivers $0.5\text{ F}$ of charge during discharge?
a) $49\text{ g}$
b) $98\text{ g}$
c) $24.5\text{ g}$
d) $196\text{ g}$

11. **[Practice Question]** In a rechargeable nickel–cadmium (Ni–Cd) cell, the anode material and electrolyte used are respectively:
a) $\text{Ni}$ and dilute $\text{H}_2\text{SO}_4$
b) $\text{Zn}$ and $\text{NH}_4\text{Cl}$
c) $\text{Cd}$ and aqueous $\text{KOH}$
d) $\text{Pb}$ and concentrated $\text{KOH}$

12. **[Practice Question]** A fuel cell operates on a reaction having $\Delta H^\circ = -300\text{ kJ mol}^{-1}$ and $\Delta G^\circ = -240\text{ kJ mol}^{-1}$. Its maximum theoretical thermodynamic efficiency is:
a) $40\%$
b) $80\%$
c) $60\%$
d) $125\%$

13. **[Practice Question]** What is the chemical composition of rust formed on iron exposed to moist air?
a) $\text{FeO}$
b) $\text{Fe}_3\text{O}_4$
c) $\text{FeCO}_3\cdot\text{Fe(OH)}_2$
d) $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$

14. **[Practice Question]** Which metal is suitable for **sacrificial (cathodic) protection** of underground iron pipelines? ($E^\circ$: $\text{Mg}^{2+}/\text{Mg} = -2.37\text{ V}$, $\text{Fe}^{2+}/\text{Fe} = -0.44\text{ V}$, $\text{Sn}^{2+}/\text{Sn} = -0.14\text{ V}$, $\text{Cu}^{2+}/\text{Cu} = +0.34\text{ V}$, $\text{Ag}^+/\text{Ag} = +0.80\text{ V}$)
a) $\text{Mg}$
b) $\text{Sn}$
c) $\text{Cu}$
d) $\text{Ag}$

15. **[Practice Question]** Which metal is correctly paired with its characteristic atmospheric corrosion product?
a) Copper: $\text{CuSO}_4$ (blue patina)
b) Iron: $\text{FeCO}_3$ (brown rust)
c) Silver: $\text{Ag}_2\text{S}$ (black tarnish)
d) Aluminium: $\text{Al}_2\text{S}_3$ (white rust)

#### Answer Key (Topic 17.3)
1. b
2. b
3. d
4. d
5. a
6. c
7. a
8. b
9. d
10. a
11. c
12. b
13. d
14. a
15. c

#### Step-by-Step Solutions (Topic 17.3)
1. **b:** Statements **A, D, and E** are correct: the $\text{H}_2\text{–O}_2$ fuel cell powered Apollo spacecraft, produces only water (eco-friendly), and is a type of galvanic cell. Statement B is wrong (efficiency is $\sim 70\%$, not $40\%$), and C is wrong (catalysts are Pt or Pd, not Al).
2. **b:** Clocks commonly use dry (Leclanche) cells. At the cathode, $\text{MnO}_2 + \text{NH}_4^+ + e^- \to \text{MnO(OH)} + \text{NH}_3$, reducing Mn from oxidation state **$+4$ to $+3$**.
3. **d:** Leclanche cell anode is $\text{Zn} \to \text{Zn}^{2+} + 2e^-$ (A-IV); Ni–Cd cell is rechargeable (B-III); fuel cell converts energy of combustion into electricity (C-I); mercury cell involves no ions in solution and powers hearing aids (D-II).
4. **d:** Lead storage battery has a Pb anode, a lead grid packed with $\text{PbO}_2$ as cathode (so C is false), and $\sim 38\%$ $\text{H}_2\text{SO}_4$ electrolyte (D is true). During charging, $\text{PbSO}_4$ on the cathode converts back to $\text{PbO}_2$ (B is true), while $\text{PbSO}_4$ on the anode converts back to $\text{Pb}$ (A is false).
5. **a:** Because $E^\circ_{\text{Sn}^{2+}/\text{Sn}} = -0.14\text{ V} > -0.44\text{ V} = E^\circ_{\text{Fe}^{2+}/\text{Fe}}$, tin is *less* reactive than iron. If tin plating peels off, iron becomes the anode and rusts **faster**, not slower! Statements b, c, and d are all true.
6. **c:** The net reaction $\text{Zn(Hg)} + \text{HgO}(s) \to \text{ZnO}(s) + \text{Hg}(l)$ has only pure solids/liquids (no ions in solution), so $Q = 1$ and $E_{\text{cell}} = 1.35\text{ V}$ stays constant throughout discharge.
7. **a:** A Leclanche (dry) cell uses a moist paste of $\text{NH}_4\text{Cl}$ and $\text{ZnCl}_2$. ($\text{KOH}/\text{ZnO}$ is for mercury cells; $\text{H}_2\text{SO}_4$ is for lead storage batteries.)
8. **b:** Net discharge reaction $\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \to 2\text{PbSO}_4 + 2\text{H}_2\text{O}$ consumes $\text{H}_2\text{SO}_4$ and creates water, so both concentration and density decrease.
9. **d:** Voltages add when cells are placed **in series**: $6 \times 2\text{ V} = 12\text{ V}$.
10. **a:** Two moles of $\text{H}_2\text{SO}_4$ are consumed per $2\text{ F}$ of charge ($1\text{ mol}$ per $1\text{ F}$). For $0.5\text{ F}$, $0.5\text{ mol} \times 98\text{ g mol}^{-1} = 49\text{ g}$.
11. **c:** In a Ni–Cd cell, **Cd** serves as the anode, $\text{NiO(OH)}$/$\text{Ni(OH)}_3$ as the cathode, and **aqueous $\text{KOH}$** as the alkaline electrolyte.
12. **b:** Maximum theoretical efficiency $\eta = (\Delta G^\circ / \Delta H^\circ) \times 100\% = (-240 / -300) \times 100\% = 80\%$.
13. **d:** Rust is hydrated ferric oxide, $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$.
14. **a:** Sacrificial protection requires a metal with a more negative $E^\circ_{\text{red}}$ than iron ($-0.44\text{ V}$) so it oxidizes preferentially as the anode. Only **$\text{Mg}$** ($-2.37\text{ V}$) qualifies.
15. **c:** Silver reacts with trace $\text{H}_2\text{S}$ in air to form black **$\text{Ag}_2\text{S}$**. (Copper forms green basic carbonate $\text{CuCO}_3\cdot\text{Cu(OH)}_2$; iron forms $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$.)

---

## Unit-End Practice Set (40 Questions — 20 PYQs & 20 Practice, Zero Overlap)

1. **[JEE Main 2026]** Consider a concentration cell where a metal electrode ($\text{M}$) undergoes redox reaction forming $\text{M}^+$ ($\text{M} \to \text{M}^+ + e^-$). The cation $\text{M}^+$ is present in two different concentrations $c_1$ and $c_2$. Which of the following statements is correct for generating a **positive** cell potential?
a) If $c_1$ is present at cathode, then $c_1 < c_2$.
b) If $c_1$ is present at anode, then $c_1 > c_2$.
c) If $c_1$ is present at cathode, then $c_1 > c_2$.
d) If $c_1$ is present at anode, then $c_1 = c_2$.

2. **[JEE Main 2025]** Given below are two statements:
   $1\text{ M}$ aqueous solutions of each of $\text{Cu(NO}_3)_2$, $\text{AgNO}_3$, $\text{Hg}_2(\text{NO}_3)_2$, and $\text{Mg(NO}_3)_2$ are electrolysed using inert electrodes. Given: $E^\circ_{\text{Ag}^+/\text{Ag}} = +0.80\text{ V}$, $E^\circ_{\text{Hg}_2^{2+}/\text{Hg}} = +0.79\text{ V}$, $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$, and $E^\circ_{\text{Mg}^{2+}/\text{Mg}} = -2.37\text{ V}$.
   Statement (I): With increasing voltage, the sequence of deposition of metals on the cathode will be $\text{Ag}$, $\text{Hg}$ and $\text{Cu}$.
   Statement (II): Magnesium will not be deposited at the cathode; instead oxygen gas will be evolved at the cathode.
   In the light of the above statements, choose the most appropriate answer from the options given below:
a) Both statement I and statement II are incorrect
b) Statement I is correct but statement II is incorrect
c) Both statement I and statement II are correct
d) Statement I is incorrect but statement II is correct

3. **[JEE Main 2025]** For the given cell reaction $\text{Fe}^{2+}(aq) + \text{Ag}^+(aq) \to \text{Fe}^{3+}(aq) + \text{Ag}(s)$, given:
   $\text{Ag}^+ + e^- \to \text{Ag}$, $E^\circ = x\text{ V}$;
   $\text{Fe}^{2+} + 2e^- \to \text{Fe}$, $E^\circ = y\text{ V}$;
   $\text{Fe}^{3+} + 3e^- \to \text{Fe}$, $E^\circ = z\text{ V}$.
   The standard cell potential of the above reaction is:
a) $x + y - z$
b) $x + 2y$
c) $x + 2y - 3z$
d) $y - 2x$

4. **[JEE Main 2025]** The standard reduction potential values of some of the p-block ions are given below. Predict the one with the **strongest oxidising capacity**:
a) $E^\circ_{\text{Pb}^{4+}/\text{Pb}^{2+}} = +1.67\text{ V}$
b) $E^\circ_{\text{Sn}^{4+}/\text{Sn}^{2+}} = +1.15\text{ V}$
c) $E^\circ_{\text{Al}^{3+}/\text{Al}} = -1.66\text{ V}$
d) $E^\circ_{\text{Tl}^{3+}/\text{Tl}} = +1.26\text{ V}$

5. **[JEE Main 2024]** One of the commonly used reference electrodes is the calomel electrode. Under which of the following categories does the calomel electrode come?
a) Oxidation–Reduction electrodes
b) Metal ion–Metal electrodes
c) Gas–Ion electrodes
d) Metal–Insoluble Salt–Anion electrodes

6. **[JEE Main 2024]** For the electrochemical cell $\text{M} \mid \text{M}^{2+} \parallel \text{X} \mid \text{X}^{2-}$, if $E^\circ_{\text{M}^{2+}/\text{M}} = 0.46\text{ V}$ and $E^\circ_{\text{X}/\text{X}^{2-}} = 0.34\text{ V}$, which of the following is correct?
a) $\text{M} + \text{X} \to \text{M}^{2+} + \text{X}^{2-}$ is a spontaneous reaction
b) $E^\circ_{\text{cell}} = 0.80\text{ V}$
c) $E^\circ_{\text{cell}} = -0.80\text{ V}$
d) $\text{M}^{2+} + \text{X}^{2-} \to \text{M} + \text{X}$ is a spontaneous reaction

7. **[JEE Main 2024]** How can an electrochemical cell be converted into an electrolytic cell?
a) Applying an external opposite potential lower than $E^\circ_{\text{cell}}$.
b) Reversing the flow of ions in the salt bridge.
c) Applying an external opposite potential greater than $E^\circ_{\text{cell}}$.
d) Exchanging the electrodes at anode and cathode.

8. **[JEE Main 2024]** The EMF of the cell $\text{Tl} \mid \text{Tl}^+(0.001\text{ M}) \parallel \text{Cu}^{2+}(0.01\text{ M}) \mid \text{Cu}$ is $0.83\text{ V}$ at $298\text{ K}$. It could be increased by:
a) decreasing concentration of both $\text{Tl}^+$ and $\text{Cu}^{2+}$ ions
b) increasing concentration of $\text{Cu}^{2+}$ ions
c) increasing concentration of $\text{Tl}^+$ ions
d) increasing concentration of both $\text{Tl}^+$ and $\text{Cu}^{2+}$ ions

9. **[JEE Main 2024]** The molar conductivity for electrolytes A and B are plotted against $C^{1/2}$ as shown below. Electrolytes A and B respectively are:
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 210" width="420" height="210" role="img" aria-label="Plot of molar conductivity versus root concentration for electrolytes A and B">
  <defs>
    <marker id="u17ue-ax" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="420" height="210" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <line x1="65" y1="175" x2="385" y2="175" stroke="#0f172a" stroke-width="1.8" marker-end="url(#u17ue-ax)"/>
  <line x1="65" y1="175" x2="65" y2="24" stroke="#0f172a" stroke-width="1.8" marker-end="url(#u17ue-ax)"/>
  <text x="225" y="198" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a">C¹/²</text>
  <text x="32" y="100" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#0f172a" transform="rotate(-90 32 100)">Λₘ</text>
  <path d="M 80,34 C 92,98 118,132 175,148 C 235,160 300,164 360,166" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <text x="102" y="54" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#dc2626">A</text>
  <line x1="78" y1="78" x2="360" y2="112" stroke="#2563eb" stroke-width="2.6"/>
  <text x="290" y="96" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#2563eb">B</text>
</svg>
a) A: strong electrolyte ; B: weak electrolyte
b) A: weak electrolyte ; B: weak electrolyte
c) A: weak electrolyte ; B: strong electrolyte
d) A: strong electrolyte ; B: strong electrolyte

10. **[JEE Main 2023]** The standard electrode potential of $\text{M}^+/\text{M}$ in aqueous solution does **not** depend on:
a) Hydration of a gaseous metal ion
b) Sublimation of a solid metal
c) Ionisation of a solid metal atom
d) Ionisation of a gaseous metal atom

11. **[JEE Main 2023]** The product which is **not** obtained during the electrolysis of brine solution is:
a) $\text{H}_2$
b) $\text{HCl}$
c) $\text{NaOH}$
d) $\text{Cl}_2$

12. **[JEE Main 2023]** The reaction $\frac{1}{2}\text{H}_2(g) + \text{AgCl}(s) \rightleftharpoons \text{H}^+(aq) + \text{Cl}^-(aq) + \text{Ag}(s)$ occurs in which of the given galvanic cells?
a) $\text{Pt} \mid \text{H}_2(g) \mid \text{HCl}(\text{soln}) \mid \text{AgCl}(s) \mid \text{Ag}$
b) $\text{Ag} \mid \text{AgCl}(s) \mid \text{KCl}(\text{soln}) \mid \text{AgNO}_3 \mid \text{Ag}$
c) $\text{Pt} \mid \text{H}_2(g) \mid \text{HCl}(\text{soln}) \mid \text{AgNO}_3(\text{soln}) \mid \text{Ag}$
d) $\text{Pt} \mid \text{H}_2(g) \mid \text{KCl}(\text{soln}) \mid \text{AgCl}(s) \mid \text{Ag}$

13. **[JEE Main 2021]** The standard electrode potential of $\text{M}^{2+}/\text{M}$ of $3d$-series elements shows a **positive** value for:
a) $\text{Zn}$
b) $\text{Co}$
c) $\text{Fe}$
d) $\text{Cu}$

14. **[JEE Main 2024]** Reduction potentials of three ions are given below:
   $E^\circ(\text{ClO}_4^-) = 1.19\text{ V}$, $E^\circ(\text{IO}_4^-) = 1.65\text{ V}$, $E^\circ(\text{BrO}_4^-) = 1.74\text{ V}$.
   The correct order of their **oxidising power** is:
a) $\text{ClO}_4^- > \text{IO}_4^- > \text{BrO}_4^-$
b) $\text{BrO}_4^- > \text{IO}_4^- > \text{ClO}_4^-$
c) $\text{BrO}_4^- > \text{ClO}_4^- > \text{IO}_4^-$
d) $\text{IO}_4^- > \text{BrO}_4^- > \text{ClO}_4^-$

15. **[JEE Main 2024]** The metals that are employed in the battery industries are:
   A. $\text{Fe}$  |  B. $\text{Mn}$  |  C. $\text{Ni}$  |  D. $\text{Cr}$  |  E. $\text{Cd}$
   Choose the correct answer from the options given below:
a) B, C and E only
b) A, B, C, D and E
c) A, B, C and D only
d) B, D and E only

16. **[JEE Main 2024]** Identify the factor from the following that does **not** affect the electrolytic conductance of a solution:
a) The nature of the electrolyte added.
b) The nature of the electrode used.
c) Concentration of the electrolyte.
d) The nature of solvent used.

17. **[AMUEEE/JEE Pattern Practice]** A steady current of $1.93\text{ A}$ is passed through molten $\text{MgCl}_2$ for $1000\text{ s}$. What mass of magnesium is deposited at the cathode? ($\text{Mg} = 24\text{ g mol}^{-1}$, $F = 96500\text{ C mol}^{-1}$)
a) $0.12\text{ g}$
b) $0.48\text{ g}$
c) $0.24\text{ g}$
d) $0.96\text{ g}$

18. **[AMUEEE/JEE Pattern Practice]** The molar conductivity of $0.01\text{ M}$ aqueous $\text{CH}_3\text{COOH}$ is $19.5\text{ S cm}^2\text{ mol}^{-1}$. If $\Lambda_m^\circ(\text{CH}_3\text{COOH}) = 390\text{ S cm}^2\text{ mol}^{-1}$, its degree of dissociation ($\alpha$) and approximate dissociation constant ($K_a$, assuming $1 - \alpha \approx 1$) are:
a) $\alpha = 0.05$, $K_a = 2.5 \times 10^{-5}\text{ mol L}^{-1}$
b) $\alpha = 0.05$, $K_a = 5.0 \times 10^{-5}\text{ mol L}^{-1}$
c) $\alpha = 0.50$, $K_a = 2.5 \times 10^{-3}\text{ mol L}^{-1}$
d) $\alpha = 0.02$, $K_a = 4.0 \times 10^{-6}\text{ mol L}^{-1}$

19. **[AMUEEE/JEE Pattern Practice]** A galvanic cell involving $n = 2$ electrons transferred has $E^\circ_{\text{cell}} = +0.591\text{ V}$ at $298\text{ K}$. What is the equilibrium constant $K_c$ of the cell reaction?
a) $10^5$
b) $10^{10}$
c) $10^{15}$
d) $10^{20}$

20. **[AMUEEE/JEE Pattern Practice]** During the **discharging** of a lead storage battery, the half-reaction taking place at the **cathode** is:
a) $\text{Pb}(s) + \text{SO}_4^{2-}(aq) \to \text{PbSO}_4(s) + 2e^-$
b) $\text{PbO}_2(s) + \text{SO}_4^{2-}(aq) + 4\text{H}^+(aq) + 2e^- \to \text{PbSO}_4(s) + 2\text{H}_2\text{O}(l)$
c) $\text{PbSO}_4(s) + 2e^- \to \text{Pb}(s) + \text{SO}_4^{2-}(aq)$
d) $\text{PbSO}_4(s) + 2\text{H}_2\text{O}(l) \to \text{PbO}_2(s) + \text{SO}_4^{2-}(aq) + 4\text{H}^+(aq) + 2e^-$

21. **[Practice Question]** One SI unit of molar conductivity ($1\text{ S m}^2\text{ mol}^{-1}$) is equal to:
a) $10^2\text{ S cm}^2\text{ mol}^{-1}$
b) $10^4\text{ S cm}^2\text{ mol}^{-1}$
c) $10^{-4}\text{ S cm}^2\text{ mol}^{-1}$
d) $10^3\text{ S cm}^2\text{ mol}^{-1}$

22. **[Practice Question]** A conductivity cell having cell constant $1.2\text{ cm}^{-1}$ holds a $0.1\text{ M}$ electrolyte solution with measured conductance $2.0 \times 10^{-3}\text{ S}$. Its specific conductivity ($\kappa$) is:
a) $1.67 \times 10^{-3}\text{ S cm}^{-1}$
b) $2.4 \times 10^{-2}\text{ S cm}^{-1}$
c) $2.4 \times 10^{-3}\text{ S cm}^{-1}$
d) $6.0 \times 10^{-4}\text{ S cm}^{-1}$

23. **[Practice Question]** Using Kohlrausch's law, $\Lambda_m^\circ(\text{NH}_4\text{OH})$ is equal to:
a) $\Lambda_m^\circ(\text{NH}_4\text{Cl}) + \Lambda_m^\circ(\text{NaOH}) - \Lambda_m^\circ(\text{NaCl})$
b) $\Lambda_m^\circ(\text{NH}_4\text{Cl}) + \Lambda_m^\circ(\text{NaCl}) - \Lambda_m^\circ(\text{NaOH})$
c) $\Lambda_m^\circ(\text{NaOH}) + \Lambda_m^\circ(\text{NaCl}) - \Lambda_m^\circ(\text{NH}_4\text{Cl})$
d) $\Lambda_m^\circ(\text{NH}_4\text{Cl}) + \Lambda_m^\circ(\text{HCl}) - \Lambda_m^\circ(\text{NaCl})$

24. **[Practice Question]** If limiting molar ionic conductivities are $\lambda^\circ_{\text{Ca}^{2+}} = 119\text{ S cm}^2\text{ mol}^{-1}$ and $\lambda^\circ_{\text{Cl}^-} = 76\text{ S cm}^2\text{ mol}^{-1}$, then $\Lambda_m^\circ(\text{CaCl}_2)$ is:
a) $195\text{ S cm}^2\text{ mol}^{-1}$
b) $314\text{ S cm}^2\text{ mol}^{-1}$
c) $135.5\text{ S cm}^2\text{ mol}^{-1}$
d) $271\text{ S cm}^2\text{ mol}^{-1}$

25. **[Practice Question]** Solutions of $\text{AgNO}_3$ and $\text{CuSO}_4$ are connected in series. If $10.8\text{ g}$ of silver ($\text{Ag} = 108$) is deposited in the first cell, what mass of copper ($\text{Cu} = 63.5$) is deposited in the second cell?
a) $6.35\text{ g}$
b) $3.175\text{ g}$
c) $1.588\text{ g}$
d) $12.7\text{ g}$

26. **[Practice Question]** What volume of $\text{O}_2(g)$ at STP ($22.4\text{ L mol}^{-1}$) is liberated at the anode when $2\text{ F}$ of charge passes through dilute $\text{H}_2\text{SO}_4$?
a) $11.2\text{ L}$
b) $5.6\text{ L}$
c) $22.4\text{ L}$
d) $44.8\text{ L}$

27. **[Practice Question]** A current of $9.65\text{ A}$ passes through $\text{AgNO}_3(aq)$ for $200\text{ s}$ with $75\%$ current efficiency. The mass of silver deposited is ($\text{Ag} = 108$, $F = 96500\text{ C mol}^{-1}$):
a) $2.16\text{ g}$
b) $0.81\text{ g}$
c) $1.62\text{ g}$
d) $1.08\text{ g}$

28. **[Practice Question]** During electrolysis of aqueous $\text{CuSO}_4$ using **active copper electrodes**, which observation is correct?
a) Oxygen evolves at the anode and the blue color fades
b) Hydrogen evolves at the cathode and solution becomes alkaline
c) Copper deposits on both electrodes
d) Copper dissolves from the anode and the blue color intensity stays unchanged

29. **[Practice Question]** During electrolysis of very **concentrated cold $\text{H}_2\text{SO}_4$** using inert platinum electrodes, the principal product formed at the anode is:
a) $\text{H}_2\text{S}_2\text{O}_8$
b) $\text{SO}_2$
c) $\text{H}_2\text{S}$
d) $\text{H}_2$

30. **[Practice Question]** In the Daniell cell $\text{Zn} \mid \text{ZnSO}_4(aq) \parallel \text{CuSO}_4(aq) \mid \text{Cu}$ equipped with a $\text{KNO}_3$ salt bridge, the ions in the salt bridge migrate as:
a) Both $\text{K}^+$ and $\text{NO}_3^-$ move toward $\text{ZnSO}_4$
b) $\text{K}^+$ moves toward $\text{CuSO}_4$ and $\text{NO}_3^-$ moves toward $\text{ZnSO}_4$
c) $\text{K}^+$ moves toward $\text{ZnSO}_4$ and $\text{NO}_3^-$ moves toward $\text{CuSO}_4$
d) Salt bridge ions remain completely stationary

31. **[Practice Question]** A Daniell cell ($E^\circ_{\text{cell}} = 1.10\text{ V}$) is connected to an external opposing DC source of $E_{\text{ext}} = 1.50\text{ V}$. Which statement holds?
a) Electrons flow from $\text{Zn}$ to $\text{Cu}$ and $\text{Zn}$ dissolves
b) Current stops completely ($I = 0$)
c) Electrons flow from $\text{Cu}$ to $\text{Zn}$, $\text{Cu}$ dissolves, and $\text{Zn}$ deposits
d) Cell potential rises to $2.60\text{ V}$

32. **[Practice Question]** For the Standard Hydrogen Electrode (SHE) with $1\text{ M H}^+$ and $1\text{ bar }\text{H}_2(g)$, its standard electrode potential $E^\circ$ is defined as:
a) $0.00\text{ V}$ only at $273\text{ K}$
b) $+1.00\text{ V}$ at $298\text{ K}$
c) $0.00\text{ V}$ only at $298\text{ K}$
d) $0.00\text{ V}$ at all temperatures

33. **[Practice Question]** For the cell reaction $\text{Zn}(s) + 2\text{H}^+(aq) \to \text{Zn}^{2+}(aq) + \text{H}_2(g)$, increasing $[\text{H}^+]$ while keeping $[\text{Zn}^{2+}]$ and $p_{\text{H}_2}$ constant will cause $E_{\text{cell}}$ to:
a) Increase
b) Decrease
c) Remain unchanged
d) Become zero immediately

34. **[Practice Question]** Calculate $E_{\text{cell}}$ at $298\text{ K}$ for the concentration cell $\text{Cu}(s) \mid \text{Cu}^{2+}(0.001\text{ M}) \parallel \text{Cu}^{2+}(0.1\text{ M}) \mid \text{Cu}(s)$:
a) $+0.1182\text{ V}$
b) $+0.0591\text{ V}$
c) $-0.0591\text{ V}$
d) $0.000\text{ V}$

35. **[Practice Question]** Given $E^\circ_{\text{Fe}^{3+}/\text{Fe}^{2+}} = +0.77\text{ V}$ and $E^\circ_{\text{Fe}^{2+}/\text{Fe}} = -0.44\text{ V}$, the value of $E^\circ_{\text{Fe}^{3+}/\text{Fe}}$ is:
a) $+0.33\text{ V}$
b) $-0.11\text{ V}$
c) $-0.037\text{ V}$
d) $+1.21\text{ V}$

36. **[Practice Question]** For any electrochemical cell reaction to proceed **spontaneously** as written, the thermodynamic requirement is:
a) $\Delta G < 0$ and $E_{\text{cell}} > 0$
b) $\Delta G > 0$ and $E_{\text{cell}} > 0$
c) $\Delta G < 0$ and $E_{\text{cell}} < 0$
d) $\Delta G = 0$ and $E_{\text{cell}} > 0$

37. **[Practice Question]** In a dry cell (Leclanche cell), the ammonia gas produced at the cathode is trapped by $\text{Zn}^{2+}$ ions to form which complex ion?
a) $[\text{Zn(OH)}_4]^{2-}$
b) $[\text{ZnCl}_4]^{2-}$
c) $[\text{Zn(NH}_3)_6]^{2+}$
d) $[\text{Zn(NH}_3)_4]^{2+}$

38. **[Practice Question]** In a $\text{H}_2\text{–O}_2$ fuel cell ($2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$), what mass of water ($\text{H}_2\text{O} = 18\text{ g mol}^{-1}$) is generated when $2\text{ F}$ of electricity are drawn?
a) $9\text{ g}$
b) $18\text{ g}$
c) $36\text{ g}$
d) $72\text{ g}$

39. **[Practice Question]** Anti-rust solutions such as alkaline phosphates and alkaline chromates prevent rusting of iron primarily because they:
a) Lower the pH to strongly acidic values
b) Act as oxidizing agents that convert iron into $\text{Fe}_2\text{O}_3$
c) Remove $\text{H}^+$ ions (raising pH) and deposit a thin insoluble protective film on iron
d) Release hydrogen gas to displace atmospheric nitrogen

40. **[Practice Question]** Why does a galvanized iron sheet remain protected from rusting even when a small scratch exposes bare iron?
a) $\text{Zn}$ has a more negative $E^\circ_{\text{red}}$ than $\text{Fe}$, so $\text{Zn}$ acts as the anode and corrodes first
b) $\text{Zn}$ has a more positive $E^\circ_{\text{red}}$ than $\text{Fe}$, so $\text{Zn}$ forces $\text{Fe}$ to reduce oxygen
c) $\text{Zn}$ is completely unreactive toward oxygen and water
d) $\text{Zn}$ melts and seals the scratch spontaneously

### Answer Key (Unit-End Practice Set)
1. c
2. b
3. c
4. a
5. d
6. d
7. c
8. b
9. c
10. c
11. b
12. a
13. d
14. b
15. a
16. b
17. c
18. a
19. d
20. b
21. b
22. c
23. a
24. d
25. b
26. a
27. c
28. d
29. a
30. b
31. c
32. d
33. a
34. b
35. c
36. a
37. d
38. b
39. c
40. a

### Detailed Explanations (Unit-End Practice Set)
1. **c:** For a concentration cell ($E^\circ_{\text{cell}} = 0$) with $n = 1$, $E_{\text{cell}} = -\frac{0.0591}{1}\log\frac{c_{\text{anode}}}{c_{\text{cathode}}}$. Thus $E_{\text{cell}} > 0$ only when $c_{\text{cathode}} > c_{\text{anode}}$, i.e., if $c_1$ is at the cathode, $c_1 > c_2$.
2. **b:** Higher SRP reduces first at the cathode: $\text{Ag}^+$ ($+0.80\text{ V}$) $\to \text{Hg}_2^{2+}$ ($+0.79\text{ V}$) $\to \text{Cu}^{2+}$ ($+0.34\text{ V}$), so Statement I is correct. For $\text{Mg}^{2+}$ ($-2.37\text{ V}$), water reduces instead giving **$\text{H}_2(g)$** (not $\text{O}_2$) at the cathode, so Statement II is incorrect.
3. **c:** Use $\Delta G^\circ = -nFE^\circ$: (1) $\Delta G_1^\circ = -xF$, (2) $\Delta G_2^\circ = -2yF$, (3) $\Delta G_3^\circ = -3zF$. Target reaction $= (1) + (2) - (3)$ with $n = 1$: $-E^\circ F = -xF - 2yF + 3zF \implies E^\circ = x + 2y - 3z$.
4. **a:** Oxidising capacity increases with higher (more positive) standard reduction potential. $\text{Pb}^{4+}/\text{Pb}^{2+}$ ($+1.67\text{ V}$) is the highest among the choices.
5. **d:** The calomel electrode ($\text{Hg}(l) \mid \text{Hg}_2\text{Cl}_2(s) \mid \text{Cl}^-(aq)$) is a metal–insoluble salt–anion electrode.
6. **d:** $E^\circ_{\text{cell}} = E^\circ_R - E^\circ_L = E^\circ_{\text{X}/\text{X}^{2-}} - E^\circ_{\text{M}^{2+}/\text{M}} = 0.34 - 0.46 = -0.12\text{ V} < 0$. Because the forward reaction is non-spontaneous, the **reverse reaction** $\text{M}^{2+} + \text{X}^{2-} \to \text{M} + \text{X}$ is spontaneous.
7. **c:** Applying an external opposing potential strictly greater than $E^\circ_{\text{cell}}$ reverses electron flow and drives the non-spontaneous reverse reaction (electrolytic mode).
8. **b:** Overall reaction: $2\text{Tl}(s) + \text{Cu}^{2+}(aq) \to 2\text{Tl}^+(aq) + \text{Cu}(s)$. From $E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{2}\log\frac{[\text{Tl}^+]^2}{[\text{Cu}^{2+}]}$, increasing reactant $[\text{Cu}^{2+}]$ decreases $Q$ and increases $E_{\text{cell}}$.
9. **c:** Curve A climbs steeply near $C = 0$ (characteristic of a **weak electrolyte** whose $\alpha$ rises sharply on dilution). Line B is linear with gentle negative slope (characteristic of a **strong electrolyte**, Debye–Hückel–Onsager behavior).
10. **c:** The Born–Haber cycle for $M(s) \to M^+(aq) + e^-$ involves sublimation of solid metal, **ionisation of a gaseous metal atom** (not a solid atom), and hydration of the gaseous ion.
11. **b:** Electrolysis of aqueous NaCl (brine) yields $\text{Cl}_2(g)$ at the anode, $\text{H}_2(g)$ at the cathode, and $\text{NaOH}(aq)$ in solution. **$\text{HCl}$** is never formed.
12. **a:** Anode (left): $\frac{1}{2}\text{H}_2(g) \to \text{H}^+(aq) + e^-$. Cathode (right): $\text{AgCl}(s) + e^- \to \text{Ag}(s) + \text{Cl}^-(aq)$. Using $\text{HCl}$ supplies both $\text{H}^+$ and $\text{Cl}^-$, giving $\text{Pt} \mid \text{H}_2(g) \mid \text{HCl}(\text{soln}) \mid \text{AgCl}(s) \mid \text{Ag}$.
13. **d:** Copper ($E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$) is the only $3d$-series element with a positive $M^{2+}/M$ standard reduction potential (high atomization + ionization enthalpy outweighs hydration).
14. **b:** Higher SRP means stronger oxidising power: $+1.74\text{ V} > +1.65\text{ V} > +1.19\text{ V}$, giving $\text{BrO}_4^- > \text{IO}_4^- > \text{ClO}_4^-$.
15. **a:** **$\text{Mn}$** (as $\text{MnO}_2$ in dry cells), **$\text{Ni}$**, and **$\text{Cd}$** (in Ni–Cd rechargeable batteries) are widely used in battery industries.
16. **b:** Electrolytic conductance depends on electrolyte nature, concentration, temperature, and solvent nature/viscosity — **not** on the nature of the electrode material.
17. **c:** $Q = It = 1.93 \times 1000 = 1930\text{ C} = 0.02\text{ F}$. For $\text{Mg}^{2+} + 2e^- \to \text{Mg}$ ($n = 2$), moles of $\text{Mg} = 0.02/2 = 0.01\text{ mol}$, so mass $= 0.01 \times 24 = 0.24\text{ g}$.
18. **a:** $\alpha = \Lambda_m / \Lambda_m^\circ = 19.5 / 390 = 0.05$. With $1 - \alpha \approx 1$, $K_a \approx c\alpha^2 = 0.01 \times (0.05)^2 = 2.5 \times 10^{-5}\text{ mol L}^{-1}$.
19. **d:** $\log_{10} K_c = \frac{n E^\circ_{\text{cell}}}{0.0591} = \frac{2 \times 0.591}{0.0591} = 20 \implies K_c = 10^{20}$.
20. **b:** During discharging of a lead storage battery, reduction occurs at the $\text{PbO}_2$ cathode: $\text{PbO}_2 + \text{SO}_4^{2-} + 4\text{H}^+ + 2e^- \to \text{PbSO}_4 + 2\text{H}_2\text{O}$.
21. **b:** Since $1\text{ m}^2 = (100\text{ cm})^2 = 10^4\text{ cm}^2$, $1\text{ S m}^2\text{ mol}^{-1} = 10^4\text{ S cm}^2\text{ mol}^{-1}$.
22. **c:** $\kappa = G \times G^* = (2.0 \times 10^{-3}\text{ S})(1.2\text{ cm}^{-1}) = 2.4 \times 10^{-3}\text{ S cm}^{-1}$.
23. **a:** Adding $\lambda^\circ_{\text{NH}_4^+} + \lambda^\circ_{\text{Cl}^-}$ and $\lambda^\circ_{\text{Na}^+} + \lambda^\circ_{\text{OH}^-}$ and subtracting $\lambda^\circ_{\text{Na}^+} + \lambda^\circ_{\text{Cl}^-}$ leaves $\lambda^\circ_{\text{NH}_4^+} + \lambda^\circ_{\text{OH}^-} = \Lambda_m^\circ(\text{NH}_4\text{OH})$.
24. **d:** By Kohlrausch's law, $\Lambda_m^\circ(\text{CaCl}_2) = \lambda^\circ_{\text{Ca}^{2+}} + 2\lambda^\circ_{\text{Cl}^-} = 119 + 2(76) = 271\text{ S cm}^2\text{ mol}^{-1}$.
25. **b:** Moles of $\text{Ag} = 10.8/108 = 0.1\text{ mol} = 0.1\text{ F}$. With the same charge, moles of $\text{Cu}$ ($n = 2$) $= 0.1/2 = 0.05\text{ mol}$, mass $= 0.05 \times 63.5 = 3.175\text{ g}$.
26. **a:** From $2\text{H}_2\text{O} \to \text{O}_2 + 4\text{H}^+ + 4e^-$, $4\text{ F}$ yields $1\text{ mol }\text{O}_2$ ($22.4\text{ L}$ at STP). Thus $2\text{ F}$ yields $0.5\text{ mol} = 11.2\text{ L}$.
27. **c:** Total charge $= 9.65 \times 200 = 1930\text{ C} = 0.02\text{ F}$. Effective charge at $75\%$ efficiency $= 0.02 \times 0.75 = 0.015\text{ F}$. Mass of $\text{Ag}$ ($n = 1$) $= 0.015 \times 108 = 1.62\text{ g}$.
28. **d:** Active Cu anode dissolves ($\text{Cu} \to \text{Cu}^{2+} + 2e^-$) at the exact rate $\text{Cu}^{2+}$ plates onto the cathode, so $[\text{Cu}^{2+}]$ and the blue color intensity stay constant.
29. **a:** In very concentrated cold $\text{H}_2\text{SO}_4$, sulphate oxidation dominates at the anode: $2\text{SO}_4^{2-} \to \text{S}_2\text{O}_8^{2-} + 2e^-$, producing peroxodisulphuric acid ($\text{H}_2\text{S}_2\text{O}_8$).
30. **b:** $\text{Zn}^{2+}$ accumulates in the anode beaker, attracting anions ($\text{NO}_3^-$); $\text{Cu}^{2+}$ is depleted in the cathode beaker, attracting cations ($\text{K}^+$) to preserve electrical neutrality.
31. **c:** Since $E_{\text{ext}} = 1.50\text{ V} > 1.10\text{ V}$, the Daniell cell flips into electrolytic mode: electrons reverse flow from $\text{Cu}$ to $\text{Zn}$, $\text{Cu}$ oxidizes/dissolves, and $\text{Zn}$ deposits.
32. **d:** By IUPAC convention, the Standard Hydrogen Electrode is assigned $E^\circ = 0.00\text{ V}$ at **all temperatures**.
33. **a:** Here $Q = \frac{[\text{Zn}^{2+}]p_{\text{H}_2}}{[\text{H}^+]^2}$. Increasing $[\text{H}^+]$ reduces $Q$, so $E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{2}\log Q$ **increases**.
34. **b:** $E_{\text{cell}} = +\frac{0.0591}{2}\log\frac{c_{\text{cathode}}}{c_{\text{anode}}} = 0.02955 \times \log\frac{0.1}{0.001} = 0.02955 \times 2 = +0.0591\text{ V}$.
35. **c:** $\Delta G_3^\circ = \Delta G_1^\circ + \Delta G_2^\circ \implies -3FE_3^\circ = -1(0.77)F - 2(-0.44)F = +0.11F \implies E_3^\circ = -0.11/3 \approx -0.037\text{ V}$.
36. **a:** From $\Delta G = -nFE_{\text{cell}}$, spontaneity requires $\Delta G < 0$, which is equivalent to $E_{\text{cell}} > 0$.
37. **d:** $\text{NH}_3$ produced at the cathode coordinates with $\text{Zn}^{2+}$ ions from $\text{ZnCl}_2$/anode to form the complex $[\text{Zn(NH}_3)_4]^{2+}$.
38. **b:** $2\text{H}_2 + \text{O}_2 \to 2\text{H}_2\text{O}$ transfers $n = 4\text{ F}$ to form $2\text{ mol }\text{H}_2\text{O}$. Therefore $2\text{ F}$ produces $1\text{ mol }\text{H}_2\text{O} = 18\text{ g}$.
39. **c:** Alkaline phosphates and chromates keep the surface alkaline (removing $\text{H}^+$ needed for oxygen reduction) and form a thin insoluble passive protective film (e.g., $\text{FePO}_4$).
40. **a:** Because $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V} < -0.44\text{ V} = E^\circ_{\text{Fe}^{2+}/\text{Fe}}$, $\text{Zn}$ becomes the sacrificial anode at any scratch and oxidizes instead of iron.
