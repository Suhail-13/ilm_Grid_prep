# Mathematics Unit 06 Summary — Unit 6: Sequence and Series (Sequence 04 of 14 — Official Unit 06)

Subject: Mathematics · Unit 06 (M06) · Estimated Recall: 12 min · Weightage: Medium (228 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 6.1 — Sequences, Arithmetic Progression (AP), General Term & Sum of $n$ Terms
Suppose you start saving pocket money in a piggy bank. On Day 1 you put in ₹10, on Day 2 you put in ₹15, on Day 3 you put in ₹20, and on Day 4 you put in ₹25. Notice how predictable this list is: every single day, you add the **exact same...
A **sequence** is an ordered function from natural numbers $\mathbb{N} = \{1, 2, 3, \dots\}$ to real numbers $\mathbb{R}$, written $a_1, a_2, a_3, \dots, a_n, \dots$ (or $T_1, T_2, T_3, \dots$).
$a_n$ (or $T_n$) is called the **$n$th term** or **general term**. Plugging $n = 1, 2, 3, \dots$ gives every term.

Topic 6.2 — Properties of AP, Selection of Terms & Insertion of Arithmetic Means (AMs)
Imagine placing **fence posts** at equal spacing between a left wall (at position $a$) and a right wall (at position $b$).
Three numbers $a, b, c$ are in AP if and only if the difference between consecutive pairs matches:
$$b - a = c - b \iff 2b = a + c \iff b = \frac{a + c}{2}$$

Topic 6.3 — Geometric Progression (GP), General Term, Sum of $n$ Terms & Infinite GP
In an Arithmetic Progression, you **add** the same step every time (₹10, ₹15, ₹20, ₹25, ...).
A sequence of **non-zero** numbers $a_1, a_2, a_3, \dots$ is a **GP** if the ratio of every term to the previous term is a fixed non-zero constant $r$:
$$\frac{a_{n+1}}{a_n} = r \quad \text{for all } n \ge 1$$

Topic 6.4 — Properties of GP & Insertion of Geometric Means (GMs)
In Topic 6.2, you inserted equally **spaced** fence posts between $a$ and $b$ by **adding** a fixed step $d$ each time.
Three non-zero numbers $a, b, c$ are in GP if and only if:
$$\frac{b}{a} = \frac{c}{b} \iff b^2 = ac$$

Topic 6.5 — Relation Between A.M. and G.M. (AM–GM Inequality), Optimization & Mixed AP–GP Problems
Suppose someone gives you a rope of fixed length $40\text{ m}$ to fence a rectangular garden.
Let $A = \frac{a + b}{2}$ and $G = \sqrt{ab}$. Subtract them:
$$A - G = \frac{a + b}{2} - \sqrt{ab} = \frac{a - 2\sqrt{ab} + b}{2} = \frac{(\sqrt{a} - \sqrt{b})^2}{2} \ge 0$$

• Key Formulas & Conditions:
Topic 6.1: $n$th term of an AP (first term $a$, common difference $d$, $n \in \mathbb{N}$):
Topic 6.1: $$a_n = a + (n - 1)d$$
Topic 6.1: Common difference from any two distinct terms $a_p, a_q$ ($p \neq q$):
Topic 6.1: $$d = \frac{a_p - a_q}{p - q}$$
Topic 6.2: Single Arithmetic Mean (AM) between $a$ and $b$:
Topic 6.2: $$A = \frac{a + b}{2}$$
Topic 6.2: Insertion of $n$ AMs ($A_1, \dots, A_n$) between $a$ and $b$:
Topic 6.2: $$d = \frac{b - a}{n + 1}, \qquad A_k = a + k\frac{b - a}{n + 1} \quad (1 \le k \le n)$$
Topic 6.3: $n$th term of a GP ($a \neq 0, r \neq 0, n \in \mathbb{N}$):
Topic 6.3: $$a_n = ar^{n-1}$$
Topic 6.3: $k$th term from the end of a finite GP with last term $l$:
Topic 6.3: $$T_k^{\text{end}} = \frac{l}{r^{k-1}}$$

• Common Mistakes / Exam Traps:
Topic 6.1: **Trap 1 (Off-by-one in $n$):** Writing $a_n = a + nd$ instead of $a + (n - 1)d$, or forgetting the "$+1$" when counting terms from $a$ to $l$: $n = \frac{l - a}{d} + 1$, NOT $\frac{l - a}{d}$!
Topic 6.1: **Trap 2 (Confusing $d$ with $\alpha$ in $S_n = \alpha n^2 + \beta n$):** Remember $S_n = \frac{d}{2}n^2 + \dots$, so **$d = 2\alpha$**, NOT $\alpha$! For instance, if $S_n = 3n^2 + 5n$, then $d = 6$ (NOT $3$).
Topic 6.2: **Trap 1 (Dividing by $n$ instead of $n + 1$):** Inserting $n$ AMs between $a$ and $b$ creates **$n + 1$ gaps**, so $d = \frac{b - a}{n + 1}$, NOT $\frac{b - a}{n}$!
Topic 6.2: **Trap 2 (Forgetting the common difference is $2d$ for 4 symmetric terms):** When you choose $a - 3d, a - d, a + d, a + 3d$, the difference between adjacent terms is $(a - d) - (a - 3d) = \mathbf{2d}$, NOT $d$!
Topic 6.3: **Trap 1 (Using $S_\infty = \frac{a}{1 - r}$ when $|r| \ge 1$):** Always verify $|r| < 1$ before applying $S_\infty$!
Topic 6.3: **Trap 2 (Writing $r^n - 1$ with exponent $n - 1$):** The general term has $r^{\mathbf{n-1}}$, while the sum formula has $r^{\mathbf{n}} - 1$! Double-check at $n = 1$: $\frac{a(r^1 - 1)}{r - 1} = a$.
Topic 6.4: **Trap 1 (Zero term trap in $b^2 = ac$):** When solving $b^2 = ac$ for a variable $x$, **always plug your roots back** to confirm none of the terms become $0$!
Topic 6.4: **Trap 2 (Writing $r = (b/a)^{1/n}$ instead of $(b/a)^{1/(n+1)}$):** Just like AMs, inserting $n$ GMs creates **$n + 1$ steps**, so the exponent is $\frac{1}{n + 1}$!

• Quick Shortcuts:
Topic 6.1: **Instant $S_n \to a_n$ rule:** If $S_n = \alpha n^2 + \beta n$, replace $n^2$ by $(2n - 1)$ and $n$ by $1$ to get $a_n = \alpha(2n - 1) + \beta$ in 2 seconds!
Topic 6.1: **Instant $S_p - S_q$ shortcut:** Never compute $S_p$ and $S_q$ separately if you only need $S_{30} - S_{10}$—notice it is the sum of the $20$ terms from $a_{11}$ to $a_{30}$, i.e., $\frac{20}{2}(a_{11} + a_{30}) =...
Topic 6.2: **Sum of 4 symmetric terms trick:** Write $(a - 3k)(a - k)(a + k)(a + 3k) + (2k)^4 = (a^2 - 9k^2)(a^2 - k^2) + 16k^4 = (a^2 - 5k^2)^2$!
Topic 6.2: **Single-line AP sum-to-term ratio:** Whenever $\frac{S_m}{S_n} = \frac{m^2}{n^2}$ for an AP, the AP is immediately proportional to $1, 3, 5, 7, \dots$ (since $S_n = cn^2 \implies a_n = c(2n - 1)$), so $\frac{a_p}{a_q}...
Topic 6.3: **Sum of all $\div$ Sum of odd (even count $2m$):** $\frac{S_{2m}}{S_{\text{odd}}} = 1 + r \implies r = \frac{S_{2m}}{S_{\text{odd}}} - 1$ instantly!
Topic 6.3: **Infinite GP + Sum of squares:** If $S = \frac{a}{1 - r}$ and $Q = \frac{a^2}{1 - r^2}$, divide immediately: $\frac{Q}{S} = \frac{a}{1 + r}$.
Topic 6.4: **Instant $T_p T_q = T_m^2$ elimination:** Whenever a JEE question gives $T_3 T_5 = k$ and $T_2 + T_6 = s$, immediately write $T_4 = \sqrt{k}$ (for positive GP), express $T_2 = T_4 / r^2$ and $T_6 = T_4 r^2$, and solve...
Topic 6.4: **Sum-and-product quadratic trick:** If $a_1 a_5 = P$ and $a_2 + a_4 = S$, then since $a_2 a_4 = a_1 a_5 = P$, the numbers $a_2$ and $a_4$ are literally the **two roots of $x^2 - Sx + P = 0$**!

• Key Diagrams / Takeaways:
Diagram 6.1 — Sequences, Arithmetic Progression (AP), General Term & Sum of $n$ Terms

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="AP Staircase Growth and Gauss First-Plus-Last Pairing Diagram" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u6t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="ab-u6t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="233" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">AP Equal-Step Staircase &amp; Gauss Pairing Proof for Sₙ</text>

  <!-- Left panel: staircase -->
  <text x="165" y="50" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Constant Jump +d at Every Step</text>
  <line x1="30" y1="186" x2="296" y2="186" stroke="#64748B" stroke-width="1.4"/>
  <!-- Bars: heights 36, 58, 80, 102, 124 -->
  <rect x="44" y="150" width="36" height="36" rx="3" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.4"/>
  <rect x="94" y="128" width="36" height="58" rx="3" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.4"/>
  <rect x="144" y="106" width="36" height="80" rx="3" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.4"/>
  <rect x="194" y="84" width="36" height="102" rx="3" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.4"/>
  <rect x="244" y="62" width="36" height="124" rx="3" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.6"/>
  <!-- Step +d indicators -->
  <line x1="80" y1="150" x2="94" y2="150" stroke="#0F9D58" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="87" y1="150" x2="87" y2="130" stroke="#0F9D58" stroke-width="1.4" marker-end="url(#ag-u6t1)"/>
  <text x="87" y="121" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">+d</text>
  <line x1="130" y1="128" x2="144" y2="128" stroke="#0F9D58" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="137" y1="128" x2="137" y2="108" stroke="#0F9D58" stroke-width="1.4" marker-end="url(#ag-u6t1)"/>
  <text x="137" y="99" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">+d</text>
  <line x1="180" y1="106" x2="194" y2="106" stroke="#0F9D58" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="187" y1="106" x2="187" y2="86" stroke="#0F9D58" stroke-width="1.4" marker-end="url(#ag-u6t1)"/>
  <text x="187" y="77" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">+d</text>
  <line x1="230" y1="84" x2="244" y2="84" stroke="#0F9D58" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="237" y1="84" x2="237" y2="64" stroke="#0F9D58" stroke-width="1.4" marker-end="url(#ag-u6t1)"/>
  <text x="237" y="55" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#0F9D58">+d</text>
  <!-- Labels under bars -->
  <text x="62" y="202" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">a₁</text>
  <text x="112" y="202" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">a₂</text>
  <text x="162" y="202" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">a₃</text>
  <text x="212" y="202" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">a₄</text>
  <text x="262" y="202" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#B8860B">a₅</text>
  <text x="165" y="222" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">aₙ = a + (n − 1)d  (linear in n)</text>

  <!-- Divider -->
  <line x1="318" y1="44" x2="318" y2="225" stroke="#64748B" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="4,3"/>

  <!-- Right panel: Gauss pairing -->
  <text x="476" y="50" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Pair First + Last to Get Sₙ</text>
  <rect x="342" y="68" width="268" height="34" rx="6" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.2"/>
  <text x="372" y="89" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">a</text>
  <text x="424" y="89" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">a+d</text>
  <text x="476" y="89" font-family="system-ui,sans-serif" font-size="11" text-anchor="middle" fill="#64748B">…</text>
  <text x="528" y="89" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">l−d</text>
  <text x="580" y="89" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">l</text>

  <rect x="342" y="112" width="268" height="34" rx="6" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.2"/>
  <text x="372" y="133" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">l</text>
  <text x="424" y="133" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">l−d</text>
  <text x="476" y="133" font-family="system-ui,sans-serif" font-size="11" text-anchor="middle" fill="#64748B">…</text>
  <text x="528" y="133" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">a+d</text>
  <text x="580" y="133" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">a</text>

  <text x="331" y="120" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">+</text>
  <line x1="342" y1="156" x2="610" y2="156" stroke="#0F9D58" stroke-width="1.6"/>
  <text x="372" y="174" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">a+l</text>
  <text x="424" y="174" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">a+l</text>
  <text x="476" y="174" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="#64748B">…</text>
  <text x="528" y="174" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">a+l</text>
  <text x="580" y="174" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">a+l</text>

  <rect x="358" y="186" width="236" height="32" rx="6" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="476" y="206" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">2Sₙ = n(a + l)  →  Sₙ = (n/2)(a + l)</text>
</svg>

Diagram 6.2 — Properties of AP, Selection of Terms & Insertion of Arithmetic Means (AMs)

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Insertion of n Arithmetic Means Between a and b and Equidistant Pair Symmetry" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u6t2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="213" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Inserting n Arithmetic Means Between a &amp; b (n + 1 Equal Gaps)</text>

  <!-- Symmetry arcs above -->
  <path d="M 70 110 Q 320 42 570 110" fill="none" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="5,3"/>
  <text x="320" y="57" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">a + b  (outer pair sum)</text>
  <path d="M 170 110 Q 320 68 470 110" fill="none" stroke="#2563EB" stroke-width="1.4"/>
  <text x="320" y="83" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">A₁ + Aₙ = a + b</text>
  <path d="M 270 110 Q 320 90 370 110" fill="none" stroke="#0F9D58" stroke-width="1.3"/>

  <!-- Main number line -->
  <line x1="40" y1="122" x2="600" y2="122" stroke="#64748B" stroke-width="2"/>
  <!-- Dots: 6 dots at x = 70, 170, 270, 370, 470, 570 -->
  <circle cx="70" cy="122" r="7" fill="#DC2626"/>
  <circle cx="170" cy="122" r="6" fill="#2563EB"/>
  <circle cx="270" cy="122" r="6" fill="#0F9D58"/>
  <circle cx="370" cy="122" r="6" fill="#0F9D58"/>
  <circle cx="470" cy="122" r="6" fill="#2563EB"/>
  <circle cx="570" cy="122" r="7" fill="#DC2626"/>

  <!-- Gap arrows -->
  <line x1="79" y1="138" x2="161" y2="138" stroke="#0F9D58" stroke-width="1.3" marker-start="url(#ag-u6t2)" marker-end="url(#ag-u6t2)"/>
  <text x="120" y="152" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">+d</text>
  <line x1="179" y1="138" x2="261" y2="138" stroke="#0F9D58" stroke-width="1.3" marker-start="url(#ag-u6t2)" marker-end="url(#ag-u6t2)"/>
  <text x="220" y="152" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">+d</text>
  <text x="320" y="152" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748B">… (n+1 gaps) …</text>
  <line x1="379" y1="138" x2="461" y2="138" stroke="#0F9D58" stroke-width="1.3" marker-start="url(#ag-u6t2)" marker-end="url(#ag-u6t2)"/>
  <text x="420" y="152" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">+d</text>
  <line x1="479" y1="138" x2="561" y2="138" stroke="#0F9D58" stroke-width="1.3" marker-start="url(#ag-u6t2)" marker-end="url(#ag-u6t2)"/>
  <text x="520" y="152" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">+d</text>

  <!-- Point labels -->
  <text x="70" y="170" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">a</text>
  <text x="170" y="170" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">A₁</text>
  <text x="270" y="170" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">A₂</text>
  <text x="370" y="170" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">Aₙ₋₁</text>
  <text x="470" y="170" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Aₙ</text>
  <text x="570" y="170" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">b</text>

  <!-- Summary pill -->
  <rect x="64" y="182" width="512" height="28" rx="6" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="200" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">d = (b − a) / (n + 1)   |   Aₖ = a + k·d   |   A₁ + A₂ + … + Aₙ = n · (a + b) / 2</text>
</svg>

Diagram 6.3 — Geometric Progression (GP), General Term, Sum of $n$ Terms & Infinite GP

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Unit Square Geometric Halving and GP Partial Sum Convergence to S infinity" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u6t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ar-u6t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="233" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Why 1/2 + 1/4 + 1/8 + 1/16 + … = 1 (Geometric Decay &amp; Infinite GP)</text>

  <!-- Left panel: Unit Square splitting -->
  <text x="148" y="49" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">1 × 1 Unit Square Partition</text>
  <rect x="68" y="60" width="160" height="160" fill="none" stroke="#64748B" stroke-width="1.8"/>
  <!-- 1/2 -->
  <rect x="68" y="60" width="80" height="160" fill="#2563EB" fill-opacity="0.22" stroke="#2563EB" stroke-width="1.2"/>
  <text x="108" y="144" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="#2563EB">1/2</text>
  <!-- 1/4 -->
  <rect x="148" y="60" width="80" height="80" fill="#0F9D58" fill-opacity="0.22" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="188" y="105" font-family="system-ui,sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#0F9D58">1/4</text>
  <!-- 1/8 -->
  <rect x="148" y="140" width="40" height="80" fill="#B8860B" fill-opacity="0.24" stroke="#B8860B" stroke-width="1.2"/>
  <text x="168" y="184" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">1/8</text>
  <!-- 1/16 -->
  <rect x="188" y="140" width="40" height="40" fill="#DC2626" fill-opacity="0.22" stroke="#DC2626" stroke-width="1.1"/>
  <text x="208" y="164" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#DC2626">1/16</text>
  <!-- 1/32 -->
  <rect x="188" y="180" width="20" height="40" fill="#2563EB" fill-opacity="0.18" stroke="#2563EB" stroke-width="1"/>
  <text x="218" y="205" font-family="system-ui,sans-serif" font-size="8.5" fill="#64748B">…</text>
  <text x="148" y="233" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Total area = 1 = (1/2) / (1 − 1/2)</text>

  <!-- Divider -->
  <line x1="274" y1="44" x2="274" y2="228" stroke="#64748B" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="4,3"/>

  <!-- Right panel: Partial sums approaching S_inf -->
  <text x="454" y="49" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Partial Sums Sₙ Approach S∞ = a / (1 − r)</text>
  <!-- Axes -->
  <line x1="308" y1="196" x2="604" y2="196" stroke="#64748B" stroke-width="1.4"/>
  <line x1="308" y1="196" x2="308" y2="62" stroke="#64748B" stroke-width="1.4"/>
  <!-- Ceiling S_inf = 1 at y = 76 (height 120px) -->
  <line x1="308" y1="76" x2="598" y2="76" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="303" y="80" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="end" fill="#DC2626">S∞</text>
  <text x="580" y="69" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="end" fill="#DC2626">rⁿ → 0 as n → ∞ (|r| &lt; 1)</text>
  <!-- Bars: S1=0.5 (60), S2=0.75 (90), S3=0.875 (105), S4=0.9375 (112.5), S5=0.9688 (116.25) -->
  <rect x="326" y="136" width="38" height="60" rx="2" fill="#2563EB" fill-opacity="0.28" stroke="#2563EB" stroke-width="1.3"/>
  <rect x="380" y="106" width="38" height="90" rx="2" fill="#0F9D58" fill-opacity="0.28" stroke="#0F9D58" stroke-width="1.3"/>
  <rect x="434" y="91" width="38" height="105" rx="2" fill="#B8860B" fill-opacity="0.28" stroke="#B8860B" stroke-width="1.3"/>
  <rect x="488" y="83.5" width="38" height="112.5" rx="2" fill="#DC2626" fill-opacity="0.25" stroke="#DC2626" stroke-width="1.3"/>
  <rect x="542" y="79.8" width="38" height="116.2" rx="2" fill="#2563EB" fill-opacity="0.25" stroke="#2563EB" stroke-width="1.3"/>
  <!-- Labels -->
  <text x="345" y="131" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#2563EB">0.50</text>
  <text x="399" y="101" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#0F9D58">0.75</text>
  <text x="453" y="86" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#B8860B">0.875</text>
  <text x="507" y="78" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#DC2626">0.94</text>
  <text x="561" y="74" font-family="system-ui,sans-serif" font-size="9" font-weight="700" text-anchor="middle" fill="#2563EB">0.97</text>

  <text x="345" y="211" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">S₁</text>
  <text x="399" y="211" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">S₂</text>
  <text x="453" y="211" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">S₃</text>
  <text x="507" y="211" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">S₄</text>
  <text x="561" y="211" font-family="system-ui,sans-serif" font-size="10" font-weight="600" text-anchor="middle" fill="currentColor">S₅</text>
  <text x="454" y="230" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Gap to ceiling shrinks by factor r at every step</text>
</svg>

Diagram 6.4 — Properties of GP & Insertion of Geometric Means (GMs)

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Insertion of n Geometric Means Between a and b and Equidistant Product Symmetry" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u6t4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Inserting n Positive Geometric Means Between a &amp; b (n + 1 Multiplies)</text>

  <!-- Symmetry product arcs above -->
  <path d="M 70 112 Q 320 42 570 112" fill="none" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="5,3"/>
  <text x="320" y="57" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">a × b  (outer pair product)</text>
  <path d="M 170 112 Q 320 69 470 112" fill="none" stroke="#2563EB" stroke-width="1.4"/>
  <text x="320" y="84" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">G₁ × Gₙ = a × b</text>
  <path d="M 270 112 Q 320 92 370 112" fill="none" stroke="#0F9D58" stroke-width="1.3"/>

  <!-- Nodes -->
  <line x1="40" y1="124" x2="600" y2="124" stroke="#64748B" stroke-width="1.5" stroke-dasharray="3,3"/>
  <rect x="46" y="106" width="48" height="36" rx="7" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.6"/>
  <rect x="146" y="106" width="48" height="36" rx="7" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.6"/>
  <rect x="246" y="106" width="48" height="36" rx="7" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="1.6"/>
  <rect x="346" y="106" width="48" height="36" rx="7" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="1.6"/>
  <rect x="446" y="106" width="48" height="36" rx="7" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.6"/>
  <rect x="546" y="106" width="48" height="36" rx="7" fill="#DC2626" fill-opacity="0.16" stroke="#DC2626" stroke-width="1.6"/>

  <text x="70" y="129" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">a</text>
  <text x="170" y="129" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">G₁</text>
  <text x="270" y="129" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">G₂</text>
  <text x="370" y="129" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Gₙ₋₁</text>
  <text x="470" y="129" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">Gₙ</text>
  <text x="570" y="129" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">b</text>

  <!-- Multiply arrows -->
  <line x1="97" y1="154" x2="143" y2="154" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u6t4)"/>
  <text x="120" y="169" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">×r</text>
  <line x1="197" y1="154" x2="243" y2="154" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u6t4)"/>
  <text x="220" y="169" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">×r</text>
  <text x="320" y="162" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#64748B">… (n+1 steps) …</text>
  <line x1="397" y1="154" x2="443" y2="154" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u6t4)"/>
  <text x="420" y="169" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">×r</text>
  <line x1="497" y1="154" x2="543" y2="154" stroke="#2563EB" stroke-width="1.5" marker-end="url(#ab-u6t4)"/>
  <text x="520" y="169" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">×r</text>

  <!-- Summary pill -->
  <rect x="46" y="182" width="548" height="30" rx="6" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="201" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#B8860B">r = (b/a)^(1/(n+1))   |   Gₖ = a·rᵏ   |   G₁·G₂·…·Gₙ = (√(ab))ⁿ = (single GM)ⁿ</text>
</svg>

Diagram 6.5 — Relation Between A.M. and G.M. (AM–GM Inequality), Optimization & Mixed AP–GP Problems

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Semicircle Geometric Proof of AM greater than or equal to GM" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="28" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Semicircle Visual Proof: AM = (a + b)/2 ≥ √(ab) = GM</text>

  <!-- Left panel: Semicircle centered at (185, 178), radius R = 120 -->
  <path d="M 65 178 A 120 120 0 0 1 305 178" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="2"/>
  <!-- Diameter AB = a + b = 240 (a = 175, b = 65 => split at x = 240) -->
  <line x1="65" y1="178" x2="240" y2="178" stroke="#0F9D58" stroke-width="3"/>
  <line x1="240" y1="178" x2="305" y2="178" stroke="#DC2626" stroke-width="3"/>
  <!-- Center O at (185, 178) -->
  <circle cx="185" cy="178" r="3.5" fill="#2563EB"/>
  <text x="185" y="195" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">O</text>
  <!-- Point P on semicircle at x = 240: y = 178 - sqrt(120^2 - 55^2) = 178 - 106.65 = 71.35 -->
  <line x1="240" y1="178" x2="240" y2="71.4" stroke="#B8860B" stroke-width="2.4"/>
  <!-- Radius OP = AM -->
  <line x1="185" y1="178" x2="240" y2="71.4" stroke="#2563EB" stroke-width="1.8" stroke-dasharray="4,2"/>
  <!-- Right angle mark at (240, 178) -->
  <rect x="232" y="170" width="8" height="8" fill="none" stroke="#64748B" stroke-width="1.1"/>
  <!-- Vertical radius at center for equality reference -->
  <line x1="185" y1="178" x2="185" y2="58" stroke="#64748B" stroke-opacity="0.45" stroke-width="1.1" stroke-dasharray="3,3"/>
  <circle cx="185" cy="58" r="3" fill="#64748B"/>
  <text x="185" y="51" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">a = b (AM = GM)</text>
  <!-- Point dots -->
  <circle cx="65" cy="178" r="3.5" fill="#0F9D58"/>
  <circle cx="240" cy="178" r="3.5" fill="currentColor"/>
  <circle cx="305" cy="178" r="3.5" fill="#DC2626"/>
  <circle cx="240" cy="71.4" r="4" fill="#B8860B"/>
  <!-- Labels -->
  <text x="152" y="196" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">a</text>
  <text x="273" y="196" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">b</text>
  <text x="249" y="128" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#B8860B">√(ab) = GM</text>
  <text x="198" y="114" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="end" fill="#2563EB">R = (a+b)/2</text>
  <text x="185" y="218" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Hypotenuse (AM) ≥ Vertical leg (GM)</text>

  <!-- Divider -->
  <line x1="336" y1="45" x2="336" y2="220" stroke="#64748B" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="4,3"/>

  <!-- Right panel: Key results boxes -->
  <text x="484" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">3 Core AM–GM Takeaways</text>
  <rect x="356" y="68" width="256" height="42" rx="7" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.3"/>
  <text x="484" y="86" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">1. Algebraic Proof (a, b &gt; 0)</text>
  <text x="484" y="102" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">A − G = (√a − √b)² / 2 ≥ 0</text>

  <rect x="356" y="120" width="256" height="42" rx="7" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="484" y="138" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">2. Equality Condition</text>
  <text x="484" y="154" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">AM = GM  ⇔  all terms are EQUAL</text>

  <rect x="356" y="172" width="256" height="42" rx="7" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.3"/>
  <text x="484" y="190" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">3. Reciprocal Rule</text>
  <text x="484" y="206" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">x + 1/x ≥ 2 (x &gt; 0)  |  ≤ −2 (x &lt; 0)</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
