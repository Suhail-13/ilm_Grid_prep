# Mathematics Unit 05 Summary — JEE (Main) 2027 Mathematics — Complete 14-Unit Prerequisite Sequence

Subject: Mathematics · Unit 05 (M05) · Estimated Recall: 12 min · Weightage: Medium (191 PYQs 2019–2026) · Try These: 75 (0)

• Core Concepts & Definitions:
Topic 5.1 — Pascal's Triangle & Binomial Expansion for Positive Integral Index
In Class 10 you already multiplied out $(a + b)^2 = a^2 + 2ab + b^2$ and $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$.
**What is a Binomial?**
An algebraic expression with exactly **two terms** joined by $+$ or $-$ is a **binomial**, such as $(a + b)$, $(x - 2y)$, or $(1 + x)$.

Topic 5.2 — General Term $T_{r+1}$, Finding Specific Coefficients & Term Independent of $x$
Imagine a train with $101$ coaches representing the expansion of $(2x^2 + \frac{1}{x})^{100}$.
In $(a + b)^n$ ($n \in \mathbb{N}$), the $(r + 1)$-th term from the beginning is:
$$T_{r+1} = {}^nC_r \, a^{n-r} \, b^r \qquad (r = 0, 1, 2, \dots, n)$$

Topic 5.3 — Middle Term(s) & Numerically Greatest Term (Simple Applications)
Look at any row of Pascal's triangle—for example, row $n = 6$: $1, 6, 15, \mathbf{20}, 15, 6, 1$.
Since there are $n + 1$ terms in total:
**Case 1 ($n$ is even):** $n + 1$ is odd, so there is **exactly one** middle term:

Topic 5.4 — Divisibility, Remainder Problems & Last Digits via Binomial Theorem
Suppose someone asks you for the remainder when $8^{100}$ is divided by $7$. Nobody can calculate an integer with $91$ digits by hand! Instead, notice that **$8$ is just $1$ more than a multiple of $7$**: $8 = 7 + 1$. When you expand $(7 +...
To find the remainder when $A^n$ is divided by $d$:
First, try to group a small power $A^p$ that sits **just $1$ above or $1$ below** a multiple of $d$ (i.e., $A^p = kd \pm 1$).

Topic 5.5 — Standard Binomial Coefficient Sums & Simple Comparison / Approximation Applications
In the expansion $(1 + x)^n = C_0 + C_1 x + C_2 x^2 + \dots + C_n x^n$ (where $C_r$ is short for ${}^nC_r$), think of **$x$ as a dial** you can turn to **any** number you like!
Put $x = 1$:
$$C_0 + C_1 + C_2 + \dots + C_n = 2^n$$

• Key Formulas & Conditions:
Topic 5.1: Binomial expansion ($n \in \mathbb{N}$, $a, b \in \mathbb{R}$):
Topic 5.1: $$(a + b)^n = \sum_{r=0}^{n} {}^nC_r a^{n-r} b^r$$
Topic 5.1: Binomial coefficient definition ($0 \le r \le n$, integers):
Topic 5.1: $${}^nC_r = \frac{n!}{r!(n - r)!}, \qquad {}^nC_0 = {}^nC_n = 1, \qquad {}^nC_1 = {}^nC_{n-1} = n$$
Topic 5.2: General term ($n \in \mathbb{N}$, integer $0 \le r \le n$):
Topic 5.2: $$T_{r+1} = {}^nC_r \, a^{n-r} \, b^r$$
Topic 5.2: $k$-th term from the end of $(a + b)^n$ ($1 \le k \le n + 1$):
Topic 5.2: $$T'_k = T_{n-k+2} = {}^nC_{n-k+1} \, a^{k-1} \, b^{n-k+1} = {}^nC_{k-1} \, b^{n-k+1} \, a^{k-1}$$
Topic 5.3: Middle term for **even** $n \in \mathbb{N}$: $T_{\frac{n}{2} + 1}$.
Topic 5.3: Middle terms for **odd** $n \in \mathbb{N}$: $T_{\frac{n+1}{2}}$ and $T_{\frac{n+3}{2}}$.
Topic 5.3: Greatest term index threshold in $(a + b)^n$ ($a, b \neq 0$):
Topic 5.3: $$m = \frac{(n + 1)|b|}{|a| + |b|} = \frac{n + 1}{1 + \left|\frac{a}{b}\right|}$$

• Common Mistakes / Exam Traps:
Topic 5.1: **Trap 1 (Confusing "binomial coefficients" with "numerical coefficients"):** In $(2x - 3y)^4$, the **binomial coefficients** are ${}^4C_0, {}^4C_1, \dots, {}^4C_4$ (sum $= 2^4 = 16$).
Topic 5.1: **Trap 2 (Forgetting to put $x = 1$ for sum of coefficients):** Never expand $(1 - 3x + 10x^2)^n$ to sum its coefficients—just plug $x = 1$ directly to get $(1 - 3 + 10)^n = 8^n$!
Topic 5.2: **Trap 1 (Using $r = k$ instead of $r = k - 1$):** The 5th term is $T_5 = T_{4+1}$, so $r = 4$ (NOT $5$)!
Topic 5.2: **Trap 2 (Forgetting to reduce fractional powers to lowest terms / prime bases):** In $(4^{1/4} + 5^{1/6})^{120}$, writing $r$ divisible by $4$ gives the wrong answer!
Topic 5.3: **Trap 1 (Putting $r = \lfloor m \rfloor$ as term number instead of $r + 1$):** Remember $r$ is the index in $T_{r+1}$! If $m = 4.67$, $\lfloor m \rfloor = 4$, so the greatest term is **$T_5$**, NOT $T_4$!
Topic 5.3: **Trap 2 (Forgetting absolute value signs):** For $(3 - 5x)^{15}$, do NOT plug $b = -5x$; always take $|a|$ and $|b|$ when computing $m$.
Topic 5.4: **Trap 1 (Reporting a negative remainder):** Writing "the remainder when $6^{25}$ is divided by $7$ is $-1$" is WRONG! Remainders are non-negative integers in $\{0, 1, \dots, d - 1\}$. Convert $-1 \to -1 + 7 = 6$.
Topic 5.4: **Trap 2 (Writing $a^n + b^n$ is divisible by $a + b$ for even $n$):** FALSE! Test $n = 2$: $a^2 + b^2$ is NOT divisible by $a + b$. Only **odd** $n$ works for $a^n + b^n$!

• Quick Shortcuts:
Topic 5.1: **Small-$n$ test for term counts & identities:** Whenever you doubt whether a formula has $n/2$ or $(n+1)/2$, plug $n = 2$ and $n = 3$ in $5$ seconds!
Topic 5.1: **Instant Pascal collapse:** Spot ${}^nC_m + 2\,{}^nC_{m+1} + {}^nC_{m+2}$ immediately! Split $2\,{}^nC_{m+1}$ into two copies and collapse twice:
Topic 5.2: **Instant $r$ formula for constant term:** In $(x^p + x^{-q})^n$, since $b$ has power $-q$, the constant term has $r = \frac{pn}{p + q}$!
Topic 5.2: **Always swap $(a + b)^n \to (b + a)^n$ for "$k$-th term from end":** Zero risk of miscounting $n - k + 2$.
Topic 5.3: **AP shortcut $(n - 2r)^2 = n + 2$:** Saves $60$–$90$ seconds on every JEE AP-of-binomial-coefficients problem!
Topic 5.3: **Re-check $m$ directly with ratio:** If you fear forgetting whether $T_m$ or $T_{m+1}$ wins, write $(1 + y)^n$ where $y = |b/a|$: for $y = 1$, $m = \frac{n+1}{2}$ matches the middle term formula!
Topic 5.4: **Pair terms smartly for $a^n + b^n$:** In $25^{13} + 20^{13} + 8^{13} + 3^{13}$, don't expand!
Topic 5.4: **Double-step reduction for tricky remainders:** When $7^1 \equiv 7, 7^2 = 49, 7^3 = 343 \equiv -2 \pmod{23}$, jump to $7^{103} = 7(7^3)^{34} \equiv 7 \cdot 2^{34}$, then switch to base $2$ ($2^8 = 256 \equiv 3...

• Key Diagrams / Takeaways:
Diagram 5.1 — Pascal's Triangle & Binomial Expansion for Positive Integral Index

<svg viewBox="0 0 640 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Pascal Triangle and Binomial Expansion of (a+b)^4" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="238" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Pascal's Triangle &amp; Pattern Inside (a + b)ⁿ</text>

  <!-- Left panel: Pascal's triangle -->
  <rect x="20" y="42" width="298" height="186" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.2"/>
  <text x="169" y="60" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">Each number = sum of the two above it</text>

  <!-- Row labels -->
  <text x="32" y="83" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">n = 0</text>
  <text x="32" y="109" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">n = 1</text>
  <text x="32" y="135" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">n = 2</text>
  <text x="32" y="161" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">n = 3</text>
  <text x="32" y="187" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#2563EB">n = 4</text>
  <text x="32" y="213" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">n = 5</text>

  <!-- Addition highlights -->
  <line x1="168" y1="138" x2="154" y2="149" stroke="#0F9D58" stroke-width="1.4"/>
  <line x1="138" y1="138" x2="150" y2="149" stroke="#0F9D58" stroke-width="1.4"/>
  <line x1="152" y1="164" x2="167" y2="175" stroke="#DC2626" stroke-width="1.6"/>
  <line x1="184" y1="164" x2="169" y2="175" stroke="#DC2626" stroke-width="1.6"/>

  <!-- Numbers -->
  <text x="168" y="83" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">1</text>
  <text x="152" y="109" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">1</text>
  <text x="184" y="109" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">1</text>
  <text x="136" y="135" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">1</text>
  <text x="168" y="135" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">2</text>
  <text x="200" y="135" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">1</text>
  <text x="120" y="161" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">1</text>
  <text x="152" y="161" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0F9D58">3</text>
  <text x="184" y="161" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">3</text>
  <text x="216" y="161" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">1</text>

  <!-- Highlight row n=4 -->
  <rect x="88" y="173" width="160" height="20" rx="5" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.2"/>
  <text x="104" y="187" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">1</text>
  <text x="136" y="187" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">4</text>
  <text x="168" y="187" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#DC2626">6</text>
  <text x="200" y="187" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">4</text>
  <text x="232" y="187" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">1</text>

  <text x="88" y="213" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">1</text>
  <text x="120" y="213" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">5</text>
  <text x="152" y="213" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">10</text>
  <text x="184" y="213" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">10</text>
  <text x="216" y="213" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">5</text>
  <text x="248" y="213" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">1</text>

  <!-- Row sums -->
  <text x="288" y="83" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">Sum=1</text>
  <text x="288" y="109" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">Sum=2</text>
  <text x="288" y="135" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">Sum=4</text>
  <text x="288" y="161" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">Sum=8</text>
  <text x="288" y="187" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#B8860B">Sum=16</text>
  <text x="288" y="213" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#B8860B">Sum=32</text>

  <!-- Right panel: Expansion of (a+b)^4 -->
  <rect x="332" y="42" width="288" height="186" rx="8" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="1.2"/>
  <text x="476" y="62" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#2563EB">Inside (a + b)⁴ — 5 Terms (n + 1)</text>
  <text x="476" y="88" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">1a⁴b⁰ + 4a³b¹ + 6a²b² + 4a¹b³ + 1a⁰b⁴</text>

  <!-- 3 rule cards -->
  <rect x="348" y="104" width="256" height="32" rx="6" fill="#0F9D58" fill-opacity="0.12" stroke="#0F9D58" stroke-width="1"/>
  <text x="476" y="124" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="#0F9D58">Power of a drops: 4 → 3 → 2 → 1 → 0</text>

  <rect x="348" y="144" width="256" height="32" rx="6" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1"/>
  <text x="476" y="164" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="#B8860B">Power of b climbs: 0 → 1 → 2 → 3 → 4</text>

  <rect x="348" y="184" width="256" height="32" rx="6" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1"/>
  <text x="476" y="204" font-family="system-ui,sans-serif" font-size="10.5" font-weight="600" text-anchor="middle" fill="#DC2626">Every term: (power of a) + (power of b) = n = 4</text>
</svg>

Diagram 5.2 — General Term $T_{r+1}$, Finding Specific Coefficients & Term Independent of $x$

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Anatomy of the Binomial General Term and 4-Step Coefficient Recipe" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="208" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Anatomy of General Term Tᵣ₊₁ &amp; 4-Step Coefficient Finder</text>

  <!-- Central formula boxes -->
  <rect x="52" y="48" width="96" height="48" rx="8" fill="#64748B" fill-opacity="0.12" stroke="#64748B" stroke-width="1.5"/>
  <text x="100" y="77" font-family="system-ui,sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="currentColor">Tᵣ₊₁ =</text>

  <rect x="164" y="48" width="110" height="48" rx="8" fill="#2563EB" fill-opacity="0.14" stroke="#2563EB" stroke-width="1.8"/>
  <text x="219" y="77" font-family="system-ui,sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="#2563EB">ⁿCᵣ</text>

  <rect x="294" y="48" width="112" height="48" rx="8" fill="#0F9D58" fill-opacity="0.14" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="350" y="77" font-family="system-ui,sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="#0F9D58">aⁿ⁻ʳ</text>

  <rect x="426" y="48" width="112" height="48" rx="8" fill="#DC2626" fill-opacity="0.12" stroke="#DC2626" stroke-width="1.8"/>
  <text x="482" y="77" font-family="system-ui,sans-serif" font-size="17" font-weight="700" text-anchor="middle" fill="#DC2626">bʳ</text>

  <text x="585" y="68" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">r ∈ {0, 1, …, n}</text>
  <text x="585" y="84" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(integers only!)</text>

  <!-- Callout descriptions -->
  <text x="100" y="113" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="#64748B">(r + 1)-th term</text>
  <text x="219" y="113" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="#2563EB">Binomial coeff</text>
  <text x="350" y="113" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="#0F9D58">First term (power n−r)</text>
  <text x="482" y="113" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="#DC2626">Keep sign inside b!</text>

  <!-- 4-step workflow bar -->
  <rect x="26" y="138" width="132" height="58" rx="7" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.3"/>
  <text x="92" y="158" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">STEP 1</text>
  <text x="92" y="175" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">Write Tᵣ₊₁ and pull</text>
  <text x="92" y="188" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">out all x powers</text>

  <text x="167" y="171" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#B8860B">→</text>

  <rect x="176" y="138" width="132" height="58" rx="7" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="242" y="158" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">STEP 2</text>
  <text x="242" y="175" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">Set total exponent</text>
  <text x="242" y="188" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">of x = target k (or 0)</text>

  <text x="317" y="171" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#B8860B">→</text>

  <rect x="326" y="138" width="132" height="58" rx="7" fill="#B8860B" fill-opacity="0.12" stroke="#B8860B" stroke-width="1.3"/>
  <text x="392" y="158" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#B8860B">STEP 3</text>
  <text x="392" y="175" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">Verify r is an integer</text>
  <text x="392" y="188" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">with 0 ≤ r ≤ n</text>

  <text x="467" y="171" font-family="system-ui,sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#B8860B">→</text>

  <rect x="476" y="138" width="138" height="58" rx="7" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.3"/>
  <text x="545" y="158" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">STEP 4</text>
  <text x="545" y="175" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">Plug r back into Tᵣ₊₁</text>
  <text x="545" y="188" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="currentColor">(drop xᵏ for coeff)</text>
</svg>

Diagram 5.3 — Middle Term(s) & Numerically Greatest Term (Simple Applications)

<svg viewBox="0 0 640 230" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Middle Term Peaks for Even n=6 and Odd n=5 Binomial Expansions" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="218" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Middle Term Peak: Even n (1 Peak) vs Odd n (2 Twin Peaks)</text>

  <!-- Left chart: n=6 (7 terms) -->
  <rect x="20" y="40" width="290" height="126" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="165" y="57" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#2563EB">n = 6 (Even) → 7 terms → 1 Middle Term (T₄)</text>
  <!-- Bars: heights scaled to max 80 (val 20) -->
  <rect x="44" y="140" width="24" height="4" rx="2" fill="#64748B" fill-opacity="0.55"/>
  <rect x="78" y="120" width="24" height="24" rx="2" fill="#2563EB" fill-opacity="0.45"/>
  <rect x="112" y="84" width="24" height="60" rx="2" fill="#2563EB" fill-opacity="0.65"/>
  <rect x="146" y="64" width="24" height="80" rx="2" fill="#DC2626" fill-opacity="0.85"/>
  <rect x="180" y="84" width="24" height="60" rx="2" fill="#2563EB" fill-opacity="0.65"/>
  <rect x="214" y="120" width="24" height="24" rx="2" fill="#2563EB" fill-opacity="0.45"/>
  <rect x="248" y="140" width="24" height="4" rx="2" fill="#64748B" fill-opacity="0.55"/>
  <!-- Labels -->
  <text x="56" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₁</text>
  <text x="90" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₂</text>
  <text x="124" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₃</text>
  <text x="158" y="158" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">T₄ (20)</text>
  <text x="192" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₅</text>
  <text x="226" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₆</text>
  <text x="260" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₇</text>

  <!-- Right chart: n=5 (6 terms) -->
  <rect x="330" y="40" width="290" height="126" rx="8" fill="#64748B" fill-opacity="0.06" stroke="#64748B" stroke-width="1.1"/>
  <text x="475" y="57" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#0F9D58">n = 5 (Odd) → 6 terms → 2 Middle Terms (T₃, T₄)</text>
  <!-- Bars: heights scaled to max 72 (val 10) -->
  <rect x="364" y="137" width="28" height="7" rx="2" fill="#64748B" fill-opacity="0.55"/>
  <rect x="402" y="108" width="28" height="36" rx="2" fill="#0F9D58" fill-opacity="0.5"/>
  <rect x="440" y="72" width="28" height="72" rx="2" fill="#DC2626" fill-opacity="0.85"/>
  <rect x="478" y="72" width="28" height="72" rx="2" fill="#DC2626" fill-opacity="0.85"/>
  <rect x="516" y="108" width="28" height="36" rx="2" fill="#0F9D58" fill-opacity="0.5"/>
  <rect x="554" y="137" width="28" height="7" rx="2" fill="#64748B" fill-opacity="0.55"/>
  <!-- Labels -->
  <text x="378" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₁</text>
  <text x="416" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₂</text>
  <text x="454" y="158" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">T₃ (10)</text>
  <text x="492" y="158" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" text-anchor="middle" fill="#DC2626">T₄ (10)</text>
  <text x="530" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₅</text>
  <text x="568" y="158" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">T₆</text>

  <!-- Bottom box: Numerically Greatest Term Rule -->
  <rect x="20" y="176" width="600" height="38" rx="7" fill="#B8860B" fill-opacity="0.11" stroke="#B8860B" stroke-width="1.2"/>
  <text x="320" y="192" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#B8860B">Numerically Greatest Term in (a + b)ⁿ:  Compute  m = (n + 1) · |b| / (|a| + |b|)</text>
  <text x="320" y="207" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="currentColor">If m is NOT an integer → unique greatest term is T₍⌊m⌋₊₁₎   •   If m IS an integer → Tₘ and Tₘ₊₁ tie as greatest!</text>
</svg>

Diagram 5.4 — Divisibility, Remainder Problems & Last Digits via Binomial Theorem

<svg viewBox="0 0 640 220" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Binomial Remainder Machine and Negative Remainder Fix" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="6" width="628" height="208" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="27" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">The Binomial Remainder Machine: (km ± r)ⁿ Divided by m</text>

  <!-- Step 1 box -->
  <rect x="22" y="48" width="150" height="72" rx="8" fill="#2563EB" fill-opacity="0.10" stroke="#2563EB" stroke-width="1.5"/>
  <text x="97" y="68" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">1. Rewrite Base</text>
  <text x="97" y="88" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">Aⁿ = (km ± r)ⁿ</text>
  <text x="97" y="106" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Pick r = 1 if possible!</text>

  <text x="184" y="88" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#B8860B">→</text>

  <!-- Step 2 box -->
  <rect x="196" y="48" width="234" height="72" rx="8" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.5"/>
  <text x="313" y="68" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">2. Expand by Binomial Theorem</text>
  <text x="313" y="88" font-family="system-ui,sans-serif" font-size="11.2" font-weight="700" text-anchor="middle" fill="currentColor">[(km)ⁿ + … + n(km)(±r)ⁿ⁻¹] + (±r)ⁿ</text>
  <text x="313" y="106" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#0F9D58">All terms inside [ ] are multiples of m (mλ)!</text>

  <text x="442" y="88" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#B8860B">→</text>

  <!-- Step 3 box -->
  <rect x="454" y="48" width="164" height="72" rx="8" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.5"/>
  <text x="536" y="68" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">3. Keep Survivor Only</text>
  <text x="536" y="88" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor">mλ + (±r)ⁿ</text>
  <text x="536" y="106" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Must satisfy 0 ≤ rem &lt; m</text>

  <!-- Bottom helper panels -->
  <rect x="22" y="136" width="290" height="62" rx="7" fill="#B8860B" fill-opacity="0.10" stroke="#B8860B" stroke-width="1.2"/>
  <text x="167" y="156" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#B8860B">Fix Negative Remainder!</text>
  <text x="167" y="174" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="currentColor">If you get mλ − 5, add m once:</text>
  <text x="167" y="189" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#DC2626">mλ − 5 = m(λ − 1) + (m − 5)</text>

  <rect x="328" y="136" width="290" height="62" rx="7" fill="#2563EB" fill-opacity="0.08" stroke="#2563EB" stroke-width="1.2"/>
  <text x="473" y="156" font-family="system-ui,sans-serif" font-size="10.8" font-weight="700" text-anchor="middle" fill="#2563EB">Last 2 Digits = Remainder mod 100</text>
  <text x="473" y="174" font-family="system-ui,sans-serif" font-size="10.2" text-anchor="middle" fill="currentColor">Keep last 2 terms of (10k ± 1)ⁿ:</text>
  <text x="473" y="189" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">100λ + n(10k)(±1)ⁿ⁻¹ + (±1)ⁿ</text>
</svg>

Diagram 5.5 — Standard Binomial Coefficient Sums & Simple Comparison / Approximation Applications

<svg viewBox="0 0 640 225" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Substitution Hub for Binomial Coefficient Sums from (1+x)^n" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="ag-u5t5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#B8860B"/></marker>
  </defs>
  <rect x="6" y="6" width="628" height="213" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="320" y="26" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">The Substitution Hub: One Identity Powers Every Binomial Sum</text>

  <!-- Center hub -->
  <rect x="215" y="76" width="210" height="58" rx="10" fill="#B8860B" fill-opacity="0.16" stroke="#B8860B" stroke-width="1.8"/>
  <text x="320" y="99" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#B8860B">(1 + x)ⁿ =</text>
  <text x="320" y="118" font-family="system-ui,sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">C₀ + C₁x + C₂x² + … + Cₙxⁿ</text>

  <!-- Top-left: x = 1 -->
  <line x1="215" y1="90" x2="180" y2="70" stroke="#B8860B" stroke-width="1.5" marker-end="url(#ag-u5t5)"/>
  <rect x="20" y="42" width="156" height="52" rx="7" fill="#2563EB" fill-opacity="0.11" stroke="#2563EB" stroke-width="1.3"/>
  <text x="98" y="61" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="#2563EB">Plug x = 1</text>
  <text x="98" y="80" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">∑ Cᵣ = 2ⁿ</text>

  <!-- Bottom-left: x = -1 -->
  <line x1="215" y1="120" x2="180" y2="140" stroke="#B8860B" stroke-width="1.5" marker-end="url(#ag-u5t5)"/>
  <rect x="20" y="114" width="156" height="52" rx="7" fill="#0F9D58" fill-opacity="0.11" stroke="#0F9D58" stroke-width="1.3"/>
  <text x="98" y="133" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="#0F9D58">Plug x = −1</text>
  <text x="98" y="152" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="currentColor">Even = Odd = 2ⁿ⁻¹</text>

  <!-- Top-right: Absorb r -->
  <line x1="425" y1="90" x2="460" y2="70" stroke="#B8860B" stroke-width="1.5" marker-end="url(#ag-u5t5)"/>
  <rect x="464" y="42" width="156" height="52" rx="7" fill="#DC2626" fill-opacity="0.10" stroke="#DC2626" stroke-width="1.3"/>
  <text x="542" y="61" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="#DC2626">r · ⁿCᵣ = n · ⁿ⁻¹Cᵣ₋₁</text>
  <text x="542" y="80" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">∑ rCᵣ = n · 2ⁿ⁻¹</text>

  <!-- Bottom-right: Absorb 1/(r+1) -->
  <line x1="425" y1="120" x2="460" y2="140" stroke="#B8860B" stroke-width="1.5" marker-end="url(#ag-u5t5)"/>
  <rect x="464" y="114" width="156" height="52" rx="7" fill="#2563EB" fill-opacity="0.11" stroke="#2563EB" stroke-width="1.3"/>
  <text x="542" y="133" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#2563EB">ⁿCᵣ / (r+1) = ⁿ⁺¹Cᵣ₊₁ / (n+1)</text>
  <text x="542" y="152" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="currentColor">∑ Cᵣ/(r+1) = (2ⁿ⁺¹−1)/(n+1)</text>

  <!-- Bottom strip: Comparisons & Approximations -->
  <rect x="20" y="177" width="600" height="32" rx="6" fill="#64748B" fill-opacity="0.09" stroke="#64748B" stroke-width="1.1"/>
  <text x="320" y="197" font-family="system-ui,sans-serif" font-size="10.3" font-weight="600" text-anchor="middle" fill="currentColor">Simple Bounds (n ∈ ℕ, h &gt; 0):  (1 + h)ⁿ ≥ 1 + nh    •    2 &lt; (1 + 1/n)ⁿ &lt; 3    •    (1 + h)ⁿ ≈ 1 + nh + n(n−1)h²/2 (small h)</text>
</svg>

Exam-Day Takeaway: Master the 10 high-yield formulas, watch out for 8 recurring traps, and recall the 5 concept diagrams in 12 min.
