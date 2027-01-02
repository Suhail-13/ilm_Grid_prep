# Physics Unit 13 Summary — Unit 13: Magnetic Effects of Current and Magnetism (Sequence 13 of 20 — Official Unit 13)

Subject: Physics · Unit 13 (P13) · Estimated Recall: 10 min · Weightage: High (226 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 13.1 — Biot-Savart Law & Magnetic Field of Currents
Every moving electric charge creates an invisible swirling magnetic field around itself—think of holding a straight wire carrying current and wrapping your **right-hand fingers** around it while your thumb points along the current: your...
Magnetic field $d\vec B$ at displacement $\vec r$ from a tiny current element $I\,d\vec l$:
$$d\vec B = \frac{\mu_0}{4\pi}\frac{I(d\vec l \times \vec r)}{r^3}, \qquad |d\vec B| = \frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^2}$$

Topic 13.2 — Ampere's Circuital Law, Thick Wire, Coaxial Cable & Solenoid
Just like Gauss's law gives a magic shortcut for symmetric electric fields, **Ampere's Circuital Law** gives a magic shortcut for symmetric magnetic fields!
$$\oint \vec B \cdot d\vec l = \mu_0 I_{\text{enclosed}}$$
(Note: Ampere's law and Biot-Savart law are equivalent for steady currents—Ampere's law holds for steady currents and generalizes via Maxwell's displacement current when fields vary with time.)

Topic 13.3 — Lorentz Force & Motion of Charged Particles in $\vec E$ and $\vec B$
Magnetic fields act like an **invisible guardrail that can only steer, never push faster or slower!** Because the magnetic force always points **strictly perpendicular** to a moving charge's velocity, it bends a fast proton into a clean...
$$\vec F = q\vec E + q(\vec v \times \vec B)$$
Magnetic force magnitude: $F_B = qvB\sin\theta$ ($\vec F_B \perp \vec v$ and $\vec F_B \perp \vec B$).

Topic 13.4 — Force on Current-Carrying Wires, Torque & Moving Coil Galvanometer
Every electric fan, washing machine drum, and loudspeaker runs on one simple discovery: if a magnetic field pushes on **one** moving electron, it pushes on the **whole copper wire** carrying billions of electrons!
$$\vec F = I(\vec L_{\text{eff}} \times \vec B), \qquad F = ILB\sin\theta$$
**Closed loop in uniform $\vec B$:** $\vec L_{\text{eff}} = \vec 0 \implies$ net translational force on ANY closed planar loop in a uniform field is **ZERO**!

Topic 13.5 — Bar Magnet, Magnetic Dipole & Magnetic Properties of Matter
Snap a refrigerator bar magnet straight in half expecting to hold a lonely North pole in your left hand and a South pole in your right—impossible!
Pole strength $q_m$ ($\text{A}\cdot\text{m}$), magnetic length $2l$: magnetic dipole moment $M = q_m(2l)$ ($\text{A}\cdot\text{m}^2$ or $\text{J/T}$), pointing from **S to N** inside the magnet.
**Bending a thin magnetic strip of length $L$** into a semicircular arc ($L = \pi r$): new straight end-to-end separation is $2r = \frac{2L}{\pi}$, so **$M_{\text{new}} = \frac{2}{\pi}M$**!

• Key Formulas & Conditions:
Topic 13.1: **Biot-Savart:** $d\vec B = \frac{\mu_0}{4\pi}\frac{I(d\vec l \times \vec r)}{r^3}$; $\frac{\mu_0}{4\pi} = 10^{-7}\text{ T}\cdot\text{m/A}$.
Topic 13.1: **Straight wire:** $B = \frac{\mu_0 I}{4\pi d}(\sin\theta_1 + \sin\theta_2)$.
Topic 13.1: **Circular arc ($\theta$ rad):** $B = \frac{\mu_0 I\theta}{4\pi R}$; full loop $B_c = \frac{\mu_0 NI}{2R}$.
Topic 13.1: **Axial ratio:** $\frac{B(x)}{B_c} = \left(1 + \frac{x^2}{R^2}\right)^{-3/2}$.
Topic 13.2: **Ampere's law:** $\oint \vec B\cdot d\vec l = \mu_0 I_{\text{enc}}$.
Topic 13.2: **Solid wire ($a$):** $B(r < a) = \frac{\mu_0 Ir}{2\pi a^2}$; $B(r \ge a) = \frac{\mu_0 I}{2\pi r}$.
Topic 13.2: **Long solenoid:** $B = \mu_0 n I$, $H = nI$, $B_{\text{end}} = \frac{1}{2}\mu_0 nI$.
Topic 13.2: **Magnetic energy in solenoid:** $U = \frac{B^2 A l}{2\mu_0 \mu_r}$.
Topic 13.3: **Lorentz force:** $\vec F = q(\vec E + \vec v \times \vec B)$.
Topic 13.3: **Circular orbit ($\theta = 90^\circ$):** $r = \frac{mv}{qB} = \frac{\sqrt{2mK}}{qB} = \frac{\sqrt{2mqV}}{qB}$; $T = \frac{2\pi m}{qB}$.
Topic 13.3: **Helix:** $r = \frac{mv\sin\theta}{qB}$, $\text{Pitch} = v\cos\theta \cdot \frac{2\pi m}{qB}$.
Topic 13.3: **Velocity selector:** $E = vB$.

• Common Mistakes / Exam Traps:
Topic 13.1: **Forgetting factor of $\pi$ in $B_c$ vs $B_{\text{wire}}$:** Circular loop center is $\frac{\mu_0 I}{2R}$ (**NO $\pi$** in denominator!). Straight infinite wire is $\frac{\mu_0 I}{2\pi d}$ (**HAS $\pi$**!).
Topic 13.1: **Using degrees instead of radians in arc formula:** For a $60^\circ$ arc, substitute $\theta = \pi/3$, NOT $60$!
Topic 13.2: **Using $n = 8\text{ per cm}$ instead of $800\text{ per m}$:** Always convert turns per cm to turns per metre by multiplying by **$100$**!
Topic 13.2: **Saying $B$ is maximum at the center of a solid wire:** Opposite! At the center $I_{\text{enc}} = 0 \implies B = 0$! Peak $B$ lies at the **surface** ($r = a$).
Topic 13.3: **Forgetting the minus sign on electron force:** $\vec v = v\hat i$ and $\vec B = -B\hat k$ gives $\vec v \times \vec B = +vB\hat j$, so for an **electron** ($-e$), force points along **$-\hat j$**!
Topic 13.3: **Saying faster particles take longer to circle in $B$:** False! $T = \frac{2\pi m}{qB}$ is completely **independent of $v$ and $r$**!
Topic 13.4: **Using the angle of the coil **plane** instead of the **normal** $\vec M$:** When the coil **plane** is **perpendicular** to $\vec B$, the **normal $\vec M$** is **parallel** to $\vec B$ ($\theta = 0^\circ$, $\tau =...
Topic 13.4: **Reversing attract/repel for parallel wires:** Opposite of charges! **Like-direction currents ATTRACT**; opposite-direction currents REPEL!

• Quick Shortcuts:
Topic 13.1: $x = \frac{3}{4}R \implies B/B_c = (4/5)^3 = \frac{64}{125}$.
Topic 13.1: $x = R \implies B/B_c = \frac{1}{2\sqrt{2}} = \frac{1}{\sqrt{8}}$.
Topic 13.2: **Solid wire equal-field pair:** For $r_1 = a/k$ (inside) and $r_2 = ka$ (outside), $B(r_1) = B(r_2) = B_{\max}/k$! (Example: $r_1 = a/2$ and $r_2 = 2a$ both give $B_{\max}/2$!)
Topic 13.2: **Solenoid turns length trick:** Notice $4\pi \times 10^{-7}$ cancels clean numbers like $6.28 \times 10^{-3}$ ($\approx 2\pi\times 10^{-3}$) or $2.9\times 10^{-4}$ with $I = 0.29\text{ A}$!
Topic 13.3: Same $K$: $p : d : \alpha = 1 : \sqrt{2} : 1$.
Topic 13.3: Same $V$: $p : d : \alpha = 1 : \sqrt{2} : \sqrt{2}$.
Topic 13.4: **Quick $F/L$ constant:** $\frac{\mu_0}{2\pi} = 2\times 10^{-7}\text{ N/A}^2$! So $F/L = 2\times 10^{-7}\frac{I_1 I_2}{d}$ instantly!
Topic 13.4: **Non-uniform square loop force:** For $\vec B = B_0(1 + kx)\hat k$ and square side $a$, $F_{\text{net}} = I B_0 k a^3$!

• Key Diagrams / Takeaways:
Diagram 13.1 — Biot-Savart Law & Magnetic Field of Currents

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr131" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr131b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Biot-Savart Law: Finite Straight Wire &amp; Circular Loop Axial Field</text>
  <!-- Left: Finite wire -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">FINITE STRAIGHT WIRE</text>
  <line x1="78" y1="64" x2="78" y2="190" stroke="#DC2626" stroke-width="3" marker-end="url(#arr131)"/>
  <text x="66" y="130" text-anchor="end" font-size="10" font-weight="bold" fill="#DC2626">I</text>
  <line x1="78" y1="126" x2="210" y2="126" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="144" y="119" text-anchor="middle" font-size="9" fill="#64748B">d</text>
  <line x1="78" y1="68" x2="210" y2="126" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="3 2"/>
  <line x1="78" y1="186" x2="210" y2="126" stroke="#2563EB" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="172" y="116" font-size="9" fill="#2563EB">θ₁</text>
  <text x="172" y="142" font-size="9" fill="#2563EB">θ₂</text>
  <circle cx="210" cy="126" r="5" fill="#0F9D58"/>
  <text x="220" y="130" font-size="10" font-weight="bold" fill="#0F9D58">P (⊗)</text>
  <text x="150" y="212" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">B = (μ₀I / 4πd)(sinθ₁ + sinθ₂)</text>
  <text x="150" y="227" text-anchor="middle" font-size="8" fill="#64748B">Infinite: μ₀I/2πd | Semi-inf: μ₀I/4πd</text>
  <!-- Divider -->
  <line x1="296" y1="36" x2="296" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Circular Loop Axis -->
  <text x="468" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">CIRCULAR LOOP AXIS (R)</text>
  <ellipse cx="384" cy="126" rx="22" ry="56" fill="none" stroke="#DC2626" stroke-width="2.5"/>
  <line x1="384" y1="126" x2="574" y2="126" stroke="currentColor" stroke-width="1.4"/>
  <line x1="384" y1="70" x2="384" y2="126" stroke="#B8860B" stroke-width="1.8"/>
  <text x="372" y="102" text-anchor="end" font-size="10" font-weight="bold" fill="#B8860B">R</text>
  <line x1="384" y1="70" x2="528" y2="126" stroke="#64748B" stroke-width="1.3" stroke-dasharray="3 2"/>
  <text x="456" y="142" text-anchor="middle" font-size="10" fill="currentColor">x</text>
  <circle cx="528" cy="126" r="4" fill="#2563EB"/>
  <line x1="528" y1="126" x2="584" y2="126" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arr131b)"/>
  <text x="560" y="114" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">B(x)</text>
  <text x="498" y="118" font-size="9" fill="#64748B">θ</text>
  <text x="468" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">B(x) = μ₀NIR² / [2(R²+x²)^(3/2)]</text>
  <text x="468" y="214" text-anchor="middle" font-size="9" fill="#0F9D58">B(x) / B_center = [1 + (x/R)²]^(-3/2) = sin³θ</text>
  <text x="468" y="229" text-anchor="middle" font-size="8" fill="#64748B">x = R ⇒ B_c/2√2 | x = √3R ⇒ B_c/8</text>
</svg>

Diagram 13.2 — Ampere's Circuital Law, Thick Wire, Coaxial Cable & Solenoid

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr132" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Ampere's Law: B(r) for Solid Wire &amp; Uniform Solenoid Field</text>
  <!-- Left: B(r) graph -->
  <text x="160" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">SOLID CYLINDRICAL WIRE (r = a)</text>
  <line x1="50" y1="192" x2="50" y2="62" stroke="currentColor" stroke-width="1.5"/>
  <line x1="50" y1="192" x2="296" y2="192" stroke="currentColor" stroke-width="1.5"/>
  <text x="42" y="68" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">B</text>
  <text x="296" y="208" text-anchor="end" font-size="10" font-weight="bold" fill="currentColor">r</text>
  <!-- Linear inside -->
  <line x1="50" y1="192" x2="146" y2="74" stroke="#DC2626" stroke-width="2.5"/>
  <!-- 1/r outside -->
  <path d="M 146 74 Q 186 146 286 172" fill="none" stroke="#2563EB" stroke-width="2.5"/>
  <!-- B_max/2 line -->
  <line x1="50" y1="133" x2="240" y2="133" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="4 3"/>
  <circle cx="98" cy="133" r="3.5" fill="#0F9D58"/>
  <circle cx="204" cy="133" r="3.5" fill="#0F9D58"/>
  <line x1="146" y1="74" x2="146" y2="192" stroke="#64748B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="146" y="208" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">a</text>
  <text x="98" y="208" text-anchor="middle" font-size="8" fill="#0F9D58">a/2</text>
  <text x="204" y="208" text-anchor="middle" font-size="8" fill="#0F9D58">2a</text>
  <text x="108" y="102" text-anchor="end" font-size="9" font-weight="bold" fill="#DC2626">∝ r</text>
  <text x="224" y="114" font-size="9" font-weight="bold" fill="#2563EB">∝ 1/r</text>
  <text x="146" y="66" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">B_max = μ₀I/2πa</text>
  <text x="165" y="229" text-anchor="middle" font-size="8" fill="#64748B">B = 0 at axis | B_max/2 at a/2 and 2a</text>
  <!-- Divider -->
  <line x1="320" y1="36" x2="320" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Solenoid -->
  <text x="480" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LONG SOLENOID (n = N / L)</text>
  <rect x="356" y="82" width="248" height="84" rx="4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 3"/>
  <!-- Coil loops -->
  <path d="M 380 82 L 392 166 M 412 82 L 424 166 M 444 82 L 456 166 M 476 82 L 488 166 M 508 82 L 520 166 M 540 82 L 552 166 M 572 82 L 584 166" stroke="#B8860B" stroke-width="2"/>
  <!-- Uniform B arrows inside -->
  <line x1="368" y1="108" x2="592" y2="108" stroke="#2563EB" stroke-width="2" marker-end="url(#arr132)"/>
  <line x1="368" y1="126" x2="592" y2="126" stroke="#2563EB" stroke-width="2" marker-end="url(#arr132)"/>
  <line x1="368" y1="144" x2="592" y2="144" stroke="#2563EB" stroke-width="2" marker-end="url(#arr132)"/>
  <text x="480" y="75" text-anchor="middle" font-size="9" fill="#64748B">B_out ≈ 0 outside</text>
  <text x="480" y="192" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">B = μ₀ n I (end = ½μ₀nI)</text>
  <text x="480" y="210" text-anchor="middle" font-size="9" fill="#0F9D58">With core: B = μ₀μ_r n I | H = nI</text>
  <text x="480" y="227" text-anchor="middle" font-size="8" fill="#64748B">Energy density: u_B = B² / (2μ₀μ_r)</text>
</svg>

Diagram 13.3 — Lorentz Force & Motion of Charged Particles in $\vec E$ and $\vec B$

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr133" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr133r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr133g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Circular Path, Helical Pitch &amp; Crossed-Field Velocity Selector</text>
  <!-- Left: Circular Path (B into page) -->
  <text x="115" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">v ⊥ B (CIRCLE)</text>
  <text x="58" y="68" font-size="10" fill="#64748B">⊗ B (into page)</text>
  <circle cx="116" cy="128" r="50" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="116" cy="178" r="5" fill="#DC2626"/>
  <line x1="116" y1="178" x2="160" y2="178" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr133g)"/>
  <text x="148" y="193" font-size="9" font-weight="bold" fill="#0F9D58">v (+q)</text>
  <line x1="116" y1="178" x2="116" y2="136" stroke="#DC2626" stroke-width="2" marker-end="url(#arr133r)"/>
  <text x="122" y="154" font-size="9" font-weight="bold" fill="#DC2626">F=qvB</text>
  <text x="116" y="213" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">r = mv / qB | T = 2πm / qB</text>
  <text x="116" y="228" text-anchor="middle" font-size="8" fill="#64748B">W_mag = 0 (KE constant)</text>
  <!-- Divider 1 -->
  <line x1="216" y1="36" x2="216" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Middle: Helix -->
  <text x="330" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">0° &lt; θ &lt; 90° (HELIX)</text>
  <line x1="234" y1="126" x2="424" y2="126" stroke="#64748B" stroke-width="1.4" marker-end="url(#arr133)"/>
  <text x="424" y="116" text-anchor="end" font-size="9" font-weight="bold" fill="#2563EB">B (axis)</text>
  <path d="M 244 126 C 254 66, 286 66, 294 126 C 302 186, 334 186, 344 126 C 354 66, 386 66, 396 126" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <line x1="244" y1="186" x2="344" y2="186" stroke="#B8860B" stroke-width="1.6" marker-start="url(#arr133)" marker-end="url(#arr133)"/>
  <text x="294" y="201" text-anchor="middle" font-size="9" font-weight="bold" fill="#B8860B">Pitch = v cosθ · T</text>
  <text x="330" y="220" text-anchor="middle" font-size="9" fill="currentColor">r = mv sinθ / qB</text>
  <!-- Divider 2 -->
  <line x1="442" y1="36" x2="442" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: Velocity Selector -->
  <text x="536" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">VELOCITY SELECTOR</text>
  <line x1="466" y1="128" x2="604" y2="128" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arr133g)"/>
  <circle cx="516" cy="128" r="5" fill="#2563EB"/>
  <line x1="516" y1="123" x2="516" y2="76" stroke="#DC2626" stroke-width="2" marker-end="url(#arr133r)"/>
  <text x="524" y="88" font-size="9" font-weight="bold" fill="#DC2626">qE (up)</text>
  <line x1="516" y1="133" x2="516" y2="180" stroke="#2563EB" stroke-width="2" marker-end="url(#arr133)"/>
  <text x="524" y="176" font-size="9" font-weight="bold" fill="#2563EB">qvB (down)</text>
  <text x="536" y="208" text-anchor="middle" font-size="10" font-weight="bold" fill="currentColor">qE = qvB ⇒ v = E / B</text>
  <text x="536" y="226" text-anchor="middle" font-size="8" fill="#64748B">Undeflected regardless of q or m!</text>
</svg>

Diagram 13.4 — Force on Current-Carrying Wires, Torque & Moving Coil Galvanometer

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr134" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
    <marker id="arr134g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F9D58"/>
    </marker>
    <marker id="arr134b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Parallel Wires, Magnetic Torque on Coil &amp; MCG Radial Field</text>
  <!-- Panel 1: Parallel Wires -->
  <text x="108" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">PARALLEL WIRES</text>
  <line x1="64" y1="68" x2="64" y2="178" stroke="#2563EB" stroke-width="2.5" marker-start="url(#arr134b)"/>
  <line x1="148" y1="68" x2="148" y2="178" stroke="#2563EB" stroke-width="2.5" marker-start="url(#arr134b)"/>
  <text x="52" y="102" text-anchor="end" font-size="10" font-weight="bold" fill="#2563EB">I₁</text>
  <text x="160" y="102" font-size="10" font-weight="bold" fill="#2563EB">I₂</text>
  <line x1="68" y1="132" x2="96" y2="132" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr134g)"/>
  <line x1="144" y1="132" x2="116" y2="132" stroke="#0F9D58" stroke-width="2" marker-end="url(#arr134g)"/>
  <text x="106" y="152" text-anchor="middle" font-size="8" font-weight="bold" fill="#0F9D58">ATTRACT (same dir.)</text>
  <text x="106" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">F/L = μ₀I₁I₂ / 2πd</text>
  <text x="106" y="216" text-anchor="middle" font-size="8" fill="#DC2626">Opposite currents ⇒ REPEL</text>
  <text x="106" y="230" text-anchor="middle" font-size="8" fill="#64748B">Open curve: use L_eff chord</text>
  <!-- Divider 1 -->
  <line x1="212" y1="36" x2="212" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Panel 2: Current Loop Torque -->
  <text x="322" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">LOOP TORQUE (M = NIA)</text>
  <line x1="234" y1="126" x2="412" y2="126" stroke="#64748B" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arr134b)"/>
  <text x="412" y="116" text-anchor="end" font-size="9" font-weight="bold" fill="#2563EB">B</text>
  <line x1="286" y1="168" x2="358" y2="86" stroke="currentColor" stroke-width="3.5"/>
  <line x1="322" y1="127" x2="282" y2="88" stroke="#DC2626" stroke-width="2.2" marker-end="url(#arr134)"/>
  <text x="272" y="84" text-anchor="end" font-size="9" font-weight="bold" fill="#DC2626">M (⊥ plane)</text>
  <text x="342" y="119" font-size="9" font-weight="bold" fill="#B8860B">θ</text>
  <text x="322" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">τ = MB sinθ | U = -MB cosθ</text>
  <text x="322" y="216" text-anchor="middle" font-size="8" fill="#0F9D58">Plane ⊥ B ⇒ θ = 0° (stable!)</text>
  <text x="322" y="230" text-anchor="middle" font-size="8" fill="#DC2626">Plane ∥ B ⇒ θ = 90° (τ_max!)</text>
  <!-- Divider 2 -->
  <line x1="432" y1="36" x2="432" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Panel 3: MCG Radial -->
  <text x="536" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">MCG (RADIAL B)</text>
  <path d="M 458 76 A 56 56 0 0 1 458 176" fill="none" stroke="#DC2626" stroke-width="3"/>
  <path d="M 614 76 A 56 56 0 0 0 614 176" fill="none" stroke="#2563EB" stroke-width="3"/>
  <text x="454" y="128" text-anchor="end" font-size="10" font-weight="bold" fill="#DC2626">N</text>
  <text x="618" y="128" text-anchor="start" font-size="10" font-weight="bold" fill="#2563EB">S</text>
  <circle cx="536" cy="126" r="24" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.8"/>
  <text x="536" y="130" text-anchor="middle" font-size="8" font-weight="bold" fill="#B8860B">Core</text>
  <line x1="480" y1="126" x2="510" y2="126" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arr134g)"/>
  <line x1="562" y1="126" x2="592" y2="126" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#arr134g)"/>
  <text x="536" y="198" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">τ = NIAB = Cθ</text>
  <text x="536" y="214" text-anchor="middle" font-size="9" fill="#0F9D58">S_I = NBA/C | S_V = S_I/R</text>
  <text x="536" y="229" text-anchor="middle" font-size="8" fill="#64748B">Linear scale (sin 90° = 1)</text>
</svg>

Diagram 13.5 — Bar Magnet, Magnetic Dipole & Magnetic Properties of Matter

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr135" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563EB"/>
    </marker>
    <marker id="arr135r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#DC2626"/>
    </marker>
  </defs>
  <text x="320" y="22" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Closed Magnetic Field Loops &amp; Dia / Para / Ferro Susceptibility Behaviour</text>
  <!-- Left: Bar Magnet closed loops -->
  <text x="150" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">CLOSED LOOPS (NO MONOPOLES)</text>
  <rect x="92" y="108" width="58" height="32" fill="#2563EB" fill-opacity="0.25" stroke="#2563EB" stroke-width="2"/>
  <rect x="150" y="108" width="58" height="32" fill="#DC2626" fill-opacity="0.25" stroke="#DC2626" stroke-width="2"/>
  <text x="121" y="129" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">S</text>
  <text x="179" y="129" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">N</text>
  <!-- Top loop -->
  <path d="M 208 116 C 266 56, 34 56, 92 116" fill="none" stroke="#B8860B" stroke-width="2"/>
  <polygon points="145,71 156,66 156,76" fill="#B8860B"/>
  <!-- Bottom loop -->
  <path d="M 208 132 C 266 192, 34 192, 92 132" fill="none" stroke="#B8860B" stroke-width="2"/>
  <polygon points="145,177 156,172 156,182" fill="#B8860B"/>
  <!-- Inside S -> N -->
  <line x1="128" y1="124" x2="170" y2="124" stroke="#0F9D58" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#arr135)"/>
  <text x="150" y="206" text-anchor="middle" font-size="9" font-weight="bold" fill="currentColor">∮ B · dA = 0 always</text>
  <text x="150" y="222" text-anchor="middle" font-size="8" fill="#64748B">Outside: N → S | Inside: S → N</text>
  <text x="150" y="234" text-anchor="middle" font-size="8" fill="#B8860B">Bent semicircle: M' = 2M / π</text>
  <!-- Divider -->
  <line x1="296" y1="36" x2="296" y2="232" stroke="#64748B" stroke-width="1" stroke-dasharray="4 4"/>
  <!-- Right: 3 columns summary -->
  <text x="468" y="45" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">MAGNETIC MATERIALS (μ_r = 1 + χ)</text>
  <rect x="314" y="60" width="96" height="148" rx="6" fill="none" stroke="#2563EB" stroke-width="1.6"/>
  <text x="362" y="80" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">DIAMAGNETIC</text>
  <text x="362" y="102" text-anchor="middle" font-size="9" fill="currentColor">χ &lt; 0 (small)</text>
  <text x="362" y="120" text-anchor="middle" font-size="9" fill="currentColor">0 ≤ μ_r &lt; 1</text>
  <text x="362" y="140" text-anchor="middle" font-size="8" fill="#64748B">Weakly repelled</text>
  <text x="362" y="158" text-anchor="middle" font-size="8" fill="#64748B">T-independent</text>
  <text x="362" y="182" text-anchor="middle" font-size="8" fill="#2563EB">Cu, Bi, H₂O, Au</text>
  <rect x="420" y="60" width="96" height="148" rx="6" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="468" y="80" text-anchor="middle" font-size="10" font-weight="bold" fill="#0F9D58">PARAMAGNETIC</text>
  <text x="468" y="102" text-anchor="middle" font-size="9" fill="currentColor">χ &gt; 0 (small)</text>
  <text x="468" y="120" text-anchor="middle" font-size="9" fill="currentColor">μ_r slightly &gt; 1</text>
  <text x="468" y="140" text-anchor="middle" font-size="8" fill="#64748B">Weakly attracted</text>
  <text x="468" y="158" text-anchor="middle" font-size="8" fill="#0F9D58">Curie: χ = C/T</text>
  <text x="468" y="182" text-anchor="middle" font-size="8" fill="#0F9D58">Al, Na, O₂, Mg</text>
  <rect x="526" y="60" width="98" height="148" rx="6" fill="none" stroke="#DC2626" stroke-width="1.6"/>
  <text x="575" y="80" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">FERROMAGNETIC</text>
  <text x="575" y="102" text-anchor="middle" font-size="9" fill="currentColor">χ ≫ 1 (huge)</text>
  <text x="575" y="120" text-anchor="middle" font-size="9" fill="currentColor">μ_r ≫ 1</text>
  <text x="575" y="140" text-anchor="middle" font-size="8" fill="#64748B">Domains form</text>
  <text x="575" y="158" text-anchor="middle" font-size="8" fill="#DC2626">T &gt; T_C ⇒ Para</text>
  <text x="575" y="182" text-anchor="middle" font-size="8" fill="#DC2626">Fe, Ni, Co, Steel</text>
  <text x="468" y="229" text-anchor="middle" font-size="8" fill="#64748B">Coercivity demagnetizing solenoid: H_c = n I</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 10 min.
