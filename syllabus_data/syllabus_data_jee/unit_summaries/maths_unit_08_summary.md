# Mathematics Unit 08 Summary — Unit 8: Integral Calculus (Sequence 10 of 14 — Official Unit 08)

Subject: Mathematics · Unit 08 (M08) · Estimated Recall: 12 min · Weightage: High (400 PYQs 2019–2026) · Try These: 105 (+30 PYQs)

• Core Concepts & Definitions:
Topic 8.1 — Indefinite Integral as Anti-Derivative, Fundamental Integrals & Trigonometric Identities
In everyday maths, almost every action has an **undo** button:
If $\frac{d}{dx}[F(x)] = f(x)$, we call $F(x)$ an **anti-derivative** (or **primitive**) of $f(x)$, and write:
$$\int f(x)\,dx = F(x) + C$$

Topic 8.2 — Integration by Substitution, Integration by Parts (ILATE) & Cancellation Form $\int e^x(f(x)+f'(x))\,dx$
Think of **Integration by Substitution** as **currency exchange** while travelling. Suppose a formula in rupees ($x$) looks messy and unfamiliar, like $\int 2x\cos(x^2)\,dx$. Notice that if you rename the "inside block" $t = x^2$, then $dt...
Remember the chain rule: $\frac{d}{dx}[F(g(x))] = F'(g(x)) \cdot g'(x)$.
Reading that backwards: whenever you spot **some inside function $g(x)$ AND its derivative $g'(x)$ multiplying $dx$**, let $t = g(x)$ so that $dt = g'(x)\,dx$:

Topic 8.3 — Partial Fractions & All 10 Standard Quadratic / Square-Root Integrals
Imagine you are handed a **mixed bill** of ₹$70$ from splitting a snack bill between two friends, and you only know how to record **one person's share at a time**. In fractions, adding two simple fractions gives one messy fraction:
First check degrees of $\frac{P(x)}{Q(x)}$!
If $\deg(P) \ge \deg(Q)$ (**improper**), perform polynomial long division first: $\frac{P(x)}{Q(x)} = \text{Quotient}(x) + \frac{\text{Remainder}(x)}{Q(x)}$, where $\deg(R) < \deg(Q)$.

Topic 8.4 — Definite Integrals, Fundamental Theorem of Calculus & Key Properties (King's Rule, Even/Odd, Periodic, Leibniz Rule Basics)
Suppose you want to measure the exact distance a car travelled from $t = 2\text{ s}$ to $t = 5\text{ s}$ when its speed $v(t)$ keeps changing smoothly.
Split $[a, b]$ into $n$ equal sub-intervals, each of width $h = \frac{b - a}{n}$. As $n \to \infty$ (so $h \to 0$):
$$\int_a^b f(x)\,dx = \lim_{n \to \infty} \frac{b - a}{n} \sum_{k=1}^{n} f\left(a + \frac{k(b - a)}{n}\right)$$

Topic 8.5 — Area of Regions Bounded by Simple Curves in Standard Forms (Lines, Parabolas, Circles, Ellipses, Modulus & Trig Curves)
Imagine you want to paint an unusually shaped wall between two wavy wooden borders. Instead of guessing the area, draw hundreds of thin **vertical stripes** of width $dx$. Each stripe is basically a tall, skinny rectangle whose height is...
**Step 1 (Rough Sketch):** Plot every curve accurately using intercepts, vertices, centers, radii, and symmetry! Never integrate blind.
**Step 2 (Find Intersections):** Solve curve equations pairwise to find exact corner points $(x, y)$.

• Key Formulas & Conditions:
Topic 8.1: Power rule ($n \neq -1$, valid on intervals where $x^n$ is defined):
Topic 8.1: $$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C, \qquad \int 1\,dx = x + C, \qquad \int 0\,dx = C$$
Topic 8.1: Logarithmic and exponential rules ($x \neq 0$; $a > 0, a \neq 1$):
Topic 8.1: $$\int \frac{1}{x}\,dx = \log_e |x| + C, \qquad \int e^x\,dx = e^x + C, \qquad \int a^x\,dx = \frac{a^x}{\log_e a} + C$$
Topic 8.2: Substitution rule ($t = g(x)$, $dt = g'(x)\,dx$):
Topic 8.2: $$\int f(g(x))\,g'(x)\,dx = \int f(t)\,dt$$
Topic 8.2: Derivative-over-function and power-chain shortcuts:
Topic 8.2: $$\int \frac{f'(x)}{f(x)}\,dx = \log_e|f(x)| + C, \qquad \int [f(x)]^n f'(x)\,dx = \frac{[f(x)]^{n+1}}{n+1} + C \;\; (n \neq -1)$$
Topic 8.3: $$\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\tan^{-1}\left(\frac{x}{a}\right) + C$$
Topic 8.3: $$\int \frac{dx}{a^2 - x^2} = \frac{1}{2a}\log_e\left|\frac{a + x}{a - x}\right| + C \;\; (x \neq \pm a)$$
Topic 8.3: $$\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\log_e\left|\frac{x - a}{x + a}\right| + C \;\; (x \neq \pm a)$$
Topic 8.3: $$\int \frac{dx}{\sqrt{a^2 - x^2}} = \sin^{-1}\left(\frac{x}{a}\right) + C \;\; (|x| < a)$$

• Common Mistakes / Exam Traps:
Topic 8.1: **Trap 1 (Using power rule on $x^{-1}$):** Writing $\int x^{-1}\,dx = \frac{x^0}{0}$ is division by zero! Always remember $\int \frac{1}{x}\,dx = \log_e |x| + C$.
Topic 8.1: **Trap 2 (Forgetting to divide by $a$ in $f(ax + b)$):** Writing $\int \sin(3x)\,dx = -\cos(3x) + C$ instead of $-\frac{1}{3}\cos(3x) + C$.
Topic 8.2: **Trap 1 (Mixing $x$ and $t$ after substitution):** Never write $\int x \sin t\,dt$! Every single $x$ and $dx$ must vanish into $t$ and $dt$ before integrating, and every $t$ must return to $x$ at the end.
Topic 8.2: **Trap 2 (Forgetting to adjust the constant factor in $dt$):** If $t = 3x^2 + 1$, then $dt = 6x\,dx$, so $x\,dx = \frac{1}{6}\,dt$ (do NOT forget the $\frac{1}{6}$!).
Topic 8.3: **Trap 1 (Partial fractions on an improper fraction):** Applying $\frac{A}{x-1} + \frac{B}{x+1}$ to $\frac{x^2}{x^2 - 1}$ is completely wrong! Always divide first: $\frac{x^2}{x^2 - 1} = 1 + \frac{1}{x^2 - 1}$.
Topic 8.3: **Trap 2 (Forgetting the $\frac{1}{a}$ factor in $\frac{1}{x^2+a^2}$ vs NO $\frac{1}{a}$ in $\frac{1}{\sqrt{a^2-x^2}}$):** Double-check by dimensions or differentiating!
Topic 8.4: **Trap 1 (Forgetting to change limits on substitution):** Writing $\int_0^1 2x e^{x^2}\,dx = \int_0^1 e^t\,dt$ happens to match only because $0^2 = 0, 1^2 = 1$!
Topic 8.4: **Trap 2 (Blindly applying King's Rule and forgetting to divide by 2):** Adding $I + I$ gives **$2I$**, NOT $I$! Half of JEE errors on King's rule are forgetting that final $\div 2$!

• Quick Shortcuts:
Topic 8.1: **Always differentiate the options back** when an indefinite integral looks ugly—sometimes checking $\frac{d}{dx}(\text{option})$ takes 15 seconds and guarantees 100% accuracy!
Topic 8.1: **Numerator-over-Denominator quick check:** If the numerator is an exact constant multiple of the denominator's derivative, $\int \frac{f'(x)}{f(x)}\,dx = \log_e|f(x)| + C$ immediately!
Topic 8.2: **Spot $\frac{x}{(1 + x)^2}$ with $e^x$:** Write $\frac{x}{(1+x)^2} = \frac{(x+1) - 1}{(1+x)^2} = \frac{1}{1+x} - \frac{1}{(1+x)^2}$.
Topic 8.2: **Spot $\frac{1 - \cos x}{1 + \cos x}$ or $\frac{x + \sin x}{1 + \cos x}$ with $e^x$:** Split into half-angles!
Topic 8.3: **Cover-up rule** finds coefficients of all distinct linear factors in under 10 seconds with zero simultaneous equations!
Topic 8.3: **Quick check for $\frac{1}{x^2 - a^2}$ vs $\frac{1}{a^2 - x^2}$:** Plug a point to verify the sign of the derivative!
Topic 8.4: **Spot $I = \int_a^b \frac{f(x)}{f(x) + f(a+b-x)}\,dx$:** Write $\frac{b - a}{2}$ instantly — verify denominator is strictly nonzero!
Topic 8.4: **Spot $I = \int_0^\pi x \cdot g(\sin x)\,dx$:** By King's rule, $I = \frac{\pi}{2}\int_0^\pi g(\sin x)\,dx = \pi\int_0^{\pi/2} g(\sin x)\,dx$ (since $\sin(\pi - x) = \sin x$)!

• Key Diagrams / Takeaways:
Diagram 8.1 — Indefinite Integral as Anti-Derivative, Fundamental Integrals & Trigonometric Identities

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Differentiation vs Integration Reverse Machine and Family of Curves F(x)+C" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u8t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u8t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Integration as Reverse Differentiation &amp; the Family F(x) + C</text>

  <!-- Left panel: Undo loop -->
  <rect x="24" y="48" width="268" height="158" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="158" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">The Reverse-Machine Idea</text>

  <rect x="44" y="96" width="90" height="44" rx="7" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.6"/>
  <text x="89" y="115" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">F(x) + C</text>
  <text x="89" y="130" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">e.g. x² + C</text>

  <rect x="182" y="96" width="90" height="44" rx="7" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="227" y="115" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">f(x)</text>
  <text x="227" y="130" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">e.g. 2x</text>

  <path d="M 134 106 Q 158 76 180 103" fill="none" stroke="#2563EB" stroke-width="1.6" marker-end="url(#ab-u8t1)"/>
  <text x="158" y="85" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#2563EB">d/dx</text>

  <path d="M 182 132 Q 158 164 136 135" fill="none" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u8t1)"/>
  <text x="158" y="162" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">∫ f(x) dx</text>

  <rect x="40" y="172" width="236" height="24" rx="5" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1"/>
  <text x="158" y="188" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" text-anchor="middle" fill="#DC2626">Check any answer: differentiate it to get f(x)</text>

  <!-- Right panel: Parallel shifted parabolas -->
  <rect x="316" y="48" width="300" height="158" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="466" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Family ∫ 2x dx = x² + C (Same Slope at x = 1)</text>

  <!-- Axes -->
  <line x1="344" y1="168" x2="588" y2="168" stroke="#64748B" stroke-width="1.1"/>
  <line x1="458" y1="80" x2="458" y2="196" stroke="#64748B" stroke-width="1.1"/>
  <text x="593" y="171" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">x</text>
  <text x="458" y="76" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">y</text>

  <!-- Three shifted curves y = x^2 + C -->
  <path d="M 382 108 Q 458 190 534 108" fill="none" stroke="#B8860B" stroke-width="1.7"/>
  <path d="M 382 128 Q 458 210 534 128" fill="none" stroke="#2563EB" stroke-width="1.9"/>
  <path d="M 382 148 Q 458 230 534 148" fill="none" stroke="#0F9D58" stroke-width="1.7"/>

  <!-- Vertical line x = 1 showing equal slope -->
  <line x1="496" y1="88" x2="496" y2="188" stroke="#DC2626" stroke-dasharray="3,3" stroke-width="1.2"/>
  <text x="496" y="198" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">x = 1</text>

  <!-- Parallel tangent ticks at x = 1 -->
  <line x1="484" y1="146" x2="508" y2="128" stroke="#DC2626" stroke-width="1.5"/>
  <line x1="484" y1="166" x2="508" y2="148" stroke="#DC2626" stroke-width="1.5"/>
  <line x1="484" y1="186" x2="508" y2="168" stroke="#DC2626" stroke-width="1.5"/>

  <!-- Labels -->
  <text x="538" y="110" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">C = +2</text>
  <text x="538" y="131" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">C = 0</text>
  <text x="538" y="152" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">C = −2</text>
  <text x="342" y="96" font-family="system-ui,sans-serif" font-size="9" fill="#DC2626">Parallel tangents</text>
  <text x="342" y="107" font-family="system-ui,sans-serif" font-size="9" fill="#DC2626">(slope = 2 on all!)</text>
</svg>

Diagram 8.2 — Integration by Substitution, Integration by Parts (ILATE) & Cancellation Form $\int e^x(f(x)+f'(x))\,dx$

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Substitution Flow, ILATE Priority Ladder and Cancellation Form" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u8t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u8t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Three Core Integration Engines: Substitution, ILATE &amp; eˣ Cancellation</text>

  <!-- Left panel: ILATE ladder -->
  <rect x="24" y="44" width="232" height="178" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="140" y="62" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">ILATE Rule: Pick First Function (u)</text>

  <rect x="44" y="72" width="136" height="24" rx="5" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.3"/>
  <text x="112" y="88" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">I — Inverse Trig (sin⁻¹x)</text>

  <rect x="44" y="100" width="136" height="24" rx="5" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.3"/>
  <text x="112" y="116" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">L — Logarithmic (logₑ x)</text>

  <rect x="44" y="128" width="136" height="24" rx="5" fill="#2563EB" fill-opacity="0.15" stroke="#2563EB" stroke-width="1.3"/>
  <text x="112" y="144" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">A — Algebraic (x, x²)</text>

  <rect x="44" y="156" width="136" height="24" rx="5" fill="#0F9D58" fill-opacity="0.15" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="112" y="172" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">T — Trig (sin x, cos x)</text>

  <rect x="44" y="184" width="136" height="24" rx="5" fill="#64748B" fill-opacity="0.18" stroke="#64748B" stroke-width="1.3"/>
  <text x="112" y="200" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">E — Exponential (eˣ, aˣ)</text>

  <!-- Vertical priority arrow -->
  <line x1="204" y1="80" x2="204" y2="196" stroke="#2563EB" stroke-width="1.8" marker-end="url(#ab-u8t2)"/>
  <text x="214" y="88" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#DC2626">Pick</text>
  <text x="214" y="99" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#DC2626">as u</text>
  <text x="214" y="188" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#64748B">Pick</text>
  <text x="214" y="199" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#64748B">as v</text>

  <!-- Right top panel: Substitution pipeline -->
  <rect x="274" y="44" width="342" height="94" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="445" y="62" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">Substitution Pipeline (Reverse Chain Rule)</text>

  <rect x="288" y="76" width="90" height="44" rx="6" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.3"/>
  <text x="333" y="95" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#2563EB">∫ f(g(x))g'(x)dx</text>
  <text x="333" y="110" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="currentColor">Set t = g(x)</text>

  <line x1="378" y1="98" x2="399" y2="98" stroke="#2563EB" stroke-width="1.6" marker-end="url(#ab-u8t2)"/>

  <rect x="401" y="76" width="84" height="44" rx="6" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="443" y="95" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#0F9D58">∫ f(t) dt</text>
  <text x="443" y="110" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="currentColor">Easy! = F(t) + C</text>

  <line x1="485" y1="98" x2="506" y2="98" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u8t2)"/>

  <rect x="508" y="76" width="94" height="44" rx="6" fill="#B8860B" fill-opacity="0.15" stroke="#B8860B" stroke-width="1.3"/>
  <text x="555" y="95" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#B8860B">F(g(x)) + C</text>
  <text x="555" y="110" font-family="system-ui,sans-serif" font-size="8.8" text-anchor="middle" fill="currentColor">Swap back to x!</text>

  <!-- Right bottom panel: Cancellation form -->
  <rect x="274" y="150" width="342" height="72" rx="8" fill="#0F9D58" fill-opacity="0.09" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="445" y="170" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#0F9D58">Magic Cancellation Form (High-Yield JEE Pattern)</text>
  <text x="445" y="191" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">∫ eˣ [ f(x) + f'(x) ] dx  =  eˣ · f(x) + C</text>
  <text x="445" y="210" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Wait: ∫ eˣ f'(x) dx cancels −∫ eˣ f'(x) dx from integrating eˣ f(x) by parts!</text>
</svg>

Diagram 8.3 — Partial Fractions & All 10 Standard Quadratic / Square-Root Integrals

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Decision Map for Partial Fractions and Standard Quadratic Square-Root Integrals" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u8t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u8t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="au-u8t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Roadmap: Rational Fractions &amp; Standard Quadratic / √Q Integrals</text>

  <!-- Root node -->
  <rect x="195" y="42" width="250" height="32" rx="7" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.5"/>
  <text x="320" y="62" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Identify Form of P(x)/Q(x) or √Q(x)</text>

  <!-- Three arrows down -->
  <line x1="250" y1="74" x2="114" y2="100" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u8t3)"/>
  <line x1="320" y1="74" x2="320" y2="100" stroke="#0F9D58" stroke-width="1.5" marker-end="url(#ag-u8t3)"/>
  <line x1="390" y1="74" x2="526" y2="100" stroke="#B8860B" stroke-width="1.5" marker-end="url(#au-u8t3)"/>

  <!-- Branch 1: Partial Fractions -->
  <rect x="20" y="102" width="188" height="118" rx="8" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.4"/>
  <text x="114" y="121" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#2563EB">1. Factorable P(x) / Q(x)</text>
  <text x="114" y="138" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">deg P ≥ deg Q → Divide first!</text>
  <text x="114" y="156" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Distinct (x−a)(x−b) → A/(x−a)+B/(x−b)</text>
  <text x="114" y="173" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Repeated (x−a)² → A/(x−a)+B/(x−a)²</text>
  <text x="114" y="190" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Irred. (x²+bx+c) → (Ax+B)/(x²+bx+c)</text>
  <text x="114" y="208" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#2563EB">→ logₑ|·| and tan⁻¹(·) terms</text>

  <!-- Branch 2: Linear / Quadratic or sqrt(Quadratic) -->
  <rect x="226" y="102" width="188" height="118" rx="8" fill="#0F9D58" fill-opacity="0.08" stroke="#0F9D58" stroke-width="1.4"/>
  <text x="320" y="121" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#0F9D58">2. (px+q)/Q  or  (px+q)/√Q</text>
  <text x="320" y="139" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Write px + q = A(2ax+b) + B</text>
  <text x="320" y="156" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Part A → Put t = Q (logₑ|Q| or 2√Q)</text>
  <text x="320" y="173" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Part B → Complete square:</text>
  <text x="320" y="189" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">a[(x + b/2a)² ± k²]</text>
  <text x="320" y="208" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#0F9D58">→ Match standard tan⁻¹, sin⁻¹, logₑ</text>

  <!-- Branch 3: Numerator sqrt(a^2 +- x^2) -->
  <rect x="432" y="102" width="188" height="118" rx="8" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.4"/>
  <text x="526" y="121" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#B8860B">3. Numerator √(a² ± x²), √(x²−a²)</text>
  <text x="526" y="139" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">Memory Pattern (all start same!):</text>
  <text x="526" y="156" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">(x/2)·√(same)  ±  (a²/2)·(1/√same)</text>
  <text x="526" y="174" font-family="system-ui,sans-serif" font-size="9.1" text-anchor="middle" fill="#DC2626">√(a²−x²) → x = a sin θ (sin⁻¹)</text>
  <text x="526" y="190" font-family="system-ui,sans-serif" font-size="9.1" text-anchor="middle" fill="#2563EB">√(a²+x²) → x = a tan θ (+ logₑ)</text>
  <text x="526" y="206" font-family="system-ui,sans-serif" font-size="9.1" text-anchor="middle" fill="#0F9D58">√(x²−a²) → x = a sec θ (− logₑ)</text>
</svg>

Diagram 8.4 — Definite Integrals, Fundamental Theorem of Calculus & Key Properties (King's Rule, Even/Odd, Periodic, Leibniz Rule Basics)

<svg viewBox="0 0 640 235" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Riemann Sum Rectangles for Signed Area and King's Rule Reflection Symmetry" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="223" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Definite Integral as Signed Area Sum &amp; King's Rule Symmetry</text>

  <!-- Left panel: Riemann Sum signed area -->
  <rect x="24" y="44" width="290" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="169" y="62" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="currentColor">Adding Thin Rectangles: Signed Area</text>

  <!-- Axes -->
  <line x1="40" y1="142" x2="298" y2="142" stroke="#64748B" stroke-width="1.2"/>
  <line x1="56" y1="74" x2="56" y2="196" stroke="#64748B" stroke-width="1.2"/>

  <!-- Positive rectangles (blue) -->
  <rect x="74" y="106" width="22" height="36" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>
  <rect x="96" y="88" width="22" height="54" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>
  <rect x="118" y="86" width="22" height="56" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>
  <rect x="140" y="102" width="22" height="40" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>
  <rect x="162" y="124" width="22" height="18" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="0.9"/>

  <!-- Negative rectangles (red) -->
  <rect x="184" y="142" width="22" height="22" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="0.9"/>
  <rect x="206" y="142" width="22" height="36" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="0.9"/>
  <rect x="228" y="142" width="22" height="30" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="0.9"/>
  <rect x="250" y="142" width="22" height="14" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="0.9"/>

  <!-- Smooth curve -->
  <path d="M 74 114 C 102 68, 148 72, 184 142 C 206 184, 240 192, 272 142" fill="none" stroke="currentColor" stroke-width="2"/>

  <text x="74" y="155" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="272" y="137" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">b</text>
  <text x="129" y="114" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#2563EB">+ Area</text>
  <text x="226" y="162" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">− Area</text>
  <text x="169" y="208" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#64748B">Above x-axis adds (+); below x-axis subtracts (−)</text>

  <!-- Right panel: King's Rule reflection -->
  <rect x="330" y="44" width="286" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="473" y="62" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="currentColor">King's Rule: Flip Left ↔ Right Across Midpoint</text>

  <line x1="348" y1="158" x2="598" y2="158" stroke="#64748B" stroke-width="1.2"/>
  <!-- Midpoint mirror line -->
  <line x1="473" y1="74" x2="473" y2="170" stroke="#B8860B" stroke-dasharray="4,3" stroke-width="1.4"/>
  <text x="473" y="180" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#B8860B">(a+b)/2</text>

  <!-- Curve f(x) shaded blue -->
  <path d="M 378 158 L 378 136 Q 430 120 480 94 Q 530 72 568 106 L 568 158 Z" fill="#2563EB" fill-opacity="0.14" stroke="none"/>
  <path d="M 378 136 Q 430 120 480 94 Q 530 72 568 106" fill="none" stroke="#2563EB" stroke-width="2"/>

  <!-- Reflected curve f(a+b-x) dashed green -->
  <path d="M 378 106 Q 416 72 466 94 Q 516 120 568 136" fill="none" stroke="#0F9D58" stroke-width="2" stroke-dasharray="5,3"/>

  <text x="378" y="170" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="568" y="170" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">b</text>
  <text x="530" y="79" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">f(x)</text>
  <text x="385" y="83" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">f(a+b−x)</text>

  <rect x="348" y="188" width="250" height="22" rx="5" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1"/>
  <text x="473" y="203" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Same shaded area! Add both → 2I cancels ugly terms</text>
</svg>

Diagram 8.5 — Area of Regions Bounded by Simple Curves in Standard Forms (Lines, Parabolas, Circles, Ellipses, Modulus & Trig Curves)

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Vertical dx Strip vs Horizontal dy Strip for Area Between Two Curves" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#B8860B" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Two Ways to Slice Any Bounded Region: Vertical (dx) vs Horizontal (dy)</text>

  <!-- Left panel: Vertical strip dx -->
  <rect x="24" y="44" width="290" height="178" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="169" y="62" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#2563EB">Vertical Strip: ∫ₐᵇ (y_top − y_bottom) dx</text>

  <line x1="42" y1="184" x2="298" y2="184" stroke="#64748B" stroke-width="1.1"/>
  <line x1="56" y1="74" x2="56" y2="196" stroke="#64748B" stroke-width="1.1"/>

  <!-- Shaded region between upper parabola & lower line -->
  <path d="M 88 156 Q 172 68 258 118 L 258 118 L 88 156 Z" fill="#2563EB" fill-opacity="0.14" stroke="none"/>
  <!-- Upper curve -->
  <path d="M 74 168 Q 172 66 274 126" fill="none" stroke="#2563EB" stroke-width="2"/>
  <!-- Lower line -->
  <line x1="72" y1="160" x2="274" y2="114" stroke="#0F9D58" stroke-width="2"/>

  <!-- Vertical strip -->
  <rect x="160" y="96" width="16" height="43" fill="#B8860B" fill-opacity="0.35" stroke="#B8860B" stroke-width="1.3"/>
  <text x="168" y="196" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#B8860B">dx</text>
  <line x1="88" y1="156" x2="88" y2="184" stroke="#64748B" stroke-dasharray="3,2" stroke-width="1"/>
  <line x1="258" y1="118" x2="258" y2="184" stroke="#64748B" stroke-dasharray="3,2" stroke-width="1"/>
  <text x="88" y="196" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="258" y="196" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">b</text>
  <text x="200" y="87" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">y_top = f(x)</text>
  <text x="198" y="150" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">y_bottom = g(x)</text>
  <text x="169" y="213" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Best for y = f(x), parabolas x² = 4ay, trig curves</text>

  <!-- Right panel: Horizontal strip dy -->
  <rect x="330" y="44" width="286" height="178" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="473" y="62" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="#0F9D58">Horizontal Strip: ∫_c^d (x_right − x_left) dy</text>

  <line x1="350" y1="184" x2="598" y2="184" stroke="#64748B" stroke-width="1.1"/>
  <line x1="378" y1="74" x2="378" y2="196" stroke="#64748B" stroke-width="1.1"/>

  <!-- Shaded region between sideways parabola x = y^2/4 and line x = y + 3 -->
  <path d="M 412 168 Q 372 132 486 84 L 412 168 Z" fill="#0F9D58" fill-opacity="0.14" stroke="none"/>
  <!-- Sideways parabola -->
  <path d="M 434 180 Q 350 132 504 78" fill="none" stroke="#2563EB" stroke-width="2"/>
  <!-- Line -->
  <line x1="398" y1="184" x2="500" y2="68" stroke="#0F9D58" stroke-width="2"/>

  <!-- Horizontal strip -->
  <rect x="392" y="118" width="58" height="13" fill="#B8860B" fill-opacity="0.35" stroke="#B8860B" stroke-width="1.3"/>
  <text x="364" y="128" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#B8860B">dy</text>
  <line x1="378" y1="84" x2="486" y2="84" stroke="#64748B" stroke-dasharray="3,2" stroke-width="1"/>
  <line x1="378" y1="168" x2="412" y2="168" stroke="#64748B" stroke-dasharray="3,2" stroke-width="1"/>
  <text x="368" y="88" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="end" fill="currentColor">d</text>
  <text x="368" y="171" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="end" fill="currentColor">c</text>
  <text x="492" y="130" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="#0F9D58">x_right</text>
  <text x="394" y="109" font-family="system-ui,sans-serif" font-size="9.2" font-weight="700" fill="#2563EB">x_left</text>
  <text x="473" y="213" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Best for sideways parabolas y² = 4ax + line</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
