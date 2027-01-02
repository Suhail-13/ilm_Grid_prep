# Mathematics Unit 14 Summary — Unit 14: Trigonometry (Sequence 02 of 14 — Official Unit 14)

Subject: Mathematics · Unit 14 (M14) · Estimated Recall: 12 min · Weightage: Low (173 PYQs 2019–2026) · Try These: 63 (-12 Practice)

• Core Concepts & Definitions:
Topic 14.1 — Angles, Radian Measure, Trigonometric Functions, Unit Circle, ASTC Signs and Allied Angles
In Class 10, you learned $\sin \theta, \cos \theta, \tan \theta$ using a **right-angled triangle**—which trapped $\theta$ strictly between $0^\circ$ and $90^\circ$!
One **radian** ($1\text{ rad}$) is the angle at the center of a circle whose arc length $l$ equals its radius $r$: $\theta = \frac{l}{r}$.
A full circle has circumference $2\pi r$, so $360^\circ = 2\pi\text{ rad}$, and hence **$180^\circ = \pi\text{ rad}$**.

Topic 14.2 — Compound Angles, Transformation Formulas and Multiple / Sub-Multiple Angles
In Class 10, students often make the mistake of thinking $\sin(30^\circ + 60^\circ) = \sin 30^\circ + \sin 60^\circ$!
$\sin(A + B) = \sin A \cos B + \cos A \sin B$ *(same sign, mixed pair)*
$\sin(A - B) = \sin A \cos B - \cos A \sin B$

Topic 14.3 — Special Angles, Extreme Values, Conditional Identities and Trigonometric Series
Have you ever wondered why the maximum height of a combined wave $3\sin\theta + 4\cos\theta$ is **$5$**, and **NOT** $3 + 4 = 7$?
Let $\theta = 18^\circ \implies 5\theta = 90^\circ \implies 2\theta = 90^\circ - 3\theta$.
Take $\sin$: $\sin 2\theta = \cos 3\theta \implies 2\sin\theta\cos\theta = 4\cos^3\theta - 3\cos\theta$.

Topic 14.4 — Trigonometric Equations (Principal and General Solutions)
In Class 10, if someone asked "solve $\sin\theta = \frac{1}{2}$", you immediately answered $\theta = 30^\circ$ ($\frac{\pi}{6}$).
**Principal solutions:** All solutions lying inside $[0, 2\pi)$.
**General solution:** All solutions across the entire real line $\mathbb{R}$, parameterized by any integer $n \in \mathbb{Z}$.

Topic 14.5 — Inverse Trigonometric Functions and Their Properties
In Unit 01, you learned that a function has an **inverse** $f^{-1}$ ONLY when it is **bijective** (one-one and onto).
**$\sin^{-1} x$:** Domain $[-1, 1]$, Range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ *(closed endpoints)*
**$\tan^{-1} x$:** Domain $\mathbb{R}$, Range $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ *(open endpoints)*

• Key Formulas & Conditions:
Topic 14.1: Arc length relation ($\theta$ strictly in **radians**!):
Topic 14.1: $$\theta = \frac{l}{r}$$
Topic 14.1: $l$: Arc length; $r$: Radius of circle ($r > 0$); $\theta$: Central angle in radians.
Topic 14.1: Degree–radian conversion:
Topic 14.2: Tangent quarter-turn shortcut:
Topic 14.2: $$\tan\left(\frac{\pi}{4} + A\right) = \frac{1 + \tan A}{1 - \tan A}, \qquad \tan\left(\frac{\pi}{4} - A\right) = \frac{1 - \tan A}{1 + \tan A}$$
Topic 14.2: Valid whenever denominators are non-zero (e.g., $\tan A \neq \pm 1$).
Topic 14.2: Triple product identities (tested over and over in JEE!):
Topic 14.3: Linear trigonometric range ($a, b, c \in \mathbb{R}$):
Topic 14.3: $$c - \sqrt{a^2 + b^2} \le a\sin\theta + b\cos\theta + c \le c + \sqrt{a^2 + b^2}$$
Topic 14.3: Special exact values:
Topic 14.3: $$\sin 18^\circ = \cos 72^\circ = \frac{\sqrt{5} - 1}{4}, \qquad \cos 36^\circ = \sin 54^\circ = \frac{\sqrt{5} + 1}{4}$$

• Common Mistakes / Exam Traps:
Topic 14.1: **Trap 1 (Checking ASTC on the NEW function instead of the ORIGINAL):** For $\sin(90^\circ + \theta)$, $\cos$ is negative in Q II, so students wrongly write $-\cos\theta$!
Topic 14.1: **Trap 2 (Thinking $\sin 2 > \sin 2^\circ$ is wrong):** A bare number like "$2$" or "$5$" inside $\sin(5)$ ALWAYS means **$5$ radians** ($\approx 286.5^\circ$, Q IV, negative!), NOT $5^\circ$!
Topic 14.2: **Trap 1 (Sign error in $\cos C - \cos D$):** $\cos C - \cos D = -2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$ (or $+2\sin\frac{C+D}{2}\sin\frac{D-C}{2}$). Forgetting the minus sign flips the entire answer!
Topic 14.2: **Trap 2 (Writing $\cos^2 A - \cos^2 B$ as $\sin(A+B)\sin(A-B)$):** Wrong sign! $\sin(A+B)\sin(A-B) = \sin^2 A - \sin^2 B = \cos^2 B - \cos^2 A$.
Topic 14.3: **Trap 1 (Adding separate maximums):** Saying max of $3\sin\theta + 4\cos\theta$ is $7$ instead of $\sqrt{9 + 16} = 5$.
Topic 14.3: **Trap 2 (Wrong $n$ in cosine product):** In $\cos A \cos 2A \cos 4A \cos 8A \cos 16A$, the highest exponent is $2^4$, so there are **$n = 5$ factors**, NOT $4$! Divide by $2^5 = 32$ and put $\sin(32A)$ on top.
Topic 14.4: **Trap 1 (Accepting $|\sin x| > 1$ or $|\cos x| > 1$):** Always test every quadratic root $t$ against $-1 \le t \le 1$ before counting solutions!
Topic 14.4: **Trap 2 (Domain restriction violations):** After solving an equation containing $\tan x$ or $\sec x$, reject any solution of the form $(2n + 1)\frac{\pi}{2}$!

• Quick Shortcuts:
Topic 14.1: **Modulo $2\pi$ reduction:** Drop any whole multiple of $2\pi$ (or $360^\circ$) immediately!
Topic 14.1: **$\sin^4 + \cos^4$ and $\sin^6 + \cos^6$ combo:** Remember $3(\sin^4\theta + \cos^4\theta) - 2(\sin^6\theta + \cos^6\theta) = 3(1-2s^2c^2) - 2(1-3s^2c^2) = 1$ (constant, independent of $\theta$!).
Topic 14.2: **Angle-plugging test:** To verify a trigonometric identity MCQ, plug in a clean angle like $\theta = 0^\circ$, $30^\circ$, or $45^\circ$ (avoiding zero denominators). Options disagree immediately!
Topic 14.2: **$\sqrt{3}$ recognition trick:** Whenever you see $\sqrt{3}\cos\theta \pm \sin\theta$ or $\cos\theta \pm \sqrt{3}\sin\theta$, immediately divide and multiply by **$2$** because $\frac{\sqrt{3}}{2} = \cos 30^\circ =...
Topic 14.3: **$\tan x + \cot x = \frac{2}{\sin 2x}$:** Instantly collapse pairs like $\tan 9^\circ + \cot 9^\circ = \frac{2}{\sin 18^\circ} = \frac{8}{\sqrt{5}-1}$!
Topic 14.3: **Symmetric sine products:** Pair $\sin(\pi - x) = \sin x$ to cut long products in half immediately (e.g., $\sin\frac{7\pi}{8} = \sin\frac{\pi}{8}$, $\sin\frac{6\pi}{8} = \sin\frac{2\pi}{8}$).
Topic 14.4: **Cycle-counting trick (saves 90 seconds):** When counting solutions of $\cos(kx) = c$ ($|c| < 1$) on $[0, L]$: first substitute $u = kx \in [0, kL]$, then count $2$ solutions per full $2\pi$ period and carefully check...
Topic 14.4: **Sum of roots in $[0, 2\pi]$:** For $\cos x = c$ ($|c| < 1$), the two roots in $[0, 2\pi]$ are $\alpha$ and $2\pi - \alpha$, so their **sum is always $2\pi$** without even finding $\alpha$!

• Key Diagrams / Takeaways:
Diagram 14.1 — Angles, Radian Measure, Trigonometric Functions, Unit Circle, ASTC Signs and Allied Angles

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Unit Circle and ASTC Quadrant Sign Rule" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ak-u14t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="ab-u14t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="238" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Unit Circle (r = 1): P(cos θ, sin θ) &amp; ASTC Quadrant Signs</text>

  <!-- Left: Unit Circle -->
  <line x1="45" y1="130" x2="295" y2="130" stroke="currentColor" stroke-width="1.4" marker-end="url(#ak-u14t1)"/>
  <line x1="170" y1="226" x2="170" y2="42" stroke="currentColor" stroke-width="1.4" marker-end="url(#ak-u14t1)"/>
  <circle cx="170" cy="130" r="74" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.8"/>
  <!-- Point P at ~40 deg -->
  <line x1="170" y1="130" x2="226" y2="82" stroke="#DC2626" stroke-width="2"/>
  <line x1="226" y1="82" x2="226" y2="130" stroke="#0F9D58" stroke-width="1.6" stroke-dasharray="4,2"/>
  <line x1="170" y1="130" x2="226" y2="130" stroke="#B8860B" stroke-width="2"/>
  <circle cx="226" cy="82" r="4" fill="#DC2626"/>
  <path d="M 194 130 A 24 24 0 0 0 188 114" fill="none" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u14t1)"/>
  <text x="200" y="120" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">θ</text>
  <text x="234" y="78" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#DC2626">P(cos θ, sin θ)</text>
  <text x="198" y="143" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#B8860B">cos θ</text>
  <text x="232" y="110" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">sin θ</text>
  <text x="252" y="126" font-family="system-ui,sans-serif" font-size="9" fill="#64748B">(1, 0) · 0</text>
  <text x="174" y="51" font-family="system-ui,sans-serif" font-size="9" fill="#64748B">(0, 1) · π/2</text>
  <text x="90" y="126" font-family="system-ui,sans-serif" font-size="9" text-anchor="end" fill="#64748B">(−1, 0) · π</text>
  <text x="174" y="216" font-family="system-ui,sans-serif" font-size="9" fill="#64748B">(0, −1) · 3π/2</text>

  <!-- Right: ASTC Quadrants -->
  <rect x="348" y="50" width="128" height="82" rx="6" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.3"/>
  <rect x="480" y="50" width="128" height="82" rx="6" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.3"/>
  <rect x="348" y="136" width="128" height="82" rx="6" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.3"/>
  <rect x="480" y="136" width="128" height="82" rx="6" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.3"/>

  <text x="412" y="75" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Q II (90°–180°)</text>
  <text x="412" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">S (sin, cosec +)</text>
  <text x="412" y="114" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">π − θ, π/2 + θ</text>

  <text x="544" y="75" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Q I (0°–90°)</text>
  <text x="544" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">A (All +)</text>
  <text x="544" y="114" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">θ, π/2 − θ</text>

  <text x="412" y="161" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Q III (180°–270°)</text>
  <text x="412" y="182" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">T (tan, cot +)</text>
  <text x="412" y="200" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">π + θ, 3π/2 − θ</text>

  <text x="544" y="161" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">Q IV (270°–360°)</text>
  <text x="544" y="182" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="currentColor">C (cos, sec +)</text>
  <text x="544" y="200" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">2π − θ, −θ, 3π/2 + θ</text>

  <text x="478" y="234" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Memory aid: "Add Sugar To Coffee" (Q1 → Q2 → Q3 → Q4)</text>
</svg>

Diagram 14.2 — Compound Angles, Transformation Formulas and Multiple / Sub-Multiple Angles

<svg viewBox="0 0 640 215" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Trigonometric Formula Family Tree from Compound Angles" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ad-u14t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="203" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">How Every Formula Grows from sin(A ± B) &amp; cos(A ± B)</text>

  <!-- Root -->
  <rect x="185" y="42" width="270" height="44" rx="8" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.8"/>
  <text x="320" y="61" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">Parent Compound Formulas</text>
  <text x="320" y="77" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">sin(A ± B) and cos(A ± B)</text>

  <!-- Arrows down -->
  <line x1="230" y1="86" x2="115" y2="122" stroke="#2563EB" stroke-width="1.6" marker-end="url(#ab-u14t2)"/>
  <line x1="320" y1="86" x2="320" y2="122" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u14t2)"/>
  <line x1="410" y1="86" x2="525" y2="122" stroke="#B8860B" stroke-width="1.6" marker-end="url(#ad-u14t2)"/>
  <text x="150" y="102" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#2563EB">Put B = A</text>
  <text x="358" y="106" font-family="system-ui,sans-serif" font-size="9" fill="#0F9D58">Add / Subtract</text>
  <text x="490" y="102" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#B8860B">Divide sin ÷ cos</text>

  <!-- Child 1 -->
  <rect x="24" y="126" width="182" height="62" rx="7" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.5"/>
  <text x="115" y="146" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Multiple &amp; Half Angles</text>
  <text x="115" y="162" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">sin 2A, cos 2A, sin 3A, cos 3A</text>
  <text x="115" y="177" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">1 ± cos 2A = 2cos²A / 2sin²A</text>

  <!-- Child 2 -->
  <rect x="229" y="126" width="182" height="62" rx="7" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="320" y="146" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Product ↔ Sum (C–D)</text>
  <text x="320" y="162" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">2sin A cos B, 2cos A cos B</text>
  <text x="320" y="177" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">sin C ± sin D, cos C ± cos D</text>

  <!-- Child 3 -->
  <rect x="434" y="126" width="182" height="62" rx="7" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.5"/>
  <text x="525" y="146" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Tangent Formulas</text>
  <text x="525" y="162" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="currentColor">tan(A ± B), tan 2A, tan 3A</text>
  <text x="525" y="177" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">tan(π/4 ± A) = (1 ± tan A)/(1 ∓ tan A)</text>
</svg>

Diagram 14.3 — Special Angles, Extreme Values, Conditional Identities and Trigonometric Series

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Amplitude Triangle for a sin theta + b cos theta and Double Angle Chain" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u14t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ab-u14t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="213" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Converting a sin θ + b cos θ into R sin(θ + α) &amp; Domino Product Law</text>

  <!-- Left: Right Triangle -->
  <polygon points="56,174 236,174 236,68" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.8"/>
  <polyline points="222,174 222,160 236,160" fill="none" stroke="currentColor" stroke-width="1.3"/>
  <text x="146" y="191" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">Base = a  (cos α = a/R)</text>
  <text x="244" y="124" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">b</text>
  <text x="244" y="139" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">(sin α = b/R)</text>
  <text x="128" y="110" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626" transform="rotate(-30.5 128 110)">R = √(a² + b²)</text>
  <text x="96" y="166" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">α</text>
  <text x="165" y="210" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="currentColor">Range: [ −√(a²+b²) , +√(a²+b²) ]</text>

  <!-- Right: Cosine Domino Chain -->
  <rect x="318" y="50" width="294" height="148" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="465" y="70" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Domino Chain: cos A · cos 2A · cos 4A · … · cos 2ⁿ⁻¹A</text>
  <rect x="334" y="84" width="76" height="30" rx="5" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.3"/>
  <text x="372" y="103" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#DC2626">2 sin A</text>
  <line x1="410" y1="99" x2="432" y2="99" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u14t3)"/>
  <rect x="436" y="84" width="72" height="30" rx="5" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.3"/>
  <text x="472" y="103" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">× cos A</text>
  <line x1="508" y1="99" x2="528" y2="99" stroke="#0F9D58" stroke-width="1.6" marker-end="url(#ag-u14t3)"/>
  <rect x="532" y="84" width="66" height="30" rx="5" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="565" y="103" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">sin 2A</text>
  <text x="465" y="138" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">Each step doubles the angle via 2 sin θ cos θ = sin 2θ!</text>
  <rect x="348" y="150" width="234" height="36" rx="6" fill="#B8860B" fill-opacity="0.14" stroke="#B8860B" stroke-width="1.3"/>
  <text x="465" y="172" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">Result = sin(2ⁿ A) / (2ⁿ sin A)</text>
</svg>

Diagram 14.4 — Trigonometric Equations (Principal and General Solutions)

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Sine Wave Crossing y = 1/2 Showing Repeated Solutions" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ak-u14t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="208" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Why sin x = 1/2 Has Infinitely Many Solutions: x = nπ + (−1)ⁿ(π/6)</text>

  <!-- Axes: x from -pi/2 to 5pi/2 mapped across 60..580 -->
  <line x1="48" y1="122" x2="600" y2="122" stroke="currentColor" stroke-width="1.4" marker-end="url(#ak-u14t4)"/>
  <line x1="145" y1="184" x2="145" y2="44" stroke="currentColor" stroke-width="1.4" marker-end="url(#ak-u14t4)"/>

  <!-- Horizontal line y = 1/2 (y=94) -->
  <line x1="56" y1="94" x2="588" y2="94" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="590" y="98" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">y = 1/2</text>

  <!-- Sine wave (1 pi = 140px; amplitude = 56px) -->
  <!-- x=0 at 145, pi/2 at 215, pi at 285, 3pi/2 at 355, 2pi at 425, 5pi/2 at 495, -pi/2 at 75 -->
  <path d="M 75 178 C 102 178 122 148 145 122 C 168 96 188 66 215 66 C 242 66 262 96 285 122 C 308 148 328 178 355 178 C 382 178 402 148 425 122 C 448 96 468 66 495 66 C 522 66 542 96 565 122" fill="none" stroke="#2563EB" stroke-width="2.2"/>

  <!-- Solution dots where y=1/2 (pi/6 = 23.3px from n*pi) -->
  <circle cx="168" cy="94" r="4.5" fill="#0F9D58"/>
  <circle cx="262" cy="94" r="4.5" fill="#0F9D58"/>
  <circle cx="448" cy="94" r="4.5" fill="#0F9D58"/>
  <circle cx="542" cy="94" r="4.5" fill="#0F9D58"/>

  <text x="168" y="81" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">π/6</text>
  <text x="262" y="81" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">5π/6</text>
  <text x="448" y="81" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">13π/6</text>
  <text x="542" y="81" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">17π/6</text>

  <!-- Axis ticks -->
  <text x="139" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">0</text>
  <text x="215" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">π/2</text>
  <text x="285" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">π</text>
  <text x="355" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">3π/2</text>
  <text x="425" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">2π</text>
  <text x="495" y="136" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">5π/2</text>
  <text x="138" y="70" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">+1</text>
  <text x="138" y="182" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">−1</text>

  <text x="320" y="201" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="currentColor">Count hits per 2π cycle: sin x = k (|k| &lt; 1) has 2 hits per full cycle [0, 2π)!</text>
</svg>

Diagram 14.5 — Inverse Trigonometric Functions and Their Properties

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Principal Value Branch Semicircles for Inverse Trigonometric Functions" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ak-u14t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Two-Semicircle Memory Map for All 6 Principal Value Branches</text>

  <!-- Left: Right Semicircle [-pi/2, pi/2] -->
  <line x1="80" y1="126" x2="250" y2="126" stroke="currentColor" stroke-width="1.2" marker-end="url(#ak-u14t5)"/>
  <line x1="150" y1="196" x2="150" y2="54" stroke="currentColor" stroke-width="1.2" marker-end="url(#ak-u14t5)"/>
  <circle cx="150" cy="126" r="56" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <path d="M 150 70 A 56 56 0 0 1 150 182" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="3.2"/>
  <circle cx="150" cy="70" r="4" fill="#2563EB"/>
  <circle cx="150" cy="182" r="4" fill="#2563EB"/>
  <text x="160" y="64" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">+π/2</text>
  <text x="160" y="192" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">−π/2</text>
  <text x="215" y="119" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">0</text>
  <text x="165" y="211" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Right Half: sin⁻¹, tan⁻¹, cosec⁻¹</text>
  <text x="165" y="222" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Odd functions: f(−x) = −f(x)</text>

  <!-- Right: Top Semicircle [0, pi] -->
  <line x1="395" y1="146" x2="570" y2="146" stroke="currentColor" stroke-width="1.2" marker-end="url(#ak-u14t5)"/>
  <line x1="480" y1="186" x2="480" y2="54" stroke="currentColor" stroke-width="1.2" marker-end="url(#ak-u14t5)"/>
  <circle cx="480" cy="146" r="56" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="3,3"/>
  <path d="M 424 146 A 56 56 0 0 1 536 146" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="3.2"/>
  <circle cx="424" cy="146" r="4" fill="#0F9D58"/>
  <circle cx="536" cy="146" r="4" fill="#0F9D58"/>
  <text x="543" y="140" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">0</text>
  <text x="415" y="140" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="end" fill="#0F9D58">π</text>
  <text x="488" y="84" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">π/2</text>
  <text x="480" y="211" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Top Half: cos⁻¹, cot⁻¹, sec⁻¹</text>
  <text x="480" y="222" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">Supplement rule: f(−x) = π − f(x)</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
