# Physics Unit 12 Summary — Unit 12: Current Electricity (Sequence 12 of 20 — Official Unit 12)

Subject: Physics · Unit 12 (P12) · Estimated Recall: 12 min · Weightage: High (278 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 12.1 — Electric Current, Drift Velocity, Mobility & Ohm's Law
Picture a crowded hallway full of students randomly bumping around in every direction at high speed—zero net movement toward the exit!
Average and instantaneous current: $I_{\text{avg}} = \frac{\Delta q}{\Delta t}$, $I(t) = \frac{dq}{dt}$.
Total charge flowing from $t_1$ to $t_2$: $q = \int_{t_1}^{t_2} I(t)\,dt = n e$ (where $n$ is number of electrons).

Topic 12.2 — Resistance, Resistivity, Stretching & Temperature Dependence
Think of pushing water through a garden pipe: a **longer** pipe slows water down ($R \propto L$), a **wider** pipe lets water rush easily ($R \propto 1/A$), and rough mud inside the pipe (**resistivity $\rho$**) depends strictly on the...
$$R = \rho\frac{L}{A} \qquad (\rho \text{ in } \Omega\cdot\text{m})$$
**Resistivity ($\rho$)** is an intensive **material property** depending **only** on the substance and temperature—cutting, stretching, or doubling the length of a wire **NEVER changes $\rho$**!

Topic 12.3 — Resistor Networks, Symmetry, Kirchhoff's Laws & Wheatstone Bridge
Imagine city traffic flowing down roads: at any roundabout, **cars entering per minute equal cars leaving per minute**—that is **Kirchhoff's Current Law (KCL)**, pure conservation of charge!
**Series** (same current $I$): $R_s = R_1 + R_2 + \dots$ (voltage splits directly as $V_i \propto R_i$).
**Parallel** (same voltage $V$): $\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$ (current splits inversely as $I_i \propto 1/R_i$; for two resistors, $I_1 = I\frac{R_2}{R_1 + R_2}$).

Topic 12.4 — Cells, EMF, Internal Resistance & Electrical Power
A brand-new AA battery claims $1.5\text{ V}$ on its wrapper (**EMF, $\mathcal{E}$**), yet connect it to a bright flashlight bulb and the voltage across its metal ends drops slightly—say to $1.3\text{ V}$!
**Discharging** (current leaves $+$ terminal): $I = \frac{\mathcal{E}}{R + r}$, $V = \mathcal{E} - Ir < \mathcal{E}$.
**Charging** (external bigger cell pushes current **into** $+$ terminal): $V = \mathcal{E} + Ir > \mathcal{E}$.

Topic 12.5 — Metre Bridge, Ammeter & Voltmeter Conversion
A **moving-coil galvanometer** is a super-sensitive needle that twitches at just $1\text{ mA}$—hook it directly to a car battery and it fries instantly!
Left gap holds resistance $R_1$, right gap holds $R_2$. Jockey touches wire at distance $l$ (in cm) from left end for zero deflection:
$$\frac{R_1}{R_2} = \frac{l}{100 - l}$$

• Key Formulas & Conditions:
Topic 12.1: **Current & charge:** $I = \frac{dq}{dt}$, $q = \int_{t_1}^{t_2} I\,dt$, $I = \frac{ne}{t}$ ($e = 1.6\times 10^{-19}\text{ C}$).
Topic 12.1: **Drift velocity & mobility:** $v_d = \frac{I}{neA} = \mu E = \frac{eE\tau}{m}$; $\mu = \frac{e\tau}{m}$.
Topic 12.1: **Microscopic Ohm's law:** $J = \sigma E$, $\sigma = ne\mu = \frac{ne^2\tau}{m}$, $\rho = \frac{1}{\sigma} = \frac{1}{ne\mu}$.
Topic 12.1: **Note on non-uniform wire:** Current $I$ stays constant everywhere along a wire in series, so $v_d \propto \frac{1}{A}$ and $E = \rho J \propto \frac{1}{A}$!
Topic 12.2: **Resistance:** $R = \rho\frac{L}{A}$ (SI unit: ohm, $\Omega$).
Topic 12.2: **Stretching (fixed volume):** $R_1/R_2 = (L_1/L_2)^2 = (A_2/A_1)^2 = (r_2/r_1)^4$.
Topic 12.2: **Temperature law:** $R_t = R_0(1 + \alpha\Delta T)$; $\alpha = \frac{R_2 - R_1}{R_1(T_2 - T_1)}$.
Topic 12.2: **Zero-TC series pair:** $R_1\alpha_1 + R_2\alpha_2 = 0$ (e.g., metal + carbon resistor in series!).
Topic 12.3: **Series / Parallel:** $R_s = \sum R_i$; $\frac{1}{R_p} = \sum \frac{1}{R_i}$.
Topic 12.3: **KCL:** $\sum I_{\text{in}} = \sum I_{\text{out}}$. **KVL:** $\sum \Delta V_{\text{loop}} = 0$.
Topic 12.3: **Balanced Wheatstone Bridge:** $\frac{P}{Q} = \frac{R}{S} \implies I_G = 0$, $R_{\text{eq}} = \frac{(P+Q)(R+S)}{P+Q+R+S}$.
Topic 12.3: **Equal-edge shortcuts (each edge $= r$):** Cube body $= \frac{5}{6}r$, face $= \frac{3}{4}r$, edge $= \frac{7}{12}r$; Tetrahedron $= \frac{1}{2}r$; Hexagon + 6 radii (opposite corners) $= \frac{4}{5}r$.

• Common Mistakes / Exam Traps:
Topic 12.1: **Saying electrons drift from high to low potential:** Wrong! Electrons are **negatively** charged, so they drift from **lower potential to higher potential** (opposite to conventional current and $\vec E$).
Topic 12.1: **Converting $\text{mm}^2$ wrongly:** $1\text{ mm}^2 = (10^{-3}\text{ m})^2 = 10^{-6}\text{ m}^2$ (NOT $10^{-3}\text{ m}^2$!).
Topic 12.2: **Saying resistivity doubles when wire length doubles:** Never! Only **resistance** $R$ doubles (or quadruples if stretched); **resistivity** $\rho$ depends purely on material and temperature.
Topic 12.2: **Confusing "cut into $n$ pieces" with "stretched $n$ times":** Cutting into $n$ equal pieces gives $R/n$ each (parallel combination gives **$R/n^2$**). Stretching $n$ times gives **$n^2 R$**!
Topic 12.3: **Forgetting bridge balance is $P/Q = R/S$ (NOT $P/R = S/Q$):** Cross-product rule: **product of opposite arms are equal** ($P\cdot S = Q\cdot R$)!
Topic 12.3: **Leaving a shorted resistor inside $R_{\text{eq}}$:** A wire of zero resistance placed in parallel with resistor $R$ drops $R$'s contribution completely to $0$!
Topic 12.4: **Subtracting internal resistances for opposing cells:** Opposing batteries subtract EMFs ($|\mathcal{E}_1 - \mathcal{E}_2|$), yet internal resistances ALWAYS **add** ($r_1 + r_2$)!
Topic 12.4: **Saying $P_{\max}$ corresponds to $100\%$ efficiency:** At $R = r$, half the power heats up the **inside** of the battery ($I^2 r = I^2 R$), so efficiency is exactly **$50\%$**!

• Quick Shortcuts:
Topic 12.1: **Electron count per second:** $1\text{ A} = 6.25\times 10^{18}\text{ electrons/s}$! (So $0.5\text{ A} = 3.125\times 10^{18} = 31.25\times 10^{17}\text{ electrons/s}$ in one second!)
Topic 12.1: **Fast mobility formula:** $\mu = \frac{I L}{n e A V}$ (no need to compute $R$ and $\rho$ separately unless convenient!).
Topic 12.2: **Bent wire ratio:** Triangle edge $= \frac{2}{9}R$, square edge $= \frac{3}{16}R \implies$ ratio $\frac{R_\Delta}{R_\square} = \frac{2/9}{3/16} = \frac{32}{27}$!
Topic 12.2: **Thermoelectric efficiency note:** To harvest heat into electricity (low heat leak, high current flow), pick a material with **low thermal conductivity and high electrical conductivity**.
Topic 12.3: **Cube memory sequence:** Denominator $12$: **10, 9, 7**! Body $= 10/12 = 5/6$, Face $= 9/12 = 3/4$, Edge $= 7/12$!
Topic 12.3: **Parallel current divider:** For $R_1$ and $R_2$ carrying total $I$, branch current in $R_1$ is $I_1 = I\frac{R_2}{R_1 + R_2}$ (opposite resistor on top!).
Topic 12.4: **Percentage power change from current drop:** $P \propto I^2$. If $I$ drops $20\%$ ($0.8I$), $P' = 0.64P$ $\implies$ **$36\%$ drop**!
Topic 12.4: **Kettle boiling time:** Same water and mains $V \implies t \propto R \propto L$. To boil in $\frac{3}{4}$ the time, cut heater coil length to $\frac{3}{4}$!

• Key Diagrams / Takeaways:
Diagram 12.1 — Electric Current, Drift Velocity, Mobility & Ohm's Law

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr121" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr121b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Electron Drift in a Conductor &amp; Ohmic vs Non-Ohmic V-I Curves</text>
  <!-- Left: Conductor cylinder -->
  <rect x="44" y="88" width="268" height="84" rx="10" fill="#2563EB" fill-opacity="0.08" stroke="currentColor" stroke-width="2"/>
  <text x="36" y="134" text-anchor="end" font-size="11" font-weight="bold" fill="#DC2626">+</text>
  <text x="320" y="134" text-anchor="start" font-size="12" font-weight="bold" fill="#2563EB">-</text>
  <!-- Electric field -->
  <line x1="88" y1="68" x2="268" y2="68" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr121)"/>
  <text x="178" y="60" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">E &amp; Conventional I (High V → Low V)</text>
  <!-- Zig-zag parabolic drift path -->
  <path d="M 272 128 Q 252 104 238 136 Q 222 162 202 120 Q 186 98 166 138 Q 148 158 128 118 Q 112 96 86 130" fill="none" stroke="#B8860B" stroke-width="1.8" stroke-dasharray="4 2"/>
  <circle cx="86" cy="130" r="6" fill="#2563EB"/>
  <text x="86" y="133" text-anchor="middle" font-size="8" font-weight="bold" fill="#FFFFFF">e⁻</text>
  <!-- Drift arrow -->
  <line x1="252" y1="190" x2="104" y2="190" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr121b)"/>
  <text x="178" y="206" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Drift v_d = eEτ / m (Low V → High V)</text>
  <text x="178" y="226" text-anchor="middle" font-size="9" fill="#64748B">I = neAv_d | μ = v_d/E | ρ = 1/(neμ)</text>
  <!-- Divider -->
  <line x1="346" y1="36" x2="346" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: V-I curves -->
  <text x="492" y="46" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">OHMIC vs NON-OHMIC</text>
  <line x1="388" y1="194" x2="388" y2="64" stroke="currentColor" stroke-width="1.5"/>
  <line x1="388" y1="194" x2="604" y2="194" stroke="currentColor" stroke-width="1.5"/>
  <text x="380" y="70" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">I</text>
  <text x="604" y="210" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">V</text>
  <line x1="388" y1="194" x2="578" y2="82" stroke="#0F9D58" stroke-width="2.4"/>
  <text x="530" y="96" font-size="9" font-weight="bold" fill="#0F9D58">Ohmic (slope = 1/R)</text>
  <path d="M 388 194 Q 492 190 546 68" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="556" y="76" font-size="9" font-weight="bold" fill="#DC2626">Diode</text>
  <path d="M 388 194 Q 455 110 594 148" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="3 2"/>
  <text x="580" y="164" text-anchor="end" font-size="8" fill="#2563EB">Bulb (heats up)</text>
  <text x="492" y="226" text-anchor="middle" font-size="9" fill="#64748B">J = σE | Check which axis is V vs I!</text>
</svg>

Diagram 12.2 — Resistance, Resistivity, Stretching & Temperature Dependence

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Wire Stretching (Volume Constant) &amp; Resistivity vs Temperature Curves</text>
  <!-- Left: Stretching -->
  <text x="155" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">CONSTANT VOLUME STRETCH</text>
  <rect x="46" y="76" width="104" height="38" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="2"/>
  <text x="98" y="99" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">L, A, r → R</text>
  <text x="164" y="100" font-size="14" font-weight="bold" fill="#B8860B">⇒</text>
  <rect x="184" y="86" width="118" height="18" rx="3" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="2"/>
  <text x="243" y="79" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">nL, A/n → n²R</text>
  <text x="168" y="142" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">R ∝ L² ∝ 1/A² ∝ 1/r⁴</text>
  <text x="168" y="164" text-anchor="middle" font-size="9" fill="#0F9D58">Double L ⇒ 4R | Halve r ⇒ 16R</text>
  <text x="168" y="186" text-anchor="middle" font-size="9" fill="#64748B">ρ (resistivity) stays UNCHANGED!</text>
  <text x="168" y="212" text-anchor="middle" font-size="9" fill="#B8860B">Polygon bends: Δ=2R/9, □=3R/16, ○=R/4</text>
  <!-- Divider -->
  <line x1="322" y1="36" x2="322" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: rho vs T -->
  <text x="484" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">ρ vs T BEHAVIOUR</text>
  <line x1="366" y1="194" x2="366" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <line x1="366" y1="194" x2="608" y2="194" stroke="currentColor" stroke-width="1.5"/>
  <text x="358" y="68" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">ρ</text>
  <text x="608" y="210" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">T</text>
  <!-- Alloy (flat) -->
  <line x1="366" y1="92" x2="594" y2="86" stroke="#B8860B" stroke-width="2.4"/>
  <text x="530" y="79" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">Alloy (Manganin, α≈0)</text>
  <!-- Metal (rising) -->
  <path d="M 366 184 Q 460 166 594 108" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <text x="546" y="138" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">Metal (α &gt; 0)</text>
  <!-- Semiconductor (falling) -->
  <path d="M 382 108 Q 430 172 594 186" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="515" y="178" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">Semiconductor (α &lt; 0)</text>
  <text x="484" y="227" text-anchor="middle" font-size="9" fill="#64748B">Standard resistors use alloys (flat ρ-T)</text>
</svg>

Diagram 12.3 — Resistor Networks, Symmetry, Kirchhoff's Laws & Wheatstone Bridge

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr123" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Balanced Wheatstone Bridge &amp; High-Yield Symmetry Networks</text>
  <!-- Left: Wheatstone Bridge -->
  <text x="160" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">WHEATSTONE BRIDGE</text>
  <polygon points="56,126 160,64 264,126 160,188" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <line x1="160" y1="64" x2="160" y2="188" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 3"/>
  <circle cx="56" cy="126" r="4" fill="#2563EB"/>
  <circle cx="264" cy="126" r="4" fill="#2563EB"/>
  <circle cx="160" cy="64" r="4" fill="#B8860B"/>
  <circle cx="160" cy="188" r="4" fill="#B8860B"/>
  <text x="44" y="130" text-anchor="end" font-size="10" font-weight="bold" fill="#2563EB">A</text>
  <text x="276" y="130" text-anchor="start" font-size="10" font-weight="bold" fill="#2563EB">C</text>
  <text x="160" y="57" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">B</text>
  <text x="160" y="203" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">D</text>
  <text x="98" y="88" font-size="11" font-weight="bold" fill="currentColor">P</text>
  <text x="218" y="88" font-size="11" font-weight="bold" fill="currentColor">Q</text>
  <text x="98" y="172" font-size="11" font-weight="bold" fill="currentColor">R</text>
  <text x="218" y="172" font-size="11" font-weight="bold" fill="currentColor">S</text>
  <rect x="148" y="114" width="24" height="24" rx="12" fill="#FFFFFF" stroke="#DC2626" stroke-width="1.8"/>
  <text x="160" y="130" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">G</text>
  <text x="160" y="224" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">P/Q = R/S ⇒ V_B = V_D ⇒ I_G = 0</text>
  <!-- Divider -->
  <line x1="312" y1="36" x2="312" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Cube & Tetrahedron Summary -->
  <text x="476" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">SYMMETRY SHORTCUTS (EACH = r)</text>
  <!-- Tetrahedron -->
  <polygon points="360,152 414,72 468,152" fill="none" stroke="#2563EB" stroke-width="2"/>
  <line x1="360" y1="152" x2="414" y2="128" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="468" y1="152" x2="414" y2="128" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="414" y1="72" x2="414" y2="128" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4 3"/>
  <text x="352" y="158" text-anchor="end" font-size="9" font-weight="bold" fill="currentColor">A</text>
  <text x="476" y="158" text-anchor="start" font-size="9" font-weight="bold" fill="currentColor">B</text>
  <text x="414" y="176" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">Tetrahedron (6 edges):</text>
  <text x="414" y="191" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">R_AB = r / 2</text>
  <!-- Cube shortcuts box -->
  <rect x="492" y="66" width="132" height="128" rx="6" fill="none" stroke="#B8860B" stroke-width="1.6"/>
  <text x="558" y="88" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">12-Edge Cube:</text>
  <text x="558" y="112" text-anchor="middle" font-size="10" fill="currentColor">Body diag = 5r / 6</text>
  <text x="558" y="134" text-anchor="middle" font-size="10" fill="currentColor">Face diag = 3r / 4</text>
  <text x="558" y="156" text-anchor="middle" font-size="10" fill="currentColor">One edge = 7r / 12</text>
  <text x="558" y="180" text-anchor="middle" font-size="9" fill="#0F9D58">Hex+6 radii = 4r/5</text>
  <text x="476" y="224" text-anchor="middle" font-size="9" fill="#64748B">KCL: Charge conserved | KVL: Energy conserved</text>
</svg>

Diagram 12.4 — Cells, EMF, Internal Resistance & Electrical Power

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr124" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Cell Terminal Voltage, Maximum Power Transfer &amp; Appliance Rules</text>
  <!-- Left: Real Cell Circuit -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">REAL CELL (ε, r) &amp; LOAD R</text>
  <rect x="44" y="64" width="132" height="62" rx="6" fill="none" stroke="#B8860B" stroke-width="1.6" stroke-dasharray="4 3"/>
  <!-- Battery symbol -->
  <line x1="78" y1="80" x2="78" y2="112" stroke="currentColor" stroke-width="2.5"/>
  <line x1="90" y1="88" x2="90" y2="104" stroke="currentColor" stroke-width="3.5"/>
  <text x="84" y="76" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">ε</text>
  <!-- Internal r -->
  <line x1="90" y1="96" x2="112" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <polyline points="112,96 116,88 122,104 128,88 134,104 140,96" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="126" y="82" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">r</text>
  <line x1="140" y1="96" x2="252" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <line x1="78" y1="96" x2="36" y2="96" stroke="currentColor" stroke-width="1.8"/>
  <line x1="36" y1="96" x2="36" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <line x1="252" y1="96" x2="252" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <line x1="36" y1="178" x2="114" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <polyline points="114,178 120,168 128,188 136,168 144,188 152,168 160,178" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <text x="137" y="200" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Load R</text>
  <line x1="160" y1="178" x2="252" y2="178" stroke="currentColor" stroke-width="1.8"/>
  <line x1="200" y1="96" x2="232" y2="96" stroke="#DC2626" stroke-width="2" marker-end="url(#arr124)"/>
  <text x="216" y="87" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">I</text>
  <text x="148" y="220" text-anchor="middle" font-size="9" fill="#0F9D58">Discharge: V = ε - Ir | Charge: V = ε + Ir</text>
  <text x="148" y="233" text-anchor="middle" font-size="8" fill="#64748B">Equal I_series = I_parallel when R = r</text>
  <!-- Divider -->
  <line x1="290" y1="36" x2="290" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: P vs R graph -->
  <text x="466" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">MAX POWER TRANSFER (P vs R)</text>
  <line x1="326" y1="192" x2="326" y2="58" stroke="currentColor" stroke-width="1.5"/>
  <line x1="326" y1="192" x2="612" y2="192" stroke="currentColor" stroke-width="1.5"/>
  <text x="318" y="64" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">P</text>
  <text x="612" y="208" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">R</text>
  <path d="M 326 192 Q 368 62 424 72 Q 496 86 604 166" fill="none" stroke="#0F9D58" stroke-width="2.6"/>
  <line x1="418" y1="71" x2="418" y2="192" stroke="#DC2626" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="418" cy="71" r="4" fill="#DC2626"/>
  <text x="418" y="208" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">R = r</text>
  <text x="432" y="65" font-size="9" font-weight="bold" fill="#DC2626">P_max = ε² / 4r (η = 50%)</text>
  <text x="468" y="227" text-anchor="middle" font-size="9" fill="#64748B">Series bulbs: 1/P_s = Σ(1/P_i) | Parallel: P_p = ΣP_i</text>
</svg>

Diagram 12.5 — Metre Bridge, Ammeter & Voltmeter Conversion

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Metre Bridge Balance &amp; Galvanometer Conversions (Ammeter / Voltmeter)</text>
  <!-- Left: Metre Bridge -->
  <text x="152" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">METRE BRIDGE (100 cm)</text>
  <!-- Gaps -->
  <line x1="42" y1="88" x2="72" y2="88" stroke="currentColor" stroke-width="2.5"/>
  <rect x="72" y="76" width="52" height="24" rx="3" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="98" y="92" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">R₁</text>
  <line x1="124" y1="88" x2="180" y2="88" stroke="currentColor" stroke-width="2.5"/>
  <rect x="180" y="76" width="52" height="24" rx="3" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="206" y="92" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">R₂</text>
  <line x1="232" y1="88" x2="262" y2="88" stroke="currentColor" stroke-width="2.5"/>
  <line x1="42" y1="88" x2="42" y2="162" stroke="currentColor" stroke-width="2"/>
  <line x1="262" y1="88" x2="262" y2="162" stroke="currentColor" stroke-width="2"/>
  <!-- Galvanometer down to jockey -->
  <line x1="152" y1="88" x2="152" y2="112" stroke="currentColor" stroke-width="1.6"/>
  <circle cx="152" cy="126" r="14" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="152" y="130" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">G</text>
  <line x1="152" y1="140" x2="132" y2="162" stroke="#DC2626" stroke-width="1.8"/>
  <!-- 100 cm wire -->
  <line x1="42" y1="162" x2="262" y2="162" stroke="#B8860B" stroke-width="3.5"/>
  <text x="86" y="180" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">l cm</text>
  <text x="196" y="180" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">(100 - l) cm</text>
  <text x="152" y="208" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">R₁ / R₂ = l / (100 - l)</text>
  <text x="152" y="226" text-anchor="middle" font-size="8" fill="#64748B">Wire thickness / r cancels out!</text>
  <!-- Divider -->
  <line x1="292" y1="36" x2="292" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Middle: Ammeter -->
  <text x="386" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">AMMETER (IN SERIES)</text>
  <line x1="308" y1="108" x2="342" y2="108" stroke="currentColor" stroke-width="2"/>
  <line x1="342" y1="108" x2="342" y2="82" stroke="currentColor" stroke-width="1.8"/>
  <line x1="342" y1="108" x2="342" y2="146" stroke="currentColor" stroke-width="1.8"/>
  <line x1="342" y1="82" x2="430" y2="82" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="386" cy="82" r="14" fill="#FFFFFF" stroke="#2563EB" stroke-width="2"/>
  <text x="386" y="86" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">G</text>
  <line x1="342" y1="146" x2="430" y2="146" stroke="currentColor" stroke-width="1.8"/>
  <rect x="366" y="136" width="40" height="20" rx="3" fill="#FFFFFF" stroke="#0F9D58" stroke-width="2"/>
  <text x="386" y="150" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">S (low)</text>
  <line x1="430" y1="82" x2="430" y2="146" stroke="currentColor" stroke-width="1.8"/>
  <line x1="430" y1="108" x2="462" y2="108" stroke="currentColor" stroke-width="2"/>
  <text x="386" y="188" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">S = I_g G / (I - I_g)</text>
  <text x="386" y="206" text-anchor="middle" font-size="9" fill="currentColor">R_A = G S / (G + S) = G / n</text>
  <text x="386" y="226" text-anchor="middle" font-size="8" fill="#64748B">Ideal R_A = 0</text>
  <!-- Divider 2 -->
  <line x1="476" y1="36" x2="476" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Voltmeter -->
  <text x="558" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">VOLTMETER (PARALLEL)</text>
  <line x1="490" y1="112" x2="516" y2="112" stroke="currentColor" stroke-width="2"/>
  <circle cx="530" cy="112" r="14" fill="none" stroke="#2563EB" stroke-width="2"/>
  <text x="530" y="116" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">G</text>
  <line x1="544" y1="112" x2="558" y2="112" stroke="currentColor" stroke-width="2"/>
  <rect x="558" y="102" width="46" height="20" rx="3" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="581" y="116" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">R_s (hi)</text>
  <line x1="604" y1="112" x2="628" y2="112" stroke="currentColor" stroke-width="2"/>
  <text x="558" y="188" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">R_s = (V / I_g) - G</text>
  <text x="558" y="206" text-anchor="middle" font-size="9" fill="currentColor">R_V = G + R_s</text>
  <text x="558" y="226" text-anchor="middle" font-size="8" fill="#64748B">Ideal R_V = ∞</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
