# Unit 02: Algebra — Part 1 (Class 11)

## Complete List of AMUEEE Topics

This unit builds the complete Class 11 algebraic toolkit tested heavily in AMUEEE B.Tech. Every single subtopic from the official syllabus is covered with Class 10 intuition bridging smoothly to entrance-level speed and rigor:

- **Topic 2.1: Principle of Mathematical Induction** — Process of proof by induction; motivating the application by looking at natural numbers $\mathbb{N}$ as the least inductive subset of real numbers $\mathbb{R}$; Principle of Mathematical Induction (base step, inductive hypothesis, inductive step) and simple applications (summation identities, divisibility proofs, inequalities).
- **Topic 2.2: Complex Numbers and Quadratic Equations** — Need for complex numbers, especially $\sqrt{-1}$, motivated by inability to solve certain quadratic equations; brief description of algebraic properties of complex numbers; Argand plane and polar representation of complex numbers; statement of Fundamental Theorem of Algebra; solution of quadratic equations in the complex number system.
- **Topic 2.3: Linear Inequalities** — Linear inequalities; algebraic solutions of linear inequalities in one variable and their representation on the number line; graphical solution of linear inequalities in two variables; solution of system of linear inequalities in two variables.
- **Topic 2.4: Permutations and Combinations** — Fundamental Principle of Counting; factorial $n$ ($n!$); permutations and combinations, derivation of formulae for $^nP_r$ and $^nC_r$ and their connections; simple applications (restrictions, alike objects, circular arrangements, selections, dictionary rank, geometry counting).
- **Topic 2.5: Binomial Theorem** — History, statement and proof of the Binomial Theorem for positive integral indices; Pascal's triangle; general and middle term in binomial expansion; simple applications (term independent of $x$, approximations, remainders, greatest coefficient/term).
- **Topic 2.6: Sequence and Series** — Sequence and series; Arithmetic Progression (AP), Arithmetic Mean (AM); Geometric Progression (GP), general term of a GP, sum of $n$ terms of a GP, Geometric Mean (GM), relation between AM and GM; sum to $n$ terms of the special series $\sum n$, $\sum n^2$ and $\sum n^3$.

---

## Topic 2.1: Principle of Mathematical Induction

#### Everyday Intuition

Imagine lining up ten thousand dominoes on a long hallway floor. You want to be 100% sure that **every single domino** falls. Do you need to check each domino one by one with a camera? No! You only need to verify **two simple facts**:

1. **You push the first domino** and it falls.
2. **Spacing check:** Whenever *any* domino (say the $k$-th domino) falls, it is positioned close enough to knock down the very next one (the $(k+1)$-th domino).

If both facts are true, domino 1 knocks down domino 2, domino 2 knocks down domino 3, domino 3 knocks down domino 4, and the chain never stops! That is literally the **Principle of Mathematical Induction (PMI)**.

Why does this work for natural numbers $\mathbb{N} = \{1, 2, 3, \dots\}$? In Class 10 you tested formulas like $1 + 3 + 5 = 9 = 3^2$ for a few numbers. Testing ten examples can suggest a pattern, **never** prove it for all infinity. Look at $n^2 - n + 41$: it gives a prime number for $n = 1, 2, 3, \dots, 40$, giving a false sense of certainty — yet at $n = 41$, it gives $41^2 - 41 + 41 = 41^2$, which is **not** prime!

Inside the real numbers $\mathbb{R}$, a subset $S \subseteq \mathbb{R}$ is called an **inductive set** if:
- $1 \in S$, and
- whenever $x \in S$, we also have $x + 1 \in S$.

Many subsets of $\mathbb{R}$ are inductive — for example, $\mathbb{R}$ itself, $\mathbb{Z}$, $[1, \infty)$, and $\{1, 1.5, 2, 2.5, \dots\}$. Notice that **every** inductive subset contains $1$, then $1+1=2$, then $2+1=3$, and so on — so it must contain all of $\mathbb{N}$! Therefore, **$\mathbb{N}$ is the least (smallest) inductive subset of $\mathbb{R}$**. That single property is why proving $1 \in T$ and "$k \in T \implies k+1 \in T$" for the truth set $T = \{n \in \mathbb{N} : P(n) \text{ is true}\}$ forces $T = \mathbb{N}$!

#### Step-by-Step Concept Mechanism

To prove a mathematical statement $P(n)$ holds for all natural numbers $n \ge n_0$ (usually $n_0 = 1$):

1. **Step 1 — Statement Formulation:** Name the proposition $P(n)$ clearly (equation, divisibility claim, or inequality involving $n$).
2. **Step 2 — Base Step (Anchor):** Plug in $n = n_0$ (usually $n = 1$) and verify directly that $P(n_0)$ is true. This knocks down the first domino.
3. **Step 3 — Inductive Hypothesis:** *Assume* that $P(k)$ is true for some arbitrary natural number $k \ge n_0$. (Think of this as assuming the $k$-th domino has fallen — **do not** prove $P(k)$!)
4. **Step 4 — Inductive Step (Bridge):** Using $P(k)$, prove algebraically that $P(k+1)$ is true.
   - For **sum identities**: write the LHS of $P(k+1)$ as $(\text{LHS of } P(k)) + (k+1)\text{-th term}$, substitute $P(k)$, and factor until it matches the RHS of $P(k+1)$.
   - For **divisibility proofs** ($d \mid f(n)$): write $f(k) = d \cdot m$ ($m \in \mathbb{Z}$), isolate the exponential or highest power term (e.g. $7^k = 4m + 3^k$), substitute into $f(k+1)$, and factor out $d$.
   - For **inequalities**: start from the true inequality $P(k)$, perform a valid step (add/multiply by a positive quantity) to reach the LHS of $P(k+1)$, and bridge to the RHS of $P(k+1)$ using an obvious comparison.
5. **Step 5 — Conclusion:** By PMI, since the truth set is an inductive subset of $\mathbb{N}$ containing $n_0$, $P(n)$ is true for all integers $n \ge n_0$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 230" width="100%" height="230" role="img" aria-label="Domino analogy for Principle of Mathematical Induction">
  <defs>
    <marker id="u02t1-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="u02t1-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="672" height="222" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="28" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0f172a">Principle of Mathematical Induction: The Domino Chain</text>
  <!-- Floor line -->
  <line x1="40" y1="168" x2="640" y2="168" stroke="#475569" stroke-width="2.5"/>
  <!-- Push arrow for Base Step -->
  <line x1="42" y1="110" x2="88" y2="122" stroke="#047857" stroke-width="2.5" marker-end="url(#u02t1-arrow-green)"/>
  <text x="64" y="74" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#047857">Step 1: Base</text>
  <text x="64" y="89" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" fill="#065f46">P(1) is TRUE</text>
  <!-- Domino 1 (tilted) -->
  <g transform="translate(105,168) rotate(22)">
    <rect x="-12" y="-82" width="24" height="82" rx="4" fill="#10b981" stroke="#065f46" stroke-width="1.5"/>
    <text x="0" y="-42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff">1</text>
    <text x="0" y="-22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#ecfdf5">P(1)</text>
  </g>
  <!-- Domino 2 (tilted) -->
  <g transform="translate(172,168) rotate(18)">
    <rect x="-12" y="-82" width="24" height="82" rx="4" fill="#34d399" stroke="#065f46" stroke-width="1.5"/>
    <text x="0" y="-42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#064e3b">2</text>
    <text x="0" y="-22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#064e3b">P(2)</text>
  </g>
  <!-- Domino 3 (tilted slightly) -->
  <g transform="translate(238,168) rotate(12)">
    <rect x="-12" y="-82" width="24" height="82" rx="4" fill="#6ee7b7" stroke="#047857" stroke-width="1.5"/>
    <text x="0" y="-42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#064e3b">3</text>
    <text x="0" y="-22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#064e3b">P(3)</text>
  </g>
  <!-- Ellipsis -->
  <circle cx="288" cy="130" r="3" fill="#64748b"/>
  <circle cx="304" cy="130" r="3" fill="#64748b"/>
  <circle cx="320" cy="130" r="3" fill="#64748b"/>
  <!-- Domino k -->
  <g transform="translate(366,168) rotate(18)">
    <rect x="-14" y="-84" width="28" height="84" rx="4" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.5"/>
    <text x="0" y="-44" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff">k</text>
    <text x="0" y="-22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#dbeafe">P(k)</text>
  </g>
  <!-- Curved bridge arrow -->
  <path d="M 382 78 Q 422 46 462 76" fill="none" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#u02t1-arrow)"/>
  <text x="422" y="54" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">Step 2: Link</text>
  <text x="422" y="68" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#1e40af">P(k) ⇒ P(k+1)</text>
  <!-- Domino k+1 -->
  <g transform="translate(466,168)">
    <rect x="-15" y="-84" width="30" height="84" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="1.5"/>
    <text x="0" y="-44" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">k+1</text>
    <text x="0" y="-22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" fill="#fef3c7">P(k+1)</text>
  </g>
  <!-- Ellipsis 2 -->
  <circle cx="516" cy="130" r="3" fill="#64748b"/>
  <circle cx="532" cy="130" r="3" fill="#64748b"/>
  <circle cx="548" cy="130" r="3" fill="#64748b"/>
  <!-- Infinity domino -->
  <g transform="translate(592,168)">
    <rect x="-16" y="-84" width="32" height="84" rx="4" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.5" stroke-dasharray="4,2"/>
    <text x="0" y="-40" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#5b21b6">∞</text>
    <text x="0" y="-20" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#5b21b6">all n</text>
  </g>
  <!-- Bottom summary -->
  <rect x="48" y="182" width="584" height="32" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
  <text x="340" y="202" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.2" fill="#1e3a8a">Truth set T = {n ∈ ℕ : P(n) true} is inductive and contains 1  ⇒  Since ℕ is the least inductive subset of ℝ, T = ℕ.</text>
</svg>

#### Formulas, Symbols & Conditions

- **Inductive Subset of $\mathbb{R}$:** $S \subseteq \mathbb{R}$ such that (i) $1 \in S$, and (ii) $x \in S \implies x + 1 \in S$.
- **Least Inductive Subset Theorem:** $\mathbb{N} \subseteq S$ for every inductive subset $S$ of $\mathbb{R}$; hence $\mathbb{N}$ is the smallest inductive subset of $\mathbb{R}$.
- **First Principle of Mathematical Induction:** If $P(1)$ is true, and $[P(k) \text{ true} \implies P(k+1) \text{ true}]$ for all $k \in \mathbb{N}$, then $P(n)$ is true for all $n \in \mathbb{N}$.
- **Generalized Base Step:** If $P(n_0)$ is true for some fixed integer $n_0$, and $P(k) \implies P(k+1)$ for all integers $k \ge n_0$, then $P(n)$ is true for all integers $n \ge n_0$.
- **Standard Induction-Proved Sum Results ($n \in \mathbb{N}$):**
  - $1 + 2 + 3 + \dots + n = \frac{n(n+1)}{2}$
  - $1 + 3 + 5 + \dots + (2n-1) = n^2$
  - $1^2 + 2^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}$
  - $1^3 + 2^3 + \dots + n^3 = \left[\frac{n(n+1)}{2}\right]^2$
  - $1\cdot 2 + 2\cdot 3 + \dots + n(n+1) = \frac{n(n+1)(n+2)}{3}$
- **Standard Divisibility Results ($n \in \mathbb{N}$):**
  - $a^n - b^n$ is always divisible by $(a - b)$ for all $n \in \mathbb{N}$ ($a \neq b$).
  - $a^n + b^n$ is divisible by $(a + b)$ for all **odd** $n \in \mathbb{N}$ ($a + b \neq 0$).
  - $a^n - b^n$ is divisible by $(a + b)$ for all **even** $n \in \mathbb{N}$ ($a + b \neq 0$).
- **Condition:** Induction applies **only** to discrete countable indices ($n \in \mathbb{N}$ or integers $n \ge n_0$), never directly to all real numbers $x \in \mathbb{R}$.

#### Common Mistakes & Traps

- **Trap 1 — Skipping the Base Step:** Consider the false claim $P(n): 1 + 2 + \dots + n = \frac{n(n+1)}{2} + 10$. Notice that adding $(k+1)$ to both sides preserves $+10$, so $P(k) \implies P(k+1)$ is *mathematically valid*! Yet $P(n)$ is false for **every** $n \in \mathbb{N}$ because $P(1)$ fails ($1 \neq 11$). Always verify the base step!
- **Trap 2 — Assuming the first few examples prove "for all $n$":** Checking $n = 1, 2, 3$ cannot rule out later counterexamples like $n^2 - n + 41$ failing at $n = 41$.
- **Trap 3 — Using $n_0 = 1$ when the statement starts later:** Inequalities like $2^n > n^2$ are true for $n = 1$ ($2 > 1$), **false** for $n = 2, 3, 4$, and then true for all $n \ge 5$! Always find the smallest $n_0$ where the chain holds without gaps.
- **Trap 4 — Circular reasoning in the inductive step:** Writing out $P(k+1)$ and manipulating both sides as if they are already equal assumes what you are trying to prove. Start strictly from one side (LHS) and deduce the other (RHS).
- **Trap 5 — Treating $k$ as a fixed constant or forgetting $n \in \mathbb{N}$:** In AMUEEE MCQs asking "least natural number" vs "least integer", read carefully whether $n = 0$ is allowed ($\mathbb{N} = \{1, 2, 3, \dots\}$ in Indian JEE/AMUEEE textbooks).

#### AMUEEE Speed Shortcuts

- **MCQ Elimination by $n = 1, 2, 3$:** In AMUEEE, you rarely have to write a full induction proof! To find a constant $\lambda$, a formula $S_n$, or a divisor $d$ valid "for all $n \in \mathbb{N}$":
  - Plug $n = 1$ to get $f(1)$ and immediately eliminate wrong options.
  - If two options survive (or for divisibility), plug $n = 2$ and take $\gcd(f(1), f(2))$ — that gives the exact candidate universal divisor in 10 seconds!
- **Modular Arithmetic Power Trick:** For divisibility of $A^n + Bn + C$ by $d$, check $A \bmod d$:
  - $49^n = (48 + 1)^n$, or notice $49 \equiv 1 \pmod{8}$, and better still $49^n = (1 + 48)^n \equiv 1 + 48n \pmod{64}$ because $48^2$ is divisible by $64$!
  - $10^{2n-1} + 1 \equiv (-1)^{2n-1} + 1 = 0 \pmod{11}$ — solved in 2 seconds!
- **Quick Counterexample Check:** When asked "which statement is false for all $n \in \mathbb{N}$?", immediately test $n = 1, 2$, and look for quadratic prime-claim traps like $n^2 - n + p$ (substitute $n = p$, giving $p^2$, composite!).

### Solved Examples

#### Example 1 (Basic)
Prove by the Principle of Mathematical Induction that for all $n \in \mathbb{N}$,
$$1 + 3 + 5 + \dots + (2n - 1) = n^2.$$

**Solution:**
Let $P(n): 1 + 3 + 5 + \dots + (2n - 1) = n^2$.
- **Base Step ($n = 1$):** $\text{LHS} = 1$, $\text{RHS} = 1^2 = 1$. Since $\text{LHS} = \text{RHS}$, $P(1)$ is true.
- **Inductive Hypothesis:** Assume $P(k)$ holds for some $k \in \mathbb{N}$:
  $$1 + 3 + 5 + \dots + (2k - 1) = k^2.$$
- **Inductive Step ($n = k+1$):** Add the $(k+1)$-th odd term, $(2(k+1)-1) = 2k + 1$, to the LHS of $P(k)$:
  $$\text{LHS of } P(k+1) = [1 + 3 + \dots + (2k - 1)] + (2k + 1) = k^2 + 2k + 1 = (k + 1)^2 = \text{RHS of } P(k+1).$$
Thus $P(k+1)$ is true whenever $P(k)$ is true. By PMI, $P(n)$ holds for all $n \in \mathbb{N}$.

#### Example 2 (Moderate)
Prove by PMI that $7^n - 3^n$ is divisible by $4$ for all $n \in \mathbb{N}$.

**Solution:**
Let $P(n): 7^n - 3^n$ is divisible by $4$.
- **Base Step ($n = 1$):** $7^1 - 3^1 = 4$, which is divisible by $4$. So $P(1)$ is true.
- **Inductive Hypothesis:** Assume $P(k)$ is true for some $k \in \mathbb{N}$, so $7^k - 3^k = 4m$ for some $m \in \mathbb{Z}$, giving $7^k = 4m + 3^k$.
- **Inductive Step ($n = k+1$):**
  $$7^{k+1} - 3^{k+1} = 7 \cdot 7^k - 3 \cdot 3^k = 7(4m + 3^k) - 3 \cdot 3^k = 28m + 4 \cdot 3^k = 4(7m + 3^k).$$
Since $7m + 3^k \in \mathbb{Z}$, $7^{k+1} - 3^{k+1}$ is divisible by $4$. Thus $P(k+1)$ is true. By PMI, $7^n - 3^n$ is divisible by $4$ for all $n \in \mathbb{N}$.

#### Example 3 (Moderate)
Prove by PMI that for all $n \in \mathbb{N}$,
$$1\cdot 2 + 2\cdot 3 + 3\cdot 4 + \dots + n(n+1) = \frac{n(n+1)(n+2)}{3}.$$

**Solution:**
Let $P(n)$ be the given statement.
- **Base Step ($n = 1$):** $\text{LHS} = 1\cdot 2 = 2$. $\text{RHS} = \frac{1\cdot 2\cdot 3}{3} = 2$. So $P(1)$ is true.
- **Inductive Hypothesis:** Assume $1\cdot 2 + 2\cdot 3 + \dots + k(k+1) = \frac{k(k+1)(k+2)}{3}$ for some $k \in \mathbb{N}$.
- **Inductive Step ($n = k+1$):**
  $$\text{LHS} = \frac{k(k+1)(k+2)}{3} + (k+1)(k+2) = (k+1)(k+2)\left(\frac{k}{3} + 1\right) = \frac{(k+1)(k+2)(k+3)}{3}.$$
This matches the RHS for $n = k+1$. Hence, by PMI, $P(n)$ is true for all $n \in \mathbb{N}$.

#### Example 4 (Tricky)
Find the smallest positive integer $n_0$ such that $2^n > n^2$ holds for all integers $n \ge n_0$, and prove it by induction.

**Solution:**
First test small positive integers to locate where the chain holds without breaking:
- $n = 1$: $2 > 1$ (true)
- $n = 2$: $4 > 4$ (false)
- $n = 3$: $8 > 9$ (false)
- $n = 4$: $16 > 16$ (false)
- $n = 5$: $32 > 25$ (true)

So $n_0 = 5$. Now prove $P(n): 2^n > n^2$ for all $n \ge 5$:
- **Base Step ($n = 5$):** $2^5 = 32 > 25 = 5^2$. True.
- **Inductive Hypothesis:** Assume $2^k > k^2$ for some integer $k \ge 5$.
- **Inductive Step ($n = k+1$):** Multiply by $2$: $2^{k+1} = 2 \cdot 2^k > 2k^2 = k^2 + k^2$.
  We need $k^2 \ge 2k + 1$, i.e. $(k - 1)^2 \ge 2$. Since $k \ge 5$, $(k-1)^2 \ge 16 > 2$, so $k^2 > 2k + 1$.
  Therefore $2^{k+1} > k^2 + (2k + 1) = (k + 1)^2$.
By PMI (with base $n_0 = 5$), $2^n > n^2$ holds for all integers $n \ge 5$.

#### Example 5 (AMUEEE Entrance Level)
Prove by PMI that $3^{2n+2} - 8n - 9$ is divisible by $64$ for all $n \in \mathbb{N}$ (and verify the greatest universal divisor via substitution).

**Solution:**
**AMUEEE Speed Check:** At $n = 1$: $3^4 - 8 - 9 = 81 - 17 = 64$. At $n = 2$: $3^6 - 16 - 9 = 729 - 25 = 704 = 64 \times 11$. Since $\gcd(64, 704) = 64$, the greatest universal divisor is $64$.

**Formal PMI Proof:** Let $P(n): 3^{2n+2} - 8n - 9$ is divisible by $64$.
- **Base Step ($n = 1$):** $3^4 - 8(1) - 9 = 64$, divisible by $64$. True.
- **Inductive Hypothesis:** Assume $3^{2k+2} - 8k - 9 = 64m$ ($m \in \mathbb{Z}$), so $3^{2k+2} = 64m + 8k + 9$.
- **Inductive Step ($n = k+1$):**
  $$3^{2(k+1)+2} - 8(k+1) - 9 = 9 \cdot 3^{2k+2} - 8k - 17 = 9(64m + 8k + 9) - 8k - 17$$
  $$= 9 \cdot 64m + 72k + 81 - 8k - 17 = 9 \cdot 64m + 64k + 64 = 64(9m + k + 1).$$
Since $9m + k + 1 \in \mathbb{Z}$, $P(k+1)$ is true. By PMI, $3^{2n+2} - 8n - 9$ is divisible by $64$ for all $n \in \mathbb{N}$.

### "Try These" (Topic 2.1 — 15 Questions)

1. **[AMUEEE 2016]** If $49^n + 16n + \lambda$ is divisible by $64$ for all $n \in \mathbb{N}$, then the least negative integral value of $\lambda$ is
a) $-1$
b) $-2$
c) $-3$
d) $-4$

2. **[AMUEEE 2018]** Which of the following is an incorrect statement (where $\mathbb{N}$ denotes the set of all natural numbers)?
a) $n^3 + 3n^2 + 5n + 3$ is divisible by $3$ for all $n \in \mathbb{N}$
b) $n(n + 1)(2n + 1)$ is divisible by $6$ for all $n \in \mathbb{N}$
c) $n^2 - n + 41$ is a prime number for all $n \in \mathbb{N}$
d) $7^n - 3^n$ is divisible by $4$ for all $n \in \mathbb{N}$

3. **[AMUEEE 2020]** $10^{2n - 1} + 1$ for all $n \in \mathbb{N}$ is divisible by
a) $2$
b) $3$
c) $7$
d) $11$

4. **[AMUEEE 2020]** If $n$ is odd, then the sum of $n$ terms of the series $1^2 - 2^2 + 3^2 - 4^2 + 5^2 - 6^2 + \dots$ is
a) $\frac{n(n - 1)}{2}$
b) $\frac{n(n + 1)}{2}$
c) $\frac{-n(n - 1)}{2}$
d) $\frac{-n(n + 1)}{2}$

5. **[AMUEEE 2021]** The number of $2$-digit natural numbers $x$ for which $7^x + 3^x$ is divisible by $10$ is
a) $47$
b) $44$
c) $46$
d) $45$

6. **[Practice Question]** A subset $S \subseteq \mathbb{R}$ is called an inductive set if $1 \in S$ and $x \in S \implies x + 1 \in S$. Which of the following is NOT an inductive subset of $\mathbb{R}$?
a) $\{1, 2, 4, 8, 16, \dots\}$
b) $\{1, 1.5, 2, 2.5, 3, \dots\}$
c) $\mathbb{N} = \{1, 2, 3, \dots\}$
d) $[1, \infty)$

7. **[Practice Question]** For all $n \in \mathbb{N}$, the expression $n^3 + 2n$ is always divisible by
a) $2$
b) $6$
c) $4$
d) $3$

8. **[Practice Question]** For all $n \in \mathbb{N}$, $4^n + 15n - 1$ is divisible by
a) $6$
b) $9$
c) $12$
d) $18$

9. **[Practice Question]** If $P(n): 1 + 2 + \dots + n = \frac{n(n+1)}{2} + 5$, then which statement is correct?
a) $P(1)$ is true, but $P(k) \implies P(k+1)$ fails
b) $P(n)$ is true for all $n \ge 5$
c) $P(k) \implies P(k+1)$ is true, but $P(1)$ is false
d) Both $P(1)$ and $P(k) \implies P(k+1)$ fail

10. **[Practice Question]** The smallest natural number $n_0$ such that $n! > 2^n$ holds for all integers $n \ge n_0$ is
a) $3$
b) $4$
c) $5$
d) $6$

11. **[Practice Question]** The value of the product $\left(1 - \frac{1}{2^2}\right)\left(1 - \frac{1}{3^2}\right)\cdot s\left(1 - \frac{1}{n^2}\right)$ for any integer $n \ge 2$ is
a) $\frac{n + 1}{2n}$
b) $\frac{n - 1}{2n}$
c) $\frac{n + 1}{n}$
d) $\frac{2n - 1}{2n}$

12. **[Practice Question]** If $x^n - y^n$ is divisible by $x - y$ for all $n \in \mathbb{N}$ ($x \neq y$), then the algebraic identity used in the inductive step from $k$ to $k+1$ is
a) $x^{k+1} - y^{k+1} = x(x^k - y^k) + y^k(x - y)$
b) $x^{k+1} - y^{k+1} = y(x^k - y^k) + x^k(x + y)$
c) $x^{k+1} - y^{k+1} = x(x^k + y^k) - y^k(x - y)$
d) $x^{k+1} - y^{k+1} = (x - y)(x^k - y^k)$

13. **[Practice Question]** For every $n \in \mathbb{N}$, the sum $\frac{1}{1\cdot 2} + \frac{1}{2\cdot 3} + \frac{1}{3\cdot 4} + \dots + \frac{1}{n(n+1)}$ equals
a) $\frac{n}{n + 2}$
b) $\frac{n}{n + 1}$
c) $\frac{n + 1}{n}$
d) $\frac{2n}{n + 1}$

14. **[Practice Question]** For all $n \in \mathbb{N}$, the expression $2^{3n} - 7n - 1$ is divisible by
a) $14$
b) $21$
c) $49$
d) $35$

15. **[Practice Question]** If $P(n)$ is a statement such that $P(3)$ is true and $P(k) \implies P(k+1)$ holds for all integers $k \ge 3$, then $P(n)$ is true for
a) all $n \in \mathbb{N}$
b) only $n = 3, 4, 5$
c) all even integers $n \ge 2$
d) all integers $n \ge 3$

#### Answer Key (Topic 2.1)

1. a
2. c
3. d
4. b
5. d
6. a
7. d
8. b
9. c
10. b
11. a
12. a
13. b
14. c
15. d

#### Step-by-Step Solutions (Topic 2.1)

1. **a:** For $n = 1$, $49^1 + 16(1) + \lambda = 65 + \lambda$ must be divisible by $64$, so $\lambda \equiv -1 \pmod{64}$. Checking $\lambda = -1$: for $n = 2$, $49^2 + 32 - 1 = 2401 + 31 = 2432 = 64 \times 38$. By induction, $49^{k+1} + 16(k+1) - 1 = 49(64m - 16k + 1) + 16k + 15 = 64(49m - 12k + 1)$. Hence the least negative integer is $\lambda = -1$.
2. **c:** Option (c) fails at $n = 41$: $41^2 - 41 + 41 = 41^2$, which is composite, not prime. Options (a), (b), and (d) are true for all $n \in \mathbb{N}$ by mathematical induction.
3. **d:** At $n = 1$, $10^1 + 1 = 11$. At $n = 2$, $10^3 + 1 = 1001 = 11 \times 91$. By induction, assuming $10^{2k-1} + 1 = 11m$, we get $10^{2k+1} + 1 = 100(11m - 1) + 1 = 1100m - 99 = 11(100m - 9)$, divisible by $11$.
4. **b:** Check $n = 1$: $S_1 = 1$, matching $\frac{1(2)}{2} = 1$. Check $n = 3$: $1 - 4 + 9 = 6$, matching $\frac{3(4)}{2} = 6$. In general, for odd $n$, group the first $n-1$ terms in pairs: $(1^2-2^2) + (3^2-4^2) + \dots + ((n-2)^2-(n-1)^2) + n^2 = -(1 + 2 + \dots + (n-1)) + n^2 = -\frac{(n-1)n}{2} + n^2 = \frac{n(n+1)}{2}$.
5. **d:** By induction on odd $x$, $7^x + 3^x$ is divisible by $7 + 3 = 10$ (base: $7^1 + 3^1 = 10$; step: $7^{2k+1} + 3^{2k+1} = 49(7^{2k-1}+3^{2k-1}) - 40 \cdot 3^{2k-1}$). For even $x$, units digits cycle as $(9+9)\equiv 8$ and $(1+1)\equiv 2 \pmod{10}$, never $0$. Hence $x$ must be an odd $2$-digit number: $11, 13, \dots, 99$. Count $= \frac{99 - 11}{2} + 1 = 45$.
6. **a:** In $\{1, 2, 4, 8, 16, \dots\}$, $2$ belongs to the set but $2 + 1 = 3$ does not, so it fails the inductive closure condition. All other sets contain $1$ and are closed under $x \mapsto x + 1$.
7. **d:** At $n = 1$: $1^3 + 2(1) = 3$. At $n = 2$: $8 + 4 = 12$. Here $\gcd(3, 12) = 3$. By induction, $(k+1)^3 + 2(k+1) = (k^3 + 2k) + 3(k^2 + k + 1)$, which is divisible by $3$ whenever $k^3 + 2k$ is.
8. **b:** At $n = 1$: $4 + 15 - 1 = 18$. At $n = 2$: $16 + 30 - 1 = 45$. Here $\gcd(18, 45) = 9$ (not $18$). By induction, $4^{k+1} + 15(k+1) - 1 = 4(4^k + 15k - 1) - 45k + 18 = 4(9m) - 9(5k - 2)$, always divisible by $9$.
9. **c:** Adding $(k+1)$ to $\frac{k(k+1)}{2} + 5$ yields $\frac{(k+1)(k+2)}{2} + 5$, so $P(k) \implies P(k+1)$ holds! However, $P(1)$ claims $1 = 1 + 5 = 6$, which is false. Because the base step fails, $P(n)$ is false for every $n \in \mathbb{N}$.
10. **b:** Check values: $n=1$: $1 > 2$ (false); $n=2$: $2 > 4$ (false); $n=3$: $6 > 8$ (false); $n=4$: $24 > 16$ (true). For the inductive step ($k \ge 4$): $(k+1)! = (k+1)k! > (k+1)2^k > 2 \cdot 2^k = 2^{k+1}$. Hence $n_0 = 4$.
11. **a:** At $n = 2$, the product is $1 - \frac{1}{4} = \frac{3}{4}$. Plugging $n = 2$ into option (a) gives $\frac{2+1}{4} = \frac{3}{4}$ (while (b), (c), (d) give $\frac{1}{4}, \frac{3}{2}, \frac{3}{4}$ — check $n = 3$: $\frac{3}{4}\cdot\frac{8}{9} = \frac{2}{3}$, and (a) gives $\frac{4}{6} = \frac{2}{3}$, whereas (d) gives $\frac{5}{6}$). By induction: $\frac{k+1}{2k}\cdot\frac{k(k+2)}{(k+1)^2} = \frac{k+2}{2(k+1)}$.
12. **a:** Expand option (a): $x^{k+1} - xy^k + xy^k - y^{k+1} = x^{k+1} - y^{k+1}$. Both terms $x(x^k - y^k)$ (by hypothesis) and $y^k(x - y)$ are explicitly divisible by $(x - y)$.
13. **b:** Base step ($n=1$): $\text{LHS} = \frac{1}{2}$, $\text{RHS} = \frac{1}{2}$. Inductive step: $\frac{k}{k+1} + \frac{1}{(k+1)(k+2)} = \frac{k^2 + 2k + 1}{(k+1)(k+2)} = \frac{(k+1)^2}{(k+1)(k+2)} = \frac{k+1}{k+2}$. Correct option is (c).
14. **c:** At $n = 1$: $2^3 - 7 - 1 = 0$. At $n = 2$: $2^6 - 14 - 1 = 64 - 15 = 49$. At $n = 3$: $2^9 - 21 - 1 = 512 - 22 = 490 = 49 \times 10$. By induction, $2^{3(k+1)} - 7(k+1) - 1 = 8(49m + 7k + 1) - 7k - 8 = 8(49m) + 49k = 49(8m + k)$. Hence divisible by $49$.
15. **d:** By the generalized Principle of Mathematical Induction, truth starts at the anchor $n_0 = 3$ and propagates to $4, 5, 6, \dots$, so $P(n)$ is guaranteed for all integers $n \ge 3$ (nothing is concluded about $n = 1$ or $2$).

---

## Topic 2.2: Complex Numbers and Quadratic Equations

#### Everyday Intuition

In Class 10, whenever you tried to solve $x^2 + 1 = 0$, you wrote $x^2 = -1$ and stopped with *"no real roots"* — because the square of every real number (positive, negative, or zero) is $\ge 0$. Every number you knew lived along one flat straight line (the real number line).

Now imagine rotating a point on that number line by $180^\circ$ around $0$: multiplying $+1$ by $-1$ lands on $-1$. What if we invent a symbol **$i$** whose multiplication rotates a point by **$90^\circ$ anticlockwise**? Do it twice ($i \times i = i^2$): two $90^\circ$ turns make a $180^\circ$ turn, landing straight on **$-1$**! So:
$$i = \sqrt{-1}, \qquad i^2 = -1.$$

Instantly, numbers jump off the 1D line onto a full **2D plane** (the **Argand plane**), where $z = a + ib$ sits at the point $(a, b)$ — with $a$ steps east–west (real part) and $b$ steps north–south (imaginary part). Just like Class 10 coordinate geometry, it has a distance from the origin (modulus $r$) and a direction angle (argument $\theta$). And miraculously, **every** polynomial equation — including $x^2 + 1 = 0$ and $x^2 - 2x + 5 = 0$ — now gets its full share of roots!

#### Step-by-Step Concept Mechanism

1. **Powers of $i$ (Cycle of 4):**
   $$i^1 = i, \quad i^2 = -1, \quad i^3 = -i, \quad i^4 = 1.$$
   For any integer $n$, divide $n$ by $4$ to get remainder $r \in \{0, 1, 2, 3\}$: $i^n = i^r$. Moreover, the sum of **any four consecutive powers of $i$ is zero**: $i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$.
2. **Algebra of Complex Numbers:** For $z_1 = a + ib$ and $z_2 = c + id$ ($a, b, c, d \in \mathbb{R}$):
   - **Equality:** $z_1 = z_2 \iff a = c$ and $b = d$. (Inequalities like $z_1 < z_2$ are **undefined** in $\mathbb{C}$!)
   - **Addition / Subtraction:** $(a \pm c) + i(b \pm d)$.
   - **Multiplication:** $(ac - bd) + i(ad + bc)$ (just expand and replace $i^2$ by $-1$).
   - **Conjugate:** $\bar{z} = a - ib$ (mirror image across the real axis). Notice $z\bar{z} = a^2 + b^2 = |z|^2$.
   - **Division & Multiplicative Inverse:** Multiply numerator and denominator by the conjugate of the denominator:
     $$z^{-1} = \frac{1}{a + ib} = \frac{a - ib}{a^2 + b^2} = \frac{\bar{z}}{|z|^2} \quad (z \neq 0).$$
3. **Argand Plane & Polar Form:** Plot $z = a + ib$ at $P(a, b)$.
   - **Modulus:** $r = |z| = \sqrt{a^2 + b^2} \ge 0$ (distance from origin $O$).
   - **Principal Argument** $\theta = \arg(z) \in (-\pi, \pi]$: find the acute reference angle $\alpha = \tan^{-1}\left|\frac{b}{a}\right|$, then assign quadrant:
     - Quadrant I ($a > 0, b > 0$): $\theta = \alpha$
     - Quadrant II ($a < 0, b > 0$): $\theta = \pi - \alpha$
     - Quadrant III ($a < 0, b < 0$): $\theta = -(\pi - \alpha) = \alpha - \pi$
     - Quadrant IV ($a > 0, b < 0$): $\theta = -\alpha$
   - **Polar Form:** $z = r(\cos\theta + i\sin\theta)$ (compactly written $r e^{i\theta}$).
4. **Cube Roots of Unity:** Solving $z^3 = 1 \implies (z-1)(z^2+z+1) = 0$ yields $1, \omega, \omega^2$ where $\omega = \frac{-1 + i\sqrt{3}}{2}$, $\omega^2 = \frac{-1 - i\sqrt{3}}{2}$, with $\omega^3 = 1$ and $1 + \omega + \omega^2 = 0$.
5. **Fundamental Theorem of Algebra:** Every non-constant polynomial equation of degree $n \ge 1$ with complex coefficients has **at least one** complex root — and consequently **exactly $n$ complex roots** (counting multiplicity).
6. **Quadratic Equations in $\mathbb{C}$:** For $ax^2 + bx + c = 0$ ($a \neq 0$), roots are $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. When $a, b, c \in \mathbb{R}$ and $D = b^2 - 4ac < 0$, write $\sqrt{D} = i\sqrt{-D}$, giving a **complex conjugate pair** $\frac{-b \pm i\sqrt{4ac - b^2}}{2a}$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 265" width="100%" height="265" role="img" aria-label="Argand plane polar representation and conjugate reflection">
  <defs>
    <marker id="u02t2-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="u02t2-vec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="u02t2-conj" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#be123c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="672" height="257" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="200" y="26" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">Argand Plane: Polar Form &amp; Conjugate</text>
  <!-- Grid box -->
  <line x1="60" y1="142" x2="365" y2="142" stroke="#334155" stroke-width="1.8" marker-end="url(#u02t2-axis)"/>
  <line x1="170" y1="242" x2="170" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#u02t2-axis)"/>
  <text x="372" y="146" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#334155">Re(z)</text>
  <text x="176" y="46" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#334155">Im(z)</text>
  <text x="157" y="156" font-family="system-ui, sans-serif" font-size="11" fill="#475569">O</text>
  <!-- Dashed projections -->
  <line x1="290" y1="74" x2="290" y2="210" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
  <line x1="170" y1="74" x2="290" y2="74" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
  <line x1="170" y1="210" x2="290" y2="210" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
  <!-- Axis tick labels -->
  <text x="290" y="157" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#334155">a</text>
  <text x="156" y="78" text-anchor="end" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#1d4ed8">b</text>
  <text x="156" y="214" text-anchor="end" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#be123c">−b</text>
  <!-- Right angle symbol -->
  <path d="M 282 142 L 282 134 L 290 134" fill="none" stroke="#64748b" stroke-width="1.2"/>
  <!-- Angle arcs -->
  <path d="M 212 142 A 42 42 0 0 0 206 121" fill="none" stroke="#047857" stroke-width="2"/>
  <text x="219" y="132" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#047857">θ</text>
  <path d="M 212 142 A 42 42 0 0 1 206 163" fill="none" stroke="#be123c" stroke-width="1.6" stroke-dasharray="3,2"/>
  <text x="219" y="160" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#be123c">−θ</text>
  <!-- Vector OP -->
  <line x1="170" y1="142" x2="286" y2="76" stroke="#1d4ed8" stroke-width="2.6" marker-end="url(#u02t2-vec)"/>
  <circle cx="290" cy="74" r="4.5" fill="#1d4ed8"/>
  <text x="298" y="70" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">P(a, b)</text>
  <text x="298" y="85" font-family="system-ui, sans-serif" font-size="10.5" fill="#1d4ed8">z = a + ib</text>
  <text x="214" y="96" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8" transform="rotate(-29 214 96)">r = |z|</text>
  <!-- Conjugate Vector OQ -->
  <line x1="170" y1="142" x2="286" y2="208" stroke="#be123c" stroke-width="2.1" stroke-dasharray="6,3" marker-end="url(#u02t2-conj)"/>
  <circle cx="290" cy="210" r="4.5" fill="#be123c"/>
  <text x="298" y="213" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#9f1239">Q(a, −b)</text>
  <text x="298" y="227" font-family="system-ui, sans-serif" font-size="10.5" fill="#be123c">z̄ = a − ib</text>
  <!-- Formula callout panel -->
  <rect x="415" y="48" width="236" height="190" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="533" y="72" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f172a">Polar Conversions</text>
  <line x1="432" y1="82" x2="634" y2="82" stroke="#e2e8f0" stroke-width="1"/>
  <text x="432" y="106" font-family="system-ui, sans-serif" font-size="11.2" fill="#1e293b">a = r cos θ,   b = r sin θ</text>
  <text x="432" y="128" font-family="system-ui, sans-serif" font-size="11.2" fill="#1e293b">r = |z| = √(a² + b²) = |z̄|</text>
  <text x="432" y="150" font-family="system-ui, sans-serif" font-size="11.2" fill="#1e293b">z = r(cos θ + i sin θ)</text>
  <text x="432" y="172" font-family="system-ui, sans-serif" font-size="11.2" fill="#047857">Principal θ ∈ (−π, π]</text>
  <text x="432" y="198" font-family="system-ui, sans-serif" font-size="10.8" font-weight="700" fill="#be123c">Conjugate mirror: arg(z̄) = −arg(z)</text>
  <text x="432" y="218" font-family="system-ui, sans-serif" font-size="10.8" fill="#475569">z · z̄ = a² + b² = |z|² (real ≥ 0)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Imaginary Unit:** $i = \sqrt{-1}$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$; $i^{4k+r} = i^r$.
- **Modulus & Conjugate Properties** ($z, z_1, z_2 \in \mathbb{C}$):
  - $|z| = |\bar{z}| = |-z|$; $z\bar{z} = |z|^2$.
  - $|z_1 z_2| = |z_1||z_2|$; $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ ($z_2 \neq 0$); $|z^n| = |z|^n$.
  - **Triangle Inequality:** $\big||z_1| - |z_2|\big| \le |z_1 + z_2| \le |z_1| + |z_2|$.
  - **Parallelogram Identity:** $|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$.
  - $\overline{z_1 \pm z_2} = \bar{z}_1 \pm \bar{z}_2$; $\overline{z_1 z_2} = \bar{z}_1 \bar{z}_2$; $\overline{(z_1/z_2)} = \bar{z}_1/\bar{z}_2$.
- **Argument & De Moivre's Theorem ($n \in \mathbb{Z}$):**
  - $\arg(z_1 z_2) = \arg(z_1) + \arg(z_2) + 2k\pi$; $\arg(z_1/z_2) = \arg(z_1) - \arg(z_2) + 2k\pi$.
  - $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$.
- **Cube Roots of Unity:** $\omega^3 = 1$, $1 + \omega + \omega^2 = 0$, $\bar{\omega} = \omega^2$, $|\omega| = 1$.
- **Quadratic Equation** $ax^2 + bx + c = 0$ ($a \neq 0$): roots $\alpha, \beta = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$, with $\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$.
  - If $a, b, c \in \mathbb{R}$ and $p + iq$ ($q \neq 0$) is a root, then $p - iq$ is automatically the other root!
- **Key Argand Plane Loci:**
  - $|z - z_0| = r$: circle, centre $z_0$, radius $r$.
  - $|z - z_1| = |z - z_2|$: perpendicular bisector of segment joining $z_1$ and $z_2$.
  - $|z - z_1| + |z - z_2| = 2a$ ($2a > |z_1 - z_2|$): ellipse with foci $z_1, z_2$ and major axis $2a$.
  - $\operatorname{Re}(z) = 0$ (purely imaginary), $\operatorname{Im}(z) = 0$ (purely real).

#### Common Mistakes & Traps

- **Trap 1 — $\sqrt{a}\sqrt{b} = \sqrt{ab}$ fails when both $a, b < 0$!** Writing $\sqrt{-4}\sqrt{-9} = \sqrt{36} = 6$ is **wrong**! Always pull out $i$ first: $(2i)(3i) = 6i^2 = -6$.
- **Trap 2 — Blindly writing $\arg(a + ib) = \tan^{-1}(b/a)$:** For $z = -1 - i$, $\tan^{-1}(1) = \frac{\pi}{4}$ is in Quadrant I, whereas $z$ is in Quadrant III, so principal $\arg(z) = -\frac{3\pi}{4}$!
- **Trap 3 — Ordering complex numbers:** Statements like $2 + 3i > 1 + 2i$ are **meaningless**! Only their moduli $|z_1| > |z_2|$ can be compared.
- **Trap 4 — Assuming non-real roots come in conjugate pairs when coefficients are NOT real:** For $x^2 - ix = 0$, roots are $0$ and $i$ — not conjugates! Conjugate root theorem requires **real coefficients**.
- **Trap 5 — Mixing up $z + \bar{z} = 2\operatorname{Re}(z)$ and $z - \bar{z} = 2i\operatorname{Im}(z)$:** Do not drop the $i$ in $z - \bar{z}$.

#### AMUEEE Speed Shortcuts

- **Golden Quotients (memorize!):** $\frac{1 + i}{1 - i} = i$ and $\frac{1 - i}{1 + i} = -i$. Also $(1 + i)^2 = 2i$ and $(1 - i)^2 = -2i$.
- **Modulus Shortcut for Fractions:** Never rationalize if a question asks only for $\left|\frac{z_1}{z_2}\right|$! Directly take $\frac{|z_1|}{|z_2|}$. Example: $\left|\frac{3 - 4ix}{3 + 4ix}\right| = \frac{\sqrt{9+16x^2}}{\sqrt{9+16x^2}} = 1$ in 1 second!
- **$n$-th Roots of Unity Geometry:** Roots of $z^n = 1$ are vertices of a regular $n$-gon inscribed in the unit circle $|z| = 1$. Area $= \frac{n}{2}\sin\left(\frac{2\pi}{n}\right)$.
- **Cube Roots of Unity Quick Substitution:** Whenever you see $x^2 + x + 1 = 0$, its roots are $\omega, \omega^2$; whenever you see $x^2 - x + 1 = 0$, its roots are $-\omega, -\omega^2$!
- **Locus Instant Recognition:** $\left|\frac{z - z_1}{z - z_2}\right| = k$: if $k = 1$, **straight line** (perpendicular bisector); if $k > 0, k \neq 1$, **circle**!

### Solved Examples

#### Example 1 (Basic)
Express $\frac{2 + 3i}{1 - 2i}$ in the form $a + ib$, and find its multiplicative inverse.

**Solution:**
Multiply numerator and denominator by the conjugate $1 + 2i$:
$$\frac{2 + 3i}{1 - 2i} \cdot \frac{1 + 2i}{1 + 2i} = \frac{2 + 4i + 3i + 6i^2}{1^2 - (2i)^2} = \frac{-4 + 7i}{1 + 4} = -\frac{4}{5} + \frac{7}{5}i.$$
To find the multiplicative inverse of $z = -\frac{4}{5} + \frac{7}{5}i$:
$$z^{-1} = \frac{1 - 2i}{2 + 3i} = \frac{(1 - 2i)(2 - 3i)}{2^2 + 3^2} = \frac{2 - 3i - 4i + 6i^2}{13} = -\frac{4}{13} - \frac{7}{13}i.$$

#### Example 2 (Moderate)
Convert $z = -1 - i\sqrt{3}$ into polar form using the principal argument $\theta \in (-\pi, \pi]$.

**Solution:**
Here $a = -1 < 0$ and $b = -\sqrt{3} < 0$, so $z$ lies in **Quadrant III**.
- Modulus: $r = \sqrt{(-1)^2 + (-\sqrt{3})^2} = \sqrt{1 + 3} = 2$.
- Acute reference angle: $\alpha = \tan^{-1}\left|\frac{-\sqrt{3}}{-1}\right| = \tan^{-1}(\sqrt{3}) = \frac{\pi}{3}$.
- Principal argument in Quadrant III: $\theta = -(\pi - \alpha) = -\left(\pi - \frac{\pi}{3}\right) = -\frac{2\pi}{3}$.

Therefore, polar form is $z = 2\left[\cos\left(-\frac{2\pi}{3}\right) + i\sin\left(-\frac{2\pi}{3}\right)\right] = 2\left(\cos\frac{2\pi}{3} - i\sin\frac{2\pi}{3}\right)$.

#### Example 3 (Moderate)
Solve $2x^2 - 2x + 5 = 0$ in the complex number system $\mathbb{C}$ and verify Vieta's relations.

**Solution:**
Here $a = 2, b = -2, c = 5$. Discriminant $D = b^2 - 4ac = 4 - 40 = -36 < 0$.
Thus $\sqrt{D} = \sqrt{-36} = 6i$. By the quadratic formula:
$$x = \frac{-(-2) \pm 6i}{2(2)} = \frac{2 \pm 6i}{4} = \frac{1}{2} \pm \frac{3}{2}i.$$
Check (conjugate pair, as expected for real coefficients):
- Sum: $\left(\frac{1}{2} + \frac{3}{2}i\right) + \left(\frac{1}{2} - \frac{3}{2}i\right) = 1 = -\frac{-2}{2} = -\frac{b}{a}$.
- Product: $\left(\frac{1}{2}\right)^2 + \left(\frac{3}{2}\right)^2 = \frac{1 + 9}{4} = \frac{5}{2} = \frac{c}{a}$.
This also illustrates the Fundamental Theorem of Algebra: a degree-$2$ polynomial has exactly $2$ complex roots.

#### Example 4 (Tricky)
If $\omega$ is a non-real cube root of unity, find the value of $(1 - \omega + \omega^2)^5 + (1 + \omega - \omega^2)^5$.

**Solution:**
Using $1 + \omega + \omega^2 = 0$:
- $1 + \omega^2 = -\omega \implies 1 - \omega + \omega^2 = -2\omega$.
- $1 + \omega = -\omega^2 \implies 1 + \omega - \omega^2 = -2\omega^2$.

Substitute and use $\omega^3 = 1$:
$$(-2\omega)^5 + (-2\omega^2)^5 = -32(\omega^5 + \omega^{10}) = -32(\omega^2 + \omega) = -32(-1) = 32.$$

#### Example 5 (AMUEEE Entrance Level)
If $|z - 2i| = 2|z - 1|$, find the locus of $z$ in the Argand plane, its centre and radius, and the maximum value of $|z|$.

**Solution:**
Since $k = 2 \neq 1$, the locus is a **circle**. Put $z = x + iy$ and square both sides:
$$x^2 + (y - 2)^2 = 4\left[(x - 1)^2 + y^2\right] \implies x^2 + y^2 - 4y + 4 = 4x^2 - 8x + 4 + 4y^2$$
$$\implies 3x^2 + 3y^2 - 8x + 4y = 0 \implies x^2 + y^2 - \frac{8}{3}x + \frac{4}{3}y = 0.$$
Comparing with $x^2 + y^2 + 2gx + 2fy + c = 0$: centre $C = \left(\frac{4}{3}, -\frac{2}{3}\right)$ and radius $R = \sqrt{\frac{16}{9} + \frac{4}{9} - 0} = \frac{2\sqrt{5}}{3}$.
Notice the circle passes through the origin $O(0, 0)$ (distance $|OC| = R = \frac{2\sqrt{5}}{3}$), so the farthest point on the circle from the origin is the opposite end of the diameter:
$$|z|_{\max} = |OC| + R = 2R = \frac{4\sqrt{5}}{3}.$$

### "Try These" (Topic 2.2 — 15 Questions)

1. **[AMUEEE 2015]** The complex number $z = x + iy$ satisfying the equation $\left|\frac{z - 5i}{z + 5i}\right| = 1$ lies on
a) the $X$-axis
b) the straight line $y = 5$
c) a circle passing through origin
d) None of the above

2. **[AMUEEE 2016]** The value of $\left(\frac{1 + i}{1 - i}\right)^{100}$ is equal to
a) $1$
b) $-1$
c) $i$
d) $-i$

3. **[AMUEEE 2019]** If $n$ is a positive integer, then $(1 + i)^n + (1 - i)^n$ is equal to
a) $(\sqrt{2})^{n-2}\cos\left(\frac{n\pi}{4}\right)$
b) $(\sqrt{2})^{n-2}\sin\left(\frac{n\pi}{4}\right)$
c) $(\sqrt{2})^{n+2}\cos\left(\frac{n\pi}{4}\right)$
d) $(\sqrt{2})^{n+2}\sin\left(\frac{n\pi}{4}\right)$

4. **[AMUEEE 2021]** If $1 - 2i$ is a root of $z^2 + \alpha z + \beta = 0$, where $\alpha$ and $\beta$ are real, then $\alpha - \beta$ is
a) $3$
b) $4$
c) $-7$
d) $2$

5. **[AMUEEE 2026]** If $Z_k$, $k = 1, 2, 3, \dots, 6$ are the roots of the equation $Z^6 = 1$, then the area of the figure formed by joining the points represented by $Z_k$ is
a) $\frac{\sqrt{3}}{2}$ sq units
b) $\frac{5\sqrt{3}}{2}$ sq units
c) $\frac{3\sqrt{3}}{2}$ sq units
d) $\frac{4\sqrt{3}}{5}$ sq units

6. **[Practice Question]** The value of $i^{47} + i^{48} + i^{49} + i^{50}$ is
a) $1$
b) $-1$
c) $i$
d) $0$

7. **[Practice Question]** The multiplicative inverse of the complex number $z = 4 - 3i$ is
a) $\frac{4}{25} - \frac{3}{25}i$
b) $-\frac{4}{25} + \frac{3}{25}i$
c) $\frac{4}{7} + \frac{3}{7}i$
d) $\frac{4}{25} + \frac{3}{25}i$

8. **[Practice Question]** The principal argument of the complex number $z = -\sqrt{3} + i$ is
a) $\frac{\pi}{6}$
b) $\frac{5\pi}{6}$
c) $-\frac{\pi}{6}$
d) $-\frac{5\pi}{6}$

9. **[Practice Question]** The value of $\sqrt{-16} \times \sqrt{-25}$ is
a) $20$
b) $-20i$
c) $20i$
d) $-20$

10. **[Practice Question]** The square roots of the complex number $3 + 4i$ are
a) $\pm(2 - i)$
b) $\pm(2 + i)$
c) $\pm(1 + 2i)$
d) $\pm(\sqrt{3} + 2i)$

11. **[Practice Question]** By the Fundamental Theorem of Algebra, the total number of complex roots (counted with multiplicity) of the polynomial equation $x^5 - 3x^3 + 2x - 7 = 0$ is
a) $2$
b) $5$
c) $3$
d) at most $3$

12. **[Practice Question]** The roots of the quadratic equation $x^2 + 4x + 13 = 0$ in $\mathbb{C}$ are
a) $-2 \pm \sqrt{13}\,i$
b) $2 \pm 3i$
c) $-4 \pm 6i$
d) $-2 \pm 3i$

13. **[Practice Question]** If $|z - 4| \le 3$, then the minimum and maximum values of $|z + 1|$ are respectively
a) $2$ and $8$
b) $1$ and $7$
c) $0$ and $6$
d) $3$ and $9$

14. **[Practice Question]** If $z_1$ and $z_2$ are complex numbers such that $|z_1| = 3$ and $|z_2| = 4$, then $|z_1 + z_2|^2 + |z_1 - z_2|^2$ equals
a) $25$
b) $50$
c) $49$
d) $100$

15. **[Practice Question]** The real value of $\theta$ for which the expression $\frac{3 + 2i\sin\theta}{1 - 2i\sin\theta}$ is purely imaginary is given by
a) $\sin\theta = \pm 1$
b) $\sin\theta = 0$
c) $\sin\theta = \pm\frac{\sqrt{3}}{2}$
d) $\sin\theta = \pm\frac{1}{2}$

#### Answer Key (Topic 2.2)

1. a
2. a
3. c
4. c
5. c
6. d
7. d
8. b
9. d
10. b
11. b
12. d
13. a
14. b
15. c

#### Step-by-Step Solutions (Topic 2.2)

1. **a:** $\left|\frac{z - 5i}{z + 5i}\right| = 1 \implies |z - 5i| = |z + 5i|$. Geometrically, $z$ is equidistant from $(0, 5)$ and $(0, -5)$, whose perpendicular bisector is the real axis ($y = 0$), i.e. the $X$-axis.
2. **a:** Rationalize inside: $\frac{1 + i}{1 - i} = \frac{(1+i)^2}{1 - i^2} = \frac{2i}{2} = i$. Therefore $\left(\frac{1+i}{1-i}\right)^{100} = i^{100} = (i^4)^{25} = 1^{25} = 1$.
3. **c:** In polar form, $1 + i = \sqrt{2}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$ and $1 - i = \sqrt{2}\left(\cos\frac{\pi}{4} - i\sin\frac{\pi}{4}\right)$. By De Moivre's theorem, $(1+i)^n + (1-i)^n = (\sqrt{2})^n \cdot 2\cos\frac{n\pi}{4} = (\sqrt{2})^{n+2}\cos\frac{n\pi}{4}$.
4. **c:** Since $\alpha, \beta \in \mathbb{R}$, the conjugate $1 + 2i$ is also a root. Sum $= -\alpha = (1-2i)+(1+2i) = 2 \implies \alpha = -2$. Product $= \beta = (1-2i)(1+2i) = 1 + 4 = 5$. Thus $\alpha - \beta = -2 - 5 = -7$.
5. **c:** The six roots of $Z^6 = 1$ lie equally spaced on the unit circle $|Z| = 1$, forming a regular hexagon of side length $1$ (comprising $6$ equilateral triangles of side $1$). Total area $= 6 \times \frac{\sqrt{3}}{4}(1)^2 = \frac{3\sqrt{3}}{2}$ sq units.
6. **d:** Factor out $i^{47}$: $i^{47}(1 + i + i^2 + i^3) = i^{47}(1 + i - 1 - i) = 0$. The sum of any four consecutive powers of $i$ is always $0$.
7. **d:** $z^{-1} = \frac{\bar{z}}{|z|^2} = \frac{4 + 3i}{4^2 + (-3)^2} = \frac{4 + 3i}{25} = \frac{4}{25} + \frac{3}{25}i$. Quick check: $(4-3i)(4+3i) = 16 + 9 = 25$.
8. **b:** $z = -\sqrt{3} + i$ lies in Quadrant II ($a < 0, b > 0$). Acute reference angle $\alpha = \tan^{-1}\left|\frac{1}{-\sqrt{3}}\right| = \frac{\pi}{6}$. Thus $\arg(z) = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$.
9. **d:** Write both in terms of $i$ before multiplying: $\sqrt{-16} = 4i$ and $\sqrt{-25} = 5i$. Their product is $(4i)(5i) = 20i^2 = -20$ (never $\sqrt{(-16)(-25)} = +20$).
10. **b:** Let $(x + iy)^2 = 3 + 4i$. Then $x^2 - y^2 = 3$ and $2xy = 4 \implies xy = 2$. Also $x^2 + y^2 = \sqrt{3^2 + 4^2} = 5$. Solving gives $x^2 = 4, y^2 = 1$, and since $xy > 0$, $(x, y) = \pm(2, 1)$, i.e. $\pm(2 + i)$.
11. **b:** A polynomial of degree $n$ over $\mathbb{C}$ has exact root count $n$ (counting multiplicity). Since the degree is $5$, there are exactly $5$ complex roots.
12. **d:** Using the quadratic formula: $x = \frac{-4 \pm \sqrt{16 - 52}}{2} = \frac{-4 \pm \sqrt{-36}}{2} = \frac{-4 \pm 6i}{2} = -2 \pm 3i$.
13. **a:** Geometrically, $z$ lies inside or on the circle with centre $(4, 0)$ and radius $3$. Distance from $P(-1, 0)$ to centre $(4, 0)$ is $d = 5$. Thus $\min|z + 1| = d - r = 5 - 3 = 2$ and $\max|z + 1| = d + r = 5 + 3 = 8$.
14. **b:** By the parallelogram identity, $|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2) = 2(3^2 + 4^2) = 2(9 + 16) = 50$.
15. **c:** Multiply numerator and denominator by $1 + 2i\sin\theta$: the real part of the numerator is $3(1) + (2i\sin\theta)(2i\sin\theta) = 3 - 4\sin^2\theta$. For the complex number to be purely imaginary, the real part must vanish: $3 - 4\sin^2\theta = 0 \implies \sin\theta = \pm\frac{\sqrt{3}}{2}$.

---

## Topic 2.3: Linear Inequalities

#### Everyday Intuition

In Class 10, you mostly solved **equations** like $2x + 3 = 11$, which pin down *one exact value* ($x = 4$). Real life rarely behaves like an exact balance scale! Think about your everyday rules:
- *"You need **at least** $75\%$ attendance to sit the AMUEEE exam"* $\implies a \ge 75$.
- *"My budget for books is **at most** ₹1200"* $\implies 150x + 200y \le 1200$.
- *"A chemical tank must stay **strictly between** $4\%$ and $6\%$ acidity"* $\implies 4 < c < 6$.

Instead of a single point on the number line, a linear inequality marks an **entire stretch (interval)** — and in two variables ($x, y$), an **entire half of the coordinate plane**! Think of the boundary line $ax + by = c$ as a fence cutting the flat plane into two halves: one side satisfies the inequality, and the other side fails it.

#### Step-by-Step Concept Mechanism

**A. One-Variable Linear Inequalities (Algebraic & Number Line)**
1. Add or subtract the same real number on both sides — the inequality sign **never** changes.
2. Multiply or divide both sides by a **positive** real number ($k > 0$) — the sign **stays the same**.
3. Multiply or divide both sides by a **negative** real number ($k < 0$) — **FLIP the inequality sign!** ($<$ becomes $>$, $\le$ becomes $\ge$, and vice versa). Example: $-2 < 5 \implies$ multiply by $-1 \implies 2 > -5$.
4. **Plot on the number line:**
   - **Closed/filled dot ($\bullet$)** and **square bracket $[\;]$** for $\le$ or $\ge$ (endpoint *included*).
   - **Open/hollow circle ($\circ$)** and **round bracket $(\;)$** for $<$ or $>$ (endpoint *excluded*).
   - $\pm\infty$ **always** takes a round bracket!

**B. Two-Variable Linear Inequalities & Systems (Graphical Solution)**
1. Replace the inequality symbol ($<, >, \le, \ge$) with $=$ to draw the boundary line $ax + by = c$ (plot two intercepts: $(c/a, 0)$ and $(0, c/b)$).
2. **Line style:**
   - **Solid line** for **slack** inequalities ($\le$ or $\ge$) — points *on* the line belong to the solution.
   - **Dashed/dotted line** for **strict** inequalities ($<$ or $>$) — points *on* the line are **excluded**.
3. **Test Point Rule:** Pick an easy point not on the line — usually $(0, 0)$ (if $c \neq 0$; otherwise pick $(1, 0)$ or $(0, 1)$). Plug it into the original inequality:
   - If **TRUE**, shade the half-plane **containing** the test point.
   - If **FALSE**, shade the **opposite** half-plane.
4. **System of Linear Inequalities:** Repeat Steps 1–3 for every inequality on the **same** coordinate grid. The **common overlapping shaded region** is the **feasible (solution) region**. If no point lies in all half-planes simultaneously, the system has **no solution** ($\emptyset$).

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 255" width="100%" height="255" role="img" aria-label="1D number line interval and 2D linear inequality feasible region">
  <defs>
    <marker id="u02t3-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="672" height="247" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <!-- Left Panel: 1D Number Line -->
  <rect x="20" y="20" width="292" height="215" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="166" y="44" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">1D Number Line: −2 ≤ x &lt; 3</text>
  <line x1="36" y1="126" x2="296" y2="126" stroke="#334155" stroke-width="1.8" marker-start="url(#u02t3-axis)" marker-end="url(#u02t3-axis)"/>
  <!-- Ticks from -3 to 4 -->
  <g font-family="system-ui, sans-serif" font-size="10.5" fill="#475569" text-anchor="middle">
    <line x1="66" y1="121" x2="66" y2="131" stroke="#334155" stroke-width="1.4"/><text x="66" y="147">−3</text>
    <line x1="98" y1="121" x2="98" y2="131" stroke="#334155" stroke-width="1.4"/><text x="98" y="147" font-weight="700" fill="#1d4ed8">−2</text>
    <line x1="130" y1="121" x2="130" y2="131" stroke="#334155" stroke-width="1.4"/><text x="130" y="147">−1</text>
    <line x1="162" y1="121" x2="162" y2="131" stroke="#334155" stroke-width="1.4"/><text x="162" y="147">0</text>
    <line x1="194" y1="121" x2="194" y2="131" stroke="#334155" stroke-width="1.4"/><text x="194" y="147">1</text>
    <line x1="226" y1="121" x2="226" y2="131" stroke="#334155" stroke-width="1.4"/><text x="226" y="147">2</text>
    <line x1="258" y1="121" x2="258" y2="131" stroke="#334155" stroke-width="1.4"/><text x="258" y="147" font-weight="700" fill="#be123c">3</text>
  </g>
  <!-- Highlighted interval -->
  <line x1="98" y1="126" x2="252" y2="126" stroke="#1d4ed8" stroke-width="5.5" stroke-linecap="round"/>
  <circle cx="98" cy="126" r="6" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.6"/>
  <circle cx="258" cy="126" r="6" fill="#ffffff" stroke="#be123c" stroke-width="2.4"/>
  <!-- Callouts -->
  <text x="98" y="96" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#1d4ed8">Included [</text>
  <line x1="98" y1="101" x2="98" y2="117" stroke="#1d4ed8" stroke-width="1.1"/>
  <text x="258" y="96" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#be123c">Excluded )</text>
  <line x1="258" y1="101" x2="258" y2="117" stroke="#be123c" stroke-width="1.1"/>
  <rect x="46" y="172" width="240" height="44" rx="7" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
  <text x="166" y="191" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1e3a8a">Interval Form: x ∈ [−2, 3)</text>
  <text x="166" y="207" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#334155">Closed dot = ≤ or ≥   |   Open circle = &lt; or &gt;</text>

  <!-- Right Panel: 2D System Feasible Region -->
  <rect x="330" y="20" width="330" height="215" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="495" y="44" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">2D System: x ≥ 0, y ≥ 0, x + y ≤ 4</text>
  <!-- Shaded triangle feasible region: origin (410, 198), (538, 198), (410, 70) -->
  <polygon points="410,198 538,198 410,70" fill="#34d399" fill-opacity="0.32" stroke="none"/>
  <!-- Axes -->
  <line x1="362" y1="198" x2="616" y2="198" stroke="#334155" stroke-width="1.8" marker-end="url(#u02t3-axis)"/>
  <line x1="410" y1="224" x2="410" y2="54" stroke="#334155" stroke-width="1.8" marker-end="url(#u02t3-axis)"/>
  <text x="622" y="202" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#334155">x</text>
  <text x="415" y="60" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#334155">y</text>
  <!-- Solid boundary line x + y = 4 -->
  <line x1="392" y1="52" x2="560" y2="220" stroke="#047857" stroke-width="2.4"/>
  <!-- Dashed comparison line y = x (y > x note) -->
  <line x1="392" y1="216" x2="520" y2="88" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="524" y="88" font-family="system-ui, sans-serif" font-size="9.5" fill="#475569">dashed = strict (&lt;, &gt;)</text>
  <!-- Vertices -->
  <circle cx="410" cy="198" r="3.8" fill="#047857"/>
  <circle cx="538" cy="198" r="3.8" fill="#047857"/>
  <circle cx="410" cy="70" r="3.8" fill="#047857"/>
  <text x="394" y="213" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600" fill="#0f172a">(0,0)</text>
  <text x="538" y="213" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600" fill="#0f172a">(4,0)</text>
  <text x="403" y="72" text-anchor="end" font-family="system-ui, sans-serif" font-size="9.5" font-weight="600" fill="#0f172a">(0,4)</text>
  <!-- Label inside region -->
  <text x="454" y="168" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#065f46">Feasible</text>
  <text x="454" y="182" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#065f46">Region</text>
  <!-- Label on solid line -->
  <text x="502" y="128" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#047857">x + y = 4</text>
  <text x="502" y="141" font-family="system-ui, sans-serif" font-size="9.5" fill="#047857">(solid line)</text>
  <!-- Test point badge -->
  <text x="572" y="176" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" fill="#334155">Test (0,0): 0 ≤ 4 ✓</text>
</svg>

#### Formulas, Symbols & Conditions

- **Sign-Flip Law:** For $c < 0$, $a < b \iff ac > bc$ and $\frac{a}{c} > \frac{b}{c}$.
- **Interval Notations ($a < b$):**
  - Open: $(a, b) = \{x \in \mathbb{R} : a < x < b\}$
  - Closed: $[a, b] = \{x \in \mathbb{R} : a \le x \le b\}$
  - Half-open: $[a, b) = \{x : a \le x < b\}$; $(a, b] = \{x : a < x \le b\}$
- **Modulus Inequalities ($r > 0$):**
  - $|x - a| < r \iff a - r < x < a + r \iff x \in (a - r, a + r)$.
  - $|x - a| \le r \iff x \in [a - r, a + r]$.
  - $|x - a| > r \iff x < a - r$ or $x > a + r \iff x \in (-\infty, a - r) \cup (a + r, \infty)$.
  - $|x - a| \ge r \iff x \in (-\infty, a - r] \cup [a + r, \infty)$.
- **Wavy-Curve (Sign-Chart) Method for Rational / Quadratic Inequalities:**
  1. Shift everything to the LHS so RHS $= 0$.
  2. Factor numerator and denominator completely into linear factors with **positive** leading $x$-coefficients.
  3. Mark all zeros (numerator roots & denominator poles) on the number line.
  4. Start with $+$ on the far right, alternating sign across each **odd-power** factor (keep same sign across even-power factors!).
  5. **Never** include denominator poles in the solution set!
- **Logarithmic Inequality Base Rule:**
  - If base $b > 1$: $\log_b f(x) \ge c \iff f(x) \ge b^c$ (keep sign).
  - If $0 < b < 1$: $\log_b f(x) \ge c \iff 0 < f(x) \le b^c$ (**flip sign + domain $f(x) > 0$!**).
- **Triangle Equality Condition:** $|u| + |v| = |u + v| \iff u \cdot v \ge 0$.

#### Common Mistakes & Traps

- **Trap 1 — Cross-multiplying by an unknown variable!** Writing $\frac{x - 1}{x + 2} \ge 2 \implies x - 1 \ge 2(x + 2)$ is **FATAL** because $x + 2$ can be negative (flipping the sign) or zero (undefined)! Always subtract $2$ to get $\frac{x-1}{x+2} - 2 \ge 0$ and use the wavy-curve sign chart.
- **Trap 2 — Forgetting to flip the sign when dividing by a negative number:** $-3x \le 12 \implies x \ge -4$, NOT $x \le -4$.
- **Trap 3 — Including denominator roots with $\le$ or $\ge$:** For $\frac{x-1}{x-3} \le 0$, $x = 1$ is included (`[1`) while $x = 3$ is excluded (`3)`), giving $[1, 3)$.
- **Trap 4 — Dropping the domain condition inside $\sqrt{\;}$ or $\log$:** Always intersect your inequality solution with $g(x) \ge 0$ (for $\sqrt{g(x)}$) and $g(x) > 0$ (for $\log g(x)$).
- **Trap 5 — Using $(0,0)$ as a test point when the line passes through $(0,0)$:** For $y > 2x$, $(0,0)$ sits *on* the boundary; pick $(1, 0)$ instead ($0 > 2$ is false, so shade the upper-left side containing $(0, 1)$).

#### AMUEEE Speed Shortcuts

- **Boundary Value Elimination:** Test endpoint values (like $x = 0, 1, -1, 2, 5$) directly in the MCQ inequality to eliminate 2–3 wrong interval options in seconds — especially checking open `(` vs closed `[` endpoints!
- **Negative-Square Check:** Notice $x^2 - 4x + 5 = (x - 2)^2 + 1 > 0$ for *all* $x \in \mathbb{R}$ (since $D = 16 - 20 < 0$ and leading coeff $> 0$), so you can safely drop/divide it out without flipping signs!
- **Case-Split Shortcut for $f(x) < \sqrt{g(x)}$:** Instantly split into (i) $f(x) < 0$ AND $g(x) \ge 0$ (automatically true!), union (ii) $f(x) \ge 0$ AND $f(x)^2 < g(x)$.
- **Parallel Half-Plane Check:** For two inequalities $ax + by \le c_1$ and $ax + by \ge c_2$: if $c_2 > c_1$, the system immediately has **no solution** ($\emptyset$).

### Solved Examples

#### Example 1 (Basic)
Solve $3(2 - x) \ge 2(1 - x)$ for $x \in \mathbb{R}$, write the solution in interval notation, and describe its number-line graph.

**Solution:**
Expand both sides:
$$6 - 3x \ge 2 - 2x.$$
Collect $x$-terms on the left and constants on the right:
$$-3x + 2x \ge 2 - 6 \implies -x \ge -4.$$
Multiply both sides by $-1$ (**flip the sign**):
$$x \le 4.$$
Interval form: $x \in (-\infty, 4]$. On the number line, place a **filled (closed) dot at $4$** and shade everything extending infinitely to the **left**.

#### Example 2 (Moderate)
Solve the double inequality $-12 < 4 - \frac{3x}{-5} \le 2$ for real $x$.

**Solution:**
First simplify the double minus carefully: $-\frac{3x}{-5} = +\frac{3x}{5}$. So:
$$-12 < 4 + \frac{3x}{5} \le 2.$$
Subtract $4$ from all three parts:
$$-16 < \frac{3x}{5} \le -2.$$
Multiply all three parts by $\frac{5}{3} > 0$ (signs remain unchanged):
$$-\frac{80}{3} < x \le -\frac{10}{3}.$$
Hence $x \in \left(-\frac{80}{3}, -\frac{10}{3}\right]$.

#### Example 3 (Moderate)
A lab has $640$ litres of an $8\%$ boric acid solution. How many litres of a $2\%$ boric acid solution must be added so that the resulting mixture contains **more than $4\%$** but **less than $6\%$** boric acid?

**Solution:**
Let $x$ litres ($x > 0$) of the $2\%$ solution be added. Total volume $= 640 + x$ litres.
Total pure boric acid $= 0.08(640) + 0.02x = 51.2 + 0.02x$.
We require:
$$0.04(640 + x) < 51.2 + 0.02x < 0.06(640 + x).$$
- **Left inequality:** $25.6 + 0.04x < 51.2 + 0.02x \implies 0.02x < 25.6 \implies x < 1280$.
- **Right inequality:** $51.2 + 0.02x < 38.4 + 0.06x \implies 12.8 < 0.04x \implies x > 320$.

Therefore, more than $320$ litres and less than $1280$ litres of the $2\%$ solution must be added: $x \in (320, 1280)$.

#### Example 4 (Tricky)
Find the feasible region and corner vertices of the system of linear inequalities in two variables:
$$2x + y \ge 4, \qquad x + y \le 3, \qquad 2x - 3y \le 6.$$

**Solution:**
All three inequalities are slack ($\ge, \le$), so all three boundary lines are **solid**.
1. $L_1: 2x + y = 4$ passes through $(0, 4)$ and $(2, 0)$. Test $(0,0)$: $0 \ge 4$ (False) $\implies$ shade **away** from origin.
2. $L_2: x + y = 3$ passes through $(0, 3)$ and $(3, 0)$. Test $(0,0)$: $0 \le 3$ (True) $\implies$ shade **towards** origin.
3. $L_3: 2x - 3y = 6$ passes through $(0, -2)$ and $(3, 0)$. Test $(0,0)$: $0 \le 6$ (True) $\implies$ shade **towards** origin.

Pairwise intersections (corner vertices of the bounded triangular feasible region):
- $L_1 \cap L_2$: subtracting gives $x = 1, y = 2 \implies A(1, 2)$.
- $L_2 \cap L_3$: $2(3 - y) - 3y = 6 \implies y = 0, x = 3 \implies B(3, 0)$.
- $L_1 \cap L_3$: subtracting gives $4y = -2 \implies y = -\frac{1}{2}, x = \frac{9}{4} \implies C\left(\frac{9}{4}, -\frac{1}{2}\right)$.

The solution set is the **closed, bounded triangle $\triangle ABC$** including all three edges.

#### Example 5 (AMUEEE Entrance Level)
Solve the inequality $\frac{|x - 1| - 3}{x - 2} \le 0$ for real $x$.

**Solution:**
Find the critical points where numerator or denominator becomes zero:
- Numerator: $|x - 1| - 3 = 0 \implies |x - 1| = 3 \implies x = 4$ or $x = -2$.
- Denominator: $x - 2 = 0 \implies x = 2$ (strictly excluded!).

Test the sign of $\frac{|x-1|-3}{x-2}$ on each of the four intervals:
- $(-\infty, -2)$: pick $x = -3 \implies \frac{4 - 3}{-5} = -\frac{1}{5} < 0$ (✓).
- $(-2, 2)$: pick $x = 0 \implies \frac{1 - 3}{-2} = +1 > 0$ (✗).
- $(2, 4)$: pick $x = 3 \implies \frac{2 - 3}{1} = -1 < 0$ (✓).
- $(4, \infty)$: pick $x = 5 \implies \frac{4 - 3}{3} = +\frac{1}{3} > 0$ (✗).

Include numerator zeros $x = -2, 4$ and exclude denominator pole $x = 2$:
$$x \in (-\infty, -2] \cup (2, 4].$$

### "Try These" (Topic 2.3 — 15 Questions)

1. **[AMUEEE 2016]** An electrician can be paid under two schemes as follows: I. ₹$600$ and ₹$50$ per hour; II. ₹$170$ per hour. If the job takes $n$ hours, for which values of $n$ does scheme I give the electrician better wages?
a) $n > 5$
b) $n > 4$
c) $n < 5$
d) $n < 4$

2. **[AMUEEE 2018]** The solution of the inequality $|x^2 - 4x| < 5$ is
a) $(-1, 5)$
b) $(-4, 5)$
c) $(-5, 4)$
d) $(-1, 4)$

3. **[AMUEEE 2018]** The solution set of the inequality $\log_{\sin(\pi/3)}(x^2 - 3x + 2) \ge 2$ is
a) $\left(\frac{1}{2}, 2\right)$
b) $\left[\frac{1}{2}, 2\right]$
c) $\left[\frac{1}{2}, 1\right) \cup \left(2, \frac{5}{2}\right]$
d) $\left(\frac{1}{2}, \frac{5}{2}\right)$

4. **[AMUEEE 2022]** Solving the equations $3x + y - 4z + 5w = 2$ and $2x - 3y - 2z + 3w = 5$ for $x$ and $y$, with $w > z$ and $0 < w < 1$, we get
a) $x < 1, y < 0$
b) $x < 1, y > 0$
c) $x < 0, y < 0$
d) $x > 1, y > 0$

5. **[AMUEEE 2026]** Solution of the inequality $x - 3 < \sqrt{x^2 + 4x - 5}$ is
a) $(-\infty, -5] \cup [1, \infty)$
b) $(-5, 3]$
c) $(-\infty, -5] \cup \left(\frac{7}{5}, \infty\right)$
d) $\left(\frac{7}{5}, \infty\right)$

6. **[Practice Question]** The solution set of the linear inequality $-3x + 17 < -13$ ($x \in \mathbb{R}$) is
a) $(-\infty, 10)$
b) $(-\infty, -10)$
c) $[10, \infty)$
d) $(10, \infty)$

7. **[Practice Question]** The number of integer solutions of $|2x - 3| \le 5$ is
a) $4$
b) $5$
c) $7$
d) $6$

8. **[Practice Question]** The complete solution set of $\frac{x - 1}{x + 2} \ge 2$ is
a) $[-5, -2]$
b) $(-5, -2)$
c) $(-\infty, -5] \cup (-2, \infty)$
d) $[-5, -2)$

9. **[Practice Question]** Which description correctly represents the graph of $2x - 3y > 6$ in the $xy$-plane?
a) Solid line $2x - 3y = 6$ with shaded region containing $(0, 0)$
b) Dashed line $2x - 3y = 6$ with shaded region containing $(0, 0)$
c) Dashed line $2x - 3y = 6$ with shaded region not containing $(0, 0)$
d) Solid line $2x - 3y = 6$ with shaded region not containing $(0, 0)$

10. **[Practice Question]** How many corner vertices bound the feasible region of the system $x \ge 0$, $y \ge 0$, $x + 2y \le 8$, $2x + y \le 8$?
a) $3$
b) $2$
c) $5$
d) $4$

11. **[Practice Question]** IQ is given by $\text{IQ} = \frac{\text{MA}}{\text{CA}} \times 100$. If $80 \le \text{IQ} \le 140$ for a group of $12$-year-old children ($\text{CA} = 12$), then the range of their mental age ($\text{MA}$) is
a) $8.4 \le \text{MA} \le 16.8$
b) $9.6 \le \text{MA} \le 16.8$
c) $9.6 < \text{MA} < 14.4$
d) $10.2 \le \text{MA} \le 15.6$

12. **[Practice Question]** The solution set of the system of linear inequalities $x + y \le 2$ and $x + y \ge 5$ is
a) the empty set $\emptyset$
b) an unbounded region
c) a bounded strip
d) a single straight line

13. **[Practice Question]** The number of integers $x$ satisfying $-3 \le 2x + 1 < 5$ is
a) $3$
b) $5$
c) $4$
d) $2$

14. **[Practice Question]** The solution set of the inequality $\frac{|x| - 1}{|x| - 2} \ge 0$ is
a) $[-1, 1] \cup (2, \infty)$
b) $(-\infty, -2) \cup [-1, 1] \cup (2, \infty)$
c) $(-\infty, -2] \cup [-1, 1] \cup [2, \infty)$
d) $(-2, -1] \cup [1, 2)$

15. **[Practice Question]** The solution of $\frac{x}{4} < \frac{5x - 2}{3} - \frac{7x - 3}{5}$ ($x \in \mathbb{R}$) is
a) $(-\infty, 4)$
b) $(4, \infty)$
c) $(-4, \infty)$
d) $[4, \infty)$

#### Answer Key (Topic 2.3)

1. c
2. a
3. c
4. a
5. a
6. d
7. d
8. d
9. c
10. d
11. b
12. a
13. c
14. b
15. b

#### Step-by-Step Solutions (Topic 2.3)

1. **c:** Scheme I wage $= 600 + 50n$; Scheme II wage $= 170n$. Scheme I is better when $600 + 50n > 170n \implies 600 > 120n \implies n < 5$ (with $n > 0$).
2. **a:** $|x^2 - 4x| < 5 \iff -5 < x^2 - 4x < 5$. The left part $x^2 - 4x + 5 = (x - 2)^2 + 1 > 0$ holds for all $x \in \mathbb{R}$. The right part $x^2 - 4x - 5 < 0 \implies (x - 5)(x + 1) < 0 \implies x \in (-1, 5)$.
3. **c:** Base $b = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} \in (0, 1)$, so we flip the sign and enforce the log domain: $0 < x^2 - 3x + 2 \le \left(\frac{\sqrt{3}}{2}\right)^2 = \frac{3}{4}$. From $(x-1)(x-2) > 0$, we get $x < 1$ or $x > 2$. From $4x^2 - 12x + 5 \le 0 \implies (2x - 1)(2x - 5) \le 0$, we get $x \in \left[\frac{1}{2}, \frac{5}{2}\right]$. Intersecting gives $\left[\frac{1}{2}, 1\right) \cup \left(2, \frac{5}{2}\right]$.
4. **a:** Rewrite as $3x + y = 2 + 4z - 5w$ and $2x - 3y = 5 + 2z - 3w$. Computing $3(\text{Eq 1}) + (\text{Eq 2})$: $11x = 11 + 14z - 18w = 11 + 14(z - w) - 4w < 11$ (since $z - w < 0$ and $w > 0$), so $x < 1$. Computing $2(\text{Eq 1}) - 3(\text{Eq 2})$: $11y = -11 + 2z - w = -11 + 2(z - w) + w < -11 + 0 + 1 = -10 < 0$ (since $z - w < 0$ and $w < 1$), so $y < 0$.
5. **a:** Domain requires $x^2 + 4x - 5 = (x+5)(x-1) \ge 0 \implies x \in (-\infty, -5] \cup [1, \infty)$. Case 1 ($x < 3$): LHS $< 0 \le$ RHS, so all domain points with $x < 3$ work: $(-\infty, -5] \cup [1, 3)$. Case 2 ($x \ge 3$): both sides non-negative, square to get $x^2 - 6x + 9 < x^2 + 4x - 5 \implies 10x > 14 \implies x > \frac{7}{5}$, so all $x \ge 3$ work: $[3, \infty)$. Union $= (-\infty, -5] \cup [1, \infty)$.
6. **d:** Subtract $17$: $-3x < -30$. Divide by $-3$ and flip the inequality sign: $x > 10$, i.e. $x \in (10, \infty)$.
7. **d:** $-5 \le 2x - 3 \le 5 \implies -2 \le 2x \le 8 \implies -1 \le x \le 4$. The integers are $-1, 0, 1, 2, 3, 4$, giving $6$ solutions.
8. **d:** Bring $2$ to the left: $\frac{x - 1 - 2(x + 2)}{x + 2} \ge 0 \implies \frac{-x - 5}{x + 2} \ge 0 \implies \frac{x + 5}{x + 2} \le 0$. Critical points are $-5$ (included) and $-2$ (excluded, denominator). Sign is $\le 0$ for $x \in [-5, -2)$.
9. **c:** Because $>$ is strict, the boundary line $2x - 3y = 6$ is dashed. Testing $(0, 0)$ gives $0 > 6$ (False), so we shade the open half-plane not containing the origin.
10. **d:** The boundary lines $x = 0$, $y = 0$, $x + 2y = 8$, and $2x + y = 8$ enclose a bounded quadrilateral with vertices $(0, 0)$, $(4, 0)$, $\left(\frac{8}{3}, \frac{8}{3}\right)$, and $(0, 4)$ — that is $4$ corner vertices.
11. **b:** Substitute $\text{CA} = 12$: $80 \le \frac{\text{MA}}{12} \times 100 \le 140$. Multiply by $\frac{12}{100} = 0.12$: $9.6 \le \text{MA} \le 16.8$.
12. **a:** No real pair $(x, y)$ can satisfy $x + y \le 2$ and $x + y \ge 5$ simultaneously (the two parallel half-planes do not overlap), so the solution set is $\emptyset$.
13. **c:** Subtract $1$: $-4 \le 2x < 4$. Divide by $2$: $-2 \le x < 2$. The integers in $[-2, 2)$ are $-2, -1, 0, 1$ — exactly $4$ integers.
14. **b:** Put $t = |x| \ge 0$: $\frac{t - 1}{t - 2} \ge 0 \implies 0 \le t \le 1$ or $t > 2$ (denominator $t \neq 2$). Translating back to $x$: $|x| \le 1 \implies x \in [-1, 1]$, and $|x| > 2 \implies x \in (-\infty, -2) \cup (2, \infty)$. Union $= (-\infty, -2) \cup [-1, 1] \cup (2, \infty)$.
15. **b:** Simplify RHS: $\frac{5(5x - 2) - 3(7x - 3)}{15} = \frac{25x - 10 - 21x + 9}{15} = \frac{4x - 1}{15}$. So $\frac{x}{4} < \frac{4x - 1}{15}$. Multiply by $60 > 0$: $15x < 16x - 4 \implies x > 4$, i.e. $(4, \infty)$.

---

## Topic 2.4: Permutations and Combinations

#### Everyday Intuition

Suppose you have $3$ shirts and $4$ pairs of trousers. How many different outfits can you wear? For each of the $3$ shirts, you can pair any of the $4$ trousers, giving $3 \times 4 = 12$ outfits — **no need to draw all 12!** That is the **Fundamental Principle of Counting (FPC)**.

Now compare two everyday questions using the same $4$ friends $\{A, B, C, D\}$:
- **Permutation (Order MATTERS):** *"In how many ways can $3$ of them finish 1st, 2nd, and 3rd in a race?"* Here `A-B-C` (A wins gold) is *completely different* from `B-A-C` (B wins gold)! Answer: $4 \times 3 \times 2 = 24 = {}^4P_3$.
- **Combination (Order does NOT matter):** *"In how many ways can $3$ of them form a study team?"* Here `{A, B, C}` and `{B, A, C}` are the **exact same team**! Every team gets counted $3! = 6$ times in the race list, so we divide by $6$: $\frac{24}{6} = 4 = {}^4C_3$.

Remember one golden line: **P = Position (Arrange); C = Committee (Choose)!**

#### Step-by-Step Concept Mechanism

1. **Fundamental Principle of Counting (FPC):**
   - **Multiplication Rule ("AND"):** If task 1 happens in $m$ ways **and** (following it) task 2 happens in $n$ ways, both happen together in $m \times n$ ways.
   - **Addition Rule ("OR"):** If mutually exclusive task 1 happens in $m$ ways **or** task 2 happens in $n$ ways, either happens in $m + n$ ways.
2. **Factorial Notation:** For $n \in \mathbb{N}$, $n! = n(n-1)(n-2)\cdot s 3 \cdot 2 \cdot 1$, with the essential convention **$0! = 1$** (and $1! = 1$). Notice $n! = n \cdot (n-1)!$.
3. **Derivation of ${}^nP_r$ (Permutations):** To fill $r$ ordered slots using $n$ distinct objects (without repetition):
   - Slot 1 has $n$ choices, Slot 2 has $n-1$, $\dots$, Slot $r$ has $n - r + 1$.
   - By FPC: ${}^nP_r = n(n-1)(n-2)\cdot s(n-r+1)$. Multiply numerator and denominator by $(n-r)!$:
     $${}^nP_r = \frac{n!}{(n - r)!} \qquad (0 \le r \le n).$$
4. **Derivation of ${}^nC_r$ & Connection to ${}^nP_r$:** Form any ordered $r$-arrangement in **two steps**:
   - Step 1: **Choose** $r$ objects (ignoring order) in ${}^nC_r$ ways.
   - Step 2: **Arrange** those $r$ chosen objects in the $r$ slots in $r!$ ways.
   - By FPC: ${}^nP_r = {}^nC_r \times r!$, so:
     $${}^nC_r = \frac{{}^nP_r}{r!} = \frac{n!}{r!(n - r)!} \qquad (0 \le r \le n).$$
5. **Special Permutations:**
   - **With repetition allowed:** $r$ slots from $n$ distinct objects $\implies n^r$.
   - **With alike objects:** Arranging $n$ objects where $p$ are of one kind, $q$ of a second kind, $r$ of a third kind $\implies \frac{n!}{p!\,q!\,r!}$.
   - **Circular permutations:** $n$ distinct objects around a circle (clockwise $\neq$ anticlockwise) $\implies (n-1)!$ (fix one person as reference!). For a garland/necklace where flipping gives the same arrangement $\implies \frac{(n-1)!}{2}$ ($n \ge 3$).

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 238" width="100%" height="238" role="img" aria-label="Slot counting for 4P3 and collapse to 4C3 by dividing by 3 factorial">
  <defs>
    <marker id="u02t4-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="u02t4-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="672" height="230" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="28" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">Connecting Permutations (⁴P₃) and Combinations (⁴C₃) from {A, B, C, D}</text>
  <!-- Left panel: Slot filling -->
  <rect x="20" y="44" width="335" height="172" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/>
  <text x="187" y="66" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.8" font-weight="700" fill="#1e3a8a">Step 1: Ordered Slots (Arrange 3 of 4)</text>
  <!-- 3 Slots -->
  <rect x="46" y="84" width="76" height="58" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
  <text x="84" y="108" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#1e3a8a">4</text>
  <text x="84" y="128" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" fill="#1e40af">1st choice</text>
  <text x="135" y="118" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#334155">×</text>
  <rect x="148" y="84" width="76" height="58" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
  <text x="186" y="108" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#1e3a8a">3</text>
  <text x="186" y="128" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" fill="#1e40af">2nd choice</text>
  <text x="237" y="118" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#334155">×</text>
  <rect x="250" y="84" width="76" height="58" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
  <text x="288" y="108" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#1e3a8a">2</text>
  <text x="288" y="128" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" fill="#1e40af">3rd choice</text>
  <!-- Total 4P3 -->
  <rect x="66" y="160" width="242" height="38" rx="7" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="187" y="184" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">⁴P₃ = 4 × 3 × 2 = 24 arrangements</text>
  <!-- Bridge arrow -->
  <line x1="360" y1="128" x2="418" y2="128" stroke="#b45309" stroke-width="2.6" marker-end="url(#u02t4-arrow-amber)"/>
  <text x="389" y="112" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#92400e">÷ 3! = 6</text>
  <text x="389" y="148" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" fill="#92400e">ignore order</text>
  <!-- Right panel: Grouping into Combinations -->
  <rect x="424" y="44" width="236" height="172" rx="10" fill="#ffffff" stroke="#fcd34d" stroke-width="1.4"/>
  <text x="542" y="66" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.8" font-weight="700" fill="#92400e">Step 2: 6 Orders Collapse → 1 Group</text>
  <!-- Group box showing 6 permutations -->
  <rect x="444" y="80" width="196" height="66" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.4"/>
  <text x="542" y="100" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#78350f">ABC   ACB   BAC</text>
  <text x="542" y="116" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="600" fill="#78350f">BCA   CAB   CBA</text>
  <text x="542" y="136" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#b45309">= 1 single team {A, B, C}</text>
  <!-- Final 4C3 box -->
  <rect x="444" y="160" width="196" height="38" rx="7" fill="#ecfdf5" stroke="#34d399" stroke-width="1.3"/>
  <text x="542" y="184" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.8" font-weight="700" fill="#065f46">⁴C₃ = ⁴P₃ / 3! = 4 teams</text>
</svg>

#### Formulas, Symbols & Conditions

- **Factorials:** $0! = 1$, $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$, $7! = 5040$.
- **Core Formulas ($0 \le r \le n$):**
  - ${}^nP_r = \frac{n!}{(n - r)!}$, with ${}^nP_0 = 1$, ${}^nP_n = n!$.
  - ${}^nC_r = \frac{n!}{r!(n - r)!}$, with ${}^nC_0 = {}^nC_n = 1$, ${}^nC_1 = n$.
  - **Fundamental Connection:** ${}^nP_r = {}^nC_r \cdot r!$.
- **Essential Combination & Permutation Identities:**
  - **Complement:** ${}^nC_r = {}^nC_{n - r}$.
  - **Equality Rule:** ${}^nC_x = {}^nC_y \implies x = y$ **or** $x + y = n$.
  - **Pascal's Identity:** ${}^nC_r + {}^nC_{r - 1} = {}^{n + 1}C_r$.
  - **Permutation Identity:** ${}^{n - 1}P_r + r \cdot {}^{n - 1}P_{r - 1} = {}^nP_r$.
- **Geometry Counting ($n$ points, $k$ collinear):**
  - Straight lines $= {}^nC_2 - {}^kC_2 + 1$.
  - Triangles $= {}^nC_3 - {}^kC_3$.
  - Diagonals of an $n$-sided convex polygon $= {}^nC_2 - n = \frac{n(n - 3)}{2}$.
- **Selection from Alike/Distinct Items:**
  - From $n$ distinct items, number of ways to select **at least one** $= 2^n - 1$.
  - From $p$ alike of type 1, $q$ alike of type 2, $r$ alike of type 3, selecting at least one $= (p+1)(q+1)(r+1) - 1$.
- **String (Tie) vs Gap Method:**
  - *Always together:* tie the $m$ items into $1$ super-block, arrange $(n - m + 1)$ units, then multiply by internal arrangements of the block ($m!$).
  - *No two together:* arrange the remaining $(n - m)$ items first, creating $(n - m + 1)$ gaps; place the $m$ items into gaps using ${}^{n - m + 1}P_m$ (or divide by duplicates).

#### Common Mistakes & Traps

- **Trap 1 — Confusing "never ALL together" with "no two together":** For $3$ or more objects, `"total − (all together)"` allows **two** of them to still sit side by side! For "no two together", you **must** use the **Gap Method**.
- **Trap 2 — Leading zero in digit-formation problems:** A $5$-digit number cannot start with $0$! Always fill the **most restricted slot first** (leading digit or last even/5 digit).
- **Trap 3 — Dividing or not dividing by group-count factorial:** Dividing $3k$ distinct objects into $3$ *unlabeled/identical* equal groups requires $\frac{(3k)!}{(k!)^3 \cdot 3!}$, whereas dividing into $3$ *labeled/distinct* groups (or distributing to $3$ named people) uses $\frac{(3k)!}{(k!)^3}$.
- **Trap 4 — Forgetting $0! = 1$ or over-restricting $n \ge r$:** When solving ${}^nP_4 = 20 \cdot {}^nP_2$, reject any root with $n < 4$!
- **Trap 5 — Mixing up circular table vs necklace:** People around a dining table give $(n-1)!$ (left/right matters); identical beads on a flip-symmetric necklace give $\frac{(n-1)!}{2}$.

#### AMUEEE Speed Shortcuts

- **Sum of All $n$-Digit Numbers (No Zero, No Repetition):** With $n$ distinct non-zero digits summing to $S$, total sum of all $n!$ numbers is:
  $$(n - 1)! \times S \times \underbrace{111\cdot s 1}_{n \text{ ones}}.$$
  Check for $\{3,4,5,6,7\}$: $4! \times 25 \times 11111 = 600 \times 11111 = 6666600$ — done in 5 seconds!
- **Telescoping Pascal Sum:** Whenever you see ${}^nC_k + \sum {}^mC_{k-1}$, expand from the smallest upper index and watch pairs zip up like dominoes: ${}^{70}C_5 + {}^{70}C_4 = {}^{71}C_5$, then $+ {}^{71}C_4 = {}^{72}C_5$, and so on!
- **Polygon Diagonal Quick Plug:** $\frac{n(n-3)}{2} = 44 \implies n(n-3) = 88 = 11 \times 8 \implies n = 11$ immediately (no quadratic formula needed!).
- **Alternating Line vs Circle Shortcut:** $n$ boys and $n$ girls alternating: in a line $x = 2(n!)^2$ (boy first or girl first); in a circle $y = (n-1)!\,n!$. Therefore **always** $x = 2n\,y$!

### Solved Examples

#### Example 1 (Basic)
How many $3$-digit **even** numbers can be formed from the digits $1, 2, 3, 4, 5, 6$ if (a) repetition is allowed, (b) repetition is NOT allowed?

**Solution:**
We have $3$ slots: `[H] [T] [U]`. Fill the **most restricted slot (Units `[U]`)** first: it must be $2, 4,$ or $6$ ($3$ choices).
- **(a) Repetition allowed:** `[H]` has $6$ choices, `[T]` has $6$ choices, `[U]` has $3$ choices. Total $= 6 \times 6 \times 3 = 108$.
- **(b) Repetition NOT allowed:** After fixing `[U]` ($3$ choices), `[H]` has $5$ remaining choices and `[T]` has $4$ remaining choices. Total $= 3 \times 5 \times 4 = 60$.

#### Example 2 (Moderate)
In how many ways can the letters of the word `DAUGHTER` be arranged so that all vowels are: (a) always together, (b) never all together, (c) no two vowels are together?

**Solution:**
`DAUGHTER` has $8$ distinct letters: $3$ vowels (`A, U, E`) and $5$ consonants (`D, G, H, T, R`).
- **(a) Always together (String Method):** Tie `(AUE)` as $1$ unit. Arrange $5 + 1 = 6$ units in $6!$ ways, and permute the $3$ vowels inside the tie in $3!$ ways:
  $$6! \times 3! = 720 \times 6 = 4320.$$
- **(b) Never ALL together:** Subtract (a) from all $8!$ arrangements:
  $$8! - 4320 = 40320 - 4320 = 36000.$$
- **(c) No TWO vowels together (Gap Method):** Arrange the $5$ consonants in $5!$ ways, creating $6$ gaps (`_ C _ C _ C _ C _ C _`). Place $3$ vowels into $3$ of these $6$ gaps in ${}^6P_3$ ways:
  $$5! \times {}^6P_3 = 120 \times (6 \times 5 \times 4) = 120 \times 120 = 14400.$$
Notice how (b) $36000 \neq$ (c) $14400$!

#### Example 3 (Moderate)
Find the number of distinct permutations of the letters of: (a) `MISSISSIPPI`, (b) `ALLAHABAD`.

**Solution:**
- **(a) `MISSISSIPPI`:** $11$ letters total — `M`: $1$, `I`: $4$, `S`: $4$, `P`: $2$.
  $$\text{Arrangements} = \frac{11!}{4!\,4!\,2!} = \frac{39916800}{24 \times 24 \times 2} = 34650.$$
- **(b) `ALLAHABAD`:** $9$ letters total — `A`: $4$, `L`: $2$, `H`: $1$, `B`: $1$, `D`: $1$.
  $$\text{Arrangements} = \frac{9!}{4!\,2!} = \frac{362880}{24 \times 2} = 7560.$$

#### Example 4 (Tricky)
(a) A committee of $5$ is formed from $7$ men and $5$ women containing **at least $3$ women**. Find the number of ways.
(b) Given $12$ points in a plane of which $5$ are collinear, find the number of straight lines and triangles formed.

**Solution:**
- **(a)** Mutually exclusive cases (Addition Rule):
  - $3\text{W}, 2\text{M}$: ${}^5C_3 \cdot {}^7C_2 = 10 \times 21 = 210$
  - $4\text{W}, 1\text{M}$: ${}^5C_4 \cdot {}^7C_1 = 5 \times 7 = 35$
  - $5\text{W}, 0\text{M}$: ${}^5C_5 \cdot {}^7C_0 = 1 \times 1 = 1$
  Total $= 210 + 35 + 1 = 246$.
- **(b)** Straight lines: ${}^{12}C_2 - {}^5C_2 + 1 = 66 - 10 + 1 = 57$ (add $1$ back for the single line through the $5$ collinear points!).
  Triangles: ${}^{12}C_3 - {}^5C_3 = 220 - 10 = 210$ (do **not** add $1$ — collinear points form $0$ triangles!).

#### Example 5 (AMUEEE Entrance Level)
(a) Find the dictionary rank of the word `MOTHER` among all permutations of its letters.
(b) In how many ways can $5$ boys and $5$ girls sit alternately around a circular table?

**Solution:**
- **(a)** Alphabetical order of letters: `E, H, M, O, R, T` ($6$ distinct letters). Count words strictly before `MOTHER`:
  - Starting with `E`: $5! = 120$
  - Starting with `H`: $5! = 120$
  - Starting with `ME`: $4! = 24$
  - Starting with `MH`: $4! = 24$
  - Starting with `MOE`: $3! = 6$
  - Starting with `MOH`: $3! = 6$
  - Starting with `MOR`: $3! = 6$
  - Starting with `MOTE`: $2! = 2$
  - Next word is `MOTHER` itself: $+1$
  Rank $= 120 + 120 + 24 + 24 + 6 + 6 + 6 + 2 + 1 = 309$.
- **(b)** First seat the $5$ boys around the circle in $(5 - 1)! = 4! = 24$ ways. This creates $5$ distinct gaps between adjacent boys (because the boys are distinguishable). Seat the $5$ girls in those $5$ gaps in $5! = 120$ ways. Total $= 4! \times 5! = 24 \times 120 = 2880$.

### "Try These" (Topic 2.4 — 15 Questions)

1. **[AMUEEE 2016]** A polygon has $44$ diagonals. The number of its sides is
a) $9$
b) $8$
c) $11$
d) $7$

2. **[AMUEEE 2017]** The number of words with or without meaning which can be made using all the letters of the word AGAIN, if written as in a dictionary, makes the $50$th word
a) NAAGI
b) NAAIG
c) NAIAG
d) NAIGA

3. **[AMUEEE 2017]** If ${}^nP_4 = 20 \times {}^nP_2$, then the value of $n$ is
a) $18$
b) $13$
c) $7$
d) $4$

4. **[AMUEEE 2023]** A committee of $5$ persons is to be formed out of $6$ gents and $4$ ladies. The number of ways this can be done when at least two ladies are included is
a) $180$
b) $168$
c) $186$
d) $816$

5. **[AMUEEE 2026]** The sum of all five-digit numbers that can be formed using the digits $3, 4, 5, 6, 7$ (without repetition) is
a) $66600$
b) $666600$
c) $6666600$
d) $6600$

6. **[Practice Question]** How many $4$-digit numbers can be formed using the digits $0, 1, 2, 3, 4, 5$ without repetition?
a) $360$
b) $1080$
c) $240$
d) $300$

7. **[Practice Question]** If $\frac{1}{6!} + \frac{1}{7!} = \frac{x}{8!}$, then the value of $x$ is
a) $49$
b) $56$
c) $72$
d) $64$

8. **[Practice Question]** If ${}^nC_8 = {}^nC_6$, then the value of ${}^nC_2$ is
a) $91$
b) $78$
c) $105$
d) $66$

9. **[Practice Question]** The number of distinct arrangements of the letters of the word `BANANA` is
a) $120$
b) $720$
c) $30$
d) $60$

10. **[Practice Question]** In how many ways can $5$ boys and $3$ girls be seated in a row so that no two girls sit together?
a) $14400$
b) $7200$
c) $4320$
d) $2880$

11. **[Practice Question]** Out of $10$ points in a plane, $4$ are collinear. The number of triangles that can be formed by joining these points is
a) $116$
b) $120$
c) $114$
d) $108$

12. **[Practice Question]** In a conference, every one of the $15$ delegates shakes hands with every other delegate exactly once. The total number of handshakes is
a) $210$
b) $105$
c) $120$
d) $90$

13. **[Practice Question]** The number of different necklaces that can be made by stringing $7$ beads of different colours is
a) $5040$
b) $360$
c) $720$
d) $180$

14. **[Practice Question]** A student has $6$ distinct books and wants to lend at least one book to a friend. In how many ways can this be done?
a) $64$
b) $36$
c) $62$
d) $63$

15. **[Practice Question]** The value of ${}^{15}C_4 + {}^{15}C_5 + {}^{16}C_6 + {}^{17}C_7$ equals
a) ${}^{17}C_8$
b) ${}^{18}C_7$
c) ${}^{18}C_6$
d) ${}^{19}C_7$

#### Answer Key (Topic 2.4)

1. c
2. b
3. c
4. c
5. c
6. d
7. d
8. a
9. d
10. a
11. a
12. b
13. b
14. d
15. b

#### Step-by-Step Solutions (Topic 2.4)

1. **c:** Number of diagonals $= \frac{n(n - 3)}{2} = 44 \implies n(n - 3) = 88$. Testing $n = 11$: $11 \times 8 = 88$. Hence the polygon has $11$ sides.
2. **b:** Alphabetical letters: A, A, G, I, N. Starting with A: $4! = 24$. Starting with G: $\frac{4!}{2!} = 12$ (cumulative $36$). Starting with I: $\frac{4!}{2!} = 12$ (cumulative $48$). Next words start with N: 49th is `NAAGI`, 50th is `NAAIG`.
3. **c:** $n(n-1)(n-2)(n-3) = 20\,n(n-1)$. Since $n \ge 4$, divide by $n(n-1)$: $(n-2)(n-3) = 20 = 5 \times 4 \implies n - 2 = 5 \implies n = 7$.
4. **c:** Split by number of ladies: $(2\text{L}, 3\text{G}) = {}^4C_2 \cdot {}^6C_3 = 6 \times 20 = 120$; $(3\text{L}, 2\text{G}) = {}^4C_3 \cdot {}^6C_2 = 4 \times 15 = 60$; $(4\text{L}, 1\text{G}) = {}^4C_4 \cdot {}^6C_1 = 1 \times 6 = 6$. Total $= 120 + 60 + 6 = 186$.
5. **c:** Each digit appears in each place value $4! = 24$ times. Digit sum $S = 3 + 4 + 5 + 6 + 7 = 25$. Total sum $= (n - 1)! \cdot S \cdot 11111 = 24 \times 25 \times 11111 = 600 \times 11111 = 6666600$.
6. **d:** The thousands digit cannot be $0$, so it has $5$ choices ($1$ to $5$). The remaining $3$ positions can be filled from the remaining $5$ digits (including $0$) in ${}^5P_3 = 5 \times 4 \times 3 = 60$ ways. Total $= 5 \times 60 = 300$.
7. **d:** Multiply through by $8!$: $\frac{8!}{6!} + \frac{8!}{7!} = x \implies (8 \times 7) + 8 = x \implies 56 + 8 = 64$.
8. **a:** Since $8 \neq 6$, the equality rule gives $n = 8 + 6 = 14$. Hence ${}^{14}C_2 = \frac{14 \times 13}{2} = 91$.
9. **d:** `BANANA` has $6$ letters: `B`: $1$, `A`: $3$, `N`: $2$. Distinct arrangements $= \frac{6!}{3!\,2!} = \frac{720}{6 \times 2} = 60$.
10. **a:** Arrange the $5$ boys in $5! = 120$ ways, creating $6$ gaps. Place the $3$ girls into $3$ of these $6$ gaps in ${}^6P_3 = 6 \times 5 \times 4 = 120$ ways. Total $= 120 \times 120 = 14400$.
11. **a:** Number of triangles $= {}^{10}C_3 - {}^4C_3 = \frac{10 \times 9 \times 8}{6} - 4 = 120 - 4 = 116$.
12. **b:** Each pair of delegates produces one handshake (order irrelevant): ${}^{15}C_2 = \frac{15 \times 14}{2} = 105$.
13. **b:** A necklace can be flipped over, so clockwise and anticlockwise arrangements are identical. Ways $= \frac{(7 - 1)!}{2} = \frac{6!}{2} = \frac{720}{2} = 360$.
14. **d:** Each book has $2$ options (lend or keep), giving $2^6 = 64$ subsets. Subtract the $1$ empty case (lending zero books): $2^6 - 1 = 63$.
15. **b:** Repeatedly apply Pascal's identity ${}^nC_{r-1} + {}^nC_r = {}^{n+1}C_r$: $({}^{15}C_4 + {}^{15}C_5) = {}^{16}C_5$; then ${}^{16}C_5 + {}^{16}C_6 = {}^{17}C_6$; finally ${}^{17}C_6 + {}^{17}C_7 = {}^{18}C_7$.

---

## Topic 2.5: Binomial Theorem

#### Everyday Intuition

In Class 10, you memorized $(a + b)^2 = a^2 + 2ab + b^2$ and $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$. What if someone asks for $(a + b)^7$ or the coefficient of $x^5$ in $(2x - 3)^{12}$? Multiplying brackets twelve times by hand would take an entire notebook page — and one tiny sign slip ruins everything!

Long before computers existed, Indian mathematician **Pingala** (c. 3rd century BCE) noticed a magical triangle of numbers — *Meru-Prastara* — where every number is simply the **sum of the two numbers directly above it**. Centuries later, Omar Khayyam (11th century), Yang Hui (13th century), and Blaise Pascal (17th century) popularized this same **Pascal's Triangle**, and Isaac Newton generalized the theorem further. Every row of Pascal's triangle gives the exact coefficients of $(a + b)^n$ — and the **Binomial Theorem** hands you **any** single term directly with zero brute-force multiplication!

#### Step-by-Step Concept Mechanism

1. **Historical Note:** Pingala's *Meru-Prastara* (in *Chandaḥśāstra*) gave the earliest combinatorial triangle; Halāyudha (10th century) explicitly linked it to binomial coefficients; Al-Karaji and Omar Khayyam stated expansions for higher integer powers; Blaise Pascal systematically analyzed the triangle's properties (1654); Isaac Newton established the general Binomial Theorem (1665).
2. **Statement (for any positive integer $n$ and real/complex $a, b$):**
   $$(a + b)^n = {}^nC_0 a^n b^0 + {}^nC_1 a^{n-1} b^1 + {}^nC_2 a^{n-2} b^2 + \dots + {}^nC_n a^0 b^n = \sum_{r=0}^{n} {}^nC_r a^{n-r} b^r.$$
3. **Proof by Mathematical Induction (Connecting Topic 2.1!):**
   - **Base Step ($n = 1$):** $\text{LHS} = (a + b)^1 = a + b$; $\text{RHS} = {}^1C_0 a + {}^1C_1 b = a + b$. True.
   - **Hypothesis:** Assume $(a + b)^k = \sum_{r=0}^{k} {}^kC_r a^{k-r} b^r$.
   - **Inductive Step ($n = k+1$):** Multiply both sides by $(a + b)$:
     $$(a+b)^{k+1} = a\sum_{r=0}^{k} {}^kC_r a^{k-r} b^r + b\sum_{r=0}^{k} {}^kC_r a^{k-r} b^r$$
     $$= {}^kC_0 a^{k+1} + \sum_{r=1}^{k} ({}^kC_r + {}^kC_{r-1}) a^{k+1-r} b^r + {}^kC_k b^{k+1}.$$
     Using ${}^kC_0 = {}^{k+1}C_0 = 1$, ${}^kC_k = {}^{k+1}C_{k+1} = 1$, and **Pascal's Identity** ${}^kC_r + {}^kC_{r-1} = {}^{k+1}C_r$, we obtain:
     $$(a + b)^{k+1} = \sum_{r=0}^{k+1} {}^{k+1}C_r a^{k+1-r} b^r.$$
   - By PMI, the theorem holds for all $n \in \mathbb{N}$!
4. **Key Observations:**
   - Total number of terms in $(a + b)^n$ is **$n + 1$**.
   - In every term, $(\text{power of } a) + (\text{power of } b) = n$. As $r$ goes from $0$ to $n$, power of $a$ drops by $1$ and power of $b$ rises by $1$.
   - Coefficients are **equidistantly symmetric**: ${}^nC_r = {}^nC_{n-r}$.
5. **General Term & Middle Term(s):**
   - **General $(r+1)$-th term:** $T_{r+1} = {}^nC_r\,a^{n-r}\,b^r$ ($0 \le r \le n$). (Note: index is $r+1$, NOT $r$!)
   - **If $n$ is EVEN:** total $n+1$ terms (odd count) $\implies$ **one unique middle term**: $T_{\frac{n}{2} + 1}$.
   - **If $n$ is ODD:** total $n+1$ terms (even count) $\implies$ **two middle terms**: $T_{\frac{n+1}{2}}$ and $T_{\frac{n+3}{2}}$.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 258" width="100%" height="258" role="img" aria-label="Pascal Triangle rows 0 to 5 highlighting Pascal rule and row sums">
  <defs>
    <marker id="u02t5-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#be123c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="672" height="250" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="27" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">Pascal's Triangle (Meru-Prastara): Coefficients of (a + b)ⁿ</text>
  <!-- Highlight arrows for 4 + 6 = 10 (Row 4 -> Row 5) -->
  <line x1="258" y1="184" x2="282" y2="210" stroke="#be123c" stroke-width="2.2" marker-end="url(#u02t5-arrow)"/>
  <line x1="318" y1="184" x2="294" y2="210" stroke="#be123c" stroke-width="2.2" marker-end="url(#u02t5-arrow)"/>
  <!-- Row labels on left -->
  <g font-family="system-ui, sans-serif" font-size="10.8" font-weight="600" fill="#475569">
    <text x="46" y="60">n = 0:</text>
    <text x="46" y="92">n = 1:</text>
    <text x="46" y="124">n = 2:</text>
    <text x="46" y="156">n = 3:</text>
    <text x="46" y="188">n = 4:</text>
    <text x="46" y="220">n = 5:</text>
  </g>
  <!-- Row sums on right -->
  <g font-family="system-ui, sans-serif" font-size="10.8" font-weight="700" fill="#047857">
    <text x="530" y="60">Sum = 2⁰ = 1</text>
    <text x="530" y="92">Sum = 2¹ = 2</text>
    <text x="530" y="124">Sum = 2² = 4</text>
    <text x="530" y="156">Sum = 2³ = 8</text>
    <text x="530" y="188">Sum = 2⁴ = 16</text>
    <text x="530" y="220">Sum = 2⁵ = 32</text>
  </g>
  <!-- Subtle horizontal guide lines -->
  <line x1="94" y1="56" x2="516" y2="56" stroke="#e2e8f0" stroke-width="0.8"/>
  <line x1="94" y1="88" x2="516" y2="88" stroke="#e2e8f0" stroke-width="0.8"/>
  <line x1="94" y1="120" x2="516" y2="120" stroke="#e2e8f0" stroke-width="0.8"/>
  <line x1="94" y1="152" x2="516" y2="152" stroke="#e2e8f0" stroke-width="0.8"/>
  <line x1="94" y1="184" x2="516" y2="184" stroke="#e2e8f0" stroke-width="0.8"/>
  <line x1="94" y1="216" x2="516" y2="216" stroke="#e2e8f0" stroke-width="0.8"/>
  <!-- Nodes centered at x = 318, horizontal gap 60 -->
  <g font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" text-anchor="middle">
    <!-- n = 0 -->
    <circle cx="318" cy="56" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="318" y="60" fill="#1e3a8a">1</text>
    <!-- n = 1 -->
    <circle cx="288" cy="88" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="288" y="92" fill="#1e3a8a">1</text>
    <circle cx="348" cy="88" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="348" y="92" fill="#1e3a8a">1</text>
    <!-- n = 2 -->
    <circle cx="258" cy="120" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="258" y="124" fill="#1e3a8a">1</text>
    <circle cx="318" cy="120" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="318" y="124" fill="#1e3a8a">2</text>
    <circle cx="378" cy="120" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="378" y="124" fill="#1e3a8a">1</text>
    <!-- n = 3 -->
    <circle cx="228" cy="152" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="228" y="156" fill="#1e3a8a">1</text>
    <circle cx="288" cy="152" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="288" y="156" fill="#1e3a8a">3</text>
    <circle cx="348" cy="152" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="348" y="156" fill="#1e3a8a">3</text>
    <circle cx="408" cy="152" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="408" y="156" fill="#1e3a8a">1</text>
    <!-- n = 4 (highlight 4 and 6) -->
    <circle cx="198" cy="184" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="198" y="188" fill="#1e3a8a">1</text>
    <circle cx="258" cy="184" r="13.5" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><text x="258" y="188" fill="#92400e">4</text>
    <circle cx="318" cy="184" r="13.5" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><text x="318" y="188" fill="#92400e">6</text>
    <circle cx="378" cy="184" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="378" y="188" fill="#1e3a8a">4</text>
    <circle cx="438" cy="184" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="438" y="188" fill="#1e3a8a">1</text>
    <!-- n = 5 (highlight 10) -->
    <circle cx="168" cy="216" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="168" y="220" fill="#1e3a8a">1</text>
    <circle cx="228" cy="216" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="228" y="220" fill="#1e3a8a">5</text>
    <circle cx="288" cy="216" r="13.5" fill="#ffe4e6" stroke="#be123c" stroke-width="2.1"/><text x="288" y="220" fill="#9f1239">10</text>
    <circle cx="348" cy="216" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="348" y="220" fill="#1e3a8a">10</text>
    <circle cx="408" cy="216" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="408" y="220" fill="#1e3a8a">5</text>
    <circle cx="468" cy="216" r="13.5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/><text x="468" y="220" fill="#1e3a8a">1</text>
  </g>
  <!-- Callout badge for Pascal rule -->
  <rect x="44" y="233" width="218" height="20" rx="5" fill="#ffe4e6" stroke="#fda4af" stroke-width="1"/>
  <text x="153" y="246.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.8" font-weight="700" fill="#9f1239">Pascal's Rule: ⁴C₁ + ⁴C₂ = ⁵C₂  (4 + 6 = 10)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Expansion with Minus Sign:** $(a - b)^n = \sum_{r=0}^{n} (-1)^r {}^nC_r a^{n-r} b^r$ (alternating signs $+, -, +, -, \dots$).
- **Standard Expansion $(1 + x)^n$:** $1 + {}^nC_1 x + {}^nC_2 x^2 + \dots + {}^nC_n x^n$.
- **Sum of Binomial Coefficients ($x = 1$ and $x = -1$):**
  - ${}^nC_0 + {}^nC_1 + {}^nC_2 + \dots + {}^nC_n = 2^n$.
  - ${}^nC_0 - {}^nC_1 + {}^nC_2 - \dots + (-1)^n {}^nC_n = 0$ ($n \ge 1$).
  - ${}^nC_0 + {}^nC_2 + {}^nC_4 + \dots = {}^nC_1 + {}^nC_3 + {}^nC_5 + \dots = 2^{n-1}$.
- **Sum/Difference of Conjugate Binomials:**
  - $(x + a)^n + (x - a)^n = 2\left({}^nC_0 x^n + {}^nC_2 x^{n-2} a^2 + \dots\right)$ (terms count: $\frac{n}{2}+1$ if even, $\frac{n+1}{2}$ if odd).
  - $(x + a)^n - (x - a)^n = 2\left({}^nC_1 x^{n-1}a + {}^nC_3 x^{n-3}a^3 + \dots\right)$ (terms count: $\frac{n}{2}$ if even, $\frac{n+1}{2}$ if odd).
- **$r$-th Term from the End** in $(x + a)^n$: equals $(n - r + 2)$-th term from the start $= {}^nC_{n - r + 1}\,x^{r - 1}\,a^{n - r + 1}$ (or simply swap $x$ and $a$ and take the $r$-th term from the start!).
- **Greatest Binomial Coefficient in $(1 + x)^n$:** ${}^nC_{n/2}$ (if $n$ even); ${}^nC_{(n-1)/2} = {}^nC_{(n+1)/2}$ (if $n$ odd).
- **Ratio of Consecutive Binomial Coefficients:** $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$.
- **Numerically Greatest Term in $(a + x)^n$:** Compute $m = \frac{(n + 1)|x|}{|a| + |x|}$.
  - If $m$ is NOT an integer, $T_{\lfloor m \rfloor + 1}$ is the unique greatest term.
  - If $m$ IS an integer, $T_m$ and $T_{m + 1}$ tie as numerically greatest terms.

#### Common Mistakes & Traps

- **Trap 1 — Confusing $T_r$ with $T_{r+1}$:** Asking for the "$5$th term" means $T_5 = T_{4+1}$, so **$r = 4$**, NOT $r = 5$!
- **Trap 2 — Dropping the negative sign inside $b^r$:** In $(2x - \frac{3}{x})^6$, $b = -\frac{3}{x}$, so $(-3)^r$ makes odd-$r$ terms negative!
- **Trap 3 — Assuming every expansion has a term independent of $x$:** When solving the exponent of $x$ equal to $0$, you **must** get an integer $r$ with $0 \le r \le n$. If $r = \frac{10}{3}$ (non-integer), **no constant term exists!**
- **Trap 4 — Confusing "greatest binomial coefficient" with "greatest term":** The coefficient in $(2 + 3x)^9$ includes $2^{9-r} \cdot 3^r$, not just ${}^9C_r$!
- **Trap 5 — Negative remainder in modular binomial questions:** $(28 - 1)^{999} \equiv (-1)^{999} = -1 \pmod{7}$. A remainder must be in $\{0, 1, \dots, d-1\}$, so add $7$: remainder is **$6$**, NOT $-1$!

#### AMUEEE Speed Shortcuts

- **Sum of All Coefficients Trick:** To find the sum of coefficients in ANY polynomial/binomial $(ax + by)^n$, simply plug **$x = y = 1$**! (For $(x + y)^n$, sum $= 2^n$; for $(3x - y)^{10}$, sum $= (3-1)^{10} = 2^{10} = 1024$.)
- **Term Independent of $x$ Shortcut for $\left(ax^p + \frac{b}{x^q}\right)^n$:** Set $r = \frac{np}{p + q}$ directly! If $r \notin \{0, 1, \dots, n\}$, there is **no** independent term.
- **Reverse Binomial Recognition:** When you see $\sum_{k=0}^{n} {}^nC_k A^{n-k} B^k$, collapse it immediately to **$(A + B)^n$**!
- **Remainder Shortcut:** Rewrite the base as $k \cdot d \pm 1$ (adjusting via powers first, e.g., $5^2 = 25 = 26 - 1$ for divisor $13$); then all terms except $(\pm 1)^m$ vanish modulo $d$!
- **$r$-th Term from the End:** Just **swap** the two terms $(x + a)^n \to (a + x)^n$ and compute the $r$-th term from the beginning!

### Solved Examples

#### Example 1 (Basic)
Expand $\left(2x - \frac{3}{x}\right)^4$ using the Binomial Theorem (and Pascal's Triangle Row $4$: `1, 4, 6, 4, 1`).

**Solution:**
Here $a = 2x$, $b = -\frac{3}{x}$, and $n = 4$:
$$\left(2x - \frac{3}{x}\right)^4 = 1(2x)^4 + 4(2x)^3\left(-\frac{3}{x}\right) + 6(2x)^2\left(-\frac{3}{x}\right)^2 + 4(2x)\left(-\frac{3}{x}\right)^3 + 1\left(-\frac{3}{x}\right)^4$$
$$= 16x^4 - 96x^2 + 216 - \frac{216}{x^2} + \frac{81}{x^4}.$$
Quick check at $x = 1$: $(2 - 3)^4 = 1$ and $16 - 96 + 216 - 216 + 81 = 1$.

#### Example 2 (Moderate)
Find the term independent of $x$ in the expansion of $\left(x^2 + \frac{1}{x}\right)^9$.

**Solution:**
General term:
$$T_{r+1} = {}^9C_r (x^2)^{9-r}\left(\frac{1}{x}\right)^r = {}^9C_r\,x^{18 - 3r}.$$
(Shortcut check: $r = \frac{np}{p+q} = \frac{9 \times 2}{2 + 1} = 6$.)
Setting $18 - 3r = 0 \implies r = 6 \in \{0, 1, \dots, 9\}$. Therefore, the constant term is $T_7$:
$$T_7 = {}^9C_6 = {}^9C_3 = \frac{9 \times 8 \times 7}{6} = 84.$$

#### Example 3 (Moderate)
Find the middle term(s) in the expansion of $\left(3 - \frac{x^3}{6}\right)^7$.

**Solution:**
Since $n = 7$ is **odd**, there are $8$ terms and **two middle terms**: $T_{\frac{7+1}{2}} = T_4$ ($r = 3$) and $T_{\frac{7+3}{2}} = T_5$ ($r = 4$).
- **4th term ($r = 3$):**
  $$T_4 = {}^7C_3 (3)^4 \left(-\frac{x^3}{6}\right)^3 = 35 \times 81 \times \left(-\frac{x^9}{216}\right) = -35 \times \frac{3}{8} x^9 = -\frac{105}{8}x^9.$$
- **5th term ($r = 4$):**
  $$T_5 = {}^7C_4 (3)^3 \left(-\frac{x^3}{6}\right)^4 = 35 \times 27 \times \frac{x^{12}}{1296} = 35 \times \frac{1}{48} x^{12} = \frac{35}{48}x^{12}.$$

#### Example 4 (Tricky)
(a) Using the Binomial Theorem, show that $9^{n+1} - 8n - 9$ is divisible by $64$ for all $n \in \mathbb{N}$.
(b) Find the remainder when $5^{99}$ is divided by $13$.

**Solution:**
- **(a)** Write $9^{n+1} = (1 + 8)^{n+1}$:
  $$(1 + 8)^{n+1} = 1 + {}^{n+1}C_1(8) + {}^{n+1}C_2(8^2) + {}^{n+1}C_3(8^3) + \dots + 8^{n+1}$$
  $$= 1 + 8n + 8 + 64\left({}^{n+1}C_2 + {}^{n+1}C_3\cdot 8 + \dots + 8^{n-1}\right).$$
  Subtracting $8n + 9$ gives $9^{n+1} - 8n - 9 = 64 \times (\text{integer})$, so it is divisible by $64$!
- **(b)** Notice $5^2 = 25 = 26 - 1$. Rewrite:
  $$5^{99} = 5 \cdot (5^2)^{49} = 5(26 - 1)^{49} = 5\left[26k + (-1)^{49}\right] = 130k - 5 = 13(10k - 1) + 8.$$
  Since $0 \le 8 < 13$, the remainder is **$8$**.

#### Example 5 (AMUEEE Entrance Level)
Find the numerically greatest term in the expansion of $(3 + 2x)^9$ when $x = \frac{1}{2}$.

**Solution:**
Factor out $3^9$: $(3 + 2x)^9 = 3^9\left(1 + \frac{2x}{3}\right)^9$. At $x = \frac{1}{2}$, put $y = \frac{2x}{3} = \frac{1}{3}$.
Compute the threshold index:
$$m = \frac{(n + 1)|y|}{1 + |y|} = \frac{10 \times \frac{1}{3}}{1 + \frac{1}{3}} = \frac{10}{4} = 2.5.$$
Since $m = 2.5$ is not an integer, the unique numerically greatest term corresponds to $r = \lfloor 2.5 \rfloor = 2$, i.e. **$T_3$**:
$$T_3 = {}^9C_2 \cdot 3^{9 - 2} \cdot \left(2 \cdot \frac{1}{2}\right)^2 = 36 \times 3^7 \times 1 = 36 \times 2187 = 78732.$$
(Sanity check: $T_2 = 9 \times 3^8 = 59049 < 78732$, and $T_4 = 84 \times 3^6 = 61236 < 78732$.)

### "Try These" (Topic 2.5 — 15 Questions)

1. **[AMUEEE 2015]** The two consecutive terms in the expansion of $(3 + 2x)^{74}$ whose coefficients are equal are
a) $30$th and $31$st terms
b) $31$st and $32$nd terms
c) $29$th and $30$th terms
d) None of these

2. **[AMUEEE 2019]** If the sum of the coefficients in the expansion of $(x + y)^n$ is $1024$, then the value of the greatest coefficient in the expansion is
a) $356$
b) $252$
c) $210$
d) $120$

3. **[AMUEEE 2021]** The term independent of $x$ in $\left[\sqrt{\frac{x}{3}} + \sqrt{\frac{3}{2x^2}}\right]^{10}$ is
a) ${}^{10}C_1$
b) $1$
c) $\frac{5}{12}$
d) There is no term independent of $x$

4. **[AMUEEE 2024]** In the expansion of $(x + a)^n$, the sum of even terms is $E$ and that of odd terms is $O$, then $OE$ is equal to
a) $\frac{1}{4}\{(x + a)^n + (x - a)^n\}$
b) $\frac{1}{4}\{(x + a)^{2n} + (x - a)^{2n}\}$
c) $\frac{1}{4}\{(x + a)^{2n} - (x - a)^{2n}\}$
d) $\frac{1}{4}\{(x + a)^n - (x - a)^n\}$

5. **[AMUEEE 2026]** The $r^{\text{th}}$ term from the end in the expansion of $(x + a)^n$ is
a) ${}^nC_{n-r}\,x^{r-1} \cdot a^{n-r+1}$
b) ${}^nC_r\,x^{r-2} \cdot a^{n-r+2}$
c) ${}^nC_{n-r+1}\,x^{r-1} \cdot a^{n-r+1}$
d) ${}^nC_{r-1}\,x^{n-r+1} \cdot a^{r-1}$

6. **[Practice Question]** The number of non-zero terms after simplification in $(x + a)^{10} + (x - a)^{10}$ is
a) $5$
b) $11$
c) $10$
d) $6$

7. **[Practice Question]** The sum of all entries in Row $n = 6$ of Pascal's Triangle is
a) $32$
b) $36$
c) $128$
d) $64$

8. **[Practice Question]** The middle term in the expansion of $\left(x + \frac{1}{x}\right)^8$ is
a) $70$
b) $56$
c) $84$
d) $70x$

9. **[Practice Question]** The coefficient of $x^3$ in the expansion of $(1 + 2x)^6$ is
a) $20$
b) $80$
c) $240$
d) $160$

10. **[Practice Question]** When $3^{40}$ is divided by $8$, the remainder is
a) $3$
b) $1$
c) $5$
d) $7$

11. **[Practice Question]** Using the Binomial Theorem, which number is strictly larger: $(1.01)^{1000000}$ or $10000$?
a) $(1.01)^{1000000}$
b) $10000$
c) Both are equal
d) Cannot be determined without a calculator

12. **[Practice Question]** The value of ${}^{12}C_0 + {}^{12}C_2 + {}^{12}C_4 + \dots + {}^{12}C_{12}$ is
a) $4096$
b) $2048$
c) $1024$
d) $512$

13. **[Practice Question]** The value of $\sum_{r=0}^{n} 3^r \cdot {}^nC_r$ is equal to
a) $2^n$
b) $4^n$
c) $3^n$
d) $3^{n+1} - 1$

14. **[Practice Question]** The greatest binomial coefficient in the expansion of $(1 + x)^9$ is
a) $84$
b) $120$
c) $126$
d) $252$

15. **[Practice Question]** Evaluating $(99)^4$ using the Binomial Theorem gives
a) $96059401$
b) $96049601$
c) $96059601$
d) $96069601$

#### Answer Key (Topic 2.5)

1. a
2. b
3. d
4. c
5. c
6. d
7. d
8. a
9. d
10. b
11. a
12. b
13. b
14. c
15. c

#### Step-by-Step Solutions (Topic 2.5)

1. **a:** Let the $r$-th and $(r+1)$-th terms have equal coefficients: ${}^{74}C_{r-1} 3^{75-r} 2^{r-1} = {}^{74}C_r 3^{74-r} 2^r$. Dividing gives $\frac{74 - r + 1}{r} \cdot \frac{2}{3} = 1 \implies 150 - 2r = 3r \implies 5r = 150 \implies r = 30$. Thus the $30$th and $31$st terms have equal coefficients.
2. **b:** Put $x = y = 1$: sum of coefficients $= 2^n = 1024 = 2^{10} \implies n = 10$. Since $n$ is even, the greatest binomial coefficient is ${}^{10}C_5 = \frac{10\times 9\times 8\times 7\times 6}{120} = 252$.
3. **d:** General term has $x$-power $\frac{10 - r}{2} - r = 5 - \frac{3r}{2}$. Setting $5 - \frac{3r}{2} = 0$ gives $r = \frac{10}{3}$, which is not an integer. Therefore, there is no term independent of $x$.
4. **c:** We have $(x + a)^n = O + E$ and $(x - a)^n = O - E$. Solving for $O$ and $E$ gives $O = \frac{1}{2}[(x+a)^n + (x-a)^n]$ and $E = \frac{1}{2}[(x+a)^n - (x-a)^n]$. Multiplying them yields $OE = \frac{1}{4}\{(x+a)^{2n} - (x-a)^{2n}\}$.
5. **c:** Swap $x$ and $a$ and take the $r$-th term from the beginning of $(a + x)^n$: $T_r = {}^nC_{r-1}\,a^{n-r+1}\,x^{r-1} = {}^nC_{n-r+1}\,x^{r-1}\,a^{n-r+1}$ (using ${}^nC_{r-1} = {}^nC_{n-r+1}$). Check at $r=1$: ${}^nC_n x^0 a^n = a^n$.
6. **d:** All odd-$r$ terms cancel out, leaving even-$r$ terms $r = 0, 2, 4, 6, 8, 10$. For even $n$, the count is $\frac{n}{2} + 1 = \frac{10}{2} + 1 = 6$ terms.
7. **d:** Row $n$ of Pascal's triangle consists of ${}^nC_0, {}^nC_1, \dots, {}^nC_n$, whose sum is $2^n$. For $n = 6$, sum $= 2^6 = 64$.
8. **a:** Since $n = 8$ is even, the unique middle term is $T_{\frac{8}{2}+1} = T_5$ ($r = 4$): ${}^8C_4 x^4 \left(\frac{1}{x}\right)^4 = {}^8C_4 = \frac{8\times 7\times 6\times 5}{24} = 70$.
9. **d:** $T_{r+1} = {}^6C_r (2x)^r$. Putting $r = 3$: coefficient $= {}^6C_3 \cdot 2^3 = 20 \times 8 = 160$.
10. **b:** $3^{40} = (3^2)^{20} = 9^{20} = (8 + 1)^{20}$. Every term in the binomial expansion except the last ($1^{20} = 1$) is divisible by $8$. Hence the remainder is $1$.
11. **a:** $(1.01)^{1000000} = (1 + 0.01)^{1000000} = 1 + 1000000(0.01) + \text{positive terms} = 1 + 10000 + \text{positive terms} > 10001 > 10000$.
12. **b:** The sum of all even-indexed binomial coefficients equals $2^{n-1}$. Here $n = 12$, so the sum is $2^{11} = 2048$.
13. **b:** Compare directly with $(1 + x)^n = \sum_{r=0}^{n} {}^nC_r x^r$. Setting $x = 3$ gives $(1 + 3)^n = 4^n$.
14. **c:** Since $n = 9$ is odd, the two middle coefficients ${}^9C_4$ and ${}^9C_5$ tie as greatest: ${}^9C_4 = \frac{9\times 8\times 7\times 6}{24} = 126$.
15. **c:** $(100 - 1)^4 = 10^8 - 4(10^6) + 6(10^4) - 4(10^2) + 1 = 100000000 - 4000000 + 60000 - 400 + 1 = 96059601$.

---

## Topic 2.6: Sequence and Series

#### Everyday Intuition

Imagine two savings plans starting on Day 1:
- **Plan A (Arithmetic Progression — AP):** You put ₹$10$ on Day 1, and **add ₹$10$ extra** every day: `10, 20, 30, 40, 50, ...`. It climbs like a **steady straight staircase** with equal steps!
- **Plan B (Geometric Progression — GP):** You put ₹$1$ on Day 1, and **double your deposit** every day: `1, 2, 4, 8, 16, 32, ...`. At first it looks tiny — by Day 20, Plan A adds ₹$200$, while Plan B explodes to over **₹$5$ lakh** on that single day!

A **sequence** is just an ordered list of numbers ($a_1, a_2, a_3, \dots$); a **series** is what you get when you **add** them together ($a_1 + a_2 + a_3 + \dots$). And comparing the "middle value" of two positive numbers under addition (**AM**) versus multiplication (**GM**) reveals one of the most powerful inequalities in all of mathematics: **$\text{AM} \ge \text{GM}$** — turning tricky optimization problems into 5-second mental calculations!

#### Step-by-Step Concept Mechanism

**A. Arithmetic Progression (AP)**
- **Pattern:** $a,\; a + d,\; a + 2d,\; \dots$ (constant **common difference** $d = a_n - a_{n-1}$).
- **General ($n$-th) Term:** $a_n = a + (n - 1)d$. (Notice $a_n$ is always **linear** in $n$, and coefficient of $n$ is $d$!)
- **Sum of First $n$ Terms:** $S_n = \frac{n}{2}[2a + (n - 1)d] = \frac{n}{2}(a + l)$, where $l = a_n$. (Notice $S_n$ is always a **quadratic** in $n$ with **zero constant term**: $S_n = An^2 + Bn \implies d = 2A$!)
- **Arithmetic Mean (AM):** Between $a$ and $b$, the single AM is $A = \frac{a + b}{2}$. Inserting $n$ AMs ($A_1, \dots, A_n$) gives common difference $d = \frac{b - a}{n + 1}$, and their sum is always $n \cdot \frac{a + b}{2}$.

**B. Geometric Progression (GP)**
- **Pattern:** $a,\; ar,\; ar^2,\; \dots$ ($a \neq 0$, constant **common ratio** $r = \frac{a_n}{a_{n-1}}$).
- **General ($n$-th) Term:** $a_n = a\,r^{n - 1}$.
- **Sum of First $n$ Terms:**
  $$S_n = \begin{cases} na, & r = 1, \\ \dfrac{a(r^n - 1)}{r - 1} = \dfrac{a(1 - r^n)}{1 - r}, & r \neq 1. \end{cases}$$
- **Sum of Infinite GP ($|r| < 1$):** As $n \to \infty$, $r^n \to 0$, so $S_\infty = \frac{a}{1 - r}$.
- **Geometric Mean (GM):** Between two positive numbers $a, b > 0$, the GM is $G = \sqrt{ab}$. Inserting $n$ positive GMs ($G_1, \dots, G_n$) gives $r = \left(\frac{b}{a}\right)^{\frac{1}{n + 1}}$, and their product is $(\sqrt{ab})^n$.

**C. Relation Between AM and GM**
For any two positive real numbers $a, b > 0$:
$$\text{AM} - \text{GM} = \frac{a + b}{2} - \sqrt{ab} = \frac{(\sqrt{a} - \sqrt{b})^2}{2} \ge 0 \implies \mathbf{\frac{a + b}{2} \ge \sqrt{ab}}.$$
Equality holds **if and only if** $a = b$. For $n$ positive numbers $a_1, \dots, a_n > 0$:
$$\frac{a_1 + a_2 + \dots + a_n}{n} \ge (a_1 a_2 \cdot s a_n)^{1/n} \qquad (\text{equality iff } a_1 = a_2 = \dots = a_n).$$

**D. Special Series Sums ($n \in \mathbb{N}$)**
- $\sum_{k=1}^{n} k = 1 + 2 + 3 + \dots + n = \dfrac{n(n + 1)}{2}$
- $\sum_{k=1}^{n} k^2 = 1^2 + 2^2 + 3^2 + \dots + n^2 = \dfrac{n(n + 1)(2n + 1)}{6}$
- $\sum_{k=1}^{n} k^3 = 1^3 + 2^3 + 3^3 + \dots + n^3 = \left[\dfrac{n(n + 1)}{2}\right]^2 = \left(\sum_{k=1}^{n} k\right)^2$

*To sum any polynomial-term series:* write its general term $T_k$, expand into powers of $k$, and apply $\sum k^3, \sum k^2, \sum k, \sum 1 (= n)$ term by term!

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 245" width="100%" height="245" role="img" aria-label="Comparison of AP linear staircase and GP exponential growth bars">
  <defs>
    <marker id="u02t6-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="672" height="237" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <!-- Left Panel: AP Staircase -->
  <rect x="20" y="20" width="310" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="175" y="43" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#1e3a8a">AP Linear Staircase (a = 2, d = 2)</text>
  <!-- Axes -->
  <line x1="56" y1="190" x2="306" y2="190" stroke="#334155" stroke-width="1.6" marker-end="url(#u02t6-axis)"/>
  <line x1="56" y1="190" x2="56" y2="58" stroke="#334155" stroke-width="1.6" marker-end="url(#u02t6-axis)"/>
  <!-- Bars: heights 2,4,6,8,10 scaled *11 => 22,44,66,88,110 -->
  <rect x="74" y="168" width="30" height="22" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/>
  <rect x="118" y="146" width="30" height="44" rx="3" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.2"/>
  <rect x="162" y="124" width="30" height="66" rx="3" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.2"/>
  <rect x="206" y="102" width="30" height="88" rx="3" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.2"/>
  <rect x="250" y="80" width="30" height="110" rx="3" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.2"/>
  <!-- Straight dashed slope line -->
  <line x1="89" y1="168" x2="265" y2="80" stroke="#b45309" stroke-width="2" stroke-dasharray="5,4"/>
  <!-- Value labels -->
  <g font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#1e3a8a" text-anchor="middle">
    <text x="89" y="162">2</text><text x="133" y="140">4</text><text x="177" y="118">6</text><text x="221" y="96">8</text><text x="265" y="74">10</text>
  </g>
  <g font-family="system-ui, sans-serif" font-size="9.5" fill="#475569" text-anchor="middle">
    <text x="89" y="204">n=1</text><text x="133" y="204">n=2</text><text x="177" y="204">n=3</text><text x="221" y="204">n=4</text><text x="265" y="204">n=5</text>
  </g>
  <text x="148" y="96" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#b45309">constant +d = +2</text>

  <!-- Right Panel: GP Exponential Bars -->
  <rect x="350" y="20" width="310" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="505" y="43" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#065f46">GP Exponential Climb (a = 1, r = 2)</text>
  <!-- Axes -->
  <line x1="386" y1="190" x2="636" y2="190" stroke="#334155" stroke-width="1.6" marker-end="url(#u02t6-axis)"/>
  <line x1="386" y1="190" x2="386" y2="58" stroke="#334155" stroke-width="1.6" marker-end="url(#u02t6-axis)"/>
  <!-- Bars: heights 1,2,4,8,16 scaled *7.5 => 7.5,15,30,60,120 -->
  <rect x="404" y="182" width="30" height="8" rx="2" fill="#a7f3d0" stroke="#047857" stroke-width="1.2"/>
  <rect x="448" y="175" width="30" height="15" rx="2" fill="#6ee7b7" stroke="#047857" stroke-width="1.2"/>
  <rect x="492" y="160" width="30" height="30" rx="3" fill="#34d399" stroke="#047857" stroke-width="1.2"/>
  <rect x="536" y="130" width="30" height="60" rx="3" fill="#10b981" stroke="#065f46" stroke-width="1.2"/>
  <rect x="580" y="70" width="30" height="120" rx="3" fill="#047857" stroke="#064e3b" stroke-width="1.2"/>
  <!-- Exponential dashed curve -->
  <path d="M 419 182 Q 520 170 595 70" fill="none" stroke="#be123c" stroke-width="2" stroke-dasharray="5,4"/>
  <!-- Value labels -->
  <g font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#065f46" text-anchor="middle">
    <text x="419" y="176">1</text><text x="463" y="169">2</text><text x="507" y="154">4</text><text x="551" y="124">8</text><text x="595" y="65">16</text>
  </g>
  <g font-family="system-ui, sans-serif" font-size="9.5" fill="#475569" text-anchor="middle">
    <text x="419" y="204">n=1</text><text x="463" y="204">n=2</text><text x="507" y="204">n=3</text><text x="551" y="204">n=4</text><text x="595" y="204">n=5</text>
  </g>
  <text x="478" y="96" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#be123c">constant ×r = ×2</text>
  <text x="478" y="110" font-family="system-ui, sans-serif" font-size="9.5" fill="#9f1239">(doubles each step!)</text>
</svg>

#### Formulas, Symbols & Conditions

- **Symmetric Term Selection (huge time-saver!):**
  - 3 terms in AP: $a - d,\; a,\; a + d$. 4 terms in AP: $a - 3d,\; a - d,\; a + d,\; a + 3d$.
  - 3 terms in GP: $\frac{a}{r},\; a,\; ar$. 4 terms in GP: $\frac{a}{r^3},\; \frac{a}{r},\; ar,\; ar^3$.
- **AP Properties:**
  - $a, b, c$ in AP $\iff 2b = a + c$.
  - $a_n = S_n - S_{n - 1}$ ($n \ge 2$) and $a_1 = S_1$.
  - Equidistant pairs from ends have constant sum: $a_1 + a_n = a_2 + a_{n-1} = \dots$.
- **GP Properties:**
  - $a, b, c$ in GP $\iff b^2 = ac$.
  - Equidistant pairs from ends have constant product: $a_1 a_n = a_2 a_{n-1} = \dots$.
  - If $a_1, a_2, \dots > 0$ are in GP, then $\log a_1, \log a_2, \dots$ are in **AP**.
- **AM, GM & HM Hierarchy ($a, b > 0$):**
  - $A = \frac{a + b}{2}$, $G = \sqrt{ab}$, $H = \frac{2ab}{a + b}$.
  - $A \ge G \ge H$ and **$G^2 = AH$**.
- **Condition for AM–GM:** Every variable **must be strictly positive ($> 0$)**! (For negative $x$, $x + \frac{1}{x} \le -2$, NOT $\ge 2$.)
- **Condition for $S_\infty = \frac{a}{1 - r}$:** Requires **$|r| < 1$** (i.e. $-1 < r < 1$).

#### Common Mistakes & Traps

- **Trap 1 — Applying AM–GM to negative numbers:** Writing $x + \frac{1}{x} \ge 2$ for *all* real $x$ is wrong! It holds only for $x > 0$ (for $x < 0$, the maximum is $-2$).
- **Trap 2 — Using $S_\infty = \frac{a}{1 - r}$ when $|r| \ge 1$:** For $1 + 2 + 4 + \dots$, plugging $r = 2$ gives $-1$ — total nonsense because the series diverges!
- **Trap 3 — Misreading the $r$-th term formula in GP vs AP:** AP adds $(n-1)d$; GP raises $r$ to $(n-1)$, NOT $n$! Check $n = 1$: $a_1 = a r^0 = a$.
- **Trap 4 — Forgetting the factor of $2$ in bouncing-ball distance:** After the first drop $h$, each rebound goes **up AND down** ($2rh + 2r^2h + \dots$), so total distance $= h + \frac{2rh}{1 - r} = h\frac{1+r}{1-r}$.
- **Trap 5 — Assuming $S_n = An^2 + Bn + C$ ($C \neq 0$) is an AP for all $n$:** If $C \neq 0$, then $a_2, a_3, a_4, \dots$ are in AP, while $a_1 = A + B + C$ breaks the pattern!

#### AMUEEE Speed Shortcuts

- **Ratio of Sums $\iff$ Ratio of Terms (AP):** If $\frac{S_p}{S_q}$ is given as a function of $p$ and $q$, immediately replace **$p \to 2p - 1$** and **$q \to 2q - 1$** to get $\frac{a_p}{a_q}$! (Example: $S_p : S_q = p^2 : q^2 \implies a_p : a_q = (2p - 1) : (2q - 1)$ in 2 seconds!)
- **Instant $a_n$ from Quadratic $S_n = An^2 + Bn$:** $a_n = 2An + (B - A)$ and $d = 2A$! (Example: $S_n = 3n^2 + 5n \implies d = 6$, $a_n = 6n + 2$.)
- **Reciprocal AP Term Shortcut:** If $a_m = \frac{1}{n}$ and $a_n = \frac{1}{m}$ ($m \neq n$), then **always** $a = d = \frac{1}{mn}$, $a_{mn} = 1$, and $S_{mn} = \frac{mn + 1}{2}$!
- **Exponential AM–GM:** For $k^x + k^{c - x}$ ($k > 0$), minimum is always $2\sqrt{k^c} = 2k^{c/2}$ (attained at $x = c/2$). Example: $\min(9^x + 9^{1-x}) = 2(9^{1/2}) = 6$!
- **Special Sum Ratio Check:** Notice $\sum k^3 = \left(\sum k\right)^2$. Also test $n = 1, 2$ in option choices for any compound series sum question!

### Solved Examples

#### Example 1 (Basic)
Find the sum of all integers between $100$ and $300$ that are divisible by $7$.

**Solution:**
First multiple of $7$ above $100$: $105 = 7 \times 15$.
Last multiple of $7$ below $300$: $294 = 7 \times 42$.
This forms an AP with $a = 105$, $d = 7$, $l = 294$.
Number of terms: $n = \frac{294 - 105}{7} + 1 = \frac{189}{7} + 1 = 27 + 1 = 28$.
Sum:
$$S_{28} = \frac{28}{2}(105 + 294) = 14 \times 399 = 5586.$$

#### Example 2 (Moderate)
(a) Insert $5$ Arithmetic Means between $8$ and $26$.
(b) Insert $3$ positive Geometric Means between $1$ and $256$.

**Solution:**
- **(a)** With $a = 8$, $b = 26$, $n = 5$: $d = \frac{26 - 8}{5 + 1} = \frac{18}{6} = 3$.
  The $5$ AMs are: $11,\; 14,\; 17,\; 20,\; 23$. (Sum check: $5 \times \frac{8+26}{2} = 85$.)
- **(b)** With $a = 1$, $b = 256$, $n = 3$: $r = \left(\frac{256}{1}\right)^{\frac{1}{3+1}} = 256^{1/4} = 4$ (positive root).
  The $3$ positive GMs are: $4,\; 16,\; 64$. (Product check: $(\sqrt{256})^3 = 16^3 = 4096 = 4 \times 16 \times 64$.)

#### Example 3 (Moderate)
(a) Find the sum of the first $6$ terms of the GP $3, 6, 12, \dots$.
(b) Express the recurring decimal $0.3\overline{5} = 0.3555\dots$ as a rational fraction using an infinite GP.

**Solution:**
- **(a)** Here $a = 3$, $r = 2$, $n = 6$:
  $$S_6 = \frac{3(2^6 - 1)}{2 - 1} = 3(64 - 1) = 3 \times 63 = 189.$$
- **(b)** Split the non-repeating and repeating parts:
  $$0.3\overline{5} = 0.3 + (0.05 + 0.005 + 0.0005 + \dots).$$
  Inside the bracket is an infinite GP with $a = \frac{5}{100}$ and $r = \frac{1}{10}$ ($|r| < 1$):
  $$S_\infty = \frac{5/100}{1 - 1/10} = \frac{5/100}{9/10} = \frac{5}{90} = \frac{1}{18}.$$
  Therefore $0.3\overline{5} = \frac{3}{10} + \frac{5}{90} = \frac{27 + 5}{90} = \frac{32}{90} = \frac{16}{45}$.

#### Example 4 (Tricky)
(a) Find the minimum value of $4^x + 4^{1 - x}$ for $x \in \mathbb{R}$.
(b) Prove that for all positive real numbers $a, b, c$, $(a + b)(b + c)(c + a) \ge 8abc$.

**Solution:**
- **(a)** Since $4^x > 0$ and $4^{1 - x} > 0$ for every $x \in \mathbb{R}$, apply AM–GM:
  $$\frac{4^x + 4^{1 - x}}{2} \ge \sqrt{4^x \cdot 4^{1 - x}} = \sqrt{4^1} = 2 \implies 4^x + 4^{1 - x} \ge 4.$$
  Equality holds when $4^x = 4^{1-x} \implies x = \frac{1}{2}$ (giving $2 + 2 = 4$). Minimum value is **$4$**.
- **(b)** Apply AM–GM to each pair (all positive):
  $a + b \ge 2\sqrt{ab}$, $\;b + c \ge 2\sqrt{bc}$, $\;c + a \ge 2\sqrt{ca}$.
  Multiplying all three positive inequalities together:
  $$(a + b)(b + c)(c + a) \ge 8\sqrt{a^2 b^2 c^2} = 8abc.$$
  Equality holds iff $a = b = c$.

#### Example 5 (AMUEEE Entrance Level)
Find the sum of the first $n$ terms of the series:
(a) $3\cdot 8 + 6\cdot 11 + 9\cdot 14 + \dots$
(b) $1\cdot 2^2 + 2\cdot 3^2 + 3\cdot 4^2 + \dots$

**Solution:**
- **(a)** General $k$-th term: first factor $3k$, second factor $3k + 5$, so $T_k = 3k(3k + 5) = 9k^2 + 15k$.
  $$S_n = 9\sum_{k=1}^{n} k^2 + 15\sum_{k=1}^{n} k = 9 \cdot \frac{n(n+1)(2n+1)}{6} + 15 \cdot \frac{n(n+1)}{2}$$
  $$= \frac{3n(n+1)}{2}\left[(2n + 1) + 5\right] = \frac{3n(n+1)(2n+6)}{2} = 3n(n + 1)(n + 3).$$
  (Check $n = 1$: $3(1)(2)(4) = 24 = 3\cdot 8$. Check $n = 2$: $3(2)(3)(5) = 90 = 24 + 66$.)
- **(b)** General $k$-th term: $T_k = k(k + 1)^2 = k^3 + 2k^2 + k$.
  $$S_n = \frac{n^2(n+1)^2}{4} + 2\cdot\frac{n(n+1)(2n+1)}{6} + \frac{n(n+1)}{2}$$
  $$= \frac{n(n+1)}{12}\left[3n(n+1) + 4(2n+1) + 6\right] = \frac{n(n+1)}{12}\left(3n^2 + 11n + 10\right)$$
  $$= \frac{n(n+1)(n+2)(3n+5)}{12}.$$
  (Check $n = 1$: $\frac{1\cdot 2\cdot 3\cdot 8}{12} = 4 = 1\cdot 2^2$. Check $n = 2$: $\frac{2\cdot 3\cdot 4\cdot 11}{12} = 22 = 4 + 18$.)

### "Try These" (Topic 2.6 — 15 Questions)

1. **[AMUEEE 2016]** The minimum value of $9^x + 9^{1 - x}$, $x \in \mathbb{R}$, is
a) $2$
b) $3$
c) $6$
d) $9$

2. **[AMUEEE 2016]** The sum of $n$ terms of the series $1^2 + (1^2 + 2^2) + (1^2 + 2^2 + 3^2) + \dots$ is
a) $\frac{n(n + 1)(n + 2)}{12}$
b) $\frac{n(n + 1)(n + 2)^2}{12}$
c) $\frac{n^2(n + 1)(n + 2)}{12}$
d) $\frac{n(n + 1)^2(n + 2)}{12}$

3. **[AMUEEE 2017]** If the sum of $n$ terms of an AP is $nR + \frac{1}{2}n(n - 1)T$, where $R$ and $T$ are constants, then the common difference is
a) $R$
b) $T$
c) $R - T$
d) $T - R$

4. **[AMUEEE 2023]** If $\frac{a^n + b^n}{a^{n - 1} + b^{n - 1}}$ is the GM between two distinct positive numbers $a$ and $b$, then the value of $n$ is
a) $\frac{1}{5}$
b) $\frac{1}{4}$
c) $\frac{1}{3}$
d) $\frac{1}{2}$

5. **[AMUEEE 2026]** Let $X$ be the set consisting of the first $2018$ terms of the AP $1, 6, 11, \dots$ and $Y$ be the set consisting of the first $2018$ terms of the AP $9, 16, 23, \dots$. Then the number of elements in $X \cup Y$ is
a) $3478$
b) $3748$
c) $4384$
d) $3847$

6. **[Practice Question]** If the sum of the first $n$ terms of an AP is $S_n = 3n^2 + 5n$, then its $10$th term is
a) $62$
b) $60$
c) $58$
d) $65$

7. **[Practice Question]** Three numbers are in AP with sum $21$ and product $231$. The numbers are
a) $3, 7, 11$
b) $2, 7, 12$
c) $4, 7, 10$
d) $1, 7, 13$

8. **[Practice Question]** In a GP, the $3$rd term is $24$ and the $6$th term is $192$. The $10$th term is
a) $1536$
b) $2048$
c) $6144$
d) $3072$

9. **[Practice Question]** A ball is dropped from a height of $12\text{ m}$ and rebounds each time to $\frac{2}{3}$ of its previous height. The total distance travelled before coming to rest is
a) $60\text{ m}$
b) $48\text{ m}$
c) $36\text{ m}$
d) $72\text{ m}$

10. **[Practice Question]** If $4$ Arithmetic Means are inserted between $5$ and $25$, the sum of these $4$ AMs is
a) $45$
b) $55$
c) $60$
d) $75$

11. **[Practice Question]** For any positive real number $x > 0$, the minimum value of $x + \frac{16}{x}$ is
a) $4$
b) $16$
c) $8$
d) $2$

12. **[Practice Question]** The value of $1^2 + 2^2 + 3^2 + \dots + 10^2$ is
a) $355$
b) $415$
c) $385$
d) $3025$

13. **[Practice Question]** The value of $1^3 + 2^3 + 3^3 + \dots + 10^3$ is
a) $385$
b) $3025$
c) $2025$
d) $1225$

14. **[Practice Question]** If the AM and GM of two positive numbers are $10$ and $8$ respectively, then the quadratic equation whose roots are those two numbers is
a) $x^2 - 10x + 64 = 0$
b) $x^2 + 20x + 64 = 0$
c) $x^2 - 20x + 8 = 0$
d) $x^2 - 20x + 64 = 0$

15. **[Practice Question]** The sum to $n$ terms of the series $5 + 55 + 555 + \dots$ is
a) $\frac{5}{9}(10^n - 1) - 5n$
b) $\frac{50}{81}(10^n - 1) - \frac{5n}{9}$
c) $\frac{50}{81}(10^n - 1) + \frac{5n}{9}$
d) $\frac{5}{81}(10^n - 1) - \frac{5n}{9}$

#### Answer Key (Topic 2.6)

1. c
2. d
3. b
4. d
5. b
6. a
7. a
8. d
9. a
10. c
11. c
12. c
13. b
14. d
15. b

#### Step-by-Step Solutions (Topic 2.6)

1. **c:** Both $9^x$ and $9^{1 - x}$ are positive for all $x \in \mathbb{R}$. By AM–GM, $9^x + 9^{1 - x} \ge 2\sqrt{9^x \cdot 9^{1 - x}} = 2\sqrt{9} = 6$, attained at $x = \frac{1}{2}$.
2. **d:** Quick check: at $n = 1$, $S_1 = 1$; at $n = 2$, $S_2 = 1 + 5 = 6$. In option (d): $S_1 = \frac{1\cdot 4\cdot 3}{12} = 1$, $S_2 = \frac{2\cdot 9\cdot 4}{12} = 6$. Rigorous derivation: $T_k = \frac{k(k+1)(2k+1)}{6} = \frac{1}{6}(2k^3 + 3k^2 + k)$, summing to $\frac{n(n+1)^2(n+2)}{12}$.
3. **b:** Compare directly with $S_n = na + \frac{1}{2}n(n - 1)d$ (or compute $S_1 = R = a_1$, $S_2 = 2R + T \implies a_2 = R + T \implies d = a_2 - a_1 = T$).
4. **d:** Test $n = \frac{1}{2}$: $\frac{a^{1/2} + b^{1/2}}{a^{-1/2} + b^{-1/2}} = \frac{a^{1/2} + b^{1/2}}{(b^{1/2} + a^{1/2})/(a^{1/2}b^{1/2})} = \sqrt{ab} = \text{GM}$. Algebraically, cross-multiplying yields $(a^{n-1/2} - b^{n-1/2})(a^{1/2} - b^{1/2}) = 0 \implies n = \frac{1}{2}$.
5. **b:** Last term of $X$: $1 + 2017(5) = 10086$; last term of $Y$: $9 + 2017(7) = 14128$. First common term is $16$. Common terms form an AP with step $\operatorname{lcm}(5, 7) = 35$: $16 + 35k \le 10086 \implies 35k \le 10070 \implies k \le 287.7$, so $k \in \{0, 1, \dots, 287\}$, giving $|X \cap Y| = 288$. Thus $|X \cup Y| = 2018 + 2018 - 288 = 3748$.
6. **a:** $a_{10} = S_{10} - S_9 = [3(100) + 50] - [3(81) + 45] = 350 - 288 = 62$. (Shortcut: $a_n = 2An + (B - A) = 6n + 2 \implies a_{10} = 62$.)
7. **a:** Take terms as $a - d, a, a + d$. Sum $= 3a = 21 \implies a = 7$. Product $= 7(49 - d^2) = 231 \implies 49 - d^2 = 33 \implies d^2 = 16 \implies d = \pm 4$. Thus the numbers are $3, 7, 11$.
8. **d:** $\frac{a_6}{a_3} = r^3 = \frac{192}{24} = 8 \implies r = 2$. Then $a_3 = ar^2 = 4a = 24 \implies a = 6$. Therefore $a_{10} = 6 \cdot 2^9 = 6 \times 512 = 3072$.
9. **a:** Total distance $= h + 2\left(rh + r^2h + \dots\right) = h + \frac{2rh}{1 - r} = 12 + \frac{2(8)}{1 - 2/3} = 12 + \frac{16}{1/3} = 12 + 48 = 60\text{ m}$.
10. **c:** The sum of $n$ AMs inserted between $a$ and $b$ is always $n \times \frac{a + b}{2} = 4 \times \frac{5 + 25}{2} = 4 \times 15 = 60$.
11. **c:** By AM–GM (valid since $x > 0$ and $\frac{16}{x} > 0$), $\frac{x + 16/x}{2} \ge \sqrt{x \cdot \frac{16}{x}} = 4 \implies x + \frac{16}{x} \ge 8$. Equality occurs at $x = 4$.
12. **c:** $\sum_{k=1}^{10} k^2 = \frac{10(11)(21)}{6} = 5 \times 11 \times 7 = 385$.
13. **b:** $\sum_{k=1}^{10} k^3 = \left[\frac{10(11)}{2}\right]^2 = 55^2 = 3025$.
14. **d:** $\frac{a+b}{2} = 10 \implies a + b = 20$. $\sqrt{ab} = 8 \implies ab = 64$. Quadratic equation: $x^2 - (a+b)x + ab = 0 \implies x^2 - 20x + 64 = 0$ (roots are $16$ and $4$).
15. **b:** Factor out $\frac{5}{9}$: $\frac{5}{9}(9 + 99 + 999 + \dots) = \frac{5}{9}[(10 - 1) + (10^2 - 1) + \dots + (10^n - 1)] = \frac{5}{9}\left[\frac{10(10^n - 1)}{9} - n\right] = \frac{50}{81}(10^n - 1) - \frac{5n}{9}$. Check $n = 1$: $\frac{50}{9} - \frac{5}{9} = 5$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

This mixed test blends **20 genuine AMUEEE PYQs (2015–2025)** with **20 fresh practice questions** covering all six topics of Unit 02, with zero overlap against any Topic "Try These" item above. Aim to finish all 40 questions in **45 minutes**.

1. **[AMUEEE 2015]** The number of ways in which $52$ cards can be divided into $4$ sets, three of them having $17$ cards each and the fourth one having just one card, is
a) $\frac{52!}{(17!)^3}$
b) $\frac{52!}{(17!)^3\,3!}$
c) $\frac{51!}{(17!)^3}$
d) $\frac{51!}{(17!)^3\,3!}$

2. **[AMUEEE 2018]** The coefficient of $x^{53}$ in the expansion $\sum_{m=0}^{100} {}^{100}C_m (x - 3)^{100 - m} \cdot 2^m$ is
a) ${}^{100}C_{47}$
b) ${}^{100}C_{53}$
c) $-{}^{100}C_{53}$
d) $-{}^{100}C_{100}$

3. **[AMUEEE 2018]** The equation $|x| + \left|\frac{x}{x - 1}\right| = \frac{x^2}{|x - 1|}$ will always be true for $x$ belonging to
a) $[0, 1)$
b) $\{0\} \cup (1, \infty)$
c) $(-1, 1)$
d) $(-\infty, \infty)$

4. **[AMUEEE 2019]** If $\omega$ is a non-real complex cube root of unity, then the value of $\frac{p + q\omega + r\omega^2}{r + p\omega + q\omega^2} + \frac{p + q\omega + r\omega^2}{q + r\omega + p\omega^2}$ ($p, q, r \in \mathbb{R}$, not all equal) is equal to
a) $0$
b) $1$
c) $-1$
d) $2$

5. **[AMUEEE 2020]** Every term of a GP is positive and also every term is the sum of the two preceding terms. Then the common ratio of the GP is
a) $\frac{1 - \sqrt{5}}{2}$
b) $\frac{\sqrt{5} + 1}{2}$
c) $\frac{\sqrt{5} - 1}{2}$
d) $1$

6. **[AMUEEE 2021]** If $\alpha, \beta \in \mathbb{C}$ are the distinct roots of the equation $x^2 - x + 1 = 0$, then $\alpha^{101} + \beta^{107}$ is equal to
a) $1$
b) $2$
c) $-1$
d) $0$

7. **[AMUEEE 2022]** Six boys and six girls sit along a line alternately in $x$ ways, and along a circle (again alternately) in $y$ ways; then
a) $x = y$
b) $y = 12x$
c) $x = 10y$
d) $x = 12y$

8. **[AMUEEE 2023]** If the sum of the first $16$ terms of the series $\left(\frac{3}{4}\right)^3 + \left(\frac{3}{2}\right)^3 + \left(\frac{9}{4}\right)^3 + 3^3 + \left(\frac{15}{4}\right)^3 + \dots$ is equal to $289\,\alpha$, then $\alpha$ is equal to
a) $9$
b) $27$
c) $54$
d) $108$

9. **[AMUEEE 2023]** If $\sum_{r=0}^{25} \left\{{}^{50}C_r \cdot {}^{50 - r}C_{25 - r}\right\} = K({}^{50}C_{25})$, then $K$ is equal to
a) $2^{25} - 1$
b) $25^2$
c) $2^{25}$
d) $2^{24}$

10. **[AMUEEE 2023]** If ${}^{20}C_r = {}^{20}C_{r - 10}$, then ${}^{18}C_r$ is equal to
a) $4896$
b) $1632$
c) $2416$
d) $816$

11. **[AMUEEE 2023]** The ratio of the sums of $p$ and $q$ terms of an AP is $p^2 : q^2$. Then the ratio of the $p^{\text{th}}$ and $q^{\text{th}}$ terms is
a) $(2p - 1) : (2q - 1)$
b) $(2p + 1) : (2q + 1)$
c) $(p + 1) : (q + 1)$
d) $(p - 1) : (q - 1)$

12. **[AMUEEE 2024]** If ${}^9P_5 + 5\,{}^9P_4 = {}^{10}P_r$, then $r$ is equal to
a) $5$
b) $6$
c) $7$
d) $9$

13. **[AMUEEE 2024]** For the equation $4x^2 + px + 4 = 0$, $p > 0$, if one of the roots is the square of the other, then $p$ is equal to
a) $\frac{1}{4}$
b) $1$
c) $4$
d) $\frac{1}{2}$

14. **[AMUEEE 2024]** Let $Z_1$ and $Z_2$ be non-zero complex numbers such that $\left|\frac{Z_1 - iZ_2}{Z_1 + iZ_2}\right| = 1$. Then $\frac{Z_1}{Z_2}$ is
a) purely imaginary
b) real
c) of unit modulus
d) $2 + 3i$

15. **[AMUEEE 2024]** If $w$ is a non-real complex cube root of unity, then the value of $\sin\left\{(w^{2020} + w^{2021})\pi - \frac{\pi}{4}\right\}$ is
a) $\frac{1}{\sqrt{2}}$
b) $-\frac{1}{\sqrt{2}}$
c) $\frac{\sqrt{3}}{2}$
d) $-\frac{\sqrt{3}}{2}$

16. **[AMUEEE 2025]** If $27^{999}$ is divided by $7$, then the remainder is
a) $1$
b) $6$
c) $3$
d) $2$

17. **[AMUEEE 2025]** Let $A = \{1, 2, 3, \dots, 50\}$. The number of non-empty subsets $S$ of $A$ such that the product of elements in $S$ is even is
a) $2^{25} + 1$
b) $2^{25} - 1$
c) $2^{50} - 1$
d) $2^{25}(2^{25} - 1)$

18. **[AMUEEE 2025]** Let $\alpha$ and $\beta$ be the roots of $x^2 - 8x - 2 = 0$. If $a_n = \alpha^n - \beta^n$ for $n \ge 1$, then the value of $\frac{a_8 - 2a_6}{2a_7}$ is
a) $4$
b) $-4$
c) $8$
d) $2$

19. **[AMUEEE 2025]** If the coefficient of $x^7$ in $\left(\alpha x^2 + \frac{1}{\beta x}\right)^{11}$ equals the coefficient of $x^{-7}$ in $\left(\alpha x - \frac{1}{\beta x^2}\right)^{11}$ ($\alpha, \beta \neq 0$), then $\alpha$ and $\beta$ satisfy
a) $\alpha = \beta$
b) $\alpha\beta = 1$
c) $\alpha + \beta = 1$
d) $\alpha - \beta = 1$

20. **[AMUEEE 2025]** Let $a_1, a_2, \dots, a_{10}$ be in GP. If $\frac{a_3}{a_1} = 49$, then $\frac{a_7}{a_5}$ equals
a) $7$
b) $7^2$
c) $2(7^2)$
d) $7^3$

21. **[Practice Question]** For all $n \in \mathbb{N}$, the expression $10^n + 3 \cdot 4^{n + 2} + 5$ is divisible by
a) $6$
b) $18$
c) $12$
d) $9$

22. **[Practice Question]** The smallest positive integer $n_0$ such that $3^n > n^3$ holds for all integers $n \ge n_0$ is
a) $4$
b) $3$
c) $2$
d) $5$

23. **[Practice Question]** In proving $P(n): 1 + 2 + 2^2 + \dots + 2^{n - 1} = 2^n - 1$ for all $n \in \mathbb{N}$ by PMI, what term must be added to both sides of $P(k)$ to obtain $P(k + 1)$?
a) $2^{k - 1}$
b) $2^k - 1$
c) $2^{k + 1}$
d) $2^k$

24. **[Practice Question]** The polar form of the complex number $z = -2 + 2i$ (using principal argument) is
a) $2\sqrt{2}\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right)$
b) $2\sqrt{2}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$
c) $2\left(\cos\frac{3\pi}{4} + i\sin\frac{3\pi}{4}\right)$
d) $2\sqrt{2}\left(\cos\frac{3\pi}{4} - i\sin\frac{3\pi}{4}\right)$

25. **[Practice Question]** The value of $\left(\frac{1 + i\sqrt{3}}{1 - i\sqrt{3}}\right)^3$ is
a) $1$
b) $-1$
c) $i$
d) $-i$

26. **[Practice Question]** If $z + \frac{1}{z} = 1$, then the value of $z^6 + \frac{1}{z^6}$ is
a) $-2$
b) $-1$
c) $1$
d) $2$

27. **[Practice Question]** If $\alpha$ and $\beta$ are the complex roots of $x^2 - 6x + 25 = 0$, then $|\alpha - \beta|$ equals
a) $4$
b) $6$
c) $10$
d) $8$

28. **[Practice Question]** The solution set of the inequality $|x - 2| \ge 5$ is
a) $[-3, 7]$
b) $(-\infty, -5] \cup [5, \infty)$
c) $(-\infty, -3) \cup (7, \infty)$
d) $(-\infty, -3] \cup [7, \infty)$

29. **[Practice Question]** The solution set of the rational inequality $\frac{x + 1}{x - 3} < 0$ is
a) $(-1, 3)$
b) $[-1, 3]$
c) $(-\infty, -1) \cup (3, \infty)$
d) $[-1, 3)$

30. **[Practice Question]** A chemist wants to dilute $500\text{ L}$ of a $10\%$ salt solution with pure water so that the final concentration lies strictly between $4\%$ and $5\%$. The volume $x$ (in litres) of pure water to be added satisfies
a) $400 < x < 600$
b) $600 < x < 900$
c) $500 < x < 750$
d) $250 < x < 500$

31. **[Practice Question]** Which point lies in the feasible region of the system $2x + y > 4$, $x - y \le 1$, and $y \ge 1$?
a) $(1, 1)$
b) $(0, 4)$
c) $(3, 1)$
d) $(2, 2)$

32. **[Practice Question]** How many $3$-digit numbers greater than $500$ can be formed from the digits $\{2, 4, 5, 6, 8\}$ without repetition?
a) $36$
b) $30$
c) $24$
d) $48$

33. **[Practice Question]** In how many ways can $5$ distinct letters be posted into $3$ distinct letterboxes?
a) $125$
b) $60$
c) $243$
d) $15$

34. **[Practice Question]** A question paper has Part A ($5$ questions) and Part B ($4$ questions). A student must answer $5$ questions in total, choosing at least $2$ from each part. In how many ways can the student select the questions?
a) $80$
b) $96$
c) $120$
d) $100$

35. **[Practice Question]** The number of distinct chords that can be drawn by joining $8$ distinct points lying on a circle is
a) $56$
b) $20$
c) $28$
d) $16$

36. **[Practice Question]** The term independent of $x$ in the expansion of $\left(2x^2 - \frac{1}{x}\right)^6$ is
a) $60$
b) $-60$
c) $15$
d) $240$

37. **[Practice Question]** The coefficient of $x^5$ in $(1 + x)^8 + (1 + x)^9 + (1 + x)^{10}$ is
a) $378$
b) $462$
c) $434$
d) $512$

38. **[Practice Question]** If the coefficients of the $(2r + 4)$-th and $(r - 2)$-th terms in the expansion of $(1 + x)^{18}$ are equal ($r > 2$), then $r$ is equal to
a) $4$
b) $6$
c) $5$
d) $7$

39. **[Practice Question]** Which term of the GP $2,\; 2\sqrt{2},\; 4,\; \dots$ is $128$?
a) $11$th
b) $12$th
c) $13$th
d) $14$th

40. **[Practice Question]** The value of $\left(1 + \frac{1}{3} + \frac{1}{9} + \frac{1}{27} + \dots\right) - \left(1 - \frac{1}{2} + \frac{1}{4} - \frac{1}{8} + \dots\right)$ is
a) $\frac{1}{6}$
b) $\frac{7}{6}$
c) $\frac{5}{6}$
d) $\frac{4}{3}$

### Answer Key (Unit-End Practice Set)

1. b
2. c
3. b
4. c
5. b
6. a
7. d
8. b
9. c
10. d
11. a
12. a
13. c
14. b
15. a
16. b
17. d
18. a
19. b
20. b
21. d
22. a
23. d
24. a
25. a
26. d
27. d
28. d
29. a
30. c
31. d
32. a
33. c
34. d
35. c
36. a
37. c
38. b
39. c
40. c

### Detailed Explanations (Unit-End Practice Set)

1. **b:** The $4$ sets have sizes $17, 17, 17, 1$. Because the three sets of size $17$ are unordered/unlabeled equal groups, divide by $3!$, giving $\frac{52!}{17!\,17!\,17!\,1!\,3!} = \frac{52!}{(17!)^3\,3!}$.
2. **c:** By the reverse binomial theorem, $\sum_{m=0}^{100} {}^{100}C_m (x - 3)^{100 - m} 2^m = [(x - 3) + 2]^{100} = (x - 1)^{100}$. The term with $x^{53}$ is ${}^{100}C_{47}\,x^{53}(-1)^{47} = -{}^{100}C_{47}x^{53} = -{}^{100}C_{53}x^{53}$.
3. **b:** Notice $x + \frac{x}{x - 1} = \frac{x^2}{x - 1}$, so the equation has the form $|u| + |v| = |u + v|$. This holds iff $uv \ge 0$ (and $x \neq 1$), i.e. $\frac{x^2}{x - 1} \ge 0$. Since $x^2 \ge 0$, we need either $x = 0$ or $x - 1 > 0$, giving $\{0\} \cup (1, \infty)$.
4. **c:** Using $\omega^3 = 1$, observe $\omega^2(r + p\omega + q\omega^2) = r\omega^2 + p + q\omega$ and $\omega(q + r\omega + p\omega^2) = q\omega + r\omega^2 + p$. Thus the two fractions simplify to $\omega^2$ and $\omega$, whose sum is $\omega^2 + \omega = -1$.
5. **b:** Let terms be $a, ar, ar^2, \dots$ with $a > 0, r > 0$. Then $ar^2 = ar + a \implies r^2 - r - 1 = 0 \implies r = \frac{1 \pm \sqrt{5}}{2}$. Since all terms are positive, $r > 0$, so $r = \frac{\sqrt{5} + 1}{2}$.
6. **a:** The roots of $x^2 - x + 1 = 0$ are $-\omega$ and $-\omega^2$ (since $(-\omega)^2 - (-\omega) + 1 = \omega^2 + \omega + 1 = 0$). Using $\omega^3 = 1$: $(-\omega)^{101} + (-\omega^2)^{107} = -\omega^{101} - \omega^{214} = -\omega^2 - \omega = -(-1) = 1$.
7. **d:** In a line, either a boy starts (`BGBG...`) or a girl starts (`GBGB...`), giving $x = 2 \cdot 6!\,6!$. Around a circle, seat the $6$ boys in $5!$ ways and the $6$ girls in the $6$ gaps in $6!$ ways, giving $y = 5!\,6!$. Therefore $\frac{x}{y} = \frac{2 \cdot 6!}{5!} = 12 \implies x = 12y$.
8. **b:** The $k$-th term is $\left(\frac{3k}{4}\right)^3 = \frac{27}{64}k^3$. Hence $S_{16} = \frac{27}{64}\left(\frac{16 \times 17}{2}\right)^2 = \frac{27}{64} \cdot 64 \cdot 289 = 27 \times 289$. Comparing with $289\,\alpha$ gives $\alpha = 27$.
9. **c:** Simplify the summand: $\frac{50!}{r!(50-r)!} \cdot \frac{(50-r)!}{(25-r)!\,25!} = \frac{50!}{25!\,25!} \cdot \frac{25!}{r!(25-r)!} = {}^{50}C_{25}\,{}^{25}C_r$. Summing from $r = 0$ to $25$ gives ${}^{50}C_{25} \sum_{r=0}^{25} {}^{25}C_r = 2^{25}\,({}^{50}C_{25})$, so $K = 2^{25}$.
10. **d:** Since $r \neq r - 10$, we must have $r + (r - 10) = 20 \implies 2r = 30 \implies r = 15$. Hence ${}^{18}C_{15} = {}^{18}C_3 = \frac{18 \times 17 \times 16}{6} = 3 \times 17 \times 16 = 816$.
11. **a:** Using the AP ratio shortcut: from $\frac{S_p}{S_q} = \frac{p^2}{q^2}$, we get $\frac{a + \frac{p-1}{2}d}{a + \frac{q-1}{2}d} = \frac{p}{q}$. Replace $p \mapsto 2p - 1$ and $q \mapsto 2q - 1$ to obtain $\frac{a + (p-1)d}{a + (q-1)d} = \frac{2p - 1}{2q - 1}$.
12. **a:** By the permutation identity ${}^{n-1}P_r + r\,{}^{n-1}P_{r-1} = {}^nP_r$ with $n = 10$ and $r = 5$, ${}^9P_5 + 5\,{}^9P_4 = {}^{10}P_5$, so $r = 5$.
13. **c:** Let roots be $\alpha, \alpha^2$. Product $= \alpha^3 = \frac{4}{4} = 1$, so $\alpha \in \{1, \omega, \omega^2\}$. Sum $= \alpha + \alpha^2 = -\frac{p}{4}$. If $\alpha = 1$, then $p = -8$ (rejected since $p > 0$). If $\alpha = \omega$ or $\omega^2$, then $\omega + \omega^2 = -1 = -\frac{p}{4} \implies p = 4$.
14. **b:** Put $w = \frac{Z_1}{Z_2} = x + iy$. Then $|w - i| = |w + i| \implies x^2 + (y - 1)^2 = x^2 + (y + 1)^2 \implies 4y = 0 \implies y = 0$. Therefore $\frac{Z_1}{Z_2} = x$ is real.
15. **a:** Since $2020 = 3(673) + 1$ and $2021 = 3(673) + 2$, we have $w^{2020} + w^{2021} = w + w^2 = -1$. Thus $\sin\left(-\pi - \frac{\pi}{4}\right) = -\sin\left(\pi + \frac{\pi}{4}\right) = \sin\frac{\pi}{4} = \frac{1}{\sqrt{2}}$.
16. **b:** Write $27 = 28 - 1$. Then $27^{999} = (28 - 1)^{999} \equiv (-1)^{999} = -1 \equiv 6 \pmod{7}$. Hence the remainder is $6$.
17. **d:** $A$ has $25$ odd and $25$ even elements. A product is even iff $S$ contains at least one even element. Total non-empty subsets minus purely-odd non-empty subsets $= (2^{50} - 1) - (2^{25} - 1) = 2^{50} - 2^{25} = 2^{25}(2^{25} - 1)$.
18. **a:** Since $\alpha, \beta$ satisfy $x^2 - 2 = 8x$, multiplying by $\alpha^6$ and $\beta^6$ and subtracting gives $(\alpha^8 - \beta^8) - 2(\alpha^6 - \beta^6) = 8(\alpha^7 - \beta^7)$, i.e. $a_8 - 2a_6 = 8a_7$. Thus $\frac{a_8 - 2a_6}{2a_7} = \frac{8}{2} = 4$.
19. **b:** In the first expansion, $x$-power is $22 - 3r = 7 \implies r = 5$, giving coefficient ${}^{11}C_5 \alpha^6 \beta^{-5}$. In the second, $x$-power is $11 - 3k = -7 \implies k = 6$, giving coefficient ${}^{11}C_6 \alpha^5 (-\beta^{-1})^6 = {}^{11}C_5 \alpha^5 \beta^{-6}$. Equating yields $\alpha\beta = 1$.
20. **b:** With common ratio $r$, $\frac{a_3}{a_1} = r^2 = 49$. Therefore $\frac{a_7}{a_5} = r^2 = 49 = 7^2$.
21. **d:** At $n = 1$: $10 + 3(64) + 5 = 207 = 9 \times 23$. At $n = 2$: $100 + 3(256) + 5 = 873 = 9 \times 97$. Here $\gcd(207, 873) = 9$. Modulo $9$: $1^n + 3\cdot 4^{n+2} + 5 = 6 + 3\cdot 4^{n+2} = 3(2 + 4^{n+2})$, and since $4^{n+2} \equiv 1 \pmod 3$, $2 + 4^{n+2}$ is divisible by $3$, so the whole expression is divisible by $9$.
22. **a:** Check: $n = 2 \implies 9 > 8$ (true), $n = 3 \implies 27 > 27$ (false!), $n = 4 \implies 81 > 64$ (true). For $k \ge 4$, $\left(\frac{k+1}{k}\right)^3 \le \left(\frac{5}{4}\right)^3 = \frac{125}{64} < 3$, so $3^{k+1} = 3\cdot 3^k > 3k^3 > (k+1)^3$. Hence $n_0 = 4$.
23. **d:** The $k$-th term is $2^{k - 1}$, so the $(k + 1)$-th term is $2^k$. Adding $2^k$ to the RHS gives $(2^k - 1) + 2^k = 2 \cdot 2^k - 1 = 2^{k + 1} - 1$, which matches $P(k + 1)$.
24. **a:** Here $r = \sqrt{(-2)^2 + 2^2} = \sqrt{8} = 2\sqrt{2}$. Since $z$ lies in Quadrant II ($a = -2 < 0, b = 2 > 0$) with reference angle $\frac{\pi}{4}$, the principal argument is $\pi - \frac{\pi}{4} = \frac{3\pi}{4}$.
25. **a:** Cubing numerator and denominator: $(1 + i\sqrt{3})^3 = 1 + 3i\sqrt{3} - 9 - 3i\sqrt{3} = -8$, and $(1 - i\sqrt{3})^3 = 1 - 3i\sqrt{3} - 9 + 3i\sqrt{3} = -8$. Ratio $= \frac{-8}{-8} = 1$.
26. **d:** $z^2 - z + 1 = 0$ implies $(z + 1)(z^2 - z + 1) = z^3 + 1 = 0 \implies z^3 = -1$. Therefore $z^6 = (-1)^2 = 1$, so $z^6 + \frac{1}{z^6} = 1 + 1 = 2$.
27. **d:** Using the quadratic formula, $x = \frac{6 \pm \sqrt{36 - 100}}{2} = \frac{6 \pm 8i}{2} = 3 \pm 4i$. Thus $|\alpha - \beta| = |(3 + 4i) - (3 - 4i)| = |8i| = 8$.
28. **d:** $|x - 2| \ge 5 \iff x - 2 \le -5$ or $x - 2 \ge 5 \iff x \le -3$ or $x \ge 7$, i.e. $(-\infty, -3] \cup [7, \infty)$.
29. **a:** Critical points are $-1$ and $3$. On $(3, \infty)$: $+$; on $(-1, 3)$: $-$; on $(-\infty, -1)$: $+$. Strict inequality $<$ excludes both endpoints, giving $(-1, 3)$.
30. **c:** Pure salt remains $0.10(500) = 50\text{ L}$ in $(500 + x)\text{ L}$. We need $0.04(500 + x) < 50 < 0.05(500 + x)$. Dividing gives $1000 < 500 + x < 1250 \implies 500 < x < 750$.
31. **d:** Check each point: $(1, 1)$ fails $2x + y > 4$ ($3 \not> 4$); $(0, 4)$ fails strict $2x + y > 4$ ($4 \not> 4$); $(3, 1)$ fails $x - y \le 1$ ($2 \not\le 1$); $(2, 2)$ gives $6 > 4$, $0 \le 1$, and $2 \ge 1$ — all TRUE!
32. **a:** The hundreds digit must be $5, 6,$ or $8$ ($3$ choices). The tens and units digits can be filled from the remaining $4$ digits in $4 \times 3 = 12$ ways. Total $= 3 \times 12 = 36$.
33. **c:** Each of the $5$ distinct letters independently has $3$ choices of letterbox. By FPC, total ways $= 3 \times 3 \times 3 \times 3 \times 3 = 3^5 = 243$.
34. **d:** Valid splits are $(3\text{A}, 2\text{B})$ and $(2\text{A}, 3\text{B})$: ${}^5C_3 \cdot {}^4C_2 + {}^5C_2 \cdot {}^4C_3 = (10 \times 6) + (10 \times 4) = 60 + 40 = 100$.
35. **c:** Every pair of points on a circle determines a unique chord (no $3$ points are collinear): ${}^8C_2 = \frac{8 \times 7}{2} = 28$.
36. **a:** Using the shortcut $r = \frac{np}{p + q} = \frac{6 \times 2}{2 + 1} = 4$. Thus $T_5 = {}^6C_4 (2x^2)^2 \left(-\frac{1}{x}\right)^4 = 15 \times 4 \times 1 = 60$.
37. **c:** Add the coefficients of $x^5$ from each binomial: ${}^8C_5 + {}^9C_5 + {}^{10}C_5 = 56 + 126 + 252 = 434$.
38. **b:** The $(2r+4)$-th term has binomial coefficient ${}^{18}C_{2r+3}$ and the $(r-2)$-th term has ${}^{18}C_{r-3}$. Since $2r + 3 \neq r - 3$ for $r > 2$, we set $(2r + 3) + (r - 3) = 18 \implies 3r = 18 \implies r = 6$.
39. **c:** Here $a = 2$ and $r = \sqrt{2} = 2^{1/2}$. Setting $a_n = 2 \cdot 2^{(n-1)/2} = 128 = 2^7$ gives $\frac{n - 1}{2} = 6 \implies n = 13$.
40. **c:** First infinite GP ($a = 1, r = \frac{1}{3}$): $\frac{1}{1 - 1/3} = \frac{3}{2}$. Second infinite GP ($a = 1, r = -\frac{1}{2}$): $\frac{1}{1 + 1/2} = \frac{2}{3}$. Difference $= \frac{3}{2} - \frac{2}{3} = \frac{5}{6}$.
