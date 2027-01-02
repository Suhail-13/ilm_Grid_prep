# Unit 01: Sets and Functions (Class 11)

## Complete List of AMUEEE Topics

- Topic 1.1: Sets — representations (roster and set-builder), empty, finite, infinite, and equal sets; subsets and proper subsets; intervals as subsets of $\mathbb{R}$; power set; universal set; Venn diagrams; union, intersection, difference, and complement of sets (with De Morgan's laws and cardinality).
- Topic 1.2: Relations and Functions — ordered pairs, Cartesian product of sets, number of elements in $A \times B$, $\mathbb{R} \times \mathbb{R}$ and $\mathbb{R} \times \mathbb{R} \times \mathbb{R}$; definition of a relation, pictorial (arrow) diagrams, domain, co-domain, and range; functions as special relations; real-valued functions (constant, identity, polynomial, rational, modulus, signum, greatest integer) with their graphs; algebra of real functions (sum, difference, product, quotient, scalar multiple) and periodicity essentials.
- Topic 1.3: Trigonometric Functions — positive and negative angles, degree and radian measure, unit circle definition of trigonometric functions, identity $\sin^2 x + \cos^2 x = 1$ and derived identities, signs across quadrants and graphs; compound angle formulas $\sin(x \pm y)$, $\cos(x \pm y)$, $\tan(x \pm y)$, $\cot(x \pm y)$; sum-to-product and product-to-sum identities; double and triple angle formulas $\sin 2x, \cos 2x, \tan 2x, \sin 3x, \cos 3x, \tan 3x$; general solutions of $\sin\theta = \sin\alpha$, $\cos\theta = \cos\alpha$, and $\tan\theta = \tan\alpha$.

---

## Topic 1.1: Sets

### Full Detailed Explanation

#### Everyday Intuition
Think of organizing your study desk into clear boxes: one box for Physics books, one for Chemistry books, and one for Maths books. A **set** is simply a well-defined box—meaning for every item in the world, you can answer "Yes, it belongs in the box" or "No, it does not" without any confusion. "The collection of vowels in English" is a set because everyone agrees it is $\{a, e, i, o, u\}$. "The collection of the 5 best cricketers in India" is **not** a set because different people disagree on who is "best."

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 680 265" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Four core Venn diagram operations: Union, Intersection, Difference, and Complement" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u01t1-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <clipPath id="u01t1-clipA"><circle cx="62" cy="70" r="34"/></clipPath>
    <clipPath id="u01t1-clipB"><circle cx="102" cy="70" r="34"/></clipPath>
  </defs>
  <rect x="4" y="4" width="672" height="257" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="340" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Core Set Operations on Venn Diagrams (Universal Set U)</text>

  <g transform="translate(18,44)">
    <rect x="0" y="0" width="150" height="118" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
    <text x="10" y="16" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">U</text>
    <circle cx="58" cy="64" r="32" fill="#2563EB" fill-opacity="0.28" stroke="#2563EB" stroke-width="1.8"/>
    <circle cx="92" cy="64" r="32" fill="#2563EB" fill-opacity="0.28" stroke="#0F9D58" stroke-width="1.8"/>
    <text x="44" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">A</text>
    <text x="106" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">B</text>
    <text x="75" y="138" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">A ∪ B (Union)</text>
    <text x="75" y="154" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">In A, or B, or both</text>
  </g>

  <g transform="translate(182,44)">
    <rect x="0" y="0" width="150" height="118" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
    <text x="10" y="16" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">U</text>
    <circle cx="58" cy="64" r="32" fill="none" stroke="#2563EB" stroke-width="1.6"/>
    <circle cx="92" cy="64" r="32" fill="none" stroke="#0F9D58" stroke-width="1.6"/>
    <path d="M 75 37 A 32 32 0 0 1 75 91 A 32 32 0 0 1 75 37 Z" fill="#0F9D58" fill-opacity="0.45" stroke="none"/>
    <text x="44" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">A</text>
    <text x="106" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">B</text>
    <text x="75" y="138" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">A ∩ B (Intersection)</text>
    <text x="75" y="154" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Common to both A and B</text>
  </g>

  <g transform="translate(346,44)">
    <rect x="0" y="0" width="150" height="118" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
    <text x="10" y="16" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">U</text>
    <path d="M 75 37 A 32 32 0 1 0 75 91 A 32 32 0 0 1 75 37 Z" fill="#DC2626" fill-opacity="0.34" stroke="none"/>
    <circle cx="58" cy="64" r="32" fill="none" stroke="#DC2626" stroke-width="1.8"/>
    <circle cx="92" cy="64" r="32" fill="none" stroke="#64748B" stroke-width="1.5"/>
    <text x="44" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">A</text>
    <text x="106" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">B</text>
    <text x="75" y="138" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">A − B (Difference)</text>
    <text x="75" y="154" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">In A only, not in B</text>
  </g>

  <g transform="translate(510,44)">
    <rect x="0" y="0" width="150" height="118" rx="6" fill="#7C3AED" fill-opacity="0.24" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.3"/>
    <circle cx="75" cy="64" r="32" fill="none" stroke="#7C3AED" stroke-width="2"/>
    <text x="10" y="16" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="currentColor">U</text>
    <text x="75" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">A (out)</text>
    <text x="75" y="138" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#7C3AED">A′ (Complement)</text>
    <text x="75" y="154" font-family="system-ui,sans-serif" font-size="10" text-anchor="middle" fill="#64748B">Everything in U outside A</text>
  </g>

  <line x1="28" y1="222" x2="652" y2="222" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
  <text x="340" y="241" font-family="system-ui,sans-serif" font-size="10.8" text-anchor="middle" fill="#64748B">De Morgan&#39;s Laws: (A ∪ B)′ = A′ ∩ B′   and   (A ∩ B)′ = A′ ∪ B′   ·   Difference rule: A − B = A ∩ B′</text>
</svg>

<svg viewBox="0 0 680 218" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Intervals on the real number line showing open, closed, half-open, and infinite intervals" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u01t1-ax" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="u01t1-rb" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
  </defs>
  <rect x="4" y="4" width="672" height="210" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="340" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Intervals as Subsets of ℝ (Hollow = Excluded, Filled = Included)</text>

  <text x="26" y="61" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#2563EB">(a, b) : a &lt; x &lt; b</text>
  <line x1="210" y1="57" x2="625" y2="57" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.3" marker-end="url(#u01t1-ax)"/>
  <line x1="310" y1="57" x2="500" y2="57" stroke="#2563EB" stroke-width="4.2"/>
  <circle cx="310" cy="57" r="5.5" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <circle cx="500" cy="57" r="5.5" fill="none" stroke="#2563EB" stroke-width="2.2"/>
  <text x="310" y="75" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">a</text>
  <text x="500" y="75" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">b</text>
  <text x="585" y="51" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">open</text>

  <text x="26" y="99" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F9D58">[a, b] : a ≤ x ≤ b</text>
  <line x1="210" y1="95" x2="625" y2="95" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.3" marker-end="url(#u01t1-ax)"/>
  <line x1="310" y1="95" x2="500" y2="95" stroke="#0F9D58" stroke-width="4.2"/>
  <circle cx="310" cy="95" r="5.5" fill="#0F9D58" stroke="#0F9D58" stroke-width="1.8"/>
  <circle cx="500" cy="95" r="5.5" fill="#0F9D58" stroke="#0F9D58" stroke-width="1.8"/>
  <text x="310" y="113" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">a</text>
  <text x="500" y="113" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">b</text>
  <text x="585" y="89" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">closed</text>

  <text x="26" y="137" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#DC2626">[a, b) : a ≤ x &lt; b</text>
  <line x1="210" y1="133" x2="625" y2="133" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.3" marker-end="url(#u01t1-ax)"/>
  <line x1="310" y1="133" x2="500" y2="133" stroke="#DC2626" stroke-width="4.2"/>
  <circle cx="310" cy="133" r="5.5" fill="#DC2626" stroke="#DC2626" stroke-width="1.8"/>
  <circle cx="500" cy="133" r="5.5" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <text x="310" y="151" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">a</text>
  <text x="500" y="151" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">b</text>
  <text x="585" y="127" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">half-open</text>

  <text x="26" y="175" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#7C3AED">[a, ∞) : x ≥ a</text>
  <line x1="210" y1="171" x2="625" y2="171" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.3" marker-end="url(#u01t1-ax)"/>
  <line x1="310" y1="171" x2="610" y2="171" stroke="#7C3AED" stroke-width="4.2"/>
  <circle cx="310" cy="171" r="5.5" fill="#7C3AED" stroke="#7C3AED" stroke-width="1.8"/>
  <text x="310" y="189" font-family="system-ui,sans-serif" font-size="10.5" text-anchor="middle" fill="currentColor">a</text>
  <text x="635" y="175" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#7C3AED">+∞</text>
  <text x="545" y="164" font-family="system-ui,sans-serif" font-size="10" fill="#64748B">never use [ or ] on ∞</text>
</svg>

1. **Two Ways to Write a Set:**
   - **Roster (Tabular) Form:** List every distinct element inside curly braces, separated by commas. Order does not matter, and repeated items are written only once (so letters of `"COLLEGE"` form $\{C, O, L, E, G\}$).
   - **Set-Builder Form:** State a common rule satisfied by all elements, such as $A = \{x \in \mathbb{N} \mid x < 6\}$, read as "the set of all natural numbers $x$ such that $x < 6$."
   - Standard number sets: $\mathbb{N} = \{1, 2, 3, \dots\}$ (natural numbers), $\mathbb{W} = \{0, 1, 2, \dots\}$ (whole numbers), $\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$ (integers), $\mathbb{Q}$ (rationals), and $\mathbb{R}$ (real numbers).
2. **Types of Sets:**
   - **Empty (Null / Void) Set ($\phi$ or $\{\}$):** Contains zero elements, for example $\{x \in \mathbb{R} \mid x^2 + 1 = 0\} = \phi$.
   - **Singleton Set:** Contains exactly one element, such as $\{0\}$. Note that $\{\phi\}$ is **not** empty—it is a singleton set containing $\phi$ as its element!
   - **Finite and Infinite Sets:** If counting stops at a whole number, the set is finite (cardinal number $n(A)$); otherwise it is infinite (like $\mathbb{N}$ or $[0, 1]$).
   - **Equal Sets ($A = B$):** Two sets with the exact same elements, regardless of order or duplicates. **Equivalent sets** only need the same number of elements: $n(A) = n(B)$.
3. **Subsets, Proper Subsets, Intervals, Power Set & Universal Set:**
   - **$A \subseteq B$ ($A$ is a subset of $B$):** Every element of $A$ is also in $B$. Every set is a subset of itself ($A \subseteq A$), and $\phi$ is a subset of every set.
   - **$A \subset B$ ($A$ is a proper subset of $B$):** $A \subseteq B$ and $A \neq B$.
   - **Intervals on $\mathbb{R}$:** Continuous stretches of real numbers—open $(a, b)$, closed $[a, b]$, half-open $[a, b)$ or $(a, b]$, and unbounded rays such as $(-\infty, b)$ or $[a, \infty)$. Always use round brackets with $-\infty$ and $+\infty$.
   - **Power Set $P(A)$:** The set of **all** subsets of $A$. If $n(A) = m$, then $n(P(A)) = 2^m$, and the number of proper subsets is $2^m - 1$.
   - **Universal Set $U$:** The largest "master box" under discussion, so every other set in the problem is a subset of $U$.
4. **Set Operations and Algebraic Laws:**
   - **Union ($A \cup B$):** $\{x \mid x \in A \text{ or } x \in B\}$.
   - **Intersection ($A \cap B$):** $\{x \mid x \in A \text{ and } x \in B\}$. If $A \cap B = \phi$, then $A$ and $B$ are **disjoint sets**.
   - **Difference ($A - B$):** $\{x \mid x \in A \text{ and } x \notin B\} = A \cap B'$. Notice $A - B$ and $B - A$ are generally different!
   - **Symmetric Difference ($A \triangle B$):** $(A - B) \cup (B - A) = (A \cup B) - (A \cap B)$.
   - **Complement ($A'$ or $A^c$):** $U - A = \{x \in U \mid x \notin A\}$. Always $(A')' = A$, $\phi' = U$, $U' = \phi$, $A \cup A' = U$, and $A \cap A' = \phi$.
   - **Distributive Laws:** $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$ and $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$.
   - **De Morgan's Laws:** $(A \cup B)' = A' \cap B'$ and $(A \cap B)' = A' \cup B'$.

#### Formulas, Symbols & Conditions
- Membership and subset symbols:
  - $\in$: "belongs to" (connects an **element** to a set).
  - $\subseteq$: "is a subset of" (connects a **set** to a set).
  - $\subset$: "is a proper subset of" ($A \subseteq B$ and $A \neq B$).
  - $\phi$ or $\{\}$: empty set, with $n(\phi) = 0$.
  - $n(A)$ or $\lvert A \rvert$: cardinal number (count of distinct elements) of a finite set $A$.
  - $U$: universal set containing every set in the context.
  - $A'$: complement of $A$, defined as $U - A$.
- Counting subsets and power set:
  - Total subsets of $A$: $n(P(A)) = 2^{n(A)}$.
  - Proper subsets of $A$: $2^{n(A)} - 1$.
  - Non-empty proper subsets of $A$ (for $n(A) \ge 1$): $2^{n(A)} - 2$.
- Inclusion-Exclusion (Cardinality) Formulas for finite sets:
  - $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.
  - If $A$ and $B$ are disjoint ($A \cap B = \phi$), then $n(A \cup B) = n(A) + n(B)$.
  - $n(A - B) = n(A) - n(A \cap B) = n(A \cup B) - n(B)$.
  - $n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(B \cap C) - n(C \cap A) + n(A \cap B \cap C)$.
  - "Exactly one" of $A, B$: $n(A \triangle B) = n(A) + n(B) - 2n(A \cap B)$.
- Bounds on union and intersection (let $m = n(A)$, $k = n(B)$):
  - $\max(m, k) \le n(A \cup B) \le m + k$.
  - $\max(0, m + k - n(U)) \le n(A \cap B) \le \min(m, k)$.
- Power set relations for any two sets $A, B$:
  - $P(A) \subseteq P(B) \iff A \subseteq B$.
  - $P(A \cap B) = P(A) \cap P(B)$ (always exact equality!).
  - $P(A) \cup P(B) \subseteq P(A \cup B)$ (equality holds only if $A \subseteq B$ or $B \subseteq A$).

#### Common Mistakes & Traps
- **Confusing $\in$ with $\subseteq$:** If $A = \{1, \{2, 3\}, 4\}$, then $\{2, 3\} \in A$ is **true**, whereas $\{2, 3\} \subseteq A$ is **false**! To make it a subset, you must wrap it again: $\{\{2, 3\}\} \subseteq A$.
- **Treating $\{\phi\}$ or $\{0\}$ as empty:** Both have $1$ element ($n = 1$), not $0$. Only $\phi$ and $\{\}$ are empty.
- **Wrong De Morgan sign:** $(A \cup B)'$ is $A' \cap B'$, **not** $A' \cup B'$. Complement flips $\cup \leftrightarrow \cap$.
- **Mixing "only $A$ and $B$" with "$A$ and $B$" in Venn word problems:** "$20$ students drink milk and coffee" means $n(M \cap C) = 20$, which **already includes** the students who drink all three! Always fill the **innermost** region $n(A \cap B \cap C)$ first and subtract outward.
- **Endpoint error on intervals:** If $A = (-\infty, -3] \cup [5, \infty)$ and $B = [-3, 5)$, then $5 \in A$ and $5 \notin B$, so $5$ **stays** in $A - B$: $A - B = (-\infty, -3) \cup [5, \infty)$, **not** $(5, \infty)$.
- **Forgetting $A - B = A \cap B'$:** Writing $A - B = B - A$ is false unless $A = B$.

#### AMUEEE Speed Shortcuts
- **Shortcut 1 (Venn Number-Fill Method — under 30 s):** To test any set identity like $(A \cup B \cup C) \cap (A \cap B' \cap C')' \cap C'$, label the 7 regions of a 3-circle Venn diagram as `1`–`7` (or pick tiny concrete sets $A = \{1, 2\}, B = \{2, 3\}, C = \{3, 4\}, U = \{1, 2, 3, 4, 5\}$) and evaluate LHS and each option directly. Zero algebra errors!
- **Shortcut 2 (Small-$n$ Plug-In for $n \in \mathbb{N}$ Set Relations — under 25 s):** For questions comparing $X = \{f(n) \mid n \in \mathbb{N}\}$ and $Y = \{g(n) \mid n \in \mathbb{N}\}$, just list the first 3 elements of $X$ and $Y$. Immediately see whether an element of $Y$ is missing from $X$ ($X \subset Y$) or vice versa.
- **Shortcut 3 (Disjoint-Region Sum for 3-Set Surveys — under 45 s):** Draw 3 circles, write the triple-overlap first, subtract it from each pairwise overlap, then subtract adjacent regions from each single total—or use $n(\text{only 1}) + n(\text{only 2}) + n(\text{all 3}) = n(\text{union})$.

### Solved Examples (Topic 1.1)

#### Example 1 (Basic)
Write the set $A = \{x \in \mathbb{Z} \mid x^2 - 3x - 4 \le 0\}$ in roster form and find its cardinal number $n(A)$ and total number of subsets.

**Solution:**
1. Factor the quadratic inequality: $x^2 - 3x - 4 = (x - 4)(x + 1) \le 0$.
2. The roots are $x = -1$ and $x = 4$. Since the leading coefficient is positive, the quadratic is $\le 0$ between the roots: $-1 \le x \le 4$.
3. Because $x \in \mathbb{Z}$ (integers only), we list every integer from $-1$ to $4$:
$$A = \{-1, 0, 1, 2, 3, 4\}$$
4. Count the elements: $n(A) = 6$.
5. Total number of subsets $= n(P(A)) = 2^{n(A)} = 2^6 = 64$.

#### Example 2 (Moderate)
If $A = [-4, 3)$ and $B = (-1, 5]$, find $A \cup B$, $A \cap B$, $A - B$, and $B - A$.

**Solution:**
1. **Union ($A \cup B$):** Combine both stretches on the number line. The leftmost point is $-4$ (included) and the rightmost point is $5$ (included), with no gap because they overlap on $(-1, 3)$. Thus $A \cup B = [-4, 5]$.
2. **Intersection ($A \cap B$):** Take the common overlap. The left endpoint is $\max(-4, -1) = -1$ (excluded since $-1 \notin B$). The right endpoint is $\min(3, 5) = 3$ (excluded since $3 \notin A$). Thus $A \cap B = (-1, 3)$.
3. **Difference ($A - B$):** Keep points in $[-4, 3)$ that are **not** in $(-1, 5]$. Since $-1 \notin B$, $-1$ survives! So $A - B = [-4, -1]$.
4. **Difference ($B - A$):** Keep points in $(-1, 5]$ that are **not** in $[-4, 3)$. Since $3 \notin A$, $3$ survives! So $B - A = [3, 5]$.

#### Example 3 (Moderate — Cardinality & Complement)
In a survey of $60$ students, $25$ read Hindi newspapers ($H$), $26$ read English newspapers ($E$), $26$ read Urdu newspapers ($U$), $9$ read both $H$ and $U$, $11$ read both $H$ and $E$, $8$ read both $E$ and $U$, and $3$ read all three. Find (i) how many read at least one newspaper, (ii) how many read none, and (iii) how many read **exactly one** newspaper.

**Solution:**
1. Use the 3-set inclusion-exclusion formula:
$$n(H \cup E \cup U) = 25 + 26 + 26 - 11 - 9 - 8 + 3 = 77 - 28 + 3 = 52$$
So (i) $52$ students read at least one newspaper.
2. (ii) Students reading none $= 60 - 52 = 8$.
3. Fill disjoint regions from the center outward:
   - All three: $3$.
   - $H$ & $E$ only: $11 - 3 = 8$; $H$ & $U$ only: $9 - 3 = 6$; $E$ & $U$ only: $8 - 3 = 5$.
   - $H$ only: $25 - (8 + 6 + 3) = 8$.
   - $E$ only: $26 - (8 + 5 + 3) = 10$.
   - $U$ only: $26 - (6 + 5 + 3) = 12$.
4. (iii) Exactly one newspaper $= 8 + 10 + 12 = 30$. (Check: $30 + (8+6+5) + 3 = 52$.)

#### Example 4 (Tricky — Power Sets & Subset Algebra)
Two finite sets have $m$ and $k$ elements respectively. If the total number of subsets of the first set is $56$ more than the total number of subsets of the second set, find the values of $m$ and $k$.

**Solution:**
1. Translate the statement into an equation:
$$2^m - 2^k = 56$$
2. Since $2^m > 2^k$, we have $m > k$. Factor out $2^k$:
$$2^k\left(2^{m - k} - 1\right) = 56 = 8 \times 7 = 2^3 \times (2^3 - 1)$$
3. Note that $2^k$ is a power of $2$ (even factor) and $2^{m-k} - 1$ is strictly odd. By unique prime factorization, the even parts and odd parts must match separately:
   - $2^k = 2^3 \implies k = 3$.
   - $2^{m - k} - 1 = 7 \implies 2^{m - k} = 8 = 2^3 \implies m - k = 3 \implies m = 6$.
4. Quick check: $2^6 - 2^3 = 64 - 8 = 56$. Hence $m = 6$ and $k = 3$.

#### Example 5 (AMUEEE Entrance Level)
For any two sets $A$ and $B$, simplify $A \cap (A \cup B)'$ and also simplify $(A - B) \cup (B - A) \cup (A \cap B)$.

**Solution:**
1. First expression: apply De Morgan's law to $(A \cup B)'$:
$$A \cap (A \cup B)' = A \cap (A' \cap B') = (A \cap A') \cap B' = \phi \cap B' = \phi$$
2. Second expression: write $A - B = A \cap B'$, so:
$$(A - B) \cup (A \cap B) = (A \cap B') \cup (A \cap B) = A \cap (B' \cup B) = A \cap U = A$$
3. Now take the union with $B - A$:
$$A \cup (B - A) = A \cup (B \cap A') = (A \cup B) \cap (A \cup A') = (A \cup B) \cap U = A \cup B$$
4. Intuition check: $A \cup B$ is partitioned into three disjoint pieces—only $A$, only $B$, and both $A$ and $B$—so putting them back together gives $A \cup B$.

### "Try These" (Topic 1.1)

1. **[Practice Question]** The cardinal number of the set $A = \{x \in \mathbb{Z} \mid x^2 < 10\}$ is
a) $3$
b) $6$
c) $7$
d) $9$

2. **[AMUEEE 2016]** If $X = \{4^n - 3n - 1 \mid n \in \mathbb{N}\}$ and $Y = \{9(n - 1) \mid n \in \mathbb{N}\}$, then
a) $X \subset Y$
b) $Y \subset X$
c) $X = Y$
d) None of these

3. **[Practice Question]** The number of proper subsets of the set $S = \{x \in \mathbb{N} \mid x \text{ is a prime number less than } 12\}$ is
a) $32$
b) $31$
c) $30$
d) $15$

4. **[Practice Question]** If $A = \{a\}$, then the number of elements in $P(P(A))$ is
a) $2$
b) $3$
c) $4$
d) $8$

5. **[Practice Question]** If $P = [-2, 4)$ and $Q = (1, 6]$, then $P \cap Q$ is equal to
a) $[1, 4]$
b) $(1, 4)$
c) $[1, 4)$
d) $(-2, 6]$

6. **[AMUEEE 2017]** For any three sets $A$, $B$ and $C$ the set $(A \cup B \cup C) \cap (A \cap B' \cap C')' \cap C'$ is equal to
a) $B \cap C'$
b) $B' \cap C'$
c) $B \cap C$
d) $A \cap B \cap C$

7. **[Practice Question]** Let $U = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$, $A = \{2, 4, 6, 8, 10\}$, and $B = \{1, 2, 3, 4, 5\}$. Then $A' \cap B'$ equals
a) $\{6, 8, 10\}$
b) $\{7, 9\}$
c) $\{1, 3, 5, 7, 9\}$
d) $\{2, 4\}$

8. **[AMUEEE 2018]** If $A$ and $B$ are disjoint sets, then $B \cap A'$ where $A'$ is complement of $A$ is equal to
a) $A$
b) $B$
c) $A'$
d) $B'$

9. **[Practice Question]** If $n(A) = 25$, $n(B) = 32$, and $n(A \cup B) = 45$, then $n(A - B)$ is
a) $12$
b) $13$
c) $20$
d) $7$

10. **[Practice Question]** Let $A = \{x \in \mathbb{R} \mid x^2 - 5x + 6 \le 0\}$ and $B = \{x \in \mathbb{R} \mid |x - 2| < 2\}$. Then $A \cup B$ is equal to
a) $[2, 3]$
b) $(0, 3]$
c) $(0, 4)$
d) $[0, 4]$

11. **[AMUEEE 2019]** An investigator interviewed $100$ students to determine the performance of three drinks milk, coffee and tea. The investigator reported that $10$ students take all three drinks milk, coffee and tea; $20$ students take milk and coffee, $30$ students take coffee and tea, $25$ students take milk and tea, $12$ students take milk only, $5$ students take coffee only and $8$ students take tea only. Then the number of students who did not take any of the three drinks is
a) $10$
b) $20$
c) $25$
d) $30$

12. **[Practice Question]** If two finite sets $A$ and $B$ have $n(A) = 15$ and $n(B) = 22$, then the minimum and maximum possible values of $n(A \cup B)$ are respectively
a) $7$ and $37$
b) $15$ and $22$
c) $22$ and $37$
d) $0$ and $37$

13. **[Practice Question]** For $A = \{1, 2, 3, 4\}$ and $B = \{3, 4, 5, 6\}$, the symmetric difference $A \triangle B = (A - B) \cup (B - A)$ is
a) $\{3, 4\}$
b) $\{1, 2, 5, 6\}$
c) $\{1, 2, 3, 4, 5, 6\}$
d) $\{1, 2\}$

14. **[Practice Question]** If $A$ and $B$ are subsets of a universal set $U$ such that $A \subseteq B$, then $A \cup (B \cap A')$ is equal to
a) $A$
b) $B$
c) $A'$
d) $\phi$

15. **[AMUEEE 2026]** Let $P(X)$ denote the power set of $X$, where $X$ is any non-empty set. For non-empty sets $A$ and $B$, which of the following is incorrect?
a) $P(A) \subseteq P(B) \Rightarrow A \subseteq B$
b) $P(A \cap B) \subseteq P(A) \cap P(B)$
c) $P(A) \cup P(B) \subseteq P(A \cup B)$
d) $P(A \cup B) \subseteq P(A) \cup P(B)$

#### Answer Key (Topic 1.1)
1. c
2. a
3. b
4. c
5. b
6. a
7. b
8. b
9. b
10. c
11. b
12. c
13. b
14. b
15. d

#### Step-by-Step Solutions (Topic 1.1)
1. **c:** Integers whose square is strictly less than $10$ are $-3, -2, -1, 0, 1, 2, 3$ (since $(\pm 3)^2 = 9 < 10$ and $(\pm 4)^2 = 16$). Total count is $n(A) = 7$.
2. **a:** Using the binomial theorem, $4^n = (1 + 3)^n = 1 + 3n + 9\binom{n}{2} + 27\binom{n}{3} + \dots$, so $4^n - 3n - 1$ is always a multiple of $9$. Putting $n = 1, 2, 3$ gives $X = \{0, 9, 54, \dots\}$, while $Y = \{0, 9, 18, 27, 36, 45, 54, \dots\}$ contains **all** non-negative multiples of $9$. Hence $X$ is a proper subset of $Y$, i.e. $X \subset Y$.
3. **b:** Primes less than $12$ are $S = \{2, 3, 5, 7, 11\}$, so $n(S) = 5$. Total subsets $= 2^5 = 32$, and proper subsets (excluding $S$ itself) $= 2^5 - 1 = 31$.
4. **c:** Since $n(A) = 1$, $P(A) = \{\phi, \{a\}\}$ has $n(P(A)) = 2^1 = 2$. Therefore $P(P(A))$ has $2^2 = 4$ elements.
5. **b:** For $[-2, 4) \cap (1, 6]$, the left bound is $\max(-2, 1) = 1$ (open, since $1 \notin Q$) and the right bound is $\min(4, 6) = 4$ (open, since $4 \notin P$). Hence $P \cap Q = (1, 4)$.
6. **a:** By De Morgan's law, $(A \cap B' \cap C')' = A' \cup B \cup C$. Intersecting with $C'$ gives $(A' \cup B) \cap C'$. Now intersect with $(A \cup B \cup C)$: note that $(A \cup B \cup C) \cap C' = (A \cup B) \cap C'$. Therefore $[(A \cup B) \cap (A' \cup B)] \cap C' = [B \cup (A \cap A')] \cap C' = B \cap C'$.
7. **b:** By De Morgan's law, $A' \cap B' = (A \cup B)'$. Here $A \cup B = \{1, 2, 3, 4, 5, 6, 8, 10\}$. Removing these from $U = \{1, \dots, 10\}$ leaves $\{7, 9\}$.
8. **b:** Since $A$ and $B$ are disjoint, $A \cap B = \phi$, so no element of $B$ lies in $A$. That means $B \subseteq A'$, and therefore $B \cap A' = B$.
9. **b:** First find $n(A \cap B) = n(A) + n(B) - n(A \cup B) = 25 + 32 - 45 = 12$. Then $n(A - B) = n(A) - n(A \cap B) = 25 - 12 = 13$. (Shortcut: $n(A - B) = n(A \cup B) - n(B) = 45 - 32 = 13$.)
10. **c:** Solve $x^2 - 5x + 6 = (x - 2)(x - 3) \le 0 \implies A = [2, 3]$. Solve $|x - 2| < 2 \implies -2 < x - 2 < 2 \implies B = (0, 4)$. Since $A \subset B$, $A \cup B = B = (0, 4)$.
11. **b:** Fill the Venn diagram from the center outward: all three $= 10$; milk & coffee only $= 20 - 10 = 10$; coffee & tea only $= 30 - 10 = 20$; milk & tea only $= 25 - 10 = 15$; milk only $= 12$; coffee only $= 5$; tea only $= 8$. Total taking at least one drink $= 12 + 5 + 8 + 10 + 20 + 15 + 10 = 80$. Students taking none $= 100 - 80 = 20$.
12. **c:** The minimum of $n(A \cup B)$ happens when the smaller set lies completely inside the larger set: $\max(15, 22) = 22$. The maximum happens when $A$ and $B$ are disjoint: $15 + 22 = 37$.
13. **b:** $A - B = \{1, 2\}$ and $B - A = \{5, 6\}$. Taking their union gives $A \triangle B = \{1, 2, 5, 6\}$.
14. **b:** By the distributive law, $A \cup (B \cap A') = (A \cup B) \cap (A \cup A') = (A \cup B) \cap U = A \cup B$. Since $A \subseteq B$, we have $A \cup B = B$.
15. **d:** Test (d) with $A = \{1\}$ and $B = \{2\}$: then $A \cup B = \{1, 2\}$, so $\{1, 2\} \in P(A \cup B)$, but $\{1, 2\}$ is neither a subset of $A$ nor a subset of $B$, so $\{1, 2\} \notin P(A) \cup P(B)$. Hence statement (d) is incorrect. (Statements (a), (b), and (c) always hold for all sets.)

---
## Topic 1.2: Relations and Functions

### Full Detailed Explanation

#### Everyday Intuition
Imagine a juice vending machine with labelled buttons (`Apple`, `Mango`, `Orange`). When you press **one** button, **exactly one** drink drops out—pressing `Mango` will never randomly give you both mango juice and lemon juice at the same time. That machine is a **function**! Two different buttons might both give `Water` (that is still allowed), but one single button can never give two conflicting outputs. A **relation**, on the other hand, is a looser pairing—like pairing every student in your school with every club they joined (one student can join zero, one, or many clubs).

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 680 250" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Arrow diagrams comparing a valid function with domain, co-domain, and range versus a relation that is not a function" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u01t2-ok" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#0F9D58"/></marker>
    <marker id="u01t2-bad" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
  </defs>
  <rect x="4" y="4" width="672" height="242" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="340" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Arrow Diagrams: Function vs. Non-Function Relation</text>

  <g transform="translate(22,42)">
    <text x="150" y="14" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">VALID FUNCTION (f : A → B)</text>
    <ellipse cx="62" cy="100" rx="44" ry="70" fill="#2563EB" fill-opacity="0.12" stroke="#2563EB" stroke-width="1.8"/>
    <ellipse cx="238" cy="100" rx="50" ry="74" fill="#0F9D58" fill-opacity="0.10" stroke="#0F9D58" stroke-width="1.8"/>
    <text x="62" y="185" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#2563EB">Domain = {1, 2, 3}</text>
    <text x="238" y="185" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0F9D58">Co-domain = {a, b, c, d}</text>
    <text x="238" y="199" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Range = {a, b} ⊆ Co-domain</text>
    <circle cx="62" cy="64" r="3.5" fill="#2563EB"/><text x="48" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" text-anchor="end" fill="currentColor">1</text>
    <circle cx="62" cy="100" r="3.5" fill="#2563EB"/><text x="48" y="104" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" text-anchor="end" fill="currentColor">2</text>
    <circle cx="62" cy="136" r="3.5" fill="#2563EB"/><text x="48" y="140" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" text-anchor="end" fill="currentColor">3</text>
    <circle cx="230" cy="58" r="3.5" fill="#0F9D58"/><text x="242" y="62" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" fill="currentColor">a</text>
    <circle cx="230" cy="86" r="3.5" fill="#0F9D58"/><text x="242" y="90" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" fill="currentColor">b</text>
    <circle cx="230" cy="116" r="3.5" fill="#64748B"/><text x="242" y="120" font-family="system-ui,sans-serif" font-size="11.5" fill="#64748B">c</text>
    <circle cx="230" cy="144" r="3.5" fill="#64748B"/><text x="242" y="148" font-family="system-ui,sans-serif" font-size="11.5" fill="#64748B">d</text>
    <line x1="66" y1="64" x2="223" y2="59" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#u01t2-ok)"/>
    <line x1="66" y1="100" x2="223" y2="87" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#u01t2-ok)"/>
    <line x1="66" y1="136" x2="223" y2="88" stroke="#0F9D58" stroke-width="1.8" marker-end="url(#u01t2-ok)"/>
  </g>

  <line x1="340" y1="48" x2="340" y2="230" stroke="#64748B" stroke-opacity="0.35" stroke-width="1.2" stroke-dasharray="4 4"/>

  <g transform="translate(362,42)">
    <text x="150" y="14" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#DC2626">NOT A FUNCTION (Just a Relation)</text>
    <ellipse cx="62" cy="100" rx="44" ry="70" fill="#DC2626" fill-opacity="0.09" stroke="#DC2626" stroke-width="1.8"/>
    <ellipse cx="238" cy="100" rx="50" ry="74" fill="#64748B" fill-opacity="0.08" stroke="#64748B" stroke-width="1.6"/>
    <text x="62" y="185" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="#DC2626">1 splits to 2 outputs!</text>
    <text x="238" y="185" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="#64748B">3 has no output arrow</text>
    <circle cx="62" cy="64" r="3.5" fill="#DC2626"/><text x="48" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" text-anchor="end" fill="currentColor">1</text>
    <circle cx="62" cy="100" r="3.5" fill="#DC2626"/><text x="48" y="104" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" text-anchor="end" fill="currentColor">2</text>
    <circle cx="62" cy="136" r="3.5" fill="#64748B"/><text x="48" y="140" font-family="system-ui,sans-serif" font-size="11.5" fill="#64748B" text-anchor="end">3</text>
    <circle cx="230" cy="64" r="3.5" fill="#DC2626"/><text x="242" y="68" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" fill="currentColor">p</text>
    <circle cx="230" cy="100" r="3.5" fill="#DC2626"/><text x="242" y="104" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" fill="currentColor">q</text>
    <circle cx="230" cy="136" r="3.5" fill="#0F9D58"/><text x="242" y="140" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600" fill="currentColor">r</text>
    <line x1="66" y1="64" x2="223" y2="64" stroke="#DC2626" stroke-width="1.9" marker-end="url(#u01t2-bad)"/>
    <line x1="66" y1="64" x2="223" y2="98" stroke="#DC2626" stroke-width="1.9" marker-end="url(#u01t2-bad)"/>
    <line x1="66" y1="100" x2="223" y2="134" stroke="#64748B" stroke-width="1.5" stroke-dasharray="3 2"/>
  </g>
</svg>

<svg viewBox="0 0 680 318" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Graphs of four key real-valued functions: modulus, signum, greatest integer, and rational reciprocal" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u01t2-ax" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="672" height="310" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="340" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Essential Real-Valued Function Graphs</text>

  <g transform="translate(22,42)">
    <rect x="0" y="0" width="308" height="122" rx="7" fill="none" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
    <text x="14" y="18" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#2563EB">1. Modulus: f(x) = |x|</text>
    <line x1="64" y1="92" x2="256" y2="92" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" marker-end="url(#u01t2-ax)"/>
    <line x1="160" y1="112" x2="160" y2="26" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" marker-end="url(#u01t2-ax)"/>
    <polyline points="96,28 160,92 224,28" fill="none" stroke="#2563EB" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="160" cy="92" r="3.5" fill="#2563EB"/>
    <text x="160" y="116" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Domain: ℝ  ·  Range: [0, ∞)</text>
  </g>

  <g transform="translate(350,42)">
    <rect x="0" y="0" width="308" height="122" rx="7" fill="none" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
    <text x="14" y="18" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#0F9D58">2. Signum: f(x) = sgn(x)</text>
    <line x1="64" y1="68" x2="256" y2="68" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" marker-end="url(#u01t2-ax)"/>
    <line x1="160" y1="108" x2="160" y2="26" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" marker-end="url(#u01t2-ax)"/>
    <line x1="164" y1="40" x2="246" y2="40" stroke="#0F9D58" stroke-width="2.6"/>
    <line x1="74" y1="96" x2="156" y2="96" stroke="#0F9D58" stroke-width="2.6"/>
    <circle cx="160" cy="40" r="4" fill="none" stroke="#0F9D58" stroke-width="2"/>
    <circle cx="160" cy="96" r="4" fill="none" stroke="#0F9D58" stroke-width="2"/>
    <circle cx="160" cy="68" r="4" fill="#0F9D58"/>
    <text x="148" y="43" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#0F9D58">+1</text>
    <text x="172" y="99" font-family="system-ui,sans-serif" font-size="9.5" fill="#0F9D58">−1</text>
    <text x="160" y="116" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Domain: ℝ  ·  Range: {−1, 0, 1}</text>
  </g>

  <g transform="translate(22,178)">
    <rect x="0" y="0" width="308" height="122" rx="7" fill="none" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
    <text x="14" y="18" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#DC2626">3. Greatest Integer: f(x) = [x]</text>
    <line x1="58" y1="74" x2="262" y2="74" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" marker-end="url(#u01t2-ax)"/>
    <line x1="160" y1="108" x2="160" y2="26" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" marker-end="url(#u01t2-ax)"/>
    <line x1="106" y1="102" x2="130" y2="102" stroke="#DC2626" stroke-width="2.4"/>
    <circle cx="106" cy="102" r="3" fill="#DC2626"/><circle cx="133" cy="102" r="3" fill="none" stroke="#DC2626" stroke-width="1.8"/>
    <line x1="133" y1="88" x2="157" y2="88" stroke="#DC2626" stroke-width="2.4"/>
    <circle cx="133" cy="88" r="3" fill="#DC2626"/><circle cx="160" cy="88" r="3" fill="none" stroke="#DC2626" stroke-width="1.8"/>
    <line x1="160" y1="74" x2="184" y2="74" stroke="#DC2626" stroke-width="2.4"/>
    <circle cx="160" cy="74" r="3" fill="#DC2626"/><circle cx="187" cy="74" r="3" fill="none" stroke="#DC2626" stroke-width="1.8"/>
    <line x1="187" y1="60" x2="211" y2="60" stroke="#DC2626" stroke-width="2.4"/>
    <circle cx="187" cy="60" r="3" fill="#DC2626"/><circle cx="214" cy="60" r="3" fill="none" stroke="#DC2626" stroke-width="1.8"/>
    <line x1="214" y1="46" x2="238" y2="46" stroke="#DC2626" stroke-width="2.4"/>
    <circle cx="214" cy="46" r="3" fill="#DC2626"/><circle cx="241" cy="46" r="3" fill="none" stroke="#DC2626" stroke-width="1.8"/>
    <text x="160" y="116" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Domain: ℝ  ·  Range: ℤ (step function)</text>
  </g>

  <g transform="translate(350,178)">
    <rect x="0" y="0" width="308" height="122" rx="7" fill="none" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>
    <text x="14" y="18" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" fill="#7C3AED">4. Rational Reciprocal: f(x) = 1/x</text>
    <line x1="64" y1="68" x2="256" y2="68" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" marker-end="url(#u01t2-ax)"/>
    <line x1="160" y1="108" x2="160" y2="26" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.2" marker-end="url(#u01t2-ax)"/>
    <path d="M 168 30 Q 176 58 248 63" fill="none" stroke="#7C3AED" stroke-width="2.4"/>
    <path d="M 152 104 Q 144 76 72 72" fill="none" stroke="#7C3AED" stroke-width="2.4"/>
    <text x="160" y="116" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">Domain: ℝ − {0}  ·  Range: ℝ − {0}</text>
  </g>
</svg>

1. **Ordered Pairs and Cartesian Product:**
   - An **ordered pair** $(a, b)$ tracks **order**, so $(a, b) = (c, d) \iff a = c \text{ and } b = d$. In general, $(a, b) \neq (b, a)$.
   - For non-empty sets $A$ and $B$, the **Cartesian product** is $A \times B = \{(a, b) \mid a \in A, b \in B\}$. If either set is empty, $A \times B = \phi$.
   - Cardinality: $\lvert A \times B \rvert = \lvert A \rvert \cdot \lvert B \rvert$.
   - Extending to real numbers: $\mathbb{R} \times \mathbb{R} = \{(x, y) \mid x, y \in \mathbb{R}\}$ represents the entire 2D coordinate plane, and $\mathbb{R} \times \mathbb{R} \times \mathbb{R} = \{(x, y, z) \mid x, y, z \in \mathbb{R}\}$ represents 3D space (ordered triplets).
   - Useful distributive laws: $A \times (B \cup C) = (A \times B) \cup (A \times C)$, $A \times (B \cap C) = (A \times B) \cap (A \times C)$, and $(A \times B) \cap (C \times D) = (A \cap C) \times (B \cap D)$.
2. **Relations:**
   - A **relation** $R$ from set $A$ to set $B$ is **any subset** of $A \times B$.
   - If $n(A) = p$ and $n(B) = q$, then $n(A \times B) = pq$, so the total number of possible relations from $A$ to $B$ is $2^{pq}$.
   - **Domain of $R$:** set of all **first** elements appearing in pairs of $R$.
   - **Co-domain of $R$:** the entire target set $B$.
   - **Range of $R$:** set of all **second** elements appearing in pairs of $R$. Always $\text{Range}(R) \subseteq \text{Co-domain}(R)$.
3. **Functions as Special Relations:**
   - A relation $f$ from $A$ to $B$ (written $f : A \to B$) is a **function** if **every** element $x \in A$ has **one and only one** image $y \in B$.
   - **Vertical Line Test:** A curve in the $xy$-plane is the graph of a function $y = f(x)$ if and only if no vertical line cuts the curve more than once.
   - A **real-valued function** has range $\subseteq \mathbb{R}$; a **real function** has both domain and range $\subseteq \mathbb{R}$.
4. **Standard Real-Valued Functions & Their Graphs:**
   - **Constant function** $f(x) = c$: flat horizontal line; Domain $= \mathbb{R}$, Range $= \{c\}$.
   - **Identity function** $f(x) = x$: $45^\circ$ line through the origin; Domain $= \mathbb{R}$, Range $= \mathbb{R}$.
   - **Polynomial function** $f(x) = a_0 + a_1 x + \dots + a_n x^n$: smooth curve with Domain $= \mathbb{R}$. Even-degree quadratics $ax^2 + bx + c$ ($a > 0$) attain a global minimum at $x = -b/(2a)$.
   - **Rational function** $f(x) = \frac{p(x)}{q(x)}$: Domain excludes all roots of $q(x) = 0$.
   - **Modulus (absolute value)** $f(x) = \lvert x \rvert$: equals $x$ if $x \ge 0$ and $-x$ if $x < 0$. Sharp V-shape at $(0, 0)$; Domain $= \mathbb{R}$, Range $= [0, \infty)$.
   - **Signum function** $f(x) = \operatorname{sgn}(x)$: equals $1$ if $x > 0$, $0$ if $x = 0$, and $-1$ if $x < 0$ (equivalently $\frac{\lvert x \rvert}{x}$ for $x \neq 0$). Domain $= \mathbb{R}$, Range $= \{-1, 0, 1\}$.
   - **Greatest Integer Function (Floor)** $f(x) = [x]$ (or $\lfloor x \rfloor$): the largest integer **less than or equal to** $x$. Examples: $[2.9] = 2$, $[4] = 4$, $[-2.1] = -3$ (NOT $-2$!). Staircase graph; Domain $= \mathbb{R}$, Range $= \mathbb{Z}$.
5. **Algebra of Real Functions & Domain Rules:**
   - If $f$ has domain $D_1$ and $g$ has domain $D_2$, then $f + g$, $f - g$, and $fg$ all have domain $D_1 \cap D_2$.
   - Scalar multiple $(cf)(x) = c \cdot f(x)$ keeps domain $D_1$.
   - Quotient $(f/g)(x) = f(x)/g(x)$ has domain $(D_1 \cap D_2) - \{x \mid g(x) = 0\}$.
   - **Three Golden Domain Rules:** (i) Denominator $\neq 0$; (ii) Inside even root $\sqrt{u} \implies u \ge 0$; (iii) Inside $\log_b(u) \implies u > 0$, base $b > 0$, and $b \neq 1$.
   - **Periodicity basics:** A function is periodic with smallest positive period $T$ if $f(x + T) = f(x)$ for all $x$. Scaling $f(ax + b)$ changes period from $T$ to $\frac{T}{\lvert a \rvert}$. For sums/quotients of periodic functions with periods $T_1, T_2$, the candidate period is $\operatorname{LCM}(T_1, T_2)$ (verify no shorter half-period symmetry exists).

#### Formulas, Symbols & Conditions
- Cartesian product and relations:
  - $A \times B$: ordered pairs $(a, b)$ with $a \in A$ and $b \in B$.
  - $n(A \times B) = n(A) \cdot n(B)$ for finite sets $A, B$.
  - Number of relations from $A$ to $B$: $2^{n(A) \cdot n(B)}$.
  - $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$ (2D plane) and $\mathbb{R}^3 = \mathbb{R} \times \mathbb{R} \times \mathbb{R}$ (3D space).
- Key function definitions:
  - $f : A \to B$: function mapping every element of domain $A$ to a unique element of co-domain $B$.
  - $\lvert x \rvert = x$ for $x \ge 0$, and $-x$ for $x < 0$ (also $\sqrt{x^2} = \lvert x \rvert$).
  - $\operatorname{sgn}(x) = +1$ ($x > 0$), $0$ ($x = 0$), $-1$ ($x < 0$).
  - $[x]$: greatest integer $\le x$; satisfies $[x] \le x < [x] + 1$ and $[x + k] = [x] + k$ for any $k \in \mathbb{Z}$.
  - $\{x\} = x - [x]$: fractional part function, with range $[0, 1)$.
- Special integer identity for $[x] + [-x]$:
  - $[x] + [-x] = 0$ if $x \in \mathbb{Z}$, and $-1$ if $x \notin \mathbb{Z}$.
- Algebra of functions domains:
  - $\text{Dom}(f \pm g) = \text{Dom}(fg) = D_1 \cap D_2$.
  - $\text{Dom}(f / g) = (D_1 \cap D_2) \setminus \{x : g(x) = 0\}$.
- Logarithm domain conditions for $\log_{b(x)}(a(x))$:
  - $a(x) > 0$, $b(x) > 0$, and $b(x) \neq 1$ simultaneously.
- LCM rule for rational periods:
  - $\operatorname{LCM}\left(\frac{p}{q}, \frac{r}{s}\right) = \frac{\operatorname{LCM}(p, r)}{\operatorname{HCF}(q, s)}$ (fractions in lowest form).

#### Common Mistakes & Traps
- **Negative Greatest Integer Trap:** Students write $[-3.2] = -3$. Wrong! On the number line, $-4$ sits to the **left** of $-3.2$, so $[-3.2] = -4$.
- **Forgetting $\sqrt{x^2} = \lvert x \rvert$:** Writing $\sqrt{x^2} = x$ fails for negative $x$ (for example, $\sqrt{(-5)^2} = 5 = \lvert -5 \rvert$, not $-5$).
- **Forgetting base restrictions in $\log_{b(x)}(u(x))$:** Many students check only $u(x) > 0$ and forget $b(x) > 0$ and $b(x) \neq 1$.
- **Assuming Range = Co-domain:** Range is only the set of **actual outputs** hit by the arrows; co-domain can contain leftover unused elements.
- **Range of $y = \frac{ax + b}{cx + d}$:** Solving for $x$ in terms of $y$ gives the forbidden value $y = \frac{a}{c}$, so range is $\mathbb{R} - \{a/c\}$ (provided $ad - bc \neq 0$).
- **Ignoring the original domain when finding range:** Simplifying $\frac{x^2 - 4}{x - 2} = x + 2$ loses the hole at $x = 2$, so the value $y = 4$ is **excluded** from the range!

#### AMUEEE Speed Shortcuts
- **Shortcut 1 (Range of Linear-over-Linear Rational — under 10 s):** For $f(x) = \frac{ax + b}{cx + d}$ ($ad \neq bc$), the range is immediately $\mathbb{R} - \left\{\frac{a}{c}\right\}$—just divide the coefficients of $x$!
- **Shortcut 2 (Domain Option Elimination — under 20 s):** Pick a boundary or "suspect" value (like $x = -2, 0, 1, 2$) where two answer options disagree (one includes it, one excludes it) and plug it straight into $f(x)$ to knock out wrong options fast.
- **Shortcut 3 (Complement Counting for Subsets of $A \times B$ — under 25 s):** For "subsets with $3$ or more elements," subtract the tiny cases ($0, 1, 2$ elements) from $2^N$ instead of summing $\binom{N}{3} + \dots + \binom{N}{N}$.

### Solved Examples (Topic 1.2)

#### Example 1 (Basic)
If $(x - 2, 2y + 1) = (3, y - 4)$, find $x$ and $y$. Also, if $A = \{1, 2\}$ and $B = \{3, 4, 5\}$, find $n(A \times B)$ and the number of relations from $A$ to $B$.

**Solution:**
1. Equal ordered pairs have equal corresponding components:
   - $x - 2 = 3 \implies x = 5$.
   - $2y + 1 = y - 4 \implies y = -5$.
2. Here $n(A) = 2$ and $n(B) = 3$, so $n(A \times B) = 2 \times 3 = 6$.
3. Every relation from $A$ to $B$ is a subset of $A \times B$. Thus total relations $= 2^6 = 64$.

#### Example 2 (Moderate)
Let $A = \{1, 2, 3, 4, 5, 6\}$. Define a relation $R$ on $A$ by $R = \{(x, y) \mid y = x + 2\}$. Write $R$ in roster form, find its domain, co-domain, and range, and check whether $R$ is a function on $A$.

**Solution:**
1. Test every $x \in A$ and keep only pairs where $y = x + 2 \in A$:
   - $x = 1 \implies y = 3$; $x = 2 \implies y = 4$; $x = 3 \implies y = 5$; $x = 4 \implies y = 6$.
   - For $x = 5$, $y = 7 \notin A$; for $x = 6$, $y = 8 \notin A$.
2. So $R = \{(1, 3), (2, 4), (3, 5), (4, 6)\}$.
3. Domain $= \{1, 2, 3, 4\}$; Co-domain $= A = \{1, 2, 3, 4, 5, 6\}$; Range $= \{3, 4, 5, 6\}$.
4. $R$ is **not** a function from $A$ to $A$, because elements $5$ and $6$ in $A$ have no image under $R$.

#### Example 3 (Moderate — Domain & Range of Radical Function)
Find the domain and range of the real function $f(x) = \sqrt{16 - x^2}$.

**Solution:**
1. **Domain:** The expression inside the square root must be non-negative:
$$16 - x^2 \ge 0 \implies x^2 \le 16 \implies -4 \le x \le 4$$
So Domain $= [-4, 4]$.
2. **Range:** Let $y = \sqrt{16 - x^2}$. Since the principal square root is always $\ge 0$, we know $y \ge 0$. Squaring gives $x^2 = 16 - y^2 \ge 0 \implies y^2 \le 16 \implies -4 \le y \le 4$. Combining with $y \ge 0$ gives Range $= [0, 4]$.

#### Example 4 (Tricky — Greatest Integer & Modulus Combined)
Find the domain of the function $f(x) = \frac{1}{\sqrt{[x]^2 - [x] - 6}}$.

**Solution:**
1. Inside a square root **in the denominator**, the quantity must be **strictly positive**:
$$[x]^2 - [x] - 6 > 0$$
2. Factor with $t = [x]$: $(t - 3)(t + 2) > 0$. This gives $t < -2$ or $t > 3$.
3. Because $t = [x]$ is an **integer**, we have:
   - $[x] < -2 \iff [x] \le -3 \iff x < -2$ (check: if $x = -2.01$, $[-2.01] = -3 \le -3$; if $x = -2$, $[-2] = -2$, excluded!).
   - $[x] > 3 \iff [x] \ge 4 \iff x \ge 4$ (check: if $x = 3.99$, $[3.99] = 3$, excluded; if $x = 4$, $[4] = 4$, included!).
4. Therefore, Domain $= (-\infty, -2) \cup [4, \infty)$.

#### Example 5 (AMUEEE Entrance Level — Range of Rational Function)
Find the range of $f(x) = \frac{x^2 - 9}{x - 3}$ and also find the domain of $g(x) = \frac{\sqrt{x - 1}}{\lvert x \rvert - 3}$.

**Solution:**
1. **Range of $f$:** Domain requires $x \neq 3$. For all $x \neq 3$, factor and cancel:
$$f(x) = \frac{(x - 3)(x + 3)}{x - 3} = x + 3$$
As $x$ takes all real values except $3$, $x + 3$ takes all real values except $3 + 3 = 6$. Thus Range$(f) = \mathbb{R} - \{6\}$.
2. **Domain of $g$:** Need two conditions simultaneously:
   - $x - 1 \ge 0 \implies x \ge 1$.
   - $\lvert x \rvert - 3 \neq 0 \implies x \neq 3, -3$.
3. Since $-3$ is already outside $[1, \infty)$, removing $3$ gives Domain$(g) = [1, 3) \cup (3, \infty)$.

### "Try These" (Topic 1.2)

1. **[Practice Question]** If $(2x + y, 3x - y) = (7, 3)$, then the ordered pair $(x, y)$ is
a) $(3, 1)$
b) $(2, 3)$
c) $(2, -3)$
d) $(1, 5)$

2. **[AMUEEE 2019]** Let $Y = \{1, 2, 3, 4, 5\}$, $A = \{1, 2\}$, $B = \{3, 4, 5\}$ and $\phi$ denote null set. If $(A \times B)$ denotes Cartesian product of the sets $A$ and $B$, then $(Y \times A) \cap (Y \times B)$ is
a) $Y$
b) $A$
c) $B$
d) $\phi$

3. **[Practice Question]** If $n(A) = 3$ and $n(B) = 2$, the total number of relations that can be defined from $A$ to $B$ is
a) $6$
b) $12$
c) $32$
d) $64$

4. **[AMUEEE 2023]** Let $A$ and $B$ be two sets containing $2$ elements and $4$ elements respectively. The number of subsets of $A \times B$ having $3$ or more elements, is
a) $256$
b) $220$
c) $219$
d) $211$

5. **[Practice Question]** Which of the following relations from $A = \{1, 2, 3\}$ to $B = \{4, 5, 6\}$ is a **function**?
a) $\{(1, 4), (1, 5), (2, 6), (3, 4)\}$
b) $\{(1, 4), (2, 5)\}$
c) $\{(1, 5), (2, 5), (3, 6)\}$
d) $\{(1, 4), (2, 5), (2, 6), (3, 6)\}$

6. **[Practice Question]** The domain and range of the real function $f(x) = \sqrt{9 - x^2}$ are respectively
a) $[-3, 3]$ and $[-3, 3]$
b) $[-3, 3]$ and $[0, 3]$
c) $(0, 3)$ and $[0, 3]$
d) $[-3, 3]$ and $[0, 9]$

7. **[AMUEEE 2017]** The range of the function $f(x) = \frac{2 + x}{2 - x}$, $x \neq 2$ is
a) $\mathbb{R}$
b) $\mathbb{R} - \{-1\}$
c) $\mathbb{R} - \{1\}$
d) $\mathbb{R} - \{2\}$

8. **[Practice Question]** Where $[\cdot]$ denotes the greatest integer function, the value of $\operatorname{sgn}(-7) + [3.7] + \lvert -4.2 \rvert + [-1.3]$ is
a) $5.2$
b) $4.2$
c) $6.2$
d) $3.2$

9. **[Practice Question]** The range of the function $f(x) = \frac{\lvert x - 3 \rvert}{x - 3}$, $x \neq 3$ is
a) $[-1, 1]$
b) $\mathbb{R} - \{3\}$
c) $\{-1, 0, 1\}$
d) $\{-1, 1\}$

10. **[AMUEEE 2019]** The domain of the function $f(x) = \log_{3 + x}(x^2 - 1)$ is
a) $(-3, -1) \cup (1, \infty)$
b) $[-3, -1] \cup [1, \infty)$
c) $(-3, -2) \cup (-2, -1) \cup (1, \infty)$
d) $[-3, -2) \cup (-2, -1) \cup (1, \infty)$

11. **[Practice Question]** For all $x \in \mathbb{R}$, the range of the polynomial function $f(x) = x^2 - 4x + 7$ is
a) $(-\infty, 3]$
b) $[3, \infty)$
c) $[7, \infty)$
d) $[0, \infty)$

12. **[Practice Question]** If $f(x) = \sqrt{x + 2}$ and $g(x) = x - 1$, then the domain of the quotient function $(f/g)(x)$ is
a) $[-2, \infty)$
b) $(-2, 1) \cup (1, \infty)$
c) $[-2, 1) \cup (1, \infty)$
d) $\mathbb{R} - \{1\}$

13. **[Practice Question]** Where $[\cdot]$ denotes the greatest integer function, the range of the fractional part function $f(x) = x - [x]$ for all $x \in \mathbb{R}$ is
a) $[0, 1]$
b) $(0, 1)$
c) $[0, 1)$
d) $(0, 1]$

14. **[Practice Question]** If $f(x) = \frac{1}{1 - x}$ ($x \neq 1$), then the value of $f(f(f(2)))$ is
a) $-1$
b) $\frac{1}{2}$
c) $2$
d) $1$

15. **[AMUEEE 2025]** Domain of definition of the function $f(x) = \frac{3}{4 - x^2} + \log_{10}(x^3 - x)$ is
a) $(1, 2)$
b) $(-1, 0) \cup (1, 2)$
c) $(1, 2) \cup (2, \infty)$
d) $(-1, 0) \cup (1, 2) \cup (2, \infty)$

#### Answer Key (Topic 1.2)
1. b
2. d
3. d
4. c
5. c
6. b
7. b
8. b
9. d
10. c
11. b
12. c
13. c
14. c
15. d

#### Step-by-Step Solutions (Topic 1.2)
1. **b:** Equate components: $2x + y = 7$ and $3x - y = 3$. Adding the two equations gives $5x = 10 \implies x = 2$. Substituting back gives $4 + y = 7 \implies y = 3$.
2. **d:** Using the Cartesian product law $(Y \times A) \cap (Y \times B) = Y \times (A \cap B)$. Since $A = \{1, 2\}$ and $B = \{3, 4, 5\}$ share no elements, $A \cap B = \phi$, so $Y \times \phi = \phi$.
3. **d:** We have $n(A \times B) = 3 \times 2 = 6$. Total relations $= 2^{n(A \times B)} = 2^6 = 64$.
4. **c:** Here $\lvert A \times B \rvert = 2 \times 4 = 8$, so total subsets $= 2^8 = 256$. Subtract subsets with $0$, $1$, or $2$ elements: $\binom{8}{0} + \binom{8}{1} + \binom{8}{2} = 1 + 8 + 28 = 37$. Therefore $256 - 37 = 219$.
5. **c:** In (a) and (d), inputs $1$ and $2$ respectively map to two different outputs. In (b), input $3 \in A$ has no image. In (c), every element of $A$ ($1, 2, 3$) maps to a **unique** output in $B$ (many-to-one is allowed!).
6. **b:** For $\sqrt{9 - x^2}$ to be real, $9 - x^2 \ge 0 \implies x \in [-3, 3]$. Since the square root is non-negative and reaches its maximum $3$ at $x = 0$ and minimum $0$ at $x = \pm 3$, the range is $[0, 3]$.
7. **b:** Set $y = \frac{2 + x}{2 - x} \implies 2y - xy = 2 + x \implies x(y + 1) = 2y - 2 \implies x = \frac{2y - 2}{y + 1}$. This is defined for all $y \neq -1$, and $x$ can never equal $2$ (since $\frac{2y - 2}{y + 1} = 2 \implies -2 = 2$, impossible). Hence range $= \mathbb{R} - \{-1\}$. (Shortcut: ratio of $x$-coefficients is $1/(-1) = -1$.)
8. **b:** Evaluate each term carefully: $\operatorname{sgn}(-7) = -1$, $[3.7] = 3$, $\lvert -4.2 \rvert = 4.2$, and $[-1.3] = -2$ (largest integer $\le -1.3$). Sum $= -1 + 3 + 4.2 + (-2) = 4.2$.
9. **d:** If $x > 3$, $\lvert x - 3 \rvert = x - 3$, so $f(x) = +1$. If $x < 3$, $\lvert x - 3 \rvert = -(x - 3)$, so $f(x) = -1$. Since $x = 3$ is excluded, $0$ is never attained; range is $\{-1, 1\}$.
10. **c:** Three conditions for $\log_{3 + x}(x^2 - 1)$: (i) $x^2 - 1 > 0 \implies x < -1$ or $x > 1$; (ii) base $3 + x > 0 \implies x > -3$; (iii) base $3 + x \neq 1 \implies x \neq -2$. Intersecting all three gives $(-3, -2) \cup (-2, -1) \cup (1, \infty)$.
11. **b:** Complete the square: $f(x) = (x - 2)^2 + 3$. Since $(x - 2)^2 \ge 0$ for all real $x$ (attaining $0$ at $x = 2$), the minimum value is $3$ with no upper bound. Range $= [3, \infty)$.
12. **c:** $\text{Dom}(f) = \{x \mid x + 2 \ge 0\} = [-2, \infty)$, and $\text{Dom}(g) = \mathbb{R}$. We must also exclude $g(x) = 0$, i.e. $x = 1$. Hence domain $= [-2, 1) \cup (1, \infty)$.
13. **c:** By definition of floor, $[x] \le x < [x] + 1$. Subtracting $[x]$ everywhere gives $0 \le x - [x] < 1$. Thus the range is $[0, 1)$ (it hits $0$ at every integer, never reaches $1$).
14. **c:** Compute step by step: $f(2) = \frac{1}{1 - 2} = -1$; next $f(-1) = \frac{1}{1 - (-1)} = \frac{1}{2}$; finally $f\left(\frac{1}{2}\right) = \frac{1}{1 - 1/2} = 2$.
15. **d:** Two conditions: (1) $4 - x^2 \neq 0 \implies x \neq \pm 2$; (2) $x^3 - x = x(x - 1)(x + 1) > 0$. By wavy-curve sign analysis (roots $-1, 0, 1$), the product is positive on $(-1, 0) \cup (1, \infty)$. Excluding $x = 2$ ($-2$ is already excluded) yields $(-1, 0) \cup (1, 2) \cup (2, \infty)$.

---

## Topic 1.3: Trigonometric Functions

### Full Detailed Explanation

#### Everyday Intuition
In Class 10, you learned $\sin\theta$, $\cos\theta$, and $\tan\theta$ inside a right triangle, so $\theta$ was trapped between $0^\circ$ and $90^\circ$. Now imagine riding a giant Ferris wheel of radius $1$ unit centered at the origin $(0, 0)$! As the wheel turns anticlockwise (positive angle) or clockwise (negative angle), your seat moves all the way around—past $90^\circ$, $180^\circ$, $270^\circ$, $360^\circ$, and even $1000^\circ$. At **every** moment, your horizontal position is $\cos\theta$ and your height above the center is $\sin\theta$. That single picture explains every negative sign, every graph wave, and every general solution in trigonometry!

#### Step-by-Step Concept Mechanism

<svg viewBox="0 0 680 282" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Unit circle definition of sine and cosine with positive and negative angles and ASTC quadrant signs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u01t3-ax" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
    <marker id="u01t3-ab" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB"/></marker>
    <marker id="u01t3-ar" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#DC2626"/></marker>
  </defs>
  <rect x="4" y="4" width="672" height="274" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="340" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Unit Circle (r = 1): Coordinates, Angle Sign &amp; ASTC Rule</text>

  <g transform="translate(20,40)">
    <line x1="25" y1="115" x2="295" y2="115" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.3" marker-end="url(#u01t3-ax)"/>
    <line x1="160" y1="226" x2="160" y2="10" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.3" marker-end="url(#u01t3-ax)"/>
    <circle cx="160" cy="115" r="88" fill="#2563EB" fill-opacity="0.06" stroke="#2563EB" stroke-width="2"/>
    <text x="256" y="109" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">(1, 0)</text>
    <text x="64" y="109" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">(−1, 0)</text>
    <text x="167" y="22" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">(0, 1)</text>
    <text x="167" y="216" font-family="system-ui,sans-serif" font-size="9.5" fill="#64748B">(0, −1)</text>
    <!-- Right triangle at theta = 40 deg -->
    <line x1="160" y1="115" x2="227" y2="58" stroke="#2563EB" stroke-width="2.2"/>
    <line x1="227" y1="58" x2="227" y2="115" stroke="#DC2626" stroke-width="2.2"/>
    <line x1="160" y1="115" x2="227" y2="115" stroke="#0F9D58" stroke-width="2.2"/>
    <rect x="219" y="107" width="8" height="8" fill="none" stroke="currentColor" stroke-opacity="0.6" stroke-width="1"/>
    <circle cx="227" cy="58" r="4.2" fill="#7C3AED"/>
    <text x="234" y="54" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#7C3AED">P(cos θ, sin θ)</text>
    <text x="233" y="90" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">sin θ</text>
    <text x="193" y="128" font-family="system-ui,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#0F9D58">cos θ</text>
    <text x="184" y="81" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#2563EB">1</text>
    <!-- Positive angle arc -->
    <path d="M 192 115 A 32 32 0 0 0 184 94" fill="none" stroke="#2563EB" stroke-width="1.6" marker-end="url(#u01t3-ab)"/>
    <text x="199" y="101" font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" fill="#2563EB">+θ</text>
    <!-- Negative angle arc -->
    <path d="M 192 115 A 32 32 0 0 1 184 136" fill="none" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="3 2" marker-end="url(#u01t3-ar)"/>
    <text x="200" y="139" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#DC2626">−θ</text>
    <text x="160" y="236" font-family="system-ui,sans-serif" font-size="9.8" text-anchor="middle" fill="#64748B">Pythagoras gives cos²θ + sin²θ = 1</text>
  </g>

  <g transform="translate(362,56)">
    <rect x="0" y="0" width="290" height="176" rx="8" fill="none" stroke="#64748B" stroke-opacity="0.45" stroke-width="1.3"/>
    <line x1="145" y1="8" x2="145" y2="168" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
    <line x1="8" y1="88" x2="282" y2="88" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2"/>
    <rect x="148" y="8" width="134" height="77" rx="5" fill="#0F9D58" fill-opacity="0.11"/>
    <rect x="8" y="8" width="134" height="77" rx="5" fill="#2563EB" fill-opacity="0.11"/>
    <rect x="8" y="91" width="134" height="77" rx="5" fill="#B8860B" fill-opacity="0.12"/>
    <rect x="148" y="91" width="134" height="77" rx="5" fill="#7C3AED" fill-opacity="0.11"/>
    <text x="215" y="34" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#0F9D58">Q-I (0°–90°)</text>
    <text x="215" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">A — ALL +ve</text>
    <text x="215" y="71" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(+, +)</text>

    <text x="75" y="34" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#2563EB">Q-II (90°–180°)</text>
    <text x="75" y="54" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">S — sin, csc +ve</text>
    <text x="75" y="71" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(−, +)</text>

    <text x="75" y="118" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#B8860B">Q-III (180°–270°)</text>
    <text x="75" y="138" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">T — tan, cot +ve</text>
    <text x="75" y="155" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(−, −)</text>

    <text x="215" y="118" font-family="system-ui,sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#7C3AED">Q-IV (270°–360°)</text>
    <text x="215" y="138" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="currentColor">C — cos, sec +ve</text>
    <text x="215" y="155" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="middle" fill="#64748B">(+, −)</text>
    <text x="145" y="198" font-family="system-ui,sans-serif" font-size="10.2" font-weight="600" text-anchor="middle" fill="#64748B">&quot;All Students Take Coffee&quot;  (I → II → III → IV)</text>
  </g>
</svg>

<svg viewBox="0 0 680 236" width="100%" style="max-width:720px; height:auto; display:block; margin:12px auto;" role="img" aria-label="Graphs of sine, cosine over minus pi to 2 pi and tangent over minus pi/2 to pi/2" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="u01t3-gw" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="currentColor"/></marker>
  </defs>
  <rect x="4" y="4" width="672" height="228" rx="10" fill="none" stroke="#C59B27" stroke-opacity="0.45" stroke-width="1.2"/>
  <text x="340" y="25" font-family="system-ui,sans-serif" font-size="13.5" font-weight="700" text-anchor="middle" fill="#B8860B">Key Trigonometric Graphs: sin x, cos x (Period 2π) and tan x (Period π)</text>

  <!-- Left panel: sin x and cos x -->
  <line x1="30" y1="124" x2="424" y2="124" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.3" marker-end="url(#u01t3-gw)"/>
  <line x1="164" y1="196" x2="164" y2="52" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.3" marker-end="url(#u01t3-gw)"/>
  <line x1="36" y1="74" x2="412" y2="74" stroke="#64748B" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="36" y1="174" x2="412" y2="174" stroke="#64748B" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="4 3"/>
  <text x="157" y="77" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">+1</text>
  <text x="157" y="177" font-family="system-ui,sans-serif" font-size="9.5" text-anchor="end" fill="#64748B">−1</text>
  <!-- sin x -->
  <polyline points="44,124 64,149 84,167 104,174 124,167 144,149 164,124 184,99 204,81 224,74 244,81 264,99 284,124 304,149 324,167 344,174 364,167 384,149 404,124" fill="none" stroke="#2563EB" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- cos x -->
  <polyline points="44,174 64,167 84,149 104,124 124,99 144,81 164,74 184,81 204,99 224,124 244,149 264,167 284,174 304,167 324,149 344,124 364,99 384,81 404,74" fill="none" stroke="#DC2626" stroke-width="2.1" stroke-dasharray="6 3" stroke-linejoin="round"/>
  <!-- Ticks -->
  <text x="44" y="138" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">−π</text>
  <text x="104" y="138" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">−π/2</text>
  <text x="224" y="138" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">π/2</text>
  <text x="284" y="138" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">π</text>
  <text x="344" y="138" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">3π/2</text>
  <text x="404" y="138" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="currentColor">2π</text>
  <!-- Legend -->
  <line x1="76" y1="210" x2="102" y2="210" stroke="#2563EB" stroke-width="2.4"/>
  <text x="108" y="213" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" fill="#2563EB">y = sin x (odd)</text>
  <line x1="220" y1="210" x2="246" y2="210" stroke="#DC2626" stroke-width="2.1" stroke-dasharray="6 3"/>
  <text x="252" y="213" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" fill="#DC2626">y = cos x (even)</text>

  <!-- Divider -->
  <line x1="448" y1="46" x2="448" y2="218" stroke="#64748B" stroke-opacity="0.35" stroke-width="1"/>

  <!-- Right panel: tan x -->
  <line x1="464" y1="124" x2="646" y2="124" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.3" marker-end="url(#u01t3-gw)"/>
  <line x1="554" y1="194" x2="554" y2="54" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.3" marker-end="url(#u01t3-gw)"/>
  <line x1="494" y1="58" x2="494" y2="190" stroke="#0F9D58" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="614" y1="58" x2="614" y2="190" stroke="#0F9D58" stroke-opacity="0.55" stroke-width="1.3" stroke-dasharray="4 3"/>
  <polyline points="506,173 514,152 524,140 534,133 554,124 574,115 584,108 594,96 602,75" fill="none" stroke="#0F9D58" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="494" y="201" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#0F9D58">−π/2</text>
  <text x="614" y="201" font-family="system-ui,sans-serif" font-size="9.2" text-anchor="middle" fill="#0F9D58">+π/2</text>
  <text x="554" y="216" font-family="system-ui,sans-serif" font-size="10.2" font-weight="700" text-anchor="middle" fill="#0F9D58">y = tan x (asymptotes)</text>
</svg>

1. **Angles, Degrees, and Radians:**
   - Rotating a ray **anticlockwise** creates a **positive** angle; rotating **clockwise** creates a **negative** angle.
   - **Radian measure:** The angle subtended at the center of a circle of radius $r$ by an arc of length $l$ is $\theta = \frac{l}{r}$ radians.
   - Key conversions: $\pi\text{ radians} = 180^\circ$, so $1\text{ rad} = \frac{180^\circ}{\pi} \approx 57^\circ 16'$, and $1^\circ = \frac{\pi}{180}\text{ rad}$.
   - Quick values: $30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$, $90^\circ = \frac{\pi}{2}$, $180^\circ = \pi$, $270^\circ = \frac{3\pi}{2}$, $360^\circ = 2\pi$.
2. **Unit Circle Definition, Identities & Allied Angles:**
   - If the terminal ray of angle $x$ meets the unit circle $X^2 + Y^2 = 1$ at point $P(a, b)$, then $\cos x = a$ and $\sin x = b$.
   - Substituting into $a^2 + b^2 = 1$ gives the fundamental identity $\sin^2 x + \cos^2 x = 1$ for all $x \in \mathbb{R}$. Dividing by $\cos^2 x$ yields $1 + \tan^2 x = \sec^2 x$, and dividing by $\sin^2 x$ yields $1 + \cot^2 x = \csc^2 x$.
   - **Negative-angle parity:** $\cos(-x) = \cos x$ and $\sec(-x) = \sec x$ (even); $\sin(-x) = -\sin x$, $\tan(-x) = -\tan x$, $\cot(-x) = -\cot x$, $\csc(-x) = -\csc x$ (odd).
   - **ASTC Allied Angle Rule:** For $\left(\frac{n\pi}{2} \pm \theta\right)$, if $n$ is **even** ($\pi, 2\pi$), the function name **stays the same**; if $n$ is **odd** ($\frac{\pi}{2}, \frac{3\pi}{2}$), it **switches** ($\sin \leftrightarrow \cos$, $\tan \leftrightarrow \cot$, $\sec \leftrightarrow \csc$). Always take the sign ($+$ or $-$) of the **original** function in the target quadrant!
3. **Domain, Range & Period of All 6 Trigonometric Functions:**
   - $\sin x$: Domain $= \mathbb{R}$, Range $= [-1, 1]$, Period $= 2\pi$.
   - $\cos x$: Domain $= \mathbb{R}$, Range $= [-1, 1]$, Period $= 2\pi$.
   - $\tan x$: Domain $= \mathbb{R} - \left\{(2n + 1)\frac{\pi}{2}\right\}$, Range $= \mathbb{R}$, Period $= \pi$.
   - $\cot x$: Domain $= \mathbb{R} - \{n\pi\}$, Range $= \mathbb{R}$, Period $= \pi$.
   - $\sec x$: Domain $= \mathbb{R} - \left\{(2n + 1)\frac{\pi}{2}\right\}$, Range $= (-\infty, -1] \cup [1, \infty)$, Period $= 2\pi$.
   - $\csc x$: Domain $= \mathbb{R} - \{n\pi\}$, Range $= (-\infty, -1] \cup [1, \infty)$, Period $= 2\pi$.
4. **Compound, Sum-to-Product, Double & Triple Angle Identities:**
   - Start from $\cos(x - y) = \cos x \cos y + \sin x \sin y$. Replacing $y$ with $-y$ gives $\cos(x + y)$; replacing $x$ with $\frac{\pi}{2} - x$ gives $\sin(x \pm y)$; dividing $\sin$ by $\cos$ gives $\tan(x \pm y)$ and $\cot(x \pm y)$.
   - Adding and subtracting compound formulas yields **product-to-sum** and **sum-to-product** ($C$-$D$) identities—essential for turning sums into factorable products when solving equations!
   - Setting $y = x$ produces **double-angle** formulas ($\sin 2x, \cos 2x, \tan 2x$), and setting $y = 2x$ produces **triple-angle** formulas ($\sin 3x, \cos 3x, \tan 3x$).
5. **General Solutions of Trigonometric Equations:**
   - Because sine, cosine, and tangent repeat endlessly, an equation like $\sin\theta = \frac{1}{2}$ has **infinitely many** solutions parameterized by an integer $n \in \mathbb{Z}$.
   - Find one principal solution $\alpha$, then wrap it using the exact periodicity rule: $\sin\theta = \sin\alpha$, $\cos\theta = \cos\alpha$, or $\tan\theta = \tan\alpha$.

#### Formulas, Symbols & Conditions
- Angle and circle measure:
  - $\theta = \frac{l}{r}$ (where $\theta$ is in **radians**, $l$ is arc length, $r$ is radius).
  - $\text{Radians} = \text{Degrees} \times \frac{\pi}{180}$; $\text{Degrees} = \text{Radians} \times \frac{180}{\pi}$.
- Fundamental identities:
  - $\sin^2 x + \cos^2 x = 1$ (all $x \in \mathbb{R}$).
  - $1 + \tan^2 x = \sec^2 x$ ($x \neq (2n+1)\frac{\pi}{2}$).
  - $1 + \cot^2 x = \csc^2 x$ ($x \neq n\pi$).
- Compound angle identities:
  - $\sin(x + y) = \sin x \cos y + \cos x \sin y$; $\sin(x - y) = \sin x \cos y - \cos x \sin y$.
  - $\cos(x + y) = \cos x \cos y - \sin x \sin y$; $\cos(x - y) = \cos x \cos y + \sin x \sin y$.
  - $\tan(x + y) = \frac{\tan x + \tan y}{1 - \tan x \tan y}$; $\tan(x - y) = \frac{\tan x - \tan y}{1 + \tan x \tan y}$ (angles and sum/diff not odd multiples of $\frac{\pi}{2}$).
  - $\cot(x + y) = \frac{\cot x \cot y - 1}{\cot y + \cot x}$; $\cot(x - y) = \frac{\cot x \cot y + 1}{\cot y - \cot x}$ (angles and sum/diff not multiples of $\pi$).
- Product-to-sum identities:
  - $2\sin A \cos B = \sin(A + B) + \sin(A - B)$.
  - $2\cos A \sin B = \sin(A + B) - \sin(A - B)$.
  - $2\cos A \cos B = \cos(A + B) + \cos(A - B)$.
  - $2\sin A \sin B = \cos(A - B) - \cos(A + B)$ (note the **reversed order**: $A - B$ first!).
- Sum-to-product ($C$-$D$) identities:
  - $\sin C + \sin D = 2\sin\frac{C + D}{2}\cos\frac{C - D}{2}$.
  - $\sin C - \sin D = 2\cos\frac{C + D}{2}\sin\frac{C - D}{2}$.
  - $\cos C + \cos D = 2\cos\frac{C + D}{2}\cos\frac{C - D}{2}$.
  - $\cos C - \cos D = -2\sin\frac{C + D}{2}\sin\frac{C - D}{2} = 2\sin\frac{C + D}{2}\sin\frac{D - C}{2}$.
- Double-angle and half-angle identities:
  - $\sin 2x = 2\sin x \cos x = \frac{2\tan x}{1 + \tan^2 x}$.
  - $\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x = \frac{1 - \tan^2 x}{1 + \tan^2 x}$.
  - $\tan 2x = \frac{2\tan x}{1 - \tan^2 x}$.
  - Power-reduction forms: $\cos^2 x = \frac{1 + \cos 2x}{2}$ and $\sin^2 x = \frac{1 - \cos 2x}{2}$.
- Triple-angle identities:
  - $\sin 3x = 3\sin x - 4\sin^3 x$.
  - $\cos 3x = 4\cos^3 x - 3\cos x$.
  - $\tan 3x = \frac{3\tan x - \tan^3 x}{1 - 3\tan^2 x}$.
- Extreme value of linear combination:
  - $-\sqrt{a^2 + b^2} \le a\cos x + b\sin x \le \sqrt{a^2 + b^2}$ for all $x \in \mathbb{R}$.
- Power sum reductions (frequent in AMUEEE):
  - $\sin^4 x + \cos^4 x = 1 - 2\sin^2 x \cos^2 x = 1 - \frac{1}{2}\sin^2 2x$.
  - $\sin^6 x + \cos^6 x = 1 - 3\sin^2 x \cos^2 x = 1 - \frac{3}{4}\sin^2 2x$.
- General solutions (with $n \in \mathbb{Z}$):
  - $\sin\theta = \sin\alpha \implies \theta = n\pi + (-1)^n \alpha$ (special case: $\sin\theta = 0 \implies \theta = n\pi$).
  - $\cos\theta = \cos\alpha \implies \theta = 2n\pi \pm \alpha$ (special case: $\cos\theta = 0 \implies \theta = (2n + 1)\frac{\pi}{2}$).
  - $\tan\theta = \tan\alpha \implies \theta = n\pi + \alpha$ (special case: $\tan\theta = 0 \implies \theta = n\pi$).
  - Squared shortcut: $\sin^2\theta = \sin^2\alpha$, $\cos^2\theta = \cos^2\alpha$, or $\tan^2\theta = \tan^2\alpha \implies \theta = n\pi \pm \alpha$.

#### Common Mistakes & Traps
- **Forgetting the domain of the original equation:** Solving $\frac{\tan 3x - \tan 2x}{1 + \tan 3x \tan 2x} = 1$ simplifies to $\tan x = 1 \implies x = n\pi + \frac{\pi}{4}$. Plugging back gives $2x = 2n\pi + \frac{\pi}{2}$, where $\tan 2x$ is **undefined**! Always check extraneous roots against denominators and $\tan/\sec/\cot/\csc$ poles!
- **Minus sign error in $\cos C - \cos D$ and $2\sin A\sin B$:** Writing $+2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$ flips the sign. Remember: $\cos C - \cos D = 2\sin\frac{C+D}{2}\sin\frac{D-C}{2}$ ($D - C$, **not** $C - D$!).
- **Swapping $\cos(x + y)$ sign:** $\cos(x + y)$ has a **minus** sign ($\cos x \cos y - \sin x \sin y$), while $\cos(x - y)$ has a **plus** sign.
- **Using degrees in $l = r\theta$:** Plugging $\theta = 60$ instead of $\frac{\pi}{3}$ into $l = r\theta$ inflates the answer by nearly $60\times$!
- **Mixing $\cos 2x$ and $\tan\frac{\pi}{4} \pm x$:** Remember $\tan\left(\frac{\pi}{4} + x\right) = \frac{1 + \tan x}{1 - \tan x}$ and $\tan 15^\circ = 2 - \sqrt{3}$, $\tan 75^\circ = 2 + \sqrt{3}$ (memorizing these saves massive exam time).
- **Counting duplicate roots on $[0, \pi]$:** When solving $AB = 0$ (e.g. $\sin 3\theta(2\cos 2\theta - 1) = 0$), always verify whether any roots from $A = 0$ and $B = 0$ coincide!

#### AMUEEE Speed Shortcuts
- **Shortcut 1 (Golden Triple-Angle Product — under 10 s):**
  - $\sin\theta \sin(60^\circ - \theta) \sin(60^\circ + \theta) = \frac{1}{4}\sin 3\theta$.
  - $\cos\theta \cos(60^\circ - \theta) \cos(60^\circ + \theta) = \frac{1}{4}\cos 3\theta$.
  - $\tan\theta \tan(60^\circ - \theta) \tan(60^\circ + \theta) = \tan 3\theta$.
  (Example: $\sin 20^\circ \sin 40^\circ \sin 80^\circ = \frac{1}{4}\sin 60^\circ = \frac{\sqrt{3}}{8}$ in 3 seconds!)
- **Shortcut 2 (Angle Plug-In for Identities — under 25 s):** Whenever an MCQ asks "$\text{expression in }\theta$ equals..." with four options, plug in a clean non-degenerate angle like $\theta = 0^\circ$, $30^\circ$, or $45^\circ$ (making sure no denominator becomes $0$) and match the value!
- **Shortcut 3 (Complementary-Pair Cancellation — under 15 s):** In products like $\tan 1^\circ \tan 2^\circ \cdot s \tan 89^\circ$ or sums like $\sin^2 1^\circ + \sin^2 2^\circ + \cdot s + \sin^2 89^\circ$, pair $\theta$ with $90^\circ - \theta$: every tan pair multiplies to $1$, and every $\sin^2$ pair adds to $1$.

### Solved Examples (Topic 1.3)

#### Example 1 (Basic)
Convert $225^\circ$ into radians, and find the length of the arc of a circle of radius $10\text{ cm}$ subtending an angle of $108^\circ$ at the center.

**Solution:**
1. Convert $225^\circ$ to radians:
$$225^\circ \times \frac{\pi}{180^\circ} = \frac{5\pi}{4}\text{ rad}$$
2. Convert $108^\circ$ to radians first (mandatory before using $l = r\theta$):
$$\theta = 108^\circ \times \frac{\pi}{180^\circ} = \frac{3\pi}{5}\text{ rad}$$
3. Arc length:
$$l = r\theta = 10 \times \frac{3\pi}{5} = 6\pi\text{ cm}$$

#### Example 2 (Moderate)
If $\cos x = -\frac{3}{5}$ and $x$ lies in the third quadrant, find the values of $\sin x$, $\tan x$, and $\sin 2x$.

**Solution:**
1. Using $\sin^2 x + \cos^2 x = 1$:
$$\sin^2 x = 1 - \left(-\frac{3}{5}\right)^2 = 1 - \frac{9}{25} = \frac{16}{25} \implies \sin x = \pm\frac{4}{5}$$
2. Since $x$ is in Quadrant III, both sine and cosine are negative (ASTC: only $\tan, \cot > 0$). Thus $\sin x = -\frac{4}{5}$.
3. $\tan x = \frac{\sin x}{\cos x} = \frac{-4/5}{-3/5} = \frac{4}{3}$.
4. $\sin 2x = 2\sin x \cos x = 2\left(-\frac{4}{5}\right)\left(-\frac{3}{5}\right) = \frac{24}{25}$.

#### Example 3 (Moderate — Sum-to-Product Proof)
Evaluate $\frac{\cos 7x + \cos 5x}{\sin 7x - \sin 5x}$ in its simplest trigonometric form.

**Solution:**
1. Apply sum-to-product to numerator:
$$\cos 7x + \cos 5x = 2\cos\frac{7x + 5x}{2}\cos\frac{7x - 5x}{2} = 2\cos 6x \cos x$$
2. Apply sum-to-product to denominator:
$$\sin 7x - \sin 5x = 2\cos\frac{7x + 5x}{2}\sin\frac{7x - 5x}{2} = 2\cos 6x \sin x$$
3. Divide (assuming $\cos 6x \neq 0$ and $\sin x \neq 0$):
$$\frac{2\cos 6x \cos x}{2\cos 6x \sin x} = \frac{\cos x}{\sin x} = \cot x$$

#### Example 4 (Tricky — General Solution of a Factored Trig Equation)
Find the general solution of $\cos 3x + \cos x - \cos 2x = 0$.

**Solution:**
1. Group $\cos 3x + \cos x$ and apply the sum-to-product identity:
$$\cos 3x + \cos x = 2\cos\frac{3x + x}{2}\cos\frac{3x - x}{2} = 2\cos 2x \cos x$$
2. Substitute back and factor out $\cos 2x$:
$$2\cos 2x \cos x - \cos 2x = 0 \implies \cos 2x (2\cos x - 1) = 0$$
3. Solve each factor separately (with $n \in \mathbb{Z}$):
   - $\cos 2x = 0 \implies 2x = (2n + 1)\frac{\pi}{2} \implies x = (2n + 1)\frac{\pi}{4}$.
   - $\cos x = \frac{1}{2} = \cos\frac{\pi}{3} \implies x = 2n\pi \pm \frac{\pi}{3}$.
4. General solution: $x = (2n + 1)\frac{\pi}{4}$ or $x = 2n\pi \pm \frac{\pi}{3}$, $n \in \mathbb{Z}$.

#### Example 5 (AMUEEE Entrance Level — Triple Angle & Identity)
Find the exact value of $\cos 20^\circ \cos 40^\circ \cos 60^\circ \cos 80^\circ$ and determine the general solution of $\tan 2x = -\cot\left(x + \frac{\pi}{3}\right)$.

**Solution:**
1. **Part 1:** Pull out $\cos 60^\circ = \frac{1}{2}$. Notice the remaining product matches $\cos\theta \cos(60^\circ - \theta) \cos(60^\circ + \theta) = \frac{1}{4}\cos 3\theta$ with $\theta = 20^\circ$:
$$\cos 20^\circ \cos 40^\circ \cos 60^\circ \cos 80^\circ = \frac{1}{2} \cdot \left(\frac{1}{4}\cos 60^\circ\right) = \frac{1}{8} \cdot \frac{1}{2} = \frac{1}{16}$$
2. **Part 2:** Rewrite $-\cot\left(x + \frac{\pi}{3}\right)$ as a tangent using $\tan\left(\frac{\pi}{2} + \phi\right) = -\cot\phi$:
$$\tan 2x = \tan\left(\frac{\pi}{2} + x + \frac{\pi}{3}\right) = \tan\left(x + \frac{5\pi}{6}\right)$$
3. Apply the general solution $\tan\theta = \tan\alpha \implies \theta = n\pi + \alpha$:
$$2x = n\pi + x + \frac{5\pi}{6} \implies x = n\pi + \frac{5\pi}{6}, \quad n \in \mathbb{Z}$$
(Quick check at $n = 0$: $x = \frac{5\pi}{6}$, $2x = \frac{5\pi}{3}$, $\tan\frac{5\pi}{3} = -\sqrt{3}$; RHS $= -\cot\frac{7\pi}{6} = -\sqrt{3}$. Matches!)

### "Try These" (Topic 1.3)

1. **[Practice Question]** The minute hand of a watch is $14\text{ cm}$ long. The distance moved by its tip in $20$ minutes is
a) $\frac{14\pi}{3}\text{ cm}$
b) $\frac{28\pi}{3}\text{ cm}$
c) $\frac{7\pi}{3}\text{ cm}$
d) $28\pi\text{ cm}$

2. **[Practice Question]** If $\sin\theta = -\frac{3}{5}$ and $\theta$ lies in the third quadrant, then the value of $\tan\theta + \sec\theta$ is
a) $\frac{1}{2}$
b) $-\frac{1}{2}$
c) $2$
d) $-2$

3. **[AMUEEE 2021]** The value of $\tan 1^\circ \tan 2^\circ \ldots \tan 89^\circ$ is
a) $0$
b) $1$
c) $-1$
d) $\sqrt{3}$

4. **[Practice Question]** The exact value of $\cos 75^\circ + \cos 15^\circ$ is
a) $\frac{\sqrt{3}}{2}$
b) $\frac{\sqrt{6}}{2}$
c) $\frac{\sqrt{2}}{2}$
d) $\sqrt{6}$

5. **[Practice Question]** If $A, B \in \left(0, \frac{\pi}{2}\right)$ with $\tan A = \frac{1}{2}$ and $\tan B = \frac{1}{3}$, then $A + B$ equals
a) $\frac{\pi}{6}$
b) $\frac{\pi}{4}$
c) $\frac{\pi}{3}$
d) $\frac{\pi}{2}$

6. **[AMUEEE 2016]** The value of $\frac{\sin^2 3\theta}{\sin^2 \theta} - \frac{\cos^2 3\theta}{\cos^2 \theta}$ is equal to
a) $8\cos 2\theta$
b) $3\sin 2\theta$
c) $\frac{1}{8}\cos 2\theta$
d) None of these

7. **[Practice Question]** Whenever defined, the expression $\frac{\sin 5x + \sin 3x}{\cos 5x + \cos 3x}$ simplifies to
a) $\tan 2x$
b) $\cot 4x$
c) $\tan 4x$
d) $\tan 8x$

8. **[Practice Question]** The exact value of $\sin 20^\circ \sin 40^\circ \sin 80^\circ$ is
a) $\frac{1}{8}$
b) $\frac{\sqrt{3}}{4}$
c) $\frac{\sqrt{3}}{8}$
d) $\frac{3}{8}$

9. **[Practice Question]** If $\tan\theta = \frac{3}{4}$, then the value of $\sin 2\theta + \cos 2\theta$ is
a) $\frac{17}{25}$
b) $\frac{31}{25}$
c) $\frac{24}{25}$
d) $\frac{7}{25}$

10. **[AMUEEE 2026]** The value of $\cos^4\frac{\pi}{8} + \cos^4\frac{3\pi}{8} + \cos^4\frac{5\pi}{8} + \cos^4\frac{7\pi}{8}$ is
a) $1$
b) $\frac{1}{2}$
c) $\frac{5}{2}$
d) $\frac{3}{2}$

11. **[Practice Question]** The value of $\cot 15^\circ - \tan 15^\circ$ is
a) $2$
b) $4$
c) $2\sqrt{3}$
d) $\sqrt{3}$

12. **[Practice Question]** The general solution of the equation $\cos 2x = \frac{1}{2}$ (with $n \in \mathbb{Z}$) is
a) $x = 2n\pi \pm \frac{\pi}{6}$
b) $x = n\pi \pm \frac{\pi}{6}$
c) $x = n\pi \pm \frac{\pi}{3}$
d) $x = n\pi + \frac{\pi}{6}$

13. **[AMUEEE 2015]** The set of values of $x$ for which $\frac{\tan 3x - \tan 2x}{1 + \tan 3x \tan 2x} = 1$, is
a) $\phi$
b) $\left\{\frac{\pi}{4}\right\}$
c) $\left\{n\pi + \frac{\pi}{4},\, n = 1, 2, 3, \ldots\right\}$
d) $\left\{2n\pi + \frac{\pi}{4},\, n = 1, 2, 3, \ldots\right\}$

14. **[Practice Question]** The general solution of $\sin 3x = \sin x$ (with $n \in \mathbb{Z}$) is
a) $x = n\pi$ or $x = (2n + 1)\frac{\pi}{4}$
b) $x = 2n\pi$ or $x = (2n + 1)\frac{\pi}{4}$
c) $x = n\pi$ or $x = n\frac{\pi}{2}$
d) $x = n\pi \pm \frac{\pi}{4}$

15. **[AMUEEE 2023]** The sum of all values of $\theta \in \left(0, \frac{\pi}{2}\right)$ satisfying $\sin^2 2\theta + \cos^4 2\theta = \frac{3}{4}$ is
a) $\pi$
b) $\frac{\pi}{2}$
c) $\frac{3\pi}{8}$
d) $\frac{\pi}{8}$

#### Answer Key (Topic 1.3)
1. b
2. b
3. b
4. b
5. b
6. a
7. c
8. c
9. b
10. d
11. c
12. b
13. a
14. a
15. b

#### Step-by-Step Solutions (Topic 1.3)
1. **b:** In $60$ minutes, the minute hand rotates $2\pi$ radians. In $20$ minutes (one-third of an hour), $\theta = \frac{2\pi}{3}$ rad. Arc length $l = r\theta = 14 \times \frac{2\pi}{3} = \frac{28\pi}{3}\text{ cm}$.
2. **b:** In Quadrant III, $\cos\theta = -\sqrt{1 - \frac{9}{25}} = -\frac{4}{5}$. Therefore $\tan\theta = \frac{-3/5}{-4/5} = \frac{3}{4}$ and $\sec\theta = -\frac{5}{4}$. Their sum is $\frac{3}{4} - \frac{5}{4} = -\frac{1}{2}$.
3. **b:** Pair complementary angles: $\tan 1^\circ \tan 89^\circ = \tan 1^\circ \cot 1^\circ = 1$, $\tan 2^\circ \tan 88^\circ = 1$, $\ldots$, $\tan 44^\circ \tan 46^\circ = 1$, leaving the middle term $\tan 45^\circ = 1$. The product equals $1$.
4. **b:** Apply sum-to-product: $\cos 75^\circ + \cos 15^\circ = 2\cos\frac{75^\circ + 15^\circ}{2}\cos\frac{75^\circ - 15^\circ}{2} = 2\cos 45^\circ \cos 30^\circ = 2 \cdot \frac{1}{\sqrt{2}} \cdot \frac{\sqrt{3}}{2} = \frac{\sqrt{6}}{2}$.
5. **b:** Use $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A \tan B} = \frac{1/2 + 1/3}{1 - 1/6} = \frac{5/6}{5/6} = 1$. Since $0 < A + B < \pi$, the unique solution is $A + B = \frac{\pi}{4}$.
6. **a:** Using triple-angle formulas, $\frac{\sin 3\theta}{\sin\theta} = 3 - 4\sin^2\theta = 3 - 2(1 - \cos 2\theta) = 1 + 2\cos 2\theta$, and $\frac{\cos 3\theta}{\cos\theta} = 4\cos^2\theta - 3 = 2(1 + \cos 2\theta) - 3 = 2\cos 2\theta - 1$. Subtracting their squares gives $(2\cos 2\theta + 1)^2 - (2\cos 2\theta - 1)^2 = 8\cos 2\theta$.
7. **c:** Apply sum-to-product: $\frac{2\sin 4x \cos x}{2\cos 4x \cos x} = \tan 4x$ (cancelling $\cos x \neq 0$).
8. **c:** Use the shortcut $\sin\theta \sin(60^\circ - \theta) \sin(60^\circ + \theta) = \frac{1}{4}\sin 3\theta$ with $\theta = 20^\circ$: $\sin 20^\circ \sin 40^\circ \sin 80^\circ = \frac{1}{4}\sin 60^\circ = \frac{\sqrt{3}}{8}$.
9. **b:** Using tangent double-angle formulas, $\sin 2\theta = \frac{2\tan\theta}{1 + \tan^2\theta} = \frac{3/2}{25/16} = \frac{24}{25}$ and $\cos 2\theta = \frac{1 - \tan^2\theta}{1 + \tan^2\theta} = \frac{7/16}{25/16} = \frac{7}{25}$. Sum $= \frac{24 + 7}{25} = \frac{31}{25}$.
10. **d:** Note $\cos\frac{7\pi}{8} = -\cos\frac{\pi}{8}$ and $\cos\frac{5\pi}{8} = -\cos\frac{3\pi}{8} = -\sin\frac{\pi}{8}$. So the sum is $2\left(\cos^4\frac{\pi}{8} + \sin^4\frac{\pi}{8}\right) = 2\left(1 - \frac{1}{2}\sin^2\frac{\pi}{4}\right) = 2\left(1 - \frac{1}{4}\right) = \frac{3}{2}$.
11. **c:** Write in terms of $\sin$ and $\cos$: $\cot 15^\circ - \tan 15^\circ = \frac{\cos^2 15^\circ - \sin^2 15^\circ}{\sin 15^\circ \cos 15^\circ} = \frac{\cos 30^\circ}{\frac{1}{2}\sin 30^\circ} = 2\cot 30^\circ = 2\sqrt{3}$. (Quick check: $(2 + \sqrt{3}) - (2 - \sqrt{3}) = 2\sqrt{3}$.)
12. **b:** Since $\cos\frac{\pi}{3} = \frac{1}{2}$, the equation is $\cos 2x = \cos\frac{\pi}{3}$, giving $2x = 2n\pi \pm \frac{\pi}{3}$. Dividing by $2$ yields $x = n\pi \pm \frac{\pi}{6}$, $n \in \mathbb{Z}$.
13. **a:** The LHS simplifies to $\tan(3x - 2x) = \tan x$, so $\tan x = 1 \implies x = n\pi + \frac{\pi}{4}$. However, substituting back into the original expression gives $2x = 2n\pi + \frac{\pi}{2}$, where $\tan 2x$ is **undefined**. Hence no valid value of $x$ exists: the solution set is $\phi$.
14. **a:** $\sin 3x = \sin x \implies 3x = n\pi + (-1)^n x$. If $n = 2k$ (even): $3x - x = 2k\pi \implies x = k\pi$. If $n = 2k + 1$ (odd): $3x + x = (2k + 1)\pi \implies x = (2k + 1)\frac{\pi}{4}$. Writing $n$ for the integer gives $x = n\pi$ or $x = (2n + 1)\frac{\pi}{4}$.
15. **b:** Put $u = \cos^2 2\theta$. Then $(1 - u) + u^2 = \frac{3}{4} \implies \left(u - \frac{1}{2}\right)^2 = 0 \implies \cos^2 2\theta = \frac{1}{2}$. For $\theta \in \left(0, \frac{\pi}{2}\right)$, we have $2\theta \in (0, \pi)$, so $\cos 2\theta = \pm\frac{1}{\sqrt{2}}$ gives $2\theta = \frac{\pi}{4}, \frac{3\pi}{4}$, hence $\theta = \frac{\pi}{8}, \frac{3\pi}{8}$. Their sum is $\frac{\pi}{8} + \frac{3\pi}{8} = \frac{\pi}{2}$.

---

## Unit-End Practice Set (40 Questions — 20 AMUEEE PYQs & 20 Practice, Zero Overlap)

1. **[AMUEEE 2015]** For all real $x$, $4^{\sin^2 x} + 4^{\cos^2 x}$ is
a) $\ge 4$
b) $> 4$
c) $< 4$
d) None of these

2. **[Practice Question]** In a survey of $50$ students, $28$ play cricket ($A$), $30$ play football ($B$), and $6$ play neither game. The number of students who play **both** games is
a) $12$
b) $14$
c) $16$
d) $20$

3. **[AMUEEE 2016]** The value of the expression $1 - \frac{\sin^2 y}{1 + \cos y} + \frac{1 + \cos y}{\sin y} - \frac{\sin y}{1 - \cos y}$ is equal to
a) $\sin y$
b) $\cos y$
c) $0$
d) $1$

4. **[Practice Question]** Let $A = \{x \in \mathbb{R} \mid \lvert x - 3 \rvert \le 4\}$ and $B = \{x \in \mathbb{R} \mid x^2 \le 9\}$. Then $A \cap B$ equals
a) $[-3, 7]$
b) $[-1, 7]$
c) $[-1, 3]$
d) $[-3, 3]$

5. **[AMUEEE 2017 / 2020]** Let $P = \{\theta : \sin\theta - \cos\theta = \sqrt{2}\cos\theta\}$ and $Q = \{\theta : \sin\theta + \cos\theta = \sqrt{2}\sin\theta\}$ be two sets. Then
a) $P \subset Q$ and $Q - P = \phi$
b) $Q \not\subset P$
c) $P \not\subset Q$
d) $P = Q$

6. **[Practice Question]** Let $A = \{1, 2, 3, 4\}$ and $B = \{a, b\}$. The number of elements in $(A \times B) - (B \times A)$ is
a) $0$
b) $2$
c) $4$
d) $8$

7. **[AMUEEE 2018]** Consider the following relations in the real numbers: $R_1 = \{(x, y) \mid x^2 + y^2 \le 25\}$ and $R_2 = \left\{(x, y) \mid y \ge \frac{4x^2}{9}\right\}$. Then the range of $R_1 \cap R_2$ is
a) $[0, 5]$
b) $[-3, 3]$
c) $[-5, 5]$
d) $[-3, 5]$

8. **[Practice Question]** If $A = \{1, 2, 3\}$ and $B = \{2, 3, 4\}$, then the number of ordered pairs in $(A \times B) \cap (B \times A)$ is
a) $4$
b) $6$
c) $9$
d) $2$

9. **[AMUEEE 2018]** Let $0 < \alpha < \pi$, $0 < \beta < \pi$ and $\cos\alpha + \cos\beta - \cos(\alpha + \beta) = \frac{3}{2}$. Then the relation between $\alpha$ and $\beta$ will be
a) $\alpha = \beta$
b) $\alpha > \beta$
c) $\alpha < \beta$
d) $\alpha = \frac{\beta}{3}$

10. **[Practice Question]** If $S = \{1, 2\}$, then the number of **non-empty proper** subsets of the power set $P(S)$ is
a) $16$
b) $15$
c) $14$
d) $6$

11. **[AMUEEE 2019]** The value of $\cot 70^\circ + 4\cos 70^\circ$ is
a) $\frac{1}{\sqrt{3}}$
b) $\sqrt{3}$
c) $2\sqrt{3}$
d) $\frac{1}{2}$

12. **[Practice Question]** For any two sets $A$ and $B$, the condition $(A \cup B) - (A \cap B) = A \cup B$ necessarily implies that
a) $A = B$
b) $A \cap B = \phi$
c) $A \subseteq B$
d) $A \cup B = \phi$

13. **[AMUEEE 2019]** The equation $\sin x + \sin y + \sin z = -3$ for $0 \le x \le 2\pi$, $0 \le y \le 2\pi$, $0 \le z \le 2\pi$ has
a) one solution
b) two sets of solution
c) four sets of solution
d) no solution

14. **[Practice Question]** In $\mathbb{R} \times \mathbb{R} \times \mathbb{R}$, the set $\{(x, y, z) \in \mathbb{R}^3 \mid x^2 + y^2 + z^2 = 0\}$ is
a) a singleton set
b) an empty set
c) a finite set with $3$ elements
d) an infinite set

15. **[AMUEEE 2020]** If $f(\theta) = 5\cos\theta + 3\cos\left(\theta + \frac{\pi}{3}\right) + 3$, then the range of $f(\theta)$ is
a) $[-5, 11]$
b) $[-3, 9]$
c) $[-2, 10]$
d) $[-4, 10]$

16. **[Practice Question]** The domain of the real function $f(x) = \frac{1}{\sqrt{\lvert x \rvert - x}}$ is
a) $(0, \infty)$
b) $[0, \infty)$
c) $(-\infty, 0]$
d) $(-\infty, 0)$

17. **[AMUEEE 2020]** If the period of the function $f(x) = \frac{\sin(\sin(nx))}{\tan\left(\frac{x}{n}\right)}$, $n \in \mathbb{N}$, is $6\pi$, then $n$ is equal to
a) $3$
b) $2$
c) $1$
d) None of these

18. **[Practice Question]** The set of all real values of $x$ satisfying $\operatorname{sgn}(x^2 - 4) = -1$ is
a) $(-\infty, -2) \cup (2, \infty)$
b) $(-2, 2)$
c) $[-2, 2]$
d) $\{-2, 2\}$

19. **[AMUEEE 2021]** Two sets $A$ and $B$ are defined as $A = \{(x, y) \in \mathbb{R} \times \mathbb{R} \mid \lvert x - 5 \rvert < 1 \text{ and } \lvert y - 5 \rvert < 1\}$ and $B = \{(x, y) \in \mathbb{R} \times \mathbb{R} \mid 4(x - 6)^2 + 9(y - 5)^2 \le 36\}$. Then
a) $A \cap B = \phi$ (an empty set)
b) neither $A \subset B$ nor $B \subset A$
c) $B \subset A$
d) $A \subset B$

20. **[Practice Question]** If a real function $f$ satisfies $2f(x) + 3f(-x) = 15 - 4x$ for all $x \in \mathbb{R}$, then $f(2)$ equals
a) $-5$
b) $7$
c) $11$
d) $15$

21. **[AMUEEE 2021]** The range of the function $f(x) = \tan\sqrt{\frac{\pi^2}{9} - x^2}$ is
a) $[0, \sqrt{3}]$
b) $(0, \sqrt{3})$
c) $[0, \sqrt{3})$
d) $(0, \sqrt{3}]$

22. **[Practice Question]** The domain of the real function $g(x) = \frac{1}{\sqrt{x^2 - 5x + 6}}$ is
a) $(-\infty, 2) \cup (3, \infty)$
b) $(-\infty, 2] \cup [3, \infty)$
c) $(2, 3)$
d) $[2, 3]$

23. **[AMUEEE 2021]** The number of solutions of the equation $3\sin^2 x - 7\sin x + 2 = 0$ in the interval $[0, 5\pi]$ is
a) $0$
b) $5$
c) $6$
d) $10$

24. **[Practice Question]** Where $[\cdot]$ denotes the greatest integer function, the number of real solutions of $[x] = 2x - 3$ is
a) $1$
b) $2$
c) $3$
d) $0$

25. **[AMUEEE 2022]** The number of distinct values of $\theta$ satisfying $0 \le \theta \le \pi$ and the equation $\sin\theta + \sin 5\theta = \sin 3\theta$ is
a) $6$
b) $7$
c) $8$
d) $9$

26. **[Practice Question]** The exact value of $\sin 10^\circ \sin 30^\circ \sin 50^\circ \sin 70^\circ$ is
a) $\frac{1}{16}$
b) $\frac{1}{8}$
c) $\frac{\sqrt{3}}{16}$
d) $\frac{1}{4}$

27. **[AMUEEE 2022]** The range of the function $f(x) = [\lvert \sin x \rvert + \lvert \cos x \rvert]$, where $[\cdot]$ denotes the greatest integer function, is
a) $\{0\}$
b) $\{1\}$
c) $\{0, 1\}$
d) $\{1, \sqrt{2}\}$

28. **[Practice Question]** The radian measure corresponding to $-47^\circ 30'$ is
a) $-\frac{19\pi}{36}$
b) $-\frac{17\pi}{72}$
c) $\frac{19\pi}{72}$
d) $-\frac{19\pi}{72}$

29. **[AMUEEE 2022]** If $\sin x + \sin^2 x + \sin^3 x = 1$, then $\cos^6 x - 4\cos^4 x + 8\cos^2 x$ is equal to
a) $1$
b) $2$
c) $3$
d) $4$

30. **[Practice Question]** If $\sec\theta + \tan\theta = 3$, then the value of $\cos\theta$ is
a) $\frac{4}{5}$
b) $\frac{5}{3}$
c) $\frac{3}{5}$
d) $\frac{1}{3}$

31. **[AMUEEE 2022]** The following data was observed from a study of car complaints received from $360$ respondents at Khan's Car Care Workshop, viz. engine problem, transmission problem or mileage problem. Of those surveyed, there was no one who faced exactly two of these problems. There were $180$ respondents who faced engine problems, $240$ who faced transmission problems and $300$ who faced mileage problems. How many of them faced all the three problems?
a) $90$
b) $120$
c) $180$
d) $40$

32. **[Practice Question]** The value of $\sin^2 5^\circ + \sin^2 10^\circ + \sin^2 15^\circ + \cdot s + \sin^2 85^\circ$ is
a) $8$
b) $\frac{17}{2}$
c) $9$
d) $\frac{15}{2}$

33. **[AMUEEE 2023]** If $x\cos\theta - \sin\theta = 1$ (with $\sin\theta \neq -1$), the value of $x^2 - (1 + x^2)\sin\theta$ will be
a) $-1$
b) $0$
c) $1$
d) $\infty$

34. **[Practice Question]** For all real $x$, the minimum value of $f(x) = 3\sin x + 4\cos x + 7$ is
a) $2$
b) $5$
c) $7$
d) $12$

35. **[AMUEEE 2024]** Consider the two sets $A = \{p \in \mathbb{R} \mid \text{both the roots of } \alpha^2 - (p + 1)\alpha + p + 4 = 0 \text{ are real}\}$ and $B = [-3, 5)$. Which of the following is **not** true?
a) $A - B = (-\infty, -3) \cup (5, \infty)$
b) $A \cap B = \{-3\}$
c) $B - A = (-3, 5)$
d) $A \cup B = \mathbb{R}$

36. **[Practice Question]** If $\cos(\alpha - \beta) + \cos(\beta - \gamma) + \cos(\gamma - \alpha) = -\frac{3}{2}$, then $\cos\alpha + \cos\beta + \cos\gamma$ is equal to
a) $1$
b) $-1$
c) $0$
d) $\frac{3}{2}$

37. **[AMUEEE 2025]** If $7(\tan^2 x - \cos^2 x) = \cos 2x + 12$, then the value of $\cos 4x$ is
a) $-\frac{1}{3}$
b) $-\frac{7}{9}$
c) $\frac{2}{9}$
d) $\frac{1}{3}$

38. **[Practice Question]** The number of solutions of the equation $\tan x + \sec x = 2\cos x$ in the interval $[0, 2\pi]$ is
a) $1$
b) $2$
c) $3$
d) $4$

39. **[AMUEEE 2026]** The total number of solutions of $16^{\cos^2 x} + 16^{\sin^2 x} = 10$ in $x \in [0, 3\pi]$ is equal to
a) $4$
b) $8$
c) $12$
d) $16$

40. **[Practice Question]** The general solution of $\sin 2x + \cos x = 0$ (where $n \in \mathbb{Z}$) is
a) $x = n\pi$ or $x = 2n\pi \pm \frac{\pi}{3}$
b) $x = (2n + 1)\frac{\pi}{2}$ or $x = n\pi + (-1)^n\frac{\pi}{6}$
c) $x = n\frac{\pi}{2}$ or $x = 2n\pi - \frac{\pi}{6}$
d) $x = (2n + 1)\frac{\pi}{2}$ or $x = n\pi + (-1)^{n+1}\frac{\pi}{6}$

### Answer Key (Unit-End Practice Set)
1. a
2. b
3. b
4. c
5. d
6. d
7. a
8. a
9. a
10. c
11. b
12. b
13. a
14. a
15. d
16. d
17. a
18. b
19. d
20. c
21. a
22. a
23. c
24. b
25. a
26. a
27. b
28. d
29. d
30. c
31. c
32. b
33. c
34. a
35. a
36. c
37. b
38. b
39. c
40. d

### Detailed Explanations (Unit-End Practice Set)
1. **a:** By the AM-GM inequality on the positive terms $4^{\sin^2 x}$ and $4^{\cos^2 x}$, we get $\frac{4^{\sin^2 x} + 4^{\cos^2 x}}{2} \ge \sqrt{4^{\sin^2 x + \cos^2 x}} = \sqrt{4^1} = 2$. Hence $4^{\sin^2 x} + 4^{\cos^2 x} \ge 4$. Equality is attained when $\sin^2 x = \cos^2 x = \frac{1}{2}$ (e.g. $x = \frac{\pi}{4}$), so it is $\ge 4$ (not strictly $> 4$).
2. **b:** Students playing at least one game: $n(A \cup B) = 50 - 6 = 44$. Using inclusion-exclusion, $n(A \cap B) = n(A) + n(B) - n(A \cup B) = 28 + 30 - 44 = 14$.
3. **b:** Use $\sin^2 y = 1 - \cos^2 y = (1 - \cos y)(1 + \cos y)$ so $\frac{\sin^2 y}{1 + \cos y} = 1 - \cos y$. Also rationalize $\frac{\sin y}{1 - \cos y} = \frac{\sin y(1 + \cos y)}{1 - \cos^2 y} = \frac{1 + \cos y}{\sin y}$. Substituting back gives $1 - (1 - \cos y) + \frac{1 + \cos y}{\sin y} - \frac{1 + \cos y}{\sin y} = \cos y$.
4. **c:** Solve $\lvert x - 3 \rvert \le 4 \implies -4 \le x - 3 \le 4 \implies A = [-1, 7]$. Solve $x^2 \le 9 \implies B = [-3, 3]$. Their intersection is $[\max(-1, -3), \min(7, 3)] = [-1, 3]$.
5. **d:** In $P$, $\sin\theta = (\sqrt{2} + 1)\cos\theta$. Since $\cos\theta = 0$ would force $\sin\theta = 0$ (impossible), we divide to get $\tan\theta = \sqrt{2} + 1$. In $Q$, $\cos\theta = (\sqrt{2} - 1)\sin\theta$; similarly $\sin\theta \neq 0$, giving $\tan\theta = \frac{1}{\sqrt{2} - 1} = \sqrt{2} + 1$. Both sets define the exact same angles, so $P = Q$.
6. **d:** Every element of $A \times B$ has the form $(\text{number}, \text{letter})$, while every element of $B \times A$ has the form $(\text{letter}, \text{number})$. Since $A$ and $B$ are disjoint, $(A \times B) \cap (B \times A) = \phi$. Therefore $(A \times B) - (B \times A) = A \times B$, which has $4 \times 2 = 8$ elements.
7. **a:** From $R_2$, $y \ge \frac{4x^2}{9} \ge 0$. From $R_1$, $x^2 + y^2 \le 25 \implies y^2 \le 25 \implies y \le 5$. Every $y \in [0, 5]$ is achieved (taking $x = 0$ gives $(0, y) \in R_1 \cap R_2$). Thus the range is $[0, 5]$.
8. **a:** Use the identity $(A \times B) \cap (B \times A) = (A \cap B) \times (B \cap A)$. Here $A \cap B = \{2, 3\}$ has $2$ elements, so $(A \cap B) \times (A \cap B)$ has $2 \times 2 = 4$ ordered pairs.
9. **a:** Apply sum-to-product and double-angle identities: $2\cos\frac{\alpha + \beta}{2}\cos\frac{\alpha - \beta}{2} - \left(2\cos^2\frac{\alpha + \beta}{2} - 1\right) = \frac{3}{2}$. Multiplying by $2$ and rearranging yields $4\cos^2\frac{\alpha + \beta}{2} - 4\cos\frac{\alpha + \beta}{2}\cos\frac{\alpha - \beta}{2} + 1 = 0$. Splitting $1 = \cos^2\frac{\alpha - \beta}{2} + \sin^2\frac{\alpha - \beta}{2}$ gives $\left(2\cos\frac{\alpha + \beta}{2} - \cos\frac{\alpha - \beta}{2}\right)^2 + \sin^2\frac{\alpha - \beta}{2} = 0$. Both squares must vanish, so $\sin\frac{\alpha - \beta}{2} = 0$. Since $-\frac{\pi}{2} < \frac{\alpha - \beta}{2} < \frac{\pi}{2}$, we get $\alpha = \beta$ (specifically $\alpha = \beta = \frac{\pi}{3}$).
10. **c:** Since $n(S) = 2$, the power set has $n(P(S)) = 2^2 = 4$ elements. A set of $4$ elements has $2^4 = 16$ subsets in total. Excluding the empty set and the set itself leaves $16 - 2 = 14$ non-empty proper subsets.
11. **b:** Write $\cot 70^\circ + 4\cos 70^\circ = \frac{\cos 70^\circ + 4\sin 70^\circ \cos 70^\circ}{\sin 70^\circ} = \frac{\cos 70^\circ + 2\sin 140^\circ}{\sin 70^\circ}$. Since $\cos 70^\circ = \sin 20^\circ$ and $\sin 140^\circ = \sin 40^\circ$, the numerator becomes $(\sin 20^\circ + \sin 40^\circ) + \sin 40^\circ = 2\sin 30^\circ \cos 10^\circ + \sin 40^\circ = \sin 80^\circ + \sin 40^\circ = 2\sin 60^\circ \cos 20^\circ = \sqrt{3}\sin 70^\circ$. Dividing by $\sin 70^\circ$ gives $\sqrt{3}$.
12. **b:** Removing $A \cap B$ from $A \cup B$ leaves $A \cup B$ unchanged if and only if there is nothing to remove, i.e., $A \cap B = \phi$.
13. **a:** Since $\sin t \le 1$ and $\sin t \ge -1$ for every real $t$, the sum $\sin x + \sin y + \sin z$ equals $-3$ only if $\sin x = -1$, $\sin y = -1$, and $\sin z = -1$ simultaneously. On $[0, 2\pi]$, $\sin t = -1$ has the unique solution $t = \frac{3\pi}{2}$. Thus $(x, y, z) = \left(\frac{3\pi}{2}, \frac{3\pi}{2}, \frac{3\pi}{2}\right)$ is the **one** unique solution.
14. **a:** Squares of real numbers are non-negative, so $x^2 + y^2 + z^2 = 0$ holds only when $x = 0$, $y = 0$, and $z = 0$. The set is $\{(0, 0, 0)\}$, which contains exactly one element (a singleton set).
15. **d:** Expand $\cos\left(\theta + \frac{\pi}{3}\right) = \frac{1}{2}\cos\theta - \frac{\sqrt{3}}{2}\sin\theta$. Then $f(\theta) = \left(5 + \frac{3}{2}\right)\cos\theta - \frac{3\sqrt{3}}{2}\sin\theta + 3 = \frac{13}{2}\cos\theta - \frac{3\sqrt{3}}{2}\sin\theta + 3$. The amplitude is $\sqrt{\frac{169}{4} + \frac{27}{4}} = \sqrt{\frac{196}{4}} = 7$. Thus the range is $[3 - 7, 3 + 7] = [-4, 10]$.
16. **d:** Inside the denominator square root we require $\lvert x \rvert - x > 0 \iff \lvert x \rvert > x$. For $x \ge 0$, $\lvert x \rvert = x$, giving $x > x$ (false). For $x < 0$, $\lvert x \rvert = -x$, giving $-x > x \iff x < 0$ (true). Hence the domain is $(-\infty, 0)$.
17. **a:** Period of $\sin(\sin(nx))$ is $\frac{2\pi}{n}$ (since shifting by $\frac{\pi}{n}$ negates $\sin(nx)$ and therefore negates $\sin(\sin(nx))$), and period of $\tan\left(\frac{x}{n}\right)$ is $n\pi$. Testing $n = 3$: $\frac{2\pi}{3}$ and $3\pi$ have $\operatorname{LCM}\left(\frac{2\pi}{3}, 3\pi\right) = \frac{\operatorname{LCM}(2, 3)}{\operatorname{HCF}(3, 1)}\pi = 6\pi$. Check half-period $3\pi$: $f(x + 3\pi) = -f(x) \neq f(x)$, confirming the fundamental period is $6\pi$. So $n = 3$.
18. **b:** By definition, $\operatorname{sgn}(u) = -1 \iff u < 0$. So $x^2 - 4 < 0 \implies (x - 2)(x + 2) < 0 \implies x \in (-2, 2)$.
19. **d:** For any $(x, y) \in A$, we have $4 < x < 6$ and $4 < y < 6$. Therefore $\lvert x - 6 \rvert < 2 \implies (x - 6)^2 < 4$, and $\lvert y - 5 \rvert < 1 \implies (y - 5)^2 < 1$. Substituting into the ellipse inequality of $B$ gives $4(x - 6)^2 + 9(y - 5)^2 < 4(4) + 9(1) = 25 < 36$. Every point of $A$ lies strictly inside $B$ (and $B$ contains points outside $A$), so $A \subset B$.
20. **c:** Plug $x = 2$: $2f(2) + 3f(-2) = 15 - 8 = 7$. Plug $x = -2$: $2f(-2) + 3f(2) = 15 + 8 = 23$. Multiply the second equation by $3$ and the first by $2$: $9f(2) + 6f(-2) = 69$ and $4f(2) + 6f(-2) = 14$. Subtracting gives $5f(2) = 55 \implies f(2) = 11$.
21. **a:** Domain requires $\frac{\pi^2}{9} - x^2 \ge 0 \implies -\frac{\pi}{3} \le x \le \frac{\pi}{3}$. So $u = \sqrt{\frac{\pi^2}{9} - x^2}$ sweeps continuously across $\left[0, \frac{\pi}{3}\right]$. Because $\tan u$ is strictly increasing on $\left[0, \frac{\pi}{3}\right]$, the range is $\left[\tan 0, \tan\frac{\pi}{3}\right] = [0, \sqrt{3}]$.
22. **a:** Denominator square root requires $x^2 - 5x + 6 > 0 \implies (x - 2)(x - 3) > 0$. The quadratic is positive outside its roots: $(-\infty, 2) \cup (3, \infty)$.
23. **c:** Factor $3\sin^2 x - 7\sin x + 2 = (3\sin x - 1)(\sin x - 2) = 0$. Since $\sin x \le 1$, $\sin x = 2$ has no solution. Only $\sin x = \frac{1}{3}$ is valid. In each interval $[0, \pi]$, $[2\pi, 3\pi]$, and $[4\pi, 5\pi]$, $\sin x$ rises from $0$ to $1$ and falls back to $0$, crossing $\frac{1}{3}$ **twice**; on $(\pi, 2\pi)$ and $(3\pi, 4\pi)$, $\sin x < 0$ (no crossings). Total solutions $= 2 + 2 + 2 = 6$.
24. **b:** Write $x = n + f$ with integer $n = [x]$ and fractional part $0 \le f < 1$. Then $n = 2(n + f) - 3 \implies 2f = 3 - n$. Since $0 \le 2f < 2$ and $3 - n$ is an integer, $3 - n$ can only be $0$ or $1$. For $3 - n = 0$: $n = 3, f = 0 \implies x = 3$. For $3 - n = 1$: $n = 2, f = 0.5 \implies x = 2.5$. Check both: $[3] = 3 = 2(3) - 3$ and $[2.5] = 2 = 2(2.5) - 3$. Hence $2$ real solutions.
25. **a:** Apply sum-to-product to LHS: $\sin 5\theta + \sin\theta = 2\sin 3\theta \cos 2\theta$. The equation becomes $\sin 3\theta(2\cos 2\theta - 1) = 0$. On $[0, \pi]$: (i) $\sin 3\theta = 0$ gives $3\theta = 0, \pi, 2\pi, 3\pi \implies \theta = 0, \frac{\pi}{3}, \frac{2\pi}{3}, \pi$ ($4$ values); (ii) $\cos 2\theta = \frac{1}{2}$ with $2\theta \in [0, 2\pi]$ gives $2\theta = \frac{\pi}{3}, \frac{5\pi}{3} \implies \theta = \frac{\pi}{6}, \frac{5\pi}{6}$ ($2$ values). All $6$ values are distinct.
26. **a:** Pull out $\sin 30^\circ = \frac{1}{2}$. For the remaining three terms, apply $\sin\theta \sin(60^\circ - \theta) \sin(60^\circ + \theta) = \frac{1}{4}\sin 3\theta$ with $\theta = 10^\circ$: $\sin 10^\circ \sin 50^\circ \sin 70^\circ = \frac{1}{4}\sin 30^\circ = \frac{1}{8}$. Multiplying by $\frac{1}{2}$ gives $\frac{1}{16}$.
27. **b:** Let $g(x) = \lvert \sin x \rvert + \lvert \cos x \rvert \ge 0$. Squaring gives $g(x)^2 = \sin^2 x + \cos^2 x + 2\lvert \sin x \cos x \rvert = 1 + \lvert \sin 2x \rvert$. Since $0 \le \lvert \sin 2x \rvert \le 1$, we get $1 \le g(x)^2 \le 2 \implies 1 \le g(x) \le \sqrt{2} \approx 1.414$. Therefore $[g(x)] = 1$ for **every** real $x$. Range $= \{1\}$.
28. **d:** Convert minutes to degrees: $47^\circ 30' = 47.5^\circ = \frac{95}{2}^\circ$. Multiply by $\frac{\pi}{180}$: $-47^\circ 30' = -\frac{95}{2} \cdot \frac{\pi}{180} = -\frac{19\pi}{72}\text{ rad}$.
29. **d:** Rearrange as $\sin x(1 + \sin^2 x) = 1 - \sin^2 x = \cos^2 x$. Square both sides and substitute $\sin^2 x = 1 - c^2$ (letting $c = \cos x$): $(1 - c^2)(2 - c^2)^2 = c^4 \implies (1 - c^2)(4 - 4c^2 + c^4) = c^4 \implies 4 - 8c^2 + 5c^4 - c^6 = c^4$. Rearranging yields $c^6 - 4c^4 + 8c^2 = 4$.
30. **c:** Use $\sec^2\theta - \tan^2\theta = 1 \implies (\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1$. Since $\sec\theta + \tan\theta = 3$, we get $\sec\theta - \tan\theta = \frac{1}{3}$. Adding both equations gives $2\sec\theta = \frac{10}{3} \implies \sec\theta = \frac{5}{3} \implies \cos\theta = \frac{3}{5}$.
31. **c:** Let $e, t, m$ be the counts facing only engine, only transmission, and only mileage problems respectively, and let $x$ be the count facing all three (with zero facing exactly two). Then $e + t + m + x = 360$. Individual totals give $e + x = 180$, $t + x = 240$, $m + x = 300$. Adding these three gives $(e + t + m + x) + 2x = 720 \implies 360 + 2x = 720 \implies 2x = 360 \implies x = 180$.
32. **b:** There are $\frac{85 - 5}{5} + 1 = 17$ terms. Pair complementary angles using $\sin(90^\circ - \theta) = \cos\theta$: $(\sin^2 5^\circ + \sin^2 85^\circ) + (\sin^2 10^\circ + \sin^2 80^\circ) + \cdot s + (\sin^2 40^\circ + \sin^2 50^\circ) + \sin^2 45^\circ$. That makes $8$ pairs each equal to $1$, plus $\left(\frac{1}{\sqrt{2}}\right)^2 = \frac{1}{2}$, giving $8 + \frac{1}{2} = \frac{17}{2}$.
33. **c:** Rewrite as $x\cos\theta = 1 + \sin\theta$. Square both sides: $x^2(1 - \sin^2\theta) = (1 + \sin\theta)^2 \implies x^2(1 - \sin\theta)(1 + \sin\theta) = (1 + \sin\theta)^2$. Dividing by $1 + \sin\theta \neq 0$ gives $x^2 - x^2\sin\theta = 1 + \sin\theta \implies x^2 - (1 + x^2)\sin\theta = 1$.
34. **a:** The minimum of $3\sin x + 4\cos x$ is $-\sqrt{3^2 + 4^2} = -\sqrt{25} = -5$. Adding the constant $7$ gives the minimum value $7 - 5 = 2$.
35. **a:** For real roots, discriminant $\Delta = (p + 1)^2 - 4(p + 4) \ge 0 \implies p^2 - 2p - 15 \ge 0 \implies (p - 5)(p + 3) \ge 0 \implies A = (-\infty, -3] \cup [5, \infty)$. With $B = [-3, 5)$: $A \cap B = \{-3\}$ (true), $B - A = (-3, 5)$ (true), $A \cup B = \mathbb{R}$ (true). However, $5 \in A$ and $5 \notin B$, so $A - B = (-\infty, -3) \cup [5, \infty)$, NOT $(-\infty, -3) \cup (5, \infty)$. Hence (a) is **not** true.
36. **c:** Notice that $(\cos\alpha + \cos\beta + \cos\gamma)^2 + (\sin\alpha + \sin\beta + \sin\gamma)^2 = (\cos^2\alpha + \sin^2\alpha) + (\cos^2\beta + \sin^2\beta) + (\cos^2\gamma + \sin^2\gamma) + 2[\cos(\alpha - \beta) + \cos(\beta - \gamma) + \cos(\gamma - \alpha)] = 3 + 2\left(-\frac{3}{2}\right) = 0$. Since a sum of two real squares is $0$, each must be $0$, so $\cos\alpha + \cos\beta + \cos\gamma = 0$.
37. **b:** Put $t = \cos 2x \in (-1, 1]$. Then $\cos^2 x = \frac{1 + t}{2}$ and $\tan^2 x = \frac{1 - t}{1 + t}$. Substituting gives $7\left(\frac{1 - t}{1 + t} - \frac{1 + t}{2}\right) = t + 12$. Multiplying by $2(1 + t)$ gives $7(2 - 2t - 1 - 2t - t^2) = 2t^2 + 26t + 24 \implies 7 - 28t - 7t^2 = 2t^2 + 26t + 24 \implies 9t^2 + 54t + 17 = 0$. By the quadratic formula, $t = \frac{-54 \pm \sqrt{2916 - 612}}{18} = \frac{-54 \pm 48}{18}$, yielding $t = -\frac{1}{3}$ or $t = -\frac{17}{3}$ (rejected since $\lvert t \rvert \le 1$). Thus $\cos 4x = 2\cos^2 2x - 1 = 2\left(\frac{1}{9}\right) - 1 = -\frac{7}{9}$.
38. **b:** Multiply both sides by $\cos x$ (remembering $\cos x \neq 0$ because $\tan x, \sec x$ are undefined when $\cos x = 0$): $\sin x + 1 = 2\cos^2 x = 2(1 - \sin^2 x) \implies 2\sin^2 x + \sin x - 1 = 0 \implies (2\sin x - 1)(\sin x + 1) = 0$. Either $\sin x = -1$ (gives $x = \frac{3\pi}{2}$, where $\cos x = 0$ — **extraneous**, rejected!) or $\sin x = \frac{1}{2}$ (gives $x = \frac{\pi}{6}, \frac{5\pi}{6}$, both valid in $[0, 2\pi]$). Total valid solutions $= 2$.
39. **c:** Let $t = 16^{\cos^2 x} > 0$. Since $\cos^2 x + \sin^2 x = 1$, $16^{\sin^2 x} = \frac{16}{t}$. Thus $t + \frac{16}{t} = 10 \implies t^2 - 10t + 16 = 0 \implies (t - 2)(t - 8) = 0$. Therefore $16^{\cos^2 x} = 2 = 16^{1/4}$ or $8 = 16^{3/4}$, i.e., $\cos^2 x = \frac{1}{4}$ or $\frac{3}{4}$. In each interval of length $\pi$, $\cos x = \pm\frac{1}{2}$ gives $2$ solutions and $\cos x = \pm\frac{\sqrt{3}}{2}$ gives $2$ solutions (none on multiples of $\pi$), totaling $4$ solutions per $\pi$. Over $[0, 3\pi]$, there are $3 \times 4 = 12$ solutions.
40. **d:** Rewrite using $\sin 2x = 2\sin x \cos x$: $\cos x(2\sin x + 1) = 0$. Thus either $\cos x = 0 \implies x = (2n + 1)\frac{\pi}{2}$, or $\sin x = -\frac{1}{2} = \sin\left(-\frac{\pi}{6}\right) \implies x = n\pi + (-1)^n\left(-\frac{\pi}{6}\right) = n\pi + (-1)^{n+1}\frac{\pi}{6}$, where $n \in \mathbb{Z}$.
