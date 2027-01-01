# JEE (Main) 2027 Mathematics — Complete 14-Unit Prerequisite Sequence

- Sequence 01 — Official Unit 01: Sets, Relations and Functions (foundation of mathematical language, sets, domain, range, mappings, and functions)
- Sequence 02 — Official Unit 14: Trigonometry (identities, graphs, and inverse trig functions needed for complex numbers, calculus, and vectors)
- Sequence 03 — Official Unit 02: Complex Numbers and Quadratic Equations (extends Class 10 quadratics using algebra and Argand plane geometry)
- Sequence 04 — Official Unit 06: Sequence and Series (extends Class 10 AP into GP, means, and AM–GM inequality)
- Sequence 05 — Official Unit 04: Permutations and Combinations (systematic counting required for Binomial Theorem and Probability)
- Sequence 06 — Official Unit 05: Binomial Theorem and Its Simple Applications (directly uses $C(n,r)$ from Permutations and Combinations)
- Sequence 07 — Official Unit 03: Matrices and Determinants (organized arrays, determinants, inverses, and linear systems)
- Sequence 08 — Official Unit 10: Co-ordinate Geometry (extends Class 10 distance/section formulas to straight lines, circles, and conics)
- Sequence 09 — Official Unit 07: Limit, Continuity and Differentiability (uses Functions, Trigonometry, and Coordinate slopes)
- Sequence 10 — Official Unit 08: Integral Calculus (anti-derivatives, definite integrals, and areas bounded by curves)
- Sequence 11 — Official Unit 09: Differential Equations (combines Differentiation and Integration)
- Sequence 12 — Official Unit 12: Vector Algebra (builds on Coordinate Geometry and Trigonometry to power 3D Geometry)
- Sequence 13 — Official Unit 11: Three Dimensional Geometry (directly applies Vector Algebra to lines and skew lines in space)
- Sequence 14 — Official Unit 13: Statistics and Probability (extends Class 10 statistics and applies Sets and P&C to probability)

---

# Unit 5: Binomial Theorem and Its Simple Applications (Sequence 06 of 14 — Official Unit 05)

## Complete List of JEE Main Topics in Unit 5

- Binomial theorem for a positive integral index
- General term and middle term
- Simple applications (finding specific coefficients, term independent of $x$, rational/integral terms, greatest term, divisibility, remainders, last digits, standard binomial coefficient sums, and simple comparisons/approximations)

*(Note: Official JEE Main 2027 scope covers **strictly positive integral index** $n \in \mathbb{N}$—negative or fractional index binomial series are excluded. Building directly from Class 10 algebraic identities $(a + b)^2$ and $(a + b)^3$ with zero prior Class 11/12 background assumed, the chapter is organized into 5 clear, progressive topics: Topic 5.1 through Topic 5.5.)*

---

## Topic 5.1: Pascal's Triangle & Binomial Expansion for Positive Integral Index

### Full Detailed Explanation

#### Everyday Intuition
In Class 10 you already multiplied out $(a + b)^2 = a^2 + 2ab + b^2$ and $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$. Now suppose someone asks you to expand $(a + b)^8$ or compute $(1.02)^6$. Multiplying $(a + b)$ by itself $8$ times by hand would take half an hour and almost guarantee an arithmetic mistake!

Think of multiplying $(a + b)(a + b)\cdots(a + b)$ ($n$ identical brackets) like walking down a row of $n$ doors. At **each** bracket, you must choose **either $a$ or $b$**. When you collect all products together:
- How many ways can you pick $b$ exactly $0$ times (and $a$ all $n$ times)? Just $1$ way, giving $a^n$.
- How many ways can you pick $b$ from exactly $r$ brackets (and $a$ from the remaining $n - r$ brackets)? Exactly **${}^nC_r$** ways! (If you haven't studied Permutations and Combinations yet, remember the simple formula: $n! = n(n-1)(n-2)\cdots 2 \cdot 1$ with $0! = 1$, and ${}^nC_r = \frac{n!}{r!(n-r)!}$ counts how many ways to pick $r$ items from $n$ distinct items.)

That single door-choice idea IS the **Binomial Theorem**! It replaces painful repeated multiplication with one clean, instant formula.

#### Step-by-Step Concept Mechanism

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

1. **What is a Binomial?**
   - An algebraic expression with exactly **two terms** joined by $+$ or $-$ is a **binomial**, such as $(a + b)$, $(x - 2y)$, or $(1 + x)$.
   - A **positive integral index** simply means the exponent $n$ is a counting number: $n \in \{1, 2, 3, \dots\}$ (and for $n = 0$, $(a + b)^0 = 1$ whenever $a + b \neq 0$).

2. **Quick Refresher on Factorial & ${}^nC_r$ (Zero Prior Background Needed!):**
   - **Factorial:** $n! = n \times (n - 1) \times \dots \times 2 \times 1$. For instance: $0! = 1$, $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$.
   - **Binomial Coefficient (Combination):** For whole numbers $0 \le r \le n$:
     $${}^nC_r = \binom{n}{r} = \frac{n!}{r!(n - r)!}$$
   - **Symmetry:** Picking $r$ items to KEEP is the same as picking $n - r$ items to LEAVE, so ${}^nC_r = {}^nC_{n-r}$.
   - **Pascal's Identity (how each row of Pascal's Triangle is built!):**
     $${}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$$
     Check with the red arrows in the diagram: ${}^3C_1 + {}^3C_2 = 3 + 3 = 6 = {}^4C_2$!

3. **Observing $(a + b)^n$ Step by Step:**
   - $(a + b)^0 = 1$
   - $(a + b)^1 = 1a + 1b$
   - $(a + b)^2 = 1a^2 + 2ab + 1b^2$
   - $(a + b)^3 = 1a^3 + 3a^2b + 3ab^2 + 1b^3$
   - $(a + b)^4 = 1a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + 1b^4$
   - Notice **five golden patterns**:
     1. Total number of terms is **$n + 1$**.
     2. Coefficients are symmetric from both ends: $1, 4, 6, 4, 1$ (equidistant from start and end are equal).
     3. The exponent of $a$ starts at $n$ and decreases by $1$ each step down to $0$.
     4. The exponent of $b$ starts at $0$ and increases by $1$ each step up to $n$.
     5. In every single term, $(\text{exponent of } a) + (\text{exponent of } b) = n$.

4. **The Binomial Theorem Statement (Positive Integral Index):**
   For any real numbers $a, b$ and any positive integer $n$:
   $$(a + b)^n = {}^nC_0 a^n b^0 + {}^nC_1 a^{n-1} b^1 + {}^nC_2 a^{n-2} b^2 + \dots + {}^nC_r a^{n-r} b^r + \dots + {}^nC_n a^0 b^n = \sum_{r=0}^{n} {}^nC_r a^{n-r} b^r$$

5. **Three Instant Variations Every JEE Student Uses:**
   - **Replace $b$ by $-b$:** Signs alternate $+, -, +, -, \dots$:
     $$(a - b)^n = {}^nC_0 a^n - {}^nC_1 a^{n-1}b + {}^nC_2 a^{n-2}b^2 - \dots + (-1)^n {}^nC_n b^n$$
   - **Put $a = 1, b = x$:**
     $$(1 + x)^n = {}^nC_0 + {}^nC_1 x + {}^nC_2 x^2 + \dots + {}^nC_n x^n$$
   - **Add and Subtract $(a + b)^n$ and $(a - b)^n$** (kills half the terms immediately!):
     $$(a + b)^n + (a - b)^n = 2\left[{}^nC_0 a^n + {}^nC_2 a^{n-2}b^2 + {}^nC_4 a^{n-4}b^4 + \dots\right]$$
     $$(a + b)^n - (a - b)^n = 2\left[{}^nC_1 a^{n-1}b + {}^nC_3 a^{n-3}b^3 + {}^nC_5 a^{n-5}b^5 + \dots\right]$$
   - Notice this makes evaluating expressions like $(\sqrt{2} + 1)^5 + (\sqrt{2} - 1)^5$ super easy because **all square-root terms cancel out**!

6. **Counting Distinct Terms in Expansions (Quick Class 10 Extension):**
   - In $(a + b)^n$ (where $a, b$ are unlike variables): **$n + 1$** terms.
   - In $(a + b)^n + (a - b)^n$: $\frac{n}{2} + 1$ terms if $n$ is **even**; $\frac{n + 1}{2}$ terms if $n$ is **odd**.
   - In $(a + b)^n - (a - b)^n$: $\frac{n}{2}$ terms if $n$ is **even**; $\frac{n + 1}{2}$ terms if $n$ is **odd**.
   - In a **trinomial** $(x + y + z)^n$ (where $x, y, z$ are distinct unlike terms): number of distinct terms $= {}^{n+2}C_2 = \frac{(n + 1)(n + 2)}{2}$. (In general, for $k$ distinct terms, ${}^{n+k-1}C_{k-1}$.)

#### Formulas, Symbols & Conditions
- Binomial expansion ($n \in \mathbb{N}$, $a, b \in \mathbb{R}$):
$$(a + b)^n = \sum_{r=0}^{n} {}^nC_r a^{n-r} b^r$$
- Binomial coefficient definition ($0 \le r \le n$, integers):
$${}^nC_r = \frac{n!}{r!(n - r)!}, \qquad {}^nC_0 = {}^nC_n = 1, \qquad {}^nC_1 = {}^nC_{n-1} = n$$
- Symmetry and Pascal's identity:
$${}^nC_r = {}^nC_{n-r}, \qquad {}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$$
- Sum of all numerical coefficients of any polynomial expansion in $x$ (or $x, y, z$): substitute **every variable $= 1$**.
- Sum of all binomial coefficients (coefficients of $(1 + x)^n$):
$${}^nC_0 + {}^nC_1 + {}^nC_2 + \dots + {}^nC_n = 2^n$$
- Number of terms in $(a + b + c)^n$ (for independent variables $a, b, c$):
$$\frac{(n + 1)(n + 2)}{2} = {}^{n+2}C_2$$
- Note on $(a + b)^n$ with **algebraically dependent** parts: e.g., $(1 + 2x + x^2)^n = (1 + x)^{2n}$ has **$2n + 1$** terms, NOT $\frac{(n+1)(n+2)}{2}$! Always factor/simplify first.

#### Common Mistakes & Traps
- **Trap 1 (Confusing "binomial coefficients" with "numerical coefficients"):** In $(2x - 3y)^4$, the *binomial coefficients* are ${}^4C_0, {}^4C_1, \dots, {}^4C_4$ (sum $= 2^4 = 16$). The *numerical coefficients* include the powers of $2$ and $-3$ (sum $= (2 - 3)^4 = 1$)! Always read carefully.
- **Trap 2 (Forgetting to put $x = 1$ for sum of coefficients):** Never expand $(1 - 3x + 10x^2)^n$ to sum its coefficients—just plug $x = 1$ directly to get $(1 - 3 + 10)^n = 8^n$!
- **Trap 3 (Counting terms before simplifying):** In $(1 + 2x + x^2)^{10}$, blindly applying $\frac{(10+1)(10+2)}{2} = 66$ is **wrong**! Notice $1 + 2x + x^2 = (1 + x)^2$, so it is $(1 + x)^{20}$, which has only **$21$** distinct terms!
- **Trap 4 (Mixing up even/odd cases in $(a+b)^n - (a-b)^n$):** Test $n = 2$ and $n = 3$ quickly! $(a+b)^2 - (a-b)^2 = 4ab$ ($1 = \frac{2}{2}$ term); $(a+b)^3 - (a-b)^3 = 6a^2b + 2b^3$ ($2 = \frac{3+1}{2}$ terms).
- **Trap 5 (Sign slip in $(a - b)^n$):** The minus sign stays attached to $b$, so $(-b)^r = (-1)^r b^r$. Even $r$ gives $+$, odd $r$ gives $-$.

#### JEE Main Speed Shortcuts
- **Small-$n$ test for term counts & identities:** Whenever you doubt whether a formula has $n/2$ or $(n+1)/2$, plug $n = 2$ and $n = 3$ in $5$ seconds!
- **Instant Pascal collapse:** Spot ${}^nC_m + 2\,{}^nC_{m+1} + {}^nC_{m+2}$ immediately! Split $2\,{}^nC_{m+1}$ into two copies and collapse twice:
  $${}^nC_m + {}^nC_{m+1} + {}^nC_{m+1} + {}^nC_{m+2} = {}^{n+1}C_{m+1} + {}^{n+1}C_{m+2} = {}^{n+2}C_{m+2}$$
- **Sum of coefficients in $(a + b)^n + (a - b)^n$:** Remember the factor of **$2$** outside the bracket! Do not forget to double the surviving terms.

---

### Solved Examples (Topic 5.1)

#### Example 1 (Basic Foundation)
**Question:** Expand $(2x - y)^4$ completely using the Binomial Theorem.
**Solution:**
- Step 1: Compare $(2x - y)^4$ with $(a + b)^n$: here $a = 2x$, $b = -y$, and $n = 4$.
- Step 2: Take row $n = 4$ of Pascal's triangle: $1, 4, 6, 4, 1$ (which are ${}^4C_0, {}^4C_1, {}^4C_2, {}^4C_3, {}^4C_4$).
- Step 3: Write all $5$ terms:
  $$1(2x)^4(-y)^0 + 4(2x)^3(-y)^1 + 6(2x)^2(-y)^2 + 4(2x)^1(-y)^3 + 1(2x)^0(-y)^4$$
- Step 4: Simplify powers and signs carefully:
  $$16x^4 - 32x^3y + 24x^2y^2 - 8xy^3 + y^4$$
- Step 5: Quick check at $x = 1, y = 1$: $(2 - 1)^4 = 1$, and $16 - 32 + 24 - 8 + 1 = 1$. Verified!

#### Example 2 (Basic Foundation)
**Question:** Find the exact value of $(\sqrt{3} + 1)^4 - (\sqrt{3} - 1)^4$.
**Solution:**
- Step 1: Use the difference identity $(a + b)^4 - (a - b)^4 = 2\left[{}^4C_1 a^3 b + {}^4C_3 a b^3\right]$.
- Step 2: Substitute $a = \sqrt{3}$ and $b = 1$:
  $$2\left[4(\sqrt{3})^3(1) + 4(\sqrt{3})(1)^3\right]$$
- Step 3: Simplify $(\sqrt{3})^3 = 3\sqrt{3}$:
  $$2\left[12\sqrt{3} + 4\sqrt{3}\right] = 2(16\sqrt{3}) = 32\sqrt{3}$$

#### Example 3 (Application)
**Question:** Find the number of distinct terms in the simplified expansion of (i) $(x + 2y)^{10} + (x - 2y)^{10}$, (ii) $(x + 2y)^{10} - (x - 2y)^{10}$, and (iii) $(1 - 4x + 4x^2)^{15}$.
**Solution:**
- Step 1: For (i), $n = 10$ is even, and addition keeps only even powers of $2y$ ($r = 0, 2, 4, 6, 8, 10$). Count $= \frac{10}{2} + 1 = 6$ terms.
- Step 2: For (ii), subtraction keeps only odd powers of $2y$ ($r = 1, 3, 5, 7, 9$). Count $= \frac{10}{2} = 5$ terms.
- Step 3: For (iii), notice $1 - 4x + 4x^2 = (1 - 2x)^2$! So $(1 - 4x + 4x^2)^{15} = ((1 - 2x)^2)^{15} = (1 - 2x)^{30}$.
- Step 4: Number of terms in $(1 - 2x)^{30}$ is $30 + 1 = 31$ distinct terms.

#### Example 4 (Application)
**Question:** Find the sum of all coefficients in the expansion of $(2x - 5y + 4z)^6$, and also find the sum of coefficients of only the even-degree terms in $(1 - 2x + 3x^2)^5$.
**Solution:**
- Step 1: Put $x = y = z = 1$: sum of all coefficients of $(2x - 5y + 4z)^6 = (2 - 5 + 4)^6 = 1^6 = 1$.
- Step 2: Let $P(x) = (1 - 2x + 3x^2)^5 = a_0 + a_1 x + a_2 x^2 + \dots + a_{10} x^{10}$.
- Step 3: Put $x = 1$: $P(1) = (1 - 2 + 3)^5 = 2^5 = 32 = a_0 + a_1 + a_2 + \dots + a_{10}$.
- Step 4: Put $x = -1$: $P(-1) = (1 + 2 + 3)^5 = 6^5 = 7776 = a_0 - a_1 + a_2 - \dots + a_{10}$.
- Step 5: Add and divide by $2$: $a_0 + a_2 + \dots + a_{10} = \frac{32 + 7776}{2} = \frac{7808}{2} = 3904$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the value of $(x + \sqrt{x^2 - 1})^4 + (x - \sqrt{x^2 - 1})^4$, and verify it is a polynomial in $x$ of degree $4$.
**Solution:**
- Step 1: Let $a = x$ and $b = \sqrt{x^2 - 1}$. Using the sum identity for $n = 4$:
  $$(a + b)^4 + (a - b)^4 = 2\left[{}^4C_0 a^4 + {}^4C_2 a^2 b^2 + {}^4C_4 b^4\right]$$
- Step 2: Since $b^2 = x^2 - 1$ and $b^4 = (x^2 - 1)^2 = x^4 - 2x^2 + 1$, every square root disappears completely!
- Step 3: Substitute:
  $$2\left[1 \cdot x^4 + 6x^2(x^2 - 1) + 1 \cdot (x^4 - 2x^2 + 1)\right]$$
- Step 4: Combine like powers inside the bracket:
  $$2\left[(1 + 6 + 1)x^4 + (-6 - 2)x^2 + 1\right] = 2(8x^4 - 8x^2 + 1) = 16x^4 - 16x^2 + 2$$
- Step 5: Check at $x = 1$: $(1 + 0)^4 + (1 - 0)^4 = 2$, and $16 - 16 + 2 = 2$. It is indeed a polynomial of degree $4$!

---

### Try These (Topic 5.1)

1. **[Conceptual]** The total number of terms in the expansion of $(3x - 5y)^{12}$ is:
a) $11$
b) $12$
c) $13$
d) $24$

2. **[Conceptual]** In every term of the binomial expansion of $(a + b)^6$, the sum of the exponents of $a$ and $b$ is:
a) $5$
b) $6$
c) $7$
d) $12$

3. **[Conceptual]** The coefficients in row $n = 5$ of Pascal's triangle are:
a) $1, 4, 6, 4, 1$
b) $1, 5, 10, 5, 1$
c) $1, 5, 10, 10, 5, 1$
d) $1, 6, 15, 20, 15, 6, 1$

4. **[Conceptual]** The value of ${}^7C_0 + {}^7C_1 + {}^7C_2 + {}^7C_3 + {}^7C_4 + {}^7C_5 + {}^7C_6 + {}^7C_7$ is:
a) $64$
b) $128$
c) $256$
d) $49$

5. **[Conceptual]** The sum of all numerical coefficients in the expansion of $(3x - 2y)^5$ is:
a) $1$
b) $32$
c) $-1$
d) $243$

6. **[Conceptual]** After simplifying $(x + y)^8 + (x - y)^8$, the number of distinct terms is:
a) $4$
b) $5$
c) $8$
d) $9$

7. **[Conceptual]** After simplifying $(x + y)^7 - (x - y)^7$, the number of distinct terms is:
a) $4$
b) $3$
c) $7$
d) $8$

8. **[Conceptual]** The coefficient of $x^3$ in the expansion of $(1 + 2x)^5$ is:
a) $10$
b) $20$
c) $40$
d) $80$

9. **[Conceptual]** The exact value of $(\sqrt{2} + 1)^4 + (\sqrt{2} - 1)^4$ is:
a) $17$
b) $24$
c) $34$
d) $36$

10. **[Conceptual]** The number of distinct terms in the expansion of $(x + y + z)^4$ (where $x, y, z$ are distinct variables) is:
a) $12$
b) $15$
c) $16$
d) $20$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** The sum of all possible values of $n \in \mathbb{N}$ so that the coefficients of $x$, $x^2$, and $x^3$ in the expansion of $(1 + x^2)^2 (1 + x)^n$ are in arithmetic progression is:
a) $12$
b) $7$
c) $3$
d) $9$

12. **[JEE Main 2025 Jan]** Let $\alpha, \beta, \gamma,$ and $\delta$ be the coefficients of $x^7, x^5, x^3,$ and $x$ respectively in the expansion of $(x + \sqrt{x^3 - 1})^5 + (x - \sqrt{x^3 - 1})^5$, $x > 1$. If $u$ and $v$ satisfy the equations $\alpha u + \beta v = 18$ and $\gamma u + \delta v = 20$, then $u + v$ equals:
a) $5$
b) $3$
c) $4$
d) $8$

13. **[JEE Main 2024 Jan — 27 Jan Shift 1]** If $A$ denotes the sum of all the coefficients in the expansion of $(1 - 3x + 10x^2)^n$ and $B$ denotes the sum of all the coefficients in the expansion of $(1 + x^2)^n$, then:
a) $A = B^3$
b) $3A = B$
c) $B = A^3$
d) $A = 3B$

14. **[JEE Main 2024 Jan — 31 Jan Shift 2]** If for some $m, n$; ${}^6C_m + 2({}^6C_{m+1}) + {}^6C_{m+2} > {}^8C_3$ and ${}^{n-1}P_3 : {}^nP_4 = 1 : 8$, then ${}^nP_{m+1} + {}^{n+1}C_m$ is equal to:
a) $380$
b) $376$
c) $384$
d) $372$

15. **[JEE Main 2021 Feb — 24 Feb Shift 2]** If $n \ge 2$ is a positive integer, then the sum of the series ${}^{n+1}C_2 + 2({}^2C_2 + {}^3C_2 + {}^4C_2 + \dots + {}^nC_2)$ is:
a) $\frac{n(n + 1)^2(n + 2)}{12}$
b) $\frac{n(n - 1)(2n + 1)}{6}$
c) $\frac{n(n + 1)(2n + 1)}{6}$
d) $\frac{n(2n + 1)(3n + 1)}{6}$

### Answer Key (Topic 5.1)

1. c
2. b
3. c
4. b
5. a
6. b
7. a
8. d
9. c
10. b
11. d
12. a
13. a
14. d
15. c

### Step-by-Step Solutions (Topic 5.1)

1. **c:** A binomial $(a + b)^n$ always has $n + 1$ terms. Here $n = 12$, so $12 + 1 = 13$ terms.
2. **b:** In the general pattern ${}^nC_r a^{n-r} b^r$, the sum of exponents is $(n - r) + r = n = 6$.
3. **c:** Add adjacent pairs of row $n = 4$ ($1, 4, 6, 4, 1$): $1,\ 1+4=5,\ 4+6=10,\ 6+4=10,\ 4+1=5,\ 1$.
4. **b:** Putting $x = 1$ in $(1 + x)^7 = \sum_{r=0}^7 {}^7C_r x^r$ gives $2^7 = 128$.
5. **a:** Put $x = 1$ and $y = 1$: $(3(1) - 2(1))^5 = 1^5 = 1$.
6. **b:** Addition retains only even-indexed terms ($r = 0, 2, 4, 6, 8$). Since $n = 8$ is even, there are $\frac{8}{2} + 1 = 5$ terms.
7. **a:** Subtraction retains only odd-indexed terms ($r = 1, 3, 5, 7$). Since $n = 7$ is odd, there are $\frac{7 + 1}{2} = 4$ terms.
8. **d:** The $x^3$ term in $(1 + 2x)^5$ is ${}^5C_3 (1)^2 (2x)^3 = 10 \times 8 x^3 = 80x^3$. Coefficient is $80$.
9. **c:** $(\sqrt{2} + 1)^4 + (\sqrt{2} - 1)^4 = 2\left[{}^4C_0(\sqrt{2})^4 + {}^4C_2(\sqrt{2})^2(1)^2 + {}^4C_4(1)^4\right] = 2[4 + 6(2) + 1] = 2(17) = 34$.
10. **b:** For $3$ distinct variables with exponent $n = 4$, the count is ${}^{n+2}C_2 = {}^6C_2 = \frac{6 \times 5}{2} = 15$.
11. **d:** Expand $(1 + x^2)^2 = 1 + 2x^2 + x^4$ and multiply with $(1 + x)^n = 1 + nx + \frac{n(n-1)}{2}x^2 + \frac{n(n-1)(n-2)}{6}x^3 + \dots$.
    - Coefficient of $x$: $n$.
    - Coefficient of $x^2$: $\frac{n(n-1)}{2} + 2$.
    - Coefficient of $x^3$: $\frac{n(n-1)(n-2)}{6} + 2n$.
    For AP, $2(\text{coeff of } x^2) = (\text{coeff of } x) + (\text{coeff of } x^3)$:
    $$n(n - 1) + 4 = 3n + \frac{n(n - 1)(n - 2)}{6}$$
    Multiply by $6$: $6n^2 - 6n + 24 = 18n + n^3 - 3n^2 + 2n \implies n^3 - 9n^2 + 26n - 24 = 0$.
    Factor: $(n - 2)(n - 3)(n - 4) = 0 \implies n = 2, 3, 4$. Sum $= 2 + 3 + 4 = 9$.
12. **a:** Using $(a + b)^5 + (a - b)^5 = 2[a^5 + 10a^3b^2 + 5ab^4]$ with $a = x$, $b = \sqrt{x^3 - 1}$:
    $$2\left[x^5 + 10x^3(x^3 - 1) + 5x(x^3 - 1)^2\right] = 2\left[x^5 + 10x^6 - 10x^3 + 5x^7 - 10x^4 + 5x\right]$$
    $$= 10x^7 + 20x^6 + 2x^5 - 20x^4 - 20x^3 + 10x$$
    Hence $\alpha = 10$, $\beta = 2$, $\gamma = -20$, $\delta = 10$. Equations: $10u + 2v = 18 \implies 5u + v = 9$, and $-20u + 10v = 20 \implies -2u + v = 2$. Subtracting gives $7u = 7 \implies u = 1$, and $v = 4$. Thus $u + v = 5$.
13. **a:** Put $x = 1$ in both expressions: $A = (1 - 3 + 10)^n = 8^n = (2^3)^n = (2^n)^3$, and $B = (1 + 1)^n = 2^n$. Therefore $A = B^3$.
14. **d:** Apply Pascal's identity twice:
    $${}^6C_m + 2({}^6C_{m+1}) + {}^6C_{m+2} = ({}^6C_m + {}^6C_{m+1}) + ({}^6C_{m+1} + {}^6C_{m+2}) = {}^7C_{m+1} + {}^7C_{m+2} = {}^8C_{m+2}$$
    So ${}^8C_{m+2} > {}^8C_3$. The largest values in row $n = 8$ are ${}^8C_4 = 70$ (since ${}^8C_3 = {}^8C_5 = 56$). Thus $m + 2 = 4 \implies m = 2$.
    Also $\frac{{}^{n-1}P_3}{{}^nP_4} = \frac{(n-1)(n-2)(n-3)}{n(n-1)(n-2)(n-3)} = \frac{1}{n} = \frac{1}{8} \implies n = 8$.
    Therefore ${}^nP_{m+1} + {}^{n+1}C_m = {}^8P_3 + {}^9C_2 = (8 \times 7 \times 6) + \frac{9 \times 8}{2} = 336 + 36 = 372$.
15. **c:** Write ${}^2C_2 = {}^3C_3$ and collapse repeatedly using Pascal's identity:
    $${}^3C_3 + {}^3C_2 + {}^4C_2 + \dots + {}^nC_2 = {}^4C_3 + {}^4C_2 + \dots + {}^nC_2 = \dots = {}^{n+1}C_3$$
    Now add ${}^{n+1}C_2$ and one more ${}^{n+1}C_3$:
    $${}^{n+1}C_2 + 2\cdot{}^{n+1}C_3 = ({}^{n+1}C_2 + {}^{n+1}C_3) + {}^{n+1}C_3 = {}^{n+2}C_3 + {}^{n+1}C_3$$
    $$= \frac{(n + 2)(n + 1)n}{6} + \frac{(n + 1)n(n - 1)}{6} = \frac{n(n + 1)[(n + 2) + (n - 1)]}{6} = \frac{n(n + 1)(2n + 1)}{6}$$

---
## Topic 5.2: General Term $T_{r+1}$, Finding Specific Coefficients & Term Independent of $x$

### Full Detailed Explanation

#### Everyday Intuition
Imagine a train with $101$ coaches representing the expansion of $(2x^2 + \frac{1}{x})^{100}$. Nobody wants to build all $101$ coaches just to inspect what sits inside coach number $37$! You want a **direct seat ticket** that jumps straight to *any* term you ask for—say the term containing $x^{14}$, the constant term (no $x$ at all), or the 15th term from the end—in under $20$ seconds.

That direct ticket is the **General Term**, written **$T_{r+1}$**. Notice the tiny shift "$+1$": the very first term ($T_1$) starts at $r = 0$, the second term ($T_2$) uses $r = 1$, and in general the **$k$-th term ($T_k$)** always uses **$r = k - 1$**.

#### Step-by-Step Concept Mechanism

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

1. **The General Term Formula:**
   In $(a + b)^n$ ($n \in \mathbb{N}$), the $(r + 1)$-th term from the beginning is:
   $$T_{r+1} = {}^nC_r \, a^{n-r} \, b^r \qquad (r = 0, 1, 2, \dots, n)$$
   - Notice: if the expansion is $(a - b)^n$, simply include the minus sign with $b$, so $T_{r+1} = (-1)^r \, {}^nC_r \, a^{n-r} \, b^r$.
   - For the **10th term**, set $r + 1 = 10 \implies r = 9$, NOT $r = 10$!

2. **Finding a Specific Coefficient or the Term Independent of $x$:**
   Suppose you expand $\left(c_1 x^p + c_2 x^q\right)^n$ and want the coefficient of $x^k$:
   - Write $T_{r+1} = {}^nC_r \, c_1^{n-r} \, c_2^r \, x^{p(n-r) + qr}$.
   - Set $p(n - r) + qr = k$ and solve for $r$.
   - For the **term independent of $x$ (constant term)**, simply set **$k = 0$**, i.e., $p(n - r) + qr = 0$.
   - **Shortcut Formula:** Solving $pn - (p - q)r = k$ directly gives $r = \frac{pn - k}{p - q}$ (and for the constant term, $r = \frac{pn}{p - q}$).
   - **Existence Rule:** If $r$ turns out to be a **fraction**, **negative**, or **greater than $n$**, NO such term exists, so its coefficient is **$0$**!

3. **The $k$-th Term from the End:**
   - There are $n + 1$ terms total. Reversing $(a + b)^n$ turns it into $(b + a)^n$!
   - Therefore, the **$k$-th term from the end of $(a + b)^n$** is simply:
     - the **$k$-th term from the beginning of $(b + a)^n$** (uses $r = k - 1$: ${}^nC_{k-1} b^{n-k+1} a^{k-1}$), OR
     - equivalently the **$(n - k + 2)$-th term from the beginning of $(a + b)^n$** (uses $r = n - k + 1$).
   - Swapping $a$ and $b$ is way faster and prevents off-by-one bugs!

4. **Finding Rational and Integral Terms in $(p^{1/\alpha} + q^{1/\beta})^n$:**
   - Suppose $p$ and $q$ are distinct **prime numbers** (or integers that are not higher powers of the same base—always factor into prime powers first, e.g. $4^{1/4} = 2^{1/2}$ and $9^{1/6} = 3^{1/3}$!).
   - Write the general term: $T_{r+1} = {}^nC_r \, p^{\frac{n-r}{\alpha}} \, q^{\frac{r}{\beta}}$.
   - A term is **rational** (and in fact an **integer**, since ${}^nC_r$ is an integer and exponents are non-negative!) if and only if **both** $\frac{n - r}{\alpha}$ and $\frac{r}{\beta}$ are whole numbers (non-negative integers).
   - Count how many integers $r \in \{0, 1, \dots, n\}$ satisfy both divisibility rules simultaneously (using the LCM of $\alpha$ and $\beta$).
   - **Irrational terms** $= (n + 1) - (\text{number of rational terms})$.

5. **Products of Binomials & Multinomial Extensions (Simple Applications):**
   - For a product like $(1 + ax^2)(1 + bx)^n$, expand the small bracket and pick **only the matching pairs** whose powers add to $k$.
   - For a **trinomial** $(x + y + z)^n$, the general term is:
     $$\frac{n!}{r_1!\, r_2!\, r_3!}\, x^{r_1} y^{r_2} z^{r_3} \qquad (r_1, r_2, r_3 \in \mathbb{W},\ r_1 + r_2 + r_3 = n)$$
     Simply list all non-negative integer triples $(r_1, r_2, r_3)$ that give the desired power of $x$ and add their coefficients!

#### Formulas, Symbols & Conditions
- General term ($n \in \mathbb{N}$, integer $0 \le r \le n$):
$$T_{r+1} = {}^nC_r \, a^{n-r} \, b^r$$
- $k$-th term from the end of $(a + b)^n$ ($1 \le k \le n + 1$):
$$T'_k = T_{n-k+2} = {}^nC_{n-k+1} \, a^{k-1} \, b^{n-k+1} = {}^nC_{k-1} \, b^{n-k+1} \, a^{k-1}$$
- Equality of two binomial coefficients (for $0 \le p, q \le n$):
$${}^nC_p = {}^nC_q \iff p = q \quad \text{or} \quad p + q = n$$
- Ratio of consecutive binomial coefficients ($1 \le r \le n$):
$$\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$$
- Index $r$ for coefficient of $x^k$ in $(c_1 x^p + c_2 x^q)^n$ ($p \neq q$):
$$r = \frac{pn - k}{p - q}$$
- Condition: $r$ must be an integer satisfying $0 \le r \le n$; otherwise coefficient is $0$.
- Trinomial general term ($r_1 + r_2 + r_3 = n$, $r_i \ge 0$ integers):
$$\frac{n!}{r_1!\, r_2!\, r_3!}\, u^{r_1} v^{r_2} w^{r_3}$$

#### Common Mistakes & Traps
- **Trap 1 (Using $r = k$ instead of $r = k - 1$):** The 5th term is $T_5 = T_{4+1}$, so $r = 4$ (NOT $5$)!
- **Trap 2 (Forgetting to reduce fractional powers to lowest terms / prime bases):** In $(4^{1/4} + 5^{1/6})^{120}$, writing $r$ divisible by $4$ gives the wrong answer! First simplify $4^{1/4} = (2^2)^{1/4} = 2^{1/2}$! Now $2^{(120-r)/2}$ needs $2 \mid (120 - r)$ and $5^{r/6}$ needs $6 \mid r$ (which automatically makes $r$ even!). Always reduce bases to primes first.
- **Trap 3 (Mixing up "coefficient" and "term"):** The *term* containing $x^3$ includes $x^3$; the *coefficient* of $x^3$ is the number/expression multiplying $x^3$ (without $x^3$).
- **Trap 4 (Off-by-one in $k$-th term from end):** The 1st term from the end is $T_{n+1}$ (check: $n - 1 + 2 = n + 1$), NOT $T_n$. Always plug $k = 1$ to test your formula!
- **Trap 5 (Counting $r = 0$ out):** In integral-term counting, $r = 0$ IS valid! For $r = 0, 8, 16, \dots, 1016$, the count is $\frac{1016 - 0}{8} + 1 = 128$, NOT $127$.

#### JEE Main Speed Shortcuts
- **Instant $r$ formula for constant term:** In $(x^p + x^{-q})^n$, since $b$ has power $-q$, the constant term has $r = \frac{pn}{p + q}$! (Notice the $+$ sign because $p - (-q) = p + q$.) Check: for $(x^2 + x^{-3})^{10}$, $r = \frac{2 \times 10}{2 + 3} = 4$ in 2 seconds!
- **Always swap $(a + b)^n \to (b + a)^n$ for "$k$-th term from end":** Zero risk of miscounting $n - k + 2$.
- **Simplify algebraic brackets before expanding:** Whenever you spot $x + 1$ over $x^{2/3} - x^{1/3} + 1$, factor $x + 1 = (x^{1/3} + 1)(x^{2/3} - x^{1/3} + 1)$ using Class 9 identity $u^3 + v^3 = (u + v)(u^2 - uv + v^2)$!

---

### Solved Examples (Topic 5.2)

#### Example 1 (Basic Foundation)
**Question:** Find the 5th term in the expansion of $\left(2x - \frac{1}{x}\right)^7$.
**Solution:**
- Step 1: For the 5th term $T_5 = T_{4+1}$, take $r = 4$, $n = 7$, $a = 2x$, $b = -\frac{1}{x}$.
- Step 2: Apply $T_{r+1} = {}^nC_r a^{n-r} b^r$:
  $$T_5 = {}^7C_4 (2x)^{7-4} \left(-\frac{1}{x}\right)^4 = {}^7C_4 (2x)^3 \left(\frac{1}{x^4}\right)$$
- Step 3: Compute ${}^7C_4 = {}^7C_3 = \frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$ and $(2)^3 = 8$.
- Step 4: Combine: $T_5 = 35 \times 8 \times \frac{x^3}{x^4} = \frac{280}{x}$.

#### Example 2 (Basic Foundation)
**Question:** Find the term independent of $x$ in the expansion of $\left(3x^2 - \frac{1}{2x^5}\right)^7$.
**Solution:**
- Step 1: General term:
  $$T_{r+1} = {}^7C_r (3x^2)^{7-r} \left(-\frac{1}{2x^5}\right)^r = {}^7C_r \, 3^{7-r} \left(-\frac{1}{2}\right)^r x^{14 - 2r - 5r}$$
- Step 2: Set the exponent of $x$ to zero: $14 - 7r = 0 \implies r = 2$ (valid integer, $0 \le 2 \le 7$).
- Step 3: Substitute $r = 2$:
  $$T_3 = {}^7C_2 \cdot 3^5 \cdot \left(-\frac{1}{2}\right)^2 = 21 \times 243 \times \frac{1}{4} = \frac{5103}{4} = 1275.75$$

#### Example 3 (Application)
**Question:** How many rational terms and how many irrational terms are in the expansion of $(4^{1/4} + 5^{1/6})^{120}$?
**Solution:**
- Step 1: Reduce base $4$ to a prime base first: $4^{1/4} = (2^2)^{1/4} = 2^{1/2}$.
- Step 2: General term:
  $$T_{r+1} = {}^{120}C_r \, 2^{\frac{120 - r}{2}} \, 5^{\frac{r}{6}} \qquad (0 \le r \le 120)$$
- Step 3: For rational terms, $6 \mid r$ and $2 \mid (120 - r)$. Whenever $r$ is a multiple of $6$, $r$ is even, so $120 - r$ is automatically even!
- Step 4: Valid values of $r$: $0, 6, 12, \dots, 120$. Count $= \frac{120 - 0}{6} + 1 = 21$ rational terms.
- Step 5: Total terms $= 120 + 1 = 121$. Irrational terms $= 121 - 21 = 100$.

#### Example 4 (Application)
**Question:** Find the coefficient of $x^5$ in $(1 - x + 2x^2)^6$.
**Solution:**
- Step 1: Use the trinomial general term: $\frac{6!}{r_1!\, r_2!\, r_3!} (1)^{r_1} (-x)^{r_2} (2x^2)^{r_3}$, where $r_1 + r_2 + r_3 = 6$ and we need $r_2 + 2r_3 = 5$.
- Step 2: List every non-negative integer solution for $(r_1, r_2, r_3)$:
  - $r_3 = 0 \implies r_2 = 5,\ r_1 = 1$: $\frac{6!}{1!5!0!}(-1)^5(2)^0 = 6(-1) = -6$.
  - $r_3 = 1 \implies r_2 = 3,\ r_1 = 2$: $\frac{6!}{2!3!1!}(-1)^3(2)^1 = 60(-1)(2) = -120$.
  - $r_3 = 2 \implies r_2 = 1,\ r_1 = 3$: $\frac{6!}{3!1!2!}(-1)^1(2)^2 = 60(-1)(4) = -240$.
  - $r_3 \ge 3$ gives $2r_3 \ge 6 > 5$, impossible.
- Step 3: Add all cases: $-6 - 120 - 240 = -366$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Simplify and find the term independent of $x$ in $\left(\frac{x + 1}{x^{2/3} - x^{1/3} + 1} - \frac{x - 1}{x - x^{1/2}}\right)^{10}$, where $x > 0,\ x \neq 1$.
**Solution:**
- Step 1: Factor the first numerator using $u^3 + 1 = (u + 1)(u^2 - u + 1)$ with $u = x^{1/3}$:
  $$\frac{x + 1}{x^{2/3} - x^{1/3} + 1} = x^{1/3} + 1$$
- Step 2: Factor the second fraction using $x - 1 = (\sqrt{x} - 1)(\sqrt{x} + 1)$ and $x - \sqrt{x} = \sqrt{x}(\sqrt{x} - 1)$:
  $$\frac{x - 1}{x - x^{1/2}} = \frac{\sqrt{x} + 1}{\sqrt{x}} = 1 + x^{-1/2}$$
- Step 3: Subtract: $(x^{1/3} + 1) - (1 + x^{-1/2}) = x^{1/3} - x^{-1/2}$. The expression collapses to $(x^{1/3} - x^{-1/2})^{10}$!
- Step 4: General term: $T_{r+1} = {}^{10}C_r (x^{1/3})^{10-r} (-x^{-1/2})^r = (-1)^r \, {}^{10}C_r \, x^{\frac{10-r}{3} - \frac{r}{2}}$.
- Step 5: Set exponent $= 0$: $\frac{10 - r}{3} = \frac{r}{2} \implies 20 - 2r = 3r \implies 5r = 20 \implies r = 4$.
- Step 6: Term independent of $x = (-1)^4 \, {}^{10}C_4 = \frac{10 \times 9 \times 8 \times 7}{24} = 210$.

---

### Try These (Topic 5.2)

1. **[Conceptual]** The general term $T_{r+1}$ in the expansion of $(a + b)^n$ ($0 \le r \le n$) is:
a) ${}^nC_{r+1} a^{n-r} b^r$
b) ${}^nC_r a^{n-r} b^r$
c) ${}^nC_r a^r b^{n-r-1}$
d) ${}^nC_{r-1} a^{n-r+1} b^r$

2. **[Conceptual]** The 4th term in the expansion of $(x + 2y)^6$ is:
a) $60x^3y^3$
b) $120x^4y^2$
c) $160x^3y^3$
d) $240x^2y^4$

3. **[Conceptual]** The coefficient of $x^4$ in the expansion of $\left(2x - \frac{1}{x}\right)^8$ is:
a) $1792$
b) $-1792$
c) $896$
d) $448$

4. **[Conceptual]** The term independent of $x$ in the expansion of $\left(x^2 + \frac{1}{x}\right)^9$ is:
a) $36$
b) $84$
c) $126$
d) $9$

5. **[Conceptual]** In the expansion of $(x + y)^{10}$, the 4th term from the end is the same as which term from the beginning?
a) 6th term
b) 7th term
c) 8th term
d) 9th term

6. **[Conceptual]** The constant term in the expansion of $\left(x^2 + \frac{1}{x^2}\right)^7$ is:
a) $35$
b) $21$
c) $7$
d) $0$ (no such term exists)

7. **[Conceptual]** The coefficient of $x^5$ in the expansion of $(1 + x)(1 - x)^6$ is:
a) $-9$
b) $9$
c) $21$
d) $-21$

8. **[Conceptual]** The total number of rational terms in the expansion of $(2^{1/2} + 3^{1/3})^{12}$ is:
a) $3$
b) $4$
c) $5$
d) $2$

9. **[Conceptual]** The coefficient of $x^3$ in the expansion of $(1 + 2x)^4 (1 - x)^3$ is:
a) $17$
b) $31$
c) $-17$
d) $-31$

10. **[Conceptual]** If the coefficients of the $(r + 1)$-th and $(r + 5)$-th terms in the expansion of $(1 + x)^{16}$ are equal, then the value of $r$ is:
a) $5$
b) $6$
c) $7$
d) $8$

11. **[JEE Main 2025 Apr]** The number of integral terms in the expansion of $\left(5^{1/2} + 7^{1/8}\right)^{1016}$ is:
a) $127$
b) $130$
c) $129$
d) $128$

12. **[JEE Main 2025 Jan]** Suppose $A$ and $B$ are the coefficients of the 30th and 12th terms respectively in the binomial expansion of $(1 + x)^{2n-1}$. If $2A = 5B$, then $n$ is equal to:
a) $22$
b) $20$
c) $21$
d) $19$

13. **[JEE Main 2024 Apr — 08 Apr Shift 2]** If the term independent of $x$ in the expansion of $\left(\sqrt{a}x^2 + \frac{1}{2x^3}\right)^{10}$ is $105$, then $a^2$ is equal to:
a) $2$
b) $4$
c) $6$
d) $9$

14. **[JEE Main 2023 Apr — 06 Apr Shift 1]** If the ratio of the fifth term from the beginning to the fifth term from the end in the expansion of $\left(\sqrt[4]{2} + \frac{1}{\sqrt[4]{3}}\right)^n$ is $\sqrt{6} : 1$, then the third term from the beginning is:
a) $30\sqrt{2}$
b) $30\sqrt{3}$
c) $60\sqrt{2}$
d) $60\sqrt{3}$

15. **[JEE Main 2021 Mar — 17 Mar Shift 1]** If the fourth term in the expansion of $\left(x + x^{\log_2 x}\right)^7$ is $4480$, then the value of $x$, where $x \in \mathbb{N}$, is equal to:
a) $2$
b) $4$
c) $3$
d) $1$

### Answer Key (Topic 5.2)

1. b
2. c
3. a
4. b
5. c
6. d
7. b
8. a
9. c
10. b
11. d
12. c
13. b
14. d
15. a

### Step-by-Step Solutions (Topic 5.2)

1. **b:** By definition, $T_{r+1} = {}^nC_r a^{n-r} b^r$ for $r = 0, 1, \dots, n$.
2. **c:** Take $r = 3$: $T_4 = {}^6C_3 x^{6-3} (2y)^3 = 20 \cdot x^3 \cdot 8y^3 = 160x^3y^3$.
3. **a:** $T_{r+1} = {}^8C_r (2x)^{8-r} (-x^{-1})^r = (-1)^r \, {}^8C_r \, 2^{8-r} x^{8-2r}$. Set $8 - 2r = 4 \implies r = 2$. Coefficient $= (-1)^2 \, {}^8C_2 \cdot 2^6 = 28 \times 64 = 1792$.
4. **b:** $T_{r+1} = {}^9C_r (x^2)^{9-r} (x^{-1})^r = {}^9C_r x^{18-3r}$. Set $18 - 3r = 0 \implies r = 6$. Term $= {}^9C_6 = {}^9C_3 = \frac{9 \times 8 \times 7}{6} = 84$.
5. **c:** The $k$-th term from the end is the $(n - k + 2)$-th term from the beginning: $10 - 4 + 2 = 8$th term.
6. **d:** $T_{r+1} = {}^7C_r x^{14-4r}$. Setting $14 - 4r = 0$ gives $r = 3.5$, which is NOT an integer! So no constant term exists (coefficient is $0$).
7. **b:** Multiply $(1 + x)$ by $(1 - x)^6$: coefficient of $x^5$ is $[x^5](1 - x)^6 + [x^4](1 - x)^6 = (-1)^5 \, {}^6C_5 + (-1)^4 \, {}^6C_4 = -6 + 15 = 9$.
8. **a:** $T_{r+1} = {}^{12}C_r \, 2^{(12-r)/2} \, 3^{r/3}$. We need $2 \mid (12 - r)$ (so $r$ is even) AND $3 \mid r$. Thus $6 \mid r$, giving $r \in \{0, 6, 12\}$: exactly $3$ rational terms.
9. **c:** Expand both small brackets up to $x^3$:
   $(1 + 2x)^4 = 1 + 8x + 24x^2 + 32x^3 + \dots$, and $(1 - x)^3 = 1 - 3x + 3x^2 - x^3$.
   Pick pairs whose powers sum to $3$: $1(-1) + 8(3) + 24(-3) + 32(1) = -1 + 24 - 72 + 32 = -17$.
10. **b:** Coefficients are ${}^{16}C_r$ and ${}^{16}C_{r+4}$. Since $r \neq r + 4$, symmetry gives $r + (r + 4) = 16 \implies 2r = 12 \implies r = 6$.
11. **d:** $T_{r+1} = {}^{1016}C_r \, 5^{(1016-r)/2} \, 7^{r/8}$. Since $5$ and $7$ are primes, we need $8 \mid r$ and $2 \mid (1016 - r)$. Any multiple of $8$ is even, and $1016$ is even, so $r = 0, 8, 16, \dots, 1016$ all work! Count $= \frac{1016}{8} + 1 = 127 + 1 = 128$.
12. **c:** Here $A = {}^{2n-1}C_{29}$ and $B = {}^{2n-1}C_{11}$. Given $2\,{}^{2n-1}C_{29} = 5\,{}^{2n-1}C_{11}$. Check symmetry: if $29$ is replaced by $(2n - 1) - 29 = 2n - 30$, notice option $n = 21$ gives $2n - 1 = 41$, so $A = {}^{41}C_{29} = {}^{41}C_{12}$ and $B = {}^{41}C_{11}$. Ratio $\frac{A}{B} = \frac{{}^{41}C_{12}}{{}^{41}C_{11}} = \frac{41 - 11}{12} = \frac{30}{12} = \frac{5}{2} \implies 2A = 5B$! Algebraically, $\frac{n(n-1)\cdots}{}$ cancels directly; checking the ratio $\frac{{}^{2n-1}C_{12}}{{}^{2n-1}C_{11}} = \frac{2n - 12}{12} = \frac{5}{2}$ gives $2n - 12 = 30 \implies n = 21$.
13. **b:** $T_{r+1} = {}^{10}C_r (\sqrt{a}x^2)^{10-r} (2^{-1}x^{-3})^r = {}^{10}C_r a^{(10-r)/2} 2^{-r} x^{20-5r}$. Set $20 - 5r = 0 \implies r = 4$. Thus ${}^{10}C_4 a^3 \cdot \frac{1}{16} = 105 \implies \frac{210}{16} a^3 = 105 \implies a^3 = 8 \implies a = 2 \implies a^2 = 4$.
14. **d:** $T_5 = {}^nC_4 (2^{1/4})^{n-4} (3^{-1/4})^4$. The 5th term from the end is the 5th term from the start of $(3^{-1/4} + 2^{1/4})^n$: $T'_5 = {}^nC_4 (3^{-1/4})^{n-4} (2^{1/4})^4$.
    Ratio: $\frac{T_5}{T'_5} = 2^{(n-8)/4} \cdot 3^{(n-8)/4} = 6^{(n-8)/4} = 6^{1/2} \implies \frac{n - 8}{4} = \frac{1}{2} \implies n = 10$.
    Third term from beginning ($r = 2$): $T_3 = {}^{10}C_2 (2^{1/4})^8 (3^{-1/4})^2 = 45 \times 4 \times \frac{1}{\sqrt{3}} = \frac{180}{\sqrt{3}} = 60\sqrt{3}$.
15. **a:** Fourth term ($r = 3$): $T_4 = {}^7C_3 x^4 (x^{\log_2 x})^3 = 35 x^{4 + 3\log_2 x} = 4480$. Divide by $35$: $x^{4 + 3\log_2 x} = 128 = 2^7$.
    Take $\log_2$ of both sides and put $t = \log_2 x$: $(4 + 3t)t = 7 \implies 3t^2 + 4t - 7 = 0 \implies (3t + 7)(t - 1) = 0$. Since $x \in \mathbb{N}$, $t = 1 \implies x = 2^1 = 2$.

---
## Topic 5.3: Middle Term(s) & Numerically Greatest Term (Simple Applications)

### Full Detailed Explanation

#### Everyday Intuition
Look at any row of Pascal's triangle—for example, row $n = 6$: $1, 6, 15, \mathbf{20}, 15, 6, 1$. The numbers climb up smoothly to a single peak in the middle, and then mirror back down symmetrically! On the other hand, row $n = 5$ is $1, 5, \mathbf{10}, \mathbf{10}, 5, 1$: because there are $6$ terms (an even count), there is no single middle seat, so **two middle terms** share the highest peak.

Now what happens when you expand $(3 - 5x)^{15}$ and plug in a number like $x = \frac{1}{5}$? Now the **values** of $a$ and $b$ are unequal, so the peak **slides left or right** away from the middle! The term with the **largest absolute value** (ignoring the $\pm$ sign) is called the **numerically greatest term**. Think of climbing a hill one step at a time: keep walking right as long as the next term is at least as big as the current one ($\frac{|T_{r+1}|}{|T_r|} \ge 1$)!

#### Step-by-Step Concept Mechanism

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

1. **Middle Term(s) of $(a + b)^n$:**
   Since there are $n + 1$ terms in total:
   - **Case 1 ($n$ is even):** $n + 1$ is odd, so there is **exactly one** middle term:
     $$\text{Middle term} = T_{\frac{n}{2} + 1} = {}^nC_{n/2} \, a^{n/2} \, b^{n/2}$$
     *(Example: for $n = 6$, it is $T_{3+1} = T_4 = {}^6C_3 a^3 b^3$.)*
   - **Case 2 ($n$ is odd):** $n + 1$ is even, so there are **two** middle terms:
     $$\text{Middle terms} = T_{\frac{n+1}{2}} \quad \text{and} \quad T_{\frac{n+3}{2}}$$
     Their binomial coefficients are equal: ${}^nC_{(n-1)/2} = {}^nC_{(n+1)/2}$. *(Example: for $n = 5$, they are $T_3$ and $T_4$.)*

2. **Greatest Binomial Coefficient (in $(1 + x)^n$):**
   The middle term(s) always carry the largest binomial coefficient:
   - If $n$ is **even**: unique greatest binomial coefficient $= {}^nC_{n/2}$.
   - If $n$ is **odd**: two equal greatest binomial coefficients $= {}^nC_{(n-1)/2} = {}^nC_{(n+1)/2}$.

3. **Numerically Greatest Term (How the Formula Works—Zero Memorizing!):**
   In $(a + b)^n$ (for fixed non-zero numerical values of $a, b$), ignore signs by taking absolute values $|T_{r+1}|$. Compute the step ratio:
   $$\frac{|T_{r+1}|}{|T_r|} = \frac{{}^nC_r \, |a|^{n-r} |b|^r}{{}^nC_{r-1} \, |a|^{n-r+1} |b|^{r-1}} = \left(\frac{n - r + 1}{r}\right) \frac{|b|}{|a|}$$
   The term grows as long as $\frac{|T_{r+1}|}{|T_r|} \ge 1$:
   $$(n - r + 1)|b| \ge r|a| \implies (n + 1)|b| \ge r(|a| + |b|) \implies r \le \frac{(n + 1)|b|}{|a| + |b|} = m$$
   - If **$m$ is NOT an integer**: the largest integer $r \le m$ is $\lfloor m \rfloor$ (greatest integer $\le m$), so the **unique numerically greatest term is $T_{\lfloor m \rfloor + 1}$**.
   - If **$m$ IS an integer**: for $r = m$, $\frac{|T_{m+1}|}{|T_m|} = 1$, meaning **$|T_m| = |T_{m+1}|$**—both $T_m$ and $T_{m+1}$ tie as the numerically greatest terms!

4. **Three Consecutive Binomial Coefficients in AP or Ratio (Classic JEE Main Topic!):**
   When a question gives three consecutive coefficients ${}^nC_{r-1}, {}^nC_r, {}^nC_{r+1}$ in $(1 + x)^n$:
   - **Given a Ratio $p : q : s$:** Never expand factorials! Just use the consecutive ratio formula twice:
     $$\frac{n - r + 1}{r} = \frac{q}{p} \qquad \text{and} \qquad \frac{n - r}{r + 1} = \frac{s}{q}$$
     This gives two simple linear equations in $n$ and $r$!
   - **Given in Arithmetic Progression (AP):** $2\,{}^nC_r = {}^nC_{r-1} + {}^nC_{r+1}$. Divide both sides by ${}^nC_r$:
     $$2 = \frac{r}{n - r + 1} + \frac{n - r}{r + 1}$$
     Cross-multiplying yields the famous golden quadratic:
     $$(n - 2r)^2 = n + 2$$
     (Check: for ${}^nC_4, {}^nC_5, {}^nC_6$ in AP, the middle index is $r = 5$, so $(n - 10)^2 = n + 2 \implies n^2 - 21n + 98 = 0 \implies n = 7$ or $14$! Instant!)
   - **Can three consecutive binomial coefficients ever be in GP?**
     NO! If $({}^nC_r)^2 = {}^nC_{r-1} \cdot {}^nC_{r+1}$, then $\frac{n - r + 1}{r} = \frac{n - r}{r + 1} \implies (n - r + 1)(r + 1) = r(n - r) \implies n + 1 = 0$, impossible for $n \in \mathbb{N}$!

#### Formulas, Symbols & Conditions
- Middle term for **even** $n \in \mathbb{N}$: $T_{\frac{n}{2} + 1}$.
- Middle terms for **odd** $n \in \mathbb{N}$: $T_{\frac{n+1}{2}}$ and $T_{\frac{n+3}{2}}$.
- Greatest term index threshold in $(a + b)^n$ ($a, b \neq 0$):
$$m = \frac{(n + 1)|b|}{|a| + |b|} = \frac{n + 1}{1 + \left|\frac{a}{b}\right|}$$
- If $m \notin \mathbb{Z}$, numerically greatest term is $T_{\lfloor m \rfloor + 1}$.
- If $m \in \mathbb{Z}$, numerically greatest terms are $T_m$ and $T_{m+1}$ (with $|T_m| = |T_{m+1}|$).
- AP condition for ${}^nC_{r-1}, {}^nC_r, {}^nC_{r+1}$ ($1 \le r \le n - 1$):
$$(n - 2r)^2 = n + 2$$
- Note: "AP of coefficients of 5th, 6th, 7th terms" means ${}^nC_4, {}^nC_5, {}^nC_6$ (so middle $r = 5$, NOT $6$!).

#### Common Mistakes & Traps
- **Trap 1 (Putting $r = \lfloor m \rfloor$ as term number instead of $r + 1$):** Remember $r$ is the index in $T_{r+1}$! If $m = 4.67$, $\lfloor m \rfloor = 4$, so the greatest term is **$T_5$**, NOT $T_4$!
- **Trap 2 (Forgetting absolute value signs):** For $(3 - 5x)^{15}$, do NOT plug $b = -5x$; always take $|a|$ and $|b|$ when computing $m$. Also remember the *term* itself keeps its $\pm$ sign if asked explicitly (not just its magnitude).
- **Trap 3 (Using the middle binomial coefficient for the greatest term):** In $(1 + 3x)^{10}$ at $x = 1$, the middle term is $T_6 = 252 \cdot 3^5$, which is NOT the greatest term—the greatest term is $T_9$! Middle term = greatest *binomial* coefficient; numerically greatest term includes the actual powers of $a$ and $b$.
- **Trap 4 (Mixing up $r$ in $(n - 2r)^2 = n + 2$):** In this formula, $r$ is the **lower index of the MIDDLE coefficient** ${}^nC_r$. For $x^4, x^5, x^6$, $r = 5$. For 5th, 6th, 7th terms, the coefficients are ${}^nC_4, {}^nC_5, {}^nC_6$, so again $r = 5$!
- **Trap 5 (Forgetting Pascal's rule for $n$ odd):** Remember ${}^{2k-1}C_{k-1} + {}^{2k-1}C_k = {}^{2k}C_k$ immediately simplifies the sum of the two middle coefficients!

#### JEE Main Speed Shortcuts
- **AP shortcut $(n - 2r)^2 = n + 2$:** Saves $60$–$90$ seconds on every JEE AP-of-binomial-coefficients problem! Just remember to verify $n \ge r + 1$ (both roots might be valid, or one might fail a condition like $n \neq 10$).
- **Re-check $m$ directly with ratio:** If you fear forgetting whether $T_m$ or $T_{m+1}$ wins, write $(1 + y)^n$ where $y = |b/a|$: for $y = 1$, $m = \frac{n+1}{2}$ matches the middle term formula! That sanity check guarantees you never flip $|a|$ and $|b|$.
- **No-GP rule:** Memorize instantly that **zero** values of $r$ put three consecutive binomial coefficients ${}^nC_{r-1}, {}^nC_r, {}^nC_{r+1}$ in GP (useful in multi-part JEE questions like Jan 2025!).

---

### Solved Examples (Topic 5.3)

#### Example 1 (Basic Foundation)
**Question:** Find the middle term in the expansion of $\left(2x^2 - \frac{1}{x}\right)^8$.
**Solution:**
- Step 1: Here $n = 8$ (even), so there is exactly one middle term: $T_{\frac{8}{2} + 1} = T_5$ (use $r = 4$).
- Step 2: Apply $T_{r+1} = {}^nC_r a^{n-r} b^r$:
  $$T_5 = {}^8C_4 (2x^2)^4 \left(-\frac{1}{x}\right)^4$$
- Step 3: Evaluate ${}^8C_4 = \frac{8 \times 7 \times 6 \times 5}{24} = 70$, $(2x^2)^4 = 16x^8$, and $(-1/x)^4 = x^{-4}$.
- Step 4: Combine: $T_5 = 70 \times 16 \times x^{8-4} = 1120x^4$.

#### Example 2 (Basic Foundation)
**Question:** Find the two middle terms in the expansion of $\left(x + \frac{1}{2}\right)^7$.
**Solution:**
- Step 1: Here $n = 7$ (odd), so the two middle terms are $T_{\frac{7+1}{2}} = T_4$ ($r = 3$) and $T_{\frac{7+3}{2}} = T_5$ ($r = 4$).
- Step 2: Compute $T_4$: ${}^7C_3 x^4 \left(\frac{1}{2}\right)^3 = 35 \cdot \frac{x^4}{8} = \frac{35}{8}x^4$.
- Step 3: Compute $T_5$: ${}^7C_4 x^3 \left(\frac{1}{2}\right)^4 = 35 \cdot \frac{x^3}{16} = \frac{35}{16}x^3$.

#### Example 3 (Application)
**Question:** Find the numerically greatest term in the expansion of $(2 + 3x)^9$ when $x = \frac{3}{2}$.
**Solution:**
- Step 1: Plug in $x = \frac{3}{2}$: $|a| = 2$ and $|b| = 3 \times \frac{3}{2} = \frac{9}{2}$.
- Step 2: Compute $m$:
  $$m = \frac{(n + 1)|b|}{|a| + |b|} = \frac{10 \times \frac{9}{2}}{2 + \frac{9}{2}} = \frac{45}{\frac{13}{2}} = \frac{90}{13} \approx 6.92$$
- Step 3: Since $m$ is NOT an integer, $\lfloor m \rfloor = 6$, so the unique numerically greatest term is $T_{6+1} = T_7$.
- Step 4: Compute $T_7$: ${}^9C_6 \cdot 2^3 \cdot \left(\frac{9}{2}\right)^6 = 84 \cdot 2^3 \cdot \frac{3^{12}}{2^6} = 84 \cdot \frac{3^{12}}{8} = \frac{21 \cdot 3^{12}}{2} = \frac{7 \cdot 3^{13}}{2}$.

#### Example 4 (Application)
**Question:** Find the numerically greatest term(s) and their absolute value in $(3 - 5x)^{15}$ when $x = \frac{1}{5}$.
**Solution:**
- Step 1: Evaluate $|a| = 3$ and $|b| = |-5 \times \frac{1}{5}| = 1$.
- Step 2: Compute $m = \frac{(15 + 1)(1)}{3 + 1} = \frac{16}{4} = 4$, which is an **exact integer**!
- Step 3: Therefore, **both $T_4$ and $T_5$** tie for the greatest numerical magnitude!
- Step 4: Check:
  - $T_4 = {}^{15}C_3 (3)^{12} (-1)^3 = -455 \cdot 3^{12} \implies |T_4| = 455 \cdot 3^{12}$.
  - $T_5 = {}^{15}C_4 (3)^{11} (-1)^4 = 1365 \cdot 3^{11} = 455 \cdot 3^{12} \implies |T_5| = 455 \cdot 3^{12}$.
- Both have exact equal magnitude $455 \cdot 3^{12}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** If the coefficients of three consecutive terms in the expansion of $(1 + x)^n$ are in the ratio $1 : 7 : 42$, find the value of $n$ and the greatest binomial coefficient in the expansion.
**Solution:**
- Step 1: Let the three consecutive coefficients be ${}^nC_{r-1}, {}^nC_r, {}^nC_{r+1}$.
- Step 2: First ratio: $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r} = \frac{7}{1} \implies n - 8r + 1 = 0 \implies n = 8r - 1$.
- Step 3: Second ratio: $\frac{{}^nC_{r+1}}{{}^nC_r} = \frac{n - r}{r + 1} = \frac{42}{7} = 6 \implies n - r = 6r + 6 \implies n = 7r + 6$.
- Step 4: Equate the two expressions for $n$: $8r - 1 = 7r + 6 \implies r = 7$.
- Step 5: Substitute back: $n = 8(7) - 1 = 55$.
- Step 6: Since $n = 55$ is odd, the greatest binomial coefficients are the two equal middle ones: ${}^{55}C_{27} = {}^{55}C_{28}$.

---

### Try These (Topic 5.3)

1. **[Conceptual]** Which term is the unique middle term in the expansion of $(x + y)^{12}$?
a) 6th term
b) 7th term
c) 8th term
d) 12th term

2. **[Conceptual]** The two middle terms in the expansion of $(2x - 3y)^{11}$ are:
a) 5th and 6th terms
b) 7th and 8th terms
c) 6th and 7th terms
d) 5th and 7th terms

3. **[Conceptual]** The coefficient of the middle term in the expansion of $(1 + x)^8$ is:
a) $28$
b) $56$
c) $64$
d) $70$

4. **[Conceptual]** The middle term in the expansion of $\left(x - \frac{1}{x}\right)^6$ is:
a) $-20$
b) $20$
c) $-15$
d) $15$

5. **[Conceptual]** The greatest binomial coefficient in the expansion of $(1 + x)^{15}$ is:
a) ${}^{15}C_6$
b) ${}^{15}C_7$
c) ${}^{15}C_5$
d) ${}^{15}C_9$

6. **[Conceptual]** In the expansion of $(1 + x)^6$, when $x = 2$, the numerically greatest term is:
a) $T_3$
b) $T_4$
c) $T_5$
d) $T_6$

7. **[Conceptual]** In the expansion of $(2 + 3x)^9$, when $x = \frac{1}{3}$, the numerically greatest term is:
a) $T_3$
b) $T_4$
c) $T_5$
d) $T_6$

8. **[Conceptual]** When finding the numerically greatest term of $(1 + y)^n$ via $m = \frac{(n + 1)|y|}{1 + |y|}$, if $m$ turns out to be an **exact integer**, then:
a) $T_m$ and $T_{m+1}$ have equal greatest numerical value
b) $T_m$ alone is the greatest term
c) $T_{m+1}$ alone is the greatest term
d) $T_{m-1}$ and $T_m$ have equal greatest numerical value

9. **[Conceptual]** The middle term of $\left(x + \frac{1}{x}\right)^{2n}$ ($n \in \mathbb{N}$) is always:
a) Proportional to $x^n$
b) Proportional to $x^{-n}$
c) Equal to $0$
d) Independent of $x$

10. **[Conceptual]** The ratio of the coefficient of the middle term in $(1 + x)^{20}$ to the sum of the coefficients of the two middle terms in $(1 + x)^{19}$ is:
a) $1$
b) $2$
c) $\frac{1}{2}$
d) $20$

11. **[JEE Main 2025 Jan]** For some $n \neq 10$, let the coefficients of the 5th, 6th, and 7th terms in the binomial expansion of $(1 + x)^{n+4}$ be in A.P. Then the largest coefficient in the expansion of $(1 + x)^{n+4}$ is:
a) $20$
b) $10$
c) $35$
d) $70$

12. **[JEE Main 2024 Apr — 04 Apr Shift 2]** If the coefficients of $x^4, x^5,$ and $x^6$ in the expansion of $(1 + x)^n$ are in arithmetic progression, then the maximum value of $n$ is:
a) $7$
b) $21$
c) $28$
d) $14$

13. **[JEE Main 2023 Apr — 08 Apr Shift 1]** If the coefficients of three consecutive terms in the expansion of $(1 + x)^n$ are in the ratio $1 : 5 : 20$, then the coefficient of the fourth term is:
a) $2436$
b) $5481$
c) $1827$
d) $3654$

14. **[JEE Main 2023 Apr — 11 Apr Shift 2]** The sum of the coefficients of three consecutive terms in the binomial expansion of $(1 + x)^{n+2}$, which are in the ratio $1 : 3 : 5$, is equal to:
a) $92$
b) $63$
c) $41$
d) $25$

15. **[JEE Main 2021 Jul — 25 Jul Shift 2]** If the greatest value of the term independent of $x$ in the expansion of $\left(x\sin\alpha + \frac{a\cos\alpha}{x}\right)^{10}$ is $\frac{10!}{(5!)^2}$, then a positive value of $a$ is equal to:
a) $1$
b) $3$
c) $\frac{1}{2}$
d) $2$

### Answer Key (Topic 5.3)

1. b
2. c
3. d
4. a
5. b
6. c
7. b
8. a
9. d
10. a
11. c
12. d
13. d
14. b
15. d

### Step-by-Step Solutions (Topic 5.3)

1. **b:** Since $n = 12$ is even, there is one middle term at position $\frac{12}{2} + 1 = 7$, i.e., the 7th term.
2. **c:** Since $n = 11$ is odd, the two middle terms are at positions $\frac{11+1}{2} = 6$ and $\frac{11+3}{2} = 7$.
3. **d:** Middle term is $T_5$ ($r = 4$). Coefficient $= {}^8C_4 = \frac{8 \times 7 \times 6 \times 5}{24} = 70$.
4. **a:** $n = 6$ is even, so middle term is $T_4$ ($r = 3$): ${}^6C_3 x^3 \left(-\frac{1}{x}\right)^3 = 20(-1) = -20$.
5. **b:** Since $n = 15$ is odd, the maximum binomial coefficients are ${}^{15}C_7 = {}^{15}C_8$. Among the given choices, ${}^{15}C_7$ is greatest.
6. **c:** Here $a = 1$, $b = 2$, $n = 6$: $m = \frac{(6 + 1)(2)}{1 + 2} = \frac{14}{3} \approx 4.67$. Thus $\lfloor m \rfloor = 4$, giving $T_5$ ($= {}^6C_4 \cdot 2^4 = 240$).
7. **b:** At $x = \frac{1}{3}$, $|a| = 2$ and $|b| = 3 \cdot \frac{1}{3} = 1$. Compute $m = \frac{(9 + 1)(1)}{2 + 1} = \frac{10}{3} \approx 3.33$. Thus $\lfloor m \rfloor = 3$, giving $T_4$ ($= {}^9C_3 \cdot 2^6 = 5376$).
8. **a:** When $m$ is an integer, $\frac{|T_{m+1}|}{|T_m|} = \frac{(n - m + 1)|y|}{m} = 1$, so $|T_m| = |T_{m+1}|$, and both tie as numerically greatest.
9. **d:** Since $2n$ is even, middle term is $T_{n+1} = {}^{2n}C_n x^n (x^{-1})^n = {}^{2n}C_n x^0 = {}^{2n}C_n$, which is independent of $x$.
10. **a:** Middle coeff of $(1 + x)^{20}$ is ${}^{20}C_{10}$. Sum of the two middle coeffs of $(1 + x)^{19}$ is ${}^{19}C_9 + {}^{19}C_{10} = {}^{20}C_{10}$ (Pascal's identity). Ratio $= 1$.
11. **c:** Let $M = n + 4$. The 5th, 6th, 7th terms have coefficients ${}^MC_4, {}^MC_5, {}^MC_6$ (middle index $r = 5$). By the AP identity $(M - 2r)^2 = M + 2$:
    $$(M - 10)^2 = M + 2 \implies M^2 - 21M + 98 = 0 \implies (M - 7)(M - 14) = 0$$
    So $M = 7$ or $M = 14$. Since $n \neq 10 \implies M \neq 14$, we must take $M = 7$. Largest coefficient in $(1 + x)^7$ is ${}^7C_3 = {}^7C_4 = \frac{7 \times 6 \times 5}{6} = 35$.
12. **d:** Coefficients of $x^4, x^5, x^6$ are ${}^nC_4, {}^nC_5, {}^nC_6$ (middle index $r = 5$). Applying $(n - 10)^2 = n + 2$ gives $n^2 - 21n + 98 = 0 \implies (n - 7)(n - 14) = 0$. The maximum value of $n$ is $14$.
13. **d:** Let the consecutive coefficients be ${}^nC_{r-1}, {}^nC_r, {}^nC_{r+1}$ in ratio $1 : 5 : 20$:
    - $\frac{n - r + 1}{r} = 5 \implies n = 6r - 1$.
    - $\frac{n - r}{r + 1} = \frac{20}{5} = 4 \implies n = 5r + 4$.
    Equating: $6r - 1 = 5r + 4 \implies r = 5$ and $n = 29$.
    Coefficient of the **fourth term** ($T_4$, so index is $3$): ${}^{29}C_3 = \frac{29 \times 28 \times 27}{6} = 29 \times 14 \times 9 = 3654$.
14. **b:** Let $M = n + 2$. Ratios $1 : 3 : 5$ give:
    - $\frac{M - r + 1}{r} = 3 \implies M = 4r - 1$.
    - $\frac{M - r}{r + 1} = \frac{5}{3} \implies 3M - 3r = 5r + 5 \implies 3M = 8r + 5$.
    Substitute $M = 4r - 1$: $12r - 3 = 8r + 5 \implies 4r = 8 \implies r = 2$, and $M = 7$.
    The three coefficients are ${}^7C_1, {}^7C_2, {}^7C_3 = 7, 21, 35$. Their sum is $7 + 21 + 35 = 63$.
15. **d:** $T_{r+1} = {}^{10}C_r (x\sin\alpha)^{10-r} (a\cos\alpha \cdot x^{-1})^r$. For independence from $x$: $10 - 2r = 0 \implies r = 5$.
    Thus $T_6 = {}^{10}C_5 a^5 (\sin\alpha\cos\alpha)^5 = \frac{10!}{(5!)^2} \left(\frac{a}{2}\right)^5 (\sin 2\alpha)^5$.
    Since the maximum value of $\sin 2\alpha$ is $1$, the greatest value is $\frac{10!}{(5!)^2} \left(\frac{a}{2}\right)^5 = \frac{10!}{(5!)^2} \implies \left(\frac{a}{2}\right)^5 = 1 \implies a = 2$.

---
## Topic 5.4: Divisibility, Remainder Problems & Last Digits via Binomial Theorem

### Full Detailed Explanation

#### Everyday Intuition
Suppose someone asks you for the remainder when $8^{100}$ is divided by $7$. Nobody can calculate an integer with $91$ digits by hand! Instead, notice that **$8$ is just $1$ more than a multiple of $7$**: $8 = 7 + 1$. When you expand $(7 + 1)^{100}$ using the Binomial Theorem, **every single term** contains a power of $7$—except the very last term, $1^{100} = 1$! So the whole gigantic number is just $(\text{multiple of } 7) + 1$, and the remainder drops out in **one second**: $1$!

That same trick unlocks **three** classic JEE Main question types:
1. Finding the **remainder** when $A^n$ is divided by $d$ (rewrite a power of $A$ as $kd \pm 1$, or $kd \pm r$).
2. Finding the **last two digits** of $A^n$ (which is literally just the remainder when divided by **$100$**!).
3. Finding whether the **integral part** of $(a + \sqrt{b})^n$ is odd or even (add or subtract its conjugate $(a - \sqrt{b})^n$ to wipe out all square roots!).

#### Step-by-Step Concept Mechanism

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

1. **The Core Remainder Method (Step by Step):**
   To find the remainder when $A^n$ is divided by $d$:
   - First, try to group a small power $A^p$ that sits **just $1$ above or $1$ below** a multiple of $d$ (i.e., $A^p = kd \pm 1$).
   - Write $n = pq + s$ ($0 \le s < p$), so $A^n = A^s \cdot (A^p)^q = A^s (kd \pm 1)^q$.
   - Expand $(kd \pm 1)^q$: every term except $(\pm 1)^q$ has at least one factor of $kd$ (hence divisible by $d$).
   - So $A^n = d\lambda + A^s (\pm 1)^q$.
   - **Golden Rule for Remainder:** A valid remainder $R$ when dividing by $d$ must ALWAYS satisfy **$0 \le R < d$**. If you get a negative number like $-5$, keep adding $d$ until it enters $[0, d)$. If you get a number $\ge d$, divide it by $d$ and take the leftover!

2. **Divisibility Proofs Using Binomial Expansion:**
   - **Type A (Expand $(1 + m)^n$):** Example: prove $6^n - 5n - 1$ is divisible by $25$ for all $n \in \mathbb{N}$:
     $$6^n - 5n - 1 = (1 + 5)^n - 5n - 1 = \left[1 + 5n + {}^nC_2 5^2 + {}^nC_3 5^3 + \dots\right] - 5n - 1 = 25\lambda$$
     Notice $1$ and $5n$ cancel completely, leaving $5^2 = 25$ common in every remaining term!
   - **Type B ($a^n - b^n$ and $a^n + b^n$ Factors):**
     - $a^n - b^n$ is **ALWAYS divisible by $(a - b)$** for every positive integer $n$.
     - $a^n - b^n$ is **also divisible by $(a + b)$** when **$n$ is even**.
     - $a^n + b^n$ is **divisible by $(a + b)$** when **$n$ is odd**.
     *(Proof: write $a^n = ((a - b) + b)^n = (a - b)\lambda + b^n \implies a^n - b^n = (a - b)\lambda$!)*

3. **Finding the Last Two (or Three) Digits:**
   - The last two digits of an integer are simply its remainder when divided by **$100$**!
   - If the base ends in **$1$** (e.g., $(31)^{47} = (30 + 1)^{47}$): every term with $(30)^2 = 900$ or higher ends in `00`! So only the last two terms survive:
     $$(10k + 1)^n = 100\lambda + 10kn + 1$$
     Wait—**units digit** is $1$, and **tens digit** is simply the units digit of $k \times n$! (Check $31^{47}$: $k = 3, n = 47 \implies 3 \times 47 = 141 \implies$ tens digit $1$, last two digits `11`!)
   - If the base ends in **$9$** (e.g., $19^{19} = (20 - 1)^{19}$): since $20^2 = 400$ is divisible by $100$, only the last two terms survive: $100\lambda + {}^{19}C_{18}(20)(-1)^{18} + (-1)^{19} = 100\lambda + 380 - 1 = 100\lambda + 379 \implies$ last two digits `79`!
   - If the base ends in **$3, 7$**, first raise to power $2$ or $4$ so it ends in **$1$** or **$9$**: e.g., $3^4 = 81$, $7^2 = 49$, $7^4 = 2401$! (Even faster: $7^4 = 2401 \equiv 1 \pmod{100}$!)

4. **Integral Part ($I$) and Fractional Part ($f$) of $(a + \sqrt{b})^n$:**
   Suppose $R = (a + \sqrt{b})^n = I + f$, where $I$ is an integer, $0 \le f < 1$, and $a^2 - b = 1$ (e.g., $7 + 4\sqrt{3}$, since $7^2 - (4\sqrt{3})^2 = 49 - 48 = 1$).
   - Define the conjugate $F = (a - \sqrt{b})^n$. Notice $a - \sqrt{b} = \frac{1}{a + \sqrt{b}}$, so **$0 < F < 1$**!
   - Add them: $R + F = (a + \sqrt{b})^n + (a - \sqrt{b})^n = 2\left[{}^nC_0 a^n + {}^nC_2 a^{n-2} b + \dots\right]$, which is ALWAYS an **even integer**!
   - Thus $I + (f + F) = \text{even integer}$. Because $0 < f < 1$ and $0 < F < 1$, we get $0 < f + F < 2$. The ONLY integer strictly between $0$ and $2$ is **$1$**!
   - So **$f + F = 1$**, and **$I = (\text{even integer}) - 1 =$ ALWAYS ODD**!

#### Formulas, Symbols & Conditions
- Remainder identity ($m, n \in \mathbb{N}$):
$$(km + 1)^n = m\lambda + 1 \implies \text{Remainder} = 1$$
$$(km - 1)^n = m\lambda + (-1)^n \implies \text{Remainder} = \begin{cases} 1 & (n \text{ even}) \\ m - 1 & (n \text{ odd}) \end{cases}$$
- Exact polynomial divisibility ($n \in \mathbb{N}$):
  - $(a - b) \mid (a^n - b^n)$ for ALL $n \in \mathbb{N}$.
  - $(a + b) \mid (a^n + b^n)$ for ALL **odd** $n \in \mathbb{N}$.
  - $(a + b) \mid (a^n - b^n)$ for ALL **even** $n \in \mathbb{N}$.
- Last two digits of $(10k + 1)^n$ ($k, n \in \mathbb{N}$):
  - Units digit $= 1$, tens digit $=$ units digit of $kn$.
- Conjugate trick for $R = (a + \sqrt{b})^n = I + f$ when $0 < a - \sqrt{b} < 1$ (e.g., $a^2 - b = 1$):
$$f + F = 1, \qquad I \text{ is an odd integer}, \qquad R \cdot F = (a^2 - b)^n = 1$$
  *(So $(I + f)(1 - f) = 1$ whenever $a^2 - b = 1$!)*

#### Common Mistakes & Traps
- **Trap 1 (Reporting a negative remainder):** Writing "the remainder when $6^{25}$ is divided by $7$ is $-1$" is WRONG! Remainders are non-negative integers in $\{0, 1, \dots, d - 1\}$. Convert $-1 \to -1 + 7 = 6$.
- **Trap 2 (Writing $a^n + b^n$ is divisible by $a + b$ for even $n$):** FALSE! Test $n = 2$: $a^2 + b^2$ is NOT divisible by $a + b$. Only **odd** $n$ works for $a^n + b^n$!
- **Trap 3 (Dropping the leftover factor $A^s$):** When reducing $7^{103} = 7 \cdot (7^3)^{34}$, students sometimes forget the multiplying $7$ in front after reducing $(7^3)^{34}$! Keep it clearly outside until the very end.
- **Trap 4 (Stopping at the units digit when last two digits are asked):** Always work modulo $100$; note that $10^2 = 100$ kills $(10k)^r$ for $r \ge 2$, AND for $(20 - 1)^{19}$, $20^2 = 400$ is divisible by $100$ (so only $r = 0, 1$ remain—do NOT forget the linear term $n \cdot 20$!).
- **Trap 5 (Checking divisibility by $14$ by checking only $2$):** To prove divisibility by a composite number like $14 = 2 \times 7$ or $34 = 2 \times 17$, check **coprime** prime factors separately!

#### JEE Main Speed Shortcuts
- **Pair terms smartly for $a^n + b^n$:** In $25^{13} + 20^{13} + 8^{13} + 3^{13}$, don't expand! Pair $(25^{13} + 3^{13})$ (div by $25 + 3 = 28$, hence $7$) and $(20^{13} + 8^{13})$ (div by $20 + 8 = 28$, hence $7$)! Instant $5$-second check!
- **Double-step reduction for tricky remainders:** When $7^1 \equiv 7, 7^2 = 49, 7^3 = 343 \equiv -2 \pmod{23}$, jump to $7^{103} = 7(7^3)^{34} \equiv 7 \cdot 2^{34}$, then switch to base $2$ ($2^8 = 256 \equiv 3 \pmod{23}$)! Always hop to a small remainder like $\pm 1, \pm 2, \pm 3$.
- **Tower of exponents ($a^{b^c}$):** Notice $64^{64^{64}}$ just means $64$ raised to some positive integer $M$, and $64 = 7(9) + 1 \equiv 1 \pmod 7$—so $1^M = 1$ regardless of how huge $M$ is!
- **Fractional part of $\frac{A^n}{d}$:** Equals $\frac{\text{Remainder}(A^n \div d)}{d}$.

---

### Solved Examples (Topic 5.4)

#### Example 1 (Basic Foundation)
**Question:** Find the remainder when $5^{40}$ is divided by $12$.
**Solution:**
- Step 1: Check small powers of $5$ near multiples of $12$: $5^1 = 5$, $5^2 = 25 = 24 + 1 = 2(12) + 1$!
- Step 2: Rewrite $5^{40} = (5^2)^{20} = (24 + 1)^{20}$.
- Step 3: Expand: $(24 + 1)^{20} = 24\lambda + 1^{20} = 12(2\lambda) + 1$.
- Step 4: Since $0 \le 1 < 12$, the remainder is **$1$**.

#### Example 2 (Basic Foundation)
**Question:** Show that $8^n - 7n - 1$ is divisible by $49$ for every positive integer $n$.
**Solution:**
- Step 1: Rewrite $8 = 1 + 7$.
- Step 2: Expand $(1 + 7)^n$ using the Binomial Theorem:
  $$8^n = (1 + 7)^n = 1 + {}^nC_1 (7) + {}^nC_2 (7^2) + {}^nC_3 (7^3) + \dots + 7^n$$
- Step 3: Subtract $7n + 1$ from both sides:
  $$8^n - 7n - 1 = 7^2\left({}^nC_2 + {}^nC_3 \cdot 7 + \dots + 7^{n-2}\right) = 49k$$
  (Note for $n = 1$: $8 - 7 - 1 = 0$, which is also divisible by $49$!)
- Hence $49$ divides $8^n - 7n - 1$ for all $n \in \mathbb{N}$.

#### Example 3 (Application)
**Question:** Find the remainder when $3^{50}$ is divided by $10$, and find the last two digits of $(19)^{19}$.
**Solution:**
- Step 1 (Remainder of $3^{50} \div 10$): Notice $3^2 = 9 = 10 - 1$. So $3^{50} = (3^2)^{25} = (10 - 1)^{25} = 10\lambda + (-1)^{25} = 10\lambda - 1$.
- Step 2: Fix the negative remainder: $10\lambda - 1 = 10(\lambda - 1) + 9$. Remainder $= \mathbf{9}$.
- Step 3 (Last two digits of $19^{19}$): Write $19 = 20 - 1$:
  $$19^{19} = (20 - 1)^{19} = {}^{19}C_0 20^{19} - \dots + {}^{19}C_{18} (20)^1 (-1)^{18} + {}^{19}C_{19}(-1)^{19}$$
  Every term with $20^2 = 400$ or higher is divisible by $100$!
- Step 4: Keep only the last two terms: $100k + 19(20) - 1 = 100k + 380 - 1 = 100k + 379$.
- Step 5: The last two digits of $19^{19}$ are **$\mathbf{79}$**.

#### Example 4 (Application)
**Question:** Find the remainder when $428^{2024}$ is divided by $21$.
**Solution:**
- Step 1: Divide $428$ by $21$: $21 \times 20 = 420$, so $428 = 420 + 8$.
- Step 2: Expand: $(420 + 8)^{2024} = 21m + 8^{2024}$.
- Step 3: Reduce $8^{2024}$ modulo $21$: notice $8^2 = 64 = 63 + 1 = 3(21) + 1$!
- Step 4: Thus $8^{2024} = (8^2)^{1012} = (63 + 1)^{1012} = 21p + 1$.
- Step 5: Combining gives $428^{2024} = 21(m + p) + 1$. The remainder is **$1$**.

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $R = (5\sqrt{5} + 11)^{2n+1}$ ($n \in \mathbb{W}$) and let $f = R - \lfloor R \rfloor$ be the fractional part of $R$. Show that $R \cdot f = 4^{2n+1}$.
**Solution:**
- Step 1: Notice $(5\sqrt{5})^2 - 11^2 = 125 - 121 = 4$. Let $F = (5\sqrt{5} - 11)^{2n+1}$.
- Step 2: Check size of $5\sqrt{5} - 11$: since $5\sqrt{5} = \sqrt{125} \approx 11.18$, we have $0 < 5\sqrt{5} - 11 < 1$, so **$0 < F < 1$**.
- Step 3: Since the exponent $2n + 1$ is **odd**, **subtract** $F$ from $R$ so all $\sqrt{5}$ terms vanish:
  $$R - F = 2\left[{}^{2n+1}C_1 (5\sqrt{5})^{2n}(11)^1 + {}^{2n+1}C_3 (5\sqrt{5})^{2n-2}(11)^3 + \dots + {}^{2n+1}C_{2n+1}(11)^{2n+1}\right]$$
  Every term has an **even** power of $5\sqrt{5}$, so $R - F = \text{even integer}$!
- Step 4: Write $R = I + f$ ($I \in \mathbb{Z},\ 0 \le f < 1$). Then $I + (f - F) = \text{integer}$, so $f - F$ must be an integer. Since $-1 < f - F < 1$, we get **$f - F = 0 \implies f = F$**!
- Step 5: Multiply: $R \cdot f = R \cdot F = (5\sqrt{5} + 11)^{2n+1}(5\sqrt{5} - 11)^{2n+1} = (125 - 121)^{2n+1} = 4^{2n+1}$.

---

### Try These (Topic 5.4)

1. **[Conceptual]** The remainder when $8^{25}$ is divided by $7$ is:
a) $1$
b) $2$
c) $6$
d) $0$

2. **[Conceptual]** The remainder when $6^{25}$ is divided by $7$ is:
a) $1$
b) $2$
c) $5$
d) $6$

3. **[Conceptual]** The remainder when $2^{30}$ is divided by $7$ is:
a) $1$
b) $2$
c) $4$
d) $6$

4. **[Conceptual]** For every positive integer $n$, the expression $9^{n+1} - 8n - 9$ is ALWAYS divisible by:
a) $16$
b) $32$
c) $64$
d) $81$

5. **[Conceptual]** The remainder when $3^{20}$ is divided by $8$ is:
a) $0$
b) $1$
c) $3$
d) $7$

6. **[Conceptual]** The last two digits of $11^{25}$ are:
a) $21$
b) $41$
c) $51$
d) $61$

7. **[Conceptual]** The last two digits of $21^{12}$ are:
a) $21$
b) $41$
c) $61$
d) $81$

8. **[Conceptual]** The number $17^{20} - 1$ is guaranteed to be divisible by which pair of numbers?
a) $15$ and $17$
b) $16$ and $17$
c) $16$ and $18$
d) $17$ and $19$

9. **[Conceptual]** The remainder when $5^{99}$ is divided by $13$ is:
a) $1$
b) $5$
c) $7$
d) $8$

10. **[Conceptual]** The integral part of $(2 + \sqrt{3})^3$ is:
a) $50$
b) $51$
c) $52$
d) $53$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Given below are two statements:
    - Statement I: $25^{13} + 20^{13} + 8^{13} + 3^{13}$ is divisible by $7$.
    - Statement II: The integral part of $(7 + 4\sqrt{3})^{25}$ is an odd number.
    Choose the correct answer from the options given below:
a) Statement I is true but Statement II is false
b) Both Statement I and Statement II are true
c) Statement I is false but Statement II is true
d) Both Statement I and Statement II are false

12. **[JEE Main 2025 Apr]** The remainder when $\left((64)^{64}\right)^{64}$ is divided by $7$ is equal to:
a) $4$
b) $1$
c) $3$
d) $6$

13. **[JEE Main 2025 Jan]** The remainder when $7^{103}$ is divided by $23$ is equal to:
a) $6$
b) $17$
c) $9$
d) $14$

14. **[JEE Main 2023 Apr — 08 Apr Shift 2]** The number $25^{190} - 19^{190} - 8^{190} + 2^{190}$ is divisible by:
a) neither $14$ nor $34$
b) $14$ but not by $34$
c) $34$ but not by $14$
d) both $14$ and $34$

15. **[JEE Main 2023 Apr — 10 Apr Shift 2]** Let the number $(22)^{2022} + (2022)^{22}$ leave the remainder $\alpha$ when divided by $3$ and $\beta$ when divided by $7$. Then $\alpha^2 + \beta^2$ is equal to:
a) $20$
b) $13$
c) $5$
d) $10$

### Answer Key (Topic 5.4)

1. a
2. d
3. a
4. c
5. b
6. c
7. b
8. c
9. d
10. b
11. b
12. b
13. d
14. c
15. c

### Step-by-Step Solutions (Topic 5.4)

1. **a:** $8^{25} = (7 + 1)^{25} = 7\lambda + 1^{25} = 7\lambda + 1$. Remainder is $1$.
2. **d:** $6^{25} = (7 - 1)^{25} = 7\lambda + (-1)^{25} = 7\lambda - 1 = 7(\lambda - 1) + 6$. Remainder is $6$.
3. **a:** $2^{30} = (2^3)^{10} = 8^{10} = (7 + 1)^{10} = 7\lambda + 1$. Remainder is $1$.
4. **c:** Write $9 = 1 + 8$: $9^{n+1} - 8n - 9 = 9(1 + 8)^n - 8n - 9 = 9(1 + 8n + 64k) - 8n - 9 = 72n - 8n + 9(64k) = 64(n + 9k)$, which is always divisible by $64$.
5. **b:** $3^{20} = (3^2)^{10} = 9^{10} = (8 + 1)^{10} = 8\lambda + 1$. Remainder is $1$.
6. **c:** $11^{25} = (10 + 1)^{25} = 100\lambda + 25(10) + 1 = 100\lambda + 251$. Last two digits are $51$.
7. **b:** $21^{12} = (20 + 1)^{12} = 100\lambda + 12(20) + 1 = 100\lambda + 241$. Last two digits are $41$.
8. **c:** $17^{20} - 1^{20}$ has even exponent $n = 20$, so it is divisible by both $(17 - 1) = 16$ and $(17 + 1) = 18$.
9. **d:** $5^2 = 25 = 26 - 1$. Write $5^{99} = 5(5^2)^{49} = 5(26 - 1)^{49} = 5(26\lambda - 1) = 130\lambda - 5 = 13(10\lambda - 1) + 8$. Remainder is $8$.
10. **b:** Let $R = (2 + \sqrt{3})^3 = I + f$ and $F = (2 - \sqrt{3})^3$. Since $2 - \sqrt{3} \approx 0.268 \in (0, 1)$, we have $0 < F < 1$. Adding: $R + F = 2[2^3 + 3(2)(3)] = 2(26) = 52$. Thus $f + F = 1$, so $I = 52 - 1 = 51$.
11. **b:**
    - **Statement I:** Since the exponent $13$ is **odd**, $(a + b)$ divides $(a^{13} + b^{13})$. Pair the terms: $(25^{13} + 3^{13})$ is divisible by $25 + 3 = 28$ (hence $7$), and $(20^{13} + 8^{13})$ is divisible by $20 + 8 = 28$ (hence $7$). So their sum is divisible by $7$. **TRUE**.
    - **Statement II:** Let $R = (7 + 4\sqrt{3})^{25} = I + f$ and $F = (7 - 4\sqrt{3})^{25}$. Since $7 = \sqrt{49}$ and $4\sqrt{3} = \sqrt{48}$, we have $0 < 7 - 4\sqrt{3} < 1 \implies 0 < F < 1$. Adding gives $R + F = 2\left[{}^{25}C_0 7^{25} + {}^{25}C_2 7^{23}(48) + \dots\right]$, an **even integer**. Since $0 < f + F < 2$, we get $f + F = 1$, so $I = (\text{even}) - 1 =$ **odd**. **TRUE**.
    Both statements are true.
12. **b:** Rewrite $\left((64)^{64}\right)^{64} = 64^{64^2}$. Let $M = 64^2$ (a positive integer). Then $64^M = (63 + 1)^M = 63\lambda + 1 = 7(9\lambda) + 1$. Remainder is $1$.
13. **d:** Notice $7^3 = 343 = 15(23) - 2$. Thus:
    $$7^{103} = 7 \cdot (7^3)^{34} = 7 \cdot (345 - 2)^{34} = 23k_1 + 7 \cdot 2^{34}$$
    Now reduce $2^{34}$: $2^{34} = 4 \cdot (2^8)^4 = 4 \cdot (256)^4 = 4 \cdot (253 + 3)^4 = 23k_2 + 4 \cdot 3^4$ (since $253 = 11 \times 23$).
    Multiply by $7$: $7 \cdot 4 \cdot 81 = 28 \times 81 = (23 + 5)(69 + 12) = 23k_3 + 60$.
    Finally $60 = 2(23) + 14$, so the remainder is $14$.
14. **c:** Let $N = 25^{190} - 19^{190} - 8^{190} + 2^{190}$.
    - **Check $2$:** Odd $-$ Odd $-$ Even $+$ Even $=$ Even, so $2 \mid N$.
    - **Check $17$:** Pair $(25^{190} - 8^{190}) - (19^{190} - 2^{190})$. Since $25 - 8 = 17$ and $19 - 2 = 17$, both differences are divisible by $17$. Thus $17 \mid N$. Since $\gcd(2, 17) = 1$, **$34 \mid N$**.
    - **Check $7$:**
      - $25^{190} = (21 + 4)^{190} \equiv 4^{190} = 4 \cdot (64)^{63} = 4(63 + 1)^{63} \equiv 4 \pmod 7$.
      - $19^{190} = (21 - 2)^{190} \equiv 2^{190} = 2 \cdot (8)^{63} = 2(7 + 1)^{63} \equiv 2 \pmod 7$.
      - $8^{190} = (7 + 1)^{190} \equiv 1 \pmod 7$.
      - $2^{190} = 2(7 + 1)^{63} \equiv 2 \pmod 7$.
      Total $\equiv 4 - 2 - 1 + 2 = 3 \not\equiv 0 \pmod 7$. Hence $7 \nmid N$, so **$14 \nmid N$**.
    Therefore divisible by $34$ but not by $14$.
15. **c:**
    - **Divide by $3$:** $22 = 21 + 1$ and $2022 = 3 \times 674$. Thus $(21 + 1)^{2022} + (2022)^{22} = 3k_1 + 1 \implies \alpha = 1$.
    - **Divide by $7$:** $22 = 21 + 1$ and $2022 = 2023 - 1$ (since $2023 = 7 \times 289$). Thus $(21 + 1)^{2022} + (2023 - 1)^{22} = 7k_2 + 1 + (-1)^{22} = 7k_2 + 2 \implies \beta = 2$.
    Therefore $\alpha^2 + \beta^2 = 1^2 + 2^2 = 5$.

---
## Topic 5.5: Standard Binomial Coefficient Sums & Simple Comparison / Approximation Applications

### Full Detailed Explanation

#### Everyday Intuition
In the expansion $(1 + x)^n = C_0 + C_1 x + C_2 x^2 + \dots + C_n x^n$ (where $C_r$ is short for ${}^nC_r$), think of **$x$ as a dial** you can turn to *any* number you like!
- Turn the dial to $x = 1$: every $x^r$ becomes $1$, so all coefficients add up to **$2^n$**.
- Turn the dial to $x = -1$: signs alternate $+, -, +, -$, giving **$0$**—which proves the even-indexed coefficients add to the exact same total as the odd-indexed ones (**$2^{n-1}$** each)!
- Turn the dial to $x = 2$: you immediately get $C_0 + 2C_1 + 4C_2 + \dots + 2^n C_n = 3^n$!

And when a sum multiplies $C_r$ by $r$ or divides $C_r$ by $r + 1$, you just use two super-clean **absorption identities** (pure algebra—no calculus needed!) to pull the $r$ or $\frac{1}{r+1}$ straight inside the ${}^nC_r$ symbol, turning the whole sum back into a simple power of $2$!

#### Step-by-Step Concept Mechanism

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

1. **Family 1 — Pure Substitutions in $(1 + x)^n = C_0 + C_1 x + \dots + C_n x^n$:**
   - Put $x = 1$:
     $$C_0 + C_1 + C_2 + \dots + C_n = 2^n$$
   - Put $x = -1$:
     $$C_0 - C_1 + C_2 - C_3 + \dots + (-1)^n C_n = 0$$
   - Add and divide by $2$ (and subtract and divide by $2$):
     $$C_0 + C_2 + C_4 + \dots = C_1 + C_3 + C_5 + \dots = 2^{n-1} \qquad (n \ge 1)$$
   - Put any constant $x = k$:
     $$\sum_{r=0}^{n} k^r C_r = (1 + k)^n$$

2. **Family 2 — Weighted Sums with $r$ and $r^2$ (Pure Algebra via Absorption!):**
   - **First Absorption Identity** (just cancel $r$ with $r!$):
     $$r \cdot {}^nC_r = r \cdot \frac{n!}{r!(n - r)!} = n \cdot \frac{(n - 1)!}{(r - 1)!(n - r)!} = n \cdot {}^{n-1}C_{r-1} \qquad (r \ge 1)$$
   - Sum from $r = 0$ to $n$:
     $$\sum_{r=0}^{n} r \, {}^nC_r = n \sum_{r=1}^{n} {}^{n-1}C_{r-1} = n \cdot 2^{n-1}$$
   - **For $r^2$**, split **$r^2 = r(r - 1) + r$**! Apply absorption twice to $r(r - 1)\,{}^nC_r = n(n - 1)\,{}^{n-2}C_{r-2}$:
     $$\sum_{r=0}^{n} r^2 \, {}^nC_r = n(n - 1) \cdot 2^{n-2} + n \cdot 2^{n-1} = n(n + 1) \cdot 2^{n-2} \qquad (n \ge 2)$$
   - **For $(ar + b)\,{}^nC_r$**, split linearly: $a(n \cdot 2^{n-1}) + b(2^n)$! *(And if you know differentiation, check that differentiating $(1 + x)^n$ and plugging $x = 1$ gives the exact same formula!)*

3. **Family 3 — Sums with $\frac{1}{r + 1}$ (Pure Algebra via Reverse Absorption!):**
   - **Reverse Absorption Identity:**
     $$\frac{{}^nC_r}{r + 1} = \frac{n!}{(r + 1)r!(n - r)!} = \frac{1}{n + 1} \cdot \frac{(n + 1)!}{(r + 1)!(n - r)!} = \frac{1}{n + 1} \, {}^{n+1}C_{r+1}$$
   - Sum from $r = 0$ to $n$:
     $$\sum_{r=0}^{n} \frac{{}^nC_r}{r + 1} = \frac{1}{n + 1}\left({}^{n+1}C_1 + {}^{n+1}C_2 + \dots + {}^{n+1}C_{n+1}\right) = \frac{2^{n+1} - 1}{n + 1}$$
     *(Notice ${}^{n+1}C_0 = 1$ is missing from the bracket, so we subtract $1$ from $2^{n+1}$!)*
   - Same trick with any $k^r$: multiply and divide by $k$ so $k^{r+1}$ matches the lower index $r + 1$:
     $$\sum_{r=0}^{n} \frac{k^r \, {}^nC_r}{r + 1} = \frac{(1 + k)^{n+1} - 1}{k(n + 1)} \qquad (k \neq 0)$$
   - Special alternating case ($k = -1$):
     $$C_0 - \frac{C_1}{2} + \frac{C_2}{3} - \dots + \frac{(-1)^n C_n}{n + 1} = \frac{0 - 1}{-1(n + 1)} = \frac{1}{n + 1}$$

4. **Family 4 — Products of Binomial Coefficients (Vandermonde's Identity!):**
   Think of multiplying $(1 + x)^m (1 + x)^n = (1 + x)^{m+n}$ and comparing the coefficient of $x^k$ on both sides:
   $${}^mC_0 \, {}^nC_k + {}^mC_1 \, {}^nC_{k-1} + \dots + {}^mC_k \, {}^nC_0 = {}^{m+n}C_k$$
   - Most famous special case ($m = n,\ k = n$, using ${}^nC_{n-r} = {}^nC_r$):
     $$C_0^2 + C_1^2 + C_2^2 + \dots + C_n^2 = {}^{2n}C_n = \frac{(2n)!}{(n!)^2}$$

5. **Simple Comparison & Approximation Applications (Strictly Positive Integral $n$):**
   - **Bernoulli-style Lower Bound:** For any $h > 0$ and $n \in \mathbb{N}$:
     $$(1 + h)^n = 1 + nh + {}^nC_2 h^2 + \dots + h^n \ge 1 + nh$$
     Use this to compare huge numbers like $(1.01)^{1000000}$ vs $10000$ in 2 seconds!
   - **Famous Bound $2 < \left(1 + \frac{1}{n}\right)^n < 3$ (for every integer $n \ge 2$):**
     Expand by the Binomial Theorem:
     $$\left(1 + \frac{1}{n}\right)^n = 1 + 1 + \frac{1}{2!}\left(1 - \frac{1}{n}\right) + \frac{1}{3!}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right) + \dots + \frac{1}{n!}\left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{n-1}{n}\right)$$
     Clearly it is $> 2$. Every factor $\left(1 - \frac{j}{n}\right) < 1$, and $k! \ge 2^{k-1}$ for all $k \ge 2$, so the tail is strictly less than $\frac{1}{2} + \frac{1}{4} + \dots + \frac{1}{2^{n-1}} = 1 - \frac{1}{2^{n-1}} < 1$. Hence **$2 < \left(1 + \frac{1}{n}\right)^n < 3$**!
   - **Simple Numerical Approximation:** To approximate $(1.02)^5$ or $(0.99)^6$, expand $(1 \pm h)^n$ and keep the first $2$ or $3$ terms (since $h^3, h^4, \dots$ are tiny!).

#### Formulas, Symbols & Conditions
- Total, even, and odd sums ($C_r = {}^nC_r$, $n \in \mathbb{N}$):
$$\sum_{r=0}^{n} C_r = 2^n, \qquad \sum_{r\text{ even}} C_r = \sum_{r\text{ odd}} C_r = 2^{n-1}$$
- First and second weighted sums ($n \ge 1$ and $n \ge 2$ respectively):
$$\sum_{r=0}^{n} r C_r = n \cdot 2^{n-1}, \qquad \sum_{r=0}^{n} r^2 C_r = n(n + 1) \cdot 2^{n-2}$$
- Reciprocal-weighted sum ($k \neq 0$, $n \in \mathbb{N}$):
$$\sum_{r=0}^{n} \frac{C_r}{r + 1} = \frac{2^{n+1} - 1}{n + 1}, \qquad \sum_{r=0}^{n} \frac{k^r C_r}{r + 1} = \frac{(1 + k)^{n+1} - 1}{k(n + 1)}$$
- Sum of squares (Vandermonde special case):
$$\sum_{r=0}^{n} C_r^2 = {}^{2n}C_n$$
- Finite-index binomial bound ($n \ge 2,\ n \in \mathbb{N}$):
$$2 < \left(1 + \frac{1}{n}\right)^n < 3$$

#### Common Mistakes & Traps
- **Trap 1 (Forgetting the missing ${}^{n+1}C_0 = 1$):** After turning $\sum_{r=0}^n \frac{{}^nC_r}{r+1}$ into $\frac{1}{n+1}\sum_{r=0}^n {}^{n+1}C_{r+1}$, the sum starts at $s = 1$ (NOT $s = 0$), so the answer is $\frac{2^{n+1} - 1}{n+1}$, NOT $\frac{2^{n+1}}{n+1}$!
- **Trap 2 (Writing $\sum_{r=0}^n r^2 C_r = n^2 2^{n-2}$):** WRONG! You forgot the $+r$ term when splitting $r^2 = r(r - 1) + r$! The correct factor is **$n(n + 1) 2^{n-2}$**. Always test $n = 2$: $0 + 1(2) + 4(1) = 6$, and $2(3)2^0 = 6$!
- **Trap 3 (Missing the factor of $k$ in the denominator for $\sum \frac{k^r C_r}{r+1}$):** When substituting $k$ into $\sum \frac{k^{r+1}}{n+1}{}^{n+1}C_{r+1}$, remember you must **divide by $k$** (including the minus sign when $k = -2$ or $k = -1$)!
- **Trap 4 (Stopping too early in an approximation):** Check the size of the dropped term! For $(1.02)^5$, $h^2 = 0.0004$ so ${}^5C_2 h^2 = 0.004$ affects the 3rd decimal place—keep it if accuracy to 2 or 3 decimals is needed.
- **Trap 5 (Forgetting upper/lower limits in half-sums):** For odd $n = 101$, the half sum from $s = 51$ to $101$ is $2^{100}$, because there are $51$ terms in each half with ZERO middle term! For **even** $n = 100$, the middle term ${}^{100}C_{50}$ sits alone in the center, so $\sum_{s=0}^{49} {}^{100}C_s = \frac{2^{100} - {}^{100}C_{50}}{2}$.

#### JEE Main Speed Shortcuts
- **Test every sum formula at $n = 2$ or $n = 3$:** Takes 5 seconds and catches 100% of sign or off-by-one slips!
- **Hockey-stick / symmetry shortcut:** Whenever you see $\sum_{r=m}^{2m} \frac{{}^{2m}C_r}{r + 1}$, immediately convert to $\frac{1}{2m+1}\sum_{s=m+1}^{2m+1} {}^{2m+1}C_s = \frac{2^{2m}}{2m+1}$!
- **Half-sum of alternating $(1 - x)^{2m}$:** Since $(1 - 1)^{2m} = 0$ and the terms mirror symmetrically around the middle term ${}^{2m}C_m$, the sum of the first $m$ terms (up to index $m - 1$) is simply **$-\frac{1}{2} ({}^{2m}C_m) = -{}^{2m-1}C_{m-1}$**! (Watch the sign of the middle term: $(-1)^m$!)
- **Compare $a^b$ and $b^a$ (like $99^{50} + 100^{50}$ vs $101^{50}$):** Factor out the larger base or subtract $101^{50} - 99^{50} = (100 + 1)^{50} - (100 - 1)^{50}$ to cancel half the terms immediately!

---

### Solved Examples (Topic 5.5)

#### Example 1 (Basic Foundation)
**Question:** Evaluate the sum $S = \sum_{r=0}^{10} (3r + 2)\,{}^{10}C_r$.
**Solution:**
- Step 1: Split linearly: $S = 3\sum_{r=0}^{10} r\,{}^{10}C_r + 2\sum_{r=0}^{10} {}^{10}C_r$.
- Step 2: Apply $\sum r\,{}^nC_r = n \cdot 2^{n-1}$ and $\sum {}^nC_r = 2^n$ with $n = 10$:
  $$S = 3(10 \cdot 2^9) + 2(2^{10}) = 30 \cdot 2^9 + 4 \cdot 2^9 = 34 \cdot 2^9 = 17 \cdot 2^{10} = 17408$$

#### Example 2 (Basic Foundation)
**Question:** Evaluate $S = {}^6C_0 + \frac{{}^6C_1}{2} + \frac{{}^6C_2}{3} + \dots + \frac{{}^6C_6}{7}$.
**Solution:**
- Step 1: Rewrite using $\frac{{}^6C_r}{r + 1} = \frac{{}^7C_{r+1}}{7}$:
  $$S = \frac{1}{7}\left({}^7C_1 + {}^7C_2 + \dots + {}^7C_7\right)$$
- Step 2: Add and subtract ${}^7C_0 = 1$:
  $$S = \frac{2^7 - 1}{7} = \frac{128 - 1}{7} = \frac{127}{7}$$

#### Example 3 (Application)
**Question:** Using the Binomial Theorem, prove that $(1.01)^{1000000} > 10000$.
**Solution:**
- Step 1: Rewrite $1.01 = 1 + 0.01$ and apply the Binomial Theorem with $n = 1000000$:
  $$(1 + 0.01)^{1000000} = 1 + 1000000(0.01) + \text{remaining positive terms}$$
- Step 2: Compute the first two terms: $1 + 10000 = 10001$.
- Step 3: Since every remaining term is strictly positive:
  $$(1.01)^{1000000} > 10001 > 10000$$

#### Example 4 (Application)
**Question:** Determine which is larger: $101^{50}$ or $99^{50} + 100^{50}$.
**Solution:**
- Step 1: Compare the difference $101^{50} - 99^{50}$ with $100^{50}$!
- Step 2: Write $101 = 100 + 1$ and $99 = 100 - 1$, then subtract using Topic 5.1's identity:
  $$101^{50} - 99^{50} = (100 + 1)^{50} - (100 - 1)^{50} = 2\left[{}^{50}C_1 (100)^{49} + {}^{50}C_3 (100)^{47} + \dots\right]$$
- Step 3: Look at just the **very first term**:
  $$2 \cdot {}^{50}C_1 \cdot (100)^{49} = 2 \cdot 50 \cdot 100^{49} = 100 \cdot 100^{49} = 100^{50}$$
- Step 4: Because all subsequent terms inside the bracket are strictly positive:
  $$101^{50} - 99^{50} > 100^{50} \implies 101^{50} > 99^{50} + 100^{50}$$
  So **$101^{50}$ is larger**!

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the value of $P_n = C_0 - \frac{2}{2}C_1 + \frac{2^2}{3}C_2 - \frac{2^3}{4}C_3 + \dots + \frac{(-2)^n}{n + 1}C_n$ (where $C_r = {}^nC_r$), and hence evaluate $\sum_{n=1}^{25} \frac{1}{P_{2n}}$.
**Solution:**
- Step 1: Rewrite $P_n = \sum_{r=0}^{n} \frac{(-2)^r}{r + 1} {}^nC_r$.
- Step 2: Apply reverse absorption $\frac{{}^nC_r}{r + 1} = \frac{{}^{n+1}C_{r+1}}{n + 1}$, and multiply/divide by $(-2)$ so the power matches $r + 1$:
  $$P_n = \frac{1}{-2(n + 1)} \sum_{r=0}^{n} (-2)^{r+1} {}^{n+1}C_{r+1} = \frac{1}{-2(n + 1)} \sum_{s=1}^{n+1} (-2)^s {}^{n+1}C_s$$
- Step 3: Notice $(1 - 2)^{n+1} = (-1)^{n+1} = 1 + \sum_{s=1}^{n+1} (-2)^s {}^{n+1}C_s$, so the sum equals $(-1)^{n+1} - 1$.
- Step 4: Substitute: $P_n = \frac{1 - (-1)^{n+1}}{2(n + 1)}$. For even $n = 2k$, $(-1)^{2k+1} = -1$, so:
  $$P_{2k} = \frac{1 - (-1)}{2(2k + 1)} = \frac{2}{2(2k + 1)} = \frac{1}{2k + 1} \implies \frac{1}{P_{2k}} = 2k + 1$$
- Step 5: Sum from $n = 1$ to $25$:
  $$\sum_{n=1}^{25} (2n + 1) = 2\left(\frac{25 \times 26}{2}\right) + 25 = 650 + 25 = 675$$

---

### Try These (Topic 5.5)

1. **[Conceptual]** The value of ${}^{10}C_0 + {}^{10}C_2 + {}^{10}C_4 + {}^{10}C_6 + {}^{10}C_8 + {}^{10}C_{10}$ is:
a) $128$
b) $256$
c) $512$
d) $1024$

2. **[Conceptual]** The value of ${}^9C_1 + {}^9C_3 + {}^9C_5 + {}^9C_7 + {}^9C_9$ is:
a) $128$
b) $256$
c) $512$
d) $511$

3. **[Conceptual]** The value of ${}^{12}C_0 - {}^{12}C_1 + {}^{12}C_2 - {}^{12}C_3 + \dots + {}^{12}C_{12}$ is:
a) $0$
b) $1$
c) $2^{11}$
d) $-2^{11}$

4. **[Conceptual]** The value of $1\cdot{}^{10}C_1 + 2\cdot{}^{10}C_2 + 3\cdot{}^{10}C_3 + \dots + 10\cdot{}^{10}C_{10}$ is:
a) $1024$
b) $2560$
c) $10240$
d) $5120$

5. **[Conceptual]** The value of ${}^8C_0 + \frac{{}^8C_1}{2} + \frac{{}^8C_2}{3} + \dots + \frac{{}^8C_8}{9}$ is:
a) $\frac{255}{8}$
b) $\frac{511}{9}$
c) $\frac{512}{9}$
d) $\frac{256}{9}$

6. **[Conceptual]** The value of $({}^5C_0)^2 + ({}^5C_1)^2 + ({}^5C_2)^2 + ({}^5C_3)^2 + ({}^5C_4)^2 + ({}^5C_5)^2$ is:
a) $32$
b) $126$
c) $252$
d) $512$

7. **[Conceptual]** The value of $\sum_{r=0}^{n} 2^r \, {}^nC_r$ is:
a) $2^n$
b) $2^{n+1}$
c) $3^n$
d) $3^{n-1}$

8. **[Conceptual]** Which of the following statements about $(1.01)^{1000000}$ and $10000$ is TRUE?
a) $(1.01)^{1000000}$ is larger than $10000$
b) $10000$ is larger than $(1.01)^{1000000}$
c) Both are exactly equal
d) Cannot be compared without a calculator

9. **[Conceptual]** Using the first three terms of the binomial expansion of $(1 + 0.02)^5$, the approximate value of $(1.02)^5$ correct to two decimal places is:
a) $1.02$
b) $1.10$
c) $1.12$
d) $1.20$

10. **[Conceptual]** For any positive integer $n$, the value of ${}^nC_0 - \frac{{}^nC_1}{2} + \frac{{}^nC_2}{3} - \dots + \frac{(-1)^n {}^nC_n}{n + 1}$ is:
a) $0$
b) $\frac{1}{n}$
c) $\frac{2^n}{n + 1}$
d) $\frac{1}{n + 1}$

11. **[JEE Main 2026 Jan — 23 Jan Shift 1]** The value of $\frac{{}^{100}C_{50}}{51} + \frac{{}^{100}C_{51}}{52} + \dots + \frac{{}^{100}C_{100}}{101}$ is:
a) $\frac{2^{101}}{100}$
b) $\frac{2^{100}}{100}$
c) $\frac{2^{101}}{101}$
d) $\frac{2^{100}}{101}$

12. **[JEE Main 2025 Apr]** If $\sum_{r=0}^{10} \left(\frac{10^{r+1} - 1}{10^r}\right) \cdot {}^{11}C_{r+1} = \frac{\alpha^{11} - 11^{11}}{10^{10}}$, then $\alpha$ is equal to:
a) $15$
b) $11$
c) $24$
d) $20$

13. **[JEE Main 2023 Apr — 12 Apr Shift 1]** If $\frac{1}{n + 1}\,{}^nC_n + \frac{1}{n}\,{}^nC_{n-1} + \dots + \frac{1}{2}\,{}^nC_1 + {}^nC_0 = \frac{1023}{10}$, then $n$ is equal to:
a) $9$
b) $8$
c) $7$
d) $6$

14. **[JEE Main 2021 Aug — 26 Aug Shift 1]** If ${}^{20}C_r$ is the coefficient of $x^r$ in the expansion of $(1 + x)^{20}$, then the value of $\sum_{r=0}^{20} r^2 \, {}^{20}C_r$ is equal to:
a) $420 \times 2^{19}$
b) $380 \times 2^{19}$
c) $380 \times 2^{18}$
d) $420 \times 2^{18}$

15. **[JEE Main 2021 Jul — 25 Jul Shift 2]** The lowest integer which is greater than $\left(1 + \frac{1}{10^{100}}\right)^{10^{100}}$ is:
a) $3$
b) $4$
c) $2$
d) $1$

### Answer Key (Topic 5.5)

1. c
2. b
3. a
4. d
5. b
6. c
7. c
8. a
9. b
10. d
11. d
12. d
13. a
14. d
15. a

### Step-by-Step Solutions (Topic 5.5)

1. **c:** Sum of even-indexed binomial coefficients $= 2^{n-1} = 2^{10-1} = 2^9 = 512$.
2. **b:** Sum of odd-indexed binomial coefficients $= 2^{n-1} = 2^{9-1} = 2^8 = 256$.
3. **a:** Put $x = -1$ in $(1 + x)^{12}$: $(1 - 1)^{12} = 0$.
4. **d:** Using $\sum_{r=0}^n r\,{}^nC_r = n \cdot 2^{n-1}$ with $n = 10$: $10 \times 2^9 = 10 \times 512 = 5120$.
5. **b:** Using $\sum_{r=0}^n \frac{{}^nC_r}{r + 1} = \frac{2^{n+1} - 1}{n + 1}$ with $n = 8$: $\frac{2^9 - 1}{9} = \frac{512 - 1}{9} = \frac{511}{9}$.
6. **c:** By Vandermonde's identity, $\sum_{r=0}^5 ({}^5C_r)^2 = {}^{10}C_5 = \frac{10 \times 9 \times 8 \times 7 \times 6}{120} = 252$.
7. **c:** Compare with $(1 + x)^n = \sum_{r=0}^n {}^nC_r x^r$ and plug $x = 2$: $(1 + 2)^n = 3^n$.
8. **a:** Expand $(1 + 0.01)^{1000000} = 1 + 1000000(0.01) + \text{positive terms} = 10001 + \text{positive terms} > 10000$.
9. **b:** First three terms: $1 + {}^5C_1(0.02) + {}^5C_2(0.02)^2 = 1 + 5(0.02) + 10(0.0004) = 1 + 0.1 + 0.004 = 1.104 \approx 1.10$.
10. **d:** Put $k = -1$ in $\sum_{r=0}^n \frac{k^r \, {}^nC_r}{r + 1} = \frac{(1 + k)^{n+1} - 1}{k(n + 1)}$: $\frac{0 - 1}{(-1)(n + 1)} = \frac{1}{n + 1}$.
11. **d:** Using $\frac{{}^{100}C_r}{r + 1} = \frac{{}^{101}C_{r+1}}{101}$:
    $$\sum_{r=50}^{100} \frac{{}^{100}C_r}{r + 1} = \frac{1}{101} \sum_{r=50}^{100} {}^{101}C_{r+1} = \frac{1}{101} \sum_{s=51}^{101} {}^{101}C_s$$
    Because $101$ is odd, row $101$ splits into two exact equal halves ($s = 0 \dots 50$ and $s = 51 \dots 101$) by symmetry ${}^{101}C_s = {}^{101}C_{101-s}$. Hence $\sum_{s=51}^{101} {}^{101}C_s = \frac{2^{101}}{2} = 2^{100}$. Final value $= \frac{2^{100}}{101}$.
12. **d:** Simplify the fraction: $\frac{10^{r+1} - 1}{10^r} = 10 - \left(\frac{1}{10}\right)^r = 10 - 10 \cdot \left(\frac{1}{10}\right)^{r+1}$.
    Split the sum (let $s = r + 1$, running from $1$ to $11$):
    $$10 \sum_{s=1}^{11} {}^{11}C_s - 10 \sum_{s=1}^{11} {}^{11}C_s \left(\frac{1}{10}\right)^s = 10\left(2^{11} - 1\right) - 10\left[\left(1 + \frac{1}{10}\right)^{11} - 1\right]$$
    $$= 10 \cdot 2^{11} - 10 \cdot \frac{11^{11}}{10^{11}} = \frac{10^{11} \cdot 2^{11} - 11^{11}}{10^{10}} = \frac{20^{11} - 11^{11}}{10^{10}}$$
    Comparing with $\frac{\alpha^{11} - 11^{11}}{10^{10}}$ gives $\alpha = 20$.
13. **a:** Rewrite in ascending order: $\sum_{r=0}^n \frac{{}^nC_r}{r + 1} = \frac{2^{n+1} - 1}{n + 1}$. Equate to $\frac{1023}{10} = \frac{2^{10} - 1}{10}$. Clearly $n + 1 = 10 \implies n = 9$.
14. **d:** Using $\sum_{r=0}^n r^2\,{}^nC_r = n(n + 1) \cdot 2^{n-2}$ with $n = 20$:
    $$20 \times 21 \times 2^{18} = 420 \times 2^{18}$$
15. **a:** Let $n = 10^{100} \in \mathbb{N}$ and $P = \left(1 + \frac{1}{n}\right)^n$. Expand by the Binomial Theorem for positive integral index $n$:
    $$P = 1 + n\left(\frac{1}{n}\right) + \frac{1}{2!}\left(1 - \frac{1}{n}\right) + \frac{1}{3!}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right) + \dots + \frac{1}{n!}\left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{n - 1}{n}\right)$$
    Clearly $P > 1 + 1 = 2$. For every $k \ge 2$, each factor $\left(1 - \frac{j}{n}\right) < 1$ and $k! \ge 2^{k-1}$, so:
    $$P < 2 + \frac{1}{2} + \frac{1}{2^2} + \dots + \frac{1}{2^{n-1}} = 2 + \left(1 - \frac{1}{2^{n-1}}\right) < 3$$
    Since $2 < P < 3$, the lowest integer greater than $P$ is $3$.

---
## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

*(Questions 1–20 are authentic, verified JEE Main 2021–2026 PYQs from `sample_papers_jee` with zero overlap against any Try These section above. Questions 21–40 are JEE Main-level conceptual and speed practice questions covering all 5 topics.)*

1. **[JEE Main 2026 Jan — 28 Jan Shift 2]** The sum of the coefficients of $x^{499}$ and $x^{500}$ in $(1 + x)^{1000} + x(1 + x)^{999} + x^2(1 + x)^{998} + \dots + x^{1000}$ is:
a) ${}^{1002}C_{500}$
b) ${}^{1002}C_{501}$
c) ${}^{1001}C_{501}$
d) ${}^{1000}C_{501}$

2. **[JEE Main 2026 Jan — 22 Jan Shift 1]** The coefficient of $x^{48}$ in $(1 + x) + 2(1 + x)^2 + 3(1 + x)^3 + \dots + 100(1 + x)^{100}$ is equal to:
a) $100 \cdot {}^{100}C_{49} - {}^{100}C_{48}$
b) ${}^{100}C_{50} + {}^{101}C_{49}$
c) $100 \cdot {}^{101}C_{49} - {}^{101}C_{50}$
d) $100 \cdot {}^{100}C_{49} - {}^{100}C_{50}$

3. **[JEE Main 2026 Jan — 21 Jan Shift 1]** If the coefficient of $x$ in the expansion of $(ax^2 + bx + c)(1 - 2x)^{26}$ is $-56$ and the coefficients of $x^2$ and $x^3$ are both zero, then $a + b + c$ is equal to:
a) $1500$
b) $1300$
c) $1403$
d) $1483$

4. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Let $S = \frac{1}{1!\,25!} + \frac{1}{3!\,23!} + \frac{1}{5!\,21!} + \dots$ up to $13$ terms. If $13S = \frac{2^k}{n!}$, $k, n \in \mathbb{N}$, then $n + k$ is equal to:
a) $50$
b) $49$
c) $52$
d) $51$

5. **[JEE Main 2025 Apr]** The sum of all rational terms in the expansion of $(2 + \sqrt{3})^8$ is:
a) $16923$
b) $3763$
c) $33845$
d) $18817$

6. **[JEE Main 2025 Apr]** For an integer $n \ge 2$, if the arithmetic mean of all coefficients in the binomial expansion of $(x + y)^{2n-3}$ is $16$, then the distance of the point $P(2n - 1, n^2 - 4n)$ from the line $x + y = 8$ is:
a) $\sqrt{2}$
b) $2\sqrt{2}$
c) $5\sqrt{2}$
d) $3\sqrt{2}$

7. **[JEE Main 2025 Apr]** In the expansion of $\left(\sqrt[3]{2} + \frac{1}{\sqrt[3]{3}}\right)^n$, $n \in \mathbb{N}$, if the ratio of the 15th term from the beginning to the 15th term from the end is $\frac{1}{6}$, then the value of ${}^nC_3$ is:
a) $4060$
b) $1040$
c) $2300$
d) $4960$

8. **[JEE Main 2025 Apr]** If $\sum_{r=1}^{9} \left(\frac{r + 3}{2^r}\right) \cdot {}^9C_r = \alpha\left(\frac{3}{2}\right)^9 - \beta$, where $\alpha, \beta \in \mathbb{N}$, then $(\alpha + \beta)^2$ is equal to:
a) $27$
b) $9$
c) $81$
d) $18$

9. **[JEE Main 2025 Apr]** If $1^2 \cdot {}^{15}C_1 + 2^2 \cdot {}^{15}C_2 + 3^2 \cdot {}^{15}C_3 + \dots + 15^2 \cdot {}^{15}C_{15} = 2^m \cdot 3^n \cdot 5^k$, where $m, n, k \in \mathbb{N}$, then $m + n + k$ is equal to:
a) $19$
b) $21$
c) $18$
d) $20$

10. **[JEE Main 2025 Jan]** If in the expansion of $(1 + x)^p(1 - x)^q$, the coefficients of $x$ and $x^2$ are $1$ and $-2$ respectively, then $p^2 + q^2$ is equal to:
a) $18$
b) $13$
c) $8$
d) $20$

11. **[JEE Main 2025 Jan]** Let the coefficients of three consecutive terms $T_r, T_{r+1},$ and $T_{r+2}$ in the binomial expansion of $(a + b)^{12}$ be in a G.P., and let $p$ be the number of all possible values of $r$. Let $q$ be the sum of all rational terms in the binomial expansion of $\left(\sqrt[4]{3} + \sqrt[3]{4}\right)^{12}$. Then $p + q$ is equal to:
a) $283$
b) $287$
c) $295$
d) $299$

12. **[JEE Main 2025 Jan]** The least value of $n$ for which the number of integral terms in the binomial expansion of $\left(7^{1/3} + 11^{1/12}\right)^n$ is $183$ is:
a) $2184$
b) $2196$
c) $2148$
d) $2172$

13. **[JEE Main 2024 Apr — 04 Apr Shift 1]** The sum of all rational terms in the expansion of $\left(2^{1/5} + 5^{1/3}\right)^{15}$ is equal to:
a) $3133$
b) $931$
c) $6131$
d) $633$

14. **[JEE Main 2024 Apr — 09 Apr Shift 1]** The coefficient of $x^{70}$ in $x^2(1 + x)^{98} + x^3(1 + x)^{97} + x^4(1 + x)^{96} + \dots + x^{54}(1 + x)^{46}$ is ${}^{99}C_p - {}^{46}C_q$. Then a possible value of $p + q$ is:
a) $55$
b) $83$
c) $61$
d) $68$

15. **[JEE Main 2024 Apr — 09 Apr Shift 2]** The sum of the coefficients of $x^{2/3}$ and $x^{-2/5}$ in the binomial expansion of $\left(x^{2/3} + \frac{1}{2}x^{-2/5}\right)^9$ is:
a) $\frac{21}{4}$
b) $\frac{63}{16}$
c) $\frac{19}{4}$
d) $\frac{69}{16}$

16. **[JEE Main 2023 Apr — 08 Apr Shift 2]** The absolute difference of the coefficients of $x^{10}$ and $x^7$ in the expansion of $\left(2x^2 + \frac{1}{2x}\right)^{11}$ is equal to:
a) $13^3 - 13$
b) $11^3 - 11$
c) $10^3 - 10$
d) $12^3 - 12$

17. **[JEE Main 2023 Apr — 10 Apr Shift 1]** If the coefficient of $x^7$ in $\left(ax - \frac{1}{bx^2}\right)^{13}$ and the coefficient of $x^{-5}$ in $\left(ax + \frac{1}{bx^2}\right)^{13}$ are equal, then $a^4 b^4$ is equal to:
a) $11$
b) $44$
c) $22$
d) $33$

18. **[JEE Main 2023 Apr — 12 Apr Shift 1]** The sum of the coefficients of the first $50$ terms in the binomial expansion of $(1 - x)^{100}$ is equal to:
a) ${}^{101}C_{50}$
b) ${}^{99}C_{49}$
c) $-{}^{101}C_{50}$
d) $-{}^{99}C_{49}$

19. **[JEE Main 2021 Aug — 27 Aug Shift 1]** The value of $\sum_{k=0}^{20} ({}^{20}C_k)^2$ is equal to:
a) ${}^{40}C_{21}$
b) ${}^{40}C_{19}$
c) ${}^{40}C_{20}$
d) ${}^{41}C_{20}$

20. **[JEE Main 2021 Jul — 25 Jul Shift 2]** The sum of all those terms which are rational numbers in the expansion of $(2^{1/3} + 3^{1/4})^{12}$ is:
a) $89$
b) $27$
c) $35$
d) $43$

21. **[Practice]** The sum of all numerical coefficients in the expansion of $(1 + x - 3x^2)^{2027}$ is:
a) $1$
b) $0$
c) $-1$
d) $3^{2027}$

22. **[Practice]** The number of distinct terms in the simplified expansion of $(1 + 2x + x^2)^8$ is:
a) $9$
b) $17$
c) $36$
d) $45$

23. **[Practice]** The value of ${}^9C_3 + {}^9C_4$ is equal to:
a) $84$
b) $126$
c) $168$
d) $210$

24. **[Practice]** The number of distinct terms after simplifying $(\sqrt{x} + \sqrt{y})^{10} + (\sqrt{x} - \sqrt{y})^{10}$ is:
a) $5$
b) $6$
c) $10$
d) $11$

25. **[Practice]** The coefficient of $x^6$ in the expansion of $\left(x^2 - \frac{2}{x}\right)^9$ is:
a) $2016$
b) $-2016$
c) $1008$
d) $4032$

26. **[Practice]** The term independent of $x$ in the expansion of $\left(\frac{3}{2}x^2 - \frac{1}{3x}\right)^6$ is:
a) $\frac{5}{6}$
b) $\frac{15}{16}$
c) $\frac{5}{12}$
d) $-\frac{5}{12}$

27. **[Practice]** The 3rd term from the end in the expansion of $\left(2x - \frac{1}{x^2}\right)^8$ is:
a) $-\frac{112}{x^{10}}$
b) $\frac{112}{x^{10}}$
c) $\frac{28}{x^{10}}$
d) $\frac{112}{x^8}$

28. **[Practice]** If the coefficient of $x^2$ in the expansion of $(1 + ax)^6$ ($a > 0$) is $60$, then the value of $a$ is:
a) $1$
b) $2$
c) $3$
d) $4$

29. **[Practice]** The coefficient of $x^3$ in the expansion of $(1 - 2x + 3x^2)^4$ is:
a) $104$
b) $-40$
c) $-72$
d) $-104$

30. **[Practice]** The middle term in the expansion of $\left(\frac{x}{2} - \frac{2}{x}\right)^{10}$ is:
a) $-252$
b) $252$
c) $-210$
d) $210$

31. **[Practice]** In the expansion of $(1 + 2x)^8$, when $x = \frac{1}{4}$, the numerically greatest term(s) is/are:
a) $T_3$ only
b) $T_4$ only
c) $T_3$ and $T_4$ (both equal in magnitude)
d) $T_4$ and $T_5$ (both equal in magnitude)

32. **[Practice]** If the coefficients of $x$, $x^2$, and $x^3$ in the expansion of $(1 + x)^n$ ($n \ge 3$) are in arithmetic progression, then the value of $n$ is:
a) $6$
b) $7$
c) $8$
d) $9$

33. **[Practice]** The remainder when $13^{100}$ is divided by $12$ is:
a) $1$
b) $2$
c) $11$
d) $0$

34. **[Practice]** The remainder when $4^{51}$ is divided by $9$ is:
a) $1$
b) $4$
c) $7$
d) $8$

35. **[Practice]** The remainder when $2^{100}$ is divided by $5$ is:
a) $0$
b) $1$
c) $2$
d) $4$

36. **[Practice]** The last two digits of $31^{23}$ are:
a) $31$
b) $61$
c) $71$
d) $91$

37. **[Practice]** For every positive integer $n$, the expression $5^{2n} - 24n - 1$ is ALWAYS divisible by:
a) $144$
b) $288$
c) $576$
d) $625$

38. **[Practice]** The value of $\sum_{r=0}^{8} (2r + 1) \, {}^8C_r$ is:
a) $1024$
b) $2048$
c) $2304$
d) $2560$

39. **[Practice]** The value of $\sum_{r=0}^{6} \frac{2^r \, {}^6C_r}{r + 1}$ is:
a) $\frac{2186}{7}$
b) $\frac{1093}{7}$
c) $\frac{1094}{7}$
d) $\frac{729}{7}$

40. **[Practice]** The value of $\sum_{r=0}^{10} (-1)^r ({}^{10}C_r)^2$ is equal to:
a) $-252$
b) $252$
c) $0$
d) $-210$

### Answer Key (Unit-End Practice Set)

1. a
2. c
3. c
4. b
5. d
6. d
7. c
8. c
9. a
10. b
11. a
12. a
13. a
14. b
15. a
16. d
17. c
18. d
19. c
20. d
21. c
22. b
23. d
24. b
25. a
26. c
27. b
28. b
29. d
30. a
31. c
32. b
33. a
34. a
35. b
36. d
37. c
38. c
39. b
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **a:** The series is a finite geometric progression with first term $(1 + x)^{1000}$, common ratio $\frac{x}{1 + x}$, and $1001$ terms:
   $$S = (1 + x)^{1000} \cdot \frac{1 - \left(\frac{x}{1 + x}\right)^{1001}}{1 - \frac{x}{1 + x}} = (1 + x)^{1001} - x^{1001}$$
   The sum of coefficients of $x^{499}$ and $x^{500}$ is ${}^{1001}C_{499} + {}^{1001}C_{500} = {}^{1002}C_{500}$ (by Pascal's identity).
2. **c:** Let $r = 1 + x$ (so $r - 1 = x$). Then $S = r + 2r^2 + 3r^3 + \dots + 100r^{100}$. Multiply by $r$: $rS = r^2 + 2r^3 + \dots + 99r^{100} + 100r^{101}$. Subtract:
   $$(1 - r)S = (r + r^2 + \dots + r^{100}) - 100r^{101} = \frac{r(r^{100} - 1)}{r - 1} - 100r^{101}$$
   Since $1 - r = -x$ and $r - 1 = x$:
   $$S = \frac{100(1 + x)^{101}}{x} - \frac{(1 + x)^{101} - (1 + x)}{x^2}$$
   Coefficient of $x^{48}$ in $S$ $= 100 \cdot [x^{49}](1 + x)^{101} - [x^{50}](1 + x)^{101} = 100 \cdot {}^{101}C_{49} - {}^{101}C_{50}$.
3. **c:** First four terms of $(1 - 2x)^{26}$:
   - $T_0 = 1$, $T_1 = 26(-2)x = -52x$, $T_2 = \frac{26 \times 25}{2}(4)x^2 = 1300x^2$, $T_3 = \frac{26 \times 25 \times 24}{6}(-8)x^3 = -20800x^3$.
   Multiply by $(ax^2 + bx + c)$:
   - Coeff of $x$: $b - 52c = -56 \implies b = 52c - 56$.
   - Coeff of $x^2$: $a - 52b + 1300c = 0 \implies a = 52(52c - 56) - 1300c = 1404c - 2912$.
   - Coeff of $x^3$: $-52a + 1300b - 20800c = 0$. Divide by $52$: $-a + 25b - 400c = 0$.
   Substitute $a$ and $b$: $-(1404c - 2912) + 25(52c - 56) - 400c = 0 \implies -504c + 1512 = 0 \implies c = 3$.
   Then $b = 156 - 56 = 100$ and $a = 4212 - 2912 = 1300$. Sum $a + b + c = 1403$.
4. **b:** Multiply and divide each term by $26!$:
   $$S = \frac{1}{26!}\left({}^{26}C_1 + {}^{26}C_3 + {}^{26}C_5 + \dots + {}^{26}C_{25}\right) = \frac{2^{25}}{26!}$$
   Thus $13S = \frac{13 \cdot 2^{25}}{26 \cdot 25!} = \frac{2^{24}}{25!}$. Comparing with $\frac{2^k}{n!}$ gives $k = 24$ and $n = 25$, so $n + k = 49$.
5. **d:** Rational terms occur at even $r = 0, 2, 4, 6, 8$:
   $${}^8C_0 2^8 + {}^8C_2 2^6 (3) + {}^8C_4 2^4 (9) + {}^8C_6 2^2 (27) + {}^8C_8 (81)$$
   $$= 256 + 28(192) + 70(144) + 28(108) + 81 = 256 + 5376 + 10080 + 3024 + 81 = 18817$$
6. **d:** In $(x + y)^{2n-3}$, sum of coefficients $= 2^{2n-3}$ and number of terms $= (2n - 3) + 1 = 2n - 2$.
   AM $= \frac{2^{2n-3}}{2n - 2} = 16 \implies 2^{2n-4} = 16(n - 1) \implies 2^{2n-8} = n - 1$. Testing $n = 5$: $2^2 = 4 = 5 - 1$!
   Point $P = (2(5) - 1,\ 5^2 - 4(5)) = (9, 5)$. Distance to $x + y - 8 = 0$ is $\frac{|9 + 5 - 8|}{\sqrt{1^2 + 1^2}} = \frac{6}{\sqrt{2}} = 3\sqrt{2}$.
7. **c:** $T_{15} = {}^nC_{14} (2^{1/3})^{n-14} (3^{-1/3})^{14}$ and 15th term from end $T'_{15} = {}^nC_{14} (3^{-1/3})^{n-14} (2^{1/3})^{14}$.
   Ratio $= 2^{(n-28)/3} \cdot 3^{(n-28)/3} = 6^{(n-28)/3} = 6^{-1} \implies n - 28 = -3 \implies n = 25$.
   Therefore ${}^{25}C_3 = \frac{25 \times 24 \times 23}{6} = 2300$.
8. **c:** Split $\frac{r + 3}{2^r} = \frac{r}{2^r} + \frac{3}{2^r}$:
   $$\sum_{r=1}^{9} \frac{r\,{}^9C_r}{2^r} + 3\sum_{r=1}^{9} \frac{{}^9C_r}{2^r} = \frac{9}{2}\sum_{r=1}^{9} {}^8C_{r-1}\left(\frac{1}{2}\right)^{r-1} + 3\left[\left(1 + \frac{1}{2}\right)^9 - 1\right]$$
   $$= \frac{9}{2}\left(\frac{3}{2}\right)^8 + 3\left(\frac{3}{2}\right)^9 - 3 = 3\left(\frac{3}{2}\right)^9 + 3\left(\frac{3}{2}\right)^9 - 3 = 6\left(\frac{3}{2}\right)^9 - 3$$
   So $\alpha = 6$, $\beta = 3$, and $(\alpha + \beta)^2 = (6 + 3)^2 = 81$.
9. **a:** Using $\sum_{r=1}^n r^2\,{}^nC_r = n(n + 1) \cdot 2^{n-2}$ with $n = 15$:
   $$15 \times 16 \times 2^{13} = (3^1 \cdot 5^1) \cdot 2^4 \cdot 2^{13} = 2^{17} \cdot 3^1 \cdot 5^1$$
   Hence $m = 17$, $n = 1$, $k = 1$, giving $m + n + k = 19$.
10. **b:** $(1 + px + \frac{p(p-1)}{2}x^2 + \dots)(1 - qx + \frac{q(q-1)}{2}x^2 - \dots)$:
    - Coeff of $x$: $p - q = 1$.
    - Coeff of $x^2$: $\frac{p(p-1)}{2} - pq + \frac{q(q-1)}{2} = \frac{(p - q)^2 - (p + q)}{2} = -2$.
    Plug $p - q = 1$: $1 - (p + q) = -4 \implies p + q = 5$. Solving gives $p = 3,\ q = 2$, so $p^2 + q^2 = 9 + 4 = 13$.
11. **a:** No three consecutive binomial coefficients can ever be in GP (as $({}^nC_k)^2 = {}^nC_{k-1}\,{}^nC_{k+1}$ gives $n + 1 = 0$, impossible), so $p = 0$.
    For $(3^{1/4} + 4^{1/3})^{12}$, $T_{r+1} = {}^{12}C_r \, 3^{(12-r)/4} \, 4^{r/3}$. Rational terms need $4 \mid (12 - r)$ and $3 \mid r$, so $r = 0, 12$.
    Sum $q = 3^3 + 4^4 = 27 + 256 = 283$. Thus $p + q = 0 + 283 = 283$.
12. **a:** $T_{r+1} = {}^nC_r \, 7^{(n-r)/3} \, 11^{r/12}$. For integral terms, $12 \mid r$ and $3 \mid (n - r)$, which holds iff $12 \mid r$ and $3 \mid n$.
    For $183$ integral terms, $r = 0, 12, 24, \dots, 12 \times 182 = 2184$. Since $3 \mid 2184$, the least $n$ is $2184$.
13. **a:** $T_{r+1} = {}^{15}C_r \, 2^{(15-r)/5} \, 5^{r/3}$. Needs $5 \mid (15 - r)$ and $3 \mid r$, so $15 \mid r \implies r = 0, 15$.
    Sum $= {}^{15}C_0 \cdot 2^3 + {}^{15}C_{15} \cdot 5^5 = 8 + 3125 = 3133$.
14. **b:** Extract the coefficient of $x^{70}$ term by term:
    $${}^{98}C_{68} + {}^{97}C_{67} + {}^{96}C_{66} + \dots + {}^{46}C_{16} = {}^{46}C_{30} + {}^{47}C_{30} + \dots + {}^{98}C_{30}$$
    Add and subtract ${}^{46}C_{31}$, then collapse repeatedly using Pascal's identity:
    $$({}^{46}C_{31} + {}^{46}C_{30}) + {}^{47}C_{30} + \dots + {}^{98}C_{30} - {}^{46}C_{31} = {}^{99}C_{31} - {}^{46}C_{31}$$
    By symmetry ${}^{99}C_{31} = {}^{99}C_{68}$ and ${}^{46}C_{31} = {}^{46}C_{15}$, so $p \in \{31, 68\}$ and $q \in \{31, 15\}$. Possible values of $p + q$: $62, 46, 99, \mathbf{83}$.
15. **a:** $T_{r+1} = {}^9C_r \left(\frac{1}{2}\right)^r x^{\frac{2}{3}(9-r) - \frac{2}{5}r} = {}^9C_r \left(\frac{1}{2}\right)^r x^{6 - \frac{16}{15}r}$.
    - For $x^{2/3}$: $6 - \frac{16}{15}r = \frac{2}{3} \implies \frac{16}{15}r = \frac{16}{3} \implies r = 5$. Coeff $= {}^9C_5 \cdot \frac{1}{32} = \frac{126}{32} = \frac{63}{16}$.
    - For $x^{-2/5}$: $6 - \frac{16}{15}r = -\frac{2}{5} \implies \frac{16}{15}r = \frac{32}{5} \implies r = 6$. Coeff $= {}^9C_6 \cdot \frac{1}{64} = \frac{84}{64} = \frac{21}{16}$.
    Sum $= \frac{63 + 21}{16} = \frac{84}{16} = \frac{21}{4}$.
16. **d:** $T_{r+1} = {}^{11}C_r (2x^2)^{11-r} (2^{-1}x^{-1})^r = {}^{11}C_r 2^{11-2r} x^{22-3r}$.
    - For $x^{10}$: $22 - 3r = 10 \implies r = 4$. Coeff $= {}^{11}C_4 \cdot 2^3 = 330 \times 8 = 2640$.
    - For $x^7$: $22 - 3r = 7 \implies r = 5$. Coeff $= {}^{11}C_5 \cdot 2^1 = 462 \times 2 = 924$.
    Absolute difference $= |2640 - 924| = 1716 = 1728 - 12 = 12^3 - 12$.
17. **c:**
    - In $(ax - b^{-1}x^{-2})^{13}$, power is $13 - 3r = 7 \implies r = 2$. Coeff $= (-1)^2 \, {}^{13}C_2 a^{11} b^{-2}$.
    - In $(ax + b^{-1}x^{-2})^{13}$, power is $13 - 3r = -5 \implies r = 6$. Coeff $= {}^{13}C_6 a^7 b^{-6}$.
    Equating: $a^4 b^4 = \frac{{}^{13}C_6}{{}^{13}C_2} = \frac{1716}{78} = 22$.
18. **d:** Put $x = 1$ in $(1 - x)^{100} = 0$: let $S = {}^{100}C_0 - {}^{100}C_1 + \dots - {}^{100}C_{49}$ (the first $50$ terms). By symmetry around the middle term $+{}^{100}C_{50}$:
    $$0 = S + {}^{100}C_{50} + S \implies S = -\frac{{}^{100}C_{50}}{2} = -\frac{1}{2} \cdot \frac{100}{50}\,{}^{99}C_{49} = -{}^{99}C_{49}$$
19. **c:** By Vandermonde's identity, $\sum_{k=0}^{20} ({}^{20}C_k)^2 = \sum_{k=0}^{20} {}^{20}C_k \, {}^{20}C_{20-k} = {}^{40}C_{20}$.
20. **d:** $T_{r+1} = {}^{12}C_r \, 2^{(12-r)/3} \, 3^{r/4}$. Needs $3 \mid (12 - r)$ and $4 \mid r$, so $12 \mid r \implies r = 0, 12$.
    Sum $= 3^3 + 2^4 = 27 + 16 = 43$.
21. **c:** Put $x = 1$: $(1 + 1 - 3)^{2027} = (-1)^{2027} = -1$.
22. **b:** First simplify: $1 + 2x + x^2 = (1 + x)^2$, so $(1 + 2x + x^2)^8 = (1 + x)^{16}$. Number of distinct terms $= 16 + 1 = 17$.
23. **d:** By Pascal's identity, ${}^9C_3 + {}^9C_4 = {}^{10}C_4 = \frac{10 \times 9 \times 8 \times 7}{24} = 210$.
24. **b:** Addition keeps even-indexed terms ($r = 0, 2, 4, 6, 8, 10$), giving $\frac{10}{2} + 1 = 6$ distinct terms (all powers of $x$ and $y$ are whole numbers!).
25. **a:** $T_{r+1} = {}^9C_r (x^2)^{9-r} (-2x^{-1})^r = (-2)^r \, {}^9C_r x^{18-3r}$. Set $18 - 3r = 6 \implies r = 4$. Coefficient $= (-2)^4 \, {}^9C_4 = 16 \times 126 = 2016$.
26. **c:** $T_{r+1} = {}^6C_r \left(\frac{3}{2}x^2\right)^{6-r} \left(-\frac{1}{3x}\right)^r$. Power $12 - 3r = 0 \implies r = 4$. Term $= {}^6C_4 \cdot \frac{9}{4} \cdot \frac{1}{81} = 15 \cdot \frac{1}{36} = \frac{5}{12}$.
27. **b:** Swap terms to read from the beginning of $\left(-\frac{1}{x^2} + 2x\right)^8$ and take $r = 2$:
    $$T'_3 = {}^8C_2 \left(-\frac{1}{x^2}\right)^6 (2x)^2 = 28 \cdot \frac{1}{x^{12}} \cdot 4x^2 = \frac{112}{x^{10}}$$
28. **b:** Coefficient of $x^2$ is ${}^6C_2 a^2 = 15a^2 = 60 \implies a^2 = 4 \implies a = 2$ (since $a > 0$).
29. **d:** Trinomial general term: $\frac{4!}{r_1!\,r_2!\,r_3!}(1)^{r_1}(-2x)^{r_2}(3x^2)^{r_3}$ with $r_1 + r_2 + r_3 = 4$ and $r_2 + 2r_3 = 3$:
    - $(r_1, r_2, r_3) = (1, 3, 0)$: $\frac{24}{6}(-8) = -32$.
    - $(r_1, r_2, r_3) = (2, 1, 1)$: $\frac{24}{2}(-2)(3) = -72$.
    Total coefficient $= -32 - 72 = -104$.
30. **a:** $n = 10$ (even), so middle term is $T_6$ ($r = 5$): ${}^{10}C_5 \left(\frac{x}{2}\right)^5 \left(-\frac{2}{x}\right)^5 = 252(-1) = -252$.
31. **c:** At $x = \frac{1}{4}$, $|a| = 1$ and $|b| = 2 \cdot \frac{1}{4} = \frac{1}{2}$. Compute $m = \frac{(8 + 1)(1/2)}{1 + 1/2} = \frac{9/2}{3/2} = 3$ (exact integer!). Hence $T_3$ and $T_4$ tie with equal maximum magnitude ($T_3 = T_4 = 7$).
32. **b:** Coefficients of $x, x^2, x^3$ are ${}^nC_1, {}^nC_2, {}^nC_3$ (middle index $r = 2$). Using $(n - 2r)^2 = n + 2$: $(n - 4)^2 = n + 2 \implies n^2 - 9n + 14 = 0 \implies (n - 2)(n - 7) = 0$. Since $n \ge 3$, $n = 7$ (check: $7, 21, 35$ are in AP).
33. **a:** $13^{100} = (12 + 1)^{100} = 12\lambda + 1$. Remainder is $1$.
34. **a:** Notice $4^3 = 64 = 63 + 1 = 7(9) + 1$. Thus $4^{51} = (4^3)^{17} = (63 + 1)^{17} = 9\lambda + 1$. Remainder is $1$.
35. **b:** $2^2 = 4 = 5 - 1$. Thus $2^{100} = (2^2)^{50} = (5 - 1)^{50} = 5\lambda + (-1)^{50} = 5\lambda + 1$. Remainder is $1$.
36. **d:** $31^{23} = (30 + 1)^{23} = 100\lambda + 23(30) + 1 = 100\lambda + 691$. Last two digits are $91$.
37. **c:** Write $5^{2n} = 25^n = (1 + 24)^n$:
    $$25^n - 24n - 1 = \left(1 + 24n + {}^nC_2 24^2 + {}^nC_3 24^3 + \dots\right) - 24n - 1 = 24^2 k = 576k$$
    (For $n = 1$: $25 - 24 - 1 = 0$, also divisible by $576$.) Always divisible by $576$.
38. **c:** Split linearly: $2(8 \cdot 2^7) + 2^8 = 16 \cdot 2^7 + 2 \cdot 2^7 = 18 \cdot 128 = 2304$.
39. **b:** Apply $\sum_{r=0}^n \frac{k^r \, {}^nC_r}{r + 1} = \frac{(1 + k)^{n+1} - 1}{k(n + 1)}$ with $k = 2,\ n = 6$:
    $$\frac{(1 + 2)^7 - 1}{2 \times 7} = \frac{2187 - 1}{14} = \frac{2186}{14} = \frac{1093}{7}$$
40. **a:** Compare the coefficient of $x^{10}$ on both sides of $(1 + x)^{10}(1 - x)^{10} = (1 - x^2)^{10}$:
    - Left side: $\sum_{r=0}^{10} {}^{10}C_{10-r} (-1)^r {}^{10}C_r = \sum_{r=0}^{10} (-1)^r ({}^{10}C_r)^2$.
    - Right side: coefficient of $(x^2)^5$ in $(1 - x^2)^{10}$ is $(-1)^5 \, {}^{10}C_5 = -252$.
