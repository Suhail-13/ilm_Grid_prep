# Mathematics Unit 04 Summary — Unit 4: Permutations and Combinations (Sequence 05 of 14 — Official Unit 04)

Subject: Mathematics · Unit 04 (M04) · Estimated Recall: 12 min · Weightage: Low (156 PYQs 2019–2026) · Try These: 63 (-12 Practice)

• Core Concepts & Definitions:
Topic 4.1 — Fundamental Principle of Counting (Addition & Multiplication Rules) & Factorial Notation
Suppose you are getting dressed in the morning and have **3 shirts** (Red, Blue, White) and **2 pairs of trousers** (Black, Grey). How many different outfits can you wear?
If a task requires doing **Job A** in $m$ ways, **AND** then (for every choice of Job A) doing **Job B** in $n$ ways, then the combined task (A followed by B) can be done in $m \times n$ ways.
This extends to any number of steps: if step 1 has $m_1$ ways, step 2 has $m_2$ ways, ..., step $k$ has $m_k$ ways, total ways $= m_1 \times m_2 \times \dots \times m_k$.

Topic 4.2 — Permutations $P(n,r)$ — Arrangements of Distinct Objects, Numbers & Restrictions (String/Gap Methods)
Imagine **5 friends** (A, B, C, D, E) lining up for a group photo where only **3 chairs** are available in the front row.
Suppose you have $n$ **distinct** objects and want to arrange $r$ of them in a row ($0 \le r \le n$).
Place 1 has $n$ choices, Place 2 has $(n - 1)$ choices, ..., Place $r$ has $(n - r + 1)$ choices.

Topic 4.3 — Permutations of Identical Objects, Repetitions Allowed & Dictionary Rank Problems
Look at the word **`AAB`**. If the three letters were all different (say `A₁, A₂, B`), there would be $3! = 6$ arrangements:
Suppose there are $n$ total objects, where $p_1$ are identical of Type 1, $p_2$ are identical of Type 2, ..., $p_k$ are identical of Type $k$ (with $p_1 + p_2 + \dots + p_k = n$).
Total **distinct** linear arrangements:

Topic 4.4 — Combinations $C(n,r)$ — Selections, Properties of ${}^nC_r$ & Geometric Counting
Suppose your school cricket coach needs to pick **3 players** from **5 shortlisted friends** (`A, B, C, D, E`) to join the playing XI.
Selecting $r$ distinct items from $n$ distinct items (order irrelevant, $0 \le r \le n$):
$${}^nC_r = \frac{n!}{r!\,(n - r)!} = \frac{n(n - 1)\cdots(n - r + 1)}{r!}$$

Topic 4.5 — Grouping, Distribution of Distinct/Identical Objects (Beggar's/Stars-and-Bars Basics) & Mixed Applications
Suppose you have **5 identical chocolates** (★ ★ ★ ★ ★) and want to share them among **3 friends** (A, B, C).
**Step 1 — Form unlabeled groups** of sizes $a, b, c$ (where $a + b + c = n$):
If $a, b, c$ are **all different**: $\frac{n!}{a!\,b!\,c!}$.

• Key Formulas & Conditions:
Topic 4.1: Multiplication Rule (independent sequential steps):
Topic 4.1: $$\text{Total ways} = m_1 \times m_2 \times \dots \times m_k$$
Topic 4.1: Addition Rule (mutually exclusive cases, zero overlap):
Topic 4.1: $$\text{Total ways} = m_1 + m_2 + \dots + m_k$$
Topic 4.2: Linear permutations of $r$ distinct items from $n$ distinct items ($0 \le r \le n$, whole numbers):
Topic 4.2: $$P(n, r) = {}^nP_r = \frac{n!}{(n - r)!} = n(n - 1)\cdots(n - r + 1)$$
Topic 4.2: All $n$ distinct items in a row: ${}^nP_n = n!$, and ${}^nP_0 = 1$.
Topic 4.2: Specific $k$ items always together (String Method):
Topic 4.3: Linear permutations of $n$ objects ($p_1, p_2, \dots, p_k$ alike, $\sum p_i = n$):
Topic 4.3: $$\frac{n!}{p_1!\,p_2!\cdots p_k!}$$
Topic 4.3: Arrangements of $r$ places from $n$ distinct types with unlimited repetition:
Topic 4.3: Arrangements with **at least one** repeated item (from $n$ distinct types, $r \le n$):

• Common Mistakes / Exam Traps:
Topic 4.1: **Trap 1 (Adding instead of multiplying, or vice versa):** Ask yourself one question: *"After doing Step A, is the task finished?"* If **NO** (you still need Step B), multiply.
Topic 4.1: **Trap 2 (Leading zero in multi-digit numbers):** A "3-digit number" CANNOT start with $0$ (for example, $045$ is a 2-digit number, not 3-digit!).
Topic 4.2: **Trap 1 (Forgetting internal $k!$ in String Method):** Tying `A, E` together gives $4!$ arrangements of the units, NOT the final answer! Always multiply by the internal arrangement $2!$ inside the bundle.
Topic 4.2: **Trap 2 (Confusing "all vowels never together" with "no two vowels together"):** For 3 vowels `A, E, U` in `DAUGHTER`, `D A G E U H T R` has `E, U` together, which IS allowed under "all vowels never together", but NOT...
Topic 4.3: **Trap 1 (Forgetting to add `+ 1` for Rank):** The shortcut counts words **strictly before** your target word. Always add $+ 1$ for the word itself!
Topic 4.3: **Trap 2 (Overcounting duplicate starting letters in Dictionary Rank):** In `UDAYPUR` (`A, D, P, R, U, U, Y`), when counting words starting with `U`, do NOT multiply by `2` for the two `U`s — a word can only start with...
Topic 4.4: **Trap 1 (Forgetting `+ 1` for lines vs wrongly adding `+ 1` for triangles):** Collinear points still form **1** line (so add $+1$ after subtracting ${}^kC_2$), but they form **0** triangles (so do NOT add $+1$ after...
Topic 4.4: **Trap 2 (Overcounting vertices in "points on triangle sides"):** If a triangle has $4, 5, 4$ interior points on its 3 sides (vertices excluded), a **pentagon** cannot pick 3 or more points from the same side (since no...

• Quick Shortcuts:
Topic 4.1: **Repeated Division Shortcut for Legendre's Formula:** To find $E_p(n!)$, just keep dividing the **quotient** by $p$ and ignoring remainders!
Topic 4.1: **Telescoping $r \cdot r!$:** Whenever you see $1 \cdot 1! + 2 \cdot 2! + \dots + n \cdot n!$, immediately write $(n + 1)! - 1$. (Remember ${}^rP_r = r!$.)
Topic 4.2: **Overlapping Restriction Rule:** If digit `5` can be used in the first place (`> 4`) AND in the last place (divisible by `5`), break immediately into Case 1 (`first = 5`) and Case 2 (`first = 7 or 9`).
Topic 4.2: **Verify `r` in ${}^nP_r$ by direct factors:** Don't expand factorials when solving ${}^nP_2 = 72$.
Topic 4.3: **Check `n` vs `r` in Repetition Shortcut:** In a reverse dictionary question like "find the 315th word of `NAGPUR`", notice $5!
Topic 4.3: **Column-Sum Check for Repeated Digits:** Always verify that $\sum (\text{digit frequencies in one column}) = \text{total distinct numbers}$. That catches arithmetic errors instantly.
Topic 4.4: **${}^{n}C_r / {}^{n-1}C_{r-1} = n/r$ instant cancellation:** When given a 3-term ratio like ${}^{n+1}C_{r+1} : {}^nC_r : {}^{n-1}C_{r-1} = 55 : 35 : 21$, immediately write $\frac{n+1}{r+1} = \frac{55}{35} =...
Topic 4.4: **Pascal's Chain Collapse:** ${}^nC_3 + {}^nC_4 = {}^{n+1}C_4$. Whenever two consecutive bottom indices appear with the same top index, merge them into one!

• Key Diagrams / Takeaways:
Diagram 4.1 — Fundamental Principle of Counting (Addition & Multiplication Rules) & Factorial Notation

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Multiplication Rule Tree vs Addition Rule Branches" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ab-u4t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="ag-u4t1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="233" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Fundamental Principle of Counting: AND (×) vs OR (+)</text>

  <!-- Left panel: Multiplication Rule -->
  <rect x="20" y="42" width="295" height="184" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.3"/>
  <text x="167" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Multiplication Rule ("AND" — Both Steps)</text>
  <circle cx="52" cy="128" r="16" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.5"/>
  <text x="52" y="132" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">Start</text>

  <line x1="68" y1="120" x2="122" y2="88" stroke="#2563EB" stroke-width="1.4" marker-end="url(#ab-u4t1)"/>
  <line x1="68" y1="128" x2="122" y2="128" stroke="#2563EB" stroke-width="1.4" marker-end="url(#ab-u4t1)"/>
  <line x1="68" y1="136" x2="122" y2="168" stroke="#2563EB" stroke-width="1.4" marker-end="url(#ab-u4t1)"/>

  <rect x="126" y="76" width="44" height="22" rx="4" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.2"/>
  <text x="148" y="91" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">S1</text>
  <rect x="126" y="117" width="44" height="22" rx="4" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.2"/>
  <text x="148" y="132" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">S2</text>
  <rect x="126" y="158" width="44" height="22" rx="4" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.2"/>
  <text x="148" y="173" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">S3</text>

  <line x1="170" y1="83" x2="220" y2="75" stroke="#0F9D58" stroke-width="1.2"/>
  <line x1="170" y1="91" x2="220" y2="99" stroke="#0F9D58" stroke-width="1.2"/>
  <line x1="170" y1="124" x2="220" y2="117" stroke="#0F9D58" stroke-width="1.2"/>
  <line x1="170" y1="132" x2="220" y2="140" stroke="#0F9D58" stroke-width="1.2"/>
  <line x1="170" y1="165" x2="220" y2="158" stroke="#0F9D58" stroke-width="1.2"/>
  <line x1="170" y1="173" x2="220" y2="181" stroke="#0F9D58" stroke-width="1.2"/>

  <text x="225" y="79" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">(S1, T1)</text>
  <text x="225" y="102" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">(S1, T2)</text>
  <text x="225" y="121" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">(S2, T1)</text>
  <text x="225" y="143" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">(S2, T2)</text>
  <text x="225" y="162" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">(S3, T1)</text>
  <text x="225" y="184" font-family="system-ui,sans-serif" font-size="9.5" fill="currentColor">(S3, T2)</text>

  <text x="167" y="210" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">3 shirts × 2 trousers = 6 outfits</text>

  <!-- Right panel: Addition Rule -->
  <rect x="328" y="42" width="292" height="184" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="474" y="60" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Addition Rule ("OR" — Separate Cases)</text>

  <circle cx="366" cy="128" r="18" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="1.5"/>
  <text x="366" y="132" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">Home</text>

  <circle cx="580" cy="128" r="20" fill="#DC2626" fill-opacity="0.15" stroke="#DC2626" stroke-width="1.5"/>
  <text x="580" y="132" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor">Shop</text>

  <path d="M 384 118 Q 473 66 558 118" fill="none" stroke="#0F9D58" stroke-width="1.5" marker-end="url(#ag-u4t1)"/>
  <path d="M 384 123 Q 473 88 558 123" fill="none" stroke="#0F9D58" stroke-width="1.5" marker-end="url(#ag-u4t1)"/>
  <path d="M 384 128 L 558 128" fill="none" stroke="#0F9D58" stroke-width="1.5" marker-end="url(#ag-u4t1)"/>
  <text x="473" y="84" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" text-anchor="middle" fill="#0F9D58">3 Bus routes</text>

  <path d="M 384 136 Q 473 162 558 136" fill="none" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="5,3" marker-end="url(#ab-u4t1)"/>
  <path d="M 384 140 Q 473 184 558 140" fill="none" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="5,3" marker-end="url(#ab-u4t1)"/>
  <text x="473" y="182" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" text-anchor="middle" fill="#2563EB">2 Metro lines</text>

  <text x="474" y="210" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">3 ways + 2 ways = 5 total ways</text>
</svg>

Diagram 4.2 — Permutations $P(n,r)$ — Arrangements of Distinct Objects, Numbers & Restrictions (String/Gap Methods)

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="String Method for Together vs Gap Method for Never Together" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Two Master Arrangement Tricks: String (Tie) Method vs Gap Method</text>

  <!-- Top Panel: String Method -->
  <rect x="22" y="42" width="596" height="84" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.3"/>
  <text x="36" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#2563EB">1. String (Tie) Method — "Vowels ALWAYS Together" in word A N G L E</text>

  <rect x="52" y="71" width="110" height="36" rx="8" fill="#B8860B" fill-opacity="0.18" stroke="#B8860B" stroke-width="2" stroke-dasharray="5,3"/>
  <rect x="62" y="77" width="38" height="24" rx="4" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.3"/>
  <text x="81" y="93" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">A</text>
  <rect x="114" y="77" width="38" height="24" rx="4" fill="#DC2626" fill-opacity="0.18" stroke="#DC2626" stroke-width="1.3"/>
  <text x="133" y="93" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#DC2626">E</text>

  <rect x="184" y="77" width="44" height="24" rx="4" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.3"/>
  <text x="206" y="93" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">N</text>
  <rect x="242" y="77" width="44" height="24" rx="4" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.3"/>
  <text x="264" y="93" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">G</text>
  <rect x="300" y="77" width="44" height="24" rx="4" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.3"/>
  <text x="322" y="93" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">L</text>

  <text x="368" y="84" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" fill="currentColor">4 super-units arrange in 4! = 24 ways</text>
  <text x="368" y="101" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" fill="#B8860B">Inside knot (A,E) swaps in 2! = 2 ways</text>
  <text x="368" y="117" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">Total = 4! × 2! = 48 arrangements</text>

  <!-- Bottom Panel: Gap Method -->
  <rect x="22" y="138" width="596" height="86" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="36" y="156" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#0F9D58">2. Gap Method — "NO Two Girls Together" (4 Boys B, 3 Girls G)</text>

  <text x="66" y="187" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">_</text>
  <rect x="86" y="169" width="38" height="24" rx="5" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.3"/>
  <text x="105" y="185" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">B1</text>
  <text x="142" y="187" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">_</text>
  <rect x="160" y="169" width="38" height="24" rx="5" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.3"/>
  <text x="179" y="185" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">B2</text>
  <text x="216" y="187" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">_</text>
  <rect x="234" y="169" width="38" height="24" rx="5" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.3"/>
  <text x="253" y="185" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">B3</text>
  <text x="290" y="187" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">_</text>
  <rect x="308" y="169" width="38" height="24" rx="5" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.3"/>
  <text x="327" y="185" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">B4</text>
  <text x="364" y="187" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">_</text>

  <text x="394" y="177" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" fill="currentColor">Step 1: Arrange 4 boys → 4! = 24</text>
  <text x="394" y="194" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" fill="#DC2626">Step 2: Place 3 girls in 5 gaps → ⁵P₃ = 60</text>
  <text x="394" y="211" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#0F9D58">Total = 4! × ⁵P₃ = 24 × 60 = 1440</text>
</svg>

Diagram 4.3 — Permutations of Identical Objects, Repetitions Allowed & Dictionary Rank Problems

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Dictionary Rank Counting for Word SURAT and Identical-Object Division" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u4t3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="233" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Dictionary Rank Shortcut: Find Rank of S U R A T (Alphabetical: A=1, R=2, S=3, T=4, U=5)</text>

  <!-- Letter boxes -->
  <rect x="78" y="46" width="84" height="38" rx="6" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.5"/>
  <text x="120" y="65" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">S (3)</text>
  <text x="120" y="79" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">pos 1</text>

  <rect x="178" y="46" width="84" height="38" rx="6" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.5"/>
  <text x="220" y="65" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">U (5)</text>
  <text x="220" y="79" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">pos 2</text>

  <rect x="278" y="46" width="84" height="38" rx="6" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.5"/>
  <text x="320" y="65" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">R (2)</text>
  <text x="320" y="79" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">pos 3</text>

  <rect x="378" y="46" width="84" height="38" rx="6" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.5"/>
  <text x="420" y="65" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">A (1)</text>
  <text x="420" y="79" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">pos 4</text>

  <rect x="478" y="46" width="84" height="38" rx="6" fill="#2563EB" fill-opacity="0.16" stroke="#2563EB" stroke-width="1.5"/>
  <text x="520" y="65" font-family="system-ui,sans-serif" font-size="14" font-weight="700" text-anchor="middle" fill="currentColor">T (4)</text>
  <text x="520" y="79" font-family="system-ui,sans-serif" font-size="9" text-anchor="middle" fill="#64748B">pos 5</text>

  <!-- Arrows down -->
  <line x1="120" y1="84" x2="120" y2="104" stroke="#B8860B" stroke-width="1.3" marker-end="url(#ag-u4t3)"/>
  <line x1="220" y1="84" x2="220" y2="104" stroke="#B8860B" stroke-width="1.3" marker-end="url(#ag-u4t3)"/>
  <line x1="320" y1="84" x2="320" y2="104" stroke="#B8860B" stroke-width="1.3" marker-end="url(#ag-u4t3)"/>
  <line x1="420" y1="84" x2="420" y2="104" stroke="#B8860B" stroke-width="1.3" marker-end="url(#ag-u4t3)"/>
  <line x1="520" y1="84" x2="520" y2="104" stroke="#B8860B" stroke-width="1.3" marker-end="url(#ag-u4t3)"/>

  <!-- Row 2: smaller on right -->
  <text x="40" y="122" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">Smaller</text>
  <text x="40" y="133" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#0F9D58">on right:</text>
  <rect x="86" y="108" width="68" height="28" rx="5" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="120" y="126" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">2 (R,A)</text>
  <rect x="186" y="108" width="68" height="28" rx="5" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="220" y="126" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">3 (R,A,T)</text>
  <rect x="286" y="108" width="68" height="28" rx="5" fill="#0F9D58" fill-opacity="0.16" stroke="#0F9D58" stroke-width="1.2"/>
  <text x="320" y="126" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">1 (A)</text>
  <rect x="386" y="108" width="68" height="28" rx="5" fill="#64748B" fill-opacity="0.12" stroke="#64748B" stroke-width="1.2"/>
  <text x="420" y="126" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">0</text>
  <rect x="486" y="108" width="68" height="28" rx="5" fill="#64748B" fill-opacity="0.12" stroke="#64748B" stroke-width="1.2"/>
  <text x="520" y="126" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">0</text>

  <!-- Row 3: multiply by factorial -->
  <text x="40" y="160" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#B8860B">Weight:</text>
  <text x="120" y="160" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">× 4! = 48</text>
  <text x="220" y="160" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">× 3! = 18</text>
  <text x="320" y="160" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#B8860B">× 2! = 2</text>
  <text x="420" y="160" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#64748B">× 1! = 0</text>
  <text x="520" y="160" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#64748B">× 0! = 0</text>

  <!-- Final sum box -->
  <rect x="64" y="178" width="512" height="44" rx="8" fill="#DC2626" fill-opacity="0.09" stroke="#DC2626" stroke-width="1.4"/>
  <text x="320" y="197" font-family="system-ui,sans-serif" font-size="11" font-weight="600" text-anchor="middle" fill="currentColor">Words strictly before SURAT = 48 + 18 + 2 + 0 + 0 = 68</text>
  <text x="320" y="214" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">Rank of SURAT = 68 + 1 (itself) = 69</text>
</svg>

Diagram 4.4 — Combinations $C(n,r)$ — Selections, Properties of ${}^nC_r$ & Geometric Counting

<svg viewBox="0 0 640 240" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Geometric Counting: Lines, Triangles with Collinear Points and Polygon Diagonals" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="228" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Geometric Counting Using C(n, r) — Order Does Not Matter</text>

  <!-- Left panel: Triangle sides with points -->
  <rect x="22" y="42" width="290" height="180" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.3"/>
  <text x="167" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">1. Collinear Points Trap (Lines &amp; Triangles)</text>
  <line x1="48" y1="112" x2="286" y2="112" stroke="#DC2626" stroke-width="1.8"/>
  <circle cx="72" cy="112" r="5" fill="#DC2626"/>
  <circle cx="132" cy="112" r="5" fill="#DC2626"/>
  <circle cx="192" cy="112" r="5" fill="#DC2626"/>
  <circle cx="252" cy="112" r="5" fill="#DC2626"/>
  <text x="167" y="130" font-family="system-ui,sans-serif" font-size="9.5" font-weight="600" text-anchor="middle" fill="#DC2626">4 collinear points (make 1 line, 0 triangles)</text>

  <circle cx="102" cy="78" r="5" fill="#0F9D58"/>
  <circle cx="222" cy="78" r="5" fill="#0F9D58"/>
  <line x1="102" y1="78" x2="132" y2="112" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="4,2"/>
  <line x1="222" y1="78" x2="132" y2="112" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="4,2"/>
  <line x1="102" y1="78" x2="222" y2="78" stroke="#0F9D58" stroke-width="1.2" stroke-dasharray="4,2"/>

  <text x="167" y="160" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" text-anchor="middle" fill="currentColor">Lines: ⁿC₂ − ᵏC₂ + 1  (add back the 1 shared line!)</text>
  <text x="167" y="179" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" text-anchor="middle" fill="currentColor">Triangles: ⁿC₃ − ᵏC₃  (flat triples vanish)</text>
  <text x="167" y="200" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Here n = 6, k = 4 → 10 lines, 16 triangles</text>

  <!-- Right panel: Grid rectangles -->
  <rect x="328" y="42" width="290" height="180" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="473" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">2. Rectangles from Parallel Grid Lines</text>

  <!-- 5 vertical, 4 horizontal lines -->
  <line x1="395" y1="78" x2="555" y2="78" stroke="#64748B" stroke-width="1.2"/>
  <line x1="395" y1="102" x2="555" y2="102" stroke="#B8860B" stroke-width="2.2"/>
  <line x1="395" y1="126" x2="555" y2="126" stroke="#64748B" stroke-width="1.2"/>
  <line x1="395" y1="150" x2="555" y2="150" stroke="#B8860B" stroke-width="2.2"/>

  <line x1="395" y1="78" x2="395" y2="150" stroke="#64748B" stroke-width="1.2"/>
  <line x1="435" y1="78" x2="435" y2="150" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="475" y1="78" x2="475" y2="150" stroke="#64748B" stroke-width="1.2"/>
  <line x1="515" y1="78" x2="515" y2="150" stroke="#2563EB" stroke-width="2.2"/>
  <line x1="555" y1="78" x2="555" y2="150" stroke="#64748B" stroke-width="1.2"/>

  <rect x="435" y="102" width="80" height="48" fill="#B8860B" fill-opacity="0.22" stroke="#DC2626" stroke-width="1.6"/>
  <text x="475" y="130" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">1 rectangle</text>

  <text x="473" y="172" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" text-anchor="middle" fill="currentColor">Pick 2 horizontal (ᵐC₂) × Pick 2 vertical (ⁿC₂)</text>
  <text x="473" y="191" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="#0F9D58">Here ⁴C₂ × ⁵C₂ = 6 × 10 = 60 rectangles</text>
  <text x="473" y="208" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#64748B">(Includes squares! Note: 1 line = edge, so k boxes → k+1 lines)</text>
</svg>

Diagram 4.5 — Grouping, Distribution of Distinct/Identical Objects (Beggar's/Stars-and-Bars Basics) & Mixed Applications

<svg viewBox="0 0 640 245" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Stars and Bars Distribution Model and Grouping vs Distribution Distinction" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="233" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Stars &amp; Bars (n Identical Items → r Distinct People) &amp; Grouping Split</text>

  <!-- Top Panel: Stars and Bars -->
  <rect x="22" y="42" width="596" height="96" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.3"/>
  <text x="320" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">Example: x₁ + x₂ + x₃ = 5  (5 stars, r − 1 = 2 bars → 7 slots)</text>

  <!-- Stars and bars slots -->
  <circle cx="115" cy="92" r="13" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.5"/>
  <text x="115" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">★</text>

  <circle cx="170" cy="92" r="13" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.5"/>
  <text x="170" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">★</text>

  <rect x="218" y="72" width="12" height="40" rx="3" fill="#DC2626"/>

  <circle cx="278" cy="92" r="13" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.5"/>
  <text x="278" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">★</text>

  <circle cx="333" cy="92" r="13" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.5"/>
  <text x="333" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">★</text>

  <rect x="382" y="72" width="12" height="40" rx="3" fill="#DC2626"/>

  <circle cx="442" cy="92" r="13" fill="#B8860B" fill-opacity="0.22" stroke="#B8860B" stroke-width="1.5"/>
  <text x="442" y="96" font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#B8860B">★</text>

  <text x="142" y="124" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">x₁ = 2</text>
  <text x="305" y="124" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">x₂ = 2</text>
  <text x="442" y="124" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">x₃ = 1</text>

  <text x="540" y="88" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="#DC2626">Zero allowed:</text>
  <text x="540" y="102" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="currentColor">ⁿ⁺ʳ⁻¹Cᵣ₋₁ = ⁷C₂</text>
  <text x="540" y="120" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Each ≥ 1: ⁿ⁻¹Cᵣ₋₁</text>

  <!-- Bottom Panel: 4 Distribution Scenarios -->
  <rect x="22" y="149" width="290" height="78" rx="8" fill="#0F9D58" fill-opacity="0.06" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="167" y="167" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#0F9D58">Distinct Objects → Groups (Formation)</text>
  <text x="167" y="186" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">Unequal sizes (a, b, c):  n! / (a! b! c!)</text>
  <text x="167" y="203" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">k equal unlabeled groups:  ÷ k! (no order)</text>
  <text x="167" y="218" font-family="system-ui,sans-serif" font-size="9.3" text-anchor="middle" fill="#64748B">Distribute to r named people: multiply by r!</text>

  <rect x="328" y="149" width="290" height="78" rx="8" fill="#B8860B" fill-opacity="0.08" stroke="#B8860B" stroke-width="1.3"/>
  <text x="473" y="167" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#B8860B">Quick Guide: Which Model Applies?</text>
  <text x="473" y="186" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">Identical → Distinct: Stars &amp; Bars</text>
  <text x="473" y="203" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">Distinct → Distinct (any): rⁿ  |  onto: Incl-Excl</text>
  <text x="473" y="218" font-family="system-ui,sans-serif" font-size="9.3" text-anchor="middle" fill="#64748B">Identical → Identical: Manual Integer Partitions</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
