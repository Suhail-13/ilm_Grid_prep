# Physics Unit 05 Summary — Unit 05: Rotational Motion (Sequence 05 of 20 — Official Unit 05)

Subject: Physics · Unit 05 (P05) · Estimated Recall: 12 min · Weightage: High (272 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 5.1 — Centre of Mass (Two-Particle, Discrete, Continuous Bodies & Cavities)
Balance a cricket bat horizontally on one finger: you cannot place your finger at the exact geometric middle—you must slide it closer to the heavy wooden blade!
For particles of masses $m_1, m_2, \dots$ at positions $\vec{r}_1, \vec{r}_2, \dots$:
$$\vec{r}_{\text{cm}} = \frac{\sum m_i \vec{r}_i}{\sum m_i}, \qquad x_{\text{cm}} = \frac{\sum m_i x_i}{M}, \qquad y_{\text{cm}} = \frac{\sum m_i y_i}{M}, \qquad z_{\text{cm}} = \frac{\sum m_i z_i}{M}$$

Topic 5.2 — Rotational Kinematics, Moment of Inertia & Radius of Gyration
Try swinging a cricket bat held normally by the thin handle vs flipping it around and holding it by the heavy blade: the **exact same bat** feels drastically easier to whip around when the heavy blade sits **close** to your hands!
Replace $x \to \theta$ (rad), $v \to \omega$ (rad/s), $a \to \alpha$ ($\text{rad/s}^2$):
$$\omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} = \omega\frac{d\omega}{d\theta}$$

Topic 5.3 — Parallel & Perpendicular Axes Theorems, Composite Bodies & Cavities
Suppose you already know the spin inertia of a dinner plate about its centre ($I_{\text{cm}}$).
For any axis parallel to an axis passing through the **centre of mass (COM)** at perpendicular distance $d$:
$$I = I_{\text{cm}} + Md^2$$

Topic 5.4 — Torque, Rotational Equilibrium & Rotational Newton's Second Law
Try pushing a heavy wooden door open right next to the hinges—you have to shove with huge force!
Cross product of position vector $\vec{r}$ (drawn **from pivot $O$ to the point where $\vec{F}$ acts**) and force $\vec{F}$:
$$\vec{\tau} = \vec{r} \times \vec{F} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ x & y & z \\ F_x & F_y & F_z \end{vmatrix}, \qquad |\vec{\tau}| = rF\sin\theta = F\,r_\perp$$

Topic 5.5 — Angular Momentum, Conservation & Pure Rolling Motion
Watch an ice skater spinning slowly with arms stretched wide: the moment she pulls her arms tightly to her chest, she turns into a dizzying blur!
For a particle: $\vec{L} = \vec{r}\times\vec{p} = m(\vec{r}\times\vec{v})$, magnitude $L = mvr_\perp = mvr\sin\theta$.
*Axial vector (pseudovector):* Under spatial inversion $\vec{r} \to -\vec{r}$ (which also sends $\vec{p} \to -\vec{p}$), $\vec{L}' = (-\vec{r})\times(-\vec{p}) = +\vec{L}$ — **does NOT flip sign**!

• Key Formulas & Conditions:
Topic 5.1: **Discrete COM:** $\vec{r}_{\text{cm}} = \frac{\sum m_i \vec{r}_i}{\sum m_i}$
Topic 5.1: **Continuous COM:** $x_{\text{cm}} = \frac{\int x\,dm}{\int dm}$
Topic 5.1: **Cavity COM:** $\vec{r}_{\text{cm}} = \frac{M_0\vec{r}_0 - m_c\vec{r}_c}{M_0 - m_c}$
Topic 5.1: **COM acceleration:** $\vec{a}_{\text{cm}} = \frac{\vec{F}_{\text{ext,net}}}{M}$ (unaffected by internal forces)
Topic 5.2: **Moment of inertia:** $I = \sum m_i r_i^2 = \int r^2\,dm$; **Radius of gyration:** $K = \sqrt{\frac{I}{M}}$
Topic 5.2: **Constant-$\alpha$ kinematics:** $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \frac{1}{2}\alpha t^2$, $\omega^2 = \omega_0^2 + 2\alpha\theta$
Topic 5.2: **Same-material disc scaling ($t$ thickness, $R$ radius):** $M = \rho\pi R^2 t \implies I = \frac{1}{2}\rho\pi R^4 t \propto R^4 t$!
Topic 5.2: **Same-material solid sphere scaling:** $M \propto R^3 \implies I \propto R^5$!
Topic 5.3: **Parallel axis theorem:** $I = I_{\text{cm}} + Md^2$ ($K^2 = K_{\text{cm}}^2 + d^2$)
Topic 5.3: **Perpendicular axis theorem (2D lamina only):** $I_z = I_x + I_y$
Topic 5.3: **Cavity MOI:** $I_{\text{rem}} = I_{\text{whole}} - (I_{c,\text{cm}} + m_c d^2)$
Topic 5.3: **Composite system:** $I_{\text{total}} = I_1 + I_2 + \dots$ about the same common axis

• Common Mistakes / Exam Traps:
Topic 5.1: **Using radius ratio instead of **area** or **volume** ratio for holes:** Cutting a disc of radius $R/4$ removes area $\frac{1}{16}$ (NOT $\frac{1}{4}$)! Cutting a sphere of radius $R/2$ removes volume $\frac{1}{8}$!
Topic 5.1: **Putting $+$ instead of $-$ in the cavity formula:** Both numerator AND denominator subtract the cavity ($M_0 - m_c$)!
Topic 5.2: **Using $I \propto R^2$ when comparing two discs/spheres of the SAME material!** Mass **also** grows with $R$! Same-density discs give $I \propto R^4 t$; same-density spheres give **$I \propto R^5$**!
Topic 5.2: **Mixing up hollow sphere ($\frac{2}{3}$) and solid sphere ($\frac{2}{5}$):** Solid has mass packed closer to the axis, so $\frac{2}{5} < \frac{2}{3}$!
Topic 5.3: **Applying Perpendicular Axis Theorem to a sphere or cylinder:** It works **only** for infinitely thin flat sheets lying in one plane!
Topic 5.3: **Shifting from a non-COM axis directly using $I_2 = I_1 + Md^2$:** Always jump **back to the COM** first ($I_1 \to I_{\text{cm}} \to I_2$)!
Topic 5.4: **Computing $\vec{F}\times\vec{r}$ instead of $\vec{r}\times\vec{F}$:** Cross product is anti-commutative! Reversing order flips every sign!
Topic 5.4: **Assuming $T_1 = T_2$ over a **massive** pulley:** A heavy pulley needs net torque $(T_2 - T_1)R = I\alpha \neq 0$, so tensions on the two sides MUST differ!

• Quick Shortcuts:
Topic 5.1: **For non-uniform rod $\lambda(x) = \lambda_0 x^n$ of length $L$:** $x_{\text{cm}} = \frac{n + 1}{n + 2}\,L$! (Uniform $n=0 \to L/2$; linear $n=1 \to 2L/3$; quadratic $n=2 \to 3L/4$!)
Topic 5.1: **Two masses moving toward COM:** To hold COM fixed, $m_1\Delta x_1 = m_2\Delta x_2$ immediately!
Topic 5.2: **Ranking $K^2/R^2$ (smallest = fastest roller!):** Solid sphere ($0.40$) $<$ Disc ($0.50$) $<$ Hollow sphere ($0.67$) $<$ Ring ($1.00$).
Topic 5.2: **Rod of mass $M$ and length $L$ bent into a ring of radius $R = \frac{L}{2\pi}$:** $I_{\text{diam}} = \frac{MR^2}{2} = \frac{ML^2}{8\pi^2}$.
Topic 5.3: **Disc ($M, R$) with tangent hole of radius $R/2$ (through original centre O):** Cavity mass $= M/4$, $d = R/2$, $I_c = \frac{3}{32}MR^2$, so $I_{\text{rem}} = \frac{13}{32}MR^2$!
Topic 5.3: **Square plate:** About **any** line in its plane passing through the centre, $I = \frac{Ma^2}{12}$ (always!).
Topic 5.4: **For $\theta(t)$ power:** $\omega = \theta'$, $\alpha = \theta''$, $P = I\alpha\omega$ directly!
Topic 5.4: **Pulley block drop speed via energy:** $(m_2 - m_1)gh = \frac{1}{2}\left(m_1 + m_2 + \frac{I}{R^2}\right)v^2$!

• Key Diagrams / Takeaways:
Diagram 5.1 — Centre of Mass (Two-Particle, Discrete, Continuous Bodies & Cavities)

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP51B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP51R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Two-Particle COM Balance, Cavity Cutout &amp; Standard Shapes</text>
  <!-- Left: Two-particle balance -->
  <line x1="42" y1="126" x2="210" y2="126" stroke="#64748B" stroke-width="2.5"/>
  <polygon points="154,126 144,148 164,148" fill="#B8860B" fill-opacity="0.3" stroke="#B8860B" stroke-width="1.5"/>
  <circle cx="52" cy="126" r="10" fill="#2563EB"/>
  <text x="52" y="106" text-anchor="middle" font-size="10" font-weight="bold" fill="#2563EB">m1</text>
  <circle cx="204" cy="126" r="16" fill="#DC2626"/>
  <text x="204" y="100" text-anchor="middle" font-size="10" font-weight="bold" fill="#DC2626">m2 (2m1)</text>
  <text x="103" y="118" text-anchor="middle" font-size="9.4" fill="currentColor">r1 = 2d/3</text>
  <text x="179" y="118" text-anchor="middle" font-size="9.4" fill="currentColor">r2 = d/3</text>
  <text x="154" y="164" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#B8860B">COM</text>
  <text x="128" y="196" text-anchor="middle" font-size="9.8" font-weight="bold" fill="currentColor">m1 r1 = m2 r2</text>
  <text x="128" y="216" text-anchor="middle" font-size="9.2" fill="#64748B">Closer to heavier mass</text>
  <!-- Divider 1 -->
  <line x1="238" y1="46" x2="238" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Disc with cavity -->
  <circle cx="342" cy="124" r="56" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="2"/>
  <circle cx="378" cy="124" r="20" fill="#FFFFFF" fill-opacity="0.85" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/>
  <circle cx="342" cy="124" r="3" fill="#64748B"/>
  <circle cx="326" cy="124" r="4.5" fill="#0F9D58"/>
  <text x="326" y="112" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#0F9D58">New COM</text>
  <text x="378" y="128" text-anchor="middle" font-size="8.6" font-weight="bold" fill="#DC2626">-mc</text>
  <line x1="342" y1="142" x2="314" y2="142" stroke="#0F9D58" stroke-width="2" marker-end="url(#arrP51B)"/>
  <text x="342" y="198" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">x_cm = -mc&#x00B7;d / (M - mc)</text>
  <text x="342" y="216" text-anchor="middle" font-size="9.1" fill="#64748B">COM shifts AWAY from hole</text>
  <!-- Divider 2 -->
  <line x1="436" y1="46" x2="436" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Standard COM list -->
  <text x="536" y="64" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Standard COM (from base)</text>
  <text x="456" y="92" font-size="10" fill="currentColor">&#x2022; Semi-ring: 2R / &#x03C0;</text>
  <text x="456" y="116" font-size="10" fill="currentColor">&#x2022; Semi-disc: 4R / (3&#x03C0;)</text>
  <text x="456" y="140" font-size="10" fill="currentColor">&#x2022; Hollow hemi.: R / 2</text>
  <text x="456" y="164" font-size="10" fill="currentColor">&#x2022; Solid hemi.: 3R / 8</text>
  <text x="456" y="188" font-size="10" fill="currentColor">&#x2022; Hollow cone: h / 3</text>
  <text x="456" y="212" font-size="10" fill="currentColor">&#x2022; Solid cone: h / 4</text>
</svg>

Diagram 5.2 — Rotational Kinematics, Moment of Inertia & Radius of Gyration

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Standard Moments of Inertia (About COM Axis) &amp; K&#x00B2;/R&#x00B2; Factors</text>
  <!-- 1: Rod -->
  <line x1="76" y1="62" x2="76" y2="160" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <rect x="26" y="106" width="100" height="10" rx="3" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.6"/>
  <text x="76" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Thin Rod</text>
  <text x="76" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#2563EB">ML&#x00B2; / 12</text>
  <text x="76" y="218" text-anchor="middle" font-size="9" fill="#64748B">(End: ML&#x00B2;/3)</text>
  <!-- 2: Ring -->
  <line x1="194" y1="54" x2="194" y2="164" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <ellipse cx="194" cy="112" rx="40" ry="18" fill="none" stroke="#0F9D58" stroke-width="4.5"/>
  <text x="194" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Ring / Hollow Cyl.</text>
  <text x="194" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#0F9D58">1 &#x00B7; MR&#x00B2;</text>
  <text x="194" y="218" text-anchor="middle" font-size="9" fill="#64748B">K&#x00B2;/R&#x00B2; = 1.00</text>
  <!-- 3: Disc -->
  <line x1="322" y1="54" x2="322" y2="164" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <ellipse cx="322" cy="112" rx="40" ry="18" fill="#2563EB" fill-opacity="0.24" stroke="#2563EB" stroke-width="2.2"/>
  <text x="322" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Disc / Solid Cyl.</text>
  <text x="322" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#2563EB">&#x00BD; &#x00B7; MR&#x00B2;</text>
  <text x="322" y="218" text-anchor="middle" font-size="9" fill="#64748B">K&#x00B2;/R&#x00B2; = 0.50</text>
  <!-- 4: Hollow Sphere -->
  <line x1="450" y1="54" x2="450" y2="164" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <circle cx="450" cy="112" r="34" fill="none" stroke="#B8860B" stroke-width="3.2"/>
  <ellipse cx="450" cy="112" rx="34" ry="10" fill="none" stroke="#B8860B" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="450" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Hollow Sphere</text>
  <text x="450" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#B8860B">2/3 &#x00B7; MR&#x00B2;</text>
  <text x="450" y="218" text-anchor="middle" font-size="9" fill="#64748B">K&#x00B2;/R&#x00B2; = 0.67</text>
  <!-- 5: Solid Sphere -->
  <line x1="566" y1="54" x2="566" y2="164" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,2"/>
  <circle cx="566" cy="112" r="34" fill="#DC2626" fill-opacity="0.20" stroke="#DC2626" stroke-width="2.2"/>
  <ellipse cx="566" cy="112" rx="34" ry="10" fill="none" stroke="#DC2626" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="566" y="182" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">Solid Sphere</text>
  <text x="566" y="200" text-anchor="middle" font-size="10.4" font-weight="bold" fill="#DC2626">2/5 &#x00B7; MR&#x00B2;</text>
  <text x="566" y="218" text-anchor="middle" font-size="9" fill="#64748B">K&#x00B2;/R&#x00B2; = 0.40</text>
</svg>

Diagram 5.3 — Parallel & Perpendicular Axes Theorems, Composite Bodies & Cavities

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Parallel Axis Theorem (3D), Perpendicular Axis (2D) &amp; Cavity Rule</text>
  <!-- Left: Parallel Axis -->
  <ellipse cx="106" cy="126" rx="64" ry="42" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.8"/>
  <line x1="94" y1="62" x2="94" y2="188" stroke="#0F9D58" stroke-width="2.4"/>
  <line x1="150" y1="62" x2="150" y2="188" stroke="#DC2626" stroke-width="2.4"/>
  <circle cx="94" cy="126" r="4" fill="#0F9D58"/>
  <line x1="94" y1="126" x2="150" y2="126" stroke="#B8860B" stroke-width="2" stroke-dasharray="3,2"/>
  <text x="122" y="119" text-anchor="middle" font-size="10.2" font-weight="bold" fill="#B8860B">d</text>
  <text x="94" y="55" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#0F9D58">COM axis</text>
  <text x="150" y="55" text-anchor="middle" font-size="9.2" font-weight="bold" fill="#DC2626">Parallel</text>
  <text x="114" y="208" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">I = I_cm + M d&#x00B2;</text>
  <text x="114" y="226" text-anchor="middle" font-size="9" fill="#64748B">(Any 1D / 2D / 3D body)</text>
  <!-- Divider 1 -->
  <line x1="216" y1="46" x2="216" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Perpendicular Axis -->
  <polygon points="264,148 394,148 364,104 234,104" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="314" y1="126" x2="404" y2="126" stroke="#2563EB" stroke-width="2"/>
  <line x1="314" y1="126" x2="294" y2="96" stroke="#2563EB" stroke-width="2"/>
  <line x1="314" y1="56" x2="314" y2="178" stroke="#DC2626" stroke-width="2.4"/>
  <text x="408" y="130" font-size="9.5" font-weight="bold" fill="#2563EB">x</text>
  <text x="286" y="92" font-size="9.5" font-weight="bold" fill="#2563EB">y</text>
  <text x="322" y="66" font-size="9.5" font-weight="bold" fill="#DC2626">z (&#x22A5; plane)</text>
  <text x="320" y="208" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">I_z = I_x + I_y</text>
  <text x="320" y="226" text-anchor="middle" font-size="9" fill="#64748B">(STRICTLY 2D flat laminae!)</text>
  <!-- Divider 2 -->
  <line x1="430" y1="46" x2="430" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Cavity MOI -->
  <circle cx="534" cy="118" r="52" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="2"/>
  <circle cx="560" cy="118" r="24" fill="#FFFFFF" fill-opacity="0.88" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/>
  <circle cx="534" cy="118" r="3.5" fill="#2563EB"/>
  <text x="534" y="110" text-anchor="middle" font-size="8.4" fill="#2563EB">O</text>
  <text x="560" y="122" text-anchor="middle" font-size="8.8" font-weight="bold" fill="#DC2626">-m</text>
  <text x="534" y="196" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">I = I_whole - (I_c,cm + m d&#x00B2;)</text>
  <text x="534" y="216" text-anchor="middle" font-size="9" fill="#64748B">Both evaluated about SAME axis O</text>
</svg>

Diagram 5.4 — Torque, Rotational Equilibrium & Rotational Newton's Second Law

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP54B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP54G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP54R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Torque Lever Arm, Rod Cut-String Instant &amp; Massive Pulley</text>
  <!-- Left: Lever arm -->
  <circle cx="52" cy="146" r="5" fill="#B8860B"/>
  <text x="44" y="166" font-size="9.5" font-weight="bold" fill="#B8860B">O</text>
  <line x1="52" y1="146" x2="178" y2="146" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
  <line x1="178" y1="146" x2="210" y2="76" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arrP54R)"/>
  <text x="206" y="70" font-size="10" font-weight="bold" fill="#DC2626">F</text>
  <line x1="178" y1="146" x2="178" y2="86" stroke="#0F9D58" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arrP54G)"/>
  <text x="150" y="102" font-size="9.5" font-weight="bold" fill="#0F9D58">F sin&#x03B8;</text>
  <text x="115" y="138" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#2563EB">r</text>
  <text x="188" y="138" font-size="9" fill="currentColor">&#x03B8;</text>
  <text x="128" y="198" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">&#x03C4; = r &#x00D7; F = r F sin&#x03B8;</text>
  <text x="128" y="218" text-anchor="middle" font-size="9.2" fill="#64748B">Unit: N&#x00B7;m (NOT joule!)</text>
  <!-- Divider 1 -->
  <line x1="232" y1="46" x2="232" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Cut-string rod -->
  <line x1="276" y1="62" x2="276" y2="112" stroke="#0F9D58" stroke-width="2"/>
  <rect x="272" y="112" width="128" height="12" rx="2" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1.6"/>
  <line x1="396" y1="62" x2="396" y2="112" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="3,3"/>
  <text x="396" y="54" text-anchor="middle" font-size="9" font-weight="bold" fill="#DC2626">Cut!</text>
  <text x="266" y="88" text-anchor="end" font-size="9.5" font-weight="bold" fill="#0F9D58">T</text>
  <line x1="336" y1="124" x2="336" y2="162" stroke="#DC2626" stroke-width="2" marker-end="url(#arrP54R)"/>
  <text x="344" y="156" font-size="9.4" font-weight="bold" fill="#DC2626">mg</text>
  <text x="336" y="190" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">&#x03B1; = 3g / (2L), a_cm = 3g/4</text>
  <text x="336" y="210" text-anchor="middle" font-size="9.6" font-weight="bold" fill="#0F9D58">Instant T = mg / 4</text>
  <!-- Divider 2 -->
  <line x1="436" y1="46" x2="436" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Massive Pulley -->
  <circle cx="536" cy="94" r="26" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="2.4"/>
  <circle cx="536" cy="94" r="3" fill="#B8860B"/>
  <line x1="510" y1="94" x2="510" y2="146" stroke="#2563EB" stroke-width="2"/>
  <line x1="562" y1="94" x2="562" y2="136" stroke="#2563EB" stroke-width="2"/>
  <rect x="496" y="146" width="28" height="24" rx="2" fill="#0F9D58" fill-opacity="0.15" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="510" y="162" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">m1</text>
  <rect x="548" y="136" width="28" height="30" rx="2" fill="#DC2626" fill-opacity="0.15" stroke="#DC2626" stroke-width="1.5"/>
  <text x="562" y="155" text-anchor="middle" font-size="9.5" font-weight="bold" fill="currentColor">m2</text>
  <text x="498" y="122" text-anchor="end" font-size="9.4" font-weight="bold" fill="#2563EB">T1</text>
  <text x="572" y="122" font-size="9.4" font-weight="bold" fill="#2563EB">T2&#x2260;T1</text>
  <text x="536" y="198" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">a = (m2-m1)g / (m1+m2+I/R&#x00B2;)</text>
  <text x="536" y="218" text-anchor="middle" font-size="9.1" fill="#64748B">Disc pulley adds M/2</text>
</svg>

Diagram 5.5 — Angular Momentum, Conservation & Pure Rolling Motion

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrP55B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrP55G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrP55R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="237" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Pure Rolling Rim Speeds, Energy Split &amp; Incline Race Order</text>
  <!-- Left: Rolling wheel -->
  <line x1="28" y1="184" x2="226" y2="184" stroke="#64748B" stroke-width="2.4"/>
  <circle cx="112" cy="126" r="56" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="112" cy="126" r="3" fill="#2563EB"/>
  <!-- Top 2v -->
  <circle cx="112" cy="70" r="4" fill="#DC2626"/>
  <line x1="112" y1="70" x2="186" y2="70" stroke="#DC2626" stroke-width="2.4" marker-end="url(#arrP55R)"/>
  <text x="192" y="74" font-size="10.2" font-weight="bold" fill="#DC2626">2v</text>
  <!-- Center v -->
  <line x1="112" y1="126" x2="152" y2="126" stroke="#2563EB" stroke-width="2.2" marker-end="url(#arrP55B)"/>
  <text x="148" y="118" font-size="10" font-weight="bold" fill="#2563EB">v</text>
  <!-- Right side sqrt(2)v -->
  <circle cx="168" cy="126" r="4" fill="#0F9D58"/>
  <line x1="168" y1="126" x2="196" y2="154" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP55G)"/>
  <text x="198" y="164" font-size="9.6" font-weight="bold" fill="#0F9D58">&#x221A;2 v</text>
  <!-- Bottom v=0 -->
  <circle cx="112" cy="182" r="4.5" fill="#B8860B"/>
  <text x="112" y="201" text-anchor="middle" font-size="9.8" font-weight="bold" fill="#B8860B">v_bottom = 0 (ICOR)</text>
  <text x="112" y="220" text-anchor="middle" font-size="9.2" fill="#64748B">No slipping: v = R&#x03C9;</text>
  <!-- Divider 1 -->
  <line x1="242" y1="46" x2="242" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Middle: Incline -->
  <polygon points="266,184 428,184 266,86" fill="#B8860B" fill-opacity="0.08" stroke="#64748B" stroke-width="1.8"/>
  <circle cx="326" cy="108" r="18" fill="#0F9D58" fill-opacity="0.2" stroke="#0F9D58" stroke-width="2"/>
  <line x1="334" y1="114" x2="378" y2="140" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#arrP55G)"/>
  <text x="386" y="142" font-size="9.4" font-weight="bold" fill="#0F9D58">a</text>
  <text x="348" y="204" text-anchor="middle" font-size="9.6" font-weight="bold" fill="currentColor">a = g sin&#x03B8; / (1 + K&#x00B2;/R&#x00B2;)</text>
  <text x="348" y="222" text-anchor="middle" font-size="9.2" fill="#64748B">v = &#x221A;[2gh / (1 + K&#x00B2;/R&#x00B2;)]</text>
  <!-- Divider 2 -->
  <line x1="444" y1="46" x2="444" y2="226" stroke="#64748B" stroke-width="0.9" stroke-dasharray="4,3"/>
  <!-- Right: Race order & L -->
  <text x="536" y="64" text-anchor="middle" font-size="11" font-weight="bold" fill="#B8860B">Race Winner Order</text>
  <text x="458" y="88" font-size="9.8" font-weight="bold" fill="#0F9D58">1. Solid Sphere (a=5/7)</text>
  <text x="458" y="110" font-size="9.8" font-weight="bold" fill="#2563EB">2. Disc/Solid Cyl (2/3)</text>
  <text x="458" y="132" font-size="9.8" font-weight="bold" fill="#B8860B">3. Hollow Sphere (3/5)</text>
  <text x="458" y="154" font-size="9.8" font-weight="bold" fill="#DC2626">4. Ring/Hollow Cyl (1/2)</text>
  <line x1="458" y1="169" x2="614" y2="169" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="536" y="191" text-anchor="middle" font-size="10.2" font-weight="bold" fill="currentColor">L = I&#x03C9; = const (&#x03C4;_ext = 0)</text>
  <text x="536" y="211" text-anchor="middle" font-size="9.1" fill="#64748B">L is an AXIAL vector (no flip)</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
