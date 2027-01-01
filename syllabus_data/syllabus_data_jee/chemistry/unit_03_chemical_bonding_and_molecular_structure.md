# Unit 03: Chemical Bonding and Molecular Structure (Sequence 04 of 20 — Official Unit 03 | Physical Chemistry)

> **Branch:** Physical Chemistry
> **Prerequisite Note:** Builds directly on **Unit 02 (Atomic Structure)** and **Unit 09 (Periodicity)** — now that you know how electrons sit inside orbitals and which atoms pull electrons hardest (electronegativity), this unit explains *why* atoms stick together to form every crystal, liquid, gas, and organic molecule! Master this unit well: it unlocks *both* Inorganic Chemistry (Units 10–12) and Organic Chemistry (Units 14–19).

## Complete List of JEE Main Topics in Unit 03
- Kossel–Lewis approach to chemical bond formation, ionic bonding, factors affecting ionic bond formation, and calculation of lattice enthalpy
- Covalent bonding, electronegativity, Fajan's rule, dipole moment, and bond parameters (length, angle, enthalpy)
- Valence Shell Electron Pair Repulsion (VSEPR) theory and shapes of simple molecules
- Quantum mechanical approach to covalent bonding: Valence Bond Theory (VBT), hybridization involving $s$, $p$, and $d$ orbitals, and resonance
- Molecular Orbital Theory (MOT: LCAOs, bonding/antibonding MOs, $\sigma$/$\pi$ bonds, homonuclear diatomics, bond order, bond length/energy, magnetism), metallic bonding, and hydrogen bonding

---

## Topic 3.1: Kossel–Lewis Approach, Ionic Bonding, Lattice Enthalpy & Fajan's Rule

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Why don't atoms just float around alone forever? Look at **noble gases** ($\text{He, Ne, Ar, Kr}$): they are super calm, never react, and have **$8$ electrons** in their outermost shell (except He, which is full with $2$). Every other atom feels "incomplete" until its outer shell looks like a noble gas!

Think of two friends who want **$8$ rupees** each to buy a ticket:
- **Friend A (Sodium, Na)** has **$1$ extra rupee** (beyond a full inner shell of $8$).
- **Friend B (Chlorine, Cl)** has **$7$ rupees** — just **$1$ rupee short**!
- **Solution — Ionic Bond:** Na **gives away** its $1$ rupee to Cl! Now Na becomes **$\text{Na}^+$** (positive, full inner $8$!), Cl becomes **$\text{Cl}^-$** (negative, full outer $8$!), and opposite charges snap together like two strong magnets to build table salt ($\text{NaCl}$)!
- What if *both* friends are short (say two Cl atoms, each with $7$)? Neither wants to give one away permanently—so they **share** $1$ pair in the middle. That is a **covalent bond**!

#### Step-by-Step Concept Mechanism
1. **Kossel–Lewis Approach & The Octet Rule:**
   - Atoms combine by **transferring** (ionic) or **sharing** (covalent) outer (**valence**) electrons to achieve a stable **$8$-electron outer shell** (the **octet rule**; **duplet** of $2$ for H/Li/Be).
   - **Lewis Dot Symbol:** Put one dot around the element symbol for each valence electron (Group 1 $\to 1$ dot, Group 14 $\to 4$ dots, Group 17 $\to 7$ dots).
   - **Coordinate (Dative) Bond:** A special covalent bond where **one** atom supplies *both* shared electrons (drawn as an arrow `A → B`, e.g., $\text{NH}_3 \to \text{BF}_3$, $\text{CO}$, $\text{O}_3$). Once formed, it behaves just like an ordinary covalent bond!
2. **Exceptions to the Octet Rule (Tested Often in JEE!):**
   - **Incomplete octet ($<8\text{ e}^-$ around central atom):** $\text{BeH}_2$ ($4$), $\text{BeCl}_2$ ($4$), $\text{BF}_3$ ($6$), $\text{BCl}_3$ ($6$), $\text{AlCl}_3$ ($6$). *(Electron-deficient — act as **Lewis acids**, eager to accept an electron pair!)*
   - **Odd-electron molecules:** $\text{NO}$ ($11$ total valence $e^-$, $7$ on N), $\text{NO}_2$ ($17$ total, $7$ on N), $\text{ClO}_2$ ($19$ total). Always **paramagnetic**!
   - **Expanded octet ($>8\text{ e}^-$ around central atom — Period 3+ using empty $d$-orbitals!):** $\text{PF}_5$ ($10$), $\text{PCl}_5$ ($10$), $\text{SF}_6$ ($12$), $\text{H}_2\text{SO}_4$ ($12$ on S), $\text{IF}_7$ ($14$).
   - **Classic octet-obeying examples:** $\text{CO}_2, \text{CCl}_4, \text{CH}_4, \text{SiF}_4, \text{CHCl}_3, \text{CBr}_4, \text{C}_2\text{H}_6$.
3. **Ionic (Electrovalent) Bond & Factors Favouring It:**
   An ionic bond forms easily between a reactive **metal** (left side) and a reactive **non-metal** (right side) when **three** energy conditions align:
   - **Low Ionization Enthalpy (IE)** of the metal (easy to lose $e^-$).
   - **High negative Electron Gain Enthalpy ($\Delta_{eg}H$)** of the non-metal (eager to accept $e^-$).
   - **High Lattice Enthalpy ($\Delta_{\text{lattice}}H$)** of the solid crystal (big energy reward when positive and negative ions pack into a 3D grid!).
4. **Lattice Enthalpy ($U$ or $\Delta_{\text{lattice}}H$) & Born–Haber Cycle:**
   - **Definition:** Energy required to completely separate **1 mole** of an ionic solid into its **gaseous ions**:
     $$\text{NaCl}(s) \xrightarrow{+U} \text{Na}^+(g) + \text{Cl}^-(g)$$
   - **Simple Charge–Size Formula:**
     $$U \propto \frac{|q_+ \cdot q_-|}{r_+ + r_-}$$
     Higher ionic charges ($+2, -2$ beats $+1, -1$) and **smaller ion radii** (closer centers!) give **HUGE lattice enthalpy** (e.g., $\text{MgO} \gg \text{NaCl}$, and $\text{NaF} > \text{NaCl} > \text{NaBr} > \text{NaI}$!).
   - **Born–Haber Cycle (Applying Hess's Law to find $U$ indirectly):**
     For $\text{NaCl}(s)$: formation from elements $\Delta_f H^\circ = \Delta_{\text{sub}}H(\text{Na}) + \text{IE}_1(\text{Na}) + \frac{1}{2}\Delta_{\text{diss}}H(\text{Cl}_2) + \Delta_{eg}H(\text{Cl}) + \Delta_{\text{lattice}}H_{\text{form}}$.
     *(Sign watch: Lattice **formation** is negative/exothermic; lattice **dissociation** is positive/endothermic!)*
5. **Fajan's Rule — No Bond Is 100% Ionic!**
   When a tiny, strongly charged **cation ($M^+$)** sits next to a big, squishy **anion ($X^-$)**, the cation **pulls and distorts** the anion's electron cloud toward itself (**polarization**). That sharing creates **covalent character inside an ionic compound!**
   - **4 Conditions for HIGH Covalent Character (Low Ionic Character):**
     - **Small cation** (concentrated positive charge → high polarizing power, e.g., $\text{LiCl} > \text{NaCl} > \text{KCl}$).
     - **Large anion** (loose, easily squished outer cloud → high polarizability, e.g., $\text{LiI} > \text{LiBr} > \text{LiCl} > \text{LiF}$).
     - **High charge** on cation or anion (e.g., $\text{SnCl}_4 > \text{SnCl}_2$, $\text{PbCl}_4 > \text{PbCl}_2$, $\text{SbCl}_5 > \text{SbCl}_3$, **$\text{UF}_6 > \text{UF}_4$**!).
     - **Pseudo noble-gas configuration ($ns^2 np^6 nd^{10}$, 18 outer $e^-$):** Transition cations like **$\text{Ag}^+, \text{Cu}^+, \text{Zn}^{2+}$** have poorly shielding $d^{10}$ electrons, so they polarize *much harder* than same-size noble-gas cations ($\text{K}^+, \text{Na}^+$)! That is why **$\text{AgCl}$ is far less ionic (insoluble in water!) than $\text{KCl}$ or $\text{BaCl}_2$**!

#### Formulas, Reactions, Symbols & Conditions
- Lattice enthalpy scaling: $U \propto \dfrac{|q_+ q_-|}{r_+ + r_-}$ (units: $\text{kJ mol}^{-1}$).
- Born–Haber cycle for $\text{MX}(s)$ (where X is a diatomic halogen):
  $$\Delta_f H^\circ = \Delta_{\text{sub}}H + \text{IE} + \frac{1}{2}D(\text{X–X}) + \Delta_{eg}H - U_{\text{diss}}$$
- **Ionic character order by $|\Delta\text{EN}|$:** Larger electronegativity difference $\implies$ more ionic bond (e.g., $\text{N}_2 < \text{SO}_2 < \text{ClF}_3 < \text{K}_2\text{O} < \text{LiF}$).
- **Fajan's rule:** Higher polarizing power of cation + higher polarizability of anion $\implies$ higher **covalent** character.

#### Common Mistakes & Traps
- **Saying "polarizing power of *anion*":** Wrong! Cations have **polarizing power** (they pull); anions have **polarizability** (they get stretched/distorted)!
- **Reversing $\text{UF}_4$ vs $\text{UF}_6$:** Higher oxidation state ($+6$ vs $+4$) means **more covalent**, so $\text{UF}_6 > \text{UF}_4$ (NOT $\text{UF}_4 > \text{UF}_6$!).
- **Confusing $\text{F}_2$ bond energy with $\text{Cl}_2$:** Remember lone-pair crowding weakens $\text{F–F}$: **$\text{Cl}_2 > \text{Br}_2 > \text{F}_2 > \text{I}_2$**!
- **Forgetting $\frac{1}{2}$ in $\frac{1}{2}\Delta_{\text{diss}}H(\text{Cl}_2)$:** One mole of $\text{NaCl}$ needs only **1 mol Cl atoms**, which comes from **$\frac{1}{2}$ mol $\text{Cl}_2$** molecules!
- **Calling $\text{NO}_2$ octet-complete:** $\text{NO}_2$ has $17$ valence electrons (an **odd number**!) — it is mathematically impossible for every atom to hold an even octet of $8$!

#### JEE Main Speed Shortcuts
- **Fajan's Quick Phrase:** **"Small Cat, Big Ant, Big Charge, $d^{10}$"** → **Small cation, Large anion, High charge, Pseudo-inert ($18\text{ e}^-$)** = **MAXIMUM Covalent**!
- **Octet Exception 2-Second Check:** Count total valence electrons first! **Odd number** (NO, $\text{NO}_2$, $\text{ClO}_2$) = automatic exception! Central atom from **B/Be/Al** = incomplete octet! Period 3+ with **5+ bonds** ($\text{PF}_5, \text{SF}_6, \text{H}_2\text{SO}_4$) = expanded octet!
- **Lattice Energy Comparison:** Check **charge product $|q_+ q_-|$ FIRST** (beats radius almost always!), then compare smaller $r_+ + r_-$.

#### Diagrams

<svg viewBox="0 0 680 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrC31" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#B8860B"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Fajan's Rule: How a Small Cation Pulls &amp; Polarizes a Large Anion</text>

  <rect x="24" y="46" width="286" height="150" rx="10" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="167" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0F9D58">Purely Ionic (Big Cation + Small Anion)</text>
  <circle cx="110" cy="128" r="34" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <text x="110" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#2563EB">K⁺</text>
  <circle cx="218" cy="128" r="24" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="218" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#DC2626">F⁻</text>
  <text x="167" y="182" text-anchor="middle" font-size="10.5" fill="currentColor">Spherical cloud · No distortion · High ionic %</text>

  <line x1="312" y1="120" x2="364" y2="120" stroke="#B8860B" stroke-width="2.2" marker-end="url(#arrC31)"/>
  <text x="338" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B8860B">Polarize</text>

  <rect x="368" y="46" width="288" height="150" rx="10" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="512" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#DC2626">Covalent Character (Small Cat + Big Ant)</text>
  <circle cx="436" cy="128" r="17" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <text x="436" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Li⁺</text>
  <path d="M 464 128 C 470 100, 520 82, 578 96 C 618 106, 618 150, 578 160 C 520 174, 470 156, 464 128 Z" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="550" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#DC2626">I⁻ (distorted!)</text>
  <text x="512" y="182" text-anchor="middle" font-size="10.5" fill="currentColor">Electron cloud pulled in → electron sharing!</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Electron Transfer in $\text{MgO}$)
Show how $\text{Mg}$ ($Z=12$) and $\text{O}$ ($Z=8$) form the ionic compound $\text{MgO}$.
**Solution:**
- $\text{Mg}$: $2, 8, 2$ ($2$ extra electrons beyond neon's octet!).
- $\text{O}$: $2, 6$ ($2$ electrons short of neon's octet!).
- $\text{Mg}$ transfers $2$ electrons to $\text{O}$ → **$\text{Mg}^{2+}$** ($2, 8$) and **$\text{O}^{2-}$** ($2, 8$).
- Charges $+2$ and $-2$ attract strongly to form **$\text{MgO}$**!

#### Example 2 (Absolute Beginner Foundation — Comparing Lattice Enthalpy)
Arrange in decreasing order of lattice enthalpy: $\text{NaF}, \text{NaCl}, \text{MgO}, \text{NaI}$.
**Solution:**
- $\text{MgO}$ has charges $(+2, -2)$ (product $= 4$), beating all $(+1, -1)$ sodium halides (product $= 1$)!
- Among sodium halides, smaller halide ion gives shorter distance $r_+ + r_-$ → stronger lattice: $\text{F}^- < \text{Cl}^- < \text{I}^-$.
- Order: **$\text{MgO} > \text{NaF} > \text{NaCl} > \text{NaI}$**.

#### Example 3 (Application — Applying Fajan's Rule)
Which compound in each pair is **more covalent**? (i) $\text{LiCl}$ vs $\text{CsCl}$; (ii) $\text{FeCl}_2$ vs $\text{FeCl}_3$; (iii) $\text{NaCl}$ vs $\text{CuCl}$.
**Solution:**
- (i) **$\text{LiCl}$** ($\text{Li}^+$ is much smaller than $\text{Cs}^+$ → stronger polarization).
- (ii) **$\text{FeCl}_3$** ($\text{Fe}^{3+}$ has higher charge $+3$ than $\text{Fe}^{2+}$).
- (iii) **$\text{CuCl}$** ($\text{Cu}^+$ has pseudo noble-gas $3d^{10}$ configuration, polarizing $\text{Cl}^-$ strongly!).

#### Example 4 (Application — Born–Haber Calculation of Lattice Enthalpy)
For $\text{NaCl}(s)$, given $\Delta_f H^\circ = -411$, $\Delta_{\text{sub}}H(\text{Na}) = +108$, $\text{IE}_1(\text{Na}) = +496$, $\Delta_{\text{diss}}H(\text{Cl}_2) = +242$, and $\Delta_{eg}H(\text{Cl}) = -349\text{ kJ mol}^{-1}$. Calculate the lattice dissociation enthalpy $U_{\text{diss}}$ of $\text{NaCl}(s)$.
**Solution:**
- Atomization of $\frac{1}{2}\text{ mol Cl}_2 = \frac{1}{2}(+242) = +121\text{ kJ mol}^{-1}$.
- Sum of steps before forming crystal $= 108 + 496 + 121 + (-349) = +376\text{ kJ mol}^{-1}$.
- $\Delta_f H^\circ = +376 - U_{\text{diss}} \implies -411 = 376 - U_{\text{diss}} \implies U_{\text{diss}} = 376 + 411 = \mathbf{+787\text{ kJ mol}^{-1}}$.

#### Example 5 (JEE Main Level — Octet Exceptions Audit)
From $\text{CO}_2, \text{BeCl}_2, \text{SF}_6, \text{NO}, \text{CH}_4, \text{BF}_3$, count how many disobey the octet rule.
**Solution:**
- $\text{CO}_2$: obeys ($8$ on C, O). $\text{CH}_4$: obeys ($8$ on C).
- $\text{BeCl}_2$ ($4$), $\text{BF}_3$ ($6$), $\text{SF}_6$ ($12$), $\text{NO}$ (odd $11\text{ e}^-$ total): all **4 disobey** the octet rule!

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which bond involves complete **transfer** of electrons from a metal to a non-metal?
   a) Covalent bond
   b) Ionic bond
   c) Metallic bond
   d) Hydrogen bond

2. **[Conceptual]** Which molecule obeys the **octet rule** on every non-hydrogen atom?
   a) $\text{BF}_3$
   b) $\text{PCl}_5$
   c) $\text{NO}$
   d) $\text{CCl}_4$

3. **[Conceptual]** Which pair of ions has the **highest lattice enthalpy**?
   a) $\text{Na}^+\text{Cl}^-$
   b) $\text{K}^+\text{Br}^-$
   c) $\text{Mg}^{2+}\text{O}^{2-}$
   d) $\text{Cs}^+\text{I}^-$

4. **[Conceptual]** According to Fajan's rule, **maximum covalent character** occurs when:
   a) Cation is large and anion is small
   b) Cation is small with high charge and anion is large
   c) Both ions have charge $\pm 1$ and huge radii
   d) Cation has a noble-gas configuration only

5. **[Conceptual]** Which of the following halides is the **most covalent**?
   a) $\text{LiF}$
   b) $\text{LiCl}$
   c) $\text{LiBr}$
   d) $\text{LiI}$

6. **[Conceptual]** Why does $\text{Cu}^+$ polarize $\text{Cl}^-$ much more strongly than $\text{Na}^+$?
   a) $\text{Cu}^+$ is much bigger
   b) $\text{Cu}^+$ has poorly shielding $3d^{10}$ (pseudo noble-gas) electrons
   c) $\text{Na}^+$ has $18$ outer electrons
   d) $\text{Cu}^+$ has charge $+2$

7. **[Conceptual]** Which species contains a **coordinate (dative) bond**?
   a) $\text{CH}_4$
   b) $\text{NaCl}$
   c) $\text{NH}_4^+$
   d) $\text{F}_2$

8. **[Conceptual]** In the Born–Haber cycle for forming $1\text{ mol}$ of $\text{KCl}(s)$ from $\text{K}(s)$ and $\text{Cl}_2(g)$, what fraction of $\Delta_{\text{diss}}H(\text{Cl}_2)$ is used?
   a) $2$
   b) $1$
   c) $1/2$
   d) $1/4$

9. **[Conceptual]** Which molecule is **electron-deficient** (acts as a Lewis acid)?
   a) $\text{NH}_3$
   b) $\text{H}_2\text{O}$
   c) $\text{AlCl}_3$
   d) $\text{SF}_6$

10. **[Conceptual]** The correct order of **bond dissociation enthalpy** of the halogens is:
    a) $\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$
    b) $\text{Cl}_2 > \text{F}_2 > \text{Br}_2 > \text{I}_2$
    c) $\text{Cl}_2 > \text{Br}_2 > \text{F}_2 > \text{I}_2$
    d) $\text{I}_2 > \text{Br}_2 > \text{Cl}_2 > \text{F}_2$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** Statement I: The correct order of bond dissociation enthalpy is $\text{Cl}_2 > \text{Br}_2 > \text{F}_2 > \text{I}_2$. Statement II: The correct trend in covalent character of metal halides is $[\text{SnCl}_4 > \text{SnCl}_2]$, $[\text{PbCl}_4 > \text{PbCl}_2]$, and $[\text{UF}_4 > \text{UF}_6]$. Choose the correct option:
    a) Statement I is false but Statement II is true
    b) Both Statement I and Statement II are false
    c) Statement I is true but Statement II is false
    d) Both Statement I and Statement II are true

12. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Arrange the bonds in order of **increasing ionic character** in the molecules $\text{LiF}, \text{K}_2\text{O}, \text{N}_2, \text{SO}_2$, and $\text{ClF}_3$:
    a) $\text{ClF}_3 < \text{N}_2 < \text{SO}_2 < \text{K}_2\text{O} < \text{LiF}$
    b) $\text{LiF} < \text{K}_2\text{O} < \text{ClF}_3 < \text{SO}_2 < \text{N}_2$
    c) $\text{N}_2 < \text{SO}_2 < \text{ClF}_3 < \text{K}_2\text{O} < \text{LiF}$
    d) $\text{N}_2 < \text{ClF}_3 < \text{SO}_2 < \text{K}_2\text{O} < \text{LiF}$

13. **[JEE Main 2024 Jan — 31 Jan Shift 2]** Which of the following is the **least ionic**?
    a) $\text{BaCl}_2$
    b) $\text{AgCl}$
    c) $\text{KCl}$
    d) $\text{CoCl}_2$

14. **[JEE Main 2023 Apr — 08 Apr Shift 1]** How many of the following factors affect the percent covalent character of an ionic bond?
    (A) Polarising power of cation
    (B) Extent of distortion of anion
    (C) Polarisability of the anion
    (D) Polarising power of anion
    a) $1$
    b) $2$
    c) $3$
    d) $4$

15. **[JEE Main 2021 Jul — 27 July Shift 1]** Assertion A: Lithium halides are somewhat covalent in nature. Reason R: Lithium possesses high polarisation capability. Choose the correct option:
    a) A is true but R is false
    b) A is false but R is true
    c) Both A and R are true but R is NOT the correct explanation of A
    d) Both A and R are true and R is the correct explanation of A

### Answer Key
1. b
2. d
3. c
4. b
5. d
6. b
7. c
8. c
9. c
10. c
11. c
12. c
13. b
14. c
15. d

### Step-by-Step Solutions
1. **b:** Complete electron transfer forms oppositely charged ions held by electrostatic attraction (ionic bond).
2. **d:** $\text{CCl}_4$ has exactly $8$ electrons around C and each Cl. $\text{BF}_3(6), \text{PCl}_5(10), \text{NO}(11\text{ total})$.
3. **c:** Charge product $|+2 \times -2| = 4$ dominates over all $\pm 1$ salts.
4. **b:** High polarizing power (small, highly charged cation) + high polarizability (large anion) maximizes covalent sharing.
5. **d:** $\text{I}^-$ is the largest, most easily distorted halide anion, so $\text{LiI}$ is the most covalent!
6. **b:** Poor shielding by $3d^{10}$ electrons raises effective nuclear pull on the anion cloud.
7. **c:** In $\text{NH}_4^+$, the lone pair on $\text{NH}_3$ forms a coordinate bond with empty $\text{H}^+$.
8. **c:** Only $1\text{ mol Cl}$ atoms is needed per mole of $\text{KCl}$, coming from $\frac{1}{2}\text{ mol Cl}_2$.
9. **c:** $\text{Al}$ has only $6$ valence electrons in $\text{AlCl}_3$, so it eagerly accepts a lone pair (Lewis acid).
10. **c:** Lone-pair repulsion in tiny $\text{F}_2$ weakens the F–F bond below $\text{Cl}_2$ and $\text{Br}_2$: $\text{Cl}_2 > \text{Br}_2 > \text{F}_2 > \text{I}_2$.
11. **c:** Statement I is true. Statement II is false because $\text{U}^{6+}$ ($\text{UF}_6$) is more polarizing—hence **more covalent**—than $\text{U}^{4+}$ ($\text{UF}_4$).
12. **c:** Ionic character rises with bond polarity and electronegativity contrast: $\text{N}_2$ (non-polar, $0$) $< \text{SO}_2$ (covalent oxide) $< \text{ClF}_3$ (fluoride with highest-EN F) $< \text{K}_2\text{O}$ (metal–non-metal) $< \text{LiF}$ (strongest ionic bond among the set).
13. **b:** $\text{Ag}^+$ has a pseudo noble-gas $4d^{10}$ outer shell → strongest polarization → **$\text{AgCl}$** is least ionic!
14. **c:** (A), (B), and (C) are true Fajan's rule factors; (D) "polarising power of anion" is not a factor (anions get polarized, cations polarize) → **$3$ factors**.
15. **d:** Tiny $\text{Li}^+$ has huge charge-to-size ratio (high polarizing power), giving lithium halides notable covalent character!

---

## Topic 3.2: Covalent Bonding, Formal Charge, Bond Parameters & Dipole Moment

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine two kids sharing a tug-of-war rope (**a covalent bond**).
- If **identical twins** pull ($\text{H–H}, \text{Cl–Cl}$), the rope sits right in the dead center → **non-polar covalent bond** (zero charge shift!).
- If a **bodybuilder (F)** pulls against a **toddler (H)** ($\text{H–F}$), the rope stays mostly on F's side! F gets a tiny partial negative charge ($\delta^-$), H gets a tiny partial positive charge ($\delta^+$) → **polar covalent bond**!
- Now picture **two equal bodybuilders pulling opposite ways** ($\text{O=C=O}$): the rope stays dead still! Even though each individual bond is polar, the *whole molecule* has **zero net dipole moment ($\mu = 0$)** because the two opposite pulls **cancel out**!

#### Step-by-Step Concept Mechanism
1. **Single, Double & Triple Covalent Bonds:**
   - Sharing $1$ pair = **single bond** ($\text{C–C}$, bond order $1$).
   - Sharing $2$ pairs = **double bond** ($\text{C=C}$, bond order $2$).
   - Sharing $3$ pairs = **triple bond** ($\text{C}\equiv\text{C}$, bond order $3$).
2. **Bond Parameters (All Connected!):**
   - **Bond Length:** Distance between the centers of two bonded nuclei.
     - Higher **bond order** (more shared pairs) $\implies$ atoms pulled closer $\implies$ **SHORTER bond length**!
     - Order: **Single $>$ Double $>$ Triple** (e.g., $\text{C–O } 1.43\text{ \AA} > \text{C=O } 1.23\text{ \AA} > \text{C}\equiv\text{N } 1.16\text{ \AA} > \text{C–H } 1.09\text{ \AA}$, because H is super tiny!).
     - Bigger atomic radius $\implies$ **longer** bond ($\text{HF} < \text{HCl} < \text{HBr} < \text{HI}$).
   - **Bond Enthalpy (Strength):** Energy needed to snap $1\text{ mol}$ of bonds. **Triple $>$ Double $>$ Single** (ethyne $\text{C}\equiv\text{C}$ is *stronger* and *shorter* than ethene $\text{C=C}$!).
   - **Bond Angle:** Angle between two bonds meeting at the central atom.
3. **Formal Charge (Bookkeeping Tool for Lewis Structures):**
   $$\text{FC} = V - L - \frac{B}{2}$$
   - $V$ = valence electrons of the free neutral atom.
   - $L$ = number of **non-bonding (lone-pair) electrons** on that atom.
   - $B$ = number of **bonding (shared) electrons** around that atom (each single line counts as $2$).
   - *Classic Example — Ozone ($\text{O}_3$: $\ddot{\text{O}}=\overset{+}{\text{O}}-\ddot{\text{O}}^-$):*
     - Left `=O`: $6 - 4 - \frac{4}{2} = \mathbf{0}$.
     - **Central `O`:** $6 - 2 - \frac{6}{2} = \mathbf{+1}$! *(NOT $-1$!)*
     - Right `–O`: $6 - 6 - \frac{2}{2} = \mathbf{-1}$.
     - *Check:* Sum of formal charges $= 0 + (+1) + (-1) = 0$ (equals overall charge of molecule!).
4. **Dipole Moment ($\mu$ — A Vector Arrow!):**
   $$\mu = q \times d$$
   - $q$ = magnitude of partial charge ($\text{C}$ or $\text{esu}$).
   - $d$ = bond distance ($\text{m}$ or $\text{cm}$).
   - Unit: **Debye ($\text{D}$)** where $1\text{ D} = 3.33564 \times 10^{-30}\text{ C m} = 10^{-18}\text{ esu cm}$.
   - Arrow convention in Chemistry: **crossed arrow `↦→`** pointing from **less EN ($\delta^+$)** to **more EN ($\delta^-$)** (or toward a lone pair!).
5. **THE #1 Dipole Trap: $\text{NH}_3$ ($1.47\text{ D}$) vs. $\text{NF}_3$ ($0.24\text{ D}$)!**
   Both are pyramidal with $1$ lone pair on N—and F is more EN than H—so beginners think $\text{NF}_3 > \text{NH}_3$. **WRONG!**
   - In **$\text{NH}_3$**, N is more EN than H, so all three `N–H` bond arrows point **UP toward N** — **same direction** as the lone-pair orbital dipole (UP)! They **ADD** → large $\mu = \mathbf{1.47\text{ D}}$!
   - In **$\text{NF}_3$**, F is more EN than N, so all three `N–F` bond arrows point **DOWN away from N** — **OPPOSITE** to the lone-pair orbital dipole (UP)! They **almost cancel** → tiny $\mu = \mathbf{0.24\text{ D}}$!
   - **Dipole comparison ladder:** $\mathbf{\text{NF}_3 (0.24) < \text{HBr} (0.78) < \text{H}_2\text{S} (0.95) < \text{CHCl}_3 (1.01) < \text{NH}_3 (1.47) < \text{H}_2\text{O} (1.85\text{ D})}$.
6. **Symmetric = Non-Polar ($\mu = 0$):**
   When all outer atoms are identical and there is **no unbalanced lone pair**:
   - **$\mu = 0$:** $\text{H}_2, \text{N}_2, \text{CO}_2, \text{BeH}_2, \text{BeCl}_2, \text{BeF}_2, \text{BF}_3, \text{BCl}_3, \text{CH}_4, \text{CCl}_4, \text{SiF}_4, \text{PF}_5, \text{SF}_6, \text{XeF}_2, \text{XeF}_4, \text{trans-2-butene}, \text{1,4-dichlorobenzene}$.
   - **$\mu \neq 0$ (Polar):** $\text{H}_2\text{O}, \text{H}_2\text{S}, \text{NH}_3, \text{NF}_3, \text{SO}_2, \text{CHCl}_3, \text{CH}_2\text{Cl}_2, \text{HF}, \text{HCl}, \text{HBr}, \text{ClF}_3, \text{SF}_4, \text{cis-2-butene}$.

#### Formulas, Reactions, Symbols & Conditions
- $\text{FC} = V - L - \dfrac{B}{2}$ (sum of FCs = overall charge of species).
- $\mu = q \times d$ ($1\text{ D} = 3.336 \times 10^{-30}\text{ C m}$).
- $\% \text{ Ionic Character} = \dfrac{\mu_{\text{observed}}}{\mu_{\text{calculated for 100\% ionic}}} \times 100$.
- $\text{Bond Order} \uparrow \implies \text{Bond Enthalpy} \uparrow \implies \text{Bond Length} \downarrow$.

#### Common Mistakes & Traps
- **Picking $\text{NF}_3 > \text{NH}_3$:** Always remember vector addition (**$\text{NH}_3$ adds, $\text{NF}_3$ cancels**)!
- **Calling $\text{CO}_2$ or $\text{CCl}_4$ polar just because `C=O` or `C–Cl` is polar:** Wrong! Bond polarity $\neq$ molecular polarity — symmetric shapes cancel to $\mu = 0$!
- **Saying central O in ozone has formal charge $-1$:** False! It is **$+1$**!
- **Assuming lone-pair dipoles vanish in $\text{XeF}_2$ and $\text{XeF}_4$:** Both ARE non-polar ($\mu = 0$) because their lone pairs cancel symmetrically (3 equatorial in $\text{XeF}_2$; 2 axial trans in $\text{XeF}_4$)!

#### JEE Main Speed Shortcuts
- **Zero-Dipole 2-Second Test:** Are all outer atoms identical? If YES **and** the shape is Linear ($0$ or $3$ lp), Trigonal Planar, Tetrahedral, Trigonal Bipyramidal, Octahedral, or Square Planar → **$\mu = 0$** immediately!
- **Formal Charge Fast Count:** Just remember `FC = V - (dots + lines)`! (Same as $V - L - B/2$, twice as fast!)
- **Percentage Ionic Character Shortcut:** Plug $q = 4.8 \times 10^{-10}\text{ esu}$ and $d$ in $\text{\AA}$: $\mu_{\text{ionic}}(\text{D}) = 4.8 \times d(\text{\AA})$!

#### Diagrams

<svg viewBox="0 0 680 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrC32B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrC32R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Why NH₃ (1.47 D) Has a Much Bigger Dipole Moment Than NF₃ (0.24 D)</text>

  <rect x="28" y="42" width="292" height="162" rx="10" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="174" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F9D58">NH₃: Arrows ADD (μ = 1.47 D)</text>
  <ellipse cx="174" cy="90" rx="16" ry="11" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="174" y="94" text-anchor="middle" font-size="10" fill="#B8860B">••</text>
  <line x1="174" y1="80" x2="174" y2="69" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrC32B)"/>
  <text x="174" y="122" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">N</text>
  <line x1="164" y1="128" x2="128" y2="156" stroke="currentColor" stroke-width="1.6"/>
  <line x1="174" y1="130" x2="174" y2="162" stroke="currentColor" stroke-width="1.6"/>
  <line x1="184" y1="128" x2="220" y2="156" stroke="currentColor" stroke-width="1.6"/>
  <text x="118" y="168" font-size="12" font-weight="700" fill="currentColor">H</text>
  <text x="174" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">H</text>
  <text x="225" y="168" font-size="12" font-weight="700" fill="currentColor">H</text>
  <line x1="130" y1="150" x2="154" y2="132" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrC32B)"/>
  <line x1="218" y1="150" x2="194" y2="132" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrC32B)"/>
  <text x="174" y="195" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F9D58">All arrows point UP → Reinforce!</text>

  <rect x="360" y="42" width="292" height="162" rx="10" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="506" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#DC2626">NF₃: Arrows OPPOSE (μ = 0.24 D)</text>
  <ellipse cx="506" cy="90" rx="16" ry="11" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="506" y="94" text-anchor="middle" font-size="10" fill="#B8860B">••</text>
  <line x1="506" y1="80" x2="506" y2="69" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrC32B)"/>
  <text x="506" y="122" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">N</text>
  <line x1="496" y1="128" x2="460" y2="156" stroke="currentColor" stroke-width="1.6"/>
  <line x1="506" y1="130" x2="506" y2="162" stroke="currentColor" stroke-width="1.6"/>
  <line x1="516" y1="128" x2="552" y2="156" stroke="currentColor" stroke-width="1.6"/>
  <text x="449" y="168" font-size="12" font-weight="700" fill="currentColor">F</text>
  <text x="506" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">F</text>
  <text x="557" y="168" font-size="12" font-weight="700" fill="currentColor">F</text>
  <line x1="486" y1="132" x2="462" y2="150" stroke="#DC2626" stroke-width="2" marker-end="url(#arrC32R)"/>
  <line x1="526" y1="132" x2="550" y2="150" stroke="#DC2626" stroke-width="2" marker-end="url(#arrC32R)"/>
  <text x="506" y="195" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626">Bond arrows DOWN vs lone pair UP → Cancel!</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Formal Charge in $\text{CO}_2$ vs $\text{O}_3$)
Find formal charges on all three atoms in $\ddot{\text{O}}=\text{C}=\ddot{\text{O}}$ and central O in ozone ($\ddot{\text{O}}=\overset{\cdot\cdot}{\text{O}}-\ddot{\text{O}}$).
**Solution:**
- In $\text{CO}_2$: each O has $V=6, \text{dots}=4, \text{lines}=2 \implies 6-4-2 = \mathbf{0}$. C has $V=4, \text{dots}=0, \text{lines}=4 \implies \mathbf{0}$.
- In $\text{O}_3$: central O has $V=6, \text{dots}=2, \text{lines}=3 \implies 6 - 2 - 3 = \mathbf{+1}$.

#### Example 2 (Absolute Beginner Foundation — Polar Bond vs Non-Polar Molecule)
Explain why $\text{C–Cl}$ is polar, yet $\text{CCl}_4$ has zero dipole moment ($\mu = 0$).
**Solution:**
- Cl ($3.0$) pulls harder than C ($2.5$), so each `C–Cl` bond is polar.
- In perfectly symmetric **tetrahedral $\text{CCl}_4$**, the four equal bond vectors cancel out to **exactly zero**!

#### Example 3 (Application — Comparing Bond Lengths)
Arrange in increasing order of bond length: $\text{C–C}$, $\text{C=C}$, $\text{C}\equiv\text{C}$.
**Solution:**
- More shared electron pairs pull the two carbon nuclei closer: **$\text{C}\equiv\text{C} (1.20\text{ \AA}) < \text{C=C} (1.34\text{ \AA}) < \text{C–C} (1.54\text{ \AA})$**.

#### Example 4 (Application — Dipole Moment of cis vs trans-2-Butene & Dichlorobenzene)
Compare dipole moments of: (i) *cis*- vs *trans*-2-butene; (ii) 1,4-dichlorobenzene vs 1,3-dichlorobenzene.
**Solution:**
- *trans*-2-butene: two $\text{CH}_3$ dipoles pull opposite ways → $\mu = \mathbf{0}$. *cis*-2-butene: both push same side → **$\mu > 0$**.
- 1,4-dichlorobenzene (*para*): two `C–Cl` bonds are $180^\circ$ apart → $\mu = \mathbf{0}$. 1,3-dichlorobenzene (*meta*): $120^\circ$ apart → **$\mu > 0$**.

#### Example 5 (JEE Main Level — Calculating % Ionic Character of HCl)
The observed dipole moment of $\text{HCl}$ is $1.08\text{ D}$ and its bond length is $1.27\text{ \AA}$. Estimate its percentage ionic character.
**Solution:**
- For $100\%$ ionic transfer ($1e^- = 4.8\times 10^{-10}\text{ esu}$): $\mu_{\text{ionic}} = 4.8 \times 1.27 = 6.096\text{ D}$.
- $\% \text{ Ionic Character} = \dfrac{1.08}{6.096} \times 100 \approx \mathbf{17.7\%}$.

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which of the following molecules has a **zero net dipole moment**?
   a) $\text{H}_2\text{O}$
   b) $\text{NH}_3$
   c) $\text{BF}_3$
   d) $\text{CHCl}_3$

2. **[Conceptual]** The **formal charge** on the central oxygen atom of ozone ($\text{O}_3$) is:
   a) $-1$
   b) $0$
   c) $+1$
   d) $+2$

3. **[Conceptual]** Which carbon–carbon bond is the **shortest and strongest**?
   a) $\text{C–C}$
   b) $\text{C=C}$
   c) $\text{C}\equiv\text{C}$
   d) All three are equal

4. **[Conceptual]** The SI unit of dipole moment ($\mu = q \times d$) is:
   a) $\text{J m}$
   b) $\text{C m}$
   c) $\text{N m}^{-1}$
   d) $\text{V s}$

5. **[Conceptual]** Why does **$\text{CO}_2$** have $\mu = 0$ even though oxygen is much more electronegative than carbon?
   a) C–O bonds are non-polar
   b) $\text{CO}_2$ is linear, so the two equal bond dipoles cancel out
   c) $\text{CO}_2$ is bent at $104.5^\circ$
   d) Carbon has no valence electrons

6. **[Conceptual]** Which of the following molecules is **polar** ($\mu \neq 0$)?
   a) $\text{CCl}_4$
   b) $\text{BeCl}_2$
   c) $\text{SO}_2$
   d) $\text{XeF}_4$

7. **[Conceptual]** The correct increasing order of **bond length** among hydrogen halides is:
   a) $\text{HI} < \text{HBr} < \text{HCl} < \text{HF}$
   b) $\text{HF} < \text{HCl} < \text{HBr} < \text{HI}$
   c) $\text{HCl} < \text{HF} < \text{HBr} < \text{HI}$
   d) All are identical

8. **[Conceptual]** Which molecule has a **higher dipole moment**: $\text{H}_2\text{O}$ or $\text{H}_2\text{S}$?
   a) $\text{H}_2\text{S}$
   b) $\text{H}_2\text{O}$
   c) Equal
   d) Both are zero

9. **[Conceptual]** Among *ortho*, *meta*, and *para*-dichlorobenzene, which isomer has **zero dipole moment**?
   a) *ortho* (1,2)
   b) *meta* (1,3)
   c) *para* (1,4)
   d) All three

10. **[Conceptual]** If a molecule has $\mu_{\text{obs}} = 0$, it means:
    a) It definitely has no lone pairs on the central atom
    b) It definitely has no polar bonds
    c) The vector sum of all bond and orbital dipoles cancels to zero
    d) It must be ionic

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** The correct increasing order of $\text{C–H}$ (A), $\text{C–O}$ (B), $\text{C=O}$ (C), and $\text{C}\equiv\text{N}$ (D) bonds in terms of covalent bond length is:
    a) $D < C < A < B$
    b) $A < D < C < B$
    c) $D < C < B < A$
    d) $A < B < C < D$

12. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Among $\text{H}_2\text{S}, \text{H}_2\text{O}, \text{NF}_3, \text{NH}_3$, and $\text{CHCl}_3$, identify the molecule (X) with the **lowest dipole moment**. The number of lone pairs on the central atom of (X) is:
    a) $0$
    b) $3$
    c) $2$
    d) $1$

13. **[JEE Main 2025 Jan]** Arrange $\text{HBr}, \text{H}_2\text{S}, \text{NF}_3$, and $\text{CHCl}_3$ in **increasing order of their dipole moment**:
    a) $\text{H}_2\text{S} < \text{HBr} < \text{NF}_3 < \text{CHCl}_3$
    b) $\text{NF}_3 < \text{HBr} < \text{H}_2\text{S} < \text{CHCl}_3$
    c) $\text{HBr} < \text{H}_2\text{S} < \text{NF}_3 < \text{CHCl}_3$
    d) $\text{CHCl}_3 < \text{NF}_3 < \text{HBr} < \text{H}_2\text{S}$

14. **[JEE Main 2024 Apr — 05 Apr Shift 2]** Assertion (A): $\text{NH}_3$ and $\text{NF}_3$ have pyramidal shape with a lone pair on N; the resultant dipole moment of $\text{NH}_3$ is greater than that of $\text{NF}_3$. Reason (R): In $\text{NH}_3$, the orbital dipole due to the lone pair is in the same direction as the resultant dipole moment of the N–H bonds. F is the most electronegative element. Choose the correct option:
    a) Both (A) and (R) are true and (R) is the correct explanation of (A)
    b) (A) is false but (R) is true
    c) Both (A) and (R) are true but (R) is NOT the correct explanation of (A)
    d) (A) is true but (R) is false

15. **[JEE Main 2024 Jan — 30 Jan Shift 2]** Statement-I: Since fluorine is more electronegative than nitrogen, the net dipole moment of $\text{NF}_3$ is greater than $\text{NH}_3$. Statement-II: In $\text{NH}_3$, the orbital dipole and N–H bond dipoles are in opposite directions, while in $\text{NF}_3$ they are in the same direction. Choose the correct option:
    a) Statement I is true but Statement II is false
    b) Both Statement I and Statement II are false
    c) Both Statement I and Statement II are true
    d) Statement I is false but Statement II is true

### Answer Key
1. c
2. c
3. c
4. b
5. b
6. c
7. b
8. b
9. c
10. c
11. b
12. d
13. b
14. a
15. b

### Step-by-Step Solutions
1. **c:** Trigonal planar $\text{BF}_3$ is perfectly symmetric → three B–F dipoles cancel ($\mu = 0$).
2. **c:** Central O in $\text{O}_3$ has $V=6, L=2, B=6 \implies 6 - 2 - 3 = +1$.
3. **c:** Bond order $3$ ($\text{C}\equiv\text{C}$) is shortest and strongest.
4. **b:** Charge ($\text{C}$) $\times$ distance ($\text{m}$) $= \text{C m}$.
5. **b:** Linear $\text{O=C=O}$ has equal and opposite dipoles that cancel completely.
6. **c:** Bent $\text{SO}_2$ has a lone pair, so its two S=O dipoles do NOT cancel ($\mu \neq 0$).
7. **b:** Atomic radius grows $\text{F} < \text{Cl} < \text{Br} < \text{I}$, lengthening H–X bonds.
8. **b:** Oxygen ($3.5$) is far more EN than sulphur ($2.5$), giving $\text{H}_2\text{O}$ ($1.85\text{ D}$) $>$ $\text{H}_2\text{S}$ ($0.95\text{ D}$).
9. **c:** *para* (1,4) places both Cl atoms $180^\circ$ opposite → vectors cancel ($\mu = 0$).
10. **c:** Molecules like $\text{XeF}_2$ and $\text{XeF}_4$ have polar bonds AND lone pairs, yet vector symmetry yields $\mu = 0$!
11. **b:** Lengths: $\text{C–H}(1.09) < \text{C}\equiv\text{N}(1.16) < \text{C=O}(1.23) < \text{C–O}(1.43\text{ \AA}) \implies A < D < C < B$.
12. **d:** $\text{NF}_3$ has the lowest dipole moment ($0.24\text{ D}$), and nitrogen in $\text{NF}_3$ holds **$1$ lone pair**.
13. **b:** $\text{NF}_3(0.24\text{ D}) < \text{HBr}(0.78\text{ D}) < \text{H}_2\text{S}(0.95\text{ D}) < \text{CHCl}_3(1.01\text{ D})$.
14. **a:** Official NTA key marks (a): both statements true, lone pair reinforces N–H dipoles in $\text{NH}_3$ and opposes N–F in $\text{NF}_3$.
15. **b:** Both statements are inverted! $\mu(\text{NH}_3) > \mu(\text{NF}_3)$, and the dipoles add in $\text{NH}_3$ while opposing in $\text{NF}_3$.

---

## Topic 3.3: VSEPR Theory & Shapes of Simple Molecules

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Tie $2$, $3$, or $4$ inflated **balloons** together by their knots in the middle. What do they do automatically? They **push each other as far apart in 3D space as possible**!
- $2$ balloons → straight line (**$180^\circ$, linear**).
- $3$ balloons → flat triangle (**$120^\circ$, trigonal planar**).
- $4$ balloons → 3D pyramid (**$109.5^\circ$, tetrahedral**).

Electron pairs around a central atom behave just like those balloons! Because every electron pair is negatively charged, pairs repel each other and arrange themselves to maximize distance. **That simple balloon picture is VSEPR Theory**! And notice: a **lone pair (lp)** is a *fatter, fluffier balloon* than a **bond pair (bp)** (since it hugs only 1 nucleus instead of being stretched between 2), so it squeezes neighboring bonds closer together!

#### Step-by-Step Concept Mechanism
1. **The Golden Repulsion Hierarchy:**
   $$\mathbf{\text{lp} - \text{lp} > \text{lp} - \text{bp} > \text{bp} - \text{bp}}$$
   *(Consequence: Every lone pair shrinks the bond angle by roughly $2^\circ\text{–}3^\circ$! Look at the famous $sp^3$ trio: $\text{CH}_4$ ($0$ lp) = **$109.5^\circ$**, $\text{NH}_3$ ($1$ lp) = **$107^\circ$**, $\text{H}_2\text{O}$ ($2$ lp) = **$104.5^\circ$**!)*
2. **Steric Number (SN) — One Tiny Formula Predicts EVERY Shape in 5 Seconds!**
   $$\text{SN} = \frac{V + M - C + A}{2}$$
   - $V$ = valence electrons of the **central atom** (e.g., C=4, N/P=5, O/S=6, Cl/Br/I=7, Xe=8).
   - $M$ = number of **monovalent surrounding atoms** ($\text{H, F, Cl, Br, I}$ — **count O and S as ZERO** in this formula because they are divalent!).
   - $C$ = positive charge on cation; $A$ = negative charge on anion.
   - **Number of Lone Pairs:** $\mathbf{\text{lp} = \text{SN} - (\text{total surrounding atoms attached})}$.
3. **Complete Shape Atlas (Geometry = Electron Pairs; Shape = Atoms Only!):**
   - **SN = 2 ($sp$):** `2 bp + 0 lp` → **Linear ($180^\circ$)**: $\text{BeCl}_2, \text{CO}_2, \text{N}_3^-, \text{NO}_2^+, \text{C}_2\text{H}_2$.
   - **SN = 3 ($sp^2$):**
     - `3 bp + 0 lp` → **Trigonal planar ($120^\circ$)**: $\text{BF}_3, \text{BCl}_3, \text{SO}_3, \text{CO}_3^{2-}, \text{NO}_3^-$.
     - `2 bp + 1 lp` → **Bent / V-shaped ($<120^\circ$)**: $\text{SO}_2 (119.5^\circ), \text{O}_3 (116.8^\circ), \text{NO}_2^-$.
   - **SN = 4 ($sp^3$):**
     - `4 bp + 0 lp` → **Tetrahedral ($109.5^\circ$)**: $\text{CH}_4, \text{CCl}_4, \text{SiF}_4, \text{BF}_4^-, \text{NH}_4^+, \text{SO}_4^{2-}, \text{CrO}_4^{2-}, \text{ClO}_4^-$.
     - `3 bp + 1 lp` → **Trigonal pyramidal ($<109.5^\circ$)**: $\text{NH}_3 (107^\circ), \text{NF}_3 (102^\circ), \text{PF}_3 (97^\circ), \text{H}_3\text{O}^+, \text{PCl}_3, \text{XeO}_3$.
     - `2 bp + 2 lp` → **Bent / V-shaped**: $\text{H}_2\text{O} (104.5^\circ), \text{H}_2\text{S} (92^\circ), \text{ClO}_2^-$.
   - **SN = 5 ($sp^3d$ — Trigonal Bipyramidal!):**
     **GOLDEN RULE (Bent's Rule / Minimum $90^\circ$ Repulsion):** Lone pairs in TBP **ALWAYS sit at EQUATORIAL positions** (flat triangle, only two $90^\circ$ neighbors!), **NEVER axial** (three $90^\circ$ neighbors!).
     - `5 bp + 0 lp` → **Trigonal bipyramidal**: $\text{PCl}_5, \text{PF}_5, \text{SbF}_5, \text{Fe(CO)}_5$. *(Axial bonds are **LONGER** than equatorial bonds!)*
     - `4 bp + 1 lp` → **See-saw** (**unequal bond lengths!**): $\text{SF}_4, \text{SeF}_4, \text{XeO}_2\text{F}_2$.
     - `3 bp + 2 lp` → **T-shaped**: $\text{ClF}_3, \text{BrF}_3, \text{IF}_3, \text{ICl}_3$.
     - `2 bp + 3 lp` → **Linear ($180^\circ$)**: $\text{XeF}_2, \text{I}_3^-, \text{ICl}_2^-$.
   - **SN = 6 ($sp^3d^2$ — Octahedral!):**
     - `6 bp + 0 lp` → **Octahedral ($90^\circ$)**: $\text{SF}_6$.
     - `5 bp + 1 lp` → **Square pyramidal**: $\text{BrF}_5, \text{IF}_5, \text{ClF}_5, \text{XeOF}_4, \text{XeF}_5^+$.
     - `4 bp + 2 lp` → **Square planar ($90^\circ$, all equal!)**: $\text{XeF}_4, \text{BrF}_4^-, \text{ICl}_4^-$. *(Lone pairs sit opposite at $180^\circ$!)*
   - **SN = 7 ($sp^3d^3$):** `7 bp + 0 lp` → **Pentagonal bipyramidal**: $\text{IF}_7$.
4. **Angle Comparison Rule:**
   - **$\text{SO}_2$ vs $\text{H}_2\text{O}$:** Both are bent/V-shaped, yet **$\text{SO}_2$ ($119.5^\circ$, $sp^2$, $1$ lp)** $>$ **$\text{H}_2\text{O}$ ($104.5^\circ$, $sp^3$, $2$ lp)**!
   - **$\text{BF}_3$ ($120^\circ$) $>$ $\text{PF}_3$ ($\sim 97^\circ$) $>$ $\text{ClF}_3$ ($\sim 87.5^\circ$, T-shaped!)**.
   - **$\text{NH}_3$ ($107^\circ$) $>$ $\text{NF}_3$ ($102^\circ$)**: Fluorine pulls bonded electron pairs farther away from N, letting the lone pair push them closer together!

#### Formulas, Reactions, Symbols & Conditions
- $\text{SN} = \dfrac{V + M - C + A}{2}$; $\text{bp} = \text{attached atoms}$; $\text{lp} = \text{SN} - \text{bp}$.
- Repulsion order: $\text{lp–lp} > \text{lp–bp} > \text{bp–bp}$.
- **TBP axial vs equatorial:** Axial bonds suffer **3** $90^\circ$ repulsions $\implies$ **longer & weaker** than equatorial bonds (only 2 $90^\circ$ repulsions)!

#### Common Mistakes & Traps
- **Counting oxygen inside $M$ in the SN formula:** NO! Oxygen is divalent, so put $M = 0$ for O! Check $\text{SO}_2$: $\text{SN} = (6 + 0)/2 = \mathbf{3}$ (NOT $(6+2)/2 = 4$!).
- **Putting lone pairs at *axial* positions in TBP ($\text{ClF}_3, \text{SF}_4, \text{XeF}_2$):** WRONG! Lone pairs ALWAYS go **equatorial**!
- **Calling $\text{XeF}_4$ tetrahedral or $\text{SF}_4$ square planar:** $\text{XeF}_4$ has `4bp+2lp` = **square planar**; $\text{SF}_4$ has `4bp+1lp` = **see-saw**!
- **Calling $\text{I}_3^-$ bent:** $\text{I}_3^-$ has `2bp+3lp` (SN=5, 3 lp equatorial) = **LINEAR ($180^\circ$)**!
- **Thinking `NO3-` or `CO3^2-` is pyramidal:** Both have SN $= 3$, `3bp + 0lp` = **trigonal planar**!

#### JEE Main Speed Shortcuts
- **Isostructural Check:** Same `bp` + same `lp` = **same shape**! (e.g., $\text{XeF}_2 \equiv \text{I}_3^-$ linear; $\text{XeO}_3 \equiv \text{NH}_3$ pyramidal; $\text{XeO}_2\text{F}_2 \equiv \text{SF}_4$ see-saw; $\text{XeOF}_4 \equiv \text{BrF}_5$ square pyramidal!)
- **Unequal Bond Length Flag:** Whenever a question asks *"which has unequal bond lengths?"*, look for **`sp³d` ($5$ electron pairs)** like $\text{PF}_5, \text{PCl}_5, \text{SF}_4, \text{ClF}_3$ (axial $\neq$ equatorial!). Tetrahedral ($\text{SiF}_4, \text{BF}_4^-$) and square planar ($\text{XeF}_4$) have ALL equal bonds!

#### Diagrams

<svg viewBox="0 0 680 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Key VSEPR Shapes: Lone Pairs Reshape the Molecule</text>

  <circle cx="80" cy="100" r="14" fill="none" stroke="#2563EB" stroke-width="2"/><text x="80" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#2563EB">C</text>
  <line x1="80" y1="86" x2="80" y2="56" stroke="currentColor" stroke-width="1.8"/><text x="80" y="51" text-anchor="middle" font-size="10" fill="currentColor">H</text>
  <line x1="70" y1="110" x2="46" y2="132" stroke="currentColor" stroke-width="1.8"/><text x="39" y="139" text-anchor="middle" font-size="10" fill="currentColor">H</text>
  <line x1="90" y1="110" x2="114" y2="132" stroke="currentColor" stroke-width="1.8"/><text x="121" y="139" text-anchor="middle" font-size="10" fill="currentColor">H</text>
  <line x1="80" y1="114" x2="80" y2="146" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3,2"/><text x="80" y="158" text-anchor="middle" font-size="10" fill="currentColor">H</text>
  <text x="80" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#2563EB">CH₄ (4+0)</text>
  <text x="80" y="198" text-anchor="middle" font-size="10" fill="#64748B">Tetrahedral · 109.5°</text>

  <circle cx="240" cy="104" r="14" fill="none" stroke="#0F9D58" stroke-width="2"/><text x="240" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">S</text>
  <line x1="240" y1="90" x2="240" y2="58" stroke="#DC2626" stroke-width="1.8"/><text x="240" y="52" text-anchor="middle" font-size="10" fill="#DC2626">F (ax)</text>
  <line x1="240" y1="118" x2="240" y2="150" stroke="#DC2626" stroke-width="1.8"/><text x="240" y="162" text-anchor="middle" font-size="10" fill="#DC2626">F (ax)</text>
  <line x1="252" y1="98" x2="282" y2="86" stroke="currentColor" stroke-width="1.8"/><text x="292" y="88" font-size="10" fill="currentColor">F</text>
  <line x1="252" y1="110" x2="282" y2="122" stroke="currentColor" stroke-width="1.8"/><text x="292" y="126" font-size="10" fill="currentColor">F</text>
  <ellipse cx="212" cy="104" rx="14" ry="9" fill="none" stroke="#B8860B" stroke-width="1.5"/><text x="212" y="107" text-anchor="middle" font-size="9" fill="#B8860B">••</text>
  <text x="245" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">SF₄ (4+1 eq)</text>
  <text x="245" y="198" text-anchor="middle" font-size="10" fill="#64748B">See-saw · unequal bonds</text>

  <circle cx="420" cy="104" r="14" fill="none" stroke="#B8860B" stroke-width="2"/><text x="420" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#B8860B">Cl</text>
  <line x1="420" y1="90" x2="420" y2="58" stroke="currentColor" stroke-width="1.8"/><text x="420" y="52" text-anchor="middle" font-size="10" fill="currentColor">F</text>
  <line x1="420" y1="118" x2="420" y2="150" stroke="currentColor" stroke-width="1.8"/><text x="420" y="162" text-anchor="middle" font-size="10" fill="currentColor">F</text>
  <line x1="434" y1="104" x2="466" y2="104" stroke="currentColor" stroke-width="1.8"/><text x="476" y="108" font-size="10" fill="currentColor">F</text>
  <ellipse cx="394" cy="86" rx="11" ry="8" fill="none" stroke="#B8860B" stroke-width="1.4"/><text x="394" y="89" text-anchor="middle" font-size="8.5" fill="#B8860B">••</text>
  <ellipse cx="394" cy="122" rx="11" ry="8" fill="none" stroke="#B8860B" stroke-width="1.4"/><text x="394" y="125" text-anchor="middle" font-size="8.5" fill="#B8860B">••</text>
  <text x="420" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#B8860B">ClF₃ (3+2 eq)</text>
  <text x="420" y="198" text-anchor="middle" font-size="10" fill="#64748B">T-shaped · ~87.5°</text>

  <circle cx="590" cy="104" r="14" fill="none" stroke="#DC2626" stroke-width="2"/><text x="590" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Xe</text>
  <line x1="578" y1="94" x2="552" y2="74" stroke="currentColor" stroke-width="1.8"/><text x="544" y="72" font-size="10" fill="currentColor">F</text>
  <line x1="602" y1="94" x2="628" y2="74" stroke="currentColor" stroke-width="1.8"/><text x="633" y="72" font-size="10" fill="currentColor">F</text>
  <line x1="578" y1="114" x2="552" y2="134" stroke="currentColor" stroke-width="1.8"/><text x="544" y="142" font-size="10" fill="currentColor">F</text>
  <line x1="602" y1="114" x2="628" y2="134" stroke="currentColor" stroke-width="1.8"/><text x="633" y="142" font-size="10" fill="currentColor">F</text>
  <ellipse cx="590" cy="70" rx="11" ry="8" fill="none" stroke="#B8860B" stroke-width="1.4"/><text x="590" y="73" text-anchor="middle" font-size="8.5" fill="#B8860B">••</text>
  <ellipse cx="590" cy="138" rx="11" ry="8" fill="none" stroke="#B8860B" stroke-width="1.4"/><text x="590" y="141" text-anchor="middle" font-size="8.5" fill="#B8860B">••</text>
  <text x="590" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">XeF₄ (4+2 ax)</text>
  <text x="590" y="198" text-anchor="middle" font-size="10" fill="#64748B">Square planar · μ = 0</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Shape of $\text{NH}_3$ vs $\text{H}_2\text{O}$)
Use the steric number formula to find SN, lone pairs, and shape of $\text{NH}_3$ and $\text{H}_2\text{O}$.
**Solution:**
- **$\text{NH}_3$:** $\text{SN} = (5 + 3)/2 = 4$. $\text{bp} = 3$, $\text{lp} = 4 - 3 = 1$. Shape = **trigonal pyramidal** ($107^\circ$).
- **$\text{H}_2\text{O}$:** $\text{SN} = (6 + 2)/2 = 4$. $\text{bp} = 2$, $\text{lp} = 4 - 2 = 2$. Shape = **bent / V-shaped** ($104.5^\circ$).

#### Example 2 (Absolute Beginner Foundation — Handling Divalent Oxygen in $\text{XeO}_3$)
Find SN, lone pairs, and shape of $\text{XeO}_3$ and $\text{XeO}_2\text{F}_2$.
**Solution:**
- **$\text{XeO}_3$:** $V=8, M=0$ (O is divalent!) $\implies \text{SN} = 8/2 = 4$. $\text{bp}=3, \text{lp}=1 \implies$ **pyramidal** (like $\text{NH}_3$!).
- **$\text{XeO}_2\text{F}_2$:** $V=8, M=2$ (only the two F atoms!) $\implies \text{SN} = (8+2)/2 = 5$. $\text{bp}=4, \text{lp}=1 \implies$ **see-saw** (like $\text{SF}_4$!).

#### Example 3 (Application — Shape of $\text{XeF}_4$ vs $\text{BrF}_5$)
Predict lone pairs and exact shape of $\text{XeF}_4$ and $\text{BrF}_5$.
**Solution:**
- **$\text{XeF}_4$:** $\text{SN} = (8 + 4)/2 = 6$. `4bp + 2lp` → **square planar**!
- **$\text{BrF}_5$:** $\text{SN} = (7 + 5)/2 = 6$. `5bp + 1lp` → **square pyramidal**!

#### Example 4 (Application — Counting Lone Pairs on $\text{I}_3^-$)
Why is $\text{I}_3^-$ linear even though its central iodine carries $3$ lone pairs?
**Solution:**
- $\text{SN} = (7 + 2 + 1)/2 = 5$ ($sp^3d$, TBP electron geometry).
- `bp = 2`, `lp = 3`. All **3 lone pairs sit at the 3 equatorial corners** ($120^\circ$ apart, cancelling perfectly!), forcing the 2 outer I atoms straight along the vertical axis → **linear ($180^\circ$)**!

#### Example 5 (JEE Main Level — Identifying Square Planar Complexes & Molecules)
From $\text{XeF}_4, \text{SF}_4, \text{SiF}_4, \text{BF}_4^-, \text{BrF}_4^-$, count how many are **square planar**.
**Solution:**
- $\text{XeF}_4$ (`4+2`, SN=6) → **square planar**.
- $\text{BrF}_4^-$ (`4+2`, SN=6) → **square planar**.
- $\text{SF}_4$ (`4+1`, SN=5) → see-saw. $\text{SiF}_4, \text{BF}_4^-$ (`4+0`, SN=4) → tetrahedral.
- Count = **$2$** among these main-group species!

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** According to VSEPR theory, the **strongest** repulsion between electron pairs is:
   a) bond pair – bond pair
   b) lone pair – bond pair
   c) lone pair – lone pair
   d) All three are equal

2. **[Conceptual]** Which molecule has **see-saw** geometry?
   a) $\text{CH}_4$
   b) $\text{SF}_4$
   c) $\text{XeF}_4$
   d) $\text{BF}_3$

3. **[Conceptual]** In a trigonal bipyramidal molecule ($\text{SN} = 5$), lone pairs preferentially occupy:
   a) Axial positions only
   b) Equatorial positions only
   c) Alternating axial and equatorial
   d) Outside the valence shell

4. **[Conceptual]** The **H–O–H** bond angle in water ($104.5^\circ$) is smaller than tetrahedral ($109.5^\circ$) because of:
   a) Higher mass of oxygen
   b) Two lone pairs on oxygen exerting stronger repulsion than bond pairs
   c) Hydrogen bonding inside one single molecule
   d) $sp$ hybridization

5. **[Conceptual]** Which pair is **isostructural** (exact same molecular shape)?
   a) $\text{NH}_3$ and $\text{BF}_3$
   b) $\text{CO}_2$ and $\text{SO}_2$
   c) $\text{SO}_4^{2-}$ and $\text{CrO}_4^{2-}$
   d) $\text{XeF}_4$ and $\text{SiF}_4$

6. **[Conceptual]** The shape of **$\text{ClF}_3$** (`3 bp + 2 lp`, $\text{SN}=5$) is:
   a) Trigonal planar
   b) Trigonal pyramidal
   c) T-shaped
   d) Linear

7. **[Conceptual]** How many **lone pairs** sit on the central atom of **$\text{IF}_7$**?
   a) $0$
   b) $1$
   c) $2$
   d) $3$

8. **[Conceptual]** Compare the bond angles of **$\text{SO}_2$** and **$\text{H}_2\text{O}$**:
   a) $\text{SO}_2 < \text{H}_2\text{O}$
   b) $\text{SO}_2 > \text{H}_2\text{O}$
   c) Both are $180^\circ$
   d) Both are $90^\circ$

9. **[Conceptual]** Which of the following is **bent / V-shaped**?
   a) $\text{N}_3^-$
   b) $\text{I}_3^-$
   c) $\text{NO}_2^-$
   d) $\text{CO}_2$

10. **[Conceptual]** In $\text{PF}_5$, compare the axial bond length with the equatorial bond length:
    a) Axial $<$ Equatorial
    b) Axial $>$ Equatorial
    c) Axial $=$ Equatorial
    d) Axial bonds do not exist

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Match List-I with List-II according to **molecular shape**:
    - List-I: (A) $\text{XeO}_3$; (B) $\text{XeF}_2$; (C) $\text{XeO}_2\text{F}_2$; (D) $\text{XeOF}_4$
    - List-II: (I) $\text{BrF}_5$; (II) $\text{NH}_3$; (III) $[\text{I}_3]^-$; (IV) $\text{SF}_4$
    a) A-II, B-III, C-I, D-IV
    b) A-II, B-I, C-III, D-IV
    c) A-II, B-III, C-IV, D-I
    d) A-III, B-II, C-IV, D-I

12. **[JEE Main 2025 Apr]** Among $\text{SO}_2, \text{NF}_3, \text{NH}_3, \text{XeF}_2, \text{ClF}_3$ and $\text{SF}_4$, the hybridization of the molecule with **non-zero dipole moment** and **highest number of lone pairs** on the central atom is:
    a) $sp^3$
    b) $dsp^2$
    c) $sp^3d^2$
    d) $sp^3d$

13. **[JEE Main 2025 Apr]** A molecule $\text{AX}_4\text{Y}$ has all elements from $p$-block. A is the rarest, monoatomic, non-radioactive element from its group with the lowest IE among A, X, Y. Elements X and Y have the highest and second-highest electronegativity among all known elements. The shape of $\text{AX}_4\text{Y}$ is:
    a) Square pyramidal
    b) Octahedral
    c) Pentagonal planar
    d) Trigonal bipyramidal

14. **[JEE Main 2024 Apr — 09 Apr Shift 2]** The correct increasing order for **bond angles** among $\text{BF}_3, \text{PF}_3$, and $\text{ClF}_3$ is:
    a) $\text{BF}_3 < \text{PF}_3 < \text{ClF}_3$
    b) $\text{ClF}_3 < \text{PF}_3 < \text{BF}_3$
    c) $\text{PF}_3 < \text{BF}_3 < \text{ClF}_3$
    d) $\text{BF}_3 = \text{PF}_3 < \text{ClF}_3$

15. **[JEE Main 2021 Feb — 24 Feb Shift 2]** The correct shape and $\text{I–I–I}$ bond angle in the $\text{I}_3^-$ ion are:
    a) Trigonal planar; $120^\circ$
    b) Distorted trigonal planar; $135^\circ$ and $90^\circ$
    c) Linear; $180^\circ$
    d) T-shaped; $180^\circ$ and $90^\circ$

### Answer Key
1. c
2. b
3. b
4. b
5. c
6. c
7. a
8. b
9. c
10. b
11. c
12. d
13. a
14. b
15. c

### Step-by-Step Solutions
1. **c:** Lone pairs spread widest around the central nucleus, so `lp–lp > lp–bp > bp–bp`.
2. **b:** $\text{SF}_4$ has `4 bp + 1 lp` (SN=5, equatorial lp) = see-saw.
3. **b:** Equatorial spots have only two $90^\circ$ neighbors vs three for axial spots.
4. **b:** Two lone pairs squeeze the two O–H bonds down from $109.5^\circ$ to $104.5^\circ$.
5. **c:** Both $\text{SO}_4^{2-}$ and $\text{CrO}_4^{2-}$ are tetrahedral (`4 bp + 0 lp`).
6. **c:** 2 equatorial lone pairs leave 3 F atoms arranged in a **T-shape**.
7. **a:** $\text{SN} = (7+7)/2 = 7$; all 7 valence electrons bond to F → **$0$ lone pairs**.
8. **b:** $\text{SO}_2$ ($sp^2$, $1$ lp, $119.5^\circ$) $>$ $\text{H}_2\text{O}$ ($sp^3$, $2$ lp, $104.5^\circ$).
9. **c:** $\text{NO}_2^-$ has SN $= 3$, `2 bp + 1 lp` = **bent**. ($\text{N}_3^-, \text{I}_3^-, \text{CO}_2$ are all linear!)
10. **b:** Greater $90^\circ$ repulsions stretch axial bonds longer than equatorial bonds.
11. **c:** $\text{XeO}_3$ = pyramidal ($\text{NH}_3$, II); $\text{XeF}_2$ = linear ($\text{I}_3^-$, III); $\text{XeO}_2\text{F}_2$ = see-saw ($\text{SF}_4$, IV); $\text{XeOF}_4$ = square pyramidal ($\text{BrF}_5$, I).
12. **d:** $\text{XeF}_2$ has 3 lp but $\mu = 0$! Next highest lp is **$\text{ClF}_3$** (`2 lp`, non-zero dipole!), hybridization = **$sp^3d$**.
13. **a:** A = **Xe**, X = **F**, Y = **O** → **$\text{XeOF}_4$** (`5 bp + 1 lp`, SN=6) = **square pyramidal**.
14. **b:** $\text{ClF}_3$ ($\sim 87.5^\circ$, T-shaped) $<$ $\text{PF}_3$ ($\sim 97^\circ$, pyramidal) $<$ $\text{BF}_3$ ($120^\circ$, trigonal planar).
15. **c:** $\text{I}_3^-$ (`2 bp + 3 equatorial lp`, SN=5) is **linear ($180^\circ$)**.

---

## Topic 3.4: Valence Bond Theory (VBT), Hybridization & Resonance

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Think of **carbon** (`Z=6`): in its ground state ($1s^2 2s^2 2p^2$), it only has **$2$** unpaired electrons! Yet in methane ($\text{CH}_4$), carbon makes **$4$ identical, equal-strength bonds**! How? Like mixing **1 cup of red paint (`2s`)** and **3 cups of white paint (`2p`)** to pour **4 identical cups of pink paint (`sp³`)**! That mathematical "blending of atomic orbitals on the SAME atom right before bonding" is called **hybridization**!

Now imagine drawing ozone ($\text{O}_3$) on paper: you have to draw ONE double bond (`O=O`) and ONE single bond (`O–O`). Yet experiments show both O–O bonds are **100% identical** and intermediate in length! **Resonance** explains why: the real molecule is a permanent **blend (average)** of both drawings—like a **mule** is always a mule (hybrid of horse + donkey), NOT flipping back and forth between horse and donkey every second!

#### Step-by-Step Concept Mechanism
1. **Valence Bond Theory (VBT) — $\sigma$ vs. $\pi$ Bonds:**
   A covalent bond forms when two **half-filled atomic orbitals** overlap!
   - **Sigma ($\sigma$) bond:** **Head-on (end-to-end)** overlap along the internuclear axis ($s\text{–}s, s\text{–}p, p_z\text{–}p_z$). Strong, symmetric, allows free rotation!
   - **Pi ($\pi$) bond:** **Sideways (lateral)** overlap above and below the axis ($p_x\text{–}p_x, p_y\text{–}p_y$). Weaker than $\sigma$, prevents rotation!
   - **Exact counting rule for ANY molecule:**
     - Single bond (`–`): **$1\sigma, 0\pi$**
     - Double bond (`=`): **$1\sigma, 1\pi$**
     - Triple bond (`≡`): **$1\sigma, 2\pi$**
2. **Hybridization from Steric Number (SN) — Zero Guesswork!**
   - **SN = 2 → $sp$** ($50\%\,s$, $50\%\,p$ — linear, $180^\circ$): $\text{BeCl}_2, \text{CO}_2, \text{N}_3^-, \text{NO}_2^+, \text{HC}\equiv\text{CH}$.
   - **SN = 3 → $sp^2$** ($33\%\,s$, $67\%\,p$ — trigonal planar, $120^\circ$): $\text{BF}_3, \text{SO}_2, \text{NO}_2^-, \text{C}_2\text{H}_4$, carbocation ($\text{CH}_3^+$!).
   - **SN = 4 → $sp^3$** ($25\%\,s$, $75\%\,p$ — tetrahedral, $109.5^\circ$): $\text{CH}_4, \text{NH}_3, \text{NH}_4^+, \text{H}_2\text{O}, \text{SiO}_2, \text{ClO}_4^-$.
   - **SN = 5 → $sp^3d$** (TBP): $\text{PF}_5, \text{SF}_4, \text{ClF}_3, \text{IF}_3, \text{XeF}_2, \text{I}_3^-$. *(Uses **$d_{z^2}$**!)*
   - **SN = 6 → $sp^3d^2$** (Octahedral): $\text{SF}_6, \text{BrF}_5, \text{IF}_5, \text{XeF}_4, \text{XeOF}_4$. *(Uses **$d_{x^2-y^2}$ and $d_{z^2}$**!)*
   - **SN = 7 → $sp^3d^3$** (Pentagonal bipyramidal): $\text{IF}_7$.
   - **Hybridization in Carbon Chains (1-second rule!):**
     - All single bonds (`C–`): **$sp^3$**
     - One double bond (`C=`): **$sp^2$**
     - One triple bond (`C≡`) or two double bonds (`=C=`): **$sp$**
3. **Why $\% s$-Character Matters!**
   $s$-orbitals sit closer to the positive nucleus than $p$-orbitals. So:
   $$\text{More } \% s \implies \text{shorter, stronger bond} \quad\text{\&}\quad \text{higher electronegativity!}$$
   ($sp$ carbon $50\%\,s$ $>$ $sp^2$ carbon $33\%\,s$ $>$ $sp^3$ carbon $25\%\,s$!)
4. **Resonance & Bond Order in Polyatomic Ions:**
   - When one Lewis structure cannot explain identical bond lengths, draw all valid **canonical (contributing) structures** keeping atom nuclei *fixed* (only $\pi$/lone-pair electrons shift!).
   - **Resonance Hybrid:** Real molecule has **lower energy** (more stable!) than any single canonical form.
   - **Resonance Bond Order Formula:**
     $$\text{BO} = \frac{\text{Total bonds between bonded pairs}}{\text{Total number of bonded pairs (resonance sites)}}$$
     - Ozone ($\text{O}_3$): $3$ bonds / $2$ sides $= \mathbf{1.5}$ (between single $\text{O–O}$ and double $\text{O=O}$!).
     - Carbonate ($\text{CO}_3^{2-}$): $4$ bonds / $3$ sides $= \mathbf{1.33}$ (has $1\,\pi$ bond spread over $3$ canonical forms!).
     - Nitrate ($\text{NO}_3^-$): $4$ bonds / $3$ sides $= \mathbf{1.33}$.
     - Benzene ($\text{C}_6\text{H}_6$): $9 / 6 = \mathbf{1.5}$.

#### Formulas, Reactions, Symbols & Conditions
- Single $= 1\sigma$; Double $= 1\sigma + 1\pi$; Triple $= 1\sigma + 2\pi$.
- $\text{Total }\sigma\text{ bonds in any acyclic (ring-free) molecule} = (\text{total atoms}) - 1$! *(Add $+1$ for each ring!)*
- Resonance $\text{BO} = \dfrac{\text{Total bonds}}{\text{Resonance bond sites}}$; $\text{O=O } < \text{O}_3\text{ (BO 1.5)} < \text{O–O}$ in bond length!

#### Common Mistakes & Traps
- **Forgetting C–H bonds when counting $\sigma$ bonds:** Use **`total atoms - 1`** for any open-chain hydrocarbon so you NEVER miss a hidden C–H $\sigma$ bond!
- **Saying a molecule oscillates back and forth between canonical forms:** False! Canonical structures are imaginary drawings; the **resonance hybrid** is the single permanent real molecule!
- **Thinking `sp³` only means tetrahedral:** $\text{NH}_3$ (pyramidal) and $\text{H}_2\text{O}$ (bent) are ALSO **$sp^3$ hybridized**! (Shape hides lone pairs; hybridization counts them!)
- **Calling $\text{ClO}_4^-$ square planar ($sp^2d$):** False! It is **tetrahedral ($sp^3$)**!
- **Saying lone pair repulsion causes $\text{O}_3$'s intermediate bond length *solely*:** False! **Resonance (BO = 1.5)** is the main reason!

#### JEE Main Speed Shortcuts
- **Acyclic $\sigma$-Bond Hack:** Count `C + H + O + N...` atoms and subtract `1`! Example: Hex-1-en-4-yne ($\text{C}_6\text{H}_{10}$) has $6 + 10 = 16$ atoms $\to 16 - 1 = 15$? Check carefully! Hex-1-en-4-yne has 1 double + 1 triple: formula is $\text{C}_6\text{H}_{2(6)+2-2-4} = \mathbf{\text{C}_6\text{H}_8}$ → $6 + 8 - 1 = \mathbf{13\,\sigma\text{ bonds}}$ and $1 + 2 = \mathbf{3\,\pi\text{ bonds}}$ in 3 seconds!
- **$\text{NO}_2^+, \text{NO}_2, \text{NO}_2^-$ Quick Trio:** $\text{NO}_2^+$ ($sp$, linear, $180^\circ$) · $\text{NO}_2$ ($sp^2$, bent, $134^\circ$, odd $e^-$) · $\text{NO}_2^-$ ($sp^2$, bent, $115^\circ$, 1 lp)!

#### Diagrams

<svg viewBox="0 0 680 218" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Sigma (Head-On) vs Pi (Sideways) Overlap &amp; Ozone Resonance Hybrid</text>

  <rect x="24" y="42" width="300" height="160" rx="10" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <text x="174" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">Orbital Overlap Types</text>
  <ellipse cx="122" cy="100" rx="28" ry="12" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <ellipse cx="174" cy="100" rx="28" ry="12" fill="#0F9D58" opacity="0.25" stroke="#0F9D58" stroke-width="2"/>
  <ellipse cx="226" cy="100" rx="28" ry="12" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="174" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">σ Bond (Head-on along axis — STRONG)</text>

  <ellipse cx="144" cy="158" rx="12" ry="20" fill="#DC2626" opacity="0.22" stroke="#DC2626" stroke-width="1.8"/>
  <ellipse cx="204" cy="158" rx="12" ry="20" fill="#DC2626" opacity="0.22" stroke="#DC2626" stroke-width="1.8"/>
  <line x1="144" y1="144" x2="204" y2="144" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="144" y1="172" x2="204" y2="172" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="174" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">π Bond (Sideways overlap — WEAKER)</text>

  <rect x="356" y="42" width="300" height="160" rx="10" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="506" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#B8860B">Ozone (O₃) Resonance (BO = 1.5)</text>
  <text x="415" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O = O⁺ − O⁻</text>
  <text x="506" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#B8860B">⟷</text>
  <text x="595" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">⁻O − O⁺ = O</text>

  <line x1="418" y1="148" x2="494" y2="132" stroke="#0F9D58" stroke-width="2.2"/>
  <line x1="422" y1="154" x2="496" y2="139" stroke="#0F9D58" stroke-width="1.6" stroke-dasharray="5,3"/>
  <line x1="516" y1="132" x2="592" y2="148" stroke="#0F9D58" stroke-width="2.2"/>
  <line x1="514" y1="139" x2="588" y2="154" stroke="#0F9D58" stroke-width="1.6" stroke-dasharray="5,3"/>
  <text x="412" y="158" font-size="13" font-weight="700" fill="currentColor">O</text>
  <text x="505" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O</text>
  <text x="596" y="158" font-size="13" font-weight="700" fill="currentColor">O</text>
  <text x="506" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">Hybrid: Both bonds EQUAL (1.28 Å)</text>
  <text x="506" y="193" text-anchor="middle" font-size="10" fill="#64748B">O=O (1.21 Å) &lt; O₃ &lt; O−O (1.48 Å)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Counting $\sigma$ and $\pi$ Bonds)
Count $\sigma$ and $\pi$ bonds in ethene ($\text{CH}_2=\text{CH}_2$) and ethyne ($\text{HC}\equiv\text{CH}$).
**Solution:**
- **Ethene ($\text{C}_2\text{H}_4$):** $6$ atoms $\implies 6 - 1 = \mathbf{5\,\sigma}$ bonds; $1$ double bond $\implies \mathbf{1\,\pi}$ bond.
- **Ethyne ($\text{C}_2\text{H}_2$):** $4$ atoms $\implies 4 - 1 = \mathbf{3\,\sigma}$ bonds; $1$ triple bond $\implies \mathbf{2\,\pi}$ bonds.

#### Example 2 (Absolute Beginner Foundation — Hybridization of Carbons in a Chain)
Find the hybridization of every carbon in $\text{CH}_3\text{–CH=CH–C}\equiv\text{CH}$.
**Solution:**
- `C1` ($\text{CH}_3$, all single): **$sp^3$**
- `C2` (`=CH`, one double): **$sp^2$**
- `C3` (`=CH`, one double): **$sp^2$**
- `C4` (`≡C`, one triple): **$sp$**
- `C5` (`≡CH`, one triple): **$sp$**

#### Example 3 (Application — $\sigma$ and $\pi$ in Hex-1-en-4-yne)
Find the total number of $\sigma$ and $\pi$ bonds in **hex-1-en-4-yne** ($\text{CH}_2=\text{CH–CH}_2\text{–C}\equiv\text{C–CH}_3$).
**Solution:**
- Formula: $\text{C}_6\text{H}_8$ ($14$ total atoms, open chain!).
- $\sigma$ bonds $= 14 - 1 = \mathbf{13}$.
- $\pi$ bonds $= 1\text{ (double)} + 2\text{ (triple)} = \mathbf{3}$.

#### Example 4 (Application — Resonance Bond Order of $\text{CO}_3^{2-}$)
Calculate the C–O bond order in carbonate ion ($\text{CO}_3^{2-}$) and count its $\pi$ bonds and canonical forms.
**Solution:**
- Lewis structure has one `C=O` double bond and two `C–O⁻` single bonds → **$1\,\pi$ bond** total, **$3$ equivalent canonical structures**!
- Average bond order $= \dfrac{2 + 1 + 1}{3} = \dfrac{4}{3} \approx \mathbf{1.33}$.

#### Example 5 (JEE Main Level — Hybridizations in 3,3-Dimethylhex-1-ene-4-yne)
Count the $sp^3$, $sp^2$, and $sp$ hybridized carbons in **3,3-dimethylhex-1-ene-4-yne**.
**Solution:**
- Structure: $\text{CH}_2=\text{CH–C(CH}_3)_2\text{–C}\equiv\text{C–CH}_3$ ($8$ carbons total!).
- **$sp^3$:** `C3` + two methyl branches on `C3` + `C6` = **$4$ carbons**.
- **$sp^2$:** `C1` and `C2` (`=`) = **$2$ carbons**.
- **$sp$:** `C4` and `C5` (`≡`) = **$2$ carbons**. (Check: $4+2+2 = 8$!)

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** Which type of orbital overlap produces a **sigma ($\sigma$) bond**?
   a) Sideways $p\text{–}p$ overlap
   b) Head-on overlap along the internuclear axis
   c) Non-overlapping orbitals
   d) Zero-symmetry overlap

2. **[Conceptual]** How many $\sigma$ and $\pi$ bonds are present in **benzene ($\text{C}_6\text{H}_6$, 1 ring + 3 double bonds)**?
   a) $6\sigma, 3\pi$
   b) $9\sigma, 3\pi$
   c) $12\sigma, 3\pi$
   d) $12\sigma, 6\pi$

3. **[Conceptual]** What is the hybridization of carbon in a **carbocation ($\text{CH}_3^+$)** and its shape?
   a) $sp^3$, tetrahedral
   b) $sp^2$, trigonal planar
   c) $sp$, linear
   d) $sp^3d$, see-saw

4. **[Conceptual]** Which hybrid orbital has the **highest percentage of $s$-character** (hence highest electronegativity)?
   a) $sp^3$
   b) $sp^2$
   c) $sp$
   d) $sp^3d$

5. **[Conceptual]** What is the **bond order** of the `N–O` bond in the nitrate ion ($\text{NO}_3^-$)?
   a) $1.00$
   b) $1.33$
   c) $1.50$
   d) $2.00$

6. **[Conceptual]** Which hybridization corresponds to a **pentagonal bipyramidal** geometry ($\text{IF}_7$)?
   a) $sp^3d$
   b) $sp^3d^2$
   c) $sp^3d^3$
   d) $dsp^2$

7. **[Conceptual]** Which $d$-orbital takes part in **$sp^3d$** hybridization (trigonal bipyramidal)?
   a) $d_{xy}$
   b) $d_{yz}$
   c) $d_{xz}$
   d) $d_{z^2}$

8. **[Conceptual]** In **ethyne ($\text{HC}\equiv\text{CH}$)**, the hybridization of both carbons and the H–C–C bond angle are:
   a) $sp^2, 120^\circ$
   b) $sp, 180^\circ$
   c) $sp^3, 109.5^\circ$
   d) $sp, 90^\circ$

9. **[Conceptual]** Which species has **one $\pi$ bond** and **3 canonical resonance forms**?
   a) $\text{O}_2$
   b) $\text{SO}_3$
   c) $\text{SO}_2$
   d) $\text{CO}_3^{2-}$

10. **[Conceptual]** Which statement about **resonance** is **TRUE**?
    a) The molecule flips rapidly back and forth between canonical forms
    b) Resonance raises the potential energy of the molecule
    c) The real resonance hybrid is more stable than any individual canonical structure
    d) Atoms move far away from each other in canonical forms

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Two $p$-block elements X and Y form fluorides of the type $\text{EF}_3$. $\text{XF}_3$ is a Lewis acid and $\text{YF}_3$ is a Lewis base. The hybridizations of the central atoms of $\text{XF}_3$ and $\text{YF}_3$ respectively are:
    a) $sp^2$ and $sp^3$
    b) Both $sp^3$
    c) $sp^3$ and $sp^2$
    d) Both $sp^2$

12. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Among the following, the **CORRECT** combinations are:
    (A) $\text{IF}_3 \to$ T-shaped ($sp^3d$)
    (B) $\text{IF}_5 \to$ Square pyramidal ($sp^3d^2$)
    (C) $\text{IF}_7 \to$ Pentagonal bipyramidal ($sp^3d^3$)
    (D) $\text{ClO}_4^- \to$ Square planar ($sp^2d$)
    a) B, C and D Only
    b) A and B Only
    c) A, B and C Only
    d) A, B, C and D

13. **[JEE Main 2025 Apr]** In $\text{SO}_2, \text{NO}_2^-$ and $\text{N}_3^-$, the hybridizations at the central atom are respectively:
    a) $sp^2, sp^2$ and $sp$
    b) $sp^2, sp$ and $sp$
    c) $sp^2, sp^2$ and $sp^2$
    d) $sp, sp^2$ and $sp$

14. **[JEE Main 2025 Jan]** Statement (I): Experimentally determined oxygen–oxygen bond lengths in $\text{O}_3$ are equal, greater than $\text{O=O}$, and less than $\text{O–O}$. Statement (II): Strong lone pair–lone pair repulsion between oxygen atoms is solely responsible for this intermediate bond length. Choose the correct option:
    a) Both Statement I and Statement II are false
    b) Statement I is false but Statement II is true
    c) Statement I is true but Statement II is false
    d) Both Statement I and Statement II are true

15. **[JEE Main 2021 Jul — 20 July Shift 2]** The hybridizations of the atomic orbitals of nitrogen in $\text{NO}_2^-, \text{NO}_2^+$ and $\text{NH}_4^+$ respectively are:
    a) $sp^3, sp^2$ and $sp$
    b) $sp, sp^2$ and $sp^3$
    c) $sp^3, sp$ and $sp^2$
    d) $sp^2, sp$ and $sp^3$

### Answer Key
1. b
2. c
3. b
4. c
5. b
6. c
7. d
8. b
9. d
10. c
11. a
12. c
13. a
14. c
15. d

### Step-by-Step Solutions
1. **b:** End-to-end (head-on) overlap along the bond axis builds a symmetric $\sigma$ bond.
2. **c:** Benzene has $6\text{ C–C} + 6\text{ C–H} = 12\,\sigma$ bonds and $3\,\pi$ bonds (ring formula: atoms $- 1 + 1\text{ ring} = 12$).
3. **b:** $\text{CH}_3^+$ has `3 bp + 0 lp` → $sp^2$, trigonal planar!
4. **c:** $sp$ has $50\%\,s$-character (vs $33\%$ in $sp^2$, $25\%$ in $sp^3$).
5. **b:** $\text{NO}_3^-$ has $1$ double + $2$ single bonds across $3$ sites → $\text{BO} = 4/3 = 1.33$.
6. **c:** $1 + 3 + 3 = 7$ hybrid orbitals → $sp^3d^3$.
7. **d:** Axial $d_{z^2}$ mixes with $s, p_x, p_y, p_z$ to build TBP ($sp^3d$).
8. **b:** Triple bond leaves $2$ sigma domains → $sp$, linear ($180^\circ$).
9. **d:** $\text{CO}_3^{2-}$ has exactly **$1\,\pi$ bond** delocalized across **$3$** equivalent canonical forms.
10. **c:** Resonance lowers energy (stabilizes the real hybrid relative to any single canonical drawing).
11. **a:** $\text{XF}_3$ = $\text{BF}_3$ (incomplete octet, Lewis acid, **$sp^2$**); $\text{YF}_3$ = $\text{NF}_3$ (lone pair, Lewis base, **$sp^3$**).
12. **c:** A, B, C are all exact VSEPR/hybridization matches; D is wrong because $\text{ClO}_4^-$ is tetrahedral ($sp^3$).
13. **a:** $\text{SO}_2$ (SN=3, $sp^2$), $\text{NO}_2^-$ (SN=3, $sp^2$), $\text{N}_3^-$ (SN=2, $sp$).
14. **c:** Statement I is true (both bonds $= 1.28\text{ \AA}$, between $1.21$ and $1.48\text{ \AA}$). Statement II is false — **resonance (BO $= 1.5$)** causes it, NOT lone-pair repulsion!
15. **d:** $\text{NO}_2^-$ ($sp^2$, bent), $\text{NO}_2^+$ ($sp$, linear), $\text{NH}_4^+$ ($sp^3$, tetrahedral).

---

## Topic 3.5: Molecular Orbital Theory (MOT), Metallic Bonding & Hydrogen Bonding

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Remember **two ripples** meeting on a pond?
- **In-phase (crest + crest):** they combine into a **bigger, stronger wave** → **Bonding MO ($\sigma, \pi = \psi_A + \psi_B$)**, *lower* energy, glues nuclei together!
- **Out-of-phase (crest + trough):** they cancel right between the two atoms (a **node!**) → **Antibonding MO ($\sigma^*, \pi^* = \psi_A - \psi_B$)**, *higher* energy, pushes nuclei apart!

That is **Molecular Orbital Theory (MOT)** — and it solves the famous puzzle VBT missed: **why is oxygen ($\text{O}_2$) attracted to a magnet (paramagnetic)?** Because MOT puts oxygen's last 2 electrons **unpaired** in two $\pi^*$ orbitals!

#### Step-by-Step Concept Mechanism
1. **LCAO (Linear Combination of Atomic Orbitals) — 3 Strict Conditions:**
   Two atomic orbitals combine to form **molecular orbitals** ONLY when they have:
   - **(i) Same or nearly same energy**
   - **(ii) Same symmetry about the molecular axis** (taking **$z$** as the internuclear axis: **`2s + 2p_z`** CAN combine, while `2s + 2p_x` or `2p_z + 2p_x` CANNOT!)
   - **(iii) Maximum (significant) overlap**!
   - **Conservation count:** $N$ atomic orbitals ALWAYS produce **$N$ molecular orbitals** (half bonding, half antibonding!). Example: Combining $2s + 2p$ from two atoms ($4 + 4 = 8$ AOs) produces **$8$ MOs** (**4 bonding + 4 antibonding**: $\sigma^*_{2s}, \pi^*_{2p_x}, \pi^*_{2p_y}, \sigma^*_{2p_z}$!).
2. **Filling Order of Homonuclear Diatomics (The Famous "14-Electron Flip"!):**
   - **For $\le 14$ electrons ($\text{Li}_2, \text{Be}_2, \text{B}_2, \text{C}_2, \text{N}_2$):** *($s\text{–}p$ mixing pushes $\sigma_{2p_z}$ UP above $\pi_{2p}$!)*
     $$\sigma_{1s} < \sigma^*_{1s} < \sigma_{2s} < \sigma^*_{2s} < \mathbf{[\pi_{2p_x} = \pi_{2p_y}]} < \mathbf{\sigma_{2p_z}} < [\pi^*_{2p_x} = \pi^*_{2p_y}] < \sigma^*_{2p_z}$$
   - **For $> 14$ electrons ($\text{O}_2, \text{F}_2, \text{Ne}_2$):** *(No flip — $\sigma_{2p_z}$ stays BELOW $\pi_{2p}$!)*
     $$\sigma_{1s} < \sigma^*_{1s} < \sigma_{2s} < \sigma^*_{2s} < \mathbf{\sigma_{2p_z}} < \mathbf{[\pi_{2p_x} = \pi_{2p_y}]} < [\pi^*_{2p_x} = \pi^*_{2p_y}] < \sigma^*_{2p_z}$$
3. **Bond Order (BO) & Magnetism:**
   $$\text{BO} = \frac{N_b - N_a}{2}$$
   - If **$\text{BO} \le 0$** (e.g., $\text{He}_2, \text{Be}_2, \text{Ne}_2$), the molecule **does NOT exist**!
   - **Unpaired electron(s) = Paramagnetic** (pulled into a magnet!): $\text{O}_2$ ($2$), $\text{O}_2^+$ ($1$), $\text{O}_2^-$ ($1$), $\text{B}_2$ ($2$ — classic surprise!), $\text{NO}$ ($1$), $\text{KO}_2$ ($\text{O}_2^-$, $1$).
   - **All paired = Diamagnetic** (repelled weakly): $\text{N}_2, \text{CO}, \text{NO}^+, \text{F}_2, \text{C}_2$ (2 $\pi$ bonds only!), $\text{O}_2^{2-}$.
   - **Notice:** $\pi$-bonding MO has *high* electron density above and below the axis; **$\pi^*$ antibonding MO** has a **node right between the nuclei**!
4. **Metallic Bonding (Electron-Sea Model — Brief Elementary Idea):**
   - Metals pack positive kernels ($\text{M}^{n+}$) neatly in a 3D lattice immersed in a **delocalized "sea" of mobile valence electrons**. That free electron sea explains why metals conduct electricity/heat, shine, and bend (malleable/ductile) without shattering!
5. **Hydrogen Bonding (Special Strong Dipole Attraction!):**
   - Forms ONLY when **H** is covalently glued to one of the tiny, super-EN trio **`F`, `O`, or `N`** (remember **"H–FON"**!), and that $\delta^+$ H attracts a lone pair on a nearby `F, O, N` atom!
   - **Intermolecular H-bonding (between *different* molecules):** Raises **boiling point** and **water solubility** sharply! Examples: $\text{HF}, \text{H}_2\text{O}$ (**each $\text{H}_2\text{O}$ in ice forms 4 H-bonds** → open cage → ice floats!), $\text{NH}_3$ (higher bp than $\text{PH}_3$!), **butan-1-ol** (higher bp than ethoxyethane!).
   - **Intramolecular H-bonding (inside the **same** molecule):** Forms a 5- or 6-membered ring, trapping the H inside → **lowers** boiling point & makes it steam-volatile! Classic example: ***o*-nitrophenol** (while *p*-nitrophenol forms *inter*molecular H-bonds!).
   - *Strength also depends on physical state:* solid (ice) $>$ liquid $>$ gas ($\approx 0$)!

#### Formulas, Reactions, Symbols & Conditions
- Bonding MO: $\psi_b = \psi_A + \psi_B$; Antibonding MO: $\psi_a = \psi_A - \psi_B$.
- $\text{BO} = \dfrac{N_b - N_a}{2}$ (valid for diatomics!).
- **THE "14-Electron Triangle" Bond-Order Ruler (memorize for 1-second answers!):**
  - $8e^-\to 0$, $9\to 0.5$, $10(\text{B}_2)\to 1$, $11\to 1.5$, $12(\text{C}_2)\to 2$, $13\to 2.5$, **$14(\text{N}_2, \text{CO}, \text{NO}^+, \text{CN}^-, \text{C}_2^{2-})\to \mathbf{3.0}$**, $15(\text{NO}, \text{O}_2^+, \text{N}_2^-)\to 2.5$, $16(\text{O}_2, \text{S}_2)\to 2.0$, $17(\text{O}_2^-)\to 1.5$, $18(\text{F}_2, \text{O}_2^{2-})\to 1.0$, $19\to 0.5$, $20(\text{Ne}_2)\to 0$!
- London dispersion force energy: $E \propto r^{-6}$.

#### Common Mistakes & Traps
- **Calling $\text{O}_2$ diamagnetic or $\text{C}_2/\text{B}_2$ reversed:** $\text{O}_2$ ($16e^-$) and $\text{B}_2$ ($10e^-$) are **paramagnetic** ($2$ unpaired $e^-$ each!); **$\text{C}_2$ ($12e^-$)** is **diamagnetic** (both bonds are **$\pi$ bonds**!).
- **Confusing $\text{o}$-nitrophenol vs $\text{HF}$:** *o*-nitrophenol = **intramolecular**; $\text{HF}, \text{H}_2\text{O}, \text{NH}_3$ = **intermolecular**!
- **Saying $\text{PH}_3$ has H-bonding:** False! Phosphorus is too big and less EN ($2.1$) — only **F, O, N** form strong H-bonds!
- **Forgetting that isoelectronic species have identical BO:** $\text{CO}, \text{N}_2, \text{NO}^+, \text{CN}^-, \text{HC}\equiv\text{C}^-$ all have **$14e^-$** and **BO = 3**, all diamagnetic!

#### JEE Main Speed Shortcuts
- **0.5-Step Triangle Trick:** Start at **`14 e⁻ = BO 3.0`**; subtract **`0.5`** for every electron you move **left OR right** from $14$! Example: $15e^- (\text{O}_2^+, \text{NO}, \text{N}_2^-) = 2.5$; $17e^- (\text{O}_2^-) = 1.5$; $18e^- (\text{F}_2, \text{O}_2^{2-}) = 1.0$! Works for *every* homonuclear & heteronuclear diatomic from $8$ to $20$ electrons!
- **Quick Magnetism Check:** Odd electron count = ALWAYS paramagnetic! Even count = diamagnetic **EXCEPT** **$10e^- (\text{B}_2)$** and **$16e^- (\text{O}_2, \text{S}_2)$** (both paramagnetic with $2$ unpaired $e^-$!).
- **$\text{H}$-Bond Trigger:** Look for **`H` directly attached to `F`, `O`, or `N`**. No `H–F`, `H–O`, or `H–N` bond = NO H-bonding with itself (e.g., ethers cannot H-bond to themselves)!

#### Diagrams

<svg viewBox="0 0 680 232" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">MOT Energy Order (14e⁻ vs &gt;14e⁻) &amp; Bond-Order Triangle</text>

  <rect x="24" y="42" width="290" height="174" rx="10" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <text x="169" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">O₂ (16 e⁻) — No s-p Mixing</text>
  <line x1="94" y1="84" x2="244" y2="84" stroke="#DC2626" stroke-width="1.8"/><text x="252" y="88" font-size="10" fill="#DC2626">σ*2p_z</text>
  <line x1="104" y1="112" x2="154" y2="112" stroke="#DC2626" stroke-width="1.8"/><text x="129" y="108" text-anchor="middle" font-size="13" fill="#DC2626">↑</text>
  <line x1="184" y1="112" x2="234" y2="112" stroke="#DC2626" stroke-width="1.8"/><text x="209" y="108" text-anchor="middle" font-size="13" fill="#DC2626">↑</text>
  <text x="242" y="116" font-size="10" fill="#DC2626">π*2p (2 unp!)</text>
  <line x1="104" y1="146" x2="154" y2="146" stroke="#0F9D58" stroke-width="1.8"/><text x="129" y="142" text-anchor="middle" font-size="12" fill="#0F9D58">↑↓</text>
  <line x1="184" y1="146" x2="234" y2="146" stroke="#0F9D58" stroke-width="1.8"/><text x="209" y="142" text-anchor="middle" font-size="12" fill="#0F9D58">↑↓</text>
  <text x="242" y="150" font-size="10" fill="#0F9D58">π2p</text>
  <line x1="94" y1="176" x2="244" y2="176" stroke="#0F9D58" stroke-width="1.8"/><text x="169" y="172" text-anchor="middle" font-size="12" fill="#0F9D58">↑↓</text>
  <text x="252" y="180" font-size="10" fill="#0F9D58">σ2p_z</text>
  <text x="169" y="203" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626">BO = (10−6)/2 = 2 · Paramagnetic!</text>

  <rect x="350" y="42" width="306" height="174" rx="10" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="503" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#B8860B">1-Second Bond Order Triangle</text>
  <polyline points="380,174 503,82 626,174" fill="none" stroke="#0F9D58" stroke-width="2.6"/>
  <circle cx="503" cy="82" r="5" fill="#B8860B"/>
  <text x="503" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#B8860B">14e⁻ → BO = 3.0 (N₂, CO, NO⁺)</text>
  <text x="415" y="122" text-anchor="middle" font-size="10" fill="currentColor">12e⁻ (C₂): 2.0</text>
  <text x="595" y="122" text-anchor="middle" font-size="10" fill="currentColor">16e⁻ (O₂): 2.0</text>
  <text x="398" y="150" text-anchor="middle" font-size="10" fill="currentColor">10e⁻ (B₂): 1.0</text>
  <text x="610" y="150" text-anchor="middle" font-size="10" fill="currentColor">18e⁻ (F₂): 1.0</text>
  <text x="380" y="190" text-anchor="middle" font-size="10" fill="#DC2626">8e⁻: 0</text>
  <text x="626" y="190" text-anchor="middle" font-size="10" fill="#DC2626">20e⁻: 0</text>
  <text x="503" y="206" text-anchor="middle" font-size="10.5" fill="#64748B">Step ±0.5 per electron away from 14!</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Using the 14-Electron Triangle)
Find the bond order and magnetism of $\text{N}_2$ ($14e^-$), $\text{O}_2^+$ ($15e^-$), and $\text{O}_2^{2-}$ ($18e^-$).
**Solution:**
- **$\text{N}_2$ ($14e^-$):** $\text{BO} = \mathbf{3.0}$, all paired → **diamagnetic**.
- **$\text{O}_2^+$ ($15e^-$):** $\text{BO} = 3 - 0.5(1) = \mathbf{2.5}$, odd $e^-$ → **paramagnetic**.
- **$\text{O}_2^{2-}$ ($18e^-$):** $\text{BO} = 3 - 0.5(4) = \mathbf{1.0}$, all paired → **diamagnetic**.

#### Example 2 (Absolute Beginner Foundation — Inter vs. Intra Hydrogen Bonding)
Compare boiling points of *o*-nitrophenol vs *p*-nitrophenol and $\text{H}_2\text{O}$ vs $\text{H}_2\text{S}$.
**Solution:**
- *o*-nitrophenol forms **intramolecular** H-bonding (internal ring → weaker attraction between separate molecules → **lower bp**, steam-volatile). *p*-nitrophenol forms **intermolecular** H-bonds (**higher bp**).
- $\text{H}_2\text{O}$ forms strong intermolecular H-bonds ($100^\circ\text{C}$), while $\text{H}_2\text{S}$ does NOT ($-60^\circ\text{C}$ gas!).

#### Example 3 (Application — $\text{O}_2$ Bond-Order & Bond-Length Series)
Arrange $\text{O}_2^+, \text{O}_2, \text{O}_2^-, \text{O}_2^{2-}$ in decreasing bond order and **increasing** bond length.
**Solution:**
- Bond order: $\mathbf{\text{O}_2^+ (2.5) > \text{O}_2 (2.0) > \text{O}_2^- (1.5) > \text{O}_2^{2-} (1.0)}$.
- Since bond length $\propto 1/\text{BO}$: **$\text{O}_2^+ < \text{O}_2 < \text{O}_2^- < \text{O}_2^{2-}$**.

#### Example 4 (Application — Checking $\pi^*$ Antibonding Electrons)
Find the number of electrons inside $\pi^*$ antibonding MOs of $\text{O}_2$, $\text{O}_2^+$, and $\text{O}_2^-$.
**Solution:**
- $\text{O}_2$ ($16e^-$): $\pi^{*1}_{2p_x} \pi^{*1}_{2p_y} \to \mathbf{2}$.
- $\text{O}_2^+$ ($15e^-$): remove 1 from $\pi^* \to \mathbf{1}$.
- $\text{O}_2^-$ ($17e^-$): add 1 to $\pi^* \to \mathbf{3}$. (Total $= 2+1+3 = 6$!)

#### Example 5 (JEE Main Level — Valid LCAO Symmetry Combinations)
Taking the $z$-axis as the internuclear axis, which pairs can combine to form MOs: (i) $2s + 2p_z$, (ii) $2s + 2p_x$, (iii) $2p_z + 2p_x$?
**Solution:**
- (i) **$2s + 2p_z$:** Both are cylindrically symmetric along the $z$-axis (net positive overlap!) → **FORMS $\sigma$ MO ✓**.
- (ii) $2s + 2p_x$: $+$ lobe cancels $-$ lobe exactly (zero net overlap!) → **NO bond**.
- (iii) $2p_z + 2p_x$: perpendicular symmetry (zero net overlap!) → **NO bond**.

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** According to MOT, the **bond order** of **$\text{Be}_2$** ($8e^-$) is:
   a) $0$
   b) $0.5$
   c) $1$
   d) $2$

2. **[Conceptual]** Which molecule has **two $\pi$ bonds and NO $\sigma$ bond** according to MOT?
   a) $\text{N}_2$
   b) $\text{O}_2$
   c) $\text{C}_2$
   d) $\text{F}_2$

3. **[Conceptual]** Which of the following is **paramagnetic** despite having an even number of electrons ($10e^-$)?
   a) $\text{Li}_2$
   b) $\text{B}_2$
   c) $\text{C}_2$
   d) $\text{N}_2$

4. **[Conceptual]** Which molecule forms **intramolecular** hydrogen bonding?
   a) $\text{HF}$
   b) $\text{H}_2\text{O}$
   c) $\text{NH}_3$
   d) *o*-nitrophenol

5. **[Conceptual]** The **bond order** of $\text{O}_2^-$ ($17e^-$) is:
   a) $1.0$
   b) $1.5$
   c) $2.0$
   d) $2.5$

6. **[Conceptual]** Which set of elements forms strong **hydrogen bonds** when covalently bonded to hydrogen?
   a) C, S, P
   b) F, O, N
   c) Cl, Br, I
   d) Na, K, Li

7. **[Conceptual]** In $\text{NO} \to \text{NO}^+$, the bond order changes from:
   a) $2 \to 2.5$
   b) $2.5 \to 3$
   c) $3 \to 2.5$
   d) $1.5 \to 2$

8. **[Conceptual]** Why do metals conduct electricity easily?
   a) Fixed localized ionic pairs
   b) Mobile delocalized "sea" of valence electrons
   c) Strong hydrogen bonding
   d) Lack of nuclei

9. **[Conceptual]** In $\text{N}_2$ ($14e^-$), the **last two electrons** enter which molecular orbital?
   a) $\pi^*_{2p}$
   b) $\sigma_{2p_z}$
   c) $\pi_{2p}$
   d) $\sigma^*_{2s}$

10. **[Conceptual]** The energy of **London dispersion forces** between two non-polar molecules varies with distance $r$ as:
    a) $r^{-1}$
    b) $r^{-2}$
    c) $r^{-3}$
    d) $r^{-6}$

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** The pair of species having the **same bond order** as well as **paramagnetic** character is:
    a) $\text{O}_2^-, \text{N}_2^+$
    b) $\text{O}_2^+, \text{N}_2^{2-}$
    c) $\text{O}_2^-, \text{N}_2^-$
    d) $\text{O}_2^+, \text{N}_2^-$

12. **[JEE Main 2025 Jan]** Which linear combination of atomic orbitals forms molecular orbitals in homonuclear diatomic molecules (internuclear axis along **$z$-direction**)?
    (A) $2p_z$ and $2p_x$; (B) $2s$ and $2p_x$; (C) $3d_{xy}$ and $3d_{x^2-y^2}$; (D) $2s$ and $2p_z$; (E) $2p_z$ and $3d_{x^2-y^2}$
    a) A and B Only
    b) D Only
    c) E Only
    d) C and D Only

13. **[JEE Main 2024 Apr — 08 Apr Shift 2]** When $\psi_A$ and $\psi_B$ are the wave functions of atomic orbitals, then the antibonding orbital **$\sigma^*$** is represented by:
    a) $\psi_A + 2\psi_B$
    b) $\psi_A - \psi_B$
    c) $\psi_A + \psi_B$
    d) $\psi_A - 2\psi_B$

14. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Identify the correct statements about hydrogen bonding:
    (A) H-bonding exists when H is covalently bonded to a highly electronegative atom.
    (B) Intermolecular H-bonding is present in *o*-nitrophenol.
    (C) Intramolecular H-bonding is present in $\text{HF}$.
    (D) The magnitude of H-bonding depends on the physical state of the compound.
    (E) H-bonding has a powerful effect on structure and properties of compounds.
    a) A, B, D only
    b) A, D, E only
    c) A only
    d) A, B, C only

15. **[JEE Main 2023 Apr — 06 Apr Shift 2]** In an **ice crystal**, each water molecule is hydrogen-bonded to how many neighbouring water molecules?
    a) $2$
    b) $3$
    c) $4$
    d) $6$

### Answer Key
1. a
2. c
3. b
4. d
5. b
6. b
7. b
8. b
9. b
10. d
11. d
12. b
13. b
14. b
15. c

### Step-by-Step Solutions
1. **a:** $\text{Be}_2$: $\sigma^2_{1s}\sigma^{*2}_{1s}\sigma^2_{2s}\sigma^{*2}_{2s} \implies \text{BO} = (4-4)/2 = 0$ (does not exist!).
2. **c:** $\text{C}_2$ ($12e^-$) fills $\pi^2_{2p_x}\pi^2_{2p_y}$ leaving $\sigma_{2p_z}$ empty → both bonds are **$\pi$ bonds**!
3. **b:** $\text{B}_2$ ($10e^-$) puts $1e^-$ each in $\pi_{2p_x}$ and $\pi_{2p_y}$ (Hund's rule) → **paramagnetic**!
4. **d:** *o*-nitrophenol locks its OH hydrogen inside a 6-membered ring to the adjacent $\text{NO}_2$ oxygen.
5. **b:** $17e^- = 3 - 0.5(3) = 1.5$.
6. **b:** Small, strongly EN **F, O, N** create steep $\delta^+$ charges on H.
7. **b:** $\text{NO}$ ($15e^-$, BO $2.5$, paramagnetic) loses 1 antibonding $\pi^*$ electron → $\text{NO}^+$ ($14e^-$, BO $3.0$, diamagnetic).
8. **b:** Delocalized sea of electrons carries current freely across the metal lattice.
9. **b:** For $\le 14e^-$, $\pi_{2p}$ fills *before* $\sigma_{2p_z}$, so the 13th and 14th electrons enter **$\sigma_{2p_z}$**.
10. **d:** London dispersion interaction energy drops rapidly as $1/r^6$ ($r^{-6}$).
11. **d:** $\text{O}_2^+$ ($15e^-$, BO $2.5$, para) and $\text{N}_2^-$ ($15e^-$, BO $2.5$, para) match identically!
12. **b:** Along the $z$-axis, only **$2s$ and $2p_z$** (D) have matching axial symmetry and compatible energy!
13. **b:** Destructive interference subtracts amplitudes: $\sigma^* = \psi_A - \psi_B$.
14. **b:** (B) swaps intra/inter for *o*-nitrophenol (false); (C) swaps intra/inter for HF (false). A, D, E are all true!
15. **c:** Each $\text{H}_2\text{O}$ in tetrahedral ice donates 2 H-bonds and accepts 2 H-bonds via its 2 lone pairs → **$4$ neighbours**.

---

## Unit-End Practice Set (40 Separate Questions — 20 Verified Non-Overlapping PYQs + 20 Practice MCQs)

### Questions

1. **[JEE Main 2026 Jan — 21 Jan Shift 1]** Statement I: The number of species among $\text{SF}_4, \text{NH}_4^+, [\text{NiCl}_4]^{2-}, \text{XeF}_4, [\text{PtCl}_4]^{2-}, \text{SeF}_4$, and $[\text{Ni(CN)}_4]^{2-}$ that have tetrahedral geometry is $3$. Statement II: In $[\text{NO}_2, \text{BeH}_2, \text{BF}_3, \text{AlCl}_3]$, all molecules have an incomplete octet around the central atom.
   a) Statement I is true but Statement II is false
   b) Statement I is false but Statement II is true
   c) Both Statement I and Statement II are true
   d) Both Statement I and Statement II are false

2. **[JEE Main 2026 Jan — 28 Jan Shift 1]** Statement I: Among $\text{BF}_4^-, \text{SiF}_4, \text{XeF}_4$, and $\text{SF}_4$, the number of species with unequal E–F bond lengths is two. Statement II: Among $\text{O}_2^-, \text{O}_2^{2-}, \text{F}_2$, and $\text{O}_2^+$, $\text{O}_2^-$ has the highest bond order.
   a) Both Statement I and Statement II are false
   b) Statement I is true but Statement II is false
   c) Statement I is false but Statement II is true
   d) Both Statement I and Statement II are true

3. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Identify the **CORRECT** statements:
   (A) Dipole moment of $\text{NF}_3$ is higher than $\text{NH}_3$.
   (B) Dipole moment of $\text{BeH}_2$ is zero.
   (C) Bond order of $\text{O}_2^{2-}$ and $\text{F}_2$ is the same.
   (D) Formal charge on the central O atom of ozone is $-1$.
   (E) In $\text{NO}_2$, all three atoms satisfy the octet rule.
   a) A, C and D Only
   b) B, C and D Only
   c) B and C Only
   d) A, B, C, D and E

4. **[JEE Main 2025 Apr]** Which molecule (a) involves $sp^3d$ hybridization, (b) has different bond lengths, and (c) has a lone pair on the central atom?
   a) $\text{PF}_5$
   b) $\text{XeF}_4$
   c) $\text{SF}_4$
   d) $\text{XeF}_2$

5. **[JEE Main 2025 Apr]** Which molecules show **paramagnetic** behaviour?
   (A) $\text{O}_2$  (B) $\text{N}_2$  (C) $\text{F}_2$  (D) $\text{S}_2$  (E) $\text{Cl}_2$
   a) B only
   b) A and C only
   c) A and E only
   d) A and D only

6. **[JEE Main 2025 Jan]** Which statements are true regarding $\text{H}_2\text{O}, \text{NH}_3$, and $\text{CH}_4$?
   (A) Central atoms of all three are $sp^3$ hybridized.
   (B) H–O–H, H–N–H, and H–C–H angles are $104.5^\circ, 107.5^\circ$, and $109.5^\circ$ respectively.
   (C) Increasing dipole moment order is $\text{CH}_4 < \text{NH}_3 < \text{H}_2\text{O}$.
   (D) Both $\text{H}_2\text{O}$ and $\text{NH}_3$ are Lewis acids and $\text{CH}_4$ is a Lewis base.
   (E) In aqueous $\text{NH}_3$, $\text{NH}_3$ acts as a Bronsted acid and $\text{H}_2\text{O}$ as a base.
   a) A, B and C Only
   b) A, D and E Only
   c) C, D and E Only
   d) A, B, C and E Only

7. **[JEE Main 2025 Jan]** The pair of molecules having **square pyramidal** geometry is:
   a) $\text{BrF}_5$ and $\text{PCl}_5$
   b) $\text{SbF}_5$ and $\text{PCl}_5$
   c) $\text{SbF}_5$ and $\text{XeOF}_4$
   d) $\text{BrF}_5$ and $\text{XeOF}_4$

8. **[JEE Main 2024 Apr — 04 Apr Shift 1]** Which one of the following molecules has the **maximum dipole moment**?
   a) $\text{NF}_3$
   b) $\text{CH}_4$
   c) $\text{PF}_5$
   d) $\text{NH}_3$

9. **[JEE Main 2024 Apr — 04 Apr Shift 2]** How many compounds/species from $\text{BeCl}_2, \text{BCl}_3, \text{NF}_3, \text{XeF}_4, \text{CCl}_4, \text{H}_2\text{O}, \text{H}_2\text{S}, \text{HBr}, \text{CO}_2, \text{H}_2, \text{HCl}$ have a **non-zero** dipole moment?
   a) $4$
   b) $5$
   c) $6$
   d) $7$

10. **[JEE Main 2024 Apr — 05 Apr Shift 2]** How many compounds from $\text{HF}, \text{H}_2, \text{H}_2\text{S}, \text{CO}_2, \text{NH}_3, \text{BF}_3, \text{CH}_4, \text{CHCl}_3, \text{SiF}_4, \text{H}_2\text{O}, \text{BeF}_2$ have **zero** dipole moment?
    a) $4$
    b) $5$
    c) $6$
    d) $7$

11. **[JEE Main 2024 Apr — 08 Apr Shift 1]** How many molecules from $\text{CO}_2, \text{NO}_2, \text{H}_2\text{SO}_4, \text{BF}_3, \text{CH}_4, \text{SiF}_4, \text{ClO}_2, \text{PCl}_5, \text{BeF}_2, \text{C}_2\text{H}_6, \text{CHCl}_3, \text{CBr}_4$ are **exceptions to the octet rule**?
    a) $4$
    b) $5$
    c) $6$
    d) $7$

12. **[JEE Main 2024 Apr — 08 Apr Shift 2]** How many molecules among $\text{C}_2, \text{O}_2, \text{Be}_2, \text{Li}_2, \text{Ne}_2, \text{N}_2, \text{He}_2$ have a **bond order of $2$**?
    a) $1$
    b) $2$
    c) $3$
    d) $4$

13. **[JEE Main 2024 Apr — 09 Apr Shift 1]** In which pair do both central atoms exhibit **$sp^2$ hybridization**?
    a) $\text{H}_2\text{O}$ and $\text{NO}_2$
    b) $\text{BF}_3$ and $\text{NO}_2^-$
    c) $\text{NH}_2^-$ and $\text{H}_2\text{O}$
    d) $\text{NH}_2^-$ and $\text{BF}_3$

14. **[JEE Main 2024 Apr — 09 Apr Shift 2]** What is the **total number of electrons** present in all $\pi^*$ antibonding molecular orbitals of $\text{O}_2, \text{O}_2^+$, and $\text{O}_2^-$ combined?
    a) $4$
    b) $5$
    c) $6$
    d) $7$

15. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Assertion (A): $\text{PH}_3$ has a lower boiling point than $\text{NH}_3$. Reason (R): In the liquid state, $\text{NH}_3$ molecules associate via van der Waals forces while $\text{PH}_3$ molecules associate via hydrogen bonding.
    a) Both (A) and (R) are true and (R) is not the correct explanation
    b) (A) is false but (R) is true
    c) Both (A) and (R) are true and (R) is the correct explanation
    d) (A) is true but (R) is false

16. **[JEE Main 2024 Jan — 01 Feb Shift 2]** Statement (I): A $\pi$ bonding MO has lower electron density above and below the internuclear axis. Statement (II): A $\pi^*$ antibonding MO has a node between the nuclei.
    a) Both Statement I and Statement II are false
    b) Both Statement I and Statement II are true
    c) Statement I is false but Statement II is true
    d) Statement I is true but Statement II is false

17. **[JEE Main 2024 Jan — 27 Jan Shift 1]** The **sum of bond orders** of $\text{CO}$ and $\text{NO}^+$ is:
    a) $4$
    b) $5$
    c) $6$
    d) $7$

18. **[JEE Main 2024 Jan — 29 Jan Shift 2]** The total number of **antibonding molecular orbitals** formed from $2s$ and $2p$ atomic orbitals in a diatomic molecule is:
    a) $2$
    b) $3$
    c) $4$
    d) $8$

19. **[JEE Main 2023 Apr — 13 Apr Shift 1]** In which process does **bond order increase** AND magnetic character change from **paramagnetic to diamagnetic**?
    a) $\text{O}_2 \to \text{O}_2^+$
    b) $\text{O}_2 \to \text{O}_2^{2-}$
    c) $\text{NO} \to \text{NO}^+$
    d) $\text{N}_2 \to \text{N}_2^+$

20. **[JEE Main 2021 Feb — 25 Feb Shift 1]** According to MOT, the species that **does NOT exist** is:
    a) $\text{He}_2^-$
    b) $\text{He}_2^+$
    c) $\text{O}_2^{2-}$
    d) $\text{Be}_2$

21. **[Practice]** How many $\sigma$ and $\pi$ bonds are present in **hex-1,3-dien-5-yne** ($\text{C}_6\text{H}_6$)?
    a) $10\sigma, 4\pi$
    b) $11\sigma, 4\pi$
    c) $12\sigma, 3\pi$
    d) $11\sigma, 3\pi$

22. **[Practice]** The number of **lone pairs** on the central xenon atom in $\text{XeF}_2$, $\text{XeF}_4$, and $\text{XeOF}_4$ respectively are:
    a) $3, 2, 1$
    b) $2, 2, 1$
    c) $3, 1, 2$
    d) $1, 2, 3$

23. **[Practice]** Which of the following molecules has **trigonal bipyramidal** shape?
    a) $\text{BrF}_5$
    b) $\text{PF}_5$
    c) $\text{XeF}_4$
    d) $\text{SF}_6$

24. **[Practice]** Which species is **isoelectronic** with $\text{CO}$ ($14e^-$)?
    a) $\text{O}_2$
    b) $\text{NO}$
    c) $\text{CN}^-$
    d) $\text{F}_2$

25. **[Practice]** The **number of unpaired electrons** in $\text{O}_2^{2-}$ (peroxide ion) is:
    a) $0$
    b) $1$
    c) $2$
    d) $3$

26. **[Practice]** Among $\text{LiF}, \text{LiCl}, \text{LiBr}, \text{LiI}$, which has the **highest melting point** (strongest ionic lattice)?
    a) $\text{LiI}$
    b) $\text{LiBr}$
    c) $\text{LiCl}$
    d) $\text{LiF}$

27. **[Practice]** What is the **bond order** of $\text{He}_2^+$ ($3e^-$)?
    a) $0$
    b) $0.5$
    c) $1.0$
    d) $1.5$

28. **[Practice]** Which molecule has **all equal bond lengths**?
    a) $\text{SF}_4$
    b) $\text{PCl}_5$
    c) $\text{ClF}_3$
    d) $\text{SiF}_4$

29. **[Practice]** Which statement about **$\text{H}_2\text{O}$ and $\text{NH}_3$** is correct?
    a) Both are planar molecules
    b) Both are Lewis bases with $sp^3$ hybridized central atoms
    c) $\text{NH}_3$ has a smaller bond angle than $\text{H}_2\text{O}$
    d) Neither forms hydrogen bonds

30. **[Practice]** Which oxide is **paramagnetic**?
    a) $\text{Na}_2\text{O}$
    b) $\text{MgO}$
    c) $\text{Na}_2\text{O}_2$
    d) $\text{KO}_2$

31. **[Practice]** The total number of **molecular orbitals** formed by combining the $2s$ and $2p$ atomic orbitals of two atoms in a diatomic molecule is:
    a) $4$
    b) $6$
    c) $8$
    d) $10$

32. **[Practice]** Which of the following pairs is **NOT isostructural**?
    a) $\text{BF}_4^-$ and $\text{NH}_4^+$
    b) $\text{SiCl}_4$ and $\text{TiCl}_4$
    c) $\text{I}_3^-$ and $\text{XeF}_2$
    d) $\text{NH}_3$ and $\text{NO}_3^-$

33. **[Practice]** Which bond is the **most polar**?
    a) $\text{C–H}$
    b) $\text{N–H}$
    c) $\text{O–H}$
    d) $\text{F–H}$

34. **[Practice]** Why is the **boiling point of ethanol ($\text{C}_2\text{H}_5\text{OH}$)** much higher than that of **dimethyl ether ($\text{CH}_3\text{OCH}_3$)**?
    a) Ethanol has higher molar mass
    b) Ethanol forms intermolecular hydrogen bonds while dimethyl ether does not
    c) Dimethyl ether is ionic
    d) Ethanol has zero dipole moment

35. **[Practice]** How many **lone pairs** are on the central atom of an $\text{AB}_3$ T-shaped interhalogen molecule?
    a) $0$
    b) $1$
    c) $2$
    d) $3$

36. **[Practice]** Total number of electrons in **all bonding MOs** of $\text{O}_2^{2-}$ ($18e^-$) is:
    a) $6$
    b) $8$
    c) $10$
    d) $12$

37. **[Practice]** In $\text{NO}_3^-$, the formal charge on each of the two single-bonded oxygen atoms (in one canonical form) is:
    a) $0$
    b) $-1$
    c) $+1$
    d) $-2$

38. **[Practice]** Which molecule has **zero dipole moment** and **$sp$** hybridization?
    a) $\text{H}_2\text{O}$
    b) $\text{BeF}_2$
    c) $\text{SO}_2$
    d) $\text{NH}_3$

39. **[Practice]** In $\text{CH}_2=\text{CH–CN}$, what is the hybridization of the **cyanide carbon** (`–C≡N`)?
    a) $sp^3$
    b) $sp^2$
    c) $sp$
    d) $sp^3d$

40. **[Practice]** Which compound shows **intramolecular** hydrogen bonding (reducing its boiling point relative to its *para* isomer)?
    a) *p*-nitrophenol
    b) *o*-nitrophenol
    c) Ethanol
    d) Water

### Answer Key
1. b
2. a
3. c
4. c
5. d
6. a
7. d
8. d
9. b
10. c
11. c
12. b
13. b
14. c
15. d
16. c
17. c
18. c
19. c
20. d
21. b
22. a
23. b
24. c
25. a
26. d
27. b
28. d
29. b
30. d
31. c
32. d
33. d
34. b
35. c
36. c
37. b
38. b
39. c
40. b

### Detailed Explanations
1. **b:** Tetrahedral species: $\text{NH}_4^+$ and $[\text{NiCl}_4]^{2-}$ only (**$2$**, NOT $3$; $[\text{PtCl}_4]^{2-}$ and $[\text{Ni(CN)}_4]^{2-}$ are square planar, $\text{SF}_4/\text{SeF}_4$ see-saw). So Statement I is false; all four in Statement II lack an octet (true!).
2. **a:** Only **$\text{SF}_4$** ($1$ species, see-saw) has unequal bond lengths (I false). Highest BO is **$\text{O}_2^+$ ($2.5$)**, NOT $\text{O}_2^-$ ($1.5$) (II false).
3. **c:** (B) linear $\text{BeH}_2$ has $\mu = 0$ (true); (C) $\text{O}_2^{2-}$ and $\text{F}_2$ both have $18e^- \implies \text{BO}=1$ (true). (A), (D) ($+1$, not $-1$), and (E) ($\text{NO}_2$ odd $e^-$) are all false.
4. **c:** $\text{SF}_4$ is $sp^3d$, see-saw (axial $>$ equatorial), with $1$ lone pair ($\text{PF}_5$ has $0$ lp, $\text{XeF}_2$ equal bonds, $\text{XeF}_4$ is $sp^3d^2$).
5. **d:** $\text{O}_2$ ($16e^-$) and $\text{S}_2$ (same valence group as O!) both have $2$ unpaired electrons in $\pi^*$ orbitals → paramagnetic!
6. **a:** (A) all $sp^3$, (B) exact angles $104.5^\circ, 107.5^\circ, 109.5^\circ$, (C) $\text{CH}_4(0) < \text{NH}_3(1.47) < \text{H}_2\text{O}(1.85\text{ D})$ are all true. (D) & (E) falsely label basic $\text{NH}_3/\text{H}_2\text{O}$ as acids.
7. **d:** Both $\text{BrF}_5$ and $\text{XeOF}_4$ have `5 bp + 1 lp` (SN=6) → square pyramidal! ($\text{PCl}_5, \text{SbF}_5$ are TBP.)
8. **d:** $\text{CH}_4$ and $\text{PF}_5$ are $0$; $\text{NF}_3 = 0.24\text{ D}$; **$\text{NH}_3 = 1.47\text{ D}$** is maximum!
9. **b:** Polar ($\mu \neq 0$): **$\text{NF}_3, \text{H}_2\text{O}, \text{H}_2\text{S}, \text{HBr}, \text{HCl}$** ($5$ species). Others cancel to $0$.
10. **c:** Non-polar ($\mu = 0$): **$\text{H}_2, \text{CO}_2, \text{BF}_3, \text{CH}_4, \text{SiF}_4, \text{BeF}_2$** ($6$ species).
11. **c:** Exceptions: **$\text{NO}_2, \text{H}_2\text{SO}_4, \text{BF}_3, \text{ClO}_2, \text{PCl}_5, \text{BeF}_2$** ($6$ species).
12. **b:** $\text{BO}=2$ for **$\text{C}_2$** ($12e^-$) and **$\text{O}_2$** ($16e^-$) only ($2$ species).
13. **b:** $\text{BF}_3$ (SN=3) and $\text{NO}_2^-$ (SN=3) are both **$sp^2$**.
14. **c:** $\pi^*$ electrons: $\text{O}_2(2) + \text{O}_2^+(1) + \text{O}_2^-(3) = 6$.
15. **d:** $\text{PH}_3$ boils lower than $\text{NH}_3$ (A true). Reason R swaps them ($\text{NH}_3$ has H-bonding, $\text{PH}_3$ has van der Waals only → R false!).
16. **c:** A $\pi$ bonding MO has **higher** electron density above/below the axis (I false); $\pi^*$ has a **node** between nuclei (II true!).
17. **c:** $\text{CO}$ ($14e^-, \text{BO}=3$) + $\text{NO}^+$ ($14e^-, \text{BO}=3$) $= 6$.
18. **c:** From $2s$ (1 ABMO: $\sigma^*_{2s}$) + from $2p$ (3 ABMOs: $\pi^*_{2p_x}, \pi^*_{2p_y}, \sigma^*_{2p_z}$) $= 4$ ABMOs.
19. **c:** $\text{NO}$ ($15e^-$, BO $2.5$, paramagnetic) $\to \text{NO}^+$ ($14e^-$, BO $3.0$, diamagnetic)!
20. **d:** $\text{Be}_2$ ($8e^-$) has $\text{BO} = (4-4)/2 = 0$, so it does NOT exist.
21. **b:** Hex-1,3-dien-5-yne ($\text{CH}_2=\text{CH–CH=CH–C}\equiv\text{CH}$) has formula $\text{C}_6\text{H}_6$ ($12$ atoms) → $12-1 = 11\,\sigma$ bonds; $2\text{ double} + 1\text{ triple} = 4\,\pi$ bonds.
22. **a:** $\text{XeF}_2$: $\text{SN}=(8+2)/2=5 \implies 5-2=3\text{ lp}$; $\text{XeF}_4$: $\text{SN}=(8+4)/2=6 \implies 6-4=2\text{ lp}$; $\text{XeOF}_4$: $\text{SN}=(8+4)/2=6 \implies 6-5=1\text{ lp}$.
23. **b:** $\text{PF}_5$ has `5 bp + 0 lp` (SN=5) → trigonal bipyramidal.
24. **c:** $\text{CO}$ has $6+8 = 14\text{ e}^-$; $\text{CN}^-$ has $6+7+1 = 14\text{ e}^-$.
25. **a:** $\text{O}_2^{2-}$ ($18e^-$) fills $\pi^{*2}_{2p_x}\pi^{*2}_{2p_y}$ completely → $0$ unpaired electrons (diamagnetic!).
26. **d:** Smallest anion $\text{F}^-$ gives shortest interionic distance → largest lattice enthalpy → highest melting point!
27. **b:** $\text{He}_2^+$ ($3e^-$): $\sigma^2_{1s}\sigma^{*1}_{1s} \implies \text{BO} = (2-1)/2 = 0.5$.
28. **d:** Tetrahedral $\text{SiF}_4$ has four identical bond lengths ($sp^3d$ molecules like $\text{SF}_4, \text{PCl}_5, \text{ClF}_3$ do not!).
29. **b:** Both have lone pairs (Lewis bases) and SN=4 ($sp^3$). ($\text{NH}_3$ $107^\circ > \text{H}_2\text{O}$ $104.5^\circ$.)
30. **d:** $\text{KO}_2$ contains the superoxide ion $\text{O}_2^-$ ($17e^-$, $1$ unpaired electron → paramagnetic!).
31. **c:** $4$ AOs ($2s, 2p_x, 2p_y, 2p_z$) from each atom → $4+4 = 8$ MOs total.
32. **d:** $\text{NH}_3$ is trigonal pyramidal (`3+1`) while $\text{NO}_3^-$ is trigonal planar (`3+0`).
33. **d:** Largest electronegativity difference $|\Delta\text{EN}|$ is between F ($4.0$) and H ($2.1$) = $1.9$.
34. **b:** Ethanol has an `–O–H` group (strong intermolecular H-bonding); dimethyl ether has no `O–H` bond.
35. **c:** T-shaped (`SN=5`) = `3 bp + 2 lp` on central atom.
36. **c:** $\sigma^2_{1s}\sigma^2_{2s}\sigma^2_{2p_z}\pi^2_{2p_x}\pi^2_{2p_y} = 2+2+2+2+2 = 10$ bonding electrons.
37. **b:** Single-bonded O has $V=6, \text{dots}=6, \text{lines}=1 \implies 6-6-1 = -1$.
38. **b:** Linear $\text{BeF}_2$ (`2+0`, $sp$, $\mu = 0$).
39. **c:** Triple-bonded carbon (`–C≡N`) has $2$ sigma domains → **$sp$**.
40. **b:** *o*-nitrophenol places `–OH` right next to `–NO₂` for intramolecular H-bonding.
