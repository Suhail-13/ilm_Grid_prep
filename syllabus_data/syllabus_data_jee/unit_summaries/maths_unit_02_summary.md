# Mathematics Unit 02 Summary — Unit 2: Complex Numbers and Quadratic Equations (Sequence 03 of 14 — Official Unit 02)

Subject: Mathematics · Unit 02 (M02) · Estimated Recall: 12 min · Weightage: High (269 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 2.1 — Imaginary Unit $i$, Complex Numbers as Ordered Pairs, Algebra & Conjugate
In Class 10, whenever you tried to solve $x^2 + 1 = 0$, you wrote "$x^2 = -1$, so no real solution exists" and stopped there.
We define $i = \sqrt{-1}$, so $i^2 = -1$.
Compute successive powers step by step:

Topic 2.2 — Argand Diagram, Modulus, Argument (Amplitude) & Polar Representation Basics
Think of a city map where the center of town is the origin $O(0, 0)$. East–West streets represent the real number line, and North–South avenues represent the imaginary direction. To tell a delivery rider where $z = 3 + 4i$ lives, you have...
Every complex number $z = a + ib$ maps uniquely to the point $P(a, b)$ on the 2D coordinate plane.
The horizontal axis ($x$-axis) is called the **real axis**.

Topic 2.3 — Quadratic Equations in Real & Complex Number Systems; Discriminant & Nature of Roots
In Class 10, you learned to draw the U-shaped curve (parabola) $y = ax^2 + bx + c$ and look at where it crosses the $x$-axis — those crossing points are the **real roots** of $ax^2 + bx + c = 0$.
A **quadratic equation** has the form $ax^2 + bx + c = 0$ with leading coefficient $a \neq 0$.
Why does the quadratic formula work even when $a, b, c$ are complex numbers? Look at completing the square:

Topic 2.4 — Relations Between Roots and Coefficients & Formation of Quadratic Equations
Suppose someone hides two secret numbers $\alpha$ and $\beta$ in an envelope, and refuses to tell you either number directly — instead they hand you the quadratic equation $ax^2 + bx + c = 0$ whose roots are $\alpha$ and $\beta$.
If $\alpha$ and $\beta$ are the two roots of $ax^2 + bx + c = 0$ ($a \neq 0$), then the quadratic factors as:
$$ax^2 + bx + c = a(x - \alpha)(x - \beta) = a\left[x^2 - (\alpha + \beta)x + \alpha\beta\right]$$

Topic 2.5 — Common Roots, Location/Sign of Roots & Quadratic Inequalities/Range Connections
Imagine hanging a U-shaped jumping rope ($y = ax^2 + bx + c$, $a > 0$) across a horizontal chalk line (the $x$-axis), and planting a wooden peg at some number $k$ on the $x$-axis.
**When $D > 0$ (roots $\alpha < \beta$):** The expression factors as $a(x - \alpha)(x - \beta)$.
**Outside** the roots ($x < \alpha$ or $x > \beta$): $f(x)$ has the **same sign as $a$**.

• Key Formulas & Conditions:
Topic 2.1: Fundamental definition:
Topic 2.1: $$i = \sqrt{-1}, \qquad i^2 = -1, \qquad i^3 = -i, \qquad i^4 = 1$$
Topic 2.1: Sum of any $4$ consecutive powers ($n \in \mathbb{Z}$):
Topic 2.1: $$i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$$
Topic 2.2: Modulus and distance ($z = a + ib$, $z_1, z_2 \in \mathbb{C}$):
Topic 2.2: $$|z| = \sqrt{a^2 + b^2}, \qquad |z|^2 = z\bar{z}, \qquad |\bar{z}| = |-z| = |z|$$
Topic 2.2: Multiplicative & quotient modulus laws ($z_2 \neq 0$ for division, $n \in \mathbb{Z}$):
Topic 2.2: $$|z_1 z_2| = |z_1||z_2|, \qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}, \qquad |z^n| = |z|^n$$
Topic 2.3: Quadratic formula ($a \neq 0$; valid for all $a, b, c \in \mathbb{C}$):
Topic 2.3: $$x = \frac{-b \pm \sqrt{D}}{2a}, \qquad D = b^2 - 4ac$$
Topic 2.3: Vertex of the parabola $y = ax^2 + bx + c$ ($a, b, c \in \mathbb{R}$, $a \neq 0$):
Topic 2.3: $$\left(-\frac{b}{2a},\ -\frac{D}{4a}\right)$$

• Common Mistakes / Exam Traps:
Topic 2.1: **Trap 1 ($\sqrt{a}\sqrt{b} = \sqrt{ab}$ fails when both are negative!):** Writing $\sqrt{-4} \times \sqrt{-9} = \sqrt{(-4)(-9)} = \sqrt{36} = 6$ is **WRONG**!
Topic 2.1: **Trap 2 (Writing $\operatorname{Im}(3 - 5i) = -5i$):** Wrong! $\operatorname{Im}(3 - 5i) = -5$, a real number without $i$.
Topic 2.2: **Trap 1 (Blindly using $\theta = \tan^{-1}(b/a)$!):** For $z = -1 - i$, $\frac{b}{a} = \frac{-1}{-1} = 1$, so naive $\tan^{-1}(1) = \frac{\pi}{4}$ gives Quadrant I — completely wrong!
Topic 2.2: **Trap 2 (Writing $|z_1 + z_2| = |z_1| + |z_2|$):** False in general (equality holds only when $z_1$ and $z_2$ point in the same direction!).
Topic 2.3: **Trap 1 (Forgetting $a \neq 0$!):** In $(m - 2)x^2 + 2(m - 2)x + 2 = 0$, ALWAYS check $m = 2$ separately! If $m = 2$, the equation collapses to $2 = 0$ (no real roots!), which might belong in your answer interval!
Topic 2.3: **Trap 2 (Applying conjugate root pairs when coefficients aren't real/rational):** In $x^2 - (2 + \sqrt{3})x + 2\sqrt{3} = 0$, $2$ and $\sqrt{3}$ are roots — the conjugate $-\sqrt{3}$ is NOT a root!
Topic 2.4: **Trap 1 (Sign mistake in $S = -\frac{b}{a}$ and $x^2 - Sx + P = 0$):** Both have a **minus** sign! Forgetting the minus sign in $x^2 - Sx + P = 0$ turns the right answer into its exact distractor!
Topic 2.4: **Trap 2 (Sign of $\alpha - \beta$ vs $|\alpha - \beta|$):** If a question states $\alpha < \beta$, then $\beta - \alpha > 0$ and $\alpha - \beta < 0$.

• Quick Shortcuts:
Topic 2.1: **Instant simplification of $\frac{1 + i}{1 - i}$:** Memorize $\frac{1 + i}{1 - i} = i$ and $\frac{1 - i}{1 + i} = -i$ — they appear constantly in exams and turn ugly powers like $\left(\frac{1 + i}{1 - i}\right)^{99}$...
Topic 2.1: **Fast $(1 \pm i)^n$:** Group pairs using $(1 + i)^2 = 2i$ and $(1 - i)^2 = -2i$. Example: $(1 + i)^8 = ((1 + i)^2)^4 = (2i)^4 = 16$.
Topic 2.2: **Instant circle distance trick:** Never solve calculus or equations to maximize/minimize $|z - p|$ over $|z - c| \le r$.
Topic 2.2: **Spot Pythagorean triples:** JEE loves $3\text{–}4\text{–}5$, $6\text{–}8\text{–}10$, and $5\text{–}12\text{–}13$ distances between circle centers. Always compute $(\Delta x)^2 + (\Delta y)^2$ before expanding squares!
Topic 2.3: **Guestimate small integer complex square roots:** For $D = -3 - 4i$ or $-8 - 6i$ or $5 + 12i$, test tiny pairs $(1, 2)$, $(1, 3)$, $(2, 3)$ by checking $p^2 - q^2 = u$ and $2pq = v$ — takes 5 seconds instead of a whole...
Topic 2.3: **Complete the square for "integral roots" problems:** Turn $x^2 + 4x - n = 0$ directly into $(x + 2)^2 = n + 4$. You immediately see $n + 4$ must be a perfect square — no discriminant algebra needed!
Topic 2.4: **Check $x = 1$ and $x = -1$ immediately** whenever coefficients contain letters like $a(b - c)x^2 + b(c - a)x + c(a - b) = 0$!
Topic 2.4: **Recurrence shortcut for $x^2 - x - 1 = 0$:** Notice the golden-ratio quadratic produces the Fibonacci recurrence $S_n = S_{n-1} + S_{n-2}$!

• Key Diagrams / Takeaways:
Diagram 2.1 — Imaginary Unit $i$, Complex Numbers as Ordered Pairs, Algebra & Conjugate

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Cyclic Powers of Imaginary Unit i and Complex Conjugate Reflection" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u2t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u2t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ar-u2t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Cyclic Powers of i (Period 4) &amp; Mirror Reflection of Conjugate</text>

  <!-- Left panel: Powers of i wheel -->
  <rect x="24" y="42" width="286" height="176" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="167" y="59" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Multiply by i = Rotate 90° Anticlockwise</text>
  <circle cx="167" cy="130" r="52" fill="none" stroke="#64748B" stroke-dasharray="4 3" stroke-width="1.2"/>
  <line x1="94" y1="130" x2="240" y2="130" stroke="#64748B" stroke-opacity="0.5" stroke-width="1"/>
  <line x1="167" y1="68" x2="167" y2="192" stroke="#64748B" stroke-opacity="0.5" stroke-width="1"/>
  <!-- Curved step arrows -->
  <path d="M 213 112 A 52 52 0 0 0 185 83" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t1)"/>
  <path d="M 149 83 A 52 52 0 0 0 121 112" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t1)"/>
  <path d="M 121 148 A 52 52 0 0 0 149 177" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t1)"/>
  <path d="M 185 177 A 52 52 0 0 0 213 148" fill="none" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t1)"/>
  <circle cx="219" cy="130" r="5" fill="#0F9D58"/>
  <circle cx="167" cy="78" r="5" fill="#2563EB"/>
  <circle cx="115" cy="130" r="5" fill="#DC2626"/>
  <circle cx="167" cy="182" r="5" fill="#B8860B"/>
  <text x="231" y="134" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F9D58">1 (i⁴)</text>
  <text x="176" y="74" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#2563EB">i (i¹)</text>
  <text x="80" y="134" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#DC2626">−1 (i²)</text>
  <text x="176" y="191" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#B8860B">−i (i³)</text>
  <text x="210" y="88" font-family="system-ui,sans-serif" font-size="9.5" fill="#2563EB">×i</text>
  <text x="118" y="88" font-family="system-ui,sans-serif" font-size="9.5" fill="#2563EB">×i</text>
  <text x="118" y="177" font-family="system-ui,sans-serif" font-size="9.5" fill="#2563EB">×i</text>
  <text x="210" y="177" font-family="system-ui,sans-serif" font-size="9.5" fill="#2563EB">×i</text>
  <text x="167" y="210" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">iⁿ + iⁿ⁺¹ + iⁿ⁺² + iⁿ⁺³ = 0 (always!)</text>

  <!-- Right panel: Conjugate mirror reflection -->
  <rect x="330" y="42" width="286" height="176" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="473" y="59" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Conjugate z̄ = Mirror Image in Real Axis</text>
  <line x1="365" y1="130" x2="585" y2="130" stroke="currentColor" stroke-width="1.4" marker-end="url(#ag-u2t1)"/>
  <line x1="395" y1="196" x2="395" y2="70" stroke="currentColor" stroke-width="1.4" marker-end="url(#ag-u2t1)"/>
  <text x="580" y="145" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">Re</text>
  <text x="380" y="79" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor">Im</text>
  <line x1="395" y1="130" x2="515" y2="88" stroke="#2563EB" stroke-width="2"/>
  <line x1="395" y1="130" x2="515" y2="172" stroke="#DC2626" stroke-width="2"/>
  <line x1="515" y1="93" x2="515" y2="166" stroke="#B8860B" stroke-dasharray="4 3" stroke-width="1.5" marker-end="url(#ar-u2t1)"/>
  <circle cx="515" cy="88" r="5" fill="#2563EB"/>
  <circle cx="515" cy="172" r="5" fill="#DC2626"/>
  <text x="524" y="87" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">z = (a, b)</text>
  <text x="524" y="101" font-family="system-ui,sans-serif" font-size="10" fill="#2563EB">= a + ib</text>
  <text x="524" y="172" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">z̄ = (a, −b)</text>
  <text x="524" y="186" font-family="system-ui,sans-serif" font-size="10" fill="#DC2626">= a − ib</text>
  <text x="480" y="124" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">Flip sign of b</text>
  <text x="473" y="210" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">z + z̄ = 2a (real), z − z̄ = 2ib, z·z̄ = a² + b²</text>
</svg>

Diagram 2.2 — Argand Diagram, Modulus, Argument (Amplitude) & Polar Representation Basics

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Argand Plane with Modulus, Argument, Polar Form and 4-Quadrant Principal Argument" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u2t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="ab-u2t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="238" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Argand Plane, Polar Coordinates &amp; Principal Argument (−π, π]</text>

  <!-- Left panel: Argand triangle -->
  <rect x="24" y="42" width="290" height="186" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="169" y="59" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Modulus r &amp; Argument θ</text>
  <line x1="56" y1="184" x2="290" y2="184" stroke="currentColor" stroke-width="1.3" marker-end="url(#ag-u2t2)"/>
  <line x1="90" y1="204" x2="90" y2="70" stroke="currentColor" stroke-width="1.3" marker-end="url(#ag-u2t2)"/>
  <text x="275" y="199" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="currentColor">Re (x)</text>
  <text x="60" y="79" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="currentColor">Im (y)</text>
  <!-- Right triangle -->
  <polygon points="90,184 226,184 226,96" fill="#2563EB" fill-opacity="0.12" stroke="none"/>
  <line x1="90" y1="184" x2="226" y2="96" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u2t2)"/>
  <line x1="226" y1="96" x2="226" y2="184" stroke="#0F9D58" stroke-dasharray="4 3" stroke-width="1.6"/>
  <rect x="216" y="174" width="10" height="10" fill="none" stroke="#0F9D58" stroke-width="1.2"/>
  <path d="M 128 184 A 38 38 0 0 0 122 163" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="135" y="175" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#DC2626">θ</text>
  <text x="158" y="199" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">a = r cos θ</text>
  <text x="234" y="144" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">b = r sin θ</text>
  <text x="136" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">r = √(a² + b²)</text>
  <circle cx="226" cy="96" r="4.5" fill="#2563EB"/>
  <text x="228" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">P(a, b) : z = a + ib</text>
  <text x="77" y="197" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">O</text>
  <text x="169" y="218" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">z = r(cos θ + i sin θ)</text>

  <!-- Right panel: 4-Quadrant Principal Argument -->
  <rect x="330" y="42" width="286" height="186" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="473" y="59" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Principal Argument Formula by Quadrant</text>
  <text x="473" y="73" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(Let acute angle α = tan⁻¹|b / a|)</text>
  <line x1="352" y1="142" x2="594" y2="142" stroke="currentColor" stroke-width="1.3"/>
  <line x1="473" y1="82" x2="473" y2="202" stroke="currentColor" stroke-width="1.3"/>
  <!-- Q1 -->
  <rect x="483" y="88" width="104" height="44" rx="6" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="535" y="106" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">Q I (+, +)</text>
  <text x="535" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">θ = α</text>
  <!-- Q2 -->
  <rect x="359" y="88" width="104" height="44" rx="6" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.2"/>
  <text x="411" y="106" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">Q II (−, +)</text>
  <text x="411" y="122" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">θ = π − α</text>
  <!-- Q3 -->
  <rect x="359" y="152" width="104" height="44" rx="6" fill="#DC2626" fill-opacity="0.14" stroke="#DC2626" stroke-width="1.2"/>
  <text x="411" y="170" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">Q III (−, −)</text>
  <text x="411" y="186" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">θ = −(π − α)</text>
  <!-- Q4 -->
  <rect x="483" y="152" width="104" height="44" rx="6" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.2"/>
  <text x="535" y="170" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#B8860B">Q IV (+, −)</text>
  <text x="535" y="186" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">θ = −α</text>
  <text x="473" y="218" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Axes: +Re → 0, +Im → π/2, −Re → π, −Im → −π/2</text>
</svg>

Diagram 2.3 — Quadratic Equations in Real & Complex Number Systems; Discriminant & Nature of Roots

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Three Discriminant Cases for Quadratic Parabola" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="213" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">How Discriminant D = b² − 4ac Controls Roots (Shown for a &gt; 0)</text>

  <!-- Panel 1: D > 0 -->
  <rect x="22" y="42" width="188" height="162" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="116" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Case 1: D &gt; 0</text>
  <line x1="38" y1="132" x2="194" y2="132" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 52 76 Q 116 206 180 76" fill="none" stroke="#0F9D58" stroke-width="2.2"/>
  <circle cx="80" cy="132" r="4.5" fill="#DC2626"/>
  <circle cx="152" cy="132" r="4.5" fill="#DC2626"/>
  <text x="72" y="124" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">α</text>
  <text x="155" y="124" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">β</text>
  <text x="116" y="172" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">Cuts x-axis at 2 points</text>
  <text x="116" y="187" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">2 distinct real roots</text>

  <!-- Panel 2: D = 0 -->
  <rect x="226" y="42" width="188" height="162" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.2"/>
  <text x="320" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Case 2: D = 0</text>
  <line x1="242" y1="132" x2="398" y2="132" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 256 76 Q 320 188 384 76" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="320" cy="132" r="4.8" fill="#B8860B"/>
  <text x="320" y="150" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">x = −b / (2a)</text>
  <text x="320" y="172" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">Touches x-axis at 1 point</text>
  <text x="320" y="187" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Real &amp; equal roots (α = β)</text>

  <!-- Panel 3: D < 0 -->
  <rect x="430" y="42" width="188" height="162" rx="8" fill="#DC2626" fill-opacity="0.06" stroke="#DC2626" stroke-width="1.2"/>
  <text x="524" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">Case 3: D &lt; 0</text>
  <line x1="446" y1="132" x2="602" y2="132" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 460 72 Q 524 162 588 72" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="524" y="152" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">No x-intercept!</text>
  <text x="524" y="172" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">Complex conjugate pair</text>
  <text x="524" y="187" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">p + iq and p − iq (q ≠ 0)</text>
</svg>

Diagram 2.4 — Relations Between Roots and Coefficients & Formation of Quadratic Equations

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Bridge Between Roots, Sum/Product Coefficients, and Equation Formation" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u2t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u2t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="208" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">The Root–Coefficient Bridge (Vieta's Relations)</text>

  <!-- Left box: Equation -->
  <rect x="24" y="54" width="166" height="90" rx="8" fill="#2563EB" fill-opacity="0.11" stroke="#2563EB" stroke-width="1.5"/>
  <text x="107" y="77" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Quadratic Equation</text>
  <text x="107" y="102" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">ax² + bx + c = 0</text>
  <text x="107" y="124" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">(a ≠ 0; valid in ℝ &amp; ℂ)</text>

  <!-- Arrow left -> center -->
  <line x1="194" y1="99" x2="234" y2="99" stroke="#2563EB" stroke-width="2" marker-end="url(#ab-u2t4)"/>

  <!-- Center box: S & P master keys -->
  <rect x="238" y="48" width="164" height="102" rx="8" fill="#B8860B" fill-opacity="0.13" stroke="#B8860B" stroke-width="1.6"/>
  <text x="320" y="70" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Master Keys (S &amp; P)</text>
  <text x="320" y="96" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">S = α + β = −b / a</text>
  <text x="320" y="120" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">P = α · β = c / a</text>
  <text x="320" y="139" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">α² + β² = S² − 2P</text>

  <!-- Arrow center -> right -->
  <line x1="406" y1="99" x2="446" y2="99" stroke="#0F9D58" stroke-width="2" marker-end="url(#ag-u2t4)"/>

  <!-- Right box: Form new equation -->
  <rect x="450" y="54" width="166" height="90" rx="8" fill="#0F9D58" fill-opacity="0.11" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="533" y="77" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Build New Equation</text>
  <text x="533" y="102" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="currentColor">x² − S′x + P′ = 0</text>
  <text x="533" y="124" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">for any new roots α′, β′</text>

  <!-- Bottom strip: Transformation shortcuts -->
  <rect x="24" y="164" width="592" height="36" rx="6" fill="#64748B" fill-opacity="0.08" stroke="#64748B" stroke-width="1"/>
  <text x="320" y="186" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="currentColor">Fast Root Transformations:   1/α, 1/β → replace x by 1/x   |   α+k, β+k → replace x by x−k   |   −α, −β → replace x by −x</text>
</svg>

Diagram 2.5 — Common Roots, Location/Sign of Roots & Quadratic Inequalities/Range Connections

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Location of Roots and Always-Positive Quadratic Diagrams" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Visual Location of Roots &amp; Sign Conditions (Shown for a &gt; 0)</text>

  <!-- Panel 1: k between roots -->
  <rect x="20" y="42" width="190" height="168" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.2"/>
  <text x="115" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">α &lt; k &lt; β</text>
  <line x1="34" y1="122" x2="196" y2="122" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 48 69 Q 115 202 182 69" fill="none" stroke="#2563EB" stroke-width="2.1"/>
  <circle cx="77" cy="122" r="3.8" fill="#0F9D58"/>
  <circle cx="153" cy="122" r="3.8" fill="#0F9D58"/>
  <line x1="125" y1="122" x2="125" y2="135" stroke="#DC2626" stroke-width="1.8"/>
  <circle cx="125" cy="135" r="3.5" fill="#DC2626"/>
  <text x="125" y="114" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">k</text>
  <text x="115" y="170" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">f(k) &lt; 0</text>
  <text x="115" y="185" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(D &gt; 0 is automatic!)</text>
  <text x="115" y="199" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">General: a·f(k) &lt; 0</text>

  <!-- Panel 2: Both roots > k -->
  <rect x="225" y="42" width="190" height="168" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="320" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Both Roots &gt; k</text>
  <line x1="239" y1="122" x2="401" y2="122" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 280 72 Q 336 184 392 72" fill="none" stroke="#0F9D58" stroke-width="2.1"/>
  <circle cx="305" cy="122" r="3.8" fill="#2563EB"/>
  <circle cx="367" cy="122" r="3.8" fill="#2563EB"/>
  <line x1="270" y1="122" x2="270" y2="79" stroke="#DC2626" stroke-dasharray="3 2" stroke-width="1.4"/>
  <circle cx="270" cy="122" r="3.2" fill="#DC2626"/>
  <text x="266" y="137" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">k</text>
  <line x1="336" y1="122" x2="336" y2="132" stroke="#B8860B" stroke-width="1.5"/>
  <text x="336" y="145" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#B8860B">−b/2a</text>
  <text x="320" y="170" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">D ≥ 0,  −b/(2a) &gt; k</text>
  <text x="320" y="185" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor">and  a·f(k) &gt; 0</text>
  <text x="320" y="199" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">(For both &lt; k: −b/2a &lt; k)</text>

  <!-- Panel 3: Always positive -->
  <rect x="430" y="42" width="190" height="168" rx="8" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.2"/>
  <text x="525" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">f(x) &gt; 0 for ALL x ∈ ℝ</text>
  <line x1="444" y1="138" x2="606" y2="138" stroke="currentColor" stroke-width="1.2"/>
  <path d="M 462 72 Q 525 148 588 72" fill="none" stroke="#B8860B" stroke-width="2.2"/>
  <text x="525" y="128" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Always above x-axis!</text>
  <text x="525" y="170" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">a &gt; 0  and  D &lt; 0</text>
  <text x="525" y="185" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(For f(x) &lt; 0 ∀x: a &lt; 0, D &lt; 0)</text>
  <text x="525" y="199" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Min value = −D/(4a) &gt; 0</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
