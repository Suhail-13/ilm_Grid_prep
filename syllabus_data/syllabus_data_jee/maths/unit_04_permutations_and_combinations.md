# Unit 4: Permutations and Combinations (Sequence 05 of 14 — Official Unit 04)

*(Prerequisite Note: This unit requires **zero** prior Class 11 or Class 12 Mathematics. Everything is built from scratch using basic Class 10 arithmetic, multiplication, addition, and everyday examples. Mastering systematic counting here directly unlocks Unit 05 Binomial Theorem and Unit 13 Probability.)*

## Complete List of JEE Main Topics in Unit 4

- The fundamental principle of counting (addition and multiplication rules)
- Permutations and combinations
- Meaning of $P(n,r)$ and $C(n,r)$
- Simple applications

*(Note: For a smooth transition from Class 10 Mathematics with zero prior Class 11/12 background, these official syllabus items are organized into 5 clear, progressive topics: Topic 4.1 through Topic 4.5.)*

---

## Topic 4.1: Fundamental Principle of Counting (Addition & Multiplication Rules) & Factorial Notation

### Full Detailed Explanation

#### Everyday Intuition
Suppose you are getting dressed in the morning and have **3 shirts** (Red, Blue, White) and **2 pairs of trousers** (Black, Grey). How many different outfits can you wear?
You could list every pair by hand: (Red, Black), (Red, Grey), (Blue, Black), (Blue, Grey), (White, Black), (White, Grey) — that is **6 outfits**. Notice $3 \times 2 = 6$! Because choosing a shirt **AND** choosing trousers are two required steps to complete one outfit, you **multiply** the choices.

Now suppose instead you want to travel from your home to a bookshop using **either** one of **3 bus routes** **OR** one of **2 metro lines**. You only pick **one** ride to reach the bookshop, not both! Total ways $= 3 + 2 = 5$. When choices are alternative ways to finish the *entire* job, you **add** the choices.

That simple difference — **AND means multiply, OR means add** — is the entire backbone of Permutations and Combinations!

#### Step-by-Step Concept Mechanism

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

1. **Fundamental Principle of Multiplication (Rule of Product):**
   - If a task requires doing **Job A** in $m$ ways, **AND** then (for every choice of Job A) doing **Job B** in $n$ ways, then the combined task (A followed by B) can be done in $m \times n$ ways.
   - This extends to any number of steps: if step 1 has $m_1$ ways, step 2 has $m_2$ ways, ..., step $k$ has $m_k$ ways, total ways $= m_1 \times m_2 \times \dots \times m_k$.
   - *Box-Filling (Slot) Method:* Draw one blank box for each position/choice, write the number of valid options inside each box, and multiply all boxes together! Always fill the **most restricted box first** (e.g., first digit of a number cannot be $0$, last digit of an even number must be even).

2. **Fundamental Principle of Addition (Rule of Sum):**
   - If a task can be completed in **either** $m$ ways (Case 1) **OR** $n$ ways (Case 2), and the two cases share **no common outcome** (they are **mutually exclusive** / non-overlapping), then the task can be completed in $m + n$ ways.
   - If two cases DO overlap, subtract the overlap once (Inclusion–Exclusion): $\text{Total} = n(A) + n(B) - n(A \cap B)$.

3. **Factorial Notation ($n!$):**
   - Often in counting, you multiply consecutive natural numbers going down to $1$. Mathematicians invented a short symbol called **factorial**, written $n!$ (or $\lfloor n$ in older Indian textbooks):
     $$n! = n \times (n - 1) \times (n - 2) \times \dots \times 3 \times 2 \times 1$$
   - Quick values every JEE student should know on sight:
     - $0! = 1$ (by definition, because there is exactly $1$ way to arrange zero objects: do nothing! Also makes all formulas stay consistent.)
     - $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$, $7! = 5040$, $8! = 40320$.
   - Factorials are **only** defined for whole numbers ($n = 0, 1, 2, 3, \dots$). Never take the factorial of a negative number or a fraction!
   - Key peeling trick: $n! = n \cdot (n - 1)! = n(n - 1)(n - 2)!$. For example, $\frac{10!}{8!} = \frac{10 \times 9 \times 8!}{8!} = 90$.

4. **Exponent of a Prime $p$ in $n!$ (Legendre's Formula — Super Frequent in JEE Main!):**
   - Suppose a question asks: "What is the largest $n$ such that $7^n$ divides $101!$?"
   - Write out $101! = 1 \times 2 \times 3 \times \dots \times 101$.
   - Multiples of $7$ contribute one factor of $7$ each: there are $\lfloor 101/7 \rfloor = 14$ such numbers.
   - Multiples of $7^2 = 49$ contribute **one extra** factor of $7$ each (we already counted their first $7$ above!): there are $\lfloor 101/49 \rfloor = 2$ such numbers ($49$ and $98$).
   - Multiples of $7^3 = 343$ contribute nothing because $343 > 101$.
   - Total factors of $7$ in $101!$ $= 14 + 2 = 16$!
   - Here $\lfloor x \rfloor$ (or $[x]$) means the **greatest integer less than or equal to $x$** (just drop the decimal part for positive numbers: $\lfloor 14.42 \rfloor = 14$).
   - **What if the base is NOT prime** (like $40$ or $12$ or $10$)? Prime-factorize it first! For example, $40 = 2^3 \times 5^1$. To build one copy of $40$, you need **three** $2$s and **one** $5$. Count $v_2(n!)$ and $v_5(n!)$ separately; the maximum number of $40$s is $\min\left(\left\lfloor \frac{v_2}{3} \right\rfloor, v_5\right)$!

5. **Counting Factors (Divisors) of a Number:**
   - Every natural number $N > 1$ has a unique prime factorization $N = p_1^{a} p_2^{b} p_3^{c} \dots$.
   - Any positive divisor $d$ of $N$ must pick:
     - exponent of $p_1$ from $\{0, 1, \dots, a\}$ $\to (a + 1)$ choices,
     - **AND** exponent of $p_2$ from $\{0, 1, \dots, b\}$ $\to (b + 1)$ choices,
     - **AND** exponent of $p_3$ from $\{0, 1, \dots, c\}$ $\to (c + 1)$ choices.
   - By the Multiplication Rule: **Total divisors $= (a + 1)(b + 1)(c + 1) \dots$**!

#### Formulas, Symbols & Conditions
- Multiplication Rule (independent sequential steps):
$$\text{Total ways} = m_1 \times m_2 \times \dots \times m_k$$
- Addition Rule (mutually exclusive cases, zero overlap):
$$\text{Total ways} = m_1 + m_2 + \dots + m_k$$
- Factorial ($n \in \mathbb{W} = \{0, 1, 2, \dots\}$):
$$n! = n(n - 1)(n - 2)\cdots 2 \cdot 1, \qquad 0! = 1, \qquad n! = n \cdot (n - 1)!$$
- Legendre's Formula (highest power of a **prime** $p$ dividing $n!$, denoted $E_p(n!)$ or $v_p(n!)$):
$$E_p(n!) = \left\lfloor \frac{n}{p} \right\rfloor + \left\lfloor \frac{n}{p^2} \right\rfloor + \left\lfloor \frac{n}{p^3} \right\rfloor + \dots$$
  Stop as soon as $p^k > n$. (Only works directly when $p$ is **prime**!)
- Divisor formulas for $N = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k}$ (distinct primes $p_i$, whole numbers $a_i \ge 0$):
  - Total number of positive divisors: $(a_1 + 1)(a_2 + 1)\cdots(a_k + 1)$
  - Sum of all positive divisors: $\left(\frac{p_1^{a_1 + 1} - 1}{p_1 - 1}\right)\left(\frac{p_2^{a_2 + 1} - 1}{p_2 - 1}\right)\cdots\left(\frac{p_k^{a_k + 1} - 1}{p_k - 1}\right)$
  - Number of **odd** divisors (when $p_1 = 2$): set $2$'s exponent to $0$, giving $(a_2 + 1)\cdots(a_k + 1)$.
  - Number of **even** divisors (when $p_1 = 2$, $a_1 \ge 1$): $2$'s exponent must be $\ge 1$, giving $a_1(a_2 + 1)\cdots(a_k + 1)$.
- Useful factorial telescoping identity:
$$r \cdot r! = (r + 1 - 1)r! = (r + 1)! - r!$$
$$\sum_{r=1}^{n} r \cdot r! = (n + 1)! - 1$$

#### Common Mistakes & Traps
- **Trap 1 (Adding instead of multiplying, or vice versa):** Ask yourself one question: *"After doing Step A, is the task finished?"* If **NO** (you still need Step B), multiply. If **YES** (Step A and Step B are complete alternatives), add.
- **Trap 2 (Leading zero in multi-digit numbers):** A "3-digit number" CANNOT start with $0$ (for example, $045$ is a 2-digit number, not 3-digit!). When forming even numbers or multiples of $5$ **without repetition** using a digit set that contains $0$, **ALWAYS split into two cases**: Case 1 (`0` at units place) and Case 2 (non-zero even digit / `5` at units place).
- **Trap 3 (Using Legendre's formula on a composite number):** $\lfloor 50/6 \rfloor + \lfloor 50/36 \rfloor = 8 + 1 = 9$ is **completely wrong** for $6^n$ dividing $50!$ (because $6 = 2 \times 3$ can come from $2 \times 3$, not just multiples of $6$!). The true answer is $E_3(50!) = 22$! Always factor into primes first.
- **Trap 4 (Simplifying factorials wrongly):** $(a + b)! \neq a! + b!$, $(2n)! \neq 2 \cdot n!$, and $\frac{6!}{3!} \neq 2!$. Always write out factors explicitly before cancelling!
- **Trap 5 (Counting trailing zeroes):** Trailing zeroes come from pairs of $2 \times 5 = 10$. Since $n!$ always has far more $2$s than $5$s, the number of trailing zeroes in $n!$ is simply $E_5(n!)$.

#### JEE Main Speed Shortcuts
- **Repeated Division Shortcut for Legendre's Formula:** To find $E_p(n!)$, just keep dividing the *quotient* by $p$ and ignoring remainders! Example for $E_3(50!)$: $50 \div 3 = 16$, $16 \div 3 = 5$, $5 \div 3 = 1$. Add quotients: $16 + 5 + 1 = 22$! (No need to compute $3^2, 3^3, 3^4$!)
- **Telescoping $r \cdot r!$:** Whenever you see $1 \cdot 1! + 2 \cdot 2! + \dots + n \cdot n!$, immediately write $(n + 1)! - 1$. (Remember ${}^rP_r = r!$.)
- **Prime-Factor Divisor Shortcut:** If a problem asks for divisors of the form $4n + 1$, check each prime's remainder mod $4$: $2$ must have power $0$, primes $\equiv 1 \pmod 4$ can take *any* power, and primes $\equiv 3 \pmod 4$ must have an **even** total sum of exponents (since $(-1)^{\text{even}} = +1$).

---

### Solved Examples (Topic 4.1)

#### Example 1 (Basic Foundation)
**Question:** From City A to City B there are $3$ roads, and from City B to City C there are $4$ roads. There are also $2$ direct flights from City A to City C. In how many ways can a traveller go from City A to City C?
**Solution:**
- Step 1: Identify the two mutually exclusive routes from A to C: **Case 1 (via B)** OR **Case 2 (direct flight)**.
- Step 2: Case 1 requires choosing a road A $\to$ B ($3$ ways) **AND** a road B $\to$ C ($4$ ways). By the Multiplication Rule: $3 \times 4 = 12$ ways.
- Step 3: Case 2 has $2$ direct flights.
- Step 4: By the Addition Rule (since you cannot simultaneously take a road via B and a direct flight): Total $= 12 + 2 = 14$ ways.

#### Example 2 (Basic Foundation)
**Question:** How many 3-digit **even** numbers can be formed using the digits $\{0, 1, 2, 3, 4, 5\}$ if repetition of digits is **not** allowed?
**Solution:**
- Step 1: Because $0$ is available and cannot sit in the hundreds place, split into two disjoint cases based on the units digit.
- Step 2: **Case 1 (Units digit is $0$):** Units place has $1$ choice (`0`). Hundreds place can take any of the remaining $5$ non-zero digits (`1,2,3,4,5`). Tens place can take any of the remaining $4$ digits. Ways $= 5 \times 4 \times 1 = 20$.
- Step 3: **Case 2 (Units digit is $2$ or $4$):** Units place has $2$ choices. Hundreds place cannot be $0$ and cannot be the chosen units digit, leaving $6 - 2 = 4$ choices. Tens place can now include $0$ and takes any of the remaining $4$ digits. Ways $= 4 \times 4 \times 2 = 32$.
- Step 4: By the Addition Rule: Total $= 20 + 32 = 52$ numbers.

#### Example 3 (Application)
**Question:** (a) Find $x$ if $\frac{1}{6!} + \frac{1}{7!} = \frac{x}{8!}$. (b) Evaluate $\frac{10!}{8!\,2!}$.
**Solution:**
- Step 1: Multiply the equation in (a) throughout by $8!$: $\frac{8!}{6!} + \frac{8!}{7!} = x$.
- Step 2: Peel factorials: $\frac{8!}{6!} = \frac{8 \times 7 \times 6!}{6!} = 56$, and $\frac{8!}{7!} = \frac{8 \times 7!}{7!} = 8$.
- Step 3: Therefore $x = 56 + 8 = 64$.
- Step 4: For (b), peel $10!$ down to $8!$: $\frac{10 \times 9 \times 8!}{8! \times 2 \times 1} = \frac{90}{2} = 45$.

#### Example 4 (Application)
**Question:** Find the largest natural number $n$ such that $12^n$ divides $30!$.
**Solution:**
- Step 1: Prime-factorize $12 = 2^2 \times 3^1$. For $12^n = 2^{2n} \cdot 3^n$ to divide $30!$, we need $2n \le E_2(30!)$ AND $n \le E_3(30!)$.
- Step 2: Compute $E_2(30!)$ by repeated division: $30 \div 2 = 15$, $15 \div 2 = 7$, $7 \div 2 = 3$, $3 \div 2 = 1$. Sum $= 15 + 7 + 3 + 1 = 26$. Thus $2n \le 26 \implies n \le 13$.
- Step 3: Compute $E_3(30!)$ by repeated division: $30 \div 3 = 10$, $10 \div 3 = 3$, $3 \div 3 = 1$. Sum $= 10 + 3 + 1 = 14$. Thus $n \le 14$.
- Step 4: Both conditions must hold simultaneously, so $n = \min(13, 14) = 13$.

#### Example 5 (JEE Main Style)
**Question:** For the number $N = 1800$, find: (i) total positive divisors, (ii) odd divisors, (iii) even divisors, (iv) proper divisors (excluding $1$ and $N$), and (v) sum of all positive divisors.
**Solution:**
- Step 1: Prime-factorize $1800 = 18 \times 100 = (2 \cdot 3^2)(2^2 \cdot 5^2) = 2^3 \cdot 3^2 \cdot 5^2$.
- Step 2: (i) Total divisors $= (3 + 1)(2 + 1)(2 + 1) = 4 \times 3 \times 3 = 36$.
- Step 3: (ii) Odd divisors must have exponent of $2$ equal to $0$ ($1$ choice): $1 \times (2 + 1)(2 + 1) = 9$.
- Step 4: (iii) Even divisors must have exponent of $2$ in $\{1, 2, 3\}$ ($3$ choices): $3 \times (2 + 1)(2 + 1) = 27$. (Quick check: $9 + 27 = 36$!)
- Step 5: (iv) Excluding $1$ and $1800$: $36 - 2 = 34$.
- Step 6: (v) Sum of divisors $= (1 + 2 + 4 + 8)(1 + 3 + 9)(1 + 5 + 25) = 15 \times 13 \times 31 = 195 \times 31 = 6045$.

---

### Try These (Topic 4.1)

1. **[Conceptual]** A student has $5$ shirts, $3$ pairs of trousers, and $2$ belts. How many complete outfits (1 shirt, 1 pair of trousers, 1 belt) can be formed?
a) $10$
b) $25$
c) $30$
d) $15$

2. **[Conceptual]** Between Town P and Town Q, there are $4$ different bus routes and $3$ different train routes. In how many ways can a person travel from P to Q using a single mode of transport?
a) $7$
b) $12$
c) $1$
d) $14$

3. **[Conceptual]** How many 3-digit numbers can be formed using the digits $\{1, 2, 3, 4, 5\}$ if repetition of digits is **allowed**?
a) $60$
b) $125$
c) $15$
d) $243$

4. **[Conceptual]** How many 3-digit **odd** numbers can be formed using the digits $\{1, 2, 3, 4, 5\}$ if repetition of digits is **not** allowed?
a) $24$
b) $36$
c) $60$
d) $75$

5. **[Conceptual]** The value of $\dfrac{9! - 8!}{7!}$ is equal to:
a) $8$
b) $56$
c) $64$
d) $72$

6. **[Conceptual]** If $\dfrac{1}{8!} + \dfrac{1}{9!} = \dfrac{x}{10!}$, then the value of $x$ is:
a) $90$
b) $99$
c) $100$
d) $110$

7. **[Conceptual]** The total number of positive divisors of $360$ (including $1$ and $360$) is:
a) $18$
b) $20$
c) $24$
d) $30$

8. **[Conceptual]** How many trailing zeroes appear at the end of $50!$?
a) $10$
b) $11$
c) $12$
d) $13$

9. **[Conceptual]** What is the largest natural number $n$ such that $6^n$ divides $25!$?
a) $4$
b) $8$
c) $10$
d) $12$

10. **[Conceptual]** A quiz contains $5$ True/False questions. Assuming every question must be answered, how many distinct answer sheets are possible?
a) $10$
b) $25$
c) $32$
d) $64$

11. **[JEE Main 2026 Jan — 21 Jan Shift 2]** The largest $n \in \mathbb{N}$ for which $7^n$ divides $101!$ is:
a) $16$
b) $15$
c) $18$
d) $19$

12. **[JEE Main 2026 Jan — 24 Jan Shift 2]** The largest value of $n$ for which $40^n$ divides $60!$ is:
a) $11$
b) $12$
c) $14$
d) $13$

13. **[JEE Main 2025 Apr]** The largest $n \in \mathbb{N}$ such that $3^n$ divides $50!$ is:
a) $21$
b) $22$
c) $20$
d) $23$

14. **[JEE Main 2021 Aug — 26 Aug Shift 1]** If $1 \cdot {}^1P_1 + 2 \cdot {}^2P_2 + 3 \cdot {}^3P_3 + \dots + 15 \cdot {}^{15}P_{15} = {}^qP_r - s$, with $0 \le s \le 1$, then ${}^{q+s}C_{r-s}$ is equal to:
a) $120$
b) $136$
c) $153$
d) $105$

15. **[JEE Main 2021 Feb — 26 Feb Shift 2]** A natural number has prime factorization $n = 2^x 3^y 5^z$, where $y$ and $z$ satisfy $y + z = 5$, $y^{-1} + z^{-1} = \dfrac{5}{6}$, and $y > z$. Then the number of odd divisors of $n$, including $1$, is:
a) $11$
b) $6x$
c) $12$
d) $6$

### Answer Key (Topic 4.1)

1. c
2. a
3. b
4. b
5. c
6. c
7. c
8. c
9. c
10. c
11. a
12. c
13. b
14. b
15. c

### Step-by-Step Solutions (Topic 4.1)

1. **c:** Selecting a shirt **AND** trousers **AND** a belt are three required steps: $5 \times 3 \times 2 = 30$.
2. **a:** Taking a bus **OR** a train are mutually exclusive choices to complete the journey: $4 + 3 = 7$.
3. **b:** Each of the $3$ digit places (hundreds, tens, units) has $5$ independent choices because repetition is allowed: $5 \times 5 \times 5 = 125$.
4. **b:** Fill the restricted units place first: must be from $\{1, 3, 5\}$ ($3$ choices). No repetition leaves $4$ choices for the hundreds place and $3$ choices for the tens place. Total $= 3 \times 4 \times 3 = 36$.
5. **c:** Factor out $8!$ from the numerator: $\frac{8!(9 - 1)}{7!} = \frac{(8 \times 7!) \times 8}{7!} = 8 \times 8 = 64$.
6. **c:** Multiply both sides by $10!$: $x = \frac{10!}{8!} + \frac{10!}{9!} = (10 \times 9) + 10 = 90 + 10 = 100$.
7. **c:** Prime-factorize $360 = 36 \times 10 = (2^2 \cdot 3^2)(2 \cdot 5) = 2^3 \cdot 3^2 \cdot 5^1$. Total positive divisors $= (3 + 1)(2 + 1)(1 + 1) = 4 \times 3 \times 2 = 24$.
8. **c:** Trailing zeroes equal $E_5(50!) = \lfloor 50/5 \rfloor + \lfloor 50/25 \rfloor = 10 + 2 = 12$ (since $E_2(50!) > 12$ always).
9. **c:** Factor $6 = 2 \times 3$. Compute $E_2(25!) = 12 + 6 + 3 + 1 = 22$ and $E_3(25!) = 8 + 2 = 10$. The limiting prime is $3$, so largest $n = \min(22, 10) = 10$.
10. **c:** Each of the $5$ questions has $2$ independent choices (True or False). By the Multiplication Rule: $2 \times 2 \times 2 \times 2 \times 2 = 2^5 = 32$.
11. **a:** $7$ is prime, so apply Legendre's formula directly: $E_7(101!) = \lfloor 101/7 \rfloor + \lfloor 101/49 \rfloor + \lfloor 101/343 \rfloor = 14 + 2 + 0 = 16$.
12. **c:** Prime-factorize $40 = 2^3 \times 5^1$. Compute $E_2(60!) = 30 + 15 + 7 + 3 + 1 = 56$ and $E_5(60!) = 12 + 2 = 14$. We need $3n \le 56$ (so $n \le 18$) AND $n \le 14$. The binding constraint is $n \le 14$, so the largest value is $n = 14$.
13. **b:** $3$ is prime. By repeated division: $50 \div 3 = 16$, $16 \div 3 = 5$, $5 \div 3 = 1$. Total $E_3(50!) = 16 + 5 + 1 = 22$.
14. **b:** Notice ${}^rP_r = r!$, so the sum is $\sum_{r=1}^{15} r \cdot r! = \sum_{r=1}^{15} [(r + 1)! - r!]$. All middle terms cancel in pairs (telescoping sum), leaving $16! - 1! = 16! - 1 = {}^{16}P_{16} - 1$. Comparing with ${}^qP_r - s$ ($0 \le s \le 1$) gives $q = 16, r = 16, s = 1$. Therefore ${}^{q+s}C_{r-s} = {}^{17}C_{15} = {}^{17}C_2 = \frac{17 \times 16}{2} = 136$.
15. **c:** From $\frac{1}{y} + \frac{1}{z} = \frac{y + z}{yz} = \frac{5}{6}$ and $y + z = 5$, we get $yz = 6$. Solving $y + z = 5$ and $yz = 6$ with $y > z$ gives $y = 3, z = 2$. For an odd divisor of $n = 2^x \cdot 3^3 \cdot 5^2$, the exponent of $2$ must be $0$ ($1$ choice), while $3$ has $3 + 1 = 4$ choices and $5$ has $2 + 1 = 3$ choices. Total odd divisors $= 1 \times 4 \times 3 = 12$.

---

## Topic 4.2: Permutations $P(n,r)$ — Arrangements of Distinct Objects, Numbers & Restrictions (String/Gap Methods)

### Full Detailed Explanation

#### Everyday Intuition
Imagine **5 friends** (A, B, C, D, E) lining up for a group photo where only **3 chairs** are available in the front row. Notice that putting `(A, B, C)` from left to right creates a **different photo** from `(C, B, A)` — here **order matters**!
An ordered arrangement of objects is called a **permutation**.
- How many choices for Chair 1? **5 friends**.
- Once Chair 1 is filled, how many choices for Chair 2? **4 friends**.
- Once Chair 2 is filled, how many choices for Chair 3? **3 friends**.
By the Multiplication Rule, total photos $= 5 \times 4 \times 3 = 60$! That number is written $P(5, 3)$ or ${}^5P_3$.

#### Step-by-Step Concept Mechanism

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

1. **Deriving $P(n, r)$ (or ${}^nP_r$) from Scratch:**
   - Suppose you have $n$ **distinct** objects and want to arrange $r$ of them in a row ($0 \le r \le n$).
   - Place 1 has $n$ choices, Place 2 has $(n - 1)$ choices, ..., Place $r$ has $(n - r + 1)$ choices.
   - Multiply and rewrite using factorials by multiplying top and bottom by $(n - r)!$:
     $${}^nP_r = n(n - 1)(n - 2)\cdots(n - r + 1) = \frac{n!}{(n - r)!}$$
   - Special cases:
     - ${}^nP_0 = \frac{n!}{n!} = 1$ (one way to arrange zero objects).
     - ${}^nP_1 = n$.
     - ${}^nP_n = \frac{n!}{0!} = n!$ (arranging ALL $n$ distinct objects in a row).

2. **String (Bundle / Tie) Method — "ALWAYS Together":**
   - To keep a specific group of $k$ objects always next to each other, **tie them inside one bag** and treat the bag as **1 super-object**.
   - Step 1: Arrange the remaining $(n - k)$ objects plus the $1$ bag $= (n - k + 1)$ units in $(n - k + 1)!$ ways.
   - Step 2: Untie the bag and arrange the $k$ objects *inside* it in $k!$ ways.
   - Total $= (n - k + 1)! \times k!$.

3. **Complement Method — "ALL NOT Together" vs Gap Method — "NO TWO Together":**
   - **CRITICAL DISTINCTION for 3 or more restricted objects!**
     - **"All 3 vowels NEVER come together"** (meaning 2 vowels together is allowed, just not all 3 at once!) $\implies$ Use **Complement**: $\text{Total} - (\text{All 3 tied together})$.
     - **"NO two vowels come together"** (meaning not even 2 vowels may touch!) $\implies$ Use **Gap Method**:
       1. First arrange the $m$ unrestricted objects in $m!$ ways.
       2. This creates $(m + 1)$ gaps (including the two ends!).
       3. Place the $k$ restricted objects into $k$ of those $(m + 1)$ gaps in ${}^{m+1}P_k$ ways (only possible if $k \le m + 1$).
       4. Total $= m! \times {}^{m+1}P_k$.
   - *Note:* When there are only **2** restricted objects (say A and B), "never together" and "no two together" mean the exact same thing — both methods give the exact same answer!

4. **Alternating Rows:**
   - Suppose $n$ boys and $n$ girls must alternate (`B G B G ...` OR `G B G B ...`). There are **$2$** starting patterns, and within each pattern boys fill $n$ spots ($n!$) and girls fill $n$ spots ($n!$). Total $= 2 \times (n!)^2$.
   - If counts differ by $1$ (e.g., $n + 1$ boys and $n$ girls), the row **must** start and end with the larger group (`B G B G ... B`): only **$1$** pattern! Total $= (n + 1)! \times n!$.

5. **Circular Permutations (Round Table vs Necklace):**
   - In a straight line, `A-B-C`, `B-C-A`, and `C-A-B` are $3$ different arrangements. Around a **round table** (with no fixed seat labels), rotating everyone one chair clockwise keeps every person's left and right neighbor identical — so all $n$ rotations count as **1** arrangement!
   - Therefore, $n$ distinct people around a circular table can sit in $\frac{n!}{n} = (n - 1)!$ ways!
   - **Rule of Thumb for Gap Method on a Circle:** Arrange the first $m$ people around the circle in $(m - 1)!$ ways. Now **all $m$ gaps are distinct** (because they sit between specific named people!), and there are **$m$ gaps** (NOT $m + 1$!). Place $k$ restricted people in ${}^mP_k$ ways!
   - **Necklace / Garland (Flip Symmetry):** If you can flip a circular ring upside down (clockwise and anticlockwise look identical, like a garland of beads or a keychain), divide by $2$ (for $n \ge 3$): $\frac{(n - 1)!}{2}$.

#### Formulas, Symbols & Conditions
- Linear permutations of $r$ distinct items from $n$ distinct items ($0 \le r \le n$, whole numbers):
$$P(n, r) = {}^nP_r = \frac{n!}{(n - r)!} = n(n - 1)\cdots(n - r + 1)$$
- All $n$ distinct items in a row: ${}^nP_n = n!$, and ${}^nP_0 = 1$.
- Specific $k$ items always together (String Method):
$$(n - k + 1)! \times k!$$
- All $k$ items **not** all together simultaneously (Complement):
$$n! - (n - k + 1)! \times k!$$
- **No two** of $k$ restricted items adjacent, with $m$ other distinct items (Gap Method, $k \le m + 1$):
$$m! \times {}^{m+1}P_k$$
- Circular permutations of $n$ distinct items ($n \ge 1$):
  - Clockwise $\neq$ anticlockwise (round table, labeled chairs NOT used): $(n - 1)!$
  - Clockwise $=$ anticlockwise (necklace/garland, $n \ge 3$): $\frac{(n - 1)!}{2}$
- Gap Method around a circle ($m$ unrestricted, $k$ restricted, $k \le m$):
$$(m - 1)! \times {}^mP_k$$
- Number of arrangements where a specific item is always **included** (choosing $r$ from $n$ distinct items): fix it in $1$ of $r$ spots ($r$ ways), arrange remaining $(r - 1)$ from $(n - 1)$ items $\implies r \cdot {}^{n-1}P_{r-1}$.
- Number of arrangements where a specific item is always **excluded**: ${}^{n-1}P_r$.

#### Common Mistakes & Traps
- **Trap 1 (Forgetting internal $k!$ in String Method):** Tying `A, E` together gives $4!$ arrangements of the units, NOT the final answer! Always multiply by the internal arrangement $2!$ inside the bundle.
- **Trap 2 (Confusing "all vowels never together" with "no two vowels together"):** For 3 vowels `A, E, U` in `DAUGHTER`, `D A G E U H T R` has `E, U` together, which IS allowed under "all vowels never together", but NOT allowed under "no two vowels together". Read every single word!
- **Trap 3 (Using $(m + 1)$ gaps on a circle):** In a line, $4$ boys create $5$ gaps (`_ B _ B _ B _ B _`). In a circle, the two outer gaps merge into one! So $4$ boys around a round table create only **$4$** gaps, NOT $5$!
- **Trap 4 (Dividing a round table by $2$):** Humans seated at a dinner table have a left hand and a right hand — flipping the table upside down is NOT allowed! Only divide by $2$ for symmetric physical objects like beads, flowers in a garland, or pearls on a necklace.
- **Trap 5 (Leading zero when making numbers):** When counting 5-digit numbers $> 40000$ divisible by $5$ without repetition, the choice of first digit affects whether `5` is still available for the units digit! Split cases whenever two restrictions share the same digit (like `5` being both $> 4$ and divisible by $5$, or `0` being both even and forbidden at the front!).

#### JEE Main Speed Shortcuts
- **Overlapping Restriction Rule:** If digit `5` can be used in the first place (`> 4`) AND in the last place (divisible by `5`), break immediately into Case 1 (`first = 5`) and Case 2 (`first = 7 or 9`). Never guess a single product!
- **Verify `r` in ${}^nP_r$ by direct factors:** Don't expand factorials when solving ${}^nP_2 = 72$. Just find two consecutive integers multiplying to $72$: $9 \times 8 \implies n = 9$! Similarly, ${}^nP_3 = 210 \implies 7 \times 6 \times 5 \implies n = 7$.
- **Disjoint Union Check:** If a question says "either Condition A **or** Condition B", check whether `A ∩ B` is empty! For 5 boys and 4 girls, "all boys together" and "no two boys together" cannot both happen — so simply add them!

---

### Solved Examples (Topic 4.2)

#### Example 1 (Basic Foundation)
**Question:** (a) Evaluate ${}^8P_3$. (b) Find $n$ if ${}^nP_2 = 72$.
**Solution:**
- Step 1: By definition, ${}^8P_3$ multiplies $3$ consecutive integers descending from $8$: $8 \times 7 \times 6 = 336$.
- Step 2: For ${}^nP_2 = 72$, write $n(n - 1) = 72$.
- Step 3: Recognize two consecutive natural numbers whose product is $72$: $9 \times 8 = 72$.
- Step 4: Comparing gives $n = 9$ (reject negative root $-8$ since $n \in \mathbb{N}$).

#### Example 2 (Basic Foundation)
**Question:** In how many ways can $5$ distinct books A, B, C, D, E be arranged on a shelf so that: (i) there is no restriction, (ii) A and B are always together, (iii) A and B are never together?
**Solution:**
- Step 1: (i) Unrestricted arrangement of $5$ distinct books $= 5! = 120$.
- Step 2: (ii) Use the **String Method**: tie `(AB)` into one bundle. Now arrange $4$ units: `(AB), C, D, E` in $4! = 24$ ways. Inside the bundle, A and B can swap in $2! = 2$ ways. Total $= 24 \times 2 = 48$.
- Step 3: (iii) Use the **Complement**: $\text{Total} - (\text{A and B together}) = 120 - 48 = 72$.
- Step 4: Quick cross-check via Gap Method: arrange `C, D, E` in $3! = 6$ ways (creates $4$ gaps); place A, B in ${}^4P_2 = 12$ ways. $6 \times 12 = 72$! Exact match!

#### Example 3 (Application)
**Question:** How many 4-digit numbers greater than $3000$ can be formed using the digits $\{1, 2, 3, 4, 5\}$ without repetition?
**Solution:**
- Step 1: Draw $4$ boxes: `[Th] [H] [T] [U]`.
- Step 2: To be strictly greater than $3000$, the thousands digit must be from $\{3, 4, 5\}$ ($3$ choices). Note there is no `0` and no restriction on the units digit!
- Step 3: After placing the thousands digit, $4$ digits remain for the last $3$ places, giving ${}^4P_3 = 4 \times 3 \times 2 = 24$ ways.
- Step 4: Total $= 3 \times 24 = 72$ numbers.

#### Example 4 (Application)
**Question:** In how many ways can $5$ boys and $3$ girls stand in a row so that **no two girls** stand next to each other?
**Solution:**
- Step 1: Since we forbid even a pair of girls from touching, use the **Gap Method**.
- Step 2: Arrange the $5$ boys first in a line: $5! = 120$ ways.
- Step 3: This creates $5 + 1 = 6$ gaps: `_ B1 _ B2 _ B3 _ B4 _ B5 _`.
- Step 4: Place the $3$ distinct girls into $3$ of these $6$ gaps: ${}^6P_3 = 6 \times 5 \times 4 = 120$ ways.
- Step 5: By the Multiplication Rule: Total $= 120 \times 120 = 14400$.

#### Example 5 (JEE Main Style)
**Question:** Find the number of ways: (i) $6$ distinct people can sit around a round table, (ii) $6$ distinct people can sit around a round table if $2$ specific friends A and B always sit together, (iii) if A and B never sit together, and (iv) $6$ distinct beads can be strung on a necklace.
**Solution:**
- Step 1: (i) Circular permutation of $6$ distinct people $= (6 - 1)! = 5! = 120$.
- Step 2: (ii) Tie `(AB)` into one bundle. Now $5$ units sit around a circle in $(5 - 1)! = 4! = 24$ ways. Inside the bundle, A and B swap in $2! = 2$ ways. Total $= 24 \times 2 = 48$.
- Step 3: (iii) Complement: $120 - 48 = 72$. (Check via circular gap method: $4$ others sit in $3! = 6$ ways creating $4$ gaps; place A, B in ${}^4P_2 = 12$ ways $\implies 6 \times 12 = 72$!)
- Step 4: (iv) A necklace can be flipped over, so clockwise and anticlockwise arrangements are identical: $\frac{(6 - 1)!}{2} = \frac{120}{2} = 60$.

---

### Try These (Topic 4.2)

1. **[Conceptual]** The value of ${}^6P_3$ is:
a) $20$
b) $60$
c) $120$
d) $216$

2. **[Conceptual]** If ${}^nP_4 = 12 \cdot {}^nP_2$ (with $n \ge 4$), then $n$ equals:
a) $4$
b) $5$
c) $6$
d) $7$

3. **[Conceptual]** How many distinct 5-letter words (with or without meaning) can be formed using all letters of `SMART` without repetition?
a) $24$
b) $60$
c) $120$
d) $240$

4. **[Conceptual]** How many arrangements of all letters of `ANGLE` keep both vowels (`A` and `E`) **always together**?
a) $24$
b) $48$
c) $72$
d) $96$

5. **[Conceptual]** How many arrangements of all letters of `ANGLE` keep the two vowels (`A` and `E`) **never together**?
a) $48$
b) $60$
c) $72$
d) $84$

6. **[Conceptual]** In how many ways can $4$ boys and $3$ girls stand in a row so that **no two girls** are adjacent?
a) $144$
b) $576$
c) $1440$
d) $2880$

7. **[Conceptual]** In how many ways can $4$ boys and $4$ girls sit in a row such that boys and girls **alternate**?
a) $576$
b) $1152$
c) $1440$
d) $2880$

8. **[Conceptual]** In how many ways can $7$ distinct people be seated around a round table?
a) $5040$
b) $720$
c) $360$
d) $120$

9. **[Conceptual]** In how many distinct ways can $5$ different-colored pearls be strung together to form a necklace?
a) $120$
b) $24$
c) $12$
d) $60$

10. **[Conceptual]** How many 4-digit numbers divisible by $5$ can be formed using the digits $\{0, 2, 3, 5, 7\}$ without repetition?
a) $36$
b) $42$
c) $48$
d) $54$

11. **[JEE Main 2026 Jan — 28 Jan Shift 2]** Three persons enter a lift at the ground floor. The lift goes up to the 10th floor. The number of ways in which the three persons can exit the lift at three different floors, if the lift does not stop at the first, second, and third floors, is:
a) $180$
b) $210$
c) $336$
d) $720$

12. **[JEE Main 2025 Jan]** The number of words which can be formed using all the letters of the word `DAUGHTER`, so that all the vowels never come together, is:
a) $36000$
b) $37000$
c) $34000$
d) $35000$

13. **[JEE Main 2025 Jan]** The number of ways in which $5$ boys and $4$ girls can sit in a row so that either all the boys sit together or no two boys sit together is:
a) $14400$
b) $15840$
c) $17280$
d) $2880$

14. **[JEE Main 2023 Apr — 06 Apr Shift 2]** The number of 4-letter words, with or without meaning, each consisting of $2$ vowels and $2$ consonants, which can be formed from the letters of the word `UNIVERSE` without repetition is:
a) $216$
b) $432$
c) $576$
d) $864$

15. **[JEE Main 2023 Apr — 12 Apr Shift 1]** The number of five-digit numbers, greater than $40000$ and divisible by $5$, which can be formed using the digits $0, 1, 3, 5, 7$, and $9$ without repetition, is equal to:
a) $132$
b) $120$
c) $72$
d) $96$

### Answer Key (Topic 4.2)

1. c
2. c
3. c
4. b
5. c
6. c
7. b
8. b
9. c
10. b
11. b
12. a
13. c
14. b
15. b

### Step-by-Step Solutions (Topic 4.2)

1. **c:** ${}^6P_3 = 6 \times 5 \times 4 = 120$.
2. **c:** Expand both sides: $\frac{n!}{(n - 4)!} = 12 \cdot \frac{n!}{(n - 2)!} \implies (n - 2)(n - 3) = 12$. Since $4 \times 3 = 12$, we get $n - 2 = 4 \implies n = 6$.
3. **c:** All $5$ letters `S, M, A, R, T` are distinct, so they can be arranged in $5! = 120$ ways.
4. **b:** Bundle `(AE)` as $1$ unit. Together with `N, G, L`, there are $4$ units arranging in $4! = 24$ ways. Inside the bundle, `A` and `E` arrange in $2! = 2$ ways. Total $= 24 \times 2 = 48$.
5. **c:** Total arrangements of `ANGLE` minus those with `A, E` together: $5! - (4! \times 2!) = 120 - 48 = 72$.
6. **c:** Arrange the $4$ boys first in $4! = 24$ ways, creating $5$ gaps (`_ B _ B _ B _ B _`). Place the $3$ girls into $3$ of the $5$ gaps in ${}^5P_3 = 5 \times 4 \times 3 = 60$ ways. Total $= 24 \times 60 = 1440$.
7. **b:** There are $2$ alternating templates: `B G B G B G B G` or `G B G B G B G B`. For each template, boys arrange in $4! = 24$ ways and girls in $4! = 24$ ways. Total $= 2 \times 24 \times 24 = 1152$.
8. **b:** Circular permutation of $7$ distinct people is $(7 - 1)! = 6! = 720$.
9. **c:** A necklace can be flipped upside down, making clockwise and anticlockwise arrangements identical: $\frac{(5 - 1)!}{2} = \frac{24}{2} = 12$.
10. **b:** Split by the units digit (since `0` is present):
    - Case 1 (ends in `0`): remaining $3$ places filled from $\{2, 3, 5, 7\}$ in ${}^4P_3 = 4 \times 3 \times 2 = 24$ ways.
    - Case 2 (ends in `5`): thousands place cannot be `0` or `5`, so $3$ choices (`2, 3, 7`). Middle $2$ places filled from the remaining $3$ digits (including `0`) in ${}^3P_2 = 3 \times 2 = 6$ ways. Ways $= 3 \times 6 = 18$.
    Total $= 24 + 18 = 42$.
11. **b:** Available exit floors are $\{4, 5, 6, 7, 8, 9, 10\}$ — exactly $7$ floors. Assigning $3$ persons to $3$ different floors is ${}^7P_3 = 7 \times 6 \times 5 = 210$.
12. **a:** `DAUGHTER` has $8$ distinct letters: $3$ vowels (`A, U, E`) and $5$ consonants (`D, G, H, T, R`). Total words $= 8! = 40320$. Words with all $3$ vowels bundled together $= 6! \times 3! = 720 \times 6 = 4320$. Hence words where all vowels never come together $= 40320 - 4320 = 36000$.
13. **c:** Let $A$ = all boys sit together: bundle $5$ boys as $1$ unit plus $4$ girls $= 5$ units, giving $5! \times 5! = 120 \times 120 = 14400$. Let $B$ = no two boys sit together: arrange $4$ girls in $4!$ ways (creating $5$ gaps) and place $5$ boys in those $5$ gaps in $5!$ ways, giving $4! \times 5! = 24 \times 120 = 2880$. Since $A$ and $B$ cannot both occur simultaneously, total $= 14400 + 2880 = 17280$.
14. **b:** `UNIVERSE` has distinct vowels `{U, I, E}` ($3$ distinct, though `E` repeats, no repetition is allowed in the word!) and distinct consonants `{N, V, R, S}` ($4$ distinct). Unordered ways to pick $2$ distinct vowels from $3$: `UI, UE, IE` ($3$ ways, which equals ${}^3C_2$ — covered fully in Topic 4.4). Unordered ways to pick $2$ distinct consonants from $4$: `NV, NR, NS, VR, VS, RS` ($6$ ways, ${}^4C_2$). Arrange the $4$ chosen distinct letters in $4! = 24$ ways. Total $= 3 \times 6 \times 24 = 432$.
15. **b:** For a 5-digit number $> 40000$ from `{0, 1, 3, 5, 7, 9}`, the first digit must be from `{5, 7, 9}`. Because `5` also affects divisibility by `5`, split into two disjoint cases:
    - Case 1 (starts with `5`): to be divisible by `5` without repeating `5`, the last digit **must** be `0` ($1$ choice). Middle $3$ places from remaining $4$ digits (`1, 3, 7, 9`): ${}^4P_3 = 24$.
    - Case 2 (starts with `7` or `9`): $2$ choices for the first digit, $2$ choices (`0` or `5`) for the last digit, and middle $3$ places from the remaining $4$ digits: ${}^4P_3 = 24$. Ways $= 2 \times 2 \times 24 = 96$.
    Total $= 24 + 96 = 120$.

---

## Topic 4.3: Permutations of Identical Objects, Repetitions Allowed & Dictionary Rank Problems

### Full Detailed Explanation

#### Everyday Intuition
Look at the word **`AAB`**. If the three letters were all different (say `A₁, A₂, B`), there would be $3! = 6$ arrangements:
`A₁A₂B`, `A₂A₁B`, `A₁BA₂`, `A₂BA₁`, `BA₁A₂`, `BA₂A₁`.
Now erase the little subscripts `1` and `2` so both `A`s look identical! Every pair collapses into one word:
`AAB`, `ABA`, `BAA` — only **3** distinct words! Notice $\frac{3!}{2!} = 3$. Whenever $p$ objects are identical, swapping them among themselves creates $p!$ copies that all look the same, so we **divide by $p!$** to remove the fake duplicates!

And what is a **dictionary rank** problem? It is simply asking: *"If you list every distinct word formed from these letters in alphabetical (A-to-Z) order, what line number does my target word sit on?"*

#### Step-by-Step Concept Mechanism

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

1. **Permutations of Identical (Alike) Objects:**
   - Suppose there are $n$ total objects, where $p_1$ are identical of Type 1, $p_2$ are identical of Type 2, ..., $p_k$ are identical of Type $k$ (with $p_1 + p_2 + \dots + p_k = n$).
   - Total **distinct** linear arrangements:
     $$\frac{n!}{p_1!\,p_2!\cdots p_k!}$$
   - *Everyday Grid Path Application:* To walk from $(0, 0)$ to $(a, b)$ using only shortest steps (**Right** `R` and **Up** `U`), you must take exactly $a$ steps of `R` and $b$ steps of `U` in some order! So the number of shortest paths is simply arranging $a$ identical `R`s and $b$ identical `U`s: $\frac{(a + b)!}{a!\,b!}$!

2. **Permutations with Repetition Allowed:**
   - When choosing and arranging $r$ objects from $n$ distinct types where each type can be reused as many times as you like (like digits in an ATM PIN or letters in a password):
     - Position 1 has $n$ choices, Position 2 has $n$ choices, ..., Position $r$ has $n$ choices.
     - Total arrangements $= n^r$.
   - *At least one repetition:* $\text{Total} - (\text{All distinct}) = n^r - {}^nP_r$.

3. **Dictionary Rank (Two Clean Methods):**
   - **Method A (Direct Counting — Never Fails, Works for Repeats Too!):**
     1. Sort all letters of the word in alphabetical order (keep duplicates!).
     2. Count every word starting with a letter alphabetically **smaller** than the 1st letter of the target word.
     3. Lock the 1st letter of the target word in place, remove one copy of it from your letter pool, and repeat for the 2nd letter, 3rd letter, etc.
     4. Add **$1$** at the end for the target word itself!
   - **Method B (Right-Hand Shortcut — Fast for JEE!):**
     1. For each position $i$ from left to right, count how many **distinct** letters to the right of position $i$ are strictly smaller than letter $i$.
     2. Multiply that count by $(\text{remaining positions})!$, and **if letters repeat**, divide by the product of factorials of all repeating letters from **position $i$ to the end** (including letter $i$ itself!).
     3. Sum every term and add **$1$** at the end!
   - **Reverse Dictionary Problem ("Find the 315th word"):** Fix the first letter block by block, keeping a running total. The instant the running total would cross $315$, **lock** that letter and move to position 2! Repeat until you hit exact position $315$.

4. **Sum of All Numbers Formed by Given Digits:**
   - Suppose you form all $N$ distinct $k$-digit numbers using a fixed multiset of digits (with no zero).
   - Because every position (units, tens, hundreds, ...) treats all digits symmetrically, find **how many times each digit $d$ appears in the units column**, compute the single-column sum $S_{\text{col}} = \sum (d \times \text{frequency of } d)$, and multiply by the place-value sum $(1 + 10 + 100 + \dots + 10^{k-1})$!
   - For distinct non-zero digits $\{d_1, \dots, d_k\}$: every digit appears $(k - 1)!$ times in each column, so:
     $$\text{Sum} = (k - 1)!\,(d_1 + d_2 + \dots + d_k)\,(111\dots 1_k)$$
   - For **repeated digits** (like `1, 2, 2, 3`), just compute the exact frequency of each digit in one column:
     - `1` appears $\frac{3!}{2!} = 3$ times,
     - `2` appears $3! = 6$ times,
     - `3` appears $\frac{3!}{2!} = 3$ times.
     (Quick check: $3 + 6 + 3 = 12 = \frac{4!}{2!}$!)

#### Formulas, Symbols & Conditions
- Linear permutations of $n$ objects ($p_1, p_2, \dots, p_k$ alike, $\sum p_i = n$):
$$\frac{n!}{p_1!\,p_2!\cdots p_k!}$$
- Arrangements of $r$ places from $n$ distinct types with unlimited repetition:
$$n^r$$
- Arrangements with **at least one** repeated item (from $n$ distinct types, $r \le n$):
$$n^r - {}^nP_r$$
- Shortest lattice paths from $(0, 0)$ to $(a, b)$ using only Right and Up ($a, b \ge 0$):
$$\frac{(a + b)!}{a!\,b!}$$
- Dictionary rank (with possible repeated letters):
$$\text{Rank} = \left(\sum_{i=1}^{n} \frac{(\text{count of letters to right smaller than } s_i) \times (n - i)!}{\text{product of } f_j!\text{ for letters from } i \text{ to } n}\right) + 1$$
- Sum of all $k$-digit numbers using all $k$ distinct non-zero digits $d_1, \dots, d_k$:
$$(k - 1)!\,(d_1 + d_2 + \dots + d_k) \times \frac{10^k - 1}{9}$$
  *(If `0` is among the digits, subtract the sum of $(k - 1)$-digit numbers starting with `0`!)*

#### Common Mistakes & Traps
- **Trap 1 (Forgetting to add `+ 1` for Rank):** The shortcut counts words **strictly before** your target word. Always add $+ 1$ for the word itself!
- **Trap 2 (Overcounting duplicate starting letters in Dictionary Rank):** In `UDAYPUR` (`A, D, P, R, U, U, Y`), when counting words starting with `U`, do NOT multiply by `2` for the two `U`s — a word can only start with the letter `U` once! Only count **distinct** smaller letters as starting choices.
- **Trap 3 (Forgetting the repeating denominator inside the String Method):** When bundling `E, E, E, E, I` inside `INDEPENDENCE`, the internal arrangement of those 5 vowels is $\frac{5!}{4!} = 5$, **NOT** $5! = 120$!
- **Trap 4 (Including `0` wrongly in digit-sum formula):** For `1, 2, 2, 3`, there is no `0`, so every column has the exact same sum. For `0, 1, 2, 3`, the thousands place cannot hold `0`, so you must handle leading `0` separately!
- **Trap 5 (Forgetting to divide by repeated factorials for `10-term sequences`):** Saying "five `1`s and three `2`s" means the remaining two terms are `0`s! So the denominator is $5!\,3!\,2!$, not just $5!\,3!$.

#### JEE Main Speed Shortcuts
- **Check `n` vs `r` in Repetition Shortcut:** In a reverse dictionary question like "find the 315th word of `NAGPUR`", notice $5! = 120$, so `A` = 1–120, `G` = 121–240, and `N` starts at 241 — skip straight past `A` and `G` in one second!
- **Column-Sum Check for Repeated Digits:** Always verify that $\sum (\text{digit frequencies in one column}) = \text{total distinct numbers}$. That catches arithmetic errors instantly.
- **Use `repunit` notation:** $1 + 10 + 100 + 1000 = 1111$. Multiplying column sum $24 \times 1111$ takes 2 seconds: $24 \times 1000 + 24 \times 100 + 24 \times 10 + 24 = 26664$!

---

### Solved Examples (Topic 4.3)

#### Example 1 (Basic Foundation)
**Question:** How many distinct words (with or without meaning) can be formed using all the letters of `BALLOON`?
**Solution:**
- Step 1: Count total letters and repeat frequencies: `B`(1), `A`(1), `L`(2), `O`(2), `N`(1). Total $= 7$ letters.
- Step 2: Apply the identical-objects formula: $\frac{7!}{2!\,2!}$.
- Step 3: Compute: $\frac{5040}{2 \times 2} = \frac{5040}{4} = 1260$ distinct words.

#### Example 2 (Basic Foundation)
**Question:** An ant starts at $(0, 0)$ on a grid and walks to $(4, 3)$ taking only unit steps **Right (R)** or **Up (U)**. How many different shortest paths exist?
**Solution:**
- Step 1: Every shortest path from $(0, 0)$ to $(4, 3)$ must consist of **exactly** $4$ `R` steps and $3$ `U` steps (total $7$ steps).
- Step 2: Different paths correspond exactly to distinct arrangements of the word `RRRRUUU`.
- Step 3: Number of distinct arrangements $= \frac{7!}{4!\,3!} = \frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$ paths.

#### Example 3 (Application)
**Question:** How many 4-digit PIN codes can be formed using the digits $\{1, 2, 3, 4, 5\}$ if: (i) repetition is allowed, (ii) **at least one** digit is repeated?
**Solution:**
- Step 1: (i) Each of the $4$ positions has $5$ choices: $5^4 = 625$ PIN codes.
- Step 2: (ii) Codes with **no** repeated digits $= {}^5P_4 = 5 \times 4 \times 3 \times 2 = 120$.
- Step 3: By the Complement Rule: codes with at least one repetition $= 625 - 120 = 505$.

#### Example 4 (Application)
**Question:** All letters of `SURAT` are arranged in dictionary (alphabetical) order. Find the rank (serial number) of `SURAT`.
**Solution:**
- Step 1: Sort the letters alphabetically: `A, R, S, T, U` (all $5$ distinct).
- Step 2: Words starting with letters before `S` (`A` or `R`): $2 \times 4! = 48$ words.
- Step 3: Fix `S`. Remaining letters: `A, R, T, U`. Words starting with `SA, SR, ST`: $3 \times 3! = 18$ words (running total $= 66$).
- Step 4: Fix `SU`. Remaining letters: `A, R, T`. Words starting with `SUA`: $1 \times 2! = 2$ words (running total $= 68$).
- Step 5: Fix `SUR`. Remaining letters: `A, T`. Since `A` is already first alphabetically, $0$ words precede `SURA`. Last letter is `T`, giving `SURAT` itself ($+1$).
- Step 6: Rank $= 68 + 1 = 69$.

#### Example 5 (JEE Main Style)
**Question:** Find the dictionary rank of the word `INDIA` (notice `I` repeats twice!).
**Solution:**
- Step 1: Alphabetical list of letters: `A, D, I, I, N` ($5$ letters, two `I`s).
- Step 2: Words starting with a letter before `I` (`A` or `D`):
  - Starting with `A`: remaining `{D, I, I, N}` $\to \frac{4!}{2!} = 12$.
  - Starting with `D`: remaining `{A, I, I, N}` $\to \frac{4!}{2!} = 12$.
  (Subtotal $= 24$.)
- Step 3: Fix `I`. Remaining `{A, D, I, N}` (all distinct now!). Words starting with `IA, ID, II`: $3 \times 3! = 18$. (Subtotal $= 42$.)
- Step 4: Fix `IN`. Remaining `{A, D, I}`. Words starting with `INA`: $1 \times 2! = 2$. (Subtotal $= 44$.)
- Step 5: Fix `IND`. Remaining `{A, I}`. Words starting with `INDA`: $1 \times 1! = 1$. (Subtotal $= 45$.)
- Step 6: Fix `INDI`, leaving `A`: this is `INDIA` itself ($+1$). Total rank $= 45 + 1 = 46$.

---

### Try These (Topic 4.3)

1. **[Conceptual]** The number of distinct arrangements of all letters of the word `APPLE` is:
a) $120$
b) $60$
c) $30$
d) $24$

2. **[Conceptual]** The number of distinct words that can be formed using all letters of `BANANA` is:
a) $60$
b) $120$
c) $180$
d) $360$

3. **[Conceptual]** How many shortest paths lead from $(0, 0)$ to $(3, 3)$ on a grid using only unit steps Right and Up?
a) $9$
b) $15$
c) $20$
d) $36$

4. **[Conceptual]** How many 4-letter codes can be made using the letters `{A, B, C, D}` if repetition of letters is **allowed**?
a) $24$
b) $64$
c) $128$
d) $256$

5. **[Conceptual]** How many 4-digit numbers formed from `{1, 2, 3, 4, 5}` (repetition allowed) have **at least one** digit repeated?
a) $505$
b) $480$
c) $120$
d) $625$

6. **[Conceptual]** The total number of distinct 3-letter words formed using all letters of `DAD` is:
a) $6$
b) $3$
c) $2$
d) $9$

7. **[Conceptual]** The number of distinct permutations of all letters of `MISSISSIPPI` is:
a) $34650$
b) $36450$
c) $17325$
d) $69300$

8. **[Conceptual]** When all words formed from the letters of `CAT` are written in dictionary order, the rank of `CAT` is:
a) $2$
b) $3$
c) $4$
d) $5$

9. **[Conceptual]** When all words formed from the letters of `STOP` are listed in dictionary order, the rank of `STOP` is:
a) $15$
b) $16$
c) $17$
d) $18$

10. **[Conceptual]** The sum of all 3-digit numbers formed using all digits `1, 2, 3` (without repetition) is:
a) $666$
b) $1221$
c) $1332$
d) $1444$

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** The letters of the word `UDAYPUR` are written in all possible ways with or without meaning and these words are arranged as in a dictionary. The rank of the word `UDAYPUR` is:
a) $1579$
b) $1581$
c) $1578$
d) $1580$

12. **[JEE Main 2025 Apr]** The number of sequences of ten terms, whose terms are either $0$ or $1$ or $2$, that contain exactly five $1$s and exactly three $2$s, is equal to:
a) $360$
b) $45$
c) $2520$
d) $1820$

13. **[JEE Main 2024 Apr — 06 Apr Shift 2]** If all the words with or without meaning made using all the letters of the word `NAGPUR` are arranged as in a dictionary, then the word at the 315th position in this arrangement is:
a) `NRAGUP`
b) `NRAPUG`
c) `NRAPGU`
d) `NRAGPU`

14. **[JEE Main 2023 Apr — 08 Apr Shift 1]** The number of arrangements of the letters of the word `INDEPENDENCE` in which all the vowels always occur together is:
a) $16800$
b) $33600$
c) $18000$
d) $14800$

15. **[JEE Main 2023 Apr — 10 Apr Shift 2]** The sum of all the four-digit numbers that can be formed using all the digits `2, 1, 2, 3` is equal to:
a) $22264$
b) $26664$
c) $24444$
d) $28884$

### Answer Key (Topic 4.3)

1. b
2. a
3. c
4. d
5. a
6. b
7. a
8. b
9. c
10. c
11. d
12. c
13. c
14. a
15. b

### Step-by-Step Solutions (Topic 4.3)

1. **b:** `APPLE` has $5$ letters with `P` repeated $2$ times: $\frac{5!}{2!} = \frac{120}{2} = 60$.
2. **a:** `BANANA` has $6$ letters: `A`($3$), `N`($2$), `B`($1$). Distinct words $= \frac{6!}{3!\,2!} = \frac{720}{6 \times 2} = 60$.
3. **c:** Any shortest path uses $3$ Right steps and $3$ Up steps ($6$ steps total): $\frac{6!}{3!\,3!} = \frac{720}{6 \times 6} = 20$.
4. **d:** Each of the $4$ positions has $4$ independent choices: $4^4 = 256$.
5. **a:** Total 4-digit numbers with repetition $= 5^4 = 625$. All-distinct 4-digit numbers $= {}^5P_4 = 120$. At least one repeated $= 625 - 120 = 505$.
6. **b:** `DAD` has $3$ letters with `D` repeated $2$ times: $\frac{3!}{2!} = 3$ (`ADD, DAD, DDA`).
7. **a:** `MISSISSIPPI` has $11$ letters: `M`($1$), `I`($4$), `S`($4$), `P`($2$). Arrangements $= \frac{11!}{4!\,4!\,2!} = \frac{11 \times 10 \times 9 \times 8 \times 7 \times 6 \times 5}{24 \times 2} = 11 \times 10 \times 9 \times 7 \times 5 = 34650$.
8. **b:** Listing all $6$ words alphabetically: `ACT` (1), `ATC` (2), `CAT` (3), `CTA` (4), `TAC` (5), `TCA` (6). Rank of `CAT` is $3$.
9. **c:** Alphabetical letters: `O, P, S, T`. Before `S`: `O, P` give $2 \times 3! = 12$. Fix `S` (left: `O, P, T`); before `T`: `O, P` give $2 \times 2! = 4$. Fix `ST` (left: `O, P`); `O` comes first ($0$ skipped). Add $1$ for `STOP`: $12 + 4 + 0 + 1 = 17$.
10. **c:** There are $3! = 6$ numbers. Each digit (`1, 2, 3`) appears $2! = 2$ times in each place (units, tens, hundreds). Column sum $= 2(1 + 2 + 3) = 12$. Total sum $= 12 \times (100 + 10 + 1) = 12 \times 111 = 1332$.
11. **d:** Alphabetical letters of `UDAYPUR`: `A, D, P, R, U, U, Y` (`U` repeats twice).
    - Starting with `A, D, P, R` ($4$ distinct letters): each leaves $6$ letters including two `U`s $\implies 4 \times \frac{6!}{2!} = 4 \times 360 = 1440$.
    - Fix `U` (remaining: `A, D, P, R, U, Y`, all distinct). Starting with `UA`: $5! = 120$ (subtotal $= 1560$).
    - Fix `UD` (remaining: `A, P, R, U, Y`). `A` is first, so fix `UDA`.
    - Remaining: `P, R, U, Y`. Before `Y` are `P, R, U`: $3 \times 3! = 18$ (subtotal $= 1578$).
    - Fix `UDAY` (remaining: `P, R, U`). `P` is first, so fix `UDAYP`.
    - Remaining: `R, U`. Before `U` is `R`: $1! = 1$ (subtotal $= 1579$).
    - Fix `UDAYPU`, last letter `R`: `UDAYPUR` itself ($+1$). Rank $= 1579 + 1 = 1580$.
12. **c:** A 10-term sequence with five `1`s and three `2`s must fill the remaining $10 - 5 - 3 = 2$ positions with `0`s. Distinct arrangements $= \frac{10!}{5!\,3!\,2!} = \frac{10 \times 9 \times 8 \times 7 \times 6}{6 \times 2} = 10 \times 9 \times 4 \times 7 = 2520$.
13. **c:** Alphabetical letters of `NAGPUR`: `A, G, N, P, R, U` ($6$ distinct).
    - Starting with `A`: $5! = 120$ (1–120).
    - Starting with `G`: $5! = 120$ (121–240).
    - Starting with `NA`: $4! = 24$ (241–264).
    - Starting with `NG`: $4! = 24$ (265–288).
    - Starting with `NP`: $4! = 24$ (289–312).
    - Now start with `NR`; remaining letters sorted: `A, G, P, U`. List in order:
      - 313th: `NRAGPU`
      - 314th: `NRAGUP`
      - 315th: `NRAPGU`.
14. **a:** Letters of `INDEPENDENCE` ($12$ letters): vowels are `E, E, E, E, I` ($5$ vowels), consonants are `N, N, N, D, D, P, C` ($7$ consonants). Bundle all $5$ vowels into $1$ super-unit. Now arrange $7 + 1 = 8$ units (with $3$ `N`s and $2$ `D`s) in $\frac{8!}{3!\,2!} = \frac{40320}{12} = 3360$ ways. Inside the bundle, arrange `E, E, E, E, I` in $\frac{5!}{4!} = 5$ ways. Total $= 3360 \times 5 = 16800$.
15. **b:** Total distinct 4-digit numbers using `1, 2, 2, 3` is $\frac{4!}{2!} = 12$. In any fixed place (units, tens, hundreds, or thousands):
    - `1` appears $\frac{3!}{2!} = 3$ times,
    - `2` appears $3! = 6$ times,
    - `3` appears $\frac{3!}{2!} = 3$ times.
    Sum of digits in each column $= 3(1) + 6(2) + 3(3) = 3 + 12 + 9 = 24$.
    Total sum $= 24 \times (1000 + 100 + 10 + 1) = 24 \times 1111 = 26664$.

---

## Topic 4.4: Combinations $C(n,r)$ — Selections, Properties of ${}^nC_r$ & Geometric Counting

### Full Detailed Explanation

#### Everyday Intuition
Suppose your school cricket coach needs to pick **3 players** from **5 shortlisted friends** (`A, B, C, D, E`) to join the playing XI. Does picking `{A, B, C}` give a different team from picking `{C, B, A}`? **NO!** It is the exact same 3 players — **order does NOT matter**!
A selection where order is ignored is called a **combination**, written $C(n, r)$ or ${}^nC_r$ or $\binom{n}{r}$ (read: *"$n$ choose $r$"*).

And how does it connect to ${}^nP_r$?
- First **select** $r$ friends (in ${}^nC_r$ ways),
- **AND** then **arrange** those $r$ friends in a row (in $r!$ ways).
That gives all ordered arrangements: ${}^nP_r = {}^nC_r \times r!$! Divide both sides by $r!$ and you get the famous combination formula:
$${}^nC_r = \frac{{}^nP_r}{r!} = \frac{n!}{r!\,(n - r)!}$$

#### Step-by-Step Concept Mechanism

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

1. **Core Meaning of ${}^nC_r$:**
   - Selecting $r$ distinct items from $n$ distinct items (order irrelevant, $0 \le r \le n$):
     $${}^nC_r = \frac{n!}{r!\,(n - r)!} = \frac{n(n - 1)\cdots(n - r + 1)}{r!}$$
   - Think of the **symmetry shortcut**: picking $r$ friends to *invite* to a party is the exact same choice as picking $(n - r)$ friends to *leave out*! So ${}^nC_r = {}^nC_{n - r}$. (That's why ${}^{100}C_{98} = {}^{100}C_2 = \frac{100 \times 99}{2} = 4950$ in 2 seconds!)

2. **Essential Properties of ${}^nC_r$ (Tested Every Year in JEE!):**
   - **Boundary values:** ${}^nC_0 = 1$, ${}^nC_n = 1$, ${}^nC_1 = n$.
   - **Equality property:** If ${}^nC_x = {}^nC_y$, then **either** $x = y$ **OR** $x + y = n$.
   - **Pascal's Rule (Adding Two Neighbors):** ${}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$. (Think: to pick $r$ players from $n + 1$ people including Captain Rohit, either Rohit IS picked (${}^nC_{r-1}$) OR Rohit is NOT picked (${}^nC_r$)!)
   - **Ratio Property (Saves Huge Time!):**
     $$\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}, \qquad \frac{{}^nC_r}{{}^{n-1}C_{r-1}} = \frac{n}{r}$$
   - **Maximum value of ${}^nC_r$:** Occurs right in the middle!
     - If $n$ is **even**: unique maximum at $r = \frac{n}{2}$.
     - If $n$ is **odd**: tie maximum at $r = \frac{n - 1}{2}$ and $r = \frac{n + 1}{2}$.
   - **Sum of all selections (Subsets!):** ${}^nC_0 + {}^nC_1 + \dots + {}^nC_n = 2^n$. So choosing **at least one** object from $n$ distinct objects gives $2^n - 1$ ways!

3. **Selecting vs Arranging ("Pick First, Then Permute"):**
   - Whenever a problem involves both choosing a subset **and** placing it in order (like forming a 4-letter word using 2 vowels and 2 consonants), **ALWAYS** follow the 2-step recipe:
     - **Step 1:** Choose the items using ${}^nC_r$ (handle constraints here!).
     - **Step 2:** Arrange the chosen items using $r!$ (or divide by repeated factorials if duplicates exist).

4. **Geometric Counting Recipes:**
   - **Straight lines** from $n$ points (with $k$ collinear, rest general): ${}^nC_2 - {}^kC_2 + 1$. *(Why $+1$? Because those $k$ collinear points still lie on **1** shared straight line!)*
   - **Triangles** from $n$ points (with $k$ collinear): ${}^nC_3 - {}^kC_3$. *(Do NOT add $+1$ — collinear points make $0$ triangles!)*
   - **Diagonals** of an $n$-sided convex polygon: any $2$ vertices form either a side or a diagonal $\implies {}^nC_2 - n = \frac{n(n - 3)}{2}$.
   - **Rectangles / Parallelograms** from $m$ parallel lines of Family 1 crossing $n$ parallel lines of Family 2: ${}^mC_2 \times {}^nC_2$. *(Remember an $8 \times 8$ chessboard has $9$ horizontal and $9$ vertical lines!)*
   - **Squares** on an $n \times n$ grid: $1^2 + 2^2 + \dots + n^2 = \frac{n(n + 1)(2n + 1)}{6}$.
   - **Triangles inside an $n$-sided polygon with NO side common to the polygon:**
     $$\text{Total} - (\text{2 sides common}) - (\text{1 side common}) = {}^nC_3 - n - n(n - 4) = \frac{n(n - 4)(n - 5)}{6}$$
     *(For an octagon $n = 8$: $\frac{8 \times 4 \times 3}{6} = 16$!)*
   - **Maximum intersection points** of $n$ distinct lines (with $p$ parallel and $q$ concurrent at one point): ${}^nC_2 - {}^pC_2 - {}^qC_2 + 1$.

5. **Non-Consecutive Selections (Subset with No Adjacent Numbers):**
   - To pick $r$ items from $\{1, 2, \dots, n\}$ in a row so **no two are consecutive**: place the remaining $(n - r)$ unselected items first, creating $(n - r + 1)$ gaps, and pick $r$ gaps $\implies {}^{n - r + 1}C_r$ ways!

#### Formulas, Symbols & Conditions
- Combination ($0 \le r \le n$):
$${}^nC_r = \binom{n}{r} = \frac{n!}{r!\,(n - r)!}, \qquad {}^nP_r = {}^nC_r \cdot r!$$
- Key identities:
  - Symmetry: ${}^nC_r = {}^nC_{n - r}$
  - Equality: ${}^nC_x = {}^nC_y \implies x = y \text{ or } x + y = n$
  - Pascal's Identity: ${}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$
  - Step Ratios: $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$ and $\frac{{}^nC_r}{{}^{n-1}C_{r-1}} = \frac{n}{r}$
  - Total non-empty selections from $n$ distinct objects: $2^n - 1$
- Total selections of **any number (including $0$)** from $p$ identical Type-1, $q$ identical Type-2, $r$ identical Type-3 objects:
$$(p + 1)(q + 1)(r + 1)$$
  *(For **at least one** object: $(p + 1)(q + 1)(r + 1) - 1$. Notice this is why the divisor formula works!)*
- Geometric formulas:
  - Straight lines ($n$ points, $k$ collinear): ${}^nC_2 - {}^kC_2 + 1$
  - Triangles ($n$ points, $k$ collinear): ${}^nC_3 - {}^kC_3$
  - Diagonals of $n$-gon ($n \ge 3$): $\frac{n(n - 3)}{2}$
  - Parallelograms/rectangles from $m$ lines $\times$ $n$ lines: ${}^mC_2 \cdot {}^nC_2$
  - Non-adjacent $r$ selections from $n$ in a row: ${}^{n - r + 1}C_r$

#### Common Mistakes & Traps
- **Trap 1 (Forgetting `+ 1` for lines vs wrongly adding `+ 1` for triangles):** Collinear points still form **1** line (so add $+1$ after subtracting ${}^kC_2$), but they form **0** triangles (so do NOT add $+1$ after subtracting ${}^kC_3$!).
- **Trap 2 (Overcounting vertices in "points on triangle sides"):** If a triangle has $4, 5, 4$ interior points on its 3 sides (vertices excluded), a **pentagon** cannot pick 3 or more points from the same side (since no 3 vertices of a convex polygon can be collinear!). Always check the maximum allowed points per side!
- **Trap 3 (Using $n$ lines instead of $n + 1$ lines for a chessboard):** An $8 \times 8$ grid has $8$ boxes per row, which requires **$9$** vertical boundary lines and **$9$** horizontal boundary lines!
- **Trap 4 (Thinking "choose $r$ in alphabetical order" needs $r!$):** Once you choose $r$ distinct letters (say `{A, E, M, T, Z}`), there is only **1** way to arrange them in alphabetical order! So the answer is purely ${}^nC_r$, **NOT** ${}^nP_r$.
- **Trap 5 (Forgetting the second root of ${}^nC_x = {}^nC_y$):** Solving ${}^{12}C_r = {}^{12}C_{2r-3}$ gives BOTH $r = 3$ (from $x = y$) AND $r = 5$ (from $x + y = 12$). Always check both branches!

#### JEE Main Speed Shortcuts
- **${}^{n}C_r / {}^{n-1}C_{r-1} = n/r$ instant cancellation:** When given a 3-term ratio like ${}^{n+1}C_{r+1} : {}^nC_r : {}^{n-1}C_{r-1} = 55 : 35 : 21$, immediately write $\frac{n+1}{r+1} = \frac{55}{35} = \frac{11}{7}$ and $\frac{n}{r} = \frac{35}{21} = \frac{5}{3}$ — solves in 15 seconds with zero factorials!
- **Pascal's Chain Collapse:** ${}^nC_3 + {}^nC_4 = {}^{n+1}C_4$. Whenever two consecutive bottom indices appear with the same top index, merge them into one!
- **Opposite Sides of a Rectangle:** To pick 3 vertices from *different* sides of a rectangle with $(a, b, c, d)$ interior points, simply sum the 4 products taken 3 at a time: $abc + abd + acd + bcd$. For quadrilaterals, it's just $abcd$!

---

### Solved Examples (Topic 4.4)

#### Example 1 (Basic Foundation)
**Question:** (a) Evaluate ${}^7C_3$. (b) If ${}^nC_8 = {}^nC_{12}$, find ${}^nC_{18}$.
**Solution:**
- Step 1: ${}^7C_3 = \frac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$.
- Step 2: Since $8 \neq 12$, the equality ${}^nC_8 = {}^nC_{12}$ forces $n = 8 + 12 = 20$.
- Step 3: Use symmetry: ${}^{20}C_{18} = {}^{20}C_{20 - 18} = {}^{20}C_2 = \frac{20 \times 19}{2} = 190$.

#### Example 2 (Basic Foundation)
**Question:** From $6$ boys and $4$ girls, a team of $5$ students is to be chosen containing **at least $2$ girls**. Find the number of possible teams.
**Solution:**
- Step 1: Break "at least $2$ girls" into disjoint cases: `(2G, 3B)`, `(3G, 2B)`, `(4G, 1B)`.
- Step 2: `(2G, 3B)`: ${}^4C_2 \times {}^6C_3 = 6 \times 20 = 120$.
- Step 3: `(3G, 2B)`: ${}^4C_3 \times {}^6C_2 = 4 \times 15 = 60$.
- Step 4: `(4G, 1B)`: ${}^4C_4 \times {}^6C_1 = 1 \times 6 = 6$.
- Step 5: Total $= 120 + 60 + 6 = 186$. *(Quick check by complement: ${}^{10}C_5 - {}^6C_5 - {}^4C_1 \cdot {}^6C_4 = 252 - 6 - 60 = 186$!)*

#### Example 3 (Application)
**Question:** Simplify ${}^{10}C_4 + {}^{10}C_5 + {}^{11}C_6$ using Pascal's rule and compute its numerical value.
**Solution:**
- Step 1: Apply Pascal's rule ${}^nC_{r-1} + {}^nC_r = {}^{n+1}C_r$ to the first two terms: ${}^{10}C_4 + {}^{10}C_5 = {}^{11}C_5$.
- Step 2: Now add the third term: ${}^{11}C_5 + {}^{11}C_6 = {}^{12}C_6$.
- Step 3: Compute ${}^{12}C_6 = \frac{12 \times 11 \times 10 \times 9 \times 8 \times 7}{6 \times 5 \times 4 \times 3 \times 2 \times 1} = 11 \times 2 \times 3 \times 2 \times 7 = 924$.

#### Example 4 (Application)
**Question:** There are $10$ points in a plane, out of which $4$ points are collinear and no other $3$ points lie on the same straight line. Find the number of: (i) distinct straight lines, (ii) distinct triangles formed by joining them.
**Solution:**
- Step 1: (i) Without collinearity, $10$ points form ${}^{10}C_2 = 45$ lines. The $4$ collinear points would have contributed ${}^4C_2 = 6$ pairs, all collapsing into **1** single line.
- Step 2: Lines $= 45 - 6 + 1 = 40$.
- Step 3: (ii) Without collinearity, $10$ points form ${}^{10}C_3 = \frac{10 \times 9 \times 8}{6} = 120$ triangles. The $4$ collinear points give ${}^4C_3 = 4$ flat triples (not triangles), and form **$0$** valid triangles.
- Step 4: Triangles $= 120 - 4 = 116$.

#### Example 5 (JEE Main Style)
**Question:** Find: (i) the number of diagonals of a regular decagon ($10$ sides), (ii) the total number of rectangles (including squares) on a standard $8 \times 8$ chessboard, and (iii) the number of squares on an $8 \times 8$ chessboard.
**Solution:**
- Step 1: (i) Diagonals of a 10-gon $= {}^{10}C_2 - 10 = 45 - 10 = 35$.
- Step 2: (ii) An $8 \times 8$ chessboard has **$9$** horizontal grid lines and **$9$** vertical grid lines. Choosing any $2$ horizontal and any $2$ vertical lines defines a unique rectangle: ${}^9C_2 \times {}^9C_2 = 36 \times 36 = 1296$.
- Step 3: (iii) Squares of sizes $1\times 1, 2\times 2, \dots, 8\times 8$ number $8^2, 7^2, \dots, 1^2$ respectively. Sum $= \frac{8 \times 9 \times 17}{6} = 12 \times 17 = 204$.

---

### Try These (Topic 4.4)

1. **[Conceptual]** The value of ${}^9C_3$ is:
a) $27$
b) $72$
c) $84$
d) $504$

2. **[Conceptual]** If ${}^nC_7 = {}^nC_5$, then the value of $n$ is:
a) $2$
b) $10$
c) $12$
d) $35$

3. **[Conceptual]** The sum of all valid values of $r$ satisfying ${}^{12}C_r = {}^{12}C_{2r - 3}$ is:
a) $3$
b) $5$
c) $8$
d) $12$

4. **[Conceptual]** The value of ${}^8C_3 + {}^8C_4$ equals:
a) $112$
b) $126$
c) $140$
d) $168$

5. **[Conceptual]** At a meeting of $12$ people, every person shakes hands with every other person exactly once. The total number of handshakes is:
a) $66$
b) $72$
c) $132$
d) $144$

6. **[Conceptual]** The number of diagonals in a regular octagon ($8$ sides) is:
a) $16$
b) $20$
c) $24$
d) $28$

7. **[Conceptual]** How many distinct straight lines can be drawn through $10$ points in a plane if no $3$ points are collinear?
a) $40$
b) $45$
c) $90$
d) $120$

8. **[Conceptual]** How many triangles can be formed by joining the vertices of a regular hexagon ($6$ sides)?
a) $15$
b) $18$
c) $20$
d) $24$

9. **[Conceptual]** A set of $5$ parallel horizontal lines is intersected by another set of $4$ parallel vertical lines. Total number of rectangles formed is:
a) $20$
b) $40$
c) $60$
d) $120$

10. **[Conceptual]** In how many ways can a person choose **at least one** fruit from $5$ different fruits?
a) $15$
b) $25$
c) $31$
d) $32$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** Let $ABC$ be a triangle. Consider four points $p_1, p_2, p_3, p_4$ on the side $AB$, five points $p_5, p_6, p_7, p_8, p_9$ on the side $BC$, and four points $p_{10}, p_{11}, p_{12}, p_{13}$ on the side $AC$. None of these points is a vertex of triangle $ABC$. Then the total number of pentagons that can be formed taking all vertices from $p_1, p_2, \dots, p_{13}$ is:
a) $540$
b) $600$
c) $660$
d) $720$

12. **[JEE Main 2025 Apr]** There are $12$ points in a plane, no three of which are in the same straight line, except $5$ points which are collinear. Then the total number of triangles that can be formed with vertices at any three of these $12$ points is:
a) $230$
b) $220$
c) $200$
d) $210$

13. **[JEE Main 2024 Apr — 06 Apr Shift 2]** Let $0 \le r \le n$. If ${}^{n+1}C_{r+1} : {}^nC_r : {}^{n-1}C_{r-1} = 55 : 35 : 21$, then $2n + 5r$ is equal to:
a) $50$
b) $62$
c) $55$
d) $60$

14. **[JEE Main 2024 Apr — 06 Apr Shift 1]** The number of triangles whose vertices are at the vertices of a regular octagon, but **none** of whose sides is a side of the octagon, is:
a) $48$
b) $56$
c) $24$
d) $16$

15. **[JEE Main 2021 Mar — 16 Mar Shift 2]** Consider a rectangle $ABCD$ having $5, 7, 6, 9$ points in the interior of the line segments $AB, CD, BC, DA$ respectively. Let $\alpha$ be the number of triangles having these points from different sides as vertices, and $\beta$ be the number of quadrilaterals having these points from different sides as vertices. Then $(\beta - \alpha)$ is equal to:
a) $795$
b) $1173$
c) $1890$
d) $717$

### Answer Key (Topic 4.4)

1. c
2. c
3. c
4. b
5. a
6. b
7. b
8. c
9. c
10. c
11. c
12. d
13. a
14. d
15. d

### Step-by-Step Solutions (Topic 4.4)

1. **c:** ${}^9C_3 = \frac{9 \times 8 \times 7}{3 \times 2 \times 1} = 3 \times 4 \times 7 = 84$.
2. **c:** Since $7 \neq 5$, we must have $n = 7 + 5 = 12$.
3. **c:** Equality ${}^{12}C_r = {}^{12}C_{2r - 3}$ holds if either: (i) $r = 2r - 3 \implies r = 3$, OR (ii) $r + (2r - 3) = 12 \implies 3r = 15 \implies r = 5$. Both satisfy $0 \le r \le 12$ and $0 \le 2r - 3 \le 12$. Sum $= 3 + 5 = 8$.
4. **b:** By Pascal's rule, ${}^8C_3 + {}^8C_4 = {}^9C_4 = \frac{9 \times 8 \times 7 \times 6}{24} = 126$. (Check: $56 + 70 = 126$.)
5. **a:** Every handshake corresponds to an unordered pair of $2$ people: ${}^{12}C_2 = \frac{12 \times 11}{2} = 66$.
6. **b:** Diagonals $= \frac{n(n - 3)}{2} = \frac{8 \times 5}{2} = 20$.
7. **b:** Every pair of points determines a unique line: ${}^{10}C_2 = \frac{10 \times 9}{2} = 45$.
8. **c:** No $3$ vertices of a convex hexagon are collinear, so triangles $= {}^6C_3 = \frac{6 \times 5 \times 4}{6} = 20$.
9. **c:** Choose $2$ horizontal lines AND $2$ vertical lines: ${}^5C_2 \times {}^4C_2 = 10 \times 6 = 60$.
10. **c:** Each fruit has $2$ choices (pick or skip), giving $2^5 = 32$ subsets. Subtract the empty selection (picking zero fruits): $32 - 1 = 31$.
11. **c:** For a valid pentagon, no $3$ vertices may be collinear, so we can pick **at most $2$ points** from any single side. To sum to $5$ across $(AB, BC, AC)$ with each count $\le 2$, the only possible distributions are permutations of $(1, 2, 2)$:
    - $(1, 2, 2)$: ${}^4C_1 \cdot {}^5C_2 \cdot {}^4C_2 = 4 \times 10 \times 6 = 240$.
    - $(2, 1, 2)$: ${}^4C_2 \cdot {}^5C_1 \cdot {}^4C_2 = 6 \times 5 \times 6 = 180$.
    - $(2, 2, 1)$: ${}^4C_2 \cdot {}^5C_2 \cdot {}^4C_1 = 6 \times 10 \times 4 = 240$.
    Total $= 240 + 180 + 240 = 660$.
12. **d:** Total triples minus flat triples formed by the $5$ collinear points: ${}^{12}C_3 - {}^5C_3 = \frac{12 \times 11 \times 10}{6} - \frac{5 \times 4}{2} = 220 - 10 = 210$.
13. **a:** Use the step ratio $\frac{{}^mC_k}{{}^{m-1}C_{k-1}} = \frac{m}{k}$ twice:
    - $\frac{{}^{n+1}C_{r+1}}{{}^nC_r} = \frac{n + 1}{r + 1} = \frac{55}{35} = \frac{11}{7} \implies 7n + 7 = 11r + 11 \implies 7n - 11r = 4$.
    - $\frac{{}^nC_r}{{}^{n-1}C_{r-1}} = \frac{n}{r} = \frac{35}{21} = \frac{5}{3} \implies n = \frac{5r}{3}$.
    Substitute into the first equation: $\frac{35r}{3} - 11r = 4 \implies \frac{2r}{3} = 4 \implies r = 6$, and $n = \frac{5 \times 6}{3} = 10$. Therefore $2n + 5r = 20 + 30 = 50$.
14. **d:** Total triangles from $8$ vertices $= {}^8C_3 = 56$. Subtract invalid cases:
    - Triangles sharing **2 sides** with the octagon ($3$ consecutive vertices): $8$ triangles.
    - Triangles sharing **exactly 1 side** with the octagon: choose $1$ of the $8$ sides ($8$ ways); the 3rd vertex cannot be either endpoint or either neighbor of that side, leaving $8 - 4 = 4$ choices. Total $= 8 \times 4 = 32$ triangles.
    Valid triangles $= 56 - 8 - 32 = 16$. (Formula check: $\frac{8 \times 4 \times 3}{6} = 16$!)
15. **d:**
    - Triangles ($\alpha$) choosing $3$ points from $3$ *different* sides (sum of 4 ways to omit one side):
      $$\alpha = (5 \cdot 7 \cdot 6) + (5 \cdot 7 \cdot 9) + (5 \cdot 6 \cdot 9) + (7 \cdot 6 \cdot 9) = 210 + 315 + 270 + 378 = 1173$$
    - Quadrilaterals ($\beta$) choosing $1$ point from each of the $4$ sides:
      $$\beta = 5 \times 7 \times 6 \times 9 = 1890$$
    - Difference: $\beta - \alpha = 1890 - 1173 = 717$.

---

## Topic 4.5: Grouping, Distribution of Distinct/Identical Objects (Beggar's/Stars-and-Bars Basics) & Mixed Applications

### Full Detailed Explanation

#### Everyday Intuition
Suppose you have **5 identical chocolates** (★ ★ ★ ★ ★) and want to share them among **3 friends** (A, B, C). Think of lining up the 5 chocolates in a row and dropping **2 wooden dividers (bars `┃`)** anywhere among them to slice the row into 3 piles!
- `★ ★ ┃ ★ ★ ┃ ★` means A gets $2$, B gets $2$, C gets $1$.
- `┃ ★ ★ ★ ┃ ★ ★` means A gets $0$, B gets $3$, C gets $2$.
- `★ ★ ★ ★ ★ ┃ ┃` means A gets $5$, B gets $0$, C gets $0$.

Count total symbols: $5$ stars + $2$ bars $= 7$ slots! All you do is **choose which $2$ of the $7$ slots hold the bars**: ${}^7C_2 = 21$ ways! That visual trick — called **Stars and Bars** (or **Beggar's Method**: coins given to beggars!) — solves almost every "identical items to distinct people" problem in 5 seconds!

#### Step-by-Step Concept Mechanism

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

1. **Case A: Grouping & Distributing DISTINCT Objects:**
   - **Step 1 — Form unlabeled groups** of sizes $a, b, c$ (where $a + b + c = n$):
     - If $a, b, c$ are **all different**: $\frac{n!}{a!\,b!\,c!}$.
     - If $k$ groups have the **exact same size** (e.g., two groups of $3$ and one group of $2$): divide by $k!$ to remove the fake order among equal-sized unlabeled bundles: $\frac{n!}{3!\,3!\,2!\cdot 2!}$.
   - **Step 2 — Distribute to DISTINCT recipients (named people, different cars, labeled boxes):**
     - Multiply the number of **unlabeled** groupings by the number of ways to assign those groups to the recipients!
     - Example: $8$ people into $3$ **different** cars of sizes $(3, 3, 2)$: unlabeled grouping $= \frac{8!}{3!\,3!\,2!\cdot 2!}$; ways to assign the 3 groups to 3 different cars $= 3! = 6$. Product $= \frac{8!}{3!\,3!\,2!} \times \frac{3!}{2!} = \frac{8!}{3!\,3!\,2!} \times 3 = 1680$.
   - **Free distribution of $n$ distinct objects into $r$ distinct boxes:**
     - Empty boxes allowed: each object independently picks one of $r$ boxes $\implies r^n$ ways.
     - No box empty (same as counting **onto functions** from Unit 01!): use Inclusion–Exclusion:
       $$r^n - {}^rC_1(r - 1)^n + {}^rC_2(r - 2)^n - \dots + (-1)^{r-1}{}^rC_{r-1}(1)^n$$

2. **Case B: Distributing IDENTICAL Objects into DISTINCT Boxes (Beggar's / Stars-and-Bars):**
   - Finding whole-number solutions ($x_i \ge 0$) to $x_1 + x_2 + \dots + x_r = n$:
     $${}^{n + r - 1}C_{r - 1}$$
   - Finding positive integer solutions ($x_i \ge 1$, *each gets at least 1*) to $x_1 + x_2 + \dots + x_r = n$ ($n \ge r$):
     - Give $1$ item to each person upfront! Now $(n - r)$ items remain to distribute freely (zero allowed):
     $${}^{(n - r) + r - 1}C_{r - 1} = {}^{n - 1}C_{r - 1}$$
   - **General Lower Bounds ($x_i \ge a_i$):** Pre-distribute $a_1, a_2, \dots, a_r$ items first! Set $y_i = x_i - a_i \ge 0$, so $y_1 + \dots + y_r = n - (a_1 + \dots + a_r) = N$, and apply ${}^{N + r - 1}C_{r - 1}$!
   - **Factorization Trick ($xyz = 24$):** Prime-factorize $24 = 2^3 \cdot 3^1$. Assign exponents of $2$ to $(x, y, z)$ summing to $3$ (${}^{3+3-1}C_2 = {}^5C_2 = 10$ ways) **AND** assign exponents of $3$ summing to $1$ (${}^{1+3-1}C_2 = {}^3C_2 = 3$ ways). Multiply: $10 \times 3 = 30$!

3. **Case C: Indistinguishable (Identical) Boxes — Integer Partitions:**
   - **Distinct objects into identical boxes (empty allowed):** List all valid size-partitions of $n$ into at most $r$ parts, compute the unlabeled grouping formula for each partition (dividing by $k!$ for equal sizes!), and add them up.
   - **Identical objects into identical boxes:** Simply list all unordered integer partitions of $n$ into at most $r$ parts (write each partition in descending order like `(8,0,0,0)`, `(7,1,0,0)`, ... so you never double count!).

4. **Derangements ($D_n$ — "Nobody Gets Their Own!"):**
   - Suppose $n$ students have $n$ assigned seats (or $n$ letters have $n$ addressed envelopes). How many ways can **NO** student sit in their own seat?
   - By Inclusion–Exclusion:
     $$D_n = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \dots + \frac{(-1)^n}{n!}\right)$$
   - Memorize the first 5 values (they save huge exam time!):
     - $D_1 = 0$, $D_2 = 1$, $D_3 = 2$, $D_4 = 9$, $D_5 = 44$ (and $D_6 = 265$).
   - *Recursion check:* $D_n = (n - 1)(D_{n-1} + D_{n-2})$. Check: $D_4 = 3(2 + 1) = 9$, $D_5 = 4(9 + 2) = 44$!

#### Formulas, Symbols & Conditions
- Grouping $n$ distinct objects into unlabeled groups of sizes $a_1, a_2, \dots, a_k$ ($\sum a_i = n$), where $m_1, m_2, \dots$ count how many groups share the same size:
$$\frac{n!}{(a_1!\,a_2!\cdots a_k!)\cdot(m_1!\,m_2!\cdots)}$$
- Distributing $n$ distinct objects into $r$ distinct boxes:
  - Any number per box (empty allowed): $r^n$
  - No box empty ($n \ge r$): $\sum_{k=0}^{r-1} (-1)^k {}^rC_k (r - k)^n$
- Stars and Bars ($n$ identical objects into $r$ distinct boxes):
  - Empty allowed ($x_i \ge 0$): ${}^{n + r - 1}C_{r - 1}$
  - Each box $\ge 1$ ($x_i \ge 1$, $n \ge r$): ${}^{n - 1}C_{r - 1}$
  - Lower bounds $x_i \ge a_i$ (let $N = n - \sum a_i \ge 0$): ${}^{N + r - 1}C_{r - 1}$
- Derangement of $n$ items ($n \ge 1$):
$$D_n = n!\sum_{k=0}^{n} \frac{(-1)^k}{k!} \qquad (D_1=0,\ D_2=1,\ D_3=2,\ D_4=9,\ D_5=44)$$

#### Common Mistakes & Traps
- **Trap 1 (Using $r^n$ for identical items or ${}^{n+r-1}C_{r-1}$ for distinct items!):** Pause for 2 seconds and label **BOTH** items and boxes as `Distinct` or `Identical`! That prevents 90% of distribution mistakes.
- **Trap 2 (Forgetting to divide by $k!$ for equal unlabeled groups):** Splitting $6$ distinct cards into $3$ equal **unlabeled** heaps of $2$ is $\frac{6!}{(2!)^3 \cdot 3!} = 15$, NOT $90$. Only drop the $3!$ when the heaps are given to $3$ **named** players!
- **Trap 3 (Using ${}^{n-1}C_{r-1}$ instead of ${}^{n+r-1}C_{r-1}$ when zero is allowed):** If someone can get $0$, it is $n + r - 1$ on top. If everyone MUST get at least $1$, subtract $r$ first to get $n - 1$ on top!
- **Trap 4 (Ignoring upper bounds in Stars and Bars):** When counting 3-digit numbers with digit sum $14$, each digit is capped at $9$! Always subtract cases where any variable exceeds its upper limit.
- **Trap 5 (Forgetting to check "all equal" when counting distinct triplets):** When removing ties from $x + y + z = 15$ (non-negative), a triple with $x = y = z = 5$ gets counted $3$ times in "$2a + c = 15$" if you forget to exclude $a = 5$!

#### JEE Main Speed Shortcuts
- **Lower-bound shift:** For "21 identical apples to 3 children, each $\ge 2$", immediately write $21 - 3(2) = 15$, then ${}^{15 + 3 - 1}C_{3 - 1} = {}^{17}C_2 = 136$. Done in 10 seconds!
- **Distinct vs Identical Triplets with $x + y + z = 15$:** Take total ${}^{17}C_2 = 136$, find all solutions of $2a + c = 15$ ($a \in \{0, 1, \dots, 7\}$, $8$ solutions: $1$ has $a = c = 5$ and $7$ have $a \neq c$), so subtract $1 + 3(7) = 22 \implies 114$!
- **Prime-Exponent Product Trick:** For positive integer solutions of $x_1 x_2 \dots x_r = p_1^{a_1} p_2^{a_2} \dots$, just multiply ${}^{a_i + r - 1}C_{r - 1}$ for each prime!

---

### Solved Examples (Topic 4.5)

#### Example 1 (Basic Foundation)
**Question:** In how many ways can $6$ distinct books be: (i) tied into $2$ equal unlabeled bundles of $3$, (ii) given to $2$ named students with $3$ books each, (iii) divided into $3$ unlabeled bundles of sizes $3, 2, 1$, (iv) distributed among $3$ named students receiving $3, 2, 1$ books in any order?
**Solution:**
- Step 1: (i) Two **equal** unlabeled groups: $\frac{6!}{(3!)^2 \cdot 2!} = \frac{720}{36 \times 2} = 10$.
- Step 2: (ii) Assign the $2$ bundles to $2$ distinct students ($\times 2!$): $10 \times 2 = 20$ (equivalently, $\frac{6!}{3!\,3!} = 20$).
- Step 3: (iii) Three **unequal** unlabeled groups ($3, 2, 1$ are all distinct, so no extra division!): $\frac{6!}{3!\,2!\,1!} = \frac{720}{12} = 60$.
- Step 4: (iv) Distribute those $3$ bundles to $3$ named students ($\times 3! = 6$): $60 \times 6 = 360$.

#### Example 2 (Basic Foundation)
**Question:** In how many ways can $10$ identical coins be distributed among $3$ beggars if: (i) any beggar may get zero coins, (ii) each beggar gets at least $1$ coin, (iii) beggar 1 gets $\ge 2$, beggar 2 gets $\ge 1$, and beggar 3 gets $\ge 3$?
**Solution:**
- Step 1: (i) Stars and Bars with $n = 10, r = 3$: ${}^{10 + 3 - 1}C_{3 - 1} = {}^{12}C_2 = \frac{12 \times 11}{2} = 66$.
- Step 2: (ii) Give $1$ coin to each beggar first ($10 - 3 = 7$ left): ${}^{7 + 3 - 1}C_{3 - 1} = {}^9C_2 = \frac{9 \times 8}{2} = 36$.
- Step 3: (iii) Pre-distribute $2 + 1 + 3 = 6$ coins ($10 - 6 = 4$ left): ${}^{4 + 3 - 1}C_{3 - 1} = {}^6C_2 = \frac{6 \times 5}{2} = 15$.

#### Example 3 (Application)
**Question:** In how many ways can $4$ distinct letters be mailed into $3$ distinct post boxes if: (i) any box may be empty, (ii) every post box receives **at least one** letter?
**Solution:**
- Step 1: (i) Each of the $4$ letters independently chooses any of the $3$ post boxes: $3^4 = 81$.
- Step 2: (ii) Apply Inclusion–Exclusion (subtract cases with at least $1$ empty box, add back $2$ empty boxes):
  $$3^4 - {}^3C_1(2^4) + {}^3C_2(1^4) = 81 - 3(16) + 3(1) = 81 - 48 + 3 = 36$$
- Step 3: Cross-check by grouping! Sizes must be $(2, 1, 1)$: unlabeled groups $= \frac{4!}{2!\,1!\,1!\cdot 2!} = 6$. Distribute to $3$ distinct boxes ($\times 3! = 6$): $6 \times 6 = 36$! Exact match!

#### Example 4 (Application)
**Question:** Four letters are written to four friends and four envelopes are addressed to them. In how many ways can the letters be placed in the envelopes so that **no letter** goes into its correct envelope?
**Solution:**
- Step 1: This is the derangement $D_4$!
- Step 2: Apply the formula:
  $$D_4 = 4!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!}\right) = 24\left(0 + \frac{1}{2} - \frac{1}{6} + \frac{1}{24}\right) = 12 - 4 + 1 = 9$$
- Step 3: Cross-check via recursion $D_n = (n - 1)(D_{n-1} + D_{n-2})$: $D_4 = 3(D_3 + D_2) = 3(2 + 1) = 9$!

#### Example 5 (JEE Main Style)
**Question:** Find the number of non-negative integer solutions of $x + y + z = 12$ subject to $0 \le x, y, z \le 5$.
**Solution:**
- Step 1: Total non-negative solutions ignoring upper bounds: ${}^{12 + 3 - 1}C_2 = {}^{14}C_2 = 91$.
- Step 2: Subtract cases where at least one variable is $\ge 6$. Choose which variable violates (${}^3C_1 = 3$ ways), say $x = x' + 6$ ($x' \ge 0$). Then $x' + y + z = 6$, giving ${}^{6 + 3 - 1}C_2 = {}^8C_2 = 28$ ways each. Subtract $3 \times 28 = 84$.
- Step 3: Add back cases where **two** variables are $\ge 6$ (subtracted twice!). Choose which $2$ (${}^3C_2 = 3$ ways), say $x = x' + 6, y = y' + 6$. Then $x' + y' + z = 0$, giving $1$ solution each ($x' = y' = z = 0$). Add back $3 \times 1 = 3$. (Three variables $\ge 6$ gives sum $\ge 18 > 12$, impossible!)
- Step 4: Valid solutions $= 91 - 84 + 3 = 10$.

---

### Try These (Topic 4.5)

1. **[Conceptual]** In how many ways can $6$ distinct toys be divided equally into $3$ **unlabeled** packets of $2$ toys each?
a) $15$
b) $45$
c) $90$
d) $120$

2. **[Conceptual]** In how many ways can $6$ distinct toys be distributed equally among $3$ **named** children ($2$ toys each)?
a) $15$
b) $45$
c) $90$
d) $180$

3. **[Conceptual]** The number of non-negative integer solutions $(x, y, z)$ to $x + y + z = 7$ is:
a) $15$
b) $21$
c) $28$
d) $36$

4. **[Conceptual]** The number of **positive** integer solutions $(x, y, z)$ to $x + y + z = 7$ is:
a) $15$
b) $21$
c) $36$
d) $42$

5. **[Conceptual]** In how many ways can $5$ distinct rings be assigned to $3$ distinct fingers (order of rings on a finger ignored, empty fingers allowed)?
a) $15$
b) $125$
c) $243$
d) $120$

6. **[Conceptual]** In how many ways can $8$ identical pencils be distributed among $3$ children so that each child gets at least $1$ pencil?
a) $21$
b) $28$
c) $36$
d) $45$

7. **[Conceptual]** In how many ways can $4$ distinct balls be placed into $2$ distinct boxes so that **neither** box is empty?
a) $8$
b) $12$
c) $14$
d) $16$

8. **[Conceptual]** The number of whole-number solutions $(x, y, z, w)$ to $x + y + z + w = 6$ is:
a) $56$
b) $70$
c) $84$
d) $120$

9. **[Conceptual]** Four guests leave their umbrellas at a desk and pick them up randomly. The number of ways in which **none** of the $4$ guests gets their own umbrella is:
a) $6$
b) $9$
c) $11$
d) $12$

10. **[Conceptual]** The number of integer solutions to $x + y + z = 10$ with $x \ge 1$, $y \ge 2$, and $z \ge 3$ is:
a) $10$
b) $15$
c) $21$
d) $28$

11. **[JEE Main 2026 Jan — 23 Jan Shift 2]** The number of ways in which $16$ identical oranges can be distributed to four children such that each child gets at least one orange is:
a) $455$
b) $429$
c) $403$
d) $384$

12. **[JEE Main 2024 Jan — 31 Jan Shift 2]** The number of ways in which $21$ identical apples can be distributed among three children such that each child gets at least $2$ apples is:
a) $406$
b) $130$
c) $142$
d) $136$

13. **[JEE Main 2023 Apr — 10 Apr Shift 2]** Eight persons are to be transported from city A to city B in three cars of different makes. If each car can accommodate at most three persons, then the number of ways in which they can be transported is:
a) $1120$
b) $3360$
c) $1680$
d) $560$

14. **[JEE Main 2023 Apr — 11 Apr Shift 1]** The number of triplets $(x, y, z)$ where $x, y, z$ are **distinct** non-negative integers satisfying $x + y + z = 15$ is:
a) $80$
b) $136$
c) $114$
d) $92$

15. **[JEE Main 2021 Feb — 25 Feb Shift 1]** The total number of positive integral solutions $(x, y, z)$ such that $xyz = 24$ is:
a) $36$
b) $45$
c) $24$
d) $30$

### Answer Key (Topic 4.5)

1. a
2. c
3. d
4. a
5. c
6. a
7. c
8. c
9. b
10. b
11. a
12. d
13. c
14. c
15. d

### Step-by-Step Solutions (Topic 4.5)

1. **a:** Dividing $6$ distinct objects into $3$ equal **unlabeled** groups of $2$: divide by $(2!)^3$ AND by $3!$ for the three identical group sizes: $\frac{6!}{(2!)^3 \cdot 3!} = \frac{720}{8 \times 6} = 15$.
2. **c:** Because the $3$ children are **distinct**, assign the $15$ unlabeled groupings in $3! = 6$ ways: $15 \times 6 = 90$ (or directly $\frac{6!}{2!\,2!\,2!} = 90$).
3. **d:** Stars and Bars with $n = 7, r = 3$ (zero allowed): ${}^{7 + 3 - 1}C_{3 - 1} = {}^9C_2 = \frac{9 \times 8}{2} = 36$.
4. **a:** Give $1$ to each variable first ($7 - 3 = 4$ left): ${}^{4 + 3 - 1}C_{3 - 1} = {}^6C_2 = \frac{6 \times 5}{2} = 15$.
5. **c:** Each of the $5$ distinct rings independently chooses $1$ of the $3$ distinct fingers: $3^5 = 243$.
6. **a:** Positive Stars and Bars with $n = 8, r = 3$: ${}^{8 - 1}C_{3 - 1} = {}^7C_2 = \frac{7 \times 6}{2} = 21$.
7. **c:** Total ways $= 2^4 = 16$. Subtract the $2$ ways where all $4$ balls land in Box 1 or all $4$ land in Box 2: $16 - 2 = 14$.
8. **c:** Stars and Bars with $n = 6, r = 4$ (zero allowed): ${}^{6 + 4 - 1}C_{4 - 1} = {}^9C_3 = \frac{9 \times 8 \times 7}{6} = 84$.
9. **b:** This is the derangement $D_4 = 4!\left(\frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!}\right) = 12 - 4 + 1 = 9$.
10. **b:** Pre-distribute $1 + 2 + 3 = 6$, leaving $N = 10 - 6 = 4$ to split among $3$ non-negative variables: ${}^{4 + 3 - 1}C_{3 - 1} = {}^6C_2 = 15$.
11. **a:** $16$ identical oranges to $4$ distinct children with $x_i \ge 1$. Give $1$ orange to each child ($16 - 4 = 12$ left), then distribute freely: ${}^{12 + 4 - 1}C_{4 - 1} = {}^{15}C_3 = \frac{15 \times 14 \times 13}{6} = 455$.
12. **d:** Give $2$ apples to each of the $3$ children ($21 - 6 = 15$ left). Distribute the remaining $15$ identical apples freely: ${}^{15 + 3 - 1}C_{3 - 1} = {}^{17}C_2 = \frac{17 \times 16}{2} = 136$.
13. **c:** To fit $8$ persons into $3$ **different** cars with capacity at most $3$ per car, the occupancy counts `(Car 1, Car 2, Car 3)` must be a permutation of `(3, 3, 2)`. There are $3$ such assignments: `(3,3,2), (3,2,3), (2,3,3)`. For each assignment, ways to distribute $8$ distinct persons $= \frac{8!}{3!\,3!\,2!} = \frac{40320}{72} = 560$. Total $= 3 \times 560 = 1680$.
14. **c:** Total non-negative integer triplets satisfying $x + y + z = 15$ is ${}^{15 + 3 - 1}C_2 = {}^{17}C_2 = 136$. Now subtract non-distinct triplets:
    - All three equal ($x = y = z$): only $(5, 5, 5)$ ($1$ triplet).
    - Exactly two equal: solve $2a + c = 15$ with $a \neq c$. Since $2a \le 15$, $a \in \{0, 1, 2, 3, 4, 6, 7\}$ ($7$ values; we skipped $a = 5$!). Each value gives $3$ permutations (e.g., $(a, a, c), (a, c, a), (c, a, a)$), giving $7 \times 3 = 21$ triplets.
    Distinct triplets $= 136 - 1 - 21 = 114$.
15. **d:** Prime-factorize $24 = 2^3 \cdot 3^1$. Write $x = 2^{a_1} 3^{b_1}$, $y = 2^{a_2} 3^{b_2}$, $z = 2^{a_3} 3^{b_3}$ with all exponents $\ge 0$. We need:
    - $a_1 + a_2 + a_3 = 3 \implies {}^{3 + 3 - 1}C_2 = {}^5C_2 = 10$ solutions, **AND**
    - $b_1 + b_2 + b_3 = 1 \implies {}^{1 + 3 - 1}C_2 = {}^3C_2 = 3$ solutions.
    By the Multiplication Rule: Total $= 10 \times 3 = 30$.

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2021 Mar — 17 Mar Shift 1]** Team A consists of $7$ boys and $n$ girls, and Team B has $4$ boys and $6$ girls. If a total of $52$ single matches can be arranged between these two teams when a boy plays against a boy and a girl plays against a girl, then $n$ is equal to:
a) $5$
b) $2$
c) $4$
d) $6$

2. **[JEE Main 2021 Jul — 25 Jul Shift 2]** If ${}^nP_r = {}^nP_{r+1}$ and ${}^nC_r = {}^nC_{r-1}$, then the value of $r$ is equal to:
a) $1$
b) $4$
c) $2$
d) $3$

3. **[JEE Main 2021 Jul — 27 Jul Shift 2]** Let $n$ be a non-negative integer. Then the number of positive divisors of the form $4n + 1$ of the number $(10)^{10} \cdot (11)^{11} \cdot (13)^{13}$ is equal to:
a) $840$
b) $924$
c) $960$
d) $1008$

4. **[JEE Main 2021 Aug — 27 Aug Shift 1]** A number is called a palindrome if it reads the same backward as well as forward (for example, $285582$ is a six-digit palindrome). The number of six-digit palindromes which are divisible by $55$ is:
a) $90$
b) $100$
c) $110$
d) $120$

5. **[JEE Main 2021 Aug — 26 Aug Shift 1]** The number of three-digit even numbers formed using the digits $0, 1, 3, 4, 6, 7$, if the repetition of digits is not allowed, is:
a) $52$
b) $48$
c) $60$
d) $44$

6. **[JEE Main 2025 Jan]** In a group of $3$ girls and $4$ boys, there are two boys $B_1$ and $B_2$. The number of ways in which these girls and boys can stand in a queue such that all the girls stand together, all the boys stand together, but $B_1$ and $B_2$ are not adjacent to each other, is:
a) $96$
b) $144$
c) $120$
d) $72$

7. **[JEE Main 2023 Apr — 08 Apr Shift 1]** The number of ways in which $5$ girls and $7$ boys can be seated at a round table so that no two girls sit together is:
a) $720$
b) $126(5!)^2$
c) $7(360)^2$
d) $7(720)^2$

8. **[JEE Main 2023 Apr — 08 Apr Shift 2]** If the number of words, with or without meaning, which can be made using all the letters of the word `MATHEMATICS` in which `C` and `S` do not come together is $(6!)k$, then $k$ is equal to:
a) $2835$
b) $5670$
c) $1890$
d) $945$

9. **[JEE Main 2023 Apr — 11 Apr Shift 2]** If the letters of the word `MATHS` are permuted and all possible words so formed are arranged as in a dictionary with serial numbers, then the serial number of the word `THAMS` is:
a) $103$
b) $102$
c) $101$
d) $104$

10. **[JEE Main 2024 Apr — 05 Apr Shift 2]** Sixty words can be made using all the letters of the word `BHBJO`, with or without meaning. If these words are written as in a dictionary, then the 50th word is:
a) `JBBOH`
b) `OBBJH`
c) `OBBHJ`
d) `HBBJO`

11. **[JEE Main 2023 Apr — 13 Apr Shift 2]** All words, with or without meaning, are made using all the letters of the word `MONDAY`. These words are written as in a dictionary with serial numbers. The serial number of the word `MONDAY` is:
a) $327$
b) $328$
c) $324$
d) $326$

12. **[JEE Main 2024 Jan — 31 Jan Shift 1]** The total number of words (with or without meaning) that can be formed out of the letters of the word `DISTRIBUTION` taken four at a time is equal to:
a) $3662$
b) $3702$
c) $3734$
d) $3766$

13. **[JEE Main 2026 Jan — 23 Jan Shift 1]** The number of 4-letter words, with or without meaning, which can be formed using the letters `PQRPQRSTUVP` is:
a) $1398$
b) $1422$
c) $1440$
d) $1464$

14. **[JEE Main 2025 Jan]** The number of 6-letter words, with or without meaning, that can be formed using the letters of the word `MATHS` such that any letter that appears in the word must appear at least twice, is:
a) $1380$
b) $1395$
c) $1400$
d) $1405$

15. **[JEE Main 2024 Apr — 08 Apr Shift 2]** The number of ways five alphabets can be chosen from the alphabets of the word `MATHEMATICS`, where the chosen alphabets are not necessarily distinct, is equal to:
a) $179$
b) $177$
c) $181$
d) $175$

16. **[JEE Main 2025 Apr]** Line $L_1$ of slope $2$ and line $L_2$ of slope $1$ intersect at the origin $O$. In the first quadrant, $P_1, P_2, \dots, P_{12}$ are $12$ points on line $L_1$ and $Q_1, Q_2, \dots, Q_9$ are $9$ points on line $L_2$. Then the total number of triangles that can be formed having vertices at three of the $22$ points $O, P_1, \dots, P_{12}, Q_1, \dots, Q_9$ is:
a) $1080$
b) $1134$
c) $1026$
d) $1188$

17. **[JEE Main 2024 Jan — 01 Feb Shift 2]** The lines $L_1, L_2, \dots, L_{20}$ are distinct. For $n = 1, 2, 3, \dots, 10$, all the lines $L_{2n-1}$ are parallel to each other and all the lines $L_{2n}$ pass through a given point $P$. The maximum number of points of intersection of pairs of lines from the set $\{L_1, L_2, \dots, L_{20}\}$ is equal to:
a) $100$
b) $102$
c) $101$
d) $145$

18. **[JEE Main 2025 Jan]** From all the English alphabets ($26$ letters), five letters are chosen and are arranged in alphabetical order. The total number of ways in which the middle letter is `M` is:
a) $5148$
b) $6084$
c) $4356$
d) $14950$

19. **[JEE Main 2024 Jan — 01 Feb Shift 1]** If $n$ is the number of ways five different employees can sit into four indistinguishable offices where any office may have any number of persons including zero, then $n$ is equal to:
a) $47$
b) $53$
c) $51$
d) $43$

20. **[JEE Main 2023 Apr — 11 Apr Shift 1]** In an examination, $5$ students have been allotted their seats as per their roll numbers. The number of ways in which **none** of the students sits on the allotted seat is:
a) $40$
b) $44$
c) $45$
d) $52$

21. **[Practice]** The largest natural number $n$ such that $10^n$ divides $45!$ is:
a) $9$
b) $10$
c) $11$
d) $12$

22. **[Practice]** The number of positive **even** divisors of $240$ is:
a) $12$
b) $14$
c) $16$
d) $20$

23. **[Practice]** How many 3-digit numbers divisible by $5$ — specifically ending in $0$ — can be formed using the digits $\{0, 1, 2, 3, 4\}$ if repetition is allowed?
a) $20$
b) $24$
c) $25$
d) $16$

24. **[Practice]** The value of $\dfrac{11! - 10!}{9!}$ is:
a) $90$
b) $99$
c) $110$
d) $100$

25. **[Practice]** How many 4-digit numbers greater than $5000$ can be formed using the digits $\{2, 4, 5, 7, 9\}$ without repetition?
a) $60$
b) $72$
c) $48$
d) $96$

26. **[Practice]** Six friends A, B, C, D, E, F line up in a row. In how many ways can they stand so that A, B, and C always stand **together**?
a) $72$
b) $120$
c) $144$
d) $288$

27. **[Practice]** In how many ways can $5$ boys and $5$ girls be seated around a round table so that boys and girls **alternate**?
a) $1440$
b) $5760$
c) $720$
d) $2880$

28. **[Practice]** The number of words formed using all letters of `ORANGE` such that all three vowels (`O, A, E`) are **never all together** is:
a) $504$
b) $576$
c) $624$
d) $144$

29. **[Practice]** The number of distinct arrangements of all letters of the word `COMMITTEE` is:
a) $45360$
b) $90720$
c) $22680$
d) $30240$

30. **[Practice]** How many shortest lattice paths go from $(0, 0)$ to $(5, 2)$ using only unit steps Right and Up?
a) $15$
b) $18$
c) $21$
d) $35$

31. **[Practice]** All words formed using the letters of `RAIN` are arranged in dictionary order. What is the rank of `RAIN`?
a) $18$
b) $19$
c) $20$
d) $21$

32. **[Practice]** The sum of all 4-digit numbers formed using all digits `1, 3, 5, 7` without repetition is:
a) $106656$
b) $96666$
c) $111100$
d) $104448$

33. **[Practice]** If ${}^nC_4 = {}^nC_6$, then the value of ${}^nC_3$ is:
a) $90$
b) $100$
c) $120$
d) $210$

34. **[Practice]** From $5$ men and $4$ women, how many committees of $4$ can be formed consisting of **exactly** $2$ men and $2$ women?
a) $45$
b) $60$
c) $90$
d) $120$

35. **[Practice]** Nine points lie in a plane such that $4$ of them are collinear and no other $3$ lie on the same straight line. How many triangles can be formed using these points?
a) $84$
b) $76$
c) $80$
d) $81$

36. **[Practice]** The total number of rectangles (including squares) on a $5 \times 5$ chessboard is:
a) $100$
b) $150$
c) $196$
d) $225$

37. **[Practice]** In how many ways can $3$ seats be selected from a row of $8$ seats so that **no two** selected seats are adjacent?
a) $20$
b) $24$
c) $35$
d) $56$

38. **[Practice]** In how many ways can $8$ distinct playing cards be divided equally into $2$ **unlabeled** packs of $4$ cards each?
a) $70$
b) $35$
c) $28$
d) $140$

39. **[Practice]** The number of **positive** integer solutions $(x, y, z, w)$ to $x + y + z + w = 10$ is:
a) $56$
b) $70$
c) $84$
d) $120$

40. **[Practice]** In how many ways can $4$ distinct prizes be distributed among $3$ students such that **each student gets at least one** prize?
a) $81$
b) $48$
c) $24$
d) $36$

### Answer Key (Unit-End Practice Set)

1. c
2. c
3. b
4. b
5. a
6. b
7. b
8. b
9. a
10. b
11. a
12. c
13. b
14. d
15. a
16. b
17. c
18. a
19. c
20. b
21. b
22. c
23. a
24. d
25. b
26. c
27. d
28. b
29. a
30. c
31. b
32. a
33. c
34. b
35. c
36. d
37. a
38. b
39. c
40. d

### Detailed Explanations (Unit-End Practice Set)

1. **c:** Boy-vs-boy matches $= {}^7C_1 \times {}^4C_1 = 28$. Girl-vs-girl matches $= {}^nC_1 \times {}^6C_1 = 6n$. By the Addition Rule: $28 + 6n = 52 \implies 6n = 24 \implies n = 4$.
2. **c:** From ${}^nP_r = {}^nP_{r+1}$: $\frac{n!}{(n - r)!} = \frac{n!}{(n - r - 1)!} \implies n - r = 1$. From ${}^nC_r = {}^nC_{r-1}$: since $r \neq r - 1$, we must have $r + (r - 1) = n \implies n = 2r - 1$. Substitute into the first equation: $(2r - 1) - r = 1 \implies r - 1 = 1 \implies r = 2$ (and $n = 3$).
3. **b:** Prime-factorize $N = 2^{10} \cdot 5^{10} \cdot 11^{11} \cdot 13^{13}$. Check each prime modulo $4$: $2$ must have exponent $0$ ($1$ choice, else divisor is even). Both $5 \equiv 1 \pmod 4$ and $13 \equiv 1 \pmod 4$ stay $\equiv 1$ for *every* exponent ($11$ choices for $5$, $14$ choices for $13$). Since $11 \equiv -1 \pmod 4$, its exponent must be **even**: $\{0, 2, 4, 6, 8, 10\}$ ($6$ choices). Total divisors of the form $4n + 1 = 1 \times 11 \times 14 \times 6 = 924$.
4. **b:** Any 6-digit palindrome has the form `abccba` with $a \neq 0$. Notice the alternating digit sum is $a - b + c - c + b - a = 0$, so **every** 6-digit palindrome is automatically divisible by $11$! To be divisible by $55 = 5 \times 11$, it only needs to be divisible by $5$, forcing $a = 5$ (since $a$ cannot be $0$). Digits $b$ and $c$ can each take any of the $10$ values $\{0, 1, \dots, 9\}$. Total $= 10 \times 10 = 100$.
5. **a:** Split into two disjoint cases because `0` cannot be the first digit:
   - Case 1 (ends in `0`): remaining $2$ places filled from $\{1, 3, 4, 6, 7\}$ in $5 \times 4 = 20$ ways.
   - Case 2 (ends in `4` or `6`, $2$ choices): hundreds place cannot be `0` or the chosen units digit ($4$ choices); tens place takes any of the remaining $4$ digits ($4$ choices). Ways $= 2 \times 4 \times 4 = 32$.
   Total $= 20 + 32 = 52$.
6. **b:** Treat all $3$ girls as $1$ block (`G`) and all $4$ boys as $1$ block (`B`). The two blocks can stand in $2! = 2$ orders (`GB` or `BG`). Inside `G`, the $3$ girls arrange in $3! = 6$ ways. Inside `B`, total arrangements minus those with $B_1, B_2$ adjacent $= 4! - (3! \times 2!) = 24 - 12 = 12$. Total $= 2 \times 6 \times 12 = 144$.
7. **b:** Seat the $7$ boys around the round table first in $(7 - 1)! = 6!$ ways. This creates **$7$** distinct gaps around the circle. Choose $5$ of those $7$ gaps for the girls and arrange them: ${}^7C_5 \times 5! = 21 \times 5!$. Total $= 6! \times 21 \times 5! = (6 \cdot 5!) \times 21 \times 5! = 126(5!)^2$.
8. **b:** `MATHEMATICS` has $11$ letters: `M`(2), `A`(2), `T`(2), `H`(1), `E`(1), `I`(1), `C`(1), `S`(1). Remove `C` and `S` and arrange the remaining $9$ letters in $\frac{9!}{2!\,2!\,2!} = \frac{9 \times 8 \times 7 \times 6!}{8} = 63 \cdot 6!$ ways. This creates $10$ gaps; place `C` and `S` into $2$ of the $10$ gaps in ${}^{10}P_2 = 10 \times 9 = 90$ ways. Total $= 63 \times 90 \times 6! = 5670 \cdot 6!$, so $k = 5670$.
9. **a:** Alphabetical order of `MATHS`: `A, H, M, S, T` ($5$ distinct). Words starting with `A, H, M, S`: $4 \times 4! = 96$. Fix `T` (left: `A, H, M, S`): words starting with `TA` give $3! = 6$ (subtotal $= 102$). Next comes `TH`, and the remaining `A, M, S` are already in alphabetical order — giving `THAMS` as the very next word! Rank $= 102 + 1 = 103$.
10. **b:** Alphabetical order of `BHBJO`: `B, B, H, J, O`.
    - Starting with `B` (left: `B, H, J, O`, distinct): $4! = 24$ (1–24).
    - Starting with `H` (left: `B, B, J, O`): $\frac{4!}{2!} = 12$ (25–36).
    - Starting with `J` (left: `B, B, H, O`): $\frac{4!}{2!} = 12$ (37–48).
    - Now start with `O` (left: `B, B, H, J`). In dictionary order: 49th is `OBBHJ`, **50th is `OBBJH`**.
11. **a:** Alphabetical order of `MONDAY`: `A, D, M, N, O, Y`.
    - Starting with `A, D`: $2 \times 5! = 240$.
    - Starting with `MA, MD, MN`: $3 \times 4! = 72$ (subtotal $= 312$).
    - Starting with `MOA, MOD`: $2 \times 3! = 12$ (subtotal $= 324$).
    - Starting with `MONA`: $2! = 2$ (subtotal $= 326$).
    - Next word is `MONDAY` ($+1$). Rank $= 326 + 1 = 327$.
12. **c:** Letters of `DISTRIBUTION` ($12$ letters, $9$ distinct): `I`(3), `T`(2), `D, S, R, B, U, O, N` ($1$ each). Split by repetition pattern for a 4-letter word:
    - All $4$ distinct: ${}^9C_4 \times 4! = 126 \times 24 = 3024$.
    - $1$ pair $+ 2$ distinct: choose repeating letter from `{I, T}` (${}^2C_1 = 2$), choose $2$ from remaining $8$ (${}^8C_2 = 28$), arrange ($\frac{4!}{2!} = 12$) $\implies 2 \times 28 \times 12 = 672$.
    - $2$ pairs: must be `{I, I, T, T}` (${}^2C_2 = 1$), arrange ($\frac{4!}{2!\,2!} = 6$) $\implies 6$.
    - $1$ triple $+ 1$ distinct: triple must be `III` ($1$), choose $1$ from $8$ ($8$), arrange ($\frac{4!}{3!} = 4$) $\implies 32$.
    Total $= 3024 + 672 + 6 + 32 = 3734$.
13. **b:** Letters of `PQRPQRSTUVP` ($11$ letters, $7$ distinct): `P`(3), `Q`(2), `R`(2), `S, T, U, V` ($1$ each). Split 4-letter words by pattern:
    - All $4$ distinct: ${}^7C_4 \times 4! = 35 \times 24 = 840$.
    - $1$ pair $+ 2$ distinct: ${}^3C_1 \times {}^6C_2 \times \frac{4!}{2!} = 3 \times 15 \times 12 = 540$.
    - $2$ pairs: ${}^3C_2 \times \frac{4!}{2!\,2!} = 3 \times 6 = 18$.
    - $1$ triple $+ 1$ distinct: only `P` can triple ($1$), pick $1$ from $6$ ($6$), arrange ($\frac{4!}{3!} = 4$) $\implies 24$.
    Total $= 840 + 540 + 18 + 24 = 1422$.
14. **d:** `MATHS` has $5$ distinct letters. Any letter used in the 6-letter word must appear at least twice, so the possible frequency patterns summing to $6$ are:
    - `(6)` (1 letter used 6 times): ${}^5C_1 \times 1 = 5$.
    - `(4, 2)` (2 letters): ${}^5C_2 \times 2 \times \frac{6!}{4!\,2!} = 10 \times 2 \times 15 = 300$ (factor $2$ chooses which of the 2 letters appears $4$ times).
    - `(3, 3)` (2 letters): ${}^5C_2 \times \frac{6!}{3!\,3!} = 10 \times 20 = 200$.
    - `(2, 2, 2)` (3 letters): ${}^5C_3 \times \frac{6!}{2!\,2!\,2!} = 10 \times 90 = 900$.
    Total $= 5 + 300 + 200 + 900 = 1405$.
15. **a:** `MATHEMATICS` has $8$ distinct letters: `M`(2), `A`(2), `T`(2), `H, E, I, C, S` ($1$ each). Since order does not matter (selection only!), count patterns for choosing $5$ letters:
    - All $5$ distinct: ${}^8C_5 = 56$.
    - $1$ pair $+ 3$ distinct: ${}^3C_1 \times {}^7C_3 = 3 \times 35 = 105$.
    - $2$ pairs $+ 1$ distinct: ${}^3C_2 \times {}^6C_1 = 3 \times 6 = 18$.
    Total $= 56 + 105 + 18 = 179$.
16. **b:** Line $L_1$ contains $13$ collinear points ($O$ and $P_1, \dots, P_{12}$); line $L_2$ contains $10$ collinear points ($O$ and $Q_1, \dots, Q_9$). Total triangles from all $22$ points minus flat triples on $L_1$ and $L_2$:
    $${}^{22}C_3 - {}^{13}C_3 - {}^{10}C_3 = 1540 - 286 - 120 = 1134$$
    *(Check: $1 \cdot 12 \cdot 9 + 12 \cdot {}^9C_2 + {}^{12}C_2 \cdot 9 = 108 + 432 + 594 = 1134$!)*
17. **c:** Among $20$ distinct lines, the $10$ odd-indexed lines are mutually parallel ($0$ intersections among themselves), and the $10$ even-indexed lines all pass through one single point $P$ ($1$ intersection instead of ${}^{10}C_2$). Maximum intersections $= {}^{20}C_2 - {}^{10}C_2 - {}^{10}C_2 + 1 = 190 - 45 - 45 + 1 = 101$.
18. **a:** To have `M` as the middle (3rd) letter in strict alphabetical order, choose $2$ letters from the $12$ letters before `M` (`A` to `L`) **AND** $2$ letters from the $13$ letters after `M` (`N` to `Z`). Since alphabetical order is unique, total $= {}^{12}C_2 \times {}^{13}C_2 = 66 \times 78 = 5148$.
19. **c:** Both empty offices and multiple employees per office are allowed, and the $4$ offices are **indistinguishable**. List all descending size-partitions of $5$ into at most $4$ parts and compute unlabeled groupings (dividing by $k!$ whenever $k$ sizes repeat!):
    - `(5)`: $1$
    - `(4, 1)`: $\frac{5!}{4!\,1!} = 5$
    - `(3, 2)`: $\frac{5!}{3!\,2!} = 10$
    - `(3, 1, 1)`: $\frac{5!}{3!\,1!\,1!\cdot 2!} = 10$
    - `(2, 2, 1)`: $\frac{5!}{2!\,2!\,1!\cdot 2!} = 15$
    - `(2, 1, 1, 1)`: $\frac{5!}{2!\,(1!)^3\cdot 3!} = 10$
    Total $= 1 + 5 + 10 + 10 + 15 + 10 = 51$.
20. **b:** This is the derangement $D_5$:
    $$D_5 = 5!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \frac{1}{4!} - \frac{1}{5!}\right) = 60 - 20 + 5 - 1 = 44$$
21. **b:** Since $10 = 2 \times 5$ and $E_2(45!) > E_5(45!)$, the largest power of $10$ dividing $45!$ is $E_5(45!) = \lfloor 45/5 \rfloor + \lfloor 45/25 \rfloor = 9 + 1 = 10$.
22. **c:** Prime-factorize $240 = 16 \times 15 = 2^4 \cdot 3^1 \cdot 5^1$. Even divisors must take $2$'s exponent from $\{1, 2, 3, 4\}$ ($4$ choices): $4 \times (1 + 1) \times (1 + 1) = 4 \times 2 \times 2 = 16$.
23. **a:** Hundreds place $\in \{1, 2, 3, 4\}$ ($4$ choices, no leading zero), tens place $\in \{0, 1, 2, 3, 4\}$ ($5$ choices, repetition allowed), units place is fixed as `0` ($1$ choice). Total $= 4 \times 5 \times 1 = 20$.
24. **d:** Factor out $10!$: $\frac{10!(11 - 1)}{9!} = \frac{(10 \times 9!) \times 10}{9!} = 100$.
25. **b:** Thousands place must be from $\{5, 7, 9\}$ ($3$ choices). Remaining $3$ places filled from the remaining $4$ digits: ${}^4P_3 = 4 \times 3 \times 2 = 24$. Total $= 3 \times 24 = 72$.
26. **c:** Bundle `(ABC)` as $1$ unit. Now $4$ units (`(ABC), D, E, F`) arrange in $4! = 24$ ways. Inside `(ABC)`, the $3$ friends swap in $3! = 6$ ways. Total $= 24 \times 6 = 144$.
27. **d:** Around a round table, seat the $5$ boys first in $(5 - 1)! = 4! = 24$ ways. This creates $5$ distinct gaps between boys. Place the $5$ girls into those $5$ gaps in $5! = 120$ ways. Total $= 24 \times 120 = 2880$. (No factor of $2$, because rotating a circle shifts everyone identically!)
28. **b:** `ORANGE` has $6$ distinct letters (`O, A, E` are vowels). Total arrangements $= 6! = 720$. Arrangements with all $3$ vowels bundled together $= 4! \times 3! = 24 \times 6 = 144$. Never all together $= 720 - 144 = 576$.
29. **a:** `COMMITTEE` has $9$ letters: `C`(1), `O`(1), `M`(2), `I`(1), `T`(2), `E`(2). Distinct arrangements $= \frac{9!}{2!\,2!\,2!} = \frac{362880}{8} = 45360$.
30. **c:** Every shortest path uses $5$ Right steps and $2$ Up steps ($7$ steps total): $\frac{7!}{5!\,2!} = \frac{7 \times 6}{2} = 21$.
31. **b:** Alphabetical letters of `RAIN`: `A, I, N, R`. Words starting with `A, I, N`: $3 \times 3! = 18$. Next comes `R`, and remaining `A, I, N` are already sorted alphabetically, so `RAIN` is word number $18 + 1 = 19$.
32. **a:** There are $4! = 24$ distinct numbers; each digit appears $3! = 6$ times in every column. Column sum $= 6(1 + 3 + 5 + 7) = 6 \times 16 = 96$. Total sum $= 96 \times 1111 = 106656$.
33. **c:** From ${}^nC_4 = {}^nC_6$ with $4 \neq 6$, we get $n = 4 + 6 = 10$. Therefore ${}^{10}C_3 = \frac{10 \times 9 \times 8}{6} = 120$.
34. **b:** Select $2$ men from $5$ **AND** $2$ women from $4$: ${}^5C_2 \times {}^4C_2 = 10 \times 6 = 60$.
35. **c:** Total triples minus flat triples from the $4$ collinear points: ${}^9C_3 - {}^4C_3 = 84 - 4 = 80$.
36. **d:** A $5 \times 5$ chessboard has $6$ horizontal and $6$ vertical grid lines. Rectangles $= {}^6C_2 \times {}^6C_2 = 15 \times 15 = 225$.
37. **a:** Non-adjacent selection of $r = 3$ from $n = 8$ seats: ${}^{n - r + 1}C_r = {}^{8 - 3 + 1}C_3 = {}^6C_3 = 20$.
38. **b:** Dividing $8$ distinct cards into $2$ equal **unlabeled** packs of $4$: $\frac{8!}{(4!)^2 \cdot 2!} = \frac{40320}{576 \times 2} = 35$.
39. **c:** Positive integer solutions ($x_i \ge 1$) of $x + y + z + w = 10$: ${}^{10 - 1}C_{4 - 1} = {}^9C_3 = \frac{9 \times 8 \times 7}{6} = 84$.
40. **d:** By Inclusion–Exclusion (distinct prizes to distinct students, no student empty): $3^4 - {}^3C_1(2^4) + {}^3C_2(1^4) = 81 - 48 + 3 = 36$.
