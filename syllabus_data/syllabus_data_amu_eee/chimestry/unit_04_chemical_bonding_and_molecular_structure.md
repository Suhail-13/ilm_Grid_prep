# Unit 04: Chemical Bonding and Molecular Structure (Class 11)

## Complete List of AMUEEE Topics

- **Topic 4.1:** Valence Electrons, Ionic and Covalent Bonds, Lewis Structures, Bond Parameters and Polarity (octet rule and its exceptions, ionic vs covalent bonding, lattice enthalpy, formal charge, bond length, bond angle, bond enthalpy, bond order, dipole moment, and Fajan's rules)
- **Topic 4.2:** Valence Bond Theory, Resonance, VSEPR Theory and Hybridization ($\sigma$ and $\pi$ orbital overlap, resonance and fractional bond order, VSEPR electron-pair repulsion and shapes, $sp$, $sp^2$, $sp^3$, $sp^3d$, $sp^3d^2$, and $sp^3d^3$ hybridization and molecular geometries)
- **Topic 4.3:** Molecular Orbital Theory (MOT) and Hydrogen Bonding (qualitative LCAO, bonding vs antibonding molecular orbitals, MO filling order for $\le 14$ vs $> 14$ electrons, bond order and magnetic behavior of $\text{B}_2, \text{C}_2, \text{N}_2, \text{O}_2$ and their ions, intermolecular and intramolecular hydrogen bonding and physical property effects)

---

## Topic 4.1: Valence Electrons, Ionic and Covalent Bonds, Lewis Structures, Bond Parameters and Polarity

### Concept Mastery (Ground-Zero to AMUEEE/JEE)

#### Ground-Zero Foundation

Start from absolute zero — imagine you have never studied chemistry before. Every piece of matter around you (water, salt, air, sugar, your own bones) is built from tiny balls called **atoms**. Each atom has a heavy positive center (the **nucleus**) surrounded by layers (shells) of ultra-light negative particles called **electrons**.

- **Valence electrons** are simply the electrons sitting in the **outermost shell** of an atom. Why do only the outermost electrons care about bonding? Because when two atoms walk up to each other, their outer skins touch first — the inner electrons stay buried deep inside, protected near the nucleus.
  - Sodium ($\text{Na}$, atomic number $11$): shells hold $2, 8, 1$ electrons → **$1$ valence electron**.
  - Chlorine ($\text{Cl}$, atomic number $17$): shells hold $2, 8, 7$ electrons → **$7$ valence electrons**.
  - Oxygen ($\text{O}$, atomic number $8$): shells hold $2, 6$ electrons → **$6$ valence electrons**.
  - Nitrogen ($\text{N}$, atomic number $7$): shells hold $2, 5$ electrons → **$5$ valence electrons**.
  - Carbon ($\text{C}$, atomic number $6$): shells hold $2, 4$ electrons → **$4$ valence electrons**.
  - Hydrogen ($\text{H}$, atomic number $1$): shell holds $1$ electron → **$1$ valence electron**.
- **Why do atoms bond at all?** On their own, most atoms feel energetically restless and incomplete. Noble gases like helium ($\text{He}$: $2$), neon ($\text{Ne}$: $2, 8$), and argon ($\text{Ar}$: $2, 8, 8$) are super calm and rarely react because their outermost shell is **full** ($8$ electrons, or $2$ for helium). Atoms form **chemical bonds** — strong glues holding atoms together — to reach a lower-energy, stable noble-gas arrangement.
- **Octet rule (and duplet rule):** Most main-group atoms try to finish with **$8$ valence electrons** (**octet**), while tiny atoms like $\text{H}$, $\text{Li}$, and $\text{Be}$ aim for **$2$ electrons** (**duplet**) like helium.
- **Two basic ways atoms achieve stability:**
  1. **Stealing/Giving (Ionic bond):** One atom (usually a metal with $1, 2,$ or $3$ spare outer electrons) **completely gives away** electrons to another atom (usually a non-metal needing $1, 2,$ or $3$ electrons). The giver becomes a positive ion (**cation**, like $\text{Na}^+$), the taker becomes a negative ion (**anion**, like $\text{Cl}^-$), and opposite electrical charges snap them together like magnets.
  2. **Sharing (Covalent bond):** Two non-metal atoms both want more electrons and neither wants to give them up, so they **share pairs of electrons** between them. Each shared pair ($2$ electrons) is **one covalent bond**, drawn as a single dash (`-`). Two shared pairs make a double bond (`=`); three shared pairs make a triple bond (`≡`).
- **Bond pair vs Lone pair:** Inside a molecule, a pair of electrons shared between two atoms is called a **bond pair (bp)**. A pair of valence electrons sitting on just one atom (not shared) is called a **lone pair (lp)**. Lone pairs do not connect atoms, yet they take up space and strongly influence shape, reactivity, and polarity.
- **Electronegativity (EN):** Think of electronegativity as an atom's **tug-of-war strength** for a shared pair of electrons. Fluorine ($\text{F}$, $\text{EN} = 4.0$) is the strongest puller in the periodic table, followed by oxygen ($\text{O}$, $3.44$), nitrogen ($\text{N}$, $3.04$), and chlorine ($\text{Cl}$, $3.16$). When two different atoms share electrons, the stronger puller drags the negative electron cloud slightly closer to itself, creating a tiny partial negative charge ($\delta^-$) on it and a partial positive charge ($\delta^+$) on the weaker atom. That makes the bond **polar**.

<svg id="u04t1-bond-polarity" viewBox="0 0 880 320" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of ionic electron transfer, nonpolar covalent sharing, and polar covalent bond with dipole arrow">
  <defs>
    <marker id="u04t1-arr-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
    <marker id="u04t1-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
    <linearGradient id="u04t1-hcl-cloud" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#dbeafe" stop-opacity="0.85"/>
      <stop offset="45%" stop-color="#c4b5fd" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#fecaca" stop-opacity="0.92"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="876" height="316" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <text x="440" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#0f172a">How Atoms Bond: Transfer (Ionic) vs Sharing (Covalent) vs Unequal Pull (Polar)</text>

  <!-- Panel 1: Ionic Bond -->
  <rect x="18" y="44" width="268" height="258" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="18" y="44" width="268" height="32" rx="10" fill="#fff7ed"/>
  <text x="152" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#c2410c">1. Ionic Bond (Electron Transfer)</text>

  <circle cx="76" cy="140" r="30" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="76" y="145" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#1d4ed8">Na</text>
  <circle cx="106" cy="140" r="6" fill="#ea580c"/>
  <text x="76" y="185" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#475569">2, 8, 1 (1 val e&#x207B;)</text>

  <circle cx="216" cy="140" r="34" fill="#ecfdf5" stroke="#059669" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="216" y="145" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#047857">Cl</text>
  <circle cx="216" cy="106" r="4.5" fill="#059669"/>
  <circle cx="241" cy="117" r="4.5" fill="#059669"/>
  <circle cx="250" cy="140" r="4.5" fill="#059669"/>
  <circle cx="241" cy="163" r="4.5" fill="#059669"/>
  <circle cx="216" cy="174" r="4.5" fill="#059669"/>
  <circle cx="191" cy="163" r="4.5" fill="#059669"/>
  <circle cx="191" cy="117" r="4.5" fill="#059669"/>
  <text x="216" y="189" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#475569">2, 8, 7 (7 val e&#x207B;)</text>

  <path d="M 108 131 Q 145 88 180 128" fill="none" stroke="#ea580c" stroke-width="2.5" marker-end="url(#u04t1-arr-orange)"/>
  <text x="144" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#c2410c">1 e&#x207B; moves</text>

  <line x1="36" y1="205" x2="268" y2="205" stroke="#e2e8f0" stroke-width="1"/>
  <circle cx="96" cy="246" r="21" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <text x="96" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#1e3a8a">Na&#x207A;</text>
  <circle cx="192" cy="246" r="30" fill="#d1fae5" stroke="#047857" stroke-width="2"/>
  <text x="192" y="251" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#065f46">Cl&#x207B;</text>
  <line x1="121" y1="246" x2="158" y2="246" stroke="#64748b" stroke-width="1.8" stroke-dasharray="3 3"/>
  <text x="140" y="240" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">attracts</text>
  <text x="152" y="291" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#334155">Electrostatic attraction (NaCl)</text>

  <!-- Panel 2: Nonpolar Covalent -->
  <rect x="306" y="44" width="268" height="258" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="306" y="44" width="268" height="32" rx="10" fill="#eff6ff"/>
  <text x="440" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#1d4ed8">2. Nonpolar Covalent (Equal Share)</text>

  <circle cx="406" cy="148" r="46" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2"/>
  <circle cx="474" cy="148" r="46" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2"/>
  <text x="386" y="153" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#1e3a8a">H</text>
  <text x="494" y="153" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#1e3a8a">H</text>
  <circle cx="440" cy="138" r="6" fill="#1d4ed8"/>
  <circle cx="440" cy="158" r="6" fill="#0ea5e9"/>
  <text x="440" y="114" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">shared pair</text>

  <text x="440" y="228" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#0f172a">H &#x2014; H</text>
  <text x="440" y="252" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" fill="#475569">&#x0394;EN = 2.1 &#x2212; 2.1 = 0</text>
  <text x="440" y="272" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">&#x03BC; = 0 D (Symmetric cloud)</text>
  <text x="440" y="291" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155">Both atoms pull equally</text>

  <!-- Panel 3: Polar Covalent + Dipole -->
  <rect x="594" y="44" width="268" height="258" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="594" y="44" width="268" height="32" rx="10" fill="#f5f3ff"/>
  <text x="728" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#6d28d9">3. Polar Covalent &amp; Dipole Arrow</text>

  <path d="M 628 148 C 628 118, 675 110, 718 100 C 782 86, 826 108, 826 148 C 826 188, 782 210, 718 196 C 675 186, 628 178, 628 148 Z" fill="url(#u04t1-hcl-cloud)" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="658" y="153" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#1d4ed8">H</text>
  <text x="772" y="153" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#991b1b">Cl</text>
  <circle cx="718" cy="139" r="5" fill="#7c3aed"/>
  <circle cx="718" cy="157" r="5" fill="#7c3aed"/>
  <text x="658" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#2563eb">&#x03B4;&#x207A;</text>
  <text x="772" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#dc2626">&#x03B4;&#x207B;</text>

  <!-- Crossed-tail dipole arrow -->
  <line x1="654" y1="224" x2="778" y2="224" stroke="#7c3aed" stroke-width="2.8" marker-end="url(#u04t1-arr-purple)"/>
  <line x1="668" y1="214" x2="668" y2="234" stroke="#7c3aed" stroke-width="2.8"/>
  <text x="718" y="213" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#6d28d9">Dipole arrow (+ tail to &#x03B4;&#x207B;)</text>

  <text x="728" y="253" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" fill="#475569">EN(H) = 2.1, EN(Cl) = 3.16</text>
  <text x="728" y="272" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#6d28d9">&#x03BC; = 1.03 D (Cloud shifted to Cl)</text>
  <text x="728" y="291" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#334155">Non-zero net polarity</text>
</svg>

#### Everyday Intuition

- **Ionic bond = lending/giving cash to settle a debt:** Suppose you have ₹1 extra in your pocket and your friend is ₹1 short for a ₹10 ticket. Handing over your ₹1 leaves both of you comfortable, and now gratitude (opposite charge attraction) keeps you linked together. Notice ionic bonds have **no fixed direction** — a $\text{Na}^+$ ion pulls $\text{Cl}^-$ ions equally from left, right, up, down, front, and back, building a hard 3D crystal lattice like table salt.
- **Covalent bond = pooling money to co-own a bike:** Neither you nor your friend can afford the bike alone, so you both chip in and **share it**. You have to stay near each other to ride it — that makes covalent bonds **directional**.
- **Polar bond = sharing a blanket with a tugger:** Both of you hold the blanket (covalent share), but the stronger sleeper pulls most of it to their side ($\delta^-$), leaving you slightly uncovered ($\delta^+$).
- **Dipole moment = net tug-of-war score:** If two equally strong teams pull straight opposite each other (like $\text{CO}_2$: $\text{O}=\text{C}=\text{O}$), the flag does not move ($\mu_{\text{net}} = 0$, nonpolar even though each $\text{C}=\text{O}$ bond is polar!). If they pull at an angle (like bent $\text{H}_2\text{O}$), the pulls add up and the flag moves ($\mu_{\text{net}} = 1.85\text{ D}$, polar!).
- **Fajan's rule = squeezing a soft balloon:** Imagine a tiny, super-strong marble (small, highly charged cation like $\text{Li}^+$ or $\text{Al}^{3+}$) sitting next to a giant, squishy water balloon (large, highly charged anion like $\text{I}^-$ or $\text{S}^{2-}$). The marble sinks into the balloon and distorts its skin — pulling electron density into the region between them. That distortion turns an "ionic" bond partly **covalent**!

#### Step-by-Step Concept Mechanism

1. **Drawing Lewis Dot Structures (5 Foolproof Steps):**
   - **Step 1:** Count total valence electrons $V$ of all atoms. For an anion with charge $-q$, **add** $q$; for a cation with charge $+q$, **subtract** $q$.
   - **Step 2:** Put the **least electronegative atom** in the center (never $\text{H}$ or $\text{F}$, because $\text{H}$ only makes $1$ bond and $\text{F}$ is most electronegative).
   - **Step 3:** Connect every outer atom to the central atom using a single bond ($2$ electrons each). Subtract used electrons from $V$.
   - **Step 4:** Place remaining electrons as lone pairs on outer atoms first until each completes its octet (duplet for $\text{H}$), then put leftovers on the central atom.
   - **Step 5:** If the central atom still lacks $8$ electrons, slide a lone pair from an outer atom inward to make a double or triple bond.

2. **Formal Charge (FC) — Checking Which Lewis Structure Is Best:**
   $$\text{FC} = V - L - \frac{1}{2} B$$
   - $V$ = valence electrons of the free neutral atom.
   - $L$ = number of **non-bonding** (lone pair) electrons on that atom.
   - $B$ = number of **bonding** (shared) electrons touching that atom (each single bond = $2$, double = $4$, triple = $6$).
   - **Golden check:** The sum of formal charges of all atoms MUST equal the overall charge on the molecule ($0$) or ion.
   - **Best Lewis structure:** Smallest formal charges (closest to $0$), and any negative formal charge sits on the **more electronegative** atom.

3. **Exceptions to the Octet Rule:**
   - **Incomplete octet (electron-deficient, $< 8\text{ e}^-$):** $\text{BeH}_2$ ($4\text{ e}^-$), $\text{BeCl}_2$ ($4\text{ e}^-$), $\text{BF}_3$ ($6\text{ e}^-$), $\text{AlCl}_3$ ($6\text{ e}^-$). These act as **Lewis acids** (electron-pair acceptors).
   - **Odd-electron molecules:** $\text{NO}$ ($11$ valence $\text{e}^-$), $\text{NO}_2$ ($17$ valence $\text{e}^-$). Because total valence electrons are odd, at least one atom cannot reach $8$! They are **paramagnetic**.
   - **Expanded octet ($> 8\text{ e}^-$):** Elements from **Period 3 and below** (P, S, Cl, I, Xe) have empty $d$-orbitals and can hold $10, 12,$ or $14$ electrons: $\text{PCl}_5$ ($10\text{ e}^-$), $\text{SF}_6$ ($12\text{ e}^-$), $\text{IF}_7$ ($14\text{ e}^-$), $\text{H}_2\text{SO}_4$ ($12\text{ e}^-$). Period 2 elements ($\text{N}, \text{O}, \text{F}$) have NO $d$-orbitals, so $\text{NCl}_5$ and $\text{OF}_4$ do **not** exist!

4. **Ionic Bonding & Lattice Enthalpy ($U$):**
   - Ionic solids stay stable because forming the 3D crystal releases massive **lattice enthalpy** — the energy required to completely separate **1 mole** of a solid ionic compound into gaseous constituent ions.
   - Magnitude of lattice enthalpy scales as:
     $$|U| \propto \frac{|q_+ \cdot q_-|}{r_+ + r_-}$$
   - Higher ion charges ($q_+, q_-$) and smaller ion radii ($r_+, r_-$) → stronger ionic crystal → higher melting point (e.g., $\text{MgO}$ with $2+, 2-$ melts at $2852^\circ\text{C}$, whereas $\text{NaCl}$ with $1+, 1-$ melts at $801^\circ\text{C}$).
   - Formation of an ionic solid requires low ionization enthalpy of metal, high (more negative) electron gain enthalpy of non-metal, and high lattice enthalpy.

5. **The Four Key Bond Parameters:**
   - **Bond Order (BO):** Number of bonds between two atoms ($1$ for single, $2$ for double, $3$ for triple; fractional possible with resonance/MOT).
   - **Bond Length ($d$):** Equilibrium internuclear distance between two bonded atoms. Decreases as bond order increases and decreases with smaller atomic radii:
     $$\text{C}-\text{C}\ (154\text{ pm}) > \text{C}=\text{C}\ (134\text{ pm}) > \text{C}\equiv\text{C}\ (120\text{ pm})$$
   - **Bond Enthalpy ($\Delta H_{\text{bond}}$):** Energy needed to break **1 mole** of a specific bond in the **gaseous** state. Higher bond order → shorter bond → **stronger bond** (higher bond enthalpy). Note the famous **halogen exception**:
     $$\text{Cl}_2\ (243) > \text{Br}_2\ (193) > \text{F}_2\ (159) > \text{I}_2\ (151\text{ kJ mol}^{-1})$$
     Why is $\text{F}_2$ weaker than $\text{Cl}_2$ and $\text{Br}_2$? Because fluorine atoms are so tiny that their lone pairs sit face-to-face and repel each other violently, weakening the $\text{F}-\text{F}$ bond!
   - **Bond Angle ($\theta$):** Angle between the orbitals containing bonding electron pairs around the central atom (governed by hybridization, lone pairs, and electronegativity — covered deeply in Topic 4.2).

6. **Dipole Moment ($\mu$) & Vector Cancellation:**
   $$\mu = q \times d$$
   - Unit: **Debye (D)**, where $1\text{ D} = 3.33564 \times 10^{-30}\text{ C}\cdot\text{m}$.
   - Vector arrow (`+--->`) points from the positive end (less EN) to the negative end (more EN), or from atom toward its lone pair!
   - **Famous AMUEEE/JEE comparison — $\text{NH}_3$ vs $\text{NF}_3$:**
     - In $\text{NH}_3$: $\text{N}$ is more EN than $\text{H}$, so all three $\text{N}-\text{H}$ bond dipoles point **up toward N**, **reinforcing** the lone-pair orbital dipole → $\mu(\text{NH}_3) = 1.47\text{ D}$ (large!).
     - In $\text{NF}_3$: $\text{F}$ is more EN than $\text{N}$, so all three $\text{N}-\text{F}$ bond dipoles point **down toward F**, **opposing** the lone-pair orbital dipole → $\mu(\text{NF}_3) = 0.24\text{ D}$ (tiny!).
   - **Percent ionic character** of a diatomic bond:
     $$\%\text{ ionic character} = \frac{\mu_{\text{observed}}}{\mu_{\text{100\% ionic}}} \times 100$$
     where $\mu_{\text{100\% ionic}} = e \times d$ ($e = 1.6 \times 10^{-19}\text{ C}$, $d$ in meters).

7. **Fajan's Rules (Covalent Character Inside Ionic Compounds):**
   No bond is 100% ionic! Covalent character **increases** when:
   - **Cation is smaller** (higher charge density → stronger **polarizing power**): $\text{LiCl} > \text{NaCl} > \text{KCl} > \text{RbCl} > \text{CsCl}$.
   - **Cation charge is higher**: $\text{NaCl} < \text{MgCl}_2 < \text{AlCl}_3$; $\text{SnCl}_2 < \text{SnCl}_4$; $\text{PbCl}_2 < \text{PbCl}_4$; $\text{UF}_4 < \text{UF}_6$.
   - **Anion is larger or has higher negative charge** (easier to distort → higher **polarizability**): $\text{LiF} < \text{LiCl} < \text{LiBr} < \text{LiI}$; $\text{NaCl} < \text{Na}_2\text{S}$.
   - **Cation has pseudo-noble-gas configuration** ($ns^2 np^6 nd^{10}$, $18$ outer electrons, like $\text{Cu}^+, \text{Ag}^+, \text{Au}^+, \text{Zn}^{2+}, \text{Cd}^{2+}, \text{Hg}^{2+}$): Poor shielding by $d$-electrons increases effective nuclear charge, making $\text{AgCl}$ and $\text{CuCl}$ much more covalent (and less water-soluble) than $\text{NaCl}$ or $\text{KCl}$ of similar size!

#### Symbols & Conditions

- $V, L, B$: valence electrons of isolated atom, non-bonding (lone pair) electrons, and total bonding (shared) electrons (valid for every single atom in a Lewis structure).
- $\text{FC}$: formal charge; an integer (or $0$) useful for bookkeeping — it is **not** the real physical partial charge ($\delta^+/\delta^-$).
- $\mu = q \times d$: dipole moment in $\text{C}\cdot\text{m}$ (divide by $3.336 \times 10^{-30}$ to get Debye). Here $q$ is charge magnitude in Coulombs and $d$ is bond distance in meters.
- **Zero-dipole symmetry condition:** $\mu_{\text{net}} = 0$ holds ONLY when all terminal atoms are identical AND the molecular geometry is perfectly symmetric (linear $\text{CO}_2, \text{BeCl}_2, \text{XeF}_2$; trigonal planar $\text{BF}_3$; tetrahedral $\text{CH}_4, \text{CCl}_4$; trigonal bipyramidal $\text{PCl}_5$; octahedral $\text{SF}_6$; square planar $\text{XeF}_4$).
- **Fajan's rule condition:** Higher covalent character generally implies **lower melting point**, **lower solubility in polar water**, and **higher solubility in organic solvents**.

#### Common Mistakes & Traps

- **Trap 1 — Confusing formal charge with real charge:** In $\text{HNO}_3$ or $\text{O}_3$, the central atom often carries $\text{FC} = +1$, yet in $\text{O}_3$ the atoms are all oxygen! Formal charge assumes 100% equal sharing; real partial charge ($\delta^+/\delta^-$) depends on electronegativity.
- **Trap 2 — Thinking $\text{NF}_3$ is more polar than $\text{NH}_3$:** Students see $\Delta\text{EN}(\text{N}-\text{F}) > \Delta\text{EN}(\text{N}-\text{H})$ and wrongly pick $\text{NF}_3$. Remember vector direction: in $\text{NH}_3$ lone pair + bond dipoles **add** ($1.47\text{ D}$); in $\text{NF}_3$ they **oppose** ($0.24\text{ D}$).
- **Trap 3 — Calling $\text{CCl}_4$ or $\text{CO}_2$ polar:** Individual bonds are polar, YES — but the **entire molecule** is nonpolar ($\mu_{\text{net}} = 0$) because bond vectors cancel symmetrically!
- **Trap 4 — Forgetting the $\text{F}_2$ bond enthalpy dip:** Students assume smaller bond length always wins ($\text{F}_2 > \text{Cl}_2$). Wrong! Extreme lone-pair repulsion drops $\text{F}_2$ **below both $\text{Cl}_2$ and $\text{Br}_2$**: $\text{Cl}_2 > \text{Br}_2 > \text{F}_2 > \text{I}_2$.
- **Trap 5 — Writing $\text{UF}_4$ more covalent than $\text{UF}_6$:** Same metal, higher oxidation state ($+6$ vs $+4$) ALWAYS means greater polarizing power and higher covalent character ($\text{UF}_6 > \text{UF}_4$).
- **Trap 6 — Missing pseudo-inert-gas cations:** Comparing $\text{AgCl}$ vs $\text{KCl}$ by size alone fails to notice $\text{Ag}^+$ ($4d^{10}$ poor shielding) polarizes $\text{Cl}^-$ far more strongly than $\text{K}^+$ ($3p^6$ noble gas core).

#### Speed Shortcuts

- **Quick Bond Length Ranker:** Triple $<$ Double $<$ Single. Among single bonds with carbon, smaller partner atom wins: $\text{C}-\text{H}\ (109\text{ pm}) < \text{C}-\text{F}\ (135\text{ pm}) < \text{C}-\text{O}\ (143\text{ pm}) < \text{C}-\text{N}\ (147\text{ pm}) < \text{C}-\text{C}\ (154\text{ pm})$.
- **Quick Polarity Check:** Any molecule with **lone pair(s) on the central atom** is usually polar — **only two famous exceptions** have $\mu = 0$ despite lone pairs: linear $\text{XeF}_2 / \text{I}_3^-$ (3 lone pairs equatorial) and square planar $\text{XeF}_4$ (2 lone pairs axial, opposite!).
- **Quick Covalent Order for Same Metal:** Higher oxidation state = more covalent ($\text{SnCl}_4 > \text{SnCl}_2$, $\text{FeCl}_3 > \text{FeCl}_2$, $\text{PbCl}_4 > \text{PbCl}_2$, $\text{SbCl}_5 > \text{SbCl}_3$, $\text{UF}_6 > \text{UF}_4$).
- **Quick Formal Charge for Common Oxygen Bonding Patterns (memorize!):**
  - Neutral O with $2$ bonds + $2$ lp (`=O` or `-O-`): $\text{FC} = 0$.
  - Single-bonded O with $1$ bond + $3$ lp (`-O⁻`): $\text{FC} = -1$.
  - Triple/3-bonded O with $3$ bonds + $1$ lp (e.g., $\text{H}_3\text{O}^+$ or central O of $\text{O}_3$): $\text{FC} = +1$.
- **Quick Ionic Character Ranker:** Biggest $\Delta\text{EN}$ between a low-EN alkali/alkaline-earth metal and high-EN $\text{F}/\text{O}$ sits at the top ($\text{CsF}, \text{LiF}, \text{K}_2\text{O}$); homonuclear diatomics ($\text{N}_2, \text{O}_2, \text{Cl}_2$) sit at the bottom ($0\%$ ionic).

---

### Solved Examples (Topic 4.1)

#### Example 1: Counting Valence Electrons and Assigning Bond Type (Ground-Zero)
Determine whether the bond formed in each pair is mainly ionic or covalent: (i) $\text{K}$ and $\text{Br}$, (ii) $\text{C}$ and $\text{H}$, (iii) $\text{Mg}$ and $\text{O}$, (iv) $\text{N}$ and $\text{O}$.

**Solution:**
- **(i) $\text{K}$ (metal, $1$ val $\text{e}^-$) + $\text{Br}$ (non-metal, $7$ val $\text{e}^-$):** $\text{K}$ transfers $1\text{ e}^-$ to $\text{Br}$ to form $\text{K}^+$ and $\text{Br}^-$ → **ionic bond** ($\text{KBr}$).
- **(ii) $\text{C}$ (non-metal, $4$ val $\text{e}^-$) + $\text{H}$ (non-metal, $1$ val $\text{e}^-$):** Neither transfers electrons easily ($\Delta\text{EN} \approx 0.4$) → **covalent bond** (nearly nonpolar, e.g., $\text{CH}_4$).
- **(iii) $\text{Mg}$ (metal, $2$ val $\text{e}^-$) + $\text{O}$ (non-metal, $6$ val $\text{e}^-$):** $\text{Mg}$ transfers $2\text{ e}^-$ to $\text{O}$ to form $\text{Mg}^{2+}$ and $\text{O}^{2-}$ → **ionic bond** ($\text{MgO}$, very high lattice enthalpy!).
- **(iv) $\text{N}$ (non-metal, $5$ val $\text{e}^-$) + $\text{O}$ (non-metal, $6$ val $\text{e}^-$):** Both are non-metals with similar high electronegativities ($\Delta\text{EN} \approx 0.4$) → **polar covalent bond**.

#### Example 2: Formal Charge on Every Atom in Ozone ($\text{O}_3$)
Calculate the formal charge on each of the three oxygen atoms in the Lewis structure $\ddot{\text{O}}_a=\dot{\text{O}}_b-\ddot{\text{O}}_c$ (where $\text{O}_a$ has $2$ lone pairs, central $\text{O}_b$ has $1$ lone pair, and $\text{O}_c$ has $3$ lone pairs).

**Solution:**
Use $\text{FC} = V - L - \frac{1}{2} B$, with $V = 6$ for oxygen:
- **Left oxygen ($\text{O}_a$, double bond + $2$ lp):** $L = 4$, $B = 4$.
  $$\text{FC}(\text{O}_a) = 6 - 4 - \frac{4}{2} = 0$$
- **Central oxygen ($\text{O}_b$, $1$ double + $1$ single bond + $1$ lp):** $L = 2$, $B = 6$.
  $$\text{FC}(\text{O}_b) = 6 - 2 - \frac{6}{2} = +1$$
- **Right oxygen ($\text{O}_c$, single bond + $3$ lp):** $L = 6$, $B = 2$.
  $$\text{FC}(\text{O}_c) = 6 - 6 - \frac{2}{2} = -1$$
- **Check:** $0 + (+1) + (-1) = 0$ (matches neutral $\text{O}_3$!).

#### Example 3: Identifying Octet-Rule Exceptions
Classify $\text{BF}_3$, $\text{NO}$, $\text{SF}_6$, and $\text{CO}_2$ as: obeys octet rule, incomplete octet, odd-electron species, or expanded octet.

**Solution:**
- **$\text{BF}_3$:** Boron forms $3$ single bonds → $6$ electrons around $\text{B}$ → **incomplete octet** (electron-deficient, Lewis acid).
- **$\text{NO}$:** Total valence electrons $= 5 + 6 = 11$ (odd!) → **odd-electron species** (cannot satisfy octet for both atoms; paramagnetic).
- **$\text{SF}_6$:** Sulfur (Period 3, has empty $3d$ orbitals) forms $6$ single bonds → $12$ electrons around $\text{S}$ → **expanded octet**.
- **$\text{CO}_2$ ($\ddot{\text{O}}=\text{C}=\ddot{\text{O}}$):** Carbon has $8\text{ e}^-$, each oxygen has $8\text{ e}^-$ → **obeys octet rule**.

#### Example 4: Fajan's Rules — Predicting Melting Point and Covalent Character
Arrange $\text{LiF}, \text{LiCl}, \text{LiBr}, \text{LiI}$ in increasing order of covalent character, and predict which compound among $\text{NaCl}, \text{MgCl}_2, \text{AlCl}_3$ has the **lowest** melting point.

**Solution:**
- **Part 1 ($\text{LiX}$ series):** The cation $\text{Li}^+$ is identical in all four, while the anion size increases $\text{F}^- < \text{Cl}^- < \text{Br}^- < \text{I}^-$. Larger anions have looser electron clouds and higher polarizability. Therefore, covalent character increases:
  $$\text{LiF} < \text{LiCl} < \text{LiBr} < \text{LiI}$$
- **Part 2 ($\text{NaCl}, \text{MgCl}_2, \text{AlCl}_3$):** The anion $\text{Cl}^-$ is identical. Cation charge increases ($\text{Na}^+ < \text{Mg}^{2+} < \text{Al}^{3+}$) and cation radius shrinks ($\text{Na}^+ > \text{Mg}^{2+} > \text{Al}^{3+}$). So $\text{Al}^{3+}$ has the strongest polarizing power, making **$\text{AlCl}_3$** the most covalent (in fact, $\text{AlCl}_3$ sublimes around $180^\circ\text{C}$, far below $\text{MgCl}_2$ at $714^\circ\text{C}$ and $\text{NaCl}$ at $801^\circ\text{C}$).

#### Example 5: Percent Ionic Character from Dipole Moment (JEE Numerical Pattern)
A hypothetical diatomic molecule $\text{HX}$ has bond length $d = 1.27\text{ \AA}$ and observed dipole moment $\mu_{\text{obs}} = 1.03\text{ D}$. Calculate its approximate percentage ionic character. (Take $e = 1.6 \times 10^{-19}\text{ C}$ and $1\text{ D} = 3.336 \times 10^{-30}\text{ C}\cdot\text{m}$.)

**Solution:**
- **Step 1 — Convert bond length to meters:** $d = 1.27 \times 10^{-10}\text{ m}$.
- **Step 2 — Dipole moment if 100% ionic ($\text{H}^+\text{X}^-$):**
  $$\mu_{\text{ionic}} = e \times d = (1.6 \times 10^{-19}\text{ C})(1.27 \times 10^{-10}\text{ m}) = 2.032 \times 10^{-29}\text{ C}\cdot\text{m}$$
  Convert to Debye:
  $$\mu_{\text{ionic}} = \frac{2.032 \times 10^{-29}}{3.336 \times 10^{-30}} \approx 6.09\text{ D}$$
- **Step 3 — Percent ionic character:**
  $$\%\text{ ionic} = \frac{\mu_{\text{obs}}}{\mu_{\text{ionic}}} \times 100 = \frac{1.03}{6.09} \times 100 \approx 16.9\%$$
This is literally the real value for $\text{HCl}$ — proving $\text{HCl}$ is predominantly covalent with about $17\%$ ionic character!

---

### "Try These" (Topic 4.1 Practice)

1. **[JEE Main 2026]** Given below are two statements:
   Statement I: The correct order in terms of bond dissociation enthalpy is $\text{Cl}_2 > \text{Br}_2 > \text{F}_2 > \text{I}_2$.
   Statement II: The correct trend in the covalent character of the metal halides is $[\text{SnCl}_4 > \text{SnCl}_2]$, $[\text{PbCl}_4 > \text{PbCl}_2]$, and $[\text{UF}_4 > \text{UF}_6]$.
   In the light of the above statements, choose the correct answer from the options given below:
   a) Statement I is false but Statement II is true
   b) Both Statement I and Statement II are false
   c) Statement I is true but Statement II is false
   d) Both Statement I and Statement II are true

2. **[JEE Main 2026]** The correct increasing order of $\text{C}-\text{H}$ (A), $\text{C}-\text{O}$ (B), $\text{C}=\text{O}$ (C), and $\text{C}\equiv\text{N}$ (D) bonds in terms of covalent bond length is:
   a) D < C < A < B
   b) A < D < C < B
   c) D < C < B < A
   d) A < B < C < D

3. **[JEE Main 2026]** Among $\text{H}_2\text{S}, \text{H}_2\text{O}, \text{NF}_3, \text{NH}_3$, and $\text{CHCl}_3$, identify the molecule (X) with the lowest dipole moment value. The number of lone pairs of electrons present on the central atom of the molecule (X) is:
   a) 0
   b) 3
   c) 2
   d) 1

4. **[JEE Main 2024]** Arrange the bonds in order of increasing ionic character in the molecules $\text{LiF}, \text{K}_2\text{O}, \text{N}_2, \text{SO}_2$, and $\text{ClF}_3$:
   a) $\text{ClF}_3 < \text{N}_2 < \text{SO}_2 < \text{K}_2\text{O} < \text{LiF}$
   b) $\text{LiF} < \text{K}_2\text{O} < \text{ClF}_3 < \text{SO}_2 < \text{N}_2$
   c) $\text{N}_2 < \text{SO}_2 < \text{ClF}_3 < \text{K}_2\text{O} < \text{LiF}$
   d) $\text{N}_2 < \text{ClF}_3 < \text{SO}_2 < \text{K}_2\text{O} < \text{LiF}$

5. **[JEE Main 2021]** Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.
   Assertion A: Lithium halides are somewhat covalent in nature.
   Reason R: Lithium possesses high polarisation capability.
   In the light of the above statements, choose the most appropriate answer from the options given below:
   a) A is true but R is false
   b) A is false but R is true
   c) Both A and R are true but R is NOT the correct explanation of A
   d) Both A and R are true and R is the correct explanation of A

6. **[Practice Question]** How many total valence electrons must be counted when drawing the Lewis dot structure of the carbonate ion, $\text{CO}_3^{2-}$?
   a) 24
   b) 22
   c) 20
   d) 26

7. **[Practice Question]** What is the formal charge on the carbon atom and each oxygen atom, respectively, in the carbon monoxide molecule ($\text{C}\equiv\text{O}$, with one lone pair on each atom)?
   a) $-1$ on C and $+1$ on O
   b) $0$ on C and $0$ on O
   c) $+1$ on C and $-1$ on O
   d) $-2$ on C and $+2$ on O

8. **[Practice Question]** Which of the following molecules obeys the octet rule for every single atom in its ground-state Lewis structure?
   a) $\text{BCl}_3$
   b) $\text{CCl}_4$
   c) $\text{NO}_2$
   d) $\text{PF}_5$

9. **[Practice Question]** Which of the following species does **not** exist primarily because its central atom belongs to Period 2 and lacks vacant $d$-orbitals to expand its octet?
   a) $\text{PCl}_5$
   b) $\text{SF}_6$
   c) $\text{NF}_5$
   d) $\text{IF}_7$

10. **[Practice Question]** Among $\text{MgO}, \text{NaF}, \text{NaCl}$, and $\text{KBr}$, which ionic solid has the **highest** lattice enthalpy magnitude?
    a) $\text{MgO}$
    b) $\text{NaF}$
    c) $\text{NaCl}$
    d) $\text{KBr}$

11. **[Practice Question]** Which molecule has **polar covalent bonds** individually, yet possesses a **zero net dipole moment** ($\mu_{\text{net}} = 0$)?
    a) $\text{H}_2\text{O}$
    b) $\text{SO}_2$
    c) $\text{NH}_3$
    d) $\text{CO}_2$

12. **[Practice Question]** For the molecule $\text{HF}$, the bond length is $0.92\text{ \AA}$ and the observed dipole moment is $1.78\text{ D}$. Taking $\mu_{100\%\text{ ionic}} = e \cdot d \approx 4.42\text{ D}$, the percentage ionic character of $\text{HF}$ is closest to:
    a) $17\%$
    b) $40\%$
    c) $62\%$
    d) $85\%$

13. **[Practice Question]** According to Fajan's rules, which pair correctly lists the **more covalent** compound first?
    a) $\text{CsCl}$ before $\text{LiCl}$
    b) $\text{NaF}$ before $\text{NaI}$
    c) $\text{CuCl}$ before $\text{NaCl}$
    d) $\text{FeCl}_2$ before $\text{FeCl}_3$

14. **[Practice Question]** The correct **decreasing** order of carbon–carbon bond length among ethane ($\text{C}_2\text{H}_6$), ethene ($\text{C}_2\text{H}_4$), benzene ($\text{C}_6\text{H}_6$), and ethyne ($\text{C}_2\text{H}_2$) is:
    a) ethane $>$ benzene $>$ ethene $>$ ethyne
    b) ethyne $>$ ethene $>$ benzene $>$ ethane
    c) ethane $>$ ethene $>$ benzene $>$ ethyne
    d) benzene $>$ ethane $>$ ethene $>$ ethyne

15. **[Practice Question]** What is the SI unit equivalent of $1\text{ Debye (D)}$?
    a) $1.602 \times 10^{-19}\text{ C}\cdot\text{m}$
    b) $3.336 \times 10^{-30}\text{ C}\cdot\text{m}$
    c) $6.626 \times 10^{-34}\text{ C}\cdot\text{m}$
    d) $1.000 \times 10^{-10}\text{ C}\cdot\text{m}$

#### Answer Key

1. c
2. b
3. d
4. c
5. d
6. a
7. a
8. b
9. c
10. a
11. d
12. b
13. c
14. a
15. b

#### Step-by-Step Solutions

1. **c:** Statement I is true: bond dissociation enthalpy of halogens follows $\text{Cl}_2\ (243) > \text{Br}_2\ (193) > \text{F}_2\ (159) > \text{I}_2\ (151\text{ kJ mol}^{-1})$ because tiny $\text{F}$ atoms suffer intense lone-pair–lone-pair repulsion. Statement II is false: by Fajan's rules, higher cation oxidation state always increases polarizing power and covalent character, so $\text{SnCl}_4 > \text{SnCl}_2$ and $\text{PbCl}_4 > \text{PbCl}_2$ are right, **but $\text{UF}_6 > \text{UF}_4$** (not $\text{UF}_4 > \text{UF}_6$).
2. **b:** Typical covalent bond lengths are $\text{C}-\text{H}$ (A) $\approx 109\text{ pm}$, $\text{C}\equiv\text{N}$ (D) $\approx 116\text{ pm}$, $\text{C}=\text{O}$ (C) $\approx 123\text{ pm}$, and $\text{C}-\text{O}$ (B) $\approx 143\text{ pm}$. Increasing order: $\text{A} < \text{D} < \text{C} < \text{B}$.
3. **d:** Approximate dipole moments are $\text{NF}_3\ (0.24\text{ D}) < \text{H}_2\text{S}\ (0.97\text{ D}) < \text{CHCl}_3\ (1.04\text{ D}) < \text{NH}_3\ (1.47\text{ D}) < \text{H}_2\text{O}\ (1.85\text{ D})$. In $\text{NF}_3$, the three $\text{N}-\text{F}$ bond dipoles oppose the lone-pair orbital dipole, giving the lowest $\mu$. Central atom $\text{N}$ in $\text{NF}_3$ has **$1$ lone pair**.
4. **c:** Ionic character rises with increasing bond polarity/electronegativity difference (NCERT standard trend): nonpolar $\text{N}_2\ (0\%) < \text{SO}_2 < \text{ClF}_3 < \text{K}_2\text{O} < \text{LiF}$.
5. **d:** Because $\text{Li}^+$ has a very small ionic radius, its charge density and polarizing power are very high (Fajan's rule). It distorts the electron cloud of halide anions, imparting partial covalent character to lithium halides. Both A and R are true, and R correctly explains A.
6. **a:** Carbon contributes $4$ valence electrons, three oxygen atoms contribute $3 \times 6 = 18$, and the $-2$ ionic charge adds $2$ extra electrons: $4 + 18 + 2 = 24$.
7. **a:** For $\text{C}$ ($V = 4$, $L = 2$, $B = 6$): $\text{FC} = 4 - 2 - \frac{6}{2} = -1$. For $\text{O}$ ($V = 6$, $L = 2$, $B = 6$): $\text{FC} = 6 - 2 - \frac{6}{2} = +1$. Total $= -1 + 1 = 0$.
8. **b:** $\text{BCl}_3$ has only $6\text{ e}^-$ on B (incomplete octet); $\text{NO}_2$ has $17$ total valence $\text{e}^-$ (odd-electron); $\text{PF}_5$ has $10\text{ e}^-$ on P (expanded octet). In $\text{CCl}_4$, C has $4$ single bonds ($8\text{ e}^-$) and each Cl has $1$ bond + $3$ lp ($8\text{ e}^-$).
9. **c:** Nitrogen (Period 2, $n = 2$) only possesses $2s$ and $2p$ orbitals (maximum $4$ orbitals, max $8\text{ e}^-$). It cannot accommodate $5$ bonds like $\text{P}$, $\text{S}$, or $\text{I}$ (Periods 3–5 with accessible $d$-orbitals), so $\text{NF}_5$ does not exist.
10. **a:** Lattice enthalpy magnitude $|U| \propto |q_+ q_-|/(r_+ + r_-)$. $\text{MgO}$ has doubly charged ions ($\text{Mg}^{2+}, \text{O}^{2-}$, product $= 4$) and small radii, giving a lattice enthalpy nearly $4$ times that of $1:1$ salts like $\text{NaF}, \text{NaCl}$, or $\text{KBr}$.
11. **d:** $\text{CO}_2$ is linear ($\text{O}=\text{C}=\text{O}$). The two equal polar $\text{C}=\text{O}$ bond dipoles point in exactly opposite directions ($180^\circ$) and cancel completely, giving $\mu_{\text{net}} = 0$. The other three are bent or pyramidal ($\mu \ne 0$).
12. **b:** $\%\text{ ionic character} = (\mu_{\text{obs}} / \mu_{\text{ionic}}) \times 100 = (1.78 / 4.42) \times 100 \approx 40.3\%$, closest to $40\%$.
13. **c:** $\text{Cu}^+$ has a pseudo-noble-gas configuration ($3s^2 3p^6 3d^{10}$) whose poorly shielding $d$-electrons give it much higher polarizing power than $\text{Na}^+$ ($2s^2 2p^6$), so $\text{CuCl}$ is more covalent than $\text{NaCl}$. (In the other pairs, $\text{LiCl} > \text{CsCl}$, $\text{NaI} > \text{NaF}$, and $\text{FeCl}_3 > \text{FeCl}_2$.)
14. **a:** Bond orders are ethane ($1.0$) $<$ benzene ($1.5$) $<$ ethene ($2.0$) $<$ ethyne ($3.0$). Bond length runs opposite to bond order: ethane ($154\text{ pm}$) $>$ benzene ($139\text{ pm}$) $>$ ethene ($134\text{ pm}$) $>$ ethyne ($120\text{ pm}$).
15. **b:** By definition, $1\text{ D} = 10^{-18}\text{ esu}\cdot\text{cm} = 3.33564 \times 10^{-30}\text{ C}\cdot\text{m}$.

---

## Topic 4.2: Valence Bond Theory, Resonance, VSEPR Theory and Hybridization

### Concept Mastery (Ground-Zero to AMUEEE/JEE)

#### Ground-Zero Foundation

Lewis dot structures tell you **who connects to whom**, like a flat subway map — they do **not** show the real 3D shape of a molecule, nor explain *why* carbon makes four identical bonds at $109.5^\circ$ when its ground-state outer electrons sit in one $s$ orbital and two $p$ orbitals! Three partner theories solve this completely:

1. **Valence Bond Theory (VBT) — How bonds physically form:**
   - Think of atomic orbitals ($s$ = sphere, $p$ = dumbbell) as fluffy electron clouds. When two atoms approach, two **half-filled** orbitals with **opposite-spin** electrons merge (**overlap**). Stronger overlap = stronger covalent bond!
   - **Sigma ($\sigma$) bond:** **Head-on (end-to-end)** overlap straight along the imaginary line joining the two nuclei (the **internuclear axis**). Every single bond is a $\sigma$ bond. Overlap is large → **strong bond**. You can freely spin atoms around a $\sigma$ bond!
   - **Pi ($\pi$) bond:** **Sideways (lateral)** overlap between two parallel $p$-orbitals above and below the internuclear axis. Overlap is smaller → **weaker than $\sigma$**. A $\pi$ bond can **only** exist *after* a $\sigma$ bond has already formed:
     - Single bond (`-`): $1\sigma$
     - Double bond (`=`): $1\sigma + 1\pi$
     - Triple bond (`≡`): $1\sigma + 2\pi$
2. **Resonance — When one Lewis picture is not enough:**
   - Sometimes two or more equally valid Lewis drawings exist with atoms in the exact same positions, differing only in where $\pi$ electrons and lone pairs sit (e.g., ozone $\text{O}_3$ or carbonate $\text{CO}_3^{2-}$). The real molecule does **not** flip back and forth — it is a permanent blended average called a **resonance hybrid**!
3. **VSEPR Theory (Valence Shell Electron Pair Repulsion) — Predicting 3D Shape:**
   - Every electron pair (bond pair or lone pair) is negatively charged, and **like charges repel**. So electron pairs around a central atom automatically arrange themselves as **far apart in 3D space** as possible!
   - **The Repulsion Hierarchy (memorize!):**
     $$\text{lp}-\text{lp} > \text{lp}-\text{bp} > \text{bp}-\text{bp}$$
     Why? A **bond pair** is stretched taut between *two* nuclei, so it stays slim. A **lone pair** belongs to only *one* nucleus, so it puffs out like a wide cushion and squeezes neighboring bond pairs closer together!
4. **Hybridization — Mixing Orbitals to Match Reality:**
   - Before bonding, a central atom mathematically mixes its valence atomic orbitals ($s$, $p$, and sometimes $d$) of nearly equal energy to create **identical, evenly spaced hybrid orbitals** (e.g., one $s$ + three $p$ → four equal $sp^3$ orbitals pointing to the corners of a tetrahedron at $109.5^\circ$).
   - **Number of hybrid orbitals formed = Number of atomic orbitals mixed = Steric Number (SN)!**

<svg id="u04t2-vsepr-shapes" viewBox="0 0 920 468" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VSEPR molecular geometries panel showing linear, trigonal planar, tetrahedral, bent, trigonal pyramidal, trigonal bipyramidal, and octahedral shapes with bond angles">
  <rect x="2" y="2" width="916" height="464" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <text x="460" y="29" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#0f172a">VSEPR Shapes &amp; Hybridization Panel (7 Core Molecular Geometries)</text>

  <!-- Row 1: 4 cards (w=212, gap=12, start x=18) -->
  <!-- 1. Linear -->
  <rect x="18" y="46" width="212" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="18" y="46" width="212" height="28" rx="10" fill="#eff6ff"/>
  <text x="124" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#1d4ed8">Linear (sp, 2 bp + 0 lp)</text>
  <line x1="62" y1="138" x2="186" y2="138" stroke="#334155" stroke-width="3.5"/>
  <circle cx="124" cy="138" r="14" fill="#2563eb"/>
  <circle cx="62" cy="138" r="10" fill="#0ea5e9"/>
  <circle cx="186" cy="138" r="10" fill="#0ea5e9"/>
  <path d="M 96 138 A 28 28 0 0 1 152 138" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="124" y="106" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#dc2626">180&#x00B0;</text>
  <text x="124" y="205" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">BeCl&#x2082;, CO&#x2082;, C&#x2082;H&#x2082;</text>
  <text x="124" y="224" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">SN = 2 (also XeF&#x2082;, I&#x2083;&#x207B; w/ 3 lp)</text>

  <!-- 2. Trigonal Planar -->
  <rect x="242" y="46" width="212" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="242" y="46" width="212" height="28" rx="10" fill="#ecfdf5"/>
  <text x="348" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#047857">Trigonal Planar (sp&#x00B2;, 3 bp)</text>
  <line x1="348" y1="142" x2="348" y2="96" stroke="#334155" stroke-width="3.2"/>
  <line x1="348" y1="142" x2="306" y2="168" stroke="#334155" stroke-width="3.2"/>
  <line x1="348" y1="142" x2="390" y2="168" stroke="#334155" stroke-width="3.2"/>
  <polygon points="348,96 306,168 390,168" fill="#10b981" fill-opacity="0.08" stroke="#10b981" stroke-width="1" stroke-dasharray="3 3"/>
  <circle cx="348" cy="142" r="14" fill="#059669"/>
  <circle cx="348" cy="96" r="10" fill="#34d399"/>
  <circle cx="306" cy="168" r="10" fill="#34d399"/>
  <circle cx="390" cy="168" r="10" fill="#34d399"/>
  <path d="M 348 118 A 24 24 0 0 1 368 155" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <text x="382" y="128" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#dc2626">120&#x00B0;</text>
  <text x="348" y="205" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">BF&#x2083;, BCl&#x2083;, CO&#x2083;&#x00B2;&#x207B;, NO&#x2083;&#x207B;</text>
  <text x="348" y="224" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">SN = 3, flat (0 lp)</text>

  <!-- 3. Tetrahedral -->
  <rect x="466" y="46" width="212" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="466" y="46" width="212" height="28" rx="10" fill="#f5f3ff"/>
  <text x="572" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#6d28d9">Tetrahedral (sp&#x00B3;, 4 bp)</text>
  <line x1="572" y1="142" x2="572" y2="96" stroke="#334155" stroke-width="3.2"/>
  <line x1="572" y1="142" x2="532" y2="164" stroke="#334155" stroke-width="3.2"/>
  <!-- Solid wedge -->
  <polygon points="572,142 606,174 596,180" fill="#334155"/>
  <!-- Dashed wedge -->
  <line x1="572" y1="142" x2="616" y2="136" stroke="#334155" stroke-width="2.5" stroke-dasharray="4 3"/>
  <circle cx="572" cy="142" r="14" fill="#7c3aed"/>
  <circle cx="572" cy="96" r="10" fill="#a78bfa"/>
  <circle cx="532" cy="164" r="10" fill="#a78bfa"/>
  <circle cx="603" cy="177" r="10" fill="#a78bfa"/>
  <circle cx="616" cy="136" r="8.5" fill="#c4b5fd" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="536" y="124" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#dc2626">109.5&#x00B0;</text>
  <text x="572" y="205" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">CH&#x2084;, CCl&#x2084;, NH&#x2084;&#x207A;, SO&#x2084;&#x00B2;&#x207B;</text>
  <text x="572" y="224" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">SN = 4 (0 lp, symmetric)</text>

  <!-- 4. Bent / V-Shape -->
  <rect x="690" y="46" width="212" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="690" y="46" width="212" height="28" rx="10" fill="#fff7ed"/>
  <text x="796" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#c2410c">Bent / V-Shape (sp&#x00B3;, 2 lp)</text>
  <!-- Lone pair lobes -->
  <ellipse cx="774" cy="112" rx="13" ry="20" transform="rotate(-32 774 112)" fill="#fed7aa" stroke="#ea580c" stroke-width="1.4" stroke-dasharray="3 2"/>
  <ellipse cx="818" cy="112" rx="13" ry="20" transform="rotate(32 818 112)" fill="#fed7aa" stroke="#ea580c" stroke-width="1.4" stroke-dasharray="3 2"/>
  <circle cx="770" cy="106" r="2.8" fill="#c2410c"/>
  <circle cx="778" cy="103" r="2.8" fill="#c2410c"/>
  <circle cx="814" cy="103" r="2.8" fill="#c2410c"/>
  <circle cx="822" cy="106" r="2.8" fill="#c2410c"/>
  <line x1="796" y1="142" x2="758" y2="174" stroke="#334155" stroke-width="3.2"/>
  <line x1="796" y1="142" x2="834" y2="174" stroke="#334155" stroke-width="3.2"/>
  <circle cx="796" cy="142" r="14" fill="#ea580c"/>
  <circle cx="758" cy="174" r="9.5" fill="#fb923c"/>
  <circle cx="834" cy="174" r="9.5" fill="#fb923c"/>
  <path d="M 779 156 A 22 22 0 0 0 813 156" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <text x="796" y="182" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#dc2626">104.5&#x00B0;</text>
  <text x="796" y="205" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">H&#x2082;O, H&#x2082;S, ClO&#x2082;&#x207B;</text>
  <text x="796" y="224" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">lp&#x2013;lp squeezes angle down</text>

  <!-- Row 2: 3 wider cards (w=286, gap=13, start x=18) -->
  <!-- 5. Trigonal Pyramidal -->
  <rect x="18" y="258" width="286" height="192" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="18" y="258" width="286" height="28" rx="10" fill="#fef2f2"/>
  <text x="161" y="277" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#b91c1c">Trigonal Pyramidal (sp&#x00B3;, 3 bp + 1 lp)</text>
  <ellipse cx="161" cy="318" rx="15" ry="22" fill="#fed7aa" stroke="#ea580c" stroke-width="1.4" stroke-dasharray="3 2"/>
  <circle cx="155" cy="309" r="3" fill="#c2410c"/>
  <circle cx="167" cy="309" r="3" fill="#c2410c"/>
  <line x1="161" y1="348" x2="115" y2="386" stroke="#334155" stroke-width="3.2"/>
  <polygon points="161,348 166,396 156,396" fill="#334155"/>
  <line x1="161" y1="348" x2="207" y2="386" stroke="#334155" stroke-width="2.6" stroke-dasharray="4 3"/>
  <polygon points="115,386 161,396 207,386" fill="#ef4444" fill-opacity="0.08" stroke="#ef4444" stroke-width="1" stroke-dasharray="3 3"/>
  <circle cx="161" cy="348" r="14" fill="#dc2626"/>
  <circle cx="115" cy="386" r="10" fill="#f87171"/>
  <circle cx="161" cy="396" r="10" fill="#f87171"/>
  <circle cx="207" cy="386" r="10" fill="#f87171"/>
  <text x="122" y="352" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#b91c1c">107&#x00B0;</text>
  <text x="161" y="424" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">NH&#x2083;, NF&#x2083; (102&#x00B0;), H&#x2083;O&#x207A;, XeO&#x2083;</text>
  <text x="161" y="440" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" fill="#64748b">1 lp compresses 109.5&#x00B0; &#x2192; 107&#x00B0;</text>

  <!-- 6. Trigonal Bipyramidal -->
  <rect x="317" y="258" width="286" height="192" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="317" y="258" width="286" height="28" rx="10" fill="#ecfeff"/>
  <text x="460" y="277" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#0e7490">Trigonal Bipyramidal (sp&#x00B3;d, 5 bp)</text>
  <!-- Equatorial plane -->
  <polygon points="416,356 492,340 474,378" fill="#06b6d4" fill-opacity="0.14" stroke="#0891b2" stroke-width="1" stroke-dasharray="3 2"/>
  <line x1="460" y1="358" x2="460" y2="300" stroke="#334155" stroke-width="3.2"/>
  <line x1="460" y1="358" x2="460" y2="412" stroke="#334155" stroke-width="3.2"/>
  <line x1="460" y1="358" x2="416" y2="356" stroke="#334155" stroke-width="3"/>
  <line x1="460" y1="358" x2="492" y2="340" stroke="#334155" stroke-width="2.4" stroke-dasharray="4 3"/>
  <polygon points="460,358 478,376 471,381" fill="#334155"/>
  <circle cx="460" cy="358" r="13" fill="#0891b2"/>
  <circle cx="460" cy="300" r="8.5" fill="#22d3ee"/>
  <circle cx="460" cy="412" r="8.5" fill="#22d3ee"/>
  <circle cx="416" cy="356" r="8.5" fill="#67e8f9"/>
  <circle cx="492" cy="340" r="8" fill="#a5f3fc" stroke="#0891b2" stroke-width="1"/>
  <circle cx="474" cy="378" r="8.5" fill="#67e8f9"/>
  <text x="530" y="314" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">ax&#x2013;eq: 90&#x00B0;</text>
  <text x="532" y="330" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#0e7490">eq&#x2013;eq: 120&#x00B0;</text>
  <text x="380" y="314" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" fill="#475569">ax &gt; eq len</text>
  <text x="460" y="428" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">PCl&#x2085;, PF&#x2085; (lp goes equatorial!)</text>
  <text x="460" y="443" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#64748b">1 lp: SF&#x2084; see-saw | 2 lp: ClF&#x2083; T-shape</text>

  <!-- 7. Octahedral -->
  <rect x="616" y="258" width="286" height="192" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="616" y="258" width="286" height="28" rx="10" fill="#eef2ff"/>
  <text x="759" y="277" text-anchor="middle" font-family="Arial, sans-serif" font-size="12.5" font-weight="700" fill="#4338ca">Octahedral (sp&#x00B3;d&#x00B2;, 6 bp)</text>
  <polygon points="710,368 742,340 808,340 776,368" fill="#6366f1" fill-opacity="0.14" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="759" y1="354" x2="759" y2="300" stroke="#334155" stroke-width="3.2"/>
  <line x1="759" y1="354" x2="759" y2="408" stroke="#334155" stroke-width="3.2"/>
  <line x1="759" y1="354" x2="710" y2="368" stroke="#334155" stroke-width="3"/>
  <line x1="759" y1="354" x2="776" y2="368" stroke="#334155" stroke-width="3"/>
  <line x1="759" y1="354" x2="742" y2="340" stroke="#334155" stroke-width="2.2" stroke-dasharray="4 3"/>
  <line x1="759" y1="354" x2="808" y2="340" stroke="#334155" stroke-width="2.2" stroke-dasharray="4 3"/>
  <circle cx="759" cy="354" r="13" fill="#4f46e5"/>
  <circle cx="759" cy="300" r="8.5" fill="#818cf8"/>
  <circle cx="759" cy="408" r="8.5" fill="#818cf8"/>
  <circle cx="710" cy="368" r="8.5" fill="#a5b4fc"/>
  <circle cx="776" cy="368" r="8.5" fill="#a5b4fc"/>
  <circle cx="742" cy="340" r="7.5" fill="#c7d2fe" stroke="#4f46e5" stroke-width="1"/>
  <circle cx="808" cy="340" r="7.5" fill="#c7d2fe" stroke="#4f46e5" stroke-width="1"/>
  <text x="842" y="318" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#dc2626">All adj: 90&#x00B0;</text>
  <text x="842" y="334" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#475569">All len equal</text>
  <text x="759" y="428" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">SF&#x2086; (symmetric, &#x03BC; = 0)</text>
  <text x="759" y="443" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#64748b">1 lp: BrF&#x2085; sq pyr | 2 lp: XeF&#x2084; sq planar</text>
</svg>

#### Everyday Intuition

- **Sigma vs Pi = handshake vs double high-five:** Grabbing someone straight on with your right hand ($\sigma$) is strong and lets your wrists rotate freely. Locking both raised hands sideways ($\pi$) adds extra grip, yet stops you from spinning around — that is why double bonds are rigid!
- **Resonance = mule, not switching horse/donkey:** A mule is a permanent hybrid of a horse and a donkey; it does **not** spend Monday as a horse and Tuesday as a donkey. Likewise, ozone ($\text{O}_3$) permanently has two equal O–O bonds of bond order $1.5$, never one short double bond and one long single bond.
- **VSEPR = balloons tied at the knot:** Tie $2, 3, 4, 5,$ or $6$ balloons together by their necks. Nobody tells them geometry formulas — they push each other straight into linear, flat triangle, tetrahedron, trigonal bipyramid, and octahedron automatically! Replace one balloon with a **fatter cushion** (a lone pair), and the remaining thinner balloons get pushed slightly closer together.
- **Why lone pairs prefer equatorial seats in TBP ($sp^3d$):** Think of a crowded dinner table with $3$ wide side seats ($120^\circ$ apart) and $2$ tight end seats ($90^\circ$ to three neighbors). The biggest guest (lone pair!) always grabs a wide **equatorial** seat where it only has **two** $90^\circ$ neighbors instead of three!

#### Step-by-Step Concept Mechanism

1. **The Steric Number (SN) Formula — Master Key for Every Shape & Hybridization:**
   $$\text{SN} = \frac{1}{2}(V + M - C + A)$$
   - $V$ = valence electrons of central atom.
   - $M$ = number of **monovalent** surrounding atoms ($\text{H}, \text{F}, \text{Cl}, \text{Br}, \text{I}$ — do **not** count divalent $\text{O}$ or $\text{S}$ here!).
   - $C$ = magnitude of positive charge on cation; $A$ = magnitude of negative charge on anion.
   - **Equivalently (counting directly):** $\text{SN} = (\text{number of }\sigma\text{ bonds}) + (\text{number of lone pairs on central atom})$. **Ignore $\pi$ bonds** when counting SN!
   - **Lone pairs (lp):** $\text{lp} = \text{SN} - (\text{total number of atoms bonded to central atom})$.

2. **Complete SN → Hybridization → Electron Geometry → Molecular Shape Map:**
   - **$\text{SN} = 2$ ($sp$, linear electron geometry, $180^\circ$):**
     - $2\text{ bp} + 0\text{ lp}$ → **Linear** ($\text{BeCl}_2, \text{BeH}_2, \text{CO}_2, \text{C}_2\text{H}_2, \text{NO}_2^+, \text{N}_3^-$).
   - **$\text{SN} = 3$ ($sp^2$, trigonal planar electron geometry, $120^\circ$):**
     - $3\text{ bp} + 0\text{ lp}$ → **Trigonal planar** ($\text{BF}_3, \text{BCl}_3, \text{SO}_3, \text{CO}_3^{2-}, \text{NO}_3^-, \text{CH}_3^+$).
     - $2\text{ bp} + 1\text{ lp}$ → **Bent / V-shape** ($\text{SO}_2\ [119.5^\circ], \text{O}_3\ [116.8^\circ], \text{NO}_2^-\ [115^\circ], \text{SnCl}_2$).
   - **$\text{SN} = 4$ ($sp^3$, tetrahedral electron geometry, $109.5^\circ$):**
     - $4\text{ bp} + 0\text{ lp}$ → **Tetrahedral** ($\text{CH}_4, \text{CCl}_4, \text{SiF}_4, \text{NH}_4^+, \text{BF}_4^-, \text{SO}_4^{2-}, \text{ClO}_4^-, \text{CrO}_4^{2-}$).
     - $3\text{ bp} + 1\text{ lp}$ → **Trigonal pyramidal** ($\text{NH}_3\ [107^\circ], \text{NF}_3\ [102^\circ], \text{PF}_3\ [97^\circ], \text{H}_3\text{O}^+, \text{ClO}_3^-, \text{XeO}_3$).
     - $2\text{ bp} + 2\text{ lp}$ → **Bent / V-shape** ($\text{H}_2\text{O}\ [104.5^\circ], \text{H}_2\text{S}\ [92^\circ], \text{ClO}_2^-, \text{OF}_2\ [103^\circ]$).
   - **$\text{SN} = 5$ ($sp^3d$, trigonal bipyramidal electron geometry, uses $d_{z^2}$):**
     - $5\text{ bp} + 0\text{ lp}$ → **Trigonal bipyramidal** ($\text{PCl}_5, \text{PF}_5, \text{SbF}_5$). *Axial bonds are LONGER than equatorial bonds because each axial bond faces three $90^\circ$ repulsions while each equatorial bond faces only two!*
     - $4\text{ bp} + 1\text{ lp}$ → **See-saw** ($\text{SF}_4, \text{SeF}_4, \text{XeO}_2\text{F}_2$). Unequal bond lengths!
     - $3\text{ bp} + 2\text{ lp}$ → **T-shaped / bent T** ($\text{ClF}_3\ [87.5^\circ], \text{BrF}_3, \text{IF}_3, \text{ICl}_3$).
     - $2\text{ bp} + 3\text{ lp}$ → **Linear** ($180^\circ$: $\text{XeF}_2, \text{I}_3^-, \text{ICl}_2^-$).
   - **$\text{SN} = 6$ ($sp^3d^2$, octahedral electron geometry, uses $d_{x^2-y^2}, d_{z^2}$):**
     - $6\text{ bp} + 0\text{ lp}$ → **Octahedral** ($\text{SF}_6$, all $90^\circ$, equal lengths).
     - $5\text{ bp} + 1\text{ lp}$ → **Square pyramidal** ($\text{BrF}_5, \text{ClF}_5, \text{IF}_5, \text{XeOF}_4$).
     - $4\text{ bp} + 2\text{ lp}$ → **Square planar** ($\text{XeF}_4, \text{ICl}_4^-$, all $90^\circ$, equal lengths, $\mu = 0$).
   - **$\text{SN} = 7$ ($sp^3d^3$, pentagonal bipyramidal):**
     - $7\text{ bp} + 0\text{ lp}$ → **Pentagonal bipyramidal** ($\text{IF}_7$: $72^\circ$ equatorial, $90^\circ$ axial).

3. **Bond Order from Resonance:**
   $$\text{Bond Order} = \frac{\text{Total number of bonds between all identical atom pairs}}{\text{Total number of canonical resonance forms}}$$
   - **$\text{O}_3$:** $2$ canonical forms, total $\text{O}-\text{O}$ bonds $= 3$ → $\text{BO} = 3/2 = 1.5$ ($128\text{ pm}$, between $\text{O}-\text{O}\ 148\text{ pm}$ and $\text{O}=\text{O}\ 121\text{ pm}$).
   - **$\text{CO}_3^{2-}$:** $3$ canonical forms ($1$ double + $2$ single = $4$ bonds over $3$ positions) → $\text{BO} = 4/3 = 1.33$.
   - **$\text{NO}_3^-$:** $4$ bonds over $3$ $\text{N}-\text{O}$ positions → $\text{BO} = 4/3 = 1.33$.
   - **$\text{SO}_4^{2-}$:** $6$ bonds over $4$ $\text{S}-\text{O}$ positions → $\text{BO} = 6/4 = 1.50$.
   - **$\text{PO}_4^{3-}$:** $5$ bonds over $4$ $\text{P}-\text{O}$ positions → $\text{BO} = 5/4 = 1.25$.
   - **$\text{ClO}_4^-$:** $7$ bonds over $4$ $\text{Cl}-\text{O}$ positions → $\text{BO} = 7/4 = 1.75$.
   - **$\text{C}_6\text{H}_6$ (benzene):** $2$ Kekulé structures → $\text{BO} = 1.50$.

4. **Hybridization & $s$-Character Effect in Organic Molecules:**
   - $sp$: $50\%$ $s$-character → shortest, strongest $\text{C}-\text{C}$ / $\text{C}-\text{H}$ bonds, highest electronegativity of carbon (linear, $180^\circ$, e.g., ethyne $\text{H}-\text{C}\equiv\text{C}-\text{H}$: $3\sigma + 2\pi$).
   - $sp^2$: $33.3\%$ $s$-character → medium length/strength (trigonal planar, $120^\circ$, e.g., ethene $\text{CH}_2=\text{CH}_2$: $5\sigma + 1\pi$).
   - $sp^3$: $25\%$ $s$-character → longest, weakest $\text{C}-\text{C}$ bond (tetrahedral, $109.5^\circ$, e.g., ethane $\text{C}_2\text{H}_6$: $7\sigma + 0\pi$).
   - **Quick rule for $\text{C}$ hybridization:** $4$ single bonds → $sp^3$; $1$ double bond → $sp^2$; $1$ triple bond OR $2$ double bonds → $sp$.

5. **Factors Controlling Bond Angle (Priority Order for AMUEEE/JEE):**
   1. **Hybridization:** $sp\ (180^\circ) > sp^2\ (120^\circ) > sp^3\ (109.5^\circ)$.
   2. **Number of lone pairs (same hybridization):** $0\text{ lp} > 1\text{ lp} > 2\text{ lp}$ (e.g., $\text{CH}_4\ 109.5^\circ > \text{NH}_3\ 107^\circ > \text{H}_2\text{O}\ 104.5^\circ$).
   3. **Electronegativity of central atom (higher EN pulls bp closer to center → more bp–bp repulsion → LARGER angle):** $\text{NH}_3\ (107^\circ) > \text{PH}_3\ (93.5^\circ) > \text{AsH}_3\ (91.8^\circ)$; $\text{H}_2\text{O}\ (104.5^\circ) > \text{H}_2\text{S}\ (92^\circ)$.
   4. **Electronegativity of terminal atom (higher EN pulls bp away from center → less bp–bp repulsion → SMALLER angle):** $\text{NH}_3\ (107^\circ) > \text{NF}_3\ (102^\circ)$; $\text{PBr}_3\ (101^\circ) > \text{PCl}_3\ (100^\circ) > \text{PF}_3\ (97^\circ)$. *(Exception: bulky atoms or $p\pi-d\pi$ backbonding can widen angles, e.g., $\text{PF}_3\ 97^\circ > \text{PH}_3\ 93.5^\circ$.)*

#### Symbols & Conditions

- $\text{SN}$: steric number (total $\sigma$ domains + lone pairs on central atom; **double/triple bonds count as only $1$ $\sigma$ domain!**).
- $\sigma$-bond vs $\pi$-bond: $\sigma$ has cylindrical symmetry around the internuclear axis; $\pi$ has a nodal plane containing the internuclear axis.
- **Conditions for valid resonance structures:** (i) identical atomic positions (only $\pi$/lp electrons move), (ii) same number of unpaired electrons, (iii) every Period-2 atom stays within $8$ valence electrons.
- **Electron geometry vs Molecular shape:** Electron geometry includes lone pairs (e.g., $\text{NH}_3$ is tetrahedral electron geometry); **molecular shape** looks only at the **atoms** (so $\text{NH}_3$ is trigonal pyramidal, $\text{H}_2\text{O}$ is bent).

#### Common Mistakes & Traps

- **Trap 1 — Saying $\text{O}$ contributes to $M$ in $\text{SN} = \frac{1}{2}(V + M - C + A)$:** Oxygen is divalent! Adding $\text{O}$ into $M$ breaks the formula! For $\text{SO}_4^{2-}$: $\text{SN} = \frac{1}{2}(6 + 0 - 0 + 2) = 4$ (tetrahedral, $sp^3$).
- **Trap 2 — Counting $\text{O}_3$ or $\text{SO}_2$ as $sp^3$:** Both have $2\sigma$ bonds + $1$ lone pair → $\text{SN} = 3$ → **$sp^2$**, bent (with angles $116.8^\circ$ and $119.5^\circ$, **larger** than $\text{H}_2\text{O}$'s $104.5^\circ$!).
- **Trap 3 — Calling $\text{XeF}_4$ tetrahedral or $\text{SF}_4$ tetrahedral:** Check lone pairs! $\text{XeF}_4$ is $\text{SN} = 6$ ($4\text{ bp} + 2\text{ lp}$) → **square planar**! $\text{SF}_4$ is $\text{SN} = 5$ ($4\text{ bp} + 1\text{ lp}$) → **see-saw**!
- **Trap 4 — Forgetting lone pairs on $\text{I}_3^-$:** $\text{SN} = \frac{1}{2}(7 + 2 + 1) = 5$ ($2\text{ bp} + 3\text{ lp}$). All $3$ lone pairs sit equatorial → **linear ($180^\circ$)**, NOT bent!
- **Trap 5 — Mixing up axial vs equatorial bond lengths in $\text{PCl}_5$:** Axial bonds are **longer** and weaker than equatorial bonds (so $\text{PCl}_5$ breaks axial $\text{P}-\text{Cl}$ bonds first on heating: $\text{PCl}_5 \xrightarrow{\Delta} \text{PCl}_3 + \text{Cl}_2$).
- **Trap 6 — Saying lone pairs change $\text{SO}_2$ into the same bond angle as $\text{H}_2\text{O}$:** Both are V-shaped, yes — but $\text{SO}_2$ is $sp^2$ ($119.5^\circ$), far wider than $sp^3$ $\text{H}_2\text{O}$ ($104.5^\circ$).

#### Speed Shortcuts

- **Instant $\sigma$-Bond Count for ANY Acyclic Molecule:** $\text{Total }\sigma\text{ bonds} = (\text{total number of atoms}) - 1$. (Add $+1$ for each ring! Example: hex-1-en-4-yne $\text{C}_6\text{H}_8$ has $14$ atoms → $14 - 1 = 13\sigma$ bonds instantly!)
- **Instant $\pi$-Bond Count:** $1$ per double bond (`=`), $2$ per triple bond (`≡`).
- **Instant Isoelectronic = Same Shape Rule:** Molecules/ions with the exact same number of atoms AND valence electrons are almost always isostructural! E.g., $\text{CO}_2 / \text{N}_3^- / \text{NO}_2^+$ ($16\text{ val e}^-$, linear); $\text{BF}_3 / \text{CO}_3^{2-} / \text{NO}_3^-$ ($24\text{ val e}^-$, trigonal planar); $\text{SO}_4^{2-} / \text{ClO}_4^- / \text{PO}_4^{3-} / \text{CrO}_4^{2-}$ (tetrahedral); $\text{XeF}_2 / \text{I}_3^-$ (linear).
- **Instant Oxoanion Bond Order Formula (when central atom has 0 lone pairs):** $\text{BO} = 2 - \frac{|\text{charge}|}{\text{number of O atoms}}$. Check: $\text{SO}_4^{2-} = 2 - 2/4 = 1.50$; $\text{ClO}_4^- = 2 - 1/4 = 1.75$; $\text{PO}_4^{3-} = 2 - 3/4 = 1.25$; $\text{CO}_3^{2-} = 2 - 2/3 = 1.33$. *(For $\text{NO}_3^-$ too, N stays within octet with $1$ double + $2$ single bonds → $\text{BO} = 4/3 = 1.33$.)*
- **Instant $sp^3d$ Family Memory Hook:** $5\text{ bp}$ = TBP ($\text{PCl}_5$), $4\text{ bp} + 1\text{ lp}$ = See-saw ($\text{SF}_4$), $3\text{ bp} + 2\text{ lp}$ = T-shape ($\text{ClF}_3$), $2\text{ bp} + 3\text{ lp}$ = Linear ($\text{XeF}_2, \text{I}_3^-$).

---

### Solved Examples (Topic 4.2)

#### Example 1: Counting $\sigma$ and $\pi$ Bonds in Acyclic Molecules (Ground-Zero)
Find the number of $\sigma$ bonds, $\pi$ bonds, and hybridization of every carbon atom in propene ($\text{CH}_3-\text{CH}=\text{CH}_2$) and propyne ($\text{CH}_3-\text{C}\equiv\text{CH}$).

**Solution:**
- **Propene ($\text{C}_3\text{H}_6$, $9$ atoms total):**
  - $\sigma$ bonds $= 9 - 1 = 8$ (checking directly: $6$ $\text{C}-\text{H}$ + $2$ $\text{C}-\text{C}$ = $8$).
  - $\pi$ bonds $= 1$ (from the single $\text{C}=\text{C}$ double bond).
  - Hybridization: $-\text{CH}_3$ is **$sp^3$**, $=\text{CH}-$ is **$sp^2$**, $=\text{CH}_2$ is **$sp^2$**.
- **Propyne ($\text{C}_3\text{H}_4$, $7$ atoms total):**
  - $\sigma$ bonds $= 7 - 1 = 6$ ($4$ $\text{C}-\text{H}$ + $2$ $\text{C}-\text{C}$).
  - $\pi$ bonds $= 2$ (from the $\text{C}\equiv\text{C}$ triple bond).
  - Hybridization: $-\text{CH}_3$ is **$sp^3$**, $-\text{C}\equiv$ is **$sp$**, $\equiv\text{CH}$ is **$sp$**.

#### Example 2: Predicting Geometry, Lone Pairs, and Hybridization via SN
Determine the steric number, hybridization, number of lone pairs, and molecular shape of: (i) $\text{SF}_4$, (ii) $\text{ClF}_3$, (iii) $\text{XeF}_4$, and (iv) $\text{XeOF}_4$.

**Solution:**
- **(i) $\text{SF}_4$:** $\text{SN} = \frac{1}{2}(6 + 4) = 5$ → $sp^3d$. Bonded atoms $= 4$, so $\text{lp} = 5 - 4 = 1$. Shape: **see-saw** (axial bonds longer than equatorial).
- **(ii) $\text{ClF}_3$:** $\text{SN} = \frac{1}{2}(7 + 3) = 5$ → $sp^3d$. Bonded atoms $= 3$, so $\text{lp} = 5 - 3 = 2$. Shape: **T-shaped** (slightly bent, $\sim 87.5^\circ$).
- **(iii) $\text{XeF}_4$:** $\text{SN} = \frac{1}{2}(8 + 4) = 6$ → $sp^3d^2$. Bonded atoms $= 4$, so $\text{lp} = 6 - 4 = 2$. Both lone pairs go opposite (axial) → **square planar** ($\mu = 0$).
- **(iv) $\text{XeOF}_4$:** Ignore divalent O in $M$! $\text{SN} = \frac{1}{2}(8 + 4) = 6$ → $sp^3d^2$. Bonded atoms $= 1\ (\text{O}) + 4\ (\text{F}) = 5$, so $\text{lp} = 6 - 5 = 1$. Shape: **square pyramidal**.

#### Example 3: Comparing Bond Order and Bond Length via Resonance
Compare the $\text{S}-\text{O}$ bond order and bond length in $\text{SO}_3^{2-}$, $\text{SO}_4^{2-}$, and $\text{SO}_2$.

**Solution:**
- **$\text{SO}_3^{2-}$:** S forms $1$ double bond + $2$ single bonds ($4$ total bonds over $3$ $\text{S}-\text{O}$ positions; S has $1$ lp) → $\text{BO} = 4/3 \approx 1.33$.
- **$\text{SO}_4^{2-}$:** S forms $2$ double bonds + $2$ single bonds ($6$ total bonds over $4$ $\text{S}-\text{O}$ positions; S has $0$ lp) → $\text{BO} = 6/4 = 1.50$.
- **$\text{SO}_2$:** Neutral Lewis resonance uses $2$ double bonds (expanded octet, $\text{BO} \approx 2.0$; or $1$ double + $1$ single octet form giving $\text{BO} = 1.5$, experimentally shortened to $143\text{ pm}$ vs $149\text{ pm}$ in $\text{SO}_4^{2-}$ and $151\text{ pm}$ in $\text{SO}_3^{2-}$ due to high $p\pi-d\pi$ character).
- **Order of $\text{S}-\text{O}$ bond length (longest to shortest):** $\text{SO}_3^{2-} > \text{SO}_4^{2-} > \text{SO}_2$.

#### Example 4: Bond-Angle Ranking Using Repulsion and Electronegativity
Arrange the following in **increasing** order of bond angle and justify each step: (a) $\text{H}_2\text{O}, \text{NH}_3, \text{CH}_4$; (b) $\text{NO}_2^-, \text{NO}_2, \text{NO}_2^+$.

**Solution:**
- **(a) $\text{H}_2\text{O}, \text{NH}_3, \text{CH}_4$:** All three central atoms are $sp^3$ hybridized! Count lone pairs: $\text{H}_2\text{O}$ ($2\text{ lp}$), $\text{NH}_3$ ($1\text{ lp}$), $\text{CH}_4$ ($0\text{ lp}$). More lone pairs = stronger compression:
  $$\text{H}_2\text{O}\ (104.5^\circ) < \text{NH}_3\ (107^\circ) < \text{CH}_4\ (109.5^\circ)$$
- **(b) $\text{NO}_2^-, \text{NO}_2, \text{NO}_2^+$:**
  - $\text{NO}_2^-$: $sp^2$ with **1 full lone pair** → bent, $\mathbf{115^\circ}$.
  - $\text{NO}_2$: $sp^2$ with **1 single unpaired electron** (repels *less* than a full lone pair!) → bent, $\mathbf{134^\circ}$.
  - $\text{NO}_2^+$: $sp$ with **0 lone pairs** → linear, $\mathbf{180^\circ}$.
  - Increasing order: $\text{NO}_2^- < \text{NO}_2 < \text{NO}_2^+$.

#### Example 5: Hybridization of Nitrogen in $\text{NO}_2^+, \text{NO}_2^-, \text{NO}_3^-$, and $\text{NH}_4^+$
Identify the exact hybridization and shape of each nitrogen-containing ion in one systematic table-free walkthrough.

**Solution:**
- **$\text{NO}_2^+$:** $\text{SN} = \frac{1}{2}(5 + 0 - 1 + 0) = 2$ → **$sp$**, $0$ lp → **linear** ($180^\circ$).
- **$\text{NO}_2^-$:** $\text{SN} = \frac{1}{2}(5 + 0 - 0 + 1) = 3$ → **$sp^2$**, $1$ lp → **bent / V-shape** ($\sim 115^\circ$).
- **$\text{NO}_3^-$:** $\text{SN} = \frac{1}{2}(5 + 0 - 0 + 1) = 3$ → **$sp^2$**, $0$ lp → **trigonal planar** ($120^\circ$).
- **$\text{NH}_4^+$:** $\text{SN} = \frac{1}{2}(5 + 4 - 1 + 0) = 4$ → **$sp^3$**, $0$ lp → **tetrahedral** ($109.5^\circ$).

---

### "Try These" (Topic 4.2 Practice)

1. **[JEE Main 2026]** Match List-I with List-II according to shape.
   List-I: A. $\text{XeO}_3$, B. $\text{XeF}_2$, C. $\text{XeO}_2\text{F}_2$, D. $\text{XeOF}_4$
   List-II: I. $\text{BrF}_5$, II. $\text{NH}_3$, III. $[\text{I}_3]^-$, IV. $\text{SF}_4$
   Choose the correct answer from the options given below:
   a) A-II, B-III, C-I, D-IV
   b) A-II, B-I, C-III, D-IV
   c) A-II, B-III, C-IV, D-I
   d) A-III, B-II, C-IV, D-I

2. **[JEE Main 2026]** Two $p$-block elements X and Y form fluorides of the type $\text{EF}_3$. The fluoride compound $\text{XF}_3$ is a Lewis acid and $\text{YF}_3$ is a Lewis base. The hybridizations of the central atoms of $\text{XF}_3$ and $\text{YF}_3$ respectively are:
   a) $sp^2$ and $sp^3$
   b) Both $sp^3$
   c) $sp^3$ and $sp^2$
   d) Both $sp^2$

3. **[JEE Main 2025]** Total number of sigma ($\sigma$) and pi ($\pi$) bonds respectively present in hex-1-en-4-yne are:
   a) 3 and 13
   b) 11 and 3
   c) 13 and 3
   d) 14 and 3

4. **[JEE Main 2025]** Given below are two statements:
   Statement (I): Experimentally determined oxygen–oxygen bond lengths in $\text{O}_3$ are found to be the same, and the bond length is greater than that of an $\text{O}=\text{O}$ (double bond) but less than that of a single ($\text{O}-\text{O}$) bond.
   Statement (II): The strong lone pair–lone pair repulsion between oxygen atoms is solely responsible for the fact that the bond length in ozone is smaller than that of a double bond ($\text{O}=\text{O}$) but more than that of a single bond ($\text{O}-\text{O}$).
   In the light of the above statements, choose the correct answer from the options given below:
   a) Both Statement I and Statement II are false
   b) Statement I is false but Statement II is true
   c) Statement I is true but Statement II is false
   d) Both Statement I and Statement II are true

5. **[JEE Main 2021]** Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.
   Assertion A: The $\text{H}-\text{O}-\text{H}$ bond angle in water molecule is $104.5^\circ$.
   Reason R: The lone pair–lone pair repulsion of electrons is higher than the bond pair–bond pair repulsion.
   Choose the correct option:
   a) A is false but R is true
   b) Both A and R are true, but R is not the correct explanation of A
   c) A is true but R is false
   d) Both A and R are true, and R is the correct explanation of A

6. **[Practice Question]** Which orbital overlap along the $z$-internuclear axis produces a **$\pi$ bond**?
   a) $s$ and $s$
   b) $s$ and $p_z$
   c) $p_z$ and $p_z$
   d) $p_x$ and $p_x$

7. **[Practice Question]** How many $\sigma$ and $\pi$ bonds are present in a molecule of benzene ($\text{C}_6\text{H}_6$)?
   a) $12\sigma$ and $3\pi$
   b) $6\sigma$ and $3\pi$
   c) $9\sigma$ and $6\pi$
   d) $12\sigma$ and $6\pi$

8. **[Practice Question]** What is the carbon–oxygen bond order in the carbonate ion ($\text{CO}_3^{2-}$) after accounting for resonance?
   a) $1.00$
   b) $1.33$
   c) $1.50$
   d) $2.00$

9. **[Practice Question]** In trigonal bipyramidal $\text{PCl}_5$, why are the two **axial** $\text{P}-\text{Cl}$ bonds longer ($240\text{ pm}$) than the three **equatorial** $\text{P}-\text{Cl}$ bonds ($202\text{ pm}$)?
   a) Axial bonds experience more $90^\circ$ bond-pair repulsions (three vs two)
   b) Equatorial bonds are double bonds
   c) Axial bonds have higher $s$-character than equatorial bonds
   d) Chlorine atoms at equatorial positions are smaller

10. **[Practice Question]** According to VSEPR theory, a central atom with steric number $6$, **five** bond pairs, and **one** lone pair adopts which molecular shape?
    a) Trigonal bipyramidal
    b) Square pyramidal
    c) Square planar
    d) Pentagonal planar

11. **[Practice Question]** Which $d$-orbital participates in $sp^3d$ hybridization (trigonal bipyramidal geometry)?
    a) $d_{xy}$
    b) $d_{yz}$
    c) $d_{z^2}$
    d) $d_{xz}$

12. **[Practice Question]** What is the correct hybridization and shape of the $\text{ClO}_4^-$ (perchlorate) ion?
    a) $sp^2$, trigonal planar
    b) $sp^3$, tetrahedral
    c) $sp^3d$, see-saw
    d) $sp^3d^2$, square planar

13. **[Practice Question]** Arrange $\text{NO}_2^-, \text{NO}_2$, and $\text{NO}_2^+$ in **increasing** order of $\text{O}-\text{N}-\text{O}$ bond angle:
    a) $\text{NO}_2^+ < \text{NO}_2 < \text{NO}_2^-$
    b) $\text{NO}_2 < \text{NO}_2^- < \text{NO}_2^+$
    c) $\text{NO}_2^- < \text{NO}_2^+ < \text{NO}_2$
    d) $\text{NO}_2^- < \text{NO}_2 < \text{NO}_2^+$

14. **[Practice Question]** In which of the following molecules are **all** lone pairs placed in **equatorial** positions to minimize $90^\circ$ repulsions?
    a) $\text{XeF}_4$
    b) $\text{BrF}_5$
    c) $\text{ClF}_3$
    d) $\text{XeOF}_4$

15. **[Practice Question]** Which carbon atom in $\text{CH}_2=\text{C}=\text{CH}_2$ (allene) is **$sp$ hybridized**?
    a) Central carbon only
    b) Both terminal carbons
    c) All three carbons
    d) None of the carbons

#### Answer Key

1. c
2. a
3. c
4. c
5. d
6. d
7. a
8. b
9. a
10. b
11. c
12. b
13. d
14. c
15. a

#### Step-by-Step Solutions

1. **c:** $\text{XeO}_3$: $\text{SN} = 4$ ($3\text{ bp} + 1\text{ lp}$) → trigonal pyramidal, matching $\text{NH}_3$ (II). $\text{XeF}_2$: $\text{SN} = 5$ ($2\text{ bp} + 3\text{ lp}$) → linear, matching $[\text{I}_3]^-$ (III). $\text{XeO}_2\text{F}_2$: $\text{SN} = 5$ ($4\text{ bp} + 1\text{ lp}$) → see-saw, matching $\text{SF}_4$ (IV). $\text{XeOF}_4$: $\text{SN} = 6$ ($5\text{ bp} + 1\text{ lp}$) → square pyramidal, matching $\text{BrF}_5$ (I). Match: A-II, B-III, C-IV, D-I.
2. **a:** $\text{XF}_3$ is a Lewis acid (electron-deficient, accepts a lone pair), e.g., $\text{BF}_3$ ($3\text{ bp} + 0\text{ lp}$, $sp^2$, trigonal planar). $\text{YF}_3$ is a Lewis base (has a lone pair to donate), e.g., $\text{NF}_3$ ($3\text{ bp} + 1\text{ lp}$, $sp^3$, trigonal pyramidal).
3. **c:** Hex-1-en-4-yne is $\text{CH}_2=\text{CH}-\text{CH}_2-\text{C}\equiv\text{C}-\text{CH}_3$ ($\text{C}_6\text{H}_8$, $14$ atoms, acyclic). Total $\sigma$ bonds $= 14 - 1 = 13$ ($5\ \text{C}-\text{C} + 8\ \text{C}-\text{H}$). Total $\pi$ bonds $= 1\ (\text{double}) + 2\ (\text{triple}) = 3$.
4. **c:** Because of resonance between two equivalent canonical forms, $\text{O}_3$ has a bond order of $1.5$, so both $\text{O}-\text{O}$ bond lengths are equal ($128\text{ pm}$), lying between $\text{O}=\text{O}$ ($121\text{ pm}$) and $\text{O}-\text{O}$ ($148\text{ pm}$). Thus Statement I is true. Statement II is false both because it reverses the inequality ("smaller than double bond") and because resonance delocalization (bond order), not lp–lp repulsion alone, produces the equal intermediate bond length.
5. **d:** Oxygen in $\text{H}_2\text{O}$ is $sp^3$ hybridized with $2$ bond pairs and $2$ lone pairs. Because $\text{lp}-\text{lp} > \text{lp}-\text{bp} > \text{bp}-\text{bp}$ repulsion, the lone pairs compress the $\text{H}-\text{O}-\text{H}$ angle from the ideal tetrahedral $109.5^\circ$ down to $104.5^\circ$. Both A and R are true, and R correctly explains A.
6. **d:** When the $z$-axis is the internuclear axis, $s$–$s$, $s$–$p_z$, and $p_z$–$p_z$ overlap **head-on** to form $\sigma$ bonds. Two parallel $p_x$ orbitals overlap **sideways** (laterally) to form a $\pi$ bond.
7. **a:** Benzene ($\text{C}_6\text{H}_6$) is a single ring containing $12$ atoms. $\sigma$ bonds $= (\text{atoms} - 1) + \text{rings} = 11 + 1 = 12$ ($6\ \text{C}-\text{C} + 6\ \text{C}-\text{H}$). The alternating/delocalized ring contains $3\pi$ bonds.
8. **b:** In $\text{CO}_3^{2-}$, $4$ covalent bonds ($1$ double + $2$ single) are shared equally across $3$ $\text{C}-\text{O}$ positions by resonance: $\text{BO} = 4/3 \approx 1.33$.
9. **a:** Each axial bond in TBP sits at $90^\circ$ to **three** equatorial bond pairs, whereas each equatorial bond sits at $90^\circ$ to only **two** axial bond pairs (and $120^\circ$ to the other equatorial bonds). Greater repulsion pushes axial $\text{Cl}$ atoms slightly farther away ($240\text{ pm}$ vs $202\text{ pm}$).
10. **b:** $\text{SN} = 6$ gives an octahedral electron geometry. Removing one corner for a lone pair leaves **five** bonded atoms forming a **square pyramidal** molecular shape (e.g., $\text{BrF}_5, \text{IF}_5, \text{XeOF}_4$).
11. **c:** Trigonal bipyramidal $sp^3d$ hybridization mixes $s + p_x + p_y + p_z + d_{z^2}$ (specifically $d_{z^2}$ aligns along the axial $z$-direction!).
12. **b:** Ignore divalent O: $\text{SN} = \frac{1}{2}(7 + 0 - 0 + 1) = 4$. With $4$ bonded O atoms and $0$ lone pairs, $\text{ClO}_4^-$ is **$sp^3$, tetrahedral** (all $\text{Cl}-\text{O}$ bonds equal).
13. **d:** $\text{NO}_2^-$ ($sp^2$, $1$ full lp) $= 115^\circ < \text{NO}_2$ ($sp^2$, $1$ unpaired $\text{e}^-$) $= 134^\circ < \text{NO}_2^+$ ($sp$, $0$ lp) $= 180^\circ$.
14. **c:** Only $\text{ClF}_3$ is trigonal bipyramidal ($sp^3d$, $3\text{ bp} + 2\text{ lp}$), where both lone pairs occupy wide **equatorial** sites ($120^\circ$ apart) to minimize $90^\circ$ repulsions, giving a T-shape. ($\text{XeF}_4, \text{BrF}_5, \text{XeOF}_4$ are octahedral $sp^3d^2$, where all $6$ positions are equivalent initially.)
15. **a:** In $\text{CH}_2=\text{C}=\text{CH}_2$, each terminal carbon has $1$ double + $2$ single bonds ($3\sigma$ domains → $sp^2$), while the central carbon has **two** double bonds ($2\sigma$ domains → **$sp$**, linear around the center!).

---

## Topic 4.3: Molecular Orbital Theory (MOT) and Hydrogen Bonding

### Concept Mastery (Ground-Zero to AMUEEE/JEE)

#### Ground-Zero Foundation

VBT explains shape brilliantly, **yet it fails on one famous real-world experiment**: liquid oxygen ($\text{O}_2$) sticks to a magnet! According to a simple Lewis drawing ($\ddot{\text{O}}=\ddot{\text{O}}$), every single electron in $\text{O}_2$ is paired up — so it *should* be repelled by a magnet (**diamagnetic**). In reality, $\text{O}_2$ is **paramagnetic** (it has **$2$ unpaired electrons**!).

Enter **Molecular Orbital Theory (MOT)**:
- Instead of pretending electrons stay glued to their own individual atoms inside a molecule, MOT treats electrons as **waves** belonging to the **entire molecule**.
- When two atomic orbitals ($\psi_A$ and $\psi_B$) combine — called **Linear Combination of Atomic Orbitals (LCAO)** — waves can combine in two ways:
  1. **Constructive interference (in phase, $\psi_A + \psi_B$):** The waves add up between the two nuclei, piling negative electron glue **right between the positive nuclei**! Energy **drops** → **Bonding Molecular Orbital (BMO)**, written $\sigma$ or $\pi$. Filling a BMO *glues* the molecule together.
  2. **Destructive interference (out of phase, $\psi_A - \psi_B$):** The waves cancel between the nuclei, leaving an empty gap (**node**)! The positive nuclei see each other bare and repel. Energy **rises** → **Antibonding Molecular Orbital (ABMO)**, written $\sigma^*$ or $\pi^*$. Filling an ABMO *tears* the molecule apart.
- **Conservation rule:** Combining $2$ atomic orbitals ALWAYS produces **$2$ molecular orbitals** ($1$ bonding + $1$ antibonding).
- **Magnetic nature in plain words:**
  - Even $1$ unpaired electron anywhere in an MO → **Paramagnetic** (attracted by a magnet!).
  - Zero unpaired electrons (all MOs empty or double-filled $\uparrow\downarrow$) → **Diamagnetic** (weakly repelled by a magnet!).

**Now shift from *inside* a molecule to *between* molecules — Hydrogen Bonding:**
- Why is water ($\text{H}_2\text{O}$, molar mass $18$) a liquid boiling at $100^\circ\text{C}$, while $\text{H}_2\text{S}$ (nearly twice as heavy, molar mass $34$) is a smelly gas boiling at $-60^\circ\text{C}$?
- Because when hydrogen ($\text{H}$) is covalently bonded to one of the **three super-small, super-electronegative atoms — $\text{F}$, $\text{O}$, or $\text{N}$** (remember **"FON"**!) — the tiny $\text{H}$ atom gets stripped nearly bare, becoming a concentrated tiny positive spot ($\delta^+$). That bare $\text{H}^{\delta^+}$ forms a strong electrostatic bridge (drawn as a dotted line `···`) to a lone pair on a nearby $\text{F}$, $\text{O}$, or $\text{N}$ atom ($\delta^-$). That extra-strong dipole–dipole bridge is a **hydrogen bond**!

<svg id="u04t3-mot-diagram" viewBox="0 0 900 472" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Molecular Orbital Theory energy-level diagram comparing N2 with 14 electrons and O2 with 16 electrons">
  <rect x="2" y="2" width="896" height="468" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
  <text x="450" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#0f172a">MOT Energy-Level Diagram: &#x2264; 14 Electrons (N&#x2082;) vs &gt; 14 Electrons (O&#x2082;)</text>

  <!-- Central Energy Axis -->
  <line x1="450" y1="418" x2="450" y2="54" stroke="#475569" stroke-width="2.2"/>
  <polygon points="450,48 444,60 456,60" fill="#475569"/>
  <text x="450" y="434" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#475569">Energy &#x2191;</text>

  <!-- LEFT PANEL: N2 (<= 14 e-) -->
  <rect x="22" y="46" width="406" height="398" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="22" y="46" width="406" height="32" rx="10" fill="#eff6ff"/>
  <text x="225" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="700" fill="#1d4ed8">N&#x2082; (14 e&#x207B;): s&#x2013;p Mixing Active (&#x03C0;2p &lt; &#x03C3;2p)</text>

  <!-- AO side lines (2p) -->
  <line x1="42" y1="158" x2="96" y2="158" stroke="#94a3b8" stroke-width="2"/>
  <text x="69" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#64748b">2p AO</text>
  <line x1="354" y1="158" x2="408" y2="158" stroke="#94a3b8" stroke-width="2"/>
  <text x="381" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#64748b">2p AO</text>

  <!-- Correlation dashes N2 -->
  <line x1="96" y1="158" x2="188" y2="104" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="96" y1="158" x2="152" y2="148" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="96" y1="158" x2="188" y2="206" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="96" y1="158" x2="152" y2="250" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="354" y1="158" x2="262" y2="104" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="354" y1="158" x2="298" y2="148" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="354" y1="158" x2="262" y2="206" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="354" y1="158" x2="298" y2="250" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- sigma*2pz empty -->
  <line x1="188" y1="104" x2="262" y2="104" stroke="#64748b" stroke-width="2.5"/>
  <text x="225" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#475569">&#x03C3;*2p<tspan dy="3" font-size="8.5">z</tspan><tspan dy="-3"> (empty)</tspan></text>

  <!-- pi*2px, pi*2py empty -->
  <line x1="152" y1="148" x2="212" y2="148" stroke="#64748b" stroke-width="2.5"/>
  <line x1="238" y1="148" x2="298" y2="148" stroke="#64748b" stroke-width="2.5"/>
  <text x="225" y="139" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#475569">&#x03C0;*2p<tspan dy="3" font-size="8.5">x</tspan><tspan dy="-3"> = &#x03C0;*2p</tspan><tspan dy="3" font-size="8.5">y</tspan><tspan dy="-3"> (empty)</tspan></text>

  <!-- sigma2pz (2 e-) -->
  <line x1="188" y1="206" x2="262" y2="206" stroke="#1d4ed8" stroke-width="2.8"/>
  <text x="225" y="213" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#1d4ed8">&#x21C5;</text>
  <text x="315" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">&#x03C3;2p<tspan dy="3" font-size="8.5">z</tspan></text>

  <!-- pi2px = pi2py BELOW sigma2pz (4 e-) -->
  <rect x="142" y="230" width="166" height="36" rx="6" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1" stroke-dasharray="3 2"/>
  <line x1="152" y1="250" x2="212" y2="250" stroke="#1d4ed8" stroke-width="2.8"/>
  <line x1="238" y1="250" x2="298" y2="250" stroke="#1d4ed8" stroke-width="2.8"/>
  <text x="182" y="257" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#1d4ed8">&#x21C5;</text>
  <text x="268" y="257" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#1d4ed8">&#x21C5;</text>
  <text x="86" y="253" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#1e40af">&#x03C0;2p<tspan dy="3" font-size="8.5">x</tspan><tspan dy="-3"> = &#x03C0;2p</tspan><tspan dy="3" font-size="8.5">y</tspan></text>

  <!-- sigma*2s & sigma2s -->
  <line x1="188" y1="306" x2="262" y2="306" stroke="#64748b" stroke-width="2.5"/>
  <text x="225" y="313" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#334155">&#x21C5;</text>
  <text x="315" y="310" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#475569">&#x03C3;*2s</text>

  <line x1="188" y1="348" x2="262" y2="348" stroke="#1d4ed8" stroke-width="2.8"/>
  <text x="225" y="355" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#1d4ed8">&#x21C5;</text>
  <text x="315" y="352" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">&#x03C3;2s</text>
  <text x="225" y="376" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#64748b">(&#x03C3;1s&#x00B2;, &#x03C3;*1s&#x00B2; filled below)</text>

  <!-- N2 Summary Badge -->
  <rect x="44" y="389" width="362" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="225" y="406" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">N&#x2082;: N<tspan dy="3" font-size="8.5">b</tspan><tspan dy="-3"> = 10, N</tspan><tspan dy="3" font-size="8.5">a</tspan><tspan dy="-3"> = 4 &#x2192; BO = (10 &#x2212; 4)/2 = 3.0</tspan></text>
  <text x="225" y="422" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">0 unpaired e&#x207B; &#x2192; Diamagnetic (Also: B&#x2082;, C&#x2082; use this order!)</text>

  <!-- RIGHT PANEL: O2 (> 14 e-) -->
  <rect x="472" y="46" width="406" height="398" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="472" y="46" width="406" height="32" rx="10" fill="#fef2f2"/>
  <text x="675" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="13.5" font-weight="700" fill="#b91c1c">O&#x2082; (16 e&#x207B;): Normal Order (&#x03C3;2p &lt; &#x03C0;2p)</text>

  <!-- AO side lines (2p) -->
  <line x1="492" y1="158" x2="546" y2="158" stroke="#94a3b8" stroke-width="2"/>
  <text x="519" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#64748b">2p AO</text>
  <line x1="804" y1="158" x2="858" y2="158" stroke="#94a3b8" stroke-width="2"/>
  <text x="831" y="174" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#64748b">2p AO</text>

  <!-- Correlation dashes O2 -->
  <line x1="546" y1="158" x2="638" y2="104" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="546" y1="158" x2="602" y2="148" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="546" y1="158" x2="602" y2="206" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="546" y1="158" x2="638" y2="250" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="804" y1="158" x2="712" y2="104" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="804" y1="158" x2="748" y2="148" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="804" y1="158" x2="748" y2="206" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="804" y1="158" x2="712" y2="250" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- sigma*2pz empty -->
  <line x1="638" y1="104" x2="712" y2="104" stroke="#64748b" stroke-width="2.5"/>
  <text x="675" y="96" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#475569">&#x03C3;*2p<tspan dy="3" font-size="8.5">z</tspan><tspan dy="-3"> (empty)</tspan></text>

  <!-- pi*2px, pi*2py HALF-FILLED (2 unpaired e-) -->
  <rect x="592" y="128" width="166" height="36" rx="6" fill="#fee2e2" fill-opacity="0.7" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="602" y1="148" x2="662" y2="148" stroke="#dc2626" stroke-width="2.8"/>
  <line x1="688" y1="148" x2="748" y2="148" stroke="#dc2626" stroke-width="2.8"/>
  <text x="632" y="154" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#dc2626">&#x2191;</text>
  <text x="718" y="154" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#dc2626">&#x2191;</text>
  <text x="675" y="123" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">2 unpaired e&#x207B; (&#x03C0;*2p<tspan dy="2.5" font-size="8">x</tspan><tspan dy="-2.5"> = &#x03C0;*2p</tspan><tspan dy="2.5" font-size="8">y</tspan><tspan dy="-2.5">)</tspan></text>

  <!-- pi2px = pi2py (4 e-) -->
  <line x1="602" y1="206" x2="662" y2="206" stroke="#0f766e" stroke-width="2.8"/>
  <line x1="688" y1="206" x2="748" y2="206" stroke="#0f766e" stroke-width="2.8"/>
  <text x="632" y="213" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#0f766e">&#x21C5;</text>
  <text x="718" y="213" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#0f766e">&#x21C5;</text>
  <text x="540" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.5" font-weight="700" fill="#0f766e">&#x03C0;2p<tspan dy="3" font-size="8.5">x</tspan><tspan dy="-3"> = &#x03C0;2p</tspan><tspan dy="3" font-size="8.5">y</tspan></text>

  <!-- sigma2pz BELOW pi2p (2 e-) -->
  <rect x="626" y="232" width="98" height="32" rx="6" fill="#ccfbf1" fill-opacity="0.65" stroke="#0f766e" stroke-width="1" stroke-dasharray="3 2"/>
  <line x1="638" y1="250" x2="712" y2="250" stroke="#0f766e" stroke-width="2.8"/>
  <text x="675" y="257" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#0f766e">&#x21C5;</text>
  <text x="768" y="253" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#0f766e">&#x03C3;2p<tspan dy="3" font-size="8.5">z</tspan></text>

  <!-- sigma*2s & sigma2s -->
  <line x1="638" y1="306" x2="712" y2="306" stroke="#64748b" stroke-width="2.5"/>
  <text x="675" y="313" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#334155">&#x21C5;</text>
  <text x="765" y="310" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#475569">&#x03C3;*2s</text>

  <line x1="638" y1="348" x2="712" y2="348" stroke="#0f766e" stroke-width="2.8"/>
  <text x="675" y="355" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#0f766e">&#x21C5;</text>
  <text x="765" y="352" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#0f766e">&#x03C3;2s</text>
  <text x="675" y="376" text-anchor="middle" font-family="Arial, sans-serif" font-size="10.2" fill="#64748b">(&#x03C3;1s&#x00B2;, &#x03C3;*1s&#x00B2; filled below)</text>

  <!-- O2 Summary Badge -->
  <rect x="494" y="389" width="362" height="40" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="675" y="406" text-anchor="middle" font-family="Arial, sans-serif" font-size="11.5" font-weight="700" fill="#991b1b">O&#x2082;: N<tspan dy="3" font-size="8.5">b</tspan><tspan dy="-3"> = 10, N</tspan><tspan dy="3" font-size="8.5">a</tspan><tspan dy="-3"> = 6 &#x2192; BO = (10 &#x2212; 6)/2 = 2.0</tspan></text>
  <text x="675" y="422" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" fill="#b91c1c">2 unpaired e&#x207B; &#x2192; Paramagnetic (Also: F&#x2082;, Ne&#x2082; use this!)</text>
</svg>

#### Everyday Intuition

- **Bonding vs Antibonding = glue vs wedge:** Pouring electrons into a bonding MO ($\sigma, \pi$) adds **glue** between atoms. Pouring electrons into an antibonding MO ($\sigma^*, \pi^*$) drives a **wedge** between them! If glue equals wedge ($N_b = N_a$), $\text{BO} = 0$ and the atoms walk away (that is why $\text{He}_2$ and $\text{Be}_2$ do not exist!).
- **Why $\le 14\text{ e}^-$ swaps $\sigma 2p_z$ and $\pi 2p$:** In lighter atoms ($\text{B}, \text{C}, \text{N}$), the $2s$ and $2p$ levels sit close in energy, so $\sigma 2s$ and $\sigma 2p_z$ push each other apart — knocking $\sigma 2p_z$ **above** $\pi 2p_x = \pi 2p_y$! Beyond $\text{N}$ ($\text{O}, \text{F}, \text{Ne}$), higher nuclear charge pulls $2s$ far down away from $2p$, so mixing stops and $\sigma 2p_z$ settles normally **below** $\pi 2p_x = \pi 2p_y$.
- **Intermolecular vs Intramolecular H-bond = holding hands with neighbors vs crossing your own arms:**
  - **Intermolecular H-bond** links *different* molecules into chains or networks (like *p*-nitrophenol, $\text{H}_2\text{O}$, $\text{HF}$, $\text{NH}_3$). Result: molecules stick together → **higher boiling point, higher viscosity, higher water solubility**!
  - **Intramolecular H-bond** loops inside **one single molecule** (like *o*-nitrophenol, salicylaldehyde). The molecule hugs itself instead of neighbors! Result: weaker attraction between separate molecules → **lower boiling point, more volatile (steam-volatile!), less soluble in water**!
- **Why ice floats:** In liquid water, molecules tumble and pack close. When water freezes, rigid hexagonal H-bonded cages lock open empty pockets inside ice, making solid ice **less dense** than liquid water at $4^\circ\text{C}$!

#### Step-by-Step Concept Mechanism

1. **Three Strict Conditions for LCAO:**
   - Combining atomic orbitals must have the **same or nearly the same energy** (e.g., $1s$ mixes with $1s$, not with $2p$).
   - Combining atomic orbitals must have the **same symmetry about the molecular axis** (taken as the **$z$-axis** by NCERT/JEE convention):
     - **Valid ($\sigma$):** $s + s$, $s + p_z$, $p_z + p_z$, $p_z + d_{z^2}$.
     - **Valid ($\pi$):** $p_x + p_x$, $p_y + p_y$.
     - **Invalid (zero net overlap!):** $s + p_x$, $s + p_y$, $p_z + p_x$, $p_z + d_{x^2-y^2}$, $d_{xy} + d_{x^2-y^2}$.
   - Combining orbitals must overlap to the **maximum extent**.

2. **Features of $\sigma, \sigma^*, \pi, \pi^*$ Orbitals:**
   - $\sigma$ bonding: high electron density **on** the internuclear axis; no node between nuclei.
   - $\sigma^*$ antibonding: nodal plane **between** nuclei perpendicular to the internuclear axis.
   - $\pi$ bonding: **high** electron density **above and below** the internuclear axis (with the internuclear axis itself lying in a nodal plane!).
   - $\pi^*$ antibonding: node **both** along the internuclear axis AND **between** the nuclei perpendicular to it.

3. **Exact MO Filling Order (Aufbau + Pauli + Hund's Rule):**
   - **Case 1 — Total electrons $\le 14$ ($\text{B}_2, \text{C}_2, \text{N}_2, \text{N}_2^+, \text{N}_2^-, \text{CO}, \text{NO}^+, \text{CN}^-, \text{C}_2^{2-}$):**
     $$\sigma 1s < \sigma^* 1s < \sigma 2s < \sigma^* 2s < (\pi 2p_x = \pi 2p_y) < \sigma 2p_z < (\pi^* 2p_x = \pi^* 2p_y) < \sigma^* 2p_z$$
   - **Case 2 — Total electrons $> 14$ ($\text{O}_2, \text{O}_2^+, \text{O}_2^-, \text{O}_2^{2-}, \text{F}_2, \text{Ne}_2, \text{NO}$):**
     $$\sigma 1s < \sigma^* 1s < \sigma 2s < \sigma^* 2s < \sigma 2p_z < (\pi 2p_x = \pi 2p_y) < (\pi^* 2p_x = \pi^* 2p_y) < \sigma^* 2p_z$$

4. **Bond Order Formula & Key Diatomic Predictions:**
   $$\text{Bond Order (BO)} = \frac{N_b - N_a}{2}$$
   - **Stability:** $\text{BO} > 0$ exists (stable); $\text{BO} \le 0$ does **not** exist ($\text{He}_2, \text{Be}_2, \text{Ne}_2$).
   - **Strength & Length:** $\text{BO} \propto \text{bond energy} \propto \text{stability} \propto \dfrac{1}{\text{bond length}}$.
   - **Key Second-Period Benchmarks (memorize!):**
     - $\text{H}_2$ ($2\text{ e}^-$): $\sigma 1s^2$, BO $= 1$, diamagnetic.
     - $\text{He}_2^+$ ($3\text{ e}^-$): $\sigma 1s^2 \sigma^* 1s^1$, BO $= 0.5$, paramagnetic.
     - $\text{He}_2$ ($4\text{ e}^-$): BO $= 0$, does not exist.
     - $\text{Be}_2$ ($8\text{ e}^-$): BO $= 0$, does not exist.
     - $\text{B}_2$ ($10\text{ e}^-$): $(\pi 2p_x^1 = \pi 2p_y^1)$ → **BO $= 1$, paramagnetic ($2$ unpaired $\text{e}^-$!)**.
     - $\text{C}_2$ ($12\text{ e}^-$): $(\pi 2p_x^2 = \pi 2p_y^2)$ → **BO $= 2$, diamagnetic (BOTH bonds are $\pi$ bonds — famous JEE fact!)**.
     - $\text{N}_2$ ($14\text{ e}^-$): BO $= 3$, diamagnetic ($1\sigma + 2\pi$).
     - $\text{O}_2^+$ ($15\text{ e}^-$): BO $= 2.5$, paramagnetic ($1$ unpaired $\text{e}^-$).
     - $\text{O}_2$ ($16\text{ e}^-$): $(\pi^* 2p_x^1 = \pi^* 2p_y^1)$ → **BO $= 2$, paramagnetic ($2$ unpaired $\text{e}^-$)**.
     - $\text{O}_2^-$ ($17\text{ e}^-$, superoxide, e.g., $\text{KO}_2$): BO $= 1.5$, paramagnetic ($1$ unpaired $\text{e}^-$).
     - $\text{O}_2^{2-}$ ($18\text{ e}^-$, peroxide, e.g., $\text{Na}_2\text{O}_2$): BO $= 1$, diamagnetic.
     - $\text{F}_2$ ($18\text{ e}^-$): BO $= 1$, diamagnetic.

5. **Hydrogen Bonding — Rules, Strength, and Effects:**
   - **Strength:** Much weaker than a covalent bond ($10\text{–}40\text{ kJ mol}^{-1}$ vs $200\text{–}500\text{ kJ mol}^{-1}$), yet much stronger than ordinary van der Waals forces.
   - **Physical-state dependence:** Magnitude of H-bonding is **maximum in the solid state** (molecules locked close) and **minimum in the gaseous state**.
   - **Asymmetry in $\text{HF}$:** In solid/gaseous associated $\text{HF}$, the covalent $\text{H}-\text{F}$ distance is shorter than the dotted $\text{H}\cdot s\text{F}$ hydrogen bond — hydrogen bonds in $\text{HF}$ are **asymmetric** (zigzag chains!).
   - **Classic boiling point order:**
     - $\text{H}_2\text{O}\ (100^\circ\text{C}) > \text{HF}\ (19.5^\circ\text{C}) > \text{NH}_3\ (-33^\circ\text{C})$. Why does $\text{H}_2\text{O}$ beat $\text{HF}$ even though $\text{F}$ is more electronegative? Because **each $\text{H}_2\text{O}$ forms up to $4$ H-bonds** ($2$ $\text{H}$ donors + $2$ lone-pair acceptors), whereas $\text{HF}$ forms only $2$ on average!
     - Group 16 hydrides: $\text{H}_2\text{O} \gg \text{H}_2\text{Te} > \text{H}_2\text{Se} > \text{H}_2\text{S}$.
   - **Ortho vs Para Nitrophenol:**
     - *o*-nitrophenol: **intramolecular** H-bond → lower b.p., steam-volatile, less water-soluble.
     - *p*-nitrophenol: **intermolecular** H-bond → higher b.p., non-volatile in steam, more water-soluble.
   - **Spin-only magnetic moment (link to Unit 02):** $\mu_m = \sqrt{n(n + 2)}\text{ BM}$, where $n$ = number of unpaired electrons in MOs (e.g., $n = 1 \Rightarrow 1.73\text{ BM}$; $n = 2 \Rightarrow 2.83\text{ BM}$).

#### Symbols & Conditions

- $\psi_A + \psi_B$ (BMO, constructive) vs $\psi_A - \psi_B$ (ABMO, destructive).
- $N_b, N_a$: total electrons in bonding vs antibonding MOs (count inner $1s$ MOs too, though $\sigma 1s^2$ and $\sigma^* 1s^2$ cancel each other in $N_b - N_a$).
- **Condition for $\le 14$ ordering:** Total electrons $\le 14$ applies to neutral and charged homonuclear/near-homonuclear diatomics ($\text{B}_2, \text{C}_2, \text{N}_2, \text{N}_2^+, \text{CO}, \text{NO}^+, \text{CN}^-$). *Exception watch:* $\text{N}_2^-$ has $15$ electrons (usually treated by filling the $\text{N}_2$ diagram's $\pi^* 2p$ with $1\text{ e}^-$ → **still gives identical $\text{BO} = 2.5$ and $1$ unpaired $\text{e}^-$!**).
- **Condition for H-bonding:** $\text{H}$ must be directly covalently attached to $\text{F}$, $\text{O}$, or $\text{N}$ (special rare case: $\text{C}-\text{H}$ in $\text{CHCl}_3$ interacting with acetone $\text{O}$). $\text{HCl}$ does **not** form significant H-bonds because $\text{Cl}$ is too large!

#### Common Mistakes & Traps

- **Trap 1 — Putting $\text{C}_2$ as paramagnetic or saying it has a $\sigma$ bond:** In $\text{C}_2$ ($12\text{ e}^-$), $\pi 2p_x$ and $\pi 2p_y$ fill **before** $\sigma 2p_z$! So $\text{C}_2$ is **diamagnetic** and its double bond consists of **$2\pi$ bonds and $0\sigma$ bonds**!
- **Trap 2 — Thinking $\text{B}_2$ is diamagnetic:** With $10\text{ e}^-$, the last $2$ electrons go into **degenerate** $\pi 2p_x$ and $\pi 2p_y$ one each (Hund's rule!) → **paramagnetic**!
- **Trap 3 — Reversing $\text{BO}$ of $\text{O}_2$ species:** Adding an electron to $\text{O}_2$ puts it into an **antibonding** $\pi^* 2p$ orbital, so **BO goes DOWN**: $\text{O}_2^+\ (2.5) > \text{O}_2\ (2.0) > \text{O}_2^-\ (1.5) > \text{O}_2^{2-}\ (1.0)$.
- **Trap 4 — Calling $\text{NO}^-$ diamagnetic:** $\text{NO}$ has $15\text{ e}^-$. Removing $1\text{ e}^-$ gives $\text{NO}^+$ ($14\text{ e}^-$, BO $= 3$, **diamagnetic**); adding $1\text{ e}^-$ gives $\text{NO}^-$ ($16\text{ e}^-$, isoelectronic with $\text{O}_2$, BO $= 2$, **paramagnetic**!).
- **Trap 5 — Mixing up *o*- and *p*-nitrophenol:** *o* = "**o**wn self" = **intra**molecular (lower b.p., steam-volatile!). *p* = "**p**artner/polymer" = **inter**molecular (higher b.p.).
- **Trap 6 — Saying $\text{HF}$ has symmetrical H-bonds:** Individual $\text{H}-\text{F}$ covalent bond is shorter than the $\text{H}\cdot s\text{F}$ hydrogen bond, so H-bonds in $\text{HF}$ are **asymmetric**! (The rare symmetric case is the $[\text{F}-\text{H}-\text{F}]^-$ bifluoride ion, not neutral $\text{HF}$.)

#### Speed Shortcuts

- **The Magic "14 = 3" Bond Order Triangle (instant 2-second JEE shortcut!):**
  Start at **$14\text{ e}^- \rightarrow \text{BO} = 3.0$**. Every step of $\pm 1$ electron drops BO by **$0.5$**:
  - $10\text{ e}^- \rightarrow 1.0$ | $11\text{ e}^- \rightarrow 1.5$ | $12\text{ e}^- \rightarrow 2.0$ | $13\text{ e}^- \rightarrow 2.5$ | **$14\text{ e}^- \rightarrow 3.0$** | $15\text{ e}^- \rightarrow 2.5$ | $16\text{ e}^- \rightarrow 2.0$ | $17\text{ e}^- \rightarrow 1.5$ | $18\text{ e}^- \rightarrow 1.0$ | $19\text{ e}^- \rightarrow 0.5$ | $20\text{ e}^- \rightarrow 0.0$.
  *(Works for every single diatomic from $8$ to $20$ electrons!)*
- **Instant Magnetism Rule:**
  - **Odd** total electrons → **ALWAYS paramagnetic** ($11, 13, 15, 17, 19$).
  - **Even** total electrons → **diamagnetic**, with **only two famous exceptions: $10\text{ e}^-$ ($\text{B}_2$) and $16\text{ e}^-$ ($\text{O}_2, \text{NO}^-$)** (both have $2$ unpaired $\text{e}^-$ in degenerate $\pi$ or $\pi^*$ pairs — paramagnetic!).
- **Isoelectronic = Same BO & Same Magnetism:** Count total electrons! $\text{N}_2, \text{CO}, \text{NO}^+, \text{CN}^-, \text{C}_2^{2-}$ all have $14\text{ e}^-$ → BO $= 3$, diamagnetic! $\text{O}_2^+, \text{N}_2^-, \text{NO}$ all have $15\text{ e}^-$ → BO $= 2.5$, paramagnetic!

---

### Solved Examples (Topic 4.3)

#### Example 1: Finding Bond Order and Magnetism from Scratch ($\text{B}_2, \text{C}_2, \text{N}_2, \text{O}_2$)
Write the valence MO configuration, bond order, and magnetic behavior for $\text{B}_2$ and $\text{C}_2$.

**Solution:**
- **$\text{B}_2$ ($Z = 5 \Rightarrow 10$ total $\text{e}^-$; $\le 14$ ordering!):**
  $$\sigma 1s^2\ \sigma^* 1s^2\ \sigma 2s^2\ \sigma^* 2s^2\ (\pi 2p_x^1 = \pi 2p_y^1)$$
  $N_b = 6$, $N_a = 4 \Rightarrow \text{BO} = (6 - 4)/2 = \mathbf{1}$. Two unpaired electrons (Hund's rule) → **paramagnetic**.
- **$\text{C}_2$ ($Z = 6 \Rightarrow 12$ total $\text{e}^-$; $\le 14$ ordering!):**
  $$\sigma 1s^2\ \sigma^* 1s^2\ \sigma 2s^2\ \sigma^* 2s^2\ (\pi 2p_x^2 = \pi 2p_y^2)$$
  $N_b = 8$, $N_a = 4 \Rightarrow \text{BO} = (8 - 4)/2 = \mathbf{2}$. Zero unpaired electrons → **diamagnetic** (and both bonds are $\pi$ bonds!).

#### Example 2: Ranking Stability and Bond Length of Oxygen Species
Arrange $\text{O}_2, \text{O}_2^+, \text{O}_2^-$, and $\text{O}_2^{2-}$ in **increasing** order of bond length and state which one is diamagnetic.

**Solution:**
- Electron counts: $\text{O}_2^+\ (15)$, $\text{O}_2\ (16)$, $\text{O}_2^-\ (17)$, $\text{O}_2^{2-}\ (18)$.
- Using the "14 = 3" triangle: $\text{BO}(\text{O}_2^+) = 2.5$, $\text{BO}(\text{O}_2) = 2.0$, $\text{BO}(\text{O}_2^-) = 1.5$, $\text{BO}(\text{O}_2^{2-}) = 1.0$.
- Higher bond order = stronger = **shorter** bond. Increasing bond length order:
  $$\text{O}_2^+ < \text{O}_2 < \text{O}_2^- < \text{O}_2^{2-}$$
- Magnetic nature: Only **$\text{O}_2^{2-}$** ($18\text{ e}^-$, $\pi^* 2p_x^2 = \pi^* 2p_y^2$) has zero unpaired electrons → **diamagnetic**. The other three are paramagnetic.

#### Example 3: Valid vs Invalid LCAO Combinations Along the $z$-Axis
If the $z$-axis is the internuclear axis, determine which pairs form a bonding/antibonding MO: (i) $2s + 2p_z$, (ii) $2p_x + 2p_x$, (iii) $2s + 2p_y$, (iv) $2p_z + 2p_x$.

**Solution:**
- **(i) $2s + 2p_z$:** Both are symmetric around the $z$-axis → **forms $\sigma$ and $\sigma^*$ MOs** (allowed!).
- **(ii) $2p_x + 2p_x$:** Parallel sideways overlap → **forms $\pi$ and $\pi^*$ MOs** (allowed!).
- **(iii) $2s + 2p_y$:** Positive lobe of $2p_y$ cancels the negative lobe against spherical $2s$ → **zero net overlap** (not allowed!).
- **(iv) $2p_z + 2p_x$:** Different symmetries ($\sigma$ vs $\pi$) → **zero net overlap** (not allowed!).

#### Example 4: Predicting Change on Ionization ($\text{N}_2 \to \text{N}_2^+$ vs $\text{O}_2 \to \text{O}_2^+$)
Compare how bond order, bond strength, and magnetic character change when one electron is removed from $\text{N}_2$ versus from $\text{O}_2$.

**Solution:**
- **$\text{N}_2\ (14\text{ e}^-) \to \text{N}_2^+\ (13\text{ e}^-)$:** Electron leaves a **bonding** MO ($\sigma 2p_z$).
  - BO **decreases** ($3.0 \to 2.5$), bond **weakens** and lengthens.
  - Magnetism changes: **diamagnetic $\to$ paramagnetic** ($0 \to 1$ unpaired $\text{e}^-$).
- **$\text{O}_2\ (16\text{ e}^-) \to \text{O}_2^+\ (15\text{ e}^-)$:** Electron leaves an **antibonding** MO ($\pi^* 2p$).
  - BO **increases** ($2.0 \to 2.5$), bond **strengthens** and shortens.
  - Magnetism stays: **paramagnetic $\to$ paramagnetic** ($2 \to 1$ unpaired $\text{e}^-$).

#### Example 5: Explaining Physical Properties Using Hydrogen Bonding
(a) Why is *o*-nitrophenol steam-volatile while *p*-nitrophenol is not? (b) Arrange $\text{H}_2\text{O}, \text{H}_2\text{S}, \text{H}_2\text{Se}, \text{H}_2\text{Te}$ in increasing order of boiling point.

**Solution:**
- **(a)** In ***o*-nitrophenol**, the $-\text{OH}$ and $-\text{NO}_2$ groups sit right next to each other and form an **intramolecular** H-bond (a stable $6$-membered chelate ring inside one molecule). Separate molecules interact weakly → low boiling point, **steam-volatile**. In ***p*-nitrophenol**, the groups are far apart, forcing **intermolecular** H-bonds that link many molecules into chains → high boiling point, **not steam-volatile**.
- **(b)** Without H-bonding, boiling point rises with molar mass ($\text{H}_2\text{S} < \text{H}_2\text{Se} < \text{H}_2\text{Te}$). However, strong intermolecular H-bonding in **$\text{H}_2\text{O}$** shoots its boiling point to $100^\circ\text{C}$, above all of them! Increasing order:
  $$\text{H}_2\text{S} < \text{H}_2\text{Se} < \text{H}_2\text{Te} < \text{H}_2\text{O}$$

---

### "Try These" (Topic 4.3 Practice)

1. **[JEE Main 2026]** Pair of species among the following having the same bond order as well as paramagnetic character will be:
   a) $\text{O}_2^-, \text{N}_2^+$
   b) $\text{O}_2^+, \text{N}_2^{2-}$
   c) $\text{O}_2^-, \text{N}_2^-$
   d) $\text{O}_2^+, \text{N}_2^-$

2. **[JEE Main 2024]** The correct statement(s) about Hydrogen bonding is/are:
   A. Hydrogen bonding exists when $\text{H}$ is covalently bonded to a highly electronegative atom.
   B. Intermolecular H-bonding is present in *o*-nitrophenol.
   C. Intramolecular H-bonding is present in $\text{HF}$.
   D. The magnitude of H-bonding depends on the physical state of the compound.
   E. H-bonding has a powerful effect on the structure and properties of compounds.
   Choose the correct answer from the options given below:
   a) A, B, D only
   b) A, D, E only
   c) A only
   d) A, B, C only

3. **[JEE Main 2024]** When $\psi_A$ and $\psi_B$ are the wave functions of atomic orbitals, then $\sigma^*$ is represented by:
   a) $\psi_A + 2\psi_B$
   b) $\psi_A - \psi_B$
   c) $\psi_A + \psi_B$
   d) $\psi_A - 2\psi_B$

4. **[JEE Main 2023]** In which of the following processes does the bond order increase and paramagnetic character change to diamagnetic?
   a) $\text{O}_2 \to \text{O}_2^+$
   b) $\text{O}_2 \to \text{O}_2^{2-}$
   c) $\text{NO} \to \text{NO}^+$
   d) $\text{N}_2 \to \text{N}_2^+$

5. **[JEE Main 2021]** According to molecular orbital theory, the species among the following that does **not** exist is:
   a) $\text{He}_2^-$
   b) $\text{He}_2^+$
   c) $\text{O}_2^{2-}$
   d) $\text{Be}_2$

6. **[Practice Question]** Which statement accurately describes the $\text{C}_2$ molecule according to MOT?
   a) Bond order $2$, paramagnetic, contains $1\sigma + 1\pi$ bond
   b) Bond order $2$, diamagnetic, contains $2\pi$ bonds only
   c) Bond order $1$, diamagnetic, contains $1\sigma$ bond only
   d) Bond order $2$, paramagnetic, contains $2\sigma$ bonds

7. **[Practice Question]** What are the bond order and number of unpaired electrons in the $\text{B}_2$ molecule?
   a) $\text{BO} = 1$, $2$ unpaired electrons
   b) $\text{BO} = 1$, $0$ unpaired electrons
   c) $\text{BO} = 2$, $2$ unpaired electrons
   d) $\text{BO} = 0.5$, $1$ unpaired electron

8. **[Practice Question]** What is the spin-only magnetic moment of the oxygen molecule ($\text{O}_2$) in Bohr Magnetons ($\text{BM}$)?
   a) $0\text{ BM}$
   b) $1.73\text{ BM}$
   c) $2.83\text{ BM}$
   d) $3.87\text{ BM}$

9. **[Practice Question]** For which electron count does the $\sigma 2p_z$ molecular orbital lie **lower** in energy than the degenerate $\pi 2p_x = \pi 2p_y$ molecular orbitals?
   a) $10$ electrons ($\text{B}_2$)
   b) $12$ electrons ($\text{C}_2$)
   c) $14$ electrons ($\text{N}_2$)
   d) $16$ electrons ($\text{O}_2$)

10. **[Practice Question]** The increasing order of $\text{O}-\text{O}$ bond length in $\text{O}_2, \text{O}_2^+, \text{O}_2^-$, and $\text{O}_2^{2-}$ is:
    a) $\text{O}_2^+ < \text{O}_2 < \text{O}_2^- < \text{O}_2^{2-}$
    b) $\text{O}_2^{2-} < \text{O}_2^- < \text{O}_2 < \text{O}_2^+$
    c) $\text{O}_2 < \text{O}_2^+ < \text{O}_2^- < \text{O}_2^{2-}$
    d) $\text{O}_2^+ < \text{O}_2^- < \text{O}_2 < \text{O}_2^{2-}$

11. **[Practice Question]** Which of the following molecules exhibits **maximum** boiling point due to extensive three-dimensional intermolecular hydrogen bonding (up to $4$ H-bonds per molecule)?
    a) $\text{NH}_3$
    b) $\text{HF}$
    c) $\text{H}_2\text{O}$
    d) $\text{H}_2\text{S}$

12. **[Practice Question]** Which statement best explains why **ice floats on liquid water**?
    a) Water molecules decompose slightly on freezing
    b) Hydrogen bonding in ice locks molecules into an open hexagonal cage with empty spaces, lowering density
    c) Covalent bonds break when water freezes
    d) Ice contains intramolecular hydrogen bonds only

13. **[Practice Question]** Which of the following compounds exhibits **intramolecular** hydrogen bonding?
    a) *p*-nitrophenol
    b) Ethanol ($\text{C}_2\text{H}_5\text{OH}$)
    c) *o*-nitrophenol
    d) Ammonia ($\text{NH}_3$)

14. **[Practice Question]** Which species is **isoelectronic** with $\text{N}_2$ and therefore also has bond order $3$ and diamagnetic nature?
    a) $\text{O}_2$
    b) $\text{CO}$
    c) $\text{NO}$
    d) $\text{B}_2$

15. **[Practice Question]** Among the following species, identify the **diamagnetic** one:
    a) $\text{O}_2$
    b) $\text{O}_2^-$
    c) $\text{NO}$
    d) $\text{O}_2^{2-}$

#### Answer Key

1. d
2. b
3. b
4. c
5. d
6. b
7. a
8. c
9. d
10. a
11. c
12. b
13. c
14. b
15. d

#### Step-by-Step Solutions

1. **d:** Compute total electrons and apply the "14 = 3" triangle: $\text{O}_2^+$ ($15\text{ e}^-$) has $\text{BO} = 2.5$ (paramagnetic, $1$ unpaired $\text{e}^-$); $\text{N}_2^-$ ($15\text{ e}^-$) has $\text{BO} = 2.5$ (paramagnetic, $1$ unpaired $\text{e}^-$). For comparison: $\text{O}_2^-$ ($\text{BO} = 1.5$), $\text{N}_2^+$ ($\text{BO} = 2.5$), $\text{N}_2^{2-}$ ($\text{BO} = 2.0$, diamagnetic).
2. **b:** Statement A is true (H attached to highly EN atom such as F, O, or N). B is false (*o*-nitrophenol has **intramolecular** H-bonding). C is false ($\text{HF}$ forms **intermolecular** H-bonding). D is true (strongest in solid, weakest in gas). E is true (strongly controls b.p., m.p., density, viscosity). Thus **A, D, E only**.
3. **b:** Destructive interference (out-of-phase subtraction) of two atomic wave functions produces an antibonding MO with a node between nuclei: $\sigma^* = \psi_A - \psi_B$. (Constructive addition $\psi_A + \psi_B$ gives bonding $\sigma$.)
4. **c:** Check each transition: $\text{NO}\ (15\text{ e}^-, \text{BO } 2.5, \text{para}) \to \text{NO}^+\ (14\text{ e}^-, \text{BO } 3.0, \text{dia})$ — bond order increases AND changes from paramagnetic to diamagnetic! ($\text{O}_2 \to \text{O}_2^+$ stays para; $\text{O}_2 \to \text{O}_2^{2-}$ drops BO $2 \to 1$; $\text{N}_2 \to \text{N}_2^+$ drops BO $3 \to 2.5$.)
5. **d:** $\text{Be}_2$ has $8$ electrons: $\sigma 1s^2 \sigma^* 1s^2 \sigma 2s^2 \sigma^* 2s^2$. Here $N_b = 4$ and $N_a = 4$, giving $\text{BO} = 0$, so $\text{Be}_2$ does not exist. ($\text{He}_2^+$ and $\text{He}_2^-$ have $\text{BO} = 0.5$; $\text{O}_2^{2-}$ has $\text{BO} = 1$.)
6. **b:** $\text{C}_2$ has $12$ electrons ($\le 14$ ordering): $\sigma 1s^2 \sigma^* 1s^2 \sigma 2s^2 \sigma^* 2s^2 (\pi 2p_x^2 = \pi 2p_y^2)$. Thus $N_b = 8, N_a = 4 \Rightarrow \text{BO} = 2$, zero unpaired electrons (diamagnetic), and both bonding orbitals above $\sigma^* 2s$ are **$\pi$ orbitals** ($2\pi$ bonds only!).
7. **a:** $\text{B}_2$ has $10$ electrons ($\le 14$ ordering): the last $2$ electrons occupy degenerate $\pi 2p_x^1 = \pi 2p_y^1$ singly by Hund's rule → $\text{BO} = (6 - 4)/2 = 1$ and $2$ unpaired electrons (paramagnetic).
8. **c:** $\text{O}_2$ ($16\text{ e}^-$) has $n = 2$ unpaired electrons in $\pi^* 2p_x^1 = \pi^* 2p_y^1$. Thus $\mu_m = \sqrt{n(n+2)} = \sqrt{2(4)} = \sqrt{8} \approx 2.83\text{ BM}$.
9. **d:** Above $14$ electrons ($\text{O}_2, \text{F}_2, \text{Ne}_2$), $2s$–$2p$ mixing is negligible, so $\sigma 2p_z$ drops **below** $\pi 2p_x = \pi 2p_y$. For $\le 14$ electrons ($\text{B}_2, \text{C}_2, \text{N}_2$), $\pi 2p$ lies below $\sigma 2p_z$.
10. **a:** Bond order decreases in the series $\text{O}_2^+\ (2.5) > \text{O}_2\ (2.0) > \text{O}_2^-\ (1.5) > \text{O}_2^{2-}\ (1.0)$. Since bond length varies inversely with bond order, $\text{O}_2^+ < \text{O}_2 < \text{O}_2^- < \text{O}_2^{2-}$.
11. **c:** Each $\text{H}_2\text{O}$ molecule has $2$ H-bond donor protons and $2$ lone-pair acceptor sites on oxygen, forming up to $4$ H-bonds per molecule in a 3D network, pushing its boiling point to $100^\circ\text{C}$ (higher than $\text{HF}\ 19.5^\circ\text{C}$, $\text{NH}_3\ -33^\circ\text{C}$, and $\text{H}_2\text{S}\ -60^\circ\text{C}$).
12. **b:** In solid ice, directional tetrahedral H-bonds lock water molecules into an open hexagonal cage containing large vacant pockets. Volume expands on freezing, lowering density below liquid water, so ice floats.
13. **c:** In *o*-nitrophenol, adjacent $-\text{OH}$ and $-\text{NO}_2$ groups form a $6$-membered ring via an **intramolecular** H-bond. The other three form **intermolecular** H-bonds between separate molecules.
14. **b:** $\text{N}_2$ has $7 + 7 = 14$ electrons. $\text{CO}$ has $6 + 8 = 14$ electrons — isoelectronic with $\text{N}_2$, hence $\text{BO} = 3$ and diamagnetic. ($\text{O}_2 = 16$, $\text{NO} = 15$, $\text{B}_2 = 10$.)
15. **d:** $\text{O}_2^{2-}$ has $18$ electrons: both $\pi^* 2p_x$ and $\pi^* 2p_y$ are completely paired ($\pi^* 2p_x^2 = \pi^* 2p_y^2$), so $n = 0$ → **diamagnetic**. ($\text{O}_2$: $2$ unpaired; $\text{O}_2^-$ and $\text{NO}$: $1$ unpaired each.)

---
## Unit-End Practice Set (40 Questions)

1. **[JEE Main 2026]** Given below are statements about some molecules/ions. Identify the **CORRECT** statements.
   A. The dipole moment value of $\text{NF}_3$ is higher than that of $\text{NH}_3$.
   B. The dipole moment value of $\text{BeH}_2$ is zero.
   C. The bond order of $\text{O}_2^{2-}$ and $\text{F}_2$ is the same.
   D. The formal charge on the central oxygen atom of ozone is $-1$.
   E. In $\text{NO}_2$, all three atoms satisfy the octet rule, hence it is very stable.
   Choose the correct answer from the options given below:
   a) A, C and D only
   b) B, C and D only
   c) B and C only
   d) A, B, C, D and E

2. **[JEE Main 2024]** Choose the **polar** molecule from the following:
   a) $\text{CCl}_4$
   b) $\text{CO}_2$
   c) $\text{CH}_2=\text{CH}_2$
   d) $\text{CHCl}_3$

3. **[JEE Main 2024]** Which of the following is **least ionic**?
   a) $\text{BaCl}_2$
   b) $\text{AgCl}$
   c) $\text{KCl}$
   d) $\text{CoCl}_2$

4. **[JEE Main 2023]** The pair from the following pairs having **both** compounds with net non-zero dipole moment is:
   a) $1,4$-Dichlorobenzene, $1,3$-Dichlorobenzene
   b) *cis*-2-butene, *trans*-2-butene
   c) $\text{CH}_2\text{Cl}_2, \text{CHCl}_3$
   d) Benzene, anisidine

5. **[JEE Main 2025]** Which of the following statements are true with respect to $\text{H}_2\text{O}, \text{NH}_3$, and $\text{CH}_4$?
   A. The central atoms of all the molecules are $sp^3$ hybridized.
   B. The $\text{H}-\text{O}-\text{H}, \text{H}-\text{N}-\text{H}$, and $\text{H}-\text{C}-\text{H}$ angles in the above molecules are $104.5^\circ, 107.5^\circ$, and $109.5^\circ$, respectively.
   C. The increasing order of dipole moment is $\text{CH}_4 < \text{NH}_3 < \text{H}_2\text{O}$.
   D. Both $\text{H}_2\text{O}$ and $\text{NH}_3$ are Lewis acids and $\text{CH}_4$ is a Lewis base.
   E. A solution of $\text{NH}_3$ in $\text{H}_2\text{O}$ is basic. In this solution, $\text{NH}_3$ and $\text{H}_2\text{O}$ act as Lowry–Brønsted acid and base, respectively.
   Choose the correct answer from the options given below:
   a) A, B and C only
   b) A, D and E only
   c) C, D and E only
   d) A, B, C and E only

6. **[JEE Main 2026]** Identify the molecule (X) with the maximum number of lone pairs of electrons (obtained using Lewis dot structure) among $\text{HNO}_3, \text{H}_2\text{SO}_4, \text{NF}_3$, and $\text{O}_3$. Choose the correct bond angle made by the central atom of the molecule (X).
   a) $116^\circ$
   b) $102^\circ$
   c) $107^\circ$
   d) $120^\circ$

7. **[JEE Main 2026]** Among the following, the **CORRECT** combinations are:
   A. $\text{IF}_3 \to$ T-shaped ($sp^3d$)
   B. $\text{IF}_5 \to$ Square pyramidal ($sp^3d^2$)
   C. $\text{IF}_7 \to$ Pentagonal bipyramidal ($sp^3d^3$)
   D. $\text{ClO}_4^- \to$ Square planar ($sp^2d$)
   Choose the correct answer from the options given below:
   a) B, C and D only
   b) A and B only
   c) A, B and C only
   d) A, B, C and D

8. **[JEE Main 2025]** In $3,3$-dimethylhex-1-ene-4-yne, there are \_\_\_ $sp^3$, \_\_\_ $sp^2$, and \_\_\_ $sp$ hybridized carbon atoms respectively:
   a) 4, 2, 2
   b) 3, 3, 2
   c) 2, 4, 2
   d) 2, 2, 4

9. **[JEE Main 2025]** In $\text{SO}_2, \text{NO}_2^-$, and $\text{N}_3^-$, the hybridizations at the central atom are respectively:
   a) $sp^2, sp^2$ and $sp$
   b) $sp^2, sp$ and $sp$
   c) $sp^2, sp^2$ and $sp^2$
   d) $sp, sp^2$ and $sp$

10. **[JEE Main 2024]** The correct increasing order for bond angles among $\text{BF}_3, \text{PF}_3$, and $\text{ClF}_3$ is:
    a) $\text{BF}_3 < \text{PF}_3 < \text{ClF}_3$
    b) $\text{ClF}_3 < \text{PF}_3 < \text{BF}_3$
    c) $\text{PF}_3 < \text{BF}_3 < \text{ClF}_3$
    d) $\text{BF}_3 = \text{PF}_3 < \text{ClF}_3$

11. **[JEE Main 2023]** Given below are two statements:
    Statement I: $\text{SO}_2$ and $\text{H}_2\text{O}$ both possess V-shaped structure.
    Statement II: The bond angle of $\text{SO}_2$ is less than that of $\text{H}_2\text{O}$.
    In the light of the above statements, choose the most appropriate answer from the options given below:
    a) Both Statement I and Statement II are incorrect
    b) Both Statement I and Statement II are correct
    c) Statement I is incorrect but Statement II is correct
    d) Statement I is correct but Statement II is incorrect

12. **[JEE Main 2021]** Identify the species having **one $\pi$-bond** and the **maximum number of canonical forms** from the following:
    a) $\text{SO}_3$
    b) $\text{O}_2$
    c) $\text{SO}_2$
    d) $\text{CO}_3^{2-}$

13. **[JEE Main 2021]** Which of the following are **isostructural** pairs?
    (A) $\text{SO}_4^{2-}$ and $\text{CrO}_4^{2-}$
    (B) $\text{SiCl}_4$ and $\text{TiCl}_4$
    (C) $\text{NH}_3$ and $\text{NO}_3^-$
    (D) $\text{BCl}_3$ and $\text{BrCl}_3$
    a) A and C only
    b) A and B only
    c) B and C only
    d) C and D only

14. **[JEE Main 2021]** The correct shape and $\text{I}-\text{I}-\text{I}$ bond angles respectively in the $\text{I}_3^-$ ion are:
    a) Trigonal planar; $120^\circ$
    b) Distorted trigonal planar; $135^\circ$ and $90^\circ$
    c) Linear; $180^\circ$
    d) T-shaped; $180^\circ$ and $90^\circ$

15. **[JEE Main 2025]** Which of the following linear combinations of atomic orbitals will lead to the formation of molecular orbitals in homonuclear diatomic molecules (internuclear axis in the $z$-direction)?
    A. $2p_z$ and $2p_x$
    B. $2s$ and $2p_x$
    C. $3d_{xy}$ and $3d_{x^2-y^2}$
    D. $2s$ and $2p_z$
    E. $2p_z$ and $3d_{x^2-y^2}$
    Choose the correct answer from the options given below:
    a) A and B only
    b) D only
    c) E only
    d) C and D only

16. **[JEE Main 2024]** Given below are two statements:
    Statement (I): A $\pi$ bonding MO has lower electron density above and below the internuclear axis.
    Statement (II): The $\pi^*$ antibonding MO has a node between the nuclei.
    In the light of the above statements, choose the most appropriate answer from the options given below:
    a) Both Statement I and Statement II are false
    b) Both Statement I and Statement II are true
    c) Statement I is false but Statement II is true
    d) Statement I is true but Statement II is false

17. **[JEE Main 2024]** The linear combination of atomic orbitals to form molecular orbitals takes place only when the combining atomic orbitals:
    A. have the same energy
    B. have the minimum overlap
    C. have the same symmetry about the molecular axis
    D. have different symmetry about the molecular axis
    Choose the most appropriate answer from the options given below:
    a) A, B, C only
    b) A and C only
    c) B, C, D only
    d) B and D only

18. **[JEE Main 2023]** The bond order and magnetic property of the acetylide ion ($\text{HC}\equiv\text{C}^-$) are the same as that of:
    a) $\text{O}_2^+$
    b) $\text{N}_2^+$
    c) $\text{NO}^+$
    d) $\text{O}_2^-$

19. **[JEE Main 2021]** The number of **paramagnetic** oxides among the following is:
    $\text{Li}_2\text{O}, \text{CaO}, \text{Na}_2\text{O}_2, \text{KO}_2, \text{MgO}$, and $\text{K}_2\text{O}$
    a) 1
    b) 2
    c) 3
    d) 0

20. **[JEE Main 2021]** Given below are two statements: one is labelled as Assertion A and the other is labelled as Reason R.
    Assertion A: Dipole–dipole interactions are the only non-covalent interactions resulting in hydrogen bond formation.
    Reason R: Fluorine is the most electronegative element and hydrogen bonds in $\text{HF}$ are symmetrical.
    Choose the most appropriate option:
    a) A is false but R is true
    b) Both A and R are true and R is the correct explanation of A
    c) A is true but R is false
    d) Both A and R are true and R is not the correct explanation of A

21. **[Practice Question]** In the Lewis structure of the nitrate ion ($\text{NO}_3^-$) drawn with one $\text{N}=\text{O}$ double bond and two $\text{N}-\text{O}$ single bonds, what is the **formal charge on the central nitrogen atom**?
    a) $-1$
    b) $0$
    c) $+2$
    d) $+1$

22. **[Practice Question]** Which pair consists **only** of electron-deficient (incomplete-octet) molecules?
    a) $\text{BeCl}_2$ and $\text{BF}_3$
    b) $\text{BF}_3$ and $\text{SF}_6$
    c) $\text{NO}$ and $\text{PCl}_5$
    d) $\text{CO}_2$ and $\text{CH}_4$

23. **[Practice Question]** Which isomer of dichlorobenzene has the **highest** net dipole moment?
    a) *p*-dichlorobenzene ($1,4$)
    b) *m*-dichlorobenzene ($1,3$)
    c) All three isomers have the same dipole moment
    d) *o*-dichlorobenzene ($1,2$)

24. **[Practice Question]** Based on Fajan's rules, which alkali halide is expected to be **most covalent** and therefore **most soluble** in a nonpolar organic solvent?
    a) $\text{LiI}$
    b) $\text{LiF}$
    c) $\text{CsF}$
    d) $\text{NaCl}$

25. **[Practice Question]** The correct **decreasing** order of lattice enthalpy magnitude for the sodium halides is:
    a) $\text{NaI} > \text{NaBr} > \text{NaCl} > \text{NaF}$
    b) $\text{NaF} > \text{NaCl} > \text{NaBr} > \text{NaI}$
    c) $\text{NaCl} > \text{NaF} > \text{NaBr} > \text{NaI}$
    d) $\text{NaF} > \text{NaI} > \text{NaBr} > \text{NaCl}$

26. **[Practice Question]** Which diatomic molecule has the **highest bond dissociation enthalpy**?
    a) $\text{F}_2$
    b) $\text{Cl}_2$
    c) $\text{O}_2$
    d) $\text{N}_2$

27. **[Practice Question]** In the trigonal bipyramidal molecule $\text{PCl}_3\text{F}_2$, the two more electronegative fluorine atoms occupy the **axial** positions and the three chlorine atoms occupy the **equatorial** positions. What is the net dipole moment of this molecule?
    a) Zero ($\mu = 0$)
    b) Equal to $2\mu_{\text{P}-\text{F}}$
    c) Equal to $3\mu_{\text{P}-\text{Cl}}$
    d) Non-zero, pointing toward Cl

28. **[Practice Question]** What are the steric number and hybridization of xenon in $\text{XeF}_6$ (distorted octahedral geometry)?
    a) $\text{SN} = 6$, $sp^3d^2$
    b) $\text{SN} = 5$, $sp^3d$
    c) $\text{SN} = 6$, $dsp^2$
    d) $\text{SN} = 7$, $sp^3d^3$

29. **[Practice Question]** Which Group-15 hydride possesses the **largest** $\text{H}-\text{E}-\text{H}$ bond angle?
    a) $\text{PH}_3$
    b) $\text{NH}_3$
    c) $\text{AsH}_3$
    d) $\text{SbH}_3$

30. **[Practice Question]** In which of the following molecules are **all** bond angles strictly equal to one another?
    a) $\text{SiCl}_4$
    b) $\text{SF}_4$
    c) $\text{PCl}_5$
    d) $\text{ClF}_3$

31. **[Practice Question]** In the gaseous $\text{SO}_3$ molecule ($sp^2$, trigonal planar), the three $\pi$ bonds between sulfur and oxygen consist of:
    a) Three $p\pi-p\pi$ bonds
    b) Three $p\pi-d\pi$ bonds
    c) One $p\pi-p\pi$ bond and two $p\pi-d\pi$ bonds
    d) Two $p\pi-p\pi$ bonds and one $p\pi-d\pi$ bond

32. **[Practice Question]** The average $\text{P}-\text{O}$ bond order in the phosphate ion ($\text{PO}_4^{3-}$) due to resonance is:
    a) $1.00$
    b) $1.50$
    c) $1.75$
    d) $1.25$

33. **[Practice Question]** Which pair consists of two species whose central atoms are **both $sp^3$ hybridized**, yet they have **different** molecular shapes?
    a) $\text{CH}_4$ and $\text{CCl}_4$
    b) $\text{H}_2\text{O}$ and $\text{NH}_3$
    c) $\text{NH}_4^+$ and $\text{BF}_4^-$
    d) $\text{SiH}_4$ and $\text{GeH}_4$

34. **[Practice Question]** How many distinct $90^\circ$ $\text{F}-\text{S}-\text{F}$ bond angles exist in a regular octahedral $\text{SF}_6$ molecule?
    a) 6
    b) 8
    c) 10
    d) 12

35. **[Practice Question]** According to MOT, the cyanide ion ($\text{CN}^-$) has bond order and magnetic character equal to:
    a) $\text{BO} = 3$, diamagnetic
    b) $\text{BO} = 2.5$, paramagnetic
    c) $\text{BO} = 2$, diamagnetic
    d) $\text{BO} = 3$, paramagnetic

36. **[Practice Question]** Which species among the following has a bond order of **$1.5$**?
    a) $\text{O}_2^+$
    b) $\text{N}_2^+$
    c) $\text{O}_2^-$
    d) $\text{CO}$

37. **[Practice Question]** The correct **decreasing** order of bond stability (bond energy) among $\text{N}_2, \text{N}_2^+$, and $\text{N}_2^-$ is:
    a) $\text{N}_2 > \text{N}_2^+ > \text{N}_2^-$
    b) $\text{N}_2 > \text{N}_2^- > \text{N}_2^+$
    c) $\text{N}_2^+ > \text{N}_2 > \text{N}_2^-$
    d) $\text{N}_2^- > \text{N}_2^+ > \text{N}_2$

38. **[Practice Question]** How many **nodal planes** are present in a $\pi^* 2p_x$ antibonding molecular orbital (taking $z$ as the internuclear axis)?
    a) 1
    b) 2
    c) 3
    d) 0

39. **[Practice Question]** Which liquid has the **highest viscosity and boiling point** at room temperature due to having the greatest number of hydrogen-bonding $-\text{OH}$ groups per molecule?
    a) Ethanol ($\text{CH}_3\text{CH}_2\text{OH}$)
    b) Ethylene glycol ($\text{HOCH}_2\text{CH}_2\text{OH}$)
    c) Glycerol ($\text{HOCH}_2\text{CH(OH)CH}_2\text{OH}$)
    d) Dimethyl ether ($\text{CH}_3\text{OCH}_3$)

40. **[Practice Question]** In the crystal structure of solid ice, each $\text{H}_2\text{O}$ molecule is directly connected by hydrogen bonds to how many neighboring $\text{H}_2\text{O}$ molecules?
    a) 2
    b) 3
    c) 6
    d) 4

### Answer Key

1. c
2. d
3. b
4. c
5. a
6. b
7. c
8. a
9. a
10. b
11. d
12. d
13. b
14. c
15. b
16. c
17. b
18. c
19. a
20. c
21. d
22. a
23. d
24. a
25. b
26. d
27. a
28. d
29. b
30. a
31. c
32. d
33. b
34. d
35. a
36. c
37. a
38. b
39. c
40. d

### Detailed Explanations

1. **c:** Statement A is false ($\mu(\text{NH}_3) = 1.47\text{ D} > \mu(\text{NF}_3) = 0.24\text{ D}$). B is true ($\text{BeH}_2$ is linear, $sp$, equal and opposite dipoles cancel, $\mu = 0$). C is true ($\text{O}_2^{2-}$ and $\text{F}_2$ both have $18\text{ e}^-$, so both have $\text{BO} = 1$). D is false (central O in ozone has $\text{FC} = 6 - 2 - 3 = +1$). E is false ($\text{NO}_2$ has $17$ valence electrons — odd-electron species). Thus **B and C only**.
2. **d:** $\text{CCl}_4$ (tetrahedral), $\text{CO}_2$ (linear), and $\text{CH}_2=\text{CH}_2$ (symmetric planar) all have exact dipole cancellation ($\mu = 0$). $\text{CHCl}_3$ is unsymmetric tetrahedral ($\mu \approx 1.04\text{ D}$) → **polar**.
3. **b:** $\text{Ag}^+$ has a pseudo-noble-gas configuration ($4d^{10}$). Poor shielding by $d$-electrons increases its effective nuclear charge and polarizing power (Fajan's rule), giving $\text{AgCl}$ strong covalent character → **least ionic** among the four.
4. **c:** Both $\text{CH}_2\text{Cl}_2$ ($\mu \approx 1.60\text{ D}$) and $\text{CHCl}_3$ ($\mu \approx 1.04\text{ D}$) are asymmetric tetrahedral molecules with non-zero dipole moments. In (a) $1,4$-dichlorobenzene has $\mu = 0$; in (b) *trans*-2-butene has $\mu = 0$; in (d) benzene has $\mu = 0$.
5. **a:** A is true ($\text{H}_2\text{O}, \text{NH}_3, \text{CH}_4$ all have $\text{SN} = 4 \Rightarrow sp^3$). B is true (angles compress with lone pairs: $104.5^\circ, 107.5^\circ\ [\approx 107^\circ], 109.5^\circ$). C is true ($\text{CH}_4\ 0 < \text{NH}_3\ 1.47 < \text{H}_2\text{O}\ 1.85\text{ D}$). D is false ($\text{H}_2\text{O}$ and $\text{NH}_3$ are Lewis **bases**). E is false ($\text{NH}_3$ acts as Brønsted **base**, $\text{H}_2\text{O}$ acts as Brønsted acid). Thus **A, B and C only**.
6. **b:** Count **total** lone pairs in each Lewis structure: $\text{HNO}_3 = 7$, $\text{H}_2\text{SO}_4 = 8$, $\text{O}_3 = 6$, and **$\text{NF}_3 = 10$** ($1$ on N + $3 \times 3$ on F). Central N in $\text{NF}_3$ is $sp^3$ ($3\text{ bp} + 1\text{ lp}$); electronegative F atoms pull bonding pairs away from N, lowering bp–bp repulsion and shrinking the $\text{F}-\text{N}-\text{F}$ angle to $\approx \mathbf{102^\circ}$.
7. **c:** $\text{IF}_3$ ($\text{SN} = 5$, $3\text{ bp} + 2\text{ lp}$) is T-shaped ($sp^3d$, correct). $\text{IF}_5$ ($\text{SN} = 6$, $5\text{ bp} + 1\text{ lp}$) is square pyramidal ($sp^3d^2$, correct). $\text{IF}_7$ ($\text{SN} = 7$, $7\text{ bp} + 0\text{ lp}$) is pentagonal bipyramidal ($sp^3d^3$, correct). $\text{ClO}_4^-$ ($\text{SN} = 4$) is **tetrahedral ($sp^3$)**, not square planar — so D is false.
8. **a:** Structure of $3,3$-dimethylhex-1-ene-4-yne: $\text{CH}_2=\text{CH}-\text{C(CH}_3)_2-\text{C}\equiv\text{C}-\text{CH}_3$. Hybridizations: C1, C2 = **$sp^2$ ($2$)**; C4, C5 = **$sp$ ($2$)**; C3, two $-\text{CH}_3$ on C3, and C6 = **$sp^3$ ($4$)**. Order ($sp^3, sp^2, sp$) = **4, 2, 2**.
9. **a:** $\text{SO}_2$: $2\sigma + 1\text{ lp} = \text{SN } 3 \Rightarrow sp^2$. $\text{NO}_2^-$: $2\sigma + 1\text{ lp} = \text{SN } 3 \Rightarrow sp^2$. $\text{N}_3^-$: $2\sigma + 0\text{ lp} = \text{SN } 2 \Rightarrow sp$.
10. **b:** $\text{ClF}_3$ (T-shaped, $sp^3d$, $2\text{ lp}$): $\sim 87.5^\circ$. $\text{PF}_3$ (pyramidal, $sp^3$, $1\text{ lp}$): $\sim 97^\circ$. $\text{BF}_3$ (trigonal planar, $sp^2$, $0\text{ lp}$): $120^\circ$. Increasing order: $\text{ClF}_3 < \text{PF}_3 < \text{BF}_3$.
11. **d:** Both $\text{SO}_2$ ($sp^2$, $2\text{ bp} + 1\text{ lp}$) and $\text{H}_2\text{O}$ ($sp^3$, $2\text{ bp} + 2\text{ lp}$) are V-shaped (bent), so Statement I is true. However, $\text{SO}_2$ has bond angle $\sim 119.5^\circ$ vs $\text{H}_2\text{O}$'s $104.5^\circ$, so Statement II is false.
12. **d:** $\text{SO}_3$ has $3\pi$ bonds, $\text{SO}_2$ has $2\pi$ bonds, $\text{O}_2$ has $1\pi$ bond ($1$ form only), while **$\text{CO}_3^{2-}$** has **$1\pi$ bond** delocalized across **$3$ equivalent canonical forms**!
13. **b:** (A) $\text{SO}_4^{2-}$ and $\text{CrO}_4^{2-}$ are both tetrahedral. (B) $\text{SiCl}_4$ and $\text{TiCl}_4$ are both tetrahedral. (C) $\text{NH}_3$ is pyramidal while $\text{NO}_3^-$ is trigonal planar. (D) $\text{BCl}_3$ is trigonal planar while $\text{BrCl}_3$ is T-shaped. Thus **A and B only**.
14. **c:** For $\text{I}_3^-$: $\text{SN} = \frac{1}{2}(7 + 2 + 1) = 5$ ($sp^3d$), with $2\text{ bp} + 3\text{ lp}$. All $3$ lone pairs occupy equatorial positions, leaving the $3$ iodine atoms **linear** with $\text{I}-\text{I}-\text{I} = \mathbf{180^\circ}$.
15. **b:** With $z$ as the internuclear axis, only pair **D ($2s$ and $2p_z$)** shares the same $\sigma$-symmetry along $z$ and yields non-zero constructive/destructive overlap. All other pairs have mismatched symmetry ($\sigma$ with $\pi$, $\sigma$ with $\delta$, or orthogonally rotated $\delta$ orbitals) giving zero net overlap.
16. **c:** A $\pi$ bonding MO concentrates **higher** (not lower) electron density above and below the internuclear axis — Statement I is false. A $\pi^*$ antibonding MO has a nodal plane between the nuclei perpendicular to the axis (plus the nodal plane containing the axis) — Statement II is true.
17. **b:** LCAO requires combining atomic orbitals to have **same/comparable energy (A)**, **maximum** (not minimum) overlap, and **same symmetry about the molecular axis (C)**. Thus **A and C only**.
18. **c:** Acetylide ion ($\text{HC}\equiv\text{C}^-$) has $14$ total electrons (isoelectronic with $\text{N}_2$): $\text{BO} = 3$, diamagnetic. $\text{NO}^+$ also has $7 + 8 - 1 = 14$ electrons: $\text{BO} = 3$, diamagnetic!
19. **a:** $\text{Li}_2\text{O}, \text{CaO}, \text{MgO}, \text{K}_2\text{O}$ contain $\text{O}^{2-}$ (diamagnetic); $\text{Na}_2\text{O}_2$ contains $\text{O}_2^{2-}$ ($18\text{ e}^-$, diamagnetic). Only **$\text{KO}_2$** contains superoxide $\text{O}_2^-$ ($17\text{ e}^-$, $1$ unpaired $\text{e}^-$, paramagnetic). Count = **1**.
20. **c:** Per NCERT/JEE Main official key, Assertion A is taken as true (hydrogen bonding is a special strong dipole–dipole interaction). Reason R is false because although fluorine is the most electronegative element, hydrogen bonds in $\text{HF}$ are **asymmetric** (the covalent $\text{H}-\text{F}$ bond is shorter than the $\text{H}\cdot s\text{F}$ hydrogen bond).
21. **d:** For central N in $\text{NO}_3^-$ ($1$ double + $2$ single bonds, $0$ lone pairs): $V = 5, L = 0, B = 8 \Rightarrow \text{FC} = 5 - 0 - \frac{8}{2} = \mathbf{+1}$.
22. **a:** $\text{BeCl}_2$ ($4\text{ e}^-$ around Be) and $\text{BF}_3$ ($6\text{ e}^-$ around B) both have incomplete octets. ($\text{SF}_6, \text{PCl}_5$ are expanded octets; $\text{NO}$ is odd-electron; $\text{CO}_2, \text{CH}_4$ obey the octet rule.)
23. **d:** For two equal $\text{C}-\text{Cl}$ bond dipoles $\mu_0$ at angle $\theta$, $\mu_{\text{net}} = 2\mu_0\cos(\theta/2)$. *o*-dichlorobenzene ($\theta = 60^\circ$) gives $\sqrt{3}\mu_0$ (largest!), *m*- ($120^\circ$) gives $\mu_0$, and *p*- ($180^\circ$) gives $0$.
24. **a:** Fajan's rules favor covalent character for the **smallest cation ($\text{Li}^+$)** combined with the **largest, most polarizable anion ($\text{I}^-$)**. Thus $\text{LiI}$ is the most covalent and most soluble in nonpolar organic solvents.
25. **b:** All four salts have $1+$ and $1-$ ions with the same $\text{Na}^+$ cation. As anion radius grows ($\text{F}^- < \text{Cl}^- < \text{Br}^- < \text{I}^-$), $r_+ + r_-$ increases and lattice enthalpy $|U| \propto 1/(r_+ + r_-)$ decreases: $\text{NaF} > \text{NaCl} > \text{NaBr} > \text{NaI}$.
26. **d:** $\text{N}_2$ has a triple bond ($\text{BO} = 3$), giving an extraordinarily high bond dissociation enthalpy of $945\text{ kJ mol}^{-1}$ (vs $\text{O}_2\ 498$, $\text{Cl}_2\ 243$, $\text{F}_2\ 159\text{ kJ mol}^{-1}$).
27. **a:** The two axial $\text{P}-\text{F}$ dipoles point straight opposite ($180^\circ$) and cancel identically; the three equatorial $\text{P}-\text{Cl}$ dipoles lie symmetrically $120^\circ$ apart in one plane and also cancel identically → $\mu_{\text{net}} = \mathbf{0}$.
28. **d:** For $\text{XeF}_6$: $\text{SN} = \frac{1}{2}(8 + 6) = \mathbf{7}$ ($6\text{ bp} + 1\text{ lp}$) → **$sp^3d^3$** hybridization, giving a distorted octahedral shape.
29. **b:** As the central atom becomes more electronegative down/up Group 15 ($\text{Sb} < \text{As} < \text{P} < \text{N}$), bond pairs are pulled closer to the central atom, intensifying bp–bp repulsion and widening the bond angle: $\text{NH}_3\ (107^\circ) > \text{PH}_3\ (93.5^\circ) > \text{AsH}_3\ (91.8^\circ) > \text{SbH}_3\ (91.3^\circ)$.
30. **a:** $\text{SiCl}_4$ is regular tetrahedral — all six $\text{Cl}-\text{Si}-\text{Cl}$ angles are strictly $109.5^\circ$. ($\text{PCl}_5$ has $90^\circ, 120^\circ, 180^\circ$; $\text{SF}_4$ and $\text{ClF}_3$ are distorted with unequal angles.)
31. **c:** Sulfur ($sp^2$) uses one unhybridized $3p$ orbital to form **$1$ $p\pi-p\pi$ bond** with one oxygen, and two vacant $3d$ orbitals to form **$2$ $p\pi-d\pi$ bonds** with the remaining two oxygens.
32. **d:** In $\text{PO}_4^{3-}$, one $\text{P}=\text{O}$ double bond and three $\text{P}-\text{O}$ single bonds ($5$ total bonds) are delocalized over $4$ equivalent $\text{P}-\text{O}$ positions: $\text{BO} = 5/4 = \mathbf{1.25}$.
33. **b:** Both $\text{H}_2\text{O}$ ($2\text{ bp} + 2\text{ lp}$) and $\text{NH}_3$ ($3\text{ bp} + 1\text{ lp}$) have $sp^3$-hybridized central atoms, yet $\text{H}_2\text{O}$ is **bent** while $\text{NH}_3$ is **trigonal pyramidal**. (Every other pair is isostructural.)
34. **d:** In an octahedron, there are $4$ equatorial–equatorial $90^\circ$ angles, $4$ angles from the top axial F to each equatorial F, and $4$ angles from the bottom axial F to each equatorial F: $4 + 4 + 4 = \mathbf{12}$ angles of $90^\circ$.
35. **a:** $\text{CN}^-$ has $6 + 7 + 1 = 14$ electrons (isoelectronic with $\text{N}_2$ and $\text{CO}$). Using the "14 = 3" shortcut: **$\text{BO} = 3$, diamagnetic**.
36. **c:** Total electrons and bond orders: $\text{O}_2^+$ ($15\text{ e}^-$, $2.5$), $\text{N}_2^+$ ($13\text{ e}^-$, $2.5$), **$\text{O}_2^-$ ($17\text{ e}^-$, $1.5$)**, $\text{CO}$ ($14\text{ e}^-$, $3.0$).
37. **a:** $\text{N}_2$ has $\text{BO} = 3$ (strongest). Both $\text{N}_2^+$ ($13\text{ e}^-$) and $\text{N}_2^-$ ($15\text{ e}^-$) share $\text{BO} = 2.5$, **but $\text{N}_2^-$ places an extra electron in an antibonding $\pi^* 2p$ orbital**, causing greater destabilization/repulsion. Hence $\text{N}_2 > \text{N}_2^+ > \text{N}_2^-$.
38. **b:** A $\pi^* 2p_x$ antibonding MO has **$2$ nodal planes**: the $yz$-plane (containing the $z$-internuclear axis, shared with $\pi 2p_x$) AND the $xy$-plane (cutting between the two nuclei due to destructive interference).
39. **c:** Glycerol contains **$3$ $-\text{OH}$ groups** per molecule, generating an intense 3D network of intermolecular H-bonds — giving much higher viscosity ($\sim 1.4\text{ Pa}\cdot\text{s}$) and boiling point ($290^\circ\text{C}$) than ethylene glycol ($2$ $-\text{OH}$), ethanol ($1$ $-\text{OH}$), or dimethyl ether ($0$ $-\text{OH}$).
40. **d:** In the tetrahedral open lattice of ice, each oxygen atom uses its $2$ covalently bonded $\text{H}$ atoms as H-bond donors and its $2$ lone pairs as H-bond acceptors — directly H-bonding to **$4$ neighboring $\text{H}_2\text{O}$ molecules**.
