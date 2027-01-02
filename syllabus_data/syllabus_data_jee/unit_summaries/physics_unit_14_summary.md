# Physics Unit 14 Summary — Unit 14: Electromagnetic Induction and Alternating Currents (Sequence 14 of 20 — Official Unit 14)

Subject: Physics · Unit 14 (P14) · Estimated Recall: 12 min · Weightage: High (239 PYQs 2019–2026) · Try These: 76 (+1 PYQs)

• Core Concepts & Definitions:
Topic 14.1 — Magnetic Flux, Faraday's Laws & Lenz's Law
Hold a copper loop near a bar magnet and *keep them both completely still*—nothing happens!
$$\Phi_B = \vec B \cdot \vec A = BA\cos\theta \qquad (\text{Unit: weber, } 1\text{ Wb} = 1\text{ T}\cdot\text{m}^2)$$
Here $\theta$ is the angle between $\vec B$ and the **area normal $\vec A$** (NOT the plane of the loop!).

Topic 14.2 — Motional EMF, Rotating Rod/Disc & Electromagnetic Braking
Slide a straight copper ruler sideways across the invisible vertical teeth of a magnetic field: magnetic Lorentz force pushes free electrons toward one tip and leaves positive ions behind at the other!
$$\mathcal{E} = (\vec v \times \vec B)\cdot\vec L$$
When $\vec v, \vec B, \vec L$ are mutually perpendicular: **$\mathcal{E} = B L v$**.

Topic 14.3 — Self-Inductance, Mutual Inductance, Energy & LC Oscillations
An **inductor** (a coiled wire) is the **flywheel / inertia** of electricity! Just as a heavy flywheel refuses to spin up instantly or stop instantly, an inductor refuses to let current jump suddenly—it pushes back with a self-induced EMF...
Flux linked with a coil is proportional to its own current: $N\Phi = LI$ (SI unit: **henry, H** $= \text{Wb/A}$).
Self-induced EMF: $\mathcal{E} = -L\frac{dI}{dt}$ (opposes change in $I$).

Topic 14.4 — Alternating Current, RMS/Peak Values & Pure R, L, C Circuits
Wall sockets deliver **alternating current (AC)** that flips back and forth $50$ times every second in India ($f = 50\text{ Hz}$).
$i(t) = I_0\sin(\omega t + \phi)$, $\omega = 2\pi f = \frac{2\pi}{T}$.
**Full-cycle average:** $\langle i \rangle_{\text{full}} = 0$. **Half-cycle average:** $\langle i \rangle_{\text{half}} = \frac{2I_0}{\pi} \approx 0.637 I_0$.

Topic 14.5 — Series LCR Circuit, Resonance, Power Factor & Transformers
Imagine tuning an old FM radio dial until your favorite station snaps in crystal clear: inside the radio sits a **series LCR circuit**!
$V_L$ and $V_C$ point in **opposite** directions ($180^\circ$ apart), perpendicular to $V_R$:
$$Z = \sqrt{R^2 + (X_L - X_C)^2}, \qquad V = \sqrt{V_R^2 + (V_L - V_C)^2}$$

• Key Formulas & Conditions:
Topic 14.1: **Flux:** $\Phi_B = \vec B\cdot\vec A = BA\cos\theta$. **Faraday:** $\mathcal{E} = -N\frac{d\Phi_B}{dt}$.
Topic 14.1: **Induced charge:** $\Delta q = \frac{N|\Delta\Phi_B|}{R}$ (independent of $\Delta t$!).
Topic 14.1: **Rotating coil:** $\mathcal{E}(t) = NAB\omega\sin(\omega t)$, $\mathcal{E}_{\max} = NAB\omega$.
Topic 14.1: **Reshaping constant-perimeter wire:** Circle ($A = \frac{L^2}{4\pi}$) has **larger** area than square ($A = \frac{L^2}{16}$)!
Topic 14.2: **Straight moving rod:** $\mathcal{E} = (\vec v \times \vec B)\cdot\vec L_{\text{eff}}$ ($= Blv$ when mutually $\perp$).
Topic 14.2: **Rotating rod / disc / fan blade:** $\mathcal{E} = \frac{1}{2}B\omega R^2 = B f (\pi R^2)$.
Topic 14.2: **Rail braking force & power:** $F = \frac{B^2 l^2 v}{R}$, $P = \frac{B^2 l^2 v^2}{R}$, terminal speed $v_T = \frac{mgR}{B^2 l^2}$.
Topic 14.2: **Pulling $N$-turn loop out in time $t$:** $W = \frac{N^2 B^2 A^2}{Rt}$.
Topic 14.3: **Self-inductance:** $\mathcal{E} = -L\frac{dI}{dt}$; solenoid $L = \mu_r\mu_0 n^2 Al$.
Topic 14.3: **Mutual inductance:** $\mathcal{E}_1 = -L_1\frac{dI_1}{dt} - M_{12}\frac{dI_2}{dt}$; concentric coils $M = \frac{\mu_0\pi N_1 N_2 a^2}{2b}$.
Topic 14.3: **Inductor energy:** $U_L = \frac{1}{2}LI^2$. **Time constant:** $\tau = L/R$.
Topic 14.3: **LC oscillator:** $\omega = \frac{1}{\sqrt{LC}}$, $I_m = \frac{Q_m}{\sqrt{LC}}$, $E_C = E_0\cos^2\omega t$, $E_L = E_0\sin^2\omega t$.

• Common Mistakes / Exam Traps:
Topic 14.1: **Confusing plane angle with normal angle in $\Phi = BA\cos\theta$:** "Loop placed at $60^\circ$ to $\vec B$" means the **plane** makes $60^\circ$ with $\vec B$, so the **normal** makes $90^\circ - 60^\circ = 30^\circ$!
Topic 14.1: **Thinking $\Phi = 0$ implies $\mathcal{E} = 0$:** Opposite for a rotating coil! At the instant $\Phi = 0$, the sine wave of $\mathcal{E}$ is at its **peak** $NAB\omega$!
Topic 14.2: **Adding EMFs of multiple fan blades in parallel:** Fan blades share the same hub and outer tip circle—they are wired in **parallel**, so EMF stays **$\frac{1}{2}B\omega L^2$**, NOT $3 \times \frac{1}{2}B\omega L^2$!
Topic 14.2: **Using $L$ (total rod length) instead of $l$ (rail gap):** Only the segment between the two sliding rails completes the closed loop, so $\mathcal{E} = Blv$, NOT $BLv$!
Topic 14.3: **Saying $L$ is independent of core permeability:** False! $L = \mu_r \mu_0 n^2 Al$—inserting a soft iron core multiplies $L$ by hundreds!
Topic 14.3: **Saying $t = T/8$ transfers $25\%$ energy in LC circuit:** Wrong! $E_L = E_0\sin^2(\omega t) = 0.25 E_0 \implies \sin(\omega t) = 0.5 \implies \omega t = \frac{\pi}{6} \implies t = \frac{\pi\sqrt{LC}}{6}$ ($T/12$!)....
Topic 14.4: **Reporting RMS when question asks for PEAK (or vice-versa):** Rated AC supplies ("$220\text{ V}, 50\text{ Hz}$") are ALWAYS **RMS**! Peak value is $220\sqrt{2} \approx 311\text{ V}$.
Topic 14.4: **Adding RMS values directly for $i = I_{\text{dc}} + I_0\sin\omega t$:** Never write $I_{\text{dc}} + I_0/\sqrt{2}$! Square first, average, then take the square root: $\sqrt{I_{\text{dc}}^2 + I_0^2/2}$!

• Quick Shortcuts:
Topic 14.1: **Induced charge independence:** If a problem asks for "total charge flowing when magnet flips $180^\circ$" ($\Delta\Phi = 2BA$), write $\Delta q = \frac{2NBA}{R}$ instantly—ignore time completely!
Topic 14.1: **Energy from $B = B_0\sin\omega t$ in one full period:** $E = \frac{\pi\omega(AB_0)^2}{R}$!
Topic 14.2: **Rotating rod potential difference from midpoint:** Ends of a rod rotating about its perpendicular bisector are at **equal potential** $\implies \Delta V_{\text{ends}} = 0$ instantly!
Topic 14.2: **RPM to $\omega$:** $\omega = 2\pi \frac{\text{rpm}}{60}$ (e.g., $1200\text{ rpm} = 20\text{ rev/s} = 40\pi\text{ rad/s}$!).
Topic 14.3: $25\%$ to inductor: $\omega t = \pi/6 \implies t = \frac{\pi\sqrt{LC}}{6}$.
Topic 14.3: $50\%$ to inductor: $\omega t = \pi/4 \implies t = \frac{\pi\sqrt{LC}}{4}$.
Topic 14.4: **Quick $50\text{ Hz}$ angular frequency:** $\omega = 2\pi(50) = 100\pi \approx 314\text{ rad/s}$! (So $L = 10\text{ mH} \implies X_L = 3.14\Omega$ instantly!)
Topic 14.4: **Fast RMS of $I_A\sin\omega t + I_B\cos\omega t$:** $\sqrt{\frac{I_A^2 + I_B^2}{2}}$.

• Key Diagrams / Takeaways:
Diagram 14.1 — Magnetic Flux, Faraday's Laws & Lenz's Law

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr141" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr141b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Lenz's Law Opposition &amp; Rotating Coil Flux vs Induced EMF</text>
  <!-- Left: Lenz's Law Magnet Approaching Loop -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LENZ'S LAW (CONSERVES ENERGY)</text>
  <rect x="44" y="106" width="66" height="30" rx="3" fill="#2563EB" fill-opacity="0.2" stroke="#2563EB" stroke-width="2"/>
  <text x="62" y="125" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">S</text>
  <text x="94" y="125" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">N</text>
  <line x1="116" y1="121" x2="154" y2="121" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr141)"/>
  <text x="135" y="112" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">v (push)</text>
  <!-- Conducting ring -->
  <ellipse cx="204" cy="121" rx="22" ry="52" fill="none" stroke="#0F9D58" stroke-width="3"/>
  <text x="204" y="61" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">Induced N-face (CCW)</text>
  <line x1="196" y1="121" x2="162" y2="121" stroke="#2563EB" stroke-width="2" marker-end="url(#arr141b)"/>
  <text x="178" y="146" text-anchor="middle" font-size="8" fill="#2563EB">B_ind opposes</text>
  <text x="150" y="196" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">ε = -N dΦ/dt | Δq = N|ΔΦ| / R</text>
  <text x="150" y="216" text-anchor="middle" font-size="8" fill="#64748B">Pull magnet away ⇒ loop shows S-face (CW)</text>
  <!-- Divider -->
  <line x1="292" y1="36" x2="292" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Flux vs EMF phase -->
  <text x="466" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Φ(t) = NBA cosωt vs ε(t) = NABω sinωt</text>
  <line x1="328" y1="126" x2="612" y2="126" stroke="currentColor" stroke-width="1.4"/>
  <line x1="328" y1="194" x2="328" y2="58" stroke="currentColor" stroke-width="1.4"/>
  <text x="612" y="142" text-anchor="end" font-size="9" font-weight="bold" fill="currentColor">ωt</text>
  <!-- Cosine (Flux) -->
  <path d="M 328 74 Q 362 74 396 126 Q 430 178 464 178 Q 498 178 532 126 Q 566 74 600 74" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="358" y="69" font-size="9" font-weight="bold" fill="#2563EB">Φ (max at 0°)</text>
  <!-- Sine (EMF) -->
  <path d="M 328 126 Q 362 70 396 70 Q 430 70 464 126 Q 498 182 532 182 Q 566 182 600 126" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <text x="424" y="68" font-size="9" font-weight="bold" fill="#DC2626">ε (max at 90°)</text>
  <text x="396" y="140" text-anchor="middle" font-size="8" fill="#64748B">π/2</text>
  <text x="464" y="140" text-anchor="middle" font-size="8" fill="#64748B">π</text>
  <text x="532" y="140" text-anchor="middle" font-size="8" fill="#64748B">3π/2</text>
  <text x="468" y="210" text-anchor="middle" font-size="9" fill="#0F9D58">B ∥ coil plane ⇒ Φ = 0 AND ε = NABω (MAX!)</text>
  <text x="468" y="226" text-anchor="middle" font-size="8" fill="#64748B">Same wire circle → square: area shrinks (A_circle &gt; A_square)</text>
</svg>

Diagram 14.2 — Motional EMF, Rotating Rod/Disc & Electromagnetic Braking

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr142" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
    <marker id="arr142r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Motional EMF on Sliding Rails &amp; Rotating Rod / Faraday Disc</text>
  <!-- Left: Sliding rod on rails -->
  <text x="155" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">SLIDING ROD ON RAILS (⊗ B)</text>
  <line x1="56" y1="82" x2="270" y2="82" stroke="currentColor" stroke-width="2.5"/>
  <line x1="56" y1="168" x2="270" y2="168" stroke="currentColor" stroke-width="2.5"/>
  <line x1="56" y1="82" x2="56" y2="108" stroke="currentColor" stroke-width="2"/>
  <rect x="46" y="108" width="20" height="34" rx="2" fill="none" stroke="#DC2626" stroke-width="2"/>
  <text x="38" y="129" text-anchor="end" font-size="10" font-weight="bold" fill="#DC2626">R</text>
  <line x1="56" y1="142" x2="56" y2="168" stroke="currentColor" stroke-width="2"/>
  <!-- Rod -->
  <line x1="184" y1="74" x2="184" y2="176" stroke="#2563EB" stroke-width="5"/>
  <text x="184" y="68" text-anchor="middle" font-size="9" font-weight="bold" fill="#2563EB">Rod (l)</text>
  <!-- Velocity -->
  <line x1="190" y1="125" x2="246" y2="125" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arr142)"/>
  <text x="220" y="116" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">v</text>
  <!-- Braking force -->
  <line x1="178" y1="125" x2="126" y2="125" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr142r)"/>
  <text x="148" y="116" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">F_B = B²l²v/R</text>
  <text x="155" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">ε = Blv | I = Blv/R | P = B²l²v²/R</text>
  <text x="155" y="216" text-anchor="middle" font-size="8" fill="#64748B">Vertical rails terminal speed: v_T = mgR / B²l²</text>
  <!-- Divider -->
  <line x1="312" y1="36" x2="312" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Rotating Disc / Rod -->
  <text x="472" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">ROTATING ROD / DISC (⊗ B)</text>
  <circle cx="472" cy="126" r="56" fill="#2563EB" fill-opacity="0.1" stroke="#2563EB" stroke-width="2"/>
  <circle cx="472" cy="126" r="4" fill="#DC2626"/>
  <line x1="472" y1="126" x2="522" y2="100" stroke="#B8860B" stroke-width="3"/>
  <text x="504" y="124" font-size="10" font-weight="bold" fill="#B8860B">R</text>
  <path d="M 540 100 A 68 68 0 0 1 540 152" fill="none" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr142)"/>
  <text x="562" y="130" font-size="10" font-weight="bold" fill="#0F9D58">ω</text>
  <text x="472" y="200" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">ε = ½ B ω R² (center → rim)</text>
  <text x="472" y="218" text-anchor="middle" font-size="8" fill="#64748B">Independent of number of fan blades!</text>
  <text x="472" y="232" text-anchor="middle" font-size="8" fill="#DC2626">Rod pivoted at center: ΔV(end-to-end) = 0</text>
</svg>

Diagram 14.3 — Self-Inductance, Mutual Inductance, Energy & LC Oscillations

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr143" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">LR Current Growth Curve &amp; LC Energy Oscillation Exchange</text>
  <!-- Left: LR Growth -->
  <text x="152" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LR CIRCUIT GROWTH (τ = L/R)</text>
  <line x1="50" y1="190" x2="50" y2="62" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr143)"/>
  <line x1="50" y1="190" x2="278" y2="190" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr143)"/>
  <text x="42" y="68" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">I</text>
  <text x="278" y="206" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">t</text>
  <line x1="50" y1="84" x2="272" y2="84" stroke="#B8860B" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="45" y="88" text-anchor="end" font-size="9" font-weight="bold" fill="#B8860B">I₀</text>
  <path d="M 50 190 Q 86 98 268 86" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <line x1="104" y1="123" x2="104" y2="190" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="104" y="205" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">τ</text>
  <text x="130" y="138" font-size="8" fill="#DC2626">0.63 I₀</text>
  <text x="160" y="222" text-anchor="middle" font-size="8" fill="#64748B">t=0: Open switch | t→∞: Short wire</text>
  <text x="160" y="234" text-anchor="middle" font-size="8" fill="#2563EB">U_L = ½LI² | L = μ_r μ₀ n² A l</text>
  <!-- Divider -->
  <line x1="306" y1="36" x2="306" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: LC Energy Exchange -->
  <text x="470" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LC OSCILLATIONS (ω = 1/√LC)</text>
  <line x1="340" y1="190" x2="340" y2="62" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr143)"/>
  <line x1="340" y1="190" x2="606" y2="190" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr143)"/>
  <text x="334" y="68" text-anchor="end" font-size="9" font-weight="bold" fill="currentColor">E</text>
  <text x="606" y="206" text-anchor="end" font-size="9" font-weight="bold" fill="currentColor">t</text>
  <line x1="340" y1="84" x2="596" y2="84" stroke="#B8860B" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="336" y="88" text-anchor="end" font-size="8" fill="#B8860B">E₀</text>
  <!-- Capacitor E_C = E0 cos^2 -->
  <path d="M 340 84 Q 372 84 404 137 Q 436 190 468 190 Q 500 190 532 137 Q 564 84 596 84" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <!-- Inductor E_L = E0 sin^2 -->
  <path d="M 340 190 Q 372 190 404 137 Q 436 84 468 84 Q 500 84 532 137 Q 564 190 596 190" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="5 3"/>
  <text x="468" y="207" text-anchor="middle" font-size="9" fill="#64748B">t = T/4: all in L | t = T/2: all in C</text>
  <text x="468" y="222" text-anchor="middle" font-size="9" fill="#2563EB">E_C = E₀cos²(ωt)</text>
  <text x="560" y="138" font-size="8" fill="#DC2626">E_L</text>
  <text x="468" y="234" text-anchor="middle" font-size="8" fill="#0F9D58">25% in L ⇒ sin(ωt)=½ ⇒ t = π√LC / 6</text>
</svg>

Diagram 14.4 — Alternating Current, RMS/Peak Values & Pure R, L, C Circuits

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr144" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr144r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr144b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr144g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">AC Phasor Phase Leads (R, L, C) &amp; Reactance vs Frequency (ω)</text>
  <!-- Left: 3 mini phasors -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">PHASORS (CCW ROTATION)</text>
  <!-- Pure R -->
  <line x1="40" y1="88" x2="108" y2="88" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arr144g)"/>
  <text x="74" y="79" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">R: V ∥ I (0°)</text>
  <!-- Pure L -->
  <line x1="150" y1="126" x2="212" y2="126" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr144b)"/>
  <line x1="150" y1="126" x2="150" y2="68" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr144r)"/>
  <text x="208" y="140" text-anchor="end" font-size="9" font-weight="bold" fill="#2563EB">I</text>
  <text x="142" y="74" text-anchor="end" font-size="9" font-weight="bold" fill="#DC2626">V_L</text>
  <text x="184" y="96" text-anchor="middle" font-size="8" fill="#B8860B">V leads 90°</text>
  <!-- Pure C -->
  <line x1="56" y1="168" x2="118" y2="168" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arr144b)"/>
  <line x1="56" y1="168" x2="56" y2="218" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr144r)"/>
  <text x="114" y="160" text-anchor="end" font-size="9" font-weight="bold" fill="#2563EB">I</text>
  <text x="48" y="216" text-anchor="end" font-size="9" font-weight="bold" fill="#DC2626">V_C</text>
  <text x="128" y="198" text-anchor="middle" font-size="8" fill="#B8860B">I leads 90°</text>
  <text x="150" y="232" text-anchor="middle" font-size="8" fill="#64748B">Sine RMS = I₀/√2 | Ramp RMS = I₀/√3</text>
  <!-- Divider -->
  <line x1="276" y1="36" x2="276" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: X_L and X_C vs omega -->
  <text x="456" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">REACTANCE vs FREQUENCY (ω)</text>
  <line x1="318" y1="194" x2="318" y2="58" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr144)"/>
  <line x1="318" y1="194" x2="606" y2="194" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr144)"/>
  <text x="310" y="64" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">X</text>
  <text x="606" y="210" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">ω</text>
  <!-- X_L linear -->
  <line x1="318" y1="194" x2="574" y2="66" stroke="#DC2626" stroke-width="2.4"/>
  <text x="530" y="76" font-size="9" font-weight="bold" fill="#DC2626">X_L = ωL (linear)</text>
  <!-- X_C hyperbola -->
  <path d="M 332 64 Q 368 158 588 182" fill="none" stroke="#2563EB" stroke-width="2.4"/>
  <text x="532" y="170" font-size="9" font-weight="bold" fill="#2563EB">X_C = 1/ωC</text>
  <!-- Resonance crossing -->
  <circle cx="424" cy="141" r="4" fill="#0F9D58"/>
  <line x1="424" y1="141" x2="424" y2="194" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="424" y="209" text-anchor="middle" font-size="9" font-weight="bold" fill="#0F9D58">ω₀ = 1/√LC</text>
  <text x="460" y="229" text-anchor="middle" font-size="8" fill="#64748B">DC (ω=0): X_L=0 (short), X_C=∞ (open)</text>
</svg>

Diagram 14.5 — Series LCR Circuit, Resonance, Power Factor & Transformers

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr145" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
    </marker>
    <marker id="arr145g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Series LCR Impedance Triangle &amp; Resonance Current Curve</text>
  <!-- Left: Impedance triangle -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">IMPEDANCE TRIANGLE</text>
  <line x1="60" y1="176" x2="226" y2="176" stroke="#0F9D58" stroke-width="2.6"/>
  <line x1="226" y1="176" x2="226" y2="76" stroke="#DC2626" stroke-width="2.6"/>
  <line x1="60" y1="176" x2="226" y2="76" stroke="#2563EB" stroke-width="2.6"/>
  <text x="143" y="194" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">R</text>
  <text x="234" y="128" font-size="10" font-weight="bold" fill="#DC2626">X_L - X_C</text>
  <text x="130" y="114" text-anchor="end" font-size="10" font-weight="bold" fill="#2563EB">Z = √(R² + X²)</text>
  <text x="98" y="166" font-size="10" font-weight="bold" fill="#B8860B">ϕ</text>
  <text x="150" y="216" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">cosϕ = R/Z | P_avg = V_rms I_rms cosϕ</text>
  <text x="150" y="230" text-anchor="middle" font-size="8" fill="#64748B">Transformer: V_s/V_p = N_s/N_p, η = V_sI_s / V_pI_p</text>
  <!-- Divider -->
  <line x1="306" y1="36" x2="306" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Resonance Curve -->
  <text x="468" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">RESONANCE CURVE (I_0 vs ω)</text>
  <line x1="340" y1="192" x2="340" y2="58" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr145)"/>
  <line x1="340" y1="192" x2="606" y2="192" stroke="currentColor" stroke-width="1.5" marker-end="url(#arr145)"/>
  <text x="332" y="64" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">I₀</text>
  <text x="606" y="208" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">ω</text>
  <!-- Sharp (small R) -->
  <path d="M 352 188 Q 434 184 468 70 Q 502 184 584 188" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <!-- Broad (large R) -->
  <path d="M 352 186 Q 422 170 468 122 Q 514 170 584 186" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="468" y1="70" x2="468" y2="192" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="468" y="208" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">ω₀ = 1/√LC</text>
  <text x="492" y="82" font-size="8" font-weight="bold" fill="#0F9D58">Low R (High Q)</text>
  <text x="518" y="138" font-size="8" fill="#DC2626">High R (Low Q)</text>
  <text x="468" y="227" text-anchor="middle" font-size="8" fill="#64748B">At resonance: Z = R, cosϕ = 1, Q = (1/R)√(L/C)</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
