# Mathematics Unit 07 Summary — Unit 7: Limit, Continuity and Differentiability (Sequence 09 of 14 — Official Unit 07)

Subject: Mathematics · Unit 07 (M07) · Estimated Recall: 12 min · Weightage: High (414 PYQs 2019–2026) · Try These: 92 (+17 PYQs)

• Core Concepts & Definitions:
Topic 7.1 — Real-Valued Functions, Algebra of Functions & Graphs of Simple Functions (Polynomial, Rational, Trig, Log, Exp, Modulus, GIF)
Think of a **real-valued function** like a digital juice machine with clear rules written on the side:
A function $f : D \to \mathbb{R}$ is called **real-valued** if every output $f(x)$ is a real number, and a **real function** if both input $x$ and output $f(x)$ are real numbers.
To find the **domain** (all valid real inputs), guard against just three illegal moves:

Topic 7.2 — Limits — Intuition, Left/Right Limits, Indeterminate Forms, Standard Trig/Exp/Log Limits & L'Hôpital's Rule
Imagine walking along a road toward a bridge located at $x = 2$, except one single plank right at $x = 2$ has fallen out — leaving a tiny hole!
**LHL:** Approach $a$ from values slightly **less** than $a$ ($x = a - h$, $h \to 0^+$): $\lim_{x \to a^-} f(x)$.
**RHL:** Approach $a$ from values slightly **greater** than $a$ ($x = a + h$, $h \to 0^+$): $\lim_{x \to a^+} f(x)$.

Topic 7.3 — Continuity & Differentiability (LHD/RHD, Corners/Jumps, Piecewise Functions & Relation Between Continuity and Differentiability)
Imagine drawing a curve on graph paper with a pencil:
A function $f$ is **continuous at $x = a$** if and only if ALL three match as a finite real number:
$$\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$$

Topic 7.4 — Differentiation Rules — Sum/Product/Quotient, Chain Rule, Trig/ITF/Log/Exp, Implicit Functions & Second-Order Derivatives
Imagine driving a scooter from home to school. Your speedometer tells you **how fast your position is changing right now** (rate of change = **first derivative**, $\frac{dy}{dx}$). If you twist the throttle and press the brake, the...
The derivative of $y = f(x)$ with respect to $x$ is written $f'(x)$, $y'$, $\frac{dy}{dx}$, or $\frac{d}{dx}[f(x)]$.
Defined as $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$. (Notice: derivative of any constant $c$ is $0$, because a flat horizontal line has slope $0$!)

Topic 7.5 — Applications of Derivatives — Rate of Change, Monotonicity (Increasing/Decreasing) & Maxima/Minima of One Variable
Now comes the real payoff of calculus! Think of hiking over a hilly trail described by height $y = f(x)$:
If $y = f(x)$, then $\frac{dy}{dx}$ is the instantaneous rate of change of $y$ with respect to $x$.
When both $x$ and $y$ change with time $t$, use the **Chain Rule**:

• Key Formulas & Conditions:
Topic 7.1: Domain intersection rule: $D_{f\pm g} = D_{fg} = D_f \cap D_g$; $D_{f/g} = (D_f \cap D_g) - \{x : g(x)=0\}$.
Topic 7.1: Logarithm laws (for $x, y > 0$ and base $a, b > 0, \neq 1$):
Topic 7.1: $$\log_a(xy) = \log_a x + \log_a y, \qquad \log_a\left(\frac{x}{y}\right) = \log_a x - \log_a y, \qquad \log_a(x^k) = k\log_a x$$
Topic 7.1: $$\log_a x = \frac{\ln x}{\ln a}, \qquad e^{\ln x} = x \ (x > 0), \qquad \ln(e^x) = x \ (x \in \mathbb{R})$$
Topic 7.2: **Standard Trigonometric Limits** ($x$ strictly in **radians**!):
Topic 7.2: $$\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to 0} \frac{\tan x}{x} = 1, \qquad \lim_{x \to 0} \frac{\sin^{-1} x}{x} = 1, \qquad \lim_{x \to 0} \frac{\tan^{-1} x}{x} = 1$$
Topic 7.2: $$\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}, \qquad \lim_{x \to 0} \frac{\tan x - \sin x}{x^3} = \frac{1}{2}$$
Topic 7.2: $$\lim_{x \to 0} \frac{e^x - 1}{x} = 1, \qquad \lim_{x \to 0} \frac{a^x - 1}{x} = \ln a \ (a > 0), \qquad \lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1$$
Topic 7.3: Continuity at $x = a$:
Topic 7.3: $$\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a) \quad (\text{finite real number})$$
Topic 7.3: Left-hand and right-hand derivatives at $x = a$:
Topic 7.3: $$L f'(a) = \lim_{h \to 0^+} \frac{f(a - h) - f(a)}{-h}, \qquad R f'(a) = \lim_{h \to 0^+} \frac{f(a + h) - f(a)}{h}$$

• Common Mistakes / Exam Traps:
Topic 7.1: **Trap 1 (Rounding negative decimals with GIF):** Writing $[-1.2] = -1$ is WRONG! Move LEFT on the number line: $-2 < -1.2 < -1$, so $[-1.2] = -2$ and $\{-1.2\} = -1.2 - (-2) = 0.8$.
Topic 7.1: **Trap 2 (Canceling factors before checking domain):** Simplifying $\frac{x^2 - 4}{x - 2} = x + 2$ hides the hole at $x = 2$! The function $\frac{x^2 - 4}{x - 2}$ is still **undefined** at $x = 2$.
Topic 7.2: **Trap 1 (Applying L'Hôpital when it is NOT $\frac{0}{0}$ or $\frac{\infty}{\infty}$):** Always re-verify the form after EVERY step!
Topic 7.2: **Trap 2 (Using degrees instead of radians):** $\lim_{x \to 0} \frac{\sin x^\circ}{x} = \lim_{x \to 0} \frac{\sin(\pi x/180)}{x} = \frac{\pi}{180}$, NOT $1$!
Topic 7.3: **Trap 1 (Checking only $f'(a^-) = f'(a^+)$ without continuity!):** Consider $f(x) = x$ for $x < 0$ and $x + 5$ for $x \ge 0$.
Topic 7.3: **Trap 2 (Thinking $\sin|x|$ is smooth like $\cos|x|$):** $\cos|x| = \cos x$ IS smooth at $0$, whereas $\sin|x|$ equals $|\sin x|$ near $0$ (left slope $-1$, right slope $+1$) — sharp corner at $x = 0$!
Topic 7.4: **Trap 1 (Differentiating $x^x$ as $x \cdot x^{x-1}$ or $x^x \ln x$):** BOTH are half-right! You need BOTH pieces: $\frac{d}{dx}(x^x) = x^x(1 + \ln x)$!
Topic 7.4: **Trap 2 (Forgetting $\frac{dy}{dx}$ in implicit differentiation):** Writing $\frac{d}{dx}(y^2) = 2y$ instead of $2y\frac{dy}{dx}$ ruins the entire problem!

• Quick Shortcuts:
Topic 7.1: **Split modulus & GIF by critical points first:** For any sum of $|x - a_i|$ or $[x]$, mark all zeros of expressions inside $|\cdot|$ and all integer boundaries of $[\cdot]$ on a number line, then write the plain...
Topic 7.1: **For $\min\{f(x), g(x)\}$ or $\max\{f(x), g(x)\}$:** Solve $f(x) = g(x)$ to find crossing points, test one number in each interval, and keep the lower curve (for $\min$) or upper curve (for $\max$).
Topic 7.2: **Small-$u$ replacement cheat sheet (only for *products/quotients* where no cancellation occurs!):** As $u \to 0$, replace $\sin u \to u$, $\tan u \to u$, $\sin^{-1} u \to u$, $\tan^{-1} u \to u$, $1 - \cos u \to...
Topic 7.2: **Zero-coefficient trick for finite limits:** If $\lim_{x \to 0} \frac{N(x)}{x^k}$ is finite, expand $N(x)$ up to $x^k$: EVERY coefficient of $x^0, x^1, \dots, x^{k-1}$ MUST equal $0$, and the answer equals the...
Topic 7.3: **For "$f(x) = \text{continuous factor} \times |x - a|$":** Simply plug $x = a$ into the continuous factor! Zero $\implies$ smooth/differentiable; nonzero $\implies$ sharp corner/non-differentiable!
Topic 7.3: **For "$f(x) = \text{piecewise polynomial}$ differentiable everywhere":** Write two quick equations: (1) plug $x = a$ into both pieces and equate; (2) differentiate both pieces, plug $x = a$, and equate!
Topic 7.4: **Simplify trig/ITF **before** differentiating!** Recognizing $\tan^{-1}\frac{2x}{1-x^2} = 2\tan^{-1} x$ or $\sqrt{1 \pm \sin x}$ turns a 2-page chain-rule nightmare into a 1-line derivative!
Topic 7.4: **Clear denominators before taking $y''$:** From $y' = \frac{3y}{\sqrt{1 - x^2}}$, multiply by $\sqrt{1 - x^2}$ to get $\sqrt{1 - x^2}\,y' = 3y$, then differentiate once and multiply by $\sqrt{1 - x^2}$ again — the...

• Key Diagrams / Takeaways:
Diagram 7.1 — Real-Valued Functions, Algebra of Functions & Graphs of Simple Functions (Polynomial, Rational, Trig, Log, Exp, Modulus, GIF)

<svg viewBox="0 0 640 270" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Core Graphs: Modulus, Greatest Integer Function, Exponential and Logarithm" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="258" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Four Essential Function Graphs You Must Recognize Instantly</text>

  <!-- Panel 1: |x| -->
  <rect x="20" y="42" width="142" height="196" rx="7" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1"/>
  <text x="91" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Modulus: y = |x|</text>
  <line x1="34" y1="168" x2="148" y2="168" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="91" y1="74" x2="91" y2="196" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <polyline points="42,119 91,168 140,119" fill="none" stroke="#2563EB" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="91" cy="168" r="3" fill="#2563EB"/>
  <text x="91" y="213" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">D = ℝ, R = [0, ∞)</text>
  <text x="91" y="227" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">Sharp V-corner at x = 0</text>

  <!-- Panel 2: [x] -->
  <rect x="172" y="42" width="142" height="196" rx="7" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1"/>
  <text x="243" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Step / GIF: y = [x]</text>
  <line x1="186" y1="145" x2="300" y2="145" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="243" y1="74" x2="243" y2="196" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="199" y1="183" x2="221" y2="183" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="199" cy="183" r="2.8" fill="#0F9D58"/>
  <circle cx="221" cy="183" r="2.8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="221" y1="164" x2="243" y2="164" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="221" cy="164" r="2.8" fill="#0F9D58"/>
  <circle cx="243" cy="164" r="2.8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="243" y1="145" x2="265" y2="145" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="243" cy="145" r="2.8" fill="#0F9D58"/>
  <circle cx="265" cy="145" r="2.8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="265" y1="126" x2="287" y2="126" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="265" cy="126" r="2.8" fill="#0F9D58"/>
  <circle cx="287" cy="126" r="2.8" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
  <line x1="287" y1="107" x2="302" y2="107" stroke="#0F9D58" stroke-width="2.4"/>
  <circle cx="287" cy="107" r="2.8" fill="#0F9D58"/>
  <text x="243" y="213" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">D = ℝ, R = ℤ</text>
  <text x="243" y="227" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#DC2626">Jumps at every integer</text>

  <!-- Panel 3: e^x and ln x mirror -->
  <rect x="324" y="42" width="146" height="196" rx="7" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1"/>
  <text x="397" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Inverse Mirror: eˣ &amp; ln x</text>
  <line x1="338" y1="150" x2="458" y2="150" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="382" y1="74" x2="382" y2="196" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="344" y1="188" x2="448" y2="84" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <path d="M 342 146 Q 372 144 382 132 Q 395 116 406 80" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <path d="M 386 190 Q 388 160 400 150 Q 416 137 452 126" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="382" cy="132" r="2.7" fill="#DC2626"/>
  <circle cx="400" cy="150" r="2.7" fill="#2563EB"/>
  <text x="424" y="92" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">eˣ</text>
  <text x="444" y="139" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">ln x</text>
  <text x="440" y="79" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">y=x</text>
  <text x="397" y="213" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">eˣ hits (0,1); ln x hits (1,0)</text>
  <text x="397" y="227" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#0F9D58">Mirror across line y = x</text>

  <!-- Panel 4: sin x and 1/x -->
  <rect x="480" y="42" width="140" height="196" rx="7" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1"/>
  <text x="550" y="59" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Wave: y = sin x</text>
  <line x1="490" y1="138" x2="610" y2="138" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="516" y1="78" x2="516" y2="196" stroke="currentColor" stroke-opacity="0.45" stroke-width="1"/>
  <line x1="492" y1="104" x2="608" y2="104" stroke="#64748B" stroke-opacity="0.35" stroke-dasharray="3 3"/>
  <line x1="492" y1="172" x2="608" y2="172" stroke="#64748B" stroke-opacity="0.35" stroke-dasharray="3 3"/>
  <path d="M 492 162 Q 504 176 516 138 Q 528 100 540 104 Q 552 108 564 138 Q 576 168 588 172 Q 600 176 610 144" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="509" y="102" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">1</text>
  <text x="505" y="177" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">−1</text>
  <text x="564" y="152" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">π</text>
  <text x="604" y="132" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">2π</text>
  <text x="550" y="213" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">D = ℝ, R = [−1, 1]</text>
  <text x="550" y="227" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#0F9D58">Smooth wave, period 2π</text>

  <text x="320" y="255" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="#64748B">Filled dot (●) = point included in graph · Open circle (○) = point excluded (hole)</text>
</svg>

Diagram 7.2 — Limits — Intuition, Left/Right Limits, Indeterminate Forms, Standard Trig/Exp/Log Limits & L'Hôpital's Rule

<svg viewBox="0 0 640 248" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Left-Hand Limit, Right-Hand Limit and Squeeze Idea" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u7t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u7t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="236" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Limit Exists Only When Left-Hand Approach = Right-Hand Approach</text>

  <!-- Left panel: Limit exists with removable hole -->
  <rect x="22" y="42" width="286" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="165" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Limit EXISTS (Hole Does Not Matter!)</text>
  <line x1="42" y1="184" x2="290" y2="184" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
  <line x1="72" y1="74" x2="72" y2="198" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
  <line x1="72" y1="116" x2="168" y2="116" stroke="#B8860B" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="168" y1="116" x2="168" y2="184" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <path d="M 86 170 Q 126 144 164 118" fill="none" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ab-u7t2)"/>
  <path d="M 262 86 Q 214 96 172 114" fill="none" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#ag-u7t2)"/>
  <circle cx="168" cy="116" r="5" fill="#FFFFFF" stroke="#DC2626" stroke-width="2.2"/>
  <circle cx="168" cy="152" r="3.8" fill="#DC2626"/>
  <text x="64" y="120" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#B8860B">L</text>
  <text x="168" y="198" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="108" y="132" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#2563EB">LHL → L</text>
  <text x="208" y="92" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#0F9D58">RHL → L</text>
  <text x="176" y="156" font-family="system-ui,sans-serif" font-size="9" fill="#DC2626">f(a) ≠ L (still OK!)</text>

  <!-- Right panel: Limit does not exist (jump) -->
  <rect x="332" y="42" width="286" height="174" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="475" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Limit DOES NOT EXIST (Jump Gap)</text>
  <line x1="352" y1="184" x2="600" y2="184" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
  <line x1="382" y1="74" x2="382" y2="198" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.1"/>
  <line x1="478" y1="88" x2="478" y2="184" stroke="#64748B" stroke-width="1.1" stroke-dasharray="4 3"/>
  <path d="M 392 156 Q 434 150 473 142" fill="none" stroke="#2563EB" stroke-width="2.4" marker-end="url(#ab-u7t2)"/>
  <circle cx="478" cy="142" r="4.5" fill="#2563EB"/>
  <path d="M 576 92 Q 526 98 483 102" fill="none" stroke="#0F9D58" stroke-width="2.4" marker-end="url(#ag-u7t2)"/>
  <circle cx="478" cy="102" r="4.5" fill="#FFFFFF" stroke="#0F9D58" stroke-width="2"/>
  <text x="478" y="198" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">a</text>
  <text x="424" y="138" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#2563EB">LHL = L₁</text>
  <text x="524" y="88" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" fill="#0F9D58">RHL = L₂</text>
  <text x="492" y="126" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">L₁ ≠ L₂ ⇒ DNE</text>

  <text x="320" y="233" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="#64748B">LHL = lim (x → a⁻) f(x) = lim (h → 0⁺) f(a − h)  ·  RHL = lim (x → a⁺) f(x) = lim (h → 0⁺) f(a + h)</text>
</svg>

Diagram 7.3 — Continuity & Differentiability (LHD/RHD, Corners/Jumps, Piecewise Functions & Relation Between Continuity and Differentiability)

<svg viewBox="0 0 640 242" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Jump Discontinuity vs Sharp Corner vs Smooth Differentiable Point" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="230" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Three Visual Cases at x = a: Jump, Sharp Corner &amp; Smooth Tangent</text>

  <!-- Panel 1: Jump -->
  <rect x="20" y="42" width="188" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="114" y="60" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#DC2626">1. Jump (Discontinuous)</text>
  <line x1="34" y1="166" x2="194" y2="166" stroke="currentColor" stroke-opacity="0.4" stroke-width="1"/>
  <line x1="114" y1="74" x2="114" y2="176" stroke="#64748B" stroke-dasharray="3 3" stroke-width="1"/>
  <line x1="42" y1="142" x2="114" y2="142" stroke="#DC2626" stroke-width="2.4"/>
  <circle cx="114" cy="142" r="3.8" fill="#DC2626"/>
  <line x1="114" y1="100" x2="186" y2="100" stroke="#DC2626" stroke-width="2.4"/>
  <circle cx="114" cy="100" r="3.8" fill="#FFFFFF" stroke="#DC2626" stroke-width="2"/>
  <text x="114" y="186" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">LHL ≠ RHL</text>
  <text x="114" y="198" font-family="system-ui,sans-serif" font-size="9.3" font-weight="700" text-anchor="middle" fill="#DC2626">Neither Cont. nor Diff.</text>

  <!-- Panel 2: Sharp Corner -->
  <rect x="226" y="42" width="188" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="320" y="60" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#B8860B">2. Corner (No Unique Slope)</text>
  <line x1="240" y1="166" x2="400" y2="166" stroke="currentColor" stroke-opacity="0.4" stroke-width="1"/>
  <line x1="320" y1="74" x2="320" y2="176" stroke="#64748B" stroke-dasharray="3 3" stroke-width="1"/>
  <polyline points="256,88 320,152 384,88" fill="none" stroke="#B8860B" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="320" cy="152" r="3.8" fill="#B8860B"/>
  <text x="275" y="132" font-family="system-ui,sans-serif" font-size="9" font-weight="600" fill="#2563EB">LHD = −1</text>
  <text x="330" y="132" font-family="system-ui,sans-serif" font-size="9" font-weight="600" fill="#0F9D58">RHD = +1</text>
  <text x="320" y="186" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">LHL = RHL = f(a), LHD ≠ RHD</text>
  <text x="320" y="198" font-family="system-ui,sans-serif" font-size="9.3" font-weight="700" text-anchor="middle" fill="#B8860B">Continuous, NOT Diff.</text>

  <!-- Panel 3: Smooth -->
  <rect x="432" y="42" width="188" height="162" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="526" y="60" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#0F9D58">3. Smooth (Single Tangent)</text>
  <line x1="446" y1="166" x2="606" y2="166" stroke="currentColor" stroke-opacity="0.4" stroke-width="1"/>
  <line x1="526" y1="74" x2="526" y2="176" stroke="#64748B" stroke-dasharray="3 3" stroke-width="1"/>
  <path d="M 454 150 Q 492 100 526 116 Q 560 132 598 84" fill="none" stroke="#0F9D58" stroke-width="2.5"/>
  <line x1="484" y1="98" x2="568" y2="134" stroke="#2563EB" stroke-width="1.6" stroke-dasharray="5 3"/>
  <circle cx="526" cy="116" r="4" fill="#0F9D58"/>
  <text x="526" y="186" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">LHD = RHD = finite slope</text>
  <text x="526" y="198" font-family="system-ui,sans-serif" font-size="9.3" font-weight="700" text-anchor="middle" fill="#0F9D58">Continuous AND Diff.</text>

  <text x="320" y="226" font-family="system-ui,sans-serif" font-size="10.4" font-weight="600" text-anchor="middle" fill="currentColor">Logic Chain:  Differentiable  ⇒  Continuous  ⇒  Limit Exists   (Reverse arrows are FALSE in general!)</text>
</svg>

Diagram 7.4 — Differentiation Rules — Sum/Product/Quotient, Chain Rule, Trig/ITF/Log/Exp, Implicit Functions & Second-Order Derivatives

<svg viewBox="0 0 640 236" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Chain Rule Nested Machines Diagram and Second Derivative Flow" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u7t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u7t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="224" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">How the Chain Rule Multiplies Rates Across Nested Functions</text>

  <!-- Chain diagram -->
  <rect x="34" y="60" width="90" height="50" rx="8" fill="#64748B" fill-opacity="0.10" stroke="#64748B" stroke-width="1.5"/>
  <text x="79" y="83" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">Input: x</text>
  <text x="79" y="99" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(nudge by dx)</text>

  <line x1="124" y1="85" x2="188" y2="85" stroke="#2563EB" stroke-width="2.2" marker-end="url(#ab-u7t4)"/>
  <text x="156" y="75" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">× g′(x)</text>

  <rect x="194" y="54" width="142" height="62" rx="8" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.8"/>
  <text x="265" y="77" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Inner: u = g(x)</text>
  <text x="265" y="94" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">e.g. u = 3x² + 1</text>
  <text x="265" y="108" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#64748B">du/dx = 6x</text>

  <line x1="336" y1="85" x2="400" y2="85" stroke="#0F9D58" stroke-width="2.2" marker-end="url(#ag-u7t4)"/>
  <text x="368" y="75" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">× f′(u)</text>

  <rect x="406" y="54" width="200" height="62" rx="8" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="506" y="77" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Outer: y = f(u)</text>
  <text x="506" y="94" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">e.g. y = sin(u) = sin(3x² + 1)</text>
  <text x="506" y="108" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#64748B">dy/du = cos(u)</text>

  <!-- Result bar -->
  <rect x="42" y="138" width="556" height="44" rx="7" fill="#B8860B" fill-opacity="0.11" stroke="#B8860B" stroke-width="1.4"/>
  <text x="320" y="157" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">dy/dx = (dy/du) · (du/dx) = f′(g(x)) · g′(x)</text>
  <text x="320" y="174" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Example:  d/dx [sin(3x² + 1)] = cos(3x² + 1) × 6x = 6x cos(3x² + 1)</text>

  <!-- Derivative ladder -->
  <rect x="110" y="192" width="420" height="28" rx="6" fill="#DC2626" fill-opacity="0.08" stroke="#DC2626" stroke-width="1.1"/>
  <text x="320" y="210" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" text-anchor="middle" fill="#DC2626">Order Ladder:   y  → (d/dx) →  y′ = dy/dx  → (d/dx) →  y″ = d²y/dx²</text>
</svg>

Diagram 7.5 — Applications of Derivatives — Rate of Change, Monotonicity (Increasing/Decreasing) & Maxima/Minima of One Variable

<svg viewBox="0 0 640 246" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Increasing, Decreasing, Local Maximum, Local Minimum and Sign Chart" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="234" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Reading Peaks, Valleys &amp; Slope Signs Directly From f′(x)</text>

  <!-- Axes -->
  <line x1="48" y1="158" x2="592" y2="158" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.1"/>
  <line x1="68" y1="46" x2="68" y2="168" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.1"/>

  <!-- Smooth cubic-like wave: rising (68->220), falling (220->410), rising (410->570) -->
  <path d="M 88 152 C 138 148, 165 68, 220 68 C 280 68, 345 142, 410 142 C 470 142, 515 74, 565 54" fill="none" stroke="#2563EB" stroke-width="2.8"/>

  <!-- Flat tangents at max and min -->
  <line x1="176" y1="68" x2="264" y2="68" stroke="#0F9D58" stroke-width="1.8" stroke-dasharray="5 3"/>
  <line x1="366" y1="142" x2="454" y2="142" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5 3"/>
  <circle cx="220" cy="68" r="5" fill="#0F9D58"/>
  <circle cx="410" cy="142" r="5" fill="#DC2626"/>

  <!-- Drop lines to x-axis -->
  <line x1="220" y1="73" x2="220" y2="158" stroke="#64748B" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="410" y1="147" x2="410" y2="158" stroke="#64748B" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Peak/valley labels -->
  <text x="220" y="57" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Local Max (f′ = 0, f″ &lt; 0)</text>
  <text x="410" y="131" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">Local Min (f′ = 0, f″ &gt; 0)</text>
  <text x="128" y="106" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" fill="#0F9D58">Increasing ↗</text>
  <text x="315" y="106" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#DC2626">Decreasing ↘</text>
  <text x="530" y="104" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#0F9D58">Increasing ↗</text>

  <!-- Sign chart strip -->
  <text x="58" y="191" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="end" fill="currentColor">f′(x)</text>
  <line x1="72" y1="187" x2="584" y2="187" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/>
  <rect x="76" y="175" width="140" height="24" rx="4" fill="#0F9D58" fill-opacity="0.16"/>
  <text x="146" y="191" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">+  (up)</text>
  <rect x="224" y="175" width="182" height="24" rx="4" fill="#DC2626" fill-opacity="0.15"/>
  <text x="315" y="191" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">−  (down)</text>
  <rect x="414" y="175" width="166" height="24" rx="4" fill="#0F9D58" fill-opacity="0.16"/>
  <text x="497" y="191" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">+  (up)</text>
  <circle cx="220" cy="187" r="4" fill="#B8860B"/>
  <circle cx="410" cy="187" r="4" fill="#B8860B"/>
  <text x="220" y="213" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#B8860B">x₁ (+ → −)</text>
  <text x="410" y="213" font-family="system-ui,sans-serif" font-size="9.8" font-weight="700" text-anchor="middle" fill="#B8860B">x₂ (− → +)</text>

  <text x="320" y="231" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="#64748B">Always test closed-interval endpoints a and b alongside critical points when finding Global Max / Min!</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
