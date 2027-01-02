# Physics Unit 19 Summary — Unit 19: Electronic Devices (Sequence 19 of 20 — Official Unit 19)

Subject: Physics · Unit 19 (P19) · Estimated Recall: 10 min · Weightage: Medium (158 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 19.1 — Energy Bands, Intrinsic & Extrinsic Semiconductors
Picture an apartment building where electrons live on two floors: the **valence band** (ground floor, tightly held in chemical bonds) and the **conduction band** (upper floor, free to wander and carry electric current).
**Metals:** $E_g = 0$ (valence & conduction bands overlap); resistivity $\rho$ **increases** with temperature $T$.
**Semiconductors:** $0 < E_g < 3\ \text{eV}$ (Si: $1.1\ \text{eV}$, Ge: $0.7\ \text{eV}$, GaAs: $1.42\ \text{eV}$); resistivity $\rho$ **decreases exponentially** with rising $T$!

Topic 19.2 — $p$-$n$ Junction Diode, Depletion Layer, Biasing & $I$-$V$ Characteristics
A $p$-$n$ junction diode is electricity's **one-way check valve**! Join a $p$-type block (rich in holes) smoothly to an $n$-type block (rich in electrons). Instantly, a few electrons drift across to fill nearby holes, leaving behind a tiny...
**Diffusion current:** Driven by concentration gradient—majority holes diffuse from $p \to n$, majority electrons from $n \to p$ (**conventional diffusion current flows $p \to n$**!).
**Depletion region:** Contains immobile **positive donor ions** on the $n$-side and **negative acceptor ions** on the $p$-side (zero mobile charge carriers inside!).

Topic 19.3 — Half-Wave & Full-Wave Rectifiers, Filters & Special Diodes (LED, Photodiode, Solar Cell)
Wall sockets deliver **alternating current (AC)** that flips back and forth $50$ times every second—useless for charging a phone battery, which needs steady one-way **DC**!
**Half-wave rectifier (1 diode):** Conducts only during positive half-cycles (blocks negative half-cycles). Output ripple frequency equals input frequency ($f_{\text{out}} = f_{\text{in}}$).
**Full-wave rectifier (2 diodes + centre-tapped transformer, or 4-diode bridge):** Both positive and negative half-cycles pass in the **same direction** through load $R_L$.

Topic 19.4 — Zener Diode, Breakdown Characteristics & Voltage Regulator Circuits
Imagine a delicate laptop motherboard that expects **exactly $5\ \text{V}$**—yet your cheap power brick fluctuates wildly between $8\ \text{V}$ and $25\ \text{V}$!
**Zener diode:** **Heavily doped** $p$-$n$ junction designed specifically to operate safely in **reverse breakdown**!
Beyond $V_Z$, the voltage across the Zener stays **razor-constant at $V_Z$** over a wide range of reverse currents!

Topic 19.5 — Digital Logic Gates (OR, AND, NOT, NAND, NOR) & De Morgan's Laws
Every smartphone, calculator, and supercomputer speaks just two letters: **0 (LOW / $0\ \text{V}$ / False)** and **1 (HIGH / $5\ \text{V}$ / True)**!
**OR ($Y = A + B$):** $0$ only when $A = 0, B = 0$; otherwise $1$.
**AND ($Y = A \cdot B$):** $1$ only when $A = 1, B = 1$; otherwise $0$.

• Key Formulas & Conditions:
Topic 19.1: **Mass-action law:** $n_e n_h = n_i^2$.
Topic 19.1: **Intrinsic silicon / germanium gaps:** $E_g(\text{Si}) \approx 1.1\ \text{eV}$, $E_g(\text{Ge}) \approx 0.7\ \text{eV}$.
Topic 19.1: **Minimum photon energy / max wavelength:** $\lambda_{\max} = \frac{hc}{E_g} = \frac{1240\ \text{eV}\cdot\text{nm}}{E_g(\text{eV})}$.
Topic 19.1: **Conductivity:** $\sigma = e(n_e \mu_e + n_h \mu_h) = 1/\rho$.
Topic 19.2: **Forward bias rule:** $V_p > V_n$ (current flows $p \to n$; check **relative** potentials, e.g., $-2\ \text{V}$ on $p$ vs $-5\ \text{V}$ on $n$ IS forward biased!).
Topic 19.2: **Practical Si diode circuit current:** $I = \frac{V_{\text{supply}} - 0.7\ \text{V}}{R}$.
Topic 19.2: **Dynamic resistance:** $r_d = \frac{\Delta V}{\Delta I}$.
Topic 19.3: **Half-wave ripple frequency:** $f_{\text{out}} = f_{\text{in}}$; **Full-wave ripple frequency:** $f_{\text{out}} = 2 f_{\text{in}}$.
Topic 19.3: **LED emitted wavelength / Photodiode cutoff:** $\lambda = \frac{hc}{E_g} \approx \frac{1240\ \text{eV}\cdot\text{nm}}{E_g(\text{eV})}$.
Topic 19.3: **Biasing table:** LED = Forward; Photodiode = Reverse; Solar Cell = Unbiased (4th quadrant).
Topic 19.4: **Series current:** $I_s = \frac{V_{\text{in}} - V_Z}{R_s}$.
Topic 19.4: **Load current:** $I_L = \frac{V_Z}{R_L}$.

• Common Mistakes / Exam Traps:
Topic 19.1: **Trap 1: Thinking an $n$-type semiconductor carries a net negative charge.** It is **strictly neutral**! Every added electron comes from a neutral donor atom that becomes a fixed positive ion.
Topic 19.1: **Trap 2: Forgetting $n_e n_h = n_i^2$ still holds when doped!** Increasing $n_h$ by $10^6\times$ forces $n_e$ to drop by $10^6\times$ via recombination.
Topic 19.2: **Trap 1: Thinking $-2\ \text{V}$ on $p$ means reverse bias!** Compare $V_p - V_n$: if $V_p = -2\ \text{V}$ and $V_n = -5\ \text{V}$, then $V_p - V_n = +3\ \text{V} > 0$, so the diode IS **forward biased**!
Topic 19.2: **Trap 2: Reversing the direction of diffusion current.** Holes carry $+$ charge from $p \to n$, and electrons carry $-$ charge from $n \to p$ — both produce conventional diffusion current from **$p \to n$**!
Topic 19.3: **Trap 1: Saying photodiode is forward biased!** Photodiodes operate in **reverse bias** for high fractional sensitivity.
Topic 19.3: **Trap 2: Saying solar cell has a tiny junction area.** Solar cells need a **large/wide** surface junction area to harvest maximum sunlight!
Topic 19.4: **Trap 1: Connecting the Zener in forward bias.** A Zener regulator works **only in reverse bias** (cathode stripe to $+V_{\text{in}}$!).
Topic 19.4: **Trap 2: Dividing $V_{\text{in}}$ by $R_s$ instead of $(V_{\text{in}} - V_Z)$!** Always subtract $V_Z$ across $R_s$.

• Quick Shortcuts:
Topic 19.1: **Quick dopant memory:** **B-Al-Ga-In** (3 valence electrons $\to$ **p**-type acceptors); **P-As-Sb** (5 valence electrons $\to$ **n**-type donors).
Topic 19.1: **Mass-action powers of 10:** Compute $n_i^2$ first, then divide cleanly by the majority density (e.g., $(1.5\times 10^{16})^2 / (4.5\times 10^{22}) = 2.25/4.5 \times 10^{10} = 5\times 10^9\ \text{m}^{-3}$ in 4...
Topic 19.2: **Circuit solver habit:** First label every diode as **F** ($V_p > V_n$, short or $0.7\ \text{V}$ drop + $r_f$) or **R** ($V_p < V_n$, erase that wire!). Then apply simple Ohm's law!
Topic 19.3: **Quick LED colour map:** $E_g \approx 1.8$–$2.0\ \text{eV} \implies 620$–$690\ \text{nm}$ (**Red**); $1.42\ \text{eV}$ ($\text{GaAs}$) $\implies 875\ \text{nm}$ (**Infrared** — TV remotes!); $> 2.5\ \text{eV} \implies$...
Topic 19.4: **Given $I_Z = k I_L$:** Immediately write $I_s = I_Z + I_L = (k + 1)I_L = \frac{V_{\text{in}} - V_Z}{R_s}$, solving $I_L$ and $R_L = V_Z / I_L$ in 5 seconds!
Topic 19.5: **3-second truth-table check:** Don't get lost in giant Boolean trees—plug $(A, B) = (0,0), (0,1), (1,0), (1,1)$ directly into the expression and match the 4-bit column!

• Key Diagrams / Takeaways:
Diagram 19.1 — Energy Bands, Intrinsic & Extrinsic Semiconductors

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr191" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#B8860B"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Energy Band Diagrams: Conductor vs Semiconductor vs Insulator</text>
  <!-- Conductor -->
  <rect x="45" y="65" width="150" height="58" rx="4" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.6"/>
  <rect x="45" y="108" width="150" height="58" rx="4" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="120" y="88" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Conduction Band</text>
  <text x="120" y="119" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#DC2626">Overlap (Eg = 0)</text>
  <text x="120" y="148" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Valence Band</text>
  <text x="120" y="190" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">Conductor (Metal)</text>
  <text x="120" y="209" text-anchor="middle" font-size="9.5" fill="#64748B">ρ increases with T</text>
  <!-- Semiconductor -->
  <rect x="245" y="55" width="150" height="44" rx="4" fill="#2563EB" fill-opacity="0.20" stroke="#2563EB" stroke-width="1.6"/>
  <text x="320" y="81" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Conduction Band</text>
  <line x1="320" y1="101" x2="320" y2="128" stroke="#B8860B" stroke-width="1.8" marker-end="url(#arr191)"/>
  <text x="332" y="119" font-size="10" font-weight="bold" fill="#B8860B">Eg ≈ 1.1 eV (Si)</text>
  <rect x="245" y="130" width="150" height="44" rx="4" fill="#0F9D58" fill-opacity="0.20" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="320" y="156" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Valence Band</text>
  <text x="320" y="190" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">Semiconductor</text>
  <text x="320" y="209" text-anchor="middle" font-size="9.5" fill="#64748B">ρ decreases with T</text>
  <!-- Insulator -->
  <rect x="445" y="46" width="150" height="36" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.6"/>
  <text x="520" y="68" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Conduction Band</text>
  <line x1="520" y1="84" x2="520" y2="136" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="520" y="115" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">Eg &gt; 3 eV (Large)</text>
  <rect x="445" y="138" width="150" height="36" rx="4" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="520" y="160" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">Valence Band</text>
  <text x="520" y="190" text-anchor="middle" font-size="11.5" font-weight="bold" fill="currentColor">Insulator</text>
  <text x="520" y="209" text-anchor="middle" font-size="9.5" fill="#64748B">Negligible carriers</text>
  <text x="320" y="232" text-anchor="middle" font-size="10" fill="#64748B">Mass-Action Law: ne · nh = ni²   |   Both n-type and p-type semiconductors are electrically NEUTRAL</text>
</svg>

Diagram 19.2 — $p$-$n$ Junction Diode, Depletion Layer, Biasing & $I$-$V$ Characteristics

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr192" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">p-n Junction Depletion Layer (Left) &amp; Diode I-V Characteristic (Right)</text>
  <!-- Left: p-n junction block -->
  <rect x="42" y="75" width="88" height="90" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.8"/>
  <rect x="130" y="75" width="54" height="90" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.6" stroke-dasharray="4,2"/>
  <rect x="184" y="75" width="88" height="90" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.8"/>
  <text x="86" y="106" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">p-side</text>
  <text x="86" y="128" text-anchor="middle" font-size="9.5" fill="currentColor">Holes (+)</text>
  <text x="157" y="106" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#B8860B">− | +</text>
  <text x="157" y="126" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#B8860B">− | +</text>
  <text x="157" y="146" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#B8860B">Depletion</text>
  <text x="228" y="106" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">n-side</text>
  <text x="228" y="128" text-anchor="middle" font-size="9.5" fill="currentColor">e⁻ (−)</text>
  <text x="157" y="188" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Idiff: p→n | E-field: n→p</text>
  <text x="157" y="208" text-anchor="middle" font-size="9.5" fill="#64748B">Knee: 0.7 V (Si), 0.3 V (Ge)</text>
  <!-- Divider -->
  <line x1="305" y1="45" x2="305" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: I-V Curve -->
  <line x1="330" y1="152" x2="602" y2="152" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr192)"/>
  <line x1="468" y1="215" x2="468" y2="45" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr192)"/>
  <text x="588" y="144" font-size="10" font-weight="bold" fill="currentColor">+V (F.B.)</text>
  <text x="336" y="144" font-size="10" font-weight="bold" fill="currentColor">-V (R.B.)</text>
  <text x="478" y="54" font-size="10" font-weight="bold" fill="#0F9D58">I (mA)</text>
  <text x="478" y="210" font-size="10" font-weight="bold" fill="#DC2626">-I (μA)</text>
  <!-- Forward curve -->
  <path d="M 468 152 L 508 150 Q 528 148, 538 118 L 552 54" fill="none" stroke="#0F9D58" stroke-width="2.6"/>
  <text x="520" y="167" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0F9D58">0.7 V</text>
  <!-- Reverse curve with breakdown -->
  <path d="M 468 152 L 375 156 L 368 205" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <text x="368" y="170" text-anchor="end" font-size="9.5" font-weight="bold" fill="#DC2626">-Vbr</text>
  <text x="468" y="232" text-anchor="middle" font-size="9.5" fill="#64748B">Forward: low r_d = ΔV/ΔI  |  Reverse: open circuit until breakdown</text>
</svg>

Diagram 19.3 — Half-Wave & Full-Wave Rectifiers, Filters & Special Diodes (LED, Photodiode, Solar Cell)

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr193" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Rectifier Waveforms (Left) &amp; Special Diode Operating Quadrants (Right)</text>
  <!-- Left: Full-wave rectified + C filter -->
  <line x1="45" y1="158" x2="295" y2="158" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr193)"/>
  <line x1="55" y1="175" x2="55" y2="52" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr193)"/>
  <text x="64" y="60" font-size="10" font-weight="bold" fill="currentColor">V_out</text>
  <!-- Full-wave bumps -->
  <path d="M 55 158 Q 82 55, 110 158 Q 138 55, 166 158 Q 194 55, 222 158 Q 250 55, 278 158" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Smoothed DC with parallel C -->
  <path d="M 55 158 L 82 106 L 110 120 L 138 106 L 166 120 L 194 106 L 222 120 L 250 106 L 278 120" fill="none" stroke="#0F9D58" stroke-width="2.6"/>
  <text x="170" y="182" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">Full-wave: f_out = 2 f_in</text>
  <text x="170" y="200" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">Green = With C (parallel) filter</text>
  <!-- Divider -->
  <line x1="315" y1="45" x2="315" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: I-V Quadrants summary -->
  <line x1="340" y1="128" x2="600" y2="128" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr193)"/>
  <line x1="470" y1="210" x2="470" y2="48" stroke="currentColor" stroke-width="1.6" marker-end="url(#arr193)"/>
  <!-- Q1 LED -->
  <text x="536" y="88" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">LED (Q1)</text>
  <text x="536" y="106" text-anchor="middle" font-size="9" fill="currentColor">Forward Bias</text>
  <!-- Q3 Photodiode -->
  <text x="404" y="162" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">Photodiode (Q3)</text>
  <text x="404" y="180" text-anchor="middle" font-size="9" fill="currentColor">Reverse Bias</text>
  <!-- Q4 Solar cell curve -->
  <path d="M 470 182 Q 528 182, 548 128" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <text x="546" y="168" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#DC2626">Solar Cell (Q4)</text>
  <text x="546" y="184" text-anchor="middle" font-size="9" fill="currentColor">No External Bias</text>
  <text x="470" y="228" text-anchor="middle" font-size="9.5" fill="#64748B">LED wavelength: λ = hc / Eg ≈ 1240 / Eg(eV) nm</text>
</svg>

Diagram 19.4 — Zener Diode, Breakdown Characteristics & Voltage Regulator Circuits

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr194" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Zener Diode Voltage Regulator Circuit &amp; KCL Current Split</text>
  <!-- Input loop -->
  <line x1="70" y1="78" x2="180" y2="78" stroke="currentColor" stroke-width="2.2"/>
  <rect x="180" y="64" width="110" height="28" rx="4" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2"/>
  <text x="235" y="83" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Rs</text>
  <line x1="290" y1="78" x2="520" y2="78" stroke="currentColor" stroke-width="2.2"/>
  <!-- Current Is arrow -->
  <line x1="115" y1="62" x2="160" y2="62" stroke="#DC2626" stroke-width="2" marker-end="url(#arr194)"/>
  <text x="138" y="55" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">Is</text>
  <!-- Vin & GND terminals -->
  <circle cx="70" cy="78" r="5" fill="#DC2626"/>
  <text x="62" y="72" text-anchor="end" font-size="10.5" font-weight="bold" fill="#DC2626">+Vin</text>
  <line x1="70" y1="178" x2="520" y2="178" stroke="currentColor" stroke-width="2.2"/>
  <circle cx="70" cy="178" r="5" fill="#64748B"/>
  <text x="62" y="182" text-anchor="end" font-size="10.5" font-weight="bold" fill="#64748B">0 V</text>
  <!-- Zener branch (pointing UP = reverse bias) -->
  <line x1="385" y1="78" x2="385" y2="112" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="385" y1="144" x2="385" y2="178" stroke="#2563EB" stroke-width="2.2"/>
  <polygon points="365,144 405,144 385,114" fill="#2563EB" fill-opacity="0.25" stroke="#2563EB" stroke-width="2"/>
  <polyline points="360,118 366,112 404,112 410,106" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <text x="352" y="132" text-anchor="end" font-size="10.5" font-weight="bold" fill="#2563EB">VZ (Rev)</text>
  <text x="385" y="196" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">IZ = Is − IL</text>
  <!-- Load RL branch -->
  <line x1="520" y1="78" x2="520" y2="104" stroke="currentColor" stroke-width="2.2"/>
  <rect x="502" y="104" width="36" height="48" rx="4" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="2"/>
  <text x="520" y="132" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">RL</text>
  <line x1="520" y1="152" x2="520" y2="178" stroke="currentColor" stroke-width="2.2"/>
  <text x="550" y="132" font-size="10.5" font-weight="bold" fill="#0F9D58">Vout = VZ</text>
  <text x="520" y="196" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">IL = VZ / RL</text>
  <!-- Bottom equation bar -->
  <text x="320" y="226" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#64748B">Is = (Vin − VZ) / Rs   |   IZ,max = Pmax / VZ   |   Heavy doping =&gt; narrow depletion layer</text>
</svg>

Diagram 19.5 — Digital Logic Gates (OR, AND, NOT, NAND, NOR) & De Morgan's Laws

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Standard Logic Gate Symbols &amp; De Morgan's Equivalence</text>
  <!-- AND -->
  <path d="M 60 55 L 95 55 A 25 25 0 0 1 95 105 L 60 105 Z" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="2"/>
  <text x="86" y="84" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">AND</text>
  <text x="88" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">Y = A·B</text>
  <!-- OR -->
  <path d="M 185 55 Q 210 80, 185 105 Q 225 105, 250 80 Q 225 55, 185 55 Z" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="2"/>
  <text x="215" y="84" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">OR</text>
  <text x="216" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">Y = A+B</text>
  <!-- NOT -->
  <polygon points="308,58 308,102 350,80" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="2"/>
  <circle cx="355" cy="80" r="5" fill="none" stroke="#B8860B" stroke-width="2"/>
  <text x="330" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">NOT: Ā</text>
  <!-- NAND -->
  <path d="M 412 55 L 447 55 A 25 25 0 0 1 447 105 L 412 105 Z" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="2"/>
  <circle cx="477" cy="80" r="5" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="442" y="84" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#DC2626">NAND</text>
  <text x="444" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">Y = (A·B)'</text>
  <!-- NOR -->
  <path d="M 526 55 Q 548 80, 526 105 Q 564 105, 588 80 Q 564 55, 526 55 Z" fill="#64748B" fill-opacity="0.18" stroke="currentColor" stroke-width="2"/>
  <circle cx="593" cy="80" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
  <text x="556" y="84" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">NOR</text>
  <text x="558" y="122" text-anchor="middle" font-size="9.5" fill="currentColor">Y = (A+B)'</text>
  <!-- De Morgan box -->
  <rect x="65" y="148" width="510" height="68" rx="6" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.5"/>
  <text x="320" y="172" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">De Morgan's Laws ("Break the Bar, Flip the Operator")</text>
  <text x="320" y="198" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">NOT(A · B) = NOT(A) + NOT(B)     |     NOT(A + B) = NOT(A) · NOT(B)</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 10 min.
