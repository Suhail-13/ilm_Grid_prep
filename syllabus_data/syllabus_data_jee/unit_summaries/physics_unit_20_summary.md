# Physics Unit 20 Summary — Unit 20: Experimental Skills (Sequence 20 of 20 — Official Unit 20)

Subject: Physics · Unit 20 (P20) · Estimated Recall: 10 min · Weightage: Low (68 PYQs 2019–2026) · Try These: 62 (-13 Practice)

• Core Concepts & Definitions:
Topic 20.1 — Vernier Callipers, Screw Gauge & Spherometer — Least Count & Zero Error
A plastic classroom ruler measures down to $1\ \text{mm}$. Try measuring the thickness of a hair or a thin copper wire with it—impossible! That is where two clever magnifying rulers step in:
**Standard Least Count (Vernier Constant):** If $n$ Vernier Scale Divisions (VSD) coincide with $m$ Main Scale Divisions (MSD) (usually $m = n - 1$):
$$n\,\text{VSD} = m\,\text{MSD} \implies 1\,\text{VSD} = \frac{m}{n}\,\text{MSD}$$

Topic 20.2 — Mechanics & Sound Labs — Pendulum, Metre Scale, Young's Modulus, Capillary, Viscosity & Resonance Tube
Physics experiments turn textbook equations into real ruler-and-stopwatch measurements! Every single JEE mechanics lab measures a simple physical curve—like plotting $L$ against $T^2$ for a pendulum to extract Earth's gravity $g$...
Time period: $T = 2\pi\sqrt{\frac{l}{g}} \implies g = \frac{4\pi^2 l}{T^2}$.
**Plot $l$ vs $T^2$:** Straight line through origin with slope $= \frac{g}{4\pi^2}$.

Topic 20.3 — Thermal & Optics Labs — Calorimetry, Mirrors/Lenses Parallax, Prism & Travelling Microscope
Ever wonder how scientists measure the refractive index of a glass slab without slicing it apart?
Drop a hot solid (mass $m_s$, specific heat $c_s$, initial temp $T_s$) into a calorimeter (mass $m_c$, specific heat $c_c$) holding cold water (mass $m_w$, specific heat $c_w$, initial temp $T_w$). Equilibrium temperature $= T_f$.
Heat lost $=$ Heat gained (insulating vessel minimizes heat loss to surroundings!):

Topic 20.4 — Electricity Labs — Ohm's Law, Metre Bridge & Galvanometer Half-Deflection
Every school electricity bench runs three classic experiments: checking **Ohm's law** ($V/I = R$ straight line), sliding a jockey along a $100\ \text{cm}$ **metre bridge** wire until the galvanometer freezes right at zero (pinpointing an...
Plot $V$ (y-axis) vs $I$ (x-axis) $\to$ straight line through origin with **slope $= R$**.
**Voltmeter** goes in **parallel** (high resistance); **ammeter** goes in **series** (low resistance).

Topic 20.5 — Diode Labs & Multimeter Component Identification
Hand an electronics technician a mystery bag containing a **diode, LED, resistor, and capacitor** with zero labels printed on them.
**Forward bias:** Milliammeter (mA) in series, voltmeter (V) in parallel across diode; gradual increase past knee ($0.7\ \text{V}$ Si, $0.3\ \text{V}$ Ge) yields steep exponential current jump!
**Reverse bias:** Swap ammeter to **microammeter ($\mu\text{A}$)**; current remains tiny and flat until breakdown.

• Key Formulas & Conditions:
Topic 20.1: **Vernier LC:** $\text{LC} = 1\,\text{MSD} - 1\,\text{VSD} = \frac{1\,\text{MSD}}{N}$ (for standard $N\,\text{VSD} = (N-1)\,\text{MSD}$).
Topic 20.1: **Screw gauge LC:** $\text{LC} = \frac{\text{Pitch}}{\text{Total circular divisions}}$.
Topic 20.1: **True reading:** $\text{MSR} + (\text{Aux} \times \text{LC}) - \text{Zero Error}$.
Topic 20.1: **Spherometer radius:** $R = \frac{l^2}{6h} + \frac{h}{2}$.
Topic 20.2: **Simple pendulum error:** $\frac{\Delta g}{g} = \frac{\Delta l}{l} + 2\frac{\Delta T}{T}$.
Topic 20.2: **Young's modulus:** $Y = \frac{4MgL}{\pi d^2 \Delta L}$ (material constant!).
Topic 20.2: **Capillary tension:** $T = \frac{\rho g r(h + r/3)}{2\cos\theta}$.
Topic 20.2: **Stokes' viscosity:** $\eta = \frac{2r^2(\rho - \sigma)g}{9v_T}$.
Topic 20.3: **Calorimetry:** $m_s c_s (T_s - T_f) = (m_w c_w + m_c c_c)(T_f - T_w)$.
Topic 20.3: **Travelling microscope refractive index:** $n = \frac{|R_3 - R_1|}{|R_3 - R_2|}$.
Topic 20.3: **Lens error propagation (from $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$):** $\Delta f = f^2\left(\frac{\Delta u}{u^2} + \frac{\Delta v}{v^2}\right)$.
Topic 20.4: **Metre bridge balance:** $\frac{R_1}{R_2} = \frac{l}{100 - l}$.

• Common Mistakes / Exam Traps:
Topic 20.1: **Trap 1: Adding positive zero error instead of subtracting!** If positive zero error exists, the instrument already starts above zero, so observed readings are **too large** — ALWAYS subtract $+e$!
Topic 20.1: **Trap 2: Forgetting to subtract $(N - \text{mark})$ for negative zero error.** If the 96th mark coincides (zero is 4 marks above pitch line on a 100-div drum), negative error is $-4 \times \text{LC}$ (NOT $-96 \times...
Topic 20.2: **Trap 1: Assuming $l_2 = 3 l_1$ exactly in resonance tube!** End correction $e$ shifts the antinode slightly above the rim, so always subtract $l_2 - l_1 = \lambda/2$ to cancel $e$!
Topic 20.2: **Trap 2: Thinking doubling wire length doubles Young's modulus.** $Y$ is an intrinsic material constant (unchanged!).
Topic 20.3: **Trap 1: Inverting real vs apparent depth in microscope formula.** Glass refractive index $n$ MUST be **$> 1$**, so always put the **larger** difference $|R_3 - R_1|$ in the numerator!
Topic 20.3: **Trap 2: Forgetting to subtract the powder reading $R_3$** from BOTH $R_1$ and $R_2$!
Topic 20.4: **Trap 1: Sliding the jockey hard along the metre bridge wire!** Always tap gently — dragging scrapes the wire non-uniformly, destroying uniform resistance per cm!
Topic 20.4: **Trap 2: Swapping $l$ and $100 - l$** when $x$ is placed in parallel with the **right** gap vs the **left** gap!

• Quick Shortcuts:
Topic 20.1: **Screw gauge drum above/below mnemonic:** **"BELOW = + (Plus)"**, **"ABOVE = − (Minus)"**. Simply memorize **B**elow **P**ositive (**BP**)!
Topic 20.1: **Non-standard Vernier $(n+1)\,\text{VSD} = n\,\text{MSD}$:** Immediately $\text{LC} = \frac{m}{n+1}$ (where $m = 1\,\text{MSD}$)!
Topic 20.2: **Quick $N$-oscillation stopwatch error:** Timing $50$ oscillations in $40\ \text{s}$ with $1\ \text{s}$ stopwatch least count gives $\frac{\Delta T}{T} = \frac{1}{40} = 2.5\%$ immediately — no need to compute $T = 0.8\...
Topic 20.3: **Quick $n$ sanity check:** Glass slab index always falls near $1.4$–$1.6$. If your fraction gives $0.68$, you flipped it!
Topic 20.4: **Balanced at $50\ \text{cm}$:** Whenever a parallel resistor shifts balance to **$50\ \text{cm}$**, immediately set **left gap $=$ right gap** ($\frac{x R_2}{x + R_2} = R_1$) — zero fraction headache!
Topic 20.5: **Component ID in 1 second:** Glow = **LED**; kick then $\infty$ = **Capacitor**; one-way dark = **Diode**; same both ways = **Resistor**!

• Key Diagrams / Takeaways:
Diagram 20.1 — Vernier Callipers, Screw Gauge & Spherometer — Least Count & Zero Error

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Zero Error Sign Rules: Vernier Callipers (Left) &amp; Screw Gauge (Right)</text>
  <!-- Left: Vernier positive vs negative -->
  <rect x="35" y="48" width="270" height="162" rx="6" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.4"/>
  <text x="170" y="70" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">Vernier Callipers</text>
  <!-- Positive ZE -->
  <line x1="65" y1="100" x2="275" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <line x1="90" y1="88" x2="90" y2="100" stroke="currentColor" stroke-width="2"/>
  <line x1="112" y1="100" x2="112" y2="114" stroke="#DC2626" stroke-width="2"/>
  <text x="90" y="83" text-anchor="middle" font-size="9" fill="currentColor">0 (MS)</text>
  <text x="112" y="126" text-anchor="middle" font-size="9" fill="#DC2626">0 (VS right)</text>
  <text x="205" y="114" font-size="9.5" font-weight="bold" fill="#DC2626">+ve ZE (subtract!)</text>
  <!-- Negative ZE -->
  <line x1="65" y1="162" x2="275" y2="162" stroke="currentColor" stroke-width="1.8"/>
  <line x1="112" y1="150" x2="112" y2="162" stroke="currentColor" stroke-width="2"/>
  <line x1="90" y1="162" x2="90" y2="176" stroke="#0F9D58" stroke-width="2"/>
  <text x="112" y="145" text-anchor="middle" font-size="9" fill="currentColor">0 (MS)</text>
  <text x="90" y="188" text-anchor="middle" font-size="9" fill="#0F9D58">0 (VS left)</text>
  <text x="205" y="176" font-size="9.5" font-weight="bold" fill="#0F9D58">-ve ZE (add!)</text>
  <!-- Right: Screw Gauge -->
  <rect x="335" y="48" width="270" height="162" rx="6" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.4"/>
  <text x="470" y="70" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">Screw Gauge Drum</text>
  <!-- Pitch line positive -->
  <line x1="365" y1="100" x2="500" y2="100" stroke="currentColor" stroke-width="1.8"/>
  <text x="508" y="103" font-size="9" fill="currentColor">Ref line</text>
  <text x="488" y="118" font-size="9.5" font-weight="bold" fill="#DC2626">0 BELOW =&gt; +ve ZE</text>
  <!-- Pitch line negative -->
  <line x1="365" y1="162" x2="500" y2="162" stroke="currentColor" stroke-width="1.8"/>
  <text x="508" y="165" font-size="9" fill="currentColor">Ref line</text>
  <text x="488" y="152" font-size="9.5" font-weight="bold" fill="#0F9D58">0 ABOVE =&gt; -ve ZE</text>
  <text x="320" y="229" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">TRUE READING = OBSERVED READING − (ZERO ERROR WITH SIGN)</text>
</svg>

Diagram 20.2 — Mechanics & Sound Labs — Pendulum, Metre Scale, Young's Modulus, Capillary, Viscosity & Resonance Tube

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Resonance Tube Lab (Left) &amp; Capillary Rise Meniscus (Right)</text>
  <!-- Left: Resonance tube 1st & 2nd modes -->
  <rect x="78" y="65" width="38" height="120" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <rect x="78" y="132" width="38" height="53" fill="#2563EB" fill-opacity="0.28"/>
  <path d="M 97 132 Q 80 95, 97 58" fill="none" stroke="#DC2626" stroke-width="2"/>
  <path d="M 97 132 Q 114 95, 97 58" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="97" y="202" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">l1 + e = λ/4</text>
  <rect x="178" y="65" width="38" height="120" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <rect x="178" y="168" width="38" height="17" fill="#2563EB" fill-opacity="0.28"/>
  <path d="M 197 168 Q 182 148, 197 132 Q 212 114, 197 96 Q 182 76, 197 58" fill="none" stroke="#0F9D58" stroke-width="2"/>
  <text x="197" y="202" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">l2 + e = 3λ/4</text>
  <text x="148" y="222" text-anchor="middle" font-size="10" font-weight="bold" fill="#B8860B">v = 2f(l2 − l1) | e = (l2 − 3l1)/2</text>
  <!-- Divider -->
  <line x1="305" y1="45" x2="305" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: Capillary rise -->
  <rect x="355" y="140" width="225" height="62" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.4"/>
  <rect x="452" y="68" width="26" height="120" fill="#FFFFFF" fill-opacity="0.5" stroke="currentColor" stroke-width="2"/>
  <rect x="452" y="92" width="26" height="96" fill="#2563EB" fill-opacity="0.35"/>
  <path d="M 452 92 Q 465 102, 478 92" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <line x1="494" y1="96" x2="494" y2="140" stroke="#0F9D58" stroke-width="2"/>
  <text x="502" y="122" font-size="10.5" font-weight="bold" fill="#0F9D58">h = 2Tcosθ/(ρgr)</text>
  <text x="468" y="222" text-anchor="middle" font-size="10" fill="#64748B">Detergent lowers T =&gt; reduces rise h</text>
</svg>

Diagram 20.3 — Thermal & Optics Labs — Calorimetry, Mirrors/Lenses Parallax, Prism & Travelling Microscope

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Travelling Microscope Slab Measurement (Left) &amp; Prism δ-i Curve (Right)</text>
  <!-- Left: Glass slab 3 readings -->
  <rect x="65" y="102" width="190" height="78" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="2"/>
  <circle cx="160" cy="180" r="4" fill="#DC2626"/>
  <text x="172" y="194" font-size="9.5" font-weight="bold" fill="#DC2626">R1: Ink mark (real)</text>
  <circle cx="160" cy="152" r="4" fill="#0F9D58"/>
  <text x="172" y="156" font-size="9.5" font-weight="bold" fill="#0F9D58">R2: Raised image</text>
  <circle cx="160" cy="102" r="4" fill="#B8860B"/>
  <text x="172" y="94" font-size="9.5" font-weight="bold" fill="#B8860B">R3: Top powder</text>
  <text x="160" y="220" text-anchor="middle" font-size="10.5" font-weight="bold" fill="currentColor">n = |R3 − R1| / |R3 − R2|</text>
  <!-- Divider -->
  <line x1="312" y1="45" x2="312" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: U-shaped delta-i graph -->
  <line x1="352" y1="190" x2="592" y2="190" stroke="currentColor" stroke-width="1.6"/>
  <line x1="362" y1="202" x2="362" y2="48" stroke="currentColor" stroke-width="1.6"/>
  <text x="582" y="206" font-size="10" font-weight="bold" fill="currentColor">i</text>
  <text x="370" y="58" font-size="10" font-weight="bold" fill="currentColor">δ</text>
  <path d="M 385 68 Q 435 182, 472 162 Q 515 142, 565 78" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <circle cx="468" cy="162" r="4" fill="#0F9D58"/>
  <line x1="362" y1="162" x2="468" y2="162" stroke="#0F9D58" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="468" y="182" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0F9D58">i = e (δmin)</text>
  <text x="480" y="220" text-anchor="middle" font-size="9.5" fill="#64748B">Unique minimum δm; all other δ give two angles</text>
</svg>

Diagram 20.4 — Electricity Labs — Ohm's Law, Metre Bridge & Galvanometer Half-Deflection

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Metre Bridge Balance (Left) &amp; Galvanometer Half-Deflection Circuit (Right)</text>
  <!-- Left: Metre bridge -->
  <rect x="65" y="68" width="85" height="28" rx="4" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2"/>
  <text x="107" y="87" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">R1 (Left)</text>
  <rect x="195" y="68" width="85" height="28" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="2"/>
  <text x="237" y="87" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">R2 (Right)</text>
  <line x1="50" y1="82" x2="65" y2="82" stroke="currentColor" stroke-width="2"/>
  <line x1="150" y1="82" x2="195" y2="82" stroke="currentColor" stroke-width="2"/>
  <line x1="280" y1="82" x2="295" y2="82" stroke="currentColor" stroke-width="2"/>
  <line x1="50" y1="82" x2="50" y2="170" stroke="currentColor" stroke-width="2"/>
  <line x1="295" y1="82" x2="295" y2="170" stroke="currentColor" stroke-width="2"/>
  <!-- 100 cm wire -->
  <line x1="50" y1="170" x2="295" y2="170" stroke="#DC2626" stroke-width="3.5"/>
  <!-- Galvanometer to jockey -->
  <circle cx="172" cy="126" r="14" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="2"/>
  <text x="172" y="130" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">G</text>
  <line x1="172" y1="82" x2="172" y2="112" stroke="#0F9D58" stroke-width="1.8"/>
  <line x1="172" y1="140" x2="152" y2="170" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="102" y="186" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">l cm</text>
  <text x="225" y="186" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">(100 − l) cm</text>
  <text x="172" y="216" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">R1 / R2 = l / (100 − l)</text>
  <!-- Divider -->
  <line x1="322" y1="45" x2="322" y2="225" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- Right: Half-deflection -->
  <rect x="372" y="68" width="90" height="28" rx="4" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2"/>
  <text x="417" y="87" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#B8860B">High Box R</text>
  <circle cx="540" cy="82" r="16" fill="#0F9D58" fill-opacity="0.18" stroke="#0F9D58" stroke-width="2"/>
  <text x="540" y="86" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F9D58">G</text>
  <line x1="462" y1="82" x2="524" y2="82" stroke="currentColor" stroke-width="2"/>
  <line x1="495" y1="82" x2="495" y2="145" stroke="#2563EB" stroke-width="1.8"/>
  <rect x="515" y="132" width="52" height="26" rx="4" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="2"/>
  <text x="541" y="149" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563EB">S</text>
  <line x1="495" y1="145" x2="515" y2="145" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="567" y1="145" x2="585" y2="145" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="585" y1="145" x2="585" y2="82" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="556" y1="82" x2="585" y2="82" stroke="currentColor" stroke-width="2"/>
  <text x="480" y="186" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">G = RS/(R−S) ≈ S (R &gt;&gt; S)</text>
  <text x="480" y="216" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0F9D58">k = E / [(R + G)θ]</text>
</svg>

Diagram 20.5 — Diode Labs & Multimeter Component Identification

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Multimeter Component Identification Matrix (Flipping Probes Both Ways)</text>
  <!-- 4 clean boxes -->
  <rect x="38" y="54" width="132" height="145" rx="6" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.6"/>
  <text x="104" y="80" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#B8860B">Resistor</text>
  <text x="104" y="110" text-anchor="middle" font-size="9.5" fill="currentColor">Fwd: Fixed R</text>
  <text x="104" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Rev: Same R</text>
  <text x="104" y="168" text-anchor="middle" font-size="9" fill="#64748B">Bidirectional</text>

  <rect x="184" y="54" width="132" height="145" rx="6" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.6"/>
  <text x="250" y="80" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563EB">Capacitor</text>
  <text x="250" y="110" text-anchor="middle" font-size="9.5" fill="currentColor">Initial: Brief kick</text>
  <text x="250" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Steady: R → ∞</text>
  <text x="250" y="168" text-anchor="middle" font-size="9" fill="#64748B">Blocks DC</text>

  <rect x="330" y="54" width="132" height="145" rx="6" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.6"/>
  <text x="396" y="80" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#DC2626">Diode</text>
  <text x="396" y="110" text-anchor="middle" font-size="9.5" fill="currentColor">Fwd: Low R (mA)</text>
  <text x="396" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">Rev: Open (∞)</text>
  <text x="396" y="168" text-anchor="middle" font-size="9" fill="#64748B">One-way, dark</text>

  <rect x="476" y="54" width="132" height="145" rx="6" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="542" y="80" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0F9D58">LED</text>
  <text x="542" y="110" text-anchor="middle" font-size="9.5" fill="currentColor">Fwd: Conducts</text>
  <text x="542" y="132" text-anchor="middle" font-size="9.5" fill="currentColor">+ GLOWS!</text>
  <text x="542" y="168" text-anchor="middle" font-size="9" fill="#64748B">Rev: Open, dark</text>

  <text x="320" y="226" text-anchor="middle" font-size="10.5" fill="#64748B">Diode Lab: Forward uses mA meter | Reverse uses μA meter | Zener tested in reverse breakdown</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 10 min.
