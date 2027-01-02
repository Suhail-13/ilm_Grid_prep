# Physics Unit 08 Summary — Unit 08: Thermodynamics (Sequence 09 of 20 — Official Unit 08)

Subject: Physics · Unit 08 (P08) · Estimated Recall: 12 min · Weightage: Medium (130 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 8.1 — Thermal Equilibrium, Zeroth Law & Thermodynamic State Variables
Imagine placing a hot cup of tea on a study table inside a room at $25^\circ\text{C}$. After thirty minutes, the tea stops cooling and matches the room temperature—the tea and room air are now in **thermal equilibrium**. Now imagine two...
The **system** is the quantity of matter we study (for example, gas inside a cylinder). Everything outside it is the **surroundings**.
**Diathermal (conducting) walls** allow heat flow between two systems so they reach thermal equilibrium.

Topic 8.2 — First Law of Thermodynamics, Work & Cyclic $P$-$V$ Processes
Think of a bicycle pump or a gas cylinder with a movable lid (piston). Suppose you heat the gas on a stove by giving it $100\text{ J}$ of thermal energy ($Q = +100\text{ J}$). Where can that energy go? Part of it speeds up the gas...
$Q > 0$: heat **added to** (absorbed by) the system; $Q < 0$: heat **rejected by** the system.
$W > 0$: work **done by** the system (expansion, $dV > 0$); $W < 0$: work **done on** the system (compression, $dV < 0$).

Topic 8.3 — Isobaric, Isochoric & Isothermal Processes
Three simple thermodynamic processes govern most textbook machines:
Gas law: $\frac{P}{T} = \text{const}$ (Gay-Lussac's law; $P$-$T$ graph is a straight line passing through origin $0\text{ K}$).
Work done: $dV = 0 \implies W = 0$.

Topic 8.4 — Adiabatic & Polytropic Processes
Pump up a bicycle tire rapidly for thirty seconds and touch the bottom of the metal pump—it feels noticeably **hot**!
Occurs when walls are **thermally insulated** OR the process is **sudden** (too fast for heat transfer).
Molar heat capacity in an adiabatic process is $C = \frac{Q}{n\Delta T} = 0$ (since $Q = 0$ while $\Delta T \neq 0$).

Topic 8.5 — Second Law, Heat Engines, Carnot Cycle, Refrigerators & Entropy
Heat naturally flows from a hot cup of coffee to a cooler room—never by itself from the cool room into the coffee to boil it!
**Reversible process:** Infinitely slow (quasi-static) process with zero friction, zero viscosity, and zero finite temperature jumps—both system and surroundings can return to their exact initial states without leaving any trace.
**Irreversible process:** All real natural processes (friction, free expansion, heat flow across a finite $\Delta T$, combustion, mixing of gases).

• Key Formulas & Conditions:
Topic 8.1: **Ideal gas law:** $PV = nRT = \frac{m}{M}RT$, where $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1} \approx 2\text{ cal mol}^{-1}\text{ K}^{-1}$, and $T$ is strictly in **kelvin**.
Topic 8.1: **Combined gas law (constant $n$):** $\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$ (valid for any consistent pressure and volume units, e.g., atm and $\text{cm}^3$, provided $T$ is in kelvin).
Topic 8.1: **Connected vessels (mole conservation):** $\frac{P_1 V_1}{T_1} + \frac{P_2 V_2}{T_2} = \frac{P_f(V_1 + V_2)}{T_f}$ (same gas, rigid vessels).
Topic 8.1: **Density form:** $\rho = \frac{PM}{RT}$, valid for ideal gas of molar mass $M$.
Topic 8.2: **First Law (Physics convention):** $Q = \Delta U + W$, where $W$ is work done **by** the system. (Chemistry uses $W_{\text{by}} = -W_{\text{on}}$ so $\Delta U = q + w$—never mix the two!)
Topic 8.2: **Power form:** $\frac{dQ}{dt} = \frac{dU}{dt} + \frac{dW}{dt}$.
Topic 8.2: **Work done by system:** $W = \int_{V_1}^{V_2} P\,dV$ (quasi-static process only).
Topic 8.2: **Cyclic process:** $\Delta U_{\text{cycle}} = 0 \implies Q_{\text{net}} = W_{\text{net}} = \oint P\,dV$.
Topic 8.3: **Isochoric ($V = \text{const}$):** $W = 0$, $Q = \Delta U = nC_V\Delta T$, $P/T = \text{const}$, $C = C_V$.
Topic 8.3: **Isobaric ($P = \text{const}$):** $W = P\Delta V = nR\Delta T$, $\Delta U = nC_V\Delta T$, $Q = nC_P\Delta T$, $V/T = \text{const}$, $C = C_P$.
Topic 8.3: **Isothermal ($T = \text{const}$):** $\Delta U = 0$, $Q = W = nRT\ln(V_2/V_1) = nRT\ln(P_1/P_2)$, $PV = \text{const}$, $C = \infty$.
Topic 8.3: **Isobaric ratios:** $\frac{Q}{\Delta U} = \gamma$, $\frac{W}{Q} = 1 - \frac{1}{\gamma} = \frac{2}{f+2}$, $\frac{\Delta U}{Q} = \frac{1}{\gamma} = \frac{f}{f+2}$.

• Common Mistakes / Exam Traps:
Topic 8.1: **Using Celsius in $PV = nRT$:** Substituting $27^\circ\text{C}$ instead of $300\text{ K}$ or $77^\circ\text{C}$ instead of $350\text{ K}$ destroys ratios completely.
Topic 8.1: **Calling Heat ($Q$) or Work ($W$) a state function:** $Q$ and $W$ are **path functions** (energy in transit), NOT state variables—you cannot talk about "heat contained in a gas."
Topic 8.2: **Mixing Physics and Chemistry signs:** In JEE Physics, $W = +P\Delta V$ (expansion positive), so $\Delta U = Q - W$. Read carefully whether a problem asks for "work done **by** the gas" or "work done **on** the gas."
Topic 8.2: **Assuming adding heat MUST raise temperature:** False! In isothermal expansion ($Q = W, \Delta T = 0$) or phase change (boiling water at $100^\circ\text{C}$), heat enters with zero temperature rise.
Topic 8.3: **Using $C_P$ instead of $C_V$ for $\Delta U$ in an isobaric process:** Even when pressure is constant, $\Delta U$ is **always** $nC_V\Delta T$ (never $nC_P\Delta T$). The extra $nR\Delta T$ is the work $W$!
Topic 8.3: **Forgetting $C_V = C_P - R$:** When a problem gives $C_P = 7\text{ cal/mol}\cdot^\circ\text{C}$ and $R = 2$, subtract $R$ immediately to get $C_V = 5$.
Topic 8.4: **Sign error in adiabatic work:** Expansion cools the gas ($T_f < T_i$), so $W_{\text{by}} = \frac{nR(T_i - T_f)}{\gamma - 1} > 0$, while $\Delta U = -W_{\text{by}} < 0$. Never flip $T_i - T_f$ and $T_f - T_i$!
Topic 8.4: **Saying "adiabatic means $P$ drops slower":** Actually $P$ drops **faster** with volume ($|dP/dV|$ is $\gamma$ times larger), so for a given $\Delta P$, volume drops **less** rapidly in adiabatic than in isothermal!

• Quick Shortcuts:
Topic 8.1: **Direct room internal energy:** $U = \frac{5}{2} P V$. For $P = 1\text{ atm} \approx 10^5\text{ Pa}$, simply multiply volume in $\text{m}^3$ by $2.5 \times 10^5\text{ J}$.
Topic 8.1: **Fixed-volume percentage jump:** If heating by $\Delta T$ increases pressure by $p\%$, then $T_i = \frac{100 \Delta T}{p}$ (directly in kelvin!).
Topic 8.2: **Unit product cheat sheet:** $\text{kPa} \times \text{L} = 10^3 \times 10^{-3} = 1\text{ J}$! Similarly, $\text{atm} \times \text{L} \approx 101.3\text{ J}$ and $\text{kPa} \times \text{cm}^3 = 10^{-3}\text{ J}$.
Topic 8.2: **Quick loop sign:** Trace the upper path first—if the upper path moves **right** (higher $P$ while expanding), the loop is clockwise and $W_{\text{net}} > 0$.
Topic 8.3: Monoatomic: $5 : 3 : 2$ (e.g., if $W = 100\text{ J}$, $\Delta U = 150\text{ J}$, $Q = 250\text{ J}$ instantly!).
Topic 8.3: Diatomic: $7 : 5 : 2$ (if $W = 100\text{ J}$, $\Delta U = 250\text{ J}$, $Q = 350\text{ J}$ instantly!).
Topic 8.4: **Matching $P \propto T^m$ to $\gamma$:** Rewrite $P T^{-m} = \text{const}$ and compare with $P T^{-\frac{\gamma}{\gamma-1}} = \text{const}$.
Topic 8.4: **Adiabatic vs isothermal final pressure ratio (same compression $V \to V/k$):** $\frac{P_{\text{adia}}}{P_{\text{iso}}} = k^{\gamma - 1}$ directly! (Example: monoatomic $\gamma = 5/3$, $k = 8 \implies 8^{2/3} = 4$.)

• Key Diagrams / Takeaways:
Diagram 8.1 — Thermal Equilibrium, Zeroth Law & Thermodynamic State Variables

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr81" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Zeroth Law &amp; Extensive vs Intensive Partition</text>
  <!-- Left: Zeroth Law -->
  <rect x="24" y="42" width="110" height="58" rx="6" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="79" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">System A</text>
  <text x="79" y="86" text-anchor="middle" font-size="10" fill="currentColor">T_A = T_C</text>
  <rect x="134" y="42" width="22" height="58" fill="#B8860B" fill-opacity="0.25" stroke="#B8860B" stroke-width="1.5"/>
  <text x="145" y="114" text-anchor="middle" font-size="9" fill="#B8860B">Adiabatic</text>
  <rect x="156" y="42" width="110" height="58" rx="6" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="211" y="68" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">System B</text>
  <text x="211" y="86" text-anchor="middle" font-size="10" fill="currentColor">T_B = T_C</text>
  <line x1="24" y1="100" x2="266" y2="100" stroke="#0F9D58" stroke-width="3"/>
  <text x="145" y="128" text-anchor="middle" font-size="9" fill="#0F9D58">Diathermal (conducting) wall</text>
  <rect x="65" y="132" width="160" height="52" rx="6" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="145" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">System C (Thermometer)</text>
  <text x="145" y="173" text-anchor="middle" font-size="10" fill="currentColor">T_A = T_B (No heat flow)</text>
  <text x="145" y="210" text-anchor="middle" font-size="10" fill="#64748B">Equilibrium with C implies A eq. B</text>
  <!-- Divider -->
  <line x1="305" y1="38" x2="305" y2="225" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Partition Box -->
  <text x="472" y="50" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Split a Uniform Gas Box in Half</text>
  <rect x="336" y="66" width="272" height="72" rx="6" fill="none" stroke="#B8860B" stroke-width="2"/>
  <line x1="472" y1="66" x2="472" y2="138" stroke="#2563EB" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="404" y="96" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">m/2, V/2, U/2</text>
  <text x="404" y="116" text-anchor="middle" font-size="11" fill="#0F9D58">P, T, ρ unchanged</text>
  <text x="540" y="96" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">m/2, V/2, U/2</text>
  <text x="540" y="116" text-anchor="middle" font-size="11" fill="#0F9D58">P, T, ρ unchanged</text>
  <line x1="395" y1="146" x2="395" y2="168" stroke="#2563EB" stroke-width="1.5" marker-end="url(#arr81)"/>
  <line x1="549" y1="146" x2="549" y2="168" stroke="#2563EB" stroke-width="1.5" marker-end="url(#arr81)"/>
  <rect x="332" y="174" width="132" height="46" rx="5" fill="none" stroke="#DC2626" stroke-width="1.5"/>
  <text x="398" y="193" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">EXTENSIVE (halved)</text>
  <text x="398" y="209" text-anchor="middle" font-size="10" fill="currentColor">m, V, n, U, S, C</text>
  <rect x="480" y="174" width="134" height="46" rx="5" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="547" y="193" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">INTENSIVE (same)</text>
  <text x="547" y="209" text-anchor="middle" font-size="10" fill="currentColor">P, T, ρ, c, C_m</text>
</svg>

Diagram 8.2 — First Law of Thermodynamics, Work & Cyclic $P$-$V$ Processes

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr82" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr82g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
    <marker id="arr82r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">First Law Energy Flow &amp; Cyclic P-V Sign Rule</text>
  <!-- Left: Energy Balance -->
  <rect x="78" y="88" width="128" height="68" rx="8" fill="none" stroke="#B8860B" stroke-width="2.5"/>
  <text x="142" y="116" text-anchor="middle" font-size="12" font-weight="bold" fill="#B8860B">Gas System</text>
  <text x="142" y="136" text-anchor="middle" font-size="11" fill="currentColor">ΔU = Q - W</text>
  <line x1="16" y1="122" x2="74" y2="122" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arr82r)"/>
  <text x="45" y="110" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Q (+ in)</text>
  <line x1="208" y1="122" x2="268" y2="122" stroke="#0F9D58" stroke-width="2.5" marker-end="url(#arr82g)"/>
  <text x="238" y="110" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">W (+ by)</text>
  <text x="142" y="182" text-anchor="middle" font-size="10" fill="#64748B">Q = ΔU + W (or dQ/dt = dU/dt + dW/dt)</text>
  <text x="142" y="200" text-anchor="middle" font-size="10" fill="#2563EB">Closed cycle: ΔU = 0 ⇒ Q_net = W_net</text>
  <!-- Divider -->
  <line x1="292" y1="36" x2="292" y2="225" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Two Cyclic Diagrams -->
  <!-- Clockwise -->
  <line x1="322" y1="196" x2="322" y2="48" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr82)"/>
  <line x1="322" y1="196" x2="462" y2="196" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr82)"/>
  <text x="312" y="54" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="462" y="212" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <ellipse cx="390" cy="122" rx="46" ry="40" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="2.2"/>
  <path d="M 380 82 L 398 82" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr82g)"/>
  <path d="M 400 162 L 382 162" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr82g)"/>
  <text x="390" y="118" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Clockwise</text>
  <text x="390" y="133" text-anchor="middle" font-size="10" fill="currentColor">W_net &gt; 0</text>
  <text x="390" y="218" text-anchor="middle" font-size="10" fill="#0F9D58">Area = +πab</text>
  <!-- Anticlockwise -->
  <line x1="490" y1="196" x2="490" y2="48" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr82)"/>
  <line x1="490" y1="196" x2="626" y2="196" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr82)"/>
  <text x="480" y="54" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="626" y="212" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <polygon points="520,164 520,76 604,164" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="2.2"/>
  <line x1="520" y1="130" x2="520" y2="112" stroke="#DC2626" stroke-width="2" marker-start="url(#arr82r)"/>
  <line x1="556" y1="164" x2="574" y2="164" stroke="#DC2626" stroke-width="2" marker-end="url(#arr82r)"/>
  <text x="556" y="140" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">CCW</text>
  <text x="556" y="153" text-anchor="middle" font-size="10" fill="currentColor">W_net &lt; 0</text>
  <text x="558" y="218" text-anchor="middle" font-size="10" fill="#DC2626">Area = -½ΔPΔV</text>
</svg>

Diagram 8.3 — Isobaric, Isochoric & Isothermal Processes

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr83" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr83b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Isobaric, Isochoric &amp; Isothermal Paths (P-V) and V-T Isobars</text>
  <!-- Left: P-V plot -->
  <line x1="60" y1="205" x2="60" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr83)"/>
  <line x1="60" y1="205" x2="295" y2="205" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr83)"/>
  <text x="48" y="48" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="295" y="222" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <!-- Starting point -->
  <circle cx="110" cy="95" r="4.5" fill="#B8860B"/>
  <text x="101" y="88" text-anchor="end" font-size="10" fill="#B8860B">A(P₀,V₀)</text>
  <!-- Isobaric horizontal -->
  <line x1="114" y1="95" x2="248" y2="95" stroke="#0F9D58" stroke-width="2.5"/>
  <polygon points="248,95 238,90 238,100" fill="#0F9D58"/>
  <text x="186" y="84" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Isobaric (P=const, W=PΔV)</text>
  <!-- Isothermal hyperbola -->
  <path d="M 112 97 Q 158 152 248 168" fill="none" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr83b)"/>
  <text x="215" y="152" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Isothermal</text>
  <text x="215" y="164" text-anchor="middle" font-size="9" fill="#2563EB">PV=const, ΔU=0</text>
  <!-- Isochoric vertical -->
  <line x1="110" y1="99" x2="110" y2="184" stroke="#DC2626" stroke-width="2.5"/>
  <polygon points="110,188 105,178 115,178" fill="#DC2626"/>
  <text x="118" y="176" text-anchor="start" font-size="10" font-weight="bold" fill="#DC2626">Isochoric (W=0)</text>
  <!-- Divider -->
  <line x1="330" y1="36" x2="330" y2="225" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: V-T plot for two isobars -->
  <line x1="378" y1="205" x2="378" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr83)"/>
  <line x1="378" y1="205" x2="610" y2="205" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr83)"/>
  <text x="366" y="48" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <text x="610" y="222" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">T (K)</text>
  <line x1="378" y1="205" x2="548" y2="56" stroke="#2563EB" stroke-width="2.3"/>
  <line x1="378" y1="205" x2="588" y2="118" stroke="#0F9D58" stroke-width="2.3"/>
  <text x="530" y="54" text-anchor="end" font-size="11" font-weight="bold" fill="#2563EB">P₂ (lower P)</text>
  <text x="594" y="114" text-anchor="end" font-size="11" font-weight="bold" fill="#0F9D58">P₁ (higher P)</text>
  <text x="498" y="176" text-anchor="middle" font-size="10" fill="#B8860B">Slope = nR/P ⇒ P₁ &gt; P₂</text>
  <text x="494" y="191" text-anchor="middle" font-size="9" fill="#64748B">(Steeper V-T line = lower pressure)</text>
</svg>

Diagram 8.4 — Adiabatic & Polytropic Processes

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr84" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr84r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr84b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Adiabatic vs Isothermal Curves on a P-V Diagram (Same Start Point A)</text>
  <!-- Axes -->
  <line x1="65" y1="205" x2="65" y2="42" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr84)"/>
  <line x1="65" y1="205" x2="365" y2="205" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr84)"/>
  <text x="53" y="48" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="365" y="222" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">V</text>
  <!-- Starting Point A -->
  <circle cx="170" cy="112" r="4.5" fill="#B8860B"/>
  <text x="178" y="106" text-anchor="start" font-size="10" font-weight="bold" fill="#B8860B">A (P₀, V₀)</text>
  <!-- Compression region (left of A): Adiabatic is HIGHER -->
  <path d="M 96 52 Q 125 90 170 112 Q 245 148 338 164" fill="none" stroke="#2563EB" stroke-width="2.4" marker-end="url(#arr84b)"/>
  <path d="M 118 44 Q 140 86 170 112 Q 225 162 325 190" fill="none" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arr84r)"/>
  <text x="108" y="88" text-anchor="middle" font-size="9" fill="#2563EB">Iso lower</text>
  <text x="148" y="54" text-anchor="start" font-size="9" font-weight="bold" fill="#DC2626">Adia higher</text>
  <text x="275" y="140" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Isothermal (PV = c)</text>
  <text x="275" y="182" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">Adiabatic (PVᵞ = c)</text>
  <line x1="170" y1="116" x2="170" y2="205" stroke="#64748B" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="170" y="218" text-anchor="middle" font-size="9" fill="#64748B">V₀</text>
  <!-- Right summary card -->
  <line x1="388" y1="40" x2="388" y2="225" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="512" y="56" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">Key Adiabatic Comparisons</text>
  <text x="404" y="80" font-size="10" fill="#DC2626">Slope ratio: (dP/dV)_adia = γ (dP/dV)_iso</text>
  <text x="404" y="102" font-size="10" fill="currentColor">Expansion (V &gt; V₀): W_iso &gt; W_adia</text>
  <text x="404" y="122" font-size="10" fill="currentColor">Compression (V &lt; V₀): P_adia &gt; P_iso</text>
  <text x="404" y="142" font-size="10" fill="#0F9D58">Ratio: P_adia / P_iso = (V₀ / V)^(γ-1)</text>
  <text x="404" y="168" font-size="10" fill="#B8860B">Polytropic PVˣ = c:</text>
  <text x="404" y="186" font-size="10" fill="currentColor">W = (P₁V₁ - P₂V₂) / (x - 1)</text>
  <text x="404" y="204" font-size="10" fill="currentColor">C = C_V + R / (1 - x)</text>
  <text x="404" y="222" font-size="9" fill="#64748B">Free expansion: Q=0, W=0, ΔU=0 (irrev.)</text>
</svg>

Diagram 8.5 — Second Law, Heat Engines, Carnot Cycle, Refrigerators & Entropy

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr85r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr85b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr85g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Heat Engine vs Refrigerator Schematic (Source T_H &amp; Sink T_C)</text>
  <!-- Left: Heat Engine -->
  <text x="155" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">HEAT ENGINE (η = 1 - Q_C/Q_H)</text>
  <rect x="75" y="50" width="160" height="32" rx="4" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="155" y="70" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Hot Source (T_H)</text>
  <line x1="155" y1="82" x2="155" y2="108" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr85r)"/>
  <text x="145" y="99" text-anchor="end" font-size="10" fill="#DC2626">Q_H</text>
  <circle cx="155" cy="133" r="24" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="155" y="137" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">E</text>
  <line x1="179" y1="133" x2="250" y2="133" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr85g)"/>
  <text x="220" y="124" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">W = Q_H - Q_C</text>
  <line x1="155" y1="157" x2="155" y2="184" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr85b)"/>
  <text x="145" y="174" text-anchor="end" font-size="10" fill="#2563EB">Q_C</text>
  <rect x="75" y="186" width="160" height="32" rx="4" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="155" y="206" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563EB">Cold Sink (T_C)</text>
  <text x="155" y="234" text-anchor="middle" font-size="9" fill="#64748B">Carnot max: η = 1 - T_C / T_H</text>
  <!-- Divider -->
  <line x1="320" y1="36" x2="320" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Refrigerator -->
  <text x="485" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">REFRIGERATOR (COP = Q_C/W)</text>
  <rect x="405" y="50" width="160" height="32" rx="4" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="485" y="70" text-anchor="middle" font-size="11" font-weight="bold" fill="#DC2626">Warm Room (T_H)</text>
  <line x1="485" y1="108" x2="485" y2="83" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr85r)"/>
  <text x="475" y="99" text-anchor="end" font-size="10" fill="#DC2626">Q_H</text>
  <circle cx="485" cy="133" r="24" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="485" y="137" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">R</text>
  <line x1="576" y1="133" x2="510" y2="133" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arr85g)"/>
  <text x="546" y="124" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">W (input)</text>
  <line x1="485" y1="186" x2="485" y2="158" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr85b)"/>
  <text x="475" y="174" text-anchor="end" font-size="10" fill="#2563EB">Q_C</text>
  <rect x="405" y="186" width="160" height="32" rx="4" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="485" y="206" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563EB">Cold Space (T_C)</text>
  <text x="485" y="234" text-anchor="middle" font-size="9" fill="#64748B">Carnot max: β = T_C / (T_H - T_C)</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
