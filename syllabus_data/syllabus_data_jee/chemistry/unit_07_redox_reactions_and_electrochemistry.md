# Unit 07: Redox Reactions and Electrochemistry (Sequence 08 of 20 — Official Unit 07 | Physical Chemistry)

> **Branch:** Physical Chemistry
> **Prerequisite Note:** This unit builds directly on **Unit 01** (mole concept, molar mass, concentration/molarity, and balanced chemical equations), **Unit 03** (electronegativity, covalent vs ionic bonding, and formal shapes/bond orders), **Unit 04** (enthalpy, entropy, and Gibbs free energy $\Delta G$), and **Unit 06** (equilibrium constant $K$, reaction quotient $Q$, pH, weak-acid dissociation constant $K_a$, and solubility product $K_{\text{sp}}$). Even so, every single idea here is taught from **absolute zero** in plain, everyday English—no prior redox or electricity background required.

## Complete List of JEE Main Topics in Unit 07
- Electronic concepts of oxidation and reduction, redox reactions, oxidation number, rules for assigning oxidation number, disproportionation, and balancing of redox reactions
- Electrolytic and metallic conduction, conductance in electrolytic solutions, specific and molar conductivities and their variation with concentration, Kohlrausch's law and its applications
- Electrochemical cells — Electrolytic and Galvanic cells, different types of electrodes, electrode potentials including standard electrode potential, half-cell and cell reactions, emf of a Galvanic cell and its measurement
- Nernst equation and its applications, concentration cells, relationship between cell potential and Gibbs energy change ($\Delta G^\circ = -nFE^\circ$), equilibrium constant ($K$), and pH/solubility links
- Faraday's laws of electrolysis (core electrolytic cells and preferential discharge), dry cell, lead accumulator, and fuel cells

---

## Topic 7.1: Oxidation, Reduction, Oxidation Number Rules, Disproportionation & Balancing Redox Reactions

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Think of a chemical reaction like two friends passing a rupee note back and forth. If Ravi hands ₹100 to Priya, two things happen **at the exact same instant**: Ravi *loses* ₹100, and Priya *gains* ₹100. You can never have a pure loss without someone else catching it.

In chemistry, the "money" getting passed around is **electrons ($e^-$)**—the tiny negatively charged particles sitting on the outside of every atom (recall Unit 02). Whenever one atom loses electrons and another atom gains those exact electrons, chemists call it a **redox reaction** (**RED**uction + **OX**idation).

Two super-famous everyday mnemonics lock this in forever:
- **OIL RIG:** **O**xidation **I**s **L**oss (of electrons); **R**eduction **I**s **G**ain (of electrons).
- **LEO the lion says GER:** **L**ose **E**lectrons = **O**xidation; **G**ain **E**lectrons = **R**eduction.

Every single rusting iron nail, every burning matchstick, every torch battery, and even the food breaking down inside your lungs is a redox reaction—electrons jumping from one species to another.

#### Step-by-Step Concept Mechanism
1. **Classical View vs. Electronic View of Oxidation and Reduction:**
   - **Classical (older, oxygen/hydrogen) idea:**
     - *Oxidation:* Addition of oxygen ($\text{O}$) or any electronegative element ($\text{Cl, F}$), OR removal of hydrogen ($\text{H}$) or any electropositive element. Example: $2\text{Mg} + \text{O}_2 \to 2\text{MgO}$ (magnesium gains oxygen → oxidised).
     - *Reduction:* Addition of hydrogen or any electropositive element, OR removal of oxygen or any electronegative element. Example: $\text{CuO} + \text{H}_2 \to \text{Cu} + \text{H}_2\text{O}$ (copper oxide loses oxygen → reduced).
   - **Modern Electronic View (always works, even with no O or H!):**
     - *Oxidation:* Loss of electrons (the atom's charge/number goes **UP**). Example: $\text{Na} \to \text{Na}^+ + e^-$.
     - *Reduction:* Gain of electrons (the atom's charge/number goes **DOWN**—literally *reduced* in value!). Example: $\text{Cl}_2 + 2e^- \to 2\text{Cl}^-$.
   - **Reducing Agent vs. Oxidising Agent (the single biggest beginner swap trap!):**
     - **Oxidising agent (oxidant):** The helper that **oxidises the other guy** by *stealing* electrons from it—so the oxidising agent itself gets **reduced**! Example: $\text{O}_2$, $\text{KMnO}_4$, $\text{K}_2\text{Cr}_2\text{O}_7$, $\text{H}_2\text{O}_2$ (usually), $\text{Cl}_2$, $\text{HNO}_3$.
     - **Reducing agent (reductant):** The helper that **reduces the other guy** by *donating* electrons to it—so the reducing agent itself gets **oxidised**! Example: $\text{Na}$, $\text{Zn}$, $\text{Fe}^{2+}$, $\text{H}_2$, $\text{C}$, $\text{CO}$, $\text{I}^-$, $\text{C}_2\text{O}_4^{2-}$.
     - *One-line check:* "Gets reduced = Oxidising agent. Gets oxidised = Reducing agent."

2. **What Is Oxidation Number (Oxidation State)?**
   Think of **oxidation number (ON)** as a pretend "scorecard charge": *what charge would an atom carry if every single bond around it broke completely in favour of the more electronegative atom (Unit 03)?*
   - In an ionic compound like $\text{NaCl}$, the electron really did jump from $\text{Na}$ to $\text{Cl}$, so ON equals the real ion charge: $\text{Na} = +1$, $\text{Cl} = -1$.
   - In a covalent molecule like $\text{HCl}$, $\text{Cl}$ pulls shared electrons much harder than $\text{H}$ (electronegativity $\text{Cl} = 3.0 > \text{H} = 2.1$). Pretending $\text{Cl}$ takes both shared electrons gives $\text{H} = +1$, $\text{Cl} = -1$.
   - Notice: **Oxidation** means ON **increases** (moves right on the number line, e.g., $-2 \to 0$ or $+2 \to +3$). **Reduction** means ON **decreases** (moves left on the number line, e.g., $+7 \to +2$ or $0 \to -1$).

3. **The 8 Golden Rules for Assigning Oxidation Number (Apply in Priority Order!):**
   - **Rule 1 (Free/Uncombined Elements):** Every atom in its pure elemental form has **ON $= 0$**. Examples: $\text{Na}, \text{Fe}, \text{H}_2, \text{O}_2, \text{O}_3, \text{P}_4, \text{S}_8, \text{Cl}_2$ all have ON $= 0$.
   - **Rule 2 (Monatomic Ions):** ON equals the exact charge on the ion. Examples: $\text{Na}^+ \Rightarrow +1$, $\text{Mg}^{2+} \Rightarrow +2$, $\text{Al}^{3+} \Rightarrow +3$, $\text{Cl}^- \Rightarrow -1$, $\text{N}^{3-} \Rightarrow -3$.
   - **Rule 3 (Group 1, Group 2 & Fluorine — NEVER break!):**
     - Alkali metals (Group 1: $\text{Li, Na, K, Rb, Cs}$) in compounds: **always $+1$**.
     - Alkaline earth metals (Group 2: $\text{Be, Mg, Ca, Sr, Ba}$) in compounds: **always $+2$**.
     - Fluorine ($\text{F}$, the most electronegative element) in compounds: **always $-1$**.
   - **Rule 4 (Hydrogen):** Usually **$+1$** when bonded to non-metals ($\text{H}_2\text{O}, \text{HCl}, \text{NH}_3$). Exception: **$-1$** in **metallic hydrides** where H bonds to a metal ($\text{NaH}, \text{LiH}, \text{CaH}_2, \text{LiAlH}_4$).
   - **Rule 5 (Oxygen):** Usually **$-2$**. Watch out for **4 classic JEE exceptions**:
     - *Peroxides* (contain an $-\text{O}-\text{O}-$ single bond, like $\text{H}_2\text{O}_2, \text{Na}_2\text{O}_2, \text{BaO}_2$): **ON of O $= -1$**.
     - *Superoxides* ($\text{KO}_2, \text{RbO}_2, \text{CsO}_2$): **ON of O $= -\frac{1}{2}$**.
     - *Oxygen difluoride* ($\text{OF}_2$): fluorine wins, so **O $= +2$**.
     - *Dioxygen difluoride* ($\text{O}_2\text{F}_2$): fluorine wins, so **O $= +1$**.
   - **Rule 6 (Other Halogens — Cl, Br, I):** Usually **$-1$** in binary metal halides ($\text{NaCl}, \text{KBr}, \text{KI}$). When bonded to **oxygen** or a more electronegative halogen ($\text{ClO}^-, \text{ClO}_3^-, \text{ClO}_4^-, \text{IF}_7$), they show **positive** oxidation states ($+1, +3, +5, +7$).
   - **Rule 7 (Zero-Sum Rule):**
     - In any neutral compound, the **sum of all ONs $= 0$**.
     - In any polyatomic ion, the **sum of all ONs $=$ overall charge on the ion**.
   - **Rule 8 (Average vs. Real Structural ON — Famous Paradoxes!):**
     If the algebra formula gives an impossible value higher than the atom's group number (max valence electrons) OR a strange fraction, **STOP and draw the Lewis structure!**
     - *$\text{CrO}_5$ (blue chromium peroxide, butterfly shape):* Algebra wrongly gives $\text{Cr} = +10$ (impossible! Cr only has $6$ valence electrons). Structure has $1$ normal oxo ($=\text{O}$, ON $-2$) and $2$ **peroxo** ($-\text{O}-\text{O}-$, four O atoms at $-1$). Real ON: $x + (-2) + 4(-1) = 0 \Rightarrow \mathbf{Cr = +6}$!
     - *$\text{H}_2\text{SO}_5$ (Caro's acid):* Algebra wrongly gives $\text{S} = +8$ (impossible, S max is $+6$). Structure has one $-\text{O}-\text{O}-\text{H}$ peroxo link (2 O at $-1$, 3 O at $-2$): $2(+1) + x + 3(-2) + 2(-1) = 0 \Rightarrow \mathbf{S = +6}$.
     - *$\text{H}_2\text{S}_2\text{O}_8$ (Marshall's acid):* Has one $-\text{O}-\text{O}-$ peroxo bridge (2 O at $-1$, 6 O at $-2$): $2(+1) + 2x + 6(-2) + 2(-1) = 0 \Rightarrow \mathbf{S = +6}$.
     - *$\text{Fe}_3\text{O}_4$:* Average ON $= +8/3$; really a mixed oxide $\text{FeO}\cdot\text{Fe}_2\text{O}_3$ (one $\text{Fe}^{2+}$ and two $\text{Fe}^{3+}$).
     - *$\text{C}_3\text{O}_2$ (carbon suboxide, $\text{O}=\text{C}=\text{C}=\text{C}=\text{O}$):* Average $= +4/3$; real ONs of the three C atoms are **$+2, 0, +2$**.
     - *$\text{Br}_3\text{O}_8$:* Average $= +16/3$; real ONs of the three Br atoms are **$+6, +4, +6$**.
     - *$\text{S}_4\text{O}_6^{2-}$ (tetrathionate ion):* Average $= +2.5$; real ONs of the four S atoms (in $\text{O}_3\text{S}-\text{S}-\text{S}-\text{SO}_3^{2-}$) are **$+5, 0, 0, +5$**.
     - *Polythionic acids $\text{H}_2\text{S}_x\text{O}_6$ ($x = 3$ to $5$):* Always have two terminal S atoms at **$+5$** and $(x-2)$ central bridging S atoms at **$0$**.

4. **The 4 Types of Redox Reactions (+ Non-Redox Check!):**
   - **Combination:** $\text{A} + \text{B} \to \text{C}$ (where at least one of A, B is elemental). Example: $\text{N}_2(g) + \text{O}_2(g) \to 2\text{NO}(g)$.
   - **Decomposition:** $\text{C} \to \text{A} + \text{B}$ (at least one product is elemental). Example: $2\text{KClO}_3(s) \xrightarrow{\Delta} 2\text{KCl}(s) + 3\text{O}_2(g)$ or $2\text{Pb(NO}_3)_2 \xrightarrow{\Delta} 2\text{PbO} + 4\text{NO}_2 + \text{O}_2$. *(Note: $\text{CaCO}_3 \to \text{CaO} + \text{CO}_2$ is decomposition, NOT redox—no ON changes!)*
   - **Displacement:** One atom/ion replaces another: $\text{X} + \text{YZ} \to \text{XZ} + \text{Y}$.
     - *Metal displacement:* $\text{Zn}(s) + \text{CuSO}_4(aq) \to \text{ZnSO}_4(aq) + \text{Cu}(s)$.
     - *Non-metal displacement:* $2\text{Na}(s) + 2\text{H}_2\text{O}(l) \to 2\text{NaOH}(aq) + \text{H}_2(g)$.
   - **Disproportionation (HUGE JEE favourite!):** ONE single element sitting in an **intermediate** oxidation state simultaneously gets **BOTH oxidised (goes UP) AND reduced (goes DOWN)** into two different products!
     - *Necessary condition:* The element MUST have **at least 3 possible oxidation states**, and it must currently sit in a **middle** state (neither its highest possible state nor its lowest possible state).
     - *Famous examples:*
       - $2\text{H}_2\text{O}_2 \to 2\text{H}_2\text{O} + \text{O}_2$ ($\text{O}$ goes $-1 \to -2$ and $0$).
       - $\text{Cl}_2 + 2\text{OH}^-$ (cold, dil.) $\to \text{Cl}^- + \text{ClO}^- + \text{H}_2\text{O}$ ($\text{Cl}$ goes $0 \to -1$ and $+1$).
       - $3\text{Cl}_2 + 6\text{OH}^-$ (hot, conc.) $\to 5\text{Cl}^- + \text{ClO}_3^- + 3\text{H}_2\text{O}$ ($\text{Cl}$ goes $0 \to -1$ and $+5$).
       - $\text{P}_4 + 3\text{OH}^- + 3\text{H}_2\text{O} \to \text{PH}_3 + 3\text{H}_2\text{PO}_2^-$ ($\text{P}$ goes $0 \to -3$ and $+1$).
       - $\text{S}_8 + 12\text{OH}^- \to 4\text{S}^{2-} + 2\text{S}_2\text{O}_3^{2-} + 6\text{H}_2\text{O}$ ($\text{S}$ goes $0 \to -2$ and $+2$).
       - $2\text{Cu}^+ \to \text{Cu}^{2+} + \text{Cu}$ ($\text{Cu}$ goes $+1 \to +2$ and $0$).
       - $3\text{MnO}_4^{2-} + 4\text{H}^+ \to 2\text{MnO}_4^- + \text{MnO}_2 + 2\text{H}_2\text{O}$ ($\text{Mn}$ goes $+6 \to +7$ and $+4$).
       - $2\text{NO}_2 + 2\text{OH}^- \to \text{NO}_2^- + \text{NO}_3^- + \text{H}_2\text{O}$ ($\text{N}$ goes $+4 \to +3$ and $+5$).
     - *Species that CANNOT disproportionate:*
       - Elements already at their **maximum** OS: $\text{ClO}_4^-$ ($\text{Cl}=+7$), $\text{BrO}_4^-$ ($\text{Br}=+7$), $\text{MnO}_4^-$ ($\text{Mn}=+7$), $\text{Cr}_2\text{O}_7^{2-}$ ($\text{Cr}=+6$), $\text{SO}_4^{2-}$ ($\text{S}=+6$), $\text{NO}_3^-$ ($\text{N}=+5$).
       - Elements already at their **minimum** OS: $\text{F}^-, \text{Cl}^-, \text{S}^{2-}, \text{N}^{3-}, \text{K}^+$ (cannot go lower).
       - **$\text{F}_2$:** Even though its OS is $0$, fluorine has NO positive oxidation state (most electronegative element!), so $\text{F}_2$ can only go down to $-1$, NEVER up—it **never** disproportionates!
   - **Comproportionation (reverse of disproportionation):** Two different states of the same element merge into one middle state. Example: $2\text{MnO}_4^- + 3\text{Mn}^{2+} + 2\text{H}_2\text{O} \to 5\text{MnO}_2 + 4\text{H}^+$ ($\text{Mn}: +7$ and $+2 \to +4$).
   - **Non-redox check:** Acid–base neutralisations ($\text{HCl} + \text{NaOH} \to \text{NaCl} + \text{H}_2\text{O}$) and precipitation reactions ($\text{AgNO}_3 + \text{NaCl} \to \text{AgCl} + \text{NaNO}_3$) show **zero change** in any ON.

5. **Balancing Redox Reactions — Ion-Electron (Half-Reaction) Method (5 Failsafe Steps):**
   Follow this exact checklist for **acidic medium**:
   - **Step 1:** Split into an **oxidation half-reaction** and a **reduction half-reaction** (skip spectator ions like $\text{K}^+, \text{Na}^+, \text{SO}_4^{2-}$).
   - **Step 2:** Balance all atoms **other than O and H**.
   - **Step 3:** Balance **oxygen (O)** by adding $\text{H}_2\text{O}$ molecules to the side that lacks O.
   - **Step 4:** Balance **hydrogen (H)** by adding $\text{H}^+$ ions to the side that lacks H.
   - **Step 5:** Balance **electrical charge** by adding electrons ($e^-$) to the more positive side. Multiply the two half-reactions by whole numbers so $e^-$ counts match, then **add** them and cancel anything common to both sides!
   - **For BASIC medium (1-step upgrade!):** Do Steps 1–5 *assuming acidic medium*, then for every $\text{H}^+$ present, **add the exact same number of $\text{OH}^-$ ions to BOTH sides**! Combine $\text{H}^+ + \text{OH}^- \to \text{H}_2\text{O}$ on one side and cancel extra $\text{H}_2\text{O}$!
   - **Final Audit:** Verify **every atom count** AND **total net charge** on LHS equals RHS.

6. **Crucial $\text{KMnO}_4$ & $\text{K}_2\text{Cr}_2\text{O}_7$ Medium Rules & Redox Titrations (Equivalence Law):**
   - **$\text{MnO}_4^-$ (purple, Mn $= +7$) depends on pH:**
     - *Acidic medium:* $\text{MnO}_4^- + 8\text{H}^+ + 5e^- \to \text{Mn}^{2+}$ (colourless) $+ 4\text{H}_2\text{O}$ (**$n$-factor $= 5$**).
     - *Neutral or faintly alkaline medium:* $\text{MnO}_4^- + 2\text{H}_2\text{O} + 3e^- \to \text{MnO}_2(s)$ (brown) $+ 4\text{OH}^-$ (**$n$-factor $= 3$**). *(Oxidises $\text{I}^- \to \text{IO}_3^-$ and $\text{S}_2\text{O}_3^{2-} \to \text{SO}_4^{2-}$ in neutral/weakly alkaline medium!)*
     - *Strongly alkaline medium:* $\text{MnO}_4^- + e^- \to \text{MnO}_4^{2-}$ (green) (**$n$-factor $= 1$**).
   - **$\text{Cr}_2\text{O}_7^{2-}$ (orange, Cr $= +6$) in acidic medium:**
     - $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \to 2\text{Cr}^{3+}$ (green) $+ 7\text{H}_2\text{O}$ (**$n$-factor $= 6$**, since $2$ Cr atoms each drop by $3$).
   - **Common reducing-agent $n$-factors:**
     - $\text{Fe}^{2+} \to \text{Fe}^{3+}$ (**$n = 1$**); Mohr's salt $\text{FeSO}_4\cdot(\text{NH}_4)_2\text{SO}_4\cdot 6\text{H}_2\text{O}$ (**$n = 1$**).
     - $\text{C}_2\text{O}_4^{2-} \to 2\text{CO}_2$ (**$n = 2$**; two C atoms go from $+3$ to $+4$).
     - $\text{H}_2\text{O}_2 \to \text{O}_2$ (reducing agent, **$n = 2$**) or $\text{H}_2\text{O}_2 \to 2\text{H}_2\text{O}$ (oxidising agent, **$n = 2$**).
     - $\text{S}_2\text{O}_3^{2-} \to \frac{1}{2}\text{S}_4\text{O}_6^{2-}$ with mild $\text{I}_2$ (**$n = 1$** per $\text{S}_2\text{O}_3^{2-}$, since avg S goes $+2 \to +2.5$). With strong $\text{Br}_2$ or $\text{MnO}_4^-$ (neutral), $\text{S}_2\text{O}_3^{2-} \to 2\text{SO}_4^{2-}$ (**$n = 8$** per $\text{S}_2\text{O}_3^{2-}$, since 2 S atoms go $+2 \to +6$).
   - **Redox Titration Law (never even need the balanced equation!):**
     $$\text{Gram Equivalents of Oxidant} = \text{Gram Equivalents of Reductant}$$
     $$n_{f,1} M_1 V_1 = n_{f,2} M_2 V_2$$
   - **Primary Standard Rules (frequently tested in JEE 2024–2026!):** A primary standard must be pure, stable in air, **NOT hygroscopic** (must not absorb moisture), **soluble** in water, react rapidly and stoichiometrically, and have a reasonably **high** molar mass (to reduce weighing error). Examples: oxalic acid, potassium hydrogen phthalate (KHP), $\text{K}_2\text{Cr}_2\text{O}_7$, anhydrous $\text{Na}_2\text{CO}_3$. **NOT** primary standards: $\text{NaOH}$ (hygroscopic), $\text{KMnO}_4$ (decomposes/reacts slowly with trace organic matter), $\text{Na}_2\text{Cr}_2\text{O}_7$ (hygroscopic), $\text{FeSO}_4$ (easily air-oxidised).
   - **Oxalic acid vs. $\text{KMnO}_4$ lab detail:** Heated initially to $\sim 60^\circ\text{C}$ because activation energy is high; $\text{Mn}^{2+}$ formed acts as an autocatalyst. **FAS (Mohr's salt) vs. $\text{KMnO}_4$** is done *cold* (heating would let air oxidise $\text{Fe}^{2+} \to \text{Fe}^{3+}$). $\text{KMnO}_4$ is a **self-indicator**; $\text{K}_2\text{Cr}_2\text{O}_7$ uses diphenylamine; iodometric titrations ($\text{I}_2$ vs $\text{Na}_2\text{S}_2\text{O}_3$) use **starch** (blue → colourless).

#### Formulas, Reactions, Symbols & Conditions
- **Sum rule:** $\sum (\text{ON of every atom}) = \text{net charge on species}$ ($0$ for neutral molecules).
- **Equivalent weight:**
  $$E = \frac{\text{Molar mass } (M)}{n\text{-factor}}$$
  where $n\text{-factor} = |\Delta\text{ON per atom}| \times (\text{number of atoms of that element per formula unit})$.
- **Titration law:**
  $$N_1 V_1 = N_2 V_2 \iff n_{f,1} M_1 V_1 = n_{f,2} M_2 V_2$$
  - Validity: $V_1, V_2$ must be in the **same unit** (both $\text{mL}$ or both $\text{L}$).
- **Key Standard Half-Reactions:**
  - $\text{MnO}_4^- + 8\text{H}^+ + 5e^- \to \text{Mn}^{2+} + 4\text{H}_2\text{O}$ (acidic; $n_f = 5$)
  - $\text{MnO}_4^- + 2\text{H}_2\text{O} + 3e^- \to \text{MnO}_2 + 4\text{OH}^-$ (neutral/faintly alkaline; $n_f = 3$)
  - $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \to 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$ (acidic; $n_f = 6$)
  - $2\text{S}_2\text{O}_3^{2-} + \text{I}_2 \to \text{S}_4\text{O}_6^{2-} + 2\text{I}^-$ (iodometry; $n_f(\text{S}_2\text{O}_3^{2-}) = 1$)
  - $2\text{Cu}^{2+} + 4\text{I}^- \to \text{Cu}_2\text{I}_2(s) + \text{I}_2$ (classic $\text{Cu}^{2+}$ + KI reaction)

#### Common Mistakes & Traps
- **Calling $\text{F}_2$ a disproportionating halogen:** Wrong! Fluorine can only go from $0 \to -1$, NEVER to $+1$. Only $\text{Cl}_2, \text{Br}_2, \text{I}_2$ disproportionate.
- **Confusing $n$-factor of $\text{Cr}_2\text{O}_7^{2-}$ as $3$ instead of $6$:** Each Cr changes from $+6 \to +3$ ($3$ units), AND there are **2 Cr atoms** per dichromate ion, so $n_f = 2 \times 3 = 6$!
- **Forgetting peroxo bonds in $\text{CrO}_5$, $\text{H}_2\text{SO}_5$, $\text{H}_2\text{S}_2\text{O}_8$:** Blind algebra gives $+10, +8, +7$—all impossible! Maximum ON of any element never exceeds its valence-electron count (Group 6 $\text{Cr} \le +6$, Group 16 $\text{S} \le +6$).
- **Forgetting $\text{KMnO}_4$ thermal decomposition is NOT disproportionation:** $2\text{KMnO}_4 \xrightarrow{\Delta} \text{K}_2\text{MnO}_4 + \text{MnO}_2 + \text{O}_2$ is an intramolecular redox decomposition (Mn only decreases $+7 \to +6, +4$, while O increases $-2 \to 0$).
- **Balancing basic-medium equations without checking charge:** Never leave $\text{H}^+$ ions in a basic-medium final answer, and always confirm net charge matches on both sides!
- **Swapping indicator types in titrations:** Acid–base indicators respond to **pH**; redox indicators respond to **oxidation potential** (NOT pH!).

#### JEE Main Speed Shortcuts
- **Oxidation-Number Ceiling Check:** If quick algebra gives ON $>$ group valence electrons ($>6$ for Cr/S, $>7$ for Cl/Mn, $>5$ for N/P), immediately replace one or more oxo pairs with peroxo ($-\text{O}-\text{O}-$) bonds—the true ON drops right to the group maximum!
- **Disproportionation 2-Second Filter:** Check only the element's current ON against `[min, max]`. At **max** ($\text{ClO}_4^-, \text{MnO}_4^-, \text{SO}_4^{2-}$) → NO. At **min** ($\text{Cl}^-, \text{S}^{2-}, \text{N}^{3-}$) → NO. Neutral $\text{F}_2$ → NO. Almost any middle state ($\text{H}_2\text{O}_2, \text{Cl}_2, \text{P}_4, \text{S}_8, \text{Cu}^+, \text{MnO}_4^{2-}, \text{NO}_2, \text{ClO}^-$) → YES!
- **$\text{MnO}_4^-$ $n$-Factor Memory Code "5 – 3 – 1" (A – N – B):** **A**cidic $= 5$ ($\text{Mn}^{2+}$), **N**eutral $= 3$ ($\text{MnO}_2$), strongly **B**asic $= 1$ ($\text{MnO}_4^{2-}$).
- **Skip-Balancing Titration Trick:** In any $M_1 V_1 n_{f,1} = M_2 V_2 n_{f,2}$ numerical, you only need the start and end ON of each key element—never waste 2 minutes balancing H, O, and $\text{H}_2\text{O}$!

#### Diagrams

<svg viewBox="0 0 680 285" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrRedOx" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
    <marker id="arrRedRed" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrBlue71" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Oxidation-Number Ladder, Disproportionation &amp; MnO4⁻ Medium Map</text>

  <!-- Vertical ladder -->
  <line x1="120" y1="52" x2="120" y2="255" stroke="#64748B" stroke-width="2"/>
  <circle cx="120" cy="60" r="4" fill="#DC2626"/>
  <text x="106" y="64" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">+7</text>
  <text x="134" y="64" font-size="10.5" fill="#64748B">ClO4⁻, MnO4⁻ (max: no ox)</text>
  <circle cx="120" cy="96" r="4" fill="#64748B"/>
  <text x="106" y="100" text-anchor="end" font-size="11" fill="currentColor">+5</text>
  <text x="134" y="100" font-size="10.5" fill="#64748B">ClO3⁻, IO3⁻</text>
  <circle cx="120" cy="132" r="4" fill="#64748B"/>
  <text x="106" y="136" text-anchor="end" font-size="11" fill="currentColor">+1</text>
  <text x="134" y="136" font-size="10.5" fill="#64748B">ClO⁻ (bleach)</text>
  <circle cx="120" cy="162" r="5" fill="#B8860B"/>
  <text x="106" y="166" text-anchor="end" font-size="11.5" font-weight="700" fill="#B8860B">0</text>
  <text x="134" y="166" font-size="10.5" font-weight="700" fill="#B8860B">Cl2 (element, middle)</text>
  <circle cx="120" cy="198" r="4" fill="#0F9D58"/>
  <text x="106" y="202" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">−1</text>
  <text x="134" y="202" font-size="10.5" fill="#64748B">Cl⁻, F⁻ (min: no red)</text>
  <circle cx="120" cy="238" r="4" fill="#0F9D58"/>
  <text x="106" y="242" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">−3</text>
  <text x="134" y="242" font-size="10.5" fill="#64748B">N³⁻, NH3 (min)</text>

  <!-- Up/down oxidation/reduction arrows -->
  <line x1="56" y1="205" x2="56" y2="80" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arrRedOx)"/>
  <text x="48" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626" transform="rotate(-90 48 142)">OXIDATION (Lose e⁻, OIL)</text>
  <line x1="78" y1="80" x2="78" y2="205" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrRedRed)"/>
  <text x="72" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F9D58" transform="rotate(90 72 142)">REDUCTION (Gain e⁻, RIG)</text>

  <!-- Disproportionation fork box -->
  <rect x="305" y="48" width="355" height="96" rx="8" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="482" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#B8860B">Disproportionation (Same Element Splits UP + DOWN)</text>
  <rect x="322" y="88" width="90" height="32" rx="6" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <text x="367" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Cl2 (0)</text>
  <line x1="412" y1="98" x2="482" y2="82" stroke="#DC2626" stroke-width="1.8" marker-end="url(#arrRedOx)"/>
  <line x1="412" y1="110" x2="482" y2="124" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arrRedRed)"/>
  <text x="492" y="86" font-size="11" font-weight="700" fill="#DC2626">ClO⁻ (+1) [Oxidised]</text>
  <text x="492" y="128" font-size="11" font-weight="700" fill="#0F9D58">Cl⁻ (−1) [Reduced]</text>
  <text x="482" y="140" text-anchor="middle" font-size="9.5" fill="#64748B">(Cold dilute OH⁻; F2 NEVER disproportionates!)</text>

  <!-- KMnO4 5-3-1 box -->
  <rect x="305" y="160" width="355" height="104" rx="8" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <text x="482" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#2563EB">KMnO4 Reduction: The "5 – 3 – 1" Rule</text>
  <text x="322" y="203" font-size="11" font-weight="700" fill="currentColor">Acidic (H⁺):</text>
  <line x1="408" y1="199" x2="444" y2="199" stroke="#2563EB" stroke-width="1.6" marker-end="url(#arrBlue71)"/>
  <text x="452" y="203" font-size="11" fill="currentColor">Mn²⁺ (+2, colourless) | n = 5</text>
  <text x="322" y="226" font-size="11" font-weight="700" fill="currentColor">Neutral/wk OH⁻:</text>
  <line x1="414" y1="222" x2="444" y2="222" stroke="#2563EB" stroke-width="1.6" marker-end="url(#arrBlue71)"/>
  <text x="452" y="226" font-size="11" fill="currentColor">MnO2 (+4, brown ppt) | n = 3</text>
  <text x="322" y="249" font-size="11" font-weight="700" fill="currentColor">Strong OH⁻:</text>
  <line x1="408" y1="245" x2="444" y2="245" stroke="#2563EB" stroke-width="1.6" marker-end="url(#arrBlue71)"/>
  <text x="452" y="249" font-size="11" fill="currentColor">MnO4²⁻ (+6, green) | n = 1</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Spotting Oxidation, Reduction & Agents)
In the reaction $\text{Fe}_2\text{O}_3(s) + 3\text{CO}(g) \to 2\text{Fe}(s) + 3\text{CO}_2(g)$, find the oxidation numbers of Fe and C on both sides, identify what is oxidised and reduced, and name the oxidising and reducing agents.
**Solution:**
- **Reactants:**
  - In $\text{Fe}_2\text{O}_3$: $2x + 3(-2) = 0 \implies \text{Fe} = +3$.
  - In $\text{CO}$: $y + (-2) = 0 \implies \text{C} = +2$.
- **Products:**
  - In $\text{Fe}(s)$ (pure element): $\text{Fe} = 0$.
  - In $\text{CO}_2$: $y' + 2(-2) = 0 \implies \text{C} = +4$.
- **Compare:**
  - $\text{Fe}$ goes $+3 \to 0$ (ON decreases) → **reduced**. Therefore **$\text{Fe}_2\text{O}_3$ is the oxidising agent**.
  - $\text{C}$ goes $+2 \to +4$ (ON increases) → **oxidised**. Therefore **$\text{CO}$ is the reducing agent**.

#### Example 2 (Foundation — Classic Peroxide Exception Paradoxes)
Calculate the oxidation number of the underlined central element in: (i) $\text{CrO}_5$, (ii) $\text{H}_2\text{SO}_5$, (iii) $\text{Na}_2\text{O}_2$, (iv) $\text{OF}_2$.
**Solution:**
- (i) $\text{CrO}_5$: Naive algebra gives $+10$, impossible for Cr (Group 6, max $+6$). The butterfly structure has $1$ oxo O ($-2$) and $4$ peroxo O atoms ($-1$ each): $x + (-2) + 4(-1) = 0 \implies \mathbf{x = +6}$.
- (ii) $\text{H}_2\text{SO}_5$: Naive algebra gives $+8$, impossible for S (max $+6$). Structure has $3$ normal O ($-2$) and $2$ peroxo O ($-1$): $2(+1) + x + 3(-2) + 2(-1) = 0 \implies \mathbf{x = +6}$.
- (iii) $\text{Na}_2\text{O}_2$: Na is always $+1$ (Rule 3), so $2(+1) + 2y = 0 \implies \mathbf{y = -1}$ (peroxide).
- (iv) $\text{OF}_2$: F is always $-1$ (Rule 3), so $z + 2(-1) = 0 \implies \mathbf{z = +2}$.

#### Example 3 (Intermediate — Balancing in Acidic Medium by Ion-Electron Method)
Balance the following reaction in acidic medium:
$$\text{MnO}_4^-(aq) + \text{C}_2\text{O}_4^{2-}(aq) \to \text{Mn}^{2+}(aq) + \text{CO}_2(g)$$
**Solution:**
- **Reduction half:** $\text{MnO}_4^- \to \text{Mn}^{2+}$
  - Balance O ($+4\text{H}_2\text{O}$ on RHS): $\text{MnO}_4^- \to \text{Mn}^{2+} + 4\text{H}_2\text{O}$
  - Balance H ($+8\text{H}^+$ on LHS): $\text{MnO}_4^- + 8\text{H}^+ \to \text{Mn}^{2+} + 4\text{H}_2\text{O}$
  - Balance charge (LHS $= +7$, RHS $= +2$; add $5e^-$ to LHS):
    $$\text{MnO}_4^- + 8\text{H}^+ + 5e^- \to \text{Mn}^{2+} + 4\text{H}_2\text{O}$$
- **Oxidation half:** $\text{C}_2\text{O}_4^{2-} \to \text{CO}_2$
  - Balance C: $\text{C}_2\text{O}_4^{2-} \to 2\text{CO}_2$ (O is already 4 = 4!)
  - Balance charge (LHS $= -2$, RHS $= 0$; add $2e^-$ to RHS):
    $$\text{C}_2\text{O}_4^{2-} \to 2\text{CO}_2 + 2e^-$$
- **Equalise electrons:** Multiply reduction half by $2$ and oxidation half by $5$ (LCM $= 10e^-$), then add:
  $$2\text{MnO}_4^- + 5\text{C}_2\text{O}_4^{2-} + 16\text{H}^+ \to 2\text{Mn}^{2+} + 10\text{CO}_2 + 8\text{H}_2\text{O}$$
- **Audit:** Mn: $2=2$; C: $10=10$; O: $8+20=28$ vs $20+8=28$; H: $16=16$; charge: $-2-10+16=+4$ vs $+4$. Exact!

#### Example 4 (Intermediate — Balancing Disproportionation in Basic Medium)
Balance $\text{P}_4(s) + \text{OH}^-(aq) + \text{H}_2\text{O}(l) \to \text{PH}_3(g) + \text{H}_2\text{PO}_2^-(aq)$ in basic medium.
**Solution:**
- **Reduction half** ($\text{P}: 0 \to -3$): $\text{P}_4 + 12\text{H}^+ + 12e^- \to 4\text{PH}_3$.
- **Oxidation half** ($\text{P}: 0 \to +1$): $\text{P}_4 + 8\text{H}_2\text{O} \to 4\text{H}_2\text{PO}_2^- + 8\text{H}^+ + 4e^-$.
- Multiply oxidation half by $3$ to match $12e^-$:
  $$3\text{P}_4 + 24\text{H}_2\text{O} \to 12\text{H}_2\text{PO}_2^- + 24\text{H}^+ + 12e^-$$
- Add both half-reactions (divide whole equation by $4$ to simplify coefficients):
  $$4\text{P}_4 + 24\text{H}_2\text{O} \to 4\text{PH}_3 + 12\text{H}_2\text{PO}_2^- + 12\text{H}^+$$
  $$\text{P}_4 + 6\text{H}_2\text{O} \to \text{PH}_3 + 3\text{H}_2\text{PO}_2^- + 3\text{H}^+$$
- **Convert to basic medium:** Add $3\text{OH}^-$ to both sides; $3\text{H}^+ + 3\text{OH}^- \to 3\text{H}_2\text{O}$, cancel $3\text{H}_2\text{O}$:
  $$\text{P}_4(s) + 3\text{OH}^-(aq) + 3\text{H}_2\text{O}(l) \to \text{PH}_3(g) + 3\text{H}_2\text{PO}_2^-(aq)$$
- **Audit:** P: $4 = 1+3$; O: $3+3=6$ vs $6$; H: $3+6=9$ vs $3+6=9$; charge: $-3 = -3$. Exact!

#### Example 5 (JEE Main Level — Skip-Balancing Redox Titration)
Calculate the volume of $0.02\text{ M KMnO}_4$ required to completely oxidise $25\text{ mL}$ of $0.1\text{ M}$ oxalic acid ($\text{H}_2\text{C}_2\text{O}_4$) in acidic medium.
**Solution:**
- Acidic $\text{MnO}_4^- \to \text{Mn}^{2+}$: $n_{f,1} = 7 - 2 = 5$.
- $\text{C}_2\text{O}_4^{2-} \to 2\text{CO}_2$: each C changes $+3 \to +4$ ($+1$), and there are $2$ C atoms, so $n_{f,2} = 2 \times 1 = 2$.
- Apply $n_{f,1} M_1 V_1 = n_{f,2} M_2 V_2$:
  $$5 \times 0.02 \times V_1 = 2 \times 0.1 \times 25$$
  $$0.10\,V_1 = 5.0 \implies V_1 = \mathbf{50\text{ mL}}$$

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** According to the electronic concept, **oxidation** is defined as:
   a) Gain of electrons by a species
   b) Loss of electrons by a species
   c) Decrease in oxidation number
   d) Addition of hydrogen

2. **[Conceptual]** In the reaction $\text{Zn}(s) + \text{Cu}^{2+}(aq) \to \text{Zn}^{2+}(aq) + \text{Cu}(s)$, which species is the **oxidising agent**?
   a) $\text{Zn}(s)$
   b) $\text{Zn}^{2+}(aq)$
   c) $\text{Cu}^{2+}(aq)$
   d) $\text{Cu}(s)$

3. **[Conceptual]** What is the oxidation number of oxygen in $\text{KO}_2$ (potassium superoxide)?
   a) $-2$
   b) $-1$
   c) $-\frac{1}{2}$
   d) $+2$

4. **[Conceptual]** The true oxidation state of chromium in chromium peroxide ($\text{CrO}_5$) is:
   a) $+4$
   b) $+6$
   c) $+8$
   d) $+10$

5. **[Conceptual]** In $\text{NaH}$, the oxidation number of hydrogen is:
   a) $+1$
   b) $0$
   c) $-1$
   d) $-\frac{1}{2}$

6. **[Conceptual]** Which of the following reactions is **NOT** a redox reaction?
   a) $2\text{Mg} + \text{O}_2 \to 2\text{MgO}$
   b) $\text{CaCO}_3 \xrightarrow{\Delta} \text{CaO} + \text{CO}_2$
   c) $\text{Zn} + 2\text{HCl} \to \text{ZnCl}_2 + \text{H}_2$
   d) $2\text{H}_2\text{O}_2 \to 2\text{H}_2\text{O} + \text{O}_2$

7. **[Conceptual]** What is the $n$-factor (equivalent factor) of $\text{K}_2\text{Cr}_2\text{O}_7$ when it acts as an oxidising agent in acidic medium?
   a) $2$
   b) $3$
   c) $5$
   d) $6$

8. **[Conceptual]** Which of the following can be safely used as a **primary standard** in titrimetric analysis?
   a) $\text{NaOH}$
   b) $\text{KMnO}_4$
   c) Oxalic acid ($\text{H}_2\text{C}_2\text{O}_4\cdot 2\text{H}_2\text{O}$)
   d) $\text{FeSO}_4\cdot 6\text{H}_2\text{O}$

9. **[Conceptual]** In the titration of oxalic acid against acidified $\text{KMnO}_4$, why is the flask warmed to about $60^\circ\text{C}$ initially?
   a) To decompose $\text{KMnO}_4$ into $\text{MnO}_2$
   b) Because the reaction has a high activation energy and needs initial formation of autocatalyst $\text{Mn}^{2+}$
   c) To evaporate excess water
   d) Because oxalic acid is insoluble in cold water

10. **[Conceptual]** When $\text{S}_2\text{O}_3^{2-}$ reacts with mild $\text{I}_2$ to form $\text{S}_4\text{O}_6^{2-}$, the average oxidation number of sulphur changes from:
    a) $+2$ to $+6$
    b) $+2$ to $+2.5$
    c) $+4$ to $+6$
    d) $0$ to $+2$

11. **[JEE Main 2024 Jan — 01 Feb Shift 1]** In acidic medium, $\text{K}_2\text{Cr}_2\text{O}_7$ shows oxidising action as represented in the half-reaction $\text{Cr}_2\text{O}_7^{2-} + X\text{H}^+ + Ye^- \to 2A + Z\text{H}_2\text{O}$. Then $X, Y, Z$ and $A$ are respectively:
    a) $8, 6, 4$ and $\text{Cr}_2\text{O}_3$
    b) $14, 7, 6$ and $\text{Cr}^{3+}$
    c) $8, 4, 6$ and $\text{Cr}_2\text{O}_3$
    d) $14, 6, 7$ and $\text{Cr}^{3+}$

12. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Which of the following reactions are disproportionation reactions?
    (A) $\text{Cu}^+ \to \text{Cu}^{2+} + \text{Cu}$
    (B) $3\text{MnO}_4^{2-} + 4\text{H}^+ \to 2\text{MnO}_4^- + \text{MnO}_2 + 2\text{H}_2\text{O}$
    (C) $2\text{KMnO}_4 \to \text{K}_2\text{MnO}_4 + \text{MnO}_2 + \text{O}_2$
    (D) $2\text{MnO}_4^- + 3\text{Mn}^{2+} + 2\text{H}_2\text{O} \to 5\text{MnO}_2 + 4\text{H}^+$
    a) (A), (B)
    b) (B), (C), (D)
    c) (A), (B), (C)
    d) (A), (D)

13. **[JEE Main 2024 Apr — 08 Apr Shift 1]** Among the halogens $\text{F}_2, \text{Cl}_2, \text{Br}_2$ and $\text{I}_2$, which can undergo disproportionation reactions?
    a) $\text{F}_2, \text{Cl}_2$ and $\text{Br}_2$
    b) $\text{F}_2$ and $\text{Cl}_2$
    c) Only $\text{I}_2$
    d) $\text{Cl}_2, \text{Br}_2$ and $\text{I}_2$

14. **[JEE Main 2021 Aug — 27 Aug Shift 1]** In polythionic acid, $\text{H}_2\text{S}_x\text{O}_6$ ($x = 3$ to $5$), the oxidation state(s) of sulphur is/are:
    a) $+5$ only
    b) $+6$ only
    c) $+3$ and $+5$ only
    d) $0$ and $+5$ only

15. **[JEE Main 2024 Jan — 30 Jan Shift 1]** For the reaction $2\text{MnO}_4^- + b\text{I}^- + c\text{H}_2\text{O} \to x\text{I}_2 + y\text{MnO}_2 + z\text{OH}^-$, if the equation is balanced with the smallest integer coefficients, the value of $z$ is:
    a) $4$
    b) $6$
    c) $8$
    d) $12$

### Answer Key
1. b
2. c
3. c
4. b
5. c
6. b
7. d
8. c
9. b
10. b
11. d
12. a
13. d
14. d
15. c

### Step-by-Step Solutions
1. **b:** By OIL RIG, **O**xidation **I**s **L**oss of electrons (oxidation number increases).
2. **c:** $\text{Cu}^{2+}$ gains $2e^-$ to become $\text{Cu}$ (gets reduced), so $\text{Cu}^{2+}$ is the oxidising agent that oxidises $\text{Zn}$ to $\text{Zn}^{2+}$.
3. **c:** Potassium (Group 1) is always $+1$, so $+1 + 2x = 0 \Rightarrow x = -1/2$ (superoxide ion $\text{O}_2^-$).
4. **b:** $\text{CrO}_5$ has $1$ oxo oxygen ($-2$) and $2$ peroxo linkages ($4$ oxygens at $-1$ each), giving $x - 2 - 4 = 0 \Rightarrow x = +6$.
5. **c:** Sodium is always $+1$ in compounds, so $+1 + x = 0 \Rightarrow x = -1$ (ionic hydride).
6. **b:** In $\text{CaCO}_3 \to \text{CaO} + \text{CO}_2$, $\text{Ca} = +2$, $\text{C} = +4$, and $\text{O} = -2$ on both sides—no atom changes oxidation state.
7. **d:** Each Cr drops from $+6$ to $+3$ ($3$ units), and there are $2$ Cr atoms per $\text{Cr}_2\text{O}_7^{2-}$, so $n_f = 2 \times 3 = 6$.
8. **c:** Oxalic acid dihydrate is pure, stable in air, non-hygroscopic, and water-soluble. $\text{NaOH}$ is hygroscopic, $\text{KMnO}_4$ is unstable/secondary, and $\text{FeSO}_4$ oxidises in air.
9. **b:** At room temperature, oxalic acid reacts very slowly with $\text{KMnO}_4$ due to high activation energy; warming to $60^\circ\text{C}$ kick-starts production of $\text{Mn}^{2+}$ ions, which autocatalyse the reaction.
10. **b:** In $\text{S}_2\text{O}_3^{2-}$, $2x + 3(-2) = -2 \Rightarrow x = +2$. In $\text{S}_4\text{O}_6^{2-}$, $4y + 6(-2) = -2 \Rightarrow y = +2.5$.
11. **d:** The balanced acidic reduction half-reaction is $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \to 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$, so $X = 14, Y = 6, Z = 7, A = \text{Cr}^{3+}$.
12. **a:** In (A), $\text{Cu}$ splits $+1 \to +2$ and $0$ (disproportionation). In (B), $\text{Mn}$ splits $+6 \to +7$ and $+4$ (disproportionation). In (C), $\text{Mn}$ only reduces while $\text{O}$ oxidises (decomposition redox). In (D), $+7$ and $+2$ merge to $+4$ (comproportionation).
13. **d:** $\text{F}_2$ cannot take a positive oxidation state because fluorine is the most electronegative element, so it never disproportionates. $\text{Cl}_2, \text{Br}_2$, and $\text{I}_2$ all disproportionate (e.g., $\text{X}_2 + 2\text{OH}^- \to \text{X}^- + \text{XO}^- + \text{H}_2\text{O}$).
14. **d:** In $\text{HO}_3\text{S}-(\text{S})_{x-2}-\text{SO}_3\text{H}$, the two terminal sulphurs bonded to oxygens have ON $+5$ and the $(x-2)$ central bridging sulphurs bonded only to sulphur atoms have ON $0$.
15. **c:** Reduction: $2\text{MnO}_4^- + 4\text{H}_2\text{O} + 6e^- \to 2\text{MnO}_2 + 8\text{OH}^-$. Oxidation: $6\text{I}^- \to 3\text{I}_2 + 6e^-$. Net: $2\text{MnO}_4^- + 6\text{I}^- + 4\text{H}_2\text{O} \to 3\text{I}_2 + 2\text{MnO}_2 + 8\text{OH}^-$, so $z = 8$.

---

## Topic 7.2: Electrolytic vs Metallic Conduction, Specific/Molar Conductivity, Dilution Plots & Kohlrausch's Law

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Imagine electricity moving through two completely different highways:
- A **copper wire** is like a rigid train track packed with tiny, weightless runners called **electrons**. Electrons zip straight through without shifting a single copper atom. Heat the copper wire up, and the copper atoms vibrate harder like commuters jostling in a corridor—so electrons bump more and resistance goes **UP** (conductance goes **DOWN**).
- A glass of **salt water** is like a swimming pool where heavy swimmers—charged ions ($\text{Na}^+$ and $\text{Cl}^-$)—physically carry bags of charge from one wall to the other! Heat the salt water up, and the water becomes less syrupy (lower viscosity) so ions swim **faster**—conductance goes **UP**!

That single picture explains 100% of conduction, dilution curves, and Kohlrausch's law.

#### Step-by-Step Concept Mechanism
1. **Metallic (Electronic) vs. Electrolytic (Ionic) Conduction:**
   - **Metallic conduction:** Charge carried by **free electrons**; NO movement of matter; NO chemical change; conductance **decreases** as temperature rises (more lattice vibration).
   - **Electrolytic conduction:** Charge carried by **ions** (cations and anions); **actual transfer of matter** occurs; chemical reactions happen at electrodes; conductance **increases** as temperature rises (lower viscosity, greater dissociation, faster ionic speed).
   - **Factors affecting electrolytic conductance:** Nature of electrolyte (strong vs weak), size and **hydration** of ions (smaller bare ion = stronger water coat = BIGGER hydrated ion = slower!), nature and viscosity of solvent, concentration, and temperature. *(TRAP: Electrode material does NOT affect the intrinsic electrolytic conductance of the solution!)*
   - **Materials by conductivity ($\kappa$ at $298.15\text{ K}$):** Conductors (metals, graphite, ionic solutions: roughly $1$ to $10^7\text{ S m}^{-1}$, e.g. $3.91, 12, 10^3$), Semiconductors ($\sim 10^{-6}$ to $10^{-2}\text{ S m}^{-1}$), Insulators ($\sim 10^{-16}$ to $10^{-10}\text{ S m}^{-1}$).

2. **From Resistance to Conductivity ($\kappa$) and Cell Constant ($G^*$):**
   Recall Ohm's law: a conductor of length $l$ and cross-sectional area $A$ has resistance:
   $$R = \rho \frac{l}{A}$$
   - **Resistivity ($\rho$):** Intrinsic opposition of the material (SI unit: $\Omega\text{ m}$; common lab unit: $\Omega\text{ cm}$).
   - **Conductance ($G$):** Ease of current flow $= \dfrac{1}{R}$ (SI unit: **siemens**, $\text{S} = \Omega^{-1} = \text{mho}$).
   - **Conductivity / Specific Conductance ($\kappa$, Greek "kappa"):** Conductance of a **$1\text{ cm}$ cube** (or $1\text{ m}$ cube) of solution!
     $$\kappa = \frac{1}{\rho} = \frac{1}{R} \cdot \frac{l}{A} = G \cdot G^*$$
     SI unit: $\text{S m}^{-1}$; common chemistry unit: $\text{S cm}^{-1}$. ($1\text{ S m}^{-1} = 10^{-2}\text{ S cm}^{-1}$, so $1\text{ S cm}^{-1} = 100\text{ S m}^{-1}$.)
   - **Cell Constant ($G^*$):** Fixed geometry factor of the conductivity cell $= \dfrac{l}{A}$ (unit: $\text{m}^{-1}$ or $\text{cm}^{-1}$). Measured once using a standard KCl solution:
     $$G^* = \kappa_{\text{std}} \cdot R_{\text{std}}$$
     Because $G^*$ stays fixed for the same cell, for any two solutions measured in the **same cell**: $\kappa_1 R_1 = \kappa_2 R_2$!
   - *How is resistance of an ionic solution measured?* Using **AC (alternating current)** on a Wheatstone bridge—NEVER DC! Why? DC causes electrolysis and changes the solution's composition!

3. **Molar Conductivity ($\Lambda_m$) — Fair Comparison per Mole:**
   Why can't we just compare $\kappa$ when we dilute a solution? Because adding water pushes ions farther apart, so the **number of ions inside each $1\text{ mL}$ cube drops**—meaning **$\kappa$ ALWAYS decreases on dilution** (for both strong AND weak electrolytes)!

   To track how well **1 full mole of electrolyte** conducts as you add more water, chemists define **molar conductivity ($\Lambda_m$)** as the conductance of the *entire* solution volume $V$ containing **$1\text{ mol}$** of electrolyte placed between two electrodes $1\text{ cm}$ (or $1\text{ m}$) apart:
   $$\Lambda_m = \kappa \times V = \frac{\kappa \times 1000}{M}$$
   *(when $\kappa$ is in $\text{S cm}^{-1}$ and molarity $M$ is in $\text{mol L}^{-1}$, giving $\Lambda_m$ in $\mathbf{\text{S cm}^2\text{ mol}^{-1}}$!)*
   - **SI unit check (avoid the $1000$ trap!):** If $\kappa$ is in $\text{S m}^{-1}$ and $c$ is in $\text{mol m}^{-3}$ ($c = 1000\,M$), then $\Lambda_m = \dfrac{\kappa}{c}$ in $\text{S m}^2\text{ mol}^{-1}$. Conversion: **$1\text{ S m}^2\text{ mol}^{-1} = 10^4\text{ S cm}^2\text{ mol}^{-1}$** (because $1\text{ m}^2 = 10^4\text{ cm}^2$).

4. **Effect of Dilution on $\Lambda_m$ — Strong vs. Weak Electrolytes ($\Lambda_m$ vs $\sqrt{c}$ Plots):**
   Adding water (lowering $c$, moving LEFT on the $\Lambda_m$ vs $\sqrt{c}$ graph) **ALWAYS increases $\Lambda_m$**, for two very different reasons:
   - **Strong Electrolytes (e.g., $\text{KCl, NaCl, HCl, BaCl}_2$):** Already $100\%$ split into ions at every concentration! Dilution simply separates positive and negative ions so they stop dragging on each other (weaker inter-ionic attraction), giving a **gentle, linear rise**. Governed by the **Debye–Hückel–Onsager equation**:
     $$\Lambda_m = \Lambda_m^\circ - A\sqrt{c}$$
     - Plotting $\Lambda_m$ (y-axis) vs $\sqrt{c}$ (x-axis) yields a **straight line** with y-intercept $= \mathbf{\Lambda_m^\circ}$ (limiting molar conductivity at infinite dilution, $c \to 0$) and **negative slope $= -A$**.
     - $A$ depends on solvent, temperature, and electrolyte charge type (1-1 like NaCl, 2-1 like $\text{CaCl}_2$, 2-2 like $\text{MgSO}_4$). Same charge type in same solvent at same $T$ → same $A$!
   - **Weak Electrolytes (e.g., $\text{CH}_3\text{COOH, NH}_4\text{OH, HF}$):** Only a tiny fraction ($\alpha$) is ionised in concentrated solution. Upon dilution, **degree of dissociation ($\alpha$) jumps dramatically** (Ostwald's dilution law, Unit 06: $\alpha \approx \sqrt{K_a/c}$)! So the $\Lambda_m$ vs $\sqrt{c}$ graph bends **steeply upward** near $c \to 0$ (asymptotic to the y-axis). You **cannot** extrapolate it graphically to read $\Lambda_m^\circ$!

5. **Kohlrausch's Law of Independent Migration of Ions (The LEGO-Block Law):**
   At infinite dilution ($c \to 0$), ions are infinitely far apart and do not bump into or feel each other. So each ion contributes its own fixed conductivity regardless of its partner!
   $$\Lambda_m^\circ = \nu_+ \lambda_+^\circ + \nu_- \lambda_-^\circ$$
   where $\nu_+, \nu_-$ are the number of cations and anions per formula unit, and $\lambda_+^\circ, \lambda_-^\circ$ are their limiting molar ionic conductivities.
   - Example: $\Lambda_m^\circ(\text{Al}_2(\text{SO}_4)_3) = 2\,\lambda^\circ(\text{Al}^{3+}) + 3\,\lambda^\circ(\text{SO}_4^{2-})$.
   - Example (Mohr's salt, $\text{FeSO}_4\cdot(\text{NH}_4)_2\text{SO}_4\cdot 6\text{H}_2\text{O}$): $\Lambda_m^\circ = \lambda^\circ(\text{Fe}^{2+}) + 2\,\lambda^\circ(\text{NH}_4^+) + 2\,\lambda^\circ(\text{SO}_4^{2-})$.
   - **4 Huge JEE Applications of Kohlrausch's Law:**
     1. *Find $\Lambda_m^\circ$ of a weak electrolyte by adding/subtracting strong ones:*
        $$\Lambda_m^\circ(\text{CH}_3\text{COOH}) = \Lambda_m^\circ(\text{CH}_3\text{COONa}) + \Lambda_m^\circ(\text{HCl}) - \Lambda_m^\circ(\text{NaCl})$$
     2. *Degree of dissociation ($\alpha$) of a weak electrolyte:*
        $$\alpha = \frac{\Lambda_m}{\Lambda_m^\circ}$$
     3. *Dissociation constant ($K_a$ or $K_b$) of a weak acid/base:*
        $$K_a = \frac{c\alpha^2}{1 - \alpha} = \frac{c\Lambda_m^2}{\Lambda_m^\circ(\Lambda_m^\circ - \Lambda_m)}$$
        Rearranged (famous 2024 PYQ form!): $c\Lambda_m^2 + K_a\Lambda_m\Lambda_m^\circ - K_a(\Lambda_m^\circ)^2 = 0$.
     4. *Solubility ($s$) and $K_{\text{sp}}$ of a sparingly soluble salt (e.g., $\text{AgCl, BaSO}_4$):* Since its saturated solution is ultra-dilute, assume $\Lambda_m \approx \Lambda_m^\circ$:
        $$s\ (\text{mol L}^{-1}) = \frac{\kappa_{\text{salt}} \times 1000}{\Lambda_m^\circ} \quad (\text{where } \kappa_{\text{salt}} = \kappa_{\text{soln}} - \kappa_{\text{water}})$$
   - **Why $\text{H}^+$ and $\text{OH}^-$ are conductivity superstars & why $\text{K}^+ > \text{Na}^+ > \text{Li}^+$:**
     - $\text{H}^+$ ($\approx 349.8\text{ S cm}^2\text{ mol}^{-1}$) and $\text{OH}^-$ ($\approx 198.6$) hop from water molecule to water molecule via hydrogen bonds (**Grotthuss proton-hopping mechanism**)—far faster than normal swimming!
     - Among alkali ions, bare $\text{Li}^+$ is smallest, so its surface charge pulls the **thickest water jacket** around it → largest *hydrated* radius → slowest swimmer! Thus limiting ionic conductivity order is $\text{Cs}^+ > \text{Rb}^+ > \text{K}^+ > \text{Na}^+ > \text{Li}^+$ (and similarly $\text{Ca}^{2+} > \text{Mg}^{2+}$).

#### Formulas, Reactions, Symbols & Conditions
- $R = \rho \dfrac{l}{A}$, $\quad G = \dfrac{1}{R}$, $\quad G^* = \dfrac{l}{A}$, $\quad \kappa = \dfrac{1}{\rho} = G \cdot G^* = \dfrac{G^*}{R}$
  - $R$: resistance ($\Omega$); $\rho$: resistivity ($\Omega\text{ m}$ or $\Omega\text{ cm}$); $G$: conductance ($\text{S}$); $G^*$: cell constant ($\text{m}^{-1}$ or $\text{cm}^{-1}$); $\kappa$: conductivity ($\text{S m}^{-1}$ or $\text{S cm}^{-1}$).
- $\Lambda_m = \dfrac{\kappa \times 1000}{M}$ ($\kappa$ in $\text{S cm}^{-1}$, $M$ in $\text{mol L}^{-1}$ → $\Lambda_m$ in $\text{S cm}^2\text{ mol}^{-1}$).
- $\Lambda_m = \dfrac{\kappa}{1000\,M}$ ($\kappa$ in $\text{S m}^{-1}$, $M$ in $\text{mol L}^{-1}$ → $\Lambda_m$ in $\text{S m}^2\text{ mol}^{-1}$).
- Unit bridges: $1\text{ S m}^2\text{ mol}^{-1} = 10^4\text{ S cm}^2\text{ mol}^{-1} = 10^2\text{ S dm}^2\text{ mol}^{-1}$.
- Debye–Hückel–Onsager (strong electrolytes only): $\Lambda_m = \Lambda_m^\circ - A c^{1/2}$
  - Unit of $A$ (when $c$ is in $\text{mol L}^{-1}$, $\Lambda_m$ in $\text{S cm}^2\text{ mol}^{-1}$): $\text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{1/2}$.
- Kohlrausch's Law: $\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$
- Weak electrolyte: $\alpha = \dfrac{\Lambda_m}{\Lambda_m^\circ}$ and $K_a = \dfrac{c\alpha^2}{1-\alpha}$ (for $\alpha \ll 1$, $K_a \approx c\alpha^2$).
- Sparingly soluble salt: $s = \dfrac{1000\,\kappa_{\text{salt}}}{\Lambda_m^\circ}$ ($\kappa$ in $\text{S cm}^{-1}$, $s$ in $\text{mol L}^{-1}$).

#### Common Mistakes & Traps
- **Saying "$\kappa$ increases on dilution":** NO! Conductivity ($\kappa$) is ions per unit volume, so $\kappa$ **always decreases** on dilution. **Molar conductivity ($\Lambda_m$)** is what **always increases** on dilution!
- **Saying "$\Lambda_m$ of strong electrolyte exceeds weak electrolyte":** Careful! $\Lambda_m^\circ(\text{CH}_3\text{COOH}) = 390.7$ is actually **HIGHER** than $\Lambda_m^\circ(\text{KCl}) = 149.3\text{ S cm}^2\text{ mol}^{-1}$ because $\text{H}^+$ is ultra-fast ($\lambda^\circ = 349.8$)!
- **Wrong hydration order for cations:** Students assume smaller $\text{Li}^+$ or $\text{Mg}^{2+}$ moves faster. Wrong! In water, smaller bare ion = heavier water coat = SLOWER! So $\text{K}^+ > \text{Na}^+$ and $\text{Ca}^{2+} > \text{Mg}^{2+}$.
- **Mixing $\text{cm}$ and $\text{m}$ in $\Lambda_m = \kappa \times 1000 / M$:** Only use $\times 1000$ when $\kappa$ is in $\text{S cm}^{-1}$! If $\kappa$ is in $\text{S m}^{-1}$, divide by $1000\,M$ to get $\text{S m}^2\text{ mol}^{-1}$.
- **Missing stoichiometric coefficients in Kohlrausch's Law:** For $\text{BaCl}_2$, $\Lambda_m^\circ = \lambda^\circ(\text{Ba}^{2+}) + \mathbf{2}\,\lambda^\circ(\text{Cl}^-)$. For divalent cation + divalent anion (like $\text{MgSO}_4$), formula is $1:1$, so coefficient is $1$ and $1$ (NOT $2$ and $2$!).
- **Thinking electrode material changes solution conductivity:** $\kappa$ and $G$ depend on the solution and geometry ($l/A$), NOT on whether the plate is Pt, Au, or graphite.

#### JEE Main Speed Shortcuts
- **Same-Cell Ratio Shortcut:** Whenever a question puts Solution 1 then Solution 2 in the *same conductivity cell*, write **$\kappa_1 R_1 = \kappa_2 R_2$** immediately—skip computing $G^*$!
- **Kohlrausch Add–Subtract Sign Check:** Target ion on LHS? Add the salt that contains it with the coefficient you need; subtract the unwanted counter-ions at the end. Check charge/ion cancellation in 3 seconds!
- **Unit-of-$A$ Check:** $\Lambda_m$ minus $A c^{1/2}$ means $[A] = [\Lambda_m]/[c^{1/2}] = (\text{S cm}^2\text{ mol}^{-1}) / (\text{mol}^{1/2}\text{ L}^{-1/2}) = \text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{1/2}$.
- **Fast $\text{S m}^{-1} \leftrightarrow \text{S cm}^{-1}$ Converter:** Divide by $100$ going $\text{m} \to \text{cm}$; multiply by $100$ going $\text{cm} \to \text{m}$. For $\Lambda_m$, multiply by $10^4$ going $\text{S m}^2\text{ mol}^{-1} \to \text{S cm}^2\text{ mol}^{-1}$.

#### Diagrams

<svg viewBox="0 0 680 295" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="axArr72" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748B"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Molar Conductivity (Λm) vs √c — Strong vs Weak Electrolyte</text>

  <!-- Axes -->
  <line x1="90" y1="240" x2="540" y2="240" stroke="#64748B" stroke-width="2" marker-end="url(#axArr72)"/>
  <line x1="90" y1="240" x2="90" y2="45" stroke="#64748B" stroke-width="2" marker-end="url(#axArr72)"/>
  <text x="315" y="274" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">√c  (mol^(1/2) L^(−1/2))</text>
  <text x="32" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" transform="rotate(-90 32 145)">Λm  (S cm² mol⁻¹)</text>

  <!-- Origin label -->
  <text x="82" y="254" text-anchor="end" font-size="10.5" fill="#64748B">0</text>
  <text x="165" y="256" text-anchor="middle" font-size="10" fill="#64748B">0.1</text>
  <text x="275" y="256" text-anchor="middle" font-size="10" fill="#64748B">0.2</text>
  <text x="385" y="256" text-anchor="middle" font-size="10" fill="#64748B">0.3</text>
  <text x="495" y="256" text-anchor="middle" font-size="10" fill="#64748B">0.4</text>
  <line x1="165" y1="236" x2="165" y2="244" stroke="#64748B" stroke-width="1.2"/>
  <line x1="275" y1="236" x2="275" y2="244" stroke="#64748B" stroke-width="1.2"/>
  <line x1="385" y1="236" x2="385" y2="244" stroke="#64748B" stroke-width="1.2"/>
  <line x1="495" y1="236" x2="495" y2="244" stroke="#64748B" stroke-width="1.2"/>

  <!-- Strong electrolyte line (KCl): dashed extrapolation + solid data -->
  <line x1="90" y1="126" x2="160" y2="133" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="6,4"/>
  <line x1="160" y1="133" x2="500" y2="168" stroke="#2563EB" stroke-width="2.8"/>
  <circle cx="90" cy="126" r="4.5" fill="#2563EB"/>
  <text x="82" y="130" text-anchor="end" font-size="10.5" font-weight="700" fill="#2563EB">Λ°m(KCl)</text>
  <text x="375" y="148" font-size="11.5" font-weight="700" fill="#2563EB">Strong: KCl (linear)</text>
  <text x="375" y="163" font-size="10" fill="#64748B">Λm = Λ°m − A√c  (slope = −A)</text>

  <!-- Weak electrolyte curve (CH3COOH): steep rise near c -> 0 -->
  <path d="M 103 52 Q 112 162, 165 198 T 500 227" fill="none" stroke="#DC2626" stroke-width="2.8"/>
  <text x="122" y="69" font-size="11.5" font-weight="700" fill="#DC2626">Weak: CH3COOH</text>
  <text x="122" y="83" font-size="10" fill="#64748B">Steep jump as α → 1</text>
  <text x="122" y="96" font-size="10" fill="#DC2626">(Cannot extrapolate!)</text>

  <!-- Legend / note box -->
  <rect x="440" y="50" width="220" height="72" rx="8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="550" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">On Dilution (Move LEFT)</text>
  <text x="454" y="87" font-size="10.5" fill="currentColor">• κ (conductivity): ↓ ALWAYS</text>
  <text x="454" y="102" font-size="10.5" fill="currentColor">• Λm (molar cond.): ↑ ALWAYS</text>
  <text x="454" y="116" font-size="10" fill="#64748B">Use Kohlrausch for weak Λ°m</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Resistance, Conductance, Cell Constant & $\kappa$)
A conductivity cell has two platinum plates of area $2.0\text{ cm}^2$ placed $1.0\text{ cm}$ apart. Filled with $0.1\text{ M KCl}$, its resistance is $80\,\Omega$. Find the cell constant ($G^*$), conductance ($G$), and conductivity ($\kappa$).
**Solution:**
- Cell constant: $G^* = \dfrac{l}{A} = \dfrac{1.0}{2.0} = \mathbf{0.50\text{ cm}^{-1}}$.
- Conductance: $G = \dfrac{1}{R} = \dfrac{1}{80} = \mathbf{0.0125\text{ S}}$.
- Conductivity: $\kappa = G \cdot G^* = 0.0125 \times 0.50 = \mathbf{6.25 \times 10^{-3}\text{ S cm}^{-1}}$ ($= 0.625\text{ S m}^{-1}$).

#### Example 2 (Foundation — Molar Conductivity & Unit Conversion)
A $0.05\text{ M NaCl}$ solution has conductivity $\kappa = 5.55 \times 10^{-3}\text{ S cm}^{-1}$. Calculate $\Lambda_m$ in both $\text{S cm}^2\text{ mol}^{-1}$ and $\text{S m}^2\text{ mol}^{-1}$.
**Solution:**
- In $\text{S cm}^2\text{ mol}^{-1}$:
  $$\Lambda_m = \frac{\kappa \times 1000}{M} = \frac{5.55 \times 10^{-3} \times 1000}{0.05} = \frac{5.55}{0.05} = \mathbf{111\text{ S cm}^2\text{ mol}^{-1}}$$
- In $\text{S m}^2\text{ mol}^{-1}$ (divide by $10^4$):
  $$\Lambda_m = 111 \times 10^{-4} = \mathbf{1.11 \times 10^{-2}\text{ S m}^2\text{ mol}^{-1}}$$

#### Example 3 (Intermediate — Kohlrausch's Law for a Weak Electrolyte)
Given $\Lambda_m^\circ(\text{CH}_3\text{COONa}) = 91.0$, $\Lambda_m^\circ(\text{HCl}) = 426.2$, and $\Lambda_m^\circ(\text{NaCl}) = 126.5\text{ S cm}^2\text{ mol}^{-1}$, find $\Lambda_m^\circ(\text{CH}_3\text{COOH})$.
**Solution:**
- Combine the three strong electrolytes so $\text{Na}^+$ and $\text{Cl}^-$ cancel out:
  $$\Lambda_m^\circ(\text{CH}_3\text{COOH}) = \Lambda_m^\circ(\text{CH}_3\text{COONa}) + \Lambda_m^\circ(\text{HCl}) - \Lambda_m^\circ(\text{NaCl})$$
  $$= 91.0 + 426.2 - 126.5 = 517.2 - 126.5 = \mathbf{390.7\text{ S cm}^2\text{ mol}^{-1}}$$

#### Example 4 (Intermediate — Degree of Dissociation & $K_a$ from Conductivity)
The conductivity of $0.001\text{ M}$ acetic acid is $4.95 \times 10^{-5}\text{ S cm}^{-1}$. If $\Lambda_m^\circ(\text{CH}_3\text{COOH}) = 390.5\text{ S cm}^2\text{ mol}^{-1}$, calculate $\alpha$ and $K_a$.
**Solution:**
- $\Lambda_m = \dfrac{1000 \times 4.95 \times 10^{-5}}{0.001} = 49.5\text{ S cm}^2\text{ mol}^{-1}$.
- $\alpha = \dfrac{\Lambda_m}{\Lambda_m^\circ} = \dfrac{49.5}{390.5} = \mathbf{0.1268}$.
- $K_a = \dfrac{c\alpha^2}{1 - \alpha} = \dfrac{0.001 \times (0.1268)^2}{1 - 0.1268} = \dfrac{1.607 \times 10^{-5}}{0.8732} = \mathbf{1.84 \times 10^{-5}\text{ mol L}^{-1}}$.

#### Example 5 (JEE Main Level — Sparingly Soluble Salt Solubility Product $K_{\text{sp}}$)
A saturated aqueous solution of $\text{AgCl}$ at $298\text{ K}$ has $\kappa_{\text{soln}} = 1.90 \times 10^{-6}\text{ S cm}^{-1}$, while pure water has $\kappa_{\text{water}} = 0.52 \times 10^{-6}\text{ S cm}^{-1}$. If $\Lambda_m^\circ(\text{AgCl}) = 138\text{ S cm}^2\text{ mol}^{-1}$, find $K_{\text{sp}}$ of $\text{AgCl}$.
**Solution:**
- Subtract water's conductivity first:
  $$\kappa_{\text{AgCl}} = (1.90 - 0.52) \times 10^{-6} = 1.38 \times 10^{-6}\text{ S cm}^{-1}$$
- Molar solubility $s$:
  $$s = \frac{1000 \times 1.38 \times 10^{-6}}{138} = 1.0 \times 10^{-5}\text{ mol L}^{-1}$$
- For $1:1$ salt $\text{AgCl}(s) \rightleftharpoons \text{Ag}^+ + \text{Cl}^-$:
  $$K_{\text{sp}} = s^2 = (1.0 \times 10^{-5})^2 = \mathbf{1.0 \times 10^{-10}\text{ M}^2}$$

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** When the temperature of a metal wire and an aqueous NaCl solution are both increased, their electrical conductances respectively:
   a) Increase, increase
   b) Decrease, decrease
   c) Decrease, increase
   d) Increase, decrease

2. **[Conceptual]** Which factor does **NOT** affect the electrolytic conductivity ($\kappa$) of an aqueous salt solution?
   a) Concentration of the electrolyte
   b) Nature of the solvent
   c) Material of the electrodes used
   d) Temperature of the solution

3. **[Conceptual]** Why is alternating current (AC) rather than direct current (DC) used to measure the resistance of a conductivity cell?
   a) AC has higher voltage than DC
   b) DC causes electrolysis and alters the composition of the solution
   c) AC eliminates the cell constant
   d) Ions cannot move in DC

4. **[Conceptual]** Upon adding more pure water (dilution) to an aqueous solution of KCl or $\text{CH}_3\text{COOH}$, what happens to specific conductivity ($\kappa$) and molar conductivity ($\Lambda_m$)?
   a) Both increase
   b) Both decrease
   c) $\kappa$ decreases, $\Lambda_m$ increases
   d) $\kappa$ increases, $\Lambda_m$ decreases

5. **[Conceptual]** The SI unit of cell constant ($G^*$) and molar conductivity ($\Lambda_m$) are respectively:
   a) $\text{m}$ and $\text{S m}^{-1}$
   b) $\text{m}^{-1}$ and $\text{S m}^2\text{ mol}^{-1}$
   c) $\text{cm}^{-1}$ and $\text{S cm}^{-2}\text{ mol}$
   d) $\text{m}^{-1}$ and $\text{S m}^{-2}\text{ mol}^{-1}$

6. **[Conceptual]** Why is $\Lambda_m^\circ(\text{CH}_3\text{COOH})$ obtained using Kohlrausch's law rather than by extrapolating its $\Lambda_m$ vs $\sqrt{c}$ plot?
   a) Acetic acid is completely insoluble at low concentration
   b) Its curve shoots up almost vertically near $c \to 0$, making graphical extrapolation impossible
   c) Acetic acid reacts with platinum electrodes
   d) Kohlrausch's law only works for concentrated acids

7. **[Conceptual]** Using Kohlrausch's law, $\Lambda_m^\circ$ for $\text{Al}_2(\text{SO}_4)_3$ equals:
   a) $\lambda^\circ(\text{Al}^{3+}) + \lambda^\circ(\text{SO}_4^{2-})$
   b) $3\lambda^\circ(\text{Al}^{3+}) + 2\lambda^\circ(\text{SO}_4^{2-})$
   c) $2\lambda^\circ(\text{Al}^{3+}) + 3\lambda^\circ(\text{SO}_4^{2-})$
   d) $\frac{1}{2}\lambda^\circ(\text{Al}^{3+}) + \frac{1}{3}\lambda^\circ(\text{SO}_4^{2-})$

8. **[Conceptual]** Why does $\text{K}^+$ have a higher limiting molar ionic conductivity than $\text{Li}^+$ in water?
   a) $\text{K}^+$ is heavier so gravity pulls it faster
   b) $\text{Li}^+$ is smaller in bare size so it is much more heavily hydrated, giving a larger hydrated radius
   c) $\text{K}^+$ moves by proton hopping
   d) $\text{Li}^+$ carries a $+2$ charge in water

9. **[Conceptual]** The exceptionally high limiting molar conductivity of $\text{H}^+$ ions in aqueous solution ($\approx 350\text{ S cm}^2\text{ mol}^{-1}$) is mainly due to:
   a) High electronegativity of hydrogen
   b) Zero mass of a proton
   c) Proton-hopping (Grotthuss mechanism) along hydrogen-bonded water chains
   d) Covalent bonding with anions

10. **[Conceptual]** Convert $\Lambda_m = 2.5 \times 10^{-2}\text{ S m}^2\text{ mol}^{-1}$ into $\text{S cm}^2\text{ mol}^{-1}$:
    a) $2.5$
    b) $25$
    c) $250$
    d) $2500$

11. **[JEE Main 2025 Apr]** The correct order of limiting molar conductivity for cations in water at $298\text{ K}$ is:
    a) $\text{H}^+ > \text{Na}^+ > \text{K}^+ > \text{Ca}^{2+} > \text{Mg}^{2+}$
    b) $\text{H}^+ > \text{Ca}^{2+} > \text{Mg}^{2+} > \text{K}^+ > \text{Na}^+$
    c) $\text{Mg}^{2+} > \text{H}^+ > \text{Ca}^{2+} > \text{K}^+ > \text{Na}^+$
    d) $\text{H}^+ > \text{Na}^+ > \text{Ca}^{2+} > \text{Mg}^{2+} > \text{K}^+$

12. **[JEE Main 2024 Apr — 04 Apr Shift 2]** For a strong electrolyte, a plot of molar conductivity against $(\text{concentration})^{1/2}$ is a straight line with a negative slope. The correct unit for the slope constant $A$ (with $c$ in $\text{mol L}^{-1}$ and $\Lambda_m$ in $\text{S cm}^2\text{ mol}^{-1}$) is:
    a) $\text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{-1/2}$
    b) $\text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{1/2}$
    c) $\text{S cm}^2\text{ mol}^{-3/2}\text{ L}$
    d) $\text{S cm}^2\text{ mol}^{-1}\text{ L}^{1/2}$

13. **[JEE Main 2024 Apr — 05 Apr Shift 1]** Molar ionic conductivities of a divalent cation and a divalent anion are $57\text{ S cm}^2\text{ mol}^{-1}$ and $73\text{ S cm}^2\text{ mol}^{-1}$ respectively. The limiting molar conductivity of the electrolyte formed by them is:
    a) $187\text{ S cm}^2\text{ mol}^{-1}$
    b) $260\text{ S cm}^2\text{ mol}^{-1}$
    c) $130\text{ S cm}^2\text{ mol}^{-1}$
    d) $65\text{ S cm}^2\text{ mol}^{-1}$

14. **[JEE Main 2021 Mar — 18 Mar Shift 2]** The molar conductivities at infinite dilution of barium chloride, sulphuric acid, and hydrochloric acid are $280, 860$, and $426\text{ S cm}^2\text{ mol}^{-1}$ respectively. The molar conductivity at infinite dilution of barium sulphate (in $\text{S cm}^2\text{ mol}^{-1}$) is:
    a) $144$
    b) $288$
    c) $576$
    d) $714$

15. **[JEE Main 2025 Apr]** The molar conductance of an infinitely dilute solution of ammonium chloride is $185\text{ S cm}^2\text{ mol}^{-1}$ and the ionic conductances of $\text{OH}^-$ and $\text{Cl}^-$ ions are $170$ and $70\text{ S cm}^2\text{ mol}^{-1}$, respectively. If the molar conductance of $0.02\text{ M NH}_4\text{OH}$ is $85.5\text{ S cm}^2\text{ mol}^{-1}$, its degree of dissociation is $x \times 10^{-1}$. The value of $x$ is:
    a) $2$
    b) $3$
    c) $4$
    d) $5$

### Answer Key
1. c
2. c
3. b
4. c
5. b
6. b
7. c
8. b
9. c
10. c
11. b
12. b
13. c
14. b
15. b

### Step-by-Step Solutions
1. **c:** Heating a metal boosts lattice vibrations, scattering electrons (conductance **decreases**). Heating an ionic solution lowers viscosity and boosts ion mobility/dissociation (conductance **increases**).
2. **c:** Electrolytic conductivity depends on the ions, concentration, solvent, and temperature—not on the nature of the electrode material.
3. **b:** Passing DC drives electrolysis at the plates, changing ion concentrations and polarising electrodes. AC prevents net chemical change.
4. **c:** Dilution cuts the number of ions per unit volume, so $\kappa$ always **decreases**; yet total volume per mole rises and inter-ionic drag drops (and $\alpha$ rises for weak electrolytes), so $\Lambda_m$ always **increases**.
5. **b:** $G^* = l/A$ has SI unit $\text{m}/\text{m}^2 = \text{m}^{-1}$; $\Lambda_m = \kappa/c$ has SI unit $(\text{S m}^{-1})/(\text{mol m}^{-3}) = \text{S m}^2\text{ mol}^{-1}$.
6. **b:** Weak electrolytes ionise sharply as $c \to 0$, producing a steep asymptotic curve that never meets the y-axis linearly.
7. **c:** One formula unit of $\text{Al}_2(\text{SO}_4)_3$ dissociates into $2\,\text{Al}^{3+} + 3\,\text{SO}_4^{2-}$, so $\Lambda_m^\circ = 2\lambda^\circ(\text{Al}^{3+}) + 3\lambda^\circ(\text{SO}_4^{2-})$.
8. **b:** High charge density on tiny bare $\text{Li}^+$ attracts a thick shell of water molecules, giving it a bigger hydrated radius and lower speed than $\text{K}^+$.
9. **c:** $\text{H}^+$ relays rapidly through hydrogen bonds in water via the Grotthuss proton-hopping mechanism.
10. **c:** $1\text{ S m}^2\text{ mol}^{-1} = 10^4\text{ S cm}^2\text{ mol}^{-1}$, so $2.5 \times 10^{-2} \times 10^4 = 250\text{ S cm}^2\text{ mol}^{-1}$.
11. **b:** Literature values at $298\text{ K}$ ($\text{S cm}^2\text{ mol}^{-1}$): $\text{H}^+ (349.8) > \text{Ca}^{2+} (119.0) > \text{Mg}^{2+} (106.1) > \text{K}^+ (73.5) > \text{Na}^+ (50.1)$. Divalent ions beat monovalent alkali ions due to higher charge, and within each charge group the larger bare ion ($\text{Ca}^{2+}, \text{K}^+$) is less hydrated and moves faster.
12. **b:** From $\Lambda_m = \Lambda_m^\circ - A c^{1/2}$, units of $A = (\text{S cm}^2\text{ mol}^{-1}) / (\text{mol}^{1/2}\text{ L}^{-1/2}) = \text{S cm}^2\text{ mol}^{-3/2}\text{ L}^{1/2}$.
13. **c:** A divalent cation ($+2$) and divalent anion ($-2$) combine in a $1:1$ formula unit, so $\Lambda_m^\circ = 1(57) + 1(73) = 130\text{ S cm}^2\text{ mol}^{-1}$.
14. **b:** $\Lambda_m^\circ(\text{BaSO}_4) = \Lambda_m^\circ(\text{BaCl}_2) + \Lambda_m^\circ(\text{H}_2\text{SO}_4) - 2\Lambda_m^\circ(\text{HCl}) = 280 + 860 - 2(426) = 1140 - 852 = 288\text{ S cm}^2\text{ mol}^{-1}$.
15. **b:** $\Lambda_m^\circ(\text{NH}_4^+) = 185 - 70 = 115\text{ S cm}^2\text{ mol}^{-1}$. Then $\Lambda_m^\circ(\text{NH}_4\text{OH}) = 115 + 170 = 285\text{ S cm}^2\text{ mol}^{-1}$. Thus $\alpha = 85.5 / 285 = 0.3 = 3 \times 10^{-1}$, so $x = 3$.

---

## Topic 7.3: Galvanic Cells, Standard Electrode Potentials, Electrochemical Series & Gibbs Energy ($\Delta G^\circ = -nFE^\circ$)

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Drop a zinc strip directly into a blue copper sulphate ($\text{CuSO}_4$) glass. What happens? Electrons jump directly from zinc atoms to copper ions right on the metal surface, turning the blue colour pale and warming up the glass—all that chemical energy escapes uselessly as **heat**.

Now pull those two halves apart into **two separate beakers**: zinc in $\text{ZnSO}_4$, copper in $\text{CuSO}_4$. Connect the two metal strips with a **copper wire** (and link the two solutions with a tiny glass bridge filled with jelly salt). Now the electrons *want* to travel from zinc to copper, so they are **forced to march through the wire**—and you can plug in a bulb, a fan, or your phone charger along the way!

**That two-beaker electron waterfall is a Galvanic (or Voltaic) cell—literally a chemical battery!**

#### Step-by-Step Concept Mechanism
1. **Why the Anode Is Negative ($-$) in a Galvanic Cell — Lock In "LOAN":**
   Use the single greatest electrochemistry mnemonic ever created: **LOAN**!
   - **L** = **L**eft side (written on the left in cell notation)
   - **O** = **O**xidation happens here ($\text{Zn} \to \text{Zn}^{2+} + 2e^-$)
   - **A** = **A**node
   - **N** = **N**egative terminal ($-$) *(in a Galvanic cell!)*
   Why is the anode negative? Because zinc atoms leave electrons behind on the zinc rod as $\text{Zn}^{2+}$ slips into the water—so the anode piles up extra negative electrons and pushes them out through the wire toward the **cathode (right side, reduction, positive $+$)**!
   - *External circuit:* **Electrons flow Anode $\to$ Cathode** (left $\to$ right).
   - *Conventional electric current:* Flows **Cathode $\to$ Anode** (opposite to electron flow).
   - *Mass change in Daniell cell:* Zinc anode slowly **dissolves (loses mass)**; copper cathode gets plated (gains mass)!

2. **The Salt Bridge — The Silent Hero:**
   Without a salt bridge, the anode beaker fills up with extra $+$ charge ($\text{Zn}^{2+}$) and the cathode beaker fills up with extra $-$ charge ($\text{SO}_4^{2-}$) within milliseconds—stopping the electron flow dead!
   An inverted U-tube filled with agar-agar gel containing an **inert electrolyte** like $\text{KCl}$, $\text{KNO}_3$, or $\text{NH}_4\text{NO}_3$ performs two jobs:
   - Completes the internal electrical circuit.
   - Maintains **electrical neutrality** in both beakers (**anions $\text{Cl}^-$ drift into anode beaker**; **cations $\text{K}^+$ drift into cathode beaker**—easy memory: **A**nions $\to$ **A**node, **C**ations $\to$ **C**athode!).
   - *Requirement for salt bridge electrolyte:* Both cation and anion should have **nearly equal ionic speeds/transport numbers** (like $\text{K}^+$ and $\text{Cl}^-$) so no extra liquid-junction voltage builds up, and neither ion may react with either beaker (e.g., **do NOT use KCl salt bridge with $\text{Ag}^+$ or $\text{Pb}^{2+}$ cells**, because $\text{AgCl}$ precipitates!).

3. **Standard Cell Representation (IUPAC Shortcut Notation):**
   Always write **Anode on the left, Cathode on the right**, separated by a double vertical bar `||` (representing the salt bridge), with single vertical bars `|` marking phase boundaries (solid vs liquid/gas vs solution):
   $$\text{Zn}(s) \mid \text{Zn}^{2+}(aq, 1\text{ M}) \parallel \text{Cu}^{2+}(aq, 1\text{ M}) \mid \text{Cu}(s)$$
   - When a half-cell has no solid metal conductor (e.g., gas $\text{H}_2$ or redox pair $\text{Fe}^{3+}/\text{Fe}^{2+}$), add an **inert platinum ($\text{Pt}$) electrode** at the outer edge, e.g., $\text{Pt}(s) \mid \text{H}_2(g, 1\text{ bar}) \mid \text{H}^+(aq)$.

4. **The 4 Main Types of Electrodes (Official JEE Syllabus!):**
   - **Metal – Metal Ion Electrode:** A metal rod dipped in a solution of its own ions. Example: $\text{Zn}(s) \mid \text{Zn}^{2+}(aq)$ or $\text{Cu}(s) \mid \text{Cu}^{2+}(aq)$.
   - **Gas – Ion Electrode:** A gas bubbled over an inert Pt foil dipped in ions of that gas. Example: **Standard Hydrogen Electrode (SHE)**, $\text{Pt}(s) \mid \text{H}_2(g, 1\text{ bar}) \mid \text{H}^+(aq, 1\text{ M})$.
   - **Metal – Metal Insoluble Salt – Anion Electrode:** A metal coated with its sparingly soluble salt dipped in a soluble salt sharing the same anion! Classic JEE examples:
     - **Calomel electrode:** $\text{Hg}(l) \mid \text{Hg}_2\text{Cl}_2(s) \mid \text{Cl}^-(aq)$ (half-reaction: $\text{Hg}_2\text{Cl}_2 + 2e^- \rightleftharpoons 2\text{Hg} + 2\text{Cl}^-$).
     - **Silver–Silver Chloride electrode:** $\text{Ag}(s) \mid \text{AgCl}(s) \mid \text{Cl}^-(aq)$ (half-reaction: $\text{AgCl} + e^- \rightleftharpoons \text{Ag} + \text{Cl}^-$).
   - **Oxidation–Reduction (Redox) Electrode:** Inert Pt wire dipped in a solution holding BOTH oxidised and reduced soluble ions of the same element. Example: $\text{Pt}(s) \mid \text{Fe}^{2+}(aq), \text{Fe}^{3+}(aq)$.

5. **Electrode Potential, SHE & Standard Electrode Potential ($E^\circ$):**
   You can NEVER measure the absolute voltage of one lone beaker—just like you can't measure "height" without picking sea level as zero!
   So chemists worldwide declared **sea level = Standard Hydrogen Electrode (SHE)** at **$298\text{ K}$, $1\text{ bar}$ $\text{H}_2$ gas, and $1\text{ M H}^+$**:
   $$E^\circ_{\text{H}^+/\text{H}_2} \equiv \mathbf{0.00\text{ V}} \quad \text{(at all temperatures!)}$$
   - Connect any test half-cell to SHE and read the voltmeter: **IUPAC strictly writes every $E^\circ$ as a STANDARD REDUCTION POTENTIAL (SRP)** (gain of electrons!).
   - *Sign rule:* $E^\circ_{\text{oxidation}} = -E^\circ_{\text{reduction}}$. Never forget to check whether a question gave reduction potential ($\text{Cu}^{2+}/\text{Cu} = +0.34\text{ V}$) or **oxidation potential** ($\text{Cu}/\text{Cu}^{2+} = -0.34\text{ V}$)!
   - **EMF of a Galvanic cell ($E^\circ_{\text{cell}}$):** Measured under zero-current (open-circuit) conditions using a **potentiometer** (never an ordinary voltmeter, which draws current and drops the reading slightly!).
     $$E^\circ_{\text{cell}} = E^\circ_{\text{cathode (SRP)}} - E^\circ_{\text{anode (SRP)}} = E^\circ_{\text{right}} - E^\circ_{\text{left}}$$
   - **Daniell cell check:** $E^\circ_{\text{cell}} = E^\circ_{\text{Cu}^{2+}/\text{Cu}} - E^\circ_{\text{Zn}^{2+}/\text{Zn}} = (+0.34) - (-0.76) = \mathbf{+1.10\text{ V}}$.
   - **Effect of opposing external voltage ($E_{\text{ext}}$) on a Daniell cell ($E^\circ = 1.10\text{ V}$):**
     - $E_{\text{ext}} < 1.10\text{ V}$: Acts as a normal **Galvanic cell** ($\text{Zn} \to \text{Cu}^{2+}$ spontaneous; $e^-$ from Zn to Cu).
     - $E_{\text{ext}} = 1.10\text{ V}$: Zero current, equilibrium, no chemical change.
     - $E_{\text{ext}} > 1.10\text{ V}$: Reverses into an **Electrolytic cell** ($\text{Cu} \to \text{Zn}^{2+}$ forced; $e^-$ pushed from Cu to Zn)!
   - **What determines $E^\circ(\text{M}^{n+}/\text{M})$ physically?** A Born–Haber style cycle (Unit 04):
     1. **Sublimation (atomisation) enthalpy** ($\Delta_{\text{sub}}H^\circ$): solid metal $\to$ gas atom.
     2. **Ionisation enthalpy** ($\Delta_i H^\circ$): **gaseous** atom $\to$ gaseous ion *(NOT ionisation of a solid atom!)*.
     3. **Hydration enthalpy** ($\Delta_{\text{hyd}}H^\circ$): gaseous ion $\to$ hydrated aqueous ion.
     *(Why is $\text{Cu}^{2+}/\text{Cu} = +0.34\text{ V}$, the only positive $3d$-series $\text{M}^{2+}/\text{M}$ value? Its high atomisation + ionisation enthalpies are NOT balanced by its hydration enthalpy!)*

6. **The Electrochemical Series — Power Ranking for JEE!**
   Arrange couples from **most negative SRP (top)** to **most positive SRP (bottom)**:
   - $\text{Li}^+/\text{Li}\ (-3.05\text{ V})$ — **strongest reducing agent in water!** (Even though Li has high IE, its tiny ion has massive hydration enthalpy!)
   - $\text{K}^+/\text{K}\ (-2.93\text{ V})$, $\text{Mg}^{2+}/\text{Mg}\ (-2.37\text{ V})$, $\text{Al}^{3+}/\text{Al}\ (-1.66\text{ V})$, $\text{Zn}^{2+}/\text{Zn}\ (-0.76\text{ V})$, $\text{Cr}^{3+}/\text{Cr}\ (-0.74\text{ V})$, $\text{Fe}^{2+}/\text{Fe}\ (-0.44\text{ V})$, $\text{Ni}^{2+}/\text{Ni}\ (-0.25\text{ V})$
   - $\text{H}^+/\text{H}_2\ (\mathbf{0.00\text{ V}})$ — reference line! Metals above $\text{H}_2$ (negative SRP) liberate $\text{H}_2$ gas from dilute acids; metals below $\text{H}_2$ ($\text{Cu, Ag, Au, Pt}$) do NOT!
   - $\text{Cu}^{2+}/\text{Cu}\ (+0.34\text{ V})$, $\text{Fe}^{3+}/\text{Fe}^{2+}\ (+0.77\text{ V})$, $\text{Ag}^+/\text{Ag}\ (+0.80\text{ V})$, $\text{Cr}_2\text{O}_7^{2-}/\text{Cr}^{3+}\ (+1.33\text{ V})$, $\text{Cl}_2/\text{Cl}^-\ (+1.36\text{ V})$, $\text{Au}^{3+}/\text{Au}\ (+1.40\text{ V})$, $\text{MnO}_4^-/\text{Mn}^{2+}\ (+1.51\text{ V})$, $\text{Co}^{3+}/\text{Co}^{2+}\ (+1.81\text{ V})$, $\text{F}_2/\text{F}^-\ (+2.87\text{ V})$ — **strongest oxidising agent!**
   - **Rule of thumb:**
     - **Higher (more $+$) SRP** $\Rightarrow$ stronger **oxidising agent** (oxidised form on the left, e.g., $\text{F}_2, \text{MnO}_4^-, \text{Pb}^{4+}$).
     - **Lower (more $-$) SRP** $\Rightarrow$ stronger **reducing agent** (reduced form on the right, e.g., $\text{Li, Mg, Al, Cr, Zn}$).
     - A species with higher SRP spontaneously oxidises any species with lower SRP!

7. **Gibbs Energy, Spontaneity & Why $E^\circ$ Is INTENSIVE (Latimer / Combining Half-Cells!):**
   Electrical work done by a reversible cell transferring $n\text{ mol}$ of electrons across voltage $E$ is $nFE$ (where $F = 96485 \approx \mathbf{96500\text{ C mol}^{-1}}$ is the charge on $1\text{ mol}$ of electrons, $1\text{ Faraday}$):
   $$\Delta G = -nFE_{\text{cell}} \qquad \text{and} \qquad \Delta G^\circ = -nFE^\circ_{\text{cell}}$$
   - **Spontaneous reaction:** $E_{\text{cell}} > 0 \iff \Delta G < 0$.
   - **Non-spontaneous (reverse is spontaneous):** $E_{\text{cell}} < 0 \iff \Delta G > 0$.
   - **Equilibrium:** $E_{\text{cell}} = 0 \iff \Delta G = 0$.
   - **Intensive vs. Extensive (HUGE JEE TRAP!):**
     - **$E^\circ$ is INTENSIVE** — multiplying a reaction by $2$ does **NOT** double $E^\circ$!
     - **$\Delta G^\circ$ is EXTENSIVE** — you MUST add/subtract $\Delta G^\circ$ values, NEVER directly add/subtract half-cell $E^\circ$ values when electron counts differ!
     - **Golden formula for combining two half-reactions (Latimer diagram shortcut!):**
       $$n_3 E_3^\circ = n_1 E_1^\circ + n_2 E_2^\circ \implies E_3^\circ = \frac{n_1 E_1^\circ + n_2 E_2^\circ}{n_3}$$
       *(Always confirm signs carefully: write every reaction in the exact direction you add or subtract, then track $\Delta G_3^\circ = \Delta G_1^\circ \pm \Delta G_2^\circ$!)*
   - **Thermodynamic bridge (Unit 04):** $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ \implies -nFE^\circ = \Delta H^\circ - T\Delta S^\circ$. So knowing $E^\circ$ and $\Delta H^\circ$ instantly gives $\Delta S^\circ = \dfrac{\Delta H^\circ + nFE^\circ}{T}$!

#### Formulas, Reactions, Symbols & Conditions
- $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = E^\circ_{\text{right}} - E^\circ_{\text{left}}$ (both written as **SRP**!).
- $E^\circ_{\text{ox}} = -E^\circ_{\text{red}}$
- $F = N_A \cdot e = 6.022 \times 10^{23} \times 1.602 \times 10^{-19} \approx 96487\text{ C mol}^{-1}$ (usually rounded to **$96500\text{ C mol}^{-1}$**).
- $\Delta G = -nFE_{\text{cell}}$, $\quad \Delta G^\circ = -nFE^\circ_{\text{cell}}$ (units: $\text{J mol}^{-1}$ when $F$ is in $\text{C mol}^{-1}$ and $E^\circ$ in $\text{V}$; divide by $1000$ for $\text{kJ mol}^{-1}$).
- Combining two half-cells with the same direction:
  $$E_3^\circ = \frac{n_1 E_1^\circ + n_2 E_2^\circ}{n_3}$$
  (For subtracting step 1 from step 2: $n_3 E_3^\circ = n_2 E_2^\circ - n_1 E_1^\circ$.)
- $\Delta S^\circ = \dfrac{\Delta H^\circ + nFE^\circ}{T}$ (all energies in $\text{J mol}^{-1}$, $T$ in $\text{K}$).
- $E^\circ_{\text{cell}}$ of a Daniell cell stays **constant vs time** (it's a fixed thermodynamic constant at constant $T$!), whereas actual $E_{\text{cell}}$ drops over time as reactants deplete.

#### Common Mistakes & Traps
- **Adding $E^\circ$ directly when combining half-cells with different $n$:** E.g., finding $\text{Fe}^{3+}/\text{Fe}^{2+}$ from $\text{Fe}^{3+}/\text{Fe}$ ($n=3$) and $\text{Fe}^{2+}/\text{Fe}$ ($n=2$): NEVER do $E_3 - E_2$! Always use $\Delta G^\circ = -nFE^\circ$, giving $E^\circ = 3E_3 - 2E_2$!
- **Mixing oxidation potential and reduction potential:** Always convert EVERY given value to **SRP (reduction potential)** first before plugging into $E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$.
- **Naming the ion instead of the metal as the reducing agent:** If $E^\circ(\text{Cr}^{3+}/\text{Cr}) = -0.74\text{ V}$ is the most negative, the **strongest reducing agent is $\text{Cr}$** (on the right side of the reduction arrow), NOT $\text{Cr}^{3+}$!
- **Thinking $E^\circ_{\text{cell}}$ doubles if you double the equation:** False! $E^\circ$ is intensive (stays identical). Only $\Delta G^\circ$ and $n$ double.
- **Confusing $E^\circ_{\text{cell}}$ with $E_{\text{cell}}$ on a plot vs time:** At fixed $T$, $E^\circ_{\text{cell}}$ is a **horizontal flat line**; actual $E_{\text{cell}}$ falls over time toward $0$.
- **Saying $E^\circ(\text{M}^+/\text{M})$ depends on "ionisation of a solid metal":** No! The thermodynamic cycle splits it into sublimation of solid $\to$ **ionisation of gaseous atom** $\to$ hydration of gaseous ion.

#### JEE Main Speed Shortcuts
- **Spontaneity Instant Check:** Given two SRPs, the **bigger number** MUST be the cathode (gets reduced) and the **smaller number** MUST be the anode (gets oxidised). Subtract `BIG − SMALL` = positive $E^\circ_{\text{cell}}$!
- **Can Oxidant X oxidise Metal Y?** Just check `SRP(X) > SRP(Y)`! If yes → YES, reaction happens!
- **Most Negative $\Delta G^\circ$ Race:** Compute $n \times E^\circ_{\text{cell}}$ for each candidate cell (watch out if $n$ differs!)—the **largest positive $n E^\circ_{\text{cell}}$** wins!
- **Latimer Arrow Shortcut:** Going across consecutive forward arrows $A \xrightarrow{n_1, E_1} B \xrightarrow{n_2, E_2} C$, just take the **electron-weighted average**: $E_{A\to C} = (n_1 E_1 + n_2 E_2)/(n_1 + n_2)$!

#### Diagrams

<svg viewBox="0 0 680 300" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrE73" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrSalt" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,1 L6,3.5 L0,6 Z" fill="#B8860B"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Daniell Galvanic Cell — Complete "LOAN" Blueprint (E°cell = +1.10 V)</text>

  <!-- External wire and voltmeter -->
  <polyline points="150,120 150,62 300,62" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <polyline points="380,62 530,62 530,120" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <circle cx="340" cy="62" r="26" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <text x="340" y="59" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F9D58">V</text>
  <text x="340" y="73" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">1.10 V</text>
  <line x1="185" y1="52" x2="275" y2="52" stroke="#2563EB" stroke-width="2" marker-end="url(#arrE73)"/>
  <text x="230" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563EB">e⁻ flow</text>
  <line x1="405" y1="52" x2="495" y2="52" stroke="#2563EB" stroke-width="2" marker-end="url(#arrE73)"/>
  <text x="450" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563EB">e⁻ flow</text>

  <!-- Left Beaker (Anode, Zn) -->
  <path d="M 80 135 L 80 242 L 260 242 L 260 135" fill="none" stroke="#64748B" stroke-width="2.2"/>
  <line x1="80" y1="168" x2="260" y2="168" stroke="#64748B" stroke-width="1" stroke-dasharray="4,3"/>
  <rect x="136" y="114" width="28" height="106" rx="2" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="150" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Zn</text>
  <text x="150" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#DC2626">(−)</text>
  <text x="170" y="232" text-anchor="middle" font-size="10.5" fill="currentColor">ZnSO4 (1 M)</text>
  <text x="170" y="262" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">ANODE (Left, Oxidation)</text>
  <text x="170" y="278" text-anchor="middle" font-size="10.5" fill="currentColor">Zn(s) → Zn²⁺(aq) + 2e⁻</text>
  <text x="170" y="292" text-anchor="middle" font-size="9.5" fill="#64748B">E°Zn²⁺/Zn = −0.76 V (loses mass)</text>

  <!-- Right Beaker (Cathode, Cu) -->
  <path d="M 420 135 L 420 242 L 600 242 L 600 135" fill="none" stroke="#64748B" stroke-width="2.2"/>
  <line x1="420" y1="168" x2="600" y2="168" stroke="#64748B" stroke-width="1" stroke-dasharray="4,3"/>
  <rect x="516" y="114" width="28" height="106" rx="2" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <text x="530" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">Cu</text>
  <text x="530" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="#0F9D58">(+)</text>
  <text x="510" y="232" text-anchor="middle" font-size="10.5" fill="currentColor">CuSO4 (1 M)</text>
  <text x="510" y="262" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">CATHODE (Right, Reduction)</text>
  <text x="510" y="278" text-anchor="middle" font-size="10.5" fill="currentColor">Cu²⁺(aq) + 2e⁻ → Cu(s)</text>
  <text x="510" y="292" text-anchor="middle" font-size="9.5" fill="#64748B">E°Cu²⁺/Cu = +0.34 V (gains mass)</text>

  <!-- Salt bridge -->
  <path d="M 225 205 L 225 112 Q 225 96 241 96 L 439 96 Q 455 96 455 112 L 455 205" fill="none" stroke="#B8860B" stroke-width="10" stroke-linecap="round" opacity="0.28"/>
  <path d="M 225 205 L 225 112 Q 225 96 241 96 L 439 96 Q 455 96 455 112 L 455 205" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="340" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#B8860B">Salt Bridge (KCl / agar)</text>
  <line x1="305" y1="126" x2="250" y2="126" stroke="#B8860B" stroke-width="1.6" marker-end="url(#arrSalt)"/>
  <text x="278" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B8860B">Cl⁻ to anode</text>
  <line x1="375" y1="126" x2="430" y2="126" stroke="#B8860B" stroke-width="1.6" marker-end="url(#arrSalt)"/>
  <text x="402" y="140" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B8860B">K⁺ to cathode</text>
  <text x="340" y="206" text-anchor="middle" font-size="9.5" fill="#64748B">E°cell = 0.34 − (−0.76) = +1.10 V</text>
  <text x="340" y="220" text-anchor="middle" font-size="9.5" fill="#64748B">ΔG° = −nFE° = −212.3 kJ mol⁻¹</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Building a Galvanic Cell from Two SRPs)
Given $E^\circ(\text{Mg}^{2+}/\text{Mg}) = -2.37\text{ V}$ and $E^\circ(\text{Ag}^+/\text{Ag}) = +0.80\text{ V}$, identify the anode and cathode, write the balanced cell reaction, draw the standard IUPAC cell notation, and calculate $E^\circ_{\text{cell}}$.
**Solution:**
- Compare SRPs: $+0.80\text{ V} > -2.37\text{ V}$. Larger SRP = **cathode ($\text{Ag}$)**; smaller SRP = **anode ($\text{Mg}$)**.
- Anode (oxidation): $\text{Mg}(s) \to \text{Mg}^{2+}(aq) + 2e^-$.
- Cathode (reduction, $\times 2$ to cancel $e^-$): $2\text{Ag}^+(aq) + 2e^- \to 2\text{Ag}(s)$.
- Net reaction: $\text{Mg}(s) + 2\text{Ag}^+(aq) \to \text{Mg}^{2+}(aq) + 2\text{Ag}(s)$ ($n = 2$).
- Cell notation: $\text{Mg}(s) \mid \text{Mg}^{2+}(aq, 1\text{ M}) \parallel \text{Ag}^+(aq, 1\text{ M}) \mid \text{Ag}(s)$.
- $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = 0.80 - (-2.37) = \mathbf{+3.17\text{ V}}$.

#### Example 2 (Foundation — Standard Gibbs Energy $\Delta G^\circ$)
Calculate $\Delta G^\circ$ (in $\text{kJ mol}^{-1}$) for the Daniell cell reaction $\text{Zn}(s) + \text{Cu}^{2+}(aq) \to \text{Zn}^{2+}(aq) + \text{Cu}(s)$ given $E^\circ_{\text{cell}} = 1.10\text{ V}$ and $F = 96500\text{ C mol}^{-1}$.
**Solution:**
- Here $n = 2$ moles of electrons transferred.
- $\Delta G^\circ = -nFE^\circ_{\text{cell}} = -2 \times 96500 \times 1.10 = -212300\text{ J mol}^{-1} = \mathbf{-212.3\text{ kJ mol}^{-1}}$.
- Negative $\Delta G^\circ$ confirms the reaction is **strongly spontaneous**!

#### Example 3 (Intermediate — Spotting Oxidation Potential Trap & Oxidising/Reducing Power)
Given $E^\circ(\text{Zn}/\text{Zn}^{2+}) = +0.76\text{ V}$, $E^\circ(\text{Fe}/\text{Fe}^{2+}) = +0.44\text{ V}$, and $E^\circ(\text{Cu}/\text{Cu}^{2+}) = -0.34\text{ V}$. Which metal is the strongest reducing agent, and can a copper spoon safely stir a $\text{FeSO}_4$ solution?
**Solution:**
- **Step 1 (always flip oxidation potentials to SRP!):**
  - $E^\circ(\text{Zn}^{2+}/\text{Zn}) = -0.76\text{ V}$
  - $E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0.44\text{ V}$
  - $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}$
- Most negative SRP is $\text{Zn}^{2+}/\text{Zn}$ ($-0.76\text{ V}$), so **$\text{Zn}$ is the strongest reducing agent**.
- To check if $\text{Cu}$ reacts with $\text{Fe}^{2+}$: $\text{Cu} + \text{Fe}^{2+} \to \text{Cu}^{2+} + \text{Fe}$ gives $E^\circ_{\text{cell}} = -0.44 - (+0.34) = -0.78\text{ V} < 0$ (non-spontaneous). **YES, a copper spoon can safely stir $\text{FeSO}_4$!**

#### Example 4 (Intermediate — Combining Half-Cells via $\Delta G^\circ$)
Given $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}$ and $E^\circ(\text{Cu}^{2+}/\text{Cu}^+) = +0.15\text{ V}$, calculate $E^\circ(\text{Cu}^+/\text{Cu})$.
**Solution:**
- (1) $\text{Cu}^{2+} + 2e^- \to \text{Cu}$, $n_1 = 2$, $\Delta G_1^\circ = -2F(0.34) = -0.68F$.
- (2) $\text{Cu}^{2+} + e^- \to \text{Cu}^+$, $n_2 = 1$, $\Delta G_2^\circ = -1F(0.15) = -0.15F$.
- Target: $\text{Cu}^+ + e^- \to \text{Cu}$ = (1) − (2)!
- $\Delta G_3^\circ = \Delta G_1^\circ - \Delta G_2^\circ = -0.68F - (-0.15F) = -0.53F$.
- Since $\Delta G_3^\circ = -1 \cdot F \cdot E_3^\circ$, we get **$E^\circ(\text{Cu}^+/\text{Cu}) = +0.53\text{ V}$**. *(Notice $+0.53 > +0.15$: that's why $\text{Cu}^+$ disproportionates in water!)*

#### Example 5 (JEE Main Level — Entropy Change $\Delta S^\circ$ from $E^\circ$ and $\Delta H^\circ$)
A hypothetical $2$-electron Galvanic cell has $E^\circ = 1.20\text{ V}$ at $300\text{ K}$ and $\Delta H^\circ = -210.0\text{ kJ mol}^{-1}$. Calculate $\Delta S^\circ$ in $\text{J K}^{-1}\text{ mol}^{-1}$ ($F = 96500\text{ C mol}^{-1}$).
**Solution:**
- $\Delta G^\circ = -nFE^\circ = -2 \times 96500 \times 1.20 = -231600\text{ J mol}^{-1} = -231.6\text{ kJ mol}^{-1}$.
- Use $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$:
  $$T\Delta S^\circ = \Delta H^\circ - \Delta G^\circ = -210000 - (-231600) = +21600\text{ J mol}^{-1}$$
  $$\Delta S^\circ = \frac{21600}{300} = \mathbf{+72\text{ J K}^{-1}\text{ mol}^{-1}}$$

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** In a **Galvanic cell**, oxidation takes place at the:
   a) Positive cathode
   b) Negative anode
   c) Positive anode
   d) Negative cathode

2. **[Conceptual]** During the operation of a Daniell cell ($\text{Zn} \mid \text{Zn}^{2+} \parallel \text{Cu}^{2+} \mid \text{Cu}$), electrons in the external wire flow from:
   a) Copper to zinc
   b) Zinc to copper
   c) Salt bridge to copper
   d) Both ways equally

3. **[Conceptual]** Why should a **KCl** salt bridge NOT be used in a galvanic cell containing $\text{AgNO}_3$ solution?
   a) $\text{K}^+$ reacts with $\text{Ag}^+$
   b) $\text{Cl}^-$ precipitates $\text{Ag}^+$ as insoluble $\text{AgCl}$
   c) KCl is insoluble in agar gel
   d) $\text{K}^+$ and $\text{Cl}^-$ have very different speeds

4. **[Conceptual]** The standard electrode potential of the Standard Hydrogen Electrode (SHE) at $298\text{ K}$ is assigned the value:
   a) $+1.00\text{ V}$
   b) $-1.00\text{ V}$
   c) $0.00\text{ V}$
   d) $+0.76\text{ V}$

5. **[Conceptual]** If an external opposite potential **$E_{\text{ext}} > 1.10\text{ V}$** is applied to a Daniell cell ($E^\circ_{\text{cell}} = 1.10\text{ V}$), the cell begins to act as:
   a) A more powerful Galvanic cell
   b) A dead battery with zero current
   c) An electrolytic cell with electrons flowing from Cu to Zn
   d) A concentration cell

6. **[Conceptual]** Which category of electrode does the **calomel electrode** ($\text{Hg}(l) \mid \text{Hg}_2\text{Cl}_2(s) \mid \text{Cl}^-(aq)$) belong to?
   a) Gas–ion electrode
   b) Metal–metal ion electrode
   c) Metal–insoluble salt–anion electrode
   d) Oxidation–reduction electrode

7. **[Conceptual]** Which statement correctly compares $E^\circ_{\text{cell}}$ and $\Delta G^\circ$?
   a) Both are intensive properties
   b) Both are extensive properties
   c) $E^\circ_{\text{cell}}$ is intensive, while $\Delta G^\circ$ is extensive
   d) $E^\circ_{\text{cell}}$ is extensive, while $\Delta G^\circ$ is intensive

8. **[Conceptual]** In a closed-circuit Daniell cell at constant temperature, the plot of **standard cell potential ($E^\circ_{\text{cell}}$)** versus time is:
   a) A straight line falling to zero
   b) A horizontal straight line parallel to the time axis
   c) A curve rising exponentially
   d) A parabola

9. **[Conceptual]** Which element among the following is the **strongest reducing agent** in aqueous solution? ($E^\circ$: $\text{Li}^+/\text{Li} = -3.05\text{ V}$, $\text{Zn}^{2+}/\text{Zn} = -0.76\text{ V}$, $\text{Ag}^+/\text{Ag} = +0.80\text{ V}$, $\text{F}_2/\text{F}^- = +2.87\text{ V}$)
   a) $\text{Li}$
   b) $\text{Li}^+$
   c) $\text{F}_2$
   d) $\text{F}^-$

10. **[Conceptual]** Among the $3d$-series metals ($\text{Fe, Co, Cu, Zn}$), which one shows a **positive** standard reduction potential $E^\circ(\text{M}^{2+}/\text{M})$?
    a) $\text{Zn}$
    b) $\text{Co}$
    c) $\text{Fe}$
    d) $\text{Cu}$

11. **[JEE Main 2026 Jan — 22 Jan Shift 2]** Consider the reduction processes:
    $\text{Al}^{3+} + 3e^- \to \text{Al}(s),\ E^\circ = -1.66\text{ V}$
    $\text{Fe}^{3+} + e^- \to \text{Fe}^{2+},\ E^\circ = +0.77\text{ V}$
    $\text{Co}^{3+} + e^- \to \text{Co}^{2+},\ E^\circ = +1.81\text{ V}$
    $\text{Cr}^{3+} + 3e^- \to \text{Cr}(s),\ E^\circ = -0.74\text{ V}$
    The tendency to act as a **reducing agent** decreases in the order:
    a) $\text{Al} > \text{Cr} > \text{Fe}^{2+} > \text{Co}^{2+}$
    b) $\text{Cr} > \text{Fe}^{2+} > \text{Al} > \text{Co}^{2+}$
    c) $\text{Al} > \text{Fe}^{2+} > \text{Cr} > \text{Co}^{2+}$
    d) $\text{Al} > \text{Cr} > \text{Co}^{2+} > \text{Fe}^{2+}$

12. **[JEE Main 2025 Jan]** Standard electrode potentials are $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = 0.34\text{ V}$, $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V}$, $E^\circ_{\text{Ag}^+/\text{Ag}} = 0.80\text{ V}$, and $E^\circ_{\text{Mg}^{2+}/\text{Mg}} = -2.37\text{ V}$. Which cell gives the **most negative** value of $\Delta G^\circ$?
    a) $\text{Zn} \mid \text{Zn}^{2+}(1\text{ M}) \parallel \text{Ag}^+(1\text{ M}) \mid \text{Ag}$
    b) $\text{Zn} \mid \text{Zn}^{2+}(1\text{ M}) \parallel \text{Mg}^{2+}(1\text{ M}) \mid \text{Mg}$
    c) $\text{Ag} \mid \text{Ag}^+(1\text{ M}) \parallel \text{Mg}^{2+}(1\text{ M}) \mid \text{Mg}$
    d) $\text{Cu} \mid \text{Cu}^{2+}(1\text{ M}) \parallel \text{Ag}^+(1\text{ M}) \mid \text{Ag}$

13. **[JEE Main 2025 Jan]** In the Latimer diagram $\text{FeO}_4^{2-} \xrightarrow{+2.0\text{ V}} \text{Fe}^{3+} \xrightarrow{+0.8\text{ V}} \text{Fe}^{2+} \xrightarrow{-0.5\text{ V}} \text{Fe}^0$, the value of $E^\circ_{\text{FeO}_4^{2-}/\text{Fe}^{2+}}$ is:
    a) $2.1\text{ V}$
    b) $1.7\text{ V}$
    c) $1.4\text{ V}$
    d) $1.2\text{ V}$

14. **[JEE Main 2025 Jan]** For the cell reaction $\text{Fe}^{2+}(aq) + \text{Ag}^+(aq) \to \text{Fe}^{3+}(aq) + \text{Ag}(s)$, given $E^\circ_{\text{Ag}^+/\text{Ag}} = x\text{ V}$, $E^\circ_{\text{Fe}^{2+}/\text{Fe}} = y\text{ V}$, and $E^\circ_{\text{Fe}^{3+}/\text{Fe}} = z\text{ V}$, the standard cell potential is:
    a) $x + y - z$
    b) $x + 2y$
    c) $x + 2y - 3z$
    d) $y - 2x$

15. **[JEE Main 2023 Apr — 08 Apr Shift 1]** The reaction $\frac{1}{2}\text{H}_2(g) + \text{AgCl}(s) \rightleftharpoons \text{H}^+(aq) + \text{Cl}^-(aq) + \text{Ag}(s)$ occurs in which galvanic cell?
    a) $\text{Pt} \mid \text{H}_2(g) \mid \text{HCl}(\text{soln}) \mid \text{AgCl}(s) \mid \text{Ag}$
    b) $\text{Ag} \mid \text{AgCl}(s) \mid \text{KCl}(\text{soln}) \mid \text{AgNO}_3 \mid \text{Ag}$
    c) $\text{Pt} \mid \text{H}_2(g) \mid \text{HCl}(\text{soln}) \mid \text{AgNO}_3(\text{soln}) \mid \text{Ag}$
    d) $\text{Pt} \mid \text{H}_2(g) \mid \text{KCl}(\text{soln}) \mid \text{AgCl}(s) \mid \text{Ag}$

### Answer Key
1. b
2. b
3. b
4. c
5. c
6. c
7. c
8. b
9. a
10. d
11. a
12. a
13. b
14. c
15. a

### Step-by-Step Solutions
1. **b:** Remember **LOAN**: Left, Oxidation, Anode, Negative (in a Galvanic cell).
2. **b:** Zinc is oxidised and sheds electrons onto the anode, so electrons travel externally from zinc (anode) to copper (cathode).
3. **b:** $\text{Cl}^-$ ions leaking from KCl react with $\text{Ag}^+$ to form insoluble white $\text{AgCl}(s)$, ruining the electrode potential. Use $\text{KNO}_3$ or $\text{NH}_4\text{NO}_3$ instead.
4. **c:** By international IUPAC convention, $E^\circ_{\text{H}^+/\text{H}_2} = 0.00\text{ V}$ is chosen as the reference zero.
5. **c:** Once opposing $E_{\text{ext}} > E^\circ_{\text{cell}}$, current reverses: the cell becomes electrolytic and electrons are driven from Cu to Zn.
6. **c:** Calomel consists of liquid metal ($\text{Hg}$) in contact with its insoluble salt ($\text{Hg}_2\text{Cl}_2$) dipped in soluble $\text{Cl}^-$ ions—classic metal–insoluble salt–anion electrode.
7. **c:** $E^\circ_{\text{cell}}$ is a voltage (independent of sample size → **intensive**), whereas $\Delta G^\circ = -nFE^\circ_{\text{cell}}$ scales with moles $n$ (**extensive**).
8. **b:** Standard potential $E^\circ_{\text{cell}}$ is defined at fixed standard activities ($1\text{ M}, 1\text{ bar}$) and depends only on electrode nature and temperature—so it stays flat/constant over time (only actual $E_{\text{cell}}$ drops).
9. **a:** Most negative SRP belongs to $\text{Li}^+/\text{Li}$ ($-3.05\text{ V}$), so the *reduced species* $\text{Li}$ loses electrons most readily and is the strongest reducing agent.
10. **d:** Copper has $E^\circ(\text{Cu}^{2+}/\text{Cu}) = +0.34\text{ V}$; $\text{Zn} (-0.76), \text{Fe} (-0.44), \text{Co} (-0.28)$ are all negative.
11. **a:** Lower (more negative) SRP = easier to oxidise = stronger reducing agent. Reduced species order: $\text{Al}\ (-1.66) > \text{Cr}\ (-0.74) > \text{Fe}^{2+}\ (+0.77) > \text{Co}^{2+}\ (+1.81)$.
12. **a:** For all four cells $n = 2$, so most negative $\Delta G^\circ$ matches largest positive $E^\circ_{\text{cell}}$. (a) $0.80 - (-0.76) = +1.56\text{ V}$ ($\Delta G^\circ = -3.12F$); (b) $-1.61\text{ V}$; (c) $-3.17\text{ V}$; (d) $+0.46\text{ V}$. Option (a) wins!
13. **b:** $\text{Fe}$ goes $+6\ (\text{FeO}_4^{2-}) \to +3\ (\text{Fe}^{3+})$ ($n_1 = 3, E_1 = 2.0\text{ V}$) and $+3 \to +2$ ($n_2 = 1, E_2 = 0.8\text{ V}$). Total $n = 4$: $E^\circ = (3 \times 2.0 + 1 \times 0.8)/4 = 6.8/4 = 1.7\text{ V}$.
14. **c:** Subtracting $\text{Fe}^{2+} + 2e^- \to \text{Fe}$ ($\Delta G_2^\circ = -2Fy$) from $\text{Fe}^{3+} + 3e^- \to \text{Fe}$ ($\Delta G_3^\circ = -3Fz$) gives $\text{Fe}^{3+} + e^- \to \text{Fe}^{2+}$ with $\Delta G^\circ = -3Fz + 2Fy$, so $E^\circ_{\text{Fe}^{3+}/\text{Fe}^{2+}} = 3z - 2y$. Then $E^\circ_{\text{cell}} = E^\circ_{\text{Ag}^+/\text{Ag}} - E^\circ_{\text{Fe}^{3+}/\text{Fe}^{2+}} = x - (3z - 2y) = x + 2y - 3z$.
15. **a:** Anode oxidises $\frac{1}{2}\text{H}_2(g) \to \text{H}^+(aq) + e^-$ ($\text{Pt} \mid \text{H}_2$); cathode reduces $\text{AgCl}(s) + e^- \to \text{Ag}(s) + \text{Cl}^-(aq)$ ($\text{AgCl} \mid \text{Ag}$). Aqueous $\text{HCl}$ supplies both $\text{H}^+$ and $\text{Cl}^-$, giving $\text{Pt} \mid \text{H}_2(g) \mid \text{HCl}(\text{soln}) \mid \text{AgCl}(s) \mid \text{Ag}$.

---

## Topic 7.4: Nernst Equation, Concentration Cells, Equilibrium Constant ($K$) & pH/Solubility Links

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Think of a freshly opened bottle of soda or a brand-new phone battery at $100\%$. At the start, reactant ions are packed tightly (high pressure/push), so the battery voltage is **high**. As you use your phone, reactants turn into products—crowding the "exit" and emptying the "entrance." Just like Le Chatelier's principle (Unit 06), the forward push gets weaker, so the voltage drops steadily until $E_{\text{cell}} = \mathbf{0\text{ V}}$ (battery dead = chemical equilibrium!).

The **Nernst equation** is simply the exact thermometer that tells you a cell's voltage at **ANY** non-standard concentration, pressure, or pH!

#### Step-by-Step Concept Mechanism
1. **Deriving & Reading the Nernst Equation (2 Lines from Unit 04 + 06!):**
   From Thermodynamics & Equilibrium (Units 04 & 06):
   $$\Delta G = \Delta G^\circ + RT \ln Q$$
   Substitute $\Delta G = -nFE_{\text{cell}}$ and $\Delta G^\circ = -nFE^\circ_{\text{cell}}$, then divide every term by $-nF$:
   $$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{RT}{nF} \ln Q$$
   Convert natural log ($\ln$) to base-10 log ($\log_{10}$) using $\ln Q = 2.303\,\log_{10} Q$:
   $$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{2.303\,RT}{nF} \log_{10} Q$$
   At standard room temperature **$T = 298\text{ K}$** ($25^\circ\text{C}$), plug in $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ and $F = 96487\text{ C mol}^{-1}$:
   $$\frac{2.303\,RT}{F} = \frac{2.303 \times 8.314 \times 298}{96487} = \mathbf{0.0591\text{ V}} \quad (\text{many JEE Qs say } 0.059\text{ or } 0.06\text{ V}!)$$
   So at $298\text{ K}$:
   $$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{n} \log_{10} Q$$
   - **What goes inside $Q$ (reaction quotient)?**
     - $\text{Products}$ raised to their balanced powers **over** $\text{Reactants}$ raised to their balanced powers!
     - Aqueous ions: molarity in $\text{mol L}^{-1}$, e.g., $[\text{Ag}^+]^2$.
     - Gases: partial pressure in $\text{bar}$ (or $\text{atm}$), e.g., $P_{\text{H}_2}$.
     - **Pure solids ($\text{Zn}, \text{Cu}, \text{AgCl}$) and pure liquid water ($\text{H}_2\text{O}$): activity $= \mathbf{1}$ (LEAVE THEM OUT of $Q$!)**
   - **Quick intuition check:**
     - More **reactant** (or less product) $\Rightarrow Q$ gets smaller $\Rightarrow \log_{10} Q$ falls $\Rightarrow$ **$E_{\text{cell}}$ INCREASES**!
     - More **product** (or less reactant) $\Rightarrow Q$ gets bigger $\Rightarrow$ **$E_{\text{cell}}$ DECREASES**!

2. **Quick $\log_{10}$ Refresher (Zero-Calculator Survival Skills!):**
   - $\log_{10}(10^k) = k$ (e.g., $\log_{10}(10^{-4}) = -4$, $\log_{10}(10^6) = 6$).
   - $\log_{10}(a \times b) = \log_{10} a + \log_{10} b$; $\quad \log_{10}(a/b) = \log_{10} a - \log_{10} b$; $\quad \log_{10}(a^m) = m \log_{10} a$.
   - Memorise 4 tiny numbers: **$\log 2 = 0.301$**, **$\log 3 = 0.477$**, **$\log 5 = 0.699$** ($= 1 - \log 2$), **$\log 7 = 0.845$**.
   - Example: $\log(0.04) = \log(4 \times 10^{-2}) = 2\log 2 - 2 = 0.602 - 2 = -1.398$.

3. **Nernst Equation for a Single Half-Cell (Written as Reduction!):**
   For $\text{M}^{n+}(aq) + ne^- \to \text{M}(s)$:
   $$E_{\text{M}^{n+}/\text{M}} = E^\circ_{\text{M}^{n+}/\text{M}} - \frac{0.0591}{n} \log_{10}\!\left(\frac{1}{[\text{M}^{n+}]}\right) = E^\circ_{\text{M}^{n+}/\text{M}} + \frac{0.0591}{n}\log_{10}[\text{M}^{n+}]$$
   *(Careful with the sign flip! Moving $[\text{M}^{n+}]$ from denominator to numerator turns the minus into a plus!)*

4. **Equilibrium Constant ($K_c$ or $K_{\text{eq}}$) — When the Battery Dies:**
   At chemical equilibrium, **$E_{\text{cell}} = 0$** and **$Q = K$**. Plug into Nernst:
   $$0 = E^\circ_{\text{cell}} - \frac{0.0591}{n} \log_{10} K \implies \log_{10} K = \frac{n E^\circ_{\text{cell}}}{0.0591}$$
   *(Equivalently, $\Delta G^\circ = -2.303\,RT\log_{10} K = -nFE^\circ_{\text{cell}}$!)*
   - Look how wildly sensitive $K$ is: even a modest $E^\circ_{\text{cell}} = 1.10\text{ V}$ with $n = 2$ (Daniell cell) gives $\log_{10} K = \frac{2 \times 1.10}{0.0591} \approx 37.2$, so $K \approx 10^{37}$—virtually complete reaction!

5. **Concentration Cells (Two Identical Electrodes, Different Concentrations!):**
   Put copper in $0.01\text{ M CuSO}_4$ (anode) and copper in $1.0\text{ M CuSO}_4$ (cathode)! Because both metals are identical, **$E^\circ_{\text{cell}} = 0.00\text{ V}$**! Still, nature hates imbalance and pushes ions to equalise concentration:
   - Anode (dilute): $\text{M}(s) \to \text{M}^{n+}(c_{\text{anode}}) + ne^-$
   - Cathode (concentrated): $\text{M}^{n+}(c_{\text{cathode}}) + ne^- \to \text{M}(s)$
   - Nernst equation at $298\text{ K}$:
     $$E_{\text{cell}} = 0 - \frac{0.0591}{n} \log_{10}\!\left(\frac{c_{\text{anode}}}{c_{\text{cathode}}}\right) = \frac{0.0591}{n} \log_{10}\!\left(\frac{c_{\text{cathode}}}{c_{\text{anode}}}\right)$$
   - **Rule for positive voltage ($E_{\text{cell}} > 0$):** Always have **$c_{\text{cathode}} > c_{\text{anode}}$**! (For a **gas** concentration cell like $\text{H}_2(P_1) \mid \text{H}^+ \mid \text{H}_2(P_2)$ with identical $[\text{H}^+]$, net reaction is $\text{H}_2(P_1) \to \text{H}_2(P_2)$, so $E_{\text{cell}} = \frac{0.0591}{2}\log_{10}(P_1/P_2) > 0 \iff P_{\text{anode}} > P_{\text{cathode}}$!)

6. **pH & Hydrogen / Oxygen / Quinhydrone Electrode Links:**
   - **Hydrogen Electrode** ($2\text{H}^+(aq) + 2e^- \to \text{H}_2(g)$, $E^\circ = 0\text{ V}$):
     $$E_{\text{H}^+/\text{H}_2} = -\frac{0.0591}{2} \log_{10}\!\left(\frac{P_{\text{H}_2}}{[\text{H}^+]^2}\right)$$
     At **$P_{\text{H}_2} = 1\text{ bar}$**, $\log(1/[\text{H}^+]^2) = -2\log[\text{H}^+] = +2\,\text{pH}$, so the $2$'s cancel beautifully:
     $$E_{\text{H}^+/\text{H}_2} = \mathbf{-0.0591 \times \text{pH}}$$
     - Example: in pure water ($\text{pH} = 7$), $E = -0.0591 \times 7 = -0.414\text{ V}$!
     - To make $E = 0$ in pure water, we need $P_{\text{H}_2} = [\text{H}^+]^2 = (10^{-7})^2 = 10^{-14}\text{ bar}$.
   - **Oxygen Electrode** ($\text{O}_2(g) + 4\text{H}^+ + 4e^- \to 2\text{H}_2\text{O}(l)$, $E^\circ = +1.23\text{ V}$):
     At $P_{\text{O}_2} = 1\text{ bar}$:
     $$E_{\text{O}_2/\text{H}_2\text{O}} = 1.23 - \frac{0.0591}{4} \log_{10}\!\left(\frac{1}{[\text{H}^+]^4}\right) = \mathbf{1.23 - 0.0591 \times \text{pH}}$$
   - **Half-reactions with $[\text{H}^+]$ raised to a high power** (like $\text{MnO}_4^- + 8\text{H}^+ + 5e^- \to \text{Mn}^{2+} + 4\text{H}_2\text{O}$):
     Notice $[\text{H}^+]^8$ sits in the denominator of $Q$! Dropping $[\text{H}^+]$ by $10^4$ changes $\log_{10} Q$ by $+4 \times 8 = +32$, shifting $E$ dramatically by $-\frac{0.0591 \times 32}{5} \approx -0.378\text{ V}$!
   - **Quinhydrone electrode** ($\text{Q} + 2\text{H}^+ + 2e^- \rightleftharpoons \text{QH}_2$): Because $[\text{Q}] = [\text{QH}_2]$, it reduces cleanly to $E = E^\circ - 0.0591\,\text{pH}$ (widely used for pH measurement in JEE 2025!).

7. **Solubility Product ($K_{\text{sp}}$) & Metal–Insoluble Salt Electrodes:**
   Take $\text{MX}(s) + e^- \to \text{M}(s) + \text{X}^-(aq)$ (like $\text{AgCl} + e^- \to \text{Ag} + \text{Cl}^-$). At saturation, $[\text{M}^+] = \dfrac{K_{\text{sp}}}{[\text{X}^-]}$. Plug straight into the $\text{M}^+/\text{M}$ Nernst equation:
   $$E_{\text{X}^-/\text{MX}/\text{M}} = E^\circ_{\text{M}^+/\text{M}} + 0.0591 \log_{10}\!\left(\frac{K_{\text{sp}}}{[\text{X}^-]}\right) = \underbrace{\left(E^\circ_{\text{M}^+/\text{M}} + 0.0591 \log_{10} K_{\text{sp}}\right)}_{E^\circ_{\text{X}^-/\text{MX}/\text{M}}} - 0.0591 \log_{10}[\text{X}^-]$$
   - Therefore, for any $1:1$ insoluble salt $\text{MX}$ (general $n$):
     $$E^\circ_{\text{X}^-/\text{MX}/\text{M}} = E^\circ_{\text{M}^+/\text{M}} + \frac{0.0591}{n} \log_{10} K_{\text{sp}}$$
   - For a sparingly soluble hydroxide like $\text{Cu(OH)}_2$ at a given $\text{pH}$: compute $[\text{OH}^-] = 10^{-(14-\text{pH})}$, then $[\text{Cu}^{2+}] = K_{\text{sp}}/[\text{OH}^-]^2$, and plug directly into the $\text{Cu}^{2+}/\text{Cu}$ Nernst equation!

#### Formulas, Reactions, Symbols & Conditions
- **General Nernst equation (any $T$):**
  $$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{2.303\,RT}{nF} \log_{10} Q$$
- **At $298\text{ K}$:**
  $$E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{n} \log_{10} Q$$
  *(Always use the exact value printed in the question: $0.059$, $0.0591$, or $0.06\text{ V}$!)*
- **Equilibrium constant:**
  $$\log_{10} K = \frac{n E^\circ_{\text{cell}}}{0.0591} \quad (\text{at } 298\text{ K})$$
- **Concentration cell ($E^\circ_{\text{cell}} = 0$):**
  $$E_{\text{cell}} = \frac{0.0591}{n} \log_{10}\!\left(\frac{c_{\text{cathode}}}{c_{\text{anode}}}\right)$$
- **Hydrogen electrode ($P_{\text{H}_2} = 1\text{ bar}$):** $E_{\text{H}^+/\text{H}_2} = -0.0591 \times \text{pH}$
- **Oxygen electrode ($P_{\text{O}_2} = 1\text{ bar}$):** $E_{\text{O}_2/\text{H}_2\text{O}} = 1.23 - 0.0591 \times \text{pH}$
- **Metal–insoluble salt standard potential:** $E^\circ_{\text{X}^-/\text{MX}/\text{M}} = E^\circ_{\text{M}^+/\text{M}} + \dfrac{0.0591}{n} \log_{10} K_{\text{sp}}$

#### Common Mistakes & Traps
- **Forgetting stoichiometric exponents in $Q$:** For $\text{Mg}(s) + 2\text{Ag}^+(aq) \to \text{Mg}^{2+}(aq) + 2\text{Ag}(s)$, $Q = \dfrac{[\text{Mg}^{2+}]}{[\text{Ag}^+]^{\mathbf{2}}}$, NOT $[\text{Mg}^{2+}]/[\text{Ag}^+]$!
- **Putting pure solids or water in $Q$:** Never include $[\text{Zn}(s)]$, $[\text{Cu}(s)]$, $[\text{AgCl}(s)]$, or $[\text{H}_2\text{O}(l)]$—their activity is always $1$.
- **Flipping the sign in front of $\log Q$:** If the minus sign stays outside, $Q = \text{Products}/\text{Reactants}$. If you flip to **plus**, you must invert $Q$ to $\text{Reactants}/\text{Products}$!
- **Using wrong $n$ in balanced equations with unusual coefficients:** E.g., $2\text{MnO}_4^- + 5\text{H}_2\text{C}_2\text{O}_4 + 6\text{H}^+ \to 2\text{Mn}^{2+} + 10\text{CO}_2 + 8\text{H}_2\text{O}$ has $n = \mathbf{10}$ (NOT $5$ and NOT $2$!).
- **Confusing $c_{\text{anode}}$ and $c_{\text{cathode}}$ in concentration cells:** For metal-ion concentration cells, **higher concentration = cathode**, lower concentration = anode. (Think: ions rush from crowded side to empty side!)
- **Using $0.0591$ when the question explicitly writes `Take 2.303RT/F = 0.059` or `0.06`:** Always obey the exam prompt's constant—even a $0.0001$ difference changes $\log K = 339$ vs $338$!

#### JEE Main Speed Shortcuts
- **1-Decade Voltage Shift Rule ($298\text{ K}$):** Every factor-of-$10$ rise in $Q$ drops $E_{\text{cell}}$ by **$0.0591/n\text{ V}$**! For $n=1$: $59\text{ mV/decade}$; $n=2$: $29.5\text{ mV/decade}$; $n=3$: $19.7\text{ mV/decade}$.
- **pH Shortcut for Both $\text{H}^+/\text{H}_2$ and $\text{O}_2/\text{H}_2\text{O}$:** Regardless of $n=2$ or $n=4$, the exponents on $[\text{H}^+]$ cancel $n$, so **slope $= -0.059\text{ V per pH unit}$** for both!
- **$\log_{10} K$ Magnitude Trick:** $\log_{10} K \approx 16.9 \times n E^\circ_{\text{cell}}$ (since $1/0.0591 \approx 16.92$). For $n=2, E^\circ=1.1\text{ V}$: $16.9 \times 2.2 \approx 37.2$ in 2 seconds!
- **Insoluble Salt Potential Drop:** Since $K_{\text{sp}}$ is typically $10^{-pK_{\text{sp}}}$, just compute $E^\circ_{\text{salt}} = E^\circ_{\text{metal}} - 0.0591 \times pK_{\text{sp}}$ (for $n=1$)!

#### Diagrams

<svg viewBox="0 0 680 275" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="axArr74" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#64748B"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Nernst Equation Plot: Ecell vs log10(Q) at 298 K</text>

  <!-- Axes -->
  <line x1="80" y1="165" x2="625" y2="165" stroke="#64748B" stroke-width="2" marker-end="url(#axArr74)"/>
  <line x1="280" y1="245" x2="280" y2="42" stroke="#64748B" stroke-width="2" marker-end="url(#axArr74)"/>
  <text x="615" y="183" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">log10(Q)</text>
  <text x="272" y="52" text-anchor="end" font-size="11.5" font-weight="700" fill="currentColor">Ecell (V)</text>

  <!-- Region labels -->
  <text x="175" y="242" text-anchor="middle" font-size="10.5" fill="#0F9D58" font-weight="700">Q &lt; 1  (Reactant-rich)</text>
  <text x="175" y="256" text-anchor="middle" font-size="9.5" fill="#64748B">Ecell &gt; E°cell</text>
  <text x="410" y="242" text-anchor="middle" font-size="10.5" fill="#B8860B" font-weight="700">1 &lt; Q &lt; K (Spontaneous)</text>
  <text x="410" y="256" text-anchor="middle" font-size="9.5" fill="#64748B">0 &lt; Ecell &lt; E°cell</text>
  <text x="560" y="242" text-anchor="middle" font-size="10.5" fill="#DC2626" font-weight="700">Q &gt; K</text>
  <text x="560" y="256" text-anchor="middle" font-size="9.5" fill="#64748B">Ecell &lt; 0 (Rev.)</text>

  <!-- Nernst straight line -->
  <line x1="100" y1="66" x2="595" y2="218" stroke="#2563EB" stroke-width="3"/>

  <!-- Key marker points -->
  <circle cx="280" cy="121.3" r="5" fill="#0F9D58"/>
  <text x="289" y="114" font-size="11" font-weight="700" fill="#0F9D58">E°cell (Q = 1, log Q = 0)</text>

  <circle cx="422.4" cy="165" r="5.5" fill="#DC2626"/>
  <line x1="422.4" y1="165" x2="422.4" y2="195" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="422" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Equilibrium (E = 0)</text>
  <text x="422" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#DC2626">log K = nE° / 0.0591</text>

  <!-- Formula box -->
  <rect x="378" y="46" width="275" height="62" rx="8" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <text x="515" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563EB">Ecell = E°cell − (0.0591/n) log10(Q)</text>
  <text x="515" y="83" text-anchor="middle" font-size="10" fill="currentColor">y = c + m·x   (intercept = E°cell)</text>
  <text x="515" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#64748B">Slope = −0.0591 / n  (V per decade)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Single Half-Cell Potential)
Calculate the electrode potential of a $\text{Cu}^{2+}/\text{Cu}$ half-cell dipping into $0.01\text{ M CuSO}_4$ at $298\text{ K}$, given $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$.
**Solution:**
- Half-reaction: $\text{Cu}^{2+}(aq) + 2e^- \to \text{Cu}(s)$, so $n = 2$.
- $E = E^\circ - \dfrac{0.0591}{2} \log_{10}\!\left(\dfrac{1}{[\text{Cu}^{2+}]}\right) = 0.34 - \dfrac{0.0591}{2}\log_{10}\!\left(\dfrac{1}{10^{-2}}\right)$
- Since $\log_{10}(100) = 2$:
  $$E = 0.34 - \frac{0.0591}{2}(2) = 0.34 - 0.0591 = \mathbf{+0.281\text{ V}}$$
*(Quick check: diluting $\text{Cu}^{2+}$ by $100$x = $2$ decades dropped $E$ by $2 \times 29.5\text{ mV} = 59\text{ mV}$!)*

#### Example 2 (Foundation — Full Galvanic Cell with Stoichiometric Exponent)
Compute $E_{\text{cell}}$ at $298\text{ K}$ for $\text{Mg}(s) \mid \text{Mg}^{2+}(0.001\text{ M}) \parallel \text{Ag}^+(0.01\text{ M}) \mid \text{Ag}(s)$, given $E^\circ_{\text{cell}} = 3.17\text{ V}$ and $2.303RT/F = 0.059\text{ V}$.
**Solution:**
- Balanced reaction: $\text{Mg}(s) + 2\text{Ag}^+(aq) \to \text{Mg}^{2+}(aq) + 2\text{Ag}(s)$, so $n = 2$.
- $Q = \dfrac{[\text{Mg}^{2+}]}{[\text{Ag}^+]^2} = \dfrac{10^{-3}}{(10^{-2})^2} = \dfrac{10^{-3}}{10^{-4}} = 10$.
- $E_{\text{cell}} = 3.17 - \dfrac{0.059}{2}\log_{10}(10) = 3.17 - 0.0295(1) = \mathbf{3.1405\text{ V}} \approx \mathbf{3.14\text{ V}}$.

#### Example 3 (Intermediate — Equilibrium Constant from $E^\circ_{\text{cell}}$)
Calculate the equilibrium constant $K_c$ for the Daniell cell at $298\text{ K}$ ($E^\circ_{\text{cell}} = 1.10\text{ V}$, $2.303RT/F = 0.059\text{ V}$).
**Solution:**
- At equilibrium, $E_{\text{cell}} = 0$ and $n = 2$:
  $$\log_{10} K_c = \frac{n E^\circ_{\text{cell}}}{0.059} = \frac{2 \times 1.10}{0.059} = \frac{2.20}{0.059} = 37.29$$
- $K_c = 10^{37.29} = 10^{0.29} \times 10^{37} \approx \mathbf{1.95 \times 10^{37}}$ (since $\log 2 = 0.301$, just under $2 \times 10^{37}$!).

#### Example 4 (Intermediate — Concentration Cell EMF)
Find the EMF at $298\text{ K}$ of the cell:
$\text{Cu}(s) \mid \text{Cu}^{2+}(0.005\text{ M}) \parallel \text{Cu}^{2+}(0.50\text{ M}) \mid \text{Cu}(s)$ ($2.303RT/F = 0.059\text{ V}$).
**Solution:**
- Both electrodes are $\text{Cu}$, so $E^\circ_{\text{cell}} = 0\text{ V}$, and $n = 2$.
- $E_{\text{cell}} = \dfrac{0.059}{2}\log_{10}\!\left(\dfrac{c_{\text{cathode}}}{c_{\text{anode}}}\right) = \dfrac{0.059}{2}\log_{10}\!\left(\dfrac{0.50}{0.005}\right) = \dfrac{0.059}{2}\log_{10}(100) = \dfrac{0.059}{2}(2) = \mathbf{+0.059\text{ V}}$.

#### Example 5 (JEE Main Level — Linking Nernst Equation, pH & Fraction of Species)
For a $\text{Zn} \mid \text{Zn}^{2+}(1\text{ M}) \parallel \text{Fe}^{3+}(aq), \text{Fe}^{2+}(aq) \mid \text{Pt}$ cell at $298\text{ K}$, $E^\circ_{\text{Fe}^{3+}/\text{Fe}^{2+}} = 0.77\text{ V}$ and $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V}$. At what percentage of total iron present as $\text{Fe}^{3+}$ does the cell read $E_{\text{cell}} = 1.500\text{ V}$? (Use $2.303RT/F = 0.06\text{ V}$ and $\sqrt{10} \approx 3.16$.)
**Solution:**
- Net reaction: $\text{Zn}(s) + 2\text{Fe}^{3+}(aq) \to \text{Zn}^{2+}(aq) + 2\text{Fe}^{2+}(aq)$ ($n = 2$).
- $E^\circ_{\text{cell}} = 0.77 - (-0.76) = 1.53\text{ V}$.
- $1.50 = 1.53 - \dfrac{0.06}{2}\log_{10}\!\left(\dfrac{[\text{Zn}^{2+}][\text{Fe}^{2+}]^2}{[\text{Fe}^{3+}]^2}\right)$. With $[\text{Zn}^{2+}] = 1$:
  $$0.03 = 0.03 \times 2 \log_{10}\!\left(\frac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}]}\right) \implies \log_{10}\!\left(\frac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}]}\right) = 0.5$$
- Therefore $\dfrac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}]} = 10^{0.5} = \sqrt{10} \approx 3.16$.
- Fraction as $\text{Fe}^{3+}$: $\dfrac{[\text{Fe}^{3+}]}{[\text{Fe}^{3+}] + [\text{Fe}^{2+}]} = \dfrac{1}{1 + 3.16} = \dfrac{1}{4.16} = 0.240 \approx \mathbf{24\%}$!

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** In the Nernst equation at $298\text{ K}$, $E_{\text{cell}} = E^\circ_{\text{cell}} - \dfrac{0.0591}{n}\log_{10} Q$, what is the value of $Q$ when the cell reaches **equilibrium**?
   a) $Q = 0$
   b) $Q = 1$
   c) $Q = K_{\text{eq}}$
   d) $Q = \infty$

2. **[Conceptual]** For the cell reaction $\text{Mg}(s) + 2\text{Ag}^+(aq) \to \text{Mg}^{2+}(aq) + 2\text{Ag}(s)$, which expression is the correct reaction quotient $Q$?
   a) $[\text{Mg}^{2+}]/[\text{Ag}^+]$
   b) $[\text{Mg}^{2+}]/[\text{Ag}^+]^2$
   c) $[\text{Ag}^+]^2/[\text{Mg}^{2+}]$
   d) $[\text{Mg}^{2+}][\text{Ag}]^2 / ([\text{Mg}][\text{Ag}^+]^2)$

3. **[Conceptual]** When a cell's reaction quotient satisfies $Q < 1$ (e.g., high reactant concentration, low product concentration), how does $E_{\text{cell}}$ compare to $E^\circ_{\text{cell}}$?
   a) $E_{\text{cell}} < E^\circ_{\text{cell}}$
   b) $E_{\text{cell}} = E^\circ_{\text{cell}}$
   c) $E_{\text{cell}} > E^\circ_{\text{cell}}$
   d) $E_{\text{cell}} = 0$

4. **[Conceptual]** What is the reduction potential of a hydrogen electrode ($P_{\text{H}_2} = 1\text{ bar}$) dipped in **neutral pure water** ($\text{pH} = 7$) at $298\text{ K}$?
   a) $0.00\text{ V}$
   b) $+0.414\text{ V}$
   c) $-0.414\text{ V}$
   d) $-0.059\text{ V}$

5. **[Conceptual]** In a metal-ion concentration cell, $E^\circ_{\text{cell}}$ is always equal to:
   a) $+0.0591\text{ V}$
   b) $-0.0591\text{ V}$
   c) $0.00\text{ V}$
   d) $+1.10\text{ V}$

6. **[Conceptual]** If $\text{Zn}^{2+}$ concentration in a Daniell cell is increased by a factor of $100$ (keeping $[\text{Cu}^{2+}]$ fixed) at $298\text{ K}$, $E_{\text{cell}}$ will:
   a) Increase by $0.0591\text{ V}$
   b) Decrease by $0.0591\text{ V}$
   c) Decrease by $0.118\text{ V}$
   d) Remain unchanged

7. **[Conceptual]** What is the value of $n$ in the Nernst equation for the cell reaction $2\text{Al}(s) + 3\text{Cu}^{2+}(aq) \to 2\text{Al}^{3+}(aq) + 3\text{Cu}(s)$?
   a) $2$
   b) $3$
   c) $5$
   d) $6$

8. **[Conceptual]** If $E^\circ_{\text{cell}} = +0.591\text{ V}$ for a $1$-electron reaction at $298\text{ K}$, the equilibrium constant $K_{\text{eq}}$ is:
   a) $10^1$
   b) $10^5$
   c) $10^{10}$
   d) $10^{-10}$

9. **[Conceptual]** For the oxygen electrode $\text{O}_2(g, 1\text{ bar}) + 4\text{H}^+ + 4e^- \to 2\text{H}_2\text{O}(l)$ ($E^\circ = +1.23\text{ V}$), raising the solution pH by $1$ unit at $298\text{ K}$ changes its reduction potential by:
   a) $+0.059\text{ V}$
   b) $-0.059\text{ V}$
   c) $-0.236\text{ V}$
   d) $-0.015\text{ V}$

10. **[Conceptual]** For a sparingly soluble salt $\text{AgCl}$ ($K_{\text{sp}} \approx 10^{-10}$), how does $E^\circ_{\text{Cl}^-/\text{AgCl}/\text{Ag}}$ compare to $E^\circ_{\text{Ag}^+/\text{Ag}}$?
    a) Higher by $0.591\text{ V}$
    b) Lower by $0.591\text{ V}$
    c) Identical to $E^\circ_{\text{Ag}^+/\text{Ag}}$
    d) Lower by $0.295\text{ V}$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Consider the cell $\text{Pt} \mid \text{HSnO}_2^-(aq), \text{Sn(OH)}_6^{2-}(aq), \text{OH}^-(aq) \parallel \text{Bi}_2\text{O}_3(s) \mid \text{Bi}(s)$ at $298\text{ K}$. Given $E^\circ_{\text{Bi}_2\text{O}_3/\text{Bi}, \text{OH}^-} = -0.44\text{ V}$, $E^\circ_{\text{Sn(OH)}_6^{2-}/\text{HSnO}_2^-, \text{OH}^-} = -0.90\text{ V}$, and reaction quotient $Q = 10^6$, the cell EMF ($E_{\text{cell}}$) is $x \times 10^{-1}\text{ V}$ (take $2.303RT/F = 0.059\text{ V}$). The nearest integer $x$ is:
    a) $2$
    b) $4$
    c) $5$
    d) $6$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** In a concentration cell where a metal electrode $\text{M}$ undergoes $\text{M} \to \text{M}^+ + e^-$ and the cation $\text{M}^+$ is present at two different concentrations $c_1$ and $c_2$, which statement is correct for generating a **positive** cell potential?
    a) If $c_1$ is present at cathode, then $c_1 < c_2$
    b) If $c_1$ is present at anode, then $c_1 > c_2$
    c) If $c_1$ is present at cathode, then $c_1 > c_2$
    d) If $c_1$ is present at anode, then $c_1 = c_2$

13. **[JEE Main 2024 Jan — 01 Feb Shift 2]** Consider the redox reaction $\text{MnO}_4^- + \text{H}^+ + \text{H}_2\text{C}_2\text{O}_4 \rightleftharpoons \text{Mn}^{2+} + \text{H}_2\text{O} + \text{CO}_2$, with $E^\circ_{\text{MnO}_4^-/\text{Mn}^{2+}} = +1.51\text{ V}$ and $E^\circ_{\text{CO}_2/\text{H}_2\text{C}_2\text{O}_4} = -0.49\text{ V}$. Taking $2.303RT/F = 0.059\text{ V}$, if $K_{\text{eq}} = 10^x$, the nearest integer value of $x$ is:
    a) $169$
    b) $254$
    c) $339$
    d) $402$

14. **[JEE Main 2024 Jan — 27 Jan Shift 2]** A hydrogen electrode ($P_{\text{H}_2} = 1\text{ bar}$) is dipped in a solution of $\text{pH} = 3$ at $25^\circ\text{C}$. Taking $2.303RT/F = 0.059\text{ V}$, the reduction potential of the electrode is $-x \times 10^{-2}\text{ V}$. The nearest integer value of $x$ is:
    a) $6$
    b) $12$
    c) $18$
    d) $24$

15. **[JEE Main 2023 Apr — 13 Apr Shift 2]** At $298\text{ K}$, $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = 0.34\text{ V}$, $K_{\text{sp}}[\text{Cu(OH)}_2] = 1 \times 10^{-20}$, and $2.303RT/F = 0.059\text{ V}$. The reduction potential of this couple at $\text{pH} = 14$ is $-x \times 10^{-2}\text{ V}$. The value of $x$ is:
    a) $15$
    b) $25$
    c) $34$
    d) $59$

### Answer Key
1. c
2. b
3. c
4. c
5. c
6. b
7. d
8. c
9. b
10. b
11. b
12. c
13. c
14. c
15. b

### Step-by-Step Solutions
1. **c:** At equilibrium $E_{\text{cell}} = 0$ and the reaction quotient equals the equilibrium constant $K_{\text{eq}}$.
2. **b:** Solids $\text{Mg}(s)$ and $\text{Ag}(s)$ have activity $1$ and drop out, leaving $Q = [\text{Mg}^{2+}]/[\text{Ag}^+]^2$.
3. **c:** When $Q < 1$, $\log_{10} Q$ is **negative**, so subtracting a negative number makes $E_{\text{cell}} > E^\circ_{\text{cell}}$.
4. **c:** $E_{\text{H}^+/\text{H}_2} = -0.0591 \times \text{pH} = -0.0591 \times 7 = -0.414\text{ V}$.
5. **c:** Identical electrodes have identical standard reduction potentials, so $E^\circ_{\text{cell}} = E^\circ - E^\circ = 0.00\text{ V}$.
6. **b:** $Q = [\text{Zn}^{2+}]/[\text{Cu}^{2+}]$ rises by $100$ ($2$ decades) with $n = 2$: $\Delta E = -\frac{0.0591}{2}\log_{10}(100) = -0.0591\text{ V}$.
7. **d:** Each Al loses $3e^-$ ($2 \times 3 = 6e^-$), and each $\text{Cu}^{2+}$ gains $2e^-$ ($3 \times 2 = 6e^-$), so $n = 6$.
8. **c:** $\log_{10} K_{\text{eq}} = \dfrac{n E^\circ}{0.0591} = \dfrac{1 \times 0.591}{0.0591} = 10 \implies K_{\text{eq}} = 10^{10}$.
9. **b:** $E = 1.23 - \frac{0.059}{4}\log(1/[\text{H}^+]^4) = 1.23 - 0.059\,\text{pH}$, so $+1$ pH unit shifts $E$ by $-0.059\text{ V}$.
10. **b:** $E^\circ_{\text{Cl}^-/\text{AgCl}/\text{Ag}} = E^\circ_{\text{Ag}^+/\text{Ag}} + 0.0591\log_{10}(10^{-10}) = E^\circ_{\text{Ag}^+/\text{Ag}} - 0.591\text{ V}$.
11. **b:** Cathode reduction: $\text{Bi}_2\text{O}_3 + 3\text{H}_2\text{O} + 6e^- \to 2\text{Bi} + 6\text{OH}^-$ ($n = 6$). Anode ($3\times$): $3\text{HSnO}_2^- + 3\text{H}_2\text{O} + 9\text{OH}^- \to 3\text{Sn(OH)}_6^{2-} + 6e^-$. $E^\circ_{\text{cell}} = -0.44 - (-0.90) = 0.46\text{ V}$. With $Q = 10^6$: $E_{\text{cell}} = 0.46 - \frac{0.059}{6}\log(10^6) = 0.46 - 0.059 = 0.401\text{ V} = 4.01 \times 10^{-1}\text{ V} \implies x = 4$.
12. **c:** $E_{\text{cell}} = -\frac{0.0591}{1}\log_{10}(c_{\text{anode}}/c_{\text{cathode}}) > 0$ requires $c_{\text{cathode}} > c_{\text{anode}}$. Hence if $c_1$ is at the cathode, $c_1 > c_2$.
13. **c:** Balanced: $2\text{MnO}_4^- + 6\text{H}^+ + 5\text{H}_2\text{C}_2\text{O}_4 \rightleftharpoons 2\text{Mn}^{2+} + 8\text{H}_2\text{O} + 10\text{CO}_2$ ($n = 10$). $E^\circ_{\text{cell}} = 1.51 - (-0.49) = 2.00\text{ V}$. $\log_{10} K_{\text{eq}} = \frac{10 \times 2.00}{0.059} = 338.98 \approx 339$.
14. **c:** $E_{\text{H}^+/\text{H}_2} = 0 - 0.059 \times \text{pH} = -0.059 \times 3 = -0.177\text{ V} = -17.7 \times 10^{-2}\text{ V} \approx -18 \times 10^{-2}\text{ V}$, so $x = 18$.
15. **b:** At $\text{pH} = 14$, $\text{pOH} = 0 \implies [\text{OH}^-] = 1\text{ M}$. From $K_{\text{sp}} = [\text{Cu}^{2+}][\text{OH}^-]^2$, $[\text{Cu}^{2+}] = 10^{-20}\text{ M}$. Thus $E = 0.34 - \frac{0.059}{2}\log_{10}(1/10^{-20}) = 0.34 - 0.59 = -0.25\text{ V} = -25 \times 10^{-2}\text{ V}$, so $x = 25$.

---

## Topic 7.5: Electrolytic Cells, Faraday's Laws of Electrolysis, Dry Cell, Lead Accumulator & Fuel Cells

### Full Detailed Explanation

#### Everyday Intuition (Zero-Knowledge Start)
Flip a Galvanic cell **backward**! A phone battery running down is a **Galvanic cell** (spontaneous chemical reaction → makes electricity). Plug that same phone into the wall charger, and now the wall socket **forces electricity IN** to push the chemical reaction uphill and recharge the battery—that's an **electrolytic cell**!

And think of **Faraday's laws** like buying mangoes at a fruit stall:
- **1 mole of electrons ($1\text{ Faraday} = 96500\text{ C}$)** is one "currency token."
- To deposit $1\text{ mol}$ of $\text{Ag}^+$ ($+e^-$), you pay **1 token**.
- To deposit $1\text{ mol}$ of $\text{Cu}^{2+}$ ($+2e^-$), you pay **2 tokens**.
- To deposit $1\text{ mol}$ of $\text{Al}^{3+}$ ($+3e^-$), you pay **3 tokens**.
Once you picture charge as **electron-tokens**, every Faraday numerical solves itself in 20 seconds!

#### Step-by-Step Concept Mechanism
1. **Galvanic Cell vs. Electrolytic Cell — Why the Signs Flip!**
   Look at the one rule that NEVER changes in ALL of chemistry:
   - **Anode = ALWAYS Oxidation** (loss of electrons, "An Ox").
   - **Cathode = ALWAYS Reduction** (gain of electrons, "Red Cat").
   What **DOES** flip? The **$+/-$ polarity labels**!
   - **Galvanic cell** (spontaneous, $\Delta G < 0$, *produces* electricity):
     - Anode = **Negative ($-$)** (electrons pile up here spontaneously)
     - Cathode = **Positive ($+$)**
   - **Electrolytic cell** (non-spontaneous, $\Delta G > 0$, *consumes* DC electricity):
     - Anode = **Positive ($+$)** (connected to the $+$ terminal of the external battery, which *pulls* electrons away → forces oxidation!)
     - Cathode = **Negative ($-$)** (connected to the $-$ terminal of the external battery, which *shoves* electrons in → forces reduction!)
   - **Electrochemical Equivalent ($Z$):** The exact mass deposited by **$1\text{ coulomb}$** of charge.

2. **Faraday's Two Laws of Electrolysis:**
   - **Faraday's First Law:** The mass ($w$) of any substance deposited or liberated at an electrode is directly proportional to the total electric charge ($Q = I \times t$) passed:
     $$w = Z \cdot Q = Z \cdot I \cdot t = \frac{E}{F} \cdot I \cdot t = \frac{M \cdot I \cdot t}{n \cdot F}$$
     - $Q$: charge in coulombs ($\text{C}$); $I$: current in amperes ($\text{A}$); $t$: time in **seconds ($\text{s}$)**!
     - $F = 96487 \approx \mathbf{96500\text{ C mol}^{-1}}$ ($1\text{ Faraday} = 1\text{ mol}$ of electrons!).
     - $E = M/n$: equivalent weight ($\text{g eq}^{-1}$), where $n =$ electrons transferred **per formula unit / ion**!
     - $Z = E/F$: electrochemical equivalent ($\text{g C}^{-1}$).
     - *Zero-memorisation check:* $Q/96500 = \text{moles of } e^-$. Divide by $n$ = $\text{moles of product}$. Multiply by $M$ = $\text{grams}$ (or by $22.4\text{ L}$ for gases at STP when specified, or $22.7\text{ L}$ at IUPAC $1\text{ bar}$ STP—always follow the prompt's stated molar volume!).
   - **Faraday's Second Law:** When the **same charge ($Q$)** passes through different electrolytic cells connected in **series**, the masses deposited are proportional to their **equivalent weights ($E$)**:
     $$\frac{w_1}{w_2} = \frac{E_1}{E_2} \iff \text{Gram equivalents}_1 = \text{Gram equivalents}_2$$
     (Classic exam link: `eq of Ag = eq of O2 = eq of Cu`!)
   - **Electroplating thickness formula:** Mass $= \text{Volume} \times \text{Density} = (\text{Area} \times \text{thickness}) \times \rho$. Match units in $\text{cm}$ and $\text{g cm}^{-3}$!

3. **Predicting Products of Electrolysis (Preferential Discharge Rules):**
   In **aqueous** solutions, water ($\text{H}_2\text{O}$) competes against dissolved ions!
   - **At Cathode (Reduction — HIGHER SRP wins!):**
     - Reactive metals ($\text{Na}^+, \text{K}^+, \text{Mg}^{2+}, \text{Ca}^{2+}, \text{Al}^{3+}$) have very negative SRPs (e.g., $\text{Mg}^{2+}/\text{Mg} = -2.37\text{ V}$). Water reduces instead → **$\text{H}_2(g)$ evolves** ($2\text{H}_2\text{O} + 2e^- \to \text{H}_2 + 2\text{OH}^-$), turning the solution **basic**!
     - Less reactive metals ($\text{Cu}^{2+}, \text{Ag}^+, \text{Au}^{3+}, \text{Hg}_2^{2+}$) have positive SRPs $\to$ **metal deposits** at cathode! *(Order of deposition as voltage increases: highest SRP first, e.g., $\text{Ag} \to \text{Hg} \to \text{Cu}$!)*
   - **At Anode (Oxidation — LOWER SRP wins, subject to $\text{O}_2$ overpotential!):**
     - **Active metal electrode** (e.g., $\text{AgNO}_3$ with **Ag electrodes**, or $\text{CuSO}_4$ with **Cu electrodes**): the metal anode itself dissolves ($\text{Ag} \to \text{Ag}^+ + e^-$). NO $\text{O}_2$ gas!
     - **Inert electrode (Pt / graphite):**
       - *Aqueous **NaCl** (brine):* Due to **overpotential (kinetic barrier)** of $\text{O}_2$ evolution, **$\text{Cl}_2(g)$ evolves at anode** ($2\text{Cl}^- \to \text{Cl}_2 + 2e^-$), $\text{H}_2(g)$ at cathode, and **$\text{NaOH}$** stays in solution! *(Products: $\text{H}_2, \text{Cl}_2, \text{NaOH}$ — NOT HCl!)*
       - *Aqueous $\text{AgNO}_3$ with **Pt** electrodes:* Cathode deposits $\text{Ag}$; anode oxidises water → **$\text{O}_2(g)$**!
       - *Dilute $\text{H}_2\text{SO}_4$ (Pt):* Cathode gives $\text{H}_2(g)$; anode gives **$\text{O}_2(g)$** ($2\text{H}_2\text{O} \to \text{O}_2 + 4\text{H}^+ + 4e^-$).
       - *Concentrated $\text{H}_2\text{SO}_4$ (Pt, high current):* Anode oxidises $\text{SO}_4^{2-}$ to **peroxodisulphate** ($2\text{SO}_4^{2-} \to \text{S}_2\text{O}_8^{2-} + 2e^-$) — NO $\text{O}_2$!
       - *Molten NaCl (no water!):* Cathode $\to \text{Na}(l)$; Anode $\to \text{Cl}_2(g)$.

4. **Commercial Batteries & Cells (Memorise Every Anode, Cathode, Electrolyte & OS Change!):**
   - **Primary Batteries (Non-rechargeable — reaction runs once):**
     1. **Dry Cell (Leclanché Cell) — clocks, torches, remotes, transistors ($\approx 1.5\text{ V}$):**
        - Anode: **Zinc container** ($\text{Zn} \to \text{Zn}^{2+} + 2e^-$).
        - Cathode: **Graphite (carbon) rod** surrounded by powdered $\text{MnO}_2 + \text{C}$.
        - Electrolyte: Moist paste of $\text{NH}_4\text{Cl} + \text{ZnCl}_2$.
        - Cathode reaction: $\text{MnO}_2 + \text{NH}_4^+ + e^- \to \text{MnO(OH)} + \text{NH}_3$ (**Mn reduced from $+4 \to +3$!**).
        - Note: $\text{NH}_3$ forms complex $[\text{Zn(NH}_3)_4]^{2+}$ with $\text{Zn}^{2+}$; voltage drops slowly over life.
     2. **Mercury Cell (Button cell) — hearing aids, watches ($\approx 1.35\text{ V}$, CONSTANT voltage!):**
        - Anode: **$\text{Zn–Hg}$ amalgam**; Cathode: paste of **$\text{HgO} + \text{C}$**; Electrolyte: paste of **$\text{KOH} + \text{ZnO}$**.
        - Net reaction: $\text{Zn(Hg)} + \text{HgO}(s) \to \text{ZnO}(s) + \text{Hg}(l)$.
        - **Why voltage stays rock-steady at $1.35\text{ V}$:** Overall reaction involves **NO ions in solution** whose concentration can change during life!
   - **Secondary Batteries (Rechargeable — reversible by external DC!):**
     1. **Lead Storage Battery (Lead Accumulator) — cars, inverters ($2\text{ V}$ per cell; $6$ cells $= 12\text{ V}$):**
        - Negative plate (anode during discharge): **Spongy lead ($\text{Pb}$)**.
        - Positive plate (cathode during discharge): **Lead grid packed with $\text{PbO}_2$**.
        - Electrolyte: **$\sim 38\%$ (by mass) aqueous $\text{H}_2\text{SO}_4$** (density $\approx 1.3\text{ g mL}^{-1}$).
        - **Discharge reactions (Galvanic):**
          - Anode ($-$): $\text{Pb}(s) + \text{SO}_4^{2-} \to \text{PbSO}_4(s) + 2e^-$ ($\text{Pb}: \mathbf{0 \to +2}$).
          - Cathode ($+$): $\text{PbO}_2(s) + \text{SO}_4^{2-} + 4\text{H}^+ + 2e^- \to \text{PbSO}_4(s) + 2\text{H}_2\text{O}$ ($\text{Pb}: \mathbf{+4 \to +2}$).
          - Net discharge: $\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \to 2\text{PbSO}_4 + 2\text{H}_2\text{O}$ *(acid gets consumed, density drops!)*.
        - **Charging reaction (reverse of discharge!):**
          $$2\text{PbSO}_4(s) + 2\text{H}_2\text{O}(l) \to \text{Pb}(s) + \text{PbO}_2(s) + 2\text{H}_2\text{SO}_4(aq)$$
          - *Exam phrasing alert (NCERT & JEE 2023/2025):* Referring to the battery's fixed discharge-labelled terminals: on the **anode plate** ($-$), $\text{PbSO}_4 \to \text{Pb}$ ($\mathbf{+2 \to 0}$, reduction); on the **cathode plate** ($+$), $\text{PbSO}_4 \to \text{PbO}_2$ ($\mathbf{+2 \to +4}$, oxidation). *(Technically in electrolytic mode the plate where reduction occurs is the electrolytic cathode, so read the question carefully—NCERT explicitly labels the $\text{Pb}$ plate "anode" and $\text{PbO}_2$ plate "cathode"!)*
     2. **Nickel–Cadmium (Ni–Cd) Cell:** Longer life than lead-acid, more expensive; net discharge: $\text{Cd}(s) + 2\text{Ni(OH)}_3(s) \to \text{CdO}(s) + 2\text{Ni(OH)}_2(s) + \text{H}_2\text{O}(l)$. Uses **$\text{Ni}$ and $\text{Cd}$** (and $\text{Mn}$ in dry cells) — the classic trio of battery metals!
   - **Fuel Cells (Continuous-Feed Galvanic Cells!):**
     Convert **chemical energy of combustion** (e.g., $\text{H}_2, \text{CH}_4, \text{CH}_3\text{OH}$) **directly** into electrical energy—**reactants are continuously fed** in (never run dead as long as fuel flows!).
     - **Hydrogen–Oxygen ($\text{H}_2\text{–O}_2$) Fuel Cell** (used in **Apollo spacecraft**; produced drinking water for astronauts!):
       - Porous carbon electrodes impregnated with finely divided **$\text{Pt}$ or $\text{Pd}$** catalyst (NOT aluminium!).
       - Electrolyte: aqueous **$\text{NaOH}$ or $\text{KOH}$**.
       - Anode: $2\text{H}_2(g) + 4\text{OH}^- \to 4\text{H}_2\text{O}(l) + 4e^-$.
       - Cathode: $\text{O}_2(g) + 2\text{H}_2\text{O}(l) + 4e^- \to 4\text{OH}^-$.
       - Net: $2\text{H}_2(g) + \text{O}_2(g) \to 2\text{H}_2\text{O}(l)$ (eco-friendly, zero $\text{CO}_2$!).
       - **Efficiency:** **$\sim 70\%$** (far above $\sim 40\%$ for thermal power plants!).
     - **Methanol Fuel Cell:** Oxidation of methanol occurs at the **anode**; reduction of $\text{O}_2$ ($E^\circ = 1.229\text{ V}$) occurs at the **cathode**; $E^\circ_{\text{cell}} = 1.21\text{ V} = 1.229 - E^\circ_{\text{CO}_2/\text{CH}_3\text{OH}} \implies E^\circ_{\text{CO}_2/\text{CH}_3\text{OH}} = 0.019\text{ V} = 19\text{ mV}$.

5. **Corrosion (Rusting of Iron — Brief Official-Link Summary):**
   Rusting is an unwanted miniature **Galvanic cell** on wet iron:
   - Pure iron acts as **anode**: $2\text{Fe}(s) \to 2\text{Fe}^{2+} + 4e^-$.
   - Impure spot / oxygen-rich region acts as **cathode**: $\text{O}_2(g) + 4\text{H}^+ + 4e^- \to 2\text{H}_2\text{O}(l)$.
   - $\text{Fe}^{2+}$ oxidises further in air/water to hydrated iron(III) oxide (**rust**, $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$).
   - **Rate of rusting:** **Faster in acidic medium** (and with dissolved $\text{SO}_2, \text{NO}_2$, salts); **stops/suppressed above $\text{pH } 9\text{–}10$** (alkaline medium).
   - **Protection:** Painting, oiling, **galvanisation** (zinc coating — **sacrificial protection**! Even if scratched, Zn has lower SRP and corrodes instead of Fe!). **Tin plating trap:** Tin has *higher* SRP than Fe, so if a tin coat **peels off**, exposed iron becomes the anode and actually rusts **faster**!

#### Formulas, Reactions, Symbols & Conditions
- $Q = I \cdot t$ ($Q$ in $\text{C}$, $I$ in $\text{A}$, $t$ in $\text{s}$).
- $1\text{ F} = 96487\text{ C mol}^{-1} \approx 96500\text{ C mol}^{-1} = \text{charge on } 1\text{ mol of } e^-$.
- **Faraday's First Law:** $w = ZQ = ZIt = \dfrac{M I t}{n F}$, where $Z = \dfrac{M}{nF} = \dfrac{E}{F}$.
- **Faraday's Second Law (series cells):** $\dfrac{w_1}{E_1} = \dfrac{w_2}{E_2}$ (equal gram equivalents).
- **Moles of electrons:** $n_{e^-} = \dfrac{I t}{96500}$ (in Faradays) $= n \times (\text{moles of substance})$.
- **Key Oxidation Numbers in Commercial Cells:**
  - Dry cell cathode: $\text{MnO}_2 (+4) \to \text{MnO(OH)} (+3)$.
  - Lead accumulator discharge: anode $\text{Pb} (0 \to +2)$; cathode $\text{PbO}_2 (+4 \to +2)$.
  - Lead accumulator charge (fixed plate labels): anode plate $\text{PbSO}_4 (+2 \to 0)$; cathode plate $\text{PbSO}_4 (+2 \to +4)$.
  - Electrolysis of $\text{H}_2\text{O}$ to $\text{O}_2$: $2\text{H}_2\text{O} \to \text{O}_2 + 4\text{H}^+ + 4e^-$ (**$2\text{ F}$ per $1\text{ mol H}_2\text{O}$**, **$4\text{ F}$ per $1\text{ mol O}_2$**!).

#### Common Mistakes & Traps
- **Forgetting to convert minutes or hours to seconds in $Q = It$:** $30\text{ min} = 1800\text{ s}$; $1\text{ h} = 3600\text{ s}$. Always convert first!
- **Saying $4\text{ F}$ is needed to oxidise $1\text{ mol}$ of $\text{H}_2\text{O}$ to $\text{O}_2$:** Watch the coefficient! $2\text{H}_2\text{O} \to \text{O}_2 + 4e^-$ means $4\text{ F}$ per **$2\text{ mol}$** $\text{H}_2\text{O}$ (i.e., per $1\text{ mol }\text{O}_2$), so **$2\text{ F}$ per $1\text{ mol }\text{H}_2\text{O}$**!
- **Saying $\text{Mg}$ deposits from aqueous $\text{Mg(NO}_3)_2$ or $\text{O}_2$ evolves at cathode:** NO! Water reduces at the **cathode** to give **$\text{H}_2$** gas (NOT $\text{O}_2$, which is an *anode* product!).
- **Calling tin coating on iron sacrificial protection:** Tin only protects while intact; once scratched, iron corrodes *faster*! Only a more active metal (like **Zn** or **Mg**) gives sacrificial protection.
- **Wrong fuel-cell efficiency or catalyst:** $\text{H}_2\text{–O}_2$ fuel cell efficiency is **$\sim 70\%$** (NOT $40\%$), and catalyst is **Pt/Pd** (NOT Al).
- **Forgetting $n = 3$ for $\text{AuCl}_4^- \to \text{Au}$:** Gold in $\text{AuCl}_4^-$ has ON $x + 4(-1) = -1 \implies \mathbf{+3}$, so $3\text{ F}$ per mole of Au!

#### JEE Main Speed Shortcuts
- **3-Step Faraday Token Pipeline:** `Q = I × t` $\to$ `F = Q / 96500` $\to$ `mol = F / n` $\to$ `mass = mol × M`. Zero need to memorise $Z$!
- **Nice-Number Recognition:** $I = 9.65\text{ A}$ cancels $96500$ cleanly to **$10^{-4}\text{ F s}^{-1}$**! And $1\text{ A}$ for $965\text{ s} = 0.01\text{ F}$.
- **Equivalents Bridge for Two Products:** Skip computing $I$ or $t$ whenever two substances are produced by the same electricity: `moles₁ × n₁ = moles₂ × n₂`!
- **Dry vs. Mercury vs. Lead vs. Fuel 1-Line Flashcard:** Dry ($\text{Mn}: +4\to +3$, $1.5\text{ V}$); Mercury (no ions, steady $1.35\text{ V}$, hearing aids); Lead ($38\%\text{ H}_2\text{SO}_4$, rechargeable, $\text{Pb}/\text{PbO}_2$); Fuel ($70\%$ eff., Pt/Pd, continuous feed, Apollo).

#### Diagrams

<svg viewBox="0 0 680 295" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrF75" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="340" y="22" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Galvanic vs Electrolytic Signs &amp; Faraday Conversion Pipeline</text>

  <!-- Left panel: Galvanic -->
  <rect x="24" y="42" width="300" height="122" rx="10" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="174" y="63" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F9D58">GALVANIC CELL (Spontaneous)</text>
  <text x="174" y="80" text-anchor="middle" font-size="10.5" fill="#64748B">Chemical → Electrical  |  ΔG &lt; 0</text>
  <rect x="44" y="94" width="118" height="54" rx="6" fill="none" stroke="#DC2626" stroke-width="1.6"/>
  <text x="103" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">ANODE (−)</text>
  <text x="103" y="131" text-anchor="middle" font-size="10" fill="currentColor">Oxidation (loss e⁻)</text>
  <text x="103" y="143" text-anchor="middle" font-size="9" fill="#64748B">e⁻ leave here</text>
  <rect x="186" y="94" width="118" height="54" rx="6" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="245" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">CATHODE (+)</text>
  <text x="245" y="131" text-anchor="middle" font-size="10" fill="currentColor">Reduction (gain e⁻)</text>
  <text x="245" y="143" text-anchor="middle" font-size="9" fill="#64748B">e⁻ enter here</text>
  <line x1="162" y1="121" x2="184" y2="121" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrF75)"/>

  <!-- Right panel: Electrolytic -->
  <rect x="356" y="42" width="300" height="122" rx="10" fill="none" stroke="#B8860B" stroke-width="2"/>
  <text x="506" y="63" text-anchor="middle" font-size="12.5" font-weight="700" fill="#B8860B">ELECTROLYTIC CELL (Forced DC)</text>
  <text x="506" y="80" text-anchor="middle" font-size="10.5" fill="#64748B">Electrical → Chemical  |  ΔG &gt; 0</text>
  <rect x="376" y="94" width="118" height="54" rx="6" fill="none" stroke="#DC2626" stroke-width="1.6"/>
  <text x="435" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">ANODE (+)</text>
  <text x="435" y="131" text-anchor="middle" font-size="10" fill="currentColor">Oxidation (loss e⁻)</text>
  <text x="435" y="143" text-anchor="middle" font-size="9" fill="#64748B">Connected to + DC</text>
  <rect x="518" y="94" width="118" height="54" rx="6" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="577" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F9D58">CATHODE (−)</text>
  <text x="577" y="131" text-anchor="middle" font-size="10" fill="currentColor">Reduction (gain e⁻)</text>
  <text x="577" y="143" text-anchor="middle" font-size="9" fill="#64748B">Connected to − DC</text>
  <line x1="494" y1="121" x2="516" y2="121" stroke="#2563EB" stroke-width="1.8" marker-end="url(#arrF75)"/>

  <!-- Bottom Faraday pipeline -->
  <text x="340" y="192" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563EB">Faraday's Law 4-Step Token Pipeline (Zero Memorisation!)</text>
  <rect x="24" y="206" width="128" height="58" rx="8" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <text x="88" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Current × Time</text>
  <text x="88" y="246" text-anchor="middle" font-size="10" fill="#64748B">I (A),  t (sec!)</text>

  <line x1="152" y1="235" x2="178" y2="235" stroke="#2563EB" stroke-width="2" marker-end="url(#arrF75)"/>
  <rect x="180" y="206" width="134" height="58" rx="8" fill="none" stroke="#2563EB" stroke-width="1.8"/>
  <text x="247" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Charge Q (C)</text>
  <text x="247" y="246" text-anchor="middle" font-size="10" fill="#64748B">Q = I × t</text>

  <line x1="314" y1="235" x2="340" y2="235" stroke="#2563EB" stroke-width="2" marker-end="url(#arrF75)"/>
  <rect x="342" y="206" width="144" height="58" rx="8" fill="none" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="414" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#0F9D58">Moles of e⁻ (F)</text>
  <text x="414" y="246" text-anchor="middle" font-size="10" fill="#64748B">n_e = Q / 96500</text>

  <line x1="486" y1="235" x2="512" y2="235" stroke="#2563EB" stroke-width="2" marker-end="url(#arrF75)"/>
  <rect x="514" y="206" width="142" height="58" rx="8" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="585" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#DC2626">Product Mass</text>
  <text x="585" y="246" text-anchor="middle" font-size="10" fill="#64748B">w = (n_e / n) × M</text>

  <text x="340" y="284" text-anchor="middle" font-size="10" fill="#64748B">ALWAYS true in BOTH cells:  An Ox (Anode = Oxidation)   |   Red Cat (Cathode = Reduction)</text>
</svg>

### Solved Examples

#### Example 1 (Absolute Beginner Foundation — Basic Faraday First Law)
A steady current of $5\text{ A}$ passes through molten $\text{CuCl}_2$ for $1930\text{ s}$. Calculate the mass of copper deposited at the cathode ($M_{\text{Cu}} = 63.5\text{ g mol}^{-1}$, $F = 96500\text{ C mol}^{-1}$).
**Solution:**
- Charge: $Q = I \cdot t = 5 \times 1930 = 9650\text{ C}$.
- Moles of electrons: $n_{e^-} = \dfrac{9650}{96500} = 0.10\text{ F}$.
- Reaction: $\text{Cu}^{2+} + 2e^- \to \text{Cu}$ ($n = 2$).
- Moles of Cu $= \dfrac{0.10}{2} = 0.05\text{ mol}$.
- Mass of Cu $= 0.05 \times 63.5 = \mathbf{3.175\text{ g}}$.

#### Example 2 (Foundation — Faraday's Second Law in Series)
Two cells containing aqueous $\text{AgNO}_3$ and aqueous $\text{ZnSO}_4$ are connected in series. After passing current for some time, $1.08\text{ g}$ of silver ($M = 108$) is deposited. What mass of zinc ($M = 65.4$) is deposited?
**Solution:**
- Equivalents of Ag $= \dfrac{1.08}{108/1} = 0.01\text{ eq}$.
- By Faraday's Second Law, equivalents of Zn $= 0.01\text{ eq}$.
- Equivalent weight of Zn $= \dfrac{65.4}{2} = 32.7\text{ g eq}^{-1}$.
- Mass of Zn $= 0.01 \times 32.7 = \mathbf{0.327\text{ g}}$.

#### Example 3 (Intermediate — Electrolysis Time for a Desired Metal Coating)
A flat steel plate of area $100\text{ cm}^2$ needs a nickel coat $0.001\text{ mm}$ thick using a $2\text{ A}$ current through $\text{Ni(NO}_3)_2$. Take density $\rho = 10\text{ g cm}^{-3}$, $M_{\text{Ni}} = 60\text{ g mol}^{-1}$, $F = 96500\text{ C mol}^{-1}$. Find the time required in seconds.
**Solution:**
- Convert thickness: $0.001\text{ mm} = 0.0001\text{ cm} = 10^{-4}\text{ cm}$.
- Volume of Ni $= 100 \times 10^{-4} = 10^{-2}\text{ cm}^3$.
- Mass of Ni $= 10^{-2} \times 10 = 0.10\text{ g}$.
- Moles of Ni $= \dfrac{0.10}{60}\text{ mol}$; since $\text{Ni}^{2+} + 2e^- \to \text{Ni}$ ($n = 2$), moles of $e^- = \dfrac{0.20}{60} = \dfrac{1}{300}\text{ F}$.
- Time: $t = \dfrac{Q}{I} = \dfrac{96500}{300 \times 2} = \dfrac{965}{6} = \mathbf{160.8\text{ s}} \approx \mathbf{161\text{ s}}$.

#### Example 4 (Intermediate — Preferential Discharge in Aqueous Electrolysis)
Predict the cathode and anode products during electrolysis of: (i) aqueous $\text{AgNO}_3$ with Pt electrodes, (ii) aqueous $\text{AgNO}_3$ with Ag electrodes, (iii) aqueous $\text{NaCl}$ (brine) with Pt electrodes.
**Solution:**
- (i) **$\text{AgNO}_3(aq)$, Pt electrodes:** Cathode deposits **$\text{Ag}(s)$** ($\text{Ag}^+$ beats water); anode is inert, so water oxidises to **$\text{O}_2(g)$**.
- (ii) **$\text{AgNO}_3(aq)$, Ag electrodes:** Cathode deposits **$\text{Ag}(s)$**; anode is active Ag, which dissolves as $\text{Ag} \to \text{Ag}^+ + e^-$ (**no gas**!).
- (iii) **$\text{NaCl}(aq)$, Pt electrodes:** Cathode reduces water to **$\text{H}_2(g)$** (leaving $\text{OH}^-$ so solution holds **$\text{NaOH}$**); anode oxidises $\text{Cl}^-$ to **$\text{Cl}_2(g)$** (overpotential blocks $\text{O}_2$).

#### Example 5 (JEE Main Level — Charge Required to Produce $\text{KClO}_3$ Electrically)
Potassium chlorate is made by anodic oxidation in basic KCl solution:
$6\text{OH}^- + \text{Cl}^- \to \text{ClO}_3^- + 3\text{H}_2\text{O} + 6e^-$.
What steady current (nearest integer, in A) must pass for $10\text{ h}$ to produce $10.0\text{ g}$ of $\text{KClO}_3$ ($M = 122.6\text{ g mol}^{-1}$, $F = 96500\text{ C mol}^{-1}$)?
**Solution:**
- Moles of $\text{KClO}_3 = \dfrac{10.0}{122.6} = 0.08157\text{ mol}$.
- From the balanced half-reaction, $1\text{ mol KClO}_3$ requires $6\text{ F}$ ($n = 6$).
- Charge $Q = 6 \times 0.08157 \times 96500 = 47227\text{ C}$.
- Time $t = 10 \times 3600 = 36000\text{ s}$.
- Current $I = \dfrac{47227}{36000} = 1.31\text{ A} \approx \mathbf{1\text{ A}}$ (nearest integer).

### "Try These" (15 Questions — 10 Conceptual + 5 Verified JEE Main PYQs)

1. **[Conceptual]** In an **electrolytic cell**, oxidation occurs at the:
   a) Negative anode
   b) Positive anode
   c) Negative cathode
   d) Positive cathode

2. **[Conceptual]** One coulomb of charge passed through an aqueous $\text{AgNO}_3$ solution deposits exactly:
   a) $1\text{ g}$ of silver
   b) $1$ chemical equivalent of silver
   c) $1$ electrochemical equivalent ($Z$) of silver
   d) $1\text{ mol}$ of silver

3. **[Conceptual]** How many Faradays of electricity are required to reduce $1\text{ mol}$ of $\text{MnO}_4^-$ to $\text{Mn}^{2+}$ in acidic medium?
   a) $1\text{ F}$
   b) $3\text{ F}$
   c) $5\text{ F}$
   d) $7\text{ F}$

4. **[Conceptual]** Which product is **NOT** obtained during the electrolysis of aqueous NaCl (brine) with inert platinum electrodes?
   a) $\text{H}_2(g)$
   b) $\text{Cl}_2(g)$
   c) $\text{NaOH}(aq)$
   d) $\text{HCl}(aq)$

5. **[Conceptual]** When an aqueous solution of $\text{Mg(NO}_3)_2$ is electrolysed using inert Pt electrodes, what happens at the **cathode**?
   a) Metallic Mg deposits
   b) $\text{O}_2$ gas evolves
   c) $\text{H}_2$ gas evolves from water reduction
   d) $\text{NO}_2$ gas evolves

6. **[Conceptual]** Which statement accurately describes a **dry cell (Leclanché cell)** commonly used in wall clocks and torches?
   a) Mn is reduced from $+7$ to $+2$ at the cathode
   b) Mn is reduced from $+4$ to $+3$ at the cathode
   c) It is easily rechargeable
   d) Its electrolyte is $38\%\text{ H}_2\text{SO}_4$

7. **[Conceptual]** Why does a **mercury button cell** maintain an almost constant voltage ($\approx 1.35\text{ V}$) throughout its entire life?
   a) It uses an external battery charger
   b) Its overall reaction involves no ions in solution whose concentration changes
   c) It uses Pt catalyst
   d) It contains concentrated $\text{H}_2\text{SO}_4$

8. **[Conceptual]** In a **lead storage battery**, what is the electrolyte and approximate mass percentage?
   a) $\sim 38\%$ aqueous $\text{H}_2\text{SO}_4$
   b) $\sim 38\%$ aqueous $\text{HCl}$
   c) Moist paste of $\text{NH}_4\text{Cl}$
   d) Aqueous $\text{KOH}$

9. **[Conceptual]** Which statement about the **rusting of iron** is **INCORRECT**?
   a) Pure iron acts as an anode and impure spots act as cathodes
   b) Dissolved acidic gases ($\text{SO}_2, \text{NO}_2$) speed up rusting
   c) Rusting does not take place when $\text{pH}$ is above $9$–$10$
   d) Tin coating prevents iron from rusting even after the tin layer peels off

10. **[Conceptual]** When an aqueous solution of $\text{AgNO}_3$ is electrolysed using **inert Pt electrodes** vs **active Ag electrodes**, $\text{O}_2$ gas evolves in:
    a) Both setups
    b) Only the Pt-electrode setup
    c) Only the Ag-electrode setup
    d) Neither setup

11. **[JEE Main 2025 Jan]** A solution of aluminium chloride is electrolysed for $30\text{ minutes}$ using a current of $2\text{ A}$. The amount of aluminium deposited at the cathode is (Molar mass of $\text{Al} = 27\text{ g mol}^{-1}$, $F = 96500\text{ C mol}^{-1}$):
    a) $1.660\text{ g}$
    b) $0.336\text{ g}$
    c) $0.441\text{ g}$
    d) $1.007\text{ g}$

12. **[JEE Main 2024 Jan — 01 Feb Shift 2]** The amount of electricity (in coulombs) required for the oxidation of $1\text{ mol}$ of $\text{H}_2\text{O}$ to $\text{O}_2$ is $x \times 10^5\text{ C}$. The nearest integer value of $x$ is:
    a) $1$
    b) $2$
    c) $4$
    d) $6$

13. **[JEE Main 2025 Apr]** On charging a lead storage battery, the oxidation state of lead changes from $x_1$ to $y_1$ at the anode (negative plate) and from $x_2$ to $y_2$ at the cathode (positive plate). The values of $x_1, y_1, x_2, y_2$ are respectively:
    a) $+4, +2, 0, +2$
    b) $+2, 0, +2, +4$
    c) $0, +2, +4, +2$
    d) $+2, 0, 0, +4$

14. **[JEE Main 2024 Apr — 09 Apr Shift 2]** Match List I (Cell) with List II (Use/Property/Reaction):
    (A) Leclanché cell — (I) Converts energy of combustion into electrical energy
    (B) Ni–Cd cell — (II) Does not involve any ion in solution; used in hearing aids
    (C) Fuel cell — (III) Rechargeable
    (D) Mercury cell — (IV) Reaction at anode: $\text{Zn} \to \text{Zn}^{2+} + 2e^-$
    a) A-II, B-III, C-IV, D-I
    b) A-I, B-II, C-III, D-IV
    c) A-III, B-I, C-IV, D-II
    d) A-IV, B-III, C-I, D-II

15. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Regarding a fuel cell using hydrogen and oxygen as fuels:
    (A) has been used in spaceships
    (B) has an efficiency of $40\%$ to produce electricity
    (C) uses aluminium as catalyst
    (D) is eco-friendly
    (E) is actually a type of Galvanic cell only
    Choose the correct answer:
    a) A, B, D, E only
    b) A, D, E only
    c) A, B, D only
    d) A, B, C only

### Answer Key
1. b
2. c
3. c
4. d
5. c
6. b
7. b
8. a
9. d
10. b
11. b
12. b
13. b
14. d
15. b

### Step-by-Step Solutions
1. **b:** Oxidation ALWAYS occurs at the anode; in an electrolytic cell, the anode is wired to the **positive ($+$)** terminal of the external DC source.
2. **c:** From $w = ZQ$, setting $Q = 1\text{ C}$ gives $w = Z$ = one electrochemical equivalent of silver ($\approx 1.118 \times 10^{-3}\text{ g}$).
3. **c:** $\text{MnO}_4^- + 8\text{H}^+ + 5e^- \to \text{Mn}^{2+} + 4\text{H}_2\text{O}$ requires $5\text{ mol}$ of electrons $= 5\text{ F}$ per mole of $\text{MnO}_4^-$.
4. **d:** Brine electrolysis yields $\text{H}_2(g)$ (cathode), $\text{Cl}_2(g)$ (anode), and $\text{NaOH}(aq)$ (solution)—never $\text{HCl}$.
5. **c:** $\text{Mg}^{2+}/\text{Mg}$ has a very negative SRP ($-2.37\text{ V}$), so water is preferentially reduced at the cathode: $2\text{H}_2\text{O} + 2e^- \to \text{H}_2(g) + 2\text{OH}^-$.
6. **b:** At the dry-cell cathode, $\text{MnO}_2\ (+4) + \text{NH}_4^+ + e^- \to \text{MnO(OH)}\ (+3) + \text{NH}_3$; it is a primary (non-rechargeable) cell with moist $\text{NH}_4\text{Cl}$ paste.
7. **b:** Net cell reaction is $\text{Zn(Hg)} + \text{HgO}(s) \to \text{ZnO}(s) + \text{Hg}(l)$—pure solids and liquid only, so no ion concentration shifts during discharge.
8. **a:** A lead storage battery uses $\sim 38\%$ by mass aqueous $\text{H}_2\text{SO}_4$ as its electrolyte.
9. **d:** Tin has a *higher* SRP than iron. Once the tin coat peels off, exposed iron acts as the **anode** and rusts even faster!
10. **b:** With inert Pt electrodes, water oxidises at the anode to evolve $\text{O}_2(g)$. With active Ag electrodes, Ag itself dissolves ($\text{Ag} \to \text{Ag}^+ + e^-$), producing no $\text{O}_2$.
11. **b:** $Q = I t = 2 \times 30 \times 60 = 3600\text{ C}$. For $\text{Al}^{3+} + 3e^- \to \text{Al}$ ($n = 3$): $w = \dfrac{27 \times 3600}{3 \times 96500} = \dfrac{32400}{96500} = 0.336\text{ g}$.
12. **b:** $2\text{H}_2\text{O} \to \text{O}_2 + 4\text{H}^+ + 4e^-$, so $1\text{ mol H}_2\text{O}$ transfers $2\text{ mol } e^- = 2\text{ F} = 2 \times 96500 = 1.93 \times 10^5\text{ C} \approx 2 \times 10^5\text{ C}$ ($x = 2$).
13. **b:** Reversing discharge gives $2\text{PbSO}_4 + 2\text{H}_2\text{O} \to \text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4$. Using the battery's discharge-labelled terminals: at the anode (negative plate), $\text{PbSO}_4\ (+2) \to \text{Pb}\ (0)$; at the cathode (positive plate), $\text{PbSO}_4\ (+2) \to \text{PbO}_2\ (+4)$. Thus $(x_1, y_1, x_2, y_2) = (+2, 0, +2, +4)$.
14. **d:** Leclanché anode oxidises $\text{Zn} \to \text{Zn}^{2+} + 2e^-$ (IV); Ni–Cd is rechargeable (III); fuel cell converts combustion energy to electricity (I); mercury cell has no ions in solution and powers hearing aids (II).
15. **b:** (A), (D), and (E) are true. (B) is false (efficiency is $\sim 70\%$, not $40\%$), and (C) is false (uses finely divided Pt/Pd catalyst, not aluminium).

---

## Unit-End Practice Set (40 Separate Questions — 20 Verified Non-Overlapping PYQs + 20 Practice MCQs)

### Questions

1. **[JEE Main 2026 Jan — 24 Jan Shift 2]** One mole of $\text{Cl}_2(g)$ was passed into $2\text{ L}$ of cold $2\text{ M KOH}$ solution. Assuming volume stays constant, the concentrations of $\text{Cl}^-, \text{ClO}^-$ and $\text{OH}^-$ after the reaction are respectively:
   a) $0.5\text{ M}, 0.5\text{ M}, 1\text{ M}$
   b) $0.75\text{ M}, 0.75\text{ M}, 1\text{ M}$
   c) $0.5\text{ M}, 0.5\text{ M}, 0.5\text{ M}$
   d) $1\text{ M}, 1\text{ M}, 1\text{ M}$

2. **[JEE Main 2026 Jan — 23 Jan Shift 2]** $200\text{ mL}$ of $x \times 10^{-3}\text{ M}$ potassium dichromate is required to oxidise $750\text{ mL}$ of $0.6\text{ M}$ Mohr's salt solution in acidic medium. The value of $x$ is:
   a) $125$
   b) $250$
   c) $375$
   d) $450$

3. **[JEE Main 2026 Jan — 24 Jan Shift 1]** $X$ and $Y$ are the numbers of electrons transferred in the balanced redox reactions during oxidation of $\text{I}^-$ to $\text{I}_2$ and $\text{S}^{2-}$ to $\text{S}$, respectively, by acidified $\text{K}_2\text{Cr}_2\text{O}_7$. The value of $X + Y$ is:
   a) $4$
   b) $6$
   c) $8$
   d) $12$

4. **[JEE Main 2021 Jul — 27 Jul Shift 1]** The oxidation states of phosphorus ('P') in $\text{H}_4\text{P}_2\text{O}_7$, $\text{H}_4\text{P}_2\text{O}_5$, and $\text{H}_4\text{P}_2\text{O}_6$, respectively, are:
   a) $7, 5$ and $6$
   b) $5, 4$ and $3$
   c) $5, 3$ and $4$
   d) $6, 4$ and $5$

5. **[JEE Main 2026 Jan — 28 Jan Shift 2]** For a strong electrolyte AB at $18^\circ\text{C}$, molar conductivity obeys $\Lambda_m = \Lambda_m^\circ - Ac^{1/2}$. Given data: at $c = 0.04, 0.09, 0.16, 0.25\text{ mol L}^{-1}$, $\Lambda_m = 96.1, 95.7, 95.3, 94.9\text{ S cm}^2\text{ mol}^{-1}$ respectively. The value of $A$ (in $\text{S cm}^2\text{ mol}^{-1}/(\text{mol/L})^{1/2}$) is:
   a) $2$
   b) $4$
   c) $6$
   d) $8$

6. **[JEE Main 2023 Apr — 10 Apr Shift 2]** The specific conductance of $0.0025\text{ M}$ acetic acid is $5 \times 10^{-5}\text{ S cm}^{-1}$ at a certain temperature. Taking $\Lambda_m^\circ(\text{CH}_3\text{COOH}) = 400\text{ S cm}^2\text{ mol}^{-1}$, the dissociation constant $K_a$ is $x \times 10^{-7}\text{ mol L}^{-1}$. The nearest integer value of $x$ is:
   a) $33$
   b) $63$
   c) $66$
   d) $85$

7. **[JEE Main 2021 Aug — 27 Aug Shift 2]** The resistance of a conductivity cell with cell constant $1.14\text{ cm}^{-1}$, containing $0.001\text{ M KCl}$ at $298\text{ K}$, is $1500\,\Omega$. The molar conductivity of this solution (in $\text{S cm}^2\text{ mol}^{-1}$) is:
   a) $380$
   b) $570$
   c) $760$
   d) $1140$

8. **[JEE Main 2021 Mar — 17 Mar Shift 2]** A KCl solution of conductivity $0.14\text{ S m}^{-1}$ shows a resistance of $4.19\,\Omega$ in a conductivity cell. When the same cell is filled with an HCl solution, the resistance drops to $1.03\,\Omega$. The conductivity of the HCl solution is $x \times 10^{-2}\text{ S m}^{-1}$. The nearest integer $x$ is:
   a) $34$
   b) $57$
   c) $72$
   d) $114$

9. **[JEE Main 2024 Jan — 30 Jan Shift 2]** Standard reduction potentials of $\text{ClO}_4^-$, $\text{IO}_4^-$, and $\text{BrO}_4^-$ are $+1.19\text{ V}$, $+1.65\text{ V}$, and $+1.74\text{ V}$ respectively. The correct order of their **oxidising power** is:
   a) $\text{ClO}_4^- > \text{IO}_4^- > \text{BrO}_4^-$
   b) $\text{BrO}_4^- > \text{IO}_4^- > \text{ClO}_4^-$
   c) $\text{BrO}_4^- > \text{ClO}_4^- > \text{IO}_4^-$
   d) $\text{IO}_4^- > \text{BrO}_4^- > \text{ClO}_4^-$

10. **[JEE Main 2023 Apr — 11 Apr Shift 1]** For lead couples at standard temperature, if $E^\circ_{\text{Pb}^{2+}/\text{Pb}} = m\text{ V}$ and $E^\circ_{\text{Pb}^{4+}/\text{Pb}} = n\text{ V}$, then $E^\circ_{\text{Pb}^{2+}/\text{Pb}^{4+}} = m - xn$. The value of $x$ is:
    a) $1$
    b) $2$
    c) $3$
    d) $4$

11. **[JEE Main 2024 Apr — 09 Apr Shift 1]** Standard reduction potentials at $298\text{ K}$ are:
    $E^\circ(\text{Cr}_2\text{O}_7^{2-}/\text{Cr}^{3+}) = 1.33\text{ V}$, $E^\circ(\text{Fe}^{3+}/\text{Fe}) = -0.04\text{ V}$, $E^\circ(\text{Ni}^{2+}/\text{Ni}) = -0.25\text{ V}$, $E^\circ(\text{Ag}^+/\text{Ag}) = 0.80\text{ V}$, $E^\circ(\text{Au}^{3+}/\text{Au}) = 1.40\text{ V}$.
    The number of metals among $\text{Fe, Ni, Ag, Au}$ that will be oxidised by acidic $\text{Cr}_2\text{O}_7^{2-}$ is:
    a) $1$
    b) $2$
    c) $3$
    d) $4$

12. **[JEE Main 2021 Aug — 31 Aug Shift 1]** A $2$-electron standard cell reaction has $E^\circ_{\text{cell}} = 4.315\text{ V}$ at $25^\circ\text{C}$ and $\Delta H^\circ = -825.2\text{ kJ mol}^{-1}$ (take $F = 96487\text{ C mol}^{-1}$). The standard entropy change $\Delta S^\circ$ (in $\text{J K}^{-1}\text{ mol}^{-1}$, nearest integer) is:
    a) $-25$
    b) $+12$
    c) $+25$
    d) $+50$

13. **[JEE Main 2026 Jan — 21 Jan Shift 2]** A sparingly soluble salt follows $\text{MX}(s) \rightleftharpoons \text{M}^+(aq) + \text{X}^-(aq)$ with $K_{\text{sp}} = 10^{-10}$ at $298\text{ K}$. Given $E^\circ_{\text{M}^+/\text{M}} = 0.79\text{ V}$ and $2.303RT/F = 0.059\text{ V}$, the standard reduction potential $E^\circ_{\text{X}^-/\text{MX}(s)/\text{M}}$ (in $\text{mV}$) is:
    a) $1380$
    b) $590$
    c) $200$
    d) $20$

14. **[JEE Main 2026 Jan — 23 Jan Shift 1]** In the cell $\text{Ag}(s) \mid \text{AgCl}(s) \mid \text{FeCl}_2(aq), \text{FeCl}_3(aq) \mid \text{Pt}(s)$ at $298\text{ K}$, the cell potential $E_{\text{cell}}$ will **increase** when:
    (A) Concentration of $\text{Fe}^{2+}$ is increased
    (B) Concentration of $\text{Fe}^{3+}$ is decreased
    (C) Concentration of $\text{Fe}^{2+}$ is decreased
    (D) Concentration of $\text{Fe}^{3+}$ is increased
    (E) Concentration of $\text{Cl}^-$ is increased
    a) B only
    b) A and E only
    c) C, D and E only
    d) A and B only

15. **[JEE Main 2024 Apr — 04 Apr Shift 1]** What pressure (in $\text{bar}$) of $\text{H}_2$ gas is required to make the reduction potential of a hydrogen electrode equal to zero in pure water ($\text{pH} = 7$) at $25^\circ\text{C}$?
    a) $10^{-7}$
    b) $0.5$
    c) $1$
    d) $10^{-14}$

16. **[JEE Main 2021 Aug — 26 Aug Shift 2]** For the galvanic cell $\text{Zn}(s) + \text{Cu}^{2+}(0.02\text{ M}) \to \text{Zn}^{2+}(0.04\text{ M}) + \text{Cu}(s)$, given oxidation potentials $E^\circ_{\text{Cu}/\text{Cu}^{2+}} = -0.34\text{ V}$, $E^\circ_{\text{Zn}/\text{Zn}^{2+}} = +0.76\text{ V}$, and $2.303RT/F = 0.059\text{ V}$, $E_{\text{cell}} = x \times 10^{-2}\text{ V}$. The nearest integer value of $x$ is:
    a) $106$
    b) $109$
    c) $111$
    d) $114$

17. **[JEE Main 2025 Jan]** Electrolysis of $600\text{ mL}$ of aqueous $\text{NaCl}$ solution for $5\text{ minutes}$ changes the pH of the solution to $12$ ($F = 96500\text{ C mol}^{-1}$). The current (in amperes, nearest integer) used is:
    a) $1$
    b) $2$
    c) $4$
    d) $6$

18. **[JEE Main 2024 Jan — 29 Jan Shift 2]** A constant current was passed through an aqueous solution of $\text{AuCl}_4^-$ ions between gold electrodes. After $10.0\text{ minutes}$, the mass of the cathode increased by $1.314\text{ g}$ (atomic mass of $\text{Au} = 197$). The total charge passed is $x \times 10^{-2}\text{ F}$. The nearest integer $x$ is:
    a) $1$
    b) $2$
    c) $3$
    d) $4$

19. **[JEE Main 2024 Jan — 27 Jan Shift 1]** The mass of silver ($M = 108\text{ g mol}^{-1}$) displaced by a quantity of electricity that liberates $5600\text{ mL}$ of $\text{O}_2$ at STP (take molar volume of gas at STP $= 22.4\text{ L}$) is:
    a) $27\text{ g}$
    b) $54\text{ g}$
    c) $108\text{ g}$
    d) $216\text{ g}$

20. **[JEE Main 2023 Apr — 12 Apr Shift 1]** Pick the correct statements for a **lead storage battery**:
    (A) During charging, $\text{PbSO}_4$ on the anode (negative plate) is converted into $\text{PbO}_2$
    (B) During charging, $\text{PbSO}_4$ on the cathode (positive plate) is converted into $\text{PbO}_2$
    (C) Lead storage battery consists of a grid of lead packed with $\text{PbO}_2$ as anode
    (D) Lead storage battery has $\sim 38\%$ solution of sulphuric acid as electrolyte
    a) A, B, D only
    b) B, C, D only
    c) B, C only
    d) B, D only

21. **[Practice]** What is the oxidation number of manganese in potassium manganate ($\text{K}_2\text{MnO}_4$)?
    a) $+4$
    b) $+5$
    c) $+6$
    d) $+7$

22. **[Practice]** The oxidation states of the two nitrogen atoms in ammonium nitrate ($\text{NH}_4\text{NO}_3$) are:
    a) $+1$ and $+1$
    b) $-3$ and $+5$
    c) $-2$ and $+4$
    d) $-3$ and $+3$

23. **[Practice]** Which of the following ions/molecules **CANNOT** undergo disproportionation?
    a) $\text{H}_2\text{O}_2$
    b) $\text{NO}_2$
    c) $\text{ClO}^-$
    d) $\text{SO}_4^{2-}$

24. **[Practice]** The reaction $\text{IO}_3^- + 5\text{I}^- + 6\text{H}^+ \to 3\text{I}_2 + 3\text{H}_2\text{O}$ is best classified as a:
    a) Disproportionation reaction
    b) Comproportionation reaction
    c) Non-redox acid–base reaction
    d) Thermal decomposition

25. **[Practice]** How many millimoles of $\text{Fe}^{2+}$ ($n_f = 1$) can be oxidised by $20\text{ mL}$ of $0.1\text{ M KMnO}_4$ in **neutral** medium ($\text{MnO}_4^- \to \text{MnO}_2$)?
    a) $2\text{ mmol}$
    b) $6\text{ mmol}$
    c) $10\text{ mmol}$
    d) $14\text{ mmol}$

26. **[Practice]** A conductivity cell has cell constant $0.80\text{ cm}^{-1}$ and displays a resistance of $400\,\Omega$. The specific conductivity ($\kappa$) of the solution is:
    a) $2.0 \times 10^{-3}\text{ S cm}^{-1}$
    b) $5.0 \times 10^{-3}\text{ S cm}^{-1}$
    c) $320\text{ S cm}^{-1}$
    d) $2.0 \times 10^{-2}\text{ S cm}^{-1}$

27. **[Practice]** A $0.01\text{ M}$ aqueous electrolyte has conductivity $\kappa = 1.4 \times 10^{-3}\text{ S cm}^{-1}$. Its molar conductivity $\Lambda_m$ is:
    a) $14\text{ S cm}^2\text{ mol}^{-1}$
    b) $140\text{ S cm}^2\text{ mol}^{-1}$
    c) $1.4\text{ S cm}^2\text{ mol}^{-1}$
    d) $1400\text{ S cm}^2\text{ mol}^{-1}$

28. **[Practice]** Given $\Lambda_m^\circ(\text{NaCl}) = 126$, $\Lambda_m^\circ(\text{NaBr}) = 128$, and $\Lambda_m^\circ(\text{KBr}) = 152\text{ S cm}^2\text{ mol}^{-1}$, find $\Lambda_m^\circ(\text{KCl})$:
    a) $102\text{ S cm}^2\text{ mol}^{-1}$
    b) $148\text{ S cm}^2\text{ mol}^{-1}$
    c) $150\text{ S cm}^2\text{ mol}^{-1}$
    d) $154\text{ S cm}^2\text{ mol}^{-1}$

29. **[Practice]** A saturated $\text{AgCl}$ solution has $\kappa_{\text{salt}} = 1.4 \times 10^{-6}\text{ S cm}^{-1}$ and $\Lambda_m^\circ(\text{AgCl}) = 140\text{ S cm}^2\text{ mol}^{-1}$. Its solubility product $K_{\text{sp}}$ is:
    a) $1.0 \times 10^{-5}\text{ M}^2$
    b) $1.0 \times 10^{-10}\text{ M}^2$
    c) $1.0 \times 10^{-8}\text{ M}^2$
    d) $1.96 \times 10^{-10}\text{ M}^2$

30. **[Practice]** Given $E^\circ(\text{Fe}^{2+}/\text{Fe}) = -0.44\text{ V}$ and $E^\circ(\text{Sn}^{2+}/\text{Sn}) = -0.14\text{ V}$, the standard EMF of the spontaneous Galvanic cell formed by these two couples is:
    a) $-0.58\text{ V}$
    b) $+0.58\text{ V}$
    c) $+0.30\text{ V}$
    d) $-0.30\text{ V}$

31. **[Practice]** Calculate $\Delta G^\circ$ for a $2$-electron Galvanic cell with $E^\circ_{\text{cell}} = 0.50\text{ V}$ ($F = 96500\text{ C mol}^{-1}$):
    a) $-48.25\text{ kJ mol}^{-1}$
    b) $-96.5\text{ kJ mol}^{-1}$
    c) $+96.5\text{ kJ mol}^{-1}$
    d) $-193.0\text{ kJ mol}^{-1}$

32. **[Practice]** From the Latimer diagram $\text{Cu}^{2+} \xrightarrow{+0.15\text{ V}} \text{Cu}^+ \xrightarrow{+0.53\text{ V}} \text{Cu}$, the standard potential $E^\circ_{\text{Cu}^{2+}/\text{Cu}}$ is:
    a) $+0.68\text{ V}$
    b) $+0.38\text{ V}$
    c) $+0.34\text{ V}$
    d) $+0.19\text{ V}$

33. **[Practice]** Given $E^\circ(\text{F}_2/\text{F}^-) = +2.87\text{ V}$, $E^\circ(\text{Cl}_2/\text{Cl}^-) = +1.36\text{ V}$, $E^\circ(\text{Br}_2/\text{Br}^-) = +1.09\text{ V}$, and $E^\circ(\text{I}_2/\text{I}^-) = +0.54\text{ V}$, which halogen is the **weakest oxidising agent**?
    a) $\text{F}_2$
    b) $\text{Cl}_2$
    c) $\text{Br}_2$
    d) $\text{I}_2$

34. **[Practice]** For $\text{Ni}(s) + 2\text{Ag}^+(0.01\text{ M}) \to \text{Ni}^{2+}(0.1\text{ M}) + 2\text{Ag}(s)$, given $E^\circ_{\text{cell}} = 1.05\text{ V}$ and $2.303RT/F = 0.06\text{ V}$, the value of $E_{\text{cell}}$ is:
    a) $0.96\text{ V}$
    b) $0.99\text{ V}$
    c) $1.02\text{ V}$
    d) $1.14\text{ V}$

35. **[Practice]** Find the EMF of the gas concentration cell $\text{Pt} \mid \text{H}_2(10\text{ bar}) \mid \text{H}^+(1\text{ M}) \mid \text{H}_2(1\text{ bar}) \mid \text{Pt}$ at $298\text{ K}$ ($2.303RT/F = 0.059\text{ V}$):
    a) $+0.059\text{ V}$
    b) $+0.0295\text{ V}$
    c) $-0.0295\text{ V}$
    d) $0.00\text{ V}$

36. **[Practice]** A $2$-electron Galvanic cell has $E^\circ_{\text{cell}} = 0.295\text{ V}$ at $298\text{ K}$ ($2.303RT/F = 0.059\text{ V}$). Its equilibrium constant $K_{\text{eq}}$ is:
    a) $10^5$
    b) $10^{10}$
    c) $10^{15}$
    d) $10^{20}$

37. **[Practice]** Taking $E^\circ_{\text{O}_2/\text{H}_2\text{O}} = +1.23\text{ V}$ and $2.303RT/F = 0.059\text{ V}$, the reduction potential of the oxygen electrode ($P_{\text{O}_2} = 1\text{ bar}$) at $\text{pH} = 10$ is:
    a) $+0.64\text{ V}$
    b) $+0.82\text{ V}$
    c) $+1.08\text{ V}$
    d) $+1.82\text{ V}$

38. **[Practice]** A steady current of $9.65\text{ A}$ passes for $1000\text{ s}$ through aqueous $\text{AgNO}_3$ ($M_{\text{Ag}} = 108$, $F = 96500\text{ C mol}^{-1}$). What mass of silver is deposited?
    a) $1.08\text{ g}$
    b) $5.40\text{ g}$
    c) $10.8\text{ g}$
    d) $21.6\text{ g}$

39. **[Practice]** An aqueous $\text{AgNO}_3$ cell and an aqueous $\text{CuSO}_4$ cell are connected in series. If $10.8\text{ g}$ of Ag ($M = 108$) deposits in the first cell, what mass of Cu ($M = 63.5$) deposits in the second?
    a) $1.59\text{ g}$
    b) $3.175\text{ g}$
    c) $6.35\text{ g}$
    d) $12.7\text{ g}$

40. **[Practice]** Which statement about a **hydrogen–oxygen fuel cell** is **FALSE**?
    a) It converts chemical energy of fuel directly into electrical energy with $\sim 70\%$ efficiency
    b) Water is the only major reaction product (eco-friendly)
    c) It operates continuously as long as $\text{H}_2$ and $\text{O}_2$ are fed in
    d) It uses aluminium as catalyst and releases $\text{CO}_2$ gas as exhaust

### Answer Key
1. a
2. c
3. d
4. c
5. b
6. c
7. c
8. b
9. b
10. b
11. c
12. c
13. c
14. c
15. d
16. b
17. b
18. b
19. c
20. d
21. c
22. b
23. d
24. b
25. b
26. a
27. b
28. c
29. b
30. c
31. b
32. c
33. d
34. a
35. b
36. b
37. a
38. c
39. b
40. d

### Detailed Explanations
1. **a:** Cold alkaline disproportionation: $\text{Cl}_2 + 2\text{OH}^- \to \text{Cl}^- + \text{ClO}^- + \text{H}_2\text{O}$. Initial: $1\text{ mol Cl}_2$ and $2 \times 2 = 4\text{ mol OH}^-$. Reaction consumes $2\text{ mol OH}^-$, leaving $2\text{ mol OH}^-$ and forming $1\text{ mol Cl}^-$ and $1\text{ mol ClO}^-$. Dividing by $2\text{ L}$ gives $0.5\text{ M}, 0.5\text{ M}, 1\text{ M}$.
2. **c:** Gram equivalents match: $200 \times (x \times 10^{-3}) \times 6 = 750 \times 0.6 \times 1$ (since $\text{Cr}_2\text{O}_7^{2-}$ has $n_f = 6$ and Mohr's salt $\text{Fe}^{2+}$ has $n_f = 1$). So $1.2x = 450 \implies x = 375$.
3. **d:** Acidic reduction of dichromate is $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \to 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$ ($6e^-$). To match $6e^-$, both oxidation halves multiply by $3$: $6\text{I}^- \to 3\text{I}_2 + 6e^-$ ($X = 6$) and $3\text{S}^{2-} \to 3\text{S} + 6e^-$ ($Y = 6$). Hence $X + Y = 12$.
4. **c:** $\text{H}_4\text{P}_2\text{O}_7$: $4 + 2x - 14 = 0 \Rightarrow x = +5$. $\text{H}_4\text{P}_2\text{O}_5$: $4 + 2x - 10 = 0 \Rightarrow x = +3$. $\text{H}_4\text{P}_2\text{O}_6$: $4 + 2x - 12 = 0 \Rightarrow x = +4$.
5. **b:** $\sqrt{c}$ values are $0.2, 0.3, 0.4, 0.5$. Each $+0.1$ step in $\sqrt{c}$ decreases $\Lambda_m$ by $0.4$. Thus slope $= -0.4/0.1 = -4.0 = -A \implies A = 4$.
6. **c:** $\Lambda_m = \frac{1000 \times 5 \times 10^{-5}}{0.0025} = 20\text{ S cm}^2\text{ mol}^{-1}$. $\alpha = 20/400 = 1/20 = 0.05$. $K_a = \frac{c\alpha^2}{1-\alpha} = \frac{2.5\times 10^{-3} \times (1/400)}{19/20} = 6.579 \times 10^{-6} = 65.79 \times 10^{-7} \approx 66 \times 10^{-7}$.
7. **c:** $\kappa = G^*/R = 1.14 / 1500 = 7.6 \times 10^{-4}\text{ S cm}^{-1}$. $\Lambda_m = \frac{1000 \times 7.6 \times 10^{-4}}{0.001} = 760\text{ S cm}^2\text{ mol}^{-1}$.
8. **b:** Same cell means $\kappa_1 R_1 = \kappa_2 R_2 = G^*$. So $\kappa_{\text{HCl}} = \frac{0.14 \times 4.19}{1.03} = 0.5695\text{ S m}^{-1} = 56.95 \times 10^{-2} \approx 57 \times 10^{-2}\text{ S m}^{-1}$.
9. **b:** More positive standard reduction potential = stronger oxidising agent. Order: $\text{BrO}_4^-\ (+1.74) > \text{IO}_4^-\ (+1.65) > \text{ClO}_4^-\ (+1.19)$.
10. **b:** (1) $\text{Pb}^{4+} + 4e^- \to \text{Pb}$, $\Delta G_1^\circ = -4Fn$. (2) $\text{Pb}^{2+} + 2e^- \to \text{Pb}$, $\Delta G_2^\circ = -2Fm$. Oxidation $\text{Pb}^{2+} \to \text{Pb}^{4+} + 2e^-$ equals (2) − (1), so $-2F E^\circ_{\text{Pb}^{2+}/\text{Pb}^{4+}} = -2Fm - (-4Fn) = -2F(m - 2n) \implies E^\circ = m - 2n$, giving $x = 2$.
11. **c:** Dichromate ($+1.33\text{ V}$) spontaneously oxidises any metal whose SRP is lower than $+1.33\text{ V}$: Fe ($-0.04$), Ni ($-0.25$), and Ag ($+0.80$) — total **$3$ metals**. Au ($+1.40 > 1.33$) is not oxidised.
12. **c:** $\Delta G^\circ = -nFE^\circ = -2 \times 96487 \times 4.315 = -832683\text{ J mol}^{-1}$. $\Delta S^\circ = \frac{\Delta H^\circ - \Delta G^\circ}{T} = \frac{-825200 - (-832683)}{298} = \frac{7483}{298} = +25.1\text{ J K}^{-1}\text{ mol}^{-1} \approx +25$.
13. **c:** $E^\circ_{\text{X}^-/\text{MX}/\text{M}} = E^\circ_{\text{M}^+/\text{M}} + 0.059\log_{10} K_{\text{sp}} = 0.79 + 0.059(-10) = 0.79 - 0.59 = 0.20\text{ V} = 200\text{ mV}$.
14. **c:** Net cell reaction: $\text{Ag}(s) + \text{Cl}^- + \text{Fe}^{3+} \to \text{AgCl}(s) + \text{Fe}^{2+}$, so $Q = \frac{[\text{Fe}^{2+}]}{[\text{Fe}^{3+}][\text{Cl}^-]}$. To increase $E_{\text{cell}}$, decrease $Q$: decrease $[\text{Fe}^{2+}]$ (C), increase $[\text{Fe}^{3+}]$ (D), or increase $[\text{Cl}^-]$ (E).
15. **d:** $E = 0 - \frac{0.059}{2}\log_{10}\!\left(\frac{P_{\text{H}_2}}{[\text{H}^+]^2}\right) = 0 \implies P_{\text{H}_2} = [\text{H}^+]^2 = (10^{-7})^2 = 10^{-14}\text{ bar}$.
16. **b:** Flip both oxidation potentials to SRPs: $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = +0.34\text{ V}$, $E^\circ_{\text{Zn}^{2+}/\text{Zn}} = -0.76\text{ V}$, so $E^\circ_{\text{cell}} = 1.10\text{ V}$. $Q = 0.04/0.02 = 2$. $E_{\text{cell}} = 1.10 - \frac{0.059}{2}\log_{10}(2) = 1.10 - 0.0089 = 1.091\text{ V} \approx 109 \times 10^{-2}\text{ V}$.
17. **b:** $\text{pH} = 12 \implies [\text{OH}^-] = 10^{-2}\text{ M}$. Moles of $\text{OH}^-$ produced $= 0.6 \times 10^{-2} = 0.006\text{ mol} = 0.006\text{ F}$ (since $2\text{H}_2\text{O} + 2e^- \to \text{H}_2 + 2\text{OH}^-$). $I = \frac{0.006 \times 96500}{5 \times 60} = \frac{579}{300} = 1.93\text{ A} \approx 2\text{ A}$.
18. **b:** In $\text{AuCl}_4^-$, Au is $+3$ ($n = 3$). Moles of Au $= 1.314/197 = 6.67 \times 10^{-3}\text{ mol}$. Charge $= 3 \times 6.67 \times 10^{-3}\text{ F} = 2.00 \times 10^{-2}\text{ F} \implies x = 2$.
19. **c:** Equivalents of $\text{O}_2 = \frac{5.6}{22.4} \times 4 = 1.0\text{ eq}$. By Faraday's Second Law, mass of Ag $= 1.0 \times (108/1) = 108\text{ g}$.
20. **d:** During charging, $\text{PbSO}_4$ on the anode (negative plate) converts back to $\text{Pb}$ (so A is false), and $\text{PbSO}_4$ on the cathode (positive plate) converts back to $\text{PbO}_2$ (B true). The $\text{PbO}_2$-packed grid is the cathode, not anode (C false). Electrolyte is $\sim 38\%\text{ H}_2\text{SO}_4$ (D true).
21. **c:** $2(+1) + x + 4(-2) = 0 \implies x = +6$.
22. **b:** $\text{NH}_4\text{NO}_3$ contains $\text{NH}_4^+$ ($x + 4 = +1 \implies \text{N} = -3$) and $\text{NO}_3^-$ ($y - 6 = -1 \implies \text{N} = +5$).
23. **d:** In $\text{SO}_4^{2-}$, sulphur is already at its maximum oxidation state ($+6$) and cannot be oxidised further.
24. **b:** Iodine in two different oxidation states ($+5$ in $\text{IO}_3^-$ and $-1$ in $\text{I}^-$) merges into one intermediate state ($0$ in $\text{I}_2$)—classic comproportionation.
25. **b:** In neutral medium, $\text{MnO}_4^- \to \text{MnO}_2$ has $n_f = 3$. Milliequivalents $= 20 \times 0.1 \times 3 = 6\text{ meq}$, which oxidises $6\text{ mmol}$ of $\text{Fe}^{2+}$ ($n_f = 1$).
26. **a:** $\kappa = G^*/R = 0.80 / 400 = 2.0 \times 10^{-3}\text{ S cm}^{-1}$.
27. **b:** $\Lambda_m = \frac{1000 \times 1.4 \times 10^{-3}}{0.01} = 140\text{ S cm}^2\text{ mol}^{-1}$.
28. **c:** $\Lambda_m^\circ(\text{KCl}) = \Lambda_m^\circ(\text{KBr}) + \Lambda_m^\circ(\text{NaCl}) - \Lambda_m^\circ(\text{NaBr}) = 152 + 126 - 128 = 150\text{ S cm}^2\text{ mol}^{-1}$.
29. **b:** $s = \frac{1000 \times 1.4 \times 10^{-6}}{140} = 1.0 \times 10^{-5}\text{ M}$. For $1:1$ salt $\text{AgCl}$, $K_{\text{sp}} = s^2 = 1.0 \times 10^{-10}\text{ M}^2$.
30. **c:** Higher SRP ($-0.14\text{ V}$, Sn) acts as cathode; lower SRP ($-0.44\text{ V}$, Fe) acts as anode. $E^\circ_{\text{cell}} = -0.14 - (-0.44) = +0.30\text{ V}$.
31. **b:** $\Delta G^\circ = -nFE^\circ = -2 \times 96500 \times 0.50 = -96500\text{ J mol}^{-1} = -96.5\text{ kJ mol}^{-1}$.
32. **c:** Weighted average over electron steps: $E^\circ_{\text{Cu}^{2+}/\text{Cu}} = \frac{1(0.15) + 1(0.53)}{2} = \frac{0.68}{2} = +0.34\text{ V}$.
33. **d:** Lowest standard reduction potential ($+0.54\text{ V}$) corresponds to the weakest oxidising agent ($\text{I}_2$).
34. **a:** $n = 2$, $Q = \frac{[\text{Ni}^{2+}]}{[\text{Ag}^+]^2} = \frac{0.1}{(0.01)^2} = 10^3$. $E_{\text{cell}} = 1.05 - \frac{0.06}{2}\log_{10}(10^3) = 1.05 - 0.09 = 0.96\text{ V}$.
35. **b:** Net reaction is $\text{H}_2(10\text{ bar}) \to \text{H}_2(1\text{ bar})$ ($n = 2$, $E^\circ = 0$). $E_{\text{cell}} = -\frac{0.059}{2}\log_{10}(1/10) = +\frac{0.059}{2} = +0.0295\text{ V}$.
36. **b:** $\log_{10} K_{\text{eq}} = \frac{n E^\circ}{0.059} = \frac{2 \times 0.295}{0.059} = 10 \implies K_{\text{eq}} = 10^{10}$.
37. **a:** $E_{\text{O}_2/\text{H}_2\text{O}} = 1.23 - 0.059 \times \text{pH} = 1.23 - 0.59 = +0.64\text{ V}$.
38. **c:** $Q = 9.65 \times 1000 = 9650\text{ C} = 0.1\text{ F}$. With $n = 1$ for $\text{Ag}^+$, mass $= 0.1 \times 108 = 10.8\text{ g}$.
39. **b:** Equivalents of Ag $= 10.8/108 = 0.1\text{ eq}$ = equivalents of Cu. Mass of Cu $= 0.1 \times (63.5/2) = 3.175\text{ g}$.
40. **d:** $\text{H}_2\text{–O}_2$ fuel cells use finely divided **Pt/Pd** catalyst (not aluminium) and emit only pure **water** (zero $\text{CO}_2$).
