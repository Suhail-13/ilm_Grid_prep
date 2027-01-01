# Unit 6: Sequence and Series (Sequence 04 of 14 — Official Unit 06)

*(Prerequisite Note: Builds directly on **Class 10 Arithmetic Progressions**, basic laws of exponents, and **Unit 02 Quadratic Equations**. Zero prior Class 11/12 Sequence and Series knowledge is assumed—every formula, proof, and shortcut is developed step by step in simple English.)*

## Complete List of JEE Main Topics in Unit 6

- Arithmetic progression (A.P.), general term, and sum of first $n$ terms
- Properties of A.P., symmetric selection of terms, and insertion of arithmetic means (A.M.s) between two given numbers
- Geometric progression (G.P.), general term, sum of first $n$ terms, and sum of an infinite G.P.
- Properties of G.P. and insertion of geometric means (G.M.s) between two given numbers
- Relation between A.M. and G.M. (AM–GM inequality), optimization applications, and mixed A.P.–G.P. problems

*(Note: For a smooth transition from Class 10 Mathematics with zero prior Class 11/12 background, these official syllabus items are organized into 5 clear, progressive topics: Topic 6.1 through Topic 6.5. All content stays strictly focused on the official JEE Main 2027 syllabus.)*

---

## Topic 6.1: Sequences, Arithmetic Progression (AP), General Term & Sum of $n$ Terms

### Full Detailed Explanation

#### Everyday Intuition
Suppose you start saving pocket money in a piggy bank. On Day 1 you put in ₹10, on Day 2 you put in ₹15, on Day 3 you put in ₹20, and on Day 4 you put in ₹25. Notice how predictable this list is: every single day, you add the **exact same amount** (₹5) to the previous day's deposit.

- An ordered list of numbers following a clear rule is called a **sequence** (like $10, 15, 20, 25, \dots$).
- When you put plus signs between the terms of a sequence to add them up, it is called a **series** (like $10 + 15 + 20 + 25 + \dots$).
- When every next term comes by adding a **fixed constant number** to the previous term, that sequence is an **Arithmetic Progression (AP)**—the exact same AP you met in Class 10, now sharpened for JEE Main speed and deeper algebra!

#### Step-by-Step Concept Mechanism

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

1. **Sequence, Term, and Series:**
   - A **sequence** is an ordered function from natural numbers $\mathbb{N} = \{1, 2, 3, \dots\}$ to real numbers $\mathbb{R}$, written $a_1, a_2, a_3, \dots, a_n, \dots$ (or $T_1, T_2, T_3, \dots$).
   - $a_n$ (or $T_n$) is called the **$n$th term** or **general term**. Plugging $n = 1, 2, 3, \dots$ gives every term.
   - The **partial sum** $S_n$ is the sum of the first $n$ terms: $S_n = a_1 + a_2 + \dots + a_n = \sum_{k=1}^{n} a_k$.
   - **Universal Relation (Works for ANY Sequence, Not Just AP!):**
     Since $S_n = a_1 + \dots + a_{n-1} + a_n = S_{n-1} + a_n$, subtracting gives:
     $$a_n = S_n - S_{n-1} \quad (\text{for } n \ge 2), \qquad a_1 = S_1$$

2. **Arithmetic Progression (AP) Definition:**
   - A sequence $a_1, a_2, a_3, \dots$ is an **AP** if the difference between every consecutive pair of terms is constant:
     $$a_{n+1} - a_n = d \quad \text{for all } n \ge 1$$
   - $a = a_1$ is the **first term** and $d$ is the **common difference** (which can be positive, negative, or zero!).
   - **Increasing AP:** $d > 0$ (e.g., $2, 5, 8, 11, \dots$).
   - **Decreasing AP:** $d < 0$ (e.g., $20, 17, 14, 11, \dots$).
   - **Constant AP:** $d = 0$ (e.g., $7, 7, 7, 7, \dots$).

3. **General Term ($n$th Term) Derivation:**
   - $a_1 = a = a + 0 \cdot d$
   - $a_2 = a + d = a + 1 \cdot d$
   - $a_3 = a + 2d$
   - Notice the coefficient of $d$ is always **one less than the term number**. So after $n - 1$ jumps of $+d$:
     $$a_n = a + (n - 1)d$$
   - **Difference of any two terms ($p$th and $q$th):**
     $$a_p - a_q = (a + (p - 1)d) - (a + (q - 1)d) = (p - q)d \implies d = \frac{a_p - a_q}{p - q}$$
   - **Algebraic fingerprint of an AP:** Rewrite $a_n = a + (n - 1)d = d \cdot n + (a - d)$. This is always a **linear expression in $n$** of the form $a_n = An + B$, where the coefficient of $n$ is the common difference $d = A$!

4. **$k$th Term from the End of a Finite AP:**
   - Suppose a finite AP has last term $l$ and common difference $d$. Read it **backwards**: $l, l - d, l - 2d, \dots$. That reversed list is simply an AP with first term $l$ and common difference $-d$!
   - So the **$k$th term from the end** is:
     $$T_k^{\text{end}} = l - (k - 1)d$$
   - Alternatively, if the AP has $n$ total terms, the $k$th term from the end is the **$(n - k + 1)$th term from the beginning**.

5. **Sum of the First $n$ Terms ($S_n$) Derivation (Gauss Pairing):**
   - Write $S_n$ forward and backward, then add column by column (as shown in the diagram above):
     $$S_n = a + (a + d) + (a + 2d) + \dots + (l - d) + l$$
     $$S_n = l + (l - d) + (l - 2d) + \dots + (a + d) + a$$
   - Every single column adds to $a + l$, and there are $n$ columns:
     $$2S_n = n(a + l) \implies S_n = \frac{n}{2}(a + l)$$
   - Substituting $l = a_n = a + (n - 1)d$ gives the standard formula:
     $$S_n = \frac{n}{2}\bigl[2a + (n - 1)d\bigr]$$
   - **Algebraic fingerprint of $S_n$ for an AP:** Expanding gives:
     $$S_n = \frac{d}{2}n^2 + \left(a - \frac{d}{2}\right)n = \alpha n^2 + \beta n$$
   - Notice two huge facts! First, $S_n$ is a **quadratic in $n$ with ZERO constant term** ($S_0 = 0$). Second, the common difference is always **twice the coefficient of $n^2$**: $d = 2\alpha$, and the first term is $a_1 = S_1 = \alpha + \beta$!
   - **Warning:** If $S_n = \alpha n^2 + \beta n + c$ with $c \neq 0$, then $a_1 = S_1 = \alpha + \beta + c$ does NOT match the formula $a_n = 2\alpha n + (\beta - \alpha)$ for $n = 1$, so the sequence is an AP **only from $a_2$ onwards** (NOT from $a_1$)!

6. **Basic Useful Sums Derived from AP:**
   - Sum of first $n$ natural numbers ($1 + 2 + 3 + \dots + n$, $a = 1, d = 1$): $\frac{n(n + 1)}{2}$.
   - Sum of first $n$ odd natural numbers ($1 + 3 + 5 + \dots + (2n - 1)$, $a = 1, d = 2$): $\frac{n}{2}[2 + (n - 1)2] = n^2$.
   - Sum of first $n$ even natural numbers ($2 + 4 + 6 + \dots + 2n$, $a = 2, d = 2$): $n(n + 1)$.

#### Formulas, Symbols & Conditions
- $n$th term of an AP (first term $a$, common difference $d$, $n \in \mathbb{N}$):
$$a_n = a + (n - 1)d$$
- Common difference from any two distinct terms $a_p, a_q$ ($p \neq q$):
$$d = \frac{a_p - a_q}{p - q}$$
- $k$th term from the end of a finite AP with last term $l$ ($1 \le k \le n$):
$$T_k^{\text{end}} = l - (k - 1)d$$
- Sum of first $n$ terms of an AP:
$$S_n = \frac{n}{2}\bigl[2a + (n - 1)d\bigr] = \frac{n}{2}(a + l)$$
- Recovering $n$th term from partial sums (valid for ANY sequence):
$$a_n = S_n - S_{n-1} \quad (n \ge 2), \qquad a_1 = S_1$$
- If $S_n = \alpha n^2 + \beta n$ for all $n \ge 1$ (zero constant term):
$$a_1 = \alpha + \beta, \qquad d = 2\alpha, \qquad a_n = 2\alpha n + (\beta - \alpha)$$
- Count of integers from $p$ to $q$ inclusive forming an AP with common difference $d > 0$:
$$n = \frac{l - a}{d} + 1$$
  where $a$ is the first valid term and $l$ is the last valid term.

#### Common Mistakes & Traps
- **Trap 1 (Off-by-one in $n$):** Writing $a_n = a + nd$ instead of $a + (n - 1)d$, or forgetting the "$+1$" when counting terms from $a$ to $l$: $n = \frac{l - a}{d} + 1$, NOT $\frac{l - a}{d}$!
- **Trap 2 (Confusing $d$ with $\alpha$ in $S_n = \alpha n^2 + \beta n$):** Remember $S_n = \frac{d}{2}n^2 + \dots$, so **$d = 2\alpha$**, NOT $\alpha$! For instance, if $S_n = 3n^2 + 5n$, then $d = 6$ (NOT $3$).
- **Trap 3 (Ignoring the constant term in $S_n$):** If $S_n = n^2 + 2n + 5$, then $a_1 = S_1 = 8$ (NOT $3$!), while $a_n = S_n - S_{n-1} = 2n + 1$ only for $n \ge 2$. Always check $n = 1$ separately!
- **Trap 4 (Sign error in $k$th term from the end):** Reading a decreasing AP backwards makes the step **positive** ($-d > 0$ when $d < 0$). Never blindly subtract $|d|$.
- **Trap 5 (Forgetting $n$ must be a positive integer):** When solving a quadratic in $n$ from $S_n = \text{value}$, reject negative, zero, or fractional roots of $n$. Note: **two** distinct positive integer roots of $n$ can both be valid if the AP turns negative after a peak and later terms cancel out!

#### JEE Main Speed Shortcuts
- **Instant $S_n \to a_n$ rule:** If $S_n = \alpha n^2 + \beta n$, replace $n^2$ by $(2n - 1)$ and $n$ by $1$ to get $a_n = \alpha(2n - 1) + \beta$ in 2 seconds!
- **Instant $S_p - S_q$ shortcut:** Never compute $S_p$ and $S_q$ separately if you only need $S_{30} - S_{10}$—notice it is the sum of the $20$ terms from $a_{11}$ to $a_{30}$, i.e., $\frac{20}{2}(a_{11} + a_{30}) = 10(2a + 39d)$.
- **Difference shortcut for two given sums:** For an AP, $\frac{S_p}{p} = a + \frac{p - 1}{2}d$ is simply an AP itself with common difference $\frac{d}{2}$! So $\frac{S_p}{p} - \frac{S_q}{q} = \frac{p - q}{2}d$ finds $d$ instantaneously without writing messy brackets!
- **Zero-sum AP rule:** If $S_n = 0$ with $n \ge 1$ and $d \neq 0$, then $2a + (n - 1)d = 0 \implies a = -\frac{n - 1}{2}d$. Conversely, finding $a$ in terms of $d$ gives $n = 1 - \frac{2a}{d}$ instantly!

---

### Solved Examples (Topic 6.1)

#### Example 1 (Basic Foundation)
**Question:** Find the $18$th term and the sum of the first $18$ terms of the AP: $5, 9, 13, 17, \dots$.
**Solution:**
- Step 1: Identify first term $a = 5$ and common difference $d = 9 - 5 = 4$. (Quick check: $13 - 9 = 4$, $17 - 13 = 4$.)
- Step 2: Use $a_n = a + (n - 1)d$ with $n = 18$:
  $$a_{18} = 5 + (18 - 1)(4) = 5 + 17 \times 4 = 5 + 68 = 73$$
- Step 3: Use $S_n = \frac{n}{2}(a + l)$ with $l = a_{18} = 73$:
  $$S_{18} = \frac{18}{2}(5 + 73) = 9 \times 78 = 702$$
- Final Answer: $a_{18} = 73$ and $S_{18} = 702$.

#### Example 2 (Basic Foundation)
**Question:** How many two-digit positive integers are divisible by $7$, and what is their sum?
**Solution:**
- Step 1: The smallest two-digit multiple of $7$ is $14$ ($7 \times 2 = 14$). The largest two-digit multiple of $7$ is $98$ ($7 \times 14 = 98$).
- Step 2: The numbers $14, 21, 28, \dots, 98$ form an AP with $a = 14$, $d = 7$, $l = 98$.
- Step 3: Count terms:
  $$n = \frac{l - a}{d} + 1 = \frac{98 - 14}{7} + 1 = \frac{84}{7} + 1 = 12 + 1 = 13$$
- Step 4: Find sum:
  $$S_{13} = \frac{13}{2}(14 + 98) = \frac{13}{2}(112) = 13 \times 56 = 728$$
- Final Answer: $13$ numbers, sum $= 728$.

#### Example 3 (Application)
**Question:** In an AP, the sum of the first $n$ terms is given by $S_n = 3n^2 + 5n$. Find the first term, the common difference, and which term of this AP is equal to $164$.
**Solution:**
- Step 1: Notice $S_n = 3n^2 + 5n$ has zero constant term, so it is a true AP from $n = 1$ onwards.
- Step 2: Compute $a_1 = S_1 = 3(1)^2 + 5(1) = 8$.
- Step 3: Find $a_n = S_n - S_{n-1}$:
  $$a_n = (3n^2 + 5n) - \bigl[3(n - 1)^2 + 5(n - 1)\bigr] = (3n^2 + 5n) - (3n^2 - 6n + 3 + 5n - 5) = 6n + 2$$
  Check $n = 1$: $a_1 = 6(1) + 2 = 8$ (matches!). Common difference $d = 6$ (also equals $2 \times 3 = 6$).
- Step 4: Set $a_n = 164$:
  $$6n + 2 = 164 \implies 6n = 162 \implies n = 27$$
- Final Answer: $a_1 = 8$, $d = 6$, and the $27$th term is $164$.

#### Example 4 (Application)
**Question:** If the $p$th term of a non-constant AP is $q$ and the $q$th term is $p$ (with $p \neq q$), prove that the $(p + q)$th term is $0$ and find the $r$th term.
**Solution:**
- Step 1: Write the two equations: $a + (p - 1)d = q$ and $a + (q - 1)d = p$.
- Step 2: Subtract the second equation from the first:
  $$(p - q)d = q - p = -(p - q)$$
  Since $p \neq q$, divide both sides by $(p - q)$ to get $d = -1$.
- Step 3: Substitute $d = -1$ into the first equation:
  $$a - (p - 1) = q \implies a = p + q - 1$$
- Step 4: Compute $a_r$:
  $$a_r = a + (r - 1)d = (p + q - 1) - (r - 1) = p + q - r$$
- Step 5: Putting $r = p + q$ gives $a_{p+q} = p + q - (p + q) = 0$.
- Final Answer: $a_r = p + q - r$ and $a_{p+q} = 0$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Consider the AP $63, 60, 57, 54, \dots$. Find all positive integers $n$ such that the sum of the first $n$ terms is $693$, and explain why two values of $n$ work. Also find the maximum possible sum of this AP.
**Solution:**
- Step 1: Here $a = 63$ and $d = 60 - 63 = -3$.
- Step 2: Set $S_n = 693$:
  $$\frac{n}{2}\bigl[2(63) + (n - 1)(-3)\bigr] = 693 \implies n(126 - 3n + 3) = 1386 \implies n(129 - 3n) = 1386$$
- Step 3: Divide both sides by $3$:
  $$n(43 - n) = 462 \implies n^2 - 43n + 462 = 0$$
- Step 4: Factor $462 = 21 \times 22$ (since $21 + 22 = 43$):
  $$(n - 21)(n - 22) = 0 \implies n = 21 \text{ or } n = 22$$
- Step 5: Why do both give $693$? Check the $22$nd term: $a_{22} = 63 + 21(-3) = 0$! Adding $0$ leaves the sum unchanged, so $S_{21} = S_{22} = 693$.
- Step 6: Since terms stay positive up to $a_{21} = 3$, become $0$ at $a_{22} = 0$, and turn negative starting at $a_{23} = -3$, the **maximum sum** is $S_{21} = S_{22} = 693$.
- Final Answer: $n = 21$ or $22$; maximum sum $= 693$.

---

### Try These (Topic 6.1)

1. **[Conceptual]** The $n$th term of a sequence is $a_n = 5n - 3$. What type of sequence is it, and what is its common difference?
a) AP with $d = -3$
b) AP with $d = 5$
c) AP with $d = 2$
d) Not an AP

2. **[Conceptual]** If the $7$th term of an AP is $34$ and the $13$th term is $64$, then the $18$th term is:
a) $84$
b) $89$
c) $94$
d) $99$

3. **[Conceptual]** Which term of the AP $21, 18, 15, \dots$ is $-81$?
a) $34$th
b) $35$th
c) $36$th
d) $33$rd

4. **[Conceptual]** The $11$th term from the last term of the AP $10, 7, 4, \dots, -62$ is:
a) $-32$
b) $-35$
c) $-29$
d) $-26$

5. **[Conceptual]** The sum of the first $25$ odd natural numbers is:
a) $600$
b) $625$
c) $650$
d) $575$

6. **[Conceptual]** If the sum of the first $n$ terms of a sequence is $S_n = 2n^2 + 3n$, then its $10$th term $a_{10}$ is:
a) $41$
b) $43$
c) $45$
d) $39$

7. **[Conceptual]** If the sum of the first $n$ terms of a sequence is $S_n = n^2 + 4n + 2$, then its first term $a_1$ and second term $a_2$ are:
a) $a_1 = 5, a_2 = 7$
b) $a_1 = 7, a_2 = 7$
c) $a_1 = 7, a_2 = 9$
d) $a_1 = 5, a_2 = 9$

8. **[Conceptual]** How many terms of the AP $24, 21, 18, \dots$ must be taken so that their sum is $78$?
a) $4$ only
b) $13$ only
c) Either $4$ or $13$
d) Either $5$ or $12$

9. **[Conceptual]** The sum of all integers between $100$ and $200$ (inclusive) that are divisible by $9$ is:
a) $1683$
b) $1638$
c) $1782$
d) $1584$

10. **[Conceptual]** If $S_n$ is the sum of the first $n$ terms of an AP with $a_1 = 4$ and $S_{10} = 220$, then the common difference $d$ is:
a) $2$
b) $3$
c) $4$
d) $5$

11. **[JEE Main 2026 Jan — 22 Jan Shift 1]** If the sum of the first four terms of an A.P. is $6$ and the sum of its first six terms is $4$, then the sum of its first twelve terms is:
a) $-22$
b) $-24$
c) $-20$
d) $-26$

12. **[JEE Main 2026 Jan — 23 Jan Shift 2]** Let $\sum_{k=1}^{n} a_k = \alpha n^2 + \beta n$. If $a_{10} = 59$ and $a_6 = 7a_1$, then $\alpha + \beta$ is equal to:
a) $3$
b) $12$
c) $7$
d) $5$

13. **[JEE Main 2026 Jan — 28 Jan Shift 1]** The common difference of the A.P. $a_1, a_2, \dots, a_m$ is $13$ more than the common difference of the A.P. $b_1, b_2, \dots, b_n$. If $b_{31} = -277$, $b_{43} = -385$, and $a_{78} = 327$, then $a_1$ is equal to:
a) $16$
b) $21$
c) $19$
d) $24$

14. **[JEE Main 2026 Jan — 24 Jan Shift 1]** Consider an A.P. $a_1, a_2, \dots, a_n$ with $a_1 > 0$. If $a_2 - a_1 = -\frac{3}{4}$, $a_n = \frac{1}{4}a_1$, and $\sum_{i=1}^{n} a_i = \frac{525}{2}$, then $\sum_{i=1}^{17} a_i$ is equal to:
a) $136$
b) $476$
c) $238$
d) $952$

15. **[JEE Main 2024 Jan — 27 Jan Shift 2]** The $20$th term from the end of the progression $20, 19\frac{1}{4}, 18\frac{1}{2}, 17\frac{3}{4}, \dots, -129\frac{1}{4}$ is:
a) $-118$
b) $-110$
c) $-115$
d) $-100$

### Answer Key (Topic 6.1)

1. b
2. b
3. b
4. a
5. b
6. a
7. b
8. c
9. a
10. c
11. a
12. d
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 6.1)

1. **b:** $a_{n+1} - a_n = [5(n + 1) - 3] - (5n - 3) = 5$, which is a constant independent of $n$. Hence it is an AP with common difference $d = 5$.
2. **b:** Use $d = \frac{a_{13} - a_7}{13 - 7} = \frac{64 - 34}{6} = \frac{30}{6} = 5$. Then $a_{18} = a_{13} + (18 - 13)d = 64 + 5(5) = 89$.
3. **b:** Here $a = 21$, $d = 18 - 21 = -3$. Set $21 + (n - 1)(-3) = -81 \implies -3(n - 1) = -102 \implies n - 1 = 34 \implies n = 35$.
4. **a:** Here $l = -62$ and $d = 7 - 10 = -3$. The $11$th term from the end is $l - (11 - 1)d = -62 - 10(-3) = -62 + 30 = -32$.
5. **b:** The sum of the first $n$ odd natural numbers is $n^2$. For $n = 25$: $25^2 = 625$.
6. **a:** Using $a_n = S_n - S_{n-1}$: $a_{10} = S_{10} - S_9 = [2(100) + 30] - [2(81) + 27] = 230 - 189 = 41$.
7. **b:** Because $S_n$ has a constant term ($+2$), compute directly: $a_1 = S_1 = 1 + 4 + 2 = 7$. Then $S_2 = 4 + 8 + 2 = 14$, so $a_2 = S_2 - S_1 = 14 - 7 = 7$.
8. **c:** $a = 24, d = -3$. Set $\frac{n}{2}[48 + (n - 1)(-3)] = 78 \implies n(51 - 3n) = 156 \implies n(17 - n) = 52 \implies n^2 - 17n + 52 = 0 \implies (n - 4)(n - 13) = 0$. So both $n = 4$ and $n = 13$ work (because terms $a_5$ through $a_{13}$ sum to zero!).
9. **a:** First multiple of $9$ in $[100, 200]$ is $108$ ($9 \times 12$). Last multiple of $9$ is $198$ ($9 \times 22$). Count $n = \frac{198 - 108}{9} + 1 = 11$. Sum $= \frac{11}{2}(108 + 198) = \frac{11}{2}(306) = 11 \times 153 = 1683$.
10. **c:** $S_{10} = \frac{10}{2}[2(4) + 9d] = 5(8 + 9d) = 220 \implies 8 + 9d = 44 \implies 9d = 36 \implies d = 4$.
11. **a:** $S_4 = \frac{4}{2}(2a + 3d) = 6 \implies 2a + 3d = 3$. $S_6 = \frac{6}{2}(2a + 5d) = 4 \implies 2a + 5d = \frac{4}{3}$. Subtract the first equation from the second: $2d = \frac{4}{3} - 3 = -\frac{5}{3} \implies d = -\frac{5}{6}$. Then $2a = 3 - 3\left(-\frac{5}{6}\right) = 3 + \frac{5}{2} = \frac{11}{2}$. Therefore:
    $$S_{12} = \frac{12}{2}(2a + 11d) = 6\left(\frac{11}{2} - \frac{55}{6}\right) = 33 - 55 = -22$$
12. **d:** Since $S_n = \alpha n^2 + \beta n$, the $n$th term is $a_n = S_n - S_{n-1} = \alpha(2n - 1) + \beta$. Hence $a_1 = \alpha + \beta$, $a_6 = 11\alpha + \beta$, and $a_{10} = 19\alpha + \beta$. From $a_6 = 7a_1$:
    $$11\alpha + \beta = 7\alpha + 7\beta \implies 4\alpha = 6\beta \implies \frac{\alpha}{3} = \frac{\beta}{2} = t$$
    So $\alpha = 3t$ and $\beta = 2t$. Plug into $a_{10} = 59$: $19(3t) + 2t = 59t = 59 \implies t = 1$. Therefore $\alpha + \beta = 3 + 2 = 5$.
13. **c:** For the $b$-AP: $b_{43} - b_{31} = (43 - 31)d_b = 12d_b$. So $12d_b = -385 - (-277) = -108 \implies d_b = -9$. Thus $d_a = d_b + 13 = -9 + 13 = 4$. Now use $a_{78} = a_1 + 77d_a$:
    $$327 = a_1 + 77(4) = a_1 + 308 \implies a_1 = 327 - 308 = 19$$
14. **c:** Here $d = -\frac{3}{4}$. From $a_n = a_1 + (n - 1)\left(-\frac{3}{4}\right) = \frac{1}{4}a_1$, we get $\frac{3}{4}a_1 = \frac{3}{4}(n - 1) \implies a_1 = n - 1$. Now plug into $S_n = \frac{n}{2}(a_1 + a_n) = \frac{525}{2}$:
    $$\frac{n}{2}\left(a_1 + \frac{1}{4}a_1\right) = \frac{5n(n - 1)}{8} = \frac{525}{2} \implies n(n - 1) = \frac{525 \times 4}{5} = 420$$
    Since $21 \times 20 = 420$, we get $n = 21$ and $a_1 = 20$. Finally:
    $$\sum_{i=1}^{17} a_i = \frac{17}{2}\left[2(20) + 16\left(-\frac{3}{4}\right)\right] = \frac{17}{2}(40 - 12) = \frac{17 \times 28}{2} = 17 \times 14 = 238$$
15. **c:** The common difference is $d = 19\frac{1}{4} - 20 = -\frac{3}{4}$, and the last term is $l = -129\frac{1}{4}$. Reading from the end (first term $l$, common difference $-d = +\frac{3}{4}$):
    $$T_{20}^{\text{end}} = l - (20 - 1)d = -129\frac{1}{4} + 19 \times \frac{3}{4} = -129 - \frac{1}{4} + \frac{57}{4} = -129 + \frac{56}{4} = -129 + 14 = -115$$

---

## Topic 6.2: Properties of AP, Selection of Terms & Insertion of Arithmetic Means (AMs)

### Full Detailed Explanation

#### Everyday Intuition
Imagine placing **fence posts** at equal spacing between a left wall (at position $a$) and a right wall (at position $b$). If you place $n$ equally spaced posts *between* the two walls, how many equal **gaps** are created? Not $n$—there are **$n + 1$ gaps**! For example, putting $1$ post in the middle creates $2$ gaps; putting $3$ posts creates $4$ gaps.

That exact gap picture explains **inserting $n$ Arithmetic Means (AMs)** between two given numbers $a$ and $b$: the $n$ inserted numbers sit neatly between $a$ and $b$ so the entire list of **$n + 2$ numbers** forms an AP with uniform gap $d = \frac{b - a}{n + 1}$. And just like opposite fence posts around the center of a bridge are symmetric, opposite terms in any finite AP always add to the **same constant sum**!

#### Step-by-Step Concept Mechanism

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

1. **Condition for Three Numbers to be in AP:**
   - Three numbers $a, b, c$ are in AP if and only if the difference between consecutive pairs matches:
     $$b - a = c - b \iff 2b = a + c \iff b = \frac{a + c}{2}$$
   - The middle term $b$ is simply the ordinary average—called the **Arithmetic Mean (AM)**—of $a$ and $c$.

2. **Core Transformation Properties of an AP:**
   Suppose $a_1, a_2, a_3, \dots$ is an AP with common difference $d$.
   - **Adding/subtracting a constant $k$** to every term gives a new AP ($a_1 + k, a_2 + k, \dots$) with the **same** common difference $d$.
   - **Multiplying every term by a non-zero constant $k$** gives a new AP ($ka_1, ka_2, \dots$) with common difference **$kd$**. (Dividing by $k \neq 0$ gives common difference $\frac{d}{k}$.)
   - **Adding or subtracting two APs term by term:** If $\{a_n\}$ (diff $d_1$) and $\{b_n\}$ (diff $d_2$) are APs, then $\{a_n \pm b_n\}$ is also an AP with common difference $d_1 \pm d_2$.
   - **Taking terms at equal index jumps:** Subsequences like $a_1, a_3, a_5, \dots$ (jump of $2$) or $a_2, a_5, a_8, \dots$ (jump of $3$) are also APs with common differences $2d$ and $3d$ respectively.

3. **Equidistant Sum Symmetry (One of JEE Main's Favorite Tricks!):**
   - In a finite AP $a_1, a_2, \dots, a_n$, the sum of terms at equal distance from the start and end is ALWAYS equal to the sum of the first and last terms:
     $$a_1 + a_n = a_2 + a_{n-1} = a_3 + a_{n-2} = \dots = a_k + a_{n-k+1}$$
   - Proof: $a_k + a_{n-k+1} = [a + (k - 1)d] + [a + (n - k)d] = 2a + (n - 1)d = a_1 + a_n$. The $k$'s cancel cleanly!
   - **Consequence for an odd number of terms ($n = 2m - 1$):** The middle term $a_m$ satisfies $a_m = \frac{a_1 + a_n}{2}$, so the sum of all terms is simply **(number of terms) $\times$ (middle term)**!
   - **Even-number split ($2k$ terms):** Pair consecutive terms $(a_1, a_2), (a_3, a_4), \dots, (a_{2k-1}, a_{2k})$. Each pair has $a_{\text{even}} - a_{\text{odd}} = d$, so:
     $$S_{\text{even}} - S_{\text{odd}} = kd$$
     and $a_{2k} - a_1 = (2k - 1)d = 2(kd) - d = 2(S_{\text{even}} - S_{\text{odd}}) - d$, which solves for $d$ and $k$ in two lines!

4. **Symmetric Selection of Terms (When Sum Is Given):**
   Always pick terms centered symmetrically so the common difference **cancels immediately** when you add them!
   - **3 terms in AP:** Take $a - d, \; a, \; a + d$ (sum $= 3a$, common diff $= d$).
   - **4 terms in AP:** Take $a - 3d, \; a - d, \; a + d, \; a + 3d$ (sum $= 4a$, **common diff $= 2d$**—careful, NOT $d$!).
   - **5 terms in AP:** Take $a - 2d, \; a - d, \; a, \; a + d, \; a + 2d$ (sum $= 5a$, common diff $= d$).

5. **Common Terms of Two APs:**
   - Suppose AP 1 has common difference $d_1$ and AP 2 has common difference $d_2$ (with $d_1, d_2 \in \mathbb{N}$).
   - Once you find the **first common term** $c_1$ by listing a few terms of each, the common terms form a **brand-new AP** with first term $c_1$ and common difference:
     $$D = \operatorname{LCM}(d_1, d_2)$$
   - The common terms must not exceed $\min(l_1, l_2)$, where $l_1$ and $l_2$ are the last terms of the two finite APs!

6. **Insertion of $n$ Arithmetic Means (AMs) Between $a$ and $b$:**
   - Insert $A_1, A_2, \dots, A_n$ between $a$ and $b$ so that $a, A_1, A_2, \dots, A_n, b$ is an AP.
   - Total terms $= n + 2$, so the last term is $b = T_{n+2} = a + (n + 1)d$.
   - Solving for the common difference:
     $$d = \frac{b - a}{n + 1}$$
   - The $k$th arithmetic mean ($1 \le k \le n$) is:
     $$A_k = a + kd = a + k\left(\frac{b - a}{n + 1}\right)$$
   - **Sum of all $n$ inserted AMs:** Because $A_1 + A_n = a + b$, $A_2 + A_{n-1} = a + b$, etc.:
     $$A_1 + A_2 + \dots + A_n = \frac{n}{2}(A_1 + A_n) = n\left(\frac{a + b}{2}\right) = n \times (\text{Single AM of } a \text{ and } b)$$

7. **Ratio of Sums $\leftrightarrow$ Ratio of Terms (JEE Classic!):**
   - If two APs have sums $S_n$ and $S_n'$, then:
     $$\frac{S_n}{S_n'} = \frac{\frac{n}{2}[2a + (n - 1)d]}{\frac{n}{2}[2a' + (n - 1)d']} = \frac{a + \frac{n - 1}{2}d}{a' + \frac{n - 1}{2}d'}$$
   - To match this to the ratio of the **$k$th terms** $\frac{a_k}{a_k'} = \frac{a + (k - 1)d}{a' + (k - 1)d'}$, simply set $\frac{n - 1}{2} = k - 1 \implies \mathbf{n = 2k - 1}$!
   - Thus, **replace $n$ by $(2k - 1)$** in $\frac{S_n}{S_n'}$ to get $\frac{a_k}{a_k'}$ instantly!
   - Conversely, **replace $k$ by $\frac{n + 1}{2}$** in $\frac{a_k}{a_k'}$ to get $\frac{S_n}{S_n'}$!

#### Formulas, Symbols & Conditions
- Single Arithmetic Mean (AM) between $a$ and $b$:
$$A = \frac{a + b}{2}$$
- Insertion of $n$ AMs ($A_1, \dots, A_n$) between $a$ and $b$:
$$d = \frac{b - a}{n + 1}, \qquad A_k = a + k\frac{b - a}{n + 1} \quad (1 \le k \le n)$$
- Sum of $n$ inserted AMs:
$$\sum_{k=1}^{n} A_k = n\left(\frac{a + b}{2}\right)$$
- Equidistant sum property in an $n$-term AP:
$$a_k + a_{n-k+1} = a_1 + a_n \quad (1 \le k \le n)$$
- Sum-ratio to term-ratio identity for two APs ($k \in \mathbb{N}$):
$$\frac{a_k}{a_k'} = \left.\frac{S_n}{S_n'}\right|_{n = 2k - 1}$$
- Common difference of common terms of two APs (with positive integer differences $d_1, d_2$):
$$D = \operatorname{LCM}(d_1, d_2)$$
- Inclusion-Exclusion count for multiples (useful with AP counts):
$$n(A \cup B) = n(A) + n(B) - n(A \cap B)$$

#### Common Mistakes & Traps
- **Trap 1 (Dividing by $n$ instead of $n + 1$):** Inserting $n$ AMs between $a$ and $b$ creates **$n + 1$ gaps**, so $d = \frac{b - a}{n + 1}$, NOT $\frac{b - a}{n}$!
- **Trap 2 (Forgetting the common difference is $2d$ for 4 symmetric terms):** When you choose $a - 3d, a - d, a + d, a + 3d$, the difference between adjacent terms is $(a - d) - (a - 3d) = \mathbf{2d}$, NOT $d$!
- **Trap 3 (Using $n = 2k + 1$ instead of $2k - 1$):** Check with $k = 1$: $\frac{a_1}{a_1'} = \frac{S_1}{S_1'}$, so $n = 2(1) - 1 = 1$. That quick sanity check prevents swapping $+1$ and $-1$!
- **Trap 4 (Not capping common terms at the smaller last term):** When counting common terms of two finite APs, always stop at $\min(\text{last}_1, \text{last}_2)$, NOT the larger last term!
- **Trap 5 (Confusing $A_k$ with $a_k$):** In $a, A_1, A_2, \dots, A_n, b$, the term $A_k$ is the **$(k + 1)$th term** of the AP, NOT the $k$th term. That is why $A_k = a + kd$, not $a + (k - 1)d$!

#### JEE Main Speed Shortcuts
- **Sum of 4 symmetric terms trick:** Write $(a - 3k)(a - k)(a + k)(a + 3k) + (2k)^4 = (a^2 - 9k^2)(a^2 - k^2) + 16k^4 = (a^2 - 5k^2)^2$! This exact perfect-square identity appears repeatedly in JEE Main (including 2026 Jan!).
- **Single-line AP sum-to-term ratio:** Whenever $\frac{S_m}{S_n} = \frac{m^2}{n^2}$ for an AP, the AP is immediately proportional to $1, 3, 5, 7, \dots$ (since $S_n = cn^2 \implies a_n = c(2n - 1)$), so $\frac{a_p}{a_q} = \frac{2p - 1}{2q - 1}$ in 1 second!
- **Even-count AP ($2k$ terms) formula:** Memorize $kd = S_{\text{even}} - S_{\text{odd}}$ and $l - a = (2k - 1)d = 2(S_{\text{even}} - S_{\text{odd}}) - d$. Subtract to get $d$ instantly!

---

### Solved Examples (Topic 6.2)

#### Example 1 (Basic Foundation)
**Question:** Insert $4$ arithmetic means between $6$ and $26$, and verify that their sum equals $4$ times the single AM of $6$ and $26$.
**Solution:**
- Step 1: Here $a = 6$, $b = 26$, and $n = 4$ inserted means.
- Step 2: Common difference:
  $$d = \frac{b - a}{n + 1} = \frac{26 - 6}{4 + 1} = \frac{20}{5} = 4$$
- Step 3: Write the $4$ means: $A_1 = 6 + 4 = 10$, $A_2 = 14$, $A_3 = 18$, $A_4 = 22$. (Check: $6, 10, 14, 18, 22, 26$ is an AP!)
- Step 4: Sum of means $= 10 + 14 + 18 + 22 = 64$.
- Step 5: Check formula: $4 \times \frac{6 + 26}{2} = 4 \times 16 = 64$. Verified!

#### Example 2 (Basic Foundation)
**Question:** The sum of three numbers in AP is $21$ and the sum of their squares is $165$. Find the numbers.
**Solution:**
- Step 1: Let the three numbers be $a - d, \; a, \; a + d$.
- Step 2: Sum: $(a - d) + a + (a + d) = 3a = 21 \implies a = 7$.
- Step 3: Sum of squares:
  $$(7 - d)^2 + 7^2 + (7 + d)^2 = 165 \implies (49 - 14d + d^2) + 49 + (49 + 14d + d^2) = 165$$
  $$147 + 2d^2 = 165 \implies 2d^2 = 18 \implies d^2 = 9 \implies d = \pm 3$$
- Step 4: Both signs give the same three numbers: $4, 7, 10$ (or $10, 7, 4$).

#### Example 3 (Application)
**Question:** Between $1$ and $31$, $m$ arithmetic means are inserted such that the ratio of the $7$th mean to the $(m - 1)$th mean is $5 : 9$. Find $m$.
**Solution:**
- Step 1: Here $a = 1$, $b = 31$, so $d = \frac{31 - 1}{m + 1} = \frac{30}{m + 1}$.
- Step 2: Write the two means using $A_k = a + kd$:
  $$A_7 = 1 + \frac{210}{m + 1} = \frac{m + 211}{m + 1}, \qquad A_{m-1} = 1 + \frac{30(m - 1)}{m + 1} = \frac{31m - 29}{m + 1}$$
- Step 3: Set $\frac{A_7}{A_{m-1}} = \frac{5}{9}$ (the $(m + 1)$ denominators cancel!):
  $$\frac{m + 211}{31m - 29} = \frac{5}{9} \implies 9m + 1899 = 155m - 145$$
- Step 4: Solve for $m$:
  $$146m = 2044 \implies m = \frac{2044}{146} = 14$$
- Final Answer: $m = 14$.

#### Example 4 (Application)
**Question:** The ratio of the sums of $n$ terms of two APs is $(7n + 1) : (4n + 27)$. Find the ratio of their $9$th terms.
**Solution:**
- Step 1: Use the shortcut identity $\frac{a_k}{a_k'} = \left.\frac{S_n}{S_n'}\right|_{n = 2k - 1}$.
- Step 2: For $k = 9$, set $n = 2(9) - 1 = 17$.
- Step 3: Substitute $n = 17$:
  $$\frac{a_9}{a_9'} = \frac{7(17) + 1}{4(17) + 27} = \frac{119 + 1}{68 + 27} = \frac{120}{95} = \frac{24}{19}$$
- Final Answer: $24 : 19$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the sum of all common terms of the two finite APs: $3, 7, 11, 15, \dots, 403$ and $2, 5, 8, 11, \dots, 404$.
**Solution:**
- Step 1: Common difference of AP 1 is $d_1 = 4$; common difference of AP 2 is $d_2 = 3$.
- Step 2: Spot the first common term by listing a few terms:
  - AP 1: $3, 7, \mathbf{11}, 15, \dots$
  - AP 2: $2, 5, 8, \mathbf{11}, \dots$
  So $c_1 = 11$.
- Step 3: Common difference of the common-terms AP is $D = \operatorname{LCM}(4, 3) = 12$.
- Step 4: Every common term has the form $11 + 12(k - 1) \le \min(403, 404) = 403$:
  $$12(k - 1) \le 392 \implies k - 1 \le \frac{392}{12} = 32.67 \implies k - 1 = 32 \implies k = 33$$
- Step 5: The last common term is $c_{33} = 11 + 32(12) = 11 + 384 = 395$.
- Step 6: Sum of the $33$ common terms:
  $$S_{33} = \frac{33}{2}(11 + 395) = \frac{33}{2}(406) = 33 \times 203 = 6699$$
- Final Answer: $6699$.

---

### Try These (Topic 6.2)

1. **[Conceptual]** The single Arithmetic Mean between $7$ and $23$ is:
a) $14$
b) $15$
c) $16$
d) $13$

2. **[Conceptual]** Three numbers in AP have sum $24$ and product $440$. The three numbers are:
a) $5, 8, 11$
b) $4, 8, 12$
c) $6, 8, 10$
d) $2, 8, 14$

3. **[Conceptual]** If $5$ arithmetic means $A_1, A_2, A_3, A_4, A_5$ are inserted between $8$ and $26$, then $A_4$ equals:
a) $14$
b) $17$
c) $20$
d) $23$

4. **[Conceptual]** If $n$ arithmetic means are inserted between $5$ and $19$ and the sum of all $n$ means is $96$, then $n$ is:
a) $6$
b) $8$
c) $10$
d) $12$

5. **[Conceptual]** If $a_1, a_2, \dots, a_{10}$ is an AP such that $a_3 + a_8 = 26$, then the sum $a_1 + a_2 + \dots + a_{10}$ equals:
a) $120$
b) $110$
c) $140$
d) $130$

6. **[Conceptual]** If $a, b, c$ are in AP with common difference $d$, then the sequence $3a + 5, \; 3b + 5, \; 3c + 5$ is:
a) An AP with common difference $3d$
b) An AP with common difference $3d + 5$
c) An AP with common difference $d$
d) Not an AP

7. **[Conceptual]** For an AP, if $\frac{S_m}{S_n} = \frac{m^2}{n^2}$ for all $m, n \in \mathbb{N}$, then the ratio $\frac{a_5}{a_3}$ equals:
a) $\frac{5}{3}$
b) $\frac{25}{9}$
c) $\frac{9}{5}$
d) $\frac{11}{7}$

8. **[Conceptual]** The common terms of the two APs $3, 7, 11, 15, \dots$ and $2, 5, 8, 11, \dots$ form an AP whose common difference is:
a) $7$
b) $12$
c) $1$
d) $6$

9. **[Conceptual]** An AP has $2n$ terms and common difference $d$. What is (Sum of all even-positioned terms) $-$ (Sum of all odd-positioned terms)?
a) $nd$
b) $2nd$
c) $(2n - 1)d$
d) $\frac{n}{2}d$

10. **[Conceptual]** If $k + 2$, $2k + 1$, and $4k - 3$ are three consecutive terms of an AP, then $k$ equals:
a) $1$
b) $2$
c) $3$
d) $4$

11. **[JEE Main 2026 Jan — 24 Jan Shift 2]** Let $a_1, a_2, a_3, a_4$ be an A.P. of four terms such that each term of the A.P. and its common difference $l$ are integers. If $a_1 + a_2 + a_3 + a_4 = 48$ and $a_1 a_2 a_3 a_4 + l^4 = 361$, then the largest term of the A.P. is equal to:
a) $23$
b) $21$
c) $27$
d) $24$

12. **[JEE Main 2025 Apr]** The number of terms of an A.P. is even; the sum of all the odd-positioned terms is $24$, the sum of all the even-positioned terms is $30$, and the last term exceeds the first by $\frac{21}{2}$. Then the number of terms which are integers in the A.P. is:
a) $4$
b) $10$
c) $6$
d) $8$

13. **[JEE Main 2024 Jan — 27 Jan Shift 1]** The number of common terms in the progressions $4, 9, 14, 19, \dots$ (up to the $25$th term) and $3, 6, 9, 12, \dots$ (up to the $37$th term) is:
a) $9$
b) $5$
c) $7$
d) $8$

14. **[JEE Main 2024 Apr — 06 Apr Shift 1]** Let $A = \{n \in [100, 700] \cap \mathbb{N} : n \text{ is neither a multiple of } 3 \text{ nor a multiple of } 4\}$. Then the number of elements in $A$ is:
a) $290$
b) $280$
c) $300$
d) $310$

15. **[JEE Main 2021 Aug — 31 Aug Shift 2]** Let $a_1, a_2, a_3, \dots$ be an A.P. If $\frac{a_1 + a_2 + \dots + a_{10}}{a_1 + a_2 + \dots + a_p} = \frac{100}{p^2}$, $p \neq 10$, then $\frac{a_{11}}{a_{10}}$ is equal to:
a) $\frac{19}{21}$
b) $\frac{100}{121}$
c) $\frac{21}{19}$
d) $\frac{121}{100}$

### Answer Key (Topic 6.2)

1. b
2. a
3. c
4. b
5. d
6. a
7. c
8. b
9. a
10. c
11. c
12. a
13. c
14. c
15. c

### Step-by-Step Solutions (Topic 6.2)

1. **b:** Single AM $= \frac{7 + 23}{2} = \frac{30}{2} = 15$.
2. **a:** Take $a - d, \; a, \; a + d$. Sum $= 3a = 24 \implies a = 8$. Product $= 8(64 - d^2) = 440 \implies 64 - d^2 = 55 \implies d^2 = 9 \implies d = \pm 3$. The numbers are $5, 8, 11$.
3. **c:** $d = \frac{26 - 8}{5 + 1} = \frac{18}{6} = 3$. Then $A_4 = 8 + 4(3) = 8 + 12 = 20$.
4. **b:** Sum of $n$ AMs $= n \cdot \frac{5 + 19}{2} = 12n = 96 \implies n = 8$.
5. **d:** Since $3 + 8 = 11 = 1 + 10$, equidistant pairing gives $a_1 + a_{10} = a_3 + a_8 = 26$. Thus $S_{10} = \frac{10}{2}(a_1 + a_{10}) = 5 \times 26 = 130$.
6. **a:** Multiplying every term by $3$ scales the common difference to $3d$; adding $5$ to every term does not change the difference between terms. So the common difference is $3d$.
7. **c:** Since $\frac{S_m}{S_n} = \frac{m^2}{n^2}$, we have $S_n = cn^2$ for some non-zero constant $c$. Thus $a_n = S_n - S_{n-1} = c(2n - 1)$, giving $\frac{a_5}{a_3} = \frac{2(5) - 1}{2(3) - 1} = \frac{9}{5}$.
8. **b:** The two common differences are $d_1 = 4$ and $d_2 = 3$. Common terms repeat with step $\operatorname{LCM}(4, 3) = 12$.
9. **a:** Pair adjacent terms: $(a_2 - a_1) + (a_4 - a_3) + \dots + (a_{2n} - a_{2n-1})$. Each of the $n$ pairs equals $d$, so the difference is $nd$.
10. **c:** By the AP condition $2b = a + c$: $2(2k + 1) = (k + 2) + (4k - 3) \implies 4k + 2 = 5k - 1 \implies k = 3$. (Check: terms are $5, 7, 9$, an AP!)
11. **c:** Write the four symmetric terms as $a - 3k, \; a - k, \; a + k, \; a + 3k$, so the common difference is $l = 2k$. Sum $= 4a = 48 \implies a = 12$. Now substitute into the product condition:
    $$(a^2 - 9k^2)(a^2 - k^2) + (2k)^4 = a^4 - 10a^2k^2 + 9k^4 + 16k^4 = a^4 - 10a^2k^2 + 25k^4 = (a^2 - 5k^2)^2 = 361 = 19^2$$
    So $144 - 5k^2 = \pm 19$.
    - If $144 - 5k^2 = 19 \implies 5k^2 = 125 \implies k^2 = 25 \implies k = \pm 5$. Then $l = \pm 10$ (an integer!) and the terms are $-3, 7, 17, 27$.
    - If $144 - 5k^2 = -19 \implies 5k^2 = 163$, which gives non-integer $k$ and non-integer terms.
    Thus the largest term is $27$.
12. **a:** Let the AP have $2k$ terms, first term $a$, common difference $d$. Subtracting odd-positioned sum from even-positioned sum: $kd = 30 - 24 = 6$. The last term exceeds the first by $(2k - 1)d = \frac{21}{2}$:
    $$2kd - d = \frac{21}{2} \implies 12 - d = \frac{21}{2} \implies d = \frac{3}{2}$$
    Then $k = \frac{6}{3/2} = 4$, so there are $2k = 8$ terms. The odd-positioned terms ($a, a + 2d, a + 4d, a + 6d$) form a $4$-term AP with common difference $2d = 3$ and sum $24$:
    $$\frac{4}{2}[2a + 3(3)] = 24 \implies 2a + 9 = 12 \implies a = \frac{3}{2}$$
    The full AP is $\frac{3}{2}, 3, \frac{9}{2}, 6, \frac{15}{2}, 9, \frac{21}{2}, 12$. Exactly **$4$** terms ($3, 6, 9, 12$) are integers!
13. **c:** Last term of AP 1: $4 + 24(5) = 124$. Last term of AP 2: $3 + 36(3) = 111$. First common term $= 9$ (from $4, 9$ and $3, 6, 9$). Common difference of common terms $= \operatorname{LCM}(5, 3) = 15$. List them up to $\min(124, 111) = 111$:
    $$9, \; 24, \; 39, \; 54, \; 69, \; 84, \; 99$$
    (The next term is $114 > 111$.) There are **$7$** common terms.
14. **c:** Total integers in $[100, 700]$ is $700 - 100 + 1 = 601$.
    - Multiples of $3$: $102, 105, \dots, 699 \implies \frac{699 - 102}{3} + 1 = 200$.
    - Multiples of $4$: $100, 104, \dots, 700 \implies \frac{700 - 100}{4} + 1 = 151$.
    - Multiples of $\operatorname{LCM}(3, 4) = 12$: $108, 120, \dots, 696 \implies \frac{696 - 108}{12} + 1 = 50$.
    By inclusion-exclusion, multiples of $3$ or $4$ total $200 + 151 - 50 = 301$. Therefore, $n(A) = 601 - 301 = 300$.
15. **c:** Substitute the sum formula with $a = a_1$:
    $$\frac{5(2a + 9d)}{\frac{p}{2}[2a + (p - 1)d]} = \frac{100}{p^2} \implies \frac{2a + 9d}{2a + (p - 1)d} = \frac{10}{p}$$
    Cross-multiply: $2ap + 9pd = 20a + 10pd - 10d \implies 2a(p - 10) = d(p - 10)$. Since $p \neq 10$, divide by $(p - 10)$ to get $d = 2a$. Therefore:
    $$\frac{a_{11}}{a_{10}} = \frac{a + 10d}{a + 9d} = \frac{a + 20a}{a + 18a} = \frac{21}{19}$$

---

## Topic 6.3: Geometric Progression (GP), General Term, Sum of $n$ Terms & Infinite GP

### Full Detailed Explanation

#### Everyday Intuition
In an Arithmetic Progression, you **add** the same step every time (₹10, ₹15, ₹20, ₹25, ...). Now suppose instead of adding, a magic photocopier or savings account **multiplies** every amount by the same fixed factor! For example, start with $1$ square paper of area $1$. Cut it in half ($\frac{1}{2}$), then cut the remaining half in half ($\frac{1}{4}$), then $\frac{1}{8}$, then $\frac{1}{16}$, and keep going forever.

- The sequence of pieces $1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{16}, \dots$ is a **Geometric Progression (GP)** because every next term is obtained by **multiplying** by a fixed non-zero constant $r = \frac{1}{2}$ (called the **common ratio**).
- Even more amazing: if you tape together $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} + \dots$ **forever**, the pieces fill the original square of area $1$ **without ever overflowing**! That is why an **infinite GP** with $|r| < 1$ actually adds up to a simple, finite number!

#### Step-by-Step Concept Mechanism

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

1. **Definition of a Geometric Progression (GP):**
   - A sequence of **non-zero** numbers $a_1, a_2, a_3, \dots$ is a **GP** if the ratio of every term to the previous term is a fixed non-zero constant $r$:
     $$\frac{a_{n+1}}{a_n} = r \quad \text{for all } n \ge 1$$
   - $a = a_1 \neq 0$ is the **first term** and $r \neq 0$ is the **common ratio**.
   - **Important rule:** NO term of a GP can be $0$ (you cannot divide by $0$ to form a ratio!).

2. **General Term ($n$th Term) Derivation:**
   - $a_1 = a = ar^0$
   - $a_2 = ar = ar^1$
   - $a_3 = ar^2$
   - Notice the exponent of $r$ is always **one less than the term number**:
     $$a_n = ar^{n-1}$$
   - **Ratio of any two terms ($p$th and $q$th):**
     $$\frac{a_p}{a_q} = \frac{ar^{p-1}}{ar^{q-1}} = r^{p-q}$$
   - **$k$th term from the end of a finite GP with last term $l$:** Read backwards (first term $l$, common ratio $\frac{1}{r}$):
     $$T_k^{\text{end}} = \frac{l}{r^{k-1}} = l \cdot r^{1-k}$$

3. **Sum of the First $n$ Terms ($S_n$) — The Shift-and-Subtract Derivation:**
   - Write $S_n$ and multiply the entire equation by $r$:
     $$S_n = a + ar + ar^2 + \dots + ar^{n-2} + ar^{n-1}$$
     $$rS_n = \qquad ar + ar^2 + \dots + ar^{n-2} + ar^{n-1} + ar^n$$
   - Subtract the two equations! Every middle term cancels cleanly:
     $$(1 - r)S_n = a - ar^n = a(1 - r^n)$$
   - Dividing by $(1 - r)$ (allowed only when **$r \neq 1$**):
     $$S_n = \frac{a(1 - r^n)}{1 - r} \quad (\text{convenient when } |r| < 1) \qquad \text{or} \qquad S_n = \frac{a(r^n - 1)}{r - 1} \quad (\text{convenient when } r > 1)$$
   - **Special case $r = 1$:** Never divide by $1 - 1 = 0$! Simply add $n$ identical copies of $a$:
     $$S_n = na \quad (\text{when } r = 1)$$
   - **In terms of last term $l = ar^{n-1}$:** Since $ar^n = lr$:
     $$S_n = \frac{lr - a}{r - 1} = \frac{a - lr}{1 - r} \quad (r \neq 1)$$

4. **Sum of an Infinite GP ($S_\infty$):**
   - Look at $S_n = \frac{a(1 - r^n)}{1 - r} = \frac{a}{1 - r} - \frac{a}{1 - r}r^n$.
   - What happens to $r^n$ as $n$ grows huge ($n \to \infty$)?
     - If **$|r| < 1$** (i.e., $-1 < r < 1$), multiplying a proper fraction by itself shrinks it to $0$! For example, $(0.5)^{10} \approx 0.00098$, $(0.5)^{20} \approx 0.00000095 \to 0$. Thus $r^n \to 0$, and:
       $$S_\infty = \frac{a}{1 - r} \qquad (\text{ONLY valid when } |r| < 1)$$
     - If **$|r| \ge 1$**, the terms do NOT shrink to $0$, so the infinite sum **does not exist** (it blows up or keeps oscillating, e.g., $1 - 1 + 1 - 1 + \dots$).

5. **Two Classic Applications of GP Sums:**
   - **Repeating decimals as fractions:** Example: $0.\overline{36} = 0.36 + 0.0036 + 0.000036 + \dots$. This is an infinite GP with $a = \frac{36}{100}$ and $r = \frac{1}{100}$, giving $S_\infty = \frac{36/100}{1 - 1/100} = \frac{36}{99} = \frac{4}{11}$!
   - **Repdigit series ($k + kk + kkk + \dots$ to $n$ terms):** Factor out $k$, multiply and divide by $9$, and rewrite $9 = 10 - 1$, $99 = 10^2 - 1$, $999 = 10^3 - 1$, $\dots$:
     $$k + kk + kkk + \dots = \frac{k}{9}\bigl[(10 - 1) + (10^2 - 1) + \dots + (10^n - 1)\bigr] = \frac{k}{9}\left[\frac{10(10^n - 1)}{9} - n\right]$$
   - **Powers-of-terms infinite GP:** If $a, ar, ar^2, \dots$ is an infinite GP ($|r| < 1$), then raising every term to power $m$ gives $a^m, a^m r^m, a^m r^{2m}, \dots$—another infinite GP with first term $a^m$ and common ratio $r^m$! Its sum is $\frac{a^m}{1 - r^m}$!

6. **Even-Index & Odd-Index Subsequences of a GP:**
   - In a GP $a, ar, ar^2, ar^3, \dots$:
     - Odd-positioned terms ($a_1, a_3, a_5, \dots$): first term $a$, common ratio **$r^2$**.
     - Even-positioned terms ($a_2, a_4, a_6, \dots$): first term $ar$, common ratio **$r^2$**.
   - Therefore, for ANY even number of terms ($2m$ terms):
     $$S_{\text{even}} = r \cdot S_{\text{odd}} \implies S_{\text{all}} = (1 + r) \cdot S_{\text{odd}} \implies \frac{S_{\text{all}}}{S_{\text{odd}}} = 1 + r$$
   - That single line solves 2024 Jan's 64-term GP question in **5 seconds**!

#### Formulas, Symbols & Conditions
- $n$th term of a GP ($a \neq 0, r \neq 0, n \in \mathbb{N}$):
$$a_n = ar^{n-1}$$
- $k$th term from the end of a finite GP with last term $l$:
$$T_k^{\text{end}} = \frac{l}{r^{k-1}}$$
- Sum of first $n$ terms of a GP:
$$S_n = \frac{a(r^n - 1)}{r - 1} = \frac{a(1 - r^n)}{1 - r} \quad (r \neq 1), \qquad S_n = na \quad (r = 1)$$
- Sum of an infinite GP (**strict condition: $-1 < r < 1$**):
$$S_\infty = \frac{a}{1 - r}$$
- Sum of $m$th powers of an infinite GP ($|r| < 1, m \in \mathbb{N}$):
$$\sum_{n=0}^{\infty} (ar^n)^m = \frac{a^m}{1 - r^m}$$
- Ratio of total sum to sum of odd-positioned terms in a $2m$-term GP:
$$\frac{S_{\text{all}}}{S_{\text{odd}}} = 1 + r$$

#### Common Mistakes & Traps
- **Trap 1 (Using $S_\infty = \frac{a}{1 - r}$ when $|r| \ge 1$):** Always verify $|r| < 1$ before applying $S_\infty$! When solving a quadratic for $r$ from an infinite GP problem, **reject any root with $|r| \ge 1$** (e.g., reject $r = \frac{3}{2}$ when the other root is $r = \frac{2}{3}$).
- **Trap 2 (Writing $r^n - 1$ with exponent $n - 1$):** The general term has $r^{\mathbf{n-1}}$, while the sum formula has $r^{\mathbf{n}} - 1$! Double-check at $n = 1$: $\frac{a(r^1 - 1)}{r - 1} = a$.
- **Trap 3 (Forgetting the $r = 1$ case):** Whenever dividing by $(r - 1)$, check separately whether $r = 1$ is allowed by the problem statement.
- **Trap 4 (Rebounding ball double-counting):** The very first drop travels **down only once** ($h$); every subsequent bounce goes **up AND down** ($2hr, 2hr^2, \dots$). Total distance $= h + \frac{2hr}{1 - r} = h\left(\frac{1 + r}{1 - r}\right)$, NOT $\frac{2h}{1 - r}$!
- **Trap 5 (Assuming $r > 0$ when $r^2$ is found):** If $r^2 = 9$, then $r = \pm 3$ unless the problem specifies "positive terms" or "increasing GP of positive terms".

#### JEE Main Speed Shortcuts
- **Sum of all $\div$ Sum of odd (even count $2m$):** $\frac{S_{2m}}{S_{\text{odd}}} = 1 + r \implies r = \frac{S_{2m}}{S_{\text{odd}}} - 1$ instantly!
- **Infinite GP + Sum of squares:** If $S = \frac{a}{1 - r}$ and $Q = \frac{a^2}{1 - r^2}$, divide immediately: $\frac{Q}{S} = \frac{a}{1 + r}$. Then combine $a = S(1 - r) = \frac{Q}{S}(1 + r)$ to get $r = \frac{S^2 - Q}{S^2 + Q}$ in one step!
- **Infinite GP + Sum of cubes:** $\frac{S^3}{\sum (ar^n)^3} = \frac{1 - r^3}{(1 - r)^3} = \frac{1 + r + r^2}{(1 - r)^2}$ eliminates $a$ immediately!
- **Midpoint nested shapes:** Joining midpoints of any triangle halves every side ($r_{\text{len}} = \frac{1}{2}$) and quarters every area ($r_{\text{area}} = \frac{1}{4}$). So $P_\infty = 2P_1$ and $Q_\infty = \frac{4}{3}Q_1$!

---

### Solved Examples (Topic 6.3)

#### Example 1 (Basic Foundation)
**Question:** Find the $7$th term and the sum of the first $7$ terms of the GP: $4, 12, 36, 108, \dots$.
**Solution:**
- Step 1: Identify $a = 4$ and $r = \frac{12}{4} = 3$. (Check: $\frac{36}{12} = 3$, $\frac{108}{36} = 3$.)
- Step 2: $a_7 = ar^{7-1} = 4 \cdot 3^6 = 4 \times 729 = 2916$.
- Step 3: Since $r = 3 > 1$, use $S_7 = \frac{a(r^7 - 1)}{r - 1}$:
  $$S_7 = \frac{4(3^7 - 1)}{3 - 1} = 2(2187 - 1) = 2 \times 2186 = 4372$$
- Final Answer: $a_7 = 2916$ and $S_7 = 4372$.

#### Example 2 (Basic Foundation)
**Question:** Express the recurring decimal $0.4\overline{23} = 0.4232323\dots$ as a rational number $\frac{p}{q}$ in lowest terms.
**Solution:**
- Step 1: Split the non-repeating part from the repeating tail:
  $$0.4\overline{23} = 0.4 + 0.023 + 0.00023 + 0.0000023 + \dots$$
- Step 2: The repeating tail is an infinite GP with first term $a = \frac{23}{1000}$ and common ratio $r = \frac{1}{100}$ ($|r| < 1$).
- Step 3: Sum the infinite GP:
  $$S_\infty = \frac{23/1000}{1 - 1/100} = \frac{23/1000}{99/100} = \frac{23}{990}$$
- Step 4: Add $0.4 = \frac{4}{10} = \frac{396}{990}$:
  $$0.4\overline{23} = \frac{396 + 23}{990} = \frac{419}{990}$$
  Since $419$ is prime and does not divide $990$, $\frac{419}{990}$ is in lowest terms!

#### Example 3 (Application)
**Question:** How many terms of the GP $3, 6, 12, 24, \dots$ are needed to give a sum of $3069$?
**Solution:**
- Step 1: Here $a = 3$ and $r = 2$.
- Step 2: Plug into $S_n = \frac{a(r^n - 1)}{r - 1} = 3069$:
  $$\frac{3(2^n - 1)}{2 - 1} = 3069 \implies 3(2^n - 1) = 3069 \implies 2^n - 1 = 1023 \implies 2^n = 1024$$
- Step 3: Recognize $2^{10} = 1024$, so $n = 10$.
- Final Answer: $10$ terms.

#### Example 4 (Application)
**Question:** In an infinite GP of positive terms, the first term exceeds the second term by $2$, and the sum of all terms to infinity is $50$. Find the first term and the common ratio.
**Solution:**
- Step 1: Given $a - ar = 2 \implies a(1 - r) = 2$, and $\frac{a}{1 - r} = 50$ (with $0 < r < 1$).
- Step 2: Multiply the two equations! Notice $(1 - r)$ cancels cleanly:
  $$a(1 - r) \cdot \frac{a}{1 - r} = 2 \times 50 \implies a^2 = 100 \implies a = 10 \quad (\text{since } a > 0)$$
- Step 3: Substitute $a = 10$ into $a(1 - r) = 2$:
  $$10(1 - r) = 2 \implies 1 - r = \frac{1}{5} \implies r = \frac{4}{5}$$
  Check: $|r| = 0.8 < 1$, valid!
- Final Answer: $a = 10$, $r = \frac{4}{5}$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Find the sum of the first $n$ terms of the series $0.7 + 0.77 + 0.777 + \dots$.
**Solution:**
- Step 1: Factor out $\frac{7}{9}$ so every term becomes a string of $9$'s:
  $$S_n = \frac{7}{9}(0.9 + 0.99 + 0.999 + \dots \text{ to } n \text{ terms})$$
- Step 2: Write each term as $1 - \frac{1}{10^k}$:
  $$S_n = \frac{7}{9}\left[\left(1 - \frac{1}{10}\right) + \left(1 - \frac{1}{10^2}\right) + \dots + \left(1 - \frac{1}{10^n}\right)\right]$$
- Step 3: Separate the $n$ ones from the GP:
  $$S_n = \frac{7}{9}\left[n - \left(\frac{1}{10} + \frac{1}{10^2} + \dots + \frac{1}{10^n}\right)\right]$$
- Step 4: Sum the GP with $a = \frac{1}{10}$, $r = \frac{1}{10}$:
  $$\frac{1/10\,(1 - 10^{-n})}{1 - 1/10} = \frac{1}{9}\left(1 - \frac{1}{10^n}\right)$$
- Step 5: Substitute back:
  $$S_n = \frac{7}{9}\left[n - \frac{1}{9}\left(1 - \frac{1}{10^n}\right)\right] = \frac{7}{81}\left(9n - 1 + 10^{-n}\right)$$
  (Quick check at $n = 1$: $\frac{7}{81}(9 - 1 + 0.1) = \frac{7}{81}(8.1) = 0.7$. Exact!)

---

### Try These (Topic 6.3)

1. **[Conceptual]** The $8$th term of the GP $3, 6, 12, 24, \dots$ is:
a) $192$
b) $256$
c) $384$
d) $768$

2. **[Conceptual]** Which term of the GP $2, 2\sqrt{2}, 4, \dots$ is equal to $128$?
a) $12$th
b) $13$th
c) $14$th
d) $15$th

3. **[Conceptual]** The sum of the first $6$ terms of the GP $1, 3, 9, 27, \dots$ is:
a) $364$
b) $365$
c) $728$
d) $243$

4. **[Conceptual]** The sum of the infinite GP $6 + 3 + \frac{3}{2} + \frac{3}{4} + \dots$ is:
a) $9$
b) $10$
c) $11$
d) $12$

5. **[Conceptual]** An infinite geometric series $a + ar + ar^2 + \dots$ ($a \neq 0$) has a finite sum if and only if:
a) $r > 1$
b) $|r| < 1$
c) $r \le 1$
d) $r \ge 0$

6. **[Conceptual]** The repeating decimal $0.\overline{27} = 0.272727\dots$ expressed as a fraction in lowest terms is:
a) $\frac{3}{11}$
b) $\frac{27}{100}$
c) $\frac{9}{33}$
d) $\frac{2}{9}$

7. **[Conceptual]** In a GP, the $3$rd term is $24$ and the $6$th term is $192$. The $10$th term is:
a) $1536$
b) $2048$
c) $3072$
d) $6144$

8. **[Conceptual]** A ball is dropped from a height of $20\text{ m}$ and each time rebounds to $\frac{3}{4}$ of the height from which it fell. The total vertical distance travelled by the ball before coming to rest is:
a) $80\text{ m}$
b) $140\text{ m}$
c) $160\text{ m}$
d) $120\text{ m}$

9. **[Conceptual]** The sum of the first $n$ terms of the series $5 + 55 + 555 + \dots$ is:
a) $\frac{50(10^n - 1)}{81} - \frac{5n}{9}$
b) $\frac{5(10^n - 1)}{9} - 5n$
c) $\frac{50(10^n - 1)}{9} - \frac{5n}{9}$
d) $\frac{5(10^n - 1)}{81} - \frac{n}{9}$

10. **[Conceptual]** If the sum to infinity of a GP is $12$ and its common ratio is $-\frac{1}{3}$, then its first term is:
a) $8$
b) $9$
c) $16$
d) $18$

11. **[JEE Main 2025 Apr]** Let $a_1, a_2, a_3, \dots$ be a G.P. of increasing positive numbers. If $a_3 a_5 = 729$ and $a_2 + a_4 = \frac{111}{4}$, then $24(a_1 + a_2 + a_3)$ is equal to:
a) $131$
b) $130$
c) $129$
d) $128$

12. **[JEE Main 2024 Apr — 06 Apr Shift 2]** Let $ABC$ be an equilateral triangle. A new triangle is formed by joining the middle points of all sides of the triangle $ABC$, and the same process is repeated infinitely many times. If $P$ is the sum of perimeters and $Q$ is the sum of areas of all the triangles formed in this process, then:
a) $P^2 = 6\sqrt{3}Q$
b) $P^2 = 36\sqrt{3}Q$
c) $P = 36\sqrt{3}Q^2$
d) $P^2 = 72\sqrt{3}Q$

13. **[JEE Main 2024 Apr — 09 Apr Shift 2]** Let $a, ar, ar^2, \dots$ be an infinite G.P. If $\sum_{n=0}^{\infty} ar^n = 57$ and $\sum_{n=0}^{\infty} a^3 r^{3n} = 9747$, then $a + 18r$ is equal to:
a) $46$
b) $38$
c) $31$
d) $27$

14. **[JEE Main 2024 Jan — 29 Jan Shift 1]** If in a G.P. of $64$ terms, the sum of all the terms is $7$ times the sum of the odd-positioned terms of the G.P., then the common ratio of the G.P. is equal to:
a) $7$
b) $4$
c) $5$
d) $6$

15. **[JEE Main 2021 Aug — 26 Aug Shift 1]** If the sum of an infinite G.P. $a, ar, ar^2, ar^3, \dots$ is $15$ and the sum of the squares of each of its terms is $150$, then the sum of $ar^2, ar^4, ar^6, \dots$ is:
a) $\frac{5}{2}$
b) $\frac{1}{2}$
c) $\frac{25}{2}$
d) $\frac{9}{2}$

### Answer Key (Topic 6.3)

1. c
2. b
3. a
4. d
5. b
6. a
7. c
8. b
9. a
10. c
11. c
12. b
13. c
14. d
15. b

### Step-by-Step Solutions (Topic 6.3)

1. **c:** Here $a = 3$, $r = 2$. Thus $a_8 = 3 \cdot 2^{8-1} = 3 \cdot 2^7 = 3 \times 128 = 384$.
2. **b:** Here $a = 2$, $r = \frac{2\sqrt{2}}{2} = \sqrt{2}$. Set $2(\sqrt{2})^{n-1} = 128 \implies 2^{(n-1)/2} = 64 = 2^6 \implies \frac{n - 1}{2} = 6 \implies n = 13$.
3. **a:** $S_6 = \frac{1(3^6 - 1)}{3 - 1} = \frac{729 - 1}{2} = \frac{728}{2} = 364$.
4. **d:** Here $a = 6$, $r = \frac{1}{2}$ ($|r| < 1$). Thus $S_\infty = \frac{6}{1 - 1/2} = \frac{6}{1/2} = 12$.
5. **b:** As $n \to \infty$, $r^n \to 0$ if and only if $|r| < 1$ (i.e., $-1 < r < 1$).
6. **a:** $0.\overline{27} = \frac{27}{100} + \frac{27}{10000} + \dots = \frac{27/100}{1 - 1/100} = \frac{27}{99} = \frac{3}{11}$ (reduced to lowest terms).
7. **c:** $\frac{a_6}{a_3} = r^3 = \frac{192}{24} = 8 \implies r = 2$. Then $a_3 = a(2^2) = 24 \implies a = 6$. Therefore $a_{10} = 6 \cdot 2^9 = 6 \times 512 = 3072$.
8. **b:** Initial drop $= 20\text{ m}$. Subsequent up-and-down bounces form $2\left(15 + 15\left(\frac{3}{4}\right) + 15\left(\frac{3}{4}\right)^2 + \dots\right) = 2 \cdot \frac{15}{1 - 3/4} = 2 \times 60 = 120\text{ m}$. Total distance $= 20 + 120 = 140\text{ m}$.
9. **a:** Factor out $\frac{5}{9}$: $S_n = \frac{5}{9}\bigl[(10 - 1) + (10^2 - 1) + \dots + (10^n - 1)\bigr] = \frac{5}{9}\left[\frac{10(10^n - 1)}{9} - n\right] = \frac{50(10^n - 1)}{81} - \frac{5n}{9}$.
10. **c:** $S_\infty = \frac{a}{1 - (-1/3)} = \frac{a}{4/3} = 12 \implies a = 12 \times \frac{4}{3} = 16$.
11. **c:** Let $a_1 = a > 0$ and common ratio $r > 1$ (increasing positive GP).
    - $a_3 a_5 = (ar^2)(ar^4) = a^2 r^6 = (ar^3)^2 = 729 \implies ar^3 = 27$ (positive root).
    - Substitute $ar^3 = 27$ into $a_2 + a_4 = ar + ar^3 = \frac{111}{4}$:
      $$ar = \frac{111}{4} - 27 = \frac{111 - 108}{4} = \frac{3}{4}$$
    - Divide: $\frac{ar^3}{ar} = r^2 = \frac{27}{3/4} = 36 \implies r = 6$ (since $r > 0$).
    - Thus $a = \frac{3/4}{6} = \frac{1}{8}$.
    - Finally: $24(a_1 + a_2 + a_3) = 24a(1 + r + r^2) = 24 \cdot \frac{1}{8}(1 + 6 + 36) = 3 \times 43 = 129$.
12. **b:** Let the side of the initial equilateral triangle $\triangle ABC$ be $s$. Joining midpoints halves the side at every step: sides are $s, \frac{s}{2}, \frac{s}{4}, \dots$.
    - Perimeters form an infinite GP: $P = 3s + \frac{3s}{2} + \frac{3s}{4} + \dots = \frac{3s}{1 - 1/2} = 6s \implies s = \frac{P}{6}$.
    - Areas form an infinite GP with ratio $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$:
      $$Q = \frac{\sqrt{3}}{4}s^2\left(1 + \frac{1}{4} + \frac{1}{16} + \dots\right) = \frac{\sqrt{3}}{4}s^2 \cdot \frac{1}{1 - 1/4} = \frac{\sqrt{3}}{4}s^2 \cdot \frac{4}{3} = \frac{s^2}{\sqrt{3}}$$
    - Substitute $s = \frac{P}{6}$: $Q = \frac{P^2}{36\sqrt{3}} \implies P^2 = 36\sqrt{3}Q$.
13. **c:** Given $\frac{a}{1 - r} = 57$ and $\frac{a^3}{1 - r^3} = 9747$ (with $|r| < 1$). Cube the first equation and divide by the second:
    $$\frac{(1 - r^3)}{(1 - r)^3} = \frac{57^3}{9747} = \frac{3^3 \cdot 19^3}{9747}$$
    Notice $9747 = 19 \times 513 = 19 \times 27 \times 19 = 3^3 \cdot 19^2$, so the ratio simplifies cleanly to $19$!
    $$\frac{1 + r + r^2}{(1 - r)^2} = 19 \implies 1 + r + r^2 = 19(1 - 2r + r^2) \implies 18r^2 - 39r + 18 = 0$$
    Divide by $3$: $6r^2 - 13r + 6 = 0 \implies (3r - 2)(2r - 3) = 0 \implies r = \frac{2}{3}$ or $r = \frac{3}{2}$. Since $|r| < 1$, we must take $r = \frac{2}{3}$. Then $a = 57\left(1 - \frac{2}{3}\right) = 19$, and:
    $$a + 18r = 19 + 18\left(\frac{2}{3}\right) = 19 + 12 = 31$$
14. **d:** Let the GP be $a, ar, ar^2, \dots, ar^{63}$. The odd-positioned terms are $a, ar^2, ar^4, \dots, ar^{62}$ ($32$ terms, ratio $r^2$). Using $S_{\text{all}} = (1 + r)S_{\text{odd}}$ (check directly: $\frac{a(1 - r^{64})}{1 - r} = 7 \cdot \frac{a(1 - r^{64})}{1 - r^2} \implies 1 + r = 7$):
    $$1 + r = 7 \implies r = 6$$
    (Note: $r = 1$ gives $S_{\text{all}} = 64a = 2S_{\text{odd}} \neq 7S_{\text{odd}}$, and $r = -1$ gives $S_{\text{all}} = 0 \neq 7(32a)$, so $r = 6$ is the unique answer.)
15. **b:** Given $\frac{a}{1 - r} = 15$ and $\frac{a^2}{1 - r^2} = 150$. Divide the second equation by the first:
    $$\frac{a}{1 + r} = \frac{150}{15} = 10$$
    Now $a = 15(1 - r) = 10(1 + r) \implies 15 - 15r = 10 + 10r \implies 25r = 5 \implies r = \frac{1}{5}$ (valid since $|r| < 1$). Then $a = 15\left(1 - \frac{1}{5}\right) = 12$.
    Finally, $ar^2 + ar^4 + ar^6 + \dots$ is an infinite GP with first term $ar^2 = \frac{12}{25}$ and common ratio $r^2 = \frac{1}{25}$:
    $$\frac{12/25}{1 - 1/25} = \frac{12/25}{24/25} = \frac{1}{2}$$

---

## Topic 6.4: Properties of GP & Insertion of Geometric Means (GMs)

### Full Detailed Explanation

#### Everyday Intuition
In Topic 6.2, you inserted equally *spaced* fence posts between $a$ and $b$ by **adding** a fixed step $d$ each time. Now imagine setting camera **zoom levels** between $1\times$ and $16\times$ so each button press multiplies the zoom by the **exact same factor** $r$! If you insert $3$ zoom levels between $1\times$ and $16\times$, there are **$3 + 1 = 4$ multiplying steps**: $1 \to 2 \to 4 \to 8 \to 16$ (each step multiplies by $r = 2$).

Notice the gorgeous multiplicative mirror symmetry:
- Outer pair product: $1 \times 16 = 16$.
- Next inner pair product: $2 \times 8 = 16$.
- Middle term squared: $4^2 = 16$.

Every single additive rule from AP becomes a **multiplicative twin** in GP: "add" turns into "multiply", "sum" turns into "product", and "divide by $n + 1$" turns into "take the $(n + 1)$th root"!

#### Step-by-Step Concept Mechanism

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

1. **Condition for Three Non-Zero Numbers to be in GP:**
   - Three non-zero numbers $a, b, c$ are in GP if and only if:
     $$\frac{b}{a} = \frac{c}{b} \iff b^2 = ac$$
   - For two **positive** numbers $a, c > 0$, their positive **Geometric Mean (GM)** is $G = \sqrt{ac}$. (If $a, c$ are both negative, the real GM between them is $-\sqrt{ac}$ so that $a, -\sqrt{ac}, c$ stays real with positive $r$. If $a$ and $c$ have opposite signs, no real GM exists because $ac < 0$!)

2. **Core Transformation Properties of a GP:**
   Suppose $a_1, a_2, a_3, \dots$ is a GP with common ratio $r$.
   - **Multiplying or dividing every term by a non-zero constant $k$** keeps it a GP with the **exact same** common ratio $r$.
   - **Reciprocals** $\frac{1}{a_1}, \frac{1}{a_2}, \frac{1}{a_3}, \dots$ form a GP with common ratio $\frac{1}{r}$.
   - **Raising every term to a constant power $k$** ($a_1^k, a_2^k, a_3^k, \dots$, assuming real values) gives a GP with common ratio $r^k$.
   - **Multiplying or dividing two GPs term by term:** If $\{a_n\}$ (ratio $r_1$) and $\{b_n\}$ (ratio $r_2$) are GPs, then $\{a_n b_n\}$ and $\{a_n / b_n\}$ are GPs with ratios $r_1 r_2$ and $r_1 / r_2$.
   - **Taking terms at equal index jumps:** Subsequences like $a_1, a_3, a_5, \dots$ or $a_2, a_5, a_8, \dots$ are GPs with ratios $r^2$ and $r^3$ respectively.
   - **Logarithm bridge (GP $\leftrightarrow$ AP!):** If all terms $a_1, a_2, a_3, \dots$ are **strictly positive**, taking logarithms (in any base $> 0, \neq 1$) converts the GP into an **AP**:
     $$\log a_1, \; \log a_2, \; \log a_3, \; \dots \text{ is an AP with common difference } d = \log r$$
     (Proof: $\log(a_{n+1}) - \log(a_n) = \log\left(\frac{a_{n+1}}{a_n}\right) = \log r$, constant!)

3. **Equidistant Product Symmetry (The Most Useful GP Property in JEE!):**
   - In a finite GP $a_1, a_2, \dots, a_n$, the **product** of terms equally far from the beginning and end is ALWAYS constant:
     $$a_1 a_n = a_2 a_{n-1} = a_3 a_{n-2} = \dots = a_k a_{n-k+1}$$
   - More generally, if $p + q = u + v$, then **$a_p a_q = a_u a_v$**!
     (For example: $a_1 a_5 = a_2 a_4 = a_3^2$, and $a_3 a_5 = a_4^2 = a_2 a_6$!)
   - **Product of all $n$ terms of a GP:** Multiply $P_n = a_1 a_2 \cdots a_n$ forward and backward to get $P_n^2 = (a_1 a_n)^n$, so:
     $$a_1 a_2 \cdots a_n = \bigl(a_1 a_n\bigr)^{n/2} \quad (\text{for positive GP})$$
   - For an odd number of terms ($n = 2m - 1$), $a_1 a_n = a_m^2$, so the product of all $n$ terms is simply **(middle term)$^n$**!

4. **Symmetric Selection of Terms (When Product Is Given):**
   - **3 terms in GP:** Take $\frac{a}{r}, \; a, \; ar$ (product $= a^3$, common ratio $= r$).
   - **4 terms in GP:** Take $\frac{a}{r^3}, \; \frac{a}{r}, \; ar, \; ar^3$ (product $= a^4$, **common ratio $= r^2$**—careful, NOT $r$!).
   - **5 terms in GP:** Take $\frac{a}{r^2}, \; \frac{a}{r}, \; a, \; ar, \; ar^2$ (product $= a^5$, common ratio $= r$).

5. **Insertion of $n$ Positive Geometric Means (GMs) Between $a > 0$ and $b > 0$:**
   - Insert $G_1, G_2, \dots, G_n$ so that $a, G_1, G_2, \dots, G_n, b$ is a GP of $n + 2$ positive terms.
   - The last term is $b = T_{n+2} = a r^{n+1}$, giving:
     $$r = \left(\frac{b}{a}\right)^{\frac{1}{n+1}}$$
   - The $k$th geometric mean ($1 \le k \le n$) is:
     $$G_k = a r^k = a\left(\frac{b}{a}\right)^{\frac{k}{n+1}} = a^{\frac{n+1-k}{n+1}} \, b^{\frac{k}{n+1}}$$
   - **Product of all $n$ inserted GMs:** By equidistant pairing ($G_1 G_n = G_2 G_{n-1} = \dots = ab$):
     $$G_1 G_2 \cdots G_n = \bigl(\sqrt{ab}\bigr)^n = (ab)^{n/2} = (\text{Single GM of } a \text{ and } b)^n$$

6. **Comparing Two GPs Sharing Endpoints (and Power Rules):**
   - If one GP has $a$ at position $1$ and $b$ at position $3$ ($r_1^2 = \frac{b}{a}$), and another has $a$ at position $1$ and $b$ at position $5$ ($r_2^4 = \frac{b}{a}$), just express both in powers of $\left(\frac{b}{a}\right)$ and equate exponents! That eliminates $a$ and $b$ in 5 seconds!

#### Formulas, Symbols & Conditions
- Single GM between two positive real numbers $a, b > 0$:
$$G = \sqrt{ab}$$
- Insertion of $n$ positive GMs ($G_1, \dots, G_n$) between $a > 0$ and $b > 0$:
$$r = \left(\frac{b}{a}\right)^{\frac{1}{n+1}}, \qquad G_k = a\left(\frac{b}{a}\right)^{\frac{k}{n+1}} \quad (1 \le k \le n)$$
- Product of all $n$ inserted positive GMs:
$$\prod_{k=1}^{n} G_k = (ab)^{n/2} = G^n$$
- Equidistant product property in a GP ($p + q = u + v$):
$$a_p a_q = a_u a_v, \qquad a_p a_q = a_{\frac{p+q}{2}}^2 \text{ (when } p + q \text{ is even)}$$
- Product of first $n$ terms of a positive GP:
$$\prod_{k=1}^{n} a_k = (a_1 a_n)^{n/2} = \bigl(a_1^2 r^{n-1}\bigr)^{n/2}$$
- Logarithm bridge (for $a_k > 0$):
$$\{a_k\} \text{ is a GP} \iff \{\log a_k\} \text{ is an AP}$$

#### Common Mistakes & Traps
- **Trap 1 (Zero term trap in $b^2 = ac$):** When solving $b^2 = ac$ for a variable $x$, **always plug your roots back** to confirm none of the terms become $0$! For example, $x - 2, x + 2, 2x + 4$ gives $x = -2$ as a root of $b^2 = ac$, making the terms $-4, 0, 0$, which is **NOT** a valid GP!
- **Trap 2 (Writing $r = (b/a)^{1/n}$ instead of $(b/a)^{1/(n+1)}$):** Just like AMs, inserting $n$ GMs creates **$n + 1$ steps**, so the exponent is $\frac{1}{n + 1}$!
- **Trap 3 (Using $\frac{a}{r}, a, ar$ blindly when $r$ could be negative or $a_1$ is needed):** If the product of $3$ terms is $-27$, the middle term is $a = -3$ (real cube root). Also if the question asks for the $1$st term, remember it is $\frac{a}{r}$, NOT $a$!
- **Trap 4 (Common ratio of 4 symmetric GP terms is $r^2$, not $r$):** In $\frac{a}{r^3}, \frac{a}{r}, ar, ar^3$, dividing the second by the first gives $r^2$.
- **Trap 5 (Taking the wrong root sign for $G$):** If $a_1, a_2, \dots$ is an alternating GP (e.g., $-16, 8, -4, 2, \dots$), check signs carefully before writing $\sqrt{a_p a_q}$—remember the product of two negative terms is positive, so a positive GM between two negative numbers is only their $\sqrt{a_p a_q}$ magnitude, not necessarily matching the sign of $r$.

#### JEE Main Speed Shortcuts
- **Instant $T_p T_q = T_m^2$ elimination:** Whenever a JEE question gives $T_3 T_5 = k$ and $T_2 + T_6 = s$, immediately write $T_4 = \sqrt{k}$ (for positive GP), express $T_2 = T_4 / r^2$ and $T_6 = T_4 r^2$, and solve the tiny quadratic $t + \frac{1}{t} = \frac{s}{\sqrt{k}}$ where $t = r^2$!
- **Sum-and-product quadratic trick:** If $a_1 a_5 = P$ and $a_2 + a_4 = S$, then since $a_2 a_4 = a_1 a_5 = P$, the numbers $a_2$ and $a_4$ are literally the **two roots of $x^2 - Sx + P = 0$**! Find them in 3 seconds without writing a single $a$ or $r$!
- **Equidistant sum of $T_4 + T_6 + T_8$:** Factor out $T_4$: $T_4(1 + r^2 + r^4)$—you never even need to calculate $a_1$!

---

### Solved Examples (Topic 6.4)

#### Example 1 (Basic Foundation)
**Question:** Insert $3$ positive geometric means between $3$ and $243$, and verify that their product equals $(\sqrt{3 \times 243})^3$.
**Solution:**
- Step 1: Here $a = 3$, $b = 243$, and $n = 3$.
- Step 2: Find $r$:
  $$r = \left(\frac{243}{3}\right)^{\frac{1}{3+1}} = 81^{1/4} = 3 \quad (\text{since } 3^4 = 81)$$
- Step 3: Write the $3$ means: $G_1 = 3 \cdot 3 = 9$, $G_2 = 9 \cdot 3 = 27$, $G_3 = 27 \cdot 3 = 81$. (Check: $3, 9, 27, 81, 243$ is a GP!)
- Step 4: Product $= 9 \times 27 \times 81 = 3^2 \times 3^3 \times 3^4 = 3^9 = 19683$.
- Step 5: Formula check: $(\sqrt{3 \times 243})^3 = (\sqrt{729})^3 = 27^3 = (3^3)^3 = 3^9 = 19683$. Exact match!

#### Example 2 (Basic Foundation)
**Question:** The product of three positive numbers in GP is $216$ and their sum is $21$. Find the three numbers.
**Solution:**
- Step 1: Take the three numbers as $\frac{a}{r}, \; a, \; ar$ ($a > 0, r > 0$).
- Step 2: Product: $\frac{a}{r} \cdot a \cdot ar = a^3 = 216 \implies a = 6$.
- Step 3: Sum:
  $$6\left(\frac{1}{r} + 1 + r\right) = 21 \implies \frac{1}{r} + r = \frac{21}{6} - 1 = \frac{7}{2} - 1 = \frac{5}{2}$$
- Step 4: Multiply by $2r$: $2r^2 - 5r + 2 = 0 \implies (2r - 1)(r - 2) = 0 \implies r = 2$ or $r = \frac{1}{2}$.
- Step 5: Both values yield the same three numbers: $3, 6, 12$. (Check: product $= 216$, sum $= 21$!)

#### Example 3 (Application)
**Question:** In a finite GP of $11$ terms, the $6$th term is $2$. Find the product of all $11$ terms.
**Solution:**
- Step 1: Pair equidistant terms around the middle term $a_6$:
  $$(a_1 a_{11})(a_2 a_{10})(a_3 a_9)(a_4 a_8)(a_5 a_7) \cdot a_6$$
- Step 2: Each of the $5$ pairs equals $a_6^2$ (because $1 + 11 = 2 + 10 = \dots = 12 = 2 \times 6$).
- Step 3: Total product $= (a_6^2)^5 \cdot a_6 = a_6^{11} = 2^{11} = 2048$.
- Final Answer: $2048$.

#### Example 4 (Application)
**Question:** If $a, b, c$ are positive real numbers in GP, prove that $\log_x a, \log_x b, \log_x c$ are in AP for any valid base $x > 0, x \neq 1$. Use this to find $k$ if $2, 6, 18$ are evaluated under $\log_3$.
**Solution:**
- Step 1: Since $a, b, c$ are positive and in GP, $b^2 = ac$.
- Step 2: Take $\log_x$ of both sides:
  $$\log_x(b^2) = \log_x(ac) \implies 2\log_x b = \log_x a + \log_x c$$
- Step 3: That is literally the exact condition for $\log_x a, \log_x b, \log_x c$ to be in AP!
- Step 4: Check with $2, 6, 18$ and base $3$: $\log_3 6 = \log_3 2 + 1$ and $\log_3 18 = \log_3 2 + 2$, an AP with common difference $d = 1 = \log_3 3$!

#### Example 5 (JEE Main Entrance Level)
**Question:** Let $a, b, c$ be positive numbers such that $a, b, c$ are in GP and $a + b + c = 14$. If $a^2 + b^2 + c^2 = 84$, find the three numbers.
**Solution:**
- Step 1: Since $a, b, c$ are in GP, $b^2 = ac$.
- Step 2: Square $(a + b + c)$:
  $$(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$$
  Replace $ca$ with $b^2$:
  $$14^2 = 84 + 2(ab + bc + b^2) = 84 + 2b(a + b + c)$$
- Step 3: Substitute $a + b + c = 14$:
  $$196 = 84 + 2b(14) \implies 28b = 112 \implies b = 4$$
- Step 4: Now $a + c = 14 - 4 = 10$ and $ac = b^2 = 16$. So $a$ and $c$ are the roots of $t^2 - 10t + 16 = 0 \implies (t - 2)(t - 8) = 0 \implies t = 2, 8$.
- Final Answer: The three numbers are $2, 4, 8$ (or $8, 4, 2$).

---

### Try These (Topic 6.4)

1. **[Conceptual]** The positive Geometric Mean between $9$ and $16$ is:
a) $12.5$
b) $12$
c) $14$
d) $10$

2. **[Conceptual]** Three positive numbers in GP have product $216$ and sum $26$. The three numbers are:
a) $2, 6, 18$
b) $3, 6, 12$
c) $1, 6, 19$
d) $4, 6, 9$

3. **[Conceptual]** If three positive geometric means $G_1, G_2, G_3$ are inserted between $2$ and $162$, then $G_2$ equals:
a) $6$
b) $12$
c) $18$
d) $54$

4. **[Conceptual]** If $6$ positive geometric means are inserted between $4$ and $9$, then the product of all $6$ means is:
a) $6^3$
b) $36^6$
c) $13^3$
d) $6^6$

5. **[Conceptual]** In a positive GP of $9$ terms, the $5$th term is $3$. The product of all $9$ terms is:
a) $3^5$
b) $3^9$
c) $3^{18}$
d) $9^3$

6. **[Conceptual]** If $a, b, c$ are positive real numbers in GP, then $\log a, \log b, \log c$ are always in:
a) Arithmetic Progression (AP)
b) Geometric Progression (GP)
c) Neither AP nor GP
d) Constant sequence

7. **[Conceptual]** For what value of $x$ are $x - 2$, $x + 2$, and $2x + 4$ three consecutive terms of a valid GP?
a) $-2$
b) $-2$ or $6$
c) $6$
d) $4$

8. **[Conceptual]** If $G_1, G_2, G_3, G_4$ are $4$ positive geometric means between $3$ and $48$, then $G_1 G_4 + G_2 G_3$ equals:
a) $144$
b) $288$
c) $96$
d) $576$

9. **[Conceptual]** If $a_1, a_2, a_3, \dots$ is a GP of positive terms such that $a_3 a_7 = 64$, then $a_5$ equals:
a) $8$
b) $16$
c) $4$
d) $32$

10. **[Conceptual]** If the product of the first $7$ terms of a positive GP is $128$, then its $4$th term is:
a) $4$
b) $8$
c) $2$
d) $16$

11. **[JEE Main 2025 Jan]** Let $a_1, a_2, a_3, \dots$ be a G.P. of increasing positive terms. If $a_1 a_5 = 28$ and $a_2 + a_4 = 29$, then $a_6$ is equal to:
a) $628$
b) $812$
c) $526$
d) $784$

12. **[JEE Main 2024 Apr — 08 Apr Shift 2]** In an increasing geometric progression of positive terms, the sum of the second and sixth terms is $\frac{70}{3}$ and the product of the third and fifth terms is $49$. Then the sum of the $4$th, $6$th, and $8$th terms is equal to:
a) $96$
b) $91$
c) $84$
d) $78$

13. **[JEE Main 2024 Jan — 30 Jan Shift 2]** Let $a$ and $b$ be two distinct positive real numbers. Let the $11$th term of a G.P., whose first term is $a$ and third term is $b$, be equal to the $p$th term of another G.P., whose first term is $a$ and fifth term is $b$. Then $p$ is equal to:
a) $20$
b) $25$
c) $21$
d) $24$

14. **[JEE Main 2021 Feb — 26 Feb Shift 1]** In an increasing geometric series, the sum of the second and the sixth terms is $\frac{25}{2}$ and the product of the third and fifth terms is $25$. Then the sum of the $4$th, $6$th, and $8$th terms is equal to:
a) $35$
b) $30$
c) $26$
d) $32$

15. **[JEE Main 2023 Apr — 13 Apr Shift 2]** Let $a_1, a_2, a_3, \dots$ be a G.P. of increasing positive numbers. Let the sum of its $6$th and $8$th terms be $2$ and the product of its $3$rd and $5$th terms be $\frac{1}{9}$. Then $6(a_2 + a_4)(a_4 + a_6)$ is equal to:
a) $3$
b) $3\sqrt{3}$
c) $2$
d) $2\sqrt{2}$

### Answer Key (Topic 6.4)

1. b
2. a
3. c
4. d
5. b
6. a
7. c
8. b
9. a
10. c
11. d
12. b
13. c
14. a
15. a

### Step-by-Step Solutions (Topic 6.4)

1. **b:** Positive GM $= \sqrt{9 \times 16} = \sqrt{144} = 12$.
2. **a:** Take $\frac{a}{r}, a, ar$. Product $= a^3 = 216 \implies a = 6$. Sum $= 6\left(\frac{1}{r} + 1 + r\right) = 26 \implies r + \frac{1}{r} = \frac{10}{3} \implies 3r^2 - 10r + 3 = 0 \implies (3r - 1)(r - 3) = 0 \implies r = 3$ or $\frac{1}{3}$. The three numbers are $2, 6, 18$.
3. **c:** $r = \left(\frac{162}{2}\right)^{1/4} = 81^{1/4} = 3$. Then $G_2 = a r^2 = 2 \cdot 3^2 = 2 \times 9 = 18$.
4. **d:** Product of $n$ positive GMs $= (\sqrt{ab})^n = (\sqrt{4 \times 9})^6 = 6^6$.
5. **b:** Equidistant pairing around $a_5$ gives $(a_1 a_9)(a_2 a_8)(a_3 a_7)(a_4 a_6)a_5 = (a_5^2)^4 a_5 = a_5^9 = 3^9$.
6. **a:** $b^2 = ac \implies 2\log b = \log a + \log c$, which is the exact condition for an AP.
7. **c:** Set $(x + 2)^2 = (x - 2)(2x + 4) \implies x^2 + 4x + 4 = 2x^2 - 8 \implies x^2 - 4x - 12 = 0 \implies (x - 6)(x + 2) = 0 \implies x = 6$ or $-2$. Testing $x = -2$ yields $-4, 0, 0$, which is NOT a valid GP (zero terms are forbidden!). Testing $x = 6$ yields $4, 8, 16$ (valid GP with $r = 2$).
8. **b:** By equidistant product symmetry, $G_1 G_4 = 3 \times 48 = 144$ and $G_2 G_3 = 3 \times 48 = 144$. Thus $G_1 G_4 + G_2 G_3 = 144 + 144 = 288$.
9. **a:** Since $3 + 7 = 10 = 2(5)$, $a_5^2 = a_3 a_7 = 64$. Because all terms are positive, $a_5 = 8$.
10. **c:** Product of first $7$ terms $= a_4^7 = 128 = 2^7 \implies a_4 = 2$.
11. **d:** By equidistant product symmetry in a GP, $a_2 a_4 = a_1 a_5 = 28$. We also know $a_2 + a_4 = 29$. Thus $a_2$ and $a_4$ are the roots of:
    $$t^2 - 29t + 28 = 0 \implies (t - 1)(t - 28) = 0$$
    Since the GP is **increasing** and positive, $a_2 < a_4$, so $a_2 = 1$ and $a_4 = 28$. Then $r^2 = \frac{a_4}{a_2} = 28$, and:
    $$a_6 = a_4 \cdot r^2 = 28 \times 28 = 784$$
12. **b:** Let $T_n = ar^{n-1}$ with $a > 0, r > 1$.
    - $T_3 T_5 = T_4^2 = 49 \implies T_4 = ar^3 = 7$ (positive terms).
    - Express $T_2 = \frac{T_4}{r^2}$ and $T_6 = T_4 r^2$. Substitute into $T_2 + T_6 = \frac{70}{3}$:
      $$7\left(\frac{1}{r^2} + r^2\right) = \frac{70}{3} \implies r^2 + \frac{1}{r^2} = \frac{10}{3}$$
    - Let $t = r^2$: $3t^2 - 10t + 3 = 0 \implies (3t - 1)(t - 3) = 0 \implies t = 3$ or $\frac{1}{3}$. Since the GP is increasing, $r > 1 \implies r^2 = 3$.
    - Therefore:
      $$T_4 + T_6 + T_8 = T_4(1 + r^2 + r^4) = 7(1 + 3 + 9) = 7 \times 13 = 91$$
13. **c:**
    - First GP: $t_1 = a$, $t_3 = ar_1^2 = b \implies r_1^2 = \frac{b}{a}$. Thus $t_{11} = a r_1^{10} = a(r_1^2)^5 = a\left(\frac{b}{a}\right)^5$.
    - Second GP: $T_1 = a$, $T_5 = ar_2^4 = b \implies r_2 = \left(\frac{b}{a}\right)^{1/4}$ (positive ratio for positive terms). Thus $T_p = a r_2^{p-1} = a\left(\frac{b}{a}\right)^{(p-1)/4}$.
    - Set $t_{11} = T_p$ (with $a, b > 0, a \neq b$ so $\frac{b}{a} \neq 1$):
      $$5 = \frac{p - 1}{4} \implies p - 1 = 20 \implies p = 21$$
14. **a:** Let $T_n = ar^{n-1}$ (increasing positive terms, $r > 1$).
    - $T_3 T_5 = T_4^2 = 25 \implies T_4 = ar^3 = 5$ (if $T_4 = -5$, the sum $T_2 + T_6 = -5(r^{-2} + r^2) < 0$, impossible since $\frac{25}{2} > 0$).
    - Substitute $T_2 = \frac{5}{r^2}$ and $T_6 = 5r^2$ into $T_2 + T_6 = \frac{25}{2}$:
      $$5\left(\frac{1}{r^2} + r^2\right) = \frac{25}{2} \implies r^2 + \frac{1}{r^2} = \frac{5}{2}$$
    - Let $t = r^2$: $2t^2 - 5t + 2 = 0 \implies (2t - 1)(t - 2) = 0 \implies r^2 = 2$ (since increasing, $r > 1$).
    - Therefore:
      $$T_4 + T_6 + T_8 = T_4(1 + r^2 + r^4) = 5(1 + 2 + 4) = 5 \times 7 = 35$$
15. **a:** Let $a_n = ar^{n-1}$ with $a > 0, r > 1$.
    - $a_3 a_5 = a_4^2 = \frac{1}{9} \implies a_4 = ar^3 = \frac{1}{3}$.
    - Express $a_6 = a_4 r^2 = \frac{r^2}{3}$ and $a_8 = a_4 r^4 = \frac{r^4}{3}$. Substitute into $a_6 + a_8 = 2$:
      $$\frac{r^2 + r^4}{3} = 2 \implies r^4 + r^2 - 6 = 0 \implies (r^2 + 3)(r^2 - 2) = 0 \implies r^2 = 2$$
    - Now $a_2 = \frac{a_4}{r^2} = \frac{1}{6}$, $a_4 = \frac{1}{3}$, and $a_6 = a_4 r^2 = \frac{2}{3}$.
    - Compute:
      $$6(a_2 + a_4)(a_4 + a_6) = 6\left(\frac{1}{6} + \frac{1}{3}\right)\left(\frac{1}{3} + \frac{2}{3}\right) = 6\left(\frac{1}{2}\right)(1) = 3$$

---

## Topic 6.5: Relation Between A.M. and G.M. (AM–GM Inequality), Optimization & Mixed AP–GP Problems

### Full Detailed Explanation

#### Everyday Intuition
Suppose someone gives you a rope of fixed length $40\text{ m}$ to fence a rectangular garden. You could make it very skinny ($1\text{ m} \times 19\text{ m}$, area $= 19\text{ m}^2$), moderately wide ($5\text{ m} \times 15\text{ m}$, area $= 75\text{ m}^2$), or a perfect **square** ($10\text{ m} \times 10\text{ m}$, area $= 100\text{ m}^2$).

Notice what just happened! While the **average** of length and width ($\frac{L + W}{2} = 10$, the **AM**) stayed fixed at $10$, the square root of the area ($\sqrt{LW}$, the **GM**) was $4.36$, then $8.66$, and reached its **maximum** value of $10$ **only when $L = W$**!

That single garden experiment captures the famous **AM–GM Inequality**—one of the cleanest, fastest tools in all of JEE Main Mathematics for finding minimum and maximum values *without calculus*!

#### Step-by-Step Concept Mechanism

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

1. **AM–GM Inequality for Two Positive Numbers ($a, b > 0$):**
   - Let $A = \frac{a + b}{2}$ and $G = \sqrt{ab}$. Subtract them:
     $$A - G = \frac{a + b}{2} - \sqrt{ab} = \frac{a - 2\sqrt{ab} + b}{2} = \frac{(\sqrt{a} - \sqrt{b})^2}{2} \ge 0$$
   - Because a real square is never negative, **$A \ge G$** always!
   - **Equality condition:** $A = G \iff (\sqrt{a} - \sqrt{b})^2 = 0 \iff \mathbf{a = b}$. (For two *distinct* positive numbers, the strict inequality $A > G$ holds!)
   - **Visual check (semicircle above):** Diameter $= a + b$, so radius $R = \frac{a + b}{2} = A$. By right-triangle similarity in a semicircle, the perpendicular height equals $\sqrt{ab} = G$. Since the radius (hypotenuse of right triangle) is always $\ge$ the vertical leg, $A \ge G$!

2. **Quadratic Equation From AM and GM:**
   - If two positive numbers $a$ and $b$ have Arithmetic Mean $A$ and Geometric Mean $G$, then their **sum** is $a + b = 2A$ and their **product** is $ab = G^2$.
   - Therefore, $a$ and $b$ are literally the two roots of the Class 10 quadratic equation:
     $$x^2 - 2Ax + G^2 = 0$$
   - Solving by the quadratic formula gives the exact pair:
     $$a, b = A \pm \sqrt{A^2 - G^2}$$
     Notice the expression under the square root is real **if and only if $A^2 \ge G^2 \iff A \ge G$**!

3. **Generalized AM–GM Inequality ($n$ Positive Numbers):**
   - For ANY $n$ **strictly positive** real numbers $x_1, x_2, \dots, x_n > 0$:
     $$\frac{x_1 + x_2 + \dots + x_n}{n} \ge \bigl(x_1 x_2 \cdots x_n\bigr)^{1/n}$$
   - **Equality holds if and only if $x_1 = x_2 = \dots = x_n$.**
   - **Two super-important optimization consequences:**
     - If the **sum** $x_1 + \dots + x_n = S$ is constant, the **product** $x_1 \cdots x_n$ is **maximized** when all $x_i$ are equal ($x_i = \frac{S}{n}$), giving max product $= \left(\frac{S}{n}\right)^n$.
     - If the **product** $x_1 \cdots x_n = P$ is constant, the **sum** $x_1 + \dots + x_n$ is **minimized** when all $x_i$ are equal ($x_i = P^{1/n}$), giving min sum $= n P^{1/n}$.

4. **The Power-Splitting Trick (Weighted AM–GM Made Simple!):**
   - Suppose $a, b, c > 0$ with $a + b + c = 12$ and you want the **maximum value of $a^2 b^3 c$**.
   - **Trap:** You CANNOT make $a = b = c = 4$ because the exponents $2, 3, 1$ are unequal!
   - **Exact trick:** Split each variable into equal copies matching its **exponent**:
     - Split $a$ into $2$ equal pieces: $\frac{a}{2}, \frac{a}{2}$.
     - Split $b$ into $3$ equal pieces: $\frac{b}{3}, \frac{b}{3}, \frac{b}{3}$.
     - Keep $c$ as $1$ piece: $c$.
   - Total pieces $= 2 + 3 + 1 = 6$, and their **sum is still $a + b + c = 12$**! Now apply ordinary AM–GM to these $6$ positive pieces:
     $$\frac{\frac{a}{2} + \frac{a}{2} + \frac{b}{3} + \frac{b}{3} + \frac{b}{3} + c}{6} \ge \left[\left(\frac{a}{2}\right)^2 \left(\frac{b}{3}\right)^3 c\right]^{1/6}$$
     $$2 \ge \left(\frac{a^2 b^3 c}{2^2 \cdot 3^3}\right)^{1/6} \implies a^2 b^3 c \le 2^6 \cdot 4 \cdot 27 = 6912$$
   - Equality holds when all pieces match: $\frac{a}{2} = \frac{b}{3} = c = 2 \implies a = 4, b = 6, c = 2$!

5. **The Reciprocal Rule ($x + \frac{1}{x}$) — Watch the Sign of $x$!**
   - If **$x > 0$**: AM–GM applies directly:
     $$\frac{x + \frac{1}{x}}{2} \ge \sqrt{x \cdot \frac{1}{x}} = 1 \implies x + \frac{1}{x} \ge 2 \quad (\text{equality at } x = 1)$$
   - If **$x < 0$**: AM–GM CANNOT be applied to negative numbers! Instead let $t = -x > 0$. Then $x + \frac{1}{x} = -\left(t + \frac{1}{t}\right) \le -2$ (equality at $x = -1$).
   - **Combined range for ALL non-zero real $x$:**
     $$x + \frac{1}{x} \in (-\infty, -2] \cup [2, \infty) = \mathbb{R} - (-2, 2)$$

6. **Mixed AP–GP Strategy:**
   - Whenever a problem mixes AP and GP (e.g., "$a, b, c$ are in AP and $a + 1, b, c + 3$ are in GP", or "$2, p, q$ are terms of GP and also $7$th, $8$th, $13$th terms of AP"):
     1. Reduce the **AP terms first** using $a, a + d, \dots$ (or symmetric $b - d, b, b + d$ when the sum/AM is given!).
     2. Plug them into the **GP condition** $T_{\text{mid}}^2 = T_{\text{left}} \cdot T_{\text{right}}$ to get a single clean quadratic!
     3. Check every root against **non-constant**, **$a > 10$**, **$q \neq 2$**, or **positive term** conditions to reject fake roots!

#### Formulas, Symbols & Conditions
- AM–GM inequality for two positive real numbers ($a, b > 0$):
$$\frac{a + b}{2} \ge \sqrt{ab} \quad (\text{equality iff } a = b)$$
- Two positive numbers recovered from their AM ($A$) and GM ($G$):
$$x^2 - 2Ax + G^2 = 0 \implies a, b = A \pm \sqrt{A^2 - G^2} \quad (A \ge G > 0)$$
- Generalized AM–GM for $n$ positive real numbers ($x_1, \dots, x_n > 0$):
$$\frac{x_1 + x_2 + \dots + x_n}{n} \ge (x_1 x_2 \cdots x_n)^{1/n} \quad (\text{equality iff } x_1 = x_2 = \dots = x_n)$$
- Power-splitting rule (for $x_1, \dots, x_m > 0$ and positive integers $p_1, \dots, p_m$ with $P = p_1 + \dots + p_m$):
$$\left(\frac{x_1}{p_1}\right)^{p_1} \left(\frac{x_2}{p_2}\right)^{p_2} \cdots \left(\frac{x_m}{p_m}\right)^{p_m} \le \left(\frac{x_1 + x_2 + \dots + x_m}{P}\right)^P$$
- Reciprocal range ($x \in \mathbb{R} \setminus \{0\}$):
$$x + \frac{1}{x} \ge 2 \ (x > 0), \qquad x + \frac{1}{x} \le -2 \ (x < 0)$$
- Relationship between sums of inserted AMs and product of inserted GMs between $a, b > 0$:
$$\frac{A_1 + A_2 + \dots + A_n}{n} = A = \frac{a + b}{2} \ge \sqrt{ab} = G = (G_1 G_2 \cdots G_n)^{1/n}$$

#### Common Mistakes & Traps
- **Trap 1 (Applying AM–GM to negative or zero numbers):** Writing $x + \frac{1}{x} \ge 2$ for ALL real $x \neq 0$ is **FALSE**! At $x = -1$, $x + \frac{1}{x} = -2$. Always verify every term inside AM–GM is **strictly positive**!
- **Trap 2 (Achieving equality simultaneously):** If you apply AM–GM separately to two sums (like $4(4^x + 4^{-x})$ and $16^x + 16^{-x}$), the stated minimum is valid **only if equality happens at the EXACT SAME $x$** for both parts! (Here both hit equality at $x = 0$, so the sum achieves its minimum!)
- **Trap 3 (Forgetting the weights in $a^p b^q$):** Maximizing $a^5 b^3 c^2 d$ with $a + b + c + d = 11$ happens at $a : b : c : d = 5 : 3 : 2 : 1$ (so $a = 5, b = 3, c = 2, d = 1$), NOT at $a = b = c = d = \frac{11}{4}$!
- **Trap 4 (Not rejecting constant AP/GP root):** In mixed AP–GP problems, $d = 0$ or $r = 1$ almost always shows up as a trivial algebraic root—always check if the problem says "distinct", "$q \neq 2$", or "non-constant".
- **Trap 5 (Forgetting to check AM $\ge$ GM for two numbers' roots):** A quadratic with positive roots is valid only if $A \ge G$.

#### JEE Main Speed Shortcuts
- **Instant weighted-max rule:** To maximize $x_1^{p_1} x_2^{p_2} \cdots x_m^{p_m}$ subject to $x_1 + \dots + x_m = S$ ($x_i > 0$), simply set $x_i = S \cdot \frac{p_i}{p_1 + \dots + p_m}$ and plug straight into the product!
- **Sum of a $3$-term GP with product $P = t^3$:** The sum is $S = t\left(r + \frac{1}{r} + 1\right)$. Since $r + \frac{1}{r} \notin (-2, 2)$, the excluded open interval for $S$ is immediately between $t(-2 + 1) = -t$ and $t(2 + 1) = 3t$ (if $t > 0$)!
- **Sum of $n$ AMs & product of $n$ GMs:** Remember $A_1 + A_n = a + b$ (so $A_1 + A_2 = a + b$ for $2$ AMs) and $G_1 G_3 = ab$ (for $3$ GMs, $G_1 = a^{3/4}b^{1/4}$, $G_2 = a^{1/2}b^{1/2}$, $G_3 = a^{1/4}b^{3/4}$). Substituting $a, b$ takes 10 seconds!

---

### Solved Examples (Topic 6.5)

#### Example 1 (Basic Foundation)
**Question:** Find the two positive numbers whose Arithmetic Mean is $13$ and Geometric Mean is $5$.
**Solution:**
- Step 1: Here $A = 13$ and $G = 5$ (check: $13 \ge 5$, valid!).
- Step 2: Sum $= 2A = 26$, product $= G^2 = 25$.
- Step 3: Form the quadratic $x^2 - 26x + 25 = 0$.
- Step 4: Factor: $(x - 1)(x - 25) = 0 \implies x = 1$ or $x = 25$.
- Final Answer: The two numbers are $1$ and $25$.

#### Example 2 (Basic Foundation)
**Question:** Find the minimum value of $f(x) = 4x + \frac{9}{x}$ for $x > 0$, and state the value of $x$ where this minimum occurs.
**Solution:**
- Step 1: Since $x > 0$, both $4x$ and $\frac{9}{x}$ are strictly positive.
- Step 2: Apply AM–GM:
  $$\frac{4x + \frac{9}{x}}{2} \ge \sqrt{4x \cdot \frac{9}{x}} = \sqrt{36} = 6 \implies 4x + \frac{9}{x} \ge 12$$
- Step 3: Equality occurs when $4x = \frac{9}{x} \implies x^2 = \frac{9}{4} \implies x = \frac{3}{2}$ (since $x > 0$).
- Final Answer: Minimum value is $12$, attained at $x = \frac{3}{2}$.

#### Example 3 (Application)
**Question:** If $a, b, c$ are positive real numbers, prove that $(a + b)(b + c)(c + a) \ge 8abc$, and find when equality holds.
**Solution:**
- Step 1: Apply AM–GM to each pair of positive numbers:
  $$a + b \ge 2\sqrt{ab}, \qquad b + c \ge 2\sqrt{bc}, \qquad c + a \ge 2\sqrt{ca}$$
- Step 2: Since all six quantities are strictly positive, multiply the three inequalities:
  $$(a + b)(b + c)(c + a) \ge 8\sqrt{(ab)(bc)(ca)} = 8\sqrt{a^2 b^2 c^2} = 8abc$$
- Step 3: Equality requires $a = b$, $b = c$, and $c = a$ simultaneously, i.e., $a = b = c$.

#### Example 4 (Application)
**Question:** If $x > 0, y > 0$ and $2x + 3y = 18$, find the maximum value of $x^2 y^4$.
**Solution:**
- Step 1: Split the fixed sum $2x + 3y = 18$ into pieces matching the exponents ($2$ for $x$, $4$ for $y$):
  - Split $2x$ into $2$ equal pieces: $x, x$.
  - Split $3y$ into $4$ equal pieces: $\frac{3y}{4}, \frac{3y}{4}, \frac{3y}{4}, \frac{3y}{4}$.
- Step 2: Total pieces $= 2 + 4 = 6$, sum $= 18$. Apply AM–GM:
  $$\frac{x + x + \frac{3y}{4} + \frac{3y}{4} + \frac{3y}{4} + \frac{3y}{4}}{6} \ge \left[x^2 \left(\frac{3y}{4}\right)^4\right]^{1/6}$$
  $$3 \ge \left(\frac{81 x^2 y^4}{256}\right)^{1/6} \implies \frac{81 x^2 y^4}{256} \le 3^6 = 729$$
- Step 3: Solve for $x^2 y^4$:
  $$x^2 y^4 \le \frac{729 \times 256}{81} = 9 \times 256 = 2304$$
- Step 4: Check equality: $x = \frac{3y}{4} = 3 \implies x = 3, y = 4$, giving $2(3) + 3(4) = 18$ and $3^2 \cdot 4^4 = 9 \times 256 = 2304$!
- Final Answer: $2304$.

#### Example 5 (JEE Main Entrance Level)
**Question:** Three positive numbers $a, b, c$ are in AP. If $a + b + c = 18$ and $a + 1, \; b + 1, \; c + 3$ are in GP, find all possible values of $a, b, c$.
**Solution:**
- Step 1: Write $a, b, c$ symmetrically as $b - d, \; b, \; b + d$.
- Step 2: Sum: $3b = 18 \implies b = 6$. So $a = 6 - d$, $b = 6$, $c = 6 + d$.
- Step 3: The three GP terms become $(7 - d), \; 7, \; (9 + d)$.
- Step 4: Apply $T_{\text{mid}}^2 = T_{\text{left}} \cdot T_{\text{right}}$:
  $$7^2 = (7 - d)(9 + d) \implies 49 = 63 + 7d - 9d - d^2 \implies d^2 + 2d - 14 = 0$$
  Solving by the quadratic formula gives $d = -1 \pm \sqrt{15}$. Check positivity of $a, b, c$:
  - If $d = -1 + \sqrt{15} \approx 2.87$: $a \approx 3.13 > 0$, $b = 6 > 0$, $c \approx 8.87 > 0$ (valid!).
  - If $d = -1 - \sqrt{15} \approx -4.87$: $a \approx 10.87 > 0$, $b = 6 > 0$, $c \approx 1.13 > 0$ (valid!).
- Step 5: Verify GP terms for $d = -1 + \sqrt{15}$: $(8 - \sqrt{15})(8 + \sqrt{15}) = 64 - 15 = 49 = 7^2$. Exact!
- Final Answer: $(7 - \sqrt{15}, 6, 5 + \sqrt{15})$ and $(7 + \sqrt{15}, 6, 5 - \sqrt{15})$.

---

### Try These (Topic 6.5)

1. **[Conceptual]** For any two positive real numbers $a$ and $b$ with Arithmetic Mean $A$ and Geometric Mean $G$, which statement is ALWAYS true?
a) $A > G$
b) $A \ge G$, with equality if and only if $a = b$
c) $A \le G$, with equality if and only if $a = b$
d) $A^2 + G^2 = ab$

2. **[Conceptual]** If the Arithmetic Mean and Geometric Mean of two positive numbers are $10$ and $8$ respectively, then the two numbers are:
a) $4$ and $16$
b) $6$ and $14$
c) $2$ and $18$
d) $8$ and $12$

3. **[Conceptual]** The minimum value of $x + \frac{9}{x}$ for $x > 0$ is:
a) $3$
b) $5$
c) $6$
d) $9$

4. **[Conceptual]** For $x \in \mathbb{R} \setminus \{0\}$, the range of the expression $x + \frac{1}{x}$ is:
a) $[2, \infty)$
b) $[-2, 2]$
c) $(-\infty, \infty)$
d) $(-\infty, -2] \cup [2, \infty)$

5. **[Conceptual]** If $a, b, c > 0$ and $a + b + c = 12$, then the maximum possible value of $abc$ is:
a) $48$
b) $64$
c) $36$
d) $108$

6. **[Conceptual]** If $x, y > 0$ satisfy $xy = 25$, then the minimum value of $x + 4y$ is:
a) $20$
b) $10$
c) $25$
d) $40$

7. **[Conceptual]** For all real values of $x \in \mathbb{R}$, the minimum value of $3^x + 3^{2-x}$ is:
a) $3$
b) $9$
c) $6$
d) $2\sqrt{3}$

8. **[Conceptual]** For any positive real numbers $a, b, c > 0$, the minimum value of $(a + b + c)\left(\frac{1}{a} + \frac{1}{b} + \frac{1}{c}\right)$ is:
a) $6$
b) $9$
c) $3$
d) $1$

9. **[Conceptual]** If $x > 0, y > 0$ and $x + y = 10$, then the maximum possible value of $x^2 y^3$ is:
a) $2500$
b) $3125$
c) $3456$
d) $4096$

10. **[Conceptual]** Let $A_1, A_2$ be two arithmetic means and $G_1$ be the single positive geometric mean between two distinct positive numbers $a$ and $b$. Then:
a) $A_1 + A_2 > 2G_1$
b) $A_1 + A_2 < 2G_1$
c) $A_1 + A_2 = 2G_1$
d) $A_1 + A_2 = G_1^2$

11. **[JEE Main 2026 Jan — 28 Jan Shift 1]** In a G.P., if the product of the first three terms is $27$ and the set of all possible values for the sum of its first three terms is $\mathbb{R} - (a, b)$, then $a^2 + b^2$ is equal to:
a) $72$
b) $82$
c) $90$
d) $100$

12. **[JEE Main 2024 Apr — 05 Apr Shift 2]** For $x \ge 0$, the least value of $K$, for which $4^{1+x} + 4^{1-x}$, $\frac{K}{2}$, and $16^x + 16^{-x}$ are three consecutive terms of an A.P., is equal to:
a) $8$
b) $4$
c) $10$
d) $16$

13. **[JEE Main 2023 Apr — 15 Apr Shift 1]** Let $A_1$ and $A_2$ be two arithmetic means and $G_1, G_2, G_3$ be three geometric means of two distinct positive numbers. Then $G_1^4 + G_2^4 + G_3^4 + G_1^2 G_3^2$ is equal to:
a) $(A_1 + A_2)^2 G_1 G_3$
b) $2(A_1 + A_2) G_1 G_3$
c) $(A_1 + A_2) G_1^2 G_3^2$
d) $2(A_1 + A_2) G_1^2 G_3^2$

14. **[JEE Main 2023 Apr — 11 Apr Shift 2]** Let $a, b, c$ and $d$ be positive real numbers such that $a + b + c + d = 11$. If the maximum value of $a^5 b^3 c^2 d$ is $3750\beta$, then the value of $\beta$ is:
a) $90$
b) $110$
c) $55$
d) $108$

15. **[JEE Main 2021 Feb — 25 Feb Shift 2]** The minimum value of $f(x) = a^{ax} + a^{1-ax}$, where $a, x \in \mathbb{R}$ and $a > 0$, is equal to:
a) $a + \frac{1}{a}$
b) $a + 1$
c) $2a$
d) $2\sqrt{a}$

### Answer Key (Topic 6.5)

1. b
2. a
3. c
4. d
5. b
6. a
7. c
8. b
9. c
10. a
11. c
12. c
13. a
14. a
15. d

### Step-by-Step Solutions (Topic 6.5)

1. **b:** $A - G = \frac{(\sqrt{a} - \sqrt{b})^2}{2} \ge 0$, so $A \ge G$ always, with equality if and only if $a = b$.
2. **a:** Sum $= 2A = 20$, product $= G^2 = 64$. Solve $x^2 - 20x + 64 = 0 \implies (x - 4)(x - 16) = 0 \implies x = 4, 16$.
3. **c:** Since $x > 0$, AM–GM gives $\frac{x + 9/x}{2} \ge \sqrt{x \cdot \frac{9}{x}} = 3 \implies x + \frac{9}{x} \ge 6$ (equality at $x = 3$).
4. **d:** For $x > 0$, $x + \frac{1}{x} \ge 2$. For $x < 0$, write $t = -x > 0$: $x + \frac{1}{x} = -\left(t + \frac{1}{t}\right) \le -2$. Combined range is $(-\infty, -2] \cup [2, \infty)$.
5. **b:** By AM–GM: $\frac{a + b + c}{3} \ge (abc)^{1/3} \implies 4 \ge (abc)^{1/3} \implies abc \le 64$ (equality at $a = b = c = 4$).
6. **a:** By AM–GM: $\frac{x + 4y}{2} \ge \sqrt{4xy} = \sqrt{100} = 10 \implies x + 4y \ge 20$ (equality at $x = 4y = 10$, i.e., $x = 10, y = 2.5$).
7. **c:** Both $3^x$ and $3^{2-x}$ are strictly positive for every $x \in \mathbb{R}$. By AM–GM:
   $$3^x + 3^{2-x} \ge 2\sqrt{3^x \cdot 3^{2-x}} = 2\sqrt{3^2} = 2 \times 3 = 6$$
   Equality holds when $x = 2 - x \implies x = 1$.
8. **b:** Apply AM–GM twice: $a + b + c \ge 3(abc)^{1/3}$ and $\frac{1}{a} + \frac{1}{b} + \frac{1}{c} \ge 3\left(\frac{1}{abc}\right)^{1/3}$. Multiply them:
   $$(a + b + c)\left(\frac{1}{a} + \frac{1}{b} + \frac{1}{c}\right) \ge 9$$
   Equality holds at $a = b = c$.
9. **c:** Split $x$ into $2$ equal parts ($\frac{x}{2}, \frac{x}{2}$) and $y$ into $3$ equal parts ($\frac{y}{3}, \frac{y}{3}, \frac{y}{3}$). Total $= 5$ positive terms with sum $x + y = 10$. By AM–GM:
   $$\frac{10}{5} \ge \left[\left(\frac{x}{2}\right)^2\left(\frac{y}{3}\right)^3\right]^{1/5} \implies 2^5 = 32 \ge \frac{x^2 y^3}{4 \times 27} \implies x^2 y^3 \le 32 \times 108 = 3456$$
   Equality holds at $x = 4, y = 6$.
10. **a:** By AM symmetry, $A_1 + A_2 = a + b$. Since $a$ and $b$ are **distinct** positive numbers, strict AM–GM gives $\frac{a + b}{2} > \sqrt{ab} = G_1 \implies A_1 + A_2 > 2G_1$.
11. **c:** Let the first three terms of the GP be $\frac{t}{r}, \; t, \; tr$ ($t, r \in \mathbb{R} \setminus \{0\}$). Product $= t^3 = 27 \implies t = 3$. Sum of the first three terms is:
    $$S = \frac{3}{r} + 3 + 3r = 3\left(r + \frac{1}{r} + 1\right)$$
    Using the reciprocal range $r + \frac{1}{r} \in (-\infty, -2] \cup [2, \infty)$:
    - For $r > 0$: $r + \frac{1}{r} \ge 2 \implies S \ge 3(2 + 1) = 9$.
    - For $r < 0$: $r + \frac{1}{r} \le -2 \implies S \le 3(-2 + 1) = -3$.
    Thus the set of all possible sums is $(-\infty, -3] \cup [9, \infty) = \mathbb{R} - (-3, 9)$. Comparing with $\mathbb{R} - (a, b)$ gives $a = -3$ and $b = 9$, so:
    $$a^2 + b^2 = (-3)^2 + 9^2 = 9 + 81 = 90$$
12. **c:** By the AP condition $2(\text{middle}) = \text{first} + \text{last}$:
    $$2\left(\frac{K}{2}\right) = K = \bigl(4^{1+x} + 4^{1-x}\bigr) + \bigl(16^x + 16^{-x}\bigr) = 4\left(4^x + \frac{1}{4^x}\right) + \left(16^x + \frac{1}{16^x}\right)$$
    Since $4^x > 0$ and $16^x > 0$, AM–GM gives $4^x + \frac{1}{4^x} \ge 2$ and $16^x + \frac{1}{16^x} \ge 2$. Therefore:
    $$K \ge 4(2) + 2 = 10$$
    Both inequalities hit equality **simultaneously** at $x = 0$ (which satisfies $x \ge 0$!), so the least value of $K$ is $10$.
13. **a:** Let the two distinct positive numbers be $a$ and $b$.
    - Since $a, A_1, A_2, b$ is an AP, equidistant sum symmetry gives $A_1 + A_2 = a + b$.
    - Since $a, G_1, G_2, G_3, b$ is a GP of $5$ positive terms, $r = (b/a)^{1/4}$, so:
      $$G_1 = a^{3/4} b^{1/4}, \qquad G_2 = a^{1/2} b^{1/2}, \qquad G_3 = a^{1/4} b^{3/4}$$
    - Also $G_1 G_3 = ab$. Now evaluate the left-hand side:
      $$G_1^4 + G_2^4 + G_3^4 + G_1^2 G_3^2 = a^3 b + a^2 b^2 + a b^3 + a^2 b^2 = ab(a^2 + 2ab + b^2) = ab(a + b)^2$$
    - Substitute $a + b = A_1 + A_2$ and $ab = G_1 G_3$:
      $$G_1^4 + G_2^4 + G_3^4 + G_1^2 G_3^2 = (A_1 + A_2)^2 G_1 G_3$$
14. **a:** Split $a, b, c, d$ into $5, 3, 2, 1$ equal pieces respectively (total $5 + 3 + 2 + 1 = 11$ positive pieces whose sum is still $a + b + c + d = 11$). By AM–GM:
    $$\frac{a + b + c + d}{11} \ge \left[\left(\frac{a}{5}\right)^5 \left(\frac{b}{3}\right)^3 \left(\frac{c}{2}\right)^2 \left(\frac{d}{1}\right)^1\right]^{1/11}$$
    Since $\frac{11}{11} = 1$, raising both sides to the $11$th power gives:
    $$\frac{a^5 b^3 c^2 d}{5^5 \cdot 3^3 \cdot 2^2 \cdot 1} \le 1 \implies a^5 b^3 c^2 d \le 3125 \times 27 \times 4 = 337500$$
    (Equality holds at $a = 5, b = 3, c = 2, d = 1$.) Set $3750\beta = 337500$:
    $$\beta = \frac{337500}{3750} = 90$$
15. **d:** Since $a > 0$, both $a^{ax}$ and $a^{1-ax}$ are strictly positive for all $x \in \mathbb{R}$. By AM–GM:
    $$f(x) = a^{ax} + a^{1-ax} \ge 2\sqrt{a^{ax} \cdot a^{1-ax}} = 2\sqrt{a^1} = 2\sqrt{a}$$
    (Equality holds when $ax = 1 - ax \implies ax = \frac{1}{2}$, which is always achievable for $a \neq 1$; if $a = 1$, $f(x) = 1 + 1 = 2 = 2\sqrt{1}$ directly!)

---

## Unit-End Practice Set (40 Questions)

### Questions (1 to 40)

1. **[JEE Main 2025 Apr]** Let $a_1, a_2, a_3, \dots$ be in an A.P. such that $\sum_{k=1}^{12} a_{2k-1} = -\frac{72}{5}a_1$, with $a_1 \neq 0$. If $\sum_{k=1}^{n} a_k = 0$, then $n$ is:
a) $11$
b) $10$
c) $18$
d) $17$

2. **[JEE Main 2025 Apr]** Let $a_n$ be the $n$th term of an A.P. If $S_n = a_1 + a_2 + a_3 + \dots + a_n = 700$, $a_6 = 7$, and $S_7 = 7$, then $a_n$ is equal to:
a) $56$
b) $65$
c) $64$
d) $70$

3. **[JEE Main 2025 Apr]** Consider two sets $A$ and $B$, each containing three numbers in A.P. Let the sum and product of the elements of $A$ be $36$ and $p$ respectively, and the sum and product of the elements of $B$ be $36$ and $q$ respectively. Let $d$ and $D$ be the common differences of the A.P.s in $A$ and $B$ respectively such that $D = d + 3$, $d > 0$. If $\frac{p + q}{p - q} = \frac{19}{5}$, then $p - q$ is equal to:
a) $600$
b) $450$
c) $630$
d) $540$

4. **[JEE Main 2025 Apr]** If the sum of the second, fourth, and sixth terms of a G.P. of positive terms is $21$ and the sum of its eighth, tenth, and twelfth terms is $15309$, then the sum of its first nine terms is:
a) $760$
b) $755$
c) $750$
d) $757$

5. **[JEE Main 2025 Jan]** If the first term of an A.P. is $3$ and the sum of its first four terms is equal to one-fifth of the sum of the next four terms, then the sum of the first $20$ terms is equal to:
a) $-1080$
b) $-1020$
c) $-1200$
d) $-120$

6. **[JEE Main 2025 Jan]** In an arithmetic progression, if $S_{40} = 1030$ and $S_{12} = 57$, then $S_{30} - S_{10}$ is equal to:
a) $525$
b) $510$
c) $515$
d) $505$

7. **[JEE Main 2025 Jan]** Consider an A.P. of positive integers whose sum of the first three terms is $54$ and the sum of the first twenty terms lies between $1600$ and $1800$. Then its $11$th term is:
a) $90$
b) $84$
c) $122$
d) $108$

8. **[JEE Main 2025 Jan]** Suppose that the number of terms in an A.P. is $2k$, $k \in \mathbb{N}$. If the sum of all odd-positioned terms of the A.P. is $40$, the sum of all even-positioned terms is $55$, and the last term of the A.P. exceeds the first term by $27$, then $k$ is equal to:
a) $6$
b) $5$
c) $8$
d) $4$

9. **[JEE Main 2024 Apr — 04 Apr Shift 1]** Let the first three terms $2, p$, and $q$ (with $q \neq 2$) of a G.P. be respectively the $7$th, $8$th, and $13$th terms of an A.P. If the $5$th term of the G.P. is the $n$th term of the A.P., then $n$ is equal to:
a) $163$
b) $151$
c) $177$
d) $169$

10. **[JEE Main 2024 Apr — 04 Apr Shift 2]** Let three real numbers $a, b, c$ be in arithmetic progression, and let $a + 1, b, c + 3$ be in geometric progression. If $a > 10$ and the arithmetic mean of $a, b$, and $c$ is $8$, then the cube of the geometric mean of $a, b$, and $c$ is:
a) $128$
b) $316$
c) $120$
d) $312$

11. **[JEE Main 2024 Apr — 06 Apr Shift 2]** A software company sets up $m$ computer systems to finish an assignment in $17$ days. If $4$ computer systems crashed at the start of the second day, $4$ more crashed at the start of the third day, and so on, then it took $8$ more days to finish the assignment. The value of $m$ is equal to:
a) $150$
b) $180$
c) $160$
d) $125$

12. **[JEE Main 2024 Jan — 01 Feb Shift 1]** Let $3, a, b, c$ be in A.P. and $3, a - 1, b + 1, c + 9$ be in G.P. Then the arithmetic mean of $a, b$, and $c$ is:
a) $-4$
b) $-1$
c) $13$
d) $11$

13. **[JEE Main 2024 Jan — 01 Feb Shift 2]** Let $S_n$ denote the sum of the first $n$ terms of an arithmetic progression. If $S_{10} = 390$ and the ratio of the tenth and the fifth terms is $15 : 7$, then $S_{15} - S_5$ is equal to:
a) $800$
b) $890$
c) $790$
d) $690$

14. **[JEE Main 2024 Jan — 29 Jan Shift 2]** If $\log_e a, \log_e b, \log_e c$ are in an A.P. and $\log_e a - \log_e 2b, \; \log_e 2b - \log_e 3c, \; \log_e 3c - \log_e a$ are also in an A.P., then $a : b : c$ is equal to:
a) $9 : 6 : 4$
b) $16 : 4 : 1$
c) $25 : 10 : 4$
d) $6 : 3 : 2$

15. **[JEE Main 2024 Jan — 29 Jan Shift 2]** If each term of a geometric progression $a_1, a_2, a_3, \dots$ with $a_1 = \frac{1}{8}$ and $a_2 \neq a_1$ is the arithmetic mean of the next two terms, and $S_n = a_1 + a_2 + \dots + a_n$, then $S_{20} - S_{18}$ is equal to:
a) $2^{15}$
b) $-2^{18}$
c) $2^{18}$
d) $-2^{15}$

16. **[JEE Main 2024 Jan — 30 Jan Shift 1]** Let $S_n$ denote the sum of the first $n$ terms of an arithmetic progression. If $S_{20} = 790$ and $S_{10} = 145$, then $S_{15} - S_5$ is:
a) $395$
b) $390$
c) $405$
d) $410$

17. **[JEE Main 2024 Jan — 31 Jan Shift 2]** Let the $2$nd, $8$th, and $44$th terms of a non-constant A.P. be respectively the $1$st, $2$nd, and $3$rd terms of a G.P. If the first term of the A.P. is $1$, then the sum of its first $20$ terms is equal to:
a) $980$
b) $960$
c) $990$
d) $970$

18. **[JEE Main 2023 Apr — 10 Apr Shift 1]** Let the first term $a$ and the common ratio $r$ of a geometric progression be positive integers. If the sum of the squares of its first three terms is $33033$, then the sum of these three terms is equal to:
a) $241$
b) $231$
c) $210$
d) $220$

19. **[JEE Main 2021 Jul — 25 July Shift 1]** Let $S_n$ be the sum of the first $n$ terms of an arithmetic progression. If $S_{3n} = 3S_{2n}$, then the value of $\frac{S_{4n}}{S_{2n}}$ is:
a) $6$
b) $4$
c) $2$
d) $8$

20. **[JEE Main 2021 Mar — 18 March Shift 2]** Let $S_1$ be the sum of the first $2n$ terms of an arithmetic progression. Let $S_2$ be the sum of the first $4n$ terms of the same arithmetic progression. If $S_2 - S_1 = 1000$, then the sum of the first $6n$ terms of the arithmetic progression is equal to:
a) $1000$
b) $7000$
c) $5000$
d) $3000$

21. **[Practice]** In an AP, the $12$th term is $52$ and the $18$th term is $82$. The sum of the first $20$ terms is:
a) $860$
b) $890$
c) $920$
d) $950$

22. **[Practice]** If the sum of the first $n$ terms of an AP is $S_n = 4n^2 - n$, then its $6$th term $a_6$ equals:
a) $35$
b) $39$
c) $43$
d) $47$

23. **[Practice]** How many $3$-digit natural numbers are divisible by $11$?
a) $81$
b) $80$
c) $82$
d) $79$

24. **[Practice]** If $6$ arithmetic means $A_1, A_2, \dots, A_6$ are inserted between $3$ and $24$, then $A_1 + A_2 + \dots + A_6$ equals:
a) $63$
b) $72$
c) $78$
d) $81$

25. **[Practice]** In an AP of $15$ terms, the $8$th term is $12$. The sum of all $15$ terms is:
a) $168$
b) $180$
c) $192$
d) $150$

26. **[Practice]** The sums of the first $n$ terms of two APs are in the ratio $(3n + 5) : (5n + 7)$. The ratio of their $6$th terms is:
a) $19 : 31$
b) $23 : 37$
c) $17 : 29$
d) $11 : 17$

27. **[Practice]** The sum of the first $10$ terms of an AP is $145$, and the sum of the next $10$ terms (terms $11$ through $20$) is $395$. The common difference of the AP is:
a) $2$
b) $3$
c) $\frac{5}{2}$
d) $\frac{7}{2}$

28. **[Practice]** The sum of the first $5$ terms of a GP with first term $2$ and common ratio $3$ is:
a) $240$
b) $242$
c) $244$
d) $162$

29. **[Practice]** The sum of the infinite geometric series $\frac{1}{3} - \frac{1}{9} + \frac{1}{27} - \frac{1}{81} + \dots$ is:
a) $\frac{1}{4}$
b) $\frac{1}{2}$
c) $\frac{1}{6}$
d) $\frac{3}{8}$

30. **[Practice]** Expressed as a fraction in lowest terms, the repeating decimal $1.2\overline{3} = 1.23333\dots$ equals:
a) $\frac{111}{90}$
b) $\frac{123}{100}$
c) $\frac{12}{10}$
d) $\frac{37}{30}$

31. **[Practice]** The infinite geometric series $1 + (x - 2) + (x - 2)^2 + (x - 2)^3 + \dots$ converges to a finite sum for all real $x$ in the interval:
a) $(-1, 1)$
b) $(1, 3)$
c) $(0, 4)$
d) $[1, 3]$

32. **[Practice]** In an infinite GP with first term $4$, every term is equal to the sum of all the terms that follow it. The sum of this infinite GP is:
a) $6$
b) $10$
c) $8$
d) $12$

33. **[Practice]** Four positive geometric means $G_1, G_2, G_3, G_4$ are inserted between $3$ and $96$. The value of $G_3$ is:
a) $24$
b) $12$
c) $48$
d) $18$

34. **[Practice]** The product of $5$ positive geometric means inserted between $2$ and $8$ is:
a) $256$
b) $512$
c) $1024$
d) $2048$

35. **[Practice]** Let $a_1, a_2, \dots, a_7$ be a GP of positive terms with $a_1 a_7 = 9$. The product $a_1 a_2 a_3 a_4 a_5 a_6 a_7$ is equal to:
a) $729$
b) $2187$
c) $6561$
d) $243$

36. **[Practice]** For $x > 0$, the minimum value of $9x + \frac{16}{x}$ is:
a) $12$
b) $18$
c) $20$
d) $24$

37. **[Practice]** If $a, b, c$ are positive real numbers such that $abc = 8$, then the minimum value of $a + b + c$ is:
a) $6$
b) $8$
c) $9$
d) $4$

38. **[Practice]** The minimum value of $2^x + 2^{-x} + 5$ over all real numbers $x \in \mathbb{R}$ is:
a) $6$
b) $7$
c) $8$
d) $5$

39. **[Practice]** If $a > 0, b > 0$ and $a + b = 15$, then the maximum value of $ab^2$ is:
a) $375$
b) $450$
c) $500$
d) $625$

40. **[Practice]** Three distinct non-zero real numbers $a, b, c$ are in AP, and when rearranged as $b, c, a$ they are in GP. The ratio $a : b : c$ is:
a) $4 : 1 : -2$
b) $2 : 1 : -1$
c) $3 : 1 : -1$
d) $4 : 2 : 1$

### Answer Key (Unit-End Practice Set)

1. a
2. c
3. d
4. d
5. a
6. c
7. a
8. b
9. a
10. c
11. a
12. d
13. c
14. a
15. d
16. a
17. d
18. b
19. a
20. d
21. b
22. c
23. a
24. d
25. b
26. a
27. c
28. b
29. a
30. d
31. b
32. c
33. a
34. c
35. b
36. d
37. a
38. b
39. c
40. a

### Detailed Explanations (Unit-End Practice Set)

1. **a:** The odd-positioned terms $a_1, a_3, a_5, \dots, a_{23}$ form a $12$-term AP with first term $a_1$ and common difference $2d$. Thus:
   $$\frac{12}{2}[2a_1 + 11(2d)] = -\frac{72}{5}a_1 \implies 12a_1 + 132d = -\frac{72}{5}a_1$$
   Divide by $12$: $a_1 + 11d = -\frac{6}{5}a_1 \implies \frac{11}{5}a_1 = -11d \implies a_1 = -5d$.
   Now set $S_n = \frac{n}{2}[2a_1 + (n - 1)d] = 0$ (with $n \ge 1, d \neq 0$ since $a_1 \neq 0$):
   $$2(-5d) + (n - 1)d = 0 \implies (n - 11)d = 0 \implies n = 11$$
2. **c:** From $a_6 = 7$: $a + 5d = 7$. From $S_7 = \frac{7}{2}(2a + 6d) = 7$: $a + 3d = 1$. Subtract: $2d = 6 \implies d = 3$, and $a = 1 - 9 = -8$. Now set $S_n = 700$:
   $$\frac{n}{2}\bigl[2(-8) + (n - 1)(3)\bigr] = 700 \implies n(3n - 19) = 1400 \implies 3n^2 - 19n - 1400 = 0$$
   Factor: $(3n + 56)(n - 25) = 0$. Since $n \in \mathbb{N}$, $n = 25$. Therefore $a_{25} = -8 + 24(3) = -8 + 72 = 64$.
3. **d:** Write $A = \{12 - d, 12, 12 + d\}$ and $B = \{12 - D, 12, 12 + D\}$ (both sum to $36$). Then $p = 12(144 - d^2)$ and $q = 12(144 - D^2)$. By componendo-dividendo on $\frac{p + q}{p - q} = \frac{19}{5}$:
   $$\frac{p}{q} = \frac{19 + 5}{19 - 5} = \frac{24}{14} = \frac{12}{7} \implies \frac{144 - d^2}{144 - (d + 3)^2} = \frac{12}{7}$$
   Cross-multiply: $1008 - 7d^2 = 1728 - 12(d^2 + 6d + 9) = 1620 - 12d^2 - 72d \implies 5d^2 + 72d - 612 = 0$. Factor: $(5d + 102)(d - 6) = 0$. Since $d > 0$, $d = 6$ and $D = 9$. Thus:
   $$p - q = 12(D^2 - d^2) = 12(81 - 36) = 12 \times 45 = 540$$
4. **d:** Factor both sums:
   $$ar(1 + r^2 + r^4) = 21, \qquad ar^7(1 + r^2 + r^4) = 15309$$
   Divide the second equation by the first: $r^6 = \frac{15309}{21} = 729 = 3^6 \implies r = 3$ (positive terms). Substitute $r = 3$ into the first equation: $3a(1 + 9 + 81) = 273a = 21 \implies a = \frac{21}{273} = \frac{1}{13}$. Thus:
   $$S_9 = \frac{1}{13} \cdot \frac{3^9 - 1}{3 - 1} = \frac{19683 - 1}{26} = \frac{9841}{13} = 757$$
5. **a:** Given $a = 3$ and $S_4 = \frac{1}{5}(S_8 - S_4) \implies 6S_4 = S_8$:
   $$6 \cdot \frac{4}{2}(6 + 3d) = \frac{8}{2}(6 + 7d) \implies 12(6 + 3d) = 4(6 + 7d) \implies 18 + 9d = 6 + 7d \implies d = -6$$
   Therefore $S_{20} = \frac{20}{2}[2(3) + 19(-6)] = 10(6 - 114) = 10(-108) = -1080$.
6. **c:** From $S_{40} = 20(2a + 39d) = 1030 \implies 2a + 39d = \frac{103}{2}$. From $S_{12} = 6(2a + 11d) = 57 \implies 2a + 11d = \frac{19}{2}$. Subtract: $28d = \frac{84}{2} = 42 \implies d = \frac{3}{2}$. Then $2a = \frac{19}{2} - \frac{33}{2} = -7 \implies a = -\frac{7}{2}$. Finally:
   $$S_{30} - S_{10} = 15(2a + 29d) - 5(2a + 9d) = 5(4a + 78d) = 5\left(-14 + 78 \cdot \frac{3}{2}\right) = 5(-14 + 117) = 5 \times 103 = 515$$
7. **a:** Sum of first three terms $= 3a_2 = 3(a + d) = 54 \implies a + d = 18$, so $a = 18 - d$. Then:
   $$S_{20} = 10(2a + 19d) = 10(36 - 2d + 19d) = 10(36 + 17d)$$
   Given $1600 < 10(36 + 17d) < 1800 \implies 160 < 36 + 17d < 180 \implies 124 < 17d < 144$. Dividing by $17$: $7.29 < d < 8.47$. Since the AP consists of positive integers, $d$ must be an integer, so $d = 8$ and $a = 10$. Thus $a_{11} = 10 + 10(8) = 90$.
8. **b:** Using the even-count AP split ($2k$ terms): $kd = S_{\text{even}} - S_{\text{odd}} = 55 - 40 = 15$. Also $a_{2k} - a_1 = (2k - 1)d = 2kd - d = 27 \implies 30 - d = 27 \implies d = 3$. Therefore $k = \frac{15}{3} = 5$.
9. **a:** Since $2, p, q$ is a GP, $p^2 = 2q$. As AP terms: $a + 6d = 2$, $a + 7d = p$, $a + 12d = q$. Subtracting gives $d = p - 2$ and $5d = q - p \implies q - p = 5(p - 2) \implies q = 6p - 10$. Substitute into $p^2 = 2q$:
   $$p^2 = 12p - 20 \implies p^2 - 12p + 20 = 0 \implies (p - 10)(p - 2) = 0$$
   Since $q \neq 2$, reject $p = 2$ (which gives $q = 2$). Take $p = 10$, $q = 50$, $d = 8$, and $a = 2 - 48 = -46$. The GP has $r = 5$, so its $5$th term is $2 \cdot 5^4 = 1250$. Set $-46 + (n - 1)(8) = 1250 \implies 8(n - 1) = 1296 \implies n - 1 = 162 \implies n = 163$.
10. **c:** AM of $a, b, c$ in AP is $b = 8$, so $a + c = 16 \implies c = 16 - a$. Plug into the GP condition $b^2 = (a + 1)(c + 3)$:
    $$64 = (a + 1)(19 - a) = 19 + 18a - a^2 \implies a^2 - 18a + 45 = 0 \implies (a - 15)(a - 3) = 0$$
    Since $a > 10$, take $a = 15$, $b = 8$, $c = 1$. The cube of the GM of $a, b, c$ is $\bigl[(abc)^{1/3}\bigr]^3 = abc = 15 \times 8 \times 1 = 120$.
11. **a:** Total work $= 17m$ system-days. With $4$ crashes every day, the work lasts $17 + 8 = 25$ days, forming an AP: $m, \; m - 4, \; m - 8, \; \dots, \; m - 96$. Equate work:
    $$17m = \frac{25}{2}\bigl[2m + 24(-4)\bigr] = 25(m - 48) = 25m - 1200 \implies 8m = 1200 \implies m = 150$$
12. **d:** Write the AP as $3, \; 3 + d, \; 3 + 2d, \; 3 + 3d$, so $a = 3 + d, b = 3 + 2d, c = 3 + 3d$. The GP terms are $3, \; 2 + d, \; 4 + 2d, \; 12 + 3d$.
    - From the first three GP terms: $(2 + d)^2 = 3(4 + 2d) \implies 4 + 4d + d^2 = 12 + 6d \implies d^2 - 2d - 8 = 0 \implies d = 4$ or $-2$.
    - Check the $4$th GP term: for $d = 4$, GP is $3, 6, 12, 24$ (valid GP with $r = 2$!). For $d = -2$, GP is $3, 0, 0, 6$ (invalid!).
    Thus $a = 7, b = 11, c = 15$, and their AM is $b = 11$.
13. **c:** $S_{10} = 5(2a + 9d) = 390 \implies 2a + 9d = 78$. From $\frac{a + 9d}{a + 4d} = \frac{15}{7}$: $7a + 63d = 15a + 60d \implies 8a = 3d$. Substitute $d = \frac{8a}{3}$ into $2a + 9d = 78$: $2a + 24a = 26a = 78 \implies a = 3, d = 8$. Finally:
    $$S_{15} - S_5 = \frac{15}{2}(6 + 112) - \frac{5}{2}(6 + 32) = 15(59) - 5(19) = 885 - 95 = 790$$
14. **a:** First AP gives $b^2 = ac$. Second AP gives $\log_e\frac{a}{2b}, \log_e\frac{2b}{3c}, \log_e\frac{3c}{a}$ in AP, so:
    $$\left(\frac{2b}{3c}\right)^2 = \frac{a}{2b} \cdot \frac{3c}{a} = \frac{3c}{2b} \implies \frac{4b^2}{9c^2} = \frac{3c}{2b} \implies 8b^3 = 27c^3 \implies \frac{b}{c} = \frac{3}{2}$$
    Thus $c = \frac{2}{3}b$. From $b^2 = ac$, $a = \frac{b^2}{c} = \frac{3}{2}b$. Therefore $a : b : c = \frac{3}{2} : 1 : \frac{2}{3} = 9 : 6 : 4$.
15. **d:** Given $a_n = \frac{a_{n+1} + a_{n+2}}{2} \implies 2 = r + r^2 \implies r^2 + r - 2 = 0 \implies (r + 2)(r - 1) = 0$. Since $a_2 \neq a_1$, we have $r \neq 1$, so $r = -2$. With $a_1 = \frac{1}{8} = 2^{-3}$:
    $$S_{20} - S_{18} = a_{19} + a_{20} = a_1 r^{18}(1 + r) = 2^{-3}(-2)^{18}(1 - 2) = 2^{15}(-1) = -2^{15}$$
16. **a:** From $S_{20} = 10(2a + 19d) = 790 \implies 2a + 19d = 79$. From $S_{10} = 5(2a + 9d) = 145 \implies 2a + 9d = 29$. Subtract: $10d = 50 \implies d = 5$, and $2a = 29 - 45 = -16 \implies a = -8$. Finally:
    $$S_{15} - S_5 = \frac{15}{2}(-16 + 70) - \frac{5}{2}(-16 + 20) = 15(27) - 5(2) = 405 - 10 = 395$$
17. **d:** AP has $a_1 = 1$, common difference $d \neq 0$. Its $2$nd, $8$th, $44$th terms are $1 + d, \; 1 + 7d, \; 1 + 43d$. Since they form a GP:
    $$(1 + 7d)^2 = (1 + d)(1 + 43d) \implies 1 + 14d + 49d^2 = 1 + 44d + 43d^2 \implies 6d^2 - 30d = 0$$
    Since $d \neq 0$, $d = 5$. Thus $S_{20} = \frac{20}{2}[2(1) + 19(5)] = 10(2 + 95) = 970$.
18. **b:** Given $a^2 + a^2 r^2 + a^2 r^4 = a^2(1 + r^2 + r^4) = 33033$ with $a, r \in \mathbb{N}$. Factor $33033$:
    $$33033 = 3 \times 11011 = 3 \times 11 \times 1001 = 3 \times 11 \times 7 \times 11 \times 13 = 11^2 \times 273$$
    (Check: $1 + r^2 + r^4 = 273 \implies r^2(r^2 + 1) = 272 = 16 \times 17 \implies r = 4$ and $a = 11$! Also note $r^2 + r^4$ cannot match any other square factor: $a = 1$ gives $r^2(r^2 + 1) = 33032$, which has no integer root since $13^4 = 28561 < 33032 < 14^4 = 38416$.) Thus sum $= 11(1 + 4 + 16) = 11 \times 21 = 231$.
19. **a:** Set $S_{3n} = 3S_{2n}$:
    $$\frac{3n}{2}[2a + (3n - 1)d] = 3 \cdot \frac{2n}{2}[2a + (2n - 1)d] \implies 2a + (3n - 1)d = 4a + (4n - 2)d \implies 2a = (1 - n)d$$
    Substitute $2a = (1 - n)d$ into $S_{4n}$ and $S_{2n}$:
    $$\frac{S_{4n}}{S_{2n}} = \frac{2n[(1 - n)d + (4n - 1)d]}{n[(1 - n)d + (2n - 1)d]} = \frac{2(3nd)}{nd} = 6$$
20. **d:** Compute $S_2 - S_1 = S_{4n} - S_{2n} = 2n[2a + (4n - 1)d] - n[2a + (2n - 1)d] = n[2a + (6n - 1)d] = 1000$. Now notice $S_{6n} = 3n[2a + (6n - 1)d] = 3(S_2 - S_1) = 3 \times 1000 = 3000$!
21. **b:** $d = \frac{82 - 52}{18 - 12} = 5$, $a = 52 - 11(5) = -3$. $S_{20} = 10[2(-3) + 19(5)] = 10(89) = 890$.
22. **c:** $a_6 = S_6 - S_5 = [4(36) - 6] - [4(25) - 5] = 138 - 95 = 43$.
23. **a:** Smallest $3$-digit multiple of $11$ is $110$ ($11 \times 10$); largest is $990$ ($11 \times 90$). Count $= \frac{990 - 110}{11} + 1 = 81$.
24. **d:** Sum of $6$ inserted AMs $= 6 \cdot \frac{3 + 24}{2} = 3 \times 27 = 81$.
25. **b:** The $8$th term is the middle term of the $15$-term AP, so $S_{15} = 15 \times a_8 = 15 \times 12 = 180$.
26. **a:** Replace $n$ with $2(6) - 1 = 11$: $\frac{3(11) + 5}{5(11) + 7} = \frac{38}{62} = \frac{19}{31}$.
27. **c:** $S_{10} = 145$, $S_{20} = 145 + 395 = 540$. Recall $S_{20} - 2S_{10} = (20/2)[2a+19d] - 10[2a+9d] = 100d = 540 - 290 = 250 \implies d = \frac{5}{2}$.
28. **b:** $S_5 = \frac{2(3^5 - 1)}{3 - 1} = 243 - 1 = 242$.
29. **a:** Here $a = \frac{1}{3}$, $r = -\frac{1}{3}$ ($|r| < 1$). $S_\infty = \frac{1/3}{1 - (-1/3)} = \frac{1/3}{4/3} = \frac{1}{4}$.
30. **d:** $1.2\overline{3} = 1.2 + \frac{0.03}{1 - 0.1} = \frac{6}{5} + \frac{3}{90} = \frac{6}{5} + \frac{1}{30} = \frac{37}{30}$.
31. **b:** Common ratio is $r = x - 2$. Convergence requires $|x - 2| < 1 \iff -1 < x - 2 < 1 \iff 1 < x < 3$.
32. **c:** Condition $a = \frac{ar}{1 - r}$ (with $a = 4 \neq 0, |r| < 1$) gives $1 - r = r \implies r = \frac{1}{2}$. Thus $S_\infty = \frac{4}{1 - 1/2} = 8$.
33. **a:** $r = \left(\frac{96}{3}\right)^{1/(4+1)} = 32^{1/5} = 2$. Then $G_3 = 3 \cdot 2^3 = 3 \times 8 = 24$.
34. **c:** Product of $5$ positive GMs between $2$ and $8$ $= (\sqrt{2 \times 8})^5 = 4^5 = 1024$.
35. **b:** $a_4^2 = a_1 a_7 = 9 \implies a_4 = 3$ (positive terms). Product of all $7$ terms $= a_4^7 = 3^7 = 2187$.
36. **d:** By AM–GM ($x > 0$): $9x + \frac{16}{x} \ge 2\sqrt{9x \cdot \frac{16}{x}} = 2\sqrt{144} = 24$ (equality at $x = \frac{4}{3}$).
37. **a:** By AM–GM: $\frac{a + b + c}{3} \ge (abc)^{1/3} = 8^{1/3} = 2 \implies a + b + c \ge 6$ (equality at $a = b = c = 2$).
38. **b:** By AM–GM: $2^x + 2^{-x} \ge 2\sqrt{2^x \cdot 2^{-x}} = 2$ (equality at $x = 0$). Adding $5$ gives minimum $= 7$.
39. **c:** Split $a + b = 15$ into $a, \frac{b}{2}, \frac{b}{2}$ ($3$ positive terms). By AM–GM: $\frac{15}{3} \ge \left(\frac{ab^2}{4}\right)^{1/3} \implies \frac{ab^2}{4} \le 5^3 = 125 \implies ab^2 \le 500$ (equality at $a = 5, b = 10$).
40. **a:** Write $a = b - d, c = b + d$ ($d \neq 0$, since distinct). Since $b, c, a$ are in GP: $c^2 = ba \implies (b + d)^2 = b(b - d) \implies d^2 + 3bd = 0 \implies d = -3b$ (since $d \neq 0$). Thus $a = 4b, b = b, c = -2b$, giving $a : b : c = 4 : 1 : -2$.
