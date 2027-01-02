# Mathematics Unit 11 Summary — Unit 11: Three Dimensional Geometry (Sequence 13 of 14 — Official Unit 11)

Subject: Mathematics · Unit 11 (M11) · Estimated Recall: 12 min · Weightage: High (294 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 11.1 — Coordinates of a Point in 3D Space, Octants, Distance Formula & Section Formula
In Class 10, you located a dot on a flat sheet of notebook paper using just **two numbers**: $(x, y)$ — how far right/left you walk, and how far forward/backward you walk. That works for a flat map, because everything lies on the floor.
Three mutually perpendicular number lines intersecting at the **origin** $O(0, 0, 0)$ form a **right-handed** 3D coordinate system: if you curl the fingers of your right hand from the $+x$-axis toward the $+y$-axis, your thumb points along...
Any point $P$ is written as an ordered triple $(x, y, z)$, where:

Topic 11.2 — Direction Cosines (DCs), Direction Ratios (DRs) & Relation $l^2 + m^2 + n^2 = 1$
In Class 10 (2D geometry), describing the direction of a straight road on a flat map takes just **one number**: its slope $m = \tan\theta$ (from the angle $\theta$ it makes with the $+x$-axis).
Let a **directed** line (with an arrow showing forward direction) pass through the origin $O$, making angles $\alpha, \beta, \gamma \in [0, \pi]$ with the positive $x$-, $y$-, and $z$-axes.
Its **direction cosines** are $l = \cos\alpha$, $m = \cos\beta$, $n = \cos\gamma$.

Topic 11.3 — Equation of a Line in Space (Vector, Cartesian and Two-Point Forms)
Imagine a laser beam shooting straight across a dark room. To describe the exact path of that beam in 3D space, you only need two things: **one fixed point** $A$ that the beam passes through (where the laser pointer sits), and **one...
In Class 10 (2D geometry), a single linear equation $ax + by + c = 0$ gave a line. In 3D space, a single linear equation gives a flat **sheet** (a plane), NOT a line! Instead, we describe a 3D line using a **parameter** $\lambda \in...
Let $P$ be any point on the line with position vector $\vec{r}$. Then $\vec{AP} = \vec{r} - \vec{a}$ is parallel to $\vec{b}$, so $\vec{r} - \vec{a} = \lambda\vec{b}$:

Topic 11.4 — Angle Between Two Lines, Foot of Perpendicular, Distance from a Point & Mirror Image
Stand on the edge of a straight railway track and look across at a streetlight standing beside it.
**Angle Between Two Lines:** If lines $L_1$ and $L_2$ have direction vectors $\vec{b}_1 = (a_1, b_1, c_1)$ and $\vec{b}_2 = (a_2, b_2, c_2)$, the **acute** angle $\theta \in [0, \frac{\pi}{2}]$ between them uses the dot product with an...
$$\cos\theta = \frac{\lvert \vec{b}_1 \cdot \vec{b}_2 \rvert}{\lvert \vec{b}_1 \rvert \lvert \vec{b}_2 \rvert} = \frac{\lvert a_1 a_2 + b_1 b_2 + c_1 c_2 \rvert}{\sqrt{a_1^2 + b_1^2 + c_1^2}\sqrt{a_2^2 + b_2^2 + c_2^2}}$$

Topic 11.5 — Skew Lines, Shortest Distance, Parallel Lines & Line of Shortest Distance
Look up at two high-flying airplanes crossing the sky at different heights—one heading north at $30{,}000\text{ ft}$ and the other heading east at $35{,}000\text{ ft}$.
**Coincident:** same direction, share all points ($SD = 0$).
**Parallel (distinct):** $\vec{b}_2 = k\vec{b}_1$, do not intersect ($SD > 0$).

• Key Formulas & Conditions:
Topic 11.1: Distance between $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$:
Topic 11.1: $$AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$$
Topic 11.1: Distance from origin $O(0, 0, 0)$ to $P(x, y, z)$:
Topic 11.1: $$OP = \sqrt{x^2 + y^2 + z^2}$$
Topic 11.2: Direction cosines of a directed line making angles $\alpha, \beta, \gamma \in [0, \pi]$ with $+x, +y, +z$ axes:
Topic 11.2: $$l = \cos\alpha, \qquad m = \cos\beta, \qquad n = \cos\gamma$$
Topic 11.2: Fundamental DC identities:
Topic 11.2: $$l^2 + m^2 + n^2 = 1, \qquad \sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2, \qquad \cos 2\alpha + \cos 2\beta + \cos 2\gamma = -1$$
Topic 11.3: **Vector form:** $\vec{r} = \vec{a} + \lambda\vec{b}$, where $\lambda \in \mathbb{R}$, $\vec{a}$ is a known point's position vector, and $\vec{b} \neq \vec{0}$ is the direction vector.
Topic 11.3: **Cartesian form:** $\dfrac{x - x_1}{a} = \dfrac{y - y_1}{b} = \dfrac{z - z_1}{c}$, where $(x_1, y_1, z_1)$ is a point on the line and $(a, b, c) \neq (0, 0, 0)$ are DRs.
Topic 11.3: **Two-point Cartesian form:** $\dfrac{x - x_1}{x_2 - x_1} = \dfrac{y - y_1}{y_2 - y_1} = \dfrac{z - z_1}{z_2 - z_1}$ (for distinct points).
Topic 11.3: Meets **$xy$-plane**: set $z = 0$ and solve for $\lambda$.

• Common Mistakes / Exam Traps:
Topic 11.1: **Trap 1 (Distance from $x$-axis equals $\lvert x \rvert$):** WRONG! People confuse distance from the $yz$-surface ($\lvert x \rvert$) with distance from the **$x$-axis** ($\sqrt{y^2 + z^2}$). Remember: drop the...
Topic 11.1: **Trap 2 (Swapping $m$ and $n$ in section formula):** If $AP : PB = 2 : 3$, then $P$ is **closer to $A$**, so $A$ gets the larger weight ($3$) and $B$ gets the smaller weight ($2$).
Topic 11.2: **Trap 1 (Confusing DRs with DCs):** Writing $\cos\theta = a_1a_2 + b_1b_2 + c_1c_2$ without dividing by the magnitudes! That shortcut works **only** when both triples are unit DCs ($l^2+m^2+n^2=1$).
Topic 11.2: **Trap 2 (Thinking $\alpha + \beta + \gamma = 180^\circ$):** False! The three direction angles do **not** lie in a single flat triangle, so they do **not** add to $180^\circ$. Only $\cos^2\alpha + \cos^2\beta +...
Topic 11.3: **Reading DRs without making coefficients of $x, y, z$ equal to $+1$:** In $\dfrac{2 - x}{3} = \dfrac{3y - 1}{4} = \dfrac{z}{5}$, the DRs are $\left(-3, \dfrac{4}{3}, 5\right)$, NOT $(3, 4, 5)$!
Topic 11.3: **Using the same parameter $\lambda$ on two different lines:** Always use $\lambda$ on $L_1$ and $\mu$ on $L_2$ when checking intersection!
Topic 11.4: **Returning $M$ instead of $Q$ (or forgetting $Q = 2M - P$):** Always re-read whether the question asks for **foot of perpendicular** ($M$) or **mirror image** ($Q$).
Topic 11.4: **Using $P - 2M$ instead of $2M - P$:** Since $\dfrac{P + Q}{2} = M$, solving for $Q$ gives $Q = 2M - P$.

• Quick Shortcuts:
Topic 11.1: **Centroid split with midpoint:** If $M$ is the midpoint of $PQ$, you don't need $P$ and $Q$ separately! Since $x_P + x_Q = 2x_M$, the centroid of $\triangle PQR$ is simply $G = \frac{2M + R}{3}$.
Topic 11.1: **Equilateral triangle shortcut:** In an equilateral triangle, the **orthocenter, centroid, circumcenter, and incenter are all the exact same point** $G = \frac{A + B + C}{3}$!
Topic 11.2: **Sum of squares of DCs in projection:** Always spot Pythagorean quadruples to divide mentally without a calculator:
Topic 11.2: $(1, 2, 2) \to \sqrt{9} = 3$
Topic 11.3: **Verify options by direct substitution:** If asked "which point lies on line $L$", plug each option $(x, y, z)$ into the three ratios $\dfrac{x-x_1}{a}, \dfrac{y-y_1}{b}, \dfrac{z-z_1}{c}$ — the right option makes all...
Topic 11.3: **Distance along a line to a point $A$:** Using $P = (x_1 + a\lambda, y_1 + b\lambda, z_1 + c\lambda)$, distance $AP = \lvert \lambda \rvert \sqrt{a^2 + b^2 + c^2}$, so $\lambda = \pm\dfrac{d}{\sqrt{a^2 + b^2 + c^2}}$...
Topic 11.4: **Instant dot-value of the image:** If $Q(\alpha, \beta, \gamma)$ is the mirror image of $P(x_0, y_0, z_0)$ in a line with DRs $(a, b, c)$, then $a\alpha + b\beta + c\gamma = ax_0 + by_0 + cz_0$ **immediately**, without...
Topic 11.4: **One-line $\lambda$ for foot $M$:** $\lambda = \dfrac{\vec{AP}\cdot\vec{b}}{\lvert \vec{b} \rvert^2}$.

• Key Diagrams / Takeaways:
Diagram 11.1 — Coordinates of a Point in 3D Space, Octants, Distance Formula & Section Formula

<svg viewBox="0 0 640 270" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="3D Coordinate Axes, Room Box Geometry for Distance Formula, and Point P(x, y, z)" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax-u11t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="ab-u11t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="258" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">3D Room Box: Locating P(x, y, z) &amp; Double Pythagoras for Distance OP</text>

  <!-- Axes from Origin O(145, 195) -->
  <line x1="145" y1="195" x2="145" y2="52" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t1)"/>
  <line x1="145" y1="195" x2="345" y2="195" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t1)"/>
  <line x1="145" y1="195" x2="62" y2="246" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t1)"/>
  <text x="152" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+Z (Height)</text>
  <text x="348" y="199" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+Y</text>
  <text x="48" y="252" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+X</text>

  <!-- Cuboid representing (x=forward, y=right, z=up) -->
  <!-- A = (x,0,0) = (98, 224), B = (0,y,0) = (275, 195), M = (x,y,0) = (228, 224) -->
  <!-- P = (x,y,z) = (228, 108), C = (0,0,z) = (145, 79), D = (x,0,z) = (98, 108), E = (0,y,z) = (275, 79) -->
  <polygon points="145,195 275,195 228,224 98,224" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="98" y1="224" x2="98" y2="108" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="275" y1="195" x2="275" y2="79" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="145" y1="79" x2="98" y2="108" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="145" y1="79" x2="275" y2="79" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="98" y1="108" x2="228" y2="108" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <line x1="275" y1="79" x2="228" y2="108" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>

  <!-- Triangle 1 on floor: O-A-M -->
  <line x1="145" y1="195" x2="228" y2="224" stroke="#0F9D58" stroke-width="2"/>
  <text x="190" y="205" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">√(x²+y²)</text>
  <text x="115" y="209" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">x</text>
  <text x="163" y="236" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#B8860B">y</text>

  <!-- Vertical height M to P -->
  <line x1="228" y1="224" x2="228" y2="108" stroke="#DC2626" stroke-width="2"/>
  <text x="234" y="168" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">z</text>

  <!-- Right angle mark at M -->
  <polyline points="218,220 218,210 228,214" fill="none" stroke="#DC2626" stroke-width="1.3"/>

  <!-- Space diagonal OP -->
  <line x1="145" y1="195" x2="225" y2="111" stroke="#2563EB" stroke-width="2.6" marker-end="url(#ab-u11t1)"/>
  <text x="165" y="138" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">OP = √(x²+y²+z²)</text>

  <!-- Points -->
  <circle cx="145" cy="195" r="4" fill="currentColor"/>
  <text x="122" y="191" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">O(0,0,0)</text>
  <circle cx="228" cy="224" r="3.5" fill="#0F9D58"/>
  <text x="233" y="236" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#0F9D58">M(x,y,0)</text>
  <circle cx="228" cy="108" r="4.5" fill="#2563EB"/>
  <text x="234" y="106" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">P(x,y,z)</text>

  <!-- Right panel summary cards -->
  <rect x="382" y="48" width="234" height="60" rx="7" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="394" y="67" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">Step 1: Floor Right Triangle △OAM</text>
  <text x="394" y="84" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">By Class 10 Pythagoras on floor:</text>
  <text x="394" y="99" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" fill="currentColor">OM² = x² + y²</text>

  <rect x="382" y="118" width="234" height="60" rx="7" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.2"/>
  <text x="394" y="137" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">Step 2: Vertical Triangle △OMP</text>
  <text x="394" y="154" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">Height MP = z is perpendicular to OM:</text>
  <text x="394" y="169" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" fill="currentColor">OP² = OM² + MP² = x² + y² + z²</text>

  <rect x="382" y="188" width="234" height="62" rx="7" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.2"/>
  <text x="394" y="207" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">Distance to Coordinate Axes</text>
  <text x="394" y="223" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">From x-axis (keep y, z): √(y² + z²)</text>
  <text x="394" y="238" font-family="system-ui,sans-serif" font-size="10.5" fill="currentColor">From y-axis: √(x²+z²) | From z-axis: √(x²+y²)</text>
</svg>

Diagram 11.2 — Direction Cosines (DCs), Direction Ratios (DRs) & Relation $l^2 + m^2 + n^2 = 1$

<svg viewBox="0 0 640 262" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Direction Angles alpha beta gamma of a Unit Vector OP and Relationship Between DRs and DCs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ax-u11t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="ab-u11t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="250" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Direction Angles (α, β, γ), Shadows (l, m, n) &amp; Scaling DRs ↔ DCs</text>

  <!-- Axes from O(145, 198) -->
  <line x1="145" y1="198" x2="145" y2="52" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t2)"/>
  <line x1="145" y1="198" x2="340" y2="198" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t2)"/>
  <line x1="145" y1="198" x2="58" y2="245" stroke="currentColor" stroke-width="1.7" marker-end="url(#ax-u11t2)"/>
  <text x="152" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+Z</text>
  <text x="345" y="202" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+Y</text>
  <text x="41" y="248" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="currentColor">+X</text>

  <!-- Directed Line Segment OP (unit length representation) -->
  <line x1="145" y1="198" x2="255" y2="92" stroke="#2563EB" stroke-width="2.7" marker-end="url(#ab-u11t2)"/>
  <circle cx="258" cy="89" r="4" fill="#2563EB"/>
  <text x="266" y="88" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">P(l, m, n)</text>
  <text x="195" y="130" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">OP = 1</text>

  <!-- Drop perpendiculars to axes -->
  <line x1="258" y1="89" x2="108" y2="218" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="258" y1="89" x2="258" y2="198" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="258" y1="89" x2="145" y2="89" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4 3"/>

  <!-- Axis shadow highlights -->
  <line x1="145" y1="198" x2="108" y2="218" stroke="#0F9D58" stroke-width="3.2"/>
  <line x1="145" y1="198" x2="258" y2="198" stroke="#DC2626" stroke-width="3.2"/>
  <line x1="145" y1="198" x2="145" y2="89" stroke="#B8860B" stroke-width="3.2"/>

  <text x="115" y="232" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" fill="#0F9D58">l = cos α</text>
  <text x="202" y="214" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" fill="#DC2626">m = cos β</text>
  <text x="102" y="94" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" fill="#B8860B">n = cos γ</text>

  <!-- Angle arcs -->
  <path d="M 145 162 A 36 36 0 0 1 171 173" fill="none" stroke="#B8860B" stroke-width="1.8"/>
  <text x="160" y="157" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#B8860B">γ</text>
  <path d="M 177 167 A 45 45 0 0 1 190 198" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="191" y="182" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">β</text>
  <path d="M 121 211 A 28 28 0 0 1 165 178" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="118" y="188" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">α</text>

  <!-- Right side formula flow -->
  <rect x="372" y="48" width="244" height="58" rx="7" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.3"/>
  <text x="494" y="67" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#2563EB">Core Identity (Unit Stick Length = 1)</text>
  <text x="494" y="85" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">l² + m² + n² = 1</text>
  <text x="494" y="99" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Equivalently: sin²α + sin²β + sin²γ = 2</text>

  <rect x="372" y="116" width="244" height="62" rx="7" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="494" y="135" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#0F9D58">DRs (a, b, c) → DCs (l, m, n)</text>
  <text x="494" y="153" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="currentColor">Divide each DR by ±√(a² + b² + c²)</text>
  <text x="494" y="169" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Two opposite senses: + for one ray, − for reverse</text>

  <rect x="372" y="188" width="244" height="54" rx="7" fill="#DC2626" fill-opacity="0.09" stroke="#DC2626" stroke-width="1.3"/>
  <text x="494" y="207" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">DRs of Line Through A(x₁,y₁,z₁), B(x₂,y₂,z₂)</text>
  <text x="494" y="226" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">(x₂ − x₁,  y₂ − y₁,  z₂ − z₁)</text>
</svg>

Diagram 11.3 — Equation of a Line in Space (Vector, Cartesian and Two-Point Forms)

<svg viewBox="0 0 640 255" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrG113B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrG113G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
    <marker id="arrG113R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="247" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">3D Line Equation: r = a + &#x03BB;b (Sliding Along Direction b)</text>
  <!-- Origin O -->
  <circle cx="80" cy="205" r="4" fill="#B8860B"/>
  <text x="64" y="220" font-size="12" font-weight="bold" fill="currentColor">O</text>
  <!-- Infinite line L -->
  <line x1="125" y1="162" x2="555" y2="62" stroke="#64748B" stroke-width="2" stroke-dasharray="6,3"/>
  <text x="530" y="54" font-size="11.5" font-weight="bold" fill="#64748B">Line L</text>
  <!-- Fixed vector a -->
  <line x1="80" y1="205" x2="225" y2="140" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arrG113B)"/>
  <circle cx="228" cy="138" r="4.5" fill="#2563EB"/>
  <text x="142" y="162" font-size="12" font-weight="bold" fill="#2563EB">a</text>
  <text x="206" y="126" font-size="11.5" font-weight="bold" fill="#2563EB">A(x&#x2081;,y&#x2081;,z&#x2081;)</text>
  <!-- Vector r to P -->
  <line x1="80" y1="205" x2="418" y2="95" stroke="#DC2626" stroke-width="2.5" marker-end="url(#arrG113R)"/>
  <circle cx="422" cy="93" r="4.5" fill="#DC2626"/>
  <text x="275" y="162" font-size="12" font-weight="bold" fill="#DC2626">r = a + &#x03BB;b</text>
  <text x="415" y="80" font-size="11.5" font-weight="bold" fill="#DC2626">P(x,y,z)</text>
  <!-- Step vector lambda b -->
  <line x1="228" y1="138" x2="418" y2="94" stroke="#0F9D58" stroke-width="3" marker-end="url(#arrG113G)"/>
  <text x="322" y="106" text-anchor="middle" font-size="12" font-weight="bold" fill="#0F9D58">&#x03BB;b (&#x03BB; &gt; 0)</text>
  <!-- Reference direction vector b below -->
  <line x1="175" y1="214" x2="295" y2="186" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#arrG113G)"/>
  <text x="242" y="216" font-size="11.5" font-weight="bold" fill="#0F9D58">direction b = (a, b, c)</text>
  <!-- Negative lambda point -->
  <circle cx="152" cy="156" r="3.5" fill="#64748B"/>
  <text x="128" y="148" font-size="10.5" fill="#64748B">&#x03BB; &lt; 0</text>
  <!-- Box on bottom right -->
  <rect x="404" y="156" width="218" height="82" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="416" y="177" font-size="11.5" font-weight="bold" fill="#B8860B">Distance d from A along L:</text>
  <text x="416" y="198" font-size="11" fill="currentColor">P = A &#x00B1; d &#x00B7; (b / |b|)</text>
  <text x="416" y="219" font-size="10.5" fill="#64748B">(Always two points: +d and -d)</text>
</svg>

Diagram 11.4 — Angle Between Two Lines, Foot of Perpendicular, Distance from a Point & Mirror Image

<svg viewBox="0 0 640 255" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrG114B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrG114R" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#DC2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="247" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Foot of Perpendicular M, Distance d &amp; Mirror Image Q in Line L</text>
  <!-- Line L -->
  <line x1="60" y1="140" x2="430" y2="140" stroke="#2563EB" stroke-width="2.5" marker-end="url(#arrG114B)"/>
  <text x="438" y="144" font-size="12" font-weight="bold" fill="#2563EB">Line L (dir b)</text>
  <!-- Point A on line -->
  <circle cx="115" cy="140" r="4" fill="#B8860B"/>
  <text x="106" y="160" font-size="11.5" font-weight="bold" fill="#B8860B">A</text>
  <!-- Point P above, foot M, image Q below -->
  <circle cx="275" cy="58" r="5" fill="#DC2626"/>
  <text x="287" y="62" font-size="12" font-weight="bold" fill="#DC2626">P(x&#x2080;, y&#x2080;, z&#x2080;)</text>
  <circle cx="275" cy="140" r="5" fill="#0F9D58"/>
  <text x="285" y="131" font-size="12" font-weight="bold" fill="#0F9D58">M (Foot)</text>
  <circle cx="275" cy="222" r="5" fill="#2563EB"/>
  <text x="287" y="226" font-size="12" font-weight="bold" fill="#2563EB">Q = 2M - P (Image)</text>
  <!-- Perpendicular segment PMQ -->
  <line x1="275" y1="63" x2="275" y2="217" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>
  <!-- Hypotenuse AP -->
  <line x1="115" y1="140" x2="271" y2="61" stroke="#64748B" stroke-width="1.8" marker-end="url(#arrG114R)"/>
  <text x="172" y="92" font-size="11.5" fill="#64748B">AP</text>
  <!-- Right angle symbol -->
  <polyline points="261,140 261,126 275,126" fill="none" stroke="#0F9D58" stroke-width="1.5"/>
  <!-- Distance marks -->
  <text x="262" y="102" text-anchor="end" font-size="12" font-weight="bold" fill="#DC2626">d</text>
  <text x="262" y="185" text-anchor="end" font-size="12" font-weight="bold" fill="#DC2626">d</text>
  <!-- Formulas box -->
  <rect x="444" y="54" width="176" height="172" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="455" y="76" font-size="11.5" font-weight="bold" fill="#B8860B">3-Step Recipe</text>
  <text x="455" y="99" font-size="10.8" fill="currentColor">1. M = A + &#x03BB;b</text>
  <text x="455" y="121" font-size="10.8" fill="currentColor">2. PM &#x00B7; b = 0 &#x21D2; &#x03BB;</text>
  <text x="455" y="143" font-size="10.8" fill="currentColor">3. Image Q = 2M - P</text>
  <line x1="455" y1="158" x2="608" y2="158" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="455" y="179" font-size="10.8" font-weight="bold" fill="#0F9D58">Fast Distance:</text>
  <text x="455" y="201" font-size="10.8" fill="currentColor">d = |AP &#x00D7; b| / |b|</text>
  <text x="455" y="218" font-size="10" fill="#64748B">(Skips finding M!)</text>
</svg>

Diagram 11.5 — Skew Lines, Shortest Distance, Parallel Lines & Line of Shortest Distance

<svg viewBox="0 0 640 255" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrG115B" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#2563EB"/>
    </marker>
    <marker id="arrG115G" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#0F9D58"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="632" height="247" rx="8" fill="none" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="26" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Skew Lines &amp; Shortest Distance Segment PQ (&#x22A5; to Both)</text>
  <!-- Upper translucent plane for L2 -->
  <polygon points="85,95 365,62 435,96 155,129" fill="#0F9D58" fill-opacity="0.08" stroke="#64748B" stroke-dasharray="4,3" stroke-width="0.9"/>
  <!-- Lower translucent plane for L1 -->
  <polygon points="75,185 375,165 445,205 145,225" fill="#2563EB" fill-opacity="0.08" stroke="#64748B" stroke-dasharray="4,3" stroke-width="0.9"/>
  <!-- Line L2 (upper) -->
  <line x1="115" y1="110" x2="395" y2="79" stroke="#0F9D58" stroke-width="2.6" marker-end="url(#arrG115G)"/>
  <text x="403" y="82" font-size="11.5" font-weight="bold" fill="#0F9D58">L&#x2082; (b&#x2082;)</text>
  <!-- Line L1 (lower) -->
  <line x1="100" y1="185" x2="410" y2="206" stroke="#2563EB" stroke-width="2.6" marker-end="url(#arrG115B)"/>
  <text x="416" y="210" font-size="11.5" font-weight="bold" fill="#2563EB">L&#x2081; (b&#x2081;)</text>
  <!-- Shortest distance segment PQ -->
  <line x1="252" y1="95" x2="252" y2="195" stroke="#DC2626" stroke-width="2.8"/>
  <circle cx="252" cy="95" r="4.5" fill="#DC2626"/>
  <circle cx="252" cy="195" r="4.5" fill="#DC2626"/>
  <!-- Right angle marks -->
  <polyline points="252,108 265,107 265,94" fill="none" stroke="#DC2626" stroke-width="1.3"/>
  <polyline points="252,182 265,183 265,196" fill="none" stroke="#DC2626" stroke-width="1.3"/>
  <!-- Labels -->
  <text x="242" y="86" text-anchor="end" font-size="11.5" font-weight="bold" fill="#DC2626">Q on L&#x2082;</text>
  <text x="242" y="214" text-anchor="end" font-size="11.5" font-weight="bold" fill="#DC2626">P on L&#x2081;</text>
  <text x="262" y="150" font-size="11.5" font-weight="bold" fill="#DC2626">SD = PQ &#x22A5; b&#x2081;, b&#x2082;</text>
  <!-- Formula box -->
  <rect x="448" y="54" width="174" height="174" rx="6" fill="none" stroke="#B8860B" stroke-width="1"/>
  <text x="460" y="76" font-size="11.5" font-weight="bold" fill="#B8860B">First Check b&#x2081; &#x2225; b&#x2082;!</text>
  <text x="460" y="100" font-size="10.8" font-weight="bold" fill="#2563EB">Skew (b&#x2081;&#x00D7;b&#x2082; &#x2260; 0):</text>
  <text x="460" y="120" font-size="10.5" fill="currentColor">|(a&#x2082;-a&#x2081;)&#x00B7;(b&#x2081;&#x00D7;b&#x2082;)|</text>
  <text x="460" y="136" font-size="10.5" fill="currentColor">d = ——————————</text>
  <text x="478" y="152" font-size="10.5" fill="currentColor">|b&#x2081; &#x00D7; b&#x2082;|</text>
  <line x1="460" y1="164" x2="610" y2="164" stroke="#64748B" stroke-width="0.8" stroke-dasharray="3,2"/>
  <text x="460" y="185" font-size="10.8" font-weight="bold" fill="#0F9D58">Parallel (b&#x2082; = kb&#x2081;):</text>
  <text x="460" y="206" font-size="10.5" fill="currentColor">d = |(a&#x2082;-a&#x2081;)&#x00D7;b| / |b|</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
